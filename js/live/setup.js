/**
 * HeliLiveSetup : màn hình chuẩn bị trước khi vào phòng, và bộ chỉnh thiết bị dùng chung với phần Cài đặt lúc gọi.
 * Không tự mở mic hay camera. Bật ở đây nghĩa là: thử ngay, và vào phòng với thiết bị đó đang bật.
 */
(function () {
  'use strict';
  const { t } = window.HeliLiveText;
  const Audio = window.HeliLiveAudio;
  const KEY = 'heli_live_devices';
  const KINDS = ['audioinput', 'videoinput', 'audiooutput'];
  const $ = id => document.getElementById(id);

  function load() {
    try { const v = JSON.parse(localStorage.getItem(KEY)); return v && typeof v === 'object' ? v : {}; } catch (e) { return {}; }
  }

  class HeliLiveSetup {
    constructor({ session, onJoin, onClose, name }) {
      Object.assign(this, { session, onJoin, onClose, name });
      this.want = { audio: false, video: false };
      this.stream = { audio: null, video: null };
      this.opening = { audio: false, video: false };
      this.room = null;
      this.shown = false;
      this.joining = false;
      this.devices = [];
      this.error = null;
      this.meter = new Audio.MicMeter();
      this.test = new Audio.MicTest(() => this.render());
      this.work = Promise.resolve();

      const saved = this.saved = load();
      KINDS.forEach(kind => { if (typeof saved[kind] === 'string') session.devices[kind] = saved[kind]; });
      if (session.devices.audiooutput) Audio.setSpeaker(session.devices.audiooutput);
      if (Audio.PROFILES.includes(saved.voice)) session.profile = saved.voice;
      session.setVolume(saved.volume == null ? 1 : saved.volume);
      session.setMode(saved.mode);
      session.setShare(saved.share);
      session.setCameraQuality(saved.camera);

      $('preMic').onclick = () => this.toggle('audio');
      $('preCam').onclick = () => this.toggle('video');
      $('enter').onclick = () => this.enter();
      $('closeSetup').onclick = () => { this.hide(); this.onClose(); };
      // Giữ giá trị ngay lúc chọn: đến lượt áp dụng thì ô chọn có thể đã bị vẽ lại
      const pick = (id, key, apply) => { $(id).onchange = e => { const value = e.target.value; this.change(key, value, () => apply(value)); }; };
      KINDS.forEach(kind => pick(kind, kind, value => session.selectDevice(kind, value)));
      document.querySelectorAll('[name=voice]').forEach(r => { r.onchange = () => this.change('voice', r.value, () => session.setProfile(r.value)); });
      $('volume').oninput = e => { session.setVolume(e.target.value); this.save('volume', session.volume); this.render(); };
      $('mode').onchange = e => { session.setMode(e.target.value); this.save('mode', session.mode); this.render(); };
      $('share').onchange = e => { session.setShare(e.target.value); this.save('share', session.share); this.render(); };
      pick('camQ', 'camera', value => session.setCameraQuality(value));
      $('trySpeaker').onclick = () => this.guard(() => this.beep());
      $('testRun').onclick = () => {
        if (this.test.state === 'recording') return this.test.stop();
        const track = this.micTrack;
        if (track) this.test.start(track);
      };
      $('testPlay').onclick = () => (this.test.state === 'playing' ? this.test.pause() : this.guard(() => this.test.play(session.devices.audiooutput)));
      $('testClear').onclick = () => this.test.clear();
      if (navigator.mediaDevices && navigator.mediaDevices.addEventListener) navigator.mediaDevices.addEventListener('devicechange', () => this.list());
    }

    /** Mic đang thu thật: ở màn hình chuẩn bị là luồng thử, trong phòng là chính luồng đang gửi. */
    get micTrack() {
      if (this.stream.audio) return this.stream.audio.getAudioTracks()[0];
      const p = this.session.room && this.session.room.localParticipant;
      return p && p.isMicrophoneEnabled ? this.session.micTrack : null;
    }

    save(key, value) {
      this.saved[key] = value;
      try { localStorage.setItem(KEY, JSON.stringify(this.saved)); } catch (e) { /* bỏ qua */ }
    }

    /** Người dùng đã bật mic, camera chưa, kể cả khi thiết bị còn đang mở. Vào phòng theo ý này, không theo thiết bị. */
    show(room) {
      this.want = { audio: false, video: false };
      this.room = room || null;
      this.error = null;
      this.shown = true;
      this.render();
      return this.list();
    }
    hide() {
      this.shown = false;
      this.test.clear();
      this.stop('audio'); this.stop('video');
      this.meter.release();
    }

    async enter() {
      if (this.joining || !this.room) return;
      const start = { mic: this.want.audio, cam: this.want.video };
      this.joining = true; this.error = null;
      this.test.clear();
      this.render();
      try { await this.onJoin(this.room, start); }
      catch (err) { if (err.code !== 'cancelled') { this.error = err.code || 'other'; this.detail = err.detail || ''; } }
      this.joining = false;
      this.render();
    }

    async list() {
      try { this.devices = await navigator.mediaDevices.enumerateDevices(); } catch (e) { this.devices = []; }
      this.render();
    }

    async guard(action, what) {
      this.error = null;
      try { await action(); } catch (err) { this.error = err.code || window.HeliLiveSession.mediaCode(err, what); }
      this.render();
    }

    /** Đổi thiết bị hay chế độ: xếp hàng để không bao giờ có hai mic cùng mở. */
    change(key, value, apply) {
      this.save(key, value);
      this.test.clear();
      this.work = this.work.then(() => this.guard(async () => {
        await apply();
        if (key === 'videoinput') { if (this.shown && this.want.video) await this.open('video'); }
        else if (key !== 'audiooutput' && this.shown && this.want.audio) await this.open('audio');
      }));
      return this.work;
    }

    toggle(what) {
      if (this.opening[what]) return;
      if (this.stream[what]) { if (what === 'audio') this.test.clear(); this.want[what] = false; this.stop(what); this.render(); return; }
      if (this.want[what]) return; // đang chờ mở
      this.want[what] = true;
      this.work = this.work.then(() => this.guard(() => this.open(what), what === 'audio' ? 'mic' : 'cam'));
    }

    async open(what) {
      this.stop(what);
      if (!navigator.mediaDevices) throw Object.assign(new Error(), { code: 'device_error' });
      this.opening[what] = true; this.render();
      try {
        await this.session.look();
        const stream = await navigator.mediaDevices.getUserMedia(what === 'audio' ? { audio: this.session.micOptions() } : { video: this.session.cameraOptions() });
        if (!this.shown) { stream.getTracks().forEach(track => track.stop()); return; } // rời đi lúc còn đang hỏi quyền
        this.stream[what] = stream;
        stream.getTracks()[0].addEventListener('ended', () => { if (this.stream[what] === stream) { this.want[what] = false; this.stop(what); this.error = 'device_not_found'; this.render(); } });
        if (what === 'video') $('preview').srcObject = stream;
      } catch (err) { this.want[what] = false; throw err; }
      finally { this.opening[what] = false; }
      await this.list(); // có quyền rồi trình duyệt mới cho biết tên thiết bị
    }

    stop(what) {
      const stream = this.stream[what];
      this.stream[what] = null;
      if (stream) stream.getTracks().forEach(track => track.stop());
      if (what === 'video') $('preview').srcObject = null;
    }

    /** Hai nốt ngắn phát ra đúng loa đang chọn. */
    async beep() {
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
      const player = new window.Audio();
      player.srcObject = out.stream;
      const id = this.session.devices.audiooutput;
      if (id && player.setSinkId) await player.setSinkId(id).catch(() => {}); // loa đã rút: phát ở loa mặc định
      await player.play();
      $('trySpeaker').classList.add('ringing');
      setTimeout(() => { $('trySpeaker').classList.remove('ringing'); player.srcObject = null; audio.close().catch(() => {}); }, 900);
    }

    /** Gọi theo khung hình khi màn hình chuẩn bị đang mở. */
    drawMeter() {
      const track = this.stream.audio && this.stream.audio.getAudioTracks()[0];
      this.meter.follow(track);
      const level = this.meter.read();
      $('level').style.setProperty('--lv', level.toFixed(3));
      const step = Math.round(level * 10) * 10;
      if (this.step !== step) { this.step = step; $('level').setAttribute('aria-valuenow', step); }
      const hint = track ? 'w.' + (this.meter.warning() || 'ok') : 'w.off';
      const text = t(this.opening.audio ? 'opening' : hint);
      if ($('micHint').textContent !== text) { $('micHint').textContent = text; $('micHint').className = /clipped|dead|quiet/.test(hint) ? 'warn' : ''; }
    }

    render() {
      const s = this.session;
      const inCall = s.state === 'connected' || s.state === 'reconnecting';
      $(inCall ? 'settingsSlot' : 'deviceSlot').contains($('devices')) || $(inCall ? 'settingsSlot' : 'deviceSlot').append($('devices'));
      $('setupTitle').textContent = this.room ? this.room.title : t('check');
      $('setupMeta').textContent = [this.room && this.room.topic, this.name()].filter(Boolean).join(' · ');
      $('enter').hidden = !this.room;
      $('enter').firstElementChild.textContent = t(this.joining ? 'connecting' : 'enter');
      $('enter').disabled = this.joining;
      $('prejoin').classList.toggle('joining', this.joining);
      for (const [id, what, key] of [['preMic', 'audio', 'preMic'], ['preCam', 'video', 'preCam']]) {
        const on = Boolean(this.stream[what]);
        $(id).setAttribute('aria-pressed', String(on));
        $(id).setAttribute('aria-busy', String(this.opening[what]));
        $(id).querySelector('.lb').textContent = t(this.opening[what] ? 'opening' : key + (on ? 'On' : 'Off'));
      }
      $('preview').hidden = !this.stream.video;
      $('lensOff').hidden = Boolean(this.stream.video);
      $('lensNote').textContent = t('lensOff');
      const who = this.name() || 'Heliora';
      if ($('myFace').dataset.who !== who) { $('myFace').dataset.who = who; $('myFace').replaceChildren(window.HeliLiveOrbit.body(who, who)); }

      $('speakerRow').hidden = !s.canPickSpeaker;
      KINDS.forEach(kind => {
        const select = $(kind);
        const list = this.devices.filter(d => d.kind === kind && d.deviceId);
        const options = [['', t('auto')], ...list.filter(d => d.deviceId !== 'default').map((d, i) => [d.deviceId, d.label || t(kind) + ' ' + (i + 1)])];
        const key = JSON.stringify(options);
        if (select.dataset.key !== key) { select.dataset.key = key; select.replaceChildren(...options.map(([value, text]) => new Option(text, value))); }
        const id = s.devices[kind] || '';
        select.value = options.some(o => o[0] === id) ? id : '';
      });
      document.querySelectorAll('[name=voice]').forEach(r => { r.checked = r.value === s.profile; });
      const track = this.micTrack;
      const refused = track ? Audio.inspect(track, s.micOptions()).refused : [];
      $('refused').hidden = !refused.length;
      $('refused').textContent = refused.length ? t('refused') + ' ' + refused.map(k => t(k)).join(', ') + '.' : '';
      $('volume').max = Audio.LOUDEST;
      $('volume').value = s.volume;
      $('volumeText').textContent = Math.round(s.volume * 100) + '%';
      $('mode').value = s.mode;
      $('share').value = s.share;
      $('camQ').value = s.camera;
      [...$('camQ').options].forEach(o => { o.textContent = t('cq.' + o.value); });
      $('shareRow').hidden = !s.canShareScreen;
      [...$('share').options].forEach(o => { o.textContent = t('share.' + o.value); });
      [...$('mode').options].forEach(o => { o.textContent = t('mode.' + o.value); });

      const state = this.test.state;
      $('micTest').hidden = !this.test.supported;
      $('testNote').textContent = t(state === 'recording' ? 'testRec' : state === 'ready' ? 'testReady' : state === 'playing' ? 'testPlaying' : track ? 'testIdle' : 'testNoMic');
      $('testRun').textContent = t(state === 'recording' ? 'testStop' : state === 'idle' ? 'testStart' : 'testAgain');
      $('testRun').disabled = !track && state !== 'recording';
      $('testRun').classList.toggle('rec', state === 'recording');
      $('testPlay').hidden = $('testClear').hidden = !(state === 'ready' || state === 'playing');
      $('testPlay').textContent = t(state === 'playing' ? 'testPause' : 'testPlay');
      if (this.onRender) this.onRender();
    }
  }

  window.HeliLiveSetup = HeliLiveSetup;
})();
