/* =====================================================================
   DARK ARTS OF SCHOOL SCIENCE — Local-First Persistence Layer
   Stores bookmarks, mastery state, personal notes, practice & recents
   ===================================================================== */
(function (root) {
  'use strict';

  var KEY = 'edu_vault_v2';
  var LEGACY_SOLVED = 'v_sol';

  function loadState() {
    var base = {
      bookmarks: {},
      status: {}, // id -> 'understood' | 'review'
      notes: {},
      recent: [],
      solvedPractice: {} // practiceId -> true
    };
    try {
      var raw = root.localStorage && root.localStorage.getItem(KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          base.bookmarks = parsed.bookmarks || {};
          base.status = parsed.status || {};
          base.notes = parsed.notes || {};
          base.recent = Array.isArray(parsed.recent) ? parsed.recent : [];
          base.solvedPractice = parsed.solvedPractice || {};
        }
      }
      var old = root.localStorage && root.localStorage.getItem(LEGACY_SOLVED);
      if (old) {
        var arr = JSON.parse(old);
        if (Array.isArray(arr)) {
          arr.forEach(function (id) { base.solvedPractice[id] = true; });
        }
      }
    } catch (err) {
      // Safe fallback to in-memory state when storage unavailable
    }
    return base;
  }

  function saveState(st) {
    try {
      if (root.localStorage) {
        root.localStorage.setItem(KEY, JSON.stringify(st));
      }
    } catch (err) {
      // Ignore quota / private browsing failure cleanly
    }
  }

  var state = loadState();

  function isBookmarked(id) { return Boolean(state.bookmarks[id]); }
  function toggleBookmark(id) {
    if (state.bookmarks[id]) delete state.bookmarks[id];
    else state.bookmarks[id] = Date.now();
    saveState(state);
    return isBookmarked(id);
  }

  function getStatus(id) { return state.status[id] || ''; }
  function setStatus(id, val) {
    if (!val || state.status[id] === val) delete state.status[id];
    else state.status[id] = val;
    saveState(state);
    return getStatus(id);
  }

  function getNote(id) { return state.notes[id] || ''; }
  function setNote(id, text) {
    var trimmed = String(text || '');
    if (!trimmed.trim()) delete state.notes[id];
    else state.notes[id] = trimmed;
    saveState(state);
  }

  function recordView(id) {
    if (!id) return;
    state.recent = [id].concat(state.recent.filter(function (x) { return x !== id; })).slice(0, 14);
    saveState(state);
  }
  function getRecent() { return state.recent.slice(); }

  function isPracticeSolved(pid) { return Boolean(state.solvedPractice[pid]); }
  function markPracticeSolved(pid) {
    if (!pid) return;
    state.solvedPractice[pid] = true;
    saveState(state);
  }

  function countEntrySolved(entry) {
    var list = (entry && entry.practice) || [];
    var done = 0;
    for (var i = 0; i < list.length; i++) {
      if (state.solvedPractice[list[i].id]) done++;
    }
    return { done: done, total: list.length };
  }

  function getCounts() {
    var bm = Object.keys(state.bookmarks).length;
    var understood = 0, review = 0;
    Object.keys(state.status).forEach(function (k) {
      if (state.status[k] === 'understood') understood++;
      else if (state.status[k] === 'review') review++;
    });
    var noted = Object.keys(state.notes).length;
    var pracDone = Object.keys(state.solvedPractice).length;
    return { bookmarks: bm, understood: understood, review: review, noted: noted, practiceSolved: pracDone };
  }

  function clearAll() {
    state = { bookmarks: {}, status: {}, notes: {}, recent: [], solvedPractice: {} };
    saveState(state);
  }

  root.VaultStorage = {
    isBookmarked: isBookmarked,
    toggleBookmark: toggleBookmark,
    getStatus: getStatus,
    setStatus: setStatus,
    getNote: getNote,
    setNote: setNote,
    recordView: recordView,
    getRecent: getRecent,
    isPracticeSolved: isPracticeSolved,
    markPracticeSolved: markPracticeSolved,
    countEntrySolved: countEntrySolved,
    getCounts: getCounts,
    clearAll: clearAll
  };
})(typeof window !== 'undefined' ? window : globalThis);
