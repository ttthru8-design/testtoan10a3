/* =====================================================================
   Heliora — sảnh phòng luyện đề
   - Hình riêng của môn đang chọn: vẽ bởi js/subject-scene.js trên nền sao tĩnh.
   - Biểu tượng trong thanh chọn môn dùng chung bộ Cosmos.glyph với trang chủ.
   Chỉ vẽ và gắn nhãn, KHÔNG đụng logic thi. Dừng hẳn khi vào phòng thi, ẩn tab, khuất màn hình.
   ===================================================================== */
(function () {
  'use strict';
  var C = window.Cosmos, sky = document.getElementById('lbSky'), root = document.documentElement; if (!C || !sky) return;
  var L = function (o) { return window.EduLang ? EduLang.L(o, false) : o.vi; };
  var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var svg = function (id) { return '<i class="sh"></i><svg viewBox="0 0 24 24" aria-hidden="true">' + C.glyph[id] + '</svg>'; };

  // ---------- Thanh chọn môn ----------
  function dress() {
    document.querySelectorAll('#snSubjectBar .lb-orb[data-s]').forEach(function (o) {
      var s = C.by(o.dataset.s); if (o.firstChild) return;
      o.style.setProperty('--c', s.c); o.innerHTML = svg(s.id);
      var n = o.parentNode.querySelector('small') || o.parentNode.appendChild(document.createElement('small')); n.textContent = s.exams + ' đề'; // HTML đã giữ sẵn chỗ để không nhảy bố cục
    });
    document.querySelectorAll('#snSubjectBar .mo-world-tab').forEach(function (b) {
      if (b.querySelector('.lb-orb')) return;
      var s = C.by(b.dataset.world), i = b.querySelector('svg'), o = document.createElement('span'); if (!s) return;
      o.className = 'lb-orb'; o.style.setProperty('--c', s.c); o.innerHTML = svg(s.id); if (i) i.replaceWith(o);
    });
  }
  var subj = function () { return root.getAttribute('data-mo-world') || document.body.getAttribute('data-subject') || 'math'; };
  function mark() {
    var s = subj();
    [['math', 'Math'], ['physics', 'Physics'], ['chemistry', 'Chemistry'], ['biology', 'Biology'], ['english', 'English'], ['literature', 'Literature']].forEach(function (x) { var b = document.getElementById('subjectTab' + x[1]); if (b) b.setAttribute('aria-pressed', String(x[0] === s)); });
    document.getElementById('snHero').style.setProperty('--c', C.by(s).c);
  }

  // ---------- Hình của môn ----------
  var cv = document.createElement('canvas'), g = cv.getContext('2d'); sky.appendChild(cv);
  var W = 0, H = 0, D = 1, P = null, cur = subj(), next = null, flip = 1, col = rgb(C.by(cur).c), a = 1.6, raf = 0, last = 0, vis = true, mx = 0, my = 0, tx = 0, ty = 0;
  var stars = []; (function () { var s = 11, r = function () { s = (s * 16807) % 2147483647; return s / 2147483647; }; for (var i = 0; i < 90; i++) stars.push([r(), r(), Math.pow(r(), 3) * 1.2 + .4, r() * .4 + .12]); })();
  function rgb(h) { return [1, 3, 5].map(function (i) { return parseInt(h.substr(i, 2), 16); }); }
  function size() {
    W = sky.clientWidth; H = sky.clientHeight; if (!W) return; D = Math.min(devicePixelRatio || 1, window.EduLite && EduLite.on ? 1 : 1.75);
    cv.width = W * D; cv.height = H * D;
    // Đo theo khung nội dung để hình không chạm cột chữ; điện thoại vẽ bản rút gọn cạnh tiêu đề
    P = W >= 1000 ? { x: W * .765, y: Math.min(H * .47, 420), r: Math.min(W * .155, 215) } : { x: W - 62, y: (function () { var h = document.getElementById('lobbyBannerTitle'); return (h && h.offsetParent ? h.getBoundingClientRect().top - sky.getBoundingClientRect().top : 270) + 36; })(), r: 46, one: 1 };
    if (!raf) draw();
  }
  function draw() {
    if (!P || !window.SubjectScene) return;
    g.setTransform(D, 0, 0, D, 0, 0); g.clearRect(0, 0, W, H); g.fillStyle = '#dfe6ff';
    for (var i = 0; i < stars.length; i++) { g.globalAlpha = stars[i][3]; g.fillRect(stars[i][0] * W, stars[i][1] * H, stars[i][2], stars[i][2]); }
    g.globalAlpha = 1; cv.style.opacity = flip;
    SubjectScene.draw(g, cur, { x: P.x, y: P.y, r: P.r, one: P.one, t: a, px: mx, py: my, c: col });
  }
  if (matchMedia('(pointer: fine)').matches && !reduced) document.getElementById('snHero').addEventListener('pointermove', function (e) { tx = e.clientX / innerWidth * 2 - 1; ty = Math.max(-1, Math.min(1, e.clientY / innerHeight * 2 - 1)); }, { passive: true });
  // Hình chuyển động chậm khi đứng yên: vẽ 30 khung/giây (máy yếu 15) là đủ mượt, đỡ giật cho điện thoại;
  // chỉ khi đang chuyển môn mới vẽ mỗi khung.
  var idleGap = (window.EduLite && EduLite.on) || root.classList.contains('mo-q-low') || (navigator.hardwareConcurrency || 8) <= 4 ? 66 : 33;
  function frame(now) {
    raf = 0;
    if (!next && flip >= 1 && last && now - last < idleGap) { kick(); return; }
    var dt = Math.min(.05, (now - last) / 1000); last = now;
    if (next) { flip = Math.max(0, flip - dt * 8); if (!flip) { cur = next; next = null; a = 1.6; } } else if (flip < 1) flip = Math.min(1, flip + dt * 4.5);
    col = rgb(C.by(cur).c); mx += (tx - mx) * Math.min(1, dt * 3); my += (ty - my) * Math.min(1, dt * 3); a += dt;
    draw(); kick();
  }
  function kick() { if (!raf && vis && !document.hidden && !reduced && !root.classList.contains('hl-off')) { if (!last) last = performance.now(); raf = requestAnimationFrame(frame); } }
  function change() {
    mark(); var s = subj(); if (s === (next || cur)) return;
    if (reduced) { cur = s; col = rgb(C.by(s).c); draw(); return; }
    next = s; kick();
  }
  function wake() { last = 0; if (root.classList.contains('hl-off')) { cancelAnimationFrame(raf); raf = 0; } else kick(); }
  new MutationObserver(change).observe(document.body, { attributes: true, attributeFilter: ['data-subject'] });
  new MutationObserver(function () { change(); wake(); }).observe(root, { attributes: true, attributeFilter: ['data-mo-world', 'class'] });
  new IntersectionObserver(function (e) { vis = e[0].isIntersecting; wake(); }).observe(sky);
  document.addEventListener('visibilitychange', wake); new ResizeObserver(size).observe(sky);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (!raf) draw(); });
  // ---------- Thanh chọn chế độ: nền trượt theo nút đang chọn ----------
  function slide() {
    var bar = document.querySelector('.lb-modes'), on = bar && bar.querySelector('.mode-tab-btn.is-active'); if (!on || !on.offsetWidth) return;
    bar.style.setProperty('--tx', on.offsetLeft + 'px'); bar.style.setProperty('--tw', on.offsetWidth + 'px');
    bar.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', String(b === on)); });
  }
  (function () { var bar = document.querySelector('.lb-modes'); if (!bar) return; new MutationObserver(slide).observe(bar, { subtree: true, attributes: true, attributeFilter: ['class'] }); new ResizeObserver(slide).observe(bar); })();
  function init() { dress(); mark(); size(); change(); kick(); slide(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
