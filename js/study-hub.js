/**
 * EduStudio 10 — Study Hub Module
 * Features: Theme (Light/Dark), Study Streak & Dashboard Snapshot,
 * Question Flagging & Interactive Review Notebook (Sổ Ôn Tập),
 * Quick Sprint Quiz (Luyện Nhanh 10 Câu), and Formula/Grammar Handbook (Sổ Công Thức).
 */
(function () {
  'use strict';

  const LS_THEME = 'omr_theme';
  const LS_NOTEBOOK = 'omr_review_notebook';
  const LS_DAYS = 'omr_study_days';
  const LS_SPRINT_BEST = 'omr_sprint_best';
  const LS_FLAGS = 'omr_exam_flags';

  function todayKey() {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderMathIn(el) {
    if (!el) return;
    if (typeof window.renderMathInElement === 'function') {
      try {
        window.renderMathInElement(el, {
          delimiters: [
            { left: '$$', right: '$$', display: true },
            { left: '$', right: '$', display: false },
            { left: '\\(', right: '\\)', display: false },
            { left: '\\[', right: '\\]', display: true }
          ],
          ignoredTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code'],
          throwOnError: false
        });
      } catch (e) {}
    }
  }

  function notifyCloudSync() {
    if (window.CloudAuth && typeof window.CloudAuth.scheduleSync === 'function') {
      window.CloudAuth.scheduleSync();
    }
  }

  function ensureMemberAccess(gateKey, label) {
    if (window.CloudAuth && typeof window.CloudAuth.checkGate === 'function') {
      return window.CloudAuth.checkGate(gateKey, label);
    }
    return true;
  }

  // ==========================================================
  // 1. THEME (LIGHT / DARK)
  // ==========================================================
  function applyTheme(theme) {
    const t = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', t);
    try { localStorage.setItem(LS_THEME, t); } catch (e) {}
    notifyCloudSync();
    ['themeToggleBtn', 'examThemeToggleBtn', 'settingsThemeLabel'].forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      if (id === 'settingsThemeLabel') {
        el.innerText = t === 'dark' ? 'Chế độ Tối (Dark)' : 'Chế độ Sáng (Light)';
      } else {
        el.innerHTML = t === 'dark'
          ? '<i data-lucide="sun" class="w-4 h-4 text-amber-400"></i>'
          : '<i data-lucide="moon" class="w-4 h-4 text-slate-600"></i>';
        el.title = t === 'dark' ? 'Chuyển sang Giao diện Sáng' : 'Chuyển sang Giao diện Tối';
      }
    });
    if (window.lucide) window.lucide.createIcons();
  }

  function toggleTheme() {
    const cur = document.documentElement.getAttribute('data-theme') || 'light';
    applyTheme(cur === 'dark' ? 'light' : 'dark');
  }

  // ==========================================================
  // 2. STUDY STREAK & ANALYTICS DASHBOARD
  // ==========================================================
  function getStudyDays() {
    try { return JSON.parse(localStorage.getItem(LS_DAYS) || '[]'); } catch (e) { return []; }
  }

  function recordStudyActivity() {
    try {
      const days = getStudyDays();
      const today = todayKey();
      if (!days.includes(today)) {
        days.unshift(today);
        localStorage.setItem(LS_DAYS, JSON.stringify(days.slice(0, 90)));
      }
      refreshLobbySnapshot();
      notifyCloudSync();
    } catch (e) {}
  }

  function computeStreak(days) {
    if (!days || !days.length) return 0;
    const set = new Set(days);
    const d = new Date();
    let streak = 0;
    // Allow today or yesterday as anchor
    const keyToday = todayKey();
    if (!set.has(keyToday)) d.setDate(d.getDate() - 1);
    while (true) {
      const k = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
      if (!set.has(k)) break;
      streak++;
      d.setDate(d.getDate() - 1);
    }
    return streak;
  }

  function getHistory() {
    try { return JSON.parse(localStorage.getItem('omr_exam_history') || '[]'); } catch (e) { return []; }
  }

  function getExamBestMap() {
    const hist = getHistory();
    const map = {};
    hist.forEach(h => {
      if (!h || !h.code) return;
      const sc = Number(h.score || 0);
      if (map[h.code] === undefined || sc > map[h.code]) {
        map[h.code] = sc;
      }
    });
    return map;
  }

  function refreshLobbySnapshot() {
    const hist = getHistory();
    const nb = getNotebook();
    const streak = computeStreak(getStudyDays());

    let profile = {};
    try { profile = JSON.parse(localStorage.getItem('omr_student_profile') || '{}'); } catch (e) {}
    const ov = (window.SiteAdmin && typeof window.SiteAdmin.getMyOverride === 'function')
      ? window.SiteAdmin.getMyOverride()
      : null;
    const dispName = (ov && ov.forcedName) || profile.name || 'Học sinh Lớp 10';
    const dispClass = (ov && ov.forcedClass) || profile.className || '';
    const welcomeEl = document.getElementById('lobbyWelcomeName');
    if (welcomeEl) welcomeEl.textContent = dispName;

    const classEl = document.getElementById('lobbyWelcomeClass');
    if (classEl) classEl.textContent = dispClass ? `Lớp ${dispClass}` : 'Chưa đặt lớp';

    const examsEl = document.getElementById('lobbyStatExams');
    if (examsEl) examsEl.textContent = String(hist.length);

    const avg = hist.length ? (hist.reduce((s, x) => s + Number(x.score || 0), 0) / hist.length) : 0;
    const avgEl = document.getElementById('lobbyStatAvg');
    if (avgEl) avgEl.textContent = hist.length ? avg.toFixed(1) + 'đ' : '--';

    const best = hist.length ? Math.max.apply(null, hist.map(x => Number(x.score || 0))) : 0;
    const bestEl = document.getElementById('lobbyStatBest');
    if (bestEl) bestEl.textContent = hist.length ? best.toFixed(2) + 'đ' : '--';

    const streakEl = document.getElementById('lobbyStatStreak');
    if (streakEl) streakEl.textContent = streak + ' ngày';

    ['lobbyReviewCountBadge', 'headerReviewCountBadge'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.textContent = String(nb.length);
    });

    const recentBox = document.getElementById('lobbyRecentList');
    if (recentBox) {
      if (!hist.length) {
        recentBox.innerHTML = '<div class="text-xs text-slate-400 italic py-2">Chưa có bài thi nào. Chọn một mã đề hoặc thử Luyện nhanh 10 câu ngay!</div>';
      } else {
        recentBox.innerHTML = hist.slice(0, 3).map(item => `
          <div class="flex items-center justify-between py-2 border-b border-slate-100 last:border-0 text-xs">
            <div class="min-w-0 pr-2">
              <div class="font-bold text-slate-800 truncate">${esc(item.subject || 'Toán')} • Mã ${esc(item.code)}</div>
              <div class="text-[10px] text-slate-400">${esc(item.date || '')}</div>
            </div>
            <span class="px-2 py-0.5 rounded-lg font-mono font-extrabold text-xs shrink-0 ${Number(item.score) >= 8 ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : (Number(item.score) >= 5 ? 'bg-blue-50 text-blue-700 border border-blue-200' : 'bg-rose-50 text-rose-700 border border-rose-200')}">
              ${Number(item.score || 0).toFixed(2)}đ
            </span>
          </div>
        `).join('');
      }
    }
  }

  // ==========================================================
  // 3. QUESTION FLAGGING & REVIEW NOTEBOOK
  // ==========================================================
  function getNotebook() {
    try { return JSON.parse(localStorage.getItem(LS_NOTEBOOK) || '[]'); } catch (e) { return []; }
  }

  function saveNotebook(list) {
    try {
      localStorage.setItem(LS_NOTEBOOK, JSON.stringify(list.slice(0, 200)));
      refreshLobbySnapshot();
      notifyCloudSync();
    } catch (e) {}
  }

  function getExamFlags() {
    try { return JSON.parse(localStorage.getItem(LS_FLAGS) || '{}'); } catch (e) { return {}; }
  }

  function saveExamFlags(flags) {
    try {
      localStorage.setItem(LS_FLAGS, JSON.stringify(flags));
      notifyCloudSync();
    } catch (e) {}
  }

  function isFlagged(key) {
    const flags = getExamFlags();
    return !!flags[key];
  }

  function toggleFlag(key, payload) {
    const flags = getExamFlags();
    const nextState = !flags[key];
    if (nextState) flags[key] = true;
    else delete flags[key];
    saveExamFlags(flags);

    if (payload) {
      const nb = getNotebook();
      const idx = nb.findIndex(item => item.key === key);
      if (nextState) {
        if (idx >= 0) {
          nb[idx].flagged = true;
        } else {
          nb.unshift(Object.assign({}, payload, { key, flagged: true, addedAt: new Date().toLocaleDateString('vi-VN') }));
        }
      } else if (idx >= 0) {
        nb[idx].flagged = false;
        if (!nb[idx].wrongCount) nb.splice(idx, 1);
      }
      saveNotebook(nb);
    }
    return nextState;
  }

  function addWrongQuestions(items) {
    if (!items || !items.length) return 0;
    const nb = getNotebook();
    let added = 0;
    items.forEach(it => {
      const idx = nb.findIndex(x => x.key === it.key);
      if (idx >= 0) {
        nb[idx].wrongCount = (nb[idx].wrongCount || 0) + 1;
        nb[idx].addedAt = new Date().toLocaleDateString('vi-VN');
      } else {
        nb.unshift(Object.assign({}, it, { wrongCount: 1, addedAt: new Date().toLocaleDateString('vi-VN') }));
        added++;
      }
    });
    saveNotebook(nb);
    return items.length;
  }

  let nbFilter = 'all';
  let nbQuizState = null;

  function openReviewModal(filter) {
    if (!ensureMemberAccess('studyTools', 'Sổ Ôn Tập câu sai & đánh dấu')) return;
    const modal = document.getElementById('studyNotebookModal');
    if (!modal) return;
    if (filter) nbFilter = filter;
    nbQuizState = null;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    renderNotebook();
    if (window.lucide) window.lucide.createIcons({ root: modal });
  }

  function closeReviewModal() {
    const modal = document.getElementById('studyNotebookModal');
    if (!modal) return;
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }

  function getFilteredNotebook() {
    const all = getNotebook();
    if (nbFilter === 'flagged') return all.filter(x => x.flagged);
    if (nbFilter === 'math' || nbFilter === 'physics' || nbFilter === 'english') {
      return all.filter(x => x.subject === nbFilter);
    }
    if (nbFilter === 'due' && window.LearningPlus) return all.filter(x => window.LearningPlus.isDue(x.key));
    return all;
  }

  function renderNotebook() {
    const body = document.getElementById('studyNotebookBody');
    if (!body) return;
    const items = getFilteredNotebook();
    const totalCount = getNotebook().length;

    const filterBtns = [
      ['all', `Tất cả (${totalCount})`],
      ['flagged', '🚩 Đánh dấu'],
      ['math', '📐 Toán'],
      ['physics', '⚡ Vật Lí'],
      ['english', '🇬🇧 Anh']
    ].concat(window.LearningPlus ? [['due', `⏰ Đến hạn ôn (${window.LearningPlus.dueCount(getNotebook())})`]] : []).map(([k, lbl]) => `
      <button type="button" onclick="window.StudyHub.setNotebookFilter('${k}')"
              class="px-2.5 py-1 rounded-lg text-xs font-bold border transition cursor-pointer ${nbFilter === k ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'}">
        ${lbl}
      </button>
    `).join('');

    const quizCandidates = items.filter(x => Array.isArray(x.options) && x.options.length > 0 && x.answer);

    if (nbQuizState) {
      const q = nbQuizState.list[nbQuizState.idx];
      if (!q) { nbQuizState = null; renderNotebook(); return; }
      const picked = nbQuizState.picked;
      body.innerHTML = `
        <div class="space-y-4">
          <div class="flex items-center justify-between text-xs border-b border-slate-200 pb-2">
            <span class="font-extrabold text-indigo-700">🎯 ÔN TẬP TƯƠNG TÁC • Câu ${nbQuizState.idx + 1}/${nbQuizState.list.length}</span>
            <button type="button" onclick="window.StudyHub.exitNotebookQuiz()" class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold cursor-pointer">← Quay lại danh sách</button>
          </div>
          <div class="p-4 rounded-2xl border border-slate-200 bg-slate-50/70 space-y-3">
            <div class="flex items-center justify-between text-[11px] font-bold text-slate-500">
              <span class="flex flex-wrap items-center gap-1.5">${esc(q.subjectLabel || 'Câu hỏi')} • Mã đề ${esc(q.examCode)} (Câu ${esc(q.qid)}) ${q.libraryId ? `<span class="px-1.5 py-0.5 rounded bg-slate-900 text-white font-mono text-[10px] font-extrabold">#${esc(q.libraryId)}</span>` : ''}</span>
              ${q.flagged ? '<span class="text-amber-600">🚩 Đã đánh dấu</span>' : ''}
            </div>
            <div class="text-sm font-medium text-slate-800 leading-relaxed">${typeof window.formatEnglishQuestion === 'function' && q.subject === 'english' ? window.formatEnglishQuestion(q.question) : q.question}</div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
              ${q.options.map((opt, idx) => {
                const ltr = ['A', 'B', 'C', 'D'][idx];
                let cls = 'bg-white border-slate-200 hover:border-indigo-400 text-slate-800';
                if (picked) {
                  if (ltr === q.answer) cls = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-bold ring-1 ring-emerald-300';
                  else if (ltr === picked) cls = 'bg-rose-50 border-rose-400 text-rose-800 line-through';
                }
                return `
                  <button type="button" ${picked ? 'disabled' : ''} onclick="window.StudyHub.pickNotebookQuiz('${ltr}')"
                          class="text-left p-3 rounded-xl border text-xs flex items-center gap-2.5 transition cursor-pointer ${cls}">
                    <span class="w-6 h-6 rounded-md bg-slate-100 font-mono font-bold flex items-center justify-center shrink-0">${ltr}</span>
                    <span>${String(opt).replace(/^[A-D]\.\s*/, '')}</span>
                  </button>
                `;
              }).join('')}
            </div>
            ${picked ? `
              <div class="p-3 rounded-xl bg-amber-50 border-l-4 border-amber-400 text-xs text-slate-700 leading-relaxed">
                <div class="font-bold text-amber-900 mb-1">${picked === q.answer ? '✅ Chính xác!' : `❌ Chưa đúng (Đáp án: ${esc(q.answer)})`}</div>
                <div>${q.solution || 'Không có giải thích thêm.'}</div>
                ${q.libraryId ? `<div class="mt-2"><a href="solution-library.html?id=${encodeURIComponent(q.libraryId)}" target="_blank" rel="noopener" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-[11px] font-bold">📚 Xem lời giải chi tiết + Vẽ hình #${esc(q.libraryId)} →</a></div>` : ''}
              </div>
              <div class="flex flex-wrap items-center justify-between gap-2 pt-1">
                <button type="button" onclick="window.StudyHub.markNotebookMastered('${esc(q.key)}', true)"
                        class="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer">
                  ✓ Đã thuộc — Xoá khỏi sổ
                </button>
                <button type="button" onclick="window.StudyHub.nextNotebookQuiz()"
                        class="px-4 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold cursor-pointer">
                  ${nbQuizState.idx + 1 < nbQuizState.list.length ? 'Câu tiếp theo →' : 'Hoàn thành ✓'}
                </button>
              </div>
            ` : ''}
          </div>
        </div>
      `;
      renderMathIn(body);
      return;
    }

    body.innerHTML = `
      <div class="space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex flex-wrap gap-1.5">${filterBtns}</div>
          ${quizCandidates.length > 0 ? `
            <button type="button" onclick="window.StudyHub.startNotebookQuiz()"
                    class="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 text-white text-xs font-bold shadow-sm cursor-pointer">
              ▶ Tự kiểm tra (${quizCandidates.length} câu)
            </button>
          ` : ''}
        </div>
        <div id="lpNotebookTop"></div>
        ${items.length === 0 ? `
          <div class="p-10 text-center text-slate-400 text-xs space-y-2 border border-dashed border-slate-200 rounded-2xl">
            <div class="text-3xl">📒</div>
            <div class="font-bold text-slate-600">Chưa có câu hỏi nào trong mục này</div>
            <p>Khi làm bài, hãy bấm nút <b>🚩 Đánh dấu</b> ở góc câu hỏi hoặc lưu câu làm sai sau khi nộp bài để ôn tập lại tại đây.</p>
          </div>
        ` : `
          <div class="space-y-2.5 max-h-[55vh] overflow-y-auto pr-1">
            ${items.map(it => `
              <div class="p-3.5 rounded-2xl border border-slate-200 bg-white space-y-2 text-xs">
                <div class="flex items-center justify-between gap-2">
                  <div class="flex flex-wrap items-center gap-1.5">
                    <span class="px-2 py-0.5 rounded-md font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">${esc(it.subjectLabel || 'Câu hỏi')}</span>
                    <span class="font-mono font-bold text-slate-600">Mã ${esc(it.examCode)} • Câu ${esc(it.qid)}</span>
                    ${it.libraryId ? `<a href="solution-library.html?id=${encodeURIComponent(it.libraryId)}" target="_blank" rel="noopener" class="px-1.5 py-0.5 rounded bg-slate-900 text-white font-mono text-[10px] font-extrabold hover:bg-blue-700" title="Mở lời giải chi tiết + vẽ hình">#${esc(it.libraryId)}</a>` : ''}
                    ${it.flagged ? '<span class="px-1.5 py-0.5 rounded bg-amber-50 text-amber-700 border border-amber-200 font-bold">🚩 Đánh dấu</span>' : ''}
                    ${it.wrongCount ? `<span class="px-1.5 py-0.5 rounded bg-rose-50 text-rose-700 border border-rose-200 font-bold">Sai ${it.wrongCount} lần</span>` : ''}
                  </div>
                  <button type="button" onclick="window.StudyHub.removeNotebookItem('${esc(it.key)}')"
                          class="px-2 py-1 rounded-lg bg-slate-100 hover:bg-rose-50 hover:text-rose-700 text-slate-500 font-semibold cursor-pointer" title="Xoá khỏi sổ">
                    ✓ Đã thuộc
                  </button>
                </div>
                <div class="text-slate-800 text-[13px] leading-relaxed">${typeof window.formatEnglishQuestion === 'function' && it.subject === 'english' ? window.formatEnglishQuestion(it.question) : it.question}</div>
                <div class="p-2.5 rounded-xl bg-emerald-50/70 border border-emerald-200 text-emerald-950">
                  <b>Đáp án: ${esc(it.answer || '')}</b>${it.solution ? ` — <span class="text-slate-700">${it.solution}</span>` : ''}
                </div>
                <div class="lp-slot" data-lp-key="${esc(it.key)}"></div>
              </div>
            `).join('')}
          </div>
        `}
      </div>
    `;
    renderMathIn(body);
    if (window.LearningPlus) window.LearningPlus.decorate(body, getNotebook());
  }

  function removeNotebookItem(key) {
    const flags = getExamFlags();
    if (flags[key]) { delete flags[key]; saveExamFlags(flags); }
    const nb = getNotebook().filter(x => x.key !== key);
    saveNotebook(nb);
    renderNotebook();
  }

  // ==========================================================
  // 4. QUICK SPRINT QUIZ (LUYỆN NHANH 10 CÂU)
  // ==========================================================
  let sprintState = null;
  let sprintTimerId = null;

  function openQuickSprint(subject = 'all') {
    if (!ensureMemberAccess('studyTools', 'Luyện Nhanh 10 Câu')) return;
    const modal = document.getElementById('quickSprintModal');
    if (!modal) return;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    startSprint(subject);
  }

  function closeQuickSprint() {
    if (sprintTimerId) { clearInterval(sprintTimerId); sprintTimerId = null; }
    const modal = document.getElementById('quickSprintModal');
    if (!modal) return;
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }

  function gatherSprintPool(subject) {
    const pool = [];
    const pushExamList = (exams, subjKey, subjName) => {
      (exams || []).forEach(ex => {
        if (!ex || ex.isPrivate || ex.code === '2999') return;
        (ex.part1 || []).forEach(q => {
          if (q && Array.isArray(q.options) && q.options.length === 4 && q.answer) {
            // Skip reading questions 32..40 requiring huge passage context in sprint mode
            if (subjKey === 'english' && Number(q.id) >= 31) return;
            pool.push({
              key: `${ex.code}_p1_${q.id}`,
              subject: subjKey,
              subjectLabel: subjName,
              examCode: ex.code,
              qid: q.id,
              libraryId: q.libraryId || '',
              question: q.question,
              options: q.options,
              answer: q.answer,
              solution: q.solution || ''
            });
          }
        });
      });
    };
    if (subject === 'all' || subject === 'math') pushExamList(window.EXAM_DATA, 'math', 'Toán 10');
    if (subject === 'all' || subject === 'physics') pushExamList(window.PHYSICS_EXAM_DATA, 'physics', 'Vật Lí 10');
    if (subject === 'all' || subject === 'english') pushExamList(window.ENGLISH_EXAM_DATA, 'english', 'Tiếng Anh 10');
    return pool;
  }

  function startSprint(subject) {
    if (sprintTimerId) { clearInterval(sprintTimerId); sprintTimerId = null; }
    const pool = gatherSprintPool(subject);
    // Fisher-Yates partial shuffle up to 10 items
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = pool[i]; pool[i] = pool[j]; pool[j] = tmp;
    }
    const items = pool.slice(0, Math.min(10, pool.length));
    sprintState = {
      subject,
      items,
      idx: 0,
      picked: null,
      correct: 0,
      combo: 0,
      maxCombo: 0,
      wrongItems: [],
      elapsed: 0,
      done: false
    };
    const initTimer = document.getElementById('sprintTimerLabel');
    if (initTimer) initTimer.textContent = '00:00';
    sprintTimerId = setInterval(() => {
      if (!sprintState || sprintState.done) return;
      sprintState.elapsed++;
      const tEl = document.getElementById('sprintTimerLabel');
      if (tEl) {
        const m = Math.floor(sprintState.elapsed / 60);
        const s = sprintState.elapsed % 60;
        tEl.textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
      }
    }, 1000);
    renderSprint();
  }

  function pickSprintOption(letter) {
    if (!sprintState || sprintState.picked || sprintState.done) return;
    const q = sprintState.items[sprintState.idx];
    sprintState.picked = letter;
    if (letter === q.answer) {
      sprintState.correct++;
      sprintState.combo++;
      if (sprintState.combo > sprintState.maxCombo) sprintState.maxCombo = sprintState.combo;
    } else {
      sprintState.combo = 0;
      sprintState.wrongItems.push(q);
    }
    renderSprint();
  }

  function nextSprintQuestion() {
    if (!sprintState) return;
    if (sprintState.idx + 1 >= sprintState.items.length) {
      sprintState.done = true;
      if (sprintTimerId) { clearInterval(sprintTimerId); sprintTimerId = null; }
      const best = Number(localStorage.getItem(LS_SPRINT_BEST) || '0');
      if (sprintState.correct > best) {
        try { localStorage.setItem(LS_SPRINT_BEST, String(sprintState.correct)); } catch (e) {}
      }
      recordStudyActivity();
    } else {
      sprintState.idx++;
      sprintState.picked = null;
    }
    renderSprint();
  }

  function renderSprint() {
    const body = document.getElementById('quickSprintBody');
    if (!body || !sprintState) return;

    const tabs = [
      ['all', 'Tổng hợp'],
      ['math', '📐 Toán 10'],
      ['physics', '⚡ Vật Lí 10'],
      ['english', '🇬🇧 Tiếng Anh 10']
    ].map(([k, l]) => `
      <button type="button" onclick="window.StudyHub.openQuickSprint('${k}')"
              class="px-2.5 py-1 rounded-lg text-xs font-bold border transition cursor-pointer ${sprintState.subject === k ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'}">
        ${l}
      </button>
    `).join('');

    if (!sprintState.items.length) {
      body.innerHTML = `<div class="space-y-3"><div class="flex flex-wrap gap-1.5">${tabs}</div><div class="p-8 text-center text-slate-500 text-sm">Chưa có ngân hàng câu hỏi cho môn này.</div></div>`;
      return;
    }

    if (sprintState.done) {
      const m = Math.floor(sprintState.elapsed / 60), s = sprintState.elapsed % 60;
      const pct = Math.round((sprintState.correct / sprintState.items.length) * 100);
      body.innerHTML = `
        <div class="space-y-4 text-center py-3">
          <div class="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-500 text-white flex items-center justify-center text-3xl shadow-lg">🎯</div>
          <div>
            <h4 class="text-xl font-black text-slate-900">HOÀN THÀNH LUYỆN NHANH!</h4>
            <p class="text-xs text-slate-500 mt-1">Thời gian: <b class="font-mono">${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}</b> • Chuỗi đúng dài nhất: <b class="text-amber-600">🔥 ${sprintState.maxCombo}</b></p>
          </div>
          <div class="grid grid-cols-3 gap-2.5 max-w-md mx-auto">
            <div class="p-3 rounded-2xl bg-emerald-50 border border-emerald-200">
              <div class="text-xl font-black font-mono text-emerald-700">${sprintState.correct}/${sprintState.items.length}</div>
              <div class="text-[10px] font-bold text-emerald-800 uppercase">Số câu đúng</div>
            </div>
            <div class="p-3 rounded-2xl bg-blue-50 border border-blue-200">
              <div class="text-xl font-black font-mono text-blue-700">${pct}%</div>
              <div class="text-[10px] font-bold text-blue-800 uppercase">Chính xác</div>
            </div>
            <div class="p-3 rounded-2xl bg-amber-50 border border-amber-200">
              <div class="text-xl font-black font-mono text-amber-700">${Math.max(sprintState.correct, Number(localStorage.getItem(LS_SPRINT_BEST) || '0'))}/10</div>
              <div class="text-[10px] font-bold text-amber-800 uppercase">Kỷ lục cá nhân</div>
            </div>
          </div>
          <div class="flex flex-wrap items-center justify-center gap-2 pt-2">
            ${sprintState.wrongItems.length ? `
              <button type="button" id="sprintSaveWrongBtn" onclick="const c=window.StudyHub.addWrongQuestions(window.StudyHub._getSprintWrong()); this.disabled=true; this.textContent='✓ Đã lưu '+c+' câu vào Sổ Ôn Tập';"
                      class="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold cursor-pointer">
                📒 Lưu ${sprintState.wrongItems.length} câu sai vào Sổ Ôn Tập
              </button>
            ` : ''}
            <button type="button" onclick="window.StudyHub.openQuickSprint('${esc(sprintState.subject)}')"
                    class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold cursor-pointer">
              ↻ Làm bộ 10 câu mới
            </button>
          </div>
        </div>
      `;
      return;
    }

    const q = sprintState.items[sprintState.idx];
    const picked = sprintState.picked;
    body.innerHTML = `
      <div class="space-y-3.5">
        <div class="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-200">
          <div class="flex flex-wrap gap-1.5">${tabs}</div>
          <div class="flex items-center gap-2 text-xs font-mono font-bold">
            <span class="px-2 py-0.5 rounded-lg bg-slate-100 text-slate-700">Câu ${sprintState.idx + 1}/${sprintState.items.length}</span>
            <span class="px-2 py-0.5 rounded-lg bg-amber-50 text-amber-700 border border-amber-200">🔥 x${sprintState.combo}</span>
          </div>
        </div>

        <div class="p-4 rounded-2xl border border-slate-200 bg-slate-50/70 space-y-3">
          <div class="flex items-center justify-between text-[11px] font-bold text-slate-500">
            <span class="flex flex-wrap items-center gap-1.5">${esc(q.subjectLabel)} • Mã đề ${esc(q.examCode)} (Câu ${esc(q.qid)}) ${q.libraryId ? `<span class="px-1.5 py-0.5 rounded bg-slate-900 text-white font-mono text-[10px] font-extrabold">#${esc(q.libraryId)}</span>` : ''}</span>
            <span>Đúng: <b class="text-emerald-600">${sprintState.correct}</b></span>
          </div>
          <div class="text-sm font-medium text-slate-900 leading-relaxed">${typeof window.formatEnglishQuestion === 'function' && q.subject === 'english' ? window.formatEnglishQuestion(q.question) : q.question}</div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
            ${q.options.map((opt, idx) => {
              const ltr = ['A', 'B', 'C', 'D'][idx];
              let cls = 'bg-white border-slate-200 hover:border-indigo-400 text-slate-800';
              if (picked) {
                if (ltr === q.answer) cls = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-bold ring-1 ring-emerald-300';
                else if (ltr === picked) cls = 'bg-rose-50 border-rose-400 text-rose-800 line-through';
              }
              return `
                <button type="button" ${picked ? 'disabled' : ''} onclick="window.StudyHub.pickSprintOption('${ltr}')"
                        class="text-left p-3 rounded-xl border text-xs flex items-center gap-2.5 transition cursor-pointer ${cls}">
                  <span class="w-6 h-6 rounded-md bg-slate-100 font-mono font-bold flex items-center justify-center shrink-0">${ltr}</span>
                  <span>${String(opt).replace(/^[A-D]\.\s*/, '')}</span>
                </button>
              `;
            }).join('')}
          </div>
          ${picked ? `
            <div class="p-3 rounded-xl bg-amber-50 border-l-4 border-amber-400 text-xs text-slate-700 leading-relaxed">
              <div class="font-bold text-amber-900 mb-1">${picked === q.answer ? '✅ Chính xác! Tuyệt vời!' : `❌ Chưa đúng • Đáp án đúng: ${esc(q.answer)}`}</div>
              <div>${q.solution || ''}</div>
              ${q.libraryId ? `<div class="mt-2"><a href="solution-library.html?id=${encodeURIComponent(q.libraryId)}" target="_blank" rel="noopener" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-[11px] font-bold">📚 Xem lời giải chi tiết + Vẽ hình #${esc(q.libraryId)} →</a></div>` : ''}
            </div>
            <div class="flex justify-end">
              <button type="button" onclick="window.StudyHub.nextSprintQuestion()"
                      class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold cursor-pointer shadow-sm">
                ${sprintState.idx + 1 < sprintState.items.length ? 'Câu tiếp theo →' : 'Xem tổng kết →'}
              </button>
            </div>
          ` : ''}
        </div>
      </div>
    `;
    renderMathIn(body);
  }

  // ==========================================================
  // 5. FORMULA & GRAMMAR HANDBOOK (SỔ TAY CÔNG THỨC 10)
  // ==========================================================
  const HANDBOOK_DATA = {
    math: [
      { title: 'Tam thức bậc hai $f(x) = ax^2+bx+c$', items: ['$\\Delta = b^2 - 4ac$. Nếu $\\Delta < 0$: $f(x)$ luôn cùng dấu với $a$ với mọi $x \\in \\mathbb{R}$.', 'Đỉnh parabol: $I\\left(-\\dfrac{b}{2a}; -\\dfrac{\\Delta}{4a}\\right)$, trục đối xứng $x = -\\dfrac{b}{2a}$.', 'Định lí Vi-ét: $x_1 + x_2 = -\\dfrac{b}{a}$, $x_1 x_2 = \\dfrac{c}{a}$.'] },
      { title: 'Hệ thức lượng trong tam giác $ABC$', items: ['Định lí Côsin: $a^2 = b^2 + c^2 - 2bc\\cos A$.', 'Định lí Sin: $\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C} = 2R$.', 'Diện tích: $S = \\dfrac{1}{2}ab\\sin C = \\sqrt{p(p-a)(p-b)(p-c)}$ với $p = \\dfrac{a+b+c}{2}$.'] },
      { title: 'Vectơ & Toạ độ Oxy', items: ['Tích vô hướng: $\\vec{u}\\cdot\\vec{v} = x_1x_2 + y_1y_2 = |\\vec{u}||\\vec{v}|\\cos(\\vec{u},\\vec{v})$.', 'Vuông góc: $\\vec{u} \\perp \\vec{v} \\Leftrightarrow x_1x_2 + y_1y_2 = 0$.', 'Độ dài đoạn thẳng: $AB = \\sqrt{(x_B-x_A)^2 + (y_B-y_A)^2}$. Trung điểm: $M\\left(\\dfrac{x_A+x_B}{2}; \\dfrac{y_A+y_B}{2}\\right)$.'] },
      { title: 'Tổ hợp & Xác suất', items: ['Hoán vị: $P_n = n!$. Chỉnh hợp: $A_n^k = \\dfrac{n!}{(n-k)!}$. Tổ hợp: $C_n^k = \\dfrac{n!}{k!(n-k)!}$.', 'Xác suất biến cố $A$: $P(A) = \\dfrac{n(A)}{n(\\Omega)}$, biến cố đối: $P(\\overline{A}) = 1 - P(A)$.'] }
    ],
    physics: [
      { title: 'Chuyển động thẳng biến đổi đều', items: ['Gia tốc: $a = \\dfrac{v - v_0}{t}$ ($\\text{m/s}^2$).', 'Vận tốc tức thời: $v = v_0 + at$.', 'Độ dịch chuyển / Quãng đường: $d = v_0 t + \\dfrac{1}{2}at^2$.', 'Công thức độc lập thời gian: $v^2 - v_0^2 = 2ad$.'] },
      { title: 'Sự rơi tự do ($v_0 = 0, a = g$)', items: ['Vận tốc sau thời gian $t$: $v = gt$.', 'Quãng đường rơi: $h = \\dfrac{1}{2}gt^2 \\Rightarrow t = \\sqrt{\\dfrac{2h}{g}}$, $v = \\sqrt{2gh}$.'] },
      { title: 'Chuyển động ném ngang từ độ cao $h$', items: ['Thời gian rơi: $t = \\sqrt{\\dfrac{2h}{g}}$ (chỉ phụ thuộc độ cao $h$).', 'Tầm bay xa: $L = v_0 t = v_0\\sqrt{\\dfrac{2h}{g}}$.', 'Vận tốc chạm đất: $v = \\sqrt{v_0^2 + (gt)^2}$.'] },
      { title: 'Sai số phép đo vật lí', items: ['Giá trị trung bình: $\\bar{A} = \\dfrac{A_1 + A_2 + \\dots + A_n}{n}$.', 'Sai số ngẫu nhiên tuyệt đối trung bình: $\\overline{\\Delta A} = \\dfrac{|\\bar{A}-A_1| + \\dots + |\\bar{A}-A_n|}{n}$.', 'Sai số tuyệt đối: $\\Delta A = \\overline{\\Delta A} + \\Delta A_{dc}$. Sai số tỉ đối: $\\delta A = \\dfrac{\\Delta A}{\\bar{A}}\\cdot 100\\%$.'] }
    ],
    english: [
      { title: 'Past Simple vs Past Continuous (When / While)', items: ['Hành động đang diễn ra (<b>Past Continuous</b>: <i>was/were + V-ing</i>) thì có hành động khác xen vào (<b>Past Simple</b>: <i>V2/ed</i>).', 'Hai hành động song song đồng thời: <i>While + S + was/were V-ing, S + was/were V-ing</i>.'] },
      { title: 'Tính từ đuôi -ing và -ed (Unit 4)', items: ['<b>-ing</b> (<i>interesting, exciting, tiring</i>): miêu tả bản chất sự vật/sự việc gây ra cảm xúc.', '<b>-ed</b> (<i>interested, excited, tired</i>): miêu tả cảm giác của con người khi bị tác động.'] },
      { title: 'Present Perfect & Gerund / To-infinitive (Unit 5)', items: ['<b>Present Perfect</b> (<i>have/has + V3/ed</i>): kinh nghiệm, hành động bắt đầu ở quá khứ còn liên quan hiện tại (<i>since, for, already, yet, ever</i>).', 'Động từ dùng <b>V-ing</b>: <i>enjoy, avoid, suggest, spend time + V-ing</i>. Dùng <b>to-V</b>: <i>decide, allow O to-V, enable O to-V</i>.'] },
      { title: 'Cấu trúc sắp xếp đoạn hội thoại / thư', items: ['<b>Thư trang trọng:</b> Lời chào (<i>Dear...</i>) → Lý do viết thư → Nội dung chi tiết / đề xuất → Mong phản hồi → Kết thư (<i>Yours faithfully/sincerely</i>).', '<b>Hội thoại:</b> Lời chào/hỏi thăm → Hỏi đáp thông tin chính → Phản hồi/cảm ơn tự nhiên.'] }
    ],
    literature: [
      { title: 'Đoạn văn Cảm nhận thơ (~150–170 chữ)', items: ['<b>Hình thức:</b> Viết <b>1 đoạn văn hoàn chỉnh</b>, KHÔNG nhấn Enter tách dòng giữa bài.', '<b>Mở đoạn (1–2 câu):</b> Giới thiệu tác giả, tác phẩm và vẻ đẹp nội dung/nghệ thuật nổi bật của đoạn thơ.', '<b>Thân đoạn:</b> Phân tích lần lượt tín hiệu nghệ thuật (từ ngữ, hình ảnh, nhịp điệu, biện pháp tu từ) gắn với cảm xúc chủ thể trữ tình.', '<b>Kết đoạn:</b> Khái quát giá trị nhân văn/thông điệp đoạn thơ.'] },
      { title: 'Đoạn văn Nghị luận xã hội (~150–170 chữ)', items: ['<b>Xác định đúng trọng tâm:</b> Nếu đề hỏi <i>Ý nghĩa</i>, tập trung phân tích vai trò & dẫn chứng; nếu hỏi <i>Giải pháp</i>, tập trung hành động cụ thể.', '<b>Cấu trúc chặt chẽ:</b> Nêu vấn đề → Giải thích ngắn gọn → Bàn luận trọng tâm (2–3 lí lẽ + 1 dẫn chứng thực tế tiêu biểu) → Bài học nhận thức & hành động.'] }
    ]
  };

  let handbookSubj = 'math';
  let handbookQuery = '';

  function openHandbook(subj) {
    if (!ensureMemberAccess('studyTools', 'Sổ Tay Công Thức & Ngữ Pháp Lớp 10')) return;
    const modal = document.getElementById('handbookModal');
    if (!modal) return;
    if (subj) handbookSubj = subj;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    renderHandbook();
  }

  function closeHandbook() {
    const modal = document.getElementById('handbookModal');
    if (!modal) return;
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }

  function renderHandbook() {
    const body = document.getElementById('handbookBody');
    if (!body) return;
    const tabs = [
      ['math', '📐 Toán 10'],
      ['physics', '⚡ Vật Lí 10'],
      ['english', '🇬🇧 Tiếng Anh 10'],
      ['literature', '✍️ Ngữ Văn 10']
    ].map(([k, l]) => `
      <button type="button" onclick="window.StudyHub.setHandbookSubj('${k}')"
              class="px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${handbookSubj === k ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'}">
        ${l}
      </button>
    `).join('');

    const cards = (HANDBOOK_DATA[handbookSubj] || []).filter(c => {
      if (!handbookQuery) return true;
      const hay = (c.title + ' ' + c.items.join(' ')).toLowerCase();
      return hay.includes(handbookQuery.toLowerCase());
    });

    body.innerHTML = `
      <div class="space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-200">
          <div class="flex flex-wrap gap-1.5">${tabs}</div>
          <input id="handbookSearchInput" type="search" value="${esc(handbookQuery)}" placeholder="Tìm công thức, chủ điểm..."
                 oninput="window.StudyHub.setHandbookQuery(this.value)"
                 class="px-3 py-1.5 rounded-xl border border-slate-300 text-xs w-full sm:w-56 outline-none focus:border-indigo-500">
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[58vh] overflow-y-auto pr-1">
          ${cards.length ? cards.map(c => `
            <div class="p-3.5 rounded-2xl border border-slate-200 bg-white shadow-2xs space-y-2">
              <h5 class="text-xs font-extrabold text-indigo-800 uppercase tracking-wide border-b border-slate-100 pb-1.5">${c.title}</h5>
              <ul class="space-y-1.5 text-xs text-slate-700 leading-relaxed list-disc pl-4">
                ${c.items.map(it => `<li>${it}</li>`).join('')}
              </ul>
            </div>
          `).join('') : '<div class="col-span-2 p-8 text-center text-xs text-slate-400">Không tìm thấy mục phù hợp.</div>'}
        </div>
      </div>
    `;
    renderMathIn(body);
  }

  // ==========================================================
  // 6. SETTINGS & HISTORY CSV EXPORT
  // ==========================================================
  function exportHistoryCsv() {
    if (!ensureMemberAccess('viewSolutionsAndExport', 'Xuất Bảng Điểm CSV (Excel)')) return;
    const hist = getHistory();
    if (!hist.length) { alert('Chưa có lịch sử làm bài nào để xuất!'); return; }
    let csv = '\uFEFFThoi gian,Mon,Thi sinh,Lop,Ma de,Xep loai,Diem so\n';
    hist.forEach(item => {
      const row = [item.date, item.subject, item.name, item.className, item.code, item.rank, Number(item.score || 0).toFixed(2)]
        .map(v => `"${String(v == null ? '' : v).replace(/"/g, '""')}"`).join(',');
      csv += row + '\n';
    });
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'lich-su-luyen-thi-edustudio10.csv';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function clearAllStudyData() {
    if (!confirm('Xóa toàn bộ Lịch sử bài làm, Sổ Ôn Tập và chuỗi ngày học?')) return;
    [LS_NOTEBOOK, LS_DAYS, LS_SPRINT_BEST, LS_FLAGS, 'omr_exam_history'].forEach(k => localStorage.removeItem(k));
    refreshLobbySnapshot();
    const nbModal = document.getElementById('studyNotebookModal');
    if (nbModal && !nbModal.classList.contains('hidden')) renderNotebook();
    notifyCloudSync();
  }

  function init() {
    try {
      applyTheme(localStorage.getItem(LS_THEME) || 'light');
    } catch (e) { applyTheme('light'); }
    refreshLobbySnapshot();
  }

  window.StudyHub = {
    init,
    applyTheme,
    toggleTheme,
    refreshLobbySnapshot,
    recordStudyActivity,
    getExamBestMap,
    isFlagged,
    toggleFlag,
    addWrongQuestions,
    openReviewModal,
    closeReviewModal,
    setNotebookFilter: (f) => { nbFilter = f; nbQuizState = null; renderNotebook(); },
    getNotebook: () => getNotebook().slice(),
    getHistory: () => getHistory().slice(),
    rerenderNotebook: () => renderNotebook(),
    startNotebookQuiz: () => {
      const list = getFilteredNotebook().filter(x => Array.isArray(x.options) && x.options.length > 0 && x.answer);
      if (!list.length) return;
      nbQuizState = { list, idx: 0, picked: null };
      renderNotebook();
    },
    pickNotebookQuiz: (ltr) => { if (nbQuizState) { nbQuizState.picked = ltr; renderNotebook(); } },
    nextNotebookQuiz: () => {
      if (!nbQuizState) return;
      if (nbQuizState.idx + 1 >= nbQuizState.list.length) nbQuizState = null;
      else { nbQuizState.idx++; nbQuizState.picked = null; }
      renderNotebook();
    },
    exitNotebookQuiz: () => { nbQuizState = null; renderNotebook(); },
    markNotebookMastered: (key) => { removeNotebookItem(key); if (nbQuizState) { nbQuizState.list = nbQuizState.list.filter(x => x.key !== key); if (nbQuizState.idx >= nbQuizState.list.length) nbQuizState = null; renderNotebook(); } },
    removeNotebookItem,
    openQuickSprint,
    closeQuickSprint,
    pickSprintOption,
    nextSprintQuestion,
    _getSprintWrong: () => sprintState ? sprintState.wrongItems : [],
    openHandbook,
    closeHandbook,
    setHandbookSubj: (s) => { handbookSubj = s; renderHandbook(); },
    setHandbookQuery: (q) => {
      handbookQuery = q;
      renderHandbook();
      const inp = document.getElementById('handbookSearchInput');
      if (inp) { inp.focus(); inp.setSelectionRange(q.length, q.length); }
    },
    exportHistoryCsv,
    clearAllStudyData
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
