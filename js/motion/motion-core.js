/* =====================================================================
   EduStudio 10 — Motion core (v12)
   Lớp TRÌNH BÀY thuần: không gọi, không thay thế hàm nghiệp vụ nào.
   - Thông số chuyển động dùng chung (token)
   - Mức chất lượng high / balanced / low (+ giảm hiệu ứng)
   - Một vòng cập nhật duy nhất (gsap.ticker nếu có, nếu không thì 1 rAF)
   - Nhận biết "chế độ thi" (#examRoomScreen hiển thị) để tạm dừng hiệu ứng
   - Nạp thư viện có phiên bản cố định; thư viện lỗi → trang vẫn chạy bình thường
   ===================================================================== */
(function () {
  'use strict';
  if (window.EduMotion) return; // không khởi tạo 2 lần

  var LIBS = {
    gsap: 'https://cdn.jsdelivr.net/npm/gsap@3.12.7/dist/gsap.min.js',
    scrollTrigger: 'https://cdn.jsdelivr.net/npm/gsap@3.12.7/dist/ScrollTrigger.min.js',
    lenis: 'https://cdn.jsdelivr.net/npm/lenis@1.1.20/dist/lenis.min.js',
    three: 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js'
  };

  var T = { // token chuyển động
    dur: { micro: 0.16, standard: 0.32, reveal: 0.62, expressive: 1.1, ambient: 24 },
    ease: { standard: 'power2.out', expo: 'expo.out', spring: 'back.out(1.4)', css: 'cubic-bezier(.16,1,.3,1)' },
    stagger: 0.07,
    tiltMax: 4,          // độ
    magnet: 4,           // px
    magnetScale: 1.02,
    glow: 0.55
  };

  var mq = function (q) { return !!(window.matchMedia && matchMedia(q).matches); };
  var reduced = mq('(prefers-reduced-motion: reduce)') || !!(window.EduLite && window.EduLite.on); // chế độ nhẹ = giảm hiệu ứng
  var finePointer = mq('(hover: hover) and (pointer: fine)');

  function detectQuality() {
    if (reduced) return 'low';
    var w = window.innerWidth;
    var mem = navigator.deviceMemory || 8;
    var cores = navigator.hardwareConcurrency || 8;
    if (!finePointer || w < 768) return 'low';
    var score = 0;
    if (mem <= 4) score++;
    if (cores <= 4) score++;
    if (w < 1100) score++;
    if (mq('(prefers-reduced-transparency: reduce)')) score++;
    return score >= 2 ? 'balanced' : 'high';
  }

  var root = document.documentElement;
  var quality = detectQuality();
  root.classList.add('mo-q-' + quality);
  if (reduced) root.classList.add('mo-reduced');
  if (finePointer) root.classList.add('mo-fine');

  // ---------------- Vòng cập nhật thống nhất ----------------
  var tasks = new Set();
  var ownRaf = 0, usingGsap = false, lastT = 0;
  function frame(t) {
    var now = (typeof t === 'number' ? t : performance.now());
    var dt = lastT ? Math.min(64, now - lastT) : 16; lastT = now;
    tasks.forEach(function (fn) { try { fn(dt, now); } catch (e) { tasks.delete(fn); } });
  }
  function ownLoop(t) { frame(t); ownRaf = tasks.size ? requestAnimationFrame(ownLoop) : 0; }
  function kick() { if (!usingGsap && !ownRaf && tasks.size) ownRaf = requestAnimationFrame(ownLoop); }
  function addTask(fn) { tasks.add(fn); kick(); return function () { tasks.delete(fn); }; }
  function adoptGsapTicker(gsap) {
    if (usingGsap) return;
    usingGsap = true;
    if (ownRaf) { cancelAnimationFrame(ownRaf); ownRaf = 0; }
    gsap.ticker.add(function (time) { frame(time * 1000); });
    gsap.ticker.lagSmoothing(0);
  }

  // ---------------- Chế độ thi ----------------
  var listeners = { exam: [], quality: [] };
  var examOn = false;
  function isExamVisible() {
    var ex = document.getElementById('examRoomScreen');
    return !!(ex && getComputedStyle(ex).display !== 'none');
  }
  function syncExam() {
    var on = isExamVisible();
    if (on === examOn) return;
    examOn = on;
    root.classList.toggle('mo-exam', on);
    listeners.exam.forEach(function (fn) { try { fn(on); } catch (e) { } });
  }
  function watchExam() {
    var ex = document.getElementById('examRoomScreen');
    var lobby = document.getElementById('lobbyScreen');
    if (!ex) return;
    // Quan sát HẸP: chỉ thuộc tính class/style của 2 màn hình chính
    var mo = new MutationObserver(syncExam);
    mo.observe(ex, { attributes: true, attributeFilter: ['class', 'style'] });
    if (lobby) mo.observe(lobby, { attributes: true, attributeFilter: ['class', 'style'] });
    syncExam();
  }

  // ---------------- Mức chất lượng ----------------
  // Chỉ quyết định 1 lần lúc tải trang. Khi khung hình chậm, chính cảnh 3D tự
  // giảm độ phân giải (xem hero-scene) — KHÔNG tắt hiệu ứng, KHÔNG đổi class giữa chừng.
  function setQuality(q) {
    if (q === quality) return;
    root.classList.remove('mo-q-' + quality); quality = q; root.classList.add('mo-q-' + q);
    listeners.quality.forEach(function (fn) { try { fn(q); } catch (e) { } });
  }

  // ---------------- Nạp thư viện ----------------
  var scriptCache = {};
  function loadScript(url) {
    if (scriptCache[url]) return scriptCache[url];
    scriptCache[url] = new Promise(function (res, rej) {
      var s = document.createElement('script');
      s.src = url; s.async = true; s.crossOrigin = 'anonymous';
      s.onload = function () { res(); }; s.onerror = function () { rej(new Error('load ' + url)); };
      document.head.appendChild(s);
    });
    return scriptCache[url];
  }
  var gsapReady = null;
  function getGsap() {
    if (reduced) return Promise.reject(new Error('reduced'));
    if (!gsapReady) {
      gsapReady = loadScript(LIBS.gsap)
        .then(function () { return loadScript(LIBS.scrollTrigger); })
        .then(function () {
          var g = window.gsap; if (!g) throw new Error('no gsap');
          if (window.ScrollTrigger) g.registerPlugin(window.ScrollTrigger);
          adoptGsapTicker(g);
          return g;
        });
    }
    return gsapReady;
  }

  function onReady(fn) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn); else fn(); }
  function idle(fn, timeout) {
    if ('requestIdleCallback' in window) requestIdleCallback(fn, { timeout: timeout || 1500 });
    else setTimeout(fn, 200);
  }
  function accent() {
    var v = getComputedStyle(document.body).getPropertyValue('--sn-acc').trim();
    return v || '#5b8cff';
  }
  function theme() { return root.getAttribute('data-theme') === 'light' ? 'light' : 'dark'; }

  window.EduMotion = {
    T: T, LIBS: LIBS,
    get quality() { return quality; },
    get reduced() { return reduced; },
    get fine() { return finePointer; },
    get exam() { return examOn; },
    get activeTasks() { return tasks.size; }, // để kiểm thử: số tác vụ đang chạy
    setQuality: setQuality,
    addTask: addTask,
    onExam: function (fn) { listeners.exam.push(fn); },
    onQuality: function (fn) { listeners.quality.push(fn); },
    getGsap: getGsap, loadScript: loadScript,
    onReady: onReady, idle: idle, accent: accent, theme: theme
  };

  onReady(function () { watchExam(); });
})();
