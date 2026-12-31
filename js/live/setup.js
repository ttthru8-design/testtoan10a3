/**
 * HeliLiveSetup : hộp thử thiết bị trước khi vào phòng, và cũng là phần cài đặt trong lúc gọi.
 * Không tự mở mic hay camera: chỉ mở khi người dùng bấm Thử, và tắt hẳn khi đóng hộp.
 */
(function () {
  'use strict';
  const { t } = window.HeliLiveText;
  const KEY = 'heli_live_devices';
  const KINDS = ['audioinput', 'videoinput', 'audiooutput'];

  function load() {
    try { const v = JSON.parse(localStorage.getItem(KEY)); return v && typeof v === 'object' ? v : {}; } catch (e) { return {}; }
  }

  class HeliLiveSetup {
    constructor({ dialog, session, onJoin }) {
      Object.assign(this, { dialog, session, onJoin });
      this.q = sel => dialog.querySelector(sel);
      this.stream = { audio: null, video: null };
      this.room = null;
      this.devices = [];
      this.error = null;
      this.busy = false;
      this.saved = load();
      KINDS.forEach(kind => { if (typeof this.saved[kind] === 'string') session.devices[kind] = this.saved[kind]; });
      session.headphones = this.saved.headphones === true;
      session.setVolume(this.saved.volume == null ? 1.5 : this.saved.volume);
      session.setMode(this.saved.mode);

      KINDS.forEach(kind => { this.q('#' + kind).onchange = e => this.choose(kind, e.target.value); });
      this.q('#tryMic').onclick = () => this.test('audio');
      this.q('#tryCam').onclick = () => this.test('video');
      this.q('#trySpeaker').onclick = () => this.beep();
      this.q('#headphones').onchange = e => this.guard(async () => {
        this.save('headphones', e.target.checked);
        await session.setHeadphones(e.target.checked);
        if (this.stream.audio) await this.open('audio');
      });
      this.q('#volume').oninput = e => { session.setVolume(e.target.value); this.save('volume', session.volume); this.render(); };
      this.q('#mode').onchange = e => { session.setMode(e.target.value); this.save('mode', session.mode); this.render(); };
      this.q('#enter').onclick = () => { const room = this.room; dialog.close(); onJoin(room); };
      this.q('#closeSetup').onclick = () => dialog.close();
      dialog.addEventListener('close', () => { this.stop('audio'); this.stop('video'); this.error = null; });
      if (navigator.mediaDevices && navigator.mediaDevices.addEventListener) navigator.mediaDevices.addEventListener('devicechange', () => this.list());
    }

    save(key, value) {
      this.saved[key] = value;
      try { localStorage.setItem(KEY, JSON.stringify(this.saved)); } catch (e) { /* bỏ qua */ }
    }

    async show(room) {
      this.room = room || null;
      this.error = null;
      if (!this.dialog.open) this.dialog.showModal();
      this.render();
      await this.list();
    }

    async list() {
      try { this.devices = await navigator.mediaDevices.enumerateDevices(); } catch (e) { this.devices = []; }
      this.render();
    }

    async guard(action) {
      if (this.busy) return;
      this.busy = true; this.error = null; this.render();
      try { await action(); } catch (err) { this.error = err.code || window.HeliLiveSession.mediaCode(err); }
      this.busy = false; this.render();
    }

    choose(kind, id) {
      return this.guard(async () => {
        this.save(kind, id);
        await this.session.selectDevice(kind, id);
        if (kind === 'audioinput' && this.stream.audio) await this.open('audio');
        if (kind === 'videoinput' && this.stream.video) await this.open('video');
      });
    }

    test(what) { return this.guard(async () => { if (this.stream[what]) this.stop(what); else await this.open(what); }); }

    async open(what) {
      this.stop(what);
      if (!navigator.mediaDevices) throw Object.assign(new Error(), { code: 'device_error' });
      const stream = await navigator.mediaDevices.getUserMedia(what === 'audio' ? { audio: this.session.micOptions() } : { video: this.session.cameraOptions() });
      if (!this.dialog.open) { stream.getTracks().forEach(track => track.stop()); return; } // đóng hộp lúc còn đang hỏi quyền
      this.stream[what] = stream;
      if (what === 'video') this.q('#preview').srcObject = stream;
      else this.meter(stream);
      await this.list(); // có quyền rồi trình duyệt mới cho biết tên thiết bị
    }

    stop(what) {
      const stream = this.stream[what];
      if (stream) stream.getTracks().forEach(track => track.stop());
      this.stream[what] = null;
      if (what === 'video') this.q('#preview').srcObject = null;
      if (what === 'audio' && this.audio) { this.audio.close().catch(() => {}); this.audio = null; this.q('#level').value = 0; }
    }

    meter(stream) {
      const audio = this.audio = new AudioContext();
      const analyser = audio.createAnalyser();
      analyser.fftSize = 1024;
      audio.createMediaStreamSource(stream).connect(analyser);
      const data = new Float32Array(analyser.fftSize);
      const draw = () => {
        if (this.audio !== audio) return;
        analyser.getFloatTimeDomainData(data);
        const rms = Math.sqrt(data.reduce((sum, v) => sum + v * v, 0) / data.length);
        this.q('#level').value = Math.min(1, rms * 6);
        setTimeout(draw, 80);
      };
      draw();
    }

    /** Hai nốt ngắn phát ra đúng loa đang chọn. */
    beep() {
      return this.guard(async () => {
        const audio = new AudioContext();
        const out = audio.createMediaStreamDestination();
        const gain = audio.createGain();
        gain.gain.value = 0.2;
        gain.connect(out);
        [[523, 0], [659, 0.25]].forEach(([hz, at]) => {
          const note = audio.createOscillator();
          note.frequency.value = hz;
          note.connect(gain); note.start(audio.currentTime + at); note.stop(audio.currentTime + at + 0.22);
        });
        const player = new Audio();
        player.srcObject = out.stream;
        const id = this.session.devices.audiooutput;
        if (id && player.setSinkId) await player.setSinkId(id).catch(() => {}); // loa đã rút: phát ở loa mặc định
        await player.play();
        setTimeout(() => { player.srcObject = null; audio.close().catch(() => {}); }, 900);
      });
    }

    render() {
      const inCall = this.session.state !== 'idle';
      this.q('#setupTitle').textContent = this.room ? this.room.title : t('settings');
      this.q('#tests').hidden = inCall;
      this.q('#micTest').hidden = inCall;
      this.q('#setupNote').hidden = !this.room;
      this.q('#enter').hidden = !this.room || inCall;
      this.q('#preview').hidden = !this.stream.video;
      this.q('#tryCam').textContent = t(this.stream.video ? 'stopCam' : 'tryCam');
      this.q('#tryMic').textContent = t(this.stream.audio ? 'stopMic' : 'tryMic');
      this.q('#setupError').hidden = !this.error;
      this.q('#setupError').textContent = this.error ? t('e.' + this.error) : '';
      ['#tryCam', '#tryMic', '#trySpeaker', '#headphones', ...KINDS.map(k => '#' + k)].forEach(id => { this.q(id).disabled = this.busy; });
      this.q('#speakerRow').hidden = !('setSinkId' in HTMLMediaElement.prototype);
      KINDS.forEach(kind => {
        const select = this.q('#' + kind);
        const list = this.devices.filter(d => d.kind === kind && d.deviceId);
        const options = [['', t('auto')], ...list.filter(d => d.deviceId !== 'default').map((d, i) => [d.deviceId, d.label || t(kind) + ' ' + (i + 1)])];
        const key = JSON.stringify(options);
        if (select.dataset.key !== key) { select.dataset.key = key; select.replaceChildren(...options.map(([value, text]) => new Option(text, value))); }
        const id = this.session.devices[kind] || '';
        select.value = options.some(o => o[0] === id) ? id : '';
      });
      this.q('#headphones').checked = this.session.headphones;
      this.q('#volume').value = this.session.volume;
      this.q('#volumeText').textContent = Math.round(this.session.volume * 100) + '%';
      this.q('#mode').value = this.session.mode;
      [...this.q('#mode').options].forEach(o => { o.textContent = t('mode.' + o.value); });
    }
  }

  window.HeliLiveSetup = HeliLiveSetup;
})();
