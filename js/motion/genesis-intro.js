/* =====================================================================
   EduStudio 10 — "The Genesis of Knowledge" (intro điện ảnh ~3,4 s)
   Canvas 2D (không cần WebGL → cũng chính là bản dự phòng) · không tải asset.
   Kịch bản:
     0.0–0.9  điểm sáng hình thành trên nền mực đen sâu
     0.5–1.5  đường hình học nối các điểm · mặt phẳng phối cảnh được dựng
     1.0–2.1  quỹ đạo vẽ thành hệ thống · ký hiệu khoa học hiện như manh mối
     1.9–2.8  mọi điểm hội tụ thành wordmark "EduStudio 10"
     2.7–3.4  camera đẩy vào (zoom + mở mắt) → lộ homepage
   - Chỉ phát 1 lần mỗi phiên · có nút Bỏ qua / phím Esc / Enter / click
   - prefers-reduced-motion → không phát · mobile → bản nhẹ (ít điểm, ngắn hơn)
   - Không chặn tương tác lâu, tự gỡ khỏi DOM khi xong, không vòng lặp vô hạn.
   ===================================================================== */
(function () {
  'use strict';
  var KEY = 'edu_genesis_v1';
  var DEBUG = /[?&]genesis=debug\b/.test(location.search); // chỉ để kiểm thử: dừng ở mốc thời gian chọn
  try { if (!DEBUG && sessionStorage.getItem(KEY)) return; } catch (e) { }
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (window.EduLite && window.EduLite.on && !DEBUG) return; // máy yếu: vào thẳng trang
  if (/[?&](room|join|code|id)=/i.test(location.search)) return;
  if (document.hidden && !DEBUG) return; // mở trong tab nền → không phát (rAF bị dừng, người dùng không xem) // vào thẳng phòng thi / đề → không chen intro

  var small = Math.min(window.innerWidth, window.innerHeight) < 600 || !(window.matchMedia && matchMedia('(pointer: fine)').matches);
  var DUR = small ? 2.6 : 3.4;
  var N = small ? 140 : 300;
  var INK = '#070a1c', IVORY = '244,234,216', ORANGE = '255,122,26', CYAN = '34,211,238';

  var ov = document.createElement('div');
  ov.className = 'eg-intro';
  ov.setAttribute('role', 'presentation');
  ov.innerHTML = '<canvas aria-hidden="true"></canvas><button type="button" class="eg-skip">Bỏ qua intro ›</button><span class="eg-sr" aria-live="polite">EduStudio 10 — The Science of Discovery</span>';
  var cv = ov.querySelector('canvas'), g = cv.getContext('2d');
  var W = 0, H = 0, DPR = Math.min(window.devicePixelRatio || 1, small ? 1.5 : 2);
  var pts = [], targets = [], t0 = 0, raf = 0, done = false;
  /* v16: đồng hồ kịch bản tiến theo khung hình (tối đa 0,1 s mỗi khung) → khi trang nặng làm nghẽn luồng chính,
     intro TẠM CHỮNG thay vì nhảy cóc. Trước pha hội tụ, intro chờ trang + cảnh 3D sẵn sàng (giữ cảnh quỹ đạo
     đang quay), để khi intro tắt người dùng thấy ngay trang đã dựng xong. Chờ tối đa HOLD_MAX giây. */
  var clock = 0, amb = 0, last = 0, HOLD_AT = 1.85, HOLD_MAX = 6;
  function pageReady() {
    if (document.readyState !== 'complete') return false;
    var H = window.EduMotionHero, st = document.querySelector('.mo-stage');
    return !st || !H || H.running || H.failed;
  }

  function rnd(a, b) { return a + Math.random() * (b - a); }
  function ease(x) { return x < 0 ? 0 : x > 1 ? 1 : 1 - Math.pow(1 - x, 3); }
  function easeIO(x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
  function seg(t, a, b) { return ease((t - a) / (b - a)); }

  function resize() {
    W = window.innerWidth; H = window.innerHeight;
    cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
    cv.style.width = W + 'px'; cv.style.height = H + 'px';
    g.setTransform(DPR, 0, 0, DPR, 0, 0);
    sampleWordmark();
  }
  // Lấy mẫu toạ độ điểm ảnh của chữ → đích hội tụ
  function sampleWordmark() {
    var c = document.createElement('canvas'), fs = Math.min(W * 0.11, 120);
    c.width = Math.ceil(W); c.height = Math.ceil(fs * 1.6);
    var x = c.getContext('2d');
    x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.font = '700 ' + fs + 'px "Space Grotesk", "Plus Jakarta Sans", system-ui, sans-serif';
    x.fillText('EduStudio 10', c.width / 2, c.height / 2);
    var d = x.getImageData(0, 0, c.width, c.height).data, cand = [], step = Math.max(3, Math.round(fs / 22));
    for (var yy = 0; yy < c.height; yy += step) for (var xx = 0; xx < c.width; xx += step) if (d[(yy * c.width + xx) * 4 + 3] > 128) cand.push([xx, yy + H / 2 - c.height / 2]);
    targets = [];
    for (var i = 0; i < N; i++) targets.push(cand.length ? cand[Math.floor(i / N * cand.length)] : [W / 2, H / 2]);
  }
  function seed() {
    pts = [];
    for (var i = 0; i < N; i++) {
      var a = rnd(0, Math.PI * 2), r = Math.pow(Math.random(), .6) * Math.min(W, H) * .48;
      pts.push({ x: W / 2 + Math.cos(a) * r * 1.35, y: H / 2 + Math.sin(a) * r * .8, z: rnd(.3, 1), d: rnd(0, .7), hot: Math.random() < .08 });
    }
  }
  var CLUES = [['∑', -.30, -.22], ['v⃗', .28, -.26], ['λ', -.36, .18], ['e⁻', .34, .2], ['∫', .02, -.36], ['F = ma', -.14, .3], ['π', .17, .34]];

  function frame(now) {
    if (done) return;
    if (!t0) { t0 = now; last = now; }
    var dt = Math.min((now - last) / 1000, 0.1); last = now;
    amb += dt;
    var holding = clock >= HOLD_AT && !pageReady() && (now - t0) / 1000 < HOLD_MAX;
    if (!holding) clock += dt * (3.4 / DUR); // kịch bản viết cho 3,4 s, co lại trên mobile
    var t = DEBUG && window.__egT != null ? window.__egT : clock;
    var cx = W / 2, cy = H / 2;
    g.setTransform(DPR, 0, 0, DPR, 0, 0);
    g.globalCompositeOperation = 'source-over';
    g.fillStyle = INK; g.fillRect(0, 0, W, H);
    var vg = g.createRadialGradient(cx, cy, 0, cx, cy, Math.max(W, H) * .7);
    vg.addColorStop(0, 'rgba(30,40,90,.35)'); vg.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = vg; g.fillRect(0, 0, W, H);

    // camera: đẩy vào cuối cảnh
    var push = easeIO((t - 2.7) / .7), zoom = 1 + push * 2.4;
    g.translate(cx, cy); g.scale(zoom, zoom); g.translate(-cx, -cy);

    // mặt phẳng phối cảnh (lưới toạ độ) dựng lên
    var pl = seg(t, .5, 1.5) * (1 - seg(t, 2.1, 2.7));
    if (pl > 0) {
      g.lineWidth = 1 / zoom;
      var hz = cy + H * .08, rows = 9;
      for (var i = 0; i <= rows; i++) {
        var k = i / rows, y = hz + Math.pow(k, 1.8) * H * .45;
        g.strokeStyle = 'rgba(' + CYAN + ',' + (.05 + .18 * k) * pl + ')';
        g.beginPath(); g.moveTo(cx - W * .6 * pl, y); g.lineTo(cx + W * .6 * pl, y); g.stroke();
      }
      for (i = -8; i <= 8; i++) {
        g.strokeStyle = 'rgba(' + CYAN + ',' + .12 * pl + ')';
        g.beginPath(); g.moveTo(cx + i * 6, hz); g.lineTo(cx + i * W * .09 * pl, hz + H * .45); g.stroke();
      }
    }

    // vị trí điểm: hình thành → trôi nhẹ → hội tụ về wordmark
    var conv = easeIO((t - 1.9) / .9);
    var drift = amb * .35;
    for (i = 0; i < N; i++) {
      var p = pts[i], tg = targets[i];
      var ox = p.x + Math.cos(drift + i) * 6 * p.z, oy = p.y + Math.sin(drift * 1.3 + i) * 6 * p.z;
      p.cx = ox + (tg[0] - ox) * conv; p.cy = oy + (tg[1] - oy) * conv;
      p.a = seg(t, p.d * .9, p.d * .9 + .35);
    }
    // đường hình học nối các điểm gần nhau (lưới tam giác lỏng)
    var ln = seg(t, .5, 1.4) * (1 - conv);
    if (ln > 0.01) {
      g.lineWidth = .7 / zoom;
      for (i = 0; i < N; i += 2) {
        var a = pts[i];
        for (var j = i + 1; j < Math.min(N, i + 14); j++) {
          var b = pts[j], dx = a.cx - b.cx, dy = a.cy - b.cy, dd = dx * dx + dy * dy;
          if (dd < 9000) { g.strokeStyle = 'rgba(' + IVORY + ',' + (.22 * ln * (1 - dd / 9000)) + ')'; g.beginPath(); g.moveTo(a.cx, a.cy); g.lineTo(b.cx, b.cy); g.stroke(); }
        }
      }
    }
    // quỹ đạo tạo thành hệ thống
    var orb = seg(t, 1.0, 2.0) * (1 - seg(t, 2.0, 2.6));
    if (orb > 0) {
      g.lineWidth = 1.2 / zoom;
      [[.34, .12, .3, ORANGE], [.3, .16, -.5, CYAN], [.26, .2, 1.2, IVORY]].forEach(function (o, k) {
        g.save(); g.translate(cx, cy); g.rotate(o[2] + amb * .15 * (k % 2 ? -1 : 1));
        g.strokeStyle = 'rgba(' + o[3] + ',' + .55 * orb + ')';
        g.beginPath(); g.ellipse(0, 0, W * o[0] * .7, H * o[1] * 1.4, 0, 0, Math.PI * 2 * orb); g.stroke();
        var ang = amb * (1.6 + k * .4); g.fillStyle = 'rgba(' + o[3] + ',' + orb + ')';
        g.beginPath(); g.arc(Math.cos(ang) * W * o[0] * .7, Math.sin(ang) * H * o[1] * 1.4, 2.6 / zoom, 0, 7); g.fill();
        g.restore();
      });
    }
    // điểm sáng
    for (i = 0; i < N; i++) {
      p = pts[i]; if (p.a <= 0) continue;
      var col = p.hot ? ORANGE : (conv > .5 ? IVORY : (i % 5 ? IVORY : CYAN));
      g.fillStyle = 'rgba(' + col + ',' + (.45 + .55 * p.z) * p.a + ')';
      var rr = (p.hot ? 2.2 : 1.3) * (1 + conv * .4) / Math.sqrt(zoom);
      g.beginPath(); g.arc(p.cx, p.cy, rr, 0, 7); g.fill();
    }
    // ký hiệu khoa học như manh mối
    var cl = seg(t, 1.1, 1.6) * (1 - seg(t, 1.9, 2.3));
    if (cl > 0) {
      g.textAlign = 'center'; g.textBaseline = 'middle';
      g.font = 'italic 600 ' + Math.round(Math.min(W, H) * .045) + 'px "Cambria Math", "Times New Roman", serif';
      CLUES.forEach(function (c, k) {
        var lag = seg(t, 1.1 + k * .06, 1.5 + k * .06) * cl;
        g.fillStyle = 'rgba(' + (k % 3 === 0 ? ORANGE : IVORY) + ',' + .8 * lag + ')';
        g.fillText(c[0], cx + c[1] * W, cy + c[2] * H - (1 - lag) * 10);
      });
    }
    // wordmark nét thật hiện dần khi các điểm đã về đích
    var wm = seg(t, 2.25, 2.65);
    if (wm > 0) {
      var fs = Math.min(W * 0.11, 120);
      g.textAlign = 'center'; g.textBaseline = 'middle';
      g.font = '700 ' + fs + 'px "Space Grotesk", "Plus Jakarta Sans", system-ui, sans-serif';
      var full = g.measureText('EduStudio 10').width, head = g.measureText('EduStudio ').width;
      g.textAlign = 'left';
      g.fillStyle = 'rgba(' + IVORY + ',' + wm + ')';
      g.fillText('EduStudio', cx - full / 2, cy);
      g.fillStyle = 'rgba(' + ORANGE + ',' + wm + ')';
      g.fillText('10', cx - full / 2 + head, cy);
      g.textAlign = 'center';
    }
    // dòng phụ đề sau khi hội tụ
    var tag = seg(t, 2.35, 2.7) * (1 - push);
    if (tag > 0) {
      g.font = '600 ' + Math.round(Math.max(11, Math.min(W * .014, 15))) + 'px "JetBrains Mono", ui-monospace, monospace';
      g.fillStyle = 'rgba(' + ORANGE + ',' + tag + ')';
      g.textAlign = 'center';
      g.fillText('THE SCIENCE OF DISCOVERY', cx, cy + Math.min(W * .11, 120) * .9);
    }
    ov.style.opacity = String(1 - seg(t, 3.05, 3.4));
    if (t >= 3.4 && !DEBUG) return finish();
    raf = requestAnimationFrame(frame);
  }

  function finish() {
    if (done) return;
    done = true; cancelAnimationFrame(raf);
    try { sessionStorage.setItem(KEY, '1'); } catch (e) { }
    window.removeEventListener('resize', resize);
    document.removeEventListener('keydown', onKey, true);
    ov.classList.add('eg-out');
    setTimeout(function () { ov.remove(); }, 260);
    document.documentElement.classList.remove('eg-playing');
    try { window.dispatchEvent(new CustomEvent('edu:genesis-done')); } catch (e) { }
  }
  function onKey(e) { if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') { e.preventDefault(); finish(); } }

  function start() {
    document.body.appendChild(ov);
    document.documentElement.classList.add('eg-playing');
    resize(); seed();
    window.addEventListener('resize', resize);
    document.addEventListener('keydown', onKey, true);
    document.addEventListener('visibilitychange', function () { if (document.hidden && !DEBUG) finish(); });
    ov.addEventListener('click', finish);
    ov.querySelector('.eg-skip').focus({ preventScroll: true });
    raf = requestAnimationFrame(frame);
    if (!DEBUG) setTimeout(finish, (DUR + HOLD_MAX) * 1000 + 1500); // an toàn: tab ẩn / rAF bị bóp → vẫn tự kết thúc
  }
  window.EduGenesis = { skip: finish, get playing() { return !done && !!ov.parentNode; }, get clock() { return clock; } };
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
