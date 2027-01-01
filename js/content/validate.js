/* Heliora — máy kiểm nội dung. Dùng CHUNG cho dòng lệnh (tools/content) và trang quản trị.
   Máy chỉ kiểm được hình thức và phép tính khai trong `check`; kiến thức vẫn phải do người duyệt.
   Kết quả: { ok, errors:[{id,code,msg}], warnings:[...], items } — errors là mức chặn. */
(function (root, make) {
  if (typeof module === 'object' && module.exports) module.exports = make(require('./curriculum.js'), require('./figure.js')); else root.HelioraContentCheck = make(root.HelioraCurriculum, root.HelioraFigure);
})(typeof self !== 'undefined' ? self : this, function (Cur, Fig) {
  'use strict';
  var SCHEMA = 1, MAX_ITEMS = 200;
  var TYPES = ['lesson', 'concept', 'formula', 'worked_example', 'mcq', 'true_false', 'short_answer', 'essay', 'rubric', 'reading', 'listening', 'speaking', 'vocabulary', 'timeline', 'map', 'simulation_config', 'flashcard_set', 'exam'];
  var QUESTION = { mcq: 1, true_false: 1, short_answer: 1, essay: 1 };
  var LEVELS = ['nhan-biet', 'thong-hieu', 'van-dung', 'van-dung-cao'], TRACKS = ['core', 'advanced'], SCOPES = ['verified', 'inferred', 'enrichment', 'needs_confirmation'];
  var ID = /^h10\.([a-z]+\.[cubt]\d{1,2})\.[a-z]{1,3}\d{4}$/, PACK = /^[a-z0-9][a-z0-9-]{4,60}$/;
  var NUMERIC = { math: 1, physics: 1, chemistry: 1 };
  var MEDIA = { 'image/png': [0x89, 0x50, 0x4e, 0x47], 'image/jpeg': [0xff, 0xd8, 0xff], 'image/webp': [0x52, 0x49, 0x46, 0x46], 'audio/mpeg': null, 'audio/ogg': [0x4f, 0x67, 0x67, 0x53] };
  // UTF-8 bị đọc nhầm thành Latin-1. "Ã" đứng một mình là chữ Việt hợp lệ nên chỉ bắt khi có byte đuôi theo sau.
  var BROKEN = /\uFFFD|Ã[\u0080-\u00BF]|á[»º]|Ä[\u0080-\u00BF\u2018\u2019]|Æ[°¡]|â€/;
  var UNSAFE = /<\/?[a-z!]|javascript:|data:text/i;

  // ---------- Máy tính an toàn: chỉ số, biến, phép tính, vài hàm; không dùng eval ----------
  var FN = { sqrt: Math.sqrt, abs: Math.abs, sin: Math.sin, cos: Math.cos, tan: Math.tan, ln: Math.log, log: Math.log10, exp: Math.exp, min: Math.min, max: Math.max, round: Math.round, fact: fact, A: function (n, k) { return fact(n) / fact(n - k); }, C: function (n, k) { return fact(n) / fact(k) / fact(n - k); } };
  function fact(n) { if (!(n >= 0 && n <= 60 && Math.floor(n) === n)) throw new Error('giai thừa cần số tự nhiên'); return n < 2 ? 1 : n * fact(n - 1); }
  function calc(src, vars) {
    var toks = String(src).match(/\d+(?:\.\d+)?(?:e-?\d+)?|[a-zA-Z_]\w*|<=|>=|==|!=|&&|\|\||[-+*/^(),<>!]|\S/g) || [], i = 0;
    var eq = function (a, b) { return Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(a), Math.abs(b)); };
    function need(t) { if (toks[i++] !== t) throw new Error('thiếu "' + t + '"'); }
    function atom() {
      var t = toks[i++];
      if (t === undefined) throw new Error('biểu thức bị cụt');
      if (/^\d/.test(t)) return +t;
      if (t === '(') { var v = or(); need(')'); return v; }
      if (/^[a-zA-Z_]/.test(t)) {
        if (toks[i] === '(') {
          if (!Object.prototype.hasOwnProperty.call(FN, t)) throw new Error('hàm lạ ' + t);
          i++; var a = [or()]; while (toks[i] === ',') { i++; a.push(or()); } need(')'); return FN[t].apply(null, a);
        }
        if (t === 'pi') return Math.PI;
        if (vars && Object.prototype.hasOwnProperty.call(vars, t) && isFinite(vars[t])) return +vars[t];
        throw new Error('biến lạ ' + t);
      }
      throw new Error('kí tự lạ ' + t);
    }
    function pow() { var a = atom(); if (toks[i] === '^') { i++; return Math.pow(a, un()); } return a; }
    function un() { if (toks[i] === '-') { i++; return -un(); } if (toks[i] === '+') { i++; return un(); } if (toks[i] === '!') { i++; return !un(); } return pow(); }
    function mul() { var a = un(), o; while ((o = toks[i]) === '*' || o === '/') { i++; var b = un(); a = o === '*' ? a * b : a / b; } return a; }
    function add() { var a = mul(), o; while ((o = toks[i]) === '+' || o === '-') { i++; var b = mul(); a = o === '+' ? a + b : a - b; } return a; }
    function cmp() {
      var a = add(), o = toks[i]; if (!/^(<=|>=|==|!=|<|>)$/.test(o || '')) return a; i++; var b = add();
      return o === '==' ? eq(a, b) : o === '!=' ? !eq(a, b) : o === '<' ? a < b && !eq(a, b) : o === '>' ? a > b && !eq(a, b) : o === '<=' ? a < b || eq(a, b) : a > b || eq(a, b);
    }
    function and() { var a = cmp(); while (toks[i] === '&&') { i++; var b = cmp(); a = a && b; } return a; }
    function or() { var a = and(); while (toks[i] === '||') { i++; var b = and(); a = a || b; } return a; }
    var r = or(); if (i < toks.length) throw new Error('thừa "' + toks[i] + '"');
    if (typeof r === 'number' && !isFinite(r)) throw new Error('kết quả không phải số hữu hạn');
    return r;
  }

  var str = function (v) { return typeof v === 'string' && v.trim() !== ''; };
  function strings(v, out) { if (typeof v === 'string') out.push(v); else if (Array.isArray(v)) v.forEach(function (x) { strings(x, out); }); else if (v && typeof v === 'object') Object.keys(v).forEach(function (k) { strings(v[k], out); }); return out; }
  function mathParts(s) { var o = [], re = /\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g, m; while ((m = re.exec(s))) o.push(m[1] || m[2]); return o; }
  function norm(s) { return String(s || '').normalize('NFC').toLowerCase().replace(/\\(?:dfrac|tfrac)/g, '\\frac').replace(/[\s.,;:!?$~{}]+/g, ''); }
  function grams(s) { var o = new Set(), t = norm(s); for (var i = 0; i + 3 <= t.length; i++) o.add(t.slice(i, i + 3)); return o; }
  function similar(a, b) { var n = 0; if (!a.size || !b.size) return 0; a.forEach(function (x) { if (b.has(x)) n++; }); return 2 * n / (a.size + b.size); }
  // Số viết kiểu Việt trong $...$: "$-4$", "0,5", "$\frac{3}{2}$"
  function number(s) {
    var t = String(s == null ? '' : s).replace(/[$\s]/g, '').replace('−', '-').replace(',', '.'), f = /^(-?)\\[dt]?frac\{(-?\d+)\}\{(\d+)\}$/.exec(t);
    if (f) return (f[1] ? -1 : 1) * f[2] / f[3]; return /^-?\d+(\.\d+)?$/.test(t) ? +t : null;
  }

  function checkBody(it, E, W) {
    var b = it.body || {}, t = it.type, c = it.check, hasCheck = false;
    if (QUESTION[t] && !str(b.question)) E('thieu-de', 'Chưa có đề bài.');
    if (QUESTION[t] && !str(b.solution)) E('thieu-loi-giai', 'Chưa có lời giải.');
    if (!QUESTION[t] && t !== 'exam' && !str(b.title)) E('thieu-ten', 'Chưa có tên mục.');
    if ((t === 'lesson' || t === 'concept' || t === 'formula') && !str(b.content)) E('thieu-noi-dung', 'Chưa có nội dung.');
    if (t === 'worked_example' && (!str(b.question) || !Array.isArray(b.steps) || b.steps.length < 2 || !b.steps.every(str))) E('thieu-buoc', 'Ví dụ cần đề bài và ít nhất 2 bước giải.');
    if (t === 'listening' && !str(b.transcript)) E('thieu-loi-thoai', 'Bài nghe cần lời thoại.');
    if (b.figure) { var fp = Fig ? Fig.problem(b.figure) : ''; if (fp) E('hinh', fp); }
    if (b.exam && typeof b.exam === 'object' && (!Array.isArray(b.exam.parts) || b.exam.parts.length !== 4 || !b.exam.parts.every(Array.isArray) || !(b.exam.minutes > 0))) E('de-thi-thu', 'Đề thi thử cần 4 phần và số phút.');
    if (t === 'exam') {
      if (!Array.isArray(b.items) || !b.items.length || !b.items.every(function (x) { return ID.test(x); })) E('de-trong', 'Đề phải liệt kê mã câu.');
      if (it.usage !== 'assessment') E('de-lo', 'Đề thi phải đặt usage = "assessment" để không hiện công khai.');
    }
    try {
      if (t === 'mcq') {
        var o = b.options || {}, ks = ['A', 'B', 'C', 'D'];
        if (!ks.every(function (k) { return str(o[k]); }) || Object.keys(o).length !== 4) return E('phuong-an', 'Cần đủ 4 phương án A, B, C, D.');
        if (new Set(ks.map(function (k) { return norm(o[k]); })).size < 4) E('trung-phuong-an', 'Có hai phương án giống nhau.');
        if (ks.indexOf(b.answer) < 0) return E('dap-an', 'Đáp án phải là A, B, C hoặc D.');
        var said = /(?:chọn|đáp án)\s*:?\s*([A-D])\b/i.exec(b.solution || ''); if (said && said[1].toUpperCase() !== b.answer) E('loi-giai-lech', 'Lời giải kết luận ' + said[1].toUpperCase() + ' nhưng đáp án là ' + b.answer + '.');
        if (c) {
          hasCheck = true; var v = calc(c.expr, c.vars), hit = ks.filter(function (k) { return calc('a==b', { a: v, b: (c.options || {})[k] }); });
          ks.forEach(function (k) { var n = number(o[k]); if (n !== null && Math.abs(n - c.options[k]) > 1e-9) E('check-lech', 'Phương án ' + k + ' ghi ' + o[k] + ' nhưng check khai ' + c.options[k] + '.'); });
          if (hit.length !== 1 || hit[0] !== b.answer) E('tinh-lai', 'Máy tính ra ' + v + ', khớp phương án ' + (hit.join(', ') || 'nào cũng không') + ', không khớp đáp án ' + b.answer + '.');
        }
      } else if (t === 'true_false') {
        var s = b.statements; if (!Array.isArray(s) || s.length !== 4 || !s.every(function (x) { return x && str(x.text) && typeof x.answer === 'boolean'; })) return E('dung-sai', 'Cần đúng 4 ý, mỗi ý có answer là true hoặc false.');
        if (c) { if (!Array.isArray(c) || c.length !== 4) return E('check-lech', 'check của câu đúng/sai cần 4 biểu thức.'); hasCheck = true; c.forEach(function (x, i) { var r = calc(x.expr, x.vars); if (typeof r !== 'boolean') E('tinh-lai', 'Ý ' + (i + 1) + ': check phải là phép so sánh.'); else if (r !== s[i].answer) E('tinh-lai', 'Ý ' + (i + 1) + ': máy tính ra ' + (r ? 'Đúng' : 'Sai') + ', đáp án ghi ngược lại.'); }); }
      } else if (t === 'short_answer') {
        if (!str(b.answer)) return E('dap-an', 'Chưa có đáp án.');
        if (c) { hasCheck = true; var x = calc(c.expr, c.vars), a = number(b.answer); if (a === null) E('dap-an', 'Đáp án có check phải là một số.'); else if (Math.abs(x - a) > (c.tolerance || 1e-9) * (1 + 1e-9)) E('tinh-lai', 'Máy tính ra ' + x + ', đáp án ghi ' + b.answer + '.'); }
      }
    } catch (e) { E('check-hong', 'Không tính được check: ' + e.message); }
    if (QUESTION[t] && !hasCheck) (W)('chua-kiem-may', 'Chưa kiểm bằng máy, người duyệt phải tự giải lại.');
    else if (hasCheck && !NUMERIC[it.subject]) W('check-la', 'Môn này không thường có phép tính, hãy đọc kĩ.');
  }

  function bytes(b64) { var s = typeof atob === 'function' ? atob(b64) : Buffer.from(b64, 'base64').toString('binary'), u = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return u; }

  /* opts.katex: bộ KaTeX; opts.existing: [{id,text}] câu đã có để dò trùng; opts.sha256(Uint8Array) → hex (có thể trả Promise) */
  async function validate(pack, opts) {
    opts = opts || {}; var errors = [], warnings = [], p = pack || {}, add = function (list, id) { return function (code, msg) { list.push({ id: id, code: code, msg: msg }); }; }, P = add(errors, '(gói)');
    if (p.schema !== SCHEMA) P('luoc-do', 'Phiên bản lược đồ phải là ' + SCHEMA + '.');
    if (!PACK.test(p.pack_id || '')) P('ma-goi', 'Mã gói chỉ gồm chữ thường, số và dấu gạch.');
    if (!Number.isInteger(p.pack_version) || p.pack_version < 1) P('phien-ban', 'pack_version phải là số nguyên từ 1.');
    if (!str(p.title)) P('ten-goi', 'Gói chưa có tên.');
    if (!str(p.generator)) P('nguoi-tao', 'Gói chưa ghi người hoặc công cụ tạo.');
    if (!Array.isArray(p.items) || !p.items.length) { P('rong', 'Gói không có mục nào.'); return { ok: false, errors: errors, warnings: warnings, items: 0 }; }
    if (p.items.length > MAX_ITEMS) P('qua-lon', 'Mỗi gói tối đa ' + MAX_ITEMS + ' mục.');
    var seen = {}, texts = [], media = {}, used = {};
    for (var k = 0; k < (p.media || []).length; k++) {
      var m = p.media[k], ME = add(errors, m && m.name || '(tệp)');
      try {
        var u = bytes(m.data), sig = MEDIA[m.type];
        if (!(m.type in MEDIA)) ME('tep-la', 'Loại tệp không được phép.');
        else if (sig && !sig.every(function (x, i) { return u[i] === x; })) ME('tep-gia', 'Nội dung tệp không đúng loại đã khai.');
        if (u.length > 5242880) ME('tep-lon', 'Tệp lớn hơn 5 MB.');
        if (!/^[0-9a-f]{64}\.(png|jpg|webp|mp3|ogg)$/.test(m.name || '')) ME('ten-tep', 'Tên tệp phải là mã SHA-256.');
        else if (opts.sha256 && await opts.sha256(u) !== m.name.slice(0, 64)) ME('bam-lech', 'Mã băm không khớp nội dung tệp.');
        media[m.name] = 1;
      } catch (e) { ME('tep-hong', 'Không đọc được tệp.'); }
    }
    p.items.forEach(function (it) {
      it = it || {}; var id = it.id || '(không mã)', E = add(errors, id), W = add(warnings, id), m = ID.exec(it.id || ''), un = Cur.get(it.unit);
      if (!m) E('ma-muc', 'Mã phải có dạng h10.math.c6.q0001.'); else if (m[1] !== it.unit) E('ma-muc', 'Mã không khớp đơn vị ' + it.unit + '.');
      if (seen[it.id]) E('trung-ma', 'Mã bị lặp trong gói.'); seen[it.id] = 1;
      if (!un) E('don-vi', 'Không có đơn vị ' + it.unit + ' trong bản đồ chương trình.'); else if (un.subject !== it.subject || un.semester !== it.semester) E('don-vi', 'Môn hoặc học kì không khớp đơn vị.');
      if (TYPES.indexOf(it.type) < 0) E('loai', 'Loại nội dung không có: ' + it.type);
      if (QUESTION[it.type] && LEVELS.indexOf(it.difficulty) < 0) E('muc-do', 'Câu hỏi chưa có mức độ hợp lệ.');
      if (TRACKS.indexOf(it.track) < 0) E('nhanh', 'track phải là core hoặc advanced.');
      if (['practice', 'assessment'].indexOf(it.usage) < 0) E('muc-dich', 'usage phải là practice hoặc assessment.');
      if (SCOPES.indexOf(it.scope) < 0) E('pham-vi', 'scope không hợp lệ.'); else if (it.scope === 'needs_confirmation') W('can-xac-nhan', 'Phạm vi cần giáo viên xác nhận; máy chủ không cho duyệt khi còn nhãn này.');
      if (!Array.isArray(it.objectives) || !it.objectives.length || !it.objectives.every(str)) E('muc-tieu', 'Chưa có mục tiêu.');
      if (!it.provenance || !str(it.provenance.source) || !str(it.provenance.license)) E('nguon', 'Chưa ghi nguồn và giấy phép.');
      var all = strings(it, []), whole = all.join('\n');
      if (BROKEN.test(whole)) E('loi-chu', 'Có chữ Việt bị hỏng mã hoá.');
      if (whole !== whole.normalize('NFC')) E('chuan-chu', 'Chữ chưa ở dạng NFC.');
      if (strings(it.body, []).some(function (s) { return UNSAFE.test(s.replace(/\$[^$]*\$/g, '')); })) E('khong-an-toan', 'Không được chứa thẻ HTML hay mã chạy.');
      strings(it.body, []).forEach(function (s) {
        if ((s.match(/\$/g) || []).length % 2) E('cong-thuc', 'Thiếu dấu $ đóng công thức: ' + s.slice(0, 50));
        else if (opts.katex) mathParts(s).forEach(function (x) { try { opts.katex.renderToString(x, { throwOnError: true, strict: 'ignore' }); } catch (e) { E('cong-thuc', 'KaTeX không dựng được: ' + x.slice(0, 60)); } });
      });
      (it.assets || []).forEach(function (a) { used[a.name] = 1; if (!media[a.name]) E('thieu-tep', 'Gói không kèm tệp ' + a.name); if (!str(a.alt)) E('thieu-mo-ta', 'Tệp chưa có chữ mô tả.'); });
      checkBody(it, E, W);
      var q = it.body && it.body.question; if (str(q)) texts.push({ id: id, text: q + strings(it.body.statements || it.body.options || '', []).join(''), stem: q });
    });
    Object.keys(media).forEach(function (n) { if (!used[n]) add(warnings, n)('tep-thua', 'Tệp không mục nào dùng.'); });
    texts.forEach(function (a, i) {
      a.g = grams(a.text); for (var j = 0; j < i; j++) { var s = similar(a.g, texts[j].g); if (norm(a.text) === norm(texts[j].text)) add(errors, a.id)('trung', 'Trùng hẳn với ' + texts[j].id); else if (s > 0.9) add(warnings, a.id)('gan-trung', 'Rất giống ' + texts[j].id + ' (' + Math.round(s * 100) + '%).'); }
    });
    if (opts.existing && texts.length) {
      var ex = opts.existing.map(function (x) { return { id: x.id, n: norm(x.text), g: grams(x.text) }; });
      texts.forEach(function (a) { var g = grams(a.stem), n = norm(a.stem), best = null, bs = 0; ex.forEach(function (x) { var s = x.n === n ? 1 : similar(g, x.g); if (s > bs) { bs = s; best = x; } }); if (bs > 0.85) add(warnings, a.id)('giong-kho', 'Đề bài giống câu #' + best.id + ' đã có (' + Math.round(bs * 100) + '%).'); });
    }
    return { ok: !errors.length, errors: errors, warnings: warnings, items: p.items.length };
  }
  return { validate: validate, calc: calc, number: number, SCHEMA: SCHEMA, TYPES: TYPES, QUESTION: QUESTION, LEVELS: LEVELS };
});
