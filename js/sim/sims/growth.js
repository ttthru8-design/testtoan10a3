/* Microbial Growth Lab — sinh trưởng quần thể vi khuẩn trong nuôi cấy không liên tục (Sinh 10) */
(function () {
  SimKit.define({
    id: 'growth', h: 1 / 60, aspect: 0.5,
    topic: { vi: 'Sinh 10 · Sinh trưởng của vi sinh vật', en: 'Biology · Microbial growth' },
    title: { vi: 'Sinh trưởng quần thể vi khuẩn', en: 'Bacterial Population Growth' },
    desc: { vi: 'Nuôi cấy không liên tục: không bổ sung dinh dưỡng, không lấy bớt chất thải. Quần thể đi qua pha tiềm phát, luỹ thừa, cân bằng và suy vong. Mỗi giây mô phỏng là 60 phút.', en: 'Batch culture: no fresh nutrients added, no waste removed. The population goes through the lag, exponential (log), stationary and death phases. Each simulated second is 60 minutes.' },
    params: [
      { key: 'N0', label: { vi: 'Số tế bào ban đầu N₀', en: 'Initial cells N₀' }, min: 10, max: 1000, step: 10, value: 100 },
      { key: 'g', label: { vi: 'Thời gian thế hệ g (phút)', en: 'Generation time g (min)' }, min: 15, max: 120, step: 5, value: 20 },
      { key: 'lag', label: { vi: 'Pha tiềm phát (phút)', en: 'Lag phase (min)' }, min: 0, max: 180, step: 10, value: 60 },
      { key: 'Kexp', label: { vi: 'Sức chứa môi trường (10^x tế bào)', en: 'Carrying capacity (10^x cells)' }, min: 5, max: 9, step: 0.5, value: 8 }
    ],
    objectives: [
      { vi: 'Áp dụng N = N₀·2ⁿ trong pha luỹ thừa với n = t/g.', en: 'Apply N = N₀·2ⁿ in the log phase with n = t/g.' },
      { vi: 'Giải thích vì sao quần thể ngừng tăng và suy vong trong nuôi cấy không liên tục.', en: 'Explain why growth stops and the population declines in batch culture.' }
    ],
    init: function (P) { return { t: 0, N: P.N0, food: 1, phase: 'lag', statT: 0 }; },
    step: function (S, P, h) {
      var dt = h * 60, K = Math.pow(10, P.Kexp), r = Math.LN2 / P.g;
      S.t += dt;
      if (S.t < P.lag) { S.phase = 'lag'; }
      else if (S.phase !== 'death') {
        var dN = r * S.N * (1 - S.N / K) * dt; S.N += dN;
        if (S.N > 0.98 * K) { S.statT += dt; S.phase = S.statT > 240 ? 'death' : 'stat'; } else S.phase = 'log';
      } else { S.N *= Math.exp(-dt / 180); }
      if (S.t > 24 * 60 || S.N < 1) S.halt = true;
    },
    draw: function (g, W, H, S, P) {
      var col = { lag: '#a78bfa', log: '#ff7a1a', stat: '#22d3ee', death: '#f43f5e' }[S.phase];
      var n = Math.min(400, Math.round(Math.log10(Math.max(1, S.N)) * 40)), seed = 9;
      g.fillStyle = 'rgba(244,234,216,.06)'; g.beginPath(); g.arc(W * 0.22, H / 2, Math.min(W * 0.2, H * 0.42), 0, 7); g.fill();
      g.strokeStyle = 'rgba(244,234,216,.4)'; g.stroke();
      for (var i = 0; i < n; i++) { seed = (seed * 16807) % 2147483647; var a = seed / 2147483647 * 6.283; seed = (seed * 16807) % 2147483647; var rr = Math.sqrt(seed / 2147483647) * Math.min(W * 0.19, H * 0.4); g.fillStyle = col; g.fillRect(W * 0.22 + Math.cos(a) * rr, H / 2 + Math.sin(a) * rr, 3, 1.5); }
      var names = { lag: { vi: 'Pha tiềm phát', en: 'Lag phase' }, log: { vi: 'Pha luỹ thừa', en: 'Log phase' }, stat: { vi: 'Pha cân bằng', en: 'Stationary phase' }, death: { vi: 'Pha suy vong', en: 'Death phase' } };
      g.fillStyle = col; g.font = 'bold 18px "Space Grotesk", sans-serif'; g.fillText(EduLang.L(names[S.phase]), W * 0.48, H * 0.35);
      g.fillStyle = '#f4ead8'; g.font = '14px "JetBrains Mono", monospace';
      g.fillText('t = ' + Math.floor(S.t / 60) + ' h ' + Math.floor(S.t % 60) + ' min', W * 0.48, H * 0.5);
      g.fillText('N ≈ ' + SimKit.fmt(S.N, 0), W * 0.48, H * 0.62);
      g.fillStyle = 'rgba(244,234,216,.55)'; g.font = '11px "JetBrains Mono", monospace'; g.fillText(EduLang.L({ vi: 'số chấm tỉ lệ với lg N (minh hoạ)', en: 'dot count ∝ log N (illustrative)' }), W * 0.48, H * 0.74);
    },
    measures: function (S, P) {
      var f = SimKit.fmt, gens = Math.log2(Math.max(1, S.N) / P.N0);
      return [
        { label: { vi: 'Thời gian', en: 'Time' }, value: f(S.t, 0), unit: EduLang.L({ vi: 'phút', en: 'min' }) },
        { label: { vi: 'Số tế bào N', en: 'Cells N' }, value: f(S.N, 0) },
        { label: 'lg N', value: f(Math.log10(Math.max(1, S.N)), 3) },
        { label: { vi: 'Số thế hệ đã qua n = log₂(N/N₀)', en: 'Generations n = log₂(N/N₀)' }, value: f(gens, 2) },
        { label: { vi: 'Tốc độ sinh trưởng riêng μ = 1/g', en: 'Specific growth rate μ = 1/g' }, value: f(60 / P.g, 2), unit: EduLang.L({ vi: 'thế hệ/giờ', en: 'gen/h' }) }
      ];
    },
    graph: { names: [{ vi: 'lg N', en: 'log N' }], colors: ['#ff7a1a'], every: 1 / 10, x: function (S) { return S.t / 60; }, xLabel: 'h', y: function (S) { return [Math.log10(Math.max(1, S.N))]; } },
    formulas: [
      { tex: 'N=N_0\\cdot2^{n},\\quad n=\\dfrac{t}{g}', note: { vi: 'Pha luỹ thừa', en: 'Exponential (log) phase' } },
      { tex: '\\dfrac{dN}{dt}=rN\\left(1-\\dfrac{N}{K}\\right),\\ r=\\dfrac{\\ln2}{g}', note: { vi: 'Mô hình logistic dùng trong mô phỏng', en: 'Logistic model used in the simulation' } }
    ],
    explain: { vi: 'Pha tiềm phát: vi khuẩn thích nghi, tổng hợp enzyme, số lượng gần như chưa tăng. Pha luỹ thừa: chia đôi đều đặn sau mỗi thời gian thế hệ — đồ thị lg N là đường thẳng. Pha cân bằng: dinh dưỡng cạn, chất thải tích luỹ, số sinh ra bằng số chết đi. Pha suy vong: số tế bào chết vượt số sinh ra. Muốn giữ pha luỹ thừa lâu, người ta dùng nuôi cấy liên tục.', en: 'Lag phase: bacteria adapt and make enzymes; numbers barely rise. Log phase: cells divide regularly every generation time — the log N graph is a straight line. Stationary phase: nutrients run out and waste builds up; births equal deaths. Death phase: deaths exceed births. To keep the log phase going, continuous culture is used.' },
    assumptions: [{ vi: 'Mô hình logistic sau pha tiềm phát; pha cân bằng kéo dài 4 giờ rồi suy vong theo hàm mũ — các thông số minh hoạ.', en: 'Logistic model after the lag phase; the stationary phase lasts 4 hours, then exponential decline — parameters are illustrative.' }],
    guided: [
      { text: { vi: 'E. coli: g = 20 phút, không có pha tiềm phát. Sau 2 giờ có bao nhiêu thế hệ?', en: 'E. coli: g = 20 min, no lag phase. How many generations after 2 hours?' }, set: { N0: 100, g: 20, lag: 0 } },
      { text: { vi: 'Thêm pha tiềm phát 120 phút: đồ thị dịch thế nào?', en: 'Add a 120-minute lag phase: how does the graph shift?' }, set: { lag: 120 } }
    ],
    challenge: {
      prompt: function () { return { vi: 'Nuôi 100 tế bào E. coli (g = 20 phút) trong pha luỹ thừa suốt 2 giờ. Số tế bào thu được là bao nhiêu?', en: 'Grow 100 E. coli cells (g = 20 min) in the log phase for 2 hours. How many cells are there?' }; },
      check: function (S, P, raw) { return parseInt(raw, 10) === 6400; },
      hint: function () { return { vi: 'n = 120/20 = 6; N = 100 · 2⁶.', en: 'n = 120/20 = 6; N = 100 · 2⁶.' }; }
    }
  });
})();
