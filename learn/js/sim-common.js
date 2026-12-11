// learn/js/sim-common.js
// High-End Physics Lab Graphics Engine, HiDPI Canvas Helper, Particle Systems, 
// Telemetry HUD, Draggable Digital Caliper Ruler, and Mission Challenge System

(function() {
  'use strict';

  // 1. HiDPI Canvas Scaling
  function setupHiDPI(canvas) {
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    const w = rect.width || canvas.clientWidth || 800;
    const h = rect.height || canvas.clientHeight || 420;

    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);

    const ctx = canvas.getContext('2d');
    ctx.setTransform(1, 0, 0, 1, 0, 0); // reset
    ctx.scale(dpr, dpr);

    return { ctx, width: w, height: h, dpr };
  }

  // 2. High-Tech Dark Lab Grid Background
  function drawLabGrid(ctx, w, h, step = 40, theme = 'dark') {
    ctx.save();
    // Deep Sci-Fi Lab Background
    const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
    bgGrad.addColorStop(0, '#090d16');
    bgGrad.addColorStop(1, '#0e1626');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    // Subtle Grid Lines
    ctx.lineWidth = 1;
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.05)';
    ctx.beginPath();
    for (let x = 0; x <= w; x += step) {
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
    }
    for (let y = 0; y <= h; y += step) {
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
    }
    ctx.stroke();

    // Major Grid Lines (every 4 steps)
    ctx.strokeStyle = 'rgba(99, 102, 241, 0.12)';
    ctx.beginPath();
    for (let x = 0; x <= w; x += step * 4) {
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
    }
    for (let y = 0; y <= h; y += step * 4) {
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
    }
    ctx.stroke();

    ctx.restore();
  }

  // 3. Neon Glowing Vector with Arrowhead
  function drawNeonVector(ctx, fromX, fromY, toX, toY, color = '#06b6d4', label = '', value = '') {
    const dx = toX - fromX;
    const dy = toY - fromY;
    const len = Math.hypot(dx, dy);
    if (len < 3) return;

    ctx.save();
    ctx.shadowColor = color;
    ctx.shadowBlur = 10;
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = 2.5;
    ctx.lineCap = 'round';

    // Main line
    ctx.beginPath();
    ctx.moveTo(fromX, fromY);
    ctx.lineTo(toX, toY);
    ctx.stroke();

    // Arrowhead
    const angle = Math.atan2(dy, dx);
    const arrowSize = 8;
    ctx.beginPath();
    ctx.moveTo(toX, toY);
    ctx.lineTo(
      toX - arrowSize * Math.cos(angle - Math.PI / 6),
      toY - arrowSize * Math.sin(angle - Math.PI / 6)
    );
    ctx.lineTo(
      toX - arrowSize * Math.cos(angle + Math.PI / 6),
      toY - arrowSize * Math.sin(angle + Math.PI / 6)
    );
    ctx.closePath();
    ctx.fill();

    // Label & Value Tag
    if (label || value) {
      ctx.shadowBlur = 0;
      const midX = (fromX + toX) / 2 + Math.cos(angle - Math.PI / 2) * 14;
      const midY = (fromY + toY) / 2 + Math.sin(angle - Math.PI / 2) * 14;

      ctx.font = 'bold 11px system-ui, -apple-system, sans-serif';
      const text = label + (value ? ` = ${value}` : '');
      const tm = ctx.measureText(text);

      ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
      ctx.strokeStyle = color;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(midX - tm.width / 2 - 5, midY - 9, tm.width + 10, 18, 5);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(text, midX, midY);
    }

    ctx.restore();
  }

  // 4. High-Performance Particle Engine
  class ParticleEngine {
    constructor() {
      this.particles = [];
    }

    // Emit sparks / smoke / burst
    emit(x, y, count = 10, options = {}) {
      const {
        color = '#f59e0b',
        speed = 2,
        life = 40,
        size = 3,
        spread = Math.PI * 2,
        angle = 0,
        gravity = 0.05,
        fade = true
      } = options;

      for (let i = 0; i < count; i++) {
        const a = angle + (Math.random() - 0.5) * spread;
        const s = speed * (0.3 + Math.random() * 0.7);
        this.particles.push({
          x,
          y,
          vx: Math.cos(a) * s,
          vy: Math.sin(a) * s,
          life: life,
          maxLife: life,
          size: size * (0.6 + Math.random() * 0.8),
          color,
          gravity,
          fade
        });
      }
    }

    // Explosion fireworks on target hit
    burst(x, y, count = 35) {
      const colors = ['#38bdf8', '#818cf8', '#f43f5e', '#fbbf24', '#34d399'];
      colors.forEach(c => {
        this.emit(x, y, Math.round(count / colors.length), {
          color: c,
          speed: 4.5,
          life: 45,
          size: 3.5,
          gravity: 0.08
        });
      });
    }

    updateAndDraw(ctx) {
      if (this.particles.length === 0) return;
      ctx.save();
      for (let i = this.particles.length - 1; i >= 0; i--) {
        const p = this.particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.life--;

        if (p.life <= 0) {
          this.particles.splice(i, 1);
          continue;
        }

        const alpha = p.fade ? (p.life / p.maxLife) : 1;
        ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 6;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * (p.life / p.maxLife), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    clear() {
      this.particles = [];
    }
  }

  // 5. Draggable Digital Laser Caliper Ruler
  class InteractiveRuler {
    constructor(canvas) {
      this.canvas = canvas;
      this.enabled = false;
      this.p1 = { x: 80, y: 150 };
      this.p2 = { x: 260, y: 150 };
      this.activePoint = null;
      this.scaleMetersPerPixel = 1 / 8; // Default scale

      this.initEvents();
    }

    setScale(mPerPx) {
      this.scaleMetersPerPixel = mPerPx;
    }

    initEvents() {
      const getPos = (e) => {
        const rect = this.canvas.getBoundingClientRect();
        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        const clientY = e.touches ? e.touches[0].clientY : e.clientY;
        return {
          x: clientX - rect.left,
          y: clientY - rect.top
        };
      };

      const onStart = (e) => {
        if (!this.enabled) return;
        const pos = getPos(e);
        const d1 = Math.hypot(pos.x - this.p1.x, pos.y - this.p1.y);
        const d2 = Math.hypot(pos.x - this.p2.x, pos.y - this.p2.y);
        if (d1 < 22) {
          this.activePoint = 'p1';
          if (e.cancelable) e.preventDefault();
        } else if (d2 < 22) {
          this.activePoint = 'p2';
          if (e.cancelable) e.preventDefault();
        }
      };

      const onMove = (e) => {
        if (!this.enabled || !this.activePoint) return;
        const pos = getPos(e);
        if (this.activePoint === 'p1') {
          this.p1.x = Math.max(10, Math.min(this.canvas.clientWidth - 10, pos.x));
          this.p1.y = Math.max(10, Math.min(this.canvas.clientHeight - 10, pos.y));
        } else if (this.activePoint === 'p2') {
          this.p2.x = Math.max(10, Math.min(this.canvas.clientWidth - 10, pos.x));
          this.p2.y = Math.max(10, Math.min(this.canvas.clientHeight - 10, pos.y));
        }
        if (e.cancelable) e.preventDefault();
      };

      const onEnd = () => {
        this.activePoint = null;
      };

      this.canvas.addEventListener('mousedown', onStart);
      window.addEventListener('mousemove', onMove);
      window.addEventListener('mouseup', onEnd);

      this.canvas.addEventListener('touchstart', onStart, { passive: false });
      window.addEventListener('touchmove', onMove, { passive: false });
      window.addEventListener('touchend', onEnd);
    }

    draw(ctx) {
      if (!this.enabled) return;
      ctx.save();

      const dx = this.p2.x - this.p1.x;
      const dy = this.p2.y - this.p1.y;
      const distPx = Math.hypot(dx, dy);
      const distM = (distPx * this.scaleMetersPerPixel).toFixed(2);
      const deltaX_M = (Math.abs(dx) * this.scaleMetersPerPixel).toFixed(2);
      const deltaY_M = (Math.abs(dy) * this.scaleMetersPerPixel).toFixed(2);

      // Measurement dashed line
      ctx.shadowColor = '#38bdf8';
      ctx.shadowBlur = 8;
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.moveTo(this.p1.x, this.p1.y);
      ctx.lineTo(this.p2.x, this.p2.y);
      ctx.stroke();
      ctx.setLineDash([]);

      // End Calipers
      [this.p1, this.p2].forEach((p, idx) => {
        ctx.fillStyle = idx === 0 ? '#38bdf8' : '#818cf8';
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 8, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 12, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 10px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(idx === 0 ? 'A' : 'B', p.x, p.y);
      });

      // Digital Readout Tag at midpoint
      const midX = (this.p1.x + this.p2.x) / 2;
      const midY = (this.p1.y + this.p2.y) / 2 - 18;

      ctx.shadowBlur = 0;
      const label = `📏 AB = ${distM} m (Δx: ${deltaX_M}m, Δy: ${deltaY_M}m)`;
      ctx.font = 'bold 11px monospace';
      const tm = ctx.measureText(label);

      ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(midX - tm.width / 2 - 8, midY - 10, tm.width + 16, 22, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#38bdf8';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, midX, midY + 1);

      ctx.restore();
    }
  }

  // 6. Mission Challenge System with XP & Badges
  const MissionManager = {
    getCompletedMissions: function() {
      try {
        return JSON.parse(localStorage.getItem('vl10_sim_missions') || '{}');
      } catch (e) {
        return {};
      }
    },

    isCompleted: function(missionId) {
      const done = this.getCompletedMissions();
      return !!done[missionId];
    },

    completeMission: function(missionId, title, xp = 50) {
      const done = this.getCompletedMissions();
      if (done[missionId]) return; // already done

      done[missionId] = {
        title,
        xp,
        date: new Date().toISOString()
      };
      localStorage.setItem('vl10_sim_missions', JSON.stringify(done));

      // Play Sound Fanfare
      if (window.SimAudio) window.SimAudio.playVictory();

      // Show Banner Celebration
      this.showCelebrationBanner(title, xp);
    },

    showCelebrationBanner: function(title, xp) {
      let banner = document.getElementById('simCelebrationBanner');
      if (!banner) {
        banner = document.createElement('div');
        banner.id = 'simCelebrationBanner';
        banner.className = 'fixed top-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 pointer-events-none';
        document.body.appendChild(banner);
      }

      banner.innerHTML = `
        <div class="p-4 sm:p-5 rounded-3xl bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 text-white shadow-2xl border-2 border-amber-200 flex items-center gap-4 animate-bounce">
          <div class="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center text-2xl shrink-0">
            🏆
          </div>
          <div>
            <div class="text-[11px] font-black uppercase tracking-wider text-amber-100 flex items-center gap-1.5">
              <span>THỬ THÁCH VẬT LÍ HOÀN THÀNH!</span>
              <span class="bg-white/20 px-2 py-0.5 rounded-full font-mono">+${xp} XP</span>
            </div>
            <div class="text-base font-extrabold text-white mt-0.5">
              ${title}
            </div>
          </div>
        </div>
      `;

      setTimeout(() => {
        banner.innerHTML = '';
      }, 5000);
    }
  };

  window.SimLabEngine = {
    setupHiDPI,
    drawLabGrid,
    drawNeonVector,
    ParticleEngine,
    InteractiveRuler,
    MissionManager
  };
})();
