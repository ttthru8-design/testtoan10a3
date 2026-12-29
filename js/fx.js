// js/fx.js – v8: hiệu ứng nhẹ (gợn sóng khi bấm, phóng to hình)
(function () {
  'use strict';
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1) Gợn sóng khi bấm thẻ mã đề ở sảnh (tờ đề và phiếu tô không có hiệu ứng)
  document.addEventListener('pointerdown', e => {
    if (reduce) return;
    const host = e.target.closest('.exam-code-card');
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

  // 2) Phóng to hình minh họa trong đề / lời giải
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
})();
