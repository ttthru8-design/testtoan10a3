/* =====================================================================
 *  MathNote Studio — Xuất SVG / PNG / PDF
 * ===================================================================== */
(function (root) {
  'use strict';
  var MN = root.MN, U = MN.U;

  // CSS tối thiểu cho chữ & công thức khi xuất (đồng bộ với mathnote.css)
  var TEXT_CSS = [
    '.x-text{font:16px/1.5 Lora,"Be Vietnam Pro",Georgia,serif;color:#1c1917;word-wrap:break-word;box-sizing:border-box;padding:4px 6px}',
    '.x-text h1{font-size:1.6em;margin:.2em 0;font-weight:700;color:#7f1d1d}.x-text h2{font-size:1.3em;margin:.2em 0;font-weight:700}',
    '.x-text p,.x-text div{margin:0}.x-text ul,.x-text ol{margin:.2em 0;padding-left:1.4em}',
    '.x-text.box-note{background:#fffbeb;border:1px solid #fcd34d;border-radius:8px;padding:8px 12px}',
    '.x-text.box-emph{border:2px solid #9f1239;border-radius:6px;padding:8px 12px}',
    '.x-text.box-memo{background:#fdf2f8;border-left:5px solid #9f1239;border-radius:4px;padding:8px 12px}',
    '.x-text.box-title{border-bottom:2px solid #9f1239;padding-bottom:4px}',
    '.x-formula{color:#1c1917;white-space:nowrap;padding:4px 6px;box-sizing:border-box}.x-formula .katex-display{margin:0}',
    '.mth{display:inline-block}'
  ].join('');

  function loadKatexExportCSS() {
    return new Promise(function (res) {
      if (root.MN_KATEX_EXPORT_CSS) return res(root.MN_KATEX_EXPORT_CSS);
      var s = document.createElement('script');
      s.src = 'lib/katex/katex-export.js';
      s.onload = function () { res(root.MN_KATEX_EXPORT_CSS || ''); };
      s.onerror = function () { res(''); };
      document.head.appendChild(s);
    });
  }

  function bgDefs(page, W, H, mode) {
    if (mode === 'transparent') return '';
    var out = '<rect width="' + W + '" height="' + H + '" fill="#ffffff"/>';
    if (mode !== 'paper') return out;
    var m = page.margin || 0, g = 28;
    if (page.bg === 'lined') {
      var d = ''; for (var y = 96; y < H - 20; y += 30) d += 'M' + m + ' ' + y + 'H' + (W - m);
      out += '<path d="' + d + '" stroke="#bfdbfe" stroke-width="1"/>';
      if (m) out += '<path d="M' + (m + 30) + ' 0V' + H + '" stroke="#fca5a5" stroke-width="1"/>';
    } else if (page.bg === 'grid') {
      var d2 = ''; for (var x = g; x < W; x += g) d2 += 'M' + x + ' 0V' + H; for (var y2 = g; y2 < H; y2 += g) d2 += 'M0 ' + y2 + 'H' + W;
      out += '<path d="' + d2 + '" stroke="#e7e5e4" stroke-width="0.8"/>';
    } else if (page.bg === 'dot') {
      var c = ''; for (var x3 = g; x3 < W; x3 += g) for (var y3 = g; y3 < H; y3 += g) c += 'M' + x3 + ' ' + y3 + 'h0.01';
      out += '<path d="' + c + '" stroke="#a8a29e" stroke-width="2.2" stroke-linecap="round"/>';
    }
    return out;
  }

  // Dựng SVG của một trang. app cung cấp: itemEl(id) để đo chiều cao chữ, renderers
  function pageSVG(app, page, opt) {
    opt = opt || {};
    var W = app.doc.paper.w, H = app.doc.paper.h;
    return loadKatexExportCSS().then(function (katexCss) {
      var parts = [bgDefs(page, W, H, opt.bg || 'paper')];
      page.items.forEach(function (it) {
        if (it.hidden) return;
        if (it.type === 'stroke' || it.type === 'arrow') {
          parts.push('<g transform="translate(' + it.x + ' ' + it.y + ')">' + app.inkSVGInner(it) + '</g>');
        } else if (it.type === 'graph' || it.type === 'geo' || it.type === 'solid') {
          var svg = app.widgetSVG(it, { exporting: true, transparent: opt.bg === 'transparent' && it.type === 'geo' });
          parts.push(svg.replace('<svg ', '<svg x="' + it.x + '" y="' + it.y + '" '));
        } else if (it.type === 'image') {
          parts.push('<image x="' + it.x + '" y="' + it.y + '" width="' + it.w + '" height="' + it.h + '" href="' + U.esc(it.src) + '"/>');
        } else if (it.type === 'text' || it.type === 'formula') {
          var el = app.itemEl(it.id), h = el ? el.offsetHeight : (it.h || 40), w = el ? el.offsetWidth : (it.w || 200);
          var inner = el ? el.querySelector('.body').innerHTML : '';
          inner = inner.replace(/ contenteditable="[^"]*"/g, '').replace(/<br>/g, '<br/>').replace(/&nbsp;/g, '&#160;');
          var cls = it.type === 'text' ? 'x-text box-' + (it.box || 'none') : 'x-formula';
          var style = it.type === 'text' ? 'width:' + w + 'px;font-size:' + (it.size || 16) + 'px;font-family:' + fontCss(it.font).replace(/"/g, "'") + ';color:' + (it.color || '#1c1917') :
            'font-size:' + (it.size || 22) + 'px;color:' + (it.color || '#1c1917');
          parts.push('<foreignObject x="' + it.x + '" y="' + it.y + '" width="' + (w + 4) + '" height="' + (h + 4) + '"><div xmlns="http://www.w3.org/1999/xhtml" class="' + cls + '" style="' + style + '">' + toXHTML(inner) + '</div></foreignObject>');
        }
      });
      return '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '"><style><![CDATA[' + TEXT_CSS + katexCss + ']]></style>' + parts.join('') + '</svg>';
    });
  }
  function fontCss(f) {
    return { serif: 'Lora,"Be Vietnam Pro",Georgia,serif', sans: '"Be Vietnam Pro","Segoe UI",Roboto,Arial,sans-serif', hand: '"Segoe Print","Comic Sans MS",cursive', mono: 'Consolas,monospace' }[f || 'serif'] || 'Lora,Georgia,serif';
  }
  // Chuyển HTML sang XHTML hợp lệ để nhúng vào SVG
  function toXHTML(html) {
    var doc = document.implementation.createHTMLDocument('');
    var div = doc.createElement('div'); div.innerHTML = html;
    var s = new XMLSerializer().serializeToString(div);
    return s.replace(/^<div xmlns="http:\/\/www\.w3\.org\/1999\/xhtml">/, '').replace(/<\/div>$/, '');
  }

  function svgToCanvas(svg, W, H, scale, bgWhite) {
    return new Promise(function (res, rej) {
      var img = new Image();
      img.onload = function () {
        var c = document.createElement('canvas');
        c.width = Math.round(W * scale); c.height = Math.round(H * scale);
        var x = c.getContext('2d');
        if (bgWhite) { x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); }
        x.drawImage(img, 0, 0, c.width, c.height);
        res(c);
      };
      img.onerror = function () { rej(new Error('Không dựng được ảnh')); };
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    });
  }

  // ---------- PDF tối giản (mỗi trang là ảnh JPEG) ----------
  function makePDF(pages) { // pages: [{jpeg: Uint8Array, pw, ph (pt), iw, ih}]
    var enc = new TextEncoder(), chunks = [], offsets = [], pos = 0;
    function w(s) { var b = typeof s === 'string' ? enc.encode(s) : s; chunks.push(b); pos += b.length; }
    var n = pages.length, objCount = 2 + n * 3;
    w('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');
    function obj(i, body) { offsets[i] = pos; w(i + ' 0 obj\n'); body(); w('\nendobj\n'); }
    obj(1, function () { w('<< /Type /Catalog /Pages 2 0 R >>'); });
    var kids = []; for (var i = 0; i < n; i++) kids.push((3 + i * 3) + ' 0 R');
    obj(2, function () { w('<< /Type /Pages /Kids [' + kids.join(' ') + '] /Count ' + n + ' >>'); });
    pages.forEach(function (p, i) {
      var pid = 3 + i * 3, cid = pid + 1, iid = pid + 2;
      obj(pid, function () { w('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + p.pw + ' ' + p.ph + '] /Resources << /XObject << /Im' + i + ' ' + iid + ' 0 R >> >> /Contents ' + cid + ' 0 R >>'); });
      var content = 'q ' + p.pw + ' 0 0 ' + p.ph + ' 0 0 cm /Im' + i + ' Do Q';
      obj(cid, function () { w('<< /Length ' + content.length + ' >>\nstream\n' + content + '\nendstream'); });
      obj(iid, function () { w('<< /Type /XObject /Subtype /Image /Width ' + p.iw + ' /Height ' + p.ih + ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + p.jpeg.length + ' >>\nstream\n'); w(p.jpeg); w('\nendstream'); });
    });
    var xref = pos;
    w('xref\n0 ' + (objCount + 1) + '\n0000000000 65535 f \n');
    for (var k = 1; k <= objCount; k++) w(String(offsets[k]).padStart(10, '0') + ' 00000 n \n');
    w('trailer\n<< /Size ' + (objCount + 1) + ' /Root 1 0 R >>\nstartxref\n' + xref + '\n%%EOF');
    return new Blob(chunks, { type: 'application/pdf' });
  }
  function dataUrlBytes(u) {
    var b64 = u.split(',')[1], bin = atob(b64), a = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) a[i] = bin.charCodeAt(i);
    return a;
  }

  function run(app, o) {
    var pages = o.scope === 'all' ? app.doc.pages : [app.curPage()];
    var W = app.doc.paper.w, H = app.doc.paper.h, base = (app.doc.title || 'so-toan').replace(/[^\wÀ-ỹ\- ]+/g, '').trim().replace(/\s+/g, '-') || 'so-toan';
    var chain = Promise.resolve(), pdfPages = [];
    pages.forEach(function (pg, i) {
      chain = chain.then(function () { return pageSVG(app, pg, { bg: o.bg }); }).then(function (svg) {
        var nm = base + (pages.length > 1 ? '-trang-' + (app.doc.pages.indexOf(pg) + 1) : '');
        if (o.format === 'svg') { U.download(nm + '.svg', svg, 'image/svg+xml'); return; }
        return svgToCanvas(svg, W, H, o.scale, o.format === 'pdf' || o.bg !== 'transparent').then(function (c) {
          if (o.format === 'png') return new Promise(function (r) { c.toBlob(function (b) { U.download(nm + '.png', b); r(); }, 'image/png'); });
          pdfPages.push({ jpeg: dataUrlBytes(c.toDataURL('image/jpeg', 0.93)), pw: Math.round(W * 0.75), ph: Math.round(H * 0.75), iw: c.width, ih: c.height });
        });
      });
    });
    return chain.then(function () { if (o.format === 'pdf') U.download(base + '.pdf', makePDF(pdfPages)); });
  }

  // Xuất riêng một khung (hình học / đồ thị / 3D)
  function widgetExport(app, it, fmt, scale, transparent) {
    var svg = app.widgetSVG(it, { exporting: true, transparent: transparent, bg: transparent ? undefined : '#ffffff' });
    var nm = (it.type === 'geo' ? 'hinh-hoc' : it.type === 'graph' ? 'do-thi' : 'hinh-khong-gian') + '-' + it.id;
    if (fmt === 'svg') { U.download(nm + '.svg', svg, 'image/svg+xml'); return Promise.resolve(); }
    return svgToCanvas(svg, it.w, it.h, scale, !transparent).then(function (c) {
      return new Promise(function (r) { c.toBlob(function (b) { U.download(nm + '.png', b); r(); }, 'image/png'); });
    });
  }

  MN.Export = { run: run, pageSVG: pageSVG, widgetExport: widgetExport, makePDF: makePDF, fontCss: fontCss };
})(this);
