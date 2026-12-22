/* =====================================================================
   Heliora — "Studio đêm" (v11): chuyển động có chủ đích
   - Khối 3D "hành tinh môn học" ở phần đầu (đổi kí hiệu theo môn)
   - Con trượt của thanh chọn môn (lò xo)
   - Viền sáng của thẻ đi theo con trỏ
   - Các khối hiện dần khi cuộn tới
   Chỉ đọc/ghi lớp giao diện, không đụng logic của app.js.
   ===================================================================== */
(function () {
  'use strict';
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var GLYPH = {
    math: ['∑', ['π', '√x', '∫']],
    physics: ['⚛', ['F', 'λ', 'Ω']],
    english: ['Aa', ['“', 'ab', '?']],
    literature: ['¶', ['❝', '✎', '§']]
  };
  function subj() { return document.body.getAttribute('data-subject') || 'math'; }

  // --- Khối 3D ---
  function setupOrb() {
    var hero = document.getElementById('lobbyBannerWrapper');
    if (!hero || hero.querySelector('.sn-orb')) return;
    var orb = document.createElement('div');
    orb.className = 'sn-orb'; orb.setAttribute('aria-hidden', 'true');
    orb.innerHTML = '<div class="ring r2"><i></i></div><div class="core"><span></span></div><div class="ring r1"><i></i></div>' +
      '<span class="glyph" style="left:6%;top:20%"></span><span class="glyph" style="right:4%;top:12%"></span><span class="glyph" style="right:12%;bottom:10%"></span>';
    hero.appendChild(orb);
    var cur = '';
    function paint() {
      var s = subj(); if (s === cur) return; cur = s;
      var g = GLYPH[s] || GLYPH.math;
      orb.querySelector('.core span').textContent = g[0];
      orb.querySelectorAll('.glyph').forEach(function (el, i) { el.textContent = g[1][i] || ''; });
    }
    paint();
    new MutationObserver(paint).observe(document.body, { attributes: true, attributeFilter: ['data-subject'] });
  }

  // --- Con trượt chọn môn ---
  function setupSubjectPill() {
    var bar = document.querySelector('#snSubjectBar > div');
    if (!bar || document.getElementById('snSubjectPill')) return;
    var pill = document.createElement('span'); pill.id = 'snSubjectPill'; pill.setAttribute('aria-hidden', 'true');
    bar.insertBefore(pill, bar.firstChild);
    var MAP = { math: 'subjectTabMath', physics: 'subjectTabPhysics', chemistry: 'subjectTabChemistry', biology: 'subjectTabBiology', english: 'subjectTabEnglish', literature: 'subjectTabLiterature' };
    function move() {
      // Con trượt bị ẩn ở giao diện hiện tại: khỏi đo kích thước (đo = ép dàn trang, gây giật lúc tải)
      if (getComputedStyle(pill).display === 'none') { var cur = document.getElementById(MAP[subj()] || MAP.math); bar.querySelectorAll('.subject-tab-btn').forEach(function (b) { var on = b === cur; if (b.classList.contains('sn-on') !== on) b.classList.toggle('sn-on', on); }); return; }
      var w = document.documentElement.getAttribute('data-mo-world');
      var btn = (w && bar.querySelector('.mo-world-tab[data-world="' + w + '"]')) || document.getElementById(MAP[subj()] || MAP.math); if (!btn) return;
      bar.querySelectorAll('.subject-tab-btn').forEach(function (b) { var on = b === btn; if (b.classList.contains('sn-on') !== on) b.classList.toggle('sn-on', on); });
      pill.style.setProperty('--pill-acc', btn.style.getPropertyValue('--wt-acc') || '');
      pill.style.width = btn.offsetWidth + 'px';
      pill.style.height = btn.offsetHeight + 'px';
      pill.style.top = btn.offsetTop + 'px';
      pill.style.bottom = 'auto';
      pill.style.transform = 'translateX(' + btn.offsetLeft + 'px)';
    }
    requestAnimationFrame(move); // đo sau khi trình duyệt tự dàn trang, không ép dàn trang giữa lúc tải
    window.SNPillMove = move;
    new MutationObserver(move).observe(document.body, { attributes: true, attributeFilter: ['data-subject'] });
    window.addEventListener('resize', move);
    if ('ResizeObserver' in window) new ResizeObserver(function () { move(); }).observe(bar);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(move);
  }

  // --- Viền sáng theo con trỏ ---
  function setupSpotlight() {
    if (reduce || !(window.matchMedia && matchMedia('(pointer: fine)').matches)) return;
    document.addEventListener('pointermove', function (e) {
      var el = e.target.closest && e.target.closest('.sn-panel, #snBento > div');
      if (!el) return;
      var r = el.getBoundingClientRect();
      el.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      el.style.setProperty('--my', (e.clientY - r.top) + 'px');
    }, { passive: true });
  }

  // --- Hiện dần khi cuộn ---
  function setupReveal() {
    if (reduce || !('IntersectionObserver' in window)) return;
    var items = [].slice.call(document.querySelectorAll('#snHero, .sn-col-main > *, .sn-col-side > *, #snBento > div'));
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('sn-in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -6% 0px' });
    items.forEach(function (el, i) { el.classList.add('sn-reveal'); el.style.setProperty('--d', Math.min(i, 6) * 70 + 'ms'); io.observe(el); });
    setTimeout(function () { items.forEach(function (el) { el.classList.add('sn-in'); }); }, 2500); // an toàn: không bao giờ kẹt ẩn
  }

  function init() {
    // Trang có lớp chuyển động v12 (motion-core) tự lo viền sáng & hiện dần → không chạy trùng
    var hasMotion = !!document.querySelector('script[src*="motion/motion-core"]');
    try { setupOrb(); setupSubjectPill(); if (!hasMotion) { setupSpotlight(); setupReveal(); } } catch (e) { /* không làm hỏng trang */ }
    var m = document.querySelector('meta[name="theme-color"]'); if (m) m.setAttribute('content', '#06071a');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
