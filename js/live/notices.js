/**
 * HeliLiveNotices : phần nhìn thấy của thông báo. Thẻ nhỏ, thông báo của lớp, nhật ký và cài đặt âm báo.
 * Chỉ vẽ trong các khung của chính nó nên không làm sân khấu vẽ lại.
 */
(function () {
  'use strict';
  const { t } = window.HeliLiveText;
  const { icon } = window.HeliLiveStage;
  const M = window.HeliLiveMotion, O = window.HeliLiveOrbit, N = window.HeliLiveNotify;
  const $ = id => document.getElementById(id);
  const ICON = { hand: 'hand', handDown: 'hand', chat: 'chat', mention: 'at', announce: 'horn', start: 'horn', end: 'horn', quiz: 'ask', knock: 'people', lost: 'wave', back: 'wave', weak: 'wave', strong: 'wave' };
  const STAY = 6500, STAY_LONG = 10000, STACK = 3;
  const PUSH = 'heli_live_push'; // quyền thông báo là của từng trình duyệt nên chỉ nhớ trên máy

  function el(tag, props, ...children) {
    const node = Object.assign(document.createElement(tag), props);
    node.append(...children.filter(Boolean));
    return node;
  }
  const time = at => at.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });

  class HeliLiveNotices {
    constructor({ notify, sound, onOpen }) {
      Object.assign(this, { notify, sound, onOpen });
      this.push = false;
      try { this.push = localStorage.getItem(PUSH) === '1' && 'Notification' in window && Notification.permission === 'granted'; } catch (e) { /* bỏ qua */ }
      this.build();
    }

    /* ---------- Câu chữ ---------- */
    names(people) {
      const list = [...new Map(people.map(p => [p.id || p.name, p.name])).values()];
      if (list.length < 3) return list.join(' ' + t('and') + ' ');
      return list.slice(0, 2).join(', ') + ' ' + t('and') + ' ' + (list.length - 2) + ' ' + t('others');
    }
    line(item) {
      const who = this.names(item.people);
      const back = item.kind === 'join' && item.back && item.people.length === 1;
      return (who ? who + ' ' : '') + t('nt.' + (back ? 'return' : item.kind));
    }

    /* ---------- Thẻ nhỏ ---------- */
    show(item) {
      if (item.show && item.kind === 'announce') this.announce(item);
      else if (item.show) {
        const person = (item.kind === 'join' || item.kind === 'leave') && item.people.length === 1 && item.people[0];
        const target = item.kind === 'chat' || item.kind === 'mention' ? 'chat' : item.kind === 'hand' || item.kind === 'knock' ? 'people' : null;
        this.card({ kind: item.kind, text: this.line(item), more: item.text, face: person, target, rank: item.rank, long: item.rank > 2 });
      }
      this.system(item);
    }
    /** Lời nhắn thường, không phải sự kiện của phòng. */
    say(text) { this.card({ kind: 'say', text }); }

    card({ kind, text, more, face, target, long, rank = 2, actions }) {
      const root = $('toasts');
      const twin = [...root.children].find(n => n.dataset.kind === kind && (kind === 'chat' || kind === 'join' || kind === 'leave' || n.dataset.text === text));
      if (kind === 'back') [...root.children].filter(n => n.dataset.kind === 'lost').forEach(n => this.drop(n, true));
      const body = el(target ? 'button' : 'div', { className: 'nt-b' }, el('p', { textContent: text }), more ? el('small', { textContent: more }) : null);
      if (target) { body.type = 'button'; body.onclick = () => { this.drop(node); this.onOpen(target); }; }
      const mark = face ? el('span', { className: 'nt-i face' }) : ICON[kind] ? el('span', { className: 'nt-i' }) : null;
      if (face) mark.append(O.body(face.id || face.name, face.name));
      else if (mark) { mark.append(icon(ICON[kind])); if (kind === 'lost' || kind === 'weak') mark.append(icon('slash')); }
      const close = el('button', { type: 'button', className: 'nt-x', onclick: () => { if (actions) actions.later(); this.drop(node); } }, icon('close'));
      close.setAttribute('aria-label', t('close'));
      const node = el('div', { className: 'nt' }, mark, body, actions ? actions.node : null, close);
      node.dataset.kind = kind; node.dataset.text = text; node.rank = actions ? -1 : rank; node.hidden = true;
      if (twin) { clearTimeout(twin.timer); twin.remove(); } // cùng loại thì thay chỗ, không chồng thêm
      root.append(node);
      node.reveal = () => {
        if (twin && !twin.hidden) return;
        M.enter(node);
        if (face && kind === 'join' && !M.calm()) node.querySelectorAll('.far, .near').forEach((p, i) => { // vòng quỹ đạo tự khép lại quanh người vừa tới
          p.setAttribute('pathLength', '1'); p.style.strokeDasharray = '1';
          p.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 520, delay: 120 + i * 260, easing: 'cubic-bezier(.65, 0, .35, 1)', fill: 'backwards' });
        });
      };
      const extra = [...root.children].filter(n => !n.dataset.stay);
      extra.slice(0, Math.max(0, extra.length - STACK)).forEach(n => this.drop(n, true));
      if (actions) { node.dataset.stay = '1'; this.pick(); return node; }
      const stay = long ? STAY_LONG : STAY;
      const arm = () => { clearTimeout(node.timer); node.timer = setTimeout(() => (document.hidden ? arm() : this.drop(node)), stay); };
      node.onpointerenter = node.onfocusin = () => clearTimeout(node.timer);
      node.onpointerleave = node.onfocusout = arm;
      node.arm = arm;
      this.pick();
      return node;
    }
    /** Mỗi lúc chỉ hiện một thẻ để không lấn vào hình: việc gấp trước, rồi tới việc mới nhất. Thẻ chờ chưa tính giờ. */
    pick() {
      const all = [...$('toasts').children];
      const top = all.reduce((a, b) => (!a || b.rank >= a.rank ? b : a), null);
      all.forEach(n => { if (n !== top && !n.hidden) { n.hidden = true; clearTimeout(n.timer); } });
      if (top && top.hidden) { top.hidden = false; top.reveal(); if (top.arm) top.arm(); }
    }
    drop(node, fast) {
      clearTimeout(node.timer);
      if (!node.isConnected) return;
      if (!fast && !node.hidden) M.leave(node, M.rect(node));
      node.remove();
      this.pick();
    }
    clearCards() { [...$('toasts').children].forEach(n => { if (!n.dataset.stay) this.drop(n, true); }); }

    /** Lời mời bật âm: hiện một lần, tự người dùng bấm. */
    invite() {
      const { notify } = this;
      const old = $('toasts').querySelector('[data-kind=sound]');
      const blocked = notify.prefs.on === true && !this.sound.ready;
      if (!this.sound.supported || !(notify.prefs.on === null || blocked)) { if (old) this.drop(old); return; }
      if (old || this.asked) return;
      this.asked = true;
      const yes = el('button', { type: 'button', className: 'pill small ink', textContent: t('soundOn') });
      yes.onclick = () => this.enable();
      this.card({ kind: 'sound', text: t(blocked ? 'soundBlocked' : 'soundAsk'), actions: { node: yes, later: () => { if (notify.prefs.on === null) notify.set({ on: false }); } } });
    }
    /** Đổi ngôn ngữ lúc lời mời còn hiện. */
    relabel() {
      const old = $('toasts').querySelector('[data-kind=sound]');
      if (!old) return;
      this.drop(old, true); this.asked = false; this.invite();
    }
    async enable() {
      const ok = await this.sound.unlock(); // đang trong cú bấm nên trình duyệt cho mở
      this.notify.set({ on: true });
      if (ok) this.sound.play('back', 9);
      this.draw();
      const old = $('toasts').querySelector('[data-kind=sound]');
      if (old && ok) this.drop(old);
    }

    /* ---------- Thông báo của giáo viên: nằm trong dòng chảy của trang nên không che hình ---------- */
    announce(item) {
      const box = $('notice');
      const read = el('button', { type: 'button', className: 'pill small ink', textContent: t('gotIt'), onclick: () => this.unannounce() });
      box.replaceChildren(el('span', { className: 'nt-i' }, icon('horn')), el('div', {}, el('small', { textContent: t('noticeFrom') + ' ' + this.names(item.people) + ' · ' + time(item.at) }), el('p', { textContent: item.text })), read);
      box.hidden = false;
      if (!M.calm()) box.animate([{ opacity: 0, transform: 'translateY(-14px)' }, { opacity: 1, transform: 'none' }], { duration: 520, easing: 'cubic-bezier(.16, 1, .3, 1)' });
    }
    unannounce() { const box = $('notice'); if (box.hidden) return; M.leave(box, M.rect(box)); box.hidden = true; box.replaceChildren(); }

    /* ---------- Thông báo của trình duyệt: chỉ khi tab đang ẩn, và không kèm nội dung tin nhắn ---------- */
    system(item) {
      if (!this.push || !document.hidden || item.rank < 1 || item.kind === 'strong' || item.sound === 'group' || item.sound === 'muted' || item.sound === 'mode') return;
      try {
        const n = new Notification('Heliora Live', { body: this.line(item), tag: 'heli-' + item.kind, silent: true, icon: 'images/brand/heliora-mark.svg' });
        n.onclick = () => { window.focus(); n.close(); };
      } catch (e) { this.push = false; this.draw(); } // Chrome trên Android không cho trang tự tạo
    }
    async setPush(on) {
      let ok = false;
      if (on && 'Notification' in window) { try { ok = await Notification.requestPermission() === 'granted'; } catch (e) { /* trình duyệt cũ */ } }
      this.push = ok;
      this.refused = on && !ok;
      try { localStorage.setItem(PUSH, ok ? '1' : '0'); } catch (e) { /* bỏ qua */ }
      this.draw();
    }

    /* ---------- Cài đặt và nhật ký ---------- */
    build() {
      const { notify, sound } = this;
      const change = (id, run) => { $(id).onchange = e => run(e.target); };
      change('nOn', b => (b.checked ? this.enable() : (notify.set({ on: false }), this.draw())));
      $('nVol').oninput = e => notify.set({ vol: Number(e.target.value) });
      change('nVol', () => this.preview('join'));
      $('nTest').onclick = () => this.preview('join');
      change('nMode', s => notify.set({ mode: s.value }));
      change('nReading', b => notify.set({ reading: b.checked }));
      change('nAuto', b => notify.set({ auto: b.checked }));
      change('nPush', b => this.setPush(b.checked));
      $('nPushRow').hidden = !('Notification' in window);
      $('nReset').onclick = () => { clearTimeout(this.resetting); this.resetting = setTimeout(() => { this.resetting = 0; this.draw(); }, 2000); notify.reset(); };
      $('nMute').onclick = $('alertMute').onclick = () => notify.mute(notify.muted ? 0 : 30 * 60000);
      $('alertClear').onclick = () => notify.clear();
      $('nGroups').append(...Object.entries(N.GROUPS).map(([group, cue]) => {
        const box = el('input', { type: 'checkbox', id: 'ng-' + group, onchange: e => notify.toggle(group, e.target.checked) });
        const name = el('b'); name.dataset.t = 'ng.' + group;
        const hear = el('button', { type: 'button', className: 'ghost', onclick: () => this.preview(cue) }, icon('speaker'));
        hear.dataset.hear = group;
        return el('li', {}, el('label', { className: 'switch' }, box, el('span', {}, name)), hear);
      }));
      $('alertModes').append(...N.MODES.map(mode => {
        const name = el('b'), note = el('small');
        name.dataset.t = 'nm.' + mode; note.dataset.t = 'nm.' + mode + '.d';
        return el('label', {}, el('input', { type: 'radio', name: 'alertMode', value: mode, onchange: () => notify.set({ mode }) }), el('span', {}, name, note));
      }));
    }
    /** Nghe thử: là một cú bấm nên mở luôn được loa, kể cả khi âm báo đang tắt. */
    async preview(cue) {
      if (!await this.sound.unlock()) { this.draw(); return; }
      this.sound.busy = 0;
      this.sound.play(cue, 9);
      this.draw();
    }

    draw() {
      const { notify, sound } = this, p = notify.prefs, on = p.on === true;
      $('nOn').checked = on;
      $('nVol').value = p.vol; $('nVolText').textContent = Math.round(p.vol * 100) + '%';
      $('nMode').value = p.mode;
      [...$('nMode').options].forEach(o => { o.textContent = t('nm.' + o.value); });
      $('nReading').checked = p.reading; $('nAuto').checked = p.auto; $('nPush').checked = this.push;
      Object.keys(N.GROUPS).forEach(g => { $('ng-' + g).checked = !p.off.includes(g); });
      document.querySelectorAll('[data-hear]').forEach(b => b.setAttribute('aria-label', t('hear') + ': ' + t('ng.' + b.dataset.hear)));
      document.querySelectorAll('[name=alertMode]').forEach(r => { r.checked = r.value === p.mode; });
      $('nState').textContent = !sound.supported ? t('soundNone') : on && !sound.ready && sound.ctx ? t('soundBlocked') : notify.muted ? t('mutedTill') + ' ' + time(new Date(notify.mutedUntil)) : t('sync.' + notify.synced);
      $('nMute').textContent = $('alertMute').textContent = t(notify.muted ? 'unmute' : 'mute30');
      $('nReset').textContent = t(this.resetting ? 'resetDone' : 'reset');
      $('nPushNote').textContent = t(this.refused ? 'pushRefused' : 'push.d');
      $('alertOff').hidden = on; // âm đang tắt hẳn: chế độ nào cũng im
      $('alertAuto').hidden = !(notify.mode === 'present' && p.mode !== 'present');

      const quiet = !on || notify.muted || p.mode === 'silent';
      $('bell').classList.toggle('quiet', quiet);
      M.bump($('bellCount'), notify.fresh ? (notify.fresh > 9 ? '9+' : String(notify.fresh)) : '');
      $('bellCount').hidden = !notify.fresh;

      const key = notify.log.length + ':' + (notify.log[0] ? notify.log[0].at.getTime() : 0) + window.HeliLiveText.lang;
      $('alertNone').hidden = notify.log.length > 0;
      $('alertClear').hidden = !notify.log.length;
      if (key === this.logged) return;
      this.logged = key;
      $('alertLog').replaceChildren(...notify.log.map(item => {
        const li = el('li', {}, el('span', { className: 'nt-i' }, icon(ICON[item.kind] || 'people')), el('div', {}, el('p', { textContent: this.line(item) }), item.text ? el('small', { textContent: item.text }) : null), el('time', { textContent: time(item.at) }));
        li.dataset.kind = item.kind;
        return li;
      }));
    }

    /** Rời phòng: dọn thẻ, thông báo và lời mời. */
    reset() { this.asked = false; $('notice').hidden = true; $('notice').replaceChildren(); [...$('toasts').children].forEach(n => { if (n.dataset.kind !== 'say') this.drop(n, true); }); }
  }

  window.HeliLiveNotices = HeliLiveNotices;
})();
