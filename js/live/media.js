/**
 * HeliLiveMedia : chia mạng và sức máy giữa tiếng, màn hình chia sẻ và camera. Không đụng DOM.
 *
 * Thứ tự giữ khi thiếu: tiếng → chữ trên màn hình chia sẻ → camera.
 * Số đo làm căn cứ: docs/live-classroom/05-media-report.md
 */
(function () {
  'use strict';
  const PHONE = matchMedia('(pointer: coarse)').matches && Math.min(screen.width, screen.height) < 600;

  /* Trình duyệt cấp mạng cho bản nhỏ trước, còn dư mới bật bản nét. Đo ở đường gửi 1,5 Mbps: ba bản (180p, 360p, 720p) thì 720p
     không bao giờ bật nổi; chỉ hai bản thì 720p lên sau 6 giây và giữ được. */
  const SMALL = [640, 360, 350000, 20];
  const HD720 = { size: { width: 1280, height: 720, frameRate: PHONE ? 24 : 30 }, bitrate: 1700000, layers: [SMALL] };
  const CAMERA = {
    auto: HD720,
    standard: HD720, // khác Tự động ở chỗ không tự giảm khi máy nóng lúc không chia sẻ
    hd: { size: { width: 1920, height: 1080, frameRate: 30 }, bitrate: 3000000, layers: [SMALL, [1280, 720, 1200000, 30]] }
  };

  /* Chữ cần đủ điểm ảnh, phim cần đủ hình mỗi giây. level 1 là khi máy hoặc mạng không theo kịp. */
  const DOC = [{ width: 1920, height: 1080, frameRate: 15 }, { width: 1280, height: 720, frameRate: 15 }];
  const SCREEN = {
    auto: { sizes: DOC, bitrate: 2500000, hint: 'detail', keep: 'maintain-resolution', adapt: true },
    sharp: { sizes: DOC, bitrate: 2500000, hint: 'detail', keep: 'maintain-resolution', adapt: false },
    fast: { sizes: [{ width: 1280, height: 720, frameRate: 30 }], bitrate: 2500000, hint: 'motion', keep: 'balanced', adapt: false }
  };

  const HURT_TICKS = 3, CALM_TICKS = 10, MAX_CALM = 60; // mỗi nhịp 2 giây: chịu 6 giây mới giảm, yên 20 giây mới nâng
  const CAMERA_LEVELS = [[1, 1], [0.6, 0.67], [0.35, 0.5]]; // phần bitrate và số hình còn lại của bản nét

  /** Quyết định thuần túy từ số đo, nên thử được mà không cần mạng. */
  class Balancer {
    constructor() { this.reset(); }
    reset() { this.cam = 0; this.screen = 0; this.hurt = 0; this.calm = 0; this.need = CALM_TICKS; this.raisedAt = -Infinity; this.tick = 0; this.why = null; }

    /** cam, screen: { limit, ms, budget, fps } hoặc null khi đang tắt; lost: % gói tiếng gửi đi bị mất. */
    feed({ cam, screen, lost, adaptScreen, holdCamera }) {
      this.tick += 1;
      const slow = x => Boolean(x) && x.ms != null && x.ms > x.budget * 0.8; // nén một hình lâu gần bằng khoảng cách hai hình
      const cpu = Boolean(screen && screen.limit === 'cpu') || slow(screen) || Boolean(cam && cam.limit === 'cpu') || slow(cam);
      const net = lost > 5 || Boolean(screen && screen.limit === 'bandwidth');
      const hurting = cpu || net;
      if (!cam) this.cam = 0;
      if (!screen) this.screen = 0;
      if (hurting) { this.calm = 0; this.hurt += 1; } else { this.hurt = 0; this.calm += 1; }

      // Màn hình đang khựng thật (thiếu mạng và chưa tới 60% số hình): nhường ngay trong một nhịp, không chờ
      if (screen && adaptScreen && !this.screen && screen.limit === 'bandwidth' && screen.fps < DOC[0].frameRate * 0.6) {
        if (this.tick - this.raisedAt < 15) this.need = Math.min(MAX_CALM, this.need * 2);
        this.screen = 1; if (cam) this.cam = Math.max(1, this.cam);
        this.hurt = 0; this.why = 'net';
      } else if (this.hurt >= HURT_TICKS) {
        this.hurt = 0;
        if (this.tick - this.raisedAt < 15) this.need = Math.min(MAX_CALM, this.need * 2); // vừa nâng đã khổ: lần sau chờ lâu hơn
        const canCam = cam && this.cam < 2 && (screen || lost > 5 || !holdCamera);
        if (canCam) { this.cam += 1; this.why = cpu ? 'cpu' : 'net'; }
        else if (screen && adaptScreen && !this.screen) { this.screen = 1; this.why = cpu ? 'cpu' : 'net'; }
      } else if (this.calm >= this.need && (this.cam || this.screen)) {
        this.calm = 0; this.raisedAt = this.tick;
        if (this.screen) this.screen = 0; else this.cam -= 1; // chữ được trả lại trước
      } else if (this.calm > MAX_CALM * 2) this.need = CALM_TICKS;
      if (!this.cam && !this.screen) this.why = null;
      return { cam: this.cam, screen: this.screen, why: this.why };
    }
  }

  /** Bình thường chỉ hạ bản nét nhất. Đang chia sẻ màn hình thì mọi người chỉ xem bản 360p, nên hạ cả bản đó mới nhường được mạng. */
  async function limitCamera(sender, preset, level, sharing) {
    if (!sender) return;
    const params = sender.getParameters();
    const full = preset.layers.map(l => [l[2], l[3]]).concat([[preset.bitrate, preset.size.frameRate]]);
    if (!params.encodings || params.encodings.length !== full.length) return;
    let changed = false;
    params.encodings.forEach((e, i) => {
      const [rate, fps] = CAMERA_LEVELS[i === full.length - 1 || sharing ? level : 0];
      const bitrate = Math.round(full[i][0] * rate), frames = Math.round(full[i][1] * fps);
      if (e.maxBitrate === bitrate && e.maxFramerate === frames) return;
      e.maxBitrate = bitrate; e.maxFramerate = frames; changed = true;
    });
    if (changed) await sender.setParameters(params);
  }

  window.HeliLiveMedia = { PHONE, CAMERA, SCREEN, Balancer, limitCamera };
})();
