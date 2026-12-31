/* Trang phòng học: nối đăng nhập, sảnh (lobby.js), màn hình chuẩn bị (setup.js) và cuộc gọi (session.js, stage.js). */
(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  const { t } = window.HeliLiveText;
  const { icon } = window.HeliLiveStage;
  let ready = false; // các phần dưới dựng xong mới vẽ

  /* ---------- Đăng nhập: chỉ ĐỌC phiên có sẵn của Heliora ---------- */
  let client = null, account = null, name = '', checked = false;
  try {
    const cfg = window.EDUSTUDIO_CLOUD_HELPER.getEffectiveConfig();
    if (cfg.valid) client = window.supabase.createClient(cfg.url, cfg.key, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false } });
  } catch (e) { /* CDN bị chặn: coi như chưa đăng nhập */ }
  async function readSession() {
    if (!client) return null;
    const { data } = await client.auth.getSession();
    return (data && data.session) || null;
  }
  const getAccessToken = async () => { const s = await readSession(); return s && s.access_token; };

  function signedIn(s) {
    const user = s && s.user;
    const id = user ? user.email || user.id : null;
    if (id === account) return;
    account = id;
    name = '';
    // Tên hiện trong phòng do máy chủ lấy từ hồ sơ; ở đây chỉ đọc lại đúng hồ sơ đó để hiển thị
    if (user && client.from) {
      Promise.resolve(client.from('student_profiles').select('full_name').eq('id', user.id).maybeSingle())
        .then(({ data }) => { if (account === id && data && data.full_name) { name = data.full_name; setup.render(); render(); } }).catch(() => {});
    }
  }

  /* ---------- Phiên phòng ---------- */
  let errorCode = null, errorDetail = '';
  const pending = new Set();
  const log = [];
  const messages = [];
  let unread = 0;
  let panel = null; // 'people' | 'chat' | 'settings'
  let current = null; // phòng đang vào
  let preparing = false;

  const session = new window.HeliLiveSession({
    getAccessToken,
    onChange: () => render(),
    onNote(kind, detail) {
      if (kind === 'ended' && ['DUPLICATE_IDENTITY', 'PARTICIPANT_REMOVED', 'ROOM_DELETED'].includes(detail)) errorCode = detail;
      else if (kind === 'ended') errorCode = 'connect_failed';
      log.unshift({ at: new Date(), kind, detail });
      log.length = Math.min(log.length, 50);
      if (kind !== 'ended' && kind !== 'reconnecting') toast( // đang nối lại đã có dòng trạng thái riêng
        (kind === 'joined' || kind === 'left' ? detail + ' ' : '') + t('n.' + kind));
      render();
    },
    onChat(m) {
      messages.push(m);
      if (messages.length > 200) messages.shift();
      if (panel !== 'chat') { unread += 1; toast(m.name + ': ' + m.text.slice(0, 80)); }
      drawChat();
      render();
    }
  });

  async function run(key, action) {
    if (pending.has(key)) return;
    pending.add(key); errorCode = null; errorDetail = ''; render();
    try { await action(); } catch (err) { fail(err); }
    finally { pending.delete(key); render(); }
  }
  function fail(err) { if (err.code !== 'cancelled') { errorCode = err.code || 'other'; errorDetail = err.detail || ''; } }

  let lastToast = null;
  function toast(text) {
    if (lastToast && lastToast.isConnected && lastToast.textContent === text) return;
    const node = lastToast = document.createElement('p');
    node.textContent = text;
    $('toasts').append(node);
    while ($('toasts').children.length > 3) $('toasts').firstChild.remove();
    setTimeout(() => node.remove(), 3600);
  }

  const lobby = new window.HeliLiveLobby({
    root: $('lobby'), joinSlot: $('joinSlot'), manageSlot: $('manage'), maker: $('maker'),
    client,
    getAccessToken,
    currentRoom: () => (session.state === 'idle' ? null : current && current.id),
    onEnter: room => { errorCode = null; preparing = true; setup.show(room); render(); },
    onChange: () => render(),
    onError(err) { errorCode = err ? err.code || 'other' : null; errorDetail = ''; render(); }
  });

  const setup = new window.HeliLiveSetup({
    session,
    name: () => name || account || '',
    onClose: () => { preparing = false; if (session.state === 'connecting') session.leave(); render(); },
    async onJoin(room, start) {
      current = room;
      messages.length = 0; unread = 0; drawChat();
      // Nút trong phòng báo đang mở cho tới khi thiết bị mang theo từ đây mở xong
      const carried = ['mic', 'cam'].filter(k => start[k]);
      carried.forEach(k => pending.add(k));
      try { await session.join(room.id, start); }
      catch (err) {
        if (session.state === 'idle') throw err; // chưa vào được: báo ngay ở màn hình chuẩn bị
        fail(err); // đã vào phòng, chỉ thiết bị lỗi
      } finally { carried.forEach(k => pending.delete(k)); }
      lobby.showPeople(room.id);
      beat();
    }
  });
  /* Còn ở trong phòng thì 30 giây báo một lần. Máy ngủ quá lâu và phòng đã đóng thì rời hẳn. */
  let inside = null;
  async function beat() {
    if (session.state !== 'connected' || !current) return;
    const id = inside = current.id;
    if (!await lobby.presence(id, true) && inside === id && session.state === 'connected') { errorCode = 'room_closed'; await session.leave(); render(); }
  }
  setInterval(beat, 30000);
  function gone() {
    const id = inside;
    inside = null;
    if (id) lobby.presence(id, false).then(() => lobby.refresh()).catch(() => {});
  }
  const stage = new window.HeliLiveStage({ room: $('room'), stage: $('stage'), tiles: $('tiles'), speakers: $('speakers'), pager: $('pager'), onChange: () => render() });
  setup.onRender = () => { if (ready && !drawing) render(); };

  /* ---------- Nút ---------- */
  const me = () => session.room && session.room.localParticipant;
  $('create').onclick = () => lobby.openMaker();
  $('check').onclick = () => { errorCode = null; preparing = true; setup.show(null); render(); };
  $('leave').onclick = () => session.leave();
  $('mic').onclick = () => run('mic', () => session.setMic(!me().isMicrophoneEnabled));
  $('cam').onclick = () => run('cam', () => session.setCamera(!me().isCameraEnabled));
  $('screen').onclick = () => run('screen', () => session.setScreen(!me().isScreenShareEnabled));
  $('flip').onclick = () => run('cam', () => session.flipCamera());
  $('audio').onclick = () => run('audio', () => session.startAudio());
  const openers = { people: $('people'), chat: $('chat'), settings: $('settings') };
  function openPanel(which) {
    const from = panel;
    panel = which;
    if (which) $('toasts').replaceChildren(); // không để thông báo cũ che bảng vừa mở
    if (which === 'chat') unread = 0;
    if (which === 'settings') setup.list();
    render();
    if (which === 'chat') { $('chatText').focus(); $('messages').scrollTop = 1e6; }
    else if (which) $('closeSide').focus();
    else if (from) openers[from].focus();
  }
  Object.entries(openers).forEach(([key, b]) => { b.onclick = () => openPanel(panel === key ? null : key); });
  $('closeSide').onclick = () => openPanel(null);
  $('chatForm').onsubmit = e => {
    e.preventDefault();
    const text = $('chatText').value;
    if (!text.trim()) return;
    run('chat', async () => { await session.sendChat(text); $('chatText').value = ''; });
  };
  $('lang').onclick = () => { window.HeliLiveText.toggle(); lobby.draw(true); setup.render(); drawChat(); render(); };
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && panel && !document.querySelector('.shared.fill') && !document.fullscreenElement) openPanel(null); });
  window.addEventListener('pagehide', () => { setup.hide(); session.leave(); });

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

  /* ---------- Mức mic thật ---------- */
  const live = new window.HeliLiveAudio.MicMeter();
  let micWarning = '';
  setInterval(() => {
    if (setup.shown) setup.drawMeter();
    if (session.state !== 'connected') { live.follow(null); micWarning = ''; return; }
    const on = Boolean(me() && me().isMicrophoneEnabled);
    live.follow(on ? session.micTrack : null);
    $('mic').style.setProperty('--lv', live.read().toFixed(3));
    const w = on ? live.warning() : '';
    const next = w === 'quiet' ? '' : w; // trong phòng, im lặng là chuyện bình thường
    if (next !== micWarning) { micWarning = next; render(); }
  }, 50);

  /* ---------- Thông số: chỉ những gì đo được ---------- */
  let permission = null;
  setInterval(async () => {
    if (session.state === 'connected') { session.watchNetwork(); drawClock(); }
    if (!$('diag').open || !$('diag').offsetParent) return;
    try { permission = (await navigator.permissions.query({ name: 'microphone' })).state; } catch (e) { permission = null; }
    const track = setup.micTrack || session.micTrack;
    const s = track ? track.getSettings() : {};
    const pub = session.micPublication;
    const meter = setup.shown ? setup.meter : live;
    const rows = [
      ['f.perm', permission ? t('perm.' + permission) : t('f.unknown')],
      ['f.mic', track ? track.label || t('f.unknown') : t('f.none')],
      ['f.track', track ? t('tr.' + track.readyState) : t('f.none')],
      ['f.rate', s.sampleRate ? s.sampleRate / 1000 + ' kHz' : t('f.unknown')],
      ['f.on', track ? ['echoCancellation', 'noiseSuppression', 'autoGainControl'].filter(k => s[k]).map(k => t(k)).join(', ') || t('f.none') : t('f.none')],
      ['f.level', track ? Math.round(meter.db) + ' dB' : t('f.none')],
      ['f.pub', t(!pub || !pub.track ? 'pub.off' : pub.isMuted ? 'pub.muted' : 'pub.on')],
      ['f.conn', t(session.state) + (session.room ? ' · ' + t('quality') + ' ' + t('q.' + session.room.localParticipant.connectionQuality) : '')]
    ];
    const sent = await session.measureSending();
    if (sent) rows.push(['f.send', [['sRtt', sent.rtt, ' ms'], ['sLost', sent.lost, '%'], ['', sent.jitter, ' ms jitter'], ['', sent.kbps, ' kbps']].filter(x => x[1] != null).map(x => (x[0] ? t(x[0]) + ' ' : '') + x[1] + x[2]).join(' · ') || t('f.unknown')]);
    for (const [key, source] of [['f.cam', 'camera'], ['f.screen', 'screen_share']]) {
      const cam = await session.measureVideo(source);
      if (cam) rows.push([key, [cam.size, cam.fps + ' fps', cam.kbps != null && cam.kbps + ' kbps', cam.limit === 'bandwidth' && t('limNet'), cam.limit === 'cpu' && t('limCpu')].filter(Boolean).join(' · ')]);
    }
    const seen = await session.measureScreen();
    if (seen) rows.push(['f.seen', [seen.size, seen.fps + ' fps', seen.rtt != null && t('sRtt') + ' ' + seen.rtt + ' ms', seen.buffer != null && t('sBuffer') + ' ' + seen.buffer + ' ms', t('freezes') + ' ' + seen.freezes].filter(Boolean).join(' · ')]);
    const names = new Map(session.room ? [...session.room.remoteParticipants.values()].map(p => [p.identity, p.name || p.identity]) : []);
    const heard = [...await session.measure()].map(([id, m]) => {
      const verdict = m.lost > 3 || m.patched > 5 ? 'vNet' : m.rtt > 250 || m.buffer > 300 ? 'vSlow' : 'vOk';
      return [names.get(id) || '?', t(verdict) + '. ' + [['sRtt', m.rtt, ' ms'], ['sBuffer', m.buffer, ' ms'], ['sLost', m.lost, '%'], ['sPatched', m.patched, '%'], ['sRoute', m.route, '']]
        .filter(x => x[1] != null).map(x => t(x[0]) + ' ' + x[1] + x[2]).join(' · ')];
    });
    $('facts').replaceChildren(...rows.map(([k, v]) => [t(k), v]).concat(heard).flatMap(([k, v]) => [
      Object.assign(document.createElement('dt'), { textContent: k }), Object.assign(document.createElement('dd'), { textContent: v })]));
  }, 1000);

  function drawClock() {
    const s = Math.floor((Date.now() - session.joinedAt) / 1000);
    const two = n => String(n).padStart(2, '0');
    $('clock').textContent = (s >= 3600 ? Math.floor(s / 3600) + ':' : '') + two(Math.floor(s / 60) % 60) + ':' + two(s % 60);
  }

  /* ---------- Vẽ ---------- */
  function drawChat() {
    const box = $('messages');
    const low = box.scrollHeight - box.scrollTop - box.clientHeight < 60;
    box.replaceChildren(...messages.map((m, i) => {
      const li = document.createElement('li');
      const same = i && messages[i - 1].id === m.id;
      li.className = (m.mine ? 'mine' : '') + (same ? ' same' : '');
      const head = document.createElement('small');
      head.textContent = (m.mine ? t('you') : m.name) + ' · ' + m.at.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
      const p = document.createElement('p');
      p.textContent = m.text;
      li.append(...(same ? [p] : [head, p]));
      return li;
    }));
    if (low) box.scrollTop = box.scrollHeight;
  }

  function drawRoster(people) {
    $('roster').replaceChildren(...people.map(p => {
      const li = document.createElement('li');
      const face = Object.assign(document.createElement('span'), { className: 'face', textContent: window.HeliLiveStage.initial(p.name || p.identity) });
      const who = Object.assign(document.createElement('b'), { textContent: (p.name || p.identity) + (p.isLocal ? ' (' + t('you') + ')' : '') });
      const state = document.createElement('span');
      state.className = 'states';
      for (const [ic, on, a, b] of [['mic', p.isMicrophoneEnabled, 'tMicOn', 'tMicOff'], ['cam', p.isCameraEnabled, 'tCamOn', 'tCamOff']]) {
        const s = Object.assign(document.createElement('span'), { className: on ? 'on' : 'off', title: t(on ? a : b) });
        s.append(icon(ic));
        if (!on) s.append(icon('slash'));
        s.append(Object.assign(document.createElement('span'), { className: 'sr', textContent: t(on ? a : b) }));
        state.append(s);
      }
      li.classList.toggle('speaking', p.isSpeaking && p.isMicrophoneEnabled);
      li.append(face, who, state);
      return li;
    }));
  }

  /** Điện thoại hẹp: nhãn một từ, tên đầy đủ vẫn nằm ở nhãn trợ năng. */
  const narrow = matchMedia('(max-width: 620px)');
  narrow.addEventListener('change', () => render());
  function label(b, key) {
    b.lastElementChild.textContent = t((narrow.matches ? 's.' : '') + key);
    b.title = t(key);
    b.setAttribute('aria-label', t(key));
  }
  function toolButton(id, key, on, busy) {
    const b = $(id);
    label(b, key + (on ? 'On' : 'Off'));
    if (busy && !narrow.matches) b.lastElementChild.textContent = t('opening');
    b.setAttribute('aria-pressed', String(on));
    b.setAttribute('aria-busy', String(busy));
    b.disabled = busy || session.state !== 'connected';
  }
  const TITLES = { people: 'peopleTitle', chat: 'chatBtn', settings: 'settings' };
  let drawnState = '', drawing = false;

  function render() {
    if (!ready || drawing) return;
    drawing = true;
    try { draw(); } finally { drawing = false; }
  }
  function draw() {
    const inRoom = session.state === 'connected' || session.state === 'reconnecting';
    const p = me();
    if (inRoom && setup.shown) { setup.hide(); preparing = false; } // nhả mic, camera thử TRƯỚC khi phòng mở thiết bị của nó
    if (drawnState !== session.state) {
      drawnState = session.state;
      if (session.state === 'idle') { gone(); panel = null; if (errorCode && !setup.shown) preparing = false; }
      setup.render(); keepAwake();
    }
    const view = inRoom ? 'call' : preparing ? 'prejoin' : 'home';
    if (document.body.dataset.view !== view) { document.body.dataset.view = view; scrollTo(0, 0); }
    ['home', 'prejoin', 'call'].forEach(id => { $(id).hidden = id !== view; });

    document.documentElement.lang = window.HeliLiveText.lang;
    document.title = (inRoom && current ? current.title + ' · ' : '') + 'Heliora Live';
    document.querySelectorAll('[data-t]').forEach(el => { const text = t(el.dataset.t); if (el.textContent !== text) el.textContent = text; });
    $('lang').textContent = t('lang');
    $('account').textContent = !checked ? t('checking') : account ? name || account : '';
    $('signin').hidden = !checked || Boolean(account);
    $('homeActs').hidden = !account;
    $('create').hidden = !lobby.canCreate;
    const code = errorCode || setup.error;
    const detail = errorCode ? errorDetail : setup.detail;
    $('error').hidden = !code;
    $('error').textContent = code ? t('e.' + code) + (detail ? ' (' + detail + ')' : '') : '';
    lobby.draw();

    if (inRoom) {
      $('roomName').textContent = current ? current.title : '';
      $('state').textContent = t(session.state);
      $('state').dataset.state = session.state;
      $('modeNote').textContent = micWarning ? t('w.' + micWarning) : session.mode === 'audio' ? t('mode.audio') : session.weak ? t('n.weak') : '';
      drawClock();
      toolButton('mic', 'mic', Boolean(p.isMicrophoneEnabled), pending.has('mic'));
      toolButton('cam', 'cam', Boolean(p.isCameraEnabled), pending.has('cam'));
      toolButton('screen', 'screen', Boolean(p.isScreenShareEnabled), pending.has('screen'));
      $('screen').hidden = !session.canShareScreen;
      $('flip').disabled = pending.has('cam') || session.state !== 'connected';
      $('flip').hidden = !p.isCameraEnabled || !matchMedia('(pointer: coarse)').matches;
      $('audio').hidden = !session.needsAudioClick;
      for (const [id, key] of [['flip', 'flip'], ['people', 'peopleBtn'], ['chat', 'chatBtn'], ['settings', 'settings'], ['leave', 'leave']]) label($(id), key);
      const mine = current && lobby.rooms.find(r => r.id === current.id);
      const waiting = mine && mine.room_role === 'host' ? mine.waiting : 0;
      $('waiting').hidden = !waiting;
      $('waiting').textContent = waiting || '';
      $('waiting').title = waiting ? waiting + ' ' + t('waitingN') : '';
      $('unread').hidden = !unread;
      $('unread').textContent = unread > 9 ? '9+' : unread || '';
      $('chatText').placeholder = t('chatHint');
      $('chatText').setAttribute('aria-label', t('chatHint'));
      $('closeSide').setAttribute('aria-label', t('close'));
      Object.entries(openers).forEach(([key, b]) => b.setAttribute('aria-expanded', String(panel === key)));
      $('side').hidden = !panel;
      $('call').classList.toggle('with-side', Boolean(panel));
      if (panel) $('sideTitle').textContent = t(TITLES[panel]);
      document.querySelectorAll('.pane').forEach(el => { el.hidden = el.dataset.pane !== panel; });
    } else if ($('side').hidden === false) $('side').hidden = true;

    const total = stage.render(inRoom ? session.room : null, { mirror: session.facing === 'user', audioOnly: session.mode === 'audio' });
    $('count').textContent = total || '';
    if (inRoom) {
      session.setCrowd(stage.visible);
      if (panel === 'people') drawRoster([session.room.localParticipant, ...session.room.remoteParticipants.values()]);
    }
    $('log').replaceChildren(...log.map(n => {
      const li = document.createElement('li');
      const who = n.kind === 'joined' || n.kind === 'left' ? n.detail + ' ' : '';
      li.textContent = n.at.toLocaleTimeString('vi-VN') + '  ' + who + t('n.' + n.kind) + (n.kind === 'ended' ? ' (' + n.detail + ')' : '');
      return li;
    }));
  }

  ready = true;
  setup.render();
  render();
  readSession().catch(() => null).then(s => { signedIn(s); checked = true; lobby.setSignedIn(Boolean(account)); render(); });
  if (client) client.auth.onAuthStateChange((event, s) => {
    signedIn(s);
    if (!account && session.state !== 'idle') session.leave(); // đăng xuất ở tab khác
    if (checked) lobby.setSignedIn(Boolean(account));
    render();
  });
})();
