/* Percentage & Compound Interest Lab — lãi đơn vs lãi kép theo thời gian */
(function () {
  function simple(P, t) { return P.p0 * (1 + P.r / 100 * t); }
  function comp(P, t) { return P.p0 * Math.pow(1 + P.r / 100 / P.m, P.m * t); }
  SimKit.define({
    id: 'compound', h: 1 / 60, aspect: 0.5,
    topic: { vi: 'Toán · Phần trăm & lãi kép', en: 'Math · Percentages & compound interest' },
    title: { vi: 'Phòng thí nghiệm Lãi kép', en: 'Compound Interest Lab' },
    desc: { vi: 'Gửi một số tiền với lãi suất năm r%. So sánh lãi đơn (lãi không nhập gốc) và lãi kép (lãi nhập gốc m lần mỗi năm) khi thời gian trôi — mỗi giây là 1 năm.', en: 'Deposit an amount at an annual rate r%. Compare simple interest (interest never added to the principal) with compound interest (added m times a year) as time passes — each second is 1 year.' },
    params: [
      { key: 'p0', label: { vi: 'Số tiền gốc P (triệu đồng)', en: 'Principal P (million VND)' }, min: 10, max: 500, step: 10, value: 100 },
      { key: 'r', label: { vi: 'Lãi suất năm r', en: 'Annual rate r' }, min: 1, max: 15, step: 0.5, value: 6, unit: '%' },
      { key: 'm', type: 'select', label: { vi: 'Số kì nhập lãi mỗi năm m', en: 'Compounding periods per year m' }, value: 1, options: [{ value: 1, label: { vi: '1 (theo năm)', en: '1 (yearly)' } }, { value: 2, label: { vi: '2 (6 tháng)', en: '2 (half-yearly)' } }, { value: 4, label: { vi: '4 (quý)', en: '4 (quarterly)' } }, { value: 12, label: { vi: '12 (tháng)', en: '12 (monthly)' } }] },
      { key: 'years', label: { vi: 'Thời hạn (năm)', en: 'Term (years)' }, min: 1, max: 30, step: 1, value: 10 }
    ],
    objectives: [
      { vi: 'Lập công thức A = P(1 + r/m)^(m·t) và phân biệt với lãi đơn A = P(1 + r·t).', en: 'Build A = P(1 + r/m)^(m·t) and contrast it with simple interest A = P(1 + r·t).' },
      { vi: 'Thấy lãi đơn tăng tuyến tính còn lãi kép tăng theo cấp số nhân.', en: 'See that simple interest grows linearly while compound interest grows geometrically.' }
    ],
    init: function () { return { t: 0 }; },
    step: function (S, P, h) { S.t = Math.min(P.years, S.t + h); if (S.t >= P.years) S.halt = true; },
    draw: function (g, W, H, S, P) {
      var pl = 54, pb = 26, cw = W - pl - 16, ch = H - pb - 18, hi = comp(P, P.years) * 1.05, lo = P.p0 * 0.95, f = SimKit.fmt;
      var X = function (t) { return pl + t / P.years * cw; }, Y = function (v) { return 18 + (1 - (v - lo) / (hi - lo)) * ch; };
      g.strokeStyle = 'rgba(244,234,216,.3)'; g.strokeRect(pl, 18, cw, ch);
      g.fillStyle = 'rgba(244,234,216,.6)'; g.font = '11px "JetBrains Mono", monospace';
      g.fillText(f(hi, 0), 4, 26); g.fillText(f(lo, 0), 4, 18 + ch); g.fillText('0', pl, H - 8); g.fillText(P.years + (EduLang.mode === 'vi' ? ' năm' : ' yr'), pl + cw - 40, H - 8);
      [[simple, '#22d3ee'], [comp, '#ff7a1a']].forEach(function (k) {
        g.strokeStyle = k[1]; g.lineWidth = 2; g.beginPath();
        for (var i = 0; i <= 200; i++) { var t = S.t * i / 200; if (i) g.lineTo(X(t), Y(k[0](P, t))); else g.moveTo(X(t), Y(k[0](P, t))); } g.stroke();
        g.fillStyle = k[1]; g.beginPath(); g.arc(X(S.t), Y(k[0](P, S.t)), 4, 0, 7); g.fill();
      });
      g.fillStyle = '#22d3ee'; g.fillText(EduLang.L({ vi: 'lãi đơn', en: 'simple' }), pl + 8, 34); g.fillStyle = '#ff7a1a'; g.fillText(EduLang.L({ vi: 'lãi kép', en: 'compound' }), pl + 80, 34);
    },
    measures: function (S, P) {
      var f = SimKit.fmt, a = simple(P, S.t), b = comp(P, S.t), eff = Math.pow(1 + P.r / 100 / P.m, P.m) - 1;
      return [
        { label: { vi: 'Thời gian t', en: 'Time t' }, value: f(S.t, 2), unit: EduLang.L({ vi: 'năm', en: 'years' }) },
        { label: { vi: 'Lãi đơn A₁', en: 'Simple interest A₁' }, value: f(a, 3), unit: EduLang.L({ vi: 'triệu', en: 'million' }) },
        { label: { vi: 'Lãi kép A₂', en: 'Compound interest A₂' }, value: f(b, 3), unit: EduLang.L({ vi: 'triệu', en: 'million' }) },
        { label: 'A₂ − A₁', value: f(b - a, 3) },
        { label: { vi: 'Lãi suất thực mỗi năm', en: 'Effective annual rate' }, value: f(eff * 100, 3) + ' %' },
        { label: { vi: 'Thời gian để gấp đôi (lãi kép)', en: 'Doubling time (compound)' }, value: f(Math.log(2) / (P.m * Math.log(1 + P.r / 100 / P.m)), 2), unit: EduLang.L({ vi: 'năm', en: 'years' }) }
      ];
    },
    graph: { names: [{ vi: 'lãi đơn', en: 'simple' }, { vi: 'lãi kép', en: 'compound' }], colors: ['#22d3ee', '#ff7a1a'], every: 1 / 10, x: function (S) { return S.t; }, xLabel: { vi: 'năm', en: 'yr' }, y: function (S, P) { return [simple(P, S.t), comp(P, S.t)]; } },
    formulas: [
      { tex: 'A=P\\left(1+r\\,t\\right)', note: { vi: 'Lãi đơn', en: 'Simple interest' } },
      { tex: 'A=P\\left(1+\\dfrac{r}{m}\\right)^{m t}', note: { vi: 'Lãi kép, nhập lãi m lần/năm', en: 'Compound interest, m periods per year' } },
      { tex: 'P\\,(1+a\\%)(1-b\\%)\\ne P', note: { vi: 'Tăng a% rồi giảm b% không trở về giá cũ', en: 'Up a% then down b% does not return to the start' } }
    ],
    explain: { vi: 'Sau mỗi kì, lãi kép nhân số tiền với cùng một hệ số (1 + r/m), nên số tiền tạo thành cấp số nhân. Lãi đơn chỉ cộng thêm cùng một khoản P·r mỗi năm, nên tạo thành cấp số cộng. Nhập lãi càng nhiều lần mỗi năm thì lãi suất thực càng cao, nhưng mức tăng nhỏ dần.', en: 'Each period, compounding multiplies the balance by the same factor (1 + r/m), so the balances form a geometric sequence. Simple interest adds the same P·r each year, forming an arithmetic sequence. Compounding more often raises the effective rate, but by less and less.' },
    assumptions: [{ vi: 'Lãi suất không đổi, không rút hay gửi thêm, không tính thuế/phí.', en: 'Constant rate, no withdrawals or deposits, no taxes or fees.' }],
    guided: [
      { text: { vi: 'Gửi 100 triệu, 6%/năm, nhập lãi theo năm, 10 năm. Chạy và so sánh hai đường.', en: 'Deposit 100 million at 6%/year, yearly compounding, 10 years. Run and compare the curves.' }, set: { p0: 100, r: 6, m: 1, years: 10 } },
      { text: { vi: 'Đổi m = 12. Lãi suất thực tăng bao nhiêu?', en: 'Change m to 12. How much does the effective rate rise?' }, set: { m: 12 } },
      { text: { vi: 'Đặt 30 năm: khoảng cách giữa hai đường tăng thế nào?', en: 'Set 30 years: how does the gap between the curves grow?' }, set: { years: 30, m: 1 } }
    ],
    challenge: {
      prompt: function () { return { vi: 'Gửi 100 triệu đồng, lãi suất 6%/năm, lãi kép theo năm. Sau 3 năm nhận được bao nhiêu triệu đồng? (làm tròn 2 chữ số thập phân)', en: 'Deposit 100 million VND at 6% per year, compounded yearly. How many million VND after 3 years? (round to 2 decimal places)' }; },
      check: function (S, P, raw) { return Math.abs(parseFloat(raw) - 119.1016) < 0.006; },
      hint: function () { return { vi: '100 · 1,06³', en: '100 · 1.06³' }; }
    }
  });
})();
