/* Người được mời vào phòng học mà chưa đăng nhập: phong-hoc.html đưa sang hoc-tap.html?phong=<mã>.
   Mở sẵn hộp tài khoản, đăng nhập xong thì đưa về đúng phòng. Trang mở bình thường thì tệp này không làm gì. */
(function () {
  'use strict';
  const asked = new URLSearchParams(location.search);
  if (!asked.has('phong')) return;
  const code = asked.get('phong').replace(/[^0-9A-Za-z]/g, '').slice(0, 8).toUpperCase();
  const back = 'phong-hoc.html' + (code ? '?ma=' + code : '');
  let leaving = false;
  function check() {
    const auth = window.CloudAuth;
    if (leaving || !auth || !auth.isLoggedIn()) return;
    leaving = true;
    const since = Date.now();
    // Chờ lưu xong hồ sơ rồi mới rời trang, tối đa 5 giây
    (function wait() {
      if (auth.getState().syncStatus === 'syncing' && Date.now() - since < 5000) { setTimeout(wait, 120); return; }
      if (auth.isLoggedIn()) location.replace(back); else leaving = false;
    })();
  }
  window.addEventListener('edustudio:auth-changed', check);
  function open() {
    const auth = window.CloudAuth;
    if (!auth) return;
    check();
    if (!leaving) auth.openModal(asked.has('moi') ? 'register' : 'login', 'Phòng học trực tuyến');
  }
  // Máy còn phiên cũ: đợi khôi phục để không hiện nhầm hộp đăng nhập
  const begin = () => { const auth = window.CloudAuth; if (auth && auth.getState().restoring) setTimeout(begin, 120); else open(); };
  if (document.readyState === 'complete') begin(); else window.addEventListener('load', begin);
})();
