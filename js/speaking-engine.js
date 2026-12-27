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

  // ================= PHẦN TRÌNH DUYỆT: TTS, STT, MediaRecorder, âm thanh nhẹ =================
  var Browser = null;
  if (typeof window !== 'undefined') {
    var SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition || null;
    var hasTTS = 'speechSynthesis' in window && typeof window.SpeechSynthesisUtterance === 'function';
    var hasRec = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && typeof window.MediaRecorder === 'function');
    var isSecure = !!(window.isSecureContext || location.hostname === 'localhost' || location.hostname === '127.0.0.1');

    // Khởi tạo điều phối micro/audio duy nhất
    var audioState = 'idle'; // 'idle' | 'tts' | 'playback' | 'recording' | 'recognizing'
    var listeners = [];
    var activeRec = null;          // { stop, abort, promise }
    var activeRecognition = null;  // SpeechRecognition instance
    var activeAudioEl = null;      // HTMLAudioElement
    var ttsToken = 0;
    var cachedVoice = null;
    var audioCtx = null;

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

    function pickBestVoice() {
      if (!hasTTS) return null;
      var voices = [];
      try { voices = window.speechSynthesis.getVoices() || []; } catch (e) { return null; }
      if (!voices.length) return null;
      var prefs = [
        function (v) { return /^en-GB/i.test(v.lang) && /natural|neural|google|daniel|serena|sonia|libby/i.test(v.name); },
        function (v) { return /^en-US/i.test(v.lang) && /natural|neural|google|samantha|aria|jenny|ava/i.test(v.name); },
        function (v) { return /^en-GB/i.test(v.lang); },
        function (v) { return /^en-US/i.test(v.lang); },
        function (v) { return /^en[-_]/i.test(v.lang); }
      ];
      for (var p = 0; p < prefs.length; p++) {
        for (var i = 0; i < voices.length; i++) {
          if (prefs[p](voices[i])) {
            cachedVoice = voices[i];
            return cachedVoice;
          }
        }
      }
      return null;
    }

    if (hasTTS) {
      try {
        window.speechSynthesis.onvoiceschanged = function () { pickBestVoice(); };
        pickBestVoice();
      } catch (e) { }
    }

    function stopTTS() {
      ttsToken++;
      if (hasTTS) {
        try { window.speechSynthesis.cancel(); } catch (e) { }
      }
      if (audioState === 'tts') emitState('idle');
    }

    function stopPlayback() {
      if (activeAudioEl) {
        try { activeAudioEl.pause(); activeAudioEl.currentTime = 0; } catch (e) { }
        activeAudioEl = null;
      }
      if (audioState === 'playback') emitState('idle');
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

    // Dừng mọi nguồn audio/micro để đảm bảo không bao giờ tranh micro trên điện thoại
    function releaseAll() {
      stopTTS();
      stopPlayback();
      return Promise.all([stopRecognitionNow(), stopRecordingNow()]).then(function () {
        if (audioState !== 'idle') emitState('idle');
      });
    }

    function findTokenForChar(tokens, charIndex) {
      for (var i = 0; i < tokens.length; i++) {
        if (charIndex >= tokens[i].start && charIndex < tokens[i].end) return i;
        if (i + 1 < tokens.length && charIndex >= tokens[i].end && charIndex < tokens[i + 1].start) return i + 1;
      }
      return -1;
    }

    // Đọc văn bản tiếng Anh, gọi onWord(idx) nếu trình duyệt hỗ trợ onboundary
    function speak(text, opts) {
      var o = opts || {};
      var myToken = ++ttsToken;
      return releaseAll().then(function () {
        if (myToken !== ttsToken) return { ok: false, cancelled: true };
        if (!hasTTS) {
          return { ok: false, reason: 'no_tts' };
        }
        var content = String(text || '').trim();
        if (!content) return { ok: false, reason: 'empty' };
        var tokens = tokenizeDisplay(content);
        return new Promise(function (resolve) {
          var u = new window.SpeechSynthesisUtterance(content);
          var voice = cachedVoice || pickBestVoice();
          if (voice) u.voice = voice;
          u.lang = voice ? voice.lang : 'en-GB';
          u.rate = typeof o.rate === 'number' ? o.rate : 1.0;
          u.pitch = 1.0;

          var sawBoundary = false;
          var settled = false;
          function done(res) {
            if (settled) return;
            settled = true;
            if (myToken === ttsToken && audioState === 'tts') emitState('idle');
            if (typeof o.onWord === 'function') o.onWord(-1, sawBoundary);
            resolve(res);
          }

          u.onboundary = function (ev) {
            if (myToken !== ttsToken) return;
            if (ev && (ev.name === 'word' || ev.name === undefined)) {
              sawBoundary = true;
              var idx = findTokenForChar(tokens, ev.charIndex || 0);
              if (idx >= 0 && typeof o.onWord === 'function') o.onWord(idx, true);
            }
          };
          u.onend = function () { done({ ok: true, boundarySupported: sawBoundary }); };
          u.onerror = function (ev) {
            var cancelled = myToken !== ttsToken || (ev && (ev.error === 'canceled' || ev.error === 'interrupted'));
            done({ ok: false, cancelled: cancelled, reason: ev ? ev.error : 'tts_error' });
          };

          emitState('tts');
          try {
            window.speechSynthesis.cancel();
            // Small delay improves reliability on iOS Safari / Chrome after cancel()
            setTimeout(function () {
              if (myToken !== ttsToken) return done({ ok: false, cancelled: true });
              try {
                window.speechSynthesis.speak(u);
              } catch (e) {
                done({ ok: false, reason: 'tts_error' });
              }
            }, 35);
          } catch (e) {
            done({ ok: false, reason: 'tts_error' });
          }

          // Safeguard in case a mobile browser swallows onend
          var maxMs = Math.max(4000, content.length * 160 / (u.rate || 1));
          setTimeout(function () { done({ ok: true, boundarySupported: sawBoundary, timedOut: true }); }, maxMs);
        });
      });
    }

    function playBlobUrl(url, onEnd) {
      return releaseAll().then(function () {
        if (!url) return false;
        var el = new Audio(url);
        activeAudioEl = el;
        emitState('playback');
        function clean() {
          if (activeAudioEl === el) activeAudioEl = null;
          if (audioState === 'playback') emitState('idle');
          if (typeof onEnd === 'function') onEnd();
        }
        el.onended = clean;
        el.onerror = clean;
        return el.play().then(function () { return true; }).catch(function () { clean(); return false; });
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

    // Ghi âm bằng MediaRecorder (tự dừng STT/TTS trước khi mở micro)
    function startRecording(opts) {
      var o = opts || {};
      var maxMs = o.maxMs || 60000;
      if (!hasRec) return Promise.reject({ code: 'unsupported' });
      if (!isSecure) return Promise.reject({ code: 'insecure' });

      return releaseAll().then(function () {
        return navigator.mediaDevices.getUserMedia({ audio: true });
      }).then(function (stream) {
        var mime = pickMimeType();
        var recorder;
        try {
          recorder = mime ? new window.MediaRecorder(stream, { mimeType: mime }) : new window.MediaRecorder(stream);
        } catch (e) {
          stream.getTracks().forEach(function (t) { try { t.stop(); } catch (x) { } });
          throw { code: 'unsupported' };
        }
        var chunks = [];
        var discarded = false;
        var maxTimer = null;
        var resolveStop = null;
        var stopPromise = new Promise(function (res) { resolveStop = res; });

        function releaseTracks() {
          stream.getTracks().forEach(function (t) { try { t.stop(); } catch (e) { } });
        }

        recorder.ondataavailable = function (ev) {
          if (ev && ev.data && ev.data.size > 0) chunks.push(ev.data);
        };
        recorder.onstop = function () {
          if (maxTimer) { clearTimeout(maxTimer); maxTimer = null; }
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
          resolveStop({ blob: blob, url: url, mimeType: blobType });
          if (typeof o.onStop === 'function') o.onStop({ blob: blob, url: url, mimeType: blobType });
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
        if (err && err.code) throw err;
        var name = err && err.name;
        if (name === 'NotAllowedError' || name === 'PermissionDeniedError' || name === 'SecurityError') {
          throw { code: 'denied', raw: err };
        }
        if (name === 'NotFoundError' || name === 'DevicesNotFoundError') {
          throw { code: 'no_mic', raw: err };
        }
        throw { code: 'error', raw: err };
      });
    }

    // Nhận diện giọng nói bằng SpeechRecognition (tự dừng ghi âm/TTS trước khi mở micro)
    function startRecognition(opts) {
      var o = opts || {};
      if (!SpeechRec) return Promise.reject({ code: 'unsupported' });
      if (!isSecure) return Promise.reject({ code: 'insecure' });

      return releaseAll().then(function () {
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
        // Trên một số trình duyệt di động, continuous có thể không hỗ trợ tốt; dùng try/catch
        try { rec.continuous = !!o.continuous; } catch (e) { }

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

    // Hiệu ứng âm thanh nhẹ bằng Web Audio (không cần tải file mp3, có nút tắt)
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

    function errorMessageVi(code) {
      if (code === 'unsupported') {
        return 'Trình duyệt này chưa hỗ trợ nhận giọng nói trực tiếp. Em hãy mở bằng Chrome (Android/máy tính) hoặc Safari mới (iPhone) qua HTTPS — vẫn có thể nghe mẫu, ghi âm tự nghe lại và tự chấm ở đây.';
      }
      if (code === 'insecure') {
        return 'Tính năng micro chỉ hoạt động trên kết nối bảo mật HTTPS (hoặc localhost). Em vẫn có thể nghe mẫu và tự luyện các chặng còn lại.';
      }
      if (code === 'not-allowed' || code === 'service-not-allowed' || code === 'denied') {
        return 'Quyền micro đang bị từ chối. Em bấm biểu tượng ổ khóa (hoặc Cài đặt trang) trên thanh địa chỉ → cho phép Micro → tải lại trang. Trong lúc đó em vẫn nghe mẫu và tự chấm được.';
      }
      if (code === 'no_mic' || code === 'audio-capture') {
        return 'Không tìm thấy micro trên thiết bị này. Em kiểm tra lại tai nghe/micro, hoặc dùng phần nghe mẫu và tự chấm.';
      }
      if (code === 'no-speech') {
        return 'Chưa nghe thấy giọng nói. Em nói to, rõ hơn và để điện thoại gần miệng hơn nhé.';
      }
      if (code === 'network') {
        return 'Lỗi mạng khi nhận diện giọng nói. Em kiểm tra kết nối Wi-Fi/4G rồi thử nói lại (vẫn dùng được phần nghe và ghi âm máy).';
      }
      return 'Micro tạm thời gặp trục trặc. Em thử bấm lại, hoặc dùng phần nghe mẫu và tự chấm.';
    }

    window.addEventListener('pagehide', function () { releaseAll(); });
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) releaseAll();
    });

    Browser = {
      hasTTS: hasTTS,
      hasSTT: !!SpeechRec,
      hasRecorder: hasRec,
      isSecure: isSecure,
      getState: function () { return audioState; },
      onStateChange: onStateChange,
      speak: speak,
      stopTTS: stopTTS,
      playBlobUrl: playBlobUrl,
      stopPlayback: stopPlayback,
      startRecording: startRecording,
      stopRecording: stopRecordingNow,
      startRecognition: startRecognition,
      stopRecognition: stopRecognitionNow,
      releaseAll: releaseAll,
      unlockAudio: ensureAudioCtx,
      playTone: playTone,
      errorMessageVi: errorMessageVi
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
    browser: Browser
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = API;
  }
  if (root) {
    root.SpeakingEngine = API;
  }
})(typeof window !== 'undefined' ? window : null);
