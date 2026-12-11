/* =====================================================================
 *  embed.js — Thêm nút "Máy tính" nổi vào bất kỳ trang web nào.
 *
 *  Cách dùng (dán trước </body> của trang đề thi):
 *    <script src="/maytinh580/embed.js"></script>
 *
 *  Tuỳ chọn (thuộc tính data-* trên thẻ script):
 *    data-position="right" | "left"     vị trí nút (mặc định: right)
 *    data-label="Máy tính"              chữ trên nút
 *    data-open="true"                   mở sẵn khi tải trang
 *    data-color="#1d2433"               màu nút
 *    data-geo="true"                    thêm nút "Vẽ hình" mở trang vẽ hình
 *    data-button="false"                ẩn nút nổi (tự gọi MayTinh580.open())
 *
 *  Điều khiển bằng JavaScript:
 *    MayTinh580.open(); MayTinh580.close(); MayTinh580.toggle();
 * ===================================================================== */
(function () {
  'use strict';
  if (window.MayTinh580) return;
  var script = document.currentScript || (function () { var s = document.getElementsByTagName('script'); return s[s.length - 1]; })();
  var base = script.src.replace(/[^\/]*(\?.*)?$/, '');
  var url = base + 'index.html';
  var pos = script.getAttribute('data-position') === 'left' ? 'left' : 'right';
  var label = script.getAttribute('data-label') || 'Máy tính';
  var color = script.getAttribute('data-color') || '#1d2433';
  var openAtStart = script.getAttribute('data-open') === 'true';
  var showButton = script.getAttribute('data-button') !== 'false';
  var withGeo = script.getAttribute('data-geo') === 'true';

  var css = '' +
    '.mt580-btn{position:fixed;bottom:18px;' + pos + ':18px;z-index:2147483000;display:flex;align-items:center;gap:8px;' +
    'background:' + color + ';color:#fff;border:0;border-radius:28px;padding:12px 18px 12px 14px;font:600 15px/1 "Segoe UI",Roboto,Arial,sans-serif;' +
    'box-shadow:0 6px 18px rgba(0,0,0,.3);cursor:pointer}' +
    '.mt580-btn:hover{filter:brightness(1.15)}' +
    '.mt580-btn svg{width:20px;height:20px}' +
    '.mt580-win{position:fixed;bottom:76px;' + pos + ':18px;z-index:2147483001;width:384px;max-width:calc(100vw - 16px);' +
    'background:#141a27;border-radius:18px;box-shadow:0 16px 48px rgba(0,0,0,.45);display:none;flex-direction:column;overflow:hidden}' +
    '.mt580-win.open{display:flex}' +
    '.mt580-bar{display:flex;align-items:center;justify-content:space-between;padding:6px 8px 6px 14px;color:#cfd6e4;' +
    'font:600 12px "Segoe UI",Arial,sans-serif;cursor:move;user-select:none;touch-action:none;background:#0f1420}' +
    '.mt580-bar button{background:none;border:0;color:#cfd6e4;font-size:18px;line-height:1;cursor:pointer;padding:2px 6px;border-radius:6px}' +
    '.mt580-bar button:hover{background:rgba(255,255,255,.12)}' +
    '.mt580-win iframe{border:0;width:100%;height:740px;max-height:calc(100vh - 140px);display:block;background:transparent}' +
    '@media (max-width:520px){.mt580-win{left:0!important;right:0!important;bottom:0!important;top:auto!important;width:100%;max-width:100%;border-radius:16px 16px 0 0}' +
    '.mt580-win iframe{max-height:calc(100vh - 40px)}.mt580-btn{bottom:12px}}';
  var st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  var btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'mt580-btn';
  btn.setAttribute('aria-label', label);
  btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="4" y="2" width="16" height="20" rx="2"/><rect x="7" y="5" width="10" height="4" rx="1"/><path d="M8 13h.01M12 13h.01M16 13h.01M8 17h.01M12 17h.01M16 17h.01"/></svg><span>' + label + '</span>';

  var win = document.createElement('div');
  win.className = 'mt580-win';
  win.innerHTML = '<div class="mt580-bar"><span>Máy tính khoa học 580X</span><span><button type="button" data-a="reset" title="Về vị trí cũ">⤢</button><button type="button" data-a="close" title="Đóng">✕</button></span></div>';
  var frame = null;

  function ensureFrame() {
    if (frame) return;
    frame = document.createElement('iframe');
    frame.src = url;
    frame.title = 'Máy tính khoa học';
    frame.setAttribute('allow', 'clipboard-write');
    win.appendChild(frame);
  }
  function open() { ensureFrame(); win.classList.add('open'); btn.style.display = 'none'; if (geoBtn) geoBtn.style.display = 'none'; }
  function close() { win.classList.remove('open'); if (showButton) btn.style.display = ''; if (geoBtn) geoBtn.style.display = ''; }
  function toggle() { if (win.classList.contains('open')) close(); else open(); }

  btn.addEventListener('click', open);
  win.querySelector('[data-a="close"]').addEventListener('click', close);
  win.querySelector('[data-a="reset"]').addEventListener('click', function () {
    win.style.left = win.style.top = win.style.right = win.style.bottom = '';
  });

  // Kéo thả cửa sổ
  var bar = win.querySelector('.mt580-bar'), drag = null;
  bar.addEventListener('pointerdown', function (e) {
    if (e.target.closest('button') || window.innerWidth <= 520) return;
    var r = win.getBoundingClientRect();
    drag = { dx: e.clientX - r.left, dy: e.clientY - r.top };
    bar.setPointerCapture(e.pointerId);
    if (frame) frame.style.pointerEvents = 'none';
  });
  bar.addEventListener('pointermove', function (e) {
    if (!drag) return;
    var x = Math.max(0, Math.min(window.innerWidth - win.offsetWidth, e.clientX - drag.dx));
    var y = Math.max(0, Math.min(window.innerHeight - 40, e.clientY - drag.dy));
    win.style.left = x + 'px'; win.style.top = y + 'px'; win.style.right = 'auto'; win.style.bottom = 'auto';
  });
  function endDrag() { drag = null; if (frame) frame.style.pointerEvents = ''; }
  bar.addEventListener('pointerup', endDrag);
  bar.addEventListener('pointercancel', endDrag);

  // Nhận chiều cao thật của máy tính
  window.addEventListener('message', function (ev) {
    if (!frame || ev.source !== frame.contentWindow) return;
    var d = ev.data;
    if (d && d.mt580x === 'size' && d.h) frame.style.height = Math.ceil(d.h) + 'px';
  });

  // Nút "Vẽ hình" (tuỳ chọn data-geo="true"): mở trang vẽ hình trong khung lớn
  var geoBtn = null, geoWin = null;
  if (withGeo) {
    var gcss = document.createElement('style');
    gcss.textContent = '.mt580-geo{position:fixed;bottom:18px;' + pos + ':' + (showButton ? 160 : 18) + 'px;z-index:2147483000;display:flex;align-items:center;gap:6px;background:#2563eb;color:#fff;border:0;border-radius:28px;padding:12px 18px;font:600 15px/1 "Segoe UI",Roboto,Arial,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.3);cursor:pointer}' +
      '.mt580-gwin{position:fixed;inset:3vh 3vw;z-index:2147483002;background:#0f172a;border-radius:16px;box-shadow:0 20px 60px rgba(0,0,0,.5);display:none;flex-direction:column;overflow:hidden}' +
      '.mt580-gwin.open{display:flex}.mt580-gwin .mt580-bar{cursor:default}.mt580-gwin iframe{flex:1;width:100%;border:0;background:#fff}' +
      '@media (max-width:520px){.mt580-gwin{inset:0;border-radius:0}.mt580-geo{bottom:12px}}';
    document.head.appendChild(gcss);
    geoBtn = document.createElement('button');
    geoBtn.type = 'button'; geoBtn.className = 'mt580-geo'; geoBtn.innerHTML = '📐 <span>Vẽ hình</span>';
    geoWin = document.createElement('div'); geoWin.className = 'mt580-gwin';
    geoWin.innerHTML = '<div class="mt580-bar"><span>Vẽ hình Toán học</span><span><button type="button" data-g="tab" title="Mở tab mới">↗</button><button type="button" data-g="close" title="Đóng">✕</button></span></div>';
    var gframe = null;
    geoBtn.addEventListener('click', function () {
      if (!gframe) { gframe = document.createElement('iframe'); gframe.src = base + 'hinh-hoc.html'; gframe.title = 'Vẽ hình'; geoWin.appendChild(gframe); }
      geoWin.classList.add('open');
    });
    geoWin.querySelector('[data-g="close"]').addEventListener('click', function () { geoWin.classList.remove('open'); });
    geoWin.querySelector('[data-g="tab"]').addEventListener('click', function () { window.open(base + 'hinh-hoc.html', '_blank'); });
  }

  function mount() {
    if (geoBtn) { document.body.appendChild(geoBtn); document.body.appendChild(geoWin); }
    if (!showButton) btn.style.display = 'none';
    document.body.appendChild(btn);
    document.body.appendChild(win);
    if (openAtStart) open();
  }
  if (document.body) mount(); else document.addEventListener('DOMContentLoaded', mount);

  window.MayTinh580 = { open: open, close: close, toggle: toggle };
})();
