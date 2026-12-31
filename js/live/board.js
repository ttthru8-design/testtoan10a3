/**
 * HeliLiveBoard : bảng viết chung trong phòng.
 *   Gửi tọa độ nét bút qua kênh dữ liệu của phòng, không quay màn hình: nét hiện gần như ngay và luôn sắc.
 *   Người gửi do LiveKit xác nhận; vai trò chủ phòng nằm trong vé do máy chủ ký (metadata), trình duyệt không tự đổi được.
 *   Mỗi máy tự kiểm tra quyền của người gửi trước khi vẽ. Không lưu lên máy chủ: người vào sau xin lại bảng từ người đang ở trong phòng.
 *
 * Tin: s nét, d xóa nét, x xóa trang, g đổi trang, v mở/đóng bảng, o quyền viết, l con trỏ, h xin bảng, n trả bảng.
 */
(function () {
  'use strict';
  const { t } = window.HeliLiveText;
  const TOPIC = 'heliora.board';
  const W = 3200, H = 2000, CELL = 100;
  const COLORS = ['#16203a', '#1f5fd6', '#d22f3a', '#12805c', '#c8740a'];
  const SIZES = [6, 11, 20];
  const FLUSH_MS = 40, POINTER_MS = 60;
  const MAX_POINTS = 800, MAX_STROKES = 4000, MAX_PAGES = 12; // nét dài tự nối bằng nét mới, để mỗi gói luôn nhỏ hơn giới hạn 15 KB
  const PART = 9000;
  const TOOLS = ['pen', 'mark', 'line', 'erase', 'point'];
  const ID = /^[\w-]{1,40}(\.\d{1,4})?$/;

  const base = id => id.split('.')[0]; // các đoạn của cùng một nét dài
  const int = (v, max) => (Number.isFinite(v) ? Math.min(max, Math.max(0, Math.round(v))) : -1);
  function points(list) {
    if (!Array.isArray(list) || list.length % 2 || list.length > MAX_POINTS * 2) return null;
    const out = [];
    for (let i = 0; i < list.length; i += 2) {
      const x = int(list[i], W), y = int(list[i + 1], H);
      if (x < 0 || y < 0) return null;
      out.push(x, y);
    }
    return out;
  }
  const pick = (v, n) => (Number.isInteger(v) && v >= 0 && v < n ? v : 0);

  function trace(ctx, s) {
    const p = s.p;
    if (p.length < 2) return;
    ctx.save();
    ctx.lineCap = ctx.lineJoin = 'round';
    ctx.strokeStyle = ctx.fillStyle = COLORS[s.c];
    ctx.lineWidth = SIZES[s.w] * (s.t ? 5 : 1);
    if (s.t) ctx.globalAlpha = 0.28;
    ctx.beginPath();
    if (p.length === 2) { ctx.arc(p[0], p[1], ctx.lineWidth / 2, 0, 7); ctx.fill(); ctx.restore(); return; }
    ctx.moveTo(p[0], p[1]);
    let i = 2;
    for (; i < p.length - 2; i += 2) ctx.quadraticCurveTo(p[i], p[i + 1], (p[i] + p[i + 2]) / 2, (p[i + 1] + p[i + 3]) / 2);
    ctx.lineTo(p[i], p[i + 1]);
    ctx.stroke();
    ctx.restore();
  }

  /** Nét có đi qua vòng tròn bán kính r quanh (x, y) không. */
  function touches(s, x, y, r) {
    const p = s.p, reach = (r + SIZES[s.w] * (s.t ? 2.5 : 0.5)) ** 2;
    for (let i = 0; i < p.length; i += 2) {
      const ax = p[i], ay = p[i + 1], last = i + 2 >= p.length;
      if (last && p.length > 2) break;
      const dx = last ? 0 : p[i + 2] - ax, dy = last ? 0 : p[i + 3] - ay;
      const k = dx || dy ? Math.min(1, Math.max(0, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy))) : 0;
      if ((ax + k * dx - x) ** 2 + (ay + k * dy - y) ** 2 <= reach) return true;
    }
    return false;
  }

  function el(tag, className, ...children) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    node.append(...children);
    return node;
  }

  class HeliLiveBoard {
    constructor({ session, icon, fullscreen, onChange, onNote }) {
      Object.assign(this, { session, icon, onChange, onNote });
      this.tool = 'pen'; this.color = 0; this.size = 1;
      this.build(fullscreen);
      this.reset();
    }

    reset() {
      clearTimeout(this.wait);
      Object.assign(this, { room: null, strokes: new Map(), live: new Set(), pages: 1, page: 0, shown: false, by: null, open: true, writers: new Set(),
        asking: null, queue: [], synced: false, unsent: new Set(), mine: [], drawing: null });
      this.spots && this.spots.forEach(s => { clearTimeout(s.timer); s.node.remove(); });
      this.spots = new Map();
      this.dirty = true;
    }

    /* ---------- Quyền ---------- */
    get me() { return this.session.room && this.session.room.localParticipant; }
    isHost(p) { return Boolean(p) && p.metadata === 'host'; }
    /** Trong lớp: chủ phòng, và ai được chủ phòng cho phép. Phòng tự học: mọi người. */
    canWrite(p) { return Boolean(p && this.room) && (this.room.kind !== 'class' || this.isHost(p) || this.open || this.writers.has(p.identity)); }
    canErase(p, stroke) { return this.room.kind !== 'class' || this.isHost(p) || stroke.by === p.identity; }

    /* ---------- Vào, rời ---------- */
    start(room) {
      this.reset();
      this.room = room;
      this.open = room.kind !== 'class';
      this.sync();
    }
    stop() { if (this.room) { this.keep(); this.reset(); } }
    /** Tải lại trang khi chỉ có một mình thì bảng vẫn còn. Chỉ nằm trong thẻ trình duyệt này, đóng thẻ là hết. */
    get key() { return 'heliora-board:' + this.room.id + ':' + this.me.identity; }
    keep() {
      try {
        if (this.strokes.size) sessionStorage.setItem(this.saveKey, JSON.stringify({ pages: this.pages, s: [...this.strokes.values()] }));
        else sessionStorage.removeItem(this.saveKey);
      } catch (e) { /* đầy hoặc bị chặn: bỏ qua */ }
    }

    /** Xin bảng từ một người đang có: chủ phòng trước, rồi người vào sớm nhất. */
    sync() {
      this.saveKey = this.key;
      const peers = [...this.session.room.remoteParticipants.values()]
        .sort((a, b) => this.isHost(b) - this.isHost(a) || (Number(a.joinedAt) || 0) - (Number(b.joinedAt) || 0)).map(p => p.identity).slice(0, 4);
      this.queue = [];
      const next = () => {
        clearTimeout(this.wait);
        this.asking = peers.shift() || null;
        this.parts = null;
        if (!this.asking) return this.finish(null);
        this.send({ k: 'h' }, { to: this.asking });
        this.wait = setTimeout(next, 1500);
      };
      this.next = next;
      next();
    }
    takePart(m) {
      if (m.none) return this.next();
      if (m.a) this.parts = { head: m, s: [] };
      if (!this.parts) return;
      if (Array.isArray(m.s)) this.parts.s.push(...m.s);
      clearTimeout(this.wait);
      if (m.z) this.finish(this.parts); else this.wait = setTimeout(this.next, 1500);
    }
    finish(parts) {
      clearTimeout(this.wait);
      const held = this.strokes, first = !this.synced;
      this.asking = null; this.synced = true;
      if (parts) {
        const { head } = parts;
        this.strokes = new Map(); this.live.clear();
        parts.s.forEach(s => this.accept(s, String(s.by || '').slice(0, 64)));
        this.pages = Math.max(1, int(head.pages, MAX_PAGES)); this.page = pick(head.g, this.pages);
        this.open = head.o === true; this.writers = new Set(Array.isArray(head.w) ? head.w.filter(x => typeof x === 'string').slice(0, 60) : []);
        this.shown = head.v === true; this.by = typeof head.by === 'string' ? head.by : null;
      } else if (first) {
        try {
          const saved = JSON.parse(sessionStorage.getItem(this.saveKey) || 'null');
          if (saved) { saved.s.forEach(s => this.accept(s, String(s.by))); this.pages = Math.max(1, int(saved.pages, MAX_PAGES)); }
        } catch (e) { /* bản lưu hỏng */ }
      }
      // Nét của mình viết đúng lúc rớt mạng thì gửi lại
      this.unsent.forEach(id => { const s = held.get(id); if (s) { this.strokes.set(id, s); this.send({ ...this.pack(s), o: 0, e: 1 }); } });
      this.unsent.clear();
      const waiting = this.queue; this.queue = [];
      waiting.forEach(([p, m]) => this.apply(p, m));
      this.redraw(); this.onChange();
    }
    answer(to) {
      if (!this.synced) return this.send({ k: 'n', none: 1 }, { to });
      const head = { k: 'n', a: 1, pages: this.pages, g: this.page, o: this.open, w: [...this.writers], v: this.shown, by: this.by };
      const parts = [[]];
      let size = 0;
      this.strokes.forEach(s => {
        const one = this.pack(s), n = JSON.stringify(one).length;
        if (size + n > PART) { parts.push([]); size = 0; }
        parts[parts.length - 1].push(one); size += n;
      });
      parts.forEach((s, i) => this.send({ ...(i ? { k: 'n' } : head), s, z: i === parts.length - 1 ? 1 : 0 }, { to }));
    }
    pack(s) { return { k: 's', id: s.id, by: s.by, t: s.t, c: s.c, w: s.w, g: s.g, p: s.p }; }

    /* ---------- Gửi, nhận ---------- */
    send(m, { to, lossy } = {}) { return this.session.sendData(TOPIC, JSON.stringify(m), { to, lossy }).then(() => true, () => { if (m.k === 's') this.unsent.add(m.id); return false; }); }
    receive(text, p) {
      if (!this.room) return;
      let m;
      try { m = JSON.parse(text); } catch (e) { return; }
      if (!m || typeof m !== 'object') return;
      if (m.k === 'h') return this.answer(p.identity);
      if (m.k === 'n') { if (p.identity === this.asking) this.takePart(m); return; }
      if (this.asking) { if (this.queue.length < 5000) this.queue.push([p, m]); return; }
      this.apply(p, m);
    }
    apply(p, m) {
      if (m.k === 'o') { // chỉ chủ phòng đổi được quyền viết
        if (!this.isHost(p)) return;
        const could = this.canWrite(this.me);
        this.open = m.v === true;
        this.writers = new Set(Array.isArray(m.w) ? m.w.filter(x => typeof x === 'string').slice(0, 60) : []);
        if (could !== this.canWrite(this.me)) { this.lift(); this.onNote(could ? 'boardStop' : 'boardGo'); }
        return this.onChange();
      }
      if (!this.canWrite(p)) return;
      if (m.k === 's') { if (this.accept(m, p.identity)) this.paint(); }
      else if (m.k === 'd' && Array.isArray(m.ids)) this.remove(new Set(m.ids.slice(0, MAX_STROKES)), p);
      else if (m.k === 'x') this.wipe(pick(m.g, MAX_PAGES), p);
      else if (m.k === 'g') { this.pages = Math.max(this.pages, int(m.n, MAX_PAGES)); this.page = pick(m.g, this.pages); this.lift(); this.redraw(); this.onChange(); }
      else if (m.k === 'v') {
        if (!m.v && !this.isHost(p) && p.identity !== this.by) return;
        if (m.v && !this.shown) this.onNote('boardBy', p.name || p.identity);
        this.shown = m.v === true;
        if (this.shown) this.by = p.identity;
        this.onChange();
      } else if (m.k === 'l') this.spot(p, m.x, m.y);
    }
    /** Nhận một đoạn nét. Trả về true khi có gì để vẽ. */
    accept(m, by) {
      const p = points(m.p);
      if (!p || !ID.test(String(m.id))) return false;
      let s = this.strokes.get(m.id);
      if (s && s.by !== by) return false; // không viết tiếp được vào nét của người khác
      if (!s) {
        if (this.strokes.size >= MAX_STROKES) return false;
        s = { id: m.id, by, t: m.t ? 1 : 0, c: pick(m.c, COLORS.length), w: pick(m.w, SIZES.length), g: pick(m.g, MAX_PAGES), p: [] };
        this.strokes.set(s.id, s);
        if (m.o != null) this.live.add(s);
        else this.dirty = true;
      }
      const from = Math.min(s.p.length, Number.isInteger(m.o) && m.o >= 0 ? m.o * 2 : 0);
      s.p.splice(from, p.length, ...p.slice(0, MAX_POINTS * 2 - from));
      if (m.e && this.live.delete(s) && !this.dirty && s.g === this.page) trace(this.ink, s);
      return true;
    }
    remove(ids, p) {
      this.strokes.forEach((s, id) => { if (ids.has(base(id)) && this.canErase(p, s)) { this.strokes.delete(id); this.live.delete(s); } });
      this.redraw();
    }
    wipe(page, p) {
      this.strokes.forEach((s, id) => { if (s.g === page && this.canErase(p, s)) { this.strokes.delete(id); this.live.delete(s); } });
      this.redraw();
    }
    spot(p, x, y) {
      let s = this.spots.get(p.identity);
      if (!s) { s = { node: el('span', 'spot') }; this.spots.set(p.identity, s); this.sheet.append(s.node); }
      s.node.textContent = (p.name || p.identity).trim().split(/\s+/).pop();
      s.node.style.left = int(x, W) / W * 100 + '%'; s.node.style.top = int(y, H) / H * 100 + '%';
      clearTimeout(s.timer);
      s.timer = setTimeout(() => { s.node.remove(); this.spots.delete(p.identity); }, 1600);
    }

    /* ---------- Người dùng bấm ---------- */
    toggle() {
      if (this.shown) {
        const all = this.canWrite(this.me) && (this.isHost(this.me) || this.by === this.me.identity);
        this.shown = false; this.lift();
        if (all) this.send({ k: 'v', v: false }); // người khác chỉ ẩn bảng ở máy mình
      } else {
        this.shown = true;
        if (this.canWrite(this.me)) { this.by = this.me.identity; this.send({ k: 'v', v: true }); }
      }
      this.onChange();
    }
    turn(step) {
      const to = this.page + step, writes = this.canWrite(this.me);
      if (to < 0 || to >= (writes ? MAX_PAGES : this.pages)) return;
      this.lift();
      this.page = to; this.pages = Math.max(this.pages, to + 1);
      if (writes) this.send({ k: 'g', g: this.page, n: this.pages }); // người xem lật riêng ở máy mình
      this.redraw(); this.onChange();
    }
    undo() {
      this.lift();
      let id;
      while ((id = this.mine.pop())) if ([...this.strokes.keys()].some(x => base(x) === id)) break;
      if (id) { this.remove(new Set([id]), this.me); this.send({ k: 'd', ids: [id] }); }
    }
    /** Bấm hai lần mới xóa, vì xóa là mất ở mọi máy. */
    clear() {
      if (!this.sure) { this.sure = setTimeout(() => { this.sure = null; this.render(); }, 3000); return this.render(); }
      clearTimeout(this.sure); this.sure = null;
      this.lift(); this.wipe(this.page, this.me); this.send({ k: 'x', g: this.page }); this.render();
    }
    setOpen(open) { this.open = open; if (!open) this.writers.clear(); this.tellRights(); }
    allow(identity, yes) { if (yes) this.writers.add(identity); else this.writers.delete(identity); this.tellRights(); }
    tellRights() { this.send({ k: 'o', v: this.open, w: [...this.writers] }); this.onChange(); }
    save() {
      const c = document.createElement('canvas');
      c.width = 1920; c.height = 1200;
      const x = c.getContext('2d');
      x.fillStyle = '#fbfcff'; x.fillRect(0, 0, c.width, c.height);
      x.scale(c.width / W, c.height / H);
      x.strokeStyle = '#dde5f5'; x.lineWidth = 2; x.beginPath();
      for (let i = CELL; i < W; i += CELL) { x.moveTo(i, 0); x.lineTo(i, H); }
      for (let i = CELL; i < H; i += CELL) { x.moveTo(0, i); x.lineTo(W, i); }
      x.stroke();
      this.strokes.forEach(s => { if (s.g === this.page) trace(x, s); });
      c.toBlob(blob => {
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'bang-trang-' + (this.page + 1) + '.png';
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 5000);
      });
    }

    /* ---------- Viết ---------- */
    at(e) {
      const r = this.top.getBoundingClientRect();
      return [int((e.clientX - r.left) / r.width * W, W), int((e.clientY - r.top) / r.height * H, H)];
    }
    down(e) {
      if (e.pointerType === 'pen') this.pen = true;
      if (this.drawing || e.button > 0 || (this.pen && e.pointerType === 'touch')) return; // đã dùng bút thì lòng bàn tay không viết
      if (!this.canWrite(this.me) || this.session.state !== 'connected' || this.asking) return;
      e.preventDefault();
      try { this.top.setPointerCapture(e.pointerId); } catch (err) { /* con trỏ vừa rời */ }
      const d = this.drawing = { id: e.pointerId, tool: this.tool, gone: new Set(), sent: 0 };
      const [x, y] = this.at(e);
      if (d.tool === 'pen' || d.tool === 'mark' || d.tool === 'line') {
        if (this.strokes.size >= MAX_STROKES) { this.drawing = null; return this.onNote('boardFull'); }
        d.base = Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8);
        d.part = 0;
        this.mine.push(d.base);
        this.fresh(d, [x, y]);
      }
      if (d.tool !== 'line') d.timer = setInterval(() => this.flush(), d.tool === 'point' ? POINTER_MS : FLUSH_MS);
      this.move(e);
    }
    fresh(d, p) {
      const s = d.s = { id: d.base + '.' + d.part, by: this.me.identity, t: d.tool === 'mark' ? 1 : 0, c: this.color, w: this.size, g: this.page, p };
      d.part += 1; d.sent = 0;
      this.strokes.set(s.id, s); this.live.add(s);
    }
    move(e) {
      const d = this.drawing;
      if (!d || e.pointerId !== d.id) return;
      const list = e.getCoalescedEvents ? e.getCoalescedEvents() : [];
      for (const one of list.length ? list : [e]) {
        const [x, y] = this.at(one);
        if (d.tool === 'line') d.s.p = [d.s.p[0], d.s.p[1], x, y];
        else if (d.tool === 'point') d.spot = [x, y];
        else if (d.tool === 'erase') { // vuốt nhanh thì các điểm cách xa nhau: xét cả quãng đường ở giữa
          const [fx, fy] = d.last || [x, y], steps = Math.max(1, Math.ceil(Math.hypot(x - fx, y - fy) / 30));
          for (let i = 1; i <= steps; i++) {
            const px = fx + (x - fx) * i / steps, py = fy + (y - fy) * i / steps;
            this.strokes.forEach(s => { if (s.g === this.page && !d.gone.has(base(s.id)) && this.canErase(this.me, s) && touches(s, px, py, 26)) d.gone.add(base(s.id)); });
          }
          d.last = [x, y];
        }
        else {
          const p = d.s.p, n = p.length;
          if (Math.abs(p[n - 2] - x) + Math.abs(p[n - 1] - y) < 5) continue;
          p.push(x, y);
          if (p.length >= MAX_POINTS * 2) { this.flush(true); this.fresh(d, [x, y]); }
        }
      }
      if (d.gone.size) this.remove(d.gone, this.me);
      this.paint();
    }
    flush(end) {
      const d = this.drawing;
      if (!d) return;
      if (d.spot) { this.send({ k: 'l', x: d.spot[0], y: d.spot[1] }, { lossy: true }); d.spot = null; }
      if (d.gone.size) { this.send({ k: 'd', ids: [...d.gone] }); d.gone = new Set(); }
      if (!d.s || (!end && d.sent === d.s.p.length)) return;
      this.send({ ...this.pack(d.s), p: d.s.p.slice(d.sent), o: d.sent / 2, e: end ? 1 : 0 });
      d.sent = d.s.p.length;
      if (end) { this.live.delete(d.s); if (!this.dirty && d.s.g === this.page) trace(this.ink, d.s); }
    }
    /** Nhấc bút: gửi nốt phần còn lại. */
    lift() {
      const d = this.drawing;
      if (!d) return;
      clearInterval(d.timer);
      this.flush(true);
      this.drawing = null;
      this.paint();
    }

    /* ---------- Vẽ: lớp dưới là nét đã xong, lớp trên là nét đang viết ---------- */
    redraw() { this.dirty = true; this.paint(); }
    paint() {
      if (this.frame) return;
      this.frame = requestAnimationFrame(() => {
        this.frame = 0;
        if (!this.room || !this.low.width) return;
        const wipe = ctx => { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, this.low.width, this.low.height); ctx.setTransform(this.low.width / W, 0, 0, this.low.height / H, 0, 0); };
        if (this.dirty) {
          this.dirty = false;
          wipe(this.ink);
          this.strokes.forEach(s => { if (s.g === this.page && !this.live.has(s)) trace(this.ink, s); });
        }
        wipe(this.wet);
        this.live.forEach(s => { if (s.g === this.page) trace(this.wet, s); });
      });
    }

    build(fullscreen) {
      this.low = el('canvas'); this.top = el('canvas', 'top');
      this.ink = this.low.getContext('2d'); this.wet = this.top.getContext('2d');
      this.sheet = el('div', 'sheet', this.low, this.top);
      this.title = el('span'); this.rule = el('p', 'rule');
      this.buttons = {};
      const button = (key, ic, act) => {
        const b = this.buttons[key] = el('button', 'bt', ...(ic ? [this.icon(ic)] : []));
        b.type = 'button'; b.onclick = act;
        return b;
      };
      const tools = TOOLS.map(k => button(k, k, () => { this.lift(); this.tool = k; this.render(); }));
      const colors = COLORS.map((c, i) => {
        const b = button('color' + i, null, () => { this.color = i; if (this.tool === 'erase' || this.tool === 'point') this.tool = 'pen'; this.render(); });
        b.classList.add('ink'); b.style.setProperty('--c', c);
        return b;
      });
      const size = button('size', null, () => { this.size = (this.size + 1) % SIZES.length; this.render(); });
      size.append(this.dot = el('i', 'nib'));
      this.where = el('span', 'where');
      this.writing = el('div', 'set', ...tools, size, button('undo', 'undo', () => this.undo()), button('clear', 'trash', () => this.clear()));
      this.inks = el('div', 'set', ...colors);
      const pager = el('div', 'set', button('prev', 'left', () => this.turn(-1)), this.where, button('next', 'right', () => this.turn(1)),
        button('save', 'down', () => this.save()), button('full', 'full', () => fullscreen(this.node)));
      this.share = button('everyone', null, () => this.setOpen(!this.open));
      this.share.className = 'pill small';
      this.node = el('section', 'shared board', el('header', '', this.title, this.rule, this.share), el('div', 'desk', this.sheet), el('div', 'kit', this.writing, this.inks, pager));
      this.top.onpointerdown = e => this.down(e);
      this.top.onpointermove = e => this.move(e);
      this.top.onpointerup = this.top.onpointercancel = this.top.onlostpointercapture = e => { if (this.drawing && e.pointerId === this.drawing.id) this.lift(); };
      new ResizeObserver(() => {
        const k = Math.min(2, devicePixelRatio || 1), w = Math.round(this.sheet.clientWidth * k), h = Math.round(this.sheet.clientHeight * k);
        if (!w || (w === this.low.width && h === this.low.height)) return;
        [this.low, this.top].forEach(c => { c.width = w; c.height = h; });
        this.redraw();
      }).observe(this.sheet);
    }

    render() {
      if (!this.room || !this.me) return;
      const writes = this.canWrite(this.me), host = this.isHost(this.me), B = this.buttons;
      const label = (key, text, short) => { B[key].title = text; B[key].setAttribute('aria-label', text); if (short) B[key].textContent = text; };
      this.title.textContent = t('board');
      this.rule.textContent = this.asking ? t('boardLoading') : writes ? '' : t('boardWatch');
      this.writing.hidden = this.inks.hidden = !writes;
      this.share.hidden = !(host && this.room.kind === 'class');
      label('everyone', t(this.open ? 'boardOnlyMe' : 'boardEveryone'), true);
      TOOLS.forEach(k => { label(k, t('bt.' + k)); B[k].setAttribute('aria-pressed', String(this.tool === k)); });
      COLORS.forEach((c, i) => { label('color' + i, t('ink.' + i)); B['color' + i].setAttribute('aria-pressed', String(this.color === i)); });
      label('size', t('bt.size') + ' ' + (this.size + 1) + '/' + SIZES.length);
      this.dot.style.setProperty('--d', [5, 9, 14][this.size] + 'px');
      label('undo', t('bt.undo')); label('clear', t(this.sure ? 'bt.sure' : 'bt.clear')); B.clear.classList.toggle('sure', Boolean(this.sure));
      const last = this.page === this.pages - 1;
      label('prev', t('prevPage')); label('next', t(last && writes ? 'bt.add' : 'nextPage'));
      B.next.firstChild.lastChild.setAttribute('href', last && writes ? '#i-plus' : '#i-right');
      B.prev.disabled = !this.page; B.next.disabled = writes ? this.page >= MAX_PAGES - 1 : last;
      this.where.textContent = (this.page + 1) + '/' + this.pages;
      label('save', t('bt.save')); label('full', t(this.node.classList.contains('fill') || document.fullscreenElement === this.node ? 'small' : 'full'));
      this.top.style.touchAction = writes ? 'none' : 'auto';
      this.top.dataset.tool = writes ? this.tool : '';
    }
  }

  HeliLiveBoard.TOPIC = TOPIC;
  window.HeliLiveBoard = HeliLiveBoard;
})();
