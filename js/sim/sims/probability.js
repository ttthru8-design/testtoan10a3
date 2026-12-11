/* Probability Lab — phép thử ngẫu nhiên thật (crypto.getRandomValues), tần suất → xác suất (luật số lớn) */
(function () {
  function rnd(n) { var a = new Uint32Array(1); (window.crypto || window.msCrypto).getRandomValues(a); return a[0] % n; }
  var EXP = {
    coin: { label: { vi: 'Gieo 1 đồng xu — biến cố "mặt ngửa"', en: 'Flip 1 coin — event "heads"' }, p: 1 / 2, pTxt: '1/2', run: function () { return rnd(2) === 0; }, kinds: 2 },
    die6: { label: { vi: 'Gieo 1 xúc xắc — biến cố "ra mặt 6"', en: 'Roll 1 die — event "six"' }, p: 1 / 6, pTxt: '1/6', run: function () { return rnd(6) === 5; } },
    sum7: { label: { vi: 'Gieo 2 xúc xắc — biến cố "tổng bằng 7"', en: 'Roll 2 dice — event "sum is 7"' }, p: 6 / 36, pTxt: '6/36 = 1/6', run: function (S) { var s = rnd(6) + rnd(6) + 2; S.hist[s]++; return s === 7; }, hist: true },
    two_heads: { label: { vi: 'Gieo 2 đồng xu — biến cố "hai mặt ngửa"', en: 'Flip 2 coins — event "two heads"' }, p: 1 / 4, pTxt: '1/4', run: function () { return rnd(2) === 0 && rnd(2) === 0; } }
  };
  SimKit.define({
    id: 'probability', h: 1 / 60, aspect: 0.5,
    topic: { vi: 'Toán 10 · Xác suất cổ điển', en: 'Math · Classical probability' },
    title: { vi: 'Phòng thí nghiệm Xác suất', en: 'Probability Lab' },
    desc: { vi: 'Bấm Chạy để thực hiện hàng nghìn phép thử bằng bộ sinh số ngẫu nhiên của trình duyệt. Đường cam là tần suất, đường kẻ là xác suất lí thuyết.', en: 'Press Play to run thousands of trials with the browser’s random number generator. The orange curve is the relative frequency; the dashed line is the theoretical probability.' },
    params: [
      { key: 'exp', type: 'select', label: { vi: 'Phép thử', en: 'Experiment' }, value: 'sum7', options: Object.keys(EXP).map(function (k) { return { value: k, label: EXP[k].label }; }) },
      { key: 'rate', label: { vi: 'Số phép thử mỗi khung', en: 'Trials per frame' }, min: 1, max: 200, step: 1, value: 20, resets: false }
    ],
    liveParams: false,
    objectives: [
      { vi: 'Tính xác suất cổ điển P(A) = n(A)/n(Ω).', en: 'Compute classical probability P(A) = n(A)/n(Ω).' },
      { vi: 'Thấy tần suất dao động mạnh khi ít phép thử và ổn định dần khi số phép thử lớn.', en: 'See that relative frequency fluctuates for few trials and settles as the number of trials grows.' }
    ],
    init: function () { return { n: 0, k: 0, hist: new Array(13).fill(0) }; },
    step: function (S, P) { var e = EXP[P.exp]; for (var i = 0; i < P.rate; i++) { S.n++; if (e.run(S)) S.k++; } if (S.n >= 200000) S.halt = true; },
    draw: function (g, W, H, S, P) {
      var e = EXP[P.exp];
      g.fillStyle = 'rgba(244,234,216,.85)'; g.font = '13px "JetBrains Mono", monospace';
      g.fillText('n = ' + S.n.toLocaleString('vi-VN') + '   n(A) = ' + S.k.toLocaleString('vi-VN'), 14, 22);
      var f = S.n ? S.k / S.n : 0, bw = W - 28, y = 48;
      g.fillStyle = 'rgba(244,234,216,.1)'; g.fillRect(14, y, bw, 18); g.fillStyle = '#ff7a1a'; g.fillRect(14, y, bw * f, 18);
      g.strokeStyle = '#f4ead8'; g.setLineDash([4, 3]); g.beginPath(); g.moveTo(14 + bw * e.p, y - 6); g.lineTo(14 + bw * e.p, y + 24); g.stroke(); g.setLineDash([]);
      g.fillStyle = 'rgba(244,234,216,.7)'; g.fillText('f = ' + SimKit.fmt(f, 4) + '   P = ' + e.pTxt + ' ≈ ' + SimKit.fmt(e.p, 4), 14, y + 40);
      if (e.hist) {
        var max = Math.max.apply(null, S.hist) || 1, base = H - 22, hh = H - y - 90, cw = bw / 11;
        for (var s = 2; s <= 12; s++) {
          var hgt = S.hist[s] / max * hh, x = 14 + (s - 2) * cw; g.fillStyle = s === 7 ? '#ff7a1a' : 'rgba(34,211,238,.7)'; g.fillRect(x + 3, base - hgt, cw - 6, hgt);
          var exp = (6 - Math.abs(s - 7)) / 36 * S.n / max * hh; g.strokeStyle = '#f4ead8'; g.beginPath(); g.moveTo(x + 3, base - exp); g.lineTo(x + cw - 3, base - exp); g.stroke();
          g.fillStyle = 'rgba(244,234,216,.6)'; g.fillText(s, x + cw / 2 - 6, base + 15);
        }
      }
    },
    measures: function (S, P) {
      var e = EXP[P.exp], f = S.n ? S.k / S.n : null;
      return [
        { label: { vi: 'Số phép thử n', en: 'Trials n' }, value: S.n.toLocaleString('vi-VN') },
        { label: { vi: 'Số lần A xảy ra', en: 'Times event occurred' }, value: S.k.toLocaleString('vi-VN') },
        { label: { vi: 'Tần suất f = n(A)/n', en: 'Relative frequency f' }, value: SimKit.fmt(f, 4) },
        { label: { vi: 'Xác suất lí thuyết P(A)', en: 'Theoretical probability' }, value: e.pTxt + ' ≈ ' + SimKit.fmt(e.p, 4) },
        { label: { vi: '|f − P|', en: '|f − P|' }, value: SimKit.fmt(f == null ? null : Math.abs(f - e.p), 4) }
      ];
    },
    graph: { names: [{ vi: 'tần suất f', en: 'frequency f' }, { vi: 'P lí thuyết', en: 'theoretical P' }], colors: ['#ff7a1a', '#f4ead8'], every: 0, x: function (S) { return S.n; }, xLabel: { vi: 'lần', en: 'trials' }, y: function (S, P) { return [S.n ? S.k / S.n : 0, EXP[P.exp].p]; } },
    formulas: [
      { tex: 'P(A)=\\dfrac{n(A)}{n(\\Omega)}', note: { vi: 'Xác suất cổ điển (các kết quả đồng khả năng)', en: 'Classical probability (equally likely outcomes)' } },
      { tex: 'f_n(A)=\\dfrac{\\text{số lần }A}{n}\\xrightarrow[n\\to\\infty]{}P(A)', note: { vi: 'Luật số lớn (Bernoulli)', en: 'Law of large numbers (Bernoulli)' } }
    ],
    explain: { vi: 'Với hai xúc xắc, không gian mẫu có 6 × 6 = 36 kết quả đồng khả năng; có 6 kết quả cho tổng 7: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1). Vì vậy P = 6/36 = 1/6, và tổng 7 là tổng có khả năng nhất. Tần suất từ thí nghiệm không bằng đúng P nhưng sai lệch giảm dần khi n tăng — sai lệch điển hình tỉ lệ với 1/√n.', en: 'With two dice the sample space has 6 × 6 = 36 equally likely outcomes; 6 of them give a sum of 7: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1). So P = 6/36 = 1/6, and 7 is the most likely sum. The experimental relative frequency is never exactly P, but the gap shrinks as n grows — the typical deviation scales like 1/√n.' },
    assumptions: [{ vi: 'Đồng xu, xúc xắc cân đối; bộ sinh số crypto.getRandomValues coi là ngẫu nhiên đều.', en: 'Fair coins and dice; crypto.getRandomValues is treated as uniformly random.' }],
    guided: [
      { text: { vi: 'Chọn "1 đồng xu", tốc độ 1 phép thử/khung. Sau 20 lần tần suất có gần 0,5 không?', en: 'Choose "1 coin", 1 trial per frame. After 20 trials, is the frequency close to 0.5?' }, set: { exp: 'coin', rate: 1 } },
      { text: { vi: 'Tăng lên 200 phép thử/khung và chạy tới vài chục nghìn lần. Quan sát |f − P|.', en: 'Raise to 200 trials per frame and run to tens of thousands. Watch |f − P|.' }, set: { exp: 'coin', rate: 200 } },
      { text: { vi: 'Hai xúc xắc: biểu đồ cột tổng 2…12 có hình gì? Vạch trắng là số lần kì vọng.', en: 'Two dice: what shape does the 2…12 histogram take? White ticks are the expected counts.' }, set: { exp: 'sum7', rate: 100 } }
    ],
    challenge: {
      prompt: function () { return { vi: 'Gieo hai xúc xắc cân đối. Tính xác suất để tổng số chấm bằng 7 (nhập phân số a/b hoặc số thập phân).', en: 'Roll two fair dice. Find the probability that the sum is 7 (enter a fraction a/b or a decimal).' }; },
      check: function (S, P, raw) { var v = raw.indexOf('/') > 0 ? raw.split('/').reduce(function (a, b) { return parseFloat(a) / parseFloat(b); }) : parseFloat(raw); return isFinite(v) && Math.abs(v - 1 / 6) < 0.0015; },
      hint: function () { return { vi: 'Đếm các cặp (x; y) với x + y = 7 trong 36 cặp.', en: 'Count the pairs (x; y) with x + y = 7 among all 36 pairs.' }; }
    }
  });
})();
