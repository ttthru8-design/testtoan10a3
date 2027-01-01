/* Heliora — trang chủ */
(function () {
  'use strict';
  var E = window.EduLang, C = window.Cosmos, L = function (o, h) { return E.L(o, h); }, $ = function (i) { return document.getElementById(i); }, root = document.documentElement;
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches || !!(window.EduLite && EduLite.on), go = C.go;
  var P = C.progress();
  var T = {
    h1: { vi: 'Một vũ trụ để học, luyện và khám phá.', en: 'One universe to learn, practise and explore.' },
    lead: { vi: 'Làm đề lớp 10 và biết điểm ngay. Chạy mô phỏng bằng phương trình thật. Câu nào khó, tra lời giải bằng mã của câu đó.', en: 'Take Grade 10 papers and see your score at once. Run simulations driven by real equations. Stuck on a question? Look up its solution by ID.' },
    cta: { vi: 'Tìm điểm bắt đầu', en: 'Find a starting point' }, cta2: { vi: 'Vào phòng luyện đề', en: 'Open practice exams' }, skip: { vi: 'Bỏ qua', en: 'Skip' }, replay: { vi: 'Xem lại intro', en: 'Replay intro' },
    orbit: { vi: 'Chọn một hành tinh để mở môn học. Chu kì quay theo định luật Kepler III, đã thu nhỏ.', en: 'Pick a planet to open a subject. Orbital periods follow Kepler’s third law, scaled down.' },
    beat: { vi: 'Sau vòng chia độ này là bảy môn học.', en: 'Beyond this graduated ring lie seven subjects.' }, land: { vi: 'Chọn nơi bạn muốn đến', en: 'Choose where to go' }, landP: { vi: 'Con số bên mỗi môn là nội dung đã có thật, mở là học được ngay.', en: 'The number beside each subject counts what already exists, ready to open.' }, toSubs: { vi: 'Tới bảng chọn môn', en: 'Go to the subjects' },
    ways: { vi: 'Bạn muốn làm gì hôm nay?', en: 'What would you like to do today?' }, subs: { vi: 'Bảy môn, bảy không gian', en: 'Seven subjects, seven spaces' },
    subsP: { vi: 'Mỗi môn có cách nhìn riêng. Con số dưới đây là nội dung đã có thật.', en: 'Each subject has its own way of seeing. The numbers below count what already exists.' },
    'throw': { vi: 'Cuộn để ném quả bóng', en: 'Scroll to throw the ball' }, throwP: { vi: 'Vũ trụ mô phỏng hoạt động đúng như thế này: bạn điều khiển, phương trình trả lời.', en: 'This is how the Simulation Universe works: you take control, the equations answer.' }, throwA: { vi: 'Mở Vũ trụ mô phỏng', en: 'Open the Simulation Universe' },
    artsP: { vi: 'Kỹ thuật giải ít người để ý. Mỗi kỹ thuật kèm chứng minh, điều kiện dùng và lúc không nên dùng.', en: 'Techniques most people overlook. Each comes with a proof, its conditions, and when not to use it.' }, artsA: { vi: 'Xem cả 64 kỹ thuật', en: 'See all 64 techniques' },
    lang: { vi: 'Học bằng hai ngôn ngữ', en: 'Learn in two languages' }, langP: { vi: 'Đổi ngôn ngữ giữa chừng không làm mất bài đang làm. Giao diện chính có đủ hai thứ tiếng; nội dung đề Toán, Lí, Văn vẫn chủ yếu bằng tiếng Việt.', en: 'Switching language never loses your work. The main interface comes in both languages; maths, physics and literature papers are still mostly in Vietnamese.' },
    acadP: { vi: 'Lộ trình luyện chuyên cho lớp 8 và lớp 9. Xem trước chủ đề dự kiến.', en: 'Advanced maths paths for Grades 8 and 9. Preview the planned topics.' },
    foot: { vi: 'Tiến độ lưu trên trình duyệt này. Đăng nhập để đồng bộ điểm và sổ câu sai giữa các máy.', en: 'Progress is stored in this browser. Sign in to sync scores and your mistake notebook across devices.' }
  };
  var lock = function (h) { return window.HelioraShell ? HelioraShell.lock(h) : ''; };
  function esc(s) { return E.esc(String(s == null ? '' : s)); }

  // ---------- Hành trình qua cổng + bảng chọn môn ----------
  function plRow(s) { return '<strong>' + L(s.t) + '</strong><small>' + L(s.q) + '</small><em>' + C.facts(s, L) + '</em>'; }
  // Cloudflare Pages chuyển hướng tệp .html sang địa chỉ không đuôi; đi qua lượt chuyển hướng thì mất hiệu ứng hành tinh bay sang trang môn
  var EXT = /\.pages\.dev$/.test(location.hostname) ? '' : '.html';
  $('planets').innerHTML = C.subjects.map(function (s, i) {
    return '<a class="pl" href="mon-hoc' + EXT + '#' + s.id + '" style="--c:' + s.c + ';--i:' + i + '"><span class="orb"><i class="sh"></i></span><b aria-hidden="true">' + L(s.t) + '</b><span class="pl-i">' + plRow(s) + '</span></a>';
  }).join('');
  var EV = ['wheel', 'touchmove', 'keydown'], fixed = matchMedia('(prefers-reduced-motion: reduce), (max-height: 519px)').matches, seg = function (t, a, b) { return Math.max(0, Math.min(1, (t - a) / (b - a))); };
  var show = function (n, v, y) { n.style.opacity = Math.min(v, .998).toFixed(3); n.style.visibility = v < .01 ? 'hidden' : 'visible'; if (y != null) n.style.transform = 'translate3d(0,' + y.toFixed(1) + 'px,0)'; };
  var orr = window.Voyage.create({
    host: $('orrery'), section: $('hero'), still: fixed, head: function () { return $('vyLand'); },
    // Độ mờ tối đa .998 (không phải 1): lớp được dựng sẵn từ lúc tải nên lần cuộn đầu không khựng.
    // chữ đi theo cùng một tiến trình với máy quay: đọc xong mới rời, chỗ nào trống mới vào
    onPaint: fixed ? null : function (p) {
      var h = innerHeight, i = seg(p, .26, .33), o = seg(p, .43, .49), l = seg(p, .87, .95);
      show($('heroIn'), 1 - seg(p, .05, .15), -seg(p, .02, .16) * h * .16); show($('vyBeat'), i * (1 - o), (1 - i) * 26 - o * 26);
      show($('heroN'), seg(p, .64, .68) * (1 - seg(p, .75, .78))); show($('vyLand'), l, (1 - l) * 28); show($('vyGo'), 1 - seg(p, .60, .64)); show($('replay'), 1 - seg(p, .04, .10));
      $('heroPin').toggleAttribute('data-far', p > .21); $('heroPin').style.setProperty('--vy', seg(p, .02, .20).toFixed(3));
    },
    onReveal: function () { root.classList.remove('hp-intro'); }, onDone: function () { EV.forEach(function (k) { removeEventListener(k, skip); }); }
  });
  $('vyGo').addEventListener('click', function () { if (orr.still) $('subs').scrollIntoView({ block: 'center' }); else orr.land(); });
  // hành tinh được bấm bay sang tiêu đề trang môn (trình duyệt không hỗ trợ thì chuyển trang như thường)
  $('planets').addEventListener('click', function (e) { var a = e.target.closest('.pl'); if (a) a.querySelector('.orb').style.viewTransitionName = 'hl-planet'; });
  addEventListener('pageshow', function (e) { if (e.persisted) [].forEach.call($('planets').querySelectorAll('.orb'), function (n) { n.style.viewTransitionName = ''; }); });
  function skip() { orr.skip(); root.classList.remove('hp-intro'); }
  function intro() {
    try { sessionStorage.setItem('hl_intro2', '1'); } catch (e) { }
    root.classList.add('hp-intro'); EV.forEach(function (k) { addEventListener(k, skip, { passive: true }); });
    orr.play(innerWidth < 900 ? 3 : 3.6);
  }
  $('skip').addEventListener('click', skip);
  $('replay').addEventListener('click', function () { scrollTo(0, 0); intro(); });
  // chỉ bỏ intro khi trang đã mất quá 4 giây mới tải xong
  if (root.classList.contains('hp-intro')) { if (performance.now() < 4000) intro(); else root.classList.remove('hp-intro'); }

  // ---------- Tiếp tục ----------
  var LAST = { 'bai-hoc': { vi: 'Bài học theo chương', en: 'Lessons by chapter' }, 'lich-su': { vi: 'Lịch sử 10', en: 'History 10' }, 'hoc-tap': { vi: 'Vật Lí 10', en: 'Physics 10' }, 'mo-phong': { vi: 'Vũ trụ mô phỏng', en: 'Simulation Universe' }, 'kho-cong-thuc': { vi: 'Dark Arts', en: 'Dark Arts' }, sat: { vi: 'SAT Math', en: 'SAT Math' }, 'toan-song-ngu': { vi: 'Toán song ngữ', en: 'Bilingual maths' }, 'tu-vung': { vi: 'Từ vựng STEM', en: 'STEM vocabulary' }, 'solution-library': { vi: 'Thư viện lời giải', en: 'Solution library' }, 'luyen-tap': { vi: 'Phòng luyện đề', en: 'Practice exams' } };
  function cont() {
    var b = $('cont'), l = P.last && LAST[P.last.p]; $('heroC').hidden = !l; if (l) $('heroC').innerHTML = '<a href="' + P.last.p + '.html' + (/^(#[\w=&-]*|\?chuong=[\w.]+)$/.test(P.last.h || '') ? P.last.h : '') + '">' + L({ vi: 'Tiếp tục ', en: 'Continue ' }) + L(l) + '</a>'; b.hidden = !(P.any || l); if (b.hidden) return;
    var s = [], e = P.exams[0];
    if (e) s.push(L({ vi: 'Bài gần nhất: đề ' + esc(e.code) + ', ' + esc(e.score) + ' điểm.', en: 'Last paper: ' + esc(e.code) + ', scored ' + esc(e.score) + '.' }));
    if (P.mistakes) s.push(L({ vi: P.mistakes + ' câu đang chờ trong sổ câu sai.', en: P.mistakes + ' questions waiting in your mistake notebook.' }));
    else if (P.simOpened.length) s.push(L({ vi: 'Đã mở ' + P.simOpened.length + ' mô phỏng.', en: P.simOpened.length + ' simulations opened.' }));
    var hash = P.last && /^(#[\w=&-]*|\?chuong=[\w.]+)$/.test(P.last.h || '') ? P.last.h : '';
    b.innerHTML = '<div><h2>' + L({ vi: 'Chào bạn trở lại', en: 'Welcome back' }) + '</h2><p>' + (s.join(' ') || L({ vi: 'Tiếp tục từ nơi bạn dừng lại.', en: 'Pick up where you left off.' })) + '</p></div><div class="go">' +
      (l ? '<a class="b1" href="' + P.last.p + '.html' + hash + '">' + L({ vi: 'Tiếp tục ', en: 'Continue ' }) + L(l) + '</a>' : '') + (P.mistakes ? '<a class="b2" href="' + go('notebook') + '">' + L({ vi: 'Sửa câu sai', en: 'Fix mistakes' }) + '</a>' : '') + '<a class="b2" href="khong-gian.html">' + L({ vi: 'Xem tiến độ', en: 'See progress' }) + '</a></div>';
  }

  // ---------- Ba hướng ----------
  var WAYS = [
    { t: { vi: 'Học', en: 'Learn' }, h: 'hoc-tap.html', p: { vi: 'Đi theo bài, có ví dụ và dạng bài. Đầy đủ nhất hiện nay là Vật Lí 10.', en: 'Follow lessons with examples and problem types. Physics 10 is the most complete today.' }, l: [['hoc-tap.html', { vi: 'Vật Lí 10', en: 'Physics 10' }], ['toan-song-ngu.html', { vi: 'Toán song ngữ', en: 'Bilingual maths' }], ['sat.html', { vi: 'SAT Math', en: 'SAT Math' }]] },
    { t: { vi: 'Luyện', en: 'Practise' }, h: 'luyen-tap.html', p: { vi: 'Làm đề như thi thật, nộp là có điểm. Câu sai tự vào sổ để làm lại.', en: 'Sit a paper like the real thing and get marked on submission. Mistakes are saved for later.' }, l: [['luyen-tap.html', { vi: '46 đề Toán, Lí, Anh, Văn', en: '46 papers across four subjects' }], [go('sprint'), { vi: 'Luyện nhanh 10 câu', en: '10-question sprint' }], ['solution-library.html', { vi: 'Tra lời giải theo mã câu', en: 'Look up a solution by ID' }]] },
    { t: { vi: 'Khám phá', en: 'Explore' }, h: 'mo-phong.html', p: { vi: 'Kéo, đổi tham số và xem điều gì xảy ra. Không cần biết trước công thức.', en: 'Drag, change a parameter and see what happens. No formulas needed beforehand.' }, l: [['mo-phong.html', { vi: '33 mô phỏng khoa học', en: '33 science simulations' }], ['kho-cong-thuc.html', { vi: 'Kỹ thuật Dark Arts', en: 'Dark Arts techniques' }], ['tu-vung.html', { vi: 'Từ vựng STEM', en: 'STEM vocabulary' }]] }
  ];
  function ways() { $('ways').innerHTML = WAYS.map(function (w) { return '<div class="way"><a href="' + w.h + '"><h3>' + L(w.t) + '</h3><p>' + L(w.p, true) + '</p></a><ul>' + w.l.map(function (x) { return '<li><a href="' + x[0] + '">' + L(x[1]) + lock(x[0]) + '</a></li>'; }).join('') + '</ul></div>'; }).join(''); }
  function subs() { $('subs').innerHTML = C.subjects.map(function (s) { return '<a class="sub' + (s.exams + s.sims + s.arts ? '' : ' off') + '" href="mon-hoc.html#' + s.id + '" style="--c:' + s.c + '">' + s.art + '<h3>' + L(s.t, true) + '</h3><small>' + C.facts(s, L) + '</small></a>'; }).join(''); }

  // ---------- Cuộn để ném: mọi số đo tính từ phương trình ----------
  var V = 20, AN = 55 * Math.PI / 180, G = 9.8, VX = V * Math.cos(AN), V0Y = V * Math.sin(AN), TF = 2 * V0Y / G, K = 14.2, OX = 46, OY = 326, pt = -1;
  var sx = function (x) { return OX + x * K; }, sy = function (y) { return OY - y * K; }, f1 = function (v) { return v.toFixed(1).replace('-', '−').replace('.', E.mode === 'vi' ? ',' : '.'); };
  function path(t) { var d = 'M' + sx(0) + ' ' + sy(0); for (var i = 1; i <= 60; i++) { var u = t * i / 60; d += 'L' + sx(VX * u).toFixed(1) + ' ' + sy(V0Y * u - G * u * u / 2).toFixed(1); } return d; }
  function buildThrow() {
    var s = $('thSvg'), g = ''; for (var x = 0; x <= 40; x += 10) g += '<path d="M' + sx(x) + ' ' + OY + 'v7" stroke="#8089a8"/><text x="' + sx(x) + '" y="' + (OY + 24) + '" text-anchor="middle">' + x + (x === 40 ? ' m' : '') + '</text>';
    s.setAttribute('aria-label', L({ vi: 'Quỹ đạo parabol của quả bóng ném xiên', en: 'Parabolic path of a thrown ball' }));
    s.innerHTML = g + '<path d="M20 ' + OY + 'H628" stroke="#8089a8"/><path d="' + path(TF) + '" fill="none" stroke="#7cc7ff" stroke-width="1.5" stroke-dasharray="2 8" stroke-linecap="round" opacity=".55"/><path id="thP" fill="none" stroke="#7cc7ff" stroke-width="3" stroke-linecap="round"/><g id="thB"><path id="thVx" stroke="#4fd1c5" stroke-width="2.5" stroke-linecap="round"/><path id="thVy" stroke="#edf0fa" stroke-width="2.5" stroke-linecap="round"/><circle r="10" fill="#f2b866"/><text id="thLx" style="fill:#4fd1c5">vₓ</text><text id="thLy" style="fill:#edf0fa">vᵧ</text></g>';
    var cap = [[{ vi: 'Lúc ném', en: 'Launch' }, { vi: 'góc 55°, tốc độ 20 m/s.', en: 'at 55° with a speed of 20 m/s.' }], [{ vi: 'Đỉnh quỹ đạo', en: 'Highest point' }, { vi: 'vᵧ bằng 0, nhưng vₓ vẫn giữ nguyên.', en: 'vᵧ is zero, yet vₓ has not changed.' }], [{ vi: 'Chạm đất', en: 'Landing' }, { vi: 'tầm xa ' + f1(VX * TF) + ' m, bỏ qua lực cản không khí.', en: 'range ' + f1(VX * TF) + ' m, ignoring air resistance.' }]];
    $('thCap').innerHTML = cap.map(function (c) { return '<li><b>' + L(c[0]) + ':</b> ' + L(c[1]) + '</li>'; }).join('');
    $('thNum').innerHTML = [['t', { vi: 'Thời gian', en: 'Time' }], ['x', { vi: 'Đã bay xa', en: 'Distance' }], ['y', { vi: 'Độ cao', en: 'Height' }], ['v', { vi: 'Vận tốc dọc', en: 'Vertical speed' }]].map(function (r) { return '<div><dt>' + L(r[1]) + '</dt><dd id="th_' + r[0] + '"></dd></div>'; }).join('');
    pt = -1; if (tv) drawThrow();
  }
  function drawThrow() {
    if (!$('thP')) return;
    var r = $('throw').getBoundingClientRect(), span = r.height - innerHeight, k = matchMedia('(prefers-reduced-motion: reduce)').matches || span < 50 ? .5 : Math.max(0, Math.min(1, (-r.top / span - .06) / .82)); if (Math.abs(k - pt) < .0005) return; pt = k;
    var t = k * TF, x = VX * t, y = Math.max(0, V0Y * t - G * t * t / 2), vy = V0Y - G * t, a = $('thLx'), b = $('thLy');
    $('thP').setAttribute('d', k ? path(t) : 'M0 0'); $('thB').setAttribute('transform', 'translate(' + sx(x) + ' ' + sy(y) + ')');
    $('thVx').setAttribute('d', 'M0 0H' + VX * 4.4); $('thVy').setAttribute('d', 'M0 0V' + (-vy * 4.4)); a.setAttribute('x', VX * 4.4 + 7); a.setAttribute('y', 4); b.setAttribute('x', 9); b.setAttribute('y', -vy * 4.4 + 4); b.style.opacity = Math.abs(vy) < 2.5 ? 0 : 1;
    $('th_t').textContent = f1(t) + ' s'; $('th_x').textContent = f1(x) + ' m'; $('th_y').textContent = f1(y) + ' m'; $('th_v').textContent = f1(Math.abs(vy) < .05 ? 0 : vy) + ' m/s';
    var on = k < .34 ? 0 : k < .8 ? 1 : 2; [].forEach.call($('thCap').children, function (li, i) { li.classList.toggle('on', i === on); });
  }
  var tq = 0, tv = false; new IntersectionObserver(function (e) { tv = e[0].isIntersecting; if (tv) drawThrow(); }).observe($('throw'));
  addEventListener('scroll', function () { if (tv && !tq) tq = requestAnimationFrame(function () { tq = 0; drawThrow(); }); }, { passive: true });

  // ---------- Dark Arts (MathML, không cần tải KaTeX) ----------
  var v = function (x) { return '<mover><mi>' + x + '</mi><mo stretchy="false">→</mo></mover>'; }, sq = function (a) { return '<msup><mrow><mo stretchy="false">|</mo>' + a + '<mo stretchy="false">|</mo></mrow><mn>2</mn></msup>'; };
  var root2 = function (p, q) { return '<msqrt><msup><mrow><mo>(</mo><mi>x</mi><mo>−</mo><mi>' + p + '</mi><mo>)</mo></mrow><mn>2</mn></msup><mo>+</mo><msup><mi>' + q + '</mi><mn>2</mn></msup></msqrt>'; }, fr = '<mfrac><mn>3</mn><mn>4</mn></mfrac>';
  var ARTS = [
    { id: 'dot-from-sides', s: 'math', t: { vi: 'Tích vô hướng không cần góc', en: 'Dot product without the angle' }, p: { vi: 'Biết ba độ dài là đủ. Không phải tìm góc, không phải dựng hệ toạ độ.', en: 'Three lengths are enough. No angle to find, no axes to set up.' }, m: function () { return v('a') + '<mo>⋅</mo>' + v('b') + '<mo>=</mo><mfrac><mrow>' + sq(v('a') + '<mo>+</mo>' + v('b')) + '<mo>−</mo>' + sq(v('a')) + '<mo>−</mo>' + sq(v('b')) + '</mrow><mn>2</mn></mfrac>'; } },
    { id: 'geom-distance-locus', s: 'math', t: { vi: 'Biến hai căn thức thành một đoạn thẳng', en: 'Turn two square roots into one segment' }, p: { vi: 'Tổng hai căn là tổng hai khoảng cách. Ngắn nhất khi ba điểm thẳng hàng.', en: 'The sum of two roots is a sum of two distances. It is shortest when the three points line up.' }, m: function () { return root2('a', 'b') + '<mo>+</mo>' + root2('c', 'd') + '<mo>≥</mo><mi>A</mi><mi>B</mi>'; } },
    { id: 'chem-electron-conservation', s: 'chemistry', t: { vi: 'Chỉ nhìn trạng thái đầu và cuối', en: 'Look only at the first and last states' }, p: { vi: 'Số mol electron nhường bằng số mol electron nhận, dù ở giữa có bao nhiêu phản ứng.', en: 'Moles of electrons lost equal moles gained, however many reactions happen in between.' }, m: function () { return '<mo>∑</mo><msub><mi>n</mi><mtext>' + L({ vi: 'e nhường', en: 'e lost' }) + '</mtext></msub><mo>=</mo><mo>∑</mo><msub><mi>n</mi><mtext>' + L({ vi: 'e nhận', en: 'e gained' }) + '</mtext></msub>'; } },
    { id: 'bio-punnett-decomposition', s: 'biology', t: { vi: 'Tách từng cặp gen, bỏ bảng 64 ô', en: 'Split the gene pairs, skip the 64-box grid' }, p: { vi: 'Phép lai AaBbDd × AaBbDd, các cặp gen phân li độc lập và trội hoàn toàn: chỉ cần nhân xác suất từng cặp.', en: 'For AaBbDd × AaBbDd with independent assortment and complete dominance, just multiply the probability of each pair.' }, m: function () { return '<mi>P</mi><mo>(</mo><mtext>A–B–D–</mtext><mo>)</mo><mo>=</mo>' + fr + '<mo>×</mo>' + fr + '<mo>×</mo>' + fr + '<mo>=</mo><mfrac><mn>27</mn><mn>64</mn></mfrac>'; } }
  ], art = 0;
  function arts() {
    var a = ARTS[art], s = C.by(a.s);
    $('artF').innerHTML = '<div class="swap" style="--c:' + s.c + '"><math display="block"><mrow>' + a.m() + '</mrow></math><p>' + L(a.p, true) + '</p><a href="kho-cong-thuc.html#v=' + a.id + '">' + L({ vi: 'Xem chứng minh và ví dụ', en: 'See the proof and an example' }) + '</a></div>';
    $('artL').innerHTML = ARTS.map(function (x, i) { var q = C.by(x.s); return '<button type="button" role="tab" data-a="' + i + '" aria-selected="' + (i === art) + '" style="--c:' + q.c + '"><small>' + L(q.t) + '</small>' + L(x.t) + '</button>'; }).join('');
  }
  $('artL').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { art = +b.dataset.a; arts(); $('artL').children[art].focus({ preventScroll: true }); } });

  // ---------- Song ngữ ----------
  function lang() {
    $('lgSw').setAttribute('aria-label', L({ vi: 'Ngôn ngữ', en: 'Language' }));
    $('lgSw').innerHTML = [['vi', 'Tiếng Việt'], ['en', 'English'], ['bi', 'Song ngữ']].map(function (x) { return '<button type="button" data-hl-lang="' + x[0] + '" aria-pressed="' + (E.mode === x[0]) + '">' + x[1] + '</button>'; }).join('');
    $('lgQ').innerHTML = '<div class="swap">' + L({ vi: 'Một quả bóng được ném với tốc độ 20 m/s theo góc 55° so với phương ngang. Sau bao lâu bóng lên đến điểm cao nhất?', en: 'A ball is thrown at 20 m/s, at an angle of 55° to the horizontal. How long does it take to reach its highest point?' }, true) + '</div>';
  }
  function foot() { $('foot').innerHTML = (window.HelioraShell ? HelioraShell.NAV : []).map(function (g) { return '<div><h3>' + L(g.t) + '</h3>' + g.items.filter(function (i) { return !/go=admin/.test(i.h); }).map(function (i) { return '<a href="' + i.h + '">' + L(i.t) + (i.soon ? ' (Coming soon)' : '') + '</a>'; }).join('') + '</div>'; }).join(''); }

  // ---------- Gợi ý 3 bước ----------
  var ob = $('ob'), st = 0, goal = '', sj = '';
  var sim = function (id) { return 'mo-phong.html#sim=' + id; };
  // [đích, tên, vì sao, đích phụ, tên phụ] — môn chưa có nội dung thì nói thẳng
  var R = {
    learn: {
      history: ['lich-su.html#on=1', { vi: 'ôn đề cương Lịch sử 10', en: 'the History 10 study guide' }, { vi: 'Sáu chủ đề, trả lời từng câu và biết đúng sai ngay. Câu sai quay lại đến khi đúng 2 lần liên tiếp.', en: 'Six topics, one question at a time with instant feedback. Missed questions return until you get them right twice in a row.' }, 'lich-su.html', { vi: 'Xem 10 đề thi thử', en: 'See the 10 mock papers' }],
      math: ['toan-song-ngu.html', { vi: 'Toán song ngữ', en: 'Bilingual maths' }, { vi: 'Chọn những chủ đề bạn đã học, trang chỉ ra câu trong phạm vi đó. Muốn thấy hình trước, mở mô phỏng vectơ.', en: 'Tick the topics you have covered and you will only get questions on those. Prefer to see it first? Open the vector simulation.' }, sim('vector-lab'), { vi: 'Mở mô phỏng vectơ', en: 'Open the vector lab' }],
      physics: ['hoc-tap.html', { vi: 'Vật Lí 10, Bài 8', en: 'Physics 10, Lesson 8' }, { vi: 'Bắt đầu ở Bài 8, chuyển động biến đổi và gia tốc. Học xong bài nào, luyện dạng của bài đó.', en: 'Start with Lesson 8, changing motion and acceleration. Finish a lesson, then practise its problem types.' }, sim('pendulum'), { vi: 'Xem con lắc đơn trước', en: 'Try the pendulum first' }],
      chemistry: [sim('atom'), { vi: 'Cấu tạo nguyên tử', en: 'Atomic structure' }, { vi: 'Chưa có bài học Hóa theo giáo trình. Bạn có thể học theo lộ trình mô phỏng, từ nguyên tử đến phản ứng.', en: 'There is no chemistry course yet. You can follow the simulation path instead, from atoms to reactions.' }, 'mon-hoc.html#chemistry', { vi: 'Xem mọi nội dung Hóa', en: 'See all chemistry content' }],
      biology: [sim('cell'), { vi: 'Khám phá tế bào', en: 'Cell explorer' }, { vi: 'Chưa có bài học Sinh theo giáo trình. Bạn có thể học theo lộ trình mô phỏng, từ tế bào đến di truyền.', en: 'There is no biology course yet. You can follow the simulation path instead, from cells to heredity.' }, 'mon-hoc.html#biology', { vi: 'Xem mọi nội dung Sinh', en: 'See all biology content' }],
      english: [go('english'), { vi: 'đề Tiếng Anh theo Unit', en: 'English papers by unit' }, { vi: 'Chọn Unit đang học và đọc phần giải thích sau khi nộp. Sổ ngữ pháp giúp xem lại phần còn yếu.', en: 'Choose the unit you are studying and read the explanations after you submit. The grammar handbook helps with weak points.' }, go('handbook'), { vi: 'Sổ ngữ pháp', en: 'Grammar handbook' }],
      literature: [go('literature'), { vi: 'Đề Ngữ văn', en: 'Literature papers' }, { vi: 'Chưa có bài giảng Văn. Cách học phù hợp nhất ở đây là viết bài rồi đọc phần chấm và gợi ý.', en: 'There are no literature lessons yet. The best route here is to write an answer, then read the marking notes.' }, go('handbook'), { vi: 'Mở sổ tay', en: 'Open the handbook' }]
    },
    practice: {
      history: ['lich-su.html', { vi: '10 đề thi thử Lịch sử 10', en: '10 History mock papers' }, { vi: 'Đề 45 phút. Nộp bài là có điểm, đáp án và giải thích từng câu.', en: '45-minute papers with a score, answers and explanations as soon as you submit.' }, 'lich-su.html#on=1', { vi: 'Ôn đề cương trước', en: 'Review the study guide first' }],
      math: [go('math'), { vi: 'Đề Toán 10', en: 'Grade 10 maths papers' }, { vi: 'Bốn phần, 90 phút. Mới làm lần đầu, hãy bật Ôn tập tức thì để xem lời giải sau từng câu Phần I.', en: 'Four parts, 90 minutes. First time? Turn on instant review to see a solution after each Part I question.' }, go('sprint'), { vi: 'Làm nhanh 10 câu', en: 'Do a 10-question sprint' }],
      physics: [go('physics'), { vi: 'Đề Vật Lí 10', en: 'Grade 10 physics papers' }, { vi: 'Đề 45 phút. Câu sai tự vào sổ để làm lại.', en: '45-minute papers. Mistakes are saved so you can retry them.' }, 'hoc-tap.html', { vi: 'Luyện theo dạng bài', en: 'Practise by problem type' }],
      english: [go('english'), { vi: 'Đề Tiếng Anh 10', en: 'Grade 10 English papers' }, { vi: 'Đề 40 câu theo từng Unit, có giải thích đáp án.', en: '40-question papers by unit, with explained answers.' }, go('sprint'), { vi: 'Làm nhanh 10 câu', en: 'Do a 10-question sprint' }],
      literature: [go('literature'), { vi: 'Đề Ngữ văn 10', en: 'Grade 10 literature papers' }, { vi: 'Viết bài, rồi nhận gợi ý chấm theo tiêu chí.', en: 'Write your answer, then get marking notes by criterion.' }, 'solution-library.html', { vi: 'Đọc lời giải mẫu', en: 'Read model answers' }],
      chemistry: [go('chemistry'), { vi: 'Đề cương Hóa 10', en: 'Grade 10 chemistry review set' }, { vi: '59 câu ôn cuối học kì I, câu nào cũng có lời giải. Bật Ôn tập tức thì để xem lời giải sau từng câu Phần I.', en: '59 questions for the end of semester 1, all with solutions. Turn on instant review to see a solution after each Part I question.' }, sim('balance'), { vi: 'Cân bằng phương trình', en: 'Balance equations' }],
      biology: [go('biology'), { vi: 'Đề cương Sinh 10', en: 'Grade 10 biology review set' }, { vi: '53 câu ôn cuối học kì I, câu nào cũng có lời giải. Bật Ôn tập tức thì để xem lời giải sau từng câu Phần I.', en: '53 questions for the end of semester 1, all with solutions. Turn on instant review to see a solution after each Part I question.' }, sim('genetics'), { vi: 'Thử bài toán di truyền', en: 'Try a genetics problem' }]
    },
    explore: {
      history: ['mon-hoc.html#history', { vi: 'không gian Lịch sử', en: 'the history space' }, { vi: 'Xem môn Lịch sử đang có những gì rồi chọn phần muốn ôn.', en: 'See what history offers, then choose what to review.' }, 'lich-su.html', { vi: 'Xem đề Lịch sử', en: 'See history papers' }],
      math: [sim('quadratic'), { vi: 'đồ thị bậc hai', en: 'quadratic graphs' }, { vi: 'Đổi a, b, c và xem parabol phản ứng. Mất khoảng năm phút.', en: 'Change a, b and c and watch the parabola respond. It takes about five minutes.' }, 'kho-cong-thuc.html', { vi: 'Xem Dark Arts', en: 'Browse Dark Arts' }],
      physics: [sim('pendulum'), { vi: 'con lắc đơn', en: 'the pendulum' }, { vi: 'Đổi chiều dài dây, thả tay và đo chu kì.', en: 'Change the string length, let go and time the swing.' }, sim('collision'), { vi: 'Thử va chạm hai xe', en: 'Try colliding two carts' }],
      chemistry: [sim('vsepr'), { vi: 'hình học phân tử', en: 'molecular geometry' }, { vi: 'Xoay phân tử trong không gian và tìm lí do nước bị gấp khúc.', en: 'Rotate molecules in space and find out why water is bent.' }, sim('reaction'), { vi: 'Xem va chạm phân tử', en: 'Watch molecules collide' }],
      biology: [sim('cell'), { vi: 'tế bào', en: 'the cell' }, { vi: 'Bấm vào từng bào quan để biết nó làm gì.', en: 'Click each organelle to see what it does.' }, sim('mitosis'), { vi: 'Xem nguyên phân', en: 'Watch mitosis' }],
      english: ['tu-vung.html', { vi: 'từ vựng STEM', en: 'STEM vocabulary' }, { vi: 'Thuật ngữ khoa học kèm phát âm, ví dụ và thẻ ghi nhớ.', en: 'Science terms with pronunciation, examples and flashcards.' }, go('english'), { vi: 'Làm đề Tiếng Anh', en: 'Take an English paper' }],
      literature: ['mon-hoc.html#literature', { vi: 'không gian Ngữ văn', en: 'the literature space' }, { vi: 'Xem môn Văn đang có những gì trước khi chọn đề.', en: 'See what literature offers before choosing a paper.' }, go('literature'), { vi: 'Xem đề Văn', en: 'See literature papers' }]
    }
  };
  function step(back) {
    var b = $('obB'), H = '<div class="ob-top"><span>' + L({ vi: 'Bước ' + (st + 1) + ' trên 3', en: 'Step ' + (st + 1) + ' of 3' }) + '</span><span>' + (st ? '<button type="button" class="ob-x" data-b>' + L({ vi: 'Quay lại', en: 'Back' }) + '</button>' : '') + '<button type="submit" class="ob-x" value="x">' + L({ vi: 'Để sau', en: 'Not now' }) + '</button></span></div><div class="step' + (back ? ' bk' : '') + '">';
    if (st === 0) H += '<h2 id="obH">' + L({ vi: 'Hôm nay bạn muốn…', en: 'Today I want to…' }) + '</h2><div class="ob-o">' + [['learn', { vi: 'Học một phần mới', en: 'Learn something new' }, { vi: 'Đi theo bài, có ví dụ', en: 'Lessons with examples' }], ['practice', { vi: 'Luyện đề', en: 'Practise' }, { vi: 'Làm bài, chấm điểm, sửa sai', en: 'Answer, get marked, fix mistakes' }], ['explore', { vi: 'Khám phá', en: 'Explore' }, { vi: 'Thử mô phỏng, xem điều gì xảy ra', en: 'Try a simulation and see what happens' }]].map(function (x) { return '<button type="button" data-g="' + x[0] + '">' + L(x[1]) + '<small>' + L(x[2]) + '</small></button>'; }).join('') + '</div>';
    else if (st === 1) H += '<h2 id="obH">' + L({ vi: 'Với môn nào?', en: 'Which subject?' }) + '</h2><div class="ob-o s">' + C.subjects.map(function (s) { return '<button type="button" data-s="' + s.id + '" style="--c:' + s.c + '"><i></i><span>' + L(s.t) + '</span></button>'; }).join('') + '</div>';
    else { var r = R[goal][sj]; if (lock(r[0]) && !lock(r[3])) r = [r[3], r[4], r[2], r[0], r[1]]; H += '<div class="ob-r"><h2 id="obH">' + L({ vi: 'Bắt đầu với ', en: 'Start with ' }) + L(r[1]) + '</h2><p>' + L(r[2], true) + '</p><div class="hero-a"><a class="b1" href="' + r[0] + '">' + L({ vi: 'Bắt đầu', en: 'Start' }) + '</a><a class="b2" href="' + r[3] + '">' + L(r[4]) + lock(r[3]) + '</a></div></div>'; }
    b.innerHTML = H + '</div>'; var f = b.querySelector('.step button, .step a'); if (f) f.focus({ preventScroll: true });
  }
  document.addEventListener('click', function (e) { if (e.target.closest('[data-start]')) { st = 0; ob.showModal(); step(); } });
  ob.addEventListener('click', function (e) {
    if (e.target === ob) return ob.close(); var t = e.target.closest('button,a'); if (!t) return;
    if (t.dataset.g) { goal = t.dataset.g; st = 1; step(); }
    else if (t.dataset.s) { sj = t.dataset.s; st = 2; step(); try { localStorage.setItem('hl_start', JSON.stringify({ g: goal, s: sj })); } catch (x) { } }
    else if (t.hasAttribute('data-b')) { st--; step(true); }
  });

  if (location.hash === '#start') { history.replaceState(null, '', location.pathname); setTimeout(function () { st = 0; ob.showModal(); step(); }, 60); }

  // ---------- Vẽ ----------
  function text() { document.querySelectorAll('[data-t]').forEach(function (n) { n.innerHTML = L(T[n.dataset.t], true); }); document.title = 'Heliora · ' + L(T.h1).replace(/\.$/, ''); $('planets').setAttribute('aria-label', L({ vi: 'Các môn học', en: 'Subjects' })); }
  function all() { text(); cont(); ways(); subs(); buildThrow(); arts(); lang(); foot(); }
  // phần trên màn hình trước; các khu bên dưới dựng lần lượt sau khung hình đầu để không chặn trang
  text(); cont();
  var later = [ways, subs, buildThrow, arts, lang, foot, reveal];
  (function nextPart() { setTimeout(function () { var f = later.shift(); if (!f) return; f(); nextPart(); }, 16); })();
  E.onChange(function () { all(); $('planets').querySelectorAll('.pl').forEach(function (n, i) { n.querySelector('b').textContent = L(C.subjects[i].t); n.querySelector('.pl-i').innerHTML = plRow(C.subjects[i]); }); orr.layout(); if (ob.open) step(); });
  function reveal() {
    if (calm || !('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    var els = [].slice.call(document.querySelectorAll('.way, .sub, .sec-h, .arts-b, .two > *')), tops = els.map(function (el) { return el.getBoundingClientRect().top; });
    els.forEach(function (el, i) { if (tops[i] < innerHeight) return; el.classList.add('rv'); el.style.setProperty('--d', [].indexOf.call(el.parentNode.children, el) % 4); io.observe(el); });
  }
})();
