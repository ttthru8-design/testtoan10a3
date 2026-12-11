/* =====================================================================
 *  MathNote Studio — Bộ máy hình học không gian 3D (chiếu phối cảnh thật,
 *  xác định mặt khuất/cạnh khuất theo pháp tuyến và tia nhìn) — xuất SVG
 * ===================================================================== */
(function (root) {
  'use strict';
  var U = root.MN.U;
  function V(x, y, z) { return { x: x, y: y, z: z }; }
  function vs(a, b) { return V(a.x - b.x, a.y - b.y, a.z - b.z); }
  function va(a, b) { return V(a.x + b.x, a.y + b.y, a.z + b.z); }
  function vm(a, k) { return V(a.x * k, a.y * k, a.z * k); }
  function vd(a, b) { return a.x * b.x + a.y * b.y + a.z * b.z; }
  function vc(a, b) { return V(a.y * b.z - a.z * b.y, a.z * b.x - a.x * b.z, a.x * b.y - a.y * b.x); }
  function vl(a) { return Math.sqrt(vd(a, a)); }
  function vn(a) { var l = vl(a); return l ? vm(a, 1 / l) : V(0, 0, 0); }

  var PRESETS = [
    ['chop4deu', 'Hình chóp tứ giác đều S.ABCD', { a: '2', h: '2' }],
    ['chopSA4', 'Chóp S.ABCD, SA ⊥ đáy, đáy hình vuông', { a: '2', h: '2' }],
    ['chopSAcn', 'Chóp S.ABCD, SA ⊥ đáy, đáy chữ nhật', { a: '3', b: '2', h: '2' }],
    ['chop3deu', 'Hình chóp tam giác đều S.ABC', { a: '2', h: '2' }],
    ['chopSA3', 'Chóp S.ABC, SA ⊥ đáy, ABC vuông tại B', { a: '2', b: '2', h: '2' }],
    ['tudien', 'Tứ diện đều ABCD', { a: '2' }],
    ['lapphuong', 'Hình lập phương ABCD.A\'B\'C\'D\'', { a: '2' }],
    ['hop', 'Hình hộp chữ nhật', { a: '3', b: '2', h: '2' }],
    ['langtru3', 'Lăng trụ tam giác đều', { a: '2', h: '3' }],
    ['langtru4', 'Lăng trụ tứ giác đều', { a: '2', h: '3' }],
    ['non', 'Hình nón', { r: '1,5', h: '3' }],
    ['tru', 'Hình trụ', { r: '1,5', h: '3' }],
    ['cau', 'Hình cầu', { r: '2' }],
    ['custom', 'Đa diện tùy chỉnh (từ toạ độ đỉnh)', {}]
  ];
  var PNAME = { a: 'a', b: 'b', h: 'h', r: 'r' };

  function newScene() { return { pts: {}, order: [], segs: [], faces: [], solids: [], curved: [] }; }
  function create() {
    var d = { sc: newScene(), cam: { yaw: -0.95, pitch: 0.42, zoom: 1, panX: 0, panY: 0 }, opt: { edges: true, hidden: true, labels: true, fill: true, persp: true, axes: false },
      preset: 'chop4deu', params: { a: '2', h: '2' }, custom: "A(0;0;0)\nB(2;0;0)\nC(0;2;0)\nS(0;0;2)", faceColors: {}, results: [] };
    build(d, 'chop4deu', { a: 2, h: 2 });
    return d;
  }

  // ---------- dựng cảnh ----------
  function build(d, id, P) {
    var sc = newScene();
    d.sc = sc; d.faceColors = {}; d.results = [];
    function addPt(n, p) { if (!sc.pts[n]) sc.order.push(n); sc.pts[n] = { name: n, x: +p.x.toPrecision(14), y: +p.y.toPrecision(14), z: +p.z.toPrecision(14) }; }
    function solid(faces) { sc.solids.push({ faces: faces }); }
    function seg(a, b, st) { sc.segs.push({ a: a, b: b, color: (st && st.color) || '#1c1917', inner: !!(st && st.inner) }); }
    var a = P.a, b = P.b, h = P.h, r = P.r;
    function quad(A, B, C, D) { addPt('A', A); addPt('B', B); addPt('C', C); addPt('D', D); }
    switch (id) {
      case 'chop4deu': quad(V(-a / 2, -a / 2, 0), V(a / 2, -a / 2, 0), V(a / 2, a / 2, 0), V(-a / 2, a / 2, 0)); addPt('S', V(0, 0, h)); addPt('O', V(0, 0, 0));
        solid([['A', 'B', 'C', 'D'], ['S', 'A', 'B'], ['S', 'B', 'C'], ['S', 'C', 'D'], ['S', 'D', 'A']]); seg('A', 'C', { color: '#78716c' }); seg('B', 'D', { color: '#78716c' }); seg('S', 'O', { color: '#9f1239' }); break;
      case 'chopSA4': case 'chopSAcn': var bb = id === 'chopSA4' ? a : b; quad(V(0, 0, 0), V(a, 0, 0), V(a, bb, 0), V(0, bb, 0)); addPt('S', V(0, 0, h));
        solid([['A', 'B', 'C', 'D'], ['S', 'A', 'B'], ['S', 'B', 'C'], ['S', 'C', 'D'], ['S', 'D', 'A']]); break;
      case 'chop3deu': var R = a / Math.sqrt(3); addPt('A', V(R, 0, 0)); addPt('B', V(-R / 2, R * Math.sqrt(3) / 2, 0)); addPt('C', V(-R / 2, -R * Math.sqrt(3) / 2, 0)); addPt('S', V(0, 0, h)); addPt('G', V(0, 0, 0));
        solid([['A', 'B', 'C'], ['S', 'A', 'B'], ['S', 'B', 'C'], ['S', 'C', 'A']]); seg('S', 'G', { color: '#9f1239' }); break;
      case 'chopSA3': addPt('A', V(0, 0, 0)); addPt('B', V(a, 0, 0)); addPt('C', V(a, b, 0)); addPt('S', V(0, 0, h)); solid([['A', 'B', 'C'], ['S', 'A', 'B'], ['S', 'B', 'C'], ['S', 'C', 'A']]); break;
      case 'tudien': var R2 = a / Math.sqrt(3); addPt('A', V(R2, 0, 0)); addPt('B', V(-R2 / 2, R2 * Math.sqrt(3) / 2, 0)); addPt('C', V(-R2 / 2, -R2 * Math.sqrt(3) / 2, 0)); addPt('D', V(0, 0, a * Math.sqrt(2 / 3)));
        solid([['A', 'B', 'C'], ['D', 'A', 'B'], ['D', 'B', 'C'], ['D', 'C', 'A']]); break;
      case 'lapphuong': case 'hop': case 'langtru4':
        var X = a, Y = id === 'hop' ? b : a, Z = id === 'lapphuong' ? a : h;
        quad(V(0, 0, 0), V(X, 0, 0), V(X, Y, 0), V(0, Y, 0)); addPt("A'", V(0, 0, Z)); addPt("B'", V(X, 0, Z)); addPt("C'", V(X, Y, Z)); addPt("D'", V(0, Y, Z));
        solid([['A', 'B', 'C', 'D'], ["A'", "B'", "C'", "D'"], ['A', 'B', "B'", "A'"], ['B', 'C', "C'", "B'"], ['C', 'D', "D'", "C'"], ['D', 'A', "A'", "D'"]]); break;
      case 'langtru3': var R3 = a / Math.sqrt(3), A0 = V(R3, 0, 0), B0 = V(-R3 / 2, R3 * Math.sqrt(3) / 2, 0), C0 = V(-R3 / 2, -R3 * Math.sqrt(3) / 2, 0);
        addPt('A', A0); addPt('B', B0); addPt('C', C0); addPt("A'", va(A0, V(0, 0, h))); addPt("B'", va(B0, V(0, 0, h))); addPt("C'", va(C0, V(0, 0, h)));
        solid([['A', 'B', 'C'], ["A'", "B'", "C'"], ['A', 'B', "B'", "A'"], ['B', 'C', "C'", "B'"], ['C', 'A', "A'", "C'"]]); break;
      case 'non': addPt('O', V(0, 0, 0)); addPt('S', V(0, 0, h)); addPt('A', V(r, 0, 0)); sc.curved.push({ type: 'cone', c: 'O', apex: 'S', r: r, h: h }); seg('S', 'O', { inner: true, color: '#9f1239' }); seg('O', 'A', { inner: true }); seg('S', 'A'); break;
      case 'tru': addPt('O', V(0, 0, 0)); addPt("O'", V(0, 0, h)); addPt('A', V(r, 0, 0)); addPt("A'", V(r, 0, h)); sc.curved.push({ type: 'cyl', c: 'O', r: r, h: h }); seg('O', "O'", { inner: true, color: '#9f1239' }); seg('O', 'A', { inner: true }); seg("O'", "A'"); seg('A', "A'"); break;
      case 'cau': addPt('O', V(0, 0, 0)); addPt('A', V(r, 0, 0)); sc.curved.push({ type: 'sphere', c: 'O', r: r }); seg('O', 'A', { inner: true }); break;
      case 'custom': {
        var pts = parsePoints(d.custom);
        if (pts.length < 4) throw new Error('Cần ít nhất 4 đỉnh không đồng phẳng');
        pts.forEach(function (p) { addPt(p.n, p.p); });
        var faces = hull(pts);
        if (!faces.length) throw new Error('Các điểm đồng phẳng, không tạo được khối');
        solid(faces);
        break;
      }
    }
  }
  function parsePoints(txt) {
    var out = [], re = /([A-Za-z][A-Za-z0-9']*)\s*\(\s*([^;()]+);([^;()]+);([^;()]+)\)/g, m;
    while ((m = re.exec(String(txt)))) out.push({ n: m[1], p: V(U.evalNum(m[2]), U.evalNum(m[3]), U.evalNum(m[4])) });
    return out;
  }
  // Bao lồi 3D: gom các tam giác đồng phẳng thành mặt đa giác
  function hull(pts) {
    var n = pts.length, planes = [], eps = 1e-7;
    var cen = V(0, 0, 0); pts.forEach(function (q) { cen = va(cen, q.p); }); cen = vm(cen, 1 / n);
    for (var i = 0; i < n; i++) for (var j = i + 1; j < n; j++) for (var k = j + 1; k < n; k++) {
      var nn = vc(vs(pts[j].p, pts[i].p), vs(pts[k].p, pts[i].p)); if (vl(nn) < 1e-10) continue;
      nn = vn(nn); var off = vd(nn, pts[i].p);
      var pos = 0, neg = 0;
      for (var q = 0; q < n; q++) { var s = vd(nn, pts[q].p) - off; if (s > eps) pos++; else if (s < -eps) neg++; }
      if (pos && neg) continue;
      if (pos) { nn = vm(nn, -1); off = -off; }
      if (planes.some(function (pl) { return vl(vs(pl.n, nn)) < 1e-6 && Math.abs(pl.off - off) < 1e-6; })) continue;
      planes.push({ n: nn, off: off });
    }
    return planes.map(function (pl) {
      var on = pts.filter(function (q) { return Math.abs(vd(pl.n, q.p) - pl.off) < 1e-6; });
      var c = V(0, 0, 0); on.forEach(function (q) { c = va(c, q.p); }); c = vm(c, 1 / on.length);
      var u = vn(vs(on[0].p, c)), w = vc(pl.n, u);
      on.sort(function (a, b) { var pa = vs(a.p, c), pb = vs(b.p, c); return Math.atan2(vd(pa, w), vd(pa, u)) - Math.atan2(vd(pb, w), vd(pb, u)); });
      return on.map(function (q) { return q.n; });
    });
  }

  // ---------- chiếu ----------
  function Proj(d, W, H) {
    var sc = d.sc, cam = d.cam, opt = d.opt;
    var bb = bounds(sc), base = Math.min(W, H) * 0.4 / bb.r, scale = base * (cam.zoom || 1), dist = bb.r * 3.2;
    var f = cam.yaw, t = cam.pitch;
    var viewDir = V(Math.sin(f) * Math.cos(t), Math.cos(f) * Math.cos(t), -Math.sin(t));
    var eye = vs(bb.c, vm(viewDir, dist));
    function P(p) {
      var q = vs(p, bb.c);
      var x1 = q.x * Math.cos(f) - q.y * Math.sin(f), y1 = q.x * Math.sin(f) + q.y * Math.cos(f);
      var w = y1 * Math.cos(t) - q.z * Math.sin(t), v = q.z * Math.cos(t) + y1 * Math.sin(t);
      var s = opt.persp ? scale * dist / Math.max(0.2 * dist, dist + w) : scale;
      return { x: W / 2 + cam.panX + x1 * s, y: H / 2 + cam.panY - v * s, w: w };
    }
    return { P: P, viewDir: viewDir, eye: eye, bb: bb, scale: scale };
  }
  function bounds(sc) {
    var arr = sc.order.map(function (n) { return sc.pts[n]; });
    sc.curved.forEach(function (c) { var o = sc.pts[c.c]; if (c.type === 'sphere') { arr.push(va(o, V(c.r, c.r, c.r)), va(o, V(-c.r, -c.r, -c.r))); } else { arr.push(va(o, V(c.r, c.r, 0)), va(o, V(-c.r, -c.r, c.h))); } });
    if (!arr.length) return { c: V(0, 0, 0), r: 2 };
    var mn = V(Infinity, Infinity, Infinity), mx = V(-Infinity, -Infinity, -Infinity);
    arr.forEach(function (p) { mn = V(Math.min(mn.x, p.x), Math.min(mn.y, p.y), Math.min(mn.z, p.z)); mx = V(Math.max(mx.x, p.x), Math.max(mx.y, p.y), Math.max(mx.z, p.z)); });
    var c = vm(va(mn, mx), 0.5);
    return { c: c, r: Math.max(0.5, vl(vs(mx, c))) };
  }
  function faceKey(f) { return f.slice().sort().join(','); }

  function prep(d, pj) {
    var sc = d.sc;
    return sc.solids.map(function (so) {
      var cen = V(0, 0, 0), cnt = 0, seen = {};
      so.faces.forEach(function (f) { f.forEach(function (n) { if (!seen[n]) { seen[n] = 1; cen = va(cen, sc.pts[n]); cnt++; } }); });
      cen = vm(cen, 1 / cnt);
      var faces = so.faces.map(function (f) {
        var Pp = f.map(function (n) { return sc.pts[n]; }), nn = V(0, 0, 0), c = V(0, 0, 0);
        for (var i = 0; i < Pp.length; i++) { var a = Pp[i], b = Pp[(i + 1) % Pp.length]; nn = va(nn, V((a.y - b.y) * (a.z + b.z), (a.z - b.z) * (a.x + b.x), (a.x - b.x) * (a.y + b.y))); c = va(c, a); }
        nn = vn(nn); c = vm(c, 1 / Pp.length);
        if (vd(nn, vs(c, cen)) < 0) nn = vm(nn, -1);
        var front = d.opt.persp ? vd(nn, vs(pj.eye, c)) > 0 : vd(nn, pj.viewDir) < 0;
        return { names: f, P: Pp, n: nn, c: c, front: front };
      });
      var edges = [], ek = {};
      so.faces.forEach(function (f) { for (var i = 0; i < f.length; i++) { var a = f[i], b = f[(i + 1) % f.length], k = a < b ? a + '|' + b : b + '|' + a; if (!ek[k]) { ek[k] = 1; edges.push([a, b]); } } });
      return { faces: faces, edges: edges };
    });
  }
  function pointInFace(q, f) {
    var n = f.n, ax = Math.abs(n.x), ay = Math.abs(n.y), az = Math.abs(n.z);
    var u = ax >= ay && ax >= az ? ['y', 'z'] : ay >= az ? ['x', 'z'] : ['x', 'y'], inside = false, P = f.P;
    for (var i = 0, j = P.length - 1; i < P.length; j = i++) {
      var pi = P[i], pj = P[j];
      if (((pi[u[1]] > q[u[1]]) !== (pj[u[1]] > q[u[1]])) && (q[u[0]] < (pj[u[0]] - pi[u[0]]) * (q[u[1]] - pi[u[1]]) / (pj[u[1]] - pi[u[1]]) + pi[u[0]])) inside = !inside;
    }
    return inside;
  }
  function occluded(q, solids, pj, persp) {
    var eps = 1e-6 * pj.bb.r, orig, dir, tmax;
    if (persp) { orig = pj.eye; dir = vn(vs(q, pj.eye)); tmax = vl(vs(q, pj.eye)); }
    else { orig = vs(q, vm(pj.viewDir, pj.bb.r * 10)); dir = pj.viewDir; tmax = pj.bb.r * 10; }
    for (var s = 0; s < solids.length; s++) for (var k = 0; k < solids[s].faces.length; k++) {
      var f = solids[s].faces[k]; if (!f.front) continue;
      var den = vd(f.n, dir); if (Math.abs(den) < 1e-12) continue;
      var t = vd(f.n, vs(f.c, orig)) / den;
      if (t <= eps || t >= tmax - eps * 50) continue;
      if (pointInFace(va(orig, vm(dir, t)), f)) return true;
    }
    return false;
  }

  function render(item, opt) {
    opt = opt || {};
    var d = item.solid, W = item.w, H = item.h, sc = d.sc, o = d.opt;
    var pj = Proj(d, W, H), P = pj.P, solids = prep(d, pj);
    var f2 = function (v) { return Math.round(v * 100) / 100; };
    var out = [];
    if (!opt.transparent) out.push('<rect width="' + W + '" height="' + H + '" fill="' + (opt.bg || '#ffffff') + '"/>');
    function line(a, b, dashed, col, w) { return '<path d="M' + f2(a.x) + ' ' + f2(a.y) + 'L' + f2(b.x) + ' ' + f2(b.y) + '" stroke="' + (col || '#1c1917') + '" stroke-width="' + (w || (dashed ? 1.2 : 1.7)) + '"' + (dashed ? ' stroke-dasharray="6 4.5"' : '') + ' stroke-linecap="round" fill="none"/>'; }
    if (o.axes) {
      var L = pj.bb.r * 1.3;
      [[V(L, 0, 0), 'x', '#b91c1c'], [V(0, L, 0), 'y', '#15803d'], [V(0, 0, L), 'z', '#1d4ed8']].forEach(function (ax) {
        var a = P(V(0, 0, 0)), e = P(ax[0]);
        out.push(line(a, e, false, ax[2], 1.2) + '<text x="' + f2(e.x + 5) + '" y="' + f2(e.y - 5) + '" font-family="Cambria Math,serif" font-style="italic" font-size="14" fill="' + ax[2] + '">' + ax[1] + '</text>');
      });
    }
    // mặt (xa vẽ trước)
    var allFaces = [];
    solids.forEach(function (s) { s.faces.forEach(function (f) { allFaces.push(f); }); });
    allFaces.sort(function (a, b) { return P(b.c).w - P(a.c).w; });
    allFaces.forEach(function (f) {
      var key = faceKey(f.names), col = d.faceColors[key];
      if (!o.fill && !col) return;
      if (!f.front && !col) return;
      var dd = f.names.map(function (n, i) { var q = P(sc.pts[n]); return (i ? 'L' : 'M') + f2(q.x) + ' ' + f2(q.y); }).join('') + 'Z';
      out.push('<path d="' + dd + '" fill="' + (col || '#93c5fd') + '" fill-opacity="' + (col ? (f.front ? 0.35 : 0.18) : 0.12) + '" stroke="none"/>');
      if (opt.selFace === key) out.push('<path d="' + dd + '" fill="#f59e0b" fill-opacity="0.18" stroke="#f59e0b" stroke-width="2.5"/>');
    });
    (sc.faces || []).forEach(function (fc) {
      var dd = fc.pts.map(function (n, i) { var q = P(sc.pts[n]); return (i ? 'L' : 'M') + f2(q.x) + ' ' + f2(q.y); }).join('') + 'Z';
      out.push('<path d="' + dd + '" fill="' + fc.color + '" fill-opacity="0.25" stroke="none"/>');
    });
    // cạnh khối
    if (o.edges) solids.forEach(function (s) {
      s.edges.forEach(function (e) {
        var vis = s.faces.some(function (f) { if (!f.front) return false; var i = f.names.indexOf(e[0]), j = f.names.indexOf(e[1]); return i >= 0 && j >= 0 && (Math.abs(i - j) === 1 || Math.abs(i - j) === f.names.length - 1); });
        if (!vis && !o.hidden) return;
        out.push(line(P(sc.pts[e[0]]), P(sc.pts[e[1]]), !vis));
      });
    });
    sc.curved.forEach(function (c) { out.push(curved(c, sc, pj, o, P, line, f2)); });
    // đoạn thêm
    sc.segs.forEach(function (sg) {
      var A = sc.pts[sg.a], B = sc.pts[sg.b]; if (!A || !B) return;
      if (sg.inner) { out.push(line(P(A), P(B), o.hidden, sg.color)); return; }
      var N = 28, states = [];
      for (var i = 0; i <= N; i++) states.push(o.hidden ? occluded(va(A, vm(vs(B, A), i / N)), solids, pj, o.persp) : false);
      states[0] = states[1]; states[N] = states[N - 1];
      var start = 0;
      for (var j = 1; j <= N + 1; j++) {
        if (j === N + 1 || states[j] !== states[start]) {
          out.push(line(P(va(A, vm(vs(B, A), start / N))), P(va(A, vm(vs(B, A), Math.min(j, N) / N))), states[start], sg.color));
          start = j;
        }
      }
    });
    // đỉnh & nhãn
    var cS = P(pj.bb.c);
    sc.order.forEach(function (n) {
      var p = sc.pts[n], s = P(p), sel = opt.selV === n;
      out.push('<circle cx="' + f2(s.x) + '" cy="' + f2(s.y) + '" r="' + (sel ? 5 : 2.6) + '" fill="' + (sel ? '#f59e0b' : '#1c1917') + '"/>');
      if (o.labels) {
        var dx = s.x - cS.x, dy = s.y - cS.y, l = Math.hypot(dx, dy) || 1;
        out.push('<text x="' + f2(s.x + dx / l * 13) + '" y="' + f2(s.y + dy / l * 13 + 5) + '" text-anchor="middle" font-family="Cambria Math,Times New Roman,serif" font-style="italic" font-size="16" fill="#1c1917" stroke="#fff" stroke-width="3.2" paint-order="stroke">' + U.esc(n) + '</text>');
      }
    });
    return '<svg xmlns="http://www.w3.org/2000/svg" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '"><defs><clipPath id="sc' + item.id + '"><rect width="' + W + '" height="' + H + '"/></clipPath></defs><g clip-path="url(#sc' + item.id + ')">' + out.join('') + '</g></svg>';
  }
  function curved(c, sc, pj, o, P, line, f2) {
    var O = sc.pts[c.c], vdir = pj.viewDir, N = 96, out = '';
    function circ(center, r) { var a = []; for (var i = 0; i <= N; i++) { var t = 2 * Math.PI * i / N; a.push({ p: va(center, V(r * Math.cos(t), r * Math.sin(t), 0)), t: t }); } return a; }
    function runs(arr, vis) {
      var s = 0, res = '';
      for (var i = 1; i <= arr.length; i++) {
        if (i === arr.length || vis(arr[i]) !== vis(arr[s])) {
          var v = vis(arr[s]);
          if (v || o.hidden) {
            var dd = ''; for (var k = s; k < Math.min(i + 1, arr.length); k++) { var q = P(arr[k].p); dd += (k === s ? 'M' : 'L') + f2(q.x) + ' ' + f2(q.y); }
            res += '<path d="' + dd + '" fill="none" stroke="#1c1917" stroke-width="' + (v ? 1.7 : 1.2) + '"' + (v ? '' : ' stroke-dasharray="6 4.5"') + '/>';
          }
          s = i;
        }
      }
      return res;
    }
    var top = vd(V(0, 0, 1), vdir) < 0;
    if (c.type === 'sphere') {
      var side = vn(vc(vdir, V(0, 0, 1))); if (!vl(side)) side = V(1, 0, 0);
      var s = P(O), e = P(va(O, vm(side, c.r)));
      var R = Math.hypot(e.x - s.x, e.y - s.y);
      if (o.fill) out += '<circle cx="' + f2(s.x) + '" cy="' + f2(s.y) + '" r="' + f2(R) + '" fill="#bfdbfe" fill-opacity="0.35"/>';
      out += '<circle cx="' + f2(s.x) + '" cy="' + f2(s.y) + '" r="' + f2(R) + '" fill="none" stroke="#1c1917" stroke-width="1.7"/>';
      out += runs(circ(O, c.r), function (q) { return vd(vs(q.p, O), vdir) <= 1e-9; });
      return out;
    }
    var T = va(O, V(0, 0, c.h));
    if (c.type === 'cyl') {
      var lat = function (t) { return vd(V(Math.cos(t), Math.sin(t), 0), vdir) < 0; };
      out += runs(circ(O, c.r), function (q) { return !top || lat(q.t); }) + runs(circ(T, c.r), function (q) { return top || lat(q.t); });
      var al = Math.atan2(-vdir.x, vdir.y);
      [al, al + Math.PI].forEach(function (t) { out += line(P(va(O, V(c.r * Math.cos(t), c.r * Math.sin(t), 0))), P(va(T, V(c.r * Math.cos(t), c.r * Math.sin(t), 0))), false); });
      return out;
    }
    if (c.type === 'cone') {
      var S = sc.pts[c.apex], hh = c.h, rr = c.r;
      var latc = function (t) { return vd(vn(V(hh * Math.cos(t), hh * Math.sin(t), rr)), vdir) < 0; };
      out += runs(circ(O, rr), function (q) { return !top || latc(q.t); });
      var A = hh * Math.hypot(vdir.x, vdir.y), beta = Math.atan2(vdir.y, vdir.x), k = A ? -rr * vdir.z / A : 2;
      if (Math.abs(k) <= 1) { var dd = Math.acos(k); [beta + dd, beta - dd].forEach(function (t) { out += line(P(S), P(va(O, V(rr * Math.cos(t), rr * Math.sin(t), 0))), false); }); }
      return out;
    }
    return out;
  }

  // ---------- tính toán & lệnh ----------
  function normalOf(A, B, C) { return vc(vs(B, A), vs(C, A)); }
  function ang(u, v) { return Math.acos(U.clamp(vd(u, v) / (vl(u) * vl(v)), -1, 1)); }
  function area3(Pp) { var s = V(0, 0, 0); for (var i = 1; i < Pp.length - 1; i++) s = va(s, vc(vs(Pp[i], Pp[0]), vs(Pp[i + 1], Pp[0]))); return vl(s) / 2; }
  function dPlane(Q, A, B, C) { var n = normalOf(A, B, C); if (!vl(n)) throw new Error('3 điểm thẳng hàng'); return Math.abs(vd(vs(Q, A), n)) / vl(n); }
  function dLine(Q, A, B) { var d = vs(B, A); return vl(vc(vs(Q, A), d)) / vl(d); }
  function noAcc(s) { return s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase(); }
  function deg(r) { return U.num(r * 180 / Math.PI, 2) + '°'; }
  function runCmd(d, raw) {
    var sc = d.sc, s = String(raw).trim().replace(/−/g, '-').replace(/’/g, "'");
    if (!s) return;
    function pt(n) { var p = sc.pts[n]; if (!p) throw new Error('Không có điểm "' + n + '"'); return p; }
    function addPt(n, p) { if (sc.pts[n]) throw new Error('Tên "' + n + '" đã có'); sc.order.push(n); sc.pts[n] = { name: n, x: +p.x.toPrecision(14), y: +p.y.toPrecision(14), z: +p.z.toPrecision(14) }; }
    function freeName() { var L = 'MNPQKHIEFGJLRTUVXYZ'; for (var i = 0; i < L.length; i++) if (!sc.pts[L[i]]) return L[i]; return 'P' + sc.order.length; }
    function seg(a, b, col) { if (!sc.segs.some(function (q) { return (q.a === a && q.b === b) || (q.a === b && q.b === a); })) sc.segs.push({ a: a, b: b, color: col || '#1c1917' }); }
    function res(h) { d.results.push(h); }
    var name = null, m = /^([A-Za-z][A-Za-z0-9_']*)\s*=\s*(.+)$/.exec(s);
    if (m) { name = m[1]; s = m[2].trim(); }
    m = /^\((.*)\)$/.exec(s);
    if (m) { var c = m[1].split(';'); if (c.length !== 3) throw new Error('Điểm cần 3 toạ độ (x; y; z)'); addPt(name || freeName(), V(U.evalNum(c[0]), U.evalNum(c[1]), U.evalNum(c[2]))); return; }
    m = /^([A-Za-zÀ-ỹđĐ0-9]+)\s*\((.*)\)$/.exec(s);
    if (!m) throw new Error('Không hiểu lệnh');
    var key = noAcc(m[1]), args = m[2].split(/[;,]/).map(function (q) { return q.trim(); });
    function P(i) { return pt(args[i]); }
    var nm = name || freeName();
    switch (key) {
      case 'trungdiem': addPt(nm, vm(va(P(0), P(1)), 0.5)); return;
      case 'trongtam': { var acc = V(0, 0, 0); args.forEach(function (a) { acc = va(acc, pt(a)); }); addPt(nm, vm(acc, 1 / args.length)); return; }
      case 'chiadoan': addPt(nm, va(P(0), vm(vs(P(1), P(0)), U.evalNum(args[2])))); return;
      case 'hinhchieu':
        if (args.length >= 4) { var n = vn(normalOf(P(1), P(2), P(3))); addPt(nm, vs(P(0), vm(n, vd(vs(P(0), P(1)), n)))); }
        else { var dd = vs(P(2), P(1)); addPt(nm, va(P(1), vm(dd, vd(vs(P(0), P(1)), dd) / vd(dd, dd)))); }
        seg(args[0], nm, '#9f1239'); return;
      case 'doan': for (var i = 0; i + 1 < args.length; i++) { pt(args[i]); pt(args[i + 1]); seg(args[i], args[i + 1]); } return;
      case 'matphang': args.forEach(pt); sc.faces.push({ pts: args.slice(), color: ['#f59e0b', '#10b981', '#ef4444', '#8b5cf6'][sc.faces.length % 4] }); return;
      case 'dodai': res(args[0] + args[1] + ' = ' + U.exactHtml(vl(vs(P(1), P(0))))); return;
      case 'goc': { var r = ang(vs(P(0), P(1)), vs(P(2), P(1))); res('∠' + args.join('') + ' = ' + deg(r) + ' <small>(cos = ' + U.exactHtml(Math.cos(r)) + ')</small>'); return; }
      case 'gocdt': { var r2 = ang(vs(P(1), P(0)), vs(P(3), P(2))); if (r2 > Math.PI / 2) r2 = Math.PI - r2; res('(' + args[0] + args[1] + ', ' + args[2] + args[3] + ') = ' + deg(r2)); return; }
      case 'gocdtmp': { var dv = vs(P(1), P(0)), nv = normalOf(P(2), P(3), P(4)), r3 = Math.asin(Math.min(1, Math.abs(vd(dv, nv)) / (vl(dv) * vl(nv)))); res('(' + args[0] + args[1] + ', (' + args.slice(2).join('') + ')) = ' + deg(r3) + ' <small>(tan = ' + U.exactHtml(Math.tan(r3)) + ')</small>'); return; }
      case 'gocmp': { var r4 = ang(normalOf(P(0), P(1), P(2)), normalOf(P(3), P(4), P(5))); if (r4 > Math.PI / 2) r4 = Math.PI - r4; res('((' + args.slice(0, 3).join('') + '), (' + args.slice(3).join('') + ')) = ' + deg(r4) + ' <small>(cos = ' + U.exactHtml(Math.cos(r4)) + ')</small>'); return; }
      case 'kc': if (args.length >= 4) res('d(' + args[0] + ', (' + args.slice(1).join('') + ')) = ' + U.exactHtml(dPlane(P(0), P(1), P(2), P(3)))); else res('d(' + args[0] + ', ' + args[1] + args[2] + ') = ' + U.exactHtml(dLine(P(0), P(1), P(2)))); return;
      case 'kc2dt': { var u = vs(P(1), P(0)), w = vs(P(3), P(2)), cr = vc(u, w), dist = vl(cr) < 1e-12 ? dLine(P(2), P(0), P(1)) : Math.abs(vd(vs(P(2), P(0)), cr)) / vl(cr); res('d(' + args[0] + args[1] + ', ' + args[2] + args[3] + ') = ' + U.exactHtml(dist)); return; }
      case 'thetich': { var base = args.slice(1).map(pt); res('V = ' + U.exactHtml(area3(base) * dPlane(P(0), base[0], base[1], base[2]) / 3)); return; }
      case 'dientich': res('S(' + args.join('') + ') = ' + U.exactHtml(area3(args.map(pt)))); return;
      case 'xoa': args.forEach(function (a) {
        if (sc.solids.some(function (so) { return so.faces.some(function (f) { return f.indexOf(a) >= 0; }); }) || sc.curved.some(function (q) { return q.c === a || q.apex === a; })) throw new Error('Không xoá được đỉnh của khối');
        delete sc.pts[a]; sc.order = sc.order.filter(function (q) { return q !== a; }); sc.segs = sc.segs.filter(function (q) { return q.a !== a && q.b !== a; }); sc.faces = sc.faces.filter(function (q) { return q.pts.indexOf(a) < 0; });
      }); return;
    }
    throw new Error('Không có lệnh "' + m[1] + '"');
  }

  function Controller(item, el, app) {
    var self = this, d = item.solid, drag = null, spinId = null;
    this.selV = null; this.selFace = null; this.spinning = false;
    function pickVertex(s) {
      var pj = Proj(d, item.w, item.h), best = null, bd = 14;
      d.sc.order.forEach(function (n) { var q = pj.P(d.sc.pts[n]); var dd = Math.hypot(q.x - s.x, q.y - s.y); if (dd < bd) { bd = dd; best = n; } });
      return best;
    }
    this.redraw = function () { el.innerHTML = render(item, { selV: self.selV, selFace: self.selFace }); };
    this.toggleSpin = function () {
      self.spinning = !self.spinning;
      if (self.spinning && !spinId) {
        var step = function () {
          if (!self.spinning || app.ctrl !== self) { spinId = null; self.spinning = false; return; }
          d.cam.yaw += 0.015;
          self.redraw();
          spinId = requestAnimationFrame(step);
        };
        spinId = requestAnimationFrame(step);
      } else if (!self.spinning && spinId) {
        cancelAnimationFrame(spinId); spinId = null;
        app.commit();
      }
    };
    this.stopSpin = function () {
      if (spinId) { cancelAnimationFrame(spinId); spinId = null; }
      self.spinning = false;
    };
    this.down = function (s, ev) {
      self.stopSpin();
      var hitV = pickVertex(s);
      if (hitV) {
        self.selV = hitV;
        self.selFace = null;
        self.redraw();
      }
      drag = { s: s, yaw: d.cam.yaw, pitch: d.cam.pitch, px: d.cam.panX, py: d.cam.panY, pan: ev.shiftKey || ev.button === 2, moved: false, vertex: hitV };
    };
    this.move = function (s) {
      if (!drag) return;
      var dx = s.x - drag.s.x, dy = s.y - drag.s.y;
      if (Math.hypot(dx, dy) > 2) drag.moved = true;
      if (!drag.moved) return;
      if (drag.pan) { d.cam.panX = drag.px + dx; d.cam.panY = drag.py + dy; }
      else { d.cam.yaw = drag.yaw + dx * 0.009; d.cam.pitch = U.clamp(drag.pitch + dy * 0.009, -1.55, 1.55); }
      self.redraw();
    };
    this.up = function (s) {
      var dr = drag; drag = null;
      if (!dr) return;
      if (dr.moved) { app.commit(); return; }
      // chọn đỉnh hoặc mặt
      var pj = Proj(d, item.w, item.h), best = dr.vertex || pickVertex(s);
      self.selV = best; self.selFace = null;
      if (!best) {
        var solids = prep(d, pj), hit = null, hw = Infinity;
        solids.forEach(function (so) { so.faces.forEach(function (f) {
          if (!f.front) return;
          var poly = f.names.map(function (n) { return pj.P(d.sc.pts[n]); }), c = false;
          for (var i = 0, j = poly.length - 1; i < poly.length; j = i++) if (((poly[i].y > s.y) !== (poly[j].y > s.y)) && (s.x < (poly[j].x - poly[i].x) * (s.y - poly[i].y) / (poly[j].y - poly[i].y) + poly[i].x)) c = !c;
          if (c) { var w = pj.P(f.c).w; if (w < hw) { hw = w; hit = faceKey(f.names); } }
        }); });
        self.selFace = hit;
      }
      self.redraw(); app.solidPanel && app.solidPanel();
    };
    this.wheel = function (s, dy) { d.cam.zoom = U.clamp((d.cam.zoom || 1) * Math.exp(-dy * 0.0015), 0.2, 8); self.redraw(); app.commitLater(); };
    this.escape = function () { self.stopSpin(); self.selV = null; self.selFace = null; self.redraw(); };
    this.redraw();
  }

  root.MN.Solid = { create: create, build: build, render: render, Controller: Controller, PRESETS: PRESETS, PNAME: PNAME, runCmd: runCmd, faceKey: faceKey };
})(this);
