/* =====================================================================
   EduStudio 10 — Hero (v12.1)
   - Lưới toạ độ + 4 tia laser chạy theo lưới, rẽ 90° (SVG + CSS)
   - Chuỗi "Kích hoạt trạm học tập" ~1,2 s MỖI lần mở trang
   - Khung sân khấu 3D bên phải: khối cầu toạ độ + quỹ đạo nguyên tử phát sáng
     (Three.js · 1 renderer · 1 canvas · 1 scene), tự xoay, kéo để xoay, nghiêng theo chuột
   - Dự phòng: khối cầu CSS .sn-orb nếu WebGL không có / lỗi / giảm hiệu ứng
   LƯU Ý HIỆU NĂNG: trang dùng Tailwind CDN — nó quét lại DOM mỗi khi `class`
   thay đổi. Vì vậy trong các thao tác lặp (rê chuột, khung hình) module này
   CHỈ đổi CSS variable / style, KHÔNG đổi class.
   ===================================================================== */
(function () {
  'use strict';
  var M = window.EduMotion;
  if (!M) return;

  var hero, gridEl, stage;
  var heroVisible = true;

  // ---------------- 1. Lưới toạ độ + 4 tia laser ----------------
  function buildGrid() {
    var NS = 'http://www.w3.org/2000/svg';
    var W = 1200, H = 460, S = 40;
    var ox = 760, oy = 300;
    var lines = '';
    for (var x = 0; x <= W; x += S) lines += 'M' + x + ' 0V' + H;
    for (var y = 0; y <= H; y += S) lines += 'M0 ' + y + 'H' + W;
    var para = '';
    for (var px = ox - 280; px <= ox + 280; px += 8) {
      var py = oy - 0.0042 * (px - ox) * (px - ox) + 60;
      para += (para ? 'L' : 'M') + px + ' ' + py.toFixed(1);
    }
    var beams = [
      'M0 ' + (S * 2) + 'H' + (S * 9) + 'V' + H,
      'M' + W + ' ' + (S * 4) + 'H' + (S * 22) + 'V0',
      'M' + (S * 4) + ' ' + H + 'V' + (S * 6) + 'H' + W,
      'M' + (S * 14) + ' 0V' + (S * 8) + 'H0'
    ];
    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    svg.setAttribute('preserveAspectRatio', 'xMidYMid slice');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    svg.innerHTML =
      '<path class="mo-g-line" d="' + lines + '"/>' +
      '<path class="mo-g-axis" d="M0 ' + oy + 'H' + W + 'M' + ox + ' 0V' + H + '"/>' +
      '<path class="mo-g-curve" d="' + para + '"/>' +
      '<path class="mo-g-vec" d="M' + ox + ' ' + oy + 'L' + (ox + 120) + ' ' + (oy - 80) + 'M' + (ox + 104) + ' ' + (oy - 82) + 'L' + (ox + 120) + ' ' + (oy - 80) + 'L' + (ox + 112) + ' ' + (oy - 66) + '"/>' +
      '<text class="mo-g-lbl" x="' + (ox + 8) + '" y="' + (oy + 16) + '">O</text>' +
      '<text class="mo-g-lbl" x="' + (W - 18) + '" y="' + (oy - 8) + '">x</text>' +
      '<text class="mo-g-lbl" x="' + (ox + 8) + '" y="16">y</text>' +
      beams.map(function (d, i) {
        return '<g class="mo-beam mo-beam-' + i + '">' +
          '<path pathLength="1000" class="tg" d="' + d + '"/>' +
          '<path pathLength="1000" class="t3" d="' + d + '"/>' +
          '<path pathLength="1000" class="t2" d="' + d + '"/>' +
          '<path pathLength="1000" class="t1" d="' + d + '"/></g>';
      }).join('');
    gridEl = document.createElement('div');
    gridEl.className = 'mo-grid';
    gridEl.appendChild(svg);
    hero.insertBefore(gridEl, hero.firstChild);
  }

  // ---------------- 2. Chuỗi kích hoạt (mỗi lần mở trang) ----------------
  function bootSequence() {
    if (M.reduced) return;
    var header = document.querySelector('header');
    var top = 0, bottom = hero.getBoundingClientRect().bottom;
    if (bottom <= 0) return;
    var laser = document.createElement('div');
    laser.className = 'mo-boot-laser';
    laser.setAttribute('aria-hidden', 'true');
    laser.style.top = top + 'px';
    laser.style.height = Math.min(window.innerHeight, bottom) + 'px';
    laser.innerHTML = '<i></i>';
    document.body.appendChild(laser);
    setTimeout(function () { laser.remove(); }, 1300);
    if (header && header.animate) {
      header.animate([{ boxShadow: '0 1px 0 rgba(34,211,238,0)' }, { boxShadow: '0 1px 0 rgba(34,211,238,.9), 0 8px 30px -8px rgba(34,211,238,.6)' }, { boxShadow: '0 1px 0 rgba(34,211,238,0)' }],
        { duration: 1100, easing: 'ease-out' });
    }
    // Thẻ chức năng chính: phóng 0.92 → 1, trượt 30px lên, viền phát sáng xanh
    var ids = ['lobbyStartBtn', 'lobbyQuickStartBtn', 'lobbyQuestBox', 'lobbySolutionLibraryBox', 'modeTabLearnPhysics'];
    var vh = window.innerHeight, i = 0;
    ids.forEach(function (id) {
      var el = document.getElementById(id);
      if (!el || !el.animate || !el.offsetParent) return;
      var r = el.getBoundingClientRect();
      if (r.top > vh || r.bottom < 0) return; // khuất màn hình: phần hiện-dần-khi-cuộn lo
      var delay = 120 + i * 80; i++;
      el.animate([
        { scale: '0.92', translate: '0 30px', opacity: 0.35 },
        { scale: '1', translate: '0 0', opacity: 1 }
      ], { duration: 1000, delay: delay, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' });
      var glow = document.createElement('span');
      glow.className = 'mo-boot-glow';
      glow.setAttribute('aria-hidden', 'true');
      glow.style.animationDelay = delay + 'ms';
      el.appendChild(glow);
      setTimeout(function () { glow.remove(); }, delay + 1300);
    });
  }

  // ---------------- 3. Vùng sáng theo con trỏ (chỉ CSS variable) ----------------
  var ptr = { x: 0, y: 0, nx: 0, ny: 0, inside: false, dirty: false };
  function setupPointer() {
    if (!M.fine || M.reduced) return;
    hero.addEventListener('pointermove', function (e) {
      var r = hero.getBoundingClientRect();
      ptr.x = e.clientX - r.left; ptr.y = e.clientY - r.top;
      ptr.nx = (ptr.x / r.width) * 2 - 1; ptr.ny = (ptr.y / r.height) * 2 - 1;
      ptr.inside = true;
      if (!ptr.dirty) { ptr.dirty = true; requestAnimationFrame(flushPointer); }
    }, { passive: true });
    hero.addEventListener('pointerleave', function () {
      ptr.inside = false; ptr.nx = 0; ptr.ny = 0;
      hero.style.setProperty('--hlit', '0');
    });
  }
  function flushPointer() {
    ptr.dirty = false;
    hero.style.setProperty('--hx', ptr.x + 'px');
    hero.style.setProperty('--hy', ptr.y + 'px');
    hero.style.setProperty('--hlit', ptr.inside ? '1' : '0');
  }

  // ---------------- Dừng thật khi khuất / tab ẩn / phòng thi ----------------
  var lastPaused = null;
  function setPaused() {
    var paused = !!(window.EduLite && window.EduLite.on) || !heroVisible || document.hidden || M.exam || !!(window.EduGenesis && window.EduGenesis.playing);
    if (paused !== lastPaused && gridEl) { // chỉ đổi khi trạng thái THẬT SỰ đổi
      gridEl.style.setProperty('--mo-play', paused ? 'paused' : 'running');
      lastPaused = paused;
    }
    if (scene) scene.setRunning(!paused);
  }
  function watchVisibility() {
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { heroVisible = es[0].isIntersecting; setPaused(); }, { threshold: 0.02 }).observe(hero);
    }
    document.addEventListener('visibilitychange', setPaused);
    M.onExam(function (on) {
      if (on) destroyScene(); else maybeInitScene();
      setPaused();
    });
  }

  // ---------------- 4. Sân khấu 3D ----------------
  var scene = null, initing = false, glFailed = false, tried = false;
  function webglOK() {
    try { var c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; }
  }
  function maybeInitScene() {
    if (scene || initing || glFailed || M.reduced || M.exam) return;
    if (!webglOK()) { glFailed = true; return; }
    initing = true; tried = true;
    import(M.LIBS.three).then(function (THREE) {
      initing = false;
      if (M.exam || scene) return;
      scene = createScene(THREE);
      if (scene) onWorld(window.EduWorlds ? window.EduWorlds.current : scene.world);
      setPaused();
    }).catch(function () { initing = false; glFailed = true; removeStage(); });
  }
  function destroyScene() { if (scene) { scene.dispose(); scene = null; } }
  function removeStage() { // WebGL hỏng → bỏ khung, khối cầu CSS dự phòng hiện lại
    if (stage) { stage.remove(); stage = null; }
  }

  function buildStage() {
    stage = document.createElement('div');
    stage.className = 'mo-stage';
    stage.setAttribute('role', 'img');
    stage.setAttribute('aria-label', 'Không gian 3D Knowledge Core của môn đang chọn. Kéo để xoay.');
    stage.innerHTML = '<span class="mo-stage-tag">Knowledge Core · kéo để xoay</span><span class="mo-stage-c tl"></span><span class="mo-stage-c tr"></span><span class="mo-stage-c bl"></span><span class="mo-stage-c br"></span>';
    var subj = hero.querySelector('.sn-subjects');
    if (subj && subj.nextSibling) hero.insertBefore(stage, subj.nextSibling); else hero.appendChild(stage);
    // khung 3D bắt đầu ngay dưới thanh môn (thanh có thể 1–2 hàng tuỳ độ rộng)
    if (subj && 'ResizeObserver' in window) {
      new ResizeObserver(function () { hero.style.setProperty('--subj-h', (subj.offsetTop + subj.offsetHeight) + 'px'); }).observe(subj);
    }
  }

  // Tiến trình cuộn qua hero: 0 (đầu trang) → 1 (hero vừa khuất) — hàm thuần, cuộn ngược tự khôi phục
  function scrollProgress() {
    var r = hero.getBoundingClientRect(), span = Math.max(1, r.height);
    return Math.max(0, Math.min(1, -r.top / span));
  }
  function createScene(THREE) {
    if (!window.EduKnowledgeScene) { glFailed = true; removeStage(); return null; }
    if (!stage) buildStage();
    try {
      return window.EduKnowledgeScene.create(THREE, {
        stage: stage, ptr: ptr, quality: M.quality, light: false,
        world: window.EduWorlds ? window.EduWorlds.current : (document.body.getAttribute('data-subject') || 'math'),
        scrollProgress: scrollProgress, addTask: M.addTask,
        onLost: function () { glFailed = true; destroyScene(); removeStage(); }
      });
    } catch (e) { glFailed = true; removeStage(); return null; }
  }

  var WORLD_NAME = { math: 'Math World', physics: 'Physics World', english: 'English World', literature: 'Literature World', chemistry: 'Chemistry World · Preparing', biology: 'Biology World · Preparing', history: 'History World · Preparing' };
  function onWorld(id) {
    if (scene && scene.setWorld) scene.setWorld(id);
    var tag = stage && stage.querySelector('.mo-stage-tag');
    if (tag) tag.textContent = (WORLD_NAME[id] || 'Knowledge Core') + ' · kéo để xoay';
  }
  window.addEventListener('edu:genesis-done', function () { setPaused(); });
  window.addEventListener('edu:lite', function () { destroyScene(); glFailed = true; removeStage(); setPaused(); }); // phát hiện máy chậm khi đang chạy → bỏ 3D, khối cầu CSS hiện lại
  window.addEventListener('edu:world', function (e) { onWorld(e.detail && e.detail.id); });

  M.onReady(function () {
    hero = document.getElementById('lobbyBannerWrapper');
    if (!hero) return;
    try {
      buildGrid();
      if (!M.reduced && webglOK()) buildStage(); // giữ chỗ ngay → không nhảy bố cục khi 3D nạp xong
      setupPointer();
      watchVisibility();
      // v16: nếu intro đang phát, để hiệu ứng "kích hoạt" chạy NGAY SAU intro (trước đây nó chạy khuất sau lớp intro)
      if (window.EduGenesis && window.EduGenesis.playing) window.addEventListener('edu:genesis-done', function () { try { bootSequence(); } catch (e) { } }, { once: true });
      else bootSequence();
      setPaused();
    } catch (e) { /* hero vẫn hiển thị bình thường */ }
    // Nạp Three.js ngay sau khi DOM sẵn sàng (không đợi mọi ảnh/CDN khác tải xong)
    setTimeout(maybeInitScene, 0);
  });

  window.EduMotionHero = { destroy: destroyScene, get running() { return !!scene; }, get failed() { return glFailed || M.reduced || (!scene && !initing && tried); }, get dpr() { return scene ? scene.dpr : 0; }, get world() { return scene ? scene.world : null; }, get built() { return scene ? scene.built : []; }, _advance: function (ms) { if (scene) scene.advance(ms); }, get camDist() { return scene ? scene.camDist : 0; } };
})();
