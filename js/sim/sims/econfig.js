/* Electron Configuration Studio — Z = 1–36, nguyên lí vững bền, quy tắc Hund, vị trí trong bảng tuần hoàn (Hóa 10) */
(function () {
  var SYM = 'H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr'.split(' ');
  var ORDER = [['1s', 2], ['2s', 2], ['2p', 6], ['3s', 2], ['3p', 6], ['4s', 2], ['3d', 10], ['4p', 6]];
  var ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];
  function config(Z) {
    var left = Z, occ = {};
    ORDER.forEach(function (o) { var k = Math.min(o[1], left); if (k > 0) occ[o[0]] = k; left -= k; });
    // ngoại lệ bán bão hoà / bão hoà phân lớp d
    if (Z === 24) { occ['3d'] = 5; occ['4s'] = 1; }
    if (Z === 29) { occ['3d'] = 10; occ['4s'] = 1; }
    return occ;
  }
  function layerOrder(occ) { var keys = ['1s', '2s', '2p', '3s', '3p', '3d', '4s', '4p']; return keys.filter(function (k) { return occ[k]; }); }
  function sup(n) { return String(n).split('').map(function (d) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'[+d]; }).join(''); }
  function place(Z, occ) {
    var period = 0; Object.keys(occ).forEach(function (k) { period = Math.max(period, +k[0]); });
    var ns = occ[period + 's'] || 0, np = occ[period + 'p'] || 0, d = occ[(period - 1) + 'd'];
    var block, group, valence;
    if (Z === 2) { block = 's'; group = 'VIIIA'; valence = 2; }
    else if (d != null && period === 4 && Z >= 21 && Z <= 30) { block = 'd'; var t = d + ns; valence = t; group = t <= 7 ? ROMAN[t] + 'B' : t <= 10 ? 'VIIIB' : t === 11 ? 'IB' : 'IIB'; }
    else if (np) { block = 'p'; valence = ns + np; group = ROMAN[ns + np] + 'A'; }
    else { block = 's'; valence = ns; group = ROMAN[ns] + 'A'; }
    var kind;
    if (block === 'd') kind = { vi: 'kim loại (chuyển tiếp)', en: 'metal (transition)' };
    else if (group === 'VIIIA') kind = { vi: 'khí hiếm', en: 'noble gas' };
    else if (Z === 1 || Z === 5) kind = { vi: 'phi kim', en: 'non-metal' };
    else if (valence <= 3) kind = { vi: 'kim loại', en: 'metal' };
    else if (valence >= 5) kind = { vi: 'phi kim', en: 'non-metal' };
    else kind = { vi: 'phi kim hoặc kim loại (tuỳ nguyên tố)', en: 'non-metal or metal (depends on the element)' };
    return { period: period, block: block, group: group, valence: valence, kind: kind };
  }
  SimKit.define({
    id: 'econfig', aspect: 0.5,
    topic: { vi: 'Hóa 10 · Cấu hình electron', en: 'Chemistry · Electron configuration' },
    title: { vi: 'Xưởng Cấu hình electron', en: 'Electron Configuration Studio' },
    desc: { vi: 'Chọn số hiệu nguyên tử Z. Electron lần lượt điền vào các ô orbital theo thứ tự mức năng lượng 1s 2s 2p 3s 3p 4s 3d 4p, mỗi ô tối đa 2 electron ngược chiều, các ô cùng phân lớp được điền đơn trước (quy tắc Hund).', en: 'Choose the atomic number Z. Electrons fill orbital boxes in energy order 1s 2s 2p 3s 3p 4s 3d 4p, at most 2 opposite-spin electrons per box, filling boxes of a subshell singly first (Hund’s rule).' },
    params: [{ key: 'Z', label: { vi: 'Số hiệu nguyên tử Z', en: 'Atomic number Z' }, min: 1, max: 36, step: 1, value: 26 }],
    objectives: [
      { vi: 'Viết cấu hình electron của nguyên tử Z = 1–36, kể cả hai ngoại lệ Cr và Cu.', en: 'Write electron configurations for Z = 1–36, including the Cr and Cu exceptions.' },
      { vi: 'Suy ra chu kì, nhóm, khối nguyên tố và số electron hoá trị từ cấu hình.', en: 'Deduce period, group, block and valence electrons from the configuration.' }
    ],
    init: function () { return {}; },
    draw: function (g, W, H, S, P) {
      var occ = config(P.Z), keys = layerOrder(occ), box = Math.min(28, (W - 40) / 24), x = 16, y = 40;
      g.fillStyle = '#ff7a1a'; g.font = 'bold 30px "Space Grotesk", sans-serif'; g.fillText(SYM[P.Z - 1], 16, 34);
      g.fillStyle = 'rgba(244,234,216,.7)'; g.font = '13px "JetBrains Mono", monospace'; g.fillText('Z = ' + P.Z, 70, 32);
      var row = 0; y = 70;
      keys.forEach(function (k) {
        var n = occ[k], boxes = { s: 1, p: 3, d: 5 }[k[1]], need = boxes * box + 50;
        if (x + need > W - 10) { x = 16; row++; y += box + 42; }
        g.fillStyle = 'rgba(244,234,216,.75)'; g.fillText(k, x, y + box + 16);
        for (var b = 0; b < boxes; b++) {
          var bx = x + b * box; g.strokeStyle = 'rgba(244,234,216,.5)'; g.strokeRect(bx, y, box, box);
          var up = n > b ? 1 : 0, down = n > boxes + b ? 1 : 0;
          g.strokeStyle = '#22d3ee'; g.lineWidth = 2;
          if (up) { g.beginPath(); g.moveTo(bx + box * .35, y + box * .8); g.lineTo(bx + box * .35, y + box * .2); g.lineTo(bx + box * .25, y + box * .35); g.stroke(); }
          if (down) { g.strokeStyle = '#ff7a1a'; g.beginPath(); g.moveTo(bx + box * .65, y + box * .2); g.lineTo(bx + box * .65, y + box * .8); g.lineTo(bx + box * .75, y + box * .65); g.stroke(); }
          g.lineWidth = 1;
        }
        x += need;
      });
    },
    measures: function (S, P) {
      var occ = config(P.Z), pl = place(P.Z, occ);
      var full = layerOrder(occ).map(function (k) { return k + sup(occ[k]); }).join(' ');
      var energy = ORDER.map(function (o) { return o[0]; }).filter(function (k) { return occ[k]; }).map(function (k) { return k + sup(occ[k]); }).join(' ');
      return [
        { label: { vi: 'Nguyên tố', en: 'Element' }, value: SYM[P.Z - 1] + ' (Z = ' + P.Z + ', ' + P.Z + ' e)' },
        { label: { vi: 'Thứ tự điền (mức năng lượng)', en: 'Filling order (energy)' }, value: energy },
        { label: { vi: 'Cấu hình (theo lớp)', en: 'Configuration (by shell)' }, value: full },
        { label: { vi: 'Chu kì · Nhóm · Khối', en: 'Period · Group · Block' }, value: pl.period + ' · ' + pl.group + ' · ' + pl.block },
        { label: { vi: 'Electron hoá trị', en: 'Valence electrons' }, value: String(pl.valence) },
        { label: { vi: 'Dự đoán tính chất', en: 'Predicted type' }, value: EduLang.L(pl.kind) },
        { label: { vi: 'Ngoại lệ?', en: 'Exception?' }, value: P.Z === 24 || P.Z === 29 ? EduLang.L({ vi: 'Có — phân lớp d bán bão hoà/bão hoà bền hơn', en: 'Yes — a half-filled/filled d subshell is more stable' }) : EduLang.L({ vi: 'Không', en: 'No' }) }
      ];
    },
    formulas: [
      { tex: '1s\\,2s\\,2p\\,3s\\,3p\\,4s\\,3d\\,4p', note: { vi: 'Thứ tự mức năng lượng (nguyên lí vững bền)', en: 'Energy order (Aufbau principle)' } },
      { tex: 's^2\\ p^6\\ d^{10}', note: { vi: 'Số electron tối đa trong phân lớp', en: 'Maximum electrons per subshell' } }
    ],
    explain: { vi: 'Cấu hình viết theo thứ tự lớp (3d trước 4s) nhưng electron được điền theo thứ tự năng lượng (4s trước 3d). Cr (Z = 24) và Cu (Z = 29) là ngoại lệ: một electron 4s chuyển sang 3d để có phân lớp d bán bão hoà (d⁵) hoặc bão hoà (d¹⁰) bền hơn. Với nguyên tố nhóm A, số electron lớp ngoài cùng bằng số thứ tự nhóm.', en: 'Configurations are written by shell (3d before 4s) but electrons fill by energy (4s before 3d). Cr (Z = 24) and Cu (Z = 29) are exceptions: one 4s electron moves to 3d to give a more stable half-filled (d⁵) or filled (d¹⁰) d subshell. For group A elements, the number of outer-shell electrons equals the group number.' },
    assumptions: [{ vi: 'Mô hình orbital ô lượng tử đơn giản dùng trong Hóa 10; chỉ xét Z ≤ 36.', en: 'Simplified orbital-box model used in Grade 10 chemistry; only Z ≤ 36.' }],
    guided: [
      { text: { vi: 'Z = 7 (N): 3 electron 2p nằm ở 3 ô riêng — quy tắc Hund.', en: 'Z = 7 (N): the 3 electrons in 2p occupy 3 separate boxes — Hund’s rule.' }, set: { Z: 7 } },
      { text: { vi: 'Z = 19 (K): vì sao electron thứ 19 vào 4s chứ không vào 3d?', en: 'Z = 19 (K): why does the 19th electron go to 4s rather than 3d?' }, set: { Z: 19 } },
      { text: { vi: 'Z = 24 (Cr) và Z = 29 (Cu): so sánh với cấu hình "dự đoán".', en: 'Z = 24 (Cr) and Z = 29 (Cu): compare with the "expected" configuration.' }, set: { Z: 24 } }
    ],
    challenge: {
      make: function () { var z = [11, 15, 17, 20, 26, 35][Math.floor(Math.random() * 6)]; return { z: z }; },
      prompt: function (P, q) { return { vi: 'Nguyên tử ' + SYM[q.z - 1] + ' (Z = ' + q.z + ') có bao nhiêu electron độc thân ở trạng thái cơ bản?', en: 'How many unpaired electrons does a ground-state ' + SYM[q.z - 1] + ' atom (Z = ' + q.z + ') have?' }; },
      check: function (S, P, raw, q) {
        var occ = config(q.z), un = 0;
        Object.keys(occ).forEach(function (k) { var boxes = { s: 1, p: 3, d: 5 }[k[1]], n = occ[k]; un += n <= boxes ? n : 2 * boxes - n; });
        return parseInt(raw, 10) === un;
      },
      hint: function (P, q) { return { vi: 'Đặt Z = ' + q.z + ' và đếm ô chỉ có 1 mũi tên.', en: 'Set Z = ' + q.z + ' and count boxes holding a single arrow.' }; }
    }
  });
})();
