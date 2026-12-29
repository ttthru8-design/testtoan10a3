/* Heliora — Lịch sử 10: 10 đề thi thử cố định và ôn đề cương theo chủ đề.
   Dữ liệu: data/history10.js (sinh bởi tools/lich-su/rap-de.node.js).
   Lưu trên máy học sinh: localStorage edu_su10_v1. Điểm cũng ghi vào omr_exam_history để hiện ở Lịch sử làm bài, Tiến độ.
   Địa chỉ: #  · #de=3 (làm đề) · #kq=3 (kết quả) · #sai=3 (làm lại câu sai) · #on=4 (ôn chủ đề 4) */
(function () {
  'use strict';
  var D = window.SU10, B = D.bank, E = window.EduLang, L = function (o) { return E.L(o, true); }, P = function (o) { return E.L(o); }, esc = E.esc;
  var $ = function (i) { return document.getElementById(i); }, main = $('su'), root = document.documentElement;
  var KEY = 'edu_su10_v1', MIN = 45, LET = 'ABCD', DS = [0, .1, .25, .5, 1];
  var S = load(), view = '', timer = 0, drill = null;

  function load() { var s; try { s = JSON.parse(localStorage.getItem(KEY)); } catch (e) { } s = s && typeof s === 'object' ? s : {}; s.cur = s.cur || null; s.last = s.last || {}; s.best = s.best || {}; s.on = s.on || {}; return s; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } }
  var num = function (x) { return String(Math.round(x * 100) / 100).replace('.', E.mode === 'en' ? '.' : ','); };
  var mix = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  var exam = function (n) { return D.exams[n - 1]; };
  var isDc = function (id) { return B[id].s === 'de_cuong'; };
  var say = function (t) { $('suSay').textContent = ''; setTimeout(function () { $('suSay').textContent = t; }, 30); };
  // Tư liệu đã phục hồi: phần nằm trong [[ ]] là phần bản in đã lược
  var src = function (q, mark) { var t = esc(q.full || q.cut); return mark ? t.replace(/\[\[/g, '<mark>').replace(/\]\]/g, '</mark>') : t.replace(/\[\[|\]\]/g, ''); };
  // Lời giải viết theo thứ tự phương án gốc → đổi chữ cái theo thứ tự đang hiện trên màn hình
  var relet = function (t, ord) { return esc(t).replace(/(^|[^\p{L}\p{N}])([A-D])(?![\p{L}\p{N}])/gu, function (_, p, c) { return p + LET[ord.indexOf(String(LET.indexOf(c)))]; }); };
  var okTn = function (id, v) { return v != null && (v === B[id].a || v === B[id].alt); };
  var nDs = function (id, v) { return B[id].y.reduce(function (n, y, i) { return n + (v && v[i] === y[1] ? 1 : 0); }, 0); };
  var badge = function (id) { return '<span class="su-src" data-s="' + B[id].s + '">' + L(B[id].s === 'de_cuong' ? { vi: 'Đề cương', en: 'Study guide' } : B[id].s === 'moi' ? { vi: 'Câu mới', en: 'New' } : { vi: 'Câu mới, tham khảo', en: 'New, from a public paper' }) + '</span>'; };

  /* ───────── Chấm điểm ───────── */
  function grade(at) {
    var e = exam(at.n), r = { p1: 0, p2: 0, p3: 0, dc: 0, moi: 0, wrong: [], items: {} };
    var add = function (p, id, v) { r[p] += v; r[isDc(id) ? 'dc' : 'moi'] += v; r.items[id] = v; };
    e.p1.forEach(function (x) { var k = okTn(x[0], at.a[x[0]]); add('p1', x[0], k ? .25 : 0); if (!k) r.wrong.push(x[0]); });
    e.p2.forEach(function (id) { var k = nDs(id, at.a[id]); add('p2', id, DS[k]); if (k < 4) r.wrong.push(id); });
    e.p3.forEach(function (id) { var s = (at.self || {})[id] || []; add('p3', id, B[id].r.reduce(function (t, x, i) { return t + (s[i] ? x[1] : 0); }, 0)); });
    ['p1', 'p2', 'p3', 'dc', 'moi'].forEach(function (k) { r[k] = Math.round(r[k] * 100) / 100; });
    r.auto = Math.round((r.p1 + r.p2) * 100) / 100; r.sum = Math.round((r.auto + r.p3) * 100) / 100;
    return r;
  }
  function rank(s) { return s >= 9 ? ['XUẤT SẮC', '🌟', 'bg-emerald-500/15 text-emerald-700 border-emerald-400/50'] : s >= 8 ? ['GIỎI', '🏅', 'bg-blue-500/15 text-blue-700 border-blue-400/50'] : s >= 6.5 ? ['KHÁ', '👍', 'bg-indigo-500/15 text-indigo-700 border-indigo-400/50'] : s >= 5 ? ['TRUNG BÌNH', '📘', 'bg-amber-500/15 text-amber-700 border-amber-400/50'] : ['CẦN CỐ GẮNG', '📝', 'bg-rose-500/15 text-rose-700 border-rose-400/50']; }
  function log(at, sum) { // ghi vào lịch sử làm bài chung; tự chấm lại thì cập nhật đúng dòng đó
    try {
      var h = JSON.parse(localStorage.getItem('omr_exam_history') || '[]'); if (!Array.isArray(h)) return;
      var code = exam(at.n).code, k = rank(sum), it = h.filter(function (x) { return x && x.code === code && x.date === at.date; })[0];
      if (!it) {
        var pf = {}; try { pf = JSON.parse(localStorage.getItem('omr_student_profile') || '{}') || {}; } catch (e) { }
        it = { name: pf.name || 'Học sinh', className: pf.className || '', code: code, subject: 'Lịch sử', date: at.date }; h.unshift(it);
        var d = new Date(), t = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'), days = JSON.parse(localStorage.getItem('omr_study_days') || '[]');
        if (Array.isArray(days) && days.indexOf(t) < 0) { days.unshift(t); localStorage.setItem('omr_study_days', JSON.stringify(days.slice(0, 90))); }
      }
      it.score = sum; it.rank = k[0]; it.rankIcon = k[1]; it.rankBadgeClass = k[2];
      localStorage.setItem('omr_exam_history', JSON.stringify(h.slice(0, 50)));
    } catch (e) { }
  }

  /* ───────── Trang chính ───────── */
  // Trục thời gian đúng tỉ lệ năm (900–1800)
  function timeline() {
    var E1 = [[938, 'Bạch Đằng', 'Bạch Đằng'], [1010, 'Dời đô ra Thăng Long', 'Capital moves to Thăng Long'], [1077, 'Như Nguyệt', 'Như Nguyệt'], [1288, 'Bạch Đằng', 'Bạch Đằng'], [1427, 'Chi Lăng – Xương Giang', 'Chi Lăng – Xương Giang'], [1789, 'Ngọc Hồi – Đống Đa', 'Ngọc Hồi – Đống Đa']];
    return '<ol class="su-tl">' + E1.map(function (e) { return '<li style="--p:' + ((e[0] - 900) / 9).toFixed(2) + '%"><b>' + e[0] + '</b><span>' + L({ vi: e[1], en: e[2] }) + '</span></li>'; }).join('') + '</ol>';
  }

  function home() {
    var c = S.cur, H = '<section class="su-hero"><h1>' + L({ vi: 'Lịch sử 10', en: 'History 10' }) + '</h1><p>' + L({ vi: '10 đề thi thử cuối học kì I, 45 phút, 10 điểm. 7,5 điểm lấy từ đề cương, 2,5 điểm là câu mới.', en: '10 mock papers for the end of semester 1: 45 minutes, 10 points. 7.5 points come from the study guide and 2.5 from new questions.' }) + '</p>' + (E.mode === 'vi' ? '' : '<p class="su-dim">' + P({ vi: '', en: 'Questions and answers are in Vietnamese, as in the real exam.' }) + '</p>') + timeline() + '</section>';
    if (c) H += '<a class="su-resume" href="#de=' + c.n + '"><span>' + L({ vi: 'Đang làm dở Đề ' + c.n, en: 'Paper ' + c.n + ' is in progress' }) + '</span><b>' + L({ vi: 'Làm tiếp', en: 'Continue' }) + '</b></a>';
    H += '<section><h2>' + L({ vi: 'Đề thi thử', en: 'Mock papers' }) + '</h2><ol class="su-exams">' + D.exams.map(function (e) {
      var b = S.best[e.n], l = S.last[e.n], doing = c && c.n === e.n;
      return '<li><a class="su-ex" href="#de=' + e.n + '"><b>' + L({ vi: 'Đề ' + e.n, en: 'Paper ' + e.n }) + '</b><span>' + (doing ? L({ vi: 'Đang làm', en: 'In progress' }) : b != null ? L({ vi: 'Cao nhất ' + num(b), en: 'Best ' + num(b) }) : L({ vi: 'Chưa làm', en: 'Not started' })) + '</span></a>' + (l && !doing ? '<a class="su-last" href="#kq=' + e.n + '">' + L({ vi: 'Xem bài đã nộp', en: 'See last attempt' }) + '</a>' : '') + '</li>';
    }).join('') + '</ol></section>';
    if (window.SU10DS) H += window.SU10DS.homeCard();
    H += '<section><h2>' + L({ vi: 'Ôn đề cương', en: 'Study guide review' }) + '</h2><p class="su-dim">' + L({ vi: 'Làm từng câu, biết đúng sai ngay. Câu sai sẽ quay lại cho đến khi bạn đúng 2 lần liên tiếp.', en: 'One question at a time with instant feedback. A missed question comes back until you get it right twice in a row.' }) + '</p><ul class="su-topics">' + [1, 2, 3, 4, 5, 6].map(function (t) {
      var ids = topicIds(t), o = S.on[t], d = o ? ids.filter(function (id) { return o.done[id]; }).length : 0;
      return '<li><a href="#on=' + t + '"><i>' + t + '</i><span><b>' + esc(D.topics[t]) + '</b><small>' + L({ vi: ids.length + ' câu', en: ids.length + ' questions' }) + (d ? ', ' + P({ vi: 'đã xong ' + d, en: d + ' done' }) : '') + '</small></span><span class="su-bar" aria-hidden="true"><u style="width:' + Math.round(d / ids.length * 100) + '%"></u></span></a></li>';
    }).join('') + '</ul></section>';
    H += '<section class="su-how"><h2>' + L({ vi: 'Cách tính điểm', en: 'How marking works' }) + '</h2><dl><dt>' + L({ vi: 'Phần I, 4 điểm', en: 'Part I, 4 points' }) + '</dt><dd>' + L({ vi: '16 câu chọn một đáp án, mỗi câu 0,25 điểm.', en: '16 multiple-choice questions, 0.25 points each.' }) + '</dd><dt>' + L({ vi: 'Phần II, 3 điểm', en: 'Part II, 3 points' }) + '</dt><dd>' + L({ vi: '3 câu Đúng/Sai. Đúng 1 ý 0,1; 2 ý 0,25; 3 ý 0,5; cả 4 ý 1 điểm.', en: '3 true/false sets. 1 correct scores 0.1; 2 score 0.25; 3 score 0.5; all 4 score 1.' }) + '</dd><dt>' + L({ vi: 'Phần III, 3 điểm', en: 'Part III, 3 points' }) + '</dt><dd>' + L({ vi: '2 câu tự luận (2 điểm và 1 điểm). Nộp xong, bạn tự chấm theo thang điểm.', en: '2 written questions (2 points and 1 point). After submitting, you mark them yourself with the rubric.' }) + '</dd></dl></section>';
    return H;
  }

  /* ───────── Làm đề ───────── */
  function intro(n) {
    var other = S.cur && S.cur.n !== n;
    return '<section class="su-intro"><a class="su-back" href="#">' + L({ vi: '← Tất cả đề', en: '← All papers' }) + '</a><h1>' + L({ vi: 'Đề ' + n, en: 'Paper ' + n }) + '</h1><ul><li>' + L({ vi: '45 phút: 16 câu trắc nghiệm, 3 câu Đúng/Sai, 2 câu tự luận.', en: '45 minutes: 16 multiple-choice, 3 true/false sets, 2 written questions.' }) + '</li><li>' + L({ vi: 'Đồng hồ vẫn chạy khi bạn tải lại hoặc rời trang. Bài làm được lưu tự động trên máy này.', en: 'The clock keeps running if you reload or leave. Your answers are saved on this device.' }) + '</li><li>' + L({ vi: 'Hết giờ, bài tự nộp. Đáp án chỉ hiện sau khi nộp.', en: 'When time runs out the paper is submitted for you. Answers appear only after submitting.' }) + '</li></ul>' +
      (other ? '<p class="su-warn">' + L({ vi: 'Bạn đang làm dở Đề ' + S.cur.n + '. Hãy nộp đề đó trước khi bắt đầu đề khác.', en: 'You have Paper ' + S.cur.n + ' in progress. Submit it before starting another.' }) + '</p><a class="su-btn pri" href="#de=' + S.cur.n + '">' + L({ vi: 'Mở Đề ' + S.cur.n, en: 'Open Paper ' + S.cur.n }) + '</a>' : '<button type="button" class="su-btn pri" data-act="start" data-n="' + n + '">' + L({ vi: 'Bắt đầu làm bài', en: 'Start the paper' }) + '</button>') + '</section>';
  }
  function tnBox(id, ord, no, o) { // o: {name, val, lock}
    var q = B[id];
    return '<fieldset class="su-q" id="q' + no + '" data-id="' + id + '"><legend><b>' + L({ vi: 'Câu ' + no, en: 'Question ' + no }) + '</b> <span lang="vi">' + esc(q.q) + '</span></legend><div class="su-ops" lang="vi">' + ord.split('').map(function (k, i) {
      k = +k; var cl = ''; if (o.lock) { if (k === q.a || k === q.alt) cl = ' ok'; else if (o.val === k) cl = ' no'; }
      return '<label class="su-op' + cl + '"><input type="radio" name="' + o.name + '" value="' + k + '"' + (o.val === k ? ' checked' : '') + (o.lock ? ' disabled' : '') + '><i>' + LET[i] + '</i><span>' + esc(q.o[k]) + (o.lock && o.val === k ? ' <em>' + P({ vi: '(bạn chọn)', en: '(your answer)' }) + '</em>' : '') + '</span></label>';
    }).join('') + '</div></fieldset>';
  }
  function dsBox(id, no, o) {
    var q = B[id], v = o.val || [];
    return '<fieldset class="su-q su-ds" id="q' + no + '" data-id="' + id + '"><legend><b>' + L({ vi: 'Câu ' + no, en: 'Question ' + no }) + '</b> ' + L({ vi: 'Đọc tư liệu, chọn Đúng hoặc Sai cho từng ý.', en: 'Read the source, then mark each statement true or false.' }) + '</legend><blockquote lang="vi"><p>' + src(q, o.lock) + '</p><footer>(' + esc(q.src === 'Tư liệu biên soạn' ? q.src : 'Nguồn: ' + q.src) + ')</footer></blockquote>' + (o.lock && q.full ? '<p class="su-dim su-res">' + L({ vi: 'Phần tô nền là đoạn bản in đề cương đã lược, web phục hồi từ nguồn công khai.', en: 'The highlighted text was cut from the printed guide and restored from public sources.' }) + '</p>' : '') + '<ol class="su-ys" lang="vi">' + q.y.map(function (y, i) {
      var good = v[i] === y[1];
      return '<li' + (o.lock ? ' class="' + (good ? 'ok' : 'no') + '"' : '') + ' role="group" aria-label="' + P({ vi: 'Ý ', en: 'Statement ' }) + 'abcd'[i] + '"><span class="t"><i>' + 'abcd'[i] + ')</i> ' + esc(y[0]) + '</span><span class="tf">' + [1, 0].map(function (b) {
        return '<label' + (o.lock && y[1] === b ? ' class="key"' : '') + '><input type="radio" name="' + o.name + i + '" data-i="' + i + '" value="' + b + '"' + (v[i] === b ? ' checked' : '') + (o.lock ? ' disabled' : '') + '><span>' + P(b ? { vi: 'Đúng', en: 'True' } : { vi: 'Sai', en: 'False' }) + '</span></label>';
      }).join('') + '</span>' + (o.lock ? '<p class="su-ex1"><b>' + (good ? P({ vi: 'Bạn đúng.', en: 'Correct.' }) : v[i] == null ? P({ vi: 'Bạn chưa chọn.', en: 'Not answered.' }) : P({ vi: 'Bạn sai.', en: 'Incorrect.' })) + ' ' + P(y[1] ? { vi: 'Ý này đúng.', en: 'This is true.' } : { vi: 'Ý này sai.', en: 'This is false.' }) + '</b> ' + esc(y[2]) + (y[3] ? '<small class="su-note">' + P({ vi: 'Còn ý kiến khác: ', en: 'Disputed: ' }) + esc(y[3]) + '</small>' : '') + '</p>' : '') + '</li>';
    }).join('') + '</ol></fieldset>';
  }
  function doing(n) {
    var e = exam(n), a = S.cur.a, i = 0, H = '<div class="su-bar1"><div class="su-bar1in"><b>' + L({ vi: 'Đề ' + n, en: 'Paper ' + n }) + '</b><time id="suTime" role="timer" aria-live="off"></time><span id="suCnt"></span><button type="button" class="su-btn pri" data-act="submit">' + P({ vi: 'Nộp bài', en: 'Submit' }) + '</button></div></div><div class="su-paper"><nav class="su-nav" aria-label="' + P({ vi: 'Danh sách câu hỏi', en: 'Question list' }) + '"><div id="suNav"></div></nav><form id="suForm" autocomplete="off">';
    H += '<h2>' + L({ vi: 'Phần I. Trắc nghiệm nhiều lựa chọn', en: 'Part I. Multiple choice' }) + '</h2>' + e.p1.map(function (x) { i++; return tnBox(x[0], x[1], i, { name: x[0], val: a[x[0]] }); }).join('');
    H += '<h2>' + L({ vi: 'Phần II. Trắc nghiệm Đúng/Sai', en: 'Part II. True or false' }) + '</h2>' + e.p2.map(function (id) { i++; return dsBox(id, i, { name: id + '_', val: a[id] }); }).join('');
    H += '<h2>' + L({ vi: 'Phần III. Tự luận', en: 'Part III. Written answers' }) + '</h2>' + e.p3.map(function (id, k) { i++; return '<div class="su-q" id="q' + i + '" data-id="' + id + '"><label for="t' + i + '"><b>' + L({ vi: 'Câu ' + i + ' (' + (k ? 1 : 2) + ' điểm)', en: 'Question ' + i + ' (' + (k ? '1 point' : '2 points') + ')' }) + '</b> <span lang="vi">' + esc(B[id].q) + '</span></label><textarea id="t' + i + '" lang="vi" data-id="' + id + '" rows="' + (k ? 6 : 9) + '" placeholder="' + P({ vi: 'Viết câu trả lời của bạn', en: 'Write your answer' }) + '">' + esc(a[id] || '') + '</textarea></div>'; }).join('');
    return H + '<div class="su-end"><button type="button" class="su-btn pri" data-act="submit">' + L({ vi: 'Nộp bài', en: 'Submit' }) + '</button></div></form></div>';
  }
  var allIds = function (n) { var e = exam(n); return e.p1.map(function (x) { return x[0]; }).concat(e.p2, e.p3); };
  function answered(id, a) { var v = a[id], k = B[id].k; return k === 'tn' ? v != null : k === 'ds' ? !!v && [0, 1, 2, 3].every(function (i) { return v[i] != null; }) : !!(v && v.trim()); }
  function count() {
    if (!$('suCnt')) return; var ids = allIds(S.cur.n), n = 0;
    $('suNav').innerHTML = ids.map(function (id, i) { var d = answered(id, S.cur.a); if (d) n++; return '<a href="#q' + (i + 1) + '" data-q="' + (i + 1) + '"' + (d ? ' class="d"' : '') + ' aria-label="' + P({ vi: 'Câu ', en: 'Question ' }) + (i + 1) + (d ? P({ vi: ', đã làm', en: ', answered' }) : '') + '">' + (i + 1) + '</a>'; }).join('');
    $('suCnt').textContent = n + '/' + ids.length; $('suCnt').setAttribute('aria-label', P({ vi: 'Đã làm ' + n + ' trên ' + ids.length + ' câu', en: n + ' of ' + ids.length + ' answered' }));
  }
  function start(n) { S.cur = { n: n, t0: Date.now(), end: Date.now() + MIN * 60000, a: {} }; save(); render(true); }
  function submit(auto) {
    var c = S.cur; if (!c) return;
    var at = { n: c.n, a: c.a, self: {}, used: Math.min(MIN * 60, Math.round((Math.min(Date.now(), c.end) - c.t0) / 1000)), auto: !!auto, date: new Date().toLocaleString('vi-VN') }, g = grade(at);
    S.cur = null; S.last[c.n] = at; S.best[c.n] = Math.max(S.best[c.n] || 0, g.sum); save(); log(at, g.sum);
    if ($('suDlg').open) $('suDlg').close();
    if (location.hash === '#kq=' + c.n) render(true); else location.hash = 'kq=' + c.n;
  }
  function tick() {
    var c = S.cur; if (!c) return;
    var left = Math.ceil((c.end - Date.now()) / 1000); if (left <= 0) { submit(true); return; }
    var t = $('suTime'); if (!t) return;
    t.textContent = String(Math.floor(left / 60)).padStart(2, '0') + ':' + String(left % 60).padStart(2, '0'); t.classList.toggle('low', left <= 300);
    if (left === 300) say(P({ vi: 'Còn 5 phút.', en: '5 minutes left.' }));
  }
  function ask() {
    var ids = allIds(S.cur.n), m = ids.filter(function (id) { return !answered(id, S.cur.a); }).length, d = $('suDlg');
    d.innerHTML = '<h2 id="suDlgT">' + L({ vi: 'Nộp bài?', en: 'Submit your paper?' }) + '</h2><p>' + (m ? L({ vi: 'Còn ' + m + ' câu chưa làm xong. Nộp rồi thì không sửa được nữa.', en: m + ' question' + (m > 1 ? 's are' : ' is') + ' unfinished. You cannot change answers after submitting.' }) : L({ vi: 'Bạn đã làm hết các câu. Nộp rồi thì không sửa được nữa.', en: 'You have answered everything. You cannot change answers after submitting.' })) + '</p><div class="su-row"><button type="button" class="su-btn" data-act="close">' + P({ vi: 'Làm tiếp', en: 'Keep working' }) + '</button><button type="button" class="su-btn pri" data-act="submit2">' + P({ vi: 'Nộp bài', en: 'Submit' }) + '</button></div>';
    d.showModal();
  }

  /* ───────── Kết quả ───────── */
  function expl(id, ord, good) { var q = B[id]; return '<div class="su-exp"><p><b>' + (good ? P({ vi: 'Đúng.', en: 'Correct.' }) : P({ vi: 'Đáp án ', en: 'Answer: ' }) + LET[ord.indexOf(String(q.a))] + '.') + '</b> <span lang="vi">' + relet(q.e, ord) + '</span></p><p class="su-tip"><b>' + P({ vi: 'Mẹo nhớ', en: 'Memory tip' }) + '</b> <span lang="vi">' + esc(q.m) + '</span></p>' + (q.n ? '<p class="su-note" lang="vi">' + P({ vi: 'Lưu ý: ', en: 'Note: ' }) + relet(q.n, ord) + '</p>' : '') + '</div>'; }
  function scores(at) {
    var g = grade(at), row = function (t, v, m) { return '<div><dt>' + t + '</dt><dd><b>' + num(v) + '</b>/' + num(m) + '</dd></div>'; };
    return '<p class="su-total"><b>' + num(g.sum) + '</b><span>/10</span></p><p class="su-dim">' + (g.p3 ? L({ vi: 'Gồm ' + num(g.auto) + ' điểm máy chấm và ' + num(g.p3) + ' điểm tự chấm.', en: num(g.auto) + ' points marked automatically and ' + num(g.p3) + ' self-marked.' }) : L({ vi: 'Chưa có điểm tự luận. Hãy tự chấm Phần III ở cuối trang.', en: 'No written points yet. Mark Part III yourself at the bottom of the page.' })) + '</p><dl class="su-split">' + row(L({ vi: 'Đề cương', en: 'Study guide' }), g.dc, 7.5) + row(L({ vi: 'Câu mới', en: 'New questions' }), g.moi, 2.5) + '</dl><dl class="su-split sm">' + row(L({ vi: 'Phần I', en: 'Part I' }), g.p1, 4) + row(L({ vi: 'Phần II', en: 'Part II' }), g.p2, 3) + row(L({ vi: 'Phần III, tự chấm', en: 'Part III, self-marked' }), g.p3, 3) + '</dl>';
  }
  function result(n) {
    var at = S.last[n]; if (!at) return intro(n);
    var e = exam(n), g = grade(at), i = 0, m = Math.floor(at.used / 60), s = at.used % 60;
    var H = '<a class="su-back" href="#">' + L({ vi: '← Tất cả đề', en: '← All papers' }) + '</a><section class="su-result"><h1>' + L({ vi: 'Kết quả Đề ' + n, en: 'Paper ' + n + ' results' }) + '</h1><div id="suScore">' + scores(at) + '</div><p class="su-dim">' + (at.auto ? L({ vi: 'Hết giờ, bài được nộp tự động.', en: 'Time ran out, so the paper was submitted automatically.' }) + ' ' : '') + L({ vi: 'Thời gian làm: ' + m + ' phút ' + s + ' giây.', en: 'Time used: ' + m + ' min ' + s + ' s.' }) + '</p><div class="su-row">' + (g.wrong.length ? '<a class="su-btn pri" href="#sai=' + n + '">' + L({ vi: 'Làm lại câu sai (' + g.wrong.length + ')', en: 'Retry missed questions (' + g.wrong.length + ')' }) + '</a>' : '') + '<button type="button" class="su-btn" data-act="again" data-n="' + n + '">' + L({ vi: 'Làm lại cả đề', en: 'Retake the paper' }) + '</button></div></section>';
    var hd = function (id) { return '<p class="su-hd">' + badge(id) + '<span>' + num(g.items[id]) + ' ' + P({ vi: 'điểm', en: 'pts' }) + '</span></p>'; };
    H += '<h2>' + L({ vi: 'Phần I', en: 'Part I' }) + '</h2>' + e.p1.map(function (x) { i++; var v = at.a[x[0]], k = okTn(x[0], v); return '<article class="su-rv ' + (k ? 'ok' : 'no') + '">' + hd(x[0]) + tnBox(x[0], x[1], i, { name: 'r' + x[0], val: v, lock: 1 }) + (v == null ? '<p class="su-dim">' + L({ vi: 'Bạn chưa chọn đáp án.', en: 'Not answered.' }) + '</p>' : '') + expl(x[0], x[1], k) + '</article>'; }).join('');
    H += '<h2>' + L({ vi: 'Phần II', en: 'Part II' }) + '</h2>' + e.p2.map(function (id) { i++; return '<article class="su-rv ' + (nDs(id, at.a[id]) === 4 ? 'ok' : 'no') + '">' + hd(id) + dsBox(id, i, { name: 'r' + id, val: at.a[id], lock: 1 }) + '<p class="su-tip"><b>' + P({ vi: 'Mẹo nhớ', en: 'Memory tip' }) + '</b> <span lang="vi">' + esc(B[id].m) + '</span></p></article>'; }).join('');
    H += '<h2 id="tuCham">' + L({ vi: 'Phần III, bạn tự chấm', en: 'Part III, self-marked' }) + '</h2><p class="su-dim">' + L({ vi: 'So bài làm với gợi ý rồi đánh dấu những ý bạn đã viết được. Điểm cộng ngay vào tổng.', en: 'Compare your answer with the notes and tick each point you covered. Points are added to your total straight away.' }) + '</p>' + e.p3.map(function (id) {
      i++; var q = B[id], sf = (at.self || {})[id] || [], tot = q.r.reduce(function (t, x) { return t + x[1]; }, 0);
      return '<article class="su-rv">' + '<p class="su-hd">' + badge(id) + '<span data-p="' + id + '">' + num(g.items[id]) + '/' + num(tot) + ' ' + P({ vi: 'điểm tự chấm', en: 'pts, self-marked' }) + '</span></p><p class="su-tq"><b>' + L({ vi: 'Câu ' + i, en: 'Question ' + i }) + '</b> <span lang="vi">' + esc(q.q) + '</span></p><h3>' + L({ vi: 'Bài làm của bạn', en: 'Your answer' }) + '</h3><p class="su-mine" lang="vi">' + (at.a[id] && at.a[id].trim() ? esc(at.a[id]) : '<em>' + P({ vi: 'Bỏ trống', en: 'Left blank' }) + '</em>') + '</p><h3>' + L({ vi: 'Gợi ý trả lời', en: 'Model notes' }) + '</h3><ul class="su-hint" lang="vi">' + q.h.map(function (h) { return '<li>' + esc(h) + '</li>'; }).join('') + '</ul><fieldset class="su-rub"><legend>' + L({ vi: 'Thang điểm', en: 'Rubric' }) + '</legend>' + q.r.map(function (r, k) { return '<label><input type="checkbox" data-self="' + id + '" data-k="' + k + '"' + (sf[k] ? ' checked' : '') + '><span lang="vi">' + esc(r[0]) + (r[2] ? ' <em>' + P({ vi: 'Bắt buộc', en: 'Required' }) + '</em>' : '') + '</span><b>' + num(r[1]) + '</b></label>'; }).join('') + '</fieldset></article>';
    }).join('');
    return H;
  }

  /* ───────── Ôn tập và làm lại câu sai: cùng một bộ máy ─────────
     need: số lần đúng liên tiếp còn thiếu. Lần đầu đúng ngay → xong. Sai → phải đúng 2 lần liên tiếp. */
  function topicIds(t) { return Object.keys(B).filter(function (id) { return isDc(id) && B[id].t === t && B[id].k !== 'tl'; }); }
  function mkDrill(kind, k) {
    var all = kind === 'on' ? topicIds(k) : grade(S.last[k]).wrong, st = kind === 'on' ? S.on[k] : (S.last[k].re || null);
    if (!st) st = { q: kind === 'on' ? all.slice() : mix(all), need: {}, done: {} };
    st.q = st.q.filter(function (id) { return B[id]; });
    drill = { kind: kind, k: k, all: all, st: st, ord: {}, val: null, shown: false }; keep(); nextQ();
  }
  function keep() { if (drill.kind === 'on') S.on[drill.k] = drill.st; else S.last[drill.k].re = drill.st; save(); }
  function nextQ() { drill.val = null; drill.shown = false; var id = drill.st.q[0]; if (id && B[id].k === 'tn') drill.ord = mix(['0', '1', '2', '3']).join(''); }
  function check() {
    var d = drill, st = d.st, id = st.q[0], q = B[id], good = q.k === 'tn' ? okTn(id, d.val) : nDs(id, d.val) === 4;
    st.q.shift();
    if (good) { st.need[id] = (st.need[id] || 1) - 1; if (st.need[id] <= 0) { st.done[id] = 1; delete st.need[id]; } else st.q.splice(Math.min(4, st.q.length), 0, id); }
    else { st.need[id] = 2; delete st.done[id]; st.q.splice(Math.min(2, st.q.length), 0, id); }
    d.shown = id; d.good = good; keep();
    say(good ? P({ vi: 'Đúng.', en: 'Correct.' }) : P({ vi: 'Chưa đúng.', en: 'Incorrect.' })); paint(); var n = main.querySelector('[data-act="next"]'); if (n) { n.focus({ preventScroll: true }); n.scrollIntoView({ block: 'nearest' }); }
  }
  function drillView() {
    var d = drill, st = d.st, tot = d.all.length, dn = d.all.filter(function (id) { return st.done[id]; }).length, id = d.shown || st.q[0], back = d.kind === 'on' ? '#' : '#kq=' + d.k;
    var H = '<a class="su-back" href="' + back + '">' + (d.kind === 'on' ? L({ vi: '← Tất cả chủ đề', en: '← All topics' }) : L({ vi: '← Kết quả Đề ' + d.k, en: '← Paper ' + d.k + ' results' })) + '</a><h1 class="su-dt">' + (d.kind === 'on' ? '<span lang="vi">' + esc(D.topics[d.k]) + '</span>' : L({ vi: 'Làm lại câu sai, Đề ' + d.k, en: 'Missed questions, Paper ' + d.k })) + '</h1><p class="su-prog"><span class="su-bar" aria-hidden="true"><u style="width:' + (tot ? Math.round(dn / tot * 100) : 100) + '%"></u></span><span>' + L({ vi: 'Xong ' + dn + '/' + tot, en: dn + '/' + tot + ' done' }) + '</span></p>';
    if (!id) H += '<div class="su-fin"><h2>' + L({ vi: 'Bạn đã làm đúng hết ' + tot + ' câu.', en: 'You have answered all ' + tot + ' questions correctly.' }) + '</h2><div class="su-row"><button type="button" class="su-btn" data-act="redo">' + L({ vi: 'Làm lại từ đầu', en: 'Start over' }) + '</button><a class="su-btn pri" href="' + back + '">' + (d.kind === 'on' ? L({ vi: 'Chọn chủ đề khác', en: 'Choose another topic' }) : L({ vi: 'Về trang kết quả', en: 'Back to results' })) + '</a></div></div>';
    else {
      var q = B[id], nd = st.need[id], no = d.all.indexOf(id) + 1, o = { name: 'dr', val: d.val, lock: !!d.shown };
      H += '<form id="suDrill" class="' + (d.shown ? 'su-rv ' + (d.good ? 'ok' : 'no') : '') + '">' + (nd ? '<p class="su-need">' + (nd === 2 ? L({ vi: 'Câu này cần đúng 2 lần liên tiếp.', en: 'Get this one right twice in a row.' }) : L({ vi: 'Đúng thêm 1 lần nữa là xong câu này.', en: 'One more correct answer to finish this one.' })) + '</p>' : '') + (q.k === 'tn' ? tnBox(id, d.ord, no, o) : dsBox(id, no, o));
      if (d.shown) H += (q.k === 'tn' ? expl(id, d.ord, d.good) : '<p class="su-tip"><b>' + P({ vi: 'Mẹo nhớ', en: 'Memory tip' }) + '</b> <span lang="vi">' + esc(q.m) + '</span></p>') + '<button type="button" class="su-btn pri" data-act="next">' + L({ vi: 'Câu tiếp theo', en: 'Next question' }) + '</button>';
      else H += '<button type="submit" class="su-btn pri" id="suCheck"' + (ready() ? '' : ' disabled') + '>' + L({ vi: 'Kiểm tra', en: 'Check' }) + '</button>';
      H += '</form>';
    }
    if (d.kind === 'on') {
      var tl = Object.keys(B).filter(function (x) { return isDc(x) && B[x].t === d.k && B[x].k === 'tl'; });
      if (tl.length) H += '<section class="su-tl"><h2>' + L({ vi: 'Tự luận của chủ đề này', en: 'Written questions for this topic' }) + '</h2>' + tl.map(function (x) { return '<details><summary lang="vi">' + esc(B[x].q) + '</summary><ul class="su-hint" lang="vi">' + B[x].h.map(function (h) { return '<li>' + esc(h) + '</li>'; }).join('') + '</ul></details>'; }).join('') + '</section>';
    }
    return H;
  }
  function ready() { var d = drill, id = d.st.q[0]; return B[id].k === 'tn' ? d.val != null : !!d.val && [0, 1, 2, 3].every(function (i) { return d.val[i] != null; }); }

  /* ───────── Điều hướng ───────── */
  function paint() { main.innerHTML = view === 'home' ? home() : view[0] === 'ds' ? window.SU10DS.render(view[1]) : view[0] === 'de' ? (S.cur && S.cur.n === view[1] ? doing(view[1]) : intro(view[1])) : view[0] === 'kq' ? result(view[1]) : drillView(); }
  function render(top) {
    var dsMode = window.SU10DS ? window.SU10DS.parseHash(location.hash) : null;
    var m = dsMode ? null : /^#(de|kq|sai|on)=(\d+)$/.exec(location.hash), n = m ? +m[2] : 0; clearInterval(timer);
    if (S.cur && Date.now() >= S.cur.end) { submit(true); return; }
    if (m && (n < 1 || n > (m[1] === 'on' ? 6 : 10))) m = null;
    view = dsMode ? ['ds', dsMode] : m ? [m[1], n] : 'home'; if (m && m[1] === 'sai' && !S.last[n]) view = ['kq', n];
    if (view[0] === 'on' || view[0] === 'sai') { if (!drill || drill.kind !== view[0] || drill.k !== n) mkDrill(view[0], n); } else drill = null;
    var live = view[0] === 'de' && S.cur && S.cur.n === n;
    var dsPrac = view[0] === 'ds' && view[1] !== 'hub';
    root.classList.toggle('hl-off', !!live); document.body.classList.toggle('su-doing', !!live); document.body.classList.toggle('su-ds-prac', !!dsPrac);
    paint(); if (live) { count(); tick(); timer = setInterval(tick, 500); }
    else if (S.cur) timer = setInterval(tick, 1000); // đang ở trang khác mà hết giờ vẫn tự nộp
    document.querySelectorAll('.u-lang button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.l === E.mode)); });
    document.title = (view === 'home' ? '' : view[0] === 'ds' ? window.SU10DS.titleFor(view[1]) + ' · ' : view[0] === 'on' ? P({ vi: 'Ôn chủ đề ' + n, en: 'Topic ' + n + ' review' }) + ' · ' : P({ vi: 'Đề ' + n, en: 'Paper ' + n }) + ' · ') + P({ vi: 'Lịch sử 10', en: 'History 10' }) + ' · Heliora';
    if (top) { window.scrollTo(0, 0); main.focus({ preventScroll: true }); }
  }
  main.addEventListener('click', function (ev) {
    if (window.SU10DS && window.SU10DS.handleClick(ev, paint)) return;
    var q = ev.target.closest('[data-q]'); if (q) { ev.preventDefault(); var box = $('q' + q.dataset.q); box.scrollIntoView({ block: 'start' }); var f = box.querySelector('input:checked,input,textarea'); if (f) f.focus({ preventScroll: true }); return; }
    var b = ev.target.closest('[data-act]'); if (!b) return; var a = b.dataset.act;
    if (a === 'start') start(+b.dataset.n); else if (a === 'submit') ask();
    else if (a === 'again') location.hash = 'de=' + b.dataset.n;
    else if (a === 'next') { nextQ(); paint(); window.scrollTo(0, 0); var i = main.querySelector('#suDrill input'); if (i) i.focus({ preventScroll: true }); }
    else if (a === 'redo') { if (drill.kind === 'on') delete S.on[drill.k]; else delete S.last[drill.k].re; mkDrill(drill.kind, drill.k); paint(); window.scrollTo(0, 0); }
  });
  $('suDlg').addEventListener('click', function (ev) { if (window.SU10DS && window.SU10DS.handleClick(ev, paint)) return; var b = ev.target.closest('[data-act]'); if (!b) return; $('suDlg').close(); if (b.dataset.act === 'submit2') submit(false); });
  main.addEventListener('change', function (ev) {
    if (window.SU10DS && window.SU10DS.handleChange(ev)) return;
    var t = ev.target;
    if (t.dataset.self) { var at = S.last[view[1]], id = t.dataset.self; at.self = at.self || {}; (at.self[id] = at.self[id] || [])[+t.dataset.k] = t.checked ? 1 : 0; var g = grade(at); S.best[at.n] = Math.max(S.best[at.n] || 0, g.sum); save(); log(at, g.sum); $('suScore').innerHTML = scores(at); main.querySelector('[data-p="' + id + '"]').textContent = num(g.items[id]) + '/' + num(isDc(id) ? 2 : 1) + ' ' + P({ vi: 'điểm tự chấm', en: 'pts, self-marked' }); say(P({ vi: 'Tổng ' + num(g.sum) + ' điểm', en: 'Total ' + num(g.sum) + ' points' })); return; }
    if (t.type !== 'radio') return;
    var qid = t.closest('[data-id]').dataset.id, i = t.dataset.i;
    if (drill) { if (i == null) drill.val = +t.value; else (drill.val = drill.val || [null, null, null, null])[+i] = +t.value; $('suCheck').disabled = !ready(); return; }
    if (!S.cur) return;
    if (i == null) S.cur.a[qid] = +t.value; else (S.cur.a[qid] = S.cur.a[qid] || [null, null, null, null])[+i] = +t.value;
    save(); count();
  });
  main.addEventListener('input', function (ev) { var t = ev.target; if (t.tagName !== 'TEXTAREA' || !S.cur) return; S.cur.a[t.dataset.id] = t.value; save(); count(); });
  main.addEventListener('submit', function (ev) { if (window.SU10DS && window.SU10DS.handleSubmit(ev, paint)) return; ev.preventDefault(); if (drill && !drill.shown && ready()) check(); });
  document.querySelector('.u-lang').addEventListener('click', function (ev) { var b = ev.target.closest('button'); if (b) E.set(b.dataset.l); });
  document.addEventListener('visibilitychange', function () { if (!document.hidden && S.cur) tick(); });
  window.addEventListener('storage', function (ev) { if (ev.key === KEY) { S = load(); drill = null; render(); } }); // mở hai thẻ: luôn theo bản mới nhất
  window.addEventListener('hashchange', function () { render(true); });
  E.onChange(function () { render(); });
  render();
})();
