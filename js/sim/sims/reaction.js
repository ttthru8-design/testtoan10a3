/* Reaction Particle Model — thuyết va chạm: A + B → C khi va chạm đủ năng lượng (Hóa 10 · tốc độ phản ứng) */
(function () {
  var R = 5;
  function rnd(s) { s.seed = (s.seed * 16807) % 2147483647; return s.seed / 2147483647; }
  function gauss(s) { return Math.sqrt(-2 * Math.log(rnd(s) + 1e-12)) * Math.cos(2 * Math.PI * rnd(s)); }
  SimKit.define({
    id: 'reaction', h: 1 / 120, aspect: 0.55, illustrative: true,
    topic: { vi: 'Hóa 10 · Tốc độ phản ứng', en: 'Chemistry · Reaction rate' },
    title: { vi: 'Mô hình hạt cho phản ứng hoá học', en: 'Reaction Particle Model' },
    desc: { vi: 'Hạt A (cam) và B (xanh) chuyển động hỗn loạn. Khi A va chạm B với năng lượng tương đối vượt năng lượng hoạt hoá Ea, chúng tạo thành C (trắng). Đổi nhiệt độ, nồng độ và Ea để thấy tốc độ phản ứng thay đổi.', en: 'Particles A (orange) and B (cyan) move randomly. When A hits B with relative energy above the activation energy Ea, they form C (white). Change temperature, concentration and Ea to see the reaction rate change.' },
    params: [
      { key: 'T', label: { vi: 'Nhiệt độ (tương đối)', en: 'Temperature (relative)' }, min: 1, max: 6, step: 0.5, value: 3 },
      { key: 'nA', label: { vi: 'Số hạt A', en: 'Particles of A' }, min: 10, max: 80, step: 5, value: 40 },
      { key: 'nB', label: { vi: 'Số hạt B', en: 'Particles of B' }, min: 10, max: 80, step: 5, value: 40 },
      { key: 'Ea', label: { vi: 'Năng lượng hoạt hoá Ea (tương đối)', en: 'Activation energy Ea (relative)' }, min: 0, max: 20, step: 1, value: 8 }
    ],
    objectives: [
      { vi: 'Giải thích ảnh hưởng của nồng độ, nhiệt độ và năng lượng hoạt hoá tới tốc độ phản ứng bằng thuyết va chạm.', en: 'Use collision theory to explain how concentration, temperature and activation energy affect the reaction rate.' },
      { vi: 'Thấy tốc độ phản ứng giảm dần khi chất phản ứng bị tiêu hao.', en: 'See the rate fall as reactants are used up.' }
    ],
    init: function (P) {
      var S = { seed: 12345, p: [], made: 0, hits: 0, eff: 0, hist: [] }, W = 100, H = 55;
      function add(kind) { var sp = Math.sqrt(P.T) * 10; S.p.push({ k: kind, x: rnd(S) * W, y: rnd(S) * H, vx: gauss(S) * sp, vy: gauss(S) * sp }); }
      for (var i = 0; i < P.nA; i++) add('A'); for (var j = 0; j < P.nB; j++) add('B');
      return S;
    },
    step: function (S, P, h, t) {
      var W = 100, H = 55, r = 1.1, ps = S.p;
      for (var i = 0; i < ps.length; i++) { var q = ps[i]; q.x += q.vx * h; q.y += q.vy * h; if (q.x < 0 || q.x > W) { q.vx *= -1; q.x = Math.max(0, Math.min(W, q.x)); } if (q.y < 0 || q.y > H) { q.vy *= -1; q.y = Math.max(0, Math.min(H, q.y)); } }
      for (var a = 0; a < ps.length; a++) {
        var A = ps[a]; if (A.k === 'C' || A.dead) continue;
        for (var b = a + 1; b < ps.length; b++) {
          var B = ps[b]; if (B.dead || B.k === 'C' || B.k === A.k) continue;
          var dx = B.x - A.x, dy = B.y - A.y; if (dx * dx + dy * dy > 4 * r * r) continue;
          var rv = (B.vx - A.vx) * dx + (B.vy - A.vy) * dy; if (rv >= 0) continue; // đang tách ra
          S.hits++;
          var e = 0.5 * ((A.vx - B.vx) * (A.vx - B.vx) + (A.vy - B.vy) * (A.vy - B.vy)) / 100; // năng lượng va chạm tương đối
          if (e >= P.Ea) { A.k = 'C'; A.vx = (A.vx + B.vx) / 2; A.vy = (A.vy + B.vy) / 2; B.dead = true; S.made++; S.eff++; break; }
          var d2 = dx * dx + dy * dy || 1, k = rv / d2; A.vx += k * dx; A.vy += k * dy; B.vx -= k * dx; B.vy -= k * dy; // va chạm đàn hồi, không phản ứng
        }
      }
      if (S.p.some(function (q) { return q.dead; })) S.p = S.p.filter(function (q) { return !q.dead; });
      S.hist.push([t, S.made]); while (S.hist.length && S.hist[0][0] < t - 1) S.hist.shift();
      if (t > 60) S.halt = true;
    },
    draw: function (g, W, H, S) {
      var sx = W / 100, sy = H / 55;
      S.p.forEach(function (q) { g.fillStyle = q.k === 'A' ? '#ff7a1a' : q.k === 'B' ? '#22d3ee' : '#f4ead8'; g.beginPath(); g.arc(q.x * sx, q.y * sy, q.k === 'C' ? R + 1.5 : R, 0, 7); g.fill(); });
    },
    measures: function (S, P) {
      var cnt = { A: 0, B: 0, C: 0 }; S.p.forEach(function (q) { cnt[q.k]++; });
      var rate = S.hist.length > 1 ? (S.hist[S.hist.length - 1][1] - S.hist[0][1]) / Math.max(1e-6, S.hist[S.hist.length - 1][0] - S.hist[0][0]) : 0;
      return [
        { label: { vi: 'Số hạt A · B · C', en: 'Particles A · B · C' }, value: cnt.A + ' · ' + cnt.B + ' · ' + cnt.C },
        { label: { vi: 'Số va chạm A–B', en: 'A–B collisions' }, value: String(S.hits) },
        { label: { vi: 'Va chạm hiệu quả', en: 'Effective collisions' }, value: String(S.eff) },
        { label: { vi: 'Tỉ lệ va chạm hiệu quả', en: 'Fraction effective' }, value: S.hits ? SimKit.fmt(S.eff / S.hits, 3) : '—' },
        { label: { vi: 'Tốc độ tạo C (1 s gần nhất)', en: 'Rate of forming C (last 1 s)' }, value: SimKit.fmt(rate, 1), unit: EduLang.L({ vi: 'hạt/s', en: 'particles/s' }) }
      ];
    },
    graph: { names: [{ vi: 'số hạt A', en: 'A left' }, { vi: 'số hạt C', en: 'C formed' }], colors: ['#ff7a1a', '#f4ead8'], every: 1 / 10, y: function (S) { var a = 0, c = 0; S.p.forEach(function (q) { if (q.k === 'A') a++; if (q.k === 'C') c++; }); return [a, c]; } },
    formulas: [
      { tex: '\\mathrm{A+B\\rightarrow C}', note: { vi: 'Phản ứng mô phỏng', en: 'Simulated reaction' } },
      { tex: 'v=\\dfrac{\\Delta C}{\\Delta t}', note: { vi: 'Tốc độ trung bình của phản ứng', en: 'Average reaction rate' } },
      { tex: 'E_{\\text{va chạm}}\\ge E_a', note: { vi: 'Điều kiện va chạm hiệu quả', en: 'Condition for an effective collision' } }
    ],
    explain: { vi: 'Phản ứng chỉ xảy ra khi các hạt va chạm và năng lượng va chạm đủ lớn. Tăng nồng độ làm tăng số va chạm mỗi giây; tăng nhiệt độ làm hạt chuyển động nhanh hơn nên cả số va chạm lẫn tỉ lệ va chạm hiệu quả đều tăng; chất xúc tác (Ea nhỏ hơn) làm nhiều va chạm trở nên hiệu quả. Khi A và B cạn dần, tốc độ phản ứng giảm.', en: 'A reaction happens only when particles collide with enough energy. More concentration means more collisions per second; higher temperature makes particles faster, raising both the collision rate and the effective fraction; a catalyst (lower Ea) makes more collisions effective. As A and B run out, the rate falls.' },
    assumptions: [{ vi: 'Mô hình 2D, hạt cầu cứng, năng lượng ở đơn vị tương đối; minh hoạ định tính cho thuyết va chạm, không phải số liệu của một phản ứng cụ thể.', en: '2D hard-sphere model with energies in relative units; a qualitative illustration of collision theory, not data for a specific reaction.' }],
    guided: [
      { text: { vi: 'Chạy với cài đặt mặc định và ghi tốc độ tạo C sau vài giây.', en: 'Run with the defaults and note the rate of forming C after a few seconds.' }, set: { T: 3, nA: 40, nB: 40, Ea: 8 } },
      { text: { vi: 'Tăng nhiệt độ lên 6. Tỉ lệ va chạm hiệu quả thay đổi thế nào?', en: 'Raise temperature to 6. How does the fraction of effective collisions change?' }, set: { T: 6 } },
      { text: { vi: 'Đưa Ea về 2 (giống thêm xúc tác).', en: 'Lower Ea to 2 (like adding a catalyst).' }, set: { T: 3, Ea: 2 } }
    ],
    challenge: {
      prompt: function () { return { vi: 'Nồng độ chất A giảm từ 0,50 M xuống 0,30 M sau 40 giây. Tính tốc độ trung bình của phản ứng theo A (M/s).', en: 'The concentration of A falls from 0.50 M to 0.30 M in 40 s. Find the average rate with respect to A (M/s).' }; },
      check: function (S, P, raw) { return Math.abs(parseFloat(raw) - 0.005) < 1e-5; },
      hint: function () { return { vi: 'v = −ΔC/Δt = (0,50 − 0,30)/40.', en: 'v = −ΔC/Δt = (0.50 − 0.30)/40.' }; }
    }
  });
})();
