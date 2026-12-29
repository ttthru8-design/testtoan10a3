/* =====================================================================
   Heliora — hành trình qua vòng kinh tuyến (cảnh cuộn của trang chủ) + hệ hành tinh + intro
   Cuộn trang = vị trí máy quay. Trang vẫn cuộn bằng thanh cuộn của trình duyệt, không chặn, không giật vị trí.

     0,00–0,14  mở đầu: cổng ở xa, tiêu đề và hai nút
     0,04–0,70  máy quay tiến theo trục cổng, mỗi lớp phóng theo phối cảnh F/(z − cam)
     0,26–0,48  một dòng dẫn
     0,40–0,56  đi qua hai trụ, vòng chia độ, hai vòng trong
     0,52–0,74  hệ hành tinh mở ra (chu kì theo Kepler III: T ∝ a^1,5)
     0,76–0,94  bảy hành tinh rời quỹ đạo, xếp lên cung chia độ thành bảng chọn môn
     0,94–1,00  giữ yên

   - Cảnh là MỘT canvas, chỉ vẽ lại khi máy quay đổi. Hành tinh là 7 thẻ <a> thật, dịch bằng transform.
   - Khuất màn hình, ẩn tab hoặc đã xếp xong: dừng hẳn vòng lặp.
   - Giảm chuyển động hoặc màn hình thấp (CSS cùng điều kiện): cảnh mở đầu đứng yên, bảng môn là khu bên dưới.
   - Ảnh lớp dựng bằng tools/hanh-trinh; ảnh chưa tải kịp thì cảnh vẫn chạy với sao và hành tinh.
   ===================================================================== */
