/* MathNote Quest – "Đấu Trường Toán – Lý": học bí kíp → đánh quái bằng câu hỏi → boss là câu hỏi thật trong 20 đề ôn tập HK I.
 * Ý tưởng sư phạm:
 *  - Bí kíp (bản chất + công thức + bẫy) trước khi chiến đấu, kèm ví dụ mẫu sinh ngẫu nhiên.
 *  - Câu hỏi sinh vô hạn với số liệu ngẫu nhiên → luyện đến khi thành thạo mọi dạng.
 *  - Mỗi phương án sai gắn "vì sao sai" (lỗi tư duy điển hình) + lời giải từng bước + mẹo nhận dạng.
 *  - Thích ứng: dạng nào hay sai sẽ xuất hiện nhiều hơn; Sổ lỗi sai để ôn lại.
 *  - Chế độ "Tự nhập đáp số" (sát Phần III) – sát thương x1,5.
 */
(function (root) {
  'use strict';
  const D = () => root.MNQuestData;
  const KEY = 'mnq_save_v1';
  const $ = (s, el) => (el || document).querySelector(s);
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const rnd = (a, b) => a + Math.random() * (b - a);

  // ---------- lưu trữ ----------
  const DEF = { xp: 0, level: 1, gold: 60, items: { hint: 3, heal: 2 }, zones: {}, mastery: {}, wrongBook: [], badges: [], streak: { day: '', count: 0 }, stats: { correct: 0, wrong: 0, kills: 0, bosses: 0, bestCombo: 0 }, hardcore: false };
  let S = load();
  function load() { try { return Object.assign({}, JSON.parse(JSON.stringify(DEF)), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { return JSON.parse(JSON.stringify(DEF)); } }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  const xpNeed = lv => 80 + lv * 40;
  const maxHp = () => 100 + (S.level - 1) * 10;

  // ---------- âm thanh ----------
  let ac = null;
  function beep(f, d, type, vol) {
    try {
      ac = ac || new (root.AudioContext || root.webkitAudioContext)();
      const o = ac.createOscillator(), g = ac.createGain();
      o.type = type || 'sine'; o.frequency.value = f; g.gain.value = vol || 0.06;
      g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + d);
      o.connect(g); g.connect(ac.destination); o.start(); o.stop(ac.currentTime + d);
    } catch (e) {}
  }
  const sfx = {
    hit() { beep(520, .08, 'square'); setTimeout(() => beep(780, .12, 'square'), 60); },
    hurt() { beep(160, .25, 'sawtooth', .05); },
    win() { [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => beep(f, .18, 'triangle'), i * 110)); },
    lv() { [392, 523, 659, 784, 1046, 1318].forEach((f, i) => setTimeout(() => beep(f, .14, 'triangle'), i * 80)); }
  };

  // ---------- KaTeX ----------
  function tex(s, escapeProse) {
    if (!root.katex) return escapeProse ? esc(s) : s;
    return String(s).split(/(\$\$[\s\S]+?\$\$|\$[^$]+?\$)/g).map((p, i) => {
      if (i % 2 === 0) return escapeProse ? esc(p) : p;
      const disp = p.startsWith('$$');
      const body = p.slice(disp ? 2 : 1, disp ? -2 : -1);
      try { return root.katex.renderToString(body, { displayMode: disp, throwOnError: false }); } catch (e) { return esc(p); }
    }).join('');
  }
  function texDom(el) { // cho HTML có sẵn (câu hỏi từ đề thi)
    if (!root.katex || !el) return;
    const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), nodes = [];
    let n; while ((n = w.nextNode())) if (n.nodeValue.indexOf('$') >= 0) nodes.push(n);
    nodes.forEach(t => { const sp = document.createElement('span'); sp.innerHTML = tex(t.nodeValue, true); t.parentNode.replaceChild(sp, t); });
  }
  function imgPrefix() {
    try { return /\/maytinh580\//i.test(location.pathname) ? '../images/' : 'images/'; } catch (e) { return '../images/'; }
  }

  // ---------- nhân vật SVG ----------
  // Nhân vật gốc "Học giả Tinh Tú": áo choàng, gậy la bàn, pha lê công thức. Các nhóm .cape/.torso/.head/.arm
  // tách riêng để CSS tạo chuyển động thở, áo bay, vung gậy.
  function heroSVG() {
    return `<svg viewBox="0 0 120 140" class="hero-svg" aria-hidden="true"><defs>
      <linearGradient id="hgCape" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3b3f9a"/><stop offset="1" stop-color="#1c1f55"/></linearGradient>
      <linearGradient id="hgRobe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9edf7"/><stop offset="1" stop-color="#b7c0d8"/></linearGradient>
      <radialGradient id="hgGem" cx="40%" cy="35%"><stop offset="0" stop-color="#fff"/><stop offset=".4" stop-color="#7dd3fc"/><stop offset="1" stop-color="#0369a1"/></radialGradient>
      <linearGradient id="hgSkin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7d9b5"/><stop offset="1" stop-color="#e8b98d"/></linearGradient>
    </defs><g class="bod">
      <path class="cape" d="M38 66 Q30 100 26 130 L94 130 Q88 100 82 66 Q60 58 38 66Z" fill="url(#hgCape)"/>
      <g class="torso">
        <path d="M42 70 Q40 104 38 128 L82 128 Q80 104 78 70 Q60 62 42 70Z" fill="url(#hgRobe)"/>
        <path d="M60 70 L60 128" stroke="#9aa6c4" stroke-width="1.5"/>
        <path d="M44 96 Q60 101 76 96 L76 102 Q60 107 44 102Z" fill="#c08a2e"/>
        <circle cx="60" cy="99" r="3.2" fill="#f4d27a" stroke="#8a5a12" stroke-width="1"/>
        <path d="M48 70 Q60 80 72 70 L70 66 Q60 72 50 66Z" fill="#3b3f9a"/>
      </g>
      <g class="head">
        <path d="M49 50 Q49 34 60 33 Q71 34 71 50 Q71 62 60 63 Q49 62 49 50Z" fill="url(#hgSkin)"/>
        <path d="M47 46 Q48 28 62 28 Q75 29 74 45 Q69 37 60 38 Q52 38 47 46Z" fill="#2b2140"/>
        <path d="M71 44 Q77 50 72 58" stroke="#2b2140" stroke-width="4" fill="none" stroke-linecap="round"/>
        <g class="eyes"><ellipse cx="55" cy="50" rx="1.9" ry="2.4" fill="#1e1b2e"/><ellipse cx="65" cy="50" rx="1.9" ry="2.4" fill="#1e1b2e"/></g>
        <path d="M56.5 57 Q60 59 63.5 57" stroke="#9a4b2a" stroke-width="1.5" fill="none" stroke-linecap="round"/>
        <path d="M44 34 L60 14 L77 33 Q60 27 44 34Z" fill="#2f337f"/>
        <path d="M41 35 Q60 26 80 35 Q60 40 41 35Z" fill="#1c1f55"/>
        <path d="M57 22 l3 -6 l3 6 l-3 -1.5Z" fill="#f4d27a"/>
      </g>
      <g class="arm">
        <path d="M78 74 Q90 80 92 92" stroke="#e9edf7" stroke-width="8" fill="none" stroke-linecap="round"/>
        <circle cx="92" cy="93" r="4.2" fill="url(#hgSkin)"/>
        <line class="staff" x1="96" y1="36" x2="88" y2="132" stroke="#7a4a1e" stroke-width="3.6" stroke-linecap="round"/>
        <circle cx="96" cy="36" r="9" fill="none" stroke="#c08a2e" stroke-width="2"/>
        <path d="M96 27 L96 45 M87 36 L105 36" stroke="#c08a2e" stroke-width="1.4"/>
        <circle class="gem" cx="96" cy="36" r="5.4" fill="url(#hgGem)"/>
      </g>
    </g></svg>`;
  }
  // Quái vật sinh theo hạt giống (seed) – thân mềm có rim light, mắt chớp; boss có vương miện + hào quang.
  function monsterSVG(color, boss, seed) {
    let s = seed || 1; const r = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
    const pts = []; const N = 14;
    for (let i = 0; i < N; i++) { const a = Math.PI * 2 * i / N, rr = 36 + r() * 11; pts.push([60 + Math.cos(a) * rr * 1.05, 70 + Math.sin(a) * rr * .88]); }
    const path = pts.map((p, i) => { const q = pts[(i + 1) % N]; return (i ? '' : `M${((p[0] + q[0]) / 2).toFixed(1)} ${((p[1] + q[1]) / 2).toFixed(1)} `) + `Q${q[0].toFixed(1)} ${q[1].toFixed(1)} ${((q[0] + pts[(i + 2) % N][0]) / 2).toFixed(1)} ${((q[1] + pts[(i + 2) % N][1]) / 2).toFixed(1)}`; }).join(' ') + 'Z';
    const eyes = boss ? 3 : (r() > .5 ? 2 : 1);
    let eyeSvg = '';
    for (let i = 0; i < eyes; i++) { const x = eyes === 1 ? 60 : 44 + i * (32 / (eyes - 1)); const R = eyes === 1 ? 11 : 8; eyeSvg += `<circle cx="${x}" cy="60" r="${R}" fill="#f8fafc"/><circle cx="${x - 2}" cy="61" r="${R * .45}" fill="#0b1020"/><circle cx="${x - 3.5}" cy="58" r="${R * .16}" fill="#fff"/>`; }
    const spikes = boss ? '' : Array.from({ length: 3 }, (_, i) => { const x = 40 + i * 20 + r() * 4; return `<path d="M${x - 5} ${36 + r() * 4} L${x} ${22 + r() * 6} L${x + 5} ${36 + r() * 4}Z" fill="${color}" opacity=".9"/>`; }).join('');
    const crown = boss ? `<path d="M36 34 L42 12 L52 28 L60 8 L68 28 L78 12 L84 34Z" fill="#f4c542" stroke="#7a5410" stroke-width="1.6"/><circle cx="60" cy="18" r="3" fill="#e11d48"/>` : '';
    const horns = boss ? `<path d="M30 46 Q14 30 20 12 Q30 30 40 40Z" fill="#e7dcc3"/><path d="M90 46 Q106 30 100 12 Q90 30 80 40Z" fill="#e7dcc3"/>` : '';
    return `<svg viewBox="0 0 120 130" class="mon-svg" aria-hidden="true"><defs>
      <radialGradient id="mg${seed}" cx="38%" cy="32%"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset=".3" stop-color="${color}"/><stop offset="1" stop-color="#090d1f"/></radialGradient>
      <linearGradient id="mr${seed}" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".35" stop-color="#fff" stop-opacity="0"/></linearGradient>
    </defs><g class="bod">${boss ? `<circle class="aura" cx="60" cy="70" r="54" fill="none" stroke="${color}" stroke-width="2" opacity=".5"/>` : ''}${horns}${spikes}
      <path d="${path}" fill="url(#mg${seed})"/>
      <path d="${path}" fill="none" stroke="url(#mr${seed})" stroke-width="3"/>
      ${crown}<g class="eyes">${eyeSvg}</g>
      <path d="M42 86 Q60 ${boss ? 104 : 98} 78 86 Q60 92 42 86Z" fill="#2a0712"/><path d="M47 87 l3.5 5 l3.5 -5 M63 87 l3.5 5 l3.5 -5" fill="#f8fafc"/></g></svg>`;
  }

  // ---------- cảnh nền 2.5D theo vùng ----------
  const THEMES = {
    'tap-hop': { sky: ['#0b2a1d', '#16422c'], prop: 'trees' },
    'bpt': { sky: ['#06252a', '#0f3f45'], prop: 'reeds' },
    'luong-giac': { sky: ['#1a1036', '#2d1b5e'], prop: 'tower' },
    'tam-giac': { sky: ['#2b1407', '#4a2410'], prop: 'rocks' },
    'vecto': { sky: ['#0a1838', '#13285c'], prop: 'pillars' },
    'thong-ke': { sky: ['#2a0b22', '#4a1538'], prop: 'bars' },
    'dong-hoc': { sky: ['#260909', '#3f1212'], prop: 'track' },
    'newton': { sky: ['#1b0b33', '#2e1656'], prop: 'castle' }
  };
  function sceneSVG(z, layer) {
    const th = THEMES[z.id] || { prop: 'rocks' };
    let s = 7; for (const ch of z.id) s = (s * 31 + ch.charCodeAt(0)) % 233280;
    const r = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
    if (layer === 'far') {
      let d = 'M0 120 '; for (let x = 0; x <= 1000; x += 50) d += `L${x} ${55 + r() * 45} `; d += 'L1000 160 L0 160Z';
      return `<svg viewBox="0 0 1000 160" preserveAspectRatio="none"><path d="${d}" fill="color-mix(in srgb, ${z.color} 30%, #050814)" opacity=".85"/></svg>`;
    }
    const fill = `color-mix(in srgb, ${z.color} 22%, #03050c)`;
    let g = '';
    const n = 9;
    for (let i = 0; i < n; i++) {
      const x = 40 + i * (920 / (n - 1)) + (r() - .5) * 50, h = 40 + r() * 60;
      if (th.prop === 'trees') g += `<path d="M${x} 160 L${x} ${150 - h * .3} M${x - 22} ${160 - h * .25} L${x} ${150 - h} L${x + 22} ${160 - h * .25}Z" fill="${fill}" stroke="${fill}" stroke-width="4"/>`;
      else if (th.prop === 'reeds') g += `<path d="M${x} 160 Q${x - 6} ${150 - h * .6} ${x - 2} ${150 - h} M${x + 8} 160 Q${x + 12} ${150 - h * .5} ${x + 10} ${158 - h * .9}" stroke="${fill}" stroke-width="4" fill="none"/>`;
      else if (th.prop === 'tower') g += i === 4 ? `<path d="M${x - 26} 160 L${x - 14} 30 L${x + 14} 30 L${x + 26} 160Z M${x - 20} 30 L${x} 6 L${x + 20} 30Z" fill="${fill}"/>` : `<rect x="${x - 6}" y="${160 - h * .5}" width="12" height="${h * .5}" fill="${fill}"/>`;
      else if (th.prop === 'rocks') g += `<path d="M${x - 40} 160 L${x - 12} ${160 - h} L${x + 6} ${150 - h * .7} L${x + 36} 160Z" fill="${fill}"/>`;
      else if (th.prop === 'pillars') g += `<rect x="${x - 10}" y="${160 - h}" width="20" height="${h}" fill="${fill}"/><path d="M${x - 14} ${160 - h} L${x} ${145 - h} L${x + 14} ${160 - h}Z" fill="${fill}"/>`;
      else if (th.prop === 'bars') g += `<rect x="${x - 14}" y="${160 - h}" width="28" height="${h}" rx="3" fill="${fill}"/>`;
      else if (th.prop === 'track') g += `<rect x="${x - 3}" y="${160 - h * .7}" width="6" height="${h * .7}" fill="${fill}"/><rect x="${x - 18}" y="${160 - h * .7}" width="36" height="10" fill="${fill}"/>`;
      else g += `<path d="M${x - 30} 160 L${x - 30} ${160 - h} l10 0 l0 -10 l10 0 l0 10 l10 0 l0 -10 l10 0 l0 10 l10 0 l0 -10 l10 0 l0 ${h + 10}Z" fill="${fill}"/>`;
    }
    return `<svg viewBox="0 0 1000 160" preserveAspectRatio="none">${g}</svg>`;
  }

  // ---------- hiệu năng & chuyển động ----------
  const FX = {
    reduce: !!(root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches),
    lite: ((navigator.hardwareConcurrency || 8) <= 4) || ((navigator.deviceMemory || 8) <= 4),
    parts: 0,
    maxParts: 0
  };
  FX.maxParts = FX.lite ? 28 : 64;
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  function anim(node, frames, opts) {
    if (!node || !node.animate || FX.reduce) return Promise.resolve();
    // Luôn kết thúc: nếu trình duyệt không chạy khung hình (tab nền, máy yếu) thì chốt bằng hẹn giờ.
    try {
      const a = node.animate(frames, opts);
      return Promise.race([a.finished.catch(() => {}), sleep((opts && opts.duration || 0) + 120)]);
    } catch (e) { return Promise.resolve(); }
  }

  // ---------- khung ----------
  let el = null, view = 'map', subj = 'math', battle = null;
  function ensure() {
    if (el) return;
    el = document.createElement('div');
    el.className = 'mnq' + (FX.lite ? ' lite' : ''); el.hidden = true;
    let stars = ''; for (let i = 0; i < (FX.lite ? 24 : 60); i++) stars += `<i style="left:${rnd(0, 100)}%;top:${rnd(0, 100)}%;animation-delay:${rnd(0, 3).toFixed(2)}s"></i>`;
    el.innerHTML = `<div class="mnq-stars">${stars}</div><div class="mnq-top" id="mnqTop"></div><div class="mnq-body" id="mnqBody"></div>`;
    document.body.appendChild(el);
    // Tạm dừng mọi hoạt ảnh khi tab bị ẩn (tiết kiệm pin/CPU).
    document.addEventListener('visibilitychange', () => { if (el) el.classList.toggle('is-paused', document.hidden); });
    document.addEventListener('keydown', e => {
      if (el.hidden) return;
      if (e.key === 'Escape') { if (view === 'battle') confirmLeave(); else close(); }
      if (view === 'battle' && battle && !battle.locked && /^[1-4a-dA-D]$/.test(e.key) && document.activeElement.tagName !== 'INPUT') {
        const idx = '1234'.indexOf(e.key) >= 0 ? '1234'.indexOf(e.key) : 'abcd'.indexOf(e.key.toLowerCase());
        const b = el.querySelectorAll('.mnq-c')[idx]; if (b && !b.disabled) b.click();
      }
    });
  }
  function top() {
    const need = xpNeed(S.level);
    $('#mnqTop', el).innerHTML = `
      <span class="mnq-logo">⚔️ ĐẤU TRƯỜNG TOÁN – LÝ</span>
      <div class="mnq-lv"><div class="mnq-lvbadge">${S.level}</div><div style="flex:1"><div style="font-size:11px;color:#cbd5e1;font-weight:700">Cấp ${S.level} • ${S.xp}/${need} XP</div><div class="mnq-xpbar"><b style="width:${Math.min(100, S.xp / need * 100)}%"></b></div></div></div>
      <span class="mnq-pill">🪙 ${S.gold}</span><span class="mnq-pill">💡 ${S.items.hint}</span><span class="mnq-pill">🧪 ${S.items.heal}</span>
      <span class="mnq-pill" title="Chuỗi ngày luyện tập">🔥 ${S.streak.count} ngày</span>
      <span class="mnq-sp"></span>
      <button class="mnq-btn" data-go="map">🗺️ Bản đồ</button><button class="mnq-btn" data-go="book">📕 Sổ lỗi sai (${S.wrongBook.length})</button>
      <button class="mnq-btn" data-go="shop">🛒 Cửa hàng</button><button class="mnq-btn" data-go="badges">🏅 Thành tích</button>
      <button class="mnq-btn ghost" data-close="1">✕ Đóng</button>`;
    $('#mnqTop', el).querySelectorAll('[data-go]').forEach(b => b.onclick = () => { if (view === 'battle' && !confirmLeave(true)) return; show(b.dataset.go); });
    $('[data-close]', el).onclick = () => { if (view === 'battle' && !confirmLeave(true)) return; close(); };
  }
  function confirmLeave(silent) {
    if (view !== 'battle' || !battle || battle.over) return true;
    if (confirm('Rời trận đấu? Tiến độ trận này sẽ mất.')) { battle = null; if (!silent) show('map'); return true; }
    return false;
  }
  function toast(msg) { const t = document.createElement('div'); t.className = 'mnq-toast'; t.innerHTML = msg; el.appendChild(t); setTimeout(() => t.remove(), 2200); }
  const body = () => $('#mnqBody', el);
  function show(v, arg) { view = v; top(); ({ map: renderMap, lesson: renderLesson, battle: renderBattle, book: renderBook, shop: renderShop, badges: renderBadges })[v](arg); body().scrollTop = 0; }

  function touchStreak() {
    const d = new Date(), k = d.toISOString().slice(0, 10), y = new Date(d - 864e5).toISOString().slice(0, 10);
    if (S.streak.day === k) return;
    S.streak.count = S.streak.day === y ? S.streak.count + 1 : 1; S.streak.day = k;
    if (S.streak.count >= 3) giveBadge('streak3');
    save();
  }

  // ---------- bản đồ ----------
  function zoneMastery(z) {
    let ok = 0, tot = 0;
    z.gens.forEach((g, i) => { const m = S.mastery[z.id + ':' + i]; if (m) { ok += m.ok; tot += m.ok + m.ng; } });
    return tot ? Math.round(ok / tot * 100) : 0;
  }
  function renderMap() {
    const zones = D().ZONES.filter(z => z.subj === subj);
    body().innerHTML = `
      <div class="mnq-tabs"><button class="mnq-tab ${subj === 'math' ? 'on' : ''}" data-s="math">📐 Toán 10 – HK I</button><button class="mnq-tab ${subj === 'phys' ? 'on' : ''}" data-s="phys">⚡ Vật lí 10 – HK I</button>
        <label class="mnq-tab" style="display:flex;align-items:center;gap:6px;cursor:pointer"><input type="checkbox" id="mnqHard" ${S.hardcore ? 'checked' : ''}> ✍️ Tự nhập đáp số (×1,5 sát thương)</label></div>
      <p style="margin:0 0 14px;color:#cbd5e1;font-size:13px">Lộ trình mỗi vùng: <b>📖 Đọc bí kíp</b> (bản chất + bẫy) → <b>⚔️ Săn quái</b> (3 quái, câu hỏi sinh ngẫu nhiên vô hạn) → <b>👑 Đánh Boss</b> (câu hỏi thật từ 20 đề ôn tập HK I). Trả lời sai sẽ được giải thích <i>vì sao sai</i>.</p>
      <div class="mnq-grid">${zones.map((z, i) => {
        const st = S.zones[z.id] || {}, m = zoneMastery(z);
        return `<div class="mnq-zone" style="--zc:${z.color};animation-delay:${i * 60}ms">
          <div class="stars">${'★'.repeat(st.stars || 0)}<span style="opacity:.3">${'★'.repeat(3 - (st.stars || 0))}</span></div>
          <span class="em">${z.emoji}</span><h3>${z.name}</h3>
          <div class="sub">Quái: ${z.monster} • Boss: ${z.boss}${st.boss ? ' ✅' : ''}</div>
          <div class="mast" title="Độ thành thạo"><b style="width:${m}%"></b></div>
          <div class="sub" style="margin:-4px 0 10px">Thành thạo ${m}% • ${z.gens.length} dạng bài</div>
          <div class="acts"><button class="mnq-btn" data-l="${z.id}">📖 Bí kíp</button><button class="mnq-btn primary" data-b="${z.id}">⚔️ Săn quái</button>
          <button class="mnq-btn gold" data-boss="${z.id}" ${st.cleared ? '' : 'disabled title="Thắng 1 trận săn quái để mở Boss"'}>👑 Boss</button></div></div>`;
      }).join('')}</div>`;
    body().querySelectorAll('[data-s]').forEach(b => b.onclick = () => { subj = b.dataset.s; renderMap(); });
    $('#mnqHard', el).onchange = e => { S.hardcore = e.target.checked; save(); };
    body().querySelectorAll('[data-l]').forEach(b => b.onclick = () => show('lesson', b.dataset.l));
    body().querySelectorAll('[data-b]').forEach(b => b.onclick = () => startBattle(b.dataset.b, false));
    body().querySelectorAll('[data-boss]').forEach(b => b.onclick = () => startBattle(b.dataset.boss, true));
  }
  const zoneById = id => D().ZONES.find(z => z.id === id);

  // ---------- bí kíp ----------
  function renderLesson(id) {
    const z = zoneById(id); const ex = z.gens[Math.floor(Math.random() * z.gens.length)]();
    body().innerHTML = `<div class="mnq-panel mnq-lesson" style="--zc:${z.color}">
      <h2>${z.emoji} Bí kíp: ${z.name}</h2><ul>${z.lesson.map(l => `<li>${tex(l)}</li>`).join('')}</ul>
      <div class="mnq-example"><b>🧪 Ví dụ mẫu (số liệu ngẫu nhiên):</b><div style="margin:6px 0">${tex(ex.stem)}</div>
        <ol>${ex.steps.map(s => `<li>${tex(s)}</li>`).join('')}</ol>
        <div style="margin-top:6px;color:#fde68a">💡 ${tex(ex.tip || '')}</div>
        <div style="margin-top:6px;color:#94a3b8;font-size:12.5px">Đáp án: ${tex((ex.choices.find(c => c.ok) || {}).t || '')}</div></div>
      <div style="display:flex;gap:8px;margin-top:14px;flex-wrap:wrap"><button class="mnq-btn" id="mnqMore">🔄 Ví dụ khác</button><button class="mnq-btn primary" id="mnqGo">⚔️ Vào trận ngay</button><button class="mnq-btn ghost" id="mnqBack">← Bản đồ</button></div></div>`;
    $('#mnqMore', el).onclick = () => renderLesson(id);
    $('#mnqGo', el).onclick = () => startBattle(id, false);
    $('#mnqBack', el).onclick = () => show('map');
    S.zones[id] = Object.assign({}, S.zones[id], { read: true }); save(); if (Object.keys(S.zones).filter(k => S.zones[k].read).length >= 4) giveBadge('scholar');
  }

  // ---------- câu hỏi ----------
  function pickGen(z) {
    const w = z.gens.map((g, i) => { const m = S.mastery[z.id + ':' + i] || { ok: 0, ng: 0 }; return (m.ng * 2 + 1) / (m.ok + 1) + .3; });
    let t = Math.random() * w.reduce((a, b) => a + b, 0);
    for (let i = 0; i < w.length; i++) { t -= w[i]; if (t <= 0) return i; }
    return 0;
  }
  function examPool(z) {
    const src = z.subj === 'math' ? (root.EXAM_DATA || []) : (root.PHYSICS_EXAM_DATA || []);
    const pool = [];
    src.forEach(ex => (ex.part1 || []).forEach(q => { if (q.topic && z.bossRe.test(q.topic) && Array.isArray(q.options)) pool.push({ ex, q }); }));
    return pool;
  }
  function examQuestion(item) {
    const pfx = imgPrefix();
    const fix = h => String(h || '').replace(/src="(?:\.\.\/)?images\//g, 'src="' + pfx);
    const q = item.q;
    return {
      html: true, stem: fix(q.question), src: `Đề ôn tập HK I – Mã đề ${item.ex.code}, Phần I câu ${q.id}`,
      choices: q.options.map((o, i) => ({ t: fix(o.replace(/^[A-D]\.\s*/, '')), ok: 'ABCD'[i] === q.answer, why: 'Đối chiếu lời giải chi tiết bên dưới để thấy chỗ sai.' })),
      steps: [fix(q.solution)], tip: q.topic ? 'Chủ đề: ' + q.topic : ''
    };
  }
  function nextQuestion() {
    const b = battle, z = b.zone;
    let q, gi = -1;
    if (b.boss && b.pool.length && b.bossAsked < 6) { const i = Math.floor(Math.random() * b.pool.length); q = examQuestion(b.pool.splice(i, 1)[0]); b.bossAsked++; }
    else { gi = pickGen(z); q = z.gens[gi](); }
    q.gi = gi;
    q.numMode = S.hardcore && !q.html && typeof q.num === 'number';
    b.q = q; b.t0 = Date.now(); b.locked = false; b.usedHint = false;
    renderQ();
  }

  // ---------- trận đấu ----------
  function startBattle(id, boss) {
    const z = zoneById(id);
    touchStreak();
    battle = { zone: z, boss, hp: maxHp(), max: maxHp(), combo: 0, wave: 0, waves: boss ? 1 : 3, mon: null, pool: boss ? examPool(z) : [], bossAsked: 0, over: false, gainedXp: 0, gainedGold: 0, right: 0, wrong: 0 };
    spawn();
    show('battle');
  }
  function spawn() {
    const b = battle, z = b.zone;
    const hp = b.boss ? 170 + S.level * 8 : 55 + b.wave * 15 + S.level * 3;
    b.mon = { name: b.boss ? z.boss : `${z.monster} ${['I', 'II', 'III'][b.wave] || ''}`, hp, max: hp, seed: Math.floor(Math.random() * 9999) + 1 };
  }
  function renderBattle() {
    const b = battle, z = b.zone;
    body().innerHTML = `
      <div class="mnq-arena mnq-stage t-${z.id}${b.boss ? ' is-boss' : ''}" id="mnqArena" style="--zc:${z.color};--sky1:${(THEMES[z.id] || {}).sky ? THEMES[z.id].sky[0] : '#0b1224'};--sky2:${(THEMES[z.id] || {}).sky ? THEMES[z.id].sky[1] : '#16213e'}">
        <div class="mnq-layer sky" aria-hidden="true"><span class="moon"></span></div>
        <div class="mnq-layer far" data-depth="10" aria-hidden="true">${sceneSVG(z, 'far')}</div>
        <div class="mnq-layer mid" data-depth="22" aria-hidden="true">${sceneSVG(z, 'mid')}</div>
        <div class="mnq-floor" aria-hidden="true"><i></i></div>
        <div class="mnq-layer fog" aria-hidden="true"></div>
        <div class="mnq-hp hero"><div class="nm">Học giả · Cấp <span class="mnq-n">${S.level}</span></div><div class="bar"><b id="mnqHeroHp"></b></div><div class="hpv mnq-n" id="mnqHeroHpV"></div></div>
        <div class="mnq-hp mon"><div class="nm" id="mnqMonName"></div><div class="bar"><b id="mnqMonHp"></b></div><div class="hpv mnq-n" id="mnqMonHpV"></div></div>
        <div class="mnq-combo" id="mnqCombo" aria-live="polite"></div>
        <div class="mnq-fighter hero" id="mnqHero"><span class="mnq-shadow"></span><div class="rig">${heroSVG()}</div></div>
        <div class="mnq-fighter mon spawn ${b.boss ? 'boss' : ''}" id="mnqMon"></div>
        <div class="mnq-vignette" aria-hidden="true"></div>
      </div><div id="mnqQ"></div>`;
    drawMon(); updateBars(); nextQuestion();
    bindParallax($('#mnqArena', el));
    if (b.boss) bossIntro(z);
  }
  // Thị sai theo con trỏ (chỉ chuột/bút, không áp dụng cảm ứng hay giảm chuyển động).
  function bindParallax(arena) {
    if (!arena || FX.reduce || FX.lite || !(root.matchMedia && root.matchMedia('(pointer: fine)').matches)) return;
    let raf = 0, px = 0, py = 0;
    arena.addEventListener('pointermove', e => {
      const r = arena.getBoundingClientRect();
      px = ((e.clientX - r.left) / r.width - .5) * 2; py = ((e.clientY - r.top) / r.height - .5) * 2;
      if (!raf) raf = requestAnimationFrame(() => { raf = 0; arena.style.setProperty('--px', px.toFixed(3)); arena.style.setProperty('--py', py.toFixed(3)); });
    });
    arena.addEventListener('pointerleave', () => { arena.style.setProperty('--px', 0); arena.style.setProperty('--py', 0); });
  }
  // Màn chào Boss: dải chữ điện ảnh trong đấu trường, không che câu hỏi (câu hỏi nằm dưới đấu trường).
  function bossIntro(z) {
    const arena = $('#mnqArena', el); if (!arena || FX.reduce) return;
    const o = document.createElement('div'); o.className = 'mnq-bossintro'; o.setAttribute('aria-hidden', 'true');
    o.innerHTML = `<i class="bar t"></i><i class="bar b"></i><div class="cap"><small>TRÙM KHU VỰC</small><b>${esc(z.boss)}</b></div>`;
    arena.appendChild(o);
    setTimeout(() => o.remove(), 1900);
  }
  function drawMon() {
    const b = battle, m = $('#mnqMon', el);
    m.className = 'mnq-fighter mon spawn' + (b.boss ? ' boss' : '');
    m.innerHTML = `<span class="mnq-shadow"></span><div class="rig">${monsterSVG(b.zone.color, b.boss, b.mon.seed)}</div>`;
    $('#mnqMonName', el).textContent = (b.boss ? '👑 ' : '👾 ') + b.mon.name + (b.boss ? '' : ` (${b.wave + 1}/${b.waves})`);
    setTimeout(() => m.classList.remove('spawn'), 650);
  }
  function updateBars() {
    const b = battle, h = $('#mnqHeroHp', el), m = $('#mnqMonHp', el);
    if (!h) return;
    h.style.width = Math.max(0, b.hp / b.max * 100) + '%'; h.classList.toggle('low', b.hp / b.max < .35);
    m.style.width = Math.max(0, b.mon.hp / b.mon.max * 100) + '%';
    const hv = $('#mnqHeroHpV', el), mv = $('#mnqMonHpV', el);
    if (hv) hv.textContent = Math.max(0, Math.round(b.hp)) + '/' + b.max;
    if (mv) mv.textContent = Math.max(0, Math.round(b.mon.hp)) + '/' + b.mon.max;
    const c = $('#mnqCombo', el); c.textContent = b.combo >= 2 ? `🔥 COMBO x${b.combo}` : ''; c.classList.remove('pop'); void c.offsetWidth; if (b.combo >= 2) c.classList.add('pop');
  }
  function renderQ() {
    const b = battle, q = b.q, box = $('#mnqQ', el);
    const stem = q.html ? q.stem : tex(q.stem);
    box.innerHTML = `<div class="mnq-q">
      <div class="meta"><span>${b.boss ? '👑 Câu hỏi Boss' : '⚔️ Câu hỏi'} • ${esc(b.zone.name)}</span><span>${q.src ? esc(q.src) : (q.numMode ? '✍️ Tự nhập đáp số' : 'Phím tắt 1–4')}</span></div>
      <div class="stem" id="mnqStem">${stem}</div>
      ${q.numMode ? `<div class="mnq-num"><input id="mnqIn" inputmode="decimal" placeholder="Nhập đáp số (dùng dấu phẩy hoặc chấm)…" autocomplete="off"><button class="mnq-btn primary" id="mnqSub">Tấn công ⚡</button></div>`
        : `<div class="mnq-ch">${q.choices.map((c, i) => `<button class="mnq-c" data-i="${i}"><span class="L">${'ABCD'[i]}</span><span class="t">${q.html ? c.t : tex(c.t)}</span></button>`).join('')}</div>`}
      <div class="mnq-tools"><button class="mnq-btn" id="mnqHint" ${S.items.hint ? '' : 'disabled'}>💡 Gợi ý (${S.items.hint})</button><button class="mnq-btn" id="mnqHeal" ${S.items.heal ? '' : 'disabled'}>🧪 Hồi máu (${S.items.heal})</button><button class="mnq-btn" id="mnqRun">🏃 Rút lui</button><span class="mnq-timer" id="mnqTimer">⚡ chí mạng nếu trả lời &lt; 20s</span></div>
      <div id="mnqFb"></div></div>`;
    if (q.html) texDom(box);
    box.querySelectorAll('.mnq-c').forEach(btn => btn.onclick = () => answer(+btn.dataset.i));
    if (q.numMode) { const inp = $('#mnqIn', el); inp.focus(); inp.onkeydown = e => { if (e.key === 'Enter') answerNum(); }; $('#mnqSub', el).onclick = answerNum; }
    $('#mnqHint', el).onclick = useHint; $('#mnqHeal', el).onclick = useHeal; $('#mnqRun', el).onclick = () => confirmLeave();
  }
  function useHint() {
    const b = battle; if (b.locked || !S.items.hint || b.usedHint) return;
    S.items.hint--; b.usedHint = true; save(); top();
    if (b.q.numMode) { showFbTip(); }
    else {
      const wrongIdx = b.q.choices.map((c, i) => c.ok ? -1 : i).filter(i => i >= 0).sort(() => Math.random() - .5).slice(0, 2);
      wrongIdx.forEach(i => { const btn = el.querySelectorAll('.mnq-c')[i]; btn.classList.add('gone'); btn.disabled = true; });
      showFbTip();
    }
    $('#mnqHint', el).disabled = true;
  }
  function showFbTip() { const fb = $('#mnqFb', el); fb.innerHTML = `<div class="mnq-fb ok"><b>💡 Gợi ý:</b> ${b_tip()}</div>`; }
  function b_tip() { const q = battle.q; return q.html ? esc(q.tip || 'Đọc kĩ đề, loại trừ đáp án vô lí.') : tex(q.tip || ''); }
  function useHeal() {
    const b = battle; if (!S.items.heal || b.hp >= b.max) return;
    S.items.heal--; b.hp = Math.min(b.max, b.hp + 40); save(); top(); updateBars(); beep(880, .2, 'triangle'); toast('🧪 +40 HP');
    $('#mnqHeal', el).disabled = !S.items.heal;
  }
  function parseNum(s) { s = String(s).trim().replace(/\s/g, '').replace('−', '-').replace(',', '.'); if (!/^-?\d*\.?\d+$/.test(s)) return NaN; return parseFloat(s); }
  function answerNum() {
    const b = battle; if (b.locked) return;
    const v = parseNum($('#mnqIn', el).value);
    if (isNaN(v)) { toast('Nhập một số hợp lệ nhé!'); return; }
    const tol = Math.max(0.011, Math.abs(b.q.num) * 0.005);
    resolve(Math.abs(v - b.q.num) <= tol, null);
  }
  function answer(i) {
    const b = battle; if (b.locked) return;
    resolve(b.q.choices[i].ok, i);
  }
  function resolve(ok, idx) {
    const b = battle, q = b.q, z = b.zone; b.locked = true;
    const secs = (Date.now() - b.t0) / 1000;
    const btns = el.querySelectorAll('.mnq-c');
    btns.forEach((btn, i) => { btn.disabled = true; if (q.choices[i].ok) btn.classList.add('ok'); if (i === idx && !ok) btn.classList.add('bad'); });
    if (q.gi >= 0) { const k = z.id + ':' + q.gi; const m = S.mastery[k] || { ok: 0, ng: 0 }; ok ? m.ok++ : m.ng++; S.mastery[k] = m; }
    const fb = $('#mnqFb', el);
    const stepsHtml = q.html ? `<div>${q.steps[0]}</div>` : `<ol>${q.steps.map(s => `<li>${tex(s)}</li>`).join('')}</ol>`;
    const correctT = (q.choices.find(c => c.ok) || {}).t || '';
    if (ok) {
      b.combo++; b.right++; S.stats.correct++; S.stats.bestCombo = Math.max(S.stats.bestCombo, b.combo);
      const crit = secs < 20 && !b.usedHint;
      let dmg = Math.round((22 + b.combo * 4) * (crit ? 1.5 : 1) * (q.numMode ? 1.5 : 1) * (b.usedHint ? .6 : 1));
      b.gainedXp += 12 + (q.numMode ? 6 : 0); b.gainedGold += 3;
      attack('hero', dmg, crit);
      fb.innerHTML = `<div class="mnq-fb ok"><h4>✅ Chính xác! ${crit ? '⚡ Chí mạng!' : ''} −${dmg} HP quái</h4>
        <details ${q.html ? '' : 'open'}><summary style="cursor:pointer;font-weight:700">Xem lời giải từng bước</summary>${stepsHtml}</details>
        ${q.tip ? `<div class="tip">🧠 Bản chất: ${q.html ? esc(q.tip) : tex(q.tip)}</div>` : ''}
        <div style="margin-top:10px"><button class="mnq-btn primary" id="mnqNext">Tiếp tục ➜</button></div></div>`;
      if (b.combo >= 5) giveBadge('combo5'); if (b.combo >= 10) giveBadge('combo10');
    } else {
      b.combo = 0; b.wrong++; S.stats.wrong++;
      const dmg = b.boss ? 26 : 18;
      attack('mon', dmg, false);
      const why = idx != null && q.choices[idx].why ? q.choices[idx].why : (q.numMode ? `Đáp số đúng là $${String(q.num).replace('.', '{,}')}$.` : '');
      fb.innerHTML = `<div class="mnq-fb bad"><h4>❌ Chưa đúng – quái phản đòn −${dmg} HP</h4>
        ${why ? `<div class="why"><b>Vì sao sai?</b> ${q.html ? esc(why) : tex(why)}</div>` : ''}
        <div><b>Đáp án đúng:</b> ${q.html ? correctT : tex(correctT)}</div>
        <div style="margin-top:6px"><b>Lời giải:</b>${stepsHtml}</div>
        ${q.tip ? `<div class="tip">🧠 Ghi nhớ: ${q.html ? esc(q.tip) : tex(q.tip)}</div>` : ''}
        <div style="margin-top:10px"><button class="mnq-btn primary" id="mnqNext">Đã hiểu, chiến tiếp ➜</button></div></div>`;
      S.wrongBook.unshift({ z: z.id, zn: z.name, html: !!q.html, stem: q.stem, ans: correctT, why, steps: q.steps, tip: q.tip || '', t: Date.now() });
      S.wrongBook = S.wrongBook.slice(0, 40);
    }
    if (q.html) texDom(fb);
    save();
    $('#mnqNext', el).onclick = afterTurn;
    $('#mnqNext', el).focus();
  }
  function afterTurn() {
    const b = battle;
    if (b.hp <= 0) return defeat();
    if (b.mon.hp <= 0) {
      S.stats.kills++; b.gainedXp += b.boss ? 80 : 25; b.gainedGold += b.boss ? 60 : 12;
      b.wave++;
      if (b.wave >= b.waves) return victory();
      spawn(); drawMon(); updateBars();
    }
    nextQuestion();
  }
  function center(elm) { const a = $('#mnqArena', el).getBoundingClientRect(), r = elm.getBoundingClientRect(); return [r.left - a.left + r.width / 2, r.top - a.top + r.height / 2]; }
  // Chuỗi hoạt ảnh (chỉ hình ảnh). Máu đã trừ NGAY ở dòng đầu như bản cũ → luật chơi không đổi.
  //  Đúng: lấy đà → tụ lực → lướt → phóng công thức → va chạm → số sát thương → (chí mạng: rung + phóng to).
  //  Sai : quái lấy đà → cảnh báo → lao tới + phóng → học giả trúng đòn → số sát thương → thanh máu.
  function attack(who, dmg, crit) {
    const b = battle, arena = $('#mnqArena', el), hero = $('#mnqHero', el), mon = $('#mnqMon', el);
    const from = who === 'hero' ? hero : mon, to = who === 'hero' ? mon : hero;
    if (who === 'hero') b.mon.hp -= dmg; else b.hp -= dmg; // trừ máu ngay (hiệu ứng chạy sau)
    const alive = () => arena && document.body.contains(arena) && el && !el.hidden;
    const rigF = from && from.querySelector('.rig'), rigT = to && to.querySelector('.rig');
    const dir = who === 'hero' ? 1 : -1;
    (async () => {
      if (!FX.reduce) {
        // 1) lấy đà
        await anim(rigF, [{ transform: 'none' }, { transform: `translateX(${-10 * dir}px) rotate(${-6 * dir}deg) scale(1.02)` }], { duration: who === 'hero' ? 120 : 200, easing: 'cubic-bezier(.3,0,.2,1)', fill: 'forwards' });
        if (!alive()) return;
        // 2) tụ lực / cảnh báo
        if (who === 'hero') {
          from.classList.add('charging');
          await sleep(150);
          from.classList.remove('charging');
        } else {
          const w = document.createElement('div'); w.className = 'mnq-warn';
          const [hx] = center(hero); w.style.left = (hx - 50) + 'px'; arena.appendChild(w);
          await sleep(260); w.remove();
        }
        if (!alive()) return;
        // 3) lướt tới
        anim(rigF, [{ transform: `translateX(${-10 * dir}px) rotate(${-6 * dir}deg)` }, { transform: `translateX(${26 * dir}px) rotate(${4 * dir}deg)` }, { transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.2,.9,.3,1)' });
        await sleep(90);
      }
      if (!alive()) return;
      // 4) phóng
      const [x1, y1] = center(from), [x2, y2] = center(to);
      const p = document.createElement('div'); p.className = 'mnq-proj' + (who === 'hero' ? '' : ' enemy') + (crit ? ' crit' : '');
      p.textContent = who === 'hero' ? ['∑', 'π', '∫', '√', 'Δ', '∞'][Math.floor(Math.random() * 6)] : '✖';
      p.style.left = (x1 - 19) + 'px'; p.style.top = (y1 - 19) + 'px'; arena.appendChild(p);
      await anim(p, [{ transform: 'translate(0,0) scale(.5)' }, { transform: `translate(${(x2 - x1) / 2}px, ${-46 - Math.abs(x2 - x1) * .04}px) scale(1.15) rotate(200deg)` }, { transform: `translate(${x2 - x1}px, ${y2 - y1}px) scale(1) rotate(360deg)` }], { duration: FX.reduce ? 0 : 360, easing: 'cubic-bezier(.45,0,.55,1)' });
      p.remove();
      if (!alive()) return;
      // 5) va chạm
      if (who === 'hero') sfx.hit(); else { sfx.hurt(); const fl = document.createElement('div'); fl.className = 'mnq-flash'; arena.appendChild(fl); setTimeout(() => fl.remove(), 520); }
      if (!FX.reduce && (crit || who !== 'hero')) { arena.classList.remove('mnq-shake'); void arena.offsetWidth; arena.classList.add('mnq-shake'); }
      if (!FX.reduce && crit) { arena.classList.remove('mnq-critzoom'); void arena.offsetWidth; arena.classList.add('mnq-critzoom'); }
      const ring = document.createElement('div'); ring.className = 'mnq-ring' + (who === 'hero' ? '' : ' enemy'); ring.style.left = (x2 - 40) + 'px'; ring.style.top = (y2 - 40) + 'px'; arena.appendChild(ring); setTimeout(() => ring.remove(), 600);
      to.classList.remove('hit'); void to.offsetWidth; to.classList.add('hit');
      anim(rigT, [{ transform: 'none' }, { transform: `translateX(${14 * dir}px) rotate(${8 * dir}deg)` }, { transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.2,.8,.3,1)' });
      // 6) số sát thương
      const d = document.createElement('div'); d.className = 'mnq-dmg' + (crit ? ' crit' : '') + (who === 'hero' ? '' : ' enemy');
      d.innerHTML = (crit ? '<small>CHÍ MẠNG</small>' : '') + '−' + dmg; d.style.left = (x2 - 34) + 'px'; d.style.top = (y2 - 74) + 'px'; arena.appendChild(d); setTimeout(() => d.remove(), 1100);
      burst(arena, x2, y2, who === 'hero' ? b.zone.color : '#f43f5e', crit ? 22 : 14);
      // 7) thanh máu
      updateBars();
      if (b.mon.hp <= 0 && who === 'hero') { mon.classList.add('die'); burst(arena, x2, y2, '#e2e8f0', 18); }
      if (b.hp <= 0 && who !== 'hero') hero.classList.add('down');
    })().catch(() => { try { updateBars(); } catch (e) {} });
  }
  function burst(arena, x, y, color, n) {
    const want = FX.reduce ? 0 : (n || 16);
    const count = Math.max(0, Math.min(want, FX.maxParts - FX.parts));
    for (let i = 0; i < count; i++) {
      const s = document.createElement('div'); s.className = 'mnq-part'; s.style.background = i % 3 ? color : '#fde68a';
      s.style.left = x + 'px'; s.style.top = y + 'px'; arena.appendChild(s); FX.parts++;
      const a = Math.random() * Math.PI * 2, r = rnd(30, 86);
      let gone = false;
      const done = () => { if (gone) return; gone = true; s.remove(); FX.parts = Math.max(0, FX.parts - 1); };
      setTimeout(done, 900); // dọn nút kể cả khi hoạt ảnh không chạy
      try {
        s.animate([{ transform: 'translate(0,0) scale(1)', opacity: 1 }, { transform: `translate(${Math.cos(a) * r}px, ${Math.sin(a) * r * .7 - 10}px) scale(0)`, opacity: 0 }], { duration: rnd(420, 760), easing: 'cubic-bezier(.2,.8,.4,1)' }).onfinish = done;
      } catch (e) { done(); }
    }
  }
  function gainXp(x) {
    S.xp += x; let up = false;
    while (S.xp >= xpNeed(S.level)) { S.xp -= xpNeed(S.level); S.level++; up = true; S.items.hint++; }
    if (up) {
      sfx.lv(); toast(`🎉 LÊN CẤP ${S.level}! +1 💡, máu tối đa tăng`);
      const h = el && $('#mnqHero', el); if (h) { h.classList.remove('lvup'); void h.offsetWidth; h.classList.add('lvup'); }
    }
    if (S.level >= 5) giveBadge('lv5');
  }
  function victory() {
    const b = battle, z = b.zone; b.over = true; sfx.win();
    const hh = $('#mnqHero', el); if (hh) hh.classList.add('cheer');
    const ratio = b.hp / b.max, stars = ratio >= .7 ? 3 : ratio >= .4 ? 2 : 1;
    const st = Object.assign({ stars: 0 }, S.zones[z.id]); st.cleared = true; st.stars = Math.max(st.stars || 0, stars); if (b.boss) { st.boss = true; S.stats.bosses++; giveBadge('boss1'); }
    S.zones[z.id] = st; S.gold += b.gainedGold; if (b.wrong === 0) giveBadge('perfect'); giveBadge('first');
    gainXp(b.gainedXp); save(); top();
    if (D().ZONES.filter(x => x.subj === z.subj).every(x => (S.zones[x.id] || {}).boss)) giveBadge(z.subj === 'math' ? 'mathMaster' : 'physMaster');
    modal(`<div class="big">${b.boss ? '👑' : '🏆'}</div><h2>${b.boss ? 'HẠ GỤC BOSS!' : 'CHIẾN THẮNG!'}</h2>
      <div style="font-size:26px;color:#fde047">${'★'.repeat(stars)}<span style="opacity:.25">${'★'.repeat(3 - stars)}</span></div>
      <div class="rw"><span class="mnq-pill">+${b.gainedXp} XP</span><span class="mnq-pill">+${b.gainedGold} 🪙</span><span class="mnq-pill">✅ ${b.right} • ❌ ${b.wrong}</span></div>
      ${b.wrong ? '<p style="color:#cbd5e1;font-size:13px">Các câu sai đã được lưu vào 📕 Sổ lỗi sai để ôn lại.</p>' : '<p style="color:#86efac">Hoàn hảo – không sai câu nào!</p>'}
      <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap"><button class="mnq-btn primary" data-m="again">⚔️ Đánh tiếp</button>${!b.boss ? '<button class="mnq-btn gold" data-m="boss">👑 Thách đấu Boss</button>' : ''}<button class="mnq-btn" data-m="map">🗺️ Bản đồ</button></div>`, a => {
      if (a === 'again') startBattle(z.id, b.boss); else if (a === 'boss') startBattle(z.id, true); else show('map');
    });
    confetti();
  }
  function defeat() {
    const b = battle, z = b.zone; b.over = true; gainXp(Math.round(b.gainedXp / 2)); save(); top();
    modal(`<div class="big">💫</div><h2>Thua rồi… nhưng em đã học thêm!</h2>
      <p style="color:#cbd5e1">Nhận ${Math.round(b.gainedXp / 2)} XP. Hãy đọc lại Bí kíp và xem Sổ lỗi sai trước khi phục thù.</p>
      <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap"><button class="mnq-btn primary" data-m="lesson">📖 Ôn bí kíp</button><button class="mnq-btn" data-m="book">📕 Sổ lỗi sai</button><button class="mnq-btn" data-m="again">🔁 Phục thù</button></div>`, a => {
      if (a === 'lesson') show('lesson', z.id); else if (a === 'book') show('book'); else startBattle(z.id, b.boss);
    });
  }
  function modal(html, cb) {
    const m = document.createElement('div'); m.className = 'mnq-modal'; m.innerHTML = `<div class="mnq-card">${html}</div>`;
    el.appendChild(m);
    m.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { m.remove(); cb(b.dataset.m); });
  }
  function confetti() {
    const cols = ['#f472b6', '#a78bfa', '#22d3ee', '#fde047', '#4ade80'];
    if (FX.reduce) return;
    for (let i = 0; i < (FX.lite ? 26 : 60); i++) {
      const c = document.createElement('div'); c.className = 'mnq-part'; c.style.cssText = `left:${rnd(10, 90)}%;top:-10px;width:${rnd(6, 10)}px;height:${rnd(8, 14)}px;border-radius:2px;background:${cols[i % 5]};position:fixed;z-index:9999`;
      el.appendChild(c);
      c.animate([{ transform: 'translateY(0) rotate(0)' }, { transform: `translate(${rnd(-120, 120)}px, ${innerHeight + 40}px) rotate(${rnd(300, 900)}deg)` }], { duration: rnd(1600, 2800), easing: 'cubic-bezier(.3,.2,.6,1)' }).onfinish = () => c.remove();
      setTimeout(() => c.remove(), 3000);
    }
  }

  // ---------- sổ lỗi / cửa hàng / thành tích ----------
  function renderBook() {
    body().innerHTML = `<div class="mnq-panel"><h2>📕 Sổ lỗi sai (${S.wrongBook.length})</h2>
      <p style="color:#cbd5e1;font-size:13px;margin-top:0">Đọc lại vì sao sai + lời giải. Những dạng em hay sai sẽ tự động xuất hiện nhiều hơn khi săn quái.</p>
      ${S.wrongBook.length ? `<button class="mnq-btn" id="mnqClr">🧹 Xóa sổ</button>` : '<p>Chưa có lỗi nào – tuyệt vời! ⚔️</p>'}
      <ul class="mnq-book">${S.wrongBook.map(w => `<li><div style="font-size:12px;color:#64748b;font-weight:700">${esc(w.zn)} • ${new Date(w.t).toLocaleString('vi-VN')}</div>
        <div style="margin:4px 0;font-weight:600">${w.html ? w.stem.replace(/src="(?:\.\.\/)?images\//g, 'src="' + imgPrefix()) : tex(w.stem)}</div>
        <div><b>Đáp án:</b> ${w.html ? w.ans : tex(w.ans)}</div>${w.why ? `<div style="color:#be123c"><b>Lỗi của em:</b> ${w.html ? esc(w.why) : tex(w.why)}</div>` : ''}
        <details><summary style="cursor:pointer;font-weight:700">Lời giải</summary>${w.html ? w.steps[0] : '<ol>' + w.steps.map(s => `<li>${tex(s)}</li>`).join('') + '</ol>'}</details></li>`).join('')}</ul></div>`;
    texDom(body());
    const c = $('#mnqClr', el); if (c) c.onclick = () => { if (confirm('Xóa toàn bộ Sổ lỗi sai?')) { S.wrongBook = []; save(); show('book'); } };
  }
  function renderShop() {
    const items = [['hint', '💡', 'Bùa Gợi Ý', 'Loại 2 đáp án sai + hiện mẹo bản chất', 25], ['heal', '🧪', 'Bình Hồi Máu', 'Hồi 40 HP giữa trận', 30]];
    body().innerHTML = `<div class="mnq-panel"><h2>🛒 Cửa hàng</h2><p style="color:#cbd5e1;margin-top:0">Kiếm 🪙 bằng cách trả lời đúng và hạ quái.</p>
      <div class="mnq-shop">${items.map(it => `<div class="mnq-item"><div class="em">${it[1]}</div><b>${it[2]}</b><div style="font-size:12.5px;color:#cbd5e1;margin:4px 0 10px">${it[3]}</div>
      <button class="mnq-btn gold" data-buy="${it[0]}" data-p="${it[4]}" ${S.gold < it[4] ? 'disabled' : ''}>Mua – ${it[4]} 🪙</button> <span class="mnq-pill">Có: ${S.items[it[0]]}</span></div>`).join('')}</div></div>`;
    body().querySelectorAll('[data-buy]').forEach(b => b.onclick = () => { const p = +b.dataset.p; if (S.gold < p) return; S.gold -= p; S.items[b.dataset.buy]++; save(); beep(1200, .1, 'triangle'); show('shop'); });
  }
  const BADGES = { first: ['🥇', 'Trận đầu tiên', 'Thắng 1 trận'], boss1: ['👑', 'Diệt Boss', 'Hạ gục 1 Boss'], perfect: ['💎', 'Hoàn hảo', 'Thắng trận không sai câu nào'],
    combo5: ['🔥', 'Combo x5', '5 câu đúng liên tiếp'], combo10: ['☄️', 'Combo x10', '10 câu đúng liên tiếp'], lv5: ['⭐', 'Cấp 5', 'Đạt cấp 5'],
    scholar: ['📚', 'Học giả', 'Đọc bí kíp 4 vùng đất'], streak3: ['📅', 'Chăm chỉ', 'Luyện 3 ngày liên tiếp'],
    mathMaster: ['📐', 'Bậc thầy Toán', 'Hạ mọi Boss Toán'], physMaster: ['⚡', 'Bậc thầy Lý', 'Hạ mọi Boss Vật lí'] };
  function giveBadge(k) { if (S.badges.indexOf(k) >= 0) return; S.badges.push(k); save(); if (el && !el.hidden) setTimeout(() => toast(`🏅 Thành tích mới: ${BADGES[k][1]}`), 600); }
  function renderBadges() {
    const st = S.stats, acc = st.correct + st.wrong ? Math.round(st.correct / (st.correct + st.wrong) * 100) : 0;
    body().innerHTML = `<div class="mnq-panel"><h2>🏅 Thành tích</h2>
      <div class="rw" style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px"><span class="mnq-pill">✅ ${st.correct} đúng</span><span class="mnq-pill">❌ ${st.wrong} sai</span><span class="mnq-pill">🎯 ${acc}% chính xác</span><span class="mnq-pill">👾 ${st.kills} quái</span><span class="mnq-pill">👑 ${st.bosses} boss</span><span class="mnq-pill">🔥 combo ${st.bestCombo}</span></div>
      <div class="mnq-badges">${Object.keys(BADGES).map(k => `<div class="mnq-badge ${S.badges.indexOf(k) >= 0 ? 'on' : 'off'}">${BADGES[k][0]} <b>${BADGES[k][1]}</b><div style="font-size:11.5px;color:#cbd5e1">${BADGES[k][2]}</div></div>`).join('')}</div>
      <h2 style="margin-top:18px">📈 Thành thạo theo dạng bài</h2>
      ${D().ZONES.map(z => `<div style="margin:6px 0"><b>${z.emoji} ${z.name}</b>: ${zoneMastery(z)}%</div>`).join('')}
      <p style="color:#94a3b8;font-size:12px">Dữ liệu lưu trên trình duyệt này.</p></div>`;
  }

  // ---------- mở / đóng ----------
  function open(opts) {
    ensure(); S = load(); el.hidden = false; document.body.style.overflow = 'hidden';
    if (opts && opts.subj) subj = opts.subj;
    show('map');
  }
  function close() { if (!el) return; el.hidden = true; battle = null; document.body.style.overflow = ''; try { if (location.hash === '#quest') history.replaceState(null, '', location.pathname + location.search); } catch (e) {} }
  root.MNQuest = { open, close };
  document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('btnQuest');
    // Ẩn khi MathNote được nhúng làm giấy nháp trong phòng thi (tránh lộ câu hỏi/lời giải của đề)
    let embedded = false; try { embedded = window.self !== window.top; } catch (e) { embedded = true; }
    if (btn) { if (embedded) btn.style.display = 'none'; else btn.onclick = () => open(); }
    if (embedded) return;
    if (/^#quest/.test(location.hash)) open({ subj: /phys/.test(location.hash) ? 'phys' : 'math' });
  });
})(window);
