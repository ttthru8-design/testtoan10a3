/* Đồ thị hàm số bậc hai y = ax² + bx + c — đỉnh, trục đối xứng, Δ, nghiệm, giao Oy */
(function () {
  var f = function (x, P) { return P.a * x * x + P.b * x + P.c; };
  function view(W, H) { var u = Math.min(W / 16, H / 12); return { u: u, ox: W / 2, oy: H / 2 }; }
  function info(P) { var D = P.b * P.b - 4 * P.a * P.c, xv = -P.b / (2 * P.a), yv = -D / (4 * P.a), r = D < 0 ? [] : D === 0 ? [xv] : [(-P.b - Math.sqrt(D)) / (2 * P.a), (-P.b + Math.sqrt(D)) / (2 * P.a)].sort(function (p, q) { return p - q; }); return { D: D, xv: xv, yv: yv, r: r }; }
  SimKit.define({
    id: 'quadratic', aspect: 0.66,
    topic: { vi: 'Toán 10 · Hàm số bậc hai', en: 'Math · Quadratic functions' },
    title: { vi: 'Khám phá Đồ thị bậc hai', en: 'Quadratic Graph Explorer' },
    desc: { vi: 'Đổi các hệ số a, b, c. Kéo điểm M trên parabol để đọc toạ độ.', en: 'Change the coefficients a, b, c. Drag point M along the parabola to read its coordinates; follow the vertex, the axis of symmetry and the roots.' },
    params: [
      { key: 'a', label: { vi: 'Hệ số a (a ≠ 0)', en: 'Coefficient a (a ≠ 0)' }, min: -3, max: 3, step: 0.25, value: 1 },
      { key: 'b', label: { vi: 'Hệ số b', en: 'Coefficient b' }, min: -6, max: 6, step: 0.5, value: -2 },
      { key: 'c', label: { vi: 'Hệ số c', en: 'Coefficient c' }, min: -6, max: 6, step: 0.5, value: -3 }
    ],
    objectives: [
      { vi: 'Xác định đỉnh I(−b/2a; −Δ/4a) và trục đối xứng x = −b/2a.', en: 'Find the vertex I(−b/2a; −Δ/4a) and the axis of symmetry x = −b/2a.' },
      { vi: 'Liên hệ dấu của Δ với số giao điểm của parabol và Ox.', en: 'Link the sign of the discriminant Δ to the number of x-intercepts.' },
      { vi: 'Thấy dấu của a quyết định bề lõm (quay lên / quay xuống).', en: 'See that the sign of a decides whether the parabola opens up or down.' }
    ],
    init: function () { return { mx: 2, drag: false }; },
    onParam: function (S, P, k) { if (k === 'a' && P.a === 0) { P.a = 0.25; } },
    draw: function (g, W, H, S, P) {
      if (P.a === 0) P.a = 0.25;
      var V = view(W, H), X = function (x) { return V.ox + x * V.u; }, Y = function (y) { return V.oy - y * V.u; }, I = info(P);
      g.strokeStyle = 'rgba(244,234,216,.06)';
      for (var i = -20; i <= 20; i++) { g.beginPath(); g.moveTo(X(i), 0); g.lineTo(X(i), H); g.moveTo(0, Y(i)); g.lineTo(W, Y(i)); g.stroke(); }
      g.strokeStyle = 'rgba(244,234,216,.4)'; g.beginPath(); g.moveTo(0, V.oy); g.lineTo(W, V.oy); g.moveTo(V.ox, 0); g.lineTo(V.ox, H); g.stroke();
      g.fillStyle = 'rgba(244,234,216,.45)'; g.font = '10px "JetBrains Mono", monospace'; for (i = -7; i <= 7; i++) if (i) { g.fillText(i, X(i) - 3, V.oy + 12); }
      // trục đối xứng
      g.setLineDash([5, 5]); g.strokeStyle = 'rgba(255,122,26,.6)'; g.beginPath(); g.moveTo(X(I.xv), 0); g.lineTo(X(I.xv), H); g.stroke(); g.setLineDash([]);
      g.strokeStyle = '#22d3ee'; g.lineWidth = 2.4; g.beginPath(); var first = true;
      for (var px = 0; px <= W; px += 2) { var x = (px - V.ox) / V.u, y = f(x, P), py = Y(y); if (py < -2000 || py > H + 2000) { first = true; continue; } if (first) { g.moveTo(px, py); first = false; } else g.lineTo(px, py); }
      g.stroke(); g.lineWidth = 1;
      function dotp(x, y, c, l) { g.fillStyle = c; g.beginPath(); g.arc(X(x), Y(y), 5, 0, 7); g.fill(); if (l) { g.font = '600 12px sans-serif'; g.fillText(l, X(x) + 7, Y(y) - 7); } }
      dotp(I.xv, I.yv, '#ff7a1a', 'I'); I.r.forEach(function (r) { dotp(r, 0, '#f4ead8'); }); dotp(0, P.c, '#a78bfa');
      var my = f(S.mx, P); dotp(S.mx, my, '#fde68a', 'M'); S._m = [X(S.mx), Y(my)];
      g.fillStyle = 'rgba(244,234,216,.85)'; g.font = '13px "JetBrains Mono", monospace';
      g.fillText('y = ' + fmtTerm(P.a, 'x²', true) + fmtTerm(P.b, 'x') + fmtTerm(P.c, ''), 12, 20);
    },
    pointer: {
      down: function (S, P, x, y) { if (!S._m || Math.hypot(x - S._m[0], y - S._m[1]) > 16) return false; S.drag = true; return true; },
      move: function (S, P, x, y, W, H) { var V = view(W, H); S.mx = Math.round((x - V.ox) / V.u * 4) / 4; },
      up: function (S) { S.drag = false; }
    },
    measures: function (S, P) {
      var I = info(P), q = SimKit.fmt;
      return [
        { label: { vi: 'Biệt thức Δ = b² − 4ac', en: 'Discriminant Δ = b² − 4ac' }, value: q(I.D, 3) },
        { label: { vi: 'Đỉnh I', en: 'Vertex I' }, value: '(' + q(I.xv, 3) + '; ' + q(I.yv, 3) + ')' },
        { label: { vi: 'Trục đối xứng', en: 'Axis of symmetry' }, value: 'x = ' + q(I.xv, 3) },
        { label: { vi: 'Nghiệm (giao Ox)', en: 'Roots (x-intercepts)' }, value: I.r.length ? I.r.map(function (r) { return q(r, 3); }).join(' ; ') : (EduLang.mode === 'vi' ? 'vô nghiệm thực' : 'no real roots') },
        { label: { vi: 'Giao Oy', en: 'y-intercept' }, value: '(0; ' + q(P.c, 2) + ')' },
        { label: { vi: 'Bề lõm', en: 'Opens' }, value: P.a > 0 ? (EduLang.mode === 'vi' ? 'quay lên (a > 0)' : 'upward (a > 0)') : (EduLang.mode === 'vi' ? 'quay xuống (a < 0)' : 'downward (a < 0)') },
        { label: { vi: 'Điểm M', en: 'Point M' }, value: '(' + q(S.mx, 2) + '; ' + q(f(S.mx, P), 3) + ')' }
      ];
    },
    formulas: [
      { tex: 'I\\left(-\\dfrac{b}{2a};\\,-\\dfrac{\\Delta}{4a}\\right),\\ \\Delta=b^2-4ac', note: { vi: 'Toạ độ đỉnh', en: 'Vertex' } },
      { tex: 'x_{1,2}=\\dfrac{-b\\pm\\sqrt{\\Delta}}{2a}\\ (\\Delta\\ge 0)', note: { vi: 'Hoành độ giao điểm với Ox', en: 'x-intercepts' } },
      { tex: 'y=a\\left(x+\\dfrac{b}{2a}\\right)^2-\\dfrac{\\Delta}{4a}', note: { vi: 'Dạng chính tắc — giải thích vì sao đỉnh ở đó', en: 'Vertex form — explains where the vertex is' } }
    ],
    explain: { vi: 'Viết lại y = a(x + b/2a)² − Δ/4a: bình phương luôn ≥ 0 nên khi a > 0, y nhỏ nhất bằng −Δ/4a tại x = −b/2a (đỉnh); khi a < 0 đó là giá trị lớn nhất. Parabol cắt Ox khi y = 0 có nghiệm, tức Δ ≥ 0. Đổi c chỉ tịnh tiến đồ thị theo phương thẳng đứng; đổi b làm đỉnh di chuyển trên một parabol khác.', en: 'Rewrite y = a(x + b/2a)² − Δ/4a: a square is always ≥ 0, so for a > 0 the minimum value −Δ/4a occurs at x = −b/2a (the vertex); for a < 0 it is the maximum. The parabola meets the x-axis when y = 0 has a root, i.e. when Δ ≥ 0. Changing c only shifts the graph vertically; changing b moves the vertex along another parabola.' },
    assumptions: [{ vi: 'a ≠ 0 (nếu a = 0 là hàm bậc nhất) — thanh trượt bỏ qua giá trị 0.', en: 'a ≠ 0 (a = 0 would be linear) — the slider skips 0.' }],
    guided: [
      { text: { vi: 'Với y = x² − 2x − 3, đọc Δ và hai nghiệm. Kiểm tra lại: (x + 1)(x − 3).', en: 'For y = x² − 2x − 3, read Δ and the two roots. Check: (x + 1)(x − 3).' }, set: { a: 1, b: -2, c: -3 } },
      { text: { vi: 'Tăng c dần đến khi parabol chỉ chạm Ox. Khi đó Δ bằng bao nhiêu?', en: 'Increase c until the parabola just touches the x-axis. What is Δ then?' }, set: { a: 1, b: -2, c: 0 } },
      { text: { vi: 'Đổi dấu a. Đỉnh trở thành điểm cao nhất hay thấp nhất?', en: 'Flip the sign of a. Is the vertex now the highest or lowest point?' }, set: { a: -1, b: -2, c: 3 } }
    ],
    challenge: {
      make: function () { var a = [1, -1, 2, -2][Math.floor(Math.random() * 4)], h = Math.floor(Math.random() * 7) - 3, k = Math.floor(Math.random() * 7) - 3; return { a: a, b: -2 * a * h, c: a * h * h + k, h: h, k: k }; },
      prompt: function (P, c) { return { vi: 'Tìm hoành độ đỉnh của parabol y = ' + fmtTerm(c.a, 'x²', true) + fmtTerm(c.b, 'x') + fmtTerm(c.c, '') + '.', en: 'Find the x-coordinate of the vertex of y = ' + fmtTerm(c.a, 'x²', true) + fmtTerm(c.b, 'x') + fmtTerm(c.c, '') + '.' }; },
      check: function (S, P, raw, c) { return parseFloat(raw) === c.h; },
      hint: function () { return { vi: 'x = −b / (2a)', en: 'x = −b / (2a)' }; }
    }
  });
  function fmtTerm(v, x, first) {
    if (v === 0) return first ? '0' : ''; var s = Math.abs(v), str = (s === 1 && x ? '' : String(s).replace('.', ',')) + x;
    return first ? (v < 0 ? '−' : '') + str : (v < 0 ? ' − ' : ' + ') + str;
  }
})();
