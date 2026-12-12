// Dựng js/vendor/lucide-mini.js: chỉ gồm biểu tượng trang thật sự dùng (bản đầy đủ có ~1.500 cái).
// Chạy: npm i lucide@0.460.0 && node tools/lucide/build.js <đường dẫn node_modules/lucide/dist/umd/lucide.js>
const fs = require('fs'), path = require('path'), root = path.resolve(__dirname, '../..');
const full = require(path.resolve(process.argv[2]));
const names = new Set(['volume-x', 'volume-2']);
(function walk(d) {
  for (const f of fs.readdirSync(d, { withFileTypes: true })) {
    if (/^(\.git|images|tools|vendor|node_modules)$/.test(f.name)) continue;
    const p = path.join(d, f.name);
    if (f.isDirectory()) walk(p);
    else if (/\.(js|html)$/.test(f.name)) {
      const s = fs.readFileSync(p, 'utf8');
      for (const m of s.matchAll(/data-lucide=\\?["']([a-z0-9-]+)/g)) names.add(m[1]);
      if (/[\\/]learn[\\/]/.test(p)) for (const m of s.matchAll(/\bicon["']?\s*:\s*["']([a-z0-9-]+)["']/g)) names.add(m[1]);
    }
  }
})(root);
const pascal = s => s.replace(/(^|-)([a-z0-9])/g, (_, a, b) => b.toUpperCase());
const out = {}, miss = [];
for (const n of [...names].sort()) { const ic = full.icons[pascal(n)]; if (ic) out[n] = ic[2] && ic[0] === 'svg' ? ic[2] : ic; else miss.push(n); }
const code = `/* lucide 0.460.0 (ISC License, https://lucide.dev) — bản rút gọn ${Object.keys(out).length} biểu tượng, sinh bởi tools/lucide/build.js */
(function () {
  'use strict';
  var I = ${JSON.stringify(out)};
  var NS = 'http://www.w3.org/2000/svg', FULL = 'https://unpkg.com/lucide@0.460.0/dist/umd/lucide.min.js', warned = {}, loading = false, fullIcons = null;
  var BASE = { xmlns: NS, width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' };
  function node(name) {
    if (Object.prototype.hasOwnProperty.call(I, name)) return I[name];
    if (fullIcons) { var ic = fullIcons[name.replace(/(^|-)([a-z0-9])/g, function (_, a, b) { return b.toUpperCase(); })]; if (ic) return (I[name] = ic[0] === 'svg' ? ic[2] : ic); }
    return null;
  }
  // Gặp biểu tượng chưa có trong bản rút gọn → nạp bản đầy đủ một lần rồi vẽ tiếp
  function loadFull() {
    if (loading || fullIcons) return; loading = true;
    var mini = window.lucide, s = document.createElement('script'); s.src = FULL;
    s.onload = function () { var f = window.lucide; window.lucide = mini; fullIcons = (f && f !== mini && f.icons) || {}; mini.createIcons(); };
    s.onerror = function () { loading = false; };
    document.head.appendChild(s);
  }
  function draw(el) {
    var name = el.getAttribute('data-lucide'); if (!name) return;
    if (el.namespaceURI === NS && el.classList.contains('lucide-' + name)) return; // đã vẽ → không vẽ lại
    var kids = node(name);
    if (!kids) { if (!fullIcons) loadFull(); else if (!warned[name]) { warned[name] = 1; console.warn('lucide: không có biểu tượng', name); } return; }
    var svg = document.createElementNS(NS, 'svg'), k, i, at = el.attributes;
    for (k in BASE) if (k !== 'xmlns') svg.setAttribute(k, BASE[k]);
    for (i = 0; i < at.length; i++) if (at[i].name !== 'xmlns') svg.setAttribute(at[i].name, at[i].value);
    svg.setAttribute('class', ('lucide lucide-' + name + ' ' + (el.getAttribute('class') || '').replace(/(^|\\s)lucide(-[a-z0-9-]+)?(?=\\s|$)/g, ' ').trim()).trim());
    for (i = 0; i < kids.length; i++) { var c = document.createElementNS(NS, kids[i][0]); for (k in kids[i][1]) c.setAttribute(k, kids[i][1][k]); svg.appendChild(c); }
    if (el.parentNode) el.parentNode.replaceChild(svg, el);
  }
  window.lucide = { createIcons: function () { var l = document.querySelectorAll('[data-lucide]'); for (var i = 0; i < l.length; i++) draw(l[i]); } };
})();
`;
fs.mkdirSync(path.join(root, 'js/vendor'), { recursive: true });
fs.writeFileSync(path.join(root, 'js/vendor/lucide-mini.js'), code);
console.log(Object.keys(out).length, 'icons', code.length, 'bytes; missing:', miss.join(',') || 'none');
console.log('sample', JSON.stringify(full.icons.Zap).slice(0, 160));
