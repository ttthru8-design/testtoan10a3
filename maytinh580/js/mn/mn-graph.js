/* =====================================================================
 *  MathNote Studio — Bộ máy đồ thị hàm số (SVG)
 * ===================================================================== */
(function (root) {
  'use strict';
  var U = root.MN.U;
  var PALETTE = ['#2563eb', '#b91c1c', '#15803d', '#7c3aed', '#c2410c', '#0e7490', '#be185d', '#374151'];

  function create() {
    return { fns: [{ id: U.uid('f'), expr: 'x^2 - 2x - 3', color: PALETTE[0], show: true }], pts: [], connectPts: false,
      view: { xmin: -5, xmax: 6, ymin: -5, ymax: 6 }, grid: true, axes: true, showPts: true, showLabels: true };
  }
  function fitPoint(g, x, y) {
    if (!g || !g.view || !isFinite(x) || !isFinite(y)) return;
    var v = g.view, dx = v.xmax - v.xmin, dy = v.ymax - v.ymin;
    if (x >= v.xmin + dx * 0.08 && x <= v.xmax - dx * 0.08 && y >= v.ymin + dy * 0.08 && y <= v.ymax - dy * 0.08) return;
    var padX = Math.max(1, Math.abs(x) * 0.25), padY = Math.max(1, Math.abs(y) * 0.25);
    v.xmin = Math.min(v.xmin, x - padX); v.xmax = Math.max(v.xmax, x + padX);
    v.ymin = Math.min(v.ymin, y - padY); v.ymax = Math.max(v.ymax, y + padY);
  }
  var cache = {};
  function fnOf(f) {
    if (cache[f.id] && cache[f.id].src === f.expr) return cache[f.id].fn;
    var fn = null;
    try { fn = U.compile(f.expr); if (!isFinite(fn(0.37)) && !isFinite(fn(1.7)) && !isFinite(fn(-2.3)) && !isFinite(fn(5.1))) { /* có thể chỉ xác định trên miền hẹp */ } } catch (e) { fn = null; }
    cache[f.id] = { src: f.expr, fn: fn };
    return fn;
  }
  function niceStep(span, px) {
    var raw = span / Math.max(2, px / 60), e = Math.pow(10, Math.floor(Math.log10(raw))), f = raw / e;
    return (f < 1.5 ? 1 : f < 3.5 ? 2 : f < 7.5 ? 5 : 10) * e;
  }

  // ---------- phân tích ----------
  function rootsIn(f, a, b, N) {
    N = N || 2000;
    var out = [], h = (b - a) / N, x0 = a, y0 = f(x0), prevAbs = Math.abs(y0), prevPrevAbs = Infinity;
    for (var i = 1; i <= N; i++) {
      var x1 = a + i * h, y1 = f(x1);
      if (isFinite(y0) && isFinite(y1)) {
        if (y0 === 0) out.push(x0);
        else if (y0 * y1 < 0) {
          var lo = x0, hi = x1, flo = y0;
          for (var k = 0; k < 80; k++) { var m = (lo + hi) / 2, fm = f(m); if (!isFinite(fm)) break; if (flo * fm <= 0) hi = m; else { lo = m; flo = fm; } }
          var r = (lo + hi) / 2, fr = f(r);
          // loại bỏ điểm gián đoạn (vd. 1/x)
          if (isFinite(fr) && Math.abs(fr) < 1e-6 * (1 + Math.abs(y0) + Math.abs(y1))) out.push(r);
        }
      }
      // nghiệm kép (chạm trục): |f| có cực tiểu gần 0
      if (isFinite(y1) && i > 1 && prevAbs < prevPrevAbs && prevAbs <= Math.abs(y1) && prevAbs < 1e-3 * (1 + Math.abs(y1))) {
        var xm = refineMin(function (t) { return Math.abs(f(t)); }, x0 - h, x1);
        if (Math.abs(f(xm)) < 1e-9 && !out.some(function (q) { return Math.abs(q - xm) < h; })) out.push(xm);
      }
      prevPrevAbs = prevAbs; prevAbs = Math.abs(y1);
      x0 = x1; y0 = y1;
    }
    return out.sort(function (p, q) { return p - q; }).filter(function (v, i, arr) { return !i || Math.abs(v - arr[i - 1]) > 1e-7 * Math.max(1, Math.abs(v)); });
  }
  function refineMin(g, a, b) {
    var gr = (Math.sqrt(5) - 1) / 2, c = b - gr * (b - a), d = a + gr * (b - a);
    for (var i = 0; i < 100; i++) { if (g(c) < g(d)) b = d; else a = c; c = b - gr * (b - a); d = a + gr * (b - a); }
    return (a + b) / 2;
  }
  function snap(x) { var r = Math.round(x * 1e9) / 1e9; return Math.abs(r - Math.round(r)) < 1e-9 ? Math.round(r) : r; }
  function isQuadratic(f) {
    var xs = [-2, -0.5, 0.7, 1.9, 3.3], ys = xs.map(f);
    if (ys.some(function (y) { return !isFinite(y); })) return null;
    // nội suy bậc 2 qua 3 điểm đầu, kiểm tra 2 điểm còn lại
    var x0 = xs[0], x1 = xs[1], x2 = xs[2], y0 = ys[0], y1 = ys[1], y2 = ys[2];
    var a = ((y2 - y0) / (x2 - x0) - (y1 - y0) / (x1 - x0)) / (x2 - x1), b = (y1 - y0) / (x1 - x0) - a * (x0 + x1), c = y0 - a * x0 * x0 - b * x0;
    for (var i = 3; i < 5; i++) if (Math.abs(a * xs[i] * xs[i] + b * xs[i] + c - ys[i]) > 1e-8 * (1 + Math.abs(ys[i]))) return null;
    if (Math.abs(a) < 1e-12) return null;
    return { a: a, b: b, c: c };
  }
  function analyze(g) {
    var v = g.view, res = [], fns = g.fns.filter(function (f) { return f.show; });
    fns.forEach(function (f) {
      var fn = fnOf(f); if (!fn) return;
      var rs = rootsIn(fn, v.xmin, v.xmax);
      rs.forEach(function (x) { res.push({ kind: 'root', x: snap(x), y: 0, f: f }); });
      var y0 = fn(0); if (isFinite(y0) && 0 >= v.xmin && 0 <= v.xmax) res.push({ kind: 'yint', x: 0, y: snap(y0), f: f });
      var q = isQuadratic(fn);
      if (q) { var xv = -q.b / (2 * q.a); res.push({ kind: 'vertex', x: xv, y: q.c - q.b * q.b / (4 * q.a), f: f, quad: q }); }
      else {
        var h = (v.xmax - v.xmin) / 1500, d = function (x) { return (fn(x + 1e-6) - fn(x - 1e-6)) / 2e-6; };
        var px = v.xmin, pd = d(px);
        for (var i = 1; i <= 1500; i++) {
          var x = v.xmin + i * h, dd = d(x);
          if (isFinite(pd) && isFinite(dd) && pd * dd < 0 && isFinite(fn(x)) && isFinite(fn(px))) {
            var isMax = pd > 0;
            var xe = refineMin(function (t) { return isMax ? -fn(t) : fn(t); }, px, x);
            var ye = fn(xe);
            if (isFinite(ye) && Math.abs(fn(px) - ye) < (v.ymax - v.ymin)) res.push({ kind: isMax ? 'max' : 'min', x: snap(xe), y: snap(ye), f: f });
          }
          px = x; pd = dd;
        }
      }
    });
    for (var i = 0; i < fns.length; i++) for (var j = i + 1; j < fns.length; j++) {
      var a = fnOf(fns[i]), b = fnOf(fns[j]); if (!a || !b) continue;
      rootsIn(function (x) { return a(x) - b(x); }, v.xmin, v.xmax).forEach(function (x) { res.push({ kind: 'inter', x: snap(x), y: snap(a(x)), f: fns[i], g: fns[j] }); });
    }
    return res;
  }

  // ---------- vẽ ----------
  function render(item, opt) {
    opt = opt || {};
    var g = item.graph, W = item.w, H = item.h, v = g.view;
    var X = function (x) { return (x - v.xmin) / (v.xmax - v.xmin) * W; }, Y = function (y) { return H - (y - v.ymin) / (v.ymax - v.ymin) * H; };
    var f2 = function (q) { return Math.round(q * 100) / 100; };
    var out = [];
    if (!opt.transparent) out.push('<rect width="' + W + '" height="' + H + '" fill="' + (opt.bg || '#ffffff') + '"/>');
    var sxp = niceStep(v.xmax - v.xmin, W), syp = niceStep(v.ymax - v.ymin, H);
    if (g.grid) {
      var dm = '', d = '';
      if (W / ((v.xmax - v.xmin) / (sxp / 5)) > 6) {
        for (var x2 = Math.ceil(v.xmin / (sxp / 5)) * (sxp / 5); x2 <= v.xmax; x2 += sxp / 5) dm += 'M' + f2(X(x2)) + ' 0V' + H;
        for (var y2 = Math.ceil(v.ymin / (syp / 5)) * (syp / 5); y2 <= v.ymax; y2 += syp / 5) dm += 'M0 ' + f2(Y(y2)) + 'H' + W;
        out.push('<path d="' + dm + '" stroke="#f5f5f4" stroke-width="0.6"/>');
      }
      for (var x = Math.ceil(v.xmin / sxp) * sxp; x <= v.xmax; x += sxp) d += 'M' + f2(X(x)) + ' 0V' + H;
      for (var y = Math.ceil(v.ymin / syp) * syp; y <= v.ymax; y += syp) d += 'M0 ' + f2(Y(y)) + 'H' + W;
      out.push('<path d="' + d + '" stroke="#e7e5e4" stroke-width="0.8"/>');
    }
    if (g.axes) {
      var ax = U.clamp(X(0), 0, W), ay = U.clamp(Y(0), 0, H);
      out.push('<g stroke="#334155" stroke-width="1.1" fill="#334155"><path d="M0 ' + f2(ay) + 'H' + (W - 1) + 'M' + f2(ax) + ' ' + H + 'V1" fill="none"/><path d="M' + (W - 1) + ' ' + f2(ay) + 'l-8-3.5v7zM' + f2(ax) + ' 1l-3.5 8h7z" stroke="none"/></g>');
      var tk = '';
      for (var tx = Math.ceil(v.xmin / sxp) * sxp; tx <= v.xmax; tx += sxp) if (Math.abs(tx) > sxp / 2) tk += '<text x="' + f2(X(tx)) + '" y="' + f2(Math.min(H - 3, ay + 13)) + '" text-anchor="middle">' + U.num(tx, 4) + '</text><path d="M' + f2(X(tx)) + ' ' + f2(ay - 2.5) + 'v5" stroke="#334155"/>';
      for (var ty = Math.ceil(v.ymin / syp) * syp; ty <= v.ymax; ty += syp) if (Math.abs(ty) > syp / 2) tk += '<text x="' + f2(Math.max(14, ax - 5)) + '" y="' + f2(Y(ty) + 3.5) + '" text-anchor="end">' + U.num(ty, 4) + '</text><path d="M' + f2(ax - 2.5) + ' ' + f2(Y(ty)) + 'h5" stroke="#334155"/>';
      out.push('<g font-family="Segoe UI,Arial,sans-serif" font-size="10" fill="#57534e">' + tk + '<text x="' + f2(ax - 5) + '" y="' + f2(ay + 13) + '" text-anchor="end">O</text></g>');
      out.push('<g font-family="Cambria Math,Times New Roman,serif" font-style="italic" font-size="14" fill="#1c1917"><text x="' + (W - 11) + '" y="' + f2(ay - 7) + '">x</text><text x="' + f2(ax + 7) + '" y="13">y</text></g>');
    }
    // đường cong
    g.fns.forEach(function (f, idx) {
      if (!f.show) return;
      var fn = fnOf(f); if (!fn) return;
      var d = '', started = false, py = null, step = 1;
      for (var px = 0; px <= W; px += step) {
        var xx = v.xmin + px / W * (v.xmax - v.xmin), yy = fn(xx), Yy = Y(yy);
        if (!isFinite(yy) || Math.abs(Yy) > 4 * H + 1e4) { started = false; py = null; continue; }
        if (started && py !== null && Math.abs(Yy - py) > H * 1.2) started = false;
        d += (started ? 'L' : 'M') + f2(px) + ' ' + f2(Yy);
        started = true; py = Yy;
      }
      out.push('<path d="' + d + '" fill="none" stroke="' + f.color + '" stroke-width="' + (f.w || 2) + '" stroke-linejoin="round" stroke-linecap="round"/>');
      if (g.showLabels) {
        // nhãn tên hàm ở mép phải trong khung
        for (var px2 = W - 10; px2 > 40; px2 -= 12) {
          var yy2 = fn(v.xmin + px2 / W * (v.xmax - v.xmin)), Y2 = Y(yy2);
          if (isFinite(yy2) && Y2 > 20 && Y2 < H - 10) { out.push('<text x="' + f2(px2 - 8) + '" y="' + f2(Y2 + (idx % 2 ? 16 : -8)) + '" text-anchor="end" font-family="Cambria Math,Times New Roman,serif" font-style="italic" font-size="13" fill="' + f.color + '" stroke="#fff" stroke-width="3" paint-order="stroke">' + U.esc(labelOf(f, idx)) + '</text>'); break; }
        }
      }
    });
    // điểm đặc biệt
    if (g.showPts) {
      var pts = analyze(g);
      pts.forEach(function (p) {
        if (p.x < v.xmin || p.x > v.xmax || p.y < v.ymin || p.y > v.ymax) return;
        var cx = X(p.x), cy = Y(p.y), col = p.kind === 'inter' ? '#7c3aed' : p.kind === 'root' ? '#b91c1c' : p.kind === 'yint' ? '#0e7490' : '#1d4ed8';
        out.push('<circle cx="' + f2(cx) + '" cy="' + f2(cy) + '" r="3.2" fill="' + col + '"/>');
        if (p.kind === 'vertex') out.push('<path d="M' + f2(cx) + ' ' + f2(cy) + 'V' + f2(Y(0)) + 'M' + f2(cx) + ' ' + f2(cy) + 'H' + f2(X(0)) + '" stroke="#94a3b8" stroke-dasharray="3 3" fill="none"/>');
        var lab = '(' + U.exactText(p.x) + '; ' + U.exactText(p.y) + ')';
        out.push('<text x="' + f2(cx + 6) + '" y="' + f2(cy + (p.kind === 'root' ? 15 : -7)) + '" font-family="Segoe UI,Arial,sans-serif" font-size="10.5" fill="' + col + '" stroke="#fff" stroke-width="3" paint-order="stroke">' + U.esc(lab) + '</text>');
      });
    }
    // điểm toạ độ người dùng tự nhập
    var cpts = (g.pts || []).filter(function (p) { return p.show !== false && isFinite(p.x) && isFinite(p.y); });
    if (g.connectPts && cpts.length >= 2) {
      var pd = cpts.map(function (p, i) { return (i ? 'L' : 'M') + f2(X(p.x)) + ' ' + f2(Y(p.y)); }).join('');
      out.push('<path d="' + pd + '" fill="none" stroke="#0f766e" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>');
    }
    cpts.forEach(function (p) {
      var cx = X(p.x), cy = Y(p.y), col = p.color || '#be123c';
      out.push('<path d="M' + f2(cx) + ' ' + f2(cy) + 'V' + f2(Y(0)) + 'M' + f2(cx) + ' ' + f2(cy) + 'H' + f2(X(0)) + '" stroke="#94a3b8" stroke-width="0.9" stroke-dasharray="3 3" fill="none"/>');
      out.push('<circle cx="' + f2(cx) + '" cy="' + f2(cy) + '" r="4.2" fill="' + col + '" stroke="#fff" stroke-width="1.4"/>');
      var lb = (p.name ? p.name : '') + '(' + U.exactText(p.x) + '; ' + U.exactText(p.y) + ')';
      out.push('<text x="' + f2(cx + 7) + '" y="' + f2(cy - 7) + '" font-family="Cambria Math,Segoe UI,Arial,sans-serif" font-size="12" font-weight="600" fill="' + col + '" stroke="#fff" stroke-width="3.2" paint-order="stroke">' + U.esc(lb) + '</text>');
    });
    if (opt.hover) {
      var hv = opt.hover;
      out.push('<path d="M' + f2(X(hv.x)) + ' 0V' + H + '" stroke="#a8a29e" stroke-dasharray="2 3"/><circle cx="' + f2(X(hv.x)) + '" cy="' + f2(Y(hv.y)) + '" r="4.5" fill="' + hv.color + '" stroke="#fff" stroke-width="1.5"/>' +
        '<text x="' + f2(Math.min(W - 110, X(hv.x) + 8)) + '" y="' + f2(Math.max(14, Y(hv.y) - 10)) + '" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="600" fill="#1c1917" stroke="#fff" stroke-width="3.5" paint-order="stroke">(' + U.num(hv.x, 3) + '; ' + U.num(hv.y, 3) + ')</text>');
    }
    return '<svg xmlns="http://www.w3.org/2000/svg" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '"><defs><clipPath id="gc' + item.id + '"><rect width="' + W + '" height="' + H + '"/></clipPath></defs><g clip-path="url(#gc' + item.id + ')">' + out.join('') + '</g></svg>';
  }
  function labelOf(f, i) { return 'y = ' + f.expr.replace(/\^2/g, '²').replace(/\^3/g, '³').replace(/\*/g, '·').replace(/-/g, '−'); }

  function Controller(item, el, app) {
    var self = this, g = item.graph, drag = null;
    this.hover = null;
    this.redraw = function () { el.innerHTML = render(item, { hover: self.hover }); };
    function toW(s) { var v = g.view; return { x: v.xmin + s.x / item.w * (v.xmax - v.xmin), y: v.ymax - s.y / item.h * (v.ymax - v.ymin) }; }
    this.down = function (s) { drag = { s: s, v: U.clone(g.view), moved: false }; };
    this.move = function (s) {
      if (drag) {
        var dx = (s.x - drag.s.x) / item.w * (drag.v.xmax - drag.v.xmin), dy = (s.y - drag.s.y) / item.h * (drag.v.ymax - drag.v.ymin);
        if (Math.hypot(s.x - drag.s.x, s.y - drag.s.y) > 3) drag.moved = true;
        g.view = { xmin: drag.v.xmin - dx, xmax: drag.v.xmax - dx, ymin: drag.v.ymin + dy, ymax: drag.v.ymax + dy };
        self.hover = null; self.redraw(); app.graphPanelRange && app.graphPanelRange();
        return;
      }
      var w = toW(s), best = null, bd = 14;
      g.fns.forEach(function (f) {
        if (!f.show) return; var fn = fnOf(f); if (!fn) return;
        var y = fn(w.x); if (!isFinite(y)) return;
        var py = item.h - (y - g.view.ymin) / (g.view.ymax - g.view.ymin) * item.h;
        if (Math.abs(py - s.y) < bd) { bd = Math.abs(py - s.y); best = { x: w.x, y: y, color: f.color }; }
      });
      self.hover = best; self.redraw();
    };
    this.up = function () { if (drag && drag.moved) app.commit(); drag = null; };
    this.wheel = function (s, dy) {
      var k = Math.exp(dy * 0.0015), w = toW(s), v = g.view;
      g.view = { xmin: w.x - (w.x - v.xmin) * k, xmax: w.x + (v.xmax - w.x) * k, ymin: w.y - (w.y - v.ymin) * k, ymax: w.y + (v.ymax - w.y) * k };
      self.redraw(); app.graphPanelRange && app.graphPanelRange(); app.commitLater();
    };
    this.leave = function () { self.hover = null; self.redraw(); };
    this.escape = function () {};
    this.redraw();
  }

  root.MN.Graph = { create: create, render: render, analyze: analyze, fitPoint: fitPoint, Controller: Controller, PALETTE: PALETTE, fnOf: fnOf, isQuadratic: isQuadratic };
})(this);
