/* Statistics Explorer — kéo dữ liệu trên trục số, các số đặc trưng tính trực tiếp (Toán 10, chương Thống kê) */
(function () {
  var BASE = [2, 3, 3, 5, 6, 6, 6, 7, 8, 9, 10, 4];
  function sorted(a) { return a.slice().sort(function (x, y) { return x - y; }); }
  function median(a) { var n = a.length, m = n >> 1; return n % 2 ? a[m] : (a[m - 1] + a[m]) / 2; }
  // Tứ phân vị theo SGK Toán 10: Q2 là trung vị; Q1, Q3 là trung vị của nửa dưới / nửa trên (không tính Q2 khi n lẻ)
  function quart(a) { var n = a.length, h = n >> 1; return [median(a.slice(0, h)), median(a), median(a.slice(n % 2 ? h + 1 : h))]; }
  function stats(d) {
    var a = sorted(d), n = a.length, mean = a.reduce(function (s, x) { return s + x; }, 0) / n;
    var v = a.reduce(function (s, x) { return s + (x - mean) * (x - mean); }, 0) / n, q = quart(a);
    var cnt = {}, best = 0; a.forEach(function (x) { cnt[x] = (cnt[x] || 0) + 1; best = Math.max(best, cnt[x]); });
    var modes = Object.keys(cnt).filter(function (k) { return cnt[k] === best; }).map(Number);
    return { a: a, n: n, mean: mean, v: v, sd: Math.sqrt(v), q: q, range: a[n - 1] - a[0], iqr: q[2] - q[0], modes: best > 1 ? modes : [] };
  }
  function geo(W, H) { return { x0: 36, x1: W - 24, y: H * 0.42 }; }
  function X(G, v) { return G.x0 + v / 10 * (G.x1 - G.x0); }
  SimKit.define({
    id: 'statistics', aspect: 0.55,
    topic: { vi: 'Toán 10 · Các số đặc trưng của mẫu số liệu', en: 'Math · Summary statistics' },
    title: { vi: 'Khám phá Thống kê', en: 'Statistics Explorer' },
    desc: { vi: 'Mỗi chấm là một giá trị (thang 0–10). Kéo chấm theo chiều ngang: số trung bình, trung vị, tứ phân vị, mốt, phương sai, độ lệch chuẩn và biểu đồ hộp cập nhật ngay.', en: 'Each dot is one value (scale 0–10). Drag dots sideways: the mean, median, quartiles, mode, variance, standard deviation and box plot update instantly.' },
    params: [{ key: 'n', label: { vi: 'Cỡ mẫu n', en: 'Sample size n' }, min: 5, max: 12, step: 1, value: 9 }],
    objectives: [
      { vi: 'Tính số trung bình, trung vị, tứ phân vị và mốt.', en: 'Compute the mean, median, quartiles and mode.' },
      { vi: 'Thấy giá trị ngoại lai kéo số trung bình nhưng ít ảnh hưởng tới trung vị.', en: 'See that an outlier pulls the mean but barely moves the median.' },
      { vi: 'Hiểu phương sai và độ lệch chuẩn đo độ phân tán.', en: 'Understand variance and standard deviation as measures of spread.' }
    ],
    init: function (P) { return { d: BASE.slice(0, P.n), drag: -1 }; },
    pointer: {
      down: function (S, P, x, y, W, H) {
        var G = geo(W, H), best = -1, bd = 1e9, seen = {};
        S.d.forEach(function (v, i) { var k = seen[v] = (seen[v] || 0) + 1, px = X(G, v), py = G.y - 14 - (k - 1) * 16, dd = Math.hypot(x - px, y - py); if (dd < bd) { bd = dd; best = i; } });
        if (bd > 22) return false; S.drag = best; return true;
      },
      move: function (S, P, x, y, W, H) { var G = geo(W, H); S.d[S.drag] = Math.max(0, Math.min(10, Math.round((x - G.x0) / (G.x1 - G.x0) * 20) / 2)); },
      up: function (S) { S.drag = -1; }
    },
    draw: function (g, W, H, S) {
      var G = geo(W, H), st = stats(S.d), f = SimKit.fmt;
      g.strokeStyle = 'rgba(244,234,216,.5)'; g.lineWidth = 1; g.beginPath(); g.moveTo(G.x0, G.y); g.lineTo(G.x1, G.y); g.stroke();
      g.fillStyle = 'rgba(244,234,216,.6)'; g.font = '11px "JetBrains Mono", monospace';
      for (var t = 0; t <= 10; t++) { g.fillRect(X(G, t), G.y, 1, 5); g.fillText(t, X(G, t) - 3, G.y + 17); }
      var seen = {};
      S.d.forEach(function (v, i) { var k = seen[v] = (seen[v] || 0) + 1; g.fillStyle = i === S.drag ? '#f4ead8' : '#22d3ee'; g.beginPath(); g.arc(X(G, v), G.y - 14 - (k - 1) * 16, 6.5, 0, 7); g.fill(); });
      g.strokeStyle = '#ff7a1a'; g.lineWidth = 2; g.beginPath(); g.moveTo(X(G, st.mean), G.y - 110); g.lineTo(X(G, st.mean), G.y); g.stroke();
      g.fillStyle = '#ff7a1a'; g.fillText('x̄ = ' + f(st.mean, 2), X(G, st.mean) + 4, G.y - 100);
      var by = G.y + 46, bh = 26;
      g.strokeStyle = '#f4ead8'; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(X(G, st.a[0]), by + bh / 2); g.lineTo(X(G, st.q[0]), by + bh / 2); g.moveTo(X(G, st.q[2]), by + bh / 2); g.lineTo(X(G, st.a[st.n - 1]), by + bh / 2); g.stroke();
      g.fillStyle = 'rgba(34,211,238,.18)'; g.fillRect(X(G, st.q[0]), by, X(G, st.q[2]) - X(G, st.q[0]), bh); g.strokeRect(X(G, st.q[0]), by, X(G, st.q[2]) - X(G, st.q[0]), bh);
      g.beginPath(); g.moveTo(X(G, st.q[1]), by); g.lineTo(X(G, st.q[1]), by + bh); g.moveTo(X(G, st.a[0]), by + 6); g.lineTo(X(G, st.a[0]), by + bh - 6); g.moveTo(X(G, st.a[st.n - 1]), by + 6); g.lineTo(X(G, st.a[st.n - 1]), by + bh - 6); g.stroke();
      g.fillStyle = 'rgba(244,234,216,.7)';
      ['Q1', 'Q2', 'Q3'].forEach(function (l, i) { g.fillText(l, X(G, st.q[i]) - 8, by + bh + 14); });
    },
    measures: function (S) {
      var st = stats(S.d), f = SimKit.fmt;
      return [
        { label: { vi: 'Mẫu đã sắp xếp', en: 'Sorted sample' }, value: st.a.map(function (x) { return f(x, x % 1 ? 1 : 0); }).join('; ') },
        { label: { vi: 'Số trung bình x̄', en: 'Mean x̄' }, value: f(st.mean, 3) },
        { label: { vi: 'Trung vị Me = Q2', en: 'Median = Q2' }, value: f(st.q[1], 2) },
        { label: 'Q1 · Q3', value: f(st.q[0], 2) + ' · ' + f(st.q[2], 2) },
        { label: { vi: 'Khoảng tứ phân vị ΔQ', en: 'Interquartile range' }, value: f(st.iqr, 2) },
        { label: { vi: 'Khoảng biến thiên R', en: 'Range R' }, value: f(st.range, 2) },
        { label: { vi: 'Mốt', en: 'Mode' }, value: st.modes.length ? st.modes.join('; ') : EduLang.L({ vi: 'không có (mọi giá trị xuất hiện 1 lần)', en: 'none (all values appear once)' }) },
        { label: { vi: 'Phương sai s²', en: 'Variance s²' }, value: f(st.v, 3) },
        { label: { vi: 'Độ lệch chuẩn s', en: 'Standard deviation s' }, value: f(st.sd, 3) }
      ];
    },
    formulas: [
      { tex: '\\bar x=\\dfrac{x_1+x_2+\\dots+x_n}{n}', note: { vi: 'Số trung bình', en: 'Mean' } },
      { tex: 's^2=\\dfrac{1}{n}\\sum_{i=1}^{n}(x_i-\\bar x)^2,\\quad s=\\sqrt{s^2}', note: { vi: 'Phương sai và độ lệch chuẩn (theo SGK Toán 10)', en: 'Variance and standard deviation (Grade 10 convention, dividing by n)' } },
      { tex: '\\Delta_Q=Q_3-Q_1', note: { vi: 'Khoảng tứ phân vị', en: 'Interquartile range' } }
    ],
    explain: { vi: 'Trung vị là giá trị đứng giữa mẫu đã sắp xếp; Q1 và Q3 là trung vị của nửa dưới và nửa trên (khi n lẻ không tính Q2 vào hai nửa). Kéo một chấm ra xa (ví dụ về 10): x̄ dịch chuyển rõ còn trung vị gần như đứng yên — vì vậy với dữ liệu có giá trị bất thường, trung vị mô tả "điển hình" tốt hơn.', en: 'The median is the middle of the sorted sample; Q1 and Q3 are the medians of the lower and upper halves (for odd n, Q2 is left out of both halves). Drag one dot far away (e.g. to 10): x̄ moves noticeably while the median barely changes — so with outliers the median describes the "typical" value better.' },
    assumptions: [{ vi: 'Phương sai chia cho n như SGK Toán 10 (không phải n − 1).', en: 'Variance divides by n, as in the Grade 10 textbook (not n − 1).' }],
    guided: [
      { text: { vi: 'Đếm tay: với 9 giá trị, trung vị là giá trị thứ mấy?', en: 'Count by hand: with 9 values, which position is the median?' }, set: { n: 9 } },
      { text: { vi: 'Kéo giá trị lớn nhất về 10. Số trung bình hay trung vị thay đổi nhiều hơn?', en: 'Drag the largest value to 10. Which changes more — the mean or the median?' } },
      { text: { vi: 'Chuyển sang n = 10 (chẵn): trung vị là trung bình cộng của hai giá trị giữa.', en: 'Switch to n = 10 (even): the median is the average of the two middle values.' }, set: { n: 10 } }
    ],
    challenge: {
      prompt: function () { return { vi: 'Mẫu số liệu: 3; 5; 6; 6; 8; 9; 11. Tính phương sai s² (làm tròn 2 chữ số thập phân).', en: 'Data: 3; 5; 6; 6; 8; 9; 11. Find the variance s² (round to 2 decimal places).' }; },
      check: function (S, P, raw) { var d = [3, 5, 6, 6, 8, 9, 11], m = 48 / 7, v = d.reduce(function (s, x) { return s + (x - m) * (x - m); }, 0) / 7; return Math.abs(parseFloat(raw) - v) < 0.006; },
      hint: function () { return { vi: 'x̄ = 48/7. Dùng s² = (Σx²)/n − x̄².', en: 'x̄ = 48/7. Use s² = (Σx²)/n − x̄².' }; }
    }
  });
})();
