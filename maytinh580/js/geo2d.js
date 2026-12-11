/* =====================================================================
 *  geo2d.js — Vẽ hình phẳng động, hệ trục toạ độ & đồ thị hàm số
 * ===================================================================== */
(function (root) {
  'use strict';
  var G = root.GeoCommon, Core = root.CalcCore;
  var cv = document.getElementById('c2d');
  var hintEl = document.getElementById('hint2d'), coordEl = document.getElementById('coord2d');
  var listEl = document.getElementById('list2d'), styleEl = document.getElementById('style2d');
  var cmdEl = document.getElementById('cmd2d'), cmdErr = document.getElementById('cmd2dErr');
  var toolsEl = document.getElementById('tools2d');
  var LS = 'geo2d_v1';

  var W = 0, H = 0, ctx = null;
  var view = { cx: 0, cy: 0, scale: 50 };
  var opt = { grid: true, axes: true, snap: true, labels: true };
  var objs = [], byId = {}, nid = 1;
  var tool = 'move', pending = [], sel = null, hoverId = null;
  var undoStack = [], redoStack = [], lastSnap = null;
  var interacting = false;

  // ------------------------------------------------------------------
  // Toán hình học cơ bản
  // ------------------------------------------------------------------
  function P(x, y) { return { x: x, y: y }; }
  function sub(a, b) { return P(a.x - b.x, a.y - b.y); }
  function add(a, b) { return P(a.x + b.x, a.y + b.y); }
  function mul(a, k) { return P(a.x * k, a.y * k); }
  function dot(a, b) { return a.x * b.x + a.y * b.y; }
  function crs(a, b) { return a.x * b.y - a.y * b.x; }
  function len(a) { return Math.hypot(a.x, a.y); }
  function dist(a, b) { return Math.hypot(a.x - b.x, a.y - b.y); }
  function norm(a) { var l = len(a); return l ? P(a.x / l, a.y / l) : P(0, 0); }
  function rot(a, t) { var c = Math.cos(t), s = Math.sin(t); return P(a.x * c - a.y * s, a.x * s + a.y * c); }

  var POINTS = { point: 1, midpoint: 1, intersect: 1, pointOn: 1, regVertex: 1, centroid: 1 };
  var LINES = { segment: 1, line: 1, ray: 1, vector: 1, perp: 1, parallel: 1, perpBis: 1, angleBis: 1, tangent: 1, lineEq: 1 };
  var CIRCLES = { circle: 1, circleR: 1, circle3: 1 };
  function isPoint(o) { return o && POINTS[o.type]; }
  function isLine(o) { return o && LINES[o.type]; }
  function isCircle(o) { return o && CIRCLES[o.type]; }

  function tRange(v) { return v.kind === 'segment' || v.kind === 'vector' ? [0, 1] : v.kind === 'ray' ? [0, Infinity] : [-Infinity, Infinity]; }
  function inR(t, r) { return t >= r[0] - 1e-9 && t <= r[1] + 1e-9; }

  function interLL(a, b) {
    var den = crs(a.d, b.d);
    if (Math.abs(den) < 1e-12) return [];
    var w = sub(b.p, a.p);
    var t = crs(w, b.d) / den, s = crs(w, a.d) / den;
    if (!inR(t, tRange(a)) || !inR(s, tRange(b))) return [];
    return [add(a.p, mul(a.d, t))];
  }
  function interLC(a, c) {
    var f = sub(a.p, c.c), A = dot(a.d, a.d), B = 2 * dot(f, a.d), C = dot(f, f) - c.r * c.r;
    var D = B * B - 4 * A * C;
    if (D < -1e-12 || A === 0) return [];
    D = Math.max(0, D);
    var ts = D === 0 ? [-B / (2 * A)] : [(-B - Math.sqrt(D)) / (2 * A), (-B + Math.sqrt(D)) / (2 * A)];
    var r = tRange(a);
    return ts.filter(function (t) { return inR(t, r); }).map(function (t) { return add(a.p, mul(a.d, t)); });
  }
  function interCC(a, b) {
    var d = dist(a.c, b.c);
    if (d < 1e-12 || d > a.r + b.r + 1e-12 || d < Math.abs(a.r - b.r) - 1e-12) return [];
    var x = (d * d + a.r * a.r - b.r * b.r) / (2 * d);
    var h = Math.sqrt(Math.max(0, a.r * a.r - x * x));
    var u = norm(sub(b.c, a.c)), m = add(a.c, mul(u, x)), n = P(-u.y, u.x);
    if (h < 1e-12) return [m];
    return [add(m, mul(n, h)), sub(m, mul(n, h))];
  }
  function rootsOf(g, lo, hi) {
    var out = [], N = 4000, step = (hi - lo) / N, x0 = lo, g0 = g(x0);
    for (var i = 1; i <= N; i++) {
      var x1 = lo + i * step, g1 = g(x1);
      if (isFinite(g0) && isFinite(g1)) {
        if (g0 === 0) out.push(x0);
        else if (g0 * g1 < 0) {
          var a = x0, b = x1, ga = g0;
          for (var k = 0; k < 60; k++) { var m = (a + b) / 2, gm = g(m); if (!isFinite(gm)) break; if (ga * gm <= 0) b = m; else { a = m; ga = gm; } }
          var r = (a + b) / 2;
          if (Math.abs(g(r)) < 1e-6 * Math.max(1, Math.abs(g0) + Math.abs(g1))) out.push(r);
        }
      }
      x0 = x1; g0 = g1;
    }
    return out;
  }
  function interAll(o1, o2) {
    var a = o1.val, b = o2.val;
    if (!a || !b) return [];
    if (isLine(o1) && isLine(o2)) return interLL(a, b);
    if (isLine(o1) && isCircle(o2)) return interLC(a, b);
    if (isCircle(o1) && isLine(o2)) return interLC(b, a);
    if (isCircle(o1) && isCircle(o2)) return interCC(a, b);
    var lo = view.cx - 40, hi = view.cx + 40;
    if (o1.type === 'func' && o2.type === 'func') return rootsOf(function (x) { return a.f(x) - b.f(x); }, lo, hi).map(function (x) { return P(x, a.f(x)); });
    var fo = o1.type === 'func' ? o1 : o2.type === 'func' ? o2 : null, lo2 = fo === o1 ? o2 : o1;
    if (fo && isLine(lo2)) {
      var L = lo2.val, f = fo.val.f;
      if (Math.abs(L.d.x) < 1e-12) { var y = f(L.p.x); return isFinite(y) ? [P(L.p.x, y)] : []; }
      var r = tRange(L);
      return rootsOf(function (x) { return f(x) - (L.p.y + (x - L.p.x) * L.d.y / L.d.x); }, lo, hi)
        .map(function (x) { return P(x, f(x)); })
        .filter(function (q) { return inR((q.x - L.p.x) / L.d.x, r); });
    }
    if (fo && isCircle(lo2)) {
      var Cc = lo2.val, f2 = fo.val.f, out = [];
      [1, -1].forEach(function (sg) {
        rootsOf(function (x) { var dx = x - Cc.c.x; var s = Cc.r * Cc.r - dx * dx; if (s < 0) return NaN; return f2(x) - (Cc.c.y + sg * Math.sqrt(s)); }, Cc.c.x - Cc.r, Cc.c.x + Cc.r)
          .forEach(function (x) { out.push(P(x, f2(x))); });
      });
      return out;
    }
    return [];
  }

  // ------------------------------------------------------------------
  // Đối tượng
  // ------------------------------------------------------------------
  function D(id) { var o = byId[id]; return o ? o.val : null; }
  var COMPUTE = {
    point: function (o) { return P(o.params.x, o.params.y); },
    midpoint: function (o) { var a = D(o.deps[0]), b = D(o.deps[1]); return P((a.x + b.x) / 2, (a.y + b.y) / 2); },
    centroid: function (o) { var s = P(0, 0); o.deps.forEach(function (d) { s = add(s, D(d)); }); return mul(s, 1 / o.deps.length); },
    intersect: function (o) {
      var l = interAll(byId[o.deps[0]], byId[o.deps[1]]);
      l.sort(function (p, q) { return p.x - q.x || p.y - q.y; });
      return l[o.params.k] || null;
    },
    pointOn: function (o) {
      var b = byId[o.deps[0]], v = b.val, t = o.params.t;
      if (isLine(b)) { var r = tRange(v); t = Math.max(r[0], Math.min(r[1], t)); return add(v.p, mul(v.d, t)); }
      if (isCircle(b)) return add(v.c, P(v.r * Math.cos(t), v.r * Math.sin(t)));
      if (b.type === 'func') { var y = v.f(t); return isFinite(y) ? P(t, y) : null; }
      return null;
    },
    regVertex: function (o) {
      var A = D(o.deps[0]), B = D(o.deps[1]), n = o.params.n, prev = A, cur = B;
      for (var i = 2; i <= o.params.k; i++) { var nx = add(cur, rot(sub(cur, prev), 2 * Math.PI / n)); prev = cur; cur = nx; }
      return cur;
    },
    segment: function (o) { return lv(o, 'segment'); }, line: function (o) { return lv(o, 'line'); },
    ray: function (o) { return lv(o, 'ray'); }, vector: function (o) { return lv(o, 'vector'); },
    perp: function (o) { var L = D(o.deps[0]), p = D(o.deps[1]); return { p: p, d: P(-L.d.y, L.d.x), kind: 'line' }; },
    parallel: function (o) { var L = D(o.deps[0]), p = D(o.deps[1]); return { p: p, d: L.d, kind: 'line' }; },
    perpBis: function (o) { var a = D(o.deps[0]), b = D(o.deps[1]); var d = sub(b, a); if (!len(d)) return null; return { p: mul(add(a, b), 0.5), d: P(-d.y, d.x), kind: 'line' }; },
    angleBis: function (o) {
      var a = D(o.deps[0]), b = D(o.deps[1]), c = D(o.deps[2]);
      var u = add(norm(sub(a, b)), norm(sub(c, b)));
      if (len(u) < 1e-12) { var w = sub(a, b); u = P(-w.y, w.x); }
      return { p: b, d: u, kind: 'line' };
    },
    tangent: function (o) {
      var p = D(o.deps[0]), C = D(o.deps[1]), d = dist(p, C.c);
      if (d < C.r - 1e-9) return null;
      var th = Math.atan2(p.y - C.c.y, p.x - C.c.x);
      if (d < C.r + 1e-9) { var r = sub(p, C.c); return o.params.k ? null : { p: p, d: P(-r.y, r.x), kind: 'line' }; }
      var al = Math.acos(C.r / d), t = th + (o.params.k ? -al : al);
      var T = add(C.c, P(C.r * Math.cos(t), C.r * Math.sin(t)));
      return { p: p, d: sub(T, p), kind: 'line', T: T };
    },
    lineEq: function (o) {
      var a = o.params.a, b = o.params.b, c = o.params.c;
      var p = Math.abs(b) > Math.abs(a) ? P(0, c / b) : P(c / a, 0);
      return { p: p, d: P(b, -a), kind: 'line' };
    },
    circle: function (o) { var c = D(o.deps[0]); return { c: c, r: dist(c, D(o.deps[1])) }; },
    circleR: function (o) { return { c: D(o.deps[0]), r: Math.abs(o.params.r) }; },
    circle3: function (o) {
      var a = D(o.deps[0]), b = D(o.deps[1]), c = D(o.deps[2]);
      var d = 2 * (a.x * (b.y - c.y) + b.x * (c.y - a.y) + c.x * (a.y - b.y));
      if (Math.abs(d) < 1e-12) return null;
      var a2 = dot(a, a), b2 = dot(b, b), c2 = dot(c, c);
      var ux = (a2 * (b.y - c.y) + b2 * (c.y - a.y) + c2 * (a.y - b.y)) / d;
      var uy = (a2 * (c.x - b.x) + b2 * (a.x - c.x) + c2 * (b.x - a.x)) / d;
      var cc = P(ux, uy);
      return { c: cc, r: dist(cc, a) };
    },
    polygon: function (o) { return { pts: o.deps.map(D) }; },
    angle: function (o) {
      var a = D(o.deps[0]), b = D(o.deps[1]), c = D(o.deps[2]);
      var u = sub(a, b), v = sub(c, b);
      if (!len(u) || !len(v)) return null;
      var ang = Math.acos(Math.max(-1, Math.min(1, dot(u, v) / (len(u) * len(v)))));
      return { A: a, B: b, C: c, rad: ang, ccw: crs(u, v) > 0 };
    },
    func: function (o) { if (!o._f) o._f = G.compile(o.params.expr); return { f: o._f }; },
    implicit: function (o) { if (!o._F) { var l = G.compile(o.params.lhs), r = G.compile(o.params.rhs); o._F = function (x, y) { return l(x, y) - r(x, y); }; } return { F: o._F }; },
    text: function (o) { return P(o.params.x, o.params.y); },
    stroke: function (o) { return { pts: o.params.pts }; }
  };
  function lv(o, kind) { var a = D(o.deps[0]), b = D(o.deps[1]); return { p: a, d: sub(b, a), kind: kind }; }

  function recompute() {
    objs.forEach(function (o) {
      var ok = o.deps.every(function (d) { return byId[d] && byId[d].val; });
      if (!ok) { o.val = null; return; }
      try { o.val = COMPUTE[o.type](o); } catch (e) { o.val = null; }
    });
  }

  var LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  function nameTaken(n) { return objs.some(function (o) { return o.name === n; }); }
  function autoName(type) {
    var i, n;
    if (POINTS[type]) {
      for (i = 0; i < 26 * 10; i++) { n = LETTERS[i % 26] + (i >= 26 ? Math.floor(i / 26) : ''); if (!nameTaken(n)) return n; }
    }
    var base = type === 'func' ? 'fghpqrst' : isCircleT(type) ? 'c' : LINES[type] && type !== 'segment' && type !== 'vector' ? 'd' : type === 'vector' ? 'u' : type === 'angle' ? 'αβγδεφθλμω' : type === 'polygon' ? 'P' : type === 'implicit' ? 'k' : 'o';
    if (base.length > 1) { for (i = 0; i < base.length; i++) if (!nameTaken(base[i])) return base[i]; base = base[0]; }
    for (i = 1; i < 999; i++) { n = base + i; if (!nameTaken(n)) return n; }
    return base;
  }
  function isCircleT(t) { return !!CIRCLES[t]; }

  function create(type, deps, params, style, name) {
    var o = { id: nid++, type: type, deps: deps || [], params: params || {}, style: style || {}, name: name || autoName(type) };
    if (!o.style.color) o.style.color = POINTS[type] ? (type === 'point' || type === 'pointOn' ? '#1d4ed8' : '#111827') : type === 'func' || type === 'implicit' ? '#dc2626' : '#0f172a';
    if (o.style.w === undefined) o.style.w = 2;
    if (o.style.show === undefined) o.style.show = true;
    if (o.style.label === undefined) o.style.label = POINTS[type] ? true : false;
    objs.push(o); byId[o.id] = o;
    recompute();
    return o;
  }
  function removeObj(id) {
    var kill = {}; kill[id] = 1;
    var changed = true;
    while (changed) {
      changed = false;
      objs.forEach(function (o) { if (!kill[o.id] && o.deps.some(function (d) { return kill[d]; })) { kill[o.id] = 1; changed = true; } });
    }
    objs = objs.filter(function (o) { return !kill[o.id]; });
    byId = {}; objs.forEach(function (o) { byId[o.id] = o; });
    if (sel && kill[sel]) sel = null;
    pending = pending.filter(function (p) { return !kill[p]; });
    recompute();
  }
  function findByName(n) { n = String(n).trim(); for (var i = 0; i < objs.length; i++) if (objs[i].name === n) return objs[i]; return null; }

  // ------------------------------------------------------------------
  // Lưu / hoàn tác
  // ------------------------------------------------------------------
  function serialize() {
    return JSON.stringify({ v: view, o: objs.map(function (o) { return { id: o.id, type: o.type, deps: o.deps, params: o.params, style: o.style, name: o.name }; }), n: nid });
  }
  function load(s) {
    var d = JSON.parse(s);
    objs = d.o.map(function (o) { return { id: o.id, type: o.type, deps: o.deps, params: o.params, style: o.style, name: o.name }; });
    byId = {}; objs.forEach(function (o) { byId[o.id] = o; });
    nid = d.n; if (d.v) { view.cx = d.v.cx; view.cy = d.v.cy; view.scale = d.v.scale; }
    sel = null; pending = [];
    recompute();
  }
  function commit() {
    var s = serialize();
    if (s === lastSnap) return;
    if (lastSnap !== null) undoStack.push(lastSnap);
    if (undoStack.length > 100) undoStack.shift();
    redoStack = [];
    lastSnap = s;
    G.store.set(LS, s);
    renderList(); draw();
  }
  function undo() { if (!undoStack.length) return; redoStack.push(lastSnap); lastSnap = undoStack.pop(); load(lastSnap); G.store.set(LS, lastSnap); renderList(); showStyle(); draw(); }
  function redo() { if (!redoStack.length) return; undoStack.push(lastSnap); lastSnap = redoStack.pop(); load(lastSnap); G.store.set(LS, lastSnap); renderList(); showStyle(); draw(); }

  // ------------------------------------------------------------------
  // Biến đổi màn hình
  // ------------------------------------------------------------------
  function sx(x) { return W / 2 + (x - view.cx) * view.scale; }
  function sy(y) { return H / 2 - (y - view.cy) * view.scale; }
  function wx(px) { return view.cx + (px - W / 2) / view.scale; }
  function wy(py) { return view.cy - (py - H / 2) / view.scale; }
  function S(p) { return P(sx(p.x), sy(p.y)); }

  function niceStep() {
    var raw = 60 / view.scale, e = Math.pow(10, Math.floor(Math.log10(raw))), f = raw / e;
    return (f < 1.5 ? 1 : f < 3.5 ? 2 : f < 7.5 ? 5 : 10) * e;
  }

  // ------------------------------------------------------------------
  // Vẽ
  // ------------------------------------------------------------------
  var drawQueued = false;
  function draw() { if (drawQueued) return; drawQueued = true; requestAnimationFrame(function () { drawQueued = false; paint(); }); }

  function paint() {
    if (!cv.offsetParent) return;
    var f = G.fitCanvas(cv); ctx = f.ctx; W = f.w; H = f.h;
    ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, W, H);
    drawGrid();
    var order = ['polygon', 'stroke', 'implicit', 'func', 'circle', 'line', 'angle', 'text', 'point'];
    function cat(o) { return POINTS[o.type] ? 'point' : isLine(o) ? 'line' : isCircle(o) ? 'circle' : o.type; }
    order.forEach(function (c) {
      objs.forEach(function (o) { if (o.val && o.style.show && cat(o) === c) drawObj(o); });
    });
    // điểm đang chờ
    pending.forEach(function (id) { var o = byId[id]; if (o && o.val && POINTS[o.type]) ring(S(o.val), 9, '#f59e0b'); });
    if (polyDraft.length) {
      ctx.save(); ctx.strokeStyle = '#f59e0b'; ctx.setLineDash([5, 4]); ctx.lineWidth = 1.5; ctx.beginPath();
      polyDraft.forEach(function (id, i) { var p = S(byId[id].val); if (i) ctx.lineTo(p.x, p.y); else ctx.moveTo(p.x, p.y); });
      if (mouse) ctx.lineTo(mouse.x, mouse.y);
      ctx.stroke(); ctx.restore();
    }
    if (penPts) { ctx.save(); ctx.strokeStyle = '#111827'; ctx.lineWidth = 2; ctx.lineJoin = ctx.lineCap = 'round'; ctx.beginPath(); penPts.forEach(function (p, i) { var q = S(p); if (i) ctx.lineTo(q.x, q.y); else ctx.moveTo(q.x, q.y); }); ctx.stroke(); ctx.restore(); }
  }
  function ring(p, r, col) { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, 7); ctx.stroke(); ctx.restore(); }

  function drawGrid() {
    var step = niceStep(), x0 = wx(0), x1 = wx(W), y0 = wy(H), y1 = wy(0);
    ctx.save();
    if (opt.grid) {
      var minor = step / 5;
      if (minor * view.scale > 7) {
        ctx.strokeStyle = '#f1f5f9'; ctx.lineWidth = 1; ctx.beginPath();
        for (var gx = Math.ceil(x0 / minor) * minor; gx <= x1; gx += minor) { var X = Math.round(sx(gx)) + 0.5; ctx.moveTo(X, 0); ctx.lineTo(X, H); }
        for (var gy = Math.ceil(y0 / minor) * minor; gy <= y1; gy += minor) { var Y = Math.round(sy(gy)) + 0.5; ctx.moveTo(0, Y); ctx.lineTo(W, Y); }
        ctx.stroke();
      }
      ctx.strokeStyle = '#dbe3ee'; ctx.beginPath();
      for (var gx2 = Math.ceil(x0 / step) * step; gx2 <= x1; gx2 += step) { var X2 = Math.round(sx(gx2)) + 0.5; ctx.moveTo(X2, 0); ctx.lineTo(X2, H); }
      for (var gy2 = Math.ceil(y0 / step) * step; gy2 <= y1; gy2 += step) { var Y2 = Math.round(sy(gy2)) + 0.5; ctx.moveTo(0, Y2); ctx.lineTo(W, Y2); }
      ctx.stroke();
    }
    if (opt.axes) {
      var ax = sx(0), ay = sy(0);
      ctx.strokeStyle = '#334155'; ctx.lineWidth = 1.4; ctx.fillStyle = '#334155';
      ctx.beginPath(); ctx.moveTo(0, ay); ctx.lineTo(W - 2, ay); ctx.moveTo(ax, H); ctx.lineTo(ax, 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(W - 2, ay); ctx.lineTo(W - 11, ay - 4.5); ctx.lineTo(W - 11, ay + 4.5); ctx.fill();
      ctx.beginPath(); ctx.moveTo(ax, 2); ctx.lineTo(ax - 4.5, 11); ctx.lineTo(ax + 4.5, 11); ctx.fill();
      ctx.font = 'italic 600 14px "Cambria Math", "Times New Roman", serif';
      ctx.fillText('x', W - 14, ay - 9); ctx.fillText('y', ax + 8, 14);
      ctx.font = '11px "Segoe UI", Arial, sans-serif'; ctx.fillStyle = '#64748b';
      var ly = Math.max(12, Math.min(H - 4, ay + 14)), lx = Math.max(4, Math.min(W - 30, ax - 6));
      ctx.textAlign = 'center';
      for (var tx = Math.ceil(x0 / step) * step; tx <= x1; tx += step) {
        if (Math.abs(tx) < step / 2) continue;
        var px = sx(tx); ctx.fillText(G.num(tx, 4), px, ly);
        ctx.beginPath(); ctx.moveTo(px, ay - 3); ctx.lineTo(px, ay + 3); ctx.strokeStyle = '#334155'; ctx.stroke();
      }
      ctx.textAlign = 'right';
      for (var ty = Math.ceil(y0 / step) * step; ty <= y1; ty += step) {
        if (Math.abs(ty) < step / 2) continue;
        var py = sy(ty); ctx.fillText(G.num(ty, 4), lx, py + 4);
        ctx.beginPath(); ctx.moveTo(ax - 3, py); ctx.lineTo(ax + 3, py); ctx.stroke();
      }
      ctx.fillText('O', ax - 5, ay + 14);
    }
    ctx.restore();
  }

  function setStroke(o) {
    var hl = o.id === sel || o.id === hoverId || pending.indexOf(o.id) >= 0;
    ctx.strokeStyle = o.style.color; ctx.fillStyle = o.style.color;
    ctx.lineWidth = (o.style.w || 2) + (hl ? 1.5 : 0);
    ctx.setLineDash(o.style.dash ? [7, 5] : []);
    if (hl) { ctx.shadowColor = 'rgba(37,99,235,.55)'; ctx.shadowBlur = 6; }
  }
  function label(text, x, y, col, bg) {
    ctx.save();
    ctx.font = 'italic 600 15px "Cambria Math", "Times New Roman", serif';
    if (bg) {
      var w = ctx.measureText(text).width;
      ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.fillRect(x - 3, y - 13, w + 6, 18);
    }
    ctx.fillStyle = col || '#0f172a'; ctx.fillText(text, x, y);
    ctx.restore();
  }
  function lineScreenRange(v) {
    var c = P(view.cx, view.cy), dd = dot(v.d, v.d);
    if (!dd) return [0, 0];
    var t0 = dot(sub(c, v.p), v.d) / dd, L = (Math.hypot(W, H) / view.scale) / Math.sqrt(dd);
    var r = tRange(v), a = Math.max(r[0], t0 - L), b = Math.min(r[1], t0 + L);
    return [a, b];
  }
  function arrow(from, to, size) {
    var ang = Math.atan2(to.y - from.y, to.x - from.x);
    ctx.beginPath(); ctx.moveTo(to.x, to.y);
    ctx.lineTo(to.x - size * Math.cos(ang - 0.4), to.y - size * Math.sin(ang - 0.4));
    ctx.lineTo(to.x - size * Math.cos(ang + 0.4), to.y - size * Math.sin(ang + 0.4));
    ctx.closePath(); ctx.setLineDash([]); ctx.fill();
  }

  function drawObj(o) {
    var v = o.val;
    ctx.save(); setStroke(o);
    if (POINTS[o.type]) {
      ctx.shadowBlur = 0;
      var p = S(v), r = o.type === 'point' || o.type === 'pointOn' ? 4.6 : 3.8;
      if (o.id === sel || o.id === hoverId) ring(p, 8, 'rgba(37,99,235,.6)');
      ctx.setLineDash([]); ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, 7);
      ctx.fillStyle = o.style.color; ctx.fill(); ctx.lineWidth = 1.2; ctx.strokeStyle = '#fff'; ctx.stroke();
      if (opt.labels && o.style.label) label(o.name, p.x + 7, p.y - 8, o.style.color);
    } else if (isLine(o)) {
      if (!len(v.d)) { ctx.restore(); return; }
      var rg = lineScreenRange(v);
      if (rg[0] < rg[1]) {
        var a = S(add(v.p, mul(v.d, rg[0]))), b = S(add(v.p, mul(v.d, rg[1])));
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        if (v.kind === 'vector') arrow(a, b, 12);
        ctx.shadowBlur = 0;
        if (o.style.showLen && (v.kind === 'segment' || v.kind === 'vector')) {
          var m = P((a.x + b.x) / 2, (a.y + b.y) / 2), nn = norm(P(-(b.y - a.y), b.x - a.x));
          label(G.num(len(v.d), 2), m.x + nn.x * 12 - 10, m.y + nn.y * 12 + 4, '#0f172a', true);
        }
        if (o.style.label && opt.labels) {
          var q = S(add(v.p, mul(v.d, v.kind === 'segment' || v.kind === 'vector' ? 0.5 : Math.max(rg[0], Math.min(rg[1], 0.5)))));
          label(o.type === 'vector' ? o.name + '⃗' : o.name, q.x + 6, q.y - 8, o.style.color);
        }
      }
    } else if (isCircle(o)) {
      var c = S(v.c);
      ctx.beginPath(); ctx.arc(c.x, c.y, v.r * view.scale, 0, Math.PI * 2); ctx.stroke();
      if (o.style.fill) { ctx.globalAlpha = 0.1; ctx.fill(); }
      if (o.style.label && opt.labels) { ctx.globalAlpha = 1; label(o.name, c.x + v.r * view.scale * 0.72 + 4, c.y - v.r * view.scale * 0.72 - 4, o.style.color); }
    } else if (o.type === 'polygon') {
      ctx.beginPath();
      v.pts.forEach(function (p, i) { var q = S(p); if (i) ctx.lineTo(q.x, q.y); else ctx.moveTo(q.x, q.y); });
      ctx.closePath();
      ctx.globalAlpha = 0.14; ctx.fill(); ctx.globalAlpha = 1; ctx.stroke();
      if (o.style.showArea) {
        var cen = P(0, 0); v.pts.forEach(function (p) { cen = add(cen, p); }); cen = S(mul(cen, 1 / v.pts.length));
        ctx.shadowBlur = 0; label('S = ' + G.num(polyArea(v.pts), 2), cen.x - 24, cen.y + 5, '#0f172a', true);
      }
    } else if (o.type === 'angle') {
      var B = S(v.B), A = S(v.A), C = S(v.C);
      var a1 = Math.atan2(A.y - B.y, A.x - B.x), a2 = Math.atan2(C.y - B.y, C.x - B.x);
      var d = a2 - a1; while (d <= -Math.PI) d += 2 * Math.PI; while (d > Math.PI) d -= 2 * Math.PI;
      var R = 22; ctx.lineWidth = 1.6;
      if (Math.abs(Math.abs(v.rad) - Math.PI / 2) < 1e-6) {
        var u1 = norm(sub(A, B)), u2 = norm(sub(C, B)), k = 13;
        ctx.beginPath(); ctx.moveTo(B.x + u1.x * k, B.y + u1.y * k); ctx.lineTo(B.x + (u1.x + u2.x) * k, B.y + (u1.y + u2.y) * k); ctx.lineTo(B.x + u2.x * k, B.y + u2.y * k); ctx.stroke();
      } else {
        ctx.beginPath(); ctx.moveTo(B.x, B.y); ctx.arc(B.x, B.y, R, a1, a1 + d, d < 0); ctx.closePath();
        ctx.globalAlpha = 0.18; ctx.fill(); ctx.globalAlpha = 1;
        ctx.beginPath(); ctx.arc(B.x, B.y, R, a1, a1 + d, d < 0); ctx.stroke();
      }
      var mid = a1 + d / 2;
      ctx.shadowBlur = 0;
      label(G.num(v.rad * 180 / Math.PI, 1) + '°', B.x + Math.cos(mid) * (R + 16) - 14, B.y + Math.sin(mid) * (R + 16) + 5, o.style.color, true);
    } else if (o.type === 'func') {
      drawFunc(v.f);
      if (o.style.label !== false && opt.labels) {
        var lxp = W - 90, ly = sy(v.f(wx(lxp)));
        if (isFinite(ly) && ly > 10 && ly < H - 10) label(o.name, lxp, ly - 10, o.style.color);
      }
    } else if (o.type === 'implicit') {
      drawImplicit(o);
    } else if (o.type === 'text') {
      var tp = S(v);
      ctx.shadowBlur = 0;
      ctx.font = (o.style.size || 16) + 'px "Segoe UI", Arial, sans-serif';
      ctx.fillStyle = o.style.color;
      String(o.params.text).split('\n').forEach(function (ln, i) { ctx.fillText(ln, tp.x, tp.y + i * ((o.style.size || 16) + 4)); });
    } else if (o.type === 'stroke') {
      ctx.lineJoin = ctx.lineCap = 'round';
      ctx.beginPath(); v.pts.forEach(function (p, i) { var q = S(p); if (i) ctx.lineTo(q.x, q.y); else ctx.moveTo(q.x, q.y); }); ctx.stroke();
    }
    ctx.restore();
  }
  function polyArea(pts) { var s = 0; for (var i = 0; i < pts.length; i++) { var a = pts[i], b = pts[(i + 1) % pts.length]; s += a.x * b.y - b.x * a.y; } return Math.abs(s) / 2; }
  function polyPerim(pts) { var s = 0; for (var i = 0; i < pts.length; i++) s += dist(pts[i], pts[(i + 1) % pts.length]); return s; }

  function drawFunc(f) {
    ctx.beginPath();
    var started = false, prevY = null, step = interacting ? 2 : 1;
    for (var px = 0; px <= W; px += step) {
      var y = f(wx(px)), Y = sy(y);
      if (!isFinite(y) || Math.abs(Y) > 1e5) { started = false; prevY = null; continue; }
      if (started && prevY !== null && Math.abs(Y - prevY) > H * 1.5) started = false;
      if (started) ctx.lineTo(px, Y); else { ctx.moveTo(px, Y); started = true; }
      prevY = Y;
    }
    ctx.stroke();
  }
  var implicitCache = {};
  function drawImplicit(o) {
    var F = o.val.F, cell = interacting ? 10 : 5;
    var key = o.id + '|' + view.cx + '|' + view.cy + '|' + view.scale + '|' + W + '|' + H + '|' + cell + '|' + o.params.lhs + '=' + o.params.rhs;
    var segs = implicitCache[o.id] && implicitCache[o.id].key === key ? implicitCache[o.id].segs : null;
    if (!segs) {
      segs = [];
      var nx = Math.ceil(W / cell) + 1, ny = Math.ceil(H / cell) + 1, vals = new Float64Array(nx * ny);
      for (var j = 0; j < ny; j++) for (var i = 0; i < nx; i++) vals[j * nx + i] = F(wx(i * cell), wy(j * cell));
      for (var j2 = 0; j2 < ny - 1; j2++) for (var i2 = 0; i2 < nx - 1; i2++) {
        var a = vals[j2 * nx + i2], b = vals[j2 * nx + i2 + 1], c = vals[(j2 + 1) * nx + i2 + 1], d = vals[(j2 + 1) * nx + i2];
        if (!isFinite(a) || !isFinite(b) || !isFinite(c) || !isFinite(d)) continue;
        var x = i2 * cell, y = j2 * cell, pts = [];
        if ((a > 0) !== (b > 0)) pts.push([x + cell * a / (a - b), y]);
        if ((b > 0) !== (c > 0)) pts.push([x + cell, y + cell * b / (b - c)]);
        if ((d > 0) !== (c > 0)) pts.push([x + cell * d / (d - c), y + cell]);
        if ((a > 0) !== (d > 0)) pts.push([x, y + cell * a / (a - d)]);
        if (pts.length >= 2) {
          // bỏ qua chỗ tiệm cận (giá trị nhảy lớn)
          var m = Math.max(Math.abs(a), Math.abs(b), Math.abs(c), Math.abs(d));
          if (m > 1e6) continue;
          segs.push(pts[0][0], pts[0][1], pts[1][0], pts[1][1]);
          if (pts.length === 4) segs.push(pts[2][0], pts[2][1], pts[3][0], pts[3][1]);
        }
      }
      implicitCache[o.id] = { key: key, segs: segs };
    }
    ctx.beginPath();
    for (var k = 0; k < segs.length; k += 4) { ctx.moveTo(segs[k], segs[k + 1]); ctx.lineTo(segs[k + 2], segs[k + 3]); }
    ctx.stroke();
  }

  // ------------------------------------------------------------------
  // Chạm / chọn
  // ------------------------------------------------------------------
  function segDist(p, a, b) {
    var ab = sub(b, a), t = dot(sub(p, a), ab) / (dot(ab, ab) || 1);
    t = Math.max(0, Math.min(1, t));
    return dist(p, add(a, mul(ab, t)));
  }
  function hitObj(o, s) {
    var v = o.val; if (!v || !o.style.show) return Infinity;
    if (POINTS[o.type]) return dist(s, S(v));
    if (isLine(o)) { var rg = lineScreenRange(v); if (!(rg[0] < rg[1])) return Infinity; return segDist(s, S(add(v.p, mul(v.d, rg[0]))), S(add(v.p, mul(v.d, rg[1])))); }
    if (isCircle(o)) return Math.abs(dist(s, S(v.c)) - v.r * view.scale);
    if (o.type === 'func') { var y = v.f(wx(s.x)); return isFinite(y) ? Math.abs(sy(y) - s.y) : Infinity; }
    if (o.type === 'implicit') { var F = v.F, e = 3 / view.scale, x = wx(s.x), yy = wy(s.y); var f0 = F(x, yy), fx = (F(x + e, yy) - f0) / e, fy = (F(x, yy + e) - f0) / e; var g = Math.hypot(fx, fy); return g ? Math.abs(f0) / g * view.scale : Infinity; }
    if (o.type === 'polygon') { var best = Infinity; for (var i = 0; i < v.pts.length; i++) best = Math.min(best, segDist(s, S(v.pts[i]), S(v.pts[(i + 1) % v.pts.length]))); if (best > 6 && insidePoly(s, v.pts.map(S))) best = 7; return best; }
    if (o.type === 'text') { var tp = S(v); return (s.x >= tp.x - 4 && s.x <= tp.x + 8 * String(o.params.text).length + 10 && s.y >= tp.y - 18 && s.y <= tp.y + 6) ? 2 : Infinity; }
    if (o.type === 'angle') return dist(s, S(v.B)) < 28 ? 8 : Infinity;
    if (o.type === 'stroke') { var b2 = Infinity; for (var j = 1; j < v.pts.length; j++) b2 = Math.min(b2, segDist(s, S(v.pts[j - 1]), S(v.pts[j]))); return b2; }
    return Infinity;
  }
  function insidePoly(p, pts) {
    var c = false;
    for (var i = 0, j = pts.length - 1; i < pts.length; j = i++) {
      if (((pts[i].y > p.y) !== (pts[j].y > p.y)) && (p.x < (pts[j].x - pts[i].x) * (p.y - pts[i].y) / (pts[j].y - pts[i].y) + pts[i].x)) c = !c;
    }
    return c;
  }
  function pick(s, filter, tol) {
    tol = tol || 9;
    var best = null, bd = tol;
    // điểm ưu tiên
    objs.forEach(function (o) { if (POINTS[o.type] && (!filter || filter(o))) { var d = hitObj(o, s); if (d <= bd + 2) { bd = d - 2; best = o; } } });
    if (best) return best;
    bd = tol;
    for (var i = objs.length - 1; i >= 0; i--) {
      var o = objs[i];
      if (POINTS[o.type] || (filter && !filter(o))) continue;
      var d = hitObj(o, s);
      if (d < bd) { bd = d; best = o; }
    }
    return best;
  }
  function curvesNear(s) {
    return objs.filter(function (o) { return (isLine(o) || isCircle(o) || o.type === 'func') && hitObj(o, s) < 9; });
  }
  function snapWorld(s) {
    var x = wx(s.x), y = wy(s.y);
    if (opt.snap) {
      var st = niceStep() / (view.scale * niceStep() > 120 ? 2 : 1);
      var gx = Math.round(x / st) * st, gy = Math.round(y / st) * st;
      if (Math.abs(sx(gx) - s.x) < 9 && Math.abs(sy(gy) - s.y) < 9) { x = gx; y = gy; }
    }
    return P(+x.toPrecision(12), +y.toPrecision(12));
  }
  function projectParam(o, w) {
    var v = o.val;
    if (isLine(o)) return dot(sub(w, v.p), v.d) / (dot(v.d, v.d) || 1);
    if (isCircle(o)) return Math.atan2(w.y - v.c.y, w.x - v.c.x);
    if (o.type === 'func') return w.x;
    return 0;
  }
  function polyEdgeAt(s) {
    var best = null, bd = 10;
    objs.forEach(function (o) {
      if (o.type !== 'polygon' || !o.val || !o.style.show) return;
      var pts = o.val.pts || [];
      for (var i = 0; i < o.deps.length; i++) {
        var a = S(pts[i]), b = S(pts[(i + 1) % o.deps.length]);
        var d = segDist(s, a, b);
        if (d < bd) { bd = d; best = [o.deps[i], o.deps[(i + 1) % o.deps.length]]; }
      }
    });
    return best;
  }
  function findOrMakeMidpoint(idA, idB) {
    var existing = objs.filter(function (q) {
      return q.type === 'midpoint' && q.style.show && ((q.deps[0] === idA && q.deps[1] === idB) || (q.deps[0] === idB && q.deps[1] === idA));
    })[0];
    return existing || create('midpoint', [idA, idB]);
  }
  // Lấy điểm tại vị trí: điểm có sẵn / giao điểm / trung điểm / điểm trên hình / điểm tự do
  function getPoint(s) {
    var hit = pick(s, function (o) { return !!POINTS[o.type]; });
    if (hit) return hit;
    // Bắt trung điểm đoạn thẳng hoặc cạnh đa giác
    for (var m = 0; m < objs.length; m++) {
      var oM = objs[m];
      if (!oM.val || !oM.style.show) continue;
      if ((oM.type === 'segment' || oM.type === 'vector') && oM.deps.length >= 2) {
        var mp = mul(add(oM.val.p, add(oM.val.p, oM.val.d)), 0.5);
        if (dist(S(mp), s) < 9) return findOrMakeMidpoint(oM.deps[0], oM.deps[1]);
      } else if (oM.type === 'polygon' && oM.val.pts) {
        for (var e = 0; e < oM.deps.length; e++) {
          var ep = mul(add(oM.val.pts[e], oM.val.pts[(e + 1) % oM.deps.length]), 0.5);
          if (dist(S(ep), s) < 9) return findOrMakeMidpoint(oM.deps[e], oM.deps[(e + 1) % oM.deps.length]);
        }
      }
    }
    var near = curvesNear(s);
    if (near.length >= 2) {
      for (var i = 0; i < near.length; i++) for (var j = i + 1; j < near.length; j++) {
        var l = interAll(near[i], near[j]).map(function (p) { return p; });
        l.sort(function (p, q) { return p.x - q.x || p.y - q.y; });
        for (var k = 0; k < l.length; k++) if (dist(S(l[k]), s) < 12) return create('intersect', [near[i].id, near[j].id], { k: k });
      }
    }
    if (near.length) {
      var o = near[0];
      return create('pointOn', [o.id], { t: projectParam(o, P(wx(s.x), wy(s.y))) });
    }
    var w = snapWorld(s);
    return create('point', [], { x: w.x, y: w.y });
  }

  // ------------------------------------------------------------------
  // Công cụ
  // ------------------------------------------------------------------
  var ICON = {
    move: '<path d="M5 3l12 8-5 1 3 6-2 1-3-6-4 4z" fill="currentColor"/>',
    point: '<circle cx="12" cy="12" r="4" fill="currentColor"/><text x="15" y="9" font-size="7" fill="currentColor">A</text>',
    segment: '<path d="M4 18L20 6" stroke="currentColor" stroke-width="2"/><circle cx="4" cy="18" r="2.4" fill="currentColor"/><circle cx="20" cy="6" r="2.4" fill="currentColor"/>',
    line: '<path d="M1 21L23 3" stroke="currentColor" stroke-width="2"/><circle cx="8" cy="15.3" r="2.2" fill="currentColor"/><circle cx="16" cy="8.7" r="2.2" fill="currentColor"/>',
    ray: '<path d="M4 18L23 3" stroke="currentColor" stroke-width="2"/><circle cx="4" cy="18" r="2.4" fill="currentColor"/>',
    vector: '<path d="M4 19L18 7" stroke="currentColor" stroke-width="2"/><path d="M20 5l-7 1 5 5z" fill="currentColor"/>',
    polygon: '<path d="M4 18L7 6l10-2 4 10-8 6z" fill="currentColor" fill-opacity=".2" stroke="currentColor" stroke-width="1.8"/>',
    regpoly: '<path d="M12 3l8 6-3 10H7L4 9z" fill="currentColor" fill-opacity=".2" stroke="currentColor" stroke-width="1.8"/>',
    circle: '<circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="1.8" fill="currentColor"/><circle cx="20" cy="12" r="1.8" fill="currentColor"/>',
    circleR: '<circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 12h8" stroke="currentColor" stroke-width="1.5"/><text x="13" y="10" font-size="6" fill="currentColor">r</text>',
    circle3: '<circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="5" cy="8" r="1.8" fill="currentColor"/><circle cx="19" cy="8" r="1.8" fill="currentColor"/><circle cx="12" cy="20" r="1.8" fill="currentColor"/>',
    midpoint: '<path d="M3 18L21 6" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="12" r="3" fill="currentColor"/>',
    intersect: '<path d="M3 20L21 4M3 6l18 12" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="12" r="3" fill="currentColor"/>',
    perp: '<path d="M3 18h18M12 18V3" stroke="currentColor" stroke-width="2"/><path d="M12 14h4v4" stroke="currentColor" fill="none"/>',
    parallel: '<path d="M2 16L16 4M8 20L22 8" stroke="currentColor" stroke-width="2"/>',
    perpBis: '<path d="M3 15h18" stroke="currentColor" stroke-width="1.6"/><path d="M12 3v18" stroke="currentColor" stroke-width="2"/><circle cx="5" cy="15" r="2" fill="currentColor"/><circle cx="19" cy="15" r="2" fill="currentColor"/>',
    angleBis: '<path d="M3 20L21 20M3 20L18 5" stroke="currentColor" stroke-width="1.6"/><path d="M3 20L22 12" stroke="currentColor" stroke-width="2" stroke-dasharray="3 2"/>',
    tangent: '<circle cx="10" cy="13" r="6" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M2 7L22 7" stroke="currentColor" stroke-width="2"/>',
    angle: '<path d="M3 20h18M3 20L17 6" stroke="currentColor" stroke-width="1.8"/><path d="M10 20a7 7 0 0 0-2-5" stroke="currentColor" fill="none" stroke-width="1.8"/>',
    length: '<path d="M3 16h18M3 12v8M21 12v8" stroke="currentColor" stroke-width="1.8"/><text x="7" y="10" font-size="7" fill="currentColor">2,5</text>',
    area: '<path d="M4 18L7 6l12 3-2 9z" fill="currentColor" fill-opacity=".35" stroke="currentColor" stroke-width="1.5"/><text x="9" y="15" font-size="7" fill="currentColor">S</text>',
    text: '<text x="4" y="18" font-size="16" font-weight="700" fill="currentColor">Aa</text>',
    pen: '<path d="M3 19c4-1 5-7 9-7s4 5 9 2" stroke="currentColor" stroke-width="2" fill="none"/>',
    delete: '<path d="M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13" stroke="currentColor" stroke-width="1.8" fill="none"/>'
  };
  var TOOLS = [
    ['move', 'Chọn / kéo', 'Kéo điểm hoặc hình để di chuyển. Kéo nền để trượt, cuộn chuột hoặc chụm 2 ngón để phóng to.'],
    ['point', 'Điểm', 'Bấm để đặt điểm (bấm lên đường thẳng/đường tròn để đặt điểm trên hình, bấm vào chỗ giao để lấy giao điểm).'],
    ['segment', 'Đoạn thẳng', 'Chọn 2 điểm.'], ['line', 'Đường thẳng', 'Chọn 2 điểm.'], ['ray', 'Tia', 'Chọn gốc rồi một điểm trên tia.'],
    ['vector', 'Vectơ', 'Chọn điểm đầu rồi điểm cuối.'],
    ['polygon', 'Đa giác', 'Bấm lần lượt các đỉnh, bấm lại đỉnh đầu để khép kín.'],
    ['regpoly', 'Đa giác đều', 'Chọn 2 điểm (một cạnh) rồi nhập số cạnh.'],
    ['circle', 'Đường tròn tâm–điểm', 'Chọn tâm rồi một điểm trên đường tròn.'],
    ['circleR', 'Đường tròn tâm–bán kính', 'Chọn tâm rồi nhập bán kính.'],
    ['circle3', 'Đường tròn qua 3 điểm', 'Chọn 3 điểm (đường tròn ngoại tiếp).'],
    ['midpoint', 'Trung điểm', 'Chọn 2 điểm hoặc một đoạn thẳng.'],
    ['intersect', 'Giao điểm', 'Chọn 2 hình (đường thẳng, đường tròn, đồ thị).'],
    ['perp', 'Đường vuông góc', 'Chọn một đường thẳng/đoạn thẳng và một điểm.'],
    ['parallel', 'Đường song song', 'Chọn một đường thẳng/đoạn thẳng và một điểm.'],
    ['perpBis', 'Đường trung trực', 'Chọn 2 điểm hoặc một đoạn thẳng.'],
    ['angleBis', 'Đường phân giác', 'Chọn 3 điểm A, B, C (phân giác góc ABC).'],
    ['tangent', 'Tiếp tuyến', 'Chọn một điểm và một đường tròn.'],
    ['angle', 'Đo góc', 'Chọn 3 điểm A, B, C để đo góc ABC.'],
    ['length', 'Đo độ dài', 'Chọn 2 điểm hoặc một đoạn thẳng.'],
    ['area', 'Diện tích', 'Chọn một đa giác hoặc đường tròn.'],
    ['text', 'Chữ', 'Bấm vào chỗ muốn ghi chữ.'],
    ['pen', 'Bút vẽ tay', 'Kéo để vẽ tự do (vẽ nháp, khoanh vùng).'],
    ['delete', 'Xoá', 'Bấm vào hình muốn xoá.']
  ];
  function buildTools() {
    toolsEl.innerHTML = TOOLS.map(function (t) {
      return '<button type="button" class="tbtn' + (t[0] === tool ? ' on' : '') + '" data-tool="' + t[0] + '" title="' + t[1] + '"><svg viewBox="0 0 24 24">' + ICON[t[0]] + '</svg><span>' + t[1] + '</span></button>';
    }).join('');
  }
  toolsEl.addEventListener('click', function (e) {
    var b = e.target.closest('[data-tool]'); if (!b) return;
    setTool(b.getAttribute('data-tool'));
  });
  function setTool(t) {
    tool = t; pending = []; polyDraft = [];
    toolsEl.querySelectorAll('.tbtn').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-tool') === t); });
    var info = TOOLS.filter(function (x) { return x[0] === t; })[0];
    hintEl.textContent = info ? info[1] + ': ' + info[2] : '';
    cv.style.cursor = t === 'move' ? 'default' : t === 'pen' ? 'crosshair' : 'pointer';
    draw();
  }

  var polyDraft = [], penPts = null, mouse = null;

  function onToolClick(s) {
    var o, i;
    switch (tool) {
      case 'point': getPoint(s); commit(); return;
      case 'segment': case 'line': case 'ray': case 'vector': case 'circle': case 'circle3': case 'angle': case 'angleBis':
      case 'midpoint': case 'perpBis': case 'length': case 'regpoly': case 'circleR': {
        // chọn nhanh một đoạn thẳng, vectơ hoặc cạnh đa giác cho trung điểm / trung trực / độ dài
        if ((tool === 'midpoint' || tool === 'perpBis' || tool === 'length') && !pending.length) {
          var ptHit = pick(s, function (q) { return !!POINTS[q.type]; });
          if (!ptHit) {
            var segHit = pick(s, function (q) { return q.type === 'segment' || q.type === 'vector'; });
            var edgeDeps = segHit ? segHit.deps.slice(0, 2) : polyEdgeAt(s);
            if (edgeDeps) {
              if (tool === 'length') {
                if (segHit) segHit.style.showLen = !segHit.style.showLen;
                else create('segment', edgeDeps, {}, { showLen: true });
              } else if (tool === 'midpoint') {
                sel = findOrMakeMidpoint(edgeDeps[0], edgeDeps[1]).id;
              } else {
                create(tool, edgeDeps, {});
              }
              commit(); return;
            }
          }
        }
        var p = getPoint(s);
        if (pending.indexOf(p.id) < 0 || tool === 'angle') pending.push(p.id);
        var need = { segment: 2, line: 2, ray: 2, vector: 2, circle: 2, circle3: 3, angle: 3, angleBis: 3, midpoint: 2, perpBis: 2, length: 2, regpoly: 2, circleR: 1 }[tool];
        if (pending.length >= need) {
          var dp = pending.slice(); pending = [];
          if (tool === 'length') {
            var ex = objs.filter(function (q) { return q.type === 'segment' && ((q.deps[0] === dp[0] && q.deps[1] === dp[1]) || (q.deps[0] === dp[1] && q.deps[1] === dp[0])); })[0];
            if (ex) ex.style.showLen = true; else create('segment', dp, {}, { showLen: true });
          } else if (tool === 'regpoly') {
            G.prompt('Đa giác đều', [{ label: 'Số cạnh n (3 – 20)', value: '6' }], function (v) {
              var n = Math.round(G.evalNum(v[0]));
              if (!(n >= 3 && n <= 20)) return;
              var ids = dp.slice();
              for (var k = 2; k < n; k++) ids.push(create('regVertex', dp, { n: n, k: k }).id);
              create('polygon', ids, {}, { color: '#2563eb' });
              commit();
            });
          } else if (tool === 'circleR') {
            G.prompt('Đường tròn tâm ' + byId[dp[0]].name, [{ label: 'Bán kính R', value: '2' }], function (v) {
              try { var r = G.evalNum(v[0]); if (r > 0) { create('circleR', dp, { r: r, rexpr: v[0] }); commit(); } } catch (e) { /* */ }
            });
          } else if (tool === 'midpoint') {
            sel = findOrMakeMidpoint(dp[0], dp[1]).id;
          } else {
            var stl = tool === 'angle' ? { color: '#16a34a' } : {};
            if (tool === 'circle' || tool === 'circle3') stl.color = '#7c3aed';
            create(tool, dp, {}, stl);
          }
          commit();
        } else draw();
        return;
      }
      case 'polygon': {
        var pp = getPoint(s);
        if (polyDraft.length >= 3 && pp.id === polyDraft[0]) { create('polygon', polyDraft.slice(), {}, { color: '#2563eb' }); polyDraft = []; commit(); return; }
        if (polyDraft.indexOf(pp.id) < 0) polyDraft.push(pp.id);
        draw(); return;
      }
      case 'intersect': {
        o = pick(s, function (q) { return isLine(q) || isCircle(q) || q.type === 'func'; });
        if (!o) return;
        pending.push(o.id);
        if (pending.length === 2) {
          var a = byId[pending[0]], b = byId[pending[1]]; pending = [];
          var l = interAll(a, b);
          if (!l.length) { flash('Hai hình không cắt nhau (trong vùng đang xem).'); draw(); return; }
          for (i = 0; i < l.length; i++) create('intersect', [a.id, b.id], { k: i }, { color: '#111827' });
          commit();
        } else draw();
        return;
      }
      case 'perp': case 'parallel': {
        o = pick(s);
        if (o && isLine(o) && !pending.some(function (id) { return isLine(byId[id]); })) { pending.push(o.id); }
        else { var q = getPoint(s); pending.push(q.id); }
        var L = pending.filter(function (id) { return isLine(byId[id]); })[0], Pt = pending.filter(function (id) { return POINTS[byId[id].type]; })[0];
        if (L && Pt) { pending = []; create(tool, [L, Pt], {}, { color: '#0891b2' }); commit(); } else draw();
        return;
      }
      case 'tangent': {
        o = pick(s);
        if (o && isCircle(o)) pending.push(o.id); else pending.push(getPoint(s).id);
        var Cc = pending.filter(function (id) { return isCircle(byId[id]); })[0], Pp = pending.filter(function (id) { return POINTS[byId[id].type]; })[0];
        if (Cc && Pp) {
          pending = [];
          var t0 = create('tangent', [Pp, Cc], { k: 0 }, { color: '#0891b2' });
          if (!t0.val) { removeObj(t0.id); flash('Điểm nằm trong đường tròn: không có tiếp tuyến.'); draw(); return; }
          var t1 = create('tangent', [Pp, Cc], { k: 1 }, { color: '#0891b2' });
          if (!t1.val) removeObj(t1.id);
          commit();
        } else draw();
        return;
      }
      case 'area': {
        o = pick(s, function (q) { return q.type === 'polygon' || isCircle(q); });
        if (!o) return;
        if (o.type === 'polygon') o.style.showArea = !o.style.showArea; else o.style.fill = !o.style.fill;
        sel = o.id; showStyle(); commit(); return;
      }
      case 'text': {
        var w = P(wx(s.x), wy(s.y));
        G.prompt('Ghi chữ lên hình', [{ label: 'Nội dung', value: '' }], function (v) { if (v[0].trim()) { create('text', [], { x: w.x, y: w.y, text: v[0] }, { color: '#0f172a', size: 16 }); commit(); } });
        return;
      }
      case 'delete': {
        o = pick(s);
        if (o) { removeObj(o.id); commit(); }
        return;
      }
    }
  }
  function flash(msg) { hintEl.textContent = '⚠ ' + msg; hintEl.classList.add('warn'); setTimeout(function () { hintEl.classList.remove('warn'); setTool(tool); }, 2200); }

  // ------------------------------------------------------------------
  // Sự kiện chuột / cảm ứng
  // ------------------------------------------------------------------
  var ptrs = {}, drag = null, pinch = null;
  function spos(e) { var r = cv.getBoundingClientRect(); return P(e.clientX - r.left, e.clientY - r.top); }
  function freeAncestors(id, acc) {
    var o = byId[id]; if (!o) return acc;
    if (o.type === 'point') { if (acc.indexOf(o) < 0) acc.push(o); return acc; }
    o.deps.forEach(function (d) { freeAncestors(d, acc); });
    return acc;
  }
  cv.addEventListener('pointerdown', function (e) {
    cv.setPointerCapture(e.pointerId);
    var s = spos(e);
    ptrs[e.pointerId] = s;
    var ids = Object.keys(ptrs);
    if (ids.length === 2) {
      var a = ptrs[ids[0]], b = ptrs[ids[1]];
      pinch = { d: dist(a, b), scale: view.scale, c: P((a.x + b.x) / 2, (a.y + b.y) / 2), cx: view.cx, cy: view.cy };
      drag = null; penPts = null; return;
    }
    if (tool === 'pen') { penPts = [P(wx(s.x), wy(s.y))]; return; }
    if (tool === 'move') {
      var o = pick(s);
      if (o && (o.type === 'point' || o.type === 'pointOn' || o.type === 'text')) { drag = { kind: 'pt', o: o, start: s }; sel = o.id; showStyle(); draw(); return; }
      if (o) {
        sel = o.id; showStyle();
        var anc = freeAncestors(o.id, []);
        if (o.type === 'stroke') drag = { kind: 'stroke', o: o, start: s, orig: o.params.pts.map(function (p) { return P(p.x, p.y); }) };
        else if (anc.length) drag = { kind: 'obj', pts: anc, start: s, orig: anc.map(function (p) { return P(p.params.x, p.params.y); }) };
        else drag = { kind: 'pan', start: s, cx: view.cx, cy: view.cy };
        draw(); return;
      }
      sel = null; showStyle();
      drag = { kind: 'pan', start: s, cx: view.cx, cy: view.cy };
      draw(); return;
    }
    drag = { kind: 'click', start: s, cx: view.cx, cy: view.cy };
  });
  cv.addEventListener('pointermove', function (e) {
    var s = spos(e);
    mouse = s;
    coordEl.textContent = 'x = ' + G.num(wx(s.x), 2) + '   y = ' + G.num(wy(s.y), 2);
    if (ptrs[e.pointerId]) ptrs[e.pointerId] = s;
    if (pinch) {
      var ids = Object.keys(ptrs); if (ids.length < 2) return;
      var a = ptrs[ids[0]], b = ptrs[ids[1]];
      var k = dist(a, b) / pinch.d;
      view.scale = Math.max(2, Math.min(5000, pinch.scale * k));
      var c = P((a.x + b.x) / 2, (a.y + b.y) / 2);
      view.cx = pinch.cx - (c.x - pinch.c.x) / view.scale; view.cy = pinch.cy + (c.y - pinch.c.y) / view.scale;
      interacting = true; draw(); return;
    }
    if (penPts) { penPts.push(P(wx(s.x), wy(s.y))); draw(); return; }
    if (drag) {
      interacting = true;
      if (drag.kind === 'pt') {
        var o = drag.o, w = o.type === 'point' ? snapWorld(s) : P(wx(s.x), wy(s.y));
        if (o.type === 'point' || o.type === 'text') { o.params.x = w.x; o.params.y = w.y; }
        else if (o.type === 'pointOn') o.params.t = projectParam(byId[o.deps[0]], w);
        recompute(); renderListValues(); draw(); return;
      }
      if (drag.kind === 'obj') {
        var dx = (s.x - drag.start.x) / view.scale, dy = -(s.y - drag.start.y) / view.scale;
        drag.pts.forEach(function (p, i) { p.params.x = +(drag.orig[i].x + dx).toPrecision(12); p.params.y = +(drag.orig[i].y + dy).toPrecision(12); });
        recompute(); renderListValues(); draw(); return;
      }
      if (drag.kind === 'stroke') {
        var ddx = (s.x - drag.start.x) / view.scale, ddy = -(s.y - drag.start.y) / view.scale;
        drag.o.params.pts = drag.orig.map(function (p) { return P(p.x + ddx, p.y + ddy); });
        recompute(); draw(); return;
      }
      if (drag.kind === 'pan' || (drag.kind === 'click' && dist(s, drag.start) > 6)) {
        drag.kind = 'pan';
        view.cx = drag.cx - (s.x - drag.start.x) / view.scale; view.cy = drag.cy + (s.y - drag.start.y) / view.scale;
        draw(); return;
      }
      return;
    }
    var h = pick(s);
    var hid = h ? h.id : null;
    if (hid !== hoverId) { hoverId = hid; draw(); }
    if (polyDraft.length) draw();
  });
  function endPtr(e) {
    var s = ptrs[e.pointerId] || spos(e);
    delete ptrs[e.pointerId];
    if (pinch) { if (Object.keys(ptrs).length < 2) { pinch = null; interacting = false; commitView(); draw(); } return; }
    if (penPts) {
      if (penPts.length > 2) { create('stroke', [], { pts: penPts.map(function (p) { return P(+p.x.toFixed(4), +p.y.toFixed(4)); }) }, { color: '#111827', w: 2 }); penPts = null; commit(); }
      penPts = null; return;
    }
    var d = drag; drag = null;
    if (interacting) { interacting = false; draw(); }
    if (!d) return;
    if (d.kind === 'click') onToolClick(s);
    else if (d.kind === 'pt' || d.kind === 'obj' || d.kind === 'stroke') commit();
    else if (d.kind === 'pan') commitView();
  }
  cv.addEventListener('pointerup', endPtr);
  cv.addEventListener('pointercancel', endPtr);
  cv.addEventListener('pointerleave', function () { mouse = null; if (hoverId) { hoverId = null; draw(); } });
  var viewTimer = null;
  function commitView() { clearTimeout(viewTimer); viewTimer = setTimeout(function () { lastSnap = serialize(); G.store.set(LS, lastSnap); }, 300); }
  cv.addEventListener('wheel', function (e) {
    e.preventDefault();
    var s = spos(e), w = P(wx(s.x), wy(s.y));
    var k = Math.exp(-e.deltaY * (e.deltaMode === 1 ? 0.05 : 0.0015));
    view.scale = Math.max(2, Math.min(5000, view.scale * k));
    view.cx = w.x - (s.x - W / 2) / view.scale; view.cy = w.y + (s.y - H / 2) / view.scale;
    interacting = true; draw();
    clearTimeout(cv._wt); cv._wt = setTimeout(function () { interacting = false; draw(); commitView(); }, 180);
  }, { passive: false });
  document.querySelectorAll('#stage2d [data-z]').forEach(function (b) {
    b.addEventListener('click', function () {
      var z = b.getAttribute('data-z');
      if (z === 'in') view.scale *= 1.4; else if (z === 'out') view.scale /= 1.4; else { view.cx = 0; view.cy = 0; view.scale = 50; }
      draw(); commitView();
    });
  });

  // ------------------------------------------------------------------
  // Thanh kiểu dáng
  // ------------------------------------------------------------------
  function showStyle() {
    var o = sel && byId[sel];
    if (!o) { styleEl.hidden = true; return; }
    var h = '<span class="sb-name">' + G.esc(o.name) + '</span>';
    h += G.COLORS.map(function (c) { return '<button type="button" class="sw' + (o.style.color === c ? ' on' : '') + '" data-col="' + c + '" style="background:' + c + '"></button>'; }).join('');
    if (!POINTS[o.type] && o.type !== 'text') {
      h += '<select data-w>' + [1, 2, 3, 4, 6].map(function (w) { return '<option value="' + w + '"' + (o.style.w === w ? ' selected' : '') + '>Nét ' + w + '</option>'; }).join('') + '</select>';
      h += '<button type="button" class="sbt' + (o.style.dash ? ' on' : '') + '" data-dash>- - -</button>';
    }
    if (o.type !== 'text' && o.type !== 'stroke' && o.type !== 'angle') h += '<button type="button" class="sbt' + (o.style.label ? ' on' : '') + '" data-lab>Tên</button>';
    if (o.type === 'segment' || o.type === 'vector') h += '<button type="button" class="sbt' + (o.style.showLen ? ' on' : '') + '" data-len>Độ dài</button>';
    if (o.type === 'polygon') h += '<button type="button" class="sbt' + (o.style.showArea ? ' on' : '') + '" data-area>Diện tích</button>';
    if (POINTS[o.type] || o.type === 'func' || isLine(o) || isCircle(o)) h += '<button type="button" class="sbt" data-rename>Đổi tên</button>';
    h += '<button type="button" class="sbt danger" data-del>Xoá</button>';
    styleEl.innerHTML = h; styleEl.hidden = false;
  }
  styleEl.addEventListener('click', function (e) {
    var o = sel && byId[sel]; if (!o) return;
    var t = e.target;
    if (t.hasAttribute('data-col')) o.style.color = t.getAttribute('data-col');
    else if (t.hasAttribute('data-dash')) o.style.dash = !o.style.dash;
    else if (t.hasAttribute('data-lab')) o.style.label = !o.style.label;
    else if (t.hasAttribute('data-len')) o.style.showLen = !o.style.showLen;
    else if (t.hasAttribute('data-area')) o.style.showArea = !o.style.showArea;
    else if (t.hasAttribute('data-del')) { removeObj(o.id); showStyle(); commit(); return; }
    else if (t.hasAttribute('data-rename')) {
      G.prompt('Đổi tên', [{ label: 'Tên mới', value: o.name }], function (v) { var n = v[0].trim(); if (n && !findByName(n)) { o.name = n; showStyle(); commit(); } });
      return;
    } else return;
    showStyle(); commit();
  });
  styleEl.addEventListener('change', function (e) {
    var o = sel && byId[sel]; if (!o) return;
    if (e.target.hasAttribute('data-w')) { o.style.w = +e.target.value; commit(); }
  });

  // ------------------------------------------------------------------
  // Danh sách đối tượng (đại số)
  // ------------------------------------------------------------------
  function lineEqText(v) {
    var a = -v.d.y, b = v.d.x, c = a * v.p.x + b * v.p.y;
    if (Math.abs(b) < 1e-12) return 'x = ' + G.exact(c / a);
    var m = -a / b, q = c / b;
    var ms = Math.abs(m) < 1e-12 ? '' : (Math.abs(m - 1) < 1e-12 ? 'x' : Math.abs(m + 1) < 1e-12 ? '−x' : G.num(m, 3) + 'x');
    var qs = Math.abs(q) < 1e-12 ? '' : (q < 0 ? (ms ? ' − ' : '−') + G.num(-q, 3) : (ms ? ' + ' : '') + G.num(q, 3));
    return 'y = ' + ((ms + qs) || '0');
  }
  function desc(o) {
    var v = o.val, n = '<b>' + G.esc(o.name) + '</b>';
    if (!v) return n + ' <span class="undef">không xác định</span>';
    var note = { midpoint: 'trung điểm', intersect: 'giao điểm', pointOn: 'điểm trên ' + (byId[o.deps[0]] ? byId[o.deps[0]].name : ''), regVertex: 'đỉnh đa giác đều', centroid: 'trọng tâm' }[o.type];
    if (POINTS[o.type]) return n + ' = ' + G.pt2(v) + (note ? ' <i>' + note + '</i>' : '');
    var dn = o.deps.map(function (d) { return byId[d] ? byId[d].name : '?'; });
    switch (o.type) {
      case 'segment': return 'Đoạn <b>' + dn.join('') + '</b> = ' + G.exact(len(v.d));
      case 'vector': return 'Vectơ <b>' + dn.join('') + '</b> = ' + G.pt2(v.d) + ', |' + dn.join('') + '| = ' + G.exact(len(v.d));
      case 'ray': return 'Tia <b>' + dn.join('') + '</b>';
      case 'line': case 'perp': case 'parallel': case 'perpBis': case 'angleBis': case 'tangent': case 'lineEq':
        var lab = { line: 'Đường thẳng ' + dn.join(''), perp: 'Vuông góc', parallel: 'Song song', perpBis: 'Trung trực ' + dn.join(''), angleBis: 'Phân giác góc ' + dn.join(''), tangent: 'Tiếp tuyến', lineEq: 'Đường thẳng' }[o.type];
        return n + ': ' + lineEqText(v) + ' <i>' + lab + '</i>';
      case 'circle': case 'circleR': case 'circle3':
        var sqx = Math.abs(v.c.x) < 1e-12 ? 'x²' : '(x ' + (v.c.x < 0 ? '+ ' + G.num(-v.c.x, 3) : '− ' + G.num(v.c.x, 3)) + ')²';
        var sqy = Math.abs(v.c.y) < 1e-12 ? 'y²' : '(y ' + (v.c.y < 0 ? '+ ' + G.num(-v.c.y, 3) : '− ' + G.num(v.c.y, 3)) + ')²';
        return n + ': ' + sqx + ' + ' + sqy + ' = ' + G.exact(v.r * v.r) +
          '<br><span class="sub">Tâm ' + G.pt2(v.c) + ', R = ' + G.exact(v.r) + ', chu vi ' + G.num(2 * Math.PI * v.r, 3) + ', diện tích ' + G.num(Math.PI * v.r * v.r, 3) + '</span>';
      case 'polygon': return 'Đa giác <b>' + dn.join('') + '</b>: chu vi ' + G.exact(polyPerim(v.pts)) + ', diện tích ' + G.exact(polyArea(v.pts));
      case 'angle': return 'Góc <b>' + dn.join('') + '</b> = ' + G.num(v.rad * 180 / Math.PI, 3) + '°';
      case 'func': return n + '(x) = ' + G.esc(o.params.expr);
      case 'implicit': return n + ': ' + G.esc(o.params.lhs) + ' = ' + G.esc(o.params.rhs);
      case 'text': return 'Chữ: “' + G.esc(o.params.text) + '”';
      case 'stroke': return 'Nét vẽ tay';
    }
    return n;
  }
  function renderList() {
    if (!objs.length) { listEl.innerHTML = '<div class="empty">Chưa có hình nào. Chọn công cụ bên trái hoặc nhập lệnh/toạ độ ở trên.</div>'; return; }
    listEl.innerHTML = objs.map(function (o) {
      var xyEdit = o.type === 'point'
        ? '<div class="ptxy" style="display:flex;gap:4px;margin-top:4px">' +
            '<input data-ptx="' + o.id + '" value="' + G.num(o.params.x, 4) + '" title="Hoành độ x" style="flex:1;min-width:0;border:1px solid #cbd5e1;border-radius:6px;padding:2px 6px;font:12px Segoe UI,Arial,sans-serif">' +
            '<input data-pty="' + o.id + '" value="' + G.num(o.params.y, 4) + '" title="Tung độ y" style="flex:1;min-width:0;border:1px solid #cbd5e1;border-radius:6px;padding:2px 6px;font:12px Segoe UI,Arial,sans-serif">' +
          '</div>'
        : '';
      return '<div class="orow' + (o.id === sel ? ' on' : '') + '" data-id="' + o.id + '"><button type="button" class="eye' + (o.style.show ? '' : ' off') + '" data-eye style="--c:' + o.style.color + '"></button><div style="flex:1;min-width:0"><div class="otext">' + desc(o) + '</div>' + xyEdit + '</div><button type="button" class="ox" data-x>×</button></div>';
    }).join('');
  }
  function renderListValues() {
    listEl.querySelectorAll('.orow').forEach(function (r) {
      var o = byId[r.getAttribute('data-id')]; if (!o) return;
      r.querySelector('.otext').innerHTML = desc(o);
      if (o.type === 'point') {
        var ix = r.querySelector('[data-ptx]'), iy = r.querySelector('[data-pty]');
        if (ix && document.activeElement !== ix) ix.value = G.num(o.params.x, 4);
        if (iy && document.activeElement !== iy) iy.value = G.num(o.params.y, 4);
      }
    });
  }
  listEl.addEventListener('click', function (e) {
    if (e.target.tagName === 'INPUT') return;
    var r = e.target.closest('.orow'); if (!r) return;
    var o = byId[r.getAttribute('data-id')]; if (!o) return;
    if (e.target.hasAttribute('data-eye')) { o.style.show = !o.style.show; commit(); return; }
    if (e.target.hasAttribute('data-x')) { removeObj(o.id); showStyle(); commit(); return; }
    sel = o.id; showStyle(); renderList(); draw();
  });
  listEl.addEventListener('change', function (e) {
    var t = e.target;
    if (!t.hasAttribute('data-ptx') && !t.hasAttribute('data-pty')) return;
    var r = t.closest('.orow'); if (!r) return;
    var o = byId[r.getAttribute('data-id')]; if (!o || o.type !== 'point') return;
    try {
      var nx = G.evalNum(r.querySelector('[data-ptx]').value.replace(/[−–]/g, '-')), ny = G.evalNum(r.querySelector('[data-pty]').value.replace(/[−–]/g, '-'));
      if (!isFinite(nx) || !isFinite(ny)) throw new Error();
      o.params.x = nx; o.params.y = ny;
      recompute(); commit();
    } catch (err) { cmdErr.textContent = '⚠ Toạ độ x, y chưa hợp lệ'; }
  });

  // ------------------------------------------------------------------
  // Dòng lệnh
  // ------------------------------------------------------------------
  var CMD = {
    doan: 'segment', segment: 'segment', duongthang: 'line', line: 'line', tia: 'ray', ray: 'ray', vecto: 'vector', vector: 'vector',
    trungdiem: 'midpoint', midpoint: 'midpoint', duongtron: 'circleX', circle: 'circleX', dagiac: 'polygon', polygon: 'polygon',
    goc: 'angle', angle: 'angle', dodai: 'length', distance: 'length', length: 'length', trongtam: 'centroid', centroid: 'centroid',
    vuonggoc: 'perp', perpendicular: 'perp', songsong: 'parallel', parallel: 'parallel', trungtruc: 'perpBis', phangiac: 'angleBis',
    giaodiem: 'intersect', intersect: 'intersect', tieptuyen: 'tangent', tangent: 'tangent', duongtronngoaitiep: 'circle3', circumcircle: 'circle3'
  };
  function noAccent(s) { return s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase(); }
  function needObj(n) { var o = findByName(n); if (!o) throw new Error('Không có đối tượng tên "' + n + '"'); return o; }
  function runCmd(raw) {
    var s = raw.trim().replace(/−/g, '-').replace(/×/g, '*').replace(/÷/g, '/').replace(/²/g, '^2').replace(/³/g, '^3');
    if (!s) return;
    var name = null, m;
    // Tên = ...
    m = /^([A-Za-z][A-Za-z0-9_']*)\s*=\s*(.+)$/.exec(s);
    if (m && !/^[xy]+$/.test(m[1])) { name = m[1]; s = m[2]; }
    if (name && findByName(name)) throw new Error('Tên "' + name + '" đã được dùng');
    // f(x)=...
    m = /^([a-zA-Z])\s*\(\s*x\s*\)\s*=\s*(.+)$/.exec(raw.trim().replace(/−/g, '-'));
    if (m) { G.compile(m[2]); if (findByName(m[1])) throw new Error('Tên "' + m[1] + '" đã được dùng'); create('func', [], { expr: m[2] }, {}, m[1]); return; }
    // điểm (a;b)
    m = /^\(\s*([^()]+)\)$/.exec(s);
    if (m || /^[A-Z][0-9']*\s*\(/.test(s) && /^\s*[A-Z][0-9']*\s*\(([^()]*)\)\s*$/.test(s)) {
      var inner = m ? m[1] : /\(([^()]*)\)/.exec(s)[1];
      if (!m) name = name || /^\s*([A-Z][0-9']*)/.exec(s)[1];
      var parts = G.splitArgs(inner);
      if (parts.length === 2) {
        var x = G.evalNum(parts[0]), y = G.evalNum(parts[1]);
        if (name && findByName(name)) throw new Error('Tên "' + name + '" đã được dùng');
        create('point', [], { x: x, y: y }, {}, name || undefined); return;
      }
    }
    // Lệnh dạng Ten(…)
    m = /^([A-Za-zÀ-ỹđĐ]+)\s*\((.*)\)\s*$/.exec(s);
    if (m) {
      var key = noAccent(m[1]), kind = CMD[key];
      if (kind) {
        var args = G.splitArgs(m[2]);
        var ids = args.map(function (a) { return /^[A-Za-z][A-Za-z0-9_']*$/.test(a) ? needObj(a).id : null; });
        switch (kind) {
          case 'segment': case 'line': case 'ray': case 'vector': case 'midpoint': case 'perpBis':
            create(kind, [ids[0], ids[1]], {}, {}, name || undefined); return;
          case 'length':
            create('segment', [ids[0], ids[1]], {}, { showLen: true }, name || undefined); return;
          case 'circleX':
            if (ids[1]) create('circle', [ids[0], ids[1]], {}, { color: '#7c3aed' }, name || undefined);
            else create('circleR', [ids[0]], { r: G.evalNum(args[1]), rexpr: args[1] }, { color: '#7c3aed' }, name || undefined);
            return;
          case 'circle3': create('circle3', ids.slice(0, 3), {}, { color: '#7c3aed' }, name || undefined); return;
          case 'polygon': if (ids.length < 3) throw new Error('Đa giác cần ít nhất 3 điểm'); create('polygon', ids, {}, { color: '#2563eb' }, name || undefined); return;
          case 'angle': create('angle', ids.slice(0, 3), {}, { color: '#16a34a' }, name || undefined); return;
          case 'centroid': create('centroid', ids, {}, {}, name || undefined); return;
          case 'perp': case 'parallel': {
            var Li = ids.filter(function (id) { return isLine(byId[id]); })[0], Pi = ids.filter(function (id) { return POINTS[byId[id].type]; })[0];
            if (!Li || !Pi) throw new Error('Cần 1 đường thẳng và 1 điểm');
            create(kind, [Li, Pi], {}, { color: '#0891b2' }, name || undefined); return;
          }
          case 'angleBis': create('angleBis', ids.slice(0, 3), {}, { color: '#0891b2' }, name || undefined); return;
          case 'intersect': {
            var l = interAll(byId[ids[0]], byId[ids[1]]);
            if (!l.length) throw new Error('Hai hình không cắt nhau');
            for (var k = 0; k < l.length; k++) create('intersect', [ids[0], ids[1]], { k: k }, {}, k === 0 && name ? name : undefined);
            return;
          }
          case 'tangent': {
            var Ci = ids.filter(function (id) { return isCircle(byId[id]); })[0], Pj = ids.filter(function (id) { return POINTS[byId[id].type]; })[0];
            var t0 = create('tangent', [Pj, Ci], { k: 0 }, { color: '#0891b2' }); if (!t0.val) { removeObj(t0.id); throw new Error('Không có tiếp tuyến'); }
            var t1 = create('tangent', [Pj, Ci], { k: 1 }, { color: '#0891b2' }); if (!t1.val) removeObj(t1.id);
            return;
          }
        }
      }
    }
    // Phương trình
    var eq = s.split('=');
    if (eq.length === 2) {
      var lhs = eq[0].trim(), rhs = eq[1].trim();
      if (lhs === 'y' && !/y/.test(rhs)) { G.compile(rhs); create('func', [], { expr: rhs }, {}, name || undefined); return; }
      var F = G.compile('(' + lhs + ')-(' + rhs + ')');
      // tuyến tính?
      var c0 = F(0, 0), a = F(1, 0) - c0, b = F(0, 1) - c0;
      var lin = [[2, 3], [-1.5, 4], [5, -2], [0.7, 0.3]].every(function (q) { return Math.abs(F(q[0], q[1]) - (c0 + a * q[0] + b * q[1])) < 1e-9 * (1 + Math.abs(c0) + Math.abs(a) + Math.abs(b)); });
      if (lin && (a || b)) { create('lineEq', [], { a: a, b: b, c: -c0, src: lhs + ' = ' + rhs }, { color: '#0f172a' }, name || undefined); return; }
      if (!isFinite(F(0.3, 0.7)) && !isFinite(F(1.3, -0.4))) throw new Error('Không hiểu phương trình');
      create('implicit', [], { lhs: lhs, rhs: rhs }, { color: '#dc2626' }, name || undefined); return;
    }
    if (eq.length === 1 && /x/.test(s) && !/y/.test(s)) { G.compile(s); create('func', [], { expr: s }, {}, name || undefined); return; }
    throw new Error('Không hiểu lệnh. Xem mục "Các lệnh nhập được".');
  }
  function doCmd() {
    cmdErr.textContent = '';
    try { runCmd(cmdEl.value); cmdEl.value = ''; commit(); }
    catch (e) { cmdErr.textContent = '⚠ ' + (e.type || e.message || 'Lỗi cú pháp'); }
  }
  cmdEl.addEventListener('keydown', function (e) { if (e.key === 'Enter') doCmd(); });
  document.getElementById('cmd2dGo').addEventListener('click', doCmd);
  function addPtFromCoord() {
    cmdErr.textContent = '';
    var nmEl = document.getElementById('pt2dName'), xEl = document.getElementById('pt2dX'), yEl = document.getElementById('pt2dY');
    if (!xEl || !yEl) return;
    try {
      var xv = xEl.value.trim().replace(/[−–]/g, '-'), yv = yEl.value.trim().replace(/[−–]/g, '-');
      var x = G.evalNum(xv === '' ? '0' : xv), y = G.evalNum(yv === '' ? '0' : yv);
      if (!isFinite(x) || !isFinite(y)) throw new Error('Toạ độ x, y chưa hợp lệ');
      var nm = nmEl ? nmEl.value.trim() : '';
      var ex = nm ? findByName(nm) : null;
      if (ex && ex.type !== 'point') throw new Error('Tên "' + nm + '" đã dùng cho hình khác');
      if (!opt.axes || !opt.grid) {
        opt.axes = true; opt.grid = true;
        var o2a = document.getElementById('o2axes'), o2g = document.getElementById('o2grid');
        if (o2a) o2a.checked = true; if (o2g) o2g.checked = true;
        G.store.set(LS + '_opt', opt);
      }
      var pt;
      if (ex) { ex.params.x = x; ex.params.y = y; recompute(); pt = ex; }
      else pt = create('point', [], { x: x, y: y }, {}, nm || undefined);
      sel = pt.id; showStyle();
      // Đảm bảo điểm nằm trong vùng hiển thị hiện tại
      if (W && H && (Math.abs(sx(x) - W / 2) > W * 0.42 || Math.abs(sy(y) - H / 2) > H * 0.42)) {
        view.cx = x / 2; view.cy = y / 2;
        var span = Math.max(8, Math.abs(x) * 2.4, Math.abs(y) * 2.4);
        view.scale = Math.max(8, Math.min(80, Math.min(W, H) / span));
      }
      commit();
      if (nmEl) nmEl.value = ''; xEl.value = ''; yEl.value = ''; xEl.focus();
    } catch (e) { cmdErr.textContent = '⚠ ' + (e.message || 'Toạ độ chưa hợp lệ'); }
  }
  var pt2dBtn = document.getElementById('pt2dAdd');
  if (pt2dBtn) pt2dBtn.addEventListener('click', addPtFromCoord);
  ['pt2dName', 'pt2dX', 'pt2dY'].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); addPtFromCoord(); } });
  });

  // tuỳ chọn
  [['o2grid', 'grid'], ['o2axes', 'axes'], ['o2snap', 'snap'], ['o2lab', 'labels']].forEach(function (p) {
    var el = document.getElementById(p[0]);
    el.addEventListener('change', function () { opt[p[1]] = el.checked; G.store.set(LS + '_opt', opt); draw(); });
  });

  // ------------------------------------------------------------------
  // API
  // ------------------------------------------------------------------
  root.Geo2D = {
    undo: undo, redo: redo,
    exportPng: function () { paint(); G.download(cv, 'hinh-ve.png'); },
    clear: function () { if (!objs.length) return; if (!confirm('Xoá toàn bộ hình 2D?')) return; objs = []; byId = {}; sel = null; pending = []; showStyle(); commit(); },
    resize: function () { draw(); },
    show: function () { draw(); renderList(); },
    deleteSelected: function () { if (sel) { removeObj(sel); showStyle(); commit(); } },
    escape: function () { pending = []; polyDraft = []; sel = null; showStyle(); draw(); }
  };

  // khởi động
  var o2 = G.store.get(LS + '_opt'); if (o2) { for (var k in o2) opt[k] = o2[k]; }
  document.getElementById('o2grid').checked = opt.grid; document.getElementById('o2axes').checked = opt.axes;
  document.getElementById('o2snap').checked = opt.snap; document.getElementById('o2lab').checked = opt.labels;
  var saved = G.store.get(LS);
  if (saved) { try { load(saved); } catch (e) { objs = []; byId = {}; } }
  lastSnap = serialize();
  buildTools(); setTool('move'); renderList(); draw();
  window.addEventListener('resize', draw);
})(this);
