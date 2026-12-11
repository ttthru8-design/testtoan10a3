/**
 * EduStudio 10 — Solution Library Search Engine
 * Supports:
 *  - Exact 6-digit numeric ID lookup (validated against /^[1-9][0-9]{5}$/)
 *  - Server-side Postgres FTS via RPC `search_solution_questions` when DB tables are deployed
 *  - Paginated fallback over compact `SOLUTION_MANIFEST` (20 items/page, Vietnamese accent & unaccented matching)
 *  - Bookmarks & lookup history
 */
(function (root) {
  'use strict';

  const ID_RE = /^[1-9][0-9]{5}$/;
  const PAGE_SIZE = 20;
  const LS_BOOKMARKS = 'edustudio_sol_bookmarks_v1';
  const LS_HISTORY = 'edustudio_sol_history_v1';

  function foldVi(s) {
    return String(s || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/Đ/g, 'D')
      .toLowerCase();
  }

  function looksLikeIdInput(raw) {
    const t = String(raw || '').trim();
    return /^[0-9]+$/.test(t);
  }

  function validateIdFormat(raw) {
    const t = String(raw || '').trim();
    if (!t) return { valid: false, code: 'EMPTY', message: 'Vui lòng nhập mã câu hỏi 6 chữ số.' };
    if (!ID_RE.test(t)) {
      return {
        valid: false,
        code: 'INVALID_ID',
        message: 'Mã câu hỏi hợp lệ phải gồm đúng 6 chữ số (từ 100000 đến 999999, chữ số đầu khác 0).'
      };
    }
    return { valid: true, id: t };
  }

  function getClient() {
    return (root.CloudAuth && typeof root.CloudAuth.getClient === 'function')
      ? root.CloudAuth.getClient()
      : null;
  }

  let serverAvailableCache = null;

  async function queryServerSearch({ query, subject, topic, difficulty, page }) {
    const client = getClient();
    if (!client || serverAvailableCache === false) return null;
    try {
      const offset = Math.max(0, ((page || 1) - 1) * PAGE_SIZE);
      const { data, error } = await client.rpc('search_solution_questions', {
        p_query: String(query || ''),
        p_subject: String(subject || 'all'),
        p_topic: String(topic || ''),
        p_difficulty: String(difficulty || 'all'),
        p_limit: PAGE_SIZE,
        p_offset: offset
      });
      if (error) {
        if (String(error.code) === 'PGRST202' || String(error.code) === 'PGRST205') {
          serverAvailableCache = false;
        }
        return null;
      }
      serverAvailableCache = true;
      return {
        source: 'supabase',
        total: Number((data && data.total) || 0),
        items: Array.isArray(data && data.items) ? data.items : [],
        page: page || 1,
        pageSize: PAGE_SIZE
      };
    } catch (e) {
      return null;
    }
  }

  function searchManifest({ query, subject, topic, difficulty, page, overridesMap }) {
    const list = Array.isArray(root.SOLUTION_MANIFEST) ? root.SOLUTION_MANIFEST : [];
    const examTitles = root.SOLUTION_EXAM_TITLES || {};
    const qRaw = String(query || '').trim();
    const qFold = foldVi(qRaw);
    const subj = String(subject || 'all');
    const topicFold = foldVi(String(topic || '').trim());
    const diff = String(difficulty || 'all');
    const ov = overridesMap || {};
    const isAdmin = Boolean(root.SolutionPermissions && root.SolutionPermissions.isAdmin());

    const matched = [];
    for (let i = 0; i < list.length; i++) {
      const item = list[i];
      const examName = item.en || examTitles[item.ec] || ('Mã đề ' + item.ec);
      const meta = ov[item.id];
      const status = (meta && meta.reviewStatus) || 'published';
      if (!isAdmin && status !== 'published') continue;
      if (subj !== 'all' && item.s !== subj) continue;
      if (diff !== 'all' && item.lv !== diff) continue;
      if (topicFold && !foldVi(item.tp).includes(topicFold)) continue;
      if (qRaw) {
        const hitId = item.id === qRaw || item.id.includes(qRaw) || item.ec === qRaw;
        if (!hitId) {
          const textHay = item.sb || foldVi(item.ex + ' ' + item.tp + ' ' + examName);
          if (!textHay.includes(qFold)) continue;
        }
      }
      matched.push({
        public_id: item.id,
        source_key: item.sk,
        subject: item.s,
        exam_code: item.ec,
        exam_name: examName,
        part: item.p,
        question_number: item.qn,
        topic: item.tp,
        difficulty: item.lv,
        requires_exam_submission: Boolean(item.pv),
        excerpt: item.ex,
        content_status: status
      });
    }

    const p = Math.max(1, page || 1);
    const start = (p - 1) * PAGE_SIZE;
    return {
      source: 'manifest',
      total: matched.length,
      items: matched.slice(start, start + PAGE_SIZE),
      page: p,
      pageSize: PAGE_SIZE
    };
  }

  async function search(params, overridesMap) {
    const serverRes = await queryServerSearch(params || {});
    if (serverRes) return serverRes;
    return searchManifest(Object.assign({}, params, { overridesMap }));
  }

  function findManifestById(publicId) {
    const id = String(publicId || '').trim();
    const list = Array.isArray(root.SOLUTION_MANIFEST) ? root.SOLUTION_MANIFEST : [];
    const examTitles = root.SOLUTION_EXAM_TITLES || {};
    const hit = list.find(x => x.id === id);
    if (!hit) return null;
    return {
      public_id: hit.id,
      source_key: hit.sk,
      subject: hit.s,
      exam_code: hit.ec,
      exam_name: hit.en || examTitles[hit.ec] || ('Mã đề ' + hit.ec),
      part: hit.p,
      question_number: hit.qn,
      topic: hit.tp,
      difficulty: hit.lv,
      requires_exam_submission: Boolean(hit.pv),
      excerpt: hit.ex
    };
  }

  function getTopicsBySubject(subject) {
    const list = Array.isArray(root.SOLUTION_MANIFEST) ? root.SOLUTION_MANIFEST : [];
    const seen = new Set();
    list.forEach(item => {
      if ((subject === 'all' || item.s === subject) && item.tp) seen.add(item.tp);
    });
    return Array.from(seen).sort((a, b) => a.localeCompare(b, 'vi'));
  }

  function readLocalList(key) {
    try {
      const uid = (root.CloudAuth && root.CloudAuth.getState && root.CloudAuth.getState().user && root.CloudAuth.getState().user.id) || 'guest';
      const all = JSON.parse(localStorage.getItem(key) || '{}');
      return Array.isArray(all[uid]) ? all[uid] : [];
    } catch (e) { return []; }
  }

  function writeLocalList(key, arr) {
    try {
      const uid = (root.CloudAuth && root.CloudAuth.getState && root.CloudAuth.getState().user && root.CloudAuth.getState().user.id) || 'guest';
      const all = JSON.parse(localStorage.getItem(key) || '{}');
      all[uid] = arr;
      localStorage.setItem(key, JSON.stringify(all));
    } catch (e) {}
  }

  function getBookmarks() {
    return readLocalList(LS_BOOKMARKS);
  }

  function isBookmarked(publicId) {
    return getBookmarks().some(b => b.public_id === String(publicId));
  }

  function toggleBookmark(meta) {
    if (!meta || !meta.public_id) return false;
    const list = getBookmarks();
    const idx = list.findIndex(b => b.public_id === meta.public_id);
    let added = false;
    if (idx >= 0) {
      list.splice(idx, 1);
    } else {
      list.unshift({
        public_id: meta.public_id,
        subject: meta.subject,
        topic: meta.topic,
        excerpt: meta.excerpt || '',
        savedAt: new Date().toISOString()
      });
      added = true;
    }
    writeLocalList(LS_BOOKMARKS, list.slice(0, 100));
    return added;
  }

  function getHistory() {
    return readLocalList(LS_HISTORY);
  }

  function pushHistory(meta) {
    if (!meta || !meta.public_id) return;
    const list = getHistory().filter(h => h.public_id !== meta.public_id);
    list.unshift({
      public_id: meta.public_id,
      subject: meta.subject,
      topic: meta.topic,
      excerpt: meta.excerpt || '',
      viewedAt: new Date().toISOString()
    });
    writeLocalList(LS_HISTORY, list.slice(0, 30));
  }

  root.SolutionSearch = {
    PAGE_SIZE,
    foldVi,
    looksLikeIdInput,
    validateIdFormat,
    search,
    searchManifest,
    findManifestById,
    getTopicsBySubject,
    getBookmarks,
    isBookmarked,
    toggleBookmark,
    getHistory,
    pushHistory
  };
})(typeof window !== 'undefined' ? window : globalThis);
