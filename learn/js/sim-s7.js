// learn/js/sim-s7.js
// Simulation 7 (Bài 12): Chuyển Động Ném Ngang Từ Vách Đá & Bóng Chiếu Tọa Độ Ox - Oy
// Independent Orthogonal Projections, Parabolic Trajectory, Velocity Triangle & Rescue Boat Mission

(function() {
  'use strict';

  let canvas, ctx, canvasWidth = 800, canvasHeight = 440;
  let animId = null;
  let isRunning = false;
  let isSlowMo = false;
  let particles = null;
  let ruler = null;

  let state = {
    g: 9.8,               // gravity (m/s^2)
    h: 20,                // cliff height (m)
    v0: 25,               // horizontal velocity (m/s)
    showProjections: true,// show shadows on Ox and Oy
    showVectors: true,
    
    // Rescue Boat Target
    hasBoat: true,
    boatX: 50.5,          // boat distance (m)
    boatHit: false,

    // Runtime
    t: 0,
    x: 0,
    y: 0,                 // 0 at top of cliff, goes down to h
    vx: 25,
    vy: 0,
    trajectory: [],       // [{x, y}]
    landed: false,
    activeChallenge: null
  };

  const SCALE = 7; // 1 meter = 7 pixels

  function initSim(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    particles = new window.SimLabEngine.ParticleEngine();

    container.innerHTML = `
      <div class="space-y-4">
        <!-- Top Toolbar -->
        <div class="flex flex-wrap items-center justify-between gap-3 p-4 bg-slate-900 text-white rounded-3xl border border-slate-800 shadow-xl">
          <div class="flex items-center gap-2">
            <button id="s7-throwBtn" class="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 active:scale-95 text-white rounded-2xl text-xs font-black flex items-center gap-1.5 transition shadow-lg shadow-indigo-600/30 cursor-pointer">
              <i data-lucide="play" class="w-4 h-4"></i>
              <span id="s7-throwText">Ném ngang</span>
            </button>
            <button id="s7-slowBtn" class="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 active:scale-95 text-slate-300 rounded-2xl text-xs font-bold transition cursor-pointer">
              Tua chậm 0.25x
            </button>
            <button id="s7-resetBtn" class="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 active:scale-95 text-slate-300 rounded-2xl text-xs font-bold transition cursor-pointer">
              Đặt lại lên vách
            </button>
          </div>

          <!-- Controls & Audio -->
          <div class="flex flex-wrap items-center gap-3 text-xs">
            <button id="simMuteToggleBtn" onclick="window.SimAudio.toggleMute()" class="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 rounded-xl text-xs font-bold flex items-center gap-1.5 transition cursor-pointer border border-slate-700">
              <i data-lucide="${window.SimAudio.isMuted() ? 'volume-x' : 'volume-2'}" class="w-4 h-4 ${window.SimAudio.isMuted() ? 'text-rose-400' : 'text-emerald-400'}"></i>
              <span>${window.SimAudio.isMuted() ? 'Âm thanh: Tắt' : 'Âm thanh: Bật'}</span>
            </button>
            <button id="s7-rulerBtn" class="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 rounded-xl text-xs font-bold flex items-center gap-1.5 transition cursor-pointer border border-slate-700">
              <i data-lucide="ruler" class="w-4 h-4 text-cyan-400"></i>
              <span>Thước đo</span>
            </button>
            <label class="flex items-center gap-1.5 cursor-pointer text-slate-300">
              <input type="checkbox" id="s7-projToggle" checked class="rounded text-indigo-500">
              <span>Bóng chiếu Ox (đều) & Oy (rơi)</span>
            </label>
          </div>
        </div>

        <!-- Telemetry Canvas -->
        <div class="relative bg-slate-950 rounded-3xl overflow-hidden border border-slate-800 shadow-2xl">
          <!-- Floating Status HUD -->
          <div class="absolute top-3 left-4 right-4 z-10 flex flex-wrap items-center justify-between gap-2 pointer-events-none text-xs font-mono text-white">
            <div class="flex items-center gap-3 bg-slate-900/85 backdrop-blur-md px-3.5 py-1.5 rounded-2xl border border-slate-700/60 shadow-lg">
              <div><span class="text-slate-400">⏱️ t:</span> <span id="s7-tDisp" class="text-amber-400 font-bold">0.00s</span></div>
              <div class="border-l border-slate-700 pl-2"><span class="text-slate-400">TẦM XA x:</span> <span id="s7-xDisp" class="text-cyan-400 font-bold">0.0m</span></div>
              <div class="border-l border-slate-700 pl-2"><span class="text-slate-400">ĐỘ SÂU y:</span> <span id="s7-yDisp" class="text-rose-400 font-bold">0.0m</span></div>
            </div>
            <div class="flex items-center gap-3 bg-slate-900/85 backdrop-blur-md px-3.5 py-1.5 rounded-2xl border border-slate-700/60 shadow-lg">
              <div><span class="text-slate-400">vx:</span> <span id="s7-vxDisp" class="text-cyan-300 font-bold">25.0</span> m/s</div>
              <div class="border-l border-slate-700 pl-2"><span class="text-slate-400">vy:</span> <span id="s7-vyDisp" class="text-amber-300 font-bold">0.0</span> m/s</div>
              <div class="border-l border-slate-700 pl-2"><span class="text-slate-400">v:</span> <span id="s7-vDisp" class="text-indigo-300 font-bold">25.0</span> m/s</div>
            </div>
          </div>

          <canvas id="s7-canvas" class="w-full h-[410px] block cursor-crosshair"></canvas>
        </div>

        <!-- Sliders & Challenge Panel -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-4 text-xs">
          <!-- Sliders -->
          <div class="lg:col-span-2 p-5 bg-white rounded-3xl border border-slate-200 shadow-xs space-y-4">
            <div class="flex items-center justify-between border-b border-slate-100 pb-2.5">
              <span class="font-extrabold text-slate-900 uppercase tracking-wide flex items-center gap-1.5">
                <i data-lucide="sliders" class="w-4 h-4 text-indigo-600"></i>
                Điều khiển vận tốc ném ngang $v_0$ & Độ cao vách $h$
              </span>
              <span class="text-[11px] text-slate-500">Quan sát 2 bóng chiếu độc lập trên 2 trục</span>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <!-- v0 Slider -->
              <div class="space-y-1.5">
                <div class="flex justify-between font-bold">
                  <span class="text-slate-700">Vận tốc ném ngang $v_0$:</span>
                  <span id="s7-v0Val" class="text-indigo-600 font-mono">25 m/s</span>
                </div>
                <input type="range" id="s7-v0Slider" min="10" max="40" step="1" value="25" class="w-full accent-indigo-600">
                <div class="flex justify-between text-[10px] text-slate-400">
                  <span>10 m/s</span><span>40 m/s</span>
                </div>
              </div>

              <!-- h Slider -->
              <div class="space-y-1.5">
                <div class="flex justify-between font-bold">
                  <span class="text-slate-700">Độ cao vách đá $h$:</span>
                  <span id="s7-hVal" class="text-indigo-600 font-mono">20 m</span>
                </div>
                <input type="range" id="s7-hSlider" min="10" max="35" step="1" value="20" class="w-full accent-indigo-600">
                <div class="flex justify-between text-[10px] text-slate-400">
                  <span>10 m</span><span>35 m</span>
                </div>
              </div>
            </div>

            <!-- Theory Callout -->
            <div class="p-3.5 bg-cyan-50/80 rounded-2xl border border-cyan-200 text-cyan-950 text-[11px] leading-relaxed">
              <div class="font-bold flex items-center gap-1.5 text-cyan-900 mb-1">
                <span>💡 Bí quyết giải nhanh bài ném ngang (Bài 12 SGK):</span>
              </div>
              <ul class="list-disc pl-4 space-y-1">
                <li>Thời gian rơi <b>chỉ phụ thuộc vào độ cao $h$</b>: $t = \\sqrt{\\frac{2h}{g}}$ (không phụ thuộc vào $v_0$!).</li>
                <li>Tầm ném xa: $L = v_0 \\cdot t = v_0 \\sqrt{\\frac{2h}{g}}$.</li>
                <li>Bóng chiếu trên trục ngang $Ox$ chuyển động thẳng đều ($v_x = v_0$). Bóng chiếu trên trục đứng $Oy$ rơi tự do ($v_y = gt$).</li>
              </ul>
            </div>
          </div>

          <!-- Mission Challenge Card -->
          <div class="p-5 bg-gradient-to-br from-indigo-950 via-slate-900 to-slate-950 text-white rounded-3xl border border-indigo-800/40 shadow-lg space-y-3.5">
            <div class="flex items-center justify-between border-b border-indigo-800/50 pb-2.5">
              <span class="font-extrabold uppercase tracking-wide text-amber-400 flex items-center gap-1.5">
                🏆 Thử Thách Cứu Nạn
              </span>
              <span id="s7-m1Status" class="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-slate-700 text-slate-300">
                Chưa xong
              </span>
            </div>

            <div class="space-y-3">
              <p class="text-[11px] text-slate-300 leading-relaxed">
                Một chiếc xuồng cứu nạn gặp sự cố đang neo ở khoảng cách $L = 50.5\\text{ m}$. Độ cao vách $h = 20\\text{ m}$ ($g = 9.8\\text{ m/s}^2$). Hãy tính toán vận tốc ném $v_0$ để kiện hàng tiếp tế rơi trúng boong thuyền!
              </p>

              <button onclick="window.SIM_S7.startChallenge('m1')" class="w-full py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl text-xs cursor-pointer transition">
                Bắt đầu thử thách cứu nạn
              </button>
            </div>
          </div>
        </div>
      </div>
    `;

    canvas = document.getElementById('s7-canvas');
    if (!canvas) return;

    ruler = new window.SimLabEngine.InteractiveRuler(canvas);
    ruler.setScale(1 / SCALE);

    resizeCanvas();
    bindEvents();
    checkMissionStatus();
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

    const throwBtn = document.getElementById('s7-throwBtn');
    throwBtn.addEventListener('click', () => {
      if (!isRunning) {
        resetSim();
        isRunning = true;
        throwBtn.classList.remove('bg-indigo-600');
        throwBtn.classList.add('bg-rose-600');
        document.getElementById('s7-throwText').textContent = 'Đang rơi...';

        window.SimAudio.playCannonFire();
        loop();
      } else {
        isRunning = false;
        throwBtn.classList.remove('bg-rose-600');
        throwBtn.classList.add('bg-indigo-600');
        document.getElementById('s7-throwText').textContent = 'Ném ngang';
      }
    });

    document.getElementById('s7-slowBtn').addEventListener('click', (e) => {
      isSlowMo = !isSlowMo;
      e.target.classList.toggle('bg-amber-600', isSlowMo);
      e.target.classList.toggle('text-white', isSlowMo);
      e.target.textContent = isSlowMo ? 'Tốc độ 1.0x' : 'Tua chậm 0.25x';
    });

    document.getElementById('s7-resetBtn').addEventListener('click', resetSim);

    document.getElementById('s7-rulerBtn').addEventListener('click', (e) => {
      ruler.enabled = !ruler.enabled;
      e.currentTarget.classList.toggle('bg-cyan-700', ruler.enabled);
      e.currentTarget.classList.toggle('text-white', ruler.enabled);
      draw();
    });

    document.getElementById('s7-projToggle').addEventListener('change', (e) => {
      state.showProjections = e.target.checked;
      draw();
    });

    // Sliders
    const v0Slider = document.getElementById('s7-v0Slider');
    v0Slider.addEventListener('input', (e) => {
      state.v0 = parseFloat(e.target.value);
      document.getElementById('s7-v0Val').textContent = `${state.v0} m/s`;
      if (!isRunning) resetSim();
    });

    const hSlider = document.getElementById('s7-hSlider');
    hSlider.addEventListener('input', (e) => {
      state.h = parseFloat(e.target.value);
      document.getElementById('s7-hVal').textContent = `${state.h} m`;
      if (!isRunning) resetSim();
    });
  }

  function resetSim() {
    if (animId) cancelAnimationFrame(animId);
    isRunning = false;

    const throwBtn = document.getElementById('s7-throwBtn');
    if (throwBtn) {
      throwBtn.classList.remove('bg-rose-600');
      throwBtn.classList.add('bg-indigo-600');
      document.getElementById('s7-throwText').textContent = 'Ném ngang';
    }

    state.t = 0;
    state.x = 0;
    state.y = 0;
    state.vx = state.v0;
    state.vy = 0;
    state.trajectory = [{ x: 0, y: 0 }];
    state.landed = false;
    state.boatHit = false;

    updateTelemetry();
    draw();
  }

  function loop() {
    if (!isRunning) return;
    const dt = isSlowMo ? (0.016 * 0.25) : 0.016;
    const g = state.g;

    state.t += dt;
    state.vy += g * dt;
    state.x += state.vx * dt;
    state.y += state.vy * dt;

    state.trajectory.push({ x: state.x, y: state.y });

    // Check Boat Hit
    if (state.hasBoat && !state.boatHit) {
      const distToBoat = Math.abs(state.x - state.boatX);
      if (state.y >= state.h && distToBoat < 3.5) {
        state.boatHit = true;
        const originX = 60;
        const topY = 60;
        particles.burst(originX + state.boatX * SCALE, topY + state.h * SCALE, 50);
        window.SimAudio.playVictory();
        checkChallengeSuccess();
      }
    }

    // Touch water/ground (y >= h)
    if (state.y >= state.h) {
      state.y = state.h;
      state.landed = true;
      isRunning = false;

      const throwBtn = document.getElementById('s7-throwBtn');
      if (throwBtn) {
        throwBtn.classList.remove('bg-rose-600');
        throwBtn.classList.add('bg-indigo-600');
        document.getElementById('s7-throwText').textContent = 'Ném ngang';
      }

      window.SimAudio.playImpact(0.4);
      const originX = 60;
      const topY = 60;
      // Splash particles in water
      particles.emit(originX + state.x * SCALE, topY + state.h * SCALE, 25, {
        color: '#38bdf8',
        speed: 3,
        life: 25,
        size: 3
      });
    }

    updateTelemetry();
    draw();

    if (isRunning) {
      animId = requestAnimationFrame(loop);
    }
  }

  function updateTelemetry() {
    const curV = Math.hypot(state.vx, state.vy);

    const tElem = document.getElementById('s7-tDisp');
    if (tElem) tElem.textContent = `${state.t.toFixed(2)}s`;

    const xElem = document.getElementById('s7-xDisp');
    if (xElem) xElem.textContent = `${state.x.toFixed(1)}m`;

    const yElem = document.getElementById('s7-yDisp');
    if (yElem) yElem.textContent = `${state.y.toFixed(1)}m`;

    const vxElem = document.getElementById('s7-vxDisp');
    if (vxElem) vxElem.textContent = state.vx.toFixed(1);

    const vyElem = document.getElementById('s7-vyDisp');
    if (vyElem) vyElem.textContent = state.vy.toFixed(1);

    const vElem = document.getElementById('s7-vDisp');
    if (vElem) vElem.textContent = curV.toFixed(1);
  }

  function draw() {
    if (!ctx) return;
    const w = canvasWidth;
    const h = canvasHeight;
    const originX = 60;
    const topY = 60;
    const groundY = topY + state.h * SCALE;

    // 1. Lab Grid
    window.SimLabEngine.drawLabGrid(ctx, w, h);

    // 2. High Cliff Rock Face
    drawCliff(originX, topY, state.h * SCALE);

    // 3. Water Surface at Bottom
    drawWater(originX, groundY, w - originX, h - groundY);

    // 4. Rescue Boat
    if (state.hasBoat) {
      drawBoat(originX + state.boatX * SCALE, groundY);
    }

    // 5. Parabolic Trajectory Trail
    if (state.trajectory.length > 1) {
      ctx.save();
      ctx.strokeStyle = '#38bdf8';
      ctx.shadowColor = '#38bdf8';
      ctx.shadowBlur = 8;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      state.trajectory.forEach((p, i) => {
        const px = originX + p.x * SCALE;
        const py = topY + p.y * SCALE;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();
      ctx.restore();
    }

    // 6. Simultaneous Orthogonal Shadow Projections (Ox and Oy)
    if (state.showProjections && state.t > 0) {
      const curPx = originX + state.x * SCALE;
      const curPy = topY + state.y * SCALE;

      // Projection on Cliff Face (Oy - Vertical Free Fall)
      ctx.save();
      ctx.strokeStyle = 'rgba(244, 63, 94, 0.4)';
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(originX, curPy);
      ctx.lineTo(curPx, curPy);
      ctx.stroke();

      // Oy Shadow Sphere (Red)
      ctx.fillStyle = '#f43f5e';
      ctx.shadowColor = '#f43f5e';
      ctx.shadowBlur = 8;
      ctx.beginPath();
      ctx.arc(originX, curPy, 6, 0, Math.PI * 2);
      ctx.fill();

      // Projection on Ground/Water (Ox - Uniform Horizontal Motion)
      ctx.strokeStyle = 'rgba(6, 182, 212, 0.4)';
      ctx.beginPath();
      ctx.moveTo(curPx, curPy);
      ctx.lineTo(curPx, groundY);
      ctx.stroke();

      // Ox Shadow Sphere (Cyan)
      ctx.fillStyle = '#06b6d4';
      ctx.shadowColor = '#06b6d4';
      ctx.beginPath();
      ctx.arc(curPx, groundY, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // 7. Thrown Package / Sphere & Dynamic Vectors
    const px = originX + state.x * SCALE;
    const py = topY + state.y * SCALE;
    drawPackage(px, py);

    if (state.showVectors && !state.landed && state.t > 0) {
      window.SimLabEngine.drawNeonVector(ctx, px, py, px + state.vx * 1.8, py, '#06b6d4', 'vx', `${state.vx.toFixed(1)}m/s`);
      window.SimLabEngine.drawNeonVector(ctx, px, py, px, py + state.vy * 1.8, '#f59e0b', 'vy', `${state.vy.toFixed(1)}m/s`);
      window.SimLabEngine.drawNeonVector(ctx, px, py, px + state.vx * 1.8, py + state.vy * 1.8, '#818cf8', 'v', `${Math.hypot(state.vx, state.vy).toFixed(1)}m/s`);
    }

    // 8. Particles
    particles.updateAndDraw(ctx);

    // 9. Ruler
    ruler.draw(ctx);
  }

  function drawCliff(originX, topY, cliffH) {
    ctx.save();
    // Cliff rock fill
    const cGrad = ctx.createLinearGradient(0, topY, originX, topY);
    cGrad.addColorStop(0, '#0f172a');
    cGrad.addColorStop(1, '#1e293b');
    ctx.fillStyle = cGrad;
    ctx.fillRect(0, topY, originX, cliffH + 100);

    // Edge
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 2;
    ctx.strokeRect(0, topY, originX, cliffH + 100);

    // Height tag
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 10px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`h = ${state.h}m`, originX / 2, topY + cliffH / 2);

    ctx.restore();
  }

  function drawWater(x, y, w, h) {
    ctx.save();
    const wGrad = ctx.createLinearGradient(x, y, x, y + h);
    wGrad.addColorStop(0, '#0369a1');
    wGrad.addColorStop(1, '#0c4a6e');
    ctx.fillStyle = wGrad;
    ctx.fillRect(x, y, w, h);

    // Water surface line
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + w, y);
    ctx.stroke();

    // Metric markers
    ctx.fillStyle = '#7dd3fc';
    ctx.font = '9px monospace';
    ctx.textAlign = 'center';
    for (let m = 0; m <= 100; m += 10) {
      const mx = x + m * SCALE;
      if (mx > canvasWidth) break;
      ctx.fillText(`${m}m`, mx, y + 16);
    }
    ctx.restore();
  }

  function drawBoat(x, y) {
    ctx.save();
    // Hull
    ctx.fillStyle = '#f59e0b';
    ctx.shadowColor = '#f59e0b';
    ctx.shadowBlur = 8;
    ctx.beginPath();
    ctx.moveTo(x - 22, y);
    ctx.lineTo(x + 22, y);
    ctx.lineTo(x + 14, y + 10);
    ctx.lineTo(x - 14, y + 10);
    ctx.closePath();
    ctx.fill();
    ctx.shadowBlur = 0;

    // Rescue Cross
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(x - 4, y + 2, 8, 2);
    ctx.fillRect(x - 1, y - 1, 2, 8);

    // Label
    ctx.fillStyle = '#fef08a';
    ctx.font = 'bold 9px system-ui';
    ctx.textAlign = 'center';
    ctx.fillText('XUỒNG CỨU NẠN', x, y - 10);

    ctx.restore();
  }

  function drawPackage(x, y) {
    ctx.save();
    ctx.shadowColor = '#38bdf8';
    ctx.shadowBlur = 8;
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(x, y, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function startChallenge(id) {
    state.activeChallenge = id;
    state.h = 20;
    state.boatX = 50.5;
    state.hasBoat = true;
    state.v0 = 20; // Needs calculation to ~25 m/s

    const vs = document.getElementById('s7-v0Slider');
    if (vs) vs.value = state.v0;
    const hs = document.getElementById('s7-hSlider');
    if (hs) hs.value = state.h;
    document.getElementById('s7-v0Val').textContent = `${state.v0} m/s`;
    document.getElementById('s7-hVal').textContent = `${state.h} m`;

    resetSim();
  }

  function checkChallengeSuccess() {
    if (state.boatHit) {
      window.SimLabEngine.MissionManager.completeMission('s7_rescue', 'Phi Công Cứu Nạn Xuất Sắc', 60);
      checkMissionStatus();
    }
  }

  function checkMissionStatus() {
    const isDone = window.SimLabEngine.MissionManager.isCompleted('s7_rescue');
    const elem = document.getElementById('s7-m1Status');
    if (elem) {
      elem.textContent = isDone ? '✓ Đã Đạt' : 'Chưa xong';
      elem.className = isDone ? 'font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-slate-700 text-slate-300';
    }
  }

  function destroy() {
    if (animId) cancelAnimationFrame(animId);
    window.removeEventListener('resize', resizeCanvas);
  }

  window.SIM_S7 = {
    init: initSim,
    destroy,
    startChallenge
  };
})();
