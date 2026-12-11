/* =====================================================================
 *  geo3d.js — Hình không gian: khối mẫu, xoay 3D, nét khuất, dựng hình
 *  và tính toán (độ dài, góc, khoảng cách, thể tích)
 * ===================================================================== */
(function (root) {
  'use strict';
  var G = root.GeoCommon;
  var cv = document.getElementById('c3d');
  var hintEl = document.getElementById('hint3d'), listEl = document.getElementById('list3d');
  var measureEl = document.getElementById('measure3d'), toolsEl = document.getElementById('tools3d');
  var cmdEl = document.getElementById('cmd3d'), cmdErr = document.getElementById('cmd3dErr');
  var presetSel = document.getElementById('preset3d'), paramsEl = document.getElementById('pparams3d');
  var LS = 'geo3d_v1';

  // ------------------------------------------------------------------
  // Vectơ 3D
  // ------------------------------------------------------------------
  function V(x, y, z) { return { x: x, y: y, z: z }; }
  function vs(a, b) { return V(a.x - b.x, a.y - b.y, a.z - b.z); }
  function va(a, b) { return V(a.x + b.x, a.y + b.y, a.z + b.z); }
  function vm(a, k) { return V(a.x * k, a.y * k, a.z * k); }
  function vd(a, b) { return a.x * b.x + a.y * b.y + a.z * b.z; }
  function vc(a, b) { return V(a.y * b.z - a.z * b.y, a.z * b.x - a.x * b.z, a.x * b.y - a.y * b.x); }
  function vl(a) { return Math.sqrt(vd(a, a)); }
  function vn(a) { var l = vl(a); return l ? vm(a, 1 / l) : V(0, 0, 0); }

  // ------------------------------------------------------------------
  // Cảnh
  // ------------------------------------------------------------------
  var sc = newScene();
  function newScene() { return { pts: {}, order: [], segs: [], faces: [], solids: [], curved: [], results: [] }; }
  var cam = { yaw: -0.95, pitch: 0.42, scale: 80, panX: 0, panY: 0, dist: 9, target: V(0, 0, 0) };
  var opt = { axes: false, grid: false, persp: false, fill: true, hidden: true, coord: false };
  var tool = 'rotate', pending = [], selPt = null, spin = false;
  var undoStack = [], redoStack = [], lastSnap = null;
  var W = 0, H = 0, ctx = null;

  function addPt(name, p, style) {
    if (!sc.pts[name]) sc.order.push(name);
    sc.pts[name] = { name: name, x: +p.x.toPrecision(14), y: +p.y.toPrecision(14), z: +p.z.toPrecision(14), color: (style && style.color) || '#111827', hidden: !!(style && style.hidden) };
    return sc.pts[name];
  }
  function pt(n) { var p = sc.pts[n]; if (!p) throw new Error('Không có điểm "' + n + '"'); return p; }
  function addSeg(a, b, style) {
    if (a === b) return;
    var ex = sc.segs.some(function (s) { return (s.a === a && s.b === b) || (s.a === b && s.b === a); });
    var inSolid = sc.solids.some(function (so) { return so.edges.some(function (e) { return (e[0] === a && e[1] === b) || (e[0] === b && e[1] === a); }); });
    if (ex || inSolid) return;
    sc.segs.push({ a: a, b: b, color: (style && style.color) || '#0f172a', inner: !!(style && style.inner), dash: !!(style && style.dash) });
  }
  function addSolid(faces, extra) {
    var edges = [], seen = {};
    faces.forEach(function (f) {
      for (var i = 0; i < f.length; i++) {
        var a = f[i], b = f[(i + 1) % f.length], k = a < b ? a + '|' + b : b + '|' + a;
        if (!seen[k]) { seen[k] = 1; edges.push([a, b]); }
      }
    });
    sc.solids.push({ faces: faces, edges: edges, extra: extra || {} });
  }
  var NEXT = 'MNPQKHIEFGJLRTUVXYZOABCDS';
  function freeName() {
    for (var i = 0; i < NEXT.length; i++) if (!sc.pts[NEXT[i]]) return NEXT[i];
    for (var j = 1; j < 99; j++) for (var k = 0; k < NEXT.length; k++) if (!sc.pts[NEXT[k] + j]) return NEXT[k] + j;
    return 'P' + Date.now();
  }

  // ------------------------------------------------------------------
  // Khối mẫu
  // ------------------------------------------------------------------
  var PRESETS = [
    ['chop4deu', 'Hình chóp tứ giác đều S.ABCD', { a: '2', h: '2' }],
    ['chopSA4', 'Chóp S.ABCD, SA ⊥ (ABCD), đáy hình vuông', { a: '2', h: '2' }],
    ['chopSAcn', 'Chóp S.ABCD, SA ⊥ đáy, đáy hình chữ nhật', { a: '3', b: '2', h: '2' }],
    ['chop3deu', 'Hình chóp tam giác đều S.ABC', { a: '2', h: '2' }],
    ['chopSA3', 'Chóp S.ABC, SA ⊥ (ABC), ABC vuông tại B', { a: '2', b: '2', h: '2' }],
    ['tudien', 'Tứ diện đều ABCD', { a: '2' }],
    ['lapphuong', 'Hình lập phương ABCD.A\'B\'C\'D\'', { a: '2' }],
    ['hop', 'Hình hộp chữ nhật ABCD.A\'B\'C\'D\'', { a: '3', b: '2', h: '2' }],
    ['langtru3', 'Lăng trụ tam giác đều ABC.A\'B\'C\'', { a: '2', h: '3' }],
    ['langtru4', 'Lăng trụ tứ giác đều ABCD.A\'B\'C\'D\'', { a: '2', h: '3' }],
    ['non', 'Hình nón', { r: '1,5', h: '3' }],
    ['tru', 'Hình trụ', { r: '1,5', h: '3' }],
    ['cau', 'Hình cầu', { r: '2' }],
    ['oxyz', 'Hệ trục Oxyz (trống)', {}]
  ];
  var PNAME = { a: 'a (cạnh)', b: 'b', h: 'h (chiều cao)', r: 'r (bán kính)' };
  function buildPresetUI() {
    presetSel.innerHTML = PRESETS.map(function (p) { return '<option value="' + p[0] + '">' + p[1] + '</option>'; }).join('');
    presetSel.onchange = renderParams; renderParams();
  }
  function renderParams() {
    var p = PRESETS.filter(function (q) { return q[0] === presetSel.value; })[0];
    paramsEl.innerHTML = Object.keys(p[2]).map(function (k) { return '<label>' + PNAME[k] + ' <input data-p="' + k + '" value="' + p[2][k] + '"></label>'; }).join('') +
      (Object.keys(p[2]).length ? '<div class="phint">Có thể nhập biểu thức: 2√3 → <code>2sqrt(3)</code></div>' : '');
  }
  function makePreset(id, P) {
    sc = newScene();
    var a = P.a, b = P.b, h = P.h, r = P.r;
    function quadBase(A, B, C, D) { addPt('A', A); addPt('B', B); addPt('C', C); addPt('D', D); }
    switch (id) {
      case 'chop4deu':
        quadBase(V(-a / 2, -a / 2, 0), V(a / 2, -a / 2, 0), V(a / 2, a / 2, 0), V(-a / 2, a / 2, 0));
        addPt('S', V(0, 0, h)); addPt('O', V(0, 0, 0));
        addSolid([['A', 'B', 'C', 'D'], ['S', 'A', 'B'], ['S', 'B', 'C'], ['S', 'C', 'D'], ['S', 'D', 'A']]);
        addSeg('A', 'C', { color: '#64748b' }); addSeg('B', 'D', { color: '#64748b' }); addSeg('S', 'O', { color: '#dc2626' });
        break;
      case 'chopSA4': case 'chopSAcn':
        var bb = id === 'chopSA4' ? a : b;
        quadBase(V(0, 0, 0), V(a, 0, 0), V(a, bb, 0), V(0, bb, 0));
        addPt('S', V(0, 0, h));
        addSolid([['A', 'B', 'C', 'D'], ['S', 'A', 'B'], ['S', 'B', 'C'], ['S', 'C', 'D'], ['S', 'D', 'A']]);
        break;
      case 'chop3deu':
        var R = a / Math.sqrt(3);
        addPt('A', V(R, 0, 0)); addPt('B', V(-R / 2, R * Math.sqrt(3) / 2, 0)); addPt('C', V(-R / 2, -R * Math.sqrt(3) / 2, 0));
        addPt('S', V(0, 0, h)); addPt('G', V(0, 0, 0));
        addSolid([['A', 'B', 'C'], ['S', 'A', 'B'], ['S', 'B', 'C'], ['S', 'C', 'A']]);
        addSeg('S', 'G', { color: '#dc2626' });
        break;
      case 'chopSA3':
        addPt('A', V(0, 0, 0)); addPt('B', V(a, 0, 0)); addPt('C', V(a, b, 0)); addPt('S', V(0, 0, h));
        addSolid([['A', 'B', 'C'], ['S', 'A', 'B'], ['S', 'B', 'C'], ['S', 'C', 'A']]);
        break;
      case 'tudien':
        var R2 = a / Math.sqrt(3), ht = a * Math.sqrt(2 / 3);
        addPt('A', V(R2, 0, 0)); addPt('B', V(-R2 / 2, R2 * Math.sqrt(3) / 2, 0)); addPt('C', V(-R2 / 2, -R2 * Math.sqrt(3) / 2, 0)); addPt('D', V(0, 0, ht));
        addSolid([['A', 'B', 'C'], ['D', 'A', 'B'], ['D', 'B', 'C'], ['D', 'C', 'A']]);
        break;
      case 'lapphuong': case 'hop': case 'langtru4':
        var X = a, Y = id === 'hop' ? b : a, Z = id === 'lapphuong' ? a : h;
        quadBase(V(0, 0, 0), V(X, 0, 0), V(X, Y, 0), V(0, Y, 0));
        addPt("A'", V(0, 0, Z)); addPt("B'", V(X, 0, Z)); addPt("C'", V(X, Y, Z)); addPt("D'", V(0, Y, Z));
        addSolid([['A', 'B', 'C', 'D'], ["A'", "B'", "C'", "D'"], ['A', 'B', "B'", "A'"], ['B', 'C', "C'", "B'"], ['C', 'D', "D'", "C'"], ['D', 'A', "A'", "D'"]]);
        break;
      case 'langtru3':
        var R3 = a / Math.sqrt(3);
        var A0 = V(R3, 0, 0), B0 = V(-R3 / 2, R3 * Math.sqrt(3) / 2, 0), C0 = V(-R3 / 2, -R3 * Math.sqrt(3) / 2, 0);
        addPt('A', A0); addPt('B', B0); addPt('C', C0);
        addPt("A'", va(A0, V(0, 0, h))); addPt("B'", va(B0, V(0, 0, h))); addPt("C'", va(C0, V(0, 0, h)));
        addSolid([['A', 'B', 'C'], ["A'", "B'", "C'"], ['A', 'B', "B'", "A'"], ['B', 'C', "C'", "B'"], ['C', 'A', "A'", "C'"]]);
        break;
      case 'non':
        addPt('O', V(0, 0, 0)); addPt('S', V(0, 0, h)); addPt('A', V(r, 0, 0));
        sc.curved.push({ type: 'cone', c: 'O', apex: 'S', r: r, h: h });
        addSeg('S', 'O', { inner: true, color: '#dc2626' }); addSeg('O', 'A', { inner: true }); addSeg('S', 'A');
        break;
      case 'tru':
        addPt('O', V(0, 0, 0)); addPt("O'", V(0, 0, h)); addPt('A', V(r, 0, 0)); addPt("A'", V(r, 0, h));
        sc.curved.push({ type: 'cyl', c: 'O', r: r, h: h });
        addSeg('O', "O'", { inner: true, color: '#dc2626' }); addSeg('O', 'A', { inner: true }); addSeg("O'", "A'"); addSeg('A', "A'");
        break;
      case 'cau':
        addPt('O', V(0, 0, 0)); addPt('A', V(r, 0, 0));
        sc.curved.push({ type: 'sphere', c: 'O', r: r });
        addSeg('O', 'A', { inner: true });
        break;
      case 'oxyz':
        addPt('O', V(0, 0, 0));
        opt.axes = true; document.getElementById('o3axes').checked = true;
        break;
    }
    fitView();
  }

  // ------------------------------------------------------------------
  // Chiếu
  // ------------------------------------------------------------------
  function viewDir() { var t = cam.pitch, f = cam.yaw; return V(Math.sin(f) * Math.cos(t), Math.cos(f) * Math.cos(t), -Math.sin(t)); }
  function eye() { return vs(cam.target, vm(viewDir(), cam.dist * 2.2)); }
  function proj(p) {
    var q = vs(p, cam.target), f = cam.yaw, t = cam.pitch;
    var x1 = q.x * Math.cos(f) - q.y * Math.sin(f), y1 = q.x * Math.sin(f) + q.y * Math.cos(f);
    var w = y1 * Math.cos(t) - q.z * Math.sin(t), v = q.z * Math.cos(t) + y1 * Math.sin(t);
    var s = cam.scale;
    if (opt.persp) { var Dd = cam.dist * 2.2; s = cam.scale * Dd / Math.max(0.2, Dd + w); }
    return { x: W / 2 + cam.panX + x1 * s, y: H / 2 + cam.panY - v * s, w: w };
  }
  function bounds() {
    var names = sc.order, ptsArr = names.map(function (n) { return sc.pts[n]; });
    sc.curved.forEach(function (c) {
      var o = sc.pts[c.c];
      if (c.type === 'sphere') { ptsArr.push(va(o, V(c.r, c.r, c.r)), va(o, V(-c.r, -c.r, -c.r))); }
      else { ptsArr.push(va(o, V(c.r, c.r, 0)), va(o, V(-c.r, -c.r, c.h))); }
    });
    if (!ptsArr.length) return { c: V(0, 0, 0), r: 3 };
    var mn = V(Infinity, Infinity, Infinity), mx = V(-Infinity, -Infinity, -Infinity);
    ptsArr.forEach(function (p) { mn = V(Math.min(mn.x, p.x), Math.min(mn.y, p.y), Math.min(mn.z, p.z)); mx = V(Math.max(mx.x, p.x), Math.max(mx.y, p.y), Math.max(mx.z, p.z)); });
    var c = vm(va(mn, mx), 0.5);
    return { c: c, r: Math.max(1, vl(vs(mx, c))) };
  }
  function fitView() {
    var b = bounds();
    cam.target = b.c; cam.dist = b.r * 2.2; cam.panX = 0; cam.panY = 0;
    var f = cv.parentNode.getBoundingClientRect();
    cam.scale = Math.max(10, Math.min(f.width || 600, f.height || 500) * 0.42 / b.r);
  }

  // ------------------------------------------------------------------
  // Nét khuất
  // ------------------------------------------------------------------
  function faceInfo(names) {
    var P = names.map(pt), n = V(0, 0, 0), c = V(0, 0, 0);
    for (var i = 0; i < P.length; i++) {
      var a = P[i], b = P[(i + 1) % P.length];
      n = va(n, V((a.y - b.y) * (a.z + b.z), (a.z - b.z) * (a.x + b.x), (a.x - b.x) * (a.y + b.y)));
      c = va(c, a);
    }
    return { P: P, n: vn(n), c: vm(c, 1 / P.length) };
  }
  var solidCache = [];
  function prepSolids() {
    var vdir = viewDir(), E = eye();
    solidCache = sc.solids.map(function (so) {
      var verts = {}, cen = V(0, 0, 0), cnt = 0;
      so.faces.forEach(function (f) { f.forEach(function (n) { if (!verts[n]) { verts[n] = 1; cen = va(cen, pt(n)); cnt++; } }); });
      cen = vm(cen, 1 / cnt);
      var faces = so.faces.map(function (f) {
        var fi = faceInfo(f);
        if (vd(fi.n, vs(fi.c, cen)) < 0) fi.n = vm(fi.n, -1);
        fi.front = opt.persp ? vd(fi.n, vs(E, fi.c)) > 0 : vd(fi.n, vdir) < 0;
        fi.names = f;
        return fi;
      });
      return { so: so, faces: faces };
    });
  }
  function edgeVisible(sc2, a, b) {
    return sc2.faces.some(function (f) {
      if (!f.front) return false;
      var i = f.names.indexOf(a), j = f.names.indexOf(b);
      return i >= 0 && j >= 0 && (Math.abs(i - j) === 1 || Math.abs(i - j) === f.names.length - 1);
    });
  }
  function pointInFace(q, f) {
    // chiếu lên mặt phẳng toạ độ có pháp tuyến lớn nhất
    var n = f.n, ax = Math.abs(n.x), ay = Math.abs(n.y), az = Math.abs(n.z);
    var u = ax >= ay && ax >= az ? ['y', 'z'] : ay >= az ? ['x', 'z'] : ['x', 'y'];
    var inside = false, P = f.P;
    for (var i = 0, j = P.length - 1; i < P.length; j = i++) {
      var pi = P[i], pj = P[j];
      if (((pi[u[1]] > q[u[1]]) !== (pj[u[1]] > q[u[1]])) && (q[u[0]] < (pj[u[0]] - pi[u[0]]) * (q[u[1]] - pi[u[1]]) / (pj[u[1]] - pi[u[1]]) + pi[u[0]])) inside = !inside;
    }
    return inside;
  }
  function occluded(q) {
    var vdir = viewDir(), E = eye(), b = bounds(), eps = 1e-6 * b.r;
    var orig, dir, tmax;
    if (opt.persp) { orig = E; dir = vn(vs(q, E)); tmax = vl(vs(q, E)); }
    else { orig = vs(q, vm(vdir, b.r * 10)); dir = vdir; tmax = b.r * 10; }
    for (var s = 0; s < solidCache.length; s++) {
      var fs = solidCache[s].faces;
      for (var k = 0; k < fs.length; k++) {
        var f = fs[k]; if (!f.front) continue;
        var den = vd(f.n, dir); if (Math.abs(den) < 1e-12) continue;
        var t = vd(f.n, vs(f.c, orig)) / den;
        if (t <= eps || t >= tmax - eps * 50) continue;
        if (pointInFace(va(orig, vm(dir, t)), f)) return true;
      }
    }
    return false;
  }

  // ------------------------------------------------------------------
  // Vẽ
  // ------------------------------------------------------------------
  var queued = false;
  function draw() { if (queued) return; queued = true; requestAnimationFrame(function () { queued = false; paint(); }); }
  function line(a, b, dashed, color, w) {
    ctx.save(); ctx.strokeStyle = color || '#0f172a'; ctx.lineWidth = w || (dashed ? 1.3 : 1.9);
    ctx.setLineDash(dashed ? [6, 5] : []); ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); ctx.restore();
  }
  function poly3(names, fill) {
    ctx.beginPath(); names.forEach(function (n, i) { var p = proj(pt(n)); if (i) ctx.lineTo(p.x, p.y); else ctx.moveTo(p.x, p.y); }); ctx.closePath();
    ctx.fillStyle = fill; ctx.fill();
  }
  function paint() {
    if (!cv.offsetParent) return;
    var f = G.fitCanvas(cv); ctx = f.ctx; W = f.w; H = f.h;
    ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, W, H);
    prepSolids();
    if (opt.grid) drawGrid();
    if (opt.axes) drawAxes();
    // mặt
    if (opt.fill) {
      solidCache.forEach(function (s) { s.faces.forEach(function (fc) { if (fc.front) poly3(fc.names, 'rgba(59,130,246,0.07)'); }); });
    }
    sc.faces.forEach(function (fc) { poly3(fc.pts, hexA(fc.color || '#f59e0b', 0.22)); });
    // cạnh khối
    solidCache.forEach(function (s) {
      s.so.edges.forEach(function (e) {
        var vis = edgeVisible(s, e[0], e[1]);
        if (!vis && !opt.hidden) return;
        line(proj(pt(e[0])), proj(pt(e[1])), !vis, '#0f172a');
      });
    });
    // khối tròn xoay
    sc.curved.forEach(drawCurved);
    // đoạn thêm vào
    sc.segs.forEach(function (sg) {
      var A = pt(sg.a), B = pt(sg.b);
      if (sg.inner || sg.dash) { if (opt.hidden || sg.dash) line(proj(A), proj(B), true, sg.color); else line(proj(A), proj(B), false, sg.color); return; }
      var N = 30, prev = null, runStart = 0;
      var states = [];
      for (var i = 0; i <= N; i++) { var q = va(A, vm(vs(B, A), i / N)); states.push(opt.hidden ? occluded(q) : false); }
      // làm mượt: bỏ đầu mút (nằm trên mặt)
      if (N > 2) { states[0] = states[1]; states[N] = states[N - 1]; }
      for (var j = 1; j <= N + 1; j++) {
        if (j === N + 1 || states[j] !== states[runStart]) {
          var p0 = va(A, vm(vs(B, A), runStart / N)), p1 = va(A, vm(vs(B, A), Math.min(j, N) / N));
          line(proj(p0), proj(p1), states[runStart], sg.color);
          runStart = j;
        }
      }
      prev = null;
    });
    // điểm & nhãn
    var b = bounds(), cS = proj(b.c);
    sc.order.forEach(function (n) {
      var p = sc.pts[n]; if (p.hidden) return;
      var s = proj(p);
      var sel = n === selPt || pending.indexOf(n) >= 0;
      ctx.beginPath(); ctx.arc(s.x, s.y, sel ? 5.5 : 3.4, 0, 7); ctx.fillStyle = sel ? '#f59e0b' : p.color; ctx.fill();
      var dx = s.x - cS.x, dy = s.y - cS.y, l = Math.hypot(dx, dy) || 1;
      var lx = s.x + dx / l * 13, ly = s.y + dy / l * 13;
      ctx.font = 'italic 600 16px "Cambria Math", "Times New Roman", serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      var txt = n + (opt.coord ? ' ' + G.pt3(p) : '');
      if (opt.coord) ctx.font = 'italic 600 13px "Cambria Math", "Times New Roman", serif';
      ctx.fillStyle = 'rgba(255,255,255,.75)'; var tw = ctx.measureText(txt).width; ctx.fillRect(lx - tw / 2 - 2, ly - 9, tw + 4, 18);
      ctx.fillStyle = p.color; ctx.fillText(txt, lx, ly);
      ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    });
  }
  function hexA(hex, a) { var n = parseInt(hex.slice(1), 16); return 'rgba(' + (n >> 16) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + a + ')'; }
  function drawAxes() {
    var b = bounds(), L = b.r * 1.3, O = V(0, 0, 0);
    [[V(L, 0, 0), 'x', '#dc2626'], [V(0, L, 0), 'y', '#16a34a'], [V(0, 0, L), 'z', '#2563eb']].forEach(function (ax) {
      var a = proj(vm(ax[0], -0.25)), e = proj(ax[0]);
      line(a, e, false, ax[2], 1.4);
      var ang = Math.atan2(e.y - a.y, e.x - a.x);
      ctx.fillStyle = ax[2]; ctx.beginPath(); ctx.moveTo(e.x, e.y);
      ctx.lineTo(e.x - 10 * Math.cos(ang - 0.35), e.y - 10 * Math.sin(ang - 0.35)); ctx.lineTo(e.x - 10 * Math.cos(ang + 0.35), e.y - 10 * Math.sin(ang + 0.35)); ctx.fill();
      ctx.font = 'italic 700 15px "Cambria Math", serif'; ctx.fillText(ax[1], e.x + 6, e.y - 6);
    });
    var o = proj(O); ctx.fillStyle = '#334155'; ctx.font = 'italic 600 13px serif'; if (!sc.pts.O) ctx.fillText('O', o.x - 14, o.y + 14);
    // vạch chia
    ctx.fillStyle = '#64748b'; ctx.font = '10px sans-serif';
    for (var i = 1; i <= Math.floor(L); i++) {
      [V(i, 0, 0), V(0, i, 0), V(0, 0, i)].forEach(function (p) { var s = proj(p); ctx.fillRect(s.x - 1.5, s.y - 1.5, 3, 3); });
    }
  }
  function drawGrid() {
    var b = bounds(), n = Math.ceil(b.r * 1.4), z = Math.min(0, b.c.z - b.r);
    z = 0;
    ctx.save(); ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 1;
    for (var i = -n; i <= n; i++) {
      var a = proj(V(i, -n, z)), c = proj(V(i, n, z)), d = proj(V(-n, i, z)), e = proj(V(n, i, z));
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(c.x, c.y); ctx.moveTo(d.x, d.y); ctx.lineTo(e.x, e.y); ctx.stroke();
    }
    ctx.restore();
  }
  function drawCurved(c) {
    var O = pt(c.c), vdir = viewDir(), N = 96;
    function circlePts(center, r) { var a = []; for (var i = 0; i <= N; i++) { var t = 2 * Math.PI * i / N; a.push({ p: va(center, V(r * Math.cos(t), r * Math.sin(t), 0)), t: t }); } return a; }
    function strokeRuns(arr, visFn, color) {
      var start = 0;
      for (var i = 1; i <= arr.length; i++) {
        if (i === arr.length || visFn(arr[i]) !== visFn(arr[start])) {
          var vis = visFn(arr[start]);
          if (vis || opt.hidden) {
            ctx.save(); ctx.strokeStyle = color || '#0f172a'; ctx.lineWidth = vis ? 1.9 : 1.3; ctx.setLineDash(vis ? [] : [6, 5]);
            ctx.beginPath();
            for (var k = start; k < Math.min(i + 1, arr.length); k++) { var s = proj(arr[k].p); if (k === start) ctx.moveTo(s.x, s.y); else ctx.lineTo(s.x, s.y); }
            ctx.stroke(); ctx.restore();
          }
          start = i;
        }
      }
    }
    var topFacing = vd(V(0, 0, 1), vdir) < 0;
    if (c.type === 'sphere') {
      var s = proj(O), r = c.r * cam.scale;
      if (opt.persp) { var e = proj(va(O, V(c.r, 0, 0))); r = Math.max(r * 0.5, Math.hypot(e.x - s.x, e.y - s.y)); }
      if (opt.fill) { ctx.save(); var gr = ctx.createRadialGradient(s.x - r * 0.35, s.y - r * 0.35, r * 0.1, s.x, s.y, r); gr.addColorStop(0, 'rgba(147,197,253,.28)'); gr.addColorStop(1, 'rgba(59,130,246,.10)'); ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(s.x, s.y, r, 0, 7); ctx.fill(); ctx.restore(); }
      ctx.save(); ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 1.9; ctx.beginPath(); ctx.arc(s.x, s.y, r, 0, 7); ctx.stroke(); ctx.restore();
      strokeRuns(circlePts(O, c.r), function (q) { return vd(vs(q.p, O), vdir) <= 1e-9; });
      return;
    }
    var lateralFacing, top = va(O, V(0, 0, c.h));
    if (c.type === 'cyl') {
      lateralFacing = function (t) { return vd(V(Math.cos(t), Math.sin(t), 0), vdir) < 0; };
      strokeRuns(circlePts(O, c.r), function (q) { return !topFacing || lateralFacing(q.t); });
      strokeRuns(circlePts(top, c.r), function (q) { return topFacing || lateralFacing(q.t); });
      var al = Math.atan2(-vdir.x, vdir.y);
      [al, al + Math.PI].forEach(function (t) {
        line(proj(va(O, V(c.r * Math.cos(t), c.r * Math.sin(t), 0))), proj(va(top, V(c.r * Math.cos(t), c.r * Math.sin(t), 0))), false, '#0f172a');
      });
      if (opt.fill) { /* nhẹ */ }
      return;
    }
    if (c.type === 'cone') {
      var S = pt(c.apex), hh = c.h, rr = c.r;
      lateralFacing = function (t) { return vd(vn(V(hh * Math.cos(t), hh * Math.sin(t), rr)), vdir) < 0; };
      var baseFacing = vd(V(0, 0, -1), vdir) < 0;
      strokeRuns(circlePts(O, c.r), function (q) { return baseFacing || lateralFacing(q.t); });
      var A = hh * Math.hypot(vdir.x, vdir.y), beta = Math.atan2(vdir.y, vdir.x), k = A ? -rr * vdir.z / A : 2;
      if (Math.abs(k) <= 1) {
        var d = Math.acos(k);
        [beta + d, beta - d].forEach(function (t) { line(proj(S), proj(va(O, V(rr * Math.cos(t), rr * Math.sin(t), 0))), false, '#0f172a'); });
      }
    }
  }

  // ------------------------------------------------------------------
  // Tính toán hình học
  // ------------------------------------------------------------------
  function normalOf(A, B, C) { return vc(vs(B, A), vs(C, A)); }
  function angleBetween(u, v) { var c = vd(u, v) / (vl(u) * vl(v)); return Math.acos(Math.max(-1, Math.min(1, c))); }
  function polyArea3(P) {
    var s = V(0, 0, 0);
    for (var i = 1; i < P.length - 1; i++) s = va(s, vc(vs(P[i], P[0]), vs(P[i + 1], P[0])));
    return vl(s) / 2;
  }
  function distPointPlane(Pp, A, B, C) { var n = normalOf(A, B, C); if (!vl(n)) throw new Error('3 điểm thẳng hàng'); return Math.abs(vd(vs(Pp, A), n)) / vl(n); }
  function distPointLine(Pp, A, B) { var d = vs(B, A); return vl(vc(vs(Pp, A), d)) / vl(d); }
  function projPlane(Pp, A, B, C) { var n = vn(normalOf(A, B, C)); return vs(Pp, vm(n, vd(vs(Pp, A), n))); }
  function projLine(Pp, A, B) { var d = vs(B, A); return va(A, vm(d, vd(vs(Pp, A), d) / vd(d, d))); }
  function closest(A, B, C, D) {
    var u = vs(B, A), v = vs(D, C), w = vs(A, C), a = vd(u, u), b = vd(u, v), c = vd(v, v), d = vd(u, w), e = vd(v, w), den = a * c - b * b;
    if (Math.abs(den) < 1e-12) return null;
    var s = (b * e - c * d) / den, t = (a * e - b * d) / den;
    return [va(A, vm(u, s)), va(C, vm(v, t))];
  }
  function addResult(html) { sc.results.push(html); showMeasure(); }
  function showMeasure() {
    if (!sc.results.length) { measureEl.hidden = true; return; }
    measureEl.hidden = false;
    measureEl.innerHTML = '<div class="mhead">Kết quả <button type="button" data-clr>xoá</button></div>' + sc.results.slice(-6).map(function (r) { return '<div class="mres">' + r + '</div>'; }).join('');
  }
  measureEl.addEventListener('click', function (e) { if (e.target.hasAttribute('data-clr')) { sc.results = []; showMeasure(); commit(); } });
  function cosNote(rad) { return ' <span class="sub">(cos = ' + G.exact(Math.cos(rad)) + ')</span>'; }
  function angleText(rad) { return G.num(rad * 180 / Math.PI, 2) + '°'; }

  // ------------------------------------------------------------------
  // Lệnh
  // ------------------------------------------------------------------
  function noAccent(s) { return s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase(); }
  function runCmd(raw) {
    var s = raw.trim().replace(/−/g, '-').replace(/’/g, "'");
    if (!s) return;
    var name = null, m = /^([A-Za-z][A-Za-z0-9_']*)\s*=\s*(.+)$/.exec(s);
    if (m) { name = m[1]; s = m[2].trim(); }
    m = /^\((.*)\)$/.exec(s);
    if (m) {
      var c = G.splitArgs(m[1]);
      if (c.length !== 3) throw new Error('Điểm cần 3 toạ độ (x; y; z)');
      addPt(name || freeName(), V(G.evalNum(c[0]), G.evalNum(c[1]), G.evalNum(c[2]))); return;
    }
    m = /^([A-Za-zÀ-ỹđĐ0-9]+)\s*\((.*)\)$/.exec(s);
    if (!m) throw new Error('Không hiểu lệnh');
    var key = noAccent(m[1]), args = G.splitArgs(m[2]);
    function P(i) { return pt(args[i]); }
    var nm = name || freeName();
    switch (key) {
      case 'trungdiem': case 'midpoint': addPt(nm, vm(va(P(0), P(1)), 0.5)); return;
      case 'trongtam': case 'centroid': { var acc = V(0, 0, 0); args.forEach(function (a) { acc = va(acc, pt(a)); }); addPt(nm, vm(acc, 1 / args.length)); return; }
      case 'chiadoan': { var k = G.evalNum(args[2]); addPt(nm, va(P(0), vm(vs(P(1), P(0)), k))); return; }
      case 'hinhchieu': case 'projection':
        if (args.length >= 4) addPt(nm, projPlane(P(0), P(1), P(2), P(3)));
        else addPt(nm, projLine(P(0), P(1), P(2)));
        addSeg(args[0], nm, { color: '#dc2626' });
        return;
      case 'giaodiem': case 'intersect': {
        var cl = closest(P(0), P(1), P(2), P(3));
        if (!cl) throw new Error('Hai đường thẳng song song');
        if (vl(vs(cl[0], cl[1])) > 1e-7) throw new Error('Hai đường thẳng chéo nhau, không cắt nhau');
        addPt(nm, cl[0]); return;
      }
      case 'doan': case 'segment': for (var i = 0; i + 1 < args.length; i++) { pt(args[i]); pt(args[i + 1]); addSeg(args[i], args[i + 1]); } return;
      case 'matphang': case 'mp': case 'plane': args.forEach(pt); sc.faces.push({ pts: args.slice(), color: G.COLORS[(sc.faces.length + 4) % G.COLORS.length] }); return;
      case 'dodai': case 'length': case 'distance': addResult(args[0] + args[1] + ' = ' + G.exact(vl(vs(P(1), P(0))))); return;
      case 'goc': case 'angle': { var r = angleBetween(vs(P(0), P(1)), vs(P(2), P(1))); addResult('Góc ' + args.join('') + ' = ' + angleText(r) + cosNote(r)); return; }
      case 'gocdt': { var r2 = angleBetween(vs(P(1), P(0)), vs(P(3), P(2))); if (r2 > Math.PI / 2) r2 = Math.PI - r2; addResult('Góc (' + args[0] + args[1] + ', ' + args[2] + args[3] + ') = ' + angleText(r2) + cosNote(r2)); return; }
      case 'gocdtmp': {
        var d = vs(P(1), P(0)), n = normalOf(P(2), P(3), P(4));
        var r3 = Math.asin(Math.min(1, Math.abs(vd(d, n)) / (vl(d) * vl(n))));
        addResult('Góc (' + args[0] + args[1] + ', (' + args.slice(2).join('') + ')) = ' + angleText(r3) + ' <span class="sub">(sin = ' + G.exact(Math.sin(r3)) + ', tan = ' + (Math.abs(Math.cos(r3)) > 1e-12 ? G.exact(Math.tan(r3)) : '∞') + ')</span>'); return;
      }
      case 'gocmp': {
        var n1 = normalOf(P(0), P(1), P(2)), n2 = normalOf(P(3), P(4), P(5));
        var r4 = angleBetween(n1, n2); if (r4 > Math.PI / 2) r4 = Math.PI - r4;
        addResult('Góc ((' + args.slice(0, 3).join('') + '), (' + args.slice(3).join('') + ')) = ' + angleText(r4) + cosNote(r4) + ' <span class="sub">tan = ' + (Math.abs(Math.cos(r4)) > 1e-12 ? G.exact(Math.tan(r4)) : '∞') + '</span>'); return;
      }
      case 'kc': case 'khoangcach':
        if (args.length >= 4) addResult('d(' + args[0] + ', (' + args.slice(1).join('') + ')) = ' + G.exact(distPointPlane(P(0), P(1), P(2), P(3))));
        else if (args.length === 3) addResult('d(' + args[0] + ', ' + args[1] + args[2] + ') = ' + G.exact(distPointLine(P(0), P(1), P(2))));
        else addResult(args[0] + args[1] + ' = ' + G.exact(vl(vs(P(1), P(0)))));
        return;
      case 'kcdt': addResult('d(' + args[0] + ', ' + args[1] + args[2] + ') = ' + G.exact(distPointLine(P(0), P(1), P(2)))); return;
      case 'kc2dt': {
        var u = vs(P(1), P(0)), v = vs(P(3), P(2)), nn = vc(u, v), dd;
        if (vl(nn) < 1e-12) dd = distPointLine(P(2), P(0), P(1)); else dd = Math.abs(vd(vs(P(2), P(0)), nn)) / vl(nn);
        addResult('d(' + args[0] + args[1] + ', ' + args[2] + args[3] + ') = ' + G.exact(dd)); return;
      }
      case 'thetich': case 'volume': {
        var apex = P(0), base = args.slice(1).map(pt);
        if (base.length < 3) throw new Error('Cần đỉnh và ít nhất 3 điểm đáy');
        var Vv = polyArea3(base) * distPointPlane(apex, base[0], base[1], base[2]) / 3;
        addResult('V(' + args[0] + '.' + args.slice(1).join('') + ') = ' + G.exact(Vv)); return;
      }
      case 'dientich': case 'area': addResult('S(' + args.join('') + ') = ' + G.exact(polyArea3(args.map(pt)))); return;
      case 'xoa': case 'delete': args.forEach(delPoint); return;
    }
    throw new Error('Không có lệnh "' + m[1] + '"');
  }
  function delPoint(n) {
    if (!sc.pts[n]) return;
    if (sc.solids.some(function (so) { return so.faces.some(function (f) { return f.indexOf(n) >= 0; }); })) throw new Error('Không xoá được đỉnh của khối mẫu');
    if (sc.curved.some(function (c) { return c.c === n || c.apex === n; })) throw new Error('Không xoá được điểm của khối tròn xoay');
    delete sc.pts[n]; sc.order = sc.order.filter(function (x) { return x !== n; });
    sc.segs = sc.segs.filter(function (s) { return s.a !== n && s.b !== n; });
    sc.faces = sc.faces.filter(function (f) { return f.pts.indexOf(n) < 0; });
  }
  function doCmd() {
    cmdErr.textContent = '';
    try { runCmd(cmdEl.value); cmdEl.value = ''; commit(); }
    catch (e) { cmdErr.textContent = '⚠ ' + (e.type || e.message || 'Lỗi'); }
  }
  cmdEl.addEventListener('keydown', function (e) { if (e.key === 'Enter') doCmd(); });
  document.getElementById('cmd3dGo').addEventListener('click', doCmd);

  // ------------------------------------------------------------------
  // Công cụ chuột
  // ------------------------------------------------------------------
  var TOOLS = [
    ['rotate', '⟲', 'Xoay / chọn', 'Kéo để xoay hình, cuộn để phóng to. Chuột phải (hoặc 2 ngón) để dời hình.'],
    ['seg', '╱', 'Nối đoạn', 'Bấm lần lượt 2 điểm để nối.'],
    ['mid', '•', 'Trung điểm', 'Bấm 2 điểm để lấy trung điểm.'],
    ['plane', '▱', 'Tô mặt phẳng', 'Bấm các điểm của mặt, bấm lại điểm đầu để xong.'],
    ['len', '↔', 'Đo độ dài', 'Bấm 2 điểm.'],
    ['ang', '∠', 'Đo góc', 'Bấm 3 điểm A, B, C để đo góc ABC.'],
    ['dist', '⊥', 'K/c điểm–mặt', 'Bấm 1 điểm rồi 3 điểm của mặt phẳng.'],
    ['vol', 'V', 'Thể tích chóp', 'Bấm đỉnh, rồi các đỉnh đáy, bấm lại đỉnh đáy đầu để tính.'],
    ['del', '✕', 'Xoá', 'Bấm vào điểm muốn xoá.']
  ];
  function buildTools() {
    toolsEl.innerHTML = TOOLS.map(function (t) { return '<button type="button" class="tbtn t3' + (t[0] === tool ? ' on' : '') + '" data-tool="' + t[0] + '" title="' + t[2] + '"><b class="ti">' + t[1] + '</b><span>' + t[2] + '</span></button>'; }).join('');
  }
  toolsEl.addEventListener('click', function (e) { var b = e.target.closest('[data-tool]'); if (b) setTool(b.getAttribute('data-tool')); });
  function setTool(t) {
    tool = t; pending = [];
    toolsEl.querySelectorAll('.tbtn').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-tool') === t); });
    var info = TOOLS.filter(function (x) { return x[0] === t; })[0];
    hintEl.textContent = info[2] + ': ' + info[3];
    draw();
  }
  function pickPt(s) {
    var best = null, bd = 13;
    sc.order.forEach(function (n) { var p = proj(sc.pts[n]); var d = Math.hypot(p.x - s.x, p.y - s.y); if (d < bd) { bd = d; best = n; } });
    return best;
  }
  function clickTool(s) {
    var n = pickPt(s);
    if (tool === 'rotate') { selPt = n; if (n) hintEl.textContent = n + ' = ' + G.pt3(sc.pts[n]).replace(/<[^>]+>/g, ''); draw(); return; }
    if (!n) return;
    if (tool === 'del') { try { delPoint(n); commit(); } catch (e) { hintEl.textContent = '⚠ ' + e.message; } return; }
    if ((tool === 'plane' || tool === 'vol') && pending.length >= (tool === 'vol' ? 4 : 3) && n === pending[tool === 'vol' ? 1 : 0]) {
      if (tool === 'plane') runCmd('MatPhang(' + pending.join(';') + ')');
      else runCmd('TheTich(' + pending.join(';') + ')');
      pending = []; commit(); return;
    }
    pending.push(n);
    var need = { seg: 2, mid: 2, len: 2, ang: 3, dist: 4 }[tool];
    try {
      if (need && pending.length >= need) {
        var p = pending.slice(); pending = [];
        if (tool === 'seg') runCmd('Doan(' + p.join(';') + ')');
        if (tool === 'mid') runCmd(freeName() + '=TrungDiem(' + p.join(';') + ')');
        if (tool === 'len') runCmd('DoDai(' + p.join(';') + ')');
        if (tool === 'ang') runCmd('Goc(' + p.join(';') + ')');
        if (tool === 'dist') runCmd('KC(' + p.join(';') + ')');
        commit(); return;
      }
    } catch (e) { pending = []; hintEl.textContent = '⚠ ' + e.message; }
    draw();
  }

  var ptrs = {}, drag = null;
  function spos(e) { var r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
  cv.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  cv.addEventListener('pointerdown', function (e) {
    cv.setPointerCapture(e.pointerId);
    var s = spos(e); ptrs[e.pointerId] = s;
    var ids = Object.keys(ptrs);
    if (ids.length === 2) { var a = ptrs[ids[0]], b = ptrs[ids[1]]; drag = { kind: 'pinch', d: Math.hypot(a.x - b.x, a.y - b.y), scale: cam.scale, mid: { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }, px: cam.panX, py: cam.panY }; return; }
    drag = { kind: (e.button === 2 || e.shiftKey) ? 'pan' : 'rot', s: s, yaw: cam.yaw, pitch: cam.pitch, px: cam.panX, py: cam.panY, moved: false };
    spin = false;
  });
  cv.addEventListener('pointermove', function (e) {
    if (!ptrs[e.pointerId]) return;
    var s = spos(e); ptrs[e.pointerId] = s;
    if (!drag) return;
    if (drag.kind === 'pinch') {
      var ids = Object.keys(ptrs); if (ids.length < 2) return;
      var a = ptrs[ids[0]], b = ptrs[ids[1]];
      cam.scale = Math.max(5, drag.scale * Math.hypot(a.x - b.x, a.y - b.y) / drag.d);
      cam.panX = drag.px + ((a.x + b.x) / 2 - drag.mid.x); cam.panY = drag.py + ((a.y + b.y) / 2 - drag.mid.y);
      draw(); return;
    }
    var dx = s.x - drag.s.x, dy = s.y - drag.s.y;
    if (Math.hypot(dx, dy) > 4) drag.moved = true;
    if (!drag.moved) return;
    if (drag.kind === 'pan') { cam.panX = drag.px + dx; cam.panY = drag.py + dy; }
    else { cam.yaw = drag.yaw + dx * 0.008; cam.pitch = Math.max(-1.55, Math.min(1.55, drag.pitch + dy * 0.008)); }
    draw();
  });
  function up(e) {
    var s = ptrs[e.pointerId]; delete ptrs[e.pointerId];
    var d = drag;
    if (d && d.kind === 'pinch') { if (Object.keys(ptrs).length < 2) drag = null; return; }
    drag = null;
    if (d && !d.moved && s) clickTool(s);
    if (d && d.moved) saveView();
  }
  cv.addEventListener('pointerup', up);
  cv.addEventListener('pointercancel', up);
  cv.addEventListener('wheel', function (e) {
    e.preventDefault();
    cam.scale = Math.max(5, Math.min(5000, cam.scale * Math.exp(-e.deltaY * (e.deltaMode === 1 ? 0.05 : 0.0015))));
    draw(); saveView();
  }, { passive: false });
  document.querySelectorAll('#stage3d [data-z3]').forEach(function (b) {
    b.addEventListener('click', function () {
      var z = b.getAttribute('data-z3');
      if (z === 'in') cam.scale *= 1.25; else if (z === 'out') cam.scale /= 1.25;
      else if (z === 'sgk') { cam.yaw = -0.95; cam.pitch = 0.42; fitView(); }
      else if (z === 'top') { cam.yaw = 0; cam.pitch = 1.5699; fitView(); }
      else if (z === 'front') { cam.yaw = 0; cam.pitch = 0.0001; fitView(); }
      else if (z === 'spin') { spin = !spin; if (spin) spinLoop(); }
      b.classList.toggle('on', z === 'spin' && spin);
      draw(); saveView();
    });
  });
  function spinLoop() { if (!spin) return; cam.yaw += 0.008; paint(); requestAnimationFrame(spinLoop); }
  var vt = null;
  function saveView() { clearTimeout(vt); vt = setTimeout(function () { G.store.set(LS + '_cam', cam); }, 300); }

  // ------------------------------------------------------------------
  // Danh sách
  // ------------------------------------------------------------------
  function renderList() {
    var h = '';
    if (sc.order.length) h += '<div class="lsec">Điểm</div>' + sc.order.map(function (n) {
      return '<div class="orow" data-pt="' + G.esc(n) + '"><span class="dot"></span><div class="otext"><b>' + G.esc(n) + '</b> ' + G.pt3(sc.pts[n]) + '</div><button type="button" class="ox" data-xp>×</button></div>';
    }).join('');
    if (sc.segs.length) h += '<div class="lsec">Đoạn thẳng thêm</div>' + sc.segs.map(function (s, i) {
      return '<div class="orow"><span class="dot" style="--c:' + s.color + '"></span><div class="otext">' + G.esc(s.a + s.b) + ' = ' + G.exact(vl(vs(pt(s.b), pt(s.a)))) + '</div><button type="button" class="ox" data-xs="' + i + '">×</button></div>';
    }).join('');
    if (sc.faces.length) h += '<div class="lsec">Mặt phẳng</div>' + sc.faces.map(function (f, i) {
      return '<div class="orow"><span class="dot" style="--c:' + f.color + '"></span><div class="otext">(' + G.esc(f.pts.join('')) + ')</div><button type="button" class="ox" data-xf="' + i + '">×</button></div>';
    }).join('');
    if (sc.results.length) h += '<div class="lsec">Kết quả tính</div>' + sc.results.map(function (r) { return '<div class="orow res"><div class="otext">' + r + '</div></div>'; }).join('');
    listEl.innerHTML = h || '<div class="empty">Chọn một khối mẫu ở trên rồi bấm “Vẽ khối này”, hoặc nhập toạ độ điểm.</div>';
  }
  listEl.addEventListener('click', function (e) {
    var t = e.target;
    try {
      if (t.hasAttribute('data-xp')) { delPoint(t.closest('.orow').getAttribute('data-pt')); commit(); }
      else if (t.hasAttribute('data-xs')) { sc.segs.splice(+t.getAttribute('data-xs'), 1); commit(); }
      else if (t.hasAttribute('data-xf')) { sc.faces.splice(+t.getAttribute('data-xf'), 1); commit(); }
      else { var r = t.closest('[data-pt]'); if (r) { selPt = r.getAttribute('data-pt'); draw(); } }
    } catch (er) { cmdErr.textContent = '⚠ ' + er.message; }
  });

  // ------------------------------------------------------------------
  // Lưu / hoàn tác
  // ------------------------------------------------------------------
  function commit() {
    var s = JSON.stringify(sc);
    if (s !== lastSnap) { if (lastSnap !== null) undoStack.push(lastSnap); redoStack = []; lastSnap = s; G.store.set(LS, s); }
    renderList(); showMeasure(); draw();
  }
  function restore(s) { sc = JSON.parse(s); lastSnap = s; G.store.set(LS, s); pending = []; renderList(); showMeasure(); draw(); }

  document.getElementById('presetGo').addEventListener('click', function () {
    var id = presetSel.value, P = {};
    try {
      paramsEl.querySelectorAll('input[data-p]').forEach(function (i) {
        var v = G.evalNum(i.value);
        if (!(v > 0)) throw new Error('Giá trị ' + i.getAttribute('data-p') + ' phải dương');
        P[i.getAttribute('data-p')] = v;
      });
      cmdErr.textContent = '';
      makePreset(id, P); commit();
    } catch (e) { cmdErr.textContent = '⚠ ' + (e.type || e.message); }
  });

  [['o3axes', 'axes'], ['o3grid', 'grid'], ['o3persp', 'persp'], ['o3fill', 'fill'], ['o3hidden', 'hidden'], ['o3coord', 'coord']].forEach(function (p) {
    var el = document.getElementById(p[0]);
    el.addEventListener('change', function () { opt[p[1]] = el.checked; G.store.set(LS + '_opt', opt); draw(); });
  });

  root.Geo3D = {
    undo: function () { if (!undoStack.length) return; redoStack.push(lastSnap); restore(undoStack.pop()); },
    redo: function () { if (!redoStack.length) return; undoStack.push(lastSnap); restore(redoStack.pop()); },
    exportPng: function () { paint(); G.download(cv, 'hinh-khong-gian.png'); },
    clear: function () { if (!confirm('Xoá toàn bộ hình không gian?')) return; sc = newScene(); commit(); },
    show: function () { if (!sc.order.length && !lastSnap) { } fitIfNeeded(); renderList(); showMeasure(); draw(); },
    resize: function () { draw(); },
    escape: function () { pending = []; selPt = null; draw(); }
  };
  var fitted = false;
  function fitIfNeeded() { if (!fitted) { fitted = true; if (!G.store.get(LS + '_cam')) fitView(); } }

  // khởi động
  var o = G.store.get(LS + '_opt'); if (o) for (var k in o) opt[k] = o[k];
  ['axes', 'grid', 'persp', 'fill', 'hidden', 'coord'].forEach(function (k2) { document.getElementById('o3' + k2).checked = opt[k2]; });
  buildPresetUI(); buildTools(); setTool('rotate');
  var saved = G.store.get(LS);
  if (saved) { try { sc = JSON.parse(saved); } catch (e) { sc = newScene(); } }
  else { makePreset('chop4deu', { a: 2, h: 2 }); }
  var cs = G.store.get(LS + '_cam'); if (cs) { for (var c in cs) cam[c] = cs[c]; }
  lastSnap = JSON.stringify(sc);
  renderList(); showMeasure();
  window.addEventListener('resize', draw);
})(this);