(function () {
  'use strict';
  var A = [0.27, 0.38, 0.5, 0.62, 0.75, 0.88, 1.0], PH = [0.5, 2.6, 4.4, 5.75, 1.4, 3.3, 6.1], T0 = 20, TAU = Math.PI * 2;
  var clamp = function (x) { return x < 0 ? 0 : x > 1 ? 1 : x; }, seg = function (t, a, b) { return clamp((t - a) / (b - a)); }, mix = function (a, b, t) { return a + (b - a) * t; };
  var out = function (x) { return 1 - Math.pow(1 - x, 3); }, io = function (x) { return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }, smooth = function (x) { return x * x * (3 - 2 * x); };
  // z: độ sâu; e: nửa cạnh ảnh theo đơn vị bán kính vòng; r: bán kính vòng; hole: lỗ trong (ngoài màn hình thì thôi vẽ)
  var CAM0 = -6, CAM1 = 2.5, LAYERS = [{ n: 'vong-nho', z: 1.75, e: 1.24, r: .60, hole: .9 }, { n: 'vong-trong', z: 1.0, e: 1.24, r: .79, hole: .9 }, { n: 'vong', z: .28, e: 1.24, r: 1, hole: .86 }, { n: 'tru', z: 0, e: 2.1, r: 1, hole: 1.1, dy: .12, box: 1 }];

  function create(o) {
    var host = o.host, sec = o.section, cv = host.querySelector('canvas'), g = cv.getContext('2d', { alpha: true }), planets = [].slice.call(host.querySelectorAll('.pl')), orbs = planets.map(function (p) { return p.querySelector('.sh'); }), logo = host.querySelector('.or-logo');
    var still = !!o.still, small = !!(window.EduLite && EduLite.on) || Math.min(innerWidth, innerHeight) < 700;
    var W = 0, H = 0, D = 1, far = 0, open = null, sys = null, dial = null, motes = [], stars = [], cam = null, img = {}, raf = 0, vis = true, T = 20, last = 0, intro = null, hover = -1, goal = 0, cur = 0, top = 0, span = 1, fresh = 0, stage = '', slow = 0, ql = 1;

    (function () { var s = 7, r = function () { s = (s * 16807) % 2147483647; return s / 2147483647; }, i; for (i = 0; i < 110; i++) stars.push([r(), r(), Math.pow(r(), 3) * 1.2 + .4, r() * .5 + .2]); for (i = 0; i < 64; i++) { var a = r() * TAU, d = .5 + r() * 2.6; motes.push([Math.cos(a) * d, Math.sin(a) * d * .8, CAM0 + .8 + r() * 9.5, .25 + r() * .5]); } })();

    // ---------- Ảnh: nạp sau khi trang đã vẽ, mỗi ảnh hiện dần khi giải nén xong. ImageBitmap giữ bản đã giải nén nên không khựng lúc cuộn ----------
    function load() {
      var tail = small ? '-m.webp?v=1' : '.webp?v=1', tall = innerHeight > innerWidth * 1.05;
      ['dat', 'trang', 'tru', 'vong', 'vong-trong', 'vong-nho', 'troi'].forEach(function (n) {
        var im = new Image(); im.decoding = 'async'; im.src = 'images/hanh-trinh/' + n + (n === 'troi' ? (tall || small ? '-m.webp?v=1' : '.webp?v=1') : tail);
        (im.decode ? im.decode() : new Promise(function (y, x) { im.onload = y; im.onerror = x; })).then(function () { return window.createImageBitmap ? createImageBitmap(im) : im; }).then(function (bm) { img[n] = { im: bm, t: performance.now(), w: im.naturalWidth, h: im.naturalHeight }; fresh = performance.now() + 700; kick(); }).catch(function () { });
      });
    }
    function size() {
      W = host.clientWidth; H = host.clientHeight; if (!W || !H) return;
      var lite = window.EduLite && EduLite.on; D = Math.min(window.devicePixelRatio || 1, lite ? 1.25 : 2, Math.sqrt((lite ? 1.4e6 : 3.2e6) / (W * H))) * ql;
      cv.width = Math.round(W * D); cv.height = Math.round(H * D); far = Math.hypot(W, H) / 2;
      var wide = W >= 900;
      open = wide ? { x: W * (W < 1150 ? .74 : .715), y: H * .455, r: Math.min(H * .238, W * (W < 1150 ? .135 : .15)) } : { x: W * .5, y: H * .215, r: Math.min(W * .24, H * .112) };
      sys = wide ? { x: W * .5, y: H * .5, r: Math.min(W * .42, H * .82), k: .5, rot: -.24 } : { x: W * .5, y: H * .47, r: Math.min(W * .53, H * .36), k: .74, rot: -.26 };
      // bảng môn: bảy hàng trên một cung của vòng chia độ, mặt trời lùi ra ngoài mép trái
      var head = o.head && o.head(), hb = !wide && head ? head.offsetTop + head.offsetHeight + 14 : 0, rh = wide ? Math.min(92, (H - 120) / 7) : Math.min(84, (H - hb - 22) / 7), my = wide ? H * .5 : hb + rh * 3.5, R = Math.max(H * (wide ? .98 : 1.15), rh * 4), px = wide ? W * .50 : 34 + R - Math.sqrt(R * R - 9 * rh * rh);
      dial = { x: px - R, y: my, r: R, k: 1, rot: 0, rows: planets.map(function (p, i) { var y = (i - 3) * rh; return [px - R + Math.sqrt(R * R - y * y), my + y]; }) };
      host.style.setProperty('--rh', rh.toFixed(1) + 'px'); planets.forEach(function (p, i) { p.style.setProperty('--rw', Math.max(120, W - dial.rows[i][0] - (wide ? Math.max(28, (W - 1240) / 2) : 14)).toFixed(0) + 'px'); });
      var b = sec.getBoundingClientRect(); top = b.top + scrollY; span = Math.max(1, sec.offsetHeight - H);
      if (!intro) { goal = still ? 0 : clamp((scrollY - top) / span); if (!cam) cur = goal; } paint();
    }

    // ---------- Máy quay: T 0..1 = quãng đường qua cổng ----------
    function travel(p) { var t = seg(p, .04, .70); return t < .5 ? 2 * t * t * .9 + t * .1 : 1 - (2 * (1 - t) * (1 - t) * .9 + (1 - t) * .1); }
    function view(p, k) { // k: 0 toàn cảnh cuộn, 1 = trạng thái hệ hành tinh (dùng cho intro)
      var t = k == null ? travel(p) : k, c = smooth(seg(t, 0, .55)), z = CAM0 + (CAM1 - CAM0) * t, L = k == null ? seg(p, .76, .94) : 0;
      var x = mix(open.x, sys.x, c), y = mix(open.y, sys.y, c), r0 = open.r * .42, depth = (CAM1 - CAM0) / (1 - r0 / sys.r), un = smooth(seg(t, .72, 1));
      var s = { x: x, y: y, r: r0 * depth / (depth - (z - CAM0)), k: mix(.30, sys.k, un), rot: mix(-.5, sys.rot, un), t: t, z: z, L: L, gx: x, gy: y };
      if (L) { var m = io(L); s.x = mix(sys.x, dial.x, m); s.y = mix(sys.y, dial.y, m); s.r = mix(sys.r, dial.r, m); s.k = mix(sys.k, 1, m); s.rot = mix(sys.rot, 0, m); }
      return s;
    }
    function alpha(n) { var i = img[n]; return i ? clamp((performance.now() - i.t) / 600) : 0; }

    function paint() {
      if (!W) return;
      var p = cur, q = intro ? Math.min(1, intro.t / intro.d) : 1, back = 0, c, i, sunA = 1, orbA = 1, tick = 0, a;
      if (q < 1) { // intro: gần mặt trời → thấy cả hệ → lùi qua cổng về vị trí mở đầu
        back = io(seg(q, .60, 1)); c = view(0, 1 - back);
        if (!back) { var zf = 2.3 - 1.3 * out(seg(q, 0, .6)); c.r = sys.r * zf; c.k = mix(.16, sys.k, io(seg(q, .06, .6))); c.rot = mix(-.8, sys.rot, io(seg(q, .04, .6))); }
        sunA = out(seg(q, .2, .42));
      } else c = view(p);
      cam = c;
      g.setTransform(D, 0, 0, D, 0, 0); g.globalAlpha = 1; g.fillStyle = '#060a18'; g.fillRect(0, 0, W, H);
      // 1. Trời: xa nhất, gần như đứng yên
      a = alpha('troi') * (q < 1 ? out(seg(q, 0, .3)) : 1);
      if (a) { var S = img.troi, sc = Math.max(W / S.w, H / S.h) * (1.04 + .16 * c.t + .06 * c.L); g.globalAlpha = a * (1 - .45 * c.L); g.drawImage(S.im, W / 2 - S.w * sc / 2 - (c.gx - W / 2) * .06 - c.L * W * .02, H / 2 - S.h * sc / 2 - (c.gy - H / 2) * .06, S.w * sc, S.h * sc); }
      if (a < 1) { g.fillStyle = '#dfe6ff'; for (i = 0; i < stars.length; i++) { g.globalAlpha = stars[i][3] * (1 - a); g.fillRect(stars[i][0] * W, stars[i][1] * H, stars[i][2], stars[i][2]); } }
      // 2. Trăng: rất xa
      if (W >= 900 && c.t < .9 && (a = alpha('trang'))) { var mr = open.r * .52 * (1 + c.t * .35), mx = c.gx + open.r * 1.62 * (1 + c.t * 1.1), myy = c.gy - open.r * 1.18 * (1 + c.t * 1.1); g.globalAlpha = a * (1 - seg(c.t, .6, .9)) * (q < 1 ? back : 1); g.drawImage(img.trang.im, mx - mr, myy - mr, mr * 2, mr * 2); }
      // 3. Quầng sáng của mặt trời
      var R = Math.max(open.r * .07, sys.r * .05 * Math.min(1.5, c.r / sys.r)) * sunA * mix(1, 1.5, io(c.L)), glow = mix(open.r * 1.55, Math.max(W, H) * .42, smooth(c.t)) * sunA;
      if (R > 0) { var gr = g.createRadialGradient(c.x, c.y, 0, c.x, c.y, glow); gr.addColorStop(0, 'rgba(255,206,134,.62)'); gr.addColorStop(.1, 'rgba(246,184,104,.30)'); gr.addColorStop(.38, 'rgba(214,142,78,.085)'); gr.addColorStop(1, 'rgba(200,130,80,0)'); g.globalAlpha = 1; g.fillStyle = gr; g.fillRect(c.x - glow, c.y - glow, glow * 2, glow * 2); }
      // 4. Quỹ đạo và cung chia độ
      orbA = (q < 1 ? 1 : 1) * mix(.16, .40, seg(c.t, .6, 1)) * (1 - smooth(seg(c.L, .1, .7)));
      g.save(); g.translate(c.x, c.y); g.rotate(c.rot);
      if (orbA > .004) for (i = 0; i < 7; i++) {
        var pr = q < 1 ? io(seg(q, .08 + i * .045, .38 + i * .045)) : 1; if (!pr) continue; var hot = i === hover && c.t > .9;
        g.globalAlpha = hot ? .95 : orbA; g.strokeStyle = hot ? planets[i].style.getPropertyValue('--c') : '#9fb0e2'; g.lineWidth = hot ? 1.6 : 1; g.beginPath(); g.ellipse(0, 0, A[i] * c.r, A[i] * c.r * c.k, 0, PH[i], PH[i] + TAU * pr); g.stroke();
      }
      tick = c.L ? smooth(seg(c.L, .25, .95)) : 0;
      if (tick) { // cung chia độ của bảng môn: vạch 1°, dài hơn ở 5° và 10°
        g.strokeStyle = '#aebbe6'; g.lineWidth = 1; g.globalAlpha = .42 * tick; g.beginPath(); g.ellipse(0, 0, c.r, c.r * c.k, 0, -1, 1); g.stroke();
        g.globalAlpha = .5 * tick; g.beginPath(); for (i = -44; i <= 44; i++) { var an = i * Math.PI / 180, r1 = c.r * .968, r2 = r1 - (i % 10 ? i % 5 ? 7 : 12 : 20) * tick; g.moveTo(Math.cos(an) * r1, Math.sin(an) * r1 * c.k); g.lineTo(Math.cos(an) * r2, Math.sin(an) * r2 * c.k); } g.stroke();
      }
      g.restore();
      // 5. Mặt trời
      if (R > 0) { var sg = g.createRadialGradient(c.x, c.y, 0, c.x, c.y, R * 1.5); sg.addColorStop(0, '#fff6e4'); sg.addColorStop(.5, '#ffe9c4'); sg.addColorStop(.66, 'rgba(255,196,118,.75)'); sg.addColorStop(1, 'rgba(246,176,96,0)'); g.globalAlpha = sunA; g.fillStyle = sg; g.beginPath(); g.arc(c.x, c.y, R * 1.5, 0, 7); g.fill(); }
      // 6. Mặt đất, rồi cổng: vòng xa trước, trụ gần sau
      if (c.t < .8 && (a = alpha('dat'))) { var G = img.dat, gd = 1 / (1 - c.t * .86), gw = Math.max(Math.max(c.gx, W - c.gx) * 2.06, open.r * 6.2) * gd, gh = gw * G.h / G.w, hy = c.gy + open.r * 1.34 * gd * gd; if (hy < H + gh * .1) { g.globalAlpha = a * (1 - seg(c.t, .62, .8)); g.drawImage(G.im, c.gx - gw / 2, hy - gh * .27, gw, gh); var gb = hy + gh * .73; if (gb < H) { g.fillStyle = '#060a18'; g.fillRect(0, gb - 1, W, H - gb + 1); } } }
      if (c.t < 1) for (i = 0; i < LAYERS.length; i++) {
        var l = LAYERS[i], dz = l.z - c.z; if (dz < .06 || !(a = alpha(l.n))) continue;
        var u = open.r * (l.z - CAM0) / dz * l.r * (-CAM0 / (l.z - CAM0)), hole = u * l.hole; if (hole > (l.box ? Math.max(c.gx, W - c.gx) : far + Math.hypot(c.gx - W / 2, c.gy - H / 2))) continue;
        var e = u * l.e; g.globalAlpha = a * clamp((dz - .06) / .35); g.drawImage(img[l.n].im, c.gx - e, c.gy + (l.dy || 0) * u - e, e * 2, e * 2);
      }
      // 7. Bụi: chỉ di chuyển khi máy quay di chuyển, để cảm được độ sâu
      if (c.t > .02 && c.t < 1) { g.fillStyle = '#d9dff0'; for (i = 0; i < motes.length; i++) { var m = motes[i], d = m[2] - c.z; if (d < .15 || d > 6) continue; var f = open.r * 6 / d, X = c.gx + m[0] * f, Y = c.gy + m[1] * f; if (X < 0 || Y < 0 || X > W || Y > H) continue; g.globalAlpha = m[3] * seg(d, .15, .7) * (1 - d / 6) * seg(c.t, .02, .12); var ms = Math.min(2.6, 3.2 / d + .5); g.fillRect(X, Y, ms, ms); } }
      // 8. Lớp tối sau chữ và chỗ tan vào khu kế tiếp. Vẽ trong canvas: phủ bằng CSS mờ dần làm trình duyệt khựng ở lần cuộn đầu
      var ink = 'rgba(6,10,24,', shadeA = W >= 900 ? 1 - seg(p, .03, .20) : 1 - seg(p, .24, .34), beat = seg(p, .26, .33) * (1 - seg(p, .43, .49)), foot = seg(p, .02, .20), lg;
      if (q < 1) shadeA = back, beat = foot = 0;
      if (performance.now() < fresh) { beat = Math.max(beat, .004); foot = Math.max(foot, .004); shadeA = Math.max(shadeA, .004); } // vẽ mồi lúc tải: GPU chuẩn bị xong trước khi người dùng cuộn
      if (shadeA) { g.globalAlpha = shadeA; if (W >= 900) { lg = g.createLinearGradient(0, 0, W * .58, 0); lg.addColorStop(0, ink + '.78)'); lg.addColorStop(.58, ink + '.5)'); } else { lg = g.createLinearGradient(0, H, 0, H * .32); lg.addColorStop(0, ink + '1)'); lg.addColorStop(.5, ink + '.84)'); } lg.addColorStop(1, ink + '0)'); g.fillStyle = lg; g.fillRect(0, 0, W >= 900 ? W * .58 : W, H); }
      if (beat) { g.globalAlpha = beat; lg = g.createLinearGradient(0, H * .62, 0, H); lg.addColorStop(0, ink + '0)'); lg.addColorStop(.5, ink + '.86)'); lg.addColorStop(1, ink + '.92)'); g.fillStyle = lg; g.fillRect(0, H * .62, W, H * .38); }
      if (foot) { g.globalAlpha = foot; lg = g.createLinearGradient(0, H - 90, 0, H); lg.addColorStop(0, 'rgba(7,11,26,0)'); lg.addColorStop(1, '#070b1a'); g.fillStyle = lg; g.fillRect(0, H - 90, W, 90); }
      g.globalAlpha = 1;
      if (logo) { var lo = q < 1 ? out(seg(q, .40, .55)) * (1 - seg(q, .60, .72)) : 0; logo.style.opacity = lo; if (lo) logo.style.transform = 'translate(' + c.x + 'px,' + c.y + 'px) translate(-50%,-50%) scale(' + (.92 + .08 * out(seg(q, .40, .6))) + ')'; }
      place(q); if (o.onPaint && q >= 1) o.onPaint(p, c);
    }

    function place(q) {
      if (!cam) return; var c = cam, wide = W >= 900, Q = [], gap = wide ? 62 : 48, cs = Math.cos(c.rot), sn = Math.sin(c.rot), grow = clamp(c.r / sys.r), full = c.t > .9;
      for (var i = 0; i < planets.length; i++) {
        var a = PH[i] - T / (T0 * Math.pow(A[i] / A[0], 1.5)) * TAU, r = A[i] * (c.L ? sys.r : c.r), k = c.L ? sys.k : c.k, x = Math.cos(a) * r, y = Math.sin(a) * r * k, z = Math.sin(a);
        if (c.L) { cs = Math.cos(sys.rot); sn = Math.sin(sys.rot); }
        var px = (c.L ? sys.x : c.x) + x * cs - y * sn, py = (c.L ? sys.y : c.y) + x * sn + y * cs, l = c.L ? io(seg(c.L, i * .045, .73 + i * .045)) : 0;
        if (l) { px = mix(px, dial.rows[i][0], l); py = mix(py, dial.rows[i][1], l); }
        var v = q < 1 ? out(seg(q, .36 + i * .03, .52 + i * .03)) : 1, s = mix((.86 + .2 * z) * grow, wide ? 1 : .86, l) * v;
        planets[i].style.transform = 'translate3d(' + px.toFixed(1) + 'px,' + py.toFixed(1) + 'px,0) scale(' + s.toFixed(3) + ')'; planets[i].style.zIndex = l ? 20 : 10 + Math.round(z * 8);
        orbs[i].style.transform = 'rotate(' + Math.atan2(c.y - py, c.x - px).toFixed(2) + 'rad)'; // mặt sáng quay về mặt trời
        Q.push([px, py, z]);
      }
      var st = c.L > .9 ? 'dock' : full && !c.L ? 'orbit' : 'move'; if (st !== stage) { stage = st; host.setAttribute('data-stage', st); }
      if (st === 'orbit') planets.forEach(function (e, i) { e.classList.toggle('near', Q.some(function (w, j) { return j !== i && Math.abs(w[0] - Q[i][0]) < gap && Math.abs(w[1] - Q[i][1]) < gap + 8 && (w[2] > Q[i][2] || (w[2] === Q[i][2] && j > i)); })); });
    }

    // ---------- Một vòng lặp cho cả cảnh ----------
    function frame(now) {
      raf = 0; var raw = Math.min(250, now - last) / 1000, dt = Math.min(.05, raw), moved = false; last = now;
      if (intro) { intro.t += raw; T += dt * .6; var q = intro.t / intro.d; if (q >= .82 && !intro.ui) { intro.ui = 1; o.onReveal && o.onReveal(); } if (q >= 1) return end(); paint(); return kick(); }
      if (cur !== goal) { cur += (goal - cur) * (1 - Math.exp(-raw * 11)); if (Math.abs(goal - cur) < .0004) cur = goal; moved = true;
        // máy không theo kịp 40 khung/giây khi đang cuộn: giảm độ phân giải canvas (tối đa hai nấc), giữ nguyên cảnh
        if (now > fresh && raw < .2) { slow = raw > .025 ? slow + 1 : Math.max(0, slow - .5); if (slow > 14 && ql > .6) { ql *= .78; slow = 0; size(); } } } // máy quay có quán tính nhẹ, thanh cuộn thì không
      if (hover < 0 || cam.L) T += dt;
      if (moved || now < fresh) paint(); else place(1);
      kick();
    }
    function busy() { return intro || cur !== goal || performance.now() < fresh || (!still && !(cam && cam.L >= 1)); }
    function kick() { if (!raf && vis && !document.hidden && busy()) { if (!last) last = performance.now(); raf = requestAnimationFrame(frame); } else if (!raf) last = 0; }
    function end() { var i = intro; intro = null; if (i && !i.ui) o.onReveal && o.onReveal(); paint(); o.onDone && o.onDone(); last = 0; kick(); }

    planets.forEach(function (e, i) {
      var on = function () { hover = i; if (!intro && cam && !cam.L) paint(); }, off = function () { hover = -1; if (!intro && cam && !cam.L) paint(); };
      e.addEventListener('pointerenter', on); e.addEventListener('pointerleave', off); e.addEventListener('blur', off);
      e.addEventListener('focus', function () { on(); if (e.matches(':focus-visible') && !intro && goal < .94) land(true); }); // bàn phím: tới thẳng bảng môn
    });
    function land(now) { scrollTo({ top: Math.ceil(top + span * .975), behavior: now ? 'instant' : 'smooth' }); }
    function onScroll() { if (still || intro) return; goal = clamp((scrollY - top) / span); kick(); }
    addEventListener('scroll', onScroll, { passive: true });
    new IntersectionObserver(function (es) { vis = es[0].isIntersecting; last = 0; if (vis) onScroll(); kick(); }).observe(host);
    document.addEventListener('visibilitychange', function () { last = 0; kick(); });
    addEventListener('edu:lite', size);
    new ResizeObserver(size).observe(host); size(); load(); kick();
    return { play: function (sec2) { var me = intro = { t: 0, d: sec2 };
      setTimeout(function () { if (intro === me) end(); }, sec2 * 1000 + 1200); // máy quá tải: intro không bao giờ kéo dài hơn giờ thật + 1,2 giây
      goal = cur = 0; last = 0; paint(); kick(); }, skip: function () { if (intro) end(); }, land: land, layout: size, get playing() { return !!intro; }, get still() { return still; }, get progress() { return cur; }, get running() { return !!raf; } };
  }
  window.Voyage = { create: create };
})();
