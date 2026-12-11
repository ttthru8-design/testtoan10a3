/* Vector Lab — kéo đầu mút a, b trên lưới; tổng / hiệu / k·a / tích vô hướng / góc / hình chiếu */
(function () {
  function geo(W, H) { var u = Math.min(W, H) / 11; return { u: u, ox: W / 2, oy: H / 2 }; }
  function toPx(G, v) { return [G.ox + v[0] * G.u, G.oy - v[1] * G.u]; }
  function arrow(g, a, b, c, lbl, w) {
    var dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy); if (l < 2) return; var ux = dx / l, uy = dy / l;
    g.strokeStyle = g.fillStyle = c; g.lineWidth = w || 2.4; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke();
    g.beginPath(); g.moveTo(b[0], b[1]); g.lineTo(b[0] - ux * 11 - uy * 5.5, b[1] - uy * 11 + ux * 5.5); g.lineTo(b[0] - ux * 11 + uy * 5.5, b[1] - uy * 11 - ux * 5.5); g.fill();
    if (lbl) { g.font = 'italic 700 15px "Cambria Math", serif'; g.fillText(lbl, b[0] + 6, b[1] - 6); } g.lineWidth = 1;
  }
  var dot = function (a, b) { return a[0] * b[0] + a[1] * b[1]; }, len = function (a) { return Math.hypot(a[0], a[1]); };
  SimKit.define({
    id: 'vector-lab', aspect: 0.72,
    topic: { vi: 'Toán 10 · Vectơ', en: 'Math · Vectors' },
    title: { vi: 'Phòng thí nghiệm Vectơ', en: 'Vector Lab' },
    desc: { vi: 'Kéo đầu mút (chấm tròn) của a và b. Toạ độ được làm tròn theo lưới 0,5.', en: 'Drag the tips (dots) of a and b. Coordinates snap to a 0.5 grid. Observe the vector sum, the magnitude of each vector and the dot product.' },
    params: [
      { key: 'show', type: 'select', label: { vi: 'Hiển thị', en: 'Show' }, value: 'sum', options: [{ value: 'sum', label: { vi: 'Tổng a + b (quy tắc hình bình hành)', en: 'Sum a + b (parallelogram rule)' } }, { value: 'diff', label: { vi: 'Hiệu a − b', en: 'Difference a − b' } }, { value: 'scale', label: { vi: 'Tích k·a', en: 'Scalar multiple k·a' } }, { value: 'proj', label: { vi: 'Hình chiếu của a lên b', en: 'Projection of a onto b' } }] },
      { key: 'k', label: { vi: 'Số thực k', en: 'Scalar k' }, min: -3, max: 3, step: 0.5, value: 2 }
    ],
    objectives: [
      { vi: 'Cộng, trừ vectơ bằng quy tắc hình bình hành và theo toạ độ.', en: 'Add and subtract vectors with the parallelogram rule and with coordinates.' },
      { vi: 'Tính tích vô hướng a·b = x₁x₂ + y₁y₂ và góc giữa hai vectơ.', en: 'Compute the dot product a·b = x₁x₂ + y₁y₂ and the angle between two vectors.' },
      { vi: 'Nhận biết a ⊥ b ⇔ a·b = 0.', en: 'Recognise a ⊥ b ⇔ a·b = 0.' }
    ],
    init: function () { return { a: [3, 1], b: [1, 2.5], drag: null }; },
    draw: function (g, W, H, S, P) {
      var G = geo(W, H), O = [G.ox, G.oy];
      g.strokeStyle = 'rgba(244,234,216,.07)';
      for (var i = -12; i <= 12; i++) { g.beginPath(); g.moveTo(G.ox + i * G.u, 0); g.lineTo(G.ox + i * G.u, H); g.moveTo(0, G.oy + i * G.u); g.lineTo(W, G.oy + i * G.u); g.stroke(); }
      g.strokeStyle = 'rgba(244,234,216,.35)'; g.beginPath(); g.moveTo(0, G.oy); g.lineTo(W, G.oy); g.moveTo(G.ox, 0); g.lineTo(G.ox, H); g.stroke();
      g.fillStyle = 'rgba(244,234,216,.5)'; g.font = '11px "JetBrains Mono", monospace'; g.fillText('O', G.ox + 4, G.oy + 14); g.fillText('x', W - 14, G.oy - 6); g.fillText('y', G.ox + 6, 14);
      var a = S.a, b = S.b, A = toPx(G, a), B = toPx(G, b);
      if (P.show === 'sum') {
        var s = [a[0] + b[0], a[1] + b[1]], Sp = toPx(G, s);
        g.setLineDash([5, 5]); g.strokeStyle = 'rgba(244,234,216,.35)'; g.beginPath(); g.moveTo(A[0], A[1]); g.lineTo(Sp[0], Sp[1]); g.lineTo(B[0], B[1]); g.stroke(); g.setLineDash([]);
        arrow(g, O, Sp, '#f4ead8', 'a+b', 2);
      } else if (P.show === 'diff') {
        var d = [a[0] - b[0], a[1] - b[1]]; arrow(g, B, A, '#f4ead8', 'a−b', 2); g.setLineDash([4, 5]); arrow(g, O, toPx(G, d), 'rgba(244,234,216,.5)', '', 1.5); g.setLineDash([]);
      } else if (P.show === 'scale') {
        arrow(g, O, toPx(G, [a[0] * P.k, a[1] * P.k]), '#f4ead8', (P.k + '').replace('.', ',') + 'a', 2);
      } else if (P.show === 'proj') {
        var lb = dot(b, b); if (lb > 1e-9) { var c = dot(a, b) / lb, pr = [b[0] * c, b[1] * c], Pp = toPx(G, pr);
          g.setLineDash([4, 4]); g.strokeStyle = 'rgba(244,234,216,.45)'; g.beginPath(); g.moveTo(A[0], A[1]); g.lineTo(Pp[0], Pp[1]); g.stroke(); g.setLineDash([]); arrow(g, O, Pp, '#f4ead8', 'proj', 2); }
      }
      arrow(g, O, A, '#ff7a1a', 'a'); arrow(g, O, B, '#22d3ee', 'b');
      // cung góc
      var t1 = Math.atan2(a[1], a[0]), t2 = Math.atan2(b[1], b[0]); if (len(a) > 0 && len(b) > 0) { g.strokeStyle = 'rgba(244,234,216,.6)'; g.beginPath(); var d0 = t2 - t1; while (d0 > Math.PI) d0 -= 2 * Math.PI; while (d0 < -Math.PI) d0 += 2 * Math.PI; g.arc(G.ox, G.oy, 26, -t1, -(t1 + d0), d0 > 0); g.stroke(); }
      [[A, '#ff7a1a'], [B, '#22d3ee']].forEach(function (h) { g.fillStyle = h[1]; g.beginPath(); g.arc(h[0][0], h[0][1], 7, 0, 7); g.fill(); g.strokeStyle = '#070a1c'; g.stroke(); });
    },
    pointer: {
      down: function (S, P, x, y, W, H) { var G = geo(W, H), A = toPx(G, S.a), B = toPx(G, S.b); if (Math.hypot(x - A[0], y - A[1]) < 16) S.drag = 'a'; else if (Math.hypot(x - B[0], y - B[1]) < 16) S.drag = 'b'; else return false; return true; },
      move: function (S, P, x, y, W, H) { var G = geo(W, H), v = [Math.round((x - G.ox) / G.u * 2) / 2, Math.round((G.oy - y) / G.u * 2) / 2]; v[0] = Math.max(-5, Math.min(5, v[0])); v[1] = Math.max(-5, Math.min(5, v[1])); S[S.drag] = v; },
      up: function (S) { S.drag = null; }
    },
    measures: function (S) {
      var a = S.a, b = S.b, d = dot(a, b), la = len(a), lb = len(b), c = la && lb ? d / (la * lb) : null, f = SimKit.fmt;
      return [
        { label: 'a', value: '(' + f(a[0], 1) + '; ' + f(a[1], 1) + ')' }, { label: 'b', value: '(' + f(b[0], 1) + '; ' + f(b[1], 1) + ')' },
        { label: { vi: '|a| — độ lớn', en: '|a| — magnitude' }, value: f(la, 3) }, { label: '|b|', value: f(lb, 3) },
        { label: 'a + b', value: '(' + f(a[0] + b[0], 1) + '; ' + f(a[1] + b[1], 1) + ')' },
        { label: { vi: 'Tích vô hướng a·b', en: 'Dot product a·b' }, value: f(d, 2) },
        { label: { vi: 'Góc (a, b)', en: 'Angle (a, b)' }, value: c == null ? '—' : f(Math.acos(Math.max(-1, Math.min(1, c))) * 180 / Math.PI, 1) + '°' },
        { label: { vi: 'Quan hệ', en: 'Relation' }, value: Math.abs(d) < 1e-9 && la && lb ? '⊥' : Math.abs(a[0] * b[1] - a[1] * b[0]) < 1e-9 && la && lb ? '∥' : '—' }
      ];
    },
    formulas: [
      { tex: '\\vec a+\\vec b=(x_1+x_2;\\,y_1+y_2)', note: { vi: 'Cộng theo toạ độ', en: 'Addition by coordinates' } },
      { tex: '\\vec a\\cdot\\vec b=x_1x_2+y_1y_2=|\\vec a||\\vec b|\\cos(\\vec a,\\vec b)', note: { vi: 'Tích vô hướng', en: 'Dot product' } },
      { tex: '|\\vec a|=\\sqrt{x_1^2+y_1^2}', note: { vi: 'Độ dài vectơ', en: 'Magnitude' } }
    ],
    explain: { vi: 'Tổng a + b là đường chéo của hình bình hành dựng trên a và b. Tích vô hướng là một SỐ: dương khi góc nhọn, âm khi góc tù, bằng 0 khi hai vectơ vuông góc. Hình chiếu của a lên b có độ dài đại số (a·b)/|b|.', en: 'The sum a + b is the diagonal of the parallelogram built on a and b. The dot product is a NUMBER: positive for an acute angle, negative for an obtuse angle, and zero when the vectors are perpendicular. The projection of a onto b has signed length (a·b)/|b|.' },
    assumptions: [{ vi: 'Hệ trục Oxy vuông góc, đơn vị bằng nhau trên hai trục; toạ độ làm tròn 0,5 để dễ tính tay.', en: 'Orthonormal Oxy axes; coordinates snap to 0.5 so you can check by hand.' }],
    guided: [
      { text: { vi: 'Kéo b đến (−1; 3) khi a = (3; 1). Tích vô hướng bằng bao nhiêu? Hai vectơ có quan hệ gì?', en: 'With a = (3; 1), drag b to (−1; 3). What is the dot product? How are the vectors related?' } },
      { text: { vi: 'Chọn "Hiệu a − b". Vectơ hiệu nối từ đầu mút nào đến đầu mút nào?', en: 'Choose "Difference a − b". The difference vector goes from which tip to which tip?' }, set: { show: 'diff' } },
      { text: { vi: 'Chọn "Tích k·a" và cho k âm. Hướng của k·a thay đổi thế nào?', en: 'Choose "Scalar multiple" and make k negative. How does the direction of k·a change?' }, set: { show: 'scale', k: -1.5 } }
    ],
    challenge: {
      make: function () { var r = function () { return Math.floor(Math.random() * 9) - 4; }; var a = [r(), r()], b = [r(), r()]; if (!a[0] && !a[1]) a = [2, 1]; if (!b[0] && !b[1]) b = [-1, 3]; return { a: a, b: b }; },
      prompt: function (P, c) { return { vi: 'Cho a = (' + c.a.join('; ') + ') và b = (' + c.b.join('; ') + '). Tính a·b. (Có thể kéo hai vectơ đến đúng toạ độ để kiểm tra.)', en: 'Let a = (' + c.a.join('; ') + ') and b = (' + c.b.join('; ') + '). Compute a·b. (Drag the vectors to these coordinates to check.)' }; },
      check: function (S, P, raw, c) { return parseFloat(raw) === c.a[0] * c.b[0] + c.a[1] * c.b[1]; },
      hint: function () { return { vi: 'a·b = x₁x₂ + y₁y₂', en: 'a·b = x₁x₂ + y₁y₂' }; }
    }
  });
})();
