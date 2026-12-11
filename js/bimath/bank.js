/* =====================================================================
   Bilingual Math Challenge — ngân hàng câu hỏi gốc theo mẫu (Toán 10)
   Mỗi mẫu sinh tham số ngẫu nhiên theo seed rồi TÍNH đáp án từ tham số,
   nên đáp án luôn đúng với đề. Không sao chép đề có bản quyền.
   Mỗi câu gắn một chủ đề trong chương trình (SYLLABUS) — trang chỉ sinh
   câu từ những chủ đề người học đánh dấu "Đã học".
   ===================================================================== */
(function () {
  'use strict';
  // ---------- chương trình Toán 10 (theo thứ tự SGK hiện hành) ----------
  var SYLLABUS = [
    { id: 'sets', grade: 10, def: 'learned', n: { vi: 'Mệnh đề & tập hợp', en: 'Propositions & sets' } },
    { id: 'ineq', grade: 10, def: 'learned', n: { vi: 'Bất phương trình bậc nhất hai ẩn', en: 'Linear inequalities in two variables' } },
    { id: 'trig', grade: 10, def: 'learned', n: { vi: 'Giá trị lượng giác của góc 0°–180°', en: 'Trigonometric values of angles 0°–180°' } },
    { id: 'tri', grade: 10, def: 'learned', n: { vi: 'Hệ thức lượng trong tam giác', en: 'Solving triangles (laws of sines & cosines)' } },
    { id: 'vec', grade: 10, def: 'learned', n: { vi: 'Vectơ & toạ độ vectơ', en: 'Vectors & coordinates' } },
    { id: 'stat', grade: 10, def: 'learned', n: { vi: 'Thống kê: số đặc trưng', en: 'Statistics: summary measures' } },
    { id: 'pct', grade: 9, def: 'learned', n: { vi: 'Phần trăm, giảm giá, lãi suất', en: 'Percentages, discounts, interest' } },
    { id: 'pow', grade: 9, def: 'learned', n: { vi: 'Luỹ thừa & căn bậc hai', en: 'Exponents & square roots' } },
    { id: 'rtri', grade: 9, def: 'learned', n: { vi: 'Tỉ số lượng giác góc nhọn (góc nâng, góc hạ, bóng)', en: 'Right-triangle trig (elevation, depression, shadows)' } },
    { id: 'quad', grade: 10, def: 'current', n: { vi: 'Hàm số bậc hai & tam thức bậc hai', en: 'Quadratic functions & trinomials' } },
    { id: 'comb', grade: 10, def: 'notyet', n: { vi: 'Đại số tổ hợp', en: 'Combinatorics' } },
    { id: 'prob', grade: 10, def: 'notyet', n: { vi: 'Xác suất cổ điển', en: 'Classical probability' } },
    { id: 'line', grade: 10, def: 'notyet', n: { vi: 'Phương trình đường thẳng, đường tròn', en: 'Equations of lines & circles' } },
    { id: 'expo', grade: 11, def: 'advanced', n: { vi: 'Hàm số mũ & logarit', en: 'Exponential & logarithmic functions' } }
  ];

  // ---------- tiện ích ----------
  function rng(seed) { var a = seed >>> 0 || 1; return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function ri(R, a, b) { return a + Math.floor(R() * (b - a + 1)); }
  function pick(R, arr) { return arr[Math.floor(R() * arr.length)]; }
  function shuffle(R, arr) { for (var i = arr.length - 1; i > 0; i--) { var j = Math.floor(R() * (i + 1)); var t = arr[i]; arr[i] = arr[j]; arr[j] = t; } return arr; }
  function round(x, d) { var k = Math.pow(10, d); return Math.round(x * k) / k; }
  function nE(x, d) { var s = d == null ? String(x) : round(x, d).toFixed(d).replace(/\.?0+$/, ''); return s.replace('-', '−'); }
  function nV(x, d) { return nE(x, d).replace('.', ','); }
  function nTh(x) { return { en: Math.round(x).toLocaleString('en-US'), vi: Math.round(x).toLocaleString('vi-VN') }; } // phân cách hàng nghìn
  var D2R = Math.PI / 180;
  // tạo trắc nghiệm 4 lựa chọn từ đáp án đúng + các phương án nhiễu có lí do
  function mc(R, right, wrongs, fmt) {
    var seen = {}, opts = [right].concat(wrongs).filter(function (v) { var k = fmt(v).en; if (seen[k]) return false; seen[k] = 1; return true; }).slice(0, 4);
    var k = 2; while (opts.length < 4) { var v = typeof right === 'number' ? right + k * (k % 2 ? 1 : -1) : right; k++; if (!seen[fmt(v).en]) { seen[fmt(v).en] = 1; opts.push(v); } }
    var order = shuffle(R, [0, 1, 2, 3]);
    return { choices: order.map(function (i) { return fmt(opts[i]); }), answer: order.indexOf(0) };
  }
  function num(d) { return function (v) { return { en: '\\(' + nE(v, d) + '\\)', vi: '\\(' + nV(v, d).replace(',', '{,}') + '\\)' }; }; }

  // ---------- mẫu câu hỏi ----------
  // type: mc (trắc nghiệm) · tf (đúng/sai 4 ý) · sa (trả lời ngắn, nhập số) · fr (tự luận, có đáp án mẫu)
  var T = [];
  function def(o) { T.push(o); }

  // 1. Phần trăm thay đổi liên tiếp
  def({ id: 'pct-chain', topic: 'pct', type: 'mc', skill: { vi: 'Tăng rồi giảm theo phần trăm', en: 'Successive percentage change' }, sim: 'compound',
    make: function (R) {
      var p = pick(R, [10, 20, 25, 30, 40, 50]), q = pick(R, [10, 20, 25, 30, 40, 50]), net = round(((1 + p / 100) * (1 - q / 100) - 1) * 100, 2);
      var c = mc(R, net, [p - q, -(p + q) / 2 === net ? q - p : 0, round(p - q - p * q / 100 * -1, 2)], function (v) { return { en: (v >= 0 ? 'an increase of ' : 'a decrease of ') + nE(Math.abs(v), 2) + '%', vi: (v >= 0 ? 'tăng ' : 'giảm ') + nV(Math.abs(v), 2) + '%' }; });
      return { c: c, stem: { en: 'The price of a book rises by \\(' + p + '\\%\\) and later falls by \\(' + q + '\\%\\). Compared with the original price, the final price shows', vi: 'Giá một cuốn sách tăng \\(' + p + '\\%\\) rồi sau đó giảm \\(' + q + '\\%\\). So với giá ban đầu, giá cuối cùng' },
        explain: { en: 'Multiply the factors: \\(' + nE(1 + p / 100) + '\\times' + nE(1 - q / 100) + '=' + nE((1 + p / 100) * (1 - q / 100), 4) + '\\), so the change is \\(' + nE(net, 2) + '\\%\\). Percentages applied in sequence do not simply add.', vi: 'Nhân các hệ số: \\(' + nV(1 + p / 100).replace(',', '{,}') + '\\times' + nV(1 - q / 100).replace(',', '{,}') + '=' + nV((1 + p / 100) * (1 - q / 100), 4).replace(',', '{,}') + '\\), nên thay đổi \\(' + nV(net, 2).replace(',', '{,}') + '\\%\\). Phần trăm áp dụng nối tiếp không cộng trực tiếp được.' } };
    } });

  // 2. Hai lần giảm giá → giảm giá tương đương
  def({ id: 'discount-2', topic: 'pct', type: 'sa', skill: { vi: 'Giảm giá liên tiếp', en: 'Successive discounts' }, sim: 'compound',
    make: function (R) {
      var a = pick(R, [10, 15, 20, 25, 30]), b = pick(R, [5, 10, 20, 25]), eq = round(100 - (100 - a) * (100 - b) / 100, 2);
      return { ans: eq, tol: 0.01, unit: '%', stem: { en: 'A shop gives a \\(' + a + '\\%\\) discount, then an extra \\(' + b + '\\%\\) off the reduced price. What single discount, in percent, has the same effect?', vi: 'Một cửa hàng giảm giá \\(' + a + '\\%\\), sau đó giảm thêm \\(' + b + '\\%\\) trên giá đã giảm. Một lần giảm giá duy nhất bao nhiêu phần trăm cho cùng kết quả?' },
        explain: { en: 'You pay \\(' + nE(1 - a / 100) + '\\times' + nE(1 - b / 100) + '=' + nE((1 - a / 100) * (1 - b / 100), 4) + '\\) of the price, so the discount is \\(' + nE(eq, 2) + '\\%\\) (not \\(' + (a + b) + '\\%\\)).', vi: 'Bạn trả \\(' + nV(1 - a / 100).replace(',', '{,}') + '\\times' + nV(1 - b / 100).replace(',', '{,}') + '=' + nV((1 - a / 100) * (1 - b / 100), 4).replace(',', '{,}') + '\\) giá gốc, nên mức giảm là \\(' + nV(eq, 2).replace(',', '{,}') + '\\%\\) (không phải \\(' + (a + b) + '\\%\\)).' } };
    } });

  // 3. Lãi kép
  def({ id: 'compound', topic: 'pct', type: 'sa', skill: { vi: 'Lãi kép', en: 'Compound interest' }, sim: 'compound',
    make: function (R) {
      var P = pick(R, [10, 20, 50, 100]), r = pick(R, [5, 6, 7, 8]), n = ri(R, 2, 4), A = round(P * Math.pow(1 + r / 100, n), 2);
      return { ans: A, tol: 0.011, unit: { en: 'million VND', vi: 'triệu đồng' }, stem: { en: 'Lan deposits \\(' + P + '\\) million VND at \\(' + r + '\\%\\) per year, compounded yearly, and withdraws nothing. How much is in the account after \\(' + n + '\\) years? Round to 2 decimal places (million VND).', vi: 'Lan gửi \\(' + P + '\\) triệu đồng với lãi suất \\(' + r + '\\%\\)/năm, lãi nhập gốc mỗi năm và không rút tiền. Sau \\(' + n + '\\) năm tài khoản có bao nhiêu triệu đồng? Làm tròn đến hàng phần trăm.' },
        explain: { en: '\\(A=P(1+r)^n=' + P + '\\cdot ' + nE(1 + r / 100) + '^{' + n + '}\\approx ' + nE(A, 2) + '\\).', vi: '\\(A=P(1+r)^n=' + P + '\\cdot ' + nV(1 + r / 100).replace(',', '{,}') + '^{' + n + '}\\approx ' + nV(A, 2).replace(',', '{,}') + '\\).' } };
    } });

  // 4. Luỹ thừa cơ số 2
  def({ id: 'pow2', topic: 'pow', type: 'sa', skill: { vi: 'Quy về cùng cơ số', en: 'Same-base exponents' },
    make: function (R) {
      var a = ri(R, 2, 6), b = ri(R, 1, 4), c = ri(R, 1, 3), k = a + 2 * b - 3 * c;
      return { ans: k, tol: 0, stem: { en: 'Write \\(\\dfrac{2^{' + a + '}\\cdot 4^{' + b + '}}{8^{' + c + '}}\\) as \\(2^k\\). What is \\(k\\)?', vi: 'Viết \\(\\dfrac{2^{' + a + '}\\cdot 4^{' + b + '}}{8^{' + c + '}}\\) dưới dạng \\(2^k\\). Tìm \\(k\\).' },
        explain: { en: '\\(4^{' + b + '}=2^{' + 2 * b + '}\\), \\(8^{' + c + '}=2^{' + 3 * c + '}\\), so \\(k=' + a + '+' + 2 * b + '-' + 3 * c + '=' + k + '\\).', vi: '\\(4^{' + b + '}=2^{' + 2 * b + '}\\), \\(8^{' + c + '}=2^{' + 3 * c + '}\\), nên \\(k=' + a + '+' + 2 * b + '-' + 3 * c + '=' + k + '\\).' } };
    } });

  // 5. Rút gọn căn
  def({ id: 'radical', topic: 'pow', type: 'mc', skill: { vi: 'Rút gọn căn bậc hai', en: 'Simplifying square roots' },
    make: function (R) {
      var b = pick(R, [2, 3, 5]), m = ri(R, 2, 4), n = ri(R, 2, 5), p = ri(R, 1, 3), coef = m + n - p;
      var A = m * m * b, B = n * n * b, C = p * p * b;
      var c = mc(R, coef, [m + n + p, coef + 1, m * n - p], function (v) { return { en: '\\(' + (v === 1 ? '' : v) + '\\sqrt{' + b + '}\\)', vi: '\\(' + (v === 1 ? '' : v) + '\\sqrt{' + b + '}\\)' }; });
      return { c: c, stem: { en: 'Simplify \\(\\sqrt{' + A + '}+\\sqrt{' + B + '}-\\sqrt{' + C + '}\\).', vi: 'Rút gọn \\(\\sqrt{' + A + '}+\\sqrt{' + B + '}-\\sqrt{' + C + '}\\).' },
        explain: { en: '\\(\\sqrt{' + A + '}=' + m + '\\sqrt{' + b + '}\\), \\(\\sqrt{' + B + '}=' + n + '\\sqrt{' + b + '}\\), \\(\\sqrt{' + C + '}=' + (p === 1 ? '' : p) + '\\sqrt{' + b + '}\\); total \\(' + coef + '\\sqrt{' + b + '}\\).', vi: '\\(\\sqrt{' + A + '}=' + m + '\\sqrt{' + b + '}\\), \\(\\sqrt{' + B + '}=' + n + '\\sqrt{' + b + '}\\), \\(\\sqrt{' + C + '}=' + (p === 1 ? '' : p) + '\\sqrt{' + b + '}\\); tổng \\(' + coef + '\\sqrt{' + b + '}\\).' } };
    } });

  // 6. Đọc dữ liệu — số trung bình
  def({ id: 'data-mean', topic: 'stat', type: 'sa', skill: { vi: 'Đọc bảng tần số, tính trung bình', en: 'Mean from a frequency table' }, sim: 'statistics',
    make: function (R) {
      var xs = [5, 6, 7, 8, 9, 10], fs = xs.map(function () { return ri(R, 1, 6); }), N = fs.reduce(function (s, f) { return s + f; }, 0), S = xs.reduce(function (s, x, i) { return s + x * fs[i]; }, 0), mean = round(S / N, 2);
      var tbl = '\\(\\begin{array}{c|cccccc}\\text{' + '{SCORE}' + '}&' + xs.join('&') + '\\\\\\hline \\text{' + '{FREQ}' + '}&' + fs.join('&') + '\\end{array}\\)';
      return { ans: mean, tol: 0.011, stem: { en: 'Test scores of a class: ' + tbl.replace('{SCORE}', 'Score').replace('{FREQ}', 'Students') + '<br>Find the mean score (2 decimal places).', vi: 'Điểm kiểm tra của một lớp: ' + tbl.replace('{SCORE}', 'Điểm').replace('{FREQ}', 'Số HS') + '<br>Tính điểm trung bình (làm tròn 2 chữ số thập phân).' },
        explain: { en: '\\(\\bar x=\\dfrac{' + S + '}{' + N + '}\\approx ' + nE(mean, 2) + '\\).', vi: '\\(\\bar x=\\dfrac{' + S + '}{' + N + '}\\approx ' + nV(mean, 2).replace(',', '{,}') + '\\).' } };
    } });

  // 7. Đúng / sai về một mẫu số liệu
  def({ id: 'data-tf', topic: 'stat', type: 'tf', skill: { vi: 'Số đặc trưng của mẫu số liệu', en: 'Summary statistics of a sample' }, sim: 'statistics',
    make: function (R) {
      var d = []; for (var i = 0; i < 7; i++) d.push(ri(R, 1, 12)); d.sort(function (a, b) { return a - b; });
      var mean = d.reduce(function (s, x) { return s + x; }, 0) / 7, med = d[3], range = d[6] - d[0], fake = med + pick(R, [-1, 1]), fakeR = range + 1;
      var s = shuffle(R, [
        { en: 'The median is \\(' + med + '\\).', vi: 'Trung vị bằng \\(' + med + '\\).', v: true },
        { en: 'The range is \\(' + (R() < 0.5 ? range : fakeR) + '\\).', vi: '', v: null },
        { en: 'The mean is greater than the median.', vi: 'Số trung bình lớn hơn trung vị.', v: mean > med },
        { en: 'The median is \\(' + fake + '\\).', vi: 'Trung vị bằng \\(' + fake + '\\).', v: false }
      ]);
      s.forEach(function (x) { if (x.v === null) { var val = +x.en.match(/\\\((\d+)\\\)/)[1]; x.v = val === range; x.vi = 'Khoảng biến thiên bằng \\(' + val + '\\).'; } });
      return { st: s, stem: { en: 'Data: \\(' + d.join(',\\ ') + '\\). Decide whether each statement is true or false.', vi: 'Mẫu số liệu: \\(' + d.join(';\\ ') + '\\). Mỗi khẳng định sau đúng hay sai?' },
        explain: { en: 'Sorted data has 7 values, so the median is the 4th: \\(' + med + '\\). Range \\(=' + d[6] + '-' + d[0] + '=' + range + '\\). Mean \\(=' + nE(mean, 2) + '\\).', vi: 'Dãy đã sắp xếp có 7 số, trung vị là số thứ 4: \\(' + med + '\\). Khoảng biến thiên \\(=' + d[6] + '-' + d[0] + '=' + range + '\\). Trung bình \\(\\approx' + nV(mean, 2).replace(',', '{,}') + '\\).' } };
    } });

  // 8. Phóng to hình chữ nhật
  def({ id: 'rect-scale', topic: 'pct', type: 'sa', skill: { vi: 'Đổi kích thước, diện tích thay đổi bao nhiêu %', en: 'Rectangle scaling and area change' },
    make: function (R) {
      var a = pick(R, [10, 20, 25, 30, 50]), b = pick(R, [10, 20, 25, 40]), ch = round(((1 + a / 100) * (1 - b / 100) - 1) * 100, 2);
      return { ans: ch, tol: 0.01, unit: '%', stem: { en: 'A rectangle’s length is increased by \\(' + a + '\\%\\) and its width is decreased by \\(' + b + '\\%\\). By what percent does its area change? (Use a negative number for a decrease.)', vi: 'Chiều dài hình chữ nhật tăng \\(' + a + '\\%\\), chiều rộng giảm \\(' + b + '\\%\\). Diện tích thay đổi bao nhiêu phần trăm? (Ghi số âm nếu giảm.)' },
        explain: { en: 'New area \\(=' + nE(1 + a / 100) + '\\times' + nE(1 - b / 100) + '=' + nE((1 + a / 100) * (1 - b / 100), 4) + '\\) times the old one → \\(' + nE(ch, 2) + '\\%\\).', vi: 'Diện tích mới \\(=' + nV(1 + a / 100).replace(',', '{,}') + '\\times' + nV(1 - b / 100).replace(',', '{,}') + '=' + nV((1 + a / 100) * (1 - b / 100), 4).replace(',', '{,}') + '\\) lần diện tích cũ → \\(' + nV(ch, 2).replace(',', '{,}') + '\\%\\).' } };
    } });

  // 9. Góc nâng
  def({ id: 'elevation', topic: 'rtri', type: 'sa', skill: { vi: 'Góc nâng — chiều cao', en: 'Angle of elevation — height' }, sim: 'trig-circle',
    make: function (R) {
      var d = pick(R, [20, 25, 30, 40, 50]), a = pick(R, [25, 30, 35, 40, 50, 55]), e = pick(R, [1.5, 1.6]), h = round(d * Math.tan(a * D2R) + e, 1);
      return { ans: h, tol: 0.051, unit: 'm', stem: { en: 'Standing \\(' + d + '\\) m from the foot of a tree, a student sees its top at an angle of elevation of \\(' + a + '^\\circ\\). Her eyes are \\(' + nE(e) + '\\) m above the ground. How tall is the tree? Round to 0.1 m.', vi: 'Một học sinh đứng cách gốc cây \\(' + d + '\\) m, nhìn ngọn cây với góc nâng \\(' + a + '^\\circ\\). Mắt bạn cách mặt đất \\(' + nV(e).replace(',', '{,}') + '\\) m. Cây cao bao nhiêu mét? Làm tròn đến 0,1 m.' },
        explain: { en: 'Height above eye level \\(=' + d + '\\tan' + a + '^\\circ\\approx' + nE(d * Math.tan(a * D2R), 2) + '\\); add \\(' + nE(e) + '\\) → \\(' + nE(h, 1) + '\\) m.', vi: 'Phần cao hơn tầm mắt \\(=' + d + '\\tan' + a + '^\\circ\\approx' + nV(d * Math.tan(a * D2R), 2).replace(',', '{,}') + '\\); cộng \\(' + nV(e).replace(',', '{,}') + '\\) → \\(' + nV(h, 1).replace(',', '{,}') + '\\) m.' } };
    } });

  // 10. Góc hạ
  def({ id: 'depression', topic: 'rtri', type: 'sa', skill: { vi: 'Góc hạ — khoảng cách', en: 'Angle of depression — distance' }, sim: 'trig-circle',
    make: function (R) {
      var h = pick(R, [30, 40, 45, 60, 80]), b = pick(R, [20, 25, 30, 35, 40]), x = round(h / Math.tan(b * D2R), 1);
      return { ans: x, tol: 0.051, unit: 'm', stem: { en: 'From the top of a lighthouse \\(' + h + '\\) m high, the angle of depression to a boat is \\(' + b + '^\\circ\\). How far is the boat from the foot of the lighthouse? Round to 0.1 m.', vi: 'Từ đỉnh một ngọn hải đăng cao \\(' + h + '\\) m, góc hạ nhìn xuống một chiếc thuyền là \\(' + b + '^\\circ\\). Thuyền cách chân hải đăng bao nhiêu mét? Làm tròn đến 0,1 m.' },
        explain: { en: 'The angle of depression equals the angle of elevation from the boat (alternate angles). \\(x=\\dfrac{' + h + '}{\\tan' + b + '^\\circ}\\approx' + nE(x, 1) + '\\) m.', vi: 'Góc hạ bằng góc nâng nhìn từ thuyền (so le trong). \\(x=\\dfrac{' + h + '}{\\tan' + b + '^\\circ}\\approx' + nV(x, 1).replace(',', '{,}') + '\\) m.' } };
    } });

  // 11. Bóng nắng
  def({ id: 'shadow', topic: 'rtri', type: 'mc', skill: { vi: 'Bóng của vật dưới nắng', en: 'Shadow length' }, sim: 'trig-circle',
    make: function (R) {
      var h = pick(R, [3, 4, 5, 6, 8]), a = pick(R, [30, 45, 60]), s = h / Math.tan(a * D2R), exact = { 30: h + '\\sqrt3', 45: String(h), 60: (h % 3 === 0 ? (h / 3 === 1 ? '' : h / 3) + '\\sqrt3' : '\\dfrac{' + h + '\\sqrt3}{3}') }[a];
      var f = function (v) { return { en: '\\(\\approx ' + nE(v, 2) + '\\) m', vi: '\\(\\approx ' + nV(v, 2).replace(',', '{,}') + '\\) m' }; };
      var c = mc(R, round(s, 2), [round(h * Math.tan(a * D2R), 2), round(h * Math.cos(a * D2R), 2), round(h * Math.sin(a * D2R), 2)], f);
      return { c: c, stem: { en: 'A flagpole \\(' + h + '\\) m tall stands on level ground. When the sun is \\(' + a + '^\\circ\\) above the horizon, how long is its shadow?', vi: 'Một cột cờ cao \\(' + h + '\\) m dựng trên mặt đất phẳng. Khi tia nắng hợp với mặt đất góc \\(' + a + '^\\circ\\), bóng cột cờ dài bao nhiêu?' },
        explain: { en: '\\(\\tan' + a + '^\\circ=\\dfrac{' + h + '}{s}\\Rightarrow s=\\dfrac{' + h + '}{\\tan' + a + '^\\circ}=' + exact + '\\approx' + nE(s, 2) + '\\) m. Watch out: multiplying by tan instead of dividing gives a distractor.', vi: '\\(\\tan' + a + '^\\circ=\\dfrac{' + h + '}{s}\\Rightarrow s=\\dfrac{' + h + '}{\\tan' + a + '^\\circ}=' + exact + '\\approx' + nV(s, 2).replace(',', '{,}') + '\\) m. Bẫy: nhân với tan thay vì chia.' } };
    } });

  // 12. Định lí côsin
  def({ id: 'cosine-law', topic: 'tri', type: 'sa', skill: { vi: 'Định lí côsin — tìm cạnh', en: 'Law of cosines — find a side' }, sim: 'triangle',
    make: function (R) {
      var b = ri(R, 4, 12), c = ri(R, 4, 12), A = pick(R, [30, 45, 60, 120, 135, 150]), a2 = b * b + c * c - 2 * b * c * Math.cos(A * D2R), a = round(Math.sqrt(a2), 2);
      return { ans: a, tol: 0.011, stem: { en: 'In triangle \\(ABC\\), \\(AB=' + c + '\\), \\(AC=' + b + '\\) and \\(\\widehat{A}=' + A + '^\\circ\\). Find \\(BC\\), rounded to 2 decimal places.', vi: 'Tam giác \\(ABC\\) có \\(AB=' + c + '\\), \\(AC=' + b + '\\), \\(\\widehat{A}=' + A + '^\\circ\\). Tính \\(BC\\) (làm tròn 2 chữ số thập phân).' },
        explain: { en: '\\(BC^2=' + b + '^2+' + c + '^2-2\\cdot' + b + '\\cdot' + c + '\\cos' + A + '^\\circ\\approx' + nE(a2, 3) + '\\), so \\(BC\\approx' + nE(a, 2) + '\\).' + (A > 90 ? ' Since \\(\\cos' + A + '^\\circ<0\\), the last term is added.' : ''), vi: '\\(BC^2=' + b + '^2+' + c + '^2-2\\cdot' + b + '\\cdot' + c + '\\cos' + A + '^\\circ\\approx' + nV(a2, 3).replace(',', '{,}') + '\\), nên \\(BC\\approx' + nV(a, 2).replace(',', '{,}') + '\\).' + (A > 90 ? ' Vì \\(\\cos' + A + '^\\circ<0\\) nên số hạng cuối thành cộng.' : '') } };
    } });

  // 13. Diện tích tam giác
  def({ id: 'tri-area', topic: 'tri', type: 'mc', skill: { vi: 'Diện tích \\(S=\\tfrac12bc\\sin A\\)', en: 'Area \\(S=\\tfrac12bc\\sin A\\)' }, sim: 'triangle',
    make: function (R) {
      var b = ri(R, 3, 10), c = ri(R, 3, 10), A = pick(R, [30, 150, 90]), S = round(0.5 * b * c * Math.sin(A * D2R), 2);
      var c4 = mc(R, S, [round(b * c * Math.sin(A * D2R), 2), round(0.5 * b * c * Math.abs(Math.cos(A * D2R)), 2), round(0.5 * b * c, 2) === S ? S + 1 : round(0.5 * b * c, 2)], num(2));
      return { c: c4, stem: { en: 'Triangle \\(ABC\\) has \\(AB=' + c + '\\), \\(AC=' + b + '\\) and \\(\\widehat{A}=' + A + '^\\circ\\). Its area is', vi: 'Tam giác \\(ABC\\) có \\(AB=' + c + '\\), \\(AC=' + b + '\\), \\(\\widehat{A}=' + A + '^\\circ\\). Diện tích tam giác bằng' },
        explain: { en: '\\(S=\\tfrac12\\cdot' + b + '\\cdot' + c + '\\cdot\\sin' + A + '^\\circ=' + nE(S, 2) + '\\). Note \\(\\sin' + A + '^\\circ=' + nE(Math.sin(A * D2R), 2) + '\\).', vi: '\\(S=\\tfrac12\\cdot' + b + '\\cdot' + c + '\\cdot\\sin' + A + '^\\circ=' + nV(S, 2).replace(',', '{,}') + '\\). Lưu ý \\(\\sin' + A + '^\\circ=' + nV(Math.sin(A * D2R), 2).replace(',', '{,}') + '\\).' } };
    } });

  // 14. Đúng/sai giá trị lượng giác
  def({ id: 'trig-tf', topic: 'trig', type: 'tf', skill: { vi: 'Giá trị lượng giác góc đặc biệt', en: 'Trig values of special angles' }, sim: 'trig-circle',
    make: function (R) {
      var a = pick(R, [30, 45, 60]), b = 180 - a;
      var bank = [
        { en: '\\(\\sin' + b + '^\\circ=\\sin' + a + '^\\circ\\)', vi: '\\(\\sin' + b + '^\\circ=\\sin' + a + '^\\circ\\)', v: true },
        { en: '\\(\\cos' + b + '^\\circ=\\cos' + a + '^\\circ\\)', vi: '\\(\\cos' + b + '^\\circ=\\cos' + a + '^\\circ\\)', v: false },
        { en: '\\(\\tan' + b + '^\\circ<0\\)', vi: '\\(\\tan' + b + '^\\circ<0\\)', v: true },
        { en: '\\(\\sin^2' + a + '^\\circ+\\cos^2' + b + '^\\circ=1\\)', vi: '\\(\\sin^2' + a + '^\\circ+\\cos^2' + b + '^\\circ=1\\)', v: true },
        { en: '\\(\\cos 90^\\circ=1\\)', vi: '\\(\\cos 90^\\circ=1\\)', v: false },
        { en: '\\(\\sin' + a + '^\\circ>\\sin 90^\\circ\\)', vi: '\\(\\sin' + a + '^\\circ>\\sin 90^\\circ\\)', v: false }
      ];
      return { st: shuffle(R, bank).slice(0, 4), stem: { en: 'For each statement, decide true or false.', vi: 'Mỗi khẳng định sau đúng hay sai?' },
        explain: { en: 'Supplementary angles: \\(\\sin(180^\\circ-\\alpha)=\\sin\\alpha\\), \\(\\cos(180^\\circ-\\alpha)=-\\cos\\alpha\\), \\(\\tan(180^\\circ-\\alpha)=-\\tan\\alpha\\). \\(\\cos^2' + b + '^\\circ=\\cos^2' + a + '^\\circ\\) so the identity still holds; \\(\\sin\\le1=\\sin90^\\circ\\).', vi: 'Hai góc bù nhau: \\(\\sin(180^\\circ-\\alpha)=\\sin\\alpha\\), \\(\\cos(180^\\circ-\\alpha)=-\\cos\\alpha\\), \\(\\tan(180^\\circ-\\alpha)=-\\tan\\alpha\\). \\(\\cos^2' + b + '^\\circ=\\cos^2' + a + '^\\circ\\) nên đẳng thức vẫn đúng; \\(\\sin\\le1=\\sin90^\\circ\\).' } };
    } });

  // 15. Điểm thuộc miền nghiệm — đúng/sai
  def({ id: 'ineq-tf', topic: 'ineq', type: 'tf', skill: { vi: 'Điểm thuộc miền nghiệm', en: 'Points in a solution region' }, sim: 'inequality',
    make: function (R) {
      var a = ri(R, 1, 4), b = ri(R, 1, 4), c = ri(R, 4, 12), pts = [[0, 0], [ri(R, 1, 4), ri(R, 1, 4)], [ri(R, 2, 6), ri(R, 0, 5)], [-ri(R, 1, 3), ri(R, 1, 4)]];
      var st = pts.map(function (p) { var v = a * p[0] + b * p[1] <= c; return { en: 'Point \\((' + p[0] + ';' + p[1] + ')\\) is a solution.', vi: 'Điểm \\((' + p[0] + ';' + p[1] + ')\\) thuộc miền nghiệm.', v: v }; });
      return { st: st, stem: { en: 'Consider the inequality \\(' + a + 'x+' + b + 'y\\le' + c + '\\).', vi: 'Xét bất phương trình \\(' + a + 'x+' + b + 'y\\le' + c + '\\).' },
        explain: { en: 'Substitute each point: ' + pts.map(function (p) { return '\\(' + (a * p[0] + b * p[1]) + (a * p[0] + b * p[1] <= c ? '\\le' : '>') + c + '\\)'; }).join(', ') + '.', vi: 'Thay toạ độ từng điểm: ' + pts.map(function (p) { return '\\(' + (a * p[0] + b * p[1]) + (a * p[0] + b * p[1] <= c ? '\\le' : '>') + c + '\\)'; }).join(', ') + '.' } };
    } });

  // 16. Độ dài vectơ tổng
  def({ id: 'vec-len', topic: 'vec', type: 'sa', skill: { vi: 'Toạ độ & độ dài vectơ', en: 'Vector coordinates & length' }, sim: 'vector-lab',
    make: function (R) {
      var p = [[3, 4], [6, 8], [5, 12], [8, 6], [0, 5]][ri(R, 0, 4)], u = [ri(R, -4, 4), ri(R, -4, 4)], v = [p[0] - u[0], p[1] - u[1]], L = Math.hypot(p[0], p[1]);
      return { ans: L, tol: 0, stem: { en: 'Given \\(\\vec u=(' + u[0] + ';' + u[1] + ')\\) and \\(\\vec v=(' + v[0] + ';' + v[1] + ')\\), find \\(|\\vec u+\\vec v|\\).', vi: 'Cho \\(\\vec u=(' + u[0] + ';' + u[1] + ')\\) và \\(\\vec v=(' + v[0] + ';' + v[1] + ')\\). Tính \\(|\\vec u+\\vec v|\\).' },
        explain: { en: '\\(\\vec u+\\vec v=(' + p[0] + ';' + p[1] + ')\\), length \\(\\sqrt{' + p[0] + '^2+' + p[1] + '^2}=' + L + '\\).', vi: '\\(\\vec u+\\vec v=(' + p[0] + ';' + p[1] + ')\\), độ dài \\(\\sqrt{' + p[0] + '^2+' + p[1] + '^2}=' + L + '\\).' } };
    } });

  // 17. Tập hợp — bao hàm loại trừ
  def({ id: 'sets-union', topic: 'sets', type: 'sa', skill: { vi: 'Số phần tử của hợp hai tập', en: 'Size of a union of two sets' },
    make: function (R) {
      var both = ri(R, 3, 9), m = both + ri(R, 5, 15), p = both + ri(R, 4, 12), none = ri(R, 2, 6), tot = m + p - both + none;
      return { ans: none, tol: 0, stem: { en: 'In a class of \\(' + tot + '\\) students, \\(' + m + '\\) like Maths, \\(' + p + '\\) like Physics and \\(' + both + '\\) like both. How many students like neither subject?', vi: 'Lớp có \\(' + tot + '\\) học sinh; \\(' + m + '\\) bạn thích Toán, \\(' + p + '\\) bạn thích Vật lí, \\(' + both + '\\) bạn thích cả hai. Có bao nhiêu bạn không thích môn nào trong hai môn?' },
        explain: { en: '\\(|M\\cup P|=' + m + '+' + p + '-' + both + '=' + (m + p - both) + '\\), so \\(' + tot + '-' + (m + p - both) + '=' + none + '\\).', vi: '\\(|M\\cup P|=' + m + '+' + p + '-' + both + '=' + (m + p - both) + '\\), nên \\(' + tot + '-' + (m + p - both) + '=' + none + '\\).' } };
    } });

  // 18. Tự luận — giải tam giác bằng định lí sin (bài toán khoảng cách hai bờ sông)
  def({ id: 'fr-river', topic: 'tri', type: 'fr', skill: { vi: 'Bài toán thực tế: đo khoảng cách không tới được', en: 'Real-world: measuring an unreachable distance' }, sim: 'triangle',
    make: function (R) {
      var AB = pick(R, [40, 50, 60, 80]), A = pick(R, [60, 65, 70, 75]), B = pick(R, [50, 55, 60]), C = 180 - A - B, AC = round(AB * Math.sin(B * D2R) / Math.sin(C * D2R), 1), h = round(AC * Math.sin(A * D2R), 1);
      return { ans: h, tol: 0.15, unit: 'm',
        stem: { en: 'To find the width of a river, two points \\(A, B\\) are marked on one bank, \\(AB=' + AB + '\\) m. A tree \\(C\\) stands on the other bank with \\(\\widehat{CAB}=' + A + '^\\circ\\) and \\(\\widehat{CBA}=' + B + '^\\circ\\). (a) Find \\(AC\\). (b) Find the width of the river (distance from \\(C\\) to line \\(AB\\)). Show your reasoning, then enter the width in metres (1 decimal place).', vi: 'Để đo bề rộng một con sông, người ta đánh dấu hai điểm \\(A, B\\) trên một bờ với \\(AB=' + AB + '\\) m và một cây \\(C\\) ở bờ bên kia, đo được \\(\\widehat{CAB}=' + A + '^\\circ\\), \\(\\widehat{CBA}=' + B + '^\\circ\\). a) Tính \\(AC\\). b) Tính bề rộng con sông (khoảng cách từ \\(C\\) đến đường thẳng \\(AB\\)). Trình bày lời giải rồi nhập bề rộng (mét, 1 chữ số thập phân).' },
        model: { en: ['\\(\\widehat{C}=180^\\circ-' + A + '^\\circ-' + B + '^\\circ=' + C + '^\\circ\\).', 'Law of sines: \\(AC=\\dfrac{AB\\sin B}{\\sin C}=\\dfrac{' + AB + '\\sin' + B + '^\\circ}{\\sin' + C + '^\\circ}\\approx' + nE(AC, 1) + '\\) m.', 'Width \\(=AC\\sin A\\approx' + nE(AC, 1) + '\\sin' + A + '^\\circ\\approx' + nE(h, 1) + '\\) m.'], vi: ['\\(\\widehat{C}=180^\\circ-' + A + '^\\circ-' + B + '^\\circ=' + C + '^\\circ\\).', 'Định lí sin: \\(AC=\\dfrac{AB\\sin B}{\\sin C}=\\dfrac{' + AB + '\\sin' + B + '^\\circ}{\\sin' + C + '^\\circ}\\approx' + nV(AC, 1).replace(',', '{,}') + '\\) m.', 'Bề rộng \\(=AC\\sin A\\approx' + nV(AC, 1).replace(',', '{,}') + '\\sin' + A + '^\\circ\\approx' + nV(h, 1).replace(',', '{,}') + '\\) m.'] },
        rubric: { en: ['Found angle C (0.25)', 'Used the law of sines correctly for AC (0.5)', 'Used AC·sin A (or the area method) for the width (0.25)'], vi: ['Tính đúng góc C (0,25đ)', 'Áp dụng đúng định lí sin tìm AC (0,5đ)', 'Dùng AC·sin A (hoặc diện tích) tìm bề rộng (0,25đ)'] },
        explain: { en: 'See the model solution.', vi: 'Xem lời giải mẫu.' } };
    } });

  // 19. Đỉnh parabol — chủ đề "đang học" (chỉ xuất hiện khi người học bật chủ đề này)
  def({ id: 'quad-vertex', topic: 'quad', type: 'sa', skill: { vi: 'Đỉnh của parabol', en: 'Vertex of a parabola' },
    make: function (R) {
      var a = pick(R, [1, 2, -1, -2]), h = ri(R, -4, 4), k = ri(R, -6, 6), b = -2 * a * h, c = a * h * h + k;
      return { ans: k, tol: 0, stem: { en: 'Find the \\(y\\)-coordinate of the vertex of \\(y=' + (a === 1 ? '' : a === -1 ? '-' : a) + 'x^2' + (b ? (b > 0 ? '+' : '') + b + 'x' : '') + (c ? (c > 0 ? '+' : '') + c : '') + '\\).', vi: 'Tìm tung độ đỉnh của parabol \\(y=' + (a === 1 ? '' : a === -1 ? '-' : a) + 'x^2' + (b ? (b > 0 ? '+' : '') + b + 'x' : '') + (c ? (c > 0 ? '+' : '') + c : '') + '\\).' },
        explain: { en: '\\(x_0=-\\dfrac{b}{2a}=' + h + '\\), \\(y_0=f(' + h + ')=' + k + '\\).', vi: '\\(x_0=-\\dfrac{b}{2a}=' + h + '\\), \\(y_0=f(' + h + ')=' + k + '\\).' } };
    } });

  // ---------- tạo câu ----------
  function make(tid, seed) {
    var t = T.filter(function (x) { return x.id === tid; })[0]; if (!t) throw new Error('no template ' + tid);
    var R = rng(seed), o = t.make(R), q = { tid: t.id, seed: seed, topic: t.topic, type: t.type, skill: t.skill, sim: t.sim || null, stem: o.stem, explain: o.explain };
    if (t.type === 'mc') { q.choices = o.c.choices; q.answer = o.c.answer; }
    if (t.type === 'tf') q.statements = o.st.map(function (s) { return { en: s.en, vi: s.vi, v: !!s.v }; });
    if (t.type === 'sa' || t.type === 'fr') { q.ans = o.ans; q.tol = o.tol; q.unit = o.unit || ''; }
    if (t.type === 'fr') { q.model = o.model; q.rubric = o.rubric; }
    return q;
  }
  function parseNum(raw) { if (raw == null) return NaN; var s = String(raw).trim().replace(/\s/g, '').replace('−', '-').replace(',', '.'); if (/^-?\d+\/\d+$/.test(s)) { var p = s.split('/'); return +p[0] / +p[1]; } return /^-?\d*\.?\d+$/.test(s) ? +s : NaN; }
  function checkNum(q, raw) { var v = parseNum(raw); return isFinite(v) && Math.abs(v - q.ans) <= (q.tol || 0) + 1e-9; }
  function status(map, id) { var s = SYLLABUS.filter(function (x) { return x.id === id; })[0]; return (map && map[id]) || (s ? s.def : 'notyet'); }
  function allowed(map, includeCurrent) { return T.filter(function (t) { var s = status(map, t.topic); return s === 'learned' || (includeCurrent && s === 'current'); }); }
  window.BiMathBank = { SYLLABUS: SYLLABUS, templates: T, make: make, checkNum: checkNum, parseNum: parseNum, status: status, allowed: allowed, fmtE: nE, fmtV: nV };
})();
