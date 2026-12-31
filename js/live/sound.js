/**
 * HeliLiveSound : toàn bộ âm báo của phòng học, một AudioContext duy nhất. Không đụng mic, không đụng tiếng của LiveKit.
 *
 *   const s = new HeliLiveSound({ speaker, talking });
 *   await s.unlock();        gọi trong một cú bấm; trả về true nếu trình duyệt cho phát
 *   s.play('join', 1);       phát hoặc bỏ qua, không bao giờ thử lại khi đang bị chặn
 *   s.rest();                rời phòng: cho loa nghỉ
 *
 * Các âm được tổng hợp tại chỗ, không có tệp ngoài. Nốt nằm trong khoảng 170-990 Hz, cắt trên 3,2 kHz cho khỏi chói.
 */
(function () {
  'use strict';
  /* Mỗi nốt: [tần số, bắt đầu, ngân, độ lớn, chất]. Chất: soft gỗ êm · bell chuông nhỏ · pluck gảy ngắn · warm ngân ấm · knock gõ */
  const CUES = {
    join: [[392, 0, 0.26, 0.8, 'soft'], [523.3, 0.12, 0.42, 0.8, 'soft']],
    leave: [[440, 0, 0.22, 0.45, 'soft'], [329.6, 0.13, 0.36, 0.42, 'soft']],
    hand: [[659.3, 0, 0.3, 0.7, 'bell'], [659.3, 0.16, 0.3, 0.7, 'bell'], [880, 0.32, 0.5, 0.62, 'bell']],
    chat: [[587.3, 0, 0.13, 0.5, 'pluck']],
    mention: [[587.3, 0, 0.15, 0.8, 'pluck'], [880, 0.1, 0.28, 0.8, 'pluck']],
    announce: [[349.2, 0, 0.7, 0.6, 'warm'], [440, 0.14, 0.62, 0.6, 'warm'], [523.3, 0.28, 0.62, 0.62, 'warm']],
    start: [[392, 0, 0.3, 0.6, 'warm'], [523.3, 0.17, 0.3, 0.6, 'warm'], [659.3, 0.34, 0.56, 0.62, 'warm']],
    end: [[659.3, 0, 0.3, 0.55, 'warm'], [523.3, 0.19, 0.3, 0.55, 'warm'], [392, 0.38, 0.6, 0.55, 'warm']],
    quiz: [[523.3, 0, 0.1, 0.75, 'pluck'], [523.3, 0.12, 0.1, 0.75, 'pluck'], [784, 0.24, 0.3, 0.75, 'pluck']],
    knock: [[220, 0, 0.12, 1, 'knock'], [220, 0.17, 0.12, 1, 'knock']],
    lost: [[392, 0, 0.36, 0.5, 'warm'], [311.1, 0.26, 0.5, 0.5, 'warm']],
    back: [[311.1, 0, 0.26, 0.55, 'soft'], [392, 0.13, 0.26, 0.6, 'soft'], [622.3, 0.26, 0.46, 0.5, 'soft']]
  };
  /* Bồi âm của từng chất: [bội số, độ lớn, tắt nhanh gấp mấy lần] */
  const VOICES = {
    soft: { rise: 0.012, parts: [[1, 1, 1], [2, 0.16, 1.8]] },
    bell: { rise: 0.004, parts: [[1, 1, 1], [2.76, 0.16, 2.6]] },
    pluck: { rise: 0.003, parts: [[1, 1, 1], [2, 0.3, 2], [3, 0.1, 3]] },
    warm: { rise: 0.045, parts: [[1, 1, 1], [2, 0.22, 1.2], [3, 0.07, 1.5]] },
    knock: { rise: 0.002, parts: [[1, 1, 1], [1.52, 0.5, 1.7], [2.41, 0.2, 2.4]] }
  };
  const PEAK = 0.2; // ở 100% vẫn thấp hơn giọng nói bình thường
  const duration = name => Math.max(...CUES[name].map(n => n[1] + n[2]));

  /** Viết một âm vào ctx từ mốc at. Dùng chung cho loa thật và cho bản dựng khi kiểm âm. */
  function draw(ctx, out, name, at) {
    const tone = ctx.createBiquadFilter();
    tone.type = 'lowpass'; tone.frequency.value = 3200; tone.Q.value = 0.4;
    tone.connect(out);
    let last = null;
    CUES[name].forEach(([hz, from, long, loud, voice]) => {
      const v = VOICES[voice];
      v.parts.forEach(([times, part, fast]) => {
        const osc = ctx.createOscillator(), env = ctx.createGain();
        const start = at + from, stop = start + long / fast;
        osc.frequency.value = hz * times;
        env.gain.setValueAtTime(0, start);
        env.gain.linearRampToValueAtTime(loud * part * PEAK, start + v.rise);
        env.gain.setTargetAtTime(0, start + v.rise, (stop - start - v.rise) / 4.2);
        env.gain.linearRampToValueAtTime(0, stop + 0.02);
        osc.connect(env); env.connect(tone);
        osc.start(start); osc.stop(stop + 0.03);
        if (!last || stop > last.stop) last = { osc, stop };
      });
    });
    last.osc.onended = () => tone.disconnect();
  }

  class HeliLiveSound {
    constructor({ speaker, talking, onChange } = {}) {
      Object.assign(this, { speaker: speaker || (() => ''), talking: talking || (() => false), onChange: onChange || (() => {}) });
      this.ctx = null;
      this.volume = 0.6;
      this.busy = 0;       // lúc âm đang phát kết thúc
      this.waiting = null; // nhiều nhất một âm chờ, âm quan trọng hơn thay âm kém hơn
      this.sink = '';
    }
    get supported() { return typeof AudioContext === 'function'; }
    get ready() { return Boolean(this.ctx) && this.ctx.state === 'running'; }

    /** Chỉ gọi trong một cú bấm hoặc phím của người dùng. */
    async unlock() {
      if (!this.supported) return false;
      clearTimeout(this.resting);
      if (!this.ctx || this.ctx.state === 'closed') {
        this.ctx = new AudioContext({ latencyHint: 'interactive' });
        this.master = this.ctx.createGain();
        this.master.connect(this.ctx.destination);
        this.sink = '';
        this.ctx.onstatechange = () => this.onChange();
      }
      if (this.ctx.state !== 'running') await Promise.race([this.ctx.resume().catch(() => {}), new Promise(done => setTimeout(done, 900))]);
      this.route();
      this.onChange();
      return this.ready;
    }
    /** Theo đúng loa người dùng đã chọn; loa đã rút thì để loa mặc định. */
    route() {
      const id = this.speaker() || '';
      if (!this.ctx || !this.ctx.setSinkId || id === this.sink) return;
      this.sink = id;
      this.ctx.setSinkId(id).catch(() => {});
    }

    /** Trả về 'played' | 'queued' | 'dropped' | 'locked'. */
    play(name, rank = 1, now = performance.now()) {
      if (!CUES[name]) return 'dropped';
      if (!this.ready) return 'locked'; // không thử mở lại: việc đó cần một cú bấm
      if (now < this.busy) {
        if (this.waiting && this.waiting.rank >= rank) return 'dropped';
        if (this.waiting) clearTimeout(this.waiting.timer);
        const wait = { rank, timer: setTimeout(() => { if (this.waiting === wait) { this.waiting = null; this.play(name, rank); } }, this.busy - now + 20) };
        this.waiting = wait;
        return 'queued';
      }
      this.route();
      this.busy = now + duration(name) * 1000 + 140;
      // Có người đang nói thì âm báo nhường: nhỏ đi một nửa
      this.master.gain.value = this.volume * (this.talking() ? 0.5 : 1);
      draw(this.ctx, this.master, name, this.ctx.currentTime + 0.02);
      return 'played';
    }

    rest(after = 1800) {
      clearTimeout(this.resting);
      this.resting = setTimeout(() => {
        if (this.waiting) { clearTimeout(this.waiting.timer); this.waiting = null; }
        if (this.ready) this.ctx.suspend().catch(() => {});
      }, after);
    }
    close() {
      clearTimeout(this.resting);
      if (this.waiting) clearTimeout(this.waiting.timer);
      this.waiting = null;
      if (this.ctx && this.ctx.state !== 'closed') this.ctx.close().catch(() => {});
      this.ctx = null;
    }
  }

  Object.assign(HeliLiveSound, { CUES: Object.keys(CUES), duration, draw });
  window.HeliLiveSound = HeliLiveSound;
})();
