/* pH Explorer — chuẩn độ axit mạnh HCl bằng bazơ mạnh NaOH, pH tính chính xác (kể cả sự phân li của nước) */
(function () {
  var KW = 1e-14;
  function pH(P, Vb) {
    var Vt = (P.Va + Vb) / 1000, d = (P.Ca * P.Va - P.Cb * Vb) / 1000 / Vt; // nồng độ axit dư (âm nếu bazơ dư)
    var h = (d + Math.sqrt(d * d + 4 * KW)) / 2; // [H+] thoả [H+] − Kw/[H+] = d
    return -Math.log10(h);
  }
  function veq(P) { return P.Ca * P.Va / P.Cb; }
  function color(p) { return p < 8.2 ? 'rgba(160,200,255,.18)' : p < 10 ? 'rgba(236,72,153,' + (0.18 + (p - 8.2) / 1.8 * 0.5) + ')' : 'rgba(236,72,153,.7)'; }
  SimKit.define({
    id: 'ph', h: 1 / 60, aspect: 0.5,
    topic: { vi: 'Hóa học · pH và chuẩn độ axit – bazơ', en: 'Chemistry · pH & acid–base titration' },
    title: { vi: 'Khám phá pH: chuẩn độ HCl bằng NaOH', en: 'pH Explorer: titrating HCl with NaOH' },
    desc: { vi: 'Nhỏ dần dung dịch NaOH vào V_a mL HCl có chỉ thị phenolphtalein. pH tính từ lượng H⁺ và OH⁻ còn dư; đồ thị là đường chuẩn độ.', en: 'Add NaOH drop by drop to V_a mL of HCl with phenolphthalein indicator. pH is computed from the excess H⁺ or OH⁻; the graph is the titration curve.' },
    params: [
      { key: 'Ca', label: { vi: 'Nồng độ HCl (M)', en: 'HCl concentration (M)' }, min: 0.01, max: 1, step: 0.01, value: 0.1 },
      { key: 'Va', label: { vi: 'Thể tích HCl (mL)', en: 'HCl volume (mL)' }, min: 10, max: 50, step: 1, value: 20 },
      { key: 'Cb', label: { vi: 'Nồng độ NaOH (M)', en: 'NaOH concentration (M)' }, min: 0.01, max: 1, step: 0.01, value: 0.1 },
      { key: 'rate', label: { vi: 'Tốc độ nhỏ (mL/s)', en: 'Drip rate (mL/s)' }, min: 0.5, max: 10, step: 0.5, value: 4, resets: false }
    ],
    objectives: [
      { vi: 'Tính pH = −lg[H⁺] của dung dịch axit mạnh, bazơ mạnh.', en: 'Compute pH = −log[H⁺] for strong acids and bases.' },
      { vi: 'Nhận ra bước nhảy pH quanh điểm tương đương và vai trò chất chỉ thị.', en: 'Recognise the pH jump around the equivalence point and the role of the indicator.' }
    ],
    init: function () { return { Vb: 0 }; },
    step: function (S, P, h) { var lim = Math.min(100, 2 * veq(P)); var slow = Math.abs(S.Vb - veq(P)) < 0.04 * veq(P) ? 0.2 : 1; S.Vb = Math.min(lim, S.Vb + P.rate * h * slow); if (S.Vb >= lim) S.halt = true; },
    draw: function (g, W, H, S, P) {
      var p = pH(P, S.Vb), bx = 40, bw = Math.min(150, W * 0.28), bh = H * 0.5, by = H - bh - 20, lvl = Math.min(bh - 6, (P.Va + S.Vb) / 150 * bh);
      g.fillStyle = 'rgba(244,234,216,.35)'; g.fillRect(bx + bw / 2 - 5, 8, 10, by - 30);
      g.fillStyle = 'rgba(244,234,216,.6)'; g.fillRect(bx + bw / 2 - 2, by - 22, 4, 10);
      g.strokeStyle = 'rgba(244,234,216,.6)'; g.lineWidth = 2; g.beginPath(); g.moveTo(bx, by); g.lineTo(bx, by + bh); g.lineTo(bx + bw, by + bh); g.lineTo(bx + bw, by); g.stroke();
      g.fillStyle = color(p); g.fillRect(bx + 2, by + bh - lvl, bw - 4, lvl - 2);
      g.fillStyle = '#f4ead8'; g.font = 'bold 26px "JetBrains Mono", monospace'; g.fillText('pH ' + SimKit.fmt(p, 2), bx + bw + 30, by + 20);
      var sx = bx + bw + 30, sw = W - sx - 20, sy = by + 50;
      for (var i = 0; i < 14; i++) { g.fillStyle = 'hsl(' + (i < 7 ? i * 15 : 120 + (i - 7) * 25) + ',70%,50%)'; g.fillRect(sx + i * sw / 14, sy, sw / 14, 14); }
      g.fillStyle = '#f4ead8'; g.beginPath(); var mx = sx + Math.max(0, Math.min(14, p)) / 14 * sw; g.moveTo(mx, sy - 2); g.lineTo(mx - 6, sy - 12); g.lineTo(mx + 6, sy - 12); g.fill();
      g.font = '11px "JetBrains Mono", monospace'; g.fillStyle = 'rgba(244,234,216,.6)'; g.fillText('0', sx, sy + 28); g.fillText('7', sx + sw / 2 - 3, sy + 28); g.fillText('14', sx + sw - 14, sy + 28);
    },
    measures: function (S, P) {
      var p = pH(P, S.Vb), f = SimKit.fmt, ve = veq(P), nA = P.Ca * P.Va, nB = P.Cb * S.Vb;
      return [
        { label: { vi: 'Thể tích NaOH đã thêm', en: 'NaOH added' }, value: f(S.Vb, 2), unit: 'mL' },
        { label: { vi: 'n(H⁺) ban đầu · n(OH⁻) đã thêm', en: 'Initial n(H⁺) · n(OH⁻) added' }, value: f(nA, 3) + ' · ' + f(nB, 3), unit: 'mmol' },
        { label: 'pH', value: f(p, 3) },
        { label: '[H⁺]', value: f(Math.pow(10, -p), 3), unit: 'M' },
        { label: { vi: 'Điểm tương đương V_NaOH', en: 'Equivalence V_NaOH' }, value: f(ve, 2), unit: 'mL' },
        { label: { vi: 'Môi trường', en: 'Medium' }, value: EduLang.L(p < 6.99 ? { vi: 'axit', en: 'acidic' } : p > 7.01 ? { vi: 'bazơ', en: 'basic' } : { vi: 'trung tính', en: 'neutral' }) },
        { label: { vi: 'Phenolphtalein', en: 'Phenolphthalein' }, value: EduLang.L(p < 8.2 ? { vi: 'không màu', en: 'colourless' } : { vi: 'hồng', en: 'pink' }) }
      ];
    },
    graph: { names: [{ vi: 'pH', en: 'pH' }], colors: ['#ff7a1a'], every: 1 / 20, x: function (S) { return S.Vb; }, xLabel: 'mL', y: function (S, P) { return [pH(P, S.Vb)]; } },
    formulas: [
      { tex: '\\mathrm{pH}=-\\lg[\\mathrm{H^+}]', note: { vi: 'Định nghĩa pH', en: 'Definition of pH' } },
      { tex: '\\mathrm{H^+ + OH^- \\rightarrow H_2O}', note: { vi: 'Phản ứng trung hoà', en: 'Neutralisation' } },
      { tex: '[\\mathrm{H^+}][\\mathrm{OH^-}]=10^{-14}\\ (25^\\circ\\mathrm{C})', note: { vi: 'Tích số ion của nước', en: 'Ionic product of water' } }
    ],
    explain: { vi: 'Trước điểm tương đương, pH do H⁺ dư quyết định nên tăng chậm. Gần điểm tương đương chỉ một giọt NaOH cũng làm [H⁺] giảm hàng trăm lần — pH nhảy vọt từ khoảng 4 lên 10. Tại điểm tương đương của axit mạnh – bazơ mạnh, pH = 7. Phenolphtalein chuyển hồng ở pH ≈ 8,2–10, nằm trong bước nhảy nên sai số rất nhỏ.', en: 'Before equivalence, the excess H⁺ controls pH, so it rises slowly. Near equivalence a single drop of NaOH cuts [H⁺] a hundredfold — pH jumps from about 4 to 10. At the equivalence point of a strong acid – strong base titration, pH = 7. Phenolphthalein turns pink at pH ≈ 8.2–10, inside the jump, so the error is tiny.' },
    assumptions: [{ vi: '25 °C; HCl và NaOH phân li hoàn toàn; thể tích cộng tính; tính cả sự phân li của nước.', en: '25 °C; HCl and NaOH fully dissociate; additive volumes; water autoionisation is included.' }],
    guided: [
      { text: { vi: 'Chạy với 20 mL HCl 0,1 M và NaOH 0,1 M. Điểm tương đương ở bao nhiêu mL?', en: 'Run with 20 mL of 0.1 M HCl and 0.1 M NaOH. At how many mL is equivalence?' }, set: { Ca: 0.1, Va: 20, Cb: 0.1 } },
      { text: { vi: 'Giảm cả hai nồng độ còn 0,01 M: bước nhảy pH ngắn lại thế nào?', en: 'Lower both concentrations to 0.01 M: how does the pH jump shrink?' }, set: { Ca: 0.01, Cb: 0.01 } }
    ],
    challenge: {
      prompt: function () { return { vi: 'Trộn 10 mL HCl 0,1 M với 5 mL NaOH 0,1 M. Tính pH của dung dịch (2 chữ số thập phân).', en: 'Mix 10 mL of 0.1 M HCl with 5 mL of 0.1 M NaOH. Find the pH (2 decimal places).' }; },
      check: function (S, P, raw) { return Math.abs(parseFloat(raw) - (-Math.log10(0.5 / 15))) < 0.006; },
      hint: function () { return { vi: 'H⁺ dư = 1 − 0,5 = 0,5 mmol trong 15 mL.', en: 'Excess H⁺ = 1 − 0.5 = 0.5 mmol in 15 mL.' }; }
    }
  });
})();
