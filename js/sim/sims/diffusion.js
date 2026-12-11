/* Membrane Transport — khuếch tán qua màng bán thấm theo bước ngẫu nhiên (Sinh 10 · vận chuyển thụ động) */
(function () {
  function rnd(S) { S.seed = (S.seed * 16807) % 2147483647; return S.seed / 2147483647; }
  SimKit.define({
    id: 'diffusion', h: 1 / 60, aspect: 0.5,
    topic: { vi: 'Sinh 10 · Vận chuyển các chất qua màng', en: 'Biology · Transport across membranes' },
    title: { vi: 'Khuếch tán qua màng', en: 'Membrane Diffusion' },
    desc: { vi: 'Phân tử chất tan chuyển động ngẫu nhiên. Màng ở giữa có kênh; xác suất đi qua phụ thuộc độ thấm. Không có lực nào "đẩy" phân tử — dòng thuần từ nơi đặc sang nơi loãng chỉ là hệ quả thống kê.', en: 'Solute molecules move randomly. The membrane in the middle has channels; the chance of crossing depends on permeability. Nothing "pushes" the molecules — the net flow from high to low concentration is purely statistical.' },
    params: [
      { key: 'nL', label: { vi: 'Số phân tử bên trái', en: 'Molecules on the left' }, min: 0, max: 300, step: 10, value: 240 },
      { key: 'nR', label: { vi: 'Số phân tử bên phải', en: 'Molecules on the right' }, min: 0, max: 300, step: 10, value: 30 },
      { key: 'perm', label: { vi: 'Độ thấm của màng', en: 'Membrane permeability' }, min: 0, max: 1, step: 0.05, value: 0.4 },
      { key: 'T', label: { vi: 'Nhiệt độ (tương đối)', en: 'Temperature (relative)' }, min: 0.5, max: 3, step: 0.25, value: 1.5 }
    ],
    objectives: [
      { vi: 'Giải thích khuếch tán là vận chuyển thụ động theo chiều gradient nồng độ, không tiêu tốn ATP.', en: 'Explain diffusion as passive transport down a concentration gradient, using no ATP.' },
      { vi: 'Thấy trạng thái cân bằng động: phân tử vẫn qua lại nhưng dòng thuần bằng 0.', en: 'See dynamic equilibrium: molecules still cross, but the net flow is zero.' }
    ],
    init: function (P) {
      var S = { seed: 777, p: [], lr: 0, rl: 0, flux: [] };
      for (var i = 0; i < P.nL; i++) S.p.push([rnd(S) * 48, rnd(S) * 100]);
      for (var j = 0; j < P.nR; j++) S.p.push([52 + rnd(S) * 48, rnd(S) * 100]);
      return S;
    },
    step: function (S, P, h, t) {
      var sd = 2.2 * Math.sqrt(P.T);
      S.p.forEach(function (q) {
        var nx = q[0] + (rnd(S) - 0.5) * sd, ny = q[1] + (rnd(S) - 0.5) * sd;
        ny = Math.max(0, Math.min(100, ny));
        if (nx < 0) nx = -nx; if (nx > 100) nx = 200 - nx;
        var was = q[0] < 50, now = nx < 50;
        if (was !== now) { if (rnd(S) < P.perm && (Math.floor(ny / 10) % 2 === 0)) { if (was) S.lr++; else S.rl++; } else nx = q[0]; }
        q[0] = nx; q[1] = ny;
      });
    },
    draw: function (g, W, H, S, P) {
      var sx = W / 100, sy = H / 100, mx = W / 2;
      g.fillStyle = 'rgba(244,234,216,.25)';
      for (var k = 0; k < 10; k++) if (k % 2 === 1) g.fillRect(mx - 3, k * 10 * sy, 6, 10 * sy);
      g.strokeStyle = 'rgba(34,211,238,.55)'; g.setLineDash([2, 3]); for (var c = 0; c < 10; c += 2) { g.beginPath(); g.moveTo(mx, c * 10 * sy); g.lineTo(mx, (c + 1) * 10 * sy); g.stroke(); } g.setLineDash([]);
      g.fillStyle = '#ff7a1a'; S.p.forEach(function (q) { g.fillRect(q[0] * sx - 1.5, q[1] * sy - 1.5, 3, 3); });
      var L = S.p.filter(function (q) { return q[0] < 50; }).length;
      g.fillStyle = '#f4ead8'; g.font = '13px "JetBrains Mono", monospace'; g.fillText(EduLang.L({ vi: 'trái', en: 'left' }) + ': ' + L, 10, 18); g.fillText(EduLang.L({ vi: 'phải', en: 'right' }) + ': ' + (S.p.length - L), W - 90, 18);
    },
    measures: function (S, P) {
      var L = S.p.filter(function (q) { return q[0] < 50; }).length, R = S.p.length - L;
      return [
        { label: { vi: 'Nồng độ trái · phải (phân tử)', en: 'Left · right (molecules)' }, value: L + ' · ' + R },
        { label: { vi: 'Đã đi trái → phải', en: 'Crossed left → right' }, value: String(S.lr) },
        { label: { vi: 'Đã đi phải → trái', en: 'Crossed right → left' }, value: String(S.rl) },
        { label: { vi: 'Dòng thuần (trái → phải)', en: 'Net flow (left → right)' }, value: String(S.lr - S.rl) },
        { label: { vi: 'Chênh lệch nồng độ', en: 'Concentration difference' }, value: String(L - R) }
      ];
    },
    graph: { names: [{ vi: 'bên trái', en: 'left' }, { vi: 'bên phải', en: 'right' }], colors: ['#ff7a1a', '#22d3ee'], every: 1 / 5, y: function (S) { var L = S.p.filter(function (q) { return q[0] < 50; }).length; return [L, S.p.length - L]; } },
    formulas: [{ tex: '\\text{dòng thuần}\\ \\propto\\ (C_{\\text{trái}}-C_{\\text{phải}})', note: { vi: 'Định luật Fick (dạng định tính)', en: 'Fick’s law (qualitative form)' } }],
    explain: { vi: 'Mỗi phân tử có cùng xác suất đi sang trái hay phải. Nhưng bên trái có nhiều phân tử hơn nên số phân tử đi từ trái sang luôn lớn hơn — tạo dòng thuần theo gradient nồng độ. Khi hai bên bằng nhau, hai dòng cân bằng: cân bằng động. Độ thấm thấp (màng ít kênh) làm quá trình chậm lại nhưng không đổi trạng thái cuối.', en: 'Each molecule is equally likely to step left or right. But the left side has more molecules, so more cross left → right — a net flow down the gradient. When both sides are equal, the two flows balance: dynamic equilibrium. Low permeability (few channels) slows the process but does not change the final state.' },
    assumptions: [{ vi: 'Phân tử chuyển động theo bước ngẫu nhiên 2D; chỉ đi qua màng tại các kênh (đoạn sáng).', en: 'Molecules perform a 2D random walk and cross only at the channels (light segments).' }],
    guided: [
      { text: { vi: 'Chạy với 240 trái / 30 phải. Ghi dòng thuần sau 10 giây.', en: 'Run with 240 left / 30 right. Note the net flow after 10 s.' }, set: { nL: 240, nR: 30, perm: 0.4 } },
      { text: { vi: 'Hạ độ thấm còn 0,05: cân bằng đến chậm hơn bao nhiêu?', en: 'Drop permeability to 0.05: how much slower is equilibrium?' }, set: { perm: 0.05 } },
      { text: { vi: 'Đặt hai bên bằng nhau (150/150): phân tử vẫn qua lại không?', en: 'Set both sides equal (150/150): do molecules still cross?' }, set: { nL: 150, nR: 150, perm: 0.4 } }
    ],
    challenge: {
      prompt: function () { return { vi: 'Ở cân bằng với tổng 270 phân tử, mỗi bên có khoảng bao nhiêu phân tử?', en: 'At equilibrium with 270 molecules in total, about how many are on each side?' }; },
      check: function (S, P, raw) { return Math.abs(parseFloat(raw) - 135) <= 2; },
      hint: function () { return { vi: 'Hai ngăn có cùng thể tích.', en: 'The two compartments have the same volume.' }; }
    }
  });
})();
