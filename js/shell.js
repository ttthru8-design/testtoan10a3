/* =====================================================================
   Heliora — khung điều hướng chung (một nguồn duy nhất cho mọi trang)
   - Máy tính: thanh ray hẹp bên trái + ngăn mở theo nhóm. Điện thoại: thanh dưới + tấm trượt.
   - Trong phòng thi / bảng giám thị: khung biến mất hoàn toàn, không chiếm chỗ, không nghe phím.
   - Công cụ, lớp học, quản trị: mở bằng cách BẤM ĐÚNG NÚT CŨ của luyen-tap.html (#go=…),
     nên mọi cổng quyền hiện có vẫn do cloud-auth.js / máy chủ quyết định.
   - localStorage 'hl_role' chỉ để hiện đúng mục menu, KHÔNG phải quyền.
   ===================================================================== */
(function () {
  'use strict';
  var root = document.documentElement, doc = document;
  if (window.top !== window || window.HelioraShell) return; // không hiện trong iframe
  var EL = window.EduLang, L = function (o) { return EL ? EL.L(o) : o.vi; };
  var page = (location.pathname.split('/').pop() || 'index').replace(/\.html$/, '') || 'index';
  var APP = page === 'luyen-tap';

  var IC = {
    explore: '<circle cx="12" cy="12" r="2.4"/><ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(-28 12 12)"/><circle cx="19.6" cy="6.2" r="1.3" fill="currentColor"/>',
    learn: '<path d="M12 6.2C9.8 4.6 6.6 4.2 3.5 4.6v13.2c3.1-.4 6.3 0 8.5 1.6 2.2-1.6 5.4-2 8.5-1.6V4.6c-3.1-.4-6.3 0-8.5 1.6z"/><path d="M12 6.2v13.2"/>',
    practice: '<rect x="4.5" y="3.5" width="15" height="17" rx="2"/><circle cx="8.6" cy="9" r="1.3" fill="currentColor"/><path d="M12 9h4"/><circle cx="8.6" cy="14.6" r="1.3"/><path d="M12 14.6h4"/>',
    tools: '<path d="M3 17.5a9 9 0 0 1 18 0z"/><path d="M12 17.5 16.6 10M12 11.2v1.6M6.6 14.2l1.3.8"/>',
    me: '<circle cx="12" cy="8.2" r="3.7"/><path d="M4.8 20c.9-3.9 3.7-5.9 7.2-5.9s6.3 2 7.2 5.9"/>'
  };
  var go = function (k) { return 'luyen-tap.html#go=' + k; };
  var NAV = [
    { id: 'explore', t: { vi: 'Khám phá', en: 'Explore' }, d: { vi: 'Nhìn kiến thức chuyển động trước khi học thuộc.', en: 'See ideas in motion before you memorise them.' }, items: [
      { h: 'mon-hoc.html', t: { vi: 'Các môn học', en: 'Subjects' }, d: { vi: 'Bảy môn, bảy không gian', en: 'Seven subjects, seven spaces' } },
      { h: 'mo-phong.html', t: { vi: 'Vũ trụ mô phỏng', en: 'Simulation Universe' }, d: { vi: 'Toán, Lí, Hóa, Sinh chạy bằng phương trình thật', en: 'Maths and science running on real equations' } },
      { h: 'kho-cong-thuc.html', t: { vi: 'Dark Arts', en: 'Dark Arts' }, d: { vi: 'Kỹ thuật giải ít người biết, có chứng minh', en: 'Lesser-known techniques, with proofs' } },
      { h: 'tu-vung.html', t: { vi: 'Từ vựng STEM', en: 'STEM vocabulary' }, d: { vi: 'Thuật ngữ Anh – Việt và thẻ ghi nhớ', en: 'English–Vietnamese terms and flashcards' } }] },
    { id: 'learn', t: { vi: 'Học', en: 'Learn' }, d: { vi: 'Đi theo bài, có thứ tự.', en: 'Follow lessons in order.' }, items: [
      { h: 'bai-hoc.html', t: { vi: 'Bài học theo chương', en: 'Lessons by chapter' }, d: { vi: 'Lí thuyết, ví dụ từng bước, câu luyện có lời giải', en: 'Theory, step-by-step examples, practice with solutions' } },
      { h: 'hoc-tap.html', t: { vi: 'Vật Lí 10', en: 'Physics 10' }, d: { vi: 'Bài học động học, dạng bài và bảy lab', en: 'Kinematics lessons, problem types, seven labs' } },
      { h: 'phong-hoc.html', t: { vi: 'Phòng học trực tuyến', en: 'Live classroom' }, d: { vi: 'Gọi video, chia sẻ màn hình, học nhóm', en: 'Video calls, screen sharing, group study' } },
      { h: 'luyen-noi.html', t: { vi: 'Luyện Speaking', en: 'Speaking Practice' }, d: { vi: 'Living Green: nghe, nhại, nhớ dần, nói và thi thử', en: 'Living Green: listen, shadow, recall, speak and mock test' } },
      { h: 'toan-song-ngu.html', t: { vi: 'Toán song ngữ', en: 'Bilingual maths' }, d: { vi: 'Toán 10 bằng tiếng Anh, theo chủ đề đã học', en: 'Grade 10 maths in English, by topic' } },
      { h: 'sat.html', t: { vi: 'SAT Math', en: 'SAT Math' }, d: { vi: 'Luyện kỹ năng và thi thử hai module', en: 'Skill practice and two-module tests' } },
      { h: 'cosmic-academy.html', t: { vi: 'Cosmic Academy', en: 'Cosmic Academy' }, d: { vi: 'Luyện chuyên lớp 8 và 9', en: 'Advanced maths for Grades 8 and 9' }, soon: 1 }] },
    { id: 'practice', t: { vi: 'Luyện tập', en: 'Practice' }, d: { vi: 'Làm đề, sai, sửa, làm lại.', en: 'Attempt, miss, fix, repeat.' }, items: [
      { h: 'luyen-tap.html', t: { vi: 'Phòng luyện đề', en: 'Practice exams' }, d: { vi: 'Tô phiếu OMR, chấm ngay', en: 'OMR answer sheet, instant marking' } },
      { h: 'lich-su.html', t: { vi: 'Lịch sử 10', en: 'History 10' }, d: { vi: '10 đề thi thử, ôn đề cương theo chủ đề', en: '10 mock papers and study guide review' } },
      { h: go('join'), t: { vi: 'Vào phòng thi', en: 'Join an exam room' }, d: { vi: 'Nhập mã do giáo viên gửi', en: 'Enter the code from your teacher' } },
      { h: 'solution-library.html', t: { vi: 'Thư viện lời giải', en: 'Solution library' }, d: { vi: 'Tra câu hỏi bằng mã sáu chữ số', en: 'Look up any question by its six-digit ID' } },
      { h: go('sprint'), t: { vi: 'Luyện nhanh 10 câu', en: '10-question sprint' }, d: { vi: 'Giải thích ngay sau mỗi câu', en: 'An explanation after every question' } },
      { h: go('notebook'), t: { vi: 'Sổ câu sai', en: 'Mistake notebook' }, d: { vi: 'Những câu cần làm lại', en: 'Questions to try again' } },
      { h: go('arena'), t: { vi: 'Đấu trường Toán – Lý', en: 'Maths–Physics arena' }, d: { vi: 'Ôn học kì I theo từng trận', en: 'Semester 1 review, battle by battle' } }] },
    { id: 'tools', t: { vi: 'Công cụ', en: 'Tools' }, d: { vi: 'Mở được cả trong khi làm bài.', en: 'Also available while you work.' }, items: [
      { h: go('casio'), t: { vi: 'Máy tính Casio', en: 'Casio calculator' }, d: { vi: 'fx-580VN X và fx-880BTG', en: 'fx-580VN X and fx-880BTG' }, k: 'Alt+C' },
      { h: go('note'), t: { vi: 'MathNote', en: 'MathNote' }, d: { vi: 'Sổ nháp có công thức', en: 'A scratchpad that understands formulas' }, k: 'Alt+N' },
      { h: go('geo'), t: { vi: 'Vẽ hình', en: 'Geometry' }, d: { vi: 'Hình phẳng, toạ độ và không gian', en: 'Plane, coordinate and solid figures' }, k: 'Alt+G' },
      { h: go('handbook'), t: { vi: 'Sổ công thức', en: 'Formula handbook' }, d: { vi: 'Toán, Lí, Anh, Văn lớp 10', en: 'Grade 10 maths, physics, English, literature' } }] },
    { id: 'me', t: { vi: 'Của tôi', en: 'My space' }, d: { vi: 'Những gì bạn đã làm, gom về một chỗ.', en: 'Everything you have done, in one place.' }, items: [
      { h: 'khong-gian.html', t: { vi: 'Tiến độ', en: 'Progress' }, d: { vi: 'Tổng hợp từ mọi khu vực', en: 'Gathered from every area' } },
      { h: go('history'), t: { vi: 'Lịch sử làm bài', en: 'Exam history' }, d: { vi: 'Điểm và ngày nộp', en: 'Scores and dates' } },
      { h: go('class'), t: { vi: 'Lớp của em', en: 'My class' }, d: { vi: 'Nhập mã lớp, xem bài được giao', en: 'Join with a code, see assignments' } },
      { h: go('account'), t: { vi: 'Tài khoản', en: 'Account' }, d: { vi: 'Đăng nhập để đồng bộ giữa các máy', en: 'Sign in to sync across devices' } },
      { h: go('settings'), t: { vi: 'Cài đặt', en: 'Settings' }, d: { vi: 'Giao diện, chế độ nhẹ, dữ liệu', en: 'Theme, lite mode, data' } },
      { h: go('teacher'), t: { vi: 'Không gian giáo viên', en: 'Teacher workspace' }, d: { vi: 'Lớp học, giao bài, sổ điểm', en: 'Classes, assignments, gradebook' }, sec: { vi: 'Giáo viên', en: 'Teachers' } },
      { h: go('proctor'), t: { vi: 'Tạo phòng thi', en: 'Create an exam room' }, d: { vi: 'Phát đề và theo dõi trực tiếp', en: 'Hand out papers and monitor live' } },
      { h: go('admin'), t: { vi: 'Quản trị', en: 'Administration' }, d: { vi: 'Người dùng, duyệt giáo viên', en: 'Users and teacher approval' }, role: 'admin', sec: { vi: 'Quản trị', en: 'Admin' } },
      { h: 'do-phu-song-ngu.html', t: { vi: 'Độ phủ song ngữ', en: 'Language coverage' }, d: { vi: 'Nội dung nào đã có tiếng Anh', en: 'What has been translated so far' }, role: 'admin' }] }
  ];
  var BELONG = { 'mon-hoc': 'explore', 'mo-phong': 'explore', 'kho-cong-thuc': 'explore', 'tu-vung': 'explore', 'giang-sinh': 'explore', 'hoc-tap': 'learn', 'bai-hoc': 'learn', 'luyen-noi': 'learn', 'toan-song-ngu': 'learn', sat: 'learn', 'cosmic-academy': 'learn', 'luyen-tap': 'practice', 'lich-su': 'practice', 'solution-library': 'practice', 'khong-gian': 'me', 'do-phu-song-ngu': 'me' };
  // Khách: báo trước mục nào sẽ hỏi đăng nhập (chỉ là nhãn; cổng quyền vẫn ở cloud-auth.js và máy chủ)
  var LOCK = /#go=(geo|note|sprint|handbook|notebook|class|join|teacher|proctor)$|hoc-tap\.html#sim=|^phong-hoc\.html$/;
  var guest = function () { return !hasSession(); };
  var LK = function (h) { return LOCK.test(h) && guest() ? '<span class="hl-lk">' + L({ vi: 'Cần đăng nhập', en: 'Sign-in needed' }) + '</span>' : ''; };
  var role = ''; try { role = localStorage.getItem('hl_role') || ''; } catch (e) { }
  var svg = function (k) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + IC[k] + '</svg>'; };
  var MARK = '<svg class="hm" viewBox="0 0 64 64" aria-hidden="true"><path class="hm-h" fill="currentColor" d="M19 6.08A29 29 0 0 0 19 57.92V45H45V57.92A29 29 0 0 0 45 6.08V36H19Z"/><path class="hm-s" d="M22.5 32.5A9.5 9.5 0 0 1 41.5 32.5Z"/></svg>'; // vẽ thẳng vào trang: có ngay, không nháy, đổi màu theo nền

  root.classList.add('hl-shell');
  var rail = doc.createElement('nav'), pane = doc.createElement('div'), scrim = doc.createElement('div'), top = null;
  rail.className = 'hl-rail'; rail.setAttribute('data-no-i18n', '');
  pane.className = 'hl-pane'; pane.id = 'hlPane'; pane.setAttribute('data-no-i18n', ''); pane.inert = true;
  scrim.className = 'hl-scrim';
  var open = null, lastBtn = null;

  function langBtns() {
    return '<div class="hl-lang" role="group" aria-label="Ngôn ngữ / Language">' + [['vi', 'VI'], ['en', 'EN'], ['bi', 'VI+EN']].map(function (x) {
      return '<button type="button" data-hl-lang="' + x[0] + '" aria-pressed="' + (EL && EL.mode === x[0]) + '">' + x[1] + '</button>'; }).join('') + (window.HelioraSeason ? HelioraSeason.button() : '') + '</div>'; // nút giao diện mùa (js/season.js), ngoài mùa là chuỗi rỗng
  }
  function paintRail() {
    rail.setAttribute('aria-label', L({ vi: 'Điều hướng chính', en: 'Main navigation' }));
    rail.innerHTML = '<a class="hl-logo" href="index.html" aria-label="Heliora"' + (page === 'index' ? ' aria-current="page"' : '') + '>' + MARK + '</a><div class="hl-groups">' + NAV.map(function (g) {
      return '<button type="button" class="hl-g" data-g="' + g.id + '" aria-expanded="' + (open === g.id) + '" aria-controls="hlPane"' + (BELONG[page] === g.id ? ' data-here' : '') + '>' + svg(g.id) + '<span>' + L(g.t) + '</span></button>'; }).join('') + '</div>' + langBtns();
    if (top) top.innerHTML = '<a class="hl-logo" href="index.html">' + MARK + '<b class="hw">Heliora</b></a>' + langBtns();
  }
  function paintPane(id) {
    var g = NAV.filter(function (x) { return x.id === id; })[0]; if (!g) return;
    pane.setAttribute('role', 'region'); pane.setAttribute('aria-label', L(g.t));
    pane.innerHTML = '<div class="hl-pane-h"><h2>' + L(g.t) + '</h2><p>' + L(g.d) + '</p></div><ul>' + g.items.filter(function (i) { return !i.role || role === i.role; }).map(function (i, n) {
      var here = i.h.replace(/\.html$/, '') === page;
      return (i.sec ? '<li class="hl-sec">' + L(i.sec) + '</li>' : '') + '<li style="--i:' + n + '"><a href="' + i.h + '"' + (here ? ' aria-current="page"' : '') + '><b>' + L(i.t) + (i.soon ? ' <em>Coming soon</em>' : '') + LK(i.h) + '</b><small>' + L(i.d) + '</small>' + (i.k ? '<kbd>' + i.k + '</kbd>' : '') + '</a></li>'; }).join('') + '</ul>' + langBtns();
  }
  function setOpen(id, focus) {
    if (id === open) id = null;
    open = id;
    if (id) { paintPane(id); pane.scrollTop = 0; }
    pane.inert = !id; root.classList.toggle('hl-open', !!id);
    rail.querySelectorAll('.hl-g').forEach(function (b) { b.setAttribute('aria-expanded', String(b.dataset.g === id)); });
    if (id && focus) { var a = pane.querySelector('a'); if (a) a.focus({ preventScroll: true }); }
    if (!id && focus && lastBtn) { var b = rail.querySelector('[data-g="' + lastBtn + '"]'); if (b) b.focus(); }
  }
  rail.addEventListener('click', function (e) {
    var b = e.target.closest('.hl-g'); if (!b) return;
    lastBtn = b.dataset.g; setOpen(b.dataset.g, e.detail === 0); // bấm bằng bàn phím → đưa tiêu điểm vào ngăn
  });
  scrim.addEventListener('click', function () { setOpen(null); });
  pane.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(null); });
  doc.addEventListener('keydown', function (e) { if (e.key === 'Escape' && open) { e.stopPropagation(); setOpen(null, true); } });
  doc.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-hl-lang]'); if (b && EL) EL.set(b.getAttribute('data-hl-lang')); });
  if (EL) EL.onChange(function () { paintRail(); if (open) paintPane(open); });

  // trang học gần nhất → nút "Tiếp tục" ở trang chủ (chỉ tên trang và #, không có dữ liệu cá nhân)
  if (/^(hoc-tap|bai-hoc|luyen-noi|mo-phong|kho-cong-thuc|sat|toan-song-ngu|tu-vung|solution-library|luyen-tap)$/.test(page)) window.addEventListener('pagehide', function () {
    try { localStorage.setItem('hl_last', JSON.stringify({ p: page, h: page === 'bai-hoc' ? (/^\?chuong=[\w.]{1,40}$/.exec(location.search) || [''])[0] : /^#[\w=&-]{1,80}$/.test(location.hash) && !/token|type=|error/.test(location.hash) ? location.hash : '' })); } catch (e) { }
  });

  // Trên web địa chỉ là /luyen-tap, còn liên kết ghi luyen-tap.html: trình duyệt coi là trang khác và tải lại từ đầu.
  // Liên kết có # trỏ về chính trang này thì mở tại chỗ. Tài khoản cũng mở tại chỗ ở mọi trang có sẵn bảng tài khoản.
  var pageOf = function (path) { return path.replace(/\.html$/, '').replace(/\/index$/, '/'); };
  doc.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest('a[href]'); if (!a || a.target || a.origin !== location.origin || !a.hash) return;
    if (a.hash === '#go=account' && window.CloudAuth && doc.getElementById('authModal') && !root.classList.contains('hl-off')) { e.preventDefault(); GO.account(); return; }
    if (a.pathname === location.pathname || pageOf(a.pathname) !== pageOf(location.pathname) || a.search) return;
    e.preventDefault(); location.hash = a.hash;
  });

  // nạp trước trang khi người dùng sắp bấm
  var fetched = {};
  doc.addEventListener('pointerover', function (e) {
    var a = e.target.closest && e.target.closest('a[href]'); if (!a || (navigator.connection && navigator.connection.saveData)) return;
    if (a.origin !== location.origin || a.pathname === location.pathname || fetched[a.pathname] || !/(\.html|\/)$/.test(a.pathname)) return;
    fetched[a.pathname] = 1; var l = doc.createElement('link'); l.rel = 'prefetch'; l.href = a.pathname; doc.head.appendChild(l);
  }, { passive: true });

  if (!APP) { top = doc.createElement('div'); top.className = 'hl-top'; top.setAttribute('data-no-i18n', ''); }
  paintRail();
  doc.body.prepend(rail, pane, scrim); if (top) doc.body.prepend(top);

  // ---------- Riêng trang luyện tập ----------
  function hasSession() { try { for (var i = 0; i < localStorage.length; i++) if (/^sb-.*-auth-token$/.test(localStorage.key(i))) return true; } catch (e) { } return false; }
  function click(id) { var e = doc.getElementById(id); if (e) e.click(); return !!e; }
  var TEACH = 'Không gian Giáo viên';
  var GO = {
    casio: function () { click('casioLobbyBtn'); }, geo: function () { click('geoLobbyBtn'); }, note: function () { click('noteLobbyBtn'); },
    sprint: function () { click('lobbyQuickSprintBtn'); }, handbook: function () { click('lobbyHandbookBtn'); }, notebook: function () { click('lobbyNotebookBtn'); },
    history: function () { click('viewHistoryBtn'); }, settings: function () { click('appSettingsBtn'); }, arena: function () { window.openMathNoteQuest(); },
    'class': function () { window.TeacherStudio.openStudentClassModal(); },
    account: function () { window.CloudAuth.openModal(window.CloudAuth.isLoggedIn() ? 'account' : 'login'); },
    teacher: function () { if (window.CloudAuth.checkGate('teacherStudio', TEACH)) window.TeacherStudio.openModal(); },
    admin: function () { if (window.CloudAuth.isAdmin()) window.SiteAdmin.openModal(); else window.CloudAuth.openModal('login', 'Quản trị'); },
    solo: function () { click('modeTabSolo'); }, join: function () { click('modeTabJoin'); focusWork(); }, proctor: function () { click('modeTabProctor'); focusWork(); },
    math: function () { click('subjectTabMath'); }, physics: function () { click('subjectTabPhysics'); }, chemistry: function () { click('subjectTabChemistry'); }, biology: function () { click('subjectTabBiology'); }, english: function () { click('subjectTabEnglish'); }, literature: function () { click('subjectTabLiterature'); }
  };
  function focusWork() { var w = doc.getElementById('snWorkspace'); if (w) w.scrollIntoView({ block: 'start' }); }
  function runGo() {
    var m = /^#go=([a-z]+)$/.exec(location.hash); if (!m || !GO[m[1]] || root.classList.contains('hl-off')) return;
    var t0 = Date.now(), wait = hasSession();
    try { history.replaceState(history.state, '', location.pathname + location.search); } catch (e) { }
    (function tick() { // có phiên đăng nhập → đợi khôi phục xong để không hiện nhầm hộp đăng nhập
      if (wait && window.CloudAuth && !window.CloudAuth.isLoggedIn() && Date.now() - t0 < 6000) return setTimeout(tick, 120);
      try { GO[m[1]](); } catch (e) { }
    })();
  }
  if (APP) {
    var sync = function () {
      var lob = doc.getElementById('lobbyScreen'), off = !!lob && lob.classList.contains('hidden');
      root.classList.toggle('hl-off', off); if (off && open) setOpen(null);
    };
    doc.addEventListener('DOMContentLoaded', function () {
      var lob = doc.getElementById('lobbyScreen'); if (lob) new MutationObserver(sync).observe(lob, { attributes: true, attributeFilter: ['class'] });
      sync();
    });
    window.addEventListener('load', function () { setTimeout(runGo, 60); });
    window.addEventListener('hashchange', runGo);
    var noteRole = function () { var C = window.CloudAuth, r = C ? (C.isAdmin() ? 'admin' : C.isTeacher() ? 'teacher' : C.isLoggedIn() ? 'student' : '') : ''; if (r === '' && hasSession()) return; if (r !== role) { role = r; try { if (r) localStorage.setItem('hl_role', r); else localStorage.removeItem('hl_role'); } catch (e) { } if (open) paintPane(open); } };
    window.addEventListener('load', function () { var ar = doc.getElementById('headerAuthArea'); if (ar) new MutationObserver(noteRole).observe(ar, { childList: true }); setTimeout(noteRole, 1500); });
  }
  window.HelioraShell = { open: setOpen, repaint: function () { paintRail(); if (open) paintPane(open); }, NAV: NAV, lock: LK, guest: guest, get role() { return role; } };
  // Chân trang chính thức: một thành phần cho mọi trang nội dung (js/brand.js tự bỏ qua trang không được phép)
  var bs = doc.createElement('script'); bs.src = 'js/brand.js?v=1'; bs.async = true; doc.head.appendChild(bs);
  // Giao diện theo mùa: một tệp riêng tự quyết định theo ngày. Trang Quest nạp trực tiếp vì cần biết ngày trước khi dựng.
  if (page !== 'giang-sinh') { var ss = doc.createElement('script'); ss.src = 'js/season.js?v=2'; ss.async = true; doc.head.appendChild(ss); }
})();
