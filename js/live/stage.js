/**
 * HeliLiveStage : xếp người trong phòng.
 *   Một mình: mặt đồng hồ chờ hoặc khung tự xem vừa phải, bên cạnh là phần mời (page.js viết chữ).
 *   Không ai bật camera: các thiên thể nhỏ trên nền trống, không vẽ những khung chữ nhật rỗng.
 *   Hai người, một camera: hình lớn cho người có camera, tấm hẹp cho người kia.
 *   Lưới: ô to nhất có thể theo số người và khung còn lại, không cố định hai cột.
 *   Tâm điểm: màn hình chia sẻ, người được ghim, hoặc (điện thoại, từ 3 người) người đang nói; số còn lại thu vào dải nhỏ.
 * Camera không nằm trên trang đang xem thì không gắn vào trang, nên LiveKit ngừng tải hình đó.
 */
(function () {
  'use strict';
  const LK = window.LivekitClient;
  const Source = LK.Track.Source;
  const { t } = window.HeliLiveText;
  const M = window.HeliLiveMotion, O = window.HeliLiveOrbit;
  const GAP = 12, WIDE = 16 / 9;

  function el(tag, className, ...children) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    node.append(...children);
    return node;
  }
  function icon(name) {
    const NS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(NS, 'svg');
    const use = document.createElementNS(NS, 'use');
    svg.setAttribute('class', 'i'); svg.setAttribute('aria-hidden', 'true');
    use.setAttribute('href', '#i-' + name);
    svg.append(use);
    return svg;
  }

  /** Chọn số cột cho ô to nhất. */
  function bestGrid(n, width, height) {
    const tall = width > height ? 4 / 3 : 0.8; // máy tính: không cắt mất đầu người; điện thoại đứng: cho phép ô cao
    let best = { w: 0, h: 0, area: -1 };
    for (let cols = 1; cols <= n; cols++) {
      const rows = Math.ceil(n / cols);
      let w = (width - GAP * (cols - 1)) / cols, h = (height - GAP * (rows - 1)) / rows;
      if (w / h > WIDE) w = h * WIDE;
      if (w / h < tall) h = w / tall;
      if (w * h > best.area + 1) best = { w: Math.floor(w), h: Math.floor(h), area: w * h };
    }
    return best;
  }

  /** Không ai bật camera: ô vuông nhỏ, càng đông càng gọn. */
  function voiceGrid(n, width, height) {
    const cap = n < 3 ? 430 : n < 5 ? 330 : 240;
    let best = { w: 0, h: 0 };
    for (let cols = 1; cols <= n; cols++) {
      const rows = Math.ceil(n / cols);
      const w = Math.floor(Math.min(cap, (width - GAP * (cols - 1)) / cols, (height - GAP * (rows - 1)) / rows));
      if (w > best.w) best = { w, h: w };
    }
    return best;
  }
  /** Hai người, một camera: cùng cao (màn ngang) hoặc cùng rộng (màn dọc). */
  function pairSizes(width, height) {
    if (width > height) {
      const h = Math.floor(Math.min(height, (width - GAP) / (WIDE + 0.62)));
      return { film: { w: Math.floor(h * WIDE), h }, plate: { w: Math.floor(h * 0.62), h } };
    }
    const w = Math.floor(width), plate = Math.floor(Math.min(height * 0.3, 220));
    return { film: { w, h: Math.floor(Math.min(height - plate - GAP, w / 0.8)) }, plate: { w, h: plate } };
  }

  class HeliLiveStage {
    constructor({ room, stage, tiles, alone, speakers, pager, onChange }) {
      Object.assign(this, { room, stage, tiles, alone, speakers, pager, onChange });
      this.elements = new Map(); // track → phần tử, mỗi track đúng một
      this.boxes = new Map();    // identity → ô
      this.shared = new Map();   // identity → khung màn hình chia sẻ
      this.order = [];           // thứ tự ổn định của người khác
      this.spoke = new Map();    // identity → lần nói gần nhất
      this.page = 0;
      this.pinned = null;
      this.visible = 0;
      this.prev = el('button', 'ghost'); this.next = el('button', 'ghost'); this.where = el('span');
      this.prev.type = this.next.type = 'button';
      this.prev.textContent = '‹'; this.next.textContent = '›';
      this.prev.onclick = () => { this.page -= 1; onChange(); };
      this.next.onclick = () => { this.page += 1; onChange(); };
      pager.append(this.prev, this.where, this.next);
      document.addEventListener('keydown', e => {
        if (e.key === 'Escape') room.querySelectorAll('.shared.fill').forEach(node => this.fullscreen(node));
      });
      new ResizeObserver(() => { if (room.offsetParent) onChange(); }).observe(room);
    }

    get phone() { return Math.min(innerWidth, innerHeight) < 600; }

    /** Ai đang nói mà nằm ở trang sau thì đổi chỗ với người im lặng lâu nhất ở trang đầu. */
    arrange(others, seats) {
      const ids = new Set(others.map(p => p.identity));
      this.order = this.order.filter(id => ids.has(id));
      others.forEach(p => {
        if (!this.order.includes(p.identity)) this.order.push(p.identity);
        if (p.isSpeaking) this.spoke.set(p.identity, Date.now());
      });
      this.spoke.forEach((at, id) => { if (!ids.has(id)) this.spoke.delete(id); });
      others.filter(p => p.isSpeaking).forEach(p => {
        const from = this.order.indexOf(p.identity);
        if (from < seats) return;
        let quiet = 0;
        for (let i = 1; i < seats; i++) if ((this.spoke.get(this.order[i]) || 0) < (this.spoke.get(this.order[quiet]) || 0)) quiet = i;
        [this.order[quiet], this.order[from]] = [this.order[from], this.order[quiet]];
      });
    }

    fullscreen(node) {
      if (document.fullscreenElement) return document.exitFullscreen();
      const fill = () => { node.classList.toggle('fill'); this.onChange(); }; // iPhone không cho: phóng kín cửa sổ
      if (node.classList.contains('fill') || !node.requestFullscreen) return fill();
      return node.requestFullscreen().catch(fill);
    }

    screenBox(p) {
      let box = this.shared.get(p.identity);
      if (!box) {
        box = { node: el('figure', 'shared'), title: el('span'), full: el('button', 'pill small') };
        box.full.type = 'button';
        box.full.onclick = () => this.fullscreen(box.node);
        box.node.ondblclick = () => this.fullscreen(box.node);
        box.node.append(el('figcaption', '', box.title, box.full));
        this.stage.append(box.node);
        this.shared.set(p.identity, box);
      }
      box.title.textContent = t('sharedBy') + ' ' + (p.name || p.identity);
      box.full.textContent = t(box.node.classList.contains('fill') ? 'small' : 'full');
      return box.node;
    }

    tile(p, hand, brief) {
      let box = this.boxes.get(p.identity);
      if (!box) {
        box = { node: el('button', 'tile'), face: el('span', 'face'), name: el('span', 'name'), net: el('span', 'net'), hand: el('span', 'hand', icon('hand')) };
        box.node.type = 'button';
        box.node.append(box.hand, box.face, el('span', 'cap', el('span', 'ear', icon('mic'), el('i', 'eq', el('i'), el('i'), el('i'))), box.name, box.net));
        if (p.isLocal) { box.dial = O.dial(); box.node.prepend(box.dial.node); box.node.classList.add('mine'); }
        box.node.querySelector('.cap .i').append(Object.assign(document.createElementNS('http://www.w3.org/2000/svg', 'use')));
        box.node.querySelector('.cap .i').lastChild.setAttribute('href', '#i-slash');
        box.node.onclick = () => { this.pinned = this.pinned === p.identity ? null : p.identity; this.onChange(); };
        this.boxes.set(p.identity, box);
      }
      const name = p.name || p.identity;
      const weak = p.connectionQuality === 'poor' || p.connectionQuality === 'lost';
      box.p = p;
      if (box.drawn !== name) { box.drawn = name; box.face.replaceChildren(O.body(p.identity, name)); }
      const full = name + (p.isLocal ? ' (' + t('you') + ')' : '');
      box.name.textContent = brief ? name.trim().split(/\s+/).slice(-2).join(' ') : full; // ô nhỏ: giữ tên gọi, đừng để bị cắt mất
      box.hand.hidden = !hand;
      box.net.textContent = weak ? t('weak') : '';
      box.node.classList.toggle('speaking', p.isSpeaking && p.isMicrophoneEnabled);
      box.node.classList.toggle('muted', !p.isMicrophoneEnabled);
      box.node.classList.toggle('lost', p.connectionQuality === 'lost');
      box.node.setAttribute('aria-pressed', String(this.pinned === p.identity));
      box.node.setAttribute('aria-label', [full, hand ? t('handUp') : '', t(p.isMicrophoneEnabled ? 'tMicOn' : 'tMicOff'), t(p.isCameraEnabled ? 'tCamOn' : 'tCamOff'), weak ? t('weak') : '', t('pin')].filter(Boolean).join(', '));
      return box.node;
    }

    render(room, { mirror, audioOnly, board = null, hands = new Map() }) {
      const others = room ? [...room.remoteParticipants.values()] : [];
      const everyone = room ? [room.localParticipant, ...others] : [];
      const byId = new Map(everyone.map(p => [p.identity, p]));
      if (!byId.has(this.pinned)) this.pinned = null;
      const video = (p, source) => {
        const pub = p.getTrackPublication(source);
        return pub && pub.track && !pub.isMuted ? pub.track : null;
      };
      const before = this.before || this.positions();
      this.before = null;
      const wanted = new Map();

      if (this.board !== board) { if (this.board) { if (document.fullscreenElement === this.board) document.exitFullscreen().catch(() => {}); this.board.classList.remove('fill'); this.board.remove(); } if (board) this.stage.prepend(board); this.board = board; }
      const sharing = others.filter(p => video(p, Source.ScreenShare));
      sharing.forEach(p => wanted.set(video(p, Source.ScreenShare), { node: this.screenBox(p), mirror: false }));

      // Tâm điểm khi không có màn hình chia sẻ
      others.forEach(p => { if (p.isSpeaking) this.spoke.set(p.identity, Date.now()); });
      let focus = null;
      if (!sharing.length && !board && everyone.length > 1) {
        const latest = [...this.spoke].filter(([id]) => byId.has(id)).sort((a, b) => b[1] - a[1])[0];
        focus = byId.get(this.pinned) || (this.phone && everyone.length > 2 ? byId.get(latest ? latest[0] : others[0].identity) : null);
      }
      this.main = focus ? focus.identity : null;
      const big = sharing.length > 0 || Boolean(focus || board);
      const side = big && this.room.clientWidth / Math.max(1, this.room.clientHeight) > 1.5; // khung rộng: dải nhỏ đứng bên phải
      const size = big ? (this.phone ? 3 : side ? 4 : 5) : this.phone ? 4 : 9;
      this.arrange(others, Math.max(1, size - 1));

      const line = room ? [room.localParticipant, ...this.order.map(id => byId.get(id))].filter(p => p !== focus) : [];
      const pages = Math.max(1, Math.ceil(line.length / size));
      this.page = Math.min(Math.max(0, this.page), pages - 1);
      const shown = line.slice(this.page * size, (this.page + 1) * size);
      this.visible = shown.length + (focus ? 1 : 0);

      const place = p => {
        const node = this.tile(p, hands.has(p.identity), big && this.phone && p !== focus);
        const cam = (p.isLocal || !audioOnly) && video(p, Source.Camera);
        if (cam) wanted.set(cam, { node, mirror: p.isLocal && mirror });
        node.classList.toggle('film', Boolean(cam));
        return node;
      };
      const nodes = shown.map(place);
      const main = focus ? place(focus) : null;
      this.boxes.forEach((box, id) => { if (!byId.has(id)) { M.leave(box.node, before.get(box.node)); box.node.remove(); this.boxes.delete(id); } });
      this.shared.forEach((box, id) => {
        if (sharing.some(p => p.identity === id)) return;
        if (document.fullscreenElement === box.node) document.exitFullscreen().catch(() => {});
        M.leave(box.node, before.get(box.node));
        box.node.remove(); this.shared.delete(id);
      });
      // Chỉ đụng DOM khi thứ tự thật sự đổi, để hình không chớp và không mất tiêu điểm bàn phím
      const oldMain = this.stage.querySelector(':scope > .tile');
      const focused = document.activeElement;
      if (oldMain !== main) { if (oldMain) oldMain.remove(); if (main) this.stage.prepend(main); }
      if (nodes.length !== this.tiles.children.length || nodes.some((n, i) => this.tiles.children[i] !== n)) this.tiles.replaceChildren(...nodes);
      if (focused !== document.activeElement && focused.isConnected && focused.classList.contains('tile')) focused.focus();

      others.forEach(p => p.trackPublications.forEach(pub => {
        if (pub.track && pub.track.kind === 'audio') wanted.set(pub.track, { node: this.speakers, mirror: false });
      }));
      this.attach(wanted);

      const films = nodes.filter(n => n.classList.contains('film')).length;
      const kind = big ? (side ? 'big side' : 'big') : everyone.length === 1 ? 'solo' : !films ? 'voice' : everyone.length === 2 && films === 1 ? 'pair' : '';
      this.room.className = kind;
      if (this.alone.hidden !== (kind !== 'solo')) {
        if (kind !== 'solo') M.leave(this.alone, before.get(this.alone));
        this.alone.hidden = kind !== 'solo';
      }
      this.pager.hidden = pages < 2;
      this.prev.disabled = this.page === 0;
      this.next.disabled = this.page === pages - 1;
      this.prev.setAttribute('aria-label', t('prevPage'));
      this.next.setAttribute('aria-label', t('nextPage'));
      this.where.textContent = (this.page + 1) + ' / ' + pages;
      if (!big && nodes.length && kind !== 'solo') {
        const w = this.tiles.clientWidth, h = this.tiles.clientHeight;
        const two = kind === 'pair' && pairSizes(w, h);
        const same = two ? null : kind === 'voice' ? voiceGrid(nodes.length, w, h) : bestGrid(nodes.length, w, h);
        nodes.forEach(node => {
          const size = same || (node.classList.contains('film') ? two.film : two.plate);
          node.style.setProperty('--w', size.w + 'px'); node.style.setProperty('--h', size.h + 'px');
        });
      }
      this.glide(before, nodes.concat(main || []), sharing.map(p => [this.shared.get(p.identity).node, this.boxes.get(p.identity).node]));
      return everyone.length;
    }

    /* ---------- Chuyển chỗ mượt: nhớ vị trí đang thấy rồi bay tới vị trí mới ---------- */
    positions() {
      const map = new Map();
      if (M.calm() || !this.room.offsetParent) return map;
      const add = node => { if (node.isConnected && !node.hidden) map.set(node, M.rect(node)); };
      this.boxes.forEach(box => add(box.node));
      this.shared.forEach(box => add(box.node));
      add(this.alone);
      return map;
    }
    /** Trang gọi trước khi mở bảng bên hay đổi khung, để vị trí cũ được nhớ đúng. */
    mark() { this.before = this.positions(); }

    glide(before, nodes, shared) {
      if (M.calm() || !this.room.offsetParent) return;
      const signature = this.room.className + nodes.map(n => n.offsetLeft + ',' + n.offsetTop + ',' + n.offsetWidth + ',' + n.offsetHeight).join('|') + shared.length;
      if (signature === this.signature) return;
      this.signature = signature;
      const view = innerWidth + 'x' + innerHeight;
      const resized = this.view && this.view !== view; // người dùng đang kéo cửa sổ: đứng yên theo cửa sổ
      this.view = view;
      const all = nodes.concat(shared.map(x => x[0]));
      all.forEach(M.land);
      let late = 0;
      nodes.forEach(node => {
        const from = before.get(node) || (this.arrival && node.classList.contains('mine') ? this.arrival : null);
        if (from) { if (!resized) M.flip(node, from); } else M.enter(node, 60 + 45 * late++);
      });
      // Màn hình chia sẻ mở ra từ chính ô của người chia sẻ
      shared.forEach(([node, tile]) => { if (!resized) M.flip(node, before.get(node) || before.get(tile)); });
      if (!this.alone.hidden && !before.has(this.alone) && !this.arrival) M.enter(this.alone, 120);
      this.arrival = null;
    }

    /** Mức tiếng thật: của mình đo từ mic, của người khác do máy chủ báo. Không nói thì bằng 0. */
    levels(mine) {
      this.boxes.forEach(({ node, p }) => {
        if (!node.isConnected) return;
        M.level(node, !p.isMicrophoneEnabled ? 0 : p.isLocal ? mine : p.isSpeaking ? Math.min(1, Math.sqrt(p.audioLevel || 0)) : 0);
      });
    }
    clock(seconds) { this.boxes.forEach(box => { if (box.dial) box.dial.tick(seconds); }); }

    attach(wanted) {
      this.elements.forEach((node, track) => {
        if (wanted.has(track)) return;
        track.detach(node); node.remove(); this.elements.delete(track);
      });
      wanted.forEach((host, track) => {
        let node = this.elements.get(track);
        if (!node) {
          node = track.attach();
          if (track.kind === 'video') { node.muted = true; node.playsInline = true; }
          this.elements.set(track, node);
        }
        node.classList.toggle('mirror', host.mirror);
        if (node.parentNode !== host.node) host.node.prepend(node);
        if (track.kind === 'video' && node.paused) node.play().catch(() => {}); // chuyển chỗ trong trang làm video dừng
      });
    }
  }

  Object.assign(HeliLiveStage, { icon, bestGrid });
  window.HeliLiveStage = HeliLiveStage;
})();
