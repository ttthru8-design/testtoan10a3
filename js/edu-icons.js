/* =====================================================================
   Heliora — Bộ biểu tượng "Studio đêm" (v11)
   Vẽ tay bằng SVG, lưới 24px, nét 1.7px bo tròn, mỗi icon có MỘT điểm nhấn
   màu (lớp .ac, tô bằng --acc). Không dùng thư viện ngoài.
   - <i class="edi" data-edi="library"></i>  → tự thay bằng SVG
   - Các <i data-lucide="..."> của tính năng chính cũng được đổi sang bộ này
   API giữ nguyên như bản trước: window.EduIcons = { svg, run, names }
   ===================================================================== */
(function () {
  'use strict';
  // Màu điểm nhấn của từng icon (trên nền tối)
  var ACC = {
    library: '#7dd3fc', arena: '#f472b6', klass: '#5eead4', review: '#fbbf24', key: '#fbbf24', teacher: '#5eead4',
    chart: '#818cf8', bolt: '#fbbf24', handbook: '#7dd3fc', rocket: '#f472b6', note: '#f472b6', geometry: '#5eead4',
    calc: '#818cf8', omr: '#7dd3fc', target: '#fb7185', cloud: '#7dd3fc', search: '#7dd3fc', math: '#60a5fa',
    physics: '#a78bfa', chemistry: '#5eead4', biology: '#86efac', english: '#2dd4bf', literature: '#fb7185', history: '#818cf8', grid: '#a78bfa', music: '#f472b6',
    moon: '#fde68a', gear: '#94a3b8', trophy: '#fbbf24', sparkle: '#fde68a', play: '#5eead4', users: '#7dd3fc',
    clock: '#fbbf24', dice: '#f472b6', home: '#818cf8', award: '#fbbf24', lab: '#5eead4', pencil: '#fbbf24'
  };
  // Hình vẽ: nét dùng currentColor (đặt ở thẻ svg), .ac = điểm nhấn
  var D = {
    library:  '<path d="M4 19V5.5A1.5 1.5 0 0 1 5.5 4H9v15H5.5A1.5 1.5 0 0 0 4 20.5"/><path d="M9 4h3.5v15H9"/><path d="m14.2 5.2 3.3-.9 3 11.6-3.3.9z"/><circle class="ac" cx="10.75" cy="8" r="1.1"/>',
    arena:    '<path d="M5 19 15.5 8.5"/><path d="M14 5h5v5"/><path d="M19 19 8.5 8.5"/><path d="M10 5H5v5"/><path d="m4 20 2-2M20 20l-2-2"/><circle class="ac" cx="12" cy="12" r="1.3"/>',
    klass:    '<rect x="3.5" y="4.5" width="17" height="11" rx="2"/><path d="M8 20h8M12 15.5V20"/><path d="m8 11 2.5-2.5L13 11l3-3"/><circle class="ac" cx="16" cy="8" r="1.2"/>',
    review:   '<path d="M6 3.5h9l3 3V20.5H6z"/><path d="M15 3.5v3h3"/><path d="m9 12 2 2 4-4.5"/><path d="M9 17.5h6"/><circle class="ac" cx="17.5" cy="17.5" r="1.2"/>',
    key:      '<circle cx="8" cy="14" r="4"/><path d="m11 11 8.5-8.5M16 6l2.5 2.5M14 8l2 2"/><circle class="ac" cx="8" cy="14" r="1.3"/>',
    teacher:  '<circle cx="9" cy="7.5" r="3"/><path d="M3.5 20a5.5 5.5 0 0 1 11 0"/><path d="M15 4.5h5.5v8H15"/><path d="m14 15 3-3"/><circle class="ac" cx="17.75" cy="8.5" r="1.1"/>',
    chart:    '<path d="M4 4v16h16"/><path d="M8 16v-4M12 16V8M16 16v-6"/><circle class="ac" cx="16" cy="6.5" r="1.3"/>',
    bolt:     '<path d="M13.5 3 5.5 13.5H12L10.5 21l8-10.5H12z"/><circle class="ac" cx="12" cy="13.5" r="1"/>',
    handbook: '<path d="M12 6.5C10 5 7 4.5 4 5v13.5c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5V5c-3-.5-6 0-8 1.5z"/><path d="M12 6.5V20"/><circle class="ac" cx="16.5" cy="9.5" r="1.1"/>',
    rocket:   '<path d="M12 3c3.5 2 5 5.5 5 9.5L14.5 15h-5L7 12.5C7 8.5 8.5 5 12 3z"/><path d="M9.5 15 8 19l2-.5M14.5 15 16 19l-2-.5"/><path d="M12 15v3.5"/><circle class="ac" cx="12" cy="9.5" r="1.6"/>',
    note:     '<rect x="4.5" y="3.5" width="13" height="17" rx="2"/><path d="M8 8h6M8 12h4"/><path d="m14 19 5.5-5.5 1.5 1.5-5.5 5.5H14z"/><circle class="ac" cx="8" cy="16" r="1.1"/>',
    geometry: '<path d="M12 3.5 4 19.5h16z"/><path d="M12 3.5v16"/><path d="M8.5 19.5a3.5 3.5 0 0 1 3.5-3.5"/><circle class="ac" cx="12" cy="3.5" r="1.4"/>',
    calc:     '<rect x="5" y="3" width="14" height="18" rx="2.5"/><rect x="8" y="6" width="8" height="3.5" rx=".8"/><path d="M8.5 13h.01M12 13h.01M15.5 13h.01M8.5 16.5h.01M12 16.5h.01"/><circle class="ac" cx="15.5" cy="16.5" r="1.2"/>',
    omr:      '<rect x="4" y="3.5" width="16" height="17" rx="2"/><circle cx="8.5" cy="8.5" r="1.4"/><circle cx="12.5" cy="8.5" r="1.4"/><circle cx="8.5" cy="13" r="1.4"/><circle cx="16.5" cy="13" r="1.4"/><path d="M8 17.5h8"/><circle class="ac" cx="16.5" cy="8.5" r="1.4"/>',
    target:   '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><path d="m12 12 7-7M16 5h3v3"/><circle class="ac" cx="12" cy="12" r="1.4"/>',
    cloud:    '<path d="M7 18.5a4.5 4.5 0 0 1-.6-9 6 6 0 0 1 11.5 1.5A3.75 3.75 0 0 1 17.5 18.5z"/><path d="M12 15.5V11M10 13l2-2 2 2"/><circle class="ac" cx="12" cy="15.6" r=".9"/>',
    search:   '<circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5"/><circle class="ac" cx="10.5" cy="10.5" r="1.5"/>',
    math:     '<path d="M4 6.5h6M7 3.5v6"/><path d="M14 6.5h6"/><path d="m4.5 14.5 5 5M9.5 14.5l-5 5"/><path d="M14 15h6M14 19h6"/><circle class="ac" cx="17" cy="9.5" r="1"/>',
    physics:  '<ellipse cx="12" cy="12" rx="9" ry="3.6"/><ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)"/><circle class="ac" cx="12" cy="12" r="1.6"/>',
    chemistry: '<path d="M9.5 3.5h5M10.5 3.5v5.5l-5 9a1.5 1.5 0 0 0 1.3 2.5h10.4a1.5 1.5 0 0 0 1.3-2.5l-5-9V3.5"/><path d="M7.5 15h9"/><circle class="ac" cx="13" cy="17.5" r="1.1"/>',
    biology:  '<path d="M7 2c0 5.2 10 6 10 10S7 16.8 7 22M17 2c0 5.2-10 6-10 10s10 4.8 10 10"/><path d="M7.8 4.6h8.4M7.8 19.4h8.4M7.5 10.6h9M7.5 13.4h9"/><circle class="ac" cx="12" cy="12" r="1.3"/>',
    english:  '<path d="M4.5 5.5h11a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H10l-4 3.5v-3.5H4.5z"/><path d="m8 13 2-5 2 5M8.6 11.5h2.8"/><path d="M19.5 9.5v8l-2-1.5"/><circle class="ac" cx="15" cy="9" r="1"/>',
    literature: '<path d="M19.5 4.5c-6 0-11 4.5-12 11.5"/><path d="M19.5 4.5c0 6-4 10.5-10 11.5"/><path d="M4.5 19.5l3-3.5"/><path d="M11 11l3-3"/><circle class="ac" cx="19.5" cy="4.5" r="1.3"/>',
    history:  '<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v3.5h3.5"/><path d="M12 8v4l3 2"/><circle class="ac" cx="12" cy="12" r="1.1"/>',
    grid:     '<rect x="4" y="4" width="6.5" height="6.5" rx="1.6"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.6"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.6"/><rect class="ac" x="13.5" y="13.5" width="6.5" height="6.5" rx="1.6"/>',
    music:    '<path d="M9 18V5.5l11-2V16"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/><circle class="ac" cx="14.5" cy="7.5" r="1"/>',
    moon:     '<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/><circle class="ac" cx="17" cy="6" r="1.1"/>',
    gear:     '<circle cx="12" cy="12" r="3"/><path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M5.6 18.4l1.8-1.8M16.6 7.4l1.8-1.8"/><circle class="ac" cx="12" cy="12" r="1"/>',
    trophy:   '<path d="M7.5 4h9v5a4.5 4.5 0 0 1-9 0z"/><path d="M7.5 6H4.5a3 3 0 0 0 3 4M16.5 6h3a3 3 0 0 1-3 4"/><path d="M12 13.5V17M8.5 20h7M9.5 17h5"/><circle class="ac" cx="12" cy="8" r="1.2"/>',
    sparkle:  '<path d="M12 3.5 13.8 10 20.5 12 13.8 14 12 20.5 10.2 14 3.5 12 10.2 10z"/><circle class="ac" cx="18.5" cy="5.5" r="1.1"/>',
    play:     '<circle cx="12" cy="12" r="8.5"/><path d="m10 8.5 5.5 3.5-5.5 3.5z"/><circle class="ac" cx="17.5" cy="6.5" r="1"/>',
    users:    '<circle cx="9" cy="8" r="3"/><path d="M3.5 19.5a5.5 5.5 0 0 1 11 0"/><path d="M15 5.2a3 3 0 0 1 0 5.6M17 14.3a5.5 5.5 0 0 1 3.5 5.2"/><circle class="ac" cx="9" cy="8" r="1"/>',
    clock:    '<circle cx="12" cy="13" r="7.5"/><path d="M12 9.5V13l2.5 1.5"/><path d="M9.5 3h5M12 3v2.5"/><circle class="ac" cx="12" cy="13" r="1"/>',
    dice:     '<rect x="4" y="4" width="16" height="16" rx="3.5"/><path d="M8.5 8.5h.01M15.5 15.5h.01M15.5 8.5h.01M8.5 15.5h.01"/><circle class="ac" cx="12" cy="12" r="1.4"/>',
    home:     '<path d="m4 11 8-6.5 8 6.5"/><path d="M6 9.5V19.5h12V9.5"/><path d="M10 19.5v-5h4v5"/><circle class="ac" cx="12" cy="10.5" r="1.1"/>',
    award:    '<circle cx="12" cy="9" r="5.5"/><path d="m8.5 13.5-1.5 7 5-2.5 5 2.5-1.5-7"/><circle class="ac" cx="12" cy="9" r="1.6"/>',
    lab:      '<path d="M9.5 3.5h5M10.5 3.5v5.5l-5 9a1.5 1.5 0 0 0 1.3 2.5h10.4a1.5 1.5 0 0 0 1.3-2.5l-5-9V3.5"/><path d="M7.5 15h9"/><circle class="ac" cx="13" cy="17.5" r="1.1"/>',
    pencil:   '<path d="m15 4.5 4.5 4.5L9 19.5H4.5V15z"/><path d="m13 6.5 4.5 4.5"/><circle class="ac" cx="6.5" cy="17.5" r="1"/>'
  };
  var LUCIDE = {
    'calculator': 'calc', 'notebook-pen': 'note', 'compass': 'geometry', 'atom': 'physics', 'zap': 'bolt',
    'book-open': 'handbook', 'trophy': 'trophy', 'history': 'history', 'users': 'users', 'layout-grid': 'grid',
    'sparkles': 'sparkle', 'book-marked': 'library', 'award': 'award', 'dice-5': 'dice', 'feather': 'literature',
    'home': 'home', 'settings': 'gear', 'clock': 'clock', 'moon': 'moon', 'search': 'search', 'folder-open': 'review'
  };
  var SUBJECT_TAB = { subjectTabMath: 'math', subjectTabPhysics: 'physics', subjectTabChemistry: 'chemistry', subjectTabBiology: 'biology', subjectTabEnglish: 'english', subjectTabLiterature: 'literature' };

  function svg(name, cls) {
    return '<svg class="edi-svg ' + (cls || '') + '" data-edi-name="' + name + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="--acc:' + (ACC[name] || '#a78bfa') + '">' + (D[name] || '') + '</svg>';
  }
  function wrap(el, n, extra) {
    var w = document.createElement('span');
    w.className = 'edi-wrap ' + extra;
    w.innerHTML = svg(n);
    el.parentNode.replaceChild(w, el);
  }
  function fill(root) {
    var list = root.querySelectorAll ? root.querySelectorAll('i.edi[data-edi]') : [];
    for (var i = 0; i < list.length; i++) {
      var el = list[i], n = el.getAttribute('data-edi');
      if (D[n]) wrap(el, n, el.className.replace(/\bedi\b/, '').trim());
    }
  }
  function swapLucide(root) {
    var list = root.querySelectorAll ? root.querySelectorAll('i[data-lucide]') : [];
    for (var i = 0; i < list.length; i++) {
      var el = list[i], name = el.getAttribute('data-lucide');
      var tab = el.closest && el.closest('.subject-tab-btn');
      var n = (tab && SUBJECT_TAB[tab.id]) || LUCIDE[name];
      if (!n || el.hasAttribute('data-edi-keep')) continue;
      wrap(el, n, 'edi-from-lucide ' + (el.getAttribute('class') || ''));
    }
  }
  function run(root) { try { root = root || document; fill(root); swapLucide(root); } catch (e) { /* không làm hỏng trang */ } }

  // Bọc lucide.createIcons: mỗi lần app vẽ lại icon, đổi icon tính năng trước
  function hookLucide() {
    var L = window.lucide;
    if (!L || L.__ediHooked || typeof L.createIcons !== 'function') return false;
    var orig = L.createIcons.bind(L);
    L.createIcons = function (opts) { run(opts && opts.root ? opts.root : document); return orig(opts); };
    L.__ediHooked = true;
    return true;
  }
  if (!hookLucide()) {
    var tries = 0, t = setInterval(function () { if (hookLucide() || ++tries > 80) clearInterval(t); }, 50);
  }
  // CSS tối thiểu để icon đúng kích thước ở mọi trang
  if (!document.getElementById('ediCss')) {
    var st = document.createElement('style'); st.id = 'ediCss';
    st.textContent = '.edi-wrap{display:inline-flex;align-items:center;justify-content:center;width:1.15em;height:1.15em;vertical-align:-.2em;line-height:0;flex-shrink:0}' +
      '.edi-svg{width:100%;height:100%;overflow:visible}' +
      '.edi-svg .ac{fill:var(--acc);stroke:none}';
    (document.head || document.documentElement).appendChild(st);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { run(document); });
  else run(document);

  window.EduIcons = { svg: svg, run: run, names: Object.keys(D) };
})();
