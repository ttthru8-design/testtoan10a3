// learn/js/sim-s3.js
// Simulation 3 (Bài 12): Pháo Đài Ném Xiên & Đạn Đạo Neon 2D
// HiDPI Canvas, Velocity Decomposition (vx, vy, v), 45° Max Range, Target Bullseye & Explosion Particles

(function() {
  'use strict';

  let canvas, ctx, canvasWidth = 800, canvasHeight = 440;
  let animId = null;
  let isRunning = false;
  let isSlowMo = false;
  let particles = null;
  let ruler = null;

  let state = {
    v0: 25,           // initial velocity (m/s)
    angleDeg: 45,     // launch angle (degrees)
    h0: 0,            // launch height (meters)
    g: 10,            // gravity (m/s^2)
    showVectors: true,
    showGhostTrails: true,
    
    // Target
    hasTarget: true,
    targetX: 62.5,    // meters
    targetY: 0,
    targetHit: false,

    // Runtime
    t: 0,
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    trajectory: [],   // active trajectory [{x, y}]
    savedTrails: [],  // [{angle, v0, points: [{x, y}], color}]
    landed: false,
    maxH: 0,
    rangeL: 0,
    activeChallenge: null
  };

  const SCALE = 6.5; // 1 meter = 6.5 pixels

  function initSim(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    particles = new window.SimLabEngine.ParticleEngine();

    container.innerHTML = `
      <div class="space-y-4">
        <!-- Top Toolbar -->
        <div class="flex flex-wrap items-center justify-between gap-3 p-4 bg-slate-900 text-white rounded-3xl border border-slate-800 shadow-xl">
          <div class="flex items-center gap-2">
            <button id="s3-fireBtn" class="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 active:scale-95 text-white rounded-2xl text-xs font-black flex items-center gap-1.5 transition shadow-lg shadow-indigo-600/30 cursor-pointer">
              <i data-lucide="crosshair" class="w-4 h-4"></i>
              <span id="s3-fireText">Khai hỏa</span>
            </button>
            <button id="s3-slowBtn" class="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 active:scale-95 text-slate-300 rounded-2xl text-xs font-bold transition cursor-pointer">
              Tua chậm 0.25x
            </button>
            <button id="s3-resetBtn" class="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 active:scale-95 text-slate-300 rounded-2xl text-xs font-bold transition cursor-pointer">
              Đặt lại
            </button>
            <button id="s3-clearTrailsBtn" class="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-200 rounded-2xl text-xs font-semibold transition cursor-pointer" title="Xóa các đường quỹ đạo cũ">
              Xóa vết cũ
            </button>
          </div>

          <!-- Enrich Controls -->
          <div class="flex flex-wrap items-center gap-3 text-xs">
            <button id="simMuteToggleBtn" onclick="window.SimAudio.toggleMute()" class="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 rounded-xl text-xs font-bold flex items-center gap-1.5 transition cursor-pointer border border-slate-700">
              <i data-lucide="${window.SimAudio.isMuted() ? 'volume-x' : 'volume-2'}" class="w-4 h-4 ${window.SimAudio.isMuted() ? 'text-rose-400' : 'text-emerald-400'}"></i>
              <span>${window.SimAudio.isMuted() ? 'Âm thanh: Tắt' : 'Âm thanh: Bật'}</span>
            </button>
            <button id="s3-rulerBtn" class="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 rounded-xl text-xs font-bold flex items-center gap-1.5 transition cursor-pointer border border-slate-700">
              <i data-lucide="ruler" class="w-4 h-4 text-cyan-400"></i>
              <span>Thước đo</span>
            </button>
            <label class="flex items-center gap-1.5 cursor-pointer text-slate-300">
              <input type="checkbox" id="s3-vecToggle" checked class="rounded text-indigo-500">
              <span>Phân tích vectơ $\\vec{v}_x, \\vec{v}_y$</span>
            </label>
          </div>
        </div>

        <!-- Telemetry HUD & Canvas -->
        <div class="relative bg-slate-950 rounded-3xl overflow-hidden border border-slate-800 shadow-2xl">
          <!-- Floating Telemetry HUD -->
          <div class="absolute top-3 left-4 right-4 z-10 flex flex-wrap items-center justify-between gap-2 pointer-events-none text-xs font-mono text-white">
            <div class="flex items-center gap-3 bg-slate-900/85 backdrop-blur-md px-3.5 py-1.5 rounded-2xl border border-slate-700/60 shadow-lg">
              <div><span class="text-slate-400">⏱️ t:</span> <span id="s3-tDisp" class="text-amber-400 font-bold">0.00s</span></div>
              <div class="border-l border-slate-700 pl-2"><span class="text-slate-400">TẦM XA L:</span> <span id="s3-lDisp" class="text-emerald-400 font-bold">0.0m</span></div>
              <div class="border-l border-slate-700 pl-2"><span class="text-slate-400">ĐỘ CAO H:</span> <span id="s3-hDisp" class="text-cyan-400 font-bold">0.0m</span></div>
            </div>
            <div class="flex items-center gap-3 bg-slate-900/85 backdrop-blur-md px-3.5 py-1.5 rounded-2xl border border-slate-700/60 shadow-lg">
              <div><span class="text-slate-400">vx:</span> <span id="s3-vxDisp" class="text-cyan-300 font-bold">17.7</span> m/s</div>
              <div class="border-l border-slate-700 pl-2"><span class="text-slate-400">vy:</span> <span id="s3-vyDisp" class="text-amber-300 font-bold">17.7</span> m/s</div>
              <div class="border-l border-slate-700 pl-2"><span class="text-slate-400">v:</span> <span id="s3-vDisp" class="text-indigo-300 font-bold">25.0</span> m/s</div>
            </div>
          </div>

          <canvas id="s3-canvas" class="w-full h-[410px] block cursor-crosshair"></canvas>
        </div>

        <!-- Sliders & Challenges -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-4 text-xs">
          <!-- Sliders -->
          <div class="lg:col-span-2 p-5 bg-white rounded-3xl border border-slate-200 shadow-xs space-y-4">
            <div class="flex items-center justify-between border-b border-slate-100 pb-2.5">
              <span class="font-extrabold text-slate-900 uppercase tracking-wide flex items-center gap-1.5">
                <i data-lucide="sliders" class="w-4 h-4 text-indigo-600"></i>
                Điều khiển nòng pháo đạn đạo
              </span>
              <span class="text-[11px] text-slate-500">Điều chỉnh góc $\\alpha$ & vận tốc $v_0$</span>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <!-- Angle Slider -->
              <div class="space-y-1.5">
                <div class="flex justify-between font-bold">
                  <span class="text-slate-700">Góc bắn $\\alpha$:</span>
                  <span id="s3-angleVal" class="text-indigo-600 font-mono">45° (Tầm xa cực đại)</span>
                </div>
                <input type="range" id="s3-angleSlider" min="0" max="90" step="1" value="45" class="w-full accent-indigo-600">
                <div class="flex justify-between text-[10px] text-slate-400">
                  <span>0° (Ném ngang)</span><span>45° (Max)</span><span>90° (Thẳng đứng)</span>
                </div>
              </div>

              <!-- v0 Slider -->
              <div class="space-y-1.5">
                <div class="flex justify-between font-bold">
                  <span class="text-slate-700">Vận tốc $v_0$:</span>
                  <span id="s3-v0Val" class="text-indigo-600 font-mono">25 m/s (90 km/h)</span>
                </div>
                <input type="range" id="s3-v0Slider" min="5" max="35" step="1" value="25" class="w-full accent-indigo-600">
                <div class="flex justify-between text-[10px] text-slate-400">
                  <span>5 m/s</span><span>35 m/s (126 km/h)</span>
                </div>
              </div>

              <!-- h0 Slider -->
              <div class="space-y-1.5">
                <div class="flex justify-between font-bold">
                  <span class="text-slate-700">Độ cao bệ $h_0$:</span>
                  <span id="s3-h0Val" class="text-indigo-600 font-mono">0 m (Mặt đất)</span>
                </div>
                <input type="range" id="s3-h0Slider" min="0" max="25" step="1" value="0" class="w-full accent-indigo-600">
                <div class="flex justify-between text-[10px] text-slate-400">
                  <span>0m</span><span>25m (Vách đá)</span>
                </div>
              </div>
            </div>

            <!-- Quick Comparison Presets -->
            <div class="pt-2 border-t border-slate-100 flex flex-wrap items-center gap-2">
              <span class="font-bold text-slate-800">So sánh góc kinh điển:</span>
              <button onclick="window.SIM_S3.loadPreset(45)" class="px-2.5 py-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-lg font-semibold transition cursor-pointer">
                🎯 Góc 45° (Max L)
              </button>
              <button onclick="window.SIM_S3.loadPreset(30)" class="px-2.5 py-1 bg-cyan-50 hover:bg-cyan-100 text-cyan-800 rounded-lg font-semibold transition cursor-pointer">
                📐 Góc 30°
              </button>
              <button onclick="window.SIM_S3.loadPreset(60)" class="px-2.5 py-1 bg-amber-50 hover:bg-amber-100 text-amber-800 rounded-lg font-semibold transition cursor-pointer">
                📐 Góc 60° (Phụ với 30°)
              </button>
              <button onclick="window.SIM_S3.loadPreset(0, 20)" class="px-2.5 py-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 rounded-lg font-semibold transition cursor-pointer">
                🏔️ Ném ngang từ 20m
              </button>
            </div>
          </div>

          <!-- Mission Challenges Panel -->
          <div class="p-5 bg-gradient-to-br from-indigo-950 via-slate-900 to-slate-950 text-white rounded-3xl border border-indigo-800/40 shadow-lg space-y-3.5">
            <div class="flex items-center justify-between border-b border-indigo-800/50 pb-2.5">
              <span class="font-extrabold uppercase tracking-wide text-amber-400 flex items-center gap-1.5">
                🏆 Thử Thách Pháo Thủ
              </span>
              <span class="text-[10px] bg-indigo-800/80 px-2 py-0.5 rounded-full font-mono text-indigo-200">
                Ném Xiên 2D
              </span>
            </div>

            <div class="space-y-3">
              <!-- Mission 1 -->
              <div id="s3-m1Card" class="p-3 rounded-2xl bg-slate-800/80 border border-slate-700 hover:border-indigo-400 transition space-y-1.5">
                <div class="flex items-center justify-between">
                  <span class="font-bold text-slate-200">Nhiệm vụ 1: Bắn trúng hồng tâm 80m</span>
                  <span id="s3-m1Status" class="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-slate-700 text-slate-300">Chưa xong</span>
                </div>
                <p class="text-[11px] text-slate-400 leading-relaxed">
                  Bia mục tiêu đặt ở $x = 80\\text{m}$. Hãy tính toán để bắn trúng hồng tâm (Gợi ý: Chọn góc $45^\\circ$ để $L = \\frac{v_0^2}{g} = 80\\text{m} \\Rightarrow v_0 \\approx 28.3\\text{ m/s}$).
                </p>
                <button onclick="window.SIM_S3.startChallenge('m1')" class="mt-1 px-3 py-1 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold cursor-pointer transition">
                  Nhận nhiệm vụ
                </button>
              </div>

              <!-- Mission 2 -->
              <div id="s3-m2Card" class="p-3 rounded-2xl bg-slate-800/80 border border-slate-700 hover:border-indigo-400 transition space-y-1.5">
                <div class="flex items-center justify-between">
                  <span class="font-bold text-slate-200">Nhiệm vụ 2: Cặp góc phụ nhau 30° - 60°</span>
                  <span id="s3-m2Status" class="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-slate-700 text-slate-300">Chưa xong</span>
                </div>
                <p class="text-[11px] text-slate-400 leading-relaxed">
                  Bắn một phát ở $30^\\circ$ rồi bắn tiếp ở $60^\\circ$ cùng vận tốc $v_0 = 25\\text{ m/s}$ để kiểm chứng hai phát đạn rơi cùng một vị trí tầm xa!
                </p>
                <button onclick="window.SIM_S3.startChallenge('m2')" class="mt-1 px-3 py-1 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold cursor-pointer transition">
                  Nhận nhiệm vụ
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    canvas = document.getElementById('s3-canvas');
    if (!canvas) return;

    ruler = new window.SimLabEngine.InteractiveRuler(canvas);
    ruler.setScale(1 / SCALE);

    resizeCanvas();
    bindEvents();
    checkMissionStatuses();
    resetSim();
  }

  function resizeCanvas() {
    if (!canvas) return;
    const res = window.SimLabEngine.setupHiDPI(canvas);
    ctx = res.ctx;
    canvasWidth = res.width;
    canvasHeight = res.height;
    draw();
  }

  function bindEvents() {
    window.addEventListener('resize', resizeCanvas);

    const fireBtn = document.getElementById('s3-fireBtn');
    fireBtn.addEventListener('click', () => {
      if (!isRunning) {
        // Start firing
        resetSim();
        isRunning = true;
        fireBtn.classList.remove('bg-indigo-600');
        fireBtn.classList.add('bg-rose-600');
        document.getElementById('s3-fireText').textContent = 'Đang bắn...';

        // Play cannon blast sound & muzzle smoke particles
        window.SimAudio.playCannonFire();
        const originX = 50;
        const groundY = canvasHeight - 50;
        const startY = groundY - state.h0 * SCALE;
        particles.emit(originX + 15, startY - 10, 25, {
          color: '#fbbf24',
          speed: 4,
          life: 25,
          size: 4,
          spread: 0.6,
          angle: -state.angleDeg * Math.PI / 180
        });

        loop();
      } else {
        isRunning = false;
        fireBtn.classList.remove('bg-rose-600');
        fireBtn.classList.add('bg-indigo-600');
        document.getElementById('s3-fireText').textContent = 'Khai hỏa';
      }
    });

    document.getElementById('s3-slowBtn').addEventListener('click', (e) => {
      isSlowMo = !isSlowMo;
      e.target.classList.toggle('bg-amber-600', isSlowMo);
      e.target.classList.toggle('text-white', isSlowMo);
      e.target.textContent = isSlowMo ? 'Tốc độ 1.0x' : 'Tua chậm 0.25x';
    });

    document.getElementById('s3-resetBtn').addEventListener('click', resetSim);

    document.getElementById('s3-clearTrailsBtn').addEventListener('click', () => {
      state.savedTrails = [];
      draw();
    });

    document.getElementById('s3-rulerBtn').addEventListener('click', (e) => {
      ruler.enabled = !ruler.enabled;
      e.currentTarget.classList.toggle('bg-cyan-700', ruler.enabled);
      e.currentTarget.classList.toggle('text-white', ruler.enabled);
      draw();
    });

    document.getElementById('s3-vecToggle').addEventListener('change', (e) => {
      state.showVectors = e.target.checked;
      draw();
    });

    // Sliders
    const aSlider = document.getElementById('s3-angleSlider');
    aSlider.addEventListener('input', (e) => {
      state.angleDeg = parseFloat(e.target.value);
      document.getElementById('s3-angleVal').textContent = `${state.angleDeg}°${state.angleDeg === 45 ? ' (Tầm xa cực đại)' : ''}`;
      if (!isRunning) resetSim();
    });

    const v0Slider = document.getElementById('s3-v0Slider');
    v0Slider.addEventListener('input', (e) => {
      state.v0 = parseFloat(e.target.value);
      document.getElementById('s3-v0Val').textContent = `${state.v0} m/s (${Math.round(state.v0 * 3.6)} km/h)`;
      if (!isRunning) resetSim();
    });

    const h0Slider = document.getElementById('s3-h0Slider');
    h0Slider.addEventListener('input', (e) => {
      state.h0 = parseFloat(e.target.value);
      document.getElementById('s3-h0Val').textContent = `${state.h0} m`;
      if (!isRunning) resetSim();
    });
  }

  function resetSim() {
    if (animId) cancelAnimationFrame(animId);
    isRunning = false;

    const fireBtn = document.getElementById('s3-fireBtn');
    if (fireBtn) {
      fireBtn.classList.remove('bg-rose-600');
      fireBtn.classList.add('bg-indigo-600');
      document.getElementById('s3-fireText').textContent = 'Khai hỏa';
    }

    // Save previous trajectory if it landed
    if (state.trajectory.length > 5 && state.landed) {
      const colors = ['#38bdf8', '#fbbf24', '#f43f5e', '#a855f7', '#34d399'];
      const c = colors[state.savedTrails.length % colors.length];
      state.savedTrails.push({
        angle: state.angleDeg,
        v0: state.v0,
        points: [...state.trajectory],
        color: c
      });
    }

    const rad = state.angleDeg * Math.PI / 180;
    state.t = 0;
    state.x = 0;
    state.y = state.h0;
    state.vx = state.v0 * Math.cos(rad);
    state.vy = state.v0 * Math.sin(rad);
    state.trajectory = [{ x: 0, y: state.h0 }];
    state.landed = false;
    state.maxH = state.h0;
    state.rangeL = 0;
    state.targetHit = false;

    updateTelemetry();
    draw();
  }

  function loop() {
    if (!isRunning) return;
    const dt = isSlowMo ? (0.016 * 0.25) : 0.016;

    state.t += dt;
    state.vy -= state.g * dt;
    state.x += state.vx * dt;
    state.y += state.vy * dt;

    if (state.y > state.maxH) state.maxH = state.y;
    state.trajectory.push({ x: state.x, y: state.y });

    // Target Hit check
    if (state.hasTarget && !state.targetHit) {
      const distToTarget = Math.hypot(state.x - state.targetX, state.y - state.targetY);
      if (distToTarget < 2.5) {
        state.targetHit = true;
        const originX = 50;
        const groundY = canvasHeight - 50;
        particles.burst(originX + state.targetX * SCALE, groundY - state.targetY * SCALE, 50);
        window.SimAudio.playVictory();
        checkChallengeSuccess();
      }
    }

    // Touch ground
    if (state.y <= 0) {
      state.y = 0;
      state.landed = true;
      state.rangeL = state.x;
      isRunning = false;

      const fireBtn = document.getElementById('s3-fireBtn');
      if (fireBtn) {
        fireBtn.classList.remove('bg-rose-600');
        fireBtn.classList.add('bg-indigo-600');
        document.getElementById('s3-fireText').textContent = 'Khai hỏa';
      }

      window.SimAudio.playImpact(0.4);
      const originX = 50;
      const groundY = canvasHeight - 50;
      particles.emit(originX + state.x * SCALE, groundY, 15, {
        color: '#94a3b8',
        speed: 2,
        life: 20,
        size: 3
      });

      checkChallengeSuccess();
    }

    updateTelemetry();
    draw();

    if (isRunning) {
      animId = requestAnimationFrame(loop);
    }
  }

  function updateTelemetry() {
    const curV = Math.hypot(state.vx, state.vy);

    const tElem = document.getElementById('s3-tDisp');
    if (tElem) tElem.textContent = `${state.t.toFixed(2)}s`;

    const lElem = document.getElementById('s3-lDisp');
    if (lElem) lElem.textContent = `${(state.landed ? state.rangeL : state.x).toFixed(1)}m`;

    const hElem = document.getElementById('s3-hDisp');
    if (hElem) hElem.textContent = `${Math.max(0, state.y).toFixed(1)}m`;

    const vxElem = document.getElementById('s3-vxDisp');
    if (vxElem) vxElem.textContent = state.vx.toFixed(1);

    const vyElem = document.getElementById('s3-vyDisp');
    if (vyElem) vyElem.textContent = state.vy.toFixed(1);

    const vElem = document.getElementById('s3-vDisp');
    if (vElem) vElem.textContent = curV.toFixed(1);
  }

  function draw() {
    if (!ctx) return;
    const w = canvasWidth;
    const h = canvasHeight;
    const originX = 50;
    const groundY = h - 50;

    // 1. Lab Grid
    window.SimLabEngine.drawLabGrid(ctx, w, h);

    // 2. Ground & Metric Axis
    drawGroundAndAxis(w, h, originX, groundY);

    // 3. Cliff / Launch Platform
    if (state.h0 > 0) {
      drawCliff(originX, groundY);
    }

    // 4. Saved Ghost Trajectories
    state.savedTrails.forEach(tr => {
      drawTrajectoryLine(tr.points, originX, groundY, tr.color, 0.4);
      // Range label
      const last = tr.points[tr.points.length - 1];
      if (last) {
        ctx.fillStyle = tr.color;
        ctx.font = 'bold 9px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`${tr.angle}° (L=${last.x.toFixed(1)}m)`, originX + last.x * SCALE, groundY - 14);
      }
    });

    // 5. Active Trajectory Line
    if (state.trajectory.length > 1) {
      drawTrajectoryLine(state.trajectory, originX, groundY, '#38bdf8', 1.0);
    }

    // 6. Target Bullseye
    if (state.hasTarget) {
      drawBullseye(originX + state.targetX * SCALE, groundY - state.targetY * SCALE);
    }

    // 7. Artillery Turret
    const startY = groundY - state.h0 * SCALE;
    drawTurret(originX, startY);

    // 8. Projectile Ball & Vectors
    const px = originX + state.x * SCALE;
    const py = groundY - state.y * SCALE;

    drawCannonBall(px, py);

    if (state.showVectors && !state.landed && state.t > 0) {
      // vx vector (Cyan)
      window.SimLabEngine.drawNeonVector(ctx, px, py, px + state.vx * 1.8, py, '#06b6d4', 'vx', `${state.vx.toFixed(1)}m/s`);
      // vy vector (Amber)
      window.SimLabEngine.drawNeonVector(ctx, px, py, px, py - state.vy * 1.8, state.vy >= 0 ? '#10b981' : '#f59e0b', 'vy', `${state.vy.toFixed(1)}m/s`);
      // Resultant v vector (Purple)
      window.SimLabEngine.drawNeonVector(ctx, px, py, px + state.vx * 1.8, py - state.vy * 1.8, '#a855f7', 'v', `${Math.hypot(state.vx, state.vy).toFixed(1)}m/s`);
    }

    // 9. Particles
    particles.updateAndDraw(ctx);

    // 10. Ruler
    ruler.draw(ctx);
  }

  function drawGroundAndAxis(w, h, originX, groundY) {
    // Ground
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, groundY, w, h - groundY);

    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2;
    ctx.shadowColor = '#38bdf8';
    ctx.shadowBlur = 6;
    ctx.beginPath();
    ctx.moveTo(0, groundY);
    ctx.lineTo(w, groundY);
    ctx.stroke();
    ctx.shadowBlur = 0;

    // Metric ticks every 10m
    ctx.fillStyle = '#64748b';
    ctx.font = '9px monospace';
    ctx.textAlign = 'center';

    for (let m = 0; m <= 150; m += 10) {
      const px = originX + m * SCALE;
      if (px > w) break;

      ctx.strokeStyle = (m % 50 === 0) ? '#38bdf8' : '#334155';
      ctx.lineWidth = (m % 50 === 0) ? 2 : 1;
      ctx.beginPath();
      ctx.moveTo(px, groundY);
      ctx.lineTo(px, groundY + ((m % 50 === 0) ? 10 : 5));
      ctx.stroke();

      ctx.fillText(`${m}m`, px, groundY + 20);
    }
  }

  function drawCliff(originX, groundY) {
    const cliffH = state.h0 * SCALE;
    ctx.save();
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(0, groundY - cliffH, originX, cliffH);

    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 2;
    ctx.strokeRect(0, groundY - cliffH, originX, cliffH);

    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 9px system-ui';
    ctx.textAlign = 'center';
    ctx.fillText(`h0 = ${state.h0}m`, originX / 2, groundY - cliffH / 2);
    ctx.restore();
  }

  function drawTurret(x, y) {
    ctx.save();
    const rad = state.angleDeg * Math.PI / 180;

    // Cannon Barrel
    ctx.translate(x, y);
    ctx.rotate(-rad);

    ctx.shadowColor = '#6366f1';
    ctx.shadowBlur = 8;
    ctx.fillStyle = '#4f46e5';
    ctx.fillRect(0, -5, 24, 10);
    ctx.shadowBlur = 0;

    ctx.strokeStyle = '#818cf8';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(0, -5, 24, 10);

    ctx.rotate(rad);
    ctx.translate(-x, -y);

    // Turret Base Dome
    ctx.fillStyle = '#312e81';
    ctx.beginPath();
    ctx.arc(x, y, 10, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#a5b4fc';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(x, y, 10, 0, Math.PI * 2);
    ctx.stroke();

    ctx.restore();
  }

  function drawCannonBall(x, y) {
    ctx.save();
    ctx.shadowColor = '#38bdf8';
    ctx.shadowBlur = 10;
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(x, y, 6, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.restore();
  }

  function drawTrajectoryLine(points, originX, groundY, color, alpha = 1.0) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = color;
    ctx.shadowColor = color;
    ctx.shadowBlur = 8;
    ctx.lineWidth = 2;
    ctx.beginPath();

    points.forEach((p, i) => {
      const px = originX + p.x * SCALE;
      const py = groundY - p.y * SCALE;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });

    ctx.stroke();
    ctx.restore();
  }

  function drawBullseye(x, y) {
    ctx.save();
    // Glowing rings
    const rings = [
      { r: 16, c: '#ef4444' },
      { r: 12, c: '#ffffff' },
      { r: 8, c: '#ef4444' },
      { r: 4, c: '#fbbf24' }
    ];

    rings.forEach(rng => {
      ctx.fillStyle = rng.c;
      ctx.beginPath();
      ctx.arc(x, y, rng.r, 0, Math.PI * 2);
      ctx.fill();
    });

    // Stand
    ctx.fillStyle = '#64748b';
    ctx.fillRect(x - 2, y + 16, 4, 34);

    ctx.fillStyle = '#fca5a5';
    ctx.font = 'bold 9px system-ui';
    ctx.textAlign = 'center';
    ctx.fillText('BIA', x, y - 22);

    ctx.restore();
  }

  function loadPreset(angle, h0 = 0) {
    state.angleDeg = angle;
    state.h0 = h0;
    const as = document.getElementById('s3-angleSlider');
    if (as) as.value = angle;
    const hs = document.getElementById('s3-h0Slider');
    if (hs) hs.value = h0;
    document.getElementById('s3-angleVal').textContent = `${angle}°`;
    document.getElementById('s3-h0Val').textContent = `${h0}m`;
    resetSim();
  }

  function startChallenge(id) {
    state.activeChallenge = id;
    if (id === 'm1') {
      state.hasTarget = true;
      state.targetX = 80;
      state.targetY = 0;
      state.h0 = 0;
      state.angleDeg = 45;
      state.v0 = 20; // Needs adjustment to ~28.3 m/s!
    } else if (id === 'm2') {
      state.hasTarget = false;
      state.h0 = 0;
      state.v0 = 25;
      state.angleDeg = 30;
      state.savedTrails = [];
    }

    const as = document.getElementById('s3-angleSlider');
    if (as) as.value = state.angleDeg;
    const vs = document.getElementById('s3-v0Slider');
    if (vs) vs.value = state.v0;
    const hs = document.getElementById('s3-h0Slider');
    if (hs) hs.value = state.h0;
    document.getElementById('s3-angleVal').textContent = `${state.angleDeg}°`;
    document.getElementById('s3-v0Val').textContent = `${state.v0} m/s`;
    document.getElementById('s3-h0Val').textContent = `${state.h0}m`;

    resetSim();
  }

  function checkChallengeSuccess() {
    if (!state.activeChallenge) return;

    if (state.activeChallenge === 'm1' && state.targetHit) {
      window.SimLabEngine.MissionManager.completeMission('s3_m1', 'Xạ Thủ Bắn Trúng Hồng Tâm 80m', 50);
      checkMissionStatuses();
    } else if (state.activeChallenge === 'm2' && state.savedTrails.length >= 1) {
      const prev = state.savedTrails[0];
      if ((prev.angle === 30 && state.angleDeg === 60) || (prev.angle === 60 && state.angleDeg === 30)) {
        if (Math.abs(state.rangeL - prev.points[prev.points.length - 1].x) < 2.0) {
          window.SimLabEngine.MissionManager.completeMission('s3_m2', 'Nhà Vật Lí Cặp Góc Phụ Nhau', 50);
          checkMissionStatuses();
        }
      }
    }
  }

  function checkMissionStatuses() {
    const isM1Done = window.SimLabEngine.MissionManager.isCompleted('s3_m1');
    const s1Elem = document.getElementById('s3-m1Status');
    if (s1Elem) {
      s1Elem.textContent = isM1Done ? '✓ Đã Đạt' : 'Chưa xong';
      s1Elem.className = isM1Done ? 'font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-slate-700 text-slate-300';
    }

    const isM2Done = window.SimLabEngine.MissionManager.isCompleted('s3_m2');
    const s2Elem = document.getElementById('s3-m2Status');
    if (s2Elem) {
      s2Elem.textContent = isM2Done ? '✓ Đã Đạt' : 'Chưa xong';
      s2Elem.className = isM2Done ? 'font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-slate-700 text-slate-300';
    }
  }

  function destroy() {
    if (animId) cancelAnimationFrame(animId);
    window.removeEventListener('resize', resizeCanvas);
  }

  window.SIM_S3 = {
    init: initSim,
    destroy,
    loadPreset,
    startChallenge
  };
})();
