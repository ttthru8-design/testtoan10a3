/* Trigonometry Explorer — nửa đường tròn đơn vị, giá trị lượng giác của góc 0°–180° (Toán 10) */
(function () {
  var R = Math.PI / 180;
  function geo(W, H) { var r = Math.min(W * 0.36, H * 0.78); return { ox: W / 2, oy: H * 0.88, r: r }; }
  SimKit.define({
    id: 'trig-circle', h: 1 / 60, aspect: 0.55, liveParams: true,
    topic: { vi: 'Toán 10 · Giá trị lượng giác của góc từ 0° đến 180°', en: 'Math · Trig values for angles 0°–180°' },
    title: { vi: 'Khám phá Lượng giác trên nửa đường tròn đơn vị', en: 'Unit Semicircle Trig Explorer' },
    desc: { vi: 'Điểm M chạy trên nửa đường tròn đơn vị. Hoành độ của M là cos α, tung độ là sin α. Kéo M hoặc dùng thanh trượt.', en: 'Point M moves on the unit semicircle. Its x-coordinate is cos α and its y-coordinate is sin α. Drag M or use the slider.' },
    params: [
      { key: 'deg', label: { vi: 'Góc α', en: 'Angle α' }, min: 0, max: 180, step: 1, value: 30, unit: '°', resets: false },
      { key: 'spin', type: 'toggle', label: { vi: 'Tự quay', en: 'Auto-rotate' }, value: true, resets: false }
    ],
    objectives: [
      { vi: 'Đọc sin α, cos α từ toạ độ điểm M trên nửa đường tròn đơn vị.', en: 'Read sin α and cos α from the coordinates of M on the unit semicircle.' },
      { vi: 'Thấy dấu của cos α đổi khi α vượt 90°, còn sin α luôn ≥ 0.', en: 'See that cos α changes sign past 90° while sin α stays ≥ 0.' },
      { vi: 'Kiểm chứng sin²α + cos²α = 1 và sin(180° − α) = sin α.', en: 'Verify sin²α + cos²α = 1 and sin(180° − α) = sin α.' }
    ],
    init: function (P) { return { a: P.deg }; },
    onParam: function (S, P, k) { if (k === 'deg') S.a = P.deg; },
    step: function (S, P, h) { if (!P.spin || S.drag) return; S.a += 24 * h; if (S.a > 180) S.a = 0; },
    pointer: {
      down: function (S, P, x, y, W, H) { var G = geo(W, H), a = S.a * R, mx = G.ox + G.r * Math.cos(a), my = G.oy - G.r * Math.sin(a); if (Math.hypot(x - mx, y - my) > 22) return false; S.drag = true; return true; },
      move: function (S, P, x, y, W, H) { var G = geo(W, H), d = Math.atan2(G.oy - y, x - G.ox) / R; S.a = Math.max(0, Math.min(180, Math.round(d))); }, up: function (S) { S.drag = false; }
    },
    draw: function (g, W, H, S) {
      var G = geo(W, H), a = S.a * R, c = Math.cos(a), s = Math.sin(a), mx = G.ox + G.r * c, my = G.oy - G.r * s;
      g.strokeStyle = 'rgba(244,234,216,.3)'; g.lineWidth = 1;
      g.beginPath(); g.moveTo(G.ox - G.r - 20, G.oy); g.lineTo(G.ox + G.r + 20, G.oy); g.moveTo(G.ox, G.oy + 10); g.lineTo(G.ox, G.oy - G.r - 20); g.stroke();
      g.strokeStyle = 'rgba(244,234,216,.6)'; g.beginPath(); g.arc(G.ox, G.oy, G.r, Math.PI, 2 * Math.PI); g.stroke();
      g.strokeStyle = '#ff7a1a'; g.lineWidth = 2; g.beginPath(); g.arc(G.ox, G.oy, 26, -a, 0); g.stroke();
      g.setLineDash([4, 3]); g.strokeStyle = 'rgba(244,234,216,.6)'; g.lineWidth = 1;
      g.beginPath(); g.moveTo(mx, my); g.lineTo(mx, G.oy); g.moveTo(mx, my); g.lineTo(G.ox, my); g.stroke(); g.setLineDash([]);
      g.strokeStyle = '#22d3ee'; g.lineWidth = 3; g.beginPath(); g.moveTo(G.ox, G.oy); g.lineTo(mx, G.oy); g.stroke();
      g.strokeStyle = '#ff7a1a'; g.beginPath(); g.moveTo(mx, G.oy); g.lineTo(mx, my); g.stroke();
      g.strokeStyle = '#f4ead8'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(G.ox, G.oy); g.lineTo(mx, my); g.stroke();
      g.fillStyle = '#ff7a1a'; g.beginPath(); g.arc(mx, my, 7, 0, 7); g.fill();
      g.fillStyle = '#f4ead8'; g.font = '13px "JetBrains Mono", monospace';
      g.fillText('M(' + SimKit.fmt(c, 3) + '; ' + SimKit.fmt(s, 3) + ')', Math.min(mx + 10, W - 150), my - 10);
      g.fillText('α = ' + Math.round(S.a) + '°', G.ox + 30, G.oy - 8);
      g.fillStyle = '#22d3ee'; g.fillText('cos α', G.ox + G.r * c / 2 - 18, G.oy + 18);
      g.fillStyle = '#ff7a1a'; g.fillText('sin α', mx + 6, G.oy - G.r * s / 2);
      g.fillStyle = 'rgba(244,234,216,.5)'; g.fillText('1', G.ox + G.r - 4, G.oy + 18); g.fillText('−1', G.ox - G.r - 8, G.oy + 18);
    },
    measures: function (S) {
      var a = S.a * R, c = Math.cos(a), s = Math.sin(a), f = SimKit.fmt, near90 = Math.abs(S.a - 90) < 1e-9, z = Math.abs(S.a) < 1e-9 || Math.abs(S.a - 180) < 1e-9;
      return [
        { label: { vi: 'Góc α', en: 'Angle α' }, value: f(S.a, 0) + '°' },
        { label: 'sin α', value: f(s, 4) }, { label: 'cos α', value: f(Math.abs(c) < 1e-12 ? 0 : c, 4) },
        { label: 'tan α = sin α / cos α', value: near90 ? EduLang.L({ vi: 'không xác định', en: 'undefined' }) : f(s / c, 4) },
        { label: 'cot α = cos α / sin α', value: z ? EduLang.L({ vi: 'không xác định', en: 'undefined' }) : f(c / s, 4) },
        { label: 'sin²α + cos²α', value: f(s * s + c * c, 6) },
        { label: 'sin(180° − α)', value: f(Math.sin((180 - S.a) * R), 4) }
      ];
    },
    graph: { names: [{ vi: 'sin α', en: 'sin α' }, { vi: 'cos α', en: 'cos α' }], colors: ['#ff7a1a', '#22d3ee'], every: 1 / 15, y: function (S) { return [Math.sin(S.a * R), Math.cos(S.a * R)]; } },
    formulas: [
      { tex: 'M(\\cos\\alpha;\\ \\sin\\alpha),\\ 0^\\circ\\le\\alpha\\le180^\\circ', note: { vi: 'Định nghĩa trên nửa đường tròn đơn vị', en: 'Definition on the unit semicircle' } },
      { tex: '\\tan\\alpha=\\dfrac{\\sin\\alpha}{\\cos\\alpha}\\ (\\alpha\\ne90^\\circ)', note: { vi: 'Điều kiện xác định của tan', en: 'Where tan is defined' } },
      { tex: '\\sin(180^\\circ-\\alpha)=\\sin\\alpha,\\ \\cos(180^\\circ-\\alpha)=-\\cos\\alpha', note: { vi: 'Hai góc bù nhau', en: 'Supplementary angles' } }
    ],
    explain: { vi: 'Vì M nằm trên đường tròn bán kính 1 nên x² + y² = 1, tức sin²α + cos²α = 1. Với 0° ≤ α ≤ 180°, M ở phía trên trục hoành nên sin α ≥ 0. cos α dương khi α nhọn, bằng 0 tại 90° và âm khi α tù — vì vậy tan α không xác định tại 90°, cot α không xác định tại 0° và 180°.', en: 'M lies on a circle of radius 1, so x² + y² = 1, i.e. sin²α + cos²α = 1. For 0° ≤ α ≤ 180°, M is above the x-axis, so sin α ≥ 0. cos α is positive for acute angles, zero at 90° and negative for obtuse angles — that is why tan α is undefined at 90° and cot α is undefined at 0° and 180°.' },
    assumptions: [{ vi: 'Chương trình Toán 10 chỉ xét góc từ 0° đến 180°.', en: 'Grade 10 math only covers angles from 0° to 180°.' }],
    guided: [
      { text: { vi: 'Đặt α = 30°. Đọc sin α và cos α; so với 1/2 và √3/2.', en: 'Set α = 30°. Read sin α and cos α; compare with 1/2 and √3/2.' }, set: { deg: 30, spin: false } },
      { text: { vi: 'Đặt α = 150°. sin có đổi không? cos đổi thế nào?', en: 'Set α = 150°. Does sin change? How does cos change?' }, set: { deg: 150, spin: false } },
      { text: { vi: 'Đặt α = 90°: tại sao tan α không xác định?', en: 'Set α = 90°: why is tan α undefined?' }, set: { deg: 90, spin: false } }
    ],
    challenge: {
      make: function () { var opts = [30, 45, 60, 120, 135, 150]; return { a: opts[Math.floor(Math.random() * opts.length)] }; },
      prompt: function (P, q) { return { vi: 'Tính cos ' + q.a + '° (làm tròn 3 chữ số thập phân).', en: 'Find cos ' + q.a + '° (round to 3 decimal places).' }; },
      check: function (S, P, raw, q) { var v = parseFloat(raw); return isFinite(v) && Math.abs(v - Math.cos(q.a * R)) < 0.0015; },
      hint: function (P, q) { return { vi: q.a > 90 ? 'Dùng cos(180° − α) = −cos α.' : 'Nhớ bảng giá trị góc đặc biệt.', en: q.a > 90 ? 'Use cos(180° − α) = −cos α.' : 'Recall the special-angle table.' }; }
    }
  });
})();
