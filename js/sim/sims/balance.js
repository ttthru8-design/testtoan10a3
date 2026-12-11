/* Equation Balancing Lab — đếm nguyên tử từ công thức hóa học (bộ phân tích có ngoặc), kiểm tra bảo toàn */
(function () {
  var RX = [
    { r: ['H2', 'O2'], p: ['H2O'], ans: [2, 1, 2] },
    { r: ['N2', 'H2'], p: ['NH3'], ans: [1, 3, 2] },
    { r: ['CH4', 'O2'], p: ['CO2', 'H2O'], ans: [1, 2, 1, 2] },
    { r: ['Na', 'H2O'], p: ['NaOH', 'H2'], ans: [2, 2, 2, 1] },
    { r: ['Al', 'HCl'], p: ['AlCl3', 'H2'], ans: [2, 6, 2, 3] },
    { r: ['Fe', 'O2'], p: ['Fe2O3'], ans: [4, 3, 2] },
    { r: ['KClO3'], p: ['KCl', 'O2'], ans: [2, 2, 3] },
    { r: ['C3H8', 'O2'], p: ['CO2', 'H2O'], ans: [1, 5, 3, 4] },
    { r: ['Ca(OH)2', 'HCl'], p: ['CaCl2', 'H2O'], ans: [1, 2, 1, 2] },
    { r: ['Al2(SO4)3', 'NaOH'], p: ['Al(OH)3', 'Na2SO4'], ans: [1, 6, 2, 3] }
  ];
  var COL = { H: '#f8fafc', O: '#fb7185', N: '#60a5fa', C: '#94a3b8', Na: '#a78bfa', Al: '#cbd5e1', Cl: '#86efac', Fe: '#fb923c', K: '#c084fc', Ca: '#fde68a', S: '#facc15' };
  function parse(f) { // "Al2(SO4)3" → {Al:2,S:3,O:12}
    var i = 0;
    function grp() { var m = {}; while (i < f.length && f[i] !== ')') { var part; if (f[i] === '(') { i++; part = grp(); i++; } else { var el = f[i++]; while (i < f.length && /[a-z]/.test(f[i])) el += f[i++]; part = {}; part[el] = 1; } var n = ''; while (i < f.length && /\d/.test(f[i])) n += f[i++]; var k = n ? +n : 1; Object.keys(part).forEach(function (e) { m[e] = (m[e] || 0) + part[e] * k; }); } return m; }
    return grp();
  }
  function count(list, co) { var m = {}; list.forEach(function (f, j) { var p = parse(f); Object.keys(p).forEach(function (e) { m[e] = (m[e] || 0) + p[e] * co[j]; }); }); return m; }
  function gcd(a, b) { return b ? gcd(b, a % b) : a; }
  function sub(f) { return f.replace(/(\d+)/g, function (d) { return d.split('').map(function (x) { return '₀₁₂₃₄₅₆₇₈₉'[x]; }).join(''); }); }
  function state(P) { var R = RX[P.rx], all = R.r.concat(R.p), co = all.map(function (_, j) { return P['c' + j] || 1; }); var L = count(R.r, co.slice(0, R.r.length)), Rr = count(R.p, co.slice(R.r.length)), els = Object.keys(Object.assign({}, L, Rr)); var ok = els.every(function (e) { return L[e] === Rr[e]; }); var g = co.reduce(gcd); return { R: R, all: all, co: co, L: L, Rr: Rr, els: els, ok: ok, minimal: g === 1 }; }
  var params = [{ key: 'rx', type: 'select', label: { vi: 'Phản ứng', en: 'Reaction' }, value: 2, options: RX.map(function (x, i) { var s = x.r.map(sub).join(' + ') + ' → ' + x.p.map(sub).join(' + '); return { value: i, label: { vi: s, en: s } }; }) }];
  for (var j = 0; j < 4; j++) params.push({ key: 'c' + j, label: { vi: 'Hệ số chất ' + (j + 1), en: 'Coefficient ' + (j + 1) }, min: 1, max: 9, step: 1, value: 1 });
  SimKit.define({
    id: 'balance', aspect: 0.6, liveParams: true,
    topic: { vi: 'Hóa học · Phương trình hóa học', en: 'Chemistry · Chemical equations' },
    title: { vi: 'Cân bằng phương trình', en: 'Equation Balancing Lab' },
    desc: { vi: 'Chọn phản ứng và đặt hệ số. Cột trái là chất tham gia, cột phải là sản phẩm; số nguyên tử mỗi nguyên tố phải bằng nhau.', en: 'Pick a reaction and set the coefficients. The left column is the reactant side, the right is the product side; each element must have the same atom count on both sides to give a balanced equation.' },
    params: params,
    objectives: [
      { vi: 'Áp dụng định luật bảo toàn khối lượng: số nguyên tử mỗi nguyên tố không đổi.', en: 'Apply the law of conservation of mass: atoms of each element are conserved.' },
      { vi: 'Chọn bộ hệ số nguyên tối giản.', en: 'Choose the smallest whole-number coefficients.' }
    ],
    init: function () { return {}; },
    onParam: function (S, P, k) { if (k === 'rx') { for (var j = 0; j < 4; j++) P['c' + j] = 1; } },
    draw: function (g, W, H, S, P) {
      var st = state(P), n = st.all.length;
      g.font = '600 ' + Math.max(14, Math.round(W / 34)) + 'px "Space Grotesk", sans-serif'; g.fillStyle = '#f4ead8';
      var txt = st.all.map(function (f, j) { return (st.co[j] > 1 ? st.co[j] : '') + sub(f); }), eq = txt.slice(0, st.R.r.length).join(' + ') + '  →  ' + txt.slice(st.R.r.length).join(' + ');
      g.textAlign = 'center'; g.fillText(eq, W / 2, 34);
      // biểu đồ đếm nguyên tử
      var els = st.els, bh = Math.min(28, (H - 120) / els.length - 8), max = 0; els.forEach(function (e) { max = Math.max(max, st.L[e] || 0, st.Rr[e] || 0); });
      els.forEach(function (e, i) {
        var y = 70 + i * (bh + 10), l = st.L[e] || 0, r = st.Rr[e] || 0, half = W / 2 - 60, sc = half / Math.max(max, 1);
        g.fillStyle = COL[e] || '#22d3ee'; g.globalAlpha = 0.85; g.fillRect(W / 2 - 30 - l * sc, y, l * sc, bh); g.fillRect(W / 2 + 30, y, r * sc, bh); g.globalAlpha = 1;
        g.fillStyle = '#f4ead8'; g.font = '600 13px "JetBrains Mono", monospace'; g.textAlign = 'center'; g.fillText(e, W / 2, y + bh / 2 + 4);
        g.textAlign = 'right'; g.fillText(l, W / 2 - 34 - l * sc, y + bh / 2 + 4); g.textAlign = 'left'; g.fillText(r, W / 2 + 34 + r * sc, y + bh / 2 + 4);
        if (l !== r) { g.fillStyle = '#fb7185'; g.fillText('≠', W / 2 + 14, y + bh / 2 + 4); }
      });
      g.textAlign = 'center'; g.font = '600 14px sans-serif';
      g.fillStyle = st.ok ? (st.minimal ? '#86efac' : '#fde68a') : '#fb7185';
      g.fillText(st.ok ? (st.minimal ? (EduLang.mode === 'vi' ? '✓ Đã cân bằng (hệ số tối giản)' : '✓ Balanced (smallest whole numbers)') : (EduLang.mode === 'vi' ? 'Cân bằng nhưng chưa tối giản' : 'Balanced but not in lowest terms')) : (EduLang.mode === 'vi' ? 'Chưa cân bằng' : 'Not balanced'), W / 2, H - 16);
      g.textAlign = 'left';
      // ẩn thanh trượt thừa
      document.querySelectorAll('.sk-param').forEach(function (row, i) { if (i >= 1) row.style.display = i - 1 < n ? '' : 'none'; var sp = row.querySelector('span'); if (i >= 1 && i - 1 < n && sp && sp.firstChild) sp.firstChild.nodeValue = (EduLang.mode === 'vi' ? 'Hệ số ' : 'Coefficient ') + sub(st.all[i - 1]) + ' '; });
    },
    measures: function (S, P) {
      var st = state(P);
      return st.els.map(function (e) { return { label: e, value: (st.L[e] || 0) + ' | ' + (st.Rr[e] || 0) + ((st.L[e] || 0) === (st.Rr[e] || 0) ? ' ✓' : ' ✗') }; });
    },
    formulas: [
      { tex: '\\sum_{\\text{tham gia}} a_i\\,n_{E,i} = \\sum_{\\text{sản phẩm}} b_j\\,n_{E,j}', note: { vi: 'Với mỗi nguyên tố E', en: 'For every element E' } }
    ],
    explain: { vi: 'Trong phản ứng hóa học, nguyên tử không mất đi và không tự sinh ra — chỉ liên kết giữa chúng thay đổi. Vì vậy với mỗi nguyên tố, tổng số nguyên tử ở hai vế phải bằng nhau. Hệ số đứng trước công thức nhân với chỉ số trong công thức; không được sửa chỉ số vì như thế là đổi sang chất khác.', en: 'In a chemical reaction atoms are neither destroyed nor created — only the bonds between them change. So for every element, the total atom count must match on both sides. A coefficient multiplies every subscript in its formula; you must never change a subscript, because that would make a different substance.' },
    assumptions: [{ vi: 'Chỉ kiểm tra cân bằng nguyên tử; không xét điều kiện phản ứng, trạng thái chất hay cân bằng điện tích của phương trình ion.', en: 'Checks atom balance only; reaction conditions, states and charge balance of ionic equations are not considered.' }],
    guided: [
      { text: { vi: 'CH₄ + O₂ → CO₂ + H₂O: cân bằng C trước, rồi H, cuối cùng O.', en: 'CH₄ + O₂ → CO₂ + H₂O: balance C first, then H, and O last.' }, set: { rx: 2, c0: 1, c1: 1, c2: 1, c3: 1 } },
      { text: { vi: 'Fe + O₂ → Fe₂O₃: số O hai vế là 2 và 3 — bội chung nhỏ nhất là 6.', en: 'Fe + O₂ → Fe₂O₃: O counts are 2 and 3 — the least common multiple is 6.' }, set: { rx: 5, c0: 1, c1: 1, c2: 1, c3: 1 } },
      { text: { vi: 'Al₂(SO₄)₃ + NaOH: coi nhóm SO₄ như một khối khi cân bằng.', en: 'Al₂(SO₄)₃ + NaOH: treat the SO₄ group as one unit while balancing.' }, set: { rx: 9, c0: 1, c1: 1, c2: 1, c3: 1 } }
    ],
    challenge: {
      input: 'none',
      prompt: function (P) { return { vi: 'Cân bằng phương trình đang chọn với bộ hệ số nguyên tối giản bằng các thanh trượt, rồi bấm Kiểm tra.', en: 'Balance the selected equation with the smallest whole-number coefficients using the sliders, then press Check.' }; },
      check: function (S, P) { var st = state(P); return st.ok && st.minimal; },
      hint: function (P) { return { vi: 'Đáp số tham khảo có ' + RX[P.rx].ans.length + ' hệ số; bắt đầu với nguyên tố chỉ xuất hiện trong một chất mỗi vế.', en: 'Start with an element that appears in only one substance on each side.' }; }
    }
  });
  // tự kiểm: mọi đáp án tham khảo phải cân bằng
  RX.forEach(function (x, i) { var P = { rx: i }; x.ans.forEach(function (a, j) { P['c' + j] = a; }); if (!state(P).ok) console.error('balance: đáp án sai ở phản ứng', i); });
})();
