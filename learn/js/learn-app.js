// learn/js/learn-app.js
// Main Controller for Physics 10 Learning & Mastery System (GDPT 2018)
// Zero backend, pure client-side ES6+, KaTeX auto-rendered

(function() {
  'use strict';

  // Polyfill for Canvas roundRect on older browsers/engines
  if (typeof CanvasRenderingContext2D !== 'undefined' && !CanvasRenderingContext2D.prototype.roundRect) {
    CanvasRenderingContext2D.prototype.roundRect = function(x, y, w, h, r) {
      if (r === undefined) r = 0;
      if (typeof r === 'number') r = [r, r, r, r];
      const radius = r[0] || 0;
      this.beginPath();
      this.moveTo(x + radius, y);
      this.lineTo(x + w - radius, y);
      this.quadraticCurveTo(x + w, y, x + w, y + radius);
      this.lineTo(x + w, y + h - radius);
      this.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
      this.lineTo(x + radius, y + h);
      this.quadraticCurveTo(x, y + h, x, y + h - radius);
      this.lineTo(x, y + radius);
      this.quadraticCurveTo(x, y, x + radius, y);
      this.closePath();
      return this;
    };
  }

  // Global State
  const AppState = {
    currentTab: 'roadmap', // 'roadmap' | 'simulations' | 'practice' | 'leitner' | 'stats'
    activeLessonId: 8,
    activeDangCode: '',
    filterLevel: '',
    searchQuery: '',
    activeSimId: 's1',   // 's1' | 's2' | 's3' | 's4'
    selectedAnswers: {}, // { [qKey]: answer }
    activeHintTier: {},  // { [qKey]: 0..3 }
    showSolution: {},    // { [qKey]: boolean }
    leitnerFilterBox: 'all' // 'all' | 'due' | 1 | 2 | 3 | 4
  };

  // Helper to re-render KaTeX math in container
  function renderMath(element) {
    if (!element) element = document.getElementById('mainContentArea') || document.body;
    if (typeof window.renderMathInElement === 'function') {
      try {
        window.renderMathInElement(element, {
          delimiters: [
            { left: '$$', right: '$$', display: true },
            { left: '$', right: '$', display: false },
            { left: '\\(', right: '\\)', display: false },
            { left: '\\[', right: '\\]', display: true }
          ],
          ignoredTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code'],
          throwOnError: false
        });
      } catch (err) {
        console.warn('[KaTeX] render error:', err);
      }
    } else if (window.katex && typeof window.katex.renderToString === 'function') {
      try {
        // Fallback inline renderer if auto-render.min.js isn't loaded
        const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT, null, false);
        const textNodes = [];
        let node;
        while ((node = walker.nextNode())) {
          if (node.parentElement && !['SCRIPT', 'STYLE', 'TEXTAREA', 'CODE', 'PRE'].includes(node.parentElement.tagName)) {
            if (node.nodeValue && node.nodeValue.includes('$')) {
              textNodes.push(node);
            }
          }
        }
        textNodes.forEach(tn => {
          const text = tn.nodeValue;
          if (text.includes('$')) {
            const span = document.createElement('span');
            span.innerHTML = text.replace(/\$\$([^$]+)\$\$/g, (_, math) => {
              try { return window.katex.renderToString(math, { displayMode: true, throwOnError: false }); } catch (e) { return math; }
            }).replace(/\$([^$]+)\$/g, (_, math) => {
              try { return window.katex.renderToString(math, { displayMode: false, throwOnError: false }); } catch (e) { return math; }
            });
            tn.parentNode.replaceChild(span, tn);
          }
        });
      } catch (e) {
        console.warn('[KaTeX] fallback walker error:', e);
      }
    } else {
      // Retry in case KaTeX CDN script is still loading
      setTimeout(() => renderMath(element), 150);
    }
  }
  window.renderMath = renderMath;
  window.renderMathGlobal = renderMath;

  // Get question object from physics_kttt_learn.js / physics_exams.js by key
  function getQuestionByKey(key) {
    const bank = (window.PHYSICS_LEARN_BANK || []).concat(window.PHYSICS_EXAM_DATA || []);
    if (!bank.length) return null;
    const parts = key.split('-');
    if (parts.length < 3) return null;
    const code = parts[0];
    const pType = parts[1]; // 'p1', 'p2', 'p3'
    const id = parseInt(parts[2], 10);

    const exam = bank.find(e => String(e.code) === code);
    if (!exam) return null;

    const listName = pType === 'p1' ? 'part1' : (pType === 'p2' ? 'part2' : 'part3');
    const qList = exam[listName] || [];
    const q = qList.find(item => item.id === id);
    if (!q) return null;

    const tag = (window.PHYSICS_TAGS && window.PHYSICS_TAGS[key]) || {};
    return {
      key,
      examCode: code,
      partType: pType,
      id,
      ...q,
      ...tag
    };
  }

  // Render Header Stats Bar
  function renderHeaderStats() {
    const stats = window.VL10_STORAGE.getOverallStats();
    const el = document.getElementById('headerStatsContainer');
    if (!el) return;

    el.innerHTML = `
      <div class="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-4">
        <div class="flex items-center gap-3">
          <div class="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-600 via-indigo-700 to-amber-500 text-white flex items-center justify-center shadow-lg shadow-indigo-500/25">
            <i data-lucide="zap" class="w-7 h-7"></i>
          </div>
          <div>
            <div class="flex items-center gap-2">
              <span class="text-[11px] sm:text-xs font-extrabold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200 whitespace-nowrap">
                Vật Lí 10 • GDPT 2018
              </span>
              <span class="text-xs text-slate-500">Chuyên đề Động học (Bài 8–12)</span>
            </div>
            <h1 class="text-lg sm:text-xl font-black text-slate-900 tracking-tight">
              Hệ Thống Học Tập & Đột Phá Bản Chất
            </h1>
          </div>
        </div>

        <div class="flex flex-wrap items-center gap-3 text-xs sm:text-sm">
          <!-- Progress Pill -->
          <div class="px-3.5 py-2 bg-white rounded-xl border border-slate-200 shadow-xs flex items-center gap-2.5">
            <i data-lucide="check-circle-2" class="w-4 h-4 text-emerald-500"></i>
            <div>
              <span class="text-slate-500 text-[11px] block">Tiến độ tổng</span>
              <span class="font-bold text-slate-800">${stats.solvedCount} / ${stats.totalQuestions} câu (${stats.progressPercent}%)</span>
            </div>
          </div>

          <!-- Accuracy Pill -->
          <div class="px-3.5 py-2 bg-white rounded-xl border border-slate-200 shadow-xs flex items-center gap-2.5">
            <i data-lucide="target" class="w-4 h-4 text-blue-500"></i>
            <div>
              <span class="text-slate-500 text-[11px] block">Độ chính xác</span>
              <span class="font-bold text-slate-800">${stats.accuracy}% (${stats.correctCount} đúng)</span>
            </div>
          </div>

          <!-- Leitner Due Pill -->
          <a href="#tab-leitner" onclick="switchTab('leitner'); return false;" class="px-3.5 py-2 bg-amber-50 rounded-xl border border-amber-200 shadow-xs flex items-center gap-2.5 hover:bg-amber-100 transition">
            <i data-lucide="book-marked" class="w-4 h-4 text-amber-600"></i>
            <div>
              <span class="text-amber-800 text-[11px] block">Sổ lỗi sai cần ôn</span>
              <span class="font-bold text-amber-950">${stats.leitnerSummary.dueToday} câu hôm nay</span>
            </div>
          </a>

          <!-- Back to Exam Room -->
          <a href="index.html" class="px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold text-xs flex items-center gap-1.5 shadow-md shadow-slate-900/20 transition">
            <i data-lucide="door-open" class="w-4 h-4 text-amber-400"></i>
            <span>🏛️ Phòng Thi OMR</span>
          </a>
        </div>
      </div>
    `;

    if (window.lucide) window.lucide.createIcons();
  }

  // Cleanup running simulations when switching away
  function cleanupSimulations() {
    [
      window.SIM_S1, 
      window.SIM_S2, 
      window.SIM_S3, 
      window.SIM_S4, 
      window.SIM_S5, 
      window.SIM_S6, 
      window.SIM_S7
    ].forEach(s => {
      if (s && typeof s.destroy === 'function') {
        try { s.destroy(); } catch (e) { console.warn(e); }
      }
    });
  }

  // Switch Tab
  window.switchTab = function(tabName) {
    cleanupSimulations();
    AppState.currentTab = tabName;
    document.querySelectorAll('.nav-tab-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tab === tabName);
    });

    const contentArea = document.getElementById('mainContentArea');
    if (!contentArea) return;

    if (tabName !== 'roadmap' && window.CloudAuth && typeof window.CloudAuth.checkGate === 'function') {
      const tabLabels = {
        simulations: '7 Phòng Thí Nghiệm Mô Phỏng Vật Lí',
        practice: 'Luyện Tập 29 Dạng Bài Vật Lí',
        leitner: 'Sổ Lỗi Sai Thông Minh (Leitner)',
        stats: 'Thống Kê Năng Lực Cá Nhân'
      };
      if (!window.CloudAuth.checkGate('physicsPortalLab', tabLabels[tabName] || 'Tính năng Thành viên')) {
        contentArea.innerHTML = `
          <div class="max-w-lg mx-auto my-8 bg-white rounded-3xl border border-indigo-200 shadow-xl p-6 sm:p-8 text-center space-y-4">
            <div class="w-16 h-16 mx-auto rounded-2xl bg-indigo-100 text-indigo-700 flex items-center justify-center text-3xl">🔒</div>
            <h2 class="text-lg font-black text-slate-900">TÍNH NĂNG CHỈ DÀNH CHO THÀNH VIÊN</h2>
            <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Mục <b>${tabLabels[tabName] || 'Học tập nâng cao'}</b> yêu cầu tài khoản đã đăng nhập để lưu tiến trình, thẻ Leitner và mở khóa toàn bộ 7 phòng mô phỏng.
            </p>
            <div class="flex flex-wrap items-center justify-center gap-2.5 pt-2">
              <button type="button" onclick="window.CloudAuth && window.CloudAuth.openModal('login', '${tabLabels[tabName] || 'Tính năng Thành viên'}')"
                      class="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs shadow-md cursor-pointer">
                🔑 Đăng nhập ngay
              </button>
              <button type="button" onclick="window.CloudAuth && window.CloudAuth.openModal('register', '${tabLabels[tabName] || 'Tính năng Thành viên'}')"
                      class="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs cursor-pointer">
                Đăng ký miễn phí
              </button>
              <button type="button" onclick="switchTab('roadmap')"
                      class="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 hover:text-slate-900 font-semibold text-xs cursor-pointer">
                ← Xem Lộ trình lý thuyết
              </button>
            </div>
          </div>
        `;
        return;
      }
    }

    if (tabName === 'roadmap') {
      renderRoadmapView(contentArea);
    } else if (tabName === 'simulations') {
      renderSimulationsView(contentArea);
    } else if (tabName === 'practice') {
      renderPracticeView(contentArea);
    } else if (tabName === 'leitner') {
      renderLeitnerView(contentArea);
    } else if (tabName === 'stats') {
      renderStatsView(contentArea);
    }

    renderMath(contentArea);
    if (window.lucide) window.lucide.createIcons();
  };

  // ================= VIEW 1: ROADMAP (LỘ TRÌNH 5 BÀI HỌC) =================
  function renderRoadmapView(container) {
    const lessons = window.PHYSICS_LESSONS_CONTENT || {};
    const stats = window.VL10_STORAGE.getOverallStats();

    let html = `
      <div class="space-y-6">
        <!-- Hero Intro Card -->
        <div class="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-indigo-900 via-indigo-950 to-slate-950 text-white shadow-xl relative overflow-hidden">
          <div class="relative z-10 max-w-2xl">
            <span class="px-2.5 sm:px-3 py-1 rounded-full text-[11px] sm:text-xs font-bold uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-400/30 inline-block mb-3 whitespace-nowrap">
              Chương trình GDPT 2018 • Vật lí 10
            </span>
            <h2 class="text-2xl sm:text-3xl font-black tracking-tight leading-snug">
              Bản Đồ Năng Lực Động Học Chất Điểm
            </h2>
            <p class="text-xs sm:text-sm text-indigo-200 mt-2 leading-relaxed">
              Học Vật lí bản chất: Không học vẹt công thức! Khám phá hiện tượng qua mô phỏng trực quan, nhận diện bẫy hiểu lầm kinh điển và rèn luyện 250 câu hỏi phân hóa chuẩn ma trận.
            </p>
          </div>
        </div>

        <!-- 5 Lesson Roadmap Cards -->
        <div class="space-y-4">
    `;

    for (let b = 8; b <= 12; b++) {
      const lesson = lessons[b];
      if (!lesson) continue;
      const bStat = stats.baiStats[b] || { total: 0, solved: 0, correct: 0 };
      const pct = bStat.total > 0 ? Math.round((bStat.solved / bStat.total) * 100) : 0;
      const accuracy = bStat.solved > 0 ? Math.round((bStat.correct / bStat.solved) * 100) : 0;

      html += `
        <div class="p-6 bg-white rounded-3xl border border-slate-200 shadow-sm interactive-card">
          <div class="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-4 border-b border-slate-100">
            <div class="flex items-start gap-3.5">
              <div class="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-200 text-indigo-700 flex items-center justify-center shrink-0 shadow-xs">
                <i data-lucide="${lesson.icon}" class="w-6 h-6"></i>
              </div>
              <div>
                <div class="flex items-center gap-2">
                  <span class="text-xs font-extrabold uppercase tracking-wider text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded">
                    BÀI ${b}
                  </span>
                  <span class="text-xs text-slate-500 font-medium">${bStat.total} câu hỏi trong đề</span>
                </div>
                <h3 class="text-lg font-bold text-slate-900 mt-0.5">${lesson.title}</h3>
                <p class="text-xs text-slate-500 mt-0.5">${lesson.subtitle}</p>
              </div>
            </div>

            <!-- Progress & Actions -->
            <div class="flex flex-wrap items-center gap-3 w-full md:w-auto justify-between md:justify-end">
              <div class="text-right">
                <div class="text-xs font-bold text-slate-800">${bStat.solved}/${bStat.total} câu (${pct}%)</div>
                <div class="text-[11px] text-slate-500">Đúng: ${accuracy}%</div>
                <div class="w-28 bg-slate-100 h-2 rounded-full overflow-hidden mt-1">
                  <div class="bg-indigo-600 h-full rounded-full transition-all duration-500" style="width: ${pct}%"></div>
                </div>
              </div>

              <button onclick="openPracticeForLesson(${b})" class="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-sm shadow-indigo-600/20 transition cursor-pointer">
                <i data-lucide="play" class="w-3.5 h-3.5"></i>
                <span>Luyện tập ngay</span>
              </button>
            </div>
          </div>

          <!-- Core Pedagogical Content Accordion -->
          <div class="pt-4">
            <details class="group" ontoggle="if(this.open) renderMath(this);">
              <summary class="text-xs font-bold text-indigo-700 hover:text-indigo-900 cursor-pointer flex items-center gap-1.5 list-none">
                <i data-lucide="chevron-right" class="w-4 h-4 transition-transform group-open:rotate-90"></i>
                <span>📖 Xem tóm tắt bản chất & cảnh báo bẫy thi của Bài ${b}</span>
              </summary>
              <div class="mt-4 pt-3 border-t border-slate-100">
                ${lesson.coreConcept}

                <!-- Simulation Callout Box -->
                <div class="mt-4 p-4 rounded-2xl bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div class="flex items-center gap-3">
                    <div class="w-10 h-10 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center shrink-0 shadow-xs">
                      <i data-lucide="sparkles" class="w-5 h-5"></i>
                    </div>
                    <div>
                      <div class="text-xs font-bold text-amber-950">${lesson.simTitle}</div>
                      <div class="text-[11px] text-amber-800">Mô phỏng tương tác vật lí trực tiếp Canvas 60fps</div>
                    </div>
                  </div>
                  <button onclick="openSimulation('${lesson.simId}')" class="px-3.5 py-2 rounded-xl text-xs font-bold bg-amber-500 hover:bg-amber-400 active:scale-95 text-slate-950 shadow-xs flex items-center justify-center gap-2 transition cursor-pointer shrink-0">
                    <span>Mở Mô Phỏng</span>
                    <i data-lucide="arrow-right" class="w-4 h-4"></i>
                  </button>
                </div>
              </div>
            </details>
          </div>
        </div>
      `;
    }

    html += `
        </div>
      </div>
    `;

    container.innerHTML = html;
  }

  // ================= VIEW: SIMULATIONS (7 PHÒNG THÍ NGHIỆM VẬT LÍ CAO CẤP) =================
  const SIM_CONFIGS = {
    s1: {
      id: 's1',
      title: 'Lab 1: Siêu Xe Động Học & Đồ Thị v - t',
      subtitle: 'Bài 8 & 9 • Vectơ tức thời • Phanh xe phản xạ • Khói lốp 60fps',
      icon: 'gauge',
      badge: 'Bài 8 & 9',
      relLesson: 9
    },
    s2: {
      id: 's2',
      title: 'Lab 2: Ống Chân Không Newton & Vũ Trụ',
      subtitle: 'Bài 10 • Lông vũ vs Đồng xu • Trái Đất, Mặt Trăng, Sao Kim X',
      icon: 'wind',
      badge: 'Bài 10',
      relLesson: 10
    },
    s3: {
      id: 's3',
      title: 'Lab 3: Pháo Đài Ném Xiên & Đạn Đạo Neon',
      subtitle: 'Bài 12 • Phân tích vx & vy • Góc 45° Max L • Cặp góc 30°/60°',
      icon: 'crosshair',
      badge: 'Bài 12',
      relLesson: 12
    },
    s4: {
      id: 's4',
      title: 'Lab 4: Đo Gia Tốc g Cổng Quang Kép',
      subtitle: 'Bài 11 • Cổng quang kép E1 & E2 • Bảng 5 lần đo • Sai số δg',
      icon: 'cpu',
      badge: 'Bài 11',
      relLesson: 11
    },
    s5: {
      id: 's5',
      title: 'Lab 5: Máng Nghiêng Galileo & Dãy Số Lẻ',
      subtitle: 'Bài 9 & 10 • Chuông gõ nhịp đều • Tỉ lệ khoảng cách 1:3:5:7',
      icon: 'bell',
      badge: 'Bài 9 & 10',
      relLesson: 9
    },
    s6: {
      id: 's6',
      title: 'Lab 6: Thử Thách Bắn Khỉ Rơi Tự Do',
      subtitle: 'Bài 12 • Monkey & Hunter • Chuyển động độc lập • Ngắm laze',
      icon: 'target',
      badge: 'Bài 12',
      relLesson: 12
    },
    s7: {
      id: 's7',
      title: 'Lab 7: Ném Ngang & Bóng Chiếu Ox - Oy',
      subtitle: 'Bài 12 • Vách đá cao h • Bóng chiếu đều Ox & rơi Oy • Cứu nạn',
      icon: 'anchor',
      badge: 'Bài 12',
      relLesson: 12
    }
  };

  window.selectSimulation = function(simId) {
    if (!SIM_CONFIGS[simId]) simId = 's1';
    cleanupSimulations();
    AppState.activeSimId = simId;

    // Update pill styles
    document.querySelectorAll('.sim-tab-pill').forEach(pill => {
      const active = pill.dataset.sim === simId;
      pill.classList.toggle('active-sim-pill', active);
      pill.classList.toggle('bg-indigo-600', active);
      pill.classList.toggle('text-white', active);
      pill.classList.toggle('border-indigo-600', active);
      pill.classList.toggle('shadow-md', active);
      pill.classList.toggle('ring-2', active);
      pill.classList.toggle('ring-indigo-300', active);

      pill.classList.toggle('bg-white', !active);
      pill.classList.toggle('text-slate-700', !active);
      pill.classList.toggle('border-slate-200', !active);
    });

    // Mount simulation
    const mount = document.getElementById('simActiveMount');
    if (!mount) return;
    mount.innerHTML = '';

    if (simId === 's1' && window.SIM_S1) {
      window.SIM_S1.init('simActiveMount');
    } else if (simId === 's2' && window.SIM_S2) {
      window.SIM_S2.init('simActiveMount');
    } else if (simId === 's3' && window.SIM_S3) {
      window.SIM_S3.init('simActiveMount');
    } else if (simId === 's4' && window.SIM_S4) {
      window.SIM_S4.init('simActiveMount');
    } else if (simId === 's5' && window.SIM_S5) {
      window.SIM_S5.init('simActiveMount');
    } else if (simId === 's6' && window.SIM_S6) {
      window.SIM_S6.init('simActiveMount');
    } else if (simId === 's7' && window.SIM_S7) {
      window.SIM_S7.init('simActiveMount');
    }

    renderMath(mount);
    if (window.lucide) window.lucide.createIcons();
    // v16: thí nghiệm tự chạy 1 lượt ngay khi mở (không phải bấm nút mới thấy chuyển động)
    const AUTO = { s1: 's1-playBtn', s2: 's2-dropBtn', s3: 's3-fireBtn', s4: 's4-dropBtn', s5: 's5-playBtn', s6: 's6-fireBtn', s7: 's7-throwBtn' };
    const autoId = AUTO[simId];
    if (autoId && !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) {
      setTimeout(() => {
        const b = document.getElementById(autoId);
        if (b && mount.contains(b) && !b.disabled && !document.hidden) b.click();
      }, 700);
    }
  };

  function renderSimulationsView(container) {
    const curSim = AppState.activeSimId || 's1';
    const completedMissions = window.SimLabEngine ? window.SimLabEngine.MissionManager.getCompletedMissions() : {};
    const totalXp = Object.values(completedMissions).reduce((sum, m) => sum + (m.xp || 50), 0);
    const missionCount = Object.keys(completedMissions).length;

    let html = `
      <div class="space-y-6">
        <!-- Hero Lab Card -->
        <div class="p-6 sm:p-7 rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-950 text-white shadow-xl relative overflow-hidden border border-indigo-900/40">
          <div class="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div class="max-w-2xl">
              <div class="flex flex-wrap items-center gap-2 mb-2">
                <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-400/30">
                  GDPT 2018 • Vật lí 10
                </span>
                <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                  HiDPI Canvas 60 FPS
                </span>
                <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-indigo-500/20 text-indigo-300 border border-indigo-400/30">
                  Âm Thanh Web Audio • Thước Đo Tương Tác
                </span>
              </div>
              <h2 class="text-xl sm:text-2xl font-black tracking-tight leading-snug flex items-center gap-2">
                <span>🔬 Trung Tâm Thí Nghiệm & Mô Phỏng Vật Lí Ảo</span>
              </h2>
              <p class="text-xs sm:text-sm text-indigo-200 mt-2 leading-relaxed">
                Trực quan hóa bản chất cơ học: Tương tác 7 phòng thí nghiệm chuyên sâu, điều khiển góc bắn và gia tốc, nghe âm thanh vật lí thực tế, sử dụng thước đo kỹ thuật số và chinh phục các thử thách nhận điểm XP!
              </p>
            </div>

            <!-- XP Badge Pill -->
            <div class="shrink-0 bg-slate-800/80 backdrop-blur-md p-4 rounded-2xl border border-indigo-500/30 text-center shadow-lg">
              <div class="text-[10px] uppercase font-bold text-amber-400 flex items-center justify-center gap-1">
                <span>🏆 TÍCH LŨY THỬ THÁCH</span>
              </div>
              <div class="text-2xl font-black text-white mt-0.5 font-mono">
                ${totalXp} <span class="text-sm font-normal text-amber-300">XP</span>
              </div>
              <div class="text-[11px] text-slate-300 mt-0.5">
                ${missionCount} nhiệm vụ hoàn thành
              </div>
            </div>
          </div>
        </div>

        <!-- 7 Sub-Tabs Pills -->
        <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-2">
    `;

    Object.values(SIM_CONFIGS).forEach(cfg => {
      const active = cfg.id === curSim;
      html += `
        <button onclick="selectSimulation('${cfg.id}')" data-sim="${cfg.id}" class="sim-tab-pill text-left p-3 rounded-2xl border transition duration-150 flex flex-col justify-between cursor-pointer ${
          active ? 'bg-indigo-600 text-white border-indigo-600 shadow-md ring-2 ring-indigo-300' : 'bg-white text-slate-700 border-slate-200 hover:border-indigo-300 hover:bg-slate-50 shadow-xs'
        }">
          <div>
            <div class="flex items-center justify-between gap-1 mb-1">
              <span class="text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded-md ${active ? 'bg-white/20 text-white' : 'bg-indigo-50 text-indigo-700'}">
                ${cfg.badge}
              </span>
              <i data-lucide="${cfg.icon}" class="w-3.5 h-3.5 opacity-80"></i>
            </div>
            <div class="font-bold text-xs leading-snug line-clamp-2">${cfg.title}</div>
          </div>
          <div class="text-[10px] opacity-75 mt-1.5 line-clamp-1">${cfg.subtitle}</div>
        </button>
      `;
    });

    html += `
        </div>

        <!-- Active Sim Mount Container -->
        <div id="simActiveMount" class="bg-white rounded-3xl p-4 sm:p-6 shadow-sm border border-slate-200 min-h-[500px]">
          <!-- Injected dynamically by selectSimulation -->
        </div>
      </div>
    `;

    container.innerHTML = html;

    // Immediately mount active sim
    setTimeout(() => {
      selectSimulation(curSim);
    }, 10);
  }

  // Open specific simulation from anywhere
  window.openSimulation = function(simId) {
    if (!simId) simId = 's1';
    simId = simId.toLowerCase().replace('sim', 's');
    if (!SIM_CONFIGS[simId]) simId = 's1';
    AppState.activeSimId = simId;
    switchTab('simulations');
  };

  // Open Practice filtered by Lesson
  window.openPracticeForLesson = function(baiId) {
    AppState.activeLessonId = baiId;
    AppState.activeDangCode = '';
    AppState.filterLevel = '';
    AppState.searchQuery = '';
    switchTab('practice');
  };

  // ================= VIEW 2: PRACTICE (LUYỆN TẬP 29 DẠNG BÀI) =================
  function renderPracticeView(container) {
    const tags = window.PHYSICS_TAGS || {};
    const taxonomy = window.PHYSICS_TAXONOMY || {};
    const dangs = taxonomy.types || {};

    // Filter questions
    const allKeys = Object.keys(tags);
    const filteredKeys = allKeys.filter(k => {
      const t = tags[k];
      if (AppState.activeLessonId && t.bai !== AppState.activeLessonId) return false;
      if (AppState.activeDangCode && t.dang !== AppState.activeDangCode) return false;
      if (AppState.filterLevel && t.level !== AppState.filterLevel) return false;
      if (AppState.searchQuery) {
        const qObj = getQuestionByKey(k);
        if (qObj && !qObj.question.toLowerCase().includes(AppState.searchQuery.toLowerCase())) {
          return false;
        }
      }
      return true;
    });

    let html = `
      <div class="space-y-6">
        <!-- Filter Controls Bar -->
        <div class="p-5 bg-white rounded-3xl border border-slate-200 shadow-sm space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 class="text-lg font-bold text-slate-900">Luyện Tập Chuyên Sâu Theo Dạng Bài</h2>
              <p class="text-xs text-slate-500">250 câu hỏi từ 10 mã đề gốc kèm gợi ý 3 cấp & phân tích lỗi sai</p>
            </div>
            <div class="text-xs font-bold text-slate-600 bg-slate-100 px-3 py-1.5 rounded-xl">
              Tìm thấy: <span class="text-indigo-600 font-extrabold text-sm">${filteredKeys.length}</span> câu hỏi
            </div>
          </div>

          <!-- Lesson Tabs -->
          <div class="flex flex-wrap gap-1.5 border-b border-slate-100 pb-3">
            <button onclick="filterByLesson(0)" class="px-3 py-1.5 rounded-xl text-xs font-bold transition ${AppState.activeLessonId === 0 ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}">
              Tất cả bài (8–12)
            </button>
            <button onclick="filterByLesson(8)" class="px-3 py-1.5 rounded-xl text-xs font-bold transition ${AppState.activeLessonId === 8 ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}">
              Bài 8: Gia tốc
            </button>
            <button onclick="filterByLesson(9)" class="px-3 py-1.5 rounded-xl text-xs font-bold transition ${AppState.activeLessonId === 9 ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}">
              Bài 9: Biến đổi đều
            </button>
            <button onclick="filterByLesson(10)" class="px-3 py-1.5 rounded-xl text-xs font-bold transition ${AppState.activeLessonId === 10 ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}">
              Bài 10: Rơi tự do
            </button>
            <button onclick="filterByLesson(11)" class="px-3 py-1.5 rounded-xl text-xs font-bold transition ${AppState.activeLessonId === 11 ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}">
              Bài 11: Thực hành đo g
            </button>
            <button onclick="filterByLesson(12)" class="px-3 py-1.5 rounded-xl text-xs font-bold transition ${AppState.activeLessonId === 12 ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}">
              Bài 12: Chuyển động ném
            </button>
          </div>

          <!-- Sub Filters: Dạng & Level -->
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label class="text-[11px] font-bold text-slate-500 block mb-1">Dạng bài</label>
              <select onchange="filterByDang(this.value)" class="w-full text-xs font-medium p-2 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white transition">
                <option value="">-- Tất cả 29 dạng bài --</option>
    `;

    for (const [dCode, dInfo] of Object.entries(dangs)) {
      if (!AppState.activeLessonId || dInfo.bai === AppState.activeLessonId) {
        html += `<option value="${dCode}" ${AppState.activeDangCode === dCode ? 'selected' : ''}>${dCode}: ${dInfo.name}</option>`;
      }
    }

    html += `
              </select>
            </div>

            <div>
              <label class="text-[11px] font-bold text-slate-500 block mb-1">Mức độ nhận thức</label>
              <select onchange="filterByLevel(this.value)" class="w-full text-xs font-medium p-2 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white transition">
                <option value="">-- Tất cả mức độ --</option>
                <option value="NB" ${AppState.filterLevel === 'NB' ? 'selected' : ''}>NB (Nhận biết)</option>
                <option value="TH" ${AppState.filterLevel === 'TH' ? 'selected' : ''}>TH (Thông hiểu)</option>
                <option value="VD" ${AppState.filterLevel === 'VD' ? 'selected' : ''}>VD (Vận dụng)</option>
                <option value="VDC" ${AppState.filterLevel === 'VDC' ? 'selected' : ''}>VDC (Vận dụng cao)</option>
              </select>
            </div>

            <div>
              <label class="text-[11px] font-bold text-slate-500 block mb-1">Tìm kiếm từ khóa</label>
              <input type="text" placeholder="Tìm theo nội dung câu..." value="${AppState.searchQuery}" oninput="searchQuestions(this.value)" class="w-full text-xs font-medium p-2 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white transition" />
            </div>
          </div>
        </div>

        <!-- Question List -->
        <div class="space-y-4" id="practiceQuestionList">
    `;

    if (filteredKeys.length === 0) {
      html += `
        <div class="p-12 text-center bg-white rounded-3xl border border-slate-200">
          <i data-lucide="help-circle" class="w-12 h-12 text-slate-400 mx-auto mb-2"></i>
          <p class="text-sm font-bold text-slate-700">Không tìm thấy câu hỏi nào phù hợp với bộ lọc!</p>
          <p class="text-xs text-slate-500 mt-1">Hãy thử xóa bớt điều kiện lọc hoặc đổi sang bài học khác.</p>
        </div>
      `;
    } else {
      // Limit to 20 questions per page to keep rendering snappy
      const displayKeys = filteredKeys.slice(0, 25);
      for (const k of displayKeys) {
        html += renderSingleQuestionCard(k);
      }
      if (filteredKeys.length > 25) {
        html += `
          <div class="p-4 text-center bg-slate-100 rounded-2xl text-xs text-slate-600 font-medium">
            Đang hiển thị 25 câu đầu tiên trong tổng số ${filteredKeys.length} câu. Hãy dùng bộ lọc Dạng bài hoặc Mức độ để thu hẹp phạm vi ôn tập!
          </div>
        `;
      }
    }

    html += `
        </div>
      </div>
    `;

    container.innerHTML = html;
  }

  // Filter actions
  window.filterByLesson = function(baiId) {
    AppState.activeLessonId = baiId;
    AppState.activeDangCode = '';
    renderPracticeView(document.getElementById('mainContentArea'));
    renderMath(document.getElementById('mainContentArea'));
    if (window.lucide) window.lucide.createIcons();
  };

  window.filterByDang = function(dangCode) {
    AppState.activeDangCode = dangCode;
    renderPracticeView(document.getElementById('mainContentArea'));
    renderMath(document.getElementById('mainContentArea'));
    if (window.lucide) window.lucide.createIcons();
  };

  window.filterByLevel = function(lvl) {
    AppState.filterLevel = lvl;
    renderPracticeView(document.getElementById('mainContentArea'));
    renderMath(document.getElementById('mainContentArea'));
    if (window.lucide) window.lucide.createIcons();
  };

  window.searchQuestions = function(query) {
    AppState.searchQuery = query;
    renderPracticeView(document.getElementById('mainContentArea'));
    renderMath(document.getElementById('mainContentArea'));
    if (window.lucide) window.lucide.createIcons();
  };

  // Render a Single Question Card with Interactive 3-Tier Hints
  function renderSingleQuestionCard(key) {
    const q = getQuestionByKey(key);
    if (!q) return '';

    const pStatus = window.VL10_STORAGE.getQuestionProgress(key);
    const hintsObj = (window.PHYSICS_HINTS && window.PHYSICS_HINTS[q.dang]) || null;
    const currentTier = AppState.activeHintTier[key] || 0;
    const isShowingSolution = AppState.showSolution[key] || false;
    const userAns = AppState.selectedAnswers[key] || '';

    const lvlClass = q.level === 'NB' ? 'nb' : (q.level === 'TH' ? 'th' : (q.level === 'VD' ? 'vd' : 'vdc'));

    let html = `
      <div id="qcard-${key}" class="p-6 bg-white rounded-3xl border ${pStatus && pStatus.correct ? 'border-emerald-300' : 'border-slate-200'} shadow-xs space-y-4">
        <!-- Top meta -->
        <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div class="flex flex-wrap items-center gap-1.5">
            <span class="font-mono font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200">
              #${key}
            </span>
            <span class="level-badge ${lvlClass}">${q.level}</span>
            <span class="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-medium">
              Bài ${q.bai}
            </span>
            <span class="px-2 py-0.5 rounded bg-amber-50 text-amber-900 border border-amber-200 font-medium text-[11px]">
              ${q.dang}
            </span>
            ${q.uncertain ? '<span class="px-2 py-0.5 rounded bg-purple-50 text-purple-800 border border-purple-200 text-[10px] font-bold">Ranh giới</span>' : ''}
          </div>

          <div class="flex items-center gap-2">
            ${pStatus ? (pStatus.correct ? '<span class="text-emerald-600 font-bold flex items-center gap-1"><i data-lucide="check" class="w-3.5 h-3.5"></i> Đã làm đúng</span>' : '<span class="text-rose-600 font-bold flex items-center gap-1"><i data-lucide="x" class="w-3.5 h-3.5"></i> Làm sai</span>') : ''}
            <button onclick="toggleSaveLeitner('${key}')" title="Thêm vào sổ lỗi sai" class="text-slate-400 hover:text-amber-600 transition p-1">
              <i data-lucide="bookmark" class="w-4 h-4"></i>
            </button>
          </div>
        </div>

        <!-- Question content -->
        <div class="text-slate-900 font-medium text-sm sm:text-base leading-relaxed">
          ${q.question}
        </div>

        <!-- Options based on Part type -->
        <div class="pt-2">
    `;

    // Part 1: ABCD
    if (q.partType === 'p1' && q.options) {
      html += `<div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">`;
      ['A', 'B', 'C', 'D'].forEach((letter, idx) => {
        let optText = '';
        if (Array.isArray(q.options)) {
          optText = q.options[idx] || '';
        } else if (typeof q.options === 'object') {
          optText = q.options[letter] || q.options[idx] || '';
        }
        // Remove leading "A. ", "B. ", "C. ", "D. " if present
        if (typeof optText === 'string') {
          optText = optText.replace(/^[A-D]\.\s*/i, '').trim();
        }
        const isSelected = userAns === letter;
        let btnStyle = 'border-slate-200 hover:border-slate-300 bg-white text-slate-700';
        let badgeStyle = 'bg-slate-100 text-slate-600';

        if (pStatus && pStatus.solved) {
          if (letter === q.answer) {
            btnStyle = 'border-emerald-500 bg-emerald-50/90 text-emerald-950 font-bold ring-2 ring-emerald-300 shadow-xs';
            badgeStyle = 'bg-emerald-600 text-white';
          } else if (isSelected && letter !== q.answer) {
            btnStyle = 'border-rose-400 bg-rose-50 text-rose-800 line-through';
            badgeStyle = 'bg-rose-600 text-white';
          }
        } else if (isSelected) {
          btnStyle = 'border-indigo-600 bg-indigo-50/70 text-indigo-950 font-bold shadow-xs';
          badgeStyle = 'bg-indigo-600 text-white';
        }

        html += `
          <button onclick="selectOption('${key}', '${letter}')" class="p-3 rounded-2xl border text-left text-xs sm:text-sm font-medium transition flex items-start gap-2.5 cursor-pointer ${btnStyle}">
            <span class="w-6 h-6 rounded-lg flex items-center justify-center shrink-0 text-xs font-bold ${badgeStyle}">
              ${letter}
            </span>
            <span class="flex-1">${optText || (q.options ? q.options[idx] : '')}</span>
          </button>
        `;
      });
      html += `</div>`;
    } 
    // Part 2: True/False statements
    else if (q.partType === 'p2' && q.statements) {
      html += `<div class="space-y-2.5 bg-slate-50 p-4 rounded-2xl border border-slate-200">`;
      q.statements.forEach((st, idx) => {
        const curStAns = (AppState.selectedAnswers[key] || {})[idx];
        let trueBtnStyle = 'bg-white text-slate-600 border-slate-300';
        let falseBtnStyle = 'bg-white text-slate-600 border-slate-300';

        if (pStatus && pStatus.solved) {
          const expected = st.answer !== undefined ? st.answer : st.correct;
          if (expected === true) {
            trueBtnStyle = 'bg-emerald-600 text-white border-emerald-600 ring-2 ring-emerald-300 font-bold';
            falseBtnStyle = curStAns === false ? 'bg-rose-100 text-rose-700 border-rose-300 line-through' : 'bg-white text-slate-400 border-slate-200 opacity-60';
          } else {
            falseBtnStyle = 'bg-emerald-600 text-white border-emerald-600 ring-2 ring-emerald-300 font-bold';
            trueBtnStyle = curStAns === true ? 'bg-rose-100 text-rose-700 border-rose-300 line-through' : 'bg-white text-slate-400 border-slate-200 opacity-60';
          }
        } else {
          if (curStAns === true) trueBtnStyle = 'bg-emerald-600 text-white border-emerald-600 font-bold';
          if (curStAns === false) falseBtnStyle = 'bg-rose-600 text-white border-rose-600 font-bold';
        }

        html += `
          <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 pb-2 border-b border-slate-200/60 last:border-0 last:pb-0 text-xs">
            <div class="flex-1 text-slate-800"><strong>${String.fromCharCode(97 + idx)})</strong> ${st.text}</div>
            <div class="flex items-center gap-2 shrink-0">
              <button onclick="selectPart2Option('${key}', ${idx}, true)" class="px-2.5 py-1 rounded-lg font-bold border transition ${trueBtnStyle}">
                Đúng
              </button>
              <button onclick="selectPart2Option('${key}', ${idx}, false)" class="px-2.5 py-1 rounded-lg font-bold border transition ${falseBtnStyle}">
                Sai
              </button>
            </div>
          </div>
        `;
      });
      html += `</div>`;
    } 
    // Part 3: Short answer
    else if (q.partType === 'p3') {
      let inputBorder = 'border-slate-300';
      if (pStatus && pStatus.solved) {
        inputBorder = pStatus.correct ? 'border-emerald-500 bg-emerald-50 text-emerald-950 ring-2 ring-emerald-300' : 'border-rose-500 bg-rose-50 text-rose-950 ring-2 ring-rose-300';
      }
      html += `
        <div class="flex items-center gap-3">
          <input type="text" placeholder="Nhập đáp số (số thực, ví dụ: 5.5)..." value="${typeof userAns === 'string' ? userAns : ''}" oninput="selectPart3Answer('${key}', this.value)" class="p-2.5 text-xs sm:text-sm font-bold rounded-xl border ${inputBorder} max-w-xs w-full focus:border-indigo-600 outline-none" />
        </div>
      `;
    }

    html += `
        </div>

        <!-- Action bar: Check answer & Hint buttons -->
        <div class="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <div class="flex flex-wrap items-center gap-2">
            <!-- 3-Tier Hint Buttons -->
            <button onclick="revealHintTier('${key}', 1)" class="px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1 cursor-pointer ${currentTier >= 1 ? 'bg-amber-100 text-amber-900 border border-amber-300' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}">
              <i data-lucide="lightbulb" class="w-3.5 h-3.5 text-amber-500"></i>
              <span>Gợi ý 1</span>
            </button>
            <button onclick="revealHintTier('${key}', 2)" class="px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1 cursor-pointer ${currentTier >= 2 ? 'bg-indigo-100 text-indigo-900 border border-indigo-300' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}">
              <i data-lucide="compass" class="w-3.5 h-3.5 text-indigo-500"></i>
              <span>Gợi ý 2 (Công thức)</span>
            </button>
            <button onclick="revealHintTier('${key}', 3)" class="px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1 cursor-pointer ${currentTier >= 3 ? 'bg-pink-100 text-pink-900 border border-pink-300' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}">
              <i data-lucide="target" class="w-3.5 h-3.5 text-pink-500"></i>
              <span>Gợi ý 3 (Giải quyết)</span>
            </button>
          </div>

          <div class="flex items-center gap-2">
            <button onclick="checkAnswer('${key}')" class="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition shadow-xs flex items-center gap-1.5 cursor-pointer">
              <i data-lucide="check-circle" class="w-4 h-4"></i>
              <span>Kiểm tra</span>
            </button>
            <button onclick="toggleSolution('${key}')" class="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition cursor-pointer">
              ${isShowingSolution ? 'Ẩn lời giải' : 'Xem lời giải'}
            </button>
          </div>
        </div>

        <!-- Hint Drawers -->
        ${renderHintDrawer(key, hintsObj, currentTier)}

        <!-- Solution & Misconception Analysis -->
        ${renderSolutionDrawer(q, isShowingSolution)}
      </div>
    `;

    return html;
  }

  // Render Hint Drawer (Progressive Reveal)
  function renderHintDrawer(key, hintsObj, currentTier) {
    if (!hintsObj || currentTier === 0) return '';
    let html = `<div class="space-y-2 pt-2">`;
    const hints = hintsObj.hints || [];

    if (currentTier >= 1 && hints[0]) {
      html += `
        <div class="hint-tier-box hint-tier-1 text-xs">
          <div class="font-bold flex items-center gap-1.5 mb-1 text-amber-950">
            <i data-lucide="lightbulb" class="w-3.5 h-3.5"></i>
            <span>${hints[0].title}</span>
          </div>
          <div>${hints[0].content}</div>
        </div>
      `;
    }
    if (currentTier >= 2 && hints[1]) {
      html += `
        <div class="hint-tier-box hint-tier-2 text-xs">
          <div class="font-bold flex items-center gap-1.5 mb-1 text-indigo-950">
            <i data-lucide="compass" class="w-3.5 h-3.5"></i>
            <span>${hints[1].title}</span>
          </div>
          <div>${hints[1].content}</div>
        </div>
      `;
    }
    if (currentTier >= 3 && hints[2]) {
      html += `
        <div class="hint-tier-box hint-tier-3 text-xs">
          <div class="font-bold flex items-center gap-1.5 mb-1 text-pink-950">
            <i data-lucide="target" class="w-3.5 h-3.5"></i>
            <span>${hints[2].title}</span>
          </div>
          <div>${hints[2].content}</div>
        </div>
      `;
    }
    html += `</div>`;
    return html;
  }

  // Render Solution & Misconception
  function renderSolutionDrawer(q, isShowing) {
    if (!isShowing) return '';
    const taxonomy = window.PHYSICS_TAXONOMY || {};
    const misObj = (taxonomy.misconceptions && taxonomy.misconceptions[q.misconception]) || null;

    let ansDisplay = '';
    if (q.partType === 'p1') {
      let optText = '';
      const ansLetter = String(q.answer || '').trim().toUpperCase();
      if (Array.isArray(q.options)) {
        const idx = ['A', 'B', 'C', 'D'].indexOf(ansLetter);
        optText = idx >= 0 ? q.options[idx] : '';
      } else if (typeof q.options === 'object' && q.options) {
        optText = q.options[ansLetter] || '';
      }
      ansDisplay = `<span class="px-3 py-1 rounded-xl bg-emerald-600 text-white font-extrabold text-xs shadow-xs">Đáp án đúng: ${optText || ansLetter}</span>`;
    } else if (q.partType === 'p2') {
      ansDisplay = `<span class="px-3 py-1 rounded-xl bg-indigo-600 text-white font-extrabold text-xs shadow-xs">Trắc nghiệm Đúng / Sai (4 ý a, b, c, d)</span>`;
    } else if (q.partType === 'p3') {
      ansDisplay = `<span class="px-3 py-1 rounded-xl bg-emerald-600 text-white font-extrabold text-xs shadow-xs">Đáp án đúng: ${q.answer}</span>`;
    }

    let solContent = q.solution || '';
    if (q.partType === 'p2' && q.statements) {
      solContent = q.statements.map((st, i) => {
        const letter = String.fromCharCode(97 + i);
        const ansBadge = st.answer 
          ? '<span class="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold text-[11px] border border-emerald-300">ĐÚNG</span>' 
          : '<span class="px-2 py-0.5 rounded bg-rose-100 text-rose-800 font-bold text-[11px] border border-rose-300">SAI</span>';
        return `
          <div class="py-2 border-b border-slate-100 last:border-0">
            <div class="flex items-center gap-2 mb-1">
              <strong>${letter})</strong> ${ansBadge}
            </div>
            <div class="text-slate-700 pl-4 leading-relaxed">${st.solution || ''}</div>
          </div>
        `;
      }).join('');
    }

    return `
      <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 mt-3 space-y-3 text-xs text-slate-800">
        <div class="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-200">
          <span class="font-bold text-slate-900 text-sm">Lời giải chi tiết & Phân tích bản chất:</span>
          ${ansDisplay}
        </div>
        <div class="leading-relaxed text-slate-800 pt-1">${solContent || 'Chưa có lời giải chi tiết cho câu hỏi này.'}</div>

        ${misObj ? `
          <div class="p-3 bg-amber-50 rounded-xl border border-amber-200 text-amber-950 mt-2">
            <div class="font-bold flex items-center gap-1.5 text-xs text-amber-900">
              <i data-lucide="alert-triangle" class="w-3.5 h-3.5 text-amber-600"></i>
              <span>Hiểu lầm thường gặp (${misObj.code}): ${misObj.name}</span>
            </div>
            <p class="text-[11px] text-amber-800 mt-1 leading-normal">${misObj.description}</p>
          </div>
        ` : ''}
      </div>
    `;
  }

  // Interactive callbacks
  window.selectOption = function(key, opt) {
    AppState.selectedAnswers[key] = opt;
    const card = document.getElementById(`qcard-${key}`);
    if (card) {
      card.outerHTML = renderSingleQuestionCard(key);
      const newCard = document.getElementById(`qcard-${key}`);
      renderMath(newCard);
      if (window.lucide) window.lucide.createIcons();
    }
  };

  window.selectPart2Option = function(key, idx, val) {
    AppState.selectedAnswers[key] = AppState.selectedAnswers[key] || {};
    AppState.selectedAnswers[key][idx] = val;
    const card = document.getElementById(`qcard-${key}`);
    if (card) {
      card.outerHTML = renderSingleQuestionCard(key);
      const newCard = document.getElementById(`qcard-${key}`);
      renderMath(newCard);
      if (window.lucide) window.lucide.createIcons();
    }
  };

  window.selectPart3Answer = function(key, val) {
    AppState.selectedAnswers[key] = val.trim();
  };

  window.revealHintTier = function(key, tier) {
    AppState.activeHintTier[key] = tier;
    const card = document.getElementById(`qcard-${key}`);
    if (card) {
      card.outerHTML = renderSingleQuestionCard(key);
      const newCard = document.getElementById(`qcard-${key}`);
      renderMath(newCard);
      if (window.lucide) window.lucide.createIcons();
    }
  };

  window.toggleSolution = function(key) {
    AppState.showSolution[key] = !AppState.showSolution[key];
    const card = document.getElementById(`qcard-${key}`);
    if (card) {
      card.outerHTML = renderSingleQuestionCard(key);
      const newCard = document.getElementById(`qcard-${key}`);
      renderMath(newCard);
      if (window.lucide) window.lucide.createIcons();
    }
  };

  window.checkAnswer = function(key) {
    const q = getQuestionByKey(key);
    if (!q) return;
    const userAns = AppState.selectedAnswers[key];
    if (userAns === undefined || userAns === '') {
      alert('Vui lòng chọn hoặc nhập đáp án trước khi kiểm tra!');
      return;
    }

    let isCorrect = false;
    if (q.partType === 'p1') {
      isCorrect = String(userAns).trim().toUpperCase() === String(q.answer).trim().toUpperCase();
    } else if (q.partType === 'p2') {
      // True/false statements check
      const userAnswersObj = userAns || {};
      let allCorrect = true;
      (q.statements || []).forEach((st, idx) => {
        const expected = st.answer !== undefined ? st.answer : st.correct;
        if (userAnswersObj[idx] !== expected) allCorrect = false;
      });
      isCorrect = allCorrect;
    } else if (q.partType === 'p3') {
      // Numerical check
      const expected = parseFloat(String(q.answer).replace(',', '.'));
      const actual = parseFloat(String(userAns).replace(',', '.'));
      if (!isNaN(expected) && !isNaN(actual)) {
        isCorrect = Math.abs(expected - actual) <= 0.05 * Math.abs(expected) || Math.abs(expected - actual) < 0.1;
      }
    }

    // Save attempt in storage
    const currentTier = AppState.activeHintTier[key] || 0;
    window.VL10_STORAGE.recordAttempt(key, isCorrect, userAns, currentTier);

    // Auto-reveal solution if wrong
    if (!isCorrect) {
      AppState.showSolution[key] = true;
    }

    renderHeaderStats();

    // Re-render question card
    const card = document.getElementById(`qcard-${key}`);
    if (card) {
      card.outerHTML = renderSingleQuestionCard(key);
      const newCard = document.getElementById(`qcard-${key}`);
      renderMath(newCard);
      if (window.lucide) window.lucide.createIcons();
    }
  };

  window.toggleSaveLeitner = function(key) {
    window.VL10_STORAGE.addToLeitnerManual(key, 'Ghi chú tự lưu');
    renderHeaderStats();
    alert(`Đã lưu câu #${key} vào Sổ lỗi sai (Hộp 1 - Ôn tập ngày mai)!`);
  };

  // ================= VIEW 3: LEITNER SỔ LỖI SAI (1-3-7 NGÀY) =================
  window.startLeitnerSession = function() {
    const dueItems = window.VL10_STORAGE.getLeitnerDue();
    if (dueItems.length === 0) {
      alert('Tuyệt vời! Hiện tại bạn không có câu hỏi nào đến hạn ôn tập trong Sổ lỗi sai.');
      return;
    }
    AppState.leitnerFilterBox = 'due';
    renderLeitnerView(document.getElementById('mainContentArea'));
    renderMath(document.getElementById('mainContentArea'));
    if (window.lucide) window.lucide.createIcons();

    const firstCard = document.querySelector('.leitner-card-item');
    if (firstCard) {
      firstCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  window.handleLeitnerPromote = function(key) {
    window.VL10_STORAGE.promoteLeitner(key);
    renderHeaderStats();
    renderLeitnerView(document.getElementById('mainContentArea'));
    renderMath(document.getElementById('mainContentArea'));
    if (window.lucide) window.lucide.createIcons();
  };

  window.handleLeitnerDemote = function(key) {
    window.VL10_STORAGE.demoteLeitner(key);
    renderHeaderStats();
    renderLeitnerView(document.getElementById('mainContentArea'));
    renderMath(document.getElementById('mainContentArea'));
    if (window.lucide) window.lucide.createIcons();
  };

  window.handleLeitnerRemove = function(key) {
    if (confirm(`Xóa câu #${key} khỏi Sổ lỗi sai?`)) {
      window.VL10_STORAGE.removeFromLeitner(key);
      renderHeaderStats();
      renderLeitnerView(document.getElementById('mainContentArea'));
      renderMath(document.getElementById('mainContentArea'));
      if (window.lucide) window.lucide.createIcons();
    }
  };

  function renderLeitnerView(container) {
    const leitnerAll = window.VL10_STORAGE.getLeitnerAll();
    const stats = window.VL10_STORAGE.getOverallStats();
    const dueItems = window.VL10_STORAGE.getLeitnerDue();

    let keys = Object.keys(leitnerAll);
    if (AppState.leitnerFilterBox === 'due') {
      keys = dueItems.map(item => item.key);
    } else if (typeof AppState.leitnerFilterBox === 'number') {
      keys = keys.filter(k => leitnerAll[k].box === AppState.leitnerFilterBox);
    }

    let html = `
      <div class="space-y-6">
        <!-- Leitner Banner -->
        <div class="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-amber-600 via-orange-600 to-rose-700 text-white shadow-xl relative overflow-hidden">
          <div class="relative z-10 max-w-2xl">
            <span class="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white/20 text-white border border-white/30 inline-block mb-3">
              Kĩ thuật Spaced Repetition (Lặp lại ngắt quãng)
            </span>
            <h2 class="text-2xl sm:text-3xl font-black tracking-tight leading-snug">
              Sổ Lỗi Sai Thông Minh (Hộp 1–3–7 Ngày)
            </h2>
            <p class="text-xs sm:text-sm text-amber-100 mt-2 leading-relaxed">
              Mọi câu hỏi làm sai hoặc lưu lại sẽ được tự động xếp vào chu trình ôn tập khoa học. Trả lời đúng sẽ được thăng hạng lên Hộp 3 ngày, 7 ngày và Tốt nghiệp (Làm chủ bản chất)!
            </p>

            ${dueItems.length > 0 ? `
              <div class="mt-4 pt-2">
                <button onclick="startLeitnerSession()" class="px-5 py-2.5 bg-white hover:bg-amber-50 active:scale-95 text-slate-950 font-black rounded-2xl text-xs flex items-center gap-2 shadow-lg transition cursor-pointer">
                  <i data-lucide="play-circle" class="w-4 h-4 text-amber-600"></i>
                  <span>🚀 Bắt đầu phiên ôn ${Math.min(10, dueItems.length)} câu đến hạn hôm nay</span>
                </button>
              </div>
            ` : ''}
          </div>
        </div>

        <!-- Box Summary Tabs -->
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <button onclick="setLeitnerBoxFilter('due')" class="p-4 rounded-2xl border text-left transition cursor-pointer ${AppState.leitnerFilterBox === 'due' ? 'bg-amber-500 text-white border-amber-600 shadow-md ring-2 ring-amber-300' : 'bg-white text-slate-700 border-slate-200'}">
            <div class="text-xs opacity-80 uppercase font-bold">Cần ôn hôm nay</div>
            <div class="text-2xl font-black mt-1">${dueItems.length}</div>
            <div class="text-[11px] opacity-75 mt-0.5">Đến hạn ôn tập</div>
          </button>

          <button onclick="setLeitnerBoxFilter(1)" class="p-4 rounded-2xl border text-left transition cursor-pointer ${AppState.leitnerFilterBox === 1 ? 'bg-rose-600 text-white border-rose-700 shadow-md ring-2 ring-rose-300' : 'bg-white text-slate-700 border-slate-200'}">
            <div class="text-xs opacity-80 uppercase font-bold">Hộp 1 (Hàng ngày)</div>
            <div class="text-2xl font-black mt-1">${stats.leitnerSummary.box1}</div>
            <div class="text-[11px] opacity-75 mt-0.5">Mới sai / Cần củng cố</div>
          </button>

          <button onclick="setLeitnerBoxFilter(2)" class="p-4 rounded-2xl border text-left transition cursor-pointer ${AppState.leitnerFilterBox === 2 ? 'bg-amber-600 text-white border-amber-700 shadow-md ring-2 ring-amber-300' : 'bg-white text-slate-700 border-slate-200'}">
            <div class="text-xs opacity-80 uppercase font-bold">Hộp 2 (Sau 3 ngày)</div>
            <div class="text-2xl font-black mt-1">${stats.leitnerSummary.box2}</div>
            <div class="text-[11px] opacity-75 mt-0.5">Đang ghi nhớ sâu</div>
          </button>

          <button onclick="setLeitnerBoxFilter(3)" class="p-4 rounded-2xl border text-left transition cursor-pointer ${AppState.leitnerFilterBox === 3 ? 'bg-indigo-600 text-white border-indigo-700 shadow-md ring-2 ring-indigo-300' : 'bg-white text-slate-700 border-slate-200'}">
            <div class="text-xs opacity-80 uppercase font-bold">Hộp 3 (Sau 7 ngày)</div>
            <div class="text-2xl font-black mt-1">${stats.leitnerSummary.box3}</div>
            <div class="text-[11px] opacity-75 mt-0.5">Sắp làm chủ hoàn toàn</div>
          </button>
        </div>

        <!-- Questions in Leitner -->
        <div class="space-y-4">
    `;

    if (keys.length === 0) {
      html += `
        <div class="p-12 text-center bg-white rounded-3xl border border-slate-200">
          <i data-lucide="check-circle" class="w-12 h-12 text-emerald-400 mx-auto mb-2"></i>
          <p class="text-sm font-bold text-slate-700">Tuyệt vời! Không có câu hỏi nào cần ôn trong hộp này.</p>
          <p class="text-xs text-slate-500 mt-1">Hãy tiếp tục luyện tập các dạng bài mới hoặc làm đề thi để cập nhật tiến độ!</p>
        </div>
      `;
    } else {
      for (const k of keys) {
        const item = leitnerAll[k] || {};
        const boxNames = { 1: 'Hộp 1 (1 ngày)', 2: 'Hộp 2 (3 ngày)', 3: 'Hộp 3 (7 ngày)', 4: 'Tốt nghiệp' };
        const boxStyles = {
          1: 'bg-rose-100 text-rose-800 border-rose-300',
          2: 'bg-amber-100 text-amber-800 border-amber-300',
          3: 'bg-indigo-100 text-indigo-800 border-indigo-300',
          4: 'bg-emerald-100 text-emerald-800 border-emerald-300'
        };
        const boxBadge = boxStyles[item.box] || 'bg-slate-100 text-slate-800';

        let dueText = 'Đến hạn ôn';
        if (item.nextReviewDate) {
          const d = new Date(item.nextReviewDate);
          dueText = `Hẹn ôn: ${d.getDate()}/${d.getMonth()+1}`;
        }

        html += `
          <div class="leitner-card-item rounded-3xl overflow-hidden border border-slate-200 shadow-xs bg-white">
            <div class="p-3 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs">
              <div class="flex items-center gap-2">
                <span class="px-2.5 py-0.5 rounded-full font-bold border text-[11px] ${boxBadge}">
                  ${boxNames[item.box] || 'Hộp ' + item.box}
                </span>
                <span class="text-slate-600 font-medium">Sai: <b class="text-rose-600">${item.mistakeCount || 1}</b> lần</span>
                <span class="text-slate-400">•</span>
                <span class="text-slate-500">${dueText}</span>
              </div>
              <div class="flex items-center gap-1.5">
                <button onclick="handleLeitnerPromote('${k}')" class="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white rounded-lg font-bold text-[11px] transition cursor-pointer flex items-center gap-1">
                  <i data-lucide="check" class="w-3.5 h-3.5"></i>
                  <span>Đã nhớ (Thăng hộp)</span>
                </button>
                <button onclick="handleLeitnerDemote('${k}')" class="px-2.5 py-1 bg-rose-600 hover:bg-rose-700 active:scale-95 text-white rounded-lg font-bold text-[11px] transition cursor-pointer flex items-center gap-1">
                  <i data-lucide="rotate-ccw" class="w-3.5 h-3.5"></i>
                  <span>Quên (Về hộp 1)</span>
                </button>
                <button onclick="handleLeitnerRemove('${k}')" class="px-2 py-1 text-slate-400 hover:text-rose-600 text-[11px] transition cursor-pointer" title="Xóa khỏi sổ lỗi sai">
                  <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
                </button>
              </div>
            </div>
            <div class="p-1">
              ${renderSingleQuestionCard(k)}
            </div>
          </div>
        `;
      }
    }

    html += `
        </div>
      </div>
    `;

    container.innerHTML = html;
  }

  window.setLeitnerBoxFilter = function(filterVal) {
    AppState.leitnerFilterBox = filterVal;
    renderLeitnerView(document.getElementById('mainContentArea'));
    renderMath(document.getElementById('mainContentArea'));
    if (window.lucide) window.lucide.createIcons();
  };

  // Helper to generate self-contained SVG Radar Chart for 5 Lessons (Bài 8–12)
  function generateRadarChartSvg(stats) {
    const lessons = [8, 9, 10, 11, 12];
    const n = lessons.length;
    const cx = 175, cy = 160, R = 105;

    // Calculate score per lesson (0 - 100)
    const scores = {};
    lessons.forEach(b => {
      const bStat = stats.baiStats[b] || { total: 0, solved: 0, correct: 0 };
      if (bStat.solved === 0) {
        scores[b] = 0;
      } else {
        const acc = bStat.correct / bStat.solved;
        const cov = bStat.total > 0 ? (bStat.solved / bStat.total) : 0;
        scores[b] = Math.min(100, Math.round((0.7 * acc + 0.3 * cov) * 100));
      }
    });

    const angleStep = (2 * Math.PI) / n;
    const startAngle = -Math.PI / 2;

    // Concentric grid polygons (25%, 50%, 75%, 100%)
    const gridLevels = [0.25, 0.5, 0.75, 1.0];
    let gridSvg = '';
    gridLevels.forEach(lvl => {
      const pts = [];
      for (let i = 0; i < n; i++) {
        const angle = startAngle + i * angleStep;
        const x = cx + R * lvl * Math.cos(angle);
        const y = cy + R * lvl * Math.sin(angle);
        pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
      }
      gridSvg += `<polygon points="${pts.join(' ')}" fill="none" stroke="#e2e8f0" stroke-width="1.2" stroke-dasharray="${lvl === 1 ? 'none' : '3,3'}" />`;
    });

    // Radial spokes and labels
    let spokesSvg = '';
    let labelsSvg = '';
    const labelNames = {
      8: 'Bài 8: Gia tốc',
      9: 'Bài 9: Biến đổi đều',
      10: 'Bài 10: Rơi tự do',
      11: 'Bài 11: Đo g',
      12: 'Bài 12: Ném'
    };

    const userPoints = [];
    lessons.forEach((b, i) => {
      const angle = startAngle + i * angleStep;
      const cosA = Math.cos(angle);
      const sinA = Math.sin(angle);

      // Spoke line
      const outerX = cx + R * cosA;
      const outerY = cy + R * sinA;
      spokesSvg += `<line x1="${cx}" y1="${cy}" x2="${outerX.toFixed(1)}" y2="${outerY.toFixed(1)}" stroke="#cbd5e1" stroke-width="1.2" />`;

      // User score point
      const score = scores[b];
      const rUser = Math.max(8, R * (score / 100));
      const ux = cx + rUser * cosA;
      const uy = cy + rUser * sinA;
      userPoints.push(`${ux.toFixed(1)},${uy.toFixed(1)}`);

      // Label positioning
      const labelDist = R + 26;
      const lx = cx + labelDist * cosA;
      const ly = cy + labelDist * sinA;
      let textAnchor = 'middle';
      if (cosA > 0.3) textAnchor = 'start';
      else if (cosA < -0.3) textAnchor = 'end';

      labelsSvg += `
        <text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="${textAnchor}" dominant-baseline="central" class="text-[11px] font-bold fill-slate-700">
          ${labelNames[b]} <tspan fill="#4f46e5 font-black">(${score}%)</tspan>
        </text>
      `;
    });

    const userPoly = userPoints.join(' ');

    return `
      <svg viewBox="0 0 350 320" class="w-full max-w-[340px] mx-auto select-none">
        <defs>
          <linearGradient id="radarGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#6366f1" stop-opacity="0.45" />
            <stop offset="100%" stop-color="#a855f7" stop-opacity="0.3" />
          </linearGradient>
          <filter id="radarShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="2" stdDeviation="3" flood-color="#4f46e5" flood-opacity="0.3"/>
          </filter>
        </defs>

        <!-- Web grid -->
        ${gridSvg}
        <!-- Spokes -->
        ${spokesSvg}

        <!-- User mastery polygon -->
        <polygon points="${userPoly}" fill="url(#radarGrad)" stroke="#4f46e5" stroke-width="2.5" filter="url(#radarShadow)" />

        <!-- User data points -->
        ${userPoints.map(pt => `<circle cx="${pt.split(',')[0]}" cy="${pt.split(',')[1]}" r="4" fill="#4f46e5" stroke="#ffffff" stroke-width="2" />`).join('')}

        <!-- Labels -->
        ${labelsSvg}
      </svg>
    `;
  }

  // ================= VIEW 4: STATS & DATA MANAGEMENT =================
  function renderStatsView(container) {
    const stats = window.VL10_STORAGE.getOverallStats();

    // Identify weakest lesson
    const lessons = [8, 9, 10, 11, 12];
    let weakestLesson = 8;
    let lowestScore = 999;
    lessons.forEach(b => {
      const bStat = stats.baiStats[b] || { total: 0, solved: 0, correct: 0 };
      const score = bStat.solved > 0 ? (bStat.correct / bStat.solved) : 0;
      if (score < lowestScore) {
        lowestScore = score;
        weakestLesson = b;
      }
    });

    const lessonNames = {
      8: 'Bài 8: Chuyển động biến đổi. Gia tốc',
      9: 'Bài 9: Chuyển động thẳng biến đổi đều',
      10: 'Bài 10: Sự rơi tự do',
      11: 'Bài 11: Thực hành đo gia tốc rơi tự do',
      12: 'Bài 12: Chuyển động ném'
    };

    const simMap = {
      8: 's1',
      9: 's1',
      10: 's2',
      11: 's4',
      12: 's3'
    };

    container.innerHTML = `
      <div class="space-y-6">
        <!-- Overview Stats Cards -->
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div class="p-6 bg-white rounded-3xl border border-slate-200 shadow-xs">
            <span class="text-xs font-bold text-slate-500 uppercase">Tổng câu đã làm</span>
            <div class="text-3xl font-black text-indigo-700 mt-1">${stats.solvedCount} / ${stats.totalQuestions}</div>
            <div class="text-xs text-slate-500 mt-1">Đạt ${stats.progressPercent}% ngân hàng câu hỏi</div>
          </div>

          <div class="p-6 bg-white rounded-3xl border border-slate-200 shadow-xs">
            <span class="text-xs font-bold text-slate-500 uppercase">Tỉ lệ chính xác</span>
            <div class="text-3xl font-black text-emerald-600 mt-1">${stats.accuracy}%</div>
            <div class="text-xs text-slate-500 mt-1">${stats.correctCount} câu đúng trên ${stats.solvedCount} câu làm</div>
          </div>

          <div class="p-6 bg-white rounded-3xl border border-slate-200 shadow-xs">
            <span class="text-xs font-bold text-slate-500 uppercase">Sổ lỗi sai Leitner</span>
            <div class="text-3xl font-black text-amber-600 mt-1">${stats.leitnerSummary.total}</div>
            <div class="text-xs text-slate-500 mt-1">${stats.leitnerSummary.dueToday} câu cần ôn tập hôm nay</div>
          </div>
        </div>

        <!-- Radar Chart & Mastery Analysis Card -->
        <div class="p-6 sm:p-7 bg-white rounded-3xl border border-slate-200 shadow-xs space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <div>
              <h3 class="text-base font-bold text-slate-900 flex items-center gap-2">
                <i data-lucide="radar" class="w-5 h-5 text-indigo-600"></i>
                <span>Biểu Đồ Năng Lực Mạng Nhện 5 Bài Học (Radar Chart)</span>
              </h3>
              <p class="text-xs text-slate-500">Đánh giá đa chiều năng lực động học chất điểm theo thang điểm 100%</p>
            </div>
            <span class="px-3 py-1 rounded-full text-[11px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
              Động Học GDPT 2018
            </span>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <!-- Left: SVG Radar Chart -->
            <div class="flex items-center justify-center p-2 bg-slate-50/50 rounded-2xl border border-slate-100">
              ${generateRadarChartSvg(stats)}
            </div>

            <!-- Right: Insights & Weakness Recommendations -->
            <div class="space-y-4">
              <div class="p-4 rounded-2xl bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200">
                <span class="text-[11px] font-bold uppercase tracking-wider text-amber-900 block mb-1">
                  Khuyến nghị trọng tâm nâng điểm:
                </span>
                <div class="text-sm font-black text-amber-950">
                  ${lessonNames[weakestLesson]}
                </div>
                <p class="text-xs text-amber-900 mt-1 leading-relaxed">
                  ${stats.baiStats[weakestLesson]?.solved === 0 ? 'Bạn chưa làm câu hỏi nào thuộc bài học này! Hãy bắt đầu luyện tập ngay để cân bằng biểu đồ năng lực.' : `Bài học này đang có tỉ lệ chính xác thấp nhất (${Math.round(lowestScore * 100)}%). Hãy xem lại lý thuyết cốt lõi và thực hành mô phỏng để khắc phục các bẫy hiểu lầm.`}
                </p>
                <div class="mt-3 flex flex-wrap gap-2">
                  <button onclick="openSimulation('${simMap[weakestLesson]}')" class="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 active:scale-95 text-slate-950 text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-xs">
                    <i data-lucide="sparkles" class="w-3.5 h-3.5"></i>
                    <span>Mô phỏng Bài ${weakestLesson}</span>
                  </button>
                  <button onclick="openPracticeForLesson(${weakestLesson})" class="px-3 py-1.5 rounded-xl bg-white hover:bg-amber-100 text-amber-950 border border-amber-300 text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-xs">
                    <i data-lucide="crosshair" class="w-3.5 h-3.5"></i>
                    <span>Luyện tập Bài ${weakestLesson}</span>
                  </button>
                </div>
              </div>

              <!-- Spaced repetition tip -->
              <div class="p-4 rounded-2xl bg-indigo-50/70 border border-indigo-200 text-xs text-indigo-950 space-y-1">
                <div class="font-bold flex items-center gap-1.5 text-indigo-900">
                  <i data-lucide="brain" class="w-4 h-4 text-indigo-600"></i>
                  <span>Quy luật ghi nhớ sâu Leitner:</span>
                </div>
                <p class="text-indigo-800 leading-relaxed text-[11px]">
                  Ôn tập ngắt quãng 1–3–7 ngày giúp chuyển kiến thức từ trí nhớ ngắn hạn sang dài hạn. Ôn ngay khi câu hỏi chuyển sang màu vàng (đến hạn) để đạt hiệu suất cao nhất!
                </p>
              </div>
            </div>
          </div>
        </div>

        <!-- Breakdown by Lesson -->
        <div class="p-6 bg-white rounded-3xl border border-slate-200 shadow-xs space-y-4">
          <h3 class="text-base font-bold text-slate-900">Chi tiết Tiến độ Theo Từng Bài Học (8–12)</h3>
          <div class="space-y-3">
            ${[8, 9, 10, 11, 12].map(b => {
              const bStat = stats.baiStats[b] || { total: 0, solved: 0, correct: 0 };
              const pct = bStat.total > 0 ? Math.round((bStat.solved / bStat.total) * 100) : 0;
              return `
                <div>
                  <div class="flex justify-between text-xs font-bold mb-1">
                    <span class="text-slate-800">Bài ${b}: ${(window.PHYSICS_TAXONOMY.lessons[b] || {}).name || ''}</span>
                    <span class="text-indigo-600">${bStat.solved}/${bStat.total} (${pct}%) • Đúng: ${bStat.correct}</span>
                  </div>
                  <div class="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                    <div class="bg-indigo-600 h-full rounded-full transition-all" style="width: ${pct}%"></div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <!-- Backup & Restore Data Card -->
        <div class="p-6 bg-white rounded-3xl border border-slate-200 shadow-xs space-y-4">
          <h3 class="text-base font-bold text-slate-900">Sao Lưu & Khôi Phục Dữ Liệu Học Tập (JSON)</h3>
          <p class="text-xs text-slate-500">
            Dữ liệu của bạn được lưu an toàn trong trình duyệt (LocalStorage). Bạn có thể xuất ra file JSON để đồng bộ sang máy tính khác hoặc lưu làm hồ sơ học tập.
          </p>

          <div class="flex flex-wrap items-center gap-3 pt-2">
            <button onclick="window.VL10_STORAGE.exportBackup()" class="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition flex items-center gap-2 cursor-pointer shadow-xs">
              <i data-lucide="download" class="w-4 h-4"></i>
              <span>Xuất dữ liệu (.json)</span>
            </button>

            <label class="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition flex items-center gap-2 cursor-pointer shadow-xs">
              <i data-lucide="upload" class="w-4 h-4"></i>
              <span>Nhập dữ liệu</span>
              <input type="file" accept=".json" onchange="handleImportFile(event)" class="hidden" />
            </label>

            <button onclick="handleResetProgress()" class="px-4 py-2.5 border border-rose-300 text-rose-600 hover:bg-rose-50 rounded-xl text-xs font-bold transition flex items-center gap-2 cursor-pointer ml-auto">
              <i data-lucide="trash-2" class="w-4 h-4"></i>
              <span>Đặt lại tiến độ</span>
            </button>
          </div>
        </div>
      </div>
    `;
  }

  // Handle Import
  window.handleImportFile = function(e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function(evt) {
      const res = window.VL10_STORAGE.importBackup(evt.target.result);
      if (res.success) {
        alert(`Khôi phục thành công ${res.count} câu hỏi!`);
        renderHeaderStats();
        switchTab(AppState.currentTab);
      } else {
        alert('Lỗi khôi phục: ' + res.error);
      }
    };
    reader.readAsText(file);
  };

  window.handleResetProgress = function() {
    if (confirm('Bạn có chắc chắn muốn xóa toàn bộ lịch sử làm bài và sổ lỗi sai không? Hành động này không thể hoàn tác!')) {
      window.VL10_STORAGE.resetAll();
      renderHeaderStats();
      switchTab(AppState.currentTab);
      alert('Đã đặt lại tiến độ về ban đầu.');
    }
  };

  // Initialize App on DOM ready
  document.addEventListener('DOMContentLoaded', function() {
    renderHeaderStats();
    switchTab('roadmap');
    // v14: liên kết sâu từ Simulation Universe (hoc-tap.html#sim=s3) → mở đúng lab
    var deep = /[#&]sim=(s[1-7])\b/.exec(location.hash);
    if (deep && SIM_CONFIGS[deep[1]]) openSimulation(deep[1]);
    setTimeout(() => renderMath(document.body), 100);
    setTimeout(() => renderMath(document.body), 500);
  });

  window.addEventListener('edustudio:cloud-synced', function() {
    renderHeaderStats();
    switchTab(AppState.currentTab || 'roadmap');
    renderMath(document.body);
  });

  window.addEventListener('edustudio:auth-changed', function() {
    renderHeaderStats();
    switchTab(AppState.currentTab || 'roadmap');
    renderMath(document.body);
  });

  window.addEventListener('load', function() {
    renderMath(document.body);
  });

})();
