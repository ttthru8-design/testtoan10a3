/* Va chạm 1 chiều hai xe trên đệm khí — vận tốc sau va chạm từ bảo toàn động lượng + hệ số phục hồi e */
(function () {
  function after(m1, m2, u1, u2, e) {
    var p = m1 * u1 + m2 * u2;
    return [(p - m2 * e * (u1 - u2)) / (m1 + m2), (p + m1 * e * (u1 - u2)) / (m1 + m2)];
  }
  var TRACK = 10;
  function w(m) { return 0.35 + m * 0.12; }
  SimKit.define({
    id: 'collision', h: 1 / 480, aspect: 0.5,
    topic: { vi: 'Vật Lí · Động lượng', en: 'Physics · Momentum' },
    title: { vi: 'Phòng thí nghiệm Va chạm', en: 'Collision Lab' },
    desc: { vi: 'Hai xe chuyển động trên đệm khí không ma sát. Đổi khối lượng, vận tốc và hệ số phục hồi e (e = 1: va chạm đàn hồi, e = 0: va chạm mềm).', en: 'Two carts on a frictionless air track. Change masses, velocities and the coefficient of restitution e (e = 1: elastic collision, e = 0: perfectly inelastic collision). Compare momentum and kinetic energy before and after.' },
    params: [
      { key: 'm1', label: { vi: 'Khối lượng m₁', en: 'Mass m₁' }, min: 0.2, max: 5, step: 0.1, value: 1, unit: 'kg' },
      { key: 'v1', label: { vi: 'Vận tốc v₁', en: 'Velocity v₁' }, min: -3, max: 3, step: 0.1, value: 2, unit: 'm/s' },
      { key: 'm2', label: { vi: 'Khối lượng m₂', en: 'Mass m₂' }, min: 0.2, max: 5, step: 0.1, value: 1, unit: 'kg' },
      { key: 'v2', label: { vi: 'Vận tốc v₂', en: 'Velocity v₂' }, min: -3, max: 3, step: 0.1, value: 0, unit: 'm/s' },
      { key: 'e', label: { vi: 'Hệ số phục hồi e', en: 'Restitution e' }, min: 0, max: 1, step: 0.05, value: 1 }
    ],
    objectives: [
      { vi: 'Kiểm chứng tổng động lượng trước = sau trong mọi va chạm.', en: 'Verify total momentum before = after in every collision.' },
      { vi: 'Thấy động năng chỉ bảo toàn khi e = 1.', en: 'See that kinetic energy is conserved only when e = 1.' }
    ],
    init: function (P) { return { x1: 2.5, x2: 6.5, u1: P.v1, u2: P.v2, hit: false, pB: P.m1 * P.v1 + P.m2 * P.v2, kB: 0.5 * P.m1 * P.v1 * P.v1 + 0.5 * P.m2 * P.v2 * P.v2, stuck: false }; },
    step: function (S, P, h) {
      S.x1 += S.u1 * h; S.x2 += S.u2 * h;
      var gap = (S.x2 - w(P.m2) / 2) - (S.x1 + w(P.m1) / 2);
      if (gap <= 0 && S.u1 - S.u2 > 0) { var r = after(P.m1, P.m2, S.u1, S.u2, P.e); S.u1 = r[0]; S.u2 = r[1]; S.hit = true; if (P.e === 0) S.stuck = true; }
      if (S.x1 + w(P.m1) / 2 < 0 || S.x2 - w(P.m2) / 2 > TRACK || S.x1 - w(P.m1) / 2 > TRACK || S.x2 + w(P.m2) / 2 < 0) S.halt = true;
    },
    draw: function (g, W, H, S, P) {
      var sc = (W - 40) / TRACK, ox = 20, y = H * 0.55;
      g.fillStyle = 'rgba(244,234,216,.08)'; g.fillRect(ox, y + 18, TRACK * sc, 8);
      for (var i = 0; i <= TRACK; i++) { g.fillStyle = 'rgba(244,234,216,.4)'; g.fillRect(ox + i * sc, y + 28, 1, 6); g.font = '10px "JetBrains Mono", monospace'; g.fillText(i + ' m', ox + i * sc - 8, y + 46); }
      [[S.x1, P.m1, '#ff7a1a', S.u1, 'm₁'], [S.x2, P.m2, '#22d3ee', S.u2, 'm₂']].forEach(function (c) {
        var bw = w(c[1]) * sc, bh = 26 + c[1] * 5, x = ox + c[0] * sc - bw / 2;
        g.fillStyle = c[2]; g.globalAlpha = 0.9; g.fillRect(x, y + 18 - bh, bw, bh); g.globalAlpha = 1;
        g.fillStyle = '#070a1c'; g.font = '600 12px sans-serif'; g.fillText(c[4], x + bw / 2 - 8, y + 18 - bh / 2 + 4);
        var vx = c[3] * sc * 0.5; if (Math.abs(vx) > 2) { g.strokeStyle = g.fillStyle = c[2]; g.lineWidth = 2; var ay = y + 18 - bh - 14, ax = ox + c[0] * sc; g.beginPath(); g.moveTo(ax, ay); g.lineTo(ax + vx, ay); g.stroke(); g.beginPath(); g.moveTo(ax + vx, ay); g.lineTo(ax + vx - Math.sign(vx) * 8, ay - 4); g.lineTo(ax + vx - Math.sign(vx) * 8, ay + 4); g.fill(); g.lineWidth = 1; }
      });
      g.fillStyle = 'rgba(244,234,216,.7)'; g.font = '12px "JetBrains Mono", monospace';
      g.fillText(S.hit ? (P.e === 1 ? 'elastic' : P.e === 0 ? 'perfectly inelastic' : 'e = ' + P.e) : '…', 14, 20);
    },
    measures: function (S, P) {
      var p = P.m1 * S.u1 + P.m2 * S.u2, k = 0.5 * P.m1 * S.u1 * S.u1 + 0.5 * P.m2 * S.u2 * S.u2;
      return [
        { label: { vi: 'v₁ hiện tại', en: 'current v₁' }, value: SimKit.fmt(S.u1, 2), unit: 'm/s' },
        { label: { vi: 'v₂ hiện tại', en: 'current v₂' }, value: SimKit.fmt(S.u2, 2), unit: 'm/s' },
        { label: { vi: 'Động lượng trước', en: 'Momentum before' }, value: SimKit.fmt(S.pB, 3), unit: 'kg·m/s' },
        { label: { vi: 'Động lượng hiện tại', en: 'Momentum now' }, value: SimKit.fmt(p, 3), unit: 'kg·m/s' },
        { label: { vi: 'Động năng trước', en: 'Kinetic energy before' }, value: SimKit.fmt(S.kB, 3), unit: 'J' },
        { label: { vi: 'Động năng hiện tại', en: 'Kinetic energy now' }, value: SimKit.fmt(k, 3), unit: 'J' },
        { label: { vi: 'Động năng mất đi', en: 'KE lost' }, value: SimKit.fmt(S.kB - k, 3), unit: 'J' }
      ];
    },
    graph: { names: [{ vi: 'p₁', en: 'p₁' }, { vi: 'p₂', en: 'p₂' }, { vi: 'p tổng', en: 'p total' }], colors: ['#ff7a1a', '#22d3ee', '#f4ead8'], y: function (S, P) { return [P.m1 * S.u1, P.m2 * S.u2, P.m1 * S.u1 + P.m2 * S.u2]; } },
    formulas: [
      { tex: 'm_1v_1 + m_2v_2 = m_1v_1\' + m_2v_2\'', note: { vi: 'Bảo toàn động lượng (hệ kín)', en: 'Conservation of momentum (isolated system)' } },
      { tex: 'e = \\dfrac{v_2\'-v_1\'}{v_1-v_2}', note: { vi: 'Hệ số phục hồi', en: 'Coefficient of restitution' } },
      { tex: 'v\' = \\dfrac{m_1v_1+m_2v_2}{m_1+m_2}', note: { vi: 'Va chạm mềm (e = 0)', en: 'Perfectly inelastic (e = 0)' } }
    ],
    explain: { vi: 'Trong lúc va chạm, hai xe tác dụng lên nhau cặp lực trực đối (định luật III Newton) trong cùng khoảng thời gian, nên xung lượng truyền cho nhau bằng nhau và ngược chiều: tổng động lượng không đổi. Động năng thì khác: một phần có thể chuyển thành nhiệt, biến dạng, âm thanh. e đo mức "nảy lại": e = 1 không mất động năng; e = 0 hai xe dính vào nhau và mất nhiều động năng nhất.', en: 'During the collision the carts push on each other with equal and opposite forces (Newton’s third law) for the same time, so the impulses are equal and opposite: total momentum is unchanged. Kinetic energy is different: some can turn into heat, deformation and sound. e measures the bounce: e = 1 loses no kinetic energy; e = 0 means the carts stick together and lose the most kinetic energy.' },
    assumptions: [
      { vi: 'Đệm khí không ma sát; ngoại lực theo phương ngang bằng 0.', en: 'Frictionless air track; no horizontal external force.' },
      { vi: 'Va chạm diễn ra tức thời, xe là vật rắn chuyển động một chiều.', en: 'The collision is instantaneous; carts are rigid bodies moving in one dimension.' }
    ],
    guided: [
      { text: { vi: 'm₁ = m₂ = 1 kg, v₁ = 2 m/s, v₂ = 0, e = 1. Hai xe "đổi vận tốc" cho nhau.', en: 'm₁ = m₂ = 1 kg, v₁ = 2 m/s, v₂ = 0, e = 1. The carts swap velocities.' }, set: { m1: 1, m2: 1, v1: 2, v2: 0, e: 1 } },
      { text: { vi: 'Giữ nguyên nhưng e = 0. Vận tốc chung là bao nhiêu? Động năng mất bao nhiêu phần?', en: 'Same, but e = 0. What is the common velocity? What fraction of kinetic energy is lost?' }, set: { m1: 1, m2: 1, v1: 2, v2: 0, e: 0 } },
      { text: { vi: 'm₁ = 0,5 kg lao vào m₂ = 4 kg đứng yên, e = 1. Xe nhẹ bật ngược lại.', en: 'm₁ = 0.5 kg hits a stationary m₂ = 4 kg, e = 1. The light cart bounces back.' }, set: { m1: 0.5, m2: 4, v1: 2, v2: 0, e: 1 } }
    ],
    challenge: {
      make: function () { var a = [[1, 2, 3], [2, 3, 2], [1.5, 2, 1.5], [3, 1, 2]][Math.floor(Math.random() * 4)]; return { m1: a[0], v1: a[1], m2: a[2] }; },
      prompt: function (P, c) { var f = function (x) { return String(x).replace('.', ','); }; return { vi: 'Xe ' + f(c.m1) + ' kg chạy ' + f(c.v1) + ' m/s đâm vào xe ' + f(c.m2) + ' kg đứng yên và dính vào nhau. Vận tốc chung sau va chạm (m/s, 2 chữ số thập phân)?', en: 'A ' + c.m1 + ' kg cart at ' + c.v1 + ' m/s hits a stationary ' + c.m2 + ' kg cart and they stick. Common velocity afterwards (m/s, 2 d.p.)?' }; },
      unit: 'm/s', check: function (S, P, raw, c) { var v = parseFloat(raw), r = c.m1 * c.v1 / (c.m1 + c.m2); return isFinite(v) && Math.abs(v - r) <= 0.006; },
      hint: function () { return { vi: 'Va chạm mềm: v′ = (m₁v₁ + m₂v₂)/(m₁ + m₂).', en: 'Perfectly inelastic: v′ = (m₁v₁ + m₂v₂)/(m₁ + m₂).' }; },
      explain: function (P, c) { var r = c.m1 * c.v1 / (c.m1 + c.m2); return { vi: 'v′ = ' + r.toFixed(3).replace('.', ',') + ' m/s.', en: 'v′ = ' + r.toFixed(3) + ' m/s.' }; }
    }
  });
})();
