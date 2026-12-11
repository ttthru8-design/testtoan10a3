/* Cell Explorer — tế bào động vật / thực vật, bấm vào bào quan để xem cấu trúc & chức năng (Sinh 10) */
(function () {
  var ORG = {
    nucleus: { n: { vi: 'Nhân', en: 'Nucleus' }, f: { vi: 'Chứa DNA (vật chất di truyền), điều khiển mọi hoạt động sống của tế bào.', en: 'Holds DNA (genetic material) and controls the cell’s activities.' } },
    nucleolus: { n: { vi: 'Nhân con', en: 'Nucleolus' }, f: { vi: 'Nơi tổng hợp rRNA và lắp ráp tiểu phần ribosome.', en: 'Makes rRNA and assembles ribosome subunits.' } },
    mito: { n: { vi: 'Ti thể', en: 'Mitochondrion' }, f: { vi: 'Nơi diễn ra hô hấp tế bào, tạo ATP cung cấp năng lượng. Có màng kép và DNA riêng.', en: 'Site of cellular respiration, producing ATP. Has a double membrane and its own DNA.' } },
    rer: { n: { vi: 'Lưới nội chất hạt', en: 'Rough ER' }, f: { vi: 'Có ribosome bám; tổng hợp protein để xuất bào hoặc gắn màng.', en: 'Studded with ribosomes; makes proteins for export or membranes.' } },
    ser: { n: { vi: 'Lưới nội chất trơn', en: 'Smooth ER' }, f: { vi: 'Tổng hợp lipid, chuyển hoá đường, khử độc.', en: 'Makes lipids, processes sugars, detoxifies.' } },
    golgi: { n: { vi: 'Bộ máy Golgi', en: 'Golgi apparatus' }, f: { vi: 'Biến đổi, đóng gói và phân phối protein, lipid.', en: 'Modifies, packages and ships proteins and lipids.' } },
    ribo: { n: { vi: 'Ribosome', en: 'Ribosome' }, f: { vi: 'Không có màng; nơi tổng hợp protein.', en: 'Membrane-less; site of protein synthesis.' } },
    lyso: { n: { vi: 'Lysosome', en: 'Lysosome' }, f: { vi: 'Chứa enzyme thuỷ phân, phân giải chất và bào quan già (chủ yếu ở tế bào động vật).', en: 'Holds digestive enzymes that break down materials and old organelles (mainly in animal cells).' } },
    centro: { n: { vi: 'Trung thể', en: 'Centrosome' }, f: { vi: 'Hình thành thoi phân bào khi tế bào phân chia (tế bào động vật).', en: 'Organises the spindle during cell division (animal cells).' } },
    membrane: { n: { vi: 'Màng sinh chất', en: 'Cell membrane' }, f: { vi: 'Lớp phospholipid kép có protein; kiểm soát chất ra vào tế bào (bán thấm).', en: 'Phospholipid bilayer with proteins; controls what enters and leaves (selectively permeable).' } },
    wall: { n: { vi: 'Thành tế bào', en: 'Cell wall' }, f: { vi: 'Bằng cellulose, giữ hình dạng và bảo vệ tế bào thực vật.', en: 'Made of cellulose; gives plant cells shape and protection.' } },
    chloro: { n: { vi: 'Lục lạp', en: 'Chloroplast' }, f: { vi: 'Chứa diệp lục, nơi quang hợp tạo chất hữu cơ từ CO₂ và H₂O.', en: 'Contains chlorophyll; site of photosynthesis, making organic matter from CO₂ and H₂O.' } },
    vacuole: { n: { vi: 'Không bào trung tâm', en: 'Central vacuole' }, f: { vi: 'Chứa dịch bào, duy trì áp suất trương nước.', en: 'Holds cell sap and maintains turgor pressure.' } }
  };
  function layout(P, W, H) {
    var cx = W / 2, cy = H / 2, rx = W * 0.42, ry = H * 0.42, plant = P.type === 'plant', L = [];
    L.push({ id: 'nucleus', x: cx - rx * 0.1, y: cy, r: ry * 0.28 });
    L.push({ id: 'nucleolus', x: cx - rx * 0.13, y: cy + ry * 0.02, r: ry * 0.09 });
    [[0.5, -0.4], [-0.55, 0.45], [0.45, 0.5]].forEach(function (p) { L.push({ id: 'mito', x: cx + p[0] * rx, y: cy + p[1] * ry, r: ry * 0.11, e: 1.9 }); });
    L.push({ id: 'rer', x: cx - rx * 0.1, y: cy - ry * 0.45, r: ry * 0.12, e: 2.6 });
    L.push({ id: 'ser', x: cx + rx * 0.2, y: cy - ry * 0.55, r: ry * 0.08, e: 2.6 });
    L.push({ id: 'golgi', x: cx + rx * 0.32, y: cy + ry * 0.05, r: ry * 0.1, e: 2.2 });
    [[-0.4, -0.2], [0.1, 0.6], [0.65, 0.1], [-0.25, 0.65], [0.2, -0.25]].forEach(function (p) { L.push({ id: 'ribo', x: cx + p[0] * rx, y: cy + p[1] * ry, r: 4 }); });
    if (plant) {
      L.push({ id: 'vacuole', x: cx + rx * 0.05, y: cy + ry * 0.05, r: ry * 0.0, big: true });
      [[-0.6, -0.15], [0.6, -0.15], [-0.3, -0.62], [0.35, 0.68]].forEach(function (p) { L.push({ id: 'chloro', x: cx + p[0] * rx, y: cy + p[1] * ry, r: ry * 0.11, e: 1.8 }); });
    } else {
      L.push({ id: 'lyso', x: cx - rx * 0.6, y: cy - ry * 0.2, r: ry * 0.07 });
      L.push({ id: 'centro', x: cx + rx * 0.05, y: cy + ry * 0.45, r: ry * 0.06 });
    }
    return { cx: cx, cy: cy, rx: rx, ry: ry, items: L };
  }
  SimKit.define({
    id: 'cell', aspect: 0.6, illustrative: true,
    topic: { vi: 'Sinh 10 · Cấu trúc tế bào nhân thực', en: 'Biology · Eukaryotic cell structure' },
    title: { vi: 'Khám phá Tế bào', en: 'Cell Explorer' },
    desc: { vi: 'Chọn tế bào động vật hoặc thực vật rồi bấm vào từng bào quan để xem tên, cấu trúc và chức năng.', en: 'Choose an animal or plant cell, then tap each organelle to see its name, structure and function.' },
    params: [{ key: 'type', type: 'select', label: { vi: 'Loại tế bào', en: 'Cell type' }, value: 'animal', options: [{ value: 'animal', label: { vi: 'Tế bào động vật', en: 'Animal cell' } }, { value: 'plant', label: { vi: 'Tế bào thực vật', en: 'Plant cell' } }] }],
    objectives: [
      { vi: 'Nhận diện các bào quan chính và chức năng của chúng.', en: 'Identify the main organelles and their functions.' },
      { vi: 'So sánh tế bào động vật và thực vật (thành tế bào, lục lạp, không bào, trung thể).', en: 'Compare animal and plant cells (wall, chloroplasts, vacuole, centrosome).' }
    ],
    init: function () { return { sel: 'nucleus' }; },
    pointer: {
      down: function (S, P, x, y, W, H) {
        var G = layout(P, W, H), hit = null;
        G.items.slice().reverse().forEach(function (it) { if (hit) return; if (Math.hypot((x - it.x) / (it.e || 1), y - it.y) < (it.big ? G.ry * 0.3 : Math.max(10, it.r))) hit = it.id; });
        if (!hit) { var d = Math.hypot((x - G.cx) / G.rx, (y - G.cy) / G.ry); if (d > 0.93 && d < 1.06) hit = P.type === 'plant' && d > 0.99 ? 'wall' : 'membrane'; }
        if (!hit) return false; S.sel = hit; return true;
      },
      move: function () { }
    },
    draw: function (g, W, H, S, P) {
      var G = layout(P, W, H), plant = P.type === 'plant';
      if (plant) { g.strokeStyle = '#84cc16'; g.lineWidth = 6; g.beginPath(); g.ellipse(G.cx, G.cy, G.rx * 1.03, G.ry * 1.03, 0, 0, 7); g.stroke(); }
      g.fillStyle = plant ? 'rgba(132,204,22,.08)' : 'rgba(244,234,216,.06)'; g.strokeStyle = S.sel === 'membrane' ? '#ff7a1a' : 'rgba(244,234,216,.7)'; g.lineWidth = 2.5;
      g.beginPath(); g.ellipse(G.cx, G.cy, G.rx, G.ry, 0, 0, 7); g.fill(); g.stroke();
      if (S.sel === 'wall') { g.strokeStyle = '#ff7a1a'; g.lineWidth = 3; g.beginPath(); g.ellipse(G.cx, G.cy, G.rx * 1.03, G.ry * 1.03, 0, 0, 7); g.stroke(); }
      G.items.forEach(function (it) {
        var on = S.sel === it.id; g.lineWidth = on ? 3 : 1.5;
        if (it.id === 'vacuole') { g.fillStyle = 'rgba(56,189,248,.14)'; g.strokeStyle = on ? '#ff7a1a' : 'rgba(56,189,248,.6)'; g.beginPath(); g.ellipse(it.x + G.rx * 0.18, it.y, G.rx * 0.32, G.ry * 0.3, 0, 0, 7); g.fill(); g.stroke(); return; }
        var col = { nucleus: '#a78bfa', nucleolus: '#7c3aed', mito: '#fb7185', rer: '#38bdf8', ser: '#2dd4bf', golgi: '#facc15', ribo: '#f4ead8', lyso: '#f97316', centro: '#e879f9', chloro: '#22c55e' }[it.id];
        g.fillStyle = col + (it.id === 'nucleus' ? '33' : '88'); g.strokeStyle = on ? '#ff7a1a' : col;
        g.beginPath(); g.ellipse(it.x, it.y, it.r * (it.e || 1), it.r, it.id === 'mito' ? 0.5 : 0, 0, 7); g.fill(); g.stroke();
        if (it.id === 'mito') { g.strokeStyle = col; g.lineWidth = 1; g.beginPath(); for (var k = -2; k <= 2; k++) { g.moveTo(it.x + k * it.r * 0.35, it.y - it.r * 0.6); g.lineTo(it.x + k * it.r * 0.35 + 3, it.y + it.r * 0.6); } g.stroke(); }
        if (it.id === 'golgi' || it.id === 'rer' || it.id === 'ser') { g.strokeStyle = col; g.lineWidth = 1.2; for (var j = 1; j <= 2; j++) { g.beginPath(); g.ellipse(it.x, it.y + j * 6, it.r * (it.e || 1) * (1 - j * 0.15), it.r * 0.35, 0, 0, 7); g.stroke(); } }
      });
      var o = ORG[S.sel]; g.fillStyle = '#ff7a1a'; g.font = 'bold 14px "Space Grotesk", sans-serif'; g.fillText(EduLang.L(o.n), 12, 20);
    },
    measures: function (S, P) {
      var o = ORG[S.sel], plant = P.type === 'plant';
      return [
        { label: { vi: 'Bào quan đang chọn', en: 'Selected organelle' }, value: EduLang.L(o.n) },
        { label: { vi: 'Chức năng', en: 'Function' }, value: EduLang.L(o.f) },
        { label: { vi: 'Có ở tế bào này?', en: 'In this cell?' }, value: EduLang.L((plant && (S.sel === 'lyso' || S.sel === 'centro')) || (!plant && (S.sel === 'wall' || S.sel === 'chloro' || S.sel === 'vacuole')) ? { vi: 'Không (điển hình)', en: 'No (typically)' } : { vi: 'Có', en: 'Yes' }) }
      ];
    },
    formulas: [{ tex: '\\text{DNA}\\rightarrow\\text{RNA}\\rightarrow\\text{protein}', note: { vi: 'Nhân → ribosome → lưới nội chất → Golgi', en: 'Nucleus → ribosome → ER → Golgi' } }],
    explain: { vi: 'Tế bào nhân thực có hệ thống màng chia tế bào chất thành các xoang riêng, nhờ đó nhiều quá trình diễn ra song song. Con đường của một protein xuất bào: gene trong nhân → mRNA → ribosome trên lưới nội chất hạt → túi vận chuyển → Golgi đóng gói → màng sinh chất. Tế bào thực vật có thêm thành cellulose, lục lạp và không bào trung tâm lớn.', en: 'Eukaryotic cells use internal membranes to divide the cytoplasm into compartments, so many processes run in parallel. The path of a secreted protein: gene in the nucleus → mRNA → ribosomes on rough ER → transport vesicle → Golgi packaging → cell membrane. Plant cells also have a cellulose wall, chloroplasts and a large central vacuole.' },
    assumptions: [{ vi: 'Hình vẽ sơ đồ, không đúng tỉ lệ kích thước thật.', en: 'Schematic drawing, not to scale.' }],
    guided: [
      { text: { vi: 'Bấm ti thể rồi lưới nội chất hạt: bào quan nào tạo năng lượng, bào quan nào tổng hợp protein?', en: 'Tap the mitochondrion then the rough ER: which makes energy, which makes protein?' }, set: { type: 'animal' } },
      { text: { vi: 'Chuyển sang tế bào thực vật. Bào quan nào xuất hiện thêm?', en: 'Switch to the plant cell. Which organelles appear?' }, set: { type: 'plant' } }
    ],
    challenge: {
      input: 'none',
      prompt: function () { return { vi: 'Bấm vào bào quan diễn ra quang hợp, rồi bấm Kiểm tra.', en: 'Tap the organelle where photosynthesis happens, then press Check.' }; },
      check: function (S) { return S.sel === 'chloro'; },
      hint: function () { return { vi: 'Chuyển sang tế bào thực vật; tìm bào quan màu xanh lá.', en: 'Switch to the plant cell; look for the green organelle.' }; }
    }
  });
})();
