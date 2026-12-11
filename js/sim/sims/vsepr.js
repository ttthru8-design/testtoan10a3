/* Molecular Geometry Studio — hình học phân tử và lai hoá (Hóa 10), xoay 3D trên canvas */
(function () {
  var D = Math.PI / 180;
  function cone(n, theta) { // n liên kết đối xứng quanh trục −z với góc liên kết theta
    var s2 = (1 - Math.cos(theta * D)) / 1.5, sa = Math.sqrt(s2), ca = Math.sqrt(1 - s2), out = [];
    for (var i = 0; i < n; i++) { var p = i * 2 * Math.PI / n; out.push([sa * Math.cos(p), sa * Math.sin(p), -ca]); }
    return out;
  }
  var TET = [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]].map(function (v) { var l = Math.sqrt(3); return [v[0] / l, v[1] / l, v[2] / l]; });
  var MOL = {
    BeCl2: { c: 'Be', o: 'Cl', b: [[1, 0, 0], [-1, 0, 0]], lp: [], shape: { vi: 'Đường thẳng', en: 'Linear' }, hyb: 'sp', ang: 180 },
    CO2: { c: 'C', o: 'O', b: [[1, 0, 0], [-1, 0, 0]], lp: [], shape: { vi: 'Đường thẳng', en: 'Linear' }, hyb: 'sp', ang: 180, dbl: true },
    BF3: { c: 'B', o: 'F', b: [0, 120, 240].map(function (a) { return [Math.cos(a * D), Math.sin(a * D), 0]; }), lp: [], shape: { vi: 'Tam giác phẳng', en: 'Trigonal planar' }, hyb: 'sp²', ang: 120 },
    CH4: { c: 'C', o: 'H', b: TET, lp: [], shape: { vi: 'Tứ diện', en: 'Tetrahedral' }, hyb: 'sp³', ang: 109.5 },
    NH3: { c: 'N', o: 'H', b: cone(3, 107), lp: [[0, 0, 1]], shape: { vi: 'Chóp tam giác', en: 'Trigonal pyramidal' }, hyb: 'sp³', ang: 107 },
    H2O: { c: 'O', o: 'H', b: [[Math.sin(52.25 * D), 0, -Math.cos(52.25 * D)], [-Math.sin(52.25 * D), 0, -Math.cos(52.25 * D)]], lp: [[0, 0.8, 0.6], [0, -0.8, 0.6]], shape: { vi: 'Gấp khúc (chữ V)', en: 'Bent' }, hyb: 'sp³', ang: 104.5 }
  };
  function rot(v, a, b) { var x = v[0] * Math.cos(a) + v[2] * Math.sin(a), z = -v[0] * Math.sin(a) + v[2] * Math.cos(a), y = v[1] * Math.cos(b) - z * Math.sin(b); z = v[1] * Math.sin(b) + z * Math.cos(b); return [x, y, z]; }
  function angle(u, v) { return Math.acos(Math.max(-1, Math.min(1, u[0] * v[0] + u[1] * v[1] + u[2] * v[2]))) / D; }
  SimKit.define({
    id: 'vsepr', h: 1 / 60, aspect: 0.6, liveParams: true,
    topic: { vi: 'Hóa 10 · Hình học phân tử & lai hoá', en: 'Chemistry · Molecular geometry & hybridisation' },
    title: { vi: 'Xưởng Hình học phân tử', en: 'Molecular Geometry Studio' },
    desc: { vi: 'Chọn phân tử để xem cách sắp xếp các liên kết và cặp electron không liên kết quanh nguyên tử trung tâm. Kéo để xoay; góc liên kết được đo trực tiếp từ toạ độ 3D.', en: 'Pick a molecule to see how bonds and lone pairs arrange around the central atom. Drag to rotate; the bond angle is measured directly from the 3D coordinates.' },
    params: [{ key: 'mol', type: 'select', label: { vi: 'Phân tử', en: 'Molecule' }, value: 'NH3', options: Object.keys(MOL).map(function (k) { return { value: k, label: k.replace(/(\d)/g, function (d) { return '₀₁₂₃₄₅₆₇₈₉'[+d]; }) }; }) }],
    objectives: [
      { vi: 'Liên hệ số vùng electron quanh nguyên tử trung tâm với kiểu lai hoá sp, sp², sp³.', en: 'Link the number of electron domains around the central atom to sp, sp², sp³ hybridisation.' },
      { vi: 'Giải thích vì sao góc liên kết trong NH₃ và H₂O nhỏ hơn 109,5°.', en: 'Explain why the bond angles in NH₃ and H₂O are smaller than 109.5°.' }
    ],
    init: function () { return { a: 0.6, b: 0.35, drag: false, lx: 0, ly: 0 }; },
    step: function (S, P, h) { if (!S.drag) S.a += 0.5 * h; },
    pointer: {
      down: function (S, P, x, y) { S.drag = true; S.lx = x; S.ly = y; return true; },
      move: function (S, P, x, y) { S.a += (x - S.lx) * 0.01; S.b += (y - S.ly) * 0.01; S.lx = x; S.ly = y; },
      up: function (S) { S.drag = false; }
    },
    draw: function (g, W, H, S, P) {
      var m = MOL[P.mol], cx = W / 2, cy = H / 2, sc = Math.min(W, H) * 0.3, items = [];
      m.b.forEach(function (v) { items.push({ t: 'b', v: rot(v, S.a, S.b) }); });
      m.lp.forEach(function (v) { var l = Math.hypot(v[0], v[1], v[2]); items.push({ t: 'l', v: rot([v[0] / l, v[1] / l, v[2] / l], S.a, S.b) }); });
      items.push({ t: 'c', v: [0, 0, 0] });
      items.sort(function (p, q) { return p.v[2] - q.v[2]; });
      items.forEach(function (it) {
        var x = cx + it.v[0] * sc, y = cy - it.v[1] * sc, f = 1 + it.v[2] * 0.25;
        if (it.t === 'b') {
          g.strokeStyle = 'rgba(244,234,216,.7)'; g.lineWidth = 5 * f; g.beginPath(); g.moveTo(cx, cy); g.lineTo(x, y); g.stroke();
          if (m.dbl) { g.lineWidth = 2; g.strokeStyle = '#22d3ee'; g.beginPath(); g.moveTo(cx, cy + 7); g.lineTo(x, y + 7); g.stroke(); }
          g.fillStyle = 'rgba(244,234,216,.92)'; g.beginPath(); g.arc(x, y, 16 * f, 0, 7); g.fill();
          g.fillStyle = '#0b1020'; g.font = 'bold 13px "Space Grotesk", sans-serif'; g.fillText(m.o, x - 5 * m.o.length, y + 5);
        } else if (it.t === 'l') {
          var x2 = cx + it.v[0] * sc * 0.6, y2 = cy - it.v[1] * sc * 0.6; g.fillStyle = 'rgba(34,211,238,.3)'; g.beginPath(); g.ellipse(x2, y2, 22 * f, 13 * f, Math.atan2(y2 - cy, x2 - cx), 0, 7); g.fill();
          g.fillStyle = '#22d3ee'; g.beginPath(); g.arc(x2 - 4, y2, 3, 0, 7); g.arc(x2 + 4, y2, 3, 0, 7); g.fill();
        } else { g.fillStyle = '#ff7a1a'; g.beginPath(); g.arc(cx, cy, 22, 0, 7); g.fill(); g.fillStyle = '#1a0d02'; g.font = 'bold 15px "Space Grotesk", sans-serif'; g.fillText(m.c, cx - 5 * m.c.length, cy + 5); }
      });
    },
    measures: function (S, P) {
      var m = MOL[P.mol];
      return [
        { label: { vi: 'Nguyên tử trung tâm', en: 'Central atom' }, value: m.c },
        { label: { vi: 'Số liên kết σ · cặp e không liên kết', en: 'σ bonds · lone pairs' }, value: m.b.length + ' · ' + m.lp.length },
        { label: { vi: 'Số vùng electron', en: 'Electron domains' }, value: String(m.b.length + m.lp.length) },
        { label: { vi: 'Lai hoá', en: 'Hybridisation' }, value: m.hyb },
        { label: { vi: 'Hình dạng', en: 'Shape' }, value: EduLang.L(m.shape) },
        { label: { vi: 'Góc liên kết đo được', en: 'Measured bond angle' }, value: SimKit.fmt(angle(m.b[0], m.b[1]), 1) + '°' }
      ];
    },
    formulas: [
      { tex: '2\\to sp\\ (180^\\circ),\\ 3\\to sp^2\\ (120^\\circ),\\ 4\\to sp^3\\ (109{,}5^\\circ)', note: { vi: 'Số vùng electron → lai hoá → góc lí tưởng', en: 'Electron domains → hybridisation → ideal angle' } }
    ],
    explain: { vi: 'Các vùng electron (liên kết và cặp không liên kết) đẩy nhau ra xa nhất có thể. CH₄, NH₃ và H₂O đều có 4 vùng electron (lai hoá sp³) nhưng cặp electron không liên kết chiếm chỗ nhiều hơn cặp liên kết, ép các liên kết lại: 109,5° → 107° → 104,5°. Hình dạng phân tử chỉ mô tả vị trí các nguyên tử, nên NH₃ là chóp tam giác và H₂O gấp khúc.', en: 'Electron domains (bonds and lone pairs) push as far apart as possible. CH₄, NH₃ and H₂O all have 4 domains (sp³) but lone pairs take more room than bonding pairs and squeeze the bonds: 109.5° → 107° → 104.5°. Molecular shape describes only atom positions, so NH₃ is trigonal pyramidal and H₂O is bent.' },
    assumptions: [{ vi: 'Góc thực nghiệm của NH₃ (107°) và H₂O (104,5°) được dùng làm dữ liệu; vị trí cặp không liên kết vẽ minh hoạ.', en: 'Experimental angles for NH₃ (107°) and H₂O (104.5°) are used as data; lone-pair positions are illustrative.' }],
    guided: [
      { text: { vi: 'CH₄: 4 liên kết, không có cặp không liên kết — góc 109,5°.', en: 'CH₄: 4 bonds, no lone pairs — 109.5°.' }, set: { mol: 'CH4' } },
      { text: { vi: 'NH₃: thêm 1 cặp không liên kết. Góc đo được là bao nhiêu?', en: 'NH₃: one lone pair added. What angle is measured?' }, set: { mol: 'NH3' } },
      { text: { vi: 'BF₃: chỉ 3 vùng electron — phân tử phẳng.', en: 'BF₃: only 3 domains — the molecule is flat.' }, set: { mol: 'BF3' } }
    ],
    challenge: {
      prompt: function () { return { vi: 'Nguyên tử C trong CO₂ có bao nhiêu vùng electron? (liên kết đôi tính là một vùng)', en: 'How many electron domains does C have in CO₂? (a double bond counts as one domain)' }; },
      check: function (S, P, raw) { return parseInt(raw, 10) === 2; },
      hint: function () { return { vi: 'O = C = O: hai liên kết đôi, không có cặp không liên kết trên C.', en: 'O = C = O: two double bonds, no lone pairs on C.' }; }
    }
  });
})();
