/* Giao diện trang thử video Phase 0. Kết nối nằm trong session.js. */
(function () {
  'use strict';
  const ROOM = 'heliora-poc';
  const LK = window.LivekitClient;
  const Source = LK.Track.Source;
  const $ = id => document.getElementById(id);

  const TEXT = {
    title: ['Phòng thử video', 'Video test room'],
    purpose: ['Trang kiểm tra kỹ thuật, chỉ dành cho tài khoản được cấp quyền. Mic và camera tắt cho đến khi bạn bật. Không ghi hình.',
      'Technical test page for approved accounts only. Mic and camera stay off until you turn them on. Nothing is recorded.'],
    join: ['Vào phòng thử', 'Join test room'], leave: ['Rời phòng', 'Leave'],
    micOn: ['Tắt mic', 'Mute mic'], micOff: ['Bật mic', 'Unmute mic'],
    camOn: ['Tắt camera', 'Turn camera off'], camOff: ['Bật camera', 'Turn camera on'],
    screenOn: ['Dừng chia sẻ', 'Stop sharing'], screenOff: ['Chia sẻ màn hình', 'Share screen'],
    audio: ['Bấm để nghe âm thanh', 'Click to hear audio'],
    headphones: ['Tôi đang đeo tai nghe (giọng rõ hơn, đỡ mất chữ)', 'I am wearing headphones (clearer voice, fewer lost words)'],
    sharedBy: ['Màn hình của', 'Screen of'], full: ['Toàn màn hình', 'Full screen'], small: ['Thu nhỏ', 'Exit full screen'],
    sPatched: ['tiếng phải bù', 'audio patched'],
    vNet: ['Mạng đang làm đứt tiếng', 'The network is breaking up the audio'], vSlow: ['Đường truyền chậm', 'Slow connection'], vOk: ['Đường truyền tiếng ổn', 'Audio connection is fine'],
    volume: ['Âm lượng người khác:', 'Volume of others:'],
    sRtt: ['mạng tới máy chủ', 'network to server'], sBuffer: ['bộ đệm tiếng', 'audio buffer'], sLost: ['mất gói', 'packet loss'], sLevel: ['mức tiếng nhận', 'received level'], sRoute: ['đường', 'route'],
    people: ['Người trong phòng', 'People in the room'], log: ['Nhật ký', 'Log'], you: ['bạn', 'you'],
    lang: ['English', 'Tiếng Việt'],
    checking: ['Đang kiểm tra đăng nhập…', 'Checking sign-in…'],
    signedOut: ['Bạn chưa đăng nhập. Hãy đăng nhập ở trang Học tập, rồi mở lại trang này.', 'You are signed out. Sign in on the Study page, then reopen this page.'],
    signin: ['Mở trang Học tập để đăng nhập', 'Open the Study page to sign in'],
    signedIn: ['Tài khoản: ', 'Account: '],
    idle: ['Chưa vào phòng', 'Not in the room'], connecting: ['Đang kết nối…', 'Connecting…'],
    connected: ['Đã kết nối', 'Connected'], reconnecting: ['Mất mạng, đang nối lại…', 'Connection lost, reconnecting…'],
    tMicOn: ['mic bật', 'mic on'], tMicOff: ['mic tắt', 'mic off'], tCamOn: ['camera bật', 'camera on'], tCamOff: ['camera tắt', 'camera off'],
    tScreen: ['đang chia sẻ màn hình', 'sharing screen'], quality: ['mạng', 'network'],
    'q.excellent': ['tốt', 'excellent'], 'q.good': ['khá', 'good'], 'q.poor': ['yếu', 'poor'], 'q.lost': ['mất', 'lost'], 'q.unknown': ['chưa rõ', 'unknown'],
    'n.joined': ['vào phòng', 'joined'], 'n.left': ['rời phòng', 'left'], 'n.reconnecting': ['Đang nối lại', 'Reconnecting'],
    'n.reconnected': ['Đã nối lại', 'Reconnected'], 'n.ended': ['Kết nối đã đóng', 'Connection closed'],
    'n.subscribe_failed': ['Không nhận được luồng của một người', 'Could not receive a participant’s stream'],
    'e.unauthenticated': ['Phiên đăng nhập không hợp lệ hoặc đã hết hạn. Hãy đăng nhập lại.', 'Your sign-in is invalid or has expired. Please sign in again.'],
    'e.not_a_member': ['Tài khoản này chưa có trong danh sách phòng thử.', 'This account is not on the test room list.'],
    'e.email_unconfirmed': ['Email của tài khoản này chưa được xác nhận. Hãy mở thư xác nhận của Heliora rồi đăng nhập lại.', 'This account’s email is not confirmed. Open the Heliora confirmation email, then sign in again.'],
    'e.no_profile': ['Tài khoản chưa có hồ sơ trên hệ thống.', 'This account has no profile yet.'],
    'e.account_locked': ['Tài khoản đang bị khóa.', 'This account is locked.'],
    'e.not_found': ['Phòng thử đang tắt trên máy chủ này.', 'The test room is switched off on this server.'],
    'e.room_not_found': ['Không có phòng này.', 'This room does not exist.'],
    'e.not_configured': ['Máy chủ chưa có đủ cấu hình LiveKit.', 'The server is missing its LiveKit configuration.'],
    'e.auth_unavailable': ['Chưa kiểm tra được tài khoản. Hãy thử lại sau ít phút.', 'Could not check your account. Please try again in a few minutes.'],
    'e.too_many_requests': ['Bạn thử quá nhiều lần. Hãy đợi một phút.', 'Too many attempts. Please wait a minute.'],
    'e.network': ['Không gọi được máy chủ. Hãy kiểm tra mạng.', 'Could not reach the server. Check your connection.'],
    'e.connect_failed': ['Không kết nối được máy chủ video. Mạng có thể đang chặn WebRTC.', 'Could not connect to the video server. The network may be blocking WebRTC.'],
    'e.permission_denied': ['Trình duyệt chưa cho phép. Hãy mở quyền ở biểu tượng cạnh thanh địa chỉ rồi bấm lại.', 'The browser blocked access. Allow it from the icon by the address bar, then try again.'],
    'e.device_not_found': ['Không tìm thấy thiết bị. Bạn vẫn ở trong phòng và dùng được phần còn lại.', 'Device not found. You are still in the room and can use everything else.'],
    'e.device_in_use': ['Thiết bị đang được ứng dụng khác dùng.', 'Another app is using this device.'],
    'e.DUPLICATE_IDENTITY': ['Tài khoản này vừa vào phòng ở một tab hoặc máy khác.', 'This account just joined from another tab or device.'],
    'e.other': ['Có lỗi, chưa thực hiện được. Hãy thử lại.', 'Something went wrong. Please try again.']
  };

  let lang = 'vi';
  try { lang = localStorage.getItem('edu_lang') === 'en' ? 'en' : 'vi'; } catch (e) { /* bị chặn lưu trữ */ }
  const t = key => (TEXT[key] || TEXT['e.other'])[lang === 'en' ? 1 : 0];

  /* ---------- Đăng nhập: chỉ ĐỌC phiên có sẵn của Heliora ---------- */
  let client = null, account = null, checked = false;
  try {
    const cfg = window.EDUSTUDIO_CLOUD_HELPER.getEffectiveConfig();
    if (cfg.valid) client = window.supabase.createClient(cfg.url, cfg.key, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false } });
  } catch (e) { /* CDN bị chặn: coi như chưa đăng nhập */ }
  async function readSession() {
    if (!client) return null;
    const { data } = await client.auth.getSession();
    return (data && data.session) || null;
  }

  /* ---------- Phiên phòng ---------- */
  let errorCode = null, errorDetail = '';
  const pending = new Set();
  const log = [];
  const session = new window.HeliLiveSession({
    getAccessToken: async () => { const s = await readSession(); return s && s.access_token; },
    onChange: render,
    onNote(kind, detail) {
      if (kind === 'ended' && detail === 'DUPLICATE_IDENTITY') errorCode = detail;
      else if (kind === 'ended') errorCode = 'connect_failed';
      log.unshift({ at: new Date(), kind, detail });
      log.length = Math.min(log.length, 50);
      render();
    }
  });

  async function run(key, action) {
    if (pending.has(key)) return;
    pending.add(key); errorCode = null; errorDetail = ''; render();
    try { await action(); }
    catch (err) { if (err.code !== 'cancelled') { errorCode = err.code || 'other'; errorDetail = err.detail || ''; } }
    finally { pending.delete(key); render(); }
  }
  const me = () => session.room && session.room.localParticipant;
  $('join').onclick = () => run('join', () => session.join(ROOM));
  $('leave').onclick = () => session.leave();
  $('mic').onclick = () => run('mic', () => session.setMic(!me().isMicrophoneEnabled));
  $('cam').onclick = () => run('cam', () => session.setCamera(!me().isCameraEnabled));
  $('screen').onclick = () => run('screen', () => session.setScreen(!me().isScreenShareEnabled));
  $('audio').onclick = () => run('audio', () => session.startAudio());
  $('headphones').onchange = e => { const on = e.target.checked; run('mic', () => session.setHeadphones(on)); };
  $('volume').oninput = e => { session.setVolume(e.target.value); render(); };
  $('lang').onclick = () => {
    lang = lang === 'en' ? 'vi' : 'en';
    try { localStorage.setItem('edu_lang', lang); } catch (e) { /* bỏ qua */ }
    render();
  };
  window.addEventListener('pagehide', () => { session.leave(); });

  /* ---------- Gắn / gỡ luồng: mỗi track đúng một phần tử ---------- */
  const elements = new Map(); // track → phần tử
  function syncMedia(wanted) {
    elements.forEach((el, track) => {
      if (wanted.has(track)) return;
      track.detach(el); el.remove(); elements.delete(track);
    });
    wanted.forEach((host, track) => {
      let el = elements.get(track);
      if (!el) {
        el = track.attach();
        if (track.kind === 'video') { el.muted = true; el.playsInline = true; }
        if (track.kind === 'video') el.addEventListener('resize', () => render());
        elements.set(track, el);
      }
      el.classList.toggle('mirror', host.mirror);
      if (el.parentNode !== host.node) host.node.prepend(el);
    });
  }

  /* ---------- Màn hình được chia sẻ ---------- */
  const shared = new Map(); // identity → { node, title, full }
  function fullscreen(node) {
    if (document.fullscreenElement) return document.exitFullscreen();
    const fill = () => { node.classList.toggle('fill'); render(); }; // trình duyệt không cho: phóng kín cửa sổ
    if (node.classList.contains('fill') || !node.requestFullscreen) return fill();
    return node.requestFullscreen().catch(fill);
  }
  function sharedBox(p) {
    let box = shared.get(p.identity);
    if (!box) {
      box = { node: document.createElement('figure'), title: document.createElement('span'), full: document.createElement('button') };
      const caption = document.createElement('figcaption');
      box.node.className = 'shared';
      box.full.type = 'button';
      box.full.onclick = () => fullscreen(box.node);
      box.node.ondblclick = () => fullscreen(box.node);
      caption.append(box.title, box.full);
      box.node.append(caption);
      $('stage').append(box.node);
      shared.set(p.identity, box);
    }
    box.title.textContent = t('sharedBy') + ' ' + (p.name || p.identity);
    box.full.textContent = t(box.node.classList.contains('fill') ? 'small' : 'full');
    return box.node;
  }

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') shared.forEach(box => { if (box.node.classList.contains('fill')) fullscreen(box.node); });
  });

  let stats = new Map();
  setInterval(async () => {
    if (session.state !== 'connected') { stats = new Map(); return; }
    stats = await session.measure();
    render();
  }, 2000);

  const tiles = new Map(); // identity → { node, label }
  function renderPeople() {
    const room = session.room;
    const people = room && session.state !== 'connecting' ? [room.localParticipant, ...room.remoteParticipants.values()] : [];
    const wanted = new Map();
    const sharing = new Set();
    const ids = new Set(people.map(p => p.identity));
    tiles.forEach((tile, id) => { if (!ids.has(id)) { tile.node.remove(); tiles.delete(id); } });
    people.forEach(p => {
      let tile = tiles.get(p.identity);
      if (!tile) {
        tile = { node: document.createElement('figure'), label: document.createElement('figcaption'), stats: document.createElement('div') };
        tile.stats.className = 'stats';
        tile.node.className = 'tile';
        tile.node.append(tile.label, tile.stats);
        $('tiles').append(tile.node);
        tiles.set(p.identity, tile);
      }
      tile.node.classList.toggle('speaking', p.isSpeaking);
      const bits = [t(p.isMicrophoneEnabled ? 'tMicOn' : 'tMicOff'), t(p.isCameraEnabled ? 'tCamOn' : 'tCamOff')];
      if (p.isScreenShareEnabled) bits.push(t('tScreen'));
      bits.push(t('quality') + ' ' + t('q.' + p.connectionQuality));
      const cam = p.getTrackPublication(Source.Camera);
      const size = cam && !cam.isMuted && cam.videoTrack && elements.get(cam.videoTrack);
      if (size && size.videoHeight) bits.push(size.videoWidth + '×' + size.videoHeight);
      tile.label.textContent = (p.name || p.identity) + (p.isLocal ? ' (' + t('you') + ')' : '') + ': ' + bits.join(', ');
      const m = stats.get(p.identity);
      const verdict = m && (m.lost > 3 || m.patched > 5 ? 'vNet' : m.rtt > 250 || m.buffer > 300 ? 'vSlow' : 'vOk');
      tile.stats.textContent = !m || !p.isMicrophoneEnabled ? '' : t(verdict) + ': ' + [['sRtt', m.rtt, ' ms'], ['sBuffer', m.buffer, ' ms'], ['sLost', m.lost, '%'], ['sPatched', m.patched, '%'], ['sLevel', m.level == null ? null : Math.round(m.level * 100), '%'], ['sRoute', m.route, '']]
        .filter(x => x[1] != null).map(x => t(x[0]) + ' ' + x[1] + x[2]).join(' · ');
      p.trackPublications.forEach(pub => {
        const track = pub.track;
        if (!track || (pub.isMuted && track.kind === 'video')) return;
        // Màn hình của người khác lên khung lớn; của chính mình chỉ cần ô nhỏ
        if (track.kind === 'video' && !p.isLocal && pub.source === Source.ScreenShare) {
          sharing.add(p.identity);
          wanted.set(track, { node: sharedBox(p), mirror: false });
        } else if (track.kind === 'video') wanted.set(track, { node: tile.node, mirror: p.isLocal && pub.source === Source.Camera });
        else if (!p.isLocal) wanted.set(track, { node: $('speakers'), mirror: false });
      });
    });
    syncMedia(wanted);
    shared.forEach((box, id) => {
      if (sharing.has(id)) return;
      if (document.fullscreenElement === box.node) document.exitFullscreen().catch(() => {});
      box.node.remove(); shared.delete(id);
    });
    $('volumeText').textContent = Math.round(session.volume * 100) + '%';
    $('count').textContent = people.length;
  }

  function toggle(id, on, key) {
    const b = $(id);
    b.textContent = t(key + (on ? 'On' : 'Off'));
    b.setAttribute('aria-pressed', String(on));
    b.disabled = pending.has(id) || session.state !== 'connected';
  }

  function render() {
    const inRoom = session.state === 'connected' || session.state === 'reconnecting';
    const p = me();
    document.documentElement.lang = lang;
    document.title = 'Heliora: ' + t('title');
    document.querySelectorAll('[data-t]').forEach(el => { el.textContent = t(el.dataset.t); });
    $('lang').textContent = t('lang');
    $('account').textContent = !checked ? t('checking') : account ? t('signedIn') + account : t('signedOut');
    $('signin').hidden = !checked || Boolean(account);
    $('state').textContent = t(session.state);
    $('state').dataset.state = session.state;
    $('error').hidden = !errorCode;
    $('error').textContent = errorCode ? t('e.' + errorCode) + (errorDetail ? ' (' + errorDetail + ')' : '') : '';
    $('error').dataset.code = errorCode || '';
    $('join').hidden = session.state !== 'idle';
    $('join').disabled = !account || pending.has('join');
    $('leave').hidden = session.state === 'idle';
    ['mic', 'cam'].forEach(id => { $(id).hidden = !inRoom; });
    $('screen').hidden = !inRoom || !session.canShareScreen;
    toggle('mic', Boolean(p && p.isMicrophoneEnabled), 'mic');
    toggle('cam', Boolean(p && p.isCameraEnabled), 'cam');
    toggle('screen', Boolean(p && p.isScreenShareEnabled), 'screen');
    $('audio').hidden = !inRoom || !session.needsAudioClick;
    $('room').hidden = !inRoom;
    renderPeople();
    $('log').replaceChildren(...log.map(n => {
      const li = document.createElement('li');
      const who = n.kind === 'joined' || n.kind === 'left' ? n.detail + ' ' : '';
      li.textContent = n.at.toLocaleTimeString('vi-VN') + '  ' + who + t('n.' + n.kind) + (n.kind === 'ended' ? ' (' + n.detail + ')' : '');
      return li;
    }));
  }

  render();
  readSession().catch(() => null).then(s => { account = s && s.user && (s.user.email || s.user.id); checked = true; render(); });
  if (client) client.auth.onAuthStateChange((event, s) => {
    account = s && s.user && (s.user.email || s.user.id);
    if (!account && session.state !== 'idle') session.leave(); // đăng xuất ở tab khác
    render();
  });
})();
