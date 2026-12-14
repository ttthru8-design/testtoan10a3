/* =====================================================================
   Heliora — Chế độ nhẹ cho máy yếu (v19)
   - Nạp sớm trong <head>: quyết định trước khi vẽ khung hình đầu tiên.
   - Tự động: RAM ≤ 4 GB, CPU ≤ 4 luồng, hoặc trình duyệt bật Tiết kiệm dữ liệu.
   - Máy trông mạnh nhưng vẫn giật: đo khung hình ở sảnh, chậm liên tục thì tự chuyển và nhớ cho lần sau.
   - Chỉ tắt phần trang trí (intro, 3D, kính mờ, chuyển động nền). Không đụng logic thi, chấm, giám thị.
   - Lựa chọn lưu ở localStorage 'edu_lite': 'on' | 'off' | không có = tự động.
   ===================================================================== */
(function () {
  'use strict';
  var root = document.documentElement, LS = 'edu_lite', SLOW = 'edu_lite_slow';
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function put(k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { } }
  var mode = get(LS); if (mode !== 'on' && mode !== 'off') mode = 'auto';
  // Cờ "máy chậm" chỉ có giá trị 3 ngày: một lần máy bận không được khóa hiệu ứng mãi mãi (giá trị '1' của bản cũ cũng bị bỏ)
  function slowNow() { var t = +get(SLOW) || 0; if (t && Date.now() - t < 2592e5) return true; if (t) put(SLOW, null); return false; }
  var n = navigator, c = n.connection || {};
  var weak = (n.deviceMemory && n.deviceMemory <= 4) || (n.hardwareConcurrency && n.hardwareConcurrency <= 4) || c.saveData === true || slowNow();
  var lite = mode === 'on' || (mode === 'auto' && !!weak);
  if (lite) root.classList.add('edu-lite');

  function examOpen() {
    var ex = document.getElementById('examRoomScreen');
    return !!(ex && getComputedStyle(ex).display !== 'none');
  }
  function enable() {
    if (lite) return;
    lite = true; root.classList.add('edu-lite');
    window.dispatchEvent(new CustomEvent('edu:lite'));
  }
  function setMode(m) {
    mode = m; put(LS, m === 'auto' ? null : m);
    if (m !== 'on') put(SLOW, null);
    if (m === 'on') enable();
    else if (lite && !examOpen()) location.reload(); // dựng lại hiệu ứng từ đầu; không bao giờ tải lại khi đang thi
    paint();
  }
  function paint() {
    var lb = document.getElementById('settingsLiteLabel');
    if (lb) lb.textContent = lite ? 'Đang bật: tắt 3D và hiệu ứng nền để web mượt hơn' : 'Đang tắt: hiển thị đủ hiệu ứng';
    document.querySelectorAll('[data-lite-mode]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-lite-mode') === mode)); });
  }

  // Đo 2 lượt × 2 giây ở sảnh; chỉ kết luận "máy chậm" khi CẢ HAI lượt đều chậm
  function probe() {
    if (lite || mode !== 'auto') return;
    var bad = 0, round = 0;
    function run() {
      if (lite || mode !== 'auto' || examOpen()) return;
      if (document.hidden || root.classList.contains('hp-intro')) { setTimeout(run, 3000); return; }
      var t0 = performance.now(), frames = 0, hid = false;
      (function f(t) {
        frames++; if (document.hidden) hid = true;
        if (t - t0 < 2000) return requestAnimationFrame(f);
        if (hid) { setTimeout(run, 3000); return; }
        round++; if (frames / ((t - t0) / 1000) < 25) bad++;
        if (round < 2) { setTimeout(run, 1500); return; }
        if (bad === 2) { put(SLOW, String(Date.now())); enable(); paint(); }
      })(t0);
    }
    setTimeout(run, 3000);
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('[data-lite-mode]').forEach(function (b) { b.addEventListener('click', function () { setMode(b.getAttribute('data-lite-mode')); }); });
    paint();
  });
  window.addEventListener('load', probe);
  window.EduLite = { get on() { return lite; }, get mode() { return mode; }, setMode: setMode };
})();
