/* =====================================================================
   MathNote v10 — Gõ công thức & kí hiệu Toán – Lý
   1) Bàn phím kí hiệu nổi (8 nhóm, >200 kí hiệu): bấm là chèn vào ô đang gõ.
      - Ô chữ: chèn kí tự Unicode (α, ≤, ∈, ⊥, Ω…)
      - Ô LaTeX của công thức: chèn lệnh LaTeX tương ứng (\alpha, \leq…)
   2) Gõ tắt trong ô chữ: -> → ,  => ⇒ ,  <= ≤ ,  >= ≥ ,  != ≠ ,  +- ± ,  ~~ ≈ ,
      x^2 → x² ,  a_1 → a₁ ,  \alpha␣ → α ,  \Delta␣ → Δ … ; $...$ → công thức.
   3) "Gõ nhanh không cần LaTeX": gõ kiểu máy tính (-b+-sqrt(delta))/(2a)
      → \frac{-b\pm\sqrt{\delta}}{2a}, xem trước ngay, bấm Enter để chèn.
   4) Mẫu công thức Vật lí 10 (động học, động lực học, năng lượng…).
   ===================================================================== */
(function (root) {
  'use strict';
  var MN = root.MN || {}, app = MN.app;
  var doc = root.document;
  var $ = function (s, r) { return (r || doc).querySelector(s); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  function toast(t) { var el = $('#toast'); if (!el) return; el.textContent = t; el.classList.add('show'); clearTimeout(el._t); el._t = setTimeout(function () { el.classList.remove('show'); }, 2200); }
  function tex(s) { try { return root.katex.renderToString(s, { throwOnError: false, displayMode: false, strict: 'ignore' }); } catch (e) { return esc(s); } }

  // ---------------- Dữ liệu kí hiệu: [hiển thị/Unicode, LaTeX, tên] ----------------
  // '§' trong LaTeX = vị trí con trỏ sau khi chèn
  var G = [
    { id: 'co-ban', name: 'Cơ bản', items: [
      ['+', '+', 'Cộng'], ['−', '-', 'Trừ'], ['×', '\\times ', 'Nhân'], ['÷', '\\div ', 'Chia'], ['·', '\\cdot ', 'Nhân (chấm)'], ['±', '\\pm ', 'Cộng trừ'], ['∓', '\\mp ', 'Trừ cộng'],
      ['=', '=', 'Bằng'], ['≠', '\\neq ', 'Khác'], ['≈', '\\approx ', 'Xấp xỉ'], ['≡', '\\equiv ', 'Đồng nhất'], ['<', '<', 'Nhỏ hơn'], ['>', '>', 'Lớn hơn'], ['≤', '\\leq ', 'Nhỏ hơn hoặc bằng'], ['≥', '\\geq ', 'Lớn hơn hoặc bằng'],
      ['∞', '\\infty ', 'Vô cực'], ['√', '\\sqrt{§}', 'Căn bậc hai'], ['∛', '\\sqrt[3]{§}', 'Căn bậc ba'], ['ⁿ√', '\\sqrt[n]{§}', 'Căn bậc n'], ['a/b', '\\dfrac{§}{}', 'Phân số'], ['½', '\\dfrac{1}{2}', 'Một phần hai'],
      ['x²', '^{2}', 'Bình phương'], ['x³', '^{3}', 'Lập phương'], ['xⁿ', '^{§}', 'Mũ'], ['x₁', '_{§}', 'Chỉ số dưới'], ['|x|', '\\left|§\\right|', 'Giá trị tuyệt đối'], ['( )', '\\left(§\\right)', 'Ngoặc tròn'], ['[ ]', '\\left[§\\right]', 'Ngoặc vuông'], ['{ }', '\\left\\{§\\right\\}', 'Ngoặc nhọn'],
      ['°', '^{\\circ}', 'Độ'], ['%', '\\%', 'Phần trăm'], ['…', '\\ldots ', 'Ba chấm'], ['∝', '\\propto ', 'Tỉ lệ thuận'], ['!', '!', 'Giai thừa']
    ] },
    { id: 'hy-lap', name: 'Hy Lạp', items: [
      ['α', '\\alpha ', 'alpha'], ['β', '\\beta ', 'beta'], ['γ', '\\gamma ', 'gamma'], ['δ', '\\delta ', 'delta'], ['ε', '\\varepsilon ', 'epsilon'], ['ζ', '\\zeta ', 'zeta'], ['η', '\\eta ', 'eta'], ['θ', '\\theta ', 'theta'],
      ['λ', '\\lambda ', 'lambda'], ['μ', '\\mu ', 'mu'], ['ν', '\\nu ', 'nu'], ['ξ', '\\xi ', 'xi'], ['π', '\\pi ', 'pi'], ['ρ', '\\rho ', 'rho'], ['σ', '\\sigma ', 'sigma'], ['τ', '\\tau ', 'tau'],
      ['φ', '\\varphi ', 'phi'], ['χ', '\\chi ', 'chi'], ['ψ', '\\psi ', 'psi'], ['ω', '\\omega ', 'omega'], ['Γ', '\\Gamma ', 'Gamma'], ['Δ', '\\Delta ', 'Delta'], ['Θ', '\\Theta ', 'Theta'], ['Λ', '\\Lambda ', 'Lambda'],
      ['Π', '\\Pi ', 'Pi hoa'], ['Σ', '\\Sigma ', 'Sigma hoa'], ['Φ', '\\Phi ', 'Phi hoa'], ['Ψ', '\\Psi ', 'Psi hoa'], ['Ω', '\\Omega ', 'Omega hoa']
    ] },
    { id: 'tap-hop', name: 'Tập hợp & Logic', items: [
      ['∈', '\\in ', 'Thuộc'], ['∉', '\\notin ', 'Không thuộc'], ['⊂', '\\subset ', 'Tập con'], ['⊃', '\\supset ', 'Chứa'], ['⊆', '\\subseteq ', 'Tập con hoặc bằng'], ['⊄', '\\not\\subset ', 'Không là tập con'],
      ['∪', '\\cup ', 'Hợp'], ['∩', '\\cap ', 'Giao'], ['∖', '\\setminus ', 'Hiệu'], ['∅', '\\varnothing ', 'Tập rỗng'], ['ℕ', '\\mathbb{N}', 'Số tự nhiên'], ['ℕ*', '\\mathbb{N}^*', 'Tự nhiên khác 0'],
      ['ℤ', '\\mathbb{Z}', 'Số nguyên'], ['ℚ', '\\mathbb{Q}', 'Số hữu tỉ'], ['ℝ', '\\mathbb{R}', 'Số thực'], ['∀', '\\forall ', 'Với mọi'], ['∃', '\\exists ', 'Tồn tại'], ['∄', '\\nexists ', 'Không tồn tại'],
      ['¬', '\\neg ', 'Phủ định'], ['∧', '\\land ', 'Và'], ['∨', '\\lor ', 'Hoặc'], ['⇒', '\\Rightarrow ', 'Suy ra'], ['⇔', '\\Leftrightarrow ', 'Tương đương'], ['∴', '\\therefore ', 'Do đó'], ['∵', '\\because ', 'Vì'],
      ['[a;b]', '\\left[§;\\right]', 'Đoạn'], ['(a;b)', '\\left(§;\\right)', 'Khoảng'], ['A̅', '\\overline{§}', 'Phần bù / gạch trên']
    ] },
    { id: 'hinh-hoc', name: 'Hình học', items: [
      ['∠', '\\angle ', 'Góc'], ['∠̂', '\\widehat{§}', 'Góc (mũ)'], ['△', '\\triangle ', 'Tam giác'], ['⊥', '\\perp ', 'Vuông góc'], ['∥', '\\parallel ', 'Song song'], ['∦', '\\nparallel ', 'Không song song'],
      ['≅', '\\cong ', 'Bằng nhau'], ['∼', '\\backsim ', 'Đồng dạng'], ['AB⃗', '\\overrightarrow{§}', 'Vectơ'], ['0⃗', '\\vec{0}', 'Vectơ không'], ['⌒', '\\overset{\\frown}{§}', 'Cung'], ['|AB⃗|', '\\left|\\overrightarrow{§}\\right|', 'Độ dài vectơ'],
      ['°', '^{\\circ}', 'Độ'], ['′', "'", 'Phút / phẩy'], ['⊙', '\\odot ', 'Đường tròn'], ['□', '\\square ', 'Hình vuông'], ['▱', '\\text{▱}', 'Hình bình hành'], ['⋅', '\\cdot ', 'Tích vô hướng'],
      ['sin', '\\sin ', 'sin'], ['cos', '\\cos ', 'cos'], ['tan', '\\tan ', 'tan'], ['cot', '\\cot ', 'cot']
    ] },
    { id: 'giai-tich', name: 'Hàm & Giải tích', items: [
      ['f(x)', 'f(x)', 'Hàm số'], ['∫', '\\int ', 'Tích phân'], ['∫ₐᵇ', '\\int_{§}^{} ', 'Tích phân xác định'], ['∑', '\\sum_{§}^{} ', 'Tổng sigma'], ['∏', '\\prod_{§}^{} ', 'Tích'], ['lim', '\\lim_{x \\to §} ', 'Giới hạn'],
      ['→', '\\to ', 'Tiến tới'], ['∂', '\\partial ', 'Đạo hàm riêng'], ['∇', '\\nabla ', 'Nabla'], ["f′", "f'(x)", 'Đạo hàm'], ['dy/dx', '\\dfrac{dy}{dx}', 'Đạo hàm Leibniz'], ['Δx', '\\Delta x', 'Biến thiên'],
      ['log', '\\log_{§}', 'Logarit'], ['ln', '\\ln ', 'ln'], ['eˣ', 'e^{§}', 'Mũ e'], ['n!', 'n!', 'Giai thừa'], ['Cₙᵏ', 'C_{n}^{k}', 'Tổ hợp'], ['Aₙᵏ', 'A_{n}^{k}', 'Chỉnh hợp'],
      ['{ hệ', '\\begin{cases} § \\\\  \\end{cases}', 'Hệ phương trình'], ['[ tuyển', '\\left[\\begin{array}{l} § \\\\  \\end{array}\\right.', 'Hoặc (tuyển)'], ['ma trận', '\\begin{pmatrix} § &  \\\\  &  \\end{pmatrix}', 'Ma trận 2×2']
    ] },
    { id: 'vat-li', name: 'Vật lí', items: [
      ['v⃗', '\\vec{v}', 'Vectơ vận tốc'], ['a⃗', '\\vec{a}', 'Vectơ gia tốc'], ['F⃗', '\\vec{F}', 'Vectơ lực'], ['p⃗', '\\vec{p}', 'Động lượng'], ['Δ', '\\Delta ', 'Độ biến thiên'], ['v₀', 'v_0', 'Vận tốc đầu'],
      ['λ', '\\lambda ', 'Bước sóng'], ['ω', '\\omega ', 'Tốc độ góc'], ['μ', '\\mu ', 'Hệ số ma sát'], ['ρ', '\\rho ', 'Khối lượng riêng'], ['η', '\\eta ', 'Hiệu suất'], ['ℏ', '\\hbar ', 'h gạch'],
      ['Ω', '\\Omega ', 'Ôm'], ['°C', '^{\\circ}\\text{C}', 'Độ C'], ['K', '\\text{K}', 'Kelvin'], ['N', '\\,\\text{N}', 'Niutơn'], ['J', '\\,\\text{J}', 'Jun'], ['W', '\\,\\text{W}', 'Oát'],
      ['Pa', '\\,\\text{Pa}', 'Paxcan'], ['Hz', '\\,\\text{Hz}', 'Hec'], ['m/s', '\\,\\text{m/s}', 'mét/giây'], ['m/s²', '\\,\\text{m/s}^2', 'mét/giây²'], ['km/h', '\\,\\text{km/h}', 'km/giờ'], ['kg·m/s', '\\,\\text{kg}\\cdot\\text{m/s}', 'Đơn vị động lượng'],
      ['×10ⁿ', '\\times 10^{§}', 'Lũy thừa 10'], ['g≈9,8', 'g\\approx 9{,}8\\,\\text{m/s}^2', 'Gia tốc trọng trường'], ['⇀', '\\rightharpoonup ', 'Mũi tên vectơ'], ['∝', '\\propto ', 'Tỉ lệ']
    ] },
    { id: 'mui-ten', name: 'Mũi tên', items: [
      ['→', '\\rightarrow ', 'Phải'], ['←', '\\leftarrow ', 'Trái'], ['↔', '\\leftrightarrow ', 'Hai chiều'], ['⇒', '\\Rightarrow ', 'Suy ra'], ['⇐', '\\Leftarrow ', 'Được suy ra'], ['⇔', '\\Leftrightarrow ', 'Tương đương'],
      ['↑', '\\uparrow ', 'Lên'], ['↓', '\\downarrow ', 'Xuống'], ['↗', '\\nearrow ', 'Đồng biến'], ['↘', '\\searrow ', 'Nghịch biến'], ['⟶', '\\longrightarrow ', 'Dài'], ['↦', '\\mapsto ', 'Ánh xạ'], ['⇌', '\\rightleftharpoons ', 'Thuận nghịch']
    ] },
    { id: 'chi-so', name: 'Mũ & chỉ số', text: true, items: [
      ['⁰', '^{0}'], ['¹', '^{1}'], ['²', '^{2}'], ['³', '^{3}'], ['⁴', '^{4}'], ['⁵', '^{5}'], ['⁶', '^{6}'], ['⁷', '^{7}'], ['⁸', '^{8}'], ['⁹', '^{9}'], ['⁺', '^{+}'], ['⁻', '^{-}'], ['ⁿ', '^{n}'],
      ['₀', '_{0}'], ['₁', '_{1}'], ['₂', '_{2}'], ['₃', '_{3}'], ['₄', '_{4}'], ['₅', '_{5}'], ['₆', '_{6}'], ['₇', '_{7}'], ['₈', '_{8}'], ['₉', '_{9}'], ['₊', '_{+}'], ['₋', '_{-}'], ['ₓ', '_{x}']
    ] }
  ];

  var PHYS_TPL = [
    ['Vận tốc', 'v=\\dfrac{s}{t}'], ['Gia tốc', 'a=\\dfrac{\\Delta v}{\\Delta t}'], ['Vận tốc NDĐ', 'v=v_0+at'], ['Quãng đường NDĐ', 's=v_0t+\\dfrac{1}{2}at^2'],
    ['Hệ thức độc lập', 'v^2-v_0^2=2as'], ['Rơi tự do', 'h=\\dfrac{1}{2}gt^2'], ['Ném ngang', 'L=v_0\\sqrt{\\dfrac{2h}{g}}'], ['Định luật II', '\\vec{F}=m\\vec{a}'],
    ['Định luật III', '\\vec{F}_{AB}=-\\vec{F}_{BA}'], ['Trọng lực', 'P=mg'], ['Ma sát trượt', 'F_{mst}=\\mu N'], ['Lực đàn hồi', 'F_{\\text{đh}}=k\\left|\\Delta l\\right|'],
    ['Moment lực', 'M=F\\cdot d'], ['Cân bằng moment', 'M_1=M_2'], ['Công', 'A=F\\,s\\cos\\alpha'], ['Công suất', '\\mathscr{P}=\\dfrac{A}{t}=Fv'],
    ['Động năng', 'W_{\\text{đ}}=\\dfrac{1}{2}mv^2'], ['Thế năng', 'W_t=mgh'], ['Cơ năng', 'W=W_{\\text{đ}}+W_t'], ['Hiệu suất', 'H=\\dfrac{A_{ci}}{A_{tp}}\\cdot 100\\%'],
    ['Động lượng', '\\vec{p}=m\\vec{v}'], ['Xung lượng', '\\vec{F}\\,\\Delta t=\\Delta\\vec{p}'], ['Chuyển động tròn', 'v=\\omega r'], ['Gia tốc hướng tâm', 'a_{ht}=\\dfrac{v^2}{r}=\\omega^2r'],
    ['Khối lượng riêng', 'D=\\dfrac{m}{V}'], ['Áp suất', 'p=\\dfrac{F}{S}'], ['Áp suất chất lỏng', 'p=p_a+\\rho gh'], ['Sai số', '\\Delta A=\\left|\\overline{A}-A_i\\right|']
  ];

  // ---------------- Bộ chuyển "gõ kiểu máy tính" → LaTeX ----------------
  var GREEK = ['alpha', 'beta', 'gamma', 'delta', 'epsilon', 'varepsilon', 'zeta', 'eta', 'theta', 'lambda', 'mu', 'nu', 'xi', 'pi', 'rho', 'sigma', 'tau', 'phi', 'varphi', 'chi', 'psi', 'omega',
    'Gamma', 'Delta', 'Theta', 'Lambda', 'Pi', 'Sigma', 'Phi', 'Psi', 'Omega'];
  var FN1 = ['sin', 'cos', 'tan', 'cot', 'arcsin', 'arccos', 'arctan', 'ln', 'log', 'exp', 'max', 'min'];
  var SPECIAL = ['sqrt', 'cbrt', 'root', 'abs', 'vec', 'hat', 'goc', 'bar', 'arc', 'frac', 'int', 'sum', 'prod', 'lim', 'hpt', 'sys'];
  var UNI = { 'π': '\\pi', '∞': '\\infty', 'Δ': '\\Delta', 'α': '\\alpha', 'β': '\\beta', 'λ': '\\lambda', 'ω': '\\omega', 'μ': '\\mu', 'ρ': '\\rho', 'θ': '\\theta', 'φ': '\\varphi', 'Ω': '\\Omega', '°': '^{\\circ}' };
  var OPS = ['<=>', '<->', '=>', '<=', '>=', '!=', '->', '+-', '~~', '**', '+', '-', '−', '*', '×', '·', '÷', '/', '^', '_', '=', '<', '>', '≤', '≥', '≠', '≈', '±', '(', ')', '[', ']', '{', '}', '|', '!', ',', ';', '°', "'", '%', '√'];
  function tokenize(s) {
    var t = [], i = 0, depth = 0;
    while (i < s.length) {
      var c = s[i];
      if (/\s/.test(c)) { i++; continue; }
      if (c === '(') depth++; else if (c === ')') depth--;
      // dấu phẩy thập phân kiểu Việt (2,5) chỉ nhận ở ngoài ngoặc; trong ngoặc dấu phẩy là ngăn cách đối số
      var m = (depth > 0 ? /^\d+(?:\.\d+)?/ : /^\d+(?:[.,]\d+)?/).exec(s.slice(i));
      if (m) { t.push({ k: 'num', v: m[0] }); i += m[0].length; continue; }
      m = /^([A-Za-z])(\d+)(?![A-Za-z])/.exec(s.slice(i)); // v0, x1, a12 → chỉ số dưới
      if (m) { t.push({ k: 'sym', v: m[1] + '_{' + m[2] + '}' }); i += m[0].length; continue; }
      m = /^[A-Za-z]+/.exec(s.slice(i));
      if (m) { t.push({ k: 'id', v: m[0] }); i += m[0].length; continue; }
      if (UNI[c]) { t.push({ k: 'sym', v: UNI[c] }); i++; continue; }
      var op = null;
      for (var j = 0; j < OPS.length; j++) if (s.substr(i, OPS[j].length) === OPS[j]) { op = OPS[j]; break; }
      if (op) { t.push({ k: 'op', v: op }); i += op.length; continue; }
      t.push({ k: 'sym', v: c }); i++;
    }
    return t;
  }
  function strip(x) { // bỏ ngoặc ngoài cùng khi làm tử/mẫu/mũ
    var m = /^\\left\((.*)\\right\)$/.exec(x);
    if (m) { var d = 0, ok = true, s = m[1]; for (var i = 0; i < s.length; i++) { if (s.substr(i, 6) === '\\left(') d++; if (s.substr(i, 7) === '\\right)') { d--; if (d < 0) { ok = false; break; } } } if (ok) return m[1]; }
    return x;
  }
  function brace(x) { return '{' + strip(x) + '}'; }
  function toLatex(src) {
    var T = tokenize(src), p = 0, absDepth = 0;
    var peek = function () { return T[p]; }, next = function () { return T[p++]; };
    var isOp = function (v) { var k = T[p]; return k && k.k === 'op' && k.v === v; };
    function startsFactor() {
      var k = T[p]; if (!k) return false;
      if (k.k === 'num' || k.k === 'id' || k.k === 'sym') return true;
      if (k.k === 'op') { if (k.v === '(' || k.v === '[' || k.v === '{' || k.v === '√') return true; if (k.v === '|') return absDepth === 0; }
      return false;
    }
    function rel() {
      var L = add(), map = { '=': '=', '<': '<', '>': '>', '<=': '\\le ', '>=': '\\ge ', '≤': '\\le ', '≥': '\\ge ', '!=': '\\ne ', '≠': '\\ne ', '=>': '\\Rightarrow ', '<=>': '\\Leftrightarrow ', '->': '\\to ', '<->': '\\leftrightarrow ', '~~': '\\approx ', '≈': '\\approx ' };
      while (peek() && peek().k === 'op' && map[peek().v]) { var o = next().v; L += ' ' + map[o] + ' ' + add(); }
      return L;
    }
    function add() {
      var L = mul();
      while (peek() && peek().k === 'op' && /^(\+|-|−|\+-|±)$/.test(peek().v)) { var o = next().v; L += ({ '+': ' + ', '-': ' - ', '−': ' - ', '+-': ' \\pm ', '±': ' \\pm ' })[o] + mul(); }
      return L;
    }
    function term() { // chuỗi nhân ngầm: 2ab, 3x(x+1)
      var L = unary();
      while (startsFactor()) L += ' ' + unary();
      return L;
    }
    function mul() {
      var L = term();
      while (peek() && peek().k === 'op' && /^(\*|×|·|÷|\/|\*\*)$/.test(peek().v)) {
        var o = next().v;
        if (o === '/') { L = '\\dfrac' + brace(L) + brace(unary()); while (startsFactor()) L += ' ' + unary(); } // 1/2mv^2 = ½·m·v²
        else L += ({ '*': ' \\cdot ', '**': ' \\cdot ', '·': ' \\cdot ', '×': ' \\times ', '÷': ' \\div ' })[o] + term();
      }
      return L;
    }
    function unary() {
      if (isOp('-') || isOp('−')) { next(); return '-' + unary(); }
      if (isOp('+')) { next(); return unary(); }
      if (isOp('+-') || isOp('±')) { next(); return '\\pm ' + unary(); }
      return postfix();
    }
    function postfix() {
      var L = power();
      for (;;) {
        if (isOp('!')) { next(); L += '!'; }
        else if (isOp('°')) { next(); L += '^{\\circ}'; }
        else if (isOp("'")) { next(); L += "'"; }
        else if (isOp('%')) { next(); L += '\\%'; }
        else break;
      }
      return L;
    }
    function expArg() { if (isOp('-') || isOp('−')) { next(); return '-' + expArg(); } return strip(primary()); }
    function power() {
      var L = primary();
      while (isOp('^') || isOp('_')) { var o = next().v; L += o + '{' + expArg() + '}'; }
      return L;
    }
    function args() { // f(a, b; c)
      var out = [];
      if (!isOp('(')) return out;
      next();
      if (isOp(')')) { next(); return out; }
      for (;;) {
        out.push(rel());
        if (isOp(',') || isOp(';')) { next(); continue; }
        if (isOp(')')) next();
        break;
      }
      return out;
    }
    function fnApply(name) {
      var sup = '';
      while (isOp('^') || isOp('_')) { var o = next().v; sup += o + '{' + expArg() + '}'; }
      if (isOp('(')) { var a = args(); return name + sup + '\\left(' + a.join(', ') + '\\right)'; }
      return name + sup + ' ' + (startsFactor() ? power() : '');
    }
    function primary() {
      var k = next();
      if (!k) return '';
      if (k.k === 'num') return k.v.replace(',', '{,}');
      if (k.k === 'sym') return k.v;
      if (k.k === 'op') {
        if (k.v === '(') { var e = rel(); if (isOp(')')) next(); return '\\left(' + e + '\\right)'; }
        if (k.v === '[') { var e2 = rel(); if (isOp(']')) next(); return '\\left[' + e2 + '\\right]'; }
        if (k.v === '{') { var e3 = rel(); if (isOp('}')) next(); return '\\left\\{' + e3 + '\\right\\}'; }
        if (k.v === '|') { absDepth++; var e4 = rel(); absDepth--; if (isOp('|')) next(); return '\\left|' + e4 + '\\right|'; }
        if (k.v === '√') { return '\\sqrt{' + strip(isOp('(') ? primary() : power()) + '}'; }
        return k.v;
      }
      var v = k.v;
      // tên đặc biệt
      if (v === 'inf' || v === 'oo' || v === 'infty') return '\\infty';
      if (v === 'deg') return '^{\\circ}';
      if (GREEK.indexOf(v) >= 0) return '\\' + (v === 'epsilon' ? 'varepsilon' : v === 'phi' ? 'varphi' : v);
      if (FN1.indexOf(v) >= 0) return fnApply('\\' + v);
      if (SPECIAL.indexOf(v) >= 0) {
        var a = args(), A = function (i) { return a[i] !== undefined ? strip(a[i]) : ''; };
        switch (v) {
          case 'sqrt': return '\\sqrt{' + A(0) + '}';
          case 'cbrt': return '\\sqrt[3]{' + A(0) + '}';
          case 'root': return a.length > 1 ? '\\sqrt[' + A(0) + ']{' + A(1) + '}' : '\\sqrt{' + A(0) + '}';
          case 'abs': return '\\left|' + A(0) + '\\right|';
          case 'vec': return '\\overrightarrow{' + A(0) + '}';
          case 'hat': case 'goc': return '\\widehat{' + A(0) + '}';
          case 'bar': return '\\overline{' + A(0) + '}';
          case 'arc': return '\\overset{\\frown}{' + A(0) + '}';
          case 'frac': return '\\dfrac{' + A(0) + '}{' + A(1) + '}';
          case 'int': return '\\int' + (a.length >= 3 ? '_{' + A(1) + '}^{' + A(2) + '}' : '') + ' ' + A(0) + '\\,d' + (A(3) || 'x');
          case 'sum': case 'prod': return '\\' + v + (a.length >= 3 ? '_{' + A(1) + '}^{' + A(2) + '}' : '') + ' ' + A(0);
          case 'lim': return '\\lim_{' + A(1) + '} ' + A(0);
          case 'hpt': case 'sys': return '\\begin{cases} ' + a.map(strip).join(' \\\\ ') + ' \\end{cases}';
        }
      }
      // tên nhiều chữ cái khác: tách từng chữ (nhân ngầm), giữ nguyên chữ hoa liền nhau như AB, ABC
      if (/^[A-Z]+$/.test(v) || v.length === 1) return v;
      return v.split('').join(' ');
    }
    var out = '';
    try {
      while (p < T.length) { var before = p; out += (out ? ' ' : '') + rel(); if (p === before) { out += ' ' + next().v; } if (p < T.length && (isOp(',') || isOp(';'))) { out += next().v === ',' ? ',\\ ' : ';\\ '; } }
    } catch (e) { return src; }
    return out.replace(/\s+/g, ' ').trim();
  }

  // ---------------- Theo dõi ô đang gõ ----------------
  var target = null, savedRange = null;
  function isTextBody(el) { return el && el.isContentEditable && el.closest && el.closest('.it'); }
  function isTexInput(el) { return el && el.id === 'texInput'; }
  function isPlainInput(el) { return el && (el.tagName === 'TEXTAREA' || (el.tagName === 'INPUT' && /^(text|search|)$/.test(el.type))) && !(el.closest && el.closest('#mnSym')); }
  doc.addEventListener('focusin', function (e) {
    var el = e.target;
    if (el.closest && el.closest('#mnSym')) return;
    if (isTextBody(el) || isPlainInput(el)) { target = el; updateMode(); }
  });
  doc.addEventListener('selectionchange', function () {
    var s = root.getSelection && root.getSelection();
    if (s && s.rangeCount && target && target.isContentEditable && target.contains(s.anchorNode)) savedRange = s.getRangeAt(0).cloneRange();
  });

  function insert(item) {
    var el = target;
    if (!el || !doc.body.contains(el)) {
      var a = app && app.active;
      if (a && a.type === 'formula') el = $('#texInput');
      else { toast('Bấm vào khung chữ hoặc ô công thức trước rồi chọn kí hiệu nhé!'); return; }
    }
    if (isTexInput(el)) {
      var t = item[1], caret = t.indexOf('§'); t = t.replace('§', '');
      el.focus();
      var s = el.selectionStart, e2 = el.selectionEnd;
      el.setRangeText(t, s, e2, 'end');
      if (caret >= 0) el.setSelectionRange(s + caret, s + caret);
      el.dispatchEvent(new Event('input', { bubbles: true }));
    } else if (el.isContentEditable) {
      el.focus();
      if (savedRange) { var sel = root.getSelection(); sel.removeAllRanges(); sel.addRange(savedRange); }
      doc.execCommand('insertText', false, item[0]);
      var s2 = root.getSelection(); if (s2.rangeCount) savedRange = s2.getRangeAt(0).cloneRange();
      if (app && app.commitLater) app.commitLater();
    } else {
      el.focus();
      var a2 = el.selectionStart, b2 = el.selectionEnd;
      el.setRangeText(item[0], a2, b2, 'end');
      el.dispatchEvent(new Event('input', { bubbles: true }));
    }
    bumpRecent(item);
  }

  // ---------------- Gõ tắt trong ô chữ ----------------
  var LS = 'mn_sym_prefs', prefs = { quick: true, recent: [] };
  try { var sp = JSON.parse(localStorage.getItem(LS) || '{}'); for (var kk in sp) prefs[kk] = sp[kk]; } catch (e) {}
  function savePrefs() { try { localStorage.setItem(LS, JSON.stringify(prefs)); } catch (e) {} }
  var DIGRAPH = [['<=>', '⇔'], ['≤>', '⇔'], ['<->', '↔'], ['←>', '↔'], ['->', '→'], ['=>', '⇒'], ['<=', '≤'], ['>=', '≥'], ['!=', '≠'], ['+-', '±'], ['~~', '≈'], ['=/=', '≠']];
  var SUP = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '+': '⁺', '-': '⁻', 'n': 'ⁿ' };
  var SUB = { '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄', '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉' };
  var WORDS = {};
  G.forEach(function (g) { g.items.forEach(function (it) { var m = /^\\([A-Za-z]+) ?$/.exec(it[1]); if (m && it[0].length <= 2) WORDS[m[1]] = it[0]; }); });
  ['alpha', 'beta', 'gamma', 'delta', 'theta', 'lambda', 'mu', 'pi', 'rho', 'sigma', 'tau', 'omega', 'Delta', 'Omega'].forEach(function () {});
  var EXTRA = { epsilon: 'ε', phi: 'φ', sqrt: '√', cbrt: '∛', inf: '∞', infty: '∞', deg: '°', le: '≤', ge: '≥', ne: '≠', to: '→', R: 'ℝ', N: 'ℕ', Z: 'ℤ', Q: 'ℚ', vec: '⃗', ohm: 'Ω', hbar: 'ℏ', empty: '∅', degC: '°C', times: '×', div: '÷', cdot: '·', approx: '≈', pm: '±', perp: '⊥', parallel: '∥', angle: '∠', triangle: '△', in: '∈', notin: '∉', subset: '⊂', cup: '∪', cap: '∩', forall: '∀', exists: '∃', therefore: '∴', because: '∵', int: '∫', sum: '∑', prod: '∏', partial: '∂', nabla: '∇' };
  for (var ek in EXTRA) WORDS[ek] = EXTRA[ek];

  function replaceBefore(node, offset, len, str) {
    var r = doc.createRange(); r.setStart(node, offset - len); r.setEnd(node, offset);
    var sel = root.getSelection(); sel.removeAllRanges(); sel.addRange(r);
    doc.execCommand('insertText', false, str);
  }
  function convertAll(str) {
    str = str.replace(/\\([A-Za-z]+)(?=[\s.,;:)\]]|$)/g, function (m, w) { return WORDS[w] ? WORDS[w] : m; });
    str = str.replace(/([\wα-ωΑ-Ω)\]])\^([0-9+\-n])/g, function (m, a, b) { return a + SUP[b]; });
    str = str.replace(/([A-Za-zα-ωΑ-Ω])_([0-9])/g, function (m, a, b) { return a + SUB[b]; });
    DIGRAPH.forEach(function (d) { str = str.split(d[0]).join(d[1]); });
    return str;
  }
  function fullPass(node, off) {
    var v = node.nodeValue, head = convertAll(v.slice(0, off)), tail = v.slice(off);
    if (head === v.slice(0, off)) return;
    node.nodeValue = head + tail;
    var r = doc.createRange(); r.setStart(node, head.length); r.collapse(true);
    var sel = root.getSelection(); sel.removeAllRanges(); sel.addRange(r);
    if (app && app.commitLater) app.commitLater();
  }
  doc.addEventListener('input', function (e) {
    if (!prefs.quick || e.inputType !== 'insertText' || !e.data) return;
    var el = e.target;
    if (!isTextBody(el)) return;
    var sel = root.getSelection(); if (!sel.rangeCount) return;
    var node = sel.anchorNode, off = sel.anchorOffset;
    if (!node || node.nodeType !== 3) return;
    if (e.data.length > 1) { fullPass(node, off); return; } // dán / gõ bằng bộ gõ: đổi cả đoạn vừa chèn
    var before = node.nodeValue.slice(0, off);
    // \tên␣  → kí hiệu
    var mw = /\\([A-Za-z]+)([\s.,;:)\]])$/.exec(before);
    if (mw && WORDS[mw[1]]) { replaceBefore(node, off, mw[0].length, WORDS[mw[1]] + (mw[2] === ' ' ? '' : mw[2])); return; }
    // ^2 → ²  ,  _1 → ₁  (chỉ khi có chữ/số đứng trước)
    var ms = /([\wα-ωΑ-Ω)\]])\^([0-9+\-n])$/.exec(before);
    if (ms) { replaceBefore(node, off, 2, SUP[ms[2]]); return; }
    var mb = /([A-Za-zα-ωΑ-Ω])_([0-9])$/.exec(before);
    if (mb) { replaceBefore(node, off, 2, SUB[mb[2]]); return; }
    for (var i = 0; i < DIGRAPH.length; i++) {
      var d = DIGRAPH[i][0];
      if (before.length >= d.length && before.slice(-d.length) === d) { replaceBefore(node, off, d.length, DIGRAPH[i][1]); return; }
    }
  });

  // ---------------- Bàn phím kí hiệu nổi ----------------
  var pal = null, curTab = 'co-ban';
  function bumpRecent(item) {
    prefs.recent = [item].concat((prefs.recent || []).filter(function (r) { return r[0] !== item[0] || r[1] !== item[1]; })).slice(0, 12);
    savePrefs(); if (pal) renderRecent();
  }
  function mode() { return target && isTexInput(target) ? 'tex' : 'text'; }
  function updateMode() { if (!pal) return; var m = $('#mnSymMode', pal); if (m) m.textContent = mode() === 'tex' ? 'Đang chèn vào: ô LaTeX công thức' : (target ? 'Đang chèn vào: khung chữ' : 'Bấm vào khung chữ / công thức để chèn'); }
  function btn(it, gi, ii) {
    var face = it[0].length > 3 ? '<small>' + esc(it[0]) + '</small>' : esc(it[0]);
    return '<button type="button" class="mns-k" data-g="' + gi + '" data-i="' + ii + '" title="' + esc((it[2] || it[0]) + ' — LaTeX: ' + it[1].replace('§', '')) + '">' + face + '</button>';
  }
  function renderRecent() {
    var r = $('#mnSymRecent', pal); if (!r) return;
    var rec = prefs.recent || [];
    r.innerHTML = rec.length ? rec.map(function (it, i) { return '<button type="button" class="mns-k" data-r="' + i + '" title="' + esc(it[2] || it[0]) + '">' + esc(it[0]) + '</button>'; }).join('') : '<span class="mns-empty">Kí hiệu dùng gần đây sẽ hiện ở đây</span>';
  }
  function renderTab() {
    var gi = 0; G.forEach(function (g, i) { if (g.id === curTab) gi = i; });
    $('#mnSymGrid', pal).innerHTML = G[gi].items.map(function (it, i) { return btn(it, gi, i); }).join('');
    pal.querySelectorAll('[data-tab]').forEach(function (b) { b.classList.toggle('on', b.dataset.tab === curTab); });
  }
  function buildPalette() {
    pal = doc.createElement('div'); pal.id = 'mnSym'; pal.hidden = true;
    pal.innerHTML =
      '<div class="mns-head" id="mnSymHead"><b>⌨ Bàn phím kí hiệu Toán – Lý</b><span class="mns-x" id="mnSymClose" title="Đóng (Esc)">✕</span></div>' +
      '<div class="mns-mode" id="mnSymMode"></div>' +
      '<div class="mns-tabs">' + G.map(function (g) { return '<button type="button" data-tab="' + g.id + '">' + g.name + '</button>'; }).join('') + '</div>' +
      '<div class="mns-grid" id="mnSymGrid"></div>' +
      '<div class="mns-sub">Dùng gần đây</div><div class="mns-grid mns-recent" id="mnSymRecent"></div>' +
      '<label class="mns-quick"><input type="checkbox" id="mnSymQuick"> Gõ tắt trong khung chữ</label>' +
      '<div class="mns-help"><code>-&gt;</code> → &nbsp; <code>=&gt;</code> ⇒ &nbsp; <code>&lt;=</code> ≤ &nbsp; <code>&gt;=</code> ≥ &nbsp; <code>!=</code> ≠ &nbsp; <code>+-</code> ± &nbsp; <code>~~</code> ≈ &nbsp; <code>x^2</code> x² &nbsp; <code>a_1</code> a₁ &nbsp; <code>\\alpha␣</code> α &nbsp; <code>\\Delta␣</code> Δ &nbsp; <code>$x^2$</code> = công thức đẹp</div>';
    doc.body.appendChild(pal);
    // Không lấy mất con trỏ của ô đang gõ
    pal.addEventListener('mousedown', function (e) { if (!e.target.closest('input')) e.preventDefault(); });
    pal.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.tab) { curTab = b.dataset.tab; renderTab(); return; }
      if (b.dataset.r !== undefined) { insert(prefs.recent[+b.dataset.r]); return; }
      if (b.dataset.g !== undefined) insert(G[+b.dataset.g].items[+b.dataset.i]);
    });
    $('#mnSymClose', pal).onclick = function () { togglePalette(false); };
    var q = $('#mnSymQuick', pal); q.checked = !!prefs.quick; q.onchange = function () { prefs.quick = q.checked; savePrefs(); toast(q.checked ? 'Đã bật gõ tắt kí hiệu' : 'Đã tắt gõ tắt kí hiệu'); };
    // Kéo thả bảng
    var head = $('#mnSymHead', pal), drag = null;
    head.addEventListener('pointerdown', function (e) { if (e.target.closest('.mns-x')) return; var r = pal.getBoundingClientRect(); drag = { dx: e.clientX - r.left, dy: e.clientY - r.top }; head.setPointerCapture(e.pointerId); });
    head.addEventListener('pointermove', function (e) { if (!drag) return; pal.style.left = Math.max(4, Math.min(innerWidth - 80, e.clientX - drag.dx)) + 'px'; pal.style.top = Math.max(4, Math.min(innerHeight - 60, e.clientY - drag.dy)) + 'px'; pal.style.right = 'auto'; pal.style.bottom = 'auto'; });
    head.addEventListener('pointerup', function () { drag = null; });
    renderTab(); renderRecent(); updateMode();
  }
  function togglePalette(force) {
    if (!pal) buildPalette();
    var show = typeof force === 'boolean' ? force : pal.hidden;
    pal.hidden = !show;
    var b = $('#btnSymbols'); if (b) b.classList.toggle('on', show);
    if (show) updateMode();
  }
  doc.addEventListener('keydown', function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key === '.') { e.preventDefault(); togglePalette(); }
    else if (e.key === 'Escape' && pal && !pal.hidden && pal.contains(doc.activeElement)) togglePalette(false);
  });

  // ---------------- Bổ sung vào bảng thuộc tính Công thức ----------------
  function enhanceFormula() {
    var ta = $('#texInput'); if (!ta || ta.dataset.v10) return;
    ta.dataset.v10 = '1';
    var box = doc.createElement('div'); box.className = 'mnx-quick';
    box.innerHTML =
      '<div class="mnx-h">✨ Gõ nhanh — không cần biết LaTeX</div>' +
      '<div class="mnx-row"><input id="mnxIn" spellcheck="false" placeholder="VD: (-b+-sqrt(delta))/(2a)  hoặc  v^2-v0^2=2as"><button type="button" class="pb primary" id="mnxGo" title="Chèn vào công thức (Enter)">Chèn</button></div>' +
      '<div class="mnx-prev" id="mnxPrev"><span class="muted">Xem trước sẽ hiện ở đây</span></div>' +
      '<details class="mnx-help"><summary>Cách gõ</summary><div>' +
      '<code>a/b</code> phân số · <code>x^2</code> mũ · <code>a_1</code> chỉ số · <code>sqrt(x)</code> căn · <code>root(3,x)</code> căn bậc 3 · <code>abs(x)</code> trị tuyệt đối · ' +
      '<code>vec(AB)</code> vectơ · <code>goc(ABC)</code> góc · <code>+-</code> ± · <code>&lt;=</code> ≤ · <code>!=</code> ≠ · <code>=&gt;</code> ⇒ · <code>pi</code>, <code>alpha</code>, <code>Delta</code> chữ Hy Lạp · ' +
      '<code>sin(x)</code>, <code>log_2(8)</code> · <code>int(x^2,0,1)</code> tích phân · <code>sum(k,k=1,n)</code> tổng · <code>lim(1/x, x-&gt;inf)</code> giới hạn · <code>hpt(x+y=5; x-y=1)</code> hệ phương trình · <code>30deg</code> độ</div></details>' +
      '<div class="mnx-acts"><button type="button" class="pb" id="mnxPal">⌨ Bàn phím kí hiệu</button><button type="button" class="pb" id="mnxPhys">⚛ Mẫu Vật lí 10</button></div>' +
      '<div class="tpl mnx-phys" id="mnxPhysList" hidden>' + PHYS_TPL.map(function (t, i) { return '<button type="button" class="tb" data-ptpl="' + i + '" title="' + esc(t[1]) + '">' + tex(t[1]) + '<span>' + esc(t[0]) + '</span></button>'; }).join('') + '</div>';
    var err = $('#texErr'); (err || ta).insertAdjacentElement('afterend', box);
    var inp = $('#mnxIn', box), prev = $('#mnxPrev', box);
    function show() { var v = inp.value.trim(); prev.innerHTML = v ? tex(toLatex(v)) + '<div class="mnx-code">' + esc(toLatex(v)) + '</div>' : '<span class="muted">Xem trước sẽ hiện ở đây</span>'; }
    function go() {
      var v = inp.value.trim(); if (!v) return;
      var t = toLatex(v), s = ta.selectionStart, e = ta.selectionEnd;
      var all = ta.value === ta.defaultValue && s === 0 && e === ta.value.length;
      if (all || /^\\frac\{a\+b\}\{c\}$/.test(ta.value)) ta.value = t; else ta.setRangeText(t, s, e, 'end');
      ta.dispatchEvent(new Event('input', { bubbles: true }));
      inp.value = ''; show(); toast('Đã chèn công thức');
    }
    inp.addEventListener('input', show);
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); go(); } e.stopPropagation(); });
    $('#mnxGo', box).onclick = go;
    $('#mnxPal', box).onclick = function () { target = ta; togglePalette(true); };
    $('#mnxPhys', box).onclick = function () { var l = $('#mnxPhysList', box); l.hidden = !l.hidden; };
    box.querySelectorAll('[data-ptpl]').forEach(function (b) {
      b.onclick = function () { var t = PHYS_TPL[+b.dataset.ptpl][1], s = ta.selectionStart, e = ta.selectionEnd; ta.focus(); ta.setRangeText(t, s, e, 'end'); ta.dispatchEvent(new Event('input', { bubbles: true })); };
    });
  }

  function mountButton() {
    var anchor = $('#btnCalc'); if (!anchor || $('#btnSymbols')) return;
    var b = doc.createElement('button'); b.type = 'button'; b.id = 'btnSymbols'; b.className = 'tb2'; b.setAttribute('data-tip', 'Bàn phím kí hiệu Toán – Lý (Ctrl + .)');
    b.innerHTML = '<span class="mns-ico">Ωπ</span> Kí hiệu';
    b.addEventListener('mousedown', function (e) { e.preventDefault(); });
    b.onclick = function () { togglePalette(); };
    anchor.parentNode.insertBefore(b, anchor);
  }
  function init() {
    mountButton();
    var props = $('#propsInner') || $('#props');
    if (props) new MutationObserver(enhanceFormula).observe(props, { childList: true, subtree: true });
    enhanceFormula();
  }
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', init); else init();
  MN.Symbols = { toLatex: toLatex, open: function () { togglePalette(true); }, groups: G, physics: PHYS_TPL };
})(window);
