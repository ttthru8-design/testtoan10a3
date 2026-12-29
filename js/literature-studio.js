/**
 * HELIORA — GRADE 10 LITERATURE STUDIO UI & PERSISTENT DRAFT ENGINE
 * Handles:
 *  1. Conflict-safe DraftStore (autosave, active session recovery, beforeunload flush & warning, Draft vs Submission separation).
 *  2. Focused Editorial Writing Workspace (zero remount, zero layout shift, Zen Fullscreen, Typography controls, IME-safe).
 *  3. Interactive 15-category Sentence Diff & Accept/Reject Fixer (never overwrites automatically).
 *  4. Vocabulary Universe Drawer (search, 9 categories, favorites, repetition synonym suggester, contextual exercises).
 *  5. Custom Exam Configurator & 11-Skill Writing Learning Mode.
 *  6. Structured 8-part AI Rubric Evaluation Report with confidence & teacher-review clarity.
 */
(function (global) {
  "use strict";

  var DRAFT_PREFIX = "heliora_lit_draft_v3_";
  var ACTIVE_SESSION_KEY = "heliora_lit_active_session_v3";
  var CUSTOM_EXAMS_KEY = "heliora_lit_custom_exams_v3";
  var VOCAB_FAVS_KEY = "heliora_lit_vocab_favs_v3";
  var EVAL_PREFIX = "heliora_lit_eval_v3_";
  var LEARN_DRAFT_PREFIX = "heliora_lit_learn_v3_";

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function safeParseJson(raw, fallback) {
    try {
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function formatTimeClock(ts) {
    if (!ts) return "";
    var d = new Date(ts);
    var hh = String(d.getHours()).padStart(2, "0");
    var mm = String(d.getMinutes()).padStart(2, "0");
    var ss = String(d.getSeconds()).padStart(2, "0");
    return hh + ":" + mm + ":" + ss;
  }

  function getUserKey() {
    try {
      if (global.CloudAuth && typeof global.CloudAuth.getUser === "function") {
        var u = global.CloudAuth.getUser();
        if (u && (u.id || u.email)) return String(u.id || u.email);
      }
    } catch (_) {}
    var prof = safeParseJson(localStorage.getItem("omr_student_profile"), null);
    if (prof && prof.name) return "local_" + prof.name.trim().toLowerCase().replace(/\s+/g, "_");
    return "guest";
  }

  // ==================== 1. CONFLICT-SAFE DRAFT STORE ====================

  var pendingTimer = null;
  var pendingWrite = null;
  var dirtyFlag = false;
  var inMemoryDrafts = {};

  function draftKeyFor(examCode, userKey) {
    return DRAFT_PREFIX + (userKey || getUserKey()) + "_" + String(examCode);
  }

  var DraftStore = {
    getUserKey: getUserKey,

    loadDraft: function (examCode) {
      if (!examCode) return null;
      var k = draftKeyFor(examCode);
      var mem = inMemoryDrafts[k] || null;
      var disk = safeParseJson(localStorage.getItem(k), null);
      if (!disk && getUserKey() !== "guest") {
        // Fallback check guest draft if signed in mid-way
        disk = safeParseJson(localStorage.getItem(draftKeyFor(examCode, "guest")), null);
      }
      var data = (mem && (!disk || (Number(mem.updatedAt) || 0) >= (Number(disk.updatedAt) || 0))) ? mem : disk;
      if (!data) return null;
      var normalized = {
        version: 3,
        examCode: String(examCode),
        userKey: data.userKey || getUserKey(),
        updatedAt: Number(data.updatedAt) || 0,
        readingAnswers: data.readingAnswers || {},
        writingAnswers: data.writingAnswers || {},
        notes: typeof data.notes === "string" ? data.notes : "",
        rejectedFixIds: Array.isArray(data.rejectedFixIds) ? data.rejectedFixIds : [],
        acceptedFixLog: Array.isArray(data.acceptedFixLog) ? data.acceptedFixLog : [],
        fontStyle: data.fontStyle === "sans" ? "sans" : "serif",
        fontSizePx: Number(data.fontSizePx) || 17
      };
      inMemoryDrafts[k] = normalized;
      return normalized;
    },

    saveDraft: function (examCode, patch, immediate) {
      if (!examCode) return null;
      var k = draftKeyFor(examCode);
      var existing = this.loadDraft(examCode) || {
        version: 3,
        examCode: String(examCode),
        userKey: getUserKey(),
        updatedAt: 0,
        readingAnswers: {},
        writingAnswers: {},
        notes: "",
        rejectedFixIds: [],
        acceptedFixLog: [],
        fontStyle: "serif",
        fontSizePx: 17
      };

      // Conflict guard: never overwrite newer local timestamp with explicitly older stamped payload
      if (patch && patch.updatedAt && existing.updatedAt && patch.updatedAt < existing.updatedAt) {
        return existing;
      }

      var merged = {
        version: 3,
        examCode: String(examCode),
        userKey: getUserKey(),
        updatedAt: Date.now(),
        readingAnswers: Object.assign({}, existing.readingAnswers, (patch && patch.readingAnswers) || {}),
        writingAnswers: Object.assign({}, existing.writingAnswers, (patch && patch.writingAnswers) || {}),
        notes: patch && typeof patch.notes === "string" ? patch.notes : existing.notes,
        rejectedFixIds: patch && Array.isArray(patch.rejectedFixIds) ? patch.rejectedFixIds : existing.rejectedFixIds,
        acceptedFixLog: patch && Array.isArray(patch.acceptedFixLog) ? patch.acceptedFixLog : existing.acceptedFixLog,
        fontStyle: patch && patch.fontStyle ? patch.fontStyle : existing.fontStyle,
        fontSizePx: patch && patch.fontSizePx ? patch.fontSizePx : existing.fontSizePx
      };
      inMemoryDrafts[k] = merged;

      var writeTask = function () {
        try {
          localStorage.setItem(k, JSON.stringify(inMemoryDrafts[k] || merged));
          dirtyFlag = false;
          updateSavePillUi(false, merged.updatedAt);
        } catch (e) {
          console.warn("DraftStore save warning:", e);
        }
      };

      if (immediate) {
        if (pendingTimer) {
          clearTimeout(pendingTimer);
          pendingTimer = null;
        }
        pendingWrite = null;
        writeTask();
      } else {
        dirtyFlag = true;
        pendingWrite = writeTask;
        updateSavePillUi(true, null);
        if (pendingTimer) clearTimeout(pendingTimer);
        pendingTimer = setTimeout(function () {
          pendingTimer = null;
          if (pendingWrite) {
            var fn = pendingWrite;
            pendingWrite = null;
            fn();
          }
        }, 420);
      }
      return merged;
    },

    clearDraft: function (examCode) {
      if (!examCode) return;
      if (pendingTimer) { clearTimeout(pendingTimer); pendingTimer = null; }
      pendingWrite = null;
      dirtyFlag = false;
      delete inMemoryDrafts[draftKeyFor(examCode)];
      delete inMemoryDrafts[draftKeyFor(examCode, "guest")];
      localStorage.removeItem(draftKeyFor(examCode));
      localStorage.removeItem(draftKeyFor(examCode, "guest"));
    },

    flushNow: function () {
      if (pendingTimer) { clearTimeout(pendingTimer); pendingTimer = null; }
      if (pendingWrite) {
        var fn = pendingWrite;
        pendingWrite = null;
        fn();
      }
    },

    hasUnsavedChanges: function () {
      return dirtyFlag || !!pendingWrite;
    },

    setActiveSession: function (sessionObj) {
      try {
        localStorage.setItem(ACTIVE_SESSION_KEY, JSON.stringify(Object.assign({ updatedAt: Date.now() }, sessionObj)));
      } catch (_) {}
    },

    getActiveSession: function () {
      var s = safeParseJson(localStorage.getItem(ACTIVE_SESSION_KEY), null);
      if (!s || !s.examCode) return null;
      return s;
    },

    clearActiveSession: function () {
      localStorage.removeItem(ACTIVE_SESSION_KEY);
    },

    getCustomExams: function () {
      var arr = safeParseJson(localStorage.getItem(CUSTOM_EXAMS_KEY), []);
      return Array.isArray(arr) ? arr : [];
    },

    saveCustomExam: function (examObj) {
      var list = this.getCustomExams().filter(function (x) { return x && x.code !== examObj.code; });
      list.unshift(examObj);
      if (list.length > 20) list = list.slice(0, 20);
      try {
        localStorage.setItem(CUSTOM_EXAMS_KEY, JSON.stringify(list));
      } catch (_) {}
      return examObj;
    },

    saveLastEvaluation: function (examCode, report) {
      try {
        localStorage.setItem(EVAL_PREFIX + String(examCode), JSON.stringify({ savedAt: Date.now(), report: report }));
      } catch (_) {}
    },

    getLastEvaluation: function (examCode) {
      var obj = safeParseJson(localStorage.getItem(EVAL_PREFIX + String(examCode)), null);
      return obj ? obj.report : null;
    },

    listSavedDraftCodes: function () {
      var result = {};
      var prefix = DRAFT_PREFIX + getUserKey() + "_";
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (k && k.indexOf(prefix) === 0) {
          var code = k.slice(prefix.length);
          var d = this.loadDraft(code);
          if (d) {
            var wc = 0;
            Object.keys(d.writingAnswers || {}).forEach(function (wk) {
              wc += global.LiteratureGrader ? global.LiteratureGrader.countWords(d.writingAnswers[wk]) : 0;
            });
            Object.keys(d.readingAnswers || {}).forEach(function (rk) {
              wc += global.LiteratureGrader ? global.LiteratureGrader.countWords(d.readingAnswers[rk]) : 0;
            });
            if (wc > 0) result[code] = { wordCount: wc, updatedAt: d.updatedAt };
          }
        }
      }
      return result;
    }
  };

  function updateSavePillUi(isDirty, savedTs) {
    var pill = document.getElementById("litWsSavePill");
    if (!pill) return;
    if (isDirty) {
      pill.classList.add("is-dirty");
      pill.innerHTML = '<span class="lit-save-dot"></span><span>Đang soạn — chuẩn bị lưu nháp...</span>';
    } else {
      pill.classList.remove("is-dirty");
      pill.innerHTML = '<span class="lit-save-dot"></span><span>Đã lưu nháp' + (savedTs ? " lúc " + formatTimeClock(savedTs) : "") + "</span>";
    }
  }

  function findExamByCode(code) {
    var c = String(code || "");
    var bank = Array.isArray(global.LITERATURE_EXAM_DATA) ? global.LITERATURE_EXAM_DATA : [];
    for (var i = 0; i < bank.length; i++) {
      if (String(bank[i].code) === c) return bank[i];
    }
    var custom = DraftStore.getCustomExams();
    for (var j = 0; j < custom.length; j++) {
      if (String(custom[j].code) === c) return custom[j];
    }
    return null;
  }

  // Always flush pending edits before tab hide or unload
  window.addEventListener("pagehide", function () { DraftStore.flushNow(); });
  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "hidden") DraftStore.flushNow();
  });

  // ==================== 2. WORKSPACE STATE & PERSISTENT EDITOR ====================

  var wsState = {
    mountedExamCode: null,
    mountEpoch: 0,
    examModel: null,
    callbacks: {},
    isComposing: false,
    leftTab: "prompt",       // prompt | vocab | approaches | rubric | notes | fixer
    rightSection: "auto",    // reading | paragraph | essay
    mobileView: "editor",    // prompt | editor
    undoStack: [],           // For reverting accepted sentence fixes
    vocabGroup: "all",
    vocabQuery: "",
    vocabOnlyFavs: false,
    fixerCatFilter: "all",
    activeFixTaskKey: null,
    currentEvaluation: null
  };

  function getVocabFavs() {
    var arr = safeParseJson(localStorage.getItem(VOCAB_FAVS_KEY), []);
    return new Set(Array.isArray(arr) ? arr : []);
  }

  function toggleVocabFav(entryId) {
    var s = getVocabFavs();
    if (s.has(entryId)) s.delete(entryId);
    else s.add(entryId);
    localStorage.setItem(VOCAB_FAVS_KEY, JSON.stringify(Array.from(s)));
  }

  function getRightPaneTargetKey() {
    if (!wsState.examModel) return "part1";
    var tasks = wsState.examModel.tasks || [];
    if (wsState.rightSection && wsState.rightSection !== "reading") {
      for (var i = 0; i < tasks.length; i++) {
        if (tasks[i].key === wsState.rightSection) return tasks[i].key;
      }
    }
    return tasks[0] ? tasks[0].key : "reading";
  }

  function refreshAllCountersAndStatus() {
    if (!wsState.examModel || !global.LiteratureGrader) return;
    var model = wsState.examModel;
    var totalWords = 0;

    if (model.reading && Array.isArray(model.reading.questions)) {
      model.reading.questions.forEach(function (q) {
        var el = document.getElementById("litReadInput_" + q.id);
        if (el) {
          var wc = global.LiteratureGrader.countWords(el.value);
          totalWords += wc;
          var badge = document.getElementById("litReadWc_" + q.id);
          if (badge) badge.textContent = wc + " chữ";
        }
      });
    }

    (model.tasks || []).forEach(function (tk) {
      var el = document.getElementById("litWriteInput_" + tk.key);
      if (el) {
        var wc = global.LiteratureGrader.countWords(el.value);
        var pc = global.LiteratureGrader.splitParagraphs(el.value).length;
        totalWords += wc;
        var badge = document.getElementById("litWriteWc_" + tk.key);
        if (badge) {
          var statusNote = tk.kind === "paragraph" && pc > 1
            ? " • Cảnh báo: nên viết 1 đoạn (" + pc + " đoạn)"
            : (tk.kind === "essay" ? " • " + pc + " đoạn" : "");
          badge.textContent = wc + " / ~" + tk.targetWords + " chữ" + statusNote;
        }
      }
    });

    var topWc = document.getElementById("litWsTotalWords");
    if (topWc) topWc.textContent = totalWords + " chữ";
  }

  function readCurrentDraftFromDom() {
    var model = wsState.examModel;
    if (!model) return { readingAnswers: {}, writingAnswers: {}, notes: "" };
    var readingAnswers = {};
    var writingAnswers = {};

    if (model.reading && Array.isArray(model.reading.questions)) {
      model.reading.questions.forEach(function (q) {
        var el = document.getElementById("litReadInput_" + q.id);
        if (el) readingAnswers[q.id] = el.value;
      });
    }
    (model.tasks || []).forEach(function (tk) {
      var el = document.getElementById("litWriteInput_" + tk.key);
      if (el) writingAnswers[tk.key] = el.value;
    });
    var notesEl = document.getElementById("litNotesInput");
    return {
      readingAnswers: readingAnswers,
      writingAnswers: writingAnswers,
      notes: notesEl ? notesEl.value : ""
    };
  }

  function applyTypographySettings(fontStyle, fontSizePx) {
    var host = document.getElementById("literatureStudioHost");
    if (!host) return;
    host.style.setProperty("--lit-editor-font-size", fontSizePx + "px");
    var areas = host.querySelectorAll(".lit-textarea[data-lit-writing]");
    for (var i = 0; i < areas.length; i++) {
      if (fontStyle === "sans") areas[i].classList.add("is-sans");
      else areas[i].classList.remove("is-sans");
    }
    var fontBtn = document.getElementById("litToggleFontBtn");
    if (fontBtn) fontBtn.textContent = fontStyle === "sans" ? "Font: Sans" : "Font: Serif";
    var sizeLabel = document.getElementById("litFontSizeLabel");
    if (sizeLabel) sizeLabel.textContent = fontSizePx + "px";
  }

  function setLeftTab(tabName) {
    wsState.leftTab = tabName;
    var host = document.getElementById("literatureStudioHost");
    if (!host) return;

    var tabBtns = host.querySelectorAll("[data-lit-lefttab]");
    for (var i = 0; i < tabBtns.length; i++) {
      tabBtns[i].classList.toggle("is-active", tabBtns[i].getAttribute("data-lit-lefttab") === tabName);
    }
    var panes = host.querySelectorAll("[data-lit-leftpane]");
    for (var j = 0; j < panes.length; j++) {
      panes[j].classList.toggle("lit-hidden", panes[j].getAttribute("data-lit-leftpane") !== tabName);
    }

    // Dynamic lightweight updates inside side panes ONLY (never touches right editor!)
    if (tabName === "vocab") renderVocabPane();
    else if (tabName === "fixer") renderFixerPane();
  }

  function setRightSection(secKey) {
    wsState.rightSection = secKey;
    var host = document.getElementById("literatureStudioHost");
    if (!host) return;
    var btns = host.querySelectorAll("[data-lit-righttab]");
    for (var i = 0; i < btns.length; i++) {
      btns[i].classList.toggle("is-active", btns[i].getAttribute("data-lit-righttab") === secKey);
    }
    var panes = host.querySelectorAll("[data-lit-rightpane]");
    for (var j = 0; j < panes.length; j++) {
      panes[j].classList.toggle("lit-hidden", panes[j].getAttribute("data-lit-rightpane") !== secKey);
    }
  }

  function setMobileView(view) {
    wsState.mobileView = view;
    var body = document.getElementById("litWsBody");
    if (body) body.setAttribute("data-mobile-view", view);
    var host = document.getElementById("literatureStudioHost");
    if (!host) return;
    var btns = host.querySelectorAll("[data-lit-mobview]");
    for (var i = 0; i < btns.length; i++) {
      btns[i].classList.toggle("is-active", btns[i].getAttribute("data-lit-mobview") === view);
    }
  }

  // ==================== 3. SIDE TOOL RENDERERS (NON-DESTRUCTIVE TO EDITOR) ====================

  function renderVocabPane() {
    var container = document.getElementById("litToolVocabPane");
    var vocab = global.LITERATURE_VOCAB;
    if (!container || !vocab) return;

    var favs = getVocabFavs();
    var q = (wsState.vocabQuery || "").trim().toLowerCase();
    var entries = (vocab.entries || []).filter(function (e) {
      if (wsState.vocabOnlyFavs && !favs.has(e.id)) return false;
      if (wsState.vocabGroup !== "all" && e.group !== wsState.vocabGroup) return false;
      if (q) {
        var hay = (e.term + " " + e.meaning + " " + e.context + " " + (e.themes || []).join(" ")).toLowerCase();
        if (hay.indexOf(q) < 0) return false;
      }
      return true;
    });

    // Live repetition scan on current draft
    var domDraft = readCurrentDraftFromDom();
    var activeTaskKey = getRightPaneTargetKey();
    var activeText = domDraft.writingAnswers[activeTaskKey] || "";
    var reps = global.LiteratureGrader && activeText ? global.LiteratureGrader.detectRepetitions(activeText) : [];

    var html = [];
    if (reps.length) {
      html.push('<div class="lit-matrix-notice" style="background:var(--lit-warn-bg);color:var(--lit-warn);">');
      html.push("<strong>Gợi ý thay từ đang lặp trong bài:</strong><br>");
      reps.slice(0, 4).forEach(function (r) {
        var alts = (r.alternatives && r.alternatives.length) ? r.alternatives.join(", ") : "dùng đại từ / từ gần nghĩa phù hợp";
        html.push("• Từ <strong>\"" + escapeHtml(r.word) + "\"</strong> (" + r.count + " lần) → thử đổi: <em>" + escapeHtml(alts) + "</em><br>");
      });
      html.push("</div>");
    }

    html.push('<div style="display:flex;gap:8px;margin-bottom:10px;flex-wrap:wrap;">');
    html.push('<input id="litVocabSearch" type="search" value="' + escapeHtml(wsState.vocabQuery) + '" placeholder="Tìm từ vựng, sắc thái, chủ đề..." style="flex:1;min-width:160px;padding:7px 10px;border-radius:8px;border:1px solid var(--lit-border-strong);background:var(--lit-surface);color:var(--lit-ink);font-size:13px;">');
    html.push('<button type="button" id="litVocabFavToggle" class="lit-btn lit-btn-sm ' + (wsState.vocabOnlyFavs ? "lit-btn-primary" : "") + '">★ Đã lưu (' + favs.size + ")</button>");
    html.push("</div>");

    html.push('<div class="lit-chip-row" style="margin-bottom:12px;">');
    html.push('<button type="button" class="lit-chip ' + (wsState.vocabGroup === "all" ? "is-active" : "") + '" data-vgrp="all">Tất cả (' + vocab.entries.length + ")</button>");
    (vocab.categories || []).forEach(function (cat) {
      html.push('<button type="button" class="lit-chip ' + (wsState.vocabGroup === cat.id ? "is-active" : "") + '" data-vgrp="' + cat.id + '">' + escapeHtml(cat.label) + "</button>");
    });
    html.push("</div>");

    html.push('<p style="font-size:12px;color:var(--lit-ink-soft);margin:0 0 10px 0;">Ưu tiên từ chính xác và tự nhiên theo ngữ cảnh — không nhồi từ khó khi chưa rõ nghĩa.</p>');

    if (!entries.length) {
      html.push('<div class="lit-matrix-notice">Không tìm thấy từ vựng khớp bộ lọc.</div>');
    } else {
      entries.slice(0, 30).forEach(function (e) {
        var isFav = favs.has(e.id);
        html.push('<div class="lit-vocab-card">');
        html.push('<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">');
        html.push('<span class="lit-vocab-term">' + escapeHtml(e.term) + "</span>");
        html.push('<div style="display:flex;gap:6px;align-items:center;">');
        html.push('<button type="button" class="lit-btn lit-btn-sm" data-vfav="' + e.id + '">' + (isFav ? "★ Bỏ lưu" : "☆ Lưu") + "</button>");
        html.push("</div></div>");
        html.push('<div style="font-size:13px;"><strong>Nghĩa:</strong> ' + escapeHtml(e.meaning) + "</div>");
        html.push('<div style="font-size:12px;color:var(--lit-ink-muted);"><strong>Sắc thái:</strong> ' + escapeHtml(e.nuance) + " • <strong>Ngữ cảnh:</strong> " + escapeHtml(e.context) + "</div>");
        html.push('<div style="font-size:12px;font-style:italic;color:var(--lit-ink);">Ví dụ: “' + escapeHtml(e.example) + '”</div>');
        if (e.avoidWhen) {
          html.push('<div class="lit-vocab-avoid"><strong>Tránh dùng khi:</strong> ' + escapeHtml(e.avoidWhen) + "</div>");
        }
        html.push('<div style="font-size:12px;color:var(--lit-ink-soft);">Gần nghĩa: ' + escapeHtml((e.synonyms || []).join(", ")) + " • Kết hợp: " + escapeHtml((e.collocations || []).join("; ")) + "</div>");
        html.push("</div>");
      });
    }

    container.innerHTML = html.join("");

    // Bind scoped listeners
    var sInput = container.querySelector("#litVocabSearch");
    if (sInput) {
      var sComposing = false;
      var applyVSearch = function (ev) {
        if (sComposing) return;
        wsState.vocabQuery = ev.target.value;
        var caret = ev.target.selectionStart;
        renderVocabPane();
        var ref = document.getElementById("litVocabSearch");
        if (ref) { ref.focus(); ref.setSelectionRange(caret, caret); }
      };
      sInput.addEventListener("compositionstart", function () { sComposing = true; });
      sInput.addEventListener("compositionend", function (ev) { sComposing = false; applyVSearch(ev); });
      sInput.addEventListener("input", applyVSearch);
    }
    var favBtn = container.querySelector("#litVocabFavToggle");
    if (favBtn) favBtn.addEventListener("click", function () { wsState.vocabOnlyFavs = !wsState.vocabOnlyFavs; renderVocabPane(); });

    container.querySelectorAll("[data-vgrp]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        wsState.vocabGroup = btn.getAttribute("data-vgrp");
        renderVocabPane();
      });
    });
    container.querySelectorAll("[data-vfav]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        toggleVocabFav(btn.getAttribute("data-vfav"));
        renderVocabPane();
      });
    });
  }

  function renderFixerPane() {
    var container = document.getElementById("litToolFixerPane");
    if (!container || !wsState.examModel || !global.LiteratureGrader) return;

    var model = wsState.examModel;
    var tasks = model.tasks || [];
    if (!tasks.length) {
      container.innerHTML = '<div class="lit-matrix-notice">Đề hiện tại chỉ có phần Đọc hiểu.</div>';
      return;
    }

    if (!wsState.activeFixTaskKey || !tasks.some(function (t) { return t.key === wsState.activeFixTaskKey; })) {
      wsState.activeFixTaskKey = getRightPaneTargetKey();
    }
    var targetTask = tasks.find(function (t) { return t.key === wsState.activeFixTaskKey; }) || tasks[0];
    var textareaEl = document.getElementById("litWriteInput_" + targetTask.key);
    var currentText = textareaEl ? textareaEl.value : "";

    var draft = DraftStore.loadDraft(model.code);
    var rejectedSet = new Set((draft && draft.rejectedFixIds) || []);

    var analysis = global.LiteratureGrader.analyzeSentences(currentText, {
      genre: model.genre,
      topic: targetTask.topic || targetTask.prompt,
      keywords: targetTask.keywords || []
    });

    var liveEval = global.LiteratureGrader.gradeLiteratureExam(model, readCurrentDraftFromDom());
    wsState.currentEvaluation = liveEval;

    var allIssues = analysis.issues || [];
    var activeIssues = allIssues.filter(function (iss) {
      var sig = iss.category + "::" + iss.originalSentence;
      return !rejectedSet.has(sig);
    });
    var visibleIssues = wsState.fixerCatFilter === "all"
      ? activeIssues
      : activeIssues.filter(function (iss) { return iss.category === wsState.fixerCatFilter; });

    var html = [];
    html.push('<div class="lit-matrix-notice" style="background:var(--lit-accent-soft);color:var(--lit-ink);">');
    html.push('<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">');
    html.push("<strong>Điểm AI ước lượng tham khảo: " + liveEval.totalScore + " / " + liveEval.maxScore + "đ</strong>");
    html.push('<button type="button" id="litRunFullReportBtn" class="lit-btn lit-btn-sm lit-btn-primary">Xem Bảng Rubric & 8 Mục Chấm</button>');
    html.push("</div>");
    html.push('<div style="font-size:11px;margin-top:4px;color:var(--lit-ink-muted);">' + escapeHtml(liveEval.scoreDisclaimer) + "</div>");
    html.push("</div>");

    if (tasks.length > 1) {
      html.push('<div class="lit-chip-row" style="margin-bottom:10px;">');
      tasks.forEach(function (tk) {
        html.push('<button type="button" class="lit-chip ' + (tk.key === targetTask.key ? "is-active" : "") + '" data-fixtask="' + tk.key + '">' + escapeHtml(tk.shortLabel) + "</button>");
      });
      html.push("</div>");
    }

    html.push('<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;flex-wrap:wrap;">');
    html.push('<span style="font-size:12px;font-weight:700;">Chẩn đoán từng câu (' + activeIssues.length + " đề xuất sửa)</span>");
    html.push('<div style="display:flex;gap:6px;">');
    if (wsState.undoStack.length) {
      html.push('<button type="button" id="litUndoFixBtn" class="lit-btn lit-btn-sm">↩ Hoàn tác sửa gần nhất</button>');
    }
    if (rejectedSet.size > 0) {
      html.push('<button type="button" id="litResetRejectedBtn" class="lit-btn lit-btn-sm">Hiện lại (' + rejectedSet.size + " đã từ chối)</button>");
    }
    html.push("</div></div>");

    // Category filter bar across detected categories
    if (Object.keys(analysis.summaryByCat || {}).length > 0) {
      html.push('<div class="lit-chip-row" style="margin-bottom:10px;">');
      html.push('<button type="button" class="lit-chip ' + (wsState.fixerCatFilter === "all" ? "is-active" : "") + '" data-fcat="all">Tất cả (' + activeIssues.length + ")</button>");
      Object.keys(analysis.summaryByCat).forEach(function (ck) {
        var meta = global.LiteratureGrader.ERROR_TAXONOMY[ck];
        var lbl = meta ? meta.label : ck;
        html.push('<button type="button" class="lit-chip ' + (wsState.fixerCatFilter === ck ? "is-active" : "") + '" data-fcat="' + ck + '">' + escapeHtml(lbl) + " (" + analysis.summaryByCat[ck] + ")</button>");
      });
      html.push("</div>");
    }

    if (!currentText.trim()) {
      html.push('<div class="lit-matrix-notice">Hãy viết bài ở khung bên phải rồi nhấn <strong>Phân tích & Sửa lỗi</strong> để kiểm tra 15 nhóm lỗi diễn đạt, logic, lập luận và chính tả.</div>');
    } else if (!visibleIssues.length) {
      html.push('<div class="lit-matrix-notice" style="background:var(--lit-ok-bg);color:var(--lit-ok);">Không phát hiện lỗi câu đáng kể nào ở phần này! Bài viết giữ cấu trúc và diễn đạt khá mạch lạc.</div>');
    } else {
      visibleIssues.forEach(function (iss, idx) {
        var sevBadge = iss.severity === "high" ? "lit-badge-danger" : (iss.severity === "medium" ? "lit-badge-warn" : "lit-badge");
        html.push('<div class="lit-issue-card">');
        html.push('<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">');
        html.push('<span class="lit-badge ' + sevBadge + '">Câu #' + iss.sentenceNumber + " • " + escapeHtml(iss.categoryLabel) + "</span>");
        if (iss.problemSpan) {
          html.push('<span style="font-size:11px;color:var(--lit-ink-soft);">Trọng tâm: “' + escapeHtml(iss.problemSpan.slice(0, 50)) + '”</span>');
        }
        html.push("</div>");
        html.push('<div style="font-size:12.5px;"><strong>Vấn đề:</strong> ' + escapeHtml(iss.whyWeak) + "</div>");
        html.push('<div style="font-size:12.5px;color:var(--lit-ink-muted);"><strong>Cách sửa:</strong> ' + escapeHtml(iss.howToFix) + "</div>");
        html.push('<div style="font-size:12px;color:var(--lit-accent);"><strong>Nguyên tắc nhớ:</strong> ' + escapeHtml(iss.principle) + "</div>");
        html.push('<div class="lit-diff-box">');
        html.push('<div class="lit-diff-before"><strong>Trước:</strong> ' + escapeHtml(iss.originalSentence) + "</div>");
        html.push('<div class="lit-diff-after"><strong>Đề xuất sau:</strong> ' + escapeHtml(iss.suggestedRewrite) + "</div>");
        html.push("</div>");
        html.push('<div style="display:flex;gap:8px;flex-wrap:wrap;">');
        html.push('<button type="button" class="lit-btn lit-btn-sm lit-btn-primary" data-accept-idx="' + idx + '">✓ Chấp nhận sửa câu này</button>');
        html.push('<button type="button" class="lit-btn lit-btn-sm" data-reject-idx="' + idx + '">✕ Giữ nguyên câu gốc</button>');
        html.push("</div></div>");
      });
    }

    container.innerHTML = html.join("");

    // Listeners inside fixer pane
    var fullReportBtn = container.querySelector("#litRunFullReportBtn");
    if (fullReportBtn) {
      fullReportBtn.addEventListener("click", function () {
        openEvaluationModal(wsState.examModel, liveEval, wsState.callbacks.getStudentMeta ? wsState.callbacks.getStudentMeta() : {}, true);
      });
    }
    container.querySelectorAll("[data-fixtask]").forEach(function (b) {
      b.addEventListener("click", function () { wsState.activeFixTaskKey = b.getAttribute("data-fixtask"); renderFixerPane(); });
    });
    container.querySelectorAll("[data-fcat]").forEach(function (b) {
      b.addEventListener("click", function () { wsState.fixerCatFilter = b.getAttribute("data-fcat"); renderFixerPane(); });
    });

    var undoBtn = container.querySelector("#litUndoFixBtn");
    if (undoBtn) {
      undoBtn.addEventListener("click", function () {
        var last = wsState.undoStack.pop();
        if (last) {
          var targetEl = document.getElementById("litWriteInput_" + last.taskKey);
          if (targetEl) {
            targetEl.value = last.prevText;
            var patch = { writingAnswers: {} };
            patch.writingAnswers[last.taskKey] = last.prevText;
            DraftStore.saveDraft(model.code, patch, true);
            refreshAllCountersAndStatus();
            renderFixerPane();
          }
        }
      });
    }
    var resetRejBtn = container.querySelector("#litResetRejectedBtn");
    if (resetRejBtn) {
      resetRejBtn.addEventListener("click", function () {
        DraftStore.saveDraft(model.code, { rejectedFixIds: [] }, true);
        renderFixerPane();
      });
    }

    container.querySelectorAll("[data-accept-idx]").forEach(function (b) {
      b.addEventListener("click", function () {
        var iss = visibleIssues[Number(b.getAttribute("data-accept-idx"))];
        if (!iss || !textareaEl) return;
        var origText = textareaEl.value;
        var updated = null;
        if (origText.slice(iss.start, iss.end) === iss.originalSentence) {
          updated = origText.slice(0, iss.start) + iss.suggestedRewrite + origText.slice(iss.end);
        } else {
          var pos = origText.indexOf(iss.originalSentence);
          if (pos >= 0) {
            updated = origText.slice(0, pos) + iss.suggestedRewrite + origText.slice(pos + iss.originalSentence.length);
          }
        }
        if (updated !== null) {
          wsState.undoStack.push({ taskKey: targetTask.key, prevText: origText });
          textareaEl.value = updated;
          var patch = { writingAnswers: {} };
          patch.writingAnswers[targetTask.key] = updated;
          DraftStore.saveDraft(model.code, patch, true);
          refreshAllCountersAndStatus();
          renderFixerPane();
        }
      });
    });

    container.querySelectorAll("[data-reject-idx]").forEach(function (b) {
      b.addEventListener("click", function () {
        var iss = visibleIssues[Number(b.getAttribute("data-reject-idx"))];
        if (!iss) return;
        var sig = iss.category + "::" + iss.originalSentence;
        var curDraft = DraftStore.loadDraft(model.code);
        var nextRej = Array.from(new Set(((curDraft && curDraft.rejectedFixIds) || []).concat([sig])));
        DraftStore.saveDraft(model.code, { rejectedFixIds: nextRej }, true);
        renderFixerPane();
      });
    });
  }

  // ==================== 4. WORKSPACE MOUNTING (PRESERVING TEXTAREAS) ====================

  function buildReadingQuestionHtml(q) {
    return [
      '<div class="lit-task-card" id="litReadCard_' + q.id + '">',
      '  <div class="lit-task-header">',
      '    <span style="font-weight:700;font-size:14px;">Câu ' + q.number + " (" + q.points + 'đ) <span class="lit-badge">' + escapeHtml(q.levelLabel || "") + "</span></span>",
      '    <span id="litReadWc_' + q.id + '" style="font-size:12px;color:var(--lit-ink-soft);">0 chữ</span>',
      "  </div>",
      '  <div class="lit-task-prompt">' + escapeHtml(q.prompt) + (q.wordHint ? '<div style="font-size:12px;color:var(--lit-ink-soft);margin-top:4px;">Gợi ý trình bày: ' + escapeHtml(q.wordHint) + "</div>" : "") + "</div>",
      '  <textarea id="litReadInput_' + q.id + '" data-lit-reading="' + q.id + '" class="lit-textarea is-reading-ans" placeholder="Nhập câu trả lời Đọc hiểu của em..."></textarea>',
      "</div>"
    ].join("");
  }

  function buildWritingTaskHtml(tk) {
    var extraClass = tk.kind === "essay" ? "is-essay" : "";
    return [
      '<div class="lit-task-card">',
      '  <div class="lit-task-header">',
      '    <span style="font-weight:700;font-size:15px;">' + escapeHtml(tk.label) + " (" + tk.points + 'đ)</span>',
      '    <span id="litWriteWc_' + tk.key + '" class="lit-badge lit-badge-accent">0 / ~' + tk.targetWords + " chữ</span>",
      "  </div>",
      (tk.poemTitle || tk.excerpt) ? (
        '<div class="lit-source-box" style="margin-bottom:4px;">' +
        '<div class="lit-source-title">' + escapeHtml(tk.poemTitle || "") + "</div>" +
        (tk.poemAuthor ? '<div class="lit-source-attribution">' + escapeHtml(tk.poemAuthor) + "</div>" : "") +
        (tk.excerpt ? '<div class="lit-reading-body is-poem">' + escapeHtml(tk.excerpt) + "</div>" : "") +
        "</div>"
      ) : "",
      '  <div class="lit-task-prompt">' + escapeHtml(tk.prompt) + "</div>",
      '  <textarea id="litWriteInput_' + tk.key + '" data-lit-writing="' + tk.key + '" class="lit-textarea ' + extraClass + '" placeholder="Bắt đầu viết tại đây... Nội dung được tự động lưu nháp liên tục và an toàn tuyệt đối."></textarea>',
      '  <div class="lit-editor-footer">',
      '    <span>Hỗ trợ Unicode Tiếng Việt • Mở Kho Từ Vựng / Rubric bất kỳ lúc nào mà không mất chữ</span>',
      '    <button type="button" class="lit-btn lit-btn-sm" data-open-fixer-for="' + tk.key + '">✦ Kiểm tra & Sửa từng câu</button>',
      "  </div>",
      "</div>"
    ].join("");
  }

  var Workspace = {
    mount: function (hostEl, rawExam, callbacks) {
      if (!hostEl || !rawExam) return;
      var model = global.getLiteratureExamModel ? global.getLiteratureExamModel(rawExam) : rawExam;
      wsState.callbacks = callbacks || {};

      // Guard: if ALREADY mounted for this exact exam and epoch, NEVER wipe or replace textareas!
      if (wsState.mountedExamCode === String(model.code) && hostEl.querySelector("#litWsBody")) {
        wsState.examModel = model;
        refreshAllCountersAndStatus();
        return;
      }

      wsState.mountedExamCode = String(model.code);
      wsState.mountEpoch++;
      wsState.examModel = model;
      wsState.undoStack = [];
      wsState.fixerCatFilter = "all";

      var savedDraft = DraftStore.loadDraft(model.code);
      var fontStyle = (savedDraft && savedDraft.fontStyle) || "serif";
      var fontSizePx = (savedDraft && savedDraft.fontSizePx) || 17;

      // Determine default initial Right pane tab
      var firstRight = model.reading ? "reading" : ((model.tasks && model.tasks[0]) ? model.tasks[0].key : "reading");
      wsState.rightSection = firstRight;
      wsState.leftTab = "prompt";

      // Build Right subtabs & panes
      var rightSubtabs = [];
      var rightPanes = [];
      if (model.reading) {
        rightSubtabs.push('<button type="button" class="lit-subtab ' + (firstRight === "reading" ? "is-active" : "") + '" data-lit-righttab="reading">I. Đọc hiểu (' + model.reading.questions.length + " câu)</button>");
        rightPanes.push(
          '<div data-lit-rightpane="reading" class="' + (firstRight === "reading" ? "" : "lit-hidden") + ' lit-editor-wrap">' +
          model.reading.questions.map(buildReadingQuestionHtml).join("") +
          "</div>"
        );
      }
      (model.tasks || []).forEach(function (tk) {
        rightSubtabs.push('<button type="button" class="lit-subtab ' + (firstRight === tk.key ? "is-active" : "") + '" data-lit-righttab="' + tk.key + '">' + escapeHtml(tk.shortLabel) + "</button>");
        rightPanes.push(
          '<div data-lit-rightpane="' + tk.key + '" class="' + (firstRight === tk.key ? "" : "lit-hidden") + ' lit-editor-wrap">' +
          buildWritingTaskHtml(tk) +
          "</div>"
        );
      });

      // Build Left Prompt / Reference content
      var promptHtml = [];
      if (model.matrixNote) {
        promptHtml.push('<div class="lit-matrix-notice"><strong>' + escapeHtml(model.examCategoryLabel || "Cấu trúc đề") + ":</strong> " + escapeHtml(model.matrixNote) + "</div>");
      }
      if (model.reading) {
        var r = model.reading;
        var isPoem = model.genre === "tho";
        promptHtml.push('<div class="lit-source-box">');
        promptHtml.push('<div class="lit-badge lit-badge-accent" style="margin-bottom:6px;">Ngữ liệu Đọc hiểu • ' + escapeHtml(r.textGenre || model.genreLabel || "") + "</div>");
        promptHtml.push('<h3 class="lit-source-title">' + escapeHtml(r.textTitle) + "</h3>");
        promptHtml.push('<div class="lit-source-attribution">Nguồn: ' + escapeHtml((model.sourceMeta && model.sourceMeta.source) || r.textAuthor || "Heliora") + "</div>");
        promptHtml.push('<div class="lit-reading-body ' + (isPoem ? "is-poem" : "") + '">' + escapeHtml(r.textContent) + "</div>");
        promptHtml.push("</div>");
      }
      (model.tasks || []).forEach(function (tk) {
        promptHtml.push('<div class="lit-task-card" style="margin-bottom:12px;">');
        promptHtml.push('<div style="font-weight:700;font-size:14px;">' + escapeHtml(tk.label) + " (" + tk.points + "đ • ~" + tk.targetWords + " chữ)</div>");
        if (tk.excerpt) {
          promptHtml.push('<div class="lit-reading-body is-poem" style="font-size:14.5px;padding:10px;background:var(--lit-surface-2);border-radius:8px;">' + escapeHtml(tk.excerpt) + "</div>");
        }
        promptHtml.push('<div style="font-size:13.5px;line-height:1.55;">' + escapeHtml(tk.prompt) + "</div>");
        promptHtml.push("</div>");
      });

      // Build Approaches & Outline pane
      var appHtml = ['<div class="lit-matrix-notice">Gợi ý hướng tiếp cận giúp gợi mở góc nhìn — bạn hoàn toàn có quyền triển khai theo hướng khác hợp lý và giàu sức thuyết phục riêng.</div>'];
      (model.tasks || []).forEach(function (tk) {
        appHtml.push('<h4 style="margin:8px 0 6px 0;font-size:14px;">' + escapeHtml(tk.shortLabel) + "</h4>");
        if (tk.approaches && tk.approaches.length) {
          tk.approaches.forEach(function (ap) {
            appHtml.push('<div class="lit-vocab-card"><div style="font-weight:700;font-size:13px;color:var(--lit-accent);">' + escapeHtml(ap.title) + "</div>");
            appHtml.push('<ul style="margin:4px 0 0 18px;padding:0;font-size:12.5px;line-height:1.55;">' + ap.outline.map(function (o) { return "<li>" + escapeHtml(o) + "</li>"; }).join("") + "</ul></div>");
          });
        }
        if (tk.criteria && tk.criteria.length) {
          appHtml.push('<div class="lit-vocab-card"><div style="font-weight:700;font-size:13px;">Các ý trọng tâm cần có:</div><ul style="margin:4px 0 0 18px;padding:0;font-size:12.5px;">' + tk.criteria.map(function (c) { return "<li>" + escapeHtml(c) + "</li>"; }).join("") + "</ul></div>");
        }
        if (tk.sampleText) {
          appHtml.push('<details class="lit-vocab-card"><summary style="cursor:pointer;font-weight:700;font-size:13px;color:var(--lit-warn);">Xem bài tham khảo sau khi đã tự lập dàn ý (không chép thuộc)</summary><div style="margin-top:8px;font-family:var(--lit-font-serif);font-size:14.5px;line-height:1.7;white-space:pre-wrap;">' + escapeHtml(tk.sampleText) + "</div></details>");
        }
      });

      // Build Rubric pane
      var rubricHtml = [
        '<div class="lit-matrix-notice" style="background:var(--lit-warn-bg);color:var(--lit-warn);"><strong>Minh bạch đánh giá:</strong> Hệ thống tách rõ <em>Điểm AI ước lượng tham khảo</em> và <em>Điểm chính thức do giáo viên chấm</em>; không trừ hai lần cho một lỗi và không đánh đồng cách diễn đạt mới là sai.</div>',
        '<div class="lit-vocab-card"><strong>Phần Đọc hiểu (5 tiêu chí):</strong><div style="font-size:12.5px;line-height:1.6;">Hiểu đúng văn bản (25%) • Đúng yêu cầu câu hỏi (20%) • Phân tích bằng chứng (25%) • Lập luận giải thích (15%) • Diễn đạt chuẩn mực (15%)</div></div>',
        '<div class="lit-vocab-card"><strong>Đoạn văn ~150/200 chữ (8 tiêu chí):</strong><div style="font-size:12.5px;line-height:1.6;">Trọng tâm (15%) • Hình thức 1 đoạn liền mạch (10%) • Luận điểm rõ (15%) • Lý lẽ & dẫn chứng (15%) • Chiều sâu phân tích (15%) • Diễn đạt (12%) • Chính tả & ngữ pháp (8%) • Dung lượng chuẩn (10%)</div></div>',
        '<div class="lit-vocab-card"><strong>Bài văn ~500 chữ (10 tiêu chí):</strong><div style="font-size:12.5px;line-height:1.6;">Đúng vấn đề (10%) • Bố cục Mở–Thân–Kết nhiều đoạn (10%) • Hệ thống luận điểm & liên kết (12%) • Chiều sâu phân tích (15%) • Dẫn chứng (10%) • Cảm thụ (10%*) • Tư duy độc lập (10%*) • Diễn đạt (10%) • Sáng tạo có cơ sở (5%*) • Chính tả & trình bày (8%)<br><em>(* Tiêu chí có độ mở cảm thụ cao — giáo viên trực tiếp thẩm định cuối cùng)</em></div></div>'
      ].join("");

      hostEl.innerHTML = [
        '<header class="lit-ws-topbar">',
        '  <div class="lit-ws-title-group">',
        '    <button type="button" id="litWsBackBtn" class="lit-btn lit-btn-sm">← Rời phòng</button>',
        '    <span class="lit-badge lit-badge-accent">Mã ' + escapeHtml(model.code) + "</span>",
        '    <span class="lit-badge">' + escapeHtml(model.genreLabel || "") + "</span>",
        '    <h2 class="lit-ws-title" title="' + escapeHtml(model.title) + '">' + escapeHtml(model.title) + "</h2>",
        "  </div>",
        '  <div class="lit-ws-stats">',
        '    <span id="litWsSavePill" class="lit-save-pill"><span class="lit-save-dot"></span><span>Sẵn sàng lưu nháp</span></span>',
        '    <span id="litWsTotalWords" class="lit-badge">0 chữ</span>',
        '    <span id="litWsClock" class="lit-ws-timer">' + escapeHtml((callbacks && callbacks.getTimerText && callbacks.getTimerText()) || (model.timeMinutes + ":00")) + "</span>",
        "  </div>",
        '  <div class="lit-ws-controls">',
        '    <button type="button" id="litToggleFontBtn" class="lit-btn lit-btn-sm">Font: Serif</button>',
        '    <button type="button" id="litFontDecBtn" class="lit-btn lit-btn-sm" title="Giảm cỡ chữ">A-</button>',
        '    <span id="litFontSizeLabel" style="font-size:12px;color:var(--lit-ink-muted);">' + fontSizePx + "px</span>",
        '    <button type="button" id="litFontIncBtn" class="lit-btn lit-btn-sm" title="Tăng cỡ chữ">A+</button>',
        '    <button type="button" id="litZenBtn" class="lit-btn lit-btn-sm">⛶ Toàn màn hình</button>',
        '    <button type="button" id="litQuickCheckBtn" class="lit-btn lit-btn-sm">✦ Chấm thử & Sửa lỗi</button>',
        '    <button type="button" id="litResetBtn" class="lit-btn lit-btn-sm" title="Làm lại từ đầu">↺</button>',
        '    <button type="button" id="litSubmitBtn" class="lit-btn lit-btn-sm lit-btn-primary">Nộp bài & Chấm điểm</button>',
        "  </div>",
        "</header>",
        '<div class="lit-ws-mobile-bar">',
        '  <button type="button" class="lit-subtab" data-lit-mobview="prompt" style="flex:1;">📖 Ngữ liệu & Công cụ</button>',
        '  <button type="button" class="lit-subtab is-active" data-lit-mobview="editor" style="flex:1;">✍ Khu vực viết bài</button>',
        "</div>",
        '<div id="litWsBody" class="lit-ws-body" data-mobile-view="editor">',
        '  <aside class="lit-ws-left">',
        '    <div class="lit-subtabs">',
        '      <button type="button" class="lit-subtab is-active" data-lit-lefttab="prompt">Đề bài</button>',
        '      <button type="button" class="lit-subtab" data-lit-lefttab="vocab">Từ vựng</button>',
        '      <button type="button" class="lit-subtab" data-lit-lefttab="approaches">Hướng tiếp cận</button>',
        '      <button type="button" class="lit-subtab" data-lit-lefttab="rubric">Rubric</button>',
        '      <button type="button" class="lit-subtab" data-lit-lefttab="notes">Ghi chú</button>',
        '      <button type="button" class="lit-subtab" data-lit-lefttab="fixer">Sửa lỗi & So sánh</button>',
        "    </div>",
        '    <div data-lit-leftpane="prompt" class="lit-scroll-pane">' + promptHtml.join("") + "</div>",
        '    <div id="litToolVocabPane" data-lit-leftpane="vocab" class="lit-scroll-pane lit-hidden"></div>',
        '    <div data-lit-leftpane="approaches" class="lit-scroll-pane lit-hidden">' + appHtml.join("") + "</div>",
        '    <div data-lit-leftpane="rubric" class="lit-scroll-pane lit-hidden">' + rubricHtml + "</div>",
        '    <div data-lit-leftpane="notes" class="lit-scroll-pane lit-hidden">',
        '      <div style="font-weight:700;font-size:14px;margin-bottom:6px;">Sổ nháp & Dàn ý riêng</div>',
        '      <p style="font-size:12px;color:var(--lit-ink-muted);margin:0 0 8px 0;">Mọi ghi chú ở đây tự động lưu kèm bản nháp và không ảnh hưởng bài làm chính thức.</p>',
        '      <textarea id="litNotesInput" class="lit-textarea is-sans" style="min-height:320px;font-size:14.5px;" placeholder="Ghi nhanh ý tưởng, câu trích dẫn hoặc dàn ý của em..."></textarea>',
        "    </div>",
        '    <div id="litToolFixerPane" data-lit-leftpane="fixer" class="lit-scroll-pane lit-hidden"></div>',
        "  </aside>",
        '  <section class="lit-ws-right">',
        '    <div class="lit-subtabs">' + rightSubtabs.join("") + "</div>",
        '    <div class="lit-scroll-pane">' + rightPanes.join("") + "</div>",
        "  </section>",
        "</div>"
      ].join("");

      // Populate textareas strictly via DOM .value (immune to HTML escaping corruption!)
      if (savedDraft) {
        if (model.reading && Array.isArray(model.reading.questions)) {
          model.reading.questions.forEach(function (q) {
            var el = document.getElementById("litReadInput_" + q.id);
            if (el) el.value = (savedDraft.readingAnswers && savedDraft.readingAnswers[q.id]) || "";
          });
        }
        (model.tasks || []).forEach(function (tk) {
          var el = document.getElementById("litWriteInput_" + tk.key);
          if (el) el.value = (savedDraft.writingAnswers && savedDraft.writingAnswers[tk.key]) || "";
        });
        var nEl = document.getElementById("litNotesInput");
        if (nEl) nEl.value = savedDraft.notes || "";
        updateSavePillUi(false, savedDraft.updatedAt);
      }

      applyTypographySettings(fontStyle, fontSizePx);
      refreshAllCountersAndStatus();

      // Attach non-destructive listeners inside hostEl
      var syncInputToStore = function () {
        if (wsState.isComposing) return;
        refreshAllCountersAndStatus();
        DraftStore.saveDraft(model.code, readCurrentDraftFromDom(), false);
      };

      hostEl.querySelectorAll("textarea").forEach(function (ta) {
        ta.addEventListener("compositionstart", function () { wsState.isComposing = true; });
        ta.addEventListener("compositionend", function () {
          wsState.isComposing = false;
          syncInputToStore();
        });
        ta.addEventListener("input", syncInputToStore);
      });

      hostEl.querySelectorAll("[data-lit-lefttab]").forEach(function (btn) {
        btn.addEventListener("click", function () { setLeftTab(btn.getAttribute("data-lit-lefttab")); });
      });
      hostEl.querySelectorAll("[data-lit-righttab]").forEach(function (btn) {
        btn.addEventListener("click", function () { setRightSection(btn.getAttribute("data-lit-righttab")); });
      });
      hostEl.querySelectorAll("[data-lit-mobview]").forEach(function (btn) {
        btn.addEventListener("click", function () { setMobileView(btn.getAttribute("data-lit-mobview")); });
      });
      hostEl.querySelectorAll("[data-open-fixer-for]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          wsState.activeFixTaskKey = btn.getAttribute("data-open-fixer-for");
          if (window.innerWidth < 960) setMobileView("prompt");
          setLeftTab("fixer");
        });
      });

      var fontBtn = document.getElementById("litToggleFontBtn");
      var incBtn = document.getElementById("litFontIncBtn");
      var decBtn = document.getElementById("litFontDecBtn");
      if (fontBtn) {
        fontBtn.addEventListener("click", function () {
          var d = DraftStore.loadDraft(model.code) || {};
          var next = d.fontStyle === "sans" ? "serif" : "sans";
          DraftStore.saveDraft(model.code, { fontStyle: next }, true);
          applyTypographySettings(next, d.fontSizePx || 17);
        });
      }
      if (incBtn || decBtn) {
        [incBtn, decBtn].forEach(function (btn, idx) {
          if (!btn) return;
          btn.addEventListener("click", function () {
            var d = DraftStore.loadDraft(model.code) || {};
            var cur = d.fontSizePx || 17;
            var next = idx === 0 ? Math.min(22, cur + 1) : Math.max(14, cur - 1);
            DraftStore.saveDraft(model.code, { fontSizePx: next }, true);
            applyTypographySettings(d.fontStyle || "serif", next);
          });
        });
      }

      var zenBtn = document.getElementById("litZenBtn");
      if (zenBtn) {
        zenBtn.addEventListener("click", function () {
          var active = document.body.classList.toggle("lit-zen-mode");
          zenBtn.textContent = active ? "✕ Thoát toàn màn hình" : "⛶ Toàn màn hình";
        });
      }

      var quickCheckBtn = document.getElementById("litQuickCheckBtn");
      if (quickCheckBtn) {
        quickCheckBtn.addEventListener("click", function () {
          wsState.activeFixTaskKey = getRightPaneTargetKey();
          if (window.innerWidth < 960) setMobileView("prompt");
          setLeftTab("fixer");
        });
      }

      var backBtn = document.getElementById("litWsBackBtn");
      if (backBtn && callbacks && callbacks.onBackToLobby) {
        backBtn.addEventListener("click", function () {
          DraftStore.flushNow();
          callbacks.onBackToLobby();
        });
      }

      var resetBtn = document.getElementById("litResetBtn");
      if (resetBtn && callbacks && callbacks.onResetExam) {
        resetBtn.addEventListener("click", callbacks.onResetExam);
      }

      var submitBtn = document.getElementById("litSubmitBtn");
      if (submitBtn && callbacks && callbacks.onSubmitExam) {
        submitBtn.addEventListener("click", function () {
          DraftStore.flushNow();
          callbacks.onSubmitExam();
        });
      }
    },

    unmount: function () {
      DraftStore.flushNow();
      document.body.classList.remove("lit-zen-mode");
      wsState.mountedExamCode = null;
      wsState.examModel = null;
    },

    syncTimer: function (clockText) {
      var el = document.getElementById("litWsClock");
      if (el && el.textContent !== clockText) el.textContent = clockText;
    },

    getSubmissionPayload: function (exam) {
      var code = exam ? exam.code : wsState.mountedExamCode;
      var domData = wsState.mountedExamCode === String(code) ? readCurrentDraftFromDom() : null;
      var saved = DraftStore.loadDraft(code) || { readingAnswers: {}, writingAnswers: {}, notes: "" };
      var readingAnswers = (domData && Object.keys(domData.readingAnswers).length) ? domData.readingAnswers : saved.readingAnswers;
      var writingAnswers = (domData && Object.keys(domData.writingAnswers).length) ? domData.writingAnswers : saved.writingAnswers;
      return {
        readingAnswers: readingAnswers,
        writingAnswers: writingAnswers,
        part1: writingAnswers.part1 || writingAnswers.paragraph || "",
        part2: writingAnswers.part2 || writingAnswers.essay || "",
        notes: (domData && domData.notes) || saved.notes || ""
      };
    },

    resetDomInputs: function (examCode) {
      DraftStore.clearDraft(examCode);
      var host = document.getElementById("literatureStudioHost");
      if (host) {
        host.querySelectorAll("textarea").forEach(function (ta) { ta.value = ""; });
      }
      wsState.undoStack = [];
      refreshAllCountersAndStatus();
      updateSavePillUi(false, null);
      if (wsState.leftTab === "fixer") renderFixerPane();
    }
  };

  // ==================== 5. STRUCTURED 8-SECTION EVALUATION REPORT MODAL ====================

  function buildEvaluationReportHtml(examModel, report, studentMeta) {
    var r = report || {};
    var html = [];

    html.push('<div class="lit-panel-card" style="box-shadow:none;padding:16px 18px;margin-bottom:14px;">');
    html.push('<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;">');
    html.push('<div><div class="lit-badge lit-badge-accent">Kết quả chấm Rubric v' + escapeHtml(r.version || "3.0") + "</div>");
    html.push('<h3 style="margin:6px 0 2px 0;font-family:var(--lit-font-serif);font-size:21px;">' + escapeHtml(examModel ? examModel.title : "Bài làm Ngữ văn 10") + "</h3>");
    if (studentMeta && studentMeta.name) {
      html.push('<div style="font-size:12.5px;color:var(--lit-ink-muted);">Thí sinh: ' + escapeHtml(studentMeta.name) + (studentMeta.className ? " • Lớp " + escapeHtml(studentMeta.className) : "") + "</div>");
    }
    html.push("</div>");
    html.push('<div style="text-align:right;background:var(--lit-accent-soft);padding:10px 16px;border-radius:14px;">');
    html.push('<div style="font-size:11px;font-weight:700;color:var(--lit-accent);">ĐIỂM AI ƯỚC LƯỢNG THAM KHẢO</div>');
    html.push('<div style="font-family:var(--lit-font-serif);font-size:28px;font-weight:800;color:var(--lit-accent);">' + r.totalScore + " / " + r.maxScore + "đ</div>");
    html.push("</div></div>");
    html.push('<div class="lit-matrix-notice" style="margin-top:12px;margin-bottom:0;background:var(--lit-warn-bg);color:var(--lit-warn);">');
    html.push("<strong>Lưu ý minh bạch:</strong> " + escapeHtml(r.scoreDisclaimer) + "<br>");
    html.push("<span>" + escapeHtml(r.uncertaintyNote) + "</span>");
    html.push("</div></div>");

    // 2. Điểm từng tiêu chí
    html.push('<h4 style="margin:14px 0 8px 0;font-size:14px;">2. Bảng điểm chi tiết từng tiêu chí theo Rubric</h4>');
    (r.criteriaBreakdown || []).forEach(function (sec) {
      html.push('<div class="lit-vocab-card" style="margin-bottom:10px;">');
      html.push('<div style="display:flex;justify-content:space-between;font-weight:700;font-size:13.5px;margin-bottom:6px;"><span>' + escapeHtml(sec.sectionTitle) + '</span><span style="color:var(--lit-accent);">' + sec.score + " / " + sec.maxPoints + "đ</span></div>");
      if (sec.questions) {
        sec.questions.forEach(function (q) {
          html.push('<div style="padding:6px 0;border-top:1px dashed var(--lit-border);font-size:12.5px;">');
          html.push("<strong>Câu " + q.number + " (" + q.score + "/" + q.maxPoints + "đ)</strong>");
          if (q.needsTeacherReview) html.push(' <span class="lit-badge lit-badge-warn">Cần giáo viên xem xét</span>');
          html.push(": " + escapeHtml(q.feedback) + "</div>");
        });
      }
      if (sec.criteria) {
        sec.criteria.forEach(function (cr) {
          html.push('<div style="padding:6px 0;border-top:1px dashed var(--lit-border);font-size:12.5px;display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;">');
          html.push('<div style="flex:1;min-width:200px;"><strong>' + escapeHtml(cr.label) + ":</strong> " + escapeHtml(cr.rationale));
          if (cr.confidence === "low") html.push(' <span class="lit-badge lit-badge-warn">Ước lượng mở</span>');
          html.push('</div><div style="font-weight:700;">' + cr.score + " / " + cr.maxPoints + "đ</div></div>");
        });
      }
      html.push("</div>");
    });

    // 3. Nhận xét cụ thể
    html.push('<h4 style="margin:14px 0 6px 0;font-size:14px;">3. Nhận xét cụ thể</h4><ul style="margin:0 0 10px 18px;font-size:13px;line-height:1.6;">');
    (r.specificComments || []).forEach(function (c) { html.push("<li>" + escapeHtml(c) + "</li>"); });
    html.push("</ul>");

    // 4. Những đoạn làm tốt
    html.push('<h4 style="margin:12px 0 6px 0;font-size:14px;">4. Những câu / đoạn làm tốt</h4>');
    if ((r.strongPassages || []).length) {
      r.strongPassages.forEach(function (sp) {
        html.push('<div class="lit-diff-after" style="margin-bottom:6px;font-size:13px;"><strong>[' + escapeHtml(sp.part) + "]</strong> “" + escapeHtml(sp.text) + '”<div style="font-size:12px;margin-top:2px;">→ ' + escapeHtml(sp.reason) + "</div></div>");
      });
    } else {
      html.push('<div style="font-size:12.5px;color:var(--lit-ink-muted);margin-bottom:8px;">Chưa ghi nhận đoạn phân tích kết hợp dẫn chứng nổi bật; thử bổ sung trích dẫn ngắn kèm phân tích tác dụng.</div>');
    }

    // 5. Những đoạn cần sửa
    html.push('<h4 style="margin:12px 0 6px 0;font-size:14px;">5. Những câu / đoạn cần sửa</h4>');
    if ((r.weakPassages || []).length) {
      r.weakPassages.forEach(function (wp) {
        html.push('<div class="lit-diff-before" style="margin-bottom:6px;font-size:13px;"><strong>[' + escapeHtml(wp.part) + " • " + escapeHtml(wp.categoryLabel) + "]</strong> “" + escapeHtml(wp.text) + '”<div style="font-size:12px;margin-top:2px;">→ ' + escapeHtml(wp.reason) + "</div></div>");
      });
    } else {
      html.push('<div style="font-size:12.5px;color:var(--lit-ok);margin-bottom:8px;">Không có câu lỗi cấu trúc hay diễn đạt nghiêm trọng.</div>');
    }

    // 6. Lỗi nghiêm trọng
    html.push('<h4 style="margin:12px 0 6px 0;font-size:14px;">6. Lỗi nghiêm trọng</h4>');
    if ((r.seriousErrors || []).length) {
      html.push('<ul style="margin:0 0 10px 18px;font-size:13px;color:var(--lit-danger);">' + r.seriousErrors.map(function (se) { return "<li>" + escapeHtml(se) + "</li>"; }).join("") + "</ul>");
    } else {
      html.push('<div style="font-size:12.5px;color:var(--lit-ok);margin-bottom:8px;">Không phát hiện lỗi nghiêm trọng (lệch thể loại, lạc đề, câu thiếu chủ ngữ hoặc tách đoạn sai quy cách).</div>');
    }

    // 7. Hướng cải thiện
    html.push('<h4 style="margin:12px 0 6px 0;font-size:14px;">7. Hướng cải thiện</h4><ul style="margin:0 0 10px 18px;font-size:13px;line-height:1.6;">');
    (r.improvementDirections || []).forEach(function (imp) { html.push("<li>" + escapeHtml(imp) + "</li>"); });
    html.push("</ul>");

    // 8. Gợi ý viết lại câu / đoạn
    html.push('<h4 style="margin:12px 0 6px 0;font-size:14px;">8. Gợi ý viết lại một số câu (So sánh Trước — Sau)</h4>');
    if ((r.rewriteSuggestions || []).length) {
      r.rewriteSuggestions.forEach(function (rw) {
        html.push('<div class="lit-issue-card">');
        html.push('<div class="lit-badge">' + escapeHtml(rw.partLabel) + " • " + escapeHtml(rw.categoryLabel) + "</div>");
        html.push('<div class="lit-diff-before"><strong>Trước:</strong> ' + escapeHtml(rw.before) + "</div>");
        html.push('<div class="lit-diff-after"><strong>Gợi ý viết lại:</strong> ' + escapeHtml(rw.after) + "</div>");
        html.push('<div style="font-size:12px;color:var(--lit-ink-muted);"><em>Nguyên tắc:</em> ' + escapeHtml(rw.principle) + "</div>");
        html.push("</div>");
      });
    } else {
      html.push('<div style="font-size:12.5px;color:var(--lit-ink-muted);">Các câu văn hiện đã tương đối gọn rõ; có thể rà lại trong tab Sửa lỗi để nâng độ biểu cảm tinh tế hơn.</div>');
    }

    return html.join("");
  }

  function openEvaluationModal(examModel, report, studentMeta, stayInWorkspace) {
    var old = document.getElementById("litReportModal");
    if (old) old.remove();

    var overlay = document.createElement("div");
    overlay.id = "litReportModal";
    overlay.style.cssText = "position:fixed;inset:0;z-index:120;background:rgba(15,12,18,0.65);display:flex;align-items:center;justify-content:center;padding:16px;overflow-y:auto;";
    overlay.innerHTML = [
      '<div style="background:var(--lit-bg);color:var(--lit-ink);border:1px solid var(--lit-border-strong);border-radius:18px;max-width:860px;width:100%;max-height:90vh;display:flex;flex-direction:column;overflow:hidden;box-shadow:var(--lit-shadow);">',
      '  <div style="display:flex;justify-content:space-between;align-items:center;padding:14px 18px;background:var(--lit-surface);border-bottom:1px solid var(--lit-border);">',
      '    <strong style="font-family:var(--lit-font-serif);font-size:18px;">Báo cáo Chấm bài & Chẩn đoán Chi tiết</strong>',
      '    <button type="button" id="litCloseReportBtn" class="lit-btn lit-btn-sm">Đóng ✕</button>',
      "  </div>",
      '  <div style="padding:18px;overflow-y:auto;flex:1 1 auto;">' + buildEvaluationReportHtml(examModel, report, studentMeta) + "</div>",
      '  <div style="padding:12px 18px;background:var(--lit-surface);border-top:1px solid var(--lit-border);display:flex;justify-content:flex-end;gap:10px;">',
      stayInWorkspace ? '    <button type="button" id="litBackToEditBtn" class="lit-btn lit-btn-primary">Quay lại chỉnh sửa tương tác</button>' : "",
      '    <button type="button" id="litCloseReportBtn2" class="lit-btn">Xong</button>',
      "  </div>",
      "</div>"
    ].join("");
    document.body.appendChild(overlay);

    var close = function () { overlay.remove(); };
    overlay.querySelector("#litCloseReportBtn").addEventListener("click", close);
    overlay.querySelector("#litCloseReportBtn2").addEventListener("click", close);
    var editBtn = overlay.querySelector("#litBackToEditBtn");
    if (editBtn) {
      editBtn.addEventListener("click", function () {
        close();
        setLeftTab("fixer");
      });
    }
    overlay.addEventListener("click", function (e) { if (e.target === overlay) close(); });
  }

  // ==================== 6. LOBBY HUB: EXAM BANK, CONFIGURATOR, LEARNING MODE & VOCAB ====================

  var hubState = {
    activeTab: "bank",      // bank | configurator | learn | vocab
    filterGroup: "all",
    filterGenre: "all",
    activeLessonId: "xay_dung_luan_diem",
    vocabGroup: "all",
    vocabQuery: "",
    quizIdx: 0,
    quizSelected: null
  };

  function buildCustomConfiguredExam(opts) {
    var genre = opts.genre || "tho";
    var promptType = opts.promptType || "phan_tich_tho";
    var difficulty = opts.difficulty || "van_dung";
    var bank = (global.LITERATURE_EXAM_DATA || []).filter(function (ex) {
      return ex.reading && ex.genre === genre;
    });
    var sourceExam = bank.find(function (ex) { return ex.group === difficulty; }) || bank[0] || global.LITERATURE_EXAM_DATA[6];

    var ptMeta = (global.LITERATURE_PROMPT_TYPES || []).find(function (p) { return p.id === promptType; }) || { label: promptType };
    var grpMeta = (global.LITERATURE_EXAM_GROUPS || []).find(function (g) { return g.id === difficulty; }) || { label: difficulty };
    var genreLbl = genre === "tho" ? "Thơ" : (genre === "truyen" ? "Truyện" : "Văn bản nghị luận");

    var readingPts = Number(opts.readingPoints || 0);
    var paraPts = Number(opts.paragraphPoints || 0);
    var essayPts = Number(opts.essayPoints || 0);
    var totalPts = Number((readingPts + paraPts + essayPts).toFixed(2)) || 10;

    var qCount = Math.max(1, Math.min(sourceExam.reading.questions.length, Number(opts.readingCount || 4)));
    var srcQs = sourceExam.reading.questions.slice(0, qCount);
    var rawSum = srcQs.reduce(function (acc, q) { return acc + Number(q.points || 1); }, 0) || 1;
    var scaledQs = srcQs.map(function (q, idx) {
      return Object.assign({}, q, {
        number: idx + 1,
        points: Number(((Number(q.points || 1) / rawSum) * readingPts).toFixed(2))
      });
    });

    var customCode = "C4" + String(Date.now()).slice(-3);
    var textTitle = sourceExam.reading.textTitle;
    var topicInput = (opts.topicNote || "").trim() || (ptMeta.label + " — " + textTitle);

    var customExam = {
      code: customCode,
      title: "Đề tùy biến: " + ptMeta.label + " (" + genreLbl + " • " + opts.timeMinutes + " phút)",
      group: difficulty,
      groupLabel: grpMeta.label,
      genre: genre,
      genreLabel: genreLbl,
      promptType: promptType,
      promptTypeLabel: ptMeta.label,
      examCategory: "practice",
      examCategoryLabel: "Đề tự cấu hình luyện tập",
      matrixNote: "Đề luyện tập do người học tự cấu hình (" + opts.timeMinutes + " phút, tổng " + totalPts + "đ). Lưu ý: Không phải ma trận cố định chung của mọi trường.",
      timeMinutes: Number(opts.timeMinutes || 60),
      totalPoints: totalPts,
      difficulty: grpMeta.label,
      sourceMeta: sourceExam.sourceMeta,
      isCustom: true
    };

    if (readingPts > 0) {
      customExam.reading = {
        title: "Đọc hiểu văn bản",
        points: readingPts,
        textTitle: sourceExam.reading.textTitle,
        textAuthor: sourceExam.reading.textAuthor,
        textGenre: sourceExam.reading.textGenre,
        textContent: sourceExam.reading.textContent,
        questions: scaledQs
      };
    }
    if (paraPts > 0) {
      var pw = Number(opts.paragraphWords || 200);
      customExam.paragraph = {
        title: "Viết đoạn văn (~" + pw + " chữ)",
        points: paraPts,
        targetWords: pw,
        promptType: promptType,
        prompt: "Từ ngữ liệu \"" + textTitle + "\", viết đoạn văn (khoảng " + pw + " chữ) thực hiện yêu cầu: " + topicInput + ".",
        topic: topicInput,
        rubricType: "paragraph",
        keywords: (sourceExam.paragraph && sourceExam.paragraph.keywords) || (sourceExam.essay && sourceExam.essay.keywords) || [textTitle],
        artKeywords: ["hình ảnh", "chi tiết", "lập luận", "dẫn chứng", "biện pháp nghệ thuật"],
        criteria: (sourceExam.paragraph && sourceExam.paragraph.criteria) || ["Xác định trúng trọng tâm đoạn", "Dùng lý lẽ/bằng chứng gắn văn bản", "Đảm bảo hình thức 1 đoạn ~" + pw + " chữ"]
      };
    }
    if (essayPts > 0) {
      var ew = Number(opts.essayWords || 500);
      customExam.essay = {
        title: "Viết bài văn (" + ptMeta.label + ", ~" + ew + " chữ)",
        points: essayPts,
        targetWords: ew,
        promptType: promptType,
        prompt: "Viết bài văn nghị luận (khoảng " + ew + " chữ) về yêu cầu: " + topicInput + " (gắn với văn bản \"" + textTitle + "\" hoặc vấn đề gợi mở).",
        topic: topicInput,
        rubricType: "essay",
        keywords: (sourceExam.essay && sourceExam.essay.keywords) || (sourceExam.paragraph && sourceExam.paragraph.keywords) || [textTitle],
        artKeywords: ["mở bài", "luận điểm", "phân tích chiều sâu", "dẫn chứng", "phản biện", "liên kết đoạn", "kết bài"],
        criteria: (sourceExam.essay && sourceExam.essay.criteria) || ["Xác định đúng vấn đề", "Bố cục 3 phần nhiều đoạn rõ ràng", "Phân tích sâu kèm dẫn chứng chọn lọc"]
      };
    }

    DraftStore.saveCustomExam(customExam);
    return customExam;
  }

  var LobbyHub = {
    render: function (containerEl, callbacks) {
      if (!containerEl) return;
      var cb = callbacks || {};
      var allExams = (global.LITERATURE_EXAM_DATA || []).concat(DraftStore.getCustomExams());
      var draftMap = DraftStore.listSavedDraftCodes();
      var activeSession = DraftStore.getActiveSession();

      var html = [];
      // 1. Editorial Hero Banner
      html.push('<section class="lit-hero">');
      html.push('<div class="lit-hero-kicker">HELIORA ATELIER • NGỮ VĂN LỚP 10</div>');
      html.push('<h2 class="lit-hero-title">Không gian Đọc hiểu, Viết học thuật & Nâng cấp Diễn đạt</h2>');
      html.push('<p class="lit-hero-sub">24 mã đề phân tầng từ Cơ bản đến Mô phỏng cuối kỳ đủ cả 3 thể loại Thơ – Truyện – Văn bản nghị luận, tích hợp Rubric chấm đa chiều, Trình sửa 15 nhóm lỗi từng câu (So sánh Trước/Sau), Kho từ vựng Ngữ Văn và 11 bài luyện kỹ năng viết.</p>');
      html.push('<div class="lit-hero-actions">');
      html.push('<button type="button" class="lit-btn lit-btn-primary" data-lithub-tab="bank">📚 Ngân hàng 24 đề</button>');
      html.push('<button type="button" class="lit-btn" data-lithub-tab="configurator">⚙ Tự cấu hình đề thi</button>');
      html.push('<button type="button" class="lit-btn" data-lithub-tab="learn">✦ Học cách viết tốt hơn (11 kỹ năng)</button>');
      html.push('<button type="button" class="lit-btn" data-lithub-tab="vocab">📖 Vocabulary Universe</button>');
      html.push("</div></section>");

      // Active unfinished session restore notice
      if (activeSession && activeSession.examCode) {
        var acExam = findExamByCode(activeSession.examCode);
        var acWords = (draftMap[activeSession.examCode] && draftMap[activeSession.examCode].wordCount) || 0;
        if (acExam) {
          html.push('<div class="lit-draft-banner">');
          html.push('<div><strong>Bạn đang có bản nháp chưa nộp: Mã ' + escapeHtml(acExam.code) + " — " + escapeHtml(acExam.title) + "</strong><div style=\"font-size:12.5px;color:var(--lit-ink-muted);\">Đã lưu " + acWords + " chữ gần nhất lúc " + formatTimeClock(activeSession.updatedAt) + ".</div></div>");
          html.push('<div style="display:flex;gap:8px;"><button type="button" id="litResumeActiveBtn" class="lit-btn lit-btn-primary">Tiếp tục viết ngay →</button><button type="button" id="litDismissSessionBtn" class="lit-btn lit-btn-sm">Bỏ qua</button></div>');
          html.push("</div>");
        }
      }

      // Navigation tabs
      html.push('<div class="lit-hub-tabs">');
      [
        { id: "bank", label: "Ngân hàng đề (24 mã)" },
        { id: "configurator", label: "Tùy biến cấu trúc đề" },
        { id: "learn", label: "Learning Mode (11 kỹ năng)" },
        { id: "vocab", label: "Vocabulary Universe" }
      ].forEach(function (t) {
        html.push('<button type="button" class="lit-hub-tab ' + (hubState.activeTab === t.id ? "is-active" : "") + '" data-lithub-tab="' + t.id + '">' + t.label + "</button>");
      });
      html.push("</div>");

      // TAB 1: BANK
      if (hubState.activeTab === "bank") {
        html.push('<div class="lit-filter-bar">');
        html.push('<div class="lit-chip-row"><span style="font-size:12px;font-weight:700;margin-right:4px;">Nhóm đề:</span>');
        (global.LITERATURE_EXAM_GROUPS || []).forEach(function (g) {
          html.push('<button type="button" class="lit-chip ' + (hubState.filterGroup === g.id ? "is-active" : "") + '" data-litgrp="' + g.id + '">' + escapeHtml(g.label) + "</button>");
        });
        html.push("</div>");
        html.push('<div class="lit-chip-row"><span style="font-size:12px;font-weight:700;margin-right:4px;">Thể loại:</span>');
        (global.LITERATURE_GENRES || []).forEach(function (gn) {
          html.push('<button type="button" class="lit-chip ' + (hubState.filterGenre === gn.id ? "is-active" : "") + '" data-litgen="' + gn.id + '">' + escapeHtml(gn.label) + "</button>");
        });
        html.push("</div></div>");

        var filtered = allExams.filter(function (ex) {
          if (hubState.filterGroup !== "all" && ex.group !== hubState.filterGroup) return false;
          if (hubState.filterGenre !== "all" && ex.genre !== hubState.filterGenre && ex.secondaryGenre !== hubState.filterGenre) return false;
          return true;
        });

        html.push('<div class="lit-exam-grid">');
        filtered.forEach(function (ex) {
          var dInfo = draftMap[ex.code];
          var catBadge = ex.examCategory === "reference" ? "lit-badge-warn" : "lit-badge-accent";
          html.push('<article class="lit-exam-card">');
          html.push("<div>");
          html.push('<div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:6px;">');
          html.push('<span class="lit-badge ' + catBadge + '">Mã ' + escapeHtml(ex.code) + "</span>");
          html.push('<span class="lit-badge">' + escapeHtml(ex.groupLabel || ex.difficulty || "") + "</span>");
          html.push('<span class="lit-badge">' + escapeHtml(ex.genreLabel || "Thơ") + "</span>");
          if (dInfo) html.push('<span class="lit-badge lit-badge-ok">Nháp: ' + dInfo.wordCount + " chữ</span>");
          html.push("</div>");
          html.push('<h3 class="lit-exam-card-title">' + escapeHtml(ex.title) + "</h3>");
          html.push('<div class="lit-exam-meta">' + escapeHtml(ex.examCategoryLabel || "Đề luyện tập") + " • " + (ex.timeMinutes || 45) + " phút • " + escapeHtml(ex.promptTypeLabel || "") + "</div>");
          html.push("</div>");
          html.push('<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding-top:8px;border-top:1px dashed var(--lit-border);">');
          html.push('<span style="font-size:11.5px;color:var(--lit-ink-soft);">' + ([ex.reading && "Đọc hiểu", ex.paragraph && "Đoạn văn", ex.essay && "Bài văn"].filter(Boolean).join(" + ") || (ex.part1 ? "2 Đoạn văn" : "")) + "</span>");
          html.push('<button type="button" class="lit-btn lit-btn-sm lit-btn-primary" data-lit-start="' + escapeHtml(ex.code) + '">' + (dInfo ? "Viết tiếp →" : "Làm đề →") + "</button>");
          html.push("</div></article>");
        });
        html.push("</div>");
      }

      // TAB 2: CONFIGURATOR
      else if (hubState.activeTab === "configurator") {
        html.push('<div class="lit-panel-card">');
        html.push('<div class="lit-badge lit-badge-accent">Tùy biến linh hoạt — Không áp đặt một ma trận cứng duy nhất</div>');
        html.push('<h3 style="font-family:var(--lit-font-serif);font-size:21px;margin:8px 0 4px 0;">Tạo đề Ngữ Văn 10 theo mục tiêu rèn luyện</h3>');
        html.push('<p style="font-size:13px;color:var(--lit-ink-muted);margin:0;">Chọn thể loại ngữ liệu, kiểu bài viết, cấu trúc 1–3 phần, phân bổ điểm, dung lượng và thời gian làm bài riêng.</p>');
        html.push('<div class="lit-config-grid">');
        html.push('<div class="lit-field"><label>Thể loại ngữ liệu</label><select id="cfgGenre"><option value="tho">Thơ</option><option value="truyen">Truyện ngắn</option><option value="nghi_luan">Văn bản nghị luận</option></select></div>');
        html.push('<div class="lit-field"><label>Kiểu yêu cầu bài viết</label><select id="cfgPromptType">' + (global.LITERATURE_PROMPT_TYPES || []).map(function (p) { return '<option value="' + p.id + '">' + escapeHtml(p.label) + "</option>"; }).join("") + "</select></div>");
        html.push('<div class="lit-field"><label>Mức độ nguồn ngữ liệu</label><select id="cfgDifficulty"><option value="co_ban">Cơ bản</option><option value="thong_hieu">Thông hiểu</option><option value="van_dung" selected>Vận dụng</option><option value="van_dung_cao">Vận dụng cao</option></select></div>');
        html.push('<div class="lit-field"><label>Thời gian làm bài (phút)</label><select id="cfgTime"><option value="30">30 phút</option><option value="45">45 phút</option><option value="60" selected>60 phút</option><option value="75">75 phút</option><option value="90">90 phút</option></select></div>');
        html.push('<div class="lit-field"><label>Phần I Đọc hiểu — Số câu / Điểm</label><div style="display:flex;gap:8px;"><select id="cfgReadCount"><option value="3">3 câu</option><option value="4" selected>4 câu</option><option value="5">5 câu</option></select><select id="cfgReadPts"><option value="0">Không gồm (0đ)</option><option value="3">3.0đ</option><option value="4" selected>4.0đ</option><option value="6">6.0đ</option></select></div></div>');
        html.push('<div class="lit-field"><label>Phần II Đoạn văn — Dung lượng / Điểm</label><div style="display:flex;gap:8px;"><select id="cfgParaWords"><option value="150">~150 chữ</option><option value="200" selected>~200 chữ</option></select><select id="cfgParaPts"><option value="0">Không gồm (0đ)</option><option value="2" selected>2.0đ</option><option value="4">4.0đ</option></select></div></div>');
        html.push('<div class="lit-field"><label>Phần III Bài văn — Dung lượng / Điểm</label><div style="display:flex;gap:8px;"><select id="cfgEssayWords"><option value="400">~400 chữ</option><option value="500" selected>~500 chữ</option><option value="600">~600 chữ</option></select><select id="cfgEssayPts"><option value="0">Không gồm (0đ)</option><option value="4" selected>4.0đ</option><option value="5">5.0đ</option><option value="6">6.0đ</option></select></div></div>');
        html.push('<div class="lit-field"><label>Chủ đề / Trọng tâm tùy chọn (để trống nếu dùng mặc định)</label><input id="cfgTopicNote" type="text" placeholder="Ví dụ: Vẻ đẹp lòng bao dung / Phân tích chi tiết biểu tượng..."></div>');
        html.push("</div>");
        html.push('<div style="margin-top:16px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">');
        html.push('<span id="cfgTotalPreview" style="font-size:13px;font-weight:700;color:var(--lit-accent);">Tổng điểm cấu hình: 10.0đ • 60 phút</span>');
        html.push('<button type="button" id="cfgCreateStartBtn" class="lit-btn lit-btn-primary">Tạo đề & Vào phòng viết →</button>');
        html.push("</div></div>");
      }

      // TAB 3: LEARNING MODE (11 SKILLS)
      else if (hubState.activeTab === "learn") {
        var lessons = global.LITERATURE_LESSONS || [];
        var curLesson = lessons.find(function (l) { return l.id === hubState.activeLessonId; }) || lessons[0];
        var savedPractice = localStorage.getItem(LEARN_DRAFT_PREFIX + (curLesson ? curLesson.id : "")) || "";

        html.push('<div class="lit-lesson-layout">');
        html.push('<aside class="lit-lesson-nav">');
        lessons.forEach(function (ls) {
          html.push('<button type="button" class="lit-lesson-nav-btn ' + (ls.id === curLesson.id ? "is-active" : "") + '" data-lesson-id="' + ls.id + '">' + ls.number + ". " + escapeHtml(ls.title) + "</button>");
        });
        html.push("</aside>");

        if (curLesson) {
          html.push('<div class="lit-panel-card" style="display:flex;flex-direction:column;gap:12px;">');
          html.push('<div><span class="lit-badge lit-badge-accent">Kỹ năng #' + curLesson.number + " • " + escapeHtml(curLesson.badge) + "</span>");
          html.push('<h3 style="font-family:var(--lit-font-serif);font-size:22px;margin:6px 0 4px 0;">' + escapeHtml(curLesson.title) + "</h3>");
          html.push('<p style="margin:0;font-size:13.5px;color:var(--lit-ink-muted);">' + escapeHtml(curLesson.summary) + "</p></div>");

          html.push('<div class="lit-vocab-card"><strong>Nguyên tắc tư duy viết (không học thuộc mẫu):</strong><ul style="margin:6px 0 0 18px;padding:0;font-size:13px;line-height:1.6;">' + curLesson.corePrinciples.map(function (p) { return "<li>" + escapeHtml(p) + "</li>"; }).join("") + "</ul></div>");

          html.push('<div class="lit-diff-before"><strong>Ví dụ còn yếu:</strong><div style="margin-top:4px;">' + escapeHtml(curLesson.weakDraft) + "</div></div>");
          html.push('<div class="lit-vocab-card"><strong>Phân tích lỗi cụ thể:</strong><ul style="margin:6px 0 0 18px;padding:0;font-size:12.5px;line-height:1.55;">' + curLesson.errorAnalysis.map(function (e) { return "<li><strong>" + escapeHtml(e.issue) + ":</strong> " + escapeHtml(e.detail) + "</li>"; }).join("") + "</ul></div>");

          html.push('<div class="lit-diff-after"><strong>Phiên bản cải thiện:</strong><div style="margin-top:4px;">' + escapeHtml(curLesson.upgradedVersion) + '</div><ul style="margin:6px 0 0 18px;padding:0;font-size:12.5px;">' + curLesson.whyBetter.map(function (w) { return "<li>" + escapeHtml(w) + "</li>"; }).join("") + "</ul></div>");

          html.push('<div class="lit-task-card" style="background:var(--lit-surface-2);">');
          html.push("<strong>Thực hành ngay:</strong> " + escapeHtml(curLesson.practicePrompt));
          html.push('<div style="font-size:12px;color:var(--lit-ink-muted);">Gợi ý: ' + escapeHtml(curLesson.practiceHint) + "</div>");
          html.push('<textarea id="litLearnPracticeInput" class="lit-textarea is-reading-ans" style="min-height:130px;" placeholder="Viết đoạn thực hành của em tại đây để máy phân tích lỗi câu..."></textarea>');
          html.push('<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;"><span style="font-size:12px;">Tự kiểm: ' + escapeHtml((curLesson.selfCheckCriteria || []).join(" | ")) + '</span><button type="button" id="litLearnCheckBtn" class="lit-btn lit-btn-sm lit-btn-primary">Kiểm tra lỗi & So sánh</button></div>');
          html.push('<div id="litLearnFeedbackOut"></div>');
          html.push("</div>");
          html.push("</div>");
        }
        html.push("</div>");
      }

      // TAB 4: STANDALONE VOCABULARY UNIVERSE
      else if (hubState.activeTab === "vocab") {
        var vocab = global.LITERATURE_VOCAB || { categories: [], entries: [], contextPractices: [] };
        var favs = getVocabFavs();
        var q = (hubState.vocabQuery || "").trim().toLowerCase();
        var vList = vocab.entries.filter(function (e) {
          if (hubState.vocabGroup !== "all" && e.group !== hubState.vocabGroup) return false;
          if (q && (e.term + " " + e.meaning + " " + e.context).toLowerCase().indexOf(q) < 0) return false;
          return true;
        });

        html.push('<div class="lit-panel-card">');
        html.push('<h3 style="font-family:var(--lit-font-serif);font-size:21px;margin:0 0 6px 0;">Vocabulary Universe — Kho Từ Vựng Ngữ Văn 10</h3>');
        html.push('<p style="font-size:13px;color:var(--lit-ink-muted);margin:0 0 12px 0;">Học cách dùng từ chuẩn xác, đúng sắc thái, tránh lạm dụng từ hoa mỹ sáo rỗng (' + vocab.entries.length + " mục từ chuyên sâu + bài tập ngữ cảnh).</p>");
        html.push('<div style="display:flex;gap:8px;margin-bottom:10px;flex-wrap:wrap;"><input id="litHubVocabSearch" type="search" value="' + escapeHtml(hubState.vocabQuery) + '" placeholder="Tìm từ, sắc thái hoặc chủ đề..." style="flex:1;min-width:200px;padding:8px 12px;border-radius:10px;border:1px solid var(--lit-border-strong);background:var(--lit-paper);color:var(--lit-ink);"></div>');
        html.push('<div class="lit-chip-row" style="margin-bottom:14px;">');
        html.push('<button type="button" class="lit-chip ' + (hubState.vocabGroup === "all" ? "is-active" : "") + '" data-hub-vgrp="all">Tất cả</button>');
        vocab.categories.forEach(function (c) {
          html.push('<button type="button" class="lit-chip ' + (hubState.vocabGroup === c.id ? "is-active" : "") + '" data-hub-vgrp="' + c.id + '">' + escapeHtml(c.label) + "</button>");
        });
        html.push("</div>");

        // Context exercise widget
        if (vocab.contextPractices && vocab.contextPractices.length) {
          var qz = vocab.contextPractices[hubState.quizIdx % vocab.contextPractices.length];
          html.push('<div class="lit-vocab-card" style="background:var(--lit-accent-soft);margin-bottom:16px;">');
          html.push('<div style="display:flex;justify-content:space-between;align-items:center;"><strong>Bài tập dùng từ đúng ngữ cảnh (' + (hubState.quizIdx % vocab.contextPractices.length + 1) + "/" + vocab.contextPractices.length + ')</strong><button type="button" id="litVocabNextQuiz" class="lit-btn lit-btn-sm">Câu khác →</button></div>');
          html.push('<div style="font-size:13.5px;margin:4px 0;">' + escapeHtml(qz.sentence) + "</div>");
          html.push('<div style="display:flex;flex-wrap:wrap;gap:6px;">' + qz.options.map(function (op, oi) {
            var cls = hubState.quizSelected === null ? "lit-btn lit-btn-sm" : (oi === qz.correctIndex ? "lit-btn lit-btn-sm lit-btn-primary" : (oi === hubState.quizSelected ? "lit-btn lit-btn-sm" : "lit-btn lit-btn-sm"));
            return '<button type="button" class="' + cls + '" data-qz-opt="' + oi + '">' + escapeHtml(op) + "</button>";
          }).join("") + "</div>");
          if (hubState.quizSelected !== null) {
            var isRight = hubState.quizSelected === qz.correctIndex;
            html.push('<div style="font-size:12.5px;padding:8px;border-radius:8px;background:' + (isRight ? "var(--lit-ok-bg)" : "var(--lit-warn-bg)") + ';margin-top:4px;"><strong>' + (isRight ? "Chính xác!" : "Cần cân nhắc lại:") + "</strong> " + escapeHtml(qz.explanation) + "</div>");
          }
          html.push("</div>");
        }

        html.push('<div class="lit-exam-grid">');
        vList.slice(0, 24).forEach(function (e) {
          html.push('<div class="lit-vocab-card">');
          html.push('<div style="display:flex;justify-content:space-between;align-items:center;"><span class="lit-vocab-term">' + escapeHtml(e.term) + '</span><button type="button" class="lit-btn lit-btn-sm" data-hub-vfav="' + e.id + '">' + (favs.has(e.id) ? "★ Đã lưu" : "☆ Lưu") + "</button></div>");
          html.push('<div style="font-size:13px;">' + escapeHtml(e.meaning) + "</div>");
          html.push('<div style="font-size:12px;color:var(--lit-ink-muted);"><em>Sắc thái:</em> ' + escapeHtml(e.nuance) + "</div>");
          html.push('<div style="font-size:12px;font-style:italic;">“' + escapeHtml(e.example) + '”</div>');
          if (e.avoidWhen) html.push('<div class="lit-vocab-avoid"><strong>Lưu ý:</strong> ' + escapeHtml(e.avoidWhen) + "</div>");
          html.push("</div>");
        });
        html.push("</div></div>");
      }

      containerEl.innerHTML = html.join("");

      // Bind Hub Events cleanly
      containerEl.querySelectorAll("[data-lithub-tab]").forEach(function (b) {
        b.addEventListener("click", function () {
          hubState.activeTab = b.getAttribute("data-lithub-tab");
          LobbyHub.render(containerEl, cb);
        });
      });

      var resBtn = containerEl.querySelector("#litResumeActiveBtn");
      if (resBtn && activeSession && cb.startExam) {
        resBtn.addEventListener("click", function () { cb.startExam(activeSession.examCode, true); });
      }
      var disBtn = containerEl.querySelector("#litDismissSessionBtn");
      if (disBtn) {
        disBtn.addEventListener("click", function () {
          DraftStore.clearActiveSession();
          LobbyHub.render(containerEl, cb);
        });
      }

      containerEl.querySelectorAll("[data-litgrp]").forEach(function (b) {
        b.addEventListener("click", function () { hubState.filterGroup = b.getAttribute("data-litgrp"); LobbyHub.render(containerEl, cb); });
      });
      containerEl.querySelectorAll("[data-litgen]").forEach(function (b) {
        b.addEventListener("click", function () { hubState.filterGenre = b.getAttribute("data-litgen"); LobbyHub.render(containerEl, cb); });
      });
      containerEl.querySelectorAll("[data-lit-start]").forEach(function (b) {
        b.addEventListener("click", function () {
          if (cb.startExam) cb.startExam(b.getAttribute("data-lit-start"));
        });
      });

      // Configurator events
      var cfgCreate = containerEl.querySelector("#cfgCreateStartBtn");
      if (cfgCreate) {
        var updatePreview = function () {
          var rp = Number((containerEl.querySelector("#cfgReadPts") || {}).value || 0);
          var pp = Number((containerEl.querySelector("#cfgParaPts") || {}).value || 0);
          var ep = Number((containerEl.querySelector("#cfgEssayPts") || {}).value || 0);
          var tm = Number((containerEl.querySelector("#cfgTime") || {}).value || 60);
          var prev = containerEl.querySelector("#cfgTotalPreview");
          if (prev) prev.textContent = "Tổng điểm cấu hình: " + (rp + pp + ep).toFixed(1) + "đ • " + tm + " phút";
        };
        ["#cfgReadPts", "#cfgParaPts", "#cfgEssayPts", "#cfgTime"].forEach(function (sel) {
          var el = containerEl.querySelector(sel);
          if (el) el.addEventListener("change", updatePreview);
        });
        cfgCreate.addEventListener("click", function () {
          var rp = Number(containerEl.querySelector("#cfgReadPts").value || 0);
          var pp = Number(containerEl.querySelector("#cfgParaPts").value || 0);
          var ep = Number(containerEl.querySelector("#cfgEssayPts").value || 0);
          if (rp + pp + ep <= 0) {
            alert("Hãy chọn ít nhất 1 phần thi có điểm lớn hơn 0.");
            return;
          }
          var custom = buildCustomConfiguredExam({
            genre: containerEl.querySelector("#cfgGenre").value,
            promptType: containerEl.querySelector("#cfgPromptType").value,
            difficulty: containerEl.querySelector("#cfgDifficulty").value,
            timeMinutes: Number(containerEl.querySelector("#cfgTime").value),
            readingCount: Number(containerEl.querySelector("#cfgReadCount").value),
            readingPoints: rp,
            paragraphWords: Number(containerEl.querySelector("#cfgParaWords").value),
            paragraphPoints: pp,
            essayWords: Number(containerEl.querySelector("#cfgEssayWords").value),
            essayPoints: ep,
            topicNote: containerEl.querySelector("#cfgTopicNote").value
          });
          if (cb.startExam) cb.startExam(custom.code);
        });
      }

      // Learning mode events
      containerEl.querySelectorAll("[data-lesson-id]").forEach(function (b) {
        b.addEventListener("click", function () {
          hubState.activeLessonId = b.getAttribute("data-lesson-id");
          LobbyHub.render(containerEl, cb);
        });
      });
      var learnInput = containerEl.querySelector("#litLearnPracticeInput");
      if (learnInput) {
        learnInput.value = localStorage.getItem(LEARN_DRAFT_PREFIX + hubState.activeLessonId) || "";
        learnInput.addEventListener("input", function () {
          localStorage.setItem(LEARN_DRAFT_PREFIX + hubState.activeLessonId, learnInput.value);
        });
        var learnChk = containerEl.querySelector("#litLearnCheckBtn");
        var learnOut = containerEl.querySelector("#litLearnFeedbackOut");
        if (learnChk && learnOut && global.LiteratureGrader) {
          learnChk.addEventListener("click", function () {
            var res = global.LiteratureGrader.analyzeSentences(learnInput.value, {});
            var wc = global.LiteratureGrader.countWords(learnInput.value);
            if (!res.issues.length) {
              learnOut.innerHTML = '<div class="lit-diff-after" style="margin-top:8px;">Đã kiểm tra ' + wc + " chữ: không phát hiện lỗi câu rõ nét! Hãy đối chiếu thêm tiêu chí tự kiểm tra của bài học.</div>";
            } else {
              learnOut.innerHTML = '<div style="margin-top:8px;">' + res.issues.map(function (it) {
                return '<div class="lit-issue-card"><span class="lit-badge lit-badge-warn">Câu #' + it.sentenceNumber + " • " + escapeHtml(it.categoryLabel) + "</span><div style=\"font-size:12.5px;\">" + escapeHtml(it.whyWeak) + '</div><div class="lit-diff-after"><strong>Gợi ý sửa:</strong> ' + escapeHtml(it.suggestedRewrite) + "</div></div>";
              }).join("") + "</div>";
            }
          });
        }
      }

      // Vocab hub events
      var hvSearch = containerEl.querySelector("#litHubVocabSearch");
      if (hvSearch) {
        var hvComposing = false;
        var applyHubVSearch = function () {
          if (hvComposing) return;
          hubState.vocabQuery = hvSearch.value;
          var pos = hvSearch.selectionStart;
          LobbyHub.render(containerEl, cb);
          var ref = containerEl.querySelector("#litHubVocabSearch");
          if (ref) { ref.focus(); ref.setSelectionRange(pos, pos); }
        };
        hvSearch.addEventListener("compositionstart", function () { hvComposing = true; });
        hvSearch.addEventListener("compositionend", function () { hvComposing = false; applyHubVSearch(); });
        hvSearch.addEventListener("input", applyHubVSearch);
      }
      containerEl.querySelectorAll("[data-hub-vgrp]").forEach(function (b) {
        b.addEventListener("click", function () { hubState.vocabGroup = b.getAttribute("data-hub-vgrp"); LobbyHub.render(containerEl, cb); });
      });
      containerEl.querySelectorAll("[data-hub-vfav]").forEach(function (b) {
        b.addEventListener("click", function () { toggleVocabFav(b.getAttribute("data-hub-vfav")); LobbyHub.render(containerEl, cb); });
      });
      containerEl.querySelectorAll("[data-qz-opt]").forEach(function (b) {
        b.addEventListener("click", function () { hubState.quizSelected = Number(b.getAttribute("data-qz-opt")); LobbyHub.render(containerEl, cb); });
      });
      var nextQz = containerEl.querySelector("#litVocabNextQuiz");
      if (nextQz) {
        nextQz.addEventListener("click", function () { hubState.quizIdx++; hubState.quizSelected = null; LobbyHub.render(containerEl, cb); });
      }
    }
  };

  global.LiteratureStudio = {
    DraftStore: DraftStore,
    Workspace: Workspace,
    LobbyHub: LobbyHub,
    findExamByCode: findExamByCode,
    buildEvaluationReportHtml: buildEvaluationReportHtml,
    openEvaluationModal: openEvaluationModal
  };
})(window);
