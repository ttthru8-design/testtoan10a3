// learn/js/sim-s6.js
// Simulation 6 (Bài 12): Thử Thách Bắn Khỉ Rơi Tự Do ("Monkey & Hunter")
// Classic Demonstration of Orthogonal Motion Independence, Laser Aiming & Simultaneous Fall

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
    v0: 28,               // bullet muzzle velocity (m/s)
    treeDistM: 50,        // distance D to tree (m)
    treeHeightM: 25,      // height H of monkey (m)
    showLaserSight: true,
    showTrails: true,
    
    // Runtime
    t: 0,
    bullet: { x: 0, y: 0, vx: 0, vy: 0, active: false, landed: false, path: [] },
    monkey: { x: 50, y: 25, vy: 0, dropped: false, landed: false },
    collisionOccurred: false,
    collisionPoint: null,
    testSpeedsRun: []     // record tested speeds for challenge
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
            <button id="s6-fireBtn" class="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 active:scale-95 text-white rounded-2xl text-xs font-black flex items-center gap-1.5 transition shadow-lg shadow-indigo-600/30 cursor-pointer">
              <i data-lucide="crosshair" class="w-4 h-4"></i>
              <span id="s6-fireText">Khai hỏa súng ngắm</span>
            </button>
            <button id="s6-slowBtn" class="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 active:scale-95 text-slate-300 rounded-2xl text-xs font-bold transition cursor-pointer">
              Tua chậm 0.25x
            </button>
            <button id="s6-resetBtn" class="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 active:scale-95 text-slate-300 rounded-2xl text-xs font-bold transition cursor-pointer">
              Đặt lại vị trí
            </button>
          </div>

          <!-- Controls & Audio -->
          <div class="flex flex-wrap items-center gap-3 text-xs">
            <button id="simMuteToggleBtn" onclick="window.SimAudio.toggleMute()" class="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 rounded-xl text-xs font-bold flex items-center gap-1.5 transition cursor-pointer border border-slate-700">
              <i data-lucide="${window.SimAudio.isMuted() ? 'volume-x' : 'volume-2'}" class="w-4 h-4 ${window.SimAudio.isMuted() ? 'text-rose-400' : 'text-emerald-400'}"></i>
              <span>${window.SimAudio.isMuted() ? 'Âm thanh: Tắt' : 'Âm thanh: Bật'}</span>
            </button>
            <button id="s6-rulerBtn" class="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 rounded-xl text-xs font-bold flex items-center gap-1.5 transition cursor-pointer border border-slate-700">
              <i data-lucide="ruler" class="w-4 h-4 text-cyan-400"></i>
              <span>Thước đo</span>
            </button>
            <label class="flex items-center gap-1.5 cursor-pointer text-slate-300">
              <input type="checkbox" id="s6-laserToggle" checked class="rounded text-indigo-500">
              <span>Tia ngắm laze</span>
            </label>
          </div>
        </div>

        <!-- Telemetry Canvas -->
        <div class="relative bg-slate-950 rounded-3xl overflow-hidden border border-slate-800 shadow-2xl">
          <!-- Floating Status HUD -->
          <div class="absolute top-3 left-4 right-4 z-10 flex flex-wrap items-center justify-between gap-2 pointer-events-none text-xs font-mono text-white">
            <div class="flex items-center gap-3 bg-slate-900/85 backdrop-blur-md px-3.5 py-1.5 rounded-2xl border border-slate-700/60 shadow-lg">
              <div><span class="text-slate-400">⏱️ t:</span> <span id="s6-tDisp" class="text-amber-400 font-bold">0.00s</span></div>
              <div class="border-l border-slate-700 pl-2"><span class="text-slate-400">ĐỘ CAO ĐẠN:</span> <span id="s6-byDisp" class="text-cyan-400 font-bold">0.0m</span></div>
              <div class="border-l border-slate-700 pl-2"><span class="text-slate-400">ĐỘ CAO KHỈ:</span> <span id="s6-myDisp" class="text-emerald-400 font-bold">25.0m</span></div>
            </div>
            <div class="flex items-center gap-2 bg-slate-900/85 backdrop-blur-md px-3 py-1.5 rounded-2xl border border-slate-700/60 shadow-lg text-[11px]">
              <span id="s6-statusBadge" class="font-bold text-amber-300">Đang ngắm thẳng vào khỉ...</span>
            </div>
          </div>

          <canvas id="s6-canvas" class="w-full h-[410px] block cursor-crosshair"></canvas>
        </div>

        <!-- Sliders & Challenge Panel -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-4 text-xs">
          <!-- Sliders -->
          <div class="lg:col-span-2 p-5 bg-white rounded-3xl border border-slate-200 shadow-xs space-y-4">
            <div class="flex items-center justify-between border-b border-slate-100 pb-2.5">
              <span class="font-extrabold text-slate-900 uppercase tracking-wide flex items-center gap-1.5">
                <i data-lucide="sliders" class="w-4 h-4 text-indigo-600"></i>
                Thông số phát bắn & Cây mục tiêu
              </span>
              <span class="text-[11px] text-slate-500">Khẩu súng luôn tự động ngắm thẳng vào khỉ</span>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <!-- v0 Slider -->
              <div class="space-y-1.5">
                <div class="flex justify-between font-bold">
                  <span class="text-slate-700">Tốc độ đạn $v_0$:</span>
                  <span id="s6-v0Val" class="text-indigo-600 font-mono">28 m/s</span>
                </div>
                <input type="range" id="s6-v0Slider" min="16" max="45" step="1" value="28" class="w-full accent-indigo-600">
                <div class="flex justify-between text-[10px] text-slate-400">
                  <span>16 m/s (Chậm)</span><span>45 m/s (Cực nhanh)</span>
                </div>
              </div>

              <!-- Tree Distance D -->
              <div class="space-y-1.5">
                <div class="flex justify-between font-bold">
                  <span class="text-slate-700">Khoảng cách cây $D$:</span>
                  <span id="s6-dVal" class="text-indigo-600 font-mono">50 m</span>
                </div>
                <input type="range" id="s6-dSlider" min="30" max="75" step="5" value="50" class="w-full accent-indigo-600">
                <div class="flex justify-between text-[10px] text-slate-400">
                  <span>30 m</span><span>75 m</span>
                </div>
              </div>

              <!-- Tree Height H -->
              <div class="space-y-1.5">
                <div class="flex justify-between font-bold">
                  <span class="text-slate-700">Độ cao cành cây $H$:</span>
                  <span id="s6-hVal" class="text-indigo-600 font-mono">25 m</span>
                </div>
                <input type="range" id="s6-hSlider" min="15" max="35" step="1" value="25" class="w-full accent-indigo-600">
                <div class="flex justify-between text-[10px] text-slate-400">
                  <span>15 m</span><span>35 m</span>
                </div>
              </div>
            </div>

            <!-- Mathematical Proof Callout -->
            <div class="p-3.5 bg-indigo-50/80 rounded-2xl border border-indigo-200 text-indigo-950 text-[11px] leading-relaxed">
              <div class="font-bold flex items-center gap-1.5 text-indigo-900 mb-1">
                <span>💡 Bản chất tính độc lập của chuyển động (Bài 12 SGK):</span>
              </div>
              <p>
                Cả viên đạn và chú khỉ đều rơi tự do cùng với gia tốc $g$ theo phương thẳng đứng: $\Delta y = \frac{1}{2}gt^2$. Do đó, viên đạn và chú khỉ luôn bị "kéo xuống" cùng một độ dời so với đường ngắm thẳng ban đầu $\Rightarrow$ <b>Viên đạn luôn trúng khỉ</b> ở bất kỳ tốc độ đạn nào (miễn là đạn tới trước khi cả hai chạm đất)!
              </p>
            </div>
          </div>

          <!-- Mission Challenge Card -->
          <div class="p-5 bg-gradient-to-br from-indigo-950 via-slate-900 to-slate-950 text-white rounded-3xl border border-indigo-800/40 shadow-lg space-y-3.5">
            <div class="flex items-center justify-between border-b border-indigo-800/50 pb-2.5">
              <span class="font-extrabold uppercase tracking-wide text-amber-400 flex items-center gap-1.5">
                🏆 Thử Thách Xạ Thủ & Khỉ
              </span>
              <span id="s6-m1Status" class="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-slate-700 text-slate-300">
                0/3 mức
              </span>
            </div>

            <div class="space-y-3">
              <p class="text-[11px] text-slate-300 leading-relaxed">
                Kiểm chứng định luật bằng cách thử bắn trúng khỉ ở <b>3 mức vận tốc khác nhau</b>: Chậm ($<20\\text{m/s}$), Vừa ($25-30\\text{m/s}$), Nhanh ($>38\\text{m/s}$).
              </p>

              <div class="p-3 bg-slate-800/80 rounded-xl border border-slate-700 space-y-1 font-mono text-[11px]">
                <div id="s6-checkSlow" class="text-slate-400">○ Mức Chậm (&lt;20 m/s): Chưa thử</div>
                <div id="s6-checkMed" class="text-slate-400">○ Mức Vừa (25-30 m/s): Chưa thử</div>
                <div id="s6-checkFast" class="text-slate-400">○ Mức Nhanh (&gt;38 m/s): Chưa thử</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    canvas = document.getElementById('s6-canvas');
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

    const fireBtn = document.getElementById('s6-fireBtn');
    fireBtn.addEventListener('click', () => {
      if (!isRunning) {
        resetSim();
        isRunning = true;
        state.bullet.active = true;
        state.monkey.dropped = true;

        fireBtn.classList.remove('bg-indigo-600');
        fireBtn.classList.add('bg-rose-600');
        document.getElementById('s6-fireText').textContent = 'Đang bay...';

        // Play cannon sound
        window.SimAudio.playCannonFire();

        const originX = 60;
        const groundY = canvasHeight - 50;
        const rad = Math.atan2(state.treeHeightM, state.treeDistM);

        state.bullet.vx = state.v0 * Math.cos(rad);
        state.bullet.vy = state.v0 * Math.sin(rad);

        particles.emit(originX + 15, groundY - 10, 20, {
          color: '#38bdf8',
          speed: 3.5,
          life: 25,
          size: 3.5,
          angle: -rad
        });

        loop();
      } else {
        isRunning = false;
        fireBtn.classList.remove('bg-rose-600');
        fireBtn.classList.add('bg-indigo-600');
        document.getElementById('s6-fireText').textContent = 'Khai hỏa súng ngắm';
      }
    });

    document.getElementById('s6-slowBtn').addEventListener('click', (e) => {
      isSlowMo = !isSlowMo;
      e.target.classList.toggle('bg-amber-600', isSlowMo);
      e.target.classList.toggle('text-white', isSlowMo);
      e.target.textContent = isSlowMo ? 'Tốc độ 1.0x' : 'Tua chậm 0.25x';
    });

    document.getElementById('s6-resetBtn').addEventListener('click', resetSim);

    document.getElementById('s6-rulerBtn').addEventListener('click', (e) => {
      ruler.enabled = !ruler.enabled;
      e.currentTarget.classList.toggle('bg-cyan-700', ruler.enabled);
      e.currentTarget.classList.toggle('text-white', ruler.enabled);
      draw();
    });

    document.getElementById('s6-laserToggle').addEventListener('change', (e) => {
      state.showLaserSight = e.target.checked;
      draw();
    });

    // Sliders
    const v0Slider = document.getElementById('s6-v0Slider');
    v0Slider.addEventListener('input', (e) => {
      state.v0 = parseFloat(e.target.value);
      document.getElementById('s6-v0Val').textContent = `${state.v0} m/s`;
      if (!isRunning) resetSim();
    });

    const dSlider = document.getElementById('s6-dSlider');
    dSlider.addEventListener('input', (e) => {
      state.treeDistM = parseFloat(e.target.value);
      document.getElementById('s6-dVal').textContent = `${state.treeDistM} m`;
      if (!isRunning) resetSim();
    });

    const hSlider = document.getElementById('s6-hSlider');
    hSlider.addEventListener('input', (e) => {
      state.treeHeightM = parseFloat(e.target.value);
      document.getElementById('s6-hVal').textContent = `${state.treeHeightM} m`;
      if (!isRunning) resetSim();
    });
  }

  function resetSim() {
    if (animId) cancelAnimationFrame(animId);
    isRunning = false;

    const fireBtn = document.getElementById('s6-fireBtn');
    if (fireBtn) {
      fireBtn.classList.remove('bg-rose-600');
      fireBtn.classList.add('bg-indigo-600');
      document.getElementById('s6-fireText').textContent = 'Khai hỏa súng ngắm';
    }

    state.t = 0;
    state.bullet = { x: 0, y: 0, vx: 0, vy: 0, active: false, landed: false, path: [{ x: 0, y: 0 }] };
    state.monkey = { x: state.treeDistM, y: state.treeHeightM, vy: 0, dropped: false, landed: false };
    state.collisionOccurred = false;
    state.collisionPoint = null;

    const b = document.getElementById('s6-statusBadge');
    if (b) b.textContent = 'Đang ngắm thẳng vào khỉ...';

    updateTelemetry();
    draw();
  }

  function loop() {
    if (!isRunning) return;
    const dt = isSlowMo ? (0.016 * 0.25) : 0.016;
    const g = state.g;

    state.t += dt;

    // Bullet kinematics: vx constant, vy decreases by g*dt
    state.bullet.vy -= g * dt;
    state.bullet.x += state.bullet.vx * dt;
    state.bullet.y += state.bullet.vy * dt;
    state.bullet.path.push({ x: state.bullet.x, y: state.bullet.y });

    // Monkey free fall: falls vertically from initial height H
    state.monkey.vy -= g * dt;
    state.monkey.y += state.monkey.vy * dt;

    // Check collision between bullet and monkey
    const dist = Math.hypot(state.bullet.x - state.monkey.x, state.bullet.y - state.monkey.y);
    if (!state.collisionOccurred && dist < 2.0 && state.monkey.y > 0) {
      state.collisionOccurred = true;
      state.collisionPoint = { x: state.monkey.x, y: state.monkey.y };
      isRunning = false;

      const originX = 60;
      const groundY = canvasHeight - 50;
      particles.burst(originX + state.monkey.x * SCALE, groundY - state.monkey.y * SCALE, 45);
      window.SimAudio.playVictory();

      const b = document.getElementById('s6-statusBadge');
      if (b) b.textContent = `🎯 TRÚNG KHỈ Ở ĐỘ CAO ${state.monkey.y.toFixed(1)}m!`;

      recordTestedSpeed(state.v0);
    }

    // Touch ground
    if (state.monkey.y <= 0 || state.bullet.y <= 0) {
      if (state.monkey.y <= 0) state.monkey.y = 0;
      if (state.bullet.y <= 0) state.bullet.y = 0;
      isRunning = false;

      const fireBtn = document.getElementById('s6-fireBtn');
      if (fireBtn) {
        fireBtn.classList.remove('bg-rose-600');
        fireBtn.classList.add('bg-indigo-600');
        document.getElementById('s6-fireText').textContent = 'Khai hỏa súng ngắm';
      }

      window.SimAudio.playImpact(0.3);
    }

    updateTelemetry();
    draw();

    if (isRunning) {
      animId = requestAnimationFrame(loop);
    }
  }

  function updateTelemetry() {
    const tElem = document.getElementById('s6-tDisp');
    if (tElem) tElem.textContent = `${state.t.toFixed(2)}s`;

    const byElem = document.getElementById('s6-byDisp');
    if (byElem) byElem.textContent = `${Math.max(0, state.bullet.y).toFixed(1)}m`;

    const myElem = document.getElementById('s6-myDisp');
    if (myElem) myElem.textContent = `${Math.max(0, state.monkey.y).toFixed(1)}m`;
  }

  function recordTestedSpeed(v) {
    if (v < 20) {
      state.testSpeedsRun.push('slow');
      const el = document.getElementById('s6-checkSlow');
      if (el) el.innerHTML = `<span class="text-emerald-400 font-bold">✓ Mức Chậm (${v} m/s): Đã Trúng!</span>`;
    } else if (v >= 25 && v <= 30) {
      state.testSpeedsRun.push('med');
      const el = document.getElementById('s6-checkMed');
      if (el) el.innerHTML = `<span class="text-emerald-400 font-bold">✓ Mức Vừa (${v} m/s): Đã Trúng!</span>`;
    } else if (v >= 38) {
      state.testSpeedsRun.push('fast');
      const el = document.getElementById('s6-checkFast');
      if (el) el.innerHTML = `<span class="text-emerald-400 font-bold">✓ Mức Nhanh (${v} m/s): Đã Trúng!</span>`;
    }
    checkMissionStatus();
  }

  function checkMissionStatus() {
    const unique = [...new Set(state.testSpeedsRun)];
    const elem = document.getElementById('s6-m1Status');
    if (elem) {
      if (unique.length >= 3) {
        elem.textContent = '✓ Đã Đạt (3/3)';
        elem.className = 'font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30';
        window.SimLabEngine.MissionManager.completeMission('s6_monkey', 'Xạ Thủ Bách Phát Bách Trúng', 60);
      } else {
        elem.textContent = `${unique.length}/3 mức`;
        elem.className = 'font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-slate-700 text-slate-300';
      }
    }
  }

  function draw() {
    if (!ctx) return;
    const w = canvasWidth;
    const h = canvasHeight;
    const originX = 60;
    const groundY = h - 50;

    // 1. Lab Grid
    window.SimLabEngine.drawLabGrid(ctx, w, h);

    // 2. Ground Line
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, groundY);
    ctx.lineTo(w, groundY);
    ctx.stroke();

    // 3. Tree & Branch
    const treeX = originX + state.treeDistM * SCALE;
    drawTree(treeX, groundY, state.treeHeightM * SCALE);

    // 4. Laser Sighting Beam (From Gun Muzzle to Monkey's initial position)
    if (state.showLaserSight) {
      const monkeyInitY = groundY - state.treeHeightM * SCALE;
      ctx.save();
      ctx.strokeStyle = 'rgba(6, 182, 212, 0.4)';
      ctx.shadowColor = '#06b6d4';
      ctx.shadowBlur = 8;
      ctx.lineWidth = 1.5;
      ctx.setLineDash([6, 6]);
      ctx.beginPath();
      ctx.moveTo(originX, groundY);
      ctx.lineTo(treeX, monkeyInitY);
      ctx.stroke();
      ctx.restore();
    }

    // 5. Hunter Cannon
    const rad = Math.atan2(state.treeHeightM, state.treeDistM);
    drawTurret(originX, groundY, rad);

    // 6. Bullet Trajectory & Bullet
    if (state.bullet.path.length > 1) {
      ctx.save();
      ctx.strokeStyle = '#38bdf8';
      ctx.shadowColor = '#38bdf8';
      ctx.shadowBlur = 8;
      ctx.lineWidth = 2;
      ctx.beginPath();
      state.bullet.path.forEach((p, i) => {
        const bx = originX + p.x * SCALE;
        const by = groundY - p.y * SCALE;
        if (i === 0) ctx.moveTo(bx, by);
        else ctx.lineTo(bx, by);
      });
      ctx.stroke();
      ctx.restore();
    }

    if (state.bullet.active) {
      const bx = originX + state.bullet.x * SCALE;
      const by = groundY - state.bullet.y * SCALE;
      drawBullet(bx, by);
    }

    // 7. Monkey Target (Robot / Animated Monkey)
    const monkeyPx = originX + state.monkey.x * SCALE;
    const monkeyPy = groundY - state.monkey.y * SCALE;
    drawMonkey(monkeyPx, monkeyPy, state.collisionOccurred);

    // 8. Particles
    particles.updateAndDraw(ctx);

    // 9. Ruler
    ruler.draw(ctx);
  }

  function drawTree(x, groundY, branchH) {
    ctx.save();
    // Tree Trunk
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(x + 10, groundY - branchH, 16, branchH);

    // Horizontal Branch
    ctx.fillStyle = '#334155';
    ctx.fillRect(x - 20, groundY - branchH, 30, 8);

    // Foliage canopy
    ctx.fillStyle = 'rgba(16, 185, 129, 0.2)';
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(x + 18, groundY - branchH - 20, 32, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Height marker
    ctx.fillStyle = '#64748b';
    ctx.font = '9px monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`H = ${state.treeHeightM}m`, x + 32, groundY - branchH / 2);

    ctx.restore();
  }

  function drawTurret(x, y, rad) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(-rad);

    // Barrel
    ctx.fillStyle = '#4f46e5';
    ctx.shadowColor = '#6366f1';
    ctx.shadowBlur = 8;
    ctx.fillRect(0, -5, 26, 10);
    ctx.shadowBlur = 0;

    ctx.strokeStyle = '#818cf8';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(0, -5, 26, 10);

    ctx.rotate(rad);
    ctx.translate(-x, -y);

    // Base
    ctx.fillStyle = '#312e81';
    ctx.beginPath();
    ctx.arc(x, y, 10, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  function drawBullet(x, y) {
    ctx.save();
    ctx.shadowColor = '#38bdf8';
    ctx.shadowBlur = 10;
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(x, y, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawMonkey(x, y, isHit) {
    ctx.save();
    ctx.translate(x, y);

    // Monkey Body
    ctx.fillStyle = isHit ? '#f43f5e' : '#fbbf24';
    ctx.shadowColor = isHit ? '#f43f5e' : '#fbbf24';
    ctx.shadowBlur = 10;

    // Head
    ctx.beginPath();
    ctx.arc(0, -10, 10, 0, Math.PI * 2);
    ctx.fill();

    // Ears
    ctx.beginPath();
    ctx.arc(-10, -12, 4, 0, Math.PI * 2);
    ctx.arc(10, -12, 4, 0, Math.PI * 2);
    ctx.fill();

    // Eyes
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(-3, -11, 2, 0, Math.PI * 2);
    ctx.arc(3, -11, 2, 0, Math.PI * 2);
    ctx.fill();

    // Torso
    ctx.fillStyle = isHit ? '#e11d48' : '#d97706';
    ctx.beginPath();
    ctx.ellipse(0, 8, 8, 12, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  function destroy() {
    if (animId) cancelAnimationFrame(animId);
    window.removeEventListener('resize', resizeCanvas);
  }

  window.SIM_S6 = {
    init: initSim,
    destroy
  };
})();
