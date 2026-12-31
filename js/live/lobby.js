/**
 * HeliLiveLobby : danh sách lớp học và phòng tự học, xin vào bằng mã, tạo phòng, duyệt và mời ra.
 * Trang này chỉ hiển thị. Quyền do máy chủ quyết định: các hàm SQL live_* và /api/live/moderate.
 */
(function () {
  'use strict';
  const HeliLiveText = window.HeliLiveText;
  const { t } = HeliLiveText;
  const { HeliLiveOrbit } = window;
  const HeliLiveStage = { icon: name => window.HeliLiveStage.icon(name) }; // stage.js nạp sau tệp này
  const POLL_MS = 5000;

  function el(tag, props, ...children) {
    const node = Object.assign(document.createElement(tag), props);
    node.append(...children.filter(Boolean));
    return node;
  }

  /** Nhận cả link mời hoặc cả đoạn tin nhắn có mã. Mã chỉ có số và A đến F, nên O là số 0, I và L là số 1. */
  function cleanCode(text) {
    const s = String(text || '');
    const found = /[?&]ma=([0-9A-Za-z]{8})/.exec(s) || (s.length > 9 && /(?:^|[^0-9A-Za-z])([0-9A-Fa-f]{8})(?![0-9A-Za-z])/.exec(s));
    return (found ? found[1] : s).replace(/[^0-9A-Za-z]/g, '').slice(0, 8).toUpperCase().replace(/O/g, '0').replace(/[IL]/g, '1');
  }
  const locale = () => (HeliLiveText.lang === 'en' ? 'en-GB' : 'vi-VN');
  const when = iso => new Date(iso).toLocaleString(locale(), { weekday: 'short', day: 'numeric', month: 'numeric', hour: '2-digit', minute: '2-digit' });
  const month = iso => new Date(iso).toLocaleString(locale(), { month: 'short' });

  class HeliLiveLobby {
    constructor({ root, joinSlot, manageSlot, maker, client, getAccessToken, currentRoom, onEnter, onAdmitted, onKnock, onError, onChange }) {
      Object.assign(this, { root, joinSlot, manageSlot, maker, client, getAccessToken, currentRoom, onEnter, onAdmitted, onKnock, onError, onChange });
      this.extended = null; // máy chủ đã có phòng tự học chưa: null = chưa biết
      this.loaded = false; // đã tải được danh sách lần nào chưa: chưa thì không được nói "chưa có lớp"
      this.query = '';
      this.joinError = '';
      this.signedIn = false;
      this.canHost = false;
      this.rooms = [];
      this.people = new Map(); // phòng đang mở danh sách → người
      this.busy = false;
      this.drawn = '';
      this.note = '';
      this.build();
      setInterval(() => this.tick(), 1000);
      setInterval(() => { if (!document.hidden && this.signedIn && this.needsPolling()) this.refresh().catch(() => {}); }, POLL_MS);
    }

    needsPolling() { return this.rooms.some(r => r.status === 'open'); }

    async rpc(name, args) {
      let { data, error } = await this.client.rpc(name, args);
      // Vé đăng nhập hết hạn (hay gặp khi đồng hồ máy chạy sai): xin vé mới rồi thử lại một lần
      if (error && /^PGRST30[123]$/.test(error.code || '') && await this.getAccessToken(true).catch(() => null)) ({ data, error } = await this.client.rpc(name, args));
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
      this.root.hidden = this.joinSlot.hidden = !on;
      if (!on) { this.rooms = []; this.people.clear(); this.canHost = false; this.loaded = false; this.draw(); return; }
      this.act(async () => { this.canHost = Boolean(await this.rpc('live_can_host')); });
    }

    /** Hàm mới có thêm loại phòng, chủ đề, giờ học. Máy chủ chưa cập nhật thì dùng hàm cũ và ẩn phần phòng tự học. */
    async listRooms() {
      if (this.extended !== false) {
        try { const rows = await this.rpc('live_list_rooms'); this.extended = true; return rows; }
        catch (err) { if (err.code !== 'not_ready') throw err; this.extended = false; }
      }
      return (await this.rpc('live_my_rooms')).map(r => ({ kind: 'class', ...r }));
    }

    async refresh() {
      const rooms = await this.listRooms();
      for (const id of [...this.people.keys()]) {
        if (rooms.some(r => r.id === id && r.room_role === 'host')) this.people.set(id, await this.rpc('live_room_people', { p_room: id }));
        else this.people.delete(id);
      }
      const before = new Map(this.rooms.map(r => [r.id, r]));
      this.rooms = rooms;
      if (this.loaded) {
        rooms.filter(r => r.room_role === 'host' && r.waiting > ((before.get(r.id) || {}).waiting || 0)).forEach(r => this.onKnock(r));
        const letIn = rooms.find(r => r.status === 'open' && r.state === 'active' && (before.get(r.id) || {}).state === 'pending');
        if (letIn) { this.note = ''; this.onAdmitted(letIn); }
      }
      this.loaded = true;
      this.draw();
      this.onChange();
    }

    /** Báo "tôi đang trong phòng" (hoặc vừa rời đi) để phòng trống tự đóng. Trả về false khi phòng đã đóng. */
    async presence(id, here) {
      if (this.noPresence) return true;
      try { return await this.rpc('live_presence', { p_room: id, p_here: here }) === 'open'; }
      catch (err) { if (err.code === 'not_ready') this.noPresence = true; return true; } // mất mạng một nhịp thì thử lại nhịp sau
    }

    /** Chủ phòng vừa vào: mở sẵn danh sách để thấy ngay người chờ duyệt. */
    showPeople(id) {
      if (this.rooms.some(r => r.id === id && r.room_role === 'host') && !this.people.has(id)) { this.people.set(id, []); this.refresh().catch(() => {}); }
    }

    async act(action, onFail) {
      while (this.busy) await new Promise(done => setTimeout(done, 100)); // mạng chậm, đang tải dở: chờ chứ không bỏ qua cú bấm
      this.busy = true; this.note = ''; this.onError(null); this.draw();
      let failure = null;
      try { await action(); } catch (err) { failure = err; }
      try { await this.refresh(); } catch (err) { failure = failure || err; }
      this.busy = false;
      if (failure) (onFail || (err => this.onError(err)))(failure);
      this.draw();
    }

    /* ---------- Giao diện ---------- */

    build() {
      this.codeInput = el('input', { type: 'text', id: 'code', autocomplete: 'off', spellcheck: false });
      this.codeInput.autocapitalize = 'characters';
      this.codeInput.value = cleanCode(new URLSearchParams(location.search).get('ma'));
      this.codeInput.oninput = () => { this.codeInput.value = cleanCode(this.codeInput.value); this.joinError = ''; this.draw(); };
      this.codeLabel = el('label', { htmlFor: 'code' });
      this.codeNote = el('p', { id: 'codeNote', className: 'hint' });
      this.codeNote.setAttribute('role', 'status');
      this.codeInput.setAttribute('aria-describedby', 'codeNote');
      this.joinForm = el('form', { className: 'join', noValidate: true }, this.codeLabel, el('div', { className: 'code' }, this.codeInput), this.codeNote, this.joinButton = el('button', { type: 'submit', className: 'pill ink big' }));
      this.joinForm.onsubmit = e => { e.preventDefault(); this.askToJoin(); };
      this.joinSlot.append(this.joinForm);
      this.joinSlot.hidden = true;

      this.next = el('div', { className: 'next', hidden: true });
      this.search = el('input', { type: 'search', className: 'search', hidden: true });
      this.search.oninput = () => { this.query = this.search.value.trim().toLowerCase(); this.draw(); };
      const section = kind => {
        const part = { box: el('section', { className: 'group ' + kind }), title: el('h2'), about: el('p', { className: 'hint' }), list: el('div', { className: 'list' }) };
        part.box.append(el('header', {}, part.title, part.about), part.list);
        return part;
      };
      this.parts = { class: section('class'), study: section('study') };
      this.root.append(this.next, this.search, el('div', { className: 'groups' }, this.parts.class.box, this.parts.study.box));
      this.buildMaker();
    }

    askToJoin() {
      const code = this.codeInput.value;
      if (!/^[0-9A-F]{8}$/.test(code)) { this.joinError = 'codeBad'; this.draw(); this.codeInput.focus(); return; }
      this.joinError = '';
      this.joining = true;
      const known = new Set(this.rooms.filter(r => r.status === 'open' && r.state === 'active').map(r => r.id));
      let entered = false;
      this.act(async () => {
        const state = await this.rpc('live_request_join', { p_code: code });
        if (state === 'closed') throw Object.assign(new Error(state), { code: 'room_closed' });
        if (state === 'removed') throw Object.assign(new Error(state), { code: 'removed' });
        this.codeInput.value = '';
        this.note = state === 'pending' ? 'asked' : 'admitted';
        entered = state === 'active';
      }, err => { this.joinError = 'e.' + (err.code || 'other'); }).finally(() => {
        this.joining = false;
        // Vào thẳng thì mở luôn màn hình chuẩn bị, khỏi phải tìm phòng trong danh sách
        const open = this.rooms.filter(r => r.status === 'open' && r.state === 'active');
        const room = entered && (open.find(r => r.join_code === code) || open.find(r => !known.has(r.id)) || (open.filter(r => r.room_role !== 'host').length === 1 && open.find(r => r.room_role !== 'host')));
        if (room) { this.note = ''; this.onAdmitted(room); }
        this.draw();
      });
    }

    /* ---------- Hộp tạo phòng ---------- */
    buildMaker() {
      const q = this.q = id => document.getElementById(id);
      const kindOf = () => (this.maker.querySelector('[name=kind]:checked') || {}).value;
      const sync = this.syncMaker = () => {
        const study = kindOf() === 'study';
        q('kindClass').hidden = !this.canHost;
        q('kinds').hidden = q('mkMore').hidden = !this.extended;
        q('mkTopicLabel').textContent = t(study ? 'topic' : 'subject');
        q('mkWhenRow').hidden = study;
        q('mkOpenRow').hidden = !study;
        q('mkGo').firstElementChild.textContent = t(this.making ? 'creating' : 'create');
        q('mkGo').disabled = Boolean(this.making);
        q('makerError').hidden = !this.makerError;
        q('makerError').textContent = this.makerError ? t('e.' + this.makerError) : '';
      };
      this.maker.addEventListener('change', sync);
      q('closeMaker').onclick = () => this.maker.close();
      q('makerForm').onsubmit = e => {
        e.preventDefault();
        if (this.making) return;
        const study = kindOf() === 'study';
        const when = q('mkWhen').value ? new Date(q('mkWhen').value) : null;
        this.makerError = ''; this.making = true; sync();
        this.act(async () => {
          const title = q('mkTitle').value;
          const id = this.extended
            ? await this.rpc('live_open_room', { p_title: title, p_kind: study ? 'study' : 'class', p_topic: q('mkTopic').value, p_starts_at: !study && when ? when.toISOString() : null, p_auto_admit: study && q('mkOpen').checked })
            : await this.rpc('live_create_room', { p_title: title });
          this.people.clear();
          this.people.set(id, []);
          this.fresh = id;
          this.maker.close();
        }, err => { this.makerError = err.code || 'other'; }).finally(() => { this.making = false; sync(); });
      };
    }
    get canCreate() { return this.canHost || this.extended === true; }
    openMaker() {
      this.q('makerForm').reset();
      this.maker.querySelector(`[name=kind][value=${this.canHost ? 'class' : 'study'}]`).checked = true;
      this.makerError = '';
      this.syncMaker();
      this.maker.showModal();
      this.q('mkTitle').focus();
    }

    /** Chỉ dựng lại danh sách khi dữ liệu đổi, và giữ nguyên nút đang được chọn bằng bàn phím. */
    draw(force) {
      const inside = this.currentRoom();
      this.codeLabel.textContent = t('joinTitle');
      const bad = this.joinError;
      this.codeNote.textContent = t(bad || this.note || 'codeHint');
      this.codeNote.className = 'hint' + (bad ? ' bad' : this.note ? ' good' : '');
      this.codeInput.setAttribute('aria-invalid', String(Boolean(bad)));
      this.joinButton.textContent = t(this.joining ? 'asking' : 'ask');
      this.joinButton.disabled = this.busy;
      this.joinButton.classList.toggle('main', this.codeInput.value.length === 8);
      this.search.placeholder = t('find');
      this.search.setAttribute('aria-label', t('find'));
      this.search.hidden = this.rooms.length < 6;
      this.syncMaker();
      const now = JSON.stringify([this.rooms, [...this.people], inside, this.busy, this.query, this.canHost, this.extended, this.loaded]);
      if (!force && now === this.drawn) return;
      this.drawn = now;
      const active = document.activeElement;
      const focused = this.root.contains(active) || this.manageSlot.contains(active) ? active.dataset.key : null;
      this.drawSky();
      const match = r => !this.query || [r.title, r.topic, r.owner_name, r.join_code].some(x => (x || '').toLowerCase().includes(this.query));
      this.parts.study.box.hidden = !this.extended;
      for (const [kind, part] of Object.entries(this.parts)) {
        const name = kind === 'class' ? 'secClass' : 'secStudy';
        part.title.textContent = t(name);
        part.about.textContent = t(name + '.d');
        const all = this.rooms.filter(r => r.kind === kind);
        const rooms = all.filter(match);
        const empty = !this.loaded ? (this.busy ? 'loadingRooms' : 'loadFailed') : all.length ? 'noMatch' : kind === 'study' ? 'noStudy' : this.canHost ? 'noClassHost' : 'noClass';
        part.list.classList.toggle('still', Boolean(part.seen)); // chỉ hiện dần lần đầu, cập nhật sau thì đứng yên
        part.seen = part.seen || rooms.length > 0;
        part.list.replaceChildren(...(rooms.length ? rooms.map(r => this.card(r)) : [el('p', { className: 'empty', textContent: t(empty) }), ...(empty === 'loadFailed' ? [this.button('retry', 'retry', () => this.act(async () => { this.canHost = Boolean(await this.rpc('live_can_host')); }))] : [])]));
      }
      this.fresh = null;
      const here = this.rooms.find(r => r.id === inside && r.room_role === 'host');
      this.manageSlot.replaceChildren(...(here ? [this.tools(here), this.peopleList(here)] : []));
      if (focused) { const again = [...document.querySelectorAll('[data-key]')].find(b => b.dataset.key === focused); if (again) again.focus(); }
      this.tick();
    }

    /** Phòng của bạn trên quỹ đạo. Sáng lên khi máy chủ báo có người đang ở trong. */
    drawSky() {
      const open = this.rooms.filter(r => r.status === 'open');
      const inside = open.reduce((n, r) => n + (r.present || 0), 0);
      document.getElementById('sky').replaceChildren(window.HeliLiveOrbit.sky(this.rooms));
      document.getElementById('skyNote').textContent = open.length ? open.length + ' ' + t('skyNote') + (inside ? ' · ' + inside + ' ' + t('skyIn') : '') : '';
    }

    /** Đồng hồ đếm tới lớp gần nhất. Chỉ hiện khi giáo viên thật sự đã đặt giờ. */
    tick() {
      const now = Date.now();
      const soon = this.rooms.filter(r => r.starts_at && r.status === 'open' && r.state === 'active' && new Date(r.starts_at) > now - 15 * 60000)
        .sort((a, b) => new Date(a.starts_at) - new Date(b.starts_at))[0];
      this.next.hidden = !soon;
      if (!soon) return;
      const left = Math.max(0, Math.floor((new Date(soon.starts_at) - now) / 60000));
      const key = soon.id + left + HeliLiveText.lang + this.busy;
      if (this.next.dataset.key === key) return;
      this.next.dataset.key = key;
      const units = left ? [['d', Math.floor(left / 1440)], ['h', Math.floor(left % 1440 / 60)], ['m', left % 60]].filter(([k, v], i) => i || v) : [];
      this.next.replaceChildren(
        el('div', { className: 'next-t' }, el('span', { textContent: t(left ? 'nextClass' : 'now') }), el('b', { textContent: soon.title }), el('small', { textContent: when(soon.starts_at) })),
        el('div', { className: 'units' }, ...units.map(([k, v]) => el('span', {}, el('b', { textContent: String(v).padStart(2, '0') }), el('small', { textContent: t(k) })))),
        this.button('next' + soon.id, 'enter', () => this.onEnter(soon), false, 'main'));
    }

    button(key, label, onclick, disabled, look) {
      const b = el('button', { type: 'button', className: 'pill small ' + (look || ''), textContent: t(label), onclick, disabled: this.busy || Boolean(disabled) });
      b.dataset.key = key;
      return b;
    }

    card(room) {
      const host = room.room_role === 'host';
      const open = room.status === 'open';
      const shown = host && this.people.has(room.id);
      const facts = [room.topic, !host && room.owner_name && t(room.kind === 'class' ? 'teacher' : 'host') + ' ' + room.owner_name,
        // Máy chủ đếm người đang ở trong phòng; bản cũ chưa có thì hiện số thành viên
        room.present == null ? room.members && room.members + ' ' + t('members') : open && (room.present ? room.present + ' ' + t('presentN') : t(room.closing ? 'emptySoon' : 'nobodyYet')), room.kind === 'study' && open && t(room.auto_admit ? 'openDoor' : 'locked')].filter(Boolean);
      const status = !open ? ['closed', 'off'] : room.state === 'active' ? ['opened', 'on'] : ['st.' + room.state, 'wait'];
      const acts = el('div', { className: 'acts' });
      if (host && room.waiting) acts.append(el('span', { className: 'badge', textContent: room.waiting, title: room.waiting + ' ' + t('waitingN') }));
      if (host) {
        const manage = this.button('manage' + room.id, 'manage', () => {
          if (shown) { this.people.delete(room.id); this.draw(); } else this.act(async () => { this.people.set(room.id, []); });
        });
        manage.setAttribute('aria-expanded', String(shown));
        acts.append(manage);
      }
      if (open && room.state === 'active') acts.append(this.button('enter' + room.id, 'enter', () => this.onEnter(room), false, 'soft'));
      const node = el('article', { className: 'room' + (open ? '' : ' shut') + (this.fresh === room.id ? ' fresh' : '') },
        room.kind === 'study' ? el('span', { className: 'lead-i' }, room.present == null || !open ? HeliLiveStage.icon('group') : HeliLiveOrbit.seats(room.present, 12)) :
          room.starts_at ? el('time', { className: 'date', dateTime: room.starts_at }, el('b', { textContent: new Date(room.starts_at).getDate() }), el('small', { textContent: month(room.starts_at) })) : el('span', { className: 'lead-i' }, HeliLiveStage.icon('board')),
        el('div', { className: 'room-t' }, el('h3', { textContent: room.title }),
          el('p', {}, el('span', { className: 'dot ' + status[1], textContent: t(status[0]) }), ...facts.map(f => el('span', { textContent: f })),
            room.starts_at && el('span', { textContent: when(room.starts_at) }))),
        acts, shown && el('div', { className: 'drawer' }, this.tools(room), this.peopleList(room)));
      return node;
    }

    /** Mã phòng, link mời, đóng hoặc mở lại. Dùng ở thẻ phòng và trong bảng Mọi người. */
    tools(room) {
      const open = room.status === 'open';
      const box = el('div', { className: 'tools' }, el('p', { className: 'code' }, el('small', { textContent: t('code') }), el('span', { className: 'roomCode', textContent: room.join_code })));
      if (!room.join_code) box.firstChild.replaceWith(el('p', { className: 'hint', textContent: t('newCode') }));
      const acts = el('div', { className: 'acts' });
      if (open) acts.append(this.button('copy' + room.id, 'copy', e => this.copy(room, e.currentTarget)));
      acts.append(this.button('status' + room.id, open ? 'closeRoom' : 'open', () => {
        if (!open) this.act(() => this.rpc('live_set_room_status', { p_room: room.id, p_status: 'open' }));
        else if (confirm(t('askClose'))) this.act(() => this.moderate({ room: room.id, action: 'close' }));
      }));
      box.append(acts);
      return box;
    }

    peopleList(room) {
      const order = { pending: 0, active: 1, removed: 2 };
      const people = [...(this.people.get(room.id) || [])].sort((a, b) => order[a.state] - order[b.state]);
      if (!people.length) return el('p', { className: 'hint', textContent: t('noPeople') });
      const set = (p, state) => () => this.act(() => this.rpc('live_set_member', { p_room: room.id, p_user: p.user_id, p_state: state }));
      return el('ul', { className: 'people' }, ...people.map(p => {
        const bar = el('div', { className: 'acts' });
        const key = p.user_id + room.id;
        if (p.state === 'pending') bar.append(this.button('no' + key, 'reject', set(p, 'removed')), this.button('ok' + key, 'approve', set(p, 'active'), false, 'main'));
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
      try { await navigator.clipboard.writeText(t('inviteText') + ' ' + room.title + '\n' + link + '\n' + t('code') + ': ' + room.join_code); button.textContent = t('copied'); }
      catch (e) { prompt(t('copy'), link); }
    }
  }

  window.HeliLiveLobby = HeliLiveLobby;
})();
