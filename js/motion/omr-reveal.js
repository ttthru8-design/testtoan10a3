/* =====================================================================
   EduStudio 10 — Nghi thức mở niêm phong (v12) — CHỈ LÀ LỚP TRÌNH BÀY
   Kích hoạt từ trạng thái thành công ĐÃ CÓ của app.js:
     checkAndRenderExamPaper() → mã đúng → #examSealedNotice thêm "hidden"
     và #examQuestions bỏ "hidden" (đồng hồ đã được app.js khởi chạy trước đó).
   Module này KHÔNG kiểm tra mã đề, KHÔNG gọi/đổi đồng hồ, KHÔNG chặn thao tác
   (lớp phủ pointer-events: none), KHÔNG tạo trạng thái mở đề mới.
   Bỏ qua khi: nộp bài (tự mở để xem kết quả), giảm hiệu ứng, lỗi bất kì.
   ===================================================================== */
(function () {
  'use strict';
  var M = window.EduMotion;
  if (!M) return;


  function play(paper, questions) {
    var r = paper.getBoundingClientRect();
    if (r.width < 40 || r.height < 40) return;
    var top = Math.max(r.top, 0), bottom = Math.min(r.bottom, window.innerHeight);
    var ov = document.createElement('div');
    ov.className = 'mo-seal';
    ov.setAttribute('aria-hidden', 'true');
    ov.style.left = r.left + 'px'; ov.style.top = top + 'px';
    ov.style.width = r.width + 'px'; ov.style.height = Math.max(120, bottom - top) + 'px';
    ov.innerHTML =
      '<div class="mo-seal-half l"><div class="mo-seal-plate"></div></div>' +
      '<div class="mo-seal-half r"><div class="mo-seal-plate"></div></div>' +
      '<div class="mo-seal-stamp"><svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path class="ck" d="M5 12.5l4.2 4.2L19 7"/></svg></div>' +
      '<div class="mo-seal-beam"></div>';
    document.body.appendChild(ov);
    requestAnimationFrame(function () { ov.classList.add('go'); });
    // Phase 3: tờ đề hiện rõ (bắt đầu ~0.55s, xong ~1.1s) — dùng thuộc tính riêng, không đụng transform
    if (questions.animate) {
      questions.animate([
        { opacity: 0.25, scale: '0.985', translate: '0 6px' },
        { opacity: 1, scale: '1', translate: '0 0' }
      ], { duration: 520, delay: 520, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' });
    }
    setTimeout(function () { ov.remove(); }, 1250);
  }

  M.onReady(function () {
    var seal = document.getElementById('examSealedNotice');
    var questions = document.getElementById('examQuestions');
    if (!seal || !questions) return;
    new MutationObserver(function (recs) {
      var old = recs[0] && recs[0].oldValue || '';
      var nowHidden = seal.classList.contains('hidden');
      // chỉ chuyển "đang niêm phong" → "đã mở", và đang thật sự ở phòng thi
      if (!nowHidden || /(^|\s)hidden(\s|$)/.test(old) || !M.exam) return;
      if (M.reduced) return;                            // giảm hiệu ứng: hoàn tất ngay
      if (questions.classList.contains('hidden')) return;
      var res = document.getElementById('resultModal'); // nhánh nộp bài cũng tự mở → bỏ qua
      if (res && getComputedStyle(res).display !== 'none' && !res.classList.contains('hidden')) return;
      var paper = document.getElementById('examColumn') || questions;
      try { play(paper, questions); } catch (e) { /* đề thi vẫn hoạt động bình thường */ }
    }).observe(seal, { attributes: true, attributeOldValue: true, attributeFilter: ['class'] });
  });
})();
