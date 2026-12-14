/* =====================================================================
   Heliora — hệ hành tinh môn học + intro
   - Nền (sao, quỹ đạo, vành chia độ) là 1 canvas, CHỈ vẽ lại khi camera đổi (intro, cuộn, đổi cỡ).
   - Hành tinh là 7 thẻ <a> thật, di chuyển bằng transform → bấm được, dùng bàn phím được.
   - Chu kì theo định luật Kepler III: T ∝ a^1,5 (bán kính và thời gian đã thu nhỏ).
   - Intro dùng CHÍNH camera này: bắt đầu ở sát mặt trời rồi lùi về vị trí của trang → không có lớp phủ phải gỡ.
   - Dừng hẳn khi khuất màn hình / ẩn tab / giảm chuyển động. Chế độ nhẹ VẪN quay (chỉ 7 transform mỗi khung), nhưng canvas vẽ ở độ phân giải thấp hơn.
   ===================================================================== */
(function () {
  'use strict';
  var A = [0.27, 0.38, 0.5, 0.62, 0.75, 0.88, 1.0], PH = [0.5, 2.6, 4.4, 5.75, 1.4, 3.3, 6.1], T0 = 20;
  var clamp = function (x) { return x < 0 ? 0 : x > 1 ? 1 : x; }, seg = function (t, a, b) { return clamp((t - a) / (b - a)); };
  var out = function (x) { return 1 - Math.pow(1 - x, 3); }, io = function (x) { return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
  function create(o) {
    var host = o.host, cv = host.querySelector('canvas'), g = cv.getContext('2d'), planets = [].slice.call(host.querySelectorAll('.pl')), logo = host.querySelector('.or-logo'), shade = planets.map(function (p) { return p.querySelector('.sh'); });
    var W = 0, H = 0, D = 1, home = null, stars = [], cam = null, raf = 0, vis = true, still = !!o.still, T = 20, last = 0, intro = null, hover = -1, scrollK = 0, edge = 0;
    (function () { var s = 7; var r = function () { s = (s * 16807) % 2147483647; return s / 2147483647; }; for (var i = 0; i < 230; i++) stars.push([r(), r(), Math.pow(r(), 3) * 1.25 + .35, r() * .55 + .2, r() * .8 + .2]); })();
    function size() {
      W = host.clientWidth; H = host.clientHeight; D = Math.min(window.devicePixelRatio || 1, window.EduLite && EduLite.on ? 1.25 : 1.75);
      cv.width = Math.round(W * D); cv.height = Math.round(H * D);
      var wide = W >= 900;
      home = wide ? { x: W * .705, y: H * .5, r: Math.min(W * .325, H * .64), k: .54, rot: -.26 } : { x: W * .5, y: Math.min(H * .28, W * .52), r: Math.min(W * .53, H * .33), k: .5, rot: -.26 };
      // mép phải của khối chữ: hành tinh đi sau khối này thì mờ dần và không bắt chuột, để không đè lên nút
      edge = 0; if (wide && o.avoid) { var hr = host.getBoundingClientRect(); o.avoid().forEach(function (n) { edge = Math.max(edge, n.getBoundingClientRect().right - hr.left); }); }
      if (!intro) paint(1);
    }
    function pos(i, a, c) { var r = A[i] * c.r, x = Math.cos(a) * r, y = Math.sin(a) * r * c.k, cs = Math.cos(c.rot), sn = Math.sin(c.rot); return [c.x + x * cs - y * sn, c.y + x * sn + y * cs, Math.sin(a)]; }
    // p: tiến trình intro 0..1 (1 = trạng thái trang)
    function paint(p) {
      var c = home, sA = 1, oP = 1, sun = 1, tk = 1;
      if (p < 1) {
        var m = io(seg(p, .62, 1)), z = 2.5 - 1.1 * out(seg(p, 0, .62));
        c = { x: W / 2 + (home.x - W / 2) * m, y: H / 2 + (home.y - H / 2) * m, r: home.r * (z + (1 - z) * m), k: .2 + (home.k - .2) * io(seg(p, .1, .9)), rot: -.75 + (home.rot + .75) * io(seg(p, .05, .95)) };
        sA = out(seg(p, 0, .25)); oP = p; sun = out(seg(p, .3, .55)); tk = out(seg(p, .4, .7));
      } else if (scrollK) c = { x: home.x, y: home.y, r: home.r * (1 + scrollK * .1), k: home.k + scrollK * .3, rot: home.rot * (1 - scrollK * .6) };
      cam = c;
      g.setTransform(D, 0, 0, D, 0, 0); g.clearRect(0, 0, W, H);
      var zf = c.r / home.r, i;
      for (i = 0; i < stars.length; i++) { var s = stars[i], f = 1 + (zf - 1) * s[4] * .35, x = (s[0] * W - c.x) * f + c.x, y = (s[1] * H - c.y) * f + c.y - scrollK * 60 * s[4]; if (x < 0 || y < 0 || x > W || y > H) continue; g.globalAlpha = s[3] * sA; g.fillStyle = '#dfe6ff'; g.fillRect(x, y, s[2], s[2]); }
      g.save(); g.translate(c.x, c.y); g.rotate(c.rot);
      for (i = 0; i < 7; i++) {
        var q = p < 1 ? io(seg(oP, .1 + i * .05, .45 + i * .05)) : 1; if (!q) continue;
        g.globalAlpha = (i === hover ? .95 : .34); g.strokeStyle = i === hover ? planets[i].style.getPropertyValue('--c') : '#8ea2dd'; g.lineWidth = i === hover ? 1.6 : 1;
        g.beginPath(); g.ellipse(0, 0, A[i] * c.r, A[i] * c.r * c.k, 0, PH[i], PH[i] + Math.PI * 2 * q); g.stroke();
      }
      if (tk > 0) { // vành chia độ như trên dụng cụ thiên văn: vạch 5°, vạch dài 30°
        g.globalAlpha = .42 * tk; g.strokeStyle = '#8ea2dd'; g.lineWidth = 1; g.beginPath();
        for (i = 0; i < 72 * tk; i++) { var an = i * Math.PI / 36, r1 = c.r * 1.07, r2 = r1 + (i % 6 ? c.r * .014 : c.r * .036), cx = Math.cos(an), sy = Math.sin(an) * c.k; g.moveTo(cx * r1, sy * r1); g.lineTo(cx * r2, sy * r2); }
        g.stroke();
      }
      g.restore();
      if (sun > 0) { var R = home.r * .052 * (p < 1 ? 1 + (zf - 1) * .4 : 1) * sun, gr = g.createRadialGradient(c.x, c.y, 0, c.x, c.y, R * 5.5); gr.addColorStop(0, 'rgba(242,184,102,.42)'); gr.addColorStop(.35, 'rgba(242,184,102,.1)'); gr.addColorStop(1, 'rgba(242,184,102,0)'); g.globalAlpha = sun; g.fillStyle = gr; g.beginPath(); g.arc(c.x, c.y, R * 5.5, 0, 7); g.fill(); g.fillStyle = '#f2b866'; g.beginPath(); g.arc(c.x, c.y, R, 0, 7); g.fill(); g.fillStyle = 'rgba(255,240,214,.85)'; g.beginPath(); g.arc(c.x - R * .22, c.y - R * .24, R * .5, 0, 7); g.globalAlpha = .28 * sun; g.fill(); }
      g.globalAlpha = 1;
      if (logo && p < 1) { var lo = out(seg(p, .42, .58)) * (1 - seg(p, .64, .76)); logo.style.opacity = lo; logo.style.transform = 'translate(' + c.x + 'px,' + c.y + 'px) translate(-50%,-50%) scale(' + (.92 + .08 * out(seg(p, .42, .62)) + .12 * seg(p, .64, .8)) + ')'; }
      place(p);
    }
    function place(p) {
      var Q = [], gap = W < 900 ? 46 : 58;
      for (var i = 0; i < planets.length; i++) {
        var a = PH[i] - T / (T0 * Math.pow(A[i] / A[0], 1.5)) * Math.PI * 2, q = pos(i, a, cam), v = p < 1 ? out(seg(p, .6 + i * .03, .78 + i * .03)) : 1, e = planets[i];
        e.style.transform = 'translate3d(' + q[0].toFixed(1) + 'px,' + q[1].toFixed(1) + 'px,0) scale(' + ((.9 + .16 * q[2]) * v).toFixed(3) + ')'; var fd = edge ? clamp((q[0] - edge - 26) / 60) : 1; e.style.opacity = v * fd; e.style.pointerEvents = fd < .3 ? 'none' : '';
        // mặt sáng luôn quay về phía mặt trời
        if (shade[i]) shade[i].style.transform = 'rotate(' + Math.atan2(cam.y - q[1], cam.x - q[0]).toFixed(2) + 'rad)';
        Q.push(q); e.style.zIndex = 10 + Math.round(q[2] * 8);
      }
      // hai môn lướt qua nhau: môn ở xa hơn tạm ẩn nhãn để chữ không chồng lên nhau
      planets.forEach(function (e, i) { e.classList.toggle('near', Q.some(function (o, j) { return j !== i && Math.abs(o[0] - Q[i][0]) < gap && Math.abs(o[1] - Q[i][1]) < gap + 8 && (o[2] > Q[i][2] || (o[2] === Q[i][2] && j > i)); })); });
    }
    function frame(now) {
      raf = 0; var raw = Math.min(250, now - last) / 1000, dt = Math.min(.05, raw); last = now;
      if (intro) { intro.t += raw; T += dt * .6; var p = Math.min(1, intro.t / intro.d); if (p >= .74 && !intro.ui) { intro.ui = 1; o.onReveal && o.onReveal(); } paint(p); if (p >= 1) end(); }
      else { if (hover < 0) T += dt; place(1); }
      kick();
    }
    function kick() { if (!raf && vis && !document.hidden && (intro || !still)) { if (!last) last = performance.now(); raf = requestAnimationFrame(frame); } }
    function end() { var i = intro; intro = null; if (logo) logo.style.opacity = 0; if (i && !i.ui) o.onReveal && o.onReveal(); paint(1); o.onDone && o.onDone(); }
    planets.forEach(function (e, i) {
      var on = function () { hover = i; if (!intro) paint(1); }, off = function () { hover = -1; if (!intro) paint(1); };
      e.addEventListener('pointerenter', on); e.addEventListener('pointerleave', off); e.addEventListener('focus', on); e.addEventListener('blur', off);
    });
    var sq = 0;
    addEventListener('scroll', function () { if (still || intro || !vis || sq) return; sq = requestAnimationFrame(function () { sq = 0; var k = clamp(scrollY / (H || 1)); if (Math.abs(k - scrollK) > .002) { scrollK = k; paint(1); } }); }, { passive: true });
    new IntersectionObserver(function (es) { vis = es[0].isIntersecting; last = 0; kick(); }).observe(host);
    document.addEventListener('visibilitychange', function () { last = 0; kick(); });
    new ResizeObserver(size).observe(host); size(); kick();
    return { play: function (sec) { intro = { t: 0, d: sec }; last = 0; paint(0); kick(); }, skip: function () { if (intro) end(); }, get playing() { return !!intro; }, get still() { return still; }, _paint: paint };
  }
  window.Orrery = { create: create };
})();
