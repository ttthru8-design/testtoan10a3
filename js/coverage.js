/* =====================================================================
   Heliora — Language Coverage Dashboard
   Mọi con số được TÍNH khi mở trang từ chính mã nguồn và dữ liệu của site:
   1) Chữ giao diện: tải HTML + JS của từng route, tách chuỗi tiếng Việt, tra từ điển dịch tay.
   2) Module song ngữ gốc (mô phỏng, kho công thức, SAT): duyệt mọi trường {vi, en}.
   3) Nội dung học tập (đề thi, câu hỏi): đếm câu, kiểm tra có bản tiếng Anh hay chưa.
   Không có số liệu nhập tay.
   ===================================================================== */
(function () {
  'use strict';
  var L = EduLang.L, esc = EduLang.esc || function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var VI = /[àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ]/i;
  var ROUTES = [
    { id: 'home', name: { vi: 'Trang chủ, môn học, Của tôi, Cosmic Academy', en: 'Home, subjects, My space, Cosmic Academy' }, html: 'index.html', js: ['js/home.js', 'js/subject.js', 'js/space.js', 'js/academy.js', 'js/cosmos-data.js', 'js/shell.js'] },
    { id: 'exam', name: { vi: 'Phòng luyện đề (luyen-tap.html)', en: 'Practice exams (luyen-tap.html)' }, html: 'luyen-tap.html', js: ['js/app.js', 'js/proctor.js', 'js/cloud-auth.js', 'js/study-hub.js', 'js/learning-plus.js', 'js/literature-grader.js', 'js/chill-music.js', 'js/motion/hero-scene.js', 'js/motion/worlds.js', 'js/subject-registry.js', 'js/motion/genesis-intro.js'] },
    { id: 'learn', name: { vi: 'Cổng học Vật Lí (hoc-tap.html)', en: 'Physics portal (hoc-tap.html)' }, html: 'hoc-tap.html', js: ['learn/js/learn-app.js', 'learn/js/sim-s1.js', 'learn/js/sim-s2.js', 'learn/js/sim-s3.js', 'learn/js/sim-s4.js', 'learn/js/sim-s5.js', 'learn/js/sim-s6.js', 'learn/js/sim-s7.js'] },
    { id: 'lib', name: { vi: 'Thư viện lời giải (solution-library.html)', en: 'Solution library (solution-library.html)' }, html: 'solution-library.html', js: ['js/solution-library.js', 'js/solution-renderer.js', 'js/solution-search.js', 'js/solution-permissions.js'] },
    { id: 'staff', name: { vi: 'Bảng Admin & Giáo viên', en: 'Admin & Teacher boards' }, html: null, js: ['js/admin-studio.js', 'js/teacher-studio.js'] }
  ];

  // ---------- 1) tách chuỗi tiếng Việt ----------
  function textSegments(s) {
    return s.replace(/\$\{[^}]*\}/g, '\u0000').replace(/<[^>]*>/g, '\u0000').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&')
      .split('\u0000').map(function (x) { return x.replace(/\s+/g, ' ').trim(); }).filter(function (x) { return x.length > 1 && VI.test(x); });
  }
  function fromHTML(src) {
    var doc = new DOMParser().parseFromString(src, 'text/html'), out = [];
    doc.querySelectorAll('script,style,noscript,template').forEach(function (n) { n.remove(); });
    var tw = doc.createTreeWalker(doc.body || doc.documentElement, NodeFilter.SHOW_TEXT), n;
    while ((n = tw.nextNode())) { var t = n.nodeValue.replace(/\s+/g, ' ').trim(); if (t.length > 1 && VI.test(t)) out.push(t); }
    doc.querySelectorAll('[placeholder],[title],[aria-label]').forEach(function (el) { ['placeholder', 'title', 'aria-label'].forEach(function (a) { var v = el.getAttribute(a); if (v && VI.test(v)) out.push(v.trim()); }); });
    return out;
  }
  // Bộ tách chuỗi JS: xử lí ' " ` có escape, ${…} lồng nhau và chú thích.
  function jsStrings(src) {
    var out = [], i = 0, n = src.length;
    function readQuoted(q) { var buf = ''; i++; while (i < n && src[i] !== q) { if (src[i] === '\\') { buf += src[i + 1] === 'n' ? ' ' : (src[i + 1] || ''); i += 2; continue; } if (src[i] === '\n') break; buf += src[i++]; } i++; return buf; }
    function readTemplate() { var buf = ''; i++; while (i < n && src[i] !== '`') { if (src[i] === '\\') { buf += src[i + 1] || ''; i += 2; continue; } if (src[i] === '$' && src[i + 1] === '{') { buf += '\u0000'; i += 2; readCode(1); continue; } buf += src[i++]; } i++; out.push(buf); }
    function readCode(depth) {
      while (i < n) {
        var c = src[i], d = src[i + 1];
        if (c === '/' && d === '/') { while (i < n && src[i] !== '\n') i++; continue; }
        if (c === '/' && d === '*') { var e = src.indexOf('*/', i + 2); i = e < 0 ? n : e + 2; continue; }
        if (c === '"' || c === "'") { out.push(readQuoted(c)); continue; }
        if (c === '`') { readTemplate(); continue; }
        if (depth) { if (c === '{') depth++; else if (c === '}') { depth--; if (!depth) { i++; return; } } }
        i++;
      }
    }
    readCode(0); return out;
  }
  function looksLikeCode(x) { return x.length > 220 || /=>|\bfunction\b|;\s*\w+\s*[=(]|\bconst\b|\bvar\b|\breturn\b/.test(x); }
  function fromJS(src) {
    var out = [];
    jsStrings(src).forEach(function (str) { if (VI.test(str)) textSegments(str).forEach(function (x) { if (!looksLikeCode(x)) out.push(x); }); });
    return out;
  }
  // Chuỗi viết sẵn thành cặp { vi: …, en: … } ngay trong mã (trang mới của Heliora) đã là song ngữ
  function pairs(src) {
    var out = [], re = /\bvi:\s*([\s\S]{1,900}?),\s*en:\s*(?=['"`]|[A-Za-z(])/g, m;
    while ((m = re.exec(src))) if (m[1].indexOf('vi:') < 0) fromJS(m[1]).forEach(function (x) { out.push(x); });
    return out;
  }
  function uniq(a) { var s = {}; return a.filter(function (x) { if (s[x]) return false; s[x] = 1; return true; }); }
  function get(url) { return fetch(url + '?cv=' + Date.now()).then(function (r) { if (!r.ok) throw new Error(url + ' ' + r.status); return r.text(); }); }
  function routeCoverage(rt) {
    var nat = {}, jobs = (rt.html ? [get(rt.html).then(fromHTML)] : []).concat(rt.js.map(function (f) { return get(f).then(function (src) { pairs(src).forEach(function (x) { nat[x] = 1; }); return fromJS(src); }).catch(function () { return []; }); }));
    return Promise.all(jobs).then(function (parts) {
      var all = uniq([].concat.apply([], parts)), ok = [], miss = [];
      all.forEach(function (s) { (nat[s] || (window.EduSiteLang && EduSiteLang.lookup(s) != null) ? ok : miss).push(s); });
      return { rt: rt, total: all.length, ok: ok.length, miss: miss };
    });
  }

  // ---------- 2) module song ngữ gốc ----------
  function walkLoc(o, acc, seen) {
    if (!o || typeof o !== 'object' || seen.has(o)) return; seen.add(o);
    var hasVi = typeof o.vi === 'string', hasEn = typeof o.en === 'string';
    if (hasVi || hasEn) { acc.total++; if (hasVi && hasEn) acc.bi++; else if (hasVi) acc.viOnly++; else acc.enOnly++; }
    Object.keys(o).forEach(function (k) { var v = o[k]; if (v && typeof v === 'object') walkLoc(v, acc, seen); else if (typeof v === 'function' && /^(prompt|hint|explain)$/.test(k)) { try { walkLoc(v({}, {}), acc, seen); } catch (e) { } } });
  }
  function newAcc() { return { total: 0, bi: 0, viOnly: 0, enOnly: 0 }; }
  function simCoverage() {
    var reg = window.SimRegistry || [], own = reg.filter(function (s) { return !s.existing; });
    return Promise.all(own.map(function (s) { return SimKit.load(s.id, s.src).then(function (d) { return { s: s, d: d }; }).catch(function () { return { s: s, d: null }; }); })).then(function (list) {
      var acc = newAcc(), seen = new WeakSet(), rows = [];
      list.forEach(function (x) { var a = newAcc(); walkLoc(x.s, a, new WeakSet()); if (x.d) walkLoc(x.d, a, new WeakSet()); walkLoc(x.s, acc, seen); if (x.d) walkLoc(x.d, acc, seen); rows.push({ id: x.s.id, subject: x.s.subject, a: a, loaded: !!x.d }); });
      var legacy = reg.filter(function (s) { return s.existing; }).length;
      return { acc: acc, rows: rows, legacy: legacy };
    });
  }
  function vaultCoverage() { var acc = newAcc(); walkLoc(window.VaultEntries || [], acc, new WeakSet()); return { acc: acc, n: (window.VaultEntries || []).length }; }
  function bimathCoverage() { var B = window.BiMathBank, acc = newAcc(), n = 0; if (!B) return { acc: acc, n: 0 }; B.templates.forEach(function (t) { try { walkLoc(B.make(t.id, 11), acc, new WeakSet()); n++; } catch (e) { } }); walkLoc(B.SYLLABUS, acc, new WeakSet()); return { acc: acc, n: n }; }
  function vocabCoverage() { var V = window.VocabTerms, acc = newAcc(); if (!V) return { acc: acc, n: 0 }; V.list.forEach(function (t) { [[t.vi, t.en], [t.def.vi, t.def.en]].forEach(function (p) { acc.total++; if (p[0] && p[1]) acc.bi++; else if (p[0]) acc.viOnly++; else acc.enOnly++; }); }); return { acc: acc, n: V.list.length }; }
  function satCoverage() {
    var B = window.SATBank, acc = newAcc(), n = 0; if (!B) return { acc: acc, n: 0 };
    B.templates.forEach(function (t) { try { var q = B.make(t.id, 7, 2); walkLoc(q, acc, new WeakSet()); n++; } catch (e) { } });
    return { acc: acc, n: n };
  }

  // ---------- 3) nội dung học tập (đề thi) ----------
  function examCoverage() {
    var SRC = [['data/exams.js', 'EXAM_DATA', { vi: 'Đề Toán 10', en: 'Math 10 papers' }], ['data/physics_exams.js', 'PHYSICS_EXAM_DATA', { vi: 'Đề Vật Lí 10', en: 'Physics 10 papers' }], ['data/chemistry_exams.js', 'CHEMISTRY_EXAM_DATA', { vi: 'Đề Hóa học 10', en: 'Chemistry 10 papers' }], ['data/biology_exams.js', 'BIOLOGY_EXAM_DATA', { vi: 'Đề Sinh học 10', en: 'Biology 10 papers' }], ['data/english_exams.js', 'ENGLISH_EXAM_DATA', { vi: 'Đề Tiếng Anh 10', en: 'English 10 papers' }], ['data/literature_exams.js', 'LITERATURE_EXAM_DATA', { vi: 'Đề Ngữ Văn 10', en: 'Literature 10 papers' }]];
    return Promise.all(SRC.map(function (s) {
      return new Promise(function (res) {
        if (window[s[1]]) return res(); var el = document.createElement('script'); el.src = s[0]; el.onload = el.onerror = function () { res(); }; document.head.appendChild(el);
      }).then(function () {
        var d = window[s[1]] || [], q = 0, en = 0;
        d.forEach(function (ex) { Object.keys(ex).forEach(function (k) { if (!/^part\d/.test(k)) return; var items = Array.isArray(ex[k]) ? ex[k] : (ex[k] && typeof ex[k] === 'object' ? [ex[k]] : []); items.forEach(function (it) { q++; if (it && (it.en || it.question_en || (it.question && typeof it.question === 'object' && it.question.en))) en++; }); }); });
        return { name: s[2], papers: d.length, items: q, en: en, english: s[1] === 'ENGLISH_EXAM_DATA' };
      });
    }));
  }

  // ---------- giao diện ----------
  function pct(a, b) { return b ? Math.round(a / b * 1000) / 10 : 0; }
  function bar(p) { return '<div class="cv-bar" role="img" aria-label="' + p + '%"><i style="width:' + Math.min(100, p) + '%"></i></div>'; }
  function status(p, viOnly) { var s = p >= 99.5 ? 'full' : p > 0 ? 'partial' : viOnly ? 'vi' : 'none'; var t = { full: { vi: 'Song ngữ đầy đủ', en: 'Fully bilingual' }, partial: { vi: 'Đang dịch một phần', en: 'Partially translated' }, vi: { vi: 'Chỉ có tiếng Việt', en: 'Vietnamese only' }, none: { vi: 'Chưa dịch', en: 'Not yet translated' } }[s]; return '<span class="cv-st" data-s="' + s + '">' + L(t) + '</span>'; }
  var DATA = null;
  function render() {
    document.getElementById('cvH1').innerHTML = L({ vi: 'Độ phủ song ngữ', en: 'Bilingual coverage' }, true);
    document.getElementById('cvLead').innerHTML = L({ vi: 'Số liệu được tính lại mỗi lần mở trang, trực tiếp từ mã nguồn và dữ liệu của website. Không có con số nào nhập tay. "Trạng thái chờ duyệt" hiện là 0 vì site chưa có quy trình duyệt bản dịch.', en: 'Figures are recomputed every time this page opens, directly from the site’s source code and data. No number is typed in by hand. "In review" is currently 0 because the site has no translation review workflow yet.' }, true);
    if (!DATA) return;
    var D = DATA, uiTot = 0, uiOk = 0; D.routes.forEach(function (r) { uiTot += r.total; uiOk += r.ok; });
    var nat = newAcc(); [D.sims.acc, D.vault.acc, D.sat.acc, D.bim.acc, D.voc.acc].forEach(function (a) { nat.total += a.total; nat.bi += a.bi; nat.viOnly += a.viOnly; nat.enOnly += a.enOnly; });
    var exItems = 0, exEn = 0; D.exams.forEach(function (e) { exItems += e.items; exEn += e.en; });
    var all = uiTot + nat.total + exItems, allBi = uiOk + nat.bi + exEn;
    var h = '<div class="cv-grid">' +
      kpi(all, { vi: 'Tổng mục nội dung đã quét', en: 'Content items scanned' }) +
      kpi(all, { vi: 'Có tiếng Việt', en: 'Vietnamese available' }) +
      kpi(allBi + nat.enOnly, { vi: 'Có tiếng Anh', en: 'English available' }) +
      kpi(allBi, { vi: 'Song ngữ đầy đủ', en: 'Fully bilingual' }) +
      kpi(all - allBi - nat.enOnly, { vi: 'Thiếu bản dịch', en: 'Missing translation' }) +
      kpi(0, { vi: 'Đang chờ duyệt', en: 'In review' }) +
      kpi(pct(allBi, all) + '%', { vi: 'Độ phủ song ngữ toàn site', en: 'Site-wide bilingual coverage' }) + '</div>';
    h += '<h2>' + L({ vi: 'Theo route — chữ giao diện', en: 'By route — interface text' }, true) + '</h2><div class="cv-scroll"><table class="cv-table"><thead><tr><th>Route</th><th>' + L({ vi: 'Chuỗi', en: 'Strings' }) + '</th><th>' + L({ vi: 'Đã dịch', en: 'Translated' }) + '</th><th>%</th><th>' + L({ vi: 'Trạng thái', en: 'Status' }) + '</th></tr></thead><tbody>';
    D.routes.forEach(function (r) { var p = pct(r.ok, r.total); h += '<tr><td>' + L(r.rt.name, true) + (r.miss.length ? '<details><summary>' + L({ vi: 'Xem ', en: 'Show ' }) + r.miss.length + L({ vi: ' chuỗi thiếu', en: ' missing strings' }) + '</summary><div class="cv-miss">' + r.miss.slice(0, 400).map(esc).join('\n') + (r.miss.length > 400 ? '\n…' : '') + '</div></details>' : '') + '</td><td>' + r.total + '</td><td>' + r.ok + '</td><td>' + bar(p) + ' ' + p + '%</td><td>' + status(p, true) + '</td></tr>'; });
    h += '</tbody></table></div>';
    h += '<h2>' + L({ vi: 'Theo module — nội dung song ngữ gốc', en: 'By module — natively bilingual content' }, true) + '</h2><div class="cv-scroll"><table class="cv-table"><thead><tr><th>Module</th><th>' + L({ vi: 'Trường nội dung', en: 'Content fields' }) + '</th><th>VI + EN</th><th>' + L({ vi: 'Chỉ VI', en: 'VI only' }) + '</th><th>' + L({ vi: 'Chỉ EN', en: 'EN only' }) + '</th><th>' + L({ vi: 'Trạng thái', en: 'Status' }) + '</th></tr></thead><tbody>';
    [[{ vi: 'Vũ trụ mô phỏng (' + D.sims.rows.length + ' mô phỏng mới)', en: 'Simulation Universe (' + D.sims.rows.length + ' new simulations)' }, D.sims.acc], [{ vi: 'Kho công thức (' + D.vault.n + ' kỹ thuật)', en: 'Formula Vault (' + D.vault.n + ' techniques)' }, D.vault.acc], [{ vi: 'SAT Math (' + D.sat.n + ' dạng câu hỏi)', en: 'SAT Math (' + D.sat.n + ' question templates)' }, D.sat.acc], [{ vi: 'Toán song ngữ (' + D.bim.n + ' dạng câu hỏi)', en: 'Bilingual Math (' + D.bim.n + ' question templates)' }, D.bim.acc], [{ vi: 'Từ vựng STEM (' + D.voc.n + ' thuật ngữ)', en: 'STEM Vocabulary (' + D.voc.n + ' terms)' }, D.voc.acc]].forEach(function (m) { var a = m[1], p = pct(a.bi, a.total); h += '<tr><td>' + L(m[0], true) + '</td><td>' + a.total + '</td><td>' + a.bi + '</td><td>' + a.viOnly + '</td><td>' + a.enOnly + '</td><td>' + status(p, a.viOnly > 0) + '</td></tr>'; });
    h += '<tr><td>' + L({ vi: '7 lab Vật Lí cũ (hoc-tap.html)', en: '7 legacy Physics labs (hoc-tap.html)' }, true) + '</td><td colspan="4">' + L({ vi: 'Dịch qua lớp giao diện — xem dòng "Cổng học Vật Lí" ở bảng trên', en: 'Translated through the interface layer — see the "Physics portal" row above' }) + '</td><td>—</td></tr>';
    h += '</tbody></table></div>';
    h += '<h2>' + L({ vi: 'Theo môn — đề thi & câu hỏi', en: 'By subject — papers & questions' }, true) + '</h2><div class="cv-scroll"><table class="cv-table"><thead><tr><th>' + L({ vi: 'Ngân hàng', en: 'Bank' }) + '</th><th>' + L({ vi: 'Đề', en: 'Papers' }) + '</th><th>' + L({ vi: 'Câu / mục', en: 'Items' }) + '</th><th>' + L({ vi: 'Có bản EN', en: 'With EN version' }) + '</th><th>' + L({ vi: 'Trạng thái', en: 'Status' }) + '</th></tr></thead><tbody>';
    D.exams.forEach(function (e) { var p = pct(e.en, e.items); h += '<tr><td>' + L(e.name, true) + (e.english ? '<br><small>' + L({ vi: 'Nội dung vốn bằng tiếng Anh; lời giải tiếng Việt', en: 'Content is in English already; explanations in Vietnamese' }) + '</small>' : '') + '</td><td>' + e.papers + '</td><td>' + e.items + '</td><td>' + e.en + '</td><td>' + status(p, true) + '</td></tr>'; });
    h += '</tbody></table></div>';
    h += '<p class="cv-note">' + L({ vi: 'Cách đếm: chữ giao diện là các đoạn văn bản tiếng Việt tách từ HTML và chuỗi trong JavaScript của route (bỏ chú thích); một chuỗi "đã dịch" khi từ điển dịch tay (js/i18n-site-dict.js) hoặc quy tắc mẫu có bản tiếng Anh. Một số chuỗi đếm được là nội dung học tập nằm trong mã (ví dụ ghi chú ngữ pháp, gợi ý chấm Văn), nên tỉ lệ ở đây là ước lượng thận trọng.', en: 'Method: interface text is every Vietnamese text segment taken from the route’s HTML and JavaScript string literals (comments removed); a string counts as "translated" when the hand-written dictionary (js/i18n-site-dict.js) or a pattern rule has an English version. Some counted strings are learning content embedded in code (e.g. grammar notes, essay-marking hints), so these percentages are a conservative estimate.' }, true) + '</p>';
    document.getElementById('cvBody').innerHTML = h;
  }
  function kpi(v, l) { return '<div class="cv-kpi"><b>' + v + '</b><span>' + L(l, true) + '</span></div>'; }

  document.addEventListener('click', function (e) { var b = e.target.closest('.u-lang button'); if (b) EduLang.set(b.dataset.l); });
  function paintLang() { document.querySelectorAll('.u-lang button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.l === EduLang.mode); }); }
  EduLang.onChange(function () { paintLang(); render(); });
  paintLang(); render();
  Promise.all([Promise.all(ROUTES.map(routeCoverage)), simCoverage(), examCoverage()]).then(function (r) {
    DATA = { routes: r[0], sims: r[1], vault: vaultCoverage(), sat: satCoverage(), bim: bimathCoverage(), voc: vocabCoverage(), exams: r[2] };
    window.__coverage = DATA; render();
  }).catch(function (e) { document.getElementById('cvBody').textContent = 'Error: ' + e.message; });
})();
