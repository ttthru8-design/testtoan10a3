/* Inequality Visualizer — miền nghiệm bất phương trình bậc nhất hai ẩn ax + by (≤,<,≥,>) c (Toán 10) */
(function () {
  var SIGNS = { le: '≤', lt: '<', ge: '≥', gt: '>' };
  function holds(v, c, sg) { return sg === 'le' ? v <= c + 1e-9 : sg === 'lt' ? v < c - 1e-9 : sg === 'ge' ? v >= c - 1e-9 : v > c + 1e-9; }
  function geo(W, H) { var u = Math.min(W, H) / 14; return { ox: W / 2, oy: H / 2, u: u }; }
  SimKit.define({
    id: 'inequality', aspect: 0.62,
    topic: { vi: 'Toán 10 · Bất phương trình bậc nhất hai ẩn', en: 'Math · Linear inequalities in two variables' },
    title: { vi: 'Miền nghiệm bất phương trình', en: 'Inequality Region Visualizer' },
    desc: { vi: 'Đặt a, b, c và dấu bất đẳng thức. Đường thẳng ax + by = c chia mặt phẳng làm hai nửa; phần tô cam là miền nghiệm. Kéo điểm M để thử.', en: 'Set a, b, c and the inequality sign. The line ax + by = c splits the plane in two; the orange half-plane is the solution set. Drag point M to test.' },
    params: [
      { key: 'a', label: 'a', min: -5, max: 5, step: 1, value: 2 },
      { key: 'b', label: 'b', min: -5, max: 5, step: 1, value: 3 },
      { key: 'c', label: 'c', min: -12, max: 12, step: 1, value: 6 },
      { key: 'sg', type: 'select', label: { vi: 'Dấu', en: 'Sign' }, value: 'le', options: Object.keys(SIGNS).map(function (k) { return { value: k, label: SIGNS[k] }; }) }
    ],
    objectives: [
      { vi: 'Biểu diễn miền nghiệm của ax + by ≤ c bằng cách thử một điểm không nằm trên đường thẳng.', en: 'Represent the solution set of ax + by ≤ c by testing a point not on the line.' },
      { vi: 'Phân biệt bờ được lấy (≤, ≥: nét liền) và bờ không lấy (<, >: nét đứt).', en: 'Tell an included boundary (≤, ≥: solid) from an excluded one (<, >: dashed).' }
    ],
    init: function () { return { m: [0, 0] }; },
    pointer: {
      down: function (S, P, x, y, W, H) { var G = geo(W, H); return Math.hypot(x - (G.ox + S.m[0] * G.u), y - (G.oy - S.m[1] * G.u)) < 18; },
      move: function (S, P, x, y, W, H) { var G = geo(W, H); S.m = [Math.max(-6, Math.min(6, Math.round((x - G.ox) / G.u * 2) / 2)), Math.max(-6, Math.min(6, Math.round((G.oy - y) / G.u * 2) / 2))]; }
    },
    draw: function (g, W, H, S, P) {
      var G = geo(W, H), step = 4;
      if (P.a !== 0 || P.b !== 0) {
        g.fillStyle = 'rgba(255,122,26,.22)';
        for (var px = 0; px < W; px += step) for (var py = 0; py < H; py += step) { var x = (px + step / 2 - G.ox) / G.u, y = (G.oy - py - step / 2) / G.u; if (holds(P.a * x + P.b * y, P.c, P.sg)) g.fillRect(px, py, step, step); }
      }
      g.strokeStyle = 'rgba(244,234,216,.08)'; g.lineWidth = 1;
      for (var i = -7; i <= 7; i++) { g.beginPath(); g.moveTo(G.ox + i * G.u, 0); g.lineTo(G.ox + i * G.u, H); g.moveTo(0, G.oy - i * G.u); g.lineTo(W, G.oy - i * G.u); g.stroke(); }
      g.strokeStyle = 'rgba(244,234,216,.45)'; g.beginPath(); g.moveTo(0, G.oy); g.lineTo(W, G.oy); g.moveTo(G.ox, 0); g.lineTo(G.ox, H); g.stroke();
      if (P.a !== 0 || P.b !== 0) {
        g.strokeStyle = '#ff7a1a'; g.lineWidth = 2.5; if (P.sg === 'lt' || P.sg === 'gt') g.setLineDash([8, 6]);
        g.beginPath();
        if (P.b !== 0) { var x1 = -8, x2 = 8; g.moveTo(G.ox + x1 * G.u, G.oy - (P.c - P.a * x1) / P.b * G.u); g.lineTo(G.ox + x2 * G.u, G.oy - (P.c - P.a * x2) / P.b * G.u); }
        else { var xv = P.c / P.a; g.moveTo(G.ox + xv * G.u, 0); g.lineTo(G.ox + xv * G.u, H); }
        g.stroke(); g.setLineDash([]);
      }
      var ok = holds(P.a * S.m[0] + P.b * S.m[1], P.c, P.sg);
      g.fillStyle = ok ? '#22d3ee' : '#f43f5e'; g.beginPath(); g.arc(G.ox + S.m[0] * G.u, G.oy - S.m[1] * G.u, 7, 0, 7); g.fill();
      g.fillStyle = '#f4ead8'; g.font = '13px "JetBrains Mono", monospace';
      g.fillText('M(' + SimKit.fmt(S.m[0], 1) + '; ' + SimKit.fmt(S.m[1], 1) + ')', G.ox + S.m[0] * G.u + 10, G.oy - S.m[1] * G.u - 10);
      g.fillText(P.a + 'x + ' + P.b + 'y ' + SIGNS[P.sg] + ' ' + P.c, 12, 20);
    },
    measures: function (S, P) {
      var v = P.a * S.m[0] + P.b * S.m[1], f = SimKit.fmt, ok = holds(v, P.c, P.sg);
      return [
        { label: { vi: 'Giá trị ax + by tại M', en: 'ax + by at M' }, value: f(v, 2) },
        { label: { vi: 'So sánh với c', en: 'Compare with c' }, value: f(v, 2) + ' ' + SIGNS[P.sg] + ' ' + P.c + ' ?' },
        { label: { vi: 'M thuộc miền nghiệm?', en: 'Is M a solution?' }, value: EduLang.L(ok ? { vi: 'Có', en: 'Yes' } : { vi: 'Không', en: 'No' }) },
        { label: { vi: 'Giao với Ox', en: 'x-intercept' }, value: P.a ? f(P.c / P.a, 2) : '—' },
        { label: { vi: 'Giao với Oy', en: 'y-intercept' }, value: P.b ? f(P.c / P.b, 2) : '—' },
        { label: { vi: 'Bờ', en: 'Boundary' }, value: EduLang.L(P.sg === 'le' || P.sg === 'ge' ? { vi: 'được lấy (nét liền)', en: 'included (solid)' } : { vi: 'không lấy (nét đứt)', en: 'excluded (dashed)' }) }
      ];
    },
    formulas: [
      { tex: 'ax+by\\le c\\quad(a^2+b^2\\ne0)', note: { vi: 'Bất phương trình bậc nhất hai ẩn', en: 'Linear inequality in two variables' } },
      { tex: 'ax_0+by_0\\le c\\ \\Rightarrow\\ M(x_0;y_0)\\ \\text{là nghiệm}', note: { vi: 'Thử một điểm để chọn nửa mặt phẳng', en: 'Test one point to pick the half-plane' } }
    ],
    explain: { vi: 'Đường thẳng ax + by = c là bờ. Mọi điểm cùng một phía của bờ cho ax + by cùng dấu so với c, nên chỉ cần thử một điểm (thường là O(0; 0) nếu O không nằm trên bờ). Lưu ý: trong sách giáo khoa người ta thường gạch bỏ phần KHÔNG là nghiệm; ở đây tô màu phần LÀ nghiệm để dễ quan sát.', en: 'The line ax + by = c is the boundary. All points on one side give ax + by on the same side of c, so testing a single point is enough (usually O(0; 0) if it is not on the line). Note: Vietnamese textbooks usually shade the region that is NOT a solution; here the solution region is shaded for clarity.' },
    assumptions: [{ vi: 'a và b không đồng thời bằng 0.', en: 'a and b are not both zero.' }],
    guided: [
      { text: { vi: 'Với 2x + 3y ≤ 6, kéo M về O(0; 0). O có là nghiệm không? Vì sao miền tô chứa O?', en: 'For 2x + 3y ≤ 6, drag M to O(0; 0). Is O a solution? Why does the shaded side contain O?' }, set: { a: 2, b: 3, c: 6, sg: 'le' } },
      { text: { vi: 'Đổi dấu thành <. Bờ thay đổi thế nào?', en: 'Change the sign to <. What happens to the boundary?' }, set: { sg: 'lt' } },
      { text: { vi: 'Đặt b = 0: bờ là đường thẳng đứng x = c/a.', en: 'Set b = 0: the boundary becomes the vertical line x = c/a.' }, set: { a: 2, b: 0, c: 4, sg: 'ge' } }
    ],
    challenge: {
      prompt: function () { return { vi: 'Miền nghiệm của hệ x ≥ 0, y ≥ 0, 2x + 3y ≤ 12 là một tam giác. Tìm giá trị lớn nhất của F = x + y trên miền đó.', en: 'The solution set of x ≥ 0, y ≥ 0, 2x + 3y ≤ 12 is a triangle. Find the maximum of F = x + y on it.' }; },
      check: function (S, P, raw) { return Math.abs(parseFloat(raw) - 6) < 1e-6; },
      hint: function () { return { vi: 'Giá trị lớn nhất đạt tại một đỉnh: (0;0), (6;0), (0;4).', en: 'The maximum occurs at a vertex: (0;0), (6;0), (0;4).' }; }
    }
  });
})();
