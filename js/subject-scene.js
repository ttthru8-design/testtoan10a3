/* Heliora — hình riêng của từng môn ở sảnh luyện đề (canvas 2D, không thư viện).
   Mỗi hình là một mô hình có thật của môn, không phải trang trí đổi màu:
   Toán: tọa độ cầu · Lí: chuyển động ném · Hóa: phân tử CH4 · Sinh: xoắn kép ADN ·
   Anh: sơ đồ nguyên âm · Văn: vần lục bát. (Sử có trang riêng lich-su.html.)
   draw(g, môn, o): o = { x, y, r, t (giây), px, py (con trỏ -1..1), c: [r,g,b], one (điện thoại: bản rút gọn, không chữ) } */
(function () {
  'use strict';
  var L = function (vi, en) { return window.EduLang ? EduLang.L({ vi: vi, en: en }, false) : vi; };
  var INK = '#dfe6fb', DIM = '#8c99c4', AMB = '#f2b866', g, o;
  var rgba = function (c, a) { return 'rgba(' + c.map(Math.round).join() + ',' + a + ')'; };
  var tone = function (k) { return 'rgb(' + o.c.map(function (v, i) { return Math.round(v + ([9, 14, 42][i] - v) * k); }).join() + ')'; };
  function path(pts, col, w, dash) { g.strokeStyle = col; g.lineWidth = w || 1; g.setLineDash(dash || []); g.beginPath(); pts.forEach(function (p, i) { i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]); }); g.stroke(); g.setLineDash([]); }
  function dot(x, y, r, col) { g.fillStyle = col; g.beginPath(); g.arc(x, y, Math.max(0, r), 0, 7); g.fill(); }
  function text(s, x, y, size, col, al, font) { if (o.one) return; g.fillStyle = col; g.textAlign = al || 'left'; g.textBaseline = 'middle'; g.font = (font || 'italic 500') + ' ' + Math.round(size) + 'px Newsreader, Georgia, serif'; g.fillText(s, x, y); }
  function arrow(x, y, u, v, col, w) { var n = Math.hypot(u, v); if (n < 3) return; var a = Math.atan2(v, u), h = Math.min(9, n * .5); path([[x, y], [x + u - Math.cos(a) * h * .7, y + v - Math.sin(a) * h * .7]], col, w || 2); g.fillStyle = col; g.beginPath(); g.moveTo(x + u, y + v); g.lineTo(x + u - h * Math.cos(a - .42), y + v - h * Math.sin(a - .42)); g.lineTo(x + u - h * Math.cos(a + .42), y + v - h * Math.sin(a + .42)); g.fill(); }
  function ball(x, y, r, c) { var q = g.createRadialGradient(x - r * .38, y - r * .42, r * .05, x, y, r); q.addColorStop(0, rgba(c.map(function (v) { return v + (255 - v) * .55; }), 1)); q.addColorStop(.45, rgba(c, 1)); q.addColorStop(1, rgba(c.map(function (v, i) { return v * .22 + [6, 9, 28][i] * .78; }), 1)); g.fillStyle = q; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }

  var S = {
    math: function () { // điểm P trên mặt cầu bán kính r, góc φ trong mặt đáy, góc θ so với trục z
      var R = o.r, tl = .4 + o.py * .12, yaw = -.62 + o.px * .3, ct = Math.cos(tl), st = Math.sin(tl);
      var pr = function (x, y, z) { var a = x * Math.cos(yaw) - y * Math.sin(yaw), b = x * Math.sin(yaw) + y * Math.cos(yaw); return [o.x + a * R, o.y - (z * ct - b * st * -1) * R, -b * ct + z * st]; };
      var sph = function (th, ph, k) { k = k || 1; return pr(k * Math.sin(th) * Math.cos(ph), k * Math.sin(th) * Math.sin(ph), k * Math.cos(th)); };
      var q = g.createRadialGradient(o.x - R * .4, o.y - R * .45, R * .05, o.x, o.y, R); q.addColorStop(0, tone(.42)); q.addColorStop(.55, tone(.78)); q.addColorStop(1, tone(.94)); g.fillStyle = q; g.beginPath(); g.arc(o.x, o.y, R, 0, 7); g.fill();
      var arc = function (f, n, w, col) { var a = null, i, p; for (i = 0; i <= n; i++) { p = f(i / n); if (a) { var fr = p[2] >= 0; g.globalAlpha = fr ? .5 : .13; path([a, p], col || rgba(o.c, 1), w || 1); } a = p; } g.globalAlpha = 1; };
      var i, sp = o.t * .07; for (i = 0; i < 6; i++) (function (k) { arc(function (u) { return sph(u * Math.PI * 2, k * Math.PI / 6 + sp); }, 56); })(i);
      for (i = 1; i < 6; i++) (function (k) { arc(function (u) { return sph(k * Math.PI / 6, u * Math.PI * 2); }, 56, k === 3 ? 1.6 : 1, k === 3 ? INK : null); })(i);
      g.strokeStyle = rgba(o.c, .75); g.lineWidth = 1.2; g.beginPath(); g.arc(o.x, o.y, R, 0, 7); g.stroke();
      if (o.one) return;
      var O = pr(0, 0, 0), ax = [[1.42, 0, 0, 'x'], [0, 1.42, 0, 'y'], [0, 0, 1.34, 'z']];
      ax.forEach(function (a) { var e = pr(a[0], a[1], a[2]); arrow(O[0], O[1], e[0] - O[0], e[1] - O[1], DIM, 1.2); text(a[3], e[0] + 12, e[1] + 2, 20, INK); });
      var ph = .95 + Math.sin(o.t * .22) * .42, th = .86 + Math.sin(o.t * .17 + 1) * .16, P = sph(th, ph), Q = pr(Math.sin(th) * Math.cos(ph), Math.sin(th) * Math.sin(ph), 0);
      path([O, Q, P], INK, 1, [4, 5]);
      var seg = function (f) { var a = []; for (var k = 0; k <= 18; k++) a.push(f(k / 18)); return a; };
      path(seg(function (u) { return pr(.34 * Math.cos(ph * u), .34 * Math.sin(ph * u), 0); }), AMB, 1.8); path(seg(function (u) { return sph(th * u, ph, .4); }), AMB, 1.8);
      arrow(O[0], O[1], P[0] - O[0], P[1] - O[1], AMB, 2.4); dot(P[0], P[1], 5.5, AMB);
      var m = pr(.46 * Math.cos(ph / 2), .46 * Math.sin(ph / 2), 0), n = sph(th / 2, ph, .52); text('φ', m[0] - 4, m[1] + 8, 21, AMB); text('θ', n[0] - 2, n[1] - 4, 21, AMB); text('r', (O[0] + P[0]) / 2 - 16, (O[1] + P[1]) / 2 - 10, 21, AMB);
      text('P(r, θ, φ)', P[0] + 14, P[1] - 12, 22, INK); text('O', O[0] - 20, O[1] + 12, 20, INK);
    },
    physics: function () { // ném xiên: vₓ không đổi, v_y giảm đều theo g
      var R = o.r, x0 = o.x - R * 1.12, y0 = o.y + R * .78, w = R * 2.24, h = R * 1.42 * (1 + o.py * -.06), u = (o.t * .16) % 1.16, at = function (k) { return [x0 + w * k, y0 - 4 * h * k * (1 - k)]; }, i, p, a = [];
      if (u > 1) u = 1;
      for (i = 1; i <= 5; i++) { g.globalAlpha = .16; path([[x0, y0 - h * i / 4.4], [x0 + w, y0 - h * i / 4.4]], INK); path([[x0 + w * i / 5, y0], [x0 + w * i / 5, y0 - h * 5 / 4.4]], INK); } g.globalAlpha = 1;
      arrow(x0 - 8, y0, w + (o.one ? 14 : 40), 0, DIM, 1.3); arrow(x0, y0 + 8, 0, -h * 1.22 - 8, DIM, 1.3);
      for (i = 0; i <= 60; i++) a.push(at(i / 60)); path(a, rgba(o.c, .45), 1.4, [3, 6]); path(a.slice(0, Math.round(u * 60) + 1).concat([at(u)]), rgba(o.c, 1), 2.4);
      for (i = 0; i <= 10; i++) if (i / 10 <= u) { p = at(i / 10); g.globalAlpha = .5; dot(p[0], p[1], 4, rgba(o.c, 1)); } g.globalAlpha = 1;
      p = at(u); ball(p[0], p[1], o.one ? 8 : 12, o.c); if (o.one) return;
      path([[p[0], p[1] + 14], [p[0], y0]], DIM, 1, [3, 5]); var vx = R * .36, vy = -R * .62 * (1 - 2 * u);
      arrow(p[0], p[1], vx, 0, AMB, 2.4); text('vₓ', p[0] + vx + 8, p[1] + 4, 21, AMB); arrow(p[0], p[1], 0, vy, INK, 2.2); if (Math.abs(vy) > 22) text('vᵧ', p[0] - 26, p[1] + vy, 21, INK);
      arrow(x0 + w * .94, y0 - h * 1.1, 0, R * .3, DIM, 1.8); text('g', x0 + w * .94 + 10, y0 - h * 1.1 + R * .15, 21, INK); text('x', x0 + w + 38, y0 + 18, 20, INK); text('y', x0 - 20, y0 - h * 1.2, 20, INK); text('O', x0 - 20, y0 + 16, 20, INK);
      text('y = x·tan α − gx² / (2v₀²cos²α)', x0 + w / 2, y0 + 44, 19, DIM, 'center');
    },
    chemistry: function () { // CH4 tứ diện đều, góc liên kết 109,5°
      var R = o.r, k = 1 / Math.sqrt(3), v = [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]], ya = o.t * .28 + o.px * .8, xa = .5 + o.py * .4;
      var pr = function (p) { var x = p[0] * k, y = p[1] * k, z = p[2] * k, a = x * Math.cos(ya) + z * Math.sin(ya), b = -x * Math.sin(ya) + z * Math.cos(ya), y2 = y * Math.cos(xa) - b * Math.sin(xa), z2 = y * Math.sin(xa) + b * Math.cos(xa), s = 1 + z2 * .16; return [o.x + a * R * s, o.y + y2 * R * s, z2, s]; };
      var H = v.map(pr), C = [o.x, o.y, 0, 1], all = H.map(function (p) { return { z: p[2], p: p }; }).concat([{ z: 0, p: C, c: 1 }]).sort(function (a, b) { return a.z - b.z; });
      if (!o.one) H.forEach(function (p, i) { H.slice(i + 1).forEach(function (q) { g.globalAlpha = .22; path([p, q], INK, 1, [2, 6]); }); }); g.globalAlpha = 1;
      var bond = function (p) { var l = Math.max(9, R * .085) * p[3]; g.lineCap = 'round'; path([C, p], tone(.62), l); path([[C[0] - l * .16, C[1] - l * .2], [p[0] - l * .16, p[1] - l * .2]], tone(.2), l * .3); g.lineCap = 'butt'; };
      all.forEach(function (e) { if (!e.c && e.z < 0) bond(e.p); }); all.forEach(function (e) { if (e.c) { ball(o.x, o.y, R * .34, o.c); H.forEach(function (p) { if (p[2] >= 0) bond(p); }); text('C', o.x, o.y + 2, R * .2, '#06231f', 'center', '600'); } else { ball(e.p[0], e.p[1], R * .2 * e.p[3], [214, 222, 244]); g.globalAlpha = .55 + .45 * (e.z + 1) / 2; text('H', e.p[0], e.p[1] + 2, R * .14, '#141a36', 'center', '600'); g.globalAlpha = 1; } });
      if (o.one) return; var f = H.slice().sort(function (a, b) { return b[2] - a[2]; }), A = Math.atan2(f[0][1] - o.y, f[0][0] - o.x), B = Math.atan2(f[1][1] - o.y, f[1][0] - o.x), d = Math.atan2(Math.sin(B - A), Math.cos(B - A)), arr = [];
      for (var i = 0; i <= 20; i++) arr.push([o.x + Math.cos(A + d * i / 20) * R * .5, o.y + Math.sin(A + d * i / 20) * R * .5]); path(arr, AMB, 2);
      text('CH₄', o.x - R * 1.25, o.y - R * 1.05, 34, INK, 'left', '500'); text(L('góc H–C–H = 109,5°', 'H–C–H angle = 109.5°'), o.x - R * 1.25, o.y - R * 1.05 + 32, 19, AMB);
    },
    biology: function () { // xoắn kép, bắt cặp A–T, G–C
      var R = o.r, N = 22, i, base = ['A', 'T', 'G', 'C', 'T', 'A', 'C', 'G', 'G', 'C', 'A'], pair = { A: 'T', T: 'A', G: 'C', C: 'G' }, ph = o.t * .42 + o.px * 1.2, rot = -.32 + o.py * .06, ca = Math.cos(rot), sa = Math.sin(rot);
      var at = function (u, s) { var a = u * Math.PI * 3.1 + ph + (s ? Math.PI * .86 : 0), x = Math.cos(a) * R * .46, y = (u - .5) * R * 2.3; return [o.x + x * ca - y * sa, o.y + x * sa + y * ca, Math.sin(a)]; };
      for (i = 1; i < N; i++) { var u = i / N, p = at(u, 0), q = at(u, 1), m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], b = base[i % base.length], al = .3 + .35 * Math.abs(p[2] - q[2]) / 2; g.globalAlpha = al + .2; path([p, m], b === 'A' || b === 'T' ? AMB : rgba(o.c, 1), 2.4); path([m, q], b === 'A' || b === 'T' ? '#c98f45' : tone(.4), 2.4); g.globalAlpha = 1;
        if (!o.one && i % 3 === 1 && Math.hypot(p[0] - q[0], p[1] - q[1]) > R * .62) { text(b, p[0] + (p[0] - m[0]) * .22, p[1] + (p[1] - m[1]) * .22, 19, INK, 'center', '500'); text(pair[b], q[0] + (q[0] - m[0]) * .22, q[1] + (q[1] - m[1]) * .22, 19, INK, 'center', '500'); } }
      [0, 1].forEach(function (s) { var a = null; for (var k = 0; k <= 90; k++) { var p = at(k / 90, s); if (a) { g.lineCap = 'round'; path([a, p], p[2] > 0 ? rgba(o.c, 1) : tone(.62), 3.4 + p[2] * 1.8); } a = p; } }); g.lineCap = 'butt';
      text(L('A bắt cặp với T, G với C', 'A pairs with T, G with C'), o.x - R * 1.3, o.y + R * 1.12, 19, DIM);
    },
    english: function () { // sơ đồ nguyên âm; chấm vàng trượt theo nguyên âm đôi
      var R = o.r, X = function (b, h) { return o.x - R * 1.05 + (b * (1 - h * .0) + (1 - b) * h * .42) * R * 2.05 + o.px * 6; }, Y = function (h) { return o.y - R * .82 + h * R * 1.62 + o.py * 5; };
      var V = { 'iː': [.03, .04], 'ɪ': [.22, .2], 'e': [.08, .5], 'æ': [.1, .82], 'ɜː': [.52, .46], 'ə': [.5, .56], 'ʌ': [.6, .76], 'uː': [.95, .04], 'ʊ': [.8, .2], 'ɔː': [.96, .52], 'ɒ': [.96, .94], 'ɑː': [.82, .97] };
      var D = [['aɪ', [.3, .92], 'ɪ', 'time'], ['eɪ', 'e', 'ɪ', 'day'], ['ɔɪ', 'ɔː', 'ɪ', 'voice'], ['aʊ', [.45, .94], 'ʊ', 'now'], ['əʊ', 'ə', 'ʊ', 'home']];
      path([[X(0, 0), Y(0)], [X(1, 0), Y(0)], [X(1, 1), Y(1)], [X(0, 1), Y(1)], [X(0, 0), Y(0)]], rgba(o.c, .8), 1.5); [.33, .66].forEach(function (h) { path([[X(0, h), Y(h)], [X(1, h), Y(h)]], rgba(o.c, .28)); }); path([[X(.5, 0), Y(0)], [X(.5, 1), Y(1)]], rgba(o.c, .28));
      var k = Math.floor(o.t / 3) % 5, u = (o.t % 3) / 3, e = Math.min(1, Math.max(0, (u - .12) / .5)); e = e * e * (3 - 2 * e); var d = D[k], A = V[d[1]] || d[1], B = V[d[2]], a = [X(A[0], A[1]), Y(A[1])], b = [X(B[0], B[1]), Y(B[1])];
      Object.keys(V).forEach(function (s) { var p = V[s], x = X(p[0], p[1]), y = Y(p[1]); if (o.one) dot(x, y, 2.5, INK); else { dot(x, y, 3, rgba(o.c, 1)); text(s, x + (p[0] > .75 ? -9 : 9), y + (p[1] < .1 ? 15 : -8), R * .15, INK, p[0] > .75 ? 'right' : 'left', '500'); } });
      path([a, b], AMB, 1.4, [3, 5]); dot(a[0] + (b[0] - a[0]) * e, a[1] + (b[1] - a[1]) * e, o.one ? 5 : 8, AMB);
      if (o.one) return; text('/' + d[0] + '/', o.x - R * 1.05, Y(1) + 44, 34, AMB, 'left', '500'); text(d[3], o.x - R * 1.05 + 84, Y(1) + 46, 26, INK); text(L('lưỡi phía trước', 'front'), X(0, 0), Y(0) - 20, 17, DIM); text(L('phía sau', 'back'), X(1, 0), Y(0) - 20, 17, DIM, 'right');
    },
    literature: function () { // bốn câu mở đầu Truyện Kiều và đường gieo vần lục bát
      var R = o.r, fs = R * .152, lh = R * .43, y0 = o.y - lh * 1.2, x6 = o.x - R * 1.02, x8 = o.x - R * 1.24, k = Math.floor(o.t / 2.6) % 4, u = Math.min(1, (o.t % 2.6) / 1.1);
      var T = ['Trăm năm trong cõi người ta', 'Chữ tài chữ mệnh khéo là ghét nhau', 'Trải qua một cuộc bể dâu', 'Những điều trông thấy mà đau đớn lòng'], hit = { 0: [5], 1: [5, 7], 2: [5], 3: [5] }, at = {};
      if (o.one) { for (var j = 0; j < 4; j++) { path([[o.x - R * (j % 2 ? 1 : .7), y0 + j * lh], [o.x + R * (j % 2 ? 1 : .55), y0 + j * lh]], rgba(o.c, .6), 2.5); dot(o.x + R * (j === 1 ? 1 : .55), y0 + j * lh, 4, AMB); } return; }
      g.font = 'italic 400 ' + Math.round(fs) + 'px Newsreader, Georgia, serif'; g.textAlign = 'left'; g.textBaseline = 'middle';
      T.forEach(function (s, i) { var x = (i % 2 ? x8 : x6) + o.px * (4 + i), y = y0 + i * lh; s.split(' ').forEach(function (w, n) { var h = hit[i].indexOf(n) >= 0, wd = g.measureText(w).width; g.fillStyle = h ? AMB : INK; g.fillText(w, x, y); if (h) at[i + '.' + n] = [x + wd / 2, y]; x += wd + fs * .27; }); });
      [['0.5', '1.5'], ['1.7', '2.5'], ['2.5', '3.5']].forEach(function (r, i) { var a = at[r[0]], b = at[r[1]], p = [], n = 24, on = k === i ? u : 1; for (var q = 0; q <= n * on; q++) { var t = q / n, cx = Math.max(a[0], b[0]) + 26; p.push([(1 - t) * (1 - t) * a[0] + 2 * t * (1 - t) * cx + t * t * b[0], (1 - t) * (1 - t) * (a[1] + fs * .62) + 2 * t * (1 - t) * (a[1] + b[1]) / 2 + t * t * (b[1] - fs * .66)]); } g.globalAlpha = k === i || k === 3 ? 1 : .4; path(p, AMB, 1.7); g.globalAlpha = 1; });
      text('Truyện Kiều, Nguyễn Du', x8, y0 + 4 * lh - 4, 18, DIM); text([L('ta – là: vần chân nối vần lưng', 'ta – là: end rhyme meets inner rhyme'), L('nhau – dâu: vần chân', 'nhau – dâu: end rhyme'), L('dâu – đau: vần chân nối vần lưng', 'dâu – đau: end rhyme meets inner rhyme'), L('thể lục bát', 'six-eight verse')][k], x8, y0 - lh * .82, 20, AMB);
    }
  };
  window.SubjectScene = { draw: function (ctx, id, opt) { g = ctx; o = opt; g.save(); (S[id] || S.math)(); g.restore(); g.globalAlpha = 1; } };
})();
