// Antigravity OMR - Realtime Proctoring System (Online Exam Room & Proctor Dashboard)
// Supports Dual Channels: WebRTC (PeerJS) for Internet + BroadcastChannel for Local Multi-tab

(function () {
  'use strict';

  // Core Proctor State
  const processedMsgIds = new Set();

  const proctorState = {
    role: null, // 'proctor' | 'candidate'
    eventSource: null,
    role: null, // 'proctor' | 'candidate' | null
    inspectingCandidateId: null,
    roomCode: null,
    hostInfo: {
      name: "",
      subject: "math",
      durationMinutes: 90,
      codeMode: "random", // 'same' | 'random'
      specificCode: "",
      status: "waiting" // 'waiting' | 'in_progress' | 'ended'
    },
    myInfo: {
      id: "user_" + (function () { try { const a = new Uint32Array(2); window.crypto.getRandomValues(a); return a[0].toString(36) + a[1].toString(36); } catch (e) { return Math.random().toString(36).substring(2, 11); } })(),
      name: "",
      className: "",
      sbd: "",
      examCode: ""
    },
    candidates: {}, // id -> candidateObject
    chatMessages: [],
    isChatMuted: false,
    unreadChatCount: 0,
    isChatOpen: false,
    logs: [],
    timer: {
      totalSeconds: 0,
      remainingSeconds: 0,
      intervalId: null
    },
    broadcastChannel: null,
    peer: null,
    peerConnections: {} // peerId -> conn
  };

  // Sound effects helper
  function playAudioTone(freq, type = 'sine', duration = 0.2) {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch (e) {}
  }

  function playAlertSound() {
    playAudioTone(880, 'triangle', 0.25);
    setTimeout(() => playAudioTone(660, 'triangle', 0.35), 200);
  }

  function playStartChime() {
    playAudioTone(523.25, 'sine', 0.2); // C5
    setTimeout(() => playAudioTone(659.25, 'sine', 0.2), 150); // E5
    setTimeout(() => playAudioTone(783.99, 'sine', 0.35), 300); // G5
  }

  // Generate 6-character room code (e.g. PT-8392)
  // Số ngẫu nhiên mật mã (CSPRNG) thay cho Math.random — giữ nguyên định dạng mã phòng AB-2345.
  function secureRandInt(n) {
    try {
      const a = new Uint32Array(1);
      const lim = Math.floor(0x100000000 / n) * n;
      do { window.crypto.getRandomValues(a); } while (a[0] >= lim);
      return a[0] % n;
    } catch (e) { return Math.floor(Math.random() * n); }
  }
  function generateRoomCode() {
    const letters = "ABCDEFGHJKLMNPQRSTUVWXYZ";
    const digits = "23456789";
    const p1 = letters.charAt(secureRandInt(letters.length)) + letters.charAt(secureRandInt(letters.length));
    let p2 = '';
    for (let i = 0; i < 4; i++) p2 += digits.charAt(secureRandInt(digits.length));
    return `${p1}-${p2}`;
  }

  // Format Room Code
  function cleanRoomCode(code) {
    return (code || "").trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
  }

  function formatRoomCode(code) {
    const clean = cleanRoomCode(code);
    if (clean.length > 2 && !clean.includes('-')) {
      return clean.substring(0, 2) + '-' + clean.substring(2);
    }
    return clean;
  }


  // =====================================================================
  // LỚP BẢO MẬT KÊNH GIÁM THỊ (v9)
  //  1) Lọc dữ liệu vào: mọi chuỗi từ mạng được HTML-escape; các trường ID phải đúng định dạng
  //     → chặn XSS ở toàn bộ chỗ hiển thị (danh sách thí sinh, log, chat, thông báo...).
  //  2) Chữ ký số ECDSA P-256 (WebCrypto): mỗi thiết bị tự sinh khóa; tin nhắn kèm khóa công khai + chữ ký.
  //     Bên nhận ghim khóa theo senderId (khóa của Giám thị ưu tiên lấy qua kết nối PeerJS tới omr_host_<mã>).
  //     Sau khi ghim, tin giả mạo (khác khóa/sai chữ ký/không ký) bị loại.
  //  3) Phân quyền loại tin: thí sinh chỉ nhận lệnh PROCTOR_* từ đúng Giám thị đã ghim; Giám thị chỉ nhận
  //     CANDIDATE_* khi payload.id trùng người gửi. Nhãn "GIÁM THỊ" trong chat do bên nhận tự xác định.
  //  Thiết bị không có WebCrypto (http không bảo mật) vẫn chạy như cũ (không ký) để không làm hỏng phòng thi.
  // =====================================================================
  const SAFE_ID_RE = /^[A-Za-z0-9_.:-]{1,80}$/;
  const SAFE_CODE_RE = /^[A-Za-z0-9_-]{0,16}$/;
  const ID_KEY_RE = /^(id|senderId|candidateId|hostId|peerId)$/;
  const CODE_KEY_RE = /^(examCode|specificCode|roomCode)$/;
  const KNOWN_TYPES = new Set([
    'CANDIDATE_JOIN', 'CANDIDATE_PROGRESS', 'CANDIDATE_VIOLATION', 'CANDIDATE_SUBMIT', 'CANDIDATE_SPEED_ANOMALY', 'CANDIDATE_LEAVE', 'CANDIDATE_PING',
    'CHAT_MESSAGE',
    'PROCTOR_JOIN_REJECTED', 'PROCTOR_ROOM_ALIVE', 'PROCTOR_WELCOME', 'PROCTOR_START_EXAM', 'PROCTOR_TIMER_SYNC',
    'PROCTOR_ANNOUNCEMENT', 'PROCTOR_PRIVATE_NOTICE', 'PROCTOR_ADD_TIME', 'PROCTOR_FORCE_SUBMIT', 'PROCTOR_KICK',
    'PROCTOR_CHAT_MUTE', 'PROCTOR_ROOM_UPDATE'
  ]);

  function htmlEscapeStr(s) {
    return String(s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#039;').replace(/`/g, '&#096;');
  }

  // Trả về bản sao đã làm sạch, hoặc throw nếu gặp ID sai định dạng.
  function sanitizeIncoming(v, key, depth) {
    if (depth > 8) return null;
    if (v == null || typeof v === 'number' || typeof v === 'boolean') {
      return (typeof v === 'number' && !isFinite(v)) ? 0 : v;
    }
    if (typeof v === 'string') {
      if (key && ID_KEY_RE.test(key)) {
        if (SAFE_ID_RE.test(v)) return v;
        if (depth <= 1) throw new Error('bad id'); // ID chính của tin sai → bỏ cả tin
        return v.slice(0, 80).replace(/[^A-Za-z0-9_.:-]/g, '_') || '_'; // ID lồng sâu → làm sạch, không bỏ tin
      }
      if (key && CODE_KEY_RE.test(key)) return SAFE_CODE_RE.test(v) ? v : '';
      return htmlEscapeStr(v.length > 12000 ? v.slice(0, 12000) : v);
    }
    if (Array.isArray(v)) return v.slice(0, 600).map(x => sanitizeIncoming(x, '', depth + 1));
    if (typeof v === 'object') {
      const out = {};
      Object.keys(v).slice(0, 400).forEach(k => {
        if (k === '__proto__' || k === 'constructor' || k === 'prototype') return;
        out[k] = sanitizeIncoming(v[k], k, depth + 1);
      });
      return out;
    }
    return null;
  }

  const Sec = { ready: null, keyPair: null, pubB64: '', pins: {}, hostId: '', hostViaPeer: false, sendChain: Promise.resolve(), recvChain: Promise.resolve() };

  function canUseWebCrypto() {
    return Boolean(window.crypto && window.crypto.subtle && window.isSecureContext);
  }
  function bufToB64(buf) {
    const b = new Uint8Array(buf); let s = '';
    for (let i = 0; i < b.length; i++) s += String.fromCharCode(b[i]);
    return btoa(s);
  }
  function b64ToBuf(str) {
    const s = atob(String(str)); const b = new Uint8Array(s.length);
    for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i);
    return b;
  }
  function ensureSigningKeys() {
    if (!canUseWebCrypto()) return Promise.resolve(null);
    if (!Sec.ready) {
      Sec.ready = window.crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign', 'verify'])
        .then(kp => { Sec.keyPair = kp; return window.crypto.subtle.exportKey('raw', kp.publicKey); })
        .then(raw => { Sec.pubB64 = bufToB64(raw); return Sec.pubB64; })
        .catch(e => { console.warn('[Proctor] WebCrypto unavailable, sending unsigned:', e); return null; });
    }
    return Sec.ready;
  }
  // Khóa ký được lưu theo phòng (localStorage) để GIÁM THỊ/THÍ SINH tải lại trang vẫn giữ nguyên danh tính:
  // bên kia đã ghim khóa cũ, nếu đổi khóa thì mọi lệnh sau khi tải lại đều bị loại.
  function pruneOldRoomKeys() {
    try {
      const now = Date.now();
      for (let i = localStorage.length - 1; i >= 0; i--) {
        const k = localStorage.key(i);
        if (!k || !/^omr_(sig|room_me|room_ans|host_room)_/.test(k)) continue;
        let t = 0;
        try { t = (JSON.parse(localStorage.getItem(k) || '{}') || {}).t || 0; } catch (e) {}
        if (!t || now - t > 12 * 3600 * 1000) localStorage.removeItem(k);
      }
    } catch (e) {}
  }
  function useRoomSigningKeys(storeKey) {
    if (!canUseWebCrypto()) { Sec.ready = Promise.resolve(null); return Sec.ready; }
    const alg = { name: 'ECDSA', namedCurve: 'P-256' };
    Sec.keyPair = null; Sec.pubB64 = '';
    Sec.ready = (async () => {
      try {
        const s = JSON.parse(localStorage.getItem(storeKey) || 'null');
        if (s && s.priv && s.pub) {
          const priv = await window.crypto.subtle.importKey('jwk', s.priv, alg, false, ['sign']);
          Sec.keyPair = { privateKey: priv }; Sec.pubB64 = s.pub;
          return s.pub;
        }
      } catch (e) {}
      try {
        const kp = await window.crypto.subtle.generateKey(alg, true, ['sign', 'verify']);
        const pub = bufToB64(await window.crypto.subtle.exportKey('raw', kp.publicKey));
        const priv = await window.crypto.subtle.exportKey('jwk', kp.privateKey);
        try { localStorage.setItem(storeKey, JSON.stringify({ priv, pub, t: Date.now() })); } catch (e) {}
        Sec.keyPair = kp; Sec.pubB64 = pub;
        return pub;
      } catch (e) {
        console.warn('[Proctor] WebCrypto unavailable, sending unsigned:', e);
        return null;
      }
    })();
    return Sec.ready;
  }
  // Chuỗi chuẩn để ký: khóa object được SẮP XẾP, vì máy chủ chuyển tiếp (Supabase lưu JSONB) có thể đổi thứ tự khóa
  // → nếu ký theo thứ tự gốc thì bên nhận thấy "sai chữ ký" và bỏ tin.
  function stableStringify(v) {
    if (v === null || typeof v !== 'object') return JSON.stringify(v === undefined ? null : v);
    if (Array.isArray(v)) return '[' + v.map(x => stableStringify(x === undefined ? null : x)).join(',') + ']';
    return '{' + Object.keys(v).filter(k => v[k] !== undefined).sort().map(k => JSON.stringify(k) + ':' + stableStringify(v[k])).join(',') + '}';
  }
  function canonicalOf(msg) {
    return stableStringify([msg.msgId, msg.type, msg.senderId, msg.roomCode, msg.timestamp, msg.payload === undefined ? null : msg.payload]);
  }
  async function attachSignature(msg) {
    try {
      const pub = await ensureSigningKeys();
      if (!pub || !Sec.keyPair) return msg;
      const sig = await window.crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, Sec.keyPair.privateKey, new TextEncoder().encode(canonicalOf(msg)));
      msg.pub = pub;
      msg.sig = bufToB64(sig);
    } catch (e) {}
    return msg;
  }
  const importedKeys = new Map();
  async function verifySignature(msg) {
    if (!canUseWebCrypto()) return true; // không thể kiểm → chế độ tương thích
    try {
      let key = importedKeys.get(msg.pub);
      if (!key) {
        key = await window.crypto.subtle.importKey('raw', b64ToBuf(msg.pub), { name: 'ECDSA', namedCurve: 'P-256' }, false, ['verify']);
        if (importedKeys.size > 200) importedKeys.clear();
        importedKeys.set(msg.pub, key);
      }
      return await window.crypto.subtle.verify({ name: 'ECDSA', hash: 'SHA-256' }, key, b64ToBuf(msg.sig), new TextEncoder().encode(canonicalOf(msg)));
    } catch (e) { return false; }
  }
  function resetSecurityPins() {
    Sec.pins = {}; Sec.hostId = ''; Sec.hostViaPeer = false;
  }

  // Kiểm tra chữ ký + ghim khóa. via: 'peer-host' khi đến từ kết nối PeerJS tới ID Giám thị.
  async function authenticateIncoming(msg, via) {
    const signed = typeof msg.pub === 'string' && typeof msg.sig === 'string' && msg.pub.length < 200 && msg.sig.length < 200;
    const isHostCmd = typeof msg.type === 'string' && msg.type.indexOf('PROCTOR_') === 0;

    // Thí sinh: xác định Giám thị. Kết nối PeerJS tới omr_host_<mã> là nguồn tin cậy nhất → được ghi đè ghim TOFU.
    if (proctorState.role === 'candidate' && isHostCmd && via === 'peer-host' && !Sec.hostViaPeer) {
      if (signed && !(await verifySignature(msg))) return false;
      if (Sec.hostId && Sec.hostId !== msg.senderId) delete Sec.pins[Sec.hostId];
      Sec.hostId = msg.senderId;
      Sec.hostViaPeer = true;
      if (signed) Sec.pins[msg.senderId] = msg.pub; else delete Sec.pins[msg.senderId];
      return true;
    }

    const pinned = Sec.pins[msg.senderId];
    if (signed) {
      if (pinned && pinned !== msg.pub) return false;
      if (!(await verifySignature(msg))) return false;
      if (!pinned) Sec.pins[msg.senderId] = msg.pub;
    } else if (pinned) {
      return false; // người gửi đã có khóa mà tin không ký → giả mạo
    }

    if (proctorState.role === 'candidate') {
      if (isHostCmd) {
        if (!Sec.hostId) Sec.hostId = msg.senderId; // TOFU
        if (Sec.hostId !== msg.senderId) return false;
      }
    } else if (proctorState.role === 'proctor') {
      if (isHostCmd) return false; // ai đó giả làm Giám thị
      if (msg.type.indexOf('CANDIDATE_') === 0) {
        const pid = msg.payload && msg.payload.id;
        if (pid && pid !== msg.senderId) return false; // mạo danh thí sinh khác
      }
    }
    return true;
  }

  // Dual-channel broadcast (BroadcastChannel + PeerJS)
  function broadcastMessage(type, payload = {}) {
    const message = {
      msgId: Date.now() + '_' + Math.random().toString(36).substr(2, 7),
      type,
      payload,
      senderId: proctorState.myInfo.id,
      roomCode: cleanRoomCode(proctorState.roomCode),
      rawRoomCode: proctorState.roomCode,
      timestamp: Date.now()
    };
    // Ký số rồi gửi; giữ đúng thứ tự gửi bằng hàng đợi promise.
    Sec.sendChain = Sec.sendChain
      .then(() => attachSignature(message))
      .then(() => dispatchSignedMessage(message))
      .catch(e => console.warn('[Proctor] send error:', e));
  }

  // Tin quan trọng: luôn gửi thêm qua ntfy để dự phòng (ít, nhỏ). Tin thường chỉ đi ntfy khi Supabase chưa sẵn sàng.
  const CRITICAL_TYPES = new Set(['PROCTOR_START_EXAM', 'PROCTOR_FORCE_SUBMIT', 'PROCTOR_WELCOME', 'PROCTOR_JOIN_REJECTED', 'PROCTOR_KICK', 'PROCTOR_ADD_TIME', 'CANDIDATE_SUBMIT', 'CANDIDATE_JOIN']);
  let lastNtfyAlive = 0;
  function dispatchSignedMessage(message) {
    // 0a. Supabase Realtime (kênh chính qua Internet: chịu được cả lớp chung một Wi-Fi, tin tới 256 KB)
    const supaSent = publishToSupaRelay(message);

    // 0b. ntfy.sh (dự phòng). Máy chủ công cộng này giới hạn theo IP và cắt tin > 4 KB,
    //     nên chỉ gửi khi cần để cả lớp dùng chung Wi-Fi không bị chặn (HTTP 429).
    let useNtfy = !supaSent || CRITICAL_TYPES.has(message.type) || proctorState.ntfyFallback;
    if (useNtfy && message.type === 'PROCTOR_ROOM_ALIVE' && supaSent) useNtfy = false;
    if (!supaSent && message.type === 'PROCTOR_ROOM_ALIVE') {
      if (Date.now() - lastNtfyAlive < 9000) useNtfy = false; else lastNtfyAlive = Date.now();
    }
    if (useNtfy) publishToCloudRelay(proctorState.roomCode, message);

    // 1. Send via BroadcastChannel (local tabs on same machine)
    if (proctorState.broadcastChannel) {
      try {
        proctorState.broadcastChannel.postMessage(message);
      } catch (e) {
        console.warn("BroadcastChannel postMessage error:", e);
      }
    }

    // 2. Send via PeerJS connections (if open)
    if (proctorState.role === 'proctor') {
      Object.values(proctorState.peerConnections).forEach(conn => {
        if (conn && conn.open) {
          try { conn.send(message); } catch (e) {}
        }
      });
    } else if (proctorState.role === 'candidate') {
      const hostConn = proctorState.peerConnections['host'];
      if (hostConn && hostConn.open) {
        try { hostConn.send(message); } catch (e) {}
      }
    }
  }

  // Handle incoming messages
  function handleIncomingMessage(msg, via) {
    Sec.recvChain = Sec.recvChain
      .then(() => processIncomingMessage(msg, via))
      .catch(e => console.warn('[Proctor] receive error:', e));
  }

  async function processIncomingMessage(msg, via) {
    if (!msg || typeof msg !== 'object' || !KNOWN_TYPES.has(msg.type)) return;
    if (typeof msg.senderId !== 'string' || !SAFE_ID_RE.test(msg.senderId)) return;
    if (msg.msgId != null && (typeof msg.msgId !== 'string' || msg.msgId.length > 80)) return;

    if (msg.msgId && processedMsgIds.has(msg.msgId)) return;
    if (cleanRoomCode(msg.roomCode) !== cleanRoomCode(proctorState.roomCode)) return;
    if (msg.senderId === proctorState.myInfo.id) return; // ignore own echo

    if (!(await authenticateIncoming(msg, via))) {
      console.warn('[Proctor] Bỏ qua tin không xác thực:', msg.type, msg.senderId);
      return;
    }

    // Chỉ đánh dấu "đã xử lý" sau khi xác thực (tránh bị chiếm msgId bằng bản giả).
    if (msg.msgId) {
      processedMsgIds.add(msg.msgId);
      if (processedMsgIds.size > 300) {
        const first = processedMsgIds.values().next().value;
        processedMsgIds.delete(first);
      }
    }

    const type = msg.type;
    let payload;
    try {
      payload = sanitizeIncoming(msg.payload || {}, '', 0) || {};
    } catch (e) {
      console.warn('[Proctor] Bỏ qua tin có ID sai định dạng:', type);
      return;
    }
    if (type === 'CHAT_MESSAGE') {
      payload.senderId = msg.senderId;
      payload.senderRole = (proctorState.role === 'candidate' && msg.senderId === Sec.hostId) ? 'proctor' : 'candidate';
    }

    if (proctorState.role === 'proctor') {
      handleMessageForProctor(type, payload, msg.senderId);
    } else if (proctorState.role === 'candidate') {
      handleMessageForCandidate(type, payload, msg.senderId);
    }
  }

  // -------------------------------------------------------------
  // PROCTOR (HOST) LOGIC
  // -------------------------------------------------------------
  function handleMessageForProctor(type, payload, senderId) {
    const seen = payload && payload.id && proctorState.candidates[payload.id];
    if (seen) {
      seen.lastSeen = Date.now();
      if (seen.offline) { seen.offline = false; updateProctorUI(); }
    }
    switch (type) {
      case 'CANDIDATE_PING': {
        if (seen) {
          seen.visible = payload.vis !== 'hidden';
          if (seen.status === 'disconnected' && proctorState.hostInfo.status === 'in_progress') seen.status = 'taking';
          scheduleProctorRender();
        }
        break;
      }
      case 'CANDIDATE_JOIN': {
        const { id, name, className, sbd } = payload;
        if (proctorState.rejectedIds && proctorState.rejectedIds[id]) {
          broadcastMessage('PROCTOR_JOIN_REJECTED', { candidateId: id, reason: 'Giám thị không cho vào phòng thi.' });
          return;
        }

        // 1. Check if candidate was already registered by ID or SBD
        let existing = proctorState.candidates[id];
        // Ghép lại theo SBD chỉ khi CHƯA bắt đầu (đang thi thì máy mới phải được giám thị duyệt → chống mạo danh)
        if (!existing && sbd && proctorState.hostInfo.status === 'waiting') {
          existing = Object.values(proctorState.candidates).find(c => c.sbd === sbd && (!name || c.name === name));
          if (existing) {
            // Candidate reconnected with new session ID: update mapping
            delete proctorState.candidates[existing.id];
            existing.id = id;
            proctorState.candidates[id] = existing;
          }
        }

        if (existing && (existing.status === 'submitted' || existing.status === 'disqualified')) {
          broadcastMessage('PROCTOR_JOIN_REJECTED', {
            candidateId: id,
            reason: 'Bạn đã nộp bài hoặc bị thu bài trong phòng thi này. Quy chế không cho phép thi lại!'
          });
          addLog(`<span class="text-rose-600 font-black">⛔ [CHẶN THI LẠI]</span> Thí sinh <b>${name}</b> (SBD: ${sbd}) cố gắng nhập lại mã phòng sau khi đã hoàn thành bài thi!`);
          return;
        }

        // 2. STRICT ROOM LOCK: When exam is IN PROGRESS or ENDED or LOCKED, NO ONE NEW CAN ENTER!
        if (proctorState.hostInfo.status === 'in_progress' || proctorState.hostInfo.status === 'ended' || proctorState.isLocked) {
          if (existing && (existing.status === 'taking' || existing.status === 'waiting' || existing.status === 'disconnected')) {
            // Đã có tên trong phòng (tải lại trang, mất mạng, đổi Wi-Fi/4G): cho vào lại và tiếp tục bài
            if (existing.status !== 'taking' || (Date.now() - (existing.lastJoinLog || 0) > 60000)) {
              addLog(`Thí sinh <b>${name}</b> đã kết nối lại phòng thi.`);
              existing.lastJoinLog = Date.now();
            }
            if (proctorState.hostInfo.status === 'in_progress') existing.status = 'taking';
          } else if (findSameNameCandidate(name, className, id)) {
            // Cùng tên với một thí sinh đang thi nhưng khác máy (hỏng máy, hết pin, đổi điện thoại):
            // không tự cho vào (tránh mạo danh) mà chờ giám thị bấm "Cho vào lại".
            const target = findSameNameCandidate(name, className, id);
            if (!proctorState.pendingRejoin) proctorState.pendingRejoin = {};
            if (!proctorState.pendingRejoin[id]) {
              proctorState.pendingRejoin[id] = { id, name, className, sbd, targetId: target.id, at: Date.now() };
              addLog(`<span class="text-amber-500 font-black">🔁 [XIN VÀO LẠI TỪ MÁY KHÁC]</span> <b>${name}</b> (${className || ''}) đang thi bằng máy khác. <button type="button" class="pl-approve" onclick="window.Proctor.approveRejoin('${id}')">Cho vào lại, làm tiếp bài cũ</button>`, 'alert');
              playAlertSound();
            }
            return;
          } else if (proctorState.hostInfo.status === 'ended') {
            broadcastMessage('PROCTOR_JOIN_REJECTED', { candidateId: id, reason: 'Phòng thi đã kết thúc.' });
            return;
          } else {
            // Người mới khi phòng đã khóa / đang thi: KHÔNG tự cho vào, chờ giám thị quyết định
            if (!proctorState.pendingAdmit) proctorState.pendingAdmit = {};
            const known = proctorState.pendingAdmit[id];
            if (!known) {
              if (Object.keys(proctorState.pendingAdmit).length >= 40) return; // chống spam
              proctorState.pendingAdmit[id] = { id, name: name || 'Thí sinh', className: className || '', sbd: sbd || '', at: Date.now() };
              addLog(`<span class="text-amber-500 font-black">🕒 [XIN VÀO THI MUỘN]</span> <b>${name}</b> (${className || ''}) xin vào phòng. <button type="button" class="pl-approve" onclick="window.Proctor.approveLateJoin('${id}')">Cho vào thi</button> <button type="button" class="pl-approve pl-deny" onclick="window.Proctor.rejectLateJoin('${id}')">Từ chối</button>`, 'alert');
              playAlertSound();
              updatePendingBar();
            }
            const pk = proctorState.pendingAdmit[id];
            if (!pk.lastReply || Date.now() - pk.lastReply > 4000) {
              pk.lastReply = Date.now();
              broadcastMessage('PROCTOR_WELCOME', {
                candidateId: id,
                hostName: proctorState.hostInfo.name,
                subject: proctorState.hostInfo.subject,
                durationMinutes: proctorState.hostInfo.durationMinutes,
                status: 'pending_approval',
                candidatesList: []
              });
            }
            return;
          }
        }

        // Mã đề do GIÁM THỊ quyết định; mã thí sinh tự gửi chỉ dùng khi phát ngẫu nhiên và đúng môn của phòng
        let assignedCode = '';
        if (payload.examCode && proctorState.hostInfo.codeMode !== 'same' && !(existing && existing.examCode) && examMatchesRoomSubject(payload.examCode)) {
          assignedCode = payload.examCode;
        }
        if (!assignedCode) {
          if (existing && existing.examCode) {
            assignedCode = existing.examCode;
          } else if (proctorState.hostInfo.codeMode === 'same' && proctorState.hostInfo.specificCode) {
            assignedCode = proctorState.hostInfo.specificCode;
          } else {
            assignedCode = pickRandomExamCode(proctorState.hostInfo.subject);
          }
        }

        const isNew = !proctorState.candidates[id];

        if (isNew) {
          proctorState.candidates[id] = {
            id,
            name: name || "Thí sinh",
            className: className || "10A",
            sbd: sbd || "100000",
            examCode: assignedCode,
            status: proctorState.hostInfo.status === 'in_progress' ? 'taking' : 'waiting',
            progress: { answered: 0, total: proctorState.hostInfo.subject === 'english' ? 40 : (proctorState.hostInfo.subject === 'physics' ? 25 : (proctorState.hostInfo.subject === 'chemistry' ? 55 : (proctorState.hostInfo.subject === 'biology' ? 50 : (proctorState.hostInfo.subject === 'literature' ? 2 : 22)))), pct: 0 },
            tabViolations: 0,
            violationLogs: [],
            score: null,
            details: null,
            joinedAt: new Date().toLocaleTimeString('vi-VN'),
            lastSeen: Date.now()
          };
          addLog(`Thí sinh <b>${name}</b> (${className}) đã vào phòng thi. Mã đề: <b>${assignedCode}</b>`);
          updateProctorUI();
        } else {
          // Existing candidate: update presence
          proctorState.candidates[id].lastSeen = Date.now();
          if (!proctorState.candidates[id].examCode) proctorState.candidates[id].examCode = assignedCode;
        }

        // Send state back to the candidate (welcoming and syncing)
        // Trả lời JOIN có giới hạn: thí sinh gửi JOIN 2,5 s/lần khi chờ, không cần trả lời lần nào cũng gửi cả danh sách
        const candRec = proctorState.candidates[id];
        const now = Date.now();
        if (candRec && candRec.lastWelcome && now - candRec.lastWelcome < 2000) break;
        if (candRec) candRec.lastWelcome = now;
        broadcastMessage('PROCTOR_WELCOME', {
          candidateId: id,
          hostName: proctorState.hostInfo.name,
          subject: proctorState.hostInfo.subject,
          durationMinutes: proctorState.hostInfo.durationMinutes,
          examCode: assignedCode,
          status: proctorState.hostInfo.status,
          remainingSeconds: proctorState.hostInfo.status === 'in_progress' ? proctorState.timer.remainingSeconds : null,
          integrity: proctorState.hostInfo.integrity || 'record',
          // Vào lại giữa giờ: gửi kèm bài làm mới nhất giám thị đang giữ (phòng khi máy thí sinh mất dữ liệu)
          resumeAnswers: (proctorState.hostInfo.status === 'in_progress' && candRec && candRec.answersSummary) ? candRec.answersSummary : null,
          candidatesList: getCandidateListSummary().slice(0, 60)
        });
        break;
      }

      case 'CANDIDATE_PROGRESS': {
        const { id, answered, total, pct, answersSummary } = payload;
        // Máy chưa có trong danh sách mà gửi bài làm → không tự nhận, đưa vào danh sách chờ giám thị duyệt
        if (!proctorState.candidates[id]) {
          if (payload.name && proctorState.hostInfo.status !== 'ended') {
            handleMessageForProctor('CANDIDATE_JOIN', { id, name: payload.name, className: payload.className, sbd: payload.sbd }, senderId);
          }
          break;
        }
        // Đang làm bài khi giám thị CHƯA phát hiệu lệnh → tự mở đề trái phép
        if (proctorState.hostInfo.status === 'waiting' && answered > 0 && !proctorState.candidates[id].earlyFlag) {
          proctorState.candidates[id].earlyFlag = true;
          handleMessageForProctor('CANDIDATE_VIOLATION', { id, type: 'early_open', count: proctorState.candidates[id].tabViolations || 0, timestamp: new Date().toLocaleTimeString('vi-VN') }, senderId);
        }
        if (proctorState.candidates[id]) {
          if (payload.examCode && proctorState.candidates[id].examCode !== payload.examCode) proctorState.candidates[id].examCode = payload.examCode;
          if (answersSummary) recordAnswerActivity(proctorState.candidates[id], answersSummary);
          proctorState.candidates[id].progress = { answered, total, pct };
          if (answersSummary) {
            proctorState.candidates[id].answersSummary = answersSummary;
          }
          if (proctorState.candidates[id].status !== 'submitted' && proctorState.candidates[id].status !== 'disqualified' && proctorState.hostInfo.status === 'in_progress') {
            proctorState.candidates[id].status = 'taking';
          }
          if (payload.vis) proctorState.candidates[id].visible = payload.vis !== 'hidden';
          scheduleProctorRender();
        }
        break;
      }

      case 'CANDIDATE_VIOLATION': {
        const { id, type: vType, count, timestamp } = payload;
        const cand = proctorState.candidates[id];
        // Ignore violations if candidate has already submitted their exam!
        if (cand && cand.status !== 'submitted' && cand.status !== 'disqualified') {
          if (typeof count === 'number') cand.tabViolations = Math.max(cand.tabViolations || 0, count);
          let vDesc = 'Rời cửa sổ';
          let vIcon = '⚠️';
          if (vType === 'mobile_app_switch') {
            vDesc = '📱 Rời ứng dụng / Đổi app (Zalo/Google...)';
            vIcon = '📱';
          } else if (vType === 'mobile_split_screen') {
            vDesc = '🪟 Chia đôi màn hình / Cửa sổ nổi';
            vIcon = '🪟';
          } else if (vType === 'mobile_multitouch_screenshot') {
            vDesc = '📸 Chạm 3 ngón tay chụp màn hình';
            vIcon = '📸';
          } else if (vType === 'mobile_back_swipe') {
            vDesc = '🔙 Vuốt cạnh màn hình thoát app';
            vIcon = '🔙';
          } else if (vType === 'fullscreen_exit') {
            vDesc = 'Thoát Toàn màn hình F11';
          } else if (vType === 'tab_switch') {
            vDesc = 'Chuyển tab làm bài';
          } else if (vType === 'window_blur') {
            vDesc = 'Mất tiêu điểm cửa sổ';
          } else if (vType === 'mouse_leave') {
            vDesc = 'Rê chuột ra ngoài màn hình';
          } else if (vType === 'away') {
            vDesc = payload.how === 'split' ? '🪟 Thu nhỏ bài thi (chia đôi màn hình / cửa sổ nổi)'
              : (payload.how === 'blur' ? '🖱️ Bấm sang cửa sổ khác ngoài bài thi' : '🚪 Rời màn hình bài thi (chuyển app/tab, tắt màn hình)');
            vIcon = '🚪';
          } else if (vType === 'paste') {
            vDesc = '📋 Cố dán nội dung vào bài';
            vIcon = '📋';
          } else if (vType === 'blocked_key') {
            vDesc = '⌨️ Bấm phím bị cấm (in, lưu, mở công cụ, chụp màn hình)';
            vIcon = '⌨️';
          } else if (vType === 'duplicate_tab') {
            vDesc = '🗂️ Mở bài thi ở 2 tab cùng lúc';
            vIcon = '🗂️';
          } else if (vType === 'early_open') {
            vDesc = '🚫 Mở đề khi giám thị chưa phát hiệu lệnh';
            vIcon = '🚫';
          } else if (vType === 'left_exam') {
            vDesc = '↩️ Thoát khỏi màn hình làm bài về trang chủ';
            vIcon = '↩️';
          } else if (vType === 'auto_collected') {
            vDesc = '📥 Hệ thống tự thu bài do rời màn hình quá số lần giám thị cho phép';
            vIcon = '📥';
          }
          const durTxt = (typeof payload.dur === 'number' && payload.dur > 0) ? ` · ${payload.dur >= 60 ? Math.floor(payload.dur / 60) + ' phút ' : ''}${payload.dur % 60} giây` : '';
          if (durTxt) vDesc += durTxt;
          if (typeof payload.dur === 'number' && payload.dur > 0) cand.awaySeconds = (cand.awaySeconds || 0) + payload.dur;
          else if (vType === 'disqualified') {
            vDesc = 'BỊ ĐÌNH CHỈ THI (Vi phạm quá 3 lần)';
            cand.status = 'disqualified';
          } else if (vType === 'disqualified_timeout') {
            vDesc = 'THU BÀI TỰ ĐỘNG (Thoát F11 quá 10s)';
            cand.status = 'disqualified';
          }
          cand.violationLogs.push({ type: vType, desc: vDesc, timestamp: timestamp || new Date().toLocaleTimeString('vi-VN') });
          addLog(`<span class="text-rose-500 font-black">${vIcon} [CẢNH BÁO GIAN LẬN]</span> Thí sinh <b>${cand.name}</b> (${cand.className}): ${vDesc} (Lần ${count})!`, 'violation');
          playAlertSound();
          updateProctorUI();
          if (proctorState.inspectingCandidateId === id) {
            renderCandidateDetailModalContent(cand);
          }
        }
        break;
      }

      case 'CANDIDATE_SUBMIT': {
        const { id, results, timeUsedSeconds, name, className, sbd, examCode } = payload;
        let cand = proctorState.candidates[id];
        if (!cand) {
          // Bài nộp từ máy KHÔNG có trong danh sách phòng (chưa được duyệt): không đưa vào bảng điểm
          addLog(`<span class="text-rose-500 font-black">⚠️ [BÀI NỘP LẠ]</span> Máy chưa được nhận vào phòng (<b>${name || 'không tên'}</b>) gửi bài nộp. Không tính vào bảng điểm.`, 'violation');
          return;
        }
        if (!cand) {
          cand = {
            id,
            name: name || "Thí sinh",
            className: className || "10A",
            sbd: sbd || "100000",
            examCode: examCode || "1001",
            status: 'submitted',
            progress: { answered: 0, total: 25, pct: 100 },
            tabViolations: 0,
            violationLogs: []
          };
          proctorState.candidates[id] = cand;
        }

        // Chấm lại trên máy giám thị bằng đáp án cuối cùng (không tin hoàn toàn điểm máy thí sinh gửi)
        if (payload.answers && typeof payload.answers === 'object') {
          recordAnswerActivity(cand, payload.answers);
          cand.answersSummary = payload.answers;
        }
        try {
          const exR = findExamByCode(cand.examCode);
          if (exR && !String(exR.code).startsWith('40') && cand.answersSummary && !results.forcedBy && typeof results.totalScore === 'number') {
            const lv = liveScore(exR, cand.answersSummary);
            if (lv && Math.abs(lv.total - results.totalScore) > 0.011) {
              addLog(`<span class="text-rose-500 font-black">🧮 [ĐIỂM KHÔNG KHỚP]</span> <b>${cand.name}</b>: máy thí sinh báo <b>${results.totalScore}</b> nhưng chấm lại theo bài tô được <b>${lv.total}</b>. Bảng điểm dùng điểm chấm lại.`, 'violation');
              cand.reportedScore = results.totalScore;
              results.totalScore = lv.total;
            }
          }
        } catch (e) {}
        const isForced = !!(results.forcedBy || cand.status === 'disqualified');
        if (isForced) {
          cand.status = 'disqualified';
          cand.forcedBy = results.forcedBy || 'violation';
          cand.score = 0; // Frozen at 0 on confiscation
          cand.results = results;
          cand.timeUsedSeconds = timeUsedSeconds;
          cand.submittedAt = new Date().toLocaleTimeString('vi-VN');

          const reasonText = (results.forcedBy === 'timeout_10s') ? 'Thoát Toàn màn hình F11 quá 10 giây' : 'Vi phạm thoát F11 quá 3 lần';
          addLog(`<span class="text-rose-600 font-black">⛔ [TỊCH THU BÀI THI]</span> Thí sinh <b>${cand.name}</b> (${cand.className}): Đã bị HỆ THỐNG THU BÀI BẮT BUỘC do ${reasonText}! Điểm: <b class="text-rose-700">0.00đ</b>`, 'violation');

          // POPUP RED PROCTOR EMERGENCY ALERT MODAL!
          showProctorEmergencyModal(
            'PHÁT HIỆN THÍ SINH BỊ TỊCH THU BÀI!',
            `Thí sinh <b>${cand.name}</b> (Lớp: ${cand.className}, SBD: ${cand.sbd}, Mã đề: ${cand.examCode}) vừa bị hệ thống <b>TỰ ĐỘNG THU HỒI BÀI THI</b> do <b>${reasonText}</b>.<br><br>Kết quả thi đã bị hủy và đánh dấu vi phạm kỷ luật trên bảng giám thị.`
          );
          playAlertSound();
          updateProctorUI();
        } else {
          cand.status = 'submitted';
          cand.score = results.totalScore;
          cand.results = results;
          cand.timeUsedSeconds = timeUsedSeconds;
          cand.submittedAt = new Date().toLocaleTimeString('vi-VN');
          addLog(`<span class="text-emerald-600 font-bold">✅ [NỘP BÀI]</span> Thí sinh <b>${cand.name}</b> đã nộp bài! Điểm: <b class="text-emerald-700">${cand.score.toFixed(2)}/10.0</b>`, 'submit');
          if (proctorState.hostInfo.classId && window.TeacherStudio && typeof window.TeacherStudio.recordProctorResult === 'function') {
            window.TeacherStudio.recordProctorResult(proctorState.hostInfo.classId, {
              studentName: cand.name,
              className: cand.className,
              sbd: cand.sbd,
              examCode: cand.examCode || proctorState.hostInfo.specificCode || 'Ngẫu nhiên',
              subject: proctorState.hostInfo.subject,
              score: cand.score,
              roomCode: proctorState.roomCode
            });
          }
          playStartChime();
          updateProctorUI();
        }
        break;
      }

      case 'CHAT_MESSAGE': {
        appendChatMessage(payload, false);
        break;
      }

      case 'CANDIDATE_SPEED_ANOMALY': {
        const { id, name, className, sbd, qid, answer, elapsedSecs, deltaSecs, timestamp } = payload;
        const cand = proctorState.candidates[id];
        if (cand) {
          if (!cand.speedAnomalies) cand.speedAnomalies = [];
          if (!cand.speedAnomalies.find(a => a.qid === qid)) {
            cand.speedAnomalies.push({
              qid,
              answer,
              elapsedSecs,
              deltaSecs,
              timestamp: timestamp || new Date().toLocaleTimeString('vi-VN')
            });
            addLog(`<span class="text-amber-400 font-extrabold">⚡ [NGHI VẤN SIÊU TỐC]</span> Thí sinh <b>${cand.name}</b> (${cand.className}, SBD: ${cand.sbd}): Điền <b>ĐÚNG</b> câu ${qid} Phần III chỉ trong <b>${elapsedSecs}s</b>! Nghi ngờ có phao hoặc đáp án sẵn!`, 'violation');
            playAlertSound();
            updateProctorUI();
            if (proctorState.inspectingCandidateId === id) {
              renderCandidateDetailModalContent(cand);
            }
          }
        }
        break;
      }

      case 'CANDIDATE_LEAVE': {
        const { id, name } = payload;
        if (proctorState.candidates[id]) {
          proctorState.candidates[id].status = 'disconnected';
          addLog(`Thí sinh <b>${name || proctorState.candidates[id].name}</b> đã ngắt kết nối.`);
          updateProctorUI();
        }
        break;
      }
    }
  }

  function getCandidateListSummary() {
    return Object.values(proctorState.candidates).map(c => ({
      id: c.id,
      name: c.name,
      className: c.className,
      sbd: c.sbd,
      status: c.status
    }));
  }

  function examMatchesRoomSubject(code) {
    const c = String(code || '');
    const ex = findExamByCode(c);
    if (!ex || ex.adminOnly) return false;
    const pre = { math: '10', physics: '20', english: '30', literature: '40', chemistry: '50', biology: '60' }[proctorState.hostInfo.subject];
    return !pre || c.startsWith(pre);
  }
  function updatePendingBar() {
    const bar = document.getElementById('proctorPendingBar');
    if (!bar) return;
    const list = Object.values(proctorState.pendingAdmit || {});
    bar.hidden = !list.length;
    bar.innerHTML = list.length ? `<b>${list.length} thí sinh xin vào thi muộn:</b> ` + list.map(p => `<span class="pl-pend">${p.name} <small>${p.className || ''}</small> <button type="button" class="pl-approve" onclick="window.Proctor.approveLateJoin('${p.id}')">Cho vào</button><button type="button" class="pl-approve pl-deny" onclick="window.Proctor.rejectLateJoin('${p.id}')">Từ chối</button></span>`).join('') : '';
  }
  function setWaitingApprovalUI(pending) {
    let box = document.getElementById('plWaitApproval');
    const host = document.getElementById('waitingRoomCodeDisplay');
    if (!box && pending && host) {
      box = document.createElement('div');
      box.id = 'plWaitApproval';
      box.className = 'pl-waitbox';
      box.setAttribute('role', 'status');
      box.innerHTML = '<b>Phòng đang thi: đang chờ giám thị cho bạn vào.</b><span>Giám thị sẽ quyết định cho bạn vào thi muộn. Giữ nguyên màn hình này. <small>Waiting for the proctor to admit you.</small></span>';
      const anchor = host.closest('div');
      if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(box, anchor.nextSibling);
    }
    if (box) box.hidden = !pending;
  }

  // =====================================================================
  // GIÁM SÁT TRUNG THỰC (thí sinh, chỉ khi đang làm bài trong phòng)
  // Ghi nhận khách quan: thời điểm + thời lượng rời bài, gửi giám thị. Không còi hú, không tự chấm 0.
  // Mức do giám thị chọn khi tạo phòng: off | record (ghi nhận, giám thị quyết định) | strict3/strict5 (tự thu bài).
  // =====================================================================
  const Guard = { on: false, away: 0, awayAt: 0, blurTimer: null, splitAt: 0, tabCh: null, wmTimer: null, handlers: [] };
  function integrityLevel() { return (proctorState.hostInfo && proctorState.hostInfo.integrity) || 'record'; }
  function reportIntegrity(type, extra) {
    if (proctorState.role !== 'candidate' || proctorState.myInfo.status !== 'taking') return;
    broadcastMessage('CANDIDATE_VIOLATION', Object.assign({
      id: proctorState.myInfo.id, type, count: Guard.away,
      timestamp: new Date().toLocaleTimeString('vi-VN')
    }, extra || {}));
  }
  function guardNotice(title, text) {
    let el = document.getElementById('plGuardNotice');
    if (!el) {
      el = document.createElement('div');
      el.id = 'plGuardNotice';
      el.className = 'pl-guard';
      el.setAttribute('role', 'alertdialog');
      el.setAttribute('aria-modal', 'true');
      el.innerHTML = '<div class="pl-guard-card"><b data-t></b><p data-x></p><button type="button" data-ok>Tôi hiểu, làm bài tiếp</button></div>';
      document.body.appendChild(el);
      el.querySelector('[data-ok]').addEventListener('click', () => { el.hidden = true; });
    }
    el.querySelector('[data-t]').textContent = title;
    el.querySelector('[data-x]').textContent = text;
    el.hidden = false;
    try { el.querySelector('[data-ok]').focus(); } catch (e) {}
  }
  function guardMax() { const l = integrityLevel(); return l === 'strict3' ? 3 : (l === 'strict5' ? 5 : 0); }
  function onAwayEnded(dur, how) {
    Guard.away++;
    reportIntegrity('away', { dur, how });
    const max = guardMax();
    if (max && Guard.away > max) {
      reportIntegrity('auto_collected', { dur: 0 });
      guardNotice('Bài thi đã được thu', `Bạn đã rời màn hình bài thi ${Guard.away} lần (giám thị cho phép tối đa ${max}). Hệ thống thu bài với các câu bạn đã tô.`);
      try { if (window.OMR_APP && typeof window.OMR_APP.forceSubmitExam === 'function') window.OMR_APP.forceSubmitExam(); } catch (e) {}
      return;
    }
    guardNotice('Bạn vừa rời màn hình bài thi',
      `Lần ${Guard.away}${max ? '/' + max : ''}, ${dur} giây. Giám thị đã được báo thời điểm và thời lượng.` + (max ? ` Quá ${max} lần hệ thống sẽ tự thu bài.` : ' Giám thị sẽ xem xét.'));
  }
  function guardOn(target, ev, fn, opt) { target.addEventListener(ev, fn, opt); Guard.handlers.push([target, ev, fn, opt]); }
  function renderGuardWatermark() {
    let wm = document.getElementById('plWatermark');
    if (!wm) {
      wm = document.createElement('div');
      wm.id = 'plWatermark';
      wm.className = 'pl-wm';
      wm.setAttribute('aria-hidden', 'true');
      document.body.appendChild(wm);
    }
    const me = proctorState.myInfo;
    const stamp = `${me.name} · ${me.className} · SBD ${me.sbd} · ${formatRoomCode(proctorState.roomCode)} · ${new Date().toLocaleTimeString('vi-VN')}`;
    wm.textContent = '';
    for (let i = 0; i < 24; i++) { const sp = document.createElement('span'); sp.textContent = stamp; wm.appendChild(sp); }
  }
  function startIntegrityGuard() {
    if (Guard.on || integrityLevel() === 'off') return;
    if (window.OMR_ANTICHEAT_ENABLED) return; // hệ thống chống gian lận toàn trang của quản trị đang bật → không đếm trùng
    Guard.on = true; Guard.away = 0; Guard.awayAt = 0;
    document.body.classList.add('pl-guarded');
    const inExam = () => Guard.on && proctorState.myInfo.status === 'taking' && !(window.OMR_APP && window.OMR_APP.state && window.OMR_APP.state.isSubmitted);
    const leave = (how) => { if (inExam() && !Guard.awayAt) { Guard.awayAt = Date.now(); Guard.how = how; } };
    const back = () => {
      if (!Guard.awayAt) return;
      const dur = Math.max(1, Math.round((Date.now() - Guard.awayAt) / 1000));
      const how = Guard.how; Guard.awayAt = 0;
      if (inExam()) onAwayEnded(dur, how);
    };
    // Rời trang: chuyển tab/app, tắt màn hình, cuộc gọi đến
    guardOn(document, 'visibilitychange', () => { if (document.hidden) leave('hidden'); else back(); });
    // Máy tính: bấm sang cửa sổ khác > 2 giây (không tính máy tính Casio trong trang)
    const touch = ('ontouchstart' in window) || navigator.maxTouchPoints > 0;
    if (!touch) {
      guardOn(window, 'blur', () => {
        clearTimeout(Guard.blurTimer);
        Guard.blurTimer = setTimeout(() => {
          if (document.hasFocus() || document.hidden) return;
          if (document.activeElement && document.activeElement.tagName === 'IFRAME') return;
          leave('blur');
        }, 2000);
      });
      guardOn(window, 'focus', () => { clearTimeout(Guard.blurTimer); if (Guard.how === 'blur') back(); });
    }
    // Điện thoại: chia đôi màn hình / cửa sổ nổi (không tính lúc bàn phím mở)
    const checkSplit = () => {
      if (!touch || !inExam()) return;
      const typing = document.activeElement && /^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName);
      const sh = window.screen.height || 800, sw = window.screen.width || 400;
      const landscape = window.innerWidth > window.innerHeight;
      const small = !typing && ((!landscape && (window.innerHeight < sh * 0.6 || window.innerWidth < sw * 0.75)) || (landscape && window.innerWidth < Math.max(sw, sh) * 0.65));
      if (small && !Guard.awayAt) leave('split');
      else if (!small && Guard.how === 'split') back();
    };
    guardOn(window, 'resize', checkSplit);
    // Chặn sao chép / dán / chuột phải / bôi đen trong bài (ô chat được dán)
    const isChat = (t) => t && (t.id === 'roomChatTextInput' || (t.closest && t.closest('#roomChatFloatingContainer')));
    guardOn(document, 'copy', (e) => { if (inExam() && !isChat(e.target)) e.preventDefault(); });
    guardOn(document, 'cut', (e) => { if (inExam() && !isChat(e.target)) e.preventDefault(); });
    guardOn(document, 'paste', (e) => {
      if (!inExam() || isChat(e.target)) return;
      e.preventDefault();
      if (!Guard.pasteAt || Date.now() - Guard.pasteAt > 10000) { Guard.pasteAt = Date.now(); reportIntegrity('paste'); }
      showFloatingToast('Không được dán nội dung vào bài thi.', 'alert');
    });
    guardOn(document, 'contextmenu', (e) => { if (inExam() && !isChat(e.target)) e.preventDefault(); });
    // Phím in, lưu, xem mã nguồn, công cụ lập trình, chụp màn hình (Windows)
    guardOn(document, 'keydown', (e) => {
      if (!inExam()) return;
      const k = (e.key || '').toLowerCase();
      const ctrl = e.ctrlKey || e.metaKey;
      const bad = k === 'f12' || k === 'printscreen' || (ctrl && (k === 'p' || k === 's' || k === 'u')) || (ctrl && e.shiftKey && (k === 'i' || k === 'j' || k === 'c'));
      if (!bad) return;
      e.preventDefault();
      if (!Guard.keyAt || Date.now() - Guard.keyAt > 10000) { Guard.keyAt = Date.now(); reportIntegrity('blocked_key', { key: k.slice(0, 12) }); }
    });
    guardOn(document, 'keyup', (e) => { if (inExam() && (e.key || '').toLowerCase() === 'printscreen') { try { navigator.clipboard.writeText(''); } catch (err) {} } });
    // Tải lại / đóng trang giữa giờ: hỏi lại (bài vẫn được lưu và vào lại được)
    guardOn(window, 'beforeunload', (e) => { if (inExam()) { e.preventDefault(); e.returnValue = ''; } });
    // Mở cùng bài ở 2 tab
    try {
      Guard.tabCh = new BroadcastChannel('omr_tab_' + cleanRoomCode(proctorState.roomCode) + '_' + proctorState.myInfo.id);
      Guard.tabId = Math.random().toString(36).slice(2);
      Guard.tabCh.onmessage = (m) => {
        if (!m.data || m.data.tab === Guard.tabId) return;
        if (m.data.t === 'hello') { Guard.tabCh.postMessage({ t: 'here', tab: Guard.tabId }); }
        if (m.data.t === 'here' && inExam()) {
          reportIntegrity('duplicate_tab');
          guardNotice('Bài thi đang mở ở tab khác', 'Chỉ làm bài trên một tab. Hãy đóng tab còn lại. Giám thị đã được báo.');
        }
      };
      Guard.tabCh.postMessage({ t: 'hello', tab: Guard.tabId });
    } catch (e) {}
    // Dấu chìm tên + SBD + giờ (ảnh chụp/quay bài bị lộ là biết của ai)
    renderGuardWatermark();
    Guard.wmTimer = setInterval(renderGuardWatermark, 30000);
  }
  function stopIntegrityGuard() {
    if (!Guard.on) return;
    Guard.on = false;
    Guard.handlers.forEach(([t, ev, fn, opt]) => { try { t.removeEventListener(ev, fn, opt); } catch (e) {} });
    Guard.handlers = [];
    clearTimeout(Guard.blurTimer);
    clearInterval(Guard.wmTimer);
    try { if (Guard.tabCh) Guard.tabCh.close(); } catch (e) {}
    Guard.tabCh = null;
    document.body.classList.remove('pl-guarded');
    const wm = document.getElementById('plWatermark'); if (wm) wm.remove();
    const n = document.getElementById('plGuardNotice'); if (n) n.hidden = true;
  }
  window.OMR_RoomGuard = { report: reportIntegrity, isOn: () => Guard.on };

  function normName(v) { return String(v || '').trim().toLowerCase().replace(/\s+/g, ' '); }
  function findSameNameCandidate(name, className, exceptId) {
    const n = normName(name);
    if (!n) return null;
    return Object.values(proctorState.candidates).find(c => c.id !== exceptId && normName(c.name) === n &&
      (!className || !c.className || normName(c.className) === normName(className)) &&
      c.status !== 'submitted' && c.status !== 'disqualified') || null;
  }
  function htmlUnescape(str) {
    return String(str).replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#039;/g, "'").replace(/&#096;/g, '`').replace(/&amp;/g, '&');
  }
  function deepUnescape(v) {
    if (typeof v === 'string') return htmlUnescape(v);
    if (Array.isArray(v)) return v.map(deepUnescape);
    if (v && typeof v === 'object') { const o = {}; Object.keys(v).forEach(k => { o[k] = deepUnescape(v[k]); }); return o; }
    return v;
  }
  // Đề thi thử chỉ quản trị viên xem (2011, 5002, 6002): chỉ nạp khi phòng phát đúng mã này
  function ensureMockExamsFor(code) {
    const c = String(code || '');
    const list = window.MOCK_HK1_CODE_LIST || [];
    if (list.indexOf(c) >= 0 && typeof window.loadMockHk1Exams === 'function') {
      return window.loadMockHk1Exams().then(() => { scheduleProctorRender(); });
    }
    return Promise.resolve();
  }
  function candidateIdentity() {
    return {
      id: proctorState.myInfo.id,
      name: proctorState.myInfo.name,
      className: proctorState.myInfo.className,
      sbd: proctorState.myInfo.sbd,
      examCode: proctorState.myInfo.examCode
    };
  }
  function roomAlivePayload() {
    return {
      hostName: proctorState.hostInfo.name,
      subject: proctorState.hostInfo.subject,
      durationMinutes: proctorState.hostInfo.durationMinutes,
      status: proctorState.hostInfo.status,
      codeMode: proctorState.hostInfo.codeMode,
      specificCode: proctorState.hostInfo.specificCode,
      candidatesCount: Object.keys(proctorState.candidates).length,
      timestamp: Date.now()
    };
  }
  // ----- Lưu danh tính & bài làm của thí sinh theo phòng: tải lại trang / mất mạng vẫn vào lại đúng chỗ -----
  function roomKey(prefix) { return prefix + cleanRoomCode(proctorState.roomCode || ''); }
  function saveCandidateIdentity() {
    if (proctorState.role !== 'candidate' || !proctorState.roomCode) return;
    try {
      localStorage.setItem(roomKey('omr_room_me_'), JSON.stringify(Object.assign(candidateIdentity(), {
        status: proctorState.myInfo.status, t: Date.now()
      })));
    } catch (e) {}
  }
  function loadSavedAnswers() {
    try {
      const s = JSON.parse(localStorage.getItem(roomKey('omr_room_ans_')) || 'null');
      if (s && s.examCode === proctorState.myInfo.examCode && s.answers) return s.answers;
    } catch (e) {}
    return null;
  }
  // ----- Giám thị: ghi lại từng lần thí sinh tô/đổi đáp án (để "soi" diễn biến bài làm) -----
  const SAFE_QKEY_RE = /^[A-Za-z0-9_-]{1,16}$/;
  function flattenAnswers(sum) {
    const out = {};
    if (!sum || typeof sum !== 'object') return out;
    const ok = k => SAFE_QKEY_RE.test(String(k)); // khóa câu hỏi do máy thí sinh gửi: chỉ nhận dạng an toàn
    Object.entries(sum.part1 || {}).forEach(([q, v]) => { if (v && ok(q)) out['I.' + q] = String(v); });
    Object.entries(sum.part2 || {}).forEach(([q, o]) => {
      if (!ok(q)) return;
      Object.entries(o || {}).forEach(([k, v]) => { if (ok(k) && v !== undefined && v !== null) out['II.' + q + k] = v === true ? 'Đ' : (v === false ? 'S' : String(v)); });
    });
    Object.entries(sum.part3 || {}).forEach(([q, v]) => {
      if (!ok(q)) return;
      const str = Array.isArray(v) ? v.map(x => x || '').join('').trim() : String(v || '').trim();
      if (str) out['III.' + q] = str;
    });
    Object.entries(sum.part4 || {}).forEach(([q, v]) => { if (!ok(q)) return; const t = String(v || '').trim(); if (t) out['IV.' + q] = t.length + ' kí tự'; });
    if (sum.literature) {
      const lit = sum.literature;
      Object.entries((lit.readingAnswers) || {}).forEach(([q, v]) => { if (!ok(q)) return; const t = String(v || '').trim(); if (t) out['ĐH.' + q] = t.length + ' kí tự'; });
      Object.entries((lit.writingAnswers) || {}).forEach(([q, v]) => { if (!ok(q)) return; const t = String(v || '').trim(); if (t) out['Viết.' + q] = t.split(/\s+/).filter(Boolean).length + ' chữ'; });
    }
    return out;
  }
  function recordAnswerActivity(cand, sum) {
    const next = flattenAnswers(sum);
    const prev = cand.flatAnswers || {};
    const time = new Date().toLocaleTimeString('vi-VN');
    if (!cand.activity) cand.activity = [];
    if (!cand.changeCount) cand.changeCount = {};
    const keys = new Set(Object.keys(prev).concat(Object.keys(next)));
    keys.forEach(k => {
      if (prev[k] === next[k]) return;
      const isText = /^(IV|ĐH|Viết)\./.test(k);
      if (isText && prev[k] && next[k]) return; // gõ thêm chữ: không ghi từng phím
      const from = prev[k] || '—';
      const to = next[k] || '(xóa)';
      if (prev[k] && !isText) cand.changeCount[k] = (cand.changeCount[k] || 0) + 1;
      cand.activity.push({ time, key: k, from, to });
    });
    if (cand.activity.length > 300) cand.activity.splice(0, cand.activity.length - 300);
    cand.flatAnswers = next;
    cand.lastAnswerAt = Date.now();
  }
  let renderPending = null;
  function scheduleProctorRender() {
    if (renderPending) return;
    renderPending = setTimeout(() => {
      renderPending = null;
      updateProctorUI();
      const id = proctorState.inspectingCandidateId;
      if (id && proctorState.candidates[id]) renderCandidateDetailModalContent(proctorState.candidates[id]);
    }, 250);
  }

  function pickRandomExamCode(subject) {
    if (subject === 'literature') {
      const litPub = Array.isArray(window.LITERATURE_EXAM_DATA) ? window.LITERATURE_EXAM_DATA.filter(e => !e.adminOnly) : [];
      const codes = litPub.length
        ? litPub.map(e => String(e.code))
        : ['4001', '4002', '4003', '4004', '4005', '4006'];
      return codes[Math.floor(Math.random() * codes.length)];
    } else if (subject === 'english') {
      const codes = ['3001', '3002', '3003', '3004', '3005', '3006', '3007', '3008', '3009', '3010', '3011'];
      return codes[Math.floor(Math.random() * codes.length)];
    } else if (subject === 'physics') {
      const codes = ['2001', '2002', '2003', '2004', '2005', '2006', '2007', '2008', '2009', '2010'];
      return codes[Math.floor(Math.random() * codes.length)];
    } else if (subject === 'chemistry') {
      const pub = Array.isArray(window.CHEMISTRY_EXAM_DATA) ? window.CHEMISTRY_EXAM_DATA.filter(e => !e.adminOnly) : [];
      const codes = pub.length
        ? pub.map(e => String(e.code))
        : ['5001'];
      return codes[Math.floor(Math.random() * codes.length)];
    } else if (subject === 'biology') {
      const pub = Array.isArray(window.BIOLOGY_EXAM_DATA) ? window.BIOLOGY_EXAM_DATA.filter(e => !e.adminOnly) : [];
      const codes = pub.length
        ? pub.map(e => String(e.code))
        : ['6001'];
      return codes[Math.floor(Math.random() * codes.length)];
    } else {
      const codes = ['1001', '1002', '1003', '1004', '1005', '1006', '1007', '1008', '1009', '1010', '1011', '1012'];
      return codes[Math.floor(Math.random() * codes.length)];
    }
  }

  function addLog(htmlText, type = 'info') {
    const time = new Date().toLocaleTimeString('vi-VN');
    proctorState.logs.unshift({ time, htmlText, type });
    if (proctorState.logs.length > 80) proctorState.logs.pop();
    renderProctorLogs();
  }

  // -------------------------------------------------------------
  // CANDIDATE LOGIC
  // -------------------------------------------------------------
  function handleMessageForCandidate(type, payload) {
    switch (type) {
      case 'PROCTOR_JOIN_REJECTED': {
        if (payload.candidateId === proctorState.myInfo.id) {
          // If candidate is already in exam room actively doing the exam, ignore late-join rejection
          if (proctorState.myInfo.status === 'taking') {
            console.warn("Ignored PROCTOR_JOIN_REJECTED because candidate is already actively taking the exam.");
            return;
          }
          hideWaitingRoomModal();
          alert(`⛔ KHÔNG THỂ VÀO PHÒNG THI!\n\nLý do: ${payload.reason || 'Phòng thi đã bắt đầu làm bài và đã bị khóa lại.'}`);
          window.location.href = window.location.pathname;
        }
        break;
      }

      case 'PROCTOR_ROOM_ALIVE': {
        // Host broadcast presence
        proctorState.hostInfo.name = payload.hostName || proctorState.hostInfo.name;
        proctorState.hostInfo.subject = payload.subject || proctorState.hostInfo.subject;
        proctorState.hostInfo.durationMinutes = payload.durationMinutes || proctorState.hostInfo.durationMinutes;

        // Update waiting room status display
        const hostNameEl = document.getElementById('waitingProctorNameDisplay');
        if (hostNameEl) hostNameEl.innerText = proctorState.hostInfo.name || "Giám thị Hội đồng";
        const connBadge = document.getElementById('waitingConnBadge');
        if (connBadge) {
          connBadge.className = 'text-[11px] font-bold text-emerald-600 flex items-center gap-1';
          connBadge.innerHTML = '<span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span> Đã kết nối với Giám thị';
        }

        // If candidate hasn't been welcomed yet or proctor restarted, reply with CANDIDATE_JOIN immediately
        if (proctorState.role === 'candidate' && (!proctorState.myInfo.examCode || !proctorState.candidatesAcknowledged)) {
          broadcastMessage('CANDIDATE_JOIN', {
            id: proctorState.myInfo.id,
            name: proctorState.myInfo.name,
            className: proctorState.myInfo.className,
            sbd: proctorState.myInfo.sbd,
            examCode: proctorState.myInfo.examCode
          });
        }

        // Auto-start if host status is in_progress while candidate is waiting
        if (payload.status === 'in_progress' && proctorState.role === 'candidate' && proctorState.myInfo.status === 'waiting' && proctorState.member) {
          proctorState.hostInfo.status = 'in_progress';
          proctorState.isLocked = true;
          if (payload.specificCode) proctorState.myInfo.examCode = payload.specificCode;
          startCandidateExam();
        }
        break;
      }

      case 'PROCTOR_WELCOME': {
        if (payload.candidateId && payload.candidateId !== proctorState.myInfo.id) return;

        // If the entire room has already ended and candidate was not taking it, reject
        if (payload.status === 'ended' && proctorState.myInfo.status !== 'taking' && proctorState.myInfo.status !== 'submitted') {
          hideWaitingRoomModal();
          alert('⛔ PHÒNG THI ĐÃ KẾT THÚC!\nGiám thị đã kết thúc phiên thi này.');
          window.location.href = window.location.pathname;
          return;
        }

        proctorState.candidatesAcknowledged = true;
        setWaitingApprovalUI(payload.status === 'pending_approval');
        if (payload.status !== 'pending_approval') proctorState.member = true;
        if (payload.integrity) proctorState.hostInfo.integrity = String(payload.integrity);
        proctorState.hostInfo.name = payload.hostName || proctorState.hostInfo.name;
        proctorState.hostInfo.subject = payload.subject || proctorState.hostInfo.subject;
        proctorState.hostInfo.durationMinutes = payload.durationMinutes || proctorState.hostInfo.durationMinutes;
        if (payload.examCode) proctorState.myInfo.examCode = payload.examCode;
        proctorState.hostInfo.status = payload.status;
        if (payload.status === 'in_progress' && typeof payload.remainingSeconds === 'number') {
          const totalSecs = (proctorState.hostInfo.durationMinutes || 45) * 60;
          proctorState.examStartTime = Date.now() - Math.max(0, totalSecs - payload.remainingSeconds) * 1000;
        }
        if (payload.resumeAnswers && typeof payload.resumeAnswers === 'object' && proctorState.myInfo.status !== 'taking') {
          try {
            const k = roomKey('omr_room_ans_');
            const cur = JSON.parse(localStorage.getItem(k) || 'null');
            if (!cur || cur.examCode !== proctorState.myInfo.examCode) {
              localStorage.setItem(k, JSON.stringify({ t: Date.now(), examCode: proctorState.myInfo.examCode, answers: deepUnescape(payload.resumeAnswers) }));
            }
          } catch (e) {}
        }
        saveCandidateIdentity();

        const hostNameEl = document.getElementById('waitingProctorNameDisplay');
        if (hostNameEl) hostNameEl.innerText = payload.hostName || "Giám thị Hội đồng";
        const connBadge = document.getElementById('waitingConnBadge');
        if (connBadge) {
          connBadge.className = 'text-[11px] font-bold text-emerald-600 flex items-center gap-1';
          connBadge.innerHTML = '<span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span> Đã kết nối với Giám thị';
        }

        updateWaitingRoomUI(payload.candidatesList);

        // If candidate was in waiting room and host has already started the exam, start immediately!
        if (payload.status === 'in_progress' && proctorState.myInfo.status !== 'taking' && proctorState.myInfo.status !== 'submitted') {
          proctorState.isLocked = true;
          proctorState.admitted = true;
          startCandidateExam();
        }
        break;
      }

      case 'PROCTOR_START_EXAM': {
        // Hiệu lệnh được gửi 3 lần (và qua nhiều kênh): đã vào bài thì bỏ qua, tránh làm mới bài đang tô
        if (proctorState.myInfo.status === 'taking' || proctorState.myInfo.status === 'submitted') break;
        // Máy chưa được giám thị nhận vào phòng (đang chờ duyệt) không được mở đề theo hiệu lệnh chung
        if (Array.isArray(payload.ids) && payload.ids.length < 120 && payload.ids.indexOf(proctorState.myInfo.id) < 0) {
          setWaitingApprovalUI(true);
          break;
        }
        if (!Array.isArray(payload.ids) && !proctorState.member) break;
        proctorState.member = true;
        proctorState.hostInfo.status = 'in_progress';
        proctorState.isLocked = true;
        // Tính giờ theo đồng hồ của chính máy thí sinh (đồng hồ điện thoại lệch không làm mất giờ);
        // PROCTOR_TIMER_SYNC 15 s/lần sẽ chỉnh theo số giây còn lại của giám thị.
        proctorState.examStartTime = Date.now();
        proctorState.hostInfo.durationMinutes = payload.durationMinutes || proctorState.hostInfo.durationMinutes;
        if (payload.integrity) proctorState.hostInfo.integrity = String(payload.integrity);
        proctorState.admitted = true;
        startCandidateExam();
        break;
      }

      case 'PROCTOR_TIMER_SYNC': {
        const remaining = payload.remainingSeconds;
        if (typeof remaining === 'number' && window.OMR_APP && typeof window.OMR_APP.syncTimer === 'function') {
          window.OMR_APP.syncTimer(remaining);
        }
        // FAIL-SAFE START: If candidate is still in waiting room when host syncs timer, exam is live!
        if (proctorState.role === 'candidate' && proctorState.myInfo.status === 'waiting' && proctorState.member) {
          proctorState.hostInfo.status = 'in_progress';
          proctorState.isLocked = true;
          startCandidateExam();
        }
        break;
      }

      case 'PROCTOR_ANNOUNCEMENT': {
        showProctorNoticeModal(payload.message, payload.hostName);
        playAlertSound();
        break;
      }

      case 'PROCTOR_PRIVATE_NOTICE': {
        if (payload.candidateId === proctorState.myInfo.id) {
          showProctorNoticeModal(payload.text, 'NHẮC NHỞ TỪ GIÁM THỊ (' + (payload.hostName || 'Giám thị') + ')');
          playAlertSound();
        }
        break;
      }

      case 'PROCTOR_ADD_TIME': {
        const secs = payload.seconds || 300;
        if (window.OMR_APP && typeof window.OMR_APP.addExamTime === 'function') {
          window.OMR_APP.addExamTime(secs);
        }
        break;
      }

      case 'PROCTOR_FORCE_SUBMIT': {
        // Chỉ thu bài của máy đang làm bài (máy đang chờ duyệt / chưa vào bài thì không có gì để nộp)
        if (proctorState.myInfo.status !== 'taking') {
          if (!proctorState.member) { hideWaitingRoomModal(); alert('Phòng thi đã thu bài.'); window.location.href = window.location.pathname; }
          break;
        }
        if (window.OMR_APP && typeof window.OMR_APP.forceSubmitExam === 'function') {
          window.OMR_APP.forceSubmitExam();
        }
        showProctorNoticeModal("Giám thị đã phát hiệu lệnh thu bài của toàn phòng thi! Hệ thống đang tiến hành chấm điểm.", proctorState.hostInfo.name);
        break;
      }

      case 'PROCTOR_KICK': {
        if (payload.candidateId === proctorState.myInfo.id) {
          alert("Bạn đã bị giám thị mời ra khỏi phòng thi!");
          window.location.href = window.location.pathname;
        }
        break;
      }

      case 'CHAT_MESSAGE': {
        appendChatMessage(payload, false);
        break;
      }

      case 'PROCTOR_CHAT_MUTE': {
        proctorState.isChatMuted = !!payload.isMuted;
        updateChatMuteUI();
        if (payload.isMuted) {
          showFloatingToast("🔇 Giám thị đã TẮT tính năng chat của thí sinh trong phòng thi!", "alert");
        } else {
          showFloatingToast("💬 Giám thị đã MỞ LẠI tính năng chat trong phòng thi!", "info");
        }
        break;
      }

      case 'PROCTOR_ROOM_UPDATE': {
        updateWaitingRoomUI(payload.candidatesList);
        break;
      }
    }
  }

  function startCandidateExam() {
    // Chốt cuối: chỉ máy đã được giám thị nhận vào phòng mới mở được đề
    if (!proctorState.member) { setWaitingApprovalUI(true); return; }
    proctorState.myInfo.status = 'taking';
    if (proctorState.candidateHeartbeatTimer) {
      clearInterval(proctorState.candidateHeartbeatTimer);
      proctorState.candidateHeartbeatTimer = null;
    }
    showChatWidgetOnActiveRoom();
    hideWaitingRoomModal();
    playStartChime();

    // Call OMR_APP to start exam with designated settings
    const finalExamCode = proctorState.myInfo.examCode || proctorState.hostInfo.specificCode || (cleanRoomCode(proctorState.roomCode) === '2999' ? '2999' : '');
    if (window.OMR_APP && typeof window.OMR_APP.startRoomExam === 'function') {
      window.OMR_APP.startRoomExam({
        subject: proctorState.hostInfo.subject,
        examCode: finalExamCode,
        durationMinutes: proctorState.hostInfo.durationMinutes,
        startTime: proctorState.examStartTime || Date.now(),
        studentName: proctorState.myInfo.name,
        studentClass: proctorState.myInfo.className,
        sbd: proctorState.myInfo.sbd,
        resumeAnswers: loadSavedAnswers(),
        autoUnlockCode: false // Keep sealing so candidate must bubble their code!
      });
    }
    saveCandidateIdentity();
    // Nhịp tim trong giờ thi: giám thị biết ai còn kết nối, ai đang ẩn màn hình
    if (proctorState.candidatePingTimer) clearInterval(proctorState.candidatePingTimer);
    proctorState.candidatePingTimer = setInterval(() => {
      if (proctorState.role !== 'candidate' || proctorState.myInfo.status !== 'taking') {
        clearInterval(proctorState.candidatePingTimer);
        return;
      }
      broadcastMessage('CANDIDATE_PING', { id: proctorState.myInfo.id, vis: document.visibilityState });
    }, 15000);

    // Mã đề thực tế máy thí sinh đang làm (phòng khi tin chào bị lạc) → báo cho giám thị qua tin tiến độ
    try {
      const real = window.OMR_APP && window.OMR_APP.state && window.OMR_APP.state.assignedTicket && window.OMR_APP.state.assignedTicket.targetCode;
      if (real && !proctorState.myInfo.examCode && SAFE_CODE_RE.test(String(real))) proctorState.myInfo.examCode = String(real);
    } catch (e) {}

    // Attach in-exam proctor badge
    showInExamProctorBadge();
    setTimeout(startIntegrityGuard, 400);
  }


  // ================= CLOUD RELAY (SSE PUBSUB + REST POLLING VIA NTFY.SH) =================
  // Guarantees 100% reliable real-time communication across DIFFERENT computers, Wi-Fi, 4G, 5G, NAT and Firewalls!
  function setupCloudRelay(roomCode) {
    const clean = cleanRoomCode(roomCode);
    // Use ?since=10m to guarantee all past join requests and updates from the last 10 minutes are replayed immediately!
    const sseUrl = 'https://ntfy.sh/omr_room_' + clean + '/sse?since=10m';
    try {
      if (proctorState.eventSource) {
        try { proctorState.eventSource.close(); } catch (e) {}
      }
      proctorState.eventSource = new EventSource(sseUrl);
      proctorState.eventSource.onmessage = (e) => {
        try {
          const data = JSON.parse(e.data);
          if (data.event === 'message') {
            const parsedMsg = JSON.parse(data.message);
            handleIncomingMessage(parsedMsg);
          }
        } catch (err) {}
      };
      proctorState.eventSource.onerror = (err) => {
        // Auto-reconnect if EventSource drops or mobile wakes up
        setTimeout(() => {
          if (proctorState.roomCode && (!proctorState.eventSource || proctorState.eventSource.readyState === EventSource.CLOSED)) {
            setupCloudRelay(proctorState.roomCode);
          }
        }, 2500);
      };
    } catch (e) {
      console.warn("EventSource cloud relay setup notice:", e);
    }

    // Secondary Polling Fallback (Guaranteed to bypass SSE blocks / proxy timeouts / mobile sleep)
    if (proctorState.pollingInterval) clearInterval(proctorState.pollingInterval);
    // Chỉ thăm dò khi kênh SSE không mở: ntfy.sh giới hạn số yêu cầu theo IP (cả lớp chung Wi-Fi dễ bị 429).
    proctorState.pollingInterval = setInterval(() => {
      if (!proctorState.roomCode) return;
      const sseOk = proctorState.eventSource && proctorState.eventSource.readyState === 1;
      if (sseOk) return;
      pollCloudRelay(clean);
    }, 6000);
  }

  function pollCloudRelay(clean) {
    const pollUrl = 'https://ntfy.sh/omr_room_' + clean + '/json?poll=1&since=20s';
    fetch(pollUrl)
      .then(r => r.text())
      .then(text => {
        if (!text) return;
        const lines = text.trim().split('\n').filter(Boolean);
        lines.forEach(line => {
          try {
            const item = JSON.parse(line);
            if (item.event === 'message') {
              const msg = JSON.parse(item.message);
              handleIncomingMessage(msg);
            }
          } catch (e) {}
        });
      })
      .catch(() => {});
  }

  // ================= SUPABASE REALTIME RELAY (kênh chính) =================
  // Mỗi phòng có 2 kênh broadcast (không đụng tới bảng dữ liệu, không cần đăng nhập):
  //  • omr-room-<mã>-h : thí sinh → giám thị. Chỉ giám thị nghe; thí sinh gửi bằng REST nên không nhận tin của nhau.
  //  • omr-room-<mã>-r : giám thị → cả phòng. Thí sinh nghe; chat của thí sinh cũng gửi vào đây để cả phòng thấy.
  function getSupaClient() {
    try {
      const c = window.CloudAuth && typeof window.CloudAuth.getClient === 'function' ? window.CloudAuth.getClient() : null;
      return c && typeof c.channel === 'function' ? c : null;
    } catch (e) { return null; }
  }
  function teardownSupaRelay() {
    const s = proctorState.supa;
    proctorState.supa = null;
    if (!s) return;
    clearTimeout(s.failTimer);
    [s.listenCh, s.sendCh].forEach(ch => { try { if (ch && s.client) s.client.removeChannel(ch); } catch (e) {} });
  }
  function setupSupaRelay(roomCode, isHost) {
    teardownSupaRelay();
    const client = getSupaClient();
    if (!client) { activateNtfyFallback('no-client'); return; }
    const clean = cleanRoomCode(roomCode);
    const name = sfx => 'omr-room-' + clean + '-' + sfx;
    const opts = { config: { broadcast: { self: false, ack: false } } };
    const s = { client, room: clean, isHost, ready: false, listenCh: null, sendCh: null, otherCh: null, failTimer: null, tries: (proctorState.supaTries || 0) };
    proctorState.supa = s;
    // Giám thị: nghe kênh -h, gửi trên kênh -r (đã tham gia nên gửi qua WebSocket).
    // Thí sinh: nghe kênh -r; gửi lên kênh -h bằng REST (httpSend).
    s.listenCh = client.channel(name(isHost ? 'h' : 'r'), opts);
    s.listenCh.on('broadcast', { event: 'm' }, p => {
      if (p && p.payload && typeof p.payload === 'object') handleIncomingMessage(p.payload, 'supa');
    });
    s.otherCh = client.channel(name(isHost ? 'r' : 'h'), opts);
    if (isHost) s.sendCh = s.otherCh;
    s.failTimer = setTimeout(() => { if (proctorState.supa === s && !s.ready) activateNtfyFallback('timeout'); }, 8000);
    const onStatus = (st) => {
      if (proctorState.supa !== s) return;
      if (st === 'SUBSCRIBED') {
        s.ready = true;
        proctorState.supaTries = 0;
        clearTimeout(s.failTimer);
        updateConnectionBadge();
        onSupaReady();
      } else if (st === 'CHANNEL_ERROR' || st === 'TIMED_OUT' || st === 'CLOSED') {
        s.ready = false;
        updateConnectionBadge();
        activateNtfyFallback(st);
        // tự kết nối lại sau vài giây (mạng chập chờn, điện thoại ngủ)
        clearTimeout(s.retryTimer);
        s.retryTimer = setTimeout(() => {
          if (proctorState.supa === s && !s.ready && proctorState.roomCode) {
            proctorState.supaTries = s.tries + 1;
            setupSupaRelay(proctorState.roomCode, isHost);
          }
        }, Math.min(30000, 3000 * (s.tries + 1)));
      }
    };
    try { s.listenCh.subscribe(onStatus); } catch (e) { activateNtfyFallback('subscribe-error'); }
    if (isHost) { try { s.sendCh.subscribe(() => {}); } catch (e) {} }
  }
  function ensureSupaRelay() {
    if (!proctorState.roomCode || !proctorState.role) return;
    const s = proctorState.supa;
    if (!s || (!s.ready && !s.retryTimer)) setupSupaRelay(proctorState.roomCode, proctorState.role === 'proctor');
  }
  function onSupaReady() {
    // Vừa nối được: báo ngay để bên kia thấy mình, không phải chờ nhịp tim kế tiếp
    if (proctorState.role === 'candidate' && proctorState.myInfo.status !== 'submitted') {
      broadcastMessage('CANDIDATE_JOIN', candidateIdentity());
    } else if (proctorState.role === 'proctor') {
      broadcastMessage('PROCTOR_ROOM_ALIVE', roomAlivePayload());
    }
  }
  function activateNtfyFallback(reason) {
    if (proctorState.role !== 'candidate' || proctorState.ntfyFallback || !proctorState.roomCode) return;
    proctorState.ntfyFallback = true;
    console.warn('[Proctor] Supabase Realtime chưa sẵn sàng (' + reason + '), dùng kênh dự phòng ntfy.');
    setupCloudRelay(proctorState.roomCode);
    updateConnectionBadge();
  }
  function publishToSupaRelay(message) {
    const s = proctorState.supa;
    if (!s) return false;
    const isCand = proctorState.role === 'candidate';
    try {
      if (!isCand) {
        if (!s.ready || !s.sendCh) return false;
        s.sendCh.send({ type: 'broadcast', event: 'm', payload: message }).catch(() => {});
        return true;
      }
      // Thí sinh: REST tới kênh -h (giám thị). Chat gửi thêm vào kênh -r để các bạn cùng phòng thấy.
      const send = (ch) => {
        if (typeof ch.httpSend === 'function') return ch.httpSend('m', message);
        return ch.send({ type: 'broadcast', event: 'm', payload: message });
      };
      const p = send(s.otherCh);
      if (p && typeof p.then === 'function') {
        p.then(r => {
          if (r && r.success === false) markSupaSendFail();
          else proctorState.supaSendFails = 0;
        }).catch(markSupaSendFail);
      }
      if (message.type === 'CHAT_MESSAGE' && s.ready) {
        s.listenCh.send({ type: 'broadcast', event: 'm', payload: message }).catch(() => {});
      }
      return s.ready || (proctorState.supaSendFails || 0) < 3;
    } catch (e) {
      markSupaSendFail();
      return false;
    }
  }
  function markSupaSendFail() {
    proctorState.supaSendFails = (proctorState.supaSendFails || 0) + 1;
    if (proctorState.supaSendFails >= 3) activateNtfyFallback('rest-fail');
  }
  function updateConnectionBadge() {
    const s = proctorState.supa;
    const ok = !!(s && s.ready);
    const el = document.getElementById('proctorNetBadge');
    if (el) {
      el.textContent = ok ? 'Kết nối: ổn định' : (proctorState.ntfyFallback ? 'Kết nối: dự phòng' : 'Đang kết nối…');
      el.setAttribute('data-ok', ok ? '1' : '0');
      el.title = ok ? 'Đang dùng kênh Supabase Realtime (Stable connection)' : 'Đang dùng kênh dự phòng (Fallback relay)';
    }
  }

  function publishToCloudRelay(roomCode, message) {
    // ntfy.sh cắt tin > 4096 byte thành tệp đính kèm (bên nhận không đọc được) → bỏ qua tin quá lớn.
    try { if (JSON.stringify(message).length > 3900) return; } catch (e) { return; }
    const clean = cleanRoomCode(roomCode);
    const url = 'https://ntfy.sh/omr_room_' + clean;
    try {
      fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(message)
      }).catch(() => {});
    } catch (e) {}
  }

  // -------------------------------------------------------------
  // INITIALIZATION & CONNECTION SETUP
  // -------------------------------------------------------------
  function setupDualChannels(roomCode, isHost = false) {
    proctorState.roomCode = roomCode;
    const clean = cleanRoomCode(roomCode);

    // 0. Supabase Realtime (kênh chính). Giám thị luôn mở thêm ntfy (1 kết nối) để nghe thí sinh ở chế độ dự phòng;
    //    thí sinh chỉ mở ntfy khi Supabase không nối được (tránh vượt giới hạn 30 kết nối/IP của ntfy.sh).
    proctorState.ntfyFallback = false;
    proctorState.supaSendFails = 0;
    setupSupaRelay(roomCode, isHost);
    if (isHost) setupCloudRelay(roomCode);

    // 1. BroadcastChannel (Local tabs on same machine)
    try {
      if (typeof BroadcastChannel !== 'undefined') {
        proctorState.broadcastChannel = new BroadcastChannel('omr_proctor_channel_' + clean);
        proctorState.broadcastChannel.onmessage = (e) => {
          handleIncomingMessage(e.data);
        };
      }
    } catch (e) {
      console.warn("BroadcastChannel not supported:", e);
    }

    // 2. PeerJS (Over the Internet) — nạp khi cần để trang chủ mở nhanh; các kênh 0 và 1 hoạt động ngay trong lúc chờ
    loadPeerLib().then(() => {
      if (proctorState.roomCode === roomCode) setupPeerChannel(clean, isHost);
    });
  }

  let peerLibPromise = null;
  function loadPeerLib() {
    if (typeof Peer !== 'undefined') return Promise.resolve();
    if (!peerLibPromise) {
      peerLibPromise = new Promise((resolve) => {
        const s = document.createElement('script');
        s.src = 'js/peerjs.min.js';
        s.onload = resolve;
        s.onerror = () => { peerLibPromise = null; console.warn('PeerJS unavailable (fallback active)'); resolve(); };
        document.head.appendChild(s);
      });
    }
    return peerLibPromise;
  }

  function setupPeerChannel(clean, isHost) {
    try {
      if (typeof Peer !== 'undefined') {
        const peerId = isHost ? ('omr_host_' + clean) : ('omr_cand_' + clean + '_' + proctorState.myInfo.id);
        proctorState.peer = new Peer(peerId, {
          debug: 1,
          config: {
            iceServers: [
              { urls: 'stun:stun.l.google.com:19302' },
              { urls: 'stun:stun1.l.google.com:19302' }
            ]
          }
        });

        proctorState.peer.on('open', (id) => {
          console.log("PeerJS ready with ID:", id);
          if (!isHost) {
            connectToHostPeer('omr_host_' + clean);
          }
        });

        proctorState.peer.on('connection', (conn) => {
          conn.on('open', () => {
            proctorState.peerConnections[conn.peer] = conn;
          });
          conn.on('data', (data) => {
            handleIncomingMessage(data);
          });
          conn.on('close', () => {
            delete proctorState.peerConnections[conn.peer];
          });
        });

        proctorState.peer.on('error', (err) => {
          console.warn("PeerJS notice (fallback active):", err.type);
        });
      }
    } catch (e) {
      console.warn("PeerJS initialization failed:", e);
    }
  }

  function connectToHostPeer(hostPeerId) {
    if (!proctorState.peer || proctorState.peer.destroyed) return;
    try {
      const conn = proctorState.peer.connect(hostPeerId, { reliable: true });
      conn.on('open', () => {
        proctorState.peerConnections['host'] = conn;
        // Send join request via PeerJS (đã ký số)
        const joinMsg = {
          msgId: 'peer_' + Date.now() + '_' + Math.random().toString(36).substr(2, 6),
          type: 'CANDIDATE_JOIN',
          payload: {
            id: proctorState.myInfo.id,
            name: proctorState.myInfo.name,
            className: proctorState.myInfo.className,
            sbd: proctorState.myInfo.sbd,
            examCode: proctorState.myInfo.examCode
          },
          senderId: proctorState.myInfo.id,
          roomCode: cleanRoomCode(proctorState.roomCode),
          timestamp: Date.now()
        };
        attachSignature(joinMsg).then(m => { try { conn.send(m); } catch (e) {} });
      });
      conn.on('data', (data) => {
        handleIncomingMessage(data, 'peer-host');
      });
      conn.on('error', () => {});
    } catch (e) {
      console.warn("Could not connect to host peer:", e);
    }
  }

  // -------------------------------------------------------------
  
  // ================= ROOM CHAT & TOAST HELPERS =================
  function showChatWidgetOnActiveRoom() {
    const floatBtn = document.getElementById('roomChatFloatingContainer');
    if (floatBtn) floatBtn.classList.remove('hidden');
    const titleCode = document.getElementById('chatRoomCodeTitle');
    if (titleCode) titleCode.innerText = proctorState.roomCode || '--';
    updateChatMuteUI();
    if (window.CasioExam) window.CasioExam.syncFloatingPosition();
  }

  function showFloatingToast(message, type = 'info') {
    if (window.HLUI) return window.HLUI.note(message, type === 'alert');
    const toast = document.createElement('div');
    toast.className = `fixed top-5 right-5 z-[9999] max-w-sm px-4 py-3 rounded-2xl shadow-xl text-xs font-bold flex items-center gap-2 border animate-in slide-in-from-top-4 duration-300 ${
      type === 'alert' ? 'bg-rose-900 border-rose-600 text-white shadow-rose-950/50' : 'bg-slate-900 border-indigo-500 text-white shadow-indigo-950/50'
    }`;
    toast.innerHTML = `<span>${message}</span>`;
    document.body.appendChild(toast);
    setTimeout(() => {
      toast.classList.add('animate-out', 'fade-out');
      setTimeout(() => toast.remove(), 300);
    }, 4000);
  }

  // Ô CSV an toàn: giải mã entity, nhân đôi dấu ", chặn chèn công thức Excel (= + - @).
  function csvCell(v) {
    let t = String(v == null ? '' : v)
      .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#039;/g, "'").replace(/&#096;/g, '`').replace(/&amp;/g, '&');
    if (/^[=+\-@\t\r]/.test(t) && !/^-?\d+([.,]\d+)?$/.test(t)) t = "'" + t;
    return '"' + t.replace(/"/g, '""') + '"';
  }

  // Dữ liệu từ mạng đã được escape ở cổng vào → giải mã trước rồi escape lại để không bị escape 2 lần.
  function escapeHtml(str) {
    if (!str) return '';
    return String(str)
      .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#039;/g, "'").replace(/&#096;/g, '`').replace(/&amp;/g, '&')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function appendChatMessage(msg, isMine = false) {
    if (!msg || !msg.text) return;
    if (!proctorState.chatMessages) proctorState.chatMessages = [];
    if (proctorState.chatMessages.find(m => m.id === msg.id)) return;
    
    proctorState.chatMessages.push(msg);
    if (proctorState.chatMessages.length > 200) {
      proctorState.chatMessages.shift();
    }

    renderChatMessageElement(msg, isMine);

    if (!proctorState.isChatOpen) {
      proctorState.unreadChatCount = (proctorState.unreadChatCount || 0) + 1;
      updateChatBadges();
      playMessageChime();
    }
  }

  function renderChatMessageElement(msg, isMine = false) {
    const list = document.getElementById('roomChatMessageList');
    if (!list) return;

    const emptyNotice = list.querySelector('.chat-empty-notice');
    if (emptyNotice) emptyNotice.remove();

    const isProctor = msg.senderRole === 'proctor';
    const isSelf = isMine || (msg.senderId === proctorState.myInfo.id);

    const msgDiv = document.createElement('div');
    msgDiv.className = `flex flex-col ${isSelf ? 'items-end' : 'items-start'} mb-3`;

    let roleBadge = '';
    if (isProctor) {
      roleBadge = `<span class="px-1.5 py-0.2 rounded text-[9px] font-black uppercase bg-gradient-to-r from-amber-500 to-rose-500 text-white shadow-2xs">GIÁM THỊ</span>`;
    } else {
      roleBadge = `<span class="text-[10px] text-slate-400 font-mono">(${msg.senderClass || '10A'} • SBD: ${msg.senderSbd || '--'})</span>`;
    }

    let bubbleStyle = '';
    if (isSelf) {
      bubbleStyle = 'bg-gradient-to-r from-indigo-600 to-blue-600 text-white rounded-2xl rounded-tr-xs shadow-md';
    } else if (isProctor) {
      bubbleStyle = 'bg-gradient-to-r from-purple-900/90 to-indigo-900/90 border border-purple-400 text-purple-100 rounded-2xl rounded-tl-xs shadow-md';
    } else {
      bubbleStyle = 'bg-slate-800 border border-slate-700 text-slate-100 rounded-2xl rounded-tl-xs shadow-sm';
    }

    msgDiv.innerHTML = `
      <div class="flex items-center gap-1.5 mb-1 px-1 text-[11px]">
        <span class="font-bold ${isSelf ? 'text-indigo-400' : (isProctor ? 'text-amber-400' : 'text-slate-300')}">
          ${isSelf ? 'Tôi' : escapeHtml(msg.senderName)}
        </span>
        ${roleBadge}
        <span class="text-[10px] text-slate-400 ml-1 font-mono">${msg.time || ''}</span>
      </div>
      <div class="max-w-[85%] px-3.5 py-2 text-xs leading-relaxed break-words ${bubbleStyle}">
        ${escapeHtml(msg.text)}
      </div>
    `;

    list.appendChild(msgDiv);
    list.scrollTop = list.scrollHeight;
  }

  function renderAllChatMessages() {
    const list = document.getElementById('roomChatMessageList');
    if (!list) return;
    list.innerHTML = '';

    if (!proctorState.chatMessages || proctorState.chatMessages.length === 0) {
      list.innerHTML = `
        <div class="chat-empty-notice text-center py-10 text-slate-400 text-xs">
          <i data-lucide="message-square" class="w-8 h-8 mx-auto mb-2 text-slate-500"></i>
          Chưa có tin nhắn nào trong phòng thi.<br>
          Gửi tin nhắn để trao đổi cùng bạn bè & Giám thị!
        </div>
      `;
      if (window.lucide) window.lucide.createIcons({ root: list });
      return;
    }

    proctorState.chatMessages.forEach(m => {
      renderChatMessageElement(m, m.senderId === proctorState.myInfo.id);
    });
    list.scrollTop = list.scrollHeight;
  }

  function updateChatBadges() {
    const count = proctorState.unreadChatCount || 0;
    const badge1 = document.getElementById('roomChatUnreadBadge');
    if (badge1) {
      if (count > 0) {
        badge1.innerText = count > 99 ? '99+' : count;
        badge1.classList.remove('hidden');
      } else {
        badge1.classList.add('hidden');
      }
    }
    const badge2 = document.getElementById('proctorBarChatUnread');
    if (badge2) {
      badge2.innerText = count;
    }
  }

  function updateChatMuteUI() {
    const isMuted = proctorState.isChatMuted;
    const input = document.getElementById('roomChatTextInput');
    const sendBtn = document.getElementById('roomChatSendBtn');
    const mutedNotice = document.getElementById('roomChatMutedNotice');
    const toggleMuteBtn = document.getElementById('proctorMuteChatToggleBtn');

    if (proctorState.role === 'candidate') {
      if (input) {
        input.disabled = isMuted;
        input.placeholder = isMuted ? "🔇 Giám thị đã khóa chat trong phòng thi" : "Nhập tin nhắn trao đổi...";
      }
      if (sendBtn) sendBtn.disabled = isMuted;
      if (mutedNotice) {
        if (isMuted) mutedNotice.classList.remove('hidden');
        else mutedNotice.classList.add('hidden');
      }
    } else {
      if (input) {
        input.disabled = false;
        input.placeholder = isMuted ? "Gửi thông báo (Thí sinh đang bị cấm chat)..." : "Nhập tin nhắn phát tới phòng...";
      }
      if (sendBtn) sendBtn.disabled = false;
      if (mutedNotice) {
        if (isMuted) {
          mutedNotice.classList.remove('hidden');
          mutedNotice.innerHTML = `<i data-lucide="lock" class="w-3.5 h-3.5"></i><span>BẠN ĐANG CẤM THÍ SINH CHAT TRONG PHÒNG THI</span>`;
        } else {
          mutedNotice.classList.add('hidden');
        }
      }
    }

    if (toggleMuteBtn && proctorState.role === 'proctor') {
      toggleMuteBtn.classList.remove('hidden');
      if (isMuted) {
        toggleMuteBtn.innerHTML = `
          <i data-lucide="unlock" class="w-3.5 h-3.5 text-emerald-300"></i>
          <span>Mở Chat</span>
        `;
        toggleMuteBtn.className = "px-2.5 py-1 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-bold flex items-center gap-1 transition cursor-pointer";
      } else {
        toggleMuteBtn.innerHTML = `
          <i data-lucide="lock" class="w-3.5 h-3.5 text-rose-300"></i>
          <span>Cấm Chat</span>
        `;
        toggleMuteBtn.className = "px-2.5 py-1 bg-rose-600/80 hover:bg-rose-600 text-white rounded-lg text-xs font-bold flex items-center gap-1 transition cursor-pointer";
      }
      if (window.lucide) window.lucide.createIcons({ root: toggleMuteBtn });
    }
  }

  function playMessageChime() {
    try {
      playAudioTone(880, 'sine', 0.08);
      setTimeout(() => playAudioTone(1174, 'sine', 0.1), 80);
    } catch (e) {}
  }

  // PROCTOR HOST ACTIONS
  // -------------------------------------------------------------
  
  // Mobile & Tab wake-up sync hook
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && proctorState.roomCode) {
      const ntfyOn = proctorState.role === 'proctor' || proctorState.ntfyFallback;
      if (ntfyOn && (!proctorState.eventSource || proctorState.eventSource.readyState === 2)) {
        setupCloudRelay(proctorState.roomCode);
      }
      if (ntfyOn) pollCloudRelay(cleanRoomCode(proctorState.roomCode));
      ensureSupaRelay();

      if (proctorState.role === 'candidate' && proctorState.myInfo.status === 'waiting') {
        broadcastMessage('CANDIDATE_JOIN', {
          id: proctorState.myInfo.id,
          name: proctorState.myInfo.name,
          className: proctorState.myInfo.className,
          sbd: proctorState.myInfo.sbd,
          examCode: proctorState.myInfo.examCode
        });
      } else if (proctorState.role === 'proctor' && proctorState.hostInfo.status === 'waiting') {
        broadcastMessage('PROCTOR_ROOM_ALIVE', {
          hostName: proctorState.hostInfo.name,
          subject: proctorState.hostInfo.subject,
          durationMinutes: proctorState.hostInfo.durationMinutes,
          status: proctorState.hostInfo.status
        });
      }
    }
  });

  // ----- Giám thị: nhịp báo phòng, đồng hồ theo mốc kết thúc, lưu trạng thái để tải lại trang không mất phòng -----
  function startHostPresence() {
    if (proctorState.proctorPresenceTimer) clearInterval(proctorState.proctorPresenceTimer);
    let tick = 0;
    proctorState.proctorPresenceTimer = setInterval(() => {
      if (proctorState.role !== 'proctor') return;
      tick++;
      if (proctorState.hostInfo.status === 'waiting') broadcastMessage('PROCTOR_ROOM_ALIVE', roomAlivePayload());
      // Đánh dấu thí sinh mất tín hiệu (không có tin nào trong 45 giây khi đang thi)
      if (tick % 5 === 0) {
        let changed = false;
        const now = Date.now();
        Object.values(proctorState.candidates).forEach(c => {
          const off = (c.status === 'taking' || c.status === 'waiting') && now - (c.lastSeen || 0) > 45000;
          if (off !== !!c.offline) { c.offline = off; changed = true; }
        });
        if (changed) updateProctorUI();
      }
    }, 3000);
  }
  function startHostTimer(endAt, totalSeconds) {
    proctorState.timer.endAt = endAt;
    proctorState.timer.totalSeconds = totalSeconds || proctorState.timer.totalSeconds || proctorState.hostInfo.durationMinutes * 60;
    const calc = () => Math.max(0, Math.round((proctorState.timer.endAt - Date.now()) / 1000));
    proctorState.timer.remainingSeconds = calc();
    updateProctorTimerDisplay();
    if (proctorState.timer.intervalId) clearInterval(proctorState.timer.intervalId);
    let lastSync = 0;
    proctorState.timer.intervalId = setInterval(() => {
      const rem = calc();
      proctorState.timer.remainingSeconds = rem;
      updateProctorTimerDisplay();
      if (rem > 0) {
        if (Date.now() - lastSync >= 15000) {
          lastSync = Date.now();
          broadcastMessage('PROCTOR_TIMER_SYNC', { remainingSeconds: rem, totalSeconds: proctorState.timer.totalSeconds });
        }
      } else {
        clearInterval(proctorState.timer.intervalId);
        proctorState.timer.intervalId = null;
        addLog("Hết giờ làm bài phòng thi!", 'alert');
        broadcastMessage('PROCTOR_FORCE_SUBMIT');
        saveHostState();
      }
    }, 1000);
  }
  let hostSaveTimer = null;
  function saveHostState() {
    if (proctorState.role !== 'proctor' || !proctorState.roomCode) return;
    if (hostSaveTimer) return;
    hostSaveTimer = setTimeout(() => {
      hostSaveTimer = null;
      try {
        const key = 'omr_host_room_' + cleanRoomCode(proctorState.roomCode);
        const cands = {};
        Object.values(proctorState.candidates).forEach(c => {
          cands[c.id] = Object.assign({}, c, { activity: (c.activity || []).slice(-80) });
        });
        localStorage.setItem(key, JSON.stringify({
          t: Date.now(), roomCode: proctorState.roomCode, hostId: proctorState.myInfo.id,
          hostInfo: proctorState.hostInfo, candidates: cands, logs: proctorState.logs.slice(0, 40),
          isLocked: !!proctorState.isLocked, timerEndAt: proctorState.timer.endAt || null, timerTotal: proctorState.timer.totalSeconds || null
        }));
        localStorage.setItem('omr_host_room_last', key);
      } catch (e) {
        console.warn('[Proctor] Không lưu được trạng thái phòng:', e);
      }
    }, 800);
  }
  function readSavedHostRoom() {
    try {
      const key = localStorage.getItem('omr_host_room_last');
      if (!key) return null;
      const s = JSON.parse(localStorage.getItem(key) || 'null');
      if (!s || !s.roomCode || Date.now() - (s.t || 0) > 6 * 3600 * 1000) return null;
      if (s.hostInfo && s.hostInfo.status === 'ended') return null;
      return s;
    } catch (e) { return null; }
  }

  window.Proctor = {
    // Start creating a room (Teachers & Admin ONLY)
    createRoom(options) {
      if (window.CloudAuth && typeof window.CloudAuth.checkGate === 'function' && !window.CloudAuth.checkGate('proctorCreate', 'Tạo Phòng thi Giám thị (Chỉ dành cho Giáo viên)')) {
        return false;
      }
      const resume = options.resumeState || null;
      const roomCode = (resume && resume.roomCode) || options.roomCode || generateRoomCode();
      resetSecurityPins();
      pruneOldRoomKeys();
      useRoomSigningKeys('omr_sig_host_' + cleanRoomCode(roomCode));
      proctorState.role = 'proctor';
      proctorState.roomCode = roomCode;
      if (resume && resume.hostId && SAFE_ID_RE.test(resume.hostId)) proctorState.myInfo.id = resume.hostId;
      proctorState.hostInfo = resume ? Object.assign({}, resume.hostInfo) : {
        name: options.hostName || "Giám thị Hội đồng",
        subject: options.subject || "math",
        durationMinutes: parseInt(options.durationMinutes) || (options.subject === 'english' ? 40 : (options.subject === 'physics' || options.subject === 'literature' ? 45 : 90)),
        codeMode: options.codeMode || "random",
        specificCode: options.specificCode || "",
        integrity: ['off', 'record', 'strict3', 'strict5'].indexOf(options.integrity) >= 0 ? options.integrity : 'record',
        classId: options.classId || "",
        className: options.className || "",
        status: "waiting"
      };

      if (resume) {
        proctorState.candidates = resume.candidates || {};
        proctorState.logs = Array.isArray(resume.logs) ? resume.logs : [];
        proctorState.isLocked = !!resume.isLocked;
        Object.values(proctorState.candidates).forEach(c => { c.lastSeen = Date.now(); });
      }
      ensureMockExamsFor(proctorState.hostInfo.specificCode);
      setupDualChannels(roomCode, true);

      // Open Proctor Dashboard
      showProctorDashboard();
      if (resume) {
        addLog(`Đã khôi phục phòng thi <b>${roomCode}</b> sau khi tải lại trang (${Object.keys(proctorState.candidates).length} thí sinh).`, 'start');
        if (proctorState.hostInfo.status === 'in_progress' && resume.timerEndAt) {
          startHostTimer(resume.timerEndAt, resume.timerTotal);
        }
        updateProctorUI();
        broadcastMessage('PROCTOR_ROOM_ALIVE', roomAlivePayload());
        startHostPresence();
        return true;
      }
      const subLabel = proctorState.hostInfo.subject === 'english' ? 'Tiếng Anh 10 (Unit 4-5)' : (proctorState.hostInfo.subject === 'physics' ? 'Vật lí 10' : (proctorState.hostInfo.subject === 'chemistry' ? 'Hóa học 10' : (proctorState.hostInfo.subject === 'biology' ? 'Sinh học 10' : (proctorState.hostInfo.subject === 'literature' ? 'Ngữ văn 10 (KTTX 4)' : 'Toán 10'))));
      addLog(`Phòng thi <b>${roomCode}</b> đã được khởi tạo bởi <b>${proctorState.hostInfo.name}</b>. Môn: <b>${subLabel}</b>.`);
      updateProctorUI();

      // Immediately announce room alive so any waiting candidates respond
      broadcastMessage('PROCTOR_ROOM_ALIVE', {
        hostName: proctorState.hostInfo.name,
        subject: proctorState.hostInfo.subject,
        durationMinutes: proctorState.hostInfo.durationMinutes,
        status: proctorState.hostInfo.status,
        codeMode: proctorState.hostInfo.codeMode,
        specificCode: proctorState.hostInfo.specificCode,
        timestamp: Date.now()
      });

      startHostPresence();
      saveHostState();
      return true;
    },

    // Khôi phục phòng thi của giám thị sau khi tải lại trang
    getSavedHostRoom() { return readSavedHostRoom(); },
    resumeHostRoom() {
      const saved = readSavedHostRoom();
      if (!saved) return false;
      return this.createRoom({ resumeState: saved });
    },
    discardSavedHostRoom() {
      try { const k = localStorage.getItem('omr_host_room_last'); if (k) localStorage.removeItem(k); localStorage.removeItem('omr_host_room_last'); } catch (e) {}
    },

    // Candidate joins an existing room
    // Thí sinh KHÔNG tự mở đề được: chỉ vào bài khi giám thị đã phát hiệu lệnh/duyệt
    forceStartCandidateExam() {
      if (proctorState.role !== 'candidate') return;
      if (proctorState.admitted && proctorState.hostInfo.status === 'in_progress' && proctorState.myInfo.status !== 'taking' && proctorState.myInfo.status !== 'submitted') {
        startCandidateExam();
      } else {
        showFloatingToast('⏳ Chờ giám thị phát hiệu lệnh bắt đầu làm bài.', 'info');
      }
    },

    joinRoom(options) {
      if (window.CloudAuth && typeof window.CloudAuth.checkGate === 'function' && !window.CloudAuth.checkGate('proctorRooms', 'Tham gia Phòng thi Trực tuyến')) {
        return;
      }
      const roomCode = formatRoomCode(options.roomCode);
      if (!roomCode) {
        showFloatingToast("Vui lòng nhập Mã phòng thi!");
        return;
      }

      const clean = cleanRoomCode(roomCode);
      if (sessionStorage.getItem('omr_locked_room_' + clean)) {
        alert("⛔ BẠN KHÔNG THỂ VÀO LẠI PHÒNG THI NÀY!\nBạn đã hoàn thành hoặc đã bị thu hồi bài thi trong phòng thi này.");
        return;
      }

      resetSecurityPins();
      pruneOldRoomKeys();
      proctorState.role = 'candidate';
      proctorState.roomCode = roomCode;
      proctorState.admitted = false;
      proctorState.member = false;
      proctorState.myInfo.status = 'waiting';
      proctorState.myInfo.name = options.name || "Thí sinh";
      proctorState.myInfo.className = options.className || "10A";
      // Vào lại cùng phòng trên cùng máy (tải lại trang, mất mạng, đổi Wi-Fi): giữ nguyên mã thí sinh, SBD, mã đề và khóa ký
      // để giám thị nhận ra và cho làm tiếp (phòng đã khóa vẫn vào lại được).
      let prev = null;
      try { prev = JSON.parse(localStorage.getItem('omr_room_me_' + clean) || 'null'); } catch (e) {}
      const norm = v => String(v || '').trim().toLowerCase().replace(/\s+/g, ' ');
      if (prev && prev.id && SAFE_ID_RE.test(prev.id) && norm(prev.name) === norm(proctorState.myInfo.name)) {
        proctorState.myInfo.id = prev.id;
        proctorState.myInfo.sbd = prev.sbd || proctorState.myInfo.sbd;
        proctorState.myInfo.examCode = prev.examCode || '';
        proctorState.isRejoin = true;
      } else {
        proctorState.isRejoin = false;
        try { localStorage.removeItem('omr_room_ans_' + clean); } catch (e) {}
      }
      proctorState.myInfo.sbd = options.sbd || proctorState.myInfo.sbd || (Math.floor(100000 + Math.random() * 900000).toString());
      useRoomSigningKeys('omr_sig_cand_' + clean + '_' + proctorState.myInfo.id);
      saveCandidateIdentity();

      setupDualChannels(roomCode, false);

      // Show Waiting Room modal
      showWaitingRoomModal();

      // Initial announcement burst
      setTimeout(() => {
        broadcastMessage('CANDIDATE_JOIN', candidateIdentity());
      }, 300);

      // UNSTOPPABLE HEARTBEAT: Announce every 2.5s while waiting in room!
      // Guarantees that whether host arrives first or second, candidate is immediately seen!
      if (proctorState.candidateHeartbeatTimer) clearInterval(proctorState.candidateHeartbeatTimer);
      proctorState.candidateHeartbeatTimer = setInterval(() => {
        if (proctorState.role === 'candidate' && proctorState.myInfo.status !== 'taking' && proctorState.myInfo.status !== 'submitted') {
          broadcastMessage('CANDIDATE_JOIN', {
            id: proctorState.myInfo.id,
            name: proctorState.myInfo.name,
            className: proctorState.myInfo.className,
            sbd: proctorState.myInfo.sbd,
            examCode: proctorState.myInfo.examCode
          });

          // Also retry connecting to host peer if not connected
          if (!proctorState.peerConnections['host']) {
            connectToHostPeer('omr_host_' + cleanRoomCode(proctorState.roomCode));
          }
        } else {
          clearInterval(proctorState.candidateHeartbeatTimer);
        }
      }, 2500);
    },

    // Proctor issues Exam Start
    startExam() {
      if (proctorState.role !== 'proctor') return;
      const count = Object.keys(proctorState.candidates).length;
      if (count === 0) {
        if (!confirm("Hiện chưa có thí sinh nào trong phòng! Bạn vẫn muốn phát hiệu lệnh bắt đầu thi chứ?")) {
          return;
        }
      }

      proctorState.hostInfo.status = 'in_progress';
      proctorState.isLocked = true;
      proctorState.timer.totalSeconds = proctorState.hostInfo.durationMinutes * 60;
      proctorState.timer.remainingSeconds = proctorState.timer.totalSeconds;
      ensureMockExamsFor(proctorState.hostInfo.specificCode);

      // INSTANT FIX: Immediately transition all waiting candidates to 'taking' at 0s latency!
      Object.values(proctorState.candidates).forEach(c => {
        if (c.status === 'waiting') {
          c.status = 'taking';
        }
      });
      updateProctorUI();

      // Đồng hồ giám thị tính theo mốc kết thúc (không trôi khi tab chạy nền)
      startHostTimer(Date.now() + proctorState.timer.totalSeconds * 1000, proctorState.timer.totalSeconds);
      saveHostState();

      // Broadcast start signal (triple burst across 1.5s to guarantee delivery over Wi-Fi/4G)
      const startPayload = {
        durationMinutes: proctorState.hostInfo.durationMinutes,
        timestamp: Date.now(),
        examCode: proctorState.hostInfo.specificCode || '2999',
        subject: proctorState.hostInfo.subject,
        status: 'in_progress',
        integrity: proctorState.hostInfo.integrity || 'record',
        // Chỉ thí sinh có trong danh sách của giám thị mới được mở đề (máy đang chờ duyệt thì không)
        ids: Object.keys(proctorState.candidates).slice(0, 120)
      };
      broadcastMessage('PROCTOR_START_EXAM', startPayload);
      setTimeout(() => { broadcastMessage('PROCTOR_START_EXAM', startPayload); }, 500);
      setTimeout(() => { broadcastMessage('PROCTOR_START_EXAM', startPayload); }, 1400);

      addLog(`Giám thị đã phát hiệu lệnh bắt đầu làm bài cho toàn phòng thi!`, 'start');
      playStartChime();
      updateProctorUI();
    },

    // Proctor broadcasts announcement
    broadcastAnnouncement(customMsg = null) {
      if (proctorState.role !== 'proctor') return;
      const msg = customMsg || prompt("Nhập nội dung thông báo gửi đến toàn bộ thí sinh trong phòng:", "Còn 10 phút nữa hết giờ! Các bạn kiểm tra kỹ phiếu tô OMR.");
      if (!msg) return;

      broadcastMessage('PROCTOR_ANNOUNCEMENT', {
        message: msg,
        hostName: proctorState.hostInfo.name
      });

      addLog(`Đã phát loa thông báo: <i>"${msg}"</i>`);
      showFloatingToast("Đã gửi thông báo đến toàn bộ thí sinh trong phòng!");
    },

    // Proctor adds extra time (+5 or +10 mins)
    addExtraTime(minutes = 5) {
      if (proctorState.role !== 'proctor') return;
      const seconds = minutes * 60;
      proctorState.timer.remainingSeconds += seconds;
      proctorState.timer.totalSeconds += seconds;
      if (proctorState.timer.endAt) proctorState.timer.endAt += seconds * 1000;
      updateProctorTimerDisplay();
      saveHostState();

      broadcastMessage('PROCTOR_ADD_TIME', { seconds });
      addLog(`Giám thị đã cộng thêm <b>+${minutes} phút</b> làm bài cho toàn phòng.`);
      showFloatingToast(`Đã cộng thêm ${minutes} phút làm bài cho toàn phòng!`);
    },

    // Proctor forces submit
    forceSubmitAll() {
      if (proctorState.role !== 'proctor') return;
      if (!confirm("Bạn có chắc chắn muốn thu bài thi của toàn bộ thí sinh ngay lập tức?")) return;

      broadcastMessage('PROCTOR_FORCE_SUBMIT');
      addLog("Giám thị đã phát lệnh thu bài cưỡng chế toàn phòng.", 'alert');
      showFloatingToast("Đã gửi lệnh thu bài đến tất cả thí sinh!");
    },

    // Proctor kicks a candidate
    kickCandidate(id) {
      if (proctorState.role !== 'proctor') return;
      const cand = proctorState.candidates[id];
      if (!cand) return;
      if (!confirm(`Bạn có chắc chắn muốn mời thí sinh "${cand.name}" ra khỏi phòng thi?`)) return;

      broadcastMessage('PROCTOR_KICK', { candidateId: id });
      delete proctorState.candidates[id];
      addLog(`Giám thị đã mời thí sinh <b>${cand.name}</b> ra khỏi phòng thi.`);
      updateProctorUI();
    },

    // Export CSV of exam results
    exportResultsCsv() {
      const candidates = Object.values(proctorState.candidates);
      if (candidates.length === 0) {
        showFloatingToast("Chưa có dữ liệu thí sinh để xuất bảng điểm!");
        return;
      }

      // Sort by score descending, then by timeUsed
      const sorted = [...candidates].sort((a, b) => {
        const scoreA = a.score !== null ? a.score : -1;
        const scoreB = b.score !== null ? b.score : -1;
        if (scoreB !== scoreA) return scoreB - scoreA;
        return (a.timeUsedSeconds || 99999) - (b.timeUsedSeconds || 99999);
      });

      let csv = "\uFEFF"; // UTF-8 BOM for Excel Vietnamese support
      csv += "Hạng,Họ và tên,Lớp,Số báo danh,Mã đề,Điểm Phần I,Điểm Phần II,Điểm Phần III,Tổng điểm (10.0),Thời gian làm bài,Số lần rời màn hình (Vi phạm),Trạng thái\n";

      sorted.forEach((c, idx) => {
        const rank = idx + 1;
        const p1 = c.results ? c.results.p1Score.toFixed(2) : "--";
        const p2 = c.results ? c.results.p2Score.toFixed(2) : "--";
        const p3 = c.results ? c.results.p3Score.toFixed(2) : "--";
        const total = c.score !== null ? c.score.toFixed(2) : "--";
        const mins = c.timeUsedSeconds ? Math.floor(c.timeUsedSeconds / 60) + "p" + (c.timeUsedSeconds % 60) + "s" : "--";
        const statusText = c.status === 'submitted' ? 'Đã nộp bài' : (c.status === 'taking' ? 'Đang làm bài' : 'Chưa nộp');

        csv += [rank, c.name, c.className, c.sbd, c.examCode, p1, p2, p3, total, mins, c.tabViolations, statusText].map(csvCell).join(',') + "\n";
      });

      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', `Bang_Diem_PhongThi_${proctorState.roomCode}_${Date.now()}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    },

    // Candidate notifies progress
    notifyProgress(answered, total, pct, answersSummary = null) {
      if (proctorState.role !== 'candidate' || proctorState.myInfo.status === 'submitted') return;
      // Lưu bài làm trên máy để tải lại trang không mất bài
      if (answersSummary && proctorState.roomCode) {
        try {
          localStorage.setItem(roomKey('omr_room_ans_'), JSON.stringify({ t: Date.now(), examCode: proctorState.myInfo.examCode, answers: answersSummary }));
        } catch (e) {}
      }
      // Gộp tin: tối đa 1 tin/1,2 giây/thí sinh (tô liên tục không làm nghẽn kênh), luôn gửi bản mới nhất
      proctorState.pendingProgress = Object.assign(candidateIdentity(), { answered, total, pct, answersSummary, vis: document.visibilityState });
      const flush = () => {
        proctorState.progressTimer = null;
        const p = proctorState.pendingProgress;
        if (!p) return;
        proctorState.pendingProgress = null;
        proctorState.lastProgressAt = Date.now();
        broadcastMessage('CANDIDATE_PROGRESS', p);
      };
      if (proctorState.progressTimer) return;
      const wait = Math.max(0, 1200 - (Date.now() - (proctorState.lastProgressAt || 0)));
      proctorState.progressTimer = setTimeout(flush, wait);
    },

    // Giám thị duyệt thí sinh vào muộn
    approveLateJoin(id) {
      if (proctorState.role !== 'proctor') return;
      const p = proctorState.pendingAdmit && proctorState.pendingAdmit[id];
      if (!p) return;
      delete proctorState.pendingAdmit[id];
      const inProg = proctorState.hostInfo.status === 'in_progress';
      const code = proctorState.hostInfo.codeMode === 'same' && proctorState.hostInfo.specificCode ? proctorState.hostInfo.specificCode : pickRandomExamCode(proctorState.hostInfo.subject);
      const total = { english: 40, physics: 25, chemistry: 55, biology: 50, literature: 2 }[proctorState.hostInfo.subject] || 22;
      proctorState.candidates[id] = {
        id, name: p.name, className: p.className || '10A', sbd: p.sbd || '', examCode: code,
        status: inProg ? 'taking' : 'waiting', progress: { answered: 0, total, pct: 0 }, tabViolations: 0, violationLogs: [],
        score: null, details: null, joinedAt: new Date().toLocaleTimeString('vi-VN'), lastSeen: Date.now(), lateAdmitted: true, lastWelcome: Date.now()
      };
      addLog(`Đã cho <b>${p.name}</b> vào thi${inProg ? ' muộn' : ''}. Mã đề: <b>${code}</b>`, 'start');
      broadcastMessage('PROCTOR_WELCOME', {
        candidateId: id,
        hostName: proctorState.hostInfo.name,
        subject: proctorState.hostInfo.subject,
        durationMinutes: proctorState.hostInfo.durationMinutes,
        examCode: code,
        status: proctorState.hostInfo.status,
        integrity: proctorState.hostInfo.integrity || 'record',
        remainingSeconds: inProg ? proctorState.timer.remainingSeconds : null,
        candidatesList: getCandidateListSummary().slice(0, 60)
      });
      updatePendingBar();
      updateProctorUI();
    },
    rejectLateJoin(id) {
      if (proctorState.role !== 'proctor') return;
      const p = proctorState.pendingAdmit && proctorState.pendingAdmit[id];
      if (!p) return;
      delete proctorState.pendingAdmit[id];
      proctorState.rejectedIds = proctorState.rejectedIds || {};
      proctorState.rejectedIds[id] = true;
      broadcastMessage('PROCTOR_JOIN_REJECTED', { candidateId: id, reason: 'Giám thị không cho vào phòng thi.' });
      addLog(`Đã từ chối <b>${p.name}</b> vào phòng.`);
      updatePendingBar();
    },

    // Giám thị cho thí sinh vào lại từ máy khác: chuyển hồ sơ cũ sang máy mới, gửi kèm bài đang làm
    approveRejoin(newId) {
      if (proctorState.role !== 'proctor') return;
      const req = proctorState.pendingRejoin && proctorState.pendingRejoin[newId];
      if (!req) return;
      const old = proctorState.candidates[req.targetId];
      delete proctorState.pendingRejoin[newId];
      if (!old) return;
      delete proctorState.candidates[old.id];
      old.id = newId;
      old.status = proctorState.hostInfo.status === 'in_progress' ? 'taking' : 'waiting';
      old.lastSeen = Date.now();
      old.offline = false;
      old.lastWelcome = Date.now();
      proctorState.candidates[newId] = old;
      addLog(`Đã cho <b>${old.name}</b> vào lại phòng từ máy mới, tiếp tục mã đề <b>${old.examCode}</b>.`, 'start');
      broadcastMessage('PROCTOR_WELCOME', {
        candidateId: newId,
        hostName: proctorState.hostInfo.name,
        subject: proctorState.hostInfo.subject,
        durationMinutes: proctorState.hostInfo.durationMinutes,
        examCode: old.examCode,
        status: proctorState.hostInfo.status,
        remainingSeconds: proctorState.hostInfo.status === 'in_progress' ? proctorState.timer.remainingSeconds : null,
        resumeAnswers: old.answersSummary || null,
        candidatesList: getCandidateListSummary().slice(0, 60)
      });
      updateProctorUI();
    },

    // Proctor opens candidate inspector
    inspectCandidate(id) {
      const cand = proctorState.candidates[id];
      if (!cand) return;
      proctorState.inspectingCandidateId = id;
      const modal = document.getElementById('candidateDetailModal');
      if (modal) {
        modal.classList.remove('hidden');
        modal.classList.add('flex');
      }
      renderCandidateDetailModalContent(cand);
    },

    // Ảnh chụp trạng thái phòng (chỉ đọc, dùng cho kiểm thử/gỡ lỗi)
    getState() {
      return JSON.parse(JSON.stringify({ role: proctorState.role, roomCode: proctorState.roomCode, hostInfo: proctorState.hostInfo, candidates: proctorState.candidates, myInfo: proctorState.myInfo, isLocked: proctorState.isLocked, timer: proctorState.timer }));
    },
    getRoomCode() {
      return proctorState.roomCode || '';
    },


    // Manual Room Lock Toggle by Proctor
    toggleChatBox() {
      const win = document.getElementById('roomChatWindow');
      if (!win) return;
      if (win.classList.contains('hidden')) {
        this.openChatBox();
      } else {
        this.closeChatBox();
      }
    },

    openChatBox() {
      const win = document.getElementById('roomChatWindow');
      if (!win) return;
      win.classList.remove('hidden');
      win.classList.add('flex');
      proctorState.isChatOpen = true;
      proctorState.unreadChatCount = 0;
      updateChatBadges();
      renderAllChatMessages();
      updateChatMuteUI();

      const titleCode = document.getElementById('chatRoomCodeTitle');
      if (titleCode) titleCode.innerText = proctorState.roomCode || '--';

      const toggleMuteBtn = document.getElementById('proctorMuteChatToggleBtn');
      if (toggleMuteBtn) {
        if (proctorState.role === 'proctor') toggleMuteBtn.classList.remove('hidden');
        else toggleMuteBtn.classList.add('hidden');
      }

      const input = document.getElementById('roomChatTextInput');
      if (input && !input.disabled) input.focus();
      if (window.lucide) window.lucide.createIcons({ root: win });
    },

    closeChatBox() {
      const win = document.getElementById('roomChatWindow');
      if (!win) return;
      win.classList.add('hidden');
      win.classList.remove('flex');
      proctorState.isChatOpen = false;
    },

    toggleChatMute() {
      if (proctorState.role !== 'proctor') return;
      proctorState.isChatMuted = !proctorState.isChatMuted;
      broadcastMessage('PROCTOR_CHAT_MUTE', {
        isMuted: proctorState.isChatMuted,
        hostName: proctorState.hostInfo.name || 'Giám thị'
      });
      updateChatMuteUI();
      addLog(proctorState.isChatMuted 
        ? `<span class="text-rose-400 font-bold">🔒 [CẤM CHAT]</span> Giám thị đã KHÓA tính năng chat toàn phòng thi.` 
        : `<span class="text-emerald-400 font-bold">🔓 [MỞ CHAT]</span> Giám thị đã MỞ LẠI tính năng chat phòng thi.`, 'chat');
      showFloatingToast(proctorState.isChatMuted ? "Đã CẤM thí sinh chat trong phòng thi!" : "Đã MỞ LẠI chat cho thí sinh trong phòng thi!");
    },

    sendChatMessage(text) {
      if (!text || !text.trim()) return;
      if (proctorState.role === 'candidate' && proctorState.isChatMuted) {
        showFloatingToast("🔇 Giám thị đã khóa tính năng chat trong phòng thi!");
        return;
      }

      const chatMsg = {
        id: 'msg_' + Date.now() + '_' + Math.random().toString(36).substr(2, 6),
        senderId: proctorState.myInfo.id,
        senderName: proctorState.role === 'proctor' ? (proctorState.hostInfo.name || 'Giám thị') : proctorState.myInfo.name,
        senderRole: proctorState.role,
        senderSbd: proctorState.role === 'candidate' ? proctorState.myInfo.sbd : '',
        senderClass: proctorState.role === 'candidate' ? proctorState.myInfo.className : '',
        text: text.trim(),
        time: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }),
        timestamp: Date.now()
      };

      broadcastMessage('CHAT_MESSAGE', chatMsg);
      appendChatMessage(chatMsg, true);

      const input = document.getElementById('roomChatTextInput');
      if (input) {
        input.value = '';
        input.focus();
      }
    },

    notifySpeedAnomaly(data) {
      if (proctorState.role !== 'candidate') return;
      broadcastMessage('CANDIDATE_SPEED_ANOMALY', {
        id: proctorState.myInfo.id,
        name: proctorState.myInfo.name,
        className: proctorState.myInfo.className,
        sbd: proctorState.myInfo.sbd,
        examCode: proctorState.myInfo.examCode,
        qid: data.qid,
        answer: data.answer,
        elapsedSecs: data.elapsedSecs,
        deltaSecs: data.deltaSecs,
        timestamp: new Date().toLocaleTimeString('vi-VN')
      });
    },

    toggleRoomLock() {
      if (proctorState.role !== 'proctor') return;
      proctorState.isLocked = !proctorState.isLocked;
      const statusText = proctorState.isLocked ? "ĐÃ KHÓA (Không cho thí sinh vào nữa)" : "ĐÃ MỞ KHÓA (Cho phép thí sinh vào)";
      addLog(`Giám thị đã chuyển trạng thái phòng: <b>${statusText}</b>`);
      showFloatingToast(`Phòng thi: ${statusText}`);
      updateProctorUI();
    },
    toggleShowKey() {
      proctorState.showKey = proctorState.showKey === false;
      renderRoomMatrix();
      const id = proctorState.inspectingCandidateId;
      if (id && proctorState.candidates[id]) renderCandidateDetailModalContent(proctorState.candidates[id]);
    },
    toggleRoomMatrix() {
      proctorState.matrixOpen = !proctorState.matrixOpen;
      renderRoomMatrix();
    },
    setMatrixSort(v) {
      proctorState.matrixSort = v === 'score' ? 'score' : 'join';
      renderRoomMatrix();
    },
    closeCandidateDetailModal() {
      proctorState.inspectingCandidateId = null;
      const modal = document.getElementById('candidateDetailModal');
      if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
      }
    },

    // Proctor sends private reminder
    sendPrivateNotice(id) {
      const cand = proctorState.candidates[id];
      if (!cand) return;
      const text = prompt(`Gửi nhắc nhở riêng cho thí sinh ${cand.name} (SBD: ${cand.sbd}):`, 'Giám thị nhắc nhở: Hãy tập trung làm bài và duy trì chế độ Toàn màn hình F11!');
      if (!text || !text.trim()) return;

      broadcastMessage('PROCTOR_PRIVATE_NOTICE', {
        candidateId: id,
        text: text.trim(),
        hostName: proctorState.hostInfo.name
      });
      addLog(`Đã gửi thông điệp nhắc nhở riêng tới <b>${cand.name}</b>: "${text.trim()}"`);
      showFloatingToast(`Đã gửi nhắc nhở tới ${cand.name}!`);
    },

    // Show Proctor Guide Modal
    showGuideModal() {
      const modal = document.getElementById('proctorGuideModal');
      if (modal) {
        modal.classList.remove('hidden');
        modal.classList.add('flex');
      }
    },

    // Candidate notifies cheating alert
    notifyViolation(type, count) {
      if (!window.OMR_ANTICHEAT_ENABLED) return;
      if (proctorState.role === 'candidate') {
        broadcastMessage('CANDIDATE_VIOLATION', {
          id: proctorState.myInfo.id,
          type,
          count,
          timestamp: new Date().toLocaleTimeString('vi-VN')
        });
      }
    },

    // Candidate notifies submission
    notifySubmit(results, timeUsedSeconds) {
      if (proctorState.role === 'candidate') {
        proctorState.myInfo.status = 'submitted';
        if (proctorState.progressTimer) { clearTimeout(proctorState.progressTimer); proctorState.progressTimer = null; proctorState.pendingProgress = null; }
        if (proctorState.roomCode) {
          sessionStorage.setItem('omr_locked_room_' + cleanRoomCode(proctorState.roomCode), 'true');
          try { localStorage.removeItem(roomKey('omr_room_ans_')); } catch (e) {}
          saveCandidateIdentity();
        }
        stopIntegrityGuard();
        let finalAnswers = null;
        try {
          const a = window.OMR_APP && window.OMR_APP.state && window.OMR_APP.state.answers;
          if (a) finalAnswers = { part1: a.part1 || {}, part2: a.part2 || {}, part3: a.part3 || {} };
        } catch (e) {}
        broadcastMessage('CANDIDATE_SUBMIT', {
          id: proctorState.myInfo.id,
          name: proctorState.myInfo.name,
          className: proctorState.myInfo.className,
          sbd: proctorState.myInfo.sbd,
          examCode: proctorState.myInfo.examCode,
          answers: finalAnswers,
          results,
          timeUsedSeconds
        });
      }
    },

    copyRoomCode() {
      navigator.clipboard.writeText(proctorState.roomCode).then(() => {
        showFloatingToast(`Đã sao chép Mã phòng: ${proctorState.roomCode}`);
      }).catch(() => {
        prompt("Mã phòng của bạn:", proctorState.roomCode);
      });
    },

    copyInviteLink() {
      const url = `${window.location.origin}${window.location.pathname}?room=${proctorState.roomCode}`;
      navigator.clipboard.writeText(url).then(() => {
        showFloatingToast(`Đã sao chép Link mời tham gia phòng thi:\n${url}`);
      }).catch(() => {
        prompt("Link mời tham gia:", url);
      });
    },

    exitRoom() {
      if (confirm("Bạn có chắc chắn muốn rời khỏi phòng thi và quay lại Trang chủ?")) {
        if (proctorState.role === 'candidate') {
          broadcastMessage('CANDIDATE_LEAVE', {
            id: proctorState.myInfo.id,
            name: proctorState.myInfo.name
          });
        } else if (proctorState.role === 'proctor') {
          // Giám thị chủ động rời phòng: không đề nghị khôi phục nữa
          this.discardSavedHostRoom();
        }
        // Đợi tin rời phòng gửi xong rồi mới chuyển trang
        setTimeout(() => { window.location.href = window.location.pathname; }, 350);
      }
    }
  };



  // Emergency Modal for Proctor when candidate is disqualified
  function showProctorEmergencyModal(title, messageHtml) {
    let modal = document.getElementById('proctorEmergencyAlertModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'proctorEmergencyAlertModal';
      modal.className = 'fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4';
      document.body.appendChild(modal);
    }
    modal.innerHTML = `
      <div class="bg-slate-900 border-2 border-rose-500 rounded-3xl max-w-md w-full p-6 text-white text-center shadow-2xl shadow-rose-950/60 animate-in zoom-in-95 duration-200">
        <div class="w-16 h-16 mx-auto mb-3 rounded-2xl bg-rose-500/20 text-rose-500 flex items-center justify-center border border-rose-500/50 animate-bounce">
          <i data-lucide="shield-alert" class="w-8 h-8"></i>
        </div>
        <span class="px-3 py-1 bg-rose-500/20 text-rose-300 rounded-full text-[11px] font-black uppercase tracking-wider inline-block mb-1">
          Báo Động Giám Thị Coi Thi
        </span>
        <h3 class="text-lg font-black text-rose-400 mt-1">${title}</h3>
        <div class="my-4 p-3.5 bg-slate-800/90 border border-slate-700 rounded-2xl text-xs text-slate-300 leading-relaxed text-left">
          ${messageHtml}
        </div>
        <button type="button" onclick="document.getElementById('proctorEmergencyAlertModal').remove()" 
                class="w-full py-3 bg-rose-600 hover:bg-rose-500 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl transition shadow-lg shadow-rose-600/30 cursor-pointer">
          ĐÃ TIẾP NHẬN & XÁC NHẬN
        </button>
      </div>
    `;
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  // ================= CANDIDATE LIVE INSPECTOR RENDERER =================
  function renderCandidateDetailModalContent(cand) {
    if (!cand) return;

    // Header info
    const nameEl = document.getElementById('inspectCandidateName');
    if (nameEl) nameEl.innerText = cand.name;

    const classEl = document.getElementById('inspectCandidateClass');
    if (classEl) classEl.innerText = cand.className || '--';

    const sbdEl = document.getElementById('inspectCandidateSbd');
    if (sbdEl) sbdEl.innerText = cand.sbd || '--';

    const codeEl = document.getElementById('inspectCandidateExamCode');
    if (codeEl) codeEl.innerText = cand.examCode || '--';

    const statusBadgeEl = document.getElementById('inspectCandidateStatusBadge');
    if (statusBadgeEl) {
      if (cand.status === 'submitted') {
        statusBadgeEl.innerHTML = `<span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">Đã nộp bài (${cand.score !== null ? cand.score.toFixed(2) + 'đ' : ''})</span>`;
      } else if (cand.status === 'taking') {
        statusBadgeEl.innerHTML = `<span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-500/20 text-blue-300 border border-blue-500/40 animate-pulse">Đang làm bài</span>`;
      } else {
        statusBadgeEl.innerHTML = `<span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-slate-500/20 text-slate-300 border border-slate-500/40">Phòng chờ</span>`;
      }
    }

    // Bind action buttons in inspector
    const noticeBtn = document.getElementById('inspectSendNoticeBtn');
    if (noticeBtn) {
      noticeBtn.onclick = () => window.Proctor.sendPrivateNotice(cand.id);
    }
    const kickBtn = document.getElementById('inspectKickBtn');
    if (kickBtn) {
      kickBtn.onclick = () => {
        window.Proctor.kickCandidate(cand.id);
        window.Proctor.closeCandidateDetailModal();
      };
    }

    // Body content
    const bodyEl = document.getElementById('candidateDetailBody');
    if (!bodyEl) return;
    const keepScroll = bodyEl.scrollTop;
    bodyEl.innerHTML = buildInspectorHtml(cand);
    bodyEl.scrollTop = keepScroll;
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      try { window.lucide.createIcons({ root: bodyEl }); } catch (e) { window.lucide.createIcons(); }
    }
  }

  // =====================================================================
  // SOI BÀI TRỰC TIẾP (giám thị): đáp án đang tô, đúng/sai tạm tính, diễn biến đổi đáp án, bài tự luận
  // =====================================================================
  function findExamByCode(code) {
    const c = String(code || '');
    if (!c) return null;
    const lists = [window.EXAM_DATA, window.PHYSICS_EXAM_DATA, window.CHEMISTRY_EXAM_DATA, window.BIOLOGY_EXAM_DATA, window.ENGLISH_EXAM_DATA, window.LITERATURE_EXAM_DATA];
    for (const l of lists) {
      if (!Array.isArray(l)) continue;
      const e = l.find(x => String(x.code) === c);
      if (e) return e;
    }
    return null;
  }
  function p3Str(v) {
    if (Array.isArray(v)) return v.map(x => (x == null ? '' : String(x).trim())).join('').trim();
    return String(v == null ? '' : v).trim();
  }
  function p3Match(u, t) {
    if (Array.isArray(t)) return t.some(x => p3Match(u, x));
    if (!u || t == null) return false;
    const a = String(u).trim().replace(',', '.');
    const b = String(t).trim().replace(',', '.');
    if (a === b) return true;
    const x = parseFloat(a), y = parseFloat(b);
    return !isNaN(x) && !isNaN(y) && Math.abs(x - y) < 1e-4;
  }
  function tfAnsMatches(choice, key) {
    if (choice === undefined || choice === null || choice === '') return null;
    const v = (choice === true || choice === 'true' || choice === 'T' || choice === 'Đ' || choice === 'D');
    return v === key;
  }
  // Điểm tạm tính phần trắc nghiệm theo đúng thang của đề (Phần II theo quy chế BGD)
  function liveScore(exam, sum) {
    if (!exam || !sum || !Array.isArray(exam.part1)) return null;
    const sc = exam.scoring || null;
    const p1List = exam.part1 || [], p2List = exam.part2 || [], p3List = exam.part3 || [];
    const p1per = sc ? Number(sc.p1) : (p1List.length === 6 ? 0.5 : 0.25);
    const p3per = sc ? Number(sc.p3) : (p3List.length === 3 ? 1.0 : 0.5);
    const perQ = sc ? Number(sc.p2PerQ || 1) : 1;
    const a1 = sum.part1 || {}, a2 = sum.part2 || {}, a3 = sum.part3 || {};
    let p1c = 0, p2pts = 0, p2c = 0, p3c = 0, done = 0;
    p1List.forEach(q => { if (a1[q.id]) { done++; if (a1[q.id] === q.answer) p1c++; } });
    p2List.forEach(q => {
      const qa = a2[q.id] || {};
      let n = 0;
      (q.statements || []).forEach(st => { if (tfAnsMatches(qa[st.id], st.answer)) n++; });
      p2c += n;
      if (Object.keys(qa).length) done++;
      if (!sc && p2List.length === 2) p2pts += n * 0.5;
      else p2pts += (n >= 4 ? 1 : n === 3 ? 0.5 : n === 2 ? 0.25 : n === 1 ? 0.1 : 0) * perQ;
    });
    p3List.forEach(q => { const u = p3Str(a3[q.id]); if (u) { done++; if (p3Match(u, q.accepted || q.answer)) p3c++; } });
    const r = v => Math.round(v * 100) / 100;
    const p1 = r(p1c * p1per), p2 = r(p2pts), p3 = r(p3c * p3per);
    return { p1, p2, p3, total: r(p1 + p2 + p3), p1c, p2c, p3c, done, n1: p1List.length, n2: p2List.length, n3: p3List.length };
  }
  function fmtScore(v) { return (Math.round(Number(v || 0) * 100) / 100).toFixed(2).replace('.', ','); }
  function secondsAgo(ts) {
    if (!ts) return '—';
    const d = Math.max(0, Math.round((Date.now() - ts) / 1000));
    if (d < 60) return d + ' giây trước';
    return Math.floor(d / 60) + ' phút trước';
  }
  function connState(c) {
    if (c.status === 'submitted' || c.status === 'disqualified') return { cls: 'done', text: 'Đã kết thúc' };
    if (c.status === 'disconnected') return { cls: 'off', text: 'Đã rời phòng' };
    if (c.offline) return { cls: 'off', text: 'Mất tín hiệu' };
    if (c.visible === false) return { cls: 'warn', text: 'Đang ẩn màn hình' };
    return { cls: 'on', text: 'Đang kết nối' };
  }
  function buildInspectorHtml(cand) {
    const exam = findExamByCode(cand.examCode);
    const sum = cand.answersSummary || {};
    const showKey = proctorState.showKey !== false;
    const live = liveScore(exam, sum);
    const conn = connState(cand);
    const changes = Object.values(cand.changeCount || {}).reduce((t, n) => t + n, 0);
    const cc = cand.changeCount || {};
    const isLit = exam && String(exam.code).startsWith('40');

    let html = `
      <div class="pl-toolbar">
        <span class="pl-conn" data-s="${conn.cls}">${conn.text}</span>
        <span class="pl-muted">Cập nhật bài: ${secondsAgo(cand.lastAnswerAt)}</span>
        <button type="button" class="pl-btn" onclick="window.Proctor.toggleShowKey()" aria-pressed="${showKey}">${showKey ? 'Ẩn đúng/sai' : 'Hiện đúng/sai'}</button>
      </div>
      <div class="pl-metrics">
        <div><span>Đã làm</span><b>${cand.progress.answered}/${cand.progress.total}</b><small>${cand.progress.pct}%</small></div>
        <div><span>${cand.score !== null && cand.score !== undefined ? 'Điểm chính thức' : 'Tạm tính trắc nghiệm'}</span><b class="pl-good">${cand.score !== null && cand.score !== undefined ? fmtScore(cand.score) : (live && showKey ? fmtScore(live.total) : '—')}</b><small>${live && showKey ? `I: ${fmtScore(live.p1)} · II: ${fmtScore(live.p2)} · III: ${fmtScore(live.p3)}` : (isLit ? 'Ngữ văn: giáo viên chấm' : '')}</small></div>
        <div><span>Đổi đáp án</span><b class="${changes > 5 ? 'pl-warn' : ''}">${changes}</b><small>lần</small></div>
        <div><span>Rời màn hình bài</span><b class="${(cand.tabViolations || 0) > 0 ? 'pl-bad' : 'pl-good'}">${cand.tabViolations || 0}</b><small>lần${cand.awaySeconds ? ' · tổng ' + (cand.awaySeconds >= 60 ? Math.floor(cand.awaySeconds / 60) + ' phút ' : '') + (cand.awaySeconds % 60) + ' giây' : ''}</small></div>
      </div>`;

    if (!exam) {
      html += `<div class="pl-note">Máy giám thị chưa có dữ liệu mã đề <b>${cand.examCode || '—'}</b> nên chỉ hiện đáp án thô.</div>`;
    }

    // ---- Phần I
    const p1List = exam ? (exam.part1 || []) : Object.keys(sum.part1 || {}).map(k => ({ id: Number(k) }));
    if (p1List.length && !isLit) {
      html += `<section class="pl-sec"><h4>Phần I · Trắc nghiệm (${p1List.length} câu)${live && showKey ? ` <em>${live.p1c}/${live.n1} đúng</em>` : ''}</h4><div class="pl-grid p1">`;
      p1List.forEach(q => {
        const v = (sum.part1 || {})[q.id] || '';
        const st = !v ? 'empty' : (!showKey || !q.answer ? 'set' : (v === q.answer ? 'ok' : 'bad'));
        const ch = cc['I.' + q.id] ? `<i title="Đổi đáp án ${cc['I.' + q.id]} lần">↻${cc['I.' + q.id]}</i>` : '';
        html += `<div class="pl-cell" data-s="${st}"><span>C${q.id}</span><b>${v || '–'}</b>${showKey && q.answer && v !== q.answer ? `<small>ĐA ${q.answer}</small>` : ''}${ch}</div>`;
      });
      html += `</div></section>`;
    }
    // ---- Phần II
    const p2List = exam ? (exam.part2 || []) : [];
    if (p2List.length && !isLit) {
      html += `<section class="pl-sec"><h4>Phần II · Đúng/Sai (${p2List.length} câu)${live && showKey ? ` <em>${live.p2c}/${p2List.length * 4} ý đúng · ${fmtScore(live.p2)}đ</em>` : ''}</h4><div class="pl-p2">`;
      p2List.forEach(q => {
        const qa = (sum.part2 || {})[q.id] || {};
        html += `<div class="pl-p2row"><span>Câu ${q.id}</span>`;
        (q.statements || []).forEach(stt => {
          const c = qa[stt.id];
          const has = !(c === undefined || c === null || c === '');
          const label = !has ? '–' : (tfAnsMatches(c, true) ? 'Đ' : 'S');
          const m = tfAnsMatches(c, stt.answer);
          const st = !has ? 'empty' : (!showKey ? 'set' : (m ? 'ok' : 'bad'));
          const ch = cc['II.' + q.id + stt.id] ? `<i>↻${cc['II.' + q.id + stt.id]}</i>` : '';
          html += `<div class="pl-cell sm" data-s="${st}"><span>${stt.id})</span><b>${label}</b>${showKey && has && !m ? `<small>ĐA ${stt.answer ? 'Đ' : 'S'}</small>` : ''}${ch}</div>`;
        });
        html += `</div>`;
      });
      html += `</div></section>`;
    }
    // ---- Phần III
    const p3List = exam ? (exam.part3 || []) : [];
    if (p3List.length && !isLit) {
      html += `<section class="pl-sec"><h4>Phần III · Trả lời ngắn (${p3List.length} câu)${live && showKey ? ` <em>${live.p3c}/${live.n3} đúng</em>` : ''}</h4><div class="pl-grid p3">`;
      p3List.forEach(q => {
        const u = p3Str((sum.part3 || {})[q.id]);
        const st = !u ? 'empty' : (!showKey ? 'set' : (p3Match(u, q.accepted || q.answer) ? 'ok' : 'bad'));
        const ch = cc['III.' + q.id] ? `<i>↻${cc['III.' + q.id]}</i>` : '';
        html += `<div class="pl-cell" data-s="${st}"><span>Câu ${q.id}</span><b class="mono">${u || '–'}</b>${showKey && st === 'bad' ? `<small>ĐA ${q.answer}</small>` : ''}${ch}</div>`;
      });
      html += `</div></section>`;
    }
    // ---- Phần IV (tự luận: ghi chú học sinh gõ)
    const p4List = exam ? (exam.part4 || []) : [];
    if (p4List.length && !isLit) {
      html += `<section class="pl-sec"><h4>Phần IV · Tự luận (bài học sinh ghi trên máy)</h4>`;
      p4List.forEach(q => {
        const t = String((sum.part4 || {})[q.id] || '').trim();
        html += `<div class="pl-essay"><span>Câu ${q.id}${q.points ? ` (${String(q.points).replace('.', ',')}đ)` : ''}</span>${t ? `<p>${t}</p>` : '<p class="pl-muted">Chưa ghi gì.</p>'}</div>`;
      });
      html += `</section>`;
    }
    // ---- Ngữ văn
    if (sum.literature) {
      const lit = sum.literature;
      const ra = lit.readingAnswers || {}, wa = lit.writingAnswers || {};
      html += `<section class="pl-sec"><h4>Bài làm Ngữ văn</h4>`;
      Object.keys(ra).filter(k => SAFE_QKEY_RE.test(k)).forEach(k => { const t = String(ra[k] || '').trim(); html += `<div class="pl-essay"><span>Đọc hiểu · Câu ${k}</span>${t ? `<p>${t}</p>` : '<p class="pl-muted">Chưa làm.</p>'}</div>`; });
      Object.keys(wa).filter(k => SAFE_QKEY_RE.test(k)).forEach(k => {
        const t = String(wa[k] || '').trim();
        const words = t ? t.split(/\s+/).filter(Boolean).length : 0;
        html += `<div class="pl-essay"><span>Viết · ${k} <em>${words} chữ</em></span>${t ? `<p>${t}</p>` : '<p class="pl-muted">Chưa viết.</p>'}</div>`;
      });
      html += `</section>`;
    }
    // ---- Nghi vấn tốc độ
    if (cand.speedAnomalies && cand.speedAnomalies.length) {
      html += `<section class="pl-sec pl-alert"><h4>Điền đúng Phần III quá nhanh (${cand.speedAnomalies.length} câu)</h4><ul class="pl-list">${cand.speedAnomalies.map(a => `<li><span>Câu ${a.qid}: <b>${a.answer}</b></span><span class="mono">${a.elapsedSecs}s · ${a.timestamp || ''}</span></li>`).join('')}</ul></section>`;
    }
    // ---- Diễn biến bài làm
    const act = (cand.activity || []).slice(-60).reverse();
    html += `<section class="pl-sec"><h4>Diễn biến bài làm (mới nhất trước)</h4>${act.length ? `<ul class="pl-list pl-timeline">${act.map(a => `<li><span class="mono">${a.time}</span><span>${a.key.replace(/^I\./, 'P.I câu ').replace(/^II\.(\d+)/, 'P.II câu $1 ý ').replace(/^III\./, 'P.III câu ').replace(/^IV\./, 'Tự luận câu ')}</span><span><s>${a.from}</s> → <b>${a.to}</b></span></li>`).join('')}</ul>` : '<p class="pl-muted">Chưa có thao tác nào.</p>'}</section>`;
    // ---- Vi phạm
    const violations = cand.violationLogs || [];
    html += `<section class="pl-sec"><h4>Nhật ký giám sát (rời bài, dán, phím cấm, mở 2 tab…)</h4>${violations.length ? `<ul class="pl-list pl-viol">${violations.map((v, i) => `<li><span>#${i + 1} ${v.desc || v.type}</span><span class="mono">${v.timestamp || ''}</span></li>`).join('')}</ul>` : '<p class="pl-muted">Chưa ghi nhận vi phạm.</p>'}</section>`;
    return html;
  }

  // Bảng soi toàn phòng: mỗi hàng một thí sinh, mỗi ô một câu (cập nhật trực tiếp)
  function renderRoomMatrix() {
    const box = document.getElementById('proctorRoomMatrix');
    if (!box) return;
    const wrap = document.getElementById('proctorRoomMatrixWrap');
    if (wrap) wrap.hidden = !proctorState.matrixOpen;
    const btn = document.getElementById('proctorMatrixToggleBtn');
    if (btn) btn.setAttribute('aria-pressed', proctorState.matrixOpen ? 'true' : 'false');
    if (!proctorState.matrixOpen) return;
    const showKey = proctorState.showKey !== false;
    let cands = Object.values(proctorState.candidates);
    if (!cands.length) { box.innerHTML = '<p class="pl-muted">Chưa có thí sinh.</p>'; return; }
    const rows = cands.map(c => {
      const exam = findExamByCode(c.examCode);
      return { c, exam, live: liveScore(exam, c.answersSummary || {}) };
    });
    if (proctorState.matrixSort === 'score') {
      rows.sort((a, b) => ((b.c.score != null ? b.c.score : (b.live ? b.live.total : -1)) - (a.c.score != null ? a.c.score : (a.live ? a.live.total : -1))));
    }
    let html = '<table class="pl-matrix"><thead><tr><th>Thí sinh</th><th>Mã đề</th><th>Tạm tính</th><th>Phần I</th><th>Phần II</th><th>Phần III</th></tr></thead><tbody>';
    rows.forEach(({ c, exam, live }) => {
      const sum = c.answersSummary || {};
      const conn = connState(c);
      const p1 = exam ? (exam.part1 || []).map(q => {
        const v = (sum.part1 || {})[q.id] || '';
        const st = !v ? 'empty' : (!showKey ? 'set' : (v === q.answer ? 'ok' : 'bad'));
        return `<i data-s="${st}" title="Câu ${q.id}: ${v || 'chưa tô'}">${v || '·'}</i>`;
      }).join('') : '';
      const p2 = exam ? (exam.part2 || []).map(q => {
        const qa = (sum.part2 || {})[q.id] || {};
        let n = 0, filled = 0;
        (q.statements || []).forEach(st => { if (qa[st.id] !== undefined) filled++; if (tfAnsMatches(qa[st.id], st.answer)) n++; });
        const st = !filled ? 'empty' : (!showKey ? 'set' : (n === 4 ? 'ok' : (n >= 2 ? 'mid' : 'bad')));
        return `<i data-s="${st}" title="Câu ${q.id}: ${filled}/4 ý đã chọn${showKey ? ', ' + n + ' ý đúng' : ''}">${showKey && filled ? n : (filled || '·')}</i>`;
      }).join('') : '';
      const p3 = exam ? (exam.part3 || []).map(q => {
        const u = p3Str((sum.part3 || {})[q.id]);
        const st = !u ? 'empty' : (!showKey ? 'set' : (p3Match(u, q.accepted || q.answer) ? 'ok' : 'bad'));
        return `<i data-s="${st}" class="w" title="Câu ${q.id}: ${u || 'trống'}">${u || '·'}</i>`;
      }).join('') : '';
      const score = c.score != null ? `<b class="pl-good">${fmtScore(c.score)}</b>` : (live && showKey ? fmtScore(live.total) : '—');
      html += `<tr><td><button type="button" class="pl-name" onclick="window.Proctor.inspectCandidate('${c.id}')"><span class="pl-dot" data-s="${conn.cls}" title="${conn.text}"></span>${c.name}<small>${c.className || ''}</small></button></td><td class="mono">${c.examCode || ''}</td><td class="mono">${score}</td><td><div class="pl-dots">${p1}</div></td><td><div class="pl-dots">${p2}</div></td><td><div class="pl-dots">${p3}</div></td></tr>`;
    });
    html += '</tbody></table>';
    box.innerHTML = html;
  }

  // -------------------------------------------------------------
  // UI RENDERING HELPERS
  // -------------------------------------------------------------
  function showProctorDashboard() {
    document.getElementById('lobbyScreen')?.classList.add('hidden');
    document.getElementById('examRoomScreen')?.classList.add('hidden');
    document.getElementById('proctorDashboardScreen')?.classList.remove('hidden');
    showChatWidgetOnActiveRoom();

    const codeEl = document.getElementById('proctorRoomCodeDisplay');
    if (codeEl) {
      if (proctorState.hostInfo.status === 'in_progress' || proctorState.isLocked) {
        codeEl.innerHTML = `${proctorState.roomCode} <span class="px-2 py-0.5 bg-rose-500/20 text-rose-400 border border-rose-500/50 rounded-lg text-xs font-bold">🔒 ĐÃ KHÓA</span>`;
      } else {
        codeEl.innerText = proctorState.roomCode;
      }
    }

    const hostNameEl = document.getElementById('proctorHostNameDisplay');
    if (hostNameEl) hostNameEl.innerText = proctorState.hostInfo.name;

    const subjectEl = document.getElementById('proctorSubjectDisplay');
    if (subjectEl) {
      if (proctorState.hostInfo.specificCode === '2999') {
        subjectEl.innerHTML = `<span class="px-2.5 py-0.5 bg-purple-100 text-purple-900 border border-purple-300 rounded-md font-black text-xs">🔒 Đề Riêng Kín (Mã 2999 - Vật lí 10: Động học & Ném)</span>`;
      } else if (proctorState.hostInfo.specificCode === '3999') {
        subjectEl.innerHTML = `<span class="px-2.5 py-0.5 bg-purple-100 text-purple-900 border border-purple-300 rounded-md font-black text-xs">🔒 Đề Riêng Kín (Mã 3999 - Tiếng Anh 10)</span>`;
      } else if (proctorState.hostInfo.subject === 'literature') {
        subjectEl.innerHTML = `<span class="px-2 py-0.5 bg-rose-100 text-rose-800 rounded font-bold text-xs">✍️ Ngữ văn 10 (KTTX 4)</span>`;
      } else if (proctorState.hostInfo.subject === 'english') {
        subjectEl.innerHTML = `<span class="px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded font-bold text-xs">🇬🇧 Tiếng Anh 10 (Unit 4)</span>`;
      } else if (proctorState.hostInfo.subject === 'physics') {
        subjectEl.innerHTML = `<span class="px-2 py-0.5 bg-amber-100 text-amber-800 rounded font-bold text-xs">⚡ Vật lí 10</span>`;
      } else if (proctorState.hostInfo.subject === 'chemistry') {
        subjectEl.innerHTML = `<span class="px-2 py-0.5 bg-teal-100 text-teal-800 rounded font-bold text-xs">🧪 Hóa học 10</span>`;
      } else if (proctorState.hostInfo.subject === 'biology') {
        subjectEl.innerHTML = `<span class="px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded font-bold text-xs">🧬 Sinh học 10</span>`;
      } else {
        subjectEl.innerHTML = `<span class="px-2 py-0.5 bg-blue-100 text-blue-800 rounded font-bold text-xs">📐 Toán 10</span>`;
      }
    }

    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  function updateProctorUI() {
    saveHostState();
    renderRoomMatrix();
    const candidates = Object.values(proctorState.candidates);
    const totalCount = candidates.length;
    const takingCount = candidates.filter(c => c.status === 'taking' || c.status === 'waiting').length;
    const submittedCount = candidates.filter(c => c.status === 'submitted').length;
    const violationCount = candidates.reduce((sum, c) => sum + (c.tabViolations || 0), 0);

    // Stat cards
    const elTotal = document.getElementById('statTotalCandidates');
    if (elTotal) elTotal.innerText = totalCount;
    const elTaking = document.getElementById('statTakingCandidates');
    if (elTaking) elTaking.innerText = takingCount;
    const elSubmitted = document.getElementById('statSubmittedCandidates');
    if (elSubmitted) elSubmitted.innerText = submittedCount;
    const elViolations = document.getElementById('statTotalViolations');
    if (elViolations) elViolations.innerText = violationCount;

    // Table rows
    const tbody = document.getElementById('proctorCandidateTableBody');
    if (tbody) {
      if (candidates.length === 0) {
        tbody.innerHTML = `
          <tr>
            <td colspan="7" class="text-center py-12 text-slate-400 text-sm">
              <i data-lucide="users" class="w-8 h-8 mx-auto mb-2 text-slate-300"></i>
              Chưa có thí sinh nào vào phòng thi.<br>
              Hãy chia sẻ mã phòng <b>${proctorState.roomCode}</b> cho bạn bè tham gia!
            </td>
          </tr>
        `;
      } else {
        tbody.innerHTML = candidates.map((c, idx) => {
          let statusBadge = '';
          if (c.status === 'submitted') {
            statusBadge = `<span class="px-2 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">Đã nộp bài</span>`;
          } else if (c.status === 'disqualified') {
            statusBadge = `<span class="px-2 py-1 rounded-full text-xs font-bold bg-rose-100 text-rose-800 border border-rose-300 animate-pulse">Bị thu bài (F11)</span>`;
          } else if (c.status === 'taking') {
            statusBadge = `<span class="px-2 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-800 border border-blue-300 animate-pulse">Đang làm bài</span>`;
          } else if (c.status === 'disconnected') {
            statusBadge = `<span class="px-2 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-500 border border-slate-300">Mất kết nối</span>`;
          } else {
            statusBadge = `<span class="px-2 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800 border border-amber-300">Phòng chờ</span>`;
          }

          const hasViolations = c.tabViolations > 0;
          const violationBadge = hasViolations
            ? `<span class="px-2 py-0.5 bg-rose-100 text-rose-700 font-bold rounded border border-rose-300 text-xs flex items-center gap-1">
                ⚠️ ${c.tabViolations} lần
               </span>`
            : `<span class="text-xs text-slate-400">Không có</span>`;

          const scoreDisplay = c.score !== null 
            ? `<span class="text-base font-extrabold text-emerald-700 font-mono">${c.score.toFixed(2)}</span>`
            : `<span class="text-xs text-slate-400 italic">Chưa nộp</span>`;

          const speedAnomalyBadge = (c.speedAnomalies && c.speedAnomalies.length > 0)
            ? `<span class="inline-flex items-center gap-0.5 px-2 py-0.5 bg-amber-100 text-amber-800 font-extrabold rounded-full border border-amber-300 text-[10px] animate-pulse" title="Nghi vấn làm siêu tốc Phần III: ${c.speedAnomalies.length} câu">
                ⚡ ${c.speedAnomalies.length} câu siêu tốc
               </span>`
            : '';

          return `
            <tr class="border-b border-slate-100 hover:bg-slate-50 transition">
              <td class="p-3 text-center text-xs font-bold text-slate-500">${idx + 1}</td>
              <td class="p-3">
                <div class="font-bold text-slate-800 text-sm flex items-center gap-1.5 flex-wrap">
                  <span>${c.name}</span>
                  ${speedAnomalyBadge}
                </div>
                <div class="text-[11px] text-slate-500 flex items-center gap-2">
                  <span>Lớp: <b>${c.className}</b></span>
                  <span>• SBD: <b class="font-mono text-blue-600">${c.sbd}</b></span>
                </div>
              </td>
              <td class="p-3 text-center">
                <span class="font-mono font-bold text-xs bg-slate-100 text-slate-800 px-2 py-1 rounded border border-slate-300">
                  ${c.examCode}
                </span>
              </td>
              <td class="p-3">
                <div class="pl-rowlive"><span class="pl-dot" data-s="${connState(c).cls}"></span><span>${connState(c).text}</span>${(() => { const lv = (proctorState.showKey !== false && c.score == null) ? liveScore(findExamByCode(c.examCode), c.answersSummary || {}) : null; return lv ? `<b>Tạm tính ${fmtScore(lv.total)}</b>` : ''; })()}</div>
                <div class="w-full max-w-[140px]">
                  <div class="flex justify-between text-[11px] font-semibold text-slate-600 mb-1">
                    <span>${c.progress.answered}/${c.progress.total}</span>
                    <span>${c.progress.pct}%</span>
                  </div>
                  <div class="w-full bg-slate-200 rounded-full h-1.5 overflow-hidden">
                    <div class="bg-blue-600 h-1.5 rounded-full transition-all duration-300" style="width: ${c.progress.pct}%"></div>
                  </div>
                </div>
              </td>
              <td class="p-3 text-center">${violationBadge}</td>
              <td class="p-3 text-center">${scoreDisplay}</td>
              <td class="p-3 text-center">${statusBadge}</td>
              <td class="p-3 text-center">
                <div class="flex items-center justify-center gap-1.5">
                  <button type="button" onclick="window.Proctor.inspectCandidate('${c.id}')" 
                          class="px-2.5 py-1 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-bold text-xs transition shadow-sm flex items-center gap-1 cursor-pointer" title="Soi chi tiết bài làm & các câu đã chọn">
                    <i data-lucide="scan-eye" class="w-3.5 h-3.5"></i>
                    <span>Soi bài</span>
                  </button>
                  <button type="button" onclick="window.Proctor.sendPrivateNotice('${c.id}')" 
                          class="p-1.5 hover:bg-amber-100 text-slate-400 hover:text-amber-600 rounded-lg transition cursor-pointer" title="Gửi nhắc nhở riêng">
                    <i data-lucide="bell" class="w-4 h-4"></i>
                  </button>
                  <button type="button" onclick="window.Proctor.kickCandidate('${c.id}')" 
                          class="p-1.5 hover:bg-rose-100 text-slate-400 hover:text-rose-600 rounded-lg transition cursor-pointer" title="Mời ra khỏi phòng">
                    <i data-lucide="user-x" class="w-4 h-4"></i>
                  </button>
                </div>
              </td>
            </tr>
          `;
        }).join('');
      }
    }

    // Leaderboard with Academic Distinction Tiers (Xuất sắc -> Chưa đạt)
    const lbContainer = document.getElementById('proctorLeaderboardList');
    if (lbContainer) {
      const allSubmitted = candidates.filter(c => c.score !== null);
      if (allSubmitted.length === 0) {
        lbContainer.innerHTML = `<div class="text-xs text-slate-400 italic text-center py-4">Chưa có thí sinh nộp bài</div>`;
      } else {
        // Valid candidates (completed properly without disqualification)
        const validCandidates = allSubmitted.filter(c => c.status !== 'disqualified' && !c.forcedBy).sort((a, b) => {
          if (b.score !== a.score) return b.score - a.score;
          return (a.timeUsedSeconds || 99999) - (b.timeUsedSeconds || 99999);
        });

        // Disqualified / confiscated candidates
        const disqualifiedCandidates = allSubmitted.filter(c => c.status === 'disqualified' || c.forcedBy);

        let html = '';

        // Render valid candidates
        validCandidates.forEach((c, idx) => {
          let tier;
          if (idx === 0 && c.score >= 8.5) {
            tier = { name: 'XUẤT SẮC', icon: '🌟', badge: 'bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-500 text-white border-emerald-300 shadow-emerald-900/30', cardBg: 'bg-gradient-to-r from-emerald-950/40 to-teal-950/40 border-emerald-500/60 shadow-lg' };
          } else if (idx <= 1 && c.score >= 7.5) {
            tier = { name: 'GIỎI', icon: '🏅', badge: 'bg-gradient-to-r from-indigo-600 to-blue-600 text-white border-indigo-300 shadow-indigo-900/30', cardBg: 'bg-gradient-to-r from-indigo-950/40 to-blue-950/40 border-indigo-500/60 shadow-md' };
          } else if (idx <= 2 && c.score >= 6.5) {
            tier = { name: 'KHÁ GIỎI', icon: '💠', badge: 'bg-gradient-to-r from-cyan-600 to-sky-600 text-white border-cyan-300 shadow-cyan-900/30', cardBg: 'bg-gradient-to-r from-cyan-950/40 to-sky-950/40 border-cyan-500/60 shadow-md' };
          } else if (c.score >= 5.0) {
            tier = { name: 'KHÁ', icon: '📘', badge: 'bg-gradient-to-r from-teal-600 to-emerald-600 text-white border-teal-300', cardBg: 'bg-slate-800/80 border-emerald-500/40' };
          } else if (c.score >= 3.5) {
            tier = { name: 'ĐẠT', icon: '✅', badge: 'bg-amber-600 text-white border-amber-300', cardBg: 'bg-slate-800/60 border-slate-700' };
          } else if (c.score > 0) {
            tier = { name: 'CẦN CỐ GẮNG', icon: '📝', badge: 'bg-slate-600 text-white border-slate-400', cardBg: 'bg-slate-800/60 border-slate-700' };
          } else {
            tier = { name: 'CHƯA ĐẠT (0.00đ)', icon: '🌱', badge: 'bg-slate-700 text-slate-300 border-slate-500', cardBg: 'bg-slate-800/40 border-slate-700' };
          }

          html += `
            <div class="flex items-center justify-between p-2.5 rounded-2xl border text-xs transition mb-2 ${tier.cardBg}">
              <div class="flex items-center gap-2.5">
                <span class="text-xl">${tier.icon}</span>
                <div>
                  <div class="flex items-center gap-1.5">
                    <span class="font-black text-white text-sm">${c.name}</span>
                    <span class="px-2 py-0.2 rounded-full text-[10px] font-black uppercase tracking-wider border shadow-xs ${tier.badge}">${tier.name}</span>
                  </div>
                  <div class="text-[10px] text-slate-400 mt-0.5">Lớp ${c.className} • Mã đề: <b class="text-slate-300">${c.examCode}</b></div>
                </div>
              </div>
              <div class="text-right">
                <span class="font-mono font-black text-base text-emerald-400">${c.score.toFixed(2)}đ</span>
                <div class="text-[10px] text-slate-400 font-mono">${c.submittedAt || ''}</div>
              </div>
            </div>
          `;
        });

        // Disqualified candidates at the bottom with clear Disqualified badge
        disqualifiedCandidates.forEach(c => {
          html += `
            <div class="flex items-center justify-between p-2.5 rounded-2xl border border-rose-800/60 bg-rose-950/40 text-xs transition mb-2">
              <div class="flex items-center gap-2.5">
                <span class="text-xl">⛔</span>
                <div>
                  <div class="flex items-center gap-1.5">
                    <span class="font-black text-rose-300 text-sm line-through">${c.name}</span>
                    <span class="px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider border bg-rose-900 text-rose-200 border-rose-600">VI PHẠM • TỊCH THU</span>
                  </div>
                  <div class="text-[10px] text-rose-400/80 mt-0.5">Lớp ${c.className} • Mã đề: <b>${c.examCode}</b> (Bị thu bài do vi phạm)</div>
                </div>
              </div>
              <div class="text-right">
                <span class="font-mono font-black text-base text-rose-400">0.00đ</span>
                <div class="text-[10px] text-rose-400/70 font-mono">${c.submittedAt || ''}</div>
              </div>
            </div>
          `;
        });

        lbContainer.innerHTML = html;
      }
    }

    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  function renderProctorLogs() {
    const logBox = document.getElementById('proctorActivityLogs');
    if (!logBox) return;
    logBox.innerHTML = proctorState.logs.map(log => `
      <div class="flex items-start gap-2 text-xs py-1.5 border-b border-slate-100 last:border-0">
        <span class="text-[10px] font-mono text-slate-400 shrink-0 mt-0.5">${log.time}</span>
        <div class="text-slate-700 leading-snug">${log.htmlText}</div>
      </div>
    `).join('');
  }

  function updateProctorTimerDisplay() {
    const el = document.getElementById('proctorSyncTimerDisplay');
    if (!el) return;
    const mins = Math.floor(proctorState.timer.remainingSeconds / 60);
    const secs = proctorState.timer.remainingSeconds % 60;
    el.innerText = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }

  // -------------------------------------------------------------
  // WAITING ROOM MODAL FOR CANDIDATE
  // -------------------------------------------------------------
  function showWaitingRoomModal() {
    showChatWidgetOnActiveRoom();
    const modal = document.getElementById('studentWaitingModal');
    if (modal) {
      modal.classList.remove('hidden');
      modal.classList.add('flex');

      document.getElementById('waitingRoomCodeDisplay').innerText = proctorState.roomCode;
      document.getElementById('waitingCandidateName').innerText = proctorState.myInfo.name;
      document.getElementById('waitingCandidateClass').innerText = proctorState.myInfo.className;
      document.getElementById('waitingCandidateSbd').innerText = proctorState.myInfo.sbd;
    }
  }

  function hideWaitingRoomModal() {
    const modal = document.getElementById('studentWaitingModal');
    if (modal) {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
      modal.style.display = 'none';
      modal.style.pointerEvents = 'none';
    }
    const admitModal = document.getElementById('admissionModal');
    if (admitModal) {
      admitModal.classList.add('hidden');
      admitModal.classList.remove('flex');
      admitModal.style.display = 'none';
      admitModal.style.pointerEvents = 'none';
    }
  }

  function updateWaitingRoomUI(candidatesList) {
    if (!candidatesList) return;
    const listEl = document.getElementById('waitingPeerRoster');
    if (listEl) {
      listEl.innerHTML = candidatesList.map(c => `
        <div class="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs">
          <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span class="font-bold text-slate-800">${c.name}</span>
          <span class="text-slate-400">(${c.className})</span>
        </div>
      `).join('');
    }
  }

  function showInExamProctorBadge() {
    let badge = document.getElementById('inExamProctorBadge');
    if (!badge) {
      badge = document.createElement('div');
      badge.id = 'inExamProctorBadge';
      badge.className = 'fixed bottom-4 left-4 z-40 bg-slate-900/90 backdrop-blur-xs text-white px-3.5 py-2 rounded-2xl shadow-xl border border-slate-700 text-xs flex items-center gap-2.5 animate-in fade-in duration-300';
      document.body.appendChild(badge);
    }
    badge.innerHTML = `
      <div class="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping"></div>
      <div>
        <span class="text-slate-400">Phòng thi:</span> <b class="text-amber-400 font-mono">${proctorState.roomCode}</b>
        <span class="mx-1.5 text-slate-600">|</span>
        <span class="text-slate-400">Giám thị:</span> <b>${proctorState.hostInfo.name || 'Hội đồng'}</b>
      </div>
    `;
  }

  function showProctorNoticeModal(message, hostName = "Giám thị") {
    let modal = document.getElementById('proctorNoticeModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'proctorNoticeModal';
      modal.className = 'fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-xs flex items-center justify-center p-4';
      document.body.appendChild(modal);
    }
    modal.innerHTML = `
      <div class="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border-2 border-indigo-500 text-center animate-in zoom-in-95 duration-200">
        <div class="w-16 h-16 mx-auto mb-3 rounded-2xl bg-indigo-100 text-indigo-700 flex items-center justify-center shadow-lg shadow-indigo-200">
          <i data-lucide="megaphone" class="w-8 h-8 animate-bounce"></i>
        </div>
        <span class="px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-xs font-bold uppercase tracking-wider">
          Thông báo từ Cán bộ coi thi
        </span>
        <h3 class="text-lg font-extrabold text-slate-900 mt-2">HIỆU LỆNH GIÁM THỊ</h3>
        <p class="text-xs text-slate-500">Giám thị <b>${hostName}</b> vừa phát thông điệp đến toàn phòng thi</p>
        
        <div class="my-5 p-4 bg-indigo-50/70 border border-indigo-200 rounded-2xl text-left text-sm font-medium text-indigo-950 leading-relaxed">
          "${message}"
        </div>

        <button type="button" onclick="document.getElementById('proctorNoticeModal').remove()" 
                class="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg shadow-indigo-400/30 transition">
          ĐÃ HIỂU & TIẾP TỤC LÀM BÀI
        </button>
      </div>
    `;
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  // -------------------------------------------------------------
  // ANTI-CHEAT VISIBILITY LISTENER
  // -------------------------------------------------------------
  let tabBlurCount = 0;
  document.addEventListener('visibilitychange', () => {
    if (!window.OMR_ANTICHEAT_ENABLED) return;
    if (proctorState.role === 'candidate' && proctorState.hostInfo.status === 'in_progress' && proctorState.myInfo.status !== 'submitted') {
      if (document.hidden) {
        tabBlurCount++;
        window.Proctor.notifyViolation('tab_switch', tabBlurCount);
      }
    }
  });

  window.addEventListener('blur', () => {
    if (!window.OMR_ANTICHEAT_ENABLED) return;
    if (proctorState.role === 'candidate' && proctorState.hostInfo.status === 'in_progress' && proctorState.myInfo.status !== 'submitted') {
      setTimeout(() => {
        if (proctorState.myInfo.status === 'submitted') return;
        const casioFocused = window.CasioExam && window.CasioExam.isCalculatorFocused();
        if (casioFocused || document.hasFocus()) return;
        tabBlurCount++;
        window.Proctor.notifyViolation('window_blur', tabBlurCount);
      }, 50);
    }
  });

  // Thanh "khôi phục" sau khi tải lại trang: giám thị mở lại phòng đang coi, thí sinh vào lại phòng đang thi
  function showResumeBar(html, onYes, onNo) {
    const old = document.getElementById('plResumeBar');
    if (old) old.remove();
    const bar = document.createElement('div');
    bar.id = 'plResumeBar';
    bar.className = 'pl-resume';
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', 'Khôi phục phòng thi');
    bar.innerHTML = html;
    document.body.appendChild(bar);
    bar.querySelector('[data-yes]').addEventListener('click', () => { bar.remove(); onYes(); });
    bar.querySelector('[data-no]').addEventListener('click', () => { bar.remove(); if (onNo) onNo(); });
  }
  function findActiveCandidateRoom() {
    let best = null;
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (!k || k.indexOf('omr_room_me_') !== 0) continue;
        const v = JSON.parse(localStorage.getItem(k) || 'null');
        if (!v || !v.name || !(v.status === 'taking' || v.status === 'waiting')) continue;
        if (Date.now() - (v.t || 0) > 3 * 3600 * 1000) continue;
        const room = k.slice('omr_room_me_'.length);
        if (sessionStorage.getItem('omr_locked_room_' + room)) continue;
        if (!best || v.t > best.t) best = Object.assign({ room }, v);
      }
    } catch (e) {}
    return best;
  }
  document.addEventListener('DOMContentLoaded', () => {
    if (!document.getElementById('proctorDashboardScreen')) return;
    setTimeout(() => {
      if (proctorState.role) return;
      const host = readSavedHostRoom();
      if (host) {
        const n = Object.keys(host.candidates || {}).length;
        showResumeBar(
          `<span><b>Phòng thi ${htmlEscapeStr(host.roomCode)}</b> bạn đang coi chưa kết thúc (${n} thí sinh${host.hostInfo && host.hostInfo.status === 'in_progress' ? ', đang làm bài' : ''}). <small>Your exam room is still open.</small></span><button type="button" data-yes>Mở lại phòng</button><button type="button" data-no>Bỏ qua</button>`,
          () => { window.Proctor.resumeHostRoom(); },
          () => { if (confirm('Bỏ phòng thi này? Thí sinh vẫn đang chờ sẽ không còn giám thị.')) window.Proctor.discardSavedHostRoom(); }
        );
        return;
      }
      const me = findActiveCandidateRoom();
      if (me) {
        showResumeBar(
          `<span>Bạn đang thi <b>phòng ${htmlEscapeStr(formatRoomCode(me.room))}</b> (${htmlEscapeStr(me.name)}). Vào lại để làm tiếp, bài đã tô được giữ nguyên. <small>Rejoin your exam room.</small></span><button type="button" data-yes>Vào lại phòng</button><button type="button" data-no>Không</button>`,
          () => { window.Proctor.joinRoom({ roomCode: me.room, name: me.name, className: me.className }); }
        );
      }
    }, 1200);
  });

  // Check URL query parameters for auto-join (?room=PT-1234)
  document.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    const roomParam = params.get('room');
    if (roomParam) {
      setTimeout(() => {
        const joinTabBtn = document.getElementById('modeTabJoin');
        if (joinTabBtn) joinTabBtn.click();
        const codeInput = document.getElementById('joinRoomCodeInput');
        if (codeInput) {
          codeInput.value = roomParam.toUpperCase();
          codeInput.classList.add('ring-2', 'ring-indigo-500');
        }
      }, 500);
    }
  });

})();
