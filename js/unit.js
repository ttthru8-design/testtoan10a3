/* Heliora — Bài học theo chương (bai-hoc.html?mon=math, bai-hoc.html?chuong=math.c6)
   Chỉ đọc nội dung ĐÃ CÔNG BỐ qua hàm content_published trên máy chủ. Câu dùng cho đề kiểm tra không bao giờ tới đây.
   Kết quả luyện tập lưu trong trình duyệt (hl_unit_v1), không gửi đi đâu. */
(function () {
  'use strict';
  var E = window.EduLang, C = window.Cosmos, Cur = window.HelioraCurriculum, CFG = window.EDUSTUDIO_CLOUD_CONFIG, box = document.getElementById('un');
  var L = function (vi, en, h) { return E.L({ vi: vi, en: en }, h); };
  var esc = function (v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var q = new URLSearchParams(location.search), unit = Cur.get(q.get('chuong') || ''), subject = unit ? unit.subject : C.by(q.get('mon')) ? q.get('mon') : 'math';
  var KEY = 'hl_unit_v1', all = {}, items = null, open = {}, steps = {}, pick = {};
  try { all = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { }
  var mine = unit ? all[unit.id] = all[unit.id] || {} : {};
  function save() { try { localStorage.setItem(KEY, JSON.stringify(all)); } catch (e) { } }

  function ask(id, select) {
    return fetch(CFG.supabaseUrl + '/rest/v1/rpc/content_published?p_unit=' + encodeURIComponent(id) + (select ? '&select=' + select : ''), { headers: { apikey: CFG.supabaseAnonKey } })
      .then(function (r) { if (!r.ok) throw Error(r.status); return r.json(); });
  }
  var text = function (s) { return esc(s).replace(/\n/g, '<br>'); }; // chỉ đổi xuống dòng ở phần chữ: nét vẽ của KaTeX cũng có xuống dòng
  function rich(s) {
    return String(s == null ? '' : s).split(/\n{2,}/).map(function (p) {
      var out = '', last = 0, re = /\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g, m;
      while ((m = re.exec(p))) { out += text(p.slice(last, m.index)); try { out += katex.renderToString(m[1] || m[2], { displayMode: !!m[1], throwOnError: true }); } catch (e) { out += '<code>' + esc(m[1] || m[2]) + '</code>'; } last = re.lastIndex; }
      return '<p>' + out + text(p.slice(last)) + '</p>';
    }).join('');
  }
  function media(d) {
    return (d.assets || []).map(function (a) {
      var u = CFG.supabaseUrl + '/storage/v1/object/public/content-media/' + String(a.name).split('/').map(encodeURIComponent).join('/');
      return /\.(mp3|ogg)$/.test(a.name) ? '<audio controls preload="none" src="' + esc(u) + '"></audio>' : '<img loading="lazy" src="' + esc(u) + '" alt="' + esc(a.alt) + '">'; }).join('');
  }

  /* ---------- Danh sách chương ---------- */
  function unitNo(u) { return u.id.split('.')[1].replace(/\D/g, ''); }
  function unitWord(s) { return s === 'english' ? 'Unit' : s === 'literature' ? L('Bài', 'Unit') : s === 'history' ? L('Chủ đề', 'Topic') : L('Chương', 'Chapter'); }
  function index(counts) {
    document.title = L('Bài học theo chương', 'Lessons by chapter') + ' · Heliora';
    var s = C.by(subject), us = Cur.bySubject(subject), h = '<header class="un-h"><h1>' + L('Bài học theo chương', 'Lessons by chapter', true) + '</h1></header><nav class="un-subs" aria-label="' + L('Chọn môn', 'Choose a subject') + '">' +
      C.subjects.map(function (x) { return '<a href="?mon=' + x.id + '" style="--c:' + x.c + '"' + (x.id === subject ? ' aria-current="page"' : '') + '>' + L(x.t.vi, x.t.en) + '</a>'; }).join('') + '</nav>';
    if (!counts) h += '<p class="un-note">' + L('Đang xem chương nào đã có bài…', 'Checking which chapters are ready…') + '</p>';
    else {
      var has = us.filter(function (u) { return counts[u.id] > 0; }), not = us.filter(function (u) { return counts[u.id] === 0; }), bad = us.filter(function (u) { return counts[u.id] == null; });
      if (has.length) h += '<ul class="rows un-list" style="--c:' + s.c + '">' + has.map(function (u) {
        var done = Object.keys(all[u.id] || {}).length; return '<li><a href="?chuong=' + u.id + '"><span>' + unitWord(subject) + ' ' + unitNo(u) + '. ' + esc(u.title) + '</span><small>' + (done ? L('Đã làm ' + done + ' câu', done + ' answered') : L(counts[u.id] + ' mục', counts[u.id] + ' items')) + '</small></a></li>'; }).join('') + '</ul>';
      if (bad.length) h += '<p class="un-note">' + L('Không kết nối được máy chủ nên chưa biết chương nào đã có bài.', 'Could not reach the server, so we can’t tell which chapters are ready.') + ' <button type="button" class="b2" data-un="reload">' + L('Thử lại', 'Try again') + '</button></p>';
      if (not.length) h += '<section class="un-soon"><h2>' + (has.length ? L('Chưa có bài', 'Not ready yet') : L('Môn này chưa có bài học theo chương', 'No chapter lessons for this subject yet')) + '</h2><ul>' + not.map(function (u) { return '<li>' + unitWord(subject) + ' ' + unitNo(u) + '. ' + esc(u.title) + '</li>'; }).join('') + '</ul><p><a class="b2" href="mon-hoc.html#' + subject + '">' + L('Xem đề và mô phỏng của môn này', 'See papers and simulations for this subject') + '</a></p></section>';
    }
    box.innerHTML = h;
  }
  function loadIndex() {
    index(null); var n = {}, us = Cur.bySubject(subject);
    Promise.all(us.map(function (u) { return ask(u.id, 'type').then(function (a) { n[u.id] = a.length; }, function () { n[u.id] = null; }); })).then(function () { items = n; index(n); });
  }

  /* ---------- Một chương ---------- */
  var GRADED = { mcq: 1, true_false: 1, short_answer: 1 }, LEVEL = { 'nhan-biet': ['Nhận biết', 'Recall'], 'thong-hieu': ['Thông hiểu', 'Understand'], 'van-dung': ['Vận dụng', 'Apply'], 'van-dung-cao': ['Vận dụng cao', 'Advanced'] };
  function topics() {
    var map = [], by = {}; items.slice().sort(function (a, b) { return (a.type === 'lesson' ? 0 : 1) - (b.type === 'lesson' ? 0 : 1) || (a.item_id < b.item_id ? -1 : 1); }).forEach(function (i) {
      var k = i.data.topic || L('Nội dung chung', 'General'); if (!by[k]) { by[k] = { name: k, list: [] }; map.push(by[k]); } by[k].list.push(i); }); return map;
  }
  function rec(i) { var r = mine[i.item_id]; return r && r.v === i.version ? r : null; } // nội dung đổi bản thì câu trả lời cũ không còn giá trị
  function num(s) { s = String(s).trim().replace(/\s+/g, '').replace(/[−–]/g, '-').replace(/,/g, '.'); var m = /^(-?\d+(?:\.\d+)?)(?:\/(\d+(?:\.\d+)?))?$/.exec(s); return m && +m[2] !== 0 ? +m[1] / (m[2] ? +m[2] : 1) : null; }
  function same(a, b) { a = String(a).replace(/\$/g, ''); b = String(b).replace(/\$/g, ''); var x = num(a), y = num(b); return x != null && y != null ? Math.abs(x - y) < 1e-9 : a.trim().toLowerCase().replace(/\s+/g, ' ') === b.trim().toLowerCase().replace(/\s+/g, ' '); }
  function sol(i, label) { var b = i.data.body; return b.solution ? '<div class="un-sol"><h4>' + (label || L('Lời giải', 'Solution')) + '</h4>' + rich(b.solution) + '</div>' : ''; }

  function question(i, n) {
    var b = i.data.body, r = rec(i), id = esc(i.item_id), p = pick[i.item_id] || {}, lv = LEVEL[i.data.difficulty], h = '<article class="un-q' + (r ? r.ok ? ' ok' : ' no' : '') + '" id="q-' + id + '" tabindex="-1"><div class="un-qh"><b>' + L('Câu ', 'Question ') + n + '</b>' + (lv ? '<span>' + L(lv[0], lv[1]) + '</span>' : '') + '</div>' + rich(b.question) + media(i.data);
    if (i.type === 'mcq') h += '<div class="un-opts" role="group" aria-label="' + L('Phương án', 'Options') + '">' + Object.keys(b.options).sort().map(function (k) {
      var c = r ? k === b.answer ? ' right' : k === r.a ? ' wrong' : '' : ''; return '<button type="button" class="un-o' + c + '" data-un="mcq" data-id="' + id + '" data-k="' + esc(k) + '"' + (r ? ' disabled' : '') + '><b>' + esc(k) + '</b><span>' + rich(b.options[k]) + '</span>' + (c === ' right' ? '<em>' + L('Đáp án đúng', 'Correct') + '</em>' : c ? '<em>' + L('Bạn chọn', 'Your choice') + '</em>' : '') + '</button>'; }).join('') + '</div>';
    if (i.type === 'true_false') {
      h += '<ol class="un-tf">' + b.statements.map(function (s, k) { var v = r ? r.a[k] : p[k], good = r && v === s.answer; return '<li><div>' + rich(s.text) + '</div><div class="un-tfb" role="group" aria-label="' + L('Ý ', 'Statement ') + 'abcd'[k] + '">' + [true, false].map(function (x) {
        return '<button type="button" data-un="tf" data-id="' + id + '" data-k="' + k + '" data-v="' + (x ? 1 : 0) + '" aria-pressed="' + (v === x) + '"' + (r ? ' disabled' : '') + '>' + (x ? L('Đúng', 'True') : L('Sai', 'False')) + '</button>'; }).join('') + '</div>' + (r ? '<p class="' + (good ? 'g' : 'w') + '">' + (good ? L('Bạn trả lời đúng', 'You were right') : L('Chưa đúng, ý này ' + (s.answer ? 'đúng' : 'sai'), 'Not right, this one is ' + (s.answer ? 'true' : 'false'))) + '</p>' : '') + '</li>'; }).join('') + '</ol>';
      if (!r) h += '<button type="button" class="b2" data-un="tfdone" data-id="' + id + '"' + (Object.keys(p).length < b.statements.length ? ' disabled' : '') + '>' + L('Kiểm tra', 'Check') + '</button>';
    }
    if (i.type === 'short_answer') h += r ? '<p class="un-ans">' + L('Bạn trả lời: ', 'Your answer: ') + '<b>' + esc(r.a) + '</b>. ' + (r.ok ? L('Đúng.', 'Correct.') : L('Chưa đúng. Đáp án là ', 'Not right. The answer is ') + '<b>' + esc(b.answer) + '</b>.') + '</p>' :
      '<form class="un-sa" data-id="' + id + '"><label for="a-' + id + '">' + L('Câu trả lời', 'Your answer') + '</label><input id="a-' + id + '" name="a" autocomplete="off" inputmode="text" maxlength="60" value="' + esc(p.t || '') + '"><button class="b2">' + L('Kiểm tra', 'Check') + '</button></form>';
    if (i.type === 'essay') h += open[i.item_id] ? sol(i) : '<p class="un-dim">' + L('Làm ra giấy trước, rồi so với lời giải.', 'Write it out on paper first, then compare.') + '</p><button type="button" class="b2" data-un="open" data-id="' + id + '">' + L('Xem lời giải', 'Show the solution') + '</button>';
    if (r) h += '<p class="un-res" role="status">' + (r.ok ? L('Chính xác.', 'Correct.') : L('Chưa đúng. Đọc lời giải rồi làm lại câu này nhé.', 'Not quite. Read the solution, then try again.')) + '</p>' + sol(i) + (r.ok ? '' : '<button type="button" class="b2" data-un="again" data-id="' + id + '">' + L('Làm lại câu này', 'Try this again') + '</button>');
    return h + '</article>';
  }
  function example(i) {
    var b = i.data.body, n = (b.steps || []).length, k = Math.min(steps[i.item_id] || 0, n), id = esc(i.item_id);
    return '<article class="un-ex" id="q-' + id + '" tabindex="-1"><h4>' + esc(b.title || L('Ví dụ', 'Example')) + '</h4>' + rich(b.question) + media(i.data) + (k ? '<ol class="un-steps">' + b.steps.slice(0, k).map(function (s) { return '<li>' + rich(s) + '</li>'; }).join('') + '</ol>' : '') +
      (k < n ? '<p class="un-btns"><button type="button" class="b2" data-un="step" data-id="' + id + '">' + (k ? L('Bước tiếp theo', 'Next step') : L('Xem bước 1', 'Show step 1')) + '</button><button type="button" class="un-link" data-un="steps" data-id="' + id + '">' + L('Hiện cả ' + n + ' bước', 'Show all ' + n + ' steps') + '</button></p>' : sol(i)) + '</article>';
  }
  function body(i) { var b = i.data.body; return (b.title ? '<h3>' + esc(b.title) + '</h3>' : '') + rich(b.content) + media(i.data); }
  function score(t) { var g = t.list.filter(function (i) { return GRADED[i.type]; }), d = g.filter(rec); return { all: g.length, done: d.length, ok: d.filter(function (i) { return rec(i).ok; }).length }; }
  function scoreText(s) { return s.all ? s.done ? L('Đúng ' + s.ok + '/' + s.done + ', còn ' + (s.all - s.done) + ' câu', s.ok + '/' + s.done + ' right, ' + (s.all - s.done) + ' left') : L(s.all + ' câu luyện', s.all + ' questions') : ''; }
  function topic(t, n) {
    var of = function () { var a = [].slice.call(arguments); return t.list.filter(function (i) { return a.indexOf(i.type) >= 0; }); };
    var les = of('lesson', 'reading'), key = of('concept', 'formula'), ex = of('worked_example'), qs = of('mcq', 'true_false', 'short_answer', 'essay'), s = score(t), wrong = s.done - s.ok;
    return '<section class="un-t" id="t' + (n + 1) + '" tabindex="-1"><h2>' + esc(t.name) + '</h2>' + les.map(function (i) { return '<div class="un-les">' + body(i) + '</div>'; }).join('') +
      (key.length ? '<div class="un-keys">' + key.map(function (i) { return '<details' + (open[i.item_id] ? ' open' : '') + ' data-id="' + esc(i.item_id) + '"><summary>' + esc(i.data.body.title || L('Ghi nhớ', 'Key point')) + '</summary><div>' + rich(i.data.body.content) + media(i.data) + '</div></details>'; }).join('') + '</div>' : '') +
      (ex.length ? '<h3 class="un-sub">' + L('Ví dụ giải từng bước', 'Worked examples') + '</h3>' + ex.map(example).join('') : '') +
      (qs.length ? '<div class="un-ph"><h3 class="un-sub">' + L('Luyện tập', 'Practice') + '</h3><p data-sc="' + n + '">' + scoreText(s) + '</p></div>' + qs.map(function (i, k) { return question(i, k + 1); }).join('') + '<p data-wr="' + n + '">' + wrongBtn(n, wrong) + '</p>' : '') + '</section>';
  }
  function wrongBtn(n, k) { return k ? '<button type="button" class="b2" data-un="retry" data-k="' + n + '">' + L('Làm lại ' + k + ' câu sai', 'Retry ' + k + ' missed') + '</button>' : ''; }
  function page() {
    var s = C.by(unit.subject), ts = topics(), us = Cur.bySubject(unit.subject); document.title = unit.title + ' · Heliora'; box.style.setProperty('--c', s.c);
    if (!ts.length) { box.innerHTML = '<header class="un-h"><p><a href="?mon=' + subject + '">' + L(s.t.vi, s.t.en) + '</a></p><h1>' + esc(unit.title) + '</h1></header><p class="un-note">' + L('Chương này chưa có bài nào được công bố.', 'Nothing has been published for this chapter yet.') + '</p><p><a class="b2" href="mon-hoc.html#' + subject + '">' + L('Xem đề và mô phỏng của môn này', 'See papers and simulations for this subject') + '</a></p>'; return; }
    box.innerHTML = '<header class="un-h"><p><a href="?mon=' + subject + '">' + L(s.t.vi, s.t.en) + '</a> · ' + unitWord(subject) + ' ' + unitNo(unit) + (unit.lessons ? ' · ' + esc(unit.lessons) : '') + '</p><h1>' + esc(unit.title) + '</h1></header>' +
      '<div class="un-cols"><nav class="un-nav" aria-label="' + L('Mục trong chương', 'In this chapter') + '"><ol>' + ts.map(function (t, n) { return '<li><a href="#t' + (n + 1) + '">' + esc(t.name) + '<small data-sc="' + n + '">' + scoreText(score(t)) + '</small></a></li>'; }).join('') + '</ol></nav><div class="un-main">' + ts.map(topic).join('') +
      '<p class="un-src">' + L('Heliora soạn bài này có dùng AI hỗ trợ, quản trị viên duyệt trước khi công bố. Thấy chỗ nào sai, bạn báo qua liên hệ ở cuối trang nhé.', 'Heliora wrote this with AI help and an administrator approved it before publishing. If you spot a mistake, please use the contacts at the bottom of the page.') + '</p></div></div>';
    watch();
  }
  function find(id) { return items.filter(function (i) { return i.item_id === id; })[0]; }
  function refresh(id, focus) { // chỉ vẽ lại đúng một thẻ, giữ chỗ đang cuộn
    var i = find(id), old = document.getElementById('q-' + id); if (!i || !old) return; var n = document.createElement('div');
    if (i.type === 'worked_example') n.innerHTML = example(i); else n.innerHTML = question(i, +old.querySelector('.un-qh b').textContent.replace(/\D/g, ''));
    var el = n.firstChild; old.replaceWith(el); var f = focus && el.querySelector(focus); (f || el).focus({ preventScroll: true });
    topics().forEach(function (t, k) { var s = score(t); box.querySelectorAll('[data-sc="' + k + '"]').forEach(function (x) { x.textContent = scoreText(s); }); var w = box.querySelector('[data-wr="' + k + '"]'); if (w) w.innerHTML = wrongBtn(k, s.done - s.ok); });
  }
  function answer(i, a, ok) { mine[i.item_id] = { v: i.version, a: a, ok: ok }; delete pick[i.item_id]; save(); refresh(i.item_id, '.un-res'); }
  box.addEventListener('click', function (e) {
    var b = e.target.closest('[data-un]'); if (!b || b.disabled) return; var a = b.dataset.un, id = b.dataset.id, i = id && find(id);
    if (a === 'reload') return start();
    if (a === 'mcq') return answer(i, b.dataset.k, b.dataset.k === i.data.body.answer);
    if (a === 'tf') { (pick[id] = pick[id] || {})[b.dataset.k] = b.dataset.v === '1'; return refresh(id, '[data-k="' + b.dataset.k + '"][data-v="' + b.dataset.v + '"]'); }
    if (a === 'tfdone') { var st = i.data.body.statements, got = st.map(function (s, k) { return pick[id][k]; }); return answer(i, got, st.every(function (s, k) { return s.answer === got[k]; })); }
    if (a === 'open') { open[id] = 1; return refresh(id); }
    if (a === 'again') { delete mine[id]; save(); return refresh(id); }
    if (a === 'step') { steps[id] = (steps[id] || 0) + 1; return refresh(id, '[data-un=step]'); }
    if (a === 'steps') { steps[id] = 99; return refresh(id); }
    if (a === 'retry') { var w = topics()[+b.dataset.k].list.filter(function (x) { var r = rec(x); return r && !r.ok; }); w.forEach(function (x) { delete mine[x.item_id]; }); save(); w.slice().reverse().forEach(function (x) { refresh(x.item_id); }); var f = document.getElementById('q-' + w[0].item_id); f.scrollIntoView({ block: 'center' }); }
  });
  box.addEventListener('submit', function (e) { var f = e.target.closest('.un-sa'); if (!f) return; e.preventDefault(); var v = f.a.value.trim(), i = find(f.dataset.id); if (!v) return f.a.focus(); var b = i.data.body; answer(i, v, [b.answer].concat(b.accept || []).some(function (x) { return same(v, x); })); });
  box.addEventListener('input', function (e) { var f = e.target.closest('.un-sa'); if (f) pick[f.dataset.id] = { t: e.target.value }; });
  box.addEventListener('toggle', function (e) { if (e.target.dataset && e.target.dataset.id) { if (e.target.open) open[e.target.dataset.id] = 1; else delete open[e.target.dataset.id]; } }, true);
  var io;
  function watch() { if (io) io.disconnect(); io = new IntersectionObserver(function (es) { es.forEach(function (x) { if (x.isIntersecting) box.querySelectorAll('.un-nav a').forEach(function (a) { if (a.hash === '#' + x.target.id) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); }); }); }, { rootMargin: '-20% 0px -70% 0px' }); box.querySelectorAll('.un-t').forEach(function (t) { io.observe(t); }); }
  function start() {
    if (!unit) return loadIndex();
    ask(unit.id).then(function (a) { items = a; page(); if (/^#t\d+$/.test(location.hash)) { var t = document.querySelector(location.hash); if (t) t.scrollIntoView(); } }, function () {
      box.innerHTML = '<header class="un-h"><h1>' + esc(unit.title) + '</h1></header><p class="un-note">' + L('Không tải được bài học. Kiểm tra mạng rồi thử lại.', 'The lesson could not load. Check your connection and try again.') + ' <button type="button" class="b2" data-un="reload">' + L('Thử lại', 'Try again') + '</button></p>'; });
  }
  E.onChange(function () { if (!unit) index(items); else if (items) page(); });
  start();
})();
