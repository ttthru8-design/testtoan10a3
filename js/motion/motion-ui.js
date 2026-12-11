/* =====================================================================
   EduStudio 10 — Reactive UI (v12)
   - Viền phản sáng theo con trỏ (specular) cho các thẻ có thật trên trang
   - Thẻ nghiêng 3D ≤ 4° (chỉ chuột, chỉ 1 thẻ một lúc) — dùng thuộc tính
     `rotate` riêng nên KHÔNG ghi đè `transform` sẵn có của thẻ
   - Nút hút nhẹ ≤ 4px — dùng thuộc tính `translate`/`scale` riêng,
     không đổi vị trí trong bố cục, không đụng click handler
   - Số chạy cơ học cho thống kê tĩnh (lấy đúng giá trị đang hiển thị)
   Không áp dụng trong phòng thi.
   ===================================================================== */
(function () {
  'use strict';
  var M = window.EduMotion;
  if (!M) return;

  var SPEC_SEL = '.sn-panel, #snBento > div, #lobbyQuestBox, #lobbySolutionLibraryBox, .ed-dock-tile, #lobbyExamsList > *';
  var TILT_SEL = '#lobbyQuestBox, #lobbySolutionLibraryBox, #snBento > div';
  var MAG_SEL = '#lobbyStartBtn, #lobbyQuickStartBtn, #lobbyScreen [data-mo-magnet]';

  function inExam(el) { return M.exam || !!(el && el.closest && el.closest('#examRoomScreen')); }

  // ---------------- Specular + tilt + magnet: 1 pointermove, cập nhật theo khung ----------------
  var cur = { spec: null, tilt: null, mag: null, x: 0, y: 0, pending: false };
  var tiltState = new Map(); // el -> {ax, ay, tx, ty, done}
  var magState = new Map();  // el -> {x, y, tx, ty, s, ts}

  function onMove(e) {
    if (M.exam) return;
    var t = e.target;
    if (!t || !t.closest) return;
    cur.x = e.clientX; cur.y = e.clientY;
    cur.spec = t.closest(SPEC_SEL);
    cur.tilt = (M.quality !== 'low') ? t.closest(TILT_SEL) : null;
    cur.mag = t.closest(MAG_SEL);
    if (cur.spec && inExam(cur.spec)) cur.spec = null;
    if (cur.mag && inExam(cur.mag)) cur.mag = null;
    if (!cur.pending) { cur.pending = true; requestAnimationFrame(applyPointer); }
  }
  function applyPointer() {
    cur.pending = false;
    if (cur.spec) {
      var r = cur.spec.getBoundingClientRect();
      cur.spec.style.setProperty('--mx', (cur.x - r.left) + 'px');
      cur.spec.style.setProperty('--my', (cur.y - r.top) + 'px');
    }
    // thẻ nghiêng: chỉ thẻ đang rê; các thẻ khác trả về cân bằng
    tiltState.forEach(function (s, el) { if (el !== cur.tilt) { s.tx = 0; s.ty = 0; } });
    if (cur.tilt) {
      var rt = cur.tilt.getBoundingClientRect();
      var nx = ((cur.x - rt.left) / rt.width) * 2 - 1, ny = ((cur.y - rt.top) / rt.height) * 2 - 1;
      var s = tiltState.get(cur.tilt) || { ax: 0, ay: 0, tx: 0, ty: 0 };
      s.tx = nx; s.ty = ny; tiltState.set(cur.tilt, s);
    }
    magState.forEach(function (s, el) { if (el !== cur.mag) { s.tx = 0; s.ty = 0; s.ts = 1; } });
    if (cur.mag) {
      var rm = cur.mag.getBoundingClientRect();
      var dx = (cur.x - (rm.left + rm.width / 2)) / (rm.width / 2), dy = (cur.y - (rm.top + rm.height / 2)) / (rm.height / 2);
      var ms = magState.get(cur.mag) || { x: 0, y: 0, tx: 0, ty: 0, s: 1, ts: 1 };
      ms.tx = Math.max(-1, Math.min(1, dx)) * M.T.magnet;
      ms.ty = Math.max(-1, Math.min(1, dy)) * M.T.magnet * 0.75;
      ms.ts = M.T.magnetScale; magState.set(cur.mag, ms);
    }
    ensureLoop();
  }
  function onLeaveDoc() { cur.spec = cur.tilt = cur.mag = null; applyPointer(); }

  var stopLoop = null;
  function ensureLoop() { if (!stopLoop) stopLoop = M.addTask(step); }
  function step(dt) {
    var k = 1 - Math.pow(0.0009, dt / 1000 * 1.6); // làm mượt độc lập tốc độ khung
    var active = false;
    tiltState.forEach(function (s, el) {
      s.ax += (s.tx - s.ax) * k; s.ay += (s.ty - s.ay) * k;
      var mag = Math.hypot(s.ax, s.ay);
      if (mag < 0.002 && s.tx === 0 && s.ty === 0) {
        el.style.removeProperty('rotate'); tiltState.delete(el); return;
      }
      active = true;
      var ang = Math.min(1, mag) * M.T.tiltMax * (M.quality === 'balanced' ? 0.75 : 1);
      // trục quay vuông góc hướng con trỏ → thẻ "nghiêng về phía" con trỏ
      el.style.rotate = (-s.ay).toFixed(3) + ' ' + (s.ax).toFixed(3) + ' 0 ' + ang.toFixed(2) + 'deg';
    });
    magState.forEach(function (s, el) {
      s.x += (s.tx - s.x) * k; s.y += (s.ty - s.y) * k; s.s += (s.ts - s.s) * k;
      if (Math.abs(s.x) < 0.02 && Math.abs(s.y) < 0.02 && Math.abs(s.s - 1) < 0.001 && s.tx === 0 && s.ty === 0) {
        el.style.removeProperty('translate'); el.style.removeProperty('scale'); magState.delete(el); return;
      }
      active = true;
      el.style.translate = s.x.toFixed(2) + 'px ' + s.y.toFixed(2) + 'px';
      el.style.scale = s.s.toFixed(4);
    });
    if (!active && stopLoop) { stopLoop(); stopLoop = null; }
  }
  function resetAll() {
    tiltState.forEach(function (s, el) { el.style.removeProperty('rotate'); });
    magState.forEach(function (s, el) { el.style.removeProperty('translate'); el.style.removeProperty('scale'); });
    tiltState.clear(); magState.clear();
    if (stopLoop) { stopLoop(); stopLoop = null; }
  }

  // ---------------- Số chạy cơ học ----------------
  function setupTicker() {
    var ids = ['lobbyStatExams', 'lobbyStatStreak'];
    if (!('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (!en.isIntersecting) return;
        io.unobserve(en.target);
        runTicker(en.target);
      });
    }, { threshold: 0.6 });
    // đợi dữ liệu thật được study-hub điền xong rồi mới quan sát
    setTimeout(function () {
      ids.forEach(function (id) { var el = document.getElementById(id); if (el) io.observe(el); });
    }, 600);
  }
  function runTicker(el) {
    if (M.reduced || M.exam) return;
    var text = el.textContent;
    var m = text.match(/^(\d+)(.*)$/);
    if (!m) return;
    var target = parseInt(m[1], 10), suffix = m[2];
    if (!(target > 0) || target > 100000) return;
    el.setAttribute('aria-label', text); // trình đọc màn hình chỉ đọc giá trị cuối
    el.classList.add('mo-ticking');
    var dur = 900 + Math.min(600, target * 20), t = 0, last = text, stop;
    stop = M.addTask(function (dt) {
      // nếu ứng dụng tự cập nhật số trong lúc chạy → dừng, giữ số của ứng dụng
      if (el.textContent !== last) { finish(false); return; }
      if (M.exam) { finish(true); return; } // vào phòng thi: hiện số cuối ngay, gỡ tác vụ
      t += dt;
      var p = Math.min(1, t / dur), e = 1 - Math.pow(1 - p, 4);
      last = Math.round(target * e) + suffix;
      el.textContent = last;
      if (p >= 1) finish(true);
    });
    function finish(ok) {
      stop();
      if (ok) el.textContent = text; // bảo đảm đúng nguyên văn ban đầu
      el.classList.remove('mo-ticking');
      el.removeAttribute('aria-label');
    }
  }

  M.onReady(function () {
    try {
      if (M.fine && !M.reduced) {
        document.addEventListener('pointermove', onMove, { passive: true });
        document.documentElement.addEventListener('pointerleave', onLeaveDoc);
        M.onExam(function (on) { if (on) resetAll(); });
      }
      setupTicker();
    } catch (e) { }
  });
})();
