/* Heliora — vẽ hình cho bài học và câu hỏi từ dữ liệu (body.figure), không nhận HTML hay SVG thô.
   { v:[x0,x1,y0,y1], ax:1 có trục toạ độ, g:1 có lưới, k: bước chia, s:[nét...], alt:"mô tả" }
   Nét: ["l",x1,y1,x2,y2,màu,kiểu] · ["p",[[x,y]...],màu,kiểu] · ["c",x,y,r,màu,kiểu] · ["e",x,y,rx,ry,màu,kiểu]
        ["o",x,y,nhãn,hướng,màu,"h" nếu rỗng] điểm · ["t",x,y,chữ,màu] · ["b",x,y,rộng,cao,chữ,màu] ô (x,y là tâm)
   Màu 0–4: chữ, môn, vàng, xanh lá, mờ. Kiểu: d nét đứt, a mũi tên, f tô nền. */
(function (root, make) { var v = make(); if (typeof module === 'object' && module.exports) module.exports = v; else root.HelioraFigure = v; })(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var esc = function (v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var fin = function (a) { return a.every(function (x) { return typeof x === 'number' && isFinite(x) && Math.abs(x) < 1e5; }); };
  var NUM = { l: 4, c: 3, e: 4, o: 2, t: 2, b: 4 };
  function problem(f) {
    if (!f || typeof f !== 'object') return 'Hình phải là một đối tượng.';
    if (!Array.isArray(f.v) || f.v.length !== 4 || !fin(f.v) || f.v[0] >= f.v[1] || f.v[2] >= f.v[3]) return 'Khung hình v không hợp lệ.';
    if (typeof f.alt !== 'string' || !f.alt.trim()) return 'Hình chưa có chữ mô tả.';
    if (!Array.isArray(f.s) || !f.s.length || f.s.length > 200) return 'Hình phải có từ 1 đến 200 nét.';
    for (var i = 0; i < f.s.length; i++) { var s = f.s[i], k = s && s[0]; if (k === 'p' ? !Array.isArray(s[1]) || s[1].length < 2 || s[1].length > 400 || !s[1].every(function (q) { return Array.isArray(q) && q.length === 2 && fin(q); }) : !NUM[k] || !fin(s.slice(1, 1 + NUM[k]))) return 'Nét thứ ' + (i + 1) + ' không hợp lệ.'; }
    return '';
  }
  var DIR = { n: [0, -11, 'middle'], s: [0, 19, 'middle'], e: [10, 5, 'start'], w: [-10, 5, 'end'], ne: [8, -8, 'start'], nw: [-8, -8, 'end'], se: [8, 17, 'start'], sw: [-8, 17, 'end'] }, uid = 0;
  function svg(f) {
    if (problem(f)) return ''; var v = f.v, w = v[1] - v[0], h = v[3] - v[2], u = Math.min(420 / w, 320 / h), W = Math.round(w * u), H = Math.round(h * u), id = 'hfg' + (++uid), r = function (n) { return Math.round(n * 10) / 10; };
    var X = function (x) { return r((x - v[0]) * u); }, Y = function (y) { return r((v[3] - y) * u); }, o = '', cl = function (c, k) { k = k || ''; return ' class="f' + (c || 0) + (k.indexOf('d') >= 0 ? ' fd' : '') + (k.indexOf('f') >= 0 ? ' ff' : '') + '"' + (k.indexOf('a') >= 0 ? ' marker-end="url(#' + id + ')"' : ''); };
    var line = function (a, b, c, d, q) { return '<line x1="' + X(a) + '" y1="' + Y(b) + '" x2="' + X(c) + '" y2="' + Y(d) + '"' + q + '/>'; }, text = function (x, y, t, an, c) { return '<text x="' + r(x) + '" y="' + r(y) + '" text-anchor="' + an + '" class="t' + (c || 0) + '">' + esc(t) + '</text>'; };
    var top = '', box = [], wide = function (t, z) { return String(t).length * z * .56; }, hit = function (x, y, w) { return box.some(function (b) { return x < b[2] && x + w > b[0] && y - 10 < b[3] && y + 2 > b[1]; }); };
    f.s.forEach(function (s) { // chỗ các nhãn đã chiếm
      if (s[0] === 'o') { var d = DIR[s[4]] || DIR.ne, a = X(s[1]), b = Y(s[2]), z = wide(s[3] || '', 14), l = a + d[0] - (d[2] === 'end' ? z : d[2] === 'middle' ? z / 2 : 0); if (s[3]) box.push([l, b + d[1] - 12, l + z, b + d[1] + 3]); }
      if (s[0] === 't') { var q = wide(s[3], 14); box.push([X(s[1]) - q / 2, Y(s[2]) - 7, X(s[1]) + q / 2, Y(s[2]) + 8]); }
    });
    var tick = function (x, y, t, an) { var w = wide(t, 11.5); if (!hit(an === 'end' ? x - w : x - w / 2, y, w)) top += text(x, y, t, an, 5); };
    if (f.ax) {
      var k = f.k || 1, x, y; if (f.g) { for (x = Math.ceil(v[0] / k) * k; x <= v[1]; x += k) o += line(x, v[2], x, v[3], ' class="fg"'); for (y = Math.ceil(v[2] / k) * k; y <= v[3]; y += k) o += line(v[0], y, v[1], y, ' class="fg"'); }
      o += line(v[0], 0, v[1], 0, ' class="fa" marker-end="url(#' + id + 'a)"') + line(0, v[2], 0, v[3], ' class="fa" marker-end="url(#' + id + 'a)"');
      for (x = Math.ceil(v[0] / k) * k; x < v[1] - k * .4; x += k) if (x && (x - v[0]) * u > 9) o += '<line x1="' + X(x) + '" y1="' + (Y(0) - 3) + '" x2="' + X(x) + '" y2="' + (Y(0) + 3) + '" class="fa"/>', tick(X(x), Y(0) + 15, String(x).replace('-', '−'), 'middle');
      for (y = Math.ceil(v[2] / k) * k; y < v[3] - k * .4; y += k) if (y && (y - v[2]) * u > 9) o += '<line x1="' + (X(0) - 3) + '" y1="' + Y(y) + '" x2="' + (X(0) + 3) + '" y2="' + Y(y) + '" class="fa"/>', tick(X(0) - 6, Y(y) + 4, String(y).replace('-', '−'), 'end');
      tick(X(0) - 6, Y(0) + 15, 'O', 'end'); top += text(W - 4, hit(W - 12, Y(0) - 8, 8) ? Y(0) + 17 : Y(0) - 8, 'x', 'end', 4) + text(X(0) + 9, 12, 'y', 'start', 4);
    }
    f.s.forEach(function (s) {
      if (s[0] === 'l') o += line(s[1], s[2], s[3], s[4], cl(s[5], s[6]));
      if (s[0] === 'p') o += '<path d="M' + s[1].map(function (q) { return X(q[0]) + ' ' + Y(q[1]); }).join('L') + '"' + cl(s[2], s[3]) + '/>';
      if (s[0] === 'c') o += '<circle cx="' + X(s[1]) + '" cy="' + Y(s[2]) + '" r="' + r(s[3] * u) + '"' + cl(s[4], s[5]) + '/>';
      if (s[0] === 'e') o += '<ellipse cx="' + X(s[1]) + '" cy="' + Y(s[2]) + '" rx="' + r(s[3] * u) + '" ry="' + r(s[4] * u) + '"' + cl(s[5], s[6]) + '/>';
      if (s[0] === 'b') o += '<rect x="' + X(s[1] - s[3] / 2) + '" y="' + Y(s[2] + s[4] / 2) + '" width="' + r(s[3] * u) + '" height="' + r(s[4] * u) + '" rx="5"' + cl(s[6], 'f') + '/>' + text(X(s[1]), Y(s[2]) + 5, s[5], 'middle', 0);
      if (s[0] === 'o') { var d = DIR[s[4]] || DIR.ne; top += '<circle cx="' + X(s[1]) + '" cy="' + Y(s[2]) + '" r="3.6" class="dot d' + (s[5] || 0) + (s[6] === 'h' ? ' dh' : '') + '"/>' + (s[3] ? text(X(s[1]) + d[0], Y(s[2]) + d[1], s[3], d[2], s[5]) : ''); }
      if (s[0] === 't') top += text(X(s[1]), Y(s[2]) + 5, s[3], 'middle', s[4]);
    });
    return '<svg class="hfig" viewBox="-8 -8 ' + (W + 16) + ' ' + (H + 16) + '" style="max-width:' + (W + 16) + 'px" role="img" aria-label="' + esc(f.alt) + '"><defs><marker id="' + id + '" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="context-stroke"/></marker><marker id="' + id + 'a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M0 1L10 5L0 9z" class="fm"/></marker></defs>' + o + top + '</svg>';
  }
  return { svg: svg, problem: problem };
});
