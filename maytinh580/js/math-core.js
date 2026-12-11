/* =====================================================================
 *  math-core.js — Lõi tính toán cho Máy tính khoa học 580X (web)
 *  Gồm: bảng token, bộ phân tích cú pháp, bộ tính (số thực / số phức /
 *  ma trận / vectơ / cơ số N), tích phân, đạo hàm, SOLVE, định dạng kết quả
 *  (phân số, căn thức, π), thống kê, phân phối xác suất, giải phương trình.
 * ===================================================================== */
(function (root) {
  'use strict';

  // ------------------------------------------------------------------
  // Lỗi
  // ------------------------------------------------------------------
  var ERR = {
    SYN: 'Syntax ERROR', MATH: 'Math ERROR', DIM: 'Dimension ERROR',
    ARG: 'Argument ERROR', TIME: 'Time Out'
  };
  function CalcError(type, pos) {
    this.type = type; this.pos = pos; this.message = type;
  }
  CalcError.prototype = Object.create(Error.prototype);
  function fail(t, pos) { throw new CalcError(t, pos); }

  // ------------------------------------------------------------------
  // Tiện ích số
  // ------------------------------------------------------------------
  function r15(x) {
    if (!isFinite(x) || x === 0) return x;
    return +x.toPrecision(15);
  }
  function chk(x) {
    if (typeof x !== 'number' || !isFinite(x)) fail(ERR.MATH);
    if (Math.abs(x) >= 1e100) fail(ERR.MATH);
    return x;
  }
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
  function digits(n) { return String(Math.abs(Math.round(n))).length; }

  // Liên phân số -> p/q
  function toFrac(x, maxDen, tol) {
    if (!isFinite(x)) return null;
    tol = tol == null ? 1e-12 : tol;
    var s = x < 0 ? -1 : 1; x = Math.abs(x);
    var h1 = 1, h0 = 0, k1 = 0, k0 = 1, b = x;
    for (var i = 0; i < 64; i++) {
      var a = Math.floor(b);
      var h2 = a * h1 + h0, k2 = a * k1 + k0;
      if (k2 > maxDen) break;
      h0 = h1; h1 = h2; k0 = k1; k1 = k2;
      if (Math.abs(x - h1 / k1) <= tol * Math.max(x, 1e-300) + 1e-300) return { p: s * h1, q: k1 };
      var fr = b - a;
      if (fr < 1e-15) break;
      b = 1 / fr;
    }
    return null;
  }

  // ------------------------------------------------------------------
  // Số phức
  // ------------------------------------------------------------------
  function Cx(re, im) { this.re = re; this.im = im || 0; }
  function cx(a, b) { return new Cx(a, b || 0); }
  function isCx(v) { return v instanceof Cx; }
  function snapAdd(x, a, b) {
    var m = Math.max(Math.abs(a), Math.abs(b));
    return Math.abs(x) <= m * 1e-14 ? 0 : x;
  }
  var Cm = {
    add: function (a, b) { return cx(snapAdd(a.re + b.re, a.re, b.re), snapAdd(a.im + b.im, a.im, b.im)); },
    sub: function (a, b) { return cx(snapAdd(a.re - b.re, a.re, b.re), snapAdd(a.im - b.im, a.im, b.im)); },
    mul: function (a, b) {
      if (a.im === 0 && b.im === 0) return cx(a.re * b.re);
      return cx(snapAdd(a.re * b.re - a.im * b.im, a.re * b.re, a.im * b.im),
                snapAdd(a.re * b.im + a.im * b.re, a.re * b.im, a.im * b.re));
    },
    div: function (a, b) {
      if (b.re === 0 && b.im === 0) fail(ERR.MATH);
      if (a.im === 0 && b.im === 0) return cx(a.re / b.re);
      var d = b.re * b.re + b.im * b.im;
      return cx((a.re * b.re + a.im * b.im) / d, (a.im * b.re - a.re * b.im) / d);
    },
    neg: function (a) { return cx(-a.re, -a.im); },
    abs: function (a) { return Math.hypot(a.re, a.im); },
    arg: function (a) { return Math.atan2(a.im, a.re); },
    exp: function (a) { var e = Math.exp(a.re); return a.im === 0 ? cx(e) : cx(e * Math.cos(a.im), e * Math.sin(a.im)); },
    ln: function (a) { if (a.re === 0 && a.im === 0) fail(ERR.MATH); return cx(Math.log(Cm.abs(a)), Cm.arg(a)); },
    sqrt: function (a) {
      if (a.im === 0 && a.re >= 0) return cx(Math.sqrt(a.re));
      var r = Cm.abs(a);
      var re = Math.sqrt((r + a.re) / 2), im = Math.sqrt(Math.max(0, (r - a.re) / 2));
      return cx(re, a.im < 0 ? -im : im);
    },
    pow: function (a, b) {
      if (b.im === 0 && Number.isInteger(b.re) && Math.abs(b.re) <= 4096 && a.im !== 0) {
        var n = Math.abs(b.re), r = cx(1), base = a;
        while (n) { if (n & 1) r = Cm.mul(r, base); base = Cm.mul(base, base); n = Math.floor(n / 2); }
        return b.re < 0 ? Cm.div(cx(1), r) : r;
      }
      if (a.im === 0 && b.im === 0) {
        var x = a.re, y = b.re;
        if (x === 0) { if (y > 0) return cx(0); fail(ERR.MATH); }
        if (x > 0 || Number.isInteger(y)) return cx(Math.pow(x, y));
        var f = toFrac(y, 1000);
        if (f && Math.abs(f.q) % 2 === 1) {
          var v = Math.pow(-x, y);
          return cx(Math.abs(f.p) % 2 === 0 ? v : -v);
        }
      }
      if (a.re === 0 && a.im === 0) { if (b.re > 0) return cx(0); fail(ERR.MATH); }
      return Cm.exp(Cm.mul(b, Cm.ln(a)));
    }
  };

  // ------------------------------------------------------------------
  // Bảng hằng số khoa học & đổi đơn vị
  // ------------------------------------------------------------------
  var CONSTANTS = [
    ['c_mp', 'mₚ', 'Khối lượng proton', 1.67262192369e-27, 'kg'],
    ['c_mn', 'mₙ', 'Khối lượng neutron', 1.67492749804e-27, 'kg'],
    ['c_me', 'mₑ', 'Khối lượng electron', 9.1093837015e-31, 'kg'],
    ['c_mmu', 'mμ', 'Khối lượng muon', 1.883531627e-28, 'kg'],
    ['c_a0', 'a₀', 'Bán kính Bohr', 5.29177210903e-11, 'm'],
    ['c_h', 'ℎ', 'Hằng số Planck', 6.62607015e-34, 'J·s'],
    ['c_muN', 'μN', 'Magneton hạt nhân', 5.0507837461e-27, 'J/T'],
    ['c_muB', 'μB', 'Magneton Bohr', 9.2740100783e-24, 'J/T'],
    ['c_hbar', 'ℏ', 'Hằng số Planck rút gọn', 1.054571817e-34, 'J·s'],
    ['c_alpha', 'α', 'Hằng số cấu trúc tinh tế', 7.2973525693e-3, ''],
    ['c_re', 'rₑ', 'Bán kính electron cổ điển', 2.8179403262e-15, 'm'],
    ['c_lc', 'λc', 'Bước sóng Compton', 2.42631023867e-12, 'm'],
    ['c_gp', 'γₚ', 'Tỉ số từ hồi chuyển proton', 2.6752218744e8, '1/(s·T)'],
    ['c_lcp', 'λcp', 'Bước sóng Compton proton', 1.32140985539e-15, 'm'],
    ['c_lcn', 'λcn', 'Bước sóng Compton neutron', 1.31959090581e-15, 'm'],
    ['c_Rinf', 'R∞', 'Hằng số Rydberg', 10973731.56816, '1/m'],
    ['c_u', 'u', 'Đơn vị khối lượng nguyên tử', 1.6605390666e-27, 'kg'],
    ['c_mup', 'μₚ', 'Mômen từ proton', 1.41060679736e-26, 'J/T'],
    ['c_mue', 'μₑ', 'Mômen từ electron', -9.2847647043e-24, 'J/T'],
    ['c_mun', 'μₙ', 'Mômen từ neutron', -9.6623651e-27, 'J/T'],
    ['c_mumu', 'μμ', 'Mômen từ muon', -4.4904483e-26, 'J/T'],
    ['c_F', '𝐅', 'Hằng số Faraday', 96485.33212, 'C/mol'],
    ['c_e', 'qₑ', 'Điện tích nguyên tố', 1.602176634e-19, 'C'],
    ['c_NA', 'Nᴀ', 'Số Avogadro', 6.02214076e23, '1/mol'],
    ['c_k', 'k', 'Hằng số Boltzmann', 1.380649e-23, 'J/K'],
    ['c_Vm', 'Vm', 'Thể tích mol khí lý tưởng (273.15K, 100kPa)', 22.71095464e-3, 'm³/mol'],
    ['c_R', 'R', 'Hằng số khí', 8.314462618, 'J/(mol·K)'],
    ['c_c0', 'c₀', 'Tốc độ ánh sáng trong chân không', 299792458, 'm/s'],
    ['c_C1', 'C₁', 'Hằng số bức xạ thứ nhất', 3.741771852e-16, 'W·m²'],
    ['c_C2', 'C₂', 'Hằng số bức xạ thứ hai', 1.438776877e-2, 'm·K'],
    ['c_sigma', 'σ', 'Hằng số Stefan–Boltzmann', 5.670374419e-8, 'W/(m²·K⁴)'],
    ['c_eps0', 'ε₀', 'Hằng số điện', 8.8541878128e-12, 'F/m'],
    ['c_mu0', 'μ₀', 'Hằng số từ', 1.25663706212e-6, 'N/A²'],
    ['c_phi0', 'Φ₀', 'Lượng tử từ thông', 2.067833848e-15, 'Wb'],
    ['c_g', 'g', 'Gia tốc trọng trường chuẩn', 9.80665, 'm/s²'],
    ['c_atm', 'atm', 'Áp suất khí quyển chuẩn', 101325, 'Pa'],
    ['c_RK', 'Rᴋ', 'Hằng số von Klitzing', 25812.80745, 'Ω'],
    ['c_KJ', 'Kᴊ', 'Hằng số Josephson', 483597.8484e9, 'Hz/V'],
    ['c_G', 'G', 'Hằng số hấp dẫn', 6.6743e-11, 'm³/(kg·s²)'],
    ['c_t', 't', 'Nhiệt độ Celsius ứng 0°C', 273.15, 'K'],
    ['c_Z0', 'Z₀', 'Trở kháng chân không', 376.730313668, 'Ω']
  ];

  var CONVERSIONS = [
    ['in', 'cm', 2.54], ['ft', 'm', 0.3048], ['yd', 'm', 0.9144], ['mile', 'km', 1.609344],
    ['n mile', 'm', 1852], ['pc', 'km', 3.0856775814913673e13], ['acre', 'm²', 4046.8564224],
    ['gal(US)', 'ℓ', 3.785411784], ['gal(UK)', 'ℓ', 4.54609], ['km/h', 'm/s', 1 / 3.6],
    ['oz', 'g', 28.349523125], ['lb', 'kg', 0.45359237], ['atm', 'Pa', 101325],
    ['mmHg', 'Pa', 133.322387415], ['hp', 'kW', 0.745699872], ['kgf/cm²', 'Pa', 98066.5],
    ['kgf•m', 'J', 9.80665], ['lbf/in²', 'kPa', 6.894757293168], ['cal', 'J', 4.184],
    ['°F', '°C', 'F2C']
  ];

  // ------------------------------------------------------------------
  // Bảng token
  //  k: d=chữ số | op=toán tử | post=hậu tố | fn=hàm có "(" | v=giá trị
  //     lp/rp/comma/colon | powk=^( ˣ√( | bp=tiền tố cơ số | pre=√ không ngoặc
  // ------------------------------------------------------------------
  var TOK = {};
  function def(id, t, k, extra) { TOK[id] = { t: t, k: k }; if (extra) for (var e in extra) TOK[id][e] = extra[e]; }
  for (var d = 0; d < 10; d++) def(String(d), String(d), 'd');
  def('.', '.', 'd'); def('E', 'ᴇ', 'd');
  'ABCDEF'.split('').forEach(function (L) { def('h' + L, L, 'd', { hex: true }); });

  def('add', '+', 'op'); def('sub', '−', 'op'); def('mul', '×', 'op'); def('div', '÷', 'op');
  def('frac', '⌟', 'op'); def('npr', '𝐏', 'op'); def('ncr', '𝐂', 'op'); def('divr', '÷R', 'op');
  def('dot', '•', 'op'); def('angle', '∠', 'op');
  def('and', ' and ', 'op'); def('or', ' or ', 'op'); def('xor', ' xor ', 'op'); def('xnor', ' xnor ', 'op');
  def('eq', '=', 'op'); def('lt', '<', 'op'); def('gt', '>', 'op'); def('le', '≤', 'op'); def('ge', '≥', 'op'); def('ne', '≠', 'op');
  def('powc', '^', 'op');
  def('lp', '(', 'lp'); def('rp', ')', 'rp'); def('comma', ',', 'comma'); def('colon', ':', 'colon');
  def('pow', '^(', 'powk'); def('xroot', 'ˣ√(', 'powk');
  def('sqrtp', '√', 'pre');

  def('sq', '²', 'post'); def('cube', '³', 'post'); def('inv', '⁻¹', 'post'); def('fact', '!', 'post');
  def('pct', '%', 'post'); def('dms', '°', 'post');
  def('unitD', '°', 'post'); def('unitR', 'ʳ', 'post'); def('unitG', 'ᵍ', 'post');
  def('toPolar', '▸r∠θ', 'post'); def('toRect', '▸a+bi', 'post');
  CONVERSIONS.forEach(function (c, i) {
    def('cv' + i + 'f', c[0] + '▸' + c[1], 'post', { conv: i, dir: 1 });
    def('cv' + i + 'r', c[1] + '▸' + c[0], 'post', { conv: i, dir: -1 });
  });

  var FN = [
    ['sin', 'sin('], ['cos', 'cos('], ['tan', 'tan('],
    ['asin', 'sin⁻¹('], ['acos', 'cos⁻¹('], ['atan', 'tan⁻¹('],
    ['sinh', 'sinh('], ['cosh', 'cosh('], ['tanh', 'tanh('],
    ['asinh', 'sinh⁻¹('], ['acosh', 'cosh⁻¹('], ['atanh', 'tanh⁻¹('],
    ['log', 'log('], ['log10', 'log10('], ['ln', 'ln('], ['sqrt', '√('], ['cbrt', '∛('], ['pow10', '10^('], ['exp', 'e^('],
    ['abs', 'Abs('], ['pol', 'Pol('], ['rec', 'Rec('], ['int', 'Int('], ['intg', 'Intg('],
    ['ranint', 'RanInt#('], ['gcd', 'GCD('], ['lcm', 'LCM('], ['rnd', 'Rnd('],
    ['frac', 'Frac('], ['integ', '∫('], ['deriv', 'd/dx('], ['sum', 'Σ('], ['prod', 'Π('],
    ['det', 'det('], ['trn', 'Trn('], ['ident', 'Identity('], ['unitv', 'UnitV('], ['vangle', 'Angle('],
    ['arg', 'arg('], ['conj', 'Conjg('], ['rep', 'ReP('], ['imp', 'ImP('],
    ['not', 'Not('], ['negb', 'Neg(']
  ];
  FN.forEach(function (f) { def('f_' + f[0], f[1], 'fn'); });

  def('pi', 'π', 'v'); def('e', 'e', 'v'); def('i', 'i', 'v');
  def('ans', 'Ans', 'v'); def('preans', 'PreAns', 'v'); def('ran', 'Ran#', 'v');
  ['A', 'B', 'C', 'D', 'E', 'F', 'x', 'y', 'z', 'M'].forEach(function (n) { def('var_' + n, n, 'v', { varName: n }); });
  ['A', 'B', 'C', 'D', 'Ans'].forEach(function (n) {
    def('mat' + n, 'Mat' + n, 'v', { mat: n });
    def('vct' + n, 'Vct' + n, 'v', { vct: n });
  });
  CONSTANTS.forEach(function (c) { def(c[0], c[1], 'v', { cval: c[3] }); });
  def('bpd', 'd', 'bp', { radix: 10 }); def('bph', 'h', 'bp', { radix: 16 });
  def('bpb', 'b', 'bp', { radix: 2 }); def('bpo', 'o', 'bp', { radix: 8 });

  // ------------------------------------------------------------------
  // Lexer: chuỗi -> mảng token (dùng cho ô nhập trong các chế độ bảng)
  // ------------------------------------------------------------------
  var LEX_ALIASES = {
    '*': 'mul', 'x*': null, '/': 'div', '-': 'sub', '–': 'sub', '^': 'powc', 'sqrt(': 'f_sqrt',
    'pi': 'pi', 'asin(': 'f_asin', 'acos(': 'f_acos', 'atan(': 'f_atan', 'abs(': 'f_abs',
    'exp(': 'f_exp', 'X': 'var_x', '<=': 'le', '>=': 'ge', '!=': 'ne', 'ans': 'ans',
    'Ans': 'ans', 'ln(': 'f_ln', 'log(': 'f_log', '×10^': 'E', 'ᴇ': 'E', '÷': 'div', '×': 'mul',
    '−': 'sub', '√': 'sqrtp', '°': 'unitD', '∫(': 'f_integ'
  };
  var lexTable = null;
  function buildLex() {
    var list = [];
    Object.keys(TOK).forEach(function (id) {
      var tk = TOK[id];
      if (tk.hex || tk.k === 'bp' || id === 'dms' || id === 'sqrtp' || id === 'unitD') return;
      var t = tk.t.trim();
      if (t) list.push([t, id]);
    });
    Object.keys(LEX_ALIASES).forEach(function (a) { if (LEX_ALIASES[a]) list.push([a, LEX_ALIASES[a]]); });
    list.sort(function (a, b) { return b[0].length - a[0].length; });
    lexTable = list;
  }
  function lex(str) {
    if (!lexTable) buildLex();
    var out = [], i = 0;
    str = String(str);
    while (i < str.length) {
      var ch = str[i];
      if (ch === ' ' || ch === '\t' || ch === '\n') { i++; continue; }
      var found = null;
      for (var j = 0; j < lexTable.length; j++) {
        var t = lexTable[j][0];
        if (str.substr(i, t.length) === t) { found = lexTable[j]; break; }
      }
      if (!found) fail(ERR.SYN, out.length);
      out.push(found[1]);
      i += found[0].length;
    }
    return out;
  }

  // ------------------------------------------------------------------
  // Parser (đệ quy xuống) -> AST
  // ------------------------------------------------------------------
  var CMP_OPS = { eq: 1, lt: 1, gt: 1, le: 1, ge: 1, ne: 1 };
  function kindOf(id) { return TOK[id] ? TOK[id].k : null; }
  function startsPrimary(id) {
    var k = kindOf(id);
    return k === 'd' || k === 'fn' || k === 'v' || k === 'bp' || k === 'lp' || k === 'pre';
  }

  function parse(T, opt) {
    opt = opt || {};
    var p = 0;
    function err() { fail(ERR.SYN, Math.min(p, T.length)); }
    function closeParen() { if (T[p] === 'rp') p++; else if (p < T.length) err(); }

    function expr() { return cmp(); }
    function cmp() {
      var a = lor();
      if (CMP_OPS[T[p]]) {
        var op = T[p++]; var b = lor();
        a = { k: 'cmp', op: op, a: a, b: b };
        if (CMP_OPS[T[p]]) err();
      }
      return a;
    }
    function lor() {
      var a = land();
      while (T[p] === 'or' || T[p] === 'xor' || T[p] === 'xnor') { var op = T[p++]; a = { k: 'bin', op: op, a: a, b: land() }; }
      return a;
    }
    function land() {
      var a = add();
      while (T[p] === 'and') { p++; a = { k: 'bin', op: 'and', a: a, b: add() }; }
      return a;
    }
    function add() {
      var a = mul();
      while (T[p] === 'add' || T[p] === 'sub') { var op = T[p++]; a = { k: 'bin', op: op, a: a, b: mul() }; }
      return a;
    }
    function mul() {
      var a = ang();
      while (T[p] === 'mul' || T[p] === 'div' || T[p] === 'divr' || T[p] === 'dot') { var op = T[p++]; a = { k: 'bin', op: op, a: a, b: ang() }; }
      return a;
    }
    function ang() {
      var a = perm();
      if (T[p] === 'angle') { p++; a = { k: 'bin', op: 'angle', a: a, b: perm() }; }
      return a;
    }
    function perm() {
      var a = impl();
      while (T[p] === 'npr' || T[p] === 'ncr') { var op = T[p++]; a = { k: 'bin', op: op, a: a, b: impl() }; }
      return a;
    }
    function impl() {
      var a = unary();
      while (p < T.length && startsPrimary(T[p])) {
        var b = frac();
        a = { k: 'bin', op: 'imul', a: a, b: b };
      }
      return a;
    }
    function unary() {
      if (T[p] === 'sub') { p++; return { k: 'neg', a: unary() }; }
      if (T[p] === 'add') { p++; return unary(); }
      return frac();
    }
    function frac() {
      var a = post();
      if (T[p] === 'frac') {
        p++;
        var b = post();
        if (T[p] === 'frac') { p++; var c = post(); return { k: 'mixed', a: a, b: b, c: c }; }
        return { k: 'bin', op: 'div', a: a, b: b };
      }
      return a;
    }
    function powUnary() {
      if (T[p] === 'sub') { p++; return { k: 'neg', a: powUnary() }; }
      if (T[p] === 'add') { p++; return powUnary(); }
      return primaryPost(false);
    }
    function post() { return primaryPost(true); }
    function primaryPost(allowPowc) {
      var a = primary();
      for (;;) {
        var id = T[p];
        if (id === undefined) break;
        var k = kindOf(id);
        if (k === 'post') { p++; a = { k: 'post', op: id, a: a }; continue; }
        if (id === 'pow') { p++; var e = expr(); closeParen(); a = { k: 'bin', op: 'pow', a: a, b: e }; continue; }
        if (id === 'xroot') { p++; var e2 = expr(); closeParen(); a = { k: 'bin', op: 'root', a: a, b: e2 }; continue; }
        if (id === 'powc' && allowPowc) { p++; var e3 = powUnary(); a = { k: 'bin', op: 'pow', a: a, b: e3 }; continue; }
        break;
      }
      return a;
    }
    function primary() {
      var id = T[p];
      if (id === undefined) err();
      var k = kindOf(id);
      if (k === 'd') return number(null);
      if (k === 'bp') {
        if (!opt.base) err();
        p++;
        if (kindOf(T[p]) !== 'd') err();
        return number(TOK[id].radix);
      }
      if (k === 'lp') { p++; var e = expr(); closeParen(); return { k: 'grp', a: e }; }
      if (k === 'pre') { p++; return { k: 'fn', f: 'f_sqrt', args: [post()] }; }
      if (k === 'fn') {
        p++;
        var args = [];
        if (T[p] !== 'rp' && p < T.length) {
          args.push(expr());
          while (T[p] === 'comma') { p++; args.push(expr()); }
        }
        closeParen();
        return { k: 'fn', f: id, args: args };
      }
      if (k === 'v') { p++; return { k: 'val', id: id }; }
      err();
    }
    function isDigit(id) { return id !== undefined && /^[0-9]$/.test(id); }
    function number(radix) {
      if (opt.base) {
        radix = radix || opt.radix || 10;
        var s = '';
        while (kindOf(T[p]) === 'd') {
          var t = T[p];
          if (t === '.' || t === 'E') err();
          var ch = TOK[t].t;
          if (parseInt(ch, 16) >= radix) err();
          s += ch; p++;
        }
        var v = parseInt(s, radix);
        if (radix === 10) { if (v > 2147483647) fail(ERR.MATH); }
        else { if (v > 0xFFFFFFFF) fail(ERR.MATH); v = v | 0; }
        return { k: 'num', v: v };
      }
      var mant = '', ex = null, dots = 0;
      while (p < T.length) {
        var t2 = T[p];
        if (isDigit(t2)) { if (ex === null) mant += t2; else ex += t2; p++; }
        else if (t2 === '.') { if (ex !== null || dots) err(); dots++; mant += '.'; p++; }
        else if (t2 === 'E') {
          if (ex !== null) err();
          ex = ''; p++;
          if (T[p] === 'sub') { ex = '-'; p++; } else if (T[p] === 'add') p++;
        }
        else if (TOK[t2] && TOK[t2].hex) err();
        else break;
      }
      if (mant === '') mant = '1';
      if (mant === '.') err();
      if (ex !== null && (ex === '' || ex === '-')) err();
      var val = parseFloat(mant + (ex !== null ? 'e' + ex : ''));
      function plainVal() {
        var m2 = '', ex2 = null, dt = 0;
        while (p < T.length) {
          var tk2 = T[p];
          if (isDigit(tk2)) { if (ex2 === null) m2 += tk2; else ex2 += tk2; p++; }
          else if (tk2 === '.') { if (ex2 !== null || dt) err(); dt++; m2 += '.'; p++; }
          else if (tk2 === 'E') { if (ex2 !== null) err(); ex2 = ''; p++; if (T[p] === 'sub') { ex2 = '-'; p++; } else if (T[p] === 'add') p++; }
          else if (TOK[tk2] && TOK[tk2].hex) err();
          else break;
        }
        if (m2 === '' || m2 === '.') err();
        if (ex2 !== null && (ex2 === '' || ex2 === '-')) err();
        return parseFloat(m2 + (ex2 !== null ? 'e' + ex2 : ''));
      }
      if (T[p] === 'dms') {
        p++;
        var mn = 0, sc = 0;
        if (isDigit(T[p]) || T[p] === '.') {
          mn = plainVal();
          if (T[p] === 'dms') {
            p++;
            if (isDigit(T[p]) || T[p] === '.') { sc = plainVal(); if (T[p] === 'dms') p++; }
          }
        }
        return { k: 'num', v: val + mn / 60 + sc / 3600, dms: true };
      }
      return { k: 'num', v: val };
    }

    // nhiều câu lệnh cách nhau bởi ":"
    var stmts = [];
    if (!T.length) err();
    for (;;) {
      stmts.push(expr());
      if (T[p] === 'colon') { p++; if (p >= T.length) err(); continue; }
      break;
    }
    if (p < T.length) err();
    return stmts.length === 1 ? stmts[0] : { k: 'multi', list: stmts };
  }

  // ------------------------------------------------------------------
  // Góc
  // ------------------------------------------------------------------
  function fullTurn(c) { return c.angle === 'D' ? 360 : c.angle === 'G' ? 400 : 2 * Math.PI; }
  function toRad(x, c) { return c.angle === 'D' ? x * Math.PI / 180 : c.angle === 'G' ? x * Math.PI / 200 : x; }
  function fromRad(x, c) { return c.angle === 'D' ? x * 180 / Math.PI : c.angle === 'G' ? x * 200 / Math.PI : x; }
  function isMult(x, m) {
    if (x === 0) return true;
    var q = x / m, n = Math.round(q);
    return Math.abs(q - n) < 1e-12 * Math.max(1, Math.abs(n)) && Math.abs(q) < 1e12;
  }
  function sinU(x, c) {
    var F = fullTurn(c);
    if (isMult(x, F / 2)) return 0;
    if (isMult(x - F / 4, F)) return 1;
    if (isMult(x + F / 4, F)) return -1;
    return Math.sin(toRad(x, c));
  }
  function cosU(x, c) {
    var F = fullTurn(c);
    if (isMult(x - F / 4, F / 2)) return 0;
    if (isMult(x, F)) return 1;
    if (isMult(x - F / 2, F)) return -1;
    return Math.cos(toRad(x, c));
  }
  function tanU(x, c) {
    var F = fullTurn(c);
    if (isMult(x - F / 4, F / 2)) fail(ERR.MATH);
    if (isMult(x, F / 2)) return 0;
    return Math.tan(toRad(x, c));
  }

  // ------------------------------------------------------------------
  // Ma trận / vectơ
  // ------------------------------------------------------------------
  function isMat(v) { return v && v.t === 'mat'; }
  function isVec(v) { return v && v.t === 'vec'; }
  function mkMat(m) { return { t: 'mat', m: m.map(function (r) { return r.map(function (x) { return chk(r15(x)); }); }) }; }
  function mkVec(v) { return { t: 'vec', v: v.map(function (x) { return chk(r15(x)); }) }; }
  function matMul(A, B) {
    if (A[0].length !== B.length) fail(ERR.DIM);
    var R = [];
    for (var i = 0; i < A.length; i++) {
      R.push([]);
      for (var j = 0; j < B[0].length; j++) {
        var s = 0;
        for (var k = 0; k < B.length; k++) s += A[i][k] * B[k][j];
        R[i].push(s);
      }
    }
    return R;
  }
  function matDet(A) {
    var n = A.length;
    if (n !== A[0].length) fail(ERR.DIM);
    var M = A.map(function (r) { return r.slice(); }), det = 1;
    for (var c = 0; c < n; c++) {
      var piv = c;
      for (var r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[piv][c])) piv = r;
      if (M[piv][c] === 0) return 0;
      if (piv !== c) { var tmp = M[piv]; M[piv] = M[c]; M[c] = tmp; det = -det; }
      det *= M[c][c];
      for (var r2 = c + 1; r2 < n; r2++) {
        var f = M[r2][c] / M[c][c];
        for (var k = c; k < n; k++) M[r2][k] -= f * M[c][k];
      }
    }
    return det;
  }
  function matInv(A) {
    var n = A.length;
    if (n !== A[0].length) fail(ERR.DIM);
    var scale = 0;
    for (var si = 0; si < n; si++) for (var sj = 0; sj < n; sj++) scale = Math.max(scale, Math.abs(A[si][sj]));
    if (scale === 0) fail(ERR.MATH);
    var M = A.map(function (r, i) { var e = r.slice(); for (var j = 0; j < n; j++) e.push(i === j ? 1 : 0); return e; });
    for (var c = 0; c < n; c++) {
      var piv = c;
      for (var r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[piv][c])) piv = r;
      if (Math.abs(M[piv][c]) < 1e-13 * scale) fail(ERR.MATH);
      var tmp = M[piv]; M[piv] = M[c]; M[c] = tmp;
      var d = M[c][c];
      for (var k = 0; k < 2 * n; k++) M[c][k] /= d;
      for (var r2 = 0; r2 < n; r2++) if (r2 !== c) {
        var f = M[r2][c];
        if (f !== 0) for (var k2 = 0; k2 < 2 * n; k2++) M[r2][k2] -= f * M[c][k2];
      }
    }
    return M.map(function (r) { return r.slice(n); });
  }

  // ------------------------------------------------------------------
  // Bộ tính
  // ------------------------------------------------------------------
  function scal(v) { if (!isCx(v)) fail(isMat(v) || isVec(v) ? ERR.DIM : ERR.SYN); return v; }
  function real(v) { v = scal(v); if (v.im !== 0) fail(ERR.MATH); return v.re; }
  function int(v) { var x = real(v); if (!Number.isInteger(x)) fail(ERR.MATH); return x; }

  function out(z, c) {
    var re = chk(r15(z.re)), im = chk(r15(z.im));
    if (c.complex) {
      if (im !== 0 && Math.abs(im) < 1e-13 * Math.abs(re)) im = 0;
      if (re !== 0 && Math.abs(re) < 1e-13 * Math.abs(im)) re = 0;
    } else if (im !== 0) fail(ERR.MATH);
    if (c.base) {
      if (!Number.isInteger(re)) re = Math.trunc(re);
      if (re > 2147483647 || re < -2147483648) fail(ERR.MATH);
    }
    return cx(re, im);
  }
  function R(x, c) { return out(cx(x), c); }

  function evaluate(ast, c) {
    c.count = 0;
    c.over = c.over || {};
    if (ast.k === 'multi') {
      var v;
      for (var i = 0; i < ast.list.length; i++) v = ev(ast.list[i], c);
      return v;
    }
    return ev(ast, c);
  }

  function ev(n, c) {
    if (++c.count > 4e6) fail(ERR.TIME);
    switch (n.k) {
      case 'num': return n.dms ? R(fromRad(n.v * Math.PI / 180, c), c) : cx(n.v);
      case 'grp': return ev(n.a, c);
      case 'val': return val(n.id, c);
      case 'neg': {
        var a = ev(n.a, c);
        if (isMat(a)) return mkMat(a.m.map(function (r) { return r.map(function (x) { return -x; }); }));
        if (isVec(a)) return mkVec(a.v.map(function (x) { return -x; }));
        a = scal(a);
        return out(cx(-a.re, -a.im), c);
      }
      case 'mixed': {
        var w = real(ev(n.a, c)), nu = real(ev(n.b, c)), de = real(ev(n.c, c));
        if (de === 0) fail(ERR.MATH);
        return R(w < 0 ? w - nu / de : w + nu / de, c);
      }
      case 'bin':
        if (n.op === 'and' || n.op === 'or' || n.op === 'xor' || n.op === 'xnor') return baseOp(n.op, ev(n.a, c), ev(n.b, c), c);
        return binop(n.op, ev(n.a, c), ev(n.b, c), c);
      case 'post': return postop(n.op, ev(n.a, c), c);
      case 'fn': return fn(n, c);
      case 'cmp': {
        var x = ev(n.a, c), y = ev(n.b, c);
        x = scal(x); y = scal(y);
        var tol = 1e-12 * Math.max(1, Math.abs(x.re), Math.abs(y.re));
        var eq = Math.abs(x.re - y.re) <= tol && Math.abs(x.im - y.im) <= tol;
        if (n.op === 'eq') return { t: 'bool', b: eq };
        if (n.op === 'ne') return { t: 'bool', b: !eq };
        if (x.im !== 0 || y.im !== 0) fail(ERR.MATH);
        var r;
        if (n.op === 'lt') r = x.re < y.re && !eq;
        if (n.op === 'gt') r = x.re > y.re && !eq;
        if (n.op === 'le') r = x.re < y.re || eq;
        if (n.op === 'ge') r = x.re > y.re || eq;
        return { t: 'bool', b: r };
      }
    }
    fail(ERR.SYN);
  }

  function val(id, c) {
    var tk = TOK[id];
    if (id === 'pi') { if (c.base) fail(ERR.SYN); return cx(Math.PI); }
    if (id === 'e') { if (c.base) fail(ERR.SYN); return cx(Math.E); }
    if (id === 'i') { if (!c.complex) fail(ERR.SYN); return cx(0, 1); }
    if (id === 'ans') return c.ans || cx(0);
    if (id === 'preans') return c.preans || cx(0);
    if (id === 'ran') return cx(Math.floor(Math.random() * 1000) / 1000);
    if (tk.varName) {
      if (c.over && Object.prototype.hasOwnProperty.call(c.over, tk.varName)) return c.over[tk.varName];
      var v = c.vars && c.vars[tk.varName];
      return v instanceof Cx ? v : cx(v || 0);
    }
    if (tk.mat) { var m = c.mats && c.mats[tk.mat]; if (!m) fail(ERR.DIM); return { t: 'mat', m: m }; }
    if (tk.vct) { var vv = c.vcts && c.vcts[tk.vct]; if (!vv) fail(ERR.DIM); return { t: 'vec', v: vv }; }
    if (tk.cval !== undefined) return cx(tk.cval);
    fail(ERR.SYN);
  }

  function baseOp(op, a, b, c) {
    if (!c.base) fail(ERR.SYN);
    var x = int(a) | 0, y = int(b) | 0, r;
    if (op === 'and') r = x & y;
    else if (op === 'or') r = x | y;
    else if (op === 'xor') r = x ^ y;
    else r = ~(x ^ y);
    return cx(r | 0);
  }

  function factorialN(n) {
    if (!Number.isInteger(n) || n < 0 || n > 69) fail(ERR.MATH);
    var r = 1; for (var i = 2; i <= n; i++) r *= i; return r;
  }

  function binop(op, a, b, c) {
    if (op === 'angle') {
      if (!c.complex) fail(ERR.SYN);
      var rr = real(a), th = toRad(real(b), c);
      return out(cx(rr * Math.cos(th), rr * Math.sin(th)), c);
    }
    if (isMat(a) || isMat(b) || isVec(a) || isVec(b)) return binopMV(op, a, b, c);
    a = scal(a); b = scal(b);
    if (c.base) {
      var x = int(a), y = int(b), r;
      if (op === 'add') r = x + y;
      else if (op === 'sub') r = x - y;
      else if (op === 'mul' || op === 'imul') r = x * y;
      else if (op === 'div') { if (y === 0) fail(ERR.MATH); r = Math.trunc(x / y); }
      else fail(ERR.SYN);
      if (r > 2147483647 || r < -2147483648) fail(ERR.MATH);
      return cx(r);
    }
    switch (op) {
      case 'add': return out(Cm.add(a, b), c);
      case 'sub': return out(Cm.sub(a, b), c);
      case 'mul': case 'imul': return out(Cm.mul(a, b), c);
      case 'div': return out(Cm.div(a, b), c);
      case 'pow': return out(Cm.pow(a, b), c);
      case 'root': {
        if (a.re === 0 && a.im === 0) fail(ERR.MATH);
        return out(Cm.pow(b, Cm.div(cx(1), a)), c);
      }
      case 'npr': case 'ncr': {
        var n = int(a), k = int(b);
        if (n < 0 || k < 0 || k > n || n >= 1e10) fail(ERR.MATH);
        var res = 1;
        if (op === 'npr') { for (var i = 0; i < k; i++) { res *= (n - i); if (res > 1e100) fail(ERR.MATH); } }
        else { k = Math.min(k, n - k); for (var j = 1; j <= k; j++) { res = res * (n - k + j) / j; if (res > 1e100) fail(ERR.MATH); } if (res < 9e15) res = Math.round(res); }
        return R(res, c);
      }
      case 'divr': {
        var p = int(a), q = int(b);
        if (q === 0) fail(ERR.MATH);
        var qq = Math.trunc(p / q);
        return { t: 'divr', q: qq, r: p - q * qq };
      }
      case 'dot': fail(ERR.SYN);
    }
    fail(ERR.SYN);
  }

  function binopMV(op, a, b, c) {
    var sa = isCx(a), sb = isCx(b);
    function rs(v) { return real(v); }
    if (op === 'add' || op === 'sub') {
      var s = op === 'add' ? 1 : -1;
      if (isMat(a) && isMat(b)) {
        if (a.m.length !== b.m.length || a.m[0].length !== b.m[0].length) fail(ERR.DIM);
        return mkMat(a.m.map(function (r, i) { return r.map(function (x, j) { return x + s * b.m[i][j]; }); }));
      }
      if (isVec(a) && isVec(b)) {
        if (a.v.length !== b.v.length) fail(ERR.DIM);
        return mkVec(a.v.map(function (x, i) { return x + s * b.v[i]; }));
      }
      fail(ERR.DIM);
    }
    if (op === 'mul' || op === 'imul') {
      if (sa && isMat(b)) { var k = rs(a); return mkMat(b.m.map(function (r) { return r.map(function (x) { return k * x; }); })); }
      if (isMat(a) && sb) { var k2 = rs(b); return mkMat(a.m.map(function (r) { return r.map(function (x) { return k2 * x; }); })); }
      if (sa && isVec(b)) { var k3 = rs(a); return mkVec(b.v.map(function (x) { return k3 * x; })); }
      if (isVec(a) && sb) { var k4 = rs(b); return mkVec(a.v.map(function (x) { return k4 * x; })); }
      if (isMat(a) && isMat(b)) return mkMat(matMul(a.m, b.m));
      if (isMat(a) && isVec(b)) {
        if (a.m[0].length !== b.v.length) fail(ERR.DIM);
        return mkVec(a.m.map(function (r) { return r.reduce(function (s2, x, j) { return s2 + x * b.v[j]; }, 0); }));
      }
      if (isVec(a) && isMat(b)) {
        if (b.m.length !== a.v.length) fail(ERR.DIM);
        return mkVec(b.m[0].map(function (_, j) { return a.v.reduce(function (s2, x, i) { return s2 + x * b.m[i][j]; }, 0); }));
      }
      if (isVec(a) && isVec(b)) {
        if (a.v.length !== b.v.length) fail(ERR.DIM);
        var u = a.v.length === 2 ? [a.v[0], a.v[1], 0] : a.v, w = b.v.length === 2 ? [b.v[0], b.v[1], 0] : b.v;
        return mkVec([u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]]);
      }
      fail(ERR.DIM);
    }
    if (op === 'div') {
      if (sb && (isMat(a) || isVec(a))) {
        var d = rs(b); if (d === 0) fail(ERR.MATH);
        return isMat(a) ? mkMat(a.m.map(function (r) { return r.map(function (x) { return x / d; }); })) : mkVec(a.v.map(function (x) { return x / d; }));
      }
      fail(ERR.DIM);
    }
    if (op === 'dot') {
      if (isVec(a) && isVec(b)) {
        if (a.v.length !== b.v.length) fail(ERR.DIM);
        return R(a.v.reduce(function (s2, x, i) { return s2 + x * b.v[i]; }, 0), c);
      }
      fail(ERR.DIM);
    }
    fail(ERR.SYN);
  }

  function postop(op, a, c) {
    var tk = TOK[op];
    if (op === 'toPolar' || op === 'toRect') return a;
    if (op === 'dms') return R(fromRad(real(a) * Math.PI / 180, c), c);
    if (op === 'sq' || op === 'cube') {
      var n = op === 'sq' ? 2 : 3;
      if (isMat(a)) { var M = a.m; if (M.length !== M[0].length) fail(ERR.DIM); var r = M; for (var i = 1; i < n; i++) r = matMul(r, M); return mkMat(r); }
      if (isVec(a)) fail(ERR.DIM);
      a = scal(a);
      if (c.base) fail(ERR.SYN);
      return out(Cm.pow(a, cx(n)), c);
    }
    if (op === 'inv') {
      if (isMat(a)) return mkMat(matInv(a.m));
      if (isVec(a)) fail(ERR.DIM);
      a = scal(a);
      if (c.base) fail(ERR.SYN);
      return out(Cm.div(cx(1), a), c);
    }
    if (c.base) fail(ERR.SYN);
    if (op === 'fact') return R(factorialN(real(a)), c);
    if (op === 'pct') { a = scal(a); return out(cx(a.re / 100, a.im / 100), c); }
    if (op === 'unitD') return R(fromRad(real(a) * Math.PI / 180, c), c);
    if (op === 'unitR') return R(fromRad(real(a), c), c);
    if (op === 'unitG') return R(fromRad(real(a) * Math.PI / 200, c), c);
    if (tk && tk.conv !== undefined) {
      var cv = CONVERSIONS[tk.conv], x = real(a);
      if (cv[2] === 'F2C') return R(tk.dir === 1 ? (x - 32) * 5 / 9 : x * 9 / 5 + 32, c);
      return R(tk.dir === 1 ? x * cv[2] : x / cv[2], c);
    }
    fail(ERR.SYN);
  }

  // --- Tích phân Gauss–Kronrod 15 điểm thích nghi ---
  var XGK = [0.991455371120812639206854697526329, 0.949107912342758524526189684047851, 0.864864423359769072789712788640926,
    0.741531185599394439863864773280788, 0.586087235467691130294144845693013, 0.405845151377397166906606412076961,
    0.207784955007898467600689403773245, 0];
  var WGK = [0.022935322010529224963732008058970, 0.063092092629978553290700663189204, 0.104790010322250183839876322541518,
    0.140653259715525918745189590510238, 0.169004726639267902826583426598550, 0.190350578064785409913256402421014,
    0.204432940075298892414161999234649, 0.209482141084727828012999174891714];
  var WG = [0.129484966168869693270611432679082, 0.279705391489276667901467771423780, 0.381830050505118944950369775488975,
    0.417959183673469387755102040816327];
  function gk15(f, a, b) {
    var cc = (a + b) / 2, h = (b - a) / 2, fc = f(cc);
    var K = fc * WGK[7], G = fc * WG[3];
    for (var j = 0; j < 7; j++) {
      var x = h * XGK[j], s = f(cc - x) + f(cc + x);
      K += WGK[j] * s;
      if (j % 2 === 1) G += WG[(j - 1) / 2] * s;
    }
    return { v: K * h, e: Math.abs((K - G) * h) };
  }
  function integrate(f, a, b) {
    if (a === b) return 0;
    var sign = 1;
    if (a > b) { var t = a; a = b; b = t; sign = -1; }
    var whole = gk15(f, a, b);
    var tolAbs = Math.max(1e-13 * Math.abs(whole.v), 1e-15);
    function rec(lo, hi, est, depth, tol) {
      if (est.e <= tol || depth > 22 || (hi - lo) < 1e-12 * (b - a)) return est.v;
      var m = (lo + hi) / 2;
      return rec(lo, m, gk15(f, lo, m), depth + 1, tol / 1.5) + rec(m, hi, gk15(f, m, hi), depth + 1, tol / 1.5);
    }
    var v = rec(a, b, whole, 0, tolAbs);
    if (!isFinite(v)) fail(ERR.MATH);
    return sign * v;
  }
  // --- Đạo hàm: Ridders ---
  function deriv(f, x) {
    var CON = 1.4, CON2 = CON * CON, N = 10, hh = 0.05 * Math.max(1, Math.abs(x));
    var a = []; for (var i = 0; i < N; i++) a.push(new Array(N));
    a[0][0] = (f(x + hh) - f(x - hh)) / (2 * hh);
    var err = Infinity, ans = a[0][0];
    for (var i2 = 1; i2 < N; i2++) {
      hh /= CON;
      a[0][i2] = (f(x + hh) - f(x - hh)) / (2 * hh);
      var fac = CON2;
      for (var j = 1; j <= i2; j++) {
        a[j][i2] = (a[j - 1][i2] * fac - a[j - 1][i2 - 1]) / (fac - 1);
        fac *= CON2;
        var e = Math.max(Math.abs(a[j][i2] - a[j - 1][i2]), Math.abs(a[j][i2] - a[j - 1][i2 - 1]));
        if (e <= err) { err = e; ans = a[j][i2]; }
      }
      if (Math.abs(a[i2][i2] - a[i2 - 1][i2 - 1]) >= 2 * err) break;
    }
    if (!isFinite(ans)) fail(ERR.MATH);
    return ans;
  }

  function withX(c, name, value) {
    var o = {}; for (var k in c.over) o[k] = c.over[k];
    o[name] = value;
    var c2 = Object.create(c); c2.over = o;
    return c2;
  }

  function fn(n, c) {
    var f = n.f.slice(2), A = n.args;
    function argc(min, max) { if (A.length < min || A.length > max) fail(ERR.SYN); }
    function V(i) { return ev(A[i], c); }
    function RV(i) { return real(V(i)); }
    if (c.base && f !== 'not' && f !== 'negb') fail(ERR.SYN);
    switch (f) {
      case 'sin': argc(1, 1); return R(sinU(RV(0), c), c);
      case 'cos': argc(1, 1); return R(cosU(RV(0), c), c);
      case 'tan': argc(1, 1); return R(tanU(RV(0), c), c);
      case 'asin': case 'acos': { argc(1, 1); var x = RV(0); if (Math.abs(x) > 1) fail(ERR.MATH); return R(fromRad(f === 'asin' ? Math.asin(x) : Math.acos(x), c), c); }
      case 'atan': argc(1, 1); return R(fromRad(Math.atan(RV(0)), c), c);
      case 'sinh': argc(1, 1); return R(Math.sinh(RV(0)), c);
      case 'cosh': argc(1, 1); return R(Math.cosh(RV(0)), c);
      case 'tanh': argc(1, 1); return R(Math.tanh(RV(0)), c);
      case 'asinh': argc(1, 1); return R(Math.asinh(RV(0)), c);
      case 'acosh': { argc(1, 1); var x2 = RV(0); if (x2 < 1) fail(ERR.MATH); return R(Math.acosh(x2), c); }
      case 'atanh': { argc(1, 1); var x3 = RV(0); if (Math.abs(x3) >= 1) fail(ERR.MATH); return R(Math.atanh(x3), c); }
      case 'log10': { argc(1, 1); var x10 = RV(0); if (x10 <= 0) fail(ERR.MATH); return R(Math.log10(x10), c); }
      case 'log': {
        argc(1, 2);
        if (A.length === 1) { var x4 = RV(0); if (x4 <= 0) fail(ERR.MATH); return R(Math.log10(x4), c); }
        var base = RV(0), x5 = RV(1);
        if (base <= 0 || base === 1 || x5 <= 0) fail(ERR.MATH);
        return R(Math.log(x5) / Math.log(base), c);
      }
      case 'frac': {
        argc(2, 2);
        var znum = scal(V(0)), zden = scal(V(1));
        return out(Cm.div(znum, zden), c);
      }
      case 'ln': { argc(1, 1); var z = scal(V(0)); if (z.im !== 0 || z.re <= 0) { if (!c.complex || (z.re === 0 && z.im === 0)) fail(ERR.MATH); return out(Cm.ln(z), c); } return R(Math.log(z.re), c); }
      case 'sqrt': { argc(1, 1); var z2 = scal(V(0)); return out(Cm.sqrt(z2), c); }
      case 'cbrt': { argc(1, 1); return R(Math.cbrt(RV(0)), c); }
      case 'pow10': argc(1, 1); return R(Math.pow(10, RV(0)), c);
      case 'exp': { argc(1, 1); return out(Cm.exp(scal(V(0))), c); }
      case 'abs': {
        argc(1, 1); var v = V(0);
        if (isMat(v)) return mkMat(v.m.map(function (r) { return r.map(Math.abs); }));
        if (isVec(v)) return R(Math.hypot.apply(null, v.v), c);
        v = scal(v); return R(Cm.abs(v), c);
      }
      case 'pol': { argc(2, 2); var px = RV(0), py = RV(1); if (px === 0 && py === 0) fail(ERR.MATH); return { t: 'pair', names: ['r', 'θ'], vals: [r15(Math.hypot(px, py)), r15(fromRad(Math.atan2(py, px), c))] }; }
      case 'rec': { argc(2, 2); var rr = RV(0), th = RV(1); return { t: 'pair', names: ['x', 'y'], vals: [r15(rr * cosU(th, c)), r15(rr * sinU(th, c))] }; }
      case 'int': argc(1, 1); return R(Math.trunc(RV(0)), c);
      case 'intg': argc(1, 1); return R(Math.floor(RV(0)), c);
      case 'ranint': { argc(2, 2); var lo = int(V(0)), hi = int(V(1)); if (lo >= hi) fail(ERR.MATH); return R(lo + Math.floor(Math.random() * (hi - lo + 1)), c); }
      case 'gcd': case 'lcm': {
        if (A.length < 2) fail(ERR.SYN);
        var acc = int(V(0));
        for (var i = 1; i < A.length; i++) {
          var b = int(V(i));
          if (f === 'gcd') acc = gcd(acc, b);
          else { if (acc === 0 || b === 0) acc = 0; else acc = Math.abs((acc / gcd(acc, b)) * b); }
        }
        return R(Math.abs(acc), c);
      }
      case 'rnd': { argc(1, 1); var x6 = RV(0); return R(roundDisplay(x6, c.settings || {}), c); }
      case 'integ': {
        argc(3, 4);
        var a = RV(1), bb = RV(2);
        var g = function (t) { return real(ev(A[0], withX(c, 'x', cx(t)))); };
        return R(integrate(g, a, bb), c);
      }
      case 'deriv': {
        argc(2, 3);
        var x0 = RV(1);
        var g2 = function (t) { return real(ev(A[0], withX(c, 'x', cx(t)))); };
        return R(deriv(g2, x0), c);
      }
      case 'sum': case 'prod': {
        argc(3, 3);
        var s0 = int(V(1)), s1 = int(V(2));
        if (s1 < s0 || s1 - s0 > 1e6) fail(ERR.MATH);
        var accv = f === 'sum' ? cx(0) : cx(1);
        for (var k = s0; k <= s1; k++) {
          var term = scal(ev(A[0], withX(c, 'x', cx(k))));
          accv = f === 'sum' ? Cm.add(accv, term) : Cm.mul(accv, term);
          chk(accv.re);
        }
        return out(accv, c);
      }
      case 'det': { argc(1, 1); var m = V(0); if (!isMat(m)) fail(ERR.DIM); return R(matDet(m.m), c); }
      case 'trn': { argc(1, 1); var m2 = V(0); if (!isMat(m2)) fail(ERR.DIM); return mkMat(m2.m[0].map(function (_, j) { return m2.m.map(function (r) { return r[j]; }); })); }
      case 'ident': { argc(1, 1); var nn = int(V(0)); if (nn < 1 || nn > 4) fail(ERR.ARG); var I = []; for (var r = 0; r < nn; r++) { I.push([]); for (var cc = 0; cc < nn; cc++) I[r].push(r === cc ? 1 : 0); } return mkMat(I); }
      case 'unitv': { argc(1, 1); var vv = V(0); if (!isVec(vv)) fail(ERR.DIM); var L = Math.hypot.apply(null, vv.v); if (L === 0) fail(ERR.MATH); return mkVec(vv.v.map(function (q) { return q / L; })); }
      case 'vangle': {
        argc(2, 2); var u = V(0), w = V(1);
        if (!isVec(u) || !isVec(w) || u.v.length !== w.v.length) fail(ERR.DIM);
        var dot = u.v.reduce(function (s, q, i2) { return s + q * w.v[i2]; }, 0);
        var den = Math.hypot.apply(null, u.v) * Math.hypot.apply(null, w.v);
        if (den === 0) fail(ERR.MATH);
        return R(fromRad(Math.acos(Math.max(-1, Math.min(1, dot / den))), c), c);
      }
      case 'arg': { argc(1, 1); var z3 = scal(V(0)); if (z3.re === 0 && z3.im === 0) fail(ERR.MATH); return R(fromRad(Cm.arg(z3), c), c); }
      case 'conj': { argc(1, 1); var z4 = scal(V(0)); return out(cx(z4.re, -z4.im), c); }
      case 'rep': { argc(1, 1); return R(scal(V(0)).re, c); }
      case 'imp': { argc(1, 1); return R(scal(V(0)).im, c); }
      case 'not': { if (!c.base) fail(ERR.SYN); argc(1, 1); return cx((~int(V(0))) | 0); }
      case 'negb': { if (!c.base) fail(ERR.SYN); argc(1, 1); var q = -int(V(0)); if (q > 2147483647) fail(ERR.MATH); return cx(q | 0); }
    }
    fail(ERR.SYN);
  }

  // ------------------------------------------------------------------
  // SOLVE (Newton có kiểm chứng hội tụ + Brent phân đôi an toàn)
  // ------------------------------------------------------------------
  function solve(g, x0) {
    function safe(x) { try { var v = g(x); return isFinite(v) ? v : NaN; } catch (e) { return NaN; } }
    function brent(a, b) {
      var fa = safe(a), fb = safe(b);
      if (isNaN(fa) || isNaN(fb) || fa * fb > 0) return null;
      if (fa === 0) return { x: a, conv: true };
      if (fb === 0) return { x: b, conv: true };
      if (Math.abs(fa) < Math.abs(fb)) { var t = a; a = b; b = t; t = fa; fa = fb; fb = t; }
      var c = a, fc = fa, mflag = true, d = 0, s = b;
      for (var it = 0; it < 120; it++) {
        if (fb === 0 || Math.abs(b - a) <= 1e-15 * Math.max(1, Math.abs(b))) return { x: b, conv: true };
        if (fa !== fc && fb !== fc) {
          s = (a * fb * fc) / ((fa - fb) * (fa - fc)) +
              (b * fa * fc) / ((fb - fa) * (fb - fc)) +
              (c * fa * fb) / ((fc - fa) * (fc - fb));
        } else {
          s = b - fb * (b - a) / (fb - fa);
        }
        var cond1 = !((s > (3 * a + b) / 4 && s < b) || (s < (3 * a + b) / 4 && s > b));
        var cond2 = mflag && Math.abs(s - b) >= Math.abs(b - c) / 2;
        var cond3 = !mflag && Math.abs(s - b) >= Math.abs(c - d) / 2;
        var cond4 = mflag && Math.abs(b - c) < 1e-15;
        var cond5 = !mflag && Math.abs(c - d) < 1e-15;
        if (cond1 || cond2 || cond3 || cond4 || cond5) { s = (a + b) / 2; mflag = true; }
        else mflag = false;
        var fs = safe(s);
        if (isNaN(fs)) return null;
        d = c; c = b; fc = fb;
        if (fa * fs < 0) { b = s; fb = fs; } else { a = s; fa = fs; }
        if (Math.abs(fa) < Math.abs(fb)) { var t2 = a; a = b; b = t2; t2 = fa; fa = fb; fb = t2; }
      }
      return { x: b, conv: Math.abs(b - a) <= 1e-10 * Math.max(1, Math.abs(b)) };
    }
    function isFlatZero(x) {
      var s = Math.max(1, Math.abs(x) * 1e-3);
      return safe(x) === 0 && safe(x - s) === 0 && safe(x + s) === 0 && safe(x - 10 * s) === 0 && safe(x + 10 * s) === 0;
    }
    function newton(x) {
      var lastStep = Infinity;
      for (var it = 0; it < 260; it++) {
        var fx = safe(x);
        if (isNaN(fx)) return null;
        if (fx === 0) return isFlatZero(x) ? null : { x: x, conv: true };
        var h = 1e-7 * Math.max(1, Math.abs(x));
        var fp = safe(x + h), fm = safe(x - h);
        var d = (!isNaN(fp) && !isNaN(fm)) ? (fp - fm) / (2 * h) : (!isNaN(fp) ? (fp - fx) / h : (!isNaN(fm) ? (fx - fm) / h : NaN));
        if (!isFinite(d) || d === 0) { x += h * 1000; continue; }
        var step = fx / d, nx = x - step;
        var tries = 0;
        while (tries < 30 && !(Math.abs(safe(nx)) <= Math.abs(fx))) { step /= 2; nx = x - step; tries++; }
        if (!isFinite(nx)) return null;
        var fnext = safe(nx);
        if (isNaN(fnext)) return null;
        if (fnext === 0 && isFlatZero(nx)) return null;
        if (fnext === 0 || Math.abs(nx - x) <= 1e-14 * Math.max(1, Math.abs(nx))) return { x: nx, conv: true };
        lastStep = Math.abs(nx - x);
        x = nx;
      }
      return { x: x, conv: lastStep <= 1e-9 * Math.max(1, Math.abs(x)) };
    }
    var starts = [x0, x0 + 1, x0 - 1, 0, 1, -1, 2, -2, 5, -5, 10, -10, 50, -50, 100, -100, 0.5, -0.5, 0.1, 1000, -1000];
    var best = null, bestV = Infinity, bestConv = false;
    for (var i = 0; i < starts.length; i++) {
      var res = newton(starts[i]);
      if (!res || !res.conv) continue;
      var v = Math.abs(safe(res.x));
      if (!isNaN(v) && (v < bestV || !bestConv)) { best = res.x; bestV = v; bestConv = true; }
      if (v <= 1e-12 * Math.max(1, Math.abs(res.x))) break;
    }
    if (!bestConv || !(bestV < 1e-8 * Math.max(1, Math.abs(best)))) {
      // Quét đổi dấu quanh x0 rồi dùng Brent
      var pts = [x0];
      [0.01, 0.05, 0.1, 0.25, 0.5, 1, 2, 5, 10, 20, 50, 100, 500].forEach(function (off) { pts.push(x0 + off, x0 - off, off, -off); });
      pts.sort(function (a, b) { return a - b; });
      var uniq = [];
      for (var p = 0; p < pts.length; p++) if (!uniq.length || pts[p] - uniq[uniq.length - 1] > 1e-12) uniq.push(pts[p]);
      for (var q = 0; q < uniq.length - 1; q++) {
        var fa = safe(uniq[q]), fb = safe(uniq[q + 1]);
        if (!isNaN(fa) && !isNaN(fb) && fa * fb <= 0) {
          var br = brent(uniq[q], uniq[q + 1]);
          if (br) {
            var bv = Math.abs(safe(br.x));
            if (bv < bestV) { best = br.x; bestV = bv; bestConv = true; break; }
          }
        }
      }
    }
    if (best === null || !bestConv || !(bestV < 1e-6 * Math.max(1, Math.abs(best)))) fail('Can\'t Solve');
    return { x: r15(best), lr: r15(safe(best)) };
  }

  // ------------------------------------------------------------------
  // Biến xuất hiện trong biểu thức (cho CALC / SOLVE)
  // ------------------------------------------------------------------
  function varsIn(ast) {
    var seen = [], set = {};
    function walk(n, bound) {
      if (!n || typeof n !== 'object') return;
      if (n.k === 'val' && TOK[n.id].varName) {
        var nm = TOK[n.id].varName;
        if (!(bound && nm === 'x') && !set[nm]) { set[nm] = 1; seen.push(nm); }
        return;
      }
      if (n.k === 'fn' && /^f_(integ|deriv|sum|prod)$/.test(n.f)) {
        walk(n.args[0], true);
        for (var i = 1; i < n.args.length; i++) walk(n.args[i], bound);
        return;
      }
      if (n.k === 'multi') { n.list.forEach(function (s) { walk(s, bound); }); return; }
      ['a', 'b', 'c'].forEach(function (k) { if (n[k]) walk(n[k], bound); });
      if (n.args) n.args.forEach(function (a) { walk(a, bound); });
    }
    walk(ast, false);
    return seen;
  }

  // ------------------------------------------------------------------
  // Phân tích thừa số nguyên tố
  // ------------------------------------------------------------------
  function factorize(n) {
    if (!Number.isInteger(n) || n < 2 || n >= 1e10) return null;
    var out2 = [], p = 2;
    while (p * p <= n) {
      var e = 0;
      while (n % p === 0) { n /= p; e++; }
      if (e) out2.push([p, e]);
      p += p === 2 ? 1 : 2;
    }
    if (n > 1) out2.push([n, 1]);
    return out2;
  }

  // ------------------------------------------------------------------
  // ĐỊNH DẠNG KẾT QUẢ
  // ------------------------------------------------------------------
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function minus(s) { return String(s).replace(/-/g, '−'); }
  function fracHtml(num, den) { return '<span class="fr"><span class="fn">' + num + '</span><span class="fd">' + den + '</span></span>'; }
  function sqrtHtml(r) { return '<span class="sq">√<span class="sqr">' + r + '</span></span>'; }

  function roundDisplay(x, s) {
    if (x === 0) return 0;
    if (s.fmt === 'Fix') return +x.toFixed(s.n);
    if (s.fmt === 'Sci') return +x.toExponential((s.n || 10) - 1);
    return +x.toPrecision(10);
  }

  function sciParts(x, d, trim) {
    var p = x.toExponential(d - 1).split('e');
    var m = p[0], e = +p[1];
    if (trim && m.indexOf('.') >= 0) m = m.replace(/0+$/, '').replace(/\.$/, '');
    return { m: m, e: e };
  }
  function sciHtml(m, e) {
    return minus(m) + '<span class="x10">×10</span><sup>' + minus(String(e)) + '</sup>';
  }
  function fmtDecimal(x, s, eng) {
    var r = fmtDecimal0(x, s, eng);
    return (s && s.decComma) ? r.replace(/\./g, ',') : r;
  }
  function fmtDecimal0(x, s, eng) {
    if (x === 0) return '0';
    s = s || {};
    var ax = Math.abs(x);
    if (eng !== null && eng !== undefined) {
      var e0 = Math.floor(Math.log10(ax) + 1e-12);
      var E = Math.floor(e0 / 3) * 3 + 3 * eng;
      var m = x / Math.pow(10, E);
      var ms = (+m.toPrecision(10)).toString();
      if (ms.indexOf('e') >= 0) ms = m.toFixed(0);
      return sciHtml(ms, E);
    }
    if (s.fmt === 'Fix') {
      if (ax >= 1e10) { var q = sciParts(x, 10, true); return sciHtml(q.m, q.e); }
      return minus(x.toFixed(s.n));
    }
    if (s.fmt === 'Sci') { var q2 = sciParts(x, s.n || 10, false); return sciHtml(q2.m, q2.e); }
    var lo = s.fmt === 'Norm2' ? 1e-9 : 1e-2;
    if (ax < lo || ax >= 1e10) { var q3 = sciParts(x, 10, true); return sciHtml(q3.m, q3.e); }
    var str = x.toPrecision(10);
    if (str.indexOf('e') >= 0) { var q4 = sciParts(x, 10, true); return sciHtml(q4.m, q4.e); }
    if (str.indexOf('.') >= 0) str = str.replace(/0+$/, '').replace(/\.$/, '');
    return minus(str);
  }

  var SQUAREFREE = (function () {
    var a = [];
    for (var s = 2; s <= 120; s++) {
      var ok = true;
      for (var k = 2; k * k <= s; k++) if (s % (k * k) === 0) { ok = false; break; }
      if (ok) a.push(s);
    }
    return a;
  })();
  function simplifySqrt(n) {
    var k = 1, s = n;
    for (var f = 2; f * f <= s; f++) while (s % (f * f) === 0) { s /= f * f; k *= f; }
    return [k, s];
  }
  function coefRad(k, s) { return (k === 1 ? '' : k) + sqrtHtml(s); }

  // Trả về HTML dạng chính xác hoặc null
  function exactReal(x, s) {
    s = s || {};
    if (!isFinite(x)) return null;
    if (x === 0) return '0';
    var ax = Math.abs(x);
    if (ax >= 1e10 || ax < 1e-9) return null;
    var sg = x < 0 ? '−' : '';
    if (Number.isInteger(x)) return sg + ax;
    // phân số
    var f = toFrac(ax, 1e9, 1e-13);
    if (f && f.q === 1) return sg + Math.abs(f.p);
    if (f && digits(f.p) + digits(f.q) <= 10) {
      if (s.mixed && f.p > f.q) {
        var w = Math.floor(f.p / f.q);
        return sg + w + fracHtml(f.p - w * f.q, f.q);
      }
      return sg + fracHtml(f.p, f.q);
    }
    // a√b / c
    var sq = toFrac(ax * ax, 10000, 1e-13);
    if (sq && sq.p < 1e8) {
      var ks = simplifySqrt(sq.p * sq.q), k = ks[0], rad = ks[1];
      if (rad > 1) {
        var g = gcd(k, sq.q), num = k / g, den = sq.q / g;
        if (digits(num) + digits(rad) + digits(den) <= 10) {
          var numH = coefRad(num, rad);
          return sg + (den === 1 ? numH : fracHtml(numH, den));
        }
      }
    }
    // pπ/q
    var pp = toFrac(ax / Math.PI, 1000, 1e-13);
    if (pp && pp.p < 10000) {
      var nh = (pp.p === 1 ? '' : pp.p) + 'π';
      return sg + (pp.q === 1 ? nh : fracHtml(nh, pp.q));
    }
    // (a + b√s)/d
    var DENS_SURD = [1, 2, 3, 4, 5, 6, 8, 9, 10, 12, 15, 16, 18, 20, 24];
    if (ax < 1e6) {
      for (var di = 0; di < DENS_SURD.length; di++) {
        var d = DENS_SURD[di], y = x * d;
        for (var si = 0; si < SQUAREFREE.length; si++) {
          var rs = Math.sqrt(SQUAREFREE[si]);
          for (var b = -40; b <= 40; b++) {
            if (b === 0) continue;
            var a = y - b * rs, ai = Math.round(a);
            if (Math.abs(ai) > 1e6 || ai === 0) continue;
            if (Math.abs(a - ai) <= 2e-11 * Math.max(1, Math.abs(y), Math.abs(b) * rs)) {
              if (gcd(gcd(ai, b), d) !== 1) continue;
              var sgn = b < 0 ? '−' : '+';
              var top = minus(String(ai)) + sgn + coefRad(Math.abs(b), SQUAREFREE[si]);
              return d === 1 ? top : fracHtml(top, d);
            }
          }
        }
      }
    }
    // (p√s₁ + q√s₂)/d — nhận dạng sin(15°)=(√6−√2)/4, cos(15°)=(√6+√2)/4, v.v.
    var DSQ = [2, 3, 5, 6, 7, 10, 11, 13, 14, 15, 21, 30, 35];
    var DENS_2 = [1, 2, 3, 4, 6, 8, 12];
    if (ax < 500) {
      for (var d2i = 0; d2i < DENS_2.length; d2i++) {
        var d2 = DENS_2[d2i], y2 = x * d2;
        for (var i1 = 0; i1 < DSQ.length; i1++) {
          var s1 = DSQ[i1], rs1 = Math.sqrt(s1);
          for (var i2 = i1 + 1; i2 < DSQ.length; i2++) {
            var s2 = DSQ[i2], rs2 = Math.sqrt(s2);
            for (var p = -6; p <= 6; p++) {
              if (p === 0) continue;
              var qEst = (y2 - p * rs1) / rs2, qi = Math.round(qEst);
              if (qi === 0 || Math.abs(qi) > 6) continue;
              if (Math.abs(y2 - (p * rs1 + qi * rs2)) <= 1e-11 * Math.max(1, Math.abs(y2))) {
                if (gcd(gcd(p, qi), d2) !== 1) continue;
                var h1 = coefRad(Math.abs(p), s1), h2 = coefRad(Math.abs(qi), s2);
                var top2;
                if (p < 0 && qi > 0) top2 = h2 + '−' + h1;
                else if (p > 0 && qi > 0) top2 = h2 + '+' + h1;
                else top2 = (p < 0 ? '−' : '') + h1 + (qi < 0 ? '−' : '+') + h2;
                return d2 === 1 ? top2 : fracHtml(top2, d2);
              }
            }
          }
        }
      }
    }
    return null;
  }

  function toRecurring(x, s) {
    s = s || {};
    if (!isFinite(x)) return null;
    if (x === 0) return '0';
    var f = toFrac(Math.abs(x), 1e6, 1e-13);
    if (!f) return null;
    var sep = s.decComma ? ',' : '.';
    var sg = x < 0 ? '−' : '';
    var w = Math.floor(f.p / f.q), r = f.p % f.q;
    if (r === 0) return sg + w;
    var seen = {}, dig = [];
    while (r !== 0 && seen[r] === undefined && dig.length <= 28) {
      seen[r] = dig.length;
      r *= 10;
      dig.push(Math.floor(r / f.q));
      r %= f.q;
    }
    if (dig.length > 28) return null;
    if (r === 0) return sg + w + sep + dig.join('');
    var k = seen[r];
    return sg + w + sep + dig.slice(0, k).join('') + '<span class="rec">(' + dig.slice(k).join('') + ')</span>';
  }

  function fmtReal(x, s, o) {
    o = o || {};
    if (o.recurring) {
      var rc = toRecurring(x, s);
      if (rc !== null) return rc;
    }
    if (!o.decimal && o.eng == null && s.exact !== false) {
      var e = exactReal(x, s);
      if (e !== null) return e;
    }
    return fmtDecimal(x, s, o.eng);
  }

  function toDMS(x) {
    var sg = x < 0 ? '−' : ''; x = Math.abs(x);
    var d = Math.floor(x), mf = (x - d) * 60, m = Math.floor(mf + 1e-9), sec = (mf - m) * 60;
    sec = +sec.toFixed(2);
    if (sec >= 60) { sec -= 60; m++; }
    if (m >= 60) { m -= 60; d++; }
    return sg + d + '°' + m + '′' + sec + '″';
  }

  function fmtComplex(z, s, o) {
    o = o || {};
    if (z.im === 0) return fmtReal(z.re, s, o);
    var polar = o.polar !== undefined ? o.polar : s.cplx === 'polar';
    if (polar) {
      var r = Cm.abs(z), th = fromRad(Cm.arg(z), { angle: s.angle });
      return fmtReal(r15(r), s, o) + '∠' + fmtReal(r15(th), s, o);
    }
    var re = z.re !== 0 ? fmtReal(z.re, s, o) : '';
    var aim = Math.abs(z.im);
    var imS = aim === 1 ? '' : fmtReal(aim, s, o);
    var sign = z.im < 0 ? '−' : (re ? '+' : '');
    return re + sign + imS + '<i>i</i>';
  }

  function fmtMatrix(m, s, o) {
    var h = '<table class="mtx"><tbody>';
    m.forEach(function (r) {
      h += '<tr>' + r.map(function (x) { return '<td>' + fmtReal(x, s, o) + '</td>'; }).join('') + '</tr>';
    });
    return h + '</tbody></table>';
  }

  function formatBase(v, radix) {
    v = v | 0;
    if (radix === 10) return minus(String(v));
    var u = (v >>> 0).toString(radix).toUpperCase();
    return u;
  }

  function format(v, s, o) {
    o = o || {};
    if (v === undefined || v === null) return '';
    if (v.t === 'bool') return v.b ? 'Đúng <small>(True)</small>' : 'Sai <small>(False)</small>';
    if (v.t === 'mat') return fmtMatrix(v.m, s, o);
    if (v.t === 'vec') return '<span class="vec">[' + v.v.map(function (x) { return fmtReal(x, s, o); }).join(s.decComma ? ' ; ' : ' , ') + ']</span>';
    if (v.t === 'divr') return '<span class="pair"><span>Q= ' + minus(v.q) + '</span><span>R= ' + minus(v.r) + '</span></span>';
    if (v.t === 'pair') return '<span class="pair"><span>' + v.names[0] + '= ' + fmtReal(v.vals[0], s, o) + '</span><span>' + v.names[1] + '= ' + fmtReal(v.vals[1], s, o) + '</span></span>';
    if (isCx(v)) {
      if (o.dms && v.im === 0) { var dd = toDMS(v.re); return s.decComma ? dd.replace(/\./g, ',') : dd; }
      return fmtComplex(v, s, o);
    }
    return esc(String(v));
  }

  // ------------------------------------------------------------------
  // Toán học cho các chế độ: đa thức, hệ PT, thống kê, phân phối
  // ------------------------------------------------------------------
  function polyRoots(coef) {
    // coef: [a_n, ..., a_0] (thực), a_n != 0
    if (coef[0] === 0) fail(ERR.MATH);
    var zeroRoots = [];
    var work = coef.slice();
    while (work.length > 2 && work[work.length - 1] === 0) { zeroRoots.push(cx(0)); work.pop(); }
    var n = work.length - 1;
    var a = work.map(function (q) { return q / work[0]; });
    if (n === 1) {
      var res1 = zeroRoots.concat([cx(r15(-a[1]))]);
      res1.sort(function (p, q) { return q.re - p.re; });
      return res1;
    }
    if (n === 2) {
      var B = a[1], Cc = a[2], halfB = B / 2;
      var D4 = halfB * halfB - Cc;
      if (Math.abs(D4) < 1e-14 * Math.max(1, halfB * halfB, Math.abs(Cc))) D4 = 0;
      var res2;
      if (D4 >= 0) {
        var sq = Math.sqrt(D4);
        var q = -(halfB + (halfB >= 0 ? sq : -sq));
        var r1 = D4 === 0 ? -halfB : q, r2 = D4 === 0 ? -halfB : (q !== 0 ? Cc / q : 0);
        res2 = [cx(r15(Math.max(r1, r2))), cx(r15(Math.min(r1, r2)))];
      } else {
        var re = -halfB, im = Math.sqrt(-D4);
        res2 = [cx(r15(re), r15(im)), cx(r15(re), r15(-im))];
      }
      var all2 = res2.concat(zeroRoots);
      all2.sort(function (p, q) {
        if ((p.im === 0) !== (q.im === 0)) return p.im === 0 ? -1 : 1;
        if (p.re !== q.re) return q.re - p.re;
        return q.im - p.im;
      });
      return all2;
    }
    // Durand–Kerner
    var roots = [];
    var R0 = 1 + Math.max.apply(null, a.slice(1).map(Math.abs));
    for (var i = 0; i < n; i++) roots.push(Cm.mul(cx(R0 * 0.9), Cm.exp(cx(0, 2 * Math.PI * i / n + 0.4))));
    function P(z) { var r = cx(1); for (var k = 1; k <= n; k++) r = Cm.add(Cm.mul(r, z), cx(a[k])); return r; }
    for (var it = 0; it < 2000; it++) {
      var maxd = 0;
      for (var i2 = 0; i2 < n; i2++) {
        var den = cx(1);
        for (var j = 0; j < n; j++) if (j !== i2) den = Cm.mul(den, Cm.sub(roots[i2], roots[j]));
        if (den.re === 0 && den.im === 0) den = cx(1e-12);
        var delta = Cm.div(P(roots[i2]), den);
        roots[i2] = Cm.sub(roots[i2], delta);
        maxd = Math.max(maxd, Cm.abs(delta));
      }
      if (maxd < 1e-15) break;
    }
    // gom nghiệm bội
    var used = [], outR = [];
    for (var u = 0; u < n; u++) {
      if (used[u]) continue;
      var grp = [u];
      for (var v = u + 1; v < n; v++) if (!used[v] && Cm.abs(Cm.sub(roots[u], roots[v])) < 2e-3 * Math.max(1, Cm.abs(roots[u]))) grp.push(v);
      var sr = 0, si = 0;
      grp.forEach(function (g) { used[g] = 1; sr += roots[g].re; si += roots[g].im; });
      var mean = cx(sr / grp.length, si / grp.length);
      var m = grp.length;
      if (m > 1) {
        // nghiệm bội m (thực hoặc phức): là nghiệm đơn của đạo hàm cấp m-1
        var dc = a.slice();
        for (var o = 0; o < m - 1; o++) {
          var deg = dc.length - 1;
          dc = dc.slice(0, deg).map(function (q, idx) { return q * (deg - idx); });
        }
        var isRealC = Math.abs(mean.im) < 1e-3 * Math.max(1, Math.abs(mean.re));
        var zc = isRealC ? cx(mean.re, 0) : mean;
        for (var t2 = 0; t2 < 50; t2++) {
          var pv2 = cx(0), dv2 = cx(0);
          for (var k3 = 0; k3 < dc.length; k3++) { dv2 = Cm.add(Cm.mul(dv2, zc), pv2); pv2 = Cm.add(Cm.mul(pv2, zc), cx(dc[k3])); }
          if (dv2.re === 0 && dv2.im === 0) break;
          var step2 = Cm.div(pv2, dv2);
          zc = Cm.sub(zc, step2);
          if (Cm.abs(step2) < 1e-15 * Math.max(1, Cm.abs(zc))) break;
        }
        var okc = true, pcoef = a.slice();
        for (var o2 = 0; o2 < m && okc; o2++) {
          var pc = cx(0), scl = 0, azc = Cm.abs(zc);
          for (var k4 = 0; k4 < pcoef.length; k4++) { pc = Cm.add(Cm.mul(pc, zc), cx(pcoef[k4])); scl = scl * azc + Math.abs(pcoef[k4]); }
          if (Cm.abs(pc) > 1e-9 * Math.max(1, scl)) okc = false;
          var dg = pcoef.length - 1;
          pcoef = pcoef.slice(0, dg).map(function (q, idx) { return q * (dg - idx); });
        }
        if (okc) mean = zc;
        else { grp.forEach(function (g) { outR.push(roots[g]); }); continue; }
      }
      grp.forEach(function () { outR.push(mean); });
    }
    // làm sạch
    outR = outR.map(function (z) {
      var re2 = z.re, im2 = z.im;
      if (Math.abs(im2) < 1e-9 * Math.max(1, Math.abs(re2))) im2 = 0;
      if (Math.abs(re2) < 1e-12 * Math.max(1, Math.abs(im2))) re2 = 0;
      // đánh bóng Newton cho nghiệm thực
      if (im2 === 0) {
        for (var t = 0; t < 5; t++) {
          var pv = 0, dv = 0;
          for (var k2 = 0; k2 <= n; k2++) { dv = dv * re2 + pv; pv = pv * re2 + a[k2]; }
          if (dv === 0) break;
          var nx = re2 - pv / dv;
          if (!isFinite(nx) || Math.abs(nx - re2) > 1e-6 * Math.max(1, Math.abs(re2))) break;
          re2 = nx;
        }
      }
      return cx(r15(re2), r15(im2));
    });
    if (zeroRoots.length) outR = outR.concat(zeroRoots);
    outR.sort(function (p, q) {
      if ((p.im === 0) !== (q.im === 0)) return p.im === 0 ? -1 : 1;
      if (p.re !== q.re) return q.re - p.re;
      return q.im - p.im;
    });
    return outR;
  }

  function linSolve(M) {
    // M: n x (n+1)
    var n = M.length, A = M.map(function (r) { return r.slice(); });
    var rank = 0, piv = [];
    for (var c = 0; c < n && rank < n; c++) {
      var p = rank;
      for (var r = rank + 1; r < n; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r;
      var scale = Math.max.apply(null, A.map(function (row) { return Math.abs(row[c]); })) || 1;
      if (Math.abs(A[p][c]) < 1e-12 * scale) continue;
      var t = A[p]; A[p] = A[rank]; A[rank] = t;
      var d = A[rank][c];
      for (var k = 0; k <= n; k++) A[rank][k] /= d;
      for (var r2 = 0; r2 < n; r2++) if (r2 !== rank) {
        var f = A[r2][c];
        if (f) for (var k2 = 0; k2 <= n; k2++) A[r2][k2] -= f * A[rank][k2];
      }
      piv.push(c); rank++;
    }
    if (rank < n) {
      for (var r3 = rank; r3 < n; r3++) if (Math.abs(A[r3][n]) > 1e-10) return { status: 'none' };
      return { status: 'inf' };
    }
    var x = new Array(n);
    for (var i = 0; i < n; i++) x[piv[i]] = r15(A[i][n]);
    return { status: 'ok', x: x };
  }

  // --- Thống kê ---
  function quartiles(sorted) {
    var n = sorted.length;
    function med(arr) { var m = arr.length; if (!m) return NaN; return m % 2 ? arr[(m - 1) / 2] : (arr[m / 2 - 1] + arr[m / 2]) / 2; }
    var lower, upper;
    if (n === 1) { lower = upper = sorted; }
    else if (n % 2) { lower = sorted.slice(0, (n - 1) / 2); upper = sorted.slice((n + 1) / 2); }
    else { lower = sorted.slice(0, n / 2); upper = sorted.slice(n / 2); }
    return { q1: med(lower), med: med(sorted), q3: med(upper) };
  }
  function stats1(xs, fs) {
    var n = 0, sx = 0, sx2 = 0, expanded = [], i;
    for (i = 0; i < xs.length; i++) {
      var f = fs ? fs[i] : 1;
      if (f < 0) fail(ERR.MATH);
      n += f; sx += f * xs[i]; sx2 += f * xs[i] * xs[i];
      if (Number.isInteger(f) && f <= 10000) for (var j = 0; j < f; j++) expanded.push(xs[i]);
    }
    if (n === 0) fail(ERR.MATH);
    var mean = sx / n;
    var varp = Math.max(0, sx2 / n - mean * mean);
    var res = { n: n, mean: mean, sx: sx, sx2: sx2, varp: varp, sdp: Math.sqrt(varp) };
    if (n > 1) { res.vars = varp * n / (n - 1); res.sds = Math.sqrt(res.vars); }
    var sorted = expanded.length ? expanded.sort(function (a, b) { return a - b; }) : xs.slice().sort(function (a, b) { return a - b; });
    res.min = sorted[0]; res.max = sorted[sorted.length - 1];
    var q = quartiles(sorted); res.q1 = q.q1; res.med = q.med; res.q3 = q.q3;
    return res;
  }
  function regression(type, xs, ys, fs) {
    var n = 0, i, f;
    var X = [], Y = [];
    for (i = 0; i < xs.length; i++) {
      var x = xs[i], y = ys[i], tx = x, ty = y;
      if (type === 'ln' || type === 'pow') { if (x <= 0) fail(ERR.MATH); tx = Math.log(x); }
      if (type === 'inv') { if (x === 0) fail(ERR.MATH); tx = 1 / x; }
      if (type === 'exp' || type === 'abx' || type === 'pow') { if (y <= 0) fail(ERR.MATH); ty = Math.log(y); }
      X.push(tx); Y.push(ty);
    }
    var Sw = 0, Sx = 0, Sy = 0, Sxx = 0, Syy = 0, Sxy = 0, Sx3 = 0, Sx4 = 0, Sx2y = 0;
    for (i = 0; i < X.length; i++) {
      f = fs ? fs[i] : 1;
      var a = X[i], b = Y[i];
      Sw += f; Sx += f * a; Sy += f * b; Sxx += f * a * a; Syy += f * b * b; Sxy += f * a * b;
      Sx3 += f * a * a * a; Sx4 += f * a * a * a * a; Sx2y += f * a * a * b;
    }
    n = Sw;
    if (n < 2) fail(ERR.MATH);
    var res = {};
    if (type === 'quad') {
      var sol = linSolve([[n, Sx, Sxx, Sy], [Sx, Sxx, Sx3, Sxy], [Sxx, Sx3, Sx4, Sx2y]]);
      if (sol.status !== 'ok') fail(ERR.MATH);
      res.a = sol.x[0]; res.b = sol.x[1]; res.c = sol.x[2];
      return res;
    }
    var vxx = Sxx - Sx * Sx / n, vyy = Syy - Sy * Sy / n, vxy = Sxy - Sx * Sy / n;
    if (vxx === 0) fail(ERR.MATH);
    var B = vxy / vxx, A = (Sy - B * Sx) / n;
    res.r = vyy > 0 ? vxy / Math.sqrt(vxx * vyy) : 1;
    if (type === 'lin' || type === 'ln' || type === 'inv') { res.a = A; res.b = B; }
    else if (type === 'exp') { res.a = Math.exp(A); res.b = B; }
    else if (type === 'abx') { res.a = Math.exp(A); res.b = Math.exp(B); }
    else if (type === 'pow') { res.a = Math.exp(A); res.b = B; }
    return res;
  }
  function regPredict(type, R2, x) {
    var a = R2.a, b = R2.b;
    switch (type) {
      case 'lin': return a + b * x;
      case 'quad': return a + b * x + R2.c * x * x;
      case 'ln': if (x <= 0) fail(ERR.MATH); return a + b * Math.log(x);
      case 'exp': return a * Math.exp(b * x);
      case 'abx': return a * Math.pow(b, x);
      case 'pow': return a * Math.pow(x, b);
      case 'inv': if (x === 0) fail(ERR.MATH); return a + b / x;
    }
  }
  function regInverse(type, R2, y) {
    var a = R2.a, b = R2.b;
    switch (type) {
      case 'lin': if (b === 0) fail(ERR.MATH); return [(y - a) / b];
      case 'quad': {
        var c = R2.c, D = b * b - 4 * c * (a - y);
        if (c === 0) { if (b === 0) fail(ERR.MATH); return [(y - a) / b]; }
        if (D < 0) fail(ERR.MATH);
        return [(-b + Math.sqrt(D)) / (2 * c), (-b - Math.sqrt(D)) / (2 * c)];
      }
      case 'ln': if (b === 0) fail(ERR.MATH); return [Math.exp((y - a) / b)];
      case 'exp': if (y / a <= 0 || b === 0) fail(ERR.MATH); return [Math.log(y / a) / b];
      case 'abx': if (y / a <= 0 || b <= 0 || b === 1) fail(ERR.MATH); return [Math.log(y / a) / Math.log(b)];
      case 'pow': if (y / a <= 0 || b === 0) fail(ERR.MATH); return [Math.pow(y / a, 1 / b)];
      case 'inv': if (y === a) fail(ERR.MATH); return [b / (y - a)];
    }
  }

  // --- Phân phối ---
  function erf(x) {
    var ax = Math.abs(x);
    if (ax < 2.5) {
      var sum = x, term = x, x2 = x * x;
      for (var n = 1; n < 200; n++) {
        term *= -x2 / n;
        var add = term / (2 * n + 1);
        sum += add;
        if (Math.abs(add) < 1e-17 * Math.abs(sum)) break;
      }
      return 2 / Math.sqrt(Math.PI) * sum;
    }
    return x > 0 ? 1 - erfc(ax) : erfc(ax) - 1;
  }
  function erfc(x) {
    if (x < 2.5) return 1 - erf(x);
    // liên phân số Lentz
    var tiny = 1e-300, f = x, C2 = x, D2 = 0;
    for (var n = 1; n < 300; n++) {
      var an = n / 2;
      D2 = x + an * D2; if (Math.abs(D2) < tiny) D2 = tiny; D2 = 1 / D2;
      C2 = x + an / C2; if (Math.abs(C2) < tiny) C2 = tiny;
      var delta = C2 * D2; f *= delta;
      if (Math.abs(delta - 1) < 1e-16) break;
    }
    return Math.exp(-x * x) / Math.sqrt(Math.PI) / f;
  }
  function normCdf(z) { return z < 0 ? 0.5 * erfc(-z / Math.SQRT2) : 1 - 0.5 * erfc(z / Math.SQRT2); }
  function normPdf(x, s, m) { if (s <= 0) fail(ERR.MATH); var z = (x - m) / s; return Math.exp(-z * z / 2) / (s * Math.sqrt(2 * Math.PI)); }
  function normInv(p) {
    if (p <= 0 || p >= 1) fail(ERR.MATH);
    var a = [-3.969683028665376e+01, 2.209460984245205e+02, -2.759285104469687e+02, 1.383577518672690e+02, -3.066479806614716e+01, 2.506628277459239e+00];
    var b = [-5.447609879822406e+01, 1.615858368580409e+02, -1.556989798598866e+02, 6.680131188771972e+01, -1.328068155288572e+01];
    var c = [-7.784894002430293e-03, -3.223964580411365e-01, -2.400758277161838e+00, -2.549732539343734e+00, 4.374664141464968e+00, 2.938163982698783e+00];
    var d = [7.784695709041462e-03, 3.224671290700398e-01, 2.445134137142996e+00, 3.754408661907416e+00];
    var q, r, x;
    if (p < 0.02425) { q = Math.sqrt(-2 * Math.log(p)); x = (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); }
    else if (p > 1 - 0.02425) { q = Math.sqrt(-2 * Math.log(1 - p)); x = -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); }
    else { q = p - 0.5; r = q * q; x = (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1); }
    for (var k = 0; k < 3; k++) {
      var e = normCdf(x) - p, u = e * Math.sqrt(2 * Math.PI) * Math.exp(x * x / 2);
      x = x - u / (1 + x * u / 2);
    }
    return x;
  }
  function lgamma(x) {
    var g = 7, cf = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059,
      12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
    if (x < 0.5) return Math.log(Math.PI / Math.abs(Math.sin(Math.PI * x))) - lgamma(1 - x);
    x -= 1;
    var a = cf[0], t = x + g + 0.5;
    for (var i = 1; i < 9; i++) a += cf[i] / (x + i);
    return 0.5 * Math.log(2 * Math.PI) + (x + 0.5) * Math.log(t) - t + Math.log(a);
  }
  function binomPd(x, N, p) {
    if (!Number.isInteger(N) || N < 0 || p < 0 || p > 1) fail(ERR.MATH);
    if (!Number.isInteger(x) || x < 0 || x > N) return 0;
    if (p === 0) return x === 0 ? 1 : 0;
    if (p === 1) return x === N ? 1 : 0;
    var lc = lgamma(N + 1) - lgamma(x + 1) - lgamma(N - x + 1);
    if (N <= 170) { var c = 1; for (var i = 1; i <= x; i++) c = c * (N - x + i) / i; lc = Math.log(c); }
    return Math.exp(lc + x * Math.log(p) + (N - x) * Math.log(1 - p));
  }
  function binomCd(x, N, p) { if (x < 0) return 0; var s = 0, X = Math.min(Math.floor(x), N); for (var k = 0; k <= X; k++) s += binomPd(k, N, p); return Math.min(1, s); }
  function poisPd(x, l) {
    if (l <= 0) fail(ERR.MATH);
    if (!Number.isInteger(x) || x < 0) return 0;
    return Math.exp(x * Math.log(l) - l - lgamma(x + 1));
  }
  function poisCd(x, l) { if (x < 0) return 0; var s = 0; for (var k = 0; k <= Math.floor(x); k++) s += poisPd(k, l); return Math.min(1, s); }

  // ------------------------------------------------------------------
  // Tiện ích cấp cao: tính chuỗi
  // ------------------------------------------------------------------
  function lexFor(str, s) {
    str = String(str);
    if (s && s.decComma) str = str.replace(/,/g, '.').replace(/;/g, ',');
    return lex(str);
  }
  function evalString(str, ctx) {
    var toks = lexFor(str, ctx && ctx.settings);
    var ast = parse(toks, {});
    return evaluate(ast, ctx);
  }
  function evalReal(str, ctx) {
    if (String(str).trim() === '') fail(ERR.SYN);
    var v = evalString(str, ctx);
    return real(v);
  }

  // ------------------------------------------------------------------
  // Bảng tuần hoàn 118 nguyên tố (IUPAC chuẩn)
  // [Z, Ký hiệu, Tên, M(g/mol), Chu kỳ, Nhóm, Nhóm chất]
  // ------------------------------------------------------------------
  var ELEMENTS = [
    [1,'H','Hydrogen',1.008,1,1,'nk'],[2,'He','Helium',4.0026,1,18,'kh'],
    [3,'Li','Lithium',6.94,2,1,'klk'],[4,'Be','Beryllium',9.0122,2,2,'kth'],[5,'B','Boron',10.81,2,13,'ak'],[6,'C','Carbon',12.011,2,14,'nk'],[7,'N','Nitrogen',14.007,2,15,'nk'],[8,'O','Oxygen',15.999,2,16,'nk'],[9,'F','Fluorine',18.998,2,17,'hl'],[10,'Ne','Neon',20.180,2,18,'kh'],
    [11,'Na','Sodium',22.990,3,1,'klk'],[12,'Mg','Magnesium',24.305,3,2,'kth'],[13,'Al','Aluminium',26.982,3,13,'kl'],[14,'Si','Silicon',28.085,3,14,'ak'],[15,'P','Phosphorus',30.974,3,15,'nk'],[16,'S','Sulfur',32.06,3,16,'nk'],[17,'Cl','Chlorine',35.45,3,17,'hl'],[18,'Ar','Argon',39.948,3,18,'kh'],
    [19,'K','Potassium',39.098,4,1,'klk'],[20,'Ca','Calcium',40.078,4,2,'kth'],[21,'Sc','Scandium',44.956,4,3,'ct'],[22,'Ti','Titanium',47.867,4,4,'ct'],[23,'V','Vanadium',50.942,4,5,'ct'],[24,'Cr','Chromium',51.996,4,6,'ct'],[25,'Mn','Manganese',54.938,4,7,'ct'],[26,'Fe','Iron',55.845,4,8,'ct'],[27,'Co','Cobalt',58.933,4,9,'ct'],[28,'Ni','Nickel',58.693,4,10,'ct'],[29,'Cu','Copper',63.546,4,11,'ct'],[30,'Zn','Zinc',65.38,4,12,'ct'],[31,'Ga','Gallium',69.723,4,13,'kl'],[32,'Ge','Germanium',72.630,4,14,'ak'],[33,'As','Arsenic',74.922,4,15,'ak'],[34,'Se','Selenium',78.971,4,16,'nk'],[35,'Br','Bromine',79.904,4,17,'hl'],[36,'Kr','Krypton',83.798,4,18,'kh'],
    [37,'Rb','Rubidium',85.468,5,1,'klk'],[38,'Sr','Strontium',87.62,5,2,'kth'],[39,'Y','Yttrium',88.906,5,3,'ct'],[40,'Zr','Zirconium',91.224,5,4,'ct'],[41,'Nb','Niobium',92.906,5,5,'ct'],[42,'Mo','Molybdenum',95.95,5,6,'ct'],[43,'Tc','Technetium',98,5,7,'ct'],[44,'Ru','Ruthenium',101.07,5,8,'ct'],[45,'Rh','Rhodium',102.91,5,9,'ct'],[46,'Pd','Palladium',106.42,5,10,'ct'],[47,'Ag','Silver',107.87,5,11,'ct'],[48,'Cd','Cadmium',112.41,5,12,'ct'],[49,'In','Indium',114.82,5,13,'kl'],[50,'Sn','Tin',118.71,5,14,'kl'],[51,'Sb','Antimony',121.76,5,15,'ak'],[52,'Te','Tellurium',127.60,5,16,'ak'],[53,'I','Iodine',126.90,5,17,'hl'],[54,'Xe','Xenon',131.29,5,18,'kh'],
    [55,'Cs','Caesium',132.91,6,1,'klk'],[56,'Ba','Barium',137.33,6,2,'kth'],
    [57,'La','Lanthanum',138.91,6,3,'ln'],[58,'Ce','Cerium',140.12,6,3,'ln'],[59,'Pr','Praseodymium',140.91,6,3,'ln'],[60,'Nd','Neodymium',144.24,6,3,'ln'],[61,'Pm','Promethium',145,6,3,'ln'],[62,'Sm','Samarium',150.36,6,3,'ln'],[63,'Eu','Europium',151.96,6,3,'ln'],[64,'Gd','Gadolinium',157.25,6,3,'ln'],[65,'Tb','Terbium',158.93,6,3,'ln'],[66,'Dy','Dysprosium',162.50,6,3,'ln'],[67,'Ho','Holmium',164.93,6,3,'ln'],[68,'Er','Erbium',167.26,6,3,'ln'],[69,'Tm','Thulium',168.93,6,3,'ln'],[70,'Yb','Ytterbium',173.05,6,3,'ln'],[71,'Lu','Lutetium',174.97,6,3,'ln'],
    [72,'Hf','Hafnium',178.49,6,4,'ct'],[73,'Ta','Tantalum',180.95,6,5,'ct'],[74,'W','Tungsten',183.84,6,6,'ct'],[75,'Re','Rhenium',186.21,6,7,'ct'],[76,'Os','Osmium',190.23,6,8,'ct'],[77,'Ir','Iridium',192.22,6,9,'ct'],[78,'Pt','Platinum',195.08,6,10,'ct'],[79,'Au','Gold',196.97,6,11,'ct'],[80,'Hg','Mercury',200.59,6,12,'ct'],[81,'Tl','Thallium',204.38,6,13,'kl'],[82,'Pb','Lead',207.2,6,14,'kl'],[83,'Bi','Bismuth',208.98,6,15,'kl'],[84,'Po','Polonium',209,6,16,'kl'],[85,'At','Astatine',210,6,17,'ak'],[86,'Rn','Radon',222,6,18,'kh'],
    [87,'Fr','Francium',223,7,1,'klk'],[88,'Ra','Radium',226,7,2,'kth'],
    [89,'Ac','Actinium',227,7,3,'ac'],[90,'Th','Thorium',232.04,7,3,'ac'],[91,'Pa','Protactinium',231.04,7,3,'ac'],[92,'U','Uranium',238.03,7,3,'ac'],[93,'Np','Neptunium',237,7,3,'ac'],[94,'Pu','Plutonium',244,7,3,'ac'],[95,'Am','Americium',243,7,3,'ac'],[96,'Cm','Curium',247,7,3,'ac'],[97,'Bk','Berkelium',247,7,3,'ac'],[98,'Cf','Californium',251,7,3,'ac'],[99,'Es','Einsteinium',252,7,3,'ac'],[100,'Fm','Fermium',257,7,3,'ac'],[101,'Md','Mendelevium',258,7,3,'ac'],[102,'No','Nobelium',259,7,3,'ac'],[103,'Lr','Lawrencium',266,7,3,'ac'],
    [104,'Rf','Rutherfordium',267,7,4,'ct'],[105,'Db','Dubnium',268,7,5,'ct'],[106,'Sg','Seaborgium',269,7,6,'ct'],[107,'Bh','Bohrium',270,7,7,'ct'],[108,'Hs','Hassium',277,7,8,'ct'],[109,'Mt','Meitnerium',278,7,9,'ct'],[110,'Ds','Darmstadtium',281,7,10,'ct'],[111,'Rg','Roentgenium',282,7,11,'ct'],[112,'Cn','Copernicium',285,7,12,'ct'],[113,'Nh','Nihonium',286,7,13,'kl'],[114,'Fl','Flerovium',289,7,14,'kl'],[115,'Mc','Moscovium',290,7,15,'kl'],[116,'Lv','Livermorium',293,7,16,'kl'],[117,'Ts','Tennessine',294,7,17,'hl'],[118,'Og','Oganesson',294,7,18,'kh']
  ];

  // ------------------------------------------------------------------
  // 880BTG PLUS: Thống kê ghép nhóm, Xác suất toàn phần & Bayes, Hình học & Tọa độ
  // ------------------------------------------------------------------
  function groupedStats(los, his, fs) {
    if (!los.length || los.length !== his.length || los.length !== fs.length) fail(ERR.ARG);
    var n = 0, swx = 0, swx2 = 0, cum = [], mids = [], ws = [];
    for (var i = 0; i < los.length; i++) {
      var a = los[i], b = his[i], f = fs[i];
      if (!(b > a) || f < 0) fail(ERR.MATH);
      var c = (a + b) / 2;
      mids.push(c); ws.push(b - a); n += f; swx += f * c; swx2 += f * c * c; cum.push(n);
    }
    if (n <= 0) fail(ERR.MATH);
    var mean = swx / n, varp = Math.max(0, swx2 / n - mean * mean), sdp = Math.sqrt(varp);
    var vars = n > 1 ? varp * n / (n - 1) : 0, sds = n > 1 ? Math.sqrt(vars) : 0;
    function quant(p) {
      var tgt = p * n;
      for (var k = 0; k < cum.length; k++) {
        if (cum[k] >= tgt && fs[k] > 0) {
          var prev = k > 0 ? cum[k - 1] : 0;
          return los[k] + ((tgt - prev) / fs[k]) * ws[k];
        }
      }
      return his[his.length - 1];
    }
    var mIdx = 0;
    for (var j = 1; j < fs.length; j++) if ((fs[j] / ws[j]) > (fs[mIdx] / ws[mIdx])) mIdx = j;
    var dPrev = mIdx > 0 ? fs[mIdx - 1] : 0, dNext = mIdx + 1 < fs.length ? fs[mIdx + 1] : 0;
    var d1 = fs[mIdx] - dPrev, d2 = fs[mIdx] - dNext;
    var mode = (d1 + d2) === 0 ? mids[mIdx] : los[mIdx] + (d1 / (d1 + d2)) * ws[mIdx];
    return { n: n, mean: mean, varp: varp, sdp: sdp, vars: vars, sds: sds, q1: quant(0.25), med: quant(0.5), q3: quant(0.75), mode: mode };
  }

  function bayesCalc(priors, conds) {
    if (!priors.length || priors.length !== conds.length) fail(ERR.ARG);
    var sumH = 0, pa = 0;
    for (var i = 0; i < priors.length; i++) {
      if (priors[i] < 0 || priors[i] > 1 || conds[i] < 0 || conds[i] > 1) fail(ERR.MATH);
      sumH += priors[i];
      pa += priors[i] * conds[i];
    }
    if (Math.abs(sumH - 1) > 1e-6) fail(ERR.MATH);
    if (pa <= 0) fail(ERR.MATH);
    return { pa: pa, sumH: sumH, post: priors.map(function (ph, i) { return (ph * conds[i]) / pa; }) };
  }

  function solveTriangle(kind, vals, angUnit) {
    var cObj = { angle: angUnit || 'D' };
    var rad = function (x) { return toRad(x, cObj); };
    var deg = function (r) { return fromRad(r, cObj); };
    function finish(a, b, c) {
      if (!(a > 0 && b > 0 && c > 0 && a + b > c + 1e-12 && a + c > b + 1e-12 && b + c > a + 1e-12)) fail(ERR.MATH);
      var p = (a + b + c) / 2;
      var sSq = Math.max(0, p * (p - a) * (p - b) * (p - c));
      var S = Math.sqrt(sSq); // Công thức Heron
      var cosA = Math.max(-1, Math.min(1, (b * b + c * c - a * a) / (2 * b * c)));
      var cosB = Math.max(-1, Math.min(1, (a * a + c * c - b * b) / (2 * a * c)));
      var A = Math.acos(cosA), B = Math.acos(cosB), C = Math.PI - A - B;
      return {
        a: a, b: b, c: c, A: deg(A), B: deg(B), C: deg(C),
        p: p, perim: 2 * p, area: S,
        R: (a * b * c) / (4 * S), r: S / p,
        ha: 2 * S / a, hb: 2 * S / b, hc: 2 * S / c
      };
    }
    if (kind === 'SSS') return [finish(vals[0], vals[1], vals[2])];
    if (kind === 'SAS') {
      var a = vals[0], C = rad(vals[1]), b = vals[2];
      if (C <= 0 || C >= Math.PI) fail(ERR.MATH);
      var c = Math.sqrt(Math.max(0, a * a + b * b - 2 * a * b * Math.cos(C)));
      return [finish(a, b, c)];
    }
    if (kind === 'ASA') {
      var A = rad(vals[0]), c2 = vals[1], B = rad(vals[2]), C2 = Math.PI - A - B;
      if (A <= 0 || B <= 0 || C2 <= 0) fail(ERR.MATH);
      var a2 = c2 * Math.sin(A) / Math.sin(C2), b2 = c2 * Math.sin(B) / Math.sin(C2);
      return [finish(a2, b2, c2)];
    }
    if (kind === 'SSA') {
      var a3 = vals[0], b3 = vals[1], A3 = rad(vals[2]);
      if (A3 <= 0 || A3 >= Math.PI || a3 <= 0 || b3 <= 0) fail(ERR.MATH);
      var sinB = b3 * Math.sin(A3) / a3;
      if (sinB > 1 + 1e-12) fail(ERR.MATH);
      sinB = Math.min(1, sinB);
      var B1 = Math.asin(sinB), res = [];
      [B1, Math.PI - B1].forEach(function (Bc, idx) {
        if (idx === 1 && Math.abs(Math.PI - 2 * B1) < 1e-9) return;
        var Cc = Math.PI - A3 - Bc;
        if (Bc > 1e-12 && Cc > 1e-12) res.push(finish(a3, b3, a3 * Math.sin(Cc) / Math.sin(A3)));
      });
      if (!res.length) fail(ERR.MATH);
      return res;
    }
    fail(ERR.ARG);
  }

  function sectorCalc(R, ang, angUnit) {
    if (!(R > 0)) fail(ERR.MATH);
    var th = toRad(ang, { angle: angUnit || 'D' });
    if (!(th > 0 && th <= 2 * Math.PI + 1e-12)) fail(ERR.MATH);
    return {
      R: R, thetaRad: th,
      arc: R * th, chord: 2 * R * Math.sin(th / 2),
      sectorArea: 0.5 * R * R * th,
      segmentArea: 0.5 * R * R * (th - Math.sin(th)),
      circleArea: Math.PI * R * R
    };
  }

  function geom2D(ax, ay, bx, by, la, lb, lc) {
    var dx = bx - ax, dy = by - ay, dist = Math.hypot(dx, dy);
    var lineA = ay - by, lineB = bx - ax, lineC = ax * by - bx * ay;
    var out = { distAB: dist, mid: [(ax + bx) / 2, (ay + by) / 2], lineEq: [lineA, lineB, lineC] };
    if (la != null && lb != null && (la !== 0 || lb !== 0)) {
      var den = Math.hypot(la, lb);
      out.distA = Math.abs(la * ax + lb * ay + (lc || 0)) / den;
      out.distB = Math.abs(la * bx + lb * by + (lc || 0)) / den;
    }
    return out;
  }

  function plane3D(p1, p2, p3, mPt) {
    var ux = p2[0] - p1[0], uy = p2[1] - p1[1], uz = p2[2] - p1[2];
    var vx = p3[0] - p1[0], vy = p3[1] - p1[1], vz = p3[2] - p1[2];
    var nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    var nLen = Math.hypot(nx, ny, nz);
    if (nLen < 1e-12) fail(ERR.MATH);
    var area = 0.5 * nLen;
    var A = nx, B = ny, C = nz, D = -(A * p1[0] + B * p1[1] + C * p1[2]);
    // Rút gọn nếu hệ số là số nguyên
    if (Number.isInteger(A) && Number.isInteger(B) && Number.isInteger(C) && Number.isInteger(D)) {
      var g = gcd(gcd(Math.abs(A), Math.abs(B)), gcd(Math.abs(C), Math.abs(D))) || 1;
      var sgn = A < 0 || (A === 0 && B < 0) || (A === 0 && B === 0 && C < 0) ? -1 : 1;
      A = sgn * A / g; B = sgn * B / g; C = sgn * C / g; D = sgn * D / g;
    }
    var out = { A: A, B: B, C: C, D: D, areaABC: area, distAB: Math.hypot(ux, uy, uz) };
    if (mPt) {
      out.distM = Math.abs(A * mPt[0] + B * mPt[1] + C * mPt[2] + D) / Math.hypot(A, B, C);
      out.distAM = Math.hypot(mPt[0] - p1[0], mPt[1] - p1[1], mPt[2] - p1[2]);
    }
    return out;
  }

  // ------------------------------------------------------------------
  // Mã QR ISO 18004 thuần JS (Version 1–6 Byte-mode ECC-L có thật, quét được)
  // ------------------------------------------------------------------
  var QR_EXP = new Uint8Array(512), QR_LOG = new Uint8Array(256);
  (function () {
    var x = 1;
    for (var i = 0; i < 255; i++) {
      QR_EXP[i] = x; QR_LOG[x] = i; x <<= 1; if (x & 256) x ^= 0x11d;
    }
    for (var i2 = 255; i2 < 512; i2++) QR_EXP[i2] = QR_EXP[i2 - 255];
  })();
  function qrMul(a, b) { return a && b ? QR_EXP[QR_LOG[a] + QR_LOG[b]] : 0; }
  function qrGenPoly(n) {
    var g = [1];
    for (var i = 0; i < n; i++) {
      var nx = new Array(g.length + 1).fill(0), r = QR_EXP[i];
      for (var j = 0; j < g.length; j++) { nx[j] ^= g[j]; nx[j + 1] ^= qrMul(g[j], r); }
      g = nx;
    }
    return g;
  }
  function qrRs(data, ecLen) {
    var gen = qrGenPoly(ecLen), res = data.slice().concat(new Array(ecLen).fill(0));
    for (var i = 0; i < data.length; i++) {
      var coef = res[i];
      if (coef) for (var j = 1; j < gen.length; j++) res[i + j] ^= qrMul(gen[j], coef);
    }
    return res.slice(data.length);
  }
  function qrMatrix(text) {
    var bytes = [], utf = unescape(encodeURIComponent(String(text || 'EduStudio10')));
    for (var u = 0; u < utf.length; u++) bytes.push(utf.charCodeAt(u));
    // Version table [ver, dataCap, ecCount, alignPos]
    var VERS = [
      [1, 19, 7, []], [2, 34, 10, [6, 18]], [3, 55, 15, [6, 22]],
      [4, 80, 20, [6, 26]], [5, 108, 26, [6, 30]], [6, 136, 36, [6, 34]]
    ];
    var vSpec = VERS[VERS.length - 1];
    for (var vi = 0; vi < VERS.length; vi++) if (bytes.length + 2 <= VERS[vi][1]) { vSpec = VERS[vi]; break; }
    if (bytes.length + 2 > vSpec[1]) bytes = bytes.slice(0, vSpec[1] - 2);
    var ver = vSpec[0], dataCap = vSpec[1], ecCnt = vSpec[2], align = vSpec[3], size = 17 + 4 * ver;
    var bits = [];
    function pushBits(val, n) { for (var b = n - 1; b >= 0; b--) bits.push((val >> b) & 1); }
    pushBits(4, 4); // Byte mode
    pushBits(bytes.length, 8);
    bytes.forEach(function (b) { pushBits(b, 8); });
    pushBits(0, Math.min(4, dataCap * 8 - bits.length));
    while (bits.length % 8) bits.push(0);
    var data = [];
    for (var bi = 0; bi < bits.length; bi += 8) {
      var by = 0; for (var k = 0; k < 8; k++) by = (by << 1) | bits[bi + k]; data.push(by);
    }
    var pad = [0xec, 0x11], pi = 0;
    while (data.length < dataCap) { data.push(pad[pi % 2]); pi++; }
    // Version 6 (36 ec) uses 2 blocks of (68 data, 18 ec); others use 1 block
    var allBytes;
    if (ver === 6) {
      var d1 = data.slice(0, 68), d2 = data.slice(68, 136);
      var e1 = qrRs(d1, 18), e2 = qrRs(d2, 18);
      allBytes = [];
      for (var m = 0; m < 68; m++) allBytes.push(d1[m], d2[m]);
      for (var m2 = 0; m2 < 18; m2++) allBytes.push(e1[m2], e2[m2]);
    } else {
      allBytes = data.concat(qrRs(data, ecCnt));
    }
    var stream = [];
    for (var s = 0; s < allBytes.length; s++) for (var b2 = 7; b2 >= 0; b2--) stream.push((allBytes[s] >> b2) & 1);

    var mat = [], fixed = [];
    for (var r = 0; r < size; r++) { mat.push(new Array(size).fill(0)); fixed.push(new Array(size).fill(0)); }
    function setF(r0, c0, v) { if (r0 >= 0 && r0 < size && c0 >= 0 && c0 < size) { mat[r0][c0] = v; fixed[r0][c0] = 1; } }
    function finder(r0, c0) {
      for (var dr = -1; dr <= 7; dr++) for (var dc = -1; dc <= 7; dc++) {
        var r2 = r0 + dr, c2 = c0 + dc;
        if (r2 < 0 || r2 >= size || c2 < 0 || c2 >= size) continue;
        var v = (dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6) &&
          (dr === 0 || dr === 6 || dc === 0 || dc === 6 || (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4)) ? 1 : 0;
        setF(r2, c2, v);
      }
    }
    finder(0, 0); finder(0, size - 7); finder(size - 7, 0);
    if (align.length) {
      var ax = align[1], ay = align[1];
      for (var dr2 = -2; dr2 <= 2; dr2++) for (var dc2 = -2; dc2 <= 2; dc2++) {
        setF(ax + dr2, ay + dc2, (Math.abs(dr2) === 2 || Math.abs(dc2) === 2 || (dr2 === 0 && dc2 === 0)) ? 1 : 0);
      }
    }
    for (var t = 8; t < size - 8; t++) { setF(6, t, t % 2 === 0 ? 1 : 0); setF(t, 6, t % 2 === 0 ? 1 : 0); }
    setF(size - 8, 8, 1);
    // Format info reserve spots (Copy 1 & Copy 2 per ISO 18004)
    var fmt1 = [[8,0],[8,1],[8,2],[8,3],[8,4],[8,5],[8,7],[8,8],[7,8],[5,8],[4,8],[3,8],[2,8],[1,8],[0,8]];
    var fmt2 = [[size-1,8],[size-2,8],[size-3,8],[size-4,8],[size-5,8],[size-6,8],[size-7,8],[8,size-8],[8,size-7],[8,size-6],[8,size-5],[8,size-4],[8,size-3],[8,size-2],[8,size-1]];
    fmt1.forEach(function (pt) { setF(pt[0], pt[1], 0); });
    fmt2.forEach(function (pt) { setF(pt[0], pt[1], 0); });

    // Data placement
    var idx = 0, up = -1;
    for (var col = size - 1; col >= 1; col -= 2) {
      if (col === 6) col--;
      for (var row = up < 0 ? size - 1 : 0; up < 0 ? row >= 0 : row < size; row += up) {
        for (var dx = 0; dx < 2; dx++) {
          var cc = col - dx;
          if (!fixed[row][cc]) mat[row][cc] = idx < stream.length ? stream[idx++] : 0;
        }
      }
      up = -up;
    }

    function applyFormat(M, maskId) {
      // ECC L = 01
      var info = (1 << 3) | maskId, rem = info << 10;
      for (var b3 = 14; b3 >= 10; b3--) if ((rem >> b3) & 1) rem ^= (0x537 << (b3 - 10));
      var fmt = ((info << 10) | rem) ^ 0x5412;
      for (var k2 = 0; k2 < 15; k2++) {
        var bit = (fmt >> (14 - k2)) & 1;
        M[fmt1[k2][0]][fmt1[k2][1]] = bit;
        M[fmt2[k2][0]][fmt2[k2][1]] = bit;
      }
    }
    function scoreMask(M) {
      var pen = 0;
      for (var r3 = 0; r3 < size; r3++) {
        var run = 1;
        for (var c3 = 1; c3 < size; c3++) {
          if (M[r3][c3] === M[r3][c3 - 1]) run++;
          else { if (run >= 5) pen += run - 2; run = 1; }
        }
        if (run >= 5) pen += run - 2;
      }
      for (var c4 = 0; c4 < size; c4++) {
        var run2 = 1;
        for (var r4 = 1; r4 < size; r4++) {
          if (M[r4][c4] === M[r4 - 1][c4]) run2++;
          else { if (run2 >= 5) pen += run2 - 2; run2 = 1; }
        }
        if (run2 >= 5) pen += run2 - 2;
      }
      for (var r5 = 0; r5 < size - 1; r5++) for (var c5 = 0; c5 < size - 1; c5++) {
        var sum = M[r5][c5] + M[r5 + 1][c5] + M[r5][c5 + 1] + M[r5 + 1][c5 + 1];
        if (sum === 0 || sum === 4) pen += 3;
      }
      return pen;
    }
    var bestM = null, bestScore = Infinity;
    for (var mid = 0; mid < 8; mid++) {
      var cand = mat.map(function (rowArr, r6) {
        return rowArr.map(function (v, c6) {
          if (fixed[r6][c6]) return v;
          var inv = mid === 0 ? (r6 + c6) % 2 === 0 : mid === 1 ? r6 % 2 === 0 : mid === 2 ? c6 % 3 === 0 :
            mid === 3 ? (r6 + c6) % 3 === 0 : mid === 4 ? (Math.floor(r6 / 2) + Math.floor(c6 / 3)) % 2 === 0 :
            mid === 5 ? ((r6 * c6) % 2 + (r6 * c6) % 3) === 0 : mid === 6 ? ((r6 * c6) % 2 + (r6 * c6) % 3) % 2 === 0 :
            ((r6 + c6) % 2 + (r6 * c6) % 3) % 2 === 0;
          return inv ? (v ^ 1) : v;
        });
      });
      applyFormat(cand, mid);
      var sc = scoreMask(cand);
      if (sc < bestScore) { bestScore = sc; bestM = cand; }
    }
    return bestM;
  }

  var API = {
    ERR: ERR, CalcError: CalcError, TOK: TOK, CONSTANTS: CONSTANTS, CONVERSIONS: CONVERSIONS, ELEMENTS: ELEMENTS,
    Cx: Cx, cx: cx, Cm: Cm, r15: r15, toFrac: toFrac, gcd: gcd, toRecurring: toRecurring,
    lex: lex, lexFor: lexFor, parse: parse, evaluate: evaluate, varsIn: varsIn, solve: solve, factorize: factorize,
    integrate: integrate, deriv: deriv, real: real, isMat: isMat, isVec: isVec, isCx: isCx,
    format: format, fmtReal: fmtReal, fmtDecimal: fmtDecimal, exactReal: exactReal, formatBase: formatBase,
    toDMS: toDMS, minus: minus, esc: esc, fracHtml: fracHtml, fromRad: fromRad, toRad: toRad,
    polyRoots: polyRoots, linSolve: linSolve, stats1: stats1, regression: regression,
    regPredict: regPredict, regInverse: regInverse, groupedStats: groupedStats, bayesCalc: bayesCalc,
    solveTriangle: solveTriangle, sectorCalc: sectorCalc, geom2D: geom2D, plane3D: plane3D, qrMatrix: qrMatrix,
    normPdf: normPdf, normCdf: normCdf, normInv: normInv, binomPd: binomPd, binomCd: binomCd,
    poisPd: poisPd, poisCd: poisCd, evalString: evalString, evalReal: evalReal, roundDisplay: roundDisplay
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  else root.CalcCore = API;
})(this);
