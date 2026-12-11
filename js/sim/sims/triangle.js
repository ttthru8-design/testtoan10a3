/* Triangle Solver — kéo 3 đỉnh trên lưới toạ độ, hệ thức lượng trong tam giác (Toán 10) */
(function () {
  function d(p, q) { return Math.hypot(p[0] - q[0], p[1] - q[1]); }
  function geo(W, H) { var u = Math.min(W / 16, H / 11); return { ox: W / 2, oy: H / 2 + u * 0.5, u: u }; }
  function info(S) {
    var A = S.p[0], B = S.p[1], C = S.p[2], a = d(B, C), b = d(C, A), c = d(A, B);
    var area = Math.abs((B[0] - A[0]) * (C[1] - A[1]) - (C[0] - A[0]) * (B[1] - A[1])) / 2, p = (a + b + c) / 2;
    var ang = function (x, y, z) { return Math.acos(Math.max(-1, Math.min(1, (y * y + z * z - x * x) / (2 * y * z)))) * 180 / Math.PI; };
    return { a: a, b: b, c: c, S: area, p: p, A: ang(a, b, c), B: ang(b, c, a), C: ang(c, a, b), heron: Math.sqrt(Math.max(0, p * (p - a) * (p - b) * (p - c))), R: area > 1e-9 ? a * b * c / (4 * area) : null, r: area > 1e-9 ? area / p : null };
  }
  SimKit.define({
    id: 'triangle', aspect: 0.6,
    topic: { vi: 'Toán 10 · Hệ thức lượng trong tam giác', en: 'Math · Solving triangles' },
    title: { vi: 'Giải tam giác trên lưới toạ độ', en: 'Triangle Solver on a Grid' },
    desc: { vi: 'Kéo ba đỉnh A, B, C. Độ dài cạnh, góc, diện tích, bán kính đường tròn ngoại tiếp R và nội tiếp r được tính lại từ toạ độ thật.', en: 'Drag the vertices A, B, C. Side lengths, angles, area, circumradius R and inradius r are recomputed from the actual coordinates.' },
    params: [{ key: 'circ', type: 'toggle', label: { vi: 'Vẽ đường tròn ngoại tiếp', en: 'Show circumcircle' }, value: true, resets: false }],
    objectives: [
      { vi: 'Áp dụng định lí côsin, định lí sin và các công thức diện tích.', en: 'Apply the law of cosines, the law of sines and the area formulas.' },
      { vi: 'Kiểm chứng a/sin A = 2R trên nhiều tam giác khác nhau.', en: 'Check a/sin A = 2R on many different triangles.' }
    ],
    init: function () { return { p: [[-3, -2], [4, -2], [0, 3]], drag: -1 }; },
    pointer: {
      down: function (S, P, x, y, W, H) { var G = geo(W, H); for (var i = 0; i < 3; i++) if (Math.hypot(x - (G.ox + S.p[i][0] * G.u), y - (G.oy - S.p[i][1] * G.u)) < 18) { S.drag = i; return true; } return false; },
      move: function (S, P, x, y, W, H) { var G = geo(W, H); S.p[S.drag] = [Math.max(-7, Math.min(7, Math.round((x - G.ox) / G.u))), Math.max(-4, Math.min(5, Math.round((G.oy - y) / G.u)))]; },
      up: function (S) { S.drag = -1; }
    },
    draw: function (g, W, H, S, P) {
      var G = geo(W, H), I = info(S), T = function (q) { return [G.ox + q[0] * G.u, G.oy - q[1] * G.u]; };
      g.strokeStyle = 'rgba(244,234,216,.08)'; g.lineWidth = 1;
      for (var i = -8; i <= 8; i++) { g.beginPath(); g.moveTo(G.ox + i * G.u, 0); g.lineTo(G.ox + i * G.u, H); g.stroke(); }
      for (var j = -6; j <= 6; j++) { g.beginPath(); g.moveTo(0, G.oy - j * G.u); g.lineTo(W, G.oy - j * G.u); g.stroke(); }
      g.strokeStyle = 'rgba(244,234,216,.35)'; g.beginPath(); g.moveTo(0, G.oy); g.lineTo(W, G.oy); g.moveTo(G.ox, 0); g.lineTo(G.ox, H); g.stroke();
      var A = S.p[0], B = S.p[1], C = S.p[2];
      if (P.circ && I.R) {
        var D = 2 * (A[0] * (B[1] - C[1]) + B[0] * (C[1] - A[1]) + C[0] * (A[1] - B[1]));
        var sq = function (q) { return q[0] * q[0] + q[1] * q[1]; };
        var ux = (sq(A) * (B[1] - C[1]) + sq(B) * (C[1] - A[1]) + sq(C) * (A[1] - B[1])) / D, uy = (sq(A) * (C[0] - B[0]) + sq(B) * (A[0] - C[0]) + sq(C) * (B[0] - A[0])) / D;
        var O = T([ux, uy]); g.strokeStyle = 'rgba(34,211,238,.5)'; g.setLineDash([5, 4]); g.beginPath(); g.arc(O[0], O[1], I.R * G.u, 0, 7); g.stroke(); g.setLineDash([]);
        g.fillStyle = '#22d3ee'; g.fillRect(O[0] - 2, O[1] - 2, 4, 4);
      }
      var a = T(A), b = T(B), c = T(C);
      g.fillStyle = 'rgba(255,122,26,.14)'; g.strokeStyle = '#ff7a1a'; g.lineWidth = 2; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.lineTo(c[0], c[1]); g.closePath(); g.fill(); g.stroke();
      g.font = '13px "JetBrains Mono", monospace';
      [[a, 'A', A], [b, 'B', B], [c, 'C', C]].forEach(function (k, i) { g.fillStyle = i === S.drag ? '#f4ead8' : '#ff7a1a'; g.beginPath(); g.arc(k[0][0], k[0][1], 6, 0, 7); g.fill(); g.fillStyle = '#f4ead8'; g.fillText(k[1] + '(' + k[2][0] + ';' + k[2][1] + ')', k[0][0] + 8, k[0][1] - 8); });
    },
    measures: function (S) {
      var I = info(S), f = SimKit.fmt, deg = I.S < 1e-9;
      return [
        { label: 'a = BC · b = CA · c = AB', value: f(I.a, 3) + ' · ' + f(I.b, 3) + ' · ' + f(I.c, 3) },
        { label: { vi: 'Góc A · B · C', en: 'Angles A · B · C' }, value: deg ? '—' : f(I.A, 2) + '° · ' + f(I.B, 2) + '° · ' + f(I.C, 2) + '°' },
        { label: 'A + B + C', value: deg ? '—' : f(I.A + I.B + I.C, 2) + '°' },
        { label: { vi: 'Diện tích (toạ độ)', en: 'Area (coordinates)' }, value: f(I.S, 3) },
        { label: { vi: 'Diện tích (Heron)', en: 'Area (Heron)' }, value: f(I.heron, 3) },
        { label: { vi: 'R ngoại tiếp · a / (2 sin A)', en: 'Circumradius R · a / (2 sin A)' }, value: deg ? EduLang.L({ vi: 'ba điểm thẳng hàng', en: 'collinear points' }) : f(I.R, 3) + ' · ' + f(I.a / (2 * Math.sin(I.A * Math.PI / 180)), 3) },
        { label: { vi: 'r nội tiếp = S/p', en: 'Inradius r = S/p' }, value: f(I.r, 3) }
      ];
    },
    formulas: [
      { tex: 'a^2=b^2+c^2-2bc\\cos A', note: { vi: 'Định lí côsin', en: 'Law of cosines' } },
      { tex: '\\dfrac{a}{\\sin A}=\\dfrac{b}{\\sin B}=\\dfrac{c}{\\sin C}=2R', note: { vi: 'Định lí sin', en: 'Law of sines' } },
      { tex: 'S=\\tfrac12 bc\\sin A=\\sqrt{p(p-a)(p-b)(p-c)}=\\dfrac{abc}{4R}=pr', note: { vi: 'Các công thức diện tích', en: 'Area formulas' } }
    ],
    explain: { vi: 'Hai cách tính diện tích (theo toạ độ và theo Heron) luôn cho cùng một số — đó là kiểm chứng thực nghiệm cho công thức Heron. Khi kéo một đỉnh để tam giác trở nên tù, tâm đường tròn ngoại tiếp ra ngoài tam giác; khi tam giác vuông, tâm nằm đúng trung điểm cạnh huyền và R bằng nửa cạnh huyền.', en: 'The two area methods (coordinates and Heron) always agree — an experimental check of Heron’s formula. Drag a vertex to make the triangle obtuse and the circumcentre leaves the triangle; for a right triangle it sits exactly at the midpoint of the hypotenuse and R is half the hypotenuse.' },
    assumptions: [{ vi: 'Đỉnh bắt vào điểm nguyên của lưới để dễ tính tay.', en: 'Vertices snap to integer grid points for easy hand calculation.' }],
    guided: [
      { text: { vi: 'Đặt A(0;0), B(4;0), C(0;3): tam giác vuông tại A. Kiểm tra R = BC/2.', en: 'Place A(0;0), B(4;0), C(0;3): right angle at A. Check R = BC/2.' } },
      { text: { vi: 'Kéo C sang trái để góc A tù. Tâm đường tròn ngoại tiếp nằm ở đâu?', en: 'Drag C left until angle A is obtuse. Where is the circumcentre?' } },
      { text: { vi: 'Kéo ba điểm thẳng hàng: điều gì xảy ra với S và R?', en: 'Make the three points collinear: what happens to S and R?' } }
    ],
    challenge: {
      prompt: function () { return { vi: 'Tam giác có a = 7, b = 5, c = 3. Tính góc A (độ).', en: 'A triangle has a = 7, b = 5, c = 3. Find angle A in degrees.' }; },
      check: function (S, P, raw) { return Math.abs(parseFloat(raw) - 120) < 0.05; },
      hint: function () { return { vi: 'cos A = (b² + c² − a²) / (2bc).', en: 'cos A = (b² + c² − a²) / (2bc).' }; }
    }
  });
})();
