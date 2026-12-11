// js/fx.js – v8: hiệu ứng nhẹ (reveal khi cuộn, gợn sóng khi bấm, phóng to hình, đếm điểm)
(function () {
  'use strict';
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1) Reveal các thẻ câu hỏi mượt mà (không bao giờ kẹt ở opacity 0)
  const io = ('IntersectionObserver' in window && !reduce) ? new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('v8-in'); io.unobserve(en.target); } });
  }, { root: document.getElementById('examPaperContainer') || null, rootMargin: '0px 0px 10% 0px', threshold: 0.01 }) : null;
  let scanQueued = false;
  const revealed = new Set();
  let revealedFor = null;
  function scan() {
    scanQueued = false;
    if (!io) return;
    // Mỗi câu chỉ chạy hiệu ứng 1 lần / đề (app vẽ lại đề sau mỗi lần tô → tránh nhấp nháy)
    const title = (document.querySelector('#examQuestions h1') || {}).textContent || '';
    if (title !== revealedFor) { revealedFor = title; revealed.clear(); }
    document.querySelectorAll('.question-item:not(.v8-seen)').forEach((el, i) => {
      el.classList.add('v8-seen');
      if (el.id && revealed.has(el.id)) return;
      if (el.id) revealed.add(el.id);
      el.classList.add('v8-reveal');
      el.style.animationDelay = Math.min(i, 6) * 30 + 'ms';
      io.observe(el);
      setTimeout(() => el.classList.add('v8-in'), 180 + Math.min(i, 6) * 30);
    });
  }
  const mo = new MutationObserver(() => { if (!scanQueued) { scanQueued = true; requestAnimationFrame(scan); } });
  document.addEventListener('DOMContentLoaded', () => { scan(); mo.observe(document.body, { childList: true, subtree: true }); });

  // 2) Gợn sóng khi bấm phương án / nút Đúng-Sai
  document.addEventListener('pointerdown', e => {
    if (reduce) return;
    const host = e.target.closest('.option-item, .p2-toggle-btn, .self-score-btn, .exam-code-card');
    if (!host) return;
    host.classList.add('v8-ripple-host');
    const r = host.getBoundingClientRect(), d = Math.max(r.width, r.height);
    const s = document.createElement('span');
    s.className = 'v8-ripple';
    s.style.width = s.style.height = d + 'px';
    s.style.left = (e.clientX - r.left - d / 2) + 'px';
    s.style.top = (e.clientY - r.top - d / 2) + 'px';
    host.appendChild(s);
    setTimeout(() => s.remove(), 650);
  }, { passive: true });

  // 3) Phóng to hình minh họa trong đề / lời giải
  document.addEventListener('click', e => {
    const img = e.target.closest && e.target.closest('.q-figure img');
    if (!img) return;
    let lb = document.getElementById('v8Lightbox');
    if (!lb) {
      lb = document.createElement('div');
      lb.id = 'v8Lightbox';
      lb.innerHTML = '<img alt="">';
      document.body.appendChild(lb);
      lb.addEventListener('click', () => lb.classList.remove('show'));
    }
    lb.querySelector('img').src = img.src;
    lb.classList.add('show');
  });

  // 4) Đếm điểm khi hiện bảng kết quả
  function countUp(el) {
    const target = parseFloat(String(el.textContent).replace(',', '.'));
    if (isNaN(target) || reduce || el.dataset.v8Counting) return;
    el.dataset.v8Counting = '1';
    const t0 = performance.now(), dur = 900;
    const step = now => {
      const k = Math.min(1, (now - t0) / dur), v = target * (1 - Math.pow(1 - k, 3));
      el.textContent = v.toFixed(2);
      if (k < 1) requestAnimationFrame(step); else { el.textContent = target.toFixed(2); delete el.dataset.v8Counting; }
    };
    requestAnimationFrame(step);
  }
  document.addEventListener('DOMContentLoaded', () => {
    const m = document.getElementById('resultModal');
    if (!m) return;
    new MutationObserver(() => {
      const sc = document.getElementById('resScore');
      if (m.style.display === 'flex' && !m.dataset.v8Shown && sc) { m.dataset.v8Shown = '1'; setTimeout(() => countUp(sc), 80); }
      if (m.style.display !== 'flex') delete m.dataset.v8Shown;
    }).observe(m, { attributes: true, attributeFilter: ['style', 'class'] });
  });
})();
