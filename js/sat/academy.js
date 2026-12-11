/* SAT Math Academy — luyện kỹ năng, thi thử 2 module thích ứng, phân tích, sổ lỗi.
   Dữ liệu chỉ lưu trên trình duyệt (localStorage edu_sat_v1). */
(function () {
  'use strict';
  var Bk = window.SATBank, L = EduLang.L, $ = function (id) { return document.getElementById(id); };
  var KEY = 'edu_sat_v1', DOM = Bk.DOMAINS, DKEYS = ['alg', 'adv', 'psda', 'geo'];
  var COL = { alg: 'var(--u-orange)', adv: 'var(--u-cyan)', psda: 'var(--u-chemistry)', geo: 'var(--u-biology)' };
  var TX = {
    home: { vi: 'Trang chủ', en: 'Home' }, sims: { vi: 'Mô phỏng', en: 'Simulations' }, vault: { vi: 'Kho công thức', en: 'Formula Vault' },
    lead: { vi: 'Luyện SAT Math theo đúng cấu trúc Digital SAT: 2 module × 22 câu × 35 phút, module 2 thích ứng theo kết quả module 1. Câu hỏi là bản gốc do EduStudio soạn theo mẫu, đáp án được máy kiểm chứng.', en: 'Practise SAT Math in the Digital SAT structure: 2 modules × 22 questions × 35 minutes, with module 2 adapting to your module 1 result. Questions are EduStudio originals built from verified templates.' },
    t_practice: { vi: 'Luyện kỹ năng', en: 'Skill practice' }, t_test: { vi: 'Thi thử 2 module', en: 'Practice test' }, t_stats: { vi: 'Phân tích', en: 'Analytics' }, t_review: { vi: 'Sổ lỗi', en: 'Mistake log' },
    ref: { vi: 'Bảng công thức', en: 'Reference sheet' }, diff: { vi: 'Độ khó', en: 'Difficulty' }, auto: { vi: 'Tự điều chỉnh', en: 'Adaptive' }, d1: { vi: 'Dễ', en: 'Easy' }, d2: { vi: 'Trung bình', en: 'Medium' }, d3: { vi: 'Khó', en: 'Hard' },
    weak: { vi: 'Luyện điểm yếu', en: 'Train weak skills' }, mixed: { vi: 'Trộn tất cả', en: 'Mixed practice' }, check: { vi: 'Kiểm tra', en: 'Check' }, next: { vi: 'Câu tiếp', en: 'Next' },
    correct: { vi: 'Chính xác!', en: 'Correct!' }, wrong: { vi: 'Chưa đúng. Đáp án:', en: 'Not quite. Answer:' }, expl: { vi: 'Lời giải', en: 'Explanation' },
    spr_hint: { vi: 'Nhập số nguyên, phân số (vd 7/2) hoặc số thập phân (vd 3.5). Âm: thêm dấu −.', en: 'Enter an integer, a fraction (e.g. 7/2) or a decimal (e.g. 3.5). Use − for negatives.' }, preview: { vi: 'Xem trước:', en: 'Answer preview:' },
    orig: { vi: 'Đề gốc tiếng Anh', en: 'English original' }, attempts: { vi: 'lượt', en: 'tries' }, acc: { vi: 'chính xác', en: 'accuracy' }, nodata: { vi: 'Chưa có dữ liệu — hãy luyện vài câu.', en: 'No data yet — practise a few questions.' },
    start: { vi: 'Bắt đầu Module 1', en: 'Start Module 1' }, module: { vi: 'Module', en: 'Module' }, of: { vi: '/', en: 'of' }, mark: { vi: 'Đánh dấu xem lại', en: 'Mark for review' }, back: { vi: 'Quay lại', en: 'Back' },
    hide: { vi: 'Ẩn', en: 'Hide' }, show: { vi: 'Hiện', en: 'Show' }, reviewPage: { vi: 'Trang xem lại', en: 'Review page' }, submitM: { vi: 'Nộp module', en: 'Submit module' }, unanswered: { vi: 'chưa làm', en: 'unanswered' }, marked: { vi: 'đánh dấu', en: 'marked' },
    toM2: { vi: 'Bắt đầu Module 2', en: 'Start Module 2' }, routeHard: { vi: 'Module 2 nhánh KHÓ', en: 'Harder module 2' }, routeEasy: { vi: 'Module 2 nhánh CƠ BẢN', en: 'Easier module 2' },
    result: { vi: 'Kết quả bài thi thử', en: 'Practice test result' }, total: { vi: 'Tổng câu đúng', en: 'Total correct' }, again: { vi: 'Làm bài mới', en: 'New test' }, yours: { vi: 'Bạn chọn', en: 'Your answer' }, key: { vi: 'Đáp án', en: 'Key' }, blank: { vi: '(bỏ trống)', en: '(blank)' },
    noscale: { vi: 'Không quy đổi sang thang 200–800: College Board không công bố bảng quy đổi cho đề tự soạn, nên mọi con số quy đổi đều là đoán. Hãy dùng số câu đúng theo domain để biết cần luyện gì.', en: 'No 200–800 conversion: the College Board publishes no conversion for self-made tests, so any scaled score would be a guess. Use per-domain results to decide what to practise.' },
    hist: { vi: 'Lịch sử thi thử', en: 'Practice test history' }, redo: { vi: 'Làm lại', en: 'Retry' }, emptyLog: { vi: 'Sổ lỗi trống. Câu làm sai ở chế độ luyện và thi thử sẽ xuất hiện ở đây.', en: 'The log is empty. Questions you miss in practice or tests appear here.' }, removed: { vi: 'Đã làm đúng — xoá khỏi sổ lỗi.', en: 'Solved — removed from the log.' },
    leave: { vi: 'Bài thi đang diễn ra. Rời trang sẽ mất tiến độ.', en: 'A test is in progress. Leaving will lose progress.' }, timeup: { vi: 'Hết giờ — module đã được nộp.', en: 'Time is up — the module was submitted.' },
    foot: { vi: 'SAT® là thương hiệu của College Board; EduStudio không liên kết với College Board. Mọi câu hỏi là bản gốc. Bài thi thật có máy tính Desmos tích hợp — ở đây bạn dùng máy tính cầm tay của mình.', en: 'SAT® is a trademark of the College Board, which is not affiliated with EduStudio. All questions are original. The real test has a built-in Desmos calculator — here, use your own calculator.' },
    rule1: { vi: 'Module 1: 22 câu, 35 phút, độ khó trộn.', en: 'Module 1: 22 questions, 35 minutes, mixed difficulty.' }, rule2: { vi: 'Đúng từ 13/22 câu trở lên → Module 2 nhánh khó; dưới 13 → nhánh cơ bản (ngưỡng do EduStudio đặt, không phải ngưỡng chính thức).', en: '13/22 or more correct → harder module 2; fewer → easier module 2 (EduStudio’s threshold, not an official one).' },
    rule3: { vi: 'Trong một module bạn được quay lại, đánh dấu và đổi đáp án. Đã nộp module thì không quay lại được. Hết giờ, module tự nộp.', en: 'Within a module you can go back, mark and change answers. A submitted module is closed. When time runs out, it submits itself.' },
    rule4: { vi: '≈75% câu trắc nghiệm 4 lựa chọn, ≈25% câu tự điền đáp án.', en: '≈75% four-option multiple choice, ≈25% student-produced response.' }
  };
  function T(k, h) { return L(TX[k], h); }
  function tex(el) { if (window.renderMathInElement) renderMathInElement(el, { delimiters: [{ left: '\\(', right: '\\)', display: false }, { left: '\\[', right: '\\]', display: true }], throwOnError: false }); }
  function load() { try { var s = JSON.parse(localStorage.getItem(KEY)); if (s && s.sk) return s; } catch (e) { } return { sk: {}, hist: [], wrong: [] }; }
  function save(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { } }
  function seed() { var a = new Uint32Array(1); (window.crypto || window.msCrypto).getRandomValues(a); return a[0] || 1; }
  function record(q, ok, ms) {
    var s = load(), k = s.sk[q.tid] || { n: 0, c: 0, ms: 0 };
    k.n++; if (ok) k.c++; k.ms += Math.min(ms || 0, 600000); s.sk[q.tid] = k;
    var at = -1; s.wrong.forEach(function (w, i) { if (w.tid === q.tid && w.seed === q.seed) at = i; });
    if (!ok && at < 0) s.wrong.unshift({ tid: q.tid, seed: q.seed, d: q.d, ts: Date.now() });
    if (ok && at >= 0) s.wrong.splice(at, 1);
    s.wrong = s.wrong.slice(0, 200); save(s);
  }
  var tab = 'practice', P = null, TEST = null, timerId = 0;

  /* ---------- hiển thị một câu hỏi ---------- */
  function stemHTML(q) {
    var m = EduLang.mode;
    if (m === 'en') return '<div class="sat-stem">' + q.stem.en + '</div>';
    if (m === 'bi') return '<div class="sat-stem">' + q.stem.en + '</div><div class="sat-stem bi-vi">' + q.stem.vi + '</div>';
    return '<div class="sat-stem">' + q.stem.vi + '</div><details class="sat-orig"><summary>' + T('orig') + '</summary><div class="sat-stem">' + q.stem.en + '</div></details>';
  }
  function choiceLabel(q, i) { return q.choicesVi && EduLang.mode !== 'en' ? (EduLang.mode === 'bi' ? q.choices[i] + ' <span class="bi-vi">' + q.choicesVi[i] + '</span>' : q.choicesVi[i]) : q.choices[i]; }
  function answerHTML(q, sel, locked) {
    if (q.type === 'mc') return '<div class="sat-choices" role="radiogroup">' + q.choices.map(function (c, i) { return '<button type="button" class="sat-ch" role="radio" data-i="' + i + '" aria-checked="' + (sel === i) + '"' + (locked ? ' disabled' : '') + '><b>' + 'ABCD'[i] + '</b><span>' + choiceLabel(q, i) + '</span></button>'; }).join('') + '</div>';
    return '<div class="sat-spr"><input class="sk-ans" id="satSpr" inputmode="text" maxlength="6" autocomplete="off" value="' + (sel == null ? '' : String(sel).replace(/"/g, '')) + '"' + (locked ? ' disabled' : '') + '><p class="sat-note">' + T('spr_hint') + '</p><p class="sat-prev">' + T('preview') + ' <span id="satPrev"></span></p></div>';
  }
  function previewSpr() { var i = $('satSpr'), o = $('satPrev'); if (!i || !o) return; var v = i.value.trim(); o.innerHTML = /^-?\d+\/\d+$/.test(v) ? '\\(' + (v[0] === '-' ? '-' : '') + '\\frac{' + v.replace('-', '').split('/')[0] + '}{' + v.split('/')[1] + '}\\)' : v.replace(/[<>&"]/g, ''); tex(o); }
  function keyText(q) { return q.type === 'mc' ? 'ABCD'[q.answer] : q.spr.show; }
  function isRight(q, a) { return q.type === 'mc' ? a === q.answer : Bk.checkSpr(q, a); }

  /* ---------- khung trang ---------- */
  function shell() {
    document.querySelectorAll('[data-i]').forEach(function (el) { if (TX[el.dataset.i]) el.innerHTML = T(el.dataset.i, true); });
    document.querySelectorAll('.u-lang button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.l === EduLang.mode); });
    $('satDomains').innerHTML = DKEYS.map(function (k) { return '<div style="--c:' + COL[k] + '"><b>' + DOM[k].share + '</b>' + L(DOM[k]) + '<small>' + DOM[k].q + ' ' + L({ vi: 'câu', en: 'questions' }) + '</small></div>'; }).join('');
    $('satTabs').innerHTML = ['practice', 'test', 'stats', 'review'].map(function (t) { return '<button role="tab" data-tab="' + t + '" aria-selected="' + (tab === t) + '">' + T('t_' + t) + (t === 'review' ? ' <em>' + load().wrong.length + '</em>' : '') + '</button>'; }).join('') + '<button class="sat-refbtn" id="satRefBtn">' + T('ref') + '</button>';
    render();
  }
  function render() {
    var el = $('satPanel');
    if (tab === 'practice') return P ? renderPractice() : renderSkills();
    if (tab === 'test') return renderTest();
    if (tab === 'stats') return renderStats();
    return renderReview();
    void el;
  }

  /* ---------- LUYỆN KỸ NĂNG ---------- */
  var pDiff = 'auto';
  function renderSkills() {
    var s = load();
    $('satPanel').innerHTML = '<div class="sat-bar"><label>' + T('diff') + ' <select id="satDiff">' + ['auto', '1', '2', '3'].map(function (v) { return '<option value="' + v + '"' + (pDiff === v ? ' selected' : '') + '>' + T(v === 'auto' ? 'auto' : 'd' + v) + '</option>'; }).join('') + '</select></label><button class="sat-btn" data-go="mixed">' + T('mixed') + '</button><button class="sat-btn sat-hot" data-go="weak">' + T('weak') + '</button></div>' +
      DKEYS.map(function (k) {
        return '<section class="sat-dom" style="--c:' + COL[k] + '"><h3>' + L(DOM[k], true) + '</h3><div class="sat-skills">' + Bk.templates.filter(function (t) { return t.domain === k; }).map(function (t) {
          var st = s.sk[t.id], pct = st && st.n ? Math.round(100 * st.c / st.n) : null;
          return '<button class="sat-skill" data-skill="' + t.id + '"><span>' + L(t.skill, true) + '</span><i style="--p:' + (pct || 0) + '%"></i><small>' + (pct == null ? '—' : pct + '% · ' + st.n + ' ' + T('attempts')) + '</small></button>';
        }).join('') + '</div></section>';
      }).join('');
  }
  function startPractice(pool) {
    P = { pool: pool, lvl: {}, q: null, done: 0, ok: 0 };
    nextPractice();
  }
  function pickDiff(tid) {
    var t = Bk.byId[tid]; if (pDiff !== 'auto') return +pDiff;
    var l = P.lvl[tid]; if (l == null) l = t.diffs[Math.floor((t.diffs.length - 1) / 2)];
    return l;
  }
  function nextPractice() {
    var tid = P.pool[Math.floor(Math.random() * P.pool.length)];
    P.q = Bk.make(tid, seed(), pickDiff(tid)); P.sel = null; P.state = 'ask'; P.t0 = Date.now();
    renderPractice();
  }
  function renderPractice() {
    var q = P.q, done = P.state === 'done', ok = done && isRight(q, P.sel);
    $('satPanel').innerHTML = '<div class="sat-bar"><button class="u-back" data-go="skills">← ' + T('t_practice') + '</button><span class="sat-meta">' + L(q.skill, true) + ' · ' + T('d' + q.d) + ' · ' + P.ok + '/' + P.done + '</span></div>' +
      '<article class="sat-card" style="--c:' + COL[q.domain] + '"><p class="sat-dom-k">' + L(DOM[q.domain]) + '</p>' + stemHTML(q) + answerHTML(q, P.sel, done) +
      '<div class="sk-row sat-act">' + (done ? '<button id="satNext">' + T('next') + ' →</button>' : '<button id="satCheck">' + T('check') + '</button>') + '</div>' +
      (done ? '<p class="sk-fb" data-ok="' + ok + '">' + (ok ? '✓ ' + T('correct') : T('wrong') + ' <b>' + keyText(q) + '</b>') + '</p><div class="sat-expl"><h4>' + T('expl') + '</h4>' + EduLang.annotate(L(q.explain, true)) + '</div>' : '') + '</article>';
    tex($('satPanel')); previewSpr();
    if (!done && q.type === 'spr') $('satSpr').focus();
  }
  function checkPractice() {
    var q = P.q; if (q.type === 'spr') P.sel = ($('satSpr').value || '').trim();
    if (P.sel == null || P.sel === '') return;
    var ok = isRight(q, P.sel); P.done++; if (ok) P.ok++;
    var t = Bk.byId[q.tid], l = P.lvl[q.tid] == null ? q.d : P.lvl[q.tid];
    P.lvl[q.tid] = ok ? Math.min(t.diffs[t.diffs.length - 1], l + 1) : Math.max(t.diffs[0], l - 1);
    record(q, ok, Date.now() - P.t0); P.state = 'done'; renderPractice();
  }

  /* ---------- THI THỬ ---------- */
  var MIX = { alg: 8, adv: 8, psda: 3, geo: 3 }, DW = { m1: [1, 2, 2, 3], hard: [2, 3, 3, 3], easy: [1, 1, 2, 2] };
  function buildModule(kind) {
    /* 22 câu: Đại số 8, Toán nâng cao 8, PSDA 3, Hình học 3; khoảng 5–6 câu tự điền (≈25%) như đề thật */
    var qs = [], sprCap = 5 + Math.floor(Math.random() * 2), nSpr = 0, used = {};
    DKEYS.forEach(function (k) {
      var ts = Bk.templates.filter(function (t) { return t.domain === k; }).map(function (t) { return t.id; });
      for (var n = 0; n < MIX[k]; n++) {
        var best = null;
        for (var tries = 0; tries < 40; tries++) {
          var w = DW[kind], tid = ts[Math.floor(Math.random() * ts.length)], q = Bk.make(tid, seed(), w[Math.floor(Math.random() * w.length)]);
          var okType = q.type === 'mc' || nSpr < sprCap, fresh = !used[tid] || tries > 20;
          if (okType && fresh) { best = q; break; }
          if (!best && okType) best = q;
        }
        if (!best) best = Bk.make(ts[0], seed(), 2);
        if (best.type === 'spr') nSpr++;
        used[best.tid] = 1; qs.push(best);
      }
    });
    qs.sort(function (a, b) { return a.d - b.d || Math.random() - 0.5; });
    return qs;
  }
  function renderTest() {
    if (!TEST) {
      $('satPanel').innerHTML = '<article class="sat-card sat-intro"><h2>' + T('t_test') + '</h2><ul><li>' + T('rule1') + '</li><li>' + T('rule2') + '</li><li>' + T('rule3') + '</li><li>' + T('rule4') + '</li></ul><p class="sat-note">' + T('noscale') + '</p><div class="sk-row"><button id="satStart">' + T('start') + '</button></div></article>';
      return;
    }
    if (TEST.phase === 'run') return renderRun();
    if (TEST.phase === 'review') return renderReviewPage();
    if (TEST.phase === 'between') {
      var m1 = TEST.mods[0], c = m1.qs.filter(function (q, i) { return isRight(q, m1.ans[i]); }).length;
      $('satPanel').innerHTML = '<article class="sat-card sat-intro"><h2>' + T('module') + ' 1 ✓</h2><p>' + (TEST.route === 'hard' ? T('routeHard') : T('routeEasy')) + ' (' + c + '/22)</p><div class="sk-row"><button id="satM2">' + T('toM2') + '</button></div></article>';
      return;
    }
    renderResult();
  }
  function startModule(kind) {
    var qs = buildModule(kind);
    TEST.mods.push({ kind: kind, qs: qs, ans: qs.map(function () { return null; }), mark: qs.map(function () { return false; }), t: qs.map(function () { return 0; }) });
    TEST.i = 0; TEST.phase = 'run'; TEST.endAt = Date.now() + 35 * 60 * 1000; TEST.qT0 = Date.now();
    clearInterval(timerId); timerId = setInterval(tick, 1000);
    render();
  }
  function cur() { return TEST.mods[TEST.mods.length - 1]; }
  function tick() {
    if (!TEST || (TEST.phase !== 'run' && TEST.phase !== 'review')) return clearInterval(timerId);
    var left = Math.max(0, TEST.endAt - Date.now()), el = $('satTimer');
    if (el) { el.textContent = Math.floor(left / 60000) + ':' + String(Math.floor(left / 1000) % 60).padStart(2, '0'); el.dataset.low = left < 5 * 60000; }
    if (left <= 0) { captureSpr(); submitModule(true); }
  }
  function captureSpr() { if (TEST && TEST.phase === 'run') { var m = cur(), q = m.qs[TEST.i]; if (q.type === 'spr' && $('satSpr')) { var v = $('satSpr').value.trim(); m.ans[TEST.i] = v || null; } m.t[TEST.i] += Date.now() - TEST.qT0; TEST.qT0 = Date.now(); } }
  function renderRun() {
    var m = cur(), q = m.qs[TEST.i], n = TEST.mods.length;
    $('satPanel').innerHTML = '<div class="sat-runbar"><b>' + T('module') + ' ' + n + '</b><span class="sat-timer-wrap"><span id="satTimer"' + (TEST.hideT ? ' hidden' : '') + '></span><button class="sat-mini" id="satHideT">' + (TEST.hideT ? T('show') : T('hide')) + '</button></span><button class="sat-mini" id="satRef2">' + T('ref') + '</button></div>' +
      '<article class="sat-card"><div class="sat-qhead"><span class="sat-qn">' + (TEST.i + 1) + '</span><label class="sat-mark"><input type="checkbox" id="satMark"' + (m.mark[TEST.i] ? ' checked' : '') + '> ' + T('mark') + '</label></div>' + stemHTML(q) + answerHTML(q, m.ans[TEST.i], false) + '</article>' +
      '<div class="sat-foot"><button class="sat-btn" id="satPrev2"' + (TEST.i === 0 ? ' disabled' : '') + '>← ' + T('back') + '</button><button class="sat-btn" id="satGrid">' + (TEST.i + 1) + ' ' + T('of') + ' 22 ▾</button><button class="sat-btn sat-hot" id="satNext2">' + (TEST.i === 21 ? T('reviewPage') : T('next') + ' →') + '</button></div><div id="satGridBox" hidden>' + gridHTML() + '</div>';
    tex($('satPanel')); previewSpr(); tick();
  }
  function gridHTML() { var m = cur(); return '<div class="sat-grid">' + m.qs.map(function (q, i) { return '<button data-q="' + i + '" class="' + (m.ans[i] != null && m.ans[i] !== '' ? 'ans' : '') + (m.mark[i] ? ' mk' : '') + (TEST.phase === 'run' && i === TEST.i ? ' cur' : '') + '">' + (i + 1) + '</button>'; }).join('') + '</div>'; }
  function renderReviewPage() {
    var m = cur(), un = m.ans.filter(function (a) { return a == null || a === ''; }).length, mk = m.mark.filter(Boolean).length;
    $('satPanel').innerHTML = '<div class="sat-runbar"><b>' + T('module') + ' ' + TEST.mods.length + ' · ' + T('reviewPage') + '</b><span class="sat-timer-wrap"><span id="satTimer"></span></span></div><article class="sat-card"><p>' + un + ' ' + T('unanswered') + ' · ' + mk + ' ' + T('marked') + '</p>' + gridHTML() + '<div class="sk-row"><button id="satSubmitM">' + T('submitM') + '</button></div></article>';
    tick();
  }
  function submitModule(auto) {
    var m = cur(); TEST.endAt = 0; clearInterval(timerId);
    if (TEST.mods.length === 1) {
      var c = m.qs.filter(function (q, i) { return isRight(q, m.ans[i]); }).length;
      TEST.route = c >= 13 ? 'hard' : 'easy'; TEST.phase = 'between';
    } else finishTest();
    if (auto) alertSoft(T('timeup'));
    render();
  }
  function alertSoft(msg) { var d = document.createElement('div'); d.className = 'sat-toast'; d.textContent = msg; document.body.appendChild(d); setTimeout(function () { d.remove(); }, 4000); }
  function finishTest() {
    TEST.phase = 'result';
    var rec = { ts: Date.now(), route: TEST.route, m: [], dom: {} };
    TEST.mods.forEach(function (m) {
      var c = 0; m.qs.forEach(function (q, i) { var ok = isRight(q, m.ans[i]); if (ok) c++; var d = rec.dom[q.domain] || [0, 0]; d[0] += ok ? 1 : 0; d[1]++; rec.dom[q.domain] = d; record(q, ok, m.t[i]); });
      rec.m.push(c);
    });
    var s = load(); s.hist.unshift(rec); s.hist = s.hist.slice(0, 30); save(s); TEST.rec = rec;
  }
  function renderResult() {
    var r = TEST.rec, tot = r.m[0] + r.m[1];
    var rows = '';
    TEST.mods.forEach(function (m, mi) { m.qs.forEach(function (q, i) { var a = m.ans[i], ok = isRight(q, a); rows += '<details class="sat-rrow" data-ok="' + ok + '"><summary><span>M' + (mi + 1) + '·' + (i + 1) + '</span><span>' + L(q.skill) + '</span><span>' + T('yours') + ': <b>' + (a == null || a === '' ? T('blank') : q.type === 'mc' ? 'ABCD'[a] : String(a).replace(/[<>&"]/g, '')) + '</b></span><span>' + T('key') + ': <b>' + keyText(q) + '</b></span><span>' + (ok ? '✓' : '✗') + '</span></summary>' + stemHTML(q) + (q.type === 'mc' ? '<ol class="sat-olist" type="A">' + q.choices.map(function (c, j) { return '<li' + (j === q.answer ? ' class="key"' : '') + '>' + choiceLabel(q, j) + '</li>'; }).join('') + '</ol>' : '') + '<div class="sat-expl">' + L(q.explain, true) + '</div></details>'; }); });
    $('satPanel').innerHTML = '<article class="sat-card"><h2>' + T('result') + '</h2><div class="u-stats sat-big"><div><b>' + tot + '/44</b>' + T('total') + '</div><div><b>' + r.m[0] + '/22</b>' + T('module') + ' 1</div><div><b>' + r.m[1] + '/22</b>' + T('module') + ' 2 · ' + (r.route === 'hard' ? T('routeHard') : T('routeEasy')) + '</div></div>' + domBars(r.dom) + '<p class="sat-note">' + T('noscale') + '</p><div class="sk-row"><button id="satAgain">' + T('again') + '</button></div></article><div class="sat-rlist">' + rows + '</div>';
    tex($('satPanel'));
  }
  function domBars(dom) { return '<div class="sat-bars">' + DKEYS.map(function (k) { var d = dom[k] || [0, 0], p = d[1] ? Math.round(100 * d[0] / d[1]) : 0; return '<div style="--c:' + COL[k] + '"><span>' + L(DOM[k]) + '</span><i style="--p:' + p + '%"></i><b>' + d[0] + '/' + d[1] + '</b></div>'; }).join('') + '</div>'; }

  /* ---------- PHÂN TÍCH ---------- */
  function renderStats() {
    var s = load(), dom = {}, rows = [];
    Bk.templates.forEach(function (t) { var k = s.sk[t.id]; if (!k) return; var d = dom[t.domain] || [0, 0]; d[0] += k.c; d[1] += k.n; dom[t.domain] = d; rows.push({ t: t, k: k }); });
    rows.sort(function (a, b) { return a.k.c / a.k.n - b.k.c / b.k.n; });
    $('satPanel').innerHTML = !rows.length ? '<p class="sat-note">' + T('nodata') + '</p>' :
      '<article class="sat-card">' + domBars(dom) + '<table class="sat-tab sat-stat"><tr><th>' + L({ vi: 'Kỹ năng', en: 'Skill' }) + '</th><th>' + T('attempts') + '</th><th>' + T('acc') + '</th><th>' + L({ vi: 'TB / câu', en: 'Avg / question' }) + '</th></tr>' + rows.map(function (r) { return '<tr><td>' + L(r.t.skill, true) + '</td><td>' + r.k.n + '</td><td>' + Math.round(100 * r.k.c / r.k.n) + '%</td><td>' + Math.round(r.k.ms / r.k.n / 1000) + ' s</td></tr>'; }).join('') + '</table></article>' +
      (s.hist.length ? '<article class="sat-card"><h3>' + T('hist') + '</h3><table class="sat-tab sat-stat">' + s.hist.map(function (h) { return '<tr><td>' + new Date(h.ts).toLocaleString() + '</td><td>' + (h.m[0] + h.m[1]) + '/44</td><td>M1 ' + h.m[0] + ' · M2 ' + h.m[1] + '</td><td>' + (h.route === 'hard' ? T('routeHard') : T('routeEasy')) + '</td></tr>'; }).join('') + '</table></article>' : '');
    tex($('satPanel'));
  }

  /* ---------- SỔ LỖI ---------- */
  var R = null;
  function renderReview() {
    var s = load();
    if (R) {
      var q = R.q, done = R.state === 'done', ok = done && isRight(q, R.sel);
      $('satPanel').innerHTML = '<div class="sat-bar"><button class="u-back" data-go="log">← ' + T('t_review') + '</button></div><article class="sat-card" style="--c:' + COL[q.domain] + '"><p class="sat-dom-k">' + L(q.skill) + '</p>' + stemHTML(q) + answerHTML(q, R.sel, done) + '<div class="sk-row sat-act">' + (done ? '' : '<button id="satRCheck">' + T('check') + '</button>') + '</div>' + (done ? '<p class="sk-fb" data-ok="' + ok + '">' + (ok ? '✓ ' + T('removed') : T('wrong') + ' <b>' + keyText(q) + '</b>') + '</p><div class="sat-expl">' + L(q.explain, true) + '</div>' : '') + '</article>';
      tex($('satPanel')); previewSpr(); return;
    }
    $('satPanel').innerHTML = !s.wrong.length ? '<p class="sat-note">' + T('emptyLog') + '</p>' : '<div class="u-list">' + s.wrong.map(function (w, i) { var t = Bk.byId[w.tid]; if (!t) return ''; return '<button class="u-item sat-witem" data-w="' + i + '" style="--c:' + COL[t.domain] + '"><span class="u-num">' + String(i + 1).padStart(2, '0') + '</span><div><h3>' + L(t.skill, true) + '</h3><p>' + L(DOM[t.domain]) + ' · ' + T('d' + w.d) + ' · ' + new Date(w.ts).toLocaleDateString() + '</p></div><div class="u-meta"><span class="u-sub">' + T('redo') + '</span></div></button>'; }).join('') + '</div>';
  }

  /* ---------- bảng công thức (kiến thức chuẩn) ---------- */
  function refSheet() {
    var f = ['A = \\pi r^2,\\quad C = 2\\pi r', 'A = \\ell w', 'A = \\tfrac12 bh', 'c^2 = a^2 + b^2', '30^\\circ\\text{-}60^\\circ\\text{-}90^\\circ:\\ x,\\ x\\sqrt3,\\ 2x', '45^\\circ\\text{-}45^\\circ\\text{-}90^\\circ:\\ s,\\ s,\\ s\\sqrt2', 'V = \\ell wh', 'V = \\pi r^2 h', 'V = \\tfrac43\\pi r^3', 'V = \\tfrac13\\pi r^2 h', 'V = \\tfrac13\\ell wh'];
    var d = document.createElement('div'); d.className = 'sat-modal'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true');
    d.innerHTML = '<div class="sat-modal-in"><button class="sat-mini sat-x" aria-label="Close">✕</button><h3>' + T('ref') + '</h3><ul>' + f.map(function (x) { return '<li>\\(' + x + '\\)</li>'; }).join('') + '</ul><p class="sat-note">' + L({ vi: 'Một đường tròn có \\(360^\\circ\\) hay \\(2\\pi\\) radian. Tổng ba góc trong tam giác bằng \\(180^\\circ\\).', en: 'A circle has \\(360^\\circ\\), or \\(2\\pi\\) radians. The angles of a triangle sum to \\(180^\\circ\\).' }) + '</p></div>';
    document.body.appendChild(d); tex(d);
    d.addEventListener('click', function (e) { if (e.target === d || e.target.closest('.sat-x')) d.remove(); });
  }

  /* ---------- sự kiện ---------- */
  document.addEventListener('click', function (e) {
    var b = e.target.closest('button, [data-q]'); if (!b) return;
    if (b.closest('.u-lang')) { EduLang.set(b.dataset.l); return; }
    if (b.dataset.tab) { if (TEST && (TEST.phase === 'run' || TEST.phase === 'review') && b.dataset.tab !== 'test') return alertSoft(T('leave')); tab = b.dataset.tab; R = null; shell(); return; }
    if (b.id === 'satRefBtn' || b.id === 'satRef2') return refSheet();
    if (b.dataset.go === 'skills') { P = null; return render(); }
    if (b.dataset.go === 'log') { R = null; return shell(); }
    if (b.dataset.go === 'mixed') return startPractice(Bk.templates.map(function (t) { return t.id; }));
    if (b.dataset.go === 'weak') { var s = load(), sc = Bk.templates.map(function (t) { var k = s.sk[t.id]; return { id: t.id, v: k && k.n ? (k.c + 1) / (k.n + 2) : 0.5 }; }).sort(function (a, c) { return a.v - c.v; }); return startPractice(sc.slice(0, 5).map(function (x) { return x.id; })); }
    if (b.dataset.skill) return startPractice([b.dataset.skill]);
    if (b.classList.contains('sat-ch')) {
      var i = +b.dataset.i;
      if (tab === 'practice' && P && P.state === 'ask') { P.sel = i; renderPractice(); }
      else if (tab === 'review' && R && R.state === 'ask') { R.sel = i; renderReview(); }
      else if (tab === 'test' && TEST && TEST.phase === 'run') { var m = cur(); m.ans[TEST.i] = m.ans[TEST.i] === i ? null : i; b.parentNode.querySelectorAll('.sat-ch').forEach(function (x) { x.setAttribute('aria-checked', +x.dataset.i === m.ans[TEST.i]); }); }
      return;
    }
    if (b.id === 'satCheck') return checkPractice();
    if (b.id === 'satNext') return nextPractice();
    if (b.id === 'satStart') { TEST = { mods: [], phase: 'run', hideT: false }; return startModule('m1'); }
    if (b.id === 'satM2') return startModule(TEST.route);
    if (b.id === 'satAgain') { TEST = null; return render(); }
    if (b.id === 'satHideT') { TEST.hideT = !TEST.hideT; captureSpr(); return renderRun(); }
    if (b.id === 'satPrev2') { captureSpr(); TEST.i--; return renderRun(); }
    if (b.id === 'satNext2') { captureSpr(); if (TEST.i === 21) { TEST.phase = 'review'; return renderReviewPage(); } TEST.i++; return renderRun(); }
    if (b.id === 'satGrid') { var g = $('satGridBox'); g.hidden = !g.hidden; return; }
    if (b.dataset.q != null) { if (TEST.phase === 'run') captureSpr(); TEST.i = +b.dataset.q; TEST.phase = 'run'; TEST.qT0 = Date.now(); return renderRun(); }
    if (b.id === 'satSubmitM') return submitModule(false);
    if (b.dataset.w != null) { var w = load().wrong[+b.dataset.w]; R = { q: Bk.make(w.tid, w.seed, w.d), sel: null, state: 'ask', t0: Date.now() }; return renderReview(); }
    if (b.id === 'satRCheck') { if (R.q.type === 'spr') R.sel = ($('satSpr').value || '').trim(); if (R.sel == null || R.sel === '') return; record(R.q, isRight(R.q, R.sel), Date.now() - R.t0); R.state = 'done'; return renderReview(); }
  });
  document.addEventListener('change', function (e) {
    if (e.target.id === 'satDiff') pDiff = e.target.value;
    if (e.target.id === 'satMark') cur().mark[TEST.i] = e.target.checked;
  });
  document.addEventListener('input', function (e) { if (e.target.id === 'satSpr') { e.target.value = e.target.value.replace(/[^0-9./\-]/g, ''); previewSpr(); } });
  document.addEventListener('keydown', function (e) {
    if (e.target.tagName === 'INPUT' && e.key !== 'Enter') return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    var k = e.key.toUpperCase();
    if ('ABCD'.indexOf(k) >= 0 && k.length === 1) { var btn = document.querySelector('.sat-ch[data-i="' + 'ABCD'.indexOf(k) + '"]:not([disabled])'); if (btn) { btn.click(); e.preventDefault(); } }
    if (e.key === 'Enter') { var go = $('satCheck') || $('satNext') || $('satRCheck'); if (go) { go.click(); e.preventDefault(); } }
  });
  window.addEventListener('beforeunload', function (e) { if (TEST && (TEST.phase === 'run' || TEST.phase === 'review')) { e.preventDefault(); e.returnValue = ''; } });
  EduLang.onChange(function () { if (TEST && TEST.phase === 'run') captureSpr(); shell(); });

  /* móc kiểm thử (không ảnh hưởng người dùng) */
  window.__sat = {
    state: function () { return { tab: tab, P: P, TEST: TEST }; },
    _fillModule: function (fracRight) { var m = cur(); m.qs.forEach(function (q, i) { var right = i < Math.round(fracRight * 22); m.ans[i] = q.type === 'mc' ? (right ? q.answer : (q.answer + 1) % 4) : (right ? q.spr.show : '99999'); }); },
    _expire: function () { TEST.endAt = Date.now() - 1; tick(); }
  };
  shell();
})();
