/* Enzyme Kinetics Lab — Michaelis–Menten, ảnh hưởng nhiệt độ & pH (Sinh 10 · enzyme) */
(function () {
  var ENZ = { amylase: { n: { vi: 'Amylase nước bọt (pH tối ưu ≈ 6,8)', en: 'Salivary amylase (optimum pH ≈ 6.8)' }, ph: 6.8 }, pepsin: { n: { vi: 'Pepsin dạ dày (pH tối ưu ≈ 2)', en: 'Stomach pepsin (optimum pH ≈ 2)' }, ph: 2 } };
  function fT(T) { var a = Math.exp(-Math.pow((T - 37) / 14, 2)); if (T > 45) a *= Math.exp(-(T - 45) / 4); return a; }
  function fPH(P) { return Math.exp(-Math.pow((P.pH - ENZ[P.enz].ph) / 1.6, 2)); }
  function v(P, s) { return P.vmax * fT(P.T) * fPH(P) * s / (P.km + s); }
  SimKit.define({
    id: 'enzyme', h: 1 / 60, aspect: 0.5,
    topic: { vi: 'Sinh 10 · Enzyme và chuyển hoá vật chất', en: 'Biology · Enzymes & metabolism' },
    title: { vi: 'Phòng thí nghiệm Động học Enzyme', en: 'Enzyme Kinetics Lab' },
    desc: { vi: 'Tăng dần nồng độ cơ chất [S] và đo tốc độ phản ứng v. Đường cong tiến tới Vmax khi enzyme bão hoà. Nhiệt độ và pH làm thay đổi hoạt tính enzyme.', en: 'Raise the substrate concentration [S] step by step and measure the reaction rate v. The curve levels off at Vmax when the enzyme is saturated. Temperature and pH change enzyme activity.' },
    params: [
      { key: 'enz', type: 'select', label: { vi: 'Enzyme', en: 'Enzyme' }, value: 'amylase', options: Object.keys(ENZ).map(function (k) { return { value: k, label: ENZ[k].n }; }) },
      { key: 'vmax', label: { vi: 'Vmax (lượng enzyme)', en: 'Vmax (amount of enzyme)' }, min: 2, max: 20, step: 1, value: 10 },
      { key: 'km', label: { vi: 'Km (mM)', en: 'Km (mM)' }, min: 0.5, max: 10, step: 0.5, value: 2 },
      { key: 'T', label: { vi: 'Nhiệt độ (°C)', en: 'Temperature (°C)' }, min: 0, max: 70, step: 1, value: 37 },
      { key: 'pH', label: 'pH', min: 1, max: 12, step: 0.5, value: 7 }
    ],
    objectives: [
      { vi: 'Mô tả ảnh hưởng của nồng độ cơ chất, nồng độ enzyme, nhiệt độ và pH đến hoạt tính enzyme.', en: 'Describe how substrate concentration, enzyme amount, temperature and pH affect enzyme activity.' },
      { vi: 'Hiểu ý nghĩa Km: tại [S] = Km, v = Vmax/2.', en: 'Understand Km: at [S] = Km, v = Vmax/2.' }
    ],
    init: function () { return { s: 0 }; },
    step: function (S, P, h) { S.s = Math.min(10 * P.km, S.s + P.km * 0.6 * h); if (S.s >= 10 * P.km) S.halt = true; },
    draw: function (g, W, H, S, P) {
      var pl = 48, pb = 24, cw = W - pl - 14, ch = H - pb - 14, smax = 10 * P.km, top = P.vmax * 1.1;
      var X = function (s) { return pl + s / smax * cw; }, Y = function (y) { return 10 + (1 - y / top) * ch; };
      g.strokeStyle = 'rgba(244,234,216,.3)'; g.strokeRect(pl, 10, cw, ch);
      g.setLineDash([4, 4]); g.strokeStyle = 'rgba(244,234,216,.5)'; g.beginPath(); g.moveTo(pl, Y(P.vmax)); g.lineTo(pl + cw, Y(P.vmax)); g.moveTo(X(P.km), Y(0)); g.lineTo(X(P.km), Y(P.vmax / 2)); g.stroke(); g.setLineDash([]);
      g.strokeStyle = 'rgba(34,211,238,.4)'; g.lineWidth = 1.5; g.beginPath(); for (var i = 0; i <= 120; i++) { var s = smax * i / 120; if (i) g.lineTo(X(s), Y(P.vmax * s / (P.km + s))); else g.moveTo(X(s), Y(0)); } g.stroke();
      g.strokeStyle = '#ff7a1a'; g.lineWidth = 2.5; g.beginPath(); for (var j = 0; j <= 120; j++) { var s2 = S.s * j / 120; if (j) g.lineTo(X(s2), Y(v(P, s2))); else g.moveTo(X(0), Y(0)); } g.stroke();
      g.fillStyle = '#ff7a1a'; g.beginPath(); g.arc(X(S.s), Y(v(P, S.s)), 4, 0, 7); g.fill();
      g.fillStyle = 'rgba(244,234,216,.7)'; g.font = '11px "JetBrains Mono", monospace';
      g.fillText('Vmax', pl + 4, Y(P.vmax) - 4); g.fillText('Km', X(P.km) - 8, H - 8); g.fillText('[S]', pl + cw - 22, H - 8); g.fillText('v', 30, 20);
      g.fillStyle = '#22d3ee'; g.fillText(EduLang.L({ vi: 'đường lí tưởng (37 °C, pH tối ưu)', en: 'ideal curve (37 °C, optimum pH)' }), pl + 8, 24);
    },
    measures: function (S, P) {
      var f = SimKit.fmt, act = fT(P.T) * fPH(P);
      return [
        { label: { vi: 'Nồng độ cơ chất [S]', en: 'Substrate [S]' }, value: f(S.s, 2), unit: 'mM' },
        { label: { vi: 'Tốc độ phản ứng v', en: 'Reaction rate v' }, value: f(v(P, S.s), 3) },
        { label: 'v / Vmax', value: f(v(P, S.s) / P.vmax, 3) },
        { label: { vi: 'Hoạt tính tương đối (T, pH)', en: 'Relative activity (T, pH)' }, value: f(act * 100, 1) + ' %' },
        { label: { vi: 'Trạng thái', en: 'State' }, value: EduLang.L(P.T > 50 ? { vi: 'enzyme bị biến tính (nhiệt)', en: 'enzyme denatured (heat)' } : fPH(P) < 0.2 ? { vi: 'pH xa tối ưu — hoạt tính rất thấp', en: 'pH far from optimum — very low activity' } : { vi: 'hoạt động', en: 'active' }) }
      ];
    },
    graph: { names: [{ vi: 'v', en: 'v' }], colors: ['#ff7a1a'], every: 1 / 15, x: function (S) { return S.s; }, xLabel: 'mM', y: function (S, P) { return [v(P, S.s)]; } },
    formulas: [
      { tex: 'v=\\dfrac{V_{max}[S]}{K_m+[S]}', note: { vi: 'Phương trình Michaelis – Menten', en: 'Michaelis–Menten equation' } },
      { tex: '[S]=K_m\\Rightarrow v=\\tfrac12V_{max}', note: { vi: 'Ý nghĩa của Km', en: 'Meaning of Km' } }
    ],
    explain: { vi: 'Khi [S] nhỏ, gần như mọi phân tử enzyme đều rảnh nên thêm cơ chất làm v tăng gần tuyến tính. Khi [S] lớn, các trung tâm hoạt động đã bận hết (bão hoà) nên v tiến tới Vmax — chỉ tăng lượng enzyme mới nâng được Vmax. Nhiệt độ quá cao phá vỡ cấu trúc không gian của enzyme (biến tính); pH lệch khỏi tối ưu làm thay đổi điện tích ở trung tâm hoạt động.', en: 'At low [S], almost every enzyme molecule is free, so more substrate raises v almost linearly. At high [S], all active sites are busy (saturated) and v approaches Vmax — only more enzyme raises Vmax. Too much heat destroys the enzyme’s 3D structure (denaturation); a pH away from the optimum changes charges at the active site.' },
    assumptions: [{ vi: 'Phương trình Michaelis–Menten là mô hình thật; đường ảnh hưởng của nhiệt độ và pH là dạng minh hoạ định tính.', en: 'The Michaelis–Menten equation is the real model; the temperature and pH curves are qualitative illustrations.' }],
    guided: [
      { text: { vi: 'Chạy ở 37 °C, pH 7. Tại [S] = Km, v bằng bao nhiêu phần Vmax?', en: 'Run at 37 °C, pH 7. At [S] = Km, what fraction of Vmax is v?' }, set: { enz: 'amylase', T: 37, pH: 7 } },
      { text: { vi: 'Đặt 60 °C: chuyện gì xảy ra với đường cong?', en: 'Set 60 °C: what happens to the curve?' }, set: { T: 60 } },
      { text: { vi: 'Chọn pepsin ở pH 7 rồi ở pH 2.', en: 'Choose pepsin at pH 7, then at pH 2.' }, set: { enz: 'pepsin', T: 37, pH: 2 } }
    ],
    challenge: {
      prompt: function () { return { vi: 'Một enzyme có Vmax = 12 và Km = 3 mM. Tính v khi [S] = 6 mM.', en: 'An enzyme has Vmax = 12 and Km = 3 mM. Find v when [S] = 6 mM.' }; },
      check: function (S, P, raw) { return Math.abs(parseFloat(raw) - 8) < 1e-6; },
      hint: function () { return { vi: 'v = 12 · 6 / (3 + 6).', en: 'v = 12 · 6 / (3 + 6).' }; }
    }
  });
})();
