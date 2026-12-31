/* Trang phòng học: nối đăng nhập, sảnh (lobby.js), màn hình chuẩn bị (setup.js) và cuộc gọi (session.js, stage.js). */
(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  const { t } = window.HeliLiveText;
  const { icon } = window.HeliLiveStage;
  const M = window.HeliLiveMotion, O = window.HeliLiveOrbit;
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
  const getAccessToken = async renew => {
    if (renew && client && client.auth.refreshSession) { const { data } = await client.auth.refreshSession(); if (data && data.session) return data.session.access_token; }
    const s = await readSession();
    return s && s.access_token;
  };

  function signedIn(s) {
    const user = s && s.user;
    const id = user ? user.email || user.id : null;
    if (id === account) return;
    setTimeout(() => notify.signIn(user ? user.id : null), 0); // không gọi Supabase ngay trong lúc nó đang báo đăng nhập
    account = id;
    name = '';
    // Tên hiện trong phòng do máy chủ lấy từ hồ sơ; ở đây chỉ đọc lại đúng hồ sơ đó để hiển thị
    if (user && client.from) {
      Promise.resolve(client.from('student_profiles').select('full_name').eq('id', user.id).maybeSingle())
        .then(({ data }) => { if (account === id && data && data.full_name) { name = data.full_name; setup.render(); render(); } }).catch(() => {});
    }
  }

  /* ---------- Link mời, và những chỗ mở link hay bị kẹt ---------- */
  const invited = (new URLSearchParams(location.search).get('ma') || '').replace(/[^0-9A-Za-z]/g, '').slice(0, 8).toUpperCase();
  $('login').href = 'hoc-tap.html?phong=' + invited;
  $('signup').href = 'hoc-tap.html?moi=1&phong=' + invited;
  $('reload').onclick = () => location.reload();
  // Trình duyệt nằm trong Zalo, Messenger… thường không cho dùng mic; máy quá cũ thì không gọi được
  const inApp = /FBAN|FBAV|FB_IAB|Instagram|Zalo|Line\/|TikTok|musical_ly|Bytedance|MicroMessenger/i.test(navigator.userAgent);
  const noCall = !window.RTCPeerConnection || !(navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
  const trapped = inApp || noCall;
  $('inAppText').dataset.t = inApp ? 'inApp' : 'noCall';
  if (inApp && /Android/i.test(navigator.userAgent)) $('inChrome').href = 'intent://' + location.host + location.pathname + location.search + '#Intent;scheme=https;package=com.android.chrome;end';
  else $('inChrome').hidden = true;
  $('copyHere').onclick = async e => {
    const b = e.currentTarget;
    const link = location.origin + location.pathname + (invited ? '?ma=' + invited : '');
    try { await navigator.clipboard.writeText(link); b.dataset.t = 'copied'; b.textContent = t('copied'); } catch (err) { prompt(t('copyHere'), link); }
  };

  /* ---------- Phiên phòng ---------- */
  let errorCode = null, errorDetail = '';
  const pending = new Set();
  const HAND = 'heliora.hand';
  const hands = new Map(); // identity → lúc giơ tay
  const log = [];
  const messages = [];
  let unread = 0;
  let panel = null; // 'people' | 'chat' | 'settings'
  let current = null; // phòng đang vào
  let preparing = false;

  /* ---------- Thông báo và âm báo ---------- */
  const Notify = window.HeliLiveNotify;
  const amHost = () => Boolean(me()) && me().metadata === 'host';
  const sound = new window.HeliLiveSound({
    speaker: () => session.devices.audiooutput,
    talking: () => Boolean(session.room) && (session.room.activeSpeakers || []).some(p => !p.isLocal),
    onChange: () => { if (ready) notices.draw(); }
  });
  const notify = new Notify({
    sound, client, isHost: amHost,
    sharing: () => Boolean(me() && me().isScreenShareEnabled),
    onShow: item => notices.show(item),
    onChange: () => { if (panel === 'alerts') notify.fresh = 0; if (ready) notices.draw(); }
  });
  const notices = new window.HeliLiveNotices({ notify, sound, onOpen: which => { if (session.state !== 'idle') openPanel(which); } });
  const toast = text => notices.say(text);
  let begun = false, hosted = false, lostTimer = 0, lostTold = false, sharingNow = false;
  const handTold = new Set(), quizTold = new Set(), mentionedBy = new Map();

  /** Vừa vào phòng: người và tay có sẵn từ trước không phải là việc mới. */
  function beginNotices() {
    notify.begin();
    handTold.clear(); quizTold.clear(); mentionedBy.clear();
    lostTold = false; hosted = amHost();
    begun = hosted || [...session.room.remoteParticipants.values()].some(p => p.metadata === 'host');
    setTimeout(() => { if (session.state === 'connected') notices.invite(); }, 1600);
  }
  function endNotices() { clearTimeout(lostTimer); notify.stop(); notices.reset(); sound.rest(); }

  /** Từ sự kiện của LiveKit sang thông báo. */
  function announceNote(kind, detail, person) {
    if (kind === 'joined') {
      const first = person.host && current && current.kind === 'class' && !begun;
      if (first) begun = true;
      notify.push(first ? 'start' : 'join', { who: detail, from: person.id, back: person.back, still: person.back }); // vừa rớt rồi quay lại: hiện chữ, không kêu
    } else if (kind === 'left') { handTold.delete(person.id); notify.push('leave', { who: detail, from: person.id }); }
    else if (kind === 'reconnecting') { clearTimeout(lostTimer); lostTimer = setTimeout(() => { if (session.state === 'reconnecting') { lostTold = true; notify.push('lost'); } }, 1500); }
    else if (kind === 'reconnected') { clearTimeout(lostTimer); if (lostTold) notify.push('back'); lostTold = false; }
    else if (kind === 'weak' || kind === 'strong') notify.push(kind);
    else if (kind === 'ended') { // khung lỗi đã nói rõ bằng chữ, ở đây chỉ thêm tiếng
      if (detail === 'ROOM_DELETED') { if (!hosted) notify.push('end', { reading: true }); }
      else if (!['CLIENT_INITIATED', 'PARTICIPANT_REMOVED', 'DUPLICATE_IDENTITY'].includes(detail)) notify.push('lost', { reading: true });
    } else toast((detail ? detail + ' ' : '') + t('n.' + kind));
  }

  /** Gói sự kiện có phiên bản: nhắc tên, thông báo lớp. Người gửi và vai trò lấy từ LiveKit. */
  function hearEvent(text, p) {
    const m = current && notify.read(text, { room: current.id, from: p.identity, host: current.kind === 'class' && board.isHost(p) });
    if (!m) return;
    const name = p.name || p.identity;
    if (m.k === 'mention') { mentionedBy.set(p.identity, Date.now()); return; } // tin nhắn đi ngay sau gói này
    messages.push({ id: p.identity, name, text: m.text, at: new Date(), mine: false, announce: true });
    if (panel !== 'chat') unread += 1;
    notify.push('announce', { who: name, from: p.identity, text: m.text });
    drawChat(); render();
  }

  const session = new window.HeliLiveSession({
    getAccessToken,
    onChange: () => render(),
    onData(topic, text, p) {
      if (topic === window.HeliLiveBoard.TOPIC) board.receive(text, p);
      else if (topic === HAND) hearHand(text, p);
      else if (topic === window.HeliLiveQuiz.TOPIC) quiz.receive(text, p);
      else if (topic === Notify.TOPIC) hearEvent(text, p);
    },
    onPeer(p) { quiz.greet(p); if (hands.has(me().identity)) session.sendData(HAND, '1', { to: p.identity }).catch(() => {}); },
    onNote(kind, detail, person) {
      if (kind === 'reconnected') quiz.resume();
      if (kind === 'reconnected' && board.room) board.sync(); // nét viết lúc rớt mạng đã lỡ mất
      if (kind === 'ended' && ['DUPLICATE_IDENTITY', 'PARTICIPANT_REMOVED', 'ROOM_DELETED'].includes(detail)) errorCode = detail;
      else if (kind === 'ended') errorCode = 'connect_failed';
      log.unshift({ at: new Date(), kind, detail });
      log.length = Math.min(log.length, 50);
      announceNote(kind, detail, person);
      render();
    },
    onChat(m) {
      messages.push(m);
      if (messages.length > 200) messages.shift();
      const reading = panel === 'chat' && !document.hidden;
      if (!reading) unread += 1;
      if (!m.mine) {
        m.toMe = Date.now() - (mentionedBy.get(m.id) || 0) < 5000;
        mentionedBy.delete(m.id);
        notify.push(m.toMe ? 'mention' : 'chat', { who: m.name, from: m.id, text: m.text.slice(0, 160), reading });
      }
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
  let fading = 0;
  function fail(err) {
    if (err.code === 'cancelled') return;
    errorCode = err.code || 'other'; errorDetail = err.detail || '';
    clearTimeout(fading); // đang gọi thì khung lỗi tự ẩn, không che hình mãi
    fading = setTimeout(() => { if (session.state === 'connected') { errorCode = null; render(); } }, 12000);
  }

  const lobby = new window.HeliLiveLobby({
    root: $('lobby'), joinSlot: $('joinSlot'), manageSlot: $('manage'), maker: $('maker'),
    client,
    getAccessToken,
    currentRoom: () => (session.state === 'idle' ? null : current && current.id),
    onEnter: room => { errorCode = null; preparing = true; setup.show(room); render(); },
    // Chủ phòng vừa cho vào: đang ở sảnh thì mở luôn màn hình chuẩn bị (không tự bật mic hay camera)
    onAdmitted(room) {
      if (session.state !== 'idle' || preparing || $('maker').open) return;
      errorCode = null; preparing = true; setup.show(room); render();
      toast(t('n.letIn'));
    },
    onKnock: room => {
      if (session.state === 'idle' || !current || current.id !== room.id) toast(room.title + ': ' + room.waiting + ' ' + t('waitingN'));
      else notify.push('knock', { reading: true }); // thanh "Cho vào" đã hiện trên màn hình
    },
    onChange: () => render(),
    onError(err) { errorCode = err ? err.code || 'other' : null; errorDetail = ''; render(); }
  });

  const setup = new window.HeliLiveSetup({
    session,
    name: () => name || account || '',
    onClose: () => { preparing = false; if (session.state === 'connecting') session.leave(); render(); },
    async onJoin(room, start) {
      current = room;
      if (notify.prefs.on) sound.unlock(); // đã bật từ trước, và đây là cú bấm Vào phòng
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
  const stage = new window.HeliLiveStage({ room: $('room'), stage: $('stage'), tiles: $('tiles'), alone: $('alone'), speakers: $('speakers'), pager: $('pager'), onChange: () => render() });
  const board = new window.HeliLiveBoard({ session, icon, fullscreen: node => stage.fullscreen(node), onChange: () => render(), onNote: (kind, who) => toast((who ? who + ' ' : '') + t('n.' + kind)) });

  /* ---------- Giơ tay: người khác chỉ đổi được tay của chính họ, chủ phòng hạ được tay mọi người ---------- */
  function hearHand(text, p) {
    const id = p.identity, who = p.name || id;
    if (text === '1') {
      // Máy kia gửi lại khi có người mới vào hoặc vừa nối lại: chỉ báo lần đầu
      if (!handTold.has(id)) { handTold.add(id); notify.push('hand', { who, from: id, key: 'hand:' + id }); }
      hands.set(id, hands.get(id) || Date.now());
    } else if (text === '0') {
      if (hands.delete(id) && handTold.delete(id)) { notify.cancel('hand', id); if (amHost()) notify.push('handDown', { who, from: id }); }
    }
    else if (text.startsWith('down:') && board.isHost(p)) { hands.delete(text.slice(5)); handTold.delete(text.slice(5)); }
    render();
  }
  async function raise(up) {
    const id = me().identity;
    await session.sendData(HAND, up ? '1' : '0');
    if (up) hands.set(id, Date.now()); else hands.delete(id);
  }
  async function lower(id) { await session.sendData(HAND, 'down:' + id); hands.delete(id); handTold.delete(id); }

  const quiz = new window.HeliLiveQuiz({ session, root: $('quiz'), maker: $('quizMaker'), isHost: p => board.isHost(p), onChange: () => render(), onAsk: (who, from, id) => { if (!quizTold.has(id)) { quizTold.add(id); notify.push('quiz', { who, from, reading: true }); } }, onError: err => { fail(err); render(); } });

  setup.onRender = () => { if (ready && !drawing) render(); };

  /* ---------- Nút ---------- */
  const me = () => session.room && session.room.localParticipant;
  $('create').onclick = () => lobby.openMaker();
  $('check').onclick = () => { errorCode = null; preparing = true; setup.show(null); render(); };
  $('leave').onclick = () => session.leave();
  $('mic').onclick = () => run('mic', () => session.setMic(!me().isMicrophoneEnabled));
  $('cam').onclick = () => run('cam', () => session.setCamera(!me().isCameraEnabled));
  $('screen').onclick = () => run('screen', async () => {
    try { await session.setScreen(!me().isScreenShareEnabled); }
    catch (err) { if (err.code === 'cancelled') toast(t('n.noShare')); throw err; }
  });
  $('board').onclick = () => board.toggle();
  $('ask').onclick = $('askSide').onclick = () => quiz.open();
  $('hand').onclick = () => run('hand', () => raise(!hands.has(me().identity)));
  $('error').onclick = () => { errorCode = null; setup.error = null; render(); };
  $('flip').onclick = () => run('cam', () => session.flipCamera());
  $('audio').onclick = () => run('audio', () => session.startAudio());
  const openers = { people: $('people'), chat: $('chat'), settings: $('settings'), alerts: $('bell') };
  function openPanel(which) {
    const from = panel;
    panel = which;
    if (which) notices.clearCards(); // không để thông báo cũ che bảng vừa mở
    if (which === 'chat') unread = 0;
    if (which === 'settings') setup.list();
    if (which === 'alerts') notify.seen();
    render();
    if (which === 'chat') { $('chatText').focus(); $('messages').scrollTop = 1e6; }
    else if (which) $('closeSide').focus();
    else if (from) openers[from].focus();
  }
  Object.entries(openers).forEach(([key, b]) => { b.onclick = () => openPanel(panel === key ? null : key); });
  $('closeSide').onclick = () => openPanel(null);
  $('aloneCopy').onclick = async e => {
    const b = e.currentTarget;
    await lobby.copy(hosting(), b);
    setTimeout(() => { b.textContent = t('copy'); }, 2500);
  };
  $('chart').append(O.chart());
  $('alertSettings').onclick = () => { openPanel('settings'); $('alertSet').scrollIntoView({ block: 'start' }); $('nOn').focus({ preventScroll: true }); };
  /* Chat: gõ @ để nhắc tên; giáo viên gửi được thông báo cho cả lớp */
  const mention = new window.HeliLiveMention({ input: $('chatText'), list: $('mentions'), people: () => (session.room ? [...session.room.remoteParticipants.values()].map(p => ({ id: p.identity, name: p.name || p.identity })) : []) });
  let announcing = false;
  $('announce').onclick = () => { announcing = !announcing; render(); $('chatText').focus(); };
  $('chatForm').onsubmit = e => {
    e.preventDefault();
    const text = $('chatText').value.trim();
    if (!text) return;
    run('chat', async () => {
      if (announcing && amHost()) {
        await session.sendData(Notify.TOPIC, Notify.write('announce', current.id, text));
        const p = me();
        messages.push({ id: p.identity, name: p.name || p.identity, text: text.slice(0, Notify.TEXT_MAX), at: new Date(), mine: true, announce: true });
        announcing = false; drawChat();
      } else {
        const to = mention.resolve(text);
        if (to.length) await session.sendData(Notify.TOPIC, Notify.write('mention', current.id), { to }).catch(() => {}); // không tới thì vẫn là tin nhắn thường
        await session.sendChat(text);
      }
      $('chatText').value = '';
    });
  };
  $('lang').onclick = () => { window.HeliLiveText.toggle(); lobby.draw(true); setup.render(); drawChat(); render(); notices.draw(); notices.relabel(); };
  /* Phím tắt trong phòng: M mic, V camera, B bảng, H giơ tay, Q hỏi nhanh, Ctrl+Z bỏ nét vừa viết */
  const KEYS = { m: 'mic', v: 'cam', b: 'board', h: 'hand', q: 'askSide' };
  document.addEventListener('keydown', e => {
    if (session.state !== 'connected' || e.repeat || e.altKey || !(e.target instanceof Element) || e.target.closest('input:not([type=checkbox]):not([type=radio]), textarea, select, dialog')) return;
    const key = e.key.toLowerCase();
    if ((e.ctrlKey || e.metaKey) && key === 'z' && board.shown) { e.preventDefault(); board.undo(); }
    else if (!e.ctrlKey && !e.metaKey && KEYS[key] && !$(KEYS[key]).disabled) { e.preventDefault(); $(KEYS[key]).click(); }
  });
  document.addEventListener('fullscreenchange', () => render());
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && panel && !document.querySelector('.shared.fill') && !document.fullscreenElement) openPanel(null); });
  window.addEventListener('pagehide', () => { board.stop(); setup.hide(); session.leave(); sound.close(); });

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
    if (!document.hidden && panel === 'chat' && unread) { unread = 0; render(); } // vừa quay lại đúng chỗ đang đọc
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
    const loud = live.read();
    M.level($('mic'), loud);
    stage.levels(loud > 0.32 ? loud : 0); // dưới mức này chỉ là tiếng nền phòng, không vẽ như đang nói
    const w = on ? live.warning() : '';
    const next = w === 'quiet' ? '' : w; // trong phòng, im lặng là chuyện bình thường
    if (next !== micWarning) { micWarning = next; render(); }
  }, 50);

  /* ---------- Thông số: chỉ những gì đo được ---------- */
  let permission = null, turn = 0, pressure = null, drawingCamera = false;
  try { new PressureObserver(list => { pressure = list[list.length - 1].state; }).observe('cpu', { sampleInterval: 2000 }).catch(() => {}); } catch (e) { /* trình duyệt chưa đo được sức máy */ }

  /** Dòng dưới ô chọn chất lượng: nói đúng mức camera đang quay và đang gửi, không nói mức mong muốn. */
  async function drawCamera() {
    const note = $('camState');
    if (!note.offsetParent || drawingCamera) return;
    drawingCamera = true;
    try {
      const own = setup.stream.video && setup.stream.video.getVideoTracks()[0];
      const s = own ? own.getSettings() : null;
      const m = s ? null : await session.measureVideo('camera');
      const down = session.balance.cam ? session.balance.why === 'cpu' ? 'limCpu' : 'limNet' : m && m.limit === 'cpu' ? 'limCpu' : m && m.limit === 'bandwidth' ? 'limNet' : '';
      note.textContent = s ? t('capNow') + ' ' + s.width + '×' + s.height + '.' : !m ? t('capOff')
        : t('capNow') + ' ' + m.captured.split(' · ')[0] + ', ' + t('sendNow') + ' ' + m.size + '. ' + (down ? t(session.sharing ? 'shareFirst' : down + '2') : m.captured.split(' · ')[0] !== m.size ? t('seenSmall') : '');
    } finally { drawingCamera = false; }
  }
  setInterval(async () => {
    if (session.state === 'connected') { session.watchNetwork(); drawClock(); drawSignal(); if (turn++ % 2) await session.keepBalance(); }
    drawCamera();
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
      if (!cam) continue;
      rows.push([key, [t('captured') + ' ' + cam.captured, cam.kbps != null && cam.kbps + ' kbps', cam.limit === 'bandwidth' && t('limNet'), cam.limit === 'cpu' && t('limCpu')].filter(Boolean).join(' · ')]);
      cam.layers.forEach(l => rows.push(['f.layer', l.on ? [l.size, l.fps + ' fps', l.kbps != null && l.kbps + ' kbps', l.encoded + ' ' + t('frames'), l.ms != null && l.ms + ' ms/' + t('frame')].filter(Boolean).join(' · ') : t('layerOff')]));
    }
    const seen = await session.measureScreen();
    if (seen) rows.push(['f.seen', [seen.size, seen.fps + ' fps', seen.rtt != null && t('sRtt') + ' ' + seen.rtt + ' ms', seen.buffer != null && t('sBuffer') + ' ' + seen.buffer + ' ms', t('freezes') + ' ' + seen.freezes].filter(Boolean).join(' · ')]);
    const cameras = await session.measureCameras();
    cameras.forEach(c => rows.push(['f.camIn', c.name + ': ' + [c.size, c.fps + ' fps', c.kbps != null && c.kbps + ' kbps', c.dropped + ' ' + t('dropped'), t('freezes') + ' ' + c.freezes].filter(Boolean).join(' · ')]));
    if (session.room) {
      const b = session.balance;
      rows.push(['f.sys', [cameras.length + (seen ? 1 : 0) + ' ' + t('videosIn'), pressure && t('cpuWord') + ' ' + t('p.' + pressure), t(b.cam || b.screen ? 'balDown' : 'balFull'), b.cam ? 'camera −' + b.cam : '', b.screen ? '720p' : ''].filter(Boolean).join(' · ')]);
      const played = [...session.room.remoteParticipants.values()].flatMap(p => [...p.audioTrackPublications.values()]).filter(x => x.audioTrack);
      rows.push(['f.play', played.length + ' ' + t('voices') + ' · ' + played.reduce((n, x) => n + x.audioTrack.attachedElements.length, 0) + ' ' + t('players') + ' · ' + t(session.room.canPlaybackAudio ? 'playOk' : 'playBlocked')]);
    }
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
    stage.clock(s);
    $('clock').textContent = (s >= 3600 ? Math.floor(s / 3600) + ':' : '') + two(Math.floor(s / 60) % 60) + ':' + two(s % 60);
  }

  /** Chất lượng mạng do LiveKit đo. Chưa có số đo thì nói là chưa rõ. */
  function drawSignal() {
    const q = me() ? String(me().connectionQuality || 'unknown') : 'unknown';
    $('signal').dataset.q = q;
    $('signal').lastElementChild.textContent = t('netWord') + ' ' + t('q.' + q);
    $('signal').title = $('rNet').parentNode.title = t('netWord') + ': ' + t('q.' + q);
    $('rNet').textContent = t('q.' + q); $('rNet').className = q === 'excellent' || q === 'good' ? 'on' : '';
  }
  const hosting = () => { const r = current && lobby.rooms.find(x => x.id === current.id); return r && r.room_role === 'host' && r.join_code ? r : null; };

  /* ---------- Vẽ ---------- */
  function drawChat() {
    const box = $('messages');
    $('chatNone').hidden = messages.length > 0;
    const low = box.scrollHeight - box.scrollTop - box.clientHeight < 60;
    box.replaceChildren(...messages.map((m, i) => {
      const li = document.createElement('li');
      const same = i && messages[i - 1].id === m.id && !m.announce && !messages[i - 1].announce;
      li.className = (m.mine ? 'mine' : '') + (same ? ' same' : '') + (m.announce ? ' notice' : m.toMe ? ' to-me' : '');
      const head = document.createElement('small');
      head.textContent = (m.announce ? t('noticeWord') + ' · ' : '') + (m.mine ? t('you') : m.name) + ' · ' + m.at.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
      const p = document.createElement('p');
      p.textContent = m.text;
      li.append(...(same ? [p] : [head, p]));
      return li;
    }));
    if (low) box.scrollTop = box.scrollHeight;
  }

  function drawRoster(people) {
    const host = board.isHost(me()) && current && current.kind === 'class';
    people.sort((a, b) => (hands.get(a.identity) || Infinity) - (hands.get(b.identity) || Infinity) || 0); // giơ tay trước lên trước
    const act = (key, run) => { const b = Object.assign(document.createElement('button'), { type: 'button', className: 'pill small', textContent: t(key) }); b.dataset.act = key; b.onclick = run; return b; };
    const held = document.activeElement && document.activeElement.closest('#roster [data-act]');
    const back = held && [held.closest('li').dataset.id, held.dataset.act];
    $('roster').replaceChildren(...people.map(p => {
      const li = document.createElement('li');
      const face = Object.assign(document.createElement('span'), { className: 'face' });
      face.append(O.body(p.identity, p.name || p.identity));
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
      li.dataset.id = p.identity;
      const up = hands.has(p.identity);
      const under = [board.isHost(p) && t('hostTag'), up && t('handUp')].filter(Boolean).join(' · ');
      if (under) who.append(Object.assign(document.createElement('small'), { textContent: under, className: up ? 'up' : '' }));
      li.append(face, who, state);
      const acts = document.createElement('div');
      acts.className = 'acts';
      if (up && !p.isLocal && board.isHost(me())) acts.append(act('lowerHand', () => run('hand', () => lower(p.identity))));
      if (host && !p.isLocal && !board.open) { const can = board.writers.has(p.identity); acts.append(act(can ? 'stopWrite' : 'letWrite', () => board.allow(p.identity, !can))); }
      if (acts.children.length) li.append(acts);
      return li;
    }));
    if (back) { const b = $('roster').querySelector(`[data-id="${CSS.escape(back[0])}"] [data-act]`); if (b) b.focus(); }
  }

  /** Có người xin vào lúc chủ phòng đang gọi: hiện ngay trên màn hình, bấm một cái là cho vào. */
  let knock = '';
  function drawKnock(room, waiting) {
    const who = waiting ? (lobby.people.get(room.id) || []).filter(p => p.state === 'pending') : [];
    const next = who.length ? JSON.stringify([who.map(p => p.user_id), lobby.busy, window.HeliLiveText.lang]) : '';
    $('knock').hidden = !who.length;
    if (next === knock) return;
    knock = next;
    if (!who.length) return $('knock').replaceChildren();
    const text = Object.assign(document.createElement('span'), { textContent: (who[0].full_name || '?') + (who.length > 1 ? ' +' + (who.length - 1) : '') + ' ' + t('knocks') });
    const ok = lobby.button('knock' + who[0].user_id, 'approve', () => lobby.act(() => lobby.rpc('live_set_member', { p_room: room.id, p_user: who[0].user_id, p_state: 'active' })), false, 'main');
    $('knock').replaceChildren(text, ok);
  }

  /** Nhãn trên nút là một từ nên không bao giờ bị cắt; tên đầy đủ hiện khi rê chuột và ở nhãn trợ năng. */
  function label(b, key) {
    b.lastElementChild.textContent = t('s.' + key);
    b.dataset.tip = t(key);
    b.setAttribute('aria-label', t(key));
  }
  function toolButton(id, key, on, busy) {
    const b = $(id);
    label(b, key + (on ? 'On' : 'Off'));
    b.setAttribute('aria-pressed', String(on));
    b.setAttribute('aria-busy', String(busy));
    b.disabled = busy || session.state !== 'connected';
  }
  const TITLES = { people: 'peopleTitle', chat: 'chatBtn', settings: 'settings', alerts: 'alerts' };
  let drawnState = '', drawing = false, born = false;

  function render() {
    if (!ready || drawing) return;
    drawing = true;
    try { draw(); } finally { drawing = false; }
  }
  function draw() {
    const inRoom = session.state === 'connected' || session.state === 'reconnecting';
    const p = me();
    if (inRoom && !p) return; // đang rời phòng: vài phần nghìn giây nữa trạng thái đổi và vẽ lại
    stage.mark();
    if (inRoom && setup.shown) { setup.hide(); preparing = false; } // nhả mic, camera thử TRƯỚC khi phòng mở thiết bị của nó
    if (drawnState !== session.state) {
      drawnState = session.state;
      if (session.state === 'connected' && !board.room && current) { board.start(current); quiz.start(current); beginNotices(); }
      if (session.state === 'idle') { board.stop(); quiz.stop(); hands.clear(); announcing = false; endNotices(); gone(); panel = null; if (errorCode && !setup.shown) preparing = false; }
      setup.render(); keepAwake();
    }
    const view = inRoom ? 'call' : preparing ? 'prejoin' : 'home';
    const entered = document.body.dataset.view !== view && view;
    if (entered === 'call' && !$('prejoin').hidden) stage.arrival = M.rect($('lens')); // khung xem thử bay thành ô của mình
    if (entered) { document.body.dataset.view = view; scrollTo(0, 0); }
    ['home', 'prejoin', 'call'].forEach(id => { $(id).hidden = id !== view; });

    document.documentElement.lang = window.HeliLiveText.lang;
    document.title = (document.hidden && inRoom && unread ? '(' + unread + ') ' : knock && document.hidden ? '● ' : '') + (inRoom && current ? current.title + ' · ' : '') + 'Heliora Live';
    document.querySelectorAll('[data-t]').forEach(el => { const text = t(el.dataset.t); if (el.textContent !== text) el.textContent = text; });
    document.querySelectorAll('[data-l]').forEach(el => el.setAttribute('aria-label', t(el.dataset.l)));
    $('lang').textContent = t('lang');
    $('account').textContent = !checked ? t('checking') : account ? name || account : '';
    $('signin').hidden = !checked || Boolean(account) || !client;
    $('broken').hidden = !checked || Boolean(client);
    $('inviteCode').hidden = !invited;
    $('inviteCode').textContent = t('code') + ': ' + invited;
    $('signinNote').textContent = t(invited ? 'invited.d' : 'signinNote');
    if (!account && checked && client && invited) document.querySelector('.lead h1').textContent = t('invited');
    $('inApp').hidden = !trapped || inRoom;
    $('homeActs').hidden = !account;
    $('create').hidden = !lobby.canCreate;
    const code = errorCode || setup.error;
    const detail = errorCode ? errorDetail : setup.detail;
    $('error').hidden = !code;
    $('error').textContent = code ? t('e.' + code) + (detail ? ' (' + detail + ')' : '') : '';
    lobby.draw();

    if (inRoom) {
      $('roomName').textContent = current ? current.title : '';
      $('roomMeta').textContent = current ? [t(current.kind === 'study' ? 'k.study' : 'k.class'), current.topic].filter(Boolean).join(' · ') : '';
      $('call').dataset.state = session.state;
      $('call').dataset.kind = current && current.kind === 'study' ? 'study' : 'class';
      drawSignal();
      $('state').textContent = t(session.state);
      $('state').dataset.state = session.state;
      $('modeNote').textContent = micWarning ? t('w.' + micWarning) : session.mode === 'audio' ? t('mode.audio') : session.weak ? t('n.weak') : '';
      drawClock();
      const own = hosting();
      $('aloneNote').textContent = t(own ? 'aloneHost' : 'aloneGuest');
      $('aloneInvite').hidden = !own;
      if (own && ($('aloneCode').textContent !== own.join_code || $('aloneCopy').dataset.lang !== window.HeliLiveText.lang)) { $('aloneCode').textContent = own.join_code; $('aloneCopy').textContent = t('copy'); $('aloneCopy').dataset.lang = window.HeliLiveText.lang; }
      for (const [id, on] of [['rMic', p.isMicrophoneEnabled], ['rCam', p.isCameraEnabled]]) { $(id).textContent = t(on ? 'isOn' : 'isOff'); $(id).className = on ? 'on' : ''; }
      toolButton('mic', 'mic', Boolean(p.isMicrophoneEnabled), pending.has('mic'));
      toolButton('cam', 'cam', Boolean(p.isCameraEnabled), pending.has('cam'));
      toolButton('screen', 'screen', Boolean(p.isScreenShareEnabled), pending.has('screen'));
      $('screen').hidden = !session.canShareScreen;
      if (sharingNow !== Boolean(p.isScreenShareEnabled)) { sharingNow = !sharingNow; notices.draw(); } // chế độ Trình bày tự bật theo
      toolButton('board', 'board', board.shown, false);
      toolButton('hand', 'hand', hands.has(p.identity), pending.has('hand'));
      hands.forEach((at, id) => { if (id !== p.identity && !session.room.remoteParticipants.has(id)) hands.delete(id); });
      const mayAsk = quiz.canAsk(p);
      $('ask').hidden = $('askSide').hidden = !mayAsk;
      $('ask').disabled = $('askSide').disabled = session.state !== 'connected';
      label($('ask'), 'askBtn');
      quiz.render();
      session.setBoard(board.shown);
      board.render();
      $('flip').disabled = pending.has('cam') || session.state !== 'connected';
      $('flip').hidden = !p.isCameraEnabled || !matchMedia('(pointer: coarse)').matches;
      $('audio').hidden = !session.needsAudioClick;
      for (const [id, key] of [['flip', 'flip'], ['people', 'peopleBtn'], ['chat', 'chatBtn'], ['settings', 'settings'], ['bell', 'alerts'], ['leave', 'leave']]) label($(id), key);
      const mine = current && lobby.rooms.find(r => r.id === current.id);
      const waiting = mine && mine.room_role === 'host' ? mine.waiting : 0;
      drawKnock(mine, waiting);
      $('waiting').hidden = !waiting;
      $('waiting').textContent = waiting || '';
      $('waiting').title = waiting ? waiting + ' ' + t('waitingN') : '';
      $('unread').hidden = !unread;
      $('unread').textContent = unread > 9 ? '9+' : unread || '';
      const teaches = amHost() && current && current.kind === 'class';
      announcing = announcing && teaches;
      $('announce').hidden = !teaches;
      $('announce').setAttribute('aria-pressed', String(announcing));
      $('announce').title = t('announceBtn'); $('announce').setAttribute('aria-label', t('announceBtn'));
      $('chatForm').classList.toggle('announcing', announcing);
      $('chatText').maxLength = announcing ? Notify.TEXT_MAX : 500;
      $('chatText').placeholder = t(announcing ? 'announceHint' : 'chatHint');
      $('chatText').setAttribute('aria-label', t(announcing ? 'announceHint' : 'chatHint'));
      $('closeSide').setAttribute('aria-label', t('close'));
      Object.entries(openers).forEach(([key, b]) => b.setAttribute('aria-expanded', String(panel === key)));
      M.show($('side'), Boolean(panel), { transform: innerWidth <= 620 ? 'translateY(48px)' : 'translateX(36px)' });
      $('call').classList.toggle('with-side', Boolean(panel));
      if (panel) $('sideTitle').textContent = t(TITLES[panel]);
      if (panel) document.querySelectorAll('.pane').forEach(el => { el.hidden = el.dataset.pane !== panel; });
      M.follow($('mark'), panel && panel !== 'settings' && panel !== 'alerts' ? openers[panel] : null);
    } else if ($('side').hidden === false) M.hideNow($('side'));

    const total = stage.render(inRoom ? session.room : null, { mirror: session.facing === 'user', audioOnly: session.mode === 'audio', board: inRoom && board.shown ? board.node : null, hands });
    M.bump($('count'), String(total || ''));
    $('crowd').title = total + ' ' + t('peopleN');
    if (entered === 'call') M.play($('call'), 1100, [ // một lần, ngay khi máy chủ báo đã kết nối; nút bấm được từ đầu
      ['#chart ellipse', 'draw', 0, 0.8], ['#callHead > *', 'drop', 0.05, 0.55], ['.dial .rim', 'draw', 0.1, 0.9], ['.dial .ticks, .dial .hours, .dial .ghost', 'fade', 0.3, 1],
      ['.alone > *', 'rise', 0.25, 0.8], ['#controls', 'rise', 0.2, 0.75]]);
    if (entered === 'home' || !born) M.play($('home'), 1500, [['#sky .far, #sky .near', 'draw', 0, 0.75], ['#sky .sun', 'fade', 0, 0.4], ['#sky .room-dot', 'fade', 0.5, 0.9]]);
    born = true;
    if (inRoom) {
      session.setCrowd(stage.visible, stage.main);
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
  notices.draw();
  readSession().catch(() => null).then(s => { signedIn(s); checked = true; lobby.setSignedIn(Boolean(account)); render(); });
  if (client) client.auth.onAuthStateChange((event, s) => {
    signedIn(s);
    if (!account && session.state !== 'idle') session.leave(); // đăng xuất ở tab khác
    if (checked) lobby.setSignedIn(Boolean(account));
    render();
  });
})();
