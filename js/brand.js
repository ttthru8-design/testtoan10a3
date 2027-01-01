/* =====================================================================
   Heliora — nhận diện chính thức
   - HelioraBrand.mark()  : biểu tượng dạng SVG, lấy màu chữ của nơi đặt nó.
   - HelioraBrand.clean() : lọc cấu hình chân trang; bảng quản trị dùng đúng hàm này khi lưu.
   - HelioraOfficialFooter: chân trang duy nhất của cả web. Không gắn vào phòng thi, phiếu OMR,
     phòng học trực tuyến, bảng trắng hay công cụ toàn màn hình.
   Chỉ đọc các trường công khai trong mục officialFooter của site_settings.
   ===================================================================== */
(function () {
  'use strict';
  if (window.HelioraBrand) return;
  var doc = document, root = doc.documentElement;
  var DEFAULTS = {
    enabled: true, description: 'An integrated learning universe.', developer: 'Tùng Lâm',
    copyright: 'Heliora. All rights reserved.', version: '2027.1', historyUrl: 'cap-nhat.html',
    zalo: '0354293028', zaloUrl: 'https://zalo.me/0354293028', phone: '0354293028', phoneUri: 'tel:+84354293028', facebookUrl: 'https://www.facebook.com/tran.tung.lam.70016', facebookName: 'Trần Tùng Lâm', email: '',
    show: { zalo: true, phone: true, facebook: true, email: true }
  };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  function https(v, hosts) { // chỉ nhận https và đúng tên miền của dịch vụ
    try { var u = new URL(String(v || '').trim()); return u.protocol === 'https:' && !u.username && !u.port && hosts.test(u.hostname) ? u.href : ''; } catch (e) { return ''; }
  }
  function facebook(v) { var u = https(v, /^((www|m|web)\.)?facebook\.com$/); return u && new URL(u).pathname.length > 1 ? u : ''; }
  function history(v) { v = String(v || '').trim(); return /^[a-z0-9_-]+\.html([?#][\w=&.-]*)?$/i.test(v) ? v : https(v, /\./); }
  function clean(c) {
    c = c && typeof c === 'object' ? c : {}; var D = DEFAULTS, s = c.show || {};
    var text = function (k, n) { return c[k] == null ? D[k] : String(c[k]).replace(/\s+/g, ' ').trim().slice(0, n); };
    var num = function (k) { var v = text(k, 24); return /^\+?[\d .]{8,20}$/.test(v) ? v : ''; }, raw = function (k) { return c[k] == null ? D[k] : c[k]; };
    var tel = String(raw('phoneUri')).replace(/[\s.]/g, ''), mail = text('email', 120);
    return {
      enabled: c.enabled !== false, description: text('description', 120), developer: text('developer', 60), copyright: text('copyright', 120), version: text('version', 30), historyUrl: history(raw('historyUrl')),
      zalo: num('zalo'), zaloUrl: https(raw('zaloUrl'), /^zalo\.me$/), phone: num('phone'), phoneUri: /^tel:\+?\d{8,15}$/.test(tel) ? tel : '',
      facebookUrl: facebook(raw('facebookUrl')), facebookName: text('facebookName', 60), email: /^[^\s@<>"']+@[^\s@<>"']+\.[a-z]{2,}$/i.test(mail) ? mail : '',
      show: { zalo: s.zalo !== false, phone: s.phone !== false, facebook: s.facebook !== false, email: s.email !== false }
    };
  }
  function mark(cls) {
    return '<svg class="hm' + (cls ? ' ' + cls : '') + '" viewBox="0 0 64 64" aria-hidden="true" focusable="false"><path class="hm-h" fill="currentColor" d="M19 6.08A29 29 0 0 0 19 57.92V45H45V57.92A29 29 0 0 0 45 6.08V36H19Z"/><path class="hm-s" d="M22.5 32.5A9.5 9.5 0 0 1 41.5 32.5Z"/></svg>';
  }

  /* ---------- Chân trang ---------- */
  var KEY = 'hl_footer_v1', STAMP = 'hl_footer_at', el = null, cfg = null;
  var t = function (vi, en) { var E = window.EduLang, m = E ? E.mode : 'vi'; return m === 'en' ? en : vi; };
  function link(name, value, href, aria, out) {
    return '<li><a href="' + esc(href) + '" aria-label="' + esc(aria) + '"' + (out ? ' target="_blank" rel="noopener noreferrer"' : '') + '><span>' + esc(name) + '</span> · <b>' + esc(value) + '</b></a></li>';
  }
  function html(c) {
    var li = '', tab = t(' (mở trang mới)', ' (opens in a new tab)');
    if (c.show.zalo && c.zalo && c.zaloUrl) li += link('Zalo', c.zalo, c.zaloUrl, t('Nhắn Zalo ', 'Message on Zalo ') + c.zalo + tab, true);
    if (c.show.phone && c.phone && c.phoneUri) li += link(t('Điện thoại', 'Phone'), c.phone, c.phoneUri, t('Gọi điện thoại ', 'Call ') + c.phone);
    if (c.show.facebook && c.facebookUrl) li += link('Facebook', c.facebookName || 'Facebook', c.facebookUrl, 'Facebook ' + c.facebookName + tab, true);
    if (c.show.email && c.email) li += link('Email', c.email, 'mailto:' + c.email, t('Gửi email tới ', 'Send an email to ') + c.email);
    var ver = c.version ? '<span>' + t('Phiên bản ', 'Version ') + esc(c.version) + '</span>' : '';
    if (c.historyUrl) ver += '<a href="' + esc(c.historyUrl) + '"' + (/^https/.test(c.historyUrl) ? ' target="_blank" rel="noopener noreferrer"' : '') + '>' + t('Có gì mới', 'What’s new') + '</a>';
    return '<div class="hof-in"><div class="hof-top"><div class="hof-id"><a class="hof-logo" href="index.html" aria-label="Heliora, ' + t('về trang chủ', 'home page') + '">' + mark() + '<b class="hw">Heliora</b></a>' +
      (c.description ? '<p>' + esc(c.description) + '</p>' : '') + (c.developer ? '<p class="hof-dev">' + t('Được phát triển bởi ', 'Developed by ') + esc(c.developer) + '</p>' : '') + '</div>' +
      (li ? '<div class="hof-ct"><h2>' + t('Liên hệ và hỗ trợ kỹ thuật', 'Contact and technical support') + '</h2><ul>' + li + '</ul></div>' : '') + '</div>' +
      '<div class="hof-end"><p>© ' + new Date().getFullYear() + ' ' + esc(c.copyright) + '</p>' + (ver ? '<p class="hof-ver">' + ver + '</p>' : '') + '</div></div>';
  }
  function ground() { // nền trang sáng thì dùng bản mực đậm; đo nền thật nên đúng cả khi trang đổi giao diện
    var v = [doc.body, root].map(function (n) { return (getComputedStyle(n).backgroundColor.match(/[\d.]+/g) || []).map(Number); }).filter(function (a) { return a.length === 3 || a[3] > .5; })[0];
    if (v) el.classList.toggle('hof-light', (v[0] * 299 + v[1] * 587 + v[2] * 114) / 255e3 > .6);
  }
  function paint() { if (el) { el.hidden = !cfg.enabled; var h = html(cfg); if (el._h !== h) { el._h = h; el.innerHTML = h; } } }
  function apply(c, save) { // gọi từ js/admin-studio.js (trang có sẵn cấu hình) và từ refresh()
    cfg = clean(c); paint();
    if (save !== false) try { localStorage.setItem(KEY, JSON.stringify(cfg)); localStorage.setItem(STAMP, String(Date.now())); } catch (e) { }
  }
  function script(src) { return new Promise(function (ok, no) { var s = doc.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; doc.head.appendChild(s); }); }
  function refresh() { // trang không nạp bảng quản trị: hỏi máy chủ tối đa 10 phút một lần, lỗi thì giữ bản đang có
    var at = 0; try { at = +localStorage.getItem(STAMP) || 0; } catch (e) { }
    if (window.SiteAdmin || Date.now() - at < 6e5) return;
    (window.EDUSTUDIO_CLOUD_CONFIG ? Promise.resolve() : script('js/cloud-config.js?v=5')).then(function () {
      var k = window.EDUSTUDIO_CLOUD_CONFIG;
      return fetch(k.supabaseUrl + '/rest/v1/rpc/site_config', { method: 'POST', headers: { apikey: k.supabaseAnonKey, 'Content-Type': 'application/json' }, body: '{"p_codes":[]}' });
    }).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (c) { if (c && typeof c === 'object') apply(c.officialFooter); }).catch(function () { });
  }
  function mount() {
    var page = (location.pathname.split('/').pop() || 'index').replace(/\.html$/, '') || 'index';
    if (el || window.top !== window || /^(phong-hoc|giang-sinh)$/.test(page) || !root.classList.contains('hl-shell')) return;
    var host = page === 'luyen-tap' ? doc.getElementById('lobbyScreen') : doc.body; if (!host) return; // sảnh ẩn thì chân trang ẩn theo
    try { cfg = clean(JSON.parse(localStorage.getItem(KEY) || 'null')); } catch (e) { cfg = clean(null); }
    if (window.SiteAdmin && SiteAdmin.getConfig) try { cfg = clean(SiteAdmin.getConfig().officialFooter); } catch (e) { }
    el = doc.createElement('footer'); el.className = 'hof'; el.setAttribute('data-no-i18n', ''); paint();
    var after = host === doc.body && [].slice.call(doc.body.children).filter(function (n) { return /^(MAIN|FOOTER)$/.test(n.tagName) || n.matches('.foot, .u-foot, .u-view, .hof-before'); }).pop();
    if (after) after.after(el); else host.appendChild(el);
    ground(); new MutationObserver(ground).observe(root, { attributes: true, attributeFilter: ['data-theme', 'class'] });
    if (window.EduLang) EduLang.onChange(paint);
    if (!('IntersectionObserver' in window)) { el.classList.add('hof-on'); return refresh(); }
    new IntersectionObserver(function (es, io) { if (es.some(function (x) { return x.isIntersecting; })) { io.disconnect(); refresh(); } }, { rootMargin: '900px' }).observe(el);
    new IntersectionObserver(function (es, io) { if (es.some(function (x) { return x.isIntersecting; })) { io.disconnect(); el.classList.add('hof-on'); } }, { threshold: .25 }).observe(el);
  }
  window.HelioraBrand = { DEFAULTS: DEFAULTS, clean: clean, mark: mark };
  window.HelioraOfficialFooter = { apply: apply, mount: mount, html: function (c) { return html(clean(c)); } };
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', mount); else mount();
})();
