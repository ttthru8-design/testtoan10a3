/* =====================================================================
   Heliora — lớp song ngữ cho TOÀN SITE (trang thi, Học tập Vật Lí, Thư viện lời giải)
   - Dùng chung lựa chọn VI / EN / VI+EN với EduLang (localStorage edu_lang).
   - Chỉ đổi CHỮ của nút, nhãn, tiêu đề, thông báo… theo từ điển dịch tay (EDU_SITE_DICT).
     Không dịch máy, không đụng nội dung đề thi / bài đọc / công thức.
   - Không đổi class, id hay cấu trúc DOM → không ảnh hưởng JS, Tailwind, chống gian lận.
   - Nội dung do JS vẽ lại sau đó được dịch tiếp nhờ MutationObserver (gom theo khung hình).
   ===================================================================== */
(function () {
  'use strict';
  if (!window.EduLang || !window.EDU_SITE_DICT) return;
  var D = window.EDU_SITE_DICT, L = window.EduLang;
  var orig = new WeakMap();      // text node → { vi, en }
  var attrOrig = new WeakMap();  // element → { attr: vi }
  var ATTRS = ['placeholder', 'title', 'aria-label'];
  var SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, CODE: 1, PRE: 1, NOSCRIPT: 1 };
  var VI_RE = /[àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ]/i;
  /* mẫu có số: "Câu 5", "45 phút"… */
  var RULES = [
    /* không gian làm việc: thanh lệnh, thanh câu hỏi, phiếu trả lời, kết quả, kho đề */
    [/^(\d+)\/(\d+) câu$/, '$1/$2 questions'], [/^(\d+)\/(\d+) mục$/, '$1/$2 parts'], [/^(\d+) trắc nghiệm$/, '$1 multiple choice'], [/^(\d+) đúng\/sai$/, '$1 true/false'], [/^(\d+) trả lời ngắn$/, '$1 short answer'], [/^(\d+) tự luận$/, '$1 written'],
    [/^Ôn tập cuối học kì I, đề (\d+)$/, 'Semester 1 final review, paper $1'], [/^Đề thi thử cuối học kì I, đề (\d+)$/, 'Semester 1 mock final, paper $1'], [/^Đồng hồ đang chạy\. Tô mã (\d+) để mở đề\.$/, 'The clock is running. Fill in code $1 to open the paper.'],
    [/^Đã tô (\d)\/4 số mã đề$/, '$1 of 4 code digits filled'], [/^Đã khớp mã đề, còn (\d+) câu$/, 'Code matched, $1 questions left'], [/^Còn (\d+) mục chưa viết$/, '$1 parts not written yet'], [/^Đã mở Đề (\d+)\. Bản nháp được tự động lưu liên tục!$/, 'Paper $1 is open. Your draft saves automatically.'],
    [/^Đã hết thời gian (\d+) phút\. Bài đã được thu và chấm\.$/, 'The $1 minutes are up. Your paper was collected and graded.'], [/^Lưu (\d+) câu vào Sổ Ôn Tập$/, 'Save $1 to the review notebook'], [/^Đã lưu (\d+) câu, mở Sổ Ôn Tập$/, 'Saved $1, open the review notebook'],
    [/^(\d+) câu • ([\d.,]+)đ$/, '$1 questions • $2 pts'], [/^(\d+) câu Đ\/S • ([\d.,]+)đ$/, '$1 true/false • $2 pts'], [/^(\d+) câu ngắn • ([\d.,]+)đ$/, '$1 short • $2 pts'], [/^(\d+) câu tự luận • ([\d.,]+)đ$/, '$1 written • $2 pts'],
    [/^PHẦN II • ĐÚNG \/ SAI \((\d+) CÂU\)$/, 'PART II • TRUE / FALSE ($1)'], [/^PHẦN III • TRẢ LỜI NGẮN \((\d+) CÂU\)$/, 'PART III • SHORT ANSWER ($1)'], [/^Phần I • Trắc nghiệm ABCD \((.+)\)$/, 'Part I • Multiple choice ($1)'], [/^Phần II • Đúng \/ Sai \((.+) ý\)$/, 'Part II • True / False ($1 statements)'], [/^Phần III • Trả lời ngắn \((.+)\)$/, 'Part III • Short answer ($1)'], [/^Phần IV • Tự luận \(tự chấm sau khi xem lời giải\)$/, 'Part IV • Written (grade yourself with the solution)'], [/^([\d.]+) \/ ([\d.]+)đ$/, '$1 / $2 pts'],
    [/^Phần ([IV]+) câu (\d+), (.+)$/, 'Part $1 question $2, $3'], [/^Đánh dấu câu (\d+) để xem lại$/, 'Flag question $1 to review'], [/^Các phương án câu (\d+)$/, 'Options for question $1'], [/^Xem câu (\d+) trên đề$/, 'Show question $1 on the paper'],
    [/^Câu (\d+), ((?:cột|ý|đáp án|chưa|đã|còn|đáp số|đúng|sai).*)$/, 'Question $1, $2'], [/^(Mã đề thi|Số báo danh|cột \d+|ý [a-d]|chưa trả lời|đã trả lời|còn ý chưa chọn|đáp số chưa hợp lệ|đúng|sai|tự luận), (.+)$/, '$1, $2'], [/^Sai, đáp án (.+)$/, 'Wrong, answer $1'], [/^cột (\d+)$/, 'column $1'], [/^[ýÝ] ([a-d])$/, 'statement $1'], [/^số (\d)$/, 'digit $1'], [/^đáp án ([A-D])$/, 'answer $1'],
    [/^Câu (\d+)$/, 'Question $1'], [/^Câu (\d+):$/, 'Question $1:'], [/^CÂU (\d+)$/, 'QUESTION $1'],
    [/^(\d+) phút$/, '$1 min'], [/^(\d+) đề$/, '$1 papers'], [/^(\d+) bài viết$/, '$1 written tasks'], [/^Đến hạn ôn \((\d+)\)$/, 'Due ($1)'], [/^Đến hạn ôn hôm nay: (\d+)\/(\d+) câu$/, 'Due today: $1/$2 questions'], [/^Ôn các câu đến hạn \((\d+)\)$/, 'Review due questions ($1)'], [/^(\d+) câu$/, '$1 questions'], [/^(\d+) ngày$/, '$1 days'], [/^(\d+) lần$/, '$1 times'],
    [/^(\d+) lớp học$/, '$1 classes'], [/^Mã đề:? ?(\d+)$/, 'Paper code: $1'], [/^MÃ ĐỀ (\d+)$/, 'PAPER $1'], [/^Đề (\d+)$/, 'Paper $1'],
    [/^Bài (\d+)$/, 'Lesson $1'], [/^Bài (\d+) & (\d+)$/, 'Lessons $1 & $2'], [/^Hộp (\d+)$/, 'Box $1'], [/^Lab (\d+)$/, 'Lab $1'],
    [/^([\d.,]+) điểm$/, '$1 points'], [/^([\d.,]+)đ$/, '$1 pts'], [/^(\d+)\/(\d+) câu \((\d+)%\)$/, '$1/$2 questions ($3%)'],
    [/^Phần (I|II|III|IV|V)$/, 'Part $1'], [/^Phần ([IV]+)$/, 'Part $1'], [/^PHẦN (I|II|III|IV|V)$/, 'PART $1'], [/^Tuần (\d+)$/, 'Week $1'],
    [/^Đang phát · (.+)$/, 'Playing · $1'], [/^Đang tắt · (.+)$/, 'Off · $1'], [/^Chạm bất kì để tiếp tục · (.+)$/, 'Tap anywhere to resume · $1'],
    [/^(.+) · kéo để xoay$/, '$1 · drag to rotate'],
    [/^(\d+) \/ (\d+) câu$/, '$1 / $2 questions'], [/^(\d+) \/ (\d+) câu, đúng (\d+)%$/, '$1 / $2 questions, $3% correct'], [/^(\d+) \/ (\d+) câu \((\d+)%\)$/, '$1 / $2 questions ($3%)'], [/^(\d+)% \((\d+) đúng\)$/, '$1% ($2 correct)'], [/^(\d+) câu hôm nay$/, '$1 questions today'],
    [/^(\d+) câu hỏi trong đề$/, '$1 questions in papers'], [/^Đúng: (\d+)%$/, 'Correct: $1%'], [/^(\d+) câu hỏi$/, '$1 questions'], [/^(\d+) câu đúng$/, '$1 correct'],
    [/^câu hỏi \(Trang (\d+)\/(\d+)\)$/, 'questions (Page $1/$2)'], [/^Mã đề (\d+) • (Phần [IV]+) • (.+) • Câu (\d+)$/, 'Paper $1 • $2 • $3 • Q$4'],
    [/^Đã lưu câu hỏi #(\d+)$/, 'Saved question #$1'], [/^Đã sao chép ID #(\d+)$/, 'Copied ID #$1'], [/^Đã sao chép liên kết câu #(\d+)$/, 'Copied link to question #$1'], [/^Không tìm thấy mã #(\d+)$/, 'ID #$1 not found'],
    [/^Tất cả \((\d+)\)$/, 'All ($1)'], [/^Chưa làm \((\d+)\)$/, 'Not done ($1)'], [/^🚩 Đánh dấu \((\d+)\)$/, '🚩 Flagged ($1)'], [/^❌ Sai \((\d+)\)$/, '❌ Wrong ($1)'],
    [/^(.+) • Mã đề: (\w+)$/, '$1 • Paper code: $2'], [/^P\.(I|II|III|IV): ([\d.]+) \/ ([\d.]+)đ(.*)$/, 'P.$1: $2 / $3 pts$4']
  ];
  function lookup(s) {
    var k = s.replace(/\s+/g, ' ').trim();
    if (!k) return null;
    if (D[k] != null) return D[k];
    if (!VI_RE.test(k)) return null;
    for (var i = 0; i < RULES.length; i++) if (RULES[i][0].test(k)) {
      var rep = RULES[i][1];
      return k.replace(RULES[i][0], function () { var g = arguments; return rep.replace(/\$(\d)/g, function (_, n) { var v = g[+n] || '', tv = (v && v !== k) ? lookup(v) : null; return tv != null ? tv : v; }); });
    }
    return null;
  }
  function skipEl(el) {
    for (var e = el, n = 0; e && n < 40; e = e.parentElement, n++) {
      if (SKIP[e.tagName] || e.isContentEditable || (e.classList && (e.classList.contains('katex'))) || (e.hasAttribute && e.hasAttribute('data-no-i18n'))) return true;
      if (e === document.body) break;
    }
    return false;
  }
  function doText(node, mode) {
    var cur = node.nodeValue, rec = orig.get(node);
    if (rec && cur !== rec.en && cur !== rec.vi) { rec = null; orig.delete(node); } // JS đã ghi chữ mới → coi là gốc mới
    if (!rec) {
      if (mode === 'vi') return;
      var en = lookup(cur); if (en == null) return;
      if (skipEl(node.parentElement)) return;
      var lead = cur.match(/^\s*/)[0], trail = cur.match(/\s*$/)[0];
      rec = { vi: cur, en: lead + en + trail }; orig.set(node, rec);
    }
    var want = mode === 'vi' ? rec.vi : rec.en;
    if (node.nodeValue !== want) node.nodeValue = want;
    var p = node.parentElement;
    if (p && /^H[1-4]$/.test(p.tagName)) { if (mode === 'bi') p.setAttribute('data-vi', rec.vi.trim()); else if (p.hasAttribute('data-vi')) p.removeAttribute('data-vi'); }
    else if (p && mode === 'bi' && !p.hasAttribute('title') && rec.vi.trim().length < 80) { p.setAttribute('title', rec.vi.trim()); p.setAttribute('data-i18n-tt', '1'); }
    else if (p && mode !== 'bi' && p.getAttribute('data-i18n-tt')) { p.removeAttribute('title'); p.removeAttribute('data-i18n-tt'); }
  }
  function doAttrs(el, mode) {
    var rec = attrOrig.get(el);
    ATTRS.forEach(function (a) {
      if (!el.hasAttribute(a) || (a === 'title' && el.getAttribute('data-i18n-tt'))) return;
      var v = el.getAttribute(a), r = rec && rec[a];
      if (r && v !== r.en && v !== r.vi) r = null;
      if (!r) { if (mode === 'vi') return; var en = lookup(v); if (en == null) return; r = { vi: v, en: en }; rec = rec || {}; rec[a] = r; attrOrig.set(el, rec); }
      var want = mode === 'vi' ? r.vi : r.en; if (v !== want) el.setAttribute(a, want);
    });
  }
  function walk(root, mode) {
    if (!root) return;
    if (root.nodeType === 3) return doText(root, mode);
    if (root.nodeType !== 1 || SKIP[root.tagName]) return;
    doAttrs(root, mode);
    var tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, {
      acceptNode: function (n) { if (n.nodeType === 1) { if (SKIP[n.tagName] || (n.classList && n.classList.contains('katex'))) return NodeFilter.FILTER_REJECT; return NodeFilter.FILTER_ACCEPT; } return NodeFilter.FILTER_ACCEPT; }
    });
    var n; while ((n = tw.nextNode())) { if (n.nodeType === 3) doText(n, mode); else doAttrs(n, mode); }
  }
  /* gom thay đổi DOM theo khung hình để không làm nặng trang */
  var pending = [], queued = false, busy = false;
  function flush() {
    queued = false; busy = true;
    var mode = L.mode, list = pending; pending = [];
    for (var i = 0; i < list.length; i++) if (list[i].isConnected) walk(list[i], mode);
    busy = false;
  }
  var mo = new MutationObserver(function (muts) {
    if (busy || L.mode === 'vi') return;
    for (var i = 0; i < muts.length; i++) {
      var m = muts[i];
      if (m.type === 'childList') for (var j = 0; j < m.addedNodes.length; j++) pending.push(m.addedNodes[j]);
      else if (m.type === 'characterData') pending.push(m.target);
      else if (m.type === 'attributes') pending.push(m.target);
    }
    if (pending.length && !queued) { queued = true; requestAnimationFrame(flush); }
  });
  function startObs() { mo.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS }); }
  function apply() { busy = true; walk(document.body, L.mode); document.title = (lookup(docTitle) != null && L.mode !== 'vi') ? lookup(docTitle) : docTitle; busy = false; mo.takeRecords(); }
  var docTitle = document.title;

  /* hộp thoại alert/confirm/prompt: dịch nếu có trong từ điển */
  function tMsg(s) {
    if (L.mode === 'vi' || typeof s !== 'string') return s;
    var w = lookup(s); if (w != null) return L.mode === 'bi' ? w + '\n\n' + s : w;
    var lines = s.split('\n'), ch = false;
    lines = lines.map(function (x) { var y = lookup(x); if (y != null) { ch = true; return y; } return x; });
    return ch ? lines.join('\n') : s;
  }
  ['alert', 'confirm', 'prompt'].forEach(function (k) { var f = window[k]; if (typeof f !== 'function') return; window[k] = function (msg) { var a = Array.prototype.slice.call(arguments); a[0] = tMsg(msg); return f.apply(window, a); }; });

  /* công tắc ngôn ngữ nổi (ẩn trong phòng thi để không che phiếu OMR) */
  function switcher() {
    if (document.querySelector('.u-lang')) return; // trang đã có công tắc riêng
    var box = document.createElement('div');
    box.className = 'edu-langsw'; box.setAttribute('role', 'group'); box.setAttribute('aria-label', 'Ngôn ngữ / Language'); box.setAttribute('data-no-i18n', '');
    box.innerHTML = '<button type="button" data-l="vi">VI</button><button type="button" data-l="en">EN</button><button type="button" data-l="bi">VI+EN</button>';
    box.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) L.set(b.dataset.l); });
    document.body.appendChild(box);
    paint();
    var M = window.EduMotion; if (M && M.onExam) M.onExam(function (on) { box.hidden = !!on; });
  }
  function paint() { document.querySelectorAll('.edu-langsw button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.l === L.mode); }); }

  L.onChange(function () { apply(); paint(); });
  function init() { switcher(); if (L.mode !== 'vi') apply(); startObs(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  window.EduSiteLang = { lookup: lookup, apply: apply, get size() { return Object.keys(D).length; } };
})();
