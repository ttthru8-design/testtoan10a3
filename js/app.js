// Antigravity OMR Online Exam Application Logic (Upgraded Version)
// Authentic Examination Flow: Lobby -> Randomized Exam Ticket -> Blank OMR Sheet -> Bubble-in Code to Unlock -> Real-time Grading

(function () {
  'use strict';

  // Master Anti-Cheat Switch (tạm tắt hoàn toàn theo yêu cầu; đổi thành true khi cần bật lại)
  window.OMR_ANTICHEAT_ENABLED = false;

  // Global App State
  const state = {
    // Current Screen: 'lobby' | 'exam'
    currentScreen: 'lobby',

    // Current Subject: 'math' | 'physics'
    currentSubject: 'math',

    // Assigned ticket for this exam session
    assignedTicket: {
      name: "",
      className: "",
      sbd: "",
      targetCode: "" // The randomly drawn exam code (e.g. "1005" or "2001")
    },

    // OMR Sheet State
    omrState: {
      studentName: "",
      studentClass: "",
      sbdDigits: ["", "", "", "", "", ""],      // 6 columns
      codeDigits: ["", "", "", ""],            // 4 columns (must be bubbled by student!)
      isCodeUnlocked: false                    // true when codeDigits matches targetCode
    },

    // Student Answers
    answers: {
      part1: {}, // questionId -> 'A' | 'B' | 'C' | 'D'
      part2: {}, // questionId -> { a: boolean, b: boolean, c: boolean, d: boolean }
      part3: {}, // questionId -> string
      part4: {}, // questionId -> essay notes (tự luận)
      selfScore: {} // questionId -> điểm tự chấm phần tự luận
    },

    isSubmitted: false,
    results: null,
    instantFeedbackMode: false,
    questionFilter: 'all',

    timer: {
      totalSeconds: 90 * 60,
      remainingSeconds: 90 * 60,
      intervalId: null,
      isRunning: false
    },

    settings: {
      fontSize: 15,
      soundEnabled: true
    },

    mobileTab: 'exam' // 'exam' | 'omr'
  };

  // Sound effects using Web Audio API
  const audioContext = window.AudioContext || window.webkitAudioContext ? new (window.AudioContext || window.webkitAudioContext)() : null;
  function playBeep(freq = 600, duration = 0.05, type = 'sine') {
    if (!state.settings.soundEnabled || !audioContext) return;
    try {
      if (audioContext.state === 'suspended') audioContext.resume();
      const osc = audioContext.createOscillator();
      const gain = audioContext.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, audioContext.currentTime);
      gain.gain.setValueAtTime(0.08, audioContext.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + duration);
      osc.connect(gain);
      gain.connect(audioContext.destination);
      osc.start();
      osc.stop(audioContext.currentTime + duration);
    } catch (e) {}
  }

  function playSuccessChime() {
    if (!state.settings.soundEnabled) return;
    playBeep(523, 0.1);
    setTimeout(() => playBeep(659, 0.1), 100);
    setTimeout(() => playBeep(784, 0.15), 200);
  }

  function isLitCode(code) {
    return /^40|^C4/i.test(String(code || '').trim());
  }

  // ===== Đề thi thử cuối HK I (Lí 2011, Hóa 5002, Sinh 6002): chỉ quản trị viên thấy trong danh sách đề.
  // Tệp dữ liệu chỉ nạp cho quản trị viên, hoặc khi phòng thi phát đúng mã này cho thí sinh.
  const MOCK_HK1_CODES = ['2011', '5002', '6002'];
  window.MOCK_HK1_CODE_LIST = MOCK_HK1_CODES;
  let mockHk1Promise = null;
  function loadMockHk1Exams() {
    if (window.MOCK_HK1_LOADED) return Promise.resolve(true);
    if (!mockHk1Promise) {
      mockHk1Promise = new Promise(resolve => {
        const sc = document.createElement('script');
        sc.src = 'data/mock_hk1_exams.js?v=2';
        sc.onload = () => resolve(true);
        sc.onerror = () => { mockHk1Promise = null; resolve(false); };
        document.head.appendChild(sc);
      });
    }
    return mockHk1Promise;
  }
  window.loadMockHk1Exams = loadMockHk1Exams;
  // Đang thi trong phòng có giám thị (chưa nộp): khóa mọi chế độ xem đáp án
  function inProctoredRoom() {
    try { return !!(window.Proctor && typeof window.Proctor.getRoomCode === 'function' && window.Proctor.getRoomCode() && !state.isSubmitted); } catch (e) { return false; }
  }
  window.OMR_inProctoredRoom = inProctoredRoom;
  function isSiteAdminUser() {
    try { return !!(window.CloudAuth && typeof window.CloudAuth.isAdmin === 'function' && window.CloudAuth.isAdmin()); } catch (e) { return false; }
  }
  window.addEventListener('edustudio:auth-changed', () => {
    if (isSiteAdminUser() && !window.MOCK_HK1_LOADED) {
      loadMockHk1Exams().then(ok => { if (ok && state.currentScreen === 'lobby') renderLobbyExamList(); });
    }
  });

  // Get list of all available exams based on selected subject
  function getAvailableExams(explicitSubject) {
    const subj = explicitSubject || state.currentSubject;
    if (subj === 'literature') {
      const bank = window.LITERATURE_EXAM_DATA || [];
      const custom = (window.LiteratureStudio && window.LiteratureStudio.DraftStore) ? window.LiteratureStudio.DraftStore.getCustomExams() : [];
      return bank.concat(custom);
    }
    if (subj === 'english') return window.ENGLISH_EXAM_DATA || [];
    if (subj === 'physics') return window.PHYSICS_EXAM_DATA || [];
    if (subj === 'chemistry') return window.CHEMISTRY_EXAM_DATA || [];
    if (subj === 'biology') return window.BIOLOGY_EXAM_DATA || [];
    if (subj === 'math') return window.EXAM_DATA || [];
    const targetCode = (state.assignedTicket && state.assignedTicket.targetCode) ? String(state.assignedTicket.targetCode) : '';
    if (targetCode.startsWith('60')) return window.BIOLOGY_EXAM_DATA || [];
    if (targetCode.startsWith('50')) return window.CHEMISTRY_EXAM_DATA || [];
    if (isLitCode(targetCode)) {
      const bank = window.LITERATURE_EXAM_DATA || [];
      const custom = (window.LiteratureStudio && window.LiteratureStudio.DraftStore) ? window.LiteratureStudio.DraftStore.getCustomExams() : [];
      return bank.concat(custom);
    }
    if (targetCode.startsWith('30')) return window.ENGLISH_EXAM_DATA || [];
    if (targetCode.startsWith('20') || targetCode === '2999') return window.PHYSICS_EXAM_DATA || [];
    return window.EXAM_DATA || [];
  }

  // Switch between Math, Physics, and English
  function switchSubject(subject) {
    state.currentSubject = subject;
    if (state.currentScreen === 'lobby') {
      state.assignedTicket = { name: "", className: "", sbd: "", targetCode: "" };
    }
    document.body.setAttribute('data-subject', subject);
    if (subject === 'physics' || subject === 'literature') {
      state.timer.totalSeconds = 45 * 60;
      state.timer.remainingSeconds = 45 * 60;
    } else if (subject === 'english') {
      state.timer.totalSeconds = 40 * 60;
      state.timer.remainingSeconds = 40 * 60;
    } else {
      state.timer.totalSeconds = 90 * 60;
      state.timer.remainingSeconds = 90 * 60;
    }
    try {
      localStorage.setItem('omr_selected_subject', subject);
    } catch (e) {}

    const tabMath = document.getElementById('subjectTabMath');
    const tabPhysics = document.getElementById('subjectTabPhysics');
    const tabEnglish = document.getElementById('subjectTabEnglish');
    const tabLit = document.getElementById('subjectTabLiterature');
    const bannerWrapper = document.getElementById('lobbyBannerWrapper');
    const bannerIcon = document.getElementById('lobbyBannerIcon');
    const bannerTitle = document.getElementById('lobbyBannerTitle');
    const bannerDesc = document.getElementById('lobbyBannerDesc');
    const termBadge = document.getElementById('lobbyTermBadge');
    const formatTitle = document.getElementById('lobbyFormatTitle');
    const p1Count = document.getElementById('lobbyP1Count');
    const p2Count = document.getElementById('lobbyP2Count');
    const p3Count = document.getElementById('lobbyP3Count');
    const practiceBox = document.getElementById('lobbyPractice1013Box');
    const practice2020Box = document.getElementById('lobbyPractice2020Box');
    const practice3012Box = document.getElementById('lobbyPractice3012Box');
    const physicsLearnBox = document.getElementById('lobbyPhysicsLearnBox');
    const englishSpeakingBox = document.getElementById('lobbyEnglishSpeakingBox');
    const bannerLearnCallout = document.getElementById('lobbyBannerLearnCallout');
    const bannerSpeakingCallout = document.getElementById('lobbyBannerSpeakingCallout');
    const startBtnText = document.getElementById('lobbyStartBtnText');
    const catalogBadge = document.getElementById('examCatalogBadge');

    // Inactive tab class helper (symmetric 2x2 mobile / 4-col desktop, single-line no-wrap)
    const inactiveClass = "subject-tab-btn py-2.5 px-2.5 sm:px-3 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 whitespace-nowrap text-slate-300 hover:text-white hover:bg-slate-800/80 cursor-pointer";
    const setTabClassPreservingAdmin = (el, nextCls) => {
      if (!el) return;
      const keepHidden = el.classList.contains('admin-feature-hidden');
      el.className = nextCls;
      if (keepHidden) el.classList.add('admin-feature-hidden');
    };

    const tabChem = document.getElementById('subjectTabChemistry');
    setTabClassPreservingAdmin(tabChem, inactiveClass);
    const tabBio = document.getElementById('subjectTabBiology');
    setTabClassPreservingAdmin(tabBio, inactiveClass);

    if (subject !== 'literature') {
      const litHubEl = document.getElementById('litLobbyHubHost');
      const catAccEl = document.getElementById('examCatalogAccordion');
      if (litHubEl) {
        litHubEl.classList.add('hidden');
        delete litHubEl.dataset.mountedSubj;
      }
      if (catAccEl) catAccEl.classList.remove('hidden');
    }

    if (subject === 'literature') {
      setTabClassPreservingAdmin(tabLit, "subject-tab-btn py-2.5 px-2.5 sm:px-3 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 whitespace-nowrap bg-rose-600 text-white shadow-md cursor-pointer");
      setTabClassPreservingAdmin(tabEnglish, inactiveClass);
      setTabClassPreservingAdmin(tabPhysics, inactiveClass);
      setTabClassPreservingAdmin(tabMath, inactiveClass);

      if (bannerWrapper) {
        bannerWrapper.className = "bg-gradient-to-br from-rose-950 via-red-900 to-slate-900 px-5 py-5 sm:px-8 sm:py-6 text-white text-center relative overflow-hidden transition-colors duration-500 border-b border-slate-800/40";
      }
      if (bannerIcon) {
        bannerIcon.className = "w-12 h-12 mx-auto mb-2.5 rounded-2xl bg-gradient-to-tr from-rose-500 to-amber-500 flex items-center justify-center text-white shadow-lg shadow-rose-500/30 ring-4 ring-white/10";
        bannerIcon.innerHTML = `<i data-lucide="feather" class="w-6 h-6"></i>`;
      }
      if (termBadge) termBadge.innerText = "NGỮ VĂN 10 • ATELIER ĐỌC HIỂU & VIẾT";
      if (bannerTitle) bannerTitle.innerText = "Heliora Ngữ Văn 10";
      if (bannerDesc) bannerDesc.innerText = "24 đề phân tầng (Thơ, Truyện, Nghị luận), chấm Rubric đa chiều, sửa 15 nhóm lỗi từng câu và Kho Từ Vựng.";
      if (formatTitle) formatTitle.innerText = "Cấu trúc Ngữ Văn 10 linh hoạt";
      if (p1Count) p1Count.innerText = "Đọc hiểu 3–5 câu • Đoạn văn 150/200 chữ • Bài văn ~500 chữ";
      if (p2Count) p2Count.innerText = "Chấm Rubric có căn cứ — tách bạch Điểm AI ước lượng và Giáo viên";
      if (p3Count) p3Count.innerText = "Trình sửa câu Trước/Sau • Vocabulary Universe • 11 bài luyện viết";
      if (catalogBadge) catalogBadge.innerText = "24 đề + Tùy biến";
      if (practiceBox) practiceBox.classList.add('hidden');
      if (practice2020Box) practice2020Box.classList.add('hidden');
      if (practice3012Box) practice3012Box.classList.add('hidden');
      if (physicsLearnBox) physicsLearnBox.classList.add('hidden');
      if (englishSpeakingBox) englishSpeakingBox.classList.add('hidden');
      if (bannerLearnCallout) bannerLearnCallout.classList.add('hidden');
      if (bannerSpeakingCallout) bannerSpeakingCallout.classList.add('hidden');
      if (startBtnText) startBtnText.innerText = "Bốc đề Văn ngẫu nhiên";

      // Toggle dedicated Literature Atelier Hub vs standard STEM catalog
      const litHubHost = document.getElementById('litLobbyHubHost');
      const catalogAcc = document.getElementById('examCatalogAccordion');
      if (litHubHost && window.LiteratureStudio && window.LiteratureStudio.LobbyHub) {
        litHubHost.classList.remove('hidden');
        if (catalogAcc) catalogAcc.classList.add('hidden');
        if (litHubHost.dataset.mountedSubj !== 'literature') {
          litHubHost.dataset.mountedSubj = 'literature';
          window.LiteratureStudio.LobbyHub.render(litHubHost, {
            startExam: (code, isResume) => {
              if (isResume) resumeInterruptedLiteratureExam(code);
              else startExamByCode(code);
            }
          });
        }
      }
    } else if (subject === 'english') {
      const litHubHost = document.getElementById('litLobbyHubHost');
      const catalogAcc = document.getElementById('examCatalogAccordion');
      if (litHubHost) litHubHost.classList.add('hidden');
      if (catalogAcc) catalogAcc.classList.remove('hidden');
      setTabClassPreservingAdmin(tabEnglish, "subject-tab-btn py-2.5 px-2.5 sm:px-3 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 whitespace-nowrap bg-emerald-600 text-white shadow-md cursor-pointer");
      setTabClassPreservingAdmin(tabPhysics, inactiveClass);
      setTabClassPreservingAdmin(tabMath, inactiveClass);
      setTabClassPreservingAdmin(tabLit, inactiveClass);

      if (bannerWrapper) {
        bannerWrapper.className = "bg-gradient-to-br from-emerald-950 via-teal-900 to-slate-900 px-5 py-5 sm:px-8 sm:py-6 text-white text-center relative overflow-hidden transition-colors duration-500 border-b border-slate-800/40";
      }
      if (bannerIcon) {
        bannerIcon.className = "w-12 h-12 mx-auto mb-2.5 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center text-white shadow-lg shadow-emerald-500/30 ring-4 ring-white/10";
        bannerIcon.innerHTML = `<i data-lucide="book-open" class="w-6 h-6"></i>`;
      }
      if (termBadge) termBadge.innerText = "TIẾNG ANH 10 • UNIT 4 & 5";
      if (bannerTitle) bannerTitle.innerText = "Tiếng Anh 10, Unit 4 và 5";
      if (bannerDesc) bannerDesc.innerText = "Mỗi đề 40 câu trắc nghiệm, câu nào cũng có giải thích. Thêm 4 đề theo sách bài tập.";
      if (formatTitle) formatTitle.innerText = "Cấu trúc đề Tiếng Anh 10 (40 phút)";
      if (p1Count) p1Count.innerText = "40 câu trắc nghiệm ABCD (10.0đ - 0.25đ/câu)";
      if (p2Count) p2Count.innerText = "Lời giải chi tiết từng câu";
      if (p3Count) p3Count.innerText = "Tổng hợp Từ vựng & Ngữ pháp Unit 4-5";
      if (catalogBadge) catalogBadge.innerText = "11 mã + SBT 3012–3015";
      if (practiceBox) practiceBox.classList.add('hidden');
      if (practice2020Box) practice2020Box.classList.add('hidden');
      if (practice3012Box) practice3012Box.classList.remove('hidden');
      if (physicsLearnBox) physicsLearnBox.classList.add('hidden');
      if (englishSpeakingBox) englishSpeakingBox.classList.remove('hidden');
      if (bannerLearnCallout) bannerLearnCallout.classList.add('hidden');
      if (bannerSpeakingCallout) bannerSpeakingCallout.classList.remove('hidden');
      if (startBtnText) startBtnText.innerText = "Bốc đề Anh ngẫu nhiên";
    } else if (subject === 'physics') {
      setTabClassPreservingAdmin(tabPhysics, "subject-tab-btn py-2.5 px-2.5 sm:px-3 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 whitespace-nowrap bg-indigo-600 text-white shadow-md cursor-pointer");
      setTabClassPreservingAdmin(tabMath, inactiveClass);
      setTabClassPreservingAdmin(tabEnglish, inactiveClass);
      setTabClassPreservingAdmin(tabLit, inactiveClass);

      if (bannerWrapper) {
        bannerWrapper.className = "bg-gradient-to-br from-indigo-950 via-violet-900 to-slate-900 px-5 py-5 sm:px-8 sm:py-6 text-white text-center relative overflow-hidden transition-colors duration-500 border-b border-slate-800/40";
      }
      if (bannerIcon) {
        bannerIcon.className = "w-12 h-12 mx-auto mb-2.5 rounded-2xl bg-gradient-to-tr from-indigo-500 to-amber-500 flex items-center justify-center text-white shadow-lg shadow-indigo-500/30 ring-4 ring-white/10";
        bannerIcon.innerHTML = `<i data-lucide="zap" class="w-6 h-6"></i>`;
      }
      if (termBadge) termBadge.innerText = "VẬT LÍ 10 • ÔN TẬP CUỐI HỌC KÌ I";
      if (bannerTitle) bannerTitle.innerText = "Ôn cuối học kì\u00a0I môn Vật Lí 10";
      if (bannerDesc) bannerDesc.innerText = "10 mã đề 2001–2010: trắc nghiệm, đúng/sai, trả lời ngắn và tự luận. Làm xong xem ngay lời giải.";
      if (formatTitle) formatTitle.innerText = "Cấu trúc đề Vật Lí 10 (45 phút)";
      if (p1Count) p1Count.innerText = "16 câu trắc nghiệm (4,0đ) + 2 câu tự luận (2,0đ)";
      if (p2Count) p2Count.innerText = "3 câu Đúng/Sai (3,0đ)";
      if (p3Count) p3Count.innerText = "4 câu trả lời ngắn (1,0đ)";
      if (catalogBadge) catalogBadge.innerText = "10 mã HK I + Đề 2020";
      if (practiceBox) practiceBox.classList.add('hidden');
      if (practice2020Box) practice2020Box.classList.remove('hidden');
      if (practice3012Box) practice3012Box.classList.add('hidden');
      if (physicsLearnBox) physicsLearnBox.classList.remove('hidden');
      if (englishSpeakingBox) englishSpeakingBox.classList.add('hidden');
      if (bannerLearnCallout) bannerLearnCallout.classList.remove('hidden');
      if (bannerSpeakingCallout) bannerSpeakingCallout.classList.add('hidden');
      if (startBtnText) startBtnText.innerText = "Bốc đề Vật Lí ngẫu nhiên";
    } else if (subject === 'chemistry') {
      setTabClassPreservingAdmin(tabChem, "subject-tab-btn py-2.5 px-2.5 sm:px-3 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 whitespace-nowrap bg-teal-600 text-white shadow-md cursor-pointer");
      [tabMath, tabPhysics, tabEnglish, tabLit].forEach(t => setTabClassPreservingAdmin(t, inactiveClass));

      if (bannerWrapper) {
        bannerWrapper.className = "bg-gradient-to-br from-teal-950 via-teal-900 to-slate-900 px-5 py-5 sm:px-8 sm:py-6 text-white text-center relative overflow-hidden transition-colors duration-500 border-b border-slate-800/40";
      }
      if (bannerIcon) {
        bannerIcon.className = "w-12 h-12 mx-auto mb-2.5 rounded-2xl bg-gradient-to-tr from-teal-500 to-cyan-400 flex items-center justify-center text-white shadow-lg ring-4 ring-white/10";
        bannerIcon.innerHTML = `<i data-lucide="flask-conical" class="w-6 h-6"></i>`;
      }
      if (termBadge) termBadge.innerText = "HÓA HỌC 10 • ÔN TẬP CUỐI HỌC KÌ I";
      if (bannerTitle) bannerTitle.innerText = "Ôn cuối học kì\u00a0I môn Hóa 10";
      if (bannerDesc) bannerDesc.innerText = "Đề cương 59 câu: cấu tạo nguyên tử, bảng tuần hoàn, liên kết hóa học. Làm xong xem ngay lời giải.";
      if (formatTitle) formatTitle.innerText = "Cấu trúc đề cương Hóa 10 (90 phút)";
      if (p1Count) p1Count.innerText = "40 câu trắc nghiệm (4,0đ) + 4 câu tự luận (2,0đ)";
      if (p2Count) p2Count.innerText = "7 câu Đúng/Sai (2,8đ)";
      if (p3Count) p3Count.innerText = "8 câu trả lời ngắn (1,2đ)";
      if (catalogBadge) catalogBadge.innerText = "Đề cương 5001";
      [practiceBox, practice2020Box, practice3012Box, physicsLearnBox, englishSpeakingBox, bannerLearnCallout, bannerSpeakingCallout].forEach(b => { if (b) b.classList.add('hidden'); });
      if (startBtnText) startBtnText.innerText = "Làm đề cương Hóa";
    } else if (subject === 'biology') {
      setTabClassPreservingAdmin(tabBio, "subject-tab-btn py-2.5 px-2.5 sm:px-3 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 whitespace-nowrap bg-emerald-600 text-white shadow-md cursor-pointer");
      [tabMath, tabPhysics, tabChem, tabEnglish, tabLit].forEach(t => setTabClassPreservingAdmin(t, inactiveClass));

      if (bannerWrapper) {
        bannerWrapper.className = "bg-gradient-to-br from-emerald-950 via-teal-900 to-slate-900 px-5 py-5 sm:px-8 sm:py-6 text-white text-center relative overflow-hidden transition-colors duration-500 border-b border-slate-800/40";
      }
      if (bannerIcon) {
        bannerIcon.className = "w-12 h-12 mx-auto mb-2.5 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center text-white shadow-lg ring-4 ring-white/10";
        bannerIcon.innerHTML = `<i data-lucide="dna" class="w-6 h-6"></i>`;
      }
      if (termBadge) termBadge.innerText = "SINH HỌC 10 • ÔN TẬP CUỐI HỌC KÌ I";
      if (bannerTitle) bannerTitle.innerText = "Ôn cuối học kì\u00a0I môn Sinh 10";
      if (bannerDesc) bannerDesc.innerText = "Đề cương 53 câu: giới thiệu sinh học, thành phần hóa học, cấu trúc tế bào và chuyển hóa vật chất. Làm xong xem ngay lời giải.";
      if (formatTitle) formatTitle.innerText = "Cấu trúc đề cương Sinh 10 (90 phút)";
      if (p1Count) p1Count.innerText = "40 câu trắc nghiệm (4,0đ) + 3 câu tự luận (3,0đ)";
      if (p2Count) p2Count.innerText = "5 câu Đúng/Sai (2,0đ)";
      if (p3Count) p3Count.innerText = "5 câu trả lời ngắn (1,0đ)";
      if (catalogBadge) catalogBadge.innerText = "Đề cương 6001";
      [practiceBox, practice2020Box, practice3012Box, physicsLearnBox, englishSpeakingBox, bannerLearnCallout, bannerSpeakingCallout].forEach(b => { if (b) b.classList.add('hidden'); });
      if (startBtnText) startBtnText.innerText = "Làm đề cương Sinh";
    } else {
      setTabClassPreservingAdmin(tabMath, "subject-tab-btn py-2.5 px-2.5 sm:px-3 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 whitespace-nowrap bg-blue-600 text-white shadow-md cursor-pointer");
      setTabClassPreservingAdmin(tabPhysics, inactiveClass);
      setTabClassPreservingAdmin(tabEnglish, inactiveClass);
      setTabClassPreservingAdmin(tabLit, inactiveClass);

      if (bannerWrapper) {
        bannerWrapper.className = "bg-gradient-to-br from-blue-950 via-indigo-900 to-slate-900 px-5 py-5 sm:px-8 sm:py-6 text-white text-center relative overflow-hidden transition-colors duration-500 border-b border-slate-800/40";
      }
      if (bannerIcon) {
        bannerIcon.className = "w-14 h-14 mx-auto mb-2.5 rounded-2xl bg-gradient-to-tr from-blue-500 to-cyan-400 p-0.5 flex items-center justify-center text-white shadow-lg shadow-blue-500/30 ring-4 ring-white/20 overflow-hidden";
        bannerIcon.innerHTML = `<span style="background:#ffffff;" class="w-full h-full rounded-[14px] p-1 flex items-center justify-center overflow-hidden"><img src="images/brand/heliora-mark.svg" alt="Heliora Logo" class="w-full h-full object-contain"></span>`;
      }
      if (termBadge) termBadge.innerText = "TOÁN HỌC 10 • ÔN TẬP CUỐI HỌC KÌ I";
      if (bannerTitle) bannerTitle.innerText = "Ôn cuối học kì\u00a0I môn Toán 10";
      if (bannerDesc) bannerDesc.innerText = "10 mã đề 1001–1010 theo ma trận 4 phần. Tô phiếu như thi thật, nộp là có điểm và lời giải.";
      if (formatTitle) formatTitle.innerText = "Cấu trúc đề Toán 10 (90 phút)";
      if (p1Count) p1Count.innerText = "12 câu trắc nghiệm (3,0đ) + 3 câu tự luận (3,0đ)";
      if (p2Count) p2Count.innerText = "2 câu Đúng/Sai (2,0đ)";
      if (p3Count) p3Count.innerText = "4 câu trả lời ngắn (2,0đ)";
      if (catalogBadge) catalogBadge.innerText = "10 mã HK I + 1011–1013";
      if (practiceBox) practiceBox.classList.remove('hidden');
      if (practice2020Box) practice2020Box.classList.add('hidden');
      if (practice3012Box) practice3012Box.classList.add('hidden');
      if (physicsLearnBox) physicsLearnBox.classList.add('hidden');
      if (englishSpeakingBox) englishSpeakingBox.classList.add('hidden');
      if (bannerLearnCallout) bannerLearnCallout.classList.add('hidden');
      if (bannerSpeakingCallout) bannerSpeakingCallout.classList.add('hidden');
      if (startBtnText) startBtnText.innerText = "Bốc đề Toán ngẫu nhiên";
    }

    // Lần đầu (lúc tải trang) không chạy lại hiệu ứng: đọc offsetWidth sẽ ép trình duyệt dàn trang cả trang ngay giữa lúc tải → giật trên máy yếu
    if (bannerWrapper && bannerWrapper.classList && switchSubject.__ran) {
      bannerWrapper.classList.remove('ed-banner-morph');
      if (typeof bannerWrapper.offsetWidth === 'number') void bannerWrapper.offsetWidth;
      bannerWrapper.classList.add('ed-banner-morph');
    }
    switchSubject.__ran = true;

    if (window.lucide) window.lucide.createIcons();
    updateTimerDisplay();
    if (window.SiteAdmin && typeof window.SiteAdmin.applyLobbyBranding === 'function') {
      window.SiteAdmin.applyLobbyBranding();
    }
    const hiddenSet = new Set(
      (window.SiteAdmin && typeof window.SiteAdmin.getHiddenExamCodes === 'function')
        ? window.SiteAdmin.getHiddenExamCodes()
        : []
    );
    if (practiceBox && (hiddenSet.has('1013') || !(window.EXAM_DATA || []).some(e => e.code === '1013'))) practiceBox.classList.add('hidden');
    if (practice2020Box && (hiddenSet.has('2020') || !(window.PHYSICS_EXAM_DATA || []).some(e => e.code === '2020'))) practice2020Box.classList.add('hidden');
    if (practice3012Box && ['3012', '3013', '3014', '3015'].every(c => hiddenSet.has(c))) practice3012Box.classList.add('hidden');
    renderLobbyExamList();
    if (window.StudyHub && typeof window.StudyHub.refreshLobbySnapshot === 'function') {
      window.StudyHub.refreshLobbySnapshot();
    }
  }

  // ===== Thang điểm theo dữ liệu đề (bộ đề ôn tập HK I: 4 phần, Phần II chấm theo quy chế BGD) =====
  function getExamScoring(exam) {
    if (!exam || !exam.scoring) return null;
    const sc = exam.scoring;
    const n1 = (exam.part1 || []).length, n2 = (exam.part2 || []).length, n3 = (exam.part3 || []).length, n4 = (exam.part4 || []).length;
    const p2PerQ = Number(sc.p2PerQ || 1);
    const r2 = v => Math.round(v * 100) / 100;
    return {
      p1: Number(sc.p1), p2PerQ, p3: Number(sc.p3), p4: Number(sc.p4 || 1),
      p1Max: r2(n1 * sc.p1), p2Max: r2(n2 * p2PerQ), p3Max: r2(n3 * sc.p3),
      p4Max: r2((exam.part4 || []).reduce((t, q) => t + Number(q.points || sc.p4 || 1), 0)),
      n1, n2, n3, n4
    };
  }
  // Quy chế BGD: đúng 1 ý 0,1 • 2 ý 0,25 • 3 ý 0,5 • 4 ý 1,0 (nhân hệ số điểm câu)
  function tfScoreBgd(count, perQ) {
    const base = count >= 4 ? 1.0 : (count === 3 ? 0.5 : (count === 2 ? 0.25 : (count === 1 ? 0.1 : 0)));
    return base * (perQ || 1);
  }
  // Dòng quy chế Phần II: giữ nguyên câu chữ khi mỗi câu 1 điểm, nhân hệ số khi câu ít điểm hơn
  function p2RuleText(sc) {
    const k = sc ? sc.p2PerQ : 1;
    return k === 1 ? 'đúng 1 ý 0,1đ • 2 ý 0,25đ • 3 ý 0,5đ • 4 ý 1,0đ' : [1, 2, 3, 4].map(n => `${n === 1 ? 'đúng ' : ''}${n} ý ${fmtPt(tfScoreBgd(n, k))}đ`).join(' • ');
  }
  function fmtPt(v) { return String(Math.round(Number(v || 0) * 100) / 100).replace('.', ','); }
  function getPart4SelfTotal(exam) {
    if (!exam || !Array.isArray(exam.part4)) return 0;
    const ss = state.answers.selfScore || {};
    return Math.round(exam.part4.reduce((t, q) => t + Math.min(Number(q.points || 1), Math.max(0, Number(ss[q.id] || 0))), 0) * 100) / 100;
  }
  window.getExamScoring = getExamScoring;

  // Get current exam object based on targetCode
  function getCurrentExam() {
    const targetCode = (state.assignedTicket && state.assignedTicket.targetCode) ? String(state.assignedTicket.targetCode) : '';
    
    // Auto-detect subject from explicit targetCode first (never override with stale currentSubject)
    if (isLitCode(targetCode) || (!targetCode && state.currentSubject === 'literature')) {
      state.currentSubject = 'literature';
      if (window.LiteratureStudio && targetCode) {
        const foundLit = window.LiteratureStudio.findExamByCode(targetCode);
        if (foundLit) return foundLit;
      }
      const litExams = getAvailableExams('literature');
      const found = targetCode ? litExams.find(e => String(e.code) === targetCode) : null;
      if (found) return found;
      if (litExams.length > 0) return litExams[0];
    } else if (targetCode.startsWith('30') || (!targetCode && state.currentSubject === 'english')) {
      state.currentSubject = 'english';
      const engExams = window.ENGLISH_EXAM_DATA || [];
      const found = targetCode ? engExams.find(e => String(e.code) === targetCode) : null;
      if (found) return found;
      if (engExams.length > 0) return engExams[0];
    } else if (targetCode.startsWith('20') || targetCode === '2999' || (!targetCode && state.currentSubject === 'physics')) {
      state.currentSubject = 'physics';
      const physExams = window.PHYSICS_EXAM_DATA || [];
      const found = targetCode ? physExams.find(e => String(e.code) === targetCode) : null;
      if (found) return found;
      if (physExams.length > 0) return physExams[0];
    } else if (targetCode.startsWith('50') || (!targetCode && state.currentSubject === 'chemistry')) {
      state.currentSubject = 'chemistry';
      const chemExams = window.CHEMISTRY_EXAM_DATA || [];
      const found = targetCode ? chemExams.find(e => String(e.code) === targetCode) : null;
      if (found) return found;
      if (chemExams.length > 0) return chemExams[0];
    } else if (targetCode.startsWith('60') || (!targetCode && state.currentSubject === 'biology')) {
      state.currentSubject = 'biology';
      const bioExams = window.BIOLOGY_EXAM_DATA || [];
      const found = targetCode ? bioExams.find(e => String(e.code) === targetCode) : null;
      if (found) return found;
      if (bioExams.length > 0) return bioExams[0];
    } else {
      state.currentSubject = 'math';
      const mathExams = window.EXAM_DATA || [];
      const found = targetCode ? mathExams.find(e => String(e.code) === targetCode) : null;
      if (found) return found;
      if (mathExams.length > 0) return mathExams[0];
    }

    const all = (window.EXAM_DATA || []).concat(window.PHYSICS_EXAM_DATA || []).concat(window.CHEMISTRY_EXAM_DATA || []).concat(window.BIOLOGY_EXAM_DATA || []).concat(window.ENGLISH_EXAM_DATA || []);
    return all.find(e => e.code === targetCode) || all[0] || {
      code: targetCode,
      title: targetCode.startsWith('30') ? 'ĐỀ THI MÔN TIẾNG ANH 10' : (targetCode.startsWith('20') ? 'ĐỀ THI MÔN VẬT LÍ 10' : (targetCode.startsWith('50') ? 'ĐỀ THI MÔN HÓA HỌC 10' : (targetCode.startsWith('60') ? 'ĐỀ THI MÔN SINH HỌC 10' : 'ĐỀ THI MÔN TOÁN 10'))),
      timeMinutes: (targetCode.startsWith('40') || targetCode.startsWith('20')) ? 45 : (targetCode.startsWith('30') ? 40 : 90),
      part1: [],
      part2: [],
      part3: []
    };
  }

  // Generate random 6-digit SBD
  function generateRandomSbd() {
    return String(Math.floor(100000 + Math.random() * 900000));
  }

  function getSiteHiddenCodesSet() {
    if (window.SiteAdmin && typeof window.SiteAdmin.getHiddenExamCodes === 'function') {
      return new Set(window.SiteAdmin.getHiddenExamCodes().map(String));
    }
    return new Set();
  }

  function checkExamLoginGate() {
    if (window.SiteAdmin && typeof window.SiteAdmin.isUserBlocked === 'function' && window.SiteAdmin.isUserBlocked()) {
      showToast('🚫 Tài khoản của bạn đang bị khóa bởi Quản trị viên!');
      return false;
    }
    if (window.SiteAdmin && typeof window.SiteAdmin.isUserFeatureRestricted === 'function' && window.SiteAdmin.isUserFeatureRestricted('exams')) {
      showToast('🔒 Quản trị viên tạm khóa quyền làm bài thi của tài khoản này.');
      return false;
    }
    if (window.SiteAdmin && typeof window.SiteAdmin.shouldRequireLogin === 'function' && window.SiteAdmin.shouldRequireLogin()) {
      if (!(window.CloudAuth && typeof window.CloudAuth.isLoggedIn === 'function' && window.CloudAuth.isLoggedIn())) {
        showToast('🔒 Quản trị viên yêu cầu đăng nhập tài khoản trước khi làm bài thi!');
        if (window.CloudAuth && typeof window.CloudAuth.openModal === 'function') {
          window.CloudAuth.openModal('login', 'Làm bài thi trắc nghiệm');
        }
        return false;
      }
    }
    return true;
  }

  function scaledExamSeconds(baseMinutes) {
    const scale = (window.SiteAdmin && typeof window.SiteAdmin.getTimeScale === 'function')
      ? window.SiteAdmin.getTimeScale()
      : 1;
    const mins = Math.max(1, Math.round(Number(baseMinutes || 45) * scale));
    return mins * 60;
  }

  function resumeInterruptedLiteratureExam(code) {
    const cStr = String(code || '').trim();
    const targetExam = (window.LiteratureStudio && window.LiteratureStudio.findExamByCode(cStr)) || null;
    if (!targetExam) return false;
    switchSubject('literature');
    const nameInput = document.getElementById('lobbyNameInput');
    const classInput = document.getElementById('lobbyClassInput');
    const prof = (() => { try { return JSON.parse(localStorage.getItem('omr_student_profile') || '{}'); } catch (_) { return {}; } })();
    const sName = (nameInput && nameInput.value.trim()) || prof.name || 'Thí sinh Heliora';
    const sClass = (classInput && classInput.value.trim()) || prof.className || '10A1';
    const session = window.LiteratureStudio.DraftStore.getActiveSession();
    state.assignedTicket = {
      name: sName,
      className: sClass,
      sbd: (prof && prof.sbd) || '400100',
      targetCode: String(targetExam.code)
    };
    state.answers = { part1: {}, part2: {}, part3: {}, part4: {}, selfScore: {}, literature: { p1: "", p2: "" } };
    state.isSubmitted = false;
    state.results = null;
    if (session && session.examCode === String(targetExam.code) && session.startedAt && session.durationSecs) {
      const elapsed = Math.floor((Date.now() - session.startedAt) / 1000);
      const rem = Math.max(60, Number(session.durationSecs) - Math.max(0, elapsed));
      state._litResumeRemainingSecs = rem;
    }
    enterExamRoom();
    showToast(`Đã khôi phục phiên làm bài Mã ${targetExam.code} và bản nháp gần nhất!`);
    return true;
  }

  // Initialize
  function init() {
    setupLobbyEvents();
    setupExamRoomEvents();
    loadProfileFromStorage();
    const adminCfg = (window.SiteAdmin && typeof window.SiteAdmin.getConfig === 'function')
      ? window.SiteAdmin.getConfig()
      : null;
    const defSubj = (adminCfg && adminCfg.features && adminCfg.features.defaultSubject) || 'math';
    const savedSubject = localStorage.getItem('omr_selected_subject') || defSubj;
    let validSubj = ['math', 'physics', 'chemistry', 'biology', 'english', 'literature'].includes(savedSubject) ? savedSubject : 'math';
    if (adminCfg && adminCfg.features && adminCfg.features.subjects && adminCfg.features.subjects[validSubj] === false) {
      validSubj = [defSubj, 'math', 'physics', 'chemistry', 'biology', 'english', 'literature'].find(s => s && adminCfg.features.subjects[s] !== false) || 'math';
    }
    switchSubject(validSubj);

    // Reload recovery for interrupted active Literature exam session
    if (window.LiteratureStudio && window.LiteratureStudio.DraftStore) {
      const activeLit = window.LiteratureStudio.DraftStore.getActiveSession();
      if (activeLit && activeLit.examCode && (!activeLit.updatedAt || (Date.now() - activeLit.updatedAt) < 12 * 3600 * 1000)) {
        resumeInterruptedLiteratureExam(activeLit.examCode);
      }
    }
  }

  function loadProfileFromStorage() {
    try {
      const saved = JSON.parse(localStorage.getItem('omr_student_profile') || '{}');
      if (saved.name) {
        const nameInput = document.getElementById('lobbyNameInput');
        if (nameInput) nameInput.value = saved.name;
      }
      if (saved.className) {
        const classInput = document.getElementById('lobbyClassInput');
        if (classInput) classInput.value = saved.className;
      }
    } catch (e) {}
  }

  function renderLobbyExamList() {
    const listEl = document.getElementById('lobbyExamsList');
    if (!listEl) return;
    const hiddenSet = getSiteHiddenCodesSet();
    const adminView = isSiteAdminUser();
    const exams = getAvailableExams().filter(e => !e.isPrivate && (!e.adminOnly || adminView) && e.code !== '1013' && e.code !== '2020' && e.code !== '3012' && !hiddenSet.has(String(e.code)));
    const isPhys = state.currentSubject === 'physics';
    const isEng = state.currentSubject === 'english';
    const isLit = state.currentSubject === 'literature';

    const bestMap = (window.StudyHub && typeof window.StudyHub.getExamBestMap === 'function')
      ? window.StudyHub.getExamBestMap()
      : {};

    listEl.innerHTML = exams.map(e => {
      const qCount = isLit ? 2 : ((e.part1 ? e.part1.length : 0) + (e.part2 ? e.part2.length : 0) + (e.part3 ? e.part3.length : 0) + (e.part4 ? e.part4.length : 0));
      const mins = e.timeMinutes || (isPhys || isLit ? 45 : (isEng ? 40 : 90));
      const best = bestMap[e.code];
      const bestHtml = best !== undefined
        ? `<span class="sc ok">${Number(best).toFixed(1)}đ</span>`
        : `<span class="sc">Chưa làm</span>`;
      const subBadge = e.number
        ? `<span class="no">Đề ${String(e.number).padStart(2, '0')}</span>`
        : (['1011', '1012'].includes(String(e.code)) ? `<span class="no">Tuần 22</span>` : '<span class="no"></span>');

      return `
        <button type="button" data-pick-code="${e.code}" class="exam-code-card">
          <span class="cd">${e.code}</span>
          ${subBadge}
          <span class="inf"><span>${qCount} ${isLit ? 'bài viết' : 'câu'}</span><span>${mins} phút</span></span>
          ${bestHtml}
        </button>
      `;
    }).join('');

    listEl.querySelectorAll('[data-pick-code]').forEach(btn => {
      btn.addEventListener('click', () => {
        const code = btn.getAttribute('data-pick-code');
        startExamByCode(code);
      });
    });
  }

  function startExamByCode(code) {
    const cStr = String(code || '').trim();
    if (cStr === '1013') {
      switchSubject('math');
      return startPractice1013();
    }
    if (cStr === '2020') {
      switchSubject('physics');
      return startPractice2020();
    }
    if (['3012', '3013', '3014', '3015'].includes(cStr)) {
      switchSubject('english');
      return startPracticeSbtExam(cStr);
    }
    if (isLitCode(cStr)) switchSubject('literature');
    else if (cStr.startsWith('30')) switchSubject('english');
    else if (cStr.startsWith('20') || cStr === '2999') switchSubject('physics');
    else if (cStr.startsWith('50')) switchSubject('chemistry');
    else if (cStr.startsWith('60')) switchSubject('biology');
    else if (cStr.startsWith('10')) switchSubject('math');

    if (!checkExamLoginGate()) return;
    if (MOCK_HK1_CODES.indexOf(cStr) >= 0 && !window.MOCK_HK1_LOADED) {
      loadMockHk1Exams().then(ok => { if (ok) startExamByCode(cStr); else showToast('Không tải được đề thi thử'); });
      return;
    }
    const exams = getAvailableExams();
    let selectedExam = exams.find(e => String(e.code) === cStr);
    // Đề chỉ quản trị viên mở (đề thi thử): học sinh chỉ nhận qua phòng thi
    if (selectedExam && selectedExam.adminOnly && !isSiteAdminUser()) selectedExam = null;
    if (!selectedExam) {
      showToast(`Không tìm thấy mã đề ${cStr}`);
      return;
    }

    const nameInput = document.getElementById('lobbyNameInput');
    const classInput = document.getElementById('lobbyClassInput');
    let name = nameInput ? nameInput.value.trim() : "";
    let className = classInput ? classInput.value.trim() : "";
    if (!name) {
      name = "Thí sinh tự do";
      if (!className) className = "10A1";
      if (nameInput) nameInput.value = name;
      if (classInput) classInput.value = className;
    }
    if (!className) className = "10A";
    try { localStorage.setItem('omr_student_profile', JSON.stringify({ name, className })); } catch (e) {}

    let defMinutes = 90;
    if (state.currentSubject === 'physics' || state.currentSubject === 'literature') defMinutes = 45;
    if (state.currentSubject === 'english') defMinutes = 40;
    const durationMinutes = selectedExam.timeMinutes || defMinutes;
    const totalSecs = scaledExamSeconds(durationMinutes);
    const generatedSbd = generateRandomSbd();
    const adminAuto = Boolean(window.SiteAdmin && typeof window.SiteAdmin.shouldAdminAutoUnlock === 'function' && window.SiteAdmin.shouldAdminAutoUnlock());

    state.assignedTicket = {
      name,
      className,
      sbd: generatedSbd,
      targetCode: String(selectedExam.code)
    };
    state.omrState = {
      studentName: name,
      studentClass: className,
      sbdDigits: adminAuto ? generatedSbd.split('') : ["", "", "", "", "", ""],
      codeDigits: adminAuto ? String(selectedExam.code).split('') : ["", "", "", ""],
      isCodeUnlocked: adminAuto
    };
    state.answers = { part1: {}, part2: {}, part3: {}, part4: {}, selfScore: {}, literature: { p1: "", p2: "" } };
    state.isSubmitted = false;
    state.results = null;
    state.questionFilter = 'all';
    state.timer.totalSeconds = totalSecs;
    state.timer.remainingSeconds = totalSecs;
    state.timer.isRunning = false;

    if (adminAuto) enterExamRoom();
    else showAdmissionModal();
  }

  // Setup Lobby Events
  function setupLobbyEvents() {
    const onLobbyTabClick = (subj) => {
      if (state.currentScreen === 'exam' && !state.isSubmitted) return;
      const cfg = (window.SiteAdmin && typeof window.SiteAdmin.getConfig === 'function') ? window.SiteAdmin.getConfig() : null;
      if (cfg && cfg.features && cfg.features.subjects && cfg.features.subjects[subj] === false) {
        showToast('Môn học này hiện đang được Quản trị viên tạm ẩn trong SiteAdmin.');
        return;
      }
      if (subj === 'literature') {
        const lh = document.getElementById('litLobbyHubHost');
        if (lh) delete lh.dataset.mountedSubj;
      }
      switchSubject(subj);
    };
    const tabMath = document.getElementById('subjectTabMath');
    if (tabMath) {
      tabMath.addEventListener('click', () => onLobbyTabClick('math'));
    }
    const tabPhys = document.getElementById('subjectTabPhysics');
    if (tabPhys) {
      tabPhys.addEventListener('click', () => onLobbyTabClick('physics'));
    }
    const tabEng = document.getElementById('subjectTabEnglish');
    if (tabEng) {
      tabEng.addEventListener('click', () => onLobbyTabClick('english'));
    }
    const tabChem = document.getElementById('subjectTabChemistry');
    if (tabChem) {
      tabChem.addEventListener('click', () => onLobbyTabClick('chemistry'));
    }
    const tabBio = document.getElementById('subjectTabBiology');
    if (tabBio) {
      tabBio.addEventListener('click', () => onLobbyTabClick('biology'));
    }
    const tabLit = document.getElementById('subjectTabLiterature');
    if (tabLit) {
      tabLit.addEventListener('click', () => onLobbyTabClick('literature'));
    }

    const startBtn = document.getElementById('lobbyStartBtn');
    if (startBtn) {
      startBtn.addEventListener('click', () => handleStartExam(false));
    }

    const quickStartBtn = document.getElementById('lobbyQuickStartBtn');
    if (quickStartBtn) {
      quickStartBtn.addEventListener('click', () => {
        handleStartExam(true);
      });
    }

    const instantModeChk = document.getElementById('lobbyInstantModeChk');
    if (instantModeChk) {
      instantModeChk.checked = !!state.instantFeedbackMode;
      instantModeChk.addEventListener('change', () => {
        if (instantModeChk.checked && window.SiteAdmin && typeof window.SiteAdmin.shouldLockInstantMode === 'function' && window.SiteAdmin.shouldLockInstantMode()) {
          instantModeChk.checked = false;
          state.instantFeedbackMode = false;
          showToast('🔒 Quản trị viên đang ép chế độ Thi Thật (khóa Ôn tập tức thì).');
          return;
        }
        state.instantFeedbackMode = !!instantModeChk.checked;
        showToast(state.instantFeedbackMode
          ? '📖 Đã bật Chế độ Ôn tập: Xem đáp án & lời giải ngay sau khi chọn!'
          : '⏱️ Chế độ Thi thật: Chỉ hiện đáp án sau khi nộp bài.');
      });
    }

    // Button to enter Exam 1013 (40 MCQ ABCD questions from original file)
    const practiceBtn = document.getElementById('lobbyPractice1013Btn');
    if (practiceBtn) {
      practiceBtn.addEventListener('click', startPractice1013);
    }

    // Button to enter Exam 2020 (40 MCQ ABCD questions from Physics review file)
    const practice2020Btn = document.getElementById('lobbyPractice2020Btn');
    if (practice2020Btn) {
      practice2020Btn.addEventListener('click', startPractice2020);
    }

    // Buttons to enter SBT English 10 Unit 4 Suite (3012 - 3015)
    ['3012', '3013', '3014', '3015'].forEach(code => {
      const btn = document.getElementById('lobbyPractice' + code + 'Btn');
      if (btn) {
        btn.addEventListener('click', () => startPracticeSbtExam(code));
      }
    });


    // Fullscreen buttons
    const reEnterFsBtn = document.getElementById('reEnterFullscreenBtn');
    if (reEnterFsBtn) {
      reEnterFsBtn.addEventListener('click', () => {
        requestExamFullscreen();
        stopAlarmSiren();
        if (lockdownTimerId) {
          clearInterval(lockdownTimerId);
          lockdownTimerId = null;
        }
        const lockdownModal = document.getElementById('fullscreenLockdownModal');
        if (lockdownModal) {
          lockdownModal.classList.add('hidden');
          lockdownModal.classList.remove('flex');
        }
      });
    }

    const toggleFsBtn = document.getElementById('toggleFullscreenBtn');
    if (toggleFsBtn) {
      toggleFsBtn.addEventListener('click', () => {
        if (!document.fullscreenElement && !document.webkitFullscreenElement) {
          requestExamFullscreen(true);
        } else {
          exitExamFullscreen();
        }
      });
    }

    // Modal Admission Ticket Confirm Button
    const confirmTicketBtn = document.getElementById('confirmTicketBtn');
    if (confirmTicketBtn) {
      confirmTicketBtn.addEventListener('click', enterExamRoom);
    }
  }

  // Start Practice Exam 1013 Flow (40 MCQ ABCD questions from original file)
  function startPractice1013() {
    if (!checkExamLoginGate()) return;
    if (window.CloudAuth && typeof window.CloudAuth.checkGate === 'function' && !window.CloudAuth.checkGate('specialExams', 'Đề Ôn Luyện Trọng Tâm 1013 (40 Câu)')) return;
    const nameInput = document.getElementById('lobbyNameInput');
    const classInput = document.getElementById('lobbyClassInput');

    let name = nameInput ? nameInput.value.trim() : "";
    let className = classInput ? classInput.value.trim() : "";

    if (!name) name = "Học sinh ôn luyện";
    if (!className) className = "10A";

    localStorage.setItem('omr_student_profile', JSON.stringify({ name, className }));

    const generatedSbd = generateRandomSbd();

    state.assignedTicket = {
      name: name,
      className: className,
      sbd: generatedSbd,
      targetCode: "1013"
    };

    state.omrState = {
      studentName: name,
      studentClass: className,
      sbdDigits: generatedSbd.split(''),
      codeDigits: ["1", "0", "1", "3"],
      isCodeUnlocked: true // Practice mode is instantly unlocked
    };

    state.answers = { part1: {}, part2: {}, part3: {}, part4: {}, selfScore: {}, literature: { p1: "", p2: "" } };
    state.isSubmitted = false;
    state.results = null;
    state.timer.totalSeconds = scaledExamSeconds(40);
    state.timer.remainingSeconds = state.timer.totalSeconds;
    state.timer.isRunning = false;

    // Switch screen from Lobby to Exam Room
    document.getElementById('lobbyScreen').classList.add('hidden');
    document.getElementById('examRoomScreen').classList.remove('hidden');
    document.body.classList.add('in-exam');
    if (window.OMR_ANTICHEAT_ENABLED) document.body.classList.add('anti-cheat-on');
    state.currentScreen = 'exam';
    requestScreenWakeLock();
    trapMobileNavigation();

    updatePinBadge();
    renderExamWatermark();
    renderOmrSheet();
    checkAndRenderExamPaper();
    requestExamFullscreen();
    switchMobileTab('exam');
    const banner = document.getElementById('omrMobileLockBanner');
    if (banner) banner.classList.add('hidden');
    startTimer();

    window.scrollTo({ top: 0, behavior: 'smooth' });
    showToast("Đã tải ĐỀ ÔN LUYỆN 1013 (40 câu trắc nghiệm ABCD từ file gốc)!");
  }

  // Button to enter Exam 2020 (40 MCQ ABCD questions from Physics review file)
  function startPractice2020() {
    if (!checkExamLoginGate()) return;
    if (window.CloudAuth && typeof window.CloudAuth.checkGate === 'function' && !window.CloudAuth.checkGate('specialExams', 'Đề Ôn Luyện Động Học 2020 (40 Câu)')) return;
    const nameInput = document.getElementById('lobbyNameInput');
    const classInput = document.getElementById('lobbyClassInput');

    let name = nameInput ? nameInput.value.trim() : "";
    let className = classInput ? classInput.value.trim() : "";

    if (!name) name = "Học sinh ôn luyện";
    if (!className) className = "10A";

    localStorage.setItem('omr_student_profile', JSON.stringify({ name, className }));

    const generatedSbd = generateRandomSbd();

    state.assignedTicket = {
      name: name,
      className: className,
      sbd: generatedSbd,
      targetCode: "2020"
    };

    state.omrState = {
      studentName: name,
      studentClass: className,
      sbdDigits: generatedSbd.split(''),
      codeDigits: ["2", "0", "2", "0"],
      isCodeUnlocked: true // Practice mode is instantly unlocked
    };

    state.answers = { part1: {}, part2: {}, part3: {}, part4: {}, selfScore: {}, literature: { p1: "", p2: "" } };
    state.isSubmitted = false;
    state.results = null;
    state.timer.totalSeconds = scaledExamSeconds(40);
    state.timer.remainingSeconds = state.timer.totalSeconds;
    state.timer.isRunning = false;

    // Switch screen from Lobby to Exam Room
    document.getElementById('lobbyScreen').classList.add('hidden');
    document.getElementById('examRoomScreen').classList.remove('hidden');
    document.body.classList.add('in-exam');
    if (window.OMR_ANTICHEAT_ENABLED) document.body.classList.add('anti-cheat-on');
    state.currentScreen = 'exam';
    requestScreenWakeLock();
    trapMobileNavigation();

    updatePinBadge();
    renderExamWatermark();
    renderOmrSheet();
    checkAndRenderExamPaper();
    requestExamFullscreen();
    switchMobileTab('exam');
    const banner = document.getElementById('omrMobileLockBanner');
    if (banner) banner.classList.add('hidden');
    startTimer();

    window.scrollTo({ top: 0, behavior: 'smooth' });
    showToast("Đã tải ĐỀ ÔN LUYỆN 2020 (40 câu trắc nghiệm ABCD từ tài liệu ôn tập Tuần 20)!");
  }

  // Start Practice Exam 3012 Flow (Đề Ôn Tập Trúng Tủ SBT Unit 4 Tách Riêng Độc Lập)
  function startPracticeSbtExam(code) {
    if (!checkExamLoginGate()) return;
    if (window.CloudAuth && typeof window.CloudAuth.checkGate === 'function' && !window.CloudAuth.checkGate('specialExams', `Bộ Đề Trúng Tủ SBT (${code})`)) return;
    const nameInput = document.getElementById('lobbyNameInput');
    const classInput = document.getElementById('lobbyClassInput');

    let name = nameInput ? nameInput.value.trim() : "";
    let className = classInput ? classInput.value.trim() : "";

    if (!name) name = "Học sinh ôn luyện";
    if (!className) className = "10A";

    localStorage.setItem('omr_student_profile', JSON.stringify({ name, className }));

    const generatedSbd = generateRandomSbd();

    state.currentSubject = 'english';
    try {
      localStorage.setItem('omr_selected_subject', 'english');
    } catch (e) {}

    state.assignedTicket = {
      name: name,
      className: className,
      sbd: generatedSbd,
      targetCode: String(code)
    };

    state.omrState = {
      studentName: name,
      studentClass: className,
      sbdDigits: generatedSbd.split(''),
      codeDigits: String(code).split(''),
      isCodeUnlocked: true // Practice mode is instantly unlocked
    };

    state.answers = { part1: {}, part2: {}, part3: {}, part4: {}, selfScore: {}, literature: { p1: "", p2: "" } };
    state.isSubmitted = false;
    state.results = null;
    const sbtSecs = scaledExamSeconds(40);
    state.timer.totalSeconds = sbtSecs;
    state.timer.remainingSeconds = sbtSecs;
    state.timer.isRunning = false;

    // Switch screen from Lobby to Exam Room
    document.getElementById('lobbyScreen').classList.add('hidden');
    document.getElementById('examRoomScreen').classList.remove('hidden');
    document.body.classList.add('in-exam');
    if (window.OMR_ANTICHEAT_ENABLED) document.body.classList.add('anti-cheat-on');
    state.currentScreen = 'exam';
    requestScreenWakeLock();
    trapMobileNavigation();

    updatePinBadge();
    renderExamWatermark();
    renderOmrSheet();
    checkAndRenderExamPaper();
    requestExamFullscreen();
    switchMobileTab('exam');
    const banner = document.getElementById('omrMobileLockBanner');
    if (banner) banner.classList.add('hidden');
    startTimer();

    window.scrollTo({ top: 0, behavior: 'smooth' });
    showToast(`Đã tải ĐỀ ÔN TẬP TRÚNG TỦ ${code} (Bám sát 100% SBT Unit 4 & Ma trận CLR)!`);
  }

  function startPractice3012() { startPracticeSbtExam('3012'); }
  function startPractice3013() { startPracticeSbtExam('3013'); }
  function startPractice3014() { startPracticeSbtExam('3014'); }
  function startPractice3015() { startPracticeSbtExam('3015'); }

  // Start Exam Flow (Picks random exam from available pool)
  function handleStartExam(autoFillName = false) {
    if (!checkExamLoginGate()) return;
    const nameInput = document.getElementById('lobbyNameInput');
    const classInput = document.getElementById('lobbyClassInput');

    let name = nameInput ? nameInput.value.trim() : "";
    let className = classInput ? classInput.value.trim() : "";

    if (!name) {
      name = "Thí sinh tự do";
      if (!className) className = "10A1";
      if (nameInput) nameInput.value = name;
      if (classInput) classInput.value = className;
      showToast("Đã tự động khởi tạo hồ sơ: Thí sinh tự do (10A1)");
    }
    if (!className) className = "10A";

    // Save to profile
    localStorage.setItem('omr_student_profile', JSON.stringify({ name, className }));

    // Pick a random exam code from available official exams
    const hiddenSet = getSiteHiddenCodesSet();
    const exams = getAvailableExams().filter(e => !e.isPrivate && e.code !== '1013' && e.code !== '2020' && e.code !== '3012' && !hiddenSet.has(String(e.code)));
    if (exams.length === 0) {
      alert("Chưa nạp được dữ liệu đề thi! Vui lòng tải lại trang.");
      return;
    }
    const randomIndex = Math.floor(Math.random() * exams.length);
    const selectedExam = exams[randomIndex];
    const generatedSbd = generateRandomSbd();
    let defMinutes = 90;
    if (state.currentSubject === 'physics') defMinutes = 45;
    if (state.currentSubject === 'english') defMinutes = 40;
    if (state.currentSubject === 'literature') defMinutes = 45;
    const durationMinutes = selectedExam.timeMinutes || defMinutes;
    const totalSecs = scaledExamSeconds(durationMinutes);
    const adminAuto = Boolean(window.SiteAdmin && typeof window.SiteAdmin.shouldAdminAutoUnlock === 'function' && window.SiteAdmin.shouldAdminAutoUnlock());

    state.assignedTicket = {
      name: name,
      className: className,
      sbd: generatedSbd,
      targetCode: selectedExam.code
    };

    // Prepare fresh OMR state
    state.omrState = {
      studentName: name,
      studentClass: className,
      sbdDigits: adminAuto ? generatedSbd.split('') : ["", "", "", "", "", ""],
      codeDigits: adminAuto ? String(selectedExam.code).split('') : ["", "", "", ""],
      isCodeUnlocked: adminAuto
    };

    state.answers = { part1: {}, part2: {}, part3: {}, part4: {}, selfScore: {}, literature: { p1: "", p2: "" } };
    state.isSubmitted = false;
    state.results = null;
    state.timer.totalSeconds = totalSecs;
    state.timer.remainingSeconds = totalSecs;
    state.timer.isRunning = false;

    if (adminAuto) enterExamRoom();
    else showAdmissionModal();
  }

  function showAdmissionModal() {
    const ticket = state.assignedTicket;
    const isPhys = state.currentSubject === 'physics' || ticket.targetCode.startsWith('20');
    const isEng = state.currentSubject === 'english' || ticket.targetCode.startsWith('30');
    const isLit = state.currentSubject === 'literature' || isLitCode(ticket.targetCode);
    let subName = 'Toán học 10 (Thời gian: 90 phút)';
    if (String(ticket.targetCode).startsWith('50')) subName = 'Hóa học 10 (Thời gian: 90 phút)';
    if (String(ticket.targetCode).startsWith('60')) subName = 'Sinh học 10 (Thời gian: 90 phút)';
    if (isPhys) subName = 'Vật lí 10 (Thời gian: 45 phút)';
    if (isEng) subName = 'Tiếng Anh 10 - Unit 4 & 5 (Thời gian: 40 phút)';
    if (isLit) {
      const exObj = getCurrentExam();
      const mins = (exObj && exObj.timeMinutes) || 45;
      subName = `Ngữ văn 10 (${mins} phút)`;
    }
    const subEl = document.getElementById('ticketSubjectName');
    if (subEl) subEl.innerText = subName;

    document.getElementById('ticketStudentName').innerText = ticket.name;
    document.getElementById('ticketStudentClass').innerText = ticket.className;
    document.getElementById('ticketSbd').innerText = ticket.sbd;
    document.getElementById('ticketExamCode').innerText = ticket.targetCode;

    const modal = document.getElementById('admissionModal');
    if (modal) {
      modal.classList.remove('hidden');
      modal.classList.add('flex');
      modal.style.display = 'flex';
      modal.style.pointerEvents = 'auto';
    }
    playSuccessChime();
  }

  function enterExamRoom() {
    const modal = document.getElementById('admissionModal');
    if (modal) {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
      modal.style.display = 'none';
      modal.style.pointerEvents = 'none';
    }

    // Switch screen from Lobby to Exam Room
    document.getElementById('lobbyScreen').classList.add('hidden');
    document.getElementById('examRoomScreen').classList.remove('hidden');
    document.body.classList.add('in-exam');
    state.currentScreen = 'exam';
    state.questionFilter = 'all';

    // Update floating pin card
    updatePinBadge();

    // Render OMR Sheet (blank 4 digits code matrix)
    renderOmrSheet();

    // In Literature exam, auto-unlock so student can write immediately!
    const examNow = getCurrentExam();
    const isLitNow = (state.currentSubject === 'literature') || (examNow && isLitCode(examNow.code));
    const isPhysNow = !isLitNow && ((state.currentSubject === 'physics') || (examNow && examNow.code && String(examNow.code).startsWith('20')));
    const isEngNow = !isLitNow && !isPhysNow && ((state.currentSubject === 'english') || (examNow && examNow.code && String(examNow.code).startsWith('30')));

    if (isLitNow) {
      state.omrState.isCodeUnlocked = true;
      if (state.assignedTicket && state.assignedTicket.targetCode) {
        state.omrState.codeDigits = state.assignedTicket.targetCode.split('');
      }
    }

    // Honor configured exam timeMinutes strictly for Literature; preserve STEM defaults
    const ticketCode = state.assignedTicket ? String(state.assignedTicket.targetCode) : '';
    let exactDurationSecs = 90 * 60;
    if (isLitNow) {
      exactDurationSecs = ((examNow && examNow.timeMinutes) ? Number(examNow.timeMinutes) : 45) * 60;
    } else if (isPhysNow || ticketCode.startsWith('20')) {
      exactDurationSecs = 45 * 60;
    } else if (isEngNow || ticketCode.startsWith('30') || (examNow && examNow.code === '1013')) {
      exactDurationSecs = 40 * 60;
    } else if (examNow && examNow.timeMinutes) {
      exactDurationSecs = examNow.timeMinutes * 60;
    }

    const activeDuration = (isLitNow && state._litResumeRemainingSecs > 0)
      ? state._litResumeRemainingSecs
      : exactDurationSecs;
    state._litResumeRemainingSecs = 0;

    if (isLitNow && window.LiteratureStudio && window.LiteratureStudio.DraftStore && examNow) {
      window.LiteratureStudio.DraftStore.setActiveSession({
        examCode: String(examNow.code),
        startedAt: Date.now(),
        durationSecs: activeDuration
      });
    }

    // Cancel any previous timer to ensure clean start
    if (state.timer.intervalId) {
      clearInterval(state.timer.intervalId);
      state.timer.intervalId = null;
    }
    state.timer.isRunning = false;
    state.examStartTime = Date.now();
    state.timer.totalSeconds = exactDurationSecs;
    state.timer.remainingSeconds = activeDuration;
    state.timer.targetEndTime = Date.now() + activeDuration * 1000;

    // Render Exam Paper
    checkAndRenderExamPaper();

    // On mobile screens: if locked, show OMR sheet first so user can bubble code!
    if (window.innerWidth < 1024) {
      if (!state.omrState.isCodeUnlocked) {
        switchMobileTab('omr');
        const tipEl = document.getElementById('omrTargetCodeTip');
        if (tipEl) tipEl.innerText = state.assignedTicket.targetCode;
        const banner = document.getElementById('omrMobileLockBanner');
        if (banner) banner.classList.remove('hidden');
      } else {
        switchMobileTab('exam');
      }
    } else {
      switchMobileTab('exam');
    }

    // Immediately update and start exam timer!
    updateTimerDisplay();
    startTimer();

    // Request Fullscreen
    requestExamFullscreen();

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (window.CasioExam) {
      window.CasioExam.closeAll();
      window.CasioExam.syncFloatingPosition();
    }
    if (isLitNow) {
      showToast(`Đã mở Đề ${state.assignedTicket.targetCode}. Bản nháp được tự động lưu liên tục!`);
    } else {
      showToast(`Đã phát mã đề [${state.assignedTicket.targetCode}]. Thời gian làm bài đang tính! Hãy tô 4 chữ số trên phiếu OMR để mở đề thi!`);
    }
  }

  function updatePinBadge() {
    const ticket = state.assignedTicket;
    const badgeEl = document.getElementById('pinStudentInfo');
    if (badgeEl) {
      const is1013 = ticket.targetCode === '1013';
      const is2020 = ticket.targetCode === '2020';
      const is3012 = ticket.targetCode === '3012';
      badgeEl.innerHTML = `
        <div class="flex flex-nowrap items-center gap-1.5 text-[11px] whitespace-nowrap">
          <span class="truncate max-w-[140px]"><b>${ticket.name}</b> (${ticket.className})</span>
          <span class="text-slate-400">•</span>
          <span>SBD <b class="font-mono text-blue-700">${ticket.sbd}</b></span>
          ${is3012 ? `
            <b class="font-mono text-emerald-800 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-300 font-bold">SBT 3012</b>
          ` : is2020 ? `
            <b class="font-mono text-indigo-800 bg-indigo-50 px-1.5 py-0.5 rounded border border-indigo-300 font-bold">Đề 2020</b>
          ` : is1013 ? `
            <b class="font-mono text-emerald-800 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-300 font-bold">Đề 1013</b>
          ` : `
            <span class="px-1.5 py-0.5 rounded bg-amber-50 border border-amber-300 font-mono font-bold text-amber-700">Mã ${ticket.targetCode}</span>
          `}
        </div>
      `;
    }
  }

  // Check if student has bubbled the correct 4 digits code
  function checkAndRenderExamPaper() {
    const bubbledCode = state.omrState.codeDigits.join('');
    const targetCode = state.assignedTicket.targetCode;

    const sealedContainer = document.getElementById('examSealedNotice');
    const questionsContainer = document.getElementById('examQuestions');
    const examHeaderBadge = document.getElementById('examCodeBadge');
    const examTitleEl = document.getElementById('examTitle');

    if (bubbledCode === targetCode) {
      // CODE IS CORRECT -> UNLOCK EXAM!
      const banner = document.getElementById('omrMobileLockBanner');
      if (banner) banner.classList.add('hidden');

      if (!state.omrState.isCodeUnlocked) {
        state.omrState.isCodeUnlocked = true;
        playSuccessChime();
        showToast("🎉 Mã đề chính xác! Đề thi đã mở niêm phong. Bắt đầu tính giờ làm bài.");
        const curEx = getCurrentExam();
        if (curEx && curEx.timeMinutes) {
          const expectedSecs = scaledExamSeconds(curEx.timeMinutes);
          if (state.timer.totalSeconds !== expectedSecs) {
            state.timer.totalSeconds = expectedSecs;
            state.timer.remainingSeconds = expectedSecs;
            state.timer.targetEndTime = Date.now() + expectedSecs * 1000;
            updateTimerDisplay();
          }
        }
        startTimer();

        // On mobile, if student was on OMR tab to fill the code, auto-switch to Exam tab!
        if (window.innerWidth < 1024) {
          setTimeout(() => switchMobileTab('exam'), 400);
        }
      }

      if (sealedContainer) sealedContainer.classList.add('hidden');
      if (questionsContainer) questionsContainer.classList.remove('hidden');

      const exam = getCurrentExam();
      if (examTitleEl) examTitleEl.innerText = exam.title;
      if (examHeaderBadge) examHeaderBadge.innerText = `Mã đề: ${exam.code}`;

      renderQuestions(exam);
      if (state.currentSubject !== 'literature' && !isLitCode(exam && exam.code)) {
        renderMath();
      }
    } else {
      // CODE NOT FILLED OR WRONG
      state.omrState.isCodeUnlocked = false;
      if (sealedContainer) sealedContainer.classList.remove('hidden');
      if (questionsContainer) questionsContainer.classList.add('hidden');
      const navBar = document.getElementById('examQuestionNavBar');
      if (navBar) navBar.classList.add('hidden');

      const sealMsg = document.getElementById('sealStatusMessage');
      if (sealMsg) {
        if (bubbledCode.length === 4 && bubbledCode !== targetCode) {
          playBeep(320, 0.14);
          sealMsg.innerHTML = `
            <span class="text-rose-600 font-bold">⚠️ Mã đề bạn vừa tô là [${bubbledCode}], không khớp với mã đề bạn được phát là [${targetCode}]!</span><br>
            <span class="text-slate-500 text-xs">Hãy kiểm tra lại thẻ dự thi và tô lại đúng 4 cột số trên phiếu OMR.</span>
          `;
        } else {
          sealMsg.innerHTML = `
            <span class="text-slate-700 font-semibold">Đề thi đang được niêm phong.</span><br>
            <span class="text-slate-500 text-xs">Vui lòng dùng bút chì tô đúng 4 chữ số của Mã đề thi <b class="text-blue-600 font-mono text-sm">[${targetCode}]</b> vào Phiếu trả lời bên phải để mở khóa đề.</span>
          `;
        }
      }
    }

    updateProgress();
  }

  // Mobile Tab Switcher (Exam Paper vs OMR Sheet)
  function switchMobileTab(tab) {
    state.mobileTab = tab;
    const examCol = document.getElementById('examColumn');
    const omrCol = document.getElementById('omrColumn');
    const tabExamBtn = document.getElementById('mobileTabExamBtn');
    const tabOmrBtn = document.getElementById('mobileTabOmrBtn');
    const fabLabel = document.getElementById('mobileFabLabel');
    const fabBtn = document.getElementById('mobileFabToggleBtn');

    if (tab === 'exam') {
      if (examCol) {
        examCol.classList.remove('mobile-tab-hidden');
        examCol.classList.add('mobile-tab-active');
      }
      if (omrCol) {
        omrCol.classList.remove('mobile-tab-active');
        omrCol.classList.add('mobile-tab-hidden');
      }
      if (tabExamBtn) tabExamBtn.classList.add('is-active');
      if (tabOmrBtn) tabOmrBtn.classList.remove('is-active');

      if (fabLabel) fabLabel.innerText = "Mở Phiếu OMR";
      if (fabBtn) {
        fabBtn.className = "fab-attention px-4 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-xs rounded-full shadow-xl flex items-center gap-2 border-2 border-white transition-all transform active:scale-95";
        fabBtn.innerHTML = `
          <i data-lucide="edit-3" class="w-4 h-4"></i>
          <span id="mobileFabLabel">Mở Phiếu OMR</span>
          <span id="mobileFabBadge" class="bg-white text-blue-700 text-[10px] px-1.5 py-0.5 rounded-full font-mono font-bold shadow-2xs">${getMobileAnsweredBadgeText()}</span>
        `;
      }
    } else {
      if (omrCol) {
        omrCol.classList.remove('mobile-tab-hidden');
        omrCol.classList.add('mobile-tab-active');
      }
      if (examCol) {
        examCol.classList.remove('mobile-tab-active');
        examCol.classList.add('mobile-tab-hidden');
      }
      if (tabOmrBtn) tabOmrBtn.classList.add('is-active');
      if (tabExamBtn) tabExamBtn.classList.remove('is-active');

      if (fabLabel) fabLabel.innerText = "Xem Đề Bài";
      if (fabBtn) {
        fabBtn.className = "px-4 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold text-xs rounded-full shadow-xl flex items-center gap-2 border-2 border-white transition-all transform active:scale-95";
        fabBtn.innerHTML = `
          <i data-lucide="file-text" class="w-4 h-4"></i>
          <span id="mobileFabLabel">Xem Đề Bài</span>
          <span id="mobileFabBadge" class="bg-white text-emerald-800 text-[10px] px-1.5 py-0.5 rounded-full font-mono font-bold shadow-2xs">${getMobileAnsweredBadgeText()}</span>
        `;
      }
    }

    if (window.lucide) window.lucide.createIcons();
  }

  function getMobileAnsweredBadgeText() {
    const exam = getCurrentExam();
    if (!exam) return "0/22";
    if (state.currentSubject === 'literature' || isLitCode(exam.code)) return "Ngữ văn";
    if (exam.code === '1013' || (exam.part1 && exam.part1.length > 12 && (!exam.part2 || exam.part2.length === 0))) {
      const answered = Object.keys(state.answers.part1).length;
      return `${answered}/${exam.part1.length}`;
    }
    const p1Len = exam.part1 ? exam.part1.length : 12;
    const p2Len = exam.part2 ? exam.part2.length : 4;
    const p3Len = exam.part3 ? exam.part3.length : 6;
    const total = p1Len + p2Len + p3Len;

    let answered = Object.keys(state.answers.part1).length;
    for (let i = 1; i <= p2Len; i++) {
      if (state.answers.part2[i] && Object.keys(state.answers.part2[i]).length === 4) answered++;
    }
    for (let i = 1; i <= p3Len; i++) {
      if (isPart3Answered(i)) answered++;
    }
    return `${answered}/${total}`;
  }

  function handleBackToLobby() {
    if (!state.isSubmitted && inProctoredRoom() && state.currentScreen === 'exam') {
      if (!confirm('Em đang thi trong phòng có giám thị. Thoát khỏi bài sẽ được báo cho giám thị (bài đã tô vẫn được giữ, vào lại phòng để làm tiếp). Vẫn thoát?')) return;
      try { if (window.OMR_RoomGuard) window.OMR_RoomGuard.report('left_exam'); } catch (e) {}
    }
    document.body.classList.remove('pl-in-room');
    const isLitMode = state.currentSubject === 'literature' || document.body.classList.contains('lit-active-room');
    if (!state.isSubmitted) {
      const msg = isLitMode
        ? "Bản nháp bài viết của bạn ĐÃ ĐƯỢC LƯU AN TOÀN và có thể viết tiếp bất kỳ lúc nào. Quay về Trang chủ?"
        : "Bạn có muốn quay về Trang chủ? Tiến trình làm bài hiện tại sẽ dừng lại.";
      if (!confirm(msg)) {
        return;
      }
    }

    if (window.LiteratureStudio && window.LiteratureStudio.Workspace) {
      window.LiteratureStudio.Workspace.unmount();
    }
    document.body.classList.remove('lit-active-room', 'lit-zen-mode');
    if (state.isSubmitted && window.LiteratureStudio && window.LiteratureStudio.DraftStore) {
      window.LiteratureStudio.DraftStore.clearActiveSession();
    }

    // 1. Stop exam timers
    if (state.timer.intervalId) {
      clearInterval(state.timer.intervalId);
      state.timer.intervalId = null;
    }
    state.timer.isRunning = false;

    // 2. Hide Exam Room Screen, show Lobby Screen
    const examRoom = document.getElementById('examRoomScreen');
    const lobby = document.getElementById('lobbyScreen');
    if (examRoom) examRoom.classList.add('hidden');
    if (lobby) lobby.classList.remove('hidden');
    document.body.classList.remove('in-exam');
    state.currentScreen = 'lobby';
    state.assignedTicket = { name: "", className: "", sbd: "", targetCode: "" };

    // Ensure admission modal is reset
    const admitModal = document.getElementById('admissionModal');
    if (admitModal) {
      admitModal.classList.add('hidden');
      admitModal.classList.remove('flex');
      admitModal.style.display = 'none';
      admitModal.style.pointerEvents = 'none';
    }

    // 3. Close Result Modal and ensure it never blocks clicks
    const resModal = document.getElementById('resultModal');
    if (resModal) {
      resModal.classList.add('hidden');
      resModal.classList.remove('flex');
      resModal.style.display = 'none';
    }

    // 4. Close tool overlays & hide exam navigator
    if (window.CasioExam) {
      window.CasioExam.closeAll();
    }
    const navBar = document.getElementById('examQuestionNavBar');
    if (navBar) navBar.classList.add('hidden');

    // 5. Exit exam fullscreen, anti-cheat locks & watermarks
    exitExamFullscreen();
    removeExamWatermark();

    // 6. Refresh Lobby components
    renderLobbyExamList();
    if (window.StudyHub && typeof window.StudyHub.refreshLobbySnapshot === 'function') {
      window.StudyHub.refreshLobbySnapshot();
    }
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }

    // 7. Scroll to top of lobby
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Setup Exam Room Events
  function setupExamRoomEvents() {
    // Mobile Tab Switchers
    const tabExamBtn = document.getElementById('mobileTabExamBtn');
    if (tabExamBtn) tabExamBtn.addEventListener('click', () => switchMobileTab('exam'));

    const tabOmrBtn = document.getElementById('mobileTabOmrBtn');
    if (tabOmrBtn) tabOmrBtn.addEventListener('click', () => switchMobileTab('omr'));

    const fabBtn = document.getElementById('mobileFabToggleBtn');
    if (fabBtn) {
      fabBtn.addEventListener('click', () => {
        switchMobileTab(state.mobileTab === 'exam' ? 'omr' : 'exam');
      });
    }

    const goToOmrBtn = document.getElementById('goToOmrForCodeBtn');
    if (goToOmrBtn) {
      goToOmrBtn.addEventListener('click', () => {
        switchMobileTab('omr');
        const codeMatrix = document.getElementById('omrCodeMatrix');
        if (codeMatrix) codeMatrix.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    }
    // Back to Lobby button
    const backBtn = document.getElementById('backToLobbyBtn');
    const returnBtn = document.getElementById('returnToLobbyBtn');
    if (backBtn) backBtn.addEventListener('click', handleBackToLobby);
    if (returnBtn) returnBtn.addEventListener('click', handleBackToLobby);

    // Auto-fill code button (Helper for quick test)
    const autoFillCodeBtn = document.getElementById('autoFillCodeBtn');
    if (autoFillCodeBtn) {
      autoFillCodeBtn.addEventListener('click', () => {
        // Phòng thi: thí sinh phải TỰ TÔ mã đề, không có tô nhanh
        if (inProctoredRoom() || document.body.classList.contains('pl-in-room')) {
          showToast('Trong phòng thi, em phải tự tô 4 chữ số mã đề trên phiếu.');
          return;
        }
        state.omrState.codeDigits = state.assignedTicket.targetCode.split('');
        state.omrState.sbdDigits = state.assignedTicket.sbd.split('');
        renderOmrSheet();
        checkAndRenderExamPaper();
      });
    }

    // New Exam / Draw Another Exam Code
    const drawNewExamBtn = document.getElementById('drawNewExamBtn');
    if (drawNewExamBtn) {
      drawNewExamBtn.addEventListener('click', () => {
        if (inProctoredRoom() || document.body.classList.contains('pl-in-room')) return;
        if (confirm("Bạn có muốn bốc một mã đề thi ngẫu nhiên mới?")) {
          handleStartExam(true);
        }
      });
    }

    // Submit Exam
    const submitBtn = document.getElementById('submitExamBtn');
    if (submitBtn) {
      submitBtn.addEventListener('click', () => submitExam(false));
    }

    
  // Timer pause/resume
    const pauseBtn = document.getElementById('pauseTimerBtn');
    if (pauseBtn) {
      pauseBtn.addEventListener('click', toggleTimerPause);
    }

    // Reset current exam answers
    const resetBtn = document.getElementById('resetExamBtn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        if (confirm("Làm lại đề này từ đầu? Tất cả các câu trả lời sẽ được xóa trắng.")) {
          const exam = getCurrentExam();
          const durationSecs = (exam && exam.timeMinutes) ? exam.timeMinutes * 60 : ((state.currentSubject === 'physics' || state.currentSubject === 'literature') ? 45 * 60 : (state.currentSubject === 'english' ? 40 * 60 : 90 * 60));
          state.answers = { part1: {}, part2: {}, part3: {}, part4: {}, selfScore: {}, literature: { p1: "", p2: "" } };
          state.isSubmitted = false;
          state.results = null;
          state.timer.totalSeconds = durationSecs;
          state.timer.remainingSeconds = durationSecs;
          if ((state.currentSubject === 'literature' || (exam && isLitCode(exam.code))) && window.LiteratureStudio && window.LiteratureStudio.Workspace) {
            window.LiteratureStudio.Workspace.resetDomInputs(exam.code);
          }
          updateTimerDisplay();
          renderOmrSheet();
          checkAndRenderExamPaper();
        }
      });
    }

    // Sound toggle
    const soundToggle = document.getElementById('soundToggleBtn');
    if (soundToggle) {
      soundToggle.addEventListener('click', () => {
        state.settings.soundEnabled = !state.settings.soundEnabled;
        soundToggle.innerHTML = state.settings.soundEnabled 
          ? `<i data-lucide="volume-2" class="w-4 h-4 text-emerald-600"></i>` 
          : `<i data-lucide="volume-x" class="w-4 h-4 text-slate-400"></i>`;
        if (window.lucide) window.lucide.createIcons();
        showToast(state.settings.soundEnabled ? "Đã bật âm thanh" : "Đã tắt âm thanh");
      });
    }

    // Font size controls
    const incFont = document.getElementById('incFontSizeBtn');
    const decFont = document.getElementById('decFontSizeBtn');
    if (incFont && decFont) {
      incFont.addEventListener('click', () => {
        state.settings.fontSize = Math.min(22, state.settings.fontSize + 1);
        document.getElementById('examPaperContainer').style.fontSize = `${state.settings.fontSize}px`;
      });
      decFont.addEventListener('click', () => {
        state.settings.fontSize = Math.max(13, state.settings.fontSize - 1);
        document.getElementById('examPaperContainer').style.fontSize = `${state.settings.fontSize}px`;
      });
    }

    // Print button
    const printBtn = document.getElementById('printExamBtn');
    if (printBtn) {
      printBtn.addEventListener('click', () => window.print());
    }

    // Close result modal
    const closeResBtn = document.getElementById('closeResultModalBtn');
    if (closeResBtn) {
      closeResBtn.addEventListener('click', () => {
        viewSolutions();
      });
    }

    // View History Modal
    const historyBtn = document.getElementById('viewHistoryBtn');
    if (historyBtn) historyBtn.addEventListener('click', showHistoryModal);

    const closeHistoryBtn = document.getElementById('closeHistoryModalBtn');
    if (closeHistoryBtn) {
      closeHistoryBtn.addEventListener('click', () => {
        document.getElementById('historyModal').classList.add('hidden');
        document.getElementById('historyModal').classList.remove('flex');
      });
    }
  }

  function ensureOmrPanels() {
    const omrScroll = document.getElementById('omrScrollContainer');
    if (!omrScroll || typeof omrScroll.appendChild !== 'function' || typeof omrScroll.insertBefore !== 'function') {
      return { omrScroll, stdPanel: null, litPanel: null };
    }
    let stdPanel = document.getElementById('omrStandardPanel');
    let litPanel = document.getElementById('omrLiteraturePanel');
    if (!stdPanel) {
      stdPanel = document.createElement('div');
      stdPanel.id = 'omrStandardPanel';
      stdPanel.className = 'space-y-4';
      while (omrScroll.firstChild) {
        const ch = omrScroll.firstChild;
        if (ch.id === 'omrLiteraturePanel') break;
        stdPanel.appendChild(ch);
      }
      omrScroll.insertBefore(stdPanel, omrScroll.firstChild);
    }
    if (!litPanel) {
      litPanel = document.createElement('div');
      litPanel.id = 'omrLiteraturePanel';
      litPanel.className = 'hidden space-y-4';
      omrScroll.appendChild(litPanel);
    }
    return { omrScroll, stdPanel, litPanel };
  }

  // Render OMR Sheet / Literature Writing Atelier
  function renderOmrSheet() {
    const exam = getCurrentExam();
    const isLit = (state.currentSubject === 'literature') || (exam && isLitCode(exam.code));
    const isEng = !isLit && ((state.currentSubject === 'english') || (exam && exam.code && exam.code.startsWith('30')));
    const isPractice40 = !isLit && !isEng && (exam.code === '1013');
    const isPhys = !isLit && ((state.currentSubject === 'physics') || (exam && exam.code && exam.code.startsWith('20')));

    const litHost = document.getElementById('literatureStudioHost');
    const stemGrid = document.getElementById('stemExamWorkspace');
    const mobSwitch = document.getElementById('mobileTabSwitcher');

    if (isLit && litHost && window.LiteratureStudio && window.LiteratureStudio.Workspace) {
      document.body.classList.add('lit-active-room');
      if (mobSwitch) mobSwitch.classList.add('hidden');
      if (stemGrid) stemGrid.classList.add('hidden');
      litHost.classList.remove('hidden');
      window.LiteratureStudio.Workspace.mount(litHost, exam, {
        onSubmitExam: () => submitExam(),
        onBackToLobby: () => handleBackToLobby(),
        onResetExam: () => {
          const resetEl = document.getElementById('resetExamBtn');
          if (resetEl) resetEl.click();
        },
        getTimerText: () => {
          const tm = document.getElementById('examTimer');
          return (tm && tm.innerText) ? tm.innerText : ((exam && exam.timeMinutes ? exam.timeMinutes : 45) + ':00');
        },
        getStudentMeta: () => state.assignedTicket || {}
      });
      return;
    }

    document.body.classList.remove('lit-active-room', 'lit-zen-mode');
    if (litHost) litHost.classList.add('hidden');
    if (mobSwitch) mobSwitch.classList.remove('hidden');
    if (stemGrid) stemGrid.classList.remove('hidden');

    const { omrScroll, stdPanel, litPanel } = ensureOmrPanels();
    if (litPanel) litPanel.classList.add('hidden');
    if (stdPanel) stdPanel.classList.remove('hidden');

    const p1Title = document.getElementById('omrPart1Title');
    const p1Score = document.getElementById('omrPart1Score');
    const p2Container = document.getElementById('omrPart2Container');
    const p3Container = document.getElementById('omrPart3Container');
    const p3Title = document.getElementById('omrPart3Title');
    const p3Score = document.getElementById('omrPart3Score');

    const scO = getExamScoring(exam);
    if (scO) {
      if (p1Title) p1Title.innerText = `PHẦN I • CHỌN ĐÁP ÁN (${scO.n1} CÂU)`;
      if (p1Score) p1Score.innerText = `${fmtPt(scO.p1Max)} điểm`;
      if (p2Container) p2Container.classList.remove('hidden');
      if (p3Container) p3Container.classList.remove('hidden');
      if (p3Title) p3Title.innerText = `PHẦN III • TRẢ LỜI NGẮN (${scO.n3} CÂU)`;
      if (p3Score) p3Score.innerText = `${fmtPt(scO.p3Max)} điểm`;
    } else if (isEng) {
      if (p1Title) p1Title.innerText = "TRẮC NGHIỆM TIẾNG ANH 10 (40 CÂU ABCD)";
      if (p1Score) p1Score.innerText = "10.0 điểm";
      if (p2Container) p2Container.classList.add('hidden');
      if (p3Container) p3Container.classList.add('hidden');
    } else if (isPractice40) {
      if (p1Title) p1Title.innerText = "PHẦN TRẮC NGHIỆM ABCD (40 CÂU)";
      if (p1Score) p1Score.innerText = "10.0 điểm";
      if (p2Container) p2Container.classList.add('hidden');
      if (p3Container) p3Container.classList.add('hidden');
    } else if (isPhys) {
      if (p1Title) p1Title.innerText = "PHẦN I • CHỌN ĐÁP ÁN (18 CÂU)";
      if (p1Score) p1Score.innerText = "4.5 điểm";
      if (p2Container) p2Container.classList.remove('hidden');
      if (p3Container) p3Container.classList.remove('hidden');
      if (p3Title) p3Title.innerText = "PHẦN III • TRẢ LỜI NGẮN (3 CÂU)";
      if (p3Score) p3Score.innerText = "1.5 điểm";
    } else {
      const p1Count = exam.part1 ? exam.part1.length : 12;
      const p3Count = exam.part3 ? exam.part3.length : 6;
      if (p1Title) p1Title.innerText = `PHẦN I • CHỌN ĐÁP ÁN (${p1Count} CÂU)`;
      if (p1Score) p1Score.innerText = "3.0 điểm";
      if (p2Container) p2Container.classList.remove('hidden');
      if (p3Container) p3Container.classList.remove('hidden');
      if (p3Title) p3Title.innerText = `PHẦN III • TRẢ LỜI NGẮN (${p3Count} CÂU)`;
      if (p3Score) p3Score.innerText = "3.0 điểm";
    }

    renderStudentInfoSection();
    renderPart1Omr();
    if (!isPractice40) {
      renderPart2Omr();
      renderPart3Omr();
    }
  }

  // Render Information & 4-digit Code Matrix on OMR Sheet
  
  // ================= LITERATURE WRITING DESK & DIAGNOSTICS =================
  function renderLiteratureWritingDesk(container, exam) {
    if (!container || !exam) return;
    const p1Text = state.answers.literature?.p1 || "";
    const p2Text = state.answers.literature?.p2 || "";
    const p1Words = window.LiteratureGrader ? window.LiteratureGrader.countWords(p1Text) : 0;
    const p2Words = window.LiteratureGrader ? window.LiteratureGrader.countWords(p2Text) : 0;
    const curTab = state.litTab || 1;

    container.innerHTML = `
      <div class="space-y-4">
        <!-- Student Info Header -->
        <div class="p-3 bg-white border border-slate-200 rounded-xl shadow-xs flex items-center justify-between text-xs">
          <div>
            <span class="text-slate-500">Thí sinh:</span>
            <b class="text-slate-800 ml-1">${state.assignedTicket?.name || 'Thí sinh'}</b>
            <span class="text-slate-400 mx-1">•</span>
            <span class="text-slate-500">SBD:</span>
            <b class="font-mono text-rose-700 ml-1">${state.assignedTicket?.sbd || '100000'}</b>
          </div>
          <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-100 text-rose-800 border border-rose-200">
            MÃ ĐỀ: ${exam.code}
          </span>
        </div>

        <!-- Tab Selector: Câu 1 vs Câu 2 -->
        <div class="flex items-center gap-1.5 p-1 bg-slate-100 rounded-2xl border border-slate-200 shadow-inner">
          <button id="litTabBtn1" type="button" onclick="window.switchLitTab(1)"
                  class="flex-1 py-2.5 px-3 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer ${curTab === 1 ? 'bg-white text-rose-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'}">
            <span>📖 Câu 1: Đoạn thơ</span>
            <span id="litTab1Badge" class="text-[10px] px-1.5 py-0.2 rounded-full font-mono font-bold ${p1Words >= 135 && p1Words <= 180 ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-700'}">${p1Words}c</span>
          </button>
          <button id="litTabBtn2" type="button" onclick="window.switchLitTab(2)"
                  class="flex-1 py-2.5 px-3 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer ${curTab === 2 ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'}">
            <span>💡 Câu 2: Nghị luận XH</span>
            <span id="litTab2Badge" class="text-[10px] px-1.5 py-0.2 rounded-full font-mono font-bold ${p2Words >= 135 && p2Words <= 180 ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-700'}">${p2Words}c</span>
          </button>
        </div>

        <!-- Pane Câu 1 -->
        <div id="litPane1" class="space-y-3 ${curTab === 1 ? '' : 'hidden'}">
          <div class="flex items-center justify-between text-xs">
            <span class="font-bold text-slate-700 flex items-center gap-1">
              <span>Đoạn văn Câu 1:</span>
              <span class="text-rose-600 font-normal">Cảm nhận đoạn thơ (~150 chữ)</span>
            </span>
            <span id="litP1CountBadge" class="font-mono text-xs font-bold px-2.5 py-0.5 rounded-full border ${getWordBadgeClass(p1Words)}">
              ${p1Words} / 150 chữ
            </span>
          </div>
          <textarea id="litP1Input" rows="12"
                    class="w-full p-3.5 rounded-xl border border-slate-300 text-sm leading-relaxed text-slate-800 placeholder-slate-400 focus:border-rose-500 focus:ring-2 focus:ring-rose-100 outline-none transition font-sans shadow-xs"
                    placeholder="Viết đoạn văn khoảng 150 chữ cảm nhận đoạn thơ tại đây...&#10;Lưu ý: Viết liền mạch, KHÔNG nhấn Enter xuống dòng giữa bài để tránh mất điểm hình thức.">${p1Text}</textarea>
          
          <div class="flex flex-wrap items-center justify-between gap-2 pt-1">
            <button type="button" onclick="window.diagnoseLitParagraph(1)"
                    class="px-3.5 py-2 bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-700 hover:to-pink-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-md shadow-rose-200 active:scale-95 transition cursor-pointer">
              <i data-lucide="sparkles" class="w-3.5 h-3.5"></i>
              <span>Chẩn đoán lỗi & Chấm điểm thử</span>
            </button>
            <button type="button" onclick="window.toggleLitSample(1)"
                    class="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold flex items-center gap-1.5 transition cursor-pointer border border-slate-200">
              <i data-lucide="eye" class="w-3.5 h-3.5"></i>
              <span>Đoạn văn mẫu 9.0+</span>
            </button>
          </div>

          <!-- Diagnostics Box for P1 -->
          <div id="litP1DiagBox" class="hidden p-3.5 rounded-xl border text-xs space-y-2.5 shadow-xs"></div>
          <!-- Sample Box for P1 -->
          <div id="litP1SampleBox" class="hidden p-4 rounded-xl bg-amber-50/90 border border-amber-300 text-xs text-slate-900 leading-relaxed space-y-2 shadow-xs">
            <div class="font-bold text-amber-950 flex items-center justify-between border-b border-amber-200 pb-1.5">
              <span>Đoạn văn tham khảo chuẩn 9.0+ (Mùa xuân chín / Đoạn thơ):</span>
              <span class="font-mono text-[10px] text-amber-800">Dung lượng: ~170 từ</span>
            </div>
            <div class="italic text-slate-800 lit-poem-text">${(exam.part1?.sampleParagraph || "").normalize('NFC')}</div>
          </div>
        </div>

        <!-- Pane Câu 2 -->
        <div id="litPane2" class="space-y-3 ${curTab === 2 ? '' : 'hidden'}">
          <div class="flex items-center justify-between text-xs">
            <span class="font-bold text-slate-700 flex items-center gap-1">
              <span>Đoạn văn Câu 2:</span>
              <span class="text-indigo-600 font-normal">Nghị luận xã hội (~150 chữ)</span>
            </span>
            <span id="litP2CountBadge" class="font-mono text-xs font-bold px-2.5 py-0.5 rounded-full border ${getWordBadgeClass(p2Words)}">
              ${p2Words} / 150 chữ
            </span>
          </div>
          <textarea id="litP2Input" rows="12"
                    class="w-full p-3.5 rounded-xl border border-slate-300 text-sm leading-relaxed text-slate-800 placeholder-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none transition font-sans shadow-xs"
                    placeholder="Viết đoạn văn khoảng 150 chữ bàn về vấn đề xã hội tại đây...&#10;Lưu ý: Bám sát trọng tâm đề bài (${exam.part2?.focusLabel || 'Ý nghĩa / Tác hại / Giải pháp'}) và không ngắt dòng.">${p2Text}</textarea>
          
          <div class="flex flex-wrap items-center justify-between gap-2 pt-1">
            <button type="button" onclick="window.diagnoseLitParagraph(2)"
                    class="px-3.5 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-md shadow-indigo-200 active:scale-95 transition cursor-pointer">
              <i data-lucide="sparkles" class="w-3.5 h-3.5"></i>
              <span>Chẩn đoán lỗi & Chấm điểm thử</span>
            </button>
            <button type="button" onclick="window.toggleLitSample(2)"
                    class="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold flex items-center gap-1.5 transition cursor-pointer border border-slate-200">
              <i data-lucide="eye" class="w-3.5 h-3.5"></i>
              <span>Đoạn văn mẫu 9.0+</span>
            </button>
          </div>

          <!-- Diagnostics Box for P2 -->
          <div id="litP2DiagBox" class="hidden p-3.5 rounded-xl border text-xs space-y-2.5 shadow-xs"></div>
          <!-- Sample Box for P2 -->
          <div id="litP2SampleBox" class="hidden p-4 rounded-xl bg-indigo-50/90 border border-indigo-300 text-xs text-slate-900 leading-relaxed space-y-2 shadow-xs">
            <div class="font-bold text-indigo-950 flex items-center justify-between border-b border-indigo-200 pb-1.5">
              <span>Đoạn văn tham khảo chuẩn 9.0+ (${exam.part2?.topic || ''}):</span>
              <span class="font-mono text-[10px] text-indigo-800">Dung lượng: ~170 từ</span>
            </div>
            <div class="italic text-slate-800 lit-poem-text">${(exam.part2?.sampleParagraph || "").normalize('NFC')}</div>
          </div>
        </div>
      </div>
    `;

    // Attach real-time input listeners
    const inp1 = document.getElementById('litP1Input');
    if (inp1) {
      inp1.addEventListener('input', (e) => {
        if (!state.answers.literature) state.answers.literature = { p1: "", p2: "" };
        state.answers.literature.p1 = e.target.value;
        const count = window.LiteratureGrader ? window.LiteratureGrader.countWords(e.target.value) : 0;
        const badge = document.getElementById('litP1CountBadge');
        if (badge) {
          badge.className = `font-mono text-xs font-bold px-2.5 py-0.5 rounded-full border ${getWordBadgeClass(count)}`;
          badge.innerText = `${count} / 150 chữ`;
        }
        const tabBadge = document.getElementById('litTab1Badge');
        if (tabBadge) tabBadge.innerText = `${count}c`;
        updateProgress();
      });
    }

    const inp2 = document.getElementById('litP2Input');
    if (inp2) {
      inp2.addEventListener('input', (e) => {
        if (!state.answers.literature) state.answers.literature = { p1: "", p2: "" };
        state.answers.literature.p2 = e.target.value;
        const count = window.LiteratureGrader ? window.LiteratureGrader.countWords(e.target.value) : 0;
        const badge = document.getElementById('litP2CountBadge');
        if (badge) {
          badge.className = `font-mono text-xs font-bold px-2.5 py-0.5 rounded-full border ${getWordBadgeClass(count)}`;
          badge.innerText = `${count} / 150 chữ`;
        }
        const tabBadge = document.getElementById('litTab2Badge');
        if (tabBadge) tabBadge.innerText = `${count}c`;
        updateProgress();
      });
    }

    if (window.lucide) window.lucide.createIcons({ root: container });
  }

  function getWordBadgeClass(count) {
    if (count < 100) return 'bg-rose-50 text-rose-700 border-rose-200';
    if (count < 135) return 'bg-amber-50 text-amber-700 border-amber-200';
    if (count <= 180) return 'bg-emerald-50 text-emerald-700 border-emerald-300 ring-1 ring-emerald-200';
    return 'bg-rose-50 text-rose-700 border-rose-300';
  }

  window.switchLitTab = function(tab) {
    state.litTab = tab;
    const p1 = document.getElementById('litPane1');
    const p2 = document.getElementById('litPane2');
    const btn1 = document.getElementById('litTabBtn1');
    const btn2 = document.getElementById('litTabBtn2');

    if (tab === 1) {
      if (p1) p1.classList.remove('hidden');
      if (p2) p2.classList.add('hidden');
      if (btn1) {
        btn1.className = "flex-1 py-2.5 px-3 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer bg-white text-rose-700 shadow-sm";
      }
      if (btn2) {
        btn2.className = "flex-1 py-2.5 px-3 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer text-slate-600 hover:text-slate-900";
      }
    } else {
      if (p1) p1.classList.add('hidden');
      if (p2) p2.classList.remove('hidden');
      if (btn1) {
        btn1.className = "flex-1 py-2.5 px-3 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer text-slate-600 hover:text-slate-900";
      }
      if (btn2) {
        btn2.className = "flex-1 py-2.5 px-3 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer bg-white text-indigo-700 shadow-sm";
      }
    }
    if (window.lucide) window.lucide.createIcons();
  };

  // ====== LITERATURE GRADER v2 UI HELPERS ======
  const litEsc = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const LIT_CRITERIA = [
    { key: 'format', label: 'Hình thức', max: 0.5 },
    { key: 'focus', label: 'Trọng tâm', max: 0.5 },
    { key: 'content', label: 'Nội dung', max: 2.5 },
    { key: 'expression', label: 'Diễn đạt', max: 1.0 },
    { key: 'creativity', label: 'Cảm xúc & Sáng tạo', max: 0.5 }
  ];
  const LIT_CRIT_NAME = { format: 'Hình thức', focus: 'Trọng tâm', content: 'Nội dung', expression: 'Diễn đạt', creativity: 'Sáng tạo', integrity: 'Liêm chính' };

  function litCriteriaBars(r) {
    return LIT_CRITERIA.map(c => {
      const got = (r.breakdown && typeof r.breakdown[c.key] === 'number') ? r.breakdown[c.key] : 0;
      const pct = Math.max(0, Math.min(100, Math.round(got / c.max * 100)));
      const bar = pct >= 85 ? 'bg-emerald-500' : (pct >= 60 ? 'bg-blue-500' : (pct >= 35 ? 'bg-amber-500' : 'bg-rose-500'));
      return `
        <div class="flex items-center gap-2 text-[11px]">
          <span class="w-28 shrink-0 text-slate-600 font-semibold">${c.label}</span>
          <div class="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden"><div class="h-2 ${bar}" style="width:${pct}%"></div></div>
          <span class="w-16 text-right font-mono font-bold text-slate-800">${got.toFixed(2)}/${c.max.toFixed(1)}</span>
        </div>`;
    }).join('');
  }

  function litPlanHtml(r) {
    if (!r.plan || !r.plan.length) return '';
    return `
      <div class="p-2.5 rounded-lg bg-indigo-50 border border-indigo-200">
        <div class="font-bold text-indigo-900 mb-1">🚀 ${r.plan.length} việc nên sửa để tăng điểm nhiều nhất</div>
        <ol class="space-y-1 list-decimal pl-4 text-[11px] text-indigo-950">
          ${r.plan.map(p => `<li><span class="font-mono font-bold text-indigo-700">+${Number(p.gain).toFixed(2)}đ</span> <b>${litEsc(LIT_CRIT_NAME[p.criterion] || '')}:</b> ${litEsc(p.action)}</li>`).join('')}
        </ol>
      </div>`;
  }

  window.diagnoseLitParagraph = function(qId) {
    const exam = getCurrentExam();
    if (!exam || !window.LiteratureGrader) return;
    const textVal = qId === 1 ? (state.answers.literature?.p1 || "") : (state.answers.literature?.p2 || "");
    const qData = qId === 1 ? exam.part1 : exam.part2;
    const type = qId === 1 ? 'cam_nhan_tho' : 'nghi_luan_xa_hoi';

    // Chẩn đoán khi đang làm bài: không áp dụng trần điểm chép mẫu để tránh nhầm; vẫn cảnh báo bên dưới
    const r = window.LiteratureGrader.gradeParagraph(textVal, type, qData);
    const boxEl = document.getElementById(qId === 1 ? 'litP1DiagBox' : 'litP2DiagBox');
    if (!boxEl) return;
    boxEl.classList.remove('hidden');

    const scoreColor = r.totalScore >= 4.0 ? 'text-emerald-700 bg-emerald-50 border-emerald-300' :
                       (r.totalScore >= 3.0 ? 'text-blue-700 bg-blue-50 border-blue-300' : 'text-amber-700 bg-amber-50 border-amber-300');

    // Điểm mạnh
    const strengthsHtml = (r.strengths && r.strengths.length) ? `
      <div class="p-2.5 rounded-lg bg-emerald-50 border border-emerald-200">
        <div class="font-bold text-emerald-900 mb-1">✅ Điểm mạnh</div>
        <ul class="space-y-0.5 text-[11px] text-emerald-950 list-disc pl-4">${r.strengths.map(x => `<li>${litEsc(x)}</li>`).join('')}</ul>
      </div>` : '';

    // Mất điểm ở đâu
    const dedHtml = (r.deductions && r.deductions.length) ? `
      <div class="p-2.5 rounded-lg bg-white border border-slate-200">
        <div class="font-bold text-slate-800 mb-1">📉 Mất điểm ở đâu?</div>
        <ul class="space-y-0.5 text-[11px] text-slate-700">
          ${r.deductions.slice(0, 6).map(d => `<li><span class="font-mono font-bold text-rose-600">−${Number(d.lost).toFixed(2)}</span> <b>${litEsc(LIT_CRIT_NAME[d.criterion] || d.criterion)}:</b> ${litEsc(d.reason)}</li>`).join('')}
        </ul>
      </div>` : '';

    // Bảng đối chiếu đáp án
    const covIcon = { full: '✅', partial: '🟡', missing: '❌' };
    const kindName = { meaning: 'Nội dung', art: 'Nghệ thuật', idea: 'Luận điểm' };
    const covHtml = (r.coverage && r.coverage.length) ? `
      <div class="p-2.5 rounded-lg bg-white border border-slate-200">
        <div class="font-bold text-slate-800 mb-1">🎯 Đối chiếu đáp án của đề</div>
        <ul class="space-y-1 text-[11px] text-slate-700">
          ${r.coverage.map(c => `<li class="flex gap-1.5"><span>${covIcon[c.status] || '•'}</span><span><b class="text-slate-500">${kindName[c.kind] || ''}:</b> ${litEsc(c.label)}</span></li>`).join('')}
        </ul>
        <div class="mt-1 text-[10px] text-slate-400">✅ đã đủ ý · 🟡 mới chạm một phần · ❌ chưa có (đáp án chỉ để đối chiếu, em có thể diễn đạt bằng lời khác)</div>
      </div>` : '';

    // Danh sách lỗi
    let issuesHtml = (r.issues || []).map(iss => `
      <div class="p-2.5 rounded-lg border ${iss.severity === 'high' ? 'bg-rose-50 border-rose-300 text-rose-950' : (iss.severity === 'medium' ? 'bg-amber-50 border-amber-300 text-amber-950' : 'bg-slate-50 border-slate-300 text-slate-800')}">
        <div class="font-bold flex items-center gap-1 mb-0.5"><span>${iss.severity === 'high' ? '⛔' : (iss.severity === 'medium' ? '⚠️' : 'ℹ️')}</span><span>${litEsc(iss.title)}</span></div>
        ${iss.quote ? `<div class="text-[11px] font-mono bg-white/70 px-1.5 py-0.5 rounded border border-black/5 mb-0.5">“${litEsc(iss.quote)}”</div>` : ''}
        <div class="text-[11px] leading-relaxed">${litEsc(iss.message)}</div>
        ${iss.suggestion ? `<div class="mt-1 text-[11px] font-semibold text-slate-700">👉 Gợi ý: ${litEsc(iss.suggestion)}</div>` : ''}
      </div>`).join('');
    if (r.repetitions && r.repetitions.length) {
      issuesHtml += r.repetitions.map(rep => `
        <div class="p-2.5 rounded-lg bg-orange-50 border border-orange-300 text-orange-950">
          <div class="font-bold mb-0.5">🔁 Lặp từ: <span class="font-mono bg-white px-1.5 rounded border border-orange-300 text-orange-800">"${litEsc(rep.word)}" (${rep.count} lần)</span></div>
          ${rep.synonyms && rep.synonyms.length ? `<div class="text-[11px] font-semibold text-orange-900">👉 Thay bằng: <i>${rep.synonyms.map(litEsc).join(', ')}</i></div>` : '<div class="text-[11px]">Hãy đổi cách diễn đạt để câu văn sinh động hơn.</div>'}
        </div>`).join('');
    }
    if (!issuesHtml) {
      issuesHtml = `<div class="p-2.5 bg-emerald-50 border border-emerald-200 rounded-lg text-emerald-800 flex items-center gap-2"><span>🎉</span><span>Không phát hiện lỗi đáng kể. Rất tốt!</span></div>`;
    }

    const m = r.metrics || {};
    const metricsHtml = `<div class="text-[10px] text-slate-500 flex flex-wrap gap-x-3 gap-y-0.5">
      <span>${m.words || r.wordCount} chữ</span>${m.sentences ? `<span>${m.sentences} câu</span>` : ''}${m.avgSentence ? `<span>~${m.avgSentence} chữ/câu</span>` : ''}
      ${m.analysisChains != null ? `<span>Chuỗi phân tích: ${m.analysisChains}</span>` : ''}${m.artDevices != null ? `<span>Biện pháp nghệ thuật: ${m.artDevices}</span>` : ''}
      ${m.evidence && m.evidence.length ? `<span>Dẫn chứng: ${m.evidence.slice(0, 3).map(litEsc).join(', ')}</span>` : ''}
    </div>`;

    boxEl.className = `p-3.5 rounded-xl border text-xs space-y-2.5 shadow-xs ${r.totalScore >= 3.5 ? 'bg-slate-50 border-slate-200' : 'bg-amber-50/40 border-amber-200'}`;
    boxEl.innerHTML = `
      <div class="flex items-center justify-between gap-2 pb-2 border-b border-slate-200">
        <span class="font-bold uppercase tracking-wider text-slate-800 flex items-center gap-1">
          <i data-lucide="clipboard-check" class="w-4 h-4 text-indigo-600"></i>
          <span>Chấm điểm tự động</span>
          <span class="normal-case text-[10px] font-semibold px-1.5 py-0.5 rounded bg-indigo-100 text-indigo-700 border border-indigo-200">VIP PRO</span>
        </span>
        <span class="flex items-center gap-1.5">
          <span class="text-[11px] font-bold text-slate-600">${litEsc(r.level || '')}</span>
          <span class="font-mono font-black text-sm px-2.5 py-0.5 rounded-lg border ${scoreColor}">${r.totalScore.toFixed(2)} / 5.0đ</span>
        </span>
      </div>
      <div class="space-y-1">${litCriteriaBars(r)}</div>
      ${litPlanHtml(r)}
      ${dedHtml}
      ${covHtml}
      ${strengthsHtml}
      <div class="space-y-1.5">${issuesHtml}</div>
      ${metricsHtml}
      <div class="text-[11px] text-slate-600 italic bg-white p-2 rounded-lg border border-slate-200"><b>Nhận xét:</b> ${litEsc(r.summaryFeedback)}</div>
    `;

    if (window.lucide) window.lucide.createIcons({ root: boxEl });
  };

  window.toggleLitSample = function(qId) {
    const boxEl = document.getElementById(qId === 1 ? 'litP1SampleBox' : 'litP2SampleBox');
    if (!boxEl) return;
    boxEl.classList.toggle('hidden');
  };

  function renderStudentInfoSection() {
    const nameInput = document.getElementById('omrStudentName');
    if (nameInput) nameInput.value = state.omrState.studentName || state.assignedTicket.name;

    const classInput = document.getElementById('omrStudentClass');
    if (classInput) classInput.value = state.omrState.studentClass || state.assignedTicket.className;

    // Render 4-digit code matrix
    const codeContainer = document.getElementById('omrCodeMatrix');
    if (codeContainer) {
      const digits = state.omrState.codeDigits;
      
      let html = `
        <div class="border border-slate-300 rounded-lg p-2 bg-white">
          <div class="text-[11px] font-bold text-center text-slate-700 uppercase mb-1 tracking-wider flex items-center justify-center gap-1">
            <span>MÃ ĐỀ THI</span>
            ${state.omrState.isCodeUnlocked ? '<span class="text-emerald-600 text-xs font-bold">✓ ĐÃ MỞ</span>' : '<span class="text-amber-500 text-xs animate-pulse font-bold">● CẦN TÔ</span>'}
          </div>
          <!-- 4 Display boxes -->
          <div class="grid grid-cols-4 gap-1.5 mb-2">
            ${[0, 1, 2, 3].map(colIdx => `
              <div class="h-7 border-2 ${digits[colIdx] ? 'border-blue-600 bg-blue-50/50 text-blue-900' : 'border-slate-400 bg-slate-50 text-slate-300'} font-mono font-bold text-base flex items-center justify-center rounded">
                ${digits[colIdx] || '_'}
              </div>
            `).join('')}
          </div>
          <!-- 4 Columns of 0-9 Bubbles -->
          <div class="grid grid-cols-4 gap-1.5 text-center">
            ${[0, 1, 2, 3].map(colIdx => {
              const currentVal = digits[colIdx];
              return `
                <div class="flex flex-col gap-1 items-center">
                  ${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(num => {
                    const isFilled = currentVal === String(num);
                    return `
                      <div data-code-col="${colIdx}" data-code-num="${num}"
                           class="code-bubble omr-bubble-sm ${isFilled ? 'filled' : ''}"
                           title="Cột ${colIdx + 1}: Số ${num}">
                        ${num}
                      </div>
                    `;
                  }).join('')}
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `;
      codeContainer.innerHTML = html;

      codeContainer.querySelectorAll('[data-code-col]').forEach(b => {
        b.addEventListener('click', () => {
          if (state.isSubmitted) return;
          const col = parseInt(b.getAttribute('data-code-col'));
          const num = b.getAttribute('data-code-num');
          
          if (state.omrState.codeDigits[col] === num) {
            state.omrState.codeDigits[col] = "";
          } else {
            state.omrState.codeDigits[col] = num;
            playBeep(750, 0.04);
          }
          
          renderStudentInfoSection();
          checkAndRenderExamPaper();
        });
      });
    }

    // Render SBD matrix (6 columns)
    const sbdContainer = document.getElementById('omrSbdMatrix');
    if (sbdContainer) {
      const sbdDigits = state.omrState.sbdDigits;
      let html = `
        <div class="border border-slate-300 rounded-lg p-2 bg-white">
          <div class="text-[11px] font-bold text-center text-slate-700 uppercase mb-1 tracking-wider">
            SỐ BÁO DANH
          </div>
          <div class="grid grid-cols-6 gap-1 mb-2">
            ${[0, 1, 2, 3, 4, 5].map(colIdx => `
              <div class="h-7 border-2 ${sbdDigits[colIdx] ? 'border-slate-800 bg-slate-100 text-slate-900' : 'border-slate-300 bg-slate-50 text-slate-300'} font-mono font-bold text-xs flex items-center justify-center rounded">
                ${sbdDigits[colIdx] || '_'}
              </div>
            `).join('')}
          </div>
          <div class="grid grid-cols-6 gap-1 text-center">
            ${[0, 1, 2, 3, 4, 5].map(colIdx => {
              const currentVal = sbdDigits[colIdx];
              return `
                <div class="flex flex-col gap-1 items-center">
                  ${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(num => {
                    const isFilled = currentVal === String(num);
                    return `
                      <div data-sbd-col="${colIdx}" data-sbd-num="${num}"
                           class="sbd-bubble omr-bubble-sm ${isFilled ? 'filled' : ''}">
                        ${num}
                      </div>
                    `;
                  }).join('')}
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `;
      sbdContainer.innerHTML = html;

      sbdContainer.querySelectorAll('[data-sbd-col]').forEach(b => {
        b.addEventListener('click', () => {
          if (state.isSubmitted) return;
          const col = parseInt(b.getAttribute('data-sbd-col'));
          const num = b.getAttribute('data-sbd-num');
          state.omrState.sbdDigits[col] = (state.omrState.sbdDigits[col] === num) ? "" : num;
          renderStudentInfoSection();
          playBeep(650, 0.04);
        });
      });
    }
  }

  // Render Part 1 OMR
  function renderPart1Omr() {
    const container = document.getElementById('omrPart1Grid');
    if (!container) return;

    const exam = getCurrentExam();
    if (!exam || !Array.isArray(exam.part1)) return;

    const isLargeSet = exam.part1.length > 12;

    const rowsHtml = exam.part1.map(q => {
      const selected = state.answers.part1[q.id];
      const getBubbleClass = (opt) => {
        const isFilled = selected === opt;
        if (state.isSubmitted) {
          if (isFilled && opt === q.answer) return 'is-correct';
          if (isFilled && opt !== q.answer) return 'is-wrong';
          if (!isFilled && opt === q.answer) return 'should-be-correct';
          return '';
        }
        return isFilled ? 'filled' : '';
      };

      return `
        <div id="omr_p1_${q.id}" class="flex items-center justify-between py-0.5 px-1 rounded hover:bg-blue-50/50 transition-colors">
          <span class="font-mono text-xs font-bold text-slate-700 w-5 text-right mr-1 cursor-pointer hover:text-blue-600" 
                onclick="window.scrollToQuestion('q_p1_${q.id}')">
            ${q.id}
          </span>
          <div class="flex items-center gap-1.5">
            ${['A', 'B', 'C', 'D'].map(opt => `
              <div data-p1-bubble="${q.id}" data-opt="${opt}"
                   class="omr-bubble text-[11px] ${getBubbleClass(opt)}">
                ${opt}
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }).join('');

    if (isLargeSet) {
      container.className = "grid grid-cols-1 sm:grid-cols-2 gap-x-2.5 gap-y-0.5";
      container.innerHTML = rowsHtml;
    } else {
      container.className = "space-y-0.5";
      container.innerHTML = rowsHtml;
    }

    container.querySelectorAll('[data-p1-bubble]').forEach(bubble => {
      bubble.addEventListener('click', () => {
        if (state.isSubmitted) return;
        if (!state.omrState.isCodeUnlocked) {
          alert("Vui lòng tô đúng Mã Đề Thi trước để mở đề và bắt đầu làm bài!");
          return;
        }
        const qid = parseInt(bubble.getAttribute('data-p1-bubble'));
        const opt = bubble.getAttribute('data-opt');
        togglePart1Answer(qid, opt);
      });
    });
  }

  // Render Part 2 OMR
  function renderPart2Omr() {
    const container = document.getElementById('omrPart2Grid');
    if (!container) return;

    const exam = getCurrentExam();
    if (!exam || !Array.isArray(exam.part2)) return;

    let html = '';
    exam.part2.forEach(q => {
      const qAnswers = state.answers.part2[q.id] || {};
      html += `
        <div id="omr_p2_${q.id}" class="border border-slate-200 rounded-lg p-2 mb-2 bg-white shadow-xs">
          <div class="flex items-center justify-between mb-1">
            <span class="font-bold text-xs text-indigo-800 cursor-pointer hover:underline"
                  onclick="window.scrollToQuestion('q_p2_${q.id}')">
              Câu ${q.id}
            </span>
            <div class="text-[10px] font-semibold text-slate-500 flex gap-4 pr-1">
              <span>Đ</span>
              <span>S</span>
            </div>
          </div>
          <div class="space-y-1">
            ${(q.statements || []).map(stmt => {
              const userVal = qAnswers[stmt.id];
              const isTrueFilled = userVal === true;
              const isFalseFilled = userVal === false;

              let trueClass = isTrueFilled ? 'filled' : '';
              let falseClass = isFalseFilled ? 'filled' : '';

              if (state.isSubmitted) {
                if (isTrueFilled) {
                  trueClass = stmt.answer === true ? 'is-correct' : 'is-wrong';
                } else if (stmt.answer === true) {
                  trueClass = 'should-be-correct';
                }

                if (isFalseFilled) {
                  falseClass = stmt.answer === false ? 'is-correct' : 'is-wrong';
                } else if (stmt.answer === false) {
                  falseClass = 'should-be-correct';
                }
              }

              return `
                <div class="flex items-center justify-between py-0.5">
                  <span class="text-xs font-semibold text-slate-700 font-mono w-4">${stmt.id})</span>
                  <div class="flex items-center gap-2">
                    <div data-p2-bubble="${q.id}" data-stmt="${stmt.id}" data-val="true"
                         class="omr-bubble text-[11px] ${trueClass}">
                      Đ
                    </div>
                    <div data-p2-bubble="${q.id}" data-stmt="${stmt.id}" data-val="false"
                         class="omr-bubble text-[11px] ${falseClass}">
                      S
                    </div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `;
    });

    container.innerHTML = html;

    container.querySelectorAll('[data-p2-bubble]').forEach(bubble => {
      bubble.addEventListener('click', () => {
        if (state.isSubmitted) return;
        if (!state.omrState.isCodeUnlocked) {
          alert("Vui lòng tô đúng Mã Đề Thi trước để mở đề và bắt đầu làm bài!");
          return;
        }
        const qid = parseInt(bubble.getAttribute('data-p2-bubble'));
        const stmt = bubble.getAttribute('data-stmt');
        const val = bubble.getAttribute('data-val') === 'true';
        setPart2Answer(qid, stmt, val);
      });
    });
  }

  // Helper functions for Part 3 (Dạng tô OMR 4 cột chuẩn Bộ GD&ĐT 2025)
  function getPart3Answer(qid) {
    const arr = state.answers.part3[qid];
    if (!arr) return '';
    if (typeof arr === 'string') return arr.trim();
    if (Array.isArray(arr)) {
      return arr.map(ch => (ch !== null && ch !== undefined ? String(ch).trim() : '')).join('').trim();
    }
    return '';
  }

  function isPart3Answered(qid) {
    return getPart3Answer(qid).length > 0;
  }

  function isPart3Correct(userAns, targetAns) {
    if (Array.isArray(targetAns)) return targetAns.some(t => isPart3Correct(userAns, t));
    if (!userAns || !targetAns) return false;
    const u = String(userAns).trim().replace(',', '.');
    const t = String(targetAns).trim().replace(',', '.');
    if (u === t) return true;
    const numU = parseFloat(u);
    const numT = parseFloat(t);
    if (!isNaN(numU) && !isNaN(numT) && Math.abs(numU - numT) < 1e-4) return true;
    return false;
  }

  function getTargetCols(targetAns) {
    if (targetAns === null || targetAns === undefined) return [null, null, null, null];
    const str = String(targetAns).trim().replace('.', ',');
    const chars = str.split('');
    return [chars[0] || null, chars[1] || null, chars[2] || null, chars[3] || null];
  }

  
  // ================= SPEED ANOMALY DETECTION FOR PART 3 =================
  function checkPart3SpeedAnomaly(qid) {
    const exam = getCurrentExam();
    if (!exam || !Array.isArray(exam.part3)) return;
    const qObj = exam.part3.find(q => q.id === qid);
    if (!qObj) return;

    const currentAnswer = getPart3Answer(qid);
    if (!currentAnswer) return;

    // Xét tính ĐÚNG hay SAI ngay khi thí sinh đánh số
    const isCorrect = isPart3Correct(currentAnswer, qObj.answer);
    if (!isCorrect) {
      // Nếu sai -> không nghi ngờ gian lận
      return;
    }

    if (!state.part3SolvedTimes) state.part3SolvedTimes = {};
    if (state.part3SolvedTimes[qid] && state.part3SolvedTimes[qid].flagged) {
      // Đã cảnh báo câu này rồi, tránh spam khi thí sinh click lại
      return;
    }

    const now = Date.now();
    const startTime = state.examStartTime || now;
    const elapsedFromStart = Math.max(1, Math.floor((now - startTime) / 1000));
    const lastP3Time = state.lastPart3CorrectTimestamp || startTime;
    const elapsedFromLastP3 = Math.max(1, Math.floor((now - lastP3Time) / 1000));

    // Tiêu chí nghi vấn siêu tốc:
    // 1) Giải đúng câu tính toán Phần 3 trong vòng < 20 giây kể từ khi bắt đầu thi
    // HOẶC
    // 2) Giải đúng câu Phần 3 này chỉ cách câu Phần 3 đúng trước đó < 10 giây
    const isTooFast = (elapsedFromStart < 20) || (state.lastPart3CorrectTimestamp && elapsedFromLastP3 < 10);

    if (isTooFast) {
      state.part3SolvedTimes[qid] = {
        elapsedFromStart,
        elapsedFromLastP3,
        answer: currentAnswer,
        flagged: true
      };
      state.lastPart3CorrectTimestamp = now;

      // Hiển thị cảnh báo trực tiếp trên màn hình thí sinh
      showSpeedAnomalyToast(qid, currentAnswer, elapsedFromStart);

      // Gửi sự kiện nghi vấn về Bảng Giám thị
      if (window.Proctor && typeof window.Proctor.notifySpeedAnomaly === 'function') {
        window.Proctor.notifySpeedAnomaly({
          qid,
          answer: currentAnswer,
          elapsedSecs: elapsedFromStart,
          deltaSecs: elapsedFromLastP3
        });
      }
    } else {
      state.part3SolvedTimes[qid] = {
        elapsedFromStart,
        elapsedFromLastP3,
        answer: currentAnswer,
        flagged: false
      };
      state.lastPart3CorrectTimestamp = now;
    }
  }

  function showSpeedAnomalyToast(qid, ans, secs) {
    let toast = document.getElementById('speedAnomalyToast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'speedAnomalyToast';
      toast.className = 'fixed top-16 left-1/2 transform -translate-x-1/2 z-50 max-w-md w-[92%] bg-gradient-to-r from-rose-700 via-rose-600 to-amber-600 text-white p-4 rounded-2xl shadow-2xl border-2 border-amber-300 animate-in slide-in-from-top duration-300 flex items-start gap-3';
      document.body.appendChild(toast);
    }
    toast.innerHTML = `
      <div class="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center shrink-0 text-amber-200">
        <i data-lucide="zap" class="w-6 h-6 animate-pulse"></i>
      </div>
      <div class="flex-1 text-xs">
        <div class="font-extrabold uppercase tracking-wide text-amber-200 flex items-center gap-1.5">
          <span>⚠️ CẢNH BÁO TỐC ĐỘ BẤT THƯỜNG</span>
          <span class="px-2 py-0.2 bg-black/30 rounded text-[10px] font-mono">${secs}s</span>
        </div>
        <div class="mt-1 leading-relaxed text-slate-100">
          Bạn vừa điền đúng đáp án câu <b>${qid}</b> (Phần III) chỉ trong <b>${secs} giây</b>! Hệ thống nghi ngờ gian lận do chép lời giải hoặc có sẵn đáp án.
        </div>
        <div class="mt-1 text-[11px] text-amber-200 font-semibold">
          ⚡ Báo động nghi vấn đã được tự động chuyển về Bảng Giám Thị!
        </div>
      </div>
      <button onclick="this.parentElement.remove()" class="text-white/80 hover:text-white p-1 text-sm font-bold cursor-pointer">✕</button>
    `;
    if (window.lucide) window.lucide.createIcons({ root: toast });
    playBeep(400, 0.3);
    setTimeout(() => {
      if (toast && toast.parentNode) toast.remove();
    }, 9000);
  }

  function togglePart3Bubble(qid, col, val) {
    if (state.isSubmitted) return;
    if (!state.omrState.isCodeUnlocked) {
      alert("Vui lòng tô đúng Mã Đề Thi trước để mở đề và bắt đầu làm bài!");
      return;
    }
    if (!state.answers.part3[qid] || !Array.isArray(state.answers.part3[qid])) {
      state.answers.part3[qid] = [null, null, null, null];
    }
    const currentVal = state.answers.part3[qid][col];
    if (currentVal === String(val)) {
      state.answers.part3[qid][col] = null;
    } else {
      state.answers.part3[qid][col] = String(val);
      playBeep(720, 0.04);
    }
    updateUiAfterAnswer();
    checkPart3SpeedAnomaly(qid);
  }

  function clearPart3Question(qid) {
    if (state.isSubmitted) return;
    if (!state.omrState.isCodeUnlocked) return;
    state.answers.part3[qid] = [null, null, null, null];
    playBeep(450, 0.04);
    updateUiAfterAnswer();
  }

  window.togglePart3Bubble = togglePart3Bubble;
  window.clearPart3Question = clearPart3Question;
  window.isPart3Answered = isPart3Answered;
  window.getPart3Answer = getPart3Answer;

  // Render 4-column bubbles for Part 3
  function renderPart3ColumnsHtml(q, prefix = 'omr') {
    const userCols = Array.isArray(state.answers.part3[q.id])
      ? state.answers.part3[q.id]
      : (typeof state.answers.part3[q.id] === 'string'
          ? (state.answers.part3[q.id].split('').concat([null, null, null, null]).slice(0, 4))
          : [null, null, null, null]);
    const targetCols = getTargetCols(q.answer);
    const userAnsStr = getPart3Answer(q.id);
    const isCorrect = isPart3Correct(userAnsStr, q.accepted || q.answer);
    const isDisabled = state.isSubmitted || !state.omrState.isCodeUnlocked;
    const dataAttr = prefix === 'omr' ? 'data-p3-bubble' : 'data-p3-paper-bubble';

    return [0, 1, 2, 3].map(c => {
      const userChar = userCols[c];
      const targetChar = targetCols[c];

      // Row 0: '-' (only Col 0)
      let rowMinus = '';
      if (c === 0) {
        const isFilled = (userChar === '-');
        let minusClass = isFilled ? 'filled' : '';
        if (state.isSubmitted) {
          if (isFilled) minusClass = isCorrect ? 'is-correct' : 'is-wrong';
          else if (targetChar === '-' && !isCorrect) minusClass = 'should-be-correct';
        }
        rowMinus = `
          <button type="button" 
                  ${dataAttr}="${q.id}" data-col="${c}" data-val="-"
                  ${isDisabled ? 'disabled' : ''}
                  class="omr-bubble-sm ${minusClass}">
            -
          </button>
        `;
      } else {
        rowMinus = `<div class="w-[22px] h-[22px] flex items-center justify-center text-slate-300 text-xs">•</div>`;
      }

      // Row 1: ',' (Col 0, 1, 2)
      let rowComma = '';
      if (c < 3) {
        const isFilled = (userChar === ',');
        let commaClass = isFilled ? 'filled' : '';
        if (state.isSubmitted) {
          if (isFilled) commaClass = isCorrect ? 'is-correct' : 'is-wrong';
          else if (targetChar === ',' && !isCorrect) commaClass = 'should-be-correct';
        }
        rowComma = `
          <button type="button" 
                  ${dataAttr}="${q.id}" data-col="${c}" data-val=","
                  ${isDisabled ? 'disabled' : ''}
                  class="omr-bubble-sm ${commaClass}">
            ,
          </button>
        `;
      } else {
        rowComma = `<div class="w-[22px] h-[22px] flex items-center justify-center text-slate-300 text-xs">•</div>`;
      }

      // Rows 2..11: digits 0..9
      const digitsHtml = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(d => {
        const valStr = String(d);
        const isFilled = (userChar === valStr);
        let digitClass = isFilled ? 'filled' : '';
        if (state.isSubmitted) {
          if (isFilled) digitClass = isCorrect ? 'is-correct' : 'is-wrong';
          else if (targetChar === valStr && !isCorrect) digitClass = 'should-be-correct';
        }
        return `
          <button type="button" 
                  ${dataAttr}="${q.id}" data-col="${c}" data-val="${valStr}"
                  ${isDisabled ? 'disabled' : ''}
                  class="omr-bubble-sm ${digitClass}">
            ${d}
          </button>
        `;
      }).join('');

      return `
        <div class="flex flex-col items-center gap-1">
          <!-- Top Display Box -->
          <div class="w-6 h-7 sm:w-7 sm:h-8 rounded border-2 ${
            userChar !== null && userChar !== undefined && userChar !== ''
              ? 'border-emerald-600 bg-emerald-100/90 text-emerald-950 font-black'
              : 'border-slate-300 bg-white text-slate-400'
          } font-mono font-bold text-xs sm:text-sm flex items-center justify-center shadow-2xs">
            ${userChar !== null && userChar !== undefined ? userChar : ''}
          </div>
          <span class="text-[9px] font-semibold text-slate-400 font-mono">Cột ${c+1}</span>
          <div class="flex flex-col items-center gap-1 mt-0.5">
            ${rowMinus}
            ${rowComma}
            ${digitsHtml}
          </div>
        </div>
      `;
    }).join('');
  }

  // Render Part 3 OMR (Dạng tô OMR 4 cột chuẩn Bộ GD&ĐT 2025)
  function renderPart3Omr() {
    const container = document.getElementById('omrPart3Grid');
    if (!container) return;

    const exam = getCurrentExam();
    if (!exam || !Array.isArray(exam.part3)) return;

    // Quick jump pills at top of Part III
    let quickPills = `
      <div class="flex items-center gap-1 mb-3 pb-2 border-b border-slate-200 overflow-x-auto">
        ${exam.part3.map(q => {
          const isAns = isPart3Answered(q.id);
          const val = getPart3Answer(q.id);
          return `
            <button type="button" 
                    onclick="document.getElementById('omr_p3_q_${q.id}')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })"
                    class="px-2 py-1 rounded text-[11px] font-bold font-mono transition shrink-0 flex items-center gap-1 ${
                      isAns 
                        ? 'bg-emerald-600 text-white shadow-2xs' 
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200 border border-slate-200'
                    }">
              <span>C${q.id}</span>
              ${isAns ? `<span class="text-[9px] opacity-90">(${val})</span>` : ''}
            </button>
          `;
        }).join('')}
      </div>
    `;

    let cardsHtml = '';
    exam.part3.forEach(q => {
      const userValStr = getPart3Answer(q.id);
      const isCorrect = state.isSubmitted && isPart3Correct(userValStr, q.accepted || q.answer);
      const columnsHtml = renderPart3ColumnsHtml(q, 'omr');

      cardsHtml += `
        <div id="omr_p3_q_${q.id}" class="border border-slate-200 rounded-xl p-2.5 mb-3 bg-white shadow-xs">
          <!-- Card Header -->
          <div class="flex items-center justify-between pb-1.5 mb-2 border-b border-slate-100">
            <div class="flex items-center gap-2">
              <span class="font-bold text-xs text-emerald-800 cursor-pointer hover:underline"
                    onclick="window.scrollToQuestion('q_p3_${q.id}')">
                Câu ${q.id}
              </span>
              ${userValStr ? `
                <span class="text-[11px] font-mono font-bold px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200">
                  Đã tô: ${userValStr}
                </span>
              ` : `
                <span class="text-[10px] text-slate-400 italic">Chưa tô</span>
              `}
            </div>

            <div class="flex items-center gap-1.5">
              ${!state.isSubmitted ? `
                <button type="button" 
                        data-p3-clear="${q.id}"
                        title="Xóa vết tô câu này"
                        class="px-1.5 py-0.5 text-[10px] font-semibold text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded border border-slate-200 transition">
                  Xóa
                </button>
              ` : ''}
              ${state.isSubmitted ? `
                <span class="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded ${
                  isCorrect ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                }">
                  ${isCorrect ? '+0.5đ' : '0đ'} (Đ/A: ${q.answer})
                </span>
              ` : ''}
            </div>
          </div>

          <!-- 4-Column Bubble Matrix -->
          <div class="p-2 bg-slate-50/80 rounded-lg border border-slate-200 flex justify-center">
            <div class="grid grid-cols-4 gap-2">
              ${columnsHtml}
            </div>
          </div>
        </div>
      `;
    });

    container.innerHTML = quickPills + cardsHtml;

    // Attach bubble click listeners in OMR
    container.querySelectorAll('[data-p3-bubble]').forEach(bubble => {
      bubble.addEventListener('click', () => {
        const qid = parseInt(bubble.getAttribute('data-p3-bubble'));
        const col = parseInt(bubble.getAttribute('data-col'));
        const val = bubble.getAttribute('data-val');
        togglePart3Bubble(qid, col, val);
      });
    });

    // Attach clear button listeners
    container.querySelectorAll('[data-p3-clear]').forEach(btn => {
      btn.addEventListener('click', () => {
        const qid = parseInt(btn.getAttribute('data-p3-clear'));
        clearPart3Question(qid);
      });
    });
  }

  // Answer Toggles
  function togglePart1Answer(qid, opt) {
    if (state.isSubmitted) return;
    if (state.answers.part1[qid] === opt) {
      delete state.answers.part1[qid];
    } else {
      state.answers.part1[qid] = opt;
      playBeep(650, 0.04);
    }
    updateUiAfterAnswer();
  }

  function setPart2Answer(qid, stmt, val) {
    if (state.isSubmitted) return;
    if (!state.answers.part2[qid]) state.answers.part2[qid] = {};
    if (state.answers.part2[qid][stmt] === val) {
      delete state.answers.part2[qid][stmt];
    } else {
      state.answers.part2[qid][stmt] = val;
      playBeep(720, 0.04);
    }
    updateUiAfterAnswer();
  }

  function updateUiAfterAnswer() {
    const paperContainer = document.getElementById('examPaperContainer');
    const omrContainer = document.getElementById('omrScrollContainer');
    const paperScroll = paperContainer ? paperContainer.scrollTop : 0;
    const omrScroll = omrContainer ? omrContainer.scrollTop : 0;

    renderPart1Omr();
    renderPart2Omr();
    renderPart3Omr();

    const exam = getCurrentExam();
    if (state.omrState.isCodeUnlocked) {
      renderQuestions(exam);
      renderMath();
    }
    updateProgress();

    if (paperContainer) paperContainer.scrollTop = paperScroll;
    if (omrContainer) omrContainer.scrollTop = omrScroll;
  }

  // Render Exam Questions in Left Panel
  
  // Render Literature Question Paper (Left Panel)
  function renderLiteratureExamPaper(container, exam) {
    if (!container || !exam) return;

    container.innerHTML = `
      <div class="space-y-6">
        <!-- Exam Paper Official Header -->
        <div class="p-5 rounded-2xl bg-gradient-to-r from-rose-950 via-red-900 to-slate-900 text-white shadow-lg border border-rose-500/30">
          <div class="flex items-center justify-between border-b border-rose-700/50 pb-2.5 mb-2.5 text-xs">
            <span class="font-extrabold uppercase tracking-wider text-rose-300 flex items-center gap-1.5">
              <span>🏛️ SỞ GD&ĐT • TRƯỜNG THPT CHUYÊN</span>
            </span>
            <span class="font-mono bg-rose-800/80 px-2.5 py-0.5 rounded-md text-[11px] font-bold border border-rose-600/50">MÃ ĐỀ: ${exam.code}</span>
          </div>
          <h1 class="text-base sm:text-lg font-black uppercase tracking-tight text-white">${exam.title}</h1>
          <div class="mt-2 text-xs text-rose-200 flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>⏱️ Thời gian: <b>45 phút</b></span>
            <span>•</span>
            <span>📝 Cấu trúc: <b>2 câu viết đoạn văn (khoảng 150 chữ/đoạn) • Thang điểm 10.0</b></span>
          </div>
        </div>

        <!-- CÂU 1 (5.0 ĐIỂM) - THƠ TRỮ TÌNH HIỆN ĐẠI -->
        <div class="p-4 sm:p-5 rounded-2xl border-2 border-rose-200 bg-white shadow-xs space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2 border-b border-rose-100 pb-2.5">
            <div class="flex flex-wrap items-center gap-2">
              <span class="bg-rose-600 text-white text-xs font-bold px-2.5 py-1 rounded">CÂU 1</span>
              ${questionLibraryBadge(exam.part1)}
              <h2 class="text-sm sm:text-base font-bold text-slate-900 uppercase">Cảm nhận đoạn thơ Trữ tình hiện đại (5.0 điểm)</h2>
            </div>
            <span class="text-[11px] font-bold text-rose-700 bg-rose-50 px-2 py-0.5 rounded border border-rose-200 shrink-0">~150 chữ</span>
          </div>
          <p class="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed">
            ${exam.part1?.prompt || ''}
          </p>
          
          <!-- Poem Card with Literary Styling -->
          <div class="p-6 rounded-2xl bg-gradient-to-b from-amber-50/80 to-orange-50/50 border border-amber-200 text-slate-900 leading-loose whitespace-pre-line text-[16px] sm:text-[17px] shadow-inner text-center lit-poem-text poem-box" style="font-family: 'Be Vietnam Pro', 'Times New Roman', serif; font-style: italic; letter-spacing: normal;">
${(exam.part1?.poem || '').normalize('NFC')}
          </div>
          <div class="text-right text-xs text-slate-500 font-semibold pr-2">
            — Trích tác phẩm: <i>${exam.part1?.work || ''}</i> (${exam.part1?.author || ''})
          </div>

          <!-- Quick Guidelines Accordion -->
          <details class="text-xs bg-slate-50 p-3 rounded-xl border border-slate-200 cursor-pointer">
            <summary class="font-bold text-indigo-700 hover:text-indigo-900 flex items-center gap-1.5 select-none">
              <i data-lucide="lightbulb" class="w-4 h-4 text-amber-500"></i>
              <span>Xem gợi ý tín hiệu nghệ thuật & chiều sâu nội dung</span>
            </summary>
            <div class="mt-2.5 pt-2 border-t border-slate-200 text-slate-600 space-y-1.5 pl-2 leading-relaxed">
              <div><b>Tín hiệu nghệ thuật:</b> ${(exam.part1?.keyArts || []).join(' • ')}</div>
              <div><b>Chiều sâu nội dung:</b> ${(exam.part1?.keyMeanings || []).join(' • ')}</div>
              ${state.isSubmitted ? questionSolutionLinkHtml(exam.part1) : ''}
            </div>
          </details>
        </div>

        <!-- CÂU 2 (5.0 ĐIỂM) - NGHỊ LUẬN XÃ HỘI -->
        <div class="p-4 sm:p-5 rounded-2xl border-2 border-indigo-200 bg-white shadow-xs space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2 border-b border-indigo-100 pb-2.5">
            <div class="flex flex-wrap items-center gap-2">
              <span class="bg-indigo-600 text-white text-xs font-bold px-2.5 py-1 rounded">CÂU 2</span>
              ${questionLibraryBadge(exam.part2)}
              <h2 class="text-sm sm:text-base font-bold text-slate-900 uppercase">Nghị luận xã hội (5.0 điểm)</h2>
            </div>
            <span class="text-[11px] font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200 shrink-0">~150 chữ</span>
          </div>
          <div class="flex items-center gap-2">
            <span class="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold uppercase tracking-wider ${
              exam.part2?.focus === 'y_nghia' ? 'bg-emerald-100 text-emerald-800 border border-emerald-300' :
              (exam.part2?.focus === 'tac_hai' ? 'bg-rose-100 text-rose-800 border border-rose-300' : 'bg-blue-100 text-blue-800 border border-blue-300')
            }">🎯 Trọng tâm: ${exam.part2?.focusLabel || 'Ý nghĩa / Tác hại / Giải pháp'}</span>
          </div>
          <p class="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed">
            ${exam.part2?.prompt || ''}
          </p>

          <!-- Quick Guidelines Accordion -->
          <details class="text-xs bg-slate-50 p-3 rounded-xl border border-slate-200 cursor-pointer">
            <summary class="font-bold text-indigo-700 hover:text-indigo-900 flex items-center gap-1.5 select-none">
              <i data-lucide="lightbulb" class="w-4 h-4 text-amber-500"></i>
              <span>Xem gợi ý luận điểm & dẫn chứng tiêu biểu</span>
            </summary>
            <div class="mt-2.5 pt-2 border-t border-slate-200 text-slate-600 space-y-1.5 pl-2 leading-relaxed">
              <div><b>Luận điểm gợi ý:</b> ${(exam.part2?.keyIdeas || []).join(' • ')}</div>
              <div><b>Dẫn chứng đắt giá:</b> ${(exam.part2?.suggestedEvidences || []).join(' • ')}</div>
              ${state.isSubmitted ? questionSolutionLinkHtml(exam.part2) : ''}
            </div>
          </details>
        </div>
      </div>
    `;

    if (window.lucide) window.lucide.createIcons({ root: container });
  }

// Helper to format English questions (Discourse arrangement badges & linebreaks)
function formatEnglishQuestion(text) {
  if (!text || typeof text !== 'string') return text || '';
  if (text.includes('arrangement-card')) return text;

  // Check if text has arrangement items a., b., c.
  const hasArrangement = /(?:^|<br\s*\/?>|\n|\s)\s*[a-f]\.\s+/.test(text) && 
                         /(?:^|<br\s*\/?>|\n|\s)\s*b\.\s+/.test(text) && 
                         /(?:^|<br\s*\/?>|\n|\s)\s*c\.\s+/.test(text);

  if (hasArrangement) {
    const firstA = text.search(/(?:^|<br\s*\/?>|\n|\s)\s*a\.\s+/i);
    let intro = '';
    let body = text;
    if (firstA !== -1) {
      intro = text.substring(0, firstA).trim();
      body = text.substring(firstA);
    }

    intro = intro.replace(/\n+/g, '<br/>');

    const items = [];
    let trailing = '';

    const tokens = body.split(/(?:<br\s*\/?>|\n|\r|^)\s*([a-f])\.\s+/i);
    for (let i = 1; i < tokens.length; i += 2) {
      const letter = tokens[i].toLowerCase();
      let itemContent = tokens[i+1] || '';

      const signMatch = itemContent.match(/(?:<br\s*\/?>|\n)\s*(Yours\s+(?:faithfully|sincerely)|Sincerely|Best\s+regards|Sister\s+Mary)[\s\S]*$/i);
      if (signMatch) {
        trailing = itemContent.substring(signMatch.index).trim();
        itemContent = itemContent.substring(0, signMatch.index).trim();
      } else {
        itemContent = itemContent.replace(/<br\s*\/?>$/i, '').trim();
      }

      items.push({ letter, text: itemContent });
    }

    if (items.length > 0) {
      let cardsHtml = items.map(it => {
        return `<div class="arrangement-card my-1.5 p-2 bg-indigo-50/80 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800/60 rounded-lg flex items-start gap-2.5 text-xs">` +
               `<span class="px-2 py-0.5 bg-indigo-600 text-white font-black rounded-md text-[11px] shrink-0 uppercase shadow-xs">${it.letter}</span>` +
               `<span class="text-slate-800 dark:text-slate-200 leading-relaxed">${it.text.replace(/\n+/g, '<br/>')}</span>` +
               `</div>`;
      }).join('');

      let result = intro ? `<div class="mb-2 font-semibold text-slate-800 dark:text-slate-100">${intro}</div>` : '';
      result += `<div class="space-y-1 my-2">${cardsHtml}</div>`;
      if (trailing) {
        result += `<div class="mt-2 text-xs font-medium text-slate-600 dark:text-slate-300 italic">${trailing.replace(/\n+/g, '<br/>')}</div>`;
      }
      return result;
    }
  }

  return text.replace(/\n\n+/g, '<br/><br/>').replace(/\n/g, '<br/>');
}
window.formatEnglishQuestion = formatEnglishQuestion;

  function getExamSubjectKey(exam) {
    const code = exam && exam.code ? String(exam.code) : '';
    if (code.startsWith('60')) return 'biology';
    if (code.startsWith('50')) return 'chemistry';
    if (isLitCode(code) || state.currentSubject === 'literature') return 'literature';
    if (code.startsWith('30') || state.currentSubject === 'english') return 'english';
    if (code.startsWith('20') || code === '2999' || state.currentSubject === 'physics') return 'physics';
    return 'math';
  }

  function getQuestionFlagKey(exam, part, qid) {
    const code = exam && exam.code ? String(exam.code) : '0000';
    return `${code}_p${part}_${qid}`;
  }

  function collectExamNavItems(exam) {
    if (!exam) return [];
    const items = [];
    const hasMultiParts = (exam.part2 && exam.part2.length > 0) || (exam.part3 && exam.part3.length > 0);
    const isFlaggedCheck = (k) => (window.StudyHub && typeof window.StudyHub.isFlagged === 'function') ? window.StudyHub.isFlagged(k) : false;

    (exam.part1 || []).forEach(q => {
      const key = getQuestionFlagKey(exam, 1, q.id);
      const userAns = state.answers.part1[q.id];
      const isCorrect = state.isSubmitted && userAns === q.answer;
      items.push({
        part: 1,
        qid: q.id,
        key,
        anchorId: `q_p1_${q.id}`,
        shortLabel: hasMultiParts ? `I.${q.id}` : String(q.id),
        isAnswered: !!userAns,
        isFlagged: isFlaggedCheck(key),
        isCorrect,
        isWrong: state.isSubmitted && !isCorrect
      });
    });

    (exam.part2 || []).forEach(q => {
      const key = getQuestionFlagKey(exam, 2, q.id);
      const qAns = state.answers.part2[q.id] || {};
      const stmts = q.statements || [];
      const isAnswered = stmts.length > 0 && stmts.every(s => qAns[s.id] !== undefined);
      const isCorrect = state.isSubmitted && stmts.length > 0 && stmts.every(s => qAns[s.id] === s.answer);
      items.push({
        part: 2,
        qid: q.id,
        key,
        anchorId: `q_p2_${q.id}`,
        shortLabel: `II.${q.id}`,
        isAnswered,
        isFlagged: isFlaggedCheck(key),
        isCorrect,
        isWrong: state.isSubmitted && !isCorrect
      });
    });

    (exam.part3 || []).forEach(q => {
      const key = getQuestionFlagKey(exam, 3, q.id);
      const u3 = getPart3Answer(q.id);
      const isCorrect = state.isSubmitted && isPart3Correct(u3, q.accepted || q.answer);
      items.push({
        part: 3,
        qid: q.id,
        key,
        anchorId: `q_p3_${q.id}`,
        shortLabel: `III.${q.id}`,
        isAnswered: u3.length > 0,
        isFlagged: isFlaggedCheck(key),
        isCorrect,
        isWrong: state.isSubmitted && !isCorrect
      });
    });

    (exam.part4 || []).forEach(q => {
      const key = getQuestionFlagKey(exam, 4, q.id);
      const note = (state.answers.part4 || {})[q.id] || '';
      items.push({
        part: 4,
        qid: q.id,
        key,
        anchorId: `q_p4_${q.id}`,
        shortLabel: `IV.${q.id}`,
        isAnswered: note.trim().length > 0,
        isFlagged: isFlaggedCheck(key),
        isCorrect: false,
        isWrong: false
      });
    });

    return items;
  }

  function matchesQuestionFilter(item) {
    if (!item || state.questionFilter === 'all') return true;
    if (state.questionFilter === 'unanswered') return !item.isAnswered;
    if (state.questionFilter === 'flagged') return !!item.isFlagged;
    if (state.questionFilter === 'wrong') return !!item.isWrong;
    return true;
  }

  function buildFlagPayload(exam, part, q) {
    const subj = getExamSubjectKey(exam);
    const subjLabels = { math: 'Toán 10', physics: 'Vật Lí 10', chemistry: 'Hóa học 10', biology: 'Sinh học 10', english: 'Tiếng Anh 10', literature: 'Ngữ Văn 10' };
    const subjectLabel = subjLabels[subj] || 'Môn học 10';
    const qLabel = part === 1 ? q.id : (part === 2 ? `II.${q.id}` : (part === 4 ? `IV.${q.id}` : `III.${q.id}`));

    if (part === 1) {
      return {
        subject: subj,
        subjectLabel,
        examCode: exam.code,
        qid: qLabel,
        libraryId: q.libraryId || '',
        question: subj === 'english' ? formatEnglishQuestion(q.question) : q.question,
        options: Array.isArray(q.options) ? q.options : [],
        answer: q.answer || '',
        solution: q.solution || ''
      };
    }
    if (part === 2) {
      const stmts = q.statements || [];
      const stmtText = stmts.map(s => `<div><b>${s.id})</b> [${s.answer ? 'Đúng' : 'Sai'}] ${s.text}</div>`).join('');
      const solText = q.solution || stmts.map(s => `<div><b>${s.id})</b> ${s.solution || ''}</div>`).join('');
      return {
        subject: subj,
        subjectLabel,
        examCode: exam.code,
        qid: qLabel,
        libraryId: q.libraryId || '',
        question: `${q.question || ''}<div class="mt-2 space-y-1 text-xs text-slate-600">${stmtText}</div>`,
        options: [],
        answer: stmts.map(s => `${s.id}:${s.answer ? 'Đ' : 'S'}`).join(' '),
        solution: solText
      };
    }
    return {
      subject: subj,
      subjectLabel,
      examCode: exam.code,
      qid: qLabel,
      libraryId: q.libraryId || '',
      question: q.question || '',
      options: [],
      answer: q.answer || '',
      solution: q.solution || ''
    };
  }

  function collectWrongQuestionsForReview(exam) {
    if (!exam) return [];
    const wrongs = [];
    (exam.part1 || []).forEach(q => {
      if (state.answers.part1[q.id] !== q.answer) {
        const p = buildFlagPayload(exam, 1, q);
        p.key = getQuestionFlagKey(exam, 1, q.id);
        wrongs.push(p);
      }
    });
    (exam.part2 || []).forEach(q => {
      const qAns = state.answers.part2[q.id] || {};
      const stmts = q.statements || [];
      if (!stmts.every(s => qAns[s.id] === s.answer)) {
        const p = buildFlagPayload(exam, 2, q);
        p.key = getQuestionFlagKey(exam, 2, q.id);
        wrongs.push(p);
      }
    });
    (exam.part3 || []).forEach(q => {
      if (!isPart3Correct(getPart3Answer(q.id), q.accepted || q.answer)) {
        const p = buildFlagPayload(exam, 3, q);
        p.key = getQuestionFlagKey(exam, 3, q.id);
        wrongs.push(p);
      }
    });
    return wrongs;
  }

  function renderQuestionNavigator(exam, itemsOpt) {
    const navBar = document.getElementById('examQuestionNavBar');
    if (!navBar) return;
    const isLit = exam && ((state.currentSubject === 'literature') || (exam.code && String(exam.code).startsWith('40')));
    if (!exam || !state.omrState.isCodeUnlocked || isLit) {
      navBar.classList.add('hidden');
      return;
    }

    const items = itemsOpt || collectExamNavItems(exam);
    const unansweredCnt = items.filter(i => !i.isAnswered).length;
    const flaggedCnt = items.filter(i => i.isFlagged).length;
    const wrongCnt = items.filter(i => i.isWrong).length;
    if (state.questionFilter === 'wrong' && !state.isSubmitted) state.questionFilter = 'all';

    const filters = [
      ['all', `Tất cả (${items.length})`],
      ['unanswered', `Chưa làm (${unansweredCnt})`],
      ['flagged', `🚩 Đánh dấu (${flaggedCnt})`]
    ];
    if (state.isSubmitted) {
      filters.push(['wrong', `❌ Câu sai (${wrongCnt})`]);
    }

    navBar.classList.remove('hidden');
    navBar.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-1.5 mb-1">
        <div class="flex flex-wrap items-center gap-1">
          ${filters.map(([k, lbl]) => `
            <button type="button" data-nav-filter="${k}"
                    class="qfilter-btn ${state.questionFilter === k ? 'is-active' : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400'} px-2 py-0.5 rounded-lg border text-[11px] font-bold transition cursor-pointer">
              ${lbl}
            </button>
          `).join('')}
        </div>
        ${!state.isSubmitted && !inProctoredRoom() ? `
          <button type="button" id="examInstantModeToggle"
                  class="px-2 py-0.5 rounded-lg border text-[11px] font-bold transition cursor-pointer ${state.instantFeedbackMode ? 'bg-emerald-50 border-emerald-300 text-emerald-800' : 'bg-white border-slate-200 text-slate-500 hover:text-slate-800'}"
                  title="Bật/tắt chế độ xem đáp án & lời giải ngay sau khi chọn">
            ${state.instantFeedbackMode ? '📖 Đáp án ngay: BẬT' : '📖 Đáp án ngay: TẮT'}
          </button>
        ` : ''}
      </div>
      <div class="flex items-center gap-1 overflow-x-auto pb-0.5 whitespace-nowrap">
        ${items.map(it => {
          const cls = ['qnav-pill', 'shrink-0'];
          if (state.isSubmitted) {
            cls.push(it.isCorrect ? 'correct' : 'wrong');
          } else if (it.isAnswered) {
            cls.push('done');
          }
          if (it.isFlagged) cls.push('flagged');
          return `<button type="button" data-nav-target="${it.anchorId}" class="${cls.join(' ')}" title="Đi tới câu ${it.shortLabel}">${it.shortLabel}</button>`;
        }).join('')}
      </div>
    `;

    navBar.querySelectorAll('[data-nav-filter]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.questionFilter = btn.getAttribute('data-nav-filter') || 'all';
        renderQuestions(exam);
        renderMath();
      });
    });

    navBar.querySelectorAll('[data-nav-target]').forEach(btn => {
      btn.addEventListener('click', () => {
        const anchor = btn.getAttribute('data-nav-target');
        window.scrollToQuestion(anchor);
      });
    });

    const instBtn = document.getElementById('examInstantModeToggle');
    if (instBtn) {
      instBtn.addEventListener('click', () => {
        if (inProctoredRoom()) {
          state.instantFeedbackMode = false;
          showToast('🔒 Đang thi trong phòng có giám thị: không xem đáp án.');
          return;
        }
        if (!state.instantFeedbackMode && window.SiteAdmin && typeof window.SiteAdmin.shouldLockInstantMode === 'function' && window.SiteAdmin.shouldLockInstantMode()) {
          showToast('🔒 Quản trị viên đã khóa chế độ Chữa bài ngay.');
          return;
        }
        state.instantFeedbackMode = !state.instantFeedbackMode;
        const lobbyChk = document.getElementById('lobbyInstantModeChk');
        if (lobbyChk) lobbyChk.checked = state.instantFeedbackMode;
        renderQuestions(exam);
        renderMath();
      });
    }
  }

  function questionLibraryBadge(q) {
    if (!q || !q.libraryId) return '';
    return `<span class="inline-flex items-center font-mono text-[10.5px] font-extrabold text-white bg-slate-900 px-2 py-0.5 rounded-md shrink-0 shadow-2xs select-all" title="Mã định danh 6 chữ số Thư viện Heliora (dùng để tra lời giải chi tiết)">#${q.libraryId}</span>`;
  }

  function questionSolutionLinkHtml(q) {
    if (!q || !q.libraryId) return '';
    return `<div class="mt-2"><a href="solution-library.html?id=${encodeURIComponent(q.libraryId)}" target="_blank" rel="noopener" class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-bold transition shadow-2xs">📚 Xem lời giải đầy đủ #${q.libraryId} →</a></div>`;
  }

  function questionMetaHtml(q) {
    const idLink = (state.isSubmitted || state.instantFeedbackMode) ? questionSolutionLinkHtml(q) : '';
    if (!state.isSubmitted || !q || (!q.level && !q.topic)) return idLink;
    return `<div class="q-meta-tag mt-3"><span>🎯 ${q.level || ''}</span>${q.topic ? `<span>📘 ${q.topic}</span>` : ''}</div>${idLink}`;
  }

  // ---------------------------------------------------------------------
  // Vẽ đề tiết kiệm (v19): trước đây mỗi lần chọn 1 đáp án là dựng lại cả đề + hàng trăm công thức,
  // máy yếu đơ ~1 giây. Nay so HTML từng câu với lần trước và chỉ thay câu đã đổi.
  // Có gì không khớp (đề khác, khung khác, nút bị mất) → vẽ lại toàn bộ như cũ.
  // ---------------------------------------------------------------------
  let lastPaint = null;       // { exam, skeleton, items: Map(id → html), cls: Map(id → class), first }
  let pendingMathRoots = null; // null = cả tờ đề chưa dựng công thức; mảng = chỉ còn các câu vừa thay
  function paintQuestions(container, exam, html) {
    const tpl = document.createElement('template');
    tpl.innerHTML = html;
    const nodes = [...tpl.content.querySelectorAll('.question-item[id]')];
    const items = new Map(nodes.map(n => [n.id, n.outerHTML]));
    const cls = new Map(nodes.map(n => [n.id, n.className]));
    nodes.forEach(n => n.replaceWith(document.createComment(n.id)));
    const skeleton = tpl.innerHTML;
    const prev = lastPaint;

    let changed = null;
    if (prev && prev.exam === exam && prev.skeleton === skeleton && items.size === nodes.length && prev.items.size === items.size
        && prev.first && container.firstElementChild === prev.first) {
      changed = [];
      for (const n of nodes) {
        const live = document.getElementById(n.id);
        if (!prev.items.has(n.id) || !live || !container.contains(live)) { changed = null; break; }
        if (prev.items.get(n.id) !== items.get(n.id)) changed.push([live, n]);
      }
    }

    if (!changed) {
      container.innerHTML = html;
      lastPaint = { exam, skeleton, items, cls, first: container.firstElementChild };
      pendingMathRoots = null;
      return container;
    }
    // Giữ nguyên khung câu, chỉ thay ruột: thay cả khung khiến trình duyệt tính lại CSS của toàn bộ tờ đề.
    // Class chỉ thêm/bớt phần khác nhau để không mất các class hiệu ứng do fx.js gắn thêm.
    changed.forEach(([live, n]) => {
      const was = new Set(prev.cls.get(n.id).split(/\s+/).filter(Boolean)), now = new Set(n.classList);
      was.forEach(c => { if (!now.has(c)) live.classList.remove(c); });
      now.forEach(c => { if (!was.has(c)) live.classList.add(c); });
      live.replaceChildren(...n.childNodes);
    });
    lastPaint = { exam, skeleton, items, cls, first: container.firstElementChild };
    const roots = changed.map(c => c[0]);
    // Nếu lượt trước chưa kịp dựng công thức thì gộp vào lượt này
    if (pendingMathRoots) pendingMathRoots = [...new Set(pendingMathRoots.filter(r => r.isConnected).concat(roots))];
    return { querySelectorAll: sel => roots.flatMap(r => [...r.querySelectorAll(sel)]) };
  }

  function renderQuestions(exam) {
    const container = document.getElementById('examQuestions');
    if (!container || !exam) return;

    const isLit = (state.currentSubject === 'literature') || (exam && isLitCode(exam.code));
    if (isLit) {
      const navBar = document.getElementById('examQuestionNavBar');
      if (navBar) navBar.classList.add('hidden');
      lastPaint = null; pendingMathRoots = null;
      const litHost = document.getElementById('literatureStudioHost');
      if (litHost && window.LiteratureStudio && window.LiteratureStudio.Workspace) {
        renderOmrSheet();
      } else {
        renderLiteratureExamPaper(container, exam);
      }
      return;
    }

    const isEng = (state.currentSubject === 'english') || (exam.code && String(exam.code).startsWith('30'));
    const isPractice40 = !isEng && (exam.code === '1013' || (exam.part1.length > 12 && (!exam.part2 || exam.part2.length === 0)));
    const isPhys = (state.currentSubject === 'physics') || (exam.code && String(exam.code).startsWith('20'));

    const navItems = collectExamNavItems(exam);
    const navMap = {};
    navItems.forEach(it => { navMap[it.key] = it; });
    renderQuestionNavigator(exam, navItems);
    const visibleCount = navItems.filter(matchesQuestionFilter).length;

    const timeBadge = document.getElementById('examTimeBadge');
    if (timeBadge) {
      const mins = exam.timeMinutes || (isPhys ? 45 : (isPractice40 ? 40 : (isEng ? 40 : 90)));
      timeBadge.innerHTML = `Thời gian làm bài: <b>${mins} phút</b>`;
    }

    const adminSpy = Boolean(window.SiteAdmin && typeof window.SiteAdmin.isAdminSpyEnabled === 'function' && window.SiteAdmin.isAdminSpyEnabled());
    let html = '';

    if (isEng) {
      html += `
        <div class="mb-6 p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-emerald-950 via-teal-900 to-slate-900 text-white shadow-lg border border-emerald-500/30">
          <div class="flex items-center justify-between border-b border-emerald-700/50 pb-2.5 mb-2.5 text-xs">
            <span class="font-extrabold uppercase tracking-wider text-emerald-300 flex items-center gap-1.5">
              <span>🏛️ SỞ GD&ĐT • TRƯỜNG THPT CHUYÊN</span>
            </span>
            <span class="font-mono bg-emerald-800/80 px-2.5 py-0.5 rounded-md text-[11px] font-bold border border-emerald-600/50">MÃ ĐỀ: ${exam.code}</span>
          </div>
          <h1 class="text-base sm:text-lg font-black uppercase tracking-tight text-white">${exam.title}</h1>
          <div class="mt-2 text-xs text-emerald-200 flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>⏱️ Thời gian: <b>40 phút</b></span>
            <span>•</span>
            <span>📝 Đề thi chuẩn <b>40 câu Trắc nghiệm ABCD (Thang điểm 10.0)</b></span>
          </div>
        </div>
      `;
    } else {
      // PHẦN I (HOẶC 40 CÂU ABCD CHO ĐỀ 1013)
      const p1Count = exam.part1 ? exam.part1.length : 12;
      const scQ = getExamScoring(exam);
      const p1Points = scQ ? fmtPt(scQ.p1Max) : (isPractice40 ? '10.0' : (isPhys ? '4.5' : '3.0'));
      const p1PerQ = scQ ? fmtPt(scQ.p1) : ((p1Count === 6) ? '0.5' : (isPhys ? '0.25' : '0.25'));
      const p1TitleText = isPractice40 
        ? '40 Câu Trắc Nghiệm Nhiều Lựa Chọn ABCD (10.0 Điểm)' 
        : `Câu trắc nghiệm nhiều phương án lựa chọn (${p1Count} câu - ${p1Points} điểm)`;
      const p1SubText = isPractice40 
        ? 'Thí sinh trả lời từ câu 1 đến câu 40 theo đề minh họa ôn tập gốc. Mỗi câu chọn 1 phương án đúng (0.25 điểm / câu).' 
        : `Thí sinh trả lời từ câu 1 đến câu ${p1Count}. Mỗi câu hỏi thí sinh chỉ chọn một phương án (${p1PerQ} điểm / câu).`;

      if (scQ) {
        const totalMax = fmtPt(scQ.p1Max + scQ.p2Max + scQ.p3Max + scQ.p4Max);
        html += `
        <div class="exam-hero-card mb-8 p-4 sm:p-5 rounded-2xl text-white shadow-lg ${isPhys ? 'is-phys' : 'is-math'}">
          <div class="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-wider opacity-90">
            <span>📚 ${exam.setName || 'Ôn tập'} • ${exam.subject || ''}</span>
            <span class="px-2 py-0.5 rounded-md bg-white/15 font-mono">MÃ ĐỀ ${exam.code}</span>
          </div>
          <h1 class="mt-2 text-base sm:text-lg font-black uppercase tracking-tight">${exam.title}</h1>
          <div class="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">
            <div class="hero-chip"><b>Phần I</b><span>${scQ.n1} câu • ${fmtPt(scQ.p1Max)}đ</span></div>
            <div class="hero-chip"><b>Phần II</b><span>${scQ.n2} câu Đ/S • ${fmtPt(scQ.p2Max)}đ</span></div>
            <div class="hero-chip"><b>Phần III</b><span>${scQ.n3} câu ngắn • ${fmtPt(scQ.p3Max)}đ</span></div>
            <div class="hero-chip"><b>Phần IV</b><span>${scQ.n4} câu tự luận • ${fmtPt(scQ.p4Max)}đ</span></div>
          </div>
          <div class="mt-2 text-[11px] opacity-80">⏱️ ${exam.timeMinutes} phút • Thang điểm ${totalMax} • Phần IV: viết nháp/ghi chú, sau khi nộp tự đối chiếu lời giải và tự chấm.</div>
        </div>`;
      }
      html += `
        <div class="mb-10">
          <div class="flex items-center gap-2 mb-4 pb-2 border-b-2 ${isPractice40 ? 'border-emerald-600' : (isPhys ? 'border-indigo-600' : 'border-blue-600')}">
            <span class="${isPractice40 ? 'bg-emerald-600' : (isPhys ? 'bg-indigo-600' : 'bg-blue-600')} text-white text-xs font-bold px-2.5 py-1 rounded">
              ${isPractice40 ? 'ĐỀ ÔN LUYỆN 1013' : 'PHẦN I'}
            </span>
            <h2 class="text-base font-bold text-slate-800 uppercase tracking-wide">
              ${p1TitleText}
            </h2>
          </div>
          <p class="text-xs text-slate-500 italic mb-4">
            ${p1SubText}
          </p>
          <div class="space-y-6">
      `;
    }

    if (isEng) {
      html += `<div class="space-y-6">`;
    }

    let currentReadingPassage1 = '';
    let currentReadingPassage2 = '';

    // Pre-extract reading passages for English exam
    if (isEng) {
      const q31 = exam.part1.find(q => q.id === 31);
      if (q31) {
        const pMatch = String(q31.question).match(/<div class=['"]p-3\.5 bg-slate-50[^'"]*['"]>([\s\S]*?)<\/div>/i);
        if (pMatch) {
          currentReadingPassage1 = pMatch[0];
        } else {
          const divMatch = String(q31.question).match(/<div[^>]*>([\s\S]*?)<\/div>/i);
          if (divMatch) {
            currentReadingPassage1 = divMatch[0];
          }
        }
      }

      // Check for second reading passage in Exam 3012 Q36
      const q36 = exam.part1.find(q => q.id === 36);
      if (q36 && (String(q36.question).includes('Volunteer Vacations') || String(q36.question).includes('Read the passage'))) {
        const pMatch2 = String(q36.question).match(/<div class=['"]p-3\.5 bg-slate-50[^'"]*['"]>([\s\S]*?)<\/div>/i);
        if (pMatch2) {
          currentReadingPassage2 = pMatch2[0];
        } else {
          const divMatch2 = String(q36.question).match(/<div[^>]*>([\s\S]*?)<\/div>/i);
          if (divMatch2) {
            currentReadingPassage2 = divMatch2[0];
          }
        }
      }
    }

    exam.part1.forEach(q => {
      const userAns = state.answers.part1[q.id];

      // Insert section titles for English exam (Ma trận CLR Tuần 21 - Bộ GD&ĐT 2025)
      if (isEng) {
        if (q.id === 1) {
          html += `
            <div class="my-4 p-3.5 bg-blue-50 border-l-4 border-blue-600 rounded-r-2xl shadow-xs">
              <div class="text-xs font-black uppercase text-blue-950 tracking-wide flex items-center gap-2">
                <span>📘 PHẦN I: TRẮC NGHIỆM TỪ VỰNG & NGỮ PHÁP (VOCABULARY & GRAMMAR)</span>
                <span class="text-[10px] font-mono px-2 py-0.5 bg-blue-200/70 text-blue-900 rounded font-bold">Câu 1–15</span>
              </div>
              <p class="text-[11px] text-blue-800 italic mt-0.5">Mark the letter A, B, C, or D to indicate the correct answer to each of the following questions.</p>
            </div>
          `;
        } else if (q.id === 16) {
          html += `
            <div class="my-6 p-3.5 bg-indigo-50 border-l-4 border-indigo-600 rounded-r-2xl shadow-xs">
              <div class="text-xs font-black uppercase text-indigo-950 tracking-wide flex items-center gap-2">
                <span>📢 PHẦN II: ĐỌC ĐIỀN THÔNG BÁO / QUẢNG CÁO (ANNOUNCEMENT & ADVERTISEMENT CLOZE)</span>
                <span class="text-[10px] font-mono px-2 py-0.5 bg-indigo-200/70 text-indigo-900 rounded font-bold">Câu 16–21</span>
              </div>
              <p class="text-[11px] text-indigo-800 italic mt-0.5">Read the following advertisement/announcement and mark the letter A, B, C or D to indicate the correct option that best fits each of the numbered blanks.</p>
            </div>
          `;
        } else if (q.id === 22) {
          html += `
            <div class="my-6 p-3.5 bg-purple-50 border-l-4 border-purple-600 rounded-r-2xl shadow-xs">
              <div class="text-xs font-black uppercase text-purple-950 tracking-wide flex items-center gap-2">
                <span>💬 PHẦN III: SẮP XẾP ĐOẠN HỘI THOẠI & ĐOẠN VĂN (DISCOURSE ARRANGEMENT)</span>
                <span class="text-[10px] font-mono px-2 py-0.5 bg-purple-200/70 text-purple-900 rounded font-bold">Câu 22–25</span>
              </div>
              <p class="text-[11px] text-purple-800 italic mt-0.5">Mark the letter A, B, C, or D to indicate the correct arrangement of the sentences to make a meaningful conversation or paragraph.</p>
            </div>
          `;
        } else if (q.id === 26) {
          html += `
            <div class="my-6 p-3.5 bg-emerald-50 border-l-4 border-emerald-600 rounded-r-2xl shadow-xs">
              <div class="text-xs font-black uppercase text-emerald-950 tracking-wide flex items-center gap-2">
                <span>📝 PHẦN IV: ĐỌC ĐIỀN ĐOẠN VĂN (PASSAGE CLOZE)</span>
                <span class="text-[10px] font-mono px-2 py-0.5 bg-emerald-200/70 text-emerald-900 rounded font-bold">Câu 26–30</span>
              </div>
              <p class="text-[11px] text-emerald-800 italic mt-0.5">Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits each of the numbered blanks.</p>
            </div>
          `;
        } else if (q.id === 31) {
          html += `
            <div class="my-6 p-3.5 bg-amber-50 border-l-4 border-amber-600 rounded-r-2xl shadow-xs">
              <div class="text-xs font-black uppercase text-amber-950 tracking-wide flex items-center gap-2">
                <span>📖 PHẦN V: ĐỌC HIỂU VĂN BẢN CHUYÊN SÂU (READING COMPREHENSION)</span>
                <span class="text-[10px] font-mono px-2 py-0.5 bg-amber-200/70 text-amber-900 rounded font-bold">Câu 31–40</span>
              </div>
              <p class="text-[11px] text-amber-800 italic mt-0.5">Read the following passage and mark the letter A, B, C, or D to indicate the correct answer to each of the questions.</p>
            </div>
          `;
        }
      }
      let passageToggleHtml = '';
      if (isEng && q.id >= 32 && q.id <= 40) {
        const isSecondPassage = (exam.code === '3012' && q.id >= 37 && currentReadingPassage2);
        const passageToDisplay = isSecondPassage ? currentReadingPassage2 : currentReadingPassage1;
        const passageLabel = isSecondPassage 
          ? '📖 BÀI ĐỌC 2: VOLUNTEER VACATIONS (CÂU 36–40)' 
          : '📖 BÀI ĐỌC HIỂU (ĐOẠN VĂN CÂU 31–40)';

        if (passageToDisplay) {
          passageToggleHtml = `
            <div class="mb-3">
              <button type="button" class="w-full text-xs font-bold text-amber-900 bg-amber-100/90 hover:bg-amber-200 border border-amber-300 rounded-xl px-3.5 py-2 flex items-center justify-between cursor-pointer transition shadow-2xs" onclick="const el = document.getElementById('readingPassage_${q.id}'); if (el) el.classList.toggle('hidden');">
                <span class="flex items-center gap-1.5 font-black uppercase text-amber-950">${passageLabel}</span>
                <span class="text-[11px] text-amber-800 font-semibold">👁️ Nhấn để ẩn / hiện bài đọc ▼</span>
              </button>
              <div id="readingPassage_${q.id}" class="mt-2 p-3.5 bg-amber-50/90 border border-amber-200 rounded-xl text-xs leading-relaxed text-slate-800 shadow-inner">
                ${passageToDisplay}
              </div>
            </div>
          `;
        }
      }

      const renderedQuestion = isEng ? formatEnglishQuestion(q.question) : q.question;
      const navItem1 = navMap[getQuestionFlagKey(exam, 1, q.id)];
      const hideCard1 = (navItem1 && !matchesQuestionFilter(navItem1)) ? 'hidden' : '';
      const flagged1 = !!(navItem1 && navItem1.isFlagged);
      const showInstant1 = !state.isSubmitted && state.instantFeedbackMode && !!userAns;
      const reveal1 = state.isSubmitted || showInstant1;

      html += `
        <div id="q_p1_${q.id}" class="question-item ${hideCard1} p-3.5 sm:p-4 rounded-xl border border-slate-200 bg-white hover:border-blue-300 transition-all shadow-sm">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-2.5">
            <div class="flex items-center gap-1.5 flex-wrap">
              <span class="inline-flex items-center justify-center bg-blue-100 text-blue-800 text-xs font-bold px-2.5 py-1 rounded-md shrink-0">
                Câu ${q.id}
              </span>
              ${questionLibraryBadge(q)}
            </div>
            <div class="flex items-center gap-1.5 shrink-0">
              <button type="button" data-flag-part="1" data-flag-qid="${q.id}"
                      class="flag-q-btn ${flagged1 ? 'is-flagged' : ''} px-2 py-1 rounded-lg border border-slate-200 bg-slate-50 hover:bg-amber-50 text-slate-500 text-[11px] font-bold flex items-center gap-1 cursor-pointer transition"
                      title="Đánh dấu câu cần ôn tập vào Sổ Ôn Tập">
                <span>🚩</span>
              </button>
              <button type="button" class="lg:hidden shrink-0 text-[11px] font-bold text-blue-700 bg-blue-50 hover:bg-blue-100 px-2 py-1 rounded-lg border border-blue-200 flex items-center gap-1 shadow-2xs cursor-pointer" onclick="window.scrollToOmrQuestion('p1_${q.id}')">
                <span>Tô OMR</span>
                <i data-lucide="arrow-right" class="w-3 h-3"></i>
              </button>
            </div>
          </div>
          <div class="text-slate-800 font-medium leading-relaxed text-[15px] question-text w-full min-w-0 mb-3">
            ${passageToggleHtml}
            ${renderedQuestion}
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5 pl-0 sm:pl-2">
            ${q.options.map((opt, idx) => {
              const letter = ['A', 'B', 'C', 'D'][idx];
              const isSelected = userAns === letter;
              let extraClasses = 'hover:bg-indigo-50/50 hover:border-indigo-300 border-slate-200 text-slate-700 bg-white';
              let badgeClasses = 'bg-slate-100 text-slate-600 border border-slate-200';
              
              if (reveal1) {
                if (letter === q.answer) {
                  extraClasses = 'bg-emerald-50/90 border-emerald-500 text-emerald-950 font-bold shadow-xs ring-1 ring-emerald-300';
                  badgeClasses = 'bg-emerald-600 text-white';
                } else if (isSelected && letter !== q.answer) {
                  extraClasses = 'bg-rose-50 border-rose-400 text-rose-800 line-through';
                  badgeClasses = 'bg-rose-600 text-white';
                }
              } else if (isSelected) {
                extraClasses = 'bg-indigo-50/80 border-indigo-600 text-indigo-950 font-bold shadow-xs ring-2 ring-indigo-200';
                badgeClasses = 'bg-indigo-600 text-white shadow-xs';
              }

              return `
                <div data-p1-qid="${q.id}" data-opt="${letter}"
                     class="option-item flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${extraClasses}">
                  <span class="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold font-mono shrink-0 transition-transform ${badgeClasses}">
                    ${letter}
                  </span>
                  <span class="text-sm font-medium leading-relaxed">${opt.replace(/^[A-D]\.\s*/, '')}</span>
                </div>
              `;
            }).join('')}
          </div>

          ${reveal1 ? `
            <div class="mt-4 p-3 ${showInstant1 ? (userAns === q.answer ? 'bg-emerald-50/80 border-emerald-500' : 'bg-rose-50/80 border-rose-500') : 'bg-amber-50/70 border-amber-400'} border-l-4 rounded-r-lg text-xs leading-relaxed text-slate-700">
              ${showInstant1 ? `<div class="font-extrabold mb-1 ${userAns === q.answer ? 'text-emerald-700' : 'text-rose-700'}">${userAns === q.answer ? '✓ Chính xác!' : `✗ Chưa đúng — Đáp án đúng là ${q.answer}`}</div>` : `<span class="font-bold text-amber-800">Lời giải chi tiết:</span>`}
              <div class="mt-1 solution-body">${q.solution || 'Đáp án đúng: ' + q.answer}</div>
              ${questionMetaHtml(q)}
            </div>
          ` : (adminSpy ? `
            <div class="mt-3 p-2.5 bg-violet-50/90 border border-violet-200 border-l-4 border-l-violet-600 rounded-r-lg text-xs text-violet-900 admin-xray-box">
              <div class="font-extrabold flex items-center gap-1.5"><span>🛡️ ADMIN X-RAY</span> • <span>Đáp án chuẩn: <b class="text-violet-700">${q.answer}</b></span></div>
              ${q.solution ? `<div class="mt-1 text-slate-700">${q.solution}</div>` : ''}
            </div>
          ` : '')}
        </div>
      `;
    });
    html += `</div></div>`;

    // PHẦN II (Chỉ hiển thị nếu có trong đề)
    if (exam.part2 && exam.part2.length > 0) {
      const p2Count = exam.part2.length;
      const scQ2 = getExamScoring(exam);
      const p2SubText = scQ2
        ? `Thí sinh trả lời từ câu 1 đến câu ${p2Count}. Trong mỗi ý a), b), c), d) thí sinh chọn ĐÚNG hoặc SAI. Chấm theo quy chế Bộ GD&ĐT: ${p2RuleText(getExamScoring(exam))}.`
        : (p2Count === 2)
        ? `Thí sinh trả lời từ câu 1 đến câu ${p2Count}. Trong mỗi ý a), b), c), d) ở mỗi câu, thí sinh chọn đúng hoặc sai (Mỗi ý 0,5 điểm).`
        : `Thí sinh trả lời từ câu 1 đến câu ${p2Count}. Trong mỗi ý a), b), c), d) ở mỗi câu, thí sinh chọn đúng hoặc sai.`;

      html += `
      <div class="mb-10">
        <div class="flex items-center gap-2 mb-4 pb-2 border-b-2 border-indigo-600">
          <span class="bg-indigo-600 text-white text-xs font-bold px-2.5 py-1 rounded">PHẦN II</span>
          <h2 class="text-base font-bold text-slate-800 uppercase tracking-wide">
            Câu trắc nghiệm đúng sai (${p2Count} câu - ${scQ2 ? fmtPt(scQ2.p2Max) : '4.0'} điểm)
          </h2>
        </div>
        <p class="text-xs text-slate-500 italic mb-4">
          ${p2SubText}
        </p>
        <div class="space-y-6">
    `;

    exam.part2.forEach(q => {
      const qAns = state.answers.part2[q.id] || {};
      const navItem2 = navMap[getQuestionFlagKey(exam, 2, q.id)];
      const hideCard2 = (navItem2 && !matchesQuestionFilter(navItem2)) ? 'hidden' : '';
      const flagged2 = !!(navItem2 && navItem2.isFlagged);
      html += `
        <div id="q_p2_${q.id}" class="question-item ${hideCard2} p-3.5 sm:p-4 rounded-xl border border-slate-200 bg-white hover:border-indigo-300 transition-all shadow-sm">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-2.5">
            <div class="flex items-center gap-1.5 flex-wrap">
              <span class="inline-flex items-center justify-center bg-indigo-100 text-indigo-800 text-xs font-bold px-2.5 py-1 rounded-md shrink-0">
                Câu ${q.id}
              </span>
              ${questionLibraryBadge(q)}
            </div>
            <div class="flex items-center gap-1.5 shrink-0">
              <button type="button" data-flag-part="2" data-flag-qid="${q.id}"
                      class="flag-q-btn ${flagged2 ? 'is-flagged' : ''} px-2 py-1 rounded-lg border border-slate-200 bg-slate-50 hover:bg-amber-50 text-slate-500 text-[11px] font-bold flex items-center gap-1 cursor-pointer transition"
                      title="Đánh dấu câu cần ôn tập vào Sổ Ôn Tập">
                <span>🚩</span>
              </button>
              <button type="button" class="lg:hidden shrink-0 text-[11px] font-bold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 px-2 py-1 rounded-lg border border-indigo-200 flex items-center gap-1 shadow-2xs cursor-pointer" onclick="window.scrollToOmrQuestion('p2_${q.id}')">
                <span>Tô OMR</span>
                <i data-lucide="arrow-right" class="w-3 h-3"></i>
              </button>
            </div>
          </div>
          <div class="text-slate-800 font-medium leading-relaxed text-[15px] question-text w-full min-w-0 mb-3">
            ${q.question}
          </div>
          <div class="space-y-2 pl-0 sm:pl-2">
            ${(q.statements || []).map(stmt => {
              const userVal = qAns[stmt.id];
              const isTrueSelected = userVal === true;
              const isFalseSelected = userVal === false;

              let aClass = 'text-slate-700';
              if (state.isSubmitted) {
                if (userVal === stmt.answer) {
                  aClass = 'text-emerald-800 font-medium';
                } else if (userVal !== undefined) {
                  aClass = 'text-rose-800 font-medium';
                }
              }

              const trueBtnClass = isTrueSelected 
                ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm ring-2 ring-emerald-200' 
                : 'bg-white text-slate-700 border-slate-200 hover:border-emerald-300 hover:bg-emerald-50/50';
              const falseBtnClass = isFalseSelected 
                ? 'bg-rose-600 text-white border-rose-600 shadow-sm ring-2 ring-rose-200' 
                : 'bg-white text-slate-700 border-slate-200 hover:border-rose-300 hover:bg-rose-50/50';

              return `
                <div class="p-3 rounded-xl border border-slate-200/90 bg-slate-50/40 hover:bg-slate-50 transition-all flex flex-col md:flex-row md:items-center justify-between gap-2.5">
                  <div class="text-sm ${aClass} leading-relaxed flex-1">
                    <span class="font-bold text-indigo-700 mr-1.5 font-mono">${stmt.id})</span>
                    <span>${stmt.text}</span>
                  </div>
                  <div class="flex items-center gap-2 shrink-0 self-end md:self-auto">
                    <button type="button" 
                            data-p2-qid="${q.id}" data-stmt="${stmt.id}" data-val="true"
                            class="p2-toggle-btn px-3.5 py-1.5 text-xs font-bold rounded-lg border transition-all active:scale-95 cursor-pointer ${trueBtnClass}">
                      ĐÚNG
                    </button>
                    <button type="button" 
                            data-p2-qid="${q.id}" data-stmt="${stmt.id}" data-val="false"
                            class="p2-toggle-btn px-3.5 py-1.5 text-xs font-bold rounded-lg border transition-all active:scale-95 cursor-pointer ${falseBtnClass}">
                      SAI
                    </button>
                    ${state.isSubmitted ? `
                      <span class="text-xs font-bold px-2 py-1 rounded-md shadow-2xs ${stmt.answer ? 'bg-emerald-100 text-emerald-800 border border-emerald-300' : 'bg-rose-100 text-rose-800 border border-rose-300'}">
                        Đáp án: ${stmt.answer ? 'Đúng' : 'Sai'}
                      </span>
                    ` : ''}
                  </div>
                </div>
              `;
            }).join('')}
          </div>

          ${state.isSubmitted ? `
            <div class="mt-4 p-3 bg-amber-50/70 border-l-4 border-amber-400 rounded-r-lg text-xs leading-relaxed text-slate-700">
              <span class="font-bold text-amber-800">Lời giải chi tiết:</span>
              ${q.solution ? `<div class="mt-1 solution-body">${q.solution}</div>` : `<ul class="mt-1 list-disc list-inside space-y-1">
                ${(q.statements || []).map(s => `<li><b>${s.id})</b> [${s.answer ? 'Đúng' : 'Sai'}]: ${s.solution || ''}</li>`).join('')}
              </ul>`}
              ${(() => { const sc2 = getExamScoring(exam); if (!sc2) return ''; const qa = state.answers.part2[q.id] || {}; const cnt = (q.statements || []).filter(s => qa[s.id] === s.answer).length; return `<div class="mt-2 text-[11px] font-bold text-indigo-800">Bạn đúng ${cnt}/4 ý → +${fmtPt(tfScoreBgd(cnt, sc2.p2PerQ))}đ</div>`; })()}
              ${questionMetaHtml(q)}
            </div>
          ` : (adminSpy ? `
            <div class="mt-3 p-2.5 bg-violet-50/90 border border-violet-200 border-l-4 border-l-violet-600 rounded-r-lg text-xs text-violet-900 admin-xray-box">
              <div class="font-extrabold">🛡️ ADMIN X-RAY • ${(q.statements || []).map(s => `${s.id}: <b class="${s.answer ? 'text-emerald-700' : 'text-rose-700'}">${s.answer ? 'Đúng' : 'Sai'}</b>`).join(' | ')}</div>
            </div>
          ` : '')}
        </div>
      `;
    });
    html += `</div></div>`;
    }

    // PHẦN III (Chỉ hiển thị nếu có trong đề)
    if (exam.part3 && exam.part3.length > 0) {
      const p3Count = exam.part3.length;
      const scQ3 = getExamScoring(exam);
      const p3Points = scQ3 ? fmtPt(scQ3.p3Max) : (isPhys ? '1.5' : '3.0');
      const p3PerQ = scQ3 ? fmtPt(scQ3.p3) : (isPhys ? '0.5' : (p3Count === 3 ? '1.0' : '0.5'));

      html += `
      <div class="mb-10">
        <div class="flex items-center gap-2 mb-4 pb-2 border-b-2 border-emerald-600">
          <span class="bg-emerald-600 text-white text-xs font-bold px-2.5 py-1 rounded">PHẦN III</span>
          <h2 class="text-base font-bold text-slate-800 uppercase tracking-wide">
            Câu trắc nghiệm trả lời ngắn (${p3Count} câu - ${p3Points} điểm)
          </h2>
        </div>
        <p class="text-xs text-slate-500 italic mb-4">
          Thí sinh trả lời từ câu 1 đến câu ${p3Count}. Tô các ô tròn tương ứng với các chữ số của kết quả (chuẩn OMR 4 cột Bộ GD&ĐT, ${p3PerQ} điểm / câu).
        </p>
        <div class="space-y-6">
    `;

    exam.part3.forEach(q => {
      const userValStr = getPart3Answer(q.id);
      const isCorrect = state.isSubmitted && isPart3Correct(userValStr, q.accepted || q.answer);
      const columnsHtml = renderPart3ColumnsHtml(q, 'paper');
      const navItem3 = navMap[getQuestionFlagKey(exam, 3, q.id)];
      const hideCard3 = (navItem3 && !matchesQuestionFilter(navItem3)) ? 'hidden' : '';
      const flagged3 = !!(navItem3 && navItem3.isFlagged);

      html += `
        <div id="q_p3_${q.id}" class="question-item ${hideCard3} p-3.5 sm:p-4 rounded-xl border border-slate-200 bg-white hover:border-emerald-300 transition-all shadow-sm">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-2.5">
            <div class="flex items-center gap-1.5 flex-wrap">
              <span class="inline-flex items-center justify-center bg-emerald-100 text-emerald-800 text-xs font-bold px-2.5 py-1 rounded-md shrink-0">
                Câu ${q.id}
              </span>
              ${questionLibraryBadge(q)}
            </div>
            <div class="flex items-center gap-1.5 shrink-0">
              <button type="button" data-flag-part="3" data-flag-qid="${q.id}"
                      class="flag-q-btn ${flagged3 ? 'is-flagged' : ''} px-2 py-1 rounded-lg border border-slate-200 bg-slate-50 hover:bg-amber-50 text-slate-500 text-[11px] font-bold flex items-center gap-1 cursor-pointer transition"
                      title="Đánh dấu câu cần ôn tập vào Sổ Ôn Tập">
                <span>🚩</span>
              </button>
              <button type="button" class="lg:hidden shrink-0 text-[11px] font-bold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 px-2 py-1 rounded-lg border border-emerald-200 flex items-center gap-1 shadow-2xs cursor-pointer" onclick="window.scrollToOmrQuestion('p3_${q.id}')">
                <span>Tô OMR</span>
                <i data-lucide="arrow-right" class="w-3 h-3"></i>
              </button>
            </div>
          </div>
          <div class="text-slate-800 font-medium leading-relaxed text-[15px] question-text w-full min-w-0 mb-3">
            ${q.question}
          </div>

          <!-- Dạng tô đáp số OMR 4 cột chuẩn Bộ GD&ĐT 2025 -->
          <div class="mt-3 p-3.5 rounded-xl border border-emerald-200 bg-emerald-50/30">
            <div class="flex flex-wrap items-center justify-between gap-2 mb-3 pb-2 border-b border-emerald-200/60">
              <div class="flex items-center gap-2">
                <span class="text-xs font-bold uppercase tracking-wider text-emerald-900 flex items-center gap-1.5">
                  <i data-lucide="circle-dot" class="w-3.5 h-3.5 text-emerald-600"></i>
                  <span>Tô đáp án (4 cột OMR):</span>
                </span>
                ${userValStr ? `
                  <span class="text-xs font-mono font-extrabold px-2 py-0.5 rounded bg-emerald-600 text-white shadow-2xs">
                    Đã tô: ${userValStr}
                  </span>
                ` : `
                  <span class="text-xs text-slate-400 italic">Chưa tô</span>
                `}
              </div>

              <div class="flex items-center gap-2">
                ${!state.isSubmitted ? `
                  <button type="button" 
                          data-p3-paper-clear="${q.id}"
                          class="px-2.5 py-1 text-xs font-semibold text-rose-700 bg-white hover:bg-rose-50 rounded-lg border border-rose-300 shadow-2xs transition flex items-center gap-1">
                    <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
                    <span>Xóa vết tô</span>
                  </button>
                ` : ''}
                ${state.isSubmitted ? `
                  <span class="text-xs font-mono font-bold px-2.5 py-1 rounded-lg ${
                    isCorrect ? 'bg-emerald-600 text-white' : 'bg-rose-600 text-white'
                  } shadow-2xs">
                    ${isCorrect ? `ĐÚNG (+${p3PerQ}đ)` : 'SAI (0đ)'} • Đáp án: ${q.answer}
                  </span>
                ` : ''}
              </div>
            </div>

            <div class="flex justify-center p-3 bg-white rounded-lg border border-emerald-100 shadow-2xs">
              <div class="grid grid-cols-4 gap-3 sm:gap-5">
                ${columnsHtml}
              </div>
            </div>
          </div>

          ${state.isSubmitted ? `
            <div class="mt-4 p-3 bg-amber-50/70 border-l-4 border-amber-400 rounded-r-lg text-xs leading-relaxed text-slate-700">
              <span class="font-bold text-amber-800">Lời giải chi tiết:</span>
              <div class="mt-1 solution-body">${q.solution}</div>
              ${questionMetaHtml(q)}
            </div>
          ` : (adminSpy ? `
            <div class="mt-3 p-2.5 bg-violet-50/90 border border-violet-200 border-l-4 border-l-violet-600 rounded-r-lg text-xs text-violet-900 admin-xray-box">
              <div class="font-extrabold">🛡️ ADMIN X-RAY • Đáp số chuẩn: <b class="text-violet-700">${q.answer}</b></div>
              ${q.solution ? `<div class="mt-1 text-slate-700">${q.solution}</div>` : ''}
            </div>
          ` : '')}
        </div>
      `;
    });
    html += `</div></div>`;
    }

    // PHẦN IV – TỰ LUẬN (không tự chấm: ghi chú + tự đối chiếu lời giải & thang điểm)
    if (Array.isArray(exam.part4) && exam.part4.length > 0) {
      const scQ4 = getExamScoring(exam);
      const p4Count = exam.part4.length;
      html += `
      <div class="mb-10">
        <div class="flex items-center gap-2 mb-4 pb-2 border-b-2 border-amber-500">
          <span class="bg-amber-500 text-white text-xs font-bold px-2.5 py-1 rounded">PHẦN IV</span>
          <h2 class="text-base font-bold text-slate-800 uppercase tracking-wide">
            Tự luận (${p4Count} câu - ${scQ4 ? fmtPt(scQ4.p4Max) : p4Count} điểm)
          </h2>
        </div>
        <p class="text-xs text-slate-500 italic mb-4">
          Trình bày lời giải ra giấy nháp (có thể ghi tóm tắt vào ô bên dưới). Phần này <b>không chấm tự động</b>: sau khi nộp bài, hãy mở lời giải + thang điểm, tự đối chiếu và tự chấm để cộng vào tổng điểm.
        </p>
        <div class="space-y-6">`;
      exam.part4.forEach(q => {
        const navItem4 = navMap[getQuestionFlagKey(exam, 4, q.id)];
        const hideCard4 = (navItem4 && !matchesQuestionFilter(navItem4)) ? 'hidden' : '';
        const flagged4 = !!(navItem4 && navItem4.isFlagged);
        const note = (state.answers.part4 && state.answers.part4[q.id]) || '';
        const self = (state.answers.selfScore || {})[q.id];
        const maxPt = Number(q.points || 1);
        const steps = [];
        for (let v = 0; v <= maxPt + 1e-9; v += 0.25) steps.push(Math.round(v * 100) / 100);
        html += `
        <div id="q_p4_${q.id}" class="question-item ${hideCard4} p-3.5 sm:p-4 rounded-xl border border-slate-200 bg-white hover:border-amber-300 transition-all shadow-sm">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-2.5">
            <div class="flex items-center gap-1.5 flex-wrap">
              <span class="inline-flex items-center justify-center bg-amber-100 text-amber-800 text-xs font-bold px-2.5 py-1 rounded-md shrink-0">Câu ${q.id}</span>
              ${questionLibraryBadge(q)}
            </div>
            <div class="flex items-center gap-1.5 shrink-0">
              <span class="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200">${fmtPt(maxPt)}đ</span>
              <button type="button" data-flag-part="4" data-flag-qid="${q.id}"
                      class="flag-q-btn ${flagged4 ? 'is-flagged' : ''} px-2 py-1 rounded-lg border border-slate-200 bg-slate-50 hover:bg-amber-50 text-slate-500 text-[11px] font-bold flex items-center gap-1 cursor-pointer transition"
                      title="Đánh dấu câu cần ôn tập vào Sổ Ôn Tập"><span>🚩</span></button>
            </div>
          </div>
          <div class="text-slate-800 font-medium leading-relaxed text-[15px] question-text w-full min-w-0 mb-3">${q.question}</div>
          <textarea data-p4-note="${q.id}" ${state.isSubmitted || !state.omrState.isCodeUnlocked ? 'readonly' : ''} rows="4"
                    class="essay-note w-full mt-1 p-3 text-sm rounded-xl border border-slate-200 bg-amber-50/30 focus:bg-white focus:border-amber-400 focus:ring-2 focus:ring-amber-100 outline-none transition"
                    placeholder="Ghi tóm tắt các bước giải / kết quả của em (không bắt buộc)...">${String(note).replace(/</g, '&lt;')}</textarea>
          ${state.isSubmitted ? `
            <div class="mt-4 p-3 bg-amber-50/70 border-l-4 border-amber-400 rounded-r-lg text-xs leading-relaxed text-slate-700">
              <span class="font-bold text-amber-800">Lời giải chi tiết & thang điểm:</span>
              <div class="mt-1 solution-body">${q.solution}</div>
              ${questionMetaHtml(q)}
            </div>
            <div class="mt-3 p-3 rounded-xl border border-dashed border-amber-300 bg-white flex flex-wrap items-center gap-2">
              <span class="text-xs font-bold text-slate-700">✍️ Tự chấm câu ${q.id}:</span>
              ${steps.map(v => `<button type="button" data-p4-self="${q.id}" data-val="${v}" class="self-score-btn ${Number(self) === v ? 'is-active' : ''}">${fmtPt(v)}</button>`).join('')}
              <span class="text-[11px] text-slate-500 italic">(đối chiếu từng bước với thang điểm ở trên)</span>
            </div>
          ` : (adminSpy ? `
            <div class="mt-3 p-2.5 bg-violet-50/90 border border-violet-200 border-l-4 border-l-violet-600 rounded-r-lg text-xs text-violet-900 admin-xray-box">
              <div class="font-extrabold">🛡️ ADMIN X-RAY • Lời giải tự luận</div>
              <div class="mt-1 text-slate-700">${q.solution}</div>
            </div>` : '')}
        </div>`;
      });
      html += `</div></div>`;
    }

    if (visibleCount === 0 && navItems.length > 0) {
      html += `
        <div class="my-6 p-6 text-center rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 space-y-2.5">
          <div class="text-sm font-bold text-slate-700">Không có câu hỏi nào thuộc bộ lọc hiện tại.</div>
          <button type="button" data-reset-qfilter="all" class="px-4 py-1.5 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 cursor-pointer transition">
            Hiển thị tất cả câu hỏi
          </button>
        </div>
      `;
    }

    // Chỉ thay các câu có HTML khác lần vẽ trước; `fresh` = phần vừa được vẽ mới, cần gắn sự kiện
    const fresh = paintQuestions(container, exam, html);

    fresh.querySelectorAll('[data-reset-qfilter]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.questionFilter = 'all';
        renderQuestions(exam);
        renderMath();
      });
    });

    fresh.querySelectorAll('[data-flag-qid]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const part = parseInt(btn.getAttribute('data-flag-part') || '1', 10);
        const qid = parseInt(btn.getAttribute('data-flag-qid'), 10);
        const list = part === 1 ? (exam.part1 || []) : (part === 2 ? (exam.part2 || []) : (part === 4 ? (exam.part4 || []) : (exam.part3 || [])));
        const qObj = list.find(x => x.id === qid);
        if (!qObj || !window.StudyHub || typeof window.StudyHub.toggleFlag !== 'function') return;
        const flagKey = getQuestionFlagKey(exam, part, qid);
        const flaggedNow = window.StudyHub.toggleFlag(flagKey, buildFlagPayload(exam, part, qObj));
        btn.classList.toggle('is-flagged', flaggedNow);
        renderQuestionNavigator(exam);
        showToast(flaggedNow ? `🚩 Đã lưu Câu ${qid} vào Sổ Ôn Tập` : `Đã bỏ đánh dấu Câu ${qid}`);
      });
    });

    // Attach listeners on paper options
    fresh.querySelectorAll('.option-item').forEach(el => {
      el.addEventListener('click', () => {
        if (state.isSubmitted) return;
        const qid = parseInt(el.getAttribute('data-p1-qid'));
        const opt = el.getAttribute('data-opt');
        togglePart1Answer(qid, opt);
      });
    });

    fresh.querySelectorAll('.p2-toggle-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        if (state.isSubmitted) return;
        const qid = parseInt(btn.getAttribute('data-p2-qid'));
        const stmt = btn.getAttribute('data-stmt');
        const val = btn.getAttribute('data-val') === 'true';
        setPart2Answer(qid, stmt, val);
      });
    });

    fresh.querySelectorAll('[data-p3-paper-bubble]').forEach(bubble => {
      bubble.addEventListener('click', () => {
        const qid = parseInt(bubble.getAttribute('data-p3-paper-bubble'));
        const col = parseInt(bubble.getAttribute('data-col'));
        const val = bubble.getAttribute('data-val');
        togglePart3Bubble(qid, col, val);
      });
    });

    fresh.querySelectorAll('[data-p3-paper-clear]').forEach(btn => {
      btn.addEventListener('click', () => {
        const qid = parseInt(btn.getAttribute('data-p3-paper-clear'));
        clearPart3Question(qid);
      });
    });

    fresh.querySelectorAll('[data-p4-note]').forEach(ta => {
      ta.addEventListener('input', () => {
        if (state.isSubmitted) return;
        if (!state.answers.part4) state.answers.part4 = {};
        state.answers.part4[parseInt(ta.getAttribute('data-p4-note'))] = ta.value;
        // Phòng thi: gửi bài tự luận cho giám thị xem trực tiếp (Proctor tự gộp tin, tối đa 1 tin/1,2 s)
        if (window.Proctor && typeof window.Proctor.getRoomCode === 'function' && window.Proctor.getRoomCode()) updateProgress();
      });
    });

    fresh.querySelectorAll('[data-p4-self]').forEach(btn => {
      btn.addEventListener('click', () => {
        const qid = parseInt(btn.getAttribute('data-p4-self'));
        const v = parseFloat(btn.getAttribute('data-val'));
        if (!state.answers.selfScore) state.answers.selfScore = {};
        state.answers.selfScore[qid] = v;
        applyEssaySelfScore(exam);
        container.querySelectorAll(`[data-p4-self="${qid}"]`).forEach(b => b.classList.toggle('is-active', parseFloat(b.getAttribute('data-val')) === v));
        playBeep(880, 0.05);
      });
    });
  }

  // Cập nhật tổng điểm khi học sinh tự chấm phần tự luận
  function applyEssaySelfScore(exam) {
    if (!state.results || !exam || state.results.forcedBy) return;
    const p4 = getPart4SelfTotal(exam);
    state.results.p4Self = p4;
    state.results.totalScore = Math.min(10, Math.round(((state.results.objScore || 0) + p4) * 100) / 100);
    try {
      const history = JSON.parse(localStorage.getItem('omr_exam_history') || '[]');
      if (history[0] && String(history[0].code) === String(exam.code) && history[0].date === state.results.submittedAt) {
        const rInfo = getRankByScore(state.results.totalScore);
        history[0].score = state.results.totalScore;
        history[0].rank = rInfo.name; history[0].rankIcon = rInfo.icon; history[0].rankBadgeClass = rInfo.badgeClass;
        localStorage.setItem('omr_exam_history', JSON.stringify(history));
      }
      if (window.CloudAuth && typeof window.CloudAuth.scheduleSync === 'function') {
        window.CloudAuth.scheduleSync();
      }
    } catch (e) {}
    showToast(`✍️ Tự luận: ${fmtPt(p4)}đ • Tổng điểm mới: ${fmtPt(state.results.totalScore)}/10`);
    const scoreEl = document.getElementById('essaySelfTotalBadge');
    if (scoreEl) scoreEl.textContent = `${fmtPt(p4)}đ`;
    const totEl = document.getElementById('resScore');
    if (totEl) totEl.textContent = state.results.totalScore.toFixed(2);
  }

  // KaTeX rendering
  function renderMath(targetElem) {
    if (!targetElem && pendingMathRoots) { // vừa vẽ tiết kiệm → chỉ dựng công thức trong các câu mới thay
      const roots = pendingMathRoots;
      pendingMathRoots = [];
      roots.forEach(r => { if (r.isConnected) renderMath(r); });
      return;
    }
    const element = targetElem || document.getElementById('examPaperContainer') || document.body;
    if (typeof renderMathInElement === 'function') {
      if (!targetElem) pendingMathRoots = [];
      try {
        renderMathInElement(element, {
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
      } catch (e) {}
    } else {
      setTimeout(() => renderMath(element), 150);
    }
  }
  window.renderMath = renderMath;

  // Progress Bar
  function updateProgress() {
    const exam = getCurrentExam();
    if (!exam) return;

    const isLit = (state.currentSubject === 'literature') || (exam && isLitCode(exam.code));
    if (isLit) {
      const payload = (window.LiteratureStudio && window.LiteratureStudio.Workspace)
        ? window.LiteratureStudio.Workspace.getSubmissionPayload(exam)
        : { readingAnswers: {}, writingAnswers: state.answers.literature || {} };
      const model = window.getLiteratureExamModel ? window.getLiteratureExamModel(exam) : null;
      let total = 2;
      let answered = 0;
      if (model) {
        const rq = (model.reading && model.reading.questions) || [];
        const tks = model.tasks || [];
        total = rq.length + tks.length || 1;
        rq.forEach(q => { if (String((payload.readingAnswers && payload.readingAnswers[q.id]) || '').trim()) answered++; });
        tks.forEach(tk => { if (String((payload.writingAnswers && payload.writingAnswers[tk.key]) || '').trim()) answered++; });
      } else {
        answered = (state.answers.literature?.p1?.trim() ? 1 : 0) + (state.answers.literature?.p2?.trim() ? 1 : 0);
      }
      const pct = Math.round((answered / Math.max(1, total)) * 100);
      const bar = document.getElementById('examProgressBar');
      if (bar) bar.style.width = `${pct}%`;
      const text = document.getElementById('examProgressText');
      if (text) text.innerText = `${answered}/${total} mục (${pct}%)`;
      const badgeText = `${answered}/${total}`;
      const mOmrBadge = document.getElementById('mobileOmrBadge');
      if (mOmrBadge) mOmrBadge.innerText = badgeText;
      const mFabBadge = document.getElementById('mobileFabBadge');
      if (mFabBadge) mFabBadge.innerText = badgeText;
      if (window.Proctor && typeof window.Proctor.notifyProgress === 'function') {
        window.Proctor.notifyProgress(answered, total, pct, {
          literature: payload
        });
      }
      return;
    }

    if (exam.code === '1013' || (exam.part1.length > 12 && (!exam.part2 || exam.part2.length === 0))) {
      const total = exam.part1.length;
      const answered = Object.keys(state.answers.part1).length;
      const pct = Math.round((answered / total) * 100);
      const bar = document.getElementById('examProgressBar');
      if (bar) bar.style.width = `${pct}%`;

      const text = document.getElementById('examProgressText');
      if (text) text.innerText = `${answered}/${total} câu (${pct}%)`;

      const badgeText = `${answered}/${total}`;
      const mOmrBadge = document.getElementById('mobileOmrBadge');
      if (mOmrBadge) mOmrBadge.innerText = badgeText;
      const mFabBadge = document.getElementById('mobileFabBadge');
      if (mFabBadge) mFabBadge.innerText = badgeText;
      if (window.Proctor && typeof window.Proctor.notifyProgress === 'function') {
        window.Proctor.notifyProgress(answered, total, pct, {
          part1: state.answers.part1,
          part2: state.answers.part2,
          part3: state.answers.part3
        });
      }
      return;
    }

    const p1Len = exam.part1 ? exam.part1.length : 12;
    const p2Len = exam.part2 ? exam.part2.length : 4;
    const p3Len = exam.part3 ? exam.part3.length : 6;
    const total = p1Len + p2Len + p3Len;
    let answered = 0;

    answered += Object.keys(state.answers.part1).length;

    for (let i = 1; i <= p2Len; i++) {
      if (state.answers.part2[i] && Object.keys(state.answers.part2[i]).length === 4) {
        answered++;
      }
    }

    for (let i = 1; i <= p3Len; i++) {
      if (isPart3Answered(i)) {
        answered++;
      }
    }

    const pct = Math.round((answered / total) * 100);
    const bar = document.getElementById('examProgressBar');
    if (bar) bar.style.width = `${pct}%`;

    const text = document.getElementById('examProgressText');
    if (text) text.innerText = `${answered}/${total} câu (${pct}%)`;

    const badgeText = `${answered}/${total}`;
    const mOmrBadge = document.getElementById('mobileOmrBadge');
    if (mOmrBadge) mOmrBadge.innerText = badgeText;
    const mFabBadge = document.getElementById('mobileFabBadge');
    if (mFabBadge) mFabBadge.innerText = badgeText;

    if (window.Proctor && typeof window.Proctor.notifyProgress === 'function') {
      window.Proctor.notifyProgress(answered, total, pct, {
        part1: state.answers.part1,
        part2: state.answers.part2,
        part3: state.answers.part3,
        part4: state.answers.part4 || {}
      });
    }
  }

  // Timer with Wall-Clock Delta (Guarantees 100% precision on mobile / sleep / background)
  function startTimer() {
    if (state.timer.isRunning) return;
    if (!state.examStartTime) state.examStartTime = Date.now();
    state.timer.isRunning = true;
    state.timer.targetEndTime = Date.now() + state.timer.remainingSeconds * 1000;
    updateTimerDisplay();

    if (state.timer.intervalId) clearInterval(state.timer.intervalId);
    state.timer.intervalId = setInterval(() => {
      if (!state.timer.isRunning || state.isSubmitted) return;

      const now = Date.now();
      if (state.timer.targetEndTime) {
        state.timer.remainingSeconds = Math.max(0, Math.round((state.timer.targetEndTime - now) / 1000));
      } else {
        state.timer.remainingSeconds--;
      }
      updateTimerDisplay();

      if (state.timer.remainingSeconds === 300) {
        playBeep(900, 0.3);
        showToast("Còn 5 phút cuối cùng! Thí sinh kiểm tra lại bài làm.");
      }

      if (state.timer.remainingSeconds <= 0) {
        clearInterval(state.timer.intervalId);
        state.timer.isRunning = false;
        const exam = getCurrentExam();
        const isLit = state.currentSubject === 'literature' || (exam && isLitCode(exam.code));
        const isPhys = state.currentSubject === 'physics' || (exam && exam.code && String(exam.code).startsWith('20'));
        const isEng = state.currentSubject === 'english' || (exam && exam.code && String(exam.code).startsWith('30'));
        const durationMins = (exam && exam.timeMinutes) ? exam.timeMinutes : ((exam && exam.code === '1013') ? 40 : ((isPhys || isLit) ? 45 : (isEng ? 40 : 90)));
        alert(`Đã hết thời gian ${durationMins} phút! Hệ thống tiến hành thu bài và chấm điểm.`);
        submitExam(true);
      }
    }, 1000);
  }

  function toggleTimerPause() {
    state.timer.isRunning = !state.timer.isRunning;
    const btn = document.getElementById('pauseTimerBtn');
    if (btn) {
      btn.innerHTML = state.timer.isRunning 
        ? `<i data-lucide="pause" class="w-4 h-4"></i> Tạm dừng` 
        : `<i data-lucide="play" class="w-4 h-4"></i> Tiếp tục`;
      if (window.lucide) window.lucide.createIcons();
    }
  }

  function updateTimerDisplay() {
    const mins = Math.floor(state.timer.remainingSeconds / 60);
    const secs = state.timer.remainingSeconds % 60;
    const formatted = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    if (window.LiteratureStudio && window.LiteratureStudio.Workspace) {
      window.LiteratureStudio.Workspace.syncTimer(formatted);
    }
    const timerEl = document.getElementById('examTimer');
    if (timerEl) {
      timerEl.innerText = formatted;
      const timerContainer = timerEl.parentElement;
      const timerBox = document.getElementById('examTimerBox') || timerContainer;

      if (state.timer.remainingSeconds <= 300) {
        // <= 5 minutes: Red border
        if (timerBox) {
          timerBox.classList.remove('timer-warn');
          timerBox.classList.add('timer-critical');
        }
        timerEl.classList.add('text-rose-600', 'animate-pulse');
      } else if (state.timer.remainingSeconds <= 600) {
        // <= 10 minutes: Amber border
        if (timerBox) {
          timerBox.classList.remove('timer-critical');
          timerBox.classList.add('timer-warn');
        }
        timerEl.classList.remove('text-rose-600', 'animate-pulse');
      } else {
        // Normal clean state
        if (timerBox) {
          timerBox.classList.remove('timer-critical', 'timer-warn');
        }
        timerEl.classList.remove('text-rose-600', 'animate-pulse');
      }
    }
  }

  function showToast(msg) {
    const toast = document.createElement('div');
    toast.className = 'fixed bottom-4 left-3 right-3 sm:left-auto sm:bottom-auto sm:top-16 sm:right-4 bg-slate-900/95 text-white px-4 py-2.5 rounded-xl text-xs sm:text-sm shadow-2xl z-50 transition-all transform translate-y-2 sm:-translate-y-2 opacity-0 flex items-center gap-2 border border-slate-700 pointer-events-none sm:max-w-sm';
    toast.innerHTML = `<span class="w-2.5 h-2.5 rounded-full bg-amber-400 shrink-0"></span> <span>${msg}</span>`;
    document.body.appendChild(toast);
    setTimeout(() => toast.classList.remove('translate-y-2', 'sm:-translate-y-2', 'opacity-0'), 10);
    setTimeout(() => {
      toast.classList.add('translate-y-2', 'sm:-translate-y-2', 'opacity-0');
      setTimeout(() => toast.remove(), 300);
    }, 3600);
  }

  // Submit and Scoring
  function submitExam(force = false, forceReason = null) {
    if (state.isSubmitted) return;

    // 1. Auto-init assigned ticket if missing
    if (!state.assignedTicket) {
      const defBySubj = state.currentSubject === 'literature' ? '4001' : (state.currentSubject === 'english' ? '3001' : (state.currentSubject === 'physics' ? '2001' : (state.currentSubject === 'chemistry' ? '5001' : (state.currentSubject === 'biology' ? '6001' : '1001'))));
      state.assignedTicket = {
        name: (state.omrState && state.omrState.studentName) || "Thí sinh",
        className: (state.omrState && state.omrState.studentClass) || "10A",
        sbd: (state.omrState && state.omrState.sbdDigits && state.omrState.sbdDigits.join('')) || "100000",
        targetCode: defBySubj
      };
    }

    // 2. ALWAYS auto-unlock exam code upon submission so student is NEVER blocked!
    state.omrState.isCodeUnlocked = true;
    if (state.assignedTicket && state.assignedTicket.targetCode) {
      state.omrState.codeDigits = state.assignedTicket.targetCode.split('');
    }
    const sealedContainer = document.getElementById('examSealedNotice');
    const questionsContainer = document.getElementById('examQuestions');
    if (sealedContainer) sealedContainer.classList.add('hidden');
    if (questionsContainer) questionsContainer.classList.remove('hidden');
    const banner = document.getElementById('omrMobileLockBanner');
    if (banner) banner.classList.add('hidden');

    let exam = getCurrentExam();
    const isLit = (state.currentSubject === 'literature') || (exam && isLitCode(exam.code));
    if (isLit) {
      const studioPayload = (window.LiteratureStudio && window.LiteratureStudio.Workspace)
        ? window.LiteratureStudio.Workspace.getSubmissionPayload(exam)
        : {
            readingAnswers: {},
            writingAnswers: { part1: state.answers.literature?.p1 || "", part2: state.answers.literature?.p2 || "" },
            part1: state.answers.literature?.p1 || "",
            part2: state.answers.literature?.p2 || ""
          };

      const model = window.getLiteratureExamModel ? window.getLiteratureExamModel(exam) : null;
      if (!force && model) {
        let missingCount = 0;
        if (model.reading && Array.isArray(model.reading.questions)) {
          model.reading.questions.forEach(q => {
            if (!String((studioPayload.readingAnswers && studioPayload.readingAnswers[q.id]) || '').trim()) missingCount++;
          });
        }
        (model.tasks || []).forEach(tk => {
          if (!String((studioPayload.writingAnswers && studioPayload.writingAnswers[tk.key]) || '').trim()) missingCount++;
        });
        if (missingCount > 0) {
          let ok = confirm(`Bạn còn ${missingCount} mục chưa hoàn thành. Bản nháp đã được lưu an toàn — bạn vẫn muốn nộp bài để chấm Rubric ngay chứ?`);
          if (!ok) return;
        }
      }

      if (window.LiteratureStudio && window.LiteratureStudio.DraftStore) {
        window.LiteratureStudio.DraftStore.flushNow();
        window.LiteratureStudio.DraftStore.clearActiveSession();
      }

      const litReport = (window.LiteratureGrader && typeof window.LiteratureGrader.gradeLiteratureExam === 'function' && model)
        ? window.LiteratureGrader.gradeLiteratureExam(model, studioPayload)
        : {
            totalScore: 0,
            maxScore: 10,
            scoreDisclaimer: "Điểm AI ước lượng tham khảo.",
            uncertaintyNote: "",
            criteriaBreakdown: [],
            specificComments: [],
            strongPassages: [],
            weakPassages: [],
            seriousErrors: [],
            improvementDirections: [],
            rewriteSuggestions: [],
            sectionResults: {}
          };

      const totalScore = forceReason ? 0 : Number(litReport.totalScore || 0);
      if (window.LiteratureStudio && window.LiteratureStudio.DraftStore && exam) {
        window.LiteratureStudio.DraftStore.saveLastEvaluation(exam.code, litReport);
      }

      const secRes = litReport.sectionResults || {};
      const p1Res = secRes.part1 || secRes.paragraph || secRes.reading || { totalScore: 0 };
      const p2Res = secRes.part2 || secRes.essay || secRes.paragraph || { totalScore: 0 };

      state.isSubmitted = true;
      state.timer.isRunning = false;
      if (state.timer.intervalId) {
        clearInterval(state.timer.intervalId);
        state.timer.intervalId = null;
      }
      state.results = {
        isLiterature: true,
        litReport,
        p1Score: Number(p1Res.totalScore || 0),
        p1Result: p1Res,
        p2Score: Number(p2Res.totalScore || 0),
        p2Result: p2Res,
        totalScore,
        timeUsedSecs: Math.max(0, state.timer.totalSeconds - state.timer.remainingSeconds),
        forcedBy: forceReason,
        submittedAt: new Date().toLocaleString('vi-VN')
      };

      try { saveHistory(); } catch (e) {}
      try { exitExamFullscreen(); } catch (e) {}
      removeExamWatermark();
      if (window.SolutionPermissions && typeof window.SolutionPermissions.recordSubmission === 'function') {
        try {
          window.SolutionPermissions.recordSubmission({
            examCode: (state.assignedTicket && state.assignedTicket.targetCode) || exam.code,
            subject: 'literature',
            mode: 'exam',
            score: totalScore,
            publicIds: [exam.part1 && exam.part1.libraryId, exam.part2 && exam.part2.libraryId].filter(Boolean)
          });
        } catch (e) {}
      }
      showResultModal();
      return;
    }

    const isPractice40 = !!(exam && (exam.code === '1013' || (exam.part1 && exam.part1.length > 12 && (!exam.part2 || exam.part2.length === 0))));
    const isPhys = (state.currentSubject === 'physics') || !!(exam && exam.code && (exam.code.startsWith('20') || exam.code === '2999'));

    // Check missing questions
    let missingP1 = 0;
    if (exam.part1) {
      exam.part1.forEach(q => { if (!state.answers.part1[q.id]) missingP1++; });
    }
    let missingP2 = 0;
    if (exam.part2) {
      exam.part2.forEach(q => {
        const qAns = state.answers.part2[q.id] || {};
        (q.statements || []).forEach(s => { if (qAns[s.id] === undefined) missingP2++; });
      });
    }
    let missingP3 = 0;
    if (exam.part3) {
      exam.part3.forEach(q => {
        if (!isPart3Answered(q.id)) missingP3++;
      });
    }

    const totalMissing = isPractice40 ? missingP1 : (missingP1 + Math.ceil(missingP2 / 4) + missingP3);

    // Confirmation prompt (safe try-catch so mobile doesn't block)
    if (!force && totalMissing > 0) {
      let ok = true;
      try {
        ok = confirm(`Bạn còn ${totalMissing} câu/ý chưa hoàn thành.\n\nBạn có chắc chắn muốn nộp bài và chấm điểm ngay?`);
      } catch (e) {
        ok = true;
      }
      if (!ok) return;
    }

    // Mark as submitted
    state.isSubmitted = true;
    state.timer.isRunning = false;
    if (state.timer.intervalId) clearInterval(state.timer.intervalId);

    // 3. UNCONDITIONALLY DISMISS ALL OVERLAYS & MODALS THAT COULD BLOCK RESULT MODAL
    const lockModal = document.getElementById('fullscreenLockdownModal');
    if (lockModal) {
      lockModal.classList.add('hidden');
      lockModal.classList.remove('flex');
      lockModal.style.display = 'none';
    }
    if (state.lockdownCountdownInterval) {
      clearInterval(state.lockdownCountdownInterval);
      state.lockdownCountdownInterval = null;
    }
    const admitModal = document.getElementById('admissionModal');
    if (admitModal) {
      admitModal.classList.add('hidden');
      admitModal.classList.remove('flex');
      admitModal.style.display = 'none';
    }
    const waitModal = document.getElementById('studentWaitingModal');
    if (waitModal) {
      waitModal.classList.add('hidden');
      waitModal.classList.remove('flex');
      waitModal.style.display = 'none';
    }

    // 4. CALCULATE SCORES
    let p1Correct = 0;
    if (exam.part1) {
      exam.part1.forEach(q => {
        if (state.answers.part1[q.id] === q.answer) p1Correct++;
      });
    }
    const examSc = getExamScoring(exam);
    const p1PerQ = examSc ? examSc.p1 : ((exam.part1 && exam.part1.length === 6) ? 0.5 : 0.25);
    const p1Score = Math.round(p1Correct * p1PerQ * 100) / 100;

    let p2TotalScore = 0;
    let p2CorrectCount = 0;
    if (exam.part2) {
      const is2Q = !examSc && (exam.part2.length === 2);
      exam.part2.forEach(q => {
        const qAns = state.answers.part2[q.id] || {};
        let count = 0;
        (q.statements || []).forEach(s => {
          if (qAns[s.id] === s.answer) count++;
        });
        p2CorrectCount += count;
        if (examSc) {
          p2TotalScore += tfScoreBgd(count, examSc.p2PerQ);
        } else if (is2Q) {
          // Ma trận 2 câu ĐS: mỗi ý đúng được 0.5 điểm (8 ý = 4.0 điểm)
          p2TotalScore += count * 0.5;
        } else {
          if (count === 1) p2TotalScore += 0.1;
          else if (count === 2) p2TotalScore += 0.25;
          else if (count === 3) p2TotalScore += 0.5;
          else if (count === 4) p2TotalScore += 1.0;
        }
      });
    }
    p2TotalScore = Math.round(p2TotalScore * 100) / 100;

    let p3Correct = 0;
    if (exam.part3) {
      exam.part3.forEach(q => {
        const u = getPart3Answer(q.id);
        if (isPart3Correct(u, q.accepted || q.answer)) p3Correct++;
      });
    }
    const p3PerQ = examSc ? examSc.p3 : ((exam.part3 && exam.part3.length === 3) ? 1.0 : 0.5);
    const p3Score = Math.round(p3Correct * p3PerQ * 100) / 100;

    const p4Self = examSc ? getPart4SelfTotal(exam) : 0;
    let rawTotal = isPractice40 ? p1Score : (p1Score + p2TotalScore + p3Score + p4Self);
    const totalScore = forceReason ? 0 : Math.min(10, Math.round(rawTotal * 100) / 100);

    const timeUsedSecs = Math.max(0, state.timer.totalSeconds - state.timer.remainingSeconds);
    state.timer.isRunning = false;
    if (state.timer.intervalId) {
      clearInterval(state.timer.intervalId);
      state.timer.intervalId = null;
    }

    state.results = {
      p1Score: forceReason ? 0 : p1Score,
      p1Correct,
      p2Score: forceReason ? 0 : p2TotalScore,
      p2Correct: p2CorrectCount,
      p3Score: forceReason ? 0 : p3Score,
      p3Correct,
      totalScore,
      isPractice40,
      isPhysics: isPhys,
      isEnglish: !!(exam && exam.code && String(exam.code).startsWith('30')),
      p1Total: exam.part1 ? exam.part1.length : 12,
      p2Total: exam.part2 ? exam.part2.length * 4 : 16,
      p3Total: exam.part3 ? exam.part3.length : 6,
      scoring: examSc,
      objScore: Math.round((p1Score + p2TotalScore + p3Score) * 100) / 100,
      p4Self: forceReason ? 0 : p4Self,
      p4Total: exam.part4 ? exam.part4.length : 0,
      timeUsedSecs,
      forcedBy: forceReason,
      submittedAt: new Date().toLocaleString('vi-VN')
    };

    try { saveHistory(); } catch (e) { console.warn("saveHistory error:", e); }
    try { exitExamFullscreen(); } catch (e) { console.warn("exitExamFullscreen error:", e); }
    removeExamWatermark();

    // 5. RE-RENDER QUESTIONS & OMR TO DISPLAY ANSWERS & SOLUTIONS
    try {
      renderPart1Omr();
      renderPart2Omr();
      renderPart3Omr();
      renderQuestions(exam);
      renderMath();
    } catch (e) {
      console.warn("Non-fatal error in re-rendering solutions:", e);
    }

    if (totalScore >= 7.0 && typeof confetti === 'function') {
      confetti({ particleCount: 150, spread: 90, origin: { y: 0.6 } });
    }

    if (window.Proctor && typeof window.Proctor.notifySubmit === 'function') {
      window.Proctor.notifySubmit(state.results, timeUsedSecs);
    }

    if (window.TeacherStudio && typeof window.TeacherStudio.onExamSubmitted === 'function') {
      window.TeacherStudio.onExamSubmitted(
        state.results,
        state.assignedTicket && state.assignedTicket.targetCode,
        state.currentSubject
      );
    }

    if (window.SolutionPermissions && typeof window.SolutionPermissions.recordSubmission === 'function') {
      try {
        const pubIds = []
          .concat((exam.part1 || []).map(x => x.libraryId))
          .concat((exam.part2 || []).map(x => x.libraryId))
          .concat((exam.part3 || []).map(x => x.libraryId))
          .concat((exam.part4 || []).map(x => x.libraryId))
          .filter(Boolean);
        window.SolutionPermissions.recordSubmission({
          examCode: (state.assignedTicket && state.assignedTicket.targetCode) || exam.code,
          subject: state.currentSubject,
          mode: state.instantFeedbackMode ? 'practice' : 'exam',
          score: totalScore,
          publicIds: pubIds
        });
      } catch (e) {}
    }

    showResultModal();
  }

  function saveHistory() {
    try {
      const history = JSON.parse(localStorage.getItem('omr_exam_history') || '[]');
      const code = (state.assignedTicket && state.assignedTicket.targetCode) ? String(state.assignedTicket.targetCode) : '';
      const isLit = state.currentSubject === 'literature' || isLitCode(code);
      const isPhys = state.currentSubject === 'physics' || code.startsWith('20') || code === '2999';
      const isEng = state.currentSubject === 'english' || code.startsWith('30');
      const subTitle = isLit ? 'Ngữ văn' : (isEng ? 'Tiếng Anh' : (isPhys ? 'Vật lí' : ((code.startsWith('50') || state.currentSubject === 'chemistry') ? 'Hóa học' : ((code.startsWith('60') || state.currentSubject === 'biology') ? 'Sinh học' : 'Toán'))));
      const rInfo = getRankByScore(state.results.totalScore);
      history.unshift({
        name: state.assignedTicket.name,
        className: state.assignedTicket.className,
        code: state.assignedTicket.targetCode,
        subject: subTitle,
        score: state.results.totalScore,
        rank: rInfo.name,
        rankIcon: rInfo.icon,
        rankBadgeClass: rInfo.badgeClass,
        date: state.results.submittedAt
      });
      localStorage.setItem('omr_exam_history', JSON.stringify(history.slice(0, 50)));
      if (window.StudyHub && typeof window.StudyHub.recordStudyActivity === 'function') {
        window.StudyHub.recordStudyActivity();
      }
      if (window.CloudAuth && typeof window.CloudAuth.scheduleSync === 'function') {
        window.CloudAuth.scheduleSync();
      }
    } catch (e) {}
  }

  
  // View Solutions and Explanations
  function viewSolutions() {
    if (window.CloudAuth && typeof window.CloudAuth.checkGate === 'function' && !window.CloudAuth.checkGate('viewSolutionsAndExport', 'Xem Lời Giải Chi Tiết & Bảng Đáp Án')) return;
    const modal = document.getElementById('resultModal');
    if (modal) {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
      modal.style.display = 'none';
    }

    // Ensure questions are unlocked and unsealed for viewing solutions
    state.omrState.isCodeUnlocked = true;
    const sealedContainer = document.getElementById('examSealedNotice');
    const questionsContainer = document.getElementById('examQuestions');
    if (sealedContainer) sealedContainer.classList.add('hidden');
    if (questionsContainer) questionsContainer.classList.remove('hidden');
    const banner = document.getElementById('omrMobileLockBanner');
    if (banner) banner.classList.add('hidden');

    // Re-render questions with solutions and math
    const exam = getCurrentExam();
    if (state.currentSubject === 'literature' || (exam && isLitCode(exam.code))) {
      const evalRep = (state.results && state.results.litReport) || (window.LiteratureStudio && window.LiteratureStudio.DraftStore && window.LiteratureStudio.DraftStore.getLastEvaluation(exam.code));
      const model = window.getLiteratureExamModel ? window.getLiteratureExamModel(exam) : exam;
      if (window.LiteratureStudio && evalRep) {
        window.LiteratureStudio.openEvaluationModal(model, evalRep, state.assignedTicket || {}, true);
      } else {
        showToast("Mở mục 'Hướng tiếp cận' hoặc 'Sửa lỗi & So sánh' ở khung bên trái để xem đáp án tham khảo!");
      }
      return;
    }
    try {
      renderQuestions(exam);
      renderMath();
      renderPart1Omr();
      renderPart2Omr();
      renderPart3Omr();
    } catch (e) {
      console.warn("Error re-rendering solutions:", e);
    }

    // On mobile, switch to Exam Questions tab!
    switchMobileTab('exam');

    // Scroll to top of questions container
    const paperContainer = document.getElementById('examPaperContainer');
    if (paperContainer) paperContainer.scrollTop = 0;
    window.scrollTo({ top: 0, behavior: 'smooth' });
    showToast("📖 Đang hiển thị Đề thi kèm Lời giải chi tiết từng câu!");
  }

  function switchResultTab(tab) {
    const activeTab = (tab === 'stand') ? 'overview' : tab;
    if (activeTab === 'details' && window.CloudAuth && typeof window.CloudAuth.checkGate === 'function' && !window.CloudAuth.checkGate('viewSolutionsAndExport', 'Xem Bảng Chi Tiết Từng Câu')) {
      return;
    }
    const btnOverview = document.getElementById('resTabBtnOverview') || document.getElementById('resTabBtnStand');
    const btnDetails = document.getElementById('resTabBtnDetails');
    const tabOverview = document.getElementById('resTabContentOverview') || document.getElementById('resTabContentStand');
    const tabDetails = document.getElementById('resTabContentDetails');
    const scrollBody = document.getElementById('resultModalScrollBody');

    if (activeTab === 'details') {
      if (tabOverview) tabOverview.classList.add('hidden');
      if (tabDetails) tabDetails.classList.remove('hidden');
      if (btnDetails) {
        btnDetails.className = 'flex-1 py-2 px-3 rounded-lg flex items-center justify-center gap-1.5 transition cursor-pointer bg-white text-indigo-900 shadow-xs border border-slate-200/60 font-black';
      }
      if (btnOverview) {
        btnOverview.className = 'flex-1 py-2 px-3 rounded-lg flex items-center justify-center gap-1.5 transition cursor-pointer text-slate-600 hover:text-slate-900 font-semibold';
      }
    } else {
      if (tabDetails) tabDetails.classList.add('hidden');
      if (tabOverview) tabOverview.classList.remove('hidden');
      if (btnOverview) {
        btnOverview.className = 'flex-1 py-2 px-3 rounded-lg flex items-center justify-center gap-1.5 transition cursor-pointer bg-white text-indigo-900 shadow-xs border border-slate-200/60 font-black';
      }
      if (btnDetails) {
        btnDetails.className = 'flex-1 py-2 px-3 rounded-lg flex items-center justify-center gap-1.5 transition cursor-pointer text-slate-600 hover:text-slate-900 font-semibold';
      }
    }
    if (scrollBody) scrollBody.scrollTop = 0;
  }

  function showResultModal() {
    if (window.CasioExam) window.CasioExam.closeAll();
    const modal = document.getElementById('resultModal');
    if (!modal) return;
    
    // Always force modal visible on top of everything
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    modal.style.display = 'flex';
    modal.style.zIndex = '9999';

    try {
      const exam = getCurrentExam();
      const res = state.results || { totalScore: 0, p1Score: 0, p2Score: 0, p3Score: 0, forcedBy: null };
      const finalScore = (res && typeof res.totalScore === 'number' && !isNaN(res.totalScore)) ? res.totalScore : 0;

      // 1. Subject & Exam Code Badge
      const subBadge = document.getElementById('resSubjectCodeBadge');
      const isPhysExam = (res && res.isPhysics) || (exam && (exam.code === '2999' || String(exam.code).startsWith('20'))) || state.currentSubject === 'physics';
      const isEngExam = (exam && String(exam.code).startsWith('30')) || state.currentSubject === 'english';
      if (subBadge && exam) {
        const subLabel = res.isLiterature ? 'Ngữ văn 10' : (isPhysExam ? 'Vật lí 10' : (isEngExam ? 'Tiếng Anh 10' : ((String(exam.code).startsWith('50') || state.currentSubject === 'chemistry') ? 'Hóa học 10' : ((String(exam.code).startsWith('60') || state.currentSubject === 'biology') ? 'Sinh học 10' : 'Toán học 10'))));
        subBadge.innerText = `${subLabel} • Mã đề: ${exam.code}`;
      }

      // 2. Score Number & Progress Circle
      const elScore = document.getElementById('resScore');
      if (elScore) elScore.innerText = finalScore.toFixed(2);

      const scoreCircle = document.getElementById('resScoreCircle');
      if (scoreCircle) {
        const circumference = 264; // 2 * Math.PI * 42 ~= 263.89
        const pct = Math.min(10, Math.max(0, finalScore)) / 10;
        const offset = circumference * (1 - pct);
        scoreCircle.style.strokeDashoffset = offset.toString();
      }

      // 3. Violation Banner (if confiscated)
      const forcedBanner = document.getElementById('resForcedBanner');
      const forcedBannerText = document.getElementById('resForcedBannerText');
      if (res.forcedBy) {
        if (forcedBanner) forcedBanner.classList.remove('hidden');
        if (forcedBannerText) {
          forcedBannerText.innerHTML = `Thí sinh đã rời khỏi phòng thi hoặc toàn màn hình ${res.forcedBy === 'timeout_10s' ? 'quá 10 giây không quay lại' : 'quá 3 lần'}. Hệ thống đã tự động tịch thu bài thi và khóa điểm: <b>0.00đ</b>.`;
        }
      } else if (forcedBanner) {
        forcedBanner.classList.add('hidden');
      }

      // 4. Compute Rank Tier
      let rankInfo = getRankByScore(finalScore);
      if (res.forcedBy) {
        rankInfo = {
          key: 'disqualified',
          name: 'VI PHẠM KỶ LUẬT',
          icon: '⛔',
          title: 'Bài thi bị tịch thu do vi phạm quy chế'
        };
      }

      const rankIconEl = document.getElementById('resRankIcon');
      if (rankIconEl) rankIconEl.innerText = rankInfo.icon;
      const rankNameEl = document.getElementById('resRankName');
      if (rankNameEl) rankNameEl.innerText = rankInfo.name;
      const rankTitleEl = document.getElementById('resRankTitle');
      if (rankTitleEl) rankTitleEl.innerText = rankInfo.title;

      try { playRankFanfare(); } catch (e) {}

      // 5. Component Scores (Pills at Top & Detailed Rows in Tab 2)
      const p1S = (res && typeof res.p1Score === 'number') ? res.p1Score : 0;
      const p2S = (res && typeof res.p2Score === 'number') ? res.p2Score : 0;
      const p3S = (res && typeof res.p3Score === 'number') ? res.p3Score : 0;

      const p1Pill = document.getElementById('resP1Pill');
      const p2Pill = document.getElementById('resP2Pill');
      const p3Pill = document.getElementById('resP3Pill');
      const p1Row = document.getElementById('resP1Row');
      const p2Row = document.getElementById('resP2Row');
      const p3Row = document.getElementById('resP3Row');
      const p1Label = document.getElementById('resP1Label');
      const p2Label = document.getElementById('resP2Label');
      const p3Label = document.getElementById('resP3Label');
      const p1Detail = document.getElementById('resP1Detail');
      const p2Detail = document.getElementById('resP2Detail');
      const p3Detail = document.getElementById('resP3Detail');

      if (res.isLiterature) {
        const rep = res.litReport;
        const secList = (rep && Array.isArray(rep.criteriaBreakdown)) ? rep.criteriaBreakdown : [];
        if (secList.length) {
          if (p1Pill && secList[0]) { p1Pill.classList.remove('hidden'); p1Pill.innerHTML = `${litEsc(secList[0].sectionTitle.split('—')[0].trim())}: <b>${secList[0].score.toFixed(2)}</b> / ${secList[0].maxPoints}đ`; }
          if (p2Pill && secList[1]) { p2Pill.classList.remove('hidden'); p2Pill.innerHTML = `${litEsc(secList[1].sectionTitle.split('—')[0].trim())}: <b>${secList[1].score.toFixed(2)}</b> / ${secList[1].maxPoints}đ`; } else if (p2Pill) { p2Pill.classList.add('hidden'); }
          if (p3Pill && secList[2]) { p3Pill.classList.remove('hidden'); p3Pill.innerHTML = `${litEsc(secList[2].sectionTitle.split('—')[0].trim())}: <b>${secList[2].score.toFixed(2)}</b> / ${secList[2].maxPoints}đ`; } else if (p3Pill) { p3Pill.classList.add('hidden'); }

          if (p1Label && secList[0]) p1Label.innerText = secList[0].sectionTitle + ":";
          if (p1Detail && secList[0]) p1Detail.innerText = `${secList[0].score.toFixed(2)} / ${secList[0].maxPoints} điểm`;
          if (p2Row && secList[1]) {
            p2Row.classList.remove('hidden');
            if (p2Label) p2Label.innerText = secList[1].sectionTitle + ":";
            if (p2Detail) p2Detail.innerText = `${secList[1].score.toFixed(2)} / ${secList[1].maxPoints} điểm`;
          } else if (p2Row) { p2Row.classList.add('hidden'); }
          if (p3Row && secList[2]) {
            p3Row.classList.remove('hidden');
            if (p3Label) p3Label.innerText = secList[2].sectionTitle + ":";
            if (p3Detail) p3Detail.innerText = `${secList[2].score.toFixed(2)} / ${secList[2].maxPoints} điểm`;
          } else if (p3Row) { p3Row.classList.add('hidden'); }
        }
      } else if (res.isPractice40) {
        if (p1Pill) { p1Pill.classList.remove('hidden'); p1Pill.innerHTML = `Trắc nghiệm: <b id="resP1">${p1S.toFixed(2)}</b> / 10.0đ (${res.p1Correct || 0}/40)`; }
        if (p2Pill) { p2Pill.classList.add('hidden'); }
        if (p3Pill) { p3Pill.classList.add('hidden'); }

        if (p1Label) p1Label.innerText = "Trắc nghiệm 40 câu ABCD:";
        if (p1Detail) p1Detail.innerText = `${p1S.toFixed(2)} / 10.0 điểm (${res.p1Correct || 0}/40 đúng)`;
        if (p2Row) p2Row.classList.add('hidden');
        if (p3Row) p3Row.classList.add('hidden');
      } else if (res.scoring) {
        const sc = res.scoring;
        if (p1Pill) { p1Pill.classList.remove('hidden'); p1Pill.innerHTML = `P.I: <b id="resP1">${p1S.toFixed(2)}</b> / ${fmtPt(sc.p1Max)}đ (${res.p1Correct || 0}/${sc.n1})`; }
        if (p2Pill) { p2Pill.classList.remove('hidden'); p2Pill.innerHTML = `P.II: <b id="resP2">${p2S.toFixed(2)}</b> / ${fmtPt(sc.p2Max)}đ`; }
        if (p3Pill) { p3Pill.classList.remove('hidden'); p3Pill.innerHTML = `P.III: <b id="resP3">${p3S.toFixed(2)}</b> / ${fmtPt(sc.p3Max)}đ (${res.p3Correct || 0}/${sc.n3}) • P.IV tự luận: <b id="essaySelfTotalBadge">${fmtPt(res.p4Self || 0)}đ</b> / ${fmtPt(sc.p4Max)}đ (tự chấm)`; }
        if (p1Label) p1Label.innerText = `Phần I (${sc.n1} câu 4 lựa chọn):`;
        if (p1Detail) p1Detail.innerText = `${p1S.toFixed(2)} / ${fmtPt(sc.p1Max)} điểm (${res.p1Correct || 0}/${sc.n1} đúng)`;
        if (p2Label) p2Label.innerText = `Phần II (${sc.n2} câu Đúng/Sai – quy chế BGD):`;
        if (p2Detail) p2Detail.innerText = `${p2S.toFixed(2)} / ${fmtPt(sc.p2Max)} điểm (${res.p2Correct || 0}/${sc.n2 * 4} ý)`;
        if (p3Label) p3Label.innerText = `Phần III (${sc.n3} câu trả lời ngắn) + Phần IV tự luận:`;
        if (p3Detail) p3Detail.innerText = `${p3S.toFixed(2)} / ${fmtPt(sc.p3Max)}đ • Tự luận: tự đối chiếu (${fmtPt(sc.p4Max)}đ)`;
        if (p2Row) p2Row.classList.remove('hidden');
        if (p3Row) p3Row.classList.remove('hidden');
      } else if (res.isPhysics) {
        if (p1Pill) { p1Pill.classList.remove('hidden'); p1Pill.innerHTML = `P.I: <b id="resP1">${p1S.toFixed(2)}</b> / 4.5đ (${res.p1Correct || 0}/18)`; }
        if (p2Pill) { p2Pill.classList.remove('hidden'); p2Pill.innerHTML = `P.II: <b id="resP2">${p2S.toFixed(2)}</b> / 4.0đ`; }
        if (p3Pill) { p3Pill.classList.remove('hidden'); p3Pill.innerHTML = `P.III: <b id="resP3">${p3S.toFixed(2)}</b> / 1.5đ (${res.p3Correct || 0}/3)`; }

        if (p1Label) p1Label.innerText = "Phần I (18 câu 4 lựa chọn):";
        if (p1Detail) p1Detail.innerText = `${p1S.toFixed(2)} / 4.5 điểm (${res.p1Correct || 0}/18 đúng)`;
        if (p2Label) p2Label.innerText = "Phần II (Trắc nghiệm Đúng/Sai):";
        if (p2Detail) p2Detail.innerText = `${p2S.toFixed(2)} / 4.0 điểm`;
        if (p3Label) p3Label.innerText = "Phần III (Trả lời ngắn):";
        if (p3Detail) p3Detail.innerText = `${p3S.toFixed(2)} / 1.5 điểm (${res.p3Correct || 0}/3 đúng)`;
        if (p2Row) p2Row.classList.remove('hidden');
        if (p3Row) p3Row.classList.remove('hidden');
      } else {
        const p1Tot = (res && typeof res.p1Total === 'number') ? res.p1Total : 12;
        const p3Tot = (res && typeof res.p3Total === 'number') ? res.p3Total : 6;
        if (p1Pill) { p1Pill.classList.remove('hidden'); p1Pill.innerHTML = `P.I: <b id="resP1">${p1S.toFixed(2)}</b> / 3.0đ (${res.p1Correct || 0}/${p1Tot})`; }
        if (p2Pill) { p2Pill.classList.remove('hidden'); p2Pill.innerHTML = `P.II: <b id="resP2">${p2S.toFixed(2)}</b> / 4.0đ`; }
        if (p3Pill) { p3Pill.classList.remove('hidden'); p3Pill.innerHTML = `P.III: <b id="resP3">${p3S.toFixed(2)}</b> / 3.0đ (${res.p3Correct || 0}/${p3Tot})`; }

        if (p1Label) p1Label.innerText = `Phần I (${p1Tot} câu 4 lựa chọn):`;
        if (p1Detail) p1Detail.innerText = `${p1S.toFixed(2)} / 3.0 điểm (${res.p1Correct || 0}/${p1Tot} đúng)`;
        if (p2Label) p2Label.innerText = "Phần II (Trắc nghiệm Đúng/Sai):";
        if (p2Detail) p2Detail.innerText = `${p2S.toFixed(2)} / 4.0 điểm`;
        if (p3Label) p3Label.innerText = `Phần III (${p3Tot} câu trả lời ngắn):`;
        if (p3Detail) p3Detail.innerText = `${p3S.toFixed(2)} / 3.0 điểm (${res.p3Correct || 0}/${p3Tot} đúng)`;
        if (p2Row) p2Row.classList.remove('hidden');
        if (p3Row) p3Row.classList.remove('hidden');
      }

      // 6. Populate Quick Answers Box (inside Tab 2)
      const quickAnsContainer = document.getElementById('resQuickAnswersBox');
      if (quickAnsContainer && exam) {
        if (res.isLiterature) {
          quickAnsContainer.className = 'mt-3 mb-2 p-3.5 bg-rose-50/70 border border-rose-200 rounded-xl text-left text-xs space-y-2.5';
          const litRep = res.litReport;
          if (litRep && window.LiteratureStudio && typeof window.LiteratureStudio.buildEvaluationReportHtml === 'function') {
            const model = window.getLiteratureExamModel ? window.getLiteratureExamModel(exam) : exam;
            quickAnsContainer.innerHTML = window.LiteratureStudio.buildEvaluationReportHtml(model, litRep, state.assignedTicket || {});
          } else {
            quickAnsContainer.innerHTML = `<div class="p-3 bg-white rounded-lg border border-rose-200">Điểm AI ước lượng tham khảo: <b>${Number(res.totalScore || 0).toFixed(2)}đ</b> (Không thay thế điểm chính thức của giáo viên).</div>`;
          }
        } else {
          let p1Answers = Array.isArray(exam.part1) ? exam.part1.map(q => {
            const userAns = state.answers.part1[q.id];
            const isRight = userAns === q.answer;
            const cls = `px-1.5 py-0.5 rounded text-[10px] font-mono font-bold inline-flex items-center gap-1 ${isRight ? 'bg-emerald-100 text-emerald-800 border border-emerald-300' : (userAns ? 'bg-rose-100 text-rose-800 border border-rose-300' : 'bg-slate-100 text-slate-500')}`;
            if (q.libraryId) {
              return `<a href="solution-library.html?id=${encodeURIComponent(q.libraryId)}" target="_blank" rel="noopener" class="${cls} hover:underline" title="Mở lời giải #${q.libraryId}">C${q.id}:${q.answer} <span class="opacity-70">#${q.libraryId}</span></a>`;
            }
            return `<span class="${cls}">C${q.id}:${q.answer}</span>`;
          }).join(' ') : '';

          quickAnsContainer.className = 'mt-3 mb-2 p-3 bg-slate-50 border border-slate-200 rounded-xl text-left text-xs';
          quickAnsContainer.innerHTML = `
            <div class="font-bold text-slate-700 mb-1.5 flex items-center justify-between">
              <span>📋 Bảng đáp án nhanh (Mã đề: ${exam.code}):</span>
              <span class="text-[10px] text-slate-400 font-normal">Xanh: Đúng • Đỏ: Sai</span>
            </div>
            <div class="flex flex-wrap gap-1 leading-relaxed">
              ${p1Answers}
            </div>
          `;
        }
      }

      // 7. Physics Learning Mastery & Leitner Sync (inside Tab 2)
      const physicsLearnSyncBox = document.getElementById('resPhysicsLearnSyncBox');
      if (physicsLearnSyncBox) {
        if (res.isPhysics && exam && (exam.scoring || window.PHYSICS_TAGS) && !res.isLiterature) {
          const wrongKeys = [];
          const wrongByBai = { 8: 0, 9: 0, 10: 0, 11: 0, 12: 0 };
          const wrongByTopic = {};
          const tagsMap = window.PHYSICS_TAGS || {};

          (exam.part1 || []).forEach(q => {
            const userAns = state.answers.part1[q.id];
            if (userAns !== q.answer) {
              const k = `${exam.code}-p1-${q.id}`;
              if (!exam.scoring) {
                wrongKeys.push(k);
                const tag = tagsMap[k];
                if (tag && wrongByBai[tag.bai] !== undefined) wrongByBai[tag.bai]++;
              }
              if (q.topic) wrongByTopic[q.topic] = (wrongByTopic[q.topic] || 0) + 1;
            }
          });

          (exam.part2 || []).forEach(q => {
            const qAnsObj = state.answers.part2[q.id] || {};
            const sub = ['a', 'b', 'c', 'd'];
            let hasWrongSub = false;
            sub.forEach(letter => {
              const userVal = (qAnsObj[letter] !== undefined) ? qAnsObj[letter] : state.answers.part2[`${q.id}_${letter}`];
              const stmtObj = q.statements ? q.statements.find(s => s.id === letter) : null;
              const correctVal = stmtObj ? stmtObj.answer : (q.items ? q.items[letter] : undefined);
              if (userVal !== correctVal) hasWrongSub = true;
            });
            if (hasWrongSub) {
              const k = `${exam.code}-p2-${q.id}`;
              if (!exam.scoring) {
                wrongKeys.push(k);
                const tag = tagsMap[k];
                if (tag && wrongByBai[tag.bai] !== undefined) wrongByBai[tag.bai]++;
              }
              if (q.topic) wrongByTopic[q.topic] = (wrongByTopic[q.topic] || 0) + 1;
            }
          });

          (exam.part3 || []).forEach(q => {
            const userAns = getPart3Answer(q.id);
            const isRight = isPart3Correct(userAns, q.accepted || q.answer);
            if (!isRight) {
              const k = `${exam.code}-p3-${q.id}`;
              if (!exam.scoring) {
                wrongKeys.push(k);
                const tag = tagsMap[k];
                if (tag && wrongByBai[tag.bai] !== undefined) wrongByBai[tag.bai]++;
              }
              if (q.topic) wrongByTopic[q.topic] = (wrongByTopic[q.topic] || 0) + 1;
            }
          });

          const topicBadges = Object.keys(wrongByTopic).sort((a, b) => wrongByTopic[b] - wrongByTopic[a]).map(t =>
            `<span class="px-2 py-0.5 bg-rose-50 text-rose-700 border border-rose-200 rounded-md font-semibold">${t}: ${wrongByTopic[t]} câu sai</span>`).join(' ');
          const baiBadges = topicBadges || Object.keys(wrongByBai).map(bai => {
            const count = wrongByBai[bai];
            if (count === 0) return '';
            return `<span class="px-2 py-0.5 bg-rose-50 text-rose-700 border border-rose-200 rounded-md font-semibold">Bài ${bai}: ${count} câu sai</span>`;
          }).filter(Boolean).join(' ');

          physicsLearnSyncBox.className = 'mt-3 mb-2 p-3.5 bg-gradient-to-r from-amber-50 to-orange-50/60 border border-amber-200 rounded-xl text-left text-xs space-y-2.5';
          physicsLearnSyncBox.innerHTML = `
            <div class="flex items-center justify-between">
              <div class="font-black text-amber-950 flex items-center gap-1.5">
                <i data-lucide="sparkles" class="w-4 h-4 text-amber-600"></i>
                <span>Phân tích Học tập Vật lí 10 ${exam.scoring ? '(theo chủ đề)' : '(Bài 8–12)'}</span>
              </div>
              <a href="hoc-tap.html" target="_blank" class="text-[11px] font-bold text-amber-800 hover:text-amber-950 underline flex items-center gap-1">
                <span>Vào Cổng Học Tập</span>
                <i data-lucide="external-link" class="w-3 h-3"></i>
              </a>
            </div>
            <div class="flex flex-wrap gap-1.5 text-[11px]">
              ${baiBadges || '<span class="text-emerald-700 font-semibold">Tuyệt vời! Bạn không sai câu nào.</span>'}
            </div>
            ${!exam.scoring && wrongKeys.length > 0 ? `
              <div class="pt-1">
                <button id="btnSyncWrongToLeitner" type="button" class="w-full py-2 px-3 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-black rounded-xl text-xs flex items-center justify-center gap-2 shadow-sm transition cursor-pointer">
                  <i data-lucide="bookmark-check" class="w-4 h-4"></i>
                  <span>Lưu ${wrongKeys.length} câu làm sai vào Sổ lỗi sai (Hộp 1)</span>
                </button>
              </div>
            ` : ''}
          `;
          physicsLearnSyncBox.classList.remove('hidden');

          const btnSync = document.getElementById('btnSyncWrongToLeitner');
          if (btnSync && window.VL10_STORAGE) {
            btnSync.onclick = function() {
              const count = window.VL10_STORAGE.addMultipleToLeitner(wrongKeys, exam.code);
              btnSync.disabled = true;
              btnSync.className = 'w-full py-2 px-3 bg-emerald-600 text-white font-black rounded-xl text-xs flex items-center justify-center gap-2 cursor-default';
              btnSync.innerHTML = `<i data-lucide="check" class="w-4 h-4"></i><span>Đã lưu thành công ${count} câu vào Sổ lỗi sai! Bấm vào Cổng Học Tập để ôn luyện</span>`;
              if (window.lucide) window.lucide.createIcons({ root: physicsLearnSyncBox });
            };
          }
        } else {
          physicsLearnSyncBox.classList.add('hidden');
        }
      }

      // 8. Render Academic Overview Card (inside Tab 1)
      try {
        const overviewBox = document.getElementById('resOverviewBox') || document.getElementById('resStandCardBox');
        if (overviewBox) {
          const secs = (res && typeof res.timeUsedSecs === 'number') ? res.timeUsedSecs : Math.max(0, state.timer.totalSeconds - state.timer.remainingSeconds);
          const minsStr = String(Math.floor(secs / 60)).padStart(2, '0');
          const secsStr = String(secs % 60).padStart(2, '0');

          let totalQ = 0;
          let answeredQ = 0;
          if (res.isLiterature) {
            const rep = res.litReport;
            const model = window.getLiteratureExamModel ? window.getLiteratureExamModel(exam) : null;
            const rq = (model && model.reading && model.reading.questions) ? model.reading.questions.length : 0;
            const tks = (model && model.tasks) ? model.tasks.length : 2;
            totalQ = rq + tks;
            const payload = (window.LiteratureStudio && window.LiteratureStudio.Workspace)
              ? window.LiteratureStudio.Workspace.getSubmissionPayload(exam)
              : { readingAnswers: {}, writingAnswers: state.answers.literature || {} };
            if (model && model.reading) {
              model.reading.questions.forEach(q => { if (String((payload.readingAnswers && payload.readingAnswers[q.id]) || '').trim()) answeredQ++; });
            }
            if (model && model.tasks) {
              model.tasks.forEach(tk => { if (String((payload.writingAnswers && payload.writingAnswers[tk.key]) || '').trim()) answeredQ++; });
            }
          } else if (exam) {
            const p1List = exam.part1 || [];
            const p2List = exam.part2 || [];
            const p3List = exam.part3 || [];
            totalQ = p1List.length + p2List.length + p3List.length;
            answeredQ += Object.keys(state.answers.part1).length;
            p2List.forEach(q => {
              const qa = state.answers.part2[q.id] || {};
              if (Object.keys(qa).length > 0) answeredQ++;
            });
            p3List.forEach(q => {
              if (isPart3Answered(q.id)) answeredQ++;
            });
          }

          const progressRow = (lbl, val, maxVal, colorCls) => {
            const pct = maxVal > 0 ? Math.min(100, Math.round((val / maxVal) * 100)) : 0;
            return `
              <div class="space-y-1">
                <div class="flex items-center justify-between text-xs">
                  <span class="font-semibold text-slate-700">${lbl}</span>
                  <span class="font-mono font-bold text-slate-900">${val.toFixed(2)} / ${maxVal.toFixed(1)}đ</span>
                </div>
                <div class="h-2 rounded-full bg-slate-100 overflow-hidden">
                  <div class="h-full rounded-full ${colorCls}" style="width:${pct}%"></div>
                </div>
              </div>
            `;
          };

          let partBarsHtml = '';
          if (res.isLiterature) {
            partBarsHtml = [
              progressRow('Viết 1: Cảm nhận đoạn thơ', p1S, 5.0, 'bg-rose-500'),
              progressRow('Viết 2: Nghị luận xã hội', p2S, 5.0, 'bg-indigo-500')
            ].join('');
          } else if (res.isPractice40) {
            partBarsHtml = progressRow(`Trắc nghiệm ABCD (${res.p1Correct || 0}/${res.p1Total || 40} câu đúng)`, p1S, 10.0, 'bg-emerald-500');
          } else if (res.scoring) {
            const sc = res.scoring;
            partBarsHtml = [
              progressRow(`Phần I • Trắc nghiệm ABCD (${res.p1Correct || 0}/${sc.n1})`, p1S, sc.p1Max, 'bg-blue-500'),
              progressRow(`Phần II • Đúng / Sai (${res.p2Correct || 0}/${sc.n2 * 4} ý)`, p2S, sc.p2Max, 'bg-indigo-500'),
              progressRow(`Phần III • Trả lời ngắn (${res.p3Correct || 0}/${sc.n3})`, p3S, sc.p3Max, 'bg-emerald-500'),
              progressRow(`Phần IV • Tự luận (tự chấm sau khi xem lời giải)`, res.p4Self || 0, sc.p4Max, 'bg-amber-500')
            ].join('');
          } else {
            const p1Max = (res.p1Total === 6 || res.isPhysics) ? (res.isPhysics ? 4.5 : 3.0) : 3.0;
            const p3Max = res.isPhysics ? 1.5 : 3.0;
            partBarsHtml = [
              progressRow(`Phần I • Trắc nghiệm ABCD (${res.p1Correct || 0}/${res.p1Total || 12})`, p1S, p1Max, 'bg-blue-500'),
              progressRow(`Phần II • Đúng / Sai (${res.p2Correct || 0}/${res.p2Total || 16} ý)`, p2S, 4.0, 'bg-indigo-500'),
              progressRow(`Phần III • Trả lời ngắn (${res.p3Correct || 0}/${res.p3Total || 6})`, p3S, p3Max, 'bg-emerald-500')
            ].join('');
          }

          const wrongItems = (!res.isLiterature && exam) ? collectWrongQuestionsForReview(exam) : [];

          overviewBox.innerHTML = `
            <div class="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 text-left">
                <div class="text-[11px] font-semibold text-slate-500">Thời gian làm</div>
                <div class="text-sm font-black font-mono text-slate-900 mt-0.5">${minsStr}:${secsStr}</div>
              </div>
              <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 text-left">
                <div class="text-[11px] font-semibold text-slate-500">Hoàn thành</div>
                <div class="text-sm font-black font-mono text-slate-900 mt-0.5">${answeredQ} / ${totalQ || '--'}</div>
              </div>
              <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 text-left col-span-2 sm:col-span-1">
                <div class="text-[11px] font-semibold text-slate-500">Xếp loại học lực</div>
                <div class="text-sm font-black text-indigo-700 mt-0.5">${rankInfo.icon} ${rankInfo.name}</div>
              </div>
            </div>

            <div class="p-4 rounded-2xl border border-slate-200 bg-white space-y-3 text-left">
              <div class="text-xs font-extrabold uppercase tracking-wide text-slate-500">Phân bổ điểm thành phần</div>
              ${partBarsHtml}
            </div>

            ${!res.isLiterature ? `
              <div class="p-3.5 rounded-2xl border ${wrongItems.length ? 'border-amber-200 bg-amber-50/70' : 'border-emerald-200 bg-emerald-50/70'} text-left space-y-2">
                ${wrongItems.length > 0 ? `
                  <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div class="text-xs text-amber-900">
                      <b>📒 Sổ Ôn Tập:</b> Phát hiện <b>${wrongItems.length}</b> câu chưa đúng để ôn lại sau.
                    </div>
                    <button id="resSaveWrongNotebookBtn" type="button"
                            class="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-extrabold shadow-xs transition cursor-pointer shrink-0">
                      Lưu ${wrongItems.length} câu vào Sổ Ôn Tập
                    </button>
                  </div>
                ` : `
                  <div class="text-xs font-bold text-emerald-800">
                    🎉 Tuyệt vời! Bạn đạt độ chính xác 100% ở bài thi này!
                  </div>
                `}
              </div>
            ` : ''}
          `;

          const saveWrongBtn = document.getElementById('resSaveWrongNotebookBtn');
          if (saveWrongBtn && window.StudyHub && wrongItems.length > 0) {
            saveWrongBtn.onclick = function() {
              const cnt = window.StudyHub.addWrongQuestions(wrongItems);
              saveWrongBtn.className = 'px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-xs transition cursor-pointer shrink-0';
              saveWrongBtn.innerText = `✓ Đã lưu ${cnt} câu — Mở Sổ Ôn Tập`;
              saveWrongBtn.onclick = function() {
                modal.classList.add('hidden');
                modal.classList.remove('flex');
                modal.style.display = 'none';
                window.StudyHub.openReviewModal();
              };
            };
          }
        }
      } catch (ovErr) {
        console.warn('Overview card rendering warning:', ovErr);
      }

      // 9. Set Initial Active Tab & Reset Scroll
      switchResultTab(res.forcedBy ? 'details' : 'overview');

      const scrollBody = document.getElementById('resultModalScrollBody');
      if (scrollBody) scrollBody.scrollTop = 0;

      if (window.lucide && typeof window.lucide.createIcons === 'function') {
        try { window.lucide.createIcons({ root: modal }); } catch (e) {}
      }
      renderMath(modal);
    } catch (err) {
      console.error("Non-fatal error formatting showResultModal:", err);
    }
  }

  function showHistoryModal() {
    const modal = document.getElementById('historyModal');
    if (!modal) return;
    const historyList = document.getElementById('historyListContainer');
    const history = JSON.parse(localStorage.getItem('omr_exam_history') || '[]');

    if (history.length === 0) {
      historyList.innerHTML = `<div class="p-8 text-center text-slate-400 text-sm">Chưa có lịch sử làm bài nào. Hãy bấm Bắt đầu thi để rèn luyện ngay!</div>`;
    } else {
      const avgScore = history.reduce((sum, x) => sum + Number(x.score || 0), 0) / history.length;
      const maxScore = Math.max.apply(null, history.map(x => Number(x.score || 0)));
      const subjColor = (s) => {
        if (s === 'Vật lí') return 'text-indigo-700';
        if (s === 'Tiếng Anh') return 'text-emerald-700';
        if (s === 'Ngữ văn') return 'text-rose-700';
        if (s === 'Hóa học') return 'text-teal-700';
        if (s === 'Sinh học') return 'text-emerald-700';
        return 'text-blue-700';
      };

      historyList.innerHTML = `
        <div class="flex flex-wrap items-center justify-between gap-2 mb-3 p-3 rounded-xl bg-slate-50 border border-slate-200">
          <div class="flex flex-wrap items-center gap-4 text-xs">
            <span>Tổng số đề: <b class="font-mono text-slate-900">${history.length}</b></span>
            <span>Điểm TB: <b class="font-mono text-blue-700">${avgScore.toFixed(2)}đ</b></span>
            <span>Cao nhất: <b class="font-mono text-emerald-700">${maxScore.toFixed(2)}đ</b></span>
          </div>
          <button id="exportHistoryCsvBtn" type="button"
                  class="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-2xs transition cursor-pointer">
            <span>📥 Xuất CSV</span>
          </button>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-left text-xs border-collapse">
            <thead>
              <tr class="bg-slate-100 text-slate-700 uppercase border-b">
                <th class="p-2.5">Thời gian</th>
                <th class="p-2.5">Môn</th>
                <th class="p-2.5">Thí sinh</th>
                <th class="p-2.5">Lớp</th>
                <th class="p-2.5 text-center">Mã đề</th>
                <th class="p-2.5 text-center">Xếp loại</th>
                <th class="p-2.5 text-center">Điểm số</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              ${history.map(item => `
                <tr class="hover:bg-slate-50">
                  <td class="p-2.5 text-slate-500">${item.date}</td>
                  <td class="p-2.5 font-semibold ${subjColor(item.subject)}">${item.subject || 'Toán'}</td>
                  <td class="p-2.5 font-medium text-slate-800">${item.name}</td>
                  <td class="p-2.5 text-slate-600">${item.className}</td>
                  <td class="p-2.5 text-center font-mono font-bold text-blue-600">${item.code}</td>
                  <td class="p-2.5 text-center">
                    <span class="px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider border ${item.rankBadgeClass || 'bg-slate-100 text-slate-700 border-slate-300'}">
                      ${item.rankIcon || '📘'} ${item.rank || 'Khá'}
                    </span>
                  </td>
                  <td class="p-2.5 text-center font-bold text-emerald-600 text-sm">${Number(item.score || 0).toFixed(2)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;

      const csvBtn = document.getElementById('exportHistoryCsvBtn');
      if (csvBtn && window.StudyHub && typeof window.StudyHub.exportHistoryCsv === 'function') {
        csvBtn.onclick = () => window.StudyHub.exportHistoryCsv();
      }
    }

    modal.classList.remove('hidden');
    modal.classList.add('flex');
  }

  window.scrollToQuestion = function (elementId) {
    if (window.innerWidth < 1024) {
      switchMobileTab('exam');
    }
    const checkHidden = document.getElementById(elementId);
    if (checkHidden && checkHidden.classList.contains('hidden') && state.questionFilter !== 'all') {
      state.questionFilter = 'all';
      const exam = getCurrentExam();
      if (exam) {
        renderQuestions(exam);
        renderMath();
      }
    }
    setTimeout(() => {
      const el = document.getElementById(elementId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        el.classList.add('active-target');
        setTimeout(() => el.classList.remove('active-target'), 2000);
      }
    }, 100);
  };

  window.scrollToOmrQuestion = function (omrId) {
    if (window.innerWidth < 1024) {
      switchMobileTab('omr');
    }
    setTimeout(() => {
      let el = document.getElementById('omr_' + omrId);
      if (!el && omrId.startsWith('p3_')) {
        el = document.getElementById('omr_p3_q_' + omrId.replace('p3_', ''));
      }
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        el.classList.add('ring-2', 'ring-blue-500', 'bg-blue-50/70');
        setTimeout(() => el.classList.remove('ring-2', 'ring-blue-500', 'bg-blue-50/70'), 2000);
      }
    }, 100);
  };



  
  // ================= ULTRA-POWERFUL MOBILE ANTI-CHEAT SUITE =================
  let wakeLockSentinel = null;

  async function requestScreenWakeLock() {
    try {
      if ('wakeLock' in navigator && typeof navigator.wakeLock.request === 'function') {
        if (!wakeLockSentinel) {
          wakeLockSentinel = await navigator.wakeLock.request('screen');
          console.log('Mobile Screen Wake Lock active - screen won\'t sleep during exam');
          wakeLockSentinel.addEventListener('release', () => {
            wakeLockSentinel = null;
          });
        }
      }
    } catch (e) {
      console.log('Wake Lock error:', e);
    }
  }

  function releaseScreenWakeLock() {
    if (wakeLockSentinel) {
      try { wakeLockSentinel.release(); } catch (e) {}
      wakeLockSentinel = null;
    }
  }

  function trapMobileNavigation() {
    if (!window.OMR_ANTICHEAT_ENABLED) return;
    try {
      history.pushState({ inExam: true }, '', location.href);
    } catch (e) {}
  }

  // 1. Detect Mobile Back Swipe Gesture
  window.addEventListener('popstate', () => {
    if (!window.OMR_ANTICHEAT_ENABLED) return;
    if (state.currentScreen === 'exam') {
      if (!state.isSubmitted) {
        try {
          history.pushState({ inExam: true }, '', location.href);
        } catch (e) {}
        triggerLockdown('mobile_back_swipe');
      } else {
        handleBackToLobby();
      }
    }
  });

  // Global ESC key to close utility modals
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      ['authModal', 'studyNotebookModal', 'quickSprintModal', 'handbookModal', 'appSettingsModal', 'historyModal'].forEach(id => {
        const m = document.getElementById(id);
        if (m && !m.classList.contains('hidden')) {
          if (id === 'quickSprintModal' && window.StudyHub) window.StudyHub.closeQuickSprint();
          else {
            m.classList.add('hidden');
            m.classList.remove('flex');
          }
        }
      });
    }
  });

  // 2. Detect Mobile App Switch / Tab Switch / Minimizing / Phone Call
  document.addEventListener('visibilitychange', () => {
    if (!window.OMR_ANTICHEAT_ENABLED) return;
    if (state.currentScreen === 'exam' && !state.isSubmitted) {
      if (document.hidden) {
        triggerLockdown('mobile_app_switch');
      } else {
        requestScreenWakeLock();
      }
    }
  });

  window.addEventListener('pagehide', () => {
    if (!window.OMR_ANTICHEAT_ENABLED) return;
    if (state.currentScreen === 'exam' && !state.isSubmitted) {
      triggerLockdown('mobile_app_switch');
    }
  });

  window.addEventListener('blur', () => {
    if (!window.OMR_ANTICHEAT_ENABLED) return;
    if (state.currentScreen === 'exam' && !state.isSubmitted) {
      setTimeout(() => {
        if (state.currentScreen !== 'exam' || state.isSubmitted) return;
        const casioFocused = window.CasioExam && window.CasioExam.isCalculatorFocused();
        if (casioFocused || document.hasFocus()) return;
        const isInput = document.activeElement && 
          (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA' || document.activeElement.tagName === 'SELECT');
        if (!isInput) {
          triggerLockdown('mobile_app_switch');
        }
      }, 50);
    }
  });

  window.addEventListener('casio-external-blur', () => {
    if (!window.OMR_ANTICHEAT_ENABLED) return;
    if (state.currentScreen === 'exam' && !state.isSubmitted && !document.hasFocus()) {
      triggerLockdown('mobile_app_switch');
    }
  });

  // 3. Detect Mobile Split-Screen & Floating Pop-Up Window Mode
  function checkMobileSplitScreen() {
    if (!window.OMR_ANTICHEAT_ENABLED) return;
    if (state.currentScreen !== 'exam' || state.isSubmitted) return;
    const isMobile = window.innerWidth <= 840 || ('ontouchstart' in window);
    if (!isMobile) return;

    const isTyping = document.activeElement && 
      (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA');
    if (isTyping) return; // Keyboard is open

    const screenH = window.screen.height || 800;
    const screenW = window.screen.width || 400;
    const isLandscape = window.innerWidth > window.innerHeight;

    if (!isLandscape && window.innerHeight < screenH * 0.65) {
      triggerLockdown('mobile_split_screen');
    } else if (isLandscape && window.innerWidth < screenW * 0.70) {
      triggerLockdown('mobile_split_screen');
    } else if (!isLandscape && window.innerWidth < screenW * 0.78) {
      triggerLockdown('mobile_split_screen');
    }
  }

  window.addEventListener('resize', checkMobileSplitScreen);
  setInterval(checkMobileSplitScreen, 1500);

  // 4. Block 3-Finger Screenshot Gesture
  document.addEventListener('touchstart', (e) => {
    if (!window.OMR_ANTICHEAT_ENABLED) return;
    if (state.currentScreen === 'exam' && !state.isSubmitted) {
      if (e.touches && e.touches.length >= 3) {
        e.preventDefault();
        triggerLockdown('mobile_multitouch_screenshot');
      }
    }
  }, { passive: false });

  // 5. Block Copy/Paste and Text Selection
  document.addEventListener('copy', (e) => {
    if (!window.OMR_ANTICHEAT_ENABLED) return;
    if (state.currentScreen === 'exam' && !state.isSubmitted) {
      e.preventDefault();
      showToast('⚠️ Sao chép đề thi bị cấm hoàn toàn trong phòng thi!');
    }
  });

  document.addEventListener('paste', (e) => {
    if (!window.OMR_ANTICHEAT_ENABLED) return;
    if (state.currentScreen === 'exam' && !state.isSubmitted && e.target.id !== 'roomChatTextInput') {
      e.preventDefault();
      showToast('⚠️ Dán nội dung bị vô hiệu hóa trong phòng thi!');
    }
  });

  document.addEventListener('selectstart', (e) => {
    if (!window.OMR_ANTICHEAT_ENABLED) return;
    if (state.currentScreen === 'exam' && !state.isSubmitted && e.target.id !== 'roomChatTextInput') {
      e.preventDefault();
    }
  });

  // ================= DYNAMIC ANTI-PHONE-LEAK WATERMARK SYSTEM =================
  let watermarkInterval = null;

  function renderExamWatermark() {
    if (!window.OMR_ANTICHEAT_ENABLED) return;
    let wm = document.getElementById('examWatermarkOverlay');
    if (!wm) {
      wm = document.createElement('div');
      wm.id = 'examWatermarkOverlay';
      wm.className = 'pointer-events-none select-none fixed inset-0 z-20 overflow-hidden opacity-[0.06] font-mono font-extrabold text-slate-900 text-xs sm:text-sm leading-loose rotate-[-22deg] flex flex-wrap gap-12 sm:gap-16 justify-center items-center content-center transition-all duration-1000';
      const examRoom = document.getElementById('examRoomScreen');
      if (examRoom) examRoom.appendChild(wm);
    }

    const ticket = state.assignedTicket || { name: 'Thí sinh', sbd: '000000', className: '10A' };
    const roomCode = (window.Proctor && typeof window.Proctor.getRoomCode === 'function') ? window.Proctor.getRoomCode() : '';
    const roomDisplay = roomCode ? ('Phòng: ' + roomCode) : 'Kỳ thi Trực tuyến';

    const updateText = () => {
      const now = new Date().toLocaleTimeString('vi-VN');
      const stamp = `${ticket.name} • SBD: ${ticket.sbd} • Lớp: ${ticket.className} • ${roomDisplay} • ${now}`;
      let spans = '';
      for (let i = 0; i < 64; i++) {
        spans += `<span class="select-none inline-block m-2 tracking-wide">${stamp}</span>`;
      }
      wm.innerHTML = spans;
    };

    updateText();
    if (watermarkInterval) clearInterval(watermarkInterval);
    watermarkInterval = setInterval(updateText, 5000); // Dynamic timestamp updates every 5s!
  }

  function removeExamWatermark() {
    if (watermarkInterval) {
      clearInterval(watermarkInterval);
      watermarkInterval = null;
    }
    const wm = document.getElementById('examWatermarkOverlay');
    if (wm) wm.remove();
  }

  // ================= ULTIMATE FULLSCREEN LOCKDOWN & ANTI-CHEAT SYSTEM =================
  let fullscreenExitCount = 0;
  let lockdownTimerId = null;
  let lockdownRemainingSecs = 10;
  let sirenInterval = null;
  const MAX_ALLOWED_VIOLATIONS = 3;

  function lockKeyboard() {
    if (navigator.keyboard && typeof navigator.keyboard.lock === 'function') {
      navigator.keyboard.lock(['Escape']).then(() => {
        console.log('Escape key successfully locked via Keyboard Lock API');
      }).catch(() => {});
    }
  }

  function unlockKeyboard() {
    if (navigator.keyboard && typeof navigator.keyboard.unlock === 'function') {
      try { navigator.keyboard.unlock(); } catch (e) {}
    }
  }

  function startAlarmSiren() {
    if (!state.soundEnabled) return;
    stopAlarmSiren();
    let high = true;
    const playTone = () => {
      playBeep(high ? 880 : 587, 0.22);
      high = !high;
    };
    playTone();
    sirenInterval = setInterval(playTone, 280);
  }

  function stopAlarmSiren() {
    if (sirenInterval) {
      clearInterval(sirenInterval);
      sirenInterval = null;
    }
  }

  function playRankFanfare() {
    if (!state.settings.soundEnabled) return;
    const notes = [523.25, 659.25, 783.99, 1046.50];
    notes.forEach((freq, idx) => {
      setTimeout(() => playBeep(freq, idx === notes.length - 1 ? 0.6 : 0.18), idx * 160);
    });
  }

  function getRankByScore(score) {
    if (score >= 9.0) {
      return {
        key: 'excellent',
        name: 'XUẤT SẮC',
        icon: '🌟',
        title: 'Thành tích xuất sắc • Nắm vững toàn diện kiến thức',
        bg: 'bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-500 text-white border-emerald-300 shadow-lg shadow-emerald-950/30',
        badgeClass: 'bg-emerald-500/15 text-emerald-700 border-emerald-400/50'
      };
    } else if (score >= 8.0) {
      return {
        key: 'good',
        name: 'GIỎI',
        icon: '🏅',
        title: 'Kết quả loại Giỏi • Tư duy giải đề chắc chắn',
        bg: 'bg-gradient-to-r from-indigo-600 to-blue-600 text-white border-indigo-300 shadow-lg shadow-indigo-950/30',
        badgeClass: 'bg-indigo-500/15 text-indigo-700 border-indigo-400/50'
      };
    } else if (score >= 7.0) {
      return {
        key: 'upper_fair',
        name: 'KHÁ GIỎI',
        icon: '💠',
        title: 'Nền tảng vững vàng • Sẵn sàng bứt phá điểm 9+',
        bg: 'bg-gradient-to-r from-cyan-600 to-sky-600 text-white border-cyan-300 shadow-md',
        badgeClass: 'bg-cyan-500/15 text-cyan-700 border-cyan-400/50'
      };
    } else if (score >= 5.5) {
      return {
        key: 'fair',
        name: 'KHÁ',
        icon: '📘',
        title: 'Đạt mức Khá • Ôn lại các câu sai trong Sổ Ôn Tập',
        bg: 'bg-gradient-to-r from-teal-600 to-emerald-600 text-white border-emerald-300 shadow-md',
        badgeClass: 'bg-teal-500/15 text-teal-700 border-teal-400/50'
      };
    } else if (score >= 4.0) {
      return {
        key: 'pass',
        name: 'ĐẠT',
        icon: '✅',
        title: 'Đạt yêu cầu cơ bản • Cần củng cố phần vận dụng',
        bg: 'bg-gradient-to-r from-amber-500 to-orange-500 text-white border-amber-300 shadow-md',
        badgeClass: 'bg-amber-500/15 text-amber-700 border-amber-400/50'
      };
    } else if (score > 0) {
      return {
        key: 'trying',
        name: 'CẦN CỐ GẮNG',
        icon: '📝',
        title: 'Cần ôn lại kiến thức trọng tâm và luyện thêm đề',
        bg: 'bg-gradient-to-r from-slate-600 to-slate-700 text-white border-slate-400 shadow-md',
        badgeClass: 'bg-slate-500/15 text-slate-700 border-slate-400/50'
      };
    } else {
      return {
        key: 'incomplete',
        name: 'CHƯA ĐẠT (0.00đ)',
        icon: '🌱',
        title: 'Chưa có câu đúng • Hãy dùng Sổ Công Thức & Luyện nhanh',
        bg: 'bg-gradient-to-r from-slate-700 to-slate-900 text-slate-200 border-slate-600 shadow-md',
        badgeClass: 'bg-slate-600/20 text-slate-600 border-slate-400/50'
      };
    }
  }

  function requestExamFullscreen(explicitUserAction = false) {
    if (!window.OMR_ANTICHEAT_ENABLED && !explicitUserAction) return;
    const docEl = document.documentElement;
    try {
      if (!document.fullscreenElement && !document.webkitFullscreenElement) {
        if (docEl.requestFullscreen) {
          docEl.requestFullscreen().then(() => { if (window.OMR_ANTICHEAT_ENABLED) lockKeyboard(); }).catch(() => {});
        } else if (docEl.webkitRequestFullscreen) {
          docEl.webkitRequestFullscreen();
          if (window.OMR_ANTICHEAT_ENABLED) lockKeyboard();
        } else if (docEl.msRequestFullscreen) {
          docEl.msRequestFullscreen();
          if (window.OMR_ANTICHEAT_ENABLED) lockKeyboard();
        }
      } else {
        if (window.OMR_ANTICHEAT_ENABLED) lockKeyboard();
      }
    } catch (e) {}
  }

  function exitExamFullscreen() {
    document.body.classList.remove('in-exam', 'anti-cheat-on');
    releaseScreenWakeLock();
    unlockKeyboard();
    stopAlarmSiren();
    if (lockdownTimerId) {
      clearInterval(lockdownTimerId);
      lockdownTimerId = null;
    }
    try {
      if (document.fullscreenElement || document.webkitFullscreenElement) {
        if (document.exitFullscreen) {
          document.exitFullscreen().catch(() => {});
        } else if (document.webkitExitFullscreen) {
          document.webkitExitFullscreen();
        }
      }
    } catch (e) {}
  }

  function triggerLockdown(reason = 'fullscreen_exit') {
    if (!window.OMR_ANTICHEAT_ENABLED) return;
    if (state.currentScreen !== 'exam' || state.isSubmitted) return;
    if (lockdownTimerId) return; // Prevent double trigger if already in countdown

    fullscreenExitCount++;

    // Adapt lockdown modal to violation reason
    const badgeEl = document.getElementById('lockdownBadgeDisplay');
    const titleEl = document.getElementById('lockdownTitleDisplay');
    const descEl = document.getElementById('lockdownDescDisplay');

    if (reason === 'mobile_app_switch') {
      if (badgeEl) badgeEl.innerText = '📱 PHÁT HIỆN RỜI ỨNG DỤNG TRÊN ĐIỆN THOẠI';
      if (titleEl) titleEl.innerText = 'BẠN ĐÃ RỜI KHỎI MÀN HÌNH BÀI THI!';
      if (descEl) descEl.innerHTML = 'Hệ thống phát hiện bạn vừa <b>chuyển sang ứng dụng khác</b> (Zalo, Messenger, Google, Camera...) hoặc tắt màn hình. Hành vi này vi phạm quy chế thi!';
    } else if (reason === 'mobile_split_screen') {
      if (badgeEl) badgeEl.innerText = '🪟 PHÁT HIỆN ĐA NHIỆM / CHIA ĐÔI MÀN HÌNH';
      if (titleEl) titleEl.innerText = 'PHÁT HIỆN CHIA ĐÔI MÀN HÌNH / CỬA SỔ NỔI!';
      if (descEl) descEl.innerHTML = 'Hệ thống phát hiện màn hình làm bài bị thu nhỏ hoặc đang chạy <b>đa nhiệm / cửa sổ nổi</b> song song. Vui lòng tắt đa nhiệm và phóng to 100% ứng dụng ngay!';
    } else if (reason === 'mobile_back_swipe') {
      if (badgeEl) badgeEl.innerText = '🔙 PHÁT HIỆN VUỐT CẠNH THOÁT ỨNG DỤNG';
      if (titleEl) titleEl.innerText = 'CẢNH BÁO VUỐT CẠNH MÀN HÌNH!';
      if (descEl) descEl.innerHTML = 'Hệ thống phát hiện bạn vừa thực hiện <b>thao tác vuốt cạnh màn hình</b> để lùi trang hoặc thoát phòng thi.';
    } else if (reason === 'mobile_multitouch_screenshot') {
      if (badgeEl) badgeEl.innerText = '📸 PHÁT HIỆN CỬ CHỈ CHỤP MÀN HÌNH ĐA ĐIỂM';
      if (titleEl) titleEl.innerText = 'CẢNH BÁO CỬ CHỈ CHỤP MÀN HÌNH!';
      if (descEl) descEl.innerHTML = 'Hệ thống phát hiện <b>cử chỉ chạm 3 ngón tay</b> để chụp ảnh màn hình hoặc quay lén bài thi. Quy chế thi cấm chụp màn hình!';
    } else {
      if (badgeEl) badgeEl.innerText = 'BÁO ĐỘNG GIAN LẬN • PHÒNG THI KHÉP KÍN';
      if (titleEl) titleEl.innerText = 'BẠN ĐÃ THOÁT TOÀN MÀN HÌNH!';
      if (descEl) descEl.innerHTML = 'Hệ thống phát hiện bạn vừa nhấn phím <b>ESC / F11</b>, chuyển tab hoặc rời chuột khỏi màn hình thi.';
    }
    startAlarmSiren();

    const lockdownModal = document.getElementById('fullscreenLockdownModal');
    if (lockdownModal) {
      lockdownModal.classList.remove('hidden');
      lockdownModal.classList.add('flex');
    }

    const countEl = document.getElementById('fsViolationCountDisplay');
    if (countEl) countEl.innerText = fullscreenExitCount;

    const maxEl = document.getElementById('fsMaxViolationsDisplay');
    if (maxEl) maxEl.innerText = MAX_ALLOWED_VIOLATIONS;

    // 3-Strikes Rule check
    if (fullscreenExitCount >= MAX_ALLOWED_VIOLATIONS) {
      stopAlarmSiren();
      if (lockdownTimerId) {
        clearInterval(lockdownTimerId);
        lockdownTimerId = null;
      }
      if (lockdownModal) {
        lockdownModal.classList.add('hidden');
        lockdownModal.classList.remove('flex');
      }

      submitExam(true, 'max_violations');

      if (window.Proctor && typeof window.Proctor.notifyViolation === 'function') {
        window.Proctor.notifyViolation('disqualified', fullscreenExitCount);
      }

      alert('⛔ BẠN ĐÃ VI PHẠM QUY CHẾ THI 3 LẦN!\nThoát Toàn màn hình F11 quá 3 lần. Hệ thống đã tự động thu bài và lập biên bản kỷ luật.');
      return;
    }

    // 10s Countdown Timer
    lockdownRemainingSecs = 10;
    const cdEl = document.getElementById('lockdownCountdownDisplay');
    if (cdEl) cdEl.innerText = lockdownRemainingSecs;

    if (lockdownTimerId) clearInterval(lockdownTimerId);
    lockdownTimerId = setInterval(() => {
      lockdownRemainingSecs--;
      if (cdEl) cdEl.innerText = lockdownRemainingSecs;
      if (lockdownRemainingSecs <= 0) {
        clearInterval(lockdownTimerId);
        lockdownTimerId = null;
        stopAlarmSiren();

        if (lockdownModal) {
          lockdownModal.classList.add('hidden');
          lockdownModal.classList.remove('flex');
        }

        // FORCE SUBMIT IMMEDIATELY
        submitExam(true, 'timeout_10s');

        if (window.Proctor && typeof window.Proctor.notifyViolation === 'function') {
          try {
            window.Proctor.notifyViolation('disqualified_timeout', fullscreenExitCount);
          } catch (e) {}
        }
        showToast('⛔ HẾT 10 GIÂY: Bài thi đã bị hệ thống tự động thu hồi do rời khỏi ứng dụng!');
      }
    }, 1000);

    if (window.Proctor && typeof window.Proctor.notifyViolation === 'function') {
      window.Proctor.notifyViolation(reason, fullscreenExitCount);
    }
  }

  function handleFullscreenChange() {
    if (!window.OMR_ANTICHEAT_ENABLED) return;
    const isFs = !!(document.fullscreenElement || document.webkitFullscreenElement || document.mozFullScreenElement || document.msFullscreenElement);
    const lockdownModal = document.getElementById('fullscreenLockdownModal');

    if (state.currentScreen === 'exam' && !state.isSubmitted) {
      if (!isFs) {
        triggerLockdown('fullscreen_exit');
      } else {
        stopAlarmSiren();
        if (lockdownTimerId) {
          clearInterval(lockdownTimerId);
          lockdownTimerId = null;
        }
        if (lockdownModal) {
          lockdownModal.classList.add('hidden');
          lockdownModal.classList.remove('flex');
        }
      }
    }
  }

  document.addEventListener('fullscreenchange', handleFullscreenChange);
  document.addEventListener('webkitfullscreenchange', handleFullscreenChange);
  document.addEventListener('mozfullscreenchange', handleFullscreenChange);
  document.addEventListener('MSFullscreenChange', handleFullscreenChange);


  // Auto-snap back to Fullscreen on click anywhere if student exited fullscreen during active exam
  document.addEventListener('click', (e) => {
    if (!window.OMR_ANTICHEAT_ENABLED) return;
    if (state.currentScreen === 'exam' && !state.isSubmitted) {
      const isFs = !!(document.fullscreenElement || document.webkitFullscreenElement || document.mozFullScreenElement || document.msFullscreenElement);
      if (!isFs) {
        requestExamFullscreen();
        stopAlarmSiren();
        if (lockdownTimerId) {
          clearInterval(lockdownTimerId);
          lockdownTimerId = null;
        }
        const lockdownModal = document.getElementById('fullscreenLockdownModal');
        if (lockdownModal) {
          lockdownModal.classList.add('hidden');
          lockdownModal.classList.remove('flex');
        }
      }
    }
  });

  // Prevent accidental leaving or reloading when Literature draft/exam is active, flushing draft synchronously first
  window.addEventListener('beforeunload', (e) => {
    if (window.LiteratureStudio && window.LiteratureStudio.DraftStore) {
      window.LiteratureStudio.DraftStore.flushNow();
    }
    const isLitActive = state.currentSubject === 'literature' || document.body.classList.contains('lit-active-room');
    const hasUnsavedLit = window.LiteratureStudio && window.LiteratureStudio.DraftStore && window.LiteratureStudio.DraftStore.hasUnsavedChanges();
    const shouldWarn = (state.currentScreen === 'exam' && !state.isSubmitted && (isLitActive || window.OMR_ANTICHEAT_ENABLED)) || hasUnsavedLit;
    if (shouldWarn) {
      e.preventDefault();
      e.returnValue = 'Bạn đang làm bài hoặc có nội dung chưa lưu xong. Chắc chắn muốn rời trang?';
      return e.returnValue;
    }
  });

  // Block right-click context menu during exam
  document.addEventListener('contextmenu', (e) => {
    if (!window.OMR_ANTICHEAT_ENABLED) return;
    if (state.currentScreen === 'exam' && !state.isSubmitted) {
      e.preventDefault();
      showToast('⚠️ Chuột phải bị khóa trong phòng thi để đảm bảo tính công bằng!');
    }
  });

  // Block devtools, inspect shortcuts, and trap Esc / F11
  document.addEventListener('keydown', (e) => {
    if (!window.OMR_ANTICHEAT_ENABLED) return;
    if (state.currentScreen === 'exam' && !state.isSubmitted) {
      if (e.key === 'Escape' || e.code === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        showToast('⚠️ Phím ESC bị khóa trong phòng thi!');
      }
      if (e.key === 'F11' || e.code === 'F11') {
        e.preventDefault();
        e.stopPropagation();
      }
      if (e.key === 'F12' || 
          (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'i' || e.key === 'J' || e.key === 'j' || e.key === 'C' || e.key === 'c')) ||
          (e.ctrlKey && (e.key === 'u' || e.key === 'U' || e.key === 's' || e.key === 'S'))) {
        e.preventDefault();
        showToast('⚠️ Phím tắt này bị vô hiệu hóa trong phòng thi!');
      }
    }
  }, true);

  // Anti-Cheat: Detect mouse leaving window (dual-monitor detection)
  document.addEventListener('mouseleave', () => {
    if (!window.OMR_ANTICHEAT_ENABLED) return;
    if (state.currentScreen === 'exam' && !state.isSubmitted) {
      showToast('⚠️ Cảnh báo: Rê chuột ra ngoài màn hình thi!');
      if (window.Proctor && typeof window.Proctor.notifyViolation === 'function') {
        window.Proctor.notifyViolation('mouse_leave', fullscreenExitCount);
      }
    }
  });

  // Anti-Cheat: Block Copy / Paste / Cut / Text Select
  document.addEventListener('copy', (e) => {
    if (!window.OMR_ANTICHEAT_ENABLED) return;
    if (state.currentScreen === 'exam' && !state.isSubmitted) {
      e.preventDefault();
      showToast('⚠️ Sao chép nội dung thi bị nghiêm cấm!');
    }
  });
  document.addEventListener('paste', (e) => {
    if (!window.OMR_ANTICHEAT_ENABLED) return;
    if (state.currentScreen === 'exam' && !state.isSubmitted) {
      e.preventDefault();
      showToast('⚠️ Dán nội dung bị vô hiệu hóa trong phòng thi!');
    }
  });
  document.addEventListener('cut', (e) => {
    if (!window.OMR_ANTICHEAT_ENABLED) return;
    if (state.currentScreen === 'exam' && !state.isSubmitted) {
      e.preventDefault();
    }
  });
  document.addEventListener('selectstart', (e) => {
    if (!window.OMR_ANTICHEAT_ENABLED) return;
    if (state.currentScreen === 'exam' && !state.isSubmitted) {
      if (e.target.tagName !== 'INPUT') {
        e.preventDefault();
      }
    }
  });

  // Expose OMR_APP bridge for Proctor & Teacher Studio system
  window.OMR_APP = {
    handleBackToLobby,
    switchResultTab,
    showResultModal,
    viewSolutions,
    getCurrentExam,
    checkAndRenderExamPaper,
    switchSubject,
    startExamByCode,
    startPractice1013,
    startPractice2020,
    startPracticeSbtExam,
    refreshLobbySiteConfig(resetHero) {
      if (state.currentScreen === 'exam' && !state.isSubmitted) {
        return;
      }
      if (resetHero) {
        const lh = document.getElementById('litLobbyHubHost');
        if (lh) delete lh.dataset.mountedSubj;
        switchSubject(state.currentSubject);
      } else if (state.currentScreen === 'lobby') {
        if (window.SiteAdmin && typeof window.SiteAdmin.applyLobbyBranding === 'function') {
          window.SiteAdmin.applyLobbyBranding();
        }
        renderLobbyExamList();
      }
    },
    state,
    startRoomExam(config) {
      if (config && MOCK_HK1_CODES.indexOf(String(config.examCode || '')) >= 0 && !window.MOCK_HK1_LOADED && !config.__mockTried) {
        // Phòng phát đề thi thử: nạp dữ liệu đề rồi mới vào phòng
        showToast('Đang tải đề thi…');
        loadMockHk1Exams().then(() => { window.OMR_APP.startRoomExam(Object.assign({}, config, { __mockTried: true })); });
        return;
      }
      let code = config.examCode;
      if (!code) {
        if (config.subject === 'literature') code = '4001';
        else if (config.subject === 'english') code = '3001';
        else if (config.subject === 'physics') code = '2001';
        else if (config.subject === 'chemistry') code = '5001';
        else if (config.subject === 'biology') code = '6001';
        else code = '1001';
      }
      const cCode = String(code).trim();
      const isLit = isLitCode(cCode) || (!cCode && config.subject === 'literature') || (config.subject === 'literature' && !/^[12356]/.test(cCode));
      const isEng = !isLit && (cCode.startsWith('30') || (config.subject === 'english' && !/^[12456]/.test(cCode)));
      const isPhys = !isLit && !isEng && (cCode.startsWith('20') || cCode === '2999' || (config.subject === 'physics' && !/^[13456]/.test(cCode)));
      let subject = 'math';
      if (isLit) subject = 'literature';
      else if (isPhys) subject = 'physics';
      else if (isEng) subject = 'english';
      else if (cCode.startsWith('50')) subject = 'chemistry';
      else if (cCode.startsWith('60')) subject = 'biology';
      state.assignedTicket = { name: "", className: "", sbd: "", targetCode: cCode };
      switchSubject(subject);

      const rawExams = getAvailableExams(subject);
      const targetStr = cCode;
      const exams = rawExams.filter(e => String(e.code) === targetStr || (e.code !== '1013' && e.code !== '2020'));
      let targetExam = (exams && exams.length > 0) ? (exams.find(e => String(e.code) === targetStr) || exams[0]) : null;
      const defTime = isEng ? 40 : ((isPhys || isLit) ? 45 : 90);
      if (!targetExam) {
        targetExam = { code: cCode, timeMinutes: defTime };
      }
      const duration = config.durationMinutes || targetExam.timeMinutes || defTime;

      state.assignedTicket = {
        name: config.studentName || "Thí sinh",
        className: config.studentClass || "10A",
        sbd: config.sbd || generateRandomSbd(),
        targetCode: targetExam.code
      };

      state.omrState = {
        studentName: state.assignedTicket.name,
        studentClass: state.assignedTicket.className,
        sbdDigits: (state.assignedTicket.sbd || "100000").split(''),
        codeDigits: ["", "", "", ""],
        isCodeUnlocked: false
      };

      state.answers = { part1: {}, part2: {}, part3: {}, part4: {}, selfScore: {}, literature: { p1: "", p2: "" } };
      // Vào lại phòng giữa giờ (tải lại trang, đổi máy): khôi phục bài đã tô
      const ra = config.resumeAnswers;
      if (ra && typeof ra === 'object' && (ra.part1 || ra.part2 || ra.part3 || ra.part4)) {
        // Dữ liệu đi qua mạng: chỉ nhận đúng dạng đáp án hợp lệ
        const okKey = k => /^[A-Za-z0-9_-]{1,16}$/.test(String(k));
        const p1 = {}, p2 = {}, p3 = {}, p4 = {};
        Object.entries(ra.part1 || {}).forEach(([k, v]) => { if (okKey(k) && /^[A-D]$/.test(String(v))) p1[k] = String(v); });
        Object.entries(ra.part2 || {}).forEach(([k, o]) => {
          if (!okKey(k) || !o || typeof o !== 'object') return;
          const row = {};
          Object.entries(o).forEach(([sk, v]) => { if (okKey(sk) && (v === true || v === false)) row[sk] = v; });
          if (Object.keys(row).length) p2[k] = row;
        });
        Object.entries(ra.part3 || {}).forEach(([k, v]) => {
          if (!okKey(k)) return;
          if (Array.isArray(v)) p3[k] = v.slice(0, 4).map(c => (c != null && /^[0-9,.\-]$/.test(String(c))) ? String(c) : null);
          else if (typeof v === 'string' && /^[0-9,.\-]{0,6}$/.test(v)) p3[k] = v;
        });
        Object.entries(ra.part4 || {}).forEach(([k, v]) => { if (okKey(k) && typeof v === 'string') p4[k] = v.slice(0, 4000); });
        state.answers.part1 = p1; state.answers.part2 = p2; state.answers.part3 = p3; state.answers.part4 = p4;
        // Học sinh đã tô mã đề từ lần trước: mở sẵn để làm tiếp
        state.omrState.codeDigits = String(targetExam.code).split('');
        state.omrState.isCodeUnlocked = true;
        setTimeout(() => showToast('Đã khôi phục bài làm trước khi mất kết nối'), 600);
      }
      state.isSubmitted = false;
      state.results = null;
      state.instantFeedbackMode = false; // phòng thi: không bao giờ hiện đáp án khi đang làm

      const totalSecs = duration * 60;
      let elapsed = 0;
      if (config.startTime) {
        elapsed = Math.max(0, Math.floor((Date.now() - config.startTime) / 1000));
      }
      state.timer.totalSeconds = totalSecs;
      state.timer.remainingSeconds = Math.max(1, totalSecs - elapsed);
      state.timer.targetEndTime = Date.now() + state.timer.remainingSeconds * 1000;
      state.timer.isRunning = true;

      // Update timer display immediately
      updateTimerDisplay();

      // Hide pause button in room mode
      document.getElementById('pauseTimerBtn')?.classList.add('hidden');
      // Phòng thi: ẩn tô nhanh mã đề, bốc đề khác
      document.body.classList.add('pl-in-room');

      // Directly enter exam room! Start countdown immediately!
      enterExamRoom();
    },

    addExamTime(seconds = 300) {
      state.timer.remainingSeconds += seconds;
      state.timer.totalSeconds += seconds;
      state.timer.targetEndTime = Date.now() + state.timer.remainingSeconds * 1000;
      updateTimerDisplay();
      showToast(`⏱️ Giám thị đã cộng thêm ${Math.round(seconds / 60)} phút làm bài!`);
      playSuccessChime();
    },

    syncTimer(remainingSeconds) {
      if (typeof remainingSeconds === 'number' && state.timer.isRunning && !state.isSubmitted) {
        state.timer.remainingSeconds = remainingSeconds;
        state.timer.targetEndTime = Date.now() + remainingSeconds * 1000;
        updateTimerDisplay();
      }
    },

    forceSubmitExam() {
      if (!state.isSubmitted) {
        if (!state.omrState.isCodeUnlocked) {
          state.omrState.codeDigits = state.assignedTicket.targetCode.split('');
          state.omrState.isCodeUnlocked = true;
        }
        submitExam(true);
      }
    }
  };

  // Run on load
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
