/* =====================================================================
   DARK ARTS OF SCHOOL SCIENCE — Vault Schema & Normalization Layer
   Subjects supported strictly: 'mathematics', 'chemistry', 'biology'.
   Physics is explicitly excluded from this feature scope.
   ===================================================================== */
(function (root) {
  'use strict';

  var ALLOWED_SUBJECTS = {
    mathematics: {
      vi: 'Toán học',
      en: 'Mathematics',
      shortVi: 'Toán',
      shortEn: 'Math',
      accent: 'var(--u-math, #22d3ee)'
    },
    chemistry: {
      vi: 'Hóa học',
      en: 'Chemistry',
      shortVi: 'Hóa học',
      shortEn: 'Chemistry',
      accent: 'var(--u-chemistry, #a78bfa)'
    },
    biology: {
      vi: 'Sinh học',
      en: 'Biology',
      shortVi: 'Sinh học',
      shortEn: 'Biology',
      accent: 'var(--u-biology, #86efac)'
    }
  };

  var ENTRY_TYPES = {
    formula: { vi: 'Công thức', en: 'Formula' },
    identity: { vi: 'Hằng đẳng thức', en: 'Mathematical Identity' },
    shortcut: { vi: 'Mẹo rút gọn nhanh', en: 'Shortcut' },
    'problem-solving-technique': { vi: 'Kỹ thuật giải bài', en: 'Problem-Solving Technique' },
    'recognition-pattern': { vi: 'Mẫu nhận diện', en: 'Recognition Pattern' },
    'conservation-method': { vi: 'Phương pháp bảo toàn', en: 'Conservation Method' },
    'calculation-method': { vi: 'Phương pháp tính toán', en: 'Calculation Method' }
  };

  var DIFFICULTIES = {
    foundation: { vi: 'Nền tảng', en: 'Foundation', dots: 1 },
    intermediate: { vi: 'Trung cấp', en: 'Intermediate', dots: 2 },
    advanced: { vi: 'Vận dụng cao', en: 'Advanced', dots: 3 }
  };

  function locComplete(obj) {
    if (!obj || typeof obj !== 'object') return false;
    return Boolean(String(obj.vi || '').trim() && String(obj.en || '').trim());
  }

  function checkEntryCompleteness(entry) {
    var missingEn = [];
    var reqLoc = [
      ['title', entry.title],
      ['summary', entry.summary],
      ['topic', entry.topic],
      ['problemSolved', entry.problemSolved],
      ['recognitionClues', entry.recognitionClues],
      ['conditions', entry.conditions],
      ['intuition', entry.intuition],
      ['derivation', entry.derivation],
      ['workedExample.problem', entry.workedExample && entry.workedExample.problem],
      ['workedExample.given', entry.workedExample && entry.workedExample.given],
      ['workedExample.solution', entry.workedExample && entry.workedExample.solution],
      ['workedExample.verification', entry.workedExample && entry.workedExample.verification],
      ['whenNotToUse', entry.whenNotToUse],
      ['commonMistakes', entry.commonMistakes]
    ];
    reqLoc.forEach(function (pair) {
      if (!locComplete(pair[1])) missingEn.push(pair[0]);
    });
    var prac = Array.isArray(entry.practice) ? entry.practice : [];
    prac.forEach(function (p, i) {
      if (!locComplete(p.question)) missingEn.push('practice[' + i + '].question');
      if (!locComplete(p.hint)) missingEn.push('practice[' + i + '].hint');
      if (!locComplete(p.explanation)) missingEn.push('practice[' + i + '].explanation');
    });
    return {
      translationStatus: missingEn.length === 0 ? 'complete' : (missingEn.length < 6 ? 'partial' : 'missing'),
      missingFields: missingEn
    };
  }

  function normalizeEntry(raw) {
    if (!raw || !ALLOWED_SUBJECTS[raw.subject]) return null;
    var e = Object.assign({}, raw);
    e.slug = e.slug || e.id;
    e.title = e.title || e.name || { vi: '', en: '' };
    e.name = e.title; // backward compatibility with coverage / templates
    e.summary = e.summary || { vi: '', en: '' };
    e.formulas = Array.isArray(e.formulas) ? e.formulas : (e.formula ? [e.formula] : []);
    e.formula = e.formulas[0] || '';
    e.grade = Array.isArray(e.grade) ? e.grade : [String(e.grade || '10')];
    e.difficulty = DIFFICULTIES[e.difficulty] ? e.difficulty : 'intermediate';
    e.entryType = ENTRY_TYPES[e.entryType] ? e.entryType : 'problem-solving-technique';
    e.prerequisites = Array.isArray(e.prerequisites) ? e.prerequisites : [];
    e.relatedEntryIds = Array.isArray(e.relatedEntryIds) ? e.relatedEntryIds : [];
    e.relatedSimulationIds = Array.isArray(e.relatedSimulationIds) ? e.relatedSimulationIds : [];
    e.sources = Array.isArray(e.sources) ? e.sources : [];
    e.practice = Array.isArray(e.practice) ? e.practice : [];
    e.estimatedMinutes = Number(e.estimatedMinutes || 6);
    e.clues = e.recognitionClues || e.clues || { vi: '', en: '' };
    var status = checkEntryCompleteness(e);
    if (!e.translationStatus) e.translationStatus = status.translationStatus;
    e.missingTranslationFields = status.missingFields;
    if (!e.verificationStatus) e.verificationStatus = 'verified';
    return e;
  }

  root.VaultSchema = {
    ALLOWED_SUBJECTS: ALLOWED_SUBJECTS,
    ENTRY_TYPES: ENTRY_TYPES,
    DIFFICULTIES: DIFFICULTIES,
    normalizeEntry: normalizeEntry,
    checkEntryCompleteness: checkEntryCompleteness,
    locComplete: locComplete
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.VaultSchema;
})(typeof window !== 'undefined' ? window : globalThis);
