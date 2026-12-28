/* =====================================================================
   Heliora — Speaking Engine (chuẩn hóa, chấm độ khớp từ, TTS, STT, ghi âm)
   - Hoàn toàn phía trình duyệt, không cần API key, không tải bản ghi âm lên máy chủ.
   - Tách riêng để kiểm thử được bằng Node.js (module.exports) và dùng trong trình duyệt.
   - MicCoordinator bảo đảm MediaRecorder và SpeechRecognition KHÔNG BAO GIỜ tranh micro.
   ===================================================================== */
(function (root) {
  'use strict';

  var CONTRACTIONS = {
    "don't": ['do', 'not'],
    "doesn't": ['does', 'not'],
    "didn't": ['did', 'not'],
    "can't": ['can', 'not'],
    "cannot": ['can', 'not'],
    "won't": ['will', 'not'],
    "wouldn't": ['would', 'not'],
    "shouldn't": ['should', 'not'],
    "couldn't": ['could', 'not'],
    "isn't": ['is', 'not'],
    "aren't": ['are', 'not'],
    "wasn't": ['was', 'not'],
    "weren't": ['were', 'not'],
    "haven't": ['have', 'not'],
    "hasn't": ['has', 'not'],
    "hadn't": ['had', 'not'],
    "mustn't": ['must', 'not'],
    "needn't": ['need', 'not'],
    "i'm": ['i', 'am'],
    "you're": ['you', 'are'],
    "we're": ['we', 'are'],
    "they're": ['they', 'are'],
    "he's": ['he', 'is'],
    "she's": ['she', 'is'],
    "it's": ['it', 'is'],
    "that's": ['that', 'is'],
    "there's": ['there', 'is'],
    "what's": ['what', 'is'],
    "who's": ['who', 'is'],
    "i've": ['i', 'have'],
    "you've": ['you', 'have'],
    "we've": ['we', 'have'],
    "they've": ['they', 'have'],
    "i'll": ['i', 'will'],
    "you'll": ['you', 'will'],
    "we'll": ['we', 'will'],
    "they'll": ['they', 'will'],
    "he'll": ['he', 'will'],
    "she'll": ['she', 'will'],
    "it'll": ['it', 'will'],
    "i'd": ['i', 'would'],
    "you'd": ['you', 'would'],
    "we'd": ['we', 'would'],
    "they'd": ['they', 'would'],
    "let's": ['let', 'us']
  };

  // Chuẩn hóa một từ đơn (bỏ dấu câu ngoài, đổi nháy cong, mở rộng viết tắt)
  function expandWord(raw) {
    var s = String(raw || '')
      .toLowerCase()
      .replace(/[\u2018\u2019\u02bc`]/g, "'")
      .replace(/[\u2013\u2014-]+/g, ' ')
      .replace(/^[^a-z0-9']+|[^a-z0-9']+$/g, '')
      .trim();
    if (!s) return [];
    var parts = s.split(/\s+/);
    var out = [];
    for (var i = 0; i < parts.length; i++) {
      var p = parts[i].replace(/^[^a-z0-9']+|[^a-z0-9']+$/g, '');
      if (!p) continue;
      if (CONTRACTIONS[p]) {
        Array.prototype.push.apply(out, CONTRACTIONS[p]);
      } else {
        var stripped = p.replace(/'/g, '');
        if (stripped) out.push(stripped);
      }
    }
    return out;
  }

  // Tách văn bản thành danh sách từ hiển thị, giữ vị trí ký tự (cho SpeechSynthesis onboundary)
  function tokenizeDisplay(text) {
    var s = String(text || '');
    var re = /\S+/g;
    var m;
    var tokens = [];
    while ((m = re.exec(s)) !== null) {
      var raw = m[0];
      var clean = raw.replace(/^[^A-Za-z0-9'\u2019-]+|[^A-Za-z0-9'\u2019-]+$/g, '');
      tokens.push({
        index: tokens.length,
        raw: raw,
        clean: clean || raw,
        start: m.index,
        end: m.index + raw.length,
        canonical: expandWord(raw)
      });
    }
    return tokens;
  }

  // Chuẩn hóa toàn bộ chuỗi thành mảng từ canonical
  function normalizeTokens(text) {
    var display = tokenizeDisplay(text);
    var out = [];
    for (var i = 0; i < display.length; i++) {
      Array.prototype.push.apply(out, display[i].canonical);
    }
    return out;
  }

  // So khớp bằng Longest Common Subsequence để không chấm trùng từ lặp (vd: "water")
  function lcsPairs(a, b) {
    var n = a.length;
    var m = b.length;
    if (!n || !m) return [];
    var dp = new Array(n + 1);
    for (var i = 0; i <= n; i++) {
      dp[i] = new Uint16Array(m + 1);
    }
    for (var r = n - 1; r >= 0; r--) {
      for (var c = m - 1; c >= 0; c--) {
        if (a[r] === b[c]) dp[r][c] = dp[r + 1][c + 1] + 1;
        else dp[r][c] = dp[r + 1][c] >= dp[r][c + 1] ? dp[r + 1][c] : dp[r][c + 1];
      }
    }
    var pairs = [];
    var x = 0, y = 0;
    while (x < n && y < m) {
      if (a[x] === b[y]) {
        pairs.push([x, y]);
        x++;
        y++;
      } else if (dp[x + 1][y] >= dp[x][y + 1]) {
        x++;
      } else {
        y++;
      }
    }
    return pairs;
  }

  // Chấm độ khớp từ giữa câu mẫu và lời nói nhận được
  function compareAnswer(targetText, spokenText) {
    var targetDisplay = tokenizeDisplay(targetText);
    var targetFlat = [];
    var flatToDisplay = [];
    for (var i = 0; i < targetDisplay.length; i++) {
      var can = targetDisplay[i].canonical;
      for (var j = 0; j < can.length; j++) {
        flatToDisplay.push(i);
        targetFlat.push(can[j]);
      }
    }

    var spokenDisplay = tokenizeDisplay(spokenText);
    var spokenFlat = [];
    var spokenFlatToDisplay = [];
    for (var s = 0; s < spokenDisplay.length; s++) {
      var scan = spokenDisplay[s].canonical;
      for (var k = 0; k < scan.length; k++) {
        spokenFlatToDisplay.push(s);
        spokenFlat.push(scan[k]);
      }
    }

    var pairs = lcsPairs(targetFlat, spokenFlat);
    var targetHit = new Array(targetFlat.length);
    var spokenHit = new Array(spokenFlat.length);
    for (var p = 0; p < pairs.length; p++) {
      targetHit[pairs[p][0]] = true;
      spokenHit[pairs[p][1]] = true;
    }

    var cursor = 0;
    var wordResults = [];
    var missingWords = [];
    for (var ti = 0; ti < targetDisplay.length; ti++) {
      var tok = targetDisplay[ti];
      var len = tok.canonical.length;
      var hitCount = 0;
      for (var o = 0; o < len; o++) {
        if (targetHit[cursor + o]) hitCount++;
      }
      cursor += len;
      var matched = len > 0 && hitCount === len;
      wordResults.push({
        index: ti,
        raw: tok.raw,
        clean: tok.clean,
        matched: matched,
        partial: hitCount > 0 && hitCount < len
      });
      if (!matched && len > 0) missingWords.push(tok.clean);
    }

    var sc = 0;
    var spokenResults = [];
    for (var si = 0; si < spokenDisplay.length; si++) {
      var stok = spokenDisplay[si];
      var slen = stok.canonical.length;
      var shit = 0;
      for (var so = 0; so < slen; so++) {
        if (spokenHit[sc + so]) shit++;
      }
      sc += slen;
      spokenResults.push({
        raw: stok.raw,
        clean: stok.clean,
        matched: slen > 0 && shit === slen
      });
    }

    var total = targetFlat.length;
    var matchedCount = pairs.length;
    var score = total ? Math.round((matchedCount / total) * 100) : 0;

    return {
      score: score,
      matchedCount: matchedCount,
      totalCount: total,
      passed: score >= 80,
      words: wordResults,
      spokenWords: spokenResults,
      missingWords: missingWords,
      transcript: String(spokenText || '').trim()
    };
  }

  // Phân tích câu trả lời cá nhân (KHÔNG chấm đúng sai theo đáp án mẫu)
  function analyzePersonal(spokenText, keywordsList) {
    var transcript = String(spokenText || '').trim();
    var spokenNorm = normalizeTokens(transcript).join(' ');
    var padded = ' ' + spokenNorm + ' ';
    var seen = {};
    var usedKeywords = [];
    var suggestedMissing = [];
    var list = Array.isArray(keywordsList) ? keywordsList : [];

    for (var i = 0; i < list.length; i++) {
      var kw = String(list[i] || '').trim();
      var kwNorm = normalizeTokens(kw).join(' ');
      if (!kwNorm || seen[kwNorm]) continue;
      seen[kwNorm] = true;
      if (padded.indexOf(' ' + kwNorm + ' ') >= 0) {
        usedKeywords.push(kw);
      } else {
        suggestedMissing.push(kw);
      }
    }

    var wordCount = spokenNorm ? spokenNorm.split(' ').length : 0;
    return {
      transcript: transcript,
      wordCount: wordCount,
      usedKeywords: usedKeywords,
      suggestedKeywords: suggestedMissing.slice(0, 6)
    };
  }

  // Kiểm tra 1 từ hiển thị có nằm trong danh sách từ khóa không (để tạo bài Nhớ dần)
  function keywordIndexSet(answerText, keywords) {
    var tokens = tokenizeDisplay(answerText);
    var flat = [];
    var flatOwner = [];
    for (var i = 0; i < tokens.length; i++) {
      var c = tokens[i].canonical;
      for (var j = 0; j < c.length; j++) {
        flat.push(c[j]);
        flatOwner.push(i);
      }
    }
    var keep = {};
    (keywords || []).forEach(function (kw) {
      var k = normalizeTokens(kw);
      if (!k.length) return;
      for (var start = 0; start <= flat.length - k.length; start++) {
        var ok = true;
        for (var o = 0; o < k.length; o++) {
          if (flat[start + o] !== k[o]) { ok = false; break; }
        }
        if (ok) {
          for (var p = 0; p < k.length; p++) keep[flatOwner[start + p]] = true;
        }
      }
    });
    return keep;
  }

  // Tạo mặt nạ ẩn từ cho chặng 3 (level: 1=đủ câu, 2=ẩn một số từ, 3=chỉ còn từ khóa, 4=chỉ còn câu hỏi)
  function buildRecallMask(answerText, keywords, level) {
    var tokens = tokenizeDisplay(answerText);
    if (level <= 1) {
      return tokens.map(function (t) { return { index: t.index, raw: t.raw, clean: t.clean, hidden: false, isKey: false }; });
    }
    var kwSet = keywordIndexSet(answerText, keywords);
    if (level >= 4) {
      return tokens.map(function (t) { return { index: t.index, raw: t.raw, clean: t.clean, hidden: true, isKey: !!kwSet[t.index] }; });
    }
    if (level === 3) {
      return tokens.map(function (t) { return { index: t.index, raw: t.raw, clean: t.clean, hidden: !kwSet[t.index], isKey: !!kwSet[t.index] }; });
    }
    // Level 2: ẩn khoảng ~45% từ mang nghĩa (giữ xen kẽ để câu vẫn có khung)
    var contentCount = 0;
    var stop = { the: 1, a: 1, an: 1, and: 1, or: 1, in: 1, on: 1, at: 1, of: 1, to: 1, for: 1, is: 1, are: 1, it: 1, we: 1, i: 1, they: 1, our: 1, when: 1, that: 1 };
    return tokens.map(function (t) {
      var low = t.clean.toLowerCase().replace(/[^a-z]/g, '');
      var isKey = !!kwSet[t.index];
      var hidden = false;
      if (isKey || (!stop[low] && low.length >= 4)) {
        contentCount++;
        if (contentCount % 2 === 1) hidden = true;
      }
      return { index: t.index, raw: t.raw, clean: t.clean, hidden: hidden, isKey: isKey };
    });
  }

  // Hàng đợi "Câu cần ôn": ưu tiên câu yếu (<80%) điểm thấp nhất lên trước, rồi câu chưa nói, cuối cùng câu đã đạt
  function sortReviewQueue(items, topicProg) {
    var map = topicProg || {};
    return items.slice().sort(function (a, b) {
      var pa = map[a.id] || {};
      var pb = map[b.id] || {};
      var sa = typeof pa.bestScore === 'number' ? pa.bestScore : null;
      var sb = typeof pb.bestScore === 'number' ? pb.bestScore : null;
      var ga = sa !== null && sa < 80 ? 0 : sa === null ? 1 : 2;
      var gb = sb !== null && sb < 80 ? 0 : sb === null ? 1 : 2;
      if (ga !== gb) return ga - gb;
      if (ga === 0 && sa !== sb) return sa - sb;
      if (ga === 2 && sa !== sb) return sa - sb;
      return a.number - b.number;
    });
  }

  // Chọn ngẫu nhiên n phần tử không trùng (Fisher-Yates)
  function pickRandom(items, n, rng) {
    var r = typeof rng === 'function' ? rng : Math.random;
    var arr = items.slice();
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(r() * (i + 1));
      var tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
    }
    return arr.slice(0, Math.min(n, arr.length));
  }

  // Ghép chunk kết quả SpeechRecognition an toàn (tránh nhân đôi trên Android Chrome)
  function mergeFinalTranscript(prevFinal, nextChunk) {
    var a = String(prevFinal || '').trim();
    var b = String(nextChunk || '').trim();
    if (!b) return a;
    if (!a) return b;
    var la = a.toLowerCase();
    var lb = b.toLowerCase();
    if (la === lb || la.endsWith(lb)) return a;
    if (lb.startsWith(la)) return b;
    // Tìm phần trùng đuôi-đầu
    var aw = a.split(/\s+/);
    var bw = b.split(/\s+/);
    var maxOverlap = Math.min(aw.length, bw.length);
    for (var k = maxOverlap; k >= 1; k--) {
      var tail = aw.slice(aw.length - k).join(' ').toLowerCase();
      var head = bw.slice(0, k).join(' ').toLowerCase();
      if (tail === head) {
        return aw.concat(bw.slice(k)).join(' ');
      }
    }
    return a + ' ' + b;
  }

  // Phát hiện trình duyệt nhúng trong Zalo / Messenger / Facebook / Instagram...
  function detectInAppBrowser(userAgent) {
    var ua = String(userAgent || '');
    if (!ua) return { isInApp: false, appName: '' };
    if (/Zalo/i.test(ua)) return { isInApp: true, appName: 'Zalo' };
    if (/FBAN\/Messenger|FB_IAB.*Messenger|MessengerLite|Messenger/i.test(ua)) {
      return { isInApp: true, appName: 'Messenger' };
    }
    if (/FBAN|FBAV|FB_IAB|FBIOS|FB4A/i.test(ua)) return { isInApp: true, appName: 'Facebook' };
    if (/Instagram/i.test(ua)) return { isInApp: true, appName: 'Instagram' };
    if (/\bLine\//i.test(ua)) return { isInApp: true, appName: 'LINE' };
    if (/BytedanceWebview|musical_ly|TikTok/i.test(ua)) return { isInApp: true, appName: 'TikTok' };
    return { isInApp: false, appName: '' };
  }

  // ================= PHẦN TRÌNH DUYỆT: MP3 chung, TTS dự phòng, STT, ghi âm, mức âm =================
  var Browser = null;
  if (typeof window !== 'undefined') {
    var SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition || null;
    var hasTTS = 'speechSynthesis' in window && typeof window.SpeechSynthesisUtterance === 'function';
    var hasGetUserMedia = !!(navigator.mediaDevices && typeof navigator.mediaDevices.getUserMedia === 'function');
    var hasRec = !!(hasGetUserMedia && typeof window.MediaRecorder === 'function');
    var isSecure = !!(window.isSecureContext || location.hostname === 'localhost' || location.hostname === '127.0.0.1');

    // Trạng thái điều phối chung: audio và micro KHÔNG BAO GIỜ tranh thiết bị
    var audioState = 'idle'; // 'idle' | 'loading' | 'mp3' | 'tts' | 'playback' | 'meter' | 'recording' | 'recognizing'
    var listeners = [];
    var playbackListeners = [];
    var activeRec = null;          // { stop, cancel, recorder }
    var activeMeter = null;        // { stop, cancel }
    var activeRecognition = null;  // SpeechRecognition instance
    var activeAudioCleanup = null; // cleanup listeners & timers on sharedAudio
    var playToken = 0;             // token duy nhất cho MP3 / TTS / blob (KHÔNG BAO GIỜ bị releaseAll tự hủy)
    var cachedVoice = null;
    var voiceCacheReady = false;
    var audioCtx = null;
    var lastMediaStreamAt = 0;     // mốc đóng stream getUserMedia gần nhất để tránh tranh micro khi sang STT
    var sharedAudio = null;        // MỘT thẻ <audio> dùng chung cho toàn trang (giữ quyền phát trên iOS)
    var playbackInfo = { status: 'idle', key: '', source: '', fallbackFromMp3: false, reason: '', message: '', duration: 0 };

    function ensureSharedAudio() {
      if (sharedAudio) return sharedAudio;
      var el = document.getElementById('spSharedAudio') || document.createElement('audio');
      el.id = 'spSharedAudio';
      el.preload = 'auto';
      el.hidden = true;
      el.setAttribute('playsinline', '');
      el.setAttribute('webkit-playsinline', '');
      el.style.display = 'none';
      if (!el.parentNode && document.body) {
        document.body.appendChild(el);
      }
      sharedAudio = el;
      return sharedAudio;
    }

    function applyPlaybackRate(el, rate) {
      var r = (typeof rate === 'number' && rate > 0) ? rate : 1.0;
      try { el.defaultPlaybackRate = r; } catch (e) { }
      try { el.playbackRate = r; } catch (e) { }
      try { if ('preservesPitch' in el) el.preservesPitch = true; } catch (e) { }
      try { if ('mozPreservesPitch' in el) el.mozPreservesPitch = true; } catch (e) { }
      try { if ('webkitPreservesPitch' in el) el.webkitPreservesPitch = true; } catch (e) { }
    }

    function emitState(next) {
      audioState = next;
      for (var i = 0; i < listeners.length; i++) {
        try { listeners[i](audioState); } catch (e) { }
      }
    }

    function onStateChange(fn) {
      listeners.push(fn);
      return function () {
        var idx = listeners.indexOf(fn);
        if (idx >= 0) listeners.splice(idx, 1);
      };
    }

    function emitPlayback(info) {
      playbackInfo = {
        status: info.status || 'idle',
        key: info.key || '',
        source: info.source || '',
        fallbackFromMp3: !!info.fallbackFromMp3,
        reason: info.reason || '',
        message: info.message || '',
        duration: typeof info.duration === 'number' ? info.duration : 0
      };
      for (var i = 0; i < playbackListeners.length; i++) {
        try { playbackListeners[i](playbackInfo); } catch (e) { }
      }
    }

    function onPlaybackChange(fn) {
      playbackListeners.push(fn);
      return function () {
        var idx = playbackListeners.indexOf(fn);
        if (idx >= 0) playbackListeners.splice(idx, 1);
      };
    }

    function pickBestVoice(forceRefresh) {
      if (!hasTTS) return null;
      if (cachedVoice && voiceCacheReady && !forceRefresh) return cachedVoice;
      var voices = [];
      try { voices = window.speechSynthesis.getVoices() || []; } catch (e) { return null; }
      if (!voices.length) return null;
      // Ưu tiên giọng Anh-Mỹ rõ ràng, sau đó Anh-Anh và các giọng tiếng Anh khác
      var prefs = [
        function (v) { return /^en[-_]US$/i.test(v.lang) && /natural|neural|aria|jenny|ava|emma|andrew|google us english|samantha/i.test(v.name); },
        function (v) { return /^en[-_]US$/i.test(v.lang) && /zira|david|mark/i.test(v.name); },
        function (v) { return /^en[-_]US/i.test(v.lang); },
        function (v) { return /^en[-_]GB/i.test(v.lang) && /natural|neural|google|daniel|serena|sonia|libby/i.test(v.name); },
        function (v) { return /^en[-_]GB/i.test(v.lang); },
        function (v) { return /^en[-_]/i.test(v.lang); }
      ];
      for (var p = 0; p < prefs.length; p++) {
        for (var i = 0; i < voices.length; i++) {
          if (prefs[p](voices[i])) {
            cachedVoice = voices[i];
            voiceCacheReady = true;
            return cachedVoice;
          }
        }
      }
      return null;
    }

    function waitForVoices(timeoutMs) {
      if (!hasTTS) return Promise.resolve(null);
      var immediate = pickBestVoice(false);
      if (immediate) return Promise.resolve(immediate);
      var existing = [];
      try { existing = window.speechSynthesis.getVoices() || []; } catch (e) { }
      if (existing.length) return Promise.resolve(pickBestVoice(true));
      return new Promise(function (resolve) {
        var settled = false;
        function finish() {
          if (settled) return;
          settled = true;
          try { window.speechSynthesis.removeEventListener('voiceschanged', onChange); } catch (e) { }
          resolve(pickBestVoice(true));
        }
        function onChange() { finish(); }
        try { window.speechSynthesis.addEventListener('voiceschanged', onChange); } catch (e) { }
        setTimeout(finish, timeoutMs || 650);
      });
    }

    if (hasTTS) {
      try {
        window.speechSynthesis.addEventListener('voiceschanged', function () {
          pickBestVoice(true);
        });
        pickBestVoice(true);
      } catch (e) {
        try { window.speechSynthesis.onvoiceschanged = function () { pickBestVoice(true); }; } catch (x) { }
      }
    }

    // Dừng phát audio thẻ <audio> và SpeechSynthesis NHƯNG KHÔNG đụng playToken (dùng nội bộ)
    function haltAudioElementsOnly() {
      if (activeAudioCleanup) {
        var c = activeAudioCleanup;
        activeAudioCleanup = null;
        c();
      }
      if (sharedAudio) {
        try {
          sharedAudio.pause();
          sharedAudio.currentTime = 0;
        } catch (e) { }
      }
      if (hasTTS) {
        try {
          if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
            window.speechSynthesis.cancel();
          }
        } catch (e) { }
      }
    }

    function stopTTS() {
      playToken++;
      haltAudioElementsOnly();
      if (audioState === 'tts' || audioState === 'mp3' || audioState === 'loading') emitState('idle');
      emitPlayback({ status: 'idle', key: '', source: '' });
    }

    function stopPlayback() {
      playToken++;
      haltAudioElementsOnly();
      if (audioState === 'playback' || audioState === 'mp3' || audioState === 'loading' || audioState === 'tts') emitState('idle');
      emitPlayback({ status: 'idle', key: '', source: '' });
    }

    function stopRecognitionNow() {
      return new Promise(function (resolve) {
        var rec = activeRecognition;
        activeRecognition = null;
        if (!rec) {
          if (audioState === 'recognizing') emitState('idle');
          return resolve();
        }
        var done = false;
        function finish() {
          if (done) return;
          done = true;
          if (audioState === 'recognizing') emitState('idle');
          resolve();
        }
        var prevEnd = rec.onend;
        rec.onend = function () {
          if (typeof prevEnd === 'function') { try { prevEnd(); } catch (e) { } }
          finish();
        };
        try { rec.abort(); } catch (e) { finish(); }
        setTimeout(finish, 350);
      });
    }

    function stopMeterNow() {
      return new Promise(function (resolve) {
        var m = activeMeter;
        activeMeter = null;
        if (!m) {
          if (audioState === 'meter') emitState('idle');
          return resolve();
        }
        m.stop().then(function () {
          if (audioState === 'meter') emitState('idle');
          resolve();
        }, function () {
          if (audioState === 'meter') emitState('idle');
          resolve();
        });
      });
    }

    function stopRecordingNow() {
      return new Promise(function (resolve) {
        var r = activeRec;
        activeRec = null;
        if (!r) {
          if (audioState === 'recording') emitState('idle');
          return resolve();
        }
        r.cancel().then(function () {
          if (audioState === 'recording') emitState('idle');
          resolve();
        }, function () {
          if (audioState === 'recording') emitState('idle');
          resolve();
        });
      });
    }

    // Dừng đồng bộ mọi micro đang giữ (trước khi phát âm thanh để giữ user activation trên iOS)
    function haltMicsSync() {
      if (activeRecognition) {
        var rec = activeRecognition;
        activeRecognition = null;
        try { rec.abort(); } catch (e) { }
      }
      if (activeMeter) {
        var m = activeMeter;
        activeMeter = null;
        try { m.stop(); } catch (e) { }
      }
      if (activeRec) {
        var r = activeRec;
        activeRec = null;
        try { r.cancel(); } catch (e) { }
      }
    }

    // Dừng mọi nguồn audio/micro và chờ micro nhả hẳn trước khi mở thiết bị thu khác
    function releaseAll() {
      playToken++;
      haltAudioElementsOnly();
      emitPlayback({ status: 'idle', key: '', source: '' });
      return Promise.all([stopRecognitionNow(), stopMeterNow(), stopRecordingNow()]).then(function () {
        if (audioState !== 'idle') emitState('idle');
      });
    }

    function ensureAudioCtx() {
      var Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      if (!audioCtx) {
        try { audioCtx = new Ctx(); } catch (e) { return null; }
      }
      if (audioCtx.state === 'suspended') {
        try { audioCtx.resume(); } catch (e) { }
      }
      return audioCtx;
    }

    // Tìm cụm đang phát theo thời gian hiện tại (không phụ thuộc onboundary)
    function findActiveChunk(chunks, t, duration) {
      if (!Array.isArray(chunks) || !chunks.length) return -1;
      for (var i = 0; i < chunks.length; i++) {
        var c = chunks[i];
        if (t >= c.start && t <= c.end) return c.index !== undefined ? c.index : i;
      }
      if (duration > 0 && t >= duration) {
        var last = chunks[chunks.length - 1];
        return last.index !== undefined ? last.index : chunks.length - 1;
      }
      return chunks[0].index !== undefined ? chunks[0].index : 0;
    }

    function findTokenForChar(tokens, charIndex) {
      for (var i = 0; i < tokens.length; i++) {
        if (charIndex >= tokens[i].start && charIndex < tokens[i].end) return i;
        if (i + 1 < tokens.length && charIndex >= tokens[i].end && charIndex < tokens[i + 1].start) return i + 1;
      }
      return -1;
    }

    // Dự phòng bằng speechSynthesis (CHỈ dùng khi file MP3 lỗi hoặc không có file)
    function runSpeechFallback(text, opts, myToken, fallbackFromMp3) {
      var o = opts || {};
      var key = o.key || '';
      var content = String(text || '').trim();
      var clearCb = function () {
        if (typeof o.onChunk === 'function') o.onChunk(-1, 0, 0);
        if (typeof o.onWord === 'function') o.onWord(-1, false);
      };

      if (!content) {
        clearCb();
        return Promise.resolve({ ok: false, reason: 'empty', source: 'tts' });
      }
      if (!hasTTS) {
        clearCb();
        var noTtsMsg = 'Không tải được file âm thanh và trình duyệt không hỗ trợ đọc dự phòng.';
        if (myToken === playToken) {
          emitState('idle');
          emitPlayback({ status: 'error', key: key, source: 'tts', fallbackFromMp3: fallbackFromMp3, reason: 'no_tts', message: noTtsMsg });
        }
        return Promise.resolve({ ok: false, reason: 'no_tts', source: 'tts', message: noTtsMsg });
      }

      emitState('loading');
      emitPlayback({
        status: 'loading',
        key: key,
        source: 'tts',
        fallbackFromMp3: fallbackFromMp3,
        message: fallbackFromMp3 ? 'File MP3 lỗi, đang dùng giọng đọc dự phòng…' : 'Đang chuẩn bị giọng đọc dự phòng…'
      });

      function startWithVoice(voice) {
        if (myToken !== playToken) return Promise.resolve({ ok: false, cancelled: true, source: 'tts' });
        var tokens = tokenizeDisplay(content);
        var chunks = Array.isArray(o.chunks) ? o.chunks : null;
        var rate = typeof o.rate === 'number' ? o.rate : 1.0;

        return new Promise(function (resolve) {
          var u = new window.SpeechSynthesisUtterance(content);
          if (voice) {
            u.voice = voice;
            u.lang = voice.lang;
          } else {
            u.lang = 'en-US';
          }
          u.rate = rate;
          u.pitch = 1.0;

          var settled = false;
          var started = false;
          var sawBoundary = false;
          var estDuration = Math.max(0.8, (tokens.length * 0.42) / Math.max(0.5, rate));
          var chunkTimer = null;
          var startTimer = null;
          var maxTimer = null;
          var startedAt = 0;
          var lastChunkIdx = -1;

          function clearTimers() {
            if (chunkTimer) { clearInterval(chunkTimer); chunkTimer = null; }
            if (startTimer) { clearTimeout(startTimer); startTimer = null; }
            if (maxTimer) { clearTimeout(maxTimer); maxTimer = null; }
          }

          function done(res) {
            if (settled) return;
            settled = true;
            clearTimers();
            if (activeAudioCleanup === cleanup) activeAudioCleanup = null;
            clearCb();
            if (myToken === playToken) {
              if (audioState === 'tts' || audioState === 'loading') emitState('idle');
              if (res.ok || res.cancelled) {
                emitPlayback({ status: 'idle', key: key, source: 'tts', fallbackFromMp3: fallbackFromMp3 });
              } else {
                emitPlayback({
                  status: 'error',
                  key: key,
                  source: 'tts',
                  fallbackFromMp3: fallbackFromMp3,
                  reason: res.reason || 'tts_error',
                  message: res.message || errorMessageVi('tts_error')
                });
              }
            }
            resolve(res);
          }

          function cleanup() {
            done({ ok: false, cancelled: true, source: 'tts' });
          }
          activeAudioCleanup = cleanup;

          u.onstart = function () {
            if (myToken !== playToken) return done({ ok: false, cancelled: true, source: 'tts' });
            started = true;
            startedAt = Date.now();
            if (startTimer) { clearTimeout(startTimer); startTimer = null; }
            emitState('tts');
            emitPlayback({
              status: 'playing',
              key: key,
              source: 'tts',
              fallbackFromMp3: fallbackFromMp3,
              message: fallbackFromMp3 ? 'Đang phát bằng giọng đọc dự phòng (MP3 lỗi)' : 'Đang phát bằng giọng đọc dự phòng'
            });
            // Tô sáng theo cụm theo thời gian ước lượng (không phụ thuộc onboundary)
            if (chunks && chunks.length && typeof o.onChunk === 'function') {
              var totalSpan = chunks[chunks.length - 1].end || estDuration;
              var tick = function () {
                if (myToken !== playToken || settled) return;
                var elapsed = (Date.now() - startedAt) / 1000;
                var mapped = totalSpan * Math.min(1, elapsed / estDuration);
                var ci = findActiveChunk(chunks, mapped, totalSpan);
                if (ci !== lastChunkIdx) {
                  lastChunkIdx = ci;
                  o.onChunk(ci, mapped, totalSpan);
                }
              };
              tick();
              chunkTimer = setInterval(tick, 90);
            }
          };

          u.onboundary = function (ev) {
            if (myToken !== playToken) return;
            if (ev && (ev.name === 'word' || ev.name === undefined)) {
              sawBoundary = true;
              var idx = findTokenForChar(tokens, ev.charIndex || 0);
              if (idx >= 0 && typeof o.onWord === 'function') o.onWord(idx, true);
            }
          };

          u.onend = function () {
            done({ ok: true, source: 'tts', fallbackFromMp3: fallbackFromMp3, boundarySupported: sawBoundary });
          };

          u.onerror = function (ev) {
            var code = ev && ev.error ? ev.error : 'tts_error';
            var cancelled = myToken !== playToken || code === 'canceled' || code === 'interrupted';
            if (cancelled) return done({ ok: false, cancelled: true, source: 'tts' });
            var msg = code === 'not-allowed'
              ? 'Trình duyệt đang chặn tự phát âm thanh. Em bấm lại nút Nghe và tăng âm lượng media nhé.'
              : 'Không phát được giọng đọc dự phòng (' + code + '). Em kiểm tra âm lượng media hoặc mở bằng Chrome/Safari.';
            done({ ok: false, cancelled: false, reason: code, source: 'tts', message: msg });
          };

          // Chỉ gọi cancel() khi thực sự có hàng đợi đang chạy để tránh lỗi tự hủy trên Chrome/Safari
          var needCancel = false;
          try {
            needCancel = !!(window.speechSynthesis.speaking || window.speechSynthesis.pending);
            if (window.speechSynthesis.paused) window.speechSynthesis.resume();
          } catch (e) { }

          function fireSpeak() {
            if (myToken !== playToken || settled) return;
            try {
              if (window.speechSynthesis.paused) window.speechSynthesis.resume();
              window.speechSynthesis.speak(u);
            } catch (e) {
              return done({ ok: false, reason: 'tts_error', source: 'tts', message: 'Không gọi được giọng đọc dự phòng của trình duyệt.' });
            }
            // Nếu sau 2.8s mà onstart chưa chạy -> báo lỗi rõ ràng thay vì im lặng
            startTimer = setTimeout(function () {
              if (!started && !settled) {
                done({
                  ok: false,
                  reason: 'tts_timeout',
                  source: 'tts',
                  message: 'Giọng đọc của trình duyệt không phản hồi. Em hãy bấm lại nút Nghe hoặc mở bằng Chrome/Safari.'
                });
              }
            }, 2800);
          }

          if (needCancel) {
            try { window.speechSynthesis.cancel(); } catch (e) { }
            setTimeout(fireSpeak, 90);
          } else {
            fireSpeak();
          }

          // Safeguard chống treo onend trên trình duyệt di động (CHỈ resolve ok nếu đã onstart)
          var maxMs = Math.max(5000, estDuration * 1000 + 4500);
          maxTimer = setTimeout(function () {
            if (started) done({ ok: true, source: 'tts', fallbackFromMp3: fallbackFromMp3, timedOut: true });
            else done({ ok: false, reason: 'tts_timeout', source: 'tts', message: 'Không nghe thấy phản hồi từ giọng đọc dự phòng.' });
          }, maxMs);
        });
      }

      var immediate = pickBestVoice(false);
      if (immediate) return startWithVoice(immediate);
      return waitForVoices(650).then(startWithVoice);
    }

    // Phát clip âm thanh chính: ưu tiên MP3 bằng MỘT thẻ <audio> dùng chung, lỗi mới dự phòng TTS
    function playClip(opts) {
      var o = opts || {};
      var myToken = ++playToken;
      var key = o.key || '';
      var src = o.src || '';
      var text = String(o.text || '').trim();
      var rate = typeof o.rate === 'number' ? o.rate : 1.0;
      var chunks = Array.isArray(o.chunks) ? o.chunks : null;
      var allowFallback = o.allowFallback !== false;

      // Dừng micro và âm thanh cũ đồng bộ để KHÔNG làm mất user gesture trên iOS Safari
      haltMicsSync();
      haltAudioElementsOnly();

      if (!src) {
        if (!allowFallback || !text) {
          emitState('idle');
          emitPlayback({ status: 'error', key: key, source: 'mp3', reason: 'missing_src', message: 'Chưa có file âm thanh cho mục này.' });
          return Promise.resolve({ ok: false, reason: 'missing_src' });
        }
        return runSpeechFallback(text, o, myToken, true);
      }

      var el = ensureSharedAudio();
      emitState('loading');
      emitPlayback({ status: 'loading', key: key, source: 'mp3', message: 'Đang tải âm thanh…' });

      return new Promise(function (resolve) {
        var settled = false;
        var chunkTimer = null;
        var lastChunkIdx = -1;
        var fellBack = false;
        var loadGuard = null;

        function clearChunkHighlight() {
          if (typeof o.onChunk === 'function') o.onChunk(-1, 0, 0);
        }

        function removeListeners() {
          if (chunkTimer) { clearInterval(chunkTimer); chunkTimer = null; }
          if (loadGuard) { clearTimeout(loadGuard); loadGuard = null; }
          el.removeEventListener('playing', onPlaying);
          el.removeEventListener('loadedmetadata', onMeta);
          el.removeEventListener('timeupdate', onTick);
          el.removeEventListener('ended', onEnded);
          el.removeEventListener('error', onError);
        }

        function finish(res) {
          if (settled) return;
          settled = true;
          removeListeners();
          if (activeAudioCleanup === cleanup) activeAudioCleanup = null;
          clearChunkHighlight();
          if (myToken === playToken && !fellBack) {
            if (audioState === 'mp3' || audioState === 'loading') emitState('idle');
            if (res.ok || res.cancelled) {
              emitPlayback({ status: 'idle', key: key, source: 'mp3' });
            } else {
              emitPlayback({
                status: 'error',
                key: key,
                source: 'mp3',
                reason: res.reason || 'audio_error',
                message: res.message || errorMessageVi(res.reason || 'audio_error')
              });
            }
          }
          resolve(res);
        }

        function fallbackOrFail(reason, detailMsg) {
          if (myToken !== playToken || settled) return;
          if (allowFallback && text && reason !== 'autoplay_blocked') {
            fellBack = true;
            settled = true;
            removeListeners();
            if (activeAudioCleanup === cleanup) activeAudioCleanup = null;
            clearChunkHighlight();
            runSpeechFallback(text, o, myToken, true).then(resolve);
          } else {
            finish({ ok: false, reason: reason, source: 'mp3', message: detailMsg });
          }
        }

        function cleanup() {
          if (settled) return;
          settled = true;
          removeListeners();
          clearChunkHighlight();
          resolve({ ok: false, cancelled: true, source: 'mp3' });
        }

        function updateChunk() {
          if (!chunks || !chunks.length || typeof o.onChunk !== 'function' || myToken !== playToken) return;
          var dur = Number.isFinite(el.duration) && el.duration > 0 ? el.duration : (chunks[chunks.length - 1].end || 0);
          var ci = findActiveChunk(chunks, el.currentTime || 0, dur);
          if (ci !== lastChunkIdx) {
            lastChunkIdx = ci;
            o.onChunk(ci, el.currentTime || 0, dur);
          }
        }

        function onMeta() {
          applyPlaybackRate(el, rate);
        }

        function onPlaying() {
          if (myToken !== playToken || settled) return;
          if (loadGuard) { clearTimeout(loadGuard); loadGuard = null; }
          applyPlaybackRate(el, rate);
          emitState('mp3');
          emitPlayback({
            status: 'playing',
            key: key,
            source: 'mp3',
            duration: Number.isFinite(el.duration) ? el.duration : 0,
            message: rate < 0.9 ? 'Đang phát giọng mẫu MP3 (0.75× chậm)…' : 'Đang phát giọng mẫu MP3…'
          });
          updateChunk();
          if (chunks && chunks.length && !chunkTimer) {
            chunkTimer = setInterval(updateChunk, 50);
          }
        }

        function onTick() {
          updateChunk();
        }

        function onEnded() {
          if (myToken !== playToken || settled) return;
          finish({ ok: true, source: 'mp3', duration: Number.isFinite(el.duration) ? el.duration : 0 });
        }

        function onError() {
          if (myToken !== playToken || settled) return;
          fallbackOrFail('mp3_load_error', 'Không tải được file MP3. Em kiểm tra kết nối mạng rồi bấm thử lại.');
        }

        activeAudioCleanup = cleanup;
        el.addEventListener('playing', onPlaying);
        el.addEventListener('loadedmetadata', onMeta);
        el.addEventListener('timeupdate', onTick);
        el.addEventListener('ended', onEnded);
        el.addEventListener('error', onError);

        // Chống treo trạng thái "Đang tải" nếu mạng quá chậm/rớt
        loadGuard = setTimeout(function () {
          if (myToken === playToken && !settled && el.readyState < 2) {
            fallbackOrFail('mp3_timeout', 'Tải âm thanh quá lâu. Em kiểm tra mạng rồi thử lại nhé.');
          }
        }, 7000);

        try {
          el.src = src;
          applyPlaybackRate(el, rate);
          el.load();
          var playPromise = el.play();
          if (playPromise && typeof playPromise.then === 'function') {
            playPromise.catch(function (err) {
              if (myToken !== playToken || settled) return;
              var name = err && err.name;
              if (name === 'AbortError') return; // đã bị bấm câu khác ngắt
              if (name === 'NotAllowedError') {
                fallbackOrFail(
                  'autoplay_blocked',
                  'Trình duyệt chặn phát tự động. Em bấm trực tiếp vào nút Nghe (và kiểm tra đã mở bằng Chrome/Safari).'
                );
              } else {
                fallbackOrFail(
                  'mp3_play_error',
                  'Không phát được file âm thanh (' + (name || 'lỗi trình phát') + ').'
                );
              }
            });
          }
        } catch (e) {
          fallbackOrFail('mp3_play_error', 'Trình duyệt không phát được file âm thanh.');
        }
      });
    }

    // Giữ hàm speak() tương thích ngược — nay đã sửa triệt để lỗi tự hủy token
    function speak(text, opts) {
      var o = opts || {};
      var myToken = ++playToken;
      haltMicsSync();
      haltAudioElementsOnly();
      return runSpeechFallback(text, o, myToken, !!o.fallbackFromMp3);
    }

    // Phát bản ghi giọng của học sinh bằng CÙNG thẻ <audio> dùng chung (tốc độ luôn 1.0×)
    function playBlobUrl(url, optsOrEnd) {
      var o = typeof optsOrEnd === 'function' ? { onEnd: optsOrEnd } : (optsOrEnd || {});
      var myToken = ++playToken;
      var key = o.key || 'my-rec';
      haltMicsSync();
      haltAudioElementsOnly();
      if (!url) {
        if (typeof o.onEnd === 'function') o.onEnd(false);
        return Promise.resolve(false);
      }

      var el = ensureSharedAudio();
      emitState('playback');
      emitPlayback({ status: 'playing', key: key, source: 'blob', message: 'Đang phát lại giọng của em…' });

      return new Promise(function (resolve) {
        var settled = false;
        function removeListeners() {
          el.removeEventListener('ended', onDone);
          el.removeEventListener('error', onErr);
        }
        function finish(ok, reason) {
          if (settled) return;
          settled = true;
          removeListeners();
          if (activeAudioCleanup === cleanup) activeAudioCleanup = null;
          if (myToken === playToken) {
            if (audioState === 'playback') emitState('idle');
            if (ok) emitPlayback({ status: 'idle', key: key, source: 'blob' });
            else emitPlayback({ status: 'error', key: key, source: 'blob', reason: reason || 'playback_error', message: 'Không phát lại được bản ghi âm trên thiết bị này.' });
          }
          if (typeof o.onEnd === 'function') o.onEnd(ok);
          resolve(ok);
        }
        function cleanup() {
          if (settled) return;
          settled = true;
          removeListeners();
          if (typeof o.onEnd === 'function') o.onEnd(false);
          resolve(false);
        }
        function onDone() { finish(true); }
        function onErr() { finish(false, 'playback_error'); }

        activeAudioCleanup = cleanup;
        el.addEventListener('ended', onDone);
        el.addEventListener('error', onErr);
        try {
          el.src = url;
          applyPlaybackRate(el, 1.0);
          el.load();
          var pp = el.play();
          if (pp && typeof pp.catch === 'function') {
            pp.catch(function (err) {
              if (err && err.name === 'AbortError') return cleanup();
              finish(false, err && err.name === 'NotAllowedError' ? 'autoplay_blocked' : 'playback_error');
            });
          }
        } catch (e) {
          finish(false, 'playback_error');
        }
      });
    }

    // ---------- Bộ đo mức âm từ một MediaStream sẵn có (KHÔNG mở stream mới!) ----------
    function attachLevelMeter(stream, onLevel) {
      var ctx = ensureAudioCtx();
      if (!ctx || !stream || typeof ctx.createMediaStreamSource !== 'function') {
        return {
          getPeak: function () { return 0; },
          stop: function () { }
        };
      }
      var source = null;
      var analyser = null;
      var timer = null;
      var peak = 0;
      var stopped = false;

      try {
        source = ctx.createMediaStreamSource(stream);
        analyser = ctx.createAnalyser();
        analyser.fftSize = 256;
        analyser.smoothingTimeConstant = 0.6;
        source.connect(analyser);
        var buf = new Uint8Array(analyser.fftSize);
        timer = setInterval(function () {
          if (stopped) return;
          analyser.getByteTimeDomainData(buf);
          var sumSq = 0;
          for (var i = 0; i < buf.length; i++) {
            var v = (buf[i] - 128) / 128;
            sumSq += v * v;
          }
          var rms = Math.sqrt(sumSq / buf.length);
          var norm = Math.min(1, rms * 3.8);
          if (norm > peak) peak = norm;
          if (typeof onLevel === 'function') {
            try { onLevel(norm, peak); } catch (e) { }
          }
        }, 65);
      } catch (e) {
        // Bỏ qua nếu Web Audio không gắn được stream
      }

      return {
        getPeak: function () { return peak; },
        stop: function () {
          if (stopped) return;
          stopped = true;
          if (timer) { clearInterval(timer); timer = null; }
          try { if (source) source.disconnect(); } catch (e) { }
          try { if (analyser) analyser.disconnect(); } catch (e) { }
        }
      };
    }

    function mapMediaError(err) {
      if (err && err.code) return err;
      var name = err && err.name;
      if (name === 'NotAllowedError' || name === 'PermissionDeniedError' || name === 'SecurityError') {
        return { code: 'denied', raw: err };
      }
      if (name === 'NotFoundError' || name === 'DevicesNotFoundError') {
        return { code: 'no_mic', raw: err };
      }
      if (name === 'NotReadableError' || name === 'TrackStartError') {
        return { code: 'mic_busy', raw: err };
      }
      return { code: 'error', raw: err };
    }

    // Kiểm tra micro độc lập (vạch mức âm), tự dừng audio & STT trước khi mở micro
    function startMicTest(opts) {
      var o = opts || {};
      var maxMs = o.maxMs || 6000;
      if (!hasGetUserMedia) return Promise.reject({ code: 'no_mic' });
      if (!isSecure) return Promise.reject({ code: 'insecure' });

      return releaseAll().then(function () {
        ensureAudioCtx();
        return navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
      }).then(function (stream) {
        var stopped = false;
        var maxTimer = null;
        var meter = attachLevelMeter(stream, o.onLevel);
        var resolveStop = null;
        var stopPromise = new Promise(function (res) { resolveStop = res; });

        function finish() {
          if (stopped) return;
          stopped = true;
          if (maxTimer) { clearTimeout(maxTimer); maxTimer = null; }
          var peak = meter.getPeak();
          meter.stop();
          stream.getTracks().forEach(function (t) { try { t.stop(); } catch (e) { } });
          lastMediaStreamAt = Date.now();
          if (activeMeter === controller) activeMeter = null;
          if (audioState === 'meter') emitState('idle');
          var summary = { peakLevel: peak, hadSound: peak >= 0.05 };
          resolveStop(summary);
          if (typeof o.onStop === 'function') o.onStop(summary);
        }

        var controller = {
          stop: function () {
            finish();
            return stopPromise;
          }
        };
        activeMeter = controller;
        emitState('meter');
        maxTimer = setTimeout(finish, maxMs);
        return controller;
      }).catch(function (err) {
        throw mapMediaError(err);
      });
    }

    function pickMimeType() {
      if (!window.MediaRecorder || typeof window.MediaRecorder.isTypeSupported !== 'function') return '';
      var candidates = [
        'audio/webm;codecs=opus',
        'audio/webm',
        'audio/mp4',
        'audio/ogg;codecs=opus',
        'audio/ogg'
      ];
      for (var i = 0; i < candidates.length; i++) {
        try {
          if (window.MediaRecorder.isTypeSupported(candidates[i])) return candidates[i];
        } catch (e) { }
      }
      return '';
    }

    // Ghi âm bằng MediaRecorder + vạch mức âm dùng CHUNG MỘT MediaStream (KHÔNG tranh micro)
    function startRecording(opts) {
      var o = opts || {};
      var maxMs = o.maxMs || 60000;
      if (!hasRec) return Promise.reject({ code: 'rec_unsupported' });
      if (!isSecure) return Promise.reject({ code: 'insecure' });

      return releaseAll().then(function () {
        ensureAudioCtx();
        return navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
      }).then(function (stream) {
        var mime = pickMimeType();
        var recorder;
        try {
          recorder = mime ? new window.MediaRecorder(stream, { mimeType: mime }) : new window.MediaRecorder(stream);
        } catch (e) {
          stream.getTracks().forEach(function (t) { try { t.stop(); } catch (x) { } });
          lastMediaStreamAt = Date.now();
          throw { code: 'rec_unsupported' };
        }
        var meter = attachLevelMeter(stream, o.onLevel);
        var chunks = [];
        var discarded = false;
        var maxTimer = null;
        var startedAt = Date.now();
        var resolveStop = null;
        var stopPromise = new Promise(function (res) { resolveStop = res; });

        function releaseTracks() {
          meter.stop();
          stream.getTracks().forEach(function (t) { try { t.stop(); } catch (e) { } });
          lastMediaStreamAt = Date.now();
        }

        recorder.ondataavailable = function (ev) {
          if (ev && ev.data && ev.data.size > 0) chunks.push(ev.data);
        };
        recorder.onstop = function () {
          if (maxTimer) { clearTimeout(maxTimer); maxTimer = null; }
          var peak = meter.getPeak();
          releaseTracks();
          if (activeRec && activeRec.recorder === recorder) activeRec = null;
          if (audioState === 'recording') emitState('idle');
          if (discarded || !chunks.length) {
            resolveStop(null);
            if (typeof o.onStop === 'function') o.onStop(null);
            return;
          }
          var blobType = recorder.mimeType || mime || 'audio/webm';
          var blob = new Blob(chunks, { type: blobType });
          var url = URL.createObjectURL(blob);
          var info = {
            blob: blob,
            url: url,
            mimeType: blobType,
            durationSec: Math.max(1, Math.round((Date.now() - startedAt) / 1000)),
            peakLevel: peak,
            hadSound: peak >= 0.045
          };
          resolveStop(info);
          if (typeof o.onStop === 'function') o.onStop(info);
        };
        recorder.onerror = function () {
          discarded = true;
          try { if (recorder.state !== 'inactive') recorder.stop(); else { releaseTracks(); resolveStop(null); } } catch (e) { releaseTracks(); resolveStop(null); }
        };

        var controller = {
          recorder: recorder,
          stop: function () {
            if (recorder.state !== 'inactive') {
              try { recorder.stop(); } catch (e) { releaseTracks(); resolveStop(null); }
            }
            return stopPromise;
          },
          cancel: function () {
            discarded = true;
            if (recorder.state !== 'inactive') {
              try { recorder.stop(); } catch (e) { releaseTracks(); resolveStop(null); }
            } else {
              releaseTracks();
              resolveStop(null);
            }
            return stopPromise;
          }
        };
        activeRec = controller;
        emitState('recording');
        recorder.start();
        maxTimer = setTimeout(function () { controller.stop(); }, maxMs);
        return controller;
      }).catch(function (err) {
        throw mapMediaError(err);
      });
    }

    // Nhận diện giọng nói bằng SpeechRecognition
    // KHÔNG mở getUserMedia song song (tránh tranh micro trên iOS/Android); dùng sự kiện gốc của SpeechRecognition cho chỉ báo tín hiệu
    function startRecognition(opts) {
      var o = opts || {};
      if (!SpeechRec) return Promise.reject({ code: 'unsupported' });
      if (!isSecure) return Promise.reject({ code: 'insecure' });

      return releaseAll().then(function () {
        // Chờ một nhịp ngắn nếu vừa đóng getUserMedia để hệ điều hành di động nhả phần cứng micro
        var since = Date.now() - lastMediaStreamAt;
        if (lastMediaStreamAt && since < 160) {
          return new Promise(function (res) { setTimeout(res, 160 - since); });
        }
      }).then(function () {
        var rec;
        try {
          rec = new SpeechRec();
        } catch (e) {
          throw { code: 'unsupported' };
        }
        var userStopped = false;
        var keepAlive = !!o.keepAlive;
        var finalText = '';
        var lastInterim = '';
        var lastError = null;
        var restartTimer = null;
        var endedFired = false;

        rec.lang = o.lang || 'en-US';
        rec.interimResults = true;
        rec.maxAlternatives = 1;
        try { rec.continuous = !!o.continuous; } catch (e) { }

        function notifyActivity(phase, level) {
          if (typeof o.onActivity === 'function') {
            try { o.onActivity({ phase: phase, level: level }); } catch (e) { }
          }
        }

        function fullTranscript() {
          return mergeFinalTranscript(finalText, lastInterim);
        }

        function fireEnd() {
          if (endedFired) return;
          endedFired = true;
          if (restartTimer) { clearTimeout(restartTimer); restartTimer = null; }
          if (activeRecognition === rec) activeRecognition = null;
          if (audioState === 'recognizing') emitState('idle');
          if (typeof o.onEnd === 'function') o.onEnd(fullTranscript(), lastError);
        }

        rec.onaudiostart = function () { notifyActivity('audio', 0.15); };
        rec.onsoundstart = function () { notifyActivity('sound', 0.5); };
        rec.onspeechstart = function () { notifyActivity('speech', 0.85); };
        rec.onspeechend = function () { notifyActivity('audio', 0.25); };
        rec.onsoundend = function () { notifyActivity('waiting', 0.08); };

        rec.onresult = function (event) {
          var interim = '';
          for (var i = event.resultIndex || 0; i < event.results.length; i++) {
            var res = event.results[i];
            if (!res || !res[0]) continue;
            var piece = String(res[0].transcript || '');
            if (res.isFinal) {
              finalText = mergeFinalTranscript(finalText, piece);
            } else {
              interim += (interim ? ' ' : '') + piece;
            }
          }
          lastInterim = interim.trim();
          notifyActivity('result', 0.92);
          if (typeof o.onResult === 'function') {
            o.onResult({ finalText: finalText, interimText: lastInterim, transcript: fullTranscript() });
          }
        };

        rec.onerror = function (event) {
          var code = (event && event.error) || 'error';
          if (code === 'aborted' && userStopped) return;
          if (code === 'no-speech' && keepAlive && !userStopped) return;
          lastError = code;
          if (code === 'not-allowed' || code === 'service-not-allowed') {
            userStopped = true;
          }
          if (typeof o.onError === 'function') o.onError(code);
        };

        rec.onend = function () {
          if (lastInterim) {
            finalText = mergeFinalTranscript(finalText, lastInterim);
            lastInterim = '';
          }
          if (keepAlive && !userStopped && !lastError) {
            restartTimer = setTimeout(function () {
              if (userStopped || activeRecognition !== rec) return fireEnd();
              try {
                rec.start();
              } catch (e) {
                fireEnd();
              }
            }, 180);
            return;
          }
          fireEnd();
        };

        activeRecognition = rec;
        emitState('recognizing');
        notifyActivity('waiting', 0.05);
        try {
          rec.start();
        } catch (err) {
          activeRecognition = null;
          emitState('idle');
          throw { code: 'error', raw: err };
        }

        return {
          stop: function () {
            userStopped = true;
            if (restartTimer) { clearTimeout(restartTimer); restartTimer = null; }
            try { rec.stop(); } catch (e) { fireEnd(); }
            setTimeout(fireEnd, 600);
          },
          abort: function () {
            userStopped = true;
            if (restartTimer) { clearTimeout(restartTimer); restartTimer = null; }
            try { rec.abort(); } catch (e) { fireEnd(); }
            setTimeout(fireEnd, 350);
          },
          getTranscript: fullTranscript
        };
      });
    }

    // Hiệu ứng âm thanh nhẹ bằng Web Audio (có nút bật/tắt riêng, KHÔNG tắt giọng đọc mẫu)
    function playTone(type, enabled) {
      if (!enabled) return;
      var ctx = ensureAudioCtx();
      if (!ctx) return;
      var now = ctx.currentTime;
      var seq = [];
      if (type === 'tick') seq = [[660, 0, 0.06, 0.04]];
      else if (type === 'start') seq = [[523.25, 0, 0.11, 0.06], [783.99, 0.1, 0.18, 0.06]];
      else if (type === 'grow') seq = [[523.25, 0, 0.14, 0.06], [659.25, 0.1, 0.14, 0.06], [783.99, 0.2, 0.22, 0.07]];
      else if (type === 'forest') seq = [[523.25, 0, 0.16, 0.07], [659.25, 0.11, 0.16, 0.07], [783.99, 0.22, 0.18, 0.07], [1046.5, 0.34, 0.42, 0.08]];
      else if (type === 'soft') seq = [[440, 0, 0.09, 0.035]];
      for (var i = 0; i < seq.length; i++) {
        var note = seq[i];
        try {
          var osc = ctx.createOscillator();
          var gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(note[0], now + note[1]);
          gain.gain.setValueAtTime(0.0001, now + note[1]);
          gain.gain.exponentialRampToValueAtTime(note[3], now + note[1] + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + note[1] + note[2]);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + note[1]);
          osc.stop(now + note[1] + note[2] + 0.02);
        } catch (e) { }
      }
    }

    function errorInfo(code) {
      if (code === 'not-allowed' || code === 'service-not-allowed' || code === 'denied') {
        return {
          code: code,
          kind: 'perm',
          title: 'Chưa cho phép quyền micro',
          detail: 'Em hãy bấm biểu tượng ổ khóa (hoặc Cài đặt trang web) trên thanh địa chỉ → chọn Cho phép Micro → tải lại trang. Trong lúc chờ, em vẫn nghe mẫu, và có thể thử ghi âm / tự chấm.'
        };
      }
      if (code === 'no-speech' || code === 'silent_recording') {
        return {
          code: code,
          kind: 'silent',
          title: 'Không nghe thấy tiếng',
          detail: 'Máy chưa bắt được giọng nói rõ ràng. Em kiểm tra đã tắt chế độ im lặng/tai nghe chưa, nói to rõ hơn và đưa micro gần miệng hơn nhé. Em vẫn có thể ghi âm nghe lại hoặc tự chấm.'
        };
      }
      if (code === 'unsupported') {
        return {
          code: code,
          kind: 'unsupported',
          title: 'Trình duyệt không hỗ trợ chấm giọng nói',
          detail: 'Trình duyệt hiện tại chưa có tính năng nhận dạng giọng nói tự động để chấm %. Em có thể mở bằng Chrome (Android/máy tính) hoặc Safari mới (iPhone). Ngay tại đây em vẫn nghe mẫu, ghi âm nghe lại và tự chấm được.'
        };
      }
      if (code === 'rec_unsupported') {
        return {
          code: code,
          kind: 'unsupported',
          title: 'Trình duyệt chưa hỗ trợ ghi âm trực tiếp',
          detail: 'Em hãy mở bằng Chrome hoặc Safari bản mới để ghi âm giọng mình. Trong lúc đó em vẫn nghe mẫu và tự luyện thành tiếng được.'
        };
      }
      if (code === 'network') {
        return {
          code: code,
          kind: 'network',
          title: 'Lỗi mạng khi chấm giọng nói',
          detail: 'Chức năng nhận dạng giọng nói cần kết nối Internet ổn định. Em kiểm tra Wi-Fi/4G rồi thử lại — hoặc dùng ngay mục Ghi âm nghe lại & Tự chấm bên dưới.'
        };
      }
      if (code === 'insecure') {
        return {
          code: code,
          kind: 'insecure',
          title: 'Cần mở trang qua HTTPS',
          detail: 'Trình duyệt khóa micro khi mở trang không phải HTTPS (hoặc localhost). Em vẫn nghe được giọng mẫu MP3 bình thường.'
        };
      }
      if (code === 'no_mic' || code === 'audio-capture') {
        return {
          code: code,
          kind: 'nomic',
          title: 'Không tìm thấy micro',
          detail: 'Thiết bị chưa có micro khả dụng hoặc micro đang gặp lỗi. Em kiểm tra tai nghe/cắm micro, hoặc tiếp tục nghe mẫu và tự chấm.'
        };
      }
      if (code === 'mic_busy') {
        return {
          code: code,
          kind: 'nomic',
          title: 'Micro đang được ứng dụng khác dùng',
          detail: 'Em hãy đóng ứng dụng gọi điện/ghi âm khác (hoặc tab khác đang bật micro) rồi bấm thử lại.'
        };
      }
      if (code === 'autoplay_blocked') {
        return {
          code: code,
          kind: 'autoplay',
          title: 'Trình duyệt chặn phát âm thanh',
          detail: 'Em bấm trực tiếp vào nút Nghe, tăng âm lượng media và tắt chế độ im lặng. Nếu đang mở trong Zalo/Messenger/Facebook, hãy mở bằng Chrome hoặc Safari.'
        };
      }
      return {
        code: code || 'error',
        kind: 'other',
        title: 'Chưa nhận dạng được giọng nói',
        detail: 'Micro hoặc bộ nhận dạng tạm thời gặp trục trặc. Em thử bấm lại, hoặc dùng mục Ghi âm nghe lại & Tự chấm bên dưới.'
      };
    }

    function errorMessageVi(code) {
      var info = errorInfo(code);
      return info.title + ': ' + info.detail;
    }

    window.addEventListener('pagehide', function () { releaseAll(); });
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) releaseAll();
    });

    Browser = {
      hasTTS: hasTTS,
      hasSTT: !!SpeechRec,
      hasRecorder: hasRec,
      hasMicMeter: hasGetUserMedia,
      isSecure: isSecure,
      getState: function () { return audioState; },
      getPlaybackInfo: function () { return playbackInfo; },
      onStateChange: onStateChange,
      onPlaybackChange: onPlaybackChange,
      playClip: playClip,
      speak: speak,
      stopTTS: stopTTS,
      playBlobUrl: playBlobUrl,
      stopPlayback: stopPlayback,
      startMicTest: startMicTest,
      stopMicTest: stopMeterNow,
      startRecording: startRecording,
      stopRecording: stopRecordingNow,
      startRecognition: startRecognition,
      stopRecognition: stopRecognitionNow,
      releaseAll: releaseAll,
      unlockAudio: ensureAudioCtx,
      playTone: playTone,
      errorInfo: errorInfo,
      errorMessageVi: errorMessageVi,
      detectInAppBrowser: function () { return detectInAppBrowser(navigator.userAgent); }
    };
  }

  var API = {
    CONTRACTIONS: CONTRACTIONS,
    expandWord: expandWord,
    tokenizeDisplay: tokenizeDisplay,
    normalizeTokens: normalizeTokens,
    compareAnswer: compareAnswer,
    analyzePersonal: analyzePersonal,
    buildRecallMask: buildRecallMask,
    keywordIndexSet: keywordIndexSet,
    sortReviewQueue: sortReviewQueue,
    pickRandom: pickRandom,
    mergeFinalTranscript: mergeFinalTranscript,
    detectInAppBrowser: detectInAppBrowser,
    browser: Browser
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = API;
  }
  if (root) {
    root.SpeakingEngine = API;
  }
})(typeof window !== 'undefined' ? window : null);
