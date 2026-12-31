/**
 * HeliLiveLobby : tạo phòng, xin vào bằng mã, duyệt và mời ra.
 * Trang này chỉ hiển thị. Quyền do máy chủ quyết định: các hàm SQL live_* và /api/live/moderate.
 */
(function () {
  'use strict';
  const { t } = window.HeliLiveText;
  const POLL_MS = 5000;

  function el(tag, props, ...children) {
    const node = Object.assign(document.createElement(tag), props);
    node.append(...children.filter(Boolean));
    return node;
  }

  class HeliLiveLobby {
    constructor({ root, client, getAccessToken, currentRoom, onEnter, onError, onChange }) {
      Object.assign(this, { root, client, getAccessToken, currentRoom, onEnter, onError, onChange });
      this.signedIn = false;
      this.canHost = false;
      this.rooms = [];
      this.people = new Map(); // phòng đang mở danh sách → người
      this.busy = false;
      this.drawn = '';
      this.note = '';
      this.build();
      setInterval(() => { if (!document.hidden && this.signedIn && this.needsPolling()) this.refresh().catch(() => {}); }, POLL_MS);
    }

    needsPolling() { return this.rooms.some(r => r.status === 'open' && (r.room_role === 'host' || r.state === 'pending')); }

    async rpc(name, args) {
      const { data, error } = await this.client.rpc(name, args);
      if (!error) return data;
      const code = error.code === 'P0001' ? error.message : error.code === 'PGRST202' ? 'not_ready' : 'auth_unavailable';
      throw Object.assign(new Error(code), { code });
    }

    /** Việc cần ngắt kết nối thật phải đi qua máy chủ, vì chỉ nơi đó có khóa LiveKit. */
    async moderate(body) {
      const token = await this.getAccessToken();
      let res, data = {};
      try {
        res = await fetch('/api/live/moderate', {
          method: 'POST', credentials: 'omit', cache: 'no-store',
          headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token }, body: JSON.stringify(body)
        });
        data = await res.json();
      } catch (e) { /* xử lý ở dưới */ }
      if (!res || !res.ok) throw Object.assign(new Error('moderate'), { code: data.error || 'network' });
    }

    async setSignedIn(on) {
      if (on === this.signedIn) return;
      this.signedIn = on;
      this.root.hidden = !on;
      if (!on) { this.rooms = []; this.people.clear(); this.canHost = false; this.draw(); return; }
      this.act(async () => { this.canHost = Boolean(await this.rpc('live_can_host')); });
    }

    async refresh() {
      const rooms = await this.rpc('live_my_rooms');
      for (const id of [...this.people.keys()]) {
        if (rooms.some(r => r.id === id && r.room_role === 'host')) this.people.set(id, await this.rpc('live_room_people', { p_room: id }));
        else this.people.delete(id);
      }
      this.rooms = rooms;
      this.draw();
      this.onChange();
    }

    /** Chủ phòng vừa vào: mở sẵn danh sách để thấy ngay người chờ duyệt. */
    showPeople(id) {
      if (this.rooms.some(r => r.id === id && r.room_role === 'host') && !this.people.has(id)) { this.people.set(id, []); this.refresh().catch(() => {}); }
    }

    async act(action) {
      if (this.busy) return;
      this.busy = true; this.note = ''; this.onError(null); this.draw();
      let failure = null;
      try { await action(); } catch (err) { failure = err; }
      try { await this.refresh(); } catch (err) { failure = failure || err; }
      this.busy = false;
      if (failure) this.onError(failure);
      this.draw();
    }

    /* ---------- Giao diện ---------- */

    build() {
      this.titleInput = el('input', { type: 'text', maxLength: 80, required: true });
      this.createForm = el('form', {}, this.titleInput, this.createButton = el('button', { type: 'submit' }));
      this.createForm.onsubmit = e => {
        e.preventDefault();
        this.act(async () => {
          const id = await this.rpc('live_create_room', { p_title: this.titleInput.value });
          this.titleInput.value = '';
          this.people.set(id, []);
        });
      };
      this.codeInput = el('input', { type: 'text', maxLength: 12, required: true, autocomplete: 'off', spellcheck: false });
      this.codeInput.autocapitalize = 'characters';
      this.codeInput.value = (new URLSearchParams(location.search).get('ma') || '').replace(/[^0-9A-Za-z]/g, '').slice(0, 8).toUpperCase();
      this.joinForm = el('form', {}, this.codeInput, this.joinButton = el('button', { type: 'submit' }));
      this.joinForm.onsubmit = e => {
        e.preventDefault();
        this.act(async () => {
          const state = await this.rpc('live_request_join', { p_code: this.codeInput.value });
          if (state === 'removed') throw Object.assign(new Error(state), { code: 'removed' });
          this.codeInput.value = '';
          if (state === 'pending') this.note = 'asked';
        });
      };
      this.hostPart = el('section', {}, this.hostHead = el('h2'), this.createForm);
      this.noteLine = el('p', {});
      this.noteLine.setAttribute('role', 'status');
      this.list = el('div');
      this.root.append(this.hostPart, this.joinPart = el('section', {}, this.joinHead = el('h2'), this.joinForm, this.noteLine), el('section', {}, this.listHead = el('h2'), this.list));
    }

    /** Chỉ dựng lại danh sách khi dữ liệu đổi, và giữ nguyên nút đang được chọn bằng bàn phím. */
    draw(force) {
      const inside = this.currentRoom();
      this.hostPart.hidden = !this.canHost || Boolean(inside);
      this.joinPart.hidden = Boolean(inside); // đang trong phòng thì chỉ cần danh sách
      this.hostHead.textContent = t('newRoom');
      this.titleInput.placeholder = t('roomTitle');
      this.titleInput.setAttribute('aria-label', t('newRoom'));
      this.createButton.textContent = t('create');
      this.joinHead.textContent = t('joinTitle');
      this.codeInput.placeholder = t('codeHint');
      this.codeInput.setAttribute('aria-label', t('joinTitle'));
      this.joinButton.textContent = t('ask');
      this.listHead.textContent = t('myRooms');
      this.createButton.disabled = this.joinButton.disabled = this.busy;
      this.noteLine.hidden = !this.note;
      this.noteLine.textContent = this.note ? t(this.note) : '';
      const now = JSON.stringify([this.rooms, [...this.people], inside, this.busy]);
      if (!force && now === this.drawn) return;
      this.drawn = now;
      const focused = this.list.contains(document.activeElement) ? document.activeElement.dataset.key : null;
      this.list.replaceChildren(...(this.rooms.length ? this.rooms.map(r => this.card(r, inside)) : [el('p', { textContent: t('noRooms') })]));
      if (focused) { const again = [...this.list.querySelectorAll('button')].find(b => b.dataset.key === focused); if (again) again.focus(); }
    }

    button(key, label, onclick, disabled) {
      const b = el('button', { type: 'button', textContent: t(label), onclick, disabled: this.busy || Boolean(disabled) });
      b.dataset.key = key;
      return b;
    }

    card(room, inside) {
      const host = room.room_role === 'host';
      const open = room.status === 'open';
      const info = el('p');
      if (host) {
        info.append(t('code') + ' ', el('span', { className: 'roomCode', textContent: room.join_code }), ' · ' + t(open ? 'opened' : 'closed'));
        if (room.waiting) info.append(' · ', el('b', { textContent: room.waiting + ' ' + t('waitingN') }));
      } else info.append(t('teacher') + ' ' + (room.owner_name || '') + ' · ' + t(open ? 'st.' + room.state : 'closed'));
      const bar = el('div', { className: 'bar' });
      if (open && room.state === 'active') {
        const here = inside === room.id;
        bar.append(this.button('enter' + room.id, here ? 'inside' : 'enter', () => this.onEnter({ id: room.id, title: room.title }), inside));
      }
      if (host) {
        const shown = this.people.has(room.id);
        const manage = this.button('manage' + room.id, shown ? 'hide' : 'manage', () => {
          if (shown) { this.people.delete(room.id); this.draw(); } else this.act(async () => { this.people.set(room.id, []); });
        });
        manage.setAttribute('aria-expanded', String(shown));
        bar.append(manage);
        if (open) bar.append(this.button('copy' + room.id, 'copy', e => this.copy(room, e.currentTarget)));
        bar.append(this.button('status' + room.id, open ? 'closeRoom' : 'open', () => {
          if (!open) this.act(() => this.rpc('live_set_room_status', { p_room: room.id, p_status: 'open' }));
          else if (confirm(t('askClose'))) this.act(() => this.moderate({ room: room.id, action: 'close' }));
        }));
      }
      return el('article', { className: 'roomCard' }, el('h3', { textContent: room.title }), info, bar, host && this.people.has(room.id) && this.peopleList(room));
    }

    peopleList(room) {
      const order = { pending: 0, active: 1, removed: 2 };
      const people = [...this.people.get(room.id)].sort((a, b) => order[a.state] - order[b.state]);
      if (!people.length) return el('p', { textContent: t('noPeople') });
      const set = (p, state) => () => this.act(() => this.rpc('live_set_member', { p_room: room.id, p_user: p.user_id, p_state: state }));
      return el('ul', { className: 'people' }, ...people.map(p => {
        const bar = el('div', { className: 'bar' });
        const key = p.user_id + room.id;
        if (p.state === 'pending') bar.append(this.button('ok' + key, 'approve', set(p, 'active')), this.button('no' + key, 'reject', set(p, 'removed')));
        if (p.state === 'active') bar.append(this.button('kick' + key, 'kick', () => {
          if (confirm(t('askKick'))) this.act(() => this.moderate({ room: room.id, action: 'remove', user: p.user_id }));
        }));
        if (p.state === 'removed') bar.append(this.button('back' + key, 'restore', set(p, 'active')));
        return el('li', {}, el('span', {}, el('b', { textContent: p.full_name || '?' }),
          el('small', { textContent: [p.class_name, p.email, t('st.' + p.state)].filter(Boolean).join(' · ') })), bar);
      }));
    }

    async copy(room, button) {
      const link = location.origin + '/phong-hoc?ma=' + room.join_code;
      try { await navigator.clipboard.writeText(link); button.textContent = t('copied'); }
      catch (e) { prompt(t('copy'), link); }
    }
  }

  window.HeliLiveLobby = HeliLiveLobby;
})();
