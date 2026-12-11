/* =====================================================================
 *  MathNote Studio — Ứng dụng chính
 *  Tài liệu → trang → đối tượng (nét viết, chữ, công thức, đồ thị,
 *  hình học 2D, hình không gian, mũi tên, ảnh chụp)
 * ===================================================================== */
(function (root) {
  'use strict';
  var MN = root.MN, U = MN.U, Geo = MN.Geo, Graph = MN.Graph, Solid = MN.Solid;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var PAPERS = { A4: [794, 1123], 'A4 ngang': [1123, 794], A5: [559, 794], Letter: [816, 1056] };
  var INK = ['#1c1917', '#1d4ed8', '#b91c1c', '#15803d', '#7c3aed', '#c2410c', '#0e7490', '#9f1239'];
  var HL = ['#fde047', '#86efac', '#93c5fd', '#f9a8d4', '#fdba74'];

  // ------------------------------------------------------------------
  // Trạng thái
  // ------------------------------------------------------------------
  var app = root.MN.app = {
    doc: null, cur: 0, zoom: 1, tool: 'select', sel: [], active: null, ctrl: null,
    pen: { color: INK[0], w: 2.2 }, hl: { color: HL[0], w: 14 }, clip: null
  };
  function newPage(name) { return { id: U.uid('p'), name: name || 'Trang mới', bg: 'grid', margin: 48, items: [] }; }
  function newDoc() {
    return { v: 1, title: 'Sổ Toán của tôi', paperName: 'A4', paper: { w: 794, h: 1123 }, pages: [newPage('Trang 1')] };
  }
  app.curPage = function () { return app.doc.pages[app.cur]; };
  function findItem(id) {
    for (var i = 0; i < app.doc.pages.length; i++) {
      var p = app.doc.pages[i];
      for (var j = 0; j < p.items.length; j++) if (p.items[j].id === id) return { it: p.items[j], page: p, pi: i, ii: j };
    }
    return null;
  }

  // ------------------------------------------------------------------
  // Lịch sử (hoàn tác / làm lại) & lưu trữ
  // ------------------------------------------------------------------
  var undoStack = [], redoStack = [], lastSnap = null, saveTimer = null, laterTimer = null;
  function snap() { return JSON.stringify({ doc: app.doc, cur: app.cur }, function (k, v) { return k === 'v' && v && typeof v === 'object' && !Array.isArray(v) && this.t ? undefined : v; }); }
  app.commit = function () {
    clearTimeout(laterTimer);
    var s = snap();
    if (s === lastSnap) return;
    if (lastSnap !== null) { undoStack.push(lastSnap); if (undoStack.length > 120) undoStack.shift(); }
    redoStack = []; lastSnap = s;
    scheduleSave(); updateTop();
  };
  app.commitLater = function () { clearTimeout(laterTimer); laterTimer = setTimeout(app.commit, 500); };
  function restore(s) {
    var o = JSON.parse(s);
    deactivate(true);
    app.doc = o.doc; app.cur = Math.min(o.cur, app.doc.pages.length - 1); lastSnap = s; app.sel = [];
    renderAll(); scheduleSave();
  }
  function undo() { if (app.active && app.active.type === 'text') return; if (!undoStack.length) return; redoStack.push(lastSnap); restore(undoStack.pop()); toast('Đã hoàn tác'); }
  function redo() { if (!redoStack.length) return; undoStack.push(lastSnap); restore(redoStack.pop()); }

  var DB = null;
  function idb() {
    return new Promise(function (res) {
      if (DB) return res(DB);
      try {
        var rq = indexedDB.open('mathnote-studio', 1);
        rq.onupgradeneeded = function () { rq.result.createObjectStore('docs'); };
        rq.onsuccess = function () { DB = rq.result; res(DB); };
        rq.onerror = function () { res(null); };
      } catch (e) { res(null); }
    });
  }
  function scheduleSave() {
    clearTimeout(saveTimer);
    setStatus('Đang lưu…');
    saveTimer = setTimeout(function () {
      var data = snap();
      idb().then(function (db) {
        if (db) {
          try { var tx = db.transaction('docs', 'readwrite'); tx.objectStore('docs').put(data, 'current'); tx.oncomplete = function () { setStatus('Đã lưu trong trình duyệt'); }; tx.onerror = function () { lsSave(data); }; }
          catch (e) { lsSave(data); }
        } else lsSave(data);
      });
    }, 700);
  }
  function lsSave(d) { try { localStorage.setItem('mathnote-current', d); setStatus('Đã lưu trong trình duyệt'); } catch (e) { setStatus('Không lưu được (bộ nhớ đầy)'); } }
  function loadSaved() {
    return idb().then(function (db) {
      return new Promise(function (res) {
        if (!db) return res(localStorage.getItem('mathnote-current'));
        try {
          var rq = db.transaction('docs').objectStore('docs').get('current');
          rq.onsuccess = function () { res(rq.result || localStorage.getItem('mathnote-current')); };
          rq.onerror = function () { res(localStorage.getItem('mathnote-current')); };
        } catch (e) { res(localStorage.getItem('mathnote-current')); }
      });
    });
  }
  function setStatus(t) { var el = $('#status'); if (el) el.textContent = t; }

  // ------------------------------------------------------------------
  // Dựng trang & đối tượng
  // ------------------------------------------------------------------
  var pagesEl = $('#pages'), sizer = $('#sizer'), desk = $('#desk');
  function renderAll() {
    pagesEl.innerHTML = '';
    app.doc.pages.forEach(function (pg, i) {
      var el = document.createElement('div');
      el.className = 'page bg-' + pg.bg + (i === app.cur ? ' cur' : '');
      el.dataset.pi = i;
      el.style.width = app.doc.paper.w + 'px'; el.style.height = app.doc.paper.h + 'px';
      el.style.setProperty('--m', (pg.margin || 0) + 'px');
      el.innerHTML = '<div class="pname">' + U.esc(pg.name) + ' · ' + (i + 1) + '/' + app.doc.pages.length + '</div><div class="items"></div>';
      pagesEl.appendChild(el);
      pg.items.forEach(function (it) { mountItem(el, it); });
    });
    applyZoom(); updateTop(); renderProps(); $('#docTitle').value = app.doc.title || '';
  }
  function pageEl(i) { return pagesEl.children[i]; }
  app.itemEl = function (id) { return pagesEl.querySelector('.it[data-id="' + id + '"]'); };
  function mountItem(pEl, it) {
    var el = document.createElement('div');
    el.className = 'it it-' + it.type;
    el.dataset.id = it.id;
    el.innerHTML = '<div class="body"></div>';
    pEl.querySelector('.items').appendChild(el);
    updateItem(it, el);
    return el;
  }
  function updateItem(it, el) {
    el = el || app.itemEl(it.id); if (!el) return;
    var body = el.querySelector('.body');
    if (it.type === 'stroke' || it.type === 'arrow') {
      var inner = app.inkSVGInner(it);
      el.style.left = it.x + 'px'; el.style.top = it.y + 'px'; el.style.width = it.w + 'px'; el.style.height = it.h + 'px';
      body.innerHTML = '<svg width="' + it.w + '" height="' + it.h + '" viewBox="0 0 ' + it.w + ' ' + it.h + '">' + inner + '</svg>';
      el.classList.toggle('hl', it.type === 'stroke' && it.tool === 'hl');
    } else {
      el.style.left = it.x + 'px'; el.style.top = it.y + 'px';
      if (it.type === 'text') {
        el.style.width = it.w + 'px'; el.style.height = '';
        body.className = 'body x-text box-' + (it.box || 'none');
        body.style.fontSize = (it.size || 16) + 'px'; body.style.fontFamily = MN.Export.fontCss(it.font); body.style.color = it.color || '#1c1917';
        if (!(app.active && app.active.id === it.id)) { body.innerHTML = it.html || ''; renderMathAtoms(body); }
      } else if (it.type === 'formula') {
        el.style.width = ''; el.style.height = '';
        body.className = 'body x-formula';
        body.style.fontSize = (it.size || 22) + 'px'; body.style.color = it.color || '#1c1917';
        body.innerHTML = U.tex(it.tex || '\\square', true);
      } else if (it.type === 'image') {
        el.style.width = it.w + 'px'; el.style.height = it.h + 'px';
        body.innerHTML = '<img src="' + U.esc(it.src) + '" draggable="false" alt="">';
      } else {
        el.style.width = it.w + 'px'; el.style.height = it.h + 'px';
        if (app.active && app.active.id === it.id && app.ctrl) app.ctrl.redraw();
        else body.innerHTML = app.widgetSVG(it, {});
      }
    }
    el.classList.toggle('sel', app.sel.indexOf(it.id) >= 0);
    el.classList.toggle('active', !!(app.active && app.active.id === it.id));
    el.classList.toggle('locked', !!it.locked);
    drawHandles(it, el);
  }
  app.widgetSVG = function (it, opt) {
    if (it.type === 'graph') return Graph.render(it, opt);
    if (it.type === 'geo') return Geo.render(it, opt);
    if (it.type === 'solid') return Solid.render(it, opt);
    return '';
  };
  function renderMathAtoms(body) {
    $$('.mth', body).forEach(function (s) { s.innerHTML = U.tex(s.getAttribute('data-tex'), false); s.setAttribute('contenteditable', 'false'); });
  }

  // ---------- nét viết ----------
  function bbox(pts, pad) {
    var x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    pts.forEach(function (p) { x0 = Math.min(x0, p[0]); y0 = Math.min(y0, p[1]); x1 = Math.max(x1, p[0]); y1 = Math.max(y1, p[1]); });
    return { x: x0 - pad, y: y0 - pad, w: Math.max(1, x1 - x0 + 2 * pad), h: Math.max(1, y1 - y0 + 2 * pad) };
  }
  var r2 = function (v) { return Math.round(v * 100) / 100; };
  app.inkSVGInner = function (it) {
    if (it.type === 'arrow') {
      var b = bbox([[it.x1, it.y1], [it.x2, it.y2]], 14);
      it.x = b.x; it.y = b.y; it.w = b.w; it.h = b.h;
      var a = [it.x1 - b.x, it.y1 - b.y], c = [it.x2 - b.x, it.y2 - b.y], w = it.w0 || 2, col = it.color || '#9f1239';
      function head(p, q) { var ang = Math.atan2(q[1] - p[1], q[0] - p[0]), s = 9 + w * 2; return '<path d="M' + r2(q[0]) + ' ' + r2(q[1]) + 'L' + r2(q[0] - s * Math.cos(ang - 0.38)) + ' ' + r2(q[1] - s * Math.sin(ang - 0.38)) + 'L' + r2(q[0] - s * Math.cos(ang + 0.38)) + ' ' + r2(q[1] - s * Math.sin(ang + 0.38)) + 'Z" fill="' + col + '"/>'; }
      return '<path d="M' + r2(a[0]) + ' ' + r2(a[1]) + 'L' + r2(c[0]) + ' ' + r2(c[1]) + '" stroke="' + col + '" stroke-width="' + w + '"' + (it.dash ? ' stroke-dasharray="7 5"' : '') + ' stroke-linecap="round"/>' + head(a, c) + (it.both ? head(c, a) : '');
    }
    var pad = (it.tool === 'hl' ? it.w0 : it.w0 * 1.6) + 2;
    var bb = bbox(it.pts, pad);
    it.x = bb.x; it.y = bb.y; it.w = bb.w; it.h = bb.h;
    var P = it.pts.map(function (p) { return [p[0] - bb.x, p[1] - bb.y, p[2] == null ? 0.5 : p[2]]; });
    if (it.tool === 'ink') return '<path d="' + inkOutline(P, it.w0) + '" fill="' + it.color + '"/>';
    var d = smoothPath(P);
    return '<path d="' + d + '" fill="none" stroke="' + it.color + '" stroke-width="' + it.w0 + '" stroke-linecap="round" stroke-linejoin="round"' + (it.tool === 'hl' ? ' stroke-opacity="0.38"' : '') + '/>';
  };
  function smoothPath(P) {
    if (P.length === 1) return 'M' + r2(P[0][0]) + ' ' + r2(P[0][1]) + 'l0.01 0';
    var d = 'M' + r2(P[0][0]) + ' ' + r2(P[0][1]);
    for (var i = 1; i < P.length - 1; i++) {
      var mx = (P[i][0] + P[i + 1][0]) / 2, my = (P[i][1] + P[i + 1][1]) / 2;
      d += 'Q' + r2(P[i][0]) + ' ' + r2(P[i][1]) + ' ' + r2(mx) + ' ' + r2(my);
    }
    var l = P[P.length - 1];
    return d + 'L' + r2(l[0]) + ' ' + r2(l[1]);
  }
  // Bút mực: viền thay đổi độ dày theo lực nhấn (hoặc tốc độ khi dùng chuột)
  function inkOutline(P, base) {
    if (P.length < 2) { var p = P[0]; return 'M' + r2(p[0] - base / 2) + ' ' + r2(p[1]) + 'a' + base / 2 + ' ' + base / 2 + ' 0 1 0 ' + base + ' 0a' + base / 2 + ' ' + base / 2 + ' 0 1 0 ' + (-base) + ' 0'; }
    var W = P.map(function (p) { return base * (0.35 + 1.25 * p[2]); });
    for (var s = 0; s < 2; s++) W = W.map(function (w, i) { return (W[Math.max(0, i - 1)] + w * 2 + W[Math.min(W.length - 1, i + 1)]) / 4; });
    var L = [], R = [];
    for (var i = 0; i < P.length; i++) {
      var a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1;
      var nx = -dy / l, ny = dx / l, h = W[i] / 2;
      L.push([P[i][0] + nx * h, P[i][1] + ny * h]); R.push([P[i][0] - nx * h, P[i][1] - ny * h]);
    }
    function sm(arr) { var d = ''; for (var k = 1; k < arr.length - 1; k++) { d += 'Q' + r2(arr[k][0]) + ' ' + r2(arr[k][1]) + ' ' + r2((arr[k][0] + arr[k + 1][0]) / 2) + ' ' + r2((arr[k][1] + arr[k + 1][1]) / 2); } return d + 'L' + r2(arr[arr.length - 1][0]) + ' ' + r2(arr[arr.length - 1][1]); }
    var e = P[P.length - 1], hE = W[W.length - 1] / 2, s0 = P[0], h0 = W[0] / 2;
    return 'M' + r2(L[0][0]) + ' ' + r2(L[0][1]) + sm(L) + 'A' + r2(hE) + ' ' + r2(hE) + ' 0 0 1 ' + r2(R[R.length - 1][0]) + ' ' + r2(R[R.length - 1][1]) + sm(R.slice().reverse()) + 'A' + r2(h0) + ' ' + r2(h0) + ' 0 0 1 ' + r2(L[0][0]) + ' ' + r2(L[0][1]) + 'Z';
  }

  // ---------- tay cầm chọn ----------
  var RESIZABLE = { text: 'w', formula: 'scale', graph: 'wh', geo: 'wh', solid: 'wh', image: 'wh' };
  function drawHandles(it, el) {
    $$('.hd', el).forEach(function (h) { h.remove(); });
    if (app.sel.indexOf(it.id) < 0 || app.sel.length !== 1 || it.locked) return;
    var hs = [];
    if (it.type === 'arrow') hs = ['a1', 'a2'];
    else if (RESIZABLE[it.type] === 'w') hs = ['e'];
    else if (RESIZABLE[it.type] === 'scale') hs = ['se'];
    else if (RESIZABLE[it.type] === 'wh') hs = ['e', 's', 'se'];
    if (it.type === 'solid' || it.type === 'geo' || it.type === 'graph') hs.unshift('move');
    hs.forEach(function (h) {
      var d = document.createElement('div'); d.className = 'hd hd-' + h; d.dataset.h = h;
      if (h === 'move') {
        d.textContent = '✥ Dời';
        d.title = 'Kéo để dời vị trí khung hình trên trang';
      } else if (h === 'a1' || h === 'a2') {
        d.style.left = ((h === 'a1' ? it.x1 : it.x2) - it.x) + 'px';
        d.style.top = ((h === 'a1' ? it.y1 : it.y2) - it.y) + 'px';
      }
      el.appendChild(d);
    });
  }

  // ------------------------------------------------------------------
  // Thu phóng
  // ------------------------------------------------------------------
  function mobileView() { return window.innerWidth <= 820; }
  function setPropsOpen(open) {
    document.body.classList.toggle('props-open', !!open);
  }
  function syncPropsToggleBtn() {
    var b = $('#btnPropsToggle');
    if (!b) return;
    var hasSel = app.sel.length > 0;
    b.classList.toggle('has-sel', hasSel);
    b.textContent = hasSel ? '⚙ Chỉnh sửa' : '⚙ Thuộc tính';
  }
  function applyZoom() {
    if (!app.doc) return;
    var W = app.doc.paper.w, H = app.doc.paper.h, n = app.doc.pages.length, gap = mobileView() ? 18 : 36;
    var pad = mobileView() ? 16 : 80;
    pagesEl.style.transform = 'scale(' + app.zoom + ')';
    pagesEl.style.width = W + 'px';
    sizer.style.width = (W * app.zoom + pad) + 'px';
    sizer.style.height = ((H + gap) * n * app.zoom + pad) + 'px';
    $('#zoomVal').textContent = Math.round(app.zoom * 100) + '%';
  }
  function setZoom(z, keepCenter) {
    var oldZ = app.zoom, cx = desk.scrollLeft + desk.clientWidth / 2, cy = desk.scrollTop + desk.clientHeight / 2;
    app.zoom = U.clamp(z, 0.25, 3);
    applyZoom();
    if (keepCenter !== false) { desk.scrollLeft = cx * app.zoom / oldZ - desk.clientWidth / 2; desk.scrollTop = cy * app.zoom / oldZ - desk.clientHeight / 2; }
    if (app.ctrl && app.ctrl.redraw) app.ctrl.redraw();
  }
  function fitWidth() {
    var pad = mobileView() ? 18 : 80;
    setZoom(Math.min(1.15, Math.max(0.25, (desk.clientWidth - pad) / app.doc.paper.w)), false);
  }
  function gotoPage(i) {
    app.cur = U.clamp(i, 0, app.doc.pages.length - 1);
    $$('.page', pagesEl).forEach(function (p, k) { p.classList.toggle('cur', k === app.cur); });
    var el = pageEl(app.cur); if (el) desk.scrollTop = el.offsetTop * app.zoom + 20;
    updateTop(); if (!app.sel.length) renderProps();
  }

  // ------------------------------------------------------------------
  // Toạ độ & chạm
  // ------------------------------------------------------------------
  function pagePos(ev, pi) {
    var el = pageEl(pi), r = el.getBoundingClientRect();
    return { x: (ev.clientX - r.left) / app.zoom, y: (ev.clientY - r.top) / app.zoom };
  }
  function pageAt(ev) { var t = document.elementFromPoint(ev.clientX, ev.clientY) || ev.target; var p = t && t.closest && t.closest('.page'); return p ? +p.dataset.pi : -1; }
  function distSeg(p, a, b) {
    var dx = b[0] - a[0], dy = b[1] - a[1], l = dx * dx + dy * dy, t = l ? U.clamp(((p.x - a[0]) * dx + (p.y - a[1]) * dy) / l, 0, 1) : 0;
    return Math.hypot(p.x - a[0] - t * dx, p.y - a[1] - t * dy);
  }
  function itemBox(it) {
    var el = app.itemEl(it.id);
    if (it.type === 'text' || it.type === 'formula') return { x: it.x, y: it.y, w: el ? el.offsetWidth : it.w, h: el ? el.offsetHeight : 30 };
    return { x: it.x, y: it.y, w: it.w, h: it.h };
  }
  function hitItem(it, p, tol) {
    tol = tol || 6;
    if (it.type === 'stroke') {
      var t = Math.max(tol, it.w0 / 2 + 3);
      for (var i = 0; i < it.pts.length; i++) if (distSeg(p, it.pts[i], it.pts[Math.min(i + 1, it.pts.length - 1)]) <= t) return true;
      return false;
    }
    if (it.type === 'arrow') return distSeg(p, [it.x1, it.y1], [it.x2, it.y2]) <= tol + 2;
    var b = itemBox(it);
    return p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
  }
  function topItemAt(pg, p) { for (var i = pg.items.length - 1; i >= 0; i--) if (hitItem(pg.items[i], p)) return pg.items[i]; return null; }

  // ------------------------------------------------------------------
  // Kích hoạt (chỉnh sửa bên trong) một đối tượng
  // ------------------------------------------------------------------
  function activate(it) {
    if (app.active && app.active.id === it.id) return;
    deactivate();
    if (it.locked) { toast('Đối tượng đang bị khoá'); return; }
    app.active = it; app.sel = [it.id];
    var el = app.itemEl(it.id), body = el.querySelector('.body');
    if (it.type === 'text') {
      body.setAttribute('contenteditable', 'true');
      var focusIt = function () { body.focus(); var r = document.createRange(); r.selectNodeContents(body); r.collapse(false); var s = getSelection(); s.removeAllRanges(); s.addRange(r); };
      focusIt(); setTimeout(function () { if (app.active === it && document.activeElement !== body) focusIt(); }, 0);
    } else if (it.type === 'geo') {
      app.ctrl = new Geo.Controller(it, body, app);
      if (!app.geoTool || (app.geoTool === 'move' && !it.geo.objs.length)) app.geoTool = 'point';
      app.ctrl.setTool(app.geoTool);
    } else if (it.type === 'graph') app.ctrl = new Graph.Controller(it, body, app);
    else if (it.type === 'solid') app.ctrl = new Solid.Controller(it, body, app);
    refreshSel(); renderProps();
    if (it.type === 'formula') {
      if (mobileView()) setPropsOpen(true);
      setTimeout(function () { var ta = $('#texInput'); if (ta) { ta.focus(); ta.select(); } }, 30);
    }
    showHint();
  }
  function deactivate(silent) {
    var it = app.active; if (!it) return;
    var el = app.itemEl(it.id);
    if (it.type === 'text' && el) {
      var body = el.querySelector('.body');
      body.removeAttribute('contenteditable');
      convertDollarMath(body);
      it.html = stripAtoms(body);
      app.active = null;
      if (!body.textContent.trim() && !body.querySelector('.mth,img')) { removeItems([it.id]); if (!silent) app.commit(); return; }
    }
    if (app.ctrl && app.ctrl.stopSpin) app.ctrl.stopSpin();
    app.active = null; app.ctrl = null;
    if (el && document.body.contains(el)) updateItem(it, el);
    if (!silent) app.commit();
    showHint();
  }
  function stripAtoms(body) { var c = body.cloneNode(true); $$('.mth', c).forEach(function (m) { m.innerHTML = ''; m.removeAttribute('contenteditable'); }); return c.innerHTML; }
  // Chuyển $...$ trong chữ thành công thức (KaTeX)
  function convertDollarMath(body) {
    var walker = document.createTreeWalker(body, NodeFilter.SHOW_TEXT, null), nodes = [];
    while (walker.nextNode()) { var n = walker.currentNode; if (/\$[^$]+\$/.test(n.nodeValue) && !(n.parentNode.closest && n.parentNode.closest('.mth'))) nodes.push(n); }
    nodes.forEach(function (n) {
      var frag = document.createDocumentFragment(), parts = n.nodeValue.split(/(\$[^$]+\$)/);
      parts.forEach(function (p) {
        if (/^\$[^$]+\$$/.test(p)) { var s = document.createElement('span'); s.className = 'mth'; s.setAttribute('data-tex', p.slice(1, -1)); s.setAttribute('contenteditable', 'false'); s.innerHTML = U.tex(p.slice(1, -1), false); frag.appendChild(s); }
        else if (p) frag.appendChild(document.createTextNode(p));
      });
      n.parentNode.replaceChild(frag, n);
    });
    // lưu: chỉ giữ data-tex (phần hiển thị được dựng lại khi tải)
  }

  // ------------------------------------------------------------------
  // Chọn
  // ------------------------------------------------------------------
  function refreshSel() {
    app.curPage().items.forEach(function (it) { var el = app.itemEl(it.id); if (el) { el.classList.toggle('sel', app.sel.indexOf(it.id) >= 0); el.classList.toggle('active', !!(app.active && app.active.id === it.id)); drawHandles(it, el); } });
  }
  function select(ids) { if (app.active && ids.indexOf(app.active.id) < 0) deactivate(); app.sel = ids; refreshSel(); renderProps(); }
  function removeItems(ids) {
    app.doc.pages.forEach(function (pg) { pg.items = pg.items.filter(function (it) { return ids.indexOf(it.id) < 0; }); });
    ids.forEach(function (id) { var el = app.itemEl(id); if (el) el.remove(); });
    app.sel = app.sel.filter(function (i) { return ids.indexOf(i) < 0; });
    if (app.active && ids.indexOf(app.active.id) >= 0) { app.active = null; app.ctrl = null; }
    renderProps();
  }
  function addItem(it, pi) {
    var pg = app.doc.pages[pi == null ? app.cur : pi];
    pg.items.push(it);
    mountItem(pageEl(app.doc.pages.indexOf(pg)), it);
    return it;
  }
  function bringFront(ids, front) {
    var pg = app.curPage(), sel = pg.items.filter(function (it) { return ids.indexOf(it.id) >= 0; }), rest = pg.items.filter(function (it) { return ids.indexOf(it.id) < 0; });
    pg.items = front ? rest.concat(sel) : sel.concat(rest);
    var holder = pageEl(app.cur).querySelector('.items');
    pg.items.forEach(function (it) { var el = app.itemEl(it.id); if (el) holder.appendChild(el); });
    app.commit();
  }

  // ------------------------------------------------------------------
  // Tạo đối tượng mới
  // ------------------------------------------------------------------
  function bottomOfPage(p) {
    var b = 0;
    p.items.forEach(function (q) {
      var el = app.itemEl(q.id), hh = q.h || (el ? el.offsetHeight : 0);
      var top = q.y != null ? q.y : Math.min(q.y1 || 0, q.y2 || 0);
      if (q.type === 'stroke' && q.pts) q.pts.forEach(function (pt) { b = Math.max(b, pt[1]); });
      else b = Math.max(b, top + hh, q.y2 || 0, q.y1 || 0);
    });
    return b;
  }
  function nextWidgetSlot(w, h, newPageTitle, extraTop) {
    var W = app.doc.paper.w, H = app.doc.paper.h, pi = app.cur, pg = app.doc.pages[pi];
    var margin = pg.margin || 48, need = h + (extraTop || 0) + 30;
    var y0 = pg.items.length ? bottomOfPage(pg) + 24 : margin;
    if (y0 + need > H - margin) {
      var np = newPage(newPageTitle || ('Trang ' + (app.doc.pages.length + 1)));
      np.bg = pg.bg; np.margin = pg.margin;
      app.doc.pages.splice(pi + 1, 0, np);
      pi = pi + 1; pg = np; y0 = np.margin || 48;
      renderAll();
    }
    return { pi: pi, x: Math.max(0, Math.round((W - w) / 2)), y: Math.min(y0, Math.max(0, H - h)) };
  }
  function openInstantGeo(forceNew) {
    if (!forceNew && app.active && app.active.type === 'geo' && !app.active.geo.objs.length) {
      if (!app.geoTool || app.geoTool === 'move') app.geoTool = 'point';
      app.ctrl && app.ctrl.setTool(app.geoTool);
      geoProps(app.active); showHint();
      toast('Khung dựng hình 2D đang mở — bấm vào khung, chọn mẫu hoặc nhập toạ độ!');
      return app.active;
    }
    if (!forceNew) {
      var emptyGeo = app.curPage().items.filter(function (q) { return q.type === 'geo' && !q.locked && (!q.geo || !q.geo.objs || !q.geo.objs.length); })[0];
      if (emptyGeo) {
        app.geoTool = (!app.geoTool || app.geoTool === 'move') ? 'point' : app.geoTool;
        select([emptyGeo.id]); activate(emptyGeo);
        var el0 = app.itemEl(emptyGeo.id); if (el0) { var pel0 = pageEl(app.cur); desk.scrollTop = ((pel0 ? pel0.offsetTop : 0) + emptyGeo.y) * app.zoom - 80; }
        toast('Đã mở khung dựng hình 2D — chọn mẫu nhanh, công cụ hoặc nhập toạ độ để vẽ ngay!');
        return emptyGeo;
      }
    }
    deactivate();
    var gw = 460, gh = 340, slot = nextWidgetSlot(gw, gh, 'Hình học 2D');
    var it = { id: U.uid('h'), type: 'geo', x: slot.x, y: slot.y, w: gw, h: gh, geo: Geo.create() };
    addItem(it, slot.pi);
    app.cur = slot.pi;
    gotoPage(slot.pi);
    app.geoTool = (!app.geoTool || app.geoTool === 'move') ? 'point' : app.geoTool;
    select([it.id]);
    activate(it);
    app.commit();
    var pel = pageEl(slot.pi); if (pel) desk.scrollTop = (pel.offsetTop + it.y) * app.zoom - 80;
    toast('Đã mở khung dựng hình 2D — bấm vào khung, chọn mẫu hoặc nhập toạ độ!');
    return it;
  }
  function createAt(type, p, pi) {
    var it;
    var color = app.pen.color;
    if (type === 'text' || type === 'note' || type === 'memo' || type === 'emph' || type === 'heading') {
      var box = { text: 'none', note: 'note', memo: 'memo', emph: 'emph', heading: 'title' }[type];
      var html = type === 'memo' ? '<div><b>Ghi nhớ.</b> </div>' : type === 'heading' ? '<h1>Tiêu đề</h1>' : '';
      it = { id: U.uid('t'), type: 'text', x: p.x, y: p.y, w: type === 'text' ? 360 : 420, html: html, size: 16, font: 'serif', color: '#1c1917', box: box };
    } else if (type === 'formula') it = { id: U.uid('f'), type: 'formula', x: p.x, y: p.y, tex: '\\frac{a+b}{c}', size: 24, color: '#1c1917' };
    else if (type === 'graph') it = { id: U.uid('g'), type: 'graph', x: p.x, y: p.y, w: 420, h: 320, graph: Graph.create() };
    else if (type === 'geo') it = { id: U.uid('h'), type: 'geo', x: p.x, y: p.y, w: 460, h: 340, geo: Geo.create() };
    else if (type === 'solid') it = { id: U.uid('s'), type: 'solid', x: p.x, y: p.y, w: 420, h: 360, solid: Solid.create() };
    else if (type === 'arrow') it = { id: U.uid('a'), type: 'arrow', x1: p.x, y1: p.y, x2: p.x + 120, y2: p.y - 40, color: '#9f1239', w0: 2 };
    if (!it) return null;
    var W = app.doc.paper.w, H = app.doc.paper.h;
    if (it.w) it.x = U.clamp(it.x, 0, Math.max(0, W - it.w)); if (it.h) it.y = U.clamp(it.y, 0, Math.max(0, H - it.h));
    addItem(it, pi);
    app.cur = pi; select([it.id]);
    setTool('select');
    if (it.type !== 'arrow') activate(it);
    app.commit();
    return it;
  }

  // ------------------------------------------------------------------
  // Con trỏ trên trang
  // ------------------------------------------------------------------
  var act = null; // thao tác đang diễn ra
  desk.addEventListener('pointerdown', function (ev) {
    if (ev.button === 1) { act = { kind: 'scroll', sx: ev.clientX, sy: ev.clientY, l: desk.scrollLeft, t: desk.scrollTop }; ev.preventDefault(); return; }
    var hdEl = ev.target.closest ? ev.target.closest('.hd') : null;
    var hd = hdEl ? hdEl.dataset.h : null;
    var pi = pageAt(ev);
    if (hd && pi >= 0) {
      var hdItemEl = hdEl.closest('.it');
      var hi = (hdItemEl && findItem(hdItemEl.dataset.id)) ? findItem(hdItemEl.dataset.id).it : (app.sel.length === 1 ? findItem(app.sel[0]).it : null);
      if (hi) {
        var hp = pagePos(ev, pi);
        desk.setPointerCapture(ev.pointerId);
        if (hd === 'move') {
          if (!hi.locked) {
            if (app.active && app.active.id !== hi.id) deactivate();
            if (app.sel.indexOf(hi.id) < 0) select([hi.id]);
            act = { kind: 'move', start: hp, items: [hi], orig: [U.clone(hi)], moved: false, hit: hi };
          }
          return;
        }
        if (app.active && app.active.id !== hi.id) deactivate();
        act = { kind: 'resize', it: hi, h: hd, start: hp, orig: U.clone(hi), box: itemBox(hi) };
        return;
      }
    }
    // bên trong đối tượng đang kích hoạt
    if (app.active) {
      var ael = app.itemEl(app.active.id);
      if (ael && ael.contains(ev.target) && !hd) {
        if (app.ctrl) { ev.preventDefault(); ael.setPointerCapture(ev.pointerId); var s = local(ev, ael); app.ctrl.down(s, ev); act = { kind: 'widget', el: ael }; }
        return;
      }
    }
    if (pi < 0) { if (app.tool === 'select' || app.tool === 'pan') { deactivate(); select([]); } if (app.tool === 'pan') startPan(ev); return; }
    if (pi !== app.cur) { app.cur = pi; $$('.page', pagesEl).forEach(function (p, k) { p.classList.toggle('cur', k === pi); }); updateTop(); }
    var p = pagePos(ev, pi), pg = app.doc.pages[pi];
    var t = app.tool;
    desk.setPointerCapture(ev.pointerId);
    if (t === 'pan') { startPan(ev); return; }
    if (t === 'pen' || t === 'ink' || t === 'hl') {
      deactivate(); ev.preventDefault();
      var conf = t === 'hl' ? app.hl : app.pen;
      var it = { id: U.uid('k'), type: 'stroke', tool: t, color: conf.color, w0: t === 'ink' ? conf.w * 1.6 : conf.w, pts: [[r2(p.x), r2(p.y), pressureOf(ev, 0)]] };
      addItem(it, pi);
      act = { kind: 'draw', it: it, pi: pi, last: p, lt: performance.now() };
      return;
    }
    if (t === 'eraser') { deactivate(); act = { kind: 'erase', pi: pi, removed: [] }; eraseAt(pi, p, act); return; }
    if (t === 'areaErase') { deactivate(); act = { kind: 'area', pi: pi, a: p, b: p, box: rubber(pi, p, p, 'erase') }; return; }
    if (t !== 'select') { ev.preventDefault(); deactivate(); createAt(t, p, pi); return; }
    // chọn
    var hit = topItemAt(pg, p);
    if (app.active && (!hit || hit.id !== app.active.id)) deactivate();
    if (hit) {
      // Bấm trực tiếp vào hình 3D / hình 2D / đồ thị -> kích hoạt ngay để xoay hình / kéo đỉnh, KHÔNG bị trượt cả khung đi theo!
      if (!ev.shiftKey && !ev.altKey && !hit.locked && (hit.type === 'solid' || hit.type === 'geo' || hit.type === 'graph')) {
        activate(hit);
        var wael = app.itemEl(hit.id);
        if (wael && app.ctrl) {
          ev.preventDefault();
          try { desk.releasePointerCapture(ev.pointerId); } catch (e) {}
          wael.setPointerCapture(ev.pointerId);
          app.ctrl.down(local(ev, wael), ev);
          act = { kind: 'widget', el: wael };
          return;
        }
      }
      if (ev.shiftKey) { var k = app.sel.indexOf(hit.id); if (k >= 0) app.sel.splice(k, 1); else app.sel.push(hit.id); select(app.sel.slice()); }
      else if (app.sel.indexOf(hit.id) < 0) select([hit.id]);
      var movers = app.curPage().items.filter(function (q) { return app.sel.indexOf(q.id) >= 0 && !q.locked; });
      act = { kind: 'move', start: p, items: movers, orig: movers.map(function (q) { return U.clone(q); }), moved: false, hit: hit };
    } else {
      select([]);
      act = { kind: 'band', pi: pi, a: p, b: p, box: rubber(pi, p, p, 'sel') };
    }
  });
  function startPan(ev) { act = { kind: 'scroll', sx: ev.clientX, sy: ev.clientY, l: desk.scrollLeft, t: desk.scrollTop }; }
  function local(ev, el) { var r = el.getBoundingClientRect(); return { x: (ev.clientX - r.left) / app.zoom, y: (ev.clientY - r.top) / app.zoom }; }
  function pressureOf(ev, speed) {
    if (ev.pointerType === 'pen' && ev.pressure > 0) return ev.pressure;
    return U.clamp(0.75 - speed * 0.18, 0.25, 0.75);
  }
  function rubber(pi, a, b, kind) {
    var d = document.createElement('div'); d.className = 'rubber ' + kind;
    pageEl(pi).querySelector('.items').appendChild(d); placeRubber(d, a, b); return d;
  }
  function placeRubber(d, a, b) { d.style.left = Math.min(a.x, b.x) + 'px'; d.style.top = Math.min(a.y, b.y) + 'px'; d.style.width = Math.abs(a.x - b.x) + 'px'; d.style.height = Math.abs(a.y - b.y) + 'px'; }
  function eraseAt(pi, p, a) {
    var pg = app.doc.pages[pi], rm = [];
    pg.items.forEach(function (it) { if ((it.type === 'stroke') && hitItem(it, p, 9)) rm.push(it.id); });
    if (rm.length) { removeItems(rm); a.removed = a.removed.concat(rm); }
  }
  desk.addEventListener('pointermove', function (ev) {
    if (!act) {
      if (app.active && app.ctrl) { var ael = app.itemEl(app.active.id); if (ael && ael.contains(ev.target)) app.ctrl.move(local(ev, ael), ev); else if (app.ctrl.leave) app.ctrl.leave(); }
      return;
    }
    if (act.kind === 'scroll') { desk.scrollLeft = act.l - (ev.clientX - act.sx); desk.scrollTop = act.t - (ev.clientY - act.sy); return; }
    if (act.kind === 'widget') { app.ctrl && app.ctrl.move(local(ev, act.el), ev); return; }
    var pi = act.pi != null ? act.pi : app.cur, p = pagePos(ev, pi);
    if (act.kind === 'draw') {
      var evs = ev.getCoalescedEvents ? ev.getCoalescedEvents() : [ev];
      evs.forEach(function (e) {
        var q = pagePos(e, pi), now = performance.now(), dt = Math.max(1, now - act.lt), sp = Math.hypot(q.x - act.last.x, q.y - act.last.y) / dt;
        if (Math.hypot(q.x - act.last.x, q.y - act.last.y) < 0.8) return;
        act.it.pts.push([r2(q.x), r2(q.y), pressureOf(e, sp)]); act.last = q; act.lt = now;
      });
      updateItem(act.it); return;
    }
    if (act.kind === 'erase') { eraseAt(pi, p, act); return; }
    if (act.kind === 'band' || act.kind === 'area') { act.b = p; placeRubber(act.box, act.a, act.b); return; }
    if (act.kind === 'move') {
      var dx = p.x - act.start.x, dy = p.y - act.start.y;
      if (!act.moved && Math.hypot(dx, dy) < 3) return;
      act.moved = true;
      act.items.forEach(function (it, i) {
        var o = act.orig[i];
        if (it.type === 'stroke') it.pts = o.pts.map(function (q) { return [r2(q[0] + dx), r2(q[1] + dy), q[2]]; });
        else if (it.type === 'arrow') { it.x1 = o.x1 + dx; it.y1 = o.y1 + dy; it.x2 = o.x2 + dx; it.y2 = o.y2 + dy; }
        else { it.x = r2(o.x + dx); it.y = r2(o.y + dy); }
        updateItem(it);
      });
      return;
    }
    if (act.kind === 'resize') {
      var it2 = act.it, o2 = act.orig, ddx = p.x - act.start.x, ddy = p.y - act.start.y;
      if (act.h === 'a1') { it2.x1 = o2.x1 + ddx; it2.y1 = o2.y1 + ddy; }
      else if (act.h === 'a2') { it2.x2 = o2.x2 + ddx; it2.y2 = o2.y2 + ddy; }
      else if (it2.type === 'formula') { it2.size = U.clamp(Math.round(o2.size * (act.box.w + ddx) / act.box.w), 10, 120); }
      else {
        if (act.h === 'e' || act.h === 'se') it2.w = Math.max(80, Math.round(o2.w + ddx));
        if (act.h === 's' || act.h === 'se') it2.h = Math.max(60, Math.round(o2.h + ddy));
      }
      updateItem(it2); return;
    }
  });
  function endAct(ev) {
    var a = act; act = null;
    if (!a) return;
    if (a.kind === 'widget') { app.ctrl && app.ctrl.up(local(ev, a.el), ev); return; }
    if (a.kind === 'scroll') return;
    if (a.kind === 'draw') { if (a.it.pts.length === 1) a.it.pts.push([a.it.pts[0][0] + 0.3, a.it.pts[0][1] + 0.3, a.it.pts[0][2]]); updateItem(a.it); app.commit(); return; }
    if (a.kind === 'erase') { if (a.removed.length) app.commit(); return; }
    if (a.kind === 'band' || a.kind === 'area') {
      a.box.remove();
      var x0 = Math.min(a.a.x, a.b.x), y0 = Math.min(a.a.y, a.b.y), x1 = Math.max(a.a.x, a.b.x), y1 = Math.max(a.a.y, a.b.y);
      if (x1 - x0 < 3 && y1 - y0 < 3) return;
      var pg = app.doc.pages[a.pi], ids = [];
      pg.items.forEach(function (it) {
        var inter;
        if (it.type === 'stroke') inter = it.pts.some(function (q) { return q[0] >= x0 && q[0] <= x1 && q[1] >= y0 && q[1] <= y1; });
        else { var b = itemBox(it); inter = a.kind === 'band' ? !(b.x > x1 || b.x + b.w < x0 || b.y > y1 || b.y + b.h < y0) : (b.x >= x0 && b.y >= y0 && b.x + b.w <= x1 && b.y + b.h <= y1); }
        if (inter && !(a.kind === 'area' && it.locked)) ids.push(it.id);
      });
      if (a.kind === 'band') select(ids);
      else if (ids.length) { removeItems(ids); app.commit(); toast('Đã xoá ' + ids.length + ' đối tượng trong vùng'); }
      return;
    }
    if (a.kind === 'move') { if (a.moved) { app.commit(); renderProps(); } return; }
    if (a.kind === 'resize') { if (a.it.type === 'graph' || a.it.type === 'geo' || a.it.type === 'solid') updateItem(a.it); app.commit(); renderProps(); return; }
  }
  desk.addEventListener('pointerup', endAct);
  desk.addEventListener('pointercancel', endAct);
  desk.addEventListener('dblclick', function (ev) {
    if (app.tool !== 'select') return;
    var pi = pageAt(ev); if (pi < 0) return;
    var hit = topItemAt(app.doc.pages[pi], pagePos(ev, pi));
    if (hit && hit.type !== 'stroke' && hit.type !== 'arrow' && hit.type !== 'image') activate(hit);
  });
  desk.addEventListener('wheel', function (ev) {
    if (app.active && app.ctrl && app.ctrl.wheel) {
      var ael = app.itemEl(app.active.id);
      if (ael && ael.contains(ev.target)) { ev.preventDefault(); app.ctrl.wheel(local(ev, ael), ev.deltaY * (ev.deltaMode === 1 ? 30 : 1)); return; }
    }
    if (ev.ctrlKey) { ev.preventDefault(); setZoom(app.zoom * Math.exp(-ev.deltaY * 0.002)); }
  }, { passive: false });
  desk.addEventListener('contextmenu', function (ev) { if (app.active && app.active.type === 'solid') ev.preventDefault(); });
  desk.addEventListener('scroll', function () {
    var H = (app.doc.paper.h + 36) * app.zoom, i = U.clamp(Math.floor((desk.scrollTop + desk.clientHeight / 3) / H), 0, app.doc.pages.length - 1);
    if (i !== app.cur && !app.sel.length && !app.active) { app.cur = i; $$('.page', pagesEl).forEach(function (p, k) { p.classList.toggle('cur', k === i); }); updateTop(); renderProps(); }
  });

  // gõ chữ
  pagesEl.addEventListener('input', function (ev) {
    if (app.active && app.active.type === 'text') { app.active.html = stripAtoms(app.itemEl(app.active.id).querySelector('.body')); }
  });
  pagesEl.addEventListener('dblclick', function (ev) {
    var m = ev.target.closest('.mth');
    if (m && app.active && app.active.type === 'text') {
      prompt2('Sửa công thức trong dòng (LaTeX)', [{ label: 'LaTeX', value: m.getAttribute('data-tex') }], function (v) { m.setAttribute('data-tex', v[0]); m.innerHTML = U.tex(v[0], false); });
    }
  });

  // ------------------------------------------------------------------
  // Công cụ
  // ------------------------------------------------------------------
  var TOOLDEF = [
    ['g', 'Chọn & di chuyển'], ['select', 'Chọn / di chuyển (V)', '<path d="M6 3l12 9-5.2 1 3.2 6.2-2.2 1.1-3.2-6.3L6 18z" fill="currentColor"/>'],
    ['pan', 'Kéo trang (H)', '<path d="M8 11V5.5a1.5 1.5 0 0 1 3 0V11m0-1V4.5a1.5 1.5 0 0 1 3 0V11m0-.5V6a1.5 1.5 0 0 1 3 0v8c0 4-2.5 6-6 6s-5-1.5-6.5-4L3 12.5c-.7-1.1.8-2.4 1.8-1.4L8 14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>'],
    ['g', 'Viết tay'], ['pen', 'Bút thường (P)', '<path d="M4 20l1-4L16 5l3 3L8 19z M14 7l3 3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>'],
    ['ink', 'Bút mực – nét đậm nhạt', '<path d="M12 3l4 7-4 11-4-11z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M12 10v5" stroke="currentColor" stroke-width="1.5"/>'],
    ['hl', 'Bút dạ quang (I)', '<path d="M4 20h7M9 16l-3-3 9-9 3 3z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M3 21h9" stroke="#facc15" stroke-width="3"/>'],
    ['eraser', 'Tẩy nét (E)', '<path d="M8 20h12M5 15l8-9 6 6-8 8H8z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>'],
    ['areaErase', 'Xoá cả vùng (kéo khung)', '<rect x="3.5" y="5" width="17" height="14" rx="1" fill="none" stroke="currentColor" stroke-width="1.4" stroke-dasharray="3 2"/><path d="M9 10l6 6M15 10l-6 6" stroke="#b91c1c" stroke-width="1.8"/>'],
    ['g', 'Công thức'], ['formula', 'Công thức Toán (F)', '<text x="3" y="17" font-size="15" font-family="serif" font-style="italic" fill="currentColor">∑x</text>'],
    ['g', 'Đồ thị'], ['graph', 'Đồ thị hàm số (G)', '<path d="M3 20h18M4 21V3" stroke="currentColor" stroke-width="1.3"/><path d="M5 5c3 13 8 13 15 0" fill="none" stroke="#1d4ed8" stroke-width="1.8"/>'],
    ['g', 'Hình học'], ['geo', 'Hình học động 2D (D)', '<path d="M12 3L3 20h18z" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="14" r="5" fill="none" stroke="#9f1239" stroke-width="1.3"/>'],
    ['solid', 'Hình không gian 3D', '<path d="M12 2L3 18l9 4 9-4z M12 2v20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M3 18l9-5 9 5" fill="none" stroke="currentColor" stroke-dasharray="2.5 2"/>'],
    ['g', 'Văn bản & chú thích'], ['text', 'Văn bản (T)', '<path d="M5 6V4h14v2M12 4v16M9 20h6" fill="none" stroke="currentColor" stroke-width="1.7"/>'],
    ['heading', 'Tiêu đề', '<text x="3" y="17" font-size="14" font-weight="800" font-family="Georgia,serif" fill="currentColor">H1</text>'],
    ['note', 'Khung chú ý', '<rect x="3" y="5" width="18" height="14" rx="2" fill="#fef3c7" stroke="#d97706" stroke-width="1.3"/><path d="M7 10h10M7 14h7" stroke="#92400e" stroke-width="1.3"/>'],
    ['memo', 'Hộp ghi nhớ', '<rect x="3" y="5" width="18" height="14" rx="1.5" fill="#fce7f3" stroke="none"/><path d="M3.8 5v14" stroke="#9f1239" stroke-width="3"/><path d="M8 10h10M8 14h7" stroke="#9f1239" stroke-width="1.3"/>'],
    ['emph', 'Khung nhấn mạnh', '<rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="#9f1239" stroke-width="2"/><path d="M7 12h10" stroke="currentColor" stroke-width="1.3"/>'],
    ['arrow', 'Mũi tên', '<path d="M4 19L18 6" stroke="currentColor" stroke-width="1.7"/><path d="M20 4l-7.5 1.8 5.7 5.7z" fill="currentColor"/>']
  ];
  function buildTools() {
    var h = '';
    TOOLDEF.forEach(function (t) {
      if (t[0] === 'g') { h += '<div class="tgroup" title="' + t[1] + '"></div>'; return; }
      h += '<button type="button" class="tool" data-tool="' + t[0] + '" data-tip="' + t[1] + '"><svg viewBox="0 0 24 24">' + t[2] + '</svg></button>';
    });
    h += '<div class="tgroup"></div><div class="swatches" id="swatches"></div><input type="range" id="penW" min="0.6" max="12" step="0.2" title="Độ dày nét"><div class="wval" id="penWv"></div>';
    $('#tools').innerHTML = h;
    $('#tools').addEventListener('click', function (e) { var b = e.target.closest('[data-tool]'); if (b) setTool(b.dataset.tool); });
    $('#penW').addEventListener('input', function () { var c = app.tool === 'hl' ? app.hl : app.pen; c.w = +this.value; $('#penWv').textContent = this.value; });
    renderSwatches();
  }
  function renderSwatches() {
    var list = app.tool === 'hl' ? HL : INK, cur = app.tool === 'hl' ? app.hl : app.pen;
    $('#swatches').innerHTML = list.map(function (c) { return '<button type="button" class="sw' + (c === cur.color ? ' on' : '') + '" data-c="' + c + '" style="--c:' + c + '" title="Màu"></button>'; }).join('') + '<label class="sw custom" title="Màu khác"><input type="color" id="penColor" value="' + cur.color + '"></label>';
    $$('#swatches .sw[data-c]').forEach(function (b) { b.onclick = function () { cur.color = b.dataset.c; renderSwatches(); applyColorToSel(cur.color); }; });
    $('#penColor').oninput = function () { cur.color = this.value; applyColorToSel(cur.color); };
    $('#penW').value = cur.w; $('#penWv').textContent = cur.w;
  }
  function applyColorToSel(c) {
    if (app.tool !== 'select' || !app.sel.length || app.active) return;
    var changed = false;
    app.curPage().items.forEach(function (it) { if (app.sel.indexOf(it.id) >= 0 && (it.type === 'stroke' || it.type === 'arrow' || it.type === 'formula' || it.type === 'text')) { it.color = c; updateItem(it); changed = true; } });
    if (changed) { app.commit(); renderProps(); }
  }
  function setTool(t) {
    if (t === 'geo') { openInstantGeo(false); return; }
    if (t !== 'select') deactivate();
    app.tool = t;
    $$('#tools .tool').forEach(function (b) { b.classList.toggle('on', b.dataset.tool === t); });
    desk.dataset.tool = t;
    if (mobileView() && t !== 'select') setPropsOpen(false);
    renderSwatches(); showHint();
  }
  var HINTS = {
    select: 'Bấm để chọn, kéo để di chuyển, kéo trên nền để chọn nhiều. Bấm đúp để chỉnh sửa đối tượng (chữ, công thức, đồ thị, hình).',
    pan: 'Kéo để cuộn trang. Ctrl + cuộn chuột để phóng to/thu nhỏ.',
    pen: 'Viết tự do. Đổi màu và độ dày ở cột trái.', ink: 'Bút mực: nét đậm nhạt theo lực nhấn của bút cảm ứng (hoặc theo tốc độ khi dùng chuột).',
    hl: 'Tô dạ quang lên nội dung.', eraser: 'Kéo qua nét viết để tẩy.', areaErase: 'Kéo khung: xoá các nét chạm khung và các đối tượng nằm trọn trong khung.',
    formula: 'Bấm vào trang để chèn công thức.', graph: 'Bấm vào trang để đặt hệ trục đồ thị.', geo: 'Bấm nút 2D để mở khung dựng hình ngay, chọn mẫu nhanh hoặc nhập toạ độ để vẽ.', solid: 'Bấm vào trang để đặt hình không gian.',
    text: 'Bấm vào trang để gõ chữ. Gõ $...$ để chèn công thức trong dòng.', heading: 'Bấm để chèn tiêu đề.', note: 'Bấm để chèn khung chú ý.', memo: 'Bấm để chèn hộp ghi nhớ.', emph: 'Bấm để chèn khung nhấn mạnh.', arrow: 'Bấm để chèn mũi tên, kéo hai đầu để chỉnh.'
  };
  function evalCoord(s) {
    return U.evalNum(String(s == null ? '' : s).replace(/[−–]/g, '-'));
  }
  function showHint() {
    var h = HINTS[app.tool] || '';
    if (app.active) {
      if (app.active.type === 'geo' && app.ctrl) h = '✎ Đang dựng hình — ' + app.ctrl.hint() + ' · Kéo "✥ Dời" để dời khung · Esc để thoát.';
      if (app.active.type === 'graph') h = '✎ Đang chỉnh đồ thị — kéo để dời hệ trục, cuộn để phóng to · Kéo "✥ Dời" để dời khung · Esc để thoát.';
      if (app.active.type === 'solid') h = '✎ Bấm vào đỉnh hoặc kéo trong hình để xoay 3D tại chỗ · Cuộn để phóng to · Kéo "✥ Dời" ở góc trên nếu muốn dời khung.';
      if (app.active.type === 'text') h = '✎ Đang gõ chữ — gõ $...$ để chèn công thức, định dạng ở bảng bên phải. Esc hoặc bấm ra ngoài để xong.';
      if (app.active.type === 'formula') h = '✎ Sửa công thức ở bảng bên phải (LaTeX).';
    }
    var he = $('#hint');
    if (he && he.textContent !== h) {
      he.textContent = h;
      he.classList.remove('fade');
      clearTimeout(he._t);
      he._t = setTimeout(function () { he.classList.add('fade'); }, 5000);
    }
  }
  app.toast = toast;
  function toast(t) { var el = $('#toast'); el.textContent = t; el.classList.add('show'); clearTimeout(el._t); el._t = setTimeout(function () { el.classList.remove('show'); }, 2200); }

  // ------------------------------------------------------------------
  // Bảng thuộc tính
  // ------------------------------------------------------------------
  var props = $('#propsInner') || $('#props');
  function selItems() { var pg = app.curPage(); return pg.items.filter(function (it) { return app.sel.indexOf(it.id) >= 0; }); }
  function renderProps() {
    syncPropsToggleBtn();
    var its = selItems();
    var mt = $('#mPropsTitle');
    if (mt) mt.textContent = !its.length ? '⚙ Cài đặt trang' : (its.length > 1 ? ('⚙ Đã chọn ' + its.length + ' đối tượng') : '⚙ Thuộc tính đối tượng');
    if (!its.length) pageProps();
    else if (its.length > 1) multiProps(its);
    else {
      var it = its[0];
      ({ text: textProps, formula: formulaProps, graph: graphProps, geo: geoProps, solid: solidProps, stroke: strokeProps, arrow: arrowProps, image: imageProps }[it.type])(it);
    }
  }
  function section(title, body) { return '<section class="psec"><h4>' + title + '</h4>' + body + '</section>'; }
  function commonBtns(it) {
    return '<div class="prow wrap"><button type="button" class="pb" data-c="front">Đưa lên trên</button><button type="button" class="pb" data-c="back">Đưa xuống dưới</button>' +
      '<button type="button" class="pb" data-c="dup">Nhân bản</button><button type="button" class="pb" data-c="lock">' + (it.locked ? 'Mở khoá' : 'Khoá') + '</button><button type="button" class="pb danger" data-c="del">Xoá</button></div>';
  }
  function bindCommon(it) {
    $$('[data-c]', props).forEach(function (b) {
      b.onclick = function () {
        var c = b.dataset.c;
        if (c === 'del') { removeItems([it.id]); app.commit(); }
        if (c === 'front' || c === 'back') bringFront([it.id], c === 'front');
        if (c === 'dup') { copySel(); pasteClip(); }
        if (c === 'lock') { it.locked = !it.locked; if (it.locked && app.active && app.active.id === it.id) deactivate(); updateItem(it); app.commit(); renderProps(); }
      };
    });
  }
  function colorRow(cur, attr) {
    return '<div class="prow">' + INK.map(function (c) { return '<button type="button" class="sw' + (c === cur ? ' on' : '') + '" ' + attr + '="' + c + '" style="--c:' + c + '"></button>'; }).join('') + '</div>';
  }
  function pageProps() {
    var pg = app.curPage();
    var h = section('Trang hiện tại', '<label class="pl">Tên trang <input id="pgName" value="' + U.esc(pg.name) + '"></label>' +
      '<label class="pl">Nền giấy <select id="pgBg">' + [['plain', 'Giấy trắng'], ['lined', 'Giấy kẻ dòng'], ['grid', 'Giấy ô vuông'], ['dot', 'Giấy chấm'], ['clear', 'Nền trong suốt']].map(function (o) { return '<option value="' + o[0] + '"' + (pg.bg === o[0] ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select></label>' +
      '<label class="pl">Lề trang: <b id="pgMv">' + pg.margin + ' px</b><input type="range" id="pgM" min="0" max="120" step="4" value="' + pg.margin + '"></label>' +
      '<label class="chk"><input type="checkbox" id="pgAll"> Áp dụng nền & lề cho mọi trang</label>');
    h += section('Khổ giấy', '<select id="paper">' + Object.keys(PAPERS).map(function (k) { return '<option' + (app.doc.paperName === k ? ' selected' : '') + '>' + k + '</option>'; }).join('') + '</select>');
    h += section('Hướng dẫn nhanh', '<ul class="tips"><li>Chọn công cụ bên trái rồi bấm lên trang để chèn.</li><li><b>Bấm đúp</b> vào một đối tượng để chỉnh sửa bên trong (dựng hình, đồ thị, xoay 3D, sửa chữ).</li><li><b>Esc</b> để thoát chỉnh sửa · <b>Delete</b> để xoá · <b>Ctrl+Z / Ctrl+Y</b> hoàn tác.</li><li>Trong ô chữ, gõ <code>$\\frac{1}{2}$</code> để chèn công thức.</li><li>Ctrl + cuộn chuột để phóng to trang.</li></ul>');
    props.innerHTML = h;
    $('#pgName').onchange = function () { pg.name = this.value || 'Trang'; renderAll(); app.commit(); };
    $('#pgBg').onchange = function () { var v = this.value; (($('#pgAll').checked) ? app.doc.pages : [pg]).forEach(function (p) { p.bg = v; }); renderAll(); app.commit(); };
    $('#pgM').oninput = function () { var v = +this.value; $('#pgMv').textContent = v + ' px'; (($('#pgAll').checked) ? app.doc.pages : [pg]).forEach(function (p) { p.margin = v; }); $$('.page', pagesEl).forEach(function (el, i) { el.style.setProperty('--m', app.doc.pages[i].margin + 'px'); }); };
    $('#pgM').onchange = function () { app.commit(); };
    $('#paper').onchange = function () { app.doc.paperName = this.value; var p = PAPERS[this.value]; app.doc.paper = { w: p[0], h: p[1] }; renderAll(); app.commit(); };
  }
  function multiProps(its) {
    props.innerHTML = section('Đã chọn ' + its.length + ' đối tượng', '<p class="muted">Kéo để di chuyển cùng lúc. Bấm một màu ở cột trái để đổi màu nét/chữ.</p><div class="prow wrap"><button type="button" class="pb" id="mFront">Đưa lên trên</button><button type="button" class="pb" id="mCopy">Sao chép</button><button type="button" class="pb danger" id="mDel">Xoá tất cả</button></div>');
    $('#mDel').onclick = function () { removeItems(its.map(function (i) { return i.id; })); app.commit(); };
    $('#mFront').onclick = function () { bringFront(its.map(function (i) { return i.id; }), true); };
    $('#mCopy').onclick = function () { copySel(); toast('Đã sao chép – Ctrl+V để dán'); };
  }
  function strokeProps(it) {
    props.innerHTML = section('Nét viết tay', '<p class="muted">' + ({ pen: 'Bút thường', ink: 'Bút mực', hl: 'Bút dạ quang' }[it.tool]) + '</p>' + colorRow(it.color, 'data-col') +
      '<label class="pl">Độ dày <input type="range" id="sW" min="0.6" max="' + (it.tool === 'hl' ? 40 : 14) + '" step="0.2" value="' + it.w0 + '"></label>') + section('Sắp xếp', commonBtns(it));
    $$('[data-col]', props).forEach(function (b) { b.onclick = function () { it.color = b.dataset.col; updateItem(it); app.commit(); renderProps(); }; });
    $('#sW').oninput = function () { it.w0 = +this.value; updateItem(it); }; $('#sW').onchange = app.commit;
    bindCommon(it);
  }
  function arrowProps(it) {
    props.innerHTML = section('Mũi tên', colorRow(it.color, 'data-col') + '<label class="pl">Độ dày <input type="range" id="aW" min="1" max="8" step="0.5" value="' + (it.w0 || 2) + '"></label>' +
      '<label class="chk"><input type="checkbox" id="aDash"' + (it.dash ? ' checked' : '') + '> Nét đứt</label><label class="chk"><input type="checkbox" id="aBoth"' + (it.both ? ' checked' : '') + '> Hai đầu mũi tên</label><p class="muted">Kéo hai chấm tròn ở đầu mũi tên để chỉnh hướng.</p>') + section('Sắp xếp', commonBtns(it));
    $$('[data-col]', props).forEach(function (b) { b.onclick = function () { it.color = b.dataset.col; updateItem(it); app.commit(); renderProps(); }; });
    $('#aW').oninput = function () { it.w0 = +this.value; updateItem(it); }; $('#aW').onchange = app.commit;
    $('#aDash').onchange = function () { it.dash = this.checked; updateItem(it); app.commit(); };
    $('#aBoth').onchange = function () { it.both = this.checked; updateItem(it); app.commit(); };
    bindCommon(it);
  }
  function imageProps(it) {
    props.innerHTML = section('Ảnh chụp', '<p class="muted">Ảnh tĩnh của một mô hình. Kéo góc để đổi kích thước.</p>') + section('Sắp xếp', commonBtns(it));
    bindCommon(it);
  }
  // --- chữ ---
  function textProps(it) {
    var editing = app.active && app.active.id === it.id;
    var h = section('Văn bản', (editing ? '' : '<p class="muted">Bấm đúp vào khung chữ để sửa nội dung.</p>') +
      '<div class="prow wrap fmt">' +
      '<button type="button" class="pb ico" data-ex="bold" title="In đậm (Ctrl+B)"><b>B</b></button><button type="button" class="pb ico" data-ex="italic" title="In nghiêng (Ctrl+I)"><i>I</i></button><button type="button" class="pb ico" data-ex="underline" title="Gạch chân"><u>U</u></button>' +
      '<button type="button" class="pb ico" data-ex="insertUnorderedList" title="Gạch đầu dòng">•≡</button><button type="button" class="pb ico" data-ex="insertOrderedList" title="Đánh số">1.≡</button>' +
      '<button type="button" class="pb ico" data-blk="h1" title="Tiêu đề lớn">H1</button><button type="button" class="pb ico" data-blk="h2" title="Tiêu đề nhỏ">H2</button><button type="button" class="pb ico" data-blk="div" title="Đoạn thường">¶</button>' +
      '<button type="button" class="pb" id="insMath" title="Chèn công thức trong dòng">+ ∑ công thức</button></div>' +
      (editing ? '<div class="prow">' + INK.map(function (c) { return '<button type="button" class="sw" data-fc="' + c + '" style="--c:' + c + '" title="Tô màu phần chữ đang chọn"></button>'; }).join('') + '</div><p class="muted">Màu ở trên áp dụng cho phần chữ đang bôi đen.</p>' : '') +
      '<label class="pl">Phông chữ <select id="tFont">' + [['serif', 'Có chân (Lora)'], ['sans', 'Không chân (Be Vietnam Pro)'], ['hand', 'Viết tay'], ['mono', 'Đơn cách']].map(function (o) { return '<option value="' + o[0] + '"' + ((it.font || 'serif') === o[0] ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select></label>' +
      '<label class="pl">Cỡ chữ <input type="number" id="tSize" min="8" max="72" value="' + (it.size || 16) + '"></label>' +
      '<div class="pl">Màu chữ cả khung</div>' + colorRow(it.color || '#1c1917', 'data-tc') +
      '<label class="pl">Kiểu khung <select id="tBox">' + [['none', 'Không khung'], ['note', 'Khung chú ý (vàng)'], ['emph', 'Khung nhấn mạnh'], ['memo', 'Hộp ghi nhớ'], ['title', 'Tiêu đề có gạch chân']].map(function (o) { return '<option value="' + o[0] + '"' + ((it.box || 'none') === o[0] ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select></label>');
    props.innerHTML = h + section('Sắp xếp', commonBtns(it));
    $$('[data-ex],[data-blk],[data-fc],#insMath', props).forEach(function (b) { b.addEventListener('mousedown', function (e) { e.preventDefault(); }); });
    function ensureEdit() { if (!(app.active && app.active.id === it.id)) activate(it); }
    $$('[data-ex]', props).forEach(function (b) { b.onclick = function () { ensureEdit(); document.execCommand(b.dataset.ex); syncText(it); }; });
    $$('[data-blk]', props).forEach(function (b) { b.onclick = function () { ensureEdit(); document.execCommand('formatBlock', false, b.dataset.blk); syncText(it); }; });
    $$('[data-fc]', props).forEach(function (b) { b.onclick = function () { document.execCommand('foreColor', false, b.dataset.fc); syncText(it); }; });
    $('#insMath').onclick = function () {
      ensureEdit();
      var sel = getSelection(), range = sel.rangeCount ? sel.getRangeAt(0).cloneRange() : null;
      prompt2('Chèn công thức trong dòng', [{ label: 'LaTeX (ví dụ \\sqrt{2}, x^2, \\frac{a}{b})', value: '' }], function (v) {
        if (!v[0].trim()) return;
        var body = app.itemEl(it.id).querySelector('.body');
        var s = document.createElement('span'); s.className = 'mth'; s.setAttribute('data-tex', v[0]); s.setAttribute('contenteditable', 'false'); s.innerHTML = U.tex(v[0], false);
        if (range && body.contains(range.startContainer)) { range.insertNode(s); range.setStartAfter(s); } else body.appendChild(s);
        body.appendChild(document.createTextNode(' '));
        syncText(it); app.commit();
      });
    };
    $$('[data-tc]', props).forEach(function (b) { b.onclick = function () { it.color = b.dataset.tc; updateItem(it); app.commit(); renderProps(); }; });
    $('#tFont').onchange = function () { it.font = this.value; updateItem(it); app.commit(); };
    $('#tSize').onchange = function () { it.size = U.clamp(+this.value || 16, 8, 72); updateItem(it); app.commit(); };
    $('#tBox').onchange = function () { it.box = this.value; updateItem(it); app.commit(); };
    bindCommon(it);
  }
  function syncText(it) { var el = app.itemEl(it.id); if (el) it.html = stripAtoms(el.querySelector('.body')); }
  // --- công thức ---
  var TEX_TPL = [
    ['Phân số', '\\frac{a}{b}'], ['Căn', '\\sqrt{x}'], ['Căn bậc n', '\\sqrt[n]{x}'], ['Lũy thừa', 'x^{2}'], ['Chỉ số', 'x_{1}'],
    ['Hệ PT', '\\begin{cases} x+y=5 \\\\ x-y=1 \\end{cases}'], ['Ma trận', '\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}'], ['Định thức', '\\begin{vmatrix} a & b \\\\ c & d \\end{vmatrix}'],
    ['Tổng', '\\sum_{k=1}^{n} k'], ['Tích', '\\prod_{k=1}^{n} k'], ['Tích phân', '\\int_{a}^{b} f(x)\\,dx'], ['Giới hạn', '\\lim_{x \\to 0} \\frac{\\sin x}{x}'],
    ['Đạo hàm', "f'(x) = \\frac{dy}{dx}"], ['Vectơ', '\\overrightarrow{AB}'], ['Góc', '\\widehat{ABC}'], ['Tam giác', '\\triangle ABC'],
    ['Vuông góc', 'a \\perp b'], ['Song song', 'a \\parallel b'], ['Đồng dạng', '\\triangle ABC \\backsim \\triangle DEF'], ['Bằng nhau', '\\triangle ABC = \\triangle DEF'],
    ['Thuộc', 'x \\in \\mathbb{R}'], ['Tập con', 'A \\subset B'], ['Hợp/giao', 'A \\cup B,\\ A \\cap B'], ['Rỗng', '\\varnothing'],
    ['Suy ra', '\\Rightarrow'], ['Tương đương', '\\Leftrightarrow'], ['Với mọi/tồn tại', '\\forall x,\\ \\exists y'], ['Vì/nên', '\\because\\ \\therefore'],
    ['Cung', '\\overset{\\frown}{AB}'], ['Độ', '60^{\\circ}'], ['Khác', '\\neq'], ['≤ ≥', '\\leq \\ \\geq'], ['± ∞', '\\pm \\infty'], ['π α β', '\\pi \\ \\alpha \\ \\beta']
  ];
  function formulaProps(it) {
    var h = section('Công thức (LaTeX)', '<textarea id="texInput" rows="4" spellcheck="false">' + U.esc(it.tex) + '</textarea><div class="texerr" id="texErr"></div>' +
      '<div class="tpl">' + TEX_TPL.map(function (t, i) { return '<button type="button" class="tb" data-tpl="' + i + '" title="' + U.esc(t[1]) + '">' + U.tex(t[1].length > 40 ? t[1].replace(/\\begin\{cases\}[\s\S]*\\end\{cases\}/, '\\begin{cases}\\cdot\\\\\\cdot\\end{cases}') : t[1], false) + '<span>' + t[0] + '</span></button>'; }).join('') + '</div>' +
      '<label class="pl">Cỡ chữ <input type="range" id="fSize" min="10" max="96" value="' + (it.size || 24) + '"></label>' + '<div class="pl">Màu</div>' + colorRow(it.color || '#1c1917', 'data-col'));
    props.innerHTML = h + section('Sắp xếp', commonBtns(it));
    var ta = $('#texInput');
    ta.oninput = function () {
      it.tex = ta.value;
      try { root.katex.renderToString(ta.value, { throwOnError: true, displayMode: true }); $('#texErr').textContent = ''; } catch (e) { $('#texErr').textContent = 'Lỗi LaTeX: ' + String(e.message).replace(/^KaTeX parse error: /, ''); }
      updateItem(it); app.commitLater();
    };
    ta.onkeydown = function (e) { if (e.key === 'Escape') { deactivate(); select([]); } };
    $$('[data-tpl]', props).forEach(function (b) {
      b.onclick = function () {
        var t = TEX_TPL[+b.dataset.tpl][1], s = ta.selectionStart, e = ta.selectionEnd;
        ta.value = ta.value.slice(0, s) + t + ta.value.slice(e); ta.focus(); ta.setSelectionRange(s + t.length, s + t.length); ta.oninput();
      };
    });
    $('#fSize').oninput = function () { it.size = +this.value; updateItem(it); }; $('#fSize').onchange = app.commit;
    $$('[data-col]', props).forEach(function (b) { b.onclick = function () { it.color = b.dataset.col; updateItem(it); app.commit(); renderProps(); }; });
    bindCommon(it);
  }
  // --- đồ thị ---
  function graphProps(it) {
    var g = it.graph, editing = app.active && app.active.id === it.id;
    var h = section('Hàm số', (editing ? '' : '<p class="muted">Bấm đúp vào đồ thị để kéo/phóng to bằng chuột.</p>') + '<div id="fnList">' + g.fns.map(function (f, i) {
      return '<div class="fnrow"><input type="checkbox" data-fshow="' + i + '"' + (f.show ? ' checked' : '') + ' title="Hiện/ẩn"><span class="fy">y =</span><input class="fexpr" data-fexpr="' + i + '" value="' + U.esc(f.expr) + '" spellcheck="false">' +
        '<input type="color" data-fcol="' + i + '" value="' + f.color + '" title="Màu"><button type="button" class="ox" data-fdel="' + i + '" title="Xoá">×</button></div><div class="ferr" id="ferr' + i + '"></div>';
    }).join('') + '</div><button type="button" class="pb" id="fAdd">+ Thêm hàm số</button><p class="muted">Ví dụ: <code>x^2-2x-3</code>, <code>sin(x)</code>, <code>1/x</code>, <code>√x</code>, <code>|x-2|</code>, <code>2,5x+1</code></p>');
    g.pts = g.pts || [];
    var ptNames = 'ABCDEFGHMNPQK';
    function nextPtName() {
      for (var k = 0; k < ptNames.length; k++) if (!g.pts.some(function (q) { return q.name === ptNames[k]; })) return ptNames[k];
      return 'P' + (g.pts.length + 1);
    }
    h += section('Điểm trên hệ trục Oxy',
      '<div class="prow" style="flex-wrap:nowrap">' +
      '<input id="grpName" placeholder="Tên (' + nextPtName() + ')" maxlength="6" style="width:58px;border:1px solid #d6d3d1;border-radius:7px;padding:5px 6px">' +
      '<input id="grpX" placeholder="x" inputmode="decimal" style="flex:1;min-width:0;border:1px solid #d6d3d1;border-radius:7px;padding:5px 6px">' +
      '<input id="grpY" placeholder="y" inputmode="decimal" style="flex:1;min-width:0;border:1px solid #d6d3d1;border-radius:7px;padding:5px 6px">' +
      '<button type="button" class="pb primary" id="grpAdd">＋ Điểm</button>' +
      '</div>' +
      (g.pts.length ? '<div id="grPtList">' + g.pts.map(function (pt, i) {
        return '<div class="prow" style="flex-wrap:nowrap;margin:4px 0" data-grprow="' + i + '">' +
          '<input type="checkbox" data-grpshow="' + i + '"' + (pt.show !== false ? ' checked' : '') + ' title="Hiện/ẩn">' +
          '<input data-grpnm="' + i + '" value="' + U.esc(pt.name || '') + '" style="width:36px;border:1px solid #d6d3d1;border-radius:6px;padding:3px 4px;font-weight:700;text-align:center">' +
          '<input data-grpx="' + i + '" value="' + U.num(pt.x, 4) + '" title="Hoành độ x" style="flex:1;min-width:0;border:1px solid #d6d3d1;border-radius:6px;padding:3px 5px">' +
          '<input data-grpy="' + i + '" value="' + U.num(pt.y, 4) + '" title="Tung độ y" style="flex:1;min-width:0;border:1px solid #d6d3d1;border-radius:6px;padding:3px 5px">' +
          '<input type="color" data-grpcol="' + i + '" value="' + (pt.color || '#be123c') + '" style="width:24px;height:24px;border:0;padding:0;background:none;cursor:pointer" title="Màu">' +
          '<button type="button" class="ox" data-grpdel="' + i + '" title="Xoá">×</button>' +
          '</div>';
      }).join('') + '</div><label class="chk"><input type="checkbox" id="grConn"' + (g.connectPts ? ' checked' : '') + '> Nối các điểm theo thứ tự</label>' : '<p class="muted">Nhập toạ độ (x; y) để chấm điểm và gióng vuông góc lên Ox, Oy.</p>'));
    h += section('Khung nhìn', '<div class="rng"><label>x từ <input data-rv="xmin" value="' + U.num(g.view.xmin, 3) + '"></label><label>đến <input data-rv="xmax" value="' + U.num(g.view.xmax, 3) + '"></label>' +
      '<label>y từ <input data-rv="ymin" value="' + U.num(g.view.ymin, 3) + '"></label><label>đến <input data-rv="ymax" value="' + U.num(g.view.ymax, 3) + '"></label></div>' +
      '<div class="prow wrap"><button type="button" class="pb" id="gEq">Tỉ lệ 1:1</button><button type="button" class="pb" id="gReset">Mặc định</button></div>' +
      '<label class="chk"><input type="checkbox" id="gGrid"' + (g.grid ? ' checked' : '') + '> Lưới toạ độ</label><label class="chk"><input type="checkbox" id="gAxes"' + (g.axes ? ' checked' : '') + '> Trục Ox, Oy</label>' +
      '<label class="chk"><input type="checkbox" id="gPts"' + (g.showPts ? ' checked' : '') + '> Đánh dấu điểm đặc biệt</label><label class="chk"><input type="checkbox" id="gLab"' + (g.showLabels ? ' checked' : '') + '> Ghi tên hàm số</label>');
    h += section('Phân tích (trong khung nhìn)', '<div id="gAna"></div>');
    h += section('Bảng giá trị', '<div class="rng"><label>Hàm <select id="tvF">' + g.fns.map(function (f, i) { return '<option value="' + i + '">y = ' + U.esc(f.expr) + '</option>'; }).join('') + '</select></label>' +
      '<label>x từ <input id="tvA" value="-2"></label><label>đến <input id="tvB" value="2"></label><label>bước <input id="tvS" value="1"></label></div><div class="prow wrap"><button type="button" class="pb" id="tvGo">Lập bảng</button><button type="button" class="pb" id="tvIns">Chèn bảng vào trang</button></div><div id="tvOut"></div>');
    h += section('Xuất riêng đồ thị', exportBtns()) + section('Sắp xếp', commonBtns(it));
    props.innerHTML = h;
    function upd() { updateItem(it); app.commitLater(); renderAna(); }
    $$('[data-fexpr]', props).forEach(function (inp) {
      inp.oninput = function () {
        var i = +inp.dataset.fexpr; g.fns[i].expr = inp.value;
        var ok = true; try { U.compile(inp.value); } catch (e) { ok = false; }
        $('#ferr' + i).textContent = ok ? '' : 'Biểu thức chưa đúng';
        upd();
      };
    });
    $$('[data-fshow]', props).forEach(function (c) { c.onchange = function () { g.fns[+c.dataset.fshow].show = c.checked; upd(); }; });
    $$('[data-fcol]', props).forEach(function (c) { c.oninput = function () { g.fns[+c.dataset.fcol].color = c.value; upd(); }; });
    $$('[data-fdel]', props).forEach(function (b) { b.onclick = function () { g.fns.splice(+b.dataset.fdel, 1); upd(); graphProps(it); }; });
    $('#fAdd').onclick = function () { g.fns.push({ id: U.uid('f'), expr: '2x+1', color: Graph.PALETTE[g.fns.length % Graph.PALETTE.length], show: true }); upd(); graphProps(it); };
    function submitGraphPt() {
      try {
        var xv = ($('#grpX').value || '').trim(), yv = ($('#grpY').value || '').trim();
        var x = evalCoord(xv === '' ? '0' : xv), y = evalCoord(yv === '' ? '0' : yv);
        if (!isFinite(x) || !isFinite(y)) throw new Error();
        var nm = ($('#grpName').value || '').trim() || nextPtName();
        g.pts.push({ id: U.uid('pt'), name: nm, x: +x.toPrecision(12), y: +y.toPrecision(12), color: Graph.PALETTE[(g.pts.length + 1) % Graph.PALETTE.length], show: true });
        Graph.fitPoint && Graph.fitPoint(g, x, y);
        upd(); graphProps(it);
        setTimeout(function () { var xEl = $('#grpX'); if (xEl) xEl.focus(); }, 10);
      } catch (e) { toast('Toạ độ x, y chưa hợp lệ'); }
    }
    if ($('#grpAdd')) $('#grpAdd').onclick = submitGraphPt;
    ['grpName', 'grpX', 'grpY'].forEach(function (id) {
      var el = $('#' + id); if (el) el.onkeydown = function (ev) { ev.stopPropagation(); if (ev.key === 'Enter') { ev.preventDefault(); submitGraphPt(); } };
    });
    $$('[data-grpshow]', props).forEach(function (c) { c.onchange = function () { g.pts[+c.dataset.grpshow].show = c.checked; upd(); }; });
    $$('[data-grpnm]', props).forEach(function (inp) { inp.onchange = function () { g.pts[+inp.dataset.grpnm].name = inp.value.trim(); upd(); }; });
    $$('[data-grpx]', props).forEach(function (inp) {
      inp.onchange = function () { try { var v = evalCoord(inp.value); if (!isFinite(v)) throw new Error(); g.pts[+inp.dataset.grpx].x = +v.toPrecision(12); Graph.fitPoint && Graph.fitPoint(g, v, g.pts[+inp.dataset.grpx].y); upd(); } catch (e) { toast('Hoành độ không hợp lệ'); } };
    });
    $$('[data-grpy]', props).forEach(function (inp) {
      inp.onchange = function () { try { var v = evalCoord(inp.value); if (!isFinite(v)) throw new Error(); g.pts[+inp.dataset.grpy].y = +v.toPrecision(12); Graph.fitPoint && Graph.fitPoint(g, g.pts[+inp.dataset.grpy].x, v); upd(); } catch (e) { toast('Tung độ không hợp lệ'); } };
    });
    $$('[data-grpcol]', props).forEach(function (c) { c.oninput = function () { g.pts[+c.dataset.grpcol].color = c.value; upd(); }; });
    $$('[data-grpdel]', props).forEach(function (b) { b.onclick = function () { g.pts.splice(+b.dataset.grpdel, 1); upd(); graphProps(it); }; });
    if ($('#grConn')) $('#grConn').onchange = function () { g.connectPts = this.checked; upd(); };
    $$('[data-rv]', props).forEach(function (inp) {
      inp.onchange = function () { try { var v = U.evalNum(inp.value); var nv = U.clone(g.view); nv[inp.dataset.rv] = v; if (nv.xmax > nv.xmin && nv.ymax > nv.ymin) { g.view = nv; upd(); } } catch (e) { toast('Giá trị không hợp lệ'); } };
    });
    $('#gEq').onclick = function () { var v = g.view, cx = (v.xmin + v.xmax) / 2, cy = (v.ymin + v.ymax) / 2, k = (v.xmax - v.xmin) / it.w; g.view = { xmin: v.xmin, xmax: v.xmax, ymin: cy - k * it.h / 2, ymax: cy + k * it.h / 2 }; upd(); graphProps(it); };
    $('#gReset').onclick = function () { g.view = { xmin: -5, xmax: 6, ymin: -5, ymax: 6 }; upd(); graphProps(it); };
    [['gGrid', 'grid'], ['gAxes', 'axes'], ['gPts', 'showPts'], ['gLab', 'showLabels']].forEach(function (q) { $('#' + q[0]).onchange = function () { g[q[1]] = this.checked; upd(); }; });
    function renderAna() {
      var pts = Graph.analyze(g), lab = { root: 'Nghiệm (cắt Ox)', yint: 'Cắt Oy', vertex: 'Đỉnh parabol', min: 'Cực tiểu', max: 'Cực đại', inter: 'Giao điểm' };
      var el = $('#gAna'); if (!el) return;
      el.innerHTML = pts.length ? pts.map(function (p) {
        var who = p.kind === 'inter' ? 'y = ' + U.esc(p.f.expr) + ' và y = ' + U.esc(p.g.expr) : 'y = ' + U.esc(p.f.expr);
        return '<div class="ana"><span class="dot" style="--c:' + p.f.color + '"></span><div><b>' + lab[p.kind] + '</b> <small>' + who + '</small><br>(' + U.exactHtml(p.x) + '; ' + U.exactHtml(p.y) + ')</div></div>';
      }).join('') : '<p class="muted">Không có điểm đặc biệt trong khung nhìn.</p>';
    }
    renderAna();
    app.graphPanelRange = function () { $$('[data-rv]', props).forEach(function (inp) { inp.value = U.num(g.view[inp.dataset.rv], 3); }); renderAna(); };
    var lastTable = null;
    function table() {
      var f = Graph.fnOf(g.fns[+$('#tvF').value]); if (!f) return null;
      var a = U.evalNum($('#tvA').value), b = U.evalNum($('#tvB').value), s = U.evalNum($('#tvS').value);
      if (!(s > 0) || b < a || (b - a) / s > 40) { toast('Tối đa 40 cột, bước phải dương'); return null; }
      var xs = []; for (var x = a; x <= b + 1e-9; x += s) xs.push(+x.toPrecision(12));
      return { xs: xs, ys: xs.map(function (x) { return f(x); }), expr: g.fns[+$('#tvF').value].expr };
    }
    function tableHtml(t) {
      return '<table class="vt"><tr><td><i>x</i></td>' + t.xs.map(function (x) { return '<td>' + U.num(x, 3) + '</td>'; }).join('') + '</tr><tr><td><i>y</i></td>' + t.ys.map(function (y) { return '<td>' + (isFinite(y) ? U.exactText(y) : '∄') + '</td>'; }).join('') + '</tr></table>';
    }
    $('#tvGo').onclick = function () { try { lastTable = table(); if (lastTable) $('#tvOut').innerHTML = tableHtml(lastTable); } catch (e) { toast('Giá trị không hợp lệ'); } };
    $('#tvIns').onclick = function () {
      try { lastTable = table(); } catch (e) { lastTable = null; }
      if (!lastTable) return;
      var t = { id: U.uid('t'), type: 'text', x: it.x, y: Math.min(app.doc.paper.h - 80, it.y + it.h + 12), w: Math.min(app.doc.paper.w - it.x - 10, 60 + lastTable.xs.length * 52), html: '<div>Bảng giá trị của y = ' + U.esc(lastTable.expr) + '</div>' + tableHtml(lastTable), size: 15, font: 'serif', color: '#1c1917', box: 'none' };
      deactivate(); addItem(t, app.cur); select([t.id]); app.commit();
    };
    bindExport(it); bindCommon(it);
  }
  function exportBtns() { return '<div class="prow wrap"><button type="button" class="pb" data-wx="svg">Tải SVG</button><button type="button" class="pb" data-wx="png2">PNG ×2</button><button type="button" class="pb" data-wx="png4">PNG ×4</button></div><label class="chk"><input type="checkbox" id="wxClear"> Nền trong suốt</label>'; }
  function bindExport(it) {
    $$('[data-wx]', props).forEach(function (b) { b.onclick = function () { var f = b.dataset.wx; MN.Export.widgetExport(app, it, f === 'svg' ? 'svg' : 'png', f === 'png4' ? 4 : 2, $('#wxClear').checked); }; });
  }
  // --- hình học 2D ---
  function geoProps(it) {
    var g = it.geo, editing = app.active && app.active.id === it.id, ctrl = editing ? app.ctrl : null;
    var M = Geo.makeModel(g); M.recompute();
    var freePts = g.objs.filter(function (o) { return o.t === 'free' && !o.aux; });
    var h = '';
    h += section('Tạo nhanh hình 2D',
      '<div class="prow wrap">' +
      '<button type="button" class="pb" data-gpre="tri">△ Tam giác</button>' +
      '<button type="button" class="pb" data-gpre="tri_alt">△⊥ Tam giác đường cao</button>' +
      '<button type="button" class="pb" data-gpre="rtri">⊿ Tam giác vuông</button>' +
      '<button type="button" class="pb" data-gpre="square">□ Vuông</button>' +
      '<button type="button" class="pb" data-gpre="rect">▭ Chữ nhật</button>' +
      '<button type="button" class="pb" data-gpre="circ">○ Tròn</button>' +
      '<button type="button" class="pb" data-gpre="axes">┼ Trục Oxy</button>' +
      '<button type="button" class="pb primary" id="gNewFrame">＋ Khung 2D mới</button>' +
      '</div>');
    var coordRows = freePts.map(function (pt) {
      return '<div class="prow" style="flex-wrap:nowrap;margin:4px 0" data-fprow="' + pt.id + '">' +
        '<b style="min-width:22px;color:var(--wine)">' + U.esc(pt.n) + '</b>' +
        '<input data-fpx="' + pt.id + '" value="' + U.num(pt.p.x, 4) + '" title="Hoành độ x" style="flex:1;min-width:0;border:1px solid #d6d3d1;border-radius:6px;padding:4px 6px">' +
        '<input data-fpy="' + pt.id + '" value="' + U.num(pt.p.y, 4) + '" title="Tung độ y" style="flex:1;min-width:0;border:1px solid #d6d3d1;border-radius:6px;padding:4px 6px">' +
        '<button type="button" class="ox" data-fpdel="' + pt.id + '" title="Xoá điểm">×</button>' +
        '</div>';
    }).join('');
    h += section('Nhập toạ độ các điểm (Oxy)',
      '<div class="prow" style="flex-wrap:nowrap">' +
      '<input id="gpName" placeholder="Tên" maxlength="6" style="width:52px;border:1px solid #d6d3d1;border-radius:7px;padding:5px 6px">' +
      '<input id="gpX" placeholder="x" inputmode="decimal" style="flex:1;min-width:0;border:1px solid #d6d3d1;border-radius:7px;padding:5px 6px">' +
      '<input id="gpY" placeholder="y" inputmode="decimal" style="flex:1;min-width:0;border:1px solid #d6d3d1;border-radius:7px;padding:5px 6px">' +
      '<button type="button" class="pb primary" id="gpAdd">＋ Đặt</button>' +
      '</div>' +
      (coordRows ? '<div class="muted">Sửa nhanh toạ độ x, y (hỗ trợ <code>1/2</code>, <code>sqrt(2)</code>):</div>' + coordRows : '<p class="muted">Nhập tên điểm, hoành độ x, tung độ y rồi bấm Đặt (tự bật hệ trục Oxy).</p>') +
      (freePts.length >= 2 ? '<div class="prow wrap"><button type="button" class="pb" id="gpConn">Nối đoạn các điểm</button>' + (freePts.length >= 3 ? '<button type="button" class="pb" id="gpPoly">Khép kín đa giác</button>' : '') + '</div>' : ''));
    if (!editing) h += section('Hình học động', '<p class="muted">Bấm vào khung (hoặc nút dưới) để dựng hình và kéo thả điểm.</p><button type="button" class="pb primary" id="geoEdit">✎ Dựng hình</button>');
    else {
      h += section('Công cụ dựng hình', Geo.TOOLS.map(function (grp) {
        return '<div class="gg"><div class="ggt">' + grp.g + '</div><div class="gtools">' + grp.items.map(function (t) {
          return '<button type="button" class="gt' + (ctrl.tool === t[0] ? ' on' : '') + '" data-gt="' + t[0] + '" data-tip="' + U.esc(t[1]) + '"><svg viewBox="0 0 24 24">' + Geo.ICONS[t[0]] + '</svg></button>';
        }).join('') + '</div></div>';
      }).join('') +
        '<div class="prow wrap"><button type="button" class="pb' + (ctrl.tool === 'mid' ? ' on' : '') + '" id="geoQuickMid">• Xác định trung điểm</button><button type="button" class="pb' + (ctrl.tool === 'rotate' ? ' on' : '') + '" id="geoQuickRot">⟲ Xoay hình</button></div>' +
        '<div class="prow"><span class="muted">Số cung / gạch / mũi tên:</span>' + [1, 2, 3].map(function (k) { return '<button type="button" class="pb ico' + (ctrl.k === k ? ' on' : '') + '" data-gk="' + k + '">' + k + '</button>'; }).join('') + '</div>' +
        '<div class="ghint" id="gHint">' + U.esc(ctrl.hint()) + '</div>');
      var selO = ctrl.sel.length === 1 ? ctrl.model().by[ctrl.sel[0]] : null;
      var sel2Pts = ctrl.sel.length === 2 && Geo.isP(ctrl.model().by[ctrl.sel[0]]) && Geo.isP(ctrl.model().by[ctrl.sel[1]]);
      if (selO) h += section('Đối tượng: ' + U.esc(selO.n), objProps(selO));
      else if (ctrl.sel.length > 1) h += section(ctrl.sel.length + ' đối tượng', '<div class="prow wrap">' + (sel2Pts ? '<button type="button" class="pb primary" id="goMid2">• Lấy trung điểm</button>' : '') + '<button type="button" class="pb" id="goCopy">Sao chép</button><button type="button" class="pb danger" id="goDelM">Xoá</button></div>');
    }
    h += section('Phong cách hình vẽ', '<div class="prow wrap">' + Object.keys(Geo.STYLES).map(function (k) { return '<button type="button" class="pb' + (g.style === k ? ' on' : '') + '" data-gs="' + k + '">' + Geo.STYLES[k].name + '</button>'; }).join('') + '</div>' +
      '<label class="chk"><input type="checkbox" id="gGrid2"' + (g.grid ? ' checked' : '') + '> Lưới toạ độ</label><label class="chk"><input type="checkbox" id="gAxes2"' + (g.axes ? ' checked' : '') + '> Trục Oxy</label>');
    h += section('Bắt điểm (snapping)', [['points', 'Điểm có sẵn'], ['mid', 'Trung điểm đoạn'], ['inter', 'Giao điểm'], ['center', 'Tâm đường tròn'], ['onobj', 'Điểm trên đường'], ['grid', 'Lưới toạ độ']].map(function (q) { return '<label class="chk"><input type="checkbox" data-snap="' + q[0] + '"' + (g.snap[q[0]] ? ' checked' : '') + '> ' + q[1] + '</label>'; }).join(''));
    var list = g.objs.filter(function (o) { return !o.aux; });
    h += section('Danh sách đối tượng (' + list.length + ')', '<div class="olist" id="gList">' + (list.length ? list.map(function (o) {
      return '<div class="orow' + (ctrl && ctrl.sel.indexOf(o.id) >= 0 ? ' on' : '') + '" data-oid="' + o.id + '"><button type="button" class="eye' + (o.s.hide ? ' off' : '') + '" data-ohide title="Ẩn/hiện"></button><div class="otext">' + Geo.describe(o, M) + '</div>' + (o.s.lock ? '<span title="Đã khoá">🔒</span>' : '') + '<button type="button" class="ox" data-odel title="Xoá">×</button></div>';
    }).join('') : '<p class="muted">Chưa có đối tượng.</p>') + '</div>');
    h += section('Xuất riêng hình vẽ', exportBtns() + '<button type="button" class="pb" id="snapImg" style="margin-top:6px">Chụp thành ảnh tĩnh trên trang</button>') + section('Sắp xếp', commonBtns(it));
    props.innerHTML = h;
    function ensureGeoCtrl() { if (!editing || app.active !== it) { activate(it); editing = true; ctrl = app.ctrl; } return ctrl; }
    $$('[data-gpre]', props).forEach(function (b) {
      b.onclick = function () { ensureGeoCtrl().addQuickPreset(b.dataset.gpre); toast('Đã tạo mẫu hình!'); };
    });
    var nfb = $('#gNewFrame'); if (nfb) nfb.onclick = function () { openInstantGeo(true); };
    function submitCoordPt() {
      try {
        var xv = ($('#gpX').value || '').trim(), yv = ($('#gpY').value || '').trim();
        var x = evalCoord(xv === '' ? '0' : xv), y = evalCoord(yv === '' ? '0' : yv);
        if (!isFinite(x) || !isFinite(y)) throw new Error();
        var nm = ($('#gpName').value || '').trim();
        var pt = ensureGeoCtrl().addCoordPoint(nm, x, y, { showAxes: true, upsert: !!nm });
        if (pt) {
          toast('Đã đặt điểm ' + pt.n + '(' + U.num(pt.p.x, 3) + '; ' + U.num(pt.p.y, 3) + ')');
          setTimeout(function () { var xEl = $('#gpX'); if (xEl) xEl.focus(); }, 10);
        }
      } catch (e) { toast('Toạ độ x, y chưa hợp lệ'); }
    }
    if ($('#gpAdd')) $('#gpAdd').onclick = submitCoordPt;
    ['gpName', 'gpX', 'gpY'].forEach(function (id) {
      var el = $('#' + id); if (el) el.onkeydown = function (ev) { ev.stopPropagation(); if (ev.key === 'Enter') { ev.preventDefault(); submitCoordPt(); } };
    });
    $$('[data-fpx],[data-fpy]', props).forEach(function (inp) {
      inp.onchange = function () {
        var id = inp.dataset.fpx || inp.dataset.fpy;
        var row = inp.closest('[data-fprow]');
        try {
          var nx = evalCoord(row.querySelector('[data-fpx]').value), ny = evalCoord(row.querySelector('[data-fpy]').value);
          if (!isFinite(nx) || !isFinite(ny)) throw new Error();
          ensureGeoCtrl().updatePointCoords(id, nx, ny);
        } catch (e) { toast('Toạ độ chưa hợp lệ'); }
      };
    });
    $$('[data-fpdel]', props).forEach(function (b) {
      b.onclick = function () { ensureGeoCtrl().remove([b.dataset.fpdel]); app.commit(); updateItem(it); geoProps(it); };
    });
    var gpConn = $('#gpConn'); if (gpConn) gpConn.onclick = function () { ensureGeoCtrl().connectPoints(freePts.map(function (q) { return q.id; }), false); toast('Đã nối đoạn theo danh sách điểm'); };
    var gpPoly = $('#gpPoly'); if (gpPoly) gpPoly.onclick = function () { ensureGeoCtrl().connectPoints(freePts.map(function (q) { return q.id; }), true); toast('Đã tạo đa giác từ các điểm'); };
    if (!editing && $('#geoEdit')) $('#geoEdit').onclick = function () { activate(it); };
    $$('[data-gt]', props).forEach(function (b) { b.onclick = function () { app.geoTool = b.dataset.gt; ctrl.setTool(b.dataset.gt); geoProps(it); showHint(); }; });
    var qMid = $('#geoQuickMid'); if (qMid) qMid.onclick = function () { app.geoTool = 'mid'; ctrl.setTool('mid'); geoProps(it); showHint(); };
    var qRot = $('#geoQuickRot'); if (qRot) qRot.onclick = function () { app.geoTool = 'rotate'; ctrl.setTool('rotate'); geoProps(it); showHint(); };
    var goMid2 = $('#goMid2'); if (goMid2) goMid2.onclick = function () { ctrl.addMidpoint(ctrl.sel[0], ctrl.sel[1]); };
    $$('[data-gk]', props).forEach(function (b) { b.onclick = function () { ctrl.k = +b.dataset.gk; geoProps(it); }; });
    $$('[data-gs]', props).forEach(function (b) { b.onclick = function () { g.style = b.dataset.gs; updateItem(it); app.commit(); geoProps(it); }; });
    $('#gGrid2').onchange = function () { g.grid = this.checked; updateItem(it); app.commit(); };
    $('#gAxes2').onchange = function () { g.axes = this.checked; updateItem(it); app.commit(); };
    $$('[data-snap]', props).forEach(function (c) { c.onchange = function () { g.snap[c.dataset.snap] = c.checked; app.commit(); }; });
    $$('#gList .orow', props).forEach(function (r) {
      r.onclick = function (e) {
        var o = g.objs.filter(function (q) { return q.id === r.dataset.oid; })[0]; if (!o) return;
        if (e.target.hasAttribute('data-ohide')) { o.s.hide = !o.s.hide; updateItem(it); app.commit(); geoProps(it); return; }
        if (e.target.hasAttribute('data-odel')) { if (!editing) activate(it); app.ctrl.remove([o.id]); app.commit(); updateItem(it); geoProps(it); return; }
        if (!editing) activate(it);
        app.ctrl.sel = [o.id]; app.ctrl.redraw(); geoProps(it);
      };
    });
    if (editing && $('#goCopy')) { $('#goCopy').onclick = function () { app.geoClip = ctrl.copy(); toast('Đã sao chép – Ctrl+V để dán'); }; $('#goDelM').onclick = function () { ctrl.deleteSel(); }; }
    if (editing) bindObjProps(it, ctrl);
    $('#snapImg').onclick = function () { snapshotItem(it); };
    bindExport(it); bindCommon(it);
  }
  function objProps(o) {
    var st = o.s, h = '';
    h += '<label class="pl">Tên <input id="oName" value="' + U.esc(o.n) + '"></label>';
    if (o.t === 'free') h += '<div class="rng"><label>Hoành độ x <input id="oPx" value="' + U.num(o.p.x, 4) + '"></label><label>Tung độ y <input id="oPy" value="' + U.num(o.p.y, 4) + '"></label></div>';
    else if (Geo.isP(o) && o.v) h += '<p class="muted">Toạ độ: (' + U.num(o.v.x, 4) + '; ' + U.num(o.v.y, 4) + ')</p>';
    h += '<div class="prow">' + INK.concat(['#2563eb']).map(function (c) { return '<button type="button" class="sw' + (st.color === c ? ' on' : '') + '" data-oc="' + c + '" style="--c:' + c + '"></button>'; }).join('') + '<button type="button" class="pb ico" data-oc="" title="Màu theo phong cách">↺</button></div>';
    if (Geo.isP(o)) h += '<label class="pl">Cỡ điểm <input type="range" id="oSize" min="1.5" max="6" step="0.1" value="' + (st.size || 2.7) + '"></label>';
    else if (o.t !== 'text' && o.t !== 'segmark') h += '<label class="pl">Độ dày nét <input type="range" id="oW" min="0.6" max="5" step="0.1" value="' + (st.w || 1.5) + '"></label><label class="chk"><input type="checkbox" id="oDash"' + (st.dash ? ' checked' : '') + '> Nét đứt</label>';
    h += '<label class="chk"><input type="checkbox" id="oLab"' + (st.label !== false && (Geo.isP(o) || st.label) ? ' checked' : '') + '> Hiện tên</label>';
    if (o.t === 'seg' || o.t === 'vec') h += '<label class="chk"><input type="checkbox" id="oLen"' + (st.showLen ? ' checked' : '') + '> Hiện độ dài</label><div class="prow"><button type="button" class="pb primary" id="oAddMid">• Xác định trung điểm</button></div>';
    if (o.t === 'angmark') h += '<label class="chk"><input type="checkbox" id="oDeg"' + (st.showDeg ? ' checked' : '') + '> Hiện số đo</label><label class="chk"><input type="checkbox" id="oRight"' + (o.p.right ? ' checked' : '') + '> Ký hiệu vuông</label>';
    if (o.t === 'angmark' || o.t === 'segmark' || o.t === 'parmark') h += '<div class="prow"><span class="muted">Số ' + (o.t === 'angmark' ? 'cung' : o.t === 'segmark' ? 'gạch' : 'mũi tên') + ':</span>' + [1, 2, 3].map(function (k) { return '<button type="button" class="pb ico' + ((o.p.k || 1) === k ? ' on' : '') + '" data-ok="' + k + '">' + k + '</button>'; }).join('') + '</div>';
    if (o.t === 'poly' || Geo.isC(o) || o.t === 'ellipse' || o.t === 'angmark') h += '<label class="chk"><input type="checkbox" id="oFill"' + (st.fill ? ' checked' : '') + '> Tô màu miền</label>' + (o.t === 'poly' ? '<label class="chk"><input type="checkbox" id="oArea"' + (st.showArea ? ' checked' : '') + '> Hiện diện tích</label><div class="prow"><button type="button" class="pb primary" id="oAddPolyMids">• Trung điểm các cạnh</button></div>' : '');
    if (Geo.isP(o) && st.lab) h += '<button type="button" class="pb" id="oLabReset">Đặt lại vị trí nhãn</button>';
    if (o.t === 'text') h += '<label class="pl">Nội dung <input id="oText" value="' + U.esc(o.p.text) + '"></label><label class="pl">Cỡ chữ <input type="number" id="oTs" min="8" max="48" value="' + (st.size || 16) + '"></label>';
    h += '<div class="prow wrap"><label class="chk"><input type="checkbox" id="oLock"' + (st.lock ? ' checked' : '') + '> Khoá</label><label class="chk"><input type="checkbox" id="oHide"' + (st.hide ? ' checked' : '') + '> Ẩn</label></div>';
    h += '<div class="prow wrap"><button type="button" class="pb" id="oCopy">Sao chép</button><button type="button" class="pb danger" id="oDel">Xoá</button></div>';
    return h;
  }
  function bindObjProps(it, ctrl) {
    var o = ctrl.sel.length === 1 ? ctrl.model().by[ctrl.sel[0]] : null; if (!o) return;
    function done() { ctrl.redraw(); app.commit(); }
    var nm = $('#oName'); if (nm) nm.onchange = function () { var v = this.value.trim(); if (v && !it.geo.objs.some(function (q) { return q.n === v && q !== o; })) { o.n = v; done(); geoProps(it); } else toast('Tên trống hoặc đã dùng'); };
    var ox = $('#oPx'), oy = $('#oPy');
    if (ox && oy && o.t === 'free') {
      var updXY = function () {
        try {
          var nx = evalCoord(ox.value), ny = evalCoord(oy.value);
          if (!isFinite(nx) || !isFinite(ny)) throw new Error();
          ctrl.updatePointCoords(o.id, nx, ny);
        } catch (e) { toast('Toạ độ x, y chưa hợp lệ'); }
      };
      ox.onchange = updXY; oy.onchange = updXY;
    }
    $$('[data-oc]', props).forEach(function (b) { b.onclick = function () { if (b.dataset.oc) o.s.color = b.dataset.oc; else delete o.s.color; done(); geoProps(it); }; });
    var bind = function (id, fn, ev) { var el = $('#' + id); if (el) el[ev || 'onchange'] = function () { fn(this); done(); }; };
    bind('oSize', function (e) { o.s.size = +e.value; }, 'oninput'); bind('oW', function (e) { o.s.w = +e.value; }, 'oninput');
    bind('oDash', function (e) { o.s.dash = e.checked; }); bind('oLab', function (e) { o.s.label = e.checked; }); bind('oLen', function (e) { o.s.showLen = e.checked; });
    bind('oDeg', function (e) { o.s.showDeg = e.checked; }); bind('oRight', function (e) { o.p.right = e.checked; }); bind('oFill', function (e) { o.s.fill = e.checked; });
    bind('oArea', function (e) { o.s.showArea = e.checked; }); bind('oLock', function (e) { o.s.lock = e.checked; }); bind('oHide', function (e) { o.s.hide = e.checked; });
    bind('oText', function (e) { o.p.text = e.value; }); bind('oTs', function (e) { o.s.size = +e.value; });
    $$('[data-ok]', props).forEach(function (b) { b.onclick = function () { o.p.k = +b.dataset.ok; done(); geoProps(it); }; });
    var lr = $('#oLabReset'); if (lr) lr.onclick = function () { delete o.s.lab; done(); geoProps(it); };
    var oMid = $('#oAddMid'); if (oMid) oMid.onclick = function () { ctrl.addMidpoint(o.d[0], o.d[1]); toast('Đã tạo trung điểm!'); };
    var oPolyMid = $('#oAddPolyMids'); if (oPolyMid) oPolyMid.onclick = function () { ctrl.addPolyMidpoints(o); toast('Đã tạo trung điểm các cạnh!'); };
    $('#oCopy').onclick = function () { app.geoClip = ctrl.copy(); toast('Đã sao chép – Ctrl+V để dán'); };
    $('#oDel').onclick = function () { ctrl.deleteSel(); };
  }
  app.geoPanel = function () { if (app.active && app.active.type === 'geo') { var sc = props.scrollTop; geoProps(app.active); props.scrollTop = sc; showHint(); } };
  app.geoPanelValues = function () {
    if (!(app.active && app.active.type === 'geo')) return;
    var M = Geo.makeModel(app.active.geo); M.recompute();
    $$('#gList .orow', props).forEach(function (r) { var o = M.by[r.dataset.oid]; if (o) r.querySelector('.otext').innerHTML = Geo.describe(o, M); });
    $$('[data-fpx]', props).forEach(function (inp) { var o = M.by[inp.dataset.fpx]; if (o && o.v && document.activeElement !== inp) inp.value = U.num(o.v.x, 4); });
    $$('[data-fpy]', props).forEach(function (inp) { var o = M.by[inp.dataset.fpy]; if (o && o.v && document.activeElement !== inp) inp.value = U.num(o.v.y, 4); });
    if (app.ctrl && app.ctrl.sel.length === 1) {
      var so = M.by[app.ctrl.sel[0]];
      if (so && so.v) {
        var ox = $('#oPx'), oy = $('#oPy');
        if (ox && document.activeElement !== ox) ox.value = U.num(so.v.x, 4);
        if (oy && document.activeElement !== oy) oy.value = U.num(so.v.y, 4);
      }
    }
  };
  // --- 3D ---
  function solidProps(it) {
    var d = it.solid, editing = app.active && app.active.id === it.id, ctrl = editing ? app.ctrl : null;
    var pre = Solid.PRESETS.filter(function (p) { return p[0] === d.preset; })[0] || Solid.PRESETS[0];
    var h = section('Khối hình', (editing ? '<p class="muted">Bấm vào đỉnh hoặc kéo để xoay tại chỗ. Kéo nút <b>✥ Dời vị trí</b> để dời khung.</p>' : '<p class="muted">Bấm vào đỉnh hoặc kéo trong hình để xoay ngay.</p>') + '<select id="sPre">' + Solid.PRESETS.map(function (p) { return '<option value="' + p[0] + '"' + (p[0] === d.preset ? ' selected' : '') + '>' + p[1] + '</option>'; }).join('') + '</select>' +
      '<div class="rng" id="sParams">' + Object.keys(pre[2]).map(function (k) { return '<label>' + Solid.PNAME[k] + ' <input data-sp="' + k + '" value="' + U.esc(d.params[k] != null ? d.params[k] : pre[2][k]) + '"></label>'; }).join('') + '</div>' +
      (d.preset === 'custom' ? '<label class="pl">Toạ độ các đỉnh (mỗi đỉnh dạng A(x;y;z))<textarea id="sCustom" rows="5" spellcheck="false">' + U.esc(d.custom) + '</textarea></label>' : '') +
      '<button type="button" class="pb primary" id="sBuild">Dựng khối</button><div class="texerr" id="sErr"></div>');
    h += section('Hiển thị', [['edges', 'Hiện các cạnh'], ['hidden', 'Cạnh khuất nét đứt'], ['labels', 'Tên đỉnh'], ['fill', 'Tô mặt'], ['persp', 'Phối cảnh (gần to, xa nhỏ)'], ['axes', 'Trục Oxyz']].map(function (q) { return '<label class="chk"><input type="checkbox" data-so="' + q[0] + '"' + (d.opt[q[0]] ? ' checked' : '') + '> ' + q[1] + '</label>'; }).join('') +
      '<div class="prow wrap"><button type="button" class="pb" data-view="sgk">Góc SGK</button><button type="button" class="pb" data-view="top">Nhìn từ trên</button><button type="button" class="pb" data-view="front">Chính diện</button><button type="button" class="pb" data-view="side">Bên cạnh</button>' + (ctrl ? '<button type="button" class="pb' + (ctrl.spinning ? ' on' : '') + '" id="sSpin">⟲ Tự xoay</button>' : '') + '</div>');
    if (ctrl && ctrl.selV) { var p = d.sc.pts[ctrl.selV]; h += section('Đỉnh ' + U.esc(ctrl.selV), '<p>(' + U.num(p.x, 3) + '; ' + U.num(p.y, 3) + '; ' + U.num(p.z, 3) + ')</p>'); }
    if (ctrl && ctrl.selFace) h += section('Mặt (' + ctrl.selFace.replace(/,/g, '') + ')', '<div class="prow">' + ['#93c5fd', '#fca5a5', '#86efac', '#fde68a', '#c4b5fd', '#f9a8d4'].map(function (c) { return '<button type="button" class="sw" data-fcol="' + c + '" style="--c:' + c + '"></button>'; }).join('') + '<button type="button" class="pb ico" data-fcol="" title="Bỏ màu">↺</button></div>');
    h += section('Dựng thêm & tính toán', '<div class="cmd3"><input id="sCmd" placeholder="Ví dụ: M=TrungDiem(S;C)" spellcheck="false"><button type="button" class="pb" id="sGo">↵</button></div><div class="texerr" id="sCmdErr"></div>' +
      '<details class="cmdhelp"><summary>Danh sách lệnh</summary><ul><li><code>M=TrungDiem(S;C)</code>, <code>G=TrongTam(A;B;C)</code>, <code>N=ChiaDoan(A;B;1/3)</code></li><li><code>H=HinhChieu(S;A;B;C)</code> lên mặt, <code>K=HinhChieu(A;S;C)</code> lên đường</li><li><code>M=(1;2;3)</code> điểm theo toạ độ · <code>Doan(A;M)</code> · <code>MatPhang(S;A;C)</code></li><li><code>DoDai(S;C)</code> · <code>Goc(A;S;C)</code> · <code>GocDT(S;C;A;C)</code> · <code>GocDTMP(S;C;A;B;C)</code> · <code>GocMP(S;B;C;A;B;C)</code></li><li><code>KC(S;A;B;C)</code> · <code>KC(A;S;C)</code> · <code>KC2DT(A;B;S;C)</code> · <code>TheTich(S;A;B;C;D)</code> · <code>DienTich(A;B;C)</code> · <code>Xoa(M)</code></li></ul></details>' +
      '<div class="results">' + d.results.map(function (r) { return '<div class="res">' + r + '</div>'; }).join('') + '</div>' + (d.results.length ? '<button type="button" class="pb" id="sResIns">Chèn kết quả vào trang</button>' : ''));
    h += section('Xuất / chụp', exportBtns() + '<button type="button" class="pb" id="snapImg" style="margin-top:6px">Chụp thành ảnh tĩnh trên trang</button>') + section('Sắp xếp', commonBtns(it));
    props.innerHTML = h;
    function re() { if (app.ctrl && app.active === it) app.ctrl.redraw(); else updateItem(it); }
    $('#sPre').onchange = function () { d.preset = this.value; var p2 = Solid.PRESETS.filter(function (p) { return p[0] === d.preset; })[0]; d.params = {}; Object.keys(p2[2]).forEach(function (k) { d.params[k] = p2[2][k]; }); solidProps(it); };
    $$('[data-sp]', props).forEach(function (i) { i.onchange = function () { d.params[i.dataset.sp] = i.value; }; });
    var cu = $('#sCustom'); if (cu) cu.onchange = function () { d.custom = cu.value; };
    $('#sBuild').onclick = function () {
      try {
        var P = {}; $$('[data-sp]', props).forEach(function (i) { d.params[i.dataset.sp] = i.value; var v = U.evalNum(i.value); if (!(v > 0)) throw new Error('Tham số phải dương'); P[i.dataset.sp] = v; });
        if (cu) d.custom = cu.value;
        Solid.build(d, d.preset, P); d.cam.zoom = 1; d.cam.panX = d.cam.panY = 0;
        re(); app.commit(); solidProps(it);
      } catch (e) { $('#sErr').textContent = e.message || 'Lỗi'; }
    };
    $$('[data-so]', props).forEach(function (c) { c.onchange = function () { d.opt[c.dataset.so] = c.checked; re(); app.commit(); }; });
    $$('[data-view]', props).forEach(function (b) { b.onclick = function () { ctrl && ctrl.stopSpin && ctrl.stopSpin(); var v = { sgk: [-0.95, 0.42], top: [0, 1.5699], front: [0, 0.0001], side: [-Math.PI / 2, 0.0001] }[b.dataset.view]; d.cam.yaw = v[0]; d.cam.pitch = v[1]; d.cam.panX = d.cam.panY = 0; re(); app.commit(); var sp = $('#sSpin'); if (sp) sp.classList.remove('on'); }; });
    var spBtn = $('#sSpin'); if (spBtn && ctrl) { spBtn.onclick = function () { ctrl.toggleSpin(); spBtn.classList.toggle('on', !!ctrl.spinning); }; }
    $$('[data-fcol]', props).forEach(function (b) { b.onclick = function () { if (b.dataset.fcol) d.faceColors[ctrl.selFace] = b.dataset.fcol; else delete d.faceColors[ctrl.selFace]; re(); app.commit(); }; });
    function runC() { try { Solid.runCmd(d, $('#sCmd').value); $('#sCmd').value = ''; re(); app.commit(); solidProps(it); } catch (e) { $('#sCmdErr').textContent = '⚠ ' + (e.message || 'Lỗi'); } }
    $('#sGo').onclick = runC; $('#sCmd').onkeydown = function (e) { if (e.key === 'Enter') runC(); };
    var ri = $('#sResIns'); if (ri) ri.onclick = function () {
      var t = { id: U.uid('t'), type: 'text', x: it.x, y: Math.min(app.doc.paper.h - 60, it.y + it.h + 10), w: Math.max(260, it.w), html: d.results.map(function (r) { return '<div>' + r + '</div>'; }).join(''), size: 15, font: 'serif', color: '#1c1917', box: 'note' };
      deactivate(); addItem(t, app.cur); select([t.id]); app.commit();
    };
    $('#snapImg').onclick = function () { snapshotItem(it); };
    bindExport(it); bindCommon(it);
  }
  app.solidPanel = function () { if (app.active && app.active.type === 'solid') solidProps(app.active); };
  function snapshotItem(it) {
    var svg = app.widgetSVG(it, { exporting: true });
    var img = { id: U.uid('i'), type: 'image', x: Math.min(app.doc.paper.w - it.w * 0.6 - 10, it.x + 30), y: Math.min(app.doc.paper.h - it.h * 0.6 - 10, it.y + 30), w: Math.round(it.w * 0.6), h: Math.round(it.h * 0.6), src: 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg) };
    deactivate(); addItem(img, app.cur); select([img.id]); app.commit(); toast('Đã chụp ảnh tĩnh — kéo đến vị trí mong muốn');
  }

  // ------------------------------------------------------------------
  // Sao chép / dán
  // ------------------------------------------------------------------
  function copySel() { var its = selItems(); if (!its.length) return; app.clip = U.clone(its); try { localStorage.setItem('mathnote-clip', JSON.stringify(app.clip)); } catch (e) { /* */ } }
  function pasteClip() {
    var clip = app.clip; if (!clip) { try { clip = JSON.parse(localStorage.getItem('mathnote-clip') || 'null'); } catch (e) { clip = null; } }
    if (!clip || !clip.length) return;
    var ids = [];
    clip.forEach(function (c) {
      var it = U.clone(c); it.id = U.uid(it.type[0]);
      if (it.type === 'stroke') it.pts = it.pts.map(function (q) { return [q[0] + 24, q[1] + 24, q[2]]; });
      else if (it.type === 'arrow') { it.x1 += 24; it.x2 += 24; it.y1 += 24; it.y2 += 24; }
      else { it.x += 24; it.y += 24; }
      addItem(it, app.cur); ids.push(it.id);
    });
    app.clip = clip.map(function (c) { var o = U.clone(c); if (o.type === 'stroke') o.pts = o.pts.map(function (q) { return [q[0] + 24, q[1] + 24, q[2]]; }); else if (o.type === 'arrow') { o.x1 += 24; o.x2 += 24; o.y1 += 24; o.y2 += 24; } else { o.x += 24; o.y += 24; } return o; });
    select(ids); app.commit();
  }

  // ------------------------------------------------------------------
  // Bàn phím
  // ------------------------------------------------------------------
  document.addEventListener('keydown', function (e) {
    var tg = e.target, typing = tg && (tg.tagName === 'INPUT' || tg.tagName === 'TEXTAREA' || tg.tagName === 'SELECT' || tg.isContentEditable);
    var mod = e.ctrlKey || e.metaKey, k = e.key.toLowerCase();
    if (mod && k === 's') { e.preventDefault(); saveProject(); return; }
    if (e.key === 'Escape') {
      if (!$('#modal').hidden) return;
      if (app.active) { if (app.ctrl && app.ctrl.pending && app.ctrl.pending.length) { app.ctrl.escape(); return; } var it = app.active; deactivate(); select([it.id]); }
      else select([]);
      return;
    }
    if (typing) return;
    if (mod && k === 'z') { e.preventDefault(); if (e.shiftKey) redo(); else undo(); return; }
    if (mod && k === 'y') { e.preventDefault(); redo(); return; }
    if (mod && k === 'c') { if (app.active && app.active.type === 'geo') { app.geoClip = app.ctrl.copy(); toast('Đã sao chép hình'); } else { copySel(); toast('Đã sao chép'); } return; }
    if (mod && k === 'v') { e.preventDefault(); if (app.active && app.active.type === 'geo' && app.geoClip) app.ctrl.paste(app.geoClip); else pasteClip(); return; }
    if (mod && (k === '=' || k === '+')) { e.preventDefault(); setZoom(app.zoom * 1.15); return; }
    if (mod && k === '-') { e.preventDefault(); setZoom(app.zoom / 1.15); return; }
    if (e.key === 'Delete' || e.key === 'Backspace') {
      if (app.active && app.active.type === 'geo') { app.ctrl.deleteSel(); return; }
      if (app.sel.length && !app.active) { removeItems(app.sel.slice()); app.commit(); }
      return;
    }
    if (mod) return;
    var map = { v: 'select', h: 'pan', p: 'pen', i: 'hl', e: 'eraser', t: 'text', f: 'formula', g: 'graph', d: 'geo' };
    if (map[k] && !app.active) setTool(map[k]);
  });

  // ------------------------------------------------------------------
  // Thanh trên cùng
  // ------------------------------------------------------------------
  function updateTop() {
    var sel = $('#pageSel');
    sel.innerHTML = app.doc.pages.map(function (p, i) { return '<option value="' + i + '"' + (i === app.cur ? ' selected' : '') + '>' + (i + 1) + '. ' + U.esc(p.name) + '</option>'; }).join('');
    $('#btnUndo').disabled = !undoStack.length; $('#btnRedo').disabled = !redoStack.length;
    $$('.page .pname', pagesEl).forEach(function (el, i) { el.textContent = app.doc.pages[i].name + ' · ' + (i + 1) + '/' + app.doc.pages.length; });
  }
  $('#btnUndo').onclick = undo; $('#btnRedo').onclick = redo;
  $('#pageSel').onchange = function () { gotoPage(+this.value); };
  $('#btnAddPage').onclick = function () {
    deactivate(); var p = newPage('Trang ' + (app.doc.pages.length + 1)); p.bg = app.curPage().bg; p.margin = app.curPage().margin;
    app.doc.pages.splice(app.cur + 1, 0, p); app.sel = []; renderAll(); gotoPage(app.cur + 1); app.commit();
  };
  $('#btnPages').onclick = openPages;
  $('#zoomIn').onclick = function () { setZoom(app.zoom * 1.15); };
  $('#zoomOut').onclick = function () { setZoom(app.zoom / 1.15); };
  $('#zoomFit').onclick = fitWidth;
  $('#docTitle').onchange = function () { app.doc.title = this.value; app.commit(); };
  $('#btnSave').onclick = saveProject;
  $('#btnOpen').onclick = function () { $('#fileIn').click(); };
  $('#btnNew').onclick = function () { if (!confirm('Tạo sổ mới? Sổ hiện tại sẽ bị thay thế (hãy Lưu trước nếu cần).')) return; deactivate(true); app.doc = newDoc(); app.cur = 0; app.sel = []; renderAll(); app.commit(); };
  $('#fileIn').onchange = function () {
    var f = this.files[0]; if (!f) return;
    var r = new FileReader();
    r.onload = function () {
      try {
        var o = JSON.parse(r.result); var d = o.doc || o;
        if (!d.pages || !d.paper) throw new Error();
        deactivate(true); app.doc = d; app.cur = 0; app.sel = []; renderAll(); app.commit(); toast('Đã mở “' + f.name + '”');
      } catch (e) { toast('File không đúng định dạng .mathnote'); }
    };
    r.readAsText(f); this.value = '';
  };
  function saveProject() {
    deactivateKeep();
    var name = (app.doc.title || 'so-toan').replace(/[\\/:*?"<>|]+/g, '').trim() || 'so-toan';
    U.download(name + '.mathnote', JSON.stringify({ app: 'MathNote Studio', v: 1, doc: app.doc }), 'application/json');
    toast('Đã tải file dự án .mathnote');
  }
  function deactivateKeep() { if (app.active && app.active.type === 'text') { var it = app.active; deactivate(); select([it.id]); } }
  $('#btnExport').onclick = function () {
    deactivateKeep();
    modal('Xuất tài liệu', '<label class="pl">Định dạng <select id="exF"><option value="pdf">PDF (nhiều trang)</option><option value="png">PNG (ảnh)</option><option value="svg">SVG (vector)</option></select></label>' +
      '<label class="pl">Phạm vi <select id="exS"><option value="cur">Trang hiện tại</option><option value="all">Toàn bộ tài liệu (' + app.doc.pages.length + ' trang)</option></select></label>' +
      '<label class="pl">Độ phân giải (PNG/PDF) <select id="exR"><option value="1">Thường (×1)</option><option value="2" selected>Cao (×2)</option><option value="3">Rất cao (×3)</option></select></label>' +
      '<label class="pl">Nền <select id="exB"><option value="paper">Giữ nền giấy (dòng/ô/chấm)</option><option value="white">Nền trắng trơn</option><option value="transparent">Trong suốt (PNG/SVG)</option></select></label>' +
      '<p class="muted">Khổ giấy: ' + app.doc.paperName + ' — đổi khổ và lề ở bảng bên phải khi không chọn đối tượng nào.</p>', function () {
      var o = { format: $('#exF').value, scope: $('#exS').value, scale: +$('#exR').value, bg: $('#exB').value };
      if (o.format === 'pdf' && o.bg === 'transparent') o.bg = 'white';
      toast('Đang xuất…');
      deselectForExport();
      MN.Export.run(app, o).then(function () { toast('Đã xuất xong'); }, function (e) { toast('Lỗi khi xuất: ' + e.message); });
    }, 'Xuất');
  };
  function deselectForExport() { var s = app.sel; app.sel = []; refreshSel(); setTimeout(function () { app.sel = s; refreshSel(); }, 400); }
  $('#btnCalc').onclick = function () { if (root.MayTinh580) root.MayTinh580.toggle(); };
  if ($('#btnAutoFig')) $('#btnAutoFig').onclick = function () { if (MN.AutoFig) MN.AutoFig.open(); };
  // Chèn hình tạo từ đề bài vào giữa vùng đang xem của trang hiện tại
  app.insertWidget = function (it, src, withText) {
    deactivate();
    var W = app.doc.paper.w, H = app.doc.paper.h, pi = app.cur, pg = app.doc.pages[pi];
    var tx = null;
    if (withText && src) tx = { id: U.uid('t'), type: 'text', x: 0, y: 0, w: Math.min(680, W - 96), html: '<div><b>Đề bài.</b> ' + U.esc(src) + '</div>', size: 16, font: 'serif', color: '#1c1917', box: 'none' };
    // đáy thấp nhất của các đối tượng đang có trên trang
    var need = it.h + (tx ? 110 : 0) + 30, y0 = bottomOfPage(pg) + 24, margin = pg.margin || 48;
    if (!pg.items.length) y0 = margin;
    if (y0 + need > H - margin) { // hết chỗ: thêm trang mới ngay sau trang hiện tại
      var np = newPage('Hình từ đề bài'); np.bg = pg.bg; np.margin = pg.margin;
      app.doc.pages.splice(pi + 1, 0, np); pi = pi + 1; pg = np; y0 = np.margin || 48;
      renderAll();
    }
    if (tx) { tx.x = Math.round((W - tx.w) / 2); tx.y = y0; addItem(tx, pi); var te = app.itemEl(tx.id); y0 += (te ? te.offsetHeight : 80) + 12; }
    it.x = Math.max(0, Math.round((W - it.w) / 2));
    it.y = Math.min(y0, Math.max(0, H - it.h));
    addItem(it, pi);
    app.cur = pi;
    gotoPage(pi);
    select([it.id]);
    var el = app.itemEl(it.id); if (el) { var pel = pageEl(pi); desk.scrollTop = ((pel ? pel.offsetTop : 0) + it.y) * app.zoom - 80; }
    app.commit();
    toast('Đã tạo hình từ đề bài — bấm đúp để chỉnh, kéo các điểm để thay đổi');
    return it;
  };

  function openPages() {
    deactivateKeep();
    var body = '<div class="pglist">' + app.doc.pages.map(function (p, i) {
      return '<div class="pgrow' + (i === app.cur ? ' on' : '') + '"><span class="pgn">' + (i + 1) + '</span><input data-pn="' + i + '" value="' + U.esc(p.name) + '"><span class="muted">' + p.items.length + ' đối tượng</span>' +
        '<button type="button" class="pb ico" data-pa="up" data-i="' + i + '" title="Lên">↑</button><button type="button" class="pb ico" data-pa="down" data-i="' + i + '" title="Xuống">↓</button>' +
        '<button type="button" class="pb" data-pa="go" data-i="' + i + '">Mở</button><button type="button" class="pb" data-pa="dup" data-i="' + i + '">Nhân bản</button><button type="button" class="pb danger" data-pa="del" data-i="' + i + '">Xoá</button></div>';
    }).join('') + '</div>';
    modal('Quản lý trang', body, null, 'Đóng');
    $$('[data-pn]').forEach(function (inp) { inp.onchange = function () { app.doc.pages[+inp.dataset.pn].name = inp.value || 'Trang'; renderAll(); app.commit(); }; });
    $$('[data-pa]').forEach(function (b) {
      b.onclick = function () {
        var i = +b.dataset.i, a = b.dataset.pa, P = app.doc.pages;
        if (a === 'go') { closeModal(); gotoPage(i); return; }
        if (a === 'dup') { var c = U.clone(P[i]); c.id = U.uid('p'); c.name = P[i].name + ' (bản sao)'; c.items.forEach(function (it) { it.id = U.uid(it.type[0]); }); P.splice(i + 1, 0, c); }
        if (a === 'del') { if (P.length === 1) { toast('Tài liệu cần ít nhất 1 trang'); return; } if (!confirm('Xoá “' + P[i].name + '”?')) return; P.splice(i, 1); app.cur = Math.min(app.cur, P.length - 1); }
        if (a === 'up' && i > 0) { var t = P[i - 1]; P[i - 1] = P[i]; P[i] = t; }
        if (a === 'down' && i < P.length - 1) { var t2 = P[i + 1]; P[i + 1] = P[i]; P[i] = t2; }
        app.sel = []; renderAll(); app.commit(); openPages();
      };
    });
  }

  // ------------------------------------------------------------------
  // Hộp thoại
  // ------------------------------------------------------------------
  var modalOk = null;
  function modal(title, body, onOk, okText) {
    $('#mTitle').textContent = title; $('#mBody').innerHTML = body; $('#modal').hidden = false;
    $('#mOk').textContent = okText || 'OK'; $('#mCancel').style.display = onOk ? '' : 'none';
    modalOk = onOk;
    var f = $('#mBody input, #mBody select'); if (f && onOk) f.focus();
  }
  function closeModal() { $('#modal').hidden = true; modalOk = null; }
  $('#mOk').onclick = function () { var f = modalOk; closeModal(); if (f) f(); };
  $('#mCancel').onclick = closeModal;
  $('#modal').addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.tagName === 'INPUT') $('#mOk').click(); if (e.key === 'Escape') closeModal(); });
  function prompt2(title, fields, cb) {
    modal(title, fields.map(function (f, i) { return '<label class="pl">' + f.label + '<input data-mi="' + i + '" value="' + U.esc(f.value || '') + '"></label>'; }).join(''), function () {
      cb(fields.map(function (f, i) { return $('[data-mi="' + i + '"]').value; }));
    });
    var first = $('[data-mi="0"]'); if (first) { first.focus(); first.select(); }
  }
  app.prompt = prompt2;

  // ------------------------------------------------------------------
  // Khởi động
  // ------------------------------------------------------------------
  function demoDoc() {
    var d = newDoc();
    d.title = 'Sổ Toán của tôi';
    var p = d.pages[0];
    p.name = 'Bài mẫu'; p.bg = 'grid';
    p.items.push({ id: U.uid('t'), type: 'text', x: 60, y: 40, w: 670, html: '<h1>Chào mừng đến MathNote Studio</h1><div>Một trang có thể chứa chữ viết tay, công thức, đồ thị và hình học. Bấm đúp vào từng khung để chỉnh sửa. Ví dụ công thức trong dòng: <span class="mth" data-tex="x_{1,2}=\\frac{-b\\pm\\sqrt{\\Delta}}{2a}"></span>.</div>', size: 16, font: 'serif', color: '#1c1917', box: 'none' });
    p.items.push({ id: U.uid('f'), type: 'formula', x: 470, y: 190, tex: '\\begin{cases} x+y=5 \\\\ x-y=1 \\end{cases} \\Leftrightarrow \\begin{cases} x=3 \\\\ y=2 \\end{cases}', size: 22, color: '#1c1917' });
    var g = { id: U.uid('g'), type: 'graph', x: 60, y: 180, w: 380, h: 300, graph: Graph.create() };
    p.items.push(g);
    var geo = Geo.create();
    geo.view = { cx: 0.1, cy: 0.5, scale: 38 };
    geo.objs = [
      { id: 'g1', t: 'free', d: [], p: { x: -0.6, y: 2.6 }, s: {}, n: 'A' }, { id: 'g2', t: 'free', d: [], p: { x: -2.6, y: -1.2 }, s: {}, n: 'B' }, { id: 'g3', t: 'free', d: [], p: { x: 2.8, y: -1.2 }, s: {}, n: 'C' },
      { id: 'g4', t: 'poly', d: ['g1', 'g2', 'g3'], p: {}, s: {}, n: 'P' },
      { id: 'g5', t: 'line', d: ['g2', 'g3'], p: {}, s: {}, n: 'd', aux: true }, { id: 'g6', t: 'foot', d: ['g1', 'g5'], p: {}, s: {}, n: 'H' },
      { id: 'g7', t: 'seg', d: ['g1', 'g6'], p: {}, s: {}, n: 'o1' }, { id: 'g8', t: 'angmark', d: ['g1', 'g6', 'g3'], p: { right: true }, s: {}, n: 'o2' },
      { id: 'g9', t: 'mid', d: ['g2', 'g3'], p: {}, s: {}, n: 'M' }, { id: 'g10', t: 'seg', d: ['g1', 'g9'], p: {}, s: {}, n: 'o3' },
      { id: 'g11', t: 'segmark', d: ['g2', 'g9'], p: { k: 1 }, s: {}, n: 'o4' }, { id: 'g12', t: 'segmark', d: ['g9', 'g3'], p: { k: 1 }, s: {}, n: 'o5' },
      { id: 'g13', t: 'circ3', d: ['g1', 'g2', 'g3'], p: {}, s: { dash: false }, n: '(C)' }, { id: 'g14', t: 'center', d: ['g13'], p: {}, s: {}, n: 'O' }
    ];
    geo.nid = 20;
    p.items.push({ id: U.uid('h'), type: 'geo', x: 460, y: 300, w: 290, h: 300, geo: geo });
    var so = Solid.create();
    p.items.push({ id: U.uid('s'), type: 'solid', x: 60, y: 520, w: 330, h: 300, solid: so });
    p.items.push({ id: U.uid('t'), type: 'text', x: 410, y: 640, w: 340, html: '<div><b>Ghi nhớ.</b> Đường cao AH ⊥ BC, trung tuyến AM với M là trung điểm BC. Kéo các điểm A, B, C để thấy các quan hệ luôn được giữ đúng.</div>', size: 15, font: 'serif', color: '#1c1917', box: 'memo' });
    p.items.push({ id: U.uid('k'), type: 'stroke', tool: 'pen', color: '#9f1239', w0: 2.2, pts: [[420, 880, .5], [440, 870, .5], [470, 866, .5], [510, 868, .5], [560, 872, .5], [610, 871, .5], [650, 866, .5], [680, 860, .5]] });
    return d;
  }
  buildTools();
  setTool('select');
  if ($('#btnPropsToggle')) $('#btnPropsToggle').onclick = function () { setPropsOpen(!document.body.classList.contains('props-open')); };
  if ($('#propsBackdrop')) $('#propsBackdrop').onclick = function () { setPropsOpen(false); };
  if ($('#btnCloseProps')) $('#btnCloseProps').onclick = function () { setPropsOpen(false); };
  var pinchMap = new Map(), pinchState = null;
  desk.addEventListener('pointerdown', function (ev) {
    if (ev.pointerType !== 'touch') return;
    pinchMap.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
    if (pinchMap.size === 2) {
      if (act && act.kind === 'draw' && act.it) { removeItems([act.it.id]); act = null; }
      if (act && act.kind === 'band' && act.box) { act.box.remove(); act = null; }
      act = null;
      var pts = Array.from(pinchMap.values());
      pinchState = { dist: Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y), zoom: app.zoom, mx: (pts[0].x + pts[1].x) / 2, my: (pts[0].y + pts[1].y) / 2, l: desk.scrollLeft, t: desk.scrollTop };
    }
  }, true);
  desk.addEventListener('pointermove', function (ev) {
    if (ev.pointerType !== 'touch' || !pinchMap.has(ev.pointerId)) return;
    pinchMap.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
    if (pinchMap.size === 2 && pinchState) {
      ev.preventDefault();
      var pts = Array.from(pinchMap.values());
      var nd = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      var nmx = (pts[0].x + pts[1].x) / 2, nmy = (pts[0].y + pts[1].y) / 2;
      if (pinchState.dist > 10) setZoom(pinchState.zoom * (nd / pinchState.dist), true);
      desk.scrollLeft -= (nmx - pinchState.mx); desk.scrollTop -= (nmy - pinchState.my);
      pinchState.mx = nmx; pinchState.my = nmy;
    }
  }, { passive: false, capture: true });
  var clearPinch = function (ev) { pinchMap.delete(ev.pointerId); if (pinchMap.size < 2) pinchState = null; };
  desk.addEventListener('pointerup', clearPinch, true);
  desk.addEventListener('pointercancel', clearPinch, true);
  loadSaved().then(function (s) {
    var ok = false;
    if (s) { try { var o = JSON.parse(s); if (o.doc && o.doc.pages) { app.doc = o.doc; app.cur = Math.min(o.cur || 0, o.doc.pages.length - 1); ok = true; } } catch (e) { /* */ } }
    if (!ok) { app.doc = demoDoc(); app.cur = 0; }
    lastSnap = snap();
    renderAll();
    setTimeout(fitWidth, 0);
    setStatus(ok ? 'Đã mở sổ đang làm dở' : 'Sổ mới');
  });
  window.addEventListener('resize', function () {
    applyZoom();
    if (!mobileView()) setPropsOpen(false);
  });
  window.addEventListener('beforeunload', function () { if (app.active && app.active.type === 'text') deactivate(true); });
})(this);
