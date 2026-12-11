// learn/js/sim-s4.js
// Simulation 4 (Bài 11): Phòng Thí Nghiệm Đo Gia Tốc Rơi Tự Do Bằng Cổng Quang Điện Kép
// HiDPI Canvas, Glowing Infrared Lasers, Audio Beeps, 5-Trial Statistical Table & Lab Challenge

(function() {
  'use strict';

  let canvas, ctx, canvasWidth = 800, canvasHeight = 460;
  let animId = null;
  let isRunning = false;
  let isSlowMo = false;
  let particles = null;

  // Apparatus Setup (in physical meters)
  let state = {
    gReal: 9.805,         // true physical gravity for Hanoi/latitude ~21°
    magnetY: 0.05,        // release position (m)
    gate1Y: 0.15,         // Photogate E1 position (m)
    gate2Y: 0.65,         // Photogate E2 position (m) => s = 0.500m
    ballY: 0.05,          // current ball position (m)
    ballV: 0,             // velocity (m/s)
    
    // Timer
    timerRunning: false,
    timerVal: 0,          // measured seconds between E1 and E2
    tGate1: null,
    tGate2: null,
    
    // Experimental Data Table (5 trials)
    trials: [],           // array of measured times (s)
    ballDropped: false,
    gate1Triggered: false,
    gate2Triggered: false
  };

  const SCALE_Y = 400; // 1 meter = 400 pixels on stand

  function initSim(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    particles = new window.SimLabEngine.ParticleEngine();

    container.innerHTML = `
      <div class="space-y-4">
        <!-- Top Toolbar -->
        <div class="flex flex-wrap items-center justify-between gap-3 p-4 bg-slate-900 text-white rounded-3xl border border-slate-800 shadow-xl">
          <div class="flex items-center gap-2">
            <button id="s4-dropBtn" class="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 active:scale-95 text-white rounded-2xl text-xs font-black flex items-center gap-1.5 transition shadow-lg shadow-indigo-600/30 cursor-pointer">
              <i data-lucide="power" class="w-4 h-4"></i>
              <span id="s4-dropText">Ngắt điện • Thả bi</span>
            </button>
            <button id="s4-resetBtn" class="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 active:scale-95 text-slate-300 rounded-2xl text-xs font-bold transition cursor-pointer">
              Hút bi lên đỉnh
            </button>
            <button id="s4-clearTableBtn" class="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-200 rounded-2xl text-xs font-semibold transition cursor-pointer">
              Xóa bảng số liệu
            </button>
          </div>

          <!-- Controls & Audio -->
          <div class="flex flex-wrap items-center gap-3 text-xs">
            <button id="simMuteToggleBtn" onclick="window.SimAudio.toggleMute()" class="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 rounded-xl text-xs font-bold flex items-center gap-1.5 transition cursor-pointer border border-slate-700">
              <i data-lucide="${window.SimAudio.isMuted() ? 'volume-x' : 'volume-2'}" class="w-4 h-4 ${window.SimAudio.isMuted() ? 'text-rose-400' : 'text-emerald-400'}"></i>
              <span>${window.SimAudio.isMuted() ? 'Âm thanh: Tắt' : 'Âm thanh: Bật'}</span>
            </button>
            <div class="flex items-center gap-1.5 bg-slate-800/80 px-3 py-1.5 rounded-xl border border-slate-700 font-mono text-xs">
              <span class="text-slate-400">Khoảng cách s =</span>
              <span id="s4-sDisp" class="text-cyan-400 font-bold">0.500 m</span>
            </div>
          </div>
        </div>

        <!-- Apparatus Canvas & Digital Chronometer -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <!-- Stand Canvas (Left 7 cols) -->
          <div class="lg:col-span-7 relative bg-slate-950 rounded-3xl overflow-hidden border border-slate-800 shadow-2xl">
            <canvas id="s4-canvas" class="w-full h-[450px] block"></canvas>
          </div>

          <!-- Digital Timer & 5-Trial Data Table (Right 5 cols) -->
          <div class="lg:col-span-5 space-y-4">
            <!-- Realistic High-Precision Digital Chronometer Box -->
            <div class="p-5 bg-gradient-to-br from-slate-900 to-indigo-950 text-white rounded-3xl border border-indigo-800/40 shadow-xl space-y-3">
              <div class="flex items-center justify-between text-xs border-b border-indigo-800/40 pb-2">
                <span class="font-bold text-slate-300 flex items-center gap-1.5 uppercase tracking-wider text-[10px]">
                  <i data-lucide="cpu" class="w-3.5 h-3.5 text-indigo-400"></i>
                  Đồng Hồ Đo Thời Gian Hiện Số (Mode A <-> B)
                </span>
                <span class="font-mono text-[10px] text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-800">
                  ĐỘ PHÂN GIẢI 0.001s
                </span>
              </div>

              <!-- 7-Segment Digital Readout -->
              <div class="bg-slate-950/90 rounded-2xl p-4 border border-slate-800 text-center shadow-inner">
                <div class="font-mono text-4xl sm:text-5xl font-black text-rose-500 tracking-widest drop-shadow-[0_0_12px_rgba(244,63,94,0.6)]">
                  <span id="s4-timerDisplay">0.000</span>
                  <span class="text-xl sm:text-2xl text-rose-400 ml-1">s</span>
                </div>
                <div class="text-[10px] text-slate-500 mt-1 font-mono uppercase tracking-wider">
                  Thời gian chắn sáng qua 2 cổng quang điện E1 → E2
                </div>
              </div>
            </div>

            <!-- Photogates Position Sliders -->
            <div class="p-4 bg-white rounded-3xl border border-slate-200 shadow-xs space-y-3 text-xs">
              <div class="font-bold text-slate-800 flex items-center justify-between">
                <span>Vị trí Cổng E2 (Điều chỉnh s):</span>
                <span id="s4-gate2Val" class="text-indigo-600 font-mono font-bold">0.650 m (s = 0.500 m)</span>
              </div>
              <input type="range" id="s4-gate2Slider" min="0.30" max="0.85" step="0.05" value="0.65" class="w-full accent-indigo-600">
              <div class="flex justify-between text-[10px] text-slate-400">
                <span>0.30 m (s = 0.15m)</span><span>0.85 m (s = 0.70m)</span>
              </div>
            </div>

            <!-- Mission Challenge Card -->
            <div class="p-4 bg-gradient-to-br from-indigo-950 to-slate-900 rounded-3xl border border-indigo-800/40 text-white space-y-2 text-xs">
              <div class="flex items-center justify-between">
                <span class="font-bold text-amber-400 flex items-center gap-1.5">
                  🏆 Thử thách: Kỹ sư thực nghiệm 5 lần đo
                </span>
                <span id="s4-m1Status" class="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-slate-700 text-slate-300">
                  0/5 lần
                </span>
              </div>
              <p class="text-[11px] text-slate-300 leading-relaxed">
                Bấm "Ngắt điện • Thả bi" đủ <b>5 lần</b> ở cự ly $s = 0.500\\text{ m}$. Hệ thống sẽ tự tính toán giá trị trung bình $\\overline{g}$, sai số ngẫu nhiên $\\Delta g$ và cấp chứng chỉ!
              </p>
            </div>
          </div>
        </div>

        <!-- 5-Trial Statistical Data Table -->
        <div class="p-5 bg-white rounded-3xl border border-slate-200 shadow-xs space-y-3 text-xs">
          <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
            <span class="font-extrabold text-slate-900 uppercase tracking-wide flex items-center gap-1.5">
              <i data-lucide="table" class="w-4 h-4 text-indigo-600"></i>
              Bảng Số Liệu Thực Nghiệm & Xử Lí Sai Số (Bài 11 SGK)
            </span>
            <span class="text-[11px] text-slate-500">Công thức: $g = \\frac{2s}{t^2}$ • $\\delta g = \\delta s + 2\\delta t$</span>
          </div>

          <div id="s4-dataTableContainer" class="overflow-x-auto">
            <!-- Injected dynamically by renderTable -->
          </div>

          <!-- Insight callout -->
          <div class="p-3 bg-indigo-50/70 rounded-2xl border border-indigo-200 text-indigo-950 text-[11px] leading-relaxed">
            <b>💡 Vì sao thí nghiệm thực tế đo ra $g \\approx 9.80\\text{ m/s}^2$ mà đề thi hay lấy $g = 10\\text{ m/s}^2$?</b><br>
            Tại Việt Nam (vĩ độ $8^\\circ - 23^\\circ$ Bắc), gia tốc trọng trường thực tế dao động từ $9.78\\text{ m/s}^2$ đến $9.81\\text{ m/s}^2$. Đề thi lý thuyết thường làm tròn thành $g = 10\\text{ m/s}^2$ để học sinh dễ nhẩm tính. Nhưng trong phòng thí nghiệm chuẩn GDPT 2018, số liệu đo đạc thực tế luôn nằm quanh $9.80\\text{ m/s}^2$!
          </div>
        </div>
      </div>
    `;

    canvas = document.getElementById('s4-canvas');
    if (!canvas) return;

    resizeCanvas();
    bindEvents();
    renderTable();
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

    document.getElementById('s4-dropBtn').addEventListener('click', dropBall);
    document.getElementById('s4-resetBtn').addEventListener('click', resetSim);
    document.getElementById('s4-clearTableBtn').addEventListener('click', () => {
      state.trials = [];
      renderTable();
      checkMissionStatus();
    });

    const g2Slider = document.getElementById('s4-gate2Slider');
    g2Slider.addEventListener('input', (e) => {
      state.gate2Y = parseFloat(e.target.value);
      const s = state.gate2Y - state.gate1Y;
      document.getElementById('s4-gate2Val').textContent = `${state.gate2Y.toFixed(3)} m (s = ${s.toFixed(3)} m)`;
      document.getElementById('s4-sDisp').textContent = `${s.toFixed(3)} m`;
      resetSim();
    });
  }

  function resetSim() {
    if (animId) cancelAnimationFrame(animId);
    isRunning = false;

    state.ballY = state.magnetY;
    state.ballV = 0;
    state.ballDropped = false;
    state.gate1Triggered = false;
    state.gate2Triggered = false;
    state.timerRunning = false;
    state.tGate1 = null;
    state.tGate2 = null;

    const btn = document.getElementById('s4-dropBtn');
    if (btn) {
      btn.disabled = false;
      btn.classList.remove('opacity-50');
      document.getElementById('s4-dropText').textContent = 'Ngắt điện • Thả bi';
    }

    draw();
  }

  function dropBall() {
    if (isRunning || state.ballDropped) return;

    resetSim();
    isRunning = true;
    state.ballDropped = true;

    // Electromagnet release sound
    window.SimAudio.playTick();

    const btn = document.getElementById('s4-dropBtn');
    if (btn) {
      btn.disabled = true;
      btn.classList.add('opacity-50');
      document.getElementById('s4-dropText').textContent = 'Đang rơi...';
    }

    loop();
  }

  function loop() {
    if (!isRunning) return;
    const dt = 0.004; // High precision sub-stepping
    const g = state.gReal;

    state.ballV += g * dt;
    state.ballY += state.ballV * dt;

    // Trigger Gate 1 (E1)
    if (!state.gate1Triggered && state.ballY >= state.gate1Y) {
      state.gate1Triggered = true;
      state.timerRunning = true;
      state.tGate1 = performance.now();
      window.SimAudio.playLaserBeep();
      particles.emit(canvasWidth * 0.5, 40 + state.gate1Y * SCALE_Y, 10, {
        color: '#ef4444',
        speed: 2,
        life: 15,
        size: 3
      });
    }

    // Trigger Gate 2 (E2)
    if (!state.gate2Triggered && state.ballY >= state.gate2Y) {
      state.gate2Triggered = true;
      state.timerRunning = false;
      state.tGate2 = performance.now();
      window.SimAudio.playLaserBeep();
      particles.emit(canvasWidth * 0.5, 40 + state.gate2Y * SCALE_Y, 12, {
        color: '#ef4444',
        speed: 2.5,
        life: 18,
        size: 3.5
      });

      // Realistic physical calculation with laboratory noise ±0.002s
      const s = state.gate2Y - state.gate1Y;
      const v1 = Math.sqrt(2 * g * (state.gate1Y - state.magnetY));
      const exactT = (-v1 + Math.sqrt(v1 * v1 + 2 * g * s)) / g;
      const jitter = (Math.random() - 0.5) * 0.003;
      const measuredT = Math.max(0.01, exactT + jitter);

      state.timerVal = measuredT;
      document.getElementById('s4-timerDisplay').textContent = measuredT.toFixed(3);
      recordTrial(measuredT);
    }

    // Cushion Impact at bottom
    if (state.ballY >= 0.95) {
      state.ballY = 0.95;
      isRunning = false;
      window.SimAudio.playImpact(0.3);

      const btn = document.getElementById('s4-dropBtn');
      if (btn) {
        btn.disabled = false;
        btn.classList.remove('opacity-50');
        document.getElementById('s4-dropText').textContent = 'Thả lần tiếp theo';
      }
    }

    draw();

    if (isRunning) {
      animId = requestAnimationFrame(loop);
    }
  }

  function recordTrial(t) {
    if (state.trials.length >= 5) {
      state.trials.shift(); // keep last 5
    }
    state.trials.push(t);
    renderTable();
    checkMissionStatus();
  }

  function renderTable() {
    const cont = document.getElementById('s4-dataTableContainer');
    if (!cont) return;

    if (state.trials.length === 0) {
      cont.innerHTML = `
        <div class="py-6 text-center text-slate-400 font-medium italic">
          Chưa có số liệu đo nào. Bấm nút "Ngắt điện • Thả bi" để bắt đầu lần đo thứ nhất.
        </div>
      `;
      return;
    }

    const s = state.gate2Y - state.gate1Y;
    const n = state.trials.length;
    const meanT = state.trials.reduce((a, b) => a + b, 0) / n;
    const deltaTs = state.trials.map(t => Math.abs(t - meanT));
    const meanDeltaT = deltaTs.reduce((a, b) => a + b, 0) / n;

    // Experimental g: g_tb = 2s / meanT^2
    const gExp = (2 * s) / (meanT * meanT);
    const relDeltaS = 0.001 / s; // 1mm ruler uncertainty
    const relDeltaT = meanDeltaT / meanT;
    const relDeltaG = relDeltaS + 2 * relDeltaT;
    const absDeltaG = gExp * relDeltaG;

    let html = `
      <table class="w-full text-left border-collapse">
        <thead>
          <tr class="bg-slate-100 text-slate-700 border-b border-slate-200">
            <th class="p-2 font-bold">Lần đo</th>
            <th class="p-2 font-bold font-mono">Quãng đường s (m)</th>
            <th class="p-2 font-bold font-mono">Thời gian t (s)</th>
            <th class="p-2 font-bold font-mono">Sai số |t - t̄| (s)</th>
            <th class="p-2 font-bold font-mono">g = 2s/t² (m/s²)</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-100 font-mono text-[11px]">
    `;

    state.trials.forEach((t, i) => {
      const gTrial = (2 * s) / (t * t);
      html += `
        <tr class="hover:bg-slate-50">
          <td class="p-2 font-bold text-slate-800">Lần ${i + 1}</td>
          <td class="p-2 text-indigo-700 font-bold">${s.toFixed(3)}</td>
          <td class="p-2 text-rose-600 font-black">${t.toFixed(3)}</td>
          <td class="p-2 text-slate-600">${deltaTs[i].toFixed(4)}</td>
          <td class="p-2 text-emerald-700 font-bold">${gTrial.toFixed(2)}</td>
        </tr>
      `;
    });

    html += `
        </tbody>
      </table>

      <!-- Statistical Report -->
      <div class="mt-4 p-4 rounded-2xl bg-slate-900 text-white font-mono text-xs space-y-2 border border-slate-800">
        <div class="flex flex-wrap items-center justify-between border-b border-slate-800 pb-2">
          <span class="text-slate-400 font-sans font-bold">KẾT QUẢ XỬ LÍ SAI SỐ (${n}/5 LẦN ĐO):</span>
          <span class="text-amber-400 font-bold">t̄ = ${meanT.toFixed(4)} s • Δt̄ = ${meanDeltaT.toFixed(4)} s</span>
        </div>
        <div class="text-sm font-black text-emerald-400 flex items-center gap-2">
          <span>KẾT QUẢ: g = (${gExp.toFixed(2)} ± ${absDeltaG.toFixed(2)}) m/s²</span>
          <span class="text-xs text-slate-400 font-normal">(Sai số tỉ đối δg = ${(relDeltaG * 100).toFixed(2)}%)</span>
        </div>
      </div>
    `;

    cont.innerHTML = html;
  }

  function draw() {
    if (!ctx) return;
    const w = canvasWidth;
    const h = canvasHeight;

    // 1. Lab Background
    window.SimLabEngine.drawLabGrid(ctx, w, h);

    // 2. Stand & Metric Vertical Ruler
    const standX = w * 0.45;
    const standTopY = 30;
    const standH = h - 60;

    // Steel column
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(standX - 14, standTopY, 28, standH);

    // Yellow metric ruler plate on column
    ctx.fillStyle = '#fef08a';
    ctx.fillRect(standX - 6, standTopY, 12, standH);

    // Metric graduation ticks
    ctx.fillStyle = '#0f172a';
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 1;
    ctx.font = '8px monospace';
    ctx.textAlign = 'right';

    for (let cm = 0; cm <= 100; cm += 5) {
      const py = standTopY + (cm / 100) * SCALE_Y;
      if (py > standTopY + standH) break;

      const isMajor = (cm % 10 === 0);
      ctx.beginPath();
      ctx.moveTo(standX - 6, py);
      ctx.lineTo(standX - 6 + (isMajor ? 8 : 4), py);
      ctx.stroke();

      if (isMajor) {
        ctx.fillText(`${cm}`, standX - 10, py + 3);
      }
    }

    // 3. Top Electromagnet
    const magPy = standTopY + state.magnetY * SCALE_Y;
    ctx.fillStyle = '#475569';
    ctx.fillRect(standX - 25, magPy - 14, 50, 14);

    ctx.fillStyle = state.ballDropped ? '#64748b' : '#ef4444';
    ctx.shadowColor = state.ballDropped ? 'transparent' : '#ef4444';
    ctx.shadowBlur = state.ballDropped ? 0 : 8;
    ctx.fillRect(standX - 8, magPy, 16, 6);
    ctx.shadowBlur = 0;

    // 4. Photogates E1 and E2
    const g1Py = standTopY + state.gate1Y * SCALE_Y;
    const g2Py = standTopY + state.gate2Y * SCALE_Y;

    drawPhotogate(standX, g1Py, 'E1 (Cổng 1)', state.gate1Triggered);
    drawPhotogate(standX, g2Py, 'E2 (Cổng 2)', state.gate2Triggered);

    // Distance arrow between E1 and E2
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(standX + 60, g1Py);
    ctx.lineTo(standX + 60, g2Py);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 10px monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`s = ${(state.gate2Y - state.gate1Y).toFixed(3)}m`, standX + 68, (g1Py + g2Py) / 2);

    // 5. Falling Steel Ball
    const ballPy = standTopY + state.ballY * SCALE_Y;
    ctx.save();
    ctx.shadowColor = '#cbd5e1';
    ctx.shadowBlur = 8;
    const bGrad = ctx.createRadialGradient(standX - 2, ballPy - 2, 1, standX, ballPy, 8);
    bGrad.addColorStop(0, '#f8fafc');
    bGrad.addColorStop(0.6, '#94a3b8');
    bGrad.addColorStop(1, '#334155');
    ctx.fillStyle = bGrad;
    ctx.beginPath();
    ctx.arc(standX, ballPy, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 6. Bottom Cushion Catch Box
    const boxPy = standTopY + 0.95 * SCALE_Y;
    ctx.fillStyle = '#334155';
    ctx.fillRect(standX - 35, boxPy + 6, 70, 24);
    ctx.strokeStyle = '#64748b';
    ctx.strokeRect(standX - 35, boxPy + 6, 70, 24);

    ctx.fillStyle = '#94a3b8';
    ctx.font = '9px system-ui';
    ctx.textAlign = 'center';
    ctx.fillText('HỘP ĐỠ VẬT', standX, boxPy + 21);

    // 7. Particles
    particles.updateAndDraw(ctx);
  }

  function drawPhotogate(standX, y, label, isTriggered) {
    ctx.save();

    // U-shaped sensor arm
    ctx.fillStyle = '#1e293b';
    ctx.strokeStyle = isTriggered ? '#ef4444' : '#64748b';
    ctx.lineWidth = 1.5;

    ctx.fillRect(standX - 45, y - 8, 20, 16);
    ctx.strokeRect(standX - 45, y - 8, 20, 16);

    ctx.fillRect(standX + 25, y - 8, 20, 16);
    ctx.strokeRect(standX + 25, y - 8, 20, 16);

    // Glowing Infrared Laser Beam
    ctx.strokeStyle = isTriggered ? '#fca5a5' : '#ef4444';
    ctx.shadowColor = '#ef4444';
    ctx.shadowBlur = isTriggered ? 14 : 6;
    ctx.lineWidth = isTriggered ? 2.5 : 1.5;
    ctx.beginPath();
    ctx.moveTo(standX - 25, y);
    ctx.lineTo(standX + 25, y);
    ctx.stroke();

    // Label tag
    ctx.shadowBlur = 0;
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 9px system-ui';
    ctx.textAlign = 'right';
    ctx.fillText(label, standX - 52, y + 3);

    ctx.restore();
  }

  function checkMissionStatus() {
    const n = state.trials.length;
    const elem = document.getElementById('s4-m1Status');
    if (elem) {
      if (n >= 5) {
        elem.textContent = '✓ Đã Đạt (5/5)';
        elem.className = 'font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30';
        window.SimLabEngine.MissionManager.completeMission('s4_m1', 'Kỹ Sư Đo Gia Tốc g Kép', 60);
      } else {
        elem.textContent = `${n}/5 lần`;
        elem.className = 'font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-slate-700 text-slate-300';
      }
    }
  }

  function destroy() {
    if (animId) cancelAnimationFrame(animId);
    window.removeEventListener('resize', resizeCanvas);
  }

  window.SIM_S4 = {
    init: initSim,
    destroy
  };
})();
