/* =====================================================================
   Heliora — Danh mục 7 môn học (metadata, chỉ đọc)
   - AVAILABLE: môn đang chạy thật — mọi hành vi do app.js (switchSubject) xử lý.
   - PREPARING: chỉ có không gian giới thiệu. KHÔNG có đề, bài tập, lời giải.
   Khi có PDF học liệu chính thức, bổ sung vào `resources` (chapters/lessons…)
   rồi chuyển status → 'AVAILABLE' và nối vào app.js. Không cần đổi giao diện.
   ===================================================================== */
(function () {
  'use strict';
  var SUBJECTS = [
    { id: 'math',       label: 'Toán 10',   name: 'Toán học 10',   status: 'AVAILABLE', appSubject: 'math',       tabId: 'subjectTabMath',       accent: '#22d3ee', world: 'Math World' },
    { id: 'physics',    label: 'Vật Lí 10', name: 'Vật Lí 10',     status: 'AVAILABLE', appSubject: 'physics',    tabId: 'subjectTabPhysics',    accent: '#fbbf24', world: 'Physics World' },
    { id: 'english',    label: 'Tiếng Anh 10',    name: 'Tiếng Anh 10',  status: 'AVAILABLE', appSubject: 'english',    tabId: 'subjectTabEnglish',    accent: '#34d399', world: 'English World' },
    { id: 'literature', label: 'Ngữ Văn 10',    name: 'Ngữ Văn 10',    status: 'AVAILABLE', appSubject: 'literature', tabId: 'subjectTabLiterature', accent: '#fb7185', world: 'Literature World' },
    { id: 'chemistry',  label: 'Hóa 10',    name: 'Hóa học 10',    status: 'PREPARING', appSubject: null, accent: '#a78bfa', world: 'Chemistry World', icon: 'flask',
      resources: { pdf: [], chapters: [], lessons: [], questions: [], solutions: [] } },
    { id: 'biology',    label: 'Sinh 10',   name: 'Sinh học 10',   status: 'PREPARING', appSubject: null, accent: '#86efac', world: 'Biology World', icon: 'dna',
      resources: { pdf: [], chapters: [], lessons: [], questions: [], solutions: [] } },
    { id: 'history',    label: 'Sử 10',     name: 'Lịch sử 10',    status: 'PREPARING', appSubject: null, accent: '#fcd34d', world: 'History World', icon: 'landmark',
      resources: { pdf: [], chapters: [], lessons: [], questions: [], solutions: [] } }
  ];
  var byId = {};
  SUBJECTS.forEach(function (s) { byId[s.id] = s; Object.freeze(s); });
  window.EduSubjects = Object.freeze({
    list: SUBJECTS.slice(),
    get: function (id) { return byId[id] || null; },
    isAvailable: function (id) { return !!(byId[id] && byId[id].status === 'AVAILABLE'); }
  });
})();
