/* Bilingual Math Challenge — khoá chương trình, luyện tập, kiểm tra có giờ, sổ lỗi.
   Dữ liệu chỉ lưu trên trình duyệt (localStorage edu_bimath_v1); không gửi lên máy chủ. */
(function () {
  'use strict';
  var B = window.BiMathBank, L = EduLang.L, $ = function (id) { return document.getElementById(id); }, esc = EduLang.esc;
  var KEY = 'edu_bimath_v1', VKEY = 'edu_vocab_v1';
  var TX = {
    home: { vi: 'Trang chủ', en: 'Home' }, sims: { vi: 'Mô phỏng', en: 'Simulations' }, vault: { vi: 'Kho công thức', en: 'Formula Vault' }, vocab: { vi: 'Từ vựng STEM', en: 'STEM Vocabulary' },
    h1: { vi: 'Toán song ngữ', en: 'Bilingual Math' },
    lead: { vi: 'Làm Toán 10 bằng tiếng Anh hoặc song ngữ. Trang chỉ ra đề từ những chủ đề bạn đánh dấu "Đã học" — không dùng kiến thức chưa học để làm đề khó hơn. Câu hỏi là bản gốc, đáp án được tính từ chính số liệu của đề và kiểm chứng bằng máy.', en: 'Do Grade 10 maths in English or bilingually. Questions come only from topics you mark as "Learned" — never from untaught material just to make them harder. All questions are original; answers are computed from each question’s own numbers and machine-checked.' },
    t_syl: { vi: 'Chương trình', en: 'Syllabus' }, t_practice: { vi: 'Luyện tập', en: 'Practice' }, t_test: { vi: 'Kiểm tra', en: 'Timed test' }, t_review: { vi: 'Sổ lỗi', en: 'Mistakes' },
    learned: { vi: 'Đã học', en: 'Learned' }, current: { vi: 'Đang học', en: 'Currently learning' }, notyet: { vi: 'Chưa học', en: 'Not yet taught' }, advanced: { vi: 'Nâng cao (lớp trên)', en: 'Advanced (later grades)' },
    sylNote: { vi: 'Đặt trạng thái theo tiến độ lớp bạn. Chỉ chủ đề "Đã học" được dùng để ra đề. "Đang học" chỉ xuất hiện nếu bạn bật ô bên dưới. "Chưa học" và "Nâng cao" không bao giờ được dùng.', en: 'Set each status to match your class. Only "Learned" topics are used for questions. "Currently learning" appears only if you tick the box below. "Not yet taught" and "Advanced" are never used.' },
    incCur: { vi: 'Cho phép câu hỏi từ chủ đề "Đang học" (luyện tập thêm)', en: 'Allow questions from "Currently learning" topics (extra practice)' },
    nTpl: { vi: 'dạng câu', en: 'question types' }, noTpl: { vi: 'chưa có dạng câu', en: 'no question types yet' }, gradeL: { vi: 'Lớp', en: 'Grade' },
    noneAllowed: { vi: 'Chưa có chủ đề nào được đánh dấu "Đã học" có dạng câu hỏi. Hãy mở tab Chương trình.', en: 'No "Learned" topic has question types yet. Open the Syllabus tab.' },
    topic: { vi: 'Chủ đề', en: 'Topic' }, all: { vi: 'Tất cả chủ đề đã học', en: 'All learned topics' }, check: { vi: 'Kiểm tra', en: 'Check' }, next: { vi: 'Câu khác', en: 'Next question' },
    correct: { vi: 'Chính xác!', en: 'Correct!' }, wrong: { vi: 'Chưa đúng.', en: 'Not quite.' }, key: { vi: 'Đáp án', en: 'Answer' }, expl: { vi: 'Lời giải', en: 'Explanation' },
    tTrue: { vi: 'Đúng', en: 'True' }, tFalse: { vi: 'Sai', en: 'False' }, orig: { vi: 'Đề tiếng Anh', en: 'English version' },
    saHint: { vi: 'Nhập số; dùng dấu chấm hoặc phẩy thập phân đều được (vd 12.5 hoặc 12,5). Phân số: 7/2.', en: 'Enter a number; a decimal point or comma both work (e.g. 12.5 or 12,5). Fractions: 7/2.' },
    frHint: { vi: 'Viết lời giải ra giấy, nhập kết quả cuối cùng rồi so với lời giải mẫu và tự chấm theo thang điểm.', en: 'Write your working on paper, enter the final answer, then compare with the model solution and mark yourself with the rubric.' },
    model: { vi: 'Lời giải mẫu', en: 'Model solution' }, rubric: { vi: 'Tự chấm theo thang điểm', en: 'Self-mark with the rubric' },
    sim: { vi: 'Mở mô phỏng liên quan', en: 'Open the related simulation' }, terms: { vi: 'Thuật ngữ trong câu', en: 'Key terms' }, saveT: { vi: 'lưu vào sổ từ', en: 'save to notebook' }, saved: { vi: 'đã lưu', en: 'saved' },
    nQ: { vi: 'Số câu', en: 'Questions' }, mins: { vi: 'Thời gian (phút)', en: 'Time (minutes)' }, start: { vi: 'Bắt đầu', en: 'Start' }, submit: { vi: 'Nộp bài', en: 'Submit' }, prev: { vi: 'Câu trước', en: 'Previous' }, nextQ: { vi: 'Câu sau', en: 'Next' },
    confirmSub: { vi: 'Nộp bài? Còn {n} câu chưa trả lời.', en: 'Submit? {n} question(s) unanswered.' }, timeup: { vi: 'Hết giờ — bài đã được nộp.', en: 'Time is up — the test was submitted.' },
    score: { vi: 'Điểm', en: 'Score' }, yours: { vi: 'Bạn trả lời', en: 'Your answer' }, blank: { vi: '(bỏ trống)', en: '(blank)' }, again: { vi: 'Làm bài mới', en: 'New test' },
    tfRule: { vi: 'Câu đúng/sai chấm như đề thi tốt nghiệp: đúng 1 ý 0,1 · 2 ý 0,25 · 3 ý 0,5 · 4 ý 1 điểm. Câu khác: 1 điểm.', en: 'True/false items are marked like the Vietnamese national exam: 1 correct 0.1 · 2 → 0.25 · 3 → 0.5 · 4 → 1 point. Other items: 1 point.' },
    hist: { vi: 'Lịch sử', en: 'History' }, emptyLog: { vi: 'Sổ lỗi trống. Câu làm sai sẽ xuất hiện ở đây để bạn làm lại.', en: 'No mistakes yet. Questions you miss appear here to retry.' }, retry: { vi: 'Làm lại', en: 'Retry' }, removed: { vi: 'Đã làm đúng — xoá khỏi sổ lỗi.', en: 'Solved — removed from the log.' },
    leave: { vi: 'Bài kiểm tra đang diễn ra. Rời trang sẽ mất bài làm.', en: 'A test is in progress. Leaving will lose your answers.' },
    foot: { vi: 'Câu hỏi do EduStudio soạn theo mẫu, không sao chép đề có bản quyền. Tiến độ chỉ lưu trên trình duyệt này.', en: 'Questions are EduStudio originals built from templates; no copyrighted questions are used. Progress is stored only in this browser.' },
    typ_mc: { vi: 'Trắc nghiệm', en: 'Multiple choice' }, typ_tf: { vi: 'Đúng / Sai', en: 'True / False' }, typ_sa: { vi: 'Trả lời ngắn', en: 'Short answer' }, typ_fr: { vi: 'Tự luận', en: 'Free response' }
  };
  function T(k, h) { return L(TX[k], h); }
  function tex(el) { if (window.renderMathInElement) renderMathInElement(el, { delimiters: [{ left: '\\(', right: '\\)', display: false }, { left: '\\[', right: '\\]', display: true }], throwOnError: false }); }
  function load() { try { var s = JSON.parse(localStorage.getItem(KEY)); if (s && s.syl) return s; } catch (e) { } return { syl: {}, incCur: false, wrong: [], hist: [], st: {} }; }
  function save(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { } }
  function seed() { var a = new Uint32Array(1); window.crypto.getRandomValues(a); return a[0] || 1; }
  function topicName(id) { var s = B.SYLLABUS.filter(function (x) { return x.id === id; })[0]; return s ? s.n : { vi: id, en: id }; }
  function pool() { var s = load(); return B.allowed(s.syl, s.incCur); }

  var tab = 'syl', P = null, TEST = null, timer = 0, filt = 'all';

  // ---------- hiển thị câu ----------
  function twoLang(o, cls) {
    var m = EduLang.mode, en = o.en, vi = o.vi;
    if (m === 'en') return '<div class="' + cls + '">' + annotate(en) + '</div>';
    if (m === 'bi') return '<div class="' + cls + '">' + annotate(en) + '</div><div class="' + cls + ' bi-vi">' + vi + '</div>';
    return '<div class="' + cls + '">' + vi + '</div><details class="sat-orig"><summary>' + T('orig') + '</summary><div class="' + cls + '">' + annotate(en) + '</div></details>';
  }
  function annotate(html) { // chỉ chú thích phần chữ, không động vào công thức \( … \)
    if (!window.VocabTerms) return html;
    return html.split(/(\\\([\s\S]*?\\\)|<[^>]+>)/).map(function (part, i) { return i % 2 ? part : VocabTerms.annotate(part); }).join('');
  }
  function termsBox(q) {
    if (!window.VocabTerms) return '';
    var found = VocabTerms.findIn(q.stem.en + ' ' + q.explain.en); if (!found.length) return '';
    var nb = vocabNB();
    return '<p class="bm-terms">' + T('terms') + ': ' + found.slice(0, 8).map(function (t) { return '<a href="tu-vung.html#' + t.id + '">' + esc(t.en) + '</a> (' + esc(t.vi) + ') ' + (nb[t.id] ? '<small>✓ ' + T('saved') + '</small>' : '<button type="button" class="sat-mini" data-save="' + t.id + '">+ ' + T('saveT') + '</button>'); }).join(' · ') + '</p>';
  }
  function vocabNB() { try { return (JSON.parse(localStorage.getItem(VKEY)) || {}).nb || {}; } catch (e) { return {}; } }
  function vocabSave(id) { var s; try { s = JSON.parse(localStorage.getItem(VKEY)) || {}; } catch (e) { s = {}; } s.nb = s.nb || {}; s.nb[id] = Date.now(); s.box = s.box || {}; if (!s.box[id]) s.box[id] = { b: 1, due: Date.now() }; try { localStorage.setItem(VKEY, JSON.stringify(s)); } catch (e) { } }
  function answerHTML(q, a, locked) {
    if (q.type === 'mc') return '<div class="sat-choices" role="radiogroup">' + q.choices.map(function (c, i) { return '<button type="button" class="sat-ch" role="radio" data-ch="' + i + '" aria-checked="' + (a === i) + '"' + (locked ? ' disabled' : '') + '><b>' + 'ABCD'[i] + '</b><span>' + L(c) + '</span></button>'; }).join('') + '</div>';
    if (q.type === 'tf') { a = a || []; return '<table class="bm-tf">' + q.statements.map(function (s, i) { return '<tr><td><b>' + 'abcd'[i] + ')</b> ' + (EduLang.mode === 'vi' ? s.vi : EduLang.mode === 'bi' ? s.en + '<span class="bi-vi">' + s.vi + '</span>' : s.en) + '</td><td><button type="button" class="sat-mini" data-tf="' + i + ':1" aria-pressed="' + (a[i] === true) + '"' + (locked ? ' disabled' : '') + '>' + T('tTrue') + '</button><button type="button" class="sat-mini" data-tf="' + i + ':0" aria-pressed="' + (a[i] === false) + '"' + (locked ? ' disabled' : '') + '>' + T('tFalse') + '</button></td></tr>'; }).join('') + '</table>'; }
    return '<div class="sat-spr"><input class="sk-ans" id="bmAns" inputmode="decimal" maxlength="12" autocomplete="off" aria-label="' + T('key') + '" value="' + (a == null ? '' : esc(String(a))) + '"' + (locked ? ' disabled' : '') + '> ' + (q.unit ? L(q.unit) : '') + '<p class="sat-note">' + T(q.type === 'fr' ? 'frHint' : 'saHint') + '</p></div>';
  }
  function grade(q, a) { // trả về điểm 0..1
    if (a == null || a === '') return 0;
    if (q.type === 'mc') return a === q.answer ? 1 : 0;
    if (q.type === 'tf') { var k = 0; q.statements.forEach(function (s, i) { if (a[i] === s.v) k++; }); return [0, 0.1, 0.25, 0.5, 1][k]; }
    return B.checkNum(q, a) ? 1 : 0;
  }
  function keyHTML(q) {
    if (q.type === 'mc') return 'ABCD'[q.answer] + '. ' + L(q.choices[q.answer]);
    if (q.type === 'tf') return q.statements.map(function (s, i) { return 'abcd'[i] + ') ' + (s.v ? T('tTrue') : T('tFalse')); }).join(' · ');
    var v = Math.round(q.ans * 1e4) / 1e4; return (EduLang.mode === 'vi' ? B.fmtV(v) : B.fmtE(v)) + (q.unit ? ' ' + L(q.unit) : '');
  }
  function yoursHTML(q, a) {
    if (a == null || a === '' || (q.type === 'tf' && !a.some(function (x) { return x != null; }))) return T('blank');
    if (q.type === 'mc') return 'ABCD'[a]; if (q.type === 'tf') return a.map(function (x, i) { return 'abcd'[i] + ') ' + (x == null ? '—' : x ? T('tTrue') : T('tFalse')); }).join(' · ');
    return esc(String(a));
  }
  function explHTML(q) {
    var h = '<div class="sat-expl"><h4>' + T('expl') + '</h4>' + twoLang(q.explain, 'sat-x-e');
    if (q.type === 'fr') {
      var mod = q.model, m = EduLang.mode;
      h += '<div class="bm-model"><h4>' + T('model') + '</h4><ol>' + mod.en.map(function (s, i) { return '<li>' + (m === 'vi' ? mod.vi[i] : m === 'bi' ? s + '<span class="bi-vi">' + mod.vi[i] + '</span>' : s) + '</li>'; }).join('') + '</ol></div>';
      h += '<div class="bm-rub"><h4>' + T('rubric') + '</h4>' + q.rubric.en.map(function (s, i) { return '<label><input type="checkbox"> ' + (m === 'vi' ? q.rubric.vi[i] : m === 'bi' ? esc(s) + ' <span class="bi-vi">' + esc(q.rubric.vi[i]) + '</span>' : esc(s)) + '</label>'; }).join('') + '</div>';
    }
    if (q.sim) h += '<p><a class="sat-btn" href="mo-phong.html#sim=' + q.sim + '">▶ ' + T('sim') + '</a></p>';
    return h + termsBox(q) + '</div>';
  }
  function qHead(q, extra) { return '<div class="sat-qhead"><span class="sat-meta">' + L(topicName(q.topic)) + ' · ' + L(q.skill) + ' · ' + T('typ_' + q.type) + '</span>' + (extra || '') + '</div>'; }
  function record(q, sc) {
    var s = load(), k = s.st[q.tid] || { n: 0, c: 0 }; k.n++; k.c += sc; s.st[q.tid] = k;
    var at = -1; s.wrong.forEach(function (w, i) { if (w.tid === q.tid && w.seed === q.seed) at = i; });
    if (sc < 1 && at < 0) s.wrong.unshift({ tid: q.tid, seed: q.seed, ts: Date.now() });
    if (sc === 1 && at >= 0) s.wrong.splice(at, 1);
    s.wrong = s.wrong.slice(0, 150); save(s);
  }

  // ---------- khung ----------
  function shell() {
    document.querySelectorAll('[data-i]').forEach(function (el) { if (TX[el.dataset.i]) el.innerHTML = T(el.dataset.i, true); });
    document.querySelectorAll('.u-lang button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.l === EduLang.mode); });
    $('bmTabs').innerHTML = ['syl', 'practice', 'test', 'review'].map(function (t) { return '<button role="tab" data-tab="' + t + '" aria-selected="' + (tab === t) + '">' + T('t_' + t) + (t === 'review' ? ' <em>' + load().wrong.length + '</em>' : '') + '</button>'; }).join('');
    render();
  }
  function render() { if (tab === 'syl') return renderSyl(); if (tab === 'practice') return renderPractice(); if (tab === 'test') return renderTest(); renderReview(); }
  function paint(h) { var el = $('bmPanel'); el.innerHTML = h; tex(el); }

  function renderSyl() {
    var s = load(), cnt = {}; B.templates.forEach(function (t) { cnt[t.topic] = (cnt[t.topic] || 0) + 1; });
    var h = '<div class="sat-card"><p class="sat-note">' + T('sylNote') + '</p><div class="bm-syl">';
    B.SYLLABUS.forEach(function (t) {
      var st = B.status(s.syl, t.id);
      h += '<div class="bm-row" data-s="' + st + '"><div><b>' + L(t.n, true) + '</b><small>' + T('gradeL') + ' ' + t.grade + ' · ' + (cnt[t.id] ? cnt[t.id] + ' ' + T('nTpl') : T('noTpl')) + '</small></div><select data-syl="' + t.id + '" aria-label="' + esc(L(t.n)) + '">' + ['learned', 'current', 'notyet', 'advanced'].map(function (k) { return '<option value="' + k + '"' + (k === st ? ' selected' : '') + '>' + T(k) + '</option>'; }).join('') + '</select></div>';
    });
    h += '</div><div class="bm-tools"><label><input type="checkbox" id="bmIncCur"' + (s.incCur ? ' checked' : '') + '> ' + T('incCur') + '</label></div><p class="sat-meta">' + pool().length + ' / ' + B.templates.length + ' ' + T('nTpl') + '</p></div>';
    paint(h);
  }

  function newPractice(q) {
    var list = pool().filter(function (t) { return filt === 'all' || t.topic === filt; });
    if (!q && !list.length) { P = null; return; }
    P = { q: q || B.make(list[Math.floor(Math.random() * list.length)].id, seed()), a: null, done: false, t0: Date.now() };
  }
  function renderPractice() {
    var pl = pool(); if (!pl.length) return paint('<div class="sat-card"><p>' + T('noneAllowed') + '</p></div>');
    var topics = {}; pl.forEach(function (t) { topics[t.topic] = 1; });
    if (filt !== 'all' && !topics[filt]) filt = 'all';
    if (!P || (P.q && !pl.some(function (t) { return t.id === P.q.tid; }))) newPractice();
    var q = P.q, h = '<div class="bm-tools"><label>' + T('topic') + ' <select id="bmFilt" class="sat-mini"><option value="all">' + T('all') + '</option>' + Object.keys(topics).map(function (k) { return '<option value="' + k + '"' + (filt === k ? ' selected' : '') + '>' + esc(L(topicName(k))) + '</option>'; }).join('') + '</select></label></div>';
    h += '<div class="sat-card">' + qHead(q) + twoLang(q.stem, 'sat-stem') + answerHTML(q, P.a, P.done);
    if (!P.done) h += '<p><button class="sat-btn" id="bmCheck">' + T('check') + '</button></p>';
    else { var sc = grade(q, P.a); h += '<p class="' + (sc === 1 ? 'bm-ok' : 'bm-no') + '"><b>' + (sc === 1 ? T('correct') : T('wrong')) + '</b> ' + (q.type === 'tf' ? '(' + B.fmtE(sc) + ') ' : '') + T('key') + ': ' + keyHTML(q) + '</p>' + explHTML(q) + '<p><button class="sat-btn" id="bmNext">' + T('next') + ' →</button></p>'; }
    paint(h + '</div>');
  }

  // ---------- kiểm tra có giờ ----------
  function startTest(n, mins) {
    var pl = pool(); if (!pl.length) return;
    var qs = [], bag = []; for (var i = 0; i < n; i++) { if (!bag.length) bag = pl.slice().sort(function () { return Math.random() - 0.5; }); qs.push(B.make(bag.pop().id, seed())); }
    TEST = { qs: qs, a: qs.map(function (q) { return q.type === 'tf' ? [null, null, null, null] : null; }), i: 0, end: Date.now() + mins * 60000, done: false };
    clearInterval(timer); timer = setInterval(tick, 1000); window.addEventListener('beforeunload', guard);
  }
  function guard(e) { if (TEST && !TEST.done) { e.preventDefault(); e.returnValue = T('leave'); return e.returnValue; } }
  function tick() { if (!TEST || TEST.done) return clearInterval(timer); var left = Math.max(0, TEST.end - Date.now()), el = $('bmTimer'); if (el) el.textContent = Math.floor(left / 60000) + ':' + String(Math.floor(left / 1000) % 60).padStart(2, '0'); if (!left) { finish(); alert(T('timeup')); } }
  function answered(q, a) { return q.type === 'tf' ? a.some(function (x) { return x != null; }) : a != null && a !== ''; }
  function finish() {
    if (!TEST || TEST.done) return; TEST.done = true; clearInterval(timer);
    var tot = 0; TEST.qs.forEach(function (q, i) { var sc = grade(q, TEST.a[i]); tot += sc; record(q, sc); });
    TEST.score = Math.round(tot * 100) / 100; var s = load(); s.hist.unshift({ ts: Date.now(), sc: TEST.score, n: TEST.qs.length }); s.hist = s.hist.slice(0, 30); save(s); shell();
  }
  function renderTest() {
    var pl = pool(); if (!pl.length) return paint('<div class="sat-card"><p>' + T('noneAllowed') + '</p></div>');
    if (!TEST) {
      var s = load();
      return paint('<div class="sat-card"><p class="sat-note">' + T('tfRule') + '</p><div class="bm-tools"><label>' + T('nQ') + ' <select id="bmN" class="sat-mini"><option>5</option><option selected>10</option><option>15</option><option>20</option></select></label><label>' + T('mins') + ' <select id="bmM" class="sat-mini"><option>10</option><option selected>20</option><option>30</option><option>45</option></select></label><button class="sat-btn" id="bmStart">' + T('start') + '</button></div>' +
        (s.hist.length ? '<h3>' + T('hist') + '</h3><ul class="sat-note">' + s.hist.slice(0, 8).map(function (x) { return '<li>' + new Date(x.ts).toLocaleString(EduLang.mode === 'vi' ? 'vi-VN' : 'en-GB') + ' — ' + (EduLang.mode === 'vi' ? B.fmtV(x.sc) : B.fmtE(x.sc)) + ' / ' + x.n + '</li>'; }).join('') + '</ul>' : '') + '</div>');
    }
    var t = TEST, q = t.qs[t.i];
    if (t.done) {
      var h = '<div class="sat-card"><h2>' + T('score') + ': ' + (EduLang.mode === 'vi' ? B.fmtV(t.score) : B.fmtE(t.score)) + ' / ' + t.qs.length + '</h2><button class="sat-btn" id="bmAgain">' + T('again') + '</button></div>';
      t.qs.forEach(function (q, i) { var sc = grade(q, t.a[i]); h += '<div class="sat-card" style="--c:' + (sc === 1 ? '#22c55e' : sc > 0 ? 'var(--u-orange)' : '#f43f5e') + '">' + qHead(q, '<b>#' + (i + 1) + ' · ' + B.fmtE(sc) + '</b>') + twoLang(q.stem, 'sat-stem') + (q.type === 'mc' ? answerHTML(q, t.a[i], true) : '') + '<p>' + T('yours') + ': ' + yoursHTML(q, t.a[i]) + '<br>' + T('key') + ': ' + keyHTML(q) + '</p>' + explHTML(q) + '</div>'; });
      return paint(h);
    }
    var left = Math.max(0, t.end - Date.now());
    var h2 = '<div class="sat-card"><div class="sat-qhead"><b>' + (t.i + 1) + ' / ' + t.qs.length + '</b><b id="bmTimer" aria-live="off">' + Math.floor(left / 60000) + ':' + String(Math.floor(left / 1000) % 60).padStart(2, '0') + '</b></div>';
    h2 += '<div class="bm-grid">' + t.qs.map(function (qq, i) { return '<button class="sat-mini" data-go="' + i + '" data-a="' + (answered(qq, t.a[i]) ? 1 : 0) + '" aria-current="' + (i === t.i) + '">' + (i + 1) + '</button>'; }).join('') + '</div>';
    h2 += qHead(q) + twoLang(q.stem, 'sat-stem') + answerHTML(q, t.a[t.i], false);
    h2 += '<div class="bm-tools"><button class="sat-btn" data-go="' + (t.i - 1) + '"' + (t.i ? '' : ' disabled') + '>← ' + T('prev') + '</button><button class="sat-btn" data-go="' + (t.i + 1) + '"' + (t.i < t.qs.length - 1 ? '' : ' disabled') + '>' + T('nextQ') + ' →</button><button class="sat-btn" id="bmSubmit">' + T('submit') + '</button></div></div>';
    paint(h2);
  }

  function renderReview() {
    var s = load(); if (!s.wrong.length) return paint('<div class="sat-card"><p>' + T('emptyLog') + '</p></div>');
    paint('<div class="sat-card"><ul class="sat-rlist">' + s.wrong.map(function (w, i) { var q; try { q = B.make(w.tid, w.seed); } catch (e) { return ''; } return '<li class="sat-rrow">' + L(topicName(q.topic)) + ' · ' + L(q.skill) + ' <button class="sat-mini" data-retry="' + i + '">' + T('retry') + '</button></li>'; }).join('') + '</ul></div>');
  }

  // ---------- sự kiện ----------
  function saveSA() { var i = $('bmAns'); if (!i) return; var v = i.value.trim(); if (tab === 'test' && TEST && !TEST.done) TEST.a[TEST.i] = v === '' ? null : v; else if (P && !P.done) P.a = v === '' ? null : v; }
  document.addEventListener('input', function (e) { if (e.target.id === 'bmAns') saveSA(); });
  document.addEventListener('change', function (e) {
    var t = e.target;
    if (t.dataset.syl) { var s = load(); s.syl[t.dataset.syl] = t.value; save(s); P = null; renderSyl(); }
    if (t.id === 'bmIncCur') { var s2 = load(); s2.incCur = t.checked; save(s2); P = null; renderSyl(); }
    if (t.id === 'bmFilt') { filt = t.value; P = null; renderPractice(); }
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.id === 'bmAns' && tab === 'practice' && P && !P.done) { saveSA(); $('bmCheck').click(); } });
  document.addEventListener('click', function (e) {
    var b = e.target.closest('button,a'); if (!b) return;
    if (b.matches('.u-lang button')) { EduLang.set(b.dataset.l); return; }
    if (b.dataset.tab) { tab = b.dataset.tab; shell(); return; }
    if (b.dataset.save) { vocabSave(b.dataset.save); b.outerHTML = '<small>✓ ' + T('saved') + '</small>'; return; }
    var cur = tab === 'test' && TEST && !TEST.done ? { get: function () { return TEST.a[TEST.i]; }, set: function (v) { TEST.a[TEST.i] = v; }, q: TEST.qs[TEST.i] } : P && !P.done ? { get: function () { return P.a; }, set: function (v) { P.a = v; }, q: P.q } : null;
    if (b.dataset.ch != null && cur) { cur.set(+b.dataset.ch); b.parentNode.querySelectorAll('.sat-ch').forEach(function (x) { x.setAttribute('aria-checked', x === b); }); markGrid(); return; }
    if (b.dataset.tf && cur) { var p = b.dataset.tf.split(':'), arr = (cur.get() || [null, null, null, null]).slice(); arr[+p[0]] = p[1] === '1'; cur.set(arr); b.parentNode.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); markGrid(); return; }
    if (b.id === 'bmCheck') { saveSA(); if (P.a == null || (P.q.type === 'tf' && !P.a.some(function (x) { return x != null; }))) { var i = $('bmAns'); if (i) i.focus(); return; } P.done = true; record(P.q, grade(P.q, P.a)); shell(); return; }
    if (b.id === 'bmNext') { newPractice(); renderPractice(); return; }
    if (b.id === 'bmStart') { startTest(+$('bmN').value, +$('bmM').value); renderTest(); return; }
    if (b.dataset.go != null && TEST && !TEST.done) { saveSA(); TEST.i = Math.max(0, Math.min(TEST.qs.length - 1, +b.dataset.go)); renderTest(); return; }
    if (b.id === 'bmSubmit') { saveSA(); var un = TEST.qs.filter(function (q, i) { return !answered(q, TEST.a[i]); }).length; if (confirm(T('confirmSub').replace('{n}', un))) finish(); return; }
    if (b.id === 'bmAgain') { TEST = null; window.removeEventListener('beforeunload', guard); renderTest(); return; }
    if (b.dataset.retry != null) { var w = load().wrong[+b.dataset.retry]; if (w) { tab = 'practice'; newPractice(B.make(w.tid, w.seed)); shell(); } return; }
  });
  function markGrid() { if (!(tab === 'test' && TEST)) return; var g = document.querySelector('.bm-grid [aria-current="true"]'); if (g) g.dataset.a = answered(TEST.qs[TEST.i], TEST.a[TEST.i]) ? 1 : 0; }
  EduLang.onChange(shell);
  if (/^#(syl|practice|test|review)$/.test(location.hash)) tab = location.hash.slice(1);
  shell();
  window.addEventListener('load', function () { tex($('bmPanel')); });
})();
