/* =====================================================================
   EduStudio 10 — Knowledge Universe (Three.js)
   1 renderer · 1 canvas · 1 scene · 7 "world" groups dựng LƯỜI (chỉ khi cần)
   - Knowledge Core: biểu tượng riêng — 2 khối đa diện đối ngẫu lồng nhau
     (icosa ↔ dodeca), lõi sáng, nút phát sáng, vector, 2 vành quỹ đạo.
   - Camera: mở đầu từ toàn cảnh tiến dần vào lõi (quán tính) · bay giữa các
     world khi đổi môn · cuộn trang → dolly + quay quanh + tách lớp (đảo ngược được).
   - Chỉ hình học đường/điểm + blending cộng sáng: không shadow, không post-process.
   Module chỉ hiển thị — không đọc/ghi dữ liệu nghiệp vụ.
   ===================================================================== */
(function () {
  'use strict';

  function create(THREE, o) {
    var stage = o.stage, ptr = o.ptr, q = o.quality, light = !!o.light;
    var renderer = new THREE.WebGLRenderer({ antialias: q !== 'low', alpha: true, powerPreference: q === 'high' ? 'high-performance' : 'default' });
    var dprCap = q === 'high' ? 1.75 : q === 'balanced' ? 1.4 : 1.25;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, dprCap));
    renderer.setClearColor(0x000000, 0);
    var canvas = renderer.domElement;
    stage.appendChild(canvas);

    var ADD = light ? THREE.NormalBlending : THREE.AdditiveBlending;
    var sc = new THREE.Scene();
    var cam = new THREE.PerspectiveCamera(36, 1, 0.1, 140);
    sc.add(new THREE.HemisphereLight(0xdff3ff, 0x1a1030, light ? 1.4 : 1.15));
    var dl = new THREE.DirectionalLight(0xffffff, 1.6); dl.position.set(3, 5, 6); sc.add(dl);
    var keep = [];
    function k(x) { keep.push(x); return x; }

    // ---------- tài nguyên dùng chung ----------
    var spr = document.createElement('canvas'); spr.width = spr.height = 128;
    var g2 = spr.getContext('2d'), grd = g2.createRadialGradient(64, 64, 0, 64, 64, 64);
    grd.addColorStop(0, 'rgba(255,255,255,1)'); grd.addColorStop(0.22, 'rgba(255,255,255,.75)'); grd.addColorStop(0.55, 'rgba(255,255,255,.15)'); grd.addColorStop(1, 'rgba(255,255,255,0)');
    g2.fillStyle = grd; g2.fillRect(0, 0, 128, 128);
    var DOT = k(new THREE.CanvasTexture(spr));
    var C = function (h) { return new THREE.Color(h); };
    var ICE = C(light ? '#0b3a75' : '#d8f6ff');

    function lineMat(color, op) { return k(new THREE.LineBasicMaterial({ color: color, transparent: true, opacity: op, blending: ADD, depthWrite: false })); }
    function segs(arr, color, op) {
      var gg = k(new THREE.BufferGeometry()); gg.setAttribute('position', new THREE.Float32BufferAttribute(arr, 3));
      return new THREE.LineSegments(gg, lineMat(color, op));
    }
    function poly(pts, color, op, closed) {
      var arr = []; for (var i = 0; i < pts.length - (closed ? 0 : 1); i++) { var a = pts[i], b = pts[(i + 1) % pts.length]; arr.push(a[0], a[1], a[2], b[0], b[1], b[2]); }
      return segs(arr, color, op);
    }
    function edges(geo, color, op) { k(geo); return new THREE.LineSegments(k(new THREE.EdgesGeometry(geo)), lineMat(color, op)); }
    function glow(color, size, op) {
      var m = k(new THREE.SpriteMaterial({ map: DOT, color: color, transparent: true, opacity: op, blending: ADD, depthWrite: false }));
      var s = new THREE.Sprite(m); s.scale.set(size, size, 1); return s;
    }
    function points(arr, color, size, op) {
      var gg = k(new THREE.BufferGeometry()); gg.setAttribute('position', new THREE.Float32BufferAttribute(arr, 3));
      return new THREE.Points(gg, k(new THREE.PointsMaterial({ size: size, map: DOT, color: color, transparent: true, opacity: op, blending: ADD, depthWrite: false })));
    }
    function ring(r, color, op, segN) {
      var pts = []; segN = segN || 160;
      for (var i = 0; i < segN; i++) { var a = i / segN * Math.PI * 2; pts.push([Math.cos(a) * r, 0, Math.sin(a) * r]); }
      return poly(pts, color, op, true);
    }
    function arrow(to, color, op) {
      var g = new THREE.Group(), L = Math.hypot(to[0], to[1], to[2]);
      g.add(segs([0, 0, 0, to[0], to[1], to[2]], color, op));
      var cone = new THREE.Mesh(k(new THREE.ConeGeometry(0.06, 0.2, 10)), k(new THREE.MeshBasicMaterial({ color: color, transparent: true, opacity: op })));
      cone.position.set(to[0], to[1], to[2]);
      cone.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(to[0] / L, to[1] / L, to[2] / L));
      g.add(cone); return g;
    }
    function textSprite(txt, color, size) {
      var c = document.createElement('canvas'); c.width = c.height = 96;
      var g = c.getContext('2d');
      g.font = 'italic 700 58px "Cambria Math", "Times New Roman", serif';
      g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = color; g.shadowColor = color; g.shadowBlur = light ? 0 : 12; g.fillText(txt, 48, 52);
      var m = k(new THREE.SpriteMaterial({ map: k(new THREE.CanvasTexture(c)), transparent: true, depthWrite: false }));
      var s = new THREE.Sprite(m); s.scale.set(size || 0.42, size || 0.42, 1); return s;
    }

    // ---------- Knowledge Core (dùng ở mọi world, đổi màu theo môn) ----------
    function knowledgeCore(acc, acc2) {
      var g = new THREE.Group();
      var outer = edges(new THREE.DodecahedronGeometry(1.32, 0), acc, light ? 0.75 : 0.55);
      var inner = edges(new THREE.IcosahedronGeometry(0.86, 0), acc2, light ? 0.9 : 0.85);
      var ico = k(new THREE.IcosahedronGeometry(0.86, 0)), pos = ico.attributes.position, seen = {}, nodes = [];
      for (var i = 0; i < pos.count; i++) {
        var key = pos.getX(i).toFixed(3) + pos.getY(i).toFixed(3) + pos.getZ(i).toFixed(3);
        if (seen[key]) continue; seen[key] = 1; nodes.push(pos.getX(i), pos.getY(i), pos.getZ(i));
      }
      var nodePts = points(nodes, acc2, 0.2, 0.95);
      // nan hoa: tâm → các đỉnh (vector)
      var spokes = []; for (i = 0; i < nodes.length; i += 3) spokes.push(0, 0, 0, nodes[i], nodes[i + 1], nodes[i + 2]);
      var spk = segs(spokes, acc, light ? 0.35 : 0.22);
      var core = glow(acc2, 1.5, light ? 0.55 : 0.95);
      var halo = glow(acc, 4.6, light ? 0.18 : 0.38);
      var r1 = ring(1.9, acc, light ? 0.55 : 0.6); r1.rotation.set(1.15, 0, 0.3);
      var r2 = ring(2.15, acc2, light ? 0.4 : 0.42); r2.rotation.set(-0.5, 0, -0.9);
      g.add(halo, spk, inner, nodePts, outer, core, r1, r2);
      return { g: g, outer: outer, inner: inner, r1: r1, r2: r2, core: core, halo: halo,
        tick: function (t, sep) {
          outer.rotation.y = t * 0.18; outer.rotation.x = t * 0.07;
          inner.rotation.y = -t * 0.32; inner.rotation.z = t * 0.11;
          nodePts.rotation.copy(inner.rotation); spk.rotation.copy(inner.rotation);
          var s = 1 + sep * 0.35; outer.scale.setScalar(s); r1.scale.setScalar(1 + sep * 0.5); r2.scale.setScalar(1 + sep * 0.65);
          r1.rotation.y = t * 0.25; r2.rotation.y = -t * 0.2;
          core.material.opacity = (light ? 0.45 : 0.8) + Math.sin(t * 2.1) * 0.15;
        } };
    }

    // ---------- 7 world (mỗi cái trả về {g, tick}) ----------
    var BUILD = {
      math: function () {
        // THE GEOMETRY OF THOUGHT — không gian toạ độ, mặt phẳng giao nhau, mặt cong, khối được dựng, vector quay
        var acc = C(light ? '#0369a1' : '#22d3ee'), acc2 = C(light ? '#1d4ed8' : '#bdf3ff'), org = C(light ? '#c2410c' : '#ff9a4d');
        var g = new THREE.Group();
        var kc = knowledgeCore(acc, acc2); kc.g.scale.setScalar(0.42); kc.g.position.set(0, 0, 0); g.add(kc.g);
        var L = 2.5, ax = segs([-L, 0, 0, L, 0, 0, 0, -L, 0, 0, L, 0, 0, 0, -L, 0, 0, L], ICE, light ? 0.5 : 0.4); g.add(ax);
        [['x', L + 0.25, 0, 0], ['y', 0, L + 0.25, 0], ['z', 0, 0, L + 0.25]].forEach(function (l) { var s = textSprite(l[0], light ? '#0b3a75' : '#bdf3ff', 0.34); s.position.set(l[1], l[2], l[3]); g.add(s); });
        // hai mặt phẳng (lưới) giao nhau theo một đường thẳng
        function plane(color, op) { var a = [], n = 6, s = 1.7; for (var i = 0; i <= n; i++) { var u = -s + i / n * 2 * s; a.push(u, 0, -s, u, 0, s, -s, 0, u, s, 0, u); } return segs(a, color, op); }
        var P1 = plane(acc, light ? 0.35 : 0.22), P2 = plane(org, light ? 0.35 : 0.22), planes = new THREE.Group(); planes.add(P1, P2);
        var inter = segs([-2.2, 0, 0, 2.2, 0, 0], org, 0.95); planes.add(inter); planes.position.set(0.2, 0.1, 0); g.add(planes);
        // mặt cong z = 0.35·sin(x)·cos(y) dạng lưới — biến dạng theo thời gian
        var SN = q === 'low' ? 12 : 18, sg = k(new THREE.BufferGeometry()), sp = new Float32Array(SN * SN * 4 * 3 * 2);
        sg.setAttribute('position', new THREE.BufferAttribute(sp, 3)); var surf = new THREE.LineSegments(sg, lineMat(acc2, light ? 0.45 : 0.3));
        surf.position.set(0, -1.85, -0.4); g.add(surf);
        // khối lập phương được "dựng" từng cạnh (drawRange)
        var cube = edges(new THREE.BoxGeometry(0.9, 0.9, 0.9), org, 0.9); cube.position.set(-1.7, 1.25, 0.5); g.add(cube);
        // vector quay + hình chiếu lên mặt Oxz
        var vecG = new THREE.Group(); g.add(vecG);
        var vLine = segs([0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 0, 0, 1, 0, 1], acc2, 0.9); vecG.add(vLine);
        var tip = glow(acc2, 0.35, 1); vecG.add(tip);
        var sy = [['∑', -2.3, 1.7, -0.6], ['π', 2.3, 1.6, -0.6], ['√', 2.2, -1.1, 0.8], ['∫', -2.4, -0.6, 0.5]].map(function (l) { var s = textSprite(l[0], light ? '#1d4ed8' : '#9fe8ff', 0.46); s.position.set(l[1], l[2], l[3]); g.add(s); return s; });
        return { g: g, tick: function (t, sep) {
          kc.tick(t, sep);
          P1.rotation.z = 0.5 + Math.sin(t * 0.4) * 0.35; P2.rotation.z = -0.6 + Math.cos(t * 0.33) * 0.3; planes.rotation.y = t * 0.12;
          var n = 0, h = 2.6 / (SN - 1), ph = t * 0.9, i, j;
          function z(x, y) { return 0.35 * Math.sin(x * 1.6 + ph) * Math.cos(y * 1.6 - ph * 0.6); }
          for (i = 0; i < SN; i++) for (j = 0; j < SN; j++) {
            var x = -1.3 + i * h, y = -1.3 + j * h;
            if (i < SN - 1) { sp[n++] = x; sp[n++] = z(x, y); sp[n++] = y; sp[n++] = x + h; sp[n++] = z(x + h, y); sp[n++] = y; }
            if (j < SN - 1) { sp[n++] = x; sp[n++] = z(x, y); sp[n++] = y; sp[n++] = x; sp[n++] = z(x, y + h); sp[n++] = y + h; }
          }
          sg.setDrawRange(0, n / 3); sg.attributes.position.needsUpdate = true;
          var build = (t * 0.25) % 1.4; cube.geometry.setDrawRange(0, Math.min(24, Math.floor(build / 1.0 * 24)) || 2);
          cube.rotation.set(t * 0.3, t * 0.45, 0); cube.scale.setScalar(1 + sep * 0.3);
          var vx = Math.cos(t * 0.6) * 1.5, vy = 1.0 + Math.sin(t * 0.9) * 0.5, vz = Math.sin(t * 0.6) * 1.5, a = vLine.geometry.attributes.position.array;
          a[3] = vx; a[4] = vy; a[5] = vz; a[6] = vx; a[7] = vy; a[8] = vz; a[9] = vx; a[10] = 0; a[11] = vz; a[15] = vx; a[16] = 0; a[17] = vz;
          vLine.geometry.attributes.position.needsUpdate = true; tip.position.set(vx, vy, vz);
          sy.forEach(function (s, i) { s.position.y += Math.sin(t * 0.9 + i) * 0.0015; });
        } };
      },
      physics: function () {
        // THE UNIVERSE IN MOTION — mọi chuyển động tính bằng phương trình thật (đơn vị cảnh: 1 = 1 m · g = 9,8)
        var acc = C(light ? '#b45309' : '#fbbf24'), acc2 = C(light ? '#0369a1' : '#67e8f9'), red = C(light ? '#be123c' : '#fb7185');
        var g = new THREE.Group(), Gv = 9.8;
        function dyn(color, op) { var s = segs([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], color, op); return { o: s, set: function (p, v, sc) {
          var a = s.geometry.attributes.position.array, ex = p[0] + v[0] * sc, ey = p[1] + v[1] * sc, ez = p[2] + v[2] * sc, l = Math.hypot(v[0], v[1]) * sc || 1e-6, ux = v[0] * sc / l, uy = v[1] * sc / l, hl = Math.min(0.14, l * 0.4);
          a.set([p[0], p[1], p[2], ex, ey, ez, ex, ey, ez, ex - hl * (ux - uy * 0.5), ey - hl * (uy + ux * 0.5), ez, ex, ey, ez, ex - hl * (ux + uy * 0.5), ey - hl * (uy - ux * 0.5), ez]);
          s.geometry.attributes.position.needsUpdate = true; } }; }
        // 1) Con lắc đơn: θ'' = −(g/L)·sin θ  (tích phân bán ẩn, bước 1/240 s)
        var pend = new THREE.Group(); pend.position.set(-0.95, 1.55, 0.3); g.add(pend);
        var Lp = 1.35, th = 0.75, om = 0, piv = glow(ICE, 0.3, 0.9); pend.add(piv);
        pend.add(segs([-0.5, 0, 0, 0.5, 0, 0], ICE, 0.6));
        var rod = segs([0, 0, 0, 0, -Lp, 0], ICE, 0.85); pend.add(rod);
        var bob = new THREE.Mesh(k(new THREE.SphereGeometry(0.15, 20, 14)), k(new THREE.MeshStandardMaterial({ color: acc, emissive: acc, emissiveIntensity: 0.35, roughness: 0.4, metalness: 0.2 }))); pend.add(bob);
        var arc = []; for (var i = -20; i <= 20; i++) { var aa = i / 20 * 0.75; arc.push([Math.sin(aa) * Lp, -Math.cos(aa) * Lp, 0]); } pend.add(poly(arc, acc, 0.25));
        var vArrow = dyn(acc2, 0.95), gArrow = dyn(red, 0.9); pend.add(vArrow.o, gArrow.o);
        // 2) Ném xiên: x = v₀cosα·t, y = v₀sinα·t − ½gt²  (v₀ = 6 m/s, α = 55°)
        var proj = new THREE.Group(); proj.position.set(-1.7, -1.5, 0.6); g.add(proj); g.scale.setScalar(0.86);
        var v0 = 6, al = 55 * Math.PI / 180, T = 2 * v0 * Math.sin(al) / Gv, S = 0.62, path = [];
        for (i = 0; i <= 40; i++) { var tt = i / 40 * T; path.push([v0 * Math.cos(al) * tt * S, (v0 * Math.sin(al) * tt - 0.5 * Gv * tt * tt) * S, 0]); }
        proj.add(poly(path, acc, light ? 0.45 : 0.3)); proj.add(segs([-0.2, 0, 0, path[40][0] + 0.3, 0, 0], ICE, 0.35));
        var ball = glow(acc, 0.45, 1); proj.add(ball);
        var pv = dyn(acc2, 0.95), pvx = dyn(acc2, 0.45), pvy = dyn(red, 0.6); proj.add(pv.o, pvx.o, pvy.o);
        // 3) Sóng ngang: y = A·sin(kx − ωt)
        var WN = 90, wv = new Float32Array(WN * 3); for (i = 0; i < WN; i++) { wv[i * 3] = -2.4 + i / (WN - 1) * 4.8; wv[i * 3 + 2] = -1.3; }
        var wg = k(new THREE.BufferGeometry()); wg.setAttribute('position', new THREE.BufferAttribute(wv, 3));
        var wave = new THREE.Points(wg, k(new THREE.PointsMaterial({ size: 0.09, map: DOT, color: acc2, transparent: true, opacity: 0.95, blending: ADD, depthWrite: false })));
        wave.position.y = 0.3; g.add(wave); var wl = new THREE.Line(wg, lineMat(acc2, 0.35)); wl.position.y = 0.3; g.add(wl);
        // 4) Lò xo – vật: x = A·cos(ωt)
        var spr = new THREE.Group(); spr.position.set(1.0, 1.0, -0.2); g.add(spr);
        var SPN = 60, sgp = new Float32Array(SPN * 3), sgg = k(new THREE.BufferGeometry()); sgg.setAttribute('position', new THREE.BufferAttribute(sgp, 3));
        spr.add(new THREE.Line(sgg, lineMat(ICE, 0.8))); spr.add(segs([0, -0.3, 0, 0, 0.3, 0], ICE, 0.7));
        var blk = edges(new THREE.BoxGeometry(0.34, 0.34, 0.34), acc, 0.95); spr.add(blk);
        var Fl = textSprite('F', light ? '#be123c' : '#fda4af', 0.32); pend.add(Fl);
        var last = null;
        return { g: g, tick: function (t, sep) {
          var dt = last == null ? 0 : Math.min(0.05, t - last); last = t;
          for (var s = 0; s < Math.round(dt * 240); s++) { om += -(Gv / Lp) * Math.sin(th) / 240; th += om / 240; }
          var bx = Math.sin(th) * Lp, by = -Math.cos(th) * Lp, ra = rod.geometry.attributes.position.array; ra[3] = bx; ra[4] = by; rod.geometry.attributes.position.needsUpdate = true;
          bob.position.set(bx, by, 0);
          vArrow.set([bx, by, 0], [om * Lp * Math.cos(th), om * Lp * Math.sin(th), 0], 0.22);
          gArrow.set([bx, by, 0], [0, -1, 0], 0.55); Fl.position.set(bx + 0.18, by - 0.5, 0);
          var tp = (t % (T + 0.6)); if (tp > T) tp = T;
          var px = v0 * Math.cos(al) * tp, py = v0 * Math.sin(al) * tp - 0.5 * Gv * tp * tp, vy = v0 * Math.sin(al) - Gv * tp, vx = v0 * Math.cos(al);
          ball.position.set(px * S, py * S, 0);
          pv.set([px * S, py * S, 0], [vx, vy, 0], 0.1); pvx.set([px * S, py * S, 0], [vx, 0, 0], 0.1); pvy.set([px * S, py * S, 0], [0, vy, 0], 0.1);
          for (var j = 0; j < WN; j++) wv[j * 3 + 1] = 0.28 * Math.sin(2.6 * wv[j * 3] - 3.2 * t);
          wg.attributes.position.needsUpdate = true;
          var xb = 1.0 + 0.4 * Math.cos(2.4 * t);
          for (j = 0; j < SPN; j++) { var u = j / (SPN - 1); sgp[j * 3] = u * xb; sgp[j * 3 + 1] = (j > 2 && j < SPN - 3) ? Math.sin(u * Math.PI * 16) * 0.12 : 0; sgp[j * 3 + 2] = 0; }
          sgg.attributes.position.needsUpdate = true; blk.position.set(xb + 0.17, 0, 0);
          g.position.z = sep * 0.5;
        } };
      },
      english: function () {
        var acc = C(light ? '#047857' : '#34d399'), acc2 = C(light ? '#0f766e' : '#a7f3d0');
        var g = new THREE.Group(), cards = new THREE.Group(); g.add(cards);
        for (var i = 0; i < 7; i++) {
          var a = i / 7 * Math.PI * 2, w = 0.9, h = 1.2, c = new THREE.Group();
          c.add(poly([[-w / 2, -h / 2, 0], [w / 2, -h / 2, 0], [w / 2, h / 2, 0], [-w / 2, h / 2, 0]], i % 2 ? acc : acc2, 0.75, true));
          c.add(segs([-0.3, 0.3, 0, 0.3, 0.3, 0, -0.3, 0.1, 0, 0.2, 0.1, 0, -0.3, -0.1, 0, 0.28, -0.1, 0], acc2, 0.45));
          c.position.set(Math.cos(a) * 2.1, Math.sin(i * 1.7) * 0.5, Math.sin(a) * 2.1); c.lookAt(0, c.position.y, 0);
          cards.add(c);
        }
        var N = 96, wv = new Float32Array(N * 3); for (var j = 0; j < N; j++) { wv[j * 3] = -2.6 + j / (N - 1) * 5.2; wv[j * 3 + 2] = 0.2; }
        var wg = k(new THREE.BufferGeometry()); wg.setAttribute('position', new THREE.BufferAttribute(wv, 3));
        g.add(new THREE.Line(wg, lineMat(acc, 0.9)));
        var core = glow(acc, 2.2, light ? 0.3 : 0.6); g.add(core);
        var Aa = textSprite('Aa', light ? '#047857' : '#d1fae5', 0.7); g.add(Aa);
        return { g: g, tick: function (t, sep) {
          cards.rotation.y = t * 0.22; cards.scale.setScalar(1 + sep * 0.3);
          for (var j = 0; j < N; j++) { var x = j / (N - 1); wv[j * 3 + 1] = Math.sin(x * 18 + t * 3.2) * 0.35 * Math.sin(x * Math.PI) * (0.6 + 0.4 * Math.sin(t * 1.3)); }
          wg.attributes.position.needsUpdate = true;
        } };
      },
      literature: function () {
        var acc = C(light ? '#be123c' : '#fb7185'), warm = C(light ? '#b45309' : '#fcd34d');
        var g = new THREE.Group(), book = new THREE.Group(); g.add(book); book.rotation.x = -0.55;
        function page(sign) {
          var arr = [], W = 1.7, H = 2.2, rows = 9;
          for (var r = 0; r <= rows; r++) {
            var y = -H / 2 + r / rows * H, prev = null;
            for (var c = 0; c <= 16; c++) { var u = c / 16, x = sign * u * W, z = Math.sin(u * Math.PI) * 0.18 + u * 0.15; var p = [x, y, z]; if (prev) arr.push(prev[0], prev[1], prev[2], p[0], p[1], p[2]); prev = p; }
          }
          return segs(arr, r % 2 ? acc : warm, light ? 0.5 : 0.42);
        }
        book.add(page(1), page(-1)); book.add(segs([0, -1.1, 0, 0, 1.1, 0], warm, 0.9));
        var flip = new THREE.Group(); flip.add(poly([[0, -1.1, 0], [1.6, -1.1, 0], [1.6, 1.1, 0], [0, 1.1, 0]], warm, 0.85, true)); book.add(flip);
        var dust = []; for (var i = 0; i < 40; i++) dust.push((Math.random() - 0.5) * 4, Math.random() * 2.4 - 0.4, (Math.random() - 0.5) * 2);
        var dp = points(dust, warm, 0.07, 0.8); g.add(dp);
        g.add(glow(warm, 3.6, light ? 0.18 : 0.32));
        return { g: g, tick: function (t, sep) {
          var ph = (t * 0.35) % 1; flip.rotation.y = -Math.PI * (ph < 0.75 ? ph / 0.75 : 1) * 0.98;
          dp.position.y = Math.sin(t * 0.4) * 0.1; book.position.z = sep * 0.8;
        } };
      },
      chemistry: function () {
        // THE MOLECULAR WORLD — mô hình Bohr của ¹²C (6p · 6n · lớp e 2–4) + phân tử CH₄ tứ diện 109,5° + mạng tinh thể
        // Mô hình Bohr là mô hình HỌC TẬP giản lược (electron thật được mô tả bằng orbital xác suất) — có đám mây e minh họa.
        var acc = C(light ? '#6d28d9' : '#a78bfa'), acc2 = C(light ? '#0e7490' : '#67e8f9');
        var g = new THREE.Group(), atom = new THREE.Group(); g.add(atom);
        var nuc = new THREE.Group(); atom.add(nuc);
        var sph = k(new THREE.SphereGeometry(0.13, 18, 12));
        var mP = k(new THREE.MeshStandardMaterial({ color: '#ff7a1a', emissive: '#ff7a1a', emissiveIntensity: 0.25, roughness: 0.45 }));
        var mN = k(new THREE.MeshStandardMaterial({ color: '#cbd5e1', emissive: '#64748b', emissiveIntensity: 0.15, roughness: 0.5 }));
        for (var i = 0; i < 12; i++) { // xếp 12 nucleon trên mặt cầu Fibonacci + lõi
          var yy = 1 - (i + 0.5) / 12 * 2, r = Math.sqrt(1 - yy * yy), ph = i * 2.399963, rr = i < 2 ? 0.05 : 0.2;
          var m = new THREE.Mesh(sph, i % 2 ? mN : mP); m.position.set(Math.cos(ph) * r * rr, yy * rr, Math.sin(ph) * r * rr); nuc.add(m);
        }
        var shells = [[0.75, 2, 1.9], [1.45, 4, 1.1]], eMeshes = [], eMat = k(new THREE.MeshBasicMaterial({ color: acc2 }));
        shells.forEach(function (s, si) {
          var o = new THREE.Group(); o.rotation.set(si ? 1.1 : 0.35, si ? 0.4 : -0.2, 0); atom.add(o);
          o.add(ring(s[0], acc, light ? 0.55 : 0.5, 120));
          for (var e = 0; e < s[1]; e++) { var em = new THREE.Mesh(k(new THREE.SphereGeometry(0.06, 10, 8)), eMat); var gl = glow(acc2, 0.32, 0.9); em.add(gl); o.add(em); eMeshes.push({ m: em, r: s[0], ph: e / s[1] * Math.PI * 2, w: s[2] }); }
        });
        // đám mây electron: mật độ ∝ e^(−2r/a) (dạng 1s), lấy mẫu ngẫu nhiên
        var cl = []; for (i = 0; i < (q === 'low' ? 260 : 520); i++) { var rad = -Math.log(1 - Math.random() * 0.98) * 0.45, u = Math.random() * 2 - 1, a = Math.random() * 6.283; var sr = Math.sqrt(1 - u * u); cl.push(sr * Math.cos(a) * rad, u * rad, sr * Math.sin(a) * rad); }
        var cloud = points(cl, acc2, 0.06, light ? 0.35 : 0.28); atom.add(cloud);
        // CH₄: C ở tâm, 4 H ở đỉnh tứ diện, liên kết C–H
        var mol = new THREE.Group(); mol.position.set(2.15, 1.05, -0.4); g.add(mol);
        var mC = k(new THREE.MeshStandardMaterial({ color: '#334155', emissive: '#1e293b', roughness: 0.5 })), mH = k(new THREE.MeshStandardMaterial({ color: '#f8fafc', emissive: '#94a3b8', emissiveIntensity: 0.2, roughness: 0.5 }));
        mol.add(new THREE.Mesh(k(new THREE.SphereGeometry(0.2, 20, 14)), mC));
        var bondG = k(new THREE.CylinderGeometry(0.035, 0.035, 1, 8)), bondM = k(new THREE.MeshStandardMaterial({ color: '#cbd5e1', roughness: 0.6 }));
        [[1, 1, 1], [-1, -1, 1], [-1, 1, -1], [1, -1, -1]].forEach(function (v) {
          var d = new THREE.Vector3(v[0], v[1], v[2]).normalize(), L = 0.62;
          var h = new THREE.Mesh(k(new THREE.SphereGeometry(0.12, 16, 12)), mH); h.position.copy(d).multiplyScalar(L); mol.add(h);
          var b = new THREE.Mesh(bondG, bondM); b.scale.y = L; b.position.copy(d).multiplyScalar(L / 2); b.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d); mol.add(b);
        });
        // mạng tinh thể lập phương (minh họa)
        var lat = [], ls = [], n = 3, st = 0.6;
        for (var x = 0; x < n; x++) for (var y = 0; y < n; y++) for (var z = 0; z < n; z++) {
          var P = [(x - 1) * st, (y - 1) * st, (z - 1) * st]; lat.push(P[0], P[1], P[2]);
          if (x < n - 1) ls.push(P[0], P[1], P[2], P[0] + st, P[1], P[2]); if (y < n - 1) ls.push(P[0], P[1], P[2], P[0], P[1] + st, P[2]); if (z < n - 1) ls.push(P[0], P[1], P[2], P[0], P[1], P[2] + st);
        }
        var lattice = new THREE.Group(); lattice.add(points(lat, acc, 0.14, 0.85), segs(ls, acc, light ? 0.35 : 0.22)); lattice.position.set(-2.1, -1.1, -0.8); g.add(lattice);
        return { g: g, tick: function (t, sep) {
          nuc.rotation.y = t * 0.4; nuc.rotation.x = t * 0.17;
          eMeshes.forEach(function (e) { var a = e.ph + t * e.w; e.m.position.set(Math.cos(a) * e.r, 0, Math.sin(a) * e.r); });
          cloud.rotation.y = -t * 0.05; cloud.material.opacity = (light ? 0.3 : 0.22) + sep * 0.2;
          atom.scale.setScalar(1 + sep * 0.25);
          mol.rotation.y = t * 0.5; mol.rotation.x = Math.sin(t * 0.3) * 0.4;
          lattice.rotation.y = -t * 0.15; lattice.rotation.x = 0.5;
        } };
      },
      biology: function () {
        // THE LIVING WORLD — tế bào nhân thực (màng dao động, nhân + hạch nhân, ty thể có mào, lưới nội chất, ribosome, túi vận chuyển) + DNA
        var acc = C(light ? '#15803d' : '#86efac'), acc2 = C(light ? '#0e7490' : '#5eead4'), org = C(light ? '#c2410c' : '#fdba74');
        var g = new THREE.Group(), cell = new THREE.Group(); g.add(cell);
        var memG = k(new THREE.IcosahedronGeometry(2.0, q === 'low' ? 3 : 4)), base = memG.attributes.position.array.slice();
        var mem = new THREE.Mesh(memG, k(new THREE.MeshStandardMaterial({ color: acc2, emissive: acc2, emissiveIntensity: 0.12, transparent: true, opacity: light ? 0.2 : 0.14, roughness: 0.3, side: THREE.DoubleSide, depthWrite: false })));
        mem.scale.set(1.15, 0.85, 1); cell.add(mem);
        var memW = new THREE.LineSegments(k(new THREE.WireframeGeometry(k(new THREE.IcosahedronGeometry(2.0, 2)))), lineMat(acc2, light ? 0.18 : 0.1)); memW.scale.copy(mem.scale); cell.add(memW);
        var nucleus = new THREE.Mesh(k(new THREE.SphereGeometry(0.62, 28, 20)), k(new THREE.MeshStandardMaterial({ color: '#7c3aed', emissive: '#6d28d9', emissiveIntensity: 0.35, transparent: true, opacity: 0.6, roughness: 0.35, depthWrite: false })));
        nucleus.position.set(-0.25, 0.05, 0); cell.add(nucleus);
        var nucleolus = new THREE.Mesh(k(new THREE.SphereGeometry(0.22, 18, 12)), k(new THREE.MeshStandardMaterial({ color: '#f0abfc', emissive: '#c026d3', emissiveIntensity: 0.5 }))); nucleolus.position.set(0.12, 0.08, 0.1); nucleus.add(nucleolus);
        // lưới nội chất: các vòng gợn sóng quanh nhân
        for (var e = 0; e < 3; e++) { var er = [], R = 0.85 + e * 0.17; for (var i = 0; i <= 90; i++) { var a = i / 90 * Math.PI * 1.4 + 0.6; er.push([Math.cos(a) * R, Math.sin(i * 0.9) * 0.06 + (e - 1) * 0.12, Math.sin(a) * R]); } var erl = poly(er, acc, light ? 0.5 : 0.4); erl.position.copy(nucleus.position); cell.add(erl); }
        // ty thể: viên nang + mào răng cưa bên trong
        var mitos = [], capG = k(new THREE.CapsuleGeometry(0.13, 0.42, 6, 14)), capM = k(new THREE.MeshStandardMaterial({ color: org, emissive: '#ea580c', emissiveIntensity: 0.25, transparent: true, opacity: 0.85, roughness: 0.4 }));
        [[1.2, 0.5, 0.4], [1.0, -0.6, -0.5], [-1.4, -0.7, 0.3], [0.5, 0.9, -0.7]].forEach(function (p, j) {
          var mg = new THREE.Group(); mg.position.set(p[0], p[1], p[2]); mg.rotation.set(j, j * 1.7, j * 0.6);
          mg.add(new THREE.Mesh(capG, capM)); var cr = []; for (var c = 0; c < 9; c++) cr.push([(c % 2 ? 0.08 : -0.08), -0.25 + c * 0.0625, 0]); mg.add(poly(cr, C('#fff7ed'), 0.85));
          cell.add(mg); mitos.push(mg);
        });
        // ribosome + túi vận chuyển (chuyển động Brown nhẹ)
        var RN = q === 'low' ? 90 : 160, rp = new Float32Array(RN * 3), rb = [];
        for (i = 0; i < RN; i++) { var rr = 0.9 + Math.random() * 0.9, uu = Math.random() * 2 - 1, aa = Math.random() * 6.283, s2 = Math.sqrt(1 - uu * uu); rb.push([s2 * Math.cos(aa) * rr * 1.1, uu * rr * 0.75, s2 * Math.sin(aa) * rr]); }
        var rg = k(new THREE.BufferGeometry()); rg.setAttribute('position', new THREE.BufferAttribute(rp, 3));
        var ribo = new THREE.Points(rg, k(new THREE.PointsMaterial({ size: 0.055, map: DOT, color: acc, transparent: true, opacity: 0.95, blending: ADD, depthWrite: false }))); cell.add(ribo);
        // DNA: chuỗi xoắn kép, cặp base A–T / G–C tô màu khác nhau
        var helix = new THREE.Group(); helix.position.set(2.85, 0, -0.6); helix.rotation.z = 0.25; g.add(helix);
        var A = [], B = [], rp2 = [], rc = [], N = 54, H = 3.6, pal = [[1, .48, .1], [.2, .83, .93], [.53, .94, .67], [.98, .44, .52]];
        for (i = 0; i <= N; i++) {
          var u = i / N, an = u * Math.PI * 4, y = -H / 2 + u * H;
          var pa = [Math.cos(an) * 0.5, y, Math.sin(an) * 0.5], pb = [Math.cos(an + Math.PI) * 0.5, y, Math.sin(an + Math.PI) * 0.5];
          A.push(pa); B.push(pb);
          if (i % 2 === 0) { var pr = (i * 7) % 4, c1 = pal[pr], c2 = pal[pr ^ 1]; rp2.push(pa[0], pa[1], pa[2], (pa[0] + pb[0]) / 2, y, (pa[2] + pb[2]) / 2, (pa[0] + pb[0]) / 2, y, (pa[2] + pb[2]) / 2, pb[0], pb[1], pb[2]); rc.push.apply(rc, c1.concat(c1, c2, c2)); }
        }
        var rgeo = k(new THREE.BufferGeometry()); rgeo.setAttribute('position', new THREE.Float32BufferAttribute(rp2, 3)); rgeo.setAttribute('color', new THREE.Float32BufferAttribute(rc, 3));
        helix.add(poly(A, acc, 0.95), poly(B, acc2, 0.95), new THREE.LineSegments(rgeo, k(new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.9, blending: ADD, depthWrite: false }))));
        var pos = memG.attributes.position;
        return { g: g, tick: function (t, sep) {
          for (var j = 0; j < pos.count; j++) { var bx = base[j * 3], by = base[j * 3 + 1], bz = base[j * 3 + 2], w = 1 + 0.035 * Math.sin(bx * 2.1 + t * 1.3) * Math.cos(by * 2.3 - t * 0.9) + 0.02 * Math.sin(bz * 3 + t * 1.7); pos.array[j * 3] = bx * w; pos.array[j * 3 + 1] = by * w; pos.array[j * 3 + 2] = bz * w; }
          pos.needsUpdate = true; memW.rotation.y = mem.rotation.y = t * 0.04;
          for (j = 0; j < RN; j++) { var p = rb[j]; rp[j * 3] = p[0] + Math.sin(t * 1.1 + j) * 0.03; rp[j * 3 + 1] = p[1] + Math.cos(t * 1.3 + j * 1.7) * 0.03; rp[j * 3 + 2] = p[2] + Math.sin(t * 0.9 + j * 2.3) * 0.03; }
          rg.attributes.position.needsUpdate = true;
          mitos.forEach(function (m, i) { m.rotation.z += 0.004 * (i % 2 ? 1 : -1); m.position.y += Math.sin(t * 0.8 + i) * 0.0012; });
          nucleus.scale.setScalar(1 + Math.sin(t * 1.2) * 0.02); cell.rotation.y = Math.sin(t * 0.2) * 0.3;
          cell.scale.setScalar(1 + sep * 0.2); helix.rotation.y = t * 0.5;
        } };
      },
      history: function () {
        var gold = C(light ? '#a16207' : '#fcd34d'), stone = C(light ? '#475569' : '#cbd5e1');
        var g = new THREE.Group(), hall = new THREE.Group(); g.add(hall);
        var fl = []; for (var i = -4; i <= 4; i++) { fl.push(i * 0.5, -1.6, -2, i * 0.5, -1.6, 2); fl.push(-2, -1.6, i * 0.5, 2, -1.6, i * 0.5); }
        hall.add(segs(fl, stone, light ? 0.25 : 0.14));
        [-1.5, -0.5, 0.5, 1.5].forEach(function (x) { var col = edges(new THREE.CylinderGeometry(0.16, 0.18, 2.6, 10, 1), stone, light ? 0.55 : 0.5); col.position.set(x, -0.3, -0.6); hall.add(col); });
        hall.add(poly([[-1.9, 1.0, -0.6], [1.9, 1.0, -0.6], [0, 1.75, -0.6]], gold, 0.85, true));
        hall.add(segs([-1.9, 1.0, -0.6, 1.9, 1.0, -0.6, -1.9, -1.6, -0.6, 1.9, -1.6, -0.6], gold, 0.6));
        // trục thời gian KHÔNG gắn năm/sự kiện (chưa có tài liệu kiểm chứng)
        var tl = [], mk = []; for (i = 0; i < 9; i++) { var z = 1.4 - i * 1.3; mk.push(0, -1.55, z); }
        tl.push(0, -1.55, 1.6, 0, -1.55, -9);
        hall.add(segs(tl, gold, 0.7)); var marks = points(mk, gold, 0.24, 0.95); hall.add(marks);
        [[-2.3, 0.2, 0.6], [2.3, 0.2, 0.6]].forEach(function (p, j) { var fr = poly([[-0.4, -0.5, 0], [0.4, -0.5, 0], [0.4, 0.5, 0], [-0.4, 0.5, 0]], gold, 0.7, true); fr.position.set(p[0], p[1], p[2]); fr.rotation.y = j ? -0.6 : 0.6; hall.add(fr); var art = glow(gold, 0.6, 0.7); art.position.copy(fr.position); hall.add(art); });
        return { g: g, tick: function (t, sep) { hall.rotation.y = Math.sin(t * 0.25) * 0.35; marks.material.opacity = 0.7 + Math.sin(t * 2) * 0.25; hall.position.z = sep * 0.6; } };
      }
    };
    var ORDER = ['math', 'physics', 'english', 'literature', 'chemistry', 'biology', 'history'];
    var worlds = {};
    function worldPos(id) { var i = ORDER.indexOf(id); return new THREE.Vector3(i * 16, (i % 2 ? 1.2 : -1.2), -i * 5); }
    function ensure(id) {
      if (worlds[id] || !BUILD[id]) return worlds[id];
      var w = BUILD[id](); w.g.position.copy(worldPos(id)); w.g.rotation.x = 0.28; sc.add(w.g); worlds[id] = w; return w;
    }

    // Bụi sao trải dọc hành trình (tiền cảnh/hậu cảnh → thị sai)
    var DUST = q === 'high' ? 420 : q === 'balanced' ? 260 : 140, dp = [];
    for (var di = 0; di < DUST; di++) dp.push(-12 + Math.random() * 124, (Math.random() - 0.5) * 22, 8 - Math.random() * 52);
    var dust = points(dp, ICE, 0.07, light ? 0.35 : 0.75); sc.add(dust);

    // ---------- camera ----------
    var cur = o.world && BUILD[o.world] ? o.world : 'math', prev = null;
    ensure(cur);
    var target = worldPos(cur), look = target.clone();
    var camPos = target.clone().add(new THREE.Vector3(-6, 7, 26)); // mở đầu: toàn cảnh, xa
    cam.position.copy(camPos); cam.lookAt(look);
    var flyT = 0;

    function setWorld(id) {
      if (!BUILD[id] || id === cur) return;
      prev = cur; cur = id; ensure(id); flyT = 0;
    }

    function resize() {
      var w = stage.clientWidth, h = stage.clientHeight; if (!w || !h) return;
      renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
    }
    var ro = 'ResizeObserver' in window ? new ResizeObserver(resize) : null; if (ro) ro.observe(stage); resize();

    // kéo để xoay (chuột & cảm ứng)
    var drag = { on: false, x: 0, y: 0, vx: 0, vy: 0, rx: 0, ry: 0, id: null };
    function pd(e) { drag.on = true; drag.id = e.pointerId; drag.x = e.clientX; drag.y = e.clientY; drag.vx = drag.vy = 0; try { stage.setPointerCapture(e.pointerId); } catch (er) { } stage.style.cursor = 'grabbing'; }
    function pm(e) { if (!drag.on || e.pointerId !== drag.id) return; var dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.x = e.clientX; drag.y = e.clientY; drag.vy = dx * 0.006; drag.vx = dy * 0.006; drag.ry += drag.vy; drag.rx = Math.max(-1.1, Math.min(1.1, drag.rx + drag.vx)); }
    function pu(e) { if (e.pointerId !== drag.id) return; drag.on = false; drag.id = null; stage.style.cursor = ''; }
    stage.addEventListener('pointerdown', pd); stage.addEventListener('pointermove', pm); stage.addEventListener('pointerup', pu); stage.addEventListener('pointercancel', pu);

    var t0 = 0, acc = 0, tiltX = 0, tiltY = 0, vX = 0, vY = 0, sepS = 0;
    var minFrame = q === 'high' ? 0 : q === 'balanced' ? 1000 / 50 : 1000 / 34;
    var measured = 0, slow = 0, dprLowered = false;
    var off = new THREE.Vector3(), tmp = new THREE.Vector3();

    function tick(dt) {
      acc += dt; if (acc < minFrame) return;
      var step = Math.min(acc, 50) / 1000; acc = 0; t0 += step;
      if (!dprLowered && t0 > 3) { measured++; if (dt > 30) slow++; if (measured >= 120) { if (slow > 60) { renderer.setPixelRatio(1); resize(); dprLowered = true; } measured = slow = 0; } }

      // tiến trình cuộn của hero (0 → 1), đảo ngược được, làm mượt
      var p = o.scrollProgress ? o.scrollProgress() : 0;
      sepS += (p - sepS) * (1 - Math.exp(-step * 5));

      if (!drag.on) { drag.ry += drag.vy; drag.rx += drag.vx; drag.vy *= Math.pow(0.04, step); drag.vx *= Math.pow(0.04, step); drag.rx *= Math.pow(0.35, step); }
      var tx = ptr.inside && !drag.on ? ptr.ny * 0.16 : 0, ty = ptr.inside && !drag.on ? ptr.nx * 0.24 : 0;
      vX += ((tx - tiltX) * 14 - vX * 7.5) * step; tiltX += vX * step;
      vY += ((ty - tiltY) * 14 - vY * 7.5) * step; tiltY += vY * step;

      // đích camera: quanh world hiện tại; cuộn → tiến gần + vòng quanh + nâng góc
      var W = worldPos(cur), dist = 9.2 - sepS * 3.4, ang = 0.18 + sepS * 0.95 + drag.ry + tiltY * 0.6, el = 0.12 + sepS * 0.32 + drag.rx * 0.5 + tiltX * 0.5;
      off.set(Math.sin(ang) * Math.cos(el) * dist, Math.sin(el) * dist, Math.cos(ang) * Math.cos(el) * dist);
      target.copy(W).add(off);
      flyT = Math.min(1, flyT + step * 0.55);
      var rate = flyT < 1 ? 1.6 + flyT * 2 : 3.2;     // bay giữa các world: chậm đầu, nhanh dần
      if (t0 < 2.6 && !prev) rate = 1.25;             // cú máy mở đầu: lướt chậm vào lõi
      camPos.lerp(target, 1 - Math.exp(-step * rate));
      tmp.copy(W); tmp.y += sepS * 0.3;
      look.lerp(tmp, 1 - Math.exp(-step * (rate + 0.8)));
      cam.position.copy(camPos); cam.lookAt(look);

      // chỉ vẽ world hiện tại + world vừa rời (khi đang bay)
      var flying = camPos.distanceTo(target) > 1.2;
      for (var id in worlds) { var vis = id === cur || (flying && id === prev); worlds[id].g.visible = vis; if (vis) worlds[id].tick(t0, id === cur ? sepS : 0); }
      if (!flying && prev) prev = null;
      dust.position.x = -sepS * 1.2; dust.rotation.y = t0 * 0.004;
      renderer.render(sc, cam);
    }

    var running = false, stopTask = null;
    function setRunning(on) { if (on === running) return; running = on; if (on) stopTask = o.addTask(tick); else if (stopTask) { stopTask(); stopTask = null; } }
    var disposing = false;
    function onLost(e) { e.preventDefault(); if (disposing) return; if (o.onLost) o.onLost(); }
    canvas.addEventListener('webglcontextlost', onLost);
    tick(16);

    return {
      setRunning: setRunning, setWorld: setWorld,
      advance: function (ms) { for (var i = 0; i < ms / 16.7; i++) tick(16.7); }, // chỉ để kiểm thử (khung xem ẩn chạy ~1 fps)
      get camDist() { return camPos.distanceTo(worldPos(cur)); },
      get world() { return cur; },
      get dpr() { return renderer.getPixelRatio(); },
      get built() { return Object.keys(worlds); },
      dispose: function () {
        disposing = true; setRunning(false);
        canvas.removeEventListener('webglcontextlost', onLost);
        stage.removeEventListener('pointerdown', pd); stage.removeEventListener('pointermove', pm); stage.removeEventListener('pointerup', pu); stage.removeEventListener('pointercancel', pu);
        if (ro) ro.disconnect();
        keep.forEach(function (d) { try { d.dispose(); } catch (er) { } });
        try { renderer.dispose(); renderer.forceContextLoss(); } catch (er) { }
        canvas.remove();
      }
    };
  }
  window.EduKnowledgeScene = { create: create };
})();
