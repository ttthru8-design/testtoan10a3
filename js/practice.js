/* =====================================================================
   Heliora — sảnh phòng luyện đề
   - Hành tinh môn học: quả cầu có kinh tuyến, vĩ tuyến và kí hiệu của môn trên bề mặt (canvas 2D).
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

  // ---------- Hành tinh ----------
  var SYM = {
    math: ['π', '√x', '∑', '∫', 'Δ', 'x²', '∞', 'sin', '≤', '∈', 'y = f(x)', 'ℝ'], physics: ['F', 'v₀', 'λ', 'g', 'Δt', 'a', 'ω', 'm·s⁻²', 'θ', 'h', 'E', 'W'],
    english: ['Aa', 'while', '?', '-ing', 'the', 'ə', 'when', '“ ”', '-ed', 'to', 'ʃ', '&'], literature: ['“', 'thơ', '¶', 'ý', '…', 'vần', '”', 'câu', 'nhịp', '—', 'từ', '§'],
    chemistry: ['H₂O', 'Na⁺', 'pH', 'C', 'O₂', 'mol', 'Fe', 'e⁻', 'Cl⁻', 'ΔH', 'N', 'K'], biology: ['DNA', 'A–T', 'ATP', 'G–C', 'F₁', 'Aa', 'RNA', '2n', 'O₂', 'BB', 'n', 'CO₂'],
    history: ['938', 'X', '1010', 'VI', '1075', 'XV', '1288', 'I', '1428', 'XIX', '1789', 'V']
  };
  var cv = document.createElement('canvas'), g = cv.getContext('2d'); sky.appendChild(cv);
  var W = 0, H = 0, D = 1, P = null, cur = subj(), next = null, flip = 1, col = rgb(C.by(cur).c), a = 0, raf = 0, last = 0, vis = true, pts = [];
  for (var i = 0; i < 24; i++) { var y = 1 - (i + .5) / 12, lon = i * 2.39996; pts.push([Math.asin(y), lon, i % 12]); }
  var stars = []; (function () { var s = 11, r = function () { s = (s * 16807) % 2147483647; return s / 2147483647; }; for (var i = 0; i < 120; i++) stars.push([r(), r(), Math.pow(r(), 3) * 1.2 + .4, r() * .5 + .15]); })();
  function rgb(h) { return [1, 3, 5].map(function (i) { return parseInt(h.substr(i, 2), 16); }); }
  function mix(c, d, k) { return 'rgb(' + c.map(function (v, i) { return Math.round(v + (d[i] - v) * k); }).join() + ')'; }
  function size() {
    W = sky.clientWidth; H = sky.clientHeight; if (!W) return; D = Math.min(devicePixelRatio || 1, window.EduLite && EduLite.on ? 1 : 1.6);
    cv.width = W * D; cv.height = H * D;
    P = W >= 1000 ? { x: W * .775, y: H * .5, r: Math.min(W * .185, H * .3) } : { x: W - 30, y: (function () { var h = document.getElementById('lobbyBannerTitle'); return (h && h.offsetParent ? h.getBoundingClientRect().top - sky.getBoundingClientRect().top : 270) + 26; })(), r: 74, one: 1 };
    if (!raf) draw();
  }
  var T = .42, RO = -.3, ct = Math.cos(T), st = Math.sin(T), cr = Math.cos(RO), sr = Math.sin(RO);
  function pt(lat, lon) {
    var cl = Math.cos(lat), x = cl * Math.sin(lon), y = -Math.sin(lat), z = cl * Math.cos(lon), y2 = y * ct + z * st, z2 = -y * st + z * ct;
    return [x * cr - y2 * sr, x * sr + y2 * cr, z2];
  }
  function ring(r, k, from, to) { g.beginPath(); g.ellipse(P.x, P.y, r, r * k, RO, from, to); g.stroke(); }
  function draw() {
    if (!P) return; var i, j, p, s = SYM[cur], R = P.r * (.94 + .06 * flip), x = P.x, y = P.y;
    g.setTransform(D, 0, 0, D, 0, 0); g.clearRect(0, 0, W, H);
    g.fillStyle = '#dfe6ff'; for (i = 0; i < stars.length; i++) { g.globalAlpha = stars[i][3]; g.fillRect(stars[i][0] * W, stars[i][1] * H, stars[i][2], stars[i][2]); }
    // quỹ đạo phía sau
    g.globalAlpha = .34; g.strokeStyle = '#8ea2dd'; g.lineWidth = 1; ring(P.r * 1.5, .3, Math.PI, Math.PI * 2); P.one || ring(P.r * 1.82, .3, Math.PI, Math.PI * 2);
    moon(a * 1.7, 1.5, 5, false); P.one || moon(-a * 1.05 + 2, 1.82, 8, false);
    // khối cầu
    var gr = g.createRadialGradient(x, y, R * .9, x, y, R * 1.22); gr.addColorStop(0, 'rgba(' + col.map(Math.round).join() + ',.2)'); gr.addColorStop(1, 'rgba(' + col.map(Math.round).join() + ',0)');
    g.globalAlpha = 1; g.fillStyle = gr; g.beginPath(); g.arc(x, y, R * 1.22, 0, 7); g.fill();
    gr = g.createRadialGradient(x - R * .42, y - R * .46, R * .05, x - R * .1, y - R * .12, R * 1.15); gr.addColorStop(0, mix(col, [255, 255, 255], .3)); gr.addColorStop(.36, mix(col, [13, 21, 64], .34)); gr.addColorStop(.78, mix(col, [9, 14, 42], .8)); gr.addColorStop(1, '#080d20');
    g.fillStyle = gr; g.beginPath(); g.arc(x, y, R, 0, 7); g.fill();
    g.save(); g.beginPath(); g.arc(x, y, R, 0, 7); g.clip();
    g.strokeStyle = '#fff'; g.lineWidth = .8;
    for (i = 0; i < 12; i++) line(function (t) { return [(t - .5) * Math.PI, i * Math.PI / 6 + a]; }, 22, R);
    for (i = 1; i < 6; i++) line(function (t) { return [(i / 6 - .5) * Math.PI, t * Math.PI * 2]; }, 48, R);
    g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
    for (j = 0; j < pts.length; j++) {
      p = pt(pts[j][0] * .92, pts[j][1] + a); if (p[2] < .12) continue;
      g.globalAlpha = Math.min(1, (p[2] - .12) * 1.5) * .92 * flip; g.save(); g.translate(x + p[0] * R, y + p[1] * R); g.rotate(RO * .6); g.scale(.3 + .7 * p[2], .45 + .55 * p[2]);
      g.font = '500 ' + Math.round(R * (s[pts[j][2]].length > 3 ? .12 : .19)) + 'px Newsreader, Georgia, serif'; g.fillText(s[pts[j][2]], 0, 0); g.restore();
    }
    g.restore(); g.globalAlpha = 1;
    // bóng đêm
    gr = g.createLinearGradient(x - R * .7, y - R * .7, x + R * .8, y + R * .8); gr.addColorStop(.42, 'rgba(5,8,22,0)'); gr.addColorStop(.9, 'rgba(5,8,22,.86)'); g.fillStyle = gr; g.beginPath(); g.arc(x, y, R + .5, 0, 7); g.fill();
    // quỹ đạo phía trước
    g.globalAlpha = .5; g.strokeStyle = '#aab8ea'; g.lineWidth = 1; ring(P.r * 1.5, .3, 0, Math.PI); P.one || ring(P.r * 1.82, .3, 0, Math.PI);
    moon(a * 1.7, 1.5, 5, true); P.one || moon(-a * 1.05 + 2, 1.82, 8, true); g.globalAlpha = 1;
  }
  function line(f, n, R) {
    var k, p, q = null; for (k = 0; k <= n; k++) { var v = f(k / n); p = pt(v[0], v[1]); if (q && p[2] > 0 && q[2] > 0) { g.globalAlpha = .2 * Math.min(1, p[2] * 1.6); g.beginPath(); g.moveTo(P.x + q[0] * R, P.y + q[1] * R); g.lineTo(P.x + p[0] * R, P.y + p[1] * R); g.stroke(); } q = p; }
  }
  function moon(t, k, r, front) {
    var s = Math.sin(t); if ((s >= 0) !== front) return; var u = Math.cos(t) * P.r * k, v = s * P.r * k * .3, mx = P.x + u * cr - v * sr, my = P.y + u * sr + v * cr;
    g.globalAlpha = 1; g.fillStyle = r > 6 ? '#f2b866' : '#c9d4f7'; g.beginPath(); g.arc(mx, my, r * (.85 + .25 * s), 0, 7); g.fill();
  }
  // Quả cầu quay rất chậm khi đứng yên: vẽ 30 khung/giây (máy yếu 15) là đủ mượt, đỡ giật cho điện thoại;
  // chỉ khi đang chuyển môn mới vẽ mỗi khung.
  var idleGap = (window.EduLite && EduLite.on) || root.classList.contains('mo-q-low') || (navigator.hardwareConcurrency || 8) <= 4 ? 66 : 33;
  function frame(now) {
    raf = 0;
    if (!next && flip >= 1 && last && now - last < idleGap) { kick(); return; }
    var dt = Math.min(.05, (now - last) / 1000); last = now;
    if (next) { flip = Math.max(0, flip - dt * 5); if (!flip) { cur = next; next = null; } } else if (flip < 1) flip = Math.min(1, flip + dt * 2.4);
    var to = rgb(C.by(next || cur).c); col = col.map(function (v, i) { return v + (to[i] - v) * Math.min(1, dt * 6); });
    a += dt * (.16 + 3.2 * (next ? 1 - flip * .4 : Math.pow(1 - flip, 2)));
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
  function init() { dress(); mark(); size(); change(); kick(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
