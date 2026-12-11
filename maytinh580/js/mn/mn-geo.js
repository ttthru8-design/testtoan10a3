/* =====================================================================
 *  MathNote Studio — Bộ máy hình học động 2D (SVG)
 *  Mô hình phụ thuộc: mỗi đối tượng có danh sách đối tượng cha (d) và
 *  được tính lại theo công thức hình học mỗi khi cha thay đổi.
 * ===================================================================== */
(function (root) {
  'use strict';
  var U = root.MN.U;

  // ---------------- vectơ ----------------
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
  function perp(a) { return P(-a.y, a.x); }

  var PT = { free: 1, on: 1, mid: 1, inter: 1, center: 1, foot: 1, reg: 1, trans: 1, incenter: 1, aff: 1 };
  var LN = { seg: 1, line: 1, ray: 1, vec: 1, par: 1, perp: 1, pbis: 1, abis: 1, angcopy: 1 };
  var CI = { circ: 1, circR: 1, circ3: 1, circD: 1, incircle: 1 };
  function isP(o) { return o && PT[o.t]; }
  function isL(o) { return o && LN[o.t]; }
  function isC(o) { return o && CI[o.t]; }
  function isCurve(o) { return isL(o) || isC(o) || (o && o.t === 'arc'); }

  function tR(v) { return v.kind === 'seg' || v.kind === 'vec' ? [0, 1] : v.kind === 'ray' ? [0, Infinity] : [-Infinity, Infinity]; }
  function inR(t, r) { return t >= r[0] - 1e-9 && t <= r[1] + 1e-9; }
  function angIn(a, a1, a2) { // a nằm trên cung từ a1 ngược chiều kim đồng hồ đến a2
    var TW = Math.PI * 2;
    var s = ((a - a1) % TW + TW) % TW, e = ((a2 - a1) % TW + TW) % TW;
    return s <= e + 1e-9;
  }
  function interLL(a, b) {
    var den = crs(a.d, b.d);
    if (Math.abs(den) < 1e-12) return [];
    var w = sub(b.p, a.p), t = crs(w, b.d) / den, s = crs(w, a.d) / den;
    if (!inR(t, tR(a)) || !inR(s, tR(b))) return [];
    return [add(a.p, mul(a.d, t))];
  }
  function interLC(a, c) {
    var f = sub(a.p, c.c), A = dot(a.d, a.d), B = 2 * dot(f, a.d), C = dot(f, f) - c.r * c.r, D = B * B - 4 * A * C;
    if (D < -1e-10 * Math.max(1, B * B) || !A) return [];
    D = Math.max(0, D);
    var ts = D < 1e-14 * Math.max(1, B * B) ? [-B / (2 * A)] : [(-B - Math.sqrt(D)) / (2 * A), (-B + Math.sqrt(D)) / (2 * A)];
    var r = tR(a);
    var pts = ts.filter(function (t) { return inR(t, r); }).map(function (t) { return add(a.p, mul(a.d, t)); });
    if (c.a1 !== undefined) pts = pts.filter(function (q) { return angIn(Math.atan2(q.y - c.c.y, q.x - c.c.x), c.a1, c.a2); });
    return pts;
  }
  function interCC(a, b) {
    var d = dist(a.c, b.c);
    if (d < 1e-12 || d > a.r + b.r + 1e-9 || d < Math.abs(a.r - b.r) - 1e-9) return [];
    var x = (d * d + a.r * a.r - b.r * b.r) / (2 * d), h = Math.sqrt(Math.max(0, a.r * a.r - x * x));
    var u = norm(sub(b.c, a.c)), m = add(a.c, mul(u, x)), n = perp(u);
    var pts = h < 1e-9 ? [m] : [add(m, mul(n, h)), sub(m, mul(n, h))];
    [a, b].forEach(function (c) { if (c.a1 !== undefined) pts = pts.filter(function (q) { return angIn(Math.atan2(q.y - c.c.y, q.x - c.c.x), c.a1, c.a2); }); });
    return pts;
  }
  function interAll(o1, o2) {
    var a = o1.v, b = o2.v;
    if (!a || !b) return [];
    var c1 = isC(o1) || o1.t === 'arc', c2 = isC(o2) || o2.t === 'arc';
    if (isL(o1) && isL(o2)) return interLL(a, b);
    if (isL(o1) && c2) return interLC(a, b);
    if (c1 && isL(o2)) return interLC(b, a);
    if (c1 && c2) return interCC(a, b);
    return [];
  }
  function sortPts(l) { return l.sort(function (p, q) { return (p.x - q.x) || (p.y - q.y); }); }

  // ---------------- tính toán đối tượng ----------------
  function makeModel(data) {
    var by = {};
    data.objs.forEach(function (o) { by[o.id] = o; });
    function V(id) { return by[id] ? by[id].v : null; }
    var C = {
      free: function (o) { return P(o.p.x, o.p.y); },
      on: function (o) {
        var b = by[o.d[0]], v = b.v, t = o.p.t;
        if (isL(b)) { var r = tR(v); t = U.clamp(t, r[0], r[1]); return add(v.p, mul(v.d, t)); }
        if (isC(b)) return add(v.c, P(v.r * Math.cos(t), v.r * Math.sin(t)));
        if (b.t === 'arc') { var a = angIn(t, v.a1, v.a2) ? t : (Math.abs(t - v.a1) < Math.abs(t - v.a2) ? v.a1 : v.a2); return add(v.c, P(v.r * Math.cos(a), v.r * Math.sin(a))); }
        return null;
      },
      mid: function (o) { var a = V(o.d[0]), b = V(o.d[1]); return P((a.x + b.x) / 2, (a.y + b.y) / 2); },
      inter: function (o) {
        var l = sortPts(interAll(by[o.d[0]], by[o.d[1]]));
        if (!l.length) return null;
        var avoidPt = o.d[2] ? V(o.d[2]) : null;
        if (avoidPt) {
          var best = l[0];
          for (var i = 1; i < l.length; i++) {
            if (dist(l[i], avoidPt) > dist(best, avoidPt)) best = l[i];
          }
          return best;
        }
        return l[o.p.k] || null;
      },
      center: function (o) { var v = V(o.d[0]); return v ? P(v.c.x, v.c.y) : null; },
      foot: function (o) { var p = V(o.d[0]), L = V(o.d[1]); var t = dot(sub(p, L.p), L.d) / (dot(L.d, L.d) || 1); return add(L.p, mul(L.d, t)); },
      reg: function (o) {
        var A = V(o.d[0]), B = V(o.d[1]), n = o.p.n, prev = A, cur = B;
        for (var i = 2; i <= o.p.k; i++) { var nx = add(cur, rot(sub(cur, prev), 2 * Math.PI / n)); prev = cur; cur = nx; }
        return cur;
      },
      trans: function (o) { var a = V(o.d[0]), b = V(o.d[1]), c = V(o.d[2]); return P(a.x + c.x - b.x, a.y + c.y - b.y); },
      aff: function (o) { var x = 0, y = 0; o.d.forEach(function (id, i) { var q = V(id); x += o.p.w[i] * q.x; y += o.p.w[i] * q.y; }); return P(x, y); },
      incenter: function (o) {
        var A = V(o.d[0]), B = V(o.d[1]), Cc = V(o.d[2]), a = dist(B, Cc), b = dist(A, Cc), c = dist(A, B), s = a + b + c;
        if (s < 1e-12) return null;
        return P((a * A.x + b * B.x + c * Cc.x) / s, (a * A.y + b * B.y + c * Cc.y) / s);
      },
      seg: function (o) { return lv(o, 'seg'); }, line: function (o) { return lv(o, 'line'); },
      ray: function (o) { return lv(o, 'ray'); }, vec: function (o) { return lv(o, 'vec'); },
      par: function (o) { var L = V(o.d[0]), p = V(o.d[1]); return { p: p, d: L.d, kind: 'line' }; },
      perp: function (o) { var L = V(o.d[0]), p = V(o.d[1]); return { p: p, d: perp(L.d), kind: 'line' }; },
      pbis: function (o) { var a = V(o.d[0]), b = V(o.d[1]), d = sub(b, a); if (!len(d)) return null; return { p: mul(add(a, b), 0.5), d: perp(d), kind: 'line' }; },
      abis: function (o) {
        var a = V(o.d[0]), b = V(o.d[1]), c = V(o.d[2]), u = add(norm(sub(a, b)), norm(sub(c, b)));
        if (len(u) < 1e-12) u = perp(sub(a, b));
        return { p: b, d: u, kind: 'line' };
      },
      angcopy: function (o) {
        var Vv = V(o.d[0]), Arm = V(o.d[1]), V2 = V(o.d[2]), RA = V(o.d[3]), RB = V(o.d[4]);
        var uBase = norm(sub(Arm, Vv)), u1 = norm(sub(RA, V2)), u2 = norm(sub(RB, V2));
        if (!len(uBase) || !len(u1) || !len(u2)) return null;
        var theta = Math.atan2(crs(u1, u2), dot(u1, u2));
        var sg = o.p && o.p.sign === 1 ? 1 : -1;
        return { p: Vv, d: rot(uBase, sg * theta), kind: (o.p && o.p.kind) || 'line' };
      },
      circ: function (o) { var c = V(o.d[0]); return { c: c, r: dist(c, V(o.d[1])) }; },
      circR: function (o) { return { c: V(o.d[0]), r: Math.abs(o.p.r) }; },
      circD: function (o) { var a = V(o.d[0]), b = V(o.d[1]); return { c: mul(add(a, b), 0.5), r: dist(a, b) / 2 }; },
      circ3: function (o) {
        var a = V(o.d[0]), b = V(o.d[1]), c = V(o.d[2]);
        var d = 2 * (a.x * (b.y - c.y) + b.x * (c.y - a.y) + c.x * (a.y - b.y));
        if (Math.abs(d) < 1e-12) return null;
        var a2 = dot(a, a), b2 = dot(b, b), c2 = dot(c, c);
        var cc = P((a2 * (b.y - c.y) + b2 * (c.y - a.y) + c2 * (a.y - b.y)) / d, (a2 * (c.x - b.x) + b2 * (a.x - c.x) + c2 * (b.x - a.x)) / d);
        return { c: cc, r: dist(cc, a) };
      },
      incircle: function (o) {
        var A = V(o.d[0]), B = V(o.d[1]), Cc = V(o.d[2]), a = dist(B, Cc), b = dist(A, Cc), c = dist(A, B), s = a + b + c;
        var area = Math.abs(crs(sub(B, A), sub(Cc, A))) / 2;
        if (area < 1e-12) return null;
        return { c: P((a * A.x + b * B.x + c * Cc.x) / s, (a * A.y + b * B.y + c * Cc.y) / s), r: 2 * area / s };
      },
      arc: function (o) {
        var c = V(o.d[0]), a = V(o.d[1]), b = V(o.d[2]);
        var r = dist(c, a); if (!r) return null;
        return { c: c, r: r, a1: Math.atan2(a.y - c.y, a.x - c.x), a2: Math.atan2(b.y - c.y, b.x - c.x) };
      },
      ellipse: function (o) {
        var f1 = V(o.d[0]), f2 = V(o.d[1]), q = V(o.d[2]);
        var a = (dist(q, f1) + dist(q, f2)) / 2, cc = dist(f1, f2) / 2;
        if (a <= cc + 1e-12) return null;
        return { c: mul(add(f1, f2), 0.5), a: a, b: Math.sqrt(a * a - cc * cc), th: Math.atan2(f2.y - f1.y, f2.x - f1.x) };
      },
      poly: function (o) { return { pts: o.d.map(V) }; },
      angmark: function (o) {
        var a = V(o.d[0]), b = V(o.d[1]), c = V(o.d[2]), u = sub(a, b), w = sub(c, b);
        if (!len(u) || !len(w)) return null;
        return { A: a, B: b, C: c, rad: Math.acos(U.clamp(dot(u, w) / (len(u) * len(w)), -1, 1)) };
      },
      segmark: function (o) { return { A: V(o.d[0]), B: V(o.d[1]) }; },
      parmark: function (o) { return { L: V(o.d[0]) }; },
      text: function (o) { return P(o.p.x, o.p.y); },
      arrow: function (o) { return { A: P(o.p.x1, o.p.y1), B: P(o.p.x2, o.p.y2) }; }
    };
    function lv(o, kind) { var a = V(o.d[0]), b = V(o.d[1]); return { p: a, d: sub(b, a), kind: kind }; }
    function recompute() {
      data.objs.forEach(function (o) {
        var ok = o.d.every(function (d) { return by[d] && by[d].v; });
        if (!ok) { o.v = null; return; }
        try { o.v = C[o.t](o); } catch (e) { o.v = null; }
      });
    }
    return { by: by, V: V, recompute: recompute };
  }

  // ---------------- phong cách ----------------
  var STYLES = {
    clean: { name: 'Clean Notes', line: '#1f2937', w: 1.5, aux: '#6b7280', pr: 2.7, pfill: '#111827', font: '"Cambria Math","Times New Roman",serif', fs: 16, italic: true, mark: '#1f2937', fill: '#2563eb', fillA: 0.08, circle: '#1f2937', derivedDash: false },
    textbook: { name: 'Textbook', line: '#000000', w: 1.7, aux: '#000000', pr: 2.3, pfill: '#000000', font: '"Times New Roman",Times,serif', fs: 17, italic: false, mark: '#000000', fill: '#9ca3af', fillA: 0.12, circle: '#000000', derivedDash: false },
    proof: { name: 'Proof', line: '#111827', w: 1.35, aux: '#6b7280', pr: 2.4, pfill: '#111827', font: '"Cambria Math","Times New Roman",serif', fs: 16, italic: true, mark: '#b91c1c', fill: '#b91c1c', fillA: 0.07, circle: '#111827', derivedDash: true },
    colorful: { name: 'Colorful', line: '#1e3a8a', w: 1.7, aux: '#0e7490', pr: 3, pfill: '#be123c', font: '"Segoe UI",Roboto,Arial,sans-serif', fs: 15, italic: true, mark: '#dc2626', fill: '#f59e0b', fillA: 0.16, circle: '#7c3aed', derivedDash: false }
  };

  function create(w, h) {
    return { view: { cx: 0, cy: 0, scale: 40 }, objs: [], nid: 1, style: 'clean', grid: false, axes: false,
      snap: { points: true, mid: true, inter: true, center: true, onobj: true, grid: true } };
  }

  // ---------------- tên ----------------
  var LET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  function taken(data, n) { return data.objs.some(function (o) { return o.n === n; }); }
  function autoName(data, t, pref) {
    var i, n;
    if (pref && !taken(data, pref)) return pref;
    if (PT[t]) { for (i = 0; i < 260; i++) { n = LET[i % 26] + (i >= 26 ? Math.floor(i / 26) : ''); if (!taken(data, n)) return n; } }
    var base = isCT(t) ? '(C' : t === 'line' || t === 'par' || t === 'perp' || t === 'pbis' || t === 'abis' || t === 'ray' ? 'd' : t === 'arc' ? 'cung' : t === 'ellipse' ? '(E' : 'o';
    for (i = 1; i < 999; i++) { n = base === '(C' || base === '(E' ? base + (i > 1 ? i : '') + ')' : base + (i > 1 ? i : ''); if (base === 'd' && i === 1) n = 'd'; if (!taken(data, n)) return n; }
    return base + Date.now();
  }
  function isCT(t) { return !!CI[t]; }

  // ---------------- dựng SVG ----------------
  function render(item, opt) {
    opt = opt || {};
    var data = item.geo, W = item.w, H = item.h, st = STYLES[data.style] || STYLES.clean;
    var M = makeModel(data); M.recompute();
    var vw = data.view;
    function sx(x) { return W / 2 + (x - vw.cx) * vw.scale; }
    function sy(y) { return H / 2 - (y - vw.cy) * vw.scale; }
    function S(p) { return P(sx(p.x), sy(p.y)); }
    var sel = opt.sel || [], hov = opt.hover, pend = opt.pending || [];
    var out = [];
    var f2 = function (v) { return Math.round(v * 100) / 100; };
    if (!opt.transparent) out.push('<rect width="' + W + '" height="' + H + '" fill="' + (opt.bg || 'none') + '"/>');
    // lưới & trục
    if (data.grid || data.axes) {
      var step = niceStep(vw.scale), x0 = vw.cx - W / 2 / vw.scale, x1 = vw.cx + W / 2 / vw.scale, y0 = vw.cy - H / 2 / vw.scale, y1 = vw.cy + H / 2 / vw.scale;
      if (data.grid) {
        var g = [];
        for (var gx = Math.ceil(x0 / step) * step; gx <= x1; gx += step) g.push('M' + f2(sx(gx)) + ' 0V' + H);
        for (var gy = Math.ceil(y0 / step) * step; gy <= y1; gy += step) g.push('M0 ' + f2(sy(gy)) + 'H' + W);
        out.push('<path d="' + g.join('') + '" stroke="#e5e7eb" stroke-width="0.8" fill="none"/>');
      }
      if (data.axes) {
        var ax = sx(0), ay = sy(0), ac = '#475569';
        out.push('<g stroke="' + ac + '" stroke-width="1" fill="' + ac + '"><path d="M0 ' + f2(ay) + 'H' + (W - 2) + 'M' + f2(ax) + ' ' + H + 'V2" fill="none"/>' +
          '<path d="M' + (W - 2) + ' ' + f2(ay) + 'l-8 -3.5v7z M' + f2(ax) + ' 2l-3.5 8h7z" stroke="none"/></g>');
        var tk = [];
        for (var tx = Math.ceil(x0 / step) * step; tx <= x1; tx += step) if (Math.abs(tx) > step / 2) tk.push('<text x="' + f2(sx(tx)) + '" y="' + f2(Math.min(H - 3, Math.max(12, ay + 13))) + '" text-anchor="middle">' + U.num(tx, 3) + '</text>');
        for (var ty = Math.ceil(y0 / step) * step; ty <= y1; ty += step) if (Math.abs(ty) > step / 2) tk.push('<text x="' + f2(Math.max(3, Math.min(W - 20, ax - 5))) + '" y="' + f2(sy(ty) + 4) + '" text-anchor="end">' + U.num(ty, 3) + '</text>');
        out.push('<g font-family="Segoe UI,Arial,sans-serif" font-size="10" fill="#64748b">' + tk.join('') + '<text x="' + f2(ax - 5) + '" y="' + f2(ay + 13) + '" text-anchor="end">O</text></g>');
        out.push('<g font-family=\'' + st.font.replace(/"/g, '') + '\' font-style="italic" font-size="14" fill="#334155"><text x="' + (W - 12) + '" y="' + f2(ay - 7) + '">x</text><text x="' + f2(ax + 7) + '" y="13">y</text></g>');
      }
    }
    function colorOf(o, role) { return o.s.color || (role === 'circle' ? st.circle : role === 'aux' ? st.aux : role === 'mark' ? st.mark : st.line); }
    function dashOf(o, derived) { return (o.s.dash === true || (o.s.dash === undefined && derived && st.derivedDash)) ? ' stroke-dasharray="6 4"' : ''; }
    function hl(o) { return sel.indexOf(o.id) >= 0 || pend.indexOf(o.id) >= 0 ? 2 : (o.id === hov ? 1 : 0); }
    function glow(d, o) {
      var h = hl(o);
      if (!h || opt.exporting) return '';
      return '<path d="' + d + '" stroke="' + (h === 2 ? '#f59e0b' : '#60a5fa') + '" stroke-opacity="0.45" stroke-width="7" fill="none" stroke-linecap="round"/>';
    }
    function lineRange(v) {
      var c = P(vw.cx, vw.cy), dd = dot(v.d, v.d); if (!dd) return null;
      var t0 = dot(sub(c, v.p), v.d) / dd, L = (Math.hypot(W, H) / vw.scale) / Math.sqrt(dd);
      var r = tR(v), a = Math.max(r[0], t0 - L), b = Math.min(r[1], t0 + L);
      return a < b ? [a, b] : null;
    }
    var labels = [];
    var visible = data.objs.filter(function (o) { return o.v && !o.s.hide && !o.aux; });
    // thứ tự vẽ: miền tô -> đường -> ký hiệu -> điểm -> chữ
    var order = { poly: 0, circ: 1, line: 2, mark: 3, arrow: 3, text: 5, point: 4 };
    function cat(o) { return isP(o) ? 'point' : isL(o) ? 'line' : (isC(o) || o.t === 'arc' || o.t === 'ellipse') ? 'circ' : o.t === 'poly' ? 'poly' : o.t === 'text' ? 'text' : o.t === 'arrow' ? 'arrow' : 'mark'; }
    visible.slice().sort(function (a, b) { return order[cat(a)] - order[cat(b)]; }).forEach(function (o) {
      var v = o.v, c, d, ww = (o.s.w || st.w);
      if (o.t === 'poly') {
        d = v.pts.map(function (p, i) { var q = S(p); return (i ? 'L' : 'M') + f2(q.x) + ' ' + f2(q.y); }).join('') + 'Z';
        var fill = o.s.fill ? (o.s.fillColor || st.fill) : 'none';
        out.push(glow(d, o) + '<path d="' + d + '" fill="' + fill + '" fill-opacity="' + (o.s.fill ? (o.s.fillA != null ? o.s.fillA : st.fillA * 2) : 0) + '" stroke="' + colorOf(o) + '" stroke-width="' + ww + '"' + dashOf(o) + ' stroke-linejoin="round"/>');
        if (o.s.showArea) { var cen = P(0, 0); v.pts.forEach(function (p) { cen = add(cen, p); }); cen = S(mul(cen, 1 / v.pts.length)); labels.push({ x: cen.x, y: cen.y, t: 'S = ' + U.exactText(polyArea(v.pts)), size: st.fs - 2, anchor: 'middle', plain: true }); }
        return;
      }
      if (isL(o)) {
        if (!len(v.d)) return;
        var rg = lineRange(v); if (!rg) return;
        var a = S(add(v.p, mul(v.d, rg[0]))), b = S(add(v.p, mul(v.d, rg[1])));
        d = 'M' + f2(a.x) + ' ' + f2(a.y) + 'L' + f2(b.x) + ' ' + f2(b.y);
        var derived = !(o.t === 'seg' || o.t === 'line' || o.t === 'ray' || o.t === 'vec');
        var col = colorOf(o, derived ? 'aux' : '');
        out.push(glow(d, o) + '<path d="' + d + '" stroke="' + col + '" stroke-width="' + ww + '"' + dashOf(o, derived || o.s.auxLine) + ' fill="none" stroke-linecap="round"/>');
        if (o.t === 'vec') out.push(arrowHead(a, b, col, 9 + ww * 2));
        if (o.s.showLen && (o.t === 'seg' || o.t === 'vec')) {
          var m = P((a.x + b.x) / 2, (a.y + b.y) / 2), nn = norm(perp(sub(b, a)));
          if (nn.y > 0) nn = mul(nn, -1);
          labels.push({ x: m.x + nn.x * 11, y: m.y + nn.y * 11 + 4, t: U.exactText(len(v.d)), size: st.fs - 3, anchor: 'middle', plain: true });
        }
        if (o.s.label && (o.t !== 'seg')) { var q = S(add(v.p, mul(v.d, o.t === 'vec' ? 0.5 : U.clamp(0.5, rg[0], rg[1])))); labels.push({ x: q.x + 6, y: q.y - 7, t: o.n, size: st.fs, obj: o }); }
        return;
      }
      if (isC(o)) {
        c = S(v.c);
        var r = v.r * vw.scale;
        d = 'M' + f2(c.x - r) + ' ' + f2(c.y) + 'a' + f2(r) + ' ' + f2(r) + ' 0 1 0 ' + f2(2 * r) + ' 0a' + f2(r) + ' ' + f2(r) + ' 0 1 0 ' + f2(-2 * r) + ' 0';
        out.push(glow(d, o) + '<path d="' + d + '" fill="' + (o.s.fill ? (o.s.fillColor || st.fill) : 'none') + '" fill-opacity="' + (o.s.fill ? (o.s.fillA != null ? o.s.fillA : st.fillA * 2) : 0) + '" stroke="' + colorOf(o, 'circle') + '" stroke-width="' + ww + '"' + dashOf(o) + '/>');
        if (o.s.label) labels.push({ x: c.x + r * 0.72 + 4, y: c.y - r * 0.72 - 4, t: o.n, size: st.fs, obj: o });
        return;
      }
      if (o.t === 'arc') {
        c = S(v.c); var rr = v.r * vw.scale;
        var e = v.a2 - v.a1; while (e < 0) e += 2 * Math.PI;
        var p1 = P(c.x + rr * Math.cos(v.a1), c.y - rr * Math.sin(v.a1)), p2 = P(c.x + rr * Math.cos(v.a2), c.y - rr * Math.sin(v.a2));
        d = 'M' + f2(p1.x) + ' ' + f2(p1.y) + 'A' + f2(rr) + ' ' + f2(rr) + ' 0 ' + (e > Math.PI ? 1 : 0) + ' 0 ' + f2(p2.x) + ' ' + f2(p2.y);
        out.push(glow(d, o) + '<path d="' + d + '" fill="none" stroke="' + colorOf(o, 'circle') + '" stroke-width="' + ww + '"' + dashOf(o) + '/>');
        return;
      }
      if (o.t === 'ellipse') {
        c = S(v.c);
        var rx = v.a * vw.scale, ry = v.b * vw.scale, deg = -v.th * 180 / Math.PI;
        out.push('<ellipse cx="' + f2(c.x) + '" cy="' + f2(c.y) + '" rx="' + f2(rx) + '" ry="' + f2(ry) + '" transform="rotate(' + f2(deg) + ' ' + f2(c.x) + ' ' + f2(c.y) + ')" fill="' + (o.s.fill ? (o.s.fillColor || st.fill) : 'none') + '" fill-opacity="' + (o.s.fill ? st.fillA * 2 : 0) + '" stroke="' + colorOf(o, 'circle') + '" stroke-width="' + ww + '"' + dashOf(o) + (hl(o) && !opt.exporting ? ' filter="drop-shadow(0 0 3px #f59e0b)"' : '') + '/>');
        return;
      }
      if (o.t === 'angmark') { out.push(angleMark(o, v, S, st, colorOf(o, 'mark'), labels, hl(o) && !opt.exporting)); return; }
      if (o.t === 'segmark') { out.push(tickMark(S(v.A), S(v.B), o.p.k || 1, colorOf(o, 'mark'), st.w)); return; }
      if (o.t === 'parmark') {
        var L = v.L, rg2 = lineRange(L); if (!rg2) return;
        var tm = (L.kind === 'seg' || L.kind === 'vec') ? 0.5 : (rg2[0] + rg2[1]) / 2;
        var mp = S(add(L.p, mul(L.d, tm))), dir = norm(sub(S(add(L.p, L.d)), S(L.p)));
        var k = o.p.k || 1, col2 = colorOf(o, 'mark'), sh = [];
        for (var i = 0; i < k; i++) {
          var cpt = add(mp, mul(dir, (i - (k - 1) / 2) * 6 + 2)), bk = sub(cpt, mul(dir, 7)), nrm = perp(dir);
          sh.push('M' + f2(bk.x + nrm.x * 4.5) + ' ' + f2(bk.y + nrm.y * 4.5) + 'L' + f2(cpt.x) + ' ' + f2(cpt.y) + 'L' + f2(bk.x - nrm.x * 4.5) + ' ' + f2(bk.y - nrm.y * 4.5));
        }
        out.push('<path d="' + sh.join('') + '" stroke="' + col2 + '" stroke-width="' + st.w + '" fill="none" stroke-linejoin="round" stroke-linecap="round"/>');
        return;
      }
      if (o.t === 'arrow') {
        var A2 = S(v.A), B2 = S(v.B), col3 = o.s.color || st.mark;
        d = 'M' + f2(A2.x) + ' ' + f2(A2.y) + 'L' + f2(B2.x) + ' ' + f2(B2.y);
        out.push(glow(d, o) + '<path d="' + d + '" stroke="' + col3 + '" stroke-width="' + ww + '"' + dashOf(o) + ' fill="none"/>' + arrowHead(A2, B2, col3, 9 + ww * 2));
        return;
      }
      if (o.t === 'text') {
        var tp = S(v);
        labels.push({ x: tp.x, y: tp.y, t: o.p.text, size: o.s.size || st.fs, color: o.s.color || st.line, obj: o, plain: !o.s.italic, anchor: 'start', isText: true });
        if (hl(o) && !opt.exporting) out.push('<rect x="' + f2(tp.x - 3) + '" y="' + f2(tp.y - (o.s.size || st.fs)) + '" width="' + f2(String(o.p.text).length * (o.s.size || st.fs) * 0.55 + 6) + '" height="' + f2((o.s.size || st.fs) + 6) + '" fill="none" stroke="#f59e0b" stroke-dasharray="3 2"/>');
        return;
      }
      if (isP(o)) {
        var sp = S(v), pr = o.s.size || st.pr;
        if (hl(o) && !opt.exporting) out.push('<circle cx="' + f2(sp.x) + '" cy="' + f2(sp.y) + '" r="' + (pr + 5) + '" fill="' + (hl(o) === 2 ? '#f59e0b' : '#60a5fa') + '" fill-opacity="0.35"/>');
        var free = o.t === 'free' || o.t === 'on';
        out.push('<circle cx="' + f2(sp.x) + '" cy="' + f2(sp.y) + '" r="' + pr + '" fill="' + (o.s.color || st.pfill) + '"' + (free && !opt.exporting && data.style === 'colorful' ? ' stroke="#fff" stroke-width="0.8"' : '') + '/>');
        if (o.s.label !== false) {
          var off = labelOffset(o, M, data, S);
          labels.push({ x: sp.x + off.x, y: sp.y + off.y, t: o.n, size: st.fs, obj: o, anchor: 'middle', mid: true, color: o.s.color && data.style === 'colorful' ? o.s.color : null });
        }
      }
    });
    // nhãn có viền trắng để không bị đè nét
    labels.forEach(function (l) {
      var fam = l.isText ? (l.plain ? '"Segoe UI",Arial,sans-serif' : st.font) : st.font;
      var styleI = (l.plain || !st.italic) ? 'normal' : 'italic';
      var lines = String(l.t).split('\n');
      var baseY = l.mid ? l.y + l.size * 0.35 : l.y;
      lines.forEach(function (ln, i) {
        out.push('<text x="' + f2(l.x) + '" y="' + f2(baseY + i * l.size * 1.25) + '" font-family=\'' + fam.replace(/'/g, '') + '\' font-size="' + l.size + '" font-style="' + styleI + '" text-anchor="' + (l.anchor || 'start') +
          '" fill="' + (l.color || st.line) + '" stroke="#ffffff" stroke-width="3.2" stroke-linejoin="round" paint-order="stroke">' + U.esc(ln) + '</text>');
      });
    });
    // bản nháp khi đang dựng
    if (opt.draft) out.push(opt.draft(S, f2));
    return '<svg xmlns="http://www.w3.org/2000/svg" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '">' + out.join('') + '</svg>';
  }
  function niceStep(scale) {
    var raw = 55 / scale, e = Math.pow(10, Math.floor(Math.log10(raw))), f = raw / e;
    return (f < 1.5 ? 1 : f < 3.5 ? 2 : f < 7.5 ? 5 : 10) * e;
  }
  function arrowHead(a, b, col, size) {
    var ang = Math.atan2(b.y - a.y, b.x - a.x), f = function (v) { return Math.round(v * 100) / 100; };
    return '<path d="M' + f(b.x) + ' ' + f(b.y) + 'L' + f(b.x - size * Math.cos(ang - 0.33)) + ' ' + f(b.y - size * Math.sin(ang - 0.33)) + 'L' + f(b.x - size * Math.cos(ang + 0.33)) + ' ' + f(b.y - size * Math.sin(ang + 0.33)) + 'Z" fill="' + col + '"/>';
  }
  function tickMark(a, b, k, col, w) {
    var m = P((a.x + b.x) / 2, (a.y + b.y) / 2), u = norm(sub(b, a)), n = perp(u), f = function (v) { return Math.round(v * 100) / 100; }, d = '';
    for (var i = 0; i < k; i++) {
      var c = add(m, mul(u, (i - (k - 1) / 2) * 4.5));
      d += 'M' + f(c.x - n.x * 6 - u.x * 1.5) + ' ' + f(c.y - n.y * 6 - u.y * 1.5) + 'L' + f(c.x + n.x * 6 + u.x * 1.5) + ' ' + f(c.y + n.y * 6 + u.y * 1.5);
    }
    return '<path d="' + d + '" stroke="' + col + '" stroke-width="' + (w * 1.05) + '" fill="none" stroke-linecap="round"/>';
  }
  function angleMark(o, v, S, st, col, labels, hi) {
    var B = S(v.B), A = S(v.A), C = S(v.C), f = function (q) { return Math.round(q * 100) / 100; };
    var u1 = norm(sub(A, B)), u2 = norm(sub(C, B));
    var right = o.p.right || Math.abs(v.rad - Math.PI / 2) < 1e-9;
    var out = '', R = o.p.r || 16, k = o.p.k || 1;
    var a1 = Math.atan2(u1.y, u1.x), a2 = Math.atan2(u2.y, u2.x), d = a2 - a1;
    while (d <= -Math.PI) d += 2 * Math.PI; while (d > Math.PI) d -= 2 * Math.PI;
    if (right) {
      var s = Math.min(12, R * 0.75);
      out += '<path d="M' + f(B.x + u1.x * s) + ' ' + f(B.y + u1.y * s) + 'L' + f(B.x + (u1.x + u2.x) * s) + ' ' + f(B.y + (u1.y + u2.y) * s) + 'L' + f(B.x + u2.x * s) + ' ' + f(B.y + u2.y * s) + '" fill="' + (o.s.fill ? col : 'none') + '" fill-opacity="0.15" stroke="' + col + '" stroke-width="' + st.w * 0.9 + '"/>';
    } else {
      var sweep = d > 0 ? 1 : 0;
      if (o.s.fill) out += '<path d="M' + f(B.x) + ' ' + f(B.y) + 'L' + f(B.x + u1.x * R) + ' ' + f(B.y + u1.y * R) + 'A' + R + ' ' + R + ' 0 0 ' + sweep + ' ' + f(B.x + u2.x * R) + ' ' + f(B.y + u2.y * R) + 'Z" fill="' + col + '" fill-opacity="0.15" stroke="none"/>';
      for (var i = 0; i < k; i++) {
        var r = R + i * 3.6;
        out += '<path d="M' + f(B.x + u1.x * r) + ' ' + f(B.y + u1.y * r) + 'A' + f(r) + ' ' + f(r) + ' 0 0 ' + sweep + ' ' + f(B.x + u2.x * r) + ' ' + f(B.y + u2.y * r) + '" fill="none" stroke="' + col + '" stroke-width="' + st.w * 0.9 + '"/>';
      }
    }
    if (hi) out += '<circle cx="' + f(B.x) + '" cy="' + f(B.y) + '" r="' + (R + 4) + '" fill="#f59e0b" fill-opacity="0.12"/>';
    if (o.s.showDeg) {
      var mid = a1 + d / 2, rr = R + 4 + k * 3.6 + 10;
      labels.push({ x: B.x + Math.cos(mid) * rr, y: B.y + Math.sin(mid) * rr + 4, t: U.num(v.rad * 180 / Math.PI, o.p.dp != null ? o.p.dp : 1) + '°', size: st.fs - 3, anchor: 'middle', plain: true });
    }
    return out;
  }
  function polyArea(pts) { var s = 0; for (var i = 0; i < pts.length; i++) { var a = pts[i], b = pts[(i + 1) % pts.length]; s += a.x * b.y - b.x * a.y; } return Math.abs(s) / 2; }

  // vị trí nhãn điểm: tránh các nét nối với điểm
  function labelOffset(o, M, data, S) {
    if (o.s.lab) return P(o.s.lab[0], o.s.lab[1]);
    var p = o.v, dirs = [];
    data.objs.forEach(function (q) {
      if (!q.v || q.s.hide || q.aux) return;
      if ((isL(q) || q.t === 'poly') && q.d.indexOf(o.id) >= 0) {
        q.d.forEach(function (id) { if (id !== o.id && M.by[id] && M.by[id].v && isP(M.by[id])) dirs.push(norm(sub(M.by[id].v, p))); });
        if (isL(q) && q.t !== 'seg' && q.t !== 'vec') { dirs.push(norm(q.v.d)); dirs.push(mul(norm(q.v.d), -1)); }
      } else if (isL(q) && q.d.length && q.v && q.v.d) {
        // điểm nằm trên đường (vd. chân đường cao)
        var t = dot(sub(p, q.v.p), q.v.d) / (dot(q.v.d, q.v.d) || 1), foot = add(q.v.p, mul(q.v.d, t));
        if (dist(foot, p) < 1e-7 && inR(t, tR(q.v))) { dirs.push(norm(q.v.d)); dirs.push(mul(norm(q.v.d), -1)); }
      } else if ((isC(q)) && Math.abs(dist(p, q.v.c) - q.v.r) < 1e-7) {
        dirs.push(norm(sub(q.v.c, p)));
      }
    });
    if (o.t === 'on' && M.by[o.d[0]]) { var b = M.by[o.d[0]]; if (isC(b)) dirs.push(norm(sub(b.v.c, p))); }
    var best = P(0.7, 0.7), bestScore = -Infinity;
    for (var i = 0; i < 16; i++) {
      var a = i * Math.PI / 8, u = P(Math.cos(a), Math.sin(a)), sc = 0;
      dirs.forEach(function (d) { var c = dot(u, d); sc -= Math.max(0, c + 0.25) * 2; });
      sc += u.y * 0.15;
      if (sc > bestScore) { bestScore = sc; best = u; }
    }
    // u theo toạ độ toán học -> màn hình (y ngược)
    return P(best.x * 12, -best.y * 12);
  }

  // =================================================================
  // Bộ điều khiển tương tác (khi khung hình được kích hoạt)
  // =================================================================
  var TOOLS = [
    { g: 'Điểm', items: [
      ['move', 'Chọn / kéo thả', 'M5 3l12 8-5 1 3 6-2 1-3-6-4 4z', 'Kéo điểm, kéo nhãn tên, kéo hình. Kéo nền để dời, cuộn để phóng to. Shift+bấm để chọn nhiều.'],
      ['rotate', 'Xoay hình quanh tâm', 'ROT', 'Bấm vào một đỉnh (hoặc cạnh) và kéo để xoay toàn bộ hình giữ nguyên kích thước.'],
      ['point', 'Điểm (tự do / trên hình / giao điểm)', 'C', 'Bấm để đặt điểm. Bấm lên đường thẳng, đường tròn để đặt điểm trên hình; bấm gần chỗ giao nhau để lấy giao điểm.'],
      ['mid', 'Trung điểm', 'MID', 'Bấm trực tiếp vào đoạn thẳng, cạnh đa giác hoặc chọn 2 điểm để xác định trung điểm.'],
      ['inter', 'Giao điểm', 'X', 'Chọn 2 đường (thẳng, tròn, cung).'],
      ['center', 'Tâm đường tròn', 'CEN', 'Chọn một đường tròn hoặc cung tròn.']] },
    { g: 'Đường', items: [
      ['seg', 'Đoạn thẳng', 'SEG', 'Chọn 2 điểm.'], ['line', 'Đường thẳng', 'LINE', 'Chọn 2 điểm.'], ['ray', 'Tia', 'RAY', 'Chọn gốc rồi 1 điểm.'], ['vec', 'Vectơ', 'VEC', 'Chọn điểm đầu, điểm cuối.'],
      ['par', 'Đường song song', 'PAR', 'Chọn một đường thẳng và một điểm.'], ['perp', 'Đường vuông góc', 'PERP', 'Chọn một đường thẳng và một điểm.'],
      ['pbis', 'Đường trung trực', 'PBIS', 'Chọn 2 điểm hoặc một đoạn thẳng.'], ['abis', 'Đường phân giác', 'ABIS', 'Chọn 3 điểm A, O, B (phân giác góc AOB).'],
      ['alt', 'Đường cao', 'ALT', 'Chọn đỉnh rồi cạnh đối diện (đoạn thẳng hoặc 2 điểm).'], ['med', 'Trung tuyến', 'MED', 'Chọn đỉnh rồi cạnh đối diện (đoạn thẳng hoặc 2 điểm).']] },
    { g: 'Tròn', items: [
      ['circ', 'Đường tròn tâm – điểm', 'CIRC', 'Chọn tâm rồi 1 điểm trên đường tròn.'], ['circR', 'Đường tròn tâm – bán kính', 'CIRCR', 'Chọn tâm rồi nhập bán kính.'],
      ['circ3', 'Đường tròn qua 3 điểm', 'CIRC3', 'Chọn 3 điểm.'], ['circD', 'Đường tròn đường kính', 'CIRCD', 'Chọn 2 đầu mút đường kính.'],
      ['circum', 'Đường tròn ngoại tiếp', 'CUM', 'Chọn 3 đỉnh tam giác (tạo cả tâm O).'], ['incircle', 'Đường tròn nội tiếp', 'INC', 'Chọn 3 đỉnh tam giác (tạo cả tâm I).'],
      ['arc', 'Cung tròn', 'ARC', 'Chọn tâm, điểm đầu, điểm cuối (ngược chiều kim đồng hồ).'], ['ellipse', 'Elip', 'ELL', 'Chọn 2 tiêu điểm và 1 điểm trên elip.']] },
    { g: 'Đa giác', items: [
      ['tri', 'Tam giác', 'TRI', 'Chọn 3 đỉnh.'], ['rtri', 'Tam giác vuông', 'RTRI', 'Chọn đỉnh góc vuông A, đỉnh B, rồi bấm vị trí C (luôn vuông tại A).'],
      ['itri', 'Tam giác cân', 'ITRI', 'Chọn 2 đỉnh đáy B, C rồi bấm vị trí đỉnh A (luôn cân tại A).'], ['etri', 'Tam giác đều', 'ETRI', 'Chọn 2 đỉnh.'],
      ['quad', 'Tứ giác', 'QUAD', 'Chọn 4 đỉnh.'], ['pgram', 'Hình bình hành', 'PGRAM', 'Chọn 3 đỉnh A, B, C (D tự dựng).'],
      ['rect', 'Hình chữ nhật', 'RECT', 'Chọn A, B rồi bấm vị trí C.'], ['rhomb', 'Hình thoi', 'RHOMB', 'Chọn A, B rồi bấm vị trí D.'],
      ['square', 'Hình vuông', 'SQ', 'Chọn 2 đỉnh kề nhau.'], ['trap', 'Hình thang', 'TRAP', 'Chọn A, B, C rồi bấm vị trí D (CD ∥ AB).'],
      ['poly', 'Đa giác tùy ý', 'POLY', 'Bấm các đỉnh, bấm lại đỉnh đầu để khép kín.'], ['regpoly', 'Đa giác đều', 'REG', 'Chọn 2 đỉnh kề rồi nhập số cạnh.']] },
    { g: 'Ký hiệu', items: [
      ['angmark', 'Đánh dấu góc', 'ANG', 'Chọn 3 điểm A, O, B. Số cung (1–3) chọn ở bảng bên phải.'], ['angdeg', 'Số đo góc', 'DEG', 'Chọn 3 điểm A, O, B.'],
      ['rightmark', 'Ký hiệu góc vuông', 'RIGHT', 'Chọn 3 điểm A, O, B.'], ['segmark', 'Đoạn bằng nhau', 'TICK', 'Chọn đoạn thẳng (hoặc 2 điểm). Số gạch chọn ở bảng bên phải.'],
      ['parmark', 'Ký hiệu song song', 'PARM', 'Chọn đường thẳng/đoạn thẳng. Số mũi tên chọn ở bảng bên phải.'], ['len', 'Hiện độ dài', 'LEN', 'Chọn đoạn thẳng.'],
      ['fill', 'Tô màu miền', 'FILL', 'Chọn đa giác hoặc đường tròn.']] },
    { g: 'Khác', items: [
      ['text', 'Chữ / chú thích', 'TXT', 'Bấm vào vị trí để ghi chữ.'], ['arrow', 'Mũi tên chú thích', 'ARR', 'Bấm điểm đầu và điểm cuối.'],
      ['del', 'Xoá', 'DEL', 'Bấm vào đối tượng để xoá (kèm các đối tượng phụ thuộc).']] }
  ];
  var ICONS = {
    move: '<path d="M6 3l11 8-5 1 3 6-2 1-3-6-4 4z" fill="currentColor"/>',
    rotate: '<path d="M19 9a7 7 0 1 0-1.5 8.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M19.5 4.5v5h-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
    point: '<circle cx="12" cy="12" r="3.6" fill="currentColor"/><text x="15.5" y="8" font-size="7" font-style="italic" fill="currentColor">A</text>',
    mid: '<path d="M3 18L21 6" stroke="currentColor" stroke-width="1.5"/><circle cx="3.5" cy="17.7" r="1.8" fill="currentColor"/><circle cx="20.5" cy="6.3" r="1.8" fill="currentColor"/><circle cx="12" cy="12" r="2.8" fill="#b91c1c"/>',
    inter: '<path d="M3 20L21 4M3 6l18 12" stroke="currentColor" stroke-width="1.5"/><circle cx="12" cy="12" r="2.8" fill="#b91c1c"/>',
    center: '<circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="12" cy="12" r="2.6" fill="#b91c1c"/>',
    seg: '<path d="M4 18L20 6" stroke="currentColor" stroke-width="1.8"/><circle cx="4" cy="18" r="2.2" fill="currentColor"/><circle cx="20" cy="6" r="2.2" fill="currentColor"/>',
    line: '<path d="M1 21L23 3" stroke="currentColor" stroke-width="1.8"/><circle cx="8" cy="15.3" r="2" fill="currentColor"/><circle cx="16" cy="8.7" r="2" fill="currentColor"/>',
    ray: '<path d="M4 18L23 3" stroke="currentColor" stroke-width="1.8"/><circle cx="4" cy="18" r="2.2" fill="currentColor"/>',
    vec: '<path d="M4 19L18 7" stroke="currentColor" stroke-width="1.8"/><path d="M20.5 5l-7.5 1.5 5 5z" fill="currentColor"/>',
    par: '<path d="M2 15L15 3M9 21L22 9" stroke="currentColor" stroke-width="1.8"/><path d="M7 9.5l2-1 0 2.2M14 15.5l2-1 0 2.2" stroke="currentColor" fill="none"/>',
    perp: '<path d="M3 19h18M11 19V3" stroke="currentColor" stroke-width="1.8"/><path d="M11 15h4v4" stroke="currentColor" fill="none"/>',
    pbis: '<path d="M3 16h18" stroke="currentColor" stroke-width="1.4"/><path d="M12 3v18" stroke="currentColor" stroke-width="1.8"/><path d="M6.5 14.5v3M17.5 14.5v3" stroke="currentColor"/>',
    abis: '<path d="M3 20h18M3 20L17 5" stroke="currentColor" stroke-width="1.5"/><path d="M3 20l19-8" stroke="currentColor" stroke-width="1.8" stroke-dasharray="3 2"/>',
    alt: '<path d="M12 3L3 20h18z" stroke="currentColor" stroke-width="1.4" fill="none"/><path d="M12 3v17" stroke="currentColor" stroke-width="1.8"/><path d="M12 17h3v3" stroke="currentColor" fill="none"/>',
    med: '<path d="M8 3L3 20h18z" stroke="currentColor" stroke-width="1.4" fill="none"/><path d="M8 3l4 17" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="20" r="2" fill="#b91c1c"/>',
    circ: '<circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="12" r="1.8" fill="currentColor"/><circle cx="20.5" cy="12" r="1.8" fill="currentColor"/>',
    circR: '<circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M12 12h8.5" stroke="currentColor"/><text x="13" y="10.5" font-size="6.5" font-style="italic" fill="currentColor">r</text>',
    circ3: '<circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="4.5" cy="8" r="1.8" fill="currentColor"/><circle cx="19.5" cy="8" r="1.8" fill="currentColor"/><circle cx="12" cy="20.5" r="1.8" fill="currentColor"/>',
    circD: '<circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M3.5 12h17" stroke="currentColor" stroke-width="1.4"/><circle cx="3.5" cy="12" r="1.8" fill="currentColor"/><circle cx="20.5" cy="12" r="1.8" fill="currentColor"/>',
    circum: '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M12 3L4.2 16.5h15.6z" fill="none" stroke="currentColor" stroke-width="1.3"/>',
    incircle: '<path d="M12 2L2 20h20z" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="12" cy="14" r="5.3" fill="none" stroke="currentColor" stroke-width="1.5"/>',
    arc: '<path d="M4 16A9 9 0 0 1 20 16" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="18" r="1.6" fill="currentColor"/>',
    ellipse: '<ellipse cx="12" cy="12" rx="10" ry="6" fill="none" stroke="currentColor" stroke-width="1.7"/>',
    tri: '<path d="M12 3L3 20h18z" fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-width="1.6"/>',
    rtri: '<path d="M4 4v16h16z" fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-width="1.6"/><path d="M4 16h4v4" stroke="currentColor" fill="none"/>',
    itri: '<path d="M12 3L5 20h14z" fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-width="1.6"/><path d="M7.5 11l2 1M16.5 11l-2 1" stroke="currentColor"/>',
    etri: '<path d="M12 3.5L3 19h18z" fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-width="1.6"/><text x="9" y="16" font-size="6" fill="currentColor">60°</text>',
    quad: '<path d="M4 18L6 6l13-2 2 13z" fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-width="1.6"/>',
    pgram: '<path d="M3 18L8 6h13l-5 12z" fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-width="1.6"/>',
    rect: '<rect x="3" y="6" width="18" height="12" fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-width="1.6"/>',
    rhomb: '<path d="M12 3l8 9-8 9-8-9z" fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-width="1.6"/>',
    square: '<rect x="4" y="4" width="16" height="16" fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-width="1.6"/>',
    trap: '<path d="M3 19L7 6h10l4 13z" fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-width="1.6"/>',
    poly: '<path d="M4 18L6 7l7-4 8 6-3 10z" fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-width="1.6"/>',
    regpoly: '<path d="M12 3l8 6-3 10H7L4 9z" fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-width="1.6"/>',
    angmark: '<path d="M3 20h18M3 20L16 5" stroke="currentColor" stroke-width="1.5"/><path d="M11 20a8 8 0 0 0-2.5-6M14 20a11 11 0 0 0-3.5-8.3" stroke="#b91c1c" fill="none" stroke-width="1.4"/>',
    angdeg: '<path d="M3 20h18M3 20L16 5" stroke="currentColor" stroke-width="1.5"/><path d="M10 20a7 7 0 0 0-2.2-5.2" stroke="#b91c1c" fill="none" stroke-width="1.4"/><text x="11" y="15" font-size="6.5" fill="#b91c1c">45°</text>',
    rightmark: '<path d="M4 20h17M4 20V3" stroke="currentColor" stroke-width="1.5"/><path d="M4 14h6v6" stroke="#b91c1c" fill="none" stroke-width="1.6"/>',
    segmark: '<path d="M3 18L21 6" stroke="currentColor" stroke-width="1.5"/><path d="M9 10l3 5M11.5 8.5l3 5" stroke="#b91c1c" stroke-width="1.6"/>',
    parmark: '<path d="M2 18L22 6" stroke="currentColor" stroke-width="1.5"/><path d="M9 11.5l4-1.6-1.8 3.9" stroke="#b91c1c" fill="none" stroke-width="1.6"/>',
    len: '<path d="M3 17h18M3 13v8M21 13v8" stroke="currentColor" stroke-width="1.5"/><text x="7" y="10" font-size="7" fill="#b91c1c">2,5</text>',
    fill: '<path d="M4 18L7 6l12 3-2 9z" fill="#2563eb" fill-opacity=".35" stroke="currentColor" stroke-width="1.5"/>',
    text: '<text x="3" y="17" font-size="14" font-family="serif" font-style="italic" fill="currentColor">Aa</text>',
    arrow: '<path d="M4 19L18 6" stroke="currentColor" stroke-width="1.6"/><path d="M20 4l-7 1.6 5 5z" fill="currentColor"/>',
    del: '<path d="M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13" stroke="currentColor" stroke-width="1.6" fill="none"/>'
  };
  function toolInfo(id) { for (var i = 0; i < TOOLS.length; i++) for (var j = 0; j < TOOLS[i].items.length; j++) if (TOOLS[i].items[j][0] === id) return TOOLS[i].items[j]; return null; }

  var CROSS_CURSOR = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='30' height='30'%3E%3Cg fill='none' stroke-linecap='round'%3E%3Cpath d='M15 2v8M15 20v8M2 15h8M20 15h8' stroke='white' stroke-width='5'/%3E%3Cpath d='M15 2v8M15 20v8M2 15h8M20 15h8' stroke='%231f2937' stroke-width='2'/%3E%3Ccircle cx='15' cy='15' r='3.2' stroke='white' stroke-width='4'/%3E%3Ccircle cx='15' cy='15' r='3.2' stroke='%239f1239' stroke-width='2'/%3E%3C/g%3E%3C/svg%3E\") 15 15, crosshair";
  function Controller(item, el, app) {
    var self = this, data = item.geo;
    this.tool = 'move'; this.pending = []; this.sel = []; this.hover = null; this.k = 1; this.mouse = null;
    var M = null;
    function model() { M = makeModel(data); M.recompute(); return M; }
    model();
    var vw = data.view;
    function W() { return item.w; } function H() { return item.h; }
    function sx(x) { return W() / 2 + (x - vw.cx) * vw.scale; }
    function sy(y) { return H() / 2 - (y - vw.cy) * vw.scale; }
    function wx(px) { return vw.cx + (px - W() / 2) / vw.scale; }
    function wy(py) { return vw.cy - (py - H() / 2) / vw.scale; }
    function S(p) { return P(sx(p.x), sy(p.y)); }
    function add2(t, d, p, s, n) {
      var o = { id: 'g' + (data.nid++), t: t, d: d || [], p: p || {}, s: s || {}, n: n || autoName(data, t) };
      data.objs.push(o); model();
      return o;
    }
    this.redraw = function () {
      vw = data.view;
      var draftFn = null;
      var noGhost = { move: 1, rotate: 1, text: 1, fill: 1, del: 1, len: 1 };
      if (self.mouse && !drag && !noGhost[self.tool]) {
        var pk = peek(self.mouse), g = pk ? S(pk.p) : self.mouse;
        var pts = self.pending.map(function (id) { return M.by[id] && M.by[id].v ? S(M.by[id].v) : null; }).filter(Boolean);
        if (self.tool === 'arrow' && self.arrowStart) pts = [S(self.arrowStart)];
        var t = self.tool, KC = { pt: '#f59e0b', inter: '#dc2626', mid: '#16a34a', center: '#7c3aed', on: '#2563eb', grid: '#0891b2', free: '#57534e' };
        draftFn = function (S2, f2) {
          var o = [], dash = ' stroke="#9f1239" stroke-opacity=".75" stroke-width="1.5" stroke-dasharray="6 5" fill="none"';
          if (pts.length) {
            if (t === 'circ' && pts.length === 1) o.push('<circle cx="' + f2(pts[0].x) + '" cy="' + f2(pts[0].y) + '" r="' + f2(dist(pts[0], g)) + '"' + dash + '/>');
            else if (t === 'circD' && pts.length === 1) { var c = mul(add(pts[0], g), 0.5); o.push('<circle cx="' + f2(c.x) + '" cy="' + f2(c.y) + '" r="' + f2(dist(pts[0], g) / 2) + '"' + dash + '/>'); }
            else {
              var closeZ = (pts.length >= 2 && (t === 'tri' || t === 'alt' || t === 'med' || t === 'quad' || t === 'poly')) ? 'Z' : '';
              o.push('<path d="' + pts.map(function (p, i) { return (i ? 'L' : 'M') + f2(p.x) + ' ' + f2(p.y); }).join('') + 'L' + f2(g.x) + ' ' + f2(g.y) + closeZ + '"' + dash + '/>');
            }
          }
          if (pk) {
            var col = KC[pk.kind] || '#57534e';
            o.push('<circle cx="' + f2(g.x) + '" cy="' + f2(g.y) + '" r="' + (pk.kind === 'free' ? 3.5 : 7.5) + '" fill="' + col + '" fill-opacity=".18" stroke="' + col + '" stroke-width="1.6"/>');
            if (pk.label) {
              var tw = pk.label.length * 6.6 + 12, lx = g.x + 12, ly = g.y - 26;
              o.push('<g font-family="Segoe UI,Roboto,Arial,sans-serif" font-size="11.5"><rect x="' + f2(lx) + '" y="' + f2(ly) + '" width="' + f2(tw) + '" height="18" rx="9" fill="' + col + '"/><text x="' + f2(lx + tw / 2) + '" y="' + f2(ly + 12.8) + '" text-anchor="middle" fill="#fff">' + U.esc(pk.label) + '</text></g>');
            }
          }
          return o.join('');
        };
      }
      el.innerHTML = render(item, { sel: self.sel, hover: self.hover, pending: self.pending, draft: draftFn });
    };
    // ---------- chạm ----------
    function segDist(p, a, b) { var ab = sub(b, a), t = U.clamp(dot(sub(p, a), ab) / (dot(ab, ab) || 1), 0, 1); return dist(p, add(a, mul(ab, t))); }
    function lineRange(v) {
      var c = P(vw.cx, vw.cy), dd = dot(v.d, v.d); if (!dd) return null;
      var t0 = dot(sub(c, v.p), v.d) / dd, L = (Math.hypot(W(), H()) / vw.scale) / Math.sqrt(dd), r = tR(v);
      var a = Math.max(r[0], t0 - L), b = Math.min(r[1], t0 + L);
      return a < b ? [a, b] : null;
    }
    function hit(o, s) {
      var v = o.v; if (!v || o.s.hide || o.aux) return Infinity;
      if (isP(o)) return dist(s, S(v));
      if (isL(o)) { var rg = lineRange(v); return rg ? segDist(s, S(add(v.p, mul(v.d, rg[0]))), S(add(v.p, mul(v.d, rg[1])))) : Infinity; }
      if (isC(o)) return Math.abs(dist(s, S(v.c)) - v.r * vw.scale);
      if (o.t === 'arc') { var w = P(wx(s.x), wy(s.y)), a = Math.atan2(w.y - v.c.y, w.x - v.c.x); return angIn(a, v.a1, v.a2) ? Math.abs(dist(s, S(v.c)) - v.r * vw.scale) : Infinity; }
      if (o.t === 'ellipse') { var w2 = P(wx(s.x), wy(s.y)); var e = Math.abs(dist(w2, add(v.c, rot(P(v.a, 0), v.th))) * 0); var f1 = add(v.c, rot(P(-Math.sqrt(v.a * v.a - v.b * v.b), 0), v.th)), f2 = add(v.c, rot(P(Math.sqrt(v.a * v.a - v.b * v.b), 0), v.th)); return Math.abs(dist(w2, f1) + dist(w2, f2) - 2 * v.a) * vw.scale / 2 + e; }
      if (o.t === 'poly') { var b = Infinity; for (var i = 0; i < v.pts.length; i++) b = Math.min(b, segDist(s, S(v.pts[i]), S(v.pts[(i + 1) % v.pts.length]))); if (b > 6 && inPoly(s, v.pts.map(S))) b = 8; return b; }
      if (o.t === 'angmark') return dist(s, S(v.B)) < 26 ? 7 : Infinity;
      if (o.t === 'segmark') return dist(s, mul(add(S(v.A), S(v.B)), 0.5)) < 9 ? 5 : Infinity;
      if (o.t === 'parmark') return Infinity;
      if (o.t === 'text') { var tp = S(v), fs = o.s.size || 16; return (s.x >= tp.x - 3 && s.x <= tp.x + String(o.p.text).length * fs * 0.55 + 4 && s.y >= tp.y - fs && s.y <= tp.y + 5) ? 2 : Infinity; }
      if (o.t === 'arrow') return segDist(s, S(v.A), S(v.B));
      return Infinity;
    }
    function inPoly(p, pts) { var c = false; for (var i = 0, j = pts.length - 1; i < pts.length; j = i++) { if (((pts[i].y > p.y) !== (pts[j].y > p.y)) && (p.x < (pts[j].x - pts[i].x) * (p.y - pts[i].y) / (pts[j].y - pts[i].y) + pts[i].x)) c = !c; } return c; }
    function pick(s, filter, tol) {
      tol = tol || 9;
      var best = null, bd = tol;
      data.objs.forEach(function (o) { if (isP(o) && (!filter || filter(o))) { var d = hit(o, s); if (d <= bd + 1) { bd = d - 1; best = o; } } });
      if (best) return best;
      bd = tol;
      for (var i = data.objs.length - 1; i >= 0; i--) {
        var o = data.objs[i];
        if (isP(o) || (filter && !filter(o))) continue;
        var d2 = hit(o, s);
        if (d2 < bd) { bd = d2; best = o; }
      }
      return best;
    }
    function curvesNear(s) { return data.objs.filter(function (o) { return isCurve(o) && hit(o, s) < 9; }); }
    function gridSnap(w) {
      if (!data.snap.grid || !(data.grid || data.axes)) return w;
      var st = niceStep(vw.scale) / 2, gx = Math.round(w.x / st) * st, gy = Math.round(w.y / st) * st;
      if (Math.abs(sx(gx) - sx(w.x)) < 8 && Math.abs(sy(gy) - sy(w.y)) < 8) return P(gx, gy);
      return w;
    }
    function param(o, w) {
      var v = o.v;
      if (isL(o)) return dot(sub(w, v.p), v.d) / (dot(v.d, v.d) || 1);
      return Math.atan2(w.y - v.c.y, w.x - v.c.x);
    }
    // Lấy điểm tại vị trí bấm: điểm sẵn có / giao điểm / trung điểm / tâm / điểm trên hình / điểm tự do
    function getPoint(s, opts) {
      opts = opts || {};
      var sn = data.snap;
      if (sn.points) { var h = pick(s, function (o) { return !!isP(o); }); if (h) return h; }
      var near = curvesNear(s);
      if (sn.inter && near.length >= 2) {
        for (var i = 0; i < near.length; i++) for (var j = i + 1; j < near.length; j++) {
          var l = sortPts(interAll(near[i], near[j]));
          for (var k = 0; k < l.length; k++) if (dist(S(l[k]), s) < 12) return add2('inter', [near[i].id, near[j].id], { k: k });
        }
      }
      if (sn.mid) {
        function midReuse(aId, bId) {
          var exM = data.objs.filter(function (q) { return q.t === 'mid' && !q.s.hide && ((q.d[0] === aId && q.d[1] === bId) || (q.d[0] === bId && q.d[1] === aId)); })[0];
          return exM || add2('mid', [aId, bId]);
        }
        var segs = data.objs.filter(function (o) { return (o.t === 'seg' || o.t === 'vec') && o.v && !o.s.hide; });
        for (var m = 0; m < segs.length; m++) { var mp = mul(add(segs[m].v.p, add(segs[m].v.p, segs[m].v.d)), 0.5); if (dist(S(mp), s) < 9) return midReuse(segs[m].d[0], segs[m].d[1]); }
        var polys = data.objs.filter(function (o) { return o.t === 'poly' && o.v && !o.s.hide; });
        for (var pe = 0; pe < polys.length; pe++) {
          var po = polys[pe], ppts = po.v.pts || [];
          for (var ei = 0; ei < po.d.length; ei++) {
            var pmid = mul(add(ppts[ei], ppts[(ei + 1) % po.d.length]), 0.5);
            if (dist(S(pmid), s) < 9) return midReuse(po.d[ei], po.d[(ei + 1) % po.d.length]);
          }
        }
      }
      if (sn.center) {
        var cs = data.objs.filter(function (o) { return (isC(o) || o.t === 'arc') && o.v && !o.s.hide; });
        for (var c = 0; c < cs.length; c++) {
          if (dist(S(cs[c].v.c), s) < 9) {
            var ex = data.objs.filter(function (q) { return isP(q) && q.v && dist(q.v, cs[c].v.c) < 1e-9; })[0];
            return ex || add2('center', [cs[c].id], {}, {}, autoName(data, 'center', cs[c].t === 'incircle' ? 'I' : 'O'));
          }
        }
      }
      if (sn.onobj && near.length && !opts.free) { var o = near[0]; return add2('on', [o.id], { t: param(o, P(wx(s.x), wy(s.y))) }); }
      var w = gridSnap(P(wx(s.x), wy(s.y)));
      return add2('free', [], { x: +w.x.toPrecision(12), y: +w.y.toPrecision(12) });
    }
    // Xem trước điểm sẽ được lấy (không tạo đối tượng)
    function peek(s) {
      var sn = data.snap;
      if (sn.points) { var h = pick(s, function (o) { return !!isP(o); }); if (h && h.v) return { p: h.v, kind: 'pt', label: 'Điểm ' + h.n }; }
      var near = curvesNear(s);
      if (sn.inter && near.length >= 2) {
        for (var i = 0; i < near.length; i++) for (var j = i + 1; j < near.length; j++) {
          var l = sortPts(interAll(near[i], near[j]));
          for (var k = 0; k < l.length; k++) if (dist(S(l[k]), s) < 12) return { p: l[k], kind: 'inter', label: 'Giao điểm' };
        }
      }
      if (sn.mid) {
        var segs = data.objs.filter(function (o) { return (o.t === 'seg' || o.t === 'vec') && o.v && !o.s.hide && !o.aux; });
        for (var m = 0; m < segs.length; m++) { var mp = mul(add(segs[m].v.p, add(segs[m].v.p, segs[m].v.d)), 0.5); if (dist(S(mp), s) < 9) return { p: mp, kind: 'mid', label: 'Trung điểm' }; }
        var polys = data.objs.filter(function (o) { return o.t === 'poly' && o.v && !o.s.hide; });
        for (var pe = 0; pe < polys.length; pe++) {
          var ppts = polys[pe].v.pts || [];
          for (var ei = 0; ei < ppts.length; ei++) {
            var pmid = mul(add(ppts[ei], ppts[(ei + 1) % ppts.length]), 0.5);
            if (dist(S(pmid), s) < 9) return { p: pmid, kind: 'mid', label: 'Trung điểm' };
          }
        }
      }
      if (sn.center) {
        var cs = data.objs.filter(function (o) { return (isC(o) || o.t === 'arc') && o.v && !o.s.hide; });
        for (var c = 0; c < cs.length; c++) if (dist(S(cs[c].v.c), s) < 9) return { p: cs[c].v.c, kind: 'center', label: 'Tâm' };
      }
      var w = P(wx(s.x), wy(s.y));
      if (sn.onobj && near.length) {
        var o = near[0], v = o.v;
        if (isL(o)) { var r = tR(v), tt = U.clamp(param(o, w), r[0], r[1]); return { p: add(v.p, mul(v.d, tt)), kind: 'on', label: o.t === 'seg' ? 'Trên đoạn' : 'Trên đường thẳng' }; }
        if (isC(o) || o.t === 'arc') { var a = Math.atan2(w.y - v.c.y, w.x - v.c.x); return { p: add(v.c, P(v.r * Math.cos(a), v.r * Math.sin(a))), kind: 'on', label: 'Trên đường tròn' }; }
      }
      var gs = gridSnap(w);
      return { p: gs, kind: gs !== w ? 'grid' : 'free', label: gs !== w ? '(' + U.num(gs.x) + '; ' + U.num(gs.y) + ')' : '' };
    }
    function polyEdge(s) { // cạnh đa giác gần chỗ bấm
      var best = null, bd = 11;
      data.objs.forEach(function (o) {
        if (o.t !== 'poly' || !o.v || o.s.hide) return;
        for (var i = 0; i < o.d.length; i++) {
          var a = S(o.v.pts[i]), b = S(o.v.pts[(i + 1) % o.d.length]), d = segDist(s, a, b);
          if (d < bd) { bd = d; best = [o.d[i], o.d[(i + 1) % o.d.length]]; }
        }
      });
      return best;
    }
    function segOrPts(s) { // trả về [idA, idB] nếu bấm vào đoạn thẳng / cạnh đa giác, nếu không null
      var pt = pick(s, function (o) { return !!isP(o); });
      if (pt) return null;
      var sg = pick(s, function (o) { return o.t === 'seg' || o.t === 'vec'; }, 11);
      return sg ? sg.d.slice() : polyEdge(s);
    }
    function lineAt(s) { // đường thẳng/đoạn thẳng, hoặc cạnh đa giác (tạo đường phụ)
      var o = pick(s, isL);
      if (o) return o;
      var e = polyEdge(s);
      if (e) { var ex = data.objs.filter(function (q) { return q.aux && q.t === 'seg' && q.d[0] === e[0] && q.d[1] === e[1]; })[0]; if (ex) return ex; var l = add2('seg', e); l.aux = true; model(); return l; }
      return null;
    }
    function finish() { self.pending = []; self.arrowStart = null; model(); app.commit(); self.redraw(); app.geoPanel && app.geoPanel(); }
    function polyFrom(ids, style) { return add2('poly', ids, {}, style || {}); }
    function segsOf(ids) { for (var i = 0; i < ids.length; i++) add2('seg', [ids[i], ids[(i + 1) % ids.length]], {}, { aux2: 1 }).aux = false; }

    this.click = function (s, ev) {
      var t = self.tool, o, need, p;
      var hasLine = function () { return self.pending.filter(function (id) { return isL(M.by[id]); })[0]; };
      var hasPt = function () { return self.pending.filter(function (id) { return isP(M.by[id]); })[0]; };
      switch (t) {
        case 'move': {
          o = pick(s);
          if (ev && ev.shiftKey && o) { var i = self.sel.indexOf(o.id); if (i >= 0) self.sel.splice(i, 1); else self.sel.push(o.id); }
          else self.sel = o ? [o.id] : [];
          self.redraw(); app.geoPanel && app.geoPanel(); return;
        }
        case 'point': getPoint(s); finish(); return;
        case 'mid': case 'pbis': {
          if (!self.pending.length) { var sp = segOrPts(s); if (sp) { add2(t, sp, {}, t === 'pbis' ? {} : {}); finish(); return; } }
          p = getPoint(s); if (self.pending.indexOf(p.id) < 0) self.pending.push(p.id);
          if (self.pending.length === 2) { add2(t, self.pending.slice()); finish(); } else self.redraw();
          return;
        }
        case 'inter': {
          o = pick(s, isCurve); if (!o) return;
          self.pending.push(o.id);
          if (self.pending.length === 2) {
            var a = M.by[self.pending[0]], b = M.by[self.pending[1]], l = interAll(a, b);
            if (!l.length) { app.toast('Hai đường không cắt nhau.'); self.pending = []; self.redraw(); return; }
            for (var k = 0; k < l.length; k++) add2('inter', [a.id, b.id], { k: k });
            finish();
          } else self.redraw();
          return;
        }
        case 'center': { o = pick(s, function (q) { return isC(q) || q.t === 'arc'; }); if (!o) return; add2('center', [o.id], {}, {}, autoName(data, 'center', o.t === 'incircle' ? 'I' : 'O')); finish(); return; }
        case 'par': case 'perp': {
          var ptHit = pick(s, function (q) { return !!isP(q); });
          o = (!ptHit && !hasLine()) ? lineAt(s) : null;
          if (o) self.pending.push(o.id); else self.pending.push(getPoint(s).id);
          if (hasLine() && hasPt()) { add2(t, [hasLine(), hasPt()]); finish(); } else self.redraw();
          return;
        }
        case 'alt': case 'med': {
          if (self.pending.length === 0) { self.pending.push(getPoint(s).id); self.redraw(); return; }
          var base = self.pending.length === 1 ? segOrPts(s) : null;
          if (!base) {
            p = getPoint(s);
            if (self.pending.indexOf(p.id) < 0) self.pending.push(p.id);
            if (self.pending.length < 3) { self.redraw(); return; }
            base = self.pending.slice(1, 3);
          }
          var V0 = self.pending[0];
          if (V0 === base[0] || V0 === base[1] || base[0] === base[1]) { finish(); return; }
          var hasVisibleEdge = function (u, w) {
            return data.objs.some(function (q) {
              if (q.aux || (q.s && q.s.hide)) return false;
              if ((q.t === 'seg' || q.t === 'vec') && ((q.d[0] === u && q.d[1] === w) || (q.d[0] === w && q.d[1] === u))) return true;
              if (q.t === 'poly' && q.d.length >= 2) {
                for (var idx = 0; idx < q.d.length; idx++) {
                  var p1 = q.d[idx], p2 = q.d[(idx + 1) % q.d.length];
                  if ((p1 === u && p2 === w) || (p1 === w && p2 === u)) return true;
                }
              }
              return false;
            });
          };
          if (!hasVisibleEdge(base[0], base[1])) {
            if (!hasVisibleEdge(V0, base[0]) && !hasVisibleEdge(V0, base[1])) {
              polyFrom([V0, base[0], base[1]]);
            } else {
              add2('seg', base.slice());
            }
          }
          if (t === 'med') { var Mm = add2('mid', base.slice()); add2('seg', [V0, Mm.id]); }
          else {
            var helper = add2('line', base.slice(), {}, {}); helper.aux = true;
            var Hh = add2('foot', [V0, helper.id], {}, {}, autoName(data, 'foot', 'H'));
            add2('seg', [V0, Hh.id]);
            model();
            var b0v = M.by[base[0]] && M.by[base[0]].v, b1v = M.by[base[1]] && M.by[base[1]].v;
            var armId = (Hh.v && b1v && dist(Hh.v, b1v) > 1e-6) ? base[1] : base[0];
            if (Hh.v && ((armId === base[1] && b1v) || (armId === base[0] && b0v && dist(Hh.v, b0v) > 1e-6))) {
              add2('angmark', [V0, Hh.id, armId], { right: true }, {});
            }
            // kéo dài cạnh nếu chân đường cao nằm ngoài đoạn
            var Lv = helper.v;
            if (Hh.v && Lv) {
              var tt = dot(sub(Hh.v, Lv.p), Lv.d) / (dot(Lv.d, Lv.d) || 1);
              if (tt < -1e-9 || tt > 1 + 1e-9) add2('seg', [tt < 0 ? base[0] : base[1], Hh.id], {}, { dash: true });
            }
          }
          finish(); return;
        }
        case 'seg': case 'line': case 'ray': case 'vec': case 'circ': case 'circD': case 'circ3': case 'circum': case 'incircle': case 'arc': case 'ellipse':
        case 'abis': case 'angmark': case 'angdeg': case 'rightmark': case 'tri': case 'etri': case 'quad': case 'pgram': case 'square': case 'regpoly': case 'circR': {
          need = { seg: 2, line: 2, ray: 2, vec: 2, circ: 2, circD: 2, circ3: 3, circum: 3, incircle: 3, arc: 3, ellipse: 3, abis: 3, angmark: 3, angdeg: 3, rightmark: 3, tri: 3, etri: 2, quad: 4, pgram: 3, square: 2, regpoly: 2, circR: 1 }[t];
          p = getPoint(s);
          if (self.pending.indexOf(p.id) < 0 || t === 'angmark' || t === 'angdeg' || t === 'rightmark') self.pending.push(p.id);
          if (self.pending.length < need) { self.redraw(); return; }
          var d = self.pending.slice();
          switch (t) {
            case 'seg': case 'line': case 'ray': case 'vec': case 'circ': case 'circD': case 'circ3': case 'arc': case 'ellipse': case 'abis': add2(t, d); break;
            case 'circum': { var cc = add2('circ3', d); add2('center', [cc.id], {}, {}, autoName(data, 'center', 'O')); break; }
            case 'incircle': { var ic = add2('incircle', d); add2('center', [ic.id], {}, {}, autoName(data, 'center', 'I')); break; }
            case 'angmark': add2('angmark', d, { k: self.k }); break;
            case 'angdeg': add2('angmark', d, { k: 1 }, { showDeg: true }); break;
            case 'rightmark': add2('angmark', d, { right: true }); break;
            case 'tri': case 'quad': polyFrom(d); break;
            case 'etri': { var c3 = add2('reg', d, { n: 3, k: 2 }); polyFrom([d[0], d[1], c3.id]); add2('segmark', [d[0], d[1]], { k: 1 }); add2('segmark', [d[1], c3.id], { k: 1 }); add2('segmark', [c3.id, d[0]], { k: 1 }); break; }
            case 'pgram': { var D = add2('trans', [d[0], d[1], d[2]]); polyFrom([d[0], d[1], d[2], D.id]); break; }
            case 'square': { var C2 = add2('reg', d, { n: 4, k: 2 }), D2 = add2('reg', d, { n: 4, k: 3 }); polyFrom([d[0], d[1], C2.id, D2.id]); add2('angmark', [d[1], d[0], D2.id], { right: true }); break; }
            case 'regpoly':
              self.pending = [];
              app.prompt('Đa giác đều', [{ label: 'Số cạnh n (3 – 24)', value: '6' }], function (vals) {
                var n = Math.round(U.evalNum(vals[0])); if (!(n >= 3 && n <= 24)) return;
                var ids = d.slice(); for (var q = 2; q < n; q++) ids.push(add2('reg', d, { n: n, k: q }).id);
                polyFrom(ids); finish();
              });
              self.redraw(); return;
            case 'circR':
              self.pending = [];
              app.prompt('Đường tròn tâm ' + M.by[d[0]].n, [{ label: 'Bán kính R', value: '2' }], function (vals) {
                try { var r = U.evalNum(vals[0]); if (r > 0) { add2('circR', d, { r: r }); finish(); } } catch (e) { app.toast('Bán kính không hợp lệ'); }
              });
              self.redraw(); return;
          }
          finish(); return;
        }
        case 'rtri': case 'itri': case 'rect': case 'rhomb': case 'trap': {
          need = t === 'trap' ? 3 : 2;
          if (self.pending.length < need) { p = getPoint(s); if (self.pending.indexOf(p.id) < 0) self.pending.push(p.id); self.redraw(); return; }
          var e = self.pending.slice(), w = P(wx(s.x), wy(s.y));
          var helperObj, pt;
          if (t === 'rtri') {
            var base1 = add2('line', [e[0], e[1]]); base1.aux = true;
            helperObj = add2('perp', [base1.id, e[0]]); helperObj.aux = true; model();
            pt = add2('on', [helperObj.id], { t: param(helperObj, w) });
            polyFrom([e[0], e[1], pt.id]); add2('angmark', [e[1], e[0], pt.id], { right: true });
          } else if (t === 'itri') {
            helperObj = add2('pbis', [e[0], e[1]]); helperObj.aux = true; model();
            pt = add2('on', [helperObj.id], { t: param(helperObj, w) });
            polyFrom([pt.id, e[0], e[1]]); add2('segmark', [pt.id, e[0]], { k: 1 }); add2('segmark', [pt.id, e[1]], { k: 1 });
          } else if (t === 'rect') {
            var base2 = add2('line', [e[0], e[1]]); base2.aux = true;
            helperObj = add2('perp', [base2.id, e[1]]); helperObj.aux = true; model();
            pt = add2('on', [helperObj.id], { t: param(helperObj, w) });
            var D3 = add2('trans', [e[0], e[1], pt.id]);
            polyFrom([e[0], e[1], pt.id, D3.id]); add2('angmark', [e[1], e[0], D3.id], { right: true });
          } else if (t === 'rhomb') {
            helperObj = add2('circ', [e[0], e[1]]); helperObj.aux = true; model();
            pt = add2('on', [helperObj.id], { t: param(helperObj, w) });
            var C4 = add2('trans', [e[1], e[0], pt.id]);
            polyFrom([e[0], e[1], C4.id, pt.id]);
            [[e[0], e[1]], [e[1], C4.id], [C4.id, pt.id], [pt.id, e[0]]].forEach(function (q) { add2('segmark', q, { k: 1 }); });
          } else {
            var base3 = add2('line', [e[0], e[1]]); base3.aux = true;
            helperObj = add2('par', [base3.id, e[2]]); helperObj.aux = true; model();
            pt = add2('on', [helperObj.id], { t: param(helperObj, w) });
            polyFrom([e[0], e[1], e[2], pt.id]);
          }
          finish(); return;
        }
        case 'poly': {
          p = getPoint(s);
          if (self.pending.length >= 3 && p.id === self.pending[0]) { polyFrom(self.pending.slice()); finish(); return; }
          if (self.pending.indexOf(p.id) < 0) self.pending.push(p.id);
          self.redraw(); return;
        }
        case 'segmark': case 'len': {
          var sp2 = segOrPts(s);
          if (sp2) {
            if (t === 'len') { var sg = pick(s, function (q) { return (q.t === 'seg' || q.t === 'vec') && !q.aux; }); if (sg) sg.s.showLen = !sg.s.showLen; else add2('seg', sp2, {}, { showLen: true }); }
            else add2('segmark', sp2, { k: self.k });
            finish(); return;
          }
          p = getPoint(s); self.pending.push(p.id);
          if (self.pending.length === 2) {
            if (t === 'len') { var ex2 = data.objs.filter(function (q) { return q.t === 'seg' && q.d.indexOf(self.pending[0]) >= 0 && q.d.indexOf(self.pending[1]) >= 0; })[0]; if (ex2) ex2.s.showLen = true; else add2('seg', self.pending.slice(), {}, { showLen: true }); }
            else add2('segmark', self.pending.slice(), { k: self.k });
            finish();
          } else self.redraw();
          return;
        }
        case 'parmark': { o = lineAt(s); if (!o) return; add2('parmark', [o.id], { k: self.k }); finish(); return; }
        case 'fill': { o = pick(s, function (q) { return q.t === 'poly' || isC(q) || q.t === 'ellipse' || q.t === 'angmark'; }); if (!o) return; o.s.fill = !o.s.fill; self.sel = [o.id]; finish(); return; }
        case 'text': {
          var wt = P(wx(s.x), wy(s.y));
          app.prompt('Chữ / chú thích', [{ label: 'Nội dung (xuống dòng bằng \\n)', value: '' }], function (vals) {
            var tx = vals[0].replace(/\\n/g, '\n'); if (!tx.trim()) return;
            add2('text', [], { x: wt.x, y: wt.y, text: tx }, {}); finish();
          });
          return;
        }
        case 'arrow': {
          var wa = P(wx(s.x), wy(s.y));
          if (!self.arrowStart) { self.arrowStart = wa; self.pending = ['_arrow']; self.redraw(); return; }
          add2('arrow', [], { x1: self.arrowStart.x, y1: self.arrowStart.y, x2: wa.x, y2: wa.y }, {});
          finish(); return;
        }
        case 'del': { o = pick(s); if (o) { self.remove([o.id]); finish(); } return; }
      }
    };
    this.remove = function (ids) {
      var kill = {}; ids.forEach(function (i) { kill[i] = 1; });
      var ch = true;
      while (ch) { ch = false; data.objs.forEach(function (o) { if (!kill[o.id] && o.d.some(function (d) { return kill[d]; })) { kill[o.id] = 1; ch = true; } }); }
      // bỏ các đối tượng phụ (aux) không còn ai dùng
      data.objs = data.objs.filter(function (o) { return !kill[o.id]; });
      var used = {}; data.objs.forEach(function (o) { o.d.forEach(function (d) { used[d] = 1; }); });
      data.objs = data.objs.filter(function (o) { return !o.aux || used[o.id]; });
      self.sel = self.sel.filter(function (i) { return !kill[i]; });
      model();
    };
    // ---------- kéo ----------
    var drag = null;
    function freeAnc(id, acc) {
      var o = M.by[id]; if (!o) return acc;
      if (o.t === 'free') { if (acc.indexOf(o) < 0) acc.push(o); return acc; }
      if (o.t === 'text' || o.t === 'arrow') { if (acc.indexOf(o) < 0) acc.push(o); return acc; }
      o.d.forEach(function (d) { freeAnc(d, acc); });
      return acc;
    }
    function labelHit(s) {
      var st = STYLES[data.style] || STYLES.clean;
      for (var i = data.objs.length - 1; i >= 0; i--) {
        var o = data.objs[i];
        if (!isP(o) || !o.v || o.s.hide || o.s.label === false) continue;
        var off = labelOffset(o, M, data, S), c = add(S(o.v), off);
        if (Math.abs(s.x - c.x) < st.fs * 0.5 * Math.max(1, o.n.length) && Math.abs(s.y - c.y) < st.fs * 0.6 && dist(s, S(o.v)) > 5) return { o: o, off: off };
      }
      return null;
    }
    function connectedRotateData(startObj) {
      var seen = {}, q = [], freePts = [], allPts = [];
      if (startObj) { seen[startObj.id] = 1; q.push(startObj); }
      else {
        data.objs.forEach(function (o) {
          if (!o.s.lock && (o.t === 'free' || o.t === 'text' || o.t === 'arrow')) freePts.push(o);
          if (isP(o) && o.v && !o.s.hide) allPts.push(o.v);
        });
      }
      while (q.length) {
        var cur = q.shift();
        if (!cur.s.lock && (cur.t === 'free' || cur.t === 'text' || cur.t === 'arrow') && freePts.indexOf(cur) < 0) freePts.push(cur);
        if (isP(cur) && cur.v && !cur.s.hide && allPts.indexOf(cur.v) < 0) allPts.push(cur.v);
        (cur.d || []).forEach(function (pid) { var po = M.by[pid]; if (po && !seen[po.id]) { seen[po.id] = 1; q.push(po); } });
        data.objs.forEach(function (ch) { if (!seen[ch.id] && (ch.d || []).indexOf(cur.id) >= 0) { seen[ch.id] = 1; q.push(ch); } });
      }
      if (!freePts.length) return null;
      var cPts = allPts.length > 1 ? allPts : freePts.map(function (a) { return a.v || P(a.p.x, a.p.y); });
      var cx = 0, cy = 0;
      cPts.forEach(function (v) { cx += v.x; cy += v.y; });
      cx /= cPts.length; cy /= cPts.length;
      if (freePts.length === 1 && allPts.length <= 1) { cx = vw.cx; cy = vw.cy; }
      return { pts: freePts, center: P(cx, cy), orig: freePts.map(function (a) { return U.clone(a.p); }) };
    }
    this.down = function (s, ev) {
      self.mouse = s;
      if (self.tool === 'rotate') {
        var ro = pick(s);
        var rd = connectedRotateData(ro);
        if (rd) {
          var rw = P(wx(s.x), wy(s.y));
          if (ro) self.sel = [ro.id];
          self.redraw();
          drag = { kind: 'rotate', pts: rd.pts, center: rd.center, orig: rd.orig, a0: Math.atan2(rw.y - rd.center.y, rw.x - rd.center.x), o: ro, start: s, moved: false };
          return;
        }
        drag = { kind: 'pan', start: s, cx: vw.cx, cy: vw.cy, o: ro, moved: false };
        return;
      }
      if (self.tool !== 'move') { drag = { kind: 'click', start: s, cx: vw.cx, cy: vw.cy }; return; }
      var lh = labelHit(s);
      if (lh && !lh.o.s.lock) { drag = { kind: 'label', o: lh.o, start: s, off: lh.off }; return; }
      var o = pick(s);
      if (o && !o.s.lock && (o.t === 'free' || o.t === 'on')) { drag = { kind: 'pt', o: o, start: s, moved: false }; if (!ev.shiftKey) self.sel = [o.id]; self.redraw(); return; }
      if (o && !o.s.lock && o.t === 'arrow' && (dist(s, S(o.v.B)) < 10 || dist(s, S(o.v.A)) < 10)) { drag = { kind: 'arrowEnd', o: o, end: dist(s, S(o.v.B)) < 10 ? 2 : 1, start: s }; self.sel = [o.id]; self.redraw(); return; }
      if (o && !o.s.lock) {
        var anc = freeAnc(o.id, []).filter(function (a) { return !a.s.lock; });
        if (anc.length) { drag = { kind: 'obj', pts: anc, start: s, orig: anc.map(function (a) { return U.clone(a.p); }), o: o, moved: false }; return; }
      }
      drag = { kind: 'pan', start: s, cx: vw.cx, cy: vw.cy, o: o, moved: false };
    };
    this.move = function (s, ev) {
      self.mouse = s;
      if (!drag) {
        var h = pick(s); var hid = h ? h.id : null;
        if (el && el.style) {
          if (self.tool === 'move') el.style.cursor = h ? ((h.t === 'free' || h.t === 'on') && !h.s.lock ? 'grab' : 'pointer') : 'default';
          else if (self.tool === 'rotate') el.style.cursor = 'grab';
          else el.style.cursor = CROSS_CURSOR;
        }
        if (hid !== self.hover || self.tool !== 'move') { self.hover = hid; self.redraw(); }
        return;
      }
      if (el && el.style && (drag.kind === 'pt' || drag.kind === 'obj' || drag.kind === 'pan' || drag.kind === 'rotate')) el.style.cursor = 'grabbing';
      var dx = s.x - drag.start.x, dy = s.y - drag.start.y;
      if (Math.hypot(dx, dy) > 3) drag.moved = true;
      if (drag.kind === 'click') { if (drag.moved) { drag.kind = 'pan'; } else return; }
      if (drag.kind === 'rotate') {
        var rw = P(wx(s.x), wy(s.y));
        var da = Math.atan2(rw.y - drag.center.y, rw.x - drag.center.x) - drag.a0;
        var c0 = drag.center;
        drag.pts.forEach(function (a, i) {
          var op = drag.orig[i];
          if (a.t === 'free' || a.t === 'text') {
            var q = add(c0, rot(sub(P(op.x, op.y), c0), da));
            a.p.x = +q.x.toPrecision(12); a.p.y = +q.y.toPrecision(12);
          } else if (a.t === 'arrow') {
            var q1 = add(c0, rot(sub(P(op.x1, op.y1), c0), da));
            var q2 = add(c0, rot(sub(P(op.x2, op.y2), c0), da));
            a.p.x1 = q1.x; a.p.y1 = q1.y; a.p.x2 = q2.x; a.p.y2 = q2.y;
          }
        });
      } else if (drag.kind === 'pt') {
        var o = drag.o, w = P(wx(s.x), wy(s.y));
        if (o.t === 'free') { w = gridSnap(w); o.p.x = +w.x.toPrecision(12); o.p.y = +w.y.toPrecision(12); }
        else o.p.t = param(M.by[o.d[0]], w);
      } else if (drag.kind === 'label') {
        drag.o.s.lab = [Math.round(drag.off.x + dx), Math.round(drag.off.y + dy)];
      } else if (drag.kind === 'arrowEnd') {
        var wa = P(wx(s.x), wy(s.y)); if (drag.end === 2) { drag.o.p.x2 = wa.x; drag.o.p.y2 = wa.y; } else { drag.o.p.x1 = wa.x; drag.o.p.y1 = wa.y; }
      } else if (drag.kind === 'obj') {
        var ddx = dx / vw.scale, ddy = -dy / vw.scale;
        drag.pts.forEach(function (a, i) {
          var op = drag.orig[i];
          if (a.t === 'free' || a.t === 'text') { a.p.x = +(op.x + ddx).toPrecision(12); a.p.y = +(op.y + ddy).toPrecision(12); }
          else if (a.t === 'arrow') { a.p.x1 = op.x1 + ddx; a.p.y1 = op.y1 + ddy; a.p.x2 = op.x2 + ddx; a.p.y2 = op.y2 + ddy; }
        });
      } else if (drag.kind === 'pan') {
        vw.cx = drag.cx - dx / vw.scale; vw.cy = drag.cy + dy / vw.scale;
      }
      model(); self.redraw();
      if (drag.kind !== 'pan') app.geoPanelValues && app.geoPanelValues();
    };
    this.up = function (s, ev) {
      var d = drag; drag = null;
      if (!d) return;
      if (d.kind === 'click' && !d.moved) { self.click(s, ev); return; }
      if (d.kind === 'pan' && !d.moved) { self.sel = d.o ? [d.o.id] : []; self.redraw(); app.geoPanel && app.geoPanel(); return; }
      if (d.kind === 'obj' && !d.moved) { if (ev.shiftKey) { var i = self.sel.indexOf(d.o.id); if (i >= 0) self.sel.splice(i, 1); else self.sel.push(d.o.id); } else self.sel = [d.o.id]; self.redraw(); app.geoPanel && app.geoPanel(); return; }
      app.commit(); app.geoPanel && app.geoPanel();
    };
    this.wheel = function (s, dy) {
      var w = P(wx(s.x), wy(s.y));
      vw.scale = U.clamp(vw.scale * Math.exp(-dy * 0.0015), 3, 3000);
      vw.cx = w.x - (s.x - W() / 2) / vw.scale; vw.cy = w.y + (s.y - H() / 2) / vw.scale;
      self.redraw(); app.commitLater();
    };
    this.setTool = function (t) { self.tool = t; self.pending = []; self.arrowStart = null; if (el && el.style) el.style.cursor = t === 'move' ? 'default' : (t === 'rotate' ? 'grab' : CROSS_CURSOR); self.redraw(); };
    if (el && el.addEventListener) el.addEventListener('pointerleave', function () { if (!drag) { self.mouse = null; self.hover = null; self.redraw(); } });
    this.addPoint = function (name, x, y) {
      name = String(name || '').trim();
      if (name && taken(data, name)) throw new Error('Tên "' + name + '" đã có');
      return self.addCoordPoint(name, x, y, { showAxes: true, upsert: false });
    };
    this.escape = function () { self.pending = []; self.arrowStart = null; self.sel = []; self.redraw(); };
    this.deleteSel = function () { if (self.sel.length) { self.remove(self.sel.slice()); finish(); } };
    this.addMidpoint = function (idA, idB) {
      if (!idA || !idB || idA === idB) return null;
      var existing = data.objs.filter(function (q) {
        return q.t === 'mid' && !q.s.hide && ((q.d[0] === idA && q.d[1] === idB) || (q.d[0] === idB && q.d[1] === idA));
      })[0];
      if (existing) { self.sel = [existing.id]; finish(); return existing; }
      var mp = add2('mid', [idA, idB]);
      self.sel = [mp.id];
      finish();
      return mp;
    };
    this.addPolyMidpoints = function (polyObj) {
      if (!polyObj || polyObj.t !== 'poly' || !polyObj.d || polyObj.d.length < 2) return [];
      var created = [];
      for (var i = 0; i < polyObj.d.length; i++) {
        var a = polyObj.d[i], b = polyObj.d[(i + 1) % polyObj.d.length];
        var existing = data.objs.filter(function (q) {
          return q.t === 'mid' && !q.s.hide && ((q.d[0] === a && q.d[1] === b) || (q.d[0] === b && q.d[1] === a));
        })[0];
        created.push(existing || add2('mid', [a, b]));
      }
      self.sel = created.map(function (q) { return q.id; });
      finish();
      return created;
    };
    function ensureCoordVisible(x, y) {
      var padPx = 36, halfW = Math.max(20, W() / 2 - padPx) / vw.scale, halfH = Math.max(20, H() / 2 - padPx) / vw.scale;
      if (Math.abs(x - vw.cx) <= halfW && Math.abs(y - vw.cy) <= halfH) return;
      var minX = Math.min(vw.cx - halfW * 0.65, 0, x), maxX = Math.max(vw.cx + halfW * 0.65, 0, x);
      var minY = Math.min(vw.cy - halfH * 0.65, 0, y), maxY = Math.max(vw.cy + halfH * 0.65, 0, y);
      if (data.objs.length <= 1) { minX = Math.min(0, x); maxX = Math.max(0, x); minY = Math.min(0, y); maxY = Math.max(0, y); }
      var spanX = Math.max(4, (maxX - minX) * 1.3), spanY = Math.max(4, (maxY - minY) * 1.3);
      vw.cx = (minX + maxX) / 2; vw.cy = (minY + maxY) / 2;
      vw.scale = U.clamp(Math.min((W() - padPx * 2) / spanX, (H() - padPx * 2) / spanY), 4, 80);
    }
    this.addCoordPoint = function (name, x, y, opts) {
      opts = opts || {};
      if (!isFinite(x) || !isFinite(y)) return null;
      var nm = String(name || '').trim();
      if (opts.showAxes !== false) { data.axes = true; data.grid = true; }
      var nx = +Number(x).toPrecision(12), ny = +Number(y).toPrecision(12), pt;
      var existingFree = nm ? data.objs.filter(function (q) { return q.t === 'free' && q.n === nm; })[0] : null;
      if (existingFree && opts.upsert) {
        existingFree.p.x = nx; existingFree.p.y = ny;
        pt = existingFree;
      } else {
        pt = add2('free', [], { x: nx, y: ny }, {}, nm ? autoName(data, 'free', nm) : autoName(data, 'free'));
      }
      ensureCoordVisible(nx, ny);
      self.sel = [pt.id];
      finish();
      return pt;
    };
    this.updatePointCoords = function (id, x, y, opts) {
      opts = opts || {};
      var o = M.by[id];
      if (!o || o.t !== 'free' || !isFinite(x) || !isFinite(y)) return false;
      o.p.x = +Number(x).toPrecision(12);
      o.p.y = +Number(y).toPrecision(12);
      if (opts.fit !== false) ensureCoordVisible(o.p.x, o.p.y);
      finish();
      return true;
    };
    this.connectPoints = function (ids, closePoly) {
      var pts = (ids || []).filter(function (id) { return isP(M.by[id]); });
      if (pts.length < 2) return null;
      if (closePoly && pts.length >= 3) {
        var po = add2('poly', pts.slice());
        self.sel = [po.id];
        finish();
        return po;
      }
      var created = [];
      for (var i = 0; i < pts.length - 1; i++) {
        var a = pts[i], b = pts[i + 1];
        if (a === b) continue;
        var has = data.objs.some(function (q) { return q.t === 'seg' && ((q.d[0] === a && q.d[1] === b) || (q.d[0] === b && q.d[1] === a)); });
        if (!has) created.push(add2('seg', [a, b]));
      }
      if (created.length) self.sel = [created[created.length - 1].id];
      finish();
      return created;
    };
    this.addQuickPreset = function (kind) {
      var wasEmpty = data.objs.length === 0;
      if (wasEmpty) { vw.cx = 0; vw.cy = 0; vw.scale = 40; }
      function mk(nm, x, y) { return add2('free', [], { x: x, y: y }, {}, autoName(data, 'free', nm)); }
      if (kind === 'axes') {
        data.axes = true; data.grid = true; vw.cx = 0; vw.cy = 0; vw.scale = 40;
        finish(); return true;
      }
      if (kind === 'tri') {
        var a = mk('A', -2, -1.5), b = mk('B', 2.5, -1.5), c = mk('C', 0, 2);
        var p = add2('poly', [a.id, b.id, c.id]); self.sel = [p.id]; finish(); return p;
      }
      if (kind === 'tri_alt') {
        var aa = mk('A', -0.4, 2.1), ab = mk('B', -2.5, -1.5), ac = mk('C', 2.7, -1.5);
        var ap = add2('poly', [aa.id, ab.id, ac.id]);
        var lbc = add2('line', [ab.id, ac.id], {}, {}); lbc.aux = true;
        var ah = add2('foot', [aa.id, lbc.id], {}, {}, autoName(data, 'foot', 'H'));
        add2('seg', [aa.id, ah.id]);
        add2('angmark', [aa.id, ah.id, ac.id], { right: true }, {});
        self.sel = [ap.id]; finish(); return ap;
      }
      if (kind === 'rtri') {
        var ra = mk('A', -2, -1.5), rb = mk('B', 2.5, -1.5), rc = mk('C', -2, 1.8);
        var rp = add2('poly', [ra.id, rb.id, rc.id]);
        add2('angmark', [rb.id, ra.id, rc.id], { right: true }, {});
        self.sel = [rp.id]; finish(); return rp;
      }
      if (kind === 'square') {
        var s1 = mk('A', -1.8, -1.8), s2 = mk('B', 1.8, -1.8), s3 = mk('C', 1.8, 1.8), s4 = mk('D', -1.8, 1.8);
        var sp = add2('poly', [s1.id, s2.id, s3.id, s4.id]); self.sel = [sp.id]; finish(); return sp;
      }
      if (kind === 'rect') {
        var q1 = mk('A', -2.8, -1.6), q2 = mk('B', 2.8, -1.6), q3 = mk('C', 2.8, 1.6), q4 = mk('D', -2.8, 1.6);
        var qp = add2('poly', [q1.id, q2.id, q3.id, q4.id]); self.sel = [qp.id]; finish(); return qp;
      }
      if (kind === 'circ') {
        var o0 = mk('O', 0, 0), r0 = mk('A', 2.4, 0);
        var cp = add2('circ', [o0.id, r0.id]); self.sel = [cp.id]; finish(); return cp;
      }
      return null;
    };
    // sao chép / dán (kèm các đối tượng cha)
    this.copy = function () {
      if (!self.sel.length) return null;
      var need = {};
      function addDeps(id) { if (need[id]) return; need[id] = 1; var o = M.by[id]; if (o) o.d.forEach(addDeps); }
      self.sel.forEach(addDeps);
      return U.clone(data.objs.filter(function (o) { return need[o.id]; }).map(function (o) { var c = U.clone(o); delete c.v; return c; }));
    };
    this.paste = function (list) {
      if (!list || !list.length) return;
      var map = {}, off = 30 / vw.scale;
      list.forEach(function (o) { map[o.id] = 'g' + (data.nid++); });
      var newIds = [];
      list.forEach(function (o) {
        var c = U.clone(o); c.id = map[o.id]; c.d = c.d.map(function (d) { return map[d] || d; });
        if (c.t === 'free' || c.t === 'text') { c.p.x += off; c.p.y -= off; }
        if (c.t === 'arrow') { c.p.x1 += off; c.p.x2 += off; c.p.y1 -= off; c.p.y2 -= off; }
        c.n = autoName(data, c.t, taken(data, o.n) ? null : o.n);
        data.objs.push(c); newIds.push(c.id);
      });
      self.sel = newIds; model(); app.commit(); self.redraw(); app.geoPanel && app.geoPanel();
    };
    this.model = function () { return M; };
    this.hint = function () { var i = toolInfo(self.tool); return i ? i[1] + ': ' + i[3] : ''; };
    this.redraw();
  }

  // ---------------- mô tả đối tượng cho bảng danh sách ----------------
  function describe(o, M) {
    var v = o.v, n = '<b>' + U.esc(o.n) + '</b>';
    if (!v) return n + ' <span class="undef">(không xác định)</span>';
    var dn = o.d.map(function (d) { return M.by[d] ? M.by[d].n : '?'; });
    var role = { free: '', on: 'điểm trên ' + dn[0], mid: 'trung điểm ' + dn.join(''), inter: 'giao điểm', center: 'tâm', foot: 'chân đường vuông góc từ ' + dn[0], reg: 'đỉnh', trans: 'đỉnh dựng', incenter: 'tâm nội tiếp', aff: o.p.role || 'điểm dựng theo tỉ lệ' }[o.t];
    if (isP(o)) return n + ' (' + U.num(v.x) + '; ' + U.num(v.y) + ')' + (role ? ' <i>' + role + '</i>' : '');
    switch (o.t) {
      case 'seg': return 'Đoạn <b>' + dn.join('') + '</b> = ' + U.exactHtml(len(v.d));
      case 'vec': return 'Vectơ <b>' + dn.join('') + '</b>, độ dài ' + U.exactHtml(len(v.d));
      case 'line': return 'Đường thẳng ' + n + ' qua ' + dn.join(', ');
      case 'ray': return 'Tia ' + dn.join('');
      case 'par': return n + ' ∥ ' + dn[0] + ', qua ' + dn[1];
      case 'perp': return n + ' ⊥ ' + dn[0] + ', qua ' + dn[1];
      case 'pbis': return n + ': trung trực ' + dn.join('');
      case 'abis': return n + ': phân giác góc ' + dn.join('');
      case 'angcopy': return n + ': đường tạo góc bằng góc ' + dn.slice(2, 5).join('');
      case 'circ': case 'circR': case 'circ3': case 'circD': case 'incircle': return n + ' bán kính R = ' + U.exactHtml(v.r);
      case 'arc': return 'Cung tâm ' + dn[0] + ', R = ' + U.exactHtml(v.r);
      case 'ellipse': return n + ' elip, a = ' + U.num(v.a, 3) + ', b = ' + U.num(v.b, 3);
      case 'poly': return 'Đa giác <b>' + dn.join('') + '</b>, S = ' + U.exactHtml(polyArea(v.pts));
      case 'angmark': return 'Góc ' + dn.join('') + ' = ' + U.num(v.rad * 180 / Math.PI, 2) + '°';
      case 'segmark': return 'Ký hiệu đoạn ' + dn.join('') + ' (' + (o.p.k || 1) + ' gạch)';
      case 'parmark': return 'Ký hiệu song song trên ' + dn[0];
      case 'text': return 'Chữ “' + U.esc(o.p.text) + '”';
      case 'arrow': return 'Mũi tên chú thích';
    }
    return n;
  }

  root.MN.Geo = { create: create, render: render, Controller: Controller, TOOLS: TOOLS, ICONS: ICONS, STYLES: STYLES, makeModel: makeModel, describe: describe, isP: isP, isL: isL, isC: isC };
})(this);
