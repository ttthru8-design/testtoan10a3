/**
 * HeliLiveStage : vẽ người trong phòng. Lưới theo trang, khung lớn cho màn hình chia sẻ hoặc người được ghim.
 * Camera không nằm trên trang đang xem thì không gắn vào trang, nên LiveKit ngừng tải hình đó.
 */
(function () {
  'use strict';
  const LK = window.LivekitClient;
  const Source = LK.Track.Source;
  const { t } = window.HeliLiveText;

  function el(tag, className, ...children) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    node.append(...children);
    return node;
  }

  class HeliLiveStage {
    constructor({ stage, tiles, speakers, pager, onChange }) {
      Object.assign(this, { stage, tiles, speakers, pager, onChange });
      this.elements = new Map(); // track → phần tử, mỗi track đúng một
      this.boxes = new Map();    // identity → ô trong lưới
      this.shared = new Map();   // khóa → khung lớn
      this.order = [];           // thứ tự ổn định của người khác
      this.spoke = new Map();    // identity → lần nói gần nhất
      this.page = 0;
      this.pinned = null;
      this.visible = 0;
      this.prev = el('button'); this.next = el('button'); this.where = el('span');
      this.prev.type = this.next.type = 'button';
      this.prev.textContent = '‹'; this.next.textContent = '›';
      this.prev.onclick = () => { this.page -= 1; onChange(); };
      this.next.onclick = () => { this.page += 1; onChange(); };
      pager.append(this.prev, this.where, this.next);
      document.addEventListener('keydown', e => {
        if (e.key === 'Escape') this.shared.forEach(box => { if (box.node.classList.contains('fill')) this.fullscreen(box.node); });
      });
      window.addEventListener('resize', onChange);
    }

    /** Số ô mỗi trang theo cỡ màn hình; có khung lớn thì lưới thu thành một hàng. */
    pageSize(big) {
      const phone = Math.min(innerWidth, innerHeight) < 600;
      if (big) return phone ? 3 : 5;
      return phone ? 4 : 9;
    }

    /** Ai đang nói mà nằm ở trang sau thì đổi chỗ với người im lặng lâu nhất ở trang đầu. */
    arrange(others, size) {
      const ids = new Set(others.map(p => p.identity));
      this.order = this.order.filter(id => ids.has(id));
      others.forEach(p => {
        if (!this.order.includes(p.identity)) this.order.push(p.identity);
        if (p.isSpeaking) this.spoke.set(p.identity, Date.now());
      });
      this.spoke.forEach((at, id) => { if (!ids.has(id)) this.spoke.delete(id); });
      const seats = Math.max(1, size - 1); // một ô dành cho chính mình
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

    bigBox(key, label) {
      let box = this.shared.get(key);
      if (!box) {
        box = { node: el('figure', 'shared'), title: el('span'), full: el('button') };
        box.full.type = 'button';
        box.full.onclick = () => this.fullscreen(box.node);
        box.node.ondblclick = () => this.fullscreen(box.node);
        box.node.append(el('figcaption', '', box.title, box.full));
        this.stage.append(box.node);
        this.shared.set(key, box);
      }
      box.title.textContent = label;
      box.full.textContent = t(box.node.classList.contains('fill') ? 'small' : 'full');
      return box.node;
    }

    tile(p) {
      let box = this.boxes.get(p.identity);
      if (!box) {
        box = { node: el('button', 'tile'), face: el('span', 'face'), name: el('span', 'name'), net: el('span', 'net') };
        box.node.type = 'button';
        box.node.append(box.face, el('span', 'cap', box.name, box.net));
        box.node.onclick = () => { this.pinned = this.pinned === p.identity ? null : p.identity; this.onChange(); };
        this.boxes.set(p.identity, box);
      }
      const name = p.name || p.identity;
      const weak = p.connectionQuality === 'poor' || p.connectionQuality === 'lost';
      box.face.textContent = name.trim().split(/\s+/).pop().charAt(0).toUpperCase();
      box.name.textContent = name + (p.isLocal ? ' (' + t('you') + ')' : '');
      box.net.textContent = weak ? t('weak') : '';
      box.node.classList.toggle('speaking', p.isSpeaking);
      box.node.classList.toggle('muted', !p.isMicrophoneEnabled);
      box.node.setAttribute('aria-pressed', String(this.pinned === p.identity));
      box.node.setAttribute('aria-label', [box.name.textContent, t(p.isMicrophoneEnabled ? 'tMicOn' : 'tMicOff'), t(p.isCameraEnabled ? 'tCamOn' : 'tCamOff'), weak ? t('weak') : '', t('pin')].filter(Boolean).join(', '));
      return box.node;
    }

    render(room, { mirror, audioOnly }) {
      const others = room ? [...room.remoteParticipants.values()] : [];
      const everyone = room ? [room.localParticipant, ...others] : [];
      const byId = new Map(everyone.map(p => [p.identity, p]));
      if (!byId.has(this.pinned)) this.pinned = null;
      const video = (p, source) => {
        const pub = p.getTrackPublication(source);
        return pub && pub.track && !pub.isMuted ? pub.track : null;
      };
      const wanted = new Map();
      const big = new Set();

      // Khung lớn: màn hình được chia sẻ trước, không có thì tới người được ghim
      others.forEach(p => {
        const track = video(p, Source.ScreenShare);
        if (!track) return;
        big.add('screen:' + p.identity);
        wanted.set(track, { node: this.bigBox('screen:' + p.identity, t('sharedBy') + ' ' + (p.name || p.identity)), mirror: false });
      });
      const pinned = byId.get(this.pinned);
      const pinnedCam = !big.size && pinned && (pinned.isLocal || !audioOnly) && video(pinned, Source.Camera);
      if (pinnedCam) {
        big.add('cam:' + this.pinned);
        wanted.set(pinnedCam, { node: this.bigBox('cam:' + this.pinned, pinned.name || pinned.identity), mirror: pinned.isLocal && mirror });
      }

      const size = this.pageSize(big.size > 0);
      this.arrange(others, size);
      const line = room ? [room.localParticipant, ...this.order.map(id => byId.get(id))] : [];
      const pages = Math.max(1, Math.ceil(line.length / size));
      this.page = Math.min(Math.max(0, this.page), pages - 1);
      const shown = line.slice(this.page * size, (this.page + 1) * size);
      this.visible = shown.length;

      const nodes = shown.map(p => {
        const node = this.tile(p);
        const cam = (p.isLocal || !audioOnly) && video(p, Source.Camera);
        if (cam && !wanted.has(cam)) wanted.set(cam, { node, mirror: p.isLocal && mirror });
        return node;
      });
      this.boxes.forEach((box, id) => { if (!byId.has(id)) this.boxes.delete(id); });
      // Chỉ đụng DOM khi thứ tự thật sự đổi, để hình không chớp và không mất tiêu điểm bàn phím
      if (nodes.length !== this.tiles.children.length || nodes.some((n, i) => this.tiles.children[i] !== n)) this.tiles.replaceChildren(...nodes);

      others.forEach(p => p.trackPublications.forEach(pub => {
        if (pub.track && pub.track.kind === 'audio') wanted.set(pub.track, { node: this.speakers, mirror: false });
      }));
      this.attach(wanted);

      this.shared.forEach((box, key) => {
        if (big.has(key)) return;
        if (document.fullscreenElement === box.node) document.exitFullscreen().catch(() => {});
        box.node.remove(); this.shared.delete(key);
      });

      const portrait = innerHeight > innerWidth;
      const n = shown.length;
      const cols = big.size ? size : n === 1 ? 1 : portrait && innerWidth < 600 ? (n < 3 ? 1 : 2) : n < 5 ? 2 : 3;
      this.tiles.style.setProperty('--cols', cols);
      this.tiles.parentNode.classList.toggle('has-stage', big.size > 0);
      this.pager.hidden = pages < 2;
      this.prev.disabled = this.page === 0;
      this.next.disabled = this.page === pages - 1;
      this.prev.setAttribute('aria-label', t('prevPage'));
      this.next.setAttribute('aria-label', t('nextPage'));
      this.where.textContent = (this.page + 1) + ' / ' + pages;
      return line.length;
    }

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
        if (node.parentNode !== host.node) {
          host.node.prepend(node);
          if (track.kind === 'video') node.play().catch(() => {}); // chuyển chỗ trong trang làm video dừng
        }
      });
    }
  }

  window.HeliLiveStage = HeliLiveStage;
})();
