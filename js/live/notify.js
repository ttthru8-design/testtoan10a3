/**
 * HeliLiveNotify : quyết định sự kiện nào được báo, báo bằng gì. Không vẽ gì, không nghe LiveKit trực tiếp.
 *
 *   push(kind, { who, from, text, key, reading, still })   một sự kiện THẬT vừa xảy ra
 *   prefs, set(), reset()                                  lựa chọn của người dùng, đi theo tài khoản
 *   HeliLiveNotify.read(text, …)                           kiểm gói sự kiện của phòng (nhắc tên, thông báo lớp)
 *
 * Lưu: trong hồ sơ đăng nhập của Supabase (khóa heli_notify, cạnh họ tên và lớp), kèm một bản trên máy.
 * Đây chỉ là sở thích nên không dùng để xét quyền gì cả.
 */
(function () {
  'use strict';
  /* group: công tắc trong cài đặt. rank: việc gấp hơn có số lớn hơn. gap: khoảng lặng giữa hai lần kêu (ms). pool: gộp trong bấy lâu (ms). */
  const KINDS = {
    join: { group: 'join', rank: 1, gap: 4000, pool: 700, log: true },
    leave: { group: 'leave', rank: 1, gap: 4000, pool: 700, log: true },
    hand: { group: 'hand', rank: 2, gap: 1500, pool: 300, log: true },
    handDown: { group: 'hand', rank: 0, mute: true, log: true },
    chat: { group: 'chat', rank: 1, gap: 5000 },
    mention: { group: 'mention', rank: 3, gap: 1500, log: true },
    announce: { group: 'announce', rank: 3, gap: 1500, log: true },
    start: { group: 'announce', rank: 3, log: true },
    end: { group: 'announce', rank: 3, log: true },
    quiz: { group: 'quiz', rank: 3, gap: 1500, log: true },
    knock: { group: 'knock', rank: 2, gap: 4000, log: true },
    lost: { group: 'link', rank: 3, log: true },
    back: { group: 'link', rank: 3, log: true },
    weak: { group: 'link', rank: 1, mute: true, log: true, gap: 60000 },
    strong: { group: 'link', rank: 1, mute: true }
  };
  const GROUPS = { join: 'join', leave: 'leave', chat: 'chat', mention: 'mention', hand: 'hand', announce: 'announce', quiz: 'quiz', link: 'back', knock: 'knock' }; // công tắc → âm nghe thử
  const MODES = ['normal', 'focus', 'present', 'silent'];
  const KEEP = { focus: ['mention', 'announce', 'start', 'end', 'quiz', 'lost', 'back', 'knock'], present: ['announce', 'end', 'lost', 'back'] };
  const DEFAULTS = { on: null, vol: 0.6, mode: 'normal', off: [], reading: false, auto: true };
  const META = 'heli_notify', LOCAL = 'heli_live_notify', TOPIC = 'heliora.event', VERSION = 1;
  const LOG_MAX = 60, TEXT_MAX = 300;

  function clean(raw) {
    const v = raw && typeof raw === 'object' ? raw : {};
    const vol = Number(v.vol);
    return {
      on: typeof v.on === 'boolean' ? v.on : null, // null: chưa từng chọn
      vol: v.vol != null && vol >= 0 && vol <= 1 ? vol : DEFAULTS.vol,
      mode: MODES.includes(v.mode) ? v.mode : 'normal',
      off: Array.isArray(v.off) ? Object.keys(GROUPS).filter(g => v.off.includes(g)) : [],
      reading: v.reading === true,
      auto: v.auto !== false,
      at: Number(v.at) > 0 ? Number(v.at) : 0
    };
  }

  class HeliLiveNotify {
    /** isHost, isClass, sharing: hỏi trạng thái thật đúng lúc cần. onShow(item): vẽ. onChange(): lựa chọn hoặc nhật ký vừa đổi. */
    constructor({ sound, client, isHost, sharing, onShow, onChange }) {
      Object.assign(this, { sound, client, isHost, sharing, onShow, onChange });
      this.prefs = clean(null);
      this.account = null;
      this.synced = 'local'; // local | saving | cloud
      this.known = false;    // đã đọc được bản trên tài khoản
      this.early = {};
      this.mutedUntil = 0;
      this.log = [];
      this.fresh = 0;      // số mục chưa xem trong nhật ký
      this.rang = new Map(); // loại → lần kêu gần nhất
      this.keys = new Map(); // khóa → lần gần nhất, chống báo lại cùng một việc
      this.pools = new Map();
      this.result = '';    // kết quả của lần gần nhất, để kiểm thử
    }

    /* ---------- Lựa chọn ---------- */
    get mode() { return this.prefs.auto && this.prefs.mode !== 'silent' && this.sharing() ? 'present' : this.prefs.mode; }
    get muted() { return Date.now() < this.mutedUntil; }
    set(change) {
      this.prefs = clean({ ...this.prefs, ...change, at: Date.now() });
      if (!this.known) Object.assign(this.early, change); // chưa kịp thấy bản trên tài khoản: nhớ riêng để gộp, không đè
      this.sound.volume = this.prefs.vol;
      this.keep();
      clearTimeout(this.saving);
      this.saving = setTimeout(() => this.upload(), 1200); // kéo thanh âm lượng chỉ gửi một lần
      this.onChange();
    }
    toggle(group, on) { this.set({ off: on ? this.prefs.off.filter(g => g !== group) : [...this.prefs.off, group] }); }
    reset() { this.mutedUntil = 0; this.set({ ...DEFAULTS, on: this.prefs.on }); }
    mute(ms) {
      this.mutedUntil = ms ? Date.now() + ms : 0;
      clearTimeout(this.unmuting);
      if (ms) this.unmuting = setTimeout(() => this.onChange(), ms + 50);
      this.onChange();
    }

    /* ---------- Đi theo tài khoản: bản nào sửa sau cùng thì thắng, không ghi đè khi người dùng chưa đổi gì ---------- */
    get place() { return LOCAL + ':' + this.account; }
    keep() { if (this.account) try { localStorage.setItem(this.place, JSON.stringify(this.prefs)); } catch (e) { /* bị chặn lưu trữ */ } }
    async signIn(id) {
      if (id === this.account) return;
      clearTimeout(this.saving);
      this.account = id;
      this.synced = 'local';
      this.known = false; this.early = {};
      let local = null;
      if (id) try { local = JSON.parse(localStorage.getItem(this.place)); } catch (e) { /* hỏng thì coi như chưa có */ }
      this.prefs = clean(local);
      this.sound.volume = this.prefs.vol;
      this.onChange();
      await this.pull();
    }
    async pull() {
      const id = this.account;
      if (!id || !this.client || !this.client.auth.getUser) return;
      let user = null;
      try { user = ((await this.client.auth.getUser()).data || {}).user; } catch (e) { return; }
      if (this.account !== id || !user || user.id !== id) return;
      const cloud = clean((user.user_metadata || {})[META]);
      const early = this.early;
      this.known = true; this.early = {};
      if (cloud.at && Object.keys(early).length) { this.prefs = clean({ ...cloud, ...early, at: Date.now() }); this.sound.volume = this.prefs.vol; this.keep(); }
      if (cloud.at > this.prefs.at) { this.prefs = cloud; this.sound.volume = cloud.vol; this.keep(); this.synced = 'cloud'; }
      else if (this.prefs.at > cloud.at) return this.upload();
      else if (cloud.at) this.synced = 'cloud';
      this.onChange();
    }
    async upload() {
      const id = this.account, sent = this.prefs;
      if (!id || !sent.at || !this.client || !this.client.auth.updateUser) return;
      if (!this.known) return this.pull(); // lần đọc trước hỏng vì mạng: đọc lại rồi mới ghi
      this.synced = 'saving';
      let ok = false;
      try { ok = !(await this.client.auth.updateUser({ data: { [META]: sent } })).error; } catch (e) { /* mất mạng: bản trên máy còn đó, lần sau gửi lại */ }
      if (this.account !== id || this.prefs !== sent) return;
      this.synced = ok ? 'cloud' : 'local';
      this.onChange();
    }

    /* ---------- Sự kiện ---------- */
    /** Vào phòng mới: quên hết việc cũ. */
    begin() {
      this.pools.forEach(p => clearTimeout(p.timer));
      this.pools.clear(); this.rang.clear(); this.keys.clear();
      this.log = []; this.fresh = 0;
      this.onChange();
    }
    stop() { this.pools.forEach(p => clearTimeout(p.timer)); this.pools.clear(); }

    push(kind, event = {}) {
      const rule = KINDS[kind];
      if (!rule) return;
      const now = Date.now();
      if (event.key) { // cùng một việc lặp lại trong 8 giây: bỏ
        if (now - (this.keys.get(event.key) || 0) < 8000) { this.result = 'same'; return; }
        this.keys.set(event.key, now);
        if (this.keys.size > 300) this.keys.delete(this.keys.keys().next().value);
      }
      if (rule.mute && rule.gap && now - (this.rang.get(kind) || 0) < rule.gap) return;
      if (!rule.pool) return this.tell(kind, [event]);
      const pool = this.pools.get(kind);
      if (pool) { pool.events.push(event); return; }
      const next = { events: [event], timer: setTimeout(() => { this.pools.delete(kind); this.tell(kind, next.events); }, rule.pool) };
      this.pools.set(kind, next);
    }
    /** Đổi ý trước khi kịp báo: hạ tay ngay sau khi giơ. */
    cancel(kind, from) { const pool = this.pools.get(kind); if (pool) pool.events = pool.events.filter(e => e.from !== from); }

    tell(kind, events) {
      if (!events.length) return;
      const rule = KINDS[kind], last = events[events.length - 1];
      const item = { kind, rank: rule.rank, at: new Date(), people: events.filter(e => e.who).map(e => ({ name: e.who, id: e.from })), text: String(last.text || ''), back: Boolean(last.back) };
      const reading = events.every(e => e.reading) && !(kind === 'chat' && this.prefs.reading);
      if (rule.log) { this.log.unshift(item); this.log.length = Math.min(this.log.length, LOG_MAX); this.fresh += 1; }
      item.sound = this.result = events.every(e => e.still) ? 'still' : this.ring(kind, reading && kind === 'chat');
      if (rule.mute) this.rang.set(kind, Date.now());
      // Đang trình bày thì việc nhỏ chỉ vào nhật ký, không hiện đè lên bài giảng
      item.show = !reading && !(this.mode === 'present' && rule.rank < 2);
      this.onShow(item);
      this.onChange();
    }

    ring(kind, reading) {
      const rule = KINDS[kind], p = this.prefs, now = Date.now();
      if (rule.mute) return 'visual';
      if (p.on !== true) return 'off';
      if (this.muted) return 'muted';
      if (p.off.includes(rule.group)) return 'group';
      const mode = this.mode;
      if (mode === 'silent') return 'mode';
      if (mode !== 'normal' && !KEEP[mode].includes(kind) && !(kind === 'hand' && this.isHost())) return 'mode'; // tay của học sinh luôn tới giáo viên
      if (reading) return 'reading';
      if (rule.gap && now - (this.rang.get(kind) || 0) < rule.gap) return 'gap';
      const done = this.sound.play(kind, rule.rank);
      if (done === 'played' || done === 'queued') this.rang.set(kind, now);
      return done;
    }

    seen() { if (this.fresh) { this.fresh = 0; this.onChange(); } }
    clear() { this.log = []; this.fresh = 0; this.onChange(); }

    /* ---------- Gói sự kiện của phòng ---------- */
    static write(k, room, text) {
      return JSON.stringify({ v: VERSION, k, id: Date.now().toString(36) + Math.random().toString(36).slice(2, 8), room, ...(text ? { text: String(text).slice(0, TEXT_MAX) } : {}) });
    }
    /** Trả về { k, id, text } hoặc null. from và host lấy từ LiveKit (vai trò do máy chủ ký), không lấy trong gói. */
    read(raw, { room, from, host }) {
      if (typeof raw !== 'string' || raw.length > 2000) return null;
      let m;
      try { m = JSON.parse(raw); } catch (e) { return null; }
      if (!m || m.v !== VERSION || m.room !== room || typeof m.id !== 'string' || !/^[a-z0-9]{6,40}$/.test(m.id)) return null;
      if (m.k === 'announce') { if (!host || typeof m.text !== 'string' || !m.text.trim()) return null; }
      else if (m.k !== 'mention') return null;
      const key = 'event:' + from + ':' + m.id;
      if (this.keys.has(key)) return null;
      this.keys.set(key, Date.now());
      if (this.keys.size > 300) this.keys.delete(this.keys.keys().next().value);
      return { k: m.k, id: m.id, text: m.k === 'announce' ? m.text.trim().slice(0, TEXT_MAX) : '' };
    }
  }

  Object.assign(HeliLiveNotify, { KINDS, GROUPS, MODES, DEFAULTS, TOPIC, TEXT_MAX, clean });
  window.HeliLiveNotify = HeliLiveNotify;
})();
