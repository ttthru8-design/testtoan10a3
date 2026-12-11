/* Photosynthesis Explorer — các nhân tố giới hạn: ánh sáng, CO₂, nhiệt độ (Sinh 10 · quang hợp) */
(function () {
  function fL(P) { return P.light / (P.light + 30); }
  function fC(P) { return P.co2 / (P.co2 + 0.06); }
  function fT(P) { return Math.max(0, Math.exp(-Math.pow((P.temp - 30) / 11, 2)) * (P.temp > 40 ? Math.exp(-(P.temp - 40) / 4) : 1)); }
  function rate(P) { return 10 * Math.min(fL(P), fC(P)) * fT(P); }
  function limit(P) { var a = fL(P), b = fC(P); if (fT(P) < 0.5) return { vi: 'nhiệt độ', en: 'temperature' }; return a < b ? { vi: 'ánh sáng', en: 'light' } : { vi: 'nồng độ CO₂', en: 'CO₂ concentration' }; }
  SimKit.define({
    id: 'photosynthesis', h: 1 / 60, aspect: 0.5, illustrative: true,
    topic: { vi: 'Sinh 10 · Quang hợp', en: 'Biology · Photosynthesis' },
    title: { vi: 'Khám phá Quang hợp', en: 'Photosynthesis Explorer' },
    desc: { vi: 'Cành rong đuôi chó trong nước giải phóng bọt khí O₂. Đổi cường độ ánh sáng, nồng độ CO₂ và nhiệt độ; tốc độ quang hợp bị giới hạn bởi nhân tố "thiếu" nhất.', en: 'A pondweed sprig in water releases O₂ bubbles. Change light intensity, CO₂ concentration and temperature; the photosynthesis rate is set by the scarcest factor.' },
    params: [
      { key: 'light', label: { vi: 'Cường độ ánh sáng (tương đối)', en: 'Light intensity (relative)' }, min: 0, max: 200, step: 5, value: 60, resets: false },
      { key: 'co2', label: { vi: 'Nồng độ CO₂ (%)', en: 'CO₂ concentration (%)' }, min: 0, max: 0.3, step: 0.01, value: 0.04, resets: false },
      { key: 'temp', label: { vi: 'Nhiệt độ (°C)', en: 'Temperature (°C)' }, min: 0, max: 50, step: 1, value: 25, resets: false }
    ],
    liveParams: true,
    objectives: [
      { vi: 'Mô tả ảnh hưởng của ánh sáng, CO₂ và nhiệt độ đến cường độ quang hợp.', en: 'Describe how light, CO₂ and temperature affect the rate of photosynthesis.' },
      { vi: 'Nhận ra nhân tố giới hạn: tăng nhân tố khác không làm tăng tốc độ.', en: 'Recognise the limiting factor: raising another factor does not raise the rate.' }
    ],
    init: function () { return { seed: 3, b: [], o2: 0, acc: 0 }; },
    step: function (S, P, h) {
      var r = rate(P); S.o2 += r * h; S.acc += r * h * 1.5;
      while (S.acc >= 1) { S.acc -= 1; S.seed = (S.seed * 16807) % 2147483647; S.b.push({ x: 0.45 + (S.seed % 100) / 1000, y: 0.55, v: 0.25 + (S.seed % 37) / 200 }); }
      S.b.forEach(function (q) { q.y -= q.v * h; }); S.b = S.b.filter(function (q) { return q.y > 0.08; });
    },
    draw: function (g, W, H, S, P) {
      var tx = W * 0.25, tw = W * 0.28;
      g.fillStyle = 'rgba(255,214,102,' + Math.min(0.5, P.light / 400) + ')'; g.beginPath(); g.moveTo(10, 10); g.lineTo(tx, H * 0.2); g.lineTo(tx, H * 0.8); g.closePath(); g.fill();
      g.strokeStyle = 'rgba(244,234,216,.5)'; g.lineWidth = 2; g.strokeRect(tx, H * 0.08, tw, H * 0.86);
      g.fillStyle = 'rgba(56,189,248,.12)'; g.fillRect(tx + 2, H * 0.12, tw - 4, H * 0.8);
      g.strokeStyle = '#22c55e'; g.lineWidth = 3; g.beginPath(); g.moveTo(tx + tw / 2, H * 0.9); g.lineTo(tx + tw / 2, H * 0.55); g.stroke();
      for (var i = 0; i < 8; i++) { var y = H * (0.88 - i * 0.04); g.beginPath(); g.moveTo(tx + tw / 2, y); g.lineTo(tx + tw / 2 + (i % 2 ? 16 : -16), y - 8); g.stroke(); }
      g.fillStyle = 'rgba(244,234,216,.85)'; S.b.forEach(function (q) { g.beginPath(); g.arc(tx + q.x * tw, q.y * H, 3, 0, 7); g.fill(); });
      var bx = W * 0.62, bw = W * 0.34, bars = [[{ vi: 'Ánh sáng', en: 'Light' }, fL(P)], [{ vi: 'CO₂', en: 'CO₂' }, fC(P)], [{ vi: 'Nhiệt độ', en: 'Temperature' }, fT(P)]];
      g.font = '12px "JetBrains Mono", monospace';
      bars.forEach(function (b, i) { var y = H * 0.2 + i * 40; g.fillStyle = 'rgba(244,234,216,.75)'; g.fillText(EduLang.L(b[0]), bx, y - 4); g.fillStyle = 'rgba(244,234,216,.1)'; g.fillRect(bx, y, bw, 12); g.fillStyle = '#22c55e'; g.fillRect(bx, y, bw * b[1], 12); });
      g.fillStyle = '#ff7a1a'; g.font = 'bold 14px "Space Grotesk", sans-serif'; g.fillText(EduLang.L({ vi: 'Nhân tố giới hạn: ', en: 'Limiting factor: ' }) + EduLang.L(limit(P)), bx, H * 0.82);
    },
    measures: function (S, P) {
      var f = SimKit.fmt;
      return [
        { label: { vi: 'Tốc độ quang hợp (tương đối)', en: 'Photosynthesis rate (relative)' }, value: f(rate(P), 2) },
        { label: { vi: 'O₂ tích luỹ (tương đối)', en: 'O₂ collected (relative)' }, value: f(S.o2, 1) },
        { label: { vi: 'Nhân tố giới hạn', en: 'Limiting factor' }, value: EduLang.L(limit(P)) },
        { label: { vi: 'Hệ số ánh sáng · CO₂ · nhiệt độ', en: 'Light · CO₂ · temperature factors' }, value: f(fL(P), 2) + ' · ' + f(fC(P), 2) + ' · ' + f(fT(P), 2) }
      ];
    },
    graph: { names: [{ vi: 'tốc độ quang hợp', en: 'rate' }], colors: ['#22c55e'], every: 1 / 10, y: function (S, P) { return [rate(P)]; } },
    formulas: [
      { tex: '6\\mathrm{CO_2}+6\\mathrm{H_2O}\\xrightarrow[\\text{diệp lục}]{\\text{ánh sáng}}\\mathrm{C_6H_{12}O_6}+6\\mathrm{O_2}', note: { vi: 'Phương trình tổng quát của quang hợp', en: 'Overall equation of photosynthesis' } },
      { tex: 'v=k\\cdot\\min\\big(f(I),\\,f(\\mathrm{CO_2})\\big)\\cdot f(T)', note: { vi: 'Nguyên tắc nhân tố giới hạn (Blackman)', en: 'Limiting-factor principle (Blackman)' } }
    ],
    explain: { vi: 'Khi ánh sáng yếu, pha sáng không cung cấp đủ ATP và NADPH — tăng CO₂ không giúp gì. Khi ánh sáng đủ mạnh, CO₂ trở thành nhân tố giới hạn của pha tối (chu trình Calvin). Nhiệt độ ảnh hưởng tới enzyme: quá cao làm enzyme biến tính và tốc độ giảm mạnh. Đây là lí do nhà kính thường bổ sung CO₂ và chiếu sáng.', en: 'In dim light the light reactions cannot supply enough ATP and NADPH — extra CO₂ does not help. In strong light, CO₂ becomes the limiting factor for the Calvin cycle. Temperature acts through enzymes: too much heat denatures them and the rate drops sharply. This is why greenhouses add CO₂ and lighting.' },
    assumptions: [{ vi: 'Các hàm phụ thuộc là dạng minh hoạ định tính (đơn vị tương đối), tuân theo nguyên tắc nhân tố giới hạn.', en: 'The response curves are qualitative illustrations (relative units) that follow the limiting-factor principle.' }],
    guided: [
      { text: { vi: 'Ánh sáng 20, CO₂ 0,04%: tăng CO₂ lên 0,3% có làm tăng tốc độ không?', en: 'Light 20, CO₂ 0.04%: does raising CO₂ to 0.3% raise the rate?' }, set: { light: 20, co2: 0.04, temp: 25 } },
      { text: { vi: 'Ánh sáng 200: bây giờ nhân tố nào giới hạn?', en: 'Light 200: which factor limits now?' }, set: { light: 200, co2: 0.04 } },
      { text: { vi: 'Đặt 45 °C: vì sao tốc độ giảm dù ánh sáng và CO₂ đều cao?', en: 'Set 45 °C: why does the rate drop although light and CO₂ are high?' }, set: { light: 200, co2: 0.3, temp: 45 } }
    ],
    challenge: {
      prompt: function () { return { vi: 'Theo phương trình quang hợp, để tạo 1 phân tử glucozơ cần bao nhiêu phân tử CO₂?', en: 'According to the photosynthesis equation, how many CO₂ molecules are needed to make 1 glucose molecule?' }; },
      check: function (S, P, raw) { return parseInt(raw, 10) === 6; },
      hint: function () { return { vi: 'Glucozơ C₆H₁₂O₆ có 6 nguyên tử C.', en: 'Glucose C₆H₁₂O₆ has 6 carbon atoms.' }; }
    }
  });
})();
