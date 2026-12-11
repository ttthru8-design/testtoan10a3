/* Genetics Lab — lai Mendel 1 và 2 cặp gen (trội hoàn toàn, phân li độc lập), bảng Punnett + mô phỏng đời con ngẫu nhiên */
(function () {
  function rnd(n) { var a = new Uint32Array(1); crypto.getRandomValues(a); return a[0] % n; }
  var ONE = ['AA', 'Aa', 'aa'], TWO = ['AABB', 'AaBb', 'AaBB', 'AABb', 'Aabb', 'aaBb', 'aabb', 'AAbb', 'aaBB'];
  function gametes(gt) { if (gt.length === 2) return [gt[0], gt[1]]; var A = [gt[0], gt[1]], B = [gt[2], gt[3]], out = []; A.forEach(function (a) { B.forEach(function (b) { out.push(a + b); }); }); return out; }
  function norm(x) { // sắp alen trội đứng trước trong từng gen
    var out = ''; for (var i = 0; i < x.length; i += 2) { var p = x.substr(i, 2); out += p[0] === p[0].toUpperCase() ? p : p[1] + p[0]; } return out; }
  function zip(g1, g2) { var s = ''; for (var i = 0; i < g1.length; i++) s += g1[i] + g2[i]; return norm(s); }
  function pheno(gt) { var out = []; for (var i = 0; i < gt.length; i += 2) out.push(gt[i] === gt[i].toUpperCase() ? gt[i].toUpperCase() + '-' : gt[i] + gt[i]); return out.join(''); }
  function table(P) { var g1 = gametes(P.p1), g2 = gametes(P.p2), cells = [], gc = {}, pc = {}; g1.forEach(function (a) { var row = []; g2.forEach(function (b) { var z = zip(a, b); row.push(z); gc[z] = (gc[z] || 0) + 1; var ph = pheno(z); pc[ph] = (pc[ph] || 0) + 1; }); cells.push(row); }); return { g1: g1, g2: g2, cells: cells, gc: gc, pc: pc, total: g1.length * g2.length }; }
  function ratio(obj) { var ks = Object.keys(obj).sort(), v = ks.map(function (k) { return obj[k]; }), gg = v.reduce(function (a, b) { while (b) { var t = b; b = a % b; a = t; } return a; }); return ks.map(function (k) { return obj[k] / gg + ' ' + k; }).join(' : '); }
  SimKit.define({
    id: 'genetics', h: 1 / 30, aspect: 0.66, liveParams: false,
    topic: { vi: 'Sinh học · Di truyền Mendel', en: 'Biology · Mendelian genetics' },
    title: { vi: 'Phòng thí nghiệm Di truyền', en: 'Genetics Lab' },
    desc: { vi: 'Chọn kiểu gen của bố mẹ. Bảng Punnett cho tỉ lệ lí thuyết; bấm Chạy để tạo đời con ngẫu nhiên và so sánh tỉ lệ quan sát.', en: 'Choose the genotype of each parent. The Punnett square gives the expected ratio; press Play to produce random offspring and compare the observed phenotype ratio. Each allele pair separates into gametes.' },
    params: [
      { key: 'mode', type: 'select', label: { vi: 'Phép lai', en: 'Cross' }, value: 1, options: [{ value: 1, label: { vi: 'Một cặp gen (A/a)', en: 'One gene (A/a)' } }, { value: 2, label: { vi: 'Hai cặp gen (A/a, B/b)', en: 'Two genes (A/a, B/b)' } }] },
      { key: 'p1', type: 'select', label: { vi: 'Bố mẹ 1', en: 'Parent 1' }, value: 'Aa', options: ONE.concat(TWO).map(function (x) { return { value: x, label: { vi: x, en: x } }; }) },
      { key: 'p2', type: 'select', label: { vi: 'Bố mẹ 2', en: 'Parent 2' }, value: 'Aa', options: ONE.concat(TWO).map(function (x) { return { value: x, label: { vi: x, en: x } }; }) },
      { key: 'rate', label: { vi: 'Số con mỗi khung', en: 'Offspring per frame' }, min: 1, max: 50, step: 1, value: 5, resets: false }
    ],
    objectives: [
      { vi: 'Viết giao tử và lập bảng Punnett.', en: 'Write the gametes and build the Punnett square.' },
      { vi: 'Rút ra tỉ lệ 3 : 1 (Aa × Aa) và 9 : 3 : 3 : 1 (AaBb × AaBb).', en: 'Derive the 3 : 1 (Aa × Aa) and 9 : 3 : 3 : 1 (AaBb × AaBb) ratios.' },
      { vi: 'Phân biệt kiểu gen và kiểu hình; thấy tỉ lệ quan sát dao động quanh lí thuyết.', en: 'Distinguish genotype from phenotype; see observed ratios scatter around the expected ones.' }
    ],
    onParam: function (S, P, k) {
      if (k === 'mode') { P.p1 = P.mode === 1 ? 'Aa' : 'AaBb'; P.p2 = P.p1; document.querySelectorAll('.sk-param select').forEach(function (s, i) { if (i === 1 || i === 2) s.value = P.p1; }); }
      if ((k === 'p1' || k === 'p2') && P.p1.length !== P.p2.length) { var o = k === 'p1' ? 'p2' : 'p1'; P[o] = P[k]; document.querySelectorAll('.sk-param select')[o === 'p1' ? 1 : 2].value = P[k]; }
      P.mode = P.p1.length / 2;
    },
    init: function (P) { return { n: 0, obs: {} }; },
    step: function (S, P) { for (var i = 0; i < P.rate; i++) { var g1 = gametes(P.p1), g2 = gametes(P.p2), z = zip(g1[rnd(g1.length)], g2[rnd(g2.length)]), ph = pheno(z); S.obs[ph] = (S.obs[ph] || 0) + 1; S.n++; } if (S.n >= 20000) S.halt = true; },
    draw: function (g, W, H, S, P) {
      var T = table(P), n1 = T.g1.length, n2 = T.g2.length, size = Math.min((W * 0.55) / (n2 + 1), (H - 40) / (n1 + 1)), ox = 16, oy = 30;
      g.font = '600 ' + Math.round(size * 0.28) + 'px "JetBrains Mono", monospace'; g.textAlign = 'center';
      g.save(); g.font = '600 13px "JetBrains Mono", monospace'; g.fillStyle = 'rgba(244,234,216,.6)'; g.fillText('P: ' + P.p1 + ' × ' + P.p2, ox + size * (n2 + 1) / 2, 18); g.restore();
      T.g2.forEach(function (x, j) { g.fillStyle = '#22d3ee'; g.fillText(x, ox + size * (j + 1.5), oy + size * 0.6); });
      T.g1.forEach(function (x, i) { g.fillStyle = '#ff7a1a'; g.fillText(x, ox + size * 0.5, oy + size * (i + 1.6)); });
      T.cells.forEach(function (row, i) { row.forEach(function (z, j) { var x = ox + size * (j + 1), y = oy + size * (i + 1); var dom = pheno(z); g.fillStyle = 'hsla(' + (dom.charCodeAt(0) % 2 ? 190 : 25) + ',70%,' + (dom.indexOf('-') >= 0 ? 55 : 35) + '%,' + (dom === pheno(P.mode === 1 ? 'AA' : 'AABB') ? 0.35 : 0.18) + ')'; g.fillRect(x + 1, y + 1, size - 2, size - 2); g.fillStyle = '#f4ead8'; g.fillText(z, x + size / 2, y + size * 0.58); }); });
      // cột so sánh tỉ lệ kiểu hình
      var ks = Object.keys(T.pc).sort(), bx = W * 0.62, bw = W * 0.34, by = oy + 10, bh = Math.min(30, (H - by - 30) / ks.length - 10);
      g.textAlign = 'left'; g.font = '12px "JetBrains Mono", monospace';
      ks.forEach(function (k, i) {
        var y = by + i * (bh + 18), e = T.pc[k] / T.total, o = S.n ? (S.obs[k] || 0) / S.n : 0;
        g.fillStyle = '#f4ead8'; g.fillText(k + '  ' + (EduLang.mode === 'vi' ? 'LT ' : 'exp ') + SimKit.fmt(e, 3) + ' · ' + (EduLang.mode === 'vi' ? 'QS ' : 'obs ') + SimKit.fmt(o, 3), bx, y + 10);
        g.fillStyle = 'rgba(244,234,216,.12)'; g.fillRect(bx, y + 14, bw, bh * 0.6); g.fillStyle = '#ff7a1a'; g.fillRect(bx, y + 14, bw * o, bh * 0.6);
        g.strokeStyle = '#f4ead8'; g.beginPath(); g.moveTo(bx + bw * e, y + 10); g.lineTo(bx + bw * e, y + 18 + bh * 0.6); g.stroke();
      });
      g.textAlign = 'left';
    },
    measures: function (S, P) {
      var T = table(P);
      return [
        { label: { vi: 'Giao tử bố mẹ 1', en: 'Parent 1 gametes' }, value: T.g1.join(', ') },
        { label: { vi: 'Giao tử bố mẹ 2', en: 'Parent 2 gametes' }, value: T.g2.join(', ') },
        { label: { vi: 'Tỉ lệ kiểu gen', en: 'Genotype ratio' }, value: ratio(T.gc) },
        { label: { vi: 'Tỉ lệ kiểu hình (lí thuyết)', en: 'Phenotype ratio (expected)' }, value: ratio(T.pc) },
        { label: { vi: 'Số con đã tạo', en: 'Offspring produced' }, value: S.n },
        { label: { vi: 'Kiểu hình quan sát', en: 'Observed phenotypes' }, value: Object.keys(S.obs).sort().map(function (k) { return k + ': ' + S.obs[k]; }).join(' · ') || '—' }
      ];
    },
    graph: { names: [{ vi: 'QS kiểu hình trội', en: 'obs. dominant' }, { vi: 'LT', en: 'expected' }], colors: ['#ff7a1a', '#f4ead8'], x: function (S) { return S.n; }, xLabel: { vi: 'con', en: 'offspring' }, y: function (S, P) { var T = table(P), k = pheno(P.mode === 1 ? 'AA' : 'AABB'); return [S.n ? (S.obs[k] || 0) / S.n : 0, (T.pc[k] || 0) / T.total]; } },
    formulas: [
      { tex: 'Aa\\times Aa\\to 1AA:2Aa:1aa\\ \\Rightarrow\\ 3A\\text{-}:1aa', note: { vi: 'Lai một cặp tính trạng, trội hoàn toàn', en: 'Monohybrid cross, complete dominance' } },
      { tex: 'P(A\\text{-}B\\text{-}) = P(A\\text{-})\\cdot P(B\\text{-}) = \\tfrac34\\cdot\\tfrac34 = \\tfrac{9}{16}', note: { vi: 'Phân li độc lập: nhân xác suất', en: 'Independent assortment: multiply probabilities' } }
    ],
    explain: { vi: 'Mỗi cơ thể mang 2 alen của một gen; khi tạo giao tử, hai alen phân li đồng đều nên mỗi giao tử chỉ nhận 1 alen. Thụ tinh kết hợp ngẫu nhiên giao tử của bố và mẹ, nên mỗi ô của bảng Punnett có xác suất như nhau. Với hai gen nằm trên hai cặp nhiễm sắc thể khác nhau, chúng phân li độc lập và tỉ lệ kiểu hình bằng tích các tỉ lệ riêng: (3 : 1)(3 : 1) = 9 : 3 : 3 : 1.', en: 'Each organism carries two alleles of a gene; when gametes form, the two alleles separate equally, so each gamete receives one allele. Fertilisation combines gametes at random, so every cell of the Punnett square is equally likely. Two genes on different chromosome pairs assort independently, so the phenotype ratio is the product of the single-gene ratios: (3 : 1)(3 : 1) = 9 : 3 : 3 : 1.' },
    assumptions: [
      { vi: 'Trội hoàn toàn; hai gen nằm trên hai cặp nhiễm sắc thể khác nhau (không liên kết, không hoán vị).', en: 'Complete dominance; the two genes are on different chromosome pairs (no linkage, no crossing-over).' },
      { vi: 'Mọi giao tử và hợp tử có sức sống như nhau; số con đủ lớn.', en: 'All gametes and zygotes are equally viable; offspring numbers are large.' }
    ],
    guided: [
      { text: { vi: 'Aa × Aa: tỉ lệ kiểu gen và kiểu hình là gì? Chạy 2 000 con và so sánh.', en: 'Aa × Aa: what are the genotype and phenotype ratios? Run 2,000 offspring and compare.' }, set: { mode: 1, p1: 'Aa', p2: 'Aa' } },
      { text: { vi: 'Lai phân tích: Aa × aa. Vì sao phép lai này giúp xác định kiểu gen của cá thể trội?', en: 'Test cross: Aa × aa. Why does this cross reveal the genotype of a dominant individual?' }, set: { mode: 1, p1: 'Aa', p2: 'aa' } },
      { text: { vi: 'AaBb × AaBb: đếm 16 ô và kiểm tra tỉ lệ 9 : 3 : 3 : 1.', en: 'AaBb × AaBb: count the 16 cells and check the 9 : 3 : 3 : 1 ratio.' }, set: { mode: 2, p1: 'AaBb', p2: 'AaBb' } }
    ],
    challenge: {
      prompt: function () { return { vi: 'Ở phép lai AaBb × AaBb (trội hoàn toàn, phân li độc lập), tỉ lệ đời con có kiểu hình lặn về cả hai tính trạng (aabb) là bao nhiêu? Nhập phân số a/b.', en: 'In the cross AaBb × AaBb (complete dominance, independent assortment), what fraction of offspring show both recessive traits (aabb)? Enter a fraction a/b.' }; },
      check: function (S, P, raw) { var v = raw.indexOf('/') > 0 ? raw.split('/').reduce(function (a, b) { return parseFloat(a) / parseFloat(b); }) : parseFloat(raw); return isFinite(v) && Math.abs(v - 1 / 16) < 1e-6; },
      hint: function () { return { vi: 'P(aa) = 1/4 và P(bb) = 1/4; hai gen độc lập.', en: 'P(aa) = 1/4 and P(bb) = 1/4; the genes are independent.' }; }
    }
  });
})();
