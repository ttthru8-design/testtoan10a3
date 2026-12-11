/* MathNote Studio — tiện ích dùng chung */
(function (root) {
  'use strict';
  var Core = root.CalcCore;
  var U = {};
  var idc = Date.now() % 100000;
  U.uid = function (p) { return (p || 'o') + (idc++).toString(36) + Math.random().toString(36).slice(2, 5); };
  U.clamp = function (x, a, b) { return Math.max(a, Math.min(b, x)); };
  U.esc = function (s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); };
  U.clone = function (o) { return JSON.parse(JSON.stringify(o)); };
  U.num = function (x, d) {
    if (d === undefined) d = 2;
    if (!isFinite(x)) return '?';
    var p = Math.pow(10, d), v = Math.round(x * p) / p;
    if (Math.abs(v) < 1e-12) v = 0;
    var s = v.toFixed(d);
    if (s.indexOf('.') >= 0) s = s.replace(/0+$/, '').replace(/\.$/, '');
    return s.replace('.', ',').replace('-', '−');
  };
  // Giá trị chính xác dạng chữ thường (dùng trong SVG): 3/4, √2, (1+√5)/2, π/3
  U.exactText = function (x) {
    if (!isFinite(x)) return '?';
    var v = Core.r15(x);
    if (Math.abs(v) < 1e-12) return '0';
    var h = Core.exactReal(v, {});
    if (h === null || bigDen(h)) return U.num(x, 3);
    var div = document.createElement('div');
    div.innerHTML = h;
    function txt(n) {
      if (n.nodeType === 3) return n.nodeValue;
      if (n.classList && n.classList.contains('fr')) {
        var a = txt(n.children[0]), b = txt(n.children[1]);
        if (/[+−-]/.test(a.slice(1))) a = '(' + a + ')';
        if (/[+−-]/.test(b)) b = '(' + b + ')';
        return a + '/' + b;
      }
      var s = '';
      n.childNodes.forEach(function (c) { s += txt(c); });
      return s;
    }
    return txt(div).replace(/\s+/g, '');
  };
  U.exactHtml = function (x) {
    if (!isFinite(x)) return '?';
    var v = Core.r15(x);
    if (Math.abs(v) < 1e-12) return '0';
    var h = Core.exactReal(v, {});
    if (h === null || bigDen(h)) return U.num(x, 4);
    if (/^−?\d+$/.test(h)) return h;
    return h + ' <span class="approx">≈ ' + U.num(x, 4) + '</span>';
  };
  function bigDen(h) { var m = /class="fd">(\d+)</.exec(h); return m && +m[1] > 1000; }
  // Biên dịch biểu thức theo x (và y). Chấp nhận: y = x² − 2x − 3, |x−2|, √x, 2,5x
  U.normalizeExpr = function (s) {
    s = String(s).trim();
    s = s.replace(/^\s*(y|f\s*\(\s*x\s*\))\s*=\s*/i, '');
    s = s.replace(/−/g, '-').replace(/–/g, '-').replace(/·/g, '*').replace(/×/g, '*').replace(/÷/g, '/');
    s = s.replace(/²/g, '^2').replace(/³/g, '^3').replace(/⁴/g, '^4');
    s = s.replace(/(\d),(\d)/g, '$1.$2').replace(/;/g, ',');
    // |...| -> abs(...)
    var out = '', open = false, depth = 0, stack = [];
    for (var i = 0; i < s.length; i++) {
      var ch = s[i];
      if (ch === '|') {
        var prev = out.replace(/\s+$/, '').slice(-1);
        var opening = !stack.length || /[(+\-*/^,=]/.test(prev) || prev === '';
        if (opening) { out += 'abs('; stack.push(depth); }
        else { out += ')'; stack.pop(); }
        continue;
      }
      if (ch === '(') depth++;
      if (ch === ')') depth--;
      out += ch;
    }
    while (stack.length) { out += ')'; stack.pop(); }
    return out.replace(/sqrt\s*/g, 'sqrt').replace(/√\s*\(/g, 'sqrt(');
  };
  U.compile = function (expr, vars) {
    var s = U.normalizeExpr(expr);
    var ast = Core.parse(Core.lex(s), {});
    var ctx = { settings: {}, angle: 'R', complex: false, base: false, vars: {}, ans: Core.cx(0), preans: Core.cx(0), mats: {}, vcts: {}, over: {} };
    var f = function (x, y) {
      ctx.over = { x: Core.cx(x), y: Core.cx(y || 0) };
      try { var v = Core.evaluate(ast, ctx); return v.im ? NaN : v.re; } catch (e) { return NaN; }
    };
    f.src = s;
    return f;
  };
  U.evalNum = function (s) {
    var v = Core.evalString(String(s).replace(/(\d),(\d)/g, '$1.$2').replace(/;/g, ','), { settings: {}, angle: 'R', complex: false, base: false, vars: {}, ans: Core.cx(0), preans: Core.cx(0), mats: {}, vcts: {}, over: {} });
    return Core.real(v);
  };
  U.tex = function (src, display) {
    try { return root.katex.renderToString(String(src), { displayMode: !!display, throwOnError: false, strict: 'ignore', output: 'html' }); }
    catch (e) { return '<span class="texerr">' + U.esc(src) + '</span>'; }
  };
  U.download = function (name, data, mime) {
    var blob = data instanceof Blob ? data : new Blob([data], { type: mime || 'application/octet-stream' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
  };
  U.svgEl = function (s) { return s; };
  root.MN = root.MN || {};
  root.MN.U = U;
})(this);
