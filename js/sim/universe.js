/* Simulation Universe — trang khám phá: tìm kiếm, lọc theo môn, lộ trình, tiến độ, mở module động */
(function () {
  'use strict';
  var L = EduLang.L, t = EduLang.t, REG = window.SimRegistry, byId = {};
  REG.forEach(function (s) { byId[s.id] = s; });
  var TXT = {
    home: { vi: 'Trang chủ', en: 'Home' }, sims: { vi: 'Mô phỏng', en: 'Simulations' }, vault: { vi: 'Kho công thức', en: 'Formula Vault' }, learn: { vi: 'Học tập Vật Lí', en: 'Physics Learning' },
    h1: { vi: 'Vũ trụ <em>Mô phỏng</em>', en: 'Simulation <em>Universe</em>' },
    lead: { vi: 'Không phải thư viện ảnh động: mỗi mô phỏng chạy bằng phương trình hoặc quy luật thật. Kéo, đổi tham số, đo đạc, đọc đồ thị và tự kiểm chứng bằng thử thách.', en: 'Not an animation gallery: every simulation runs on real equations or rules. Drag, change parameters, measure, read the graphs and test yourself with challenges.' },
    paths: { vi: 'Lộ trình học', en: 'Learning paths' },
    foot: { vi: 'Mô phỏng là mô hình học tập: mỗi bài nêu rõ giả thiết và giới hạn. Tiến độ lưu trên trình duyệt này.', en: 'Simulations are learning models: each one states its assumptions and limits. Progress is stored in this browser.' },
    nSims: { vi: 'mô phỏng tương tác', en: 'interactive simulations' }, nExisting: { vi: 'lab Vật Lí sẵn có', en: 'existing physics labs' }, nOpened: { vi: 'đã mở', en: 'opened' }, nDone: { vi: 'thử thách hoàn thành', en: 'challenges done' },
    empty: { vi: 'Không có mô phỏng phù hợp.', en: 'No matching simulations.' }
  };
  var COL = { math: 'var(--u-math)', physics: 'var(--u-physics)', chemistry: 'var(--u-chemistry)', biology: 'var(--u-biology)' };
  var filter = 'all', q = '', lv = 0, tp = '', live = null;
  var $ = function (id) { return document.getElementById(id); };

  function norm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd'); }
  function match(s) {
    if (filter !== 'all' && s.subject !== filter) return false; if (lv && s.level !== lv) return false; if (tp && s.topic.vi !== tp) return false; if (!q) return true;
    var hay = norm([s.title.vi, s.title.en, s.desc.vi, s.desc.en, s.topic.vi, s.topic.en].concat(s.tags || []).join(' '));
    return norm(q).split(/\s+/).every(function (w) { return hay.indexOf(w) >= 0; });
  }
  function renderStatic() {
    document.querySelectorAll('[data-i]').forEach(function (el) { var k = el.dataset.i; if (TXT[k]) el.innerHTML = L(TXT[k], k !== 'h1'); });
    $('uSearch').placeholder = t('search'); $('uBack').textContent = t('back');
    document.querySelectorAll('.u-lang button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.l === EduLang.mode); });
    var subs = ['all', 'math', 'physics', 'chemistry', 'biology'];
    $('uChips').innerHTML = subs.map(function (s) { return '<button class="u-chip" data-f="' + s + '" style="--c:' + (COL[s] || 'var(--u-ivory)') + '" aria-pressed="' + (filter === s) + '">' + (s === 'all' ? '' : '<i></i>') + t(s) + '</button>'; }).join('');
    var p = SimKit.progress(), own = REG.filter(function (s) { return !s.existing; });
    $('uStats').innerHTML = [[own.length, TXT.nSims], [REG.length - own.length, TXT.nExisting], [Object.keys(p).filter(function (k) { return p[k].visited; }).length, TXT.nOpened], [Object.keys(p).filter(function (k) { return p[k].challenge; }).length, TXT.nDone]]
      .map(function (x) { return '<div><b>' + x[0] + '</b>' + L(x[1]) + '</div>'; }).join('');
    var LV = [{ vi: 'Mọi độ khó', en: 'Any difficulty' }, { vi: 'Cơ bản', en: 'Basic' }, { vi: 'Vừa', en: 'Medium' }, { vi: 'Khó', en: 'Hard' }];
    $('uLevel').innerHTML = LV.map(function (o, i) { return i && !REG.some(function (s) { return s.level === i; }) ? '' : '<option value="' + i + '"' + (lv === i ? ' selected' : '') + '>' + L(o) + '</option>'; }).join('');
    var seen = {}; $('uTopic').innerHTML = '<option value="">' + L({ vi: 'Mọi chủ đề', en: 'Any topic' }) + '</option>' + REG.filter(function (s) { return (filter === 'all' || s.subject === filter) && !seen[s.topic.vi] && (seen[s.topic.vi] = 1); }).map(function (s) { return '<option value="' + s.topic.vi + '"' + (tp === s.topic.vi ? ' selected' : '') + '>' + L(s.topic) + '</option>'; }).join('');
    $('uLevel').setAttribute('aria-label', L({ vi: 'Độ khó', en: 'Difficulty' })); $('uTopic').setAttribute('aria-label', L({ vi: 'Chủ đề', en: 'Topic' }));
    renderList(); renderPaths();
  }
  function renderList() {
    var p = SimKit.progress(), items = REG.filter(match);
    $('uList').innerHTML = items.length ? items.map(function (s, i) {
      var st = p[s.id] || {};
      return '<a class="u-item" role="listitem" tabindex="0" style="--c:' + COL[s.subject] + '" ' + (s.existing ? 'href="' + s.href + '"' : 'href="#sim=' + s.id + '" data-open="' + s.id + '"') + '>' +
        '<span class="u-num">' + String(i + 1).padStart(2, '0') + '</span>' +
        '<div><h3>' + L(s.title, true) + '</h3><p>' + EduLang.annotate(L(s.desc, true)) + '</p></div>' +
        '<div class="u-meta"><span class="u-sub">' + t(s.subject) + '</span><span class="u-dots" title="' + t('difficulty') + '">' + '●●●'.slice(0, s.level) + '<span style="opacity:.25">' + '●●●'.slice(s.level) + '</span></span>' +
        (s.existing ? '<span>↗ ' + t('existing') + '</span>' : '') + (st.challenge ? '<span class="u-ok">✓ ' + t('challenge') + '</span>' : st.visited ? '<span>' + t('visited') + '</span>' : '') + '</div></a>';
    }).join('') : '<p style="padding:20px 4px;color:var(--u-mute)">' + L(TXT.empty) + '</p>';
  }
  function renderPaths() {
    var p = SimKit.progress();
    $('uPaths').innerHTML = (window.SimPaths || []).map(function (path) {
      return '<div class="u-path"><h3>' + L(path.title, true) + '</h3><ol>' + path.steps.map(function (id) { var s = byId[id]; if (!s) return ''; var d = p[id] && (p[id].challenge || p[id].visited); return '<li class="' + (d ? 'done' : '') + '" data-go="' + id + '">' + L(s.title) + (d ? ' ✓' : '') + '</li>'; }).join('') + '</ol></div>';
    }).join('');
  }
  function open(id) {
    var s = byId[id]; if (!s) return close();
    if (s.existing) { location.href = s.href; return; }
    $('uMain').hidden = true; $('uView').hidden = false; window.scrollTo(0, 0);
    $('uMount').innerHTML = '<p style="color:var(--u-mute)">…</p>';
    SimKit.load(id, s.src).then(function (def) { if (live) live.dispose(); live = SimKit.mount($('uMount'), def); window.__sim = live; })
      .catch(function () { $('uMount').innerHTML = '<p style="color:#fb7185">Không tải được mô phỏng. / Could not load the simulation.</p>'; });
  }
  function close() { if (live) { live.dispose(); live = null; } $('uView').hidden = true; $('uMain').hidden = false; renderStatic(); }
  function route() { var m = /sim=([\w-]+)/.exec(location.hash); if (m) return open(m[1]); var k = /mon=(math|physics|chemistry|biology)/.exec(location.hash); if (k) { filter = k[1]; tp = ''; } close(); }

  document.addEventListener('click', function (e) {
    var lb = e.target.closest('.u-lang button'); if (lb) { EduLang.set(lb.dataset.l); return; }
    var ch = e.target.closest('.u-chip'); if (ch) { filter = ch.dataset.f; tp = ''; renderStatic(); return; }
    var go = e.target.closest('[data-go]'); if (go) { var s = byId[go.dataset.go]; location.hash = s && s.existing ? '' : 'sim=' + go.dataset.go; if (s && s.existing) location.href = s.href; }
  });
  $('uList').addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('u-item')) { e.preventDefault(); e.target.click(); } });
  $('uSearch').addEventListener('input', function () { q = this.value.trim(); renderList(); });
  $('uLevel').addEventListener('change', function () { lv = +this.value; renderList(); }); $('uTopic').addEventListener('change', function () { tp = this.value; renderList(); });
  $('uBack').addEventListener('click', function () { history.pushState('', '', location.pathname + location.search); route(); });
  window.addEventListener('hashchange', route);
  EduLang.onChange(function () { if ($('uView').hidden) renderStatic(); else { document.querySelectorAll('.u-lang button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.l === EduLang.mode); }); $('uBack').textContent = t('back'); document.querySelectorAll('[data-i]').forEach(function (el) { var k = el.dataset.i; if (TXT[k]) el.innerHTML = L(TXT[k], k !== 'h1'); }); } });

  // nền hero: các "hạt" nối nhau — vẽ 1 lần + chuyển động chậm chỉ khi hero trong khung nhìn; dừng khi reduced-motion / tab ẩn
  (function heroBg() {
    var cv = document.querySelector('#uHero canvas'); if (!cv) return; var g = cv.getContext('2d'), pts = [], vis = true, raf = 0;
    var rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    function size() { var r = cv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2); cv.width = r.width * d; cv.height = r.height * d; g.setTransform(d, 0, 0, d, 0, 0); if (!pts.length) for (var i = 0; i < 70; i++) pts.push([Math.random() * r.width, Math.random() * r.height, (Math.random() - .5) * .15, (Math.random() - .5) * .15]); }
    function frame() {
      var W = cv.clientWidth, H = cv.clientHeight; g.clearRect(0, 0, W, H);
      pts.forEach(function (p) { p[0] = (p[0] + p[2] + W) % W; p[1] = (p[1] + p[3] + H) % H; });
      for (var i = 0; i < pts.length; i++) for (var j = i + 1; j < pts.length; j++) { var dx = pts[i][0] - pts[j][0], dy = pts[i][1] - pts[j][1], d = dx * dx + dy * dy; if (d < 12000) { g.strokeStyle = 'rgba(244,234,216,' + (.12 * (1 - d / 12000)) + ')'; g.beginPath(); g.moveTo(pts[i][0], pts[i][1]); g.lineTo(pts[j][0], pts[j][1]); g.stroke(); } }
      pts.forEach(function (p, i) { g.fillStyle = i % 9 ? 'rgba(244,234,216,.5)' : '#f2b866'; g.fillRect(p[0], p[1], 1.6, 1.6); });
      if (!rm && vis && !document.hidden && !$('uMain').hidden) raf = requestAnimationFrame(frame); else raf = 0;
    }
    size(); frame(); window.addEventListener('resize', size);
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { vis = es[0].isIntersecting; if (vis && !raf && !rm) raf = requestAnimationFrame(frame); }).observe(cv);
    document.addEventListener('visibilitychange', function () { if (!document.hidden && vis && !raf && !rm) raf = requestAnimationFrame(frame); });
  })();
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { renderStatic(); route(); }); else { renderStatic(); route(); }
})();
