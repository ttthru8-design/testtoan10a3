/* =====================================================================
 *  geo-common.js — Tiện ích dùng chung cho trang vẽ hình
 * ===================================================================== */
(function (root) {
  'use strict';
  var Core = root.CalcCore;

  var G = {};

  // Số dạng Việt Nam: dấu phẩy thập phân, dấu trừ chuẩn
  G.num = function (x, d) {
    if (d === undefined) d = 2;
    if (!isFinite(x)) return '?';
    var p = Math.pow(10, d);
    var v = Math.round(x * p) / p;
    if (Object.is(v, -0) || Math.abs(v) < 1e-12) v = 0;
    var s = v.toFixed(d);
    if (s.indexOf('.') >= 0) s = s.replace(/0+$/, '').replace(/\.$/, '');
    return s.replace('.', ',').replace('-', '−');
  };
  // Giá trị chính xác (phân số, căn, π) dạng HTML, nếu không thì số thập phân
  G.exact = function (x) {
    if (!isFinite(x)) return '?';
    var v = Core.r15(x);
    if (Math.abs(v) < 1e-12) v = 0;
    var h = Core.exactReal(v, {});
    var dec = G.num(x, 4);
    if (h === null) return dec;
    if (/^−?\d+$/.test(h)) return h;
    return h + ' <span class="approx">≈ ' + dec + '</span>';
  };
  G.pt2 = function (p) { return '(' + G.num(p.x) + '; ' + G.num(p.y) + ')'; };
  G.pt3 = function (p) { return '(' + G.num(p.x) + '; ' + G.num(p.y) + '; ' + G.num(p.z) + ')'; };
  G.deg = function (rad) { return G.num(rad * 180 / Math.PI, 2) + '°'; };
  G.esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };

  // Tách tham số lệnh: ưu tiên ";" ; nếu không có thì ","
  G.splitArgs = function (s) {
    s = s.trim();
    if (s === '') return [];
    var sep = s.indexOf(';') >= 0 ? ';' : ',';
    var out = [], depth = 0, cur = '';
    for (var i = 0; i < s.length; i++) {
      var ch = s[i];
      if (ch === '(') depth++;
      if (ch === ')') depth--;
      if (ch === sep && depth === 0) { out.push(cur.trim()); cur = ''; continue; }
      cur += ch;
    }
    out.push(cur.trim());
    return out;
  };
  // Tính số từ chuỗi (dấu phẩy thập phân được chấp nhận)
  G.evalNum = function (s) {
    s = String(s).trim().replace(/,/g, '.');
    var v = Core.evalString(s, { settings: {}, angle: 'R', complex: false, base: false, vars: {}, ans: Core.cx(0), preans: Core.cx(0), mats: {}, vcts: {}, over: {} });
    return Core.real(v);
  };
  // Biên dịch biểu thức theo x (và y)
  G.compile = function (expr) {
    var s = String(expr).trim().replace(/,/g, '.').replace(/;/g, ',').replace(/\*\*/g, '^');
    var ast = Core.parse(Core.lex(s), {});
    var ctx = { settings: {}, angle: 'R', complex: false, base: false, vars: {}, ans: Core.cx(0), preans: Core.cx(0), mats: {}, vcts: {}, over: {} };
    return function (x, y) {
      ctx.over = { x: Core.cx(x), y: Core.cx(y || 0) };
      try { var v = Core.evaluate(ast, ctx); return v.im ? NaN : v.re; } catch (e) { return NaN; }
    };
  };

  // Canvas độ phân giải cao
  G.fitCanvas = function (cv) {
    var r = cv.parentNode.getBoundingClientRect();
    var dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    var w = Math.max(50, Math.floor(r.width)), h = Math.max(50, Math.floor(r.height));
    if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) {
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      cv.style.width = w + 'px'; cv.style.height = h + 'px';
    }
    var ctx = cv.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx: ctx, w: w, h: h, dpr: dpr };
  };

  G.COLORS = ['#1d4ed8', '#dc2626', '#16a34a', '#9333ea', '#ea580c', '#0891b2', '#111827', '#db2777'];

  // Hộp thoại nhập liệu
  G.prompt = function (title, fields, onOk) {
    var modal = document.getElementById('modal');
    document.getElementById('mTitle').textContent = title;
    var body = document.getElementById('mBody');
    body.innerHTML = fields.map(function (f, i) {
      return '<label class="mf"><span>' + f.label + '</span><input data-i="' + i + '" type="text" value="' + G.esc(f.value == null ? '' : f.value) + '" autocomplete="off"></label>';
    }).join('');
    modal.hidden = false;
    var inputs = body.querySelectorAll('input');
    if (inputs[0]) { inputs[0].focus(); inputs[0].select(); }
    function close() { modal.hidden = true; ok.onclick = null; cancel.onclick = null; }
    var ok = document.getElementById('mOk'), cancel = document.getElementById('mCancel');
    ok.onclick = function () {
      var vals = Array.prototype.map.call(inputs, function (i) { return i.value; });
      close(); onOk(vals);
    };
    cancel.onclick = close;
    body.onkeydown = function (e) { if (e.key === 'Enter') ok.onclick(); if (e.key === 'Escape') close(); };
  };

  G.download = function (canvas, name) {
    var a = document.createElement('a');
    a.download = name;
    a.href = canvas.toDataURL('image/png');
    document.body.appendChild(a); a.click(); a.remove();
  };

  G.store = {
    get: function (k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* */ } }
  };

  root.GeoCommon = G;
})(this);
