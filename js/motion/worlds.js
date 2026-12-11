/* =====================================================================
   EduStudio 10 — Seven Knowledge Worlds (lớp DOM)
   - Thêm 3 tab PREPARING (Hóa, Sinh, Sử) vào thanh chọn môn — nút MỚI,
     không đụng 4 nút hiện có (id/class/listener giữ nguyên).
   - Bấm tab PREPARING → bảng giới thiệu "đang được chuẩn bị" + camera 3D bay
     tới không gian môn đó. KHÔNG đổi data-subject, KHÔNG gọi switchSubject,
     KHÔNG mở đề/bài tập.
   - Bấm 1 trong 4 môn AVAILABLE → đóng bảng, app.js xử lý như cũ.
   - Phát sự kiện 'edu:world' {id} để cảnh 3D đổi không gian.
   ===================================================================== */
(function () {
  'use strict';
  var REG = window.EduSubjects;
  if (!REG) return;
  var html = document.documentElement;
  var prep = null, bar, panel, lastFocus = null;

  function appWorld() { return document.body.getAttribute('data-subject') || 'math'; }
  function current() { return prep || appWorld(); }
  function emit() {
    try { window.dispatchEvent(new CustomEvent('edu:world', { detail: { id: current(), preparing: !!prep } })); } catch (e) { }
    if (typeof window.SNPillMove === 'function') window.SNPillMove();
  }

  var ICON = {
    flask: '<path d="M9 3h6M10 3v6L4.5 18.5A2 2 0 0 0 6.2 21h11.6a2 2 0 0 0 1.7-2.5L14 9V3"/><path d="M7 15h10"/>',
    dna: '<path d="M7 3c0 6 10 6 10 12s-10 6-10 6M17 3c0 6-10 6-10 12s10 6 10 6"/><path d="M8.5 7h7M8.5 17h7M10 12h4"/>',
    landmark: '<path d="M3 21h18M4 10h16M12 3 3 8h18z"/><path d="M6 10v8M10 10v8M14 10v8M18 10v8"/>'
  };
  function svg(name) {
    return '<svg class="mo-wt-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICON[name] || '') + '</svg>';
  }

  function buildTabs() {
    bar = document.querySelector('#snSubjectBar > div');
    if (!bar || bar.querySelector('.mo-world-tab')) return;
    bar.setAttribute('role', 'tablist');
    bar.setAttribute('aria-label', 'Chọn môn học');
    REG.list.filter(function (s) { return s.status === 'PREPARING'; }).forEach(function (s) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'mo-world-tab';
      b.setAttribute('data-world', s.id);
      b.setAttribute('aria-pressed', 'false');
      b.setAttribute('aria-label', s.name + ' — đang được chuẩn bị');
      b.style.setProperty('--wt-acc', s.accent);
      b.innerHTML = svg(s.icon) + '<span>' + s.label + '</span><em>Sắp có</em>';
      b.addEventListener('click', function () { openPrep(s.id); });
      bar.appendChild(b);
    });
    // 4 môn AVAILABLE: chỉ NGHE thêm (listener của app.js vẫn chạy như cũ)
    bar.addEventListener('click', function (e) {
      if (e.target.closest && e.target.closest('.subject-tab-btn')) closePrep(false);
    });
  }

  function buildPanel() {
    var hero = document.getElementById('lobbyBannerWrapper');
    if (!hero || document.getElementById('moPrepPanel')) return;
    panel = document.createElement('section');
    panel.id = 'moPrepPanel';
    panel.className = 'mo-prep';
    panel.hidden = true;
    panel.setAttribute('aria-live', 'polite');
    panel.innerHTML =
      '<span class="mo-prep-badge">PREPARING</span>' +
      '<h2 class="mo-prep-title"></h2>' +
      '<p class="mo-prep-desc"></p>' +
      '<ul class="mo-prep-list"></ul>' +
      '<button type="button" class="mo-prep-back"></button>';
    panel.querySelector('.mo-prep-back').addEventListener('click', function () { closePrep(true); });
    var badge = document.getElementById('lobbyTermBadge');
    if (badge) hero.insertBefore(panel, badge); else hero.appendChild(panel);
  }

  var NOTES = {
    chemistry: 'Không gian 3D đại diện: mô hình phân tử, liên kết và mạng tinh thể (chỉ minh hoạ hình học).',
    biology: 'Không gian 3D đại diện: chuỗi xoắn kép và mô hình tế bào (chỉ minh hoạ hình học).',
    history: 'Không gian 3D đại diện: phòng trưng bày, cột bảo tàng và trục thời gian chưa gắn mốc.'
  };

  function openPrep(id) {
    var s = REG.get(id);
    if (!s || s.status !== 'PREPARING') return;
    if (!panel) buildPanel();
    lastFocus = document.activeElement;
    prep = id;
    html.setAttribute('data-mo-world', id);
    panel.style.setProperty('--wt-acc', s.accent);
    panel.querySelector('.mo-prep-title').textContent = s.name + ' — Không gian học tập đang được chuẩn bị.';
    panel.querySelector('.mo-prep-desc').textContent = NOTES[id] || '';
    panel.querySelector('.mo-prep-list').innerHTML =
      '<li>Chưa có đề thi, bài tập hay lời giải cho môn này.</li>' +
      '<li>Nội dung sẽ được bổ sung khi có học liệu PDF chính thức.</li>';
    var back = REG.get(appWorld());
    panel.querySelector('.mo-prep-back').textContent = '← Quay lại ' + (back ? back.name : 'môn đang học');
    panel.hidden = false;
    bar.querySelectorAll('.mo-world-tab').forEach(function (b) {
      var on = b.getAttribute('data-world') === id;
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.toggleAttribute('data-on', on);
    });
    emit();
  }

  function closePrep(restoreFocus) {
    if (!prep) return;
    prep = null;
    html.removeAttribute('data-mo-world');
    if (panel) panel.hidden = true;
    bar.querySelectorAll('.mo-world-tab').forEach(function (b) { b.setAttribute('aria-pressed', 'false'); b.removeAttribute('data-on'); });
    emit();
    if (restoreFocus && lastFocus && lastFocus.focus) { try { lastFocus.focus(); } catch (e) { } }
  }

  function init() {
    buildTabs();
    buildPanel();
    new MutationObserver(function () { if (!prep) emit(); }).observe(document.body, { attributes: true, attributeFilter: ['data-subject'] });
    if (typeof window.SNPillMove === 'function') window.SNPillMove();
  }

  window.EduWorlds = {
    get current() { return current(); },
    get preparing() { return prep; },
    open: openPrep,
    close: closePrep
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
