/* Trang phòng học: nối phần đăng nhập, sảnh (lobby.js) và cuộc gọi (session.js). */
(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  let ready = false; // các phần dưới dựng xong mới vẽ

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
    onEnter: room => setup.show(room),
    onChange: () => render(),
    onError(err) { errorCode = err ? err.code || 'other' : null; errorDetail = ''; render(); }
  });
  const me = () => session.room && session.room.localParticipant;
  $('leave').onclick = () => session.leave();
  $('mic').onclick = () => run('mic', () => session.setMic(!me().isMicrophoneEnabled));
  $('cam').onclick = () => run('cam', () => session.setCamera(!me().isCameraEnabled));
  $('screen').onclick = () => run('screen', () => session.setScreen(!me().isScreenShareEnabled));
  $('audio').onclick = () => run('audio', () => session.startAudio());
  $('flip').onclick = () => run('cam', () => session.flipCamera());
  $('people').onclick = () => { sideOpen = !sideOpen; render(); if (sideOpen) $('closeSide').focus(); };
  $('closeSide').onclick = () => { sideOpen = false; render(); $('people').focus(); };
  $('settings').onclick = () => setup.show(null);
  $('check').onclick = () => setup.show(null);
  $('lang').onclick = () => { window.HeliLiveText.toggle(); lobby.draw(true); setup.render(); render(); };
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && sideOpen && !$('setup').open) $('closeSide').click(); });
  window.addEventListener('pagehide', () => { session.leave(); });

  let sideOpen = false;
  const setup = new window.HeliLiveSetup({
    dialog: $('setup'),
    session,
    onJoin: room => run('join', async () => {
      current = room;
      await session.join(room.id);
      lobby.showPeople(room.id);
    })
  });
  const stage = new window.HeliLiveStage({ stage: $('stage'), tiles: $('tiles'), speakers: $('speakers'), pager: $('pager'), onChange: () => render() });

  /* ---------- Giữ màn hình điện thoại sáng trong lúc gọi ---------- */
  let wake = null, asking = false;
  async function keepAwake() {
    const need = () => session.state === 'connected' && !document.hidden;
    if (!need() && wake) { wake.release().catch(() => {}); wake = null; }
    if (!need() || wake || asking || !navigator.wakeLock) return;
    asking = true;
    try {
      const lock = await navigator.wakeLock.request('screen');
      if (!need()) lock.release().catch(() => {}); // vừa rời phòng trong lúc đang xin
      else { wake = lock; lock.addEventListener('release', () => { if (wake === lock) wake = null; }); }
    } catch (e) { /* máy không cho: bỏ qua */ }
    asking = false;
  }
  document.addEventListener('visibilitychange', () => {
    keepAwake();
    if (!document.hidden && session.needsAudioClick) session.startAudio().catch(() => {}); // điện thoại vừa quay lại trang
  });

  /* ---------- Số đo đường truyền ---------- */
  setInterval(async () => {
    if (session.state !== 'connected') return;
    session.watchNetwork();
    const open = $('stats').parentNode.open && $('setup').open;
    if (!open) return;
    const stats = await session.measure();
    const names = new Map(session.room ? [...session.room.remoteParticipants.values()].map(p => [p.identity, p.name || p.identity]) : []);
    $('stats').replaceChildren(...[...stats].map(([id, m]) => {
      const li = document.createElement('li');
      const verdict = m.lost > 3 || m.patched > 5 ? 'vNet' : m.rtt > 250 || m.buffer > 300 ? 'vSlow' : 'vOk';
      li.textContent = (names.get(id) || '?') + ': ' + t(verdict) + '. ' + [['sRtt', m.rtt, ' ms'], ['sBuffer', m.buffer, ' ms'], ['sLost', m.lost, '%'], ['sPatched', m.patched, '%'], ['sLevel', m.level == null ? null : Math.round(m.level * 100), '%'], ['sRoute', m.route, '']]
        .filter(x => x[1] != null).map(x => t(x[0]) + ' ' + x[1] + x[2]).join(' · ');
      return li;
    }));
  }, 2000);

  function toggle(id, on, key) {
    const b = $(id);
    b.lastElementChild.textContent = t(key + (on ? 'On' : 'Off'));
    b.setAttribute('aria-pressed', String(on));
    b.disabled = pending.has(id) || session.state !== 'connected';
  }

  let drawnState = '';
  function render() {
    if (!ready) return;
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
    $('flip').hidden = !inRoom || !(p && p.isCameraEnabled) || !matchMedia('(pointer: coarse)').matches;
    $('audio').hidden = !inRoom || !session.needsAudioClick;
    $('room').hidden = !inRoom;
    document.body.classList.toggle('in-call', inRoom);
    document.body.classList.toggle('side-open', inRoom && sideOpen);
    $('people').setAttribute('aria-expanded', String(sideOpen));
    $('closeSide').hidden = !inRoom;
    const mine = current && lobby.rooms.find(r => r.id === current.id);
    $('waiting').textContent = mine && mine.waiting ? mine.waiting : '';
    $('waiting').title = mine && mine.waiting ? mine.waiting + ' ' + t('waitingN') : '';
    $('modeNote').textContent = !inRoom ? '' : session.mode === 'audio' ? t('mode.audio') : session.weak ? t('n.weak') : '';
    $('check').hidden = !account;
    lobby.draw();
    const total = stage.render(inRoom ? session.room : null, { mirror: session.facing === 'user', audioOnly: session.mode === 'audio' });
    $('count').textContent = total;
    if (inRoom) session.setCrowd(stage.visible);
    if (drawnState !== session.state) { drawnState = session.state; if (!inRoom) sideOpen = false; setup.render(); keepAwake(); }
    $('log').replaceChildren(...log.map(n => {
      const li = document.createElement('li');
      const who = n.kind === 'joined' || n.kind === 'left' ? n.detail + ' ' : '';
      li.textContent = n.at.toLocaleTimeString('vi-VN') + '  ' + who + t('n.' + n.kind) + (n.kind === 'ended' ? ' (' + n.detail + ')' : '');
      return li;
    }));
  }

  ready = true;
  render();
  readSession().catch(() => null).then(s => { account = s && s.user && (s.user.email || s.user.id); checked = true; lobby.setSignedIn(Boolean(account)); render(); });
  if (client) client.auth.onAuthStateChange((event, s) => {
    account = s && s.user && (s.user.email || s.user.id);
    if (!account && session.state !== 'idle') session.leave(); // đăng xuất ở tab khác
    if (checked) lobby.setSignedIn(Boolean(account));
    render();
  });
})();
