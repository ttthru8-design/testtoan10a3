/* =====================================================================
   SAT Math Academy — ngân hàng câu hỏi GỐC dạng mẫu tham số.
   Mỗi mẫu: gen(h, d) sinh đề + đáp án từ tham số; verify(q) kiểm lại
   đáp án bằng cách tính độc lập (thế nghiệm, tính lại từ đầu…).
   Không sao chép câu hỏi của College Board hay bất kỳ nhà xuất bản nào.
   ===================================================================== */
(function (root) {
  'use strict';

  /* ---------- tiện ích ---------- */
  function rng(seed) { var s = seed >>> 0 || 1; return function () { s = s + 0x6D2B79F5 | 0; var t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function helper(R) {
    var h = {
      R: R,
      ri: function (a, b) { return a + Math.floor(R() * (b - a + 1)); },
      nz: function (a, b) { var v; do { v = a + Math.floor(R() * (b - a + 1)); } while (v === 0); return v; },
      pick: function (a) { return a[Math.floor(R() * a.length)]; },
      shuffle: function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(R() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
    };
    return h;
  }
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
  function red(n, d) { if (d < 0) { n = -n; d = -d; } var g = gcd(n, d) || 1; return [n / g, d / g]; }
  function fstr(n, d) { var r = red(n, d); return r[1] === 1 ? String(r[0]) : r[0] + '/' + r[1]; }
  function ftex(n, d) { var r = red(n, d); if (r[1] === 1) return String(r[0]); return (r[0] < 0 ? '-' : '') + '\\frac{' + Math.abs(r[0]) + '}{' + r[1] + '}'; }
  function num(v) { if (Math.abs(v - Math.round(v)) < 1e-9) return String(Math.round(v)); return String(+v.toFixed(4)); }
  function money(v) { return '$' + (Math.abs(v - Math.round(v)) < 1e-9 ? Math.round(v).toLocaleString('en-US') : v.toFixed(2)); }
  /* đa thức hệ số từ bậc cao xuống, dạng TeX */
  function poly(c, v) {
    v = v || 'x'; var n = c.length - 1, out = '';
    c.forEach(function (k, i) {
      if (!k) return; var d = n - i, ak = Math.abs(k);
      var body = d === 0 ? String(ak) : (ak === 1 ? '' : ak) + v + (d > 1 ? '^{' + d + '}' : '');
      out += out ? (k < 0 ? ' - ' : ' + ') + body : (k < 0 ? '-' : '') + body;
    });
    return out || '0';
  }
  function pm(b) { return b < 0 ? ' - ' + Math.abs(b) : ' + ' + b; }       /* "x + 3" / "x - 3" */
  function close(a, b) { return Math.abs(a - b) < 1e-9 * Math.max(1, Math.abs(b)); }
  /* trắc nghiệm 4 lựa chọn: giá trị đúng + nhiễu, loại trùng, bù nếu thiếu */
  function mc(h, correct, distract, fmt) {
    fmt = fmt || function (x) { return '\\(' + num(x) + '\\)'; };
    var key = function (x) { return typeof x === 'number' ? (+x.toFixed(6)).toString() : String(x); };
    var seen = {}, opts = [];
    [correct].concat(distract).forEach(function (x) { if (x === undefined || x === null || (typeof x === 'number' && !isFinite(x))) return; var k = key(x); if (!seen[k] && opts.length < 4) { seen[k] = 1; opts.push(x); } });
    var step = 1;
    while (opts.length < 4 && typeof correct === 'number') { var c = correct + (step % 2 ? 1 : -1) * Math.ceil(step / 2) * (Math.abs(correct) > 20 ? 5 : 1); step++; var k2 = key(c); if (!seen[k2]) { seen[k2] = 1; opts.push(c); } }
    var order = h.shuffle(opts.map(function (_, i) { return i; }));
    return { values: order.map(function (i) { return opts[i]; }), choices: order.map(function (i) { return fmt(opts[i]); }), answer: order.indexOf(0) };
  }
  function spr(n, d) { d = d || 1; var r = red(n, d); return { n: r[0], d: r[1], show: fstr(r[0], r[1]) }; }
  function T(vi, en) { return { vi: vi, en: en }; }

  var DOMAINS = {
    alg: { vi: 'Đại số', en: 'Algebra', share: '≈35%', q: '13–15' },
    adv: { vi: 'Toán nâng cao', en: 'Advanced Math', share: '≈35%', q: '13–15' },
    psda: { vi: 'Giải quyết vấn đề & Phân tích dữ liệu', en: 'Problem-Solving and Data Analysis', share: '≈15%', q: '5–7' },
    geo: { vi: 'Hình học & Lượng giác', en: 'Geometry and Trigonometry', share: '≈15%', q: '5–7' }
  };

  var B = [];
  function def(t) { B.push(t); }

  /* ================= ALGEBRA ================= */
  def({ id: 'alg-lin-eq', domain: 'alg', diffs: [1, 2], skill: T('Phương trình bậc nhất một ẩn', 'Linear equations in one variable'),
    gen: function (h, d) {
      var a = h.ri(2, 6), b = h.nz(-7, 7), c, x, dd;
      do { c = h.nz(-5, 9); } while (c === a);
      if (d === 1) { x = h.ri(-6, 9); dd = a * (x + b) - c * x; }
      else { dd = h.ri(-20, 30); x = (dd - a * b) / (a - c); }
      var q = { p: { a: a, b: b, c: c, d: dd },
        stem: T('Nếu \\(' + a + '(x' + pm(b) + ') = ' + poly([c, dd]) + '\\) thì \\(x\\) bằng bao nhiêu?', 'If \\(' + a + '(x' + pm(b) + ') = ' + poly([c, dd]) + '\\), what is the value of \\(x\\)?'),
        explain: T('Phân phối: \\(' + poly([a, a * b]) + ' = ' + poly([c, dd]) + '\\). Chuyển vế: \\(' + poly([a - c, 0]) + ' = ' + (dd - a * b) + '\\), nên \\(x = ' + ftex(dd - a * b, a - c) + '\\).', 'Distribute: \\(' + poly([a, a * b]) + ' = ' + poly([c, dd]) + '\\). Collect terms: \\(' + poly([a - c, 0]) + ' = ' + (dd - a * b) + '\\), so \\(x = ' + ftex(dd - a * b, a - c) + '\\).') };
      if (d === 1) { var m = mc(h, x, [(dd + a * b) / (a - c), (dd - b) / (a - c), -x, (dd - a * b) / (a + c)]); q.choices = m.choices; q.answer = m.answer; q.values = m.values; }
      else q.spr = spr(dd - a * b, a - c);
      return q;
    },
    verify: function (q) { var p = q.p, x = q.spr ? q.spr.n / q.spr.d : q.values[q.answer]; return close(p.a * (x + p.b), p.c * x + p.d); } });

  def({ id: 'alg-system', domain: 'alg', diffs: [2, 3], skill: T('Hệ hai phương trình bậc nhất', 'Systems of two linear equations'),
    gen: function (h, d) {
      var x = h.ri(-5, 7), y = h.ri(-5, 7), a, b, c, e;
      do { a = h.nz(-5, 6); b = h.nz(-5, 6); c = h.nz(-5, 6); e = h.nz(-5, 6); } while (a * e - b * c === 0);
      var f1 = a * x + b * y, f2 = c * x + e * y, ask = d === 3 ? h.pick(['x+y', 'x-y']) : h.pick(['x', 'y']);
      var val = { x: x, y: y, 'x+y': x + y, 'x-y': x - y }[ask];
      var m = mc(h, val, [{ x: y, y: x, 'x+y': x - y, 'x-y': x + y }[ask], -val, val + (ask === 'x' ? y : x), x * y]);
      return { p: { a: a, b: b, c: c, e: e, f1: f1, f2: f2, ask: ask, x: x, y: y }, choices: m.choices, answer: m.answer, values: m.values,
        stemTex: '\\begin{aligned}' + poly([a, 0]) + (b < 0 ? ' - ' : ' + ') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + 'y &= ' + f1 + '\\\\ ' + poly([c, 0]) + (e < 0 ? ' - ' : ' + ') + (Math.abs(e) === 1 ? '' : Math.abs(e)) + 'y &= ' + f2 + '\\end{aligned}',
        ask: ask };
    },
    post: function (q) {
      q.stem = T('Nghiệm \\((x, y)\\) của hệ \\[' + q.stemTex + '\\] thỏa mãn. Giá trị của \\(' + q.ask + '\\) là bao nhiêu?', 'The solution to the system \\[' + q.stemTex + '\\] is \\((x, y)\\). What is the value of \\(' + q.ask + '\\)?');
      var p = q.p;
      q.explain = T('Khử ẩn: nhân và trừ hai phương trình để được \\(x = ' + p.x + '\\), thế lại được \\(y = ' + p.y + '\\). Kiểm tra: \\(' + p.a + '(' + p.x + ') + ' + p.b + '(' + p.y + ') = ' + p.f1 + '\\). Vậy \\(' + p.ask + ' = ' + num({ x: p.x, y: p.y, 'x+y': p.x + p.y, 'x-y': p.x - p.y }[p.ask]) + '\\).', 'Eliminate a variable: scale and subtract the equations to get \\(x = ' + p.x + '\\), then substitute to get \\(y = ' + p.y + '\\). Check: \\(' + p.a + '(' + p.x + ') + ' + p.b + '(' + p.y + ') = ' + p.f1 + '\\). So \\(' + p.ask + ' = ' + num({ x: p.x, y: p.y, 'x+y': p.x + p.y, 'x-y': p.x - p.y }[p.ask]) + '\\).');
      delete q.stemTex;
    },
    verify: function (q) { var p = q.p, D = p.a * p.e - p.b * p.c, x = (p.f1 * p.e - p.b * p.f2) / D, y = (p.a * p.f2 - p.f1 * p.c) / D; return close(q.values[q.answer], { x: x, y: y, 'x+y': x + y, 'x-y': x - y }[p.ask]); } });

  def({ id: 'alg-slope', domain: 'alg', diffs: [1, 2], skill: T('Hệ số góc và phương trình đường thẳng', 'Slope and equations of lines'),
    gen: function (h, d) {
      var x1 = h.ri(-6, 6), y1 = h.ri(-8, 8), x2, y2 = h.ri(-8, 8);
      do { x2 = h.ri(-6, 8); } while (x2 === x1);
      var q = { p: { x1: x1, y1: y1, x2: x2, y2: y2, d: d } };
      var pts = '\\((' + x1 + ', ' + y1 + ')\\)' + ' and ' + '\\((' + x2 + ', ' + y2 + ')\\)';
      var ptsV = '\\((' + x1 + ', ' + y1 + ')\\) và \\((' + x2 + ', ' + y2 + ')\\)';
      if (d === 1) {
        q.stem = T('Đường thẳng trong mặt phẳng \\(xy\\) đi qua các điểm ' + ptsV + '. Hệ số góc của đường thẳng là bao nhiêu?', 'A line in the xy-plane passes through the points ' + pts + '. What is the slope of the line?');
        q.spr = spr(y2 - y1, x2 - x1);
        q.explain = T('\\(m = \\dfrac{y_2 - y_1}{x_2 - x_1} = \\dfrac{' + (y2 - y1) + '}{' + (x2 - x1) + '} = ' + ftex(y2 - y1, x2 - x1) + '\\).', '\\(m = \\dfrac{y_2 - y_1}{x_2 - x_1} = \\dfrac{' + (y2 - y1) + '}{' + (x2 - x1) + '} = ' + ftex(y2 - y1, x2 - x1) + '\\).');
      } else {
        /* tung độ gốc b = y1 - m x1 = (y1(x2-x1) - (y2-y1)x1)/(x2-x1) */
        var bn = y1 * (x2 - x1) - (y2 - y1) * x1, bd = x2 - x1;
        q.stem = T('Đường thẳng đi qua ' + ptsV + ' cắt trục \\(y\\) tại \\((0, b)\\). Giá trị của \\(b\\) là bao nhiêu?', 'A line passes through ' + pts + ' and intersects the y-axis at \\((0, b)\\). What is the value of \\(b\\)?');
        q.spr = spr(bn, bd);
        q.explain = T('Hệ số góc \\(m = ' + ftex(y2 - y1, x2 - x1) + '\\). Thế điểm \\((' + x1 + ', ' + y1 + ')\\): \\(b = y_1 - m x_1 = ' + ftex(bn, bd) + '\\).', 'Slope \\(m = ' + ftex(y2 - y1, x2 - x1) + '\\). Substitute \\((' + x1 + ', ' + y1 + ')\\): \\(b = y_1 - m x_1 = ' + ftex(bn, bd) + '\\).');
      }
      return q;
    },
    verify: function (q) { var p = q.p, m = (p.y2 - p.y1) / (p.x2 - p.x1), v = q.spr.n / q.spr.d; return p.d === 1 ? close(v, m) : close(m * p.x2 + v, p.y2) && close(m * p.x1 + v, p.y1); } });

  def({ id: 'alg-nosol', domain: 'alg', diffs: [3], skill: T('Hệ vô nghiệm / vô số nghiệm', 'Systems with no or infinitely many solutions'),
    gen: function (h) {
      var a = h.nz(-6, 7), b = h.nz(-6, 7), c = h.nz(-9, 12), m = h.pick([2, 3, 4, -2]), kind = h.pick(['none', 'inf']);
      var q = { p: { a: a, b: b, c: c, m: m, kind: kind } };
      var e1 = poly([a, 0]) + (b < 0 ? ' - ' : ' + ') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + 'y = ' + c;
      if (kind === 'none') {
        var c2 = c * m + h.pick([1, -1, 2, 3]);
        q.p.c2 = c2;
        var e2 = 'kx' + (b * m < 0 ? ' - ' : ' + ') + Math.abs(b * m) + 'y = ' + c2;
        q.stem = T('Trong hệ \\[\\begin{aligned}' + e1 + '\\\\ ' + e2 + '\\end{aligned}\\] \\(k\\) là hằng số. Với giá trị nào của \\(k\\) thì hệ vô nghiệm?', 'In the system \\[\\begin{aligned}' + e1 + '\\\\ ' + e2 + '\\end{aligned}\\] \\(k\\) is a constant. For what value of \\(k\\) does the system have no solution?');
        q.spr = spr(a * m);
        q.explain = T('Hệ vô nghiệm khi hai đường thẳng song song: hệ số của \\(x, y\\) tỉ lệ nhưng hằng số thì không. Hệ số \\(y\\) gấp \\(' + m + '\\) lần nên \\(k = ' + m + '\\cdot' + (a < 0 ? '(' + a + ')' : a) + ' = ' + a * m + '\\); khi đó \\(' + c + '\\cdot' + (m < 0 ? '(' + m + ')' : m) + ' = ' + c * m + ' \\ne ' + c2 + '\\).', 'No solution means parallel lines: the x- and y-coefficients are proportional but the constants are not. The y-coefficient is multiplied by \\(' + m + '\\), so \\(k = ' + m + '\\cdot' + (a < 0 ? '(' + a + ')' : a) + ' = ' + a * m + '\\); then \\(' + c + '\\cdot' + (m < 0 ? '(' + m + ')' : m) + ' = ' + c * m + ' \\ne ' + c2 + '\\).');
      } else {
        var e3 = poly([a * m, 0]) + (b * m < 0 ? ' - ' : ' + ') + Math.abs(b * m) + 'y = k';
        q.stem = T('Trong hệ \\[\\begin{aligned}' + e1 + '\\\\ ' + e3 + '\\end{aligned}\\] \\(k\\) là hằng số. Với giá trị nào của \\(k\\) thì hệ có vô số nghiệm?', 'In the system \\[\\begin{aligned}' + e1 + '\\\\ ' + e3 + '\\end{aligned}\\] \\(k\\) is a constant. For what value of \\(k\\) does the system have infinitely many solutions?');
        q.spr = spr(c * m);
        q.explain = T('Vô số nghiệm khi phương trình thứ hai là phương trình thứ nhất nhân với cùng một số. Hệ số đã gấp \\(' + m + '\\) lần nên \\(k = ' + m + '\\cdot ' + (c < 0 ? '(' + c + ')' : c) + ' = ' + c * m + '\\).', 'Infinitely many solutions means the second equation is the first multiplied by one number. The coefficients are multiplied by \\(' + m + '\\), so \\(k = ' + m + '\\cdot ' + (c < 0 ? '(' + c + ')' : c) + ' = ' + c * m + '\\).');
      }
      return q;
    },
    verify: function (q) { var p = q.p, k = q.spr.n; if (p.kind === 'none') return p.a * (p.b * p.m) - k * p.b === 0 && p.c * p.m !== p.c2; return k === p.c * p.m; } });

  var CTX = [
    { en: 'A gym charges a one-time membership fee of {F} plus {R} per month.', vi: 'Một phòng gym thu phí đăng ký một lần {F} cộng {R} mỗi tháng.', unit: ['months', 'tháng'] },
    { en: 'A repair service charges a flat fee of {F} plus {R} per hour of work.', vi: 'Một dịch vụ sửa chữa thu phí cố định {F} cộng {R} cho mỗi giờ làm việc.', unit: ['hours', 'giờ'] },
    { en: 'A bike rental costs {F} to start plus {R} for each hour.', vi: 'Thuê xe đạp tốn {F} ban đầu cộng {R} cho mỗi giờ.', unit: ['hours', 'giờ'] }
  ];
  def({ id: 'alg-context', domain: 'alg', diffs: [1, 2], skill: T('Mô hình tuyến tính trong thực tế', 'Linear models in context'),
    gen: function (h, d) {
      var c = h.pick(CTX), F = h.pick([15, 20, 25, 30, 40, 45, 50, 60]), R; do { R = h.pick([8, 12, 15, 18, 20, 25, 35]); } while (R === F); var n = h.ri(3, 14), tot = F + R * n;
      var intro = { en: c.en.replace('{F}', money(F)).replace('{R}', money(R)), vi: c.vi.replace('{F}', money(F)).replace('{R}', money(R)) };
      var q = { p: { F: F, R: R, n: n, tot: tot, d: d } };
      if (d === 1) {
        q.stem = T(intro.vi + ' Tổng chi phí là ' + money(tot) + '. Số ' + c.unit[1] + ' là bao nhiêu?', intro.en + ' The total cost was ' + money(tot) + '. For how many ' + c.unit[0] + ' was the charge?');
        var m = mc(h, n, [(tot + F) / R, n + 1, Math.round(tot / R), n - 1], function (v) { return num(v); });
        q.choices = m.choices; q.answer = m.answer; q.values = m.values;
        q.explain = T('\\(' + F + ' + ' + R + 'n = ' + tot + '\\Rightarrow ' + R + 'n = ' + (tot - F) + '\\Rightarrow n = ' + n + '\\).', '\\(' + F + ' + ' + R + 'n = ' + tot + '\\Rightarrow ' + R + 'n = ' + (tot - F) + '\\Rightarrow n = ' + n + '\\).');
      } else {
        q.stem = T(intro.vi + ' Phương trình nào cho tổng chi phí \\(C\\) (đô la) khi dùng \\(t\\) ' + c.unit[1] + '?', intro.en + ' Which equation gives the total cost \\(C\\), in dollars, for \\(t\\) ' + c.unit[0] + '?');
        var opts = ['C = ' + F + ' + ' + R + 't', 'C = ' + R + ' + ' + F + 't', 'C = ' + (F + R) + 't', 'C = ' + R + 't - ' + F];
        var m2 = mc(h, opts[0], opts.slice(1), function (s) { return '\\(' + s + '\\)'; });
        q.choices = m2.choices; q.answer = m2.answer; q.values = m2.values;
        q.explain = T('Phí cố định ' + F + ' là hằng số (tung độ gốc), ' + R + ' nhân với số ' + c.unit[1] + ' (hệ số góc): \\(C = ' + F + ' + ' + R + 't\\).', 'The flat fee ' + F + ' is the constant (intercept) and ' + R + ' multiplies the number of ' + c.unit[0] + ' (slope): \\(C = ' + F + ' + ' + R + 't\\).');
      }
      return q;
    },
    verify: function (q) { var p = q.p; if (p.d === 1) return p.F + p.R * q.values[q.answer] === p.tot; return q.values[q.answer] === 'C = ' + p.F + ' + ' + p.R + 't'; } });

  def({ id: 'alg-ineq', domain: 'alg', diffs: [1, 2], skill: T('Bất phương trình bậc nhất', 'Linear inequalities'),
    gen: function (h, d) {
      var a, c, t = h.ri(-5, 8), b = h.ri(-9, 9);
      do { a = h.nz(-6, 7); c = h.nz(-6, 7); } while (a === c || (d === 1 && a - c < 0) || (d === 2 && a - c > 0));
      var dd = b + (a - c) * t, k = a - c;
      var good = k > 0 ? t - h.ri(1, 4) : t + h.ri(1, 4), bad = k > 0 ? [t, t + h.ri(1, 3), t + h.ri(4, 7)] : [t, t - h.ri(1, 3), t - h.ri(4, 7)];
      var m = mc(h, good, bad);
      return { p: { a: a, b: b, c: c, d: dd }, choices: m.choices, answer: m.answer, values: m.values,
        stem: T('Giá trị nào của \\(x\\) thỏa mãn \\(' + poly([a, b]) + ' < ' + poly([c, dd]) + '\\)?', 'Which of the following values of \\(x\\) satisfies \\(' + poly([a, b]) + ' < ' + poly([c, dd]) + '\\)?'),
        explain: T('\\(' + poly([k, 0]) + ' < ' + (dd - b) + '\\). ' + (k > 0 ? 'Chia cho số dương: \\(x < ' + t + '\\).' : 'Chia cho số âm \\(' + k + '\\) phải ĐỔI CHIỀU: \\(x > ' + t + '\\).') + ' Chỉ \\(' + good + '\\) thỏa mãn.', '\\(' + poly([k, 0]) + ' < ' + (dd - b) + '\\). ' + (k > 0 ? 'Divide by a positive number: \\(x < ' + t + '\\).' : 'Dividing by the negative number \\(' + k + '\\) FLIPS the sign: \\(x > ' + t + '\\).') + ' Only \\(' + good + '\\) works.') };
    },
    verify: function (q) { var p = q.p, ok = q.values.map(function (x) { return p.a * x + p.b < p.c * x + p.d; }); return ok[q.answer] && ok.filter(Boolean).length === 1; } });

  def({ id: 'alg-perp', domain: 'alg', diffs: [3], skill: T('Đường thẳng vuông góc', 'Perpendicular lines'),
    gen: function (h) {
      var a = h.nz(-5, 5), b = h.ri(2, 5), px = h.ri(-6, 6), py = h.ri(-8, 8), c = h.ri(-6, 6);
      while (gcd(a, b) !== 1) b = h.ri(2, 5);
      /* đường cho trước: y = (a/b)x + c ; vuông góc: hệ số góc -b/a */
      var bn = py * a + b * px, bd = a; /* y-intercept = py + (b/a)px */
      return { p: { a: a, b: b, px: px, py: py, c: c }, spr: spr(bn, bd),
        stem: T('Đường thẳng \\(\\ell\\) vuông góc với đồ thị \\(y = ' + ftex(a, b) + 'x' + pm(c) + '\\) và đi qua điểm \\((' + px + ', ' + py + ')\\). Tung độ gốc của \\(\\ell\\) là bao nhiêu?', 'Line \\(\\ell\\) is perpendicular to the graph of \\(y = ' + ftex(a, b) + 'x' + pm(c) + '\\) and passes through the point \\((' + px + ', ' + py + ')\\). What is the y-intercept of line \\(\\ell\\)?'),
        explain: T('Hai đường vuông góc có tích hệ số góc bằng \\(-1\\): hệ số góc của \\(\\ell\\) là \\(' + ftex(-b, a) + '\\). Tung độ gốc \\(= ' + py + ' - (' + ftex(-b, a) + ')(' + px + ') = ' + ftex(bn, bd) + '\\).', 'Perpendicular slopes multiply to \\(-1\\), so \\(\\ell\\) has slope \\(' + ftex(-b, a) + '\\). Intercept \\(= ' + py + ' - (' + ftex(-b, a) + ')(' + px + ') = ' + ftex(bn, bd) + '\\).') };
    },
    verify: function (q) { var p = q.p, m = -p.b / p.a, k = q.spr.n / q.spr.d; return close(m * (p.a / p.b), -1) && close(m * p.px + k, p.py); } });

  /* ================= ADVANCED MATH ================= */
  def({ id: 'adv-quad-roots', domain: 'adv', diffs: [1, 2], skill: T('Phương trình bậc hai', 'Quadratic equations'),
    gen: function (h, d) {
      var r = h.ri(1, 9), s = -h.ri(1, 9), a = d === 2 ? h.ri(2, 4) : 1;
      var co = [a, -a * (r + s), a * r * s];
      var q = { p: { co: co, r: r, s: s, d: d } };
      if (d === 1) {
        q.stem = T('Nghiệm dương của phương trình \\(' + poly(co) + ' = 0\\) là bao nhiêu?', 'What is the positive solution to \\(' + poly(co) + ' = 0\\)?');
        var m = mc(h, r, [-r, s, -s, r * s]); q.choices = m.choices; q.answer = m.answer; q.values = m.values;
        q.explain = T('Phân tích: \\((x - ' + r + ')(x + ' + (-s) + ') = 0\\), nên \\(x = ' + r + '\\) hoặc \\(x = ' + s + '\\). Nghiệm dương là \\(' + r + '\\).', 'Factor: \\((x - ' + r + ')(x + ' + (-s) + ') = 0\\), so \\(x = ' + r + '\\) or \\(x = ' + s + '\\). The positive solution is \\(' + r + '\\).');
      } else {
        q.stem = T('Tổng các nghiệm của phương trình \\(' + poly(co) + ' = 0\\) là bao nhiêu?', 'What is the sum of the solutions to \\(' + poly(co) + ' = 0\\)?');
        var m2 = mc(h, r + s, [-(r + s), r * s, co[1], -co[1]]); q.choices = m2.choices; q.answer = m2.answer; q.values = m2.values;
        q.explain = T('Với \\(ax^2 + bx + c = 0\\), tổng nghiệm là \\(-\\dfrac{b}{a} = -\\dfrac{' + co[1] + '}{' + a + '} = ' + (r + s) + '\\). (Nghiệm: \\(' + r + '\\) và \\(' + s + '\\).)', 'For \\(ax^2 + bx + c = 0\\) the sum of solutions is \\(-\\dfrac{b}{a} = -\\dfrac{' + co[1] + '}{' + a + '} = ' + (r + s) + '\\). (Solutions: \\(' + r + '\\) and \\(' + s + '\\).)');
      }
      return q;
    },
    verify: function (q) { var c = q.p.co, f = function (x) { return c[0] * x * x + c[1] * x + c[2]; }, D = c[1] * c[1] - 4 * c[0] * c[2], x1 = (-c[1] + Math.sqrt(D)) / (2 * c[0]), x2 = (-c[1] - Math.sqrt(D)) / (2 * c[0]); var v = q.values[q.answer]; return close(f(x1), 0) && (q.p.d === 1 ? close(v, Math.max(x1, x2)) && x2 < 0 : close(v, x1 + x2)); } });

  def({ id: 'adv-vertex', domain: 'adv', diffs: [2, 3], skill: T('Đỉnh parabol, giá trị nhỏ nhất', 'Vertex and minimum value'),
    gen: function (h, d) {
      var a = d === 3 ? h.ri(2, 4) : 1, hh = h.nz(-6, 6), k = h.ri(-12, 15);
      var co = [a, -2 * a * hh, a * hh * hh + k];
      var m = mc(h, k, [co[2], hh, -hh, k + a * hh * hh * 2]);
      return { p: { co: co, h: hh, k: k }, choices: m.choices, answer: m.answer, values: m.values,
        stem: T('Hàm số \\(f\\) được cho bởi \\(f(x) = ' + poly(co) + '\\). Giá trị nhỏ nhất của \\(f(x)\\) là bao nhiêu?', 'The function \\(f\\) is defined by \\(f(x) = ' + poly(co) + '\\). What is the minimum value of \\(f(x)\\)?'),
        explain: T('Hoành độ đỉnh \\(x = -\\dfrac{b}{2a} = ' + hh + '\\). Giá trị nhỏ nhất \\(f(' + hh + ') = ' + k + '\\). (Dạng đỉnh: \\(f(x) = ' + (a === 1 ? '' : a) + '(x' + pm(-hh) + ')^2' + pm(k) + '\\).)', 'The vertex is at \\(x = -\\dfrac{b}{2a} = ' + hh + '\\). The minimum value is \\(f(' + hh + ') = ' + k + '\\). (Vertex form: \\(f(x) = ' + (a === 1 ? '' : a) + '(x' + pm(-hh) + ')^2' + pm(k) + '\\).)') };
    },
    verify: function (q) { var c = q.p.co, D = c[1] * c[1] - 4 * c[0] * c[2]; return close(q.values[q.answer], -D / (4 * c[0])); } });

  def({ id: 'adv-exp', domain: 'adv', diffs: [1, 2, 3], skill: T('Hàm mũ: tăng trưởng và suy giảm', 'Exponential growth and decay'),
    gen: function (h, d) {
      var q = { p: { d: d } };
      if (d === 1) {
        var P = h.pick([50, 80, 120, 150, 200, 300]), per = h.pick([2, 3, 4, 5, 6]), n = h.ri(2, 4), val = P * Math.pow(2, n);
        q.p.P = P; q.p.per = per; q.p.n = n;
        q.stem = T('Một quần thể vi khuẩn ban đầu có ' + P + ' con và tăng gấp đôi sau mỗi ' + per + ' giờ. Sau ' + per * n + ' giờ có bao nhiêu con?', 'A bacteria population starts at ' + P + ' and doubles every ' + per + ' hours. How many bacteria are there after ' + per * n + ' hours?');
        var m = mc(h, val, [P * 2 * n, P * Math.pow(2, per * n) > 1e7 ? val * 2 : P * Math.pow(2, per * n), P * Math.pow(2, n - 1), P + P * n]);
        q.choices = m.choices; q.answer = m.answer; q.values = m.values;
        q.explain = T(per * n + ' giờ là \\(' + n + '\\) lần gấp đôi: \\(' + P + '\\cdot 2^{' + n + '} = ' + val + '\\).', per * n + ' hours is \\(' + n + '\\) doublings: \\(' + P + '\\cdot 2^{' + n + '} = ' + val + '\\).');
      } else if (d === 2) {
        var V = h.pick([8000, 10000, 12000, 20000, 25000]), r = h.pick([10, 20, 25]), f = 1 - r / 100;
        q.p.V = V; q.p.r = r;
        q.stem = T('Giá trị một chiếc máy giảm ' + r + '% mỗi năm so với năm trước. Giá trị ban đầu là ' + money(V) + '. Hàm số nào cho giá trị \\(v(t)\\) sau \\(t\\) năm?', 'The value of a machine decreases by ' + r + '% each year compared with the previous year. Its initial value is ' + money(V) + '. Which function gives its value \\(v(t)\\), in dollars, after \\(t\\) years?');
        var fs = function (x) { return String(+x.toFixed(2)); };
        var opts = ['v(t) = ' + V + '(' + fs(f) + ')^{t}', 'v(t) = ' + V + '(' + fs(r / 100) + ')^{t}', 'v(t) = ' + V + '(' + fs(1 + r / 100) + ')^{t}', 'v(t) = ' + V + ' - ' + fs(r / 100) + 't'];
        var m2 = mc(h, opts[0], opts.slice(1), function (s) { return '\\(' + s + '\\)'; });
        q.choices = m2.choices; q.answer = m2.answer; q.values = m2.values;
        q.explain = T('Giảm ' + r + '% nghĩa là mỗi năm còn lại \\(' + (100 - r) + '\\% = ' + fs(f) + '\\) giá trị cũ: nhân với \\(' + fs(f) + '\\) mỗi năm.', 'Decreasing by ' + r + '% leaves \\(' + (100 - r) + '\\% = ' + fs(f) + '\\) of the previous value: multiply by \\(' + fs(f) + '\\) each year.');
        q.p.opt = opts[0];
      } else {
        var V3, r3, f3, val3; do { V3 = h.pick([1000, 1600, 2000, 2500, 3200, 5000, 6400]); r3 = h.pick([20, 25, 50]); f3 = 1 - r3 / 100; val3 = V3 * f3 * f3; } while (num(val3).length > 5);
        q.p.V = V3; q.p.r = r3;
        q.stem = T('Một đại lượng giảm ' + r3 + '% mỗi năm, ban đầu bằng ' + V3 + '. Sau 2 năm, đại lượng bằng bao nhiêu?', 'A quantity decreases by ' + r3 + '% each year. Its initial value is ' + V3 + '. What is its value after 2 years?');
        q.spr = { n: val3, d: 1, show: num(val3) };
        q.explain = T('\\(' + V3 + '\\cdot(' + f3 + ')^2 = ' + num(val3) + '\\). Lưu ý: KHÔNG phải \\(' + V3 + '(1 - ' + 2 * r3 / 100 + ')\\), vì mỗi năm giảm trên giá trị mới.', '\\(' + V3 + '\\cdot(' + f3 + ')^2 = ' + num(val3) + '\\). Note: NOT \\(' + V3 + '(1 - ' + 2 * r3 / 100 + ')\\), since each year\'s decrease applies to the new value.');
      }
      return q;
    },
    verify: function (q) { var p = q.p; if (p.d === 1) { var v = p.P; for (var t = 0; t < p.per * p.n; t++) v *= Math.pow(2, 1 / p.per); return close(q.values[q.answer], Math.round(v)); } if (p.d === 2) return q.values[q.answer] === p.opt; var w = p.V; w -= w * p.r / 100; w -= w * p.r / 100; return close(q.spr.n, w); } });

  def({ id: 'adv-comp', domain: 'adv', diffs: [2], skill: T('Hàm hợp và giá trị hàm số', 'Function notation and composition'),
    gen: function (h) {
      var a = h.nz(-4, 5), b = h.ri(-9, 9), c = h.ri(-9, 9), k = h.nz(-4, 4);
      var g = function (x) { return x * x + c; }, f = function (x) { return a * x + b; }, val = f(g(k));
      var m = mc(h, val, [g(f(k)), f(k) + g(k), a * k * k + b, f(k) * g(k)]);
      return { p: { a: a, b: b, c: c, k: k }, choices: m.choices, answer: m.answer, values: m.values,
        stem: T('Cho \\(f(x) = ' + poly([a, b]) + '\\) và \\(g(x) = ' + poly([1, 0, c]) + '\\). Giá trị của \\(f(g(' + k + '))\\) là bao nhiêu?', 'The functions \\(f\\) and \\(g\\) are defined by \\(f(x) = ' + poly([a, b]) + '\\) and \\(g(x) = ' + poly([1, 0, c]) + '\\). What is the value of \\(f(g(' + k + '))\\)?'),
        explain: T('Tính từ trong ra: \\(g(' + k + ') = ' + g(k) + '\\), rồi \\(f(' + g(k) + ') = ' + val + '\\).', 'Work inside out: \\(g(' + k + ') = ' + g(k) + '\\), then \\(f(' + g(k) + ') = ' + val + '\\).') };
    },
    verify: function (q) { var p = q.p, gk = p.k * p.k + p.c; return q.values[q.answer] === p.a * gk + p.b; } });

  def({ id: 'adv-exponent', domain: 'adv', diffs: [2, 3], skill: T('Lũy thừa và biểu thức tương đương', 'Exponent rules'),
    gen: function (h, d) {
      var base = h.pick([2, 3]), a = h.ri(2, 7), b = h.ri(2, 5), c = d === 3 ? h.ri(2, 4) : 0;
      var B2 = base * base, B3 = base * base * base, n = a + 2 * b - 3 * c;
      var lhs = base + '^{' + a + '}\\cdot ' + B2 + '^{' + b + '}' + (c ? '\\div ' + B3 + '^{' + c + '}' : '');
      return { p: { base: base, a: a, b: b, c: c }, spr: spr(n),
        stem: T('Nếu \\(' + lhs + ' = ' + base + '^{n}\\) thì \\(n\\) bằng bao nhiêu?', 'If \\(' + lhs + ' = ' + base + '^{n}\\), what is the value of \\(n\\)?'),
        explain: T('Đưa về cùng cơ số: \\(' + B2 + ' = ' + base + '^2\\)' + (c ? ', \\(' + B3 + ' = ' + base + '^3\\)' : '') + '. Vậy \\(n = ' + a + ' + 2\\cdot' + b + (c ? ' - 3\\cdot' + c : '') + ' = ' + n + '\\).', 'Rewrite with one base: \\(' + B2 + ' = ' + base + '^2\\)' + (c ? ', \\(' + B3 + ' = ' + base + '^3\\)' : '') + '. So \\(n = ' + a + ' + 2\\cdot' + b + (c ? ' - 3\\cdot' + c : '') + ' = ' + n + '\\).') };
    },
    verify: function (q) { var p = q.p, L = p.a * Math.log(p.base) + p.b * Math.log(p.base * p.base) - p.c * Math.log(Math.pow(p.base, 3)); return close(L, q.spr.n * Math.log(p.base)); } });

  def({ id: 'adv-factor', domain: 'adv', diffs: [1, 2], skill: T('Biểu thức tương đương, phân tích nhân tử', 'Equivalent expressions and factoring'),
    gen: function (h, d) {
      var p = h.ri(2, 6), r = h.ri(1, 9); while (gcd(p, r) !== 1) r = h.ri(1, 9);
      if (d === 1) {
        var opts = ['(' + p + 'x - ' + r + ')(' + p + 'x + ' + r + ')', '(' + p + 'x - ' + r + ')^2', '(' + p + 'x + ' + r + ')^2', '(' + p * p + 'x - ' + r + ')(x + ' + r + ')'];
        var fns = [function (x) { return (p * x - r) * (p * x + r); }, function (x) { return (p * x - r) * (p * x - r); }, function (x) { return (p * x + r) * (p * x + r); }, function (x) { return (p * p * x - r) * (x + r); }];
        var m = mc(h, opts[0], opts.slice(1), function (s) { return '\\(' + s + '\\)'; });
        return { p: { p: p, r: r, d: 1 }, choices: m.choices, answer: m.answer, values: m.values, fns: m.values.map(function (v) { return fns[opts.indexOf(v)]; }),
          stem: T('Biểu thức nào tương đương với \\(' + p * p + 'x^2 - ' + r * r + '\\)?', 'Which expression is equivalent to \\(' + p * p + 'x^2 - ' + r * r + '\\)?'),
          explain: T('Hiệu hai bình phương: \\(' + p * p + 'x^2 - ' + r * r + ' = (' + p + 'x)^2 - ' + r + '^2 = (' + p + 'x - ' + r + ')(' + p + 'x + ' + r + ')\\).', 'Difference of squares: \\(' + p * p + 'x^2 - ' + r * r + ' = (' + p + 'x)^2 - ' + r + '^2 = (' + p + 'x - ' + r + ')(' + p + 'x + ' + r + ')\\).') };
      }
      /* d = 2: (x + u)(x + v) = x^2 + bx + c, hỏi b */
      var u = h.nz(-8, 8), v = h.nz(-8, 8), k = h.ri(2, 4);
      return { p: { u: u, v: v, k: k, d: 2 }, spr: spr(k * (u + v)),
        stem: T('Biểu thức \\(' + k + '(x' + pm(u) + ')(x' + pm(v) + ')\\) được viết dưới dạng \\(' + k + 'x^2 + bx + c\\), với \\(b, c\\) là hằng số. Giá trị của \\(b\\) là bao nhiêu?', 'The expression \\(' + k + '(x' + pm(u) + ')(x' + pm(v) + ')\\) can be written as \\(' + k + 'x^2 + bx + c\\), where \\(b\\) and \\(c\\) are constants. What is the value of \\(b\\)?'),
        explain: T('\\((x' + pm(u) + ')(x' + pm(v) + ') = ' + poly([1, u + v, u * v]) + '\\). Nhân với \\(' + k + '\\): \\(b = ' + k + '\\cdot(' + (u + v) + ') = ' + k * (u + v) + '\\).', '\\((x' + pm(u) + ')(x' + pm(v) + ') = ' + poly([1, u + v, u * v]) + '\\). Multiply by \\(' + k + '\\): \\(b = ' + k + '\\cdot(' + (u + v) + ') = ' + k * (u + v) + '\\).') };
    },
    verify: function (q) {
      var p = q.p;
      if (p.d === 1) { var tgt = function (x) { return p.p * p.p * x * x - p.r * p.r; }; return q.fns.every(function (f, i) { var eq = [-2, 1, 3, 7].every(function (x) { return f(x) === tgt(x); }); return i === q.answer ? eq : !eq; }); }
      /* b = (f(1) - f(-1)) / 2 */
      var F = function (x) { return p.k * (x + p.u) * (x + p.v); }; return close((F(1) - F(-1)) / 2, q.spr.n);
    } });

  def({ id: 'adv-discriminant', domain: 'adv', diffs: [3], skill: T('Biệt thức và số nghiệm', 'Discriminant and number of solutions'),
    gen: function (h) {
      var a = h.ri(1, 4), m = h.nz(-5, 5), b = 2 * a * m;
      return { p: { a: a, b: b }, spr: spr(a * m * m),
        stem: T('Trong phương trình \\(' + poly([a, b, 0]).replace(/ \+ 0$/, '') + ' + k = 0\\), \\(k\\) là hằng số. Với giá trị nào của \\(k\\) thì phương trình có đúng một nghiệm thực?', 'In the equation \\(' + poly([a, b, 0]).replace(/ \+ 0$/, '') + ' + k = 0\\), \\(k\\) is a constant. For what value of \\(k\\) does the equation have exactly one real solution?'),
        explain: T('Đúng một nghiệm khi \\(\\Delta = b^2 - 4ac = 0\\): \\(' + b * b + ' - 4\\cdot' + a + '\\cdot k = 0\\Rightarrow k = ' + a * m * m + '\\).', 'Exactly one solution when the discriminant \\(b^2 - 4ac = 0\\): \\(' + b * b + ' - 4\\cdot' + a + '\\cdot k = 0\\Rightarrow k = ' + a * m * m + '\\).') };
    },
    verify: function (q) { var p = q.p; return p.b * p.b - 4 * p.a * q.spr.n === 0; } });

  def({ id: 'adv-radical', domain: 'adv', diffs: [3], skill: T('Phương trình chứa căn, nghiệm ngoại lai', 'Radical equations and extraneous solutions'),
    gen: function (h) {
      var b = h.ri(-3, 6), u = h.ri(2, 5), r = b + u, a = u * u - r, x2 = 2 * b + 1 - r;
      var m = mc(h, r, [x2, r + 1, b]);
      return { p: { a: a, b: b, r: r, x2: x2 }, choices: m.choices, answer: m.answer, values: m.values,
        stem: T('Nghiệm của phương trình \\(\\sqrt{x' + pm(a) + '} = x' + pm(-b) + '\\) là bao nhiêu?', 'What is the solution to the equation \\(\\sqrt{x' + pm(a) + '} = x' + pm(-b) + '\\)?'),
        explain: T('Bình phương: \\(x' + pm(a) + ' = (x' + pm(-b) + ')^2\\Rightarrow ' + poly([1, -(2 * b + 1), b * b - a]) + ' = 0\\), cho \\(x = ' + r + '\\) hoặc \\(x = ' + x2 + '\\). Thử lại: với \\(x = ' + x2 + '\\), vế phải bằng \\(' + (x2 - b) + ' < 0\\) nên loại (nghiệm ngoại lai). Đáp án \\(' + r + '\\).', 'Square both sides: \\(x' + pm(a) + ' = (x' + pm(-b) + ')^2\\Rightarrow ' + poly([1, -(2 * b + 1), b * b - a]) + ' = 0\\), giving \\(x = ' + r + '\\) or \\(x = ' + x2 + '\\). Check: at \\(x = ' + x2 + '\\) the right side is \\(' + (x2 - b) + ' < 0\\), so it is extraneous. Answer \\(' + r + '\\).') };
    },
    verify: function (q) { var p = q.p, ok = q.values.map(function (x) { return x + p.a >= 0 && close(Math.sqrt(x + p.a), x - p.b); }); return ok[q.answer] && ok.filter(Boolean).length === 1; } });

  def({ id: 'adv-remainder', domain: 'adv', diffs: [2], skill: T('Đa thức: định lí số dư', 'Polynomials: remainder theorem'),
    gen: function (h) {
      var co = [1, h.ri(-5, 5), h.ri(-8, 8), h.ri(-9, 9)], k = h.nz(-3, 3);
      var val = ((co[0] * k + co[1]) * k + co[2]) * k + co[3];
      return { p: { co: co, k: k }, spr: spr(val),
        stem: T('Khi chia đa thức \\(p(x) = ' + poly(co) + '\\) cho \\(x' + pm(-k) + '\\), số dư là bao nhiêu?', 'What is the remainder when \\(p(x) = ' + poly(co) + '\\) is divided by \\(x' + pm(-k) + '\\)?'),
        explain: T('Định lí số dư: số dư khi chia cho \\(x - (' + k + ')\\) là \\(p(' + k + ') = ' + val + '\\).', 'Remainder theorem: the remainder on division by \\(x - (' + k + ')\\) is \\(p(' + k + ') = ' + val + '\\).') };
    },
    verify: function (q) { /* chia tổng hợp độc lập */ var c = q.p.co, k = q.p.k, acc = 0; c.forEach(function (x) { acc = acc * k + x; }); return acc === q.spr.n; } });

  def({ id: 'adv-intersect', domain: 'adv', diffs: [2, 3], skill: T('Giao điểm parabol và đường thẳng', 'Line–parabola intersections'),
    gen: function (h, d) {
      var r = h.ri(-4, 6), s; do { s = h.ri(-6, 4); } while (s === r);
      var c = h.ri(-6, 6), mm = r + s, dd = c - r * s, big = Math.max(r, s);
      var ask = d === 3 ? 'y' : 'x', val = ask === 'x' ? big : mm * big + dd;
      var m = mc(h, val, ask === 'x' ? [Math.min(r, s), -big, mm] : [mm * Math.min(r, s) + dd, big, big * big]);
      return { p: { c: c, m: mm, d: dd, ask: ask }, choices: m.choices, answer: m.answer, values: m.values,
        stem: T('Đồ thị \\(y = ' + poly([1, 0, c]) + '\\) và \\(y = ' + poly([mm, dd]) + '\\) cắt nhau tại hai điểm. ' + (ask === 'x' ? 'Hoành độ lớn hơn' : 'Tung độ của giao điểm có hoành độ lớn hơn') + ' là bao nhiêu?', 'The graphs of \\(y = ' + poly([1, 0, c]) + '\\) and \\(y = ' + poly([mm, dd]) + '\\) intersect at two points. What is the ' + (ask === 'x' ? 'greater x-coordinate of the intersection points' : 'y-coordinate of the intersection point with the greater x-coordinate') + '?'),
        explain: T('Cho bằng nhau: \\(' + poly([1, -mm, c - dd]) + ' = 0\\Rightarrow x = ' + r + '\\) hoặc \\(x = ' + s + '\\). Hoành độ lớn hơn là \\(' + big + '\\)' + (ask === 'y' ? ', khi đó \\(y = ' + (mm * big + dd) + '\\)' : '') + '.', 'Set equal: \\(' + poly([1, -mm, c - dd]) + ' = 0\\Rightarrow x = ' + r + '\\) or \\(x = ' + s + '\\). The greater x-coordinate is \\(' + big + '\\)' + (ask === 'y' ? ', where \\(y = ' + (mm * big + dd) + '\\)' : '') + '.') };
    },
    verify: function (q) { var p = q.p, D = p.m * p.m - 4 * (p.c - p.d), x = (p.m + Math.sqrt(D)) / 2; return D > 0 && close(q.values[q.answer], p.ask === 'x' ? x : x * x + p.c); } });

  /* ================= PROBLEM-SOLVING & DATA ANALYSIS ================= */
  def({ id: 'psda-percent', domain: 'psda', diffs: [1, 2], skill: T('Phần trăm và thay đổi phần trăm', 'Percentages and percent change'),
    gen: function (h, d) {
      if (d === 1) {
        var P = h.pick([40, 60, 80, 120, 150, 240]), r = h.pick([10, 15, 20, 25, 30, 35]), val = P * (1 - r / 100);
        var m = mc(h, val, [P * r / 100, P - r, P * (1 + r / 100)], function (v) { return money(v); });
        return { p: { P: P, r: r, d: 1 }, choices: m.choices, answer: m.answer, values: m.values,
          stem: T('Một chiếc áo giá ' + money(P) + ' được giảm ' + r + '%. Giá sau khi giảm là bao nhiêu?', 'A jacket that costs ' + money(P) + ' is on sale for ' + r + '% off. What is the sale price?'),
          explain: T('Còn lại \\(' + (100 - r) + '\\%\\): \\(' + P + '\\cdot ' + (1 - r / 100) + ' = ' + num(val) + '\\).', 'You pay \\(' + (100 - r) + '\\%\\): \\(' + P + '\\cdot ' + (1 - r / 100) + ' = ' + num(val) + '\\).') };
      }
      var up = h.pick([10, 20, 25, 50]), dn = h.pick([10, 20, 25, 40]), fin = (100 + up) * (100 - dn) / 100;
      return { p: { up: up, dn: dn, d: 2 }, spr: { n: fin, d: 1, show: num(fin) },
        stem: T('Giá một món hàng tăng ' + up + '%, sau đó giảm ' + dn + '%. Giá cuối bằng \\(p\\%\\) giá ban đầu. Giá trị của \\(p\\) là bao nhiêu?', 'The price of an item increased by ' + up + '% and then decreased by ' + dn + '%. The final price is \\(p\\%\\) of the original price. What is the value of \\(p\\)?'),
        explain: T('\\(' + (1 + up / 100) + '\\cdot ' + (1 - dn / 100) + ' = ' + num(fin / 100) + '\\), tức \\(p = ' + num(fin) + '\\). Không phải \\(100 + ' + up + ' - ' + dn + '\\), vì lần giảm tính trên giá đã tăng.', '\\(' + (1 + up / 100) + '\\cdot ' + (1 - dn / 100) + ' = ' + num(fin / 100) + '\\), so \\(p = ' + num(fin) + '\\). Not \\(100 + ' + up + ' - ' + dn + '\\), because the decrease applies to the increased price.') };
    },
    verify: function (q) { var p = q.p; if (p.d === 1) return close(q.values[q.answer], p.P - p.P * p.r / 100); var x = 100; x += x * p.up / 100; x -= x * p.dn / 100; return close(q.spr.n, x); } });

  def({ id: 'psda-mean', domain: 'psda', diffs: [1, 2], skill: T('Trung bình cộng và trung vị', 'Mean and median'),
    gen: function (h, d) {
      if (d === 1) {
        var n = h.pick([7, 8, 9]), xs = []; for (var i = 0; i < n; i++) xs.push(h.ri(2, 40));
        var s = xs.slice().sort(function (a, b) { return a - b; }), med = n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2, mean = xs.reduce(function (a, b) { return a + b; }, 0) / n;
        var m = mc(h, med, [xs[Math.floor(n / 2)], +mean.toFixed(1), s[n - 1] - s[0], n % 2 ? s[(n + 1) / 2] : s[n / 2]]);
        return { p: { xs: xs }, choices: m.choices, answer: m.answer, values: m.values,
          stem: T('Trung vị của dãy số liệu sau là bao nhiêu? \\[' + xs.join(',\\ ') + '\\]', 'What is the median of the data set below? \\[' + xs.join(',\\ ') + '\\]'),
          explain: T('Sắp xếp: \\(' + s.join(', ') + '\\). ' + (n % 2 ? 'Số ở giữa là \\(' + med + '\\).' : 'Trung bình hai số giữa: \\(\\dfrac{' + s[n / 2 - 1] + ' + ' + s[n / 2] + '}{2} = ' + num(med) + '\\).'), 'Sort: \\(' + s.join(', ') + '\\). ' + (n % 2 ? 'The middle value is \\(' + med + '\\).' : 'Average the two middle values: \\(\\dfrac{' + s[n / 2 - 1] + ' + ' + s[n / 2] + '}{2} = ' + num(med) + '\\).')) };
      }
      var k = h.ri(4, 9), m1 = h.ri(60, 85), m2 = m1 + h.ri(1, 3), v = (k + 1) * m2 - k * m1;
      return { p: { k: k, m1: m1, m2: m2 }, spr: spr(v),
        stem: T('Điểm trung bình của ' + k + ' bài kiểm tra của Lan là ' + m1 + '. Sau bài thứ ' + (k + 1) + ', điểm trung bình là ' + m2 + '. Lan được bao nhiêu điểm ở bài thứ ' + (k + 1) + '?', 'The mean score of a student\'s ' + k + ' tests is ' + m1 + '. After one more test, the mean of all ' + (k + 1) + ' tests is ' + m2 + '. What was the score on the last test?'),
        explain: T('Tổng cũ \\(' + k + '\\cdot ' + m1 + ' = ' + k * m1 + '\\); tổng mới \\(' + (k + 1) + '\\cdot ' + m2 + ' = ' + (k + 1) * m2 + '\\). Hiệu: \\(' + v + '\\).', 'Old total \\(' + k + '\\cdot ' + m1 + ' = ' + k * m1 + '\\); new total \\(' + (k + 1) + '\\cdot ' + m2 + ' = ' + (k + 1) * m2 + '\\). Difference: \\(' + v + '\\).') };
    },
    verify: function (q) { var p = q.p; if (p.xs) { var s = p.xs.slice().sort(function (a, b) { return a - b; }), n = s.length; return close(q.values[q.answer], n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2); } var tot = p.k * p.m1 + q.spr.n; return close(tot / (p.k + 1), p.m2); } });

  def({ id: 'psda-table', domain: 'psda', diffs: [2, 3], skill: T('Bảng hai chiều và xác suất có điều kiện', 'Two-way tables and conditional probability'),
    gen: function (h, d) {
      var g; do { g = [[h.ri(8, 45), h.ri(8, 45)], [h.ri(8, 45), h.ri(8, 45)]]; } while (g[0][0] === g[1][0] || g[1][0] + g[1][1] === g[0][0] + g[1][0]); var rowN = ['Grade 10', 'Grade 11'], rowV = ['Lớp 10', 'Lớp 11'], colN = ['Prefers online', 'Prefers in person'], colV = ['Thích học online', 'Thích học trực tiếp'];
      var tab = function (rn, cn, tot) { return '<table class="sat-tab"><tr><th></th><th>' + cn[0] + '</th><th>' + cn[1] + '</th><th>' + tot + '</th></tr>' + g.map(function (r, i) { return '<tr><th>' + rn[i] + '</th><td>' + r[0] + '</td><td>' + r[1] + '</td><td>' + (r[0] + r[1]) + '</td></tr>'; }).join('') + '<tr><th>' + tot + '</th><td>' + (g[0][0] + g[1][0]) + '</td><td>' + (g[0][1] + g[1][1]) + '</td><td>' + (g[0][0] + g[0][1] + g[1][0] + g[1][1]) + '</td></tr></table>'; };
      var colTot = g[0][0] + g[1][0], all = colTot + g[0][1] + g[1][1];
      var q = { p: { g: g, d: d } };
      if (d === 2) {
        var m = mc(h, g[1][0] / colTot, [g[1][0] / all, g[1][0] / (g[1][0] + g[1][1]), g[0][0] / colTot], function (v) { return '\\(' + (v === g[1][0] / colTot ? ftex(g[1][0], colTot) : v === g[1][0] / all ? ftex(g[1][0], all) : v === g[1][0] / (g[1][0] + g[1][1]) ? ftex(g[1][0], g[1][0] + g[1][1]) : ftex(g[0][0], colTot)) + '\\)'; });
        q.choices = m.choices; q.answer = m.answer; q.values = m.values;
      } else q.spr = spr(g[1][0], colTot);
      q.stem = T('Bảng cho biết hình thức học yêu thích của học sinh hai khối.' + tab(rowV, colV, 'Tổng') + 'Chọn ngẫu nhiên một học sinh trong số những học sinh thích học online. Xác suất học sinh đó thuộc lớp 11 là bao nhiêu?', 'The table shows the preferred learning format of students in two grades.' + tab(rowN, colN, 'Total') + 'A student is selected at random from those who prefer online learning. What is the probability that the student is in grade 11?');
      q.explain = T('Chỉ xét cột "thích online": tổng \\(' + colTot + '\\) học sinh, trong đó lớp 11 có \\(' + g[1][0] + '\\). Xác suất \\(= ' + ftex(g[1][0], colTot) + '\\).', 'Restrict to the "prefers online" column: \\(' + colTot + '\\) students, of whom \\(' + g[1][0] + '\\) are in grade 11. Probability \\(= ' + ftex(g[1][0], colTot) + '\\).');
      return q;
    },
    verify: function (q) { var g = q.p.g, want = g[1][0] / (g[0][0] + g[1][0]); return close(q.spr ? q.spr.n / q.spr.d : q.values[q.answer], want); } });

  def({ id: 'psda-rate', domain: 'psda', diffs: [1, 2], skill: T('Tỉ lệ, tốc độ, đổi đơn vị', 'Ratios, rates and units'),
    gen: function (h, d) {
      if (d === 1) {
        var per = h.pick([2, 3, 4, 5, 6]), pages = per * h.ri(3, 9), mins = per, hrs = h.ri(1, 3), val = pages / mins * 60 * hrs;
        var m = mc(h, val, [pages / mins * hrs, pages * hrs, val / 2]);
        return { p: { pages: pages, mins: mins, hrs: hrs, d: 1 }, choices: m.choices, answer: m.answer, values: m.values,
          stem: T('Một máy in in được ' + pages + ' trang trong ' + mins + ' phút. Với tốc độ đó, trong ' + hrs + ' giờ máy in được bao nhiêu trang?', 'A printer prints ' + pages + ' pages in ' + mins + ' minutes. At this rate, how many pages does it print in ' + hrs + ' hour' + (hrs > 1 ? 's' : '') + '?'),
          explain: T('Tốc độ \\(' + pages / mins + '\\) trang/phút; ' + hrs + ' giờ \\(= ' + 60 * hrs + '\\) phút; \\(' + pages / mins + '\\cdot ' + 60 * hrs + ' = ' + val + '\\).', 'Rate \\(' + pages / mins + '\\) pages per minute; ' + hrs + ' hour(s) \\(= ' + 60 * hrs + '\\) minutes; \\(' + pages / mins + '\\cdot ' + 60 * hrs + ' = ' + val + '\\).') };
      }
      var v = h.pick([36, 54, 72, 90, 108]), t = h.ri(5, 30), dist = v * 1000 / 3600 * t;
      return { p: { v: v, t: t, d: 2 }, spr: spr(dist),
        stem: T('Một xe chạy với tốc độ không đổi ' + v + ' km/h. Trong ' + t + ' giây, xe đi được bao nhiêu mét?', 'A car travels at a constant speed of ' + v + ' kilometers per hour. How many meters does it travel in ' + t + ' seconds?'),
        explain: T('\\(' + v + '\\ \\text{km/h} = \\dfrac{' + v + '\\cdot 1000}{3600} = ' + v / 3.6 + '\\ \\text{m/s}\\); \\(' + v / 3.6 + '\\cdot ' + t + ' = ' + num(dist) + '\\) m.', '\\(' + v + '\\ \\text{km/h} = \\dfrac{' + v + '\\cdot 1000}{3600} = ' + v / 3.6 + '\\ \\text{m/s}\\); \\(' + v / 3.6 + '\\cdot ' + t + ' = ' + num(dist) + '\\) m.') };
    },
    verify: function (q) { var p = q.p; if (p.d === 1) return close(q.values[q.answer], p.pages * (60 * p.hrs / p.mins)); return close(q.spr.n / q.spr.d, p.v * p.t / 3.6); } });

  def({ id: 'psda-percent-of', domain: 'psda', diffs: [2], skill: T('Phần trăm của một số', 'Percent of a quantity'),
    gen: function (h) {
      var x = h.pick([40, 60, 80, 120, 160, 200, 240, 300]), p1 = h.pick([5, 10, 15, 20, 25, 30, 40]), p2 = h.pick([35, 45, 50, 60, 75, 120, 150]);
      var y = x * p1 / 100, val = x * p2 / 100;
      return { p: { x: x, p1: p1, p2: p2 }, spr: spr(val * 100, 100),
        stem: T('Nếu \\(' + p1 + '\\%\\) của một số là \\(' + num(y) + '\\) thì \\(' + p2 + '\\%\\) của số đó là bao nhiêu?', 'If \\(' + p1 + '\\%\\) of a number is \\(' + num(y) + '\\), what is \\(' + p2 + '\\%\\) of the number?'),
        explain: T('Số đó là \\(' + num(y) + '\\div ' + p1 / 100 + ' = ' + x + '\\); \\(' + p2 + '\\%\\) của nó là \\(' + num(val) + '\\).', 'The number is \\(' + num(y) + '\\div ' + p1 / 100 + ' = ' + x + '\\); \\(' + p2 + '\\%\\) of it is \\(' + num(val) + '\\).') };
    },
    verify: function (q) { var p = q.p, n = (p.x * p.p1 / 100) / (p.p1 / 100); return close(n * p.p2 / 100, q.spr.n / q.spr.d); } });

  def({ id: 'psda-spread', domain: 'psda', diffs: [2], skill: T('Độ phân tán: độ lệch chuẩn', 'Spread: standard deviation'),
    gen: function (h) {
      var mu = h.ri(20, 60), small = [], big = [], i;
      for (i = 1; i <= 3; i++) { var s1 = h.ri(1, 2), s2 = h.ri(6, 12); small.push(mu - s1, mu + s1); big.push(mu - s2, mu + s2); }
      var aIsBig = h.R() < 0.5, A = h.shuffle(aIsBig ? big : small), Bs = h.shuffle(aIsBig ? small : big);
      var opts = ['Data set A', 'Data set B', 'The standard deviations are equal.', 'There is not enough information to compare them.'];
      var vi = { 'Data set A': 'Dãy A', 'Data set B': 'Dãy B', 'The standard deviations are equal.': 'Hai độ lệch chuẩn bằng nhau.', 'There is not enough information to compare them.': 'Không đủ thông tin để so sánh.' };
      var correct = aIsBig ? opts[0] : opts[1];
      var m = mc(h, correct, opts.filter(function (o) { return o !== correct; }), function (s) { return s; });
      return { p: { A: A, B: Bs }, choices: m.choices, choicesVi: m.values.map(function (s) { return vi[s]; }), answer: m.answer, values: m.values,
        stem: T('Hai dãy số liệu có cùng trung bình \\(' + mu + '\\). \\[\\text{A: } ' + A.join(',\\ ') + '\\qquad \\text{B: } ' + Bs.join(',\\ ') + '\\] Dãy nào có độ lệch chuẩn lớn hơn?', 'Two data sets both have mean \\(' + mu + '\\). \\[\\text{A: } ' + A.join(',\\ ') + '\\qquad \\text{B: } ' + Bs.join(',\\ ') + '\\] Which data set has the greater standard deviation?'),
        explain: T('Độ lệch chuẩn đo mức các giá trị rời xa trung bình. Các giá trị của ' + (aIsBig ? 'A' : 'B') + ' cách \\(' + mu + '\\) xa hơn nhiều, nên độ lệch chuẩn lớn hơn. Không cần tính chính xác.', 'Standard deviation measures how far values sit from the mean. The values in ' + (aIsBig ? 'A' : 'B') + ' are much farther from \\(' + mu + '\\), so its standard deviation is greater. No exact computation is needed.') };
    },
    verify: function (q) { var sd = function (a) { var m = a.reduce(function (s, x) { return s + x; }, 0) / a.length; return Math.sqrt(a.reduce(function (s, x) { return s + (x - m) * (x - m); }, 0) / a.length); }; var big = sd(q.p.A) > sd(q.p.B) ? 'Data set A' : 'Data set B'; return q.values[q.answer] === big; } });

  /* ================= GEOMETRY & TRIGONOMETRY ================= */
  var TRIPLES = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29]];
  def({ id: 'geo-pyth', domain: 'geo', diffs: [1, 2], skill: T('Định lí Pythagore', 'Pythagorean theorem'),
    gen: function (h, d) {
      var t = h.pick(TRIPLES), k = d === 1 ? h.ri(1, 3) : h.ri(1, 2), a = t[0] * k, b = t[1] * k, c = t[2] * k;
      if (d === 1) {
        var m = mc(h, c, [a + b, Math.round(Math.sqrt(b * b - a * a) * 100) / 100, c + k]);
        return { p: { a: a, b: b, ask: 'c' }, choices: m.choices, answer: m.answer, values: m.values,
          stem: T('Tam giác vuông có hai cạnh góc vuông dài \\(' + a + '\\) và \\(' + b + '\\). Cạnh huyền dài bao nhiêu?', 'A right triangle has legs of lengths \\(' + a + '\\) and \\(' + b + '\\). What is the length of the hypotenuse?'),
          explain: T('\\(c = \\sqrt{' + a + '^2 + ' + b + '^2} = \\sqrt{' + (a * a + b * b) + '} = ' + c + '\\).', '\\(c = \\sqrt{' + a + '^2 + ' + b + '^2} = \\sqrt{' + (a * a + b * b) + '} = ' + c + '\\).') };
      }
      return { p: { c: c, a: a, ask: 'b' }, spr: spr(b),
        stem: T('Tam giác vuông có cạnh huyền \\(' + c + '\\) và một cạnh góc vuông \\(' + a + '\\). Cạnh góc vuông còn lại dài bao nhiêu?', 'A right triangle has a hypotenuse of length \\(' + c + '\\) and one leg of length \\(' + a + '\\). What is the length of the other leg?'),
        explain: T('\\(\\sqrt{' + c + '^2 - ' + a + '^2} = \\sqrt{' + (c * c - a * a) + '} = ' + b + '\\).', '\\(\\sqrt{' + c + '^2 - ' + a + '^2} = \\sqrt{' + (c * c - a * a) + '} = ' + b + '\\).') };
    },
    verify: function (q) { var p = q.p; return p.ask === 'c' ? close(Math.hypot(p.a, p.b), q.values[q.answer]) : close(Math.sqrt(p.c * p.c - p.a * p.a), q.spr.n); } });

  def({ id: 'geo-trig', domain: 'geo', diffs: [2, 3], skill: T('Tỉ số lượng giác trong tam giác vuông', 'Right-triangle trigonometry'),
    gen: function (h, d) {
      var t = h.pick(TRIPLES), k = h.ri(1, 3), opp = t[0] * k, adj = t[1] * k, hyp = t[2] * k;
      if (h.R() < 0.5) { var tmp = opp; opp = adj; adj = tmp; }
      if (d === 2) {
        var fn = h.pick(['sin', 'cos', 'tan']), val = { sin: [opp, hyp], cos: [adj, hyp], tan: [opp, adj] }[fn];
        return { p: { opp: opp, adj: adj, hyp: hyp, fn: fn, d: 2 }, spr: spr(val[0], val[1]),
          stem: T('Trong tam giác \\(ABC\\) vuông tại \\(C\\), \\(BC = ' + opp + '\\), \\(AC = ' + adj + '\\) và \\(AB = ' + hyp + '\\). Giá trị của \\(\\' + fn + ' A\\) là bao nhiêu?', 'In triangle \\(ABC\\), angle \\(C\\) is a right angle, \\(BC = ' + opp + '\\), \\(AC = ' + adj + '\\), and \\(AB = ' + hyp + '\\). What is the value of \\(\\' + fn + ' A\\)?'),
          explain: T('Với góc \\(A\\): cạnh đối \\(BC = ' + opp + '\\), cạnh kề \\(AC = ' + adj + '\\), cạnh huyền \\(' + hyp + '\\). \\(\\' + fn + ' A = ' + ftex(val[0], val[1]) + '\\).', 'For angle \\(A\\): opposite \\(BC = ' + opp + '\\), adjacent \\(AC = ' + adj + '\\), hypotenuse \\(' + hyp + '\\). \\(\\' + fn + ' A = ' + ftex(val[0], val[1]) + '\\).') };
      }
      /* d = 3: sin x = cos(90 - x) */
      return { p: { opp: opp, hyp: hyp, d: 3 }, spr: spr(opp, hyp),
        stem: T('Trong một tam giác vuông, một góc nhọn có số đo \\(x^\\circ\\) và \\(\\sin(x^\\circ) = ' + ftex(opp, hyp) + '\\). Giá trị của \\(\\cos((90 - x)^\\circ)\\) là bao nhiêu?', 'In a right triangle, one acute angle measures \\(x^\\circ\\) and \\(\\sin(x^\\circ) = ' + ftex(opp, hyp) + '\\). What is the value of \\(\\cos((90 - x)^\\circ)\\)?'),
        explain: T('Hai góc nhọn của tam giác vuông phụ nhau: \\(x^\\circ\\) và \\((90 - x)^\\circ\\). Cạnh đối của góc này là cạnh kề của góc kia, nên \\(\\cos((90 - x)^\\circ) = \\sin(x^\\circ) = ' + ftex(opp, hyp) + '\\).', 'The two acute angles of a right triangle are complementary: \\(x^\\circ\\) and \\((90 - x)^\\circ\\). The side opposite one is adjacent to the other, so \\(\\cos((90 - x)^\\circ) = \\sin(x^\\circ) = ' + ftex(opp, hyp) + '\\).') };
    },
    verify: function (q) { var p = q.p, v = q.spr.n / q.spr.d; if (p.d === 3) { var x = Math.asin(p.opp / p.hyp); return p.opp < p.hyp && close(Math.cos(Math.PI / 2 - x), v); } var A = Math.atan2(p.opp, p.adj); return close(p.opp * p.opp + p.adj * p.adj, p.hyp * p.hyp) && close(v, Math[p.fn](A)); } });

  def({ id: 'geo-circle-eq', domain: 'geo', diffs: [2, 3], skill: T('Phương trình đường tròn', 'Equations of circles'),
    gen: function (h, d) {
      var a = h.nz(-7, 7), b; do { b = h.nz(-7, 7); } while (Math.abs(b) === Math.abs(a)); var r = h.ri(2, 9), D = -2 * a, E = -2 * b, F = a * a + b * b - r * r;
      var eq = 'x^2 + y^2' + (D ? pm(D) + 'x' : '') + (E ? pm(E) + 'y' : '') + (F ? pm(F) : '') + ' = 0';
      if (d === 3) return { p: { D: D, E: E, F: F, ask: 'r' }, spr: spr(r),
        stem: T('Đường tròn trong mặt phẳng \\(xy\\) có phương trình \\(' + eq + '\\). Bán kính của đường tròn là bao nhiêu?', 'A circle in the xy-plane has equation \\(' + eq + '\\). What is the length of the radius of the circle?'),
        explain: T('Hoàn thành bình phương: \\((x' + pm(-a) + ')^2 + (y' + pm(-b) + ')^2 = ' + (a * a + b * b - F) + '\\), nên \\(r = \\sqrt{' + r * r + '} = ' + r + '\\).', 'Complete the square: \\((x' + pm(-a) + ')^2 + (y' + pm(-b) + ')^2 = ' + (a * a + b * b - F) + '\\), so \\(r = \\sqrt{' + r * r + '} = ' + r + '\\).') };
      var eq2 = '(x' + pm(-a) + ')^2 + (y' + pm(-b) + ')^2 = ' + r * r, f = function (v) { return '\\((' + v[0] + ', ' + v[1] + ')\\)'; };
      var m = mc(h, a + ',' + b, [(-a) + ',' + (-b), b + ',' + a, (-a) + ',' + b], function (s) { return f(s.split(',')); });
      return { p: { a: a, b: b, r: r, ask: 'c' }, choices: m.choices, answer: m.answer, values: m.values,
        stem: T('Tâm của đường tròn \\(' + eq2 + '\\) có tọa độ nào?', 'What are the coordinates of the center of the circle \\(' + eq2 + '\\)?'),
        explain: T('Dạng \\((x - h)^2 + (y - k)^2 = r^2\\) có tâm \\((h, k)\\): tâm \\((' + a + ', ' + b + ')\\). Chú ý đổi dấu.', 'The form \\((x - h)^2 + (y - k)^2 = r^2\\) has center \\((h, k)\\): \\((' + a + ', ' + b + ')\\). Watch the signs.') };
    },
    verify: function (q) { var p = q.p; if (p.ask === 'r') return close(Math.sqrt(p.D * p.D / 4 + p.E * p.E / 4 - p.F), q.spr.n); var c = q.values[q.answer].split(',').map(Number); return c[0] === p.a && c[1] === p.b; } });

  def({ id: 'geo-arc', domain: 'geo', diffs: [2, 3], skill: T('Độ dài cung, diện tích hình quạt', 'Arc length and sector area'),
    gen: function (h, d) {
      var th, r, kind = d === 3 ? 'area' : 'arc', n, dd = 360;
      do { th = h.pick([30, 40, 45, 60, 72, 80, 90, 120, 135, 150, 216, 240]); r = h.ri(2, 12); n = kind === 'arc' ? th * 2 * r : th * r * r; } while (fstr(n, dd).length > 5);
      return { p: { th: th, r: r, kind: kind }, spr: spr(n, dd),
        stem: kind === 'arc' ? T('Đường tròn bán kính \\(' + r + '\\) có cung chắn góc ở tâm \\(' + th + '^\\circ\\). Độ dài cung là \\(a\\pi\\). Giá trị của \\(a\\)?', 'A circle has radius \\(' + r + '\\). An arc of the circle has a central angle of \\(' + th + '^\\circ\\). The length of the arc is \\(a\\pi\\). What is the value of \\(a\\)?') : T('Hình quạt có bán kính \\(' + r + '\\) và góc ở tâm \\(' + th + '^\\circ\\) có diện tích \\(a\\pi\\). Giá trị của \\(a\\)?', 'A sector of a circle with radius \\(' + r + '\\) has a central angle of \\(' + th + '^\\circ\\). The area of the sector is \\(a\\pi\\). What is the value of \\(a\\)?'),
        explain: kind === 'arc' ? T('\\(\\dfrac{' + th + '}{360}\\cdot 2\\pi\\cdot ' + r + ' = ' + ftex(n, dd) + '\\pi\\).', '\\(\\dfrac{' + th + '}{360}\\cdot 2\\pi\\cdot ' + r + ' = ' + ftex(n, dd) + '\\pi\\).') : T('\\(\\dfrac{' + th + '}{360}\\cdot\\pi\\cdot ' + r + '^2 = ' + ftex(n, dd) + '\\pi\\).', '\\(\\dfrac{' + th + '}{360}\\cdot\\pi\\cdot ' + r + '^2 = ' + ftex(n, dd) + '\\pi\\).') };
    },
    verify: function (q) { var p = q.p, rad = p.th * Math.PI / 180, L = p.kind === 'arc' ? rad * p.r : rad * p.r * p.r / 2; return close(L, q.spr.n / q.spr.d * Math.PI); } });

  def({ id: 'geo-volume', domain: 'geo', diffs: [1, 2, 3], skill: T('Thể tích khối trụ, nón, cầu', 'Volume of cylinders, cones and spheres'),
    gen: function (h, d) {
      var shape = ['cyl', 'cone', 'sph'][d - 1], r = shape === 'sph' ? 3 * h.ri(1, 3) : h.ri(2, 8), ht = shape === 'cone' ? 3 * h.ri(1, 5) : h.ri(2, 12);
      var k = shape === 'cyl' ? r * r * ht : shape === 'cone' ? r * r * ht / 3 : 4 * r * r * r / 3;
      var nm = { cyl: ['Hình trụ', 'A right circular cylinder'], cone: ['Hình nón', 'A right circular cone'], sph: ['Hình cầu', 'A sphere'] }[shape];
      var fm = { cyl: 'V = \\pi r^2 h', cone: 'V = \\tfrac13\\pi r^2 h', sph: 'V = \\tfrac43\\pi r^3' }[shape];
      return { p: { shape: shape, r: r, h: ht }, spr: spr(k),
        stem: T(nm[0] + ' có bán kính \\(' + r + '\\)' + (shape !== 'sph' ? ' và chiều cao \\(' + ht + '\\)' : '') + '. Thể tích là \\(k\\pi\\). Giá trị của \\(k\\)?', nm[1] + ' has radius \\(' + r + '\\)' + (shape !== 'sph' ? ' and height \\(' + ht + '\\)' : '') + '. Its volume is \\(k\\pi\\). What is the value of \\(k\\)?'),
        explain: T('\\(' + fm + '\\Rightarrow k = ' + k + '\\).', '\\(' + fm + '\\Rightarrow k = ' + k + '\\).') };
    },
    verify: function (q) { var p = q.p, V = p.shape === 'cyl' ? Math.PI * p.r * p.r * p.h : p.shape === 'cone' ? Math.PI * p.r * p.r * p.h / 3 : 4 / 3 * Math.PI * Math.pow(p.r, 3); return close(V, q.spr.n * Math.PI); } });

  def({ id: 'geo-similar', domain: 'geo', diffs: [2, 3], skill: T('Tam giác đồng dạng: tỉ số diện tích', 'Similar figures: scale and area'),
    gen: function (h, d) {
      var s1 = h.ri(2, 6), s2; do { s2 = h.ri(3, 12); } while (s2 <= s1 || gcd(s1, s2) !== 1 && d === 3);
      var A1 = s1 * s1 * h.ri(1, 4), A2n = A1 * s2 * s2, A2d = s1 * s1;
      var val = A2n / A2d;
      var m = mc(h, val, [A1 * s2 / s1, A1 * Math.pow(s2 / s1, 3), A1 + (s2 - s1)]);
      return { p: { s1: s1, s2: s2, A1: A1 }, choices: m.choices, answer: m.answer, values: m.values,
        stem: T('Tam giác \\(PQR\\) đồng dạng với tam giác \\(XYZ\\), với \\(PQ = ' + s1 + '\\) tương ứng với \\(XY = ' + s2 + '\\). Diện tích \\(PQR\\) là \\(' + A1 + '\\). Diện tích \\(XYZ\\) là bao nhiêu?', 'Triangle \\(PQR\\) is similar to triangle \\(XYZ\\), where side \\(PQ = ' + s1 + '\\) corresponds to side \\(XY = ' + s2 + '\\). The area of triangle \\(PQR\\) is \\(' + A1 + '\\). What is the area of triangle \\(XYZ\\)?'),
        explain: T('Tỉ số đồng dạng \\(k = ' + ftex(s2, s1) + '\\); diện tích nhân với \\(k^2 = ' + ftex(s2 * s2, s1 * s1) + '\\): \\(' + A1 + '\\cdot ' + ftex(s2 * s2, s1 * s1) + ' = ' + num(val) + '\\).', 'Scale factor \\(k = ' + ftex(s2, s1) + '\\); areas scale by \\(k^2 = ' + ftex(s2 * s2, s1 * s1) + '\\): \\(' + A1 + '\\cdot ' + ftex(s2 * s2, s1 * s1) + ' = ' + num(val) + '\\).') };
    },
    verify: function (q) { var p = q.p; /* dựng tam giác cụ thể: đáy s, cao tỉ lệ */ var base1 = p.s1, h1 = 2 * p.A1 / base1, k = p.s2 / p.s1; return close(0.5 * base1 * k * h1 * k, q.values[q.answer]); } });

  def({ id: 'geo-radian', domain: 'geo', diffs: [1, 2], skill: T('Đổi độ sang radian', 'Degrees and radians'),
    gen: function (h, d) {
      var deg = h.pick(d === 1 ? [30, 45, 60, 90, 120, 135, 150, 180, 270] : [20, 36, 40, 75, 105, 210, 225, 300, 330]);
      var r = red(deg, 180);
      var f = function (sv) { var rr = sv.split('/').map(Number); return '\\(' + (rr[1] === 1 ? (rr[0] === 1 ? '' : rr[0]) + '\\pi' : '\\frac{' + (rr[0] === 1 ? '' : rr[0]) + '\\pi}{' + rr[1] + '}') + '\\)'; };
      var rs = function (n, dd) { var x = red(n, dd); return x[0] + '/' + x[1]; };
      var m = mc(h, rs(deg, 180), [rs(deg, 360), rs(180, deg), rs(deg, 90), rs(deg, 60)], f);
      return { p: { deg: deg }, choices: m.choices, answer: m.answer, values: m.values,
        stem: T('Góc \\(' + deg + '^\\circ\\) bằng bao nhiêu radian?', 'What is the measure of a \\(' + deg + '^\\circ\\) angle, in radians?'),
        explain: T('\\(' + deg + '\\cdot\\dfrac{\\pi}{180} = ' + (r[1] === 1 ? r[0] : '\\dfrac{' + r[0] + '}{' + r[1] + '}') + '\\pi\\).', '\\(' + deg + '\\cdot\\dfrac{\\pi}{180} = ' + (r[1] === 1 ? r[0] : '\\dfrac{' + r[0] + '}{' + r[1] + '}') + '\\pi\\).') };
    },
    verify: function (q) { var v = q.values[q.answer].split('/').map(Number); return close(v[0] / v[1] * Math.PI, q.p.deg * Math.PI / 180); } });

  def({ id: 'geo-angles', domain: 'geo', diffs: [1], skill: T('Góc trong tam giác', 'Angles in triangles'),
    gen: function (h) {
      var ratios = [[1, 2, 3], [2, 3, 4], [1, 3, 5], [3, 4, 5], [2, 3, 7], [1, 4, 7], [4, 5, 9], [5, 6, 7]], r = h.pick(ratios), s = r[0] + r[1] + r[2], u = 180 / s;
      var big = r[2] * u;
      var m = mc(h, big, [r[1] * u, r[2] * 10, 180 - r[2] * u, r[0] * u]);
      return { p: { r: r }, choices: m.choices, answer: m.answer, values: m.values,
        stem: T('Số đo ba góc của một tam giác tỉ lệ với \\(' + r.join(' : ') + '\\). Góc lớn nhất bằng bao nhiêu độ?', 'The measures of the three angles of a triangle are in the ratio \\(' + r.join(' : ') + '\\). What is the measure, in degrees, of the largest angle?'),
        explain: T('Tổng ba góc \\(180^\\circ\\) chia thành \\(' + s + '\\) phần, mỗi phần \\(' + num(u) + '^\\circ\\). Góc lớn nhất \\(' + r[2] + '\\cdot ' + num(u) + ' = ' + num(big) + '^\\circ\\).', 'The \\(180^\\circ\\) total splits into \\(' + s + '\\) parts of \\(' + num(u) + '^\\circ\\). The largest angle is \\(' + r[2] + '\\cdot ' + num(u) + ' = ' + num(big) + '^\\circ\\).') };
    },
    verify: function (q) { var r = q.p.r, x = q.values[q.answer]; /* góc nhỏ = x*r0/r2, tổng = 180 */ return close(x * (r[0] + r[1] + r[2]) / r[2], 180) && q.values.every(function (v, i) { return i === q.answer || v !== x; }); } });

  /* ---------- API ---------- */
  var byId = {}; B.forEach(function (t) { byId[t.id] = t; });
  function make(tid, seed, d) {
    var t = byId[tid]; if (!t) return null;
    if (t.diffs.indexOf(d) < 0) d = t.diffs[Math.min(t.diffs.length - 1, Math.max(0, d - t.diffs[0]))];
    var q, tries = 0;
    for (;;) {
      q = t.gen(helper(rng(seed)), d);
      if (t.post) t.post(q);
      var okMc = !q.choices || (q.choices.length === 4 && new Set(q.choices).size === 4);
      var okSpr = !q.spr || q.spr.show.replace('-', '').length <= 5;
      if ((okMc && okSpr) || ++tries > 30) break;
      seed = (seed * 1103515245 + 12345) >>> 0;
    }
    q.tid = tid; q.seed = seed; q.d = d; q.domain = t.domain; q.skill = t.skill;
    q.type = q.spr ? 'spr' : 'mc';
    return q;
  }
  /* SAT chấp nhận phân số hoặc số thập phân "đủ chỗ" (tối đa 5 ký tự, 6 nếu âm) */
  function checkSpr(q, raw) {
    var s = String(raw || '').trim().replace(/\s+/g, '').replace(/^\+/, '').replace(',', '.');
    if (!s) return false;
    var val = q.spr.n / q.spr.d, v;
    if (/^-?\d+\/\d+$/.test(s)) { var pr = s.split('/'); if (+pr[1] === 0) return false; v = +pr[0] / +pr[1]; return close(v, val); }
    if (!/^-?(\d+\.?\d*|\.\d+)$/.test(s)) return false;
    v = parseFloat(s); if (close(v, val)) return true;
    var dec = (s.split('.')[1] || '').length, len = s.replace('-', '').length;
    return dec > 0 && len >= 5 && Math.abs(v - val) < Math.pow(10, -dec);
  }
  root.SATBank = { templates: B, byId: byId, make: make, checkSpr: checkSpr, DOMAINS: DOMAINS, _helpers: { fstr: fstr, red: red } };
})(typeof window !== 'undefined' ? window : globalThis);
