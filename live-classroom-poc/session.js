/**
 * HeliLiveSession : vòng đời một lần vào phòng LiveKit. Không đụng DOM, không biết giao diện.
 *
 *   const s = new HeliLiveSession({ getAccessToken, onChange, onNote });
 *   await s.join('heliora-poc');  await s.setMic(true);  await s.leave();
 *
 * Trạng thái: idle → connecting → connected ⇄ reconnecting → idle
 * Mic và camera luôn tắt khi vào phòng, chỉ bật khi người dùng bấm.
 */
(function () {
  'use strict';
  const LK = window.LivekitClient;
  const TOKEN_URL = '/api/live/token';

  class LiveError extends Error {
    constructor(code, detail) { super(code); this.code = code; this.detail = detail || ''; }
  }

  function mediaCode(err) {
    const name = err && err.name;
    if (name === 'NotAllowedError' || name === 'SecurityError') return 'permission_denied';
    if (name === 'NotFoundError' || name === 'OverconstrainedError') return 'device_not_found';
    if (name === 'NotReadableError' || name === 'AbortError') return 'device_in_use';
    return 'device_error';
  }

  class HeliLiveSession {
    constructor({ getAccessToken, onChange, onNote }) {
      this.getAccessToken = getAccessToken;
      this.onChange = onChange || (() => {});
      this.onNote = onNote || (() => {});
      this.state = 'idle';
      this.room = null;
      this.abort = null;
      this.endReason = null;
    }

    async fetchTicket(roomName, signal) {
      const accessToken = await this.getAccessToken();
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

    async join(roomName) {
      if (this.state !== 'idle') return; // chặn bấm đúp và kết nối trùng
      const abort = this.abort = new AbortController();
      this.endReason = null;
      this.set('connecting');
      let room = null;
      try {
        const ticket = await this.fetchTicket(roomName, abort.signal);
        if (abort.signal.aborted) throw new LiveError('cancelled');
        room = this.room = new LK.Room({
          adaptiveStream: { pixelDensity: 2 }, // xin bản hình nét gấp đôi cỡ ô; phòng thử chỉ có tối đa 4 người
          dynacast: true,
          disconnectOnPageLeave: true,
          stopLocalTrackOnUnpublish: true,
          publishDefaults: {
            stopMicTrackOnMute: true, // tắt mic là nhả hẳn thiết bị
            audioPreset: { maxBitrate: 64000 },
            videoEncoding: LK.VideoPresets.h720.encoding,
            videoSimulcastLayers: [LK.VideoPresets.h180, LK.VideoPresets.h360] // mạng yếu tự hạ xuống
          },
          videoCaptureDefaults: { resolution: LK.VideoPresets.h720.resolution }
        });
        this.listen(room);
        await room.connect(ticket.serverUrl, ticket.token);
        if (abort.signal.aborted) throw new LiveError('cancelled');
        this.set('connected');
      } catch (err) {
        await this.dispose(room);
        if (this.abort === abort) { this.abort = null; this.set('idle'); }
        if (err instanceof LiveError) throw err;
        throw new LiveError(abort.signal.aborted ? 'cancelled' : 'connect_failed');
      }
    }

    listen(room) {
      const E = LK.RoomEvent;
      const mine = fn => (...args) => { if (this.room === room) fn(...args); };
      const changed = mine(() => this.onChange());
      [E.ParticipantConnected, E.ParticipantDisconnected, E.TrackSubscribed, E.TrackUnsubscribed, E.TrackMuted, E.TrackUnmuted,
        E.TrackPublished, E.TrackUnpublished, E.LocalTrackPublished, E.LocalTrackUnpublished, E.AudioPlaybackStatusChanged,
        E.ActiveSpeakersChanged, E.ConnectionQualityChanged].forEach(ev => room.on(ev, changed));
      room.on(E.ParticipantConnected, mine(p => this.onNote('joined', p.name || p.identity)));
      room.on(E.ParticipantDisconnected, mine(p => this.onNote('left', p.name || p.identity)));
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
      catch (err) { throw new LiveError(mediaCode(err)); }
      finally { if (this.room === room) this.onChange(); else this.stopLocal(room); } // rời phòng lúc hộp thoại quyền còn mở
    }
    setMic(on) { return this.setDevice('setMicrophoneEnabled', on); }
    setCamera(on) { return this.setDevice('setCameraEnabled', on); }
    setScreen(on) { return this.setDevice('setScreenShareEnabled', on, { audio: false }); }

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
      this.stopLocal(room);
      room.removeAllListeners();
      try { await room.disconnect(true); } catch (e) { /* đã ngắt */ }
    }

    set(state) { this.state = state; this.onChange(); }
  }

  window.HeliLiveSession = HeliLiveSession;
})();
