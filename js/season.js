/* =====================================================================
   Heliora — lớp giao diện theo mùa (Christmas Edition)
   - MỘT chỗ chỉnh ngày: SEASON bên dưới. Ngoài khoảng from–to: không nạp CSS, không vẽ gì, web như thường.
   - js/shell.js nạp tệp này. Hiệu ứng CHỈ có ở các trang trong ZONES; trang luyện đề / thi không bao giờ có.
   - Tắt/bật: localStorage 'hl_season' = '<id>:off'. Tôn trọng prefers-reduced-motion và chế độ nhẹ (đứng yên).
   - Xem thử ngày khác mà không đổi đồng hồ: thêm ?xmas-date=2027-01-07 vào địa chỉ.
   ===================================================================== */
(function () {
  'use strict';
  var SEASON = { id: 'xmas-2026', from: '2026-12-14', to: '2027-01-06', page: 'giang-sinh.html' }; // tính cả hai ngày đầu và cuối, theo giờ trên máy
  var ZONES = { index: '#heroPin', 'mon-hoc': '.sj-top', 'giang-sinh': '#xqSky' };
  var CSS = 'css/season.css?v=2', KEY = 'hl_season';

  if (window.HelioraSeason) return;
  var doc = document, root = doc.documentElement, E = window.EduLang, L = function (o) { return E ? E.L(o) : o.vi; };
  var p2 = function (n) { return (n < 10 ? '0' : '') + n; }, now = new Date();
  var asked = /[?&]xmas-date=(\d{4}-\d\d-\d\d)\b/.exec(location.search);
  var today = asked ? asked[1] : now.getFullYear() + '-' + p2(now.getMonth() + 1) + '-' + p2(now.getDate());
  var active = today >= SEASON.from && today <= SEASON.to;
  var page = (location.pathname.split('/').pop() || 'index').replace(/\.html$/, '') || 'index', zone = ZONES[page];
  var on = true; try { on = localStorage.getItem(KEY) !== SEASON.id + ':off'; } catch (e) { }

  var api = window.HelioraSeason = {
    id: SEASON.id, active: active, get on() { return active && on; }, set: set, button: function () { return ''; }
  };
  if (!active) return;

  // ---------- Lối vào Christmas Quest trong menu (mọi trang; phòng thi vốn đã ẩn menu) ----------
  var S = window.HelioraShell;
  if (S && S.NAV) S.NAV[0].items.unshift({ h: SEASON.page, t: { vi: 'Christmas Quest', en: 'Christmas Quest' }, d: { vi: '20 câu đố Giáng sinh, không cần đăng nhập', en: '20 Christmas puzzles, no sign-in needed' } });
  if (!zone) return;

  // ---------- Nút bật/tắt: nằm cạnh nút ngôn ngữ ----------
  api.button = function () {
    var t = L(on ? { vi: 'Tắt giao diện Giáng sinh', en: 'Turn off the Christmas theme' } : { vi: 'Bật giao diện Giáng sinh', en: 'Turn on the Christmas theme' });
    return '<button type="button" class="hl-xm" data-hl-season aria-pressed="' + on + '" aria-label="' + t + '" title="' + t + '"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9M9.6 4.6 12 7l2.4-2.4M9.6 19.4 12 17l2.4 2.4M4.4 11.2l3.3-.9-.9-3.3M19.6 12.8l-3.3.9.9 3.3M4.4 12.8l3.3.9-.9 3.3M19.6 11.2l-3.3-.9.9-3.3"/></svg></button>';
  };
  doc.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-hl-season]'); if (!b) return;
    var sel = b.closest('.hl-top') ? '.hl-top' : b.closest('.hl-pane') ? '.hl-pane' : '.hl-rail';
    set(!on); var n = doc.querySelector(sel + ' [data-hl-season]'); if (n) n.focus({ preventScroll: true });
  });
  function set(v) {
    on = !!v; try { if (on) localStorage.removeItem(KEY); else localStorage.setItem(KEY, SEASON.id + ':off'); } catch (e) { }
    apply();
  }

  // ---------- Rừng thông: dựng bằng số cố định nên lần nào cũng giống nhau ----------
  function wood() {
    var seed = 7, r = function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    function pine(x, base, h) {
      var w = h * .23, n = 5, a = [], b = [], i, y, k;
      for (i = 0; i < n; i++) { // mỗi tầng: thò ra rồi thụt vào
        k = (i + 1) / n; y = base - h * .1 - h * .9 * (1 - k);
        a.push((x - w * k) .toFixed(1) + ' ' + (y + h * .02).toFixed(1)); if (i < n - 1) a.push((x - w * k * .52).toFixed(1) + ' ' + (y - h * .012).toFixed(1));
        b.push((x + w * k).toFixed(1) + ' ' + (y + h * .02).toFixed(1)); if (i < n - 1) b.push((x + w * k * .52).toFixed(1) + ' ' + (y - h * .012).toFixed(1));
      }
      return 'M' + x.toFixed(1) + ' ' + (base - h).toFixed(1) + 'L' + a.join('L') + 'L' + (x - h * .022).toFixed(1) + ' ' + (base - h * .08).toFixed(1) + 'V' + base + 'H' + (x + h * .022).toFixed(1) + 'V' + (base - h * .08).toFixed(1) + 'L' + b.reverse().join('L') + 'Z';
    }
    function row(step, lo, hi, base) { var d = '', x = -20; while (x < 1640) { d += pine(x, base, lo + r() * r() * (hi - lo)); x += step * (.55 + r() * .9); } return d; }
    var far = row(34, 34, 78, 168), near = row(62, 46, 104, 182), X = 846, H = 128, B = 184, bulbs = '';
    [[-.06, .74], [.05, .66], [-.11, .5], [.02, .53], [.13, .46], [-.17, .27], [-.05, .31], [.08, .28], [.19, .22]].forEach(function (p, i) { bulbs += '<circle class="xm-tw" style="--d:' + (i * .7 % 3.1).toFixed(1) + 's" cx="' + (X + p[0] * H) + '" cy="' + (B - p[1] * H) + '" r="1.9"/>'; });
    return '<svg class="xm-wood" viewBox="0 0 1600 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path class="w1" d="' + far + '"/><path class="g1" d="M0 168C260 150 520 172 800 164S1340 150 1600 166V200H0Z"/><path class="w2" d="' + near + '"/><path class="w3" d="' + pine(X, B, H) + '"/><path class="g2" d="M0 184C220 172 470 188 760 182S1300 172 1600 184V200H0Z"/>' + bulbs +
      '<path class="xm-top" d="M' + X + ' ' + (B - H - 12) + 'l2.2 8.8 8.8 2.2-8.8 2.2-2.2 8.8-2.2-8.8-8.8-2.2 8.8-2.2z"/></svg>';
  }

  // ---------- Tuyết: một canvas, chỉ chạy khi thật sự nhìn thấy ----------
  var calmQ = matchMedia('(prefers-reduced-motion: reduce)');
  function still() { return calmQ.matches || !!(window.EduLite && window.EduLite.on); }
  function Snow(host) {
    var cv = doc.createElement('canvas'), g = cv.getContext('2d'), fl = [], W = 0, H = 0, raf = 0, last = 0, seen = true, dead = false, boost = 0;
    cv.className = 'xm-snow'; cv.setAttribute('aria-hidden', 'true');
    function size() {
      var b = host.getBoundingClientRect(), q = Math.min(1.5, devicePixelRatio || 1); W = b.width; H = b.height; if (!W || !H) return;
      cv.width = W * q; cv.height = H * q; g.setTransform(q, 0, 0, q, 0, 0); g.fillStyle = '#eaf1ff';
      var n = W < 768 ? 22 : Math.min(72, Math.round(W * H / 15000)); // điện thoại: ít hạt
      while (fl.length < n) fl.push(flake(true)); fl.length = n; kick();
    }
    function flake(any) { var z = Math.random(); z = z * z; return { x: Math.random() * W, y: any ? Math.random() * H : -6, z: z, r: .7 + z * 1.9, v: 13 + z * 27, s: 5 + Math.random() * 12, p: Math.random() * 6.3, a: .22 + z * .5 }; }
    function frame(t) {
      raf = 0; if (dead || !seen || doc.hidden || still()) { last = 0; return; }
      var d = last ? Math.min(.05, (t - last) / 1000) : 0; last = t;
      if (!root.classList.contains('hp-intro') && !host.hasAttribute('data-far')) { // nhường khung hình cho intro
        g.clearRect(0, 0, W, H); boost = Math.max(0, boost - d * .35);
        for (var i = 0; i < fl.length; i++) {
          var f = fl[i]; f.p += d * .7; f.y += f.v * d * (1 + boost); f.x += Math.sin(f.p) * f.s * d;
          if (f.y > H + 5) { fl[i] = f = flake(); } if (f.x < -8) f.x = W + 6; else if (f.x > W + 8) f.x = -6;
          g.globalAlpha = f.a * Math.min(1, (H - f.y) / 70 + .12); g.beginPath(); g.arc(f.x, f.y, f.r, 0, 6.2832); g.fill();
        }
      }
      raf = requestAnimationFrame(frame);
    }
    function kick() { if (!raf && !dead && seen && !doc.hidden && !still()) { last = 0; raf = requestAnimationFrame(frame); } }
    var io = new IntersectionObserver(function (e) { seen = e[0].isIntersecting; kick(); }), ro = new ResizeObserver(size);
    function wake() { if (still()) g.clearRect(0, 0, W, H); kick(); }
    doc.addEventListener('visibilitychange', kick); calmQ.addEventListener('change', wake); window.addEventListener('edu:lite', wake);
    this.el = cv; this.start = function () { io.observe(host); ro.observe(host); };
    this.gust = function () { boost = 2.4; };
    this.stop = function () { dead = true; cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); doc.removeEventListener('visibilitychange', kick); calmQ.removeEventListener('change', wake); window.removeEventListener('edu:lite', wake); cv.remove(); };
    this.running = function () { return !!raf; };
  }

  // ---------- Lời mời chơi Quest ở trang chủ ----------
  function invite() {
    var hero = page === 'index' && doc.getElementById('hero'); if (!hero) return;
    var el = doc.getElementById('xmInvite'); if (!el) { el = doc.createElement('section'); el.id = 'xmInvite'; el.className = 'wrap xm-inv'; el.setAttribute('aria-labelledby', 'xmH'); hero.after(el); }
    var n = 0; try { n = Object.keys((JSON.parse(localStorage.getItem('hl_xmas_2026') || '{}') || {}).a || {}).length; } catch (e) { }
    var dots = ''; for (var i = 0; i < 20; i++) dots += '<i' + (i < n ? ' class="on"' : '') + '></i>';
    el.innerHTML = '<div><h2 id="xmH">Christmas Quest</h2><p>' + L({ vi: 'Cây thông này có 20 bóng đèn. Mỗi câu đố Toán, Lí, Hóa hoặc chuyện Giáng sinh thắp một bóng. Khoảng 8 phút, không cần đăng nhập.', en: 'This tree has 20 lights. Each maths, physics, chemistry or Christmas-story puzzle switches one on. About 8 minutes, no sign-in needed.' }) + '</p></div><div class="xm-go"><div class="xm-dots" aria-hidden="true">' + dots + '</div><a class="b1" href="' + SEASON.page + '">' +
      (n >= 20 ? L({ vi: 'Xem cây thông của bạn', en: 'See your tree' }) : n ? L({ vi: 'Chơi tiếp, đã thắp ' + n + '/20', en: 'Continue, ' + n + '/20 answered' }) : L({ vi: 'Bắt đầu thắp đèn', en: 'Light the first bulb' })) + '</a></div>';
  }

  // ---------- Lắp và tháo ----------
  var snow = null, trees = null, host = null;
  function apply() {
    root.classList.toggle('xm', on);
    host = host || doc.querySelector(zone);
    if (on && host && !snow) {
      snow = new Snow(host);
      if (page === 'mon-hoc') host.querySelector('.sj-stage').after(snow.el);
      else { trees = doc.createElement('div'); trees.className = 'xm-scene'; trees.setAttribute('aria-hidden', 'true'); trees.innerHTML = wood(); trees.prepend(snow.el); var o = host.querySelector('.orrery'); if (o) o.after(trees); else host.prepend(trees); }
      snow.start();
    }
    if (!on && snow) { snow.stop(); snow = null; if (trees) { trees.remove(); trees = null; } }
    if (S && S.repaint) S.repaint();
  }
  api.gust = function () { if (snow) snow.gust(); };
  api.state = function () { return { on: on, snowing: !!snow && snow.running(), still: still() }; };

  var link = doc.createElement('link'); link.rel = 'stylesheet'; link.href = CSS;
  link.onload = function () { apply(); invite(); }; // CSS hỏng thì không gắn gì cả
  doc.head.appendChild(link);
  if (E) E.onChange(invite);
})();
