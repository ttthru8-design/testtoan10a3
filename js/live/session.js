/**
 * HeliLiveSession : vòng đời một lần vào phòng LiveKit. Không đụng DOM, không biết giao diện.
 *
 *   const s = new HeliLiveSession({ getAccessToken, onChange, onNote });
 *   await s.join('<uuid phòng>');  await s.setMic(true);  await s.leave();
 *
 * Trạng thái: idle → connecting → connected ⇄ reconnecting → idle
 * Mic và camera tắt khi vào phòng, trừ khi người dùng đã tự bật ở màn hình chuẩn bị.
 */
(function () {
  'use strict';
  const LK = window.LivekitClient;
  const Audio = window.HeliLiveAudio;
  const TOKEN_URL = '/api/live/token';
  const CHAT_TOPIC = 'heli-chat';
  const CHAT_MAX = 500;

  /* Camera: 720p. Máy tính 30 hình/giây, điện thoại 24 cho đỡ nóng máy. Mạng yếu thì LiveKit tự bỏ lớp to, còn lớp vừa và nhỏ.
     Tiếng được ưu tiên cao hơn hình nên hình nét hơn không giành mạng của tiếng. */
  const PHONE = matchMedia('(pointer: coarse)').matches && Math.min(screen.width, screen.height) < 600;
  const CAMERA = { width: 1280, height: 720, frameRate: PHONE ? 24 : 30 };

  /* fast: viết bảng hiện ngay, kể cả khi máy đang bận (nén Full HD tốn gấp đôi nên hình bị dồn lại). sharp: chữ nhỏ, slide. */
  const SCREEN = { fast: { width: 1280, height: 720, frameRate: 24 }, sharp: { width: 1920, height: 1080, frameRate: 15 } };

  class LiveError extends Error {
    constructor(code, detail) { super(code); this.code = code; this.detail = detail || ''; }
  }

  /** what: 'mic' | 'cam' | 'screen', để báo đúng thứ đang bị chặn. */
  function mediaCode(err, what) {
    const name = err && err.name;
    if (name === 'NotAllowedError' || name === 'SecurityError') {
      const system = /system/i.test(err.message || ''); // trình duyệt được phép nhưng hệ điều hành chặn
      if (what === 'screen') return system || /policy/i.test(err.message || '') ? 'screen_denied' : 'cancelled'; // tự bấm Hủy thì không phải lỗi
      return system ? 'system_denied' : what ? what + '_denied' : 'permission_denied';
    }
    if (name === 'NotFoundError' || name === 'OverconstrainedError') return 'device_not_found';
    if (name === 'NotReadableError' || name === 'AbortError') return 'device_in_use';
    return 'device_error';
  }

  const WEAK_AFTER_MS = 6000;     // mạng yếu liên tục bấy lâu thì hạ hình
  const RECOVER_AFTER_MS = 20000; // mạng khá lại bấy lâu mới nâng, tránh nhảy qua nhảy lại

  class HeliLiveSession {
    constructor({ getAccessToken, onChange, onNote, onChat, onData, onPeer }) {
      this.getAccessToken = getAccessToken;
      this.onChange = onChange || (() => {});
      this.onNote = onNote || (() => {});
      this.onChat = onChat || (() => {});
      this.onData = onData || (() => {}); // (topic, text, người gửi)
      this.onPeer = onPeer || (() => {});
      this.boardOn = false;
      this.state = 'idle';
      this.room = null;
      this.abort = null;
      this.endReason = null;
      this.volume = 1.5;
      this.headphones = false;
      this.profile = 'balanced';
      this.micWork = Promise.resolve(); // các lần đổi mic xếp hàng, không bao giờ mở hai mic
      this.devices = { audioinput: '', videoinput: '', audiooutput: '' }; // rỗng = trình duyệt tự chọn
      this.facing = 'user';
      this.share = 'fast';
      this.mode = 'auto'; // auto | save (hình nhỏ) | audio (chỉ nghe, vẫn thấy màn hình chia sẻ)
      this.weak = false;
      this.crowd = 0;     // số ô đang hiện, đông thì xin hình cỡ vừa
      this.weakSince = this.fineSince = 0;
      this.previous = new Map(); // số đo lần trước của từng người, để tính trung bình theo khoảng
    }

    /** Mạng chập chờn hoặc vé đăng nhập vừa hết hạn: thử lại đúng một lần trước khi báo lỗi. */
    async fetchTicket(roomName, signal) {
      try { return await this.askTicket(roomName, signal); }
      catch (err) {
        if (signal.aborted || !['network', 'auth_unavailable', 'internal', 'unauthenticated'].includes(err.code)) throw err;
        await new Promise(done => setTimeout(done, 800));
        return this.askTicket(roomName, signal, err.code === 'unauthenticated');
      }
    }
    async askTicket(roomName, signal, renew) {
      const accessToken = await this.getAccessToken(renew);
      if (!accessToken) throw new LiveError('unauthenticated');
      let res, body = {};
      try {
        res = await fetch(TOKEN_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + accessToken },
          body: JSON.stringify({ room: roomName }),
          credentials: 'omit',
          cache: 'no-store',
          signal
        });
      } catch (e) { throw new LiveError(signal.aborted ? 'cancelled' : 'network'); }
      try { body = await res.json(); } catch (e) { /* máy chủ tĩnh trả HTML khi chưa có hàm */ }
      if (!res.ok) throw new LiveError(body.error || 'not_found', Array.isArray(body.missing) ? body.missing.join(', ') : '');
      if (!body.serverUrl || !body.token) throw new LiveError('not_found');
      return body;
    }

    /** start: { mic, cam } người dùng đã tự bật trước khi vào. */
    async join(roomName, start = {}) {
      if (this.state !== 'idle') return; // chặn bấm đúp và kết nối trùng
      const abort = this.abort = new AbortController();
      this.endReason = null;
      this.set('connecting');
      let room = null;
      try {
        const ticket = await this.fetchTicket(roomName, abort.signal);
        if (abort.signal.aborted) throw new LiveError('cancelled');
        room = this.room = new LK.Room({
          adaptiveStream: { pixelDensity: 2 }, // nét gấp đôi cỡ ô; applyReceive() đặt trần khi đông người hoặc mạng yếu
          dynacast: true,
          disconnectOnPageLeave: true,
          stopLocalTrackOnUnpublish: true,
          publishDefaults: {
            // Tắt tiếng thì ngừng gửi nhưng giữ thiết bị. Nhả ra rồi mở lại làm mất 0,4-1,1 giây đầu câu.
            stopMicTrackOnMute: false,
            audioPreset: { maxBitrate: 64000, priority: 'high' },
            dtx: false, // gửi tiếng liên tục, không nuốt chữ đầu câu sau khoảng lặng
            videoEncoding: { maxBitrate: 1700000, maxFramerate: CAMERA.frameRate, priority: 'low' },
            videoSimulcastLayers: [new LK.VideoPreset(320, 180, 150000, 15), new LK.VideoPreset(640, 360, 500000, 24)],
            // Màn hình được ưu tiên đường truyền hơn camera; chỉ nén một bản cho nhẹ máy
            screenShareEncoding: { maxBitrate: 2500000, maxFramerate: SCREEN.fast.frameRate, priority: 'high' },
            screenShareSimulcastLayers: []
          },
          audioCaptureDefaults: this.micOptions(),
          webAudioMix: true, // cho phép tăng âm lượng quá 100%
          videoCaptureDefaults: this.cameraOptions(true),
          audioOutput: this.devices.audiooutput ? { deviceId: this.devices.audiooutput } : undefined
        });
        this.listen(room);
        await room.connect(ticket.serverUrl, ticket.token);
        if (abort.signal.aborted) throw new LiveError('cancelled');
        this.applyReceive();
        this.joinedAt = Date.now();
        this.set('connected');
      } catch (err) {
        await this.dispose(room);
        if (this.abort === abort) { this.abort = null; this.set('idle'); }
        if (err instanceof LiveError) throw err;
        throw new LiveError(abort.signal.aborted ? 'cancelled' : /exceeded.*max participants/i.test((err && err.message) || '') ? 'room_crowded' : 'connect_failed');
      }
      // Thiết bị lỗi thì vẫn ở trong phòng; báo lỗi đầu tiên cho giao diện
      const opened = await Promise.allSettled([start.mic && this.setMic(true), start.cam && this.setCamera(true)]);
      const failed = opened.find(o => o.status === 'rejected');
      if (failed) throw failed.reason;
    }

    listen(room) {
      const E = LK.RoomEvent;
      const mine = fn => (...args) => { if (this.room === room) fn(...args); };
      const changed = mine(() => this.onChange());
      [E.ParticipantConnected, E.ParticipantDisconnected, E.TrackSubscribed, E.TrackUnsubscribed, E.TrackMuted, E.TrackUnmuted,
        E.TrackPublished, E.TrackUnpublished, E.LocalTrackPublished, E.LocalTrackUnpublished, E.AudioPlaybackStatusChanged,
        E.ActiveSpeakersChanged, E.ConnectionQualityChanged].forEach(ev => room.on(ev, changed));
      room.on(E.TrackSubscribed, mine((track, pub, p) => this.applyVolume(p)));
      [E.TrackPublished, E.TrackSubscribed, E.TrackUnpublished, E.TrackUnsubscribed, E.LocalTrackPublished, E.LocalTrackUnpublished, E.ParticipantDisconnected]
        .forEach(ev => room.on(ev, mine(() => this.applyReceive())));
      // Màn hình không cần khớp môi nên phát ngay khi tới, không giữ lại trong bộ đệm
      room.on(E.TrackSubscribed, mine((track, pub) => { if (pub.source === LK.Track.Source.ScreenShare && track.setPlayoutDelay) track.setPlayoutDelay(0); }));
      room.on(E.ParticipantConnected, mine(p => { this.onNote('joined', p.name || p.identity); this.onPeer(p); }));
      room.on(E.ParticipantDisconnected, mine(p => this.onNote('left', p.name || p.identity)));
      room.on(E.DataReceived, mine((bytes, p, kind, topic) => {
        if (!p) return; // tên người gửi lấy từ LiveKit, không tin nội dung gói
        let text = '';
        try { text = new TextDecoder().decode(bytes); } catch (e) { return; }
        if (topic !== CHAT_TOPIC) return this.onData(topic, text, p);
        text = text.trim().slice(0, CHAT_MAX);
        if (text) this.onChat({ id: p.identity, name: p.name || p.identity, text, at: new Date(), mine: false });
      }));
      room.on(E.TrackSubscriptionFailed, mine(() => this.onNote('subscribe_failed')));
      const lost = mine(() => { if (this.state === 'connected') { this.set('reconnecting'); this.onNote('reconnecting'); } });
      room.on(E.SignalReconnecting, lost);
      room.on(E.Reconnecting, lost);
      room.on(E.Reconnected, mine(() => { this.set('connected'); this.onNote('reconnected'); }));
      room.on(E.Disconnected, mine(reason => {
        if (this.state === 'connecting') return; // join() tự xử lý
        this.endReason = LK.DisconnectReason[reason] || 'UNKNOWN';
        this.dispose(room);
        this.abort = null;
        this.set('idle');
        this.onNote('ended', this.endReason);
      }));
    }

    async setDevice(method, on, options) {
      if (this.state !== 'connected') throw new LiveError('not_connected');
      const room = this.room;
      try { await room.localParticipant[method](on, options); }
      catch (err) { throw new LiveError(mediaCode(err, { setMicrophoneEnabled: 'mic', setCameraEnabled: 'cam', setScreenShareEnabled: 'screen' }[method])); }
      finally { if (this.room === room) this.onChange(); else this.stopLocal(room); } // rời phòng lúc hộp thoại quyền còn mở
    }
    micOptions() { return Audio.micOptions({ profile: this.profile, headphones: this.headphones, deviceId: this.devices.audioinput }); }
    /** Dạng của LiveKit có `resolution`; dạng của trình duyệt có width/height. */
    cameraOptions(forLiveKit) {
      const base = forLiveKit ? { resolution: CAMERA } : { width: { ideal: CAMERA.width }, height: { ideal: CAMERA.height }, frameRate: { ideal: CAMERA.frameRate } };
      return { ...base, ...(this.devices.videoinput ? this.pick('videoinput') : { facingMode: this.facing }) };
    }
    pick(kind) { return this.devices[kind] ? { deviceId: { ideal: this.devices[kind] } } : {}; } // ideal: thiết bị đã rút thì tự dùng cái khác
    setMic(on) { return this.queueMic(() => this.setDevice('setMicrophoneEnabled', on, this.micOptions())); }
    queueMic(work) {
      const next = this.micWork.then(work);
      this.micWork = next.catch(() => {});
      return next;
    }
    get micPublication() { return this.room ? this.room.localParticipant.getTrackPublication(LK.Track.Source.Microphone) : undefined; }
    get micTrack() { const pub = this.micPublication; return pub && pub.track ? pub.track.mediaStreamTrack : null; }

    setProfile(profile) { this.profile = Audio.PROFILES.includes(profile) ? profile : 'balanced'; return this.reopenMic(); }
    setHeadphones(on) { this.headphones = Boolean(on); return this.reopenMic(); }
    /** Thiết lập mic chỉ có tác dụng khi mở lại. Thay track ngay trong luồng đang gửi nên không sinh ra mic thứ hai. */
    reopenMic() {
      return this.queueMic(async () => {
        if (!this.room) return;
        const options = this.micOptions();
        Object.assign(this.room.options.audioCaptureDefaults, options);
        const pub = this.micPublication;
        if (!pub || !pub.track) return;
        const room = this.room;
        try { await pub.track.restartTrack(options); }
        catch (err) { throw new LiveError(mediaCode(err, 'mic')); }
        finally { if (this.room === room) this.onChange(); else this.stopLocal(room); }
      });
    }
    setCamera(on) { return this.setDevice('setCameraEnabled', on, this.cameraOptions(true)); }

    /** Đổi thiết bị; đang gọi thì đổi ngay mà không rời phòng. */
    async selectDevice(kind, id) {
      this.devices[kind] = id;
      if (kind === 'videoinput') this.facing = 'user';
      if (kind === 'audioinput') return this.reopenMic();
      if (this.state !== 'connected') return;
      const fallback = kind === 'videoinput' ? await this.firstCamera() : 'default';
      try { if (id || fallback) await this.room.switchActiveDevice(kind, id || fallback, false); }
      catch (err) { throw new LiveError(mediaCode(err)); }
    }
    async firstCamera() {
      const list = await navigator.mediaDevices.enumerateDevices();
      const cam = list.find(d => d.kind === 'videoinput');
      return cam && cam.deviceId;
    }
    /** Điện thoại: đổi camera trước/sau. */
    async flipCamera() {
      const pub = this.room && this.room.localParticipant.getTrackPublication(LK.Track.Source.Camera);
      if (!pub || !pub.track) return;
      const next = this.facing === 'user' ? 'environment' : 'user';
      try { await pub.track.restartTrack({ facingMode: next, resolution: CAMERA }); }
      catch (err) { throw new LiveError(mediaCode(err, 'cam')); }
      this.facing = next;
      this.devices.videoinput = '';
      this.onChange();
    }

    /* ---------- Chất lượng hình NHẬN về ---------- */
    setMode(mode) {
      this.mode = ['auto', 'save', 'audio'].includes(mode) ? mode : 'auto';
      this.applyReceive();
      this.onChange();
    }
    setCrowd(count) {
      if (count === this.crowd) return;
      this.crowd = count;
      this.applyReceive();
    }
    get sharing() {
      const room = this.room;
      return Boolean(room) && [room.localParticipant, ...room.remoteParticipants.values()].some(p => p.getTrackPublication(LK.Track.Source.ScreenShare));
    }
    /** Chỉ hạ camera. Khi có người chia sẻ, camera chỉ còn là ô nhỏ: xin bản nhỏ để máy và mạng dồn cho màn hình (dynacast ngừng gửi các bản không ai xin). */
    applyReceive() {
      if (!this.room) return;
      const Q = LK.VideoQuality;
      const quality = this.mode === 'save' || this.weak || this.sharing || this.boardOn ? Q.LOW : this.crowd > 4 ? Q.MEDIUM : Q.HIGH;
      this.room.remoteParticipants.forEach(p => p.trackPublications.forEach(pub => {
        if (pub.source !== LK.Track.Source.Camera) return;
        const want = this.mode !== 'audio';
        if (pub.isDesired !== want) pub.setSubscribed(want);
        if (want) pub.setVideoQuality(quality);
      }));
    }
    /** Gọi đều đặn khi đang trong phòng. */
    watchNetwork(now = Date.now()) {
      if (!this.room || this.state !== 'connected') return;
      const q = this.room.localParticipant.connectionQuality;
      const bad = q === 'poor' || q === 'lost';
      if (bad) { this.fineSince = 0; this.weakSince = this.weakSince || now; }
      else { this.weakSince = 0; this.fineSince = this.fineSince || now; }
      const weak = this.weak ? !(this.fineSince && now - this.fineSince >= RECOVER_AFTER_MS) : Boolean(this.weakSince && now - this.weakSince >= WEAK_AFTER_MS);
      if (weak === this.weak) return;
      this.weak = weak;
      this.applyReceive();
      this.onNote(weak ? 'weak' : 'strong');
    }
    setScreen(on) { return this.setDevice('setScreenShareEnabled', on, { audio: false, contentHint: 'detail', resolution: SCREEN[this.share] }); }
    setShare(value) { this.share = SCREEN[value] ? value : 'fast'; } // có tác dụng từ lần chia sẻ sau

    /** Âm lượng người khác: 1 = nguyên gốc, tối đa 3. */
    setVolume(value) {
      this.volume = Math.min(3, Math.max(0, Number(value) || 0));
      if (this.room) this.room.remoteParticipants.forEach(p => this.applyVolume(p));
    }
    applyVolume(p) {
      p.audioTrackPublications.forEach(pub => { if (pub.audioTrack) Audio.setLoudness(pub.audioTrack, this.volume); });
    }

    /** Đo tiếng đang NHẬN: { identity → { rtt, buffer, lost, patched, level, route } } (ms, %, 0..1). */
    async measure() {
      const out = new Map();
      const room = this.room;
      if (!room || this.state !== 'connected') return out;
      for (const p of room.remoteParticipants.values()) {
        const pub = p.getTrackPublication(LK.Track.Source.Microphone);
        if (!pub || !pub.audioTrack) continue;
        let report;
        try { report = await pub.audioTrack.getRTCStatsReport(); } catch (e) { continue; }
        if (!report) continue;
        let inbound, pair;
        report.forEach(r => {
          if (r.type === 'inbound-rtp' && r.kind === 'audio') inbound = r;
          if (r.type === 'candidate-pair' && r.nominated && r.state === 'succeeded') pair = r;
        });
        if (!inbound) continue;
        const old = this.previous.get(p.identity) || {};
        const since = key => Math.max(0, (inbound[key] || 0) - (old.id === inbound.id ? old[key] || 0 : 0));
        const emitted = since('jitterBufferEmittedCount');
        const samples = since('totalSamplesReceived');
        const packets = since('packetsLost') + since('packetsReceived');
        const local = pair && report.get(pair.localCandidateId);
        out.set(p.identity, {
          rtt: pair && pair.currentRoundTripTime != null ? Math.round(pair.currentRoundTripTime * 1000) : null,
          buffer: emitted ? Math.round(since('jitterBufferDelay') / emitted * 1000) : null,
          lost: packets ? Math.round(since('packetsLost') / packets * 1000) / 10 : null,
          // Phần tiếng trình duyệt phải tự bù vì gói đến trễ hoặc mất (không tính lúc im lặng)
          patched: samples ? Math.round(Math.max(0, since('concealedSamples') - since('silentConcealedSamples')) / samples * 1000) / 10 : null,
          level: inbound.audioLevel == null ? null : inbound.audioLevel,
          route: local ? (local.candidateType === 'relay' ? 'relay/' : '') + (local.relayProtocol || local.protocol) : null
        });
        this.previous.set(p.identity, { id: inbound.id, totalSamplesReceived: inbound.totalSamplesReceived, concealedSamples: inbound.concealedSamples, silentConcealedSamples: inbound.silentConcealedSamples, jitterBufferDelay: inbound.jitterBufferDelay, jitterBufferEmittedCount: inbound.jitterBufferEmittedCount, packetsLost: inbound.packetsLost, packetsReceived: inbound.packetsReceived });
      }
      return out;
    }

    /** Màn hình đang NHẬN: { size, fps, buffer (ms), freezes, rtt } hoặc null. */
    async measureScreen() {
      const pub = this.room && [...this.room.remoteParticipants.values()].map(p => p.getTrackPublication(LK.Track.Source.ScreenShare)).find(x => x && x.track);
      if (!pub) return null;
      let report;
      try { report = await pub.track.getRTCStatsReport(); } catch (e) { return null; }
      let r, pair;
      if (report) report.forEach(x => { if (x.type === 'inbound-rtp' && x.kind === 'video') r = x; if (x.type === 'candidate-pair' && x.nominated && x.state === 'succeeded') pair = x; });
      if (!r) return null;
      const old = this.screenGot && this.screenGot.id === r.id ? this.screenGot : {};
      const frames = (r.jitterBufferEmittedCount || 0) - (old.frames || 0);
      const out = {
        size: r.frameWidth ? r.frameWidth + '×' + r.frameHeight : '', fps: Math.round(r.framesPerSecond || 0),
        buffer: frames > 0 ? Math.round(((r.jitterBufferDelay || 0) - (old.delay || 0)) / frames * 1000) : null,
        freezes: r.freezeCount || 0, rtt: pair && pair.currentRoundTripTime != null ? Math.round(pair.currentRoundTripTime * 1000) : null
      };
      this.screenGot = { id: r.id, frames: r.jitterBufferEmittedCount || 0, delay: r.jitterBufferDelay || 0 };
      return out;
    }

    /** Camera hoặc màn hình đang GỬI đi: { size, fps, kbps, limit } của lớp to nhất đang chạy, hoặc null khi đang tắt. */
    async measureVideo(source) {
      const pub = this.room && this.room.localParticipant.getTrackPublication(source);
      if (!pub || !pub.track || pub.isMuted) return null;
      let report;
      try { report = await pub.track.getRTCStatsReport(); } catch (e) { return null; }
      if (!report) return null;
      let top = null, bytes = 0, at = 0;
      report.forEach(r => {
        if (r.type !== 'outbound-rtp' || r.kind !== 'video') return;
        bytes += r.bytesSent || 0; at = r.timestamp;
        if (r.framesPerSecond && (!top || r.frameWidth > top.frameWidth)) top = r;
      });
      this.videoSent = this.videoSent || {};
      const old = this.videoSent[source];
      this.videoSent[source] = { at, bytes };
      if (!top) return null;
      return {
        size: top.frameWidth + '×' + top.frameHeight, fps: Math.round(top.framesPerSecond), limit: top.qualityLimitationReason,
        kbps: old && at > old.at && bytes >= old.bytes ? Math.round((bytes - old.bytes) * 8 / (at - old.at)) : null
      };
    }

    /** Đo tiếng đang GỬI đi: { rtt, lost, jitter, kbps } hoặc null khi chưa gửi. */
    async measureSending() {
      const pub = this.micPublication;
      if (!pub || !pub.track) return null;
      let report;
      try { report = await pub.track.getRTCStatsReport(); } catch (e) { return null; }
      if (!report) return null;
      const out = {};
      report.forEach(r => {
        if (r.type === 'remote-inbound-rtp' && r.kind === 'audio') {
          if (r.roundTripTime != null) out.rtt = Math.round(r.roundTripTime * 1000);
          if (r.fractionLost != null) out.lost = Math.round(r.fractionLost * 1000) / 10;
          if (r.jitter != null) out.jitter = Math.round(r.jitter * 1000);
        }
        if (r.type === 'outbound-rtp' && r.kind === 'audio') {
          const old = this.sent;
          if (old && r.timestamp > old.at && r.bytesSent >= old.bytes) out.kbps = Math.round((r.bytesSent - old.bytes) * 8 / (r.timestamp - old.at));
          this.sent = { at: r.timestamp, bytes: r.bytesSent };
        }
      });
      return out;
    }

    /** Bảng viết, giơ tay. to: chỉ gửi cho một người; lossy: rơi mất cũng không sao (con trỏ). */
    async sendData(topic, text, { to, lossy } = {}) {
      if (this.state !== 'connected') throw new LiveError('not_connected');
      await this.room.localParticipant.publishData(new TextEncoder().encode(text), { reliable: !lossy, topic, ...(to ? { destinationIdentities: [to] } : {}) });
    }
    setBoard(on) { if (on !== this.boardOn) { this.boardOn = on; this.applyReceive(); } }

    /** Tin nhắn chỉ đi qua phòng gọi, không lưu ở đâu cả. */
    async sendChat(text) {
      const clean = String(text || '').trim().slice(0, CHAT_MAX);
      if (!clean) return;
      if (this.state !== 'connected') throw new LiveError('not_connected');
      const me = this.room.localParticipant;
      try { await me.publishData(new TextEncoder().encode(clean), { reliable: true, topic: CHAT_TOPIC }); }
      catch (e) { throw new LiveError('chat_failed'); }
      this.onChat({ id: me.identity, name: me.name || me.identity, text: clean, at: new Date(), mine: true });
    }

    /** Chọn loa phải đổi được cả AudioContext, vì tiếng đi qua Web Audio. */
    get canPickSpeaker() { return 'setSinkId' in AudioContext.prototype; }
    get canShareScreen() { return Boolean(navigator.mediaDevices && navigator.mediaDevices.getDisplayMedia); }
    get needsAudioClick() { return Boolean(this.room && !this.room.canPlaybackAudio); }
    startAudio() { return this.room ? this.room.startAudio() : Promise.resolve(); }

    async leave() {
      if (this.state === 'idle') return;
      const room = this.room;
      if (this.abort) this.abort.abort();
      this.abort = null;
      this.endReason = 'CLIENT_INITIATED';
      await this.dispose(room);
      this.set('idle');
    }

    stopLocal(room) {
      room.localParticipant.trackPublications.forEach(pub => { if (pub.track) pub.track.stop(); });
    }

    /** Dừng mic/camera trước, rồi mới gỡ bộ nghe và ngắt kết nối. Gọi nhiều lần vẫn an toàn. */
    async dispose(room) {
      if (!room) return;
      if (this.room === room) this.room = null;
      this.previous.clear();
      this.sent = null;
      this.weak = false;
      this.weakSince = this.fineSince = this.crowd = 0;
      this.stopLocal(room);
      room.removeAllListeners();
      try { await room.disconnect(true); } catch (e) { /* đã ngắt */ }
    }

    set(state) { this.state = state; this.onChange(); }
  }

  HeliLiveSession.mediaCode = mediaCode;
  window.HeliLiveSession = HeliLiveSession;
})();
