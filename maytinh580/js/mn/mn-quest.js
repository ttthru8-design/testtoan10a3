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

  // ---------- ngôn ngữ, hình ảnh, biểu tượng ----------
  const L = (vi, en) => { const E = root.EduLang; return E && E.mode === 'en' ? en : vi; };
  const SRC = (document.currentScript && document.currentScript.src) || '';
  const ART = SRC ? SRC.replace(/js\/mn\/[^/]*$/, 'art/arena/') : 'maytinh580/art/arena/';
  const ICON = {
    close: '<path d="M6 6l12 12M18 6L6 18"/>', back: '<path d="M14.5 5.5L8 12l6.5 6.5"/>', next: '<path d="M9.5 5.5L16 12l-6.5 6.5"/>',
    land: '<path d="M3 19l6-11 4 7 2.5-4L21 19z"/><circle cx="17" cy="6" r="1.8"/>', map: '<path d="M3.5 6.5l5.5-2 6 2 5.5-2v13l-5.5 2-6-2-5.5 2zM9 4.5v13M15 6.5v13"/>',
    book: '<path d="M5 4.5h11.5a2 2 0 012 2V20H7a2 2 0 01-2-2zM5 17.8A2 2 0 017 16h11.5M9 8.5h5.5"/>', medal: '<circle cx="12" cy="14.5" r="5.2"/><path d="M8.6 10.4L5.5 4h4l2.5 5 2.5-5h4l-3.1 6.4M12 12.3l.8 1.5 1.7.2-1.2 1.2.3 1.7-1.6-.8-1.6.8.3-1.7-1.2-1.2 1.7-.2z"/>',
    shop: '<path d="M5 9h14l-1.2 10.5H6.200zM8.500 9V7.500a3.500 3.500 0 017 0V9"/>', flame: '<path d="M12 3.500c.6 3.200 4.800 5 4.800 9.700a4.800 4.800 0 01-9.600 0c0-2 .9-3.200 1.900-4.200.2 1.300.8 2 1.600 2.300C10.400 8.600 10.700 5.800 12 3.500z"/>',
    coin: '<circle cx="12" cy="12" r="7.500"/><path d="M9.500 8.500v7M14.500 8.500v7M9.500 12h5"/>', hint: '<path d="M12 3.500l1.900 6.600 6.600 1.900-6.600 1.900L12 20.500l-1.900-6.600L3.500 12l6.600-1.900z"/>', heal: '<path d="M10 3.500h4M10.500 3.500v5L6 16.500a2.700 2.700 0 002.400 4h7.200a2.700 2.700 0 002.400-4l-4.500-8v-5M7.800 14h8.400"/>',
    sword: '<path d="M20 4l-9.500 9.500M20 4h-4L8.500 11.500M20 4v4l-7.500 7.500M6 11l7 7M8.500 15.500L4 20"/>', crown: '<path d="M4 18h16M4.500 15L3.500 7l5 3.500L12 5l3.500 5.500 5-3.500-1 8z"/>', lock: '<rect x="5.500" y="10.500" width="13" height="9" rx="2"/><path d="M8.500 10.500V8a3.500 3.500 0 017 0v2.500"/>',
    check: '<path d="M5 12.500l4.500 4.500L19 7.500"/>', star: '<path d="M12 4l2.400 5 5.600.8-4 3.900.9 5.500-4.900-2.600-4.900 2.600.9-5.500-4-3.900 5.600-.8z"/>', pen: '<path d="M4.500 19.500l1-4L16 5l3 3L8.500 18.500zM14 7l3 3"/>', run: '<path d="M13.500 5.500H6v13h7.500M10 12h10M16.500 8.500L20 12l-3.500 3.500"/>',
    gem: '<path d="M7 4.500h10l4 5-9 10.500L3 9.500zM3 9.500h18M9.500 9.500L12 20l2.500-10.500L12 4.500z"/>', comet: '<circle cx="8.500" cy="15.500" r="4"/><path d="M11.500 12.500L20 4M13 16l5-5M8 11l5-5"/>', day: '<rect x="4" y="5.500" width="16" height="14.500" rx="2"/><path d="M4 10h16M8.500 3.500v4M15.500 3.500v4M9 14.500l2 2 4-4"/>',
    math: '<path d="M4 19.500L12 4l8 15.500zM8 11.800a9 9 0 008 0M12 4v15.500"/>', phys: '<path d="M4 5h16M7 5v8.500M12 5v8.500M17 5l3 7.500"/><circle cx="7" cy="16" r="2.500"/><circle cx="12" cy="16" r="2.500"/><circle cx="21" cy="14.500" r="1.800"/>', redo: '<path d="M19 12a7 7 0 11-2-5M19 4v4.500h-4.500"/>', trash: '<path d="M5 7h14M9.500 7V4.500h5V7M7 7l.8 12.500h8.400L17 7"/>', target: '<circle cx="12" cy="12" r="7.500"/><circle cx="12" cy="12" r="3"/>', alert: '<path d="M12 4l9 15.500H3zM12 10v4.500M12 17v.3"/>'
  };
  const ic = n => `<svg class="aq-i" viewBox="0 0 24 24" aria-hidden="true">${ICON[n]}</svg>`;
  const stars = n => `<span class="aq-stars" role="img" aria-label="${n} ${L('trên 3 sao', 'of 3 stars')}">${[1, 2, 3].map(i => `<svg class="aq-i${i <= n ? ' on' : ''}" viewBox="0 0 24 24" aria-hidden="true">${ICON.star}</svg>`).join('')}</span>`;
  // Lời dẫn từng vùng: [tên tiếng Anh, chủ đề, chủ đề EN, quái EN, boss EN, màu nhấn, kí hiệu bay khi tấn công]
  const META = {
    'tap-hop': ['Forest of Statements & Sets', 'Phủ định, kéo theo, tập con và các phép toán tập hợp.', 'Negation, implication, subsets and set operations.', 'Set Slime', 'Quantifier Dragon ∀∃', '#8fe08a', '∩∪∈∅'],
    'bpt': ['Inequality Swamp', 'Nửa mặt phẳng, miền nghiệm và bài toán tối ưu.', 'Half-planes, solution regions and optimisation.', 'Region Crocodile', 'Kraken of the Optimum', '#6fe3d2', '≤≥xy'],
    'luong-giac': ['Trigonometry Tower', 'Giá trị lượng giác từ 0° đến 180°, góc phụ và góc bù.', 'Trig values from 0° to 180°, complementary and supplementary angles.', 'Sin–Cos Wraith', 'Mage of Supplements', '#c3a6ff', 'αβπθ'],
    'tam-giac': ['Triangle Canyon', 'Định lí côsin, định lí sin, diện tích và bán kính.', 'Cosine rule, sine rule, area and radii.', 'Cosine Golem', 'Titan of the Triangle', '#ffb06b', '△∠Rr'],
    'vecto': ['Vector Maze', 'Tọa độ, độ dài, trọng tâm và tích vô hướng.', 'Coordinates, length, centroid and dot product.', 'Stray Arrow', 'Knight of the Dot Product', '#8dbbff', '↗→·⊥'],
    'thong-ke': ['Valley of Statistics', 'Trung bình, trung vị, tứ phân vị và số gần đúng.', 'Mean, median, quartiles and rounding.', 'Data Goblin', 'Outlier Hydra', '#ff9cc6', 'xQσ∑'],
    'dong-hoc': ['Kinematics Speedway', 'Vận tốc, gia tốc, rơi tự do và ném ngang.', 'Velocity, acceleration, free fall and projectiles.', 'Ghost Racer', 'Free-Falling Meteor', '#ff9360', 'vats'],
    'newton': ['Fortress of Newton', 'Ba định luật, ma sát và tổng hợp lực.', 'The three laws, friction and adding forces.', 'Force Knight', 'King of the Three Laws', '#b9b4ff', 'Fmaμ']
  };
  // Tên ngắn cho các ý bí kíp chưa có tiêu đề in đậm trong dữ liệu
  const TIP = { 'bpt:1': ['Xác định miền nghiệm', 'Finding the region'], 'bpt:2': ['Bờ nét liền, nét đứt', 'Solid or dashed edge'], 'luong-giac:0': ['Nửa đường tròn đơn vị', 'Unit semicircle'], 'luong-giac:1': ['Dấu của sin, cos, tan', 'Signs of sin, cos, tan'], 'luong-giac:3': ['Hệ thức cơ bản', 'Basic identities'], 'tam-giac:3': ['Bài toán thực tế', 'Real-world problems'], 'vecto:0': ['Vectơ bằng nhau', 'Equal vectors'], 'thong-ke:2': ['Giá trị ngoại lệ', 'Outliers'], 'dong-hoc:2': ['Đọc đồ thị v–t', 'Reading v–t graphs'], 'dong-hoc:4': ['Đổi đơn vị', 'Unit conversion'] };
  const mt = z => META[z.id] || [z.name, '', '', z.monster, z.boss, z.color, '∑πΔ√'];
  const zName = z => L(z.name, mt(z)[0]), zTopic = z => L(mt(z)[1], mt(z)[2]), zMon = z => L(z.monster, mt(z)[3]), zBoss = z => L(z.boss, mt(z)[4]), zHue = z => mt(z)[5];
  const art = n => ART + n + '.webp?v=1';
  // Ảnh nhân vật; nếu tệp ảnh không tải được thì dùng lại hình vẽ vectơ cũ.
  function figure(name, cls, fallback) {
    const im = new Image(); im.src = art(name); im.alt = ''; im.className = cls || ''; im.decoding = 'async'; im.draggable = false;
    im.onerror = () => { const d = document.createElement('div'); d.className = (cls || '') + ' aq-fb'; d.innerHTML = fallback(); im.replaceWith(d); };
    return im;
  }

  // ---------- hình vectơ dự phòng (khi ảnh không tải được) ----------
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
  let el = null, view = 'map', subj = 'math', battle = null, cur = {}, lastFocus = null, tipAt = 0;
  function ensure() {
    if (el) return;
    el = document.createElement('div');
    el.className = 'mnq' + (FX.lite ? ' lite' : ''); el.hidden = true;
    el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Đấu trường Toán – Lý'); el.tabIndex = -1;
    el.innerHTML = `<div class="aq-bg" id="aqBg" aria-hidden="true"></div><div class="aq-veil" aria-hidden="true"></div>
      <header class="mnq-top" id="mnqTop"></header><main class="mnq-body" id="mnqBody"></main><nav class="aq-nav" id="aqNav"></nav>
      <canvas class="aq-fx" id="aqFx" aria-hidden="true"></canvas><div class="aq-toasts" id="aqToasts" role="status"></div>`;
    document.body.appendChild(el);
    // Tạm dừng mọi hoạt ảnh khi tab bị ẩn (tiết kiệm pin/CPU).
    document.addEventListener('visibilitychange', () => { if (el) el.classList.toggle('is-paused', document.hidden); });
    document.addEventListener('keydown', e => {
      if (el.hidden) return;
      const dlg = el.querySelector('.aq-ask, .mnq-modal');
      if (e.key === 'Tab') return trapTab(e, dlg || el);
      if (dlg) { if (e.key === 'Escape' && dlg.classList.contains('aq-ask')) dlg.querySelector('[data-no]').click(); return; }
      if (e.key === 'Escape') { if (view === 'battle') confirmLeave(); else if (view === 'map') close(); else show('map'); return; }
      const inField = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName);
      if (view === 'map' && !inField && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) { const zs = zonesOf(subj), i = zs.findIndex(z => z.id === cur[subj]); pickZone(zs[(i + (e.key === 'ArrowRight' ? 1 : zs.length - 1)) % zs.length].id, true); e.preventDefault(); }
      if (view === 'battle' && battle && !battle.locked && /^[1-4a-dA-D]$/.test(e.key) && document.activeElement.tagName !== 'INPUT') {
        const idx = '1234'.indexOf(e.key) >= 0 ? '1234'.indexOf(e.key) : 'abcd'.indexOf(e.key.toLowerCase());
        const b = el.querySelectorAll('.mnq-c')[idx]; if (b && !b.disabled) b.click();
      }
    });
    bindParallax(el);
    if (root.EduLang && root.EduLang.onChange) root.EduLang.onChange(() => { if (el && !el.hidden && view !== 'battle') show(view, cur[subj]); });
  }
  function trapTab(e, box) {
    const f = [...box.querySelectorAll('button:not([disabled]),input,a[href],summary')].filter(x => x.offsetParent !== null); if (!f.length) return;
    const a = document.activeElement, first = f[0], last = f[f.length - 1];
    if (!box.contains(a) || (e.shiftKey && a === first) || (!e.shiftKey && a === last)) { (e.shiftKey ? last : first).focus(); e.preventDefault(); }
  }
  const NAV = [['map', 'land', 'Vùng đất', 'Regions'], ['world', 'map', 'Bản đồ', 'World map'], ['book', 'book', 'Sổ lỗi sai', 'Mistakes'], ['badges', 'medal', 'Thành tích', 'Achievements'], ['shop', 'shop', 'Cửa hàng', 'Store']];
  let shown = null; // số liệu đang hiện trên thanh trên, để chỉ chạy số khi giá trị thật đổi
  function top() {
    const need = xpNeed(S.level), pct = Math.min(1, S.xp / need), fight = view === 'battle', was = shown || { gold: S.gold, hint: S.items.hint, heal: S.items.heal, pct, level: S.level };
    const res = (k, icon, n, tip) => `<span class="aq-res${was[k] !== undefined && was[k] !== n ? ' pop' : ''}" data-k="${k}" title="${tip}">${ic(icon)}<b>${n}</b><span class="aq-sr">${tip}</span></span>`;
    $('#mnqTop', el).innerHTML = `
      <button class="aq-x" ${fight ? 'id="mnqRun"' : 'data-close="1"'} aria-label="${fight ? L('Rút lui khỏi trận', 'Retreat from battle') : L('Đóng đấu trường', 'Close the arena')}">${ic(fight ? 'run' : 'close')}${fight ? `<span>${L('Rút lui', 'Retreat')}</span>` : ''}</button>
      <div class="mnq-lv"><span class="aq-ring" aria-hidden="true"><svg viewBox="0 0 44 44"><circle cx="22" cy="22" r="19"/><circle class="v" cx="22" cy="22" r="19" pathLength="1" style="stroke-dashoffset:${1 - was.pct}"/></svg><b>${S.level}</b></span>
        <span class="aq-lvt"><b>${L('Cấp', 'Level')} ${S.level}</b><small>${S.xp} / ${need} XP</small></span></div>
      <div class="aq-nav aq-at">${navHtml()}</div>
      <div class="aq-rs">${res('streak', 'flame', S.streak.count, L('Chuỗi ngày luyện tập', 'Day streak'))}${res('gold', 'coin', S.gold, L('Vàng', 'Gold'))}${res('hint', 'hint', S.items.hint, L('Bùa Gợi Ý', 'Hint charms'))}${res('heal', 'heal', S.items.heal, L('Bình Hồi Máu', 'Healing potions'))}</div>`;
    $('#aqNav', el).innerHTML = navHtml();
    el.querySelectorAll('[data-go]').forEach(b => b.onclick = () => { if (view === 'battle') return confirmLeave(b.dataset.go); show(b.dataset.go); });
    const c = $('[data-close]', el); if (c) c.onclick = close;
    const r = $('#mnqRun', el); if (r) r.onclick = () => confirmLeave();
    const v = $('.aq-ring .v', el); requestAnimationFrame(() => requestAnimationFrame(() => { v.style.strokeDashoffset = 1 - pct; }));
    shown = { gold: S.gold, hint: S.items.hint, heal: S.items.heal, pct, level: S.level };
  }
  const navHtml = () => NAV.map(n => `<button data-go="${n[0]}"${(view === n[0] || (view === 'lesson' && n[0] === 'map')) ? ' aria-current="page"' : ''}>${ic(n[1])}<span>${L(n[2], n[3])}</span>${n[0] === 'book' && S.wrongBook.length ? `<em>${S.wrongBook.length}</em>` : ''}</button>`).join('');
  // Hộp hỏi lại trong trò chơi (thay cho confirm của trình duyệt)
  function ask(title, text, yes, cb) {
    const from = document.activeElement, m = document.createElement('div'); m.className = 'aq-ask'; m.setAttribute('role', 'alertdialog'); m.setAttribute('aria-label', title);
    m.innerHTML = `<div class="aq-askc"><h3>${title}</h3><p>${text}</p><div><button class="mnq-btn" data-no>${L('Ở lại', 'Stay')}</button><button class="mnq-btn warn" data-yes>${yes}</button></div></div>`;
    el.appendChild(m); m.querySelector('[data-no]').focus();
    m.querySelector('[data-no]').onclick = () => { m.remove(); if (from && from.focus) from.focus(); };
    m.querySelector('[data-yes]').onclick = () => { m.remove(); cb(); };
  }
  function confirmLeave(to) {
    if (view !== 'battle') return;
    if (!battle || battle.over) return show(to || 'map');
    if (el.querySelector('.aq-ask')) return;
    ask(L('Rời trận đấu?', 'Leave this battle?'), L('Phần thưởng của trận này sẽ mất. Các câu sai vẫn nằm trong Sổ lỗi sai.', 'Rewards from this battle will be lost. Wrong answers stay in your notebook.'), L('Rời trận', 'Leave'), () => { battle = null; show(to || 'map'); });
  }
  function toast(msg, icon) { const t = document.createElement('div'); t.className = 'mnq-toast'; t.innerHTML = (icon ? ic(icon) : '') + `<span>${msg}</span>`; $('#aqToasts', el).appendChild(t); setTimeout(() => t.classList.add('out'), 2600); setTimeout(() => t.remove(), 2900); }
  const body = () => $('#mnqBody', el);
  function show(v, arg) {
    const first = !shown; view = v; el.dataset.view = v; el.dataset.subj = subj; top();
    ({ map: renderMap, world: renderWorld, lesson: renderLesson, battle: renderBattle, book: renderBook, shop: renderShop, badges: renderBadges })[v](arg);
    const b = body(); b.scrollTop = 0; b.onscroll = v === 'world' ? worldScroll : null; if (v === 'world') layoutWorld();
    if (!FX.reduce && v !== 'map' && b.animate && !first) b.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 260, easing: 'cubic-bezier(.16,1,.3,1)' });
  }

  function touchStreak() {
    const d = new Date(), k = d.toISOString().slice(0, 10), y = new Date(d - 864e5).toISOString().slice(0, 10);
    if (S.streak.day === k) return;
    S.streak.count = S.streak.day === y ? S.streak.count + 1 : 1; S.streak.day = k;
    if (S.streak.count >= 3) giveBadge('streak3');
    save();
  }

  // ---------- cảnh nền nhiều lớp: lớp xa và lớp gần cắt từ cùng một khung hình ----------
  let bgId = '';
  function setScene(z, dir) {
    el.style.setProperty('--zc', z.color); el.style.setProperty('--ac', zHue(z));
    if (bgId === z.id) return; bgId = z.id;
    const bg = $('#aqBg', el), s = document.createElement('div'); s.className = 'aq-sc';
    const layer = (n, c) => { const d = document.createElement('div'); d.className = 'aq-ly ' + c; const im = new Image(); im.alt = ''; im.decoding = 'async'; im.src = art(z.id + n); im.onerror = () => im.remove(); d.appendChild(im); s.appendChild(d); return [d, im]; };
    const a = layer('-xa', 'far'), b = layer('-gan', 'near'), old = [...bg.children];
    bg.appendChild(s);
    const ready = Promise.race([Promise.all([a[1], b[1]].map(i => i.decode ? i.decode().catch(() => {}) : 0)), sleep(1400)]);
    s.style.opacity = 0;
    ready.then(() => {
      s.style.opacity = '';
      if (!FX.reduce && s.animate) {
        const o = { duration: old.length ? 450 : 1100, easing: 'cubic-bezier(.16,1,.3,1)' }, x = (dir || 0);
        s.animate([{ opacity: 0 }, { opacity: 1 }], { duration: old.length ? 320 : 600, easing: 'ease-out' });
        a[1].animate([{ transform: `translateX(${x * 2}%) scale(${old.length ? 1.03 : 1.1})` }, { transform: 'none' }], o); // xa đi chậm
        b[1].animate([{ transform: `translateX(${x * 7}%) scale(${old.length ? 1.06 : 1.28})` }, { transform: 'none' }], o); // gần đi nhanh
      }
      setTimeout(() => old.forEach(n => n.remove()), 460);
    });
  }
  // Thị sai theo con trỏ (chỉ chuột/bút, không áp dụng cảm ứng hay giảm chuyển động).
  function bindParallax(box) {
    if (FX.reduce || FX.lite || !(root.matchMedia && root.matchMedia('(pointer: fine)').matches)) return;
    let raf = 0, px = 0, py = 0;
    box.addEventListener('pointermove', e => {
      px = (e.clientX / innerWidth - .5) * 2; py = (e.clientY / innerHeight - .5) * 2;
      if (!raf) raf = requestAnimationFrame(() => { raf = 0; const b = $('#aqBg', el); b.style.setProperty('--px', px.toFixed(3)); b.style.setProperty('--py', py.toFixed(3)); });
    });
  }

  // ---------- vùng đất ----------
  function zoneMastery(z) {
    let ok = 0, tot = 0;
    z.gens.forEach((g, i) => { const m = S.mastery[z.id + ':' + i]; if (m) { ok += m.ok; tot += m.ok + m.ng; } });
    return tot ? Math.round(ok / tot * 100) : 0;
  }
  const zonesOf = s => D().ZONES.filter(z => z.subj === s);
  const zoneById = id => D().ZONES.find(z => z.id === id);
  // Trạng thái lấy thẳng từ dữ liệu đã lưu; không có vùng nào bị khóa, chỉ Boss cần thắng một trận săn quái.
  function zState(z) {
    const st = S.zones[z.id] || {}, tried = z.gens.some((g, i) => S.mastery[z.id + ':' + i]);
    if (st.boss && zoneMastery(z) >= 80) return ['top', L('Thành thạo', 'Mastered'), 'crown'];
    if (st.boss) return ['done', L('Đã hạ Boss', 'Boss defeated'), 'check'];
    if (st.cleared) return ['boss', L('Boss đã mở', 'Boss unlocked'), 'crown'];
    if (st.read || tried) return ['going', L('Đang luyện', 'In progress'), 'sword'];
    return ['new', L('Chưa khám phá', 'Not explored'), 'land'];
  }
  const nextStep = z => { const st = S.zones[z.id] || {}; return !st.read && !st.cleared ? 'l' : !st.cleared ? 'b' : !st.boss ? 'boss' : 'b'; };
  function pickStart(s) { // vùng nên vào: vùng chưa xong đầu tiên
    const zs = zonesOf(s); return (zs.find(z => !(S.zones[z.id] || {}).boss) || zs[0]).id;
  }
  function renderMap(dir) {
    if (!cur[subj]) cur[subj] = pickStart(subj);
    const zs = zonesOf(subj), z = zoneById(cur[subj]), d = typeof dir === 'number' ? dir : 0;
    setScene(z, d);
    body().innerHTML = `<section class="aq-home">
      <div class="aq-sub" role="tablist" aria-label="${L('Chọn môn', 'Choose a subject')}">${[['math', 'math', 'Toán 10', 'Maths 10'], ['phys', 'phys', 'Vật lí 10', 'Physics 10']].map(t => `<button role="tab" data-s="${t[0]}" aria-selected="${subj === t[0]}">${ic(t[1])}<span><b>${L(t[2], t[3])}</b><small>${zonesOf(t[0]).length} ${L('vùng', 'regions')} · ${(n => n + ' ' + L('Boss đã hạ', n === 1 ? 'boss down' : 'bosses down'))(zonesOf(t[0]).filter(x => (S.zones[x.id] || {}).boss).length)}</small></span></button>`).join('')}</div>
      ${subjArt()}
      <div class="aq-info" id="aqInfo"></div><div class="aq-cast" id="aqCast" aria-hidden="true"></div>
      <div class="aq-strip" role="group" aria-label="${L('Chọn vùng đất', 'Choose a region')}"><div class="aq-track">${zs.map((x, i) => { const s = zState(x), m = zoneMastery(x);
        return `<button class="aq-z s-${s[0]}" data-z="${x.id}" aria-pressed="${x.id === z.id}" style="--ac:${zHue(x)};--i:${i}"><span class="aq-zi"><img src="${art(x.id + '-nho')}" alt="" loading="lazy" decoding="async"></span><span class="aq-zt"><b>${zName(x)}</b><small>${ic(s[2])}${s[1]}</small></span><span class="aq-zb"><i style="transform:scaleX(${m / 100})"></i></span></button>`; }).join('')}</div></div>
    </section>`;
    body().querySelectorAll('[data-s]').forEach(b => b.onclick = () => { if (subj === b.dataset.s) return; const to = b.dataset.s === 'phys' ? 1 : -1; subj = b.dataset.s; el.dataset.subj = subj; renderMap(to); const n = body().querySelector(`[data-s=${subj}]`); if (n) n.focus({ preventScroll: true }); });
    body().querySelectorAll('[data-z]').forEach(b => b.onclick = () => pickZone(b.dataset.z));
    drawInfo(z, d); centerStrip(false);
  }
  // Nét dựng riêng của từng môn: Toán là hình compa và thước, Vật lí là chuyển động và lực.
  function subjArt() {
    return subj === 'math'
      ? '<svg class="aq-geo" viewBox="0 0 600 600" aria-hidden="true"><circle pathLength="1" cx="300" cy="300" r="230"/><path pathLength="1" d="M300 70L499 415H101zM300 70V415M101 415L400 242M499 415L200 242"/><circle pathLength="1" cx="300" cy="300" r="115"/><path pathLength="1" d="M40 300H560M300 30V570"/></svg>'
      : '<svg class="aq-geo phys" viewBox="0 0 600 600" aria-hidden="true"><path pathLength="1" d="M40 90H560M40 90C220 92 400 210 520 520"/><path pathLength="1" d="M90 90v40m-6-10l6 12 6-12M210 108v86m-7-12l7 14 7-14M330 172v132m-8-14l8 16 8-16M440 300v170m-9-16l9 18 9-18"/><path pathLength="1" d="M60 560H560M60 548v24M185 548v24M310 548v24M435 548v24M560 548v24"/><circle pathLength="1" cx="90" cy="90" r="16"/><circle pathLength="1" cx="210" cy="108" r="16"/><circle pathLength="1" cx="330" cy="172" r="16"/><circle pathLength="1" cx="440" cy="300" r="16"/></svg>';
  }
  function pickZone(id, focus) {
    const zs = zonesOf(subj), a = zs.findIndex(z => z.id === cur[subj]), b = zs.findIndex(z => z.id === id); if (a === b) return;
    cur[subj] = id; const z = zoneById(id), d = b > a ? 1 : -1;
    body().querySelectorAll('[data-z]').forEach(x => x.setAttribute('aria-pressed', x.dataset.z === id));
    setScene(z, d); drawInfo(z, d); centerStrip(true);
    if (focus) { const n = body().querySelector(`[data-z="${id}"]`); if (n) n.focus({ preventScroll: true }); }
  }
  function centerStrip(smooth) { const s = body().querySelector('.aq-strip'), b = s && s.querySelector('[aria-pressed=true]'); if (b) s.scrollTo({ left: b.offsetLeft - (s.clientWidth - b.offsetWidth) / 2, behavior: smooth && !FX.reduce ? 'smooth' : 'auto' }); }
  function drawInfo(z, d) {
    const st = S.zones[z.id] || {}, s = zState(z), m = zoneMastery(z), nx = nextStep(z), zs = zonesOf(subj), box = $('#aqInfo', el), cast = $('#aqCast', el);
    const step = (k, attr, icon, t, sub, done, off) => `<li class="${nx === k ? 'on' : ''}${done ? ' done' : ''}"><button ${attr} ${off ? 'disabled' : ''}><span class="aq-n">${ic(done && nx !== k ? 'check' : off ? 'lock' : icon)}</span><span><b>${t}</b><small>${sub}</small></span>${nx === k ? ic('next') : ''}</button></li>`;
    box.innerHTML = `<p class="aq-st s-${s[0]}">${ic(s[2])}<span>${s[1]}</span><span>${L('Vùng', 'Region')} ${zs.indexOf(z) + 1} / ${zs.length}</span></p>
      <h2>${zName(z)}</h2><p class="aq-topic">${zTopic(z)}</p>
      <dl class="aq-figs"><div><dt>${L('Thành thạo', 'Mastery')}</dt><dd>${m}%</dd></div><div><dt>${L('Dạng bài', 'Question types')}</dt><dd>${z.gens.length}</dd></div><div><dt>${L('Thành tích trận', 'Best result')}</dt><dd>${stars(st.stars || 0)}</dd></div></dl>
      <ol class="aq-steps">${step('l', `data-l="${z.id}"`, 'book', L('Đọc bí kíp', 'Read the tips'), L(`${z.lesson.length} ý chính và một ví dụ mẫu`, `${z.lesson.length} key ideas and a worked example`), st.read)}
        ${step('b', `data-b="${z.id}"`, 'sword', L('Săn quái', 'Hunt monsters'), zMon(z) + L(' · 3 lượt', ' · 3 waves'), st.cleared)}
        ${step('boss', `data-boss="${z.id}"`, 'crown', L('Đấu Boss', 'Fight the boss'), st.cleared ? zBoss(z) + L(' · câu hỏi từ đề thật', ' · real exam questions') : L('Thắng một trận săn quái để mở', 'Win one hunt to unlock'), st.boss, !st.cleared)}</ol>
      <label class="aq-sw"><input type="checkbox" id="mnqHard" ${S.hardcore ? 'checked' : ''}><i></i><span>${L('Tự nhập đáp số', 'Type the answer yourself')}<small>${L('Sát thương ×1,5', 'Damage ×1.5')}</small></span></label>`;
    cast.className = 'aq-cast' + (st.cleared ? '' : ' veiled') + (nx === 'boss' ? ' hot-boss' : ''); cast.innerHTML = '';
    cast.append(figure('b-' + z.id, 'aq-boss', () => monsterSVG(z.color, true, 77)), figure('m-' + z.id, 'aq-mon', () => monsterSVG(z.color, false, 42)));
    $('#mnqHard', el).onchange = e => { S.hardcore = e.target.checked; save(); };
    const on = (q, f) => { const b = box.querySelector(q); if (b) b.onclick = f; return b; };
    on('[data-l]', () => show('lesson', z.id)); const h = on('[data-b]', () => startBattle(z.id, false)), bo = on('[data-boss]', () => startBattle(z.id, true));
    [[h, 'hot-mon'], [bo, 'hot-boss']].forEach(x => { ['pointerenter', 'focus'].forEach(t => x[0].addEventListener(t, () => { cast.classList.remove('hot-mon', 'hot-boss'); cast.classList.add(x[1]); })); });
    if (!FX.reduce && box.animate) {
      [...box.children].forEach((n, i) => n.animate([{ opacity: 0, transform: `translateX(${(d || 0) * 22}px) translateY(${d ? 0 : 16}px)` }, { opacity: 1, transform: 'none' }], { duration: 420, delay: (d ? 0 : 160) + i * 45, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' }));
      [...cast.children].forEach((n, i) => n.animate([{ opacity: 0, transform: `translateX(${(d || 1) * (60 + i * 50)}px)` }, { opacity: 1, transform: 'none' }], { duration: 450, delay: d ? 60 : 320, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' }));
    }
  }

  // ---------- bản đồ thế giới: đường đi tự vẽ theo cuộn ----------
  let W = null;
  function renderWorld() {
    W = null; const all = ['math', 'phys'].map(s => zonesOf(s)), tot = [].concat.apply([], all);
    const done = tot.filter(z => (S.zones[z.id] || {}).boss).length;
    body().innerHTML = `<section class="aq-world"><div class="aq-wh"><h2>${L('Bản đồ thế giới', 'World map')}</h2><p>${L('Cuộn để đi theo con đường qua các vùng đất.', 'Scroll to follow the road through the regions.')} <b>${done} / ${tot.length}</b> ${L('Boss đã hạ.', 'bosses defeated.')}</p></div>
      <div class="aq-road" id="aqRoad"><svg aria-hidden="true"><path class="ghost"/><path class="ink" pathLength="1"/></svg><span class="aq-rider" aria-hidden="true"><img src="${art('hero')}" alt=""></span>
      ${tot.map((z, i) => { const s = zState(z), st = S.zones[z.id] || {}, m = zoneMastery(z);
        return `<article class="aq-band s-${s[0]}${i % 2 ? ' r' : ''}" style="--ac:${zHue(z)}"><div class="aq-bi" aria-hidden="true"><img src="${art(z.id + '-vua')}" alt="" loading="lazy" decoding="async"></div>
          <span class="aq-node" aria-hidden="true">${ic(s[2])}</span>
          <div class="aq-bt">${i === 0 || tot[i - 1].subj !== z.subj ? `<p class="aq-realm">${ic(z.subj)}${z.subj === 'math' ? L('Lục địa Toán', 'Continent of Maths') : L('Lục địa Vật lí', 'Continent of Physics')}</p>` : ''}<h3>${zName(z)}</h3>
            <p class="aq-st s-${s[0]}"><span>${s[1]}</span>${stars(st.stars || 0)}</p><p class="aq-bm">${L('Thành thạo', 'Mastery')} <b>${m}%</b> · ${ic(st.boss ? 'check' : st.cleared ? 'crown' : 'lock')} ${zBoss(z)}</p>
            <button class="mnq-btn" data-w="${z.id}">${L('Vào vùng', 'Enter region')}</button></div></article>`; }).join('')}</div></section>`;
    body().querySelectorAll('[data-w]').forEach(b => b.onclick = () => { const z = zoneById(b.dataset.w); subj = z.subj; cur[subj] = z.id; show('map'); });
  }
  function layoutWorld() {
    const r = $('#aqRoad', el); if (!r || view !== 'world') return;
    const w = r.clientWidth, h = r.scrollHeight, pts = [...r.querySelectorAll('.aq-node')].map(n => { let x = n.offsetWidth / 2, y = n.offsetHeight / 2, e = n; while (e && e !== r) { x += e.offsetLeft; y += e.offsetTop; e = e.offsetParent; } return [x, y]; });
    let d = `M${w / 2} 0`, p = [w / 2, 0]; pts.forEach(q => { const k = (q[1] - p[1]) * .5; d += ` C${p[0]} ${p[1] + k} ${q[0]} ${q[1] - k} ${q[0]} ${q[1]}`; p = q; });
    const svg = r.querySelector('svg'); svg.setAttribute('viewBox', `0 0 ${w} ${h}`); svg.querySelectorAll('path').forEach(x => x.setAttribute('d', d));
    const ink = svg.querySelector('.ink'); W = { r, ink, rider: r.querySelector('.aq-rider'), len: ink.getTotalLength(), nodes: [...r.querySelectorAll('.aq-band')], ys: pts.map(q => q[1]), raf: 0 }; worldDraw();
  }
  function worldScroll() { if (W && !W.raf) W.raf = requestAnimationFrame(() => { if (!W) return; W.raf = 0; worldDraw(); }); }
  function worldDraw() {
    const b = body(), goal = b.scrollTop + b.clientHeight * .58 - W.r.offsetTop; let lo = 0, hi = W.len;
    for (let i = 0; i < 18; i++) { const m = (lo + hi) / 2; if (W.ink.getPointAtLength(m).y < goal) lo = m; else hi = m; } // y luôn tăng dọc đường đi
    const q = W.ink.getPointAtLength(lo); W.ink.style.strokeDashoffset = 1 - lo / W.len; W.rider.style.transform = `translate3d(${q.x}px, ${q.y}px, 0)`;
    W.nodes.forEach((n, i) => n.classList.toggle('reached', W.ys[i] <= goal + 60));
  }
  addEventListener('resize', () => { if (el && !el.hidden && view === 'world') layoutWorld(); });

  // ---------- bí kíp ----------
  function renderLesson(id) {
    const z = zoneById(id), n = z.lesson.length, mine = S.wrongBook.filter(w => w.z === id); subj = z.subj; cur[subj] = id; setScene(z, 0); tipAt = 0;
    const title = (l, i) => { const m = /^\s*<b>(.+?)<\/b>/.exec(l), t = TIP[id + ':' + i]; return t ? L(t[0], t[1]) : m ? tex(m[1]) : L('Ý chính ', 'Key idea ') + (i + 1); };
    const tabs = z.lesson.map(title).concat(mine.length ? [L('Lỗi của em', 'Your mistakes')] : []);
    body().innerHTML = `<section class="mnq-lesson aq-les"><aside><p class="aq-st">${ic('book')}<span>${L('Bí kíp', 'Tips')}</span></p><h2>${zName(z)}</h2>
        <ol role="tablist" aria-label="${L('Các bí kíp', 'Tips')}">${tabs.map((t, i) => `<li><button role="tab" data-t="${i}"><i>${i < n ? i + 1 : ic('alert')}</i><span>${t}</span></button></li>`).join('')}</ol></aside>
      <div class="aq-page"><div id="aqTips">${z.lesson.map((l, i) => `<article data-p="${i}" class="aq-tip${/Bẫy/.test(l) ? ' trap' : ''}">${/Bẫy/.test(l) ? `<p class="aq-trap">${ic('alert')}${L('Bẫy hay gặp', 'Common trap')}</p>` : ''}<p>${tex(l)}</p></article>`).join('')}
        ${mine.length ? `<article data-p="${n}"><p class="aq-lead">${L('Những câu em từng sai ở vùng này.', 'Questions you missed in this region.')}</p>${mine.slice(0, 5).map(wrongItem).join('')}</article>` : ''}</div><div id="aqEx"></div>
        <div class="aq-pg"><button class="mnq-btn" id="mnqBack">${ic('back')}<span>${L('Trước', 'Previous')}</span></button><span id="aqAt" aria-live="polite"></span><button class="mnq-btn" id="aqNext"><span>${L('Tiếp', 'Next')}</span>${ic('next')}</button><button class="mnq-btn primary" id="mnqGo">${ic('sword')}<span>${L('Vào trận', 'Start the hunt')}</span></button></div></div></section>`;
    const draw = () => {
      const ex = z.gens[Math.floor(Math.random() * z.gens.length)]();
      $('#aqEx', el).innerHTML = `<div class="aq-paper"><header><b>${L('Ví dụ mẫu', 'Worked example')}</b><button id="mnqMore">${ic('redo')}<span>${L('Ví dụ khác', 'Another example')}</span></button></header><div class="stem">${tex(ex.stem)}</div><ol>${ex.steps.map(s => `<li>${tex(s)}</li>`).join('')}</ol><p class="aq-ans"><b>${L('Đáp án', 'Answer')}:</b> ${tex((ex.choices.find(c => c.ok) || {}).t || '')}</p>${ex.tip ? `<p class="tip">${tex(ex.tip)}</p>` : ''}</div>`;
      $('#mnqMore', el).onclick = draw;
    };
    const go = (i, dir) => {
      tipAt = Math.max(0, Math.min(tabs.length - 1, i));
      body().querySelectorAll('[data-t]').forEach(b => b.setAttribute('aria-selected', +b.dataset.t === tipAt));
      body().querySelectorAll('[data-p]').forEach(p => { const on = +p.dataset.p === tipAt; p.hidden = !on; if (on && !FX.reduce && p.animate) p.animate([{ opacity: 0, transform: `translateX(${(dir || 1) * 24}px)` }, { opacity: 1, transform: 'none' }], { duration: 240, easing: 'cubic-bezier(.16,1,.3,1)' }); });
      $('#aqEx', el).hidden = tipAt >= n; $('#aqAt', el).textContent = `${tipAt + 1} / ${tabs.length}`; $('#aqNext', el).disabled = tipAt === tabs.length - 1; $('#mnqBack', el).disabled = tipAt === 0;
      const t = body().querySelector(`[data-t="${tipAt}"]`), o = t.closest('ol'); o.scrollTo({ left: t.offsetLeft - 40 });
    };
    draw(); texDom(body().querySelector(`[data-p="${n}"]`)); go(0);
    body().querySelectorAll('[data-t]').forEach(b => b.onclick = () => go(+b.dataset.t, +b.dataset.t < tipAt ? -1 : 1));
    $('#mnqBack', el).onclick = () => go(tipAt - 1, -1); $('#aqNext', el).onclick = () => go(tipAt + 1, 1); $('#mnqGo', el).onclick = () => startBattle(id, false);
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
    touchStreak(); subj = z.subj; cur[subj] = id;
    battle = { zone: z, boss, hp: maxHp(), max: maxHp(), combo: 0, wave: 0, waves: boss ? 1 : 3, mon: null, pool: boss ? examPool(z) : [], bossAsked: 0, over: false, gainedXp: 0, gainedGold: 0, right: 0, wrong: 0,
      dealt: 0, was: { level: S.level, xp: S.xp, mastery: zoneMastery(z), cleared: !!(S.zones[id] || {}).cleared, badges: S.badges.length } }; // chỉ để hiện ở màn kết quả
    spawn();
    show('battle');
  }
  function spawn() {
    const b = battle, z = b.zone;
    const hp = b.boss ? 170 + S.level * 8 : 55 + b.wave * 15 + S.level * 3;
    b.mon = { name: b.boss ? zBoss(z) : `${zMon(z)} ${['I', 'II', 'III'][b.wave] || ''}`, hp, max: hp, seed: Math.floor(Math.random() * 9999) + 1 };
  }
  function renderBattle() {
    const b = battle, z = b.zone;
    setScene(z, 0);
    const hp = (side, v) => `<div class="mnq-hp ${side}"><div class="nm"${side === 'mon' ? ' id="mnqMonName"' : ''}>${side === 'hero' ? L('Học giả', 'Scholar') + ' · ' + L('Cấp', 'Level') + ' ' + S.level : ''}</div><div class="bar" role="meter" aria-label="${side === 'hero' ? L('Máu của em', 'Your health') : L('Máu của quái', 'Monster health')}" aria-valuemin="0" id="${v}Bar"><u id="${v}Lag"></u><b id="${v}"></b></div><div class="hpv" id="${v}V"></div></div>`;
    body().innerHTML = `<section class="aq-fight${b.boss ? ' is-boss' : ''}">
      <div class="mnq-arena" id="mnqArena">
        ${hp('hero', 'mnqHeroHp')}<div class="aq-mid"><div class="aq-waves" id="aqWaves"></div><div class="mnq-combo" id="mnqCombo" aria-live="polite"></div></div>${hp('mon', 'mnqMonHp')}
        <div class="mnq-fighter hero" id="mnqHero"><span class="mnq-shadow"></span><div class="rig"></div></div>
        <div class="mnq-fighter mon ${b.boss ? 'boss' : ''}" id="mnqMon"></div>
      </div><div id="mnqQ"></div></section>`;
    $('#mnqHero .rig', el).appendChild(figure('hero', '', heroSVG));
    drawMon(); updateBars(); nextQuestion();
    const h = $('#mnqHero .rig', el); anim(h, [{ transform: 'translateX(-70px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 420, easing: 'cubic-bezier(.16,1,.3,1)' });
    if (!FX.reduce && !FX.lite) { const s = $('#aqBg', el).lastElementChild; if (s && s.animate) s.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.07)' }], { duration: 450, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'forwards' }); }
    if (b.boss) bossIntro(z);
  }
  // Màn chào Boss: dải chữ điện ảnh trong đấu trường, không che câu hỏi (câu hỏi nằm dưới đấu trường).
  function bossIntro(z) {
    const arena = $('#mnqArena', el); if (!arena || FX.reduce) return;
    const o = document.createElement('div'); o.className = 'mnq-bossintro'; o.setAttribute('aria-hidden', 'true');
    o.innerHTML = `<b>${esc(zBoss(z))}</b><small>${esc(zName(z))}</small>`;
    arena.appendChild(o);
    setTimeout(() => o.remove(), 1700);
  }
  function drawMon() {
    const b = battle, m = $('#mnqMon', el);
    m.className = 'mnq-fighter mon' + (b.boss ? ' boss' : '') + ' w' + b.wave;
    m.innerHTML = '<span class="mnq-shadow"></span><div class="rig"></div>';
    const rig = m.querySelector('.rig'); rig.appendChild(figure((b.boss ? 'b-' : 'm-') + b.zone.id, '', () => monsterSVG(b.zone.color, b.boss, b.mon.seed)));
    $('#mnqMonName', el).textContent = b.mon.name;
    $('#aqWaves', el).innerHTML = b.boss ? `${ic('crown')}<span>${L('Trận Boss', 'Boss battle')}</span>` : `<span>${L('Quái', 'Monster')} ${b.wave + 1} / ${b.waves}</span>${[0, 1, 2].map(i => `<i class="${i < b.wave ? 'x' : i === b.wave ? 'on' : ''}"></i>`).join('')}`;
    anim(rig, b.boss ? [{ transform: 'translateY(40px) scale(.82)', opacity: 0, filter: 'brightness(.1)' }, { transform: 'none', opacity: 1, filter: 'brightness(.25)', offset: .55 }, { transform: 'none', opacity: 1, filter: 'brightness(1)' }] : [{ transform: 'translateX(90px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: b.boss ? 1100 : 450, easing: 'cubic-bezier(.16,1,.3,1)' });
  }
  function updateBars() {
    const b = battle, h = $('#mnqHeroHp', el), m = $('#mnqMonHp', el);
    if (!h || !b) return;
    [[h, b.hp, b.max, 'mnqHeroHp'], [m, b.mon.hp, b.mon.max, 'mnqMonHp']].forEach(x => {
      const now = Math.max(0, Math.round(x[1])), r = Math.max(0, x[1] / x[2]); x[0].style.transform = `scaleX(${r})`; x[0].classList.toggle('low', r < .35);
      $('#' + x[3] + 'Lag', el).style.transform = `scaleX(${r})`; $('#' + x[3] + 'V', el).textContent = now + ' / ' + x[2]; const g = $('#' + x[3] + 'Bar', el); g.setAttribute('aria-valuemax', x[2]); g.setAttribute('aria-valuenow', now);
    });
    const c = $('#mnqCombo', el); c.textContent = b.combo >= 2 ? `${L('Liên tiếp', 'Streak')} ×${b.combo}` : ''; c.classList.remove('pop'); void c.offsetWidth; if (b.combo >= 2) c.classList.add('pop');
  }
  function renderQ() {
    const b = battle, q = b.q, box = $('#mnqQ', el);
    const stem = q.html ? q.stem : tex(q.stem);
    box.innerHTML = `<div class="mnq-q"><div class="aq-qa">
      <div class="meta"><span>${q.src ? esc(q.src) : esc(zTopic(b.zone))}</span><span class="aq-crit" id="mnqTimer"><span>${L('Chí mạng', 'Critical')}</span><i><b></b></i><span>20s</span></span></div>
      <div class="stem" id="mnqStem">${stem}</div>
      ${q.numMode ? `<form class="mnq-num" id="aqForm"><label for="mnqIn">${L('Đáp số của em', 'Your answer')}</label><div><input id="mnqIn" inputmode="decimal" placeholder="${L('Ví dụ: −2,5', 'For example: −2.5')}" autocomplete="off" aria-describedby="aqErr"><button class="mnq-btn primary" id="mnqSub" type="submit">${ic('sword')}<span>${L('Tấn công', 'Attack')}</span></button></div><p id="aqErr" role="alert"></p></form>`
        : `<div class="mnq-ch">${q.choices.map((c, i) => `<button class="mnq-c" data-i="${i}"><span class="L">${'ABCD'[i]}</span><span class="t">${q.html ? c.t : tex(c.t)}</span></button>`).join('')}</div>`}
      <div class="mnq-tools"><button class="mnq-btn" id="mnqHint" ${S.items.hint ? '' : 'disabled'}>${ic('hint')}<span>${L('Gợi ý', 'Hint')}</span><em>${S.items.hint}</em></button><button class="mnq-btn" id="mnqHeal" ${S.items.heal ? '' : 'disabled'}>${ic('heal')}<span>${L('Hồi máu', 'Heal')}</span><em>${S.items.heal}</em></button>${q.numMode ? '' : `<small class="aq-keys">${L('Phím 1 đến 4 để chọn', 'Press 1 to 4 to choose')}</small>`}</div></div>
      <div id="mnqFb" aria-live="polite"></div></div>`;
    if (q.html) texDom(box);
    box.querySelectorAll('.mnq-c').forEach(btn => btn.onclick = () => answer(+btn.dataset.i));
    if (q.numMode) { const inp = $('#mnqIn', el); inp.focus({ preventScroll: true }); inp.oninput = () => { $('#aqErr', el).textContent = ''; inp.removeAttribute('aria-invalid'); }; $('#aqForm', el).onsubmit = e => { e.preventDefault(); answerNum(); }; }
    $('#mnqHint', el).onclick = useHint; $('#mnqHeal', el).onclick = useHeal;
    anim(box.firstElementChild, [{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], { duration: 240, easing: 'cubic-bezier(.16,1,.3,1)' });
    if (body().scrollTop > 40) body().scrollTo({ top: 0, behavior: FX.reduce ? 'auto' : 'smooth' });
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
    $('#mnqHint', el).disabled = true; $('#mnqHint em', el).textContent = S.items.hint; $('#mnqTimer', el).classList.add('off');
  }
  function showFbTip() { const fb = $('#mnqFb', el); fb.innerHTML = `<div class="mnq-fb tipfb"><h4>${ic('hint')}${L('Gợi ý', 'Hint')}</h4><div>${b_tip()}</div></div>`; $('.mnq-q', el).classList.add('has-fb'); }
  function b_tip() { const q = battle.q; return q.html ? esc(q.tip || 'Đọc kĩ đề, loại trừ đáp án vô lí.') : tex(q.tip || ''); }
  function useHeal() {
    const b = battle; if (!b || b.over || b.hp <= 0) return; // hết máu là thua, không hồi được nữa
    if (!S.items.heal || b.hp >= b.max) { if (S.items.heal) toast(L('Máu đang đầy.', 'Health is already full.'), 'heal'); return; }
    S.items.heal--; b.hp = Math.min(b.max, b.hp + 40); save(); top(); updateBars(); beep(880, .2, 'triangle'); toast('+40 HP', 'heal');
    const c = mid($('#mnqHero', el)); spark(c[0], c[1], '#ff8fa3', 14, 'up');
    $('#mnqHeal', el).disabled = !S.items.heal; $('#mnqHeal em', el).textContent = S.items.heal;
  }
  function parseNum(s) { s = String(s).trim().replace(/\s/g, '').replace('−', '-').replace(',', '.'); if (!/^-?\d*\.?\d+$/.test(s)) return NaN; return parseFloat(s); }
  function answerNum() {
    const b = battle; if (b.locked) return;
    const inp = $('#mnqIn', el), v = parseNum(inp.value);
    if (isNaN(v)) { inp.setAttribute('aria-invalid', 'true'); $('#aqErr', el).textContent = L('Hãy nhập một số, ví dụ 4 hoặc −2,5.', 'Enter a number, for example 4 or −2.5.'); inp.focus(); return; }
    const tol = Math.max(0.011, Math.abs(b.q.num) * 0.005);
    inp.readOnly = true; $('#mnqSub', el).disabled = true;
    resolve(Math.abs(v - b.q.num) <= tol, null, inp.value.trim());
  }
  function answer(i) {
    const b = battle; if (b.locked) return;
    resolve(b.q.choices[i].ok, i);
  }
  function resolve(ok, idx, typed) {
    const b = battle, q = b.q, z = b.zone; b.locked = true;
    const secs = (Date.now() - b.t0) / 1000; let hit;
    const btns = el.querySelectorAll('.mnq-c');
    btns.forEach((btn, i) => { btn.disabled = true; if (q.choices[i].ok) btn.classList.add('ok'); if (i === idx && !ok) btn.classList.add('bad'); });
    if (q.gi >= 0) { const k = z.id + ':' + q.gi; const m = S.mastery[k] || { ok: 0, ng: 0 }; ok ? m.ok++ : m.ng++; S.mastery[k] = m; }
    const fb = $('#mnqFb', el);
    const stepsHtml = q.html ? `<div>${q.steps[0]}</div>` : `<ol>${q.steps.map(s => `<li>${tex(s)}</li>`).join('')}</ol>`;
    const correctT = (q.choices.find(c => c.ok) || {}).t || '';
    const tip = q.tip ? `<p class="tip">${q.html ? esc(q.tip) : tex(q.tip)}</p>` : '', go = t => `<button class="mnq-btn primary" id="mnqNext"><span>${t}</span>${ic('next')}</button>`;
    $('#mnqTimer', el).classList.add('off'); $('#mnqHint', el).disabled = true; $('.mnq-q', el).classList.add('has-fb');
    if (ok) {
      b.combo++; b.right++; S.stats.correct++; S.stats.bestCombo = Math.max(S.stats.bestCombo, b.combo);
      const crit = secs < 20 && !b.usedHint;
      let dmg = Math.round((22 + b.combo * 4) * (crit ? 1.5 : 1) * (q.numMode ? 1.5 : 1) * (b.usedHint ? .6 : 1));
      b.gainedXp += 12 + (q.numMode ? 6 : 0); b.gainedGold += 3; b.dealt += Math.min(dmg, Math.max(0, b.mon.hp));
      hit = attack('hero', dmg, crit);
      fb.innerHTML = `<div class="mnq-fb ok"><h4>${ic('check')}${crit ? L('Chí mạng!', 'Critical hit!') : L('Chính xác', 'Correct')}<span>−${dmg} HP</span></h4>
        ${tip}<details ${q.html ? '' : 'open'}><summary>${L('Lời giải từng bước', 'Step-by-step solution')}</summary>${stepsHtml}</details>${go(L('Tiếp tục', 'Continue'))}</div>`;
      if (b.combo >= 5) giveBadge('combo5'); if (b.combo >= 10) giveBadge('combo10');
    } else {
      b.combo = 0; b.wrong++; S.stats.wrong++;
      const dmg = b.boss ? 26 : 18;
      hit = attack('mon', dmg, false); if (b.hp <= 0) $('#mnqHeal', el).disabled = true;
      const why = idx != null && q.choices[idx].why ? q.choices[idx].why : (q.numMode ? `Đáp số đúng là $${String(q.num).replace('.', '{,}')}$.` : '');
      fb.innerHTML = `<div class="mnq-fb bad"><h4>${ic('close')}${L('Chưa đúng', 'Not quite')}<span>−${dmg} HP</span></h4>
        ${why ? `<p class="why"><b>${L('Vì sao sai?', 'Why?')}</b> ${q.html ? esc(why) : tex(why)}</p>` : ''}
        <p><b>${L('Đáp án đúng:', 'Correct answer:')}</b> ${q.html ? correctT : tex(correctT)}</p>
        <div class="aq-sol"><b>${L('Lời giải', 'Solution')}</b>${stepsHtml}</div>${tip}
        <p class="aq-saved">${ic('book')}${L('Đã lưu vào Sổ lỗi sai', 'Saved to your mistake notebook')}</p>${go(L('Đã hiểu, chiến tiếp', 'Got it, fight on'))}</div>`;
      S.wrongBook.unshift({ z: z.id, zn: z.name, html: !!q.html, stem: q.stem, ans: correctT, why, steps: q.steps, tip: q.tip || '', t: Date.now(), mine: idx != null ? q.choices[idx].t : (typed || '') });
      S.wrongBook = S.wrongBook.slice(0, 40);
    }
    if (q.html) texDom(fb);
    save();
    const nb = $('#mnqNext', el); nb.onclick = afterTurn; nb.focus({ preventScroll: true });
    anim(fb.firstElementChild, [{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }], { duration: 260, easing: 'cubic-bezier(.16,1,.3,1)' });
    Promise.resolve(hit).then(() => sleep(FX.reduce ? 0 : 420)).then(() => { if (battle === b && b.q === q && nb.isConnected && nb.getBoundingClientRect().bottom > innerHeight - 8) fb.scrollIntoView({ block: innerWidth < 1021 ? 'center' : 'nearest', behavior: FX.reduce ? 'auto' : 'smooth' }); }); // đòn đánh xong mới cuộn tới lời giải
  }
  function afterTurn() {
    const b = battle;
    if (!b || b.over) return;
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
  const mid = e => { const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
  // Chuỗi hoạt ảnh (chỉ hình ảnh). Máu đã trừ NGAY ở dòng đầu như bản cũ → luật chơi không đổi.
  //  Đúng: gậy tụ sáng → phóng kí hiệu của vùng → va chạm → số sát thương → thanh máu.
  //  Sai : quái lấy đà → lao tới → học giả trúng đòn → số sát thương → thanh máu.
  function attack(who, dmg, crit) {
    const b = battle, arena = $('#mnqArena', el), hero = $('#mnqHero', el), mon = $('#mnqMon', el), hue = zHue(b.zone);
    const from = who === 'hero' ? hero : mon, to = who === 'hero' ? mon : hero;
    if (who === 'hero') b.mon.hp -= dmg; else b.hp -= dmg; // trừ máu ngay (hiệu ứng chạy sau)
    const alive = () => arena && document.body.contains(arena) && el && !el.hidden;
    const rigF = from.querySelector('.rig'), rigT = to.querySelector('.rig'), dir = who === 'hero' ? 1 : -1;
    return (async () => {
      const gap = Math.abs(center(to)[0] - center(from)[0]);
      if (!FX.reduce) {
        if (who === 'hero') { // tụ lực: đầu gậy sáng dần
          const g = document.createElement('div'); g.className = 'aq-charge'; from.appendChild(g); setTimeout(() => g.remove(), 420);
          await anim(rigF, [{ transform: 'none' }, { transform: 'translateX(-10px) rotate(-5deg)' }], { duration: 170, easing: 'cubic-bezier(.3,0,.2,1)', fill: 'forwards' });
          if (!alive()) return;
          anim(rigF, [{ transform: 'translateX(-10px) rotate(-5deg)' }, { transform: 'translateX(22px) rotate(5deg)' }, { transform: 'none' }], { duration: 400, easing: 'cubic-bezier(.2,.9,.3,1)', fill: 'forwards' });
          await sleep(70);
        } else { // quái lao tới
          await anim(rigF, [{ transform: 'none' }, { transform: 'translateX(24px) scale(.96,1.04)' }], { duration: 190, easing: 'cubic-bezier(.3,0,.2,1)', fill: 'forwards' });
          if (!alive()) return;
          anim(rigF, [{ transform: 'translateX(24px) scale(.96,1.04)' }, { transform: `translateX(${-gap * (b.boss ? .34 : .55)}px) rotate(-4deg)`, offset: .38 }, { transform: 'none' }], { duration: 620, easing: 'cubic-bezier(.3,.6,.2,1)', fill: 'forwards' });
          await sleep(210);
        }
      }
      if (!alive()) return;
      if (who === 'hero' && !FX.reduce) { // phóng kí hiệu, vệt sáng vẽ trên lớp hiệu ứng
        const a = mid(from), c = mid(to), x1 = a[0] + from.offsetWidth * .2, y1 = a[1] - from.offsetHeight * .25, gs = [...mt(b.zone)[6]]; await shoot(x1, y1, c[0], c[1], gs[Math.floor(Math.random() * gs.length)], hue, crit);
      }
      if (!alive()) return;
      if (who === 'hero') sfx.hit(); else sfx.hurt();
      const c = mid(to), [x2, y2] = center(to);
      if (!FX.reduce && (crit || who !== 'hero')) { arena.classList.remove('mnq-shake'); void arena.offsetWidth; arena.classList.add('mnq-shake'); }
      if (who !== 'hero') { el.classList.remove('aq-hurt'); void el.offsetWidth; el.classList.add('aq-hurt'); }
      to.classList.remove('hit'); void to.offsetWidth; to.classList.add('hit');
      anim(rigT, [{ transform: 'none' }, { transform: `translateX(${(crit ? 26 : 16) * dir}px) rotate(${6 * dir}deg)` }, { transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.2,.8,.3,1)' });
      const d = document.createElement('div'); d.className = 'mnq-dmg' + (crit ? ' crit' : '') + (who === 'hero' ? '' : ' enemy');
      d.innerHTML = '−' + dmg + (crit ? `<small>${L('Chí mạng', 'Critical')}</small>` : ''); d.style.left = x2 + 'px'; d.style.top = (y2 - to.offsetHeight * .3) + 'px'; arena.appendChild(d); setTimeout(() => d.remove(), 1100);
      spark(c[0], c[1], who === 'hero' ? hue : '#ff6b6b', crit ? 30 : 16);
      updateBars();
      if (b.mon.hp <= 0 && who === 'hero') { mon.classList.add('die'); spark(c[0], c[1], hue, 34, 'up'); }
      if (b.hp <= 0 && who !== 'hero') hero.classList.add('down');
    })().catch(() => { try { updateBars(); } catch (e) {} });
  }
  // ---------- lớp hiệu ứng: một canvas, vòng lặp chỉ chạy khi còn hạt ----------
  const P = []; let fxOn = false, fxT = 0;
  function fxRun() { if (fxOn || !P.length) return; const c = $('#aqFx', el), k = Math.min(2, root.devicePixelRatio || 1); c.width = innerWidth * k; c.height = innerHeight * k; c.hidden = false; fxOn = true; fxT = performance.now(); requestAnimationFrame(fxFrame); }
  function fxFrame(t) {
    const c = $('#aqFx', el), g = c.getContext('2d'), k = c.width / innerWidth, dt = Math.max(0, Math.min(.04, (t - fxT) / 1000)); fxT = t; g.setTransform(k, 0, 0, k, 0, 0); g.clearRect(0, 0, innerWidth, innerHeight); g.globalCompositeOperation = 'lighter';
    for (let i = P.length - 1; i >= 0; i--) {
      const p = P[i]; p.t += dt; const u = p.t / p.life; if (u >= 1) { P.splice(i, 1); continue; }
      p.vy += p.g * dt; p.vx *= 1 - 2.2 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.a += p.w * dt;
      g.globalAlpha = (1 - u) * (1 - u); g.fillStyle = p.c; g.save(); g.translate(p.x, p.y); g.rotate(p.a); const s = p.s * (1 - u * .6);
      if (p.ring) { g.strokeStyle = p.c; g.lineWidth = 3 * (1 - u); g.beginPath(); g.arc(0, 0, 14 + p.s * u, 0, 7); g.stroke(); } else { g.beginPath(); g.moveTo(0, -s); g.lineTo(s * .55, 0); g.lineTo(0, s); g.lineTo(-s * .55, 0); g.fill(); }
      g.restore();
    }
    if (P.length) requestAnimationFrame(fxFrame); else { fxOn = false; g.clearRect(0, 0, innerWidth, innerHeight); c.hidden = true; }
  }
  function spark(x, y, color, n, mode) {
    if (FX.reduce || !el) return; const up = mode === 'up';
    n = Math.max(0, Math.min(FX.lite ? n >> 1 : n, FX.maxParts * 2 - P.length));
    if (!up) P.push({ x, y, vx: 0, vy: 0, g: 0, a: 0, w: 0, s: 90, c: color, t: 0, life: .45, ring: true });
    for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, v = up ? rnd(20, 90) : rnd(90, 420); P.push({ x: x + (up ? rnd(-50, 50) : 0), y: y + (up ? rnd(-30, 60) : 0), vx: Math.cos(a) * v, vy: up ? -rnd(60, 220) : Math.sin(a) * v * .8, g: up ? -20 : 420, a, w: rnd(-6, 6), s: rnd(3, 8), c: i % 4 ? color : '#fff4d6', t: 0, life: rnd(.4, up ? 1.1 : .8) }); }
    fxRun();
  }
  function shoot(x1, y1, x2, y2, sym, color, crit) {
    const p = document.createElement('div'); p.className = 'mnq-proj' + (crit ? ' crit' : ''); p.textContent = sym; p.setAttribute('aria-hidden', 'true'); el.appendChild(p);
    const T = 300, t0 = performance.now(), cy = Math.min(y1, y2) - 50 - Math.abs(x2 - x1) * .05; let over = false;
    const at = u => [(1 - u) * (1 - u) * x1 + 2 * u * (1 - u) * (x1 + x2) / 2 + u * u * x2, (1 - u) * (1 - u) * y1 + 2 * u * (1 - u) * cy + u * u * y2];
    const q0 = at(0); p.style.transform = `translate3d(${q0[0]}px,${q0[1]}px,0)`;
    const run = t => { if (over) return; const u = Math.min(1, (t - t0) / T), e = u * u * (3 - 2 * u), q = at(e); p.style.transform = `translate3d(${q[0]}px,${q[1]}px,0) scale(${.7 + e * .5})`; for (let i = 0; i < (FX.lite ? 1 : 2); i++) P.push({ x: q[0] + rnd(-5, 5), y: q[1] + rnd(-5, 5), vx: rnd(-20, 20), vy: rnd(-20, 20), g: 0, a: rnd(0, 6), w: 2, s: rnd(3, crit ? 9 : 6), c: color, t: 0, life: .4 }); fxRun(); if (u < 1) requestAnimationFrame(run); };
    requestAnimationFrame(run); return sleep(T + 10).then(() => { over = true; p.remove(); });
  }
  function gainXp(x) {
    S.xp += x; let up = false;
    while (S.xp >= xpNeed(S.level)) { S.xp -= xpNeed(S.level); S.level++; up = true; S.items.hint++; }
    if (up) { sfx.lv(); toast(L(`Lên cấp ${S.level}: thêm 1 Bùa Gợi Ý, máu tối đa tăng`, `Level ${S.level}: +1 hint charm and more max health`), 'star'); }
    if (S.level >= 5) giveBadge('lv5');
  }
  function victory() {
    const b = battle, z = b.zone; b.over = true; sfx.win();
    const ratio = b.hp / b.max, stars_ = ratio >= .7 ? 3 : ratio >= .4 ? 2 : 1;
    const st = Object.assign({ stars: 0 }, S.zones[z.id]); st.cleared = true; st.stars = Math.max(st.stars || 0, stars_); if (b.boss) { st.boss = true; S.stats.bosses++; giveBadge('boss1'); }
    S.zones[z.id] = st; S.gold += b.gainedGold; if (b.wrong === 0) giveBadge('perfect'); giveBadge('first');
    gainXp(b.gainedXp);
    if (D().ZONES.filter(x => x.subj === z.subj).every(x => (S.zones[x.id] || {}).boss)) giveBadge(z.subj === 'math' ? 'mathMaster' : 'physMaster');
    save(); top();
    const mapNext = b.boss ? zonesOf(z.subj).find(x => !(S.zones[x.id] || {}).boss) : null;
    result(true, b.gainedXp, b.gainedGold, stars_, (!b.boss ? `<button class="mnq-btn primary" data-m="boss">${ic('crown')}<span>${L('Thách đấu Boss', 'Fight the boss')}</span></button>` : mapNext ? `<button class="mnq-btn primary" data-m="nextz">${ic('land')}<span>${L('Sang', 'On to')} ${zName(mapNext)}</span></button>` : '')
      + `<button class="mnq-btn" data-m="again">${ic('redo')}<span>${L('Đánh lại', 'Play again')}</span></button><button class="mnq-btn" data-m="map">${L('Về vùng đất', 'Back to regions')}</button>`, a => {
      if (a === 'again') startBattle(z.id, b.boss); else if (a === 'boss') startBattle(z.id, true); else { if (a === 'nextz') { cur[mapNext.subj] = mapNext.id; } battle = null; show('map'); }
    });
  }
  function defeat() {
    const b = battle, z = b.zone; b.over = true; const xp = Math.round(b.gainedXp / 2); gainXp(xp); save(); top();
    result(false, xp, 0, 0, `<button class="mnq-btn primary" data-m="lesson">${ic('book')}<span>${L('Ôn bí kíp', 'Review the tips')}</span></button><button class="mnq-btn" data-m="book">${L('Xem lỗi sai', 'See mistakes')}</button><button class="mnq-btn" data-m="again">${ic('redo')}<span>${L('Phục thù', 'Try again')}</span></button>`, a => {
      if (a === 'again') return startBattle(z.id, b.boss); battle = null; if (a === 'lesson') show('lesson', z.id); else show('book');
    });
  }
  // Màn kết quả: mọi con số lấy từ trận vừa đánh và dữ liệu đã lưu.
  function result(win, xp, gold, st, btns, cb) {
    const b = battle, z = b.zone, w = b.was, m1 = zoneMastery(z), fresh = S.badges.slice(w.badges), need = xpNeed(S.level);
    const news = [win && !b.boss && !w.cleared ? [L('Mở khóa Boss', 'Boss unlocked') + ': ' + zBoss(z), 'crown'] : null].concat(fresh.map(k => [L('Thành tích', 'Achievement') + ': ' + bName(k), BADGES[k][3]]), S.level > w.level ? [[L('Lên cấp', 'Level up') + ' ' + S.level, 'star']] : []).filter(Boolean);
    const m = document.createElement('div'); m.className = 'mnq-modal' + (win ? ' win' : ' lose'); m.setAttribute('role', 'dialog'); m.setAttribute('aria-label', L('Kết quả trận đấu', 'Battle result'));
    const row = (t, v, c) => `<div${c ? ` class="${c}"` : ''}><dt>${t}</dt><dd>${v}</dd></div>`, num = (n, pre) => `<span data-n="${n}" data-pre="${pre || ''}">${pre || ''}${n}</span>`;
    m.innerHTML = `<div class="aq-rc"><div class="aq-rf" aria-hidden="true"></div><div class="aq-rt"><p class="aq-st">${esc(zName(z))}</p><h2>${win ? (b.boss ? L('Đã hạ ', 'You defeated ') + esc(zBoss(z)) : L('Chiến thắng', 'Victory')) : L('Lần này chưa qua', 'Not this time')}</h2>
      ${win ? stars(st) : `<p class="aq-lead">${L('Em vẫn nhận nửa số XP. Đọc lại bí kíp rồi quay lại nhé.', 'You still keep half the XP. Review the tips and come back.')}</p>`}
      <dl>${row(L('Câu đúng', 'Correct'), `${b.right} / ${b.right + b.wrong}`)}${row(L('Sát thương', 'Damage dealt'), num(b.dealt))}${row('XP', num(xp, '+'), 'g')}${win ? row(L('Vàng', 'Gold'), num(gold, '+'), 'g') : ''}${row(L('Thành thạo', 'Mastery'), m1 === w.mastery ? m1 + '%' : `${w.mastery}% → ${m1}%`)}</dl>
      <div class="aq-rx"><span>${L('Cấp', 'Level')} ${S.level}</span><i><b style="transform:scaleX(${S.xp / need})"></b></i><span>${S.xp} / ${need} XP</span></div>
      ${news.length ? `<ul class="aq-new">${news.map(x => `<li>${ic(x[1])}<span>${x[0]}</span></li>`).join('')}</ul>` : ''}<div class="aq-ra">${btns}</div></div></div>`;
    m.querySelector('.aq-rf').appendChild(figure(win ? 'hero' : (b.boss ? 'b-' : 'm-') + z.id, '', () => win ? heroSVG() : monsterSVG(z.color, b.boss, 77)));
    el.appendChild(m); m.querySelector('[data-m]').focus({ preventScroll: true });
    m.querySelectorAll('[data-m]').forEach(x => x.onclick = () => { m.remove(); cb(x.dataset.m); });
    if (FX.reduce) return;
    const bar = m.querySelector('.aq-rx b'); if (bar.animate) { const from = w.xp / xpNeed(w.level), to = S.xp / need, up = S.level > w.level; bar.animate(up ? [{ transform: `scaleX(${from})` }, { transform: 'scaleX(1)', offset: .55 }, { transform: 'scaleX(0)', offset: .56 }, { transform: `scaleX(${to})` }] : [{ transform: `scaleX(${from})` }, { transform: `scaleX(${to})` }], { duration: up ? 1300 : 800, delay: 450, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' }); }
    const t0 = performance.now(), ns = [...m.querySelectorAll('[data-n]')]; const tick = t => { if (!m.isConnected) return; const u = Math.min(1, Math.max(0, (t - t0 - 250) / 700)), e = 1 - Math.pow(1 - u, 3); ns.forEach(n => { n.textContent = n.dataset.pre + Math.round(+n.dataset.n * e); }); if (u < 1) requestAnimationFrame(tick); }; requestAnimationFrame(tick);
    setTimeout(() => ns.forEach(n => { n.textContent = n.dataset.pre + n.dataset.n; }), 1300);
    if (win) setTimeout(() => { const f = m.querySelector('.aq-rf'); if (f && m.isConnected) { const c = mid(f); spark(c[0], c[1], '#ffcf7a', 40, 'up'); } }, 300);
  }

  // ---------- sổ lỗi / cửa hàng / thành tích ----------
  const fixImg = h => String(h || '').replace(/src="(?:\.\.\/)?images\//g, 'src="' + imgPrefix());
  function wrongItem(w) {
    const t = x => w.html ? fixImg(x) : tex(x), i = S.wrongBook.indexOf(w), z = zoneById(w.z);
    return `<article class="aq-paper aq-w${w.done ? ' done' : ''}" style="--ac:${z ? zHue(z) : '#fff'}"><header><span>${esc(z ? zName(z) : w.zn)}</span><time>${new Date(w.t).toLocaleDateString(L('vi-VN', 'en-GB'), { day: 'numeric', month: 'numeric', year: 'numeric' })}</time><button class="aq-rev" data-rev="${i}" aria-pressed="${!!w.done}">${ic('check')}<span>${w.done ? L('Đã ôn', 'Reviewed') : L('Đánh dấu đã ôn', 'Mark reviewed')}</span></button></header>
      <div class="stem">${t(w.stem)}</div><dl>${w.mine ? `<div class="x"><dt>${L('Em trả lời', 'You answered')}</dt><dd>${w.html ? fixImg(w.mine) : tex(w.mine, !/\$/.test(w.mine))}</dd></div>` : ''}<div class="o"><dt>${L('Đáp án đúng', 'Correct answer')}</dt><dd>${t(w.ans)}</dd></div></dl>
      ${w.why ? `<p class="why"><b>${L('Vì sao sai?', 'Why?')}</b> ${w.html ? esc(w.why) : tex(w.why)}</p>` : ''}
      <details><summary>${L('Lời giải', 'Solution')}</summary>${w.html ? fixImg(w.steps[0]) : '<ol>' + w.steps.map(s => `<li>${tex(s)}</li>`).join('') + '</ol>'}${w.tip ? `<p class="tip">${w.html ? esc(w.tip) : tex(w.tip)}</p>` : ''}</details></article>`;
  }
  let bf = 'all', bmax = 8;
  function renderBook(keep) {
    if (!keep) { bf = 'all'; bmax = 8; }
    const all = S.wrongBook, zs = D().ZONES.filter(z => all.some(w => w.z === z.id)), list = all.filter(w => bf === 'all' || w.z === bf || (bf === 'todo' && !w.done) || (zoneById(w.z) || {}).subj === bf), left = all.filter(w => !w.done).length;
    const chip = (k, t, n) => `<button data-f="${k}" aria-pressed="${bf === k}">${t}<em>${n}</em></button>`, cnt = f => all.filter(f).length;
    body().innerHTML = `<section class="aq-pane"><header class="aq-ph"><h2>${L('Sổ lỗi sai', 'Mistake notebook')}</h2><p>${all.length ? L(`${all.length} câu đã lưu, còn ${left} câu chưa ôn. Dạng hay sai sẽ xuất hiện nhiều hơn khi săn quái.`, `${all.length} saved, ${left} still to review. Types you miss appear more often in hunts.`) : ''}</p></header>
      ${all.length ? `<div class="aq-chips">${chip('all', L('Tất cả', 'All'), all.length)}${chip('todo', L('Chưa ôn', 'To review'), left)}${['math', 'phys'].filter(s => zs.some(z => z.subj === s)).map(s => chip(s, s === 'math' ? L('Toán', 'Maths') : L('Vật lí', 'Physics'), cnt(w => (zoneById(w.z) || {}).subj === s))).join('')}${zs.map(z => chip(z.id, zName(z), cnt(w => w.z === z.id))).join('')}</div>
      <div class="mnq-book">${list.slice(0, bmax).map(wrongItem).join('') || `<p class="aq-lead">${L('Không còn câu nào trong mục này.', 'Nothing left in this list.')}</p>`}</div>
      <div class="aq-bf">${list.length > bmax ? `<button class="mnq-btn" id="aqMoreW">${L('Xem thêm', 'Show more')}</button>` : ''}<button class="mnq-btn quiet" id="mnqClr">${ic('trash')}<span>${L('Xóa sổ', 'Clear notebook')}</span></button></div>`
      : `<div class="aq-empty">${ic('book')}<h3>${L('Chưa có lỗi nào', 'No mistakes yet')}</h3><p>${L('Câu trả lời sai trong trận sẽ tự lưu vào đây, kèm lời giải.', 'Wrong answers from battles are saved here with solutions.')}</p><button class="mnq-btn primary" data-home>${ic('sword')}<span>${L('Đi săn quái', 'Go hunting')}</span></button></div>`}</section>`;
    texDom(body());
    body().querySelectorAll('[data-f]').forEach(b => b.onclick = () => { bf = b.dataset.f; bmax = 8; renderBook(true); const n = body().querySelector(`[data-f="${bf}"]`); if (n) n.focus({ preventScroll: true }); });
    body().querySelectorAll('[data-rev]').forEach(b => b.onclick = () => { const w = S.wrongBook[+b.dataset.rev]; w.done = !w.done; save(); const t = body().scrollTop; renderBook(true); body().scrollTop = t; });
    const h = body().querySelector('[data-home]'); if (h) h.onclick = () => show('map');
    const mo = $('#aqMoreW', el); if (mo) mo.onclick = () => { bmax += 8; const t = body().scrollTop; renderBook(true); body().scrollTop = t; };
    const c = $('#mnqClr', el); if (c) c.onclick = () => ask(L('Xóa toàn bộ Sổ lỗi sai?', 'Clear the whole notebook?'), L('Việc này không hoàn tác được.', 'This cannot be undone.'), L('Xóa sổ', 'Clear'), () => { S.wrongBook = []; save(); show('book'); });
  }
  function renderShop() {
    const items = [['hint', L('Bùa Gợi Ý', 'Hint charm'), L('Loại 2 đáp án sai và hiện mẹo bản chất. Đòn đánh sau gợi ý yếu hơn.', 'Removes 2 wrong options and shows the key idea. Your next hit is weaker.'), 25], ['heal', L('Bình Hồi Máu', 'Healing potion'), L('Hồi 40 HP ngay giữa trận.', 'Restores 40 HP during a battle.'), 30]];
    body().innerHTML = `<section class="aq-pane aq-shop"><header class="aq-ph"><h2>${L('Cửa hàng', 'Store')}</h2><p class="aq-purse"><img src="${art('i-gold')}" alt=""><b>${S.gold}</b> ${L('vàng. Kiếm thêm bằng cách trả lời đúng và thắng trận.', 'gold. Earn more by answering correctly and winning battles.')}</p></header>
      <div class="mnq-shop">${items.map(it => { const lack = it[3] - S.gold; return `<article class="mnq-item"><div class="aq-pi"><img src="${art('i-' + it[0])}" alt=""></div><div><h3>${it[1]}</h3><p>${it[2]}</p><p class="aq-own">${L('Đang có', 'You own')} <b>${S.items[it[0]]}</b></p>
      <button class="mnq-btn primary" data-buy="${it[0]}" data-p="${it[3]}" ${lack > 0 ? 'disabled' : ''}>${ic('coin')}<span>${L('Mua', 'Buy')} · ${it[3]}</span></button>${lack > 0 ? `<small>${L(`Còn thiếu ${lack} vàng`, `${lack} more gold needed`)}</small>` : ''}</div></article>`; }).join('')}</div></section>`;
    body().querySelectorAll('[data-buy]').forEach(b => b.onclick = () => { const p = +b.dataset.p, k = b.dataset.buy; if (S.gold < p) return; const c = mid(b.closest('.mnq-item').querySelector('.aq-pi')); S.gold -= p; S.items[k]++; save(); beep(1200, .1, 'triangle'); top(); renderShop(); spark(c[0], c[1], k === 'hint' ? '#ffcf7a' : '#ff8fa3', 16, 'up'); const n = body().querySelector(`[data-buy=${k}]`); if (n && !n.disabled) n.focus({ preventScroll: true }); });
  }
  const bossDown = s => [D().ZONES.filter(z => z.subj === s && (S.zones[z.id] || {}).boss).length, D().ZONES.filter(z => z.subj === s).length];
  // [tên, điều kiện, tên EN, biểu tượng, điều kiện EN, tiến độ thật]
  const BADGES = { first: ['Trận đầu tiên', 'Thắng 1 trận', 'First battle', 'sword', 'Win 1 battle', null], boss1: ['Diệt Boss', 'Hạ gục 1 Boss', 'Boss slayer', 'crown', 'Defeat 1 boss', () => [S.stats.bosses, 1]], perfect: ['Hoàn hảo', 'Thắng trận không sai câu nào', 'Flawless', 'gem', 'Win without a wrong answer', null],
    combo5: ['Combo x5', '5 câu đúng liên tiếp', 'Streak of 5', 'flame', '5 correct in a row', () => [S.stats.bestCombo, 5]], combo10: ['Combo x10', '10 câu đúng liên tiếp', 'Streak of 10', 'comet', '10 correct in a row', () => [S.stats.bestCombo, 10]], lv5: ['Cấp 5', 'Đạt cấp 5', 'Level 5', 'star', 'Reach level 5', () => [S.level, 5]],
    scholar: ['Học giả', 'Đọc bí kíp 4 vùng đất', 'Scholar', 'book', 'Read the tips of 4 regions', () => [Object.keys(S.zones).filter(k => S.zones[k].read).length, 4]], streak3: ['Chăm chỉ', 'Luyện 3 ngày liên tiếp', 'Dedicated', 'day', 'Practise 3 days in a row', () => [S.streak.count, 3]],
    mathMaster: ['Bậc thầy Toán', 'Hạ mọi Boss Toán', 'Master of Maths', 'math', 'Defeat every Maths boss', () => bossDown('math')], physMaster: ['Bậc thầy Lý', 'Hạ mọi Boss Vật lí', 'Master of Physics', 'phys', 'Defeat every Physics boss', () => bossDown('phys')] };
  const bName = k => L(BADGES[k][0], BADGES[k][2]);
  function giveBadge(k) { if (S.badges.indexOf(k) >= 0) return; S.badges.push(k); save(); if (el && !el.hidden) setTimeout(() => toast(L('Thành tích mới: ', 'New achievement: ') + bName(k), 'medal'), 600); }
  function renderBadges() {
    const st = S.stats, n = st.correct + st.wrong, acc = n ? Math.round(st.correct / n * 100) : 0, ks = Object.keys(BADGES), got = ks.filter(k => S.badges.indexOf(k) >= 0);
    const card = k => { const on = S.badges.indexOf(k) >= 0, b = BADGES[k], p = !on && b[5] ? b[5]() : null, r = p ? Math.min(1, p[0] / p[1]) : 0;
      return `<li class="mnq-badge ${on ? 'on' : 'off'}"><span class="aq-hex"><svg viewBox="0 0 80 88" aria-hidden="true"><path d="M40 3l34 20v42L40 85 6 65V23z"/><path class="in" d="M40 12l26 15.500v33L40 76 14 60.500v-33z"/></svg>${ic(b[3])}</span><div><b>${bName(k)}</b><p>${L(b[1], b[4])}</p>${on ? `<small>${L('Đã đạt', 'Unlocked')}</small>` : p ? `<span class="aq-bar"><i style="transform:scaleX(${r})"></i></span><small>${Math.min(p[0], p[1])} / ${p[1]}</small>` : `<small>${L('Chưa đạt', 'Locked')}</small>`}</div></li>`; };
    body().innerHTML = `<section class="aq-pane"><header class="aq-ph"><h2>${L('Thành tích', 'Achievements')}</h2><p>${L(`Đã đạt ${got.length} trên ${ks.length}.`, `${got.length} of ${ks.length} unlocked.`)}</p></header>
      <ul class="mnq-badges">${got.map(card).join('')}${ks.filter(k => got.indexOf(k) < 0).map(card).join('')}</ul>
      <h3 class="aq-h3">${L('Số liệu của em', 'Your numbers')}</h3><dl class="aq-stat">${[[L('Câu đúng', 'Correct'), st.correct], [L('Câu sai', 'Wrong'), st.wrong], [L('Chính xác', 'Accuracy'), acc + '%'], [L('Quái đã hạ', 'Monsters beaten'), st.kills], [L('Boss đã hạ', 'Bosses beaten'), st.bosses], [L('Chuỗi đúng dài nhất', 'Longest streak'), st.bestCombo]].map(x => `<div><dt>${x[0]}</dt><dd>${x[1]}</dd></div>`).join('')}</dl>
      <h3 class="aq-h3">${L('Thành thạo theo vùng', 'Mastery by region')}</h3><ul class="aq-ml">${D().ZONES.map(z => { const m = zoneMastery(z); return `<li style="--ac:${zHue(z)}"><span>${zName(z)}</span><span class="aq-bar"><i style="transform:scaleX(${m / 100})"></i></span><b>${m}%</b></li>`; }).join('')}</ul>
      <p class="aq-note">${L('Dữ liệu lưu trên trình duyệt này.', 'Saved in this browser.')}</p></section>`;
  }

  // ---------- mở / đóng ----------
  function open(opts) {
    ensure(); S = load(); lastFocus = document.activeElement; el.hidden = false; document.body.style.overflow = 'hidden'; shown = null; bgId = ''; $('#aqBg', el).innerHTML = '';
    if (opts && opts.subj) subj = opts.subj;
    cur = {}; show('map'); el.focus({ preventScroll: true });
    el.classList.add('enter'); setTimeout(() => el.classList.remove('enter'), 1100);
  }
  function close() { if (!el) return; el.querySelectorAll('.mnq-modal, .aq-ask, .mnq-proj').forEach(n => n.remove()); P.length = 0; el.hidden = true; battle = null; document.body.style.overflow = ''; if (lastFocus && lastFocus.focus) try { lastFocus.focus({ preventScroll: true }); } catch (e) {} try { if (location.hash === '#quest') history.replaceState(null, '', location.pathname + location.search); } catch (e) {} }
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
