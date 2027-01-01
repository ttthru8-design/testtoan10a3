/* Heliora — trang Các môn học (mon-hoc.html#<môn>)
   Không gian 3D dùng lại js/motion/knowledge-scene.js; chỉ nạp three.js khi trang đã hiện xong và máy đủ khoẻ.
   Danh sách mô phỏng lấy từ SimRegistry, kỹ thuật lấy từ VaultIndex: thêm nội dung là trang tự cập nhật. */
(function () {
  'use strict';
  var E = window.EduLang, C = window.Cosmos, $ = function (i) { return document.getElementById(i); }, L = function (o, h) { return E.L(o, h); }, go = C.go;
  var lock = function (h) { return window.HelioraShell ? HelioraShell.lock(h) : ''; };
  var sim = function (id) { return 'mo-phong.html#sim=' + id; };
  // start: thứ tự nên đi · model: mô hình 3D đang hiển thị gì và đơn giản hoá ở đâu · gap: điều chưa có, nói thẳng
  var D = {
    math: {
      lead: { vi: 'Đại số, vectơ, hình học và xác suất lớp 10. Xem hình trước, rồi chứng minh, rồi làm đề.', en: 'Grade 10 algebra, vectors, geometry and probability. See the picture, prove it, then take a paper.' },
      start: [[sim('vector-lab'), { vi: 'Kéo hai vectơ và xem tích vô hướng đổi dấu', en: 'Drag two vectors and watch the dot product change sign' }], ['kho-cong-thuc.html#v=dot-from-sides', { vi: 'Đọc kỹ thuật tính tích vô hướng không cần góc', en: 'Read how to find a dot product without the angle' }], [go('math'), { vi: 'Làm một đề Toán 10', en: 'Take a Grade 10 maths paper' }]],
      more: [['toan-song-ngu.html', { vi: 'Toán song ngữ', en: 'Bilingual maths' }], ['sat.html', { vi: 'SAT Math', en: 'SAT Math' }], ['cosmic-academy.html', { vi: 'Cosmic Academy (Coming soon)', en: 'Cosmic Academy (Coming soon)' }]],
      model: { vi: 'Hai mặt phẳng cắt nhau theo một đường thẳng, mặt cong z = 0,35·sin x·cos y, một hình lập phương và một vectơ quay cùng hình chiếu của nó.', en: 'Two planes meeting along a line, the surface z = 0.35·sin x·cos y, a cube, and a rotating vector with its projection.' }
    },
    physics: {
      lead: { vi: 'Động học và động lượng lớp 10. Phần đầy đủ nhất trên Heliora: có bài học, dạng bài, lab và đề.', en: 'Grade 10 kinematics and momentum. The most complete part of Heliora, with lessons, problem types, labs and papers.' },
      start: [['hoc-tap.html', { vi: 'Học Bài 8: chuyển động biến đổi, gia tốc', en: 'Study Lesson 8: changing motion and acceleration' }], ['hoc-tap.html#sim=s1', { vi: 'Vẽ đồ thị v – t bằng một chiếc xe trong Lab 1', en: 'Build a v–t graph with a moving cart in Lab 1' }], [go('physics'), { vi: 'Làm một đề Vật Lí 10', en: 'Take a Grade 10 physics paper' }]],
      more: [['hoc-tap.html', { vi: 'Cổng học Vật Lí 10', en: 'Physics 10 portal' }], [go('arena'), { vi: 'Đấu trường Toán – Lý', en: 'Maths–Physics arena' }]],
      model: { vi: 'Con lắc đơn, vật ném xiên 6 m/s ở góc 55°, sóng ngang và con lắc lò xo, tính với g = 9,8 m/s² và bỏ qua ma sát.', en: 'A pendulum, a projectile at 6 m/s and 55°, a transverse wave and a mass on a spring, computed with g = 9.8 m/s² and no friction.' }
    },
    chemistry: {
      lead: { vi: 'Từ nguyên tử đến phản ứng, qua mô phỏng và kỹ thuật giải nhanh có chứng minh.', en: 'From atoms to reactions, through simulations and proven shortcuts.' },
      start: [[go('chemistry'), { vi: 'Làm đề cương ôn tập học kì I, 59 câu có lời giải', en: 'Work through the semester 1 review set: 59 questions with solutions' }], [sim('atom'), { vi: 'Lắp một nguyên tử từ proton, neutron, electron', en: 'Build an atom from protons, neutrons and electrons' }], [sim('vsepr'), { vi: 'Tìm lí do phân tử nước bị gấp khúc', en: 'Find out why the water molecule is bent' }], ['kho-cong-thuc.html#v=chem-electron-conservation', { vi: 'Học kỹ thuật bảo toàn electron', en: 'Learn the electron conservation technique' }]],
      gap: { vi: 'Chưa có bài học theo giáo trình.', en: 'No textbook lessons yet.' },
      model: { vi: 'Nguyên tử carbon-12 theo mô hình Bohr, phân tử CH₄ tứ diện 109,5° và mạng tinh thể. Electron thật không chạy theo quỹ đạo tròn; đám mây mờ quanh hạt nhân gần với thực tế hơn.', en: 'Carbon-12 in the Bohr model, a tetrahedral CH₄ molecule at 109.5° and a crystal lattice. Real electrons do not travel in circles; the faint cloud around the nucleus is closer to the truth.' }
    },
    biology: {
      lead: { vi: 'Tế bào, vận chuyển qua màng, phân bào và di truyền, xem được từng bước.', en: 'Cells, membrane transport, cell division and heredity, one visible step at a time.' },
      start: [[go('biology'), { vi: 'Làm đề cương ôn tập học kì I, 53 câu có lời giải', en: 'Work through the semester 1 review set: 53 questions with solutions' }], [sim('cell'), { vi: 'Đi vòng quanh một tế bào nhân thực', en: 'Take a tour of a eukaryotic cell' }], [sim('mitosis'), { vi: 'Xem nguyên phân theo từng kì', en: 'Watch mitosis phase by phase' }], ['kho-cong-thuc.html#v=bio-punnett-decomposition', { vi: 'Tách từng cặp gen thay vì kẻ bảng lớn', en: 'Split gene pairs instead of drawing a huge grid' }]],
      gap: { vi: 'Chưa có bài học theo giáo trình.', en: 'No textbook lessons yet.' },
      model: { vi: 'Tế bào nhân thực với nhân, ti thể, lưới nội chất, ribosome và một đoạn DNA. Kích thước các bào quan đã phóng to khác nhau để dễ nhìn.', en: 'A eukaryotic cell with its nucleus, mitochondria, endoplasmic reticulum, ribosomes and a strand of DNA. Organelles are enlarged by different amounts so you can see them.' }
    },
    english: {
      lead: { vi: 'Đề 40 câu theo từng Unit, luyện Speaking Living Green, sổ ngữ pháp và từ vựng khoa học.', en: '40-question papers by unit, Living Green speaking practice, a grammar handbook and science vocabulary.' },
      start: [[go('english'), { vi: 'Làm một đề Tiếng Anh 10', en: 'Take a Grade 10 English paper' }], ['luyen-noi.html', { vi: 'Luyện Speaking · Living Green (4 chặng & thi thử)', en: 'Practise Speaking · Living Green (4 stages & mock test)' }], [go('handbook'), { vi: 'Mở sổ ngữ pháp và xem lại điểm yếu', en: 'Open the grammar handbook and review a weak point' }]],
      more: [['luyen-noi.html', { vi: 'Luyện Speaking · Living Green', en: 'Speaking Practice · Living Green' }], [go('notebook'), { vi: 'Làm lại những câu sai', en: 'Retry the questions you missed' }], ['tu-vung.html', { vi: 'Từ vựng STEM', en: 'STEM vocabulary' }], ['toan-song-ngu.html', { vi: 'Toán bằng tiếng Anh', en: 'Maths in English' }]],
      model: { vi: 'Các từ nối nhau thành câu. Đây là hình minh họa, không phải cây cú pháp đầy đủ.', en: 'Words linking into sentences. This is an illustration, not a full syntax tree.' }
    },
    literature: {
      lead: { vi: 'Đề đọc hiểu và viết, kèm gợi ý chấm theo tiêu chí.', en: 'Reading and writing papers, with marking notes by criterion.' },
      start: [[go('literature'), { vi: 'Chọn một đề Ngữ văn 10', en: 'Choose a Grade 10 literature paper' }], ['solution-library.html', { vi: 'So bài viết với lời giải mẫu', en: 'Compare your answer with a model one' }], [go('note'), { vi: 'Ghi lại luận điểm cho lần sau', en: 'Note your main points for next time' }]],
      gap: { vi: 'Chưa có bài giảng văn học.', en: 'No literature lessons yet.' },
      model: { vi: 'Một quyển sách đang mở với các dòng chữ. Đây là hình minh họa.', en: 'An open book with lines of text. This is an illustration.' }
    },
    history: {
      lead: { vi: '10 đề thi thử cuối học kì I, mục Luyện Đúng/Sai 56 câu và 6 chủ đề ôn đề cương, câu nào cũng có giải thích.', en: '10 mock papers for the end of semester 1, 56 True/False practice sets and 6 study guide topics, every question explained.' },
      start: [['lich-su.html#ds', { vi: 'Luyện Đúng/Sai (56 câu, lọc Đề cương / Bổ sung / Mở rộng)', en: 'True/False Practice (56 sets with group filters)' }], ['lich-su.html#on=1', { vi: 'Ôn đề cương từ chủ đề 1, câu sai sẽ quay lại', en: 'Review the study guide from topic 1; missed questions come back' }], ['lich-su.html#de=1', { vi: 'Làm Đề 1 trong 45 phút', en: 'Take Paper 1 in 45 minutes' }]],
      gap: { vi: 'Chưa có bài học theo giáo trình hay mô phỏng Lịch sử.', en: 'No textbook lessons or history simulations yet.' },
      model: { vi: 'Một trục thời gian không gắn năm, chỉ là hình minh họa.', en: 'A timeline without dates, for illustration only.' }
    }
  };
  var ids = C.subjects.map(function (s) { return s.id; }), cur = ids.indexOf(location.hash.slice(1)) >= 0 ? location.hash.slice(1) : 'math';
  var row = function (h, a, b) { return '<li><a href="' + h + '"><span>' + a + '</span>' + (lock(h) || (b ? '<small>' + b + '</small>' : '')) + '</a></li>'; };
  var LV = [{ vi: 'Cơ bản', en: 'Basic' }, { vi: 'Vừa', en: 'Medium' }, { vi: 'Khó', en: 'Hard' }];
  var DF = { foundation: { vi: 'Nền tảng', en: 'Foundation' }, intermediate: { vi: 'Trung cấp', en: 'Intermediate' }, advanced: { vi: 'Nâng cao', en: 'Advanced' }, olympiad: { vi: 'Chuyên', en: 'Olympiad' } };

  function paint(anim) {
    var s = C.by(cur), d = D[cur], H = '';
    document.body.style.setProperty('--c', s.c); document.body.style.setProperty('--i', ids.indexOf(cur)); document.body.setAttribute('data-sj', cur);
    $('sjTabs').innerHTML = C.subjects.map(function (x) { return '<a href="#' + x.id + '" style="--c:' + x.c + '"' + (x.id === cur ? ' aria-current="true"' : '') + '><i class="wd" style="--i:' + ids.indexOf(x.id) + '"></i>' + L(x.t) + '</a>'; }).join('');
    $('sjTabs').setAttribute('aria-label', L({ vi: 'Chọn môn', en: 'Choose a subject' }));
    $('sjHead').innerHTML = '<i class="wd wd-l" aria-hidden="true"></i><h1>' + L(s.t, true) + '</h1><p class="q">' + L(s.q, true) + '</p><p>' + L(d.lead, true) + '</p><div class="sj-cta"><a class="b1" href="bai-hoc.html?mon=' + cur + '">' + L({ vi: 'Vào bài học', en: 'Open lessons' }) + '</a>' + (s.exams ? '<a class="b2" href="' + (s.href || go(cur)) + '">' + L({ vi: 'Làm đề', en: 'Take a paper' }) + '</a>' : '') + '</div>';
    $('sjNote').innerHTML = '<b>' + L({ vi: 'Mô hình', en: 'Model' }) + '</b> ' + L(d.model);
    if (d.start.length) H += '<section class="sj-go"><h2>' + L({ vi: 'Nên đi theo thứ tự này', en: 'A good order to follow' }) + '</h2><ol>' + d.start.map(function (x) { return '<li><a href="' + x[0] + '"><span>' + L(x[1], true) + lock(x[0]) + '</span></a></li>'; }).join('') + '</ol></section>';
    if (d.gap) H += '<p class="sj-gap">' + L(d.gap, true) + '</p>';
    var sims = (window.SimRegistry || []).filter(function (x) { return x.subject === cur; }), arts = (window.VaultIndex || []).filter(function (x) { return x.s === cur; }), cols = '';
    if (sims.length) cols += '<section><h2>' + L({ vi: sims.length + ' mô phỏng', en: sims.length + ' simulations' }) + '</h2><ul class="rows">' + sims.map(function (x) { return row(x.existing ? x.href : sim(x.id), L(x.title), L(LV[x.level - 1])); }).join('') + '</ul></section>';
    if (arts.length) cols += '<section><h2>' + L({ vi: arts.length + ' kỹ thuật Dark Arts', en: arts.length + ' Dark Arts techniques' }) + '</h2><ul class="rows">' + arts.slice(0, 6).map(function (x) { return row('kho-cong-thuc.html#v=' + x.id, L(x.t), DF[x.d] ? L(DF[x.d]) : ''); }).join('') + '</ul>' + (arts.length > 6 ? '<a class="b2" href="kho-cong-thuc.html">' + L({ vi: 'Xem tất cả trong Dark Arts', en: 'See all of them in Dark Arts' }) + '</a>' : '') + '</section>';
    var rest = []; if (s.exams) rest.push(row(s.href || go(cur), L({ vi: s.exams + ' đề luyện tập', en: s.exams + (s.exams === 1 ? ' practice paper' : ' practice papers') }))); (d.more || []).forEach(function (x) { rest.push(row(x[0], L(x[1]))); });
    rest.unshift(row('bai-hoc.html?mon=' + cur, L({ vi: 'Bài học theo chương', en: 'Lessons by chapter' })));
    if (rest.length) cols += '<section><h2>' + L({ vi: 'Luyện và học thêm', en: 'Practise and go further' }) + '</h2><ul class="rows">' + rest.join('') + '</ul></section>';
    H += '<div class="sj-cols">' + cols + '</div>';
    $('sjBody').innerHTML = H; $('sjFall').innerHTML = s.art;
    document.title = L(s.t) + ' · Heliora';
    if (anim) [$('sjHead'), $('sjBody')].forEach(function (n) { n.classList.remove('swap'); void n.offsetWidth; n.classList.add('swap'); });
    var on = $('sjTabs').querySelector('[aria-current]'); if (on && $('sjTabs').scrollWidth > $('sjTabs').clientWidth) $('sjTabs').scrollLeft = on.offsetLeft - 60;
  }
  paint();
  E.onChange(function () { paint(); });
  addEventListener('hashchange', function () { var h = location.hash.slice(1); if (ids.indexOf(h) < 0 || h === cur) return; cur = h; paint(true); if (scene) scene.setWorld(cur); if (scrollY > 400) scrollTo(0, 0); });

  // ---------- 3D ----------
  var scene = null, stage = $('sjStage'), M = window.EduMotion, ptr = { x: 0, y: 0, nx: 0, ny: 0, inside: false, dirty: false }, vis = true;
  var lite = window.EduLite && EduLite.on;
  stage.addEventListener('pointermove', function (e) { var r = stage.getBoundingClientRect(); ptr.nx = (e.clientX - r.left) / r.width * 2 - 1; ptr.ny = (e.clientY - r.top) / r.height * 2 - 1; ptr.inside = true; }, { passive: true });
  stage.addEventListener('pointerleave', function () { ptr.inside = false; ptr.nx = ptr.ny = 0; });
  function kill() { if (scene) { scene.dispose(); scene = null; } document.body.classList.remove('has3d'); }
  function boot() {
    if (!M || M.reduced || lite || !window.EduKnowledgeScene) return;
    import(M.LIBS.three).then(function (THREE) {
      scene = window.EduKnowledgeScene.create(THREE, { stage: stage, ptr: ptr, quality: M.quality, light: false, world: cur, scrollProgress: function () { return 0; }, addTask: M.addTask, onLost: kill });
      if (scene.world !== cur) scene.setWorld(cur); document.body.classList.add('has3d'); scene.setRunning(vis); window.__scene = scene;
      new IntersectionObserver(function (es) { vis = es[0].isIntersecting; if (scene) scene.setRunning(vis); }).observe(stage);
    }).catch(kill);
  }
  if (document.readyState === 'complete') setTimeout(boot, 120); else addEventListener('load', function () { setTimeout(boot, 120); });
  addEventListener('edu:lite', kill); addEventListener('pagehide', function () { if (scene) scene.setRunning(false); }); addEventListener('pageshow', function () { if (scene) scene.setRunning(vis); });
})();
