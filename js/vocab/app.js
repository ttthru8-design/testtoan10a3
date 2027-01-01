/* STEM Vocabulary Universe — tra cứu, thẻ ghi nhớ (hộp Leitner, lặp lại ngắt quãng), sổ từ.
   Dữ liệu học tập chỉ lưu trên trình duyệt (localStorage edu_vocab_v1). */
(function () {
  'use strict';
  var V = window.VocabTerms, L = EduLang.L, esc = EduLang.esc, $ = function (id) { return document.getElementById(id); };
  var KEY = 'edu_vocab_v1', DAY = 86400000, GAP = [0, 0, 1, 3, 7, 14]; // hộp 1..5 → số ngày tới lần ôn sau
  var SUBJ = { all: { vi: 'Tất cả', en: 'All' }, math: { vi: 'Toán', en: 'Math' }, physics: { vi: 'Vật lí', en: 'Physics' }, chemistry: { vi: 'Hoá học', en: 'Chemistry' }, biology: { vi: 'Sinh học', en: 'Biology' } };
  var COL = { math: 'var(--u-orange)', physics: 'var(--u-cyan)', chemistry: 'var(--u-chemistry)', biology: 'var(--u-biology)' };
  var TX = {
    home: { vi: 'Trang chủ', en: 'Home' }, sims: { vi: 'Mô phỏng', en: 'Simulations' }, bimath: { vi: 'Toán song ngữ', en: 'Bilingual Math' }, vocab: { vi: 'Từ vựng STEM', en: 'STEM Vocabulary' },
    h1: { vi: 'Từ vựng STEM', en: 'STEM Vocabulary' },
    lead: { vi: 'Thuật ngữ tiếng Anh của Toán, Lí, Hoá, Sinh lớp 10 — mỗi từ có nghĩa tiếng Việt, định nghĩa hai ngữ, ví dụ và mô phỏng liên quan. Lưu từ vào sổ rồi ôn bằng thẻ ghi nhớ lặp lại ngắt quãng.', en: 'English terms for Grade 10 Maths, Physics, Chemistry and Biology — each with its Vietnamese meaning, a bilingual definition, an example and a related simulation. Save words to your notebook and review them with spaced-repetition flashcards.' },
    t_browse: { vi: 'Tra cứu', en: 'Browse' }, t_cards: { vi: 'Thẻ ghi nhớ', en: 'Flashcards' }, t_nb: { vi: 'Sổ từ', en: 'Notebook' },
    search: { vi: 'Tìm từ tiếng Anh hoặc tiếng Việt…', en: 'Search English or Vietnamese…' }, terms: { vi: 'thuật ngữ', en: 'terms' },
    save: { vi: '+ Lưu vào sổ', en: '+ Save' }, saved: { vi: '✓ Trong sổ', en: '✓ Saved' }, remove: { vi: 'Bỏ khỏi sổ', en: 'Remove' }, sim: { vi: 'Mô phỏng', en: 'Simulation' }, say: { vi: 'Nghe', en: 'Listen' }, ex: { vi: 'Ví dụ', en: 'Example' },
    nbEmpty: { vi: 'Sổ từ trống. Bấm "+ Lưu vào sổ" ở tab Tra cứu hoặc ở câu hỏi Toán song ngữ.', en: 'Your notebook is empty. Use "+ Save" in Browse or in Bilingual Math questions.' },
    due: { vi: 'Đến hạn ôn hôm nay', en: 'Due today' }, noneDue: { vi: 'Không có thẻ nào đến hạn. Thêm từ vào sổ hoặc quay lại sau.', en: 'No cards are due. Add words to your notebook or come back later.' },
    flip: { vi: 'Bấm thẻ để lật', en: 'Tap the card to flip' }, again: { vi: 'Chưa nhớ', en: 'Again' }, good: { vi: 'Nhớ', en: 'Got it' }, easy: { vi: 'Rất dễ', en: 'Easy' },
    box: { vi: 'Hộp', en: 'Box' }, front: { vi: 'Mặt trước', en: 'Front' }, enFirst: { vi: 'Tiếng Anh → nghĩa', en: 'English → meaning' }, viFirst: { vi: 'Tiếng Việt → tiếng Anh', en: 'Vietnamese → English' },
    leit: { vi: 'Hộp Leitner: nhớ → lên hộp trên (ôn thưa dần: 1, 3, 7, 14 ngày); chưa nhớ → về hộp 1 (ôn lại ngay).', en: 'Leitner boxes: remembered → move up (reviews spread out: 1, 3, 7, 14 days); forgotten → back to box 1 (review again now).' },
    foot: { vi: 'Định nghĩa do Heliora biên soạn cho học sinh lớp 10. Phát âm dùng giọng đọc có sẵn của trình duyệt.', en: 'Definitions written by Heliora for Grade 10 students. Pronunciation uses your browser’s built-in voice.' }
  };
  function T(k, h) { return L(TX[k], h); }
  function load() { try { var s = JSON.parse(localStorage.getItem(KEY)); if (s) { s.nb = s.nb || {}; s.box = s.box || {}; return s; } } catch (e) { } return { nb: {}, box: {} }; }
  function save(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { } }
  var tab = 'browse', q = '', subj = 'all', face = 'en', card = null, flipped = false;

  function shell() {
    document.querySelectorAll('[data-i]').forEach(function (el) { if (TX[el.dataset.i]) el.innerHTML = T(el.dataset.i, true); });
    document.querySelectorAll('.u-lang button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.l === EduLang.mode); });
    var s = load(), due = dueList(s).length;
    $('vcTabs').innerHTML = ['browse', 'cards', 'nb'].map(function (t) { return '<button role="tab" data-tab="' + t + '" aria-selected="' + (tab === t) + '">' + T('t_' + t) + (t === 'cards' && due ? ' <em>' + due + '</em>' : t === 'nb' ? ' <em>' + Object.keys(s.nb).length + '</em>' : '') + '</button>'; }).join('');
    render();
  }
  function render() { if (tab === 'browse') return browse(); if (tab === 'cards') return cards(); notebook(); }
  function def(t) { var m = EduLang.mode; return m === 'en' ? esc(t.def.en) : m === 'bi' ? esc(t.def.en) + '<span class="bi-vi">' + esc(t.def.vi) + '</span>' : esc(t.def.vi); }
  function cardHTML(t, s) {
    return '<article class="vc-card" id="' + t.id + '" style="--c:' + COL[t.subject] + '"><h3>' + esc(t.en) + '</h3><div class="vi">' + esc(t.vi) + '</div><p>' + def(t) + '</p>' + (t.ex ? '<p class="ex">' + T('ex') + ': ' + esc(t.ex) + '</p>' : '') +
      '<div class="vc-act">' + (s.nb[t.id] ? '<button class="sat-mini" data-rm="' + t.id + '">' + T('saved') + '</button>' : '<button class="sat-mini" data-save="' + t.id + '">' + T('save') + '</button>') + ('speechSynthesis' in window ? '<button class="sat-mini" data-say="' + t.id + '">🔊 ' + T('say') + '</button>' : '') + (t.sim ? '<a class="sat-mini" href="mo-phong.html#sim=' + t.sim + '">▶ ' + T('sim') + '</a>' : '') + '</div></article>';
  }
  var lim = 24; // mở trang chỉ dựng 24 thẻ đầu, tìm kiếm vẫn quét đủ
  function browse() {
    var s = load(), low = q.toLowerCase().trim();
    var list = V.list.filter(function (t) { return (subj === 'all' || t.subject === subj) && (!low || t.en.toLowerCase().indexOf(low) >= 0 || t.vi.toLowerCase().indexOf(low) >= 0); });
    var el = $('vcPanel'), keep = document.activeElement && document.activeElement.id === 'vcQ';
    el.innerHTML = '<div class="vc-tools"><input type="search" id="vcQ" placeholder="' + esc(T('search')) + '" aria-label="' + esc(T('search')) + '" value="' + esc(q) + '"><div class="sk-modes" role="tablist">' + Object.keys(SUBJ).map(function (k) { return '<button role="tab" data-subj="' + k + '" aria-selected="' + (subj === k) + '">' + L(SUBJ[k]) + '</button>'; }).join('') + '</div><span class="sat-meta">' + list.length + ' ' + T('terms') + '</span></div><div class="vc-grid">' + list.slice(0, lim).map(function (t) { return cardHTML(t, s); }).join('') + '</div>' + (list.length > lim ? '<p class="ui-more"><button type="button" class="b2" id="vcMore">' + L({ vi: 'Xem thêm ' + (list.length - lim) + ' từ', en: 'Show ' + (list.length - lim) + ' more terms' }) + '</button></p>' : '');
    if ($('vcMore')) $('vcMore').onclick = function () { var at = lim; lim = 9999; browse(); var c = el.querySelectorAll('.vc-card')[at], b = c && c.querySelector('button'); if (b) b.focus(); };
    if (keep) { var i = $('vcQ'); i.focus(); i.setSelectionRange(q.length, q.length); }
  }
  function dueList(s) { var now = Date.now(); return Object.keys(s.nb).filter(function (id) { var b = s.box[id]; return V.get(id) && (!b || b.due <= now); }); }
  function cards() {
    var s = load(), due = dueList(s), el = $('vcPanel');
    var boxes = [1, 2, 3, 4, 5].map(function (b) { return '<span>' + T('box') + ' ' + b + ': ' + Object.keys(s.nb).filter(function (id) { return (s.box[id] || { b: 1 }).b === b; }).length + '</span>'; }).join('');
    var head = '<div class="vc-tools" style="justify-content:center"><span class="sat-meta">' + T('front') + ':</span><div class="sk-modes"><button data-face="en" aria-selected="' + (face === 'en') + '">' + T('enFirst') + '</button><button data-face="vi" aria-selected="' + (face === 'vi') + '">' + T('viFirst') + '</button></div></div><div class="vc-boxes">' + boxes + '</div><p class="sat-note" style="text-align:center">' + T('leit') + '</p>';
    if (!due.length) { card = null; el.innerHTML = '<div class="vc-fc">' + head + '<p>' + T('noneDue') + '</p></div>'; return; }
    if (!card || due.indexOf(card) < 0) { card = due[0]; flipped = false; }
    var t = V.get(card), front = face === 'en' ? '<b>' + esc(t.en) + '</b>' : '<b>' + esc(t.vi) + '</b>', back = face === 'en' ? '<div><b>' + esc(t.vi) + '</b><p>' + def(t) + '</p></div>' : '<div><b>' + esc(t.en) + '</b><p>' + def(t) + '</p></div>';
    el.innerHTML = '<div class="vc-fc">' + head + '<p class="sat-meta">' + T('due') + ': ' + due.length + '</p><div class="vc-face" id="vcFace" role="button" tabindex="0" aria-label="' + esc(T('flip')) + '">' + (flipped ? back : front) + '</div>' + (flipped ? '<div class="vc-rate"><button class="sat-btn" data-rate="0">' + T('again') + '</button><button class="sat-btn" data-rate="1">' + T('good') + '</button><button class="sat-btn" data-rate="2">' + T('easy') + '</button></div>' : '<p class="sat-note">' + T('flip') + '</p>') + '</div>';
  }
  function rate(r) {
    var s = load(), b = s.box[card] || { b: 1, due: 0 };
    b.b = r === 0 ? 1 : Math.min(5, b.b + r); b.due = Date.now() + GAP[b.b] * DAY; if (r === 0) b.due = Date.now() + 60000;
    s.box[card] = b; save(s); card = null; flipped = false; shell();
  }
  function notebook() {
    var s = load(), ids = Object.keys(s.nb).sort(function (a, b) { return s.nb[b] - s.nb[a]; }).filter(function (id) { return V.get(id); });
    $('vcPanel').innerHTML = ids.length ? '<div class="vc-grid">' + ids.map(function (id) { return cardHTML(V.get(id), s); }).join('') + '</div>' : '<div class="sat-card"><p>' + T('nbEmpty') + '</p></div>';
  }
  function say(id) { var t = V.get(id); if (!t || !window.speechSynthesis) return; var u = new SpeechSynthesisUtterance(t.en.replace(/\(.*\)/, '')); u.lang = 'en-US'; speechSynthesis.cancel(); speechSynthesis.speak(u); }

  document.addEventListener('input', function (e) { if (e.target.id === 'vcQ') { q = e.target.value; browse(); } });
  document.addEventListener('click', function (e) {
    var b = e.target.closest('button,a,#vcFace'); if (!b) return;
    if (b.matches('.u-lang button')) return EduLang.set(b.dataset.l);
    if (b.dataset.tab) { tab = b.dataset.tab; return shell(); }
    if (b.dataset.subj) { subj = b.dataset.subj; return browse(); }
    if (b.dataset.face) { face = b.dataset.face; flipped = false; return cards(); }
    if (b.dataset.save) { var s = load(); s.nb[b.dataset.save] = Date.now(); if (!s.box[b.dataset.save]) s.box[b.dataset.save] = { b: 1, due: Date.now() }; save(s); return shell(); }
    if (b.dataset.rm) { var s2 = load(); delete s2.nb[b.dataset.rm]; delete s2.box[b.dataset.rm]; save(s2); return shell(); }
    if (b.dataset.say) return say(b.dataset.say);
    if (b.id === 'vcFace') { flipped = !flipped; return cards(); }
    if (b.dataset.rate != null) return rate(+b.dataset.rate);
  });
  document.addEventListener('keydown', function (e) { if (e.target.id === 'vcFace' && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); flipped = !flipped; cards(); } });
  EduLang.onChange(shell);
  shell();
  function focusHash() { var id = decodeURIComponent(location.hash.slice(1)); if (!id || !V.get(id)) return; tab = 'browse'; q = ''; subj = 'all'; lim = 9999; shell(); var el = document.getElementById(id); if (el) { el.classList.add('hl'); el.scrollIntoView({ block: 'center' }); } }
  window.addEventListener('hashchange', focusHash); focusHash();
})();
