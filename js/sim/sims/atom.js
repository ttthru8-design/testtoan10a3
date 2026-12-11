/* Atomic Structure Explorer (Z = 1–20) — số liệu: số nơtron của đồng vị bền phổ biến nhất (IUPAC) */
(function () {
  var E = [null,
    ['H', 'Hiđro', 'Hydrogen', 0], ['He', 'Heli', 'Helium', 2], ['Li', 'Liti', 'Lithium', 4], ['Be', 'Beri', 'Beryllium', 5], ['B', 'Bo', 'Boron', 6],
    ['C', 'Cacbon', 'Carbon', 6], ['N', 'Nitơ', 'Nitrogen', 7], ['O', 'Oxi', 'Oxygen', 8], ['F', 'Flo', 'Fluorine', 10], ['Ne', 'Neon', 'Neon', 10],
    ['Na', 'Natri', 'Sodium', 12], ['Mg', 'Magie', 'Magnesium', 12], ['Al', 'Nhôm', 'Aluminium', 14], ['Si', 'Silic', 'Silicon', 14], ['P', 'Photpho', 'Phosphorus', 16],
    ['S', 'Lưu huỳnh', 'Sulfur', 16], ['Cl', 'Clo', 'Chlorine', 18], ['Ar', 'Agon', 'Argon', 22], ['K', 'Kali', 'Potassium', 20], ['Ca', 'Canxi', 'Calcium', 20]];
  // cấu hình theo phân lớp cho Z ≤ 20 (thứ tự 1s 2s 2p 3s 3p 4s đúng cho mọi nguyên tố này)
  var SUB = [['1s', 2, 1], ['2s', 2, 2], ['2p', 6, 2], ['3s', 2, 3], ['3p', 6, 3], ['4s', 2, 4]];
  function config(ne) { var out = [], left = ne; SUB.forEach(function (s) { if (left <= 0) return; var n = Math.min(s[1], left); out.push([s[0], n, s[2]]); left -= n; }); return out; }
  function shells(ne) { var sh = [0, 0, 0, 0]; config(ne).forEach(function (c) { sh[c[2] - 1] += c[1]; }); while (sh.length && !sh[sh.length - 1]) sh.pop(); return sh; }
  var sup = function (n) { return String(n).split('').map(function (d) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]; }).join(''); };
  SimKit.define({
    id: 'atom', h: 1 / 60, autoplay: true, aspect: 0.62, illustrative: true, liveParams: true,
    topic: { vi: 'Hóa học · Cấu tạo nguyên tử', en: 'Chemistry · Atomic structure' },
    title: { vi: 'Khám phá Cấu tạo nguyên tử', en: 'Atomic Structure Explorer' },
    desc: { vi: 'Chọn số hiệu nguyên tử Z và điện tích ion. Hạt nhân gồm proton (cam) và nơtron (xám); electron xếp theo lớp.', en: 'Choose the atomic number Z and the ion charge. The nucleus holds protons (orange) and neutrons (grey); electrons fill each electron shell. Read the mass number and the valence electrons.' },
    params: [
      { key: 'Z', label: { vi: 'Số hiệu nguyên tử Z', en: 'Atomic number Z' }, min: 1, max: 20, step: 1, value: 6 },
      { key: 'q', label: { vi: 'Điện tích ion', en: 'Ion charge' }, min: -3, max: 3, step: 1, value: 0 }
    ],
    objectives: [
      { vi: 'Liên hệ Z = số proton = số electron (nguyên tử trung hòa); A = Z + N.', en: 'Relate Z = protons = electrons (neutral atom); mass number A = Z + N.' },
      { vi: 'Viết cấu hình electron và số electron ở từng lớp cho Z ≤ 20.', en: 'Write the electron configuration and electrons per shell for Z ≤ 20.' },
      { vi: 'Xác định electron hóa trị (lớp ngoài cùng) và ion tạo thành.', en: 'Find valence electrons (outer shell) and the ions formed.' }
    ],
    init: function (P) { return { t: 0 }; },
    onParam: function (S, P) { if (P.Z - P.q < 0) P.q = P.Z; },
    step: function (S, P, h) { S.t += h; },
    draw: function (g, W, H, S, P) {
      var el = E[P.Z], ne = Math.max(0, P.Z - P.q), sh = shells(ne), cx = W * 0.42, cy = H / 2, R0 = Math.min(W, H) * 0.1, dR = Math.min(W, H) * 0.095;
      // hạt nhân: Z proton + N nơtron, xếp xoắn ốc Fibonacci trên đĩa
      var nuc = P.Z + el[3], r = Math.max(4, R0 * 0.85 / Math.sqrt(nuc) * 1.15);
      for (var i = 0; i < nuc; i++) { var rr = Math.sqrt((i + 0.5) / nuc) * R0 * 0.85, a = i * 2.39996; g.fillStyle = (i * 7919) % nuc < P.Z ? '#ff7a1a' : '#94a3b8'; g.beginPath(); g.arc(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, r, 0, 7); g.fill(); g.strokeStyle = 'rgba(7,10,28,.6)'; g.stroke(); }
      sh.forEach(function (n, k) {
        var R = R0 + dR * (k + 1); g.strokeStyle = 'rgba(34,211,238,.35)'; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.stroke();
        for (var j = 0; j < n; j++) { var a = j / n * Math.PI * 2 + S.t * (0.9 - k * 0.18); g.fillStyle = k === sh.length - 1 ? '#fde68a' : '#22d3ee'; g.beginPath(); g.arc(cx + Math.cos(a) * R, cy + Math.sin(a) * R, 4.5, 0, 7); g.fill(); }
        g.fillStyle = 'rgba(244,234,216,.55)'; g.font = '10px "JetBrains Mono", monospace'; g.fillText('n=' + (k + 1) + ': ' + n, cx + R + 4, cy - 4);
      });
      // ô nguyên tố
      var bx = W * 0.75, by = H * 0.18, bw = W * 0.2;
      g.strokeStyle = '#f4ead8'; g.strokeRect(bx, by, bw, bw * 1.15);
      g.fillStyle = '#f4ead8'; g.font = '600 13px "JetBrains Mono", monospace'; g.fillText(P.Z, bx + 8, by + 18); g.fillText(P.Z + el[3], bx + bw - 26, by + 18);
      g.font = '700 ' + Math.round(bw * 0.38) + 'px "Space Grotesk", sans-serif'; g.fillText(el[0] + (P.q ? sup(Math.abs(P.q) === 1 ? '' : Math.abs(P.q)) + (P.q > 0 ? '⁺' : '⁻') : ''), bx + 10, by + bw * 0.72);
      g.font = '12px sans-serif'; g.fillText(EduLang.mode === 'vi' ? el[1] : el[2], bx + 8, by + bw * 1.02);
      g.fillStyle = 'rgba(244,234,216,.5)'; g.font = '10px "JetBrains Mono", monospace'; g.fillText(EduLang.mode === 'vi' ? 'Mô hình Bohr — minh họa' : 'Bohr model — illustrative', 10, H - 10);
    },
    measures: function (S, P) {
      var el = E[P.Z], ne = Math.max(0, P.Z - P.q), c = config(ne), sh = shells(ne), shN = shells(P.Z), val = shN[shN.length - 1];
      return [
        { label: { vi: 'Nguyên tố', en: 'Element' }, value: el[0] + ' — ' + (EduLang.mode === 'vi' ? el[1] : el[2]) },
        { label: { vi: 'Proton (= Z)', en: 'Protons (= Z)' }, value: P.Z },
        { label: { vi: 'Nơtron N (đồng vị phổ biến nhất)', en: 'Neutrons N (most abundant isotope)' }, value: el[3] },
        { label: { vi: 'Số khối A = Z + N', en: 'Mass number A = Z + N' }, value: P.Z + el[3] },
        { label: { vi: 'Electron', en: 'Electrons' }, value: ne },
        { label: { vi: 'Cấu hình electron', en: 'Electron configuration' }, value: c.map(function (x) { return x[0] + sup(x[1]); }).join(' ') || '—' },
        { label: { vi: 'Electron mỗi lớp', en: 'Electrons per shell' }, value: sh.join(', ') || '0' },
        { label: { vi: 'Electron hóa trị (nguyên tử trung hòa)', en: 'Valence electrons (neutral atom)' }, value: val },
        { label: { vi: 'Chu kì · nhóm', en: 'Period · group' }, value: shN.length + ' · ' + (P.Z === 2 ? 'VIIIA' : ['', 'IA', 'IIA', 'IIIA', 'IVA', 'VA', 'VIA', 'VIIA', 'VIIIA'][val]) }
      ];
    },
    formulas: [
      { tex: 'A = Z + N', note: { vi: 'Số khối', en: 'Mass number' } },
      { tex: 'n_e = Z - q', note: { vi: 'Số electron của ion có điện tích q', en: 'Electrons in an ion of charge q' } },
      { tex: '2n^2', note: { vi: 'Số electron tối đa ở lớp n', en: 'Maximum electrons in shell n' } }
    ],
    explain: { vi: 'Số proton Z xác định nguyên tố. Các nguyên tử cùng Z nhưng khác số nơtron là đồng vị; mô phỏng dùng đồng vị bền phổ biến nhất (ví dụ ³⁵Cl, ⁴⁰Ar). Electron điền vào các phân lớp theo mức năng lượng tăng dần: 1s 2s 2p 3s 3p 4s — với Z ≤ 20, phân lớp 4s được điền trước 3d nên K và Ca có 1 và 2 electron ở lớp thứ 4. Kim loại nhóm IA, IIA dễ nhường electron tạo cation; phi kim nhóm VIA, VIIA dễ nhận electron tạo anion.', en: 'The proton count Z identifies the element. Atoms with the same Z but different neutron counts are isotopes; this simulation uses the most abundant stable isotope (e.g. ³⁵Cl, ⁴⁰Ar). Electrons fill subshells in order of increasing energy: 1s 2s 2p 3s 3p 4s — for Z ≤ 20, 4s fills before 3d, so K and Ca have 1 and 2 electrons in the 4th shell. Group IA and IIA metals tend to lose electrons to form cations; group VIA and VIIA non-metals tend to gain electrons to form anions.' },
    assumptions: [
      { vi: 'Mô hình Bohr (electron chuyển động trên quỹ đạo tròn) chỉ là mô hình học tập. Electron thật được mô tả bằng orbital — vùng xác suất, không có quỹ đạo xác định.', en: 'The Bohr model (electrons on circular orbits) is a teaching model only. Real electrons are described by orbitals — probability regions with no definite path.' },
      { vi: 'Kích thước hạt nhân bị phóng to rất nhiều: hạt nhân thật nhỏ hơn nguyên tử khoảng 10⁴–10⁵ lần.', en: 'The nucleus is drawn hugely enlarged: a real nucleus is about 10⁴–10⁵ times smaller than the atom.' },
      { vi: 'Chỉ áp dụng cho Z = 1–20; ion có thể không bền trong thực tế (ví dụ Ne⁺ cần năng lượng rất lớn).', en: 'Valid for Z = 1–20 only; some ions are not stable in practice (e.g. Ne⁺ needs a lot of energy).' }
    ],
    guided: [
      { text: { vi: 'Z = 11 (Na). Lớp ngoài cùng có mấy electron? Đặt điện tích +1: cấu hình giống khí hiếm nào?', en: 'Z = 11 (Na). How many electrons are in the outer shell? Set charge +1: which noble gas has the same configuration?' }, set: { Z: 11, q: 0 } },
      { text: { vi: 'Z = 17 (Cl), điện tích −1. So sánh cấu hình với Ar (Z = 18).', en: 'Z = 17 (Cl), charge −1. Compare the configuration with Ar (Z = 18).' }, set: { Z: 17, q: -1 } },
      { text: { vi: 'Z = 19 (K): vì sao electron thứ 19 vào lớp 4 mà không vào lớp 3?', en: 'Z = 19 (K): why does the 19th electron go to shell 4 and not shell 3?' }, set: { Z: 19, q: 0 } }
    ],
    challenge: {
      make: function () { var z = 1 + Math.floor(Math.random() * 20); return { Z: z }; },
      prompt: function (P, c) { var el = E[c.Z]; return { vi: 'Nguyên tử ' + el[0] + ' có Z = ' + c.Z + ' và số khối A = ' + (c.Z + el[3]) + '. Nó có bao nhiêu nơtron?', en: 'An atom of ' + el[0] + ' has Z = ' + c.Z + ' and mass number A = ' + (c.Z + el[3]) + '. How many neutrons does it have?' }; },
      check: function (S, P, raw, c) { return parseInt(raw, 10) === E[c.Z][3]; },
      hint: function () { return { vi: 'N = A − Z', en: 'N = A − Z' }; }
    }
  });
})();
