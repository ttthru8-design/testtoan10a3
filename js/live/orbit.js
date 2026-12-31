/**
 * HeliLiveOrbit : các hình vẽ bằng nét của phòng học, lấy từ biểu tượng Heliora (vòng quỹ đạo nghiêng quanh một mặt trời).
 *   body(id, name)  thiên thể riêng của mỗi người: độ nghiêng và chỗ của vệ tinh suy từ mã người đó, nên ai cũng nhận ra mình
 *   dial()          mặt đồng hồ lúc đang chờ một mình, kim chạy theo thời gian gọi thật
 *   seats(n, all)   ghế của phòng tự học, ghế sáng là số người đang ở trong phòng
 *   sky(rooms)      các phòng của bạn trên quỹ đạo, phòng đang có người thì sáng
 * Chỉ vẽ một lần, không tự chuyển động.
 */
(function () {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg';
  const TILT = -24;
  function svg(tag, attrs, ...children) {
    const node = document.createElementNS(NS, tag);
    for (const k in attrs) node.setAttribute(k, attrs[k]);
    node.append(...children.filter(c => c != null));
    return node;
  }
  const root = (box, name, ...children) => svg('svg', { viewBox: box, class: name, 'aria-hidden': 'true', focusable: 'false' }, ...children);
  const spin = (deg, x, y, ...children) => svg('g', { transform: `rotate(${deg} ${x} ${y})` }, ...children);
  const at = (cx, cy, rx, ry, deg) => { const a = deg * Math.PI / 180; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)].map(n => n.toFixed(1)); };
  const half = (cx, cy, rx, ry, front) => `M${cx - rx} ${cy}a${rx} ${ry} 0 0 ${front ? 0 : 1} ${rx * 2} 0`;

  // Màu chuyển của mặt thiên thể: khai báo một lần cho cả trang
  document.body.prepend(svg('svg', { width: 0, height: 0, style: 'position:absolute', 'aria-hidden': 'true' },
    svg('defs', {}, svg('radialGradient', { id: 'g-body', cx: '.3', cy: '.2', r: '.95' },
      svg('stop', { offset: 0, 'stop-color': '#465889' }), svg('stop', { offset: .5, 'stop-color': '#232f58' }), svg('stop', { offset: 1, 'stop-color': '#101833' })))));

  function hash(text) { let h = 2166136261; for (const c of String(text)) h = Math.imul(h ^ c.codePointAt(0), 16777619); return h >>> 0; }

  /** Tên Việt: chữ đầu của tên đệm và tên gọi. "Nguyễn Thu Hà" thành "TH". */
  function initials(name) {
    const words = String(name || '').trim().split(/\s+/).filter(w => /[\p{L}\p{N}]/u.test(w));
    return words.slice(-2).map(w => w.match(/[\p{L}\p{N}]/u)[0]).join('').toUpperCase() || '?';
  }

  function body(id, name) {
    const h = hash(id);
    const tilt = (h & 1 ? 1 : -1) * (12 + (h >> 1) % 19);
    const side = h >> 6 & 1 ? 0 : 180;
    const [mx, my] = at(60, 60, 54, 17, side + ((h >> 8) % 70) - 20);
    return root('0 0 120 120', 'body',
      spin(tilt, 60, 60, svg('path', { class: 'far', d: half(60, 60, 54, 17, false) })),
      svg('circle', { class: 'halo', cx: 60, cy: 60, r: 37 }),
      svg('circle', { class: 'disc', fill: 'url(#g-body)', cx: 60, cy: 60, r: 37 }),
      svg('text', { x: 60, y: 57 }, initials(name)),
      spin(tilt, 60, 60, svg('path', { class: 'near', d: half(60, 60, 54, 17, true) }), svg('circle', { class: 'moon', cx: mx, cy: my, r: 3.4 })));
  }

  function dial() {
    const node = root('0 0 400 400', 'dial',
      svg('circle', { class: 'ghost', cx: 200, cy: 200, r: 138 }),
      svg('circle', { class: 'rim', cx: 200, cy: 200, r: 172, pathLength: 1 }),
      svg('circle', { class: 'ticks', cx: 200, cy: 200, r: 190, pathLength: 60 }),
      svg('circle', { class: 'hours', cx: 200, cy: 200, r: 187, pathLength: 12 }),
      svg('circle', { class: 'trace', cx: 200, cy: 200, r: 172, pathLength: 60 }),
      svg('g', { class: 'hand-s' }, svg('circle', { cx: 200, cy: 28, r: 9, class: 'wake' }), svg('circle', { cx: 200, cy: 28, r: 4.5 })));
    const trace = node.querySelector('.trace'), hand = node.querySelector('.hand-s');
    return { node, tick(seconds) { trace.setAttribute('stroke-dasharray', seconds % 60 + ' 60'); hand.style.transform = `rotate(${seconds * 6}deg)`; } };
  }

  function seats(present, all) {
    const dots = [];
    for (let i = 0; i < all; i++) { const [x, y] = at(30, 30, 25, 25, i * 360 / all - 90); dots.push(svg('circle', { cx: x, cy: y, r: i < present ? 3.6 : 2.2, class: i < present ? 'on' : '' })); }
    return root('0 0 60 60', 'seats', ...dots, svg('text', { x: 30, y: 30.5 }, String(present)));
  }

  const RINGS = [[104, 37], [176, 63], [250, 90]];
  function sky(rooms) {
    const place = (list, ring, from) => list.slice(0, 9).map((r, i, l) => {
      const [x, y] = at(270, 190, ...RINGS[ring], from + i * 360 / Math.max(3, l.length));
      const live = r.status === 'open' && r.present > 0;
      return svg('g', { class: 'room-dot' + (live ? ' live' : r.status === 'open' ? '' : ' shut') }, live && svg('circle', { cx: x, cy: y, r: 13, class: 'ring' }), svg('circle', { cx: x, cy: y, r: ring === 1 ? 7 : 5 }));
    });
    return root('0 0 540 380', 'sky',
      spin(TILT, 270, 190,
        ...RINGS.map(([rx, ry]) => svg('path', { class: 'far', pathLength: 1, d: half(270, 190, rx, ry, false) }))),
      svg('circle', { class: 'sun', cx: 270, cy: 190, r: 25 }),
      spin(TILT, 270, 190,
        ...RINGS.map(([rx, ry]) => svg('path', { class: 'near', pathLength: 1, d: half(270, 190, rx, ry, true) })),
        ...place(rooms.filter(r => r.kind !== 'study'), 1, 28), ...place(rooms.filter(r => r.kind === 'study'), 2, 152)));
  }

  /** Nền rất nhạt phía sau phòng gọi. */
  function chart() {
    const node = root('0 0 1600 1000', 'chart', spin(TILT, 800, 500, ...[[420, 150], [700, 250], [1010, 360]].map(([rx, ry]) => svg('ellipse', { cx: 800, cy: 500, rx, ry, pathLength: 1 }))));
    node.setAttribute('preserveAspectRatio', 'xMidYMid slice');
    return node;
  }

  window.HeliLiveOrbit = { body, dial, seats, sky, chart, initials };
})();
