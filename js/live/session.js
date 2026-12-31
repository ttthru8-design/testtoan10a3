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

  const Media = window.HeliLiveMedia;
  const preset = list => list.map(([w, h, bitrate, fps]) => new LK.VideoPreset(w, h, bitrate, fps));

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

  const HOLD_MS = 6000;           // rớt mạng ngắn hơn bấy lâu thì không coi là rời phòng
  const AGAIN_MS = 30000;         // rời rồi vào lại trong khoảng này là cùng một người quay lại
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
      this.volume = 1;
      this.profile = 'balanced';
      this.micWork = Promise.resolve(); // các lần đổi mic xếp hàng, không bao giờ mở hai mic
      this.devices = { audioinput: '', videoinput: '', audiooutput: '' }; // rỗng = trình duyệt tự chọn
      this.facing = 'user';
      this.share = 'auto';
      this.camera = 'auto';
      this.present = new Set(); // thiết bị đang cắm
      this.balancer = new Media.Balancer();
      this.balance = { cam: 0, screen: 0, why: null };
      this.mode = 'auto'; // auto | save (hình nhỏ) | audio (chỉ nghe, vẫn thấy màn hình chia sẻ)
      this.weak = false;
      this.crowd = 0;     // số ô đang hiện, đông thì xin hình cỡ vừa
      this.main = null;   // người đang ở ô lớn luôn được xin hình nét
      this.weakSince = this.fineSince = 0;
      this.known = new Map(); // người đã báo là có mặt: identity → { name, host, gone, timer }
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
            ...this.cameraPublish(),
            screenShareSimulcastLayers: [] // một bản duy nhất: chữ không bị thu nhỏ, máy không phải nén hai lần
          },
          audioCaptureDefaults: this.micOptions(),
          videoCaptureDefaults: this.cameraOptions(true),
          audioOutput: this.devices.audiooutput ? { deviceId: this.devices.audiooutput } : undefined
        });
        this.listen(room);
        await room.connect(ticket.serverUrl, ticket.token);
        if (abort.signal.aborted) throw new LiveError('cancelled');
        this.applyReceive();
        this.joinedAt = Date.now();
        room.remoteParticipants.forEach(p => this.remember(p)); // có mặt từ trước thì không báo là vừa vào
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
      // Báo "vào phòng" khi người đó đã sẵn sàng (Active), không phải lúc mới gõ cửa máy chủ (Connected)
      room.on(E.ParticipantConnected, mine(p => { if (p.isActive) this.arrive(p); this.onPeer(p); }));
      room.on(E.ParticipantActive, mine(p => this.arrive(p)));
      room.on(E.ParticipantDisconnected, mine((p, reason) => this.drop(p, reason)));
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
      room.on(E.Reconnected, mine(() => { this.set('connected'); this.onNote('reconnected'); this.recount(); }));
      room.on(E.Disconnected, mine(reason => {
        if (this.state === 'connecting') return; // join() tự xử lý
        this.endReason = LK.DisconnectReason[reason] || 'UNKNOWN';
        this.dispose(room);
        this.abort = null;
        this.set('idle');
        this.onNote('ended', this.endReason);
      }));
    }

    /* ---------- Ai có mặt ----------
     * Khi nối lại từ đầu, SDK báo mọi người "rời" rồi "vào" lại dù không ai đi đâu. Vì vậy giữ sổ riêng và chỉ báo khi người thật thay đổi. */
    remember(p) { const k = { name: p.name || p.identity, host: p.metadata === 'host', gone: 0, timer: 0 }; this.known.set(p.identity, k); return k; }
    arrive(p) {
      const old = this.known.get(p.identity);
      if (old && !old.gone) { clearTimeout(old.timer); old.timer = 0; return; }
      const k = this.remember(p);
      this.onNote('joined', k.name, { id: p.identity, host: k.host, back: Boolean(old && Date.now() - old.gone < AGAIN_MS) });
    }
    drop(p, reason) {
      const k = this.known.get(p.identity), R = LK.DisconnectReason;
      if (!k || k.gone) return; // chưa kịp vào hẳn thì cũng không có gì để báo
      const sure = reason !== undefined && [R.CLIENT_INITIATED, R.PARTICIPANT_REMOVED, R.ROOM_DELETED].includes(reason);
      this.check(p.identity, sure ? 0 : HOLD_MS);
    }
    check(id, wait) {
      const room = this.room, k = this.known.get(id);
      clearTimeout(k.timer);
      const look = () => {
        k.timer = 0;
        if (this.room !== room || !room || k.gone || this.known.get(id) !== k) return;
        if (this.state !== 'connected') { k.timer = setTimeout(look, 2000); return; } // chính mình đang rớt mạng: chưa biết được
        if (room.remoteParticipants.has(id)) return;
        k.gone = Date.now();
        this.onNote('left', k.name, { id, host: k.host });
      };
      if (wait) k.timer = setTimeout(look, wait); else look();
    }
    /** Vừa nối lại: ai đã rời trong lúc mình mất mạng thì báo một lần. */
    recount() { this.known.forEach((k, id) => { if (!k.gone && !this.room.remoteParticipants.has(id)) this.check(id, 3000); }); }

    async setDevice(method, on, options, publish) {
      if (this.state !== 'connected') throw new LiveError('not_connected');
      const room = this.room;
      try { await room.localParticipant[method](on, options, publish); }
      catch (err) { throw new LiveError(mediaCode(err, { setMicrophoneEnabled: 'mic', setCameraEnabled: 'cam', setScreenShareEnabled: 'screen' }[method])); }
      finally { if (this.room === room) this.onChange(); else this.stopLocal(room); } // rời phòng lúc hộp thoại quyền còn mở
    }
    micOptions() { return Audio.micOptions({ profile: this.profile, device: this.wanted('audioinput') }); }
    /** Dạng của LiveKit có `resolution`; dạng của trình duyệt có width/height. */
    cameraOptions(forLiveKit) {
      const { size } = this.cameraPreset;
      const base = forLiveKit ? { resolution: size } : { width: { ideal: size.width }, height: { ideal: size.height }, frameRate: { ideal: size.frameRate } };
      return { ...base, ...(this.devices.videoinput ? this.pick('videoinput') : { facingMode: this.facing }) };
    }
    pick(kind) { return this.devices[kind] ? { deviceId: this.wanted(kind) } : {}; }
    /** Chỉ ghi `ideal` thì Chrome có thể vẫn mở thiết bị mặc định. Thiết bị còn cắm thì chỉ định hẳn; đã rút thì để máy tự chọn cái khác. */
    wanted(kind) { const id = this.devices[kind]; return id ? { [this.present.has(id) ? 'exact' : 'ideal']: id } : null; }
    async look() { try { this.present = new Set((await navigator.mediaDevices.enumerateDevices()).map(d => d.deviceId)); } catch (e) { /* giữ danh sách cũ */ } }
    setMic(on) { return this.queueMic(async () => { await this.look(); await this.setDevice('setMicrophoneEnabled', on, this.micOptions()); this.checkEcho(); }); }
    /** Đọc thiết lập thật của mic đang gửi: không khử được vọng thì nói một lần để người dùng đeo tai nghe. */
    checkEcho() {
      const track = this.micTrack;
      if (!track || track === this.checked) return;
      this.checked = track;
      if (track.getSettings().echoCancellation === false) this.onNote('no_echo');
    }
    queueMic(work) {
      const next = this.micWork.then(work);
      this.micWork = next.catch(() => {});
      return next;
    }
    get micPublication() { return this.room ? this.room.localParticipant.getTrackPublication(LK.Track.Source.Microphone) : undefined; }
    get micTrack() { const pub = this.micPublication; return pub && pub.track ? pub.track.mediaStreamTrack : null; }

    setProfile(profile) { this.profile = Audio.PROFILES.includes(profile) ? profile : 'balanced'; return this.reopenMic(); }
    /** Thiết lập mic chỉ có tác dụng khi mở lại. Thay track ngay trong luồng đang gửi nên không sinh ra mic thứ hai. */
    reopenMic() {
      return this.queueMic(async () => {
        if (!this.room) return;
        await this.look();
        const options = this.micOptions();
        Object.assign(this.room.options.audioCaptureDefaults, options);
        const pub = this.micPublication;
        if (!pub || !pub.track) return;
        const room = this.room;
        try { await pub.track.restartTrack(options); this.checkEcho(); }
        catch (err) { throw new LiveError(mediaCode(err, 'mic')); }
        finally { if (this.room === room) this.onChange(); else this.stopLocal(room); }
      });
    }
    get cameraPreset() { return Media.CAMERA[this.camera]; }
    get cameraTrack() { const pub = this.room && this.room.localParticipant.getTrackPublication(LK.Track.Source.Camera); return pub && pub.track ? pub.track : null; }
    get screenTrack() { const pub = this.room && this.room.localParticipant.getTrackPublication(LK.Track.Source.ScreenShare); return pub && pub.track ? pub.track : null; }
    /** priority thấp: khi tranh nhau đường truyền thì tiếng và màn hình đi trước. */
    cameraPublish() {
      const { size, bitrate, layers } = this.cameraPreset;
      return { videoEncoding: { maxBitrate: bitrate, maxFramerate: size.frameRate, priority: 'low' }, videoSimulcastLayers: preset(layers), degradationPreference: 'balanced' };
    }
    async setCamera(on) { await this.look(); return this.setDevice('setCameraEnabled', on, this.cameraOptions(true), this.cameraPublish()); }
    /** Đổi mức camera: số bản gửi đi cũng đổi nên phải đăng lại. Màn hình chia sẻ và mic không bị đụng tới. */
    async setCameraQuality(value) {
      this.camera = Media.CAMERA[value] ? value : 'auto';
      const track = this.cameraTrack;
      if (!track || this.state !== 'connected') return;
      const on = !track.isMuted, room = this.room;
      await room.localParticipant.unpublishTrack(track);
      if (on && this.room === room) await this.setCamera(true);
    }

    /** Đổi thiết bị; đang gọi thì đổi ngay mà không rời phòng. */
    async selectDevice(kind, id) {
      this.devices[kind] = id;
      if (kind === 'audiooutput') Audio.setSpeaker(id);
      if (kind === 'videoinput') this.facing = 'user';
      if (kind === 'audioinput') return this.reopenMic();
      if (this.state !== 'connected') return;
      const fallback = kind === 'videoinput' ? await this.firstCamera() : 'default';
      await this.look();
      try { if (id || fallback) await this.room.switchActiveDevice(kind, id || fallback, this.present.has(id)); }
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
      try { await pub.track.restartTrack({ facingMode: next, resolution: this.cameraPreset.size }); }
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
    setCrowd(count, main = null) {
      if (count === this.crowd && main === this.main) return;
      this.crowd = count; this.main = main;
      this.applyReceive();
    }
    get sharing() {
      const room = this.room;
      return Boolean(room) && [room.localParticipant, ...room.remoteParticipants.values()].some(p => p.getTrackPublication(LK.Track.Source.ScreenShare));
    }
    /** Đây là mức trần của camera nhận về; trong trần đó SDK tự chọn theo cỡ ô thật. Có màn hình chia sẻ thì camera là ô nhỏ nên trần là bản 360p,
     *  dynacast ngừng nén bản nét và phần đó dồn cho màn hình. */
    applyReceive() {
      if (!this.room) return;
      const Q = LK.VideoQuality;
      const low = this.mode === 'save' || this.weak, small = low || this.sharing || this.boardOn;
      this.room.remoteParticipants.forEach(p => p.trackPublications.forEach(pub => {
        if (pub.source !== LK.Track.Source.Camera) return;
        const want = this.mode !== 'audio';
        if (pub.isDesired !== want) pub.setSubscribed(want);
        if (want) {
          // Trần phải là một bản CÓ THẬT: xin HIGH khi người gửi chỉ có hai bản thì SDK bỏ qua cỡ ô, ô nhỏ cũng kéo bản 720p về
          const top = Math.max(Q.LOW, ...((pub.trackInfo && pub.trackInfo.layers) || []).map(l => l.quality).filter(q => q <= Q.HIGH));
          pub.setVideoQuality(small || (this.crowd > 4 && p.identity !== this.main) ? Q.LOW : top); // LOW là bản 360p
          if (low || pub.slowed) { pub.slowed = low; pub.setVideoFPS(low ? 10 : 30); }
        }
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
    /** audio: false: không bao giờ gửi tiếng của máy, nếu không tiếng cuộc gọi sẽ quay ngược vào phòng. */
    setScreen(on) {
      const s = this.sharedAs = Media.SCREEN[this.share];
      return this.setDevice('setScreenShareEnabled', on, { audio: false, contentHint: s.hint, resolution: s.sizes[0] },
        { screenShareEncoding: { maxBitrate: s.bitrate, maxFramerate: s.sizes[0].frameRate, priority: 'high' }, degradationPreference: s.keep });
    }
    setShare(value) { this.share = Media.SCREEN[value] ? value : 'auto'; } // có tác dụng từ lần chia sẻ sau

    /** Gọi mỗi 2 giây: đo phần mình đang gửi rồi nhường nhau theo thứ tự tiếng, màn hình, camera. */
    async keepBalance() {
      const room = this.room;
      if (!room || this.state !== 'connected' || this.balancing) return;
      const cam = this.cameraTrack, screen = this.screenTrack;
      if (!cam && !screen) { this.balancer.reset(); this.balance = { cam: 0, screen: 0, why: null }; return; }
      this.balancing = true;
      try {
        const [c, s, mic] = await Promise.all([this.pace(cam, 'c'), this.pace(screen, 's'), this.measureSending('balance')]);
        if (this.room !== room) return;
        const next = this.balancer.feed({ cam: c, screen: s, lost: (mic && mic.lost) || 0, adaptScreen: Boolean(this.sharedAs && this.sharedAs.adapt), holdCamera: this.camera === 'standard' });
        if (cam && cam.sender && !cam.isMuted) await Media.limitCamera(cam.sender, this.cameraPreset, next.cam, Boolean(screen));
        if (screen && this.sharedAs && next.screen !== this.balance.screen) {
          const size = this.sharedAs.sizes[next.screen];
          if (size) await screen.mediaStreamTrack.applyConstraints({ width: { max: size.width }, height: { max: size.height }, frameRate: { max: size.frameRate } });
        }
        this.balance = next;
      } catch (e) { /* track vừa tắt giữa chừng: nhịp sau đo lại */ }
      finally { this.balancing = false; }
    }
    /** Nhịp nén của một track: đang bị giới hạn vì gì, mỗi hình tốn bao nhiêu ms so với khoảng cách giữa hai hình. */
    async pace(track, key) {
      if (!track || track.isMuted || !track.sender) return null;
      let frames = 0, spent = 0, top = null;
      (await track.sender.getStats()).forEach(r => {
        if (r.type !== 'outbound-rtp' || r.kind !== 'video') return;
        spent += r.totalEncodeTime || 0;
        if (!top || (r.framesEncoded || 0) > frames) { top = r; frames = r.framesEncoded || 0; }
      });
      if (!top) return null;
      const old = (this.paces = this.paces || {})[key];
      this.paces[key] = { id: top.id, frames, spent, at: top.timestamp };
      if (!old || old.id !== top.id || frames <= old.frames) return { limit: top.qualityLimitationReason, ms: null, budget: 1, fps: 99 };
      const n = frames - old.frames;
      return { limit: top.qualityLimitationReason, ms: (spent - old.spent) / n * 1000, budget: Math.min(100, (top.timestamp - old.at) / n), fps: n / (top.timestamp - old.at) * 1000 };
    }

    /** Âm lượng người khác: 1 = nguyên gốc, tối đa Audio.LOUDEST. */
    setVolume(value) {
      this.volume = Math.min(Audio.LOUDEST, Math.max(0, Number(value) || 0));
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
      const layers = [], old0 = (this.layersSent = this.layersSent || {})[source] || {}, seen = {};
      report.forEach(r => {
        if (r.type !== 'outbound-rtp' || r.kind !== 'video') return;
        bytes += r.bytesSent || 0; at = r.timestamp;
        const was = old0[r.id]; seen[r.id] = r;
        const secs = was ? (r.timestamp - was.timestamp) / 1000 : 0;
        layers.push({ rid: r.rid || '', on: Boolean(r.framesPerSecond), size: r.frameWidth ? r.frameWidth + '×' + r.frameHeight : '', fps: Math.round(r.framesPerSecond || 0), kbps: secs > 0 ? Math.round((r.bytesSent - was.bytesSent) * 8 / secs / 1000) : null, encoded: r.framesEncoded || 0, ms: was && r.framesEncoded > was.framesEncoded ? Math.round((r.totalEncodeTime - was.totalEncodeTime) / (r.framesEncoded - was.framesEncoded) * 1000) : null });
        if (r.framesPerSecond && (!top || r.frameWidth > top.frameWidth)) top = r;
      });
      this.layersSent[source] = seen;
      const got = pub.track.mediaStreamTrack.getSettings();
      this.videoSent = this.videoSent || {};
      const old = this.videoSent[source];
      this.videoSent[source] = { at, bytes };
      if (!top) return null;
      return {
        layers, captured: got.width ? got.width + '×' + got.height + (got.frameRate ? ' · ' + Math.round(got.frameRate) + ' fps' : '') : '',
        size: top.frameWidth + '×' + top.frameHeight, fps: Math.round(top.framesPerSecond), limit: top.qualityLimitationReason,
        kbps: old && at > old.at && bytes >= old.bytes ? Math.round((bytes - old.bytes) * 8 / (at - old.at)) : null
      };
    }

    /** Camera đang NHẬN về: [{ name, size, fps, kbps, dropped, freezes }]. */
    async measureCameras() {
      const out = [], now = this.camerasGot = this.camerasGot || new Map();
      for (const p of this.room ? this.room.remoteParticipants.values() : []) {
        const pub = p.getTrackPublication(LK.Track.Source.Camera);
        if (!pub || !pub.track) continue;
        let r = null;
        try { (await pub.track.getRTCStatsReport()).forEach(x => { if (x.type === 'inbound-rtp' && x.kind === 'video') r = x; }); } catch (e) { continue; }
        if (!r) continue;
        const old = now.get(p.identity);
        now.set(p.identity, r);
        const secs = old && old.id === r.id ? (r.timestamp - old.timestamp) / 1000 : 0;
        out.push({ name: p.name || p.identity, size: r.frameWidth ? r.frameWidth + '×' + r.frameHeight : '', fps: Math.round(r.framesPerSecond || 0), kbps: secs > 0 ? Math.round((r.bytesReceived - old.bytesReceived) * 8 / secs / 1000) : null, dropped: r.framesDropped || 0, freezes: r.freezeCount || 0 });
      }
      return out;
    }

    /** Đo tiếng đang GỬI đi: { rtt, lost, jitter, kbps } hoặc null khi chưa gửi. */
    async measureSending(who = 'panel') {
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
          const old = (this.sent = this.sent || {})[who];
          if (old && r.timestamp > old.at && r.bytesSent >= old.bytes) out.kbps = Math.round((r.bytesSent - old.bytes) * 8 / (r.timestamp - old.at));
          this.sent[who] = { at: r.timestamp, bytes: r.bytesSent };
        }
      });
      return out;
    }

    /** Bảng viết, giơ tay. to: chỉ gửi cho một hoặc vài người; lossy: rơi mất cũng không sao (con trỏ). */
    async sendData(topic, text, { to, lossy } = {}) {
      if (this.state !== 'connected') throw new LiveError('not_connected');
      await this.room.localParticipant.publishData(new TextEncoder().encode(text), { reliable: !lossy, topic, ...(to ? { destinationIdentities: [].concat(to) } : {}) });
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

    get canPickSpeaker() { return 'setSinkId' in HTMLMediaElement.prototype; }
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
      Audio.restSpeakers();
      this.known.forEach(k => clearTimeout(k.timer));
      this.known.clear();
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
