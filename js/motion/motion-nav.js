/* =====================================================================
   EduStudio 10 — Điều hướng chuyển động (v12)
   - Lenis: cuộn mượt CHỈ ở sảnh trang chủ; tự huỷ khi vào phòng thi;
     bỏ qua vùng cuộn riêng, modal, phần tử cố định
   - GSAP ScrollTrigger: hiện dần theo nhóm cho phần BÊN DƯỚI màn hình đầu
     (phần đã nằm trong màn hình lúc mở trang thì hiện ngay, không ẩn)
   - Chuyển tab môn, tab chế độ, mở danh sách đề, mở công cụ:
     chỉ chạy SAU khi logic có sẵn đã đổi trạng thái (quan sát hẹp
     thuộc tính class của đúng phần tử đó). Không gọi / không bọc hàm nào.
   ===================================================================== */
(function () {
  'use strict';
  var M = window.EduMotion;
  if (!M) return;
  var T = M.T;
  var gsapRef = null;

  // Hoạt ảnh vào: dùng GSAP nếu đã có, nếu không dùng Web Animations
  function enter(els, o) {
    els = [].slice.call(els).filter(Boolean);
    if (!els.length || M.reduced) return;
    o = o || {};
    var x = o.x || 0, y = o.y == null ? 6 : o.y, sc = o.scale == null ? 0.97 : o.scale;
    var dur = o.dur || T.dur.standard, st = o.stagger || 0;
    // Dùng thuộc tính riêng `translate`/`scale` → cộng dồn với `transform` sẵn có
    // của phần tử (vd. cửa sổ công cụ kéo thả), không ghi đè, tự gỡ khi xong.
    els.forEach(function (el, i) {
      if (!el.animate) return;
      el.animate([
        { opacity: 0, translate: x + 'px ' + y + 'px', scale: String(sc) },
        { opacity: 1, translate: '0px 0px', scale: '1' }
      ], { duration: dur * 1000, delay: i * st * 1000, easing: T.ease.css, fill: 'backwards' });
    });
  }

  // Quan sát hẹp 1 phần tử: gọi fn khi lớp `cls` thay đổi trạng thái
  function onClassFlip(el, cls, fn) {
    if (!el) return;
    var had = el.classList.contains(cls);
    new MutationObserver(function () {
      var has = el.classList.contains(cls);
      if (has !== had) { had = has; fn(has); }
    }).observe(el, { attributes: true, attributeFilter: ['class'] });
  }

  // ---------------- Lenis ----------------
  var lenis = null, stopLenisTask = null;
  function scrollerAncestor(node) {
    for (var el = node; el && el !== document.body && el !== document.documentElement; el = el.parentElement) {
      if (el.nodeType !== 1) continue;
      var cs = getComputedStyle(el);
      if (cs.position === 'fixed') return true;
      if ((cs.overflowY === 'auto' || cs.overflowY === 'scroll') && el.scrollHeight > el.clientHeight + 1) return true;
      if (el.isContentEditable || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT' || el.tagName === 'IFRAME') return true;
    }
    return false;
  }
  function startLenis() {
    if (lenis || M.reduced || !M.fine || M.exam || !window.Lenis) return;
    try {
      lenis = new window.Lenis({ autoRaf: false, lerp: 0.11, smoothWheel: true, syncTouch: false, anchors: true, prevent: scrollerAncestor });
      if (window.ScrollTrigger) lenis.on('scroll', window.ScrollTrigger.update);
      stopLenisTask = M.addTask(function (dt, now) { if (lenis) lenis.raf(now); });
    } catch (e) { lenis = null; }
  }
  function destroyLenis() {
    if (stopLenisTask) { stopLenisTask(); stopLenisTask = null; }
    if (lenis) { try { lenis.destroy(); } catch (e) { } lenis = null; }
  }

  // ---------------- Hiện dần khi cuộn ----------------
  function setupReveal(gsap) {
    var ST = window.ScrollTrigger;
    if (!ST) return;
    var vh = window.innerHeight;
    var items = [].slice.call(document.querySelectorAll('.sn-col-main > *, .sn-col-side > *, #snBento > div'))
      .filter(function (el) { return el.offsetParent && el.getBoundingClientRect().top > vh * 0.92; });
    if (!items.length) return;
    gsap.set(items, { opacity: 0, y: 26 });
    ST.batch(items, {
      start: 'top 92%', once: true,
      onEnter: function (batch) {
        gsap.to(batch, { opacity: 1, y: 0, duration: T.dur.reveal, stagger: T.stagger, ease: T.ease.expo, overwrite: true, clearProps: 'opacity,transform' });
      }
    });
    // an toàn: không bao giờ để nội dung kẹt ở trạng thái ẩn
    setTimeout(function () {
      items.forEach(function (el) {
        if (getComputedStyle(el).opacity < 0.05 && el.getBoundingClientRect().top < window.innerHeight) gsap.set(el, { clearProps: 'opacity,transform' });
      });
    }, 5000);
    window.addEventListener('load', function () { ST.refresh(); }, { once: true });
  }

  // ---------------- Chuyển tab / công cụ ----------------
  function setupTransitions() {
    // Đổi môn: tiêu đề, mô tả, nhãn trong hero
    var lastSubj = document.body.getAttribute('data-subject');
    new MutationObserver(function () {
      var s = document.body.getAttribute('data-subject');
      if (s === lastSubj) return; lastSubj = s;
      if (M.exam) return;
      enter([document.getElementById('lobbyTermBadge'), document.getElementById('lobbyBannerTitle'), document.getElementById('lobbyBannerDesc')],
        { y: 8, scale: 0.985, dur: 0.38, stagger: 0.04 });
    }).observe(document.body, { attributes: true, attributeFilter: ['data-subject'] });

    // Tab chế độ (Tự luyện / Tạo phòng / Tham gia)
    ['soloModeContainer', 'proctorModeContainer', 'joinModeContainer'].forEach(function (id) {
      var el = document.getElementById(id);
      onClassFlip(el, 'hidden', function (hidden) {
        if (hidden || M.exam) return;
        enter([el], { y: 8, scale: 0.985, dur: 0.34 });
        // Hai cột (nếu có) hội tụ nhẹ từ hai phía
        var grid = [].slice.call(el.querySelectorAll('*')).find(function (g) {
          return g.offsetParent && getComputedStyle(g).gridTemplateColumns.split(' ').length === 2 && g.children.length === 2;
        });
        if (grid) { enter([grid.children[0]], { x: -18, y: 0, scale: 1, dur: 0.5 }); enter([grid.children[1]], { x: 18, y: 0, scale: 1, dur: 0.5 }); }
      });
    });

    // Mở "Bộ đề trọng tâm": thẻ đề vào theo lớp
    var acc = document.getElementById('examCatalogAccordion');
    onClassFlip(acc, 'is-open', function (open) {
      if (!open || M.exam) return;
      enter(document.querySelectorAll('#lobbyExamsList > *'), { x: 28, y: 0, scale: 1, dur: 0.6, stagger: 0.06 });
    });

    // Cửa sổ công cụ: Casio, Vẽ hình, MathNote (không tháo/dựng lại iframe)
    ['casio580Window', 'geo580Window', 'note580Window'].forEach(function (id) {
      var w = document.getElementById(id);
      onClassFlip(w, 'hidden', function (hidden) { if (!hidden) enter([w], { y: 8, scale: 0.97, dur: 0.28, ease: T.ease.standard }); });
    });
  }

  M.onReady(function () {
    if (!document.getElementById('lobbyScreen')) return;
    try { setupTransitions(); } catch (e) { }
    M.onExam(function (on) { if (on) destroyLenis(); else M.getGsap().then(startLenis, function () { }); });
    if (M.reduced) return;
    var boot = function () {
      M.getGsap().then(function (gsap) {
        gsapRef = gsap;
        try { setupReveal(gsap); } catch (e) { }
        if (M.fine) M.loadScript(M.LIBS.lenis).then(startLenis, function () { });
      }, function () { /* không có GSAP: trang vẫn đầy đủ, chỉ không có hiệu ứng cuộn */ });
    };
    M.idle(boot, 800);
  });

  window.EduMotionNav = { get lenis() { return lenis; } };
})();
