/* Heliora — Kho nội dung: một thẻ trong Bảng quản trị. admin-studio.js chỉ tải tệp này khi quản trị viên mở thẻ.
   Mọi quyền do máy chủ quyết định (docs/heliora-academy/sql/phase-1.sql); giao diện chỉ hiện đúng câu trả lời của máy chủ. */
(function () {
  'use strict';
  var Cur = window.HelioraCurriculum, Check = window.HelioraContentCheck;
  var L = function (vi, en) { return window.EduLang && window.EduLang.mode === 'en' ? en : vi; };
  var esc = function (v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var SUBJECT = { math: ['Toán', 'Maths'], physics: ['Vật lí', 'Physics'], chemistry: ['Hoá học', 'Chemistry'], biology: ['Sinh học', 'Biology'], english: ['Tiếng Anh', 'English'], literature: ['Ngữ văn', 'Literature'], history: ['Lịch sử', 'History'] };
  var STATUS = { in_review: ['Chờ duyệt', 'In review', 'wait'], changes_requested: ['Cần sửa', 'Changes requested', 'bad'], approved: ['Đã duyệt, chưa công bố', 'Approved, not live', 'ok'], published: ['Từng công bố', 'Published', 'ok'], rejected: ['Từ chối', 'Rejected', 'bad'] };
  var TYPE = { lesson: ['Bài học', 'Lesson'], concept: ['Khái niệm', 'Concept'], formula: ['Công thức', 'Formula'], worked_example: ['Ví dụ giải mẫu', 'Worked example'], mcq: ['Trắc nghiệm', 'Multiple choice'], true_false: ['Đúng/Sai', 'True/False'], short_answer: ['Trả lời ngắn', 'Short answer'], essay: ['Tự luận', 'Essay'], rubric: ['Thang chấm', 'Rubric'], reading: ['Đọc', 'Reading'], listening: ['Nghe', 'Listening'], speaking: ['Nói', 'Speaking'], vocabulary: ['Từ vựng', 'Vocabulary'], timeline: ['Dòng thời gian', 'Timeline'], map: ['Bản đồ', 'Map'], simulation_config: ['Mô phỏng', 'Simulation'], flashcard_set: ['Thẻ ghi nhớ', 'Flashcards'], exam: ['Đề', 'Exam'] };
  var LEVEL = { 'nhan-biet': ['Nhận biết', 'Recall'], 'thong-hieu': ['Thông hiểu', 'Understanding'], 'van-dung': ['Vận dụng', 'Application'], 'van-dung-cao': ['Vận dụng cao', 'Advanced'] };
  var SCOPE = { verified: ['Đã đối chiếu nguồn', 'Checked against a source'], inferred: ['Suy ra, chưa đối chiếu', 'Inferred, not checked'], enrichment: ['Mở rộng', 'Enrichment'], needs_confirmation: ['Cần giáo viên xác nhận', 'Needs a teacher to confirm'] };
  var ACTION = { import: ['Nhập', 'Imported'], approved: ['Duyệt', 'Approved'], rejected: ['Từ chối', 'Rejected'], changes_requested: ['Yêu cầu sửa', 'Changes requested'], published: ['Công bố', 'Published'], rollback: ['Quay lại bản', 'Rolled back to'], unpublished: ['Gỡ xuống', 'Unpublished'] };
  var ERR = {
    not_admin: ['Máy chủ từ chối: tài khoản này không phải quản trị viên.', 'The server refused: this account is not an admin.'],
    pack_exists: ['Gói này (cùng mã, cùng phiên bản) đã nhập rồi. Muốn nhập bản sửa, hãy tăng pack_version.', 'This pack version was already imported. Raise pack_version to import a revision.'],
    duplicate_content: ['Có mục trùng hẳn nội dung với mục đã có.', 'An item has the same content as an existing one.'],
    not_approved: ['Có mục chưa được duyệt nên chưa công bố mục nào.', 'Some items are not approved, so nothing was published.'],
    scope_unconfirmed: ['Có mục còn nhãn "Cần giáo viên xác nhận" nên chưa duyệt được.', 'Some items still need a teacher to confirm their scope.'],
    note_required: ['Hãy ghi lí do.', 'Write a reason.'], bad_selection: ['Danh sách đã thay đổi. Hãy tải lại rồi chọn lại.', 'The list has changed. Reload and select again.'],
    version_never_published: ['Chỉ quay lại được bản từng công bố.', 'Only a version that was published before can be restored.'], item_changed_kind: ['Một mục đổi loại, đơn vị hoặc mục đích. Hãy dùng mã mới.', 'An item changed its type, unit or usage. Give it a new id.'],
    pack_too_big: ['Gói quá lớn (tối đa 200 mục, 3 MB chưa kể tệp).', 'The pack is too big (200 items, 3 MB without media).']
  };
  var T = function (m, k) { var v = m[k]; return v ? L(v[0], v[1]) : String(k || ''); };
  var st = { ready: null, overview: [], batches: [], rows: [], total: 0, offset: 0, sel: new Set(), open: null, history: null, pack: null, report: null, busy: '', msg: null, confirm: '', note: '', f: { subject: '', semester: '', unit: '', status: 'in_review', batch: '' } };
  var root = null, seq = 0;

  function client() { return window.CloudAuth && window.CloudAuth.getClient ? window.CloudAuth.getClient() : null; }
  async function rpc(name, args) {
    var c = client(); if (!c) throw { text: L('Chưa kết nối được máy chủ.', 'Not connected to the server.') };
    var r = await c.rpc(name, args || {});
    if (r.error) { var e = r.error, known = Object.keys(ERR).find(function (k) { return String(e.message || '').indexOf(k) >= 0; }); throw { missing: e.code === 'PGRST202' || e.code === '42883', text: known ? T(ERR, known) + (e.details ? ' (' + e.details + ')' : '') : L('Máy chủ báo lỗi: ', 'Server error: ') + (e.message || e.code || '?') + (e.details ? ' (' + e.details + ')' : '') }; }
    return r.data;
  }
  function say(kind, text) { st.msg = text ? { kind: kind, text: text } : null; }
  function textOf(e) { return e && e.text || e && e.message || L('Lỗi không rõ.', 'Unknown error.'); }

  // ---------- Dữ liệu ----------
  async function load(keep) {
    var me = ++seq; st.busy = 'load'; if (!keep) { st.sel.clear(); st.open = null; st.history = null; st.confirm = ''; } draw();
    try {
      var f = st.f, r = await Promise.all([rpc('content_overview'), rpc('content_batch_list'), rpc('content_list', { p_subject: f.subject || null, p_semester: f.semester ? +f.semester : null, p_unit: f.unit || null, p_status: f.status || null, p_batch: f.batch ? +f.batch : null, p_offset: st.offset })]);
      if (me !== seq) return;
      st.overview = r[0] || []; st.batches = r[1] || []; st.rows = r[2] || []; st.total = st.rows.length ? +st.rows[0].total : 0; st.ready = true;
      if (st.open && !row(st.open)) { st.open = null; st.history = null; }
    } catch (e) { if (me !== seq) return; st.ready = false; st.missing = !!e.missing; if (!e.missing) say('bad', textOf(e)); }
    st.busy = ''; draw();
  }
  function row(id) { return st.rows.find(function (r) { return String(r.version_id) === String(id); }); }
  async function act(name, args, done) {
    if (st.busy) return; st.busy = name; say(); draw();
    try { var r = await rpc(name, args); st.confirm = ''; st.note = ''; st.sel.clear(); say('ok', typeof done === 'function' ? done(r) : done); st.busy = ''; var open = st.open; await load(true); if (open && row(open)) show(open); }
    catch (e) { st.busy = ''; say('bad', textOf(e)); draw(); }
  }
  async function show(id) {
    st.open = id; st.history = null; draw(); var r = row(id); if (!r) return;
    try { var h = await rpc('content_history', { p_item: r.item_id }); if (st.open === id) { st.history = h || []; draw(); } } catch (e) { if (st.open === id) { st.history = []; say('bad', textOf(e)); draw(); } }
  }

  // ---------- Nhập gói ----------
  async function hex(u) { var d = await crypto.subtle.digest('SHA-256', u); return Array.from(new Uint8Array(d), function (b) { return b.toString(16).padStart(2, '0'); }).join(''); }
  // Danh mục câu cũ để dò trùng; chỉ tải khi kiểm gói.
  function oldBank() { return window.SOLUTION_MANIFEST ? Promise.resolve() : new Promise(function (ok) { var n = document.createElement('script'); n.src = 'data/solution-manifest.js?v=2'; n.onload = n.onerror = ok; document.head.appendChild(n); }); }
  async function readPack(file) {
    st.pack = null; st.report = null; say(); if (!file) return;
    if (file.size > 60e6) { say('bad', L('Tệp lớn hơn 60 MB.', 'The file is over 60 MB.')); return draw(); }
    st.busy = 'check'; draw();
    try {
      var p = JSON.parse(await file.text()); await oldBank(); var ex = (window.SOLUTION_MANIFEST || []).map(function (x) { return { id: x.id, text: x.ex || '' }; });
      st.report = await Check.validate(p, { katex: window.katex, sha256: hex, existing: ex }); st.pack = p;
      if (!ex.length) st.report.warnings.push({ id: L('(gói)', '(pack)'), code: 'khong-kho-cu', msg: L('Không tải được danh mục câu cũ nên chưa dò trùng với kho cũ.', 'The existing question list did not load, so duplicates against it were not checked.') });
      if (!window.katex) st.report.warnings.push({ id: L('(gói)', '(pack)'), code: 'khong-katex', msg: L('Trang chưa tải KaTeX nên chưa kiểm công thức.', 'KaTeX is not loaded, so formulas were not checked.') });
    } catch (e) { say('bad', L('Không đọc được tệp. Hãy chọn đúng tệp .heliora.json do máy kiểm tạo ra.', 'Could not read the file. Choose the .heliora.json file made by the checker.')); }
    st.busy = ''; draw();
  }
  async function importPack() {
    if (st.busy || !st.pack || !st.report || !st.report.ok) return; st.busy = 'import'; say(); draw();
    try {
      var media = st.pack.media || [], c = client();
      for (var i = 0; i < media.length; i++) {
        var m = media[i], bin = atob(m.data), u = Uint8Array.from(bin, function (x) { return x.charCodeAt(0); });
        var r = await c.storage.from('content-media').upload(m.name, new Blob([u], { type: m.type }), { contentType: m.type, upsert: false, cacheControl: '31536000' });
        // Tên tệp là mã băm nội dung: đã có sẵn nghĩa là đúng tệp đó rồi.
        if (r.error && !/exists|duplicate/i.test(r.error.message || '') && String(r.error.statusCode) !== '409') throw { text: L('Không tải được tệp ', 'Could not upload ') + m.name.slice(0, 12) + '…: ' + r.error.message };
      }
      var body = Object.assign({}, st.pack); delete body.media;
      var d = await rpc('content_import', { p_pack: body, p_report: { warnings: st.report.warnings } });
      st.pack = null; st.report = null; st.f = { subject: '', semester: '', unit: '', status: 'in_review', batch: String(d.batch) }; st.offset = 0;
      say('ok', L('Đã nhập ' + d.added + ' mục, chưa công bố mục nào.' + (d.unchanged ? ' ' + d.unchanged + ' mục không đổi nên bỏ qua.' : ''), d.added + ' items imported, none published.' + (d.unchanged ? ' ' + d.unchanged + ' unchanged items skipped.' : ''))); st.busy = ''; await load();
    } catch (e) { st.busy = ''; say('bad', textOf(e)); draw(); }
  }

  // ---------- Xem thử ----------
  function rich(s) {
    return String(s == null ? '' : s).split(/\n{2,}/).map(function (p) {
      var out = '', last = 0, re = /\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g, m;
      while ((m = re.exec(p))) { out += esc(p.slice(last, m.index)); try { out += window.katex ? window.katex.renderToString(m[1] || m[2], { displayMode: !!m[1], throwOnError: true }) : '<code>' + esc(m[0]) + '</code>'; } catch (e) { out += '<code class="cs-bad">' + esc(m[0]) + '</code>'; } last = re.lastIndex; }
      return '<p>' + out + esc(p.slice(last)).replace(/\n/g, '<br>') + '</p>';
    }).join('');
  }
  function preview(d) {
    var b = d.body || {}, h = '', done = {}, use = function (k) { done[k] = 1; return b[k]; };
    if (b.title) h += '<h5>' + esc(use('title')) + '</h5>';
    (d.assets || []).forEach(function (a) { var c = client(), u = c && c.storage ? c.storage.from('content-media').getPublicUrl(a.name).data.publicUrl : ''; if (u) h += /\.(mp3|ogg)$/.test(a.name) ? '<audio controls preload="none" src="' + esc(u) + '"></audio>' : '<img loading="lazy" src="' + esc(u) + '" alt="' + esc(a.alt) + '">'; });
    if (b.content) h += rich(use('content')); if (b.question) h += rich(use('question'));
    if (b.figure) h += window.HelioraFigure && HelioraFigure.svg(use('figure')) || '';
    if (b.exam) { var m = use('exam'); h += '<p>' + (typeof m === 'string' ? L('Câu này thuộc đề ', 'Belongs to paper ') + esc(m) : L('Đề thi thử: ', 'Mock paper: ') + m.parts.map(function (p) { return p.length; }).join(' + ') + L(' câu, ', ' questions, ') + esc(m.minutes) + L(' phút. Phải công bố đủ các câu thì đề mới mở được.', ' minutes. Every question must be published before it opens.')) + '</p>'; }
    if (d.type === 'mcq' && b.options) { use('options'); use('answer'); h += '<ol class="cs-opts">' + ['A', 'B', 'C', 'D'].map(function (k) { var on = k === b.answer; return '<li class="' + (on ? 'is-right' : '') + '"><b>' + k + '.</b> ' + rich(b.options[k]) + (on ? ' <em>' + L('Đáp án', 'Answer') + '</em>' : '') + '</li>'; }).join('') + '</ol>'; }
    if (Array.isArray(b.statements)) { use('statements'); h += '<ol class="cs-opts">' + b.statements.map(function (s, i) { return '<li><b>' + 'abcd'[i] + ')</b> ' + rich(s.text) + ' <em>' + (s.answer ? L('Đúng', 'True') : L('Sai', 'False')) + '</em></li>'; }).join('') + '</ol>'; }
    if (Array.isArray(b.steps)) h += '<ol class="cs-steps">' + use('steps').map(function (s) { return '<li>' + rich(s) + '</li>'; }).join('') + '</ol>';
    if (b.answer && !done.answer) h += '<p><b>' + L('Đáp án', 'Answer') + ':</b> ' + esc(use('answer')) + '</p>';
    if (b.solution) h += '<div class="cs-sol"><b>' + L('Lời giải', 'Solution') + '</b>' + rich(use('solution')) + '</div>';
    // Trường nào chưa có cách trình bày riêng thì hiện nguyên, để người duyệt không bỏ sót.
    var rest = Object.keys(b).filter(function (k) { return !done[k]; }); if (rest.length) h += '<pre>' + esc(JSON.stringify(Object.fromEntries(rest.map(function (k) { return [k, b[k]]; })), null, 1)) + '</pre>';
    return h;
  }

  // ---------- Vẽ ----------
  function opt(v, label, cur) { return '<option value="' + esc(v) + '"' + (String(cur) === String(v) ? ' selected' : '') + '>' + esc(label) + '</option>'; }
  function btn(a, label, cls, off, arg) { return '<button type="button" class="adm-btn ' + (cls || '') + '" data-cs="' + a + '"' + (arg != null ? ' data-arg="' + esc(arg) + '"' : '') + (off ? ' disabled' : '') + '>' + label + '</button>'; }
  function chip(s) { return '<span class="adm-chip adm-chip--' + (STATUS[s] || [])[2] + '">' + esc(T(STATUS, s)) + '</span>'; }
  function issues(list, bad) { return list.length ? '<ul class="cs-issues' + (bad ? ' is-bad' : '') + '">' + list.slice(0, 60).map(function (e) { return '<li><code>' + esc(e.id) + '</code> ' + esc(e.msg) + '</li>'; }).join('') + (list.length > 60 ? '<li>… +' + (list.length - 60) + '</li>' : '') + '</ul>' : ''; }

  function drawImport() {
    var r = st.report, h = '<section class="adm-apps"><div class="cs-head"><h3 class="adm-apps__title">' + L('NHẬP GÓI NỘI DUNG', 'IMPORT A CONTENT PACK') + '</h3><label class="adm-btn cs-file">' + (st.busy === 'check' ? L('Đang kiểm…', 'Checking…') : L('Chọn tệp gói', 'Choose a pack file')) + '<input type="file" accept=".json,application/json" data-cs-file' + (st.busy ? ' disabled' : '') + '></label></div>';
    if (r) {
      h += '<p class="cs-line"><b>' + esc(st.pack.title || '') + '</b> · ' + r.items + L(' mục', ' items') + ' · ' + (r.errors.length ? r.errors.length + L(' lỗi', ' errors') : L('không có lỗi hình thức', 'no format errors')) + ' · ' + r.warnings.length + L(' cảnh báo', ' warnings') + '</p>' + issues(r.errors, true) + issues(r.warnings);
      h += '<div class="cs-row">' + btn('import', st.busy === 'import' ? L('Đang nhập…', 'Importing…') : L('Nhập vào hàng chờ duyệt', 'Add to the review queue'), 'adm-btn--ok', !r.ok || st.busy || st.ready !== true) + btn('drop', L('Bỏ gói này', 'Discard'), '', st.busy) + '</div>';
    } else h += '<p class="cs-line">' + L('Máy kiểm hình thức và tính lại đáp án ngay tại đây. Nhập xong nội dung nằm ở hàng chờ, chưa học sinh nào thấy.', 'The pack is checked and answers are recomputed here. Imported items wait for review; students cannot see them.') + '</p>';
    return h + '</section>';
  }
  function drawFilters() {
    var f = st.f, units = Cur.units.filter(function (u) { return (!f.subject || u.subject === f.subject) && (!f.semester || String(u.semester) === f.semester); }), by = {}; st.overview.forEach(function (o) { by[o.unit_id] = o; });
    return '<div class="cs-filters"><label>' + L('Môn', 'Subject') + '<select data-cs-f="subject">' + opt('', L('Tất cả', 'All'), f.subject) + Object.keys(SUBJECT).map(function (k) { return opt(k, T(SUBJECT, k), f.subject); }).join('') + '</select></label>'
      + '<label>' + L('Học kì', 'Semester') + '<select data-cs-f="semester">' + opt('', L('Cả năm', 'Both'), f.semester) + opt('1', '1', f.semester) + opt('2', '2', f.semester) + '</select></label>'
      + '<label>' + L('Chương, bài', 'Unit') + '<select data-cs-f="unit">' + opt('', L('Tất cả', 'All'), f.unit) + units.map(function (u) { var o = by[u.id], n = o ? +o.waiting : 0; return opt(u.id, (f.subject ? '' : T(SUBJECT, u.subject) + ' ') + u.order + '. ' + u.title + (n ? ' (' + n + ')' : ''), f.unit); }).join('') + '</select></label>'
      + '<label>' + L('Trạng thái', 'Status') + '<select data-cs-f="status">' + opt('', L('Tất cả', 'All'), f.status) + Object.keys(STATUS).map(function (k) { return opt(k, T(STATUS, k), f.status); }).join('') + '</select></label>'
      + '<label>' + L('Gói', 'Pack') + '<select data-cs-f="batch">' + opt('', L('Tất cả', 'All'), f.batch) + st.batches.map(function (b) { return opt(b.id, b.title + ' · v' + b.pack_version + ' (' + b.items + ')', f.batch); }).join('') + '</select></label></div>';
  }
  function drawDetail() {
    var r = row(st.open); if (!r) return '<p class="adm-empty">' + L('Chọn một mục để đọc.', 'Choose an item to read.') + '</p>';
    var d = r.data, u = Cur.get(r.unit_id) || {}, h = '<div class="cs-head"><div><b>' + esc(T(TYPE, r.type)) + '</b> <code>' + esc(r.item_id) + '</code> v' + r.version + '</div>' + chip(r.status) + '</div>';
    h += '<p class="cs-line">' + esc(T(SUBJECT, u.subject) + ', ' + u.order + '. ' + u.title) + (d.difficulty ? ' · ' + esc(T(LEVEL, d.difficulty)) : '') + ' · ' + esc(T(SCOPE, d.scope)) + (d.usage === 'assessment' ? ' · <b>' + L('Dùng để kiểm tra, không hiện công khai', 'Assessment item, never public') + '</b>' : '') + '</p>';
    h += '<p class="cs-line">' + (r.live_version ? L('Đang công bố: bản ', 'Live version: ') + r.live_version : L('Chưa công bố', 'Not live')) + ' · ' + L('Nguồn: ', 'Source: ') + esc((d.provenance || {}).source) + '</p>';
    h += issues(r.warnings || []) + (r.last_note ? '<blockquote class="adm-quote">' + esc(r.last_note) + '</blockquote>' : '') + '<div class="cs-prev">' + preview(d) + '</div>';
    if (d.objectives) h += '<p class="cs-line">' + L('Mục tiêu: ', 'Objective: ') + esc(d.objectives.join('; ')) + '</p>';
    if (d.check) h += '<details><summary>' + L('Phép tính máy đã chạy', 'The check that was run') + '</summary><pre>' + esc(JSON.stringify(d.check, null, 1)) + '</pre></details>';
    h += '<h4>' + L('Lịch sử', 'History') + '</h4>';
    if (!st.history) h += '<p class="cs-line">' + L('Đang tải…', 'Loading…') + '</p>';
    else {
      var seen = {}; h += '<ul class="cs-hist">' + st.history.map(function (x) {
        var can = x.was_published && x.version && x.version !== r.live_version && !seen[x.version]; if (can) seen[x.version] = 1;
        return '<li><time>' + esc(new Date(x.at).toLocaleString(L('vi-VN', 'en-GB'))) + '</time> <span>' + esc(T(ACTION, x.action)) + (x.version ? ' v' + x.version : '') + (x.actor_name ? ', ' + esc(x.actor_name) : '') + (x.note ? ': ' + esc(x.note) : '') + '</span>' + (can ? btn('back', L('Dùng lại bản ', 'Restore v') + x.version, '', st.busy, x.version) : '') + '</li>';
      }).join('') + '</ul>'; if (r.live_version) h += btn('down', L('Gỡ khỏi trang học sinh', 'Unpublish'), 'adm-btn--bad', st.busy);
    }
    return h;
  }
  function drawList() {
    if (st.busy === 'load' && !st.rows.length) return '<div class="adm-skel" aria-busy="true"><span></span><span></span><span></span></div>';
    if (!st.rows.length) return '<p class="adm-empty">' + L('Không có mục nào khớp bộ lọc.', 'Nothing matches these filters.') + '</p>';
    var all = st.rows.every(function (r) { return st.sel.has(String(r.version_id)); });
    return '<label class="cs-all"><input type="checkbox" data-cs-all' + (all ? ' checked' : '') + '> ' + L('Chọn cả trang', 'Select page') + ' <span>' + (st.offset + 1) + '–' + (st.offset + st.rows.length) + ' / ' + st.total + '</span></label><ul class="cs-list">' + st.rows.map(function (r) {
      var id = String(r.version_id), b = r.data.body || {}, t = b.question || b.title || '';
      return '<li class="' + (st.open === id ? 'is-open' : '') + '"><input type="checkbox" data-cs-sel="' + id + '"' + (st.sel.has(id) ? ' checked' : '') + ' aria-label="' + L('Chọn ', 'Select ') + esc(r.item_id) + '"><button type="button" data-cs="open" data-arg="' + id + '"' + (st.open === id ? ' aria-current="true"' : '') + '><span class="cs-t">' + rich(t.length > 220 ? t.split(/\n/)[0] : t) + '</span><span class="cs-m">' + esc(T(TYPE, r.type)) + ' · v' + r.version + ((r.warnings || []).length ? ' · ' + r.warnings.length + L(' cảnh báo', ' warnings') : '') + '</span>' + chip(r.status) + '</button></li>';
    }).join('') + '</ul>' + (st.total > 50 ? '<div class="cs-row">' + btn('prev', L('Trang trước', 'Previous'), '', !st.offset || st.busy) + btn('next', L('Trang sau', 'Next'), '', st.offset + 50 >= st.total || st.busy) + '</div>' : '');
  }
  function drawBar() {
    var n = st.sel.size, off = !n || !!st.busy, c = st.confirm, q = { approved: [L('Duyệt ' + n + ' mục? Bạn xác nhận đã tự đọc và giải lại.', 'Approve ' + n + ' items? You confirm you read and solved them.'), L('Duyệt', 'Approve'), 'adm-btn--ok'], changes_requested: [L('Cần sửa gì ở ' + n + ' mục này?', 'What needs changing in these ' + n + ' items?'), L('Gửi yêu cầu sửa', 'Request changes'), ''], rejected: [L('Vì sao từ chối ' + n + ' mục này?', 'Why reject these ' + n + ' items?'), L('Từ chối', 'Reject'), 'adm-btn--bad'], publish: [L('Công bố ' + n + ' mục? Ai vào web cũng đọc được.', 'Publish ' + n + ' items? Anyone on the site can read them.'), L('Công bố', 'Publish'), 'adm-btn--ok'], down: [L('Gỡ mục này khỏi trang học sinh? Nội dung vẫn được giữ lại.', 'Unpublish this item? Its content is kept.'), L('Gỡ xuống', 'Unpublish'), 'adm-btn--bad'] }[c.split(':')[0]];
    if (c.indexOf('back:') === 0) q = [L('Cho học sinh dùng lại bản ', 'Make students see version ') + c.slice(5) + '?', L('Dùng lại', 'Restore'), 'adm-btn--ok'];
    if (q) return '<div class="cs-bar" role="group"><p>' + esc(q[0]) + '</p>' + (c === 'publish' ? '' : '<textarea rows="2" data-cs-note maxlength="1000" aria-label="' + L('Ghi chú', 'Note') + '" placeholder="' + (c === 'rejected' || c === 'changes_requested' ? L('Ghi lí do (bắt buộc)', 'Reason (required)') : L('Ghi chú (không bắt buộc)', 'Note (optional)')) + '">' + esc(st.note) + '</textarea>') + '<div class="cs-row">' + btn('yes', st.busy ? L('Đang làm…', 'Working…') : q[1], q[2], st.busy) + btn('no', L('Thôi', 'Cancel'), '', st.busy) + '</div></div>';
    return '<div class="cs-bar"><span>' + L('Đã chọn ', 'Selected: ') + n + '</span><div class="cs-row">' + btn('ask', L('Duyệt', 'Approve'), 'adm-btn--ok', off, 'approved') + btn('ask', L('Yêu cầu sửa', 'Request changes'), '', off, 'changes_requested') + btn('ask', L('Từ chối', 'Reject'), 'adm-btn--bad', off, 'rejected') + btn('ask', L('Công bố', 'Publish'), '', off, 'publish') + '</div></div>';
  }
  function draw() {
    if (!root) return; var a = document.activeElement, key = a && root.contains(a) ? ['data-cs-f', 'data-cs-sel', 'data-cs-all', 'data-cs-note'].map(function (k) { return a.hasAttribute(k) ? '[' + k + (a.getAttribute(k) ? '="' + a.getAttribute(k) + '"' : '') + ']' : ''; }).join('') || (a.dataset.cs ? '[data-cs="' + a.dataset.cs + '"]' + (a.dataset.arg ? '[data-arg="' + a.dataset.arg + '"]' : '') : '') : '';
    var ls = root.querySelector('.cs-list'), top = ls ? ls.scrollTop : 0, h = '';
    h += '<p class="cs-msg' + (st.msg ? ' is-' + st.msg.kind : '') + '" role="status">' + (st.msg ? esc(st.msg.text) : '') + '</p>';
    if (st.ready === false && st.missing) h += '<div class="cs-msg is-bad">' + L('Máy chủ chưa cài kho nội dung nên chưa nhập hay duyệt được. Bạn vẫn kiểm thử được tệp gói ở dưới.', 'The content store is not installed on the server, so nothing can be imported or reviewed yet. You can still check a pack file below.') + ' ' + btn('reload', L('Thử lại', 'Try again'), '', st.busy) + '</div>';
    else if (st.ready === false) h += '<div>' + btn('reload', L('Tải lại', 'Reload'), '', st.busy) + '</div>';
    h += drawImport();
    if (st.ready) h += '<section class="adm-apps"><div class="cs-head"><h3 class="adm-apps__title">' + L('KHO NỘI DUNG', 'CONTENT STORE') + '</h3>' + btn('reload', st.busy === 'load' ? L('Đang tải…', 'Loading…') : L('Làm mới', 'Refresh'), 'adm-tab', st.busy) + '</div>' + drawFilters() + drawBar() + '<div class="cs-cols"><div>' + drawList() + '</div><div class="cs-detail" tabindex="-1">' + drawDetail() + '</div></div></section>';
    else if (st.ready === null) h += '<div class="adm-skel" aria-busy="true"><span></span><span></span><span></span></div>';
    root.innerHTML = h; ls = root.querySelector('.cs-list'); if (ls) ls.scrollTop = top;
    if (key) { var n = root.querySelector(key); if (n) { n.focus({ preventScroll: true }); if (n.tagName === 'TEXTAREA') n.setSelectionRange(n.value.length, n.value.length); } }
  }

  // Chỉ cuộn thân bảng. scrollIntoView cuộn luôn cả khung ngoài và làm mất thanh tiêu đề.
  function reveal(el, top) { var b = root.closest('#adminStudioModalBody'); if (!b || !el) return; var d = el.getBoundingClientRect(), v = b.getBoundingClientRect(); if (top || d.top < v.top || d.bottom > v.bottom) b.scrollTop += d.top - v.top - 8; }

  // ---------- Sự kiện ----------
  function onClick(e) {
    var b = e.target.closest('[data-cs]'); if (!b || b.disabled) return; var a = b.dataset.cs, arg = b.dataset.arg, ids = Array.from(st.sel, Number), r = row(st.open);
    if (a === 'reload') { say(); return load(true); }
    if (a === 'import') return importPack(); if (a === 'drop') { st.pack = st.report = null; return draw(); }
    if (a === 'open') { show(arg); if (window.matchMedia('(max-width: 760px)').matches) reveal(root.querySelector('.cs-detail'), true); return; }
    if (a === 'prev' || a === 'next') { st.offset = Math.max(0, st.offset + (a === 'next' ? 50 : -50)); return load(); }
    if (a === 'ask' || a === 'back' || a === 'down') { st.confirm = a === 'ask' ? arg : a === 'back' ? 'back:' + arg : 'down'; st.note = ''; say(); draw(); var x = root.querySelector('.cs-bar textarea, .cs-bar button'); if (x) { x.focus({ preventScroll: true }); reveal(root.querySelector('.cs-bar')); } return; }
    if (a === 'no') { st.confirm = ''; return draw(); }
    if (a === 'yes') {
      var c = st.confirm;
      if (c === 'publish') return act('content_publish', { p_versions: ids }, function (n) { return L('Đã công bố ' + n + ' mục.', n + ' items published.'); });
      if (c === 'down' && r) return act('content_rollback', { p_item: r.item_id, p_version: null, p_note: st.note }, L('Đã gỡ xuống. Nội dung vẫn còn trong kho.', 'Unpublished. The content is kept.'));
      if (c.indexOf('back:') === 0 && r) return act('content_rollback', { p_item: r.item_id, p_version: +c.slice(5), p_note: st.note }, L('Đã quay lại bản ', 'Restored version ') + c.slice(5) + '.');
      if ((c === 'rejected' || c === 'changes_requested') && !st.note.trim()) { say('bad', T(ERR, 'note_required')); draw(); return root.querySelector('[data-cs-note]').focus(); }
      return act('content_review', { p_versions: ids, p_decision: c, p_note: st.note }, function (n) { return T(ACTION, c) + ': ' + n + L(' mục.', ' items.'); });
    }
  }
  function onChange(e) {
    var t = e.target;
    if (t.hasAttribute('data-cs-file')) return readPack(t.files[0]);
    if (t.dataset.csF) { st.f[t.dataset.csF] = t.value; if (t.dataset.csF === 'subject' || t.dataset.csF === 'semester') st.f.unit = ''; st.offset = 0; say(); return load(); }
    if (t.dataset.csSel) { st.sel[t.checked ? 'add' : 'delete'](t.dataset.csSel); st.confirm = ''; return draw(); }
    if (t.hasAttribute('data-cs-all')) { st.rows.forEach(function (r) { st.sel[t.checked ? 'add' : 'delete'](String(r.version_id)); }); st.confirm = ''; draw(); }
  }

  window.ContentStudio = {
    // Bảng quản trị vẽ lại thân thẻ nhiều lần: giữ nguyên một nút gốc để không mất lựa chọn và gói đang xem.
    mount: function (slot) {
      var first = !root;
      if (first) { root = document.createElement('div'); root.className = 'cs'; root.addEventListener('click', onClick); root.addEventListener('change', onChange); root.addEventListener('input', function (e) { if (e.target.hasAttribute('data-cs-note')) st.note = e.target.value; }); if (window.EduLang && window.EduLang.onChange) window.EduLang.onChange(draw); }
      slot.replaceChildren(root); if (first) load();
    },
    reset: function () { seq++; if (root) root.remove(); root = null; st.ready = null; st.rows = []; st.batches = []; st.overview = []; st.sel.clear(); st.open = st.history = st.pack = st.report = st.msg = null; st.busy = ''; st.confirm = ''; }
  };
})();
