/* Mole & Concentration Lab — n = m/M, C_M = n/V, pha loãng (Hóa 10 · tính theo mol) */
(function () {
  var SUB = {
    NaCl: { M: 58.5, color: [244, 234, 216, 0.05], name: { vi: 'Natri clorua NaCl', en: 'Sodium chloride NaCl' } },
    NaOH: { M: 40, color: [244, 234, 216, 0.05], name: { vi: 'Natri hiđroxit NaOH', en: 'Sodium hydroxide NaOH' } },
    C6H12O6: { M: 180, color: [244, 234, 216, 0.05], name: { vi: 'Glucozơ C₆H₁₂O₆', en: 'Glucose C₆H₁₂O₆' } },
    CuSO4: { M: 160, color: [56, 132, 255, 1], name: { vi: 'Đồng(II) sunfat CuSO₄', en: 'Copper(II) sulfate CuSO₄' } },
    KMnO4: { M: 158, color: [168, 46, 168, 1], name: { vi: 'Kali pemanganat KMnO₄', en: 'Potassium permanganate KMnO₄' } }
  };
  function calc(P) { var s = SUB[P.sub], n = P.m / s.M, V = P.V / 1000, V2 = (P.V + P.add) / 1000; return { M: s.M, n: n, C: n / V, C2: n / V2, V2: V2 * 1000 }; }
  SimKit.define({
    id: 'mole', aspect: 0.55,
    topic: { vi: 'Hóa học · Mol và nồng độ', en: 'Chemistry · Moles & concentration' },
    title: { vi: 'Phòng thí nghiệm Mol & Nồng độ', en: 'Mole & Concentration Lab' },
    desc: { vi: 'Hòa tan m gam chất tan thành V mL dung dịch rồi thêm nước. Số mol, nồng độ mol trước và sau pha loãng được tính từ khối lượng mol thật của chất.', en: 'Dissolve m grams of solute to make V mL of solution, then add water. Amount in moles and molar concentration before and after dilution are computed from the real molar mass.' },
    params: [
      { key: 'sub', type: 'select', label: { vi: 'Chất tan', en: 'Solute' }, value: 'CuSO4', options: Object.keys(SUB).map(function (k) { return { value: k, label: SUB[k].name }; }) },
      { key: 'm', label: { vi: 'Khối lượng chất tan m (g)', en: 'Solute mass m (g)' }, min: 0.5, max: 40, step: 0.5, value: 8 },
      { key: 'V', label: { vi: 'Thể tích dung dịch V (mL)', en: 'Solution volume V (mL)' }, min: 50, max: 1000, step: 50, value: 250 },
      { key: 'add', label: { vi: 'Thêm nước (mL)', en: 'Water added (mL)' }, min: 0, max: 1000, step: 25, value: 0 }
    ],
    objectives: [
      { vi: 'Tính n = m/M và C_M = n/V (V tính bằng lít).', en: 'Compute n = m/M and C = n/V (V in litres).' },
      { vi: 'Thấy pha loãng giữ nguyên số mol chất tan: C₁V₁ = C₂V₂.', en: 'See that dilution keeps the moles of solute constant: C₁V₁ = C₂V₂.' }
    ],
    init: function () { return {}; },
    draw: function (g, W, H, S, P) {
      var c = calc(P), s = SUB[P.sub], maxV = 2000, bw = Math.min(W * 0.32, 190), bh = H - 60, bx = W * 0.12, by = 26;
      var lvl = (P.V + P.add) / maxV * bh;
      g.strokeStyle = 'rgba(244,234,216,.6)'; g.lineWidth = 2; g.beginPath(); g.moveTo(bx, by); g.lineTo(bx, by + bh); g.lineTo(bx + bw, by + bh); g.lineTo(bx + bw, by); g.stroke();
      var a = Math.min(1, c.C2 / 0.5), col = s.color;
      g.fillStyle = col[3] === 1 ? 'rgba(' + col[0] + ',' + col[1] + ',' + col[2] + ',' + (0.08 + 0.7 * a) + ')' : 'rgba(120,180,255,.16)';
      g.fillRect(bx + 2, by + bh - lvl, bw - 4, lvl - 2);
      var dots = Math.round(c.n * 400), rng = 1;
      g.fillStyle = '#ff7a1a';
      for (var i = 0; i < Math.min(dots, 1500); i++) { rng = (rng * 16807) % 2147483647; var px = bx + 6 + (rng % 1000) / 1000 * (bw - 12); rng = (rng * 16807) % 2147483647; var py = by + bh - lvl + 4 + (rng % 1000) / 1000 * (lvl - 10); g.fillRect(px, py, 2, 2); }
      g.fillStyle = 'rgba(244,234,216,.6)'; g.font = '11px "JetBrains Mono", monospace';
      for (var v = 0; v <= maxV; v += 500) { var yy = by + bh - v / maxV * bh; g.fillRect(bx + bw, yy, 8, 1); g.fillText(v + ' mL', bx + bw + 12, yy + 4); }
      var tx = bx + bw + 90; g.fillStyle = '#f4ead8'; g.font = '14px "JetBrains Mono", monospace';
      g.fillText('n = ' + SimKit.fmt(c.n, 4) + ' mol', tx, 60); g.fillText('C_M = ' + SimKit.fmt(c.C2, 4) + ' M', tx, 86);
      g.fillStyle = 'rgba(244,234,216,.55)'; g.font = '11px "JetBrains Mono", monospace'; g.fillText(EduLang.L({ vi: '1 chấm ≈ 2,5 mmol (minh hoạ)', en: '1 dot ≈ 2.5 mmol (illustrative)' }), tx, 112);
    },
    measures: function (S, P) {
      var c = calc(P), f = SimKit.fmt;
      return [
        { label: { vi: 'Khối lượng mol M', en: 'Molar mass M' }, value: f(c.M, 1), unit: 'g/mol' },
        { label: { vi: 'Số mol n = m/M', en: 'Amount n = m/M' }, value: f(c.n, 4), unit: 'mol' },
        { label: { vi: 'C_M ban đầu = n/V', en: 'Initial C = n/V' }, value: f(c.C, 4), unit: 'mol/L' },
        { label: { vi: 'Thể tích sau pha loãng', en: 'Volume after dilution' }, value: f(c.V2, 0), unit: 'mL' },
        { label: { vi: 'C_M sau pha loãng', en: 'C after dilution' }, value: f(c.C2, 4), unit: 'mol/L' },
        { label: 'C₁V₁ · C₂V₂ (mmol)', value: f(c.C * P.V, 2) + ' · ' + f(c.C2 * c.V2, 2) }
      ];
    },
    formulas: [
      { tex: 'n=\\dfrac{m}{M}', note: { vi: 'Số mol từ khối lượng', en: 'Moles from mass' } },
      { tex: 'C_M=\\dfrac{n}{V}\\ (\\text{mol/L})', note: { vi: 'Nồng độ mol, V tính bằng lít', en: 'Molar concentration, V in litres' } },
      { tex: 'C_1V_1=C_2V_2', note: { vi: 'Pha loãng: số mol chất tan không đổi', en: 'Dilution: moles of solute stay the same' } }
    ],
    explain: { vi: 'Thêm nước không thêm chất tan, nên số mol n giữ nguyên còn thể tích tăng — nồng độ giảm theo tỉ lệ nghịch với thể tích. Màu của dung dịch CuSO₄ hay KMnO₄ nhạt dần đúng theo nồng độ: đó là cơ sở của phép đo quang trong phòng thí nghiệm.', en: 'Adding water adds no solute, so n stays the same while the volume grows — the concentration falls in inverse proportion to the volume. The colour of CuSO₄ or KMnO₄ solutions fades with concentration: this is the basis of colorimetry in the lab.' },
    assumptions: [{ vi: 'Thể tích dung dịch coi như cộng tính khi thêm nước; chất tan tan hoàn toàn.', en: 'Volumes are treated as additive when water is added; the solute dissolves completely.' }],
    guided: [
      { text: { vi: 'Hòa tan 5,85 g NaCl thành 500 mL dung dịch. Nồng độ mol là bao nhiêu?', en: 'Dissolve 5.85 g NaCl to make 500 mL. What is the molar concentration?' }, set: { sub: 'NaCl', m: 5.85, V: 500, add: 0 } },
      { text: { vi: 'CuSO₄: thêm dần nước và quan sát màu nhạt đi. C₁V₁ có đổi không?', en: 'CuSO₄: add water gradually and watch the colour fade. Does C₁V₁ change?' }, set: { sub: 'CuSO4', m: 8, V: 250, add: 250 } }
    ],
    challenge: {
      prompt: function () { return { vi: 'Hòa tan 4 g NaOH vào nước được 200 mL dung dịch. Tính nồng độ mol (M).', en: 'Dissolve 4 g NaOH in water to make 200 mL of solution. Find the molar concentration (M).' }; },
      check: function (S, P, raw) { return Math.abs(parseFloat(raw) - 0.5) < 1e-3; },
      hint: function () { return { vi: 'n = 4/40 = 0,1 mol; V = 0,2 L.', en: 'n = 4/40 = 0.1 mol; V = 0.2 L.' }; }
    }
  });
})();
