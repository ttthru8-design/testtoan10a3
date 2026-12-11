/* Con lắc đơn — tích phân số phương trình đầy đủ θ″ = −(g/L)·sin θ − b·θ′ (RK4, h = 1/480 s) */
(function () {
  var D = Math.PI / 180;
  function acc(th, om, P) { return -(P.g / P.L) * Math.sin(th) - P.b * om; }
  function rk4(S, P, h) {
    var t1 = S.om, a1 = acc(S.th, S.om, P);
    var t2 = S.om + a1 * h / 2, a2 = acc(S.th + t1 * h / 2, t2, P);
    var t3 = S.om + a2 * h / 2, a3 = acc(S.th + t2 * h / 2, t3, P);
    var t4 = S.om + a3 * h, a4 = acc(S.th + t3 * h, t4, P);
    S.th += h / 6 * (t1 + 2 * t2 + 2 * t3 + t4); S.om += h / 6 * (a1 + 2 * a2 + 2 * a3 + a4);
  }
  function energy(S, P) { var v = S.om * P.L, h = P.L * (1 - Math.cos(S.th)); return { k: 0.5 * P.m * v * v, p: P.m * P.g * h, v: v }; }
  SimKit.define({
    id: 'pendulum', h: 1 / 480, autoplay: true, aspect: 0.62,
    topic: { vi: 'Vật Lí · Dao động & năng lượng', en: 'Physics · Oscillation & energy' },
    title: { vi: 'Con lắc đơn', en: 'Pendulum' },
    desc: { vi: 'Kéo quả nặng để đặt góc lệch ban đầu. Mô hình giải phương trình đầy đủ (không dùng xấp xỉ góc nhỏ) nên thấy được chu kì tăng khi biên độ lớn.', en: 'Drag the bob to set the release angle. The model solves the full equation (no small-angle approximation), so you can see the period grow at large amplitude. Track kinetic energy, potential energy and mechanical energy.' },
    params: [
      { key: 'L', label: { vi: 'Chiều dài dây L', en: 'Length L' }, min: 0.2, max: 2, step: 0.05, value: 1, unit: 'm' },
      { key: 'a0', label: { vi: 'Góc lệch ban đầu θ₀', en: 'Release angle θ₀' }, min: 2, max: 80, step: 1, value: 20, unit: '°' },
      { key: 'm', label: { vi: 'Khối lượng m', en: 'Mass m' }, min: 0.1, max: 2, step: 0.1, value: 0.5, unit: 'kg' },
      { key: 'g', type: 'select', label: { vi: 'Trọng trường', en: 'Gravity' }, value: 9.81, options: [{ value: 9.81, label: { vi: 'Trái Đất · 9,81 m/s²', en: 'Earth · 9.81 m/s²' } }, { value: 3.71, label: { vi: 'Sao Hỏa · 3,71 m/s²', en: 'Mars · 3.71 m/s²' } }, { value: 1.62, label: { vi: 'Mặt Trăng · 1,62 m/s²', en: 'Moon · 1.62 m/s²' } }] },
      { key: 'b', label: { vi: 'Hệ số cản b', en: 'Damping b' }, min: 0, max: 0.6, step: 0.02, value: 0, unit: 's⁻¹' }
    ],
    objectives: [
      { vi: 'Đo chu kì và so sánh với công thức góc nhỏ T₀ = 2π√(L/g).', en: 'Measure the period and compare with the small-angle formula T₀ = 2π√(L/g).' },
      { vi: 'Thấy chu kì không phụ thuộc khối lượng.', en: 'See that the period does not depend on mass.' },
      { vi: 'Quan sát động năng ↔ thế năng, cơ năng không đổi khi không có lực cản.', en: 'Watch kinetic ↔ potential energy, with constant mechanical energy when there is no damping.' }
    ],
    init: function (P) { return { th: P.a0 * D, om: 0, lastCross: null, periods: [], prevTh: P.a0 * D, E0: null }; },
    step: function (S, P, h, t) {
      var before = S.om; rk4(S, P, h);
      if (before > 0 && S.om <= 0) { if (S.lastCross != null) S.periods.push(t - S.lastCross); S.lastCross = t; if (S.periods.length > 6) S.periods.shift(); }
    },
    draw: function (g, W, H, S, P) {
      var px = W / 2, py = H * 0.1, sc = (H * 0.78) / 2.05, len = P.L * sc, bx = px + Math.sin(S.th) * len, by = py + Math.cos(S.th) * len;
      g.strokeStyle = 'rgba(244,234,216,.25)'; g.setLineDash([4, 5]); g.beginPath(); g.arc(px, py, len, Math.PI / 2 - P.a0 * D, Math.PI / 2 + P.a0 * D); g.stroke(); g.setLineDash([]);
      g.beginPath(); g.moveTo(px, py); g.lineTo(px, py + len + 10); g.strokeStyle = 'rgba(244,234,216,.15)'; g.stroke();
      g.fillStyle = '#f4ead8'; g.fillRect(px - 50, py - 5, 100, 5);
      g.strokeStyle = '#f4ead8'; g.lineWidth = 2; g.beginPath(); g.moveTo(px, py); g.lineTo(bx, by); g.stroke(); g.lineWidth = 1;
      var r = 8 + P.m * 6; g.fillStyle = '#ff7a1a'; g.beginPath(); g.arc(bx, by, r, 0, 7); g.fill();
      // vector vận tốc (tiếp tuyến) và trọng lực
      var v = S.om * P.L, vs = 22;
      arrow(g, bx, by, bx + Math.cos(S.th) * v * vs, by - Math.sin(S.th) * v * vs, '#22d3ee', 'v');
      arrow(g, bx, by, bx, by + 18 + P.m * 18, '#fb7185', 'P');
      g.fillStyle = 'rgba(244,234,216,.7)'; g.font = '12px "JetBrains Mono", monospace'; g.fillText('θ = ' + SimKit.fmt(S.th / D, 1) + '°', 12, 20);
      S._bob = [bx, by, r];
    },
    pointer: {
      down: function (S, P, x, y) { var b = S._bob; if (!b || Math.hypot(x - b[0], y - b[1]) > b[2] + 14) return false; S.drag = true; return true; },
      move: function (S, P, x, y, W, H) { var a = Math.atan2(x - W / 2, y - H * 0.1); a = Math.max(-80 * D, Math.min(80 * D, a)); S.th = a; S.om = 0; P.a0 = Math.round(Math.abs(a) / D); },
      up: function (S, P) { S.drag = false; S.lastCross = null; S.periods = []; }
    },
    measures: function (S, P) {
      var e = energy(S, P), T0 = 2 * Math.PI * Math.sqrt(P.L / P.g), Tm = S.periods.length ? S.periods[S.periods.length - 1] : null;
      return [
        { label: { vi: 'Góc θ', en: 'Angle θ' }, value: SimKit.fmt(S.th / D, 1), unit: '°' },
        { label: { vi: 'Tốc độ v', en: 'Speed v' }, value: SimKit.fmt(Math.abs(e.v), 2), unit: 'm/s' },
        { label: { vi: 'Chu kì đo được T', en: 'Measured period T' }, value: SimKit.fmt(Tm, 3), unit: 's' },
        { label: { vi: 'Công thức góc nhỏ T₀', en: 'Small-angle T₀' }, value: SimKit.fmt(T0, 3), unit: 's' },
        { label: { vi: 'Động năng Wđ', en: 'Kinetic energy' }, value: SimKit.fmt(e.k, 3), unit: 'J' },
        { label: { vi: 'Thế năng Wt', en: 'Potential energy' }, value: SimKit.fmt(e.p, 3), unit: 'J' },
        { label: { vi: 'Cơ năng W', en: 'Mechanical energy' }, value: SimKit.fmt(e.k + e.p, 4), unit: 'J' }
      ];
    },
    graph: { names: [{ vi: 'Wđ (J)', en: 'KE (J)' }, { vi: 'Wt (J)', en: 'PE (J)' }, { vi: 'W (J)', en: 'E (J)' }], colors: ['#22d3ee', '#ff7a1a', '#f4ead8'], y: function (S, P) { var e = energy(S, P); return [e.k, e.p, e.k + e.p]; } },
    formulas: [
      { tex: '\\ddot\\theta = -\\dfrac{g}{L}\\sin\\theta - b\\,\\dot\\theta', note: { vi: 'Phương trình chuyển động (giải số RK4)', en: 'Equation of motion (solved numerically, RK4)' } },
      { tex: 'T_0 = 2\\pi\\sqrt{L/g}', note: { vi: 'Chỉ đúng gần đúng khi θ₀ nhỏ (≲ 10°)', en: 'Approximation valid only for small θ₀ (≲ 10°)' } },
      { tex: 'W = \\tfrac12 m v^2 + mgL(1-\\cos\\theta)', note: { vi: 'Cơ năng (gốc thế năng tại vị trí cân bằng)', en: 'Mechanical energy (zero PE at equilibrium)' } }
    ],
    explain: { vi: 'Thành phần trọng lực theo phương tiếp tuyến −mg·sin θ kéo vật về vị trí cân bằng. Khi θ nhỏ, sin θ ≈ θ nên dao động gần điều hòa với chu kì T₀. Ở biên độ lớn, sin θ < θ, lực kéo về yếu hơn mức tuyến tính nên chu kì dài hơn T₀ (θ₀ = 60° dài hơn khoảng 7%). Khối lượng xuất hiện ở cả lực và quán tính nên bị triệt tiêu: chu kì không phụ thuộc m.', en: 'The tangential component of gravity, −mg·sin θ, pulls the bob back toward equilibrium. For small θ, sin θ ≈ θ, so the motion is nearly simple harmonic with period T₀. At large amplitude sin θ < θ, the restoring force is weaker than linear, so the period is longer than T₀ (about 7% longer at θ₀ = 60°). Mass appears in both the force and the inertia and cancels: the period does not depend on m.' },
    assumptions: [
      { vi: 'Dây không dãn, khối lượng dây bỏ qua; vật coi là chất điểm.', en: 'Inextensible, massless string; the bob is a point mass.' },
      { vi: 'Lực cản mô hình hóa tuyến tính theo vận tốc góc (b·θ′); b = 0 là không có ma sát.', en: 'Drag is modelled as linear in angular velocity (b·θ′); b = 0 means no friction.' },
      { vi: 'Sai số số học của RK4 với bước 1/480 s nhỏ hơn 0,01% cơ năng trong vài chục chu kì.', en: 'RK4 with a 1/480 s step keeps the energy error below 0.01% over tens of periods.' }
    ],
    guided: [
      { text: { vi: 'Đặt θ₀ = 10°, L = 1 m. Chạy và đọc chu kì đo được T rồi so với T₀.', en: 'Set θ₀ = 10°, L = 1 m. Run it and compare the measured period T with T₀.' }, set: { a0: 10, L: 1, b: 0, g: 9.81 } },
      { text: { vi: 'Tăng θ₀ lên 60°. T còn bằng T₀ không? Vì sao?', en: 'Increase θ₀ to 60°. Is T still equal to T₀? Why?' }, set: { a0: 60, L: 1, b: 0, g: 9.81 } },
      { text: { vi: 'Giữ θ₀ = 10° và đổi m từ 0,1 đến 2 kg. Chu kì có đổi không?', en: 'Keep θ₀ = 10° and change m from 0.1 to 2 kg. Does the period change?' }, set: { a0: 10, m: 2, b: 0 } },
      { text: { vi: 'Chuyển sang Mặt Trăng. Chu kì tăng bao nhiêu lần? (Gợi ý: √(9,81/1,62))', en: 'Switch to the Moon. By what factor does the period grow? (Hint: √(9.81/1.62))' }, set: { a0: 10, g: 1.62, b: 0 } },
      { text: { vi: 'Bật lực cản b = 0,2. Quan sát đường cơ năng W trên đồ thị.', en: 'Turn on damping b = 0.2. Watch the mechanical-energy curve on the graph.' }, set: { a0: 30, b: 0.2, g: 9.81 } }
    ],
    challenge: {
      make: function () { return { L: [0.25, 0.4, 0.64, 0.9, 1.44, 1.6][Math.floor(Math.random() * 6)] }; },
      prompt: function (P, c) { return { vi: 'Trên Trái Đất (g = 9,81 m/s²), con lắc dài L = ' + String(c.L).replace('.', ',') + ' m dao động với biên độ nhỏ. Tính chu kì T (s), làm tròn 2 chữ số thập phân. Sau đó đặt L để kiểm chứng.', en: 'On Earth (g = 9.81 m/s²), a pendulum of length L = ' + c.L + ' m swings with small amplitude. Find its period T in seconds (2 decimal places), then set L to verify.' }; },
      unit: 's', check: function (S, P, raw, c) { var v = parseFloat(raw), T = 2 * Math.PI * Math.sqrt(c.L / 9.81); return isFinite(v) && Math.abs(v - T) <= 0.015 + 1e-9; },
      hint: function (P, c) { return { vi: 'T₀ = 2π√(L/g) = 2π√(' + String(c.L).replace('.', ',') + '/9,81)', en: 'T₀ = 2π√(L/g) = 2π√(' + c.L + '/9.81)' }; },
      explain: function (P, c) { var T = 2 * Math.PI * Math.sqrt(c.L / 9.81); return { vi: 'T ≈ ' + T.toFixed(3).replace('.', ',') + ' s.', en: 'T ≈ ' + T.toFixed(3) + ' s.' }; }
    }
  });
  function arrow(g, x0, y0, x1, y1, c, label) {
    var dx = x1 - x0, dy = y1 - y0, l = Math.hypot(dx, dy); if (l < 3) return; var ux = dx / l, uy = dy / l;
    g.strokeStyle = g.fillStyle = c; g.lineWidth = 2; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke();
    g.beginPath(); g.moveTo(x1, y1); g.lineTo(x1 - ux * 9 - uy * 5, y1 - uy * 9 + ux * 5); g.lineTo(x1 - ux * 9 + uy * 5, y1 - uy * 9 - ux * 5); g.fill(); g.lineWidth = 1;
    if (label) { g.font = 'italic 600 13px serif'; g.fillText(label, x1 + 4, y1 - 4); }
  }
})();
