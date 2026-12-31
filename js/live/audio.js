/**
 * HeliLiveAudio : mọi thứ về tiếng, không đụng giao diện.
 *   micOptions()  thiết lập mở mic theo chế độ giọng
 *   MicMeter      thanh mức tiếng thật của mic (chỉ đọc, không phát ra loa)
 *   MicTest       ghi thử vài giây trong bộ nhớ máy, nghe lại rồi xóa
 *   setLoudness() âm lượng người khác, có chặn đỉnh để không vỡ tiếng
 *
 * Số đo làm căn cứ (docs/live-classroom/04-audio-report.md): lọc ồn làm yếu đầu và cuối từ tới 4-5 dB;
 * tự cân âm lượng nâng giọng nhỏ 6-7 dB. Vì vậy chế độ mặc định tắt lọc ồn và bật tự cân.
 */
(function () {
  'use strict';

  const PROFILES = {
    balanced: { noiseSuppression: false, autoGainControl: true },
    natural: { noiseSuppression: false, autoGainControl: false },
    noise: { noiseSuppression: true, autoGainControl: true }
  };
  const CHECKED = ['echoCancellation', 'noiseSuppression', 'autoGainControl'];

  /**
   * Luôn kèm deviceId: SDK 2.26.3 mở lại mic với `audio: true` nếu thiếu, tức là mất hết thiết lập.
   * voiceIsolation phải ghi rõ false, vì SDK mặc định bật và nó lọc mạnh hơn cả lọc ồn.
   */
  function micOptions({ profile, device }) {
    return {
      ...(PROFILES[profile] || PROFILES.balanced),
      echoCancellation: true, // không bao giờ tắt: người khác là người phải nghe vọng, mình thì không biết
      voiceIsolation: false,
      channelCount: { ideal: 1 },
      deviceId: device || { ideal: 'default' }
    };
  }

  /** Trình duyệt có nhận đúng thiết lập không: { settings, refused: ['noiseSuppression', …] } */
  function inspect(track, wanted) {
    const settings = track && track.getSettings ? track.getSettings() : {};
    return { settings, refused: CHECKED.filter(k => settings[k] !== undefined && settings[k] !== wanted[k]) };
  }

  let shared = null;
  function context() {
    if (!shared || shared.state === 'closed') shared = new AudioContext();
    if (shared.state === 'suspended') shared.resume().catch(() => {});
    return shared;
  }

  const QUIET_DB = -50, DEAD_DB = -85, CLIP = 0.985;

  class MicMeter {
    constructor() { this.track = null; this.reset(); }
    reset() { this.level = 0; this.db = -100; this.since = performance.now(); this.lastHeard = this.lastAlive = this.since; this.clips = []; }

    /** Gọi mỗi khung hình cũng được: chỉ nối lại khi track thật sự đổi. */
    follow(track) {
      if (track === this.track) return;
      this.release();
      this.track = track || null;
      this.reset();
      if (!track || track.readyState !== 'live') return;
      const ctx = context();
      this.analyser = ctx.createAnalyser();
      this.analyser.fftSize = 1024;
      this.data = new Float32Array(1024);
      this.source = ctx.createMediaStreamSource(new MediaStream([track]));
      this.source.connect(this.analyser); // không nối tới loa
    }

    /** Lên ngay lập tức, xuống từ từ. level là 0..1 trên thang -60..0 dB. */
    read(now = performance.now()) {
      if (!this.analyser) return this.level = 0;
      this.analyser.getFloatTimeDomainData(this.data);
      let sum = 0, peak = 0;
      for (const v of this.data) { sum += v * v; const a = Math.abs(v); if (a > peak) peak = a; }
      this.db = 10 * Math.log10(sum / this.data.length + 1e-10);
      if (this.db > QUIET_DB) this.lastHeard = now;
      if (this.db > DEAD_DB) this.lastAlive = now;
      if (peak >= CLIP) this.clips.push(now);
      while (this.clips.length && now - this.clips[0] > 3000) this.clips.shift();
      const target = Math.min(1, Math.max(0, (this.db + 60) / 54));
      return this.level = Math.max(target, this.level - 0.045);
    }

    /** 'clipped' vỡ tiếng | 'dead' không có tín hiệu | 'quiet' quá nhỏ | '' ổn */
    warning(now = performance.now()) {
      if (!this.analyser) return '';
      if (this.clips.length >= 4) return 'clipped';
      if (now - this.lastAlive > 4000) return 'dead';
      return now - this.lastHeard > 6000 ? 'quiet' : '';
    }

    release() {
      if (this.source) this.source.disconnect();
      this.source = this.analyser = null;
      this.track = null;
      this.level = 0;
    }
  }

  const TEST_MAX_MS = 12000;

  class MicTest {
    constructor(onChange) { this.onChange = onChange; this.state = 'idle'; this.url = null; }
    get supported() { return typeof MediaRecorder === 'function'; }

    start(track) {
      this.clear();
      const recorder = this.recorder = new MediaRecorder(new MediaStream([track]), { audioBitsPerSecond: 128000 });
      const parts = [];
      recorder.ondataavailable = e => { if (e.data.size) parts.push(e.data); };
      recorder.onstop = () => {
        clearTimeout(this.timer);
        if (this.recorder !== recorder) return; // đã xóa hoặc đóng giữa chừng
        this.recorder = null;
        this.url = parts.length ? URL.createObjectURL(new Blob(parts, { type: recorder.mimeType })) : null;
        this.set(this.url ? 'ready' : 'idle');
      };
      recorder.start();
      this.timer = setTimeout(() => this.stop(), TEST_MAX_MS);
      this.set('recording');
    }
    stop() { if (this.recorder && this.recorder.state !== 'inactive') this.recorder.stop(); }

    async play(sinkId) {
      if (!this.url) return;
      const player = this.player = new Audio(this.url);
      this.set('playing');
      if (sinkId && player.setSinkId) await player.setSinkId(sinkId).catch(() => {});
      player.onended = () => { if (this.player === player) { this.player = null; this.set('ready'); } };
      if (this.player !== player) return; // đã xóa trong lúc loa còn đang mở
      try { await player.play(); }
      catch (err) {
        if (this.player !== player) return;
        this.player = null; this.set('ready');
        throw err;
      }
      if (this.player !== player) player.pause();
    }
    pause() { if (this.player) { this.player.pause(); this.player = null; this.set('ready'); } }

    /** Xóa hẳn: bản ghi chỉ từng nằm trong bộ nhớ của trang. */
    clear() {
      clearTimeout(this.timer);
      const recorder = this.recorder;
      this.recorder = null;
      if (recorder && recorder.state !== 'inactive') recorder.stop();
      if (this.player) { this.player.pause(); this.player = null; }
      if (this.url) { URL.revokeObjectURL(this.url); this.url = null; }
      this.set('idle');
    }
    set(state) { this.state = state; this.onChange(); }
  }

  /* ---------- Nghe người khác ----------
   * Mặc định phát bằng thẻ <audio>. Bộ khử vọng của trình duyệt phải biết loa đang phát gì thì mới trừ được khỏi mic:
   * tiếng phát qua thẻ <audio> thì trình duyệt nào cũng biết, còn tiếng đi qua Web Audio thì chỉ Chrome mới trên máy tính biết
   * (đo được: khử vọng kiểu cũ + Web Audio thì vọng còn nguyên). Vì vậy to hơn 100% chỉ mở ở nơi đã đo là an toàn. */
  const agent = navigator.userAgentData;
  const chromium = agent && !agent.mobile && /Windows|macOS|Linux/.test(agent.platform || '') && (agent.brands || []).find(b => b.brand === 'Chromium');
  const LOUDEST = chromium && Number(chromium.version) >= 120 ? 3 : 1;
  const TRIM = 0.75; // bù lại mức tự nâng của bộ chặn đỉnh, để 100% đúng bằng tiếng gốc
  const chains = new WeakMap();
  let speakers = null, sink = '';

  function setSpeaker(id) {
    sink = id || '';
    if (speakers && speakers.setSinkId) speakers.setSinkId(sink).catch(() => {});
  }
  /** volume: 1 = nguyên gốc, tối đa LOUDEST. Mỗi track chỉ phát theo đúng một đường: thẻ <audio>, hoặc Web Audio khi cần to hơn 100%. */
  function setLoudness(track, volume) {
    if (volume <= 1 || LOUDEST <= 1) {
      if (chains.delete(track)) { track.setWebAudioPlugins([]); track.setAudioContext(undefined); }
      track.setVolume(Math.min(1, volume));
      return;
    }
    if (!speakers || speakers.state === 'closed') { speakers = new AudioContext(); if (sink) setSpeaker(sink); }
    if (speakers.state === 'suspended') speakers.resume().catch(() => {});
    let boost = chains.get(track);
    if (!boost) {
      boost = speakers.createGain();
      const limiter = speakers.createDynamicsCompressor();
      limiter.threshold.value = -6; limiter.knee.value = 0; limiter.ratio.value = 20;
      limiter.attack.value = 0.002; limiter.release.value = 0.12;
      boost.gain.value = volume;
      chains.set(track, boost);
      track.setWebAudioPlugins([boost, limiter]);
      track.setAudioContext(speakers); // SDK tự tắt tiếng thẻ <audio> nên không phát hai lần
      track.setVolume(TRIM);
    }
    boost.gain.setTargetAtTime(volume, speakers.currentTime, 0.03);
  }
  function restSpeakers() { if (speakers && speakers.state === 'running') speakers.suspend().catch(() => {}); }

  window.HeliLiveAudio = { PROFILES: Object.keys(PROFILES), micOptions, inspect, context, MicMeter, MicTest, LOUDEST, setLoudness, setSpeaker, restSpeakers };
})();
