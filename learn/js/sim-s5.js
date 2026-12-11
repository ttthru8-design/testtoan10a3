// learn/js/sim-s5.js
// Simulation 5 (Bài 9 & 10): Máng Nghiêng Galileo & Định Luật Số Lẻ 1:3:5:7
// Historic Incline Plane, Brass Bells with Audio Chimes, Equal Time Rhythm & Odd Number Ratio Proof

(function() {
  'use strict';

  let canvas, ctx, canvasWidth = 800, canvasHeight = 440;
  let animId = null;
  let isRunning = false;
  let isSlowMo = false;
  let particles = null;
  let ruler = null;

  // Track & Ball Setup
  let state = {
    thetaDeg: 8.0,        // incline angle (degrees)
    g: 9.8,               // m/s^2
    trackLengthM: 16.0,   // total track length in meters
    baseUnitM: 0.8,       // d = 0.8m
    
    // 4 Bells at positions: d, 4d, 9d, 16d
    // Corresponding to times: 1t, 2t, 3t, 4t
    bells: [
      { id: 1, posM: 0.8, struck: false, ringTime: null },   // 1^2 * d = 0.8m
      { id: 2, posM: 3.2, struck: false, ringTime: null },   // 2^2 * d = 3.2m
      { id: 3, posM: 7.2, struck: false, ringTime: null },   // 3^2 * d = 7.2m
      { id: 4, posM: 12.8, struck: false, ringTime: null }   // 4^2 * d = 12.8m
    ],

    // Ball runtime
    t: 0,
    s: 0,                 // distance traveled along track (m)
    v: 0,                 // velocity (m/s)
    a: 0,                 // acceleration a = g*sin(theta)
    landed: false,
    strikeHistory: []     // [{id, t, s}]
  };

  const SCALE = 40; // 1 meter = 40 pixels along incline

  function initSim(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    particles = new window.SimLabEngine.ParticleEngine();

    container.innerHTML = `
      <div class="space-y-4">
        <!-- Top Toolbar -->
        <div class="flex flex-wrap items-center justify-between gap-3 p-4 bg-slate-900 text-white rounded-3xl border border-slate-800 shadow-xl">
          <div class="flex items-center gap-2">
            <button id="s5-playBtn" class="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 active:scale-95 text-white rounded-2xl text-xs font-black flex items-center gap-1.5 transition shadow-lg shadow-indigo-600/30 cursor-pointer">
              <i data-lucide="play" class="w-4 h-4"></i>
              <span id="s5-playText">Thả bi lăn</span>
            </button>
            <button id="s5-slowBtn" class="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 active:scale-95 text-slate-300 rounded-2xl text-xs font-bold transition cursor-pointer">
              Tua chậm 0.25x
            </button>
            <button id="s5-resetBtn" class="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 active:scale-95 text-slate-300 rounded-2xl text-xs font-bold transition cursor-pointer">
              Đặt lại lên đỉnh
            </button>
          </div>

          <!-- Controls & Audio -->
          <div class="flex flex-wrap items-center gap-3 text-xs">
            <button id="simMuteToggleBtn" onclick="window.SimAudio.toggleMute()" class="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 rounded-xl text-xs font-bold flex items-center gap-1.5 transition cursor-pointer border border-slate-700">
              <i data-lucide="${window.SimAudio.isMuted() ? 'volume-x' : 'volume-2'}" class="w-4 h-4 ${window.SimAudio.isMuted() ? 'text-rose-400' : 'text-emerald-400'}"></i>
              <span>${window.SimAudio.isMuted() ? 'Âm thanh: Tắt' : 'Âm thanh: Bật'}</span>
            </button>
            <button id="s5-rulerBtn" class="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 rounded-xl text-xs font-bold flex items-center gap-1.5 transition cursor-pointer border border-slate-700">
              <i data-lucide="ruler" class="w-4 h-4 text-cyan-400"></i>
              <span>Thước đo</span>
            </button>
            <div class="flex items-center gap-1.5 bg-slate-800/80 px-3 py-1.5 rounded-xl border border-slate-700 font-mono text-xs">
              <span class="text-slate-400">Gia tốc a = g·sin(α) =</span>
              <span id="s5-aDisp" class="text-amber-400 font-bold">1.36 m/s²</span>
            </div>
          </div>
        </div>

        <!-- Telemetry Canvas -->
        <div class="relative bg-slate-950 rounded-3xl overflow-hidden border border-slate-800 shadow-2xl">
          <!-- Floating Metronome Bell Timeline HUD -->
          <div class="absolute top-3 left-4 right-4 z-10 flex flex-wrap items-center justify-between gap-2 pointer-events-none text-xs font-mono text-white">
            <div class="flex items-center gap-3 bg-slate-900/85 backdrop-blur-md px-3.5 py-1.5 rounded-2xl border border-slate-700/60 shadow-lg">
              <div><span class="text-slate-400">⏱️ THỜI GIAN:</span> <span id="s5-tDisp" class="text-amber-400 font-bold">0.00s</span></div>
              <div class="border-l border-slate-700 pl-2"><span class="text-slate-400">QUÃNG ĐƯỜNG s:</span> <span id="s5-sDisp" class="text-emerald-400 font-bold">0.0m</span></div>
              <div class="border-l border-slate-700 pl-2"><span class="text-slate-400">VẬN TỐC v:</span> <span id="s5-vDisp" class="text-cyan-400 font-bold">0.0 m/s</span></div>
            </div>
            <div class="flex items-center gap-2 bg-slate-900/85 backdrop-blur-md px-3 py-1.5 rounded-2xl border border-slate-700/60 shadow-lg text-[11px]">
              <span class="text-slate-400">🔔 NHỊP CHUÔNG:</span>
              <span id="s5-rhythmDisp" class="text-amber-300 font-bold font-mono">Chờ xuất phát...</span>
            </div>
          </div>

          <canvas id="s5-canvas" class="w-full h-[400px] block cursor-crosshair"></canvas>
        </div>

        <!-- Controls & Ratio Explanation -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-4 text-xs">
          <!-- Slider Panel -->
          <div class="lg:col-span-2 p-5 bg-white rounded-3xl border border-slate-200 shadow-xs space-y-4">
            <div class="flex items-center justify-between border-b border-slate-100 pb-2.5">
              <span class="font-extrabold text-slate-900 uppercase tracking-wide flex items-center gap-1.5">
                <i data-lucide="sliders" class="w-4 h-4 text-indigo-600"></i>
                Góc Nghiêng Máng Galileo
              </span>
              <span class="text-[11px] text-slate-500">Gia tốc tỉ lệ với $\\sin\\alpha$</span>
            </div>

            <!-- Angle Slider -->
            <div class="space-y-1.5">
              <div class="flex justify-between font-bold">
                <span class="text-slate-700">Góc nghiêng $\\alpha$:</span>
                <span id="s5-angleVal" class="text-indigo-600 font-mono">8.0°</span>
              </div>
              <input type="range" id="s5-angleSlider" min="2" max="25" step="0.5" value="8" class="w-full accent-indigo-600">
              <div class="flex justify-between text-[10px] text-slate-400">
                <span>2.0° (Lăn chậm)</span><span>8.0° (Chuẩn Galileo)</span><span>25.0° (Rất dốc)</span>
              </div>
            </div>

            <!-- Mathematical Proof Callout -->
            <div class="p-4 bg-amber-50/80 rounded-2xl border border-amber-200 text-amber-950 space-y-2 leading-relaxed">
              <div class="font-bold flex items-center gap-1.5 text-amber-900">
                <span>📜 Phát hiện thiên tài của Galileo Galilei (Năm 1604):</span>
              </div>
              <p>
                Thời kỳ đó chưa có đồng hồ bấm giây! Galileo đã khéo léo dùng <b>máng nghiêng</b> để làm chậm chuyển động rơi, và treo các quả chuông tại các vị trí tỉ lệ bình phương thời gian: $s_1 = 1d$, $s_2 = 4d$, $s_3 = 9d$, $s_4 = 16d$.
              </p>
              <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 font-mono text-[11px] text-center">
                <div class="bg-white/80 p-2 rounded-xl border border-amber-200">
                  <div class="text-slate-500 text-[10px]">Giây thứ 1</div>
                  <div class="font-black text-indigo-700">Δs₁ = 1d</div>
                </div>
                <div class="bg-white/80 p-2 rounded-xl border border-amber-200">
                  <div class="text-slate-500 text-[10px]">Giây thứ 2</div>
                  <div class="font-black text-indigo-700">Δs₂ = 3d</div>
                </div>
                <div class="bg-white/80 p-2 rounded-xl border border-amber-200">
                  <div class="text-slate-500 text-[10px]">Giây thứ 3</div>
                  <div class="font-black text-indigo-700">Δs₃ = 5d</div>
                </div>
                <div class="bg-white/80 p-2 rounded-xl border border-amber-200">
                  <div class="text-slate-500 text-[10px]">Giây thứ 4</div>
                  <div class="font-black text-indigo-700">Δs₄ = 7d</div>
                </div>
              </div>
              <p class="text-[11px] text-amber-900 italic">
                👉 Quãng đường đi được trong các khoảng thời gian bằng nhau liên tiếp luôn tỉ lệ với dãy số lẻ: <b>$1 : 3 : 5 : 7$</b>!
              </p>
            </div>
          </div>

          <!-- Mission Challenge Card -->
          <div class="p-5 bg-gradient-to-br from-indigo-950 via-slate-900 to-slate-950 text-white rounded-3xl border border-indigo-800/40 shadow-lg space-y-3.5">
            <div class="flex items-center justify-between border-b border-indigo-800/50 pb-2.5">
              <span class="font-extrabold uppercase tracking-wide text-amber-400 flex items-center gap-1.5">
                🏆 Thử Thách Nhịp Chuông
              </span>
              <span id="s5-m1Status" class="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-slate-700 text-slate-300">
                Chưa xong
              </span>
            </div>

            <div class="space-y-3">
              <p class="text-[11px] text-slate-300 leading-relaxed">
                Hãy bấm "Thả bi lăn" và lắng nghe <b>4 tiếng chuông gõ nhịp</b>. Quan sát âm thanh vang lên nhịp nhàng, đều đặn từng khoảng thời gian $\Delta t$ bằng nhau!
              </p>

              <div class="p-3 bg-slate-800/80 rounded-xl border border-slate-700 space-y-1.5">
                <div class="text-[10px] text-slate-400 uppercase font-mono">Bảng nhịp ghi nhận:</div>
                <div id="s5-bellLog" class="font-mono text-[11px] text-cyan-300 space-y-1">
                  <div>Chuông 1: -- s</div>
                  <div>Chuông 2: -- s (Δt: --)</div>
                  <div>Chuông 3: -- s (Δt: --)</div>
                  <div>Chuông 4: -- s (Δt: --)</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    canvas = document.getElementById('s5-canvas');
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

    const playBtn = document.getElementById('s5-playBtn');
    playBtn.addEventListener('click', () => {
      isRunning = !isRunning;
      playBtn.classList.toggle('bg-rose-600', isRunning);
      playBtn.classList.toggle('bg-indigo-600', !isRunning);
      document.getElementById('s5-playText').textContent = isRunning ? 'Tạm dừng' : 'Thả bi lăn';
      if (isRunning) loop();
    });

    document.getElementById('s5-slowBtn').addEventListener('click', (e) => {
      isSlowMo = !isSlowMo;
      e.target.classList.toggle('bg-amber-600', isSlowMo);
      e.target.classList.toggle('text-white', isSlowMo);
      e.target.textContent = isSlowMo ? 'Tốc độ 1.0x' : 'Tua chậm 0.25x';
    });

    document.getElementById('s5-resetBtn').addEventListener('click', resetSim);

    document.getElementById('s5-rulerBtn').addEventListener('click', (e) => {
      ruler.enabled = !ruler.enabled;
      e.currentTarget.classList.toggle('bg-cyan-700', ruler.enabled);
      e.currentTarget.classList.toggle('text-white', ruler.enabled);
      draw();
    });

    const aSlider = document.getElementById('s5-angleSlider');
    aSlider.addEventListener('input', (e) => {
      state.thetaDeg = parseFloat(e.target.value);
      document.getElementById('s5-angleVal').textContent = `${state.thetaDeg.toFixed(1)}°`;
      const a = state.g * Math.sin(state.thetaDeg * Math.PI / 180);
      document.getElementById('s5-aDisp').textContent = `${a.toFixed(2)} m/s²`;
      if (!isRunning) resetSim();
    });
  }

  function resetSim() {
    if (animId) cancelAnimationFrame(animId);
    isRunning = false;

    const playBtn = document.getElementById('s5-playBtn');
    if (playBtn) {
      playBtn.classList.remove('bg-rose-600');
      playBtn.classList.add('bg-indigo-600');
      document.getElementById('s5-playText').textContent = 'Thả bi lăn';
    }

    state.t = 0;
    state.s = 0;
    state.v = 0;
    state.landed = false;
    state.strikeHistory = [];
    state.bells.forEach(b => {
      b.struck = false;
      b.ringTime = null;
    });

    const rad = state.thetaDeg * Math.PI / 180;
    state.a = state.g * Math.sin(rad);

    updateTelemetry();
    draw();
  }

  function loop() {
    if (!isRunning) return;
    const dt = isSlowMo ? (0.016 * 0.25) : 0.016;

    state.t += dt;
    state.v += state.a * dt;
    state.s += state.v * dt;

    // Check bell strikes
    state.bells.forEach((b, idx) => {
      if (!b.struck && state.s >= b.posM) {
        b.struck = true;
        b.ringTime = state.t;
        state.strikeHistory.push({ id: b.id, t: state.t, s: b.posM });

        // Play Harmonic Bell Chime
        const pitchMod = [1.0, 1.25, 1.5, 2.0][idx];
        window.SimAudio.playBell(pitchMod);

        // Acoustic shockwave particle ripple
        const trackStart = { x: 70, y: 70 };
        const rad = state.thetaDeg * Math.PI / 180;
        const bx = trackStart.x + Math.cos(rad) * b.posM * SCALE;
        const by = trackStart.y + Math.sin(rad) * b.posM * SCALE - 20;

        particles.burst(bx, by, 20);
        updateBellLog();
      }
    });

    // End of track
    if (state.s >= state.trackLengthM) {
      state.s = state.trackLengthM;
      state.landed = true;
      isRunning = false;
      window.SimAudio.playImpact(0.3);

      const playBtn = document.getElementById('s5-playBtn');
      if (playBtn) {
        playBtn.classList.remove('bg-rose-600');
        playBtn.classList.add('bg-indigo-600');
        document.getElementById('s5-playText').textContent = 'Hoàn tất';
      }

      checkChallengeSuccess();
    }

    updateTelemetry();
    draw();

    if (isRunning) {
      animId = requestAnimationFrame(loop);
    }
  }

  function updateTelemetry() {
    const tElem = document.getElementById('s5-tDisp');
    if (tElem) tElem.textContent = `${state.t.toFixed(2)}s`;

    const sElem = document.getElementById('s5-sDisp');
    if (sElem) sElem.textContent = `${state.s.toFixed(2)}m`;

    const vElem = document.getElementById('s5-vDisp');
    if (vElem) vElem.textContent = `${state.v.toFixed(2)} m/s`;

    const aElem = document.getElementById('s5-aDisp');
    if (aElem) aElem.textContent = `${state.a.toFixed(2)} m/s²`;
  }

  function updateBellLog() {
    const logElem = document.getElementById('s5-bellLog');
    if (!logElem) return;

    let html = '';
    state.bells.forEach((b, i) => {
      if (b.struck) {
        const prevT = (i === 0) ? 0 : state.bells[i - 1].ringTime;
        const dtStr = (i === 0) ? `t₁ = ${b.ringTime.toFixed(2)}s` : `Δt = ${(b.ringTime - prevT).toFixed(2)}s`;
        html += `<div class="text-emerald-400 font-bold">🔔 Chuông ${b.id}: ${b.ringTime.toFixed(2)}s (${dtStr})</div>`;
      } else {
        html += `<div class="text-slate-500">Chuông ${b.id}: -- s</div>`;
      }
    });
    logElem.innerHTML = html;

    const rhElem = document.getElementById('s5-rhythmDisp');
    if (rhElem && state.strikeHistory.length > 0) {
      rhElem.textContent = `Đã gõ ${state.strikeHistory.length}/4 chuông nhịp đều!`;
    }
  }

  function draw() {
    if (!ctx) return;
    const w = canvasWidth;
    const h = canvasHeight;

    // 1. Lab Background
    window.SimLabEngine.drawLabGrid(ctx, w, h);

    // 2. Inclined Wooden Track
    const trackStart = { x: 70, y: 70 };
    const rad = state.thetaDeg * Math.PI / 180;
    const trackPx = state.trackLengthM * SCALE;
    const trackEnd = {
      x: trackStart.x + Math.cos(rad) * trackPx,
      y: trackStart.y + Math.sin(rad) * trackPx
    };

    drawInclineTrack(trackStart, trackEnd, rad);

    // 3. Bells Suspended Along Track
    state.bells.forEach((b, idx) => {
      const bx = trackStart.x + Math.cos(rad) * b.posM * SCALE;
      const by = trackStart.y + Math.sin(rad) * b.posM * SCALE;
      drawBrassBell(bx, by - 22, b.id, b.struck, rad, b.posM);
    });

    // 4. Rolling Steel Sphere
    const ballX = trackStart.x + Math.cos(rad) * state.s * SCALE;
    const ballY = trackStart.y + Math.sin(rad) * state.s * SCALE - 8;
    drawSphere(ballX, ballY, state.v);

    // 5. Particles
    particles.updateAndDraw(ctx);

    // 6. Ruler
    ruler.draw(ctx);
  }

  function drawInclineTrack(start, end, rad) {
    ctx.save();

    // Triangle incline base support
    ctx.fillStyle = 'rgba(30, 41, 59, 0.4)';
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(start.x, start.y);
    ctx.lineTo(end.x, end.y);
    ctx.lineTo(start.x, end.y);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Main Track Beam (Polished wood / aluminum)
    ctx.shadowColor = '#475569';
    ctx.shadowBlur = 6;
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(start.x, start.y);
    ctx.lineTo(end.x, end.y);
    ctx.stroke();
    ctx.shadowBlur = 0;

    // Angle Arc indicator
    ctx.strokeStyle = '#eab308';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(start.x, end.y, 45, -rad, 0);
    ctx.stroke();

    ctx.fillStyle = '#eab308';
    ctx.font = 'bold 10px monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`α = ${state.thetaDeg}°`, start.x + 55, end.y - 6);

    ctx.restore();
  }

  function drawBrassBell(x, y, id, isStruck, rad, posM) {
    ctx.save();

    // Suspension wire from support bar
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x, y - 18);
    ctx.lineTo(x, y);
    ctx.stroke();

    // Brass Bell
    const bellGrad = ctx.createLinearGradient(x - 8, y, x + 8, y);
    bellGrad.addColorStop(0, '#d97706');
    bellGrad.addColorStop(0.5, '#fbbf24');
    bellGrad.addColorStop(1, '#92400e');

    ctx.fillStyle = bellGrad;
    if (isStruck) {
      ctx.shadowColor = '#fbbf24';
      ctx.shadowBlur = 14;
    }

    ctx.beginPath();
    ctx.arc(x, y, 7, Math.PI, 0);
    ctx.lineTo(x + 9, y + 10);
    ctx.lineTo(x - 9, y + 10);
    ctx.closePath();
    ctx.fill();
    ctx.shadowBlur = 0;

    // Clapper hammer
    ctx.fillStyle = '#78350f';
    ctx.beginPath();
    ctx.arc(x, y + 12, 2.5, 0, Math.PI * 2);
    ctx.fill();

    // Distance & Ratio Tag
    const ratios = ['1d (0.8m)', '4d (3.2m)', '9d (7.2m)', '16d (12.8m)'];
    ctx.fillStyle = isStruck ? '#fbbf24' : '#cbd5e1';
    ctx.font = 'bold 9px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`B${id}: ${ratios[id - 1]}`, x, y - 24);

    ctx.restore();
  }

  function drawSphere(x, y, v) {
    ctx.save();
    ctx.shadowColor = '#38bdf8';
    ctx.shadowBlur = 8;

    const bGrad = ctx.createRadialGradient(x - 2, y - 2, 1, x, y, 9);
    bGrad.addColorStop(0, '#ffffff');
    bGrad.addColorStop(0.5, '#38bdf8');
    bGrad.addColorStop(1, '#0284c7');

    ctx.fillStyle = bGrad;
    ctx.beginPath();
    ctx.arc(x, y, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    // Rolling rotation spot
    const spin = state.s * 4;
    ctx.fillStyle = '#0369a1';
    ctx.beginPath();
    ctx.arc(x + Math.cos(spin) * 4, y + Math.sin(spin) * 4, 2, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  function checkChallengeSuccess() {
    if (state.strikeHistory.length >= 4) {
      window.SimLabEngine.MissionManager.completeMission('s5_galileo', 'Bậc Thầy Nhịp Điệu Galileo', 60);
      checkMissionStatus();
    }
  }

  function checkMissionStatus() {
    const isDone = window.SimLabEngine.MissionManager.isCompleted('s5_galileo');
    const elem = document.getElementById('s5-m1Status');
    if (elem) {
      elem.textContent = isDone ? '✓ Đã Đạt' : 'Chưa xong';
      elem.className = isDone ? 'font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-slate-700 text-slate-300';
    }
  }

  function destroy() {
    if (animId) cancelAnimationFrame(animId);
    window.removeEventListener('resize', resizeCanvas);
  }

  window.SIM_S5 = {
    init: initSim,
    destroy
  };
})();
