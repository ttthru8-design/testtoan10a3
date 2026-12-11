/* =====================================================================
 *  learn.js — Casio Learning Mode (TUỲ CHỌN, không ảnh hưởng phím '=')
 *  Dùng CHÍNH bộ phân tích (Core.parse) và lõi tính (Core.evaluate) của máy:
 *  mọi bước trung gian đều do lõi tính thật tính ra → không có lời giải đoán.
 *  - Các bước: duyệt cây biểu thức (AST) theo thứ tự lõi tính thực hiện.
 *  - Giải thích: thành phần, phép toán, quy tắc ưu tiên, cách kiểm tra.
 *  - Chính xác ↔ Thập phân: cùng một giá trị, 2 cách định dạng của máy.
 *  - Lỗi nhập: vị trí + lý do + hướng sửa (không tự sửa biểu thức).
 *  - Phép tính tương tự: thay số trong đúng cấu trúc, đáp án do lõi tính.
 *  - Lịch sử: gọi lại biểu thức, đánh dấu, ghi chú (lưu cục bộ).
 * ===================================================================== */
(function () {
  'use strict';
  var A = window.CalcApp;
  if (!A) return;
  var Core = A.Core, TOK = Core.TOK;
  var LS = 'mt580x_learn_v1';
  var store = (function () { try { return JSON.parse(localStorage.getItem(LS) || '{}'); } catch (e) { return {}; } })();
  store.marks = store.marks || {};
  function persist() { try { localStorage.setItem(LS, JSON.stringify(store)); } catch (e) { } }
  function esc(s) { return Core.esc(String(s)); }
  function key(toks) { return toks.join(' '); }

  // ---------------- AST → chữ (để mô tả bước) ----------------
  var OPS = { add: '+', sub: '−', mul: '×', div: '÷', imul: '·', pow: '^', root: '√', npr: 'P', ncr: 'C', dot: '•', angle: '∠' };
  var OPNAME = { add: 'Cộng', sub: 'Trừ', mul: 'Nhân', imul: 'Nhân (ngầm định)', div: 'Chia', pow: 'Luỹ thừa', root: 'Căn bậc', npr: 'Chỉnh hợp', ncr: 'Tổ hợp' };
  var POST = { sq: '²', cube: '³', inv: '⁻¹', fact: '!', pct: '%' };
  var POSTNAME = { sq: 'Bình phương', cube: 'Lập phương', inv: 'Nghịch đảo', fact: 'Giai thừa', pct: 'Phần trăm' };
  function fnName(f) { return TOK[f] ? TOK[f].t.replace(/\($/, '') : f; }
  function txt(n) {
    switch (n.k) {
      case 'num': return fmtNum(n.v);
      case 'grp': return '(' + txt(n.a) + ')';
      case 'val': return TOK[n.id] ? TOK[n.id].t : n.id;
      case 'neg': return '−' + txt(n.a);
      case 'bin':
        if (n.op === 'root') return txt(n.a) + '√(' + txt(n.b) + ')';
        if (n.op === 'pow') return wrap(n.a) + '^' + wrap(n.b);
        if (n.op === 'div' && n.frac) return txt(n.a) + '/' + txt(n.b);
        return txt(n.a) + ' ' + (OPS[n.op] || n.op) + ' ' + txt(n.b);
      case 'post': return wrap(n.a) + (POST[n.op] || (TOK[n.op] ? TOK[n.op].t : ''));
      case 'fn': return fnName(n.f) + '(' + n.args.map(txt).join('; ') + ')';
      case 'mixed': return txt(n.a) + '⌟' + txt(n.b) + '⌟' + txt(n.c);
      default: return '…';
    }
  }
  function wrap(n) { return (n.k === 'bin' || n.k === 'neg') ? '(' + txt(n) + ')' : txt(n); }
  function fmtNum(v) { return String(+v.toPrecision(12)).replace('.', ','); }

  // Giá trị → HTML theo định dạng máy (chính xác / thập phân)
  function show(v, dec) { try { return A.fmt(v, dec); } catch (e) { return '?'; } }
  function evalNode(n) { return Core.evaluate(n, A.ctx()); }

  // ---------------- Các bước (theo đúng thứ tự lõi tính) ----------------
  var SUPPORTED = { num: 1, grp: 1, val: 1, neg: 1, bin: 1, post: 1, fn: 1, mixed: 1 };
  function supported(n) {
    if (!n || !SUPPORTED[n.k]) return false;
    if (n.k === 'fn' && /^f_(integ|deriv|sum|prod|ranint|pol|rec)$/.test(n.f)) return false;
    if (n.k === 'val' && TOK[n.id] && (TOK[n.id].mat || TOK[n.id].vct)) return false;
    var kids = children(n);
    for (var i = 0; i < kids.length; i++) if (!supported(kids[i])) return false;
    return true;
  }
  function children(n) {
    if (n.k === 'bin') return [n.a, n.b];
    if (n.k === 'grp' || n.k === 'neg' || n.k === 'post') return [n.a];
    if (n.k === 'fn') return n.args;
    if (n.k === 'mixed') return [n.a, n.b, n.c];
    return [];
  }
  function isLeaf(n) { return n.k === 'num' || n.k === 'val' || (n.k === 'neg' && n.a.k === 'num'); }

  function rule(n, parent) {
    if (n.k === 'grp') return 'Biểu thức trong ngoặc được tính trước.';
    if (n.k === 'fn') return 'Hàm số được tính trên đối số của nó: ' + fnName(n.f) + '(…).';
    if (n.k === 'post') return POSTNAME[n.op] ? POSTNAME[n.op] + ' gắn với số đứng ngay trước nên được tính trước các phép nhân, chia, cộng, trừ.' : 'Phép toán hậu tố được tính ngay với số đứng trước.';
    if (n.k === 'neg') return 'Lấy số đối.';
    if (n.k === 'bin') {
      if (n.op === 'pow' || n.op === 'root') return 'Luỹ thừa / căn được tính trước nhân, chia, cộng, trừ.';
      if ((n.op === 'mul' || n.op === 'div' || n.op === 'imul') && parent && parent.k === 'bin' && (parent.op === 'add' || parent.op === 'sub')) return 'Nhân, chia được thực hiện trước cộng, trừ.';
      if (n.op === 'mul' || n.op === 'div' || n.op === 'imul') return 'Nhân, chia cùng cấp: thực hiện từ trái sang phải.';
      if (n.op === 'add' || n.op === 'sub') return 'Cộng, trừ cùng cấp: thực hiện từ trái sang phải.';
    }
    return '';
  }
  function steps(ast) {
    var out = [];
    (function walk(n, parent) {
      children(n).forEach(function (c) { walk(c, n); });
      if (isLeaf(n) || n.k === 'grp' && isLeaf(n.a)) return;
      if (n.k === 'grp') return; // giá trị trong ngoặc đã là kết quả của bước con
      var v = evalNode(n);
      var desc = n.k === 'bin' ? (OPNAME[n.op] || 'Phép toán') : n.k === 'fn' ? 'Hàm ' + fnName(n.f) : n.k === 'post' ? (POSTNAME[n.op] || 'Phép hậu tố') : n.k === 'neg' ? 'Số đối' : 'Phân số hỗn số';
      var kids = children(n).map(function (c) { return isLeaf(c) ? esc(txt(c)) : '<span class="lm-v">' + show(evalNode(c), false) + '</span>'; });
      out.push({ desc: desc, expr: txt(n), withVals: compose(n, kids), rule: rule(n, parent), value: v });
    })(ast, null);
    return out;
  }
  function compose(n, kids) {
    if (n.k === 'bin') return n.op === 'pow' ? kids[0] + '^' + kids[1] : n.op === 'root' ? kids[0] + '√(' + kids[1] + ')' : kids[0] + ' ' + (OPS[n.op] || n.op) + ' ' + kids[1];
    if (n.k === 'fn') return fnName(n.f) + '(' + kids.join('; ') + ')';
    if (n.k === 'post') return kids[0] + (POST[n.op] || '');
    if (n.k === 'neg') return '−(' + kids[0] + ')';
    return kids.join(' ');
  }
  function stripHtml(h) { var d = document.createElement('div'); d.innerHTML = h; return d.textContent.trim(); }

  // ---------------- Giải thích biểu thức ----------------
  function explain(ast) {
    var nums = 0, ops = {}, fns = {}, paren = 0, consts = {};
    (function walk(n) {
      if (n.k === 'num') nums++;
      if (n.k === 'grp') paren++;
      if (n.k === 'bin') ops[OPNAME[n.op] || n.op] = 1;
      if (n.k === 'post') ops[POSTNAME[n.op] || 'Hậu tố'] = 1;
      if (n.k === 'neg') ops['Số đối'] = 1;
      if (n.k === 'fn') fns[fnName(n.f)] = 1;
      if (n.k === 'val' && TOK[n.id]) consts[TOK[n.id].t] = 1;
      children(n).forEach(walk);
    })(ast);
    var trig = Object.keys(fns).some(function (f) { return /^(sin|cos|tan)/.test(f); });
    var li = [];
    li.push('<b>Thành phần:</b> ' + nums + ' số' + (Object.keys(consts).length ? ', hằng/biến: ' + Object.keys(consts).map(esc).join(', ') : '') + (paren ? ', ' + paren + ' cặp ngoặc' : '') + '.');
    if (Object.keys(ops).length) li.push('<b>Phép toán:</b> ' + Object.keys(ops).join(', ') + '.');
    if (Object.keys(fns).length) li.push('<b>Hàm:</b> ' + Object.keys(fns).map(esc).join(', ') + '.');
    li.push('<b>Thứ tự ưu tiên máy dùng:</b> ngoặc → hàm, luỹ thừa, căn, hậu tố (², !, …) → nhân/chia → cộng/trừ; cùng cấp thì từ trái sang phải.');
    if (trig) li.push('<b>Đơn vị góc:</b> máy đang ở chế độ <b>' + ({ D: 'Độ (D)', R: 'Radian (R)', G: 'Grad (G)' }[A.angle] || A.angle) + '</b>. Cùng một biểu thức lượng giác cho kết quả khác nhau ở D và R.');
    li.push('<b>Cách kiểm tra:</b> ước lượng nhanh độ lớn kết quả; với phép chia, thử nhân ngược; với căn, thử bình phương lại kết quả.');
    return '<ul class="lm-ul">' + li.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>';
  }

  // ---------------- Lỗi nhập ----------------
  var ERRHELP = {
    'Syntax ERROR': ['Biểu thức sai cú pháp.', 'Kiểm tra: thiếu số sau dấu phép toán, hai dấu phép toán liền nhau, hoặc ô trống trong phân số/căn.'],
    'Math ERROR': ['Phép toán không xác định với số thực.', 'Kiểm tra: chia cho 0, căn bậc chẵn của số âm, log/ln của số ≤ 0, hoặc kết quả vượt giới hạn của máy.'],
    'Argument ERROR': ['Đối số của hàm không hợp lệ.', 'Kiểm tra số lượng và miền giá trị đối số của hàm (ví dụ nCr cần số nguyên không âm).'],
    'Dimension ERROR': ['Kích thước ma trận/vectơ không khớp.', 'Kiểm tra số hàng, số cột trước khi cộng/nhân.'],
    'Time Out': ['Tính quá lâu.', 'Giảm số bước lặp hoặc thu hẹp khoảng tính.']
  };
  function errorHtml(e, toks) {
    var h = ERRHELP[e.type] || ['Lỗi: ' + e.type, ''];
    var pos = e.pos != null ? Math.max(0, Math.min(toks.length, e.pos)) : null;
    var mark = '';
    if (pos != null) {
      mark = '<div class="lm-errpos">' + toks.map(function (t, i) { var s = TOK[t] ? TOK[t].t : t; return '<span' + (i === pos ? ' class="bad"' : '') + '>' + esc(s) + '</span>'; }).join('') + (pos >= toks.length ? '<span class="bad">▯</span>' : '') + '</div><div class="lm-sm">Vị trí nghi lỗi: ký hiệu thứ ' + (pos + 1) + ' (tô đỏ).</div>';
    }
    return '<div class="lm-err"><b>' + esc(e.type) + '</b> — ' + h[0] + '</div>' + mark + '<div class="lm-sm"><b>Hướng sửa:</b> ' + h[1] + '</div><div class="lm-sm">Máy không tự sửa biểu thức của bạn.</div>';
  }

  // ---------------- Phép tính tương tự ----------------
  function digitsOf(n) { return String(n).split('').map(function (c) { return c === '-' ? 'sub' : c; }); }
  function similar(toks, level) {
    // giữ nguyên cấu trúc, thay mỗi số nguyên bằng số mới cùng độ lớn (độ khó tăng → số lớn hơn)
    for (var tries = 0; tries < 30; tries++) {
      var out = [], i = 0;
      while (i < toks.length) {
        if (/^[0-9]$/.test(toks[i])) {
          var j = i; while (j < toks.length && /^[0-9.]$/.test(toks[j])) j++;
          var orig = toks.slice(i, j).join('');
          if (orig.indexOf('.') >= 0) { out = out.concat(toks.slice(i, j)); i = j; continue; }
          var len = Math.min(4, orig.length + (level > 1 ? 1 : 0));
          var lo = Math.pow(10, len - 1), hi = Math.pow(10, len) - 1;
          var nv = lo + Math.floor(Math.random() * (hi - lo + 1));
          if (nv === 0) nv = 2;
          out = out.concat(digitsOf(nv)); i = j; continue;
        }
        out.push(toks[i]); i++;
      }
      try { var v = Core.evaluate(A.parse(out), A.ctx()); if (v && !(v.re !== undefined && !isFinite(v.re))) return { toks: out, value: v }; } catch (e) { }
    }
    return null;
  }

  // ---------------- UI ----------------
  var root, body, tab = 'steps', level = 1, sim = null, simShown = false;
  function build() {
    root = document.createElement('div');
    root.className = 'lm';
    root.hidden = true;
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-label', 'Chế độ học: giải thích phép tính');
    root.innerHTML =
      '<div class="lm-head"><b>📘 Chế độ học</b><span class="lm-sub">Giải thích dựa trên lõi tính của máy</span><button type="button" class="lm-x" aria-label="Đóng">✕</button></div>' +
      '<div class="lm-expr" aria-live="polite"></div>' +
      '<div class="lm-tabs" role="tablist">' +
      [['steps', 'Từng bước'], ['explain', 'Giải thích'], ['exact', 'Chính xác ↔ TP'], ['similar', 'Bài tương tự'], ['hist', 'Lịch sử'], ['guide', 'Chế độ máy']].map(function (t) {
        return '<button type="button" role="tab" data-t="' + t[0] + '">' + t[1] + '</button>';
      }).join('') + '</div><div class="lm-body"></div>';
    document.body.appendChild(root);
    body = root.querySelector('.lm-body');
    root.querySelector('.lm-x').addEventListener('click', close);
    root.querySelector('.lm-tabs').addEventListener('click', function (e) { var b = e.target.closest('[data-t]'); if (b) { tab = b.getAttribute('data-t'); paint(); } });
    body.addEventListener('click', onBodyClick);
    body.addEventListener('change', onBodyChange);
  }
  function open() { if (!root) build(); root.hidden = false; sim = null; simShown = false; paint(); root.querySelector('.lm-x').focus(); }
  function close() { if (root) root.hidden = true; var b = document.getElementById('lmOpenBtn'); if (b) b.focus(); }

  function paint() {
    root.querySelectorAll('.lm-tabs [data-t]').forEach(function (b) { b.setAttribute('aria-selected', b.getAttribute('data-t') === tab ? 'true' : 'false'); });
    var toks = A.currentTokens();
    root.querySelector('.lm-expr').innerHTML = toks.length ? A.exprHtml(toks) : '<span class="lm-sm">Nhập một biểu thức trên máy rồi mở lại (ví dụ 2 + 3 × 4).</span>';
    if (tab === 'hist') return paintHist();
    if (tab === 'guide') return paintGuide();
    if (A.mode !== 'calc' && A.mode !== 'cplx') { body.innerHTML = '<p class="lm-sm">Chế độ học hiện hỗ trợ màn hình tính thường (CALC). Chế độ đang mở: <b>' + esc(A.mode) + '</b>.</p>'; return; }
    if (!toks.length) { body.innerHTML = ''; return; }
    var ast;
    try { ast = A.parse(toks); } catch (e) { body.innerHTML = errorHtml(e, toks); return; }
    var finalV;
    try { finalV = Core.evaluate(ast, A.ctx()); } catch (e) { body.innerHTML = errorHtml(e, toks); return; }
    if (tab === 'explain') { body.innerHTML = explain(ast); return; }
    if (tab === 'exact') {
      body.innerHTML = '<div class="lm-two"><div><div class="lm-cap">Chính xác (Math)</div><div class="lm-val">' + show(finalV, false) + '</div></div><div><div class="lm-cap">Thập phân</div><div class="lm-val">' + show(finalV, true) + '</div></div></div>' +
        '<p class="lm-sm">Hai dòng là <b>cùng một giá trị</b> do lõi tính trả về, chỉ khác cách hiển thị (giống phím S⇔D). Dạng thập phân có thể đã được làm tròn.</p>';
      return;
    }
    if (tab === 'similar') return paintSimilar(toks);
    // steps
    if (!supported(ast)) { body.innerHTML = '<p class="lm-sm">Biểu thức có thành phần (tích phân, tổng Σ, ma trận, số ngẫu nhiên…) mà chế độ từng bước chưa phân tích được một cách kiểm chứng. Kết quả cuối vẫn do máy tính đúng: <b>' + show(finalV, false) + '</b>.</p>'; return; }
    var st = steps(ast);
    if (!st.length) { body.innerHTML = '<p class="lm-sm">Biểu thức chỉ là một số — không có bước tính.</p><div class="lm-final">= ' + show(finalV, false) + '</div>'; return; }
    body.innerHTML = '<ol class="lm-steps">' + st.map(function (s, i) {
      return '<li><div class="lm-step-h"><span class="lm-n">' + (i + 1) + '</span>' + esc(s.desc) + '</div>' +
        (s.rule ? '<div class="lm-rule">' + esc(s.rule) + '</div>' : '') +
        '<div class="lm-calc"><span class="lm-code">' + s.withVals + '</span> = <b>' + show(s.value, false) + '</b></div></li>';
    }).join('') + '</ol><div class="lm-final">Kết quả cuối: ' + show(finalV, false) + '</div>';
  }

  function paintSimilar(toks) {
    if (!/[0-9]/.test(toks.join(''))) { body.innerHTML = '<p class="lm-sm">Biểu thức không có số để tạo bài tương tự.</p>'; return; }
    if (!sim) sim = similar(toks, level);
    if (!sim) { body.innerHTML = '<p class="lm-sm">Không tạo được biểu thức tương tự hợp lệ.</p>'; return; }
    body.innerHTML = '<div class="lm-cap">Cùng cấu trúc, số mới (mức ' + level + ')</div><div class="lm-expr lm-sim">' + A.exprHtml(sim.toks) + '</div>' +
      '<div class="lm-row"><button type="button" data-a="reveal">' + (simShown ? 'Ẩn đáp án' : 'Xem đáp án') + '</button><button type="button" data-a="newsim">Bài khác</button><button type="button" data-a="harder">Khó hơn</button><button type="button" data-a="load">Đưa lên máy để tự bấm</button></div>' +
      (simShown ? '<div class="lm-final">= ' + show(sim.value, false) + ' <span class="lm-sm">(do lõi tính của máy tính ra)</span></div>' : '<p class="lm-sm">Hãy tự tính rồi bấm "Xem đáp án" để đối chiếu.</p>');
  }
  function paintHist() {
    var h = A.history().slice().reverse();
    if (!h.length) { body.innerHTML = '<p class="lm-sm">Chưa có phép tính nào trong chế độ này.</p>'; return; }
    body.innerHTML = '<ul class="lm-hist">' + h.slice(0, 30).map(function (it, i) {
      var k = key(it.tokens), m = store.marks[k] || {};
      return '<li data-i="' + i + '"><div class="lm-hrow"><span class="lm-hexpr">' + A.exprHtml(it.tokens) + '</span><span class="lm-hval">= ' + show(it.value, false) + '</span></div>' +
        '<div class="lm-row"><button type="button" data-a="recall" data-i="' + i + '">Gọi lại</button><button type="button" data-a="mark" data-i="' + i + '" aria-pressed="' + (m.star ? 'true' : 'false') + '">' + (m.star ? '★ Đã đánh dấu' : '☆ Đánh dấu') + '</button></div>' +
        '<input class="lm-note" data-i="' + i + '" type="text" maxlength="140" placeholder="Ghi chú…" value="' + esc(m.note || '') + '"></li>';
    }).join('') + '</ul>';
    body._hist = h;
  }
  function paintGuide() {
    // Chỉ liệt kê đúng các chế độ mà BẢN MÔ PHỎNG NÀY có (đọc từ trạng thái máy) — không mô tả tính năng máy thật nằm ngoài bản này.
    body.innerHTML = '<p class="lm-sm">Bấm <b>MENU</b> trên máy để chọn chế độ. Bản web này có các chế độ:</p><ul class="lm-ul">' +
      [['P.tính thường', 'Tính biểu thức; S⇔D đổi chính xác ↔ thập phân; SHIFT + SETUP đổi đơn vị góc D/R/G.'],
       ['Thống kê', 'Nhập bảng dữ liệu, xem các đại lượng thống kê.'],
       ['Bảng giá trị', 'Lập bảng giá trị f(x), g(x) theo đầu, cuối, bước.'],
       ['Phương trình / Hệ PT', 'Giải phương trình đa thức và hệ phương trình bậc nhất.'],
       ['Bất phương trình', 'Giải bất phương trình đa thức.'],
       ['Số phức', 'Tính với số phức dạng a+bi hoặc r∠θ.'],
       ['Cơ số N', 'Đổi và tính trong hệ DEC/HEX/BIN/OCT.'],
       ['Ma trận / Vectơ', 'Nhập ma trận, vectơ và tính toán trên chúng.'],
       ['Tỉ lệ', 'Giải tỉ lệ thức a:b = c:d.']].map(function (r) { return '<li><b>' + r[0] + ':</b> ' + r[1] + '</li>'; }).join('') +
      '</ul><p class="lm-sm">Chế độ đang mở: <b>' + esc(A.mode) + '</b> · đơn vị góc: <b>' + esc(A.angle) + '</b>.</p>';
  }
  function onBodyClick(e) {
    var b = e.target.closest('button[data-a]'); if (!b) return;
    var a = b.getAttribute('data-a'), toks = A.currentTokens();
    if (a === 'reveal') { simShown = !simShown; paint(); }
    if (a === 'newsim') { sim = similar(toks, level); simShown = false; paint(); }
    if (a === 'harder') { level = Math.min(3, level + 1); sim = similar(toks, level); simShown = false; paint(); }
    if (a === 'load' && sim) { if (A.recall(sim.toks)) close(); }
    var h = body._hist, i = +b.getAttribute('data-i');
    if (a === 'recall' && h && h[i]) { if (A.recall(h[i].tokens)) close(); }
    if (a === 'mark' && h && h[i]) { var k = key(h[i].tokens), m = store.marks[k] || {}; m.star = !m.star; store.marks[k] = m; persist(); paint(); }
  }
  function onBodyChange(e) {
    var inp = e.target.closest('.lm-note'); if (!inp || !body._hist) return;
    var it = body._hist[+inp.getAttribute('data-i')]; if (!it) return;
    var k = key(it.tokens), m = store.marks[k] || {}; m.note = inp.value.slice(0, 140); store.marks[k] = m; persist();
  }

  function addButton() {
    var bar = document.querySelector('.brand-geo') && document.querySelector('.brand-geo').parentNode;
    var btn = document.createElement('button');
    btn.type = 'button'; btn.id = 'lmOpenBtn'; btn.className = 'brand-geo brand-learn'; btn.textContent = '📘 Giải thích';
    btn.title = 'Chế độ học: từng bước, giải thích, chính xác ↔ thập phân';
    btn.addEventListener('click', function () { if (root && !root.hidden) close(); else open(); });
    if (bar) bar.appendChild(btn); else document.body.appendChild(btn);
  }
  addButton();
  window.CalcLearn = { open: open, close: close, _steps: function (toks) { return steps(A.parse(toks)).map(function (s) { return { desc: s.desc, calc: stripHtml(s.withVals), value: stripHtml(show(s.value, true)) }; }); } };
})();
