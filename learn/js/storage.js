// learn/js/storage.js
// Offline Storage & Progress Manager for Physics 10 (Bài 8 - 12 GDPT 2018)
// Uses isolated prefix 'vl10_*' with schema versioning and try/catch error shielding

(function() {
  'use strict';

  const PREFIX = 'vl10_';
  const CURRENT_VERSION = 1;

  // Safe localStorage helper
  const SafeStorage = {
    isAvailable: function() {
      try {
        const testKey = '__vl10_test__';
        window.localStorage.setItem(testKey, '1');
        window.localStorage.removeItem(testKey);
        return true;
      } catch (e) {
        return false;
      }
    },

    get: function(key, defaultVal) {
      if (!this.isAvailable()) return defaultVal;
      try {
        const raw = window.localStorage.getItem(PREFIX + key);
        return raw !== null ? JSON.parse(raw) : defaultVal;
      } catch (e) {
        console.warn('[VL10Storage] Read error for key:', key, e);
        return defaultVal;
      }
    },

    set: function(key, val) {
      if (!this.isAvailable()) return false;
      try {
        window.localStorage.setItem(PREFIX + key, JSON.stringify(val));
        if (window.CloudAuth && typeof window.CloudAuth.scheduleSync === 'function') {
          window.CloudAuth.scheduleSync();
        }
        return true;
      } catch (e) {
        console.warn('[VL10Storage] Write error for key:', key, e);
        return false;
      }
    },

    remove: function(key) {
      if (!this.isAvailable()) return false;
      try {
        window.localStorage.removeItem(PREFIX + key);
        return true;
      } catch (e) {
        return false;
      }
    }
  };

  // Initialize schema if first run
  function initSchema() {
    const version = SafeStorage.get('version', 0);
    if (version < CURRENT_VERSION) {
      SafeStorage.set('version', CURRENT_VERSION);
      if (!SafeStorage.get('progress', null)) SafeStorage.set('progress', {});
      if (!SafeStorage.get('leitner', null)) SafeStorage.set('leitner', {});
      if (!SafeStorage.get('stats', null)) {
        SafeStorage.set('stats', {
          totalSolved: 0,
          totalCorrect: 0,
          streakDays: 1,
          lastActiveDate: new Date().toISOString().slice(0, 10)
        });
      }
    }
  }

  initSchema();

  // Public VL10 Storage API
  window.VL10_STORAGE = {
    // Record question attempt
    recordAttempt: function(qKey, isCorrect, chosenAns, hintLevelUsed) {
      const progress = SafeStorage.get('progress', {});
      const existing = progress[qKey] || {
        solved: false,
        correct: false,
        attempts: 0,
        lastAttempt: 0,
        hintLevelUsed: 0,
        history: []
      };

      existing.solved = true;
      existing.correct = isCorrect;
      existing.attempts += 1;
      existing.lastAttempt = Date.now();
      existing.hintLevelUsed = Math.max(existing.hintLevelUsed || 0, hintLevelUsed || 0);
      existing.history = existing.history || [];
      existing.history.push({
        timestamp: Date.now(),
        correct: isCorrect,
        chosen: chosenAns,
        hintLevel: hintLevelUsed
      });

      progress[qKey] = existing;
      SafeStorage.set('progress', progress);

      // Update Leitner box if incorrect or correct
      this.updateLeitner(qKey, isCorrect, chosenAns);

      // Update general stats
      this.updateDailyStats(isCorrect);

      return existing;
    },

    // Leitner Spaced Repetition (Box 1: 1 day, Box 2: 3 days, Box 3: 7 days)
    updateLeitner: function(qKey, isCorrect, wrongAns) {
      const leitner = SafeStorage.get('leitner', {});
      const now = Date.now();
      const ONE_DAY_MS = 24 * 60 * 60 * 1000;

      if (!isCorrect) {
        // Demote to Box 1 immediately
        const item = leitner[qKey] || {
          box: 1,
          addedAt: now,
          mistakeCount: 0,
          notes: ''
        };
        item.box = 1;
        item.mistakeCount += 1;
        item.lastWrongAns = wrongAns;
        item.lastMistakeTime = now;
        item.nextReviewDate = now + 1 * ONE_DAY_MS; // Review tomorrow
        leitner[qKey] = item;
      } else {
        // If question is in Leitner, promote it or retire
        if (leitner[qKey]) {
          const item = leitner[qKey];
          if (item.box === 1) {
            item.box = 2;
            item.nextReviewDate = now + 3 * ONE_DAY_MS; // Review in 3 days
          } else if (item.box === 2) {
            item.box = 3;
            item.nextReviewDate = now + 7 * ONE_DAY_MS; // Review in 7 days
          } else if (item.box === 3) {
            item.box = 4; // Mastered / Archived
            item.graduatedAt = now;
          }
        }
      }
      SafeStorage.set('leitner', leitner);
    },

    // Promote Leitner item
    promoteLeitner: function(qKey) {
      this.updateLeitner(qKey, true);
    },

    // Demote Leitner item to Box 1
    demoteLeitner: function(qKey) {
      this.updateLeitner(qKey, false);
    },

    // Batch add wrong questions from exam
    addMultipleToLeitner: function(keys, examCode) {
      if (!Array.isArray(keys) || keys.length === 0) return 0;
      const leitner = SafeStorage.get('leitner', {});
      const now = Date.now();
      const ONE_DAY_MS = 24 * 60 * 60 * 1000;
      let count = 0;
      keys.forEach(k => {
        if (!k) return;
        const item = leitner[k] || {
          box: 1,
          addedAt: now,
          mistakeCount: 0,
          notes: ''
        };
        item.box = 1;
        item.mistakeCount = (item.mistakeCount || 0) + 1;
        item.lastMistakeTime = now;
        item.nextReviewDate = now + ONE_DAY_MS;
        item.sourceExam = examCode || '';
        leitner[k] = item;
        count++;
      });
      SafeStorage.set('leitner', leitner);
      return count;
    },

    // Add manually to Leitner notebook
    addToLeitnerManual: function(qKey, note) {
      const leitner = SafeStorage.get('leitner', {});
      const now = Date.now();
      leitner[qKey] = leitner[qKey] || {
        box: 1,
        addedAt: now,
        mistakeCount: 1,
        nextReviewDate: now + 24 * 60 * 60 * 1000,
        manual: true
      };
      if (note) leitner[qKey].notes = note;
      SafeStorage.set('leitner', leitner);
      return true;
    },

    // Remove from Leitner
    removeFromLeitner: function(qKey) {
      const leitner = SafeStorage.get('leitner', {});
      if (leitner[qKey]) {
        delete leitner[qKey];
        SafeStorage.set('leitner', leitner);
      }
    },

    // Get Leitner items due for review
    getLeitnerDue: function() {
      const leitner = SafeStorage.get('leitner', {});
      const now = Date.now();
      const due = [];
      for (const [k, v] of Object.entries(leitner)) {
        if (v.box < 4 && (!v.nextReviewDate || v.nextReviewDate <= now)) {
          due.push({ key: k, ...v });
        }
      }
      return due;
    },

    // Get all Leitner items by box
    getLeitnerAll: function() {
      return SafeStorage.get('leitner', {});
    },

    // Get question progress
    getQuestionProgress: function(qKey) {
      const progress = SafeStorage.get('progress', {});
      return progress[qKey] || null;
    },

    // Get overall progress stats
    getOverallStats: function() {
      const progress = SafeStorage.get('progress', {});
      const leitner = SafeStorage.get('leitner', {});
      const tags = window.PHYSICS_TAGS || {};
      const totalQuestions = Object.keys(tags).length || 250;

      let solvedCount = 0;
      let correctCount = 0;
      let hintUsedCount = 0;

      for (const [k, p] of Object.entries(progress)) {
        if (p.solved) {
          solvedCount++;
          if (p.correct) correctCount++;
          if (p.hintLevelUsed > 0) hintUsedCount++;
        }
      }

      // Breakdown by Bai (8 - 12)
      const baiStats = { 8: { total: 0, solved: 0, correct: 0 },
                          9: { total: 0, solved: 0, correct: 0 },
                         10: { total: 0, solved: 0, correct: 0 },
                         11: { total: 0, solved: 0, correct: 0 },
                         12: { total: 0, solved: 0, correct: 0 } };

      for (const [k, tag] of Object.entries(tags)) {
        const b = tag.bai;
        if (baiStats[b]) {
          baiStats[b].total++;
          const p = progress[k];
          if (p && p.solved) {
            baiStats[b].solved++;
            if (p.correct) baiStats[b].correct++;
          }
        }
      }

      // Leitner counts
      let box1 = 0, box2 = 0, box3 = 0, mastered = 0;
      for (const item of Object.values(leitner)) {
        if (item.box === 1) box1++;
        else if (item.box === 2) box2++;
        else if (item.box === 3) box3++;
        else if (item.box >= 4) mastered++;
      }

      return {
        totalQuestions,
        solvedCount,
        correctCount,
        hintUsedCount,
        accuracy: solvedCount > 0 ? Math.round((correctCount / solvedCount) * 100) : 0,
        progressPercent: Math.round((solvedCount / totalQuestions) * 100),
        masteryPercent: Math.round((correctCount / totalQuestions) * 100),
        baiStats,
        leitnerSummary: {
          total: Object.keys(leitner).length,
          box1,
          box2,
          box3,
          mastered,
          dueToday: this.getLeitnerDue().length
        }
      };
    },

    // Daily activity & streak tracking
    updateDailyStats: function(isCorrect) {
      const stats = SafeStorage.get('stats', {
        totalSolved: 0,
        totalCorrect: 0,
        streakDays: 1,
        lastActiveDate: ''
      });

      stats.totalSolved += 1;
      if (isCorrect) stats.totalCorrect += 1;

      const today = new Date().toISOString().slice(0, 10);
      if (stats.lastActiveDate !== today) {
        const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
        if (stats.lastActiveDate === yesterday) {
          stats.streakDays += 1;
        } else if (!stats.lastActiveDate) {
          stats.streakDays = 1;
        } else {
          stats.streakDays = 1;
        }
        stats.lastActiveDate = today;
      }

      SafeStorage.set('stats', stats);
    },

    // Export progress data to downloadable JSON
    exportBackup: function() {
      const data = {
        app: 'VatLi10_Mastery',
        version: CURRENT_VERSION,
        exportedAt: new Date().toISOString(),
        progress: SafeStorage.get('progress', {}),
        leitner: SafeStorage.get('leitner', {}),
        stats: SafeStorage.get('stats', {})
      };
      const jsonStr = JSON.stringify(data, null, 2);
      const blob = new Blob([jsonStr], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `vatli10_tiendo_${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      return true;
    },

    // Import progress data from JSON
    importBackup: function(jsonStr) {
      try {
        const data = JSON.parse(jsonStr);
        if (!data || data.app !== 'VatLi10_Mastery' || !data.progress) {
          throw new Error('Dữ liệu sao lưu không đúng định dạng Vật Lí 10!');
        }
        SafeStorage.set('progress', data.progress);
        if (data.leitner) SafeStorage.set('leitner', data.leitner);
        if (data.stats) SafeStorage.set('stats', data.stats);
        SafeStorage.set('version', data.version || CURRENT_VERSION);
        return { success: true, count: Object.keys(data.progress).length };
      } catch (err) {
        console.error('[VL10Storage] Import failed:', err);
        return { success: false, error: err.message };
      }
    },

    // Clear all progress data (reset)
    resetAll: function() {
      SafeStorage.set('progress', {});
      SafeStorage.set('leitner', {});
      SafeStorage.set('stats', {
        totalSolved: 0,
        totalCorrect: 0,
        streakDays: 1,
        lastActiveDate: new Date().toISOString().slice(0, 10)
      });
      return true;
    }
  };

  console.log('[VL10Storage] Initialized successfully with schema version', CURRENT_VERSION);
})();
