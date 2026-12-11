/* =====================================================================
 *  modes.js — Chế độ bảng 580VN X & 880BTG / 880BTG PLUS
 *  Gồm: Eqn, Ineq, Ratio, Table, Stat (+ Ghép nhóm PLUS), Dist (+ Bayes PLUS),
 *       Sheet, MathBox (Xúc xắc, Đồng xu, Đường tròn ĐV, Trục số), Verify, Geom PLUS
 * ===================================================================== */
(function (root) {
  'use strict';
  var Core = root.CalcCore;

  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;'); }
  function inp(key, val, ph, extra) {
    return '<input class="kp" data-k="' + key + '" value="' + esc(val) + '" placeholder="' + esc(ph || '0') +
      '" inputmode="none" autocomplete="off" spellcheck="false"' + (extra || '') + '>';
  }
  function seg(name, options, cur) {
    return '<div class="seg" data-seg="' + name + '">' + options.map(function (o) {
      return '<button type="button" data-v="' + o[0] + '" class="' + (o[0] === cur ? 'on' : '') + '">' + o[1] + '</button>';
    }).join('') + '</div>';
  }
  function errMsg(e) { return (e && e.type) ? e.type : 'Math ERROR'; }
  function bindSeg(el, name, fn) {
    var s = el.querySelector('[data-seg="' + name + '"]');
    if (!s) return;
    s.addEventListener('click', function (ev) {
      var b = ev.target.closest('button'); if (!b) return;
      fn(b.getAttribute('data-v'));
    });
  }
  function collect(el, store) {
    el.querySelectorAll('input.kp[data-k], select.kps[data-k]').forEach(function (i) { store[i.getAttribute('data-k')] = i.value; });
  }
  function bindPersist(el, store, api) {
    el.addEventListener('input', function (ev) {
      var i = ev.target;
      if (i.matches && (i.matches('input.kp[data-k]') || i.matches('select.kps[data-k]'))) { store[i.getAttribute('data-k')] = i.value; api.save(); }
    });
    el.addEventListener('change', function (ev) {
      var i = ev.target;
      if (i.matches && i.matches('select.kps[data-k]')) { store[i.getAttribute('data-k')] = i.value; api.save(); }
    });
  }
  function num(api, str, def) {
    if (str == null || String(str).trim() === '') {
      if (def !== undefined) return def;
      throw new Core.CalcError(Core.ERR.SYN);
    }
    return api.evalNum(str);
  }
  var SUB = ['₀', '₁', '₂', '₃', '₄', '₅', '₆', '₇', '₈', '₉'];
  function sub(n) { return String(n).split('').map(function (d) { return SUB[+d]; }).join(''); }

  // ==================================================================
  // PHƯƠNG TRÌNH / HỆ PHƯƠNG TRÌNH
  // ==================================================================
  var Eqn = {
    title: 'Phương trình / Hệ PT',
    mount: function (el, api) {
      var st = api.store('eqn', { type: 'poly2', v: {} });
      function render() {
        var t = st.type, h = '';
        h += seg('type', [['sys2', 'Hệ 2 ẩn'], ['sys3', 'Hệ 3 ẩn'], ['sys4', 'Hệ 4 ẩn'], ['poly2', 'Bậc 2'], ['poly3', 'Bậc 3'], ['poly4', 'Bậc 4']], t);
        h += '<div class="pform">';
        if (t.indexOf('sys') === 0) {
          var n = +t.slice(3), names = ['x', 'y', 'z', 't'], L = 'abcd';
          h += '<table class="grid"><tr>' + names.slice(0, n).map(function (v) { return '<th>' + v + '</th>'; }).join('') + '<th>=</th></tr>';
          for (var r = 0; r < n; r++) {
            h += '<tr>';
            for (var c = 0; c <= n; c++) {
              var key = t + '_' + r + '_' + c;
              h += '<td>' + inp(key, st.v[key] || '', (c < n ? L[c] : (n === 2 ? 'c' : n === 3 ? 'd' : 'e')) + sub(r + 1)) + '</td>';
            }
            h += '</tr>';
          }
          h += '</table>';
          h += '<div class="hint">' + (n === 2 ? 'a₁x + b₁y = c₁' : n === 3 ? 'a₁x + b₁y + c₁z = d₁' : 'a₁x + b₁y + c₁z + d₁t = e₁') + '</div>';
        } else {
          var deg = +t.slice(4), labels = 'abcde';
          var form = deg === 2 ? 'aX² + bX + c = 0' : deg === 3 ? 'aX³ + bX² + cX + d = 0' : 'aX⁴ + bX³ + cX² + dX + e = 0';
          h += '<div class="hint">' + form + '</div><table class="grid"><tr>';
          for (var k = 0; k <= deg; k++) h += '<th>' + labels[k] + '</th>';
          h += '</tr><tr>';
          for (var k2 = 0; k2 <= deg; k2++) { var key2 = t + '_' + k2; h += '<td>' + inp(key2, st.v[key2] || '', labels[k2]) + '</td>'; }
          h += '</tr></table>';
        }
        h += '<div class="btns"><button type="button" class="pbtn primary" data-act="solve">Giải [EXE]</button><button type="button" class="pbtn" data-act="clear">Xóa hệ số</button></div>';
        h += '<div class="pres" id="eqres"></div></div>';
        el.innerHTML = h;
        bindSeg(el, 'type', function (v) { st.type = v; api.save(); render(); });
        el.querySelector('[data-act="solve"]').onclick = solve;
        el.querySelector('[data-act="clear"]').onclick = function () {
          Object.keys(st.v).forEach(function (k) { if (k.indexOf(st.type + '_') === 0) delete st.v[k]; });
          api.save(); render();
        };
        api.focusFirst(el);
      }
      function solve() {
        collect(el, st.v); api.save();
        var out = el.querySelector('#eqres'), t = st.type;
        try {
          var h = '';
          if (t.indexOf('sys') === 0) {
            var n = +t.slice(3), M = [];
            for (var r = 0; r < n; r++) {
              M.push([]);
              for (var c = 0; c <= n; c++) M[r].push(num(api, st.v[t + '_' + r + '_' + c], 0));
            }
            var res = Core.linSolve(M), names = ['x', 'y', 'z', 't'];
            if (res.status === 'none') h = '<div class="big">Vô nghiệm <small>(No Solution)</small></div>';
            else if (res.status === 'inf') h = '<div class="big">Vô số nghiệm <small>(Infinite Solution)</small></div>';
            else h = res.x.map(function (x, i) { return '<div class="row"><span>' + names[i] + ' =</span><b>' + api.fmt(x) + '</b></div>'; }).join('');
          } else {
            var deg = +t.slice(4), coef = [];
            for (var k = 0; k <= deg; k++) coef.push(num(api, st.v[t + '_' + k], 0));
            if (coef[0] === 0) throw new Core.CalcError(Core.ERR.MATH);
            var roots = Core.polyRoots(coef);
            var shown = [], mults = [];
            roots.forEach(function (z) {
              var idx = -1;
              for (var k2 = 0; k2 < shown.length; k2++) {
                if (Math.abs(z.re - shown[k2].re) < 1e-11 && Math.abs(z.im - shown[k2].im) < 1e-11) { idx = k2; break; }
              }
              if (idx >= 0) mults[idx]++; else { shown.push(z); mults.push(1); }
            });
            h = shown.map(function (z, i) {
              var mNote = (deg >= 3 && mults[i] > 1) ? ' <small style="opacity:.65">(bội ' + mults[i] + ')</small>' : '';
              return '<div class="row"><span>x' + sub(i + 1) + ' =</span><b>' + api.fmtC(z) + mNote + '</b></div>';
            }).join('');
            if (deg === 2) {
              var a = coef[0], b = coef[1], c2 = coef[2];
              var xv = Core.r15(-b / (2 * a)), yv = Core.r15(c2 - b * b / (4 * a));
              h += '<div class="row sub"><span>' + (a > 0 ? 'Cực tiểu' : 'Cực đại') + ' x =</span><b>' + api.fmt(xv) + '</b></div>';
              h += '<div class="row sub"><span>' + (a > 0 ? 'Cực tiểu' : 'Cực đại') + ' y =</span><b>' + api.fmt(yv) + '</b></div>';
            }
            if (roots.some(function (z) { return z.im !== 0; })) h += '<div class="hint">Có nghiệm phức (i² = −1).</div>';
          }
          out.innerHTML = h;
        } catch (e) { out.innerHTML = '<div class="perr">' + errMsg(e) + '</div>'; }
      }
      bindPersist(el, st.v, api);
      render();
    }
  };

  // ==================================================================
  // BẤT PHƯƠNG TRÌNH
  // ==================================================================
  var Ineq = {
    title: 'Bất phương trình',
    mount: function (el, api) {
      var st = api.store('ineq', { deg: '2', op: 'gt', v: {} });
      var OPS = { gt: '> 0', lt: '< 0', ge: '≥ 0', le: '≤ 0' };
      function render() {
        var deg = +st.deg, labels = 'abcde', h = '';
        h += seg('deg', [['2', 'Bậc 2'], ['3', 'Bậc 3'], ['4', 'Bậc 4']], st.deg);
        h += seg('op', [['gt', '>'], ['lt', '<'], ['ge', '≥'], ['le', '≤']], st.op);
        var terms = deg === 2 ? 'aX² + bX + c' : deg === 3 ? 'aX³ + bX² + cX + d' : 'aX⁴ + bX³ + cX² + dX + e';
        h += '<div class="pform"><div class="hint">' + terms + ' ' + OPS[st.op] + '</div><table class="grid"><tr>';
        for (var k = 0; k <= deg; k++) h += '<th>' + labels[k] + '</th>';
        h += '</tr><tr>';
        for (var k2 = 0; k2 <= deg; k2++) { var key = 'd' + deg + '_' + k2; h += '<td>' + inp(key, st.v[key] || '', labels[k2]) + '</td>'; }
        h += '</tr></table><div class="btns"><button type="button" class="pbtn primary" data-act="solve">Giải [EXE]</button></div><div class="pres" id="inres"></div></div>';
        el.innerHTML = h;
        bindSeg(el, 'deg', function (v) { st.deg = v; api.save(); render(); });
        bindSeg(el, 'op', function (v) { st.op = v; api.save(); render(); });
        el.querySelector('[data-act="solve"]').onclick = solve;
        api.focusFirst(el);
      }
      function solve() {
        collect(el, st.v); api.save();
        var out = el.querySelector('#inres'), deg = +st.deg;
        try {
          var coef = [];
          for (var k = 0; k <= deg; k++) coef.push(num(api, st.v['d' + deg + '_' + k], 0));
          if (coef[0] === 0) throw new Core.CalcError(Core.ERR.MATH);
          var rs = Core.polyRoots(coef).filter(function (z) { return z.im === 0; }).map(function (z) { return z.re; }).sort(function (a, b) { return a - b; });
          var r = [];
          rs.forEach(function (x) { if (!r.length || Math.abs(x - r[r.length - 1]) > 1e-9 * Math.max(1, Math.abs(x))) r.push(x); });
          function P(x) { var s = 0; coef.forEach(function (c) { s = s * x + c; }); return s; }
          function sat(v) { return st.op === 'gt' ? v > 0 : st.op === 'lt' ? v < 0 : st.op === 'ge' ? v >= 0 : v <= 0; }
          var k3 = r.length, seq = [];
          for (var i = 0; i <= k3; i++) {
            var t;
            if (k3 === 0) t = 0;
            else if (i === 0) t = r[0] - 1 - Math.abs(r[0]);
            else if (i === k3) t = r[k3 - 1] + 1 + Math.abs(r[k3 - 1]);
            else t = (r[i - 1] + r[i]) / 2;
            seq.push({ type: 'I', i: i, ok: sat(P(t)) });
            if (i < k3) seq.push({ type: 'R', i: i, ok: sat(0) });
          }
          var parts = [], j = 0;
          while (j < seq.length) {
            if (!seq[j].ok) { j++; continue; }
            var s0 = j;
            while (j + 1 < seq.length && seq[j + 1].ok) j++;
            var e0 = j; j++;
            if (s0 === 0 && e0 === seq.length - 1) { parts = ['ALL']; break; }
            var A = seq[s0], B = seq[e0];
            if (s0 === e0 && A.type === 'R') { parts.push('x = ' + api.fmt(r[A.i])); continue; }
            var left = '', right = '';
            if (s0 !== 0) left = A.type === 'R' ? api.fmt(r[A.i]) + ' ≤ ' : api.fmt(r[A.i - 1]) + ' < ';
            if (e0 !== seq.length - 1) right = B.type === 'R' ? ' ≤ ' + api.fmt(r[B.i]) : ' < ' + api.fmt(r[B.i]);
            parts.push(left + 'x' + right);
          }
          var h;
          if (parts[0] === 'ALL') h = '<div class="big">Mọi x ∈ ℝ <small>(All Real Numbers)</small></div>';
          else if (!parts.length) h = '<div class="big">Vô nghiệm <small>(No Solution)</small></div>';
          else h = parts.map(function (p) { return '<div class="row ineq"><b>' + p + '</b></div>'; }).join('');
          out.innerHTML = h;
        } catch (e) { out.innerHTML = '<div class="perr">' + errMsg(e) + '</div>'; }
      }
      bindPersist(el, st.v, api);
      render();
    }
  };

  // ==================================================================
  // TỈ LỆ
  // ==================================================================
  var Ratio = {
    title: 'Tỉ lệ',
    mount: function (el, api) {
      var st = api.store('ratio', { type: '1', v: {} });
      function render() {
        var h = seg('type', [['1', 'A : B = X : D'], ['2', 'A : B = C : X']], st.type);
        h += '<div class="pform"><table class="grid"><tr><th>A</th><th>B</th><th>' + (st.type === '1' ? 'D' : 'C') + '</th></tr><tr>' +
          '<td>' + inp('A', st.v.A || '', 'A') + '</td><td>' + inp('B', st.v.B || '', 'B') + '</td><td>' + inp('C', st.v.C || '', st.type === '1' ? 'D' : 'C') + '</td></tr></table>' +
          '<div class="btns"><button type="button" class="pbtn primary" data-act="solve">Tính X [EXE]</button></div><div class="pres" id="rres"></div></div>';
        el.innerHTML = h;
        bindSeg(el, 'type', function (v) { st.type = v; api.save(); render(); });
        el.querySelector('[data-act="solve"]').onclick = solve;
        api.focusFirst(el);
      }
      function solve() {
        collect(el, st.v); api.save();
        var out = el.querySelector('#rres');
        try {
          var A = num(api, st.v.A), B = num(api, st.v.B), C = num(api, st.v.C), X;
          if (st.type === '1') { if (B === 0) throw new Core.CalcError(Core.ERR.MATH); X = A * C / B; }
          else { if (A === 0) throw new Core.CalcError(Core.ERR.MATH); X = B * C / A; }
          out.innerHTML = '<div class="row"><span>X =</span><b>' + api.fmt(Core.r15(X)) + '</b></div>';
        } catch (e) { out.innerHTML = '<div class="perr">' + errMsg(e) + '</div>'; }
      }
      bindPersist(el, st.v, api);
      render();
    }
  };

  // ==================================================================
  // BẢNG GIÁ TRỊ (TABLE)
  // ==================================================================
  var Table = {
    title: 'Bảng giá trị',
    mount: function (el, api) {
      var st = api.store('table', { v: { f: '', g: '', start: '1', end: '5', step: '1' } });
      function render() {
        var useG = api.S.tableG;
        var h = '<div class="pform"><div class="frow"><label>f(x) =</label>' + inp('f', st.v.f, 'vd: x²+1', ' data-wide="1"') + '</div>';
        if (useG) h += '<div class="frow"><label>g(x) =</label>' + inp('g', st.v.g, '(bỏ trống nếu không dùng)', ' data-wide="1"') + '</div>';
        h += '<table class="grid"><tr><th>Bắt đầu</th><th>Kết thúc</th><th>Bước</th></tr><tr><td>' + inp('start', st.v.start, '1') + '</td><td>' +
          inp('end', st.v.end, '5') + '</td><td>' + inp('step', st.v.step, '1') + '</td></tr></table>' +
          '<div class="btns"><button type="button" class="pbtn primary" data-act="go">Lập bảng [EXE]</button><button type="button" class="pbtn" data-act="qr">Mã QR đồ thị</button></div><div class="pres" id="tres"></div></div>';
        el.innerHTML = h;
        el.querySelector('[data-act="go"]').onclick = go;
        el.querySelector('[data-act="qr"]').onclick = function () {
          collect(el, st.v); api.save();
          if (api.showQR) api.showQR('f(x)=' + (st.v.f || 'x') + (st.v.g ? '; g(x)=' + st.v.g : ''), st.v.f || 'x');
        };
        api.focusFirst(el);
      }
      function go() {
        collect(el, st.v); api.save();
        var out = el.querySelector('#tres');
        try {
          if (!st.v.f.trim()) throw new Core.CalcError(Core.ERR.SYN);
          var fa = Core.parse(Core.lexFor(st.v.f, api.S), {});
          var ga = (api.S.tableG && st.v.g.trim()) ? Core.parse(Core.lexFor(st.v.g, api.S), {}) : null;
          var a = num(api, st.v.start), b = num(api, st.v.end), s = num(api, st.v.step);
          if (s === 0 || (b - a) / s < 0) throw new Core.CalcError(Core.ERR.ARG);
          var count = Math.floor((b - a) / s + 1e-9) + 1;
          if (count > 45) throw new Core.CalcError('Range ERROR (tối đa 45 dòng)');
          var h = '<table class="tbl"><tr><th>#</th><th>x</th><th>f(x)</th>' + (ga ? '<th>g(x)</th>' : '') + '</tr>';
          for (var i = 0; i < count; i++) {
            var x = Core.r15(a + i * s);
            h += '<tr><td>' + (i + 1) + '</td><td>' + api.fmtD(x) + '</td><td>' + cell(fa, x) + '</td>' + (ga ? '<td>' + cell(ga, x) + '</td>' : '') + '</tr>';
          }
          out.innerHTML = h + '</table>';
        } catch (e) { out.innerHTML = '<div class="perr">' + errMsg(e) + '</div>'; }
      }
      function cell(ast, x) {
        try { var v = Core.evaluate(ast, api.ctx({ over: { x: Core.cx(x) } })); return api.fmtD(Core.real(v)); }
        catch (e) { return '<span class="cerr">ERROR</span>'; }
      }
      bindPersist(el, st.v, api);
      render();
    }
  };

  // ==================================================================
  // THỐNG KÊ (1-Biến, Hồi quy, & Ghép nhóm [a; b) PLUS)
  // ==================================================================
  var STAT_TYPES = [
    ['one', '1-Biến'], ['grp', 'Ghép nhóm [a;b) PLUS'], ['lin', 'y=a+bx'], ['quad', 'y=a+bx+cx²'],
    ['ln', 'y=a+b·lnx'], ['exp', 'y=a·e^(bx)'], ['abx', 'y=a·bˣ'], ['pow', 'y=a·xᵇ'], ['inv', 'y=a+b/x']
  ];
  var Stat = {
    title: 'Thống kê',
    mount: function (el, api) {
      var st = api.store('stat', { type: 'one', rows: 5, v: {}, px: '', py: '' });
      function render() {
        var grp = st.type === 'grp', two = st.type !== 'one' && !grp, fq = api.S.freq || grp;
        var h = '<div class="stypes">' + seg('type', STAT_TYPES, st.type) + '</div><div class="pform">';
        h += '<table class="grid sgrid"><tr><th>#</th>' + (grp ? '<th>Cận dưới a</th><th>Cận trên b</th><th>Tần số nᵢ</th>' : '<th>x</th>' + (two ? '<th>y</th>' : '') + (fq ? '<th>Tần số</th>' : '')) + '</tr>';
        for (var r = 0; r < st.rows; r++) {
          h += '<tr><td class="rn">' + (r + 1) + '</td>';
          if (grp) {
            h += '<td>' + inp('ga' + r, st.v['ga' + r] || '', 'a' + (r + 1), ' data-r="' + r + '" data-c="ga"') + '</td>';
            h += '<td>' + inp('gb' + r, st.v['gb' + r] || '', 'b' + (r + 1), ' data-r="' + r + '" data-c="gb"') + '</td>';
            h += '<td>' + inp('gf' + r, st.v['gf' + r] || '', 'n' + (r + 1), ' data-r="' + r + '" data-c="gf"') + '</td>';
          } else {
            h += '<td>' + inp('x' + r, st.v['x' + r] || '', '', ' data-r="' + r + '" data-c="x"') + '</td>';
            if (two) h += '<td>' + inp('y' + r, st.v['y' + r] || '', '', ' data-r="' + r + '" data-c="y"') + '</td>';
            if (fq) h += '<td>' + inp('f' + r, st.v['f' + r] || '', '1', ' data-r="' + r + '" data-c="f"') + '</td>';
          }
          h += '</tr>';
        }
        h += '</table><div class="btns"><button type="button" class="pbtn" data-act="add">+ Dòng</button><button type="button" class="pbtn" data-act="del">− Dòng</button>' +
          '<button type="button" class="pbtn" data-act="clear">Xóa dữ liệu</button><button type="button" class="pbtn primary" data-act="calc">Tính [EXE]</button></div>';
        if (!grp) {
          h += '<div class="hint">Bấm [=] xuống dòng kế. Có thể dán nhanh mỗi dòng "x" hoặc "x;y".</div>' +
            '<textarea class="paste" placeholder="Dán dữ liệu ở đây rồi bấm Nhập (tùy chọn)"></textarea><div class="btns"><button type="button" class="pbtn" data-act="paste">Nhập dữ liệu dán</button></div>';
        } else {
          h += '<div class="hint">Mẫu số liệu ghép nhóm (fx-880BTG PLUS): tự tính x̄, σ, s, Q₁, Trung vị Mₑ, Q₃, Mốt Mₒ.</div>';
        }
        h += '<div class="pres" id="sres"></div></div>';
        el.innerHTML = h;
        bindSeg(el, 'type', function (v) { st.type = v; api.save(); render(); });
        el.querySelector('[data-act="add"]').onclick = function () { collect(el, st.v); if (st.rows < 160) st.rows++; api.save(); render(); focusCell(st.rows - 1, grp ? 'ga' : 'x'); };
        el.querySelector('[data-act="del"]').onclick = function () { collect(el, st.v); if (st.rows > 1) { st.rows--; ['x', 'y', 'f', 'ga', 'gb', 'gf'].forEach(function (c) { delete st.v[c + st.rows]; }); } api.save(); render(); };
        el.querySelector('[data-act="clear"]').onclick = function () { st.v = {}; st.rows = 5; api.save(); render(); };
        el.querySelector('[data-act="calc"]').onclick = calc;
        var pst = el.querySelector('[data-act="paste"]');
        if (pst) pst.onclick = function () {
          var lines = el.querySelector('.paste').value.split(/\n+/).map(function (s) { return s.trim(); }).filter(Boolean);
          if (!lines.length) return;
          st.v = {}; st.rows = Math.max(lines.length, 1);
          lines.forEach(function (ln, i) {
            var p = ln.split(/[;\t]+|\s{2,}|,\s+|\s+/).filter(Boolean);
            st.v['x' + i] = p[0] || ''; if (p[1] !== undefined) st.v['y' + i] = p[1]; if (p[2] !== undefined) st.v['f' + i] = p[2];
          });
          api.save(); render();
        };
        api.focusFirst(el);
      }
      el.addEventListener('kpenter', onEnter);
      function focusCell(r, c) { var i = el.querySelector('input[data-r="' + r + '"][data-c="' + c + '"]'); if (i) { i.focus(); i.select && i.select(); } }
      function onEnter(ev) {
        var i = ev.target;
        if (!i.hasAttribute('data-r')) return;
        ev.preventDefault();
        var r = +i.getAttribute('data-r'), c = i.getAttribute('data-c');
        if (r + 1 >= st.rows) { collect(el, st.v); st.rows++; api.save(); render(); }
        focusCell(r + 1, c);
      }
      function data() {
        collect(el, st.v);
        var xs = [], ys = [], fs = [], two = st.type !== 'one';
        for (var r = 0; r < st.rows; r++) {
          var sx = st.v['x' + r];
          if (sx == null || String(sx).trim() === '') continue;
          xs.push(num(api, sx));
          if (two) ys.push(num(api, st.v['y' + r], 0));
          fs.push(api.S.freq ? num(api, st.v['f' + r], 1) : 1);
        }
        if (!xs.length) throw new Core.CalcError('Chưa có dữ liệu');
        return { xs: xs, ys: ys, fs: fs };
      }
      function row(label, v) { return '<div class="row"><span>' + label + '</span><b>' + (isFinite(v) ? api.fmtD(Core.r15(v)) : '—') + '</b></div>'; }
      function calc() {
        api.save();
        var out = el.querySelector('#sres');
        try {
          if (st.type === 'grp') {
            collect(el, st.v);
            var los = [], his = [], gfs = [];
            for (var r = 0; r < st.rows; r++) {
              var aS = st.v['ga' + r], bS = st.v['gb' + r];
              if ((aS == null || !String(aS).trim()) && (bS == null || !String(bS).trim())) continue;
              los.push(num(api, aS)); his.push(num(api, bS)); gfs.push(num(api, st.v['gf' + r], 0));
            }
            if (!los.length) throw new Core.CalcError('Chưa có khoảng dữ liệu');
            var g = Core.groupedStats(los, his, gfs);
            out.innerHTML = '<div class="sec">Thống kê ghép nhóm (PLUS)</div>' +
              row('Cỡ mẫu n', g.n) + row('Số trung bình x̄', g.mean) + row('Phương sai σ²', g.varp) + row('Độ lệch chuẩn σ', g.sdp) +
              row('Phương sai mẫu s²', g.vars) + row('Độ lệch mẫu s', g.sds) +
              row('Tứ phân vị Q₁', g.q1) + row('Trung vị Mₑ (Q₂)', g.med) + row('Tứ phân vị Q₃', g.q3) +
              row('Khoảng tứ phân vị ΔQ', g.q3 - g.q1) + row('Mốt Mₒ', g.mode);
            return;
          }
          var d = data(), h = '';
          var s1 = Core.stats1(d.xs, d.fs);
          h += '<div class="sec">Biến x</div>' + row('x̄', s1.mean) + row('Σx', s1.sx) + row('Σx²', s1.sx2) + row('σ²x', s1.varp) + row('σx', s1.sdp) +
            row('s²x', s1.vars) + row('sx', s1.sds) + row('n', s1.n) + row('min(x)', s1.min) + row('Q₁', s1.q1) + row('Med', s1.med) + row('Q₃', s1.q3) + row('max(x)', s1.max);
          if (st.type !== 'one') {
            var s2 = Core.stats1(d.ys, d.fs), sxy = 0;
            d.xs.forEach(function (x, i) { sxy += d.fs[i] * x * d.ys[i]; });
            h += '<div class="sec">Biến y</div>' + row('ȳ', s2.mean) + row('Σy', s2.sx) + row('Σy²', s2.sx2) + row('σ²y', s2.varp) + row('σy', s2.sdp) +
              row('s²y', s2.vars) + row('sy', s2.sds) + row('min(y)', s2.min) + row('max(y)', s2.max) + row('Σxy', sxy);
            var R = Core.regression(st.type, d.xs, d.ys, d.fs);
            st.reg = R;
            h += '<div class="sec">Hồi quy ' + STAT_TYPES.filter(function (t) { return t[0] === st.type; })[0][1] + '</div>' + row('a', R.a) + row('b', R.b);
            if (st.type === 'quad') h += row('c', R.c); else { h += row('r', R.r); h += row('r²', R.r * R.r); }
            h += '<div class="sec">Ước lượng</div><div class="frow"><label>x =</label>' + inp('px', st.px, 'x') + '<button type="button" class="pbtn" data-act="py">→ ŷ</button></div>' +
              '<div class="frow"><label>y =</label>' + inp('py', st.py, 'y') + '<button type="button" class="pbtn" data-act="px">→ x̂</button></div><div id="pred"></div>';
          }
          out.innerHTML = h;
          var by = out.querySelector('[data-act="py"]'), bx = out.querySelector('[data-act="px"]');
          if (by) by.onclick = function () {
            var p = out.querySelector('#pred');
            try { st.px = out.querySelector('[data-k="px"]').value; var y = Core.regPredict(st.type, R, num(api, st.px)); p.innerHTML = row('ŷ =', y); }
            catch (e) { p.innerHTML = '<div class="perr">' + errMsg(e) + '</div>'; }
            api.save();
          };
          if (bx) bx.onclick = function () {
            var p = out.querySelector('#pred');
            try {
              st.py = out.querySelector('[data-k="py"]').value;
              var xs = Core.regInverse(st.type, R, num(api, st.py));
              p.innerHTML = xs.map(function (x, i) { return row(xs.length > 1 ? 'x̂' + sub(i + 1) + ' =' : 'x̂ =', x); }).join('');
            } catch (e) { p.innerHTML = '<div class="perr">' + errMsg(e) + '</div>'; }
            api.save();
          };
        } catch (e) { out.innerHTML = '<div class="perr">' + errMsg(e) + '</div>'; }
      }
      bindPersist(el, st.v, api);
      render();
    }
  };

  // ==================================================================
  // PHÂN PHỐI XÁC SUẤT + TOÀN PHẦN & BAYES (880BTG PLUS)
  // ==================================================================
  var DIST = {
    npd: ['Phân phối chuẩn – mật độ (Normal PD)', [['x', 'x'], ['s', 'σ'], ['m', 'μ']]],
    ncd: ['Phân phối chuẩn – tích lũy (Normal CD)', [['lo', 'Cận dưới'], ['hi', 'Cận trên'], ['s', 'σ'], ['m', 'μ']]],
    inv: ['Chuẩn nghịch đảo (Inverse Normal)', [['area', 'Diện tích'], ['s', 'σ'], ['m', 'μ']]],
    bpd: ['Nhị thức – P(X = x) (Binomial PD)', [['x', 'x'], ['N', 'N'], ['p', 'p']]],
    bcd: ['Nhị thức – P(X ≤ x) (Binomial CD)', [['x', 'x'], ['N', 'N'], ['p', 'p']]],
    ppd: ['Poisson – P(X = x) (Poisson PD)', [['x', 'x'], ['l', 'λ']]],
    pcd: ['Poisson – P(X ≤ x) (Poisson CD)', [['x', 'x'], ['l', 'λ']]]
  };
  var Dist = {
    title: 'Phân phối & Bayes',
    mount: function (el, api) {
      var st = api.store('dist', { type: 'npd', tail: 'left', bRows: 2, v: { s: '1', m: '0', bh0: '0.4', ba0: '0.8', bh1: '0.6', ba1: '0.3' } });
      function render() {
        var h = '<div class="stypes">' + seg('type', [
          ['npd', 'Chuẩn PD'], ['ncd', 'Chuẩn CD'], ['inv', 'Chuẩn ngược'],
          ['bpd', 'Nhị thức PD'], ['bcd', 'Nhị thức CD'], ['ppd', 'Poisson PD'], ['pcd', 'Poisson CD'],
          ['bayes', 'Bayes & Toàn phần (PLUS)']
        ], st.type) + '</div>';
        if (st.type === 'bayes') {
          var br = st.bRows || 2;
          h += '<div class="pform"><div class="hint">Nhập hệ đầy đủ P(Hᵢ) (tổng = 1) và P(A|Hᵢ) (có thể nhập phân số như 1/3):</div>';
          h += '<table class="grid"><tr><th>i</th><th>P(Hᵢ)</th><th>P(A|Hᵢ)</th></tr>';
          for (var i = 0; i < br; i++) {
            h += '<tr><td class="rn">H' + sub(i + 1) + '</td><td>' + inp('bh' + i, st.v['bh' + i] || '', '0,5') + '</td><td>' + inp('ba' + i, st.v['ba' + i] || '', '0,5') + '</td></tr>';
          }
          h += '</table><div class="btns"><button type="button" class="pbtn" data-act="badd">+ Thêm Hᵢ</button><button type="button" class="pbtn" data-act="bdel">− Bớt</button><button type="button" class="pbtn primary" data-act="go">Tính [EXE]</button></div><div class="pres" id="dres"></div></div>';
        } else {
          var D = DIST[st.type];
          h += '<div class="pform"><div class="hint">' + D[0] + '</div>';
          if (st.type === 'inv') h += '<div style="margin-bottom:6px">' + seg('tail', [['left', 'Đuôi Trái'], ['right', 'Đuôi Phải'], ['center', 'Chính giữa']], st.tail || 'left') + '</div>';
          D[1].forEach(function (f) { h += '<div class="frow"><label>' + f[1] + ' =</label>' + inp(f[0], st.v[f[0]] || '', f[1], ' data-wide="1"') + '</div>'; });
          if (st.type !== 'ncd' && st.type !== 'inv') h += '<div class="hint">Nhập nhiều giá trị x cách nhau "|" để tính danh sách, vd 1|2|3.</div>';
          h += '<div class="btns"><button type="button" class="pbtn primary" data-act="go">Tính [EXE]</button></div><div class="pres" id="dres"></div></div>';
        }
        el.innerHTML = h;
        bindSeg(el, 'type', function (v) { st.type = v; api.save(); render(); });
        bindSeg(el, 'tail', function (v) { st.tail = v; api.save(); render(); });
        var ba = el.querySelector('[data-act="badd"]'), bd = el.querySelector('[data-act="bdel"]');
        if (ba) ba.onclick = function () { collect(el, st.v); if (st.bRows < 6) st.bRows++; api.save(); render(); };
        if (bd) bd.onclick = function () { collect(el, st.v); if (st.bRows > 2) st.bRows--; api.save(); render(); };
        el.querySelector('[data-act="go"]').onclick = go;
        api.focusFirst(el);
      }
      el.addEventListener('kpenter', function (ev) {
        var list = Array.prototype.slice.call(el.querySelectorAll('input.kp'));
        var i = list.indexOf(ev.target);
        if (i >= 0 && i < list.length - 1) { ev.preventDefault(); list[i + 1].focus(); }
      });
      function go() {
        collect(el, st.v); api.save();
        var out = el.querySelector('#dres'), t = st.type, v = st.v;
        try {
          var h = '';
          if (t === 'bayes') {
            var priors = [], conds = [], br = st.bRows || 2;
            for (var i = 0; i < br; i++) { priors.push(num(api, v['bh' + i])); conds.push(num(api, v['ba' + i])); }
            var b = Core.bayesCalc(priors, conds);
            h += '<div class="sec">Xác suất toàn phần</div><div class="row"><span>P(A) = Σ P(Hᵢ)·P(A|Hᵢ) =</span><b>' + api.fmt(Core.r15(b.pa)) + ' <small>(' + api.fmtD(Core.r15(b.pa * 100)) + '%)</small></b></div>';
            h += '<div class="sec">Công thức Bayes (Hậu nghiệm)</div>';
            b.post.forEach(function (pv, idx) {
              h += '<div class="row"><span>P(H' + sub(idx + 1) + ' | A) =</span><b>' + api.fmt(Core.r15(pv)) + ' <small>(' + api.fmtD(Core.r15(pv * 100)) + '%)</small></b></div>';
            });
          } else if (t === 'ncd') {
            var p = Core.normCdf((num(api, v.hi) - num(api, v.m)) / num(api, v.s)) - Core.normCdf((num(api, v.lo) - num(api, v.m)) / num(api, v.s));
            if (num(api, v.s) <= 0) throw new Core.CalcError(Core.ERR.MATH);
            h = '<div class="row"><span>P =</span><b>' + api.fmtD(Core.r15(p)) + '</b></div>';
            var z1 = (num(api, v.lo) - num(api, v.m)) / num(api, v.s), z2 = (num(api, v.hi) - num(api, v.m)) / num(api, v.s);
            h += '<div class="row sub"><span>z:Low =</span><b>' + api.fmtD(Core.r15(z1)) + '</b></div><div class="row sub"><span>z:Up =</span><b>' + api.fmtD(Core.r15(z2)) + '</b></div>';
          } else if (t === 'inv') {
            var s = num(api, v.s), m0 = num(api, v.m), ar = num(api, v.area);
            if (s <= 0) throw new Core.CalcError(Core.ERR.MATH);
            var tail = st.tail || 'left';
            if (tail === 'center') {
              var z = Core.normInv(0.5 + ar / 2);
              h = '<div class="row"><span>x₁ =</span><b>' + api.fmtD(Core.r15(m0 - s * z)) + '</b></div><div class="row"><span>x₂ =</span><b>' + api.fmtD(Core.r15(m0 + s * z)) + '</b></div>';
            } else {
              var pEff = tail === 'right' ? 1 - ar : ar;
              var x = m0 + s * Core.normInv(pEff);
              h = '<div class="row"><span>x =</span><b>' + api.fmtD(Core.r15(x)) + '</b></div>';
            }
          } else {
            var xs = String(v.x || '').split('|').map(function (q) { return q.trim(); }).filter(Boolean);
            if (!xs.length) throw new Core.CalcError(Core.ERR.SYN);
            var rows = xs.map(function (q) {
              var xv = num(api, q), r;
              if (t === 'npd') r = Core.normPdf(xv, num(api, v.s), num(api, v.m));
              else if (t === 'bpd') r = Core.binomPd(xv, num(api, v.N), num(api, v.p));
              else if (t === 'bcd') r = Core.binomCd(xv, num(api, v.N), num(api, v.p));
              else if (t === 'ppd') r = Core.poisPd(xv, num(api, v.l));
              else r = Core.poisCd(xv, num(api, v.l));
              return [xv, r];
            });
            if (rows.length === 1) h = '<div class="row"><span>P =</span><b>' + api.fmtD(Core.r15(rows[0][1])) + '</b></div>';
            else h = '<table class="tbl"><tr><th>#</th><th>x</th><th>P</th></tr>' + rows.map(function (r, i) { return '<tr><td>' + (i + 1) + '</td><td>' + api.fmtD(r[0]) + '</td><td>' + api.fmtD(Core.r15(r[1])) + '</td></tr>'; }).join('') + '</table>';
          }
          out.innerHTML = h;
        } catch (e) { out.innerHTML = '<div class="perr">' + errMsg(e) + '</div>'; }
      }
      bindPersist(el, st.v, api);
      render();
    }
  };

  // ==================================================================
  // BẢNG TÍNH (SPREADSHEET) 5 cột × 45 dòng
  // ==================================================================
  var COLS = ['A', 'B', 'C', 'D', 'E'];
  function numStr(v) { return '(' + Core.r15(v).toPrecision(15).replace('e', 'ᴇ') + ')'; }
  var Sheet = {
    title: 'Bảng tính',
    mount: function (el, api) {
      var st = api.store('sheet', { v: {} });
      var vals = {};
      function compute() {
        vals = {};
        var state = {};
        function get(ref) {
          if (state[ref] === 1) throw new Core.CalcError('Circular ERROR');
          if (ref in vals) { if (vals[ref] === null) throw new Core.CalcError(Core.ERR.MATH); return vals[ref]; }
          state[ref] = 1;
          var raw = st.v[ref], v = 0;
          try {
            if (raw != null && String(raw).trim() !== '') {
              var ex = String(raw).trim();
              if (ex[0] === '=') ex = ex.slice(1);
              ex = ex.replace(/(Sum|Mean|Min|Max)\(\s*([A-E])(\d{1,2})\s*:\s*([A-E])(\d{1,2})\s*\)/gi, function (m, f, c1, r1, c2, r2) {
                var a = Math.min(COLS.indexOf(c1.toUpperCase()), COLS.indexOf(c2.toUpperCase())), b = Math.max(COLS.indexOf(c1.toUpperCase()), COLS.indexOf(c2.toUpperCase()));
                var lo = Math.min(+r1, +r2), hi = Math.max(+r1, +r2), arr = [];
                for (var c = a; c <= b; c++) for (var r = lo; r <= hi; r++) {
                  var ref2 = COLS[c] + r;
                  if (st.v[ref2] != null && String(st.v[ref2]).trim() !== '') arr.push(get(ref2));
                }
                var fl = f.toLowerCase(), res;
                if (!arr.length) res = 0;
                else if (fl === 'sum') res = arr.reduce(function (s, q) { return s + q; }, 0);
                else if (fl === 'mean') res = arr.reduce(function (s, q) { return s + q; }, 0) / arr.length;
                else if (fl === 'min') res = Math.min.apply(null, arr);
                else res = Math.max.apply(null, arr);
                return numStr(res);
              });
              ex = ex.replace(/\b([A-Ea-e])([1-9]\d?)\b/g, function (m, c, r) { return (+r <= 45) ? numStr(get(c.toUpperCase() + r)) : m; });
              v = api.evalNum(ex);
            }
            vals[ref] = v;
          } catch (e) { vals[ref] = null; state[ref] = 2; throw e; }
          state[ref] = 2;
          return v;
        }
        for (var r = 1; r <= 45; r++) COLS.forEach(function (c) { try { get(c + r); } catch (e) { vals[c + r] = null; } });
      }
      function show(i) {
        var ref = i.getAttribute('data-k'), raw = st.v[ref];
        if (document.activeElement === i) { i.value = raw || ''; i.classList.remove('err'); return; }
        if (raw == null || String(raw).trim() === '') { i.value = ''; i.classList.remove('err'); return; }
        var v = vals[ref];
        if (v === null || v === undefined) { i.value = 'ERROR'; i.classList.add('err'); }
        else { i.value = Core.fmtDecimal(v, api.S).replace(/<span class="x10">×10<\/span><sup>(.*?)<\/sup>/, 'ᴇ$1'); i.classList.remove('err'); }
      }
      function refreshAll() { compute(); el.querySelectorAll('input.kp').forEach(show); }
      function render() {
        var h = '<div class="pform"><div class="hint">Nhập số hoặc công thức "=", vd =A1+B1, =Sum(A1:A5), =Mean(A1:B3), =Min(..), =Max(..)</div>' +
          '<div class="cellbar"><span id="cref">A1</span><span id="cval"></span></div><div class="sheetwrap"><table class="sheet"><tr><th></th>' +
          COLS.map(function (c) { return '<th>' + c + '</th>'; }).join('') + '</tr>';
        for (var r = 1; r <= 45; r++) {
          h += '<tr><th>' + r + '</th>' + COLS.map(function (c) { return '<td>' + inp(c + r, '', '', ' data-cell="1"') + '</td>'; }).join('') + '</tr>';
        }
        h += '</table></div><div class="btns"><button type="button" class="pbtn" data-act="clear">Xóa bảng</button><button type="button" class="pbtn primary" data-act="recalc">Tính lại [EXE]</button></div></div>';
        el.innerHTML = h;
        el.querySelector('[data-act="clear"]').onclick = function () { st.v = {}; api.save(); refreshAll(); };
        el.querySelector('[data-act="recalc"]').onclick = refreshAll;
        el.addEventListener('focusin', function (ev) {
          var i = ev.target; if (!i.hasAttribute || !i.hasAttribute('data-cell')) return;
          var ref = i.getAttribute('data-k');
          el.querySelector('#cref').textContent = ref;
          var v = vals[ref];
          el.querySelector('#cval').textContent = (st.v[ref] ? ' = ' + (v === null ? 'ERROR' : Core.r15(v)) : '');
          show(i);
        });
        el.addEventListener('focusout', function (ev) {
          var i = ev.target; if (!i.hasAttribute || !i.hasAttribute('data-cell')) return;
          st.v[i.getAttribute('data-k')] = i.value; api.save();
          setTimeout(refreshAll, 0);
        });
        el.addEventListener('input', function (ev) {
          var i = ev.target; if (!i.hasAttribute || !i.hasAttribute('data-cell')) return;
          st.v[i.getAttribute('data-k')] = i.value; api.save();
        });
        el.addEventListener('kpenter', function (ev) {
          var i = ev.target; if (!i.hasAttribute || !i.hasAttribute('data-cell')) return;
          ev.preventDefault();
          var ref = i.getAttribute('data-k'), c = ref[0], r = +ref.slice(1);
          st.v[ref] = i.value; api.save();
          var nx = el.querySelector('input[data-k="' + c + Math.min(45, r + 1) + '"]');
          refreshAll();
          if (nx) nx.focus();
        });
        refreshAll();
        var first = el.querySelector('input[data-k="A1"]'); if (first) first.focus();
      }
      render();
    }
  };

  // ==================================================================
  // KIỂM TRA ĐÚNG / SAI (VERIFY MODE — fx-580VN X & fx-880BTG)
  // ==================================================================
  var Verify = {
    title: 'Kiểm tra Đúng / Sai',
    mount: function (el, api) {
      var st = api.store('verify', { op: 'eq', lhs: '', rhs: '' });
      function render() {
        var h = seg('op', [['eq', '='], ['ne', '≠'], ['lt', '<'], ['gt', '>'], ['le', '≤'], ['ge', '≥']], st.op);
        h += '<div class="pform"><div class="hint">Kiểm tra mệnh đề toán học ĐÚNG (TRUE) hay SAI (FALSE):</div>';
        h += '<div class="frow"><label>Vế trái =</label>' + inp('lhs', st.lhs, 'vd: sin(30)^2+cos(30)^2', ' data-wide="1"') + '</div>';
        h += '<div class="frow"><label>Vế phải =</label>' + inp('rhs', st.rhs, 'vd: 1', ' data-wide="1"') + '</div>';
        h += '<div class="btns"><button type="button" class="pbtn primary" data-act="chk">Kiểm tra [EXE]</button><button type="button" class="pbtn" data-act="clr">Xóa</button></div>';
        h += '<div class="pres" id="vres"></div></div>';
        el.innerHTML = h;
        bindSeg(el, 'op', function (v) { st.op = v; api.save(); render(); });
        el.querySelector('[data-act="chk"]').onclick = check;
        el.querySelector('[data-act="clr"]').onclick = function () { st.lhs = ''; st.rhs = ''; api.save(); render(); };
        api.focusFirst(el);
      }
      function check() {
        collect(el, st); api.save();
        var out = el.querySelector('#vres');
        try {
          var l = num(api, st.lhs), r = num(api, st.rhs);
          var tol = 1e-12 * Math.max(1, Math.abs(l), Math.abs(r)), eq = Math.abs(l - r) <= tol;
          var ok = st.op === 'eq' ? eq : st.op === 'ne' ? !eq : st.op === 'lt' ? (l < r && !eq) : st.op === 'gt' ? (l > r && !eq) : st.op === 'le' ? (l < r || eq) : (l > r || eq);
          out.innerHTML = '<div class="big" style="color:' + (ok ? '#15803d' : '#dc2626') + '">' + (ok ? '✔ ĐÚNG (TRUE)' : '✘ SAI (FALSE)') + '</div>' +
            '<div class="row"><span>Vế trái (VT) =</span><b>' + api.fmt(l) + '</b></div>' +
            '<div class="row"><span>Vế phải (VP) =</span><b>' + api.fmt(r) + '</b></div>' +
            '<div class="row sub"><span>Hiệu VT − VP =</span><b>' + api.fmtD(Core.r15(l - r)) + '</b></div>';
        } catch (e) { out.innerHTML = '<div class="perr">' + errMsg(e) + '</div>'; }
      }
      bindPersist(el, st, api);
      render();
    }
  };

  // ==================================================================
  // HÌNH HỌC & TỌA ĐỘ PLUS (fx-880BTG PLUS)
  // ==================================================================
  var Geom = {
    title: 'Hình học & Tọa độ PLUS',
    mount: function (el, api) {
      var st = api.store('geom', {
        tab: 'tri', triKind: 'SSS',
        v: {
          ta: '3', tb: '4', tc: '5', tA: '60', tB: '45', tC: '60',
          sr: '5', sang: '60',
          x1: '1', y1: '2', x2: '4', y2: '6', la: '3', lb: '-4', lc: '5',
          pa1: '1', pa2: '0', pa3: '0', pb1: '0', pb2: '2', pb3: '0', pc1: '0', pc2: '0', pc3: '3',
          pm1: '2', pm2: '2', pm3: '3'
        }
      });
      function render() {
        var h = seg('tab', [['tri', 'Tam giác/Heron'], ['sec', 'Hình quạt'], ['d2', 'Khoảng cách 2D'], ['p3', 'Mặt phẳng 3D']], st.tab);
        var v = st.v;
        h += '<div class="pform">';
        if (st.tab === 'tri') {
          h += seg('triKind', [['SSS', 'c-c-c'], ['SAS', 'c-g-c'], ['ASA', 'g-c-g'], ['SSA', 'c-c-g']], st.triKind);
          if (st.triKind === 'SSS') {
            h += '<table class="grid"><tr><th>Cạnh a</th><th>Cạnh b</th><th>Cạnh c</th></tr><tr><td>' + inp('ta', v.ta, '3') + '</td><td>' + inp('tb', v.tb, '4') + '</td><td>' + inp('tc', v.tc, '5') + '</td></tr></table>';
          } else if (st.triKind === 'SAS') {
            h += '<table class="grid"><tr><th>Cạnh a</th><th>Góc C</th><th>Cạnh b</th></tr><tr><td>' + inp('ta', v.ta, 'a') + '</td><td>' + inp('tC', v.tC, 'C') + '</td><td>' + inp('tb', v.tb, 'b') + '</td></tr></table>';
          } else if (st.triKind === 'ASA') {
            h += '<table class="grid"><tr><th>Góc A</th><th>Cạnh c</th><th>Góc B</th></tr><tr><td>' + inp('tA', v.tA, 'A') + '</td><td>' + inp('tc', v.tc, 'c') + '</td><td>' + inp('tB', v.tB, 'B') + '</td></tr></table>';
          } else {
            h += '<table class="grid"><tr><th>Cạnh a</th><th>Cạnh b</th><th>Góc A (đối a)</th></tr><tr><td>' + inp('ta', v.ta, 'a') + '</td><td>' + inp('tb', v.tb, 'b') + '</td><td>' + inp('tA', v.tA, 'A') + '</td></tr></table>';
          }
        } else if (st.tab === 'sec') {
          h += '<div class="hint">Hình quạt &amp; Hình viên phân bán kính R, góc α (' + { D: 'Độ', R: 'Rad', G: 'Grad' }[api.S.angle] + ')</div>';
          h += '<table class="grid"><tr><th>Bán kính R</th><th>Góc ở tâm α</th></tr><tr><td>' + inp('sr', v.sr, '5') + '</td><td>' + inp('sang', v.sang, '60') + '</td></tr></table>';
        } else if (st.tab === 'd2') {
          h += '<div class="hint">Điểm A, B &amp; Đường thẳng Δ: ax + by + c = 0 (Oxy)</div>';
          h += '<table class="grid"><tr><th>xA</th><th>yA</th><th>xB</th><th>yB</th></tr><tr><td>' + inp('x1', v.x1) + '</td><td>' + inp('y1', v.y1) + '</td><td>' + inp('x2', v.x2) + '</td><td>' + inp('y2', v.y2) + '</td></tr></table>';
          h += '<table class="grid"><tr><th>Δ: a</th><th>b</th><th>c (= 0)</th></tr><tr><td>' + inp('la', v.la) + '</td><td>' + inp('lb', v.lb) + '</td><td>' + inp('lc', v.lc) + '</td></tr></table>';
        } else {
          h += '<div class="hint">Mặt phẳng (P) qua A, B, C &amp; khoảng cách từ M(xₘ,yₘ,zₘ) (Oxyz)</div>';
          h += '<table class="grid"><tr><th>Điểm</th><th>x</th><th>y</th><th>z</th></tr>' +
            '<tr><td class="rn">A</td><td>' + inp('pa1', v.pa1) + '</td><td>' + inp('pa2', v.pa2) + '</td><td>' + inp('pa3', v.pa3) + '</td></tr>' +
            '<tr><td class="rn">B</td><td>' + inp('pb1', v.pb1) + '</td><td>' + inp('pb2', v.pb2) + '</td><td>' + inp('pb3', v.pb3) + '</td></tr>' +
            '<tr><td class="rn">C</td><td>' + inp('pc1', v.pc1) + '</td><td>' + inp('pc2', v.pc2) + '</td><td>' + inp('pc3', v.pc3) + '</td></tr>' +
            '<tr><td class="rn">M</td><td>' + inp('pm1', v.pm1) + '</td><td>' + inp('pm2', v.pm2) + '</td><td>' + inp('pm3', v.pm3) + '</td></tr></table>';
        }
        h += '<div class="btns"><button type="button" class="pbtn primary" data-act="go">Tính [EXE]</button></div><div class="pres" id="gres"></div></div>';
        el.innerHTML = h;
        bindSeg(el, 'tab', function (v2) { st.tab = v2; api.save(); render(); });
        bindSeg(el, 'triKind', function (v2) { st.triKind = v2; api.save(); render(); });
        el.querySelector('[data-act="go"]').onclick = go;
        api.focusFirst(el);
      }
      function row(lbl, val) { return '<div class="row"><span>' + lbl + '</span><b>' + val + '</b></div>'; }
      function go() {
        collect(el, st.v); api.save();
        var out = el.querySelector('#gres'), v = st.v;
        try {
          var h = '';
          if (st.tab === 'tri') {
            var k = st.triKind, vals = k === 'SSS' ? [num(api, v.ta), num(api, v.tb), num(api, v.tc)] :
              k === 'SAS' ? [num(api, v.ta), num(api, v.tC), num(api, v.tb)] :
              k === 'ASA' ? [num(api, v.tA), num(api, v.tc), num(api, v.tB)] : [num(api, v.ta), num(api, v.tb), num(api, v.tA)];
            var sols = Core.solveTriangle(k, vals, api.S.angle), u = { D: '°', R: 'ʳ', G: 'ᵍ' }[api.S.angle];
            sols.forEach(function (t, idx) {
              if (sols.length > 1) h += '<div class="sec">Trường hợp ' + (idx + 1) + '</div>';
              h += row('Cạnh (a, b, c)', api.fmt(Core.r15(t.a)) + '; ' + api.fmt(Core.r15(t.b)) + '; ' + api.fmt(Core.r15(t.c))) +
                row('Góc (A, B, C)', api.fmt(Core.r15(t.A)) + u + '; ' + api.fmt(Core.r15(t.B)) + u + '; ' + api.fmt(Core.r15(t.C)) + u) +
                row('Diện tích S (Heron)', api.fmt(Core.r15(t.area))) +
                row('Nửa chu vi p / Chu vi', api.fmt(Core.r15(t.p)) + ' / ' + api.fmt(Core.r15(t.perim))) +
                row('Bán kính R (ngoại) / r (nội)', api.fmt(Core.r15(t.R)) + ' / ' + api.fmt(Core.r15(t.r))) +
                row('Đường cao hₐ, h_b, h_c', api.fmt(Core.r15(t.ha)) + '; ' + api.fmt(Core.r15(t.hb)) + '; ' + api.fmt(Core.r15(t.hc)));
            });
          } else if (st.tab === 'sec') {
            var s = Core.sectorCalc(num(api, v.sr), num(api, v.sang), api.S.angle);
            h += row('Độ dài cung l = Rθ', api.fmt(Core.r15(s.arc))) +
              row('Diện tích hình quạt S', api.fmt(Core.r15(s.sectorArea))) +
              row('Độ dài dây cung', api.fmt(Core.r15(s.chord))) +
              row('Diện tích viên phân', api.fmt(Core.r15(s.segmentArea))) +
              row('Diện tích hình tròn πR²', api.fmt(Core.r15(s.circleArea)));
          } else if (st.tab === 'd2') {
            var g = Core.geom2D(num(api, v.x1), num(api, v.y1), num(api, v.x2), num(api, v.y2), num(api, v.la, 0), num(api, v.lb, 0), num(api, v.lc, 0));
            h += row('Khoảng cách AB', api.fmt(Core.r15(g.distAB))) +
              row('Trung điểm I', '(' + api.fmt(Core.r15(g.mid[0])) + '; ' + api.fmt(Core.r15(g.mid[1])) + ')') +
              row('Đường thẳng (AB)', api.fmt(Core.r15(g.lineEq[0])) + 'x + ' + api.fmt(Core.r15(g.lineEq[1])) + 'y + ' + api.fmt(Core.r15(g.lineEq[2])) + ' = 0');
            if (g.distA !== undefined) {
              h += row('d(A, Δ)', api.fmt(Core.r15(g.distA))) + row('d(B, Δ)', api.fmt(Core.r15(g.distB)));
            }
          } else {
            var p = Core.plane3D([num(api, v.pa1), num(api, v.pa2), num(api, v.pa3)], [num(api, v.pb1), num(api, v.pb2), num(api, v.pb3)],
              [num(api, v.pc1), num(api, v.pc2), num(api, v.pc3)], [num(api, v.pm1, 0), num(api, v.pm2, 0), num(api, v.pm3, 0)]);
            function fmtTerm(c, vname, first) {
              if (Math.abs(c) < 1e-12) return '';
              var sg = c < 0 ? (first ? '−' : ' − ') : (first ? '' : ' + ');
              var ac = Math.abs(c), numPart = (vname && Math.abs(ac - 1) < 1e-12) ? '' : api.fmt(Core.r15(ac));
              return sg + numPart + vname;
            }
            var eqStr = fmtTerm(p.A, 'x', true);
            eqStr += fmtTerm(p.B, 'y', !eqStr);
            eqStr += fmtTerm(p.C, 'z', !eqStr);
            eqStr += fmtTerm(p.D, '', !eqStr) + ' = 0';
            h += row('VTPT n⃗', '(' + api.fmt(Core.r15(p.A)) + '; ' + api.fmt(Core.r15(p.B)) + '; ' + api.fmt(Core.r15(p.C)) + ')') +
              row('Phương trình (ABC)', eqStr) +
              row('Diện tích ΔABC', api.fmt(Core.r15(p.areaABC))) +
              row('Khoảng cách d(M, (ABC))', api.fmt(Core.r15(p.distM)));
          }
          out.innerHTML = h;
        } catch (e) { out.innerHTML = '<div class="perr">' + errMsg(e) + '</div>'; }
      }
      bindPersist(el, st.v, api);
      render();
    }
  };

  // ==================================================================
  // HỘP TOÁN HỌC (MATH BOX: Xúc xắc, Đồng xu, Đường tròn ĐV, Trục số)
  // ==================================================================
  var DIE_GLYPHS = ['', '⚀', '⚁', '⚂', '⚃', '⚄', '⚅'];
  var MathBox = {
    title: 'Math Box',
    mount: function (el, api) {
      var st = api.store('mathbox', {
        kind: 'dice', diceCount: 2, coinCount: 2, attempts: 50, deg: 45,
        rolls: null, coins: null,
        iv: { a: '-2', b: '3', al: ']', c: '1', d: '6', cr: ')', op: 'cap' }
      });
      function runSim() {
        var n = Math.max(1, Math.min(250, +st.attempts || 1));
        if (st.kind === 'dice') {
          var k = +st.diceCount || 1, freq = {}, total = 0, last = [];
          for (var s = k; s <= k * 6; s++) freq[s] = 0;
          for (var i = 0; i < n; i++) {
            var sum = 0, cur = [];
            for (var d = 0; d < k; d++) { var face = 1 + Math.floor(Math.random() * 6); cur.push(face); sum += face; }
            freq[sum]++; total += sum; last = cur;
          }
          st.rolls = { n: n, k: k, freq: freq, mean: total / n, last: last };
        } else {
          var kc = +st.coinCount || 1, f2 = {}, hTotal = 0, lastC = [];
          for (var s2 = 0; s2 <= kc; s2++) f2[s2] = 0;
          for (var j = 0; j < n; j++) {
            var heads = 0, cur2 = [];
            for (var c = 0; c < kc; c++) { var up = Math.random() < 0.5 ? 1 : 0; cur2.push(up); heads += up; }
            f2[heads]++; hTotal += heads; lastC = cur2;
          }
          st.coins = { n: n, k: kc, freq: f2, mean: hTotal / n, last: lastC };
        }
        api.save(); render();
      }
      function unitCircleHtml() {
        var deg = +st.deg || 0, rad = deg * Math.PI / 180;
        var cx = Math.cos(rad), sy = Math.sin(rad), px = 65 + 48 * cx, py = 60 - 48 * sy;
        var svg = '<svg viewBox="0 0 130 120" style="width:118px;height:108px;flex-shrink:0">' +
          '<line x1="8" y1="60" x2="122" y2="60" stroke="#94a3b8" stroke-width="1"/><line x1="65" y1="8" x2="65" y2="112" stroke="#94a3b8" stroke-width="1"/>' +
          '<circle cx="65" cy="60" r="48" fill="none" stroke="#334155" stroke-width="1.3"/>' +
          '<line x1="65" y1="60" x2="' + px.toFixed(1) + '" y2="' + py.toFixed(1) + '" stroke="#2563eb" stroke-width="2"/>' +
          '<line x1="' + px.toFixed(1) + '" y1="' + py.toFixed(1) + '" x2="' + px.toFixed(1) + '" y2="60" stroke="#dc2626" stroke-dasharray="2.5 2"/>' +
          '<line x1="65" y1="60" x2="' + px.toFixed(1) + '" y2="60" stroke="#059669" stroke-width="2"/>' +
          '<circle cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) + '" r="3.5" fill="#2563eb"/>' +
          '<text x="115" y="56" font-size="8" fill="#64748b">x</text><text x="69" y="14" font-size="8" fill="#64748b">y</text></svg>';
        var sv = Math.abs(sy) < 1e-12 ? 0 : sy, cv = Math.abs(cx) < 1e-12 ? 0 : cx;
        var tv = Math.abs(cv) < 1e-12 ? 'Không XĐ' : api.fmt(Core.r15(sv / cv));
        var ct = Math.abs(sv) < 1e-12 ? 'Không XĐ' : api.fmt(Core.r15(cv / sv));
        return '<div class="uc-wrap">' + svg + '<div class="uc-vals">' +
          '<div class="row"><span>Góc θ</span><b>' + deg + '° (' + api.fmt(Core.r15(rad)) + ')</b></div>' +
          '<div class="row"><span>sin θ</span><b>' + api.fmt(Core.r15(sv)) + '</b></div>' +
          '<div class="row"><span>cos θ</span><b>' + api.fmt(Core.r15(cv)) + '</b></div>' +
          '<div class="row"><span>tan θ</span><b>' + tv + '</b></div>' +
          '<div class="row"><span>cot θ</span><b>' + ct + '</b></div></div></div>' +
          '<div class="frow"><input type="range" min="0" max="360" step="15" value="' + deg + '" data-ucrange="1" style="flex:1"></div>' +
          '<div class="seg">' + [0, 30, 45, 60, 90, 120, 135, 150, 180, 270, 360].map(function (g) {
            return '<button type="button" data-ucdeg="' + g + '" class="' + (g === deg ? 'on' : '') + '">' + g + '°</button>';
          }).join('') + '</div>';
      }
      function intervalHtml() {
        var iv = st.iv;
        var a = +iv.a, b = +iv.b, c = +iv.c, d = +iv.d;
        var outStr = '', segs = [];
        if (isFinite(a) && isFinite(b) && isFinite(c) && isFinite(d) && a <= b && c <= d) {
          var lo, hi;
          if (iv.op === 'cap') {
            lo = Math.max(a, c); hi = Math.min(b, d);
            if (lo <= hi) { segs.push([lo, hi]); outStr = (lo === hi ? '{' + lo + '}' : '[' + lo + ' ; ' + hi + ']'); }
            else outStr = '∅ (Rỗng)';
          } else {
            if (b < c || d < a) { segs.push([a, b], [c, d]); outStr = '[' + a + ';' + b + '] ∪ [' + c + ';' + d + ']'; }
            else { lo = Math.min(a, c); hi = Math.max(b, d); segs.push([lo, hi]); outStr = '[' + lo + ' ; ' + hi + ']'; }
          }
        }
        var mn = Math.min(a || 0, c || 0) - 2, mx = Math.max(b || 5, d || 5) + 2, span = Math.max(1, mx - mn);
        var mapX = function (v) { return 14 + ((v - mn) / span) * 232; };
        var bars = segs.map(function (s2) {
          var x1 = mapX(s2[0]), x2 = mapX(s2[1]);
          return '<line x1="' + x1.toFixed(1) + '" y1="22" x2="' + x2.toFixed(1) + '" y2="22" stroke="#2563eb" stroke-width="4.5" stroke-linecap="round"/>' +
            '<circle cx="' + x1.toFixed(1) + '" cy="22" r="3.2" fill="#2563eb"/><circle cx="' + x2.toFixed(1) + '" cy="22" r="3.2" fill="#2563eb"/>' +
            '<text x="' + x1.toFixed(1) + '" y="36" font-size="8" text-anchor="middle" fill="#0f172a">' + s2[0] + '</text>' +
            '<text x="' + x2.toFixed(1) + '" y="36" font-size="8" text-anchor="middle" fill="#0f172a">' + s2[1] + '</text>';
        }).join('');
        var svg = '<svg viewBox="0 0 260 44" style="width:100%;height:42px;background:#fff;border:1px solid #cbd5e1;border-radius:4px">' +
          '<line x1="8" y1="22" x2="252" y2="22" stroke="#94a3b8" stroke-width="1.2"/>' + bars + '</svg>';
        return '<div class="hint">Biểu diễn tập nghiệm [a;b] &amp; [c;d] trên trục số ℝ</div>' +
          seg('ivop', [['cap', 'Giao A ∩ B'], ['cup', 'Hợp A ∪ B']], iv.op) +
          '<table class="grid"><tr><th>a</th><th>b</th><th>c</th><th>d</th></tr><tr>' +
          '<td>' + inp('iva', iv.a) + '</td><td>' + inp('ivb', iv.b) + '</td><td>' + inp('ivc', iv.c) + '</td><td>' + inp('ivd', iv.d) + '</td></tr></table>' +
          svg + '<div class="row"><span>Kết quả:</span><b>' + outStr + '</b></div>';
      }
      function render() {
        var h = seg('kind', [['dice', '🎲 Xúc xắc'], ['coin', '🪙 Đồng xu'], ['unit', '⭕ Đ.Tròn ĐV'], ['line', '📏 Trục số']], st.kind);
        h += '<div class="pform">';
        if (st.kind === 'dice') {
          h += '<div class="frow"><label>Số xúc xắc</label>' + seg('cnt', [['1', '1 viên'], ['2', '2 viên'], ['3', '3 viên']], String(st.diceCount || 2)) + '</div>';
          h += '<div class="frow"><label>Số lần gieo</label>' + seg('att', [['1', '1'], ['10', '10'], ['50', '50'], ['100', '100'], ['250', '250']], String(st.attempts || 50)) + '</div>';
          h += '<div class="btns"><button type="button" class="pbtn primary" data-act="sim">Gieo ngay [EXE]</button><button type="button" class="pbtn" data-act="clr">Xóa</button></div>';
          if (st.rolls) {
            var r = st.rolls;
            h += '<div class="mb-last">Lần cuối: ' + r.last.map(function (f) { return '<span class="mb-die">' + DIE_GLYPHS[f] + '<b>' + f + '</b></span>'; }).join(' ') + '</div>';
            h += '<div class="pres"><div class="row"><span>Trung bình thực nghiệm</span><b>' + api.fmtD(Core.r15(r.mean)) + ' <small style="opacity:.6">(LT: ' + api.fmtD(r.k * 3.5) + ')</small></b></div>';
            h += '<table class="tbl"><tr><th>Tổng</th><th>Tần số</th><th>Tần suất</th></tr>';
            Object.keys(r.freq).forEach(function (k) {
              var cnt = r.freq[k];
              if (cnt > 0 || r.k === 1) h += '<tr><td>' + k + '</td><td>' + cnt + '</td><td>' + api.fmtD(Core.r15(cnt * 100 / r.n)) + '%</td></tr>';
            });
            h += '</table></div>';
          }
        } else if (st.kind === 'coin') {
          h += '<div class="frow"><label>Số đồng xu</label>' + seg('cnt', [['1', '1 đồng'], ['2', '2 đồng'], ['3', '3 đồng']], String(st.coinCount || 2)) + '</div>';
          h += '<div class="frow"><label>Số lần tung</label>' + seg('att', [['1', '1'], ['10', '10'], ['50', '50'], ['100', '100'], ['250', '250']], String(st.attempts || 50)) + '</div>';
          h += '<div class="btns"><button type="button" class="pbtn primary" data-act="sim">Tung ngay [EXE]</button><button type="button" class="pbtn" data-act="clr">Xóa</button></div>';
          if (st.coins) {
            var c = st.coins;
            h += '<div class="mb-last">Lần cuối: ' + c.last.map(function (u) { return '<span class="mb-coin ' + (u ? 'h' : 't') + '">' + (u ? 'N' : 'S') + '</span>'; }).join(' ') + '</div>';
            h += '<div class="pres"><div class="row"><span>TB số mặt Ngửa</span><b>' + api.fmtD(Core.r15(c.mean)) + ' <small style="opacity:.6">(LT: ' + api.fmtD(c.k * 0.5) + ')</small></b></div>';
            h += '<table class="tbl"><tr><th>Số mặt Ngửa</th><th>Tần số</th><th>Tần suất</th></tr>';
            Object.keys(c.freq).forEach(function (k) {
              var cnt = c.freq[k];
              h += '<tr><td>' + k + ' Ngửa</td><td>' + cnt + '</td><td>' + api.fmtD(Core.r15(cnt * 100 / c.n)) + '%</td></tr>';
            });
            h += '</table></div>';
          }
        } else if (st.kind === 'unit') {
          h += unitCircleHtml();
        } else {
          h += intervalHtml();
        }
        h += '</div>';
        el.innerHTML = h;
        bindSeg(el, 'kind', function (v) { st.kind = v; api.save(); render(); });
        bindSeg(el, 'cnt', function (v) { if (st.kind === 'dice') st.diceCount = +v; else st.coinCount = +v; api.save(); render(); });
        bindSeg(el, 'att', function (v) { st.attempts = +v; api.save(); render(); });
        bindSeg(el, 'ivop', function (v) { st.iv.op = v; api.save(); render(); });
        var sim = el.querySelector('[data-act="sim"]'), clr = el.querySelector('[data-act="clr"]');
        if (sim) sim.onclick = runSim;
        if (clr) clr.onclick = function () { if (st.kind === 'dice') st.rolls = null; else st.coins = null; api.save(); render(); };
        var ur = el.querySelector('[data-ucrange]');
        if (ur) ur.oninput = function () { st.deg = +ur.value; api.save(); render(); };
        el.querySelectorAll('[data-ucdeg]').forEach(function (b) {
          b.onclick = function () { st.deg = +b.getAttribute('data-ucdeg'); api.save(); render(); };
        });
        ['iva', 'ivb', 'ivc', 'ivd'].forEach(function (k) {
          var inpEl = el.querySelector('[data-k="' + k + '"]');
          if (inpEl) inpEl.onchange = function () { st.iv[k[2]] = inpEl.value; api.save(); render(); };
        });
      }
      render();
    }
  };

  root.CalcModes = {
    eqn: Eqn, ineq: Ineq, ratio: Ratio, table: Table, stat: Stat, dist: Dist,
    sheet: Sheet, verify: Verify, geom: Geom, mathbox: MathBox
  };
})(this);
