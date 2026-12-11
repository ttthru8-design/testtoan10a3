/* =====================================================================
   EduStudio 10 — Content localization (VI · EN · Song ngữ / Bilingual)
   - Nội dung là đối tượng {vi, en} viết tay (KHÔNG dịch máy realtime).
   - Chế độ 'bi': tiếng Anh là chính, nghĩa tiếng Việt hiện kèm (bật/tắt được).
   - Glossary: thuật ngữ khoa học EN ↔ VI dùng chung cho mọi module.
   ===================================================================== */
(function () {
  'use strict';
  var KEY = 'edu_lang';
  var mode = 'vi';
  try { mode = localStorage.getItem(KEY) || 'vi'; } catch (e) { }
  if (['vi', 'en', 'bi'].indexOf(mode) < 0) mode = 'vi';
  var subs = [];

  var UI = {
    universe: { vi: 'Vũ trụ Mô phỏng', en: 'Simulation Universe' },
    search: { vi: 'Tìm mô phỏng…', en: 'Search simulations…' },
    all: { vi: 'Tất cả', en: 'All' },
    math: { vi: 'Toán', en: 'Math' }, physics: { vi: 'Vật Lí', en: 'Physics' }, chemistry: { vi: 'Hóa học', en: 'Chemistry' }, biology: { vi: 'Sinh học', en: 'Biology' },
    open: { vi: 'Mở', en: 'Open' }, back: { vi: '← Danh sách', en: '← All simulations' },
    play: { vi: 'Chạy', en: 'Play' }, pause: { vi: 'Dừng', en: 'Pause' }, step: { vi: 'Từng bước', en: 'Step' }, reset: { vi: 'Đặt lại', en: 'Reset' },
    controls: { vi: 'Tham số', en: 'Parameters' }, measures: { vi: 'Số đo trực tiếp', en: 'Live measurements' }, graph: { vi: 'Đồ thị', en: 'Graph' },
    formula: { vi: 'Công thức', en: 'Formulas' }, explain: { vi: 'Giải thích khoa học', en: 'Scientific explanation' },
    assumptions: { vi: 'Giả thiết & giới hạn mô hình', en: 'Model assumptions & limits' },
    explore: { vi: 'Khám phá', en: 'Explore' }, guided: { vi: 'Thí nghiệm có hướng dẫn', en: 'Guided experiment' }, challenge: { vi: 'Thử thách', en: 'Challenge' },
    check: { vi: 'Kiểm tra', en: 'Check' }, correct: { vi: 'Chính xác!', en: 'Correct!' }, wrong: { vi: 'Chưa đúng — thử lại.', en: 'Not yet — try again.' },
    hint: { vi: 'Gợi ý', en: 'Hint' }, next: { vi: 'Bước tiếp', en: 'Next step' }, prev: { vi: 'Bước trước', en: 'Previous' },
    objectives: { vi: 'Mục tiêu học tập', en: 'Learning objectives' }, difficulty: { vi: 'Độ khó', en: 'Difficulty' },
    done: { vi: 'Đã hoàn thành thử thách', en: 'Challenge completed' }, visited: { vi: 'Đã mở', en: 'Opened' },
    existing: { vi: 'Lab có sẵn trong Học tập Vật Lí', en: 'Existing lab in Physics Learning' },
    paths: { vi: 'Lộ trình học', en: 'Learning paths' }, progress: { vi: 'Tiến độ', en: 'Progress' },
    lang: { vi: 'Ngôn ngữ', en: 'Language' }, showVi: { vi: 'Hiện nghĩa tiếng Việt', en: 'Show Vietnamese meaning' },
    vocab: { vi: 'Thuật ngữ trong bài', en: 'Key vocabulary' }, illustrative: { vi: 'Mô hình minh họa', en: 'Illustrative model' }
  };

  // Thuật ngữ khoa học (đã kiểm tra) — dùng cho chế độ song ngữ và vocabulary breakdown
  var GLOSSARY = {
    'vector': 'vectơ', 'magnitude': 'độ lớn', 'direction': 'hướng', 'dot product': 'tích vô hướng', 'component': 'thành phần',
    'parabola': 'parabol', 'vertex': 'đỉnh', 'axis of symmetry': 'trục đối xứng', 'discriminant': 'biệt thức (Δ)', 'root': 'nghiệm', 'coefficient': 'hệ số',
    'probability': 'xác suất', 'relative frequency': 'tần suất', 'sample space': 'không gian mẫu', 'event': 'biến cố',
    'pendulum': 'con lắc', 'period': 'chu kì', 'amplitude': 'biên độ', 'kinetic energy': 'động năng', 'potential energy': 'thế năng', 'mechanical energy': 'cơ năng',
    'momentum': 'động lượng', 'elastic collision': 'va chạm đàn hồi', 'inelastic collision': 'va chạm mềm', 'coefficient of restitution': 'hệ số phục hồi',
    'atomic number': 'số hiệu nguyên tử', 'mass number': 'số khối', 'proton': 'proton', 'neutron': 'nơtron', 'electron': 'electron', 'electron shell': 'lớp electron', 'valence electron': 'electron hóa trị', 'isotope': 'đồng vị',
    'reactant': 'chất tham gia', 'product': 'sản phẩm', 'law of conservation of mass': 'định luật bảo toàn khối lượng', 'balanced equation': 'phương trình đã cân bằng',
    'allele': 'alen', 'dominant': 'trội', 'recessive': 'lặn', 'genotype': 'kiểu gen', 'phenotype': 'kiểu hình', 'homozygous': 'đồng hợp', 'heterozygous': 'dị hợp', 'gamete': 'giao tử', 'Punnett square': 'bảng Punnett'
  };

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  // L(obj): chọn văn bản theo chế độ. html=true → trả HTML (bilingual có lớp phụ tiếng Việt)
  function L(o, html) {
    if (o == null) return '';
    if (typeof o === 'string') return o;
    if (mode === 'vi') return o.vi != null ? o.vi : o.en;
    if (mode === 'en' || !html) return o.en != null ? o.en : o.vi;
    if (o.vi == null || o.vi === o.en) return o.en;
    return o.en + '<span class="bi-vi" lang="vi">' + o.vi + '</span>';
  }
  function t(key, html) { return L(UI[key] || { vi: key, en: key }, html); }
  function set(m) {
    if (['vi', 'en', 'bi'].indexOf(m) < 0 || m === mode) return;
    mode = m; try { localStorage.setItem(KEY, m); } catch (e) { }
    document.documentElement.setAttribute('data-lang', m);
    document.documentElement.lang = m === 'vi' ? 'vi' : 'en';
    subs.forEach(function (f) { try { f(m); } catch (e) { } });
  }
  // gạch chân thuật ngữ có trong glossary (chỉ ở chế độ en / bi) → hover/tap hiện nghĩa
  function annotate(html) {
    if (mode === 'vi') return html;
    var keys = Object.keys(GLOSSARY).sort(function (a, b) { return b.length - a.length; });
    var re = new RegExp('\\b(' + keys.map(function (k) { return k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }).join('|') + ')\\b', 'gi');
    return html.replace(/(<[^>]+>)|([^<]+)/g, function (m, tag, text) {
      if (tag) return tag;
      return text.replace(re, function (w) { var vi = GLOSSARY[w.toLowerCase()] || GLOSSARY[w]; return vi ? '<dfn class="gl" title="' + esc(vi) + '" data-vi="' + esc(vi) + '">' + w + '</dfn>' : w; });
    });
  }
  function termsIn(text) {
    var out = [], low = String(text).toLowerCase();
    Object.keys(GLOSSARY).forEach(function (k) { if (low.indexOf(k.toLowerCase()) >= 0) out.push([k, GLOSSARY[k]]); });
    return out;
  }
  document.documentElement.setAttribute('data-lang', mode);
  window.EduLang = { get mode() { return mode; }, set: set, L: L, t: t, onChange: function (f) { subs.push(f); }, annotate: annotate, termsIn: termsIn, GLOSSARY: GLOSSARY, esc: esc };
})();
