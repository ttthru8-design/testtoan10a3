/* =====================================================================
   DARK ARTS OF SCHOOL SCIENCE — Main Vault UI & Routing Controller
   Mathematics First · Chemistry · Biology (Physics strictly excluded)
   ===================================================================== */
(function () {
  'use strict';

  var root = window;
  var Lang = root.EduLang;
  var Schema = root.VaultSchema;
  var Store = root.VaultStorage;
  var Diagrams = root.VaultDiagrams;
  var Practice = root.VaultPractice;
  var Finder = root.VaultFinder;

  var L = function (o, html) { return Lang ? Lang.L(o, Boolean(html)) : (o && (o.vi || o.en)) || ''; };
  var entries = Array.isArray(root.VaultEntries) ? root.VaultEntries.slice() : [];
  var byId = {};
  entries.forEach(function (e) { byId[e.id] = e; });

  var simById = {};
  (root.SimRegistry || []).forEach(function (s) {
    if (s && s.id && s.subject !== 'physics') simById[s.id] = s;
  });

  var UI = {
    tab: 'catalog', // 'catalog' | 'finder' | 'saved'
    sub: 'all',
    grade: 'all',
    topic: 'all',
    difficulty: 'all',
    entryType: 'all',
    prereq: 'all',
    sort: 'most-useful',
    q: '',
    savedFilter: 'all',
    activeId: ''
  };

  var TXT = {
    navHome: { vi: 'Trang chủ', en: 'Home' },
    navSims: { vi: 'Mô phỏng', en: 'Simulations' },
    navVault: { vi: 'Kho công thức', en: 'Formula Vault' },
    navSat: { vi: 'SAT Math', en: 'SAT Math' },
    navBiMath: { vi: 'Toán song ngữ', en: 'Bilingual Math' },
    navVocab: { vi: 'Từ vựng STEM', en: 'STEM Vocab' },
    navLearn: { vi: 'Học tập Vật Lí', en: 'Physics Learning' },

    heroKicker: 'DARK ARTS OF SCHOOL SCIENCE',
    heroTitle: { vi: 'KHO CÔNG THỨC VÀ KỸ THUẬT BÍ TRUYỀN', en: 'THE FORBIDDEN FORMULA VAULT' },
    slogan: 'DISCOVER THE CONNECTION · UNDERSTAND THE METHOD · MASTER THE PROBLEM',
    heroDesc: {
      vi: 'Kho lưu trữ những công thức, mối liên hệ, kỹ thuật và phương pháp giải bài ít được khai thác nhưng có thể thay đổi cách tiếp cận những bài toán và vấn đề khoa học phổ thông.',
      en: 'A verified vault of non-obvious formulas, cross-concept identities, recognition clues, conditions, and proofs across School Mathematics, Chemistry, and Biology — built to clarify when, why, and when NOT to apply each technique.'
    },

    tabCatalog: { vi: 'Thư viện kỹ thuật', en: 'Technique Library' },
    tabFinder: { vi: 'Nên dùng kỹ thuật nào?', en: 'Which Technique Should I Use?' },
    tabSaved: { vi: 'Kho đã lưu', en: 'Saved Vault' },

    featuredTitle: { vi: 'Kỹ thuật trọng tâm tiêu biểu (xem & mở ngay)', en: 'Featured High-Impact Techniques (Explore Immediately)' },
    featuredSub: { vi: 'Ưu tiên Toán học làm trục chính · Bổ trợ Hóa học & Sinh học · Mỗi mục đều kèm chứng minh, điều kiện & bài luyện', en: 'Mathematics at the core · Chemistry & Biology extensions · Every card links to proofs, boundary conditions & practice' },

    searchPlaceholder: { vi: 'Tìm theo tên Việt/Anh, công thức, dấu hiệu nhận biết...', en: 'Search VI/EN title, formula, recognition clue, topic...' },
    allSubs: { vi: 'Tất cả 3 môn', en: 'All 3 Subjects' },
    fGrade: { vi: 'Lớp / Grade', en: 'Grade' },
    fTopic: { vi: 'Chủ đề', en: 'Topic' },
    fDiff: { vi: 'Độ khó', en: 'Difficulty' },
    fType: { vi: 'Loại kỹ thuật', en: 'Entry Type' },
    fPre: { vi: 'Kiến thức nền', en: 'Prerequisite' },
    fSort: { vi: 'Sắp xếp', en: 'Sort By' },
    optAll: { vi: 'Tất cả', en: 'All' },
    clearFilters: { vi: 'Xóa bộ lọc', en: 'Clear Filters' },

    sortUseful: { vi: 'Hữu ích nhất (Mặc định)', en: 'Most Useful (Default)' },
    sortBeginner: { vi: 'Thân thiện người mới', en: 'Beginner-Friendly' },
    sortRecent: { vi: 'Mới cập nhật gần đây', en: 'Recently Added' },
    sortGrade10: { vi: 'Ưu tiên Toán/Khoa học 10', en: 'Grade 10 Priority' },

    back: { vi: '← Toàn bộ kho kỹ thuật', en: '← Back to Vault Catalog' },
    bookmarkOn: { vi: '★ Đã lưu', en: '★ Bookmarked' },
    bookmarkOff: { vi: '☆ Lưu công thức', en: '☆ Bookmark' },
    statusDone: { vi: '✓ Đã hiểu', en: '✓ Understood' },
    statusRev: { vi: '↺ Cần ôn lại', en: '↺ Needs Revision' },

    secSolved: { vi: 'Giải quyết bài toán gì?', en: 'The Problem It Solves' },
    secClues: { vi: 'Dấu hiệu nhận diện trong đề thi', en: 'Recognition Clues' },
    secCond: { vi: 'Điều kiện áp dụng & Miền giới hạn', en: 'Conditions, Domain & Restrictions' },
    secIntuition: { vi: 'Bản chất trực giác', en: 'Intuitive Explanation' },
    secDeriv: { vi: 'Chứng minh & Dẫn giải từng bước', en: 'Step-by-Step Derivation / Proof' },
    secEx: { vi: 'Ví dụ giải mẫu hoàn chỉnh', en: 'Complete Worked Example' },
    secNot: { vi: 'Khi KHÔNG ĐƯỢC dùng & Phản ví dụ', en: 'When NOT to Use & Counterexamples' },
    secTraps: { vi: 'Lỗi sai kinh điển cần tránh', en: 'Common Mistakes & Traps' },
    secNotes: { vi: 'Ghi chú cá nhân (tự lưu trên trình duyệt)', en: 'Personal Study Notes (auto-saved locally)' },
    secRel: { vi: 'Kỹ thuật liên quan trong kho', en: 'Related Techniques' },
    secSims: { vi: 'Mô phỏng tương tác liên quan', en: 'Interactive Simulations' },
    secSrc: { vi: 'Nguồn tham khảo & Trạng thái kiểm chứng', en: 'Sources & Verification Status' }
  };

  function normStr(s) {
    return String(s || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd');
  }

  function subClass(sub) {
    if (sub === 'mathematics') return 'v-sub-math';
    if (sub === 'chemistry') return 'v-sub-chem';
    return 'v-sub-bio';
  }

  function typeset(el) {
    if (!el) return;
    if (typeof root.renderMathInElement === 'function') {
      try {
        root.renderMathInElement(el, {
          delimiters: [
            { left: '\\[', right: '\\]', display: true },
            { left: '\\(', right: '\\)', display: false }
          ],
          throwOnError: false,
          strict: 'ignore'
        });
      } catch (err) {
        // Ignore single-node parse edge case safely
      }
    }
    annotateSafely(el);
  }

  function annotateSafely(container) {
    if (!Lang || Lang.mode === 'vi' || !Lang.GLOSSARY || !container) return;
    var walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT, null);
    var nodes = [];
    var n;
    while ((n = walker.nextNode())) {
      var p = n.parentElement;
      if (!p) continue;
      if (p.closest('.katex, .katex-display, code, pre, dfn, script, style, button, input, textarea, select, option, svg')) continue;
      if (!n.nodeValue || n.nodeValue.trim().length < 4) continue;
      nodes.push(n);
    }
    nodes.forEach(function (textNode) {
      var original = textNode.nodeValue;
      var escaped = Lang.esc ? Lang.esc(original) : original;
      var annotated = Lang.annotate(escaped);
      if (annotated !== escaped && annotated.indexOf('<dfn') >= 0) {
        var span = document.createElement('span');
        span.innerHTML = annotated;
        if (textNode.parentNode) textNode.parentNode.replaceChild(span, textNode);
      }
    });
  }

  function syncTopNav() {
    document.querySelectorAll('[data-i]').forEach(function (el) {
      var k = el.getAttribute('data-i');
      var map = {
        home: TXT.navHome,
        sims: TXT.navSims,
        vault: TXT.navVault,
        learn: TXT.navLearn
      };
      if (map[k]) el.textContent = L(map[k]);
    });
    document.querySelectorAll('.v-mobnav [data-i]').forEach(function (el) {
      var k = el.getAttribute('data-i');
      var map = { home: TXT.navHome, sims: TXT.navSims, vault: TXT.navVault };
      if (map[k]) el.textContent = L(map[k]);
    });
    document.querySelectorAll('.u-lang button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-l') === (Lang && Lang.mode)));
    });
  }

  function cardHTML(e) {
    var subMeta = (Schema && Schema.ALLOWED_SUBJECTS[e.subject]) || { vi: e.subject, en: e.subject };
    var typeMeta = (Schema && Schema.ENTRY_TYPES[e.entryType]) || { vi: e.entryType, en: e.entryType };
    var diffMeta = (Schema && Schema.DIFFICULTIES[e.difficulty]) || { vi: e.difficulty, en: e.difficulty, dots: 2 };
    var dots = '';
    for (var d = 1; d <= 3; d++) dots += '<i class="' + (d <= (diffMeta.dots || 2) ? 'on' : '') + '"></i>';

    var bm = Store && Store.isBookmarked(e.id);
    var st = Store && Store.getStatus(e.id);
    var solved = Store ? Store.countEntrySolved(e) : { done: 0, total: 0 };

    var marks = '';
    if (bm) marks += '<span class="v-tag-bm">★</span>';
    if (st === 'understood') marks += '<span class="v-tag-done">✓</span>';
    else if (st === 'review') marks += '<span class="v-tag-rev">↺</span>';
    if (solved.done > 0) marks += '<span class="v-tag-done">' + solved.done + '/' + solved.total + '</span>';

    var previewTex = e.formula ? ('\\(' + e.formula + '\\)') : '';
    var titleHtml = Lang && Lang.mode === 'bi'
      ? ('<span class="v-t-en">' + (e.title.en || '') + '</span><span class="bi-vi">' + (e.title.vi || '') + '</span>')
      : L(e.title);

    return '<button type="button" class="v-card ' + subClass(e.subject) + '" data-eid="' + e.id + '">' +
      '<div>' +
        '<div class="v-card-top">' +
          '<div class="v-meta-pills">' +
            '<span class="v-pill v-pill-sub">' + L(subMeta) + '</span>' +
            '<span class="v-pill v-pill-grade">' + L({ vi: 'Lớp ', en: 'G' }) + (e.grade || []).join('/') + '</span>' +
            '<span class="v-pill">' + L(typeMeta) + '</span>' +
          '</div>' +
          '<span class="v-diff" title="' + L(diffMeta) + '">' + dots + '</span>' +
        '</div>' +
        '<h4>' + titleHtml + '</h4>' +
        '<div style="font:500 12px/1.3 var(--u-mono);color:var(--c);margin-bottom:6px">' + L(e.topic) + '</div>' +
        (previewTex ? '<div class="v-card-tex">' + previewTex + '</div>' : '') +
        '<p class="v-card-use" style="margin-top:8px">' + L(e.summary) + '</p>' +
      '</div>' +
      '<div class="v-card-foot">' +
        '<span>~' + (e.estimatedMinutes || 6) + ' ' + L({ vi: 'phút', en: 'min' }) + '</span>' +
        '<span class="v-card-marks">' + marks + ' <span>' + L({ vi: 'Mở chi tiết →', en: 'Open →' }) + '</span></span>' +
      '</div>' +
    '</button>';
  }

  function renderHero() {
    var heroEl = document.getElementById('vHero');
    if (!heroEl) return;
    var counts = { mathematics: 0, chemistry: 0, biology: 0 };
    entries.forEach(function (e) { if (counts[e.subject] !== undefined) counts[e.subject]++; });
    var stCounts = Store ? Store.getCounts() : { bookmarks: 0 };

    heroEl.innerHTML =
      '<div class="v-hero-head">' +
        '<div>' +
          '<p class="u-kicker" style="margin:0 0 4px">' + TXT.heroKicker + '</p>' +
          '<h1 style="margin:0;font:600 clamp(24px,3.6vw,34px)/1.12 var(--u-serif)">' +
            (Lang && Lang.mode === 'bi'
              ? (TXT.heroTitle.en + ' <span style="display:block;font-size:.66em;color:var(--u-mute);font-weight:500;margin-top:4px">' + TXT.heroTitle.vi + '</span>')
              : L(TXT.heroTitle)) +
          '</h1>' +
          '<p class="v-slogan" style="margin-top:8px">' + TXT.slogan + '</p>' +
          '<p class="v-hero-desc">' + L(TXT.heroDesc, true) + '</p>' +
        '</div>' +
        '<div class="v-kpi-strip">' +
          '<button type="button" class="v-kpi-pill v-sub-math" data-jump-sub="mathematics"><i></i><b>' + counts.mathematics + '</b><span>' + L({ vi: 'Toán học', en: 'Mathematics' }) + '</span></button>' +
          '<button type="button" class="v-kpi-pill v-sub-chem" data-jump-sub="chemistry"><i></i><b>' + counts.chemistry + '</b><span>' + L({ vi: 'Hóa học', en: 'Chemistry' }) + '</span></button>' +
          '<button type="button" class="v-kpi-pill v-sub-bio" data-jump-sub="biology"><i></i><b>' + counts.biology + '</b><span>' + L({ vi: 'Sinh học', en: 'Biology' }) + '</span></button>' +
        '</div>' +
      '</div>' +
      '<div class="v-mode-tabs" role="tablist">' +
        '<button type="button" class="v-mtab" role="tab" data-tab="catalog" aria-selected="' + (UI.tab === 'catalog' && !UI.activeId) + '">' + L(TXT.tabCatalog) + ' <span class="v-cnt">' + entries.length + '</span></button>' +
        '<button type="button" class="v-mtab" role="tab" data-tab="finder" aria-selected="' + (UI.tab === 'finder' && !UI.activeId) + '">' + L(TXT.tabFinder) + '</button>' +
        '<button type="button" class="v-mtab" role="tab" data-tab="saved" aria-selected="' + (UI.tab === 'saved' && !UI.activeId) + '">' + L(TXT.tabSaved) + ' <span class="v-cnt">' + stCounts.bookmarks + '</span></button>' +
      '</div>';

    heroEl.querySelectorAll('[data-jump-sub]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        UI.activeId = '';
        UI.tab = 'catalog';
        UI.sub = btn.getAttribute('data-jump-sub');
        UI.topic = 'all';
        root.location.hash = '';
        renderApp();
        var tb = document.getElementById('vToolbar');
        if (tb) tb.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    heroEl.querySelectorAll('[data-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        UI.activeId = '';
        UI.tab = btn.getAttribute('data-tab');
        root.location.hash = UI.tab === 'catalog' ? '' : ('#tab=' + UI.tab);
        renderApp();
      });
    });
  }

  function hasActiveFilter() {
    return UI.sub !== 'all' || UI.grade !== 'all' || UI.topic !== 'all' ||
      UI.difficulty !== 'all' || UI.entryType !== 'all' || UI.prereq !== 'all' ||
      Boolean(UI.q.trim()) || UI.sort !== 'most-useful';
  }

  function getDistinctOptions(list) {
    var topicMap = {};
    var prereqSet = {};
    list.forEach(function (e) {
      if (UI.sub !== 'all' && e.subject !== UI.sub) return;
      var tKey = e.topic && (e.topic.vi + '||' + e.topic.en);
      if (tKey) topicMap[tKey] = e.topic;
      (e.prerequisites || []).forEach(function (p) { prereqSet[p] = true; });
    });
    return {
      topics: Object.keys(topicMap).map(function (k) { return { key: k, label: topicMap[k] }; }),
      prereqs: Object.keys(prereqSet).sort()
    };
  }

  function formatPrereqLabel(pid) {
    if (byId[pid]) return L(byId[pid].title);
    var MAP = {
      'vector-addition-subtraction': { vi: 'Cộng trừ vector cơ bản', en: 'Basic Vector Add/Subtract' },
      'dot-product-definition': { vi: 'Định nghĩa tích vô hướng', en: 'Dot Product Definition' },
      'algebraic-identities': { vi: 'Hằng đẳng thức đáng nhớ', en: 'Core Algebraic Identities' },
      'triangle-midline': { vi: 'Định lý Thales & đường trung bình', en: 'Thales & Triangle Midline' },
      'combinatorics-basic': { vi: 'Quy tắc đếm & tổ hợp cơ bản', en: 'Basic Counting & Combinations' },
      'mean-weighted-concept': { vi: 'Trung bình cộng cơ bản', en: 'Basic Arithmetic Mean' },
      'ratio-proportion': { vi: 'Tỉ lệ thức & phần trăm cơ bản', en: 'Basic Ratios & Percentages' }
    };
    if (MAP[pid]) return L(MAP[pid]);
    return pid.replace(/-/g, ' ');
  }

  function getFilteredEntries() {
    var nq = normStr(UI.q.trim());
    var out = entries.filter(function (e) {
      if (UI.sub !== 'all' && e.subject !== UI.sub) return false;
      if (UI.grade !== 'all' && (e.grade || []).indexOf(UI.grade) < 0) return false;
      if (UI.topic !== 'all') {
        var tk = e.topic && (e.topic.vi + '||' + e.topic.en);
        if (tk !== UI.topic) return false;
      }
      if (UI.difficulty !== 'all' && e.difficulty !== UI.difficulty) return false;
      if (UI.entryType !== 'all' && e.entryType !== UI.entryType) return false;
      if (UI.prereq !== 'all' && (e.prerequisites || []).indexOf(UI.prereq) < 0) return false;
      if (nq) {
        var blob = [
          e.id, e.title.vi, e.title.en, e.summary.vi, e.summary.en,
          e.topic.vi, e.topic.en, e.formula,
          e.recognitionClues.vi, e.recognitionClues.en,
          e.problemSolved.vi, e.problemSolved.en
        ].join(' ');
        if (normStr(blob).indexOf(nq) < 0) return false;
      }
      return true;
    });

    out.sort(function (a, b) {
      if (UI.sort === 'beginner-friendly') {
        var ord = { foundation: 0, intermediate: 1, advanced: 2 };
        if (ord[a.difficulty] !== ord[b.difficulty]) return ord[a.difficulty] - ord[b.difficulty];
        return (b.usefulScore || 0) - (a.usefulScore || 0);
      }
      if (UI.sort === 'recently-added') {
        return (b.addedOrder || 0) - (a.addedOrder || 0);
      }
      if (UI.sort === 'grade-10-first') {
        var a10 = (a.grade || []).indexOf('10') >= 0 ? 1 : 0;
        var b10 = (b.grade || []).indexOf('10') >= 0 ? 1 : 0;
        if (b10 !== a10) return b10 - a10;
      }
      // Default: Math first, then usefulScore descending
      var sw = { mathematics: 0, chemistry: 1, biology: 2 };
      if (sw[a.subject] !== sw[b.subject] && UI.sub === 'all' && !nq) return sw[a.subject] - sw[b.subject];
      return (b.usefulScore || 0) - (a.usefulScore || 0);
    });
    return out;
  }

  function renderCatalog(workspace) {
    var featuredIds = [
      'dot-from-sides',
      'quadratic-vertex-symmetry',
      'vector-decomposition-basis',
      'geom-distance-locus',
      'chem-electron-conservation',
      'bio-prob-rules'
    ];
    var featuredList = featuredIds.map(function (id) { return byId[id]; }).filter(Boolean);

    var opts = getDistinctOptions(entries);
    if (UI.topic !== 'all' && !opts.topics.some(function (t) { return t.key === UI.topic; })) UI.topic = 'all';
    if (UI.prereq !== 'all' && opts.prereqs.indexOf(UI.prereq) < 0) UI.prereq = 'all';

    var filtered = getFilteredEntries();
    var showFeatured = !hasActiveFilter();

    var html = '';
    if (showFeatured) {
      html += '<section id="vFeatured">' +
        '<div class="v-sec-head"><h2>' + L(TXT.featuredTitle) + '</h2><small>' + L(TXT.featuredSub) + '</small></div>' +
        '<div class="v-featured-grid">' + featuredList.map(cardHTML).join('') + '</div>' +
      '</section>';
    }

    // Toolbar
    html += '<section id="vToolbar" class="v-toolbar" aria-label="Search & Filter">' +
      '<div class="v-search-row">' +
        '<div class="v-search-wrap">' +
          '<input type="search" id="vSearch" value="' + (UI.q || '').replace(/"/g, '&quot;') + '" placeholder="' + L(TXT.searchPlaceholder) + '" aria-label="Search Vault">' +
          (UI.q ? '<button type="button" class="v-search-clear" id="vSearchClr" aria-label="Clear">×</button>' : '') +
        '</div>' +
        '<div class="v-chips">' +
          ['all', 'mathematics', 'chemistry', 'biology'].map(function (s) {
            var cnt = s === 'all' ? entries.length : entries.filter(function (x) { return x.subject === s; }).length;
            var cls = s === 'mathematics' ? 'v-sub-math' : (s === 'chemistry' ? 'v-sub-chem' : (s === 'biology' ? 'v-sub-bio' : ''));
            var lbl = s === 'all' ? L(TXT.allSubs) : L(Schema.ALLOWED_SUBJECTS[s]);
            return '<button type="button" class="v-chip ' + cls + '" data-sub="' + s + '" aria-pressed="' + (UI.sub === s) + '">' + lbl + ' (' + cnt + ')</button>';
          }).join('') +
        '</div>' +
      '</div>' +
      '<div class="v-filters-row">' +
        '<div class="v-fgrp"><label for="vfGrade">' + L(TXT.fGrade) + '</label><select id="vfGrade">' +
          '<option value="all">' + L(TXT.optAll) + '</option>' +
          ['7', '8', '9', '10', '11', '12'].map(function (g) {
            return '<option value="' + g + '"' + (UI.grade === g ? ' selected' : '') + '>' + L({ vi: 'Lớp ', en: 'Grade ' }) + g + '</option>';
          }).join('') +
        '</select></div>' +
        '<div class="v-fgrp"><label for="vfTopic">' + L(TXT.fTopic) + '</label><select id="vfTopic">' +
          '<option value="all">' + L(TXT.optAll) + '</option>' +
          opts.topics.map(function (t) {
            return '<option value="' + t.key.replace(/"/g, '&quot;') + '"' + (UI.topic === t.key ? ' selected' : '') + '>' + L(t.label) + '</option>';
          }).join('') +
        '</select></div>' +
        '<div class="v-fgrp"><label for="vfDiff">' + L(TXT.fDiff) + '</label><select id="vfDiff">' +
          '<option value="all">' + L(TXT.optAll) + '</option>' +
          Object.keys(Schema.DIFFICULTIES).map(function (d) {
            return '<option value="' + d + '"' + (UI.difficulty === d ? ' selected' : '') + '>' + L(Schema.DIFFICULTIES[d]) + '</option>';
          }).join('') +
        '</select></div>' +
        '<div class="v-fgrp"><label for="vfType">' + L(TXT.fType) + '</label><select id="vfType">' +
          '<option value="all">' + L(TXT.optAll) + '</option>' +
          Object.keys(Schema.ENTRY_TYPES).map(function (t) {
            return '<option value="' + t + '"' + (UI.entryType === t ? ' selected' : '') + '>' + L(Schema.ENTRY_TYPES[t]) + '</option>';
          }).join('') +
        '</select></div>' +
        '<div class="v-fgrp"><label for="vfPre">' + L(TXT.fPre) + '</label><select id="vfPre">' +
          '<option value="all">' + L(TXT.optAll) + '</option>' +
          opts.prereqs.map(function (p) {
            return '<option value="' + p + '"' + (UI.prereq === p ? ' selected' : '') + '>' + formatPrereqLabel(p) + '</option>';
          }).join('') +
        '</select></div>' +
        '<div class="v-fgrp"><label for="vfSort">' + L(TXT.fSort) + '</label><select id="vfSort">' +
          '<option value="most-useful"' + (UI.sort === 'most-useful' ? ' selected' : '') + '>' + L(TXT.sortUseful) + '</option>' +
          '<option value="beginner-friendly"' + (UI.sort === 'beginner-friendly' ? ' selected' : '') + '>' + L(TXT.sortBeginner) + '</option>' +
          '<option value="recently-added"' + (UI.sort === 'recently-added' ? ' selected' : '') + '>' + L(TXT.sortRecent) + '</option>' +
          '<option value="grade-10-first"' + (UI.sort === 'grade-10-first' ? ' selected' : '') + '>' + L(TXT.sortGrade10) + '</option>' +
        '</select></div>' +
      '</div>' +
      '<div class="v-filter-status">' +
        '<span>' + L({ vi: 'Đang hiển thị ', en: 'Showing ' }) + '<b>' + filtered.length + '</b> / ' + entries.length + ' ' + L({ vi: 'kỹ thuật đã kiểm chứng', en: 'verified techniques' }) + '</span>' +
        (hasActiveFilter() ? '<button type="button" class="v-btn-ghost" id="vResetFilters">' + L(TXT.clearFilters) + '</button>' : '') +
      '</div>' +
    '</section>';

    // Results Display: grouped by subject on default home, flat ranked grid when filtering
    if (!filtered.length) {
      html += '<div class="v-empty"><strong>' + L({ vi: 'Không tìm thấy kỹ thuật phù hợp với bộ lọc hiện tại.', en: 'No techniques match all active filters.' }) + '</strong><br><br>' +
        '<button type="button" class="v-btn-pri" id="vEmptyReset">' + L(TXT.clearFilters) + '</button></div>';
    } else if (hasActiveFilter()) {
      html += '<div class="v-card-grid" id="vList">' + filtered.map(cardHTML).join('') + '</div>';
    } else {
      var groups = [
        {
          sub: 'mathematics',
          title: { vi: 'TOÁN HỌC — MẠCH CHỦ ĐẠO (40 kỹ thuật)', en: 'MATHEMATICS — PRIMARY COLLECTION (40 techniques)' },
          note: { vi: 'Vector, Đại số bậc hai, Hình học & Tọa độ, Xác suất – Thống kê và Phần trăm', en: 'Vectors, Quadratics, Geometry & Coordinates, Probability/Stats & Scaling' },
          items: filtered.filter(function (x) { return x.subject === 'mathematics'; })
        },
        {
          sub: 'chemistry',
          title: { vi: 'HÓA HỌC — PHẢN ỨNG & BẢO TOÀN (13 kỹ thuật)', en: 'CHEMISTRY — REACTIONS & CONSERVATION (13 techniques)' },
          note: { vi: 'Tỉ lượng, Chất hết – dư, Bảo toàn khối lượng/nguyên tố/electron/điện tích, Dung dịch & Khí', en: 'Stoichiometry, Limiting Reactants, Mass/Atom/Redox/Charge Conservation, Solutions & Gases' },
          items: filtered.filter(function (x) { return x.subject === 'chemistry'; })
        },
        {
          sub: 'biology',
          title: { vi: 'SINH HỌC — DI TRUYỀN, TẾ BÀO & SINH THÁI (11 kỹ thuật)', en: 'BIOLOGY — GENETICS, CELLULAR & ECOLOGY (11 techniques)' },
          note: { vi: 'Quy luật Mendel & Liên kết, Phả hệ, Nguyên phân – Giảm phân, ADN/mARN/Prôtêin & Quần thể', en: 'Genetics, Pedigrees, Mitosis/Meiosis, DNA/Translation & Ecology' },
          items: filtered.filter(function (x) { return x.subject === 'biology'; })
        }
      ];

      groups.forEach(function (grp) {
        html += '<section class="v-sub-section ' + subClass(grp.sub) + '" id="vSec-' + grp.sub + '">' +
          '<div class="v-sub-banner">' +
            '<div class="v-sub-title"><h3>' + L(grp.title) + '</h3><span class="v-sub-badge">' + grp.items.length + '</span></div>' +
            '<small style="color:var(--u-mute)">' + L(grp.note) + '</small>' +
          '</div>' +
          '<div class="v-card-grid">' + grp.items.map(cardHTML).join('') + '</div>' +
        '</section>';
      });
    }

    workspace.innerHTML = html;

    // Bind events cleanly
    var searchInp = workspace.querySelector('#vSearch');
    if (searchInp) {
      searchInp.addEventListener('input', function () {
        UI.q = searchInp.value;
        var pos = searchInp.selectionStart;
        renderCatalog(workspace);
        var nextInp = workspace.querySelector('#vSearch');
        if (nextInp) {
          nextInp.focus();
          try { nextInp.setSelectionRange(pos, pos); } catch (e) {}
        }
      });
    }
    var searchClr = workspace.querySelector('#vSearchClr');
    if (searchClr) {
      searchClr.addEventListener('click', function () {
        UI.q = '';
        renderCatalog(workspace);
      });
    }

    workspace.querySelectorAll('[data-sub]').forEach(function (b) {
      b.addEventListener('click', function () {
        UI.sub = b.getAttribute('data-sub');
        UI.topic = 'all';
        renderCatalog(workspace);
      });
    });

    var bindSel = function (id, key) {
      var s = workspace.querySelector('#' + id);
      if (s) s.addEventListener('change', function () { UI[key] = s.value; renderCatalog(workspace); });
    };
    bindSel('vfGrade', 'grade');
    bindSel('vfTopic', 'topic');
    bindSel('vfDiff', 'difficulty');
    bindSel('vfType', 'entryType');
    bindSel('vfPre', 'prereq');
    bindSel('vfSort', 'sort');

    ['vResetFilters', 'vEmptyReset'].forEach(function (bid) {
      var btn = workspace.querySelector('#' + bid);
      if (btn) {
        btn.addEventListener('click', function () {
          UI.sub = 'all'; UI.grade = 'all'; UI.topic = 'all';
          UI.difficulty = 'all'; UI.entryType = 'all'; UI.prereq = 'all';
          UI.sort = 'most-useful'; UI.q = '';
          renderCatalog(workspace);
        });
      }
    });

    workspace.querySelectorAll('[data-eid]').forEach(function (card) {
      card.addEventListener('click', function () {
        openEntry(card.getAttribute('data-eid'));
      });
    });

    typeset(workspace);
  }

  function renderSaved(workspace) {
    var c = Store.getCounts();
    var recIds = Store.getRecent();
    var filterMode = UI.savedFilter || 'all';

    var list = entries.filter(function (e) {
      var bm = Store.isBookmarked(e.id);
      var st = Store.getStatus(e.id);
      var nt = Store.getNote(e.id).trim();
      var rec = recIds.indexOf(e.id) >= 0;
      if (filterMode === 'bookmarks') return bm;
      if (filterMode === 'understood') return st === 'understood';
      if (filterMode === 'review') return st === 'review';
      if (filterMode === 'notes') return Boolean(nt);
      if (filterMode === 'recent') return rec;
      return bm || st || nt || rec;
    });

    if (filterMode === 'recent') {
      list.sort(function (a, b) { return recIds.indexOf(a.id) - recIds.indexOf(b.id); });
    }

    var html = '<div class="v-finder-box">' +
      '<div class="v-sec-head" style="margin:0"><h2>' + L({ vi: 'Kho học tập cá nhân của bạn', en: 'Your Saved Vault & Progress' }) + '</h2>' +
        '<span class="v-pill">' + c.practiceSolved + ' ' + L({ vi: 'câu luyện tập đã giải', en: 'practice questions solved' }) + '</span>' +
      '</div>' +
      '<div class="v-chips">' +
        [
          ['all', { vi: 'Tất cả hoạt động', en: 'All Activity' }],
          ['bookmarks', { vi: 'Đã lưu (' + c.bookmarks + ')', en: 'Bookmarked (' + c.bookmarks + ')' }],
          ['understood', { vi: 'Đã hiểu (' + c.understood + ')', en: 'Understood (' + c.understood + ')' }],
          ['review', { vi: 'Cần ôn lại (' + c.review + ')', en: 'Needs Revision (' + c.review + ')' }],
          ['notes', { vi: 'Có ghi chú (' + c.noted + ')', en: 'With Notes (' + c.noted + ')' }],
          ['recent', { vi: 'Mở gần đây (' + recIds.length + ')', en: 'Recently Viewed (' + recIds.length + ')' }]
        ].map(function (p) {
          return '<button type="button" class="v-chip" data-sf="' + p[0] + '" aria-pressed="' + (filterMode === p[0]) + '">' + L(p[1]) + '</button>';
        }).join('') +
      '</div>' +
    '</div>';

    if (!list.length) {
      html += '<div class="v-empty">' + L({
        vi: 'Chưa có mục nào trong danh sách này. Hãy mở bất kỳ công thức nào và bấm "☆ Lưu công thức", "✓ Đã hiểu", hoặc viết ghi chú riêng!',
        en: 'Nothing saved under this view yet. Open any technique and toggle Bookmark, Understood, Needs Revision, or write your own study note.'
      }) + '</div>';
    } else {
      html += '<div class="v-card-grid">' + list.map(cardHTML).join('') + '</div>';
    }

    workspace.innerHTML = html;
    workspace.querySelectorAll('[data-sf]').forEach(function (b) {
      b.addEventListener('click', function () {
        UI.savedFilter = b.getAttribute('data-sf');
        renderSaved(workspace);
      });
    });
    workspace.querySelectorAll('[data-eid]').forEach(function (card) {
      card.addEventListener('click', function () {
        openEntry(card.getAttribute('data-eid'));
      });
    });
    typeset(workspace);
  }

  function renderDetail(workspace, e) {
    if (!e) {
      UI.activeId = '';
      renderApp();
      return;
    }
    Store.recordView(e.id);

    var subMeta = Schema.ALLOWED_SUBJECTS[e.subject] || {};
    var typeMeta = Schema.ENTRY_TYPES[e.entryType] || {};
    var diffMeta = Schema.DIFFICULTIES[e.difficulty] || {};
    var bm = Store.isBookmarked(e.id);
    var st = Store.getStatus(e.id);
    var note = Store.getNote(e.id);

    var prereqHtml = (e.prerequisites || []).map(function (pid) {
      if (byId[pid]) {
        return '<button type="button" class="v-pill" style="cursor:pointer;border-color:var(--c);color:var(--c)" data-open-id="' + pid + '">↗ ' + L(byId[pid].title) + '</button>';
      }
      return '<span class="v-pill">' + formatPrereqLabel(pid) + '</span>';
    }).join('');

    var formulaHtml = (e.formulas || []).map(function (tex) {
      return '<div>\\[' + tex + '\\]</div>';
    }).join('');

    var diagHtml = Diagrams ? Diagrams.renderDiagramHTML(e.id) : '';

    var relHtml = (e.relatedEntryIds || []).map(function (rid) { return byId[rid]; }).filter(Boolean).map(cardHTML).join('');

    var simLinks = (e.relatedSimulationIds || []).map(function (sid) { return simById[sid]; }).filter(Boolean);
    var simHtml = simLinks.length ? ('<section class="v-sec"><h3>⚡ ' + L(TXT.secSims) + '</h3><div class="v-chips">' +
      simLinks.map(function (s) {
        return '<a class="v-act-btn" href="mo-phong.html#id=' + s.id + '">' + L(s.title) + ' →</a>';
      }).join('') + '</div></section>') : '';

    var statusTag = e.translationStatus === 'complete'
      ? L({ vi: 'Song ngữ 100%', en: '100% Bilingual' })
      : L({ vi: 'Đang bổ sung dịch', en: 'Partial translation' });
    var verifTag = e.verificationStatus === 'verified'
      ? L({ vi: 'Đã kiểm chứng toán/khoa học', en: 'Verified' })
      : L({ vi: 'Cần rà soát', en: 'Needs Review' });

    var html =
      '<div class="' + subClass(e.subject) + '">' +
        '<div class="v-detail-bar">' +
          '<button type="button" class="v-act-btn" id="vBackBtn">' + L(TXT.back) + '</button>' +
          '<div class="v-detail-actions">' +
            '<button type="button" class="v-act-btn" id="vBmBtn" aria-pressed="' + bm + '">' + L(bm ? TXT.bookmarkOn : TXT.bookmarkOff) + '</button>' +
            '<button type="button" class="v-act-btn ok" id="vDoneBtn" aria-pressed="' + (st === 'understood') + '">' + L(TXT.statusDone) + '</button>' +
            '<button type="button" class="v-act-btn rev" id="vRevBtn" aria-pressed="' + (st === 'review') + '">' + L(TXT.statusRev) + '</button>' +
          '</div>' +
        '</div>' +

        '<div class="v-det-hero">' +
          '<div class="v-meta-pills">' +
            '<span class="v-pill v-pill-sub">' + L(subMeta) + '</span>' +
            '<span class="v-pill">' + L(e.topic) + '</span>' +
            '<span class="v-pill v-pill-grade">' + L({ vi: 'Lớp ', en: 'Grade ' }) + (e.grade || []).join(', ') + '</span>' +
            '<span class="v-pill">' + L(diffMeta) + '</span>' +
            '<span class="v-pill">' + L(typeMeta) + '</span>' +
            '<span class="v-pill">~' + (e.estimatedMinutes || 6) + ' ' + L({ vi: 'phút', en: 'min' }) + '</span>' +
          '</div>' +
          '<h2>' + (Lang && Lang.mode === 'bi'
            ? (e.title.en + '<span class="bi-vi">' + e.title.vi + '</span>')
            : L(e.title)) + '</h2>' +
          '<p class="v-det-summary">' + L(e.summary, true) + '</p>' +
          (prereqHtml ? '<div class="v-meta-pills" style="margin-top:10px"><span style="font:600 11px/1 var(--u-mono);color:var(--u-mute)">' + L({ vi: 'Kiến thức nền:', en: 'Prerequisites:' }) + '</span>' + prereqHtml + '</div>' : '') +
          (formulaHtml ? '<div class="v-formula-stage">' + formulaHtml + '</div>' : '') +
        '</div>' +

        '<div class="v-det-layout">' +
          (diagHtml ? ('<div>' + diagHtml + '</div>') : '') +

          '<div class="v-det-two">' +
            '<section class="v-sec"><h3>1. ' + L(TXT.secSolved) + '</h3><div class="v-prose">' + L(e.problemSolved, true) + '</div></section>' +
            '<section class="v-sec v-sec-clue"><h3>2. ' + L(TXT.secClues) + '</h3><div class="v-prose">' + L(e.recognitionClues, true) + '</div></section>' +
          '</div>' +

          '<section class="v-sec v-sec-cond"><h3>3. ⚠ ' + L(TXT.secCond) + '</h3><div class="v-prose">' + L(e.conditions, true) + '</div></section>' +

          '<div class="v-det-two">' +
            '<section class="v-sec"><h3>4. ' + L(TXT.secIntuition) + '</h3><div class="v-prose">' + L(e.intuition, true) + '</div></section>' +
            '<section class="v-sec"><h3>5. ' + L(TXT.secDeriv) + '</h3><div class="v-prose">' + L(e.derivation, true) + '</div></section>' +
          '</div>' +

          '<section class="v-sec v-sec-ex">' +
            '<h3>6. ✓ ' + L(TXT.secEx) + '</h3>' +
            '<div class="v-ex-step"><span class="v-ex-lbl">' + L({ vi: 'Đề bài', en: 'Problem Statement' }) + '</span><div class="v-prose">' + L(e.workedExample.problem, true) + '</div></div>' +
            '<div class="v-ex-step"><span class="v-ex-lbl">' + L({ vi: 'Dữ kiện & Nhận diện', en: 'Given Data & Recognition' }) + '</span><div class="v-prose">' + L(e.workedExample.given, true) + '</div></div>' +
            '<div class="v-ex-step"><span class="v-ex-lbl">' + L({ vi: 'Lời giải từng bước', en: 'Step-by-Step Solution' }) + '</span><div class="v-prose">' + L(e.workedExample.solution, true) + '</div></div>' +
            '<div class="v-ex-step" style="border-color:rgba(74,222,128,.35)"><span class="v-ex-lbl" style="color:#86efac">' + L({ vi: 'Kiểm chứng độc lập', en: 'Independent Verification' }) + '</span><div class="v-prose">' + L(e.workedExample.verification, true) + '</div></div>' +
          '</section>' +

          '<div class="v-det-two">' +
            '<section class="v-sec v-sec-warn"><h3>7. ✕ ' + L(TXT.secNot) + '</h3><div class="v-prose">' + L(e.whenNotToUse, true) + '</div></section>' +
            '<section class="v-sec v-sec-warn"><h3>8. ! ' + L(TXT.secTraps) + '</h3><div class="v-prose">' + L(e.commonMistakes, true) + '</div></section>' +
          '</div>' +

          '<section class="v-sec" id="vPracticeBox"></section>' +

          '<section class="v-sec">' +
            '<h3>✎ ' + L(TXT.secNotes) + '</h3>' +
            '<textarea class="v-note-area" id="vNoteInp" placeholder="' + L({ vi: 'Ghi lại công thức nhớ nhanh hoặc bẫy bạn vừa gặp...', en: 'Write your personal reminder, edge case, or trick...' }) + '">' + (note || '').replace(/</g, '&lt;') + '</textarea>' +
          '</section>' +

          (relHtml ? '<section class="v-sec"><h3>⇄ ' + L(TXT.secRel) + '</h3><div class="v-featured-grid" style="margin-top:10px">' + relHtml + '</div></section>' : '') +
          simHtml +

          '<section class="v-sec">' +
            '<h3>ⓘ ' + L(TXT.secSrc) + '</h3>' +
            '<div class="v-meta-pills">' +
              '<span class="v-pill v-tag-done">' + verifTag + '</span>' +
              '<span class="v-pill v-pill-sub">' + statusTag + '</span>' +
              (e.sources || []).map(function (s) { return '<span class="v-pill">' + L(s.label) + '</span>'; }).join('') +
            '</div>' +
          '</section>' +
        '</div>' +
      '</div>';

    workspace.innerHTML = html;

    var pracBox = workspace.querySelector('#vPracticeBox');
    if (Practice && pracBox) {
      Practice.renderPracticeSection(e, pracBox, function () {
        renderHero();
      });
    }

    workspace.querySelector('#vBackBtn').addEventListener('click', function () {
      UI.activeId = '';
      root.location.hash = UI.tab === 'catalog' ? '' : ('#tab=' + UI.tab);
      renderApp();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    workspace.querySelector('#vBmBtn').addEventListener('click', function () {
      var now = Store.toggleBookmark(e.id);
      var btn = workspace.querySelector('#vBmBtn');
      btn.setAttribute('aria-pressed', String(now));
      btn.textContent = L(now ? TXT.bookmarkOn : TXT.bookmarkOff);
      renderHero();
    });

    workspace.querySelector('#vDoneBtn').addEventListener('click', function () {
      var cur = Store.setStatus(e.id, 'understood');
      workspace.querySelector('#vDoneBtn').setAttribute('aria-pressed', String(cur === 'understood'));
      workspace.querySelector('#vRevBtn').setAttribute('aria-pressed', String(cur === 'review'));
    });

    workspace.querySelector('#vRevBtn').addEventListener('click', function () {
      var cur = Store.setStatus(e.id, 'review');
      workspace.querySelector('#vRevBtn').setAttribute('aria-pressed', String(cur === 'review'));
      workspace.querySelector('#vDoneBtn').setAttribute('aria-pressed', String(cur === 'understood'));
    });

    var noteInp = workspace.querySelector('#vNoteInp');
    noteInp.addEventListener('input', function () {
      Store.setNote(e.id, noteInp.value);
    });

    workspace.querySelectorAll('[data-open-id]').forEach(function (b) {
      b.addEventListener('click', function () { openEntry(b.getAttribute('data-open-id')); });
    });
    workspace.querySelectorAll('[data-eid]').forEach(function (card) {
      card.addEventListener('click', function () { openEntry(card.getAttribute('data-eid')); });
    });

    typeset(workspace);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openEntry(id) {
    if (!byId[id]) return;
    UI.activeId = id;
    root.location.hash = '#v=' + encodeURIComponent(id);
    renderApp();
  }

  function renderApp() {
    syncTopNav();
    renderHero();
    var ws = document.getElementById('vWorkspace');
    if (!ws) return;

    if (UI.activeId && byId[UI.activeId]) {
      renderDetail(ws, byId[UI.activeId]);
      return;
    }
    if (UI.tab === 'finder' && Finder) {
      Finder.renderFinder(entries, ws, openEntry);
      return;
    }
    if (UI.tab === 'saved') {
      renderSaved(ws);
      return;
    }
    renderCatalog(ws);
  }

  function parseHash() {
    var h = (root.location.hash || '').trim();
    var vm = /^#v=([A-Za-z0-9_-]+)/.exec(h);
    if (vm && byId[vm[1]]) {
      UI.activeId = vm[1];
      renderApp();
      return;
    }
    var tm = /^#tab=(catalog|finder|saved)/.exec(h);
    if (tm) {
      UI.activeId = '';
      UI.tab = tm[1];
      renderApp();
      return;
    }
    UI.activeId = '';
    renderApp();
  }

  root.VaultApp = { typeset: typeset, openEntry: openEntry, renderApp: renderApp };

  root.addEventListener('hashchange', parseHash);
  document.addEventListener('click', function (ev) {
    var lb = ev.target && ev.target.closest && ev.target.closest('.u-lang button');
    if (lb && Lang && Lang.set) Lang.set(lb.getAttribute('data-l'));
  });
  if (Lang && Lang.onChange) {
    Lang.onChange(function () { renderApp(); });
  }
  root.addEventListener('load', function () {
    var ws = document.getElementById('vWorkspace');
    if (ws) typeset(ws);
  });

  parseHash();
})();
