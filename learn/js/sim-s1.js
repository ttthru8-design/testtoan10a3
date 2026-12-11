// learn/js/sim-s1.js
// Simulation 1 (Bài 8 & 9): Siêu Xe Động Học & Đồ Thị Động Học Đồng Bộ
// HiDPI Canvas 60fps, Neon Vectors, Tire Particles, Sound Effects, Telemetry HUD & Challenges

(function() {
  'use strict';

  let canvas, ctx, canvasWidth = 800, canvasHeight = 440;
  let animId = null;
  let isRunning = false;
  let isSlowMo = false;
  let particles = null;
  let ruler = null;

  // Physics State
  let state = {
    x0: 40,           // screen start px
    v0: 15,           // initial velocity (m/s)
    a: -2.5,          // acceleration (m/s^2)
    tPx: 0.5,         // reaction time (s)
    hasReaction: true,
    showStrobe: true,
    showVectors: true,
    hasObstacle: true,
    obstacleDist: 65, // meters
    
    // Runtime
    t: 0,
    x: 0,             // physical meters
    v: 15,
    curA: 0,
    history: [],      // [{t, x, v, a}]
    ghostFrames: [],  // [{t, x, v}]
    lastGhostT: 0,
    crashed: false,
    stopped: false,
    activeChallenge: null
  };

  const SCALE_X = 8; // 1 physical meter = 8 pixels

  function initSim(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    particles = new window.SimLabEngine.ParticleEngine();

    container.innerHTML = `
      <div class="space-y-4">
        <!-- Top Toolbar & Audio Toggle -->
        <div class="flex flex-wrap items-center justify-between gap-3 p-4 bg-slate-900 text-white rounded-3xl border border-slate-800 shadow-xl">
          <div class="flex items-center gap-2">
            <button id="s1-playBtn" class="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 active:scale-95 text-white rounded-2xl text-xs font-black flex items-center gap-1.5 transition shadow-lg shadow-indigo-600/30 cursor-pointer">
              <i data-lucide="play" class="w-4 h-4"></i>
              <span id="s1-playText">Khởi hành</span>
            </button>
            <button id="s1-slowBtn" class="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 active:scale-95 text-slate-300 rounded-2xl text-xs font-bold transition cursor-pointer">
              Tua chậm 0.25x
            </button>
            <button id="s1-stepBtn" class="px-3 py-2 bg-slate-800 hover:bg-slate-700 active:scale-95 text-slate-300 rounded-2xl text-xs font-bold transition cursor-pointer" title="Tiến 0.05 giây">
              +0.05s
            </button>
            <button id="s1-resetBtn" class="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 active:scale-95 text-slate-300 rounded-2xl text-xs font-bold transition cursor-pointer">
              Đặt lại
            </button>
          </div>

          <!-- Enrich Controls: Sound, Ruler, Vectors -->
          <div class="flex flex-wrap items-center gap-3 text-xs">
            <button id="simMuteToggleBtn" onclick="window.SimAudio.toggleMute()" class="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 rounded-xl text-xs font-bold flex items-center gap-1.5 transition cursor-pointer border border-slate-700">
              <i data-lucide="${window.SimAudio.isMuted() ? 'volume-x' : 'volume-2'}" class="w-4 h-4 ${window.SimAudio.isMuted() ? 'text-rose-400' : 'text-emerald-400'}"></i>
              <span>${window.SimAudio.isMuted() ? 'Âm thanh: Tắt' : 'Âm thanh: Bật'}</span>
            </button>
            <button id="s1-rulerBtn" class="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 rounded-xl text-xs font-bold flex items-center gap-1.5 transition cursor-pointer border border-slate-700">
              <i data-lucide="ruler" class="w-4 h-4 text-cyan-400"></i>
              <span>Thước đo</span>
            </button>
            <label class="flex items-center gap-1.5 cursor-pointer text-slate-300">
              <input type="checkbox" id="s1-vecToggle" checked class="rounded text-indigo-500">
              <span>Vectơ $\\vec{v}$, $\\vec{a}$</span>
            </label>
            <label class="flex items-center gap-1.5 cursor-pointer text-slate-300">
              <input type="checkbox" id="s1-strobeToggle" checked class="rounded text-indigo-500">
              <span>Hoạt nghiệm 1s</span>
            </label>
          </div>
        </div>

        <!-- Telemetry HUD & Live Canvas -->
        <div class="relative bg-slate-950 rounded-3xl overflow-hidden border border-slate-800 shadow-2xl">
          <!-- Floating Cockpit Telemetry HUD -->
          <div class="absolute top-3 left-4 right-4 z-10 flex flex-wrap items-center justify-between gap-3 pointer-events-none">
            <div class="flex items-center gap-2 bg-slate-900/85 backdrop-blur-md px-3.5 py-1.5 rounded-2xl border border-slate-700/60 shadow-lg text-white font-mono text-xs">
              <span class="text-slate-400">⏱️ THỜI GIAN:</span>
              <span id="s1-timeDisp" class="text-amber-400 font-black text-sm">00:00.00</span>
            </div>
            <div class="flex items-center gap-4 bg-slate-900/85 backdrop-blur-md px-4 py-1.5 rounded-2xl border border-slate-700/60 shadow-lg text-white font-mono text-xs">
              <div>
                <span class="text-slate-400">VẬN TỐC v:</span>
                <span id="s1-vDisp" class="text-cyan-400 font-black text-sm ml-1.5">15.0</span> m/s
                <span id="s1-kmhDisp" class="text-slate-400 text-[10px] ml-1">(54 km/h)</span>
              </div>
              <div class="border-l border-slate-700 pl-3">
                <span class="text-slate-400">QUÃNG ĐƯỜNG s:</span>
                <span id="s1-xDisp" class="text-emerald-400 font-black text-sm ml-1.5">0.0</span> m
              </div>
              <div class="border-l border-slate-700 pl-3">
                <span class="text-slate-400">GIA TỐC a:</span>
                <span id="s1-aDisp" class="text-rose-400 font-black text-sm ml-1.5">-2.5</span> m/s²
              </div>
            </div>
          </div>

          <canvas id="s1-canvas" class="w-full h-[400px] block cursor-crosshair"></canvas>
        </div>

        <!-- Mission Challenges & Parameters -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <!-- Parameter Sliders -->
          <div class="lg:col-span-2 p-5 bg-white rounded-3xl border border-slate-200 shadow-xs space-y-4 text-xs">
            <div class="flex items-center justify-between border-b border-slate-100 pb-2.5">
              <span class="font-extrabold text-slate-900 uppercase tracking-wide flex items-center gap-1.5">
                <i data-lucide="sliders" class="w-4 h-4 text-indigo-600"></i>
                Điều khiển thông số động học
              </span>
              <span class="text-[11px] text-slate-500">Kéo thanh trượt để thử nghiệm</span>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <!-- v0 slider -->
              <div class="space-y-1.5">
                <div class="flex justify-between font-bold">
                  <span class="text-slate-700">Vận tốc ban đầu $v_0$:</span>
                  <span id="s1-v0Val" class="text-indigo-600 font-mono">15 m/s (54 km/h)</span>
                </div>
                <input type="range" id="s1-v0Slider" min="0" max="35" step="1" value="15" class="w-full accent-indigo-600">
                <div class="flex justify-between text-[10px] text-slate-400">
                  <span>0 m/s</span><span>35 m/s (126 km/h)</span>
                </div>
              </div>

              <!-- a slider -->
              <div class="space-y-1.5">
                <div class="flex justify-between font-bold">
                  <span class="text-slate-700">Gia tốc $a$:</span>
                  <span id="s1-aVal" class="text-indigo-600 font-mono">-2.5 m/s²</span>
                </div>
                <input type="range" id="s1-aSlider" min="-8" max="6" step="0.5" value="-2.5" class="w-full accent-indigo-600">
                <div class="flex justify-between text-[10px] text-slate-400">
                  <span>-8 m/s² (Phanh gấp)</span><span>0</span><span>+6 m/s² (Bốc đầu)</span>
                </div>
              </div>

              <!-- Reaction time slider -->
              <div class="space-y-1.5">
                <div class="flex items-center justify-between font-bold">
                  <label class="flex items-center gap-1.5 cursor-pointer text-slate-700">
                    <input type="checkbox" id="s1-reactToggle" checked class="rounded text-indigo-600">
                    <span>Thời gian phản xạ $t_{px}$:</span>
                  </label>
                  <span id="s1-tPxVal" class="text-indigo-600 font-mono">0.50 s</span>
                </div>
                <input type="range" id="s1-tPxSlider" min="0.1" max="1.5" step="0.05" value="0.5" class="w-full accent-indigo-600">
                <div class="flex justify-between text-[10px] text-slate-400">
                  <span>0.1 s (Phản xạ chớp son)</span><span>1.5 s (Buồn ngủ/say rượu)</span>
                </div>
              </div>

              <!-- Obstacle Distance slider -->
              <div class="space-y-1.5">
                <div class="flex items-center justify-between font-bold">
                  <label class="flex items-center gap-1.5 cursor-pointer text-slate-700">
                    <input type="checkbox" id="s1-obsToggle" checked class="rounded text-indigo-600">
                    <span>Chướng ngại vật cách xe:</span>
                  </label>
                  <span id="s1-obsVal" class="text-indigo-600 font-mono">65 m</span>
                </div>
                <input type="range" id="s1-obsSlider" min="30" max="120" step="5" value="65" class="w-full accent-indigo-600">
                <div class="flex justify-between text-[10px] text-slate-400">
                  <span>30 m</span><span>120 m</span>
                </div>
              </div>
            </div>

            <!-- Preset Scenarios -->
            <div class="pt-2 border-t border-slate-100 flex flex-wrap items-center gap-2">
              <span class="font-bold text-slate-800">Kịch bản nhanh:</span>
              <button onclick="window.SIM_S1.loadScenario('brake_safe')" class="px-2.5 py-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-lg font-semibold transition cursor-pointer">
                🚗 Phanh an toàn
              </button>
              <button onclick="window.SIM_S1.loadScenario('galileo')" class="px-2.5 py-1 bg-amber-50 hover:bg-amber-100 text-amber-800 rounded-lg font-semibold transition cursor-pointer">
                ⏱️ Tỉ lệ Galileo 1:3:5:7
              </button>
              <button onclick="window.SIM_S1.loadScenario('accel_100')" class="px-2.5 py-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 rounded-lg font-semibold transition cursor-pointer">
                🏎️ 0-100 km/h trong 5.9s
              </button>
            </div>
          </div>

          <!-- Mission Challenges Panel -->
          <div class="p-5 bg-gradient-to-br from-indigo-950 via-slate-900 to-slate-950 text-white rounded-3xl border border-indigo-800/40 shadow-lg space-y-3.5 text-xs">
            <div class="flex items-center justify-between border-b border-indigo-800/50 pb-2.5">
              <span class="font-extrabold uppercase tracking-wide text-amber-400 flex items-center gap-1.5">
                🏆 Thử Thách Nhiệm Vụ
              </span>
              <span class="text-[10px] bg-indigo-800/80 px-2 py-0.5 rounded-full font-mono text-indigo-200">
                Cơ Học 1D
              </span>
            </div>

            <div class="space-y-3">
              <!-- Mission 1 -->
              <div id="s1-m1Card" class="p-3 rounded-2xl bg-slate-800/80 border border-slate-700 hover:border-indigo-400 transition space-y-1.5">
                <div class="flex items-center justify-between">
                  <span class="font-bold text-slate-200">Nhiệm vụ 1: Đỗ xe an toàn</span>
                  <span id="s1-m1Status" class="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-slate-700 text-slate-300">Chưa xong</span>
                </div>
                <p class="text-[11px] text-slate-400 leading-relaxed">
                  Xe đang chạy $v_0 = 20\\text{ m/s}$, vật cản ở $65\\text{m}$, thời gian phản xạ $0.5\\text{s}$. Hãy chỉnh gia tốc hãm $a$ để xe dừng lại trong khoảng an toàn $58\\text{m} - 64\\text{m}$ mà không va chạm!
                </p>
                <button onclick="window.SIM_S1.startChallenge('m1')" class="mt-1 px-3 py-1 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold cursor-pointer transition">
                  Nhận nhiệm vụ
                </button>
              </div>

              <!-- Mission 2 -->
              <div id="s1-m2Card" class="p-3 rounded-2xl bg-slate-800/80 border border-slate-700 hover:border-indigo-400 transition space-y-1.5">
                <div class="flex items-center justify-between">
                  <span class="font-bold text-slate-200">Nhiệm vụ 2: Siêu xe thể thao</span>
                  <span id="s1-m2Status" class="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-slate-700 text-slate-300">Chưa xong</span>
                </div>
                <p class="text-[11px] text-slate-400 leading-relaxed">
                  Xuất phát từ $0\\text{ m/s}$, tìm gia tốc $a$ sao cho sau đúng $5.9\\text{ s}$, vận tốc xe đạt xấp xỉ $100\\text{ km/h}$ ($27.8\\text{ m/s}$).
                </p>
                <button onclick="window.SIM_S1.startChallenge('m2')" class="mt-1 px-3 py-1 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold cursor-pointer transition">
                  Nhận nhiệm vụ
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    canvas = document.getElementById('s1-canvas');
    if (!canvas) return;

    ruler = new window.SimLabEngine.InteractiveRuler(canvas);
    ruler.setScale(1 / SCALE_X);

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

    const playBtn = document.getElementById('s1-playBtn');
    playBtn.addEventListener('click', () => {
      isRunning = !isRunning;
      playBtn.classList.toggle('bg-rose-600', isRunning);
      playBtn.classList.toggle('bg-indigo-600', !isRunning);
      document.getElementById('s1-playText').textContent = isRunning ? 'Tạm dừng' : 'Tiếp tục';
      if (isRunning) loop();
    });

    document.getElementById('s1-slowBtn').addEventListener('click', (e) => {
      isSlowMo = !isSlowMo;
      e.target.classList.toggle('bg-amber-600', isSlowMo);
      e.target.classList.toggle('text-white', isSlowMo);
      e.target.textContent = isSlowMo ? 'Tốc độ 1.0x' : 'Tua chậm 0.25x';
    });

    document.getElementById('s1-stepBtn').addEventListener('click', () => {
      if (isRunning) {
        isRunning = false;
        document.getElementById('s1-playBtn').classList.remove('bg-rose-600');
        document.getElementById('s1-playBtn').classList.add('bg-indigo-600');
        document.getElementById('s1-playText').textContent = 'Tiếp tục';
      }
      stepPhysics(0.05);
      draw();
    });

    document.getElementById('s1-resetBtn').addEventListener('click', resetSim);

    document.getElementById('s1-rulerBtn').addEventListener('click', (e) => {
      ruler.enabled = !ruler.enabled;
      e.currentTarget.classList.toggle('bg-cyan-700', ruler.enabled);
      e.currentTarget.classList.toggle('text-white', ruler.enabled);
      draw();
    });

    document.getElementById('s1-vecToggle').addEventListener('change', (e) => {
      state.showVectors = e.target.checked;
      draw();
    });

    document.getElementById('s1-strobeToggle').addEventListener('change', (e) => {
      state.showStrobe = e.target.checked;
      draw();
    });

    // Sliders
    const v0Slider = document.getElementById('s1-v0Slider');
    v0Slider.addEventListener('input', (e) => {
      state.v0 = parseFloat(e.target.value);
      document.getElementById('s1-v0Val').textContent = `${state.v0} m/s (${Math.round(state.v0 * 3.6)} km/h)`;
      if (!isRunning) resetSim();
    });

    const aSlider = document.getElementById('s1-aSlider');
    aSlider.addEventListener('input', (e) => {
      state.a = parseFloat(e.target.value);
      document.getElementById('s1-aVal').textContent = `${state.a > 0 ? '+' : ''}${state.a} m/s²`;
      if (!isRunning) resetSim();
    });

    const tPxSlider = document.getElementById('s1-tPxSlider');
    tPxSlider.addEventListener('input', (e) => {
      state.tPx = parseFloat(e.target.value);
      document.getElementById('s1-tPxVal').textContent = `${state.tPx.toFixed(2)} s`;
      if (!isRunning) resetSim();
    });

    document.getElementById('s1-reactToggle').addEventListener('change', (e) => {
      state.hasReaction = e.target.checked;
      if (!isRunning) resetSim();
    });

    const obsSlider = document.getElementById('s1-obsSlider');
    obsSlider.addEventListener('input', (e) => {
      state.obstacleDist = parseFloat(e.target.value);
      document.getElementById('s1-obsVal').textContent = `${state.obstacleDist} m`;
      draw();
    });

    document.getElementById('s1-obsToggle').addEventListener('change', (e) => {
      state.hasObstacle = e.target.checked;
      draw();
    });
  }

  function resetSim() {
    if (animId) cancelAnimationFrame(animId);
    isRunning = false;
    const playBtn = document.getElementById('s1-playBtn');
    if (playBtn) {
      playBtn.classList.remove('bg-rose-600');
      playBtn.classList.add('bg-indigo-600');
      document.getElementById('s1-playText').textContent = 'Khởi hành';
    }

    state.t = 0;
    state.x = 0;
    state.v = state.v0;
    state.curA = 0;
    state.history = [{ t: 0, x: 0, v: state.v0, a: 0 }];
    state.ghostFrames = [{ t: 0, x: 0, v: state.v0 }];
    state.lastGhostT = 0;
    state.crashed = false;
    state.stopped = false;
    particles.clear();

    updateDisplays();
    draw();
  }

  function stepPhysics(dt) {
    if (state.stopped || state.crashed) return;

    // Determine current acceleration based on reaction time
    let effectiveA = 0;
    if (state.a < 0) {
      if (state.hasReaction && state.t < state.tPx) {
        effectiveA = 0; // uniform motion during reaction delay
      } else {
        effectiveA = state.a;
      }
    } else {
      effectiveA = state.a;
    }
    state.curA = effectiveA;

    // Emit tire smoke/sparks
    if (effectiveA < -1 && state.v > 1) {
      const screenX = state.x0 + state.x * SCALE_X;
      particles.emit(screenX - 10, canvasHeight * 0.38, 3, {
        color: '#cbd5e1',
        speed: 1.5,
        life: 25,
        size: 4,
        fade: true
      });
      if (Math.random() < 0.2) window.SimAudio.playBrakeSkid();
    } else if (effectiveA > 2) {
      const screenX = state.x0 + state.x * SCALE_X;
      particles.emit(screenX - 15, canvasHeight * 0.38, 2, {
        color: '#f59e0b',
        speed: 2.5,
        life: 20,
        size: 3,
        spread: 0.8,
        angle: Math.PI
      });
    }

    // Kinematics update
    state.t += dt;
    state.v += effectiveA * dt;
    state.x += (state.v - 0.5 * effectiveA * dt) * dt;

    // Check stop
    if (effectiveA < 0 && state.v <= 0.05) {
      state.v = 0;
      state.stopped = true;
      state.curA = 0;
      checkChallengeSuccess();
    }

    // Check crash into obstacle
    if (state.hasObstacle && state.x >= state.obstacleDist) {
      state.x = state.obstacleDist;
      state.v = 0;
      state.crashed = true;
      particles.burst(state.x0 + state.obstacleDist * SCALE_X, canvasHeight * 0.35, 40);
      window.SimAudio.playImpact(0.5);
    }

    // Ghost frame strobe every 1.0s
    if (state.t - state.lastGhostT >= 1.0) {
      state.ghostFrames.push({ t: state.t, x: state.x, v: state.v });
      state.lastGhostT = state.t;
      window.SimAudio.playTick();
    }

    // History log
    state.history.push({ t: state.t, x: state.x, v: state.v, a: state.curA });
    updateDisplays();
  }

  function loop() {
    if (!isRunning) return;
    const dt = isSlowMo ? (0.016 * 0.25) : 0.016;
    stepPhysics(dt);
    draw();

    if (!state.stopped && !state.crashed) {
      animId = requestAnimationFrame(loop);
    } else {
      isRunning = false;
      const playBtn = document.getElementById('s1-playBtn');
      if (playBtn) {
        playBtn.classList.remove('bg-rose-600');
        playBtn.classList.add('bg-indigo-600');
        document.getElementById('s1-playText').textContent = 'Hoàn tất';
      }
    }
  }

  function updateDisplays() {
    const mins = Math.floor(state.t / 60);
    const secs = (state.t % 60).toFixed(2);
    const timeStr = `${mins.toString().padStart(2, '0')}:${secs.padStart(5, '0')}`;
    
    const tElem = document.getElementById('s1-timeDisp');
    if (tElem) tElem.textContent = timeStr;

    const vElem = document.getElementById('s1-vDisp');
    if (vElem) vElem.textContent = Math.max(0, state.v).toFixed(1);

    const kmhElem = document.getElementById('s1-kmhDisp');
    if (kmhElem) kmhElem.textContent = `(${Math.round(Math.max(0, state.v) * 3.6)} km/h)`;

    const xElem = document.getElementById('s1-xDisp');
    if (xElem) xElem.textContent = state.x.toFixed(1);

    const aElem = document.getElementById('s1-aDisp');
    if (aElem) aElem.textContent = (state.curA > 0 ? '+' : '') + state.curA.toFixed(1);
  }

  function draw() {
    if (!ctx) return;

    const w = canvasWidth;
    const h = canvasHeight;
    const trackH = h * 0.52;
    const graphH = h * 0.48;

    // 1. Background
    window.SimLabEngine.drawLabGrid(ctx, w, h);

    // 2. Road & Scenery
    drawTrack(w, trackH);

    // 3. Strobe Ghost Frames
    if (state.showStrobe) {
      drawGhostFrames(trackH);
    }

    // 4. Obstacle / Wall
    if (state.hasObstacle) {
      drawObstacle(trackH);
    }

    // 5. Active Car & Dynamic Neon Vectors
    drawCar(trackH);

    // 6. Particles
    particles.updateAndDraw(ctx);

    // 7. Interactive Laser Caliper Ruler
    ruler.draw(ctx);

    // 8. Dual Kinematics Graphs: v-t (left) and d-t (right)
    drawGraphs(w, h, trackH, graphH);
  }

  function drawTrack(w, trackH) {
    const roadY = trackH * 0.65;
    const roadH = trackH * 0.35;

    // Asphalt surface
    const asphaltGrad = ctx.createLinearGradient(0, roadY, 0, roadY + roadH);
    asphaltGrad.addColorStop(0, '#1e293b');
    asphaltGrad.addColorStop(1, '#0f172a');
    ctx.fillStyle = asphaltGrad;
    ctx.fillRect(0, roadY, w, roadH);

    // Neon Yellow Road Edge Lines
    ctx.strokeStyle = '#eab308';
    ctx.lineWidth = 2.5;
    ctx.shadowColor = '#eab308';
    ctx.shadowBlur = 6;
    ctx.beginPath();
    ctx.moveTo(0, roadY);
    ctx.lineTo(w, roadY);
    ctx.moveTo(0, roadY + roadH);
    ctx.lineTo(w, roadY + roadH);
    ctx.stroke();
    ctx.shadowBlur = 0;

    // Dashed center line
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
    ctx.lineWidth = 2;
    ctx.setLineDash([20, 15]);
    ctx.beginPath();
    ctx.moveTo(0, roadY + roadH * 0.5);
    ctx.lineTo(w, roadY + roadH * 0.5);
    ctx.stroke();
    ctx.setLineDash([]);

    // Metric ruler markings every 10m
    ctx.fillStyle = '#64748b';
    ctx.font = '10px monospace';
    ctx.textAlign = 'center';

    for (let m = 0; m <= 150; m += 10) {
      const px = state.x0 + m * SCALE_X;
      if (px > w) break;

      ctx.strokeStyle = (m % 50 === 0) ? '#38bdf8' : '#475569';
      ctx.lineWidth = (m % 50 === 0) ? 2 : 1;
      ctx.beginPath();
      ctx.moveTo(px, roadY + roadH);
      ctx.lineTo(px, roadY + roadH + ((m % 50 === 0) ? 12 : 6));
      ctx.stroke();

      ctx.fillStyle = (m % 50 === 0) ? '#38bdf8' : '#64748b';
      ctx.fillText(`${m}m`, px, roadY + roadH + 22);
    }
  }

  function drawObstacle(trackH) {
    const obsX = state.x0 + state.obstacleDist * SCALE_X;
    const roadY = trackH * 0.65;
    const roadH = trackH * 0.35;

    // Hazard zone stripes
    ctx.save();
    ctx.fillStyle = 'rgba(239, 68, 68, 0.2)';
    ctx.fillRect(obsX - 15, roadY, 15, roadH);

    // Hazard Barrier
    ctx.fillStyle = '#ef4444';
    ctx.shadowColor = '#ef4444';
    ctx.shadowBlur = 10;
    ctx.fillRect(obsX - 6, roadY - 15, 12, roadH + 15);
    ctx.shadowBlur = 0;

    // Warning text
    ctx.fillStyle = '#fca5a5';
    ctx.font = 'bold 9px system-ui';
    ctx.textAlign = 'center';
    ctx.fillText('RÀO CHẮN', obsX, roadY - 20);
    ctx.restore();
  }

  function drawGhostFrames(trackH) {
    const roadY = trackH * 0.65;
    const carY = roadY + 12;

    state.ghostFrames.forEach((gf, i) => {
      if (i === 0) return; // skip start
      const gx = state.x0 + gf.x * SCALE_X;
      if (gx > canvasWidth) return;

      ctx.save();
      ctx.globalAlpha = 0.25;
      drawCarShape(gx, carY, '#818cf8', false);
      ctx.restore();

      // Timestamp & Galileo interval
      ctx.fillStyle = '#94a3b8';
      ctx.font = '9px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`${gf.t.toFixed(0)}s (${gf.x.toFixed(1)}m)`, gx, carY - 24);
    });
  }

  function drawCar(trackH) {
    const roadY = trackH * 0.65;
    const carY = roadY + 12;
    const screenX = state.x0 + state.x * SCALE_X;

    // Draw Sports Car Body
    drawCarShape(screenX, carY, '#6366f1', true);

    // Dynamic Vectors: v (cyan) and a (rose)
    if (state.showVectors) {
      // Velocity vector
      const vLen = state.v * 3;
      if (Math.abs(vLen) > 3) {
        window.SimLabEngine.drawNeonVector(
          ctx, 
          screenX + 25, 
          carY - 14, 
          screenX + 25 + vLen, 
          carY - 14, 
          '#06b6d4', 
          'v', 
          `${state.v.toFixed(1)} m/s`
        );
      }

      // Acceleration vector
      const aLen = state.curA * 12;
      if (Math.abs(aLen) > 4) {
        window.SimLabEngine.drawNeonVector(
          ctx, 
          screenX, 
          carY + 28, 
          screenX + aLen, 
          carY + 28, 
          state.curA > 0 ? '#10b981' : '#f43f5e', 
          'a', 
          `${state.curA.toFixed(1)} m/s²`
        );
      }
    }
  }

  function drawCarShape(x, y, bodyColor, isPrimary = false) {
    ctx.save();

    // Headlight Beam Cone
    if (isPrimary && !state.crashed) {
      const grad = ctx.createRadialGradient(x + 35, y - 6, 2, x + 120, y - 6, 90);
      grad.addColorStop(0, 'rgba(56, 189, 248, 0.45)');
      grad.addColorStop(1, 'rgba(56, 189, 248, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(x + 35, y - 8);
      ctx.lineTo(x + 150, y - 30);
      ctx.lineTo(x + 150, y + 16);
      ctx.closePath();
      ctx.fill();
    }

    // Car Body Gradient
    const bGrad = ctx.createLinearGradient(x - 30, y - 18, x + 35, y + 10);
    bGrad.addColorStop(0, '#4338ca');
    bGrad.addColorStop(0.5, bodyColor);
    bGrad.addColorStop(1, '#312e81');

    ctx.fillStyle = bGrad;
    if (isPrimary) {
      ctx.shadowColor = bodyColor;
      ctx.shadowBlur = 10;
    }

    // Aerodynamic Chassis
    ctx.beginPath();
    ctx.moveTo(x - 30, y + 8);
    ctx.lineTo(x + 34, y + 8);
    ctx.quadraticCurveTo(x + 38, y + 2, x + 35, y - 6);
    ctx.lineTo(x + 15, y - 9);
    ctx.lineTo(x + 4, y - 18);
    ctx.lineTo(x - 18, y - 18);
    ctx.lineTo(x - 26, y - 8);
    ctx.lineTo(x - 32, y - 4);
    ctx.closePath();
    ctx.fill();
    ctx.shadowBlur = 0;

    // Cockpit Tinted Glass
    ctx.fillStyle = '#0ea5e9';
    ctx.beginPath();
    ctx.moveTo(x + 13, y - 9);
    ctx.lineTo(x + 3, y - 16);
    ctx.lineTo(x - 16, y - 16);
    ctx.lineTo(x - 12, y - 9);
    ctx.closePath();
    ctx.fill();

    // Wheels
    const drawWheel = (wx, wy) => {
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.arc(wx, wy, 7, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(wx, wy, 4, 0, Math.PI * 2);
      ctx.stroke();

      // Spinning hub spokes
      const spinAngle = (state.x * 0.8) % (Math.PI * 2);
      ctx.beginPath();
      ctx.moveTo(wx - Math.cos(spinAngle) * 4, wy - Math.sin(spinAngle) * 4);
      ctx.lineTo(wx + Math.cos(spinAngle) * 4, wy + Math.sin(spinAngle) * 4);
      ctx.stroke();
    };

    drawWheel(x - 18, y + 9);
    drawWheel(x + 22, y + 9);

    ctx.restore();
  }

  function drawGraphs(w, h, trackH, graphH) {
    const gy = trackH + 10;
    const gh = graphH - 20;
    const gw = (w - 30) / 2;

    // Separator Line
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.2)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, trackH);
    ctx.lineTo(w, trackH);
    ctx.stroke();

    // 1. v-t Graph (Left)
    drawSingleGraph(10, gy, gw, gh, 'Đồ thị Vận tốc - Thời gian (v - t)', 't (s)', 'v (m/s)', 'v', '#06b6d4', 0, 35);

    // 2. d-t Graph (Right)
    drawSingleGraph(20 + gw, gy, gw, gh, 'Đồ thị Quãng đường - Thời gian (s - t)', 't (s)', 's (m)', 'x', '#10b981', 0, 120);
  }

  function drawSingleGraph(gx, gy, gw, gh, title, xLbl, yLbl, key, color, minVal, maxVal) {
    ctx.save();

    // Panel card
    ctx.fillStyle = 'rgba(15, 23, 42, 0.6)';
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.15)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(gx, gy, gw, gh, 8);
    ctx.fill();
    ctx.stroke();

    // Title
    ctx.fillStyle = '#e2e8f0';
    ctx.font = 'bold 11px system-ui';
    ctx.textAlign = 'left';
    ctx.fillText(title, gx + 10, gy + 16);

    // Coordinates mapping
    const padL = 35, padR = 15, padT = 28, padB = 22;
    const axW = gw - padL - padR;
    const axH = gh - padT - padB;
    const axOriginX = gx + padL;
    const axOriginY = gy + padT + axH;

    // Axes
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(axOriginX, gy + padT);
    ctx.lineTo(axOriginX, axOriginY);
    ctx.lineTo(axOriginX + axW, axOriginY);
    ctx.stroke();

    // Axis labels
    ctx.fillStyle = '#94a3b8';
    ctx.font = '9px monospace';
    ctx.textAlign = 'right';
    ctx.fillText(yLbl, axOriginX - 4, gy + padT + 8);
    ctx.textAlign = 'center';
    ctx.fillText(xLbl, axOriginX + axW, axOriginY + 14);

    // Dynamic data plot
    if (state.history.length > 1) {
      const maxT = Math.max(8, state.t);

      ctx.strokeStyle = color;
      ctx.shadowColor = color;
      ctx.shadowBlur = 6;
      ctx.lineWidth = 2;
      ctx.beginPath();

      state.history.forEach((pt, i) => {
        const px = axOriginX + (pt.t / maxT) * axW;
        const normY = (pt[key] - minVal) / (maxVal - minVal);
        const py = axOriginY - Math.max(0, Math.min(1, normY)) * axH;

        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();
      ctx.shadowBlur = 0;
    }

    ctx.restore();
  }

  // Preset Scenarios
  function loadScenario(type) {
    if (type === 'brake_safe') {
      state.v0 = 20;
      state.a = -3.5;
      state.tPx = 0.5;
      state.hasReaction = true;
      state.obstacleDist = 70;
      state.hasObstacle = true;
    } else if (type === 'galileo') {
      state.v0 = 0;
      state.a = 2.0;
      state.hasReaction = false;
      state.hasObstacle = false;
      state.showStrobe = true;
    } else if (type === 'accel_100') {
      state.v0 = 0;
      state.a = 4.71; // 100 km/h (27.78 m/s) in 5.9s
      state.hasReaction = false;
      state.hasObstacle = false;
    }

    syncSliders();
    resetSim();
  }

  function syncSliders() {
    const v0s = document.getElementById('s1-v0Slider');
    if (v0s) {
      v0s.value = state.v0;
      document.getElementById('s1-v0Val').textContent = `${state.v0} m/s (${Math.round(state.v0 * 3.6)} km/h)`;
    }
    const as = document.getElementById('s1-aSlider');
    if (as) {
      as.value = state.a;
      document.getElementById('s1-aVal').textContent = `${state.a > 0 ? '+' : ''}${state.a} m/s²`;
    }
    const tps = document.getElementById('s1-tPxSlider');
    if (tps) {
      tps.value = state.tPx;
      document.getElementById('s1-tPxVal').textContent = `${state.tPx.toFixed(2)} s`;
    }
  }

  // Mission Challenges Handling
  function startChallenge(id) {
    state.activeChallenge = id;
    if (id === 'm1') {
      state.v0 = 20;
      state.tPx = 0.5;
      state.hasReaction = true;
      state.obstacleDist = 65;
      state.hasObstacle = true;
      state.a = -2.0; // Needs adjustment!
    } else if (id === 'm2') {
      state.v0 = 0;
      state.hasReaction = false;
      state.hasObstacle = false;
      state.a = 2.0; // Needs adjustment!
    }
    syncSliders();
    resetSim();
  }

  function checkChallengeSuccess() {
    if (!state.activeChallenge) return;

    if (state.activeChallenge === 'm1') {
      // Must stop in [58m, 64m] without crash
      if (!state.crashed && state.x >= 58 && state.x <= 64.5) {
        window.SimLabEngine.MissionManager.completeMission('s1_m1', 'Tài Xế Phanh Điêu Luyện', 50);
        checkMissionStatuses();
      }
    } else if (state.activeChallenge === 'm2') {
      // Must reach v ≈ 27.8 m/s around t ≈ 5.9s (a ≈ 4.5 to 5.0)
      if (Math.abs(state.a - 4.71) < 0.35) {
        window.SimLabEngine.MissionManager.completeMission('s1_m2', 'Kỷ Lục Tăng Tốc 0-100 km/h', 50);
        checkMissionStatuses();
      }
    }
  }

  function checkMissionStatuses() {
    const isM1Done = window.SimLabEngine.MissionManager.isCompleted('s1_m1');
    const s1Elem = document.getElementById('s1-m1Status');
    if (s1Elem) {
      s1Elem.textContent = isM1Done ? '✓ Đã Đạt' : 'Chưa xong';
      s1Elem.className = isM1Done ? 'font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-slate-700 text-slate-300';
    }

    const isM2Done = window.SimLabEngine.MissionManager.isCompleted('s1_m2');
    const s2Elem = document.getElementById('s1-m2Status');
    if (s2Elem) {
      s2Elem.textContent = isM2Done ? '✓ Đã Đạt' : 'Chưa xong';
      s2Elem.className = isM2Done ? 'font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-slate-700 text-slate-300';
    }
  }

  function destroy() {
    if (animId) cancelAnimationFrame(animId);
    window.removeEventListener('resize', resizeCanvas);
  }

  window.SIM_S1 = {
    init: initSim,
    destroy,
    loadScenario,
    startChallenge
  };
})();
