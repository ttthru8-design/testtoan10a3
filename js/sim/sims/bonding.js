/* Chemical Bonding Lab — loại liên kết theo hiệu độ âm điện (thang Pauling) — Hóa 10 */
(function () {
  var EN = { H: 2.20, Li: 0.98, Be: 1.57, B: 2.04, C: 2.55, N: 3.04, O: 3.44, F: 3.98, Na: 0.93, Mg: 1.31, Al: 1.61, Si: 1.90, P: 2.19, S: 2.58, Cl: 3.16, K: 0.82, Ca: 1.00, Br: 2.96, I: 2.66 };
  var opts = Object.keys(EN).map(function (k) { return { value: k, label: k + ' (χ = ' + EN[k].toFixed(2) + ')' }; });
  function kind(d) { return d < 0.4 ? 0 : d < 1.7 ? 1 : 2; }
  var KIND = [{ vi: 'Cộng hoá trị không phân cực', en: 'Non-polar covalent' }, { vi: 'Cộng hoá trị phân cực', en: 'Polar covalent' }, { vi: 'Liên kết ion', en: 'Ionic bond' }];
  SimKit.define({
    id: 'bonding', h: 1 / 60, aspect: 0.5, illustrative: true,
    topic: { vi: 'Hóa 10 · Liên kết hoá học', en: 'Chemistry · Chemical bonding' },
    title: { vi: 'Phòng thí nghiệm Liên kết hoá học', en: 'Chemical Bonding Lab' },
    desc: { vi: 'Chọn hai nguyên tố. Hiệu độ âm điện Δχ quyết định cặp electron dùng chung lệch về phía nào, hay electron bị chuyển hẳn tạo ion.', en: 'Choose two elements. The electronegativity difference Δχ decides how far the shared electron pair shifts, or whether electrons transfer completely to form ions.' },
    params: [
      { key: 'A', type: 'select', label: { vi: 'Nguyên tố A', en: 'Element A' }, value: 'H', options: opts },
      { key: 'B', type: 'select', label: { vi: 'Nguyên tố B', en: 'Element B' }, value: 'Cl', options: opts }
    ],
    objectives: [
      { vi: 'Tính Δχ và phân loại liên kết theo quy ước Hóa 10.', en: 'Compute Δχ and classify the bond with the Grade 10 convention.' },
      { vi: 'Xác định nguyên tử mang điện tích một phần âm (δ−).', en: 'Identify which atom carries the partial negative charge (δ−).' }
    ],
    init: function () { return { t: 0 }; },
    step: function (S, P, h) { S.t += h; },
    draw: function (g, W, H, S, P) {
      var a = EN[P.A], b = EN[P.B], d = Math.abs(a - b), k = kind(d), cx = W / 2, cy = H / 2, sep = Math.min(W * 0.18, 120), r = Math.min(H * 0.22, 60);
      var shift = (b - a) / 3.2 * sep; if (k === 2) shift = (b > a ? 1 : -1) * sep;
      var ex = cx + shift, wob = Math.sin(S.t * 3) * 4;
      var grd = g.createRadialGradient(ex, cy, 4, ex, cy, sep * 1.2); grd.addColorStop(0, 'rgba(34,211,238,.45)'); grd.addColorStop(1, 'rgba(34,211,238,0)');
      if (k < 2) { g.fillStyle = grd; g.beginPath(); g.ellipse(ex, cy, sep * 1.25, r * 0.9, 0, 0, 7); g.fill(); }
      [[cx - sep, P.A, a], [cx + sep, P.B, b]].forEach(function (q, i) {
        var neg = (i === 0 ? a > b : b > a), rr = k === 2 ? (neg ? r * 1.15 : r * 0.7) : r * 0.8;
        g.fillStyle = k === 2 ? (neg ? 'rgba(34,211,238,.35)' : 'rgba(255,122,26,.35)') : 'rgba(244,234,216,.12)';
        g.strokeStyle = 'rgba(244,234,216,.6)'; g.beginPath(); g.arc(q[0], cy, rr, 0, 7); g.fill(); g.stroke();
        g.fillStyle = '#f4ead8'; g.font = 'bold 22px "Space Grotesk", sans-serif'; g.fillText(q[1], q[0] - 10, cy + 8);
        g.font = '14px "JetBrains Mono", monospace'; g.fillStyle = neg ? '#22d3ee' : '#ff7a1a';
        var lab = k === 0 ? '' : k === 1 ? (neg ? 'δ−' : 'δ+') : (neg ? '−' : '+');
        g.fillText(lab, q[0] - 8, cy - rr - 8);
      });
      if (k < 2) { g.fillStyle = '#22d3ee'; g.beginPath(); g.arc(ex - 5, cy + wob, 4, 0, 7); g.arc(ex + 5, cy - wob, 4, 0, 7); g.fill(); }
      else { var to = b > a ? cx + sep : cx - sep, fr = b > a ? cx - sep : cx + sep, p = (S.t % 2) / 2; g.fillStyle = '#22d3ee'; g.beginPath(); g.arc(fr + (to - fr) * p, cy - r * 1.3, 4, 0, 7); g.fill(); g.strokeStyle = 'rgba(34,211,238,.5)'; g.setLineDash([4, 4]); g.beginPath(); g.moveTo(fr, cy - r * 1.3); g.lineTo(to, cy - r * 1.3); g.stroke(); g.setLineDash([]); }
      g.fillStyle = 'rgba(244,234,216,.8)'; g.font = '13px "JetBrains Mono", monospace'; g.fillText('Δχ = |' + a.toFixed(2) + ' − ' + b.toFixed(2) + '| = ' + d.toFixed(2), 14, 22);
      var bx = 14, bw = W - 28, by = H - 26; g.fillStyle = 'rgba(244,234,216,.1)'; g.fillRect(bx, by, bw, 8);
      [[0.4, '0,4'], [1.7, '1,7']].forEach(function (t) { var x = bx + t[0] / 3.3 * bw; g.fillStyle = 'rgba(244,234,216,.6)'; g.fillRect(x, by - 4, 1, 16); g.fillText(t[1], x - 10, by - 6); });
      g.fillStyle = '#ff7a1a'; g.fillRect(bx + Math.min(d, 3.3) / 3.3 * bw - 2, by - 2, 4, 12);
    },
    measures: function (S, P) {
      var a = EN[P.A], b = EN[P.B], d = Math.abs(a - b), k = kind(d);
      return [
        { label: 'χ(' + P.A + ') · χ(' + P.B + ')', value: a.toFixed(2) + ' · ' + b.toFixed(2) },
        { label: 'Δχ', value: SimKit.fmt(d, 2) },
        { label: { vi: 'Loại liên kết', en: 'Bond type' }, value: EduLang.L(KIND[k]) },
        { label: { vi: 'Nguyên tử hút electron mạnh hơn', en: 'More electronegative atom' }, value: a === b ? '—' : (a > b ? P.A : P.B) }
      ];
    },
    formulas: [
      { tex: '\\Delta\\chi<0{,}4', note: { vi: 'Cộng hoá trị không phân cực', en: 'Non-polar covalent' } },
      { tex: '0{,}4\\le\\Delta\\chi<1{,}7', note: { vi: 'Cộng hoá trị phân cực', en: 'Polar covalent' } },
      { tex: '\\Delta\\chi\\ge1{,}7', note: { vi: 'Liên kết ion', en: 'Ionic' } }
    ],
    explain: { vi: 'Độ âm điện đo khả năng hút cặp electron liên kết. Δχ càng lớn, cặp electron càng lệch về nguyên tử có χ lớn hơn; khi Δχ đủ lớn, electron coi như chuyển hẳn và tạo thành ion. Các mốc 0,4 và 1,7 là quy ước gần đúng trong chương trình; trong thực tế ranh giới giữa phân cực và ion là liên tục.', en: 'Electronegativity measures how strongly an atom attracts a bonding pair. The larger Δχ, the more the pair shifts toward the atom with larger χ; when Δχ is large enough the electron is effectively transferred and ions form. The 0.4 and 1.7 cut-offs are approximate school conventions; in reality the boundary between polar and ionic is continuous.' },
    assumptions: [{ vi: 'Thang độ âm điện Pauling; hình vẽ đám mây electron là minh hoạ định tính.', en: 'Pauling electronegativity scale; the electron-cloud drawing is qualitative.' }],
    guided: [
      { text: { vi: 'H – H: Δχ = 0, cặp electron nằm chính giữa.', en: 'H – H: Δχ = 0, the pair sits in the middle.' }, set: { A: 'H', B: 'H' } },
      { text: { vi: 'H – Cl: nguyên tử nào mang δ−?', en: 'H – Cl: which atom carries δ−?' }, set: { A: 'H', B: 'Cl' } },
      { text: { vi: 'Na – Cl: Δχ vượt 1,7 — electron chuyển hẳn tạo Na⁺ và Cl⁻.', en: 'Na – Cl: Δχ exceeds 1.7 — the electron transfers to form Na⁺ and Cl⁻.' }, set: { A: 'Na', B: 'Cl' } }
    ],
    challenge: {
      prompt: function () { return { vi: 'Tính hiệu độ âm điện của liên kết O – H (χ(O) = 3,44; χ(H) = 2,20).', en: 'Find the electronegativity difference of the O – H bond (χ(O) = 3.44; χ(H) = 2.20).' }; },
      check: function (S, P, raw) { return Math.abs(parseFloat(raw) - 1.24) < 0.006; },
      hint: function () { return { vi: 'Δχ = |3,44 − 2,20|; so sánh với 0,4 và 1,7 để phân loại.', en: 'Δχ = |3.44 − 2.20|; compare with 0.4 and 1.7 to classify.' }; }
    }
  });
})();
