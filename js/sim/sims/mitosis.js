/* Mitosis Simulator — các kì của nguyên phân, số NST / crômatit / tâm động / DNA trong một tế bào (Sinh 10) */
(function () {
  var PH = [
    { k: 'G1', d: 2, n: { vi: 'Kì trung gian (G1)', en: 'Interphase (G1)' } },
    { k: 'S', d: 2, n: { vi: 'Kì trung gian (S) — nhân đôi DNA', en: 'Interphase (S) — DNA replication' } },
    { k: 'G2', d: 1.5, n: { vi: 'Kì trung gian (G2)', en: 'Interphase (G2)' } },
    { k: 'pro', d: 2, n: { vi: 'Kì đầu', en: 'Prophase' } },
    { k: 'meta', d: 1.5, n: { vi: 'Kì giữa', en: 'Metaphase' } },
    { k: 'ana', d: 1.5, n: { vi: 'Kì sau', en: 'Anaphase' } },
    { k: 'telo', d: 1.5, n: { vi: 'Kì cuối', en: 'Telophase' } },
    { k: 'cyto', d: 1.5, n: { vi: 'Phân chia tế bào chất → 2 tế bào con', en: 'Cytokinesis → 2 daughter cells' } }
  ];
  var TOTAL = PH.reduce(function (s, p) { return s + p.d; }, 0);
  function phase(t) { var x = t % TOTAL; for (var i = 0; i < PH.length; i++) { if (x < PH[i].d) return { i: i, f: x / PH[i].d }; x -= PH[i].d; } return { i: PH.length - 1, f: 1 }; }
  function counts(k, n2) { // trong MỘT tế bào
    if (k === 'G1') return { nst: n2, kep: false, cro: 0, tam: n2, dna: 2 };
    if (k === 'S') return { nst: n2, kep: true, cro: 2 * n2, tam: n2, dna: 4, rep: true };
    if (k === 'G2' || k === 'pro' || k === 'meta') return { nst: n2, kep: true, cro: 2 * n2, tam: n2, dna: 4 };
    if (k === 'ana' || k === 'telo') return { nst: 2 * n2, kep: false, cro: 0, tam: 2 * n2, dna: 4 };
    return { nst: n2, kep: false, cro: 0, tam: n2, dna: 2 };
  }
  var COL = ['#ff7a1a', '#22d3ee', '#a78bfa', '#facc15'];
  SimKit.define({
    id: 'mitosis', h: 1 / 60, aspect: 0.55, illustrative: true,
    topic: { vi: 'Sinh 10 · Chu kì tế bào & nguyên phân', en: 'Biology · Cell cycle & mitosis' },
    title: { vi: 'Mô phỏng Nguyên phân', en: 'Mitosis Simulator' },
    desc: { vi: 'Theo dõi một tế bào 2n qua kì trung gian và 4 kì của nguyên phân. Bảng số đo cho biết số NST, trạng thái đơn/kép, số crômatit, tâm động và lượng DNA trong một tế bào ở từng kì.', en: 'Follow a 2n cell through interphase and the four stages of mitosis. The readouts give the number of chromosomes, single/duplicated state, chromatids, centromeres and DNA content per cell at each stage.' },
    params: [
      { key: 'n2', label: { vi: 'Bộ NST lưỡng bội 2n', en: 'Diploid number 2n' }, min: 2, max: 8, step: 2, value: 4 },
      { key: 'spd', label: { vi: 'Tốc độ', en: 'Speed' }, min: 0.25, max: 2, step: 0.25, value: 1, resets: false }
    ],
    liveParams: false,
    objectives: [
      { vi: 'Nêu diễn biến chính của từng kì nguyên phân.', en: 'Describe the key events of each mitotic stage.' },
      { vi: 'Xác định số NST, crômatit, tâm động trong một tế bào ở mỗi kì.', en: 'State the numbers of chromosomes, chromatids and centromeres per cell at each stage.' }
    ],
    init: function () { return { t: 0 }; },
    step: function (S, P, h) { S.t += h * P.spd; if (S.t >= TOTAL) { S.t = TOTAL - 1e-6; S.halt = true; } },
    draw: function (g, W, H, S, P) {
      var ph = phase(S.t), k = PH[ph.i].k, f = ph.f, cy = H / 2, n2 = P.n2, pairs = n2 / 2;
      var split = k === 'cyto' ? f : 0, cxL = W / 2 - split * W * 0.2, cxR = W / 2 + split * W * 0.2;
      function cellOutline(cx, rx) { g.strokeStyle = 'rgba(244,234,216,.6)'; g.lineWidth = 2; g.beginPath(); g.ellipse(cx, cy, rx, H * 0.4, 0, 0, 7); g.stroke(); }
      if (k === 'cyto') { cellOutline(cxL - W * 0.08, W * 0.16 + (1 - f) * W * 0.06); cellOutline(cxR + W * 0.08, W * 0.16 + (1 - f) * W * 0.06); }
      else if (k === 'telo') { g.strokeStyle = 'rgba(244,234,216,.6)'; g.lineWidth = 2; g.beginPath(); g.ellipse(W / 2, cy, W * 0.36, H * 0.4 * (1 - 0.25 * f), 0, 0, 7); g.stroke(); }
      else cellOutline(W / 2, W * 0.3);
      var nucleus = k === 'G1' || k === 'S' || k === 'G2' || (k === 'pro' && f < 0.6) || k === 'telo' || k === 'cyto';
      function chrom(x, y, col, dbl, ang, len) {
        g.save(); g.translate(x, y); g.rotate(ang || 0); g.strokeStyle = col; g.lineWidth = 5; g.lineCap = 'round';
        if (dbl) { g.beginPath(); g.moveTo(-4, -len); g.lineTo(-2, 0); g.lineTo(-4, len); g.moveTo(4, -len); g.lineTo(2, 0); g.lineTo(4, len); g.stroke(); }
        else { g.beginPath(); g.moveTo(0, -len); g.lineTo(0, len); g.stroke(); }
        g.fillStyle = '#f4ead8'; g.beginPath(); g.arc(0, 0, 2.5, 0, 7); g.fill(); g.restore();
      }
      var condensed = !(k === 'G1' || k === 'S' || k === 'G2'), len = condensed ? 14 : 18;
      if (nucleus && !(k === 'telo' || k === 'cyto')) { g.strokeStyle = 'rgba(167,139,250,.6)'; g.setLineDash(k === 'pro' ? [4, 4] : []); g.beginPath(); g.arc(W / 2, cy, H * 0.25, 0, 7); g.stroke(); g.setLineDash([]); }
      if (k === 'meta' || k === 'ana') { g.strokeStyle = 'rgba(244,234,216,.15)'; g.lineWidth = 1; for (var s = -3; s <= 3; s++) { g.beginPath(); g.moveTo(W / 2 - W * 0.27, cy); g.quadraticCurveTo(W / 2, cy + s * 18, W / 2 + W * 0.27, cy); g.stroke(); } }
      for (var i = 0; i < n2; i++) {
        var col = COL[Math.floor(i / 2) % 4], light = i % 2 ? 0.55 : 1; g.globalAlpha = light;
        var gap = H * 0.6 / n2, yy = cy - H * 0.3 + gap * (i + 0.5);
        if (k === 'G1') chrom(W / 2 + Math.cos(i * 2.1) * H * 0.12, cy + Math.sin(i * 2.1) * H * 0.12, col, false, i, len);
        else if (k === 'S') chrom(W / 2 + Math.cos(i * 2.1) * H * 0.12, cy + Math.sin(i * 2.1) * H * 0.12, col, f > 0.5, i, len);
        else if (k === 'G2' || k === 'pro') chrom(W / 2 + Math.cos(i * 2.1) * H * 0.12 * (1 - (k === 'pro' ? f * 0.3 : 0)), cy + Math.sin(i * 2.1) * H * 0.12, col, true, i * (k === 'pro' ? 1 - f : 1), len);
        else if (k === 'meta') chrom(W / 2, yy, col, true, Math.PI / 2, len);
        else if (k === 'ana') { var dx = f * W * 0.22; chrom(W / 2 - dx, yy, col, false, Math.PI / 2, len); chrom(W / 2 + dx, yy, col, false, Math.PI / 2, len); }
        else { var off = k === 'telo' ? W * 0.22 : W * 0.24 + split * W * 0.2; chrom(W / 2 - off + Math.cos(i * 2.1) * 12, yy * 0.6 + cy * 0.4, col, false, i, len * 0.9); chrom(W / 2 + off + Math.cos(i * 2.1) * 12, yy * 0.6 + cy * 0.4, col, false, i, len * 0.9); }
        g.globalAlpha = 1;
      }
      g.fillStyle = '#ff7a1a'; g.font = 'bold 14px "Space Grotesk", sans-serif'; g.fillText(EduLang.L(PH[ph.i].n), 12, 20);
    },
    measures: function (S, P) {
      var k = PH[phase(S.t).i].k, c = counts(k, P.n2);
      return [
        { label: { vi: 'Kì', en: 'Stage' }, value: EduLang.L(PH[phase(S.t).i].n) },
        { label: { vi: 'Số NST trong 1 tế bào', en: 'Chromosomes per cell' }, value: c.nst + ' ' + EduLang.L(c.kep ? { vi: '(kép)', en: '(duplicated)' } : { vi: '(đơn)', en: '(single)' }) },
        { label: { vi: 'Số crômatit', en: 'Chromatids' }, value: String(c.cro) },
        { label: { vi: 'Số tâm động', en: 'Centromeres' }, value: String(c.tam) },
        { label: { vi: 'Hàm lượng DNA (so với 1c)', en: 'DNA content (relative to 1c)' }, value: c.rep ? '2c → 4c' : c.dna + 'c' }
      ];
    },
    formulas: [
      { tex: '2n\\xrightarrow{\\text{nguyên phân}}2\\times2n', note: { vi: '1 tế bào mẹ → 2 tế bào con giống hệt', en: '1 parent cell → 2 identical daughter cells' } },
      { tex: 'N_{\\text{tế bào}}=2^k', note: { vi: 'Sau k lần nguyên phân liên tiếp', en: 'After k successive divisions' } }
    ],
    explain: { vi: 'Ở pha S, mỗi NST nhân đôi thành NST kép gồm 2 crômatit dính nhau ở tâm động. Kì giữa: các NST kép xếp thành 1 hàng trên mặt phẳng xích đạo. Kì sau: tâm động tách, mỗi crômatit thành NST đơn đi về một cực — lúc này tế bào tạm có 4n NST đơn. Kết quả: hai tế bào con có bộ NST 2n giống hệt tế bào mẹ.', en: 'In S phase each chromosome replicates into a duplicated chromosome of 2 chromatids joined at the centromere. Metaphase: duplicated chromosomes line up in one row at the equator. Anaphase: centromeres split and each chromatid becomes a single chromosome moving to a pole — the cell briefly holds 4n single chromosomes. Result: two daughter cells with the same 2n set as the parent.' },
    assumptions: [{ vi: 'Hình vẽ sơ đồ; thời lượng các kì không đúng tỉ lệ thật (kì trung gian thực tế chiếm phần lớn chu kì).', en: 'Schematic drawing; stage durations are not to scale (interphase actually takes most of the cycle).' }],
    guided: [
      { text: { vi: 'Đặt 2n = 4 và chạy. Dừng ở kì giữa: có bao nhiêu crômatit?', en: 'Set 2n = 4 and run. Pause at metaphase: how many chromatids?' }, set: { n2: 4 } },
      { text: { vi: 'Ruồi giấm 2n = 8. Ở kì sau, một tế bào có bao nhiêu NST đơn?', en: 'Fruit fly 2n = 8. At anaphase, how many single chromosomes does one cell hold?' }, set: { n2: 8 } }
    ],
    challenge: {
      prompt: function () { return { vi: 'Một tế bào ruồi giấm (2n = 8) nguyên phân liên tiếp 3 lần. Tổng số tế bào con tạo ra là bao nhiêu?', en: 'A fruit-fly cell (2n = 8) divides by mitosis 3 times in a row. How many daughter cells are produced?' }; },
      check: function (S, P, raw) { return parseInt(raw, 10) === 8; },
      hint: function () { return { vi: 'Mỗi lần số tế bào gấp đôi: 2³.', en: 'The number of cells doubles each time: 2³.' }; }
    }
  });
})();
