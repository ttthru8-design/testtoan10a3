/* =====================================================================
   EduStudio 10 — SimKit: khung dùng chung cho mọi mô phỏng
   Mỗi mô phỏng là MỘT module riêng (js/sim/sims/<id>.js) gọi SimKit.define(def).
   SimKit cung cấp: bố cục (canvas · tham số · số đo · đồ thị · công thức · giải thích
   · giả thiết · thử thách), vòng lặp bước cố định (Play / Pause / Step / Reset),
   graph engine chuỗi thời gian, kéo-thả trên canvas, 3 chế độ Explore / Guided /
   Challenge, lưu tiến độ cục bộ (localStorage 'edu_sim_v1').
   Không có số liệu giả: mọi con số hiển thị do hàm của chính mô phỏng tính ra.
   ===================================================================== */
(function () {
  'use strict';
  var L = function (o, h) { return window.EduLang ? EduLang.L(o, h) : (o && (o.vi || o.en)) || ''; };
  var T = function (k, h) { return window.EduLang ? EduLang.t(k, h) : k; };
  var defs = {}, waiters = {};
  var PKEY = 'edu_sim_v1';
  function prog() { try { return JSON.parse(localStorage.getItem(PKEY)) || {}; } catch (e) { return {}; } }
  function saveProg(p) { try { localStorage.setItem(PKEY, JSON.stringify(p)); } catch (e) { } }
  function mark(id, field) { var p = prog(); p[id] = p[id] || {}; p[id][field] = Date.now(); saveProg(p); }

  function define(def) { defs[def.id] = def; (waiters[def.id] || []).forEach(function (f) { f(def); }); delete waiters[def.id]; }
  function load(id, src) {
    return new Promise(function (res, rej) {
      if (defs[id]) return res(defs[id]);
      (waiters[id] = waiters[id] || []).push(res);
      if (document.querySelector('script[data-sim="' + id + '"]')) return;
      var s = document.createElement('script'); s.src = src; s.dataset.sim = id; s.onerror = function () { rej(new Error('load ' + src)); }; document.head.appendChild(s);
    });
  }
  function fmt(v, d) { if (v == null || !isFinite(v)) return '—'; d = d == null ? 2 : d; var s = Math.abs(v) >= 1e4 || (Math.abs(v) < 1e-3 && v !== 0) ? v.toExponential(2) : v.toFixed(d); return s.replace('.', ','); }

  // ---------- graph engine (chuỗi thời gian, tự co giãn trục) ----------
  function Graph(canvas) {
    var g = canvas.getContext('2d'), data = [], names = [], colors = [], MAX = 600;
    function reset(n, c) { data = []; names = n || []; colors = c || []; }
    function push(x, ys) { data.push([x].concat(ys)); if (data.length > MAX) data.shift(); }
    function draw(xLabel) {
      var dpr = Math.min(window.devicePixelRatio || 1, 2), W = canvas.clientWidth, H = canvas.clientHeight;
      if (canvas.width !== Math.round(W * dpr)) { canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); }
      g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
      var pl = 40, pr = 8, pt = 8, pb = 20, cw = W - pl - pr, ch = H - pt - pb;
      g.strokeStyle = 'rgba(244,234,216,.18)'; g.lineWidth = 1; g.strokeRect(pl, pt, cw, ch);
      g.fillStyle = 'rgba(244,234,216,.55)'; g.font = '10px "JetBrains Mono", monospace';
      if (data.length < 2) { g.fillText('—', pl + 6, pt + 14); return; }
      var x0 = data[0][0], x1 = data[data.length - 1][0], lo = Infinity, hi = -Infinity;
      data.forEach(function (r) { for (var i = 1; i < r.length; i++) { if (r[i] < lo) lo = r[i]; if (r[i] > hi) hi = r[i]; } });
      if (hi - lo < 1e-9) { hi += 1; lo -= 1; } var padv = (hi - lo) * 0.08; hi += padv; lo -= padv;
      var X = function (x) { return pl + (x - x0) / ((x1 - x0) || 1) * cw; }, Y = function (y) { return pt + (1 - (y - lo) / (hi - lo)) * ch; };
      if (lo < 0 && hi > 0) { g.strokeStyle = 'rgba(244,234,216,.25)'; g.beginPath(); g.moveTo(pl, Y(0)); g.lineTo(pl + cw, Y(0)); g.stroke(); }
      g.textAlign = 'right'; g.fillText(fmt(hi, 1), pl - 4, pt + 8); g.fillText(fmt(lo, 1), pl - 4, pt + ch);
      g.textAlign = 'left'; g.fillText(fmt(x0, 1), pl, H - 5); g.textAlign = 'right'; g.fillText(fmt(x1, 1) + (xLabel ? ' ' + xLabel : ''), pl + cw, H - 5);
      for (var s = 1; s < data[0].length; s++) {
        g.strokeStyle = colors[s - 1] || '#22d3ee'; g.lineWidth = 1.6; g.beginPath();
        data.forEach(function (r, i) { var px = X(r[0]), py = Y(r[s]); if (i) g.lineTo(px, py); else g.moveTo(px, py); }); g.stroke();
      }
      g.textAlign = 'left'; var lx = pl + 6;
      names.forEach(function (n, i) { g.fillStyle = colors[i] || '#22d3ee'; g.fillRect(lx, pt + 6, 8, 3); g.fillStyle = 'rgba(244,234,216,.8)'; g.fillText(n, lx + 11, pt + 10); lx += g.measureText(n).width + 24; });
    }
    return { reset: reset, push: push, draw: draw, get length() { return data.length; } };
  }

  // ---------- mount ----------
  function mount(root, def, opts) {
    opts = opts || {};
    var P = {}, S = null, running = false, raf = 0, last = 0, acc = 0, tSim = 0, mode = 'explore', gIdx = 0, disposed = false, sampleT = 0;
    (def.params || []).forEach(function (p) { P[p.key] = p.value; });
    mark(def.id, 'visited');
    root.innerHTML = '';
    var el = document.createElement('div'); el.className = 'sk'; root.appendChild(el);
    el.innerHTML =
      '<header class="sk-head"><div><p class="sk-kicker"></p><h2 class="sk-title"></h2><p class="sk-desc"></p></div>' +
      '<div class="sk-modes" role="tablist"><button data-mode="explore"></button><button data-mode="guided"></button><button data-mode="challenge"></button></div></header>' +
      '<div class="sk-grid"><section class="sk-stage"><div class="sk-cv"><canvas class="sk-main" tabindex="0"></canvas><span class="sk-badge"></span></div>' +
      '<div class="sk-bar"><button class="sk-play"></button><button class="sk-step"></button><button class="sk-reset"></button><span class="sk-time"></span></div>' +
      '<div class="sk-mode-panel"></div></section>' +
      '<aside class="sk-side"><div class="sk-card"><h3 data-t="controls"></h3><div class="sk-params"></div></div>' +
      '<div class="sk-card"><h3 data-t="measures"></h3><dl class="sk-meas"></dl></div>' +
      '<div class="sk-card sk-graph-card"><h3 data-t="graph"></h3><canvas class="sk-graph"></canvas></div></aside></div>' +
      '<div class="sk-info"><div class="sk-card"><h3 data-t="formula"></h3><div class="sk-formula"></div></div>' +
      '<div class="sk-card"><h3 data-t="explain"></h3><div class="sk-explain"></div></div>' +
      '<div class="sk-card"><h3 data-t="assumptions"></h3><ul class="sk-assume"></ul></div>' +
      '<div class="sk-card sk-vocab-card"><h3 data-t="vocab"></h3><div class="sk-vocab"></div></div></div>';
    var $ = function (s) { return el.querySelector(s); };
    var cv = $('.sk-main'), g = cv.getContext('2d'), graph = def.graph ? Graph($('.sk-graph')) : null;
    if (!graph) $('.sk-graph-card').style.display = 'none';
    var W = 0, H = 0;

    function size() {
      var r = cv.parentNode.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = Math.max(200, r.width); H = Math.max(200, Math.round(W * (def.aspect || 0.56)));
      cv.style.width = '100%'; cv.style.height = H + 'px'; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      g.setTransform(dpr, 0, 0, dpr, 0, 0); draw();
    }
    function reset() {
      tSim = 0; acc = 0; sampleT = 0; S = def.init(P);
      if (graph) { var gs = def.graph; graph.reset(gs.names.map(function (n) { return L(n); }), gs.colors); }
      sample(true); draw(); setRunning(def.autoplay !== false && !!def.step); // v16: mọi mô phỏng tự chạy ngay khi mở
    }
    function sample(force) { if (!graph) return; if (force || tSim - sampleT >= (def.graph.every || 1 / 30)) { sampleT = tSim; graph.push(def.graph.x ? def.graph.x(S, P, tSim) : tSim, def.graph.y(S, P, tSim)); } }
    function advance(dt) {
      if (!def.step) return; var h = def.h || 1 / 240;
      acc += dt; var n = 0; while (acc >= h && n < 2000) { def.step(S, P, h, tSim); tSim += h; acc -= h; n++; sample(); if (S.halt) { setRunning(false); break; } }
    }
    function draw() {
      if (disposed || !S) return;
      g.save(); g.clearRect(0, 0, W, H); def.draw(g, W, H, S, P, { t: tSim, L: L, fmt: fmt }); g.restore();
      var ms = def.measures ? def.measures(S, P, tSim) : [];
      $('.sk-meas').innerHTML = ms.map(function (m) { return '<div><dt>' + L(m.label, true) + '</dt><dd>' + m.value + (m.unit ? ' <small>' + m.unit + '</small>' : '') + '</dd></div>'; }).join('');
      if (graph) graph.draw(def.graph.xLabel ? L(def.graph.xLabel) : 's');
      $('.sk-time').textContent = def.step ? 't = ' + fmt(tSim, 2) + ' s' : '';
    }
    function loop(now) {
      if (!running || disposed) return;
      var dt = Math.min(0.05, (now - last) / 1000); last = now;
      if (!document.hidden) { advance(dt); draw(); }
      raf = requestAnimationFrame(loop);
    }
    function setRunning(on) {
      if (!def.step) on = false; running = on; cancelAnimationFrame(raf);
      $('.sk-play').textContent = on ? '⏸ ' + T('pause') : '▶ ' + T('play');
      if (on) { last = performance.now(); raf = requestAnimationFrame(loop); }
    }
    function buildParams() {
      var box = $('.sk-params'); box.innerHTML = '';
      (def.params || []).forEach(function (p) {
        var row = document.createElement('label'); row.className = 'sk-param';
        if (p.type === 'select') {
          row.innerHTML = '<span>' + L(p.label, true) + '</span><select></select>';
          var sel = row.querySelector('select');
          p.options.forEach(function (o) { var op = document.createElement('option'); op.value = o.value; op.textContent = L(o.label); if (String(o.value) === String(P[p.key])) op.selected = true; sel.appendChild(op); });
          sel.addEventListener('change', function () { P[p.key] = isNaN(+sel.value) ? sel.value : +sel.value; changed(p); });
        } else if (p.type === 'toggle') {
          row.innerHTML = '<span>' + L(p.label, true) + '</span><input type="checkbox">';
          var cb = row.querySelector('input'); cb.checked = !!P[p.key]; cb.addEventListener('change', function () { P[p.key] = cb.checked; changed(p); });
        } else {
          row.innerHTML = '<span>' + L(p.label, true) + ' <b></b></span><input type="range" min="' + p.min + '" max="' + p.max + '" step="' + p.step + '">';
          var r = row.querySelector('input'), b = row.querySelector('b'); r.value = P[p.key];
          var show = function () { b.textContent = fmt(P[p.key], p.digits != null ? p.digits : (p.step < 1 ? 2 : 0)) + (p.unit ? ' ' + p.unit : ''); };
          show(); r.addEventListener('input', function () { P[p.key] = +r.value; show(); changed(p); });
          p._sync = function () { r.value = P[p.key]; show(); };
        }
        box.appendChild(row);
      });
    }
    function changed(p) { if (def.onParam) def.onParam(S, P, p.key); if (p.resets !== false && def.step && !def.liveParams) reset(); else draw(); }
    function setParam(k, v) { P[k] = v; (def.params || []).forEach(function (p) { if (p.key === k && p._sync) p._sync(); }); changed({ key: k }); }

    // ---------- chế độ ----------
    function renderMode() {
      el.querySelectorAll('.sk-modes button').forEach(function (b) { b.setAttribute('aria-selected', b.dataset.mode === mode); b.textContent = T(b.dataset.mode); });
      var mp = $('.sk-mode-panel'), pr = prog()[def.id] || {};
      if (mode === 'explore') { mp.innerHTML = def.objectives ? '<h4>' + T('objectives') + '</h4><ul>' + def.objectives.map(function (o) { return '<li>' + L(o, true) + '</li>'; }).join('') + '</ul>' : ''; }
      else if (mode === 'guided') {
        var gd = def.guided || []; if (!gd.length) { mp.innerHTML = ''; return; }
        var st = gd[gIdx];
        mp.innerHTML = '<h4>' + T('guided') + ' · ' + (gIdx + 1) + '/' + gd.length + '</h4><p>' + annotate(L(st.text, true)) + '</p>' +
          '<div class="sk-row"><button class="sk-gprev"' + (gIdx ? '' : ' disabled') + '>' + T('prev') + '</button>' + (st.set ? '<button class="sk-gset">⚙ ' + (EduLang.mode === 'vi' ? 'Đặt tham số' : 'Apply settings') + '</button>' : '') + '<button class="sk-gnext"' + (gIdx < gd.length - 1 ? '' : ' disabled') + '>' + T('next') + '</button></div>';
        mp.querySelector('.sk-gprev').onclick = function () { gIdx--; renderMode(); };
        mp.querySelector('.sk-gnext').onclick = function () { gIdx++; renderMode(); };
        var gs = mp.querySelector('.sk-gset'); if (gs) gs.onclick = function () { Object.keys(st.set).forEach(function (k) { P[k] = st.set[k]; }); buildParams(); reset(); if (def.step) setRunning(true); };
      } else {
        var ch = def.challenge; if (!ch) { mp.innerHTML = ''; return; }
        var cq = ch.make ? (S._ch = S._ch || ch.make(P)) : null;
        mp.innerHTML = '<h4>' + T('challenge') + (pr.challenge ? ' · ✓ ' + T('done') : '') + '</h4><p>' + annotate(L(ch.prompt(P, cq), true)) + '</p>' +
          (ch.input === 'none' ? '' : '<div class="sk-row"><input class="sk-ans" inputmode="decimal" placeholder="' + (ch.unit || '') + '"></div>') +
          '<div class="sk-row"><button class="sk-check">' + T('check') + '</button>' + (ch.hint ? '<button class="sk-hint">' + T('hint') + '</button>' : '') + '</div><p class="sk-fb" aria-live="polite"></p>';
        mp.querySelector('.sk-check').onclick = function () {
          var inp = mp.querySelector('.sk-ans'), raw = inp ? inp.value.trim().replace(',', '.') : '';
          var ok = ch.check(S, P, raw, cq); var fb = mp.querySelector('.sk-fb');
          fb.textContent = ok ? T('correct') + (ch.explain ? ' ' + L(ch.explain(P, cq)) : '') : T('wrong'); fb.dataset.ok = ok;
          if (ok) mark(def.id, 'challenge');
        };
        var hb = mp.querySelector('.sk-hint'); if (hb) hb.onclick = function () { mp.querySelector('.sk-fb').textContent = L(ch.hint(P, cq)); };
      }
    }
    function annotate(h) { return window.EduLang ? EduLang.annotate(h) : h; }
    function renderText() {
      $('.sk-kicker').innerHTML = L(def.topic, true);
      $('.sk-title').innerHTML = L(def.title, true);
      $('.sk-desc').innerHTML = annotate(L(def.desc, true));
      el.querySelectorAll('[data-t]').forEach(function (h) { h.innerHTML = T(h.dataset.t, true); });
      $('.sk-step').textContent = '⏭ ' + T('step'); $('.sk-reset').textContent = '↺ ' + T('reset');
      $('.sk-badge').textContent = def.illustrative ? T('illustrative') : '';
      $('.sk-badge').hidden = !def.illustrative;
      [$('.sk-play'), $('.sk-step')].forEach(function (b) { b.disabled = !def.step; });
      var f = $('.sk-formula'); f.innerHTML = (def.formulas || []).map(function (x) { return '<div class="sk-f"><span class="sk-tex">' + x.tex + '</span><small>' + L(x.note, true) + '</small></div>'; }).join('');
      if (window.katex) f.querySelectorAll('.sk-tex').forEach(function (s) { try { katex.render(s.textContent, s, { throwOnError: false, displayMode: false }); } catch (e) { } });
      $('.sk-explain').innerHTML = annotate(L(def.explain, true));
      $('.sk-assume').innerHTML = (def.assumptions || []).map(function (a) { return '<li>' + L(a, true) + '</li>'; }).join('');
      var terms = window.EduLang ? EduLang.termsIn(L(def.desc) + ' ' + (def.explain ? def.explain.en : '')) : [];
      $('.sk-vocab').innerHTML = terms.length ? terms.map(function (p) { return '<span class="sk-term"><b>' + p[0] + '</b> · ' + p[1] + '</span>'; }).join('') : '—';
      buildParams(); setRunning(running); renderMode(); draw();
    }
    // ---------- tương tác ----------
    el.querySelector('.sk-modes').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; mode = b.dataset.mode; gIdx = 0; renderMode(); });
    $('.sk-play').onclick = function () { if (S.halt) reset(); setRunning(!running); };
    $('.sk-step').onclick = function () { setRunning(false); advance(def.stepSize || 1 / 30); draw(); };
    $('.sk-reset').onclick = function () { reset(); };
    function pt(e) { var r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
    var dragging = false;
    cv.addEventListener('pointerdown', function (e) { if (!def.pointer) return; var p = pt(e); if (def.pointer.down(S, P, p[0], p[1], W, H)) { dragging = true; cv.setPointerCapture(e.pointerId); e.preventDefault(); draw(); } });
    cv.addEventListener('pointermove', function (e) { if (!dragging) return; var p = pt(e); def.pointer.move(S, P, p[0], p[1], W, H); if (def.onDrag) def.onDrag(S, P); draw(); });
    cv.addEventListener('pointerup', function () { if (!dragging) return; dragging = false; if (def.pointer.up) def.pointer.up(S, P); draw(); });
    cv.addEventListener('keydown', function (e) { if (e.key === ' ' && def.step) { e.preventDefault(); setRunning(!running); } });
    var ro = 'ResizeObserver' in window ? new ResizeObserver(size) : null; if (ro) ro.observe(cv.parentNode); else window.addEventListener('resize', size);
    var offLang = function () { if (!disposed) { if (graph) { graph.reset(def.graph.names.map(function (n) { return L(n); }), def.graph.colors); } renderText(); } };
    if (window.EduLang) EduLang.onChange(offLang);
    S = def.init(P); renderText(); size(); reset();
    if (opts.autoplay !== false && def.autoplay !== false && def.step) setRunning(true);
    return {
      dispose: function () { disposed = true; running = false; cancelAnimationFrame(raf); if (ro) ro.disconnect(); root.innerHTML = ''; },
      // móc kiểm thử (đọc trạng thái, tua thời gian) — không ảnh hưởng người dùng
      _advance: function (sec) { advance(sec); draw(); return tSim; }, _state: function () { return S; }, _params: P, setParam: setParam, _graphLen: function () { return graph ? graph.length : 0; }
    };
  }
  window.SimKit = { define: define, load: load, mount: mount, fmt: fmt, progress: prog, defs: defs };
})();
