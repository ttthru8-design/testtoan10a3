/**
 * HeliLiveMotion : bộ chuyển động dùng chung của phòng học. Không thư viện ngoài.
 *   levels    một vòng lặp duy nhất ghi mức tiếng thật vào --lv, tự dừng khi không còn gì đổi
 *   play      màn mở đầu viết bằng các "khung thời gian" trên một mốc chung, không chặn thao tác nào
 *   flip      đổi chỗ, đổi cỡ: phóng đều và cắt mép, nên hình người không bị méo
 *   leave     phần tử rời đi: để lại một bản sao đứng yên rồi mờ dần, phần thật được gỡ ngay
 *   show      hiện hoặc ẩn một bảng, có cả lúc đóng
 *   follow    vệt nền trượt tới nút đang chọn
 *   bump      số vừa đổi
 * Chỉ chạm transform, opacity và clip-path của khung bọc, không bao giờ gắn lại thẻ video.
 * Người chọn giảm chuyển động thì mọi hàm đưa thẳng về trạng thái cuối.
 */
(function () {
  'use strict';
  const media = matchMedia('(prefers-reduced-motion: reduce)');
  const EASE = { out: 'cubic-bezier(.16, 1, .3, 1)', soft: 'cubic-bezier(.22, 1, .36, 1)', swap: 'cubic-bezier(.2, .7, .1, 1)', sheet: 'cubic-bezier(.65, 0, .35, 1)' };
  const calm = () => media.matches || document.hidden;

  /* ---------- Mức tiếng ---------- */
  const goals = new Map(); // phần tử → { now, goal }
  let frame = 0, last = 0;
  function loop(time) {
    frame = 0;
    const dt = Math.min(100, Math.max(1, time - last)); // tính theo thời gian nên máy chậm hay nhanh đều như nhau
    last = time;
    goals.forEach((v, node) => {
      const step = v.goal - v.now;
      v.now = Math.abs(step) < 0.004 ? v.goal : v.now + step * (1 - Math.exp(-dt / (step > 0 ? 35 : 110))); // lên nhanh, xuống êm
      node.style.setProperty('--lv', v.now.toFixed(3));
      if (v.now === v.goal) goals.delete(node);
    });
    if (goals.size) frame = requestAnimationFrame(loop);
  }
  function level(node, goal) {
    const v = goals.get(node) || { now: Number(node.style.getPropertyValue('--lv')) || 0 };
    if (v.now === goal) { goals.delete(node); return; }
    v.goal = goal;
    if (calm()) { node.style.setProperty('--lv', goal.toFixed(3)); goals.delete(node); return; }
    goals.set(node, v);
    if (!frame) { last = performance.now(); frame = requestAnimationFrame(loop); }
  }

  /* ---------- Màn mở đầu ---------- */
  const FROM = {
    rise: { opacity: 0, transform: 'translateY(18px)' },
    drop: { opacity: 0, transform: 'translateY(-14px)' },
    fade: { opacity: 0 },
    draw: { strokeDashoffset: 1 } // đường có pathLength="1" tự vẽ ra
  };
  /** beats: [[phần tử hoặc bộ chọn, kiểu, từ, tới], …], từ và tới là phần của total (0..1). */
  function play(root, total, beats) {
    if (calm()) return;
    beats.forEach(([target, kind, from, to]) => {
      (typeof target === 'string' ? [...root.querySelectorAll(target)] : [target]).forEach((node, i) => {
        node.animate([FROM[kind], {}], { delay: from * total + i * 45, duration: (to - from) * total, easing: kind === 'draw' ? EASE.sheet : EASE.out, fill: 'backwards' });
      });
    });
  }

  /* ---------- Đổi chỗ, đổi cỡ ---------- */
  const flights = new WeakMap();
  const rect = node => { const r = node.getBoundingClientRect(); return { left: r.left, top: r.top, width: r.width, height: r.height }; };
  /** Dừng chuyến bay cũ để đo đúng chỗ đứng thật. */
  function land(node) { const a = flights.get(node); if (a) { a.cancel(); flights.delete(node); } }
  function flip(node, from, { duration = 460, radius = 20 } = {}) {
    if (calm() || !from) return;
    land(node);
    const to = rect(node);
    if (!to.width || !from.width || (Math.abs(from.left - to.left) < 2 && Math.abs(from.top - to.top) < 2 && Math.abs(from.width - to.width) < 2 && Math.abs(from.height - to.height) < 2)) return;
    const s = Math.max(from.width / to.width, from.height / to.height);
    const x = from.left + from.width / 2 - to.left - to.width / 2, y = from.top + from.height / 2 - to.top - to.height / 2;
    const cutX = Math.max(0, (to.width - from.width / s) / 2), cutY = Math.max(0, (to.height - from.height / s) / 2);
    const run = node.animate([
      { transform: `translate(${x}px, ${y}px) scale(${s})`, clipPath: `inset(${cutY}px ${cutX}px round ${radius}px)` },
      { transform: 'none', clipPath: `inset(0 0 round ${radius}px)` }], { duration, easing: EASE.swap });
    flights.set(node, run);
    run.onfinish = () => flights.delete(node);
  }
  function enter(node, delay = 0) {
    if (calm()) return;
    node.animate([{ opacity: 0, transform: 'scale(.94)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay, easing: EASE.out, fill: 'backwards' });
  }

  /** Bản sao không có thẻ video: khung hình cuối được chép sang canvas một lần. */
  function leave(node, from) {
    if (calm() || !from || !from.width) return;
    const copy = node.cloneNode(true);
    const films = [...node.querySelectorAll('video')];
    [...copy.querySelectorAll('video')].forEach((dead, i) => {
      const still = document.createElement('canvas');
      still.width = Math.min(480, from.width); still.height = still.width * from.height / from.width;
      const v = films[i];
      try {
        const k = Math.max(still.width / v.videoWidth, still.height / v.videoHeight);
        still.getContext('2d').drawImage(v, (still.width - v.videoWidth * k) / 2, (still.height - v.videoHeight * k) / 2, v.videoWidth * k, v.videoHeight * k);
      } catch (e) { /* chưa có khung hình nào: để trống */ }
      still.className = dead.className;
      dead.replaceWith(still);
    });
    [copy, ...copy.querySelectorAll('[id], [name]')].forEach(n => { n.removeAttribute('id'); n.removeAttribute('name'); });
    copy.classList.add('gone');
    copy.setAttribute('aria-hidden', 'true');
    copy.inert = true;
    Object.assign(copy.style, { position: 'fixed', left: from.left + 'px', top: from.top + 'px', width: from.width + 'px', height: from.height + 'px', margin: 0, zIndex: 4, pointerEvents: 'none' });
    document.body.append(copy);
    const end = () => copy.remove();
    const run = copy.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'scale(.93)' }], { duration: 260, easing: EASE.sheet, fill: 'forwards' });
    run.onfinish = run.oncancel = end;
    setTimeout(end, 600);
  }

  /* ---------- Bảng mở và đóng ---------- */
  const closing = new WeakMap();
  function show(node, on, from) {
    const old = closing.get(node);
    if (on) {
      if (old) { closing.delete(node); old.cancel(); node.inert = false; }
      if (!node.hidden) return;
      node.hidden = false;
      if (!calm()) node.animate([{ opacity: 0, ...from }, { opacity: 1, transform: 'none' }], { duration: 360, easing: EASE.out });
    } else if (!node.hidden && !old) {
      if (calm()) { node.hidden = true; return; }
      const run = node.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, ...from }], { duration: 200, easing: EASE.sheet });
      node.inert = true;
      closing.set(node, run);
      run.onfinish = () => { if (closing.get(node) !== run) return; closing.delete(node); node.hidden = true; node.inert = false; };
    }
  }
  function hideNow(node) { const run = closing.get(node); closing.delete(node); if (run) run.cancel(); node.inert = false; node.hidden = true; }

  function follow(mark, target) {
    const was = mark.dataset.on === '1';
    mark.dataset.on = target ? '1' : '0';
    if (!target) return;
    if (!was) { mark.style.transition = 'none'; }
    let x = 0, y = 0;
    for (let n = target; n && n !== mark.offsetParent; n = n.offsetParent) { x += n.offsetLeft; y += n.offsetTop; }
    mark.style.transform = `translate(${x}px, ${y}px)`;
    mark.style.width = target.offsetWidth + 'px'; mark.style.height = target.offsetHeight + 'px';
    if (!was) { void mark.offsetWidth; mark.style.transition = ''; }
  }

  function bump(node, text) {
    if (node.textContent === text) return;
    const first = !node.textContent;
    node.textContent = text;
    if (!first && text && !calm()) node.animate([{ opacity: 0, transform: 'translateY(.7em)' }, { opacity: 1, transform: 'none' }], { duration: 320, easing: EASE.out });
  }

  window.HeliLiveMotion = { calm, level, play, flip, land, enter, leave, show, hideNow, follow, bump, rect };
})();
