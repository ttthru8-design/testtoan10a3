/* Meiosis Simulator — phân li độc lập của các cặp NST tương đồng khi giảm phân, đếm loại giao tử (Sinh 10) */
(function () {
  function rnd(S) { S.seed = (S.seed * 16807) % 2147483647; return S.seed / 2147483647; }
  var LET = 'ABCD';
  function name(bits, n) { var s = ''; for (var i = 0; i < n; i++) s += (bits >> i) & 1 ? LET[i].toLowerCase() : LET[i]; return s; }
  SimKit.define({
    id: 'meiosis', h: 1 / 60, aspect: 0.5,
    topic: { vi: 'Sinh 10 · Giảm phân', en: 'Biology · Meiosis' },
    title: { vi: 'Mô phỏng Giảm phân & phân li độc lập', en: 'Meiosis & Independent Assortment' },
    desc: { vi: 'Một tế bào 2n có n cặp NST tương đồng (mỗi cặp: 1 chiếc từ bố — chữ hoa, 1 chiếc từ mẹ — chữ thường). Ở kì giữa I mỗi cặp xếp ngẫu nhiên, nên giao tử tạo ra mang tổ hợp NST khác nhau. Mô phỏng đếm hàng nghìn giao tử.', en: 'A 2n cell has n homologous pairs (each pair: one paternal chromosome — capital letter, one maternal — lower case). At metaphase I each pair lines up at random, so gametes carry different chromosome combinations. The simulation counts thousands of gametes.' },
    params: [
      { key: 'n', label: { vi: 'Số cặp NST n', en: 'Number of pairs n' }, min: 1, max: 4, step: 1, value: 3 },
      { key: 'rate', label: { vi: 'Tế bào giảm phân mỗi khung', en: 'Cells dividing per frame' }, min: 1, max: 50, step: 1, value: 5, resets: false }
    ],
    objectives: [
      { vi: 'Giải thích vì sao giảm phân tạo giao tử đơn bội (n) đa dạng.', en: 'Explain why meiosis makes diverse haploid (n) gametes.' },
      { vi: 'Tính số loại giao tử tối đa 2ⁿ khi không có trao đổi chéo.', en: 'Compute the maximum 2ⁿ gamete types without crossing over.' }
    ],
    init: function (P) { return { seed: 4242, cells: 0, cnt: new Array(1 << P.n).fill(0), last: 0 }; },
    step: function (S, P) {
      for (var c = 0; c < P.rate; c++) {
        var bits = 0; for (var i = 0; i < P.n; i++) if (rnd(S) < 0.5) bits |= 1 << i; // hướng xếp của từng cặp ở kì giữa I
        S.cnt[bits] += 2; S.cnt[((1 << P.n) - 1) ^ bits] += 2; S.cells++; S.last = bits; // 1 tế bào → 4 giao tử (2 loại bổ sung)
      }
      if (S.cells >= 20000) S.halt = true;
    },
    draw: function (g, W, H, S, P) {
      var k = 1 << P.n, max = Math.max.apply(null, S.cnt) || 1, bw = (W - 40) / k, base = H - 30, top = 60;
      g.fillStyle = 'rgba(244,234,216,.85)'; g.font = '12px "JetBrains Mono", monospace';
      g.fillText(EduLang.L({ vi: 'Tế bào mẹ: ', en: 'Parent cell: ' }) + LET.slice(0, P.n).split('').map(function (l) { return l + l.toLowerCase(); }).join(' '), 14, 20);
      g.fillText(EduLang.L({ vi: 'Lần xếp gần nhất → ', en: 'Latest arrangement → ' }) + name(S.last, P.n) + ' + ' + name(k - 1 ^ S.last, P.n), 14, 38);
      for (var i = 0; i < k; i++) {
        var h = S.cnt[i] / max * (base - top), x = 20 + i * bw;
        g.fillStyle = i % 2 ? '#22d3ee' : '#ff7a1a'; g.fillRect(x + 3, base - h, bw - 6, h);
        g.fillStyle = 'rgba(244,234,216,.8)'; g.save(); g.translate(x + bw / 2 + 4, base + 6); if (bw < 34) g.rotate(Math.PI / 4); g.fillText(name(i, P.n), -10, 10); g.restore();
      }
      g.strokeStyle = '#f4ead8'; g.setLineDash([4, 3]); var exp = S.cells * 4 / k / max * (base - top); g.beginPath(); g.moveTo(20, base - exp); g.lineTo(W - 20, base - exp); g.stroke(); g.setLineDash([]);
    },
    measures: function (S, P) {
      var k = 1 << P.n, tot = S.cells * 4, seen = S.cnt.filter(function (x) { return x > 0; }).length, f = SimKit.fmt;
      var mx = 0; S.cnt.forEach(function (x) { if (tot) mx = Math.max(mx, Math.abs(x / tot - 1 / k)); });
      return [
        { label: { vi: 'Bộ NST 2n → giao tử n', en: '2n → gametes n' }, value: 2 * P.n + ' → ' + P.n },
        { label: { vi: 'Số tế bào đã giảm phân', en: 'Cells divided' }, value: S.cells.toLocaleString('vi-VN') },
        { label: { vi: 'Số giao tử', en: 'Gametes' }, value: tot.toLocaleString('vi-VN') },
        { label: { vi: 'Số loại giao tử lí thuyết 2ⁿ', en: 'Theoretical types 2ⁿ' }, value: String(k) },
        { label: { vi: 'Số loại đã xuất hiện', en: 'Types observed' }, value: String(seen) },
        { label: { vi: 'Tỉ lệ mỗi loại (lí thuyết)', en: 'Share of each type (theory)' }, value: '1/' + k + ' ≈ ' + f(1 / k, 4) },
        { label: { vi: 'Sai lệch lớn nhất so với 1/2ⁿ', en: 'Largest deviation from 1/2ⁿ' }, value: f(mx, 4) }
      ];
    },
    formulas: [
      { tex: '\\text{số loại giao tử}=2^n', note: { vi: 'Không xét trao đổi chéo', en: 'Without crossing over' } },
      { tex: '1\\ \\text{tế bào}\\ 2n\\xrightarrow{\\text{giảm phân}}4\\ \\text{tế bào}\\ n', note: { vi: 'Kết quả giảm phân', en: 'Outcome of meiosis' } }
    ],
    explain: { vi: 'Ở kì giữa I, mỗi cặp NST tương đồng xếp thành hai hàng; chiếc từ bố có thể quay về cực nào cũng được, độc lập với các cặp khác. Với n cặp có 2ⁿ cách tổ hợp. Mỗi tế bào chỉ cho 2 loại giao tử (bổ sung nhau), nhưng nhiều tế bào cùng giảm phân cho đủ 2ⁿ loại với tỉ lệ ngang nhau. Ở người n = 23 nên có 2²³ ≈ 8,4 triệu loại — chưa kể trao đổi chéo.', en: 'At metaphase I each homologous pair lines up in two rows; the paternal chromosome may face either pole, independently of the other pairs. With n pairs there are 2ⁿ combinations. One cell gives only 2 (complementary) gamete types, but many cells together give all 2ⁿ types in equal shares. In humans n = 23, giving 2²³ ≈ 8.4 million types — before crossing over.' },
    assumptions: [{ vi: 'Không có trao đổi chéo và đột biến; mỗi cặp xếp ngẫu nhiên với xác suất 1/2.', en: 'No crossing over or mutation; each pair orients at random with probability 1/2.' }],
    guided: [
      { text: { vi: 'n = 1: chỉ có 2 loại giao tử A và a.', en: 'n = 1: only two gamete types, A and a.' }, set: { n: 1 } },
      { text: { vi: 'n = 3: có bao nhiêu loại? Tỉ lệ có ngang nhau không?', en: 'n = 3: how many types? Are the shares equal?' }, set: { n: 3, rate: 20 } }
    ],
    challenge: {
      prompt: function () { return { vi: 'Ruồi giấm có 2n = 8. Không xét trao đổi chéo, số loại giao tử tối đa là bao nhiêu?', en: 'Fruit flies have 2n = 8. Without crossing over, what is the maximum number of gamete types?' }; },
      check: function (S, P, raw) { return parseInt(raw, 10) === 16; },
      hint: function () { return { vi: 'n = 4 cặp → 2⁴.', en: 'n = 4 pairs → 2⁴.' }; }
    }
  });
})();
