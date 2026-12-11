/* geo-app.js — chuyển tab, thanh công cụ trên cùng, phím tắt */
(function () {
  'use strict';
  var cur = '2d';
  var views = { '2d': document.getElementById('v2d'), '3d': document.getElementById('v3d') };
  function api() { return cur === '2d' ? window.Geo2D : window.Geo3D; }
  function show(t) {
    cur = t;
    document.querySelectorAll('.gtabs button').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-tab') === t); });
    views['2d'].hidden = t !== '2d'; views['3d'].hidden = t !== '3d';
    try { localStorage.setItem('geo_tab', t); } catch (e) { /* */ }
    requestAnimationFrame(function () { api().show(); });
  }
  document.querySelectorAll('.gtabs button').forEach(function (b) { b.addEventListener('click', function () { show(b.getAttribute('data-tab')); }); });
  document.getElementById('btnUndo').onclick = function () { api().undo(); };
  document.getElementById('btnRedo').onclick = function () { api().redo(); };
  document.getElementById('btnPng').onclick = function () { api().exportPng(); };
  document.getElementById('btnClear').onclick = function () { api().clear(); };
  document.getElementById('btnHelp').onclick = function () {
    var m = document.getElementById('modal');
    document.getElementById('mTitle').textContent = 'Hướng dẫn nhanh';
    document.getElementById('mBody').innerHTML =
      '<div class="help"><b>Hình phẳng · Tọa độ · Đồ thị</b><ul>' +
      '<li>Chọn công cụ ở cột trái rồi bấm lên hình. Bấm lên đường thẳng/đường tròn sẽ tạo điểm nằm trên hình; bấm vào chỗ hai hình cắt nhau sẽ tạo giao điểm.</li>' +
      '<li>Công cụ <b>Chọn/kéo</b>: kéo điểm để thay đổi hình, mọi hình phụ thuộc (trung điểm, đường vuông góc…) tự cập nhật. Kéo nền để trượt, cuộn chuột để phóng to.</li>' +
      '<li>Ô lệnh: <code>y=x^2−4x+3</code>, <code>(x−1)^2+y^2=4</code>, <code>A=(2;3)</code>, <code>M=TrungDiem(A;B)</code>…</li>' +
      '<li>Bấm vào một hình để đổi màu, nét đứt, hiện độ dài/diện tích, đổi tên.</li></ul>' +
      '<b>Hình không gian 3D</b><ul>' +
      '<li>Chọn khối mẫu (chóp, lăng trụ, lập phương, nón, trụ, cầu…) rồi bấm <b>Vẽ khối này</b>.</li>' +
      '<li>Kéo để xoay, cuộn để phóng to, chuột phải hoặc Shift+kéo để dời hình. Nét khuất tự động vẽ đứt.</li>' +
      '<li>Dựng thêm: trung điểm, hình chiếu, giao điểm, nối đoạn, tô mặt phẳng.</li>' +
      '<li>Tính: độ dài, góc, góc giữa đường – mặt, khoảng cách, thể tích. Kết quả hiện dạng chính xác (phân số, căn).</li></ul>' +
      '<b>Phím tắt</b>: Ctrl+Z hoàn tác · Ctrl+Y làm lại · Delete xoá hình đang chọn · Esc huỷ thao tác.</div>';
    m.hidden = false;
    document.getElementById('mOk').onclick = function () { m.hidden = true; };
    document.getElementById('mCancel').onclick = function () { m.hidden = true; };
  };
  document.addEventListener('keydown', function (e) {
    var t = e.target;
    if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT')) return;
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); api().undo(); }
    else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') { e.preventDefault(); api().redo(); }
    else if (e.key === 'Escape') api().escape();
    else if ((e.key === 'Delete' || e.key === 'Backspace') && cur === '2d') window.Geo2D.deleteSelected();
  });
  window.addEventListener('resize', function () { api().resize(); });
  var t0 = '2d';
  try { t0 = localStorage.getItem('geo_tab') || '2d'; } catch (e) { t0 = '2d'; }
  show(t0 === '3d' ? '3d' : '2d');
})();
