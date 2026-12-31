/* Trang phòng học: nối phần đăng nhập, sảnh (lobby.js) và cuộc gọi (session.js). */
(function () {
  'use strict';
  const LK = window.LivekitClient;
  const Source = LK.Track.Source;
  const $ = id => document.getElementById(id);

  const { t } = window.HeliLiveText;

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
      if (kind === 'ended' && ['DUPLICATE_IDENTITY', 'PARTICIPANT_REMOVED', 'ROOM_DELETED'].includes(detail)) errorCode = detail;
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
  let current = null; // { id, title } của phòng đang vào
  const lobby = new window.HeliLiveLobby({
    root: $('lobby'),
    client,
    getAccessToken: async () => { const s = await readSession(); return s && s.access_token; },
    currentRoom: () => (session.state === 'idle' ? null : current && current.id),
    onEnter: room => run('join', () => { current = room; return session.join(room.id); }),
    onError(err) { errorCode = err ? err.code || 'other' : null; errorDetail = ''; render(); }
  });
  const me = () => session.room && session.room.localParticipant;
  $('leave').onclick = () => session.leave();
  $('mic').onclick = () => run('mic', () => session.setMic(!me().isMicrophoneEnabled));
  $('cam').onclick = () => run('cam', () => session.setCamera(!me().isCameraEnabled));
  $('screen').onclick = () => run('screen', () => session.setScreen(!me().isScreenShareEnabled));
  $('audio').onclick = () => run('audio', () => session.startAudio());
  $('headphones').onchange = e => { const on = e.target.checked; run('mic', () => session.setHeadphones(on)); };
  $('volume').oninput = e => { session.setVolume(e.target.value); render(); };
  $('lang').onclick = () => { window.HeliLiveText.toggle(); lobby.draw(true); render(); };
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
    document.documentElement.lang = window.HeliLiveText.lang;
    document.title = 'Heliora: ' + t('title');
    document.querySelectorAll('[data-t]').forEach(el => { el.textContent = t(el.dataset.t); });
    $('lang').textContent = t('lang');
    $('account').textContent = !checked ? t('checking') : account ? t('signedIn') + account : t('signedOut');
    $('signin').hidden = !checked || Boolean(account);
    $('state').hidden = session.state === 'idle';
    $('state').textContent = t(session.state);
    $('state').dataset.state = session.state;
    $('error').hidden = !errorCode;
    $('error').textContent = errorCode ? t('e.' + errorCode) + (errorDetail ? ' (' + errorDetail + ')' : '') : '';
    $('error').dataset.code = errorCode || '';
    $('roomName').textContent = session.state !== 'idle' && current ? current.title : '';
    $('leave').hidden = session.state === 'idle';
    ['mic', 'cam'].forEach(id => { $(id).hidden = !inRoom; });
    $('screen').hidden = !inRoom || !session.canShareScreen;
    toggle('mic', Boolean(p && p.isMicrophoneEnabled), 'mic');
    toggle('cam', Boolean(p && p.isCameraEnabled), 'cam');
    toggle('screen', Boolean(p && p.isScreenShareEnabled), 'screen');
    $('audio').hidden = !inRoom || !session.needsAudioClick;
    $('room').hidden = !inRoom;
    lobby.draw();
    renderPeople();
    $('log').replaceChildren(...log.map(n => {
      const li = document.createElement('li');
      const who = n.kind === 'joined' || n.kind === 'left' ? n.detail + ' ' : '';
      li.textContent = n.at.toLocaleTimeString('vi-VN') + '  ' + who + t('n.' + n.kind) + (n.kind === 'ended' ? ' (' + n.detail + ')' : '');
      return li;
    }));
  }

  render();
  readSession().catch(() => null).then(s => { account = s && s.user && (s.user.email || s.user.id); checked = true; lobby.setSignedIn(Boolean(account)); render(); });
  if (client) client.auth.onAuthStateChange((event, s) => {
    account = s && s.user && (s.user.email || s.user.id);
    if (!account && session.state !== 'idle') session.leave(); // đăng xuất ở tab khác
    if (checked) lobby.setSignedIn(Boolean(account));
    render();
  });
})();
