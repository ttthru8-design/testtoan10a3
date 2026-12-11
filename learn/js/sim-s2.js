// learn/js/sim-s2.js
// Simulation 2 (Bài 10): Ống Chân Không Newton & Rơi Tự Do Đa Thiên Thể
// HiDPI Glassmorphism Tubes, Feather Flutter Dynamics, Multiverse Gravity, Sound & Mystery Planet Challenge

(function() {
  'use strict';

  let canvas, ctx, canvasWidth = 800, canvasHeight = 460;
  let animId = null;
  let isRunning = false;
  let isSlowMo = false;
  let airParticles = [];

  const GRAVITIES = {
    earth_10: { name: 'Trái Đất (Đề thi)', g: 10.0, desc: 'Chuẩn 10 m/s² trong đề kiểm tra', color: '#38bdf8' },
    earth_98: { name: 'Trái Đất (Thực tế)', g: 9.80, desc: 'Vĩ độ chuẩn phòng thực nghiệm', color: '#0ea5e9' },
    moon: { name: 'Mặt Trăng', g: 1.62, desc: 'Trọng lực chỉ bằng 1/6 Trái Đất', color: '#94a3b8' },
    mars: { name: 'Sao Hỏa', g: 3.72, desc: 'Khí quyển loãng, g = 3.72 m/s²', color: '#f97316' },
    jupiter: { name: 'Sao Mộc', g: 24.79, desc: 'Hành tinh khí khổng lồ siêu nặng', color: '#fbbf24' },
    mystery_x: { name: 'Hành Tinh Bí Ẩn X', g: 8.87, desc: 'Thử thách: Tự đo thời gian suy ra g!', color: '#a855f7' }
  };

  let state = {
    selectedPlanet: 'earth_10',
    tubeHeightM: 20.0, // physical meters
    
    // Objects in Tube 1 (With Air)
    coinAir: { y: 0, v: 0, m: 0.05, cdA: 0.0004, landed: false, landT: null },
    featherAir: { y: 0, v: 0, m: 0.002, cdA: 0.015, flutter: 0, landed: false, landT: null },

    // Objects in Tube 2 (Vacuum)
    coinVac: { y: 0, v: 0, m: 0.05, landed: false, landT: null },
    featherVac: { y: 0, v: 0, m: 0.002, landed: false, landT: null },

    t: 0,
    rhoAir: 1.225, // kg/m^3
    activeChallenge: null
  };

  function initSim(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    // Generate floating air dust particles
    airParticles = [];
    for (let i = 0; i < 40; i++) {
      airParticles.push({
        xRel: Math.random(),
        yRel: Math.random(),
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        size: 1.5 + Math.random() * 1.5
      });
    }

    container.innerHTML = `
      <div class="space-y-4">
        <!-- Top Toolbar -->
        <div class="flex flex-wrap items-center justify-between gap-3 p-4 bg-slate-900 text-white rounded-3xl border border-slate-800 shadow-xl">
          <div class="flex items-center gap-2">
            <button id="s2-dropBtn" class="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 active:scale-95 text-white rounded-2xl text-xs font-black flex items-center gap-1.5 transition shadow-lg shadow-indigo-600/30 cursor-pointer">
              <i data-lucide="arrow-down" class="w-4 h-4"></i>
              <span id="s2-dropText">Thả rơi</span>
            </button>
            <button id="s2-slowBtn" class="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 active:scale-95 text-slate-300 rounded-2xl text-xs font-bold transition cursor-pointer">
              Tua chậm 0.25x
            </button>
            <button id="s2-resetBtn" class="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 active:scale-95 text-slate-300 rounded-2xl text-xs font-bold transition cursor-pointer">
              Đặt lại lên đỉnh
            </button>
          </div>

          <!-- Controls & Audio -->
          <div class="flex flex-wrap items-center gap-3 text-xs">
            <button id="simMuteToggleBtn" onclick="window.SimAudio.toggleMute()" class="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 rounded-xl text-xs font-bold flex items-center gap-1.5 transition cursor-pointer border border-slate-700">
              <i data-lucide="${window.SimAudio.isMuted() ? 'volume-x' : 'volume-2'}" class="w-4 h-4 ${window.SimAudio.isMuted() ? 'text-rose-400' : 'text-emerald-400'}"></i>
              <span>${window.SimAudio.isMuted() ? 'Âm thanh: Tắt' : 'Âm thanh: Bật'}</span>
            </button>
            <div class="flex items-center gap-1.5 bg-slate-800/80 px-3 py-1.5 rounded-xl border border-slate-700">
              <span class="text-slate-400">Trọng lực:</span>
              <span id="s2-gDisp" class="text-amber-400 font-mono font-black">g = 10.0 m/s²</span>
            </div>
          </div>
        </div>

        <!-- Telemetry Canvas -->
        <div class="relative bg-slate-950 rounded-3xl overflow-hidden border border-slate-800 shadow-2xl">
          <canvas id="s2-canvas" class="w-full h-[440px] block"></canvas>
        </div>

        <!-- Sliders & World Selector -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-4 text-xs">
          <!-- Gravity World Selector -->
          <div class="lg:col-span-2 p-5 bg-white rounded-3xl border border-slate-200 shadow-xs space-y-4">
            <div class="flex items-center justify-between border-b border-slate-100 pb-2.5">
              <span class="font-extrabold text-slate-900 uppercase tracking-wide flex items-center gap-1.5">
                <i data-lucide="globe" class="w-4 h-4 text-indigo-600"></i>
                Vũ Trụ Rơi Tự Do • Chọn Thiên Thể
              </span>
              <span class="text-[11px] text-slate-500">Mô phỏng ống cao 20.0 mét</span>
            </div>

            <!-- Planet Pills -->
            <div class="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              ${Object.keys(GRAVITIES).map(k => {
                const p = GRAVITIES[k];
                const active = k === state.selectedPlanet;
                return `
                  <button onclick="window.SIM_S2.selectPlanet('${k}')" class="planet-btn p-3 rounded-2xl border text-left transition cursor-pointer ${
                    active ? 'bg-indigo-600 text-white border-indigo-600 shadow-md ring-2 ring-indigo-300' : 'bg-slate-50 hover:bg-slate-100 text-slate-800 border-slate-200'
                  }" data-planet="${k}">
                    <div class="font-bold text-xs">${p.name}</div>
                    <div class="font-mono text-[11px] mt-0.5 ${active ? 'text-amber-300' : 'text-indigo-600 font-bold'}">
                      g = ${k === 'mystery_x' && !state.mysteryRevealed ? '??? m/s²' : p.g + ' m/s²'}
                    </div>
                  </button>
                `;
              }).join('')}
            </div>

            <!-- Insight Callout -->
            <div class="p-3.5 bg-amber-50/80 rounded-2xl border border-amber-200 text-amber-950 text-[11px] leading-relaxed">
              <div class="font-bold flex items-center gap-1.5 text-amber-900 mb-1">
                <span>💡 Bản chất Vật lí 10 (Bài 10):</span>
              </div>
              <p>Trong <b>chân không</b>, mọi vật rơi nhanh như nhau, không phụ thuộc vào khối lượng hay hình dạng! Lông vũ $2\\text{g}$ và đồng xu $50\\text{g}$ chạm đáy cùng một tích tắc $t = \\sqrt{2h/g}$.</p>
            </div>
          </div>

          <!-- Mystery Planet Challenge -->
          <div class="p-5 bg-gradient-to-br from-indigo-950 via-slate-900 to-slate-950 text-white rounded-3xl border border-indigo-800/40 shadow-lg space-y-3.5">
            <div class="flex items-center justify-between border-b border-indigo-800/50 pb-2.5">
              <span class="font-extrabold uppercase tracking-wide text-amber-400 flex items-center gap-1.5">
                🏆 Thử Thách Thiên Văn
              </span>
              <span id="s2-m1Status" class="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-slate-700 text-slate-300">
                Chưa xong
              </span>
            </div>

            <div class="space-y-2.5">
              <p class="text-[11px] text-slate-300 leading-relaxed">
                Phi thuyền của bạn vừa hạ cánh xuống một <b>Hành Tinh Bí Ẩn X</b>. Hãy thả rơi vật trong ống chân không từ độ cao $h = 20\\text{m}$, dùng đồng hồ đo thời gian chạm đáy $t$ rồi tính gia tốc trọng trường $g = \\frac{2h}{t^2}$!
              </p>

              <div class="p-3 bg-slate-800/80 rounded-xl border border-slate-700 space-y-2">
                <div class="flex justify-between items-center text-xs">
                  <span class="text-slate-400">Thời gian rơi đo được:</span>
                  <span id="s2-measT" class="font-mono text-cyan-400 font-bold">-- s</span>
                </div>
                <div class="flex items-center gap-2">
                  <input type="number" id="s2-guessG" step="0.01" placeholder="Nhập g tính được..." class="w-full bg-slate-900 border border-slate-600 rounded-lg px-2.5 py-1 text-xs text-white font-mono focus:border-indigo-400 outline-none">
                  <button onclick="window.SIM_S2.checkMysteryAnswer()" class="px-3 py-1 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black rounded-lg text-xs cursor-pointer transition">
                    Đoán
                  </button>
                </div>
                <div id="s2-mysteryFeedback" class="text-[11px] font-medium hidden"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    canvas = document.getElementById('s2-canvas');
    if (!canvas) return;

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

    const dropBtn = document.getElementById('s2-dropBtn');
    dropBtn.addEventListener('click', () => {
      isRunning = !isRunning;
      dropBtn.classList.toggle('bg-rose-600', isRunning);
      dropBtn.classList.toggle('bg-indigo-600', !isRunning);
      document.getElementById('s2-dropText').textContent = isRunning ? 'Tạm dừng' : 'Thả rơi';
      if (isRunning) loop();
    });

    document.getElementById('s2-slowBtn').addEventListener('click', (e) => {
      isSlowMo = !isSlowMo;
      e.target.classList.toggle('bg-amber-600', isSlowMo);
      e.target.classList.toggle('text-white', isSlowMo);
      e.target.textContent = isSlowMo ? 'Tốc độ 1.0x' : 'Tua chậm 0.25x';
    });

    document.getElementById('s2-resetBtn').addEventListener('click', resetSim);
  }

  function resetSim() {
    if (animId) cancelAnimationFrame(animId);
    isRunning = false;

    const dropBtn = document.getElementById('s2-dropBtn');
    if (dropBtn) {
      dropBtn.classList.remove('bg-rose-600');
      dropBtn.classList.add('bg-indigo-600');
      document.getElementById('s2-dropText').textContent = 'Thả rơi';
    }

    state.t = 0;
    state.coinAir = { y: 0, v: 0, m: 0.05, cdA: 0.0004, landed: false, landT: null };
    state.featherAir = { y: 0, v: 0, m: 0.002, cdA: 0.015, flutter: 0, landed: false, landT: null };
    state.coinVac = { y: 0, v: 0, m: 0.05, landed: false, landT: null };
    state.featherVac = { y: 0, v: 0, m: 0.002, landed: false, landT: null };

    draw();
  }

  function selectPlanet(key) {
    if (!GRAVITIES[key]) return;
    state.selectedPlanet = key;

    const p = GRAVITIES[key];
    const gElem = document.getElementById('s2-gDisp');
    if (gElem) {
      gElem.textContent = (key === 'mystery_x' && !state.mysteryRevealed) 
        ? 'g = ??? m/s² (Ẩn)' 
        : `g = ${p.g.toFixed(2)} m/s²`;
    }

    document.querySelectorAll('.planet-btn').forEach(btn => {
      const active = btn.dataset.planet === key;
      btn.classList.toggle('bg-indigo-600', active);
      btn.classList.toggle('text-white', active);
      btn.classList.toggle('border-indigo-600', active);
      btn.classList.toggle('shadow-md', active);
      btn.classList.toggle('bg-slate-50', !active);
      btn.classList.toggle('text-slate-800', !active);
    });

    resetSim();
  }

  function loop() {
    if (!isRunning) return;
    const dt = isSlowMo ? (0.016 * 0.25) : 0.016;
    const g = GRAVITIES[state.selectedPlanet].g;
    const maxH = state.tubeHeightM;

    state.t += dt;

    // 1. Vacuum Tube (Tube 2): Pure Free Fall: a = g
    if (!state.coinVac.landed) {
      state.coinVac.v += g * dt;
      state.coinVac.y += state.coinVac.v * dt;
      if (state.coinVac.y >= maxH) {
        state.coinVac.y = maxH;
        state.coinVac.landed = true;
        state.coinVac.landT = state.t;
        window.SimAudio.playLaserBeep();
      }
    }

    if (!state.featherVac.landed) {
      state.featherVac.v += g * dt;
      state.featherVac.y += state.featherVac.v * dt;
      if (state.featherVac.y >= maxH) {
        state.featherVac.y = maxH;
        state.featherVac.landed = true;
        state.featherVac.landT = state.t;
      }
    }

    // 2. Air Tube (Tube 1): Aerodynamic Drag Model
    // F_net = m*g - 0.5 * rho * CdA * v^2
    const stepAirObj = (obj) => {
      if (obj.landed) return;
      const fDrag = 0.5 * state.rhoAir * obj.cdA * (obj.v * obj.v);
      const a = g - (fDrag / obj.m);
      obj.v += a * dt;
      obj.y += obj.v * dt;
      if (obj.y >= maxH) {
        obj.y = maxH;
        obj.landed = true;
        obj.landT = state.t;
        window.SimAudio.playImpact(0.2);
      }
    };

    stepAirObj(state.coinAir);
    stepAirObj(state.featherAir);

    // Feather flutter sway in air
    state.featherAir.flutter += dt * 8;

    // Animate air dust
    airParticles.forEach(p => {
      p.xRel += p.vx * dt;
      p.yRel += p.vy * dt;
      if (p.xRel < 0) p.xRel = 1;
      if (p.xRel > 1) p.xRel = 0;
      if (p.yRel < 0) p.yRel = 1;
      if (p.yRel > 1) p.yRel = 0;
    });

    draw();

    // Check stop
    if (state.coinAir.landed && state.featherAir.landed && state.coinVac.landed && state.featherVac.landed) {
      isRunning = false;
      const dropBtn = document.getElementById('s2-dropBtn');
      if (dropBtn) {
        dropBtn.classList.remove('bg-rose-600');
        dropBtn.classList.add('bg-indigo-600');
        document.getElementById('s2-dropText').textContent = 'Hoàn tất';
      }

      // Update measured time for mystery challenge
      const measElem = document.getElementById('s2-measT');
      if (measElem && state.coinVac.landT) {
        measElem.textContent = `${state.coinVac.landT.toFixed(3)} s`;
      }
    } else {
      animId = requestAnimationFrame(loop);
    }
  }

  function draw() {
    if (!ctx) return;
    const w = canvasWidth;
    const h = canvasHeight;

    // 1. Lab Background
    window.SimLabEngine.drawLabGrid(ctx, w, h);

    // 2. Dual Glass Chambers
    const tubeW = Math.min(220, (w - 80) / 2);
    const tubeH = h - 90;
    const tube1X = w * 0.28 - tubeW / 2;
    const tube2X = w * 0.72 - tubeW / 2;
    const tubeY = 45;

    // Draw Tube 1: Air
    drawGlassTube(tube1X, tubeY, tubeW, tubeH, 'ỐNG CÓ KHÔNG KHÍ (1 atm)', 'Lực cản khí động học làm chậm vật nhẹ', false);
    // Draw Tube 2: Vacuum
    drawGlassTube(tube2X, tubeY, tubeW, tubeH, 'ỐNG CHÂN KHÔNG NEWTON (0 atm)', 'Rơi tự do hoàn toàn • Cùng gia tốc g', true);

    // 3. Falling Objects
    drawObjectsInTube(tube1X, tubeY, tubeW, tubeH, state.coinAir, state.featherAir, false);
    drawObjectsInTube(tube2X, tubeY, tubeW, tubeH, state.coinVac, state.featherVac, true);
  }

  function drawGlassTube(x, y, w, h, title, sub, isVacuum) {
    ctx.save();

    // Tube Interior Ambient
    const tubeGrad = ctx.createLinearGradient(x, y, x + w, y);
    if (isVacuum) {
      tubeGrad.addColorStop(0, 'rgba(129, 140, 248, 0.08)');
      tubeGrad.addColorStop(0.5, 'rgba(56, 189, 248, 0.03)');
      tubeGrad.addColorStop(1, 'rgba(129, 140, 248, 0.08)');
    } else {
      tubeGrad.addColorStop(0, 'rgba(148, 163, 184, 0.06)');
      tubeGrad.addColorStop(0.5, 'rgba(203, 213, 225, 0.02)');
      tubeGrad.addColorStop(1, 'rgba(148, 163, 184, 0.06)');
    }
    ctx.fillStyle = tubeGrad;
    ctx.fillRect(x, y, w, h);

    // Air molecules in Tube 1
    if (!isVacuum) {
      ctx.fillStyle = 'rgba(56, 189, 248, 0.35)';
      airParticles.forEach(p => {
        ctx.beginPath();
        ctx.arc(x + 10 + p.xRel * (w - 20), y + 15 + p.yRel * (h - 30), p.size, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    // Glass borders & specular highlight
    ctx.strokeStyle = isVacuum ? '#38bdf8' : '#94a3b8';
    ctx.lineWidth = 2.5;
    ctx.shadowColor = isVacuum ? '#38bdf8' : 'transparent';
    ctx.shadowBlur = isVacuum ? 12 : 0;
    ctx.strokeRect(x, y, w, h);
    ctx.shadowBlur = 0;

    // Specular Reflection Streak
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x + 12, y + 10);
    ctx.lineTo(x + 12, y + h - 10);
    ctx.stroke();

    // Metal Base & Top Valve Caps
    ctx.fillStyle = '#334155';
    ctx.fillRect(x - 8, y - 10, w + 16, 12);
    ctx.fillRect(x - 8, y + h - 2, w + 16, 14);

    // Metric markings along inner wall
    ctx.fillStyle = '#64748b';
    ctx.font = '9px monospace';
    ctx.textAlign = 'right';
    for (let m = 0; m <= 20; m += 5) {
      const py = y + 20 + (m / 20) * (h - 40);
      ctx.fillText(`${m}m`, x + w - 8, py + 3);
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x + w - 16, py);
      ctx.lineTo(x + w - 24, py);
      ctx.stroke();
    }

    // Header Badges
    ctx.fillStyle = isVacuum ? '#38bdf8' : '#f8fafc';
    ctx.font = 'bold 11px system-ui';
    ctx.textAlign = 'center';
    ctx.fillText(title, x + w / 2, y - 18);

    ctx.fillStyle = '#94a3b8';
    ctx.font = '9px system-ui';
    ctx.fillText(sub, x + w / 2, y + h + 24);

    ctx.restore();
  }

  function drawObjectsInTube(x, y, w, h, coin, feather, isVacuum) {
    const usableH = h - 45;
    const startY = y + 20;

    const coinPy = startY + (coin.y / state.tubeHeightM) * usableH;
    const featherPy = startY + (feather.y / state.tubeHeightM) * usableH;

    // 1. Gold Coin / Heavy Sphere (Left Column)
    const coinPx = x + w * 0.32;
    drawGoldCoin(coinPx, coinPy, coin.v);

    // 2. Feather (Right Column)
    const featherPx = x + w * 0.68;
    drawFeather(featherPx, featherPy, feather.v, isVacuum ? 0 : Math.sin(feather.flutter) * 0.45);

    // Landed Timer Badges
    if (coin.landed) {
      drawTimerPill(coinPx, y + h - 16, `${coin.landT.toFixed(3)}s`);
    }
    if (feather.landed) {
      drawTimerPill(featherPx, y + h - 16, `${feather.landT.toFixed(3)}s`);
    }
  }

  function drawGoldCoin(x, y, v) {
    ctx.save();
    ctx.shadowColor = '#fbbf24';
    ctx.shadowBlur = 8;

    // Coin Circle
    const cGrad = ctx.createRadialGradient(x - 3, y - 3, 2, x, y, 12);
    cGrad.addColorStop(0, '#fef08a');
    cGrad.addColorStop(0.7, '#f59e0b');
    cGrad.addColorStop(1, '#b45309');
    ctx.fillStyle = cGrad;
    ctx.beginPath();
    ctx.arc(x, y, 11, 0, Math.PI * 2);
    ctx.fill();

    // Embossed Star
    ctx.fillStyle = '#fef3c7';
    ctx.font = 'bold 10px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('★', x, y);

    // Velocity tag
    ctx.shadowBlur = 0;
    ctx.fillStyle = '#fbbf24';
    ctx.font = '9px monospace';
    ctx.fillText(`${v.toFixed(1)}m/s`, x, y - 16);

    ctx.restore();
  }

  function drawFeather(x, y, v, tiltAngle) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(tiltAngle);

    ctx.shadowColor = '#e0e7ff';
    ctx.shadowBlur = 6;

    // Feather Vanes Gradient
    const fGrad = ctx.createLinearGradient(0, -18, 0, 18);
    fGrad.addColorStop(0, '#c7d2fe');
    fGrad.addColorStop(0.5, '#e0e7ff');
    fGrad.addColorStop(1, '#a5b4fc');
    ctx.fillStyle = fGrad;

    // Feather Elliptical Silhouette
    ctx.beginPath();
    ctx.ellipse(0, 0, 8, 18, 0, 0, Math.PI * 2);
    ctx.fill();

    // Central Quill Spine
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, -20);
    ctx.lineTo(0, 20);
    ctx.stroke();

    ctx.restore();

    // Velocity tag
    ctx.fillStyle = '#818cf8';
    ctx.font = '9px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`${v.toFixed(1)}m/s`, x, y - 22);
  }

  function drawTimerPill(x, y, text) {
    ctx.save();
    ctx.fillStyle = '#0f172a';
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(x - 22, y - 8, 44, 16, 4);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 9px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, x, y);
    ctx.restore();
  }

  function checkMysteryAnswer() {
    const input = document.getElementById('s2-guessG');
    const fb = document.getElementById('s2-mysteryFeedback');
    if (!input || !fb) return;

    const val = parseFloat(input.value);
    const targetG = GRAVITIES.mystery_x.g; // 8.87 m/s^2 (Venus / Sao Kim)

    fb.classList.remove('hidden');
    if (Math.abs(val - targetG) <= 0.2) {
      fb.className = 'text-[11px] font-bold text-emerald-400';
      fb.innerHTML = `🎉 CHÍNH XÁC! $g = 8.87\\text{ m/s}^2$ (Đây là Sao Kim / Venus). Bạn đã làm chủ định luật rơi tự do!`;
      state.mysteryRevealed = true;
      selectPlanet('mystery_x');
      window.SimLabEngine.MissionManager.completeMission('s2_mystery', 'Nhà Thiên Văn Vũ Trụ', 60);
      checkMissionStatus();
    } else {
      fb.className = 'text-[11px] font-bold text-rose-400';
      fb.innerHTML = `Chưa đúng! Dùng công thức $g = \\frac{2h}{t^2} = \\frac{40}{t^2}$ với $t$ đo được. Hãy thử lại!`;
    }
  }

  function checkMissionStatus() {
    const isDone = window.SimLabEngine.MissionManager.isCompleted('s2_mystery');
    const elem = document.getElementById('s2-m1Status');
    if (elem) {
      elem.textContent = isDone ? '✓ Đã Đạt' : 'Chưa xong';
      elem.className = isDone ? 'font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-slate-700 text-slate-300';
    }
  }

  function destroy() {
    if (animId) cancelAnimationFrame(animId);
    window.removeEventListener('resize', resizeCanvas);
  }

  window.SIM_S2 = {
    init: initSim,
    destroy,
    selectPlanet,
    checkMysteryAnswer
  };
})();
