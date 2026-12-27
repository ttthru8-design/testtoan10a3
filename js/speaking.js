/* =====================================================================
   Heliora — Giao diện Luyện Speaking (Living Green & mở rộng đa chủ đề)
   Lưu tiến độ trong localStorage 'edu_speaking_v1' (KHÔNG lưu audio, KHÔNG upload).
   ===================================================================== */
(function () {
  'use strict';

  var Topics = window.SpeakingTopics;
  var Eng = window.SpeakingEngine;
  var B = Eng && Eng.browser;
  var viewEl = document.getElementById('spkView');
  var liveEl = document.getElementById('spkLive');
  var rateBtn = document.getElementById('spRateBtn');
  var soundBtn = document.getElementById('spSoundBtn');
  if (!Topics || !Eng || !B || !viewEl) return;

  var STORE_KEY = 'edu_speaking_v1';
  var PASS_SCORE = 80;
  var MOCK_PREP_SEC = 5;
  var MOCK_ANSWER_SEC = 40;
  var MOCK_COUNT = 3;

  // ---------- Icons (inline SVG, zero external dependency) ----------
  var IC = {
    vol: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a9.5 9.5 0 0 1 0 14"/></svg>',
    volOff: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4z"/><path d="m22 9-6 6M16 9l6 6"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 5v14l11-7z"/></svg>',
    stop: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>',
    mic: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3M8 21h8"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>',
    prev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>',
    next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>',
    trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/></svg>',
    trophy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9H4a2 2 0 0 1 0-4h2M18 9h2a2 2 0 0 0 0-4h-2"/><path d="M6 4h12v5a6 6 0 0 1-12 0zM12 15v4M8 21h8"/></svg>',
    refresh: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 0 1 15.3-6.4L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15.3 6.4L3 16"/><path d="M3 21v-5h5"/></svg>',
    eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6z"/><circle cx="12" cy="12" r="3"/></svg>',
    leaf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>'
  };

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  function announce(msg) {
    if (liveEl) liveEl.textContent = msg;
  }

  function fmtSec(sec) {
    var s = Math.max(0, Math.ceil(sec));
    var m = Math.floor(s / 60);
    var r = s % 60;
    return (m < 10 ? '0' : '') + m + ':' + (r < 10 ? '0' : '') + r;
  }

  // ---------- Persistence ----------
  function defaultStore() {
    return {
      v: 1,
      settings: { soundOn: true, rate: 1.0 },
      progress: {},     // { [topicId]: { [itemId]: { bestScore, lastScore, attempts, stages:{listen,shadow,recall,speak}, personalDone, personalText, selfGraded, updatedAt } } }
      mockHistory: []
    };
  }

  function loadStore() {
    try {
      var raw = JSON.parse(localStorage.getItem(STORE_KEY));
      if (!raw || typeof raw !== 'object') return defaultStore();
      raw.settings = raw.settings && typeof raw.settings === 'object' ? raw.settings : { soundOn: true, rate: 1.0 };
      if (typeof raw.settings.soundOn !== 'boolean') raw.settings.soundOn = true;
      raw.settings.rate = raw.settings.rate === 0.72 ? 0.72 : 1.0;
      raw.progress = raw.progress && typeof raw.progress === 'object' ? raw.progress : {};
      raw.mockHistory = Array.isArray(raw.mockHistory) ? raw.mockHistory.slice(0, 10) : [];
      return raw;
    } catch (e) {
      return defaultStore();
    }
  }

  var store = loadStore();

  function saveStore() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); } catch (e) { }
  }

  function topicProg(topicId) {
    if (!store.progress[topicId]) store.progress[topicId] = {};
    return store.progress[topicId];
  }

  function getItemProg(topicId, itemId) {
    var tp = topicProg(topicId);
    if (!tp[itemId]) {
      tp[itemId] = {
        bestScore: null,
        lastScore: null,
        attempts: 0,
        stages: { listen: false, shadow: false, recall: false, speak: false },
        personalDone: false,
        personalText: '',
        selfGraded: false,
        updatedAt: 0
      };
    }
    if (!tp[itemId].stages) tp[itemId].stages = { listen: false, shadow: false, recall: false, speak: false };
    return tp[itemId];
  }

  function markStage(topicId, itemId, stageName) {
    var p = getItemProg(topicId, itemId);
    if (!p.stages[stageName]) {
      p.stages[stageName] = true;
      p.updatedAt = Date.now();
      saveStore();
    }
  }

  function countPassed(topic) {
    var tp = topicProg(topic.id);
    var n = 0;
    for (var i = 0; i < topic.items.length; i++) {
      var p = tp[topic.items[i].id];
      if (p && typeof p.bestScore === 'number' && p.bestScore >= PASS_SCORE) n++;
    }
    return n;
  }

  function recordModelScore(topic, itemId, score, isSelfGraded) {
    var beforeForest = countPassed(topic) >= topic.items.length;
    var p = getItemProg(topic.id, itemId);
    var prevBest = typeof p.bestScore === 'number' ? p.bestScore : -1;
    var grewNow = prevBest < PASS_SCORE && score >= PASS_SCORE;

    p.attempts = (p.attempts || 0) + 1;
    p.lastScore = score;
    p.stages.speak = true;
    p.updatedAt = Date.now();
    if (score > prevBest) {
      p.bestScore = score;
      p.selfGraded = !!isSelfGraded;
    } else if (prevBest < 0) {
      p.bestScore = score;
      p.selfGraded = !!isSelfGraded;
    }
    saveStore();

    var afterForest = countPassed(topic) >= topic.items.length;
    if (grewNow) {
      state.justGrewId = itemId;
      if (!beforeForest && afterForest) B.playTone('forest', store.settings.soundOn);
      else B.playTone('grow', store.settings.soundOn);
    }
    return { grewNow: grewNow, forestUnlocked: !beforeForest && afterForest };
  }

  // ---------- Botanical SVG Plot (4 levels: seed -> sprout -> sapling -> lush tree) ----------
  function plantLevel(prog) {
    if (!prog || typeof prog.bestScore !== 'number') return 0;
    if (prog.bestScore >= PASS_SCORE) return 3;
    if (prog.bestScore >= 50) return 2;
    if (prog.bestScore > 0) return 1;
    return 0;
  }

  function plantSvg(level) {
    var soil = '<ellipse cx="24" cy="44" rx="17" ry="4.6" fill="#3a2c22"/><ellipse cx="24" cy="43" rx="13" ry="3.2" fill="#523e30"/>';
    if (level === 0) {
      return '<svg viewBox="0 0 48 52" aria-hidden="true">' + soil +
        '<ellipse cx="24" cy="41.5" rx="4.2" ry="2.8" fill="#c99b63"/>' +
        '<path d="M22.5 40.8c1-1.2 2.4-1.2 3.2-.2" fill="none" stroke="#f0d3a5" stroke-width="1"/></svg>';
    }
    if (level === 1) {
      return '<svg viewBox="0 0 48 52" aria-hidden="true">' + soil +
        '<path d="M24 42V32" stroke="#4ade80" stroke-width="2.4" stroke-linecap="round"/>' +
        '<path d="M24 34c-6-1-9-6-7-8 4-1 7 2 7 8z" fill="#4ade80"/>' +
        '<path d="M24 32c5-1 8-5 7-7-4-1-7 2-7 7z" fill="#86efac"/></svg>';
    }
    if (level === 2) {
      return '<svg viewBox="0 0 48 52" aria-hidden="true">' + soil +
        '<path d="M24 42V22" stroke="#6c523e" stroke-width="2.8" stroke-linecap="round"/>' +
        '<path d="M24 33c-7 0-11-5-9-8 4-1 8 2 9 8z" fill="#22c55e"/>' +
        '<path d="M24 31c7 0 11-5 9-8-4-1-8 2-9 8z" fill="#34d399"/>' +
        '<circle cx="24" cy="20" r="8" fill="#22c55e"/>' +
        '<circle cx="21" cy="17" r="4" fill="#86efac" opacity=".55"/></svg>';
    }
    return '<svg viewBox="0 0 48 52" aria-hidden="true">' + soil +
      '<path d="M24 43V27" stroke="#6f5039" stroke-width="4" stroke-linecap="round"/>' +
      '<g class="sp-canopy">' +
        '<circle cx="15" cy="24" r="9.5" fill="#16a34a"/>' +
        '<circle cx="33" cy="24" r="9.5" fill="#15803d"/>' +
        '<circle cx="24" cy="16" r="12" fill="#22c55e"/>' +
        '<circle cx="19" cy="13" r="6" fill="#86efac" opacity=".42"/>' +
        '<circle cx="30" cy="20" r="2.2" fill="#fde68a"/>' +
        '<circle cx="17" cy="21" r="1.9" fill="#bbf7d0"/>' +
      '</g></svg>';
  }

  // ---------- App state ----------
  var state = {
    view: 'home',            // 'home' | 'practice' | 'mock'
    topicId: Topics.topics[0].id,
    filter: 'all',           // 'all' | 'review' | 'done'
    itemId: Topics.topics[0].items[0].id,
    stage: 1,                // 1..4
    showVi: true,
    showChunks: false,
    chunkIdx: 0,             // 0..chunks.length-1, or 'full'
    recallLevel: 1,          // 1..4
    recallPeeks: {},         // { [wordIdx]: true }
    recallRevealed: false,
    speakMode: 'model',      // 'model' | 'personal'
    hideAnswerSpeak: false,
    speakingWordIdx: -1,
    speakingArea: '',        // 'q' | 'a' | 'word' | 'chunk' | 'mock'
    ttsStatusNote: '',
    justGrewId: '',
    // Stage 2 recordings (in memory only! Never saved/uploaded)
    recordings: {},          // { [key]: { url, durationSec } }
    recActive: false,
    recController: null,
    recSeconds: 0,
    recTimerId: null,
    recError: '',
    // Stage 4 speaking check
    sttActive: false,
    sttController: null,
    sttLive: '',
    sttError: '',
    speakResult: null,       // result from compareAnswer() or personalResult
    personalDraft: '',
    fallbackRecUrl: '',      // temporary MediaRecorder clip in Stage 4 fallback
    fallbackRecActive: false,
    fallbackRecCtrl: null,
    fallbackRecSec: 0,
    fallbackRecTimer: null,
    busyAudio: false,
    // Mock exam
    mock: {
      phase: 'intro',        // 'intro' | 'question' | 'prep' | 'answer' | 'results'
      items: [],
      index: 0,
      modeByIdx: {},         // { [idx]: 'model' | 'personal' }
      answers: [],           // [{ item, mode, transcript, compare, personal, fallbackUsed, selfScore }]
      timeLeft: 0,
      timerId: null,
      sttCtrl: null,
      sttLive: '',
      sttError: '',
      recCtrl: null,
      recActive: false,
      recUrl: '',
      manualDraft: ''
    }
  };

  function currentTopic() {
    for (var i = 0; i < Topics.topics.length; i++) {
      if (Topics.topics[i].id === state.topicId) return Topics.topics[i];
    }
    return Topics.topics[0];
  }

  function currentItem() {
    var t = currentTopic();
    for (var i = 0; i < t.items.length; i++) {
      if (t.items[i].id === state.itemId) return t.items[i];
    }
    return t.items[0];
  }

  function recKey(itemId, chunkIdx) {
    return itemId + '::' + chunkIdx;
  }

  function revokeUrl(url) {
    if (url) {
      try { URL.revokeObjectURL(url); } catch (e) { }
    }
  }

  function clearMockTimer() {
    if (state.mock.timerId) {
      clearInterval(state.mock.timerId);
      state.mock.timerId = null;
    }
  }

  function clearRecTimer() {
    if (state.recTimerId) {
      clearInterval(state.recTimerId);
      state.recTimerId = null;
    }
    if (state.fallbackRecTimer) {
      clearInterval(state.fallbackRecTimer);
      state.fallbackRecTimer = null;
    }
  }

  function stopAllMediaClean() {
    clearMockTimer();
    clearRecTimer();
    state.recActive = false;
    state.recController = null;
    state.sttActive = false;
    state.sttController = null;
    state.fallbackRecActive = false;
    state.fallbackRecCtrl = null;
    state.mock.sttCtrl = null;
    state.mock.recCtrl = null;
    state.mock.recActive = false;
    state.speakingWordIdx = -1;
    state.speakingArea = '';
    return B.releaseAll();
  }

  function syncTopControls() {
    rateBtn.textContent = store.settings.rate === 0.72 ? '0.72× Chậm' : '1.0× Thường';
    soundBtn.setAttribute('aria-pressed', String(store.settings.soundOn));
    soundBtn.innerHTML = (store.settings.soundOn ? IC.vol : IC.volOff) + '<span>' + (store.settings.soundOn ? 'Âm bật' : 'Đã tắt âm') + '</span>';
  }

  // ---------- Render helpers ----------
  function renderWordSpans(text, area, opts) {
    var o = opts || {};
    var tokens = Eng.tokenizeDisplay(text);
    var kwSet = o.highlightKw ? Eng.keywordIndexSet(text, o.keywords || []) : {};
    var chunkBreaks = {};
    if (o.showChunks && Array.isArray(o.chunks)) {
      var cursor = 0;
      for (var c = 0; c < o.chunks.length - 1; c++) {
        cursor += Eng.tokenizeDisplay(o.chunks[c]).length;
        chunkBreaks[cursor] = true;
      }
    }
    var html = [];
    for (var i = 0; i < tokens.length; i++) {
      if (chunkBreaks[i]) html.push('<span class="sp-chunk-slash" aria-hidden="true">/</span>');
      var cls = ['sp-word'];
      if (state.speakingArea === area && state.speakingWordIdx === i) cls.push('is-speaking');
      if (kwSet[i]) cls.push('is-kw');
      var label = esc(tokens[i].raw);
      html.push('<button type="button" class="' + cls.join(' ') + '" data-say-word="' + esc(tokens[i].clean) + '" data-widx="' + i + '" data-area="' + area + '">' + label + '</button>');
    }
    return html.join('');
  }

  function renderCompareSpans(wordResults) {
    return wordResults.map(function (w) {
      var cls = w.matched ? 'sp-word is-ok' : 'sp-word is-miss';
      return '<button type="button" class="' + cls + '" data-say-word="' + esc(w.clean) + '" title="' + (w.matched ? 'Nhận ra được — bấm để nghe' : 'Thiếu hoặc chưa khớp — bấm để nghe') + '">' + esc(w.raw) + '</button>';
    }).join('');
  }

  function renderSpokenPreview(spokenWords) {
    return spokenWords.map(function (w) {
      return w.matched
        ? '<span>' + esc(w.raw) + '</span>'
        : '<span style="color:#fda4af;text-decoration:underline dotted;" title="Từ nghe được ngoài câu mẫu">' + esc(w.raw) + '</span>';
    }).join(' ');
  }

  // ---------- VIEW 1: HOME (Garden + Review Queue + Mock CTA) ----------
  function renderHome() {
    var topic = currentTopic();
    var tp = topicProg(topic.id);
    var passed = countPassed(topic);
    var total = topic.items.length;
    var isForest = passed >= total && total > 0;

    var reviewItems = Eng.sortReviewQueue(topic.items, tp);
    var weakCount = 0;
    for (var i = 0; i < topic.items.length; i++) {
      var p = tp[topic.items[i].id];
      if (!p || typeof p.bestScore !== 'number' || p.bestScore < PASS_SCORE) weakCount++;
    }

    var filtered;
    if (state.filter === 'review') {
      filtered = reviewItems.filter(function (it) {
        var pr = tp[it.id];
        return !pr || typeof pr.bestScore !== 'number' || pr.bestScore < PASS_SCORE;
      });
    } else if (state.filter === 'done') {
      filtered = topic.items.filter(function (it) {
        var pr = tp[it.id];
        return pr && typeof pr.bestScore === 'number' && pr.bestScore >= PASS_SCORE;
      });
    } else {
      filtered = topic.items;
    }

    var topicHtml = '';
    if (Topics.topics.length > 1) {
      topicHtml = '<div class="sp-topics" role="group" aria-label="Chọn chủ đề">' + Topics.topics.map(function (t) {
        return '<button type="button" class="sp-topic-pill" data-topic="' + esc(t.id) + '" aria-pressed="' + (t.id === topic.id) + '">' + esc(t.title) + '</button>';
      }).join('') + '</div>';
    }

    var plotsHtml = topic.items.map(function (it, idx) {
      var pr = tp[it.id];
      var lv = plantLevel(pr);
      var sc = pr && typeof pr.bestScore === 'number' ? pr.bestScore + '%' : '—';
      var grewCls = state.justGrewId === it.id ? ' is-just-grew' : '';
      return '<button type="button" class="sp-plot lv-' + lv + grewCls + '" style="--i:' + idx + '" data-open-item="' + esc(it.id) + '" aria-label="Câu ' + it.number + ': ' + (lv === 3 ? 'Đã đạt cây xanh' : 'Chưa đạt') + '">' +
        plantSvg(lv) +
        '<span class="sp-plot-num">Câu ' + it.number + '</span>' +
        '<span class="sp-plot-sc">' + sc + '</span>' +
      '</button>';
    }).join('');

    var weakest = reviewItems.find(function (it) {
      var pr = tp[it.id];
      return !pr || typeof pr.bestScore !== 'number' || pr.bestScore < PASS_SCORE;
    }) || topic.items[0];

    var listHtml = filtered.length
      ? filtered.map(function (it) {
          var pr = tp[it.id] || {};
          var st = pr.stages || {};
          var hasScore = typeof pr.bestScore === 'number';
          var pass = hasScore && pr.bestScore >= PASS_SCORE;
          var weak = hasScore && pr.bestScore < PASS_SCORE;
          var cls = pass ? 'is-pass' : weak ? 'is-weak' : '';
          var scoreText = hasScore ? pr.bestScore + '%' : 'Chưa nói';
          var subText = pass ? (pr.selfGraded ? 'Tự chấm đạt' : 'Đã mọc cây') : weak ? 'Cần ôn lại' : (pr.personalDone ? 'Đã tập ý riêng' : '4 chặng');
          var pips = ['listen', 'shadow', 'recall', 'speak'].map(function (k) {
            return '<i class="sp-pip' + (st[k] ? ' on' : '') + '"></i>';
          }).join('');
          return '<button type="button" class="sp-qcard ' + cls + '" data-open-item="' + esc(it.id) + '">' +
            '<span class="sp-qnum">' + (it.number < 10 ? '0' : '') + it.number + '</span>' +
            '<span class="sp-qmain">' +
              '<b>' + esc(it.question) + '</b>' +
              '<small>' + esc(it.questionVi) + '</small>' +
              '<span class="sp-qtags">' +
                '<span class="sp-pips" aria-label="Tiến độ 4 chặng">' + pips + '</span>' +
                (it.personal ? '<span class="sp-tag personal">Câu cá nhân</span>' : '') +
              '</span>' +
            '</span>' +
            '<span class="sp-qscore"><strong>' + scoreText + '</strong><span>' + subText + '</span></span>' +
          '</button>';
        }).join('')
      : '<div class="sp-empty">' + (state.filter === 'review'
          ? 'Tuyệt vời! Em đã đạt từ 80% trở lên ở tất cả 10 câu.'
          : 'Chưa có câu nào đạt 80%. Bấm một câu ở trên để bắt đầu luyện nhé.') + '</div>';

    var capHint = '';
    if (!B.isSecure) {
      capHint = ' Lưu ý: trang chưa chạy trên HTTPS nên micro sẽ bị khóa bởi trình duyệt.';
    } else if (!B.hasSTT) {
      capHint = ' Lưu ý: trình duyệt này chưa hỗ trợ nhận giọng nói trực tiếp, nhưng em vẫn dùng tốt phần Nghe, Ghi âm (nếu có) và Tự chấm.';
    }

    viewEl.innerHTML =
      '<header class="sp-hero">' +
        '<div class="sp-kicker"><span class="sp-kicker-dot"></span><span>' + esc(topic.unit) + '</span></div>' +
        '<h1>Luyện Speaking <span class="sp-h1-topic">' + esc(topic.title) + '</span></h1>' +
        '<p>' + esc(topic.description) + '</p>' +
        topicHtml +
      '</header>' +

      '<section class="sp-garden' + (isForest ? ' is-forest' : '') + '" aria-label="Khu vườn 10 ô">' +
        '<div class="sp-garden-rays" aria-hidden="true"></div>' +
        '<div class="sp-garden-head">' +
          '<div><h2>' + (isForest ? 'Khu rừng xanh của em' : 'Khu vườn 10 ô') + '</h2>' +
          '<small>Mỗi câu đạt từ 80% độ khớp từ ở chặng Nói, cây sẽ lớn lên xanh tốt. Bấm vào ô để luyện câu đó.</small></div>' +
          '<span class="sp-forest-count">' + passed + '/' + total + ' cây</span>' +
        '</div>' +
        '<div class="sp-plots">' + plotsHtml + '</div>' +
        (isForest ? '<div class="sp-forest-banner">' + IC.leaf + '<span>Chúc mừng em! Đủ 10/10 cây xanh — khu vườn đã hóa thành khu rừng xanh tươi!</span></div>' : '') +
      '</section>' +

      '<div class="sp-cta-row">' +
        '<button type="button" class="b1" data-start-mock>' + IC.trophy + '<span>Thi thử như thật (3 câu)</span></button>' +
        '<button type="button" class="b2" data-open-item="' + esc(weakest.id) + '" data-stage="1">' + IC.refresh + '<span>' + (weakCount > 0 ? 'Luyện câu cần ôn (Câu ' + weakest.number + ')' : 'Ôn lại Câu ' + weakest.number) + '</span></button>' +
      '</div>' +

      '<nav class="sp-filters" aria-label="Lọc câu hỏi">' +
        '<button type="button" class="sp-filter" data-filter="all" aria-pressed="' + (state.filter === 'all') + '">Tất cả <em>' + total + '</em></button>' +
        '<button type="button" class="sp-filter" data-filter="review" aria-pressed="' + (state.filter === 'review') + '">Câu cần ôn <em>' + weakCount + '</em></button>' +
        '<button type="button" class="sp-filter" data-filter="done" aria-pressed="' + (state.filter === 'done') + '">Đạt ≥80% <em>' + passed + '</em></button>' +
      '</nav>' +

      '<section class="sp-qlist" aria-label="Danh sách câu hỏi">' + listHtml + '</section>' +

      '<div class="sp-footnote">' +
        '<b>Lưu ý nhỏ:</b> Điểm chấm trong mục này là <b>độ khớp từ</b> dựa trên nhận diện giọng nói của trình duyệt (bỏ qua hoa thường, dấu câu và dạng viết tắt như don\'t = do not), <b>không phải</b> chấm phát âm chính xác. Bản ghi âm chỉ lưu tạm trên máy của em và không bao giờ tải lên máy chủ.' + capHint +
      '</div>';

    if (state.justGrewId) {
      var idClear = state.justGrewId;
      setTimeout(function () { if (state.justGrewId === idClear) state.justGrewId = ''; }, 900);
    }
  }

  // ---------- VIEW 2: PRACTICE (4 stages per sentence) ----------
  function renderPractice() {
    var topic = currentTopic();
    var item = currentItem();
    var idx = topic.items.indexOf(item);
    var pr = getItemProg(topic.id, item.id);
    var st = pr.stages || {};

    var stageLabels = [
      [1, 'Nghe', st.listen],
      [2, 'Nhại theo', st.shadow],
      [3, 'Nhớ dần', st.recall],
      [4, 'Nói', st.speak]
    ];

    var stagesHtml = '<nav class="sp-stages" role="tablist" aria-label="4 chặng luyện nói">' + stageLabels.map(function (s) {
      return '<button type="button" role="tab" class="sp-stage-btn' + (s[2] ? ' is-done' : '') + '" data-stage="' + s[0] + '" aria-selected="' + (state.stage === s[0]) + '"><b>' + (s[2] ? '✓' : s[0]) + '</b><span>' + s[1] + '</span></button>';
    }).join('') + '</nav>';

    var bodyHtml = '';
    if (state.stage === 1) bodyHtml = renderStageListen(item);
    else if (state.stage === 2) bodyHtml = renderStageShadow(item);
    else if (state.stage === 3) bodyHtml = renderStageRecall(item);
    else bodyHtml = renderStageSpeak(topic, item, pr);

    var prevDisabled = idx <= 0 ? ' disabled' : '';
    var nextDisabled = idx >= topic.items.length - 1 ? ' disabled' : '';

    viewEl.innerHTML =
      '<div class="sp-phead">' +
        '<div class="sp-phead-l">' +
          '<button type="button" class="sp-icon-btn" data-go-home>' + IC.back + '<span>Danh sách</span></button>' +
          '<span class="sp-tag">Câu ' + item.number + '/' + topic.items.length + '</span>' +
          (item.personal ? '<span class="sp-tag personal">Câu cá nhân</span>' : '') +
        '</div>' +
        '<div class="sp-pnav">' +
          '<button type="button" class="sp-icon-btn" data-nav-delta="-1" aria-label="Câu trước"' + prevDisabled + '>' + IC.prev + '</button>' +
          '<button type="button" class="sp-icon-btn" data-nav-delta="1" aria-label="Câu sau"' + nextDisabled + '>' + IC.next + '</button>' +
        '</div>' +
      '</div>' +
      stagesHtml +
      bodyHtml +
      '<div class="sp-foot-nav">' +
        '<button type="button" class="sp-btn ghost" data-nav-delta="-1"' + prevDisabled + '>' + IC.prev + '<span>Câu trước</span></button>' +
        '<button type="button" class="sp-btn ghost" data-nav-delta="1"' + nextDisabled + '><span>Câu sau</span>' + IC.next + '</button>' +
      '</div>';
  }

  function renderStageListen(item) {
    var rateSlow = store.settings.rate === 0.72;
    var ipaHtml = (item.ipa || []).map(function (entry) {
      return '<button type="button" class="sp-ipa-item" data-say-word="' + esc(entry.word) + '">' +
        '<b>' + esc(entry.word) + '</b>' +
        '<code>' + esc(entry.ipa) + '</code>' +
        '<small>' + esc(entry.vi) + '</small>' +
      '</button>';
    }).join('');

    var kwHtml = (item.keywords || []).map(function (kw) {
      return '<span class="sp-kw">' + esc(kw) + '</span>';
    }).join('');

    return '' +
      '<section class="sp-card">' +
        '<div class="sp-card-label"><span>Câu hỏi</span><span class="muted">Chạm vào từng từ để nghe riêng</span></div>' +
        '<div class="sp-words">' + renderWordSpans(item.question, 'q') + '</div>' +
        (state.showVi ? '<p class="sp-vi">' + esc(item.questionVi) + '</p>' : '') +
        '<div class="sp-controls">' +
          '<button type="button" class="sp-btn primary sm" data-play-q>' + IC.play + '<span>Nghe câu hỏi</span></button>' +
          '<button type="button" class="sp-btn sm" data-play-qa>' + IC.vol + '<span>Nghe cả hỏi &amp; đáp</span></button>' +
          '<button type="button" class="sp-btn sm ghost" data-toggle-rate>' + (rateSlow ? 'Tốc độ: Chậm (0.72×)' : 'Tốc độ: Thường (1.0×)') + '</button>' +
          '<button type="button" class="sp-btn sm ghost" data-stop-audio>' + IC.stop + '<span>Dừng</span></button>' +
        '</div>' +
      '</section>' +

      '<section class="sp-card">' +
        '<div class="sp-card-label"><span>Câu trả lời mẫu</span><span class="muted">' + (state.ttsStatusNote ? esc(state.ttsStatusNote) : 'Gạch chân xanh: từ khóa') + '</span></div>' +
        '<div class="sp-words">' + renderWordSpans(item.answer, 'a', { highlightKw: true, keywords: item.keywords, showChunks: state.showChunks, chunks: item.chunks }) + '</div>' +
        (state.showVi ? '<p class="sp-vi">' + esc(item.answerVi) + '</p>' : '') +
        '<div class="sp-controls">' +
          '<button type="button" class="sp-btn primary" data-play-a>' + IC.play + '<span>Nghe câu trả lời</span></button>' +
          '<button type="button" class="sp-btn sm ghost" data-toggle-chunks aria-pressed="' + state.showChunks + '">' + (state.showChunks ? 'Ẩn dấu ngắt hơi (/)' : 'Hiện cụm ngắt hơi (/)') + '</button>' +
          '<button type="button" class="sp-btn sm ghost" data-toggle-vi aria-pressed="' + state.showVi + '">' + (state.showVi ? 'Ẩn nghĩa Việt' : 'Hiện nghĩa Việt') + '</button>' +
        '</div>' +
        '<div class="sp-kw-row" aria-label="Từ khóa">' + kwHtml + '</div>' +
      '</section>' +

      '<section class="sp-card">' +
        '<div class="sp-card-label"><span>Phiên âm IPA từ khó</span><span class="muted">Bấm từng thẻ để nghe</span></div>' +
        '<div class="sp-ipa-grid">' + ipaHtml + '</div>' +
      '</section>' +

      '<div class="sp-controls" style="justify-content:flex-end;">' +
        '<button type="button" class="sp-btn amber" data-stage="2"><span>Sang chặng 2: Nhại theo</span>' + IC.next + '</button>' +
      '</div>';
  }

  function renderStageShadow(item) {
    var chunks = item.chunks || [item.answer];
    var activeKey = state.chunkIdx === 'full' ? 'full' : Math.min(chunks.length - 1, Math.max(0, Number(state.chunkIdx) || 0));
    state.chunkIdx = activeKey;
    var activeText = activeKey === 'full' ? item.answer : chunks[activeKey];
    var rKey = recKey(item.id, activeKey);
    var savedRec = state.recordings[rKey] || null;

    var tabsHtml = chunks.map(function (ch, i) {
      var has = !!state.recordings[recKey(item.id, i)];
      return '<button type="button" role="tab" class="sp-chunk-tab' + (has ? ' has-rec' : '') + '" data-chunk="' + i + '" aria-selected="' + (activeKey === i) + '">Cụm ' + (i + 1) + '</button>';
    }).join('') +
      '<button type="button" role="tab" class="sp-chunk-tab' + (state.recordings[recKey(item.id, 'full')] ? ' has-rec' : '') + '" data-chunk="full" aria-selected="' + (activeKey === 'full') + '">Cả câu</button>';

    var errBanner = '';
    if (state.recError) {
      errBanner = '<div class="sp-alert"><strong>Chưa ghi âm được</strong>' + esc(state.recError) + '</div>';
    } else if (!B.hasRecorder) {
      errBanner = '<div class="sp-alert"><strong>Thiết bị chưa hỗ trợ ghi âm trực tiếp</strong>Em vẫn có thể nghe giọng mẫu và nhại theo thành tiếng.</div>';
    }

    var recBtn = state.recActive
      ? '<button type="button" class="sp-btn danger" data-rec-stop><span class="sp-rec-dot"></span><span>Dừng ghi (' + fmtSec(state.recSeconds) + ')</span></button>'
      : '<button type="button" class="sp-btn amber" data-rec-start' + (B.hasRecorder && B.isSecure ? '' : ' disabled') + '>' + IC.mic + '<span>Ghi âm giọng em</span></button>';

    var compareHtml = '';
    if (savedRec) {
      compareHtml =
        '<div class="sp-compare">' +
          '<button type="button" class="sp-btn primary" data-play-chunk>' + IC.play + '<span>Giọng mẫu</span></button>' +
          '<button type="button" class="sp-btn" data-play-my-rec="' + esc(rKey) + '">' + IC.vol + '<span>Giọng của em (' + fmtSec(savedRec.durationSec) + ')</span></button>' +
        '</div>' +
        '<div class="sp-controls">' +
          '<button type="button" class="sp-btn sm ghost" data-del-rec="' + esc(rKey) + '">' + IC.trash + '<span>Xóa bản ghi</span></button>' +
        '</div>';
    }

    return '' +
      errBanner +
      '<section class="sp-card">' +
        '<div class="sp-card-label"><span>Luyện từng cụm rồi ghép cả câu</span><span class="muted">Bước ' + (activeKey === 'full' ? 'Ghép cả câu' : (activeKey + 1) + '/' + chunks.length) + '</span></div>' +
        '<div class="sp-chunk-tabs" role="tablist">' + tabsHtml + '</div>' +
        '<div class="sp-chunk-display">' + esc(activeText) + '</div>' +
        (activeKey === 'full' && state.showVi ? '<p class="sp-vi">' + esc(item.answerVi) + '</p>' : '') +
        '<div class="sp-controls">' +
          '<button type="button" class="sp-btn primary" data-play-chunk>' + IC.play + '<span>Nghe giọng mẫu</span></button>' +
          recBtn +
          '<button type="button" class="sp-btn sm ghost" data-toggle-rate>' + (store.settings.rate === 0.72 ? 'Chậm (0.72×)' : 'Thường (1.0×)') + '</button>' +
        '</div>' +
        compareHtml +
        '<p class="sp-disclaimer">Bản ghi âm chỉ lưu tạm trên thiết bị của em (tắt trang là tự xóa), không bao giờ tải lên máy chủ. Khi đang ghi âm, chức năng đọc mẫu/nhận giọng nói tự dừng để tránh tranh micro.</p>' +
      '</section>' +

      '<div class="sp-controls" style="justify-content:space-between;">' +
        (activeKey !== 'full'
          ? '<button type="button" class="sp-btn" data-chunk="' + (activeKey + 1 < chunks.length ? activeKey + 1 : 'full') + '"><span>' + (activeKey + 1 < chunks.length ? 'Sang cụm ' + (activeKey + 2) : 'Ghép cả câu') + '</span>' + IC.next + '</button>'
          : '<span></span>') +
        '<button type="button" class="sp-btn amber" data-stage="3"><span>Sang chặng 3: Nhớ dần</span>' + IC.next + '</button>' +
      '</div>';
  }

  function renderStageRecall(item) {
    var lv = state.recallLevel;
    var lvButtons = [
      [1, '1. Đủ câu'],
      [2, '2. Ẩn bớt từ'],
      [3, '3. Chỉ từ khóa'],
      [4, '4. Chỉ câu hỏi']
    ].map(function (x) {
      return '<button type="button" role="tab" class="sp-lvl" data-recall-lv="' + x[0] + '" aria-selected="' + (lv === x[0]) + '">' + x[1] + '</button>';
    }).join('');

    var contentHtml = '';
    if (lv === 4 && !state.recallRevealed) {
      contentHtml =
        '<div class="sp-hidden-box">' +
          '<p style="margin:0 0 12px;color:#d6dff5;">Hãy tự nói câu trả lời dựa vào câu hỏi phía trên trước khi lật xem nhé!</p>' +
          '<button type="button" class="sp-btn" data-recall-reveal>' + IC.eye + '<span>Lật xem đáp án</span></button>' +
        '</div>';
    } else {
      var mask = Eng.buildRecallMask(item.answer, item.keywords, lv === 4 ? 1 : lv);
      var wordsHtml = mask.map(function (m) {
        if (m.hidden && !state.recallPeeks[m.index]) {
          return '<button type="button" class="sp-word is-blank" data-peek="' + m.index + '" aria-label="Bấm để xem gợi ý">____</button>';
        }
        var cls = 'sp-word';
        if (m.hidden && state.recallPeeks[m.index]) cls += ' is-blank is-peek';
        else if (lv === 3 && m.isKey) cls += ' is-kw';
        return '<button type="button" class="' + cls + '" data-say-word="' + esc(m.clean) + '">' + esc(m.raw) + '</button>';
      }).join('');
      contentHtml = '<div class="sp-words">' + wordsHtml + '</div>' +
        (lv === 2 || lv === 3 ? '<p class="sp-status-note">Bấm vào ô trống ____ nếu em quên từ đó.</p>' : '') +
        (lv === 4 && state.recallRevealed ? '<div class="sp-controls"><button type="button" class="sp-btn sm ghost" data-recall-reveal>Ẩn lại đáp án</button></div>' : '');
    }

    return '' +
      '<section class="sp-card">' +
        '<div class="sp-card-label"><span>Câu hỏi gợi nhớ</span><span class="muted">Cấp ' + lv + '/4</span></div>' +
        '<p class="sp-q-text">' + esc(item.question) + '</p>' +
        (state.showVi ? '<p class="sp-vi">' + esc(item.questionVi) + '</p>' : '') +
        '<div class="sp-controls">' +
          '<button type="button" class="sp-btn sm" data-play-q>' + IC.play + '<span>Nghe câu hỏi</span></button>' +
          '<button type="button" class="sp-btn sm ghost" data-toggle-vi>' + (state.showVi ? 'Ẩn nghĩa Việt' : 'Hiện nghĩa Việt') + '</button>' +
        '</div>' +
      '</section>' +

      '<section class="sp-card">' +
        '<div class="sp-card-label"><span>Tập nhớ câu trả lời</span></div>' +
        '<div class="sp-levels" role="tablist">' + lvButtons + '</div>' +
        contentHtml +
        '<div class="sp-controls">' +
          '<button type="button" class="sp-btn sm ghost" data-play-a>' + IC.vol + '<span>Nghe đáp án</span></button>' +
          (lv < 4 ? '<button type="button" class="sp-btn sm" data-recall-lv="' + (lv + 1) + '">Tăng độ khó →</button>' : '') +
        '</div>' +
      '</section>' +

      '<div class="sp-controls" style="justify-content:flex-end;">' +
        '<button type="button" class="sp-btn amber" data-stage="4"><span>Sang chặng 4: Nói</span>' + IC.next + '</button>' +
      '</div>';
  }

  function renderStageSpeak(topic, item, pr) {
    var isPersonalMode = item.personal && state.speakMode === 'personal';
    var modeSwitch = '';
    if (item.personal) {
      modeSwitch =
        '<div class="sp-mode-sw" role="tablist" aria-label="Chọn chế độ trả lời">' +
          '<button type="button" role="tab" data-speak-mode="model" aria-selected="' + (!isPersonalMode) + '">Theo đáp án mẫu</button>' +
          '<button type="button" role="tab" data-speak-mode="personal" aria-selected="' + isPersonalMode + '">Trả lời theo ý em</button>' +
        '</div>';
    }

    var guideHtml = '';
    if (isPersonalMode && item.personalGuide) {
      guideHtml =
        '<div class="sp-card-label" style="margin-top:14px;"><span>Khung gợi ý nói theo ý em</span></div>' +
        '<div class="sp-kw-row">' + item.personalGuide.starters.map(function (s) {
          return '<span class="sp-kw">' + esc(s) + '</span>';
        }).join('') + '</div>' +
        '<div class="sp-frames">' + item.personalGuide.frames.map(function (f) {
          return '<div class="sp-frame">' + esc(f) + '</div>';
        }).join('') + '</div>';
    }

    var answerRefHtml = '';
    if (!isPersonalMode) {
      answerRefHtml = state.hideAnswerSpeak
        ? '<p class="sp-status-note">Đã ẩn đáp án mẫu để em tự nhớ. <button type="button" class="sp-btn sm ghost" data-toggle-hide-ans>Hiện đáp án mẫu</button></p>'
        : '<div style="margin-top:10px;padding:12px 14px;border-radius:12px;background:rgba(7,11,26,.48);border:1px solid var(--h-line);font-size:15.5px;color:#dbe3f7;">' + esc(item.answer) + '</div>' +
          '<div class="sp-controls"><button type="button" class="sp-btn sm ghost" data-toggle-hide-ans>Ẩn đáp án để thử thách</button><button type="button" class="sp-btn sm ghost" data-play-a>' + IC.vol + '<span>Nghe mẫu</span></button></div>';
    }

    var sttAlert = '';
    if (!B.hasSTT) {
      sttAlert = '<div class="sp-alert"><strong>Trình duyệt chưa hỗ trợ nhận giọng nói</strong>' + esc(B.errorMessageVi('unsupported')) + '</div>';
    } else if (!B.isSecure) {
      sttAlert = '<div class="sp-alert"><strong>Cần mở qua HTTPS</strong>' + esc(B.errorMessageVi('insecure')) + '</div>';
    } else if (state.sttError) {
      sttAlert = '<div class="sp-alert"><strong>Lưu ý micro</strong>' + esc(state.sttError) + '</div>';
    }

    var micDisabled = (!B.hasSTT || !B.isSecure) ? ' disabled' : '';
    var micBtn = '<button type="button" class="sp-mic-btn' + (state.sttActive ? ' is-active' : '') + '" data-stt-toggle aria-label="' + (state.sttActive ? 'Dừng nói' : 'Bấm micro để nói') + '"' + micDisabled + '>' + IC.mic + '</button>';

    var liveBox = state.sttActive
      ? '<div class="sp-live-text">' + (state.sttLive ? esc(state.sttLive) : '<span style="color:var(--h-faint);">Đang lắng nghe… em hãy nói câu trả lời tiếng Anh.</span>') + '</div>'
      : (state.sttLive && !state.speakResult ? '<div class="sp-live-text">' + esc(state.sttLive) + '</div>' : '');

    // Self-check + MediaRecorder fallback when STT unsupported or denied
    var fallbackHtml = '';
    if (!isPersonalMode) {
      var recFbBtn = '';
      if (B.hasRecorder && B.isSecure) {
        recFbBtn = state.fallbackRecActive
          ? '<button type="button" class="sp-btn danger sm" data-fb-rec-stop><span class="sp-rec-dot"></span><span>Dừng ghi (' + fmtSec(state.fallbackRecSec) + ')</span></button>'
          : '<button type="button" class="sp-btn sm" data-fb-rec-start>' + IC.mic + '<span>Ghi âm tự nghe lại</span></button>';
      }
      var playFbBtn = state.fallbackRecUrl
        ? '<button type="button" class="sp-btn sm primary" data-fb-rec-play>' + IC.play + '<span>Nghe lại giọng em</span></button>'
        : '';

      if (!B.hasSTT || !B.isSecure || state.sttError) {
        fallbackHtml =
          '<section class="sp-card">' +
            '<div class="sp-card-label"><span>Tự nghe &amp; tự chấm (dự phòng)</span></div>' +
            '<p style="margin:0 0 10px;font-size:14px;color:#c3cbe2;">Khi trình duyệt không nhận giọng nói hoặc chưa cấp quyền micro, em vẫn có thể ghi âm tự so sánh với giọng mẫu rồi tự đánh giá:</p>' +
            '<div class="sp-controls">' +
              '<button type="button" class="sp-btn sm" data-play-a>' + IC.vol + '<span>Nghe mẫu</span></button>' +
              recFbBtn + playFbBtn +
            '</div>' +
            '<div class="sp-controls" style="margin-top:12px;">' +
              '<button type="button" class="sp-btn sm ghost" data-self-score="40">Chưa nhớ (~40%)</button>' +
              '<button type="button" class="sp-btn sm ghost" data-self-score="65">Tạm ổn (~65%)</button>' +
              '<button type="button" class="sp-btn sm primary" data-self-score="85">Nói trôi chảy (≥80% · Tự chấm)</button>' +
            '</div>' +
          '</section>';
      }
    } else {
      // Personal mode also allows typing if STT unavailable
      fallbackHtml =
        '<div style="margin-top:12px;">' +
          '<label for="spPersonalText" style="display:block;font-size:13px;color:var(--h-mute);">Không dùng được micro? Em có thể gõ thử câu trả lời của riêng mình:</label>' +
          '<textarea id="spPersonalText" class="sp-textarea" placeholder="Ví dụ: Yes, I do. I often take the bus because it helps reduce air pollution.">' + esc(state.personalDraft) + '</textarea>' +
          '<div class="sp-controls"><button type="button" class="sp-btn sm" data-personal-check>Xem từ khóa đã dùng</button></div>' +
        '</div>';
    }

    var resultHtml = '';
    if (state.speakResult) {
      if (state.speakResult.kind === 'personal') {
        var pa = state.speakResult.data;
        resultHtml =
          '<section class="sp-card" style="border-color:var(--lg-line);">' +
            '<div class="sp-card-label"><span>Phản hồi · Trả lời theo ý em</span><span class="muted">Không chấm điểm %</span></div>' +
            '<p style="margin:0 0 6px;font-size:13px;color:var(--h-mute);">Lời nói / câu trả lời của em:</p>' +
            '<div class="sp-live-text">' + esc(pa.transcript || '(Chưa ghi nhận lời nói)') + '</div>' +
            '<p style="margin:12px 0 6px;font-size:13px;color:var(--lg-2);">Từ khóa chủ đề em đã dùng (' + pa.usedKeywords.length + '):</p>' +
            '<div class="sp-kw-row">' + (pa.usedKeywords.length
              ? pa.usedKeywords.map(function (k) { return '<span class="sp-kw">✓ ' + esc(k) + '</span>'; }).join('')
              : '<span class="sp-status-note" style="margin:0;">Chưa thấy từ khóa gợi ý nào — em thử thêm 1–2 từ khóa bên dưới nhé.</span>') + '</div>' +
            (pa.suggestedKeywords.length
              ? '<p style="margin:12px 0 6px;font-size:13px;color:var(--h-mute);">Có thể bổ sung thêm:</p><div class="sp-kw-row">' +
                pa.suggestedKeywords.map(function (k) { return '<span class="sp-kw miss">+ ' + esc(k) + '</span>'; }).join('') + '</div>'
              : '') +
            '<p class="sp-disclaimer">Chế độ cá nhân không chấm đúng sai theo đáp án mẫu. Muốn cây lớn lên ở ô Câu ' + item.number + ', em chuyển sang chế độ “Theo đáp án mẫu” và đạt ≥ 80% nhé.</p>' +
            '<div class="sp-controls"><button type="button" class="sp-btn primary sm" data-retry-speak>' + IC.refresh + '<span>Nói lại</span></button></div>' +
          '</section>';
      } else {
        var r = state.speakResult.data;
        var isPass = r.passed;
        var selfTag = state.speakResult.selfGraded ? ' · Tự chấm' : '';
        var heardHtml = '';
        if (!state.speakResult.selfGraded && r.transcript) {
          heardHtml = '<p class="sp-status-note" style="margin-top:12px;"><b>Trình duyệt nghe được:</b> ' + renderSpokenPreview(r.spokenWords) + '</p>';
        }
        var wordsBlock = state.speakResult.selfGraded
          ? '<p class="sp-status-note">Đã ghi nhận kết quả tự chấm. Em có thể bấm nghe lại câu mẫu để kiểm tra kỹ hơn.</p>'
          : '<div class="sp-words">' + renderCompareSpans(r.words) + '</div>' +
            '<p class="sp-status-note">Tô xanh: từ nhận ra được · Tô đỏ: từ thiếu/chưa khớp (bấm từ đỏ để nghe lại).</p>' + heardHtml;

        resultHtml =
          '<section class="sp-card" style="border-color:' + (isPass ? 'var(--lg-line)' : 'var(--lg-bad-line)') + ';">' +
            '<div class="sp-score-head">' +
              '<div class="sp-score-badge ' + (isPass ? 'pass' : 'fail') + '">' +
                '<strong>' + r.score + '%</strong>' +
                '<span>Độ khớp từ' + selfTag + '</span>' +
              '</div>' +
              '<div style="width:46px;height:48px;">' + plantSvg(plantLevel(pr)) + '</div>' +
            '</div>' +
            '<p style="margin:0 0 10px;font-weight:600;color:' + (isPass ? 'var(--lg-2)' : '#ffd1da') + ';">' +
              (state.speakResult.forestUnlocked
                ? 'Tuyệt vời! Đủ 10/10 cây — khu vườn của em đã thành khu rừng xanh!'
                : state.speakResult.grewNow
                  ? 'Đạt ≥ 80%! Cây ở ô Câu ' + item.number + ' đã lớn lên xanh tốt!'
                  : isPass
                    ? 'Làm tốt lắm! Ô Câu ' + item.number + ' vẫn giữ cây xanh trưởng thành.'
                    : 'Cần thêm một chút nữa để đạt 80%. Em xem các từ đỏ rồi thử nói lại nhé!') +
            '</p>' +
            wordsBlock +
            '<p class="sp-disclaimer">Điểm này chỉ đo độ khớp từ dựa trên nhận diện giọng nói của trình duyệt, không phải điểm chấm phát âm chính xác.</p>' +
            '<div class="sp-controls">' +
              '<button type="button" class="sp-btn primary" data-retry-speak>' + IC.refresh + '<span>Nói lại</span></button>' +
              '<button type="button" class="sp-btn" data-play-a>' + IC.vol + '<span>Nghe câu mẫu</span></button>' +
              (item.number < topic.items.length ? '<button type="button" class="sp-btn amber" data-nav-delta="1"><span>Câu tiếp theo</span>' + IC.next + '</button>' : '<button type="button" class="sp-btn amber" data-go-home><span>Xem khu vườn</span></button>') +
            '</div>' +
          '</section>';
      }
    }

    return '' +
      modeSwitch +
      '<section class="sp-card">' +
        '<div class="sp-card-label"><span>Câu hỏi</span><span class="muted">Bấm micro và nói câu trả lời</span></div>' +
        '<p class="sp-q-text">' + esc(item.question) + '</p>' +
        (state.showVi ? '<p class="sp-vi">' + esc(item.questionVi) + '</p>' : '') +
        answerRefHtml +
        guideHtml +
      '</section>' +
      sttAlert +
      '<section class="sp-card">' +
        '<div class="sp-mic-zone">' +
          micBtn +
          '<div class="sp-mic-hint">' + (state.sttActive ? 'Đang nghe… bấm để dừng và chấm' : 'Bấm micro để trả lời') + '</div>' +
          liveBox +
          (!isPersonalMode ? '<p class="sp-disclaimer" style="margin:0;">Điểm là <b>độ khớp từ</b> (bỏ qua hoa thường, dấu câu, dạng viết tắt don\'t = do not), không phải chấm phát âm chính xác.</p>' : '') +
        '</div>' +
        (isPersonalMode ? fallbackHtml : '') +
      '</section>' +
      resultHtml +
      (!isPersonalMode ? fallbackHtml : '');
  }

  // ---------- VIEW 3: MOCK EXAM (3 random questions, hidden Q, 5s prep, 40s answer) ----------
  function renderMock() {
    var m = state.mock;
    var topic = currentTopic();

    if (m.phase === 'intro') {
      viewEl.innerHTML = '' +
        '<div class="sp-phead"><button type="button" class="sp-icon-btn" data-go-home>' + IC.back + '<span>Quay lại</span></button></div>' +
        '<section class="sp-card">' +
          '<div class="sp-card-label"><span>Thi thử như thật</span><span class="muted">' + esc(topic.title) + '</span></div>' +
          '<h2 style="font-family:var(--h-serif);font-size:clamp(26px,4vw,36px);margin:0;">Bốc ngẫu nhiên 3 câu</h2>' +
          '<ul class="sp-mock-rules">' +
            '<li><b>1</b><span>Máy chỉ <b>đọc câu hỏi bằng âm thanh</b> (ẩn chữ để luyện phản xạ nghe thật).</span></li>' +
            '<li><b>2</b><span>Mỗi câu có <b>5 giây chuẩn bị</b>, sau đó <b>40 giây trả lời</b>.</span></li>' +
            '<li><b>3</b><span>Nếu gặp câu cá nhân (Câu 7, 8, 10), em có thể chọn <b>Trả lời theo ý em</b> hoặc <b>Theo đáp án mẫu</b>.</span></li>' +
            '<li><b>4</b><span>Cuối bài có <b>bảng kết quả</b>, từ xanh/đỏ và nút <b>Luyện lại câu yếu</b>. Điểm là <b>độ khớp từ</b>, không phải chấm phát âm chính xác.</span></li>' +
          '</ul>' +
          (!B.hasSTT || !B.isSecure
            ? '<div class="sp-alert"><strong>Thông báo trình duyệt</strong>' + esc(B.errorMessageVi(!B.isSecure ? 'insecure' : 'unsupported')) + '</div>'
            : '') +
          '<div class="sp-controls">' +
            '<button type="button" class="b1" style="flex:1;" data-mock-begin>' + IC.play + '<span>Bắt đầu thi thử</span></button>' +
          '</div>' +
        '</section>';
      return;
    }

    if (m.phase === 'results') {
      var modelResults = m.answers.filter(function (a) { return a.mode === 'model' && a.compare; });
      var avg = modelResults.length
        ? Math.round(modelResults.reduce(function (sum, a) { return sum + a.compare.score; }, 0) / modelResults.length)
        : null;
      var weakAnswers = m.answers.filter(function (a) {
        return a.mode === 'model' && (!a.compare || a.compare.score < PASS_SCORE);
      });
      var weakestItem = weakAnswers.length
        ? weakAnswers.slice().sort(function (a, b) {
            return (a.compare ? a.compare.score : 0) - (b.compare ? b.compare.score : 0);
          })[0].item
        : null;

      var cardsHtml = m.answers.map(function (ans, idx) {
        var it = ans.item;
        if (ans.mode === 'personal') {
          var pa = ans.personal || Eng.analyzePersonal(ans.transcript, (it.personalGuide && it.personalGuide.keywords) || it.keywords);
          return '<article class="sp-res-card">' +
            '<div class="sp-res-top">' +
              '<span class="sp-tag personal">Câu ' + (idx + 1) + '/3 · Cá nhân (Gốc #' + it.number + ')</span>' +
              '<span class="sp-tag">Không chấm %</span>' +
            '</div>' +
            '<p style="margin:0 0 4px;font-weight:600;">' + esc(it.question) + '</p>' +
            '<p class="sp-vi" style="margin:0 0 10px;">' + esc(it.questionVi) + '</p>' +
            '<div class="sp-live-text">' + esc(pa.transcript || '(Chưa ghi nhận câu trả lời)') + '</div>' +
            '<div class="sp-kw-row">' + (pa.usedKeywords.length
              ? pa.usedKeywords.map(function (k) { return '<span class="sp-kw">✓ ' + esc(k) + '</span>'; }).join('')
              : '<span class="sp-status-note" style="margin:0;">Chưa dùng từ khóa gợi ý.</span>') + '</div>' +
            '<div class="sp-controls">' +
              '<button type="button" class="sp-btn sm ghost" data-say-text="' + esc(it.question) + '">' + IC.vol + '<span>Nghe câu hỏi</span></button>' +
              '<button type="button" class="sp-btn sm" data-open-item="' + esc(it.id) + '" data-stage="4">Luyện câu này</button>' +
            '</div>' +
          '</article>';
        }

        var cmp = ans.compare || Eng.compareAnswer(it.answer, '');
        var ok = cmp.passed;
        return '<article class="sp-res-card ' + (ok ? 'pass' : 'weak') + '">' +
          '<div class="sp-res-top">' +
            '<span class="sp-tag">Câu ' + (idx + 1) + '/3 · Câu ' + it.number + '</span>' +
            '<strong style="font:600 18px/1 var(--h-mono);color:' + (ok ? 'var(--lg-2)' : 'var(--lg-bad)') + ';">' + cmp.score + '%</strong>' +
          '</div>' +
          '<p style="margin:0 0 4px;font-weight:600;">' + esc(it.question) + '</p>' +
          '<p class="sp-vi" style="margin:0 0 10px;">' + esc(it.questionVi) + '</p>' +
          (ans.selfScore != null
            ? '<p class="sp-status-note">Kết quả tự chấm: ' + ans.selfScore + '% (do trình duyệt chưa dùng được nhận giọng nói).</p>'
            : '<div class="sp-words">' + renderCompareSpans(cmp.words) + '</div>' +
              '<p class="sp-status-note"><b>Lời nói nhận được:</b> ' + (ans.transcript ? renderSpokenPreview(cmp.spokenWords) : '<em>(Không ghi nhận được lời nói)</em>') + '</p>') +
          '<div class="sp-controls">' +
            '<button type="button" class="sp-btn sm ghost" data-say-text="' + esc(it.answer) + '">' + IC.vol + '<span>Nghe mẫu</span></button>' +
            '<button type="button" class="sp-btn sm" data-open-item="' + esc(it.id) + '" data-stage="4">Luyện lại câu này</button>' +
          '</div>' +
        '</article>';
      }).join('');

      viewEl.innerHTML = '' +
        '<div class="sp-phead">' +
          '<button type="button" class="sp-icon-btn" data-go-home>' + IC.back + '<span>Về khu vườn</span></button>' +
          '<span class="sp-tag">Hoàn thành thi thử</span>' +
        '</div>' +
        '<section class="sp-card" style="text-align:center;">' +
          '<div class="sp-card-label" style="justify-content:center;"><span>Bảng kết quả</span></div>' +
          '<h2 style="font-family:var(--h-serif);font-size:clamp(28px,5vw,42px);margin:0;color:var(--lg-2);">' + (avg !== null ? avg + '% độ khớp từ' : 'Hoàn thành 3/3 câu') + '</h2>' +
          '<p class="sp-disclaimer" style="max-width:48ch;margin:8px auto 0;">Điểm được tính theo độ khớp từ (bỏ qua hoa thường, dấu câu, dạng viết tắt), không phải điểm chấm phát âm chính xác.</p>' +
          '<div class="sp-controls" style="justify-content:center;margin-top:16px;">' +
            (weakestItem ? '<button type="button" class="b1" data-open-item="' + esc(weakestItem.id) + '" data-stage="4">' + IC.refresh + '<span>Luyện lại câu yếu (Câu ' + weakestItem.number + ')</span></button>' : '') +
            '<button type="button" class="sp-btn" data-mock-begin><span>Thi bộ 3 câu mới</span></button>' +
          '</div>' +
        '</section>' +
        '<div class="sp-res-list">' + cardsHtml + '</div>';
      return;
    }

    // Active phases: question | prep | answer
    var cur = m.items[m.index];
    var curMode = m.modeByIdx[m.index] || 'model';
    var dots = m.items.map(function (_, i) {
      return '<span class="sp-mock-dot' + (i < m.index ? ' done' : i === m.index ? ' cur' : '') + '"></span>';
    }).join('');

    var maxT = m.phase === 'prep' ? MOCK_PREP_SEC : MOCK_ANSWER_SEC;
    var radius = 56;
    var circ = 2 * Math.PI * radius;
    var frac = m.phase === 'question' ? 1 : Math.max(0, Math.min(1, m.timeLeft / maxT));
    var dashOffset = circ * (1 - frac);

    var phaseTitle = m.phase === 'question' ? 'Đang đọc câu hỏi…' : m.phase === 'prep' ? 'Chuẩn bị' : 'Đang trả lời';
    var timerCenter = m.phase === 'question' ? '♪' : (m.phase === 'prep' ? String(Math.ceil(m.timeLeft)) : fmtSec(m.timeLeft));
    var timerSub = m.phase === 'question' ? 'Nghe kỹ' : (m.phase === 'prep' ? 'giây' : 'còn lại');

    var personalToggle = '';
    if (cur.personal) {
      personalToggle =
        '<div class="sp-mode-sw" style="width:100%;max-width:420px;">' +
          '<button type="button" data-mock-mode="model" aria-selected="' + (curMode === 'model') + '">Theo đáp án mẫu</button>' +
          '<button type="button" data-mock-mode="personal" aria-selected="' + (curMode === 'personal') + '">Trả lời theo ý em</button>' +
        '</div>';
    }

    var bodyAction = '';
    if (m.phase === 'question') {
      bodyAction =
        '<p style="margin:0;color:#c3cbe2;max-width:38ch;">Câu hỏi đang được <b>ẩn chữ</b> giống phòng thi thật. Nghe xong máy tự đếm 5 giây chuẩn bị.</p>' +
        '<div class="sp-controls" style="justify-content:center;">' +
          '<button type="button" class="sp-btn" data-mock-replay>' + IC.vol + '<span>Nghe lại</span></button>' +
          '<button type="button" class="sp-btn amber" data-mock-skip-q>Chuẩn bị ngay</button>' +
        '</div>';
    } else if (m.phase === 'prep') {
      bodyAction =
        '<p style="margin:0;color:#c3cbe2;">Chuẩn bị ý trong đầu… sắp bật micro trả lời!</p>' +
        '<div class="sp-controls" style="justify-content:center;">' +
          '<button type="button" class="sp-btn" data-mock-replay>' + IC.vol + '<span>Nghe lại câu hỏi</span></button>' +
          '<button type="button" class="sp-btn primary" data-mock-answer-now>Nói ngay</button>' +
        '</div>';
    } else {
      var sttBlock = '';
      if (!B.hasSTT || !B.isSecure || m.sttError) {
        sttBlock =
          '<div class="sp-alert" style="width:100%;text-align:left;margin:0;"><strong>Lưu ý nhận giọng nói</strong>' +
          esc(m.sttError || B.errorMessageVi(!B.isSecure ? 'insecure' : 'unsupported')) + '</div>' +
          '<div style="width:100%;text-align:left;">' +
            '<label for="spMockManual" style="font-size:13px;color:var(--h-mute);">Em có thể gõ nhanh câu trả lời hoặc bấm Xong để tự chấm:</label>' +
            '<textarea id="spMockManual" class="sp-textarea" placeholder="Nhập câu trả lời tiếng Anh của em...">' + esc(m.manualDraft) + '</textarea>' +
          '</div>';
      } else {
        sttBlock = '<div class="sp-live-text">' + (m.sttLive ? esc(m.sttLive) : '<span style="color:var(--h-faint);">Đang lắng nghe… em hãy trả lời bằng tiếng Anh.</span>') + '</div>';
      }
      bodyAction =
        sttBlock +
        '<div class="sp-controls" style="justify-content:center;">' +
          '<button type="button" class="sp-btn" data-mock-replay>' + IC.vol + '<span>Nghe lại câu hỏi</span></button>' +
          '<button type="button" class="sp-btn primary" data-mock-finish-q><span>' + (m.index + 1 >= m.items.length ? 'Hoàn thành &amp; xem kết quả' : 'Xong câu này →') + '</span></button>' +
        '</div>';
    }

    viewEl.innerHTML = '' +
      '<div class="sp-phead">' +
        '<button type="button" class="sp-icon-btn" data-mock-exit>' + IC.back + '<span>Thoát thi thử</span></button>' +
        '<div class="sp-mock-dots" aria-label="Câu ' + (m.index + 1) + ' trên ' + m.items.length + '">' + dots + '</div>' +
      '</div>' +
      '<section class="sp-card sp-mock-stage">' +
        '<span class="sp-tag">' + phaseTitle + ' · Câu ' + (m.index + 1) + '/' + m.items.length + (cur.personal ? ' · Cá nhân' : '') + '</span>' +
        '<div class="sp-timer-ring' + (m.phase === 'prep' ? ' prep' : '') + '">' +
          '<svg viewBox="0 0 128 128" aria-hidden="true">' +
            '<circle class="bg" cx="64" cy="64" r="' + radius + '"/>' +
            '<circle class="fg" cx="64" cy="64" r="' + radius + '" stroke-dasharray="' + circ.toFixed(2) + '" stroke-dashoffset="' + dashOffset.toFixed(2) + '"/>' +
          '</svg>' +
          '<div><div class="sp-timer-num" id="spMockTimerNum">' + timerCenter + '</div><div class="sp-timer-sub">' + timerSub + '</div></div>' +
        '</div>' +
        '<div style="font:600 13px/1.3 var(--h-mono);color:var(--h-faint);letter-spacing:.08em;text-transform:uppercase;">(Chữ câu hỏi đã ẩn)</div>' +
        personalToggle +
        bodyAction +
      '</section>';
  }

  function render() {
    syncTopControls();
    if (state.view === 'home') renderHome();
    else if (state.view === 'practice') renderPractice();
    else renderMock();
  }

  // ---------- TTS helpers with safe word highlight ----------
  function clearHighlight() {
    if (state.speakingWordIdx === -1 && !state.speakingArea) return;
    state.speakingWordIdx = -1;
    state.speakingArea = '';
    var els = viewEl.querySelectorAll('.sp-word.is-speaking');
    for (var i = 0; i < els.length; i++) els[i].classList.remove('is-speaking');
  }

  function applyHighlight(area, wordIdx) {
    var prev = viewEl.querySelectorAll('.sp-word.is-speaking');
    for (var i = 0; i < prev.length; i++) prev[i].classList.remove('is-speaking');
    state.speakingArea = area;
    state.speakingWordIdx = wordIdx;
    if (wordIdx < 0) return;
    var el = viewEl.querySelector('.sp-word[data-area="' + area + '"][data-widx="' + wordIdx + '"]');
    if (el) el.classList.add('is-speaking');
  }

  function updateTtsLabel(area, text) {
    var selector = area === 'q' ? '.sp-card:nth-of-type(1) .sp-card-label .muted' : '.sp-card:nth-of-type(2) .sp-card-label .muted';
    var el = viewEl.querySelector(selector);
    if (el && text) el.textContent = text;
  }

  function speakArea(text, area, opts) {
    var o = opts || {};
    state.ttsStatusNote = B.hasTTS ? 'Đang đọc…' : 'Trình duyệt không hỗ trợ đọc tự động.';
    if (!B.hasTTS) {
      updateTtsLabel(area, state.ttsStatusNote);
      announce(state.ttsStatusNote);
      return Promise.resolve({ ok: false, reason: 'no_tts' });
    }
    updateTtsLabel(area, 'Đang đọc…');
    return B.speak(text, {
      rate: store.settings.rate,
      onWord: function (idx, sawBoundary) {
        if (idx >= 0) {
          state.ttsStatusNote = '';
          updateTtsLabel(area, area === 'a' ? 'Gạch chân xanh: từ khóa' : 'Chạm vào từng từ để nghe riêng');
          applyHighlight(area, idx);
        } else {
          clearHighlight();
          if (!sawBoundary && !o.quiet) {
            state.ttsStatusNote = 'Trình duyệt không tô sáng từng từ khi đọc; chạm từng từ để nghe riêng.';
            updateTtsLabel(area, state.ttsStatusNote);
          } else {
            state.ttsStatusNote = '';
            updateTtsLabel(area, area === 'a' ? 'Gạch chân xanh: từ khóa' : 'Chạm vào từng từ để nghe riêng');
          }
        }
      }
    }).then(function (res) {
      clearHighlight();
      if (res && res.reason === 'no_tts') {
        state.ttsStatusNote = 'Trình duyệt chưa hỗ trợ Web Speech TTS.';
        updateTtsLabel(area, state.ttsStatusNote);
      }
      return res;
    });
  }

  function speakWord(word) {
    if (!word) return;
    B.speak(word, { rate: Math.min(store.settings.rate, 0.92) });
  }

  // ---------- Stage 2 Recording ----------
  function startStage2Record() {
    if (state.busyAudio || state.recActive) return;
    var item = currentItem();
    var rKey = recKey(item.id, state.chunkIdx);
    state.busyAudio = true;
    state.recError = '';
    B.startRecording({
      maxMs: 60000,
      onStop: function (clip) {
        clearRecTimer();
        state.recActive = false;
        state.recController = null;
        if (clip && clip.url) {
          if (state.recordings[rKey]) revokeUrl(state.recordings[rKey].url);
          state.recordings[rKey] = { url: clip.url, durationSec: Math.max(1, state.recSeconds) };
          markStage(currentTopic().id, item.id, 'shadow');
          B.playTone('soft', store.settings.soundOn);
        }
        if (state.view === 'practice' && state.stage === 2) render();
      }
    }).then(function (ctrl) {
      state.busyAudio = false;
      state.recController = ctrl;
      state.recActive = true;
      state.recSeconds = 0;
      clearRecTimer();
      state.recTimerId = setInterval(function () {
        state.recSeconds++;
        if (state.view === 'practice' && state.stage === 2) render();
      }, 1000);
      render();
    }).catch(function (err) {
      state.busyAudio = false;
      state.recActive = false;
      state.recError = B.errorMessageVi((err && err.code) || 'error');
      render();
    });
  }

  function stopStage2Record() {
    if (state.recController) {
      var c = state.recController;
      state.recController = null;
      c.stop();
    }
  }

  // ---------- Stage 4 Fallback MediaRecorder ----------
  function startFallbackRecord() {
    if (state.busyAudio || state.fallbackRecActive) return;
    state.busyAudio = true;
    B.startRecording({
      maxMs: 45000,
      onStop: function (clip) {
        clearInterval(state.fallbackRecTimer);
        state.fallbackRecTimer = null;
        state.fallbackRecActive = false;
        state.fallbackRecCtrl = null;
        if (clip && clip.url) {
          if (state.fallbackRecUrl) revokeUrl(state.fallbackRecUrl);
          state.fallbackRecUrl = clip.url;
        }
        if (state.view === 'practice' && state.stage === 4) render();
      }
    }).then(function (ctrl) {
      state.busyAudio = false;
      state.fallbackRecCtrl = ctrl;
      state.fallbackRecActive = true;
      state.fallbackRecSec = 0;
      state.fallbackRecTimer = setInterval(function () {
        state.fallbackRecSec++;
        if (state.view === 'practice' && state.stage === 4) render();
      }, 1000);
      render();
    }).catch(function (err) {
      state.busyAudio = false;
      state.sttError = B.errorMessageVi((err && err.code) || 'error');
      render();
    });
  }

  // ---------- Stage 4 SpeechRecognition ----------
  function finalizeStage4(transcript, errCode) {
    state.sttActive = false;
    state.sttController = null;
    var topic = currentTopic();
    var item = currentItem();
    var text = String(transcript || '').trim();

    if (errCode && !text) {
      state.sttError = B.errorMessageVi(errCode);
      render();
      return;
    }
    if (!text) {
      state.sttError = B.errorMessageVi('no-speech');
      render();
      return;
    }

    state.sttError = '';
    if (item.personal && state.speakMode === 'personal') {
      var kws = (item.personalGuide && item.personalGuide.keywords) || item.keywords;
      var pa = Eng.analyzePersonal(text, kws);
      var pr = getItemProg(topic.id, item.id);
      pr.personalDone = true;
      pr.personalText = text;
      pr.stages.speak = true;
      pr.updatedAt = Date.now();
      saveStore();
      state.personalDraft = text;
      state.speakResult = { kind: 'personal', data: pa };
      B.playTone('soft', store.settings.soundOn);
    } else {
      var cmp = Eng.compareAnswer(item.answer, text);
      var upd = recordModelScore(topic, item.id, cmp.score, false);
      state.speakResult = { kind: 'model', data: cmp, grewNow: upd.grewNow, forestUnlocked: upd.forestUnlocked, selfGraded: false };
      if (!upd.grewNow) B.playTone('soft', store.settings.soundOn);
    }
    render();
  }

  function toggleStage4Mic() {
    if (state.sttActive && state.sttController) {
      state.sttController.stop();
      return;
    }
    if (state.busyAudio) return;
    state.busyAudio = true;
    state.sttError = '';
    state.sttLive = '';
    state.speakResult = null;
    B.unlockAudio();

    B.startRecognition({
      lang: 'en-US',
      continuous: true,
      keepAlive: false,
      onResult: function (res) {
        state.sttLive = res.transcript;
        var el = viewEl.querySelector('.sp-live-text');
        if (el) el.textContent = res.transcript || 'Đang lắng nghe…';
      },
      onError: function (code) {
        if (code !== 'aborted') state.sttError = B.errorMessageVi(code);
      },
      onEnd: function (finalTranscript, lastErr) {
        if (state.view === 'practice' && state.stage === 4) {
          finalizeStage4(finalTranscript, lastErr);
        }
      }
    }).then(function (ctrl) {
      state.busyAudio = false;
      state.sttController = ctrl;
      state.sttActive = true;
      B.playTone('start', store.settings.soundOn);
      render();
    }).catch(function (err) {
      state.busyAudio = false;
      state.sttActive = false;
      state.sttError = B.errorMessageVi((err && err.code) || 'error');
      render();
    });
  }

  // ---------- Mock Exam Engine ----------
  function startMockSession() {
    stopAllMediaClean();
    B.unlockAudio();
    var topic = currentTopic();
    var picked = Eng.pickRandom(topic.items, MOCK_COUNT);
    var modes = {};
    for (var i = 0; i < picked.length; i++) {
      modes[i] = picked[i].personal ? 'personal' : 'model';
    }
    state.view = 'mock';
    state.mock = {
      phase: 'question',
      items: picked,
      index: 0,
      modeByIdx: modes,
      answers: [],
      timeLeft: 0,
      timerId: null,
      sttCtrl: null,
      sttLive: '',
      sttError: '',
      recCtrl: null,
      recActive: false,
      recUrl: '',
      manualDraft: ''
    };
    playMockQuestion();
  }

  function playMockQuestion() {
    var m = state.mock;
    var item = m.items[m.index];
    if (!item) return;
    clearMockTimer();
    m.phase = 'question';
    render();
    B.speak(item.question, { rate: store.settings.rate }).then(function (res) {
      if (res && res.cancelled) return;
      if (state.view === 'mock' && m.phase === 'question' && m.items[m.index] === item) {
        beginMockPrep();
      }
    });
  }

  function startMockRecognition() {
    var m = state.mock;
    if (!B.hasSTT || !B.isSecure || state.view !== 'mock' || m.phase !== 'answer') return;
    var priorText = m.sttLive || '';
    B.startRecognition({
      lang: 'en-US',
      continuous: true,
      keepAlive: true,
      onResult: function (res) {
        m.sttLive = Eng.mergeFinalTranscript(priorText, res.transcript);
        var box = viewEl.querySelector('.sp-live-text');
        if (box) box.textContent = m.sttLive || 'Đang lắng nghe…';
      },
      onError: function (code) {
        if (code === 'not-allowed' || code === 'service-not-allowed' || code === 'audio-capture') {
          m.sttError = B.errorMessageVi(code);
          render();
        }
      }
    }).then(function (ctrl) {
      if (state.view !== 'mock' || m.phase !== 'answer') {
        ctrl.abort();
        return;
      }
      m.sttCtrl = ctrl;
    }).catch(function (err) {
      m.sttError = B.errorMessageVi((err && err.code) || 'error');
      render();
    });
  }

  function beginMockPrep() {
    var m = state.mock;
    clearMockTimer();
    m.phase = 'prep';
    m.timeLeft = MOCK_PREP_SEC;
    B.playTone('tick', store.settings.soundOn);
    render();
    m.timerId = setInterval(function () {
      m.timeLeft -= 0.25;
      updateMockTimerDOM(MOCK_PREP_SEC);
      if (m.timeLeft <= 0) {
        clearMockTimer();
        beginMockAnswer();
      }
    }, 250);
  }

  function beginMockAnswer() {
    var m = state.mock;
    clearMockTimer();
    m.phase = 'answer';
    m.timeLeft = MOCK_ANSWER_SEC;
    m.sttLive = '';
    m.sttError = '';
    m.manualDraft = '';
    B.playTone('start', store.settings.soundOn);
    render();

    startMockRecognition();

    m.timerId = setInterval(function () {
      m.timeLeft -= 0.25;
      updateMockTimerDOM(MOCK_ANSWER_SEC);
      if (m.timeLeft <= 0) {
        finishMockCurrentQuestion();
      }
    }, 250);
  }

  function updateMockTimerDOM(maxT) {
    var numEl = document.getElementById('spMockTimerNum');
    var fg = viewEl.querySelector('.sp-timer-ring circle.fg');
    var m = state.mock;
    if (numEl) numEl.textContent = m.phase === 'prep' ? String(Math.max(1, Math.ceil(m.timeLeft))) : fmtSec(m.timeLeft);
    if (fg) {
      var circ = 2 * Math.PI * 56;
      var frac = Math.max(0, Math.min(1, m.timeLeft / maxT));
      fg.setAttribute('stroke-dashoffset', (circ * (1 - frac)).toFixed(2));
    }
  }

  function finishMockCurrentQuestion() {
    var m = state.mock;
    if (m.phase !== 'answer') return;
    clearMockTimer();
    var item = m.items[m.index];
    var mode = m.modeByIdx[m.index] || 'model';
    var captured = m.sttLive || (m.sttCtrl ? m.sttCtrl.getTranscript() : '');
    var manualEl = document.getElementById('spMockManual');
    var manualText = manualEl ? manualEl.value.trim() : m.manualDraft.trim();
    var transcript = (manualText || captured || '').trim();

    var stopPromise = m.sttCtrl ? B.stopRecognition() : Promise.resolve();
    m.sttCtrl = null;

    stopPromise.then(function () {
      var topic = currentTopic();
      var entry = { item: item, mode: mode, transcript: transcript, compare: null, personal: null, selfScore: null };
      if (mode === 'personal') {
        var kws = (item.personalGuide && item.personalGuide.keywords) || item.keywords;
        entry.personal = Eng.analyzePersonal(transcript, kws);
        var pr = getItemProg(topic.id, item.id);
        pr.personalDone = true;
        if (transcript) pr.personalText = transcript;
        pr.stages.speak = true;
        pr.updatedAt = Date.now();
        saveStore();
      } else {
        entry.compare = Eng.compareAnswer(item.answer, transcript);
        if (transcript) {
          recordModelScore(topic, item.id, entry.compare.score, false);
        }
      }
      m.answers.push(entry);
      m.index++;
      if (m.index >= m.items.length) {
        m.phase = 'results';
        var scored = m.answers.filter(function (a) { return a.mode === 'model' && a.compare; });
        var avg = scored.length ? Math.round(scored.reduce(function (s, a) { return s + a.compare.score; }, 0) / scored.length) : null;
        store.mockHistory.unshift({
          at: Date.now(),
          topicId: topic.id,
          avg: avg,
          itemIds: m.items.map(function (it) { return it.id; })
        });
        store.mockHistory = store.mockHistory.slice(0, 10);
        saveStore();
        B.playTone('grow', store.settings.soundOn);
        render();
      } else {
        playMockQuestion();
      }
    });
  }

  // ---------- Navigation helpers ----------
  function openItem(itemId, stageNum) {
    stopAllMediaClean();
    state.view = 'practice';
    state.itemId = itemId;
    state.stage = stageNum || 1;
    state.chunkIdx = 0;
    state.recallLevel = 1;
    state.recallPeeks = {};
    state.recallRevealed = false;
    state.speakResult = null;
    state.sttError = '';
    state.sttLive = '';
    state.recError = '';
    state.ttsStatusNote = '';
    state.personalDraft = '';
    var item = currentItem();
    state.speakMode = 'model';
    if (state.stage === 1) markStage(currentTopic().id, item.id, 'listen');
    if (state.stage === 3) markStage(currentTopic().id, item.id, 'recall');
    try { history.replaceState(null, '', '#q=' + encodeURIComponent(item.id) + '&s=' + state.stage); } catch (e) { }
    render();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function goHome() {
    stopAllMediaClean();
    state.view = 'home';
    try { history.replaceState(null, '', location.pathname); } catch (e) { }
    render();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  // ---------- Global Events ----------
  rateBtn.addEventListener('click', function () {
    store.settings.rate = store.settings.rate === 0.72 ? 1.0 : 0.72;
    saveStore();
    syncTopControls();
    if (state.view === 'practice') render();
  });

  soundBtn.addEventListener('click', function () {
    store.settings.soundOn = !store.settings.soundOn;
    saveStore();
    syncTopControls();
    if (store.settings.soundOn) B.playTone('soft', true);
  });

  viewEl.addEventListener('input', function (e) {
    if (e.target.id === 'spPersonalText') state.personalDraft = e.target.value;
    if (e.target.id === 'spMockManual') state.mock.manualDraft = e.target.value;
  });

  viewEl.addEventListener('click', function (e) {
    var btn = e.target.closest('button');
    if (!btn) return;
    var d = btn.dataset;

    if (d.topic) {
      stopAllMediaClean();
      state.topicId = d.topic;
      state.itemId = currentTopic().items[0].id;
      return render();
    }
    if (d.filter) {
      state.filter = d.filter;
      return render();
    }
    if (d.openItem) {
      return openItem(d.openItem, d.stage ? Number(d.stage) : 1);
    }
    if (d.goHome !== undefined) {
      return goHome();
    }
    if (d.navDelta) {
      var topic = currentTopic();
      var idx = topic.items.indexOf(currentItem());
      var next = idx + Number(d.navDelta);
      if (next >= 0 && next < topic.items.length) openItem(topic.items[next].id, 1);
      return;
    }
    if (d.stage && state.view === 'practice') {
      stopAllMediaClean();
      state.stage = Number(d.stage);
      state.speakResult = null;
      state.sttError = '';
      state.recError = '';
      state.ttsStatusNote = '';
      var it = currentItem();
      if (state.stage === 1) markStage(currentTopic().id, it.id, 'listen');
      if (state.stage === 3) markStage(currentTopic().id, it.id, 'recall');
      try { history.replaceState(null, '', '#q=' + encodeURIComponent(it.id) + '&s=' + state.stage); } catch (x) { }
      return render();
    }
    if (d.sayWord) {
      return speakWord(d.sayWord);
    }
    if (d.sayText) {
      return B.speak(d.sayText, { rate: store.settings.rate });
    }
    if (d.toggleRate !== undefined) {
      store.settings.rate = store.settings.rate === 0.72 ? 1.0 : 0.72;
      saveStore();
      return render();
    }
    if (d.toggleVi !== undefined) {
      state.showVi = !state.showVi;
      return render();
    }
    if (d.toggleChunks !== undefined) {
      state.showChunks = !state.showChunks;
      return render();
    }
    if (d.stopAudio !== undefined) {
      B.stopTTS();
      B.stopPlayback();
      clearHighlight();
      return;
    }
    if (d.playQ !== undefined) {
      var qItem = currentItem();
      markStage(currentTopic().id, qItem.id, 'listen');
      return speakArea(qItem.question, 'q');
    }
    if (d.playA !== undefined) {
      var aItem = currentItem();
      markStage(currentTopic().id, aItem.id, 'listen');
      return speakArea(aItem.answer, 'a');
    }
    if (d.playQa !== undefined) {
      var qaItem = currentItem();
      markStage(currentTopic().id, qaItem.id, 'listen');
      return speakArea(qaItem.question, 'q').then(function (r) {
        if (r && r.cancelled) return;
        return new Promise(function (res) { setTimeout(res, 420); }).then(function () {
          if (state.view === 'practice') return speakArea(qaItem.answer, 'a');
        });
      });
    }
    // Stage 2
    if (d.chunk !== undefined) {
      stopAllMediaClean();
      state.chunkIdx = d.chunk === 'full' ? 'full' : Number(d.chunk);
      state.recError = '';
      return render();
    }
    if (d.playChunk !== undefined) {
      var ci = currentItem();
      var txt = state.chunkIdx === 'full' ? ci.answer : (ci.chunks[state.chunkIdx] || ci.answer);
      return B.speak(txt, { rate: store.settings.rate });
    }
    if (d.recStart !== undefined) return startStage2Record();
    if (d.recStop !== undefined) return stopStage2Record();
    if (d.playMyRec) {
      var clip = state.recordings[d.playMyRec];
      if (clip && clip.url) B.playBlobUrl(clip.url);
      return;
    }
    if (d.delRec) {
      if (state.recordings[d.delRec]) {
        revokeUrl(state.recordings[d.delRec].url);
        delete state.recordings[d.delRec];
      }
      return render();
    }
    // Stage 3
    if (d.recallLv) {
      state.recallLevel = Number(d.recallLv);
      state.recallPeeks = {};
      state.recallRevealed = false;
      markStage(currentTopic().id, currentItem().id, 'recall');
      return render();
    }
    if (d.peek !== undefined) {
      state.recallPeeks[Number(d.peek)] = true;
      return render();
    }
    if (d.recallReveal !== undefined) {
      state.recallRevealed = !state.recallRevealed;
      return render();
    }
    // Stage 4
    if (d.speakMode) {
      stopAllMediaClean();
      state.speakMode = d.speakMode;
      state.speakResult = null;
      state.sttError = '';
      state.sttLive = '';
      return render();
    }
    if (d.toggleHideAns !== undefined) {
      state.hideAnswerSpeak = !state.hideAnswerSpeak;
      return render();
    }
    if (d.sttToggle !== undefined) return toggleStage4Mic();
    if (d.retrySpeak !== undefined) {
      state.speakResult = null;
      state.sttError = '';
      state.sttLive = '';
      return render();
    }
    if (d.fbRecStart !== undefined) return startFallbackRecord();
    if (d.fbRecStop !== undefined) {
      if (state.fallbackRecCtrl) state.fallbackRecCtrl.stop();
      return;
    }
    if (d.fbRecPlay !== undefined) {
      if (state.fallbackRecUrl) B.playBlobUrl(state.fallbackRecUrl);
      return;
    }
    if (d.selfScore !== undefined) {
      var sc = Number(d.selfScore);
      var t = currentTopic();
      var si = currentItem();
      var upd = recordModelScore(t, si.id, sc, true);
      state.speakResult = {
        kind: 'model',
        data: { score: sc, passed: sc >= PASS_SCORE, words: [], spokenWords: [], missingWords: [], transcript: '' },
        grewNow: upd.grewNow,
        forestUnlocked: upd.forestUnlocked,
        selfGraded: true
      };
      return render();
    }
    if (d.personalCheck !== undefined) {
      var pItem = currentItem();
      var text = (state.personalDraft || '').trim();
      var kws = (pItem.personalGuide && pItem.personalGuide.keywords) || pItem.keywords;
      var pa = Eng.analyzePersonal(text, kws);
      var pr = getItemProg(currentTopic().id, pItem.id);
      if (text) {
        pr.personalDone = true;
        pr.personalText = text;
        pr.stages.speak = true;
        pr.updatedAt = Date.now();
        saveStore();
      }
      state.speakResult = { kind: 'personal', data: pa };
      return render();
    }
    // Mock exam
    if (d.startMock !== undefined) {
      stopAllMediaClean();
      state.view = 'mock';
      state.mock.phase = 'intro';
      try { history.replaceState(null, '', '#mock'); } catch (x) { }
      render();
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }
    if (d.mockBegin !== undefined) return startMockSession();
    if (d.mockExit !== undefined) return goHome();
    if (d.mockMode) {
      state.mock.modeByIdx[state.mock.index] = d.mockMode;
      return render();
    }
    if (d.mockReplay !== undefined) {
      var mItem = state.mock.items[state.mock.index];
      if (!mItem) return;
      if (state.mock.phase === 'question') {
        return playMockQuestion();
      }
      if (state.mock.phase === 'prep') {
        return B.speak(mItem.question, { rate: store.settings.rate });
      }
      // Trong pha trả lời: dừng STT, phát lại câu hỏi, sau đó tự bật lại STT giữ nguyên đoạn đã nói
      if (state.mock.sttCtrl) {
        state.mock.sttLive = state.mock.sttLive || state.mock.sttCtrl.getTranscript();
      }
      state.mock.sttCtrl = null;
      return B.stopRecognition().then(function () {
        return B.speak(mItem.question, { rate: store.settings.rate });
      }).then(function (res) {
        if (res && res.cancelled) return;
        if (state.view === 'mock' && state.mock.phase === 'answer' && state.mock.timeLeft > 1) {
          startMockRecognition();
        }
      });
    }
    if (d.mockSkipQ !== undefined) {
      B.stopTTS();
      return beginMockPrep();
    }
    if (d.mockAnswerNow !== undefined) {
      return beginMockAnswer();
    }
    if (d.mockFinishQ !== undefined) {
      return finishMockCurrentQuestion();
    }
  });

  // Cleanup blob URLs when leaving page
  window.addEventListener('pagehide', function () {
    Object.keys(state.recordings).forEach(function (k) {
      revokeUrl(state.recordings[k].url);
    });
    if (state.fallbackRecUrl) revokeUrl(state.fallbackRecUrl);
    if (state.mock.recUrl) revokeUrl(state.mock.recUrl);
  });

  // Deep link support: #q=lg-03&s=2 or #mock
  function bootFromHash() {
    var h = location.hash || '';
    if (h === '#mock') {
      state.view = 'mock';
      state.mock.phase = 'intro';
      return;
    }
    var m = /^#q=([a-z0-9-]+)(?:&s=([1-4]))?$/i.exec(h);
    if (m) {
      var id = m[1];
      var found = currentTopic().items.some(function (it) { return it.id === id; });
      if (found) {
        state.view = 'practice';
        state.itemId = id;
        state.stage = m[2] ? Number(m[2]) : 1;
        if (state.stage === 1) markStage(currentTopic().id, id, 'listen');
        if (state.stage === 3) markStage(currentTopic().id, id, 'recall');
      }
    }
  }

  bootFromHash();
  render();
})();
