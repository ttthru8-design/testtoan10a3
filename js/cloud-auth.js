/**
 * EduStudio 10 — Cloud Authentication & Multi-Device Sync (Supabase)
 * Handles Email/Password Registration, Sign In, Password Reset (Recovery),
 * Profile & Role (Student/Teacher) management, and automatic Cloud sync.
 */
(function () {
  'use strict';

  const LS_UID = 'edustudio_last_uid';
  const LS_LAST_SYNC = 'edustudio_last_sync';
  const AUTH_LOCK_ERR = 'Hệ thống tài khoản đám mây hiện tạm thời chưa khả dụng. Vui lòng thử lại sau.';

  const internal = {
    client: null,
    config: { valid: false, url: '', key: '', reason: 'missing' },
    session: null,
    user: null,
    profile: null,
    activeTab: 'login', // 'login' | 'register' | 'forgot' | 'setup' | 'account' | 'recovery'
    syncStatus: 'idle', // 'idle' | 'syncing' | 'synced' | 'error'
    lastSyncError: '',
    lastSyncLabel: '',
    feedback: null, // { type: 'success' | 'error' | 'info', text: '' }
    gateNotice: '',
    syncTimer: null,
    applyingRemote: false,
    authSubscription: null
  };

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function readJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function writeJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {}
  }

  function translateAuthError(err) {
    const msg = (err && (err.message || err.error_description || String(err))) || '';
    const low = msg.toLowerCase();
    if (low.includes('invalid login credentials')) return 'Email hoặc mật khẩu chưa chính xác.';
    if (low.includes('user already registered')) return 'Email này đã được đăng ký tài khoản.';
    if (low.includes('email not confirmed')) return 'Tài khoản chưa xác nhận email. Vui lòng mở hộp thư đến (hoặc Spam) để bấm link kích hoạt.';
    if (low.includes('at least 6 characters') || low.includes('weak_password')) return 'Mật khẩu phải có ít nhất 6 ký tự.';
    if (low.includes('invalid format') || low.includes('unable to validate email')) return 'Định dạng địa chỉ Email chưa hợp lệ.';
    if (low.includes('rate limit') || low.includes('security purposes')) return 'Bạn thao tác quá nhanh. Vui lòng đợi khoảng 60 giây rồi thử lại.';
    if (low.includes('same password') || low.includes('different from the old password')) return 'Mật khẩu mới phải khác mật khẩu hiện tại.';
    if (low.includes('failed to fetch') || low.includes('networkerror')) return 'Không thể kết nối máy chủ đám mây. Vui lòng kiểm tra kết nối Internet.';
    return msg || 'Đã có lỗi xảy ra. Vui lòng thử lại.';
  }

  function setFeedback(type, text) {
    internal.feedback = text ? { type, text } : null;
  }

  function getConfig() {
    if (window.EDUSTUDIO_CLOUD_HELPER && typeof window.EDUSTUDIO_CLOUD_HELPER.getEffectiveConfig === 'function') {
      return window.EDUSTUDIO_CLOUD_HELPER.getEffectiveConfig();
    }
    const base = window.EDUSTUDIO_CLOUD_CONFIG || {};
    const valid = Boolean(base.supabaseUrl && base.supabaseAnonKey);
    return { valid, url: base.supabaseUrl || '', key: base.supabaseAnonKey || '', reason: valid ? '' : 'missing', source: 'file' };
  }

  function ensureClient() {
    internal.config = getConfig();
    if (!internal.config.valid) {
      internal.client = null;
      return null;
    }
    if (!window.supabase || typeof window.supabase.createClient !== 'function') {
      internal.client = null;
      return null;
    }
    if (internal.client && internal.client.__edUrl === internal.config.url && internal.client.__edKey === internal.config.key) {
      return internal.client;
    }
    if (internal.authSubscription && typeof internal.authSubscription.unsubscribe === 'function') {
      try { internal.authSubscription.unsubscribe(); } catch (e) {}
      internal.authSubscription = null;
    }
    const client = window.supabase.createClient(internal.config.url, internal.config.key, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
    });
    client.__edUrl = internal.config.url;
    client.__edKey = internal.config.key;
    internal.client = client;

    const { data } = client.auth.onAuthStateChange((event, session) => {
      handleAuthEvent(event, session);
    });
    if (data && data.subscription) internal.authSubscription = data.subscription;
    return client;
  }

  function snapshotLocalStudyData() {
    const prof = readJson('omr_student_profile', {});
    return {
      full_name: (prof.name || '').trim() || 'Học sinh Lớp 10',
      class_name: (prof.className || '').trim() || '10A1',
      exam_history: Array.isArray(readJson('omr_exam_history', [])) ? readJson('omr_exam_history', []) : [],
      review_notebook: Array.isArray(readJson('omr_review_notebook', [])) ? readJson('omr_review_notebook', []) : [],
      exam_flags: readJson('omr_exam_flags', {}) || {},
      study_days: Array.isArray(readJson('omr_study_days', [])) ? readJson('omr_study_days', []) : [],
      sprint_best: Math.max(0, Number(localStorage.getItem('omr_sprint_best') || '0') || 0),
      theme: localStorage.getItem('omr_theme') === 'dark' ? 'dark' : 'light',
      vl10_data: {
        progress: readJson('vl10_progress', {}) || {},
        leitner: readJson('vl10_leitner', {}) || {},
        stats: readJson('vl10_stats', null),
        teacher_classes: Array.isArray(readJson('edustudio_teacher_classes', [])) ? readJson('edustudio_teacher_classes', []) : [],
        joined_classes: Array.isArray(readJson('edustudio_joined_classes', [])) ? readJson('edustudio_joined_classes', []) : []
      }
    };
  }

  function mergeArraysUnique(primaryArr, secondaryArr, keyFn, limit) {
    const seen = new Set();
    const out = [];
    (primaryArr || []).concat(secondaryArr || []).forEach(item => {
      if (!item) return;
      const k = keyFn(item);
      if (seen.has(k)) return;
      seen.add(k);
      out.push(item);
    });
    return typeof limit === 'number' ? out.slice(0, limit) : out;
  }

  function mergeNotebook(cloudArr, localArr) {
    const map = new Map();
    const ingest = (item) => {
      if (!item || !item.key) return;
      const prev = map.get(item.key);
      if (!prev) {
        map.set(item.key, Object.assign({}, item));
      } else {
        map.set(item.key, Object.assign({}, prev, item, {
          flagged: Boolean(prev.flagged || item.flagged),
          wrongCount: Math.max(Number(prev.wrongCount || 0), Number(item.wrongCount || 0))
        }));
      }
    };
    (cloudArr || []).forEach(ingest);
    (localArr || []).forEach(ingest);
    return Array.from(map.values()).slice(0, 200);
  }

  function mergeVl10Data(cloudVl, localVl) {
    const c = cloudVl || {};
    const l = localVl || {};
    const progress = Object.assign({}, c.progress || {});
    Object.keys(l.progress || {}).forEach(k => {
      const lp = l.progress[k];
      const cp = progress[k];
      if (!cp || (lp && (lp.lastAttempt || 0) >= (cp.lastAttempt || 0))) {
        progress[k] = lp;
      }
    });
    const leitner = Object.assign({}, c.leitner || {});
    Object.keys(l.leitner || {}).forEach(k => {
      const ll = l.leitner[k];
      const cl = leitner[k];
      if (!cl || (ll && (ll.lastMistakeTime || ll.addedAt || 0) >= (cl.lastMistakeTime || cl.addedAt || 0))) {
        leitner[k] = ll;
      }
    });
    const cs = c.stats || {};
    const ls = l.stats || {};
    const stats = {
      totalSolved: Math.max(Number(cs.totalSolved || 0), Number(ls.totalSolved || 0)),
      totalCorrect: Math.max(Number(cs.totalCorrect || 0), Number(ls.totalCorrect || 0)),
      streakDays: Math.max(Number(cs.streakDays || 1), Number(ls.streakDays || 1)),
      lastActiveDate: [cs.lastActiveDate || '', ls.lastActiveDate || ''].sort().pop() || ''
    };
    const clsMap = new Map();
    [].concat(c.teacher_classes || [], l.teacher_classes || []).forEach(tc => {
      if (!tc || !tc.id) return;
      const prev = clsMap.get(tc.id);
      if (!prev || Number(tc.updatedAt || 0) >= Number(prev.updatedAt || 0)) clsMap.set(tc.id, tc);
    });
    const joinMap = new Map();
    [].concat(c.joined_classes || [], l.joined_classes || []).forEach(jc => {
      if (!jc || !jc.code) return;
      const codeKey = String(jc.code).toUpperCase();
      const prev = joinMap.get(codeKey);
      if (!prev) {
        joinMap.set(codeKey, jc);
      } else {
        const mergedScores = mergeArraysUnique(
          jc.myScores || [],
          prev.myScores || [],
          s => `${s.date || ''}|${s.assignId || ''}|${s.examCode || ''}|${Number(s.score || 0).toFixed(2)}`,
          40
        );
        const newer = Number(jc.updatedAt || 0) >= Number(prev.updatedAt || 0) ? jc : prev;
        joinMap.set(codeKey, Object.assign({}, newer, { myScores: mergedScores }));
      }
    });
    return {
      progress,
      leitner,
      stats,
      teacher_classes: Array.from(clsMap.values()).slice(0, 40),
      joined_classes: Array.from(joinMap.values()).slice(0, 40)
    };
  }

  // Vai trò hợp lệ duy nhất: student | teacher | admin.
  // Giá trị lạ/thiếu luôn quy về 'student' (an toàn nhất) — KHÔNG có fallback "nâng quyền".
  function normalizeRole(rawRole) {
    if (rawRole === 'admin') return 'admin';
    if (rawRole === 'teacher') return 'teacher';
    return 'student';
  }

  // Các cột client được phép ghi vào student_profiles. Tuyệt đối KHÔNG có 'role':
  // quyền chỉ đổi qua RPC phía máy chủ (approve_teacher_application / admin_revoke_teacher).
  const PROFILE_WRITABLE_FIELDS = [
    'email', 'full_name', 'class_name', 'exam_history', 'review_notebook', 'exam_flags',
    'study_days', 'sprint_best', 'theme', 'vl10_data', 'updated_at'
  ];

  function buildSafeProfilePayload(src) {
    const out = {};
    PROFILE_WRITABLE_FIELDS.forEach(k => {
      if (src && Object.prototype.hasOwnProperty.call(src, k) && src[k] !== undefined) out[k] = src[k];
    });
    return out;
  }

  // Ghi hồ sơ an toàn: UPDATE theo id (không đụng role). Nếu chưa có hàng → INSERT với role 'student'
  // (hàng mới luôn là học sinh). Trả về hàng do máy chủ xác nhận (có role thật).
  async function writeProfileSafely(client, userId, data) {
    const safe = buildSafeProfilePayload(data);
    const upd = await client
      .from('student_profiles')
      .update(safe)
      .eq('id', userId)
      .select('id,role')
      .maybeSingle();
    if (upd.error) throw upd.error;
    if (upd.data) return upd.data;
    const ins = await client
      .from('student_profiles')
      .insert(Object.assign({ id: userId, role: 'student' }, safe))
      .select('id,role')
      .maybeSingle();
    if (ins.error) {
      // Hàng vừa được tạo ở tab khác → thử UPDATE lại một lần.
      if (String(ins.error.code) === '23505') {
        const again = await client.from('student_profiles').update(safe).eq('id', userId).select('id,role').maybeSingle();
        if (again.error) throw again.error;
        return again.data;
      }
      throw ins.error;
    }
    return ins.data;
  }

  const LS_PENDING_BACKUP = 'edustudio_unsynced_backup';

  function mergeCloudAndLocal(cloudRow, localSnap, shouldMergeLocal) {
    const c = cloudRow || {};
    const l = shouldMergeLocal ? (localSnap || {}) : {};
    const cloudName = (c.full_name || '').trim();
    const localName = (l.full_name || '').trim();
    const fullName = (cloudName && cloudName !== 'Học sinh Lớp 10') ? cloudName : (localName || cloudName || 'Học sinh Lớp 10');
    const cloudClass = (c.class_name || '').trim();
    const localClass = (l.class_name || '').trim();
    const className = (cloudClass && cloudClass !== '10A1') ? cloudClass : (localClass || cloudClass || '10A1');
    const role = normalizeRole(c.role, 'student');

    const examHistory = mergeArraysUnique(
      c.exam_history || [],
      l.exam_history || [],
      h => `${h.date || ''}|${h.code || ''}|${Number(h.score || 0).toFixed(2)}`,
      50
    );
    const reviewNotebook = mergeNotebook(c.review_notebook || [], l.review_notebook || []);
    const examFlags = Object.assign({}, c.exam_flags || {}, l.exam_flags || {});
    const studyDays = Array.from(new Set([].concat(c.study_days || [], l.study_days || [])))
      .filter(Boolean)
      .sort()
      .reverse()
      .slice(0, 90);
    const sprintBest = Math.max(Number(c.sprint_best || 0), Number(l.sprint_best || 0));
    const theme = c.theme || l.theme || 'light';
    const vl10Data = mergeVl10Data(c.vl10_data, l.vl10_data);

    return {
      full_name: fullName,
      class_name: className,
      role,
      exam_history: examHistory,
      review_notebook: reviewNotebook,
      exam_flags: examFlags,
      study_days: studyDays,
      sprint_best: sprintBest,
      vl10_data: vl10Data,
      theme
    };
  }

  function applyMergedStateToLocal(merged) {
    internal.applyingRemote = true;
    try {
      writeJson('omr_student_profile', { name: merged.full_name, className: merged.class_name });
      writeJson('omr_exam_history', merged.exam_history || []);
      writeJson('omr_review_notebook', merged.review_notebook || []);
      writeJson('omr_exam_flags', merged.exam_flags || {});
      writeJson('omr_study_days', merged.study_days || []);
      localStorage.setItem('omr_sprint_best', String(merged.sprint_best || 0));
      if (merged.theme === 'dark' || merged.theme === 'light') {
        localStorage.setItem('omr_theme', merged.theme);
      }
      if (merged.vl10_data) {
        if (merged.vl10_data.progress) writeJson('vl10_progress', merged.vl10_data.progress);
        if (merged.vl10_data.leitner) writeJson('vl10_leitner', merged.vl10_data.leitner);
        if (merged.vl10_data.stats) writeJson('vl10_stats', merged.vl10_data.stats);
        if (Array.isArray(merged.vl10_data.teacher_classes)) writeJson('edustudio_teacher_classes', merged.vl10_data.teacher_classes);
        if (Array.isArray(merged.vl10_data.joined_classes)) writeJson('edustudio_joined_classes', merged.vl10_data.joined_classes);
      }
    } finally {
      internal.applyingRemote = false;
    }
    syncProfileToInputs(merged);
  }

  function syncProfileToInputs(merged) {
    const ov = (window.SiteAdmin && typeof window.SiteAdmin.getMyOverride === 'function')
      ? window.SiteAdmin.getMyOverride(internal.user)
      : null;
    const name = (ov && ov.forcedName) ? ov.forcedName : (merged && merged.full_name ? merged.full_name : '');
    const cls = (ov && ov.forcedClass) ? ov.forcedClass : (merged && merged.class_name ? merged.class_name : '');
    const role = normalizeRole(merged && merged.role, 'student');

    const pairs = [
      ['lobbyNameInput', name],
      ['lobbyClassInput', cls],
      ['joinCandidateNameInput', name],
      ['joinCandidateClassInput', cls]
    ];
    if ((role === 'teacher' || role === 'admin') && name) pairs.push(['proctorHostNameInput', name]);

    pairs.forEach(([id, val]) => {
      const el = document.getElementById(id);
      if (el && val) el.value = val;
    });

    if (window.StudyHub) {
      if (merged && merged.theme && typeof window.StudyHub.applyTheme === 'function') {
        window.StudyHub.applyTheme(merged.theme);
      }
      if (typeof window.StudyHub.refreshLobbySnapshot === 'function') {
        window.StudyHub.refreshLobbySnapshot();
      }
    }
    try {
      window.dispatchEvent(new CustomEvent('edustudio:cloud-synced', { detail: { profile: merged } }));
    } catch (e) {}
  }

  function clearUserStudyStorage() {
    internal.applyingRemote = true;
    try {
      [
        'omr_student_profile',
        'omr_exam_history',
        'omr_review_notebook',
        'omr_exam_flags',
        'omr_study_days',
        'omr_sprint_best',
        'vl10_progress',
        'vl10_leitner',
        'vl10_stats',
        'edustudio_teacher_classes',
        'edustudio_joined_classes',
        LS_UID,
        LS_LAST_SYNC
      ].forEach(k => localStorage.removeItem(k));
    } finally {
      internal.applyingRemote = false;
    }
    ['lobbyNameInput', 'lobbyClassInput', 'joinCandidateNameInput', 'joinCandidateClassInput'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.value = '';
    });
    if (window.StudyHub && typeof window.StudyHub.refreshLobbySnapshot === 'function') {
      window.StudyHub.refreshLobbySnapshot();
    }
  }

  function isMissingTableError(err) {
    const code = err && err.code ? String(err.code) : '';
    const msg = err && err.message ? String(err.message).toLowerCase() : '';
    return code === 'PGRST205' || code === '42P01' || msg.includes('could not find the table') || msg.includes('does not exist');
  }

  async function pullAndMergeCloudProfile(user) {
    const client = internal.client;
    if (!client || !user) return;
    internal.syncStatus = 'syncing';
    internal.lastSyncError = '';
    renderAuthUi();

    const meta = user.user_metadata || {};
    const lastUid = localStorage.getItem(LS_UID) || '';
    let shouldMergeLocal = !lastUid || lastUid === user.id;
    let localSnap = snapshotLocalStudyData();
    // Bản sao lưu dữ liệu chưa kịp đồng bộ khi đăng xuất (chỉ gộp lại cho đúng tài khoản đó).
    const pendingBackup = readJson(LS_PENDING_BACKUP, null);
    if (pendingBackup && pendingBackup.uid === user.id && pendingBackup.snap) {
      localSnap = shouldMergeLocal ? mergeCloudAndLocal(pendingBackup.snap, localSnap, true) : pendingBackup.snap;
      localSnap.exam_history = localSnap.exam_history || [];
      shouldMergeLocal = true;
    }

    try {
      const { data: existing, error: selErr } = await client
        .from('student_profiles')
        .select('*')
        .eq('id', user.id)
        .maybeSingle();

      if (selErr) throw selErr;

      // Hồ sơ mới: tên/lớp có thể lấy từ metadata, nhưng VAI TRÒ thì không bao giờ (metadata do client tự ghi).
      const baseRow = existing || {
        id: user.id,
        email: user.email || '',
        full_name: meta.full_name || localSnap.full_name || 'Học sinh Lớp 10',
        class_name: meta.class_name || localSnap.class_name || '10A1',
        role: 'student'
      };

      const merged = mergeCloudAndLocal(baseRow, localSnap, shouldMergeLocal);
      const writeData = Object.assign({ email: user.email || baseRow.email || '', updated_at: new Date().toISOString() }, merged);
      const serverRow = await writeProfileSafely(client, user.id, writeData);

      // Vai trò thật luôn lấy từ máy chủ.
      merged.role = normalizeRole((serverRow && serverRow.role) || (existing && existing.role));
      const payload = Object.assign({ id: user.id }, buildSafeProfilePayload(writeData), { role: merged.role });

      internal.profile = payload;
      internal.lastSyncError = '';
      localStorage.setItem(LS_UID, user.id);
      if (pendingBackup && pendingBackup.uid === user.id) {
        try { localStorage.removeItem(LS_PENDING_BACKUP); } catch (e) {}
      }
      applyMergedStateToLocal(merged);
      markSyncedNow();
    } catch (err) {
      console.warn('[CloudAuth] pullAndMerge error:', err);
      internal.syncStatus = 'error';
      internal.lastSyncError = isMissingTableError(err) ? 'missing_table' : 'network';
      // Không xác minh được với máy chủ → quyền thấp nhất (học sinh).
      const fallbackMerged = mergeCloudAndLocal({
        full_name: meta.full_name || localSnap.full_name || 'Học sinh Lớp 10',
        class_name: meta.class_name || localSnap.class_name || '10A1',
        role: 'student'
      }, localSnap, shouldMergeLocal);
      internal.profile = Object.assign({ id: user.id, email: user.email || '' }, fallbackMerged);
      localStorage.setItem(LS_UID, user.id);
      applyMergedStateToLocal(fallbackMerged);
      renderAuthUi();
    }
  }

  function markSyncedNow() {
    const now = new Date();
    const label = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
    internal.syncStatus = 'synced';
    internal.lastSyncError = '';
    internal.lastSyncLabel = label;
    try { localStorage.setItem(LS_LAST_SYNC, label); } catch (e) {}
    renderAuthUi();
  }

  async function syncNow() {
    if (!internal.client || !internal.user) return false;
    if (internal.syncTimer) {
      clearTimeout(internal.syncTimer);
      internal.syncTimer = null;
    }
    internal.syncStatus = 'syncing';
    renderAuthUi();

    try {
      const snap = snapshotLocalStudyData();
      const writeData = Object.assign({
        email: internal.user.email || '',
        updated_at: new Date().toISOString()
      }, snap);

      const serverRow = await writeProfileSafely(internal.client, internal.user.id, writeData);
      const role = normalizeRole(serverRow && serverRow.role);
      internal.profile = Object.assign({ id: internal.user.id }, buildSafeProfilePayload(writeData), { role });
      markSyncedNow();
      return true;
    } catch (err) {
      console.warn('[CloudAuth] syncNow error:', err);
      internal.syncStatus = 'error';
      internal.lastSyncError = isMissingTableError(err) ? 'missing_table' : 'network';
      renderAuthUi();
      return false;
    }
  }

  function scheduleSync() {
    if (internal.applyingRemote || !internal.client || !internal.user) return;
    if (internal.syncTimer) clearTimeout(internal.syncTimer);
    internal.syncTimer = setTimeout(() => {
      syncNow();
    }, 1500);
  }

  async function handleAuthEvent(event, session) {
    internal.session = session || null;
    internal.user = session && session.user ? session.user : null;

    if (event === 'PASSWORD_RECOVERY') {
      internal.activeTab = 'recovery';
      setFeedback('info', 'Hãy nhập mật khẩu mới cho tài khoản của bạn.');
      openAuthModal('recovery');
      return;
    }

    if (internal.user && (event === 'SIGNED_IN' || event === 'INITIAL_SESSION' || event === 'USER_UPDATED')) {
      if (internal.activeTab !== 'recovery') {
        internal.activeTab = 'account';
      }
      await pullAndMergeCloudProfile(internal.user);
      if (event === 'SIGNED_IN') {
        setFeedback('success', 'Đăng nhập & đồng bộ dữ liệu thành công!');
      }
    } else if (event === 'SIGNED_OUT') {
      internal.profile = null;
      internal.syncStatus = 'idle';
      internal.activeTab = 'login';
    }
    renderAuthUi();
  }

  async function init() {
    internal.lastSyncLabel = localStorage.getItem(LS_LAST_SYNC) || '';
    bindLobbyProfileSync();
    renderAuthUi();
    const client = ensureClient();
    if (client) {
      try {
        const { data } = await client.auth.getSession();
        if (data && data.session) {
          internal.session = data.session;
          internal.user = data.session.user;
          if (internal.activeTab !== 'recovery') internal.activeTab = 'account';
          await pullAndMergeCloudProfile(data.session.user);
        }
      } catch (e) {
        console.warn('[CloudAuth] init getSession warning:', e);
      }
    }
    renderAuthUi();
  }

  function bindLobbyProfileSync() {
    ['lobbyNameInput', 'lobbyClassInput'].forEach(id => {
      const el = document.getElementById(id);
      if (!el || el.__cloudBound) return;
      el.__cloudBound = true;
      el.addEventListener('change', () => {
        const nameEl = document.getElementById('lobbyNameInput');
        const clsEl = document.getElementById('lobbyClassInput');
        writeJson('omr_student_profile', {
          name: (nameEl ? nameEl.value : '').trim(),
          className: (clsEl ? clsEl.value : '').trim()
        });
        if (window.StudyHub && typeof window.StudyHub.refreshLobbySnapshot === 'function') {
          window.StudyHub.refreshLobbySnapshot();
        }
        scheduleSync();
      });
    });
  }

  // =========================================================================
  // AUTH ACTIONS (REGISTER / LOGIN / FORGOT / RECOVERY / LOGOUT / SETUP)
  // =========================================================================
  async function login({ email, password }) {
    const client = ensureClient();
    if (!client) {
      setFeedback('error', AUTH_LOCK_ERR);
      renderAuthModalBody();
      return { ok: false, error: AUTH_LOCK_ERR };
    }
    const cleanEmail = String(email || '').trim();
    if (!cleanEmail || !password) {
      setFeedback('error', 'Vui lòng nhập đầy đủ Email và Mật khẩu.');
      renderAuthModalBody();
      return { ok: false };
    }
    setFeedback('info', 'Đang đăng nhập...');
    renderAuthModalBody();

    const { data, error } = await client.auth.signInWithPassword({ email: cleanEmail, password });
    if (error) {
      const msg = translateAuthError(error);
      setFeedback('error', msg);
      renderAuthModalBody();
      return { ok: false, error: msg };
    }
    internal.session = data.session;
    internal.user = data.user;
    internal.activeTab = 'account';
    await pullAndMergeCloudProfile(data.user);
    setFeedback('success', 'Đăng nhập thành công! Dữ liệu học tập đã được đồng bộ.');
    renderAuthUi();
    return { ok: true };
  }

  async function register({ fullName, className, email, password, confirmPassword }) {
    const client = ensureClient();
    if (!client) {
      setFeedback('error', AUTH_LOCK_ERR);
      renderAuthModalBody();
      return { ok: false, error: AUTH_LOCK_ERR };
    }
    const cleanEmail = String(email || '').trim();
    const cleanName = String(fullName || '').trim() || 'Học sinh Lớp 10';
    const cleanClass = String(className || '').trim() || '10A1';
    // Đăng ký luôn là học sinh. Muốn làm giáo viên → gửi đơn, Admin duyệt qua RPC.

    if (!cleanEmail || !password) {
      setFeedback('error', 'Vui lòng nhập Email và Mật khẩu.');
      renderAuthModalBody();
      return { ok: false };
    }
    if (password.length < 6) {
      setFeedback('error', 'Mật khẩu phải có ít nhất 6 ký tự.');
      renderAuthModalBody();
      return { ok: false };
    }
    if (password !== confirmPassword) {
      setFeedback('error', 'Mật khẩu nhập lại không khớp.');
      renderAuthModalBody();
      return { ok: false };
    }

    setFeedback('info', 'Đang tạo tài khoản...');
    renderAuthModalBody();

    const redirectTo = window.location.origin && window.location.origin !== 'null'
      ? (window.location.origin + window.location.pathname)
      : undefined;

    const { data, error } = await client.auth.signUp({
      email: cleanEmail,
      password,
      options: {
        emailRedirectTo: redirectTo,
        data: { full_name: cleanName, class_name: cleanClass }
      }
    });

    if (error) {
      const msg = translateAuthError(error);
      setFeedback('error', msg);
      renderAuthModalBody();
      return { ok: false, error: msg };
    }

    if (data.session && data.user) {
      writeJson('omr_student_profile', { name: cleanName, className: cleanClass });
      internal.session = data.session;
      internal.user = data.user;
      internal.profile = { id: data.user.id, email: cleanEmail, full_name: cleanName, class_name: cleanClass, role: 'student' };
      internal.activeTab = 'account';
      await pullAndMergeCloudProfile(data.user);
      setFeedback('success', 'Đăng ký thành công và đã tự động đăng nhập!');
    } else {
      internal.activeTab = 'login';
      setFeedback('success', `Đã tạo tài khoản cho ${cleanEmail}! Vui lòng kiểm tra hộp thư để xác nhận Email rồi đăng nhập.`);
    }
    renderAuthUi();
    return { ok: true };
  }

  async function sendPasswordReset(email) {
    const client = ensureClient();
    if (!client) {
      setFeedback('error', AUTH_LOCK_ERR);
      renderAuthModalBody();
      return { ok: false };
    }
    const cleanEmail = String(email || '').trim();
    if (!cleanEmail) {
      setFeedback('error', 'Vui lòng nhập Email đã đăng ký.');
      renderAuthModalBody();
      return { ok: false };
    }
    setFeedback('info', 'Đang gửi email khôi phục mật khẩu...');
    renderAuthModalBody();

    const redirectTo = window.location.origin && window.location.origin !== 'null'
      ? (window.location.origin + window.location.pathname)
      : undefined;

    const { error } = await client.auth.resetPasswordForEmail(cleanEmail, { redirectTo });
    if (error) {
      setFeedback('error', translateAuthError(error));
      renderAuthModalBody();
      return { ok: false };
    }
    setFeedback('success', `Đã gửi link đặt lại mật khẩu tới ${cleanEmail}. Hãy kiểm tra hộp thư đến hoặc thư rác!`);
    renderAuthModalBody();
    return { ok: true };
  }

  async function updatePassword(newPass, confirmPass) {
    const client = ensureClient();
    if (!client) return { ok: false };
    if (!newPass || newPass.length < 6) {
      setFeedback('error', 'Mật khẩu mới phải có ít nhất 6 ký tự.');
      renderAuthModalBody();
      return { ok: false };
    }
    if (newPass !== confirmPass) {
      setFeedback('error', 'Hai lần nhập mật khẩu mới chưa khớp.');
      renderAuthModalBody();
      return { ok: false };
    }
    const { data, error } = await client.auth.updateUser({ password: newPass });
    if (error) {
      setFeedback('error', translateAuthError(error));
      renderAuthModalBody();
      return { ok: false };
    }
    internal.user = (data && data.user) || internal.user;
    internal.activeTab = 'account';
    if (window.location.hash && window.location.hash.includes('type=recovery')) {
      try { history.replaceState(null, '', window.location.pathname + window.location.search); } catch (e) {}
    }
    setFeedback('success', 'Đã cập nhật mật khẩu mới thành công!');
    renderAuthUi();
    return { ok: true };
  }

  // Chỉ cập nhật Họ tên + Lớp. Vai trò không bao giờ được gửi từ đây.
  async function updateProfile({ fullName, className }) {
    const cleanName = String(fullName || '').trim().slice(0, 80) || 'Học sinh Lớp 10';
    const cleanClass = String(className || '').trim().slice(0, 30) || '10A1';
    const currentRole = normalizeRole(internal.profile && internal.profile.role);

    writeJson('omr_student_profile', { name: cleanName, className: cleanClass });
    if (internal.profile) {
      internal.profile.full_name = cleanName;
      internal.profile.class_name = cleanClass;
    } else {
      internal.profile = { full_name: cleanName, class_name: cleanClass, role: 'student' };
    }
    syncProfileToInputs({ full_name: cleanName, class_name: cleanClass, role: currentRole });

    if (internal.client && internal.user) {
      try {
        await internal.client.auth.updateUser({ data: { full_name: cleanName, class_name: cleanClass } });
      } catch (e) {}
      const ok = await syncNow();
      setFeedback(ok ? 'success' : 'error', ok ? 'Đã lưu hồ sơ lên Cloud!' : 'Không thể lưu lên Cloud, đã lưu tạm trên máy.');
    } else {
      setFeedback('success', 'Đã cập nhật hồ sơ cá nhân.');
    }
    renderAuthModalBody();
  }

  // Đăng xuất an toàn:
  //  - Thử đồng bộ trước. Nếu thất bại → KHÔNG xóa ngay, hỏi người dùng (Thử lại / Vẫn đăng xuất).
  //  - "Vẫn đăng xuất" (force) cất bản sao dữ liệu vào LS_PENDING_BACKUP để gộp lại lần đăng nhập sau
  //    của đúng tài khoản đó. Không gọi lại syncNow → không có vòng lặp.
  async function logout(opts) {
    const force = Boolean(opts && opts.force);
    if (internal.loggingOut) return { ok: false, busy: true };
    internal.loggingOut = true;
    try {
      if (internal.client && internal.user) {
        if (!force) {
          setFeedback('info', 'Đang đồng bộ dữ liệu trước khi đăng xuất...');
          renderAuthModalBody();
          const ok = await syncNow();
          if (!ok) {
            internal.logoutBlocked = true;
            setFeedback('error', 'Chưa đồng bộ được lên Cloud (mất mạng hoặc máy chủ bận). Dữ liệu vẫn còn trên máy này. Hãy thử lại, hoặc chọn "Vẫn đăng xuất" — dữ liệu chưa đồng bộ sẽ được cất giữ trên máy và tự gộp lại khi bạn đăng nhập lại.');
            renderAuthModalBody();
            return { ok: false, syncFailed: true };
          }
        } else {
          try {
            writeJson(LS_PENDING_BACKUP, { uid: internal.user.id, at: new Date().toISOString(), snap: snapshotLocalStudyData() });
          } catch (e) {}
        }
        try { await internal.client.auth.signOut(); } catch (e) {
          try { await internal.client.auth.signOut({ scope: 'local' }); } catch (e2) {}
        }
      }
    } finally {
      internal.loggingOut = false;
    }
    internal.logoutBlocked = false;
    internal.teacherApp = null;
    internal.session = null;
    internal.user = null;
    internal.profile = null;
    internal.syncStatus = 'idle';
    internal.lastSyncLabel = '';
    internal.activeTab = 'login';
    clearUserStudyStorage();
    setFeedback('info', 'Đã đăng xuất. Trình duyệt đã trở về Chế độ Khách riêng tư.');
    renderAuthUi();
    return { ok: true };
  }

  // =========================================================================
  // ĐƠN XIN TRỞ THÀNH GIÁO VIÊN (phía học sinh)
  // Bảng public.teacher_applications — RLS cho phép học sinh đọc/tạo đơn của chính mình.
  // Duyệt/từ chối chỉ do Admin qua RPC (xem admin-studio.js).
  // =========================================================================
  function getTeacherAppState() {
    if (!internal.teacherApp) internal.teacherApp = { loading: false, loaded: false, latest: null, error: '', submitting: false, uid: '' };
    return internal.teacherApp;
  }

  async function loadTeacherApplication(force) {
    const st = getTeacherAppState();
    if (!internal.client || !internal.user) return;
    if (st.loading) return;
    if (st.loaded && !force && st.uid === internal.user.id) return;
    st.loading = true; st.error = '';
    renderAuthModalBody();
    try {
      const { data, error } = await internal.client
        .from('teacher_applications')
        .select('id,status,message,created_at,reviewed_at')
        .eq('user_id', internal.user.id)
        .order('created_at', { ascending: false })
        .limit(1);
      if (error) throw error;
      st.latest = (Array.isArray(data) && data[0]) || null;
      st.loaded = true;
      st.uid = internal.user.id;
    } catch (err) {
      st.error = isMissingTableError(err)
        ? 'Máy chủ chưa bật chức năng đơn xin làm giáo viên.'
        : 'Không tải được trạng thái đơn. Vui lòng thử lại.';
    } finally {
      st.loading = false;
      renderAuthModalBody();
    }
  }

  async function submitTeacherApplication(message) {
    const st = getTeacherAppState();
    if (!internal.client || !internal.user || st.submitting) return { ok: false };
    const msg = String(message || '').trim();
    if (msg.length < 10) {
      st.error = 'Vui lòng viết ít nhất 10 ký tự giới thiệu (trường, môn dạy, lý do...).';
      renderAuthModalBody();
      return { ok: false };
    }
    if (msg.length > 600) {
      st.error = 'Nội dung tối đa 600 ký tự.';
      renderAuthModalBody();
      return { ok: false };
    }
    st.submitting = true; st.error = '';
    renderAuthModalBody();
    try {
      // Kiểm tra lại trên máy chủ: không cho gửi khi đang có đơn chờ duyệt.
      const { data: pend, error: pErr } = await internal.client
        .from('teacher_applications')
        .select('id')
        .eq('user_id', internal.user.id)
        .eq('status', 'pending')
        .limit(1);
      if (pErr) throw pErr;
      if (Array.isArray(pend) && pend.length) {
        st.error = 'Bạn đã có một đơn đang chờ duyệt.';
      } else {
        const { error } = await internal.client
          .from('teacher_applications')
          .insert({ user_id: internal.user.id, message: msg, status: 'pending' });
        if (error) {
          if (String(error.code) === '23505') st.error = 'Bạn đã có một đơn đang chờ duyệt.';
          else throw error;
        }
      }
    } catch (err) {
      console.warn('[CloudAuth] submitTeacherApplication:', err);
      st.error = 'Gửi đơn thất bại: ' + ((err && err.message) || 'lỗi kết nối') + '. Vui lòng thử lại.';
    } finally {
      st.submitting = false;
    }
    // Luôn đọc lại trạng thái thật từ máy chủ, không tự báo thành công.
    const submitError = st.error;
    st.loaded = false;
    await loadTeacherApplication(true);
    if (submitError && !st.error) { st.error = submitError; renderAuthModalBody(); }
    return { ok: !submitError && Boolean(st.latest && st.latest.status === 'pending') };
  }

  // Làm mới vai trò từ máy chủ (sau khi Admin duyệt) mà không cần đăng xuất.
  async function refreshRoleFromServer() {
    if (!internal.client || !internal.user) return;
    try {
      const { data, error } = await internal.client
        .from('student_profiles').select('role').eq('id', internal.user.id).maybeSingle();
      if (error) throw error;
      if (internal.profile) internal.profile.role = normalizeRole(data && data.role);
      getTeacherAppState().roleCheckedStudent = normalizeRole(data && data.role) === 'student';
      setFeedback('success', normalizeRole(data && data.role) === 'student'
        ? 'Đã kiểm tra: tài khoản vẫn là Học sinh.'
        : 'Đã cập nhật quyền mới từ máy chủ!');
    } catch (e) {
      setFeedback('error', 'Không kiểm tra được quyền từ máy chủ.');
    }
    getTeacherAppState().loaded = false;
    renderAuthUi();
  }

  function fmtDateVi(iso) {
    if (!iso) return '';
    try {
      const d = new Date(iso);
      return d.toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit', year: 'numeric' });
    } catch (e) { return ''; }
  }

  function renderTeacherApplicationCard() {
    const st = getTeacherAppState();
    if (!st.loaded && !st.loading && !st.error) {
      setTimeout(() => loadTeacherApplication(false), 0);
    }
    const latest = st.latest;
    let status = latest ? latest.status : 'none';
    if (status === 'approved' && st.roleCheckedStudent) status = 'revoked';
    const errHtml = st.error ? `<div class="ta-msg ta-msg--error" role="alert">${esc(st.error)}</div>` : '';
    let inner = '';
    if (st.loading && !st.loaded) {
      inner = `<div class="ta-skel" aria-busy="true"><span></span><span></span></div>`;
    } else if (status === 'pending') {
      inner = `
        <div class="ta-status ta-status--pending"><span class="ta-dot"></span>Đơn đang chờ Quản trị viên duyệt</div>
        <div class="ta-meta">Gửi lúc <span class="font-mono">${esc(fmtDateVi(latest.created_at))}</span></div>
        <blockquote class="ta-quote">${esc(latest.message || '')}</blockquote>
        <button type="button" id="authTaReloadBtn" class="ta-btn ta-btn--ghost" ${st.loading ? 'disabled' : ''}>${st.loading ? 'Đang kiểm tra...' : '↻ Kiểm tra trạng thái'}</button>`;
    } else if (status === 'approved') {
      inner = `
        <div class="ta-status ta-status--ok"><span class="ta-dot"></span>Đơn đã được duyệt</div>
        <div class="ta-meta">Duyệt lúc <span class="font-mono">${esc(fmtDateVi(latest.reviewed_at))}</span>. Bấm nút dưới để nhận quyền Giáo viên.</div>
        <button type="button" id="authTaRefreshRoleBtn" class="ta-btn ta-btn--primary">Nhận quyền Giáo viên</button>`;
    } else {
      const rejected = status === 'rejected' || status === 'revoked';
      inner = `
        ${status === 'revoked' ? `<div class="ta-status ta-status--bad"><span class="ta-dot"></span>Quyền Giáo viên của tài khoản này đã bị thu hồi</div>
        <div class="ta-meta">Nếu cần, bạn có thể gửi đơn mới.</div>` : rejected ? `<div class="ta-status ta-status--bad"><span class="ta-dot"></span>Đơn trước đã bị từ chối${latest.reviewed_at ? ' (' + esc(fmtDateVi(latest.reviewed_at)) + ')' : ''}</div>
        <div class="ta-meta">Bạn có thể bổ sung thông tin và gửi lại.</div>` : `
        <p class="ta-lead">Bạn là giáo viên? Gửi đơn để Quản trị viên xác minh. Sau khi được duyệt, bạn có thể tạo lớp, giao bài và mở phòng thi.</p>`}
        <form id="authTaForm" class="space-y-2" novalidate>
          <label for="authTaMessage" class="block font-semibold text-slate-600">Giới thiệu ngắn (trường, môn dạy, cách liên hệ):</label>
          <textarea id="authTaMessage" rows="3" maxlength="600" required class="ta-input" placeholder="VD: GV Vật lí THPT ..., dạy khối 10, muốn tạo lớp 10A3 để giao bài.">${esc(st.draft || '')}</textarea>
          <div class="flex items-center justify-between gap-2">
            <span class="text-[10px] text-slate-400"><span id="authTaCount" class="font-mono">${(st.draft || '').length}</span>/600</span>
            <button type="submit" class="ta-btn ta-btn--primary" ${st.submitting ? 'disabled aria-busy="true"' : ''}>${st.submitting ? 'Đang gửi...' : (rejected ? 'Gửi lại đơn' : 'Gửi đơn')}</button>
          </div>
        </form>`;
    }
    return `
      <section class="ta-card" aria-labelledby="taTitle">
        <h3 id="taTitle" class="ta-title">ĐĂNG KÝ TRỞ THÀNH GIÁO VIÊN</h3>
        ${errHtml}
        ${inner}
      </section>`;
  }

  // =========================================================================
  // UI RENDERING
  // =========================================================================
  function openAuthModal(tab, gateTitle) {
    const modal = document.getElementById('authModal');
    if (!modal) return;
    if (gateTitle) {
      internal.gateNotice = String(gateTitle);
    } else if (!tab || tab === 'account') {
      internal.gateNotice = '';
    }
    if (tab && tab !== 'setup') {
      internal.activeTab = tab;
      setFeedback(null, '');
    } else {
      internal.activeTab = internal.user ? 'account' : 'login';
    }
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    renderAuthModalBody();
    if (window.lucide) window.lucide.createIcons({ root: modal });
  }

  function closeAuthModal() {
    const modal = document.getElementById('authModal');
    if (!modal) return;
    internal.gateNotice = '';
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }

  function isTeacherRole() {
    if (!internal.user || !internal.profile) return false;
    return internal.profile.role === 'teacher' || internal.profile.role === 'admin';
  }

  function checkGate(gateKey, featureTitle, opts) {
    if (window.SiteAdmin && typeof window.SiteAdmin.isUserBlocked === 'function' && window.SiteAdmin.isUserBlocked()) {
      return false;
    }
    if (window.SiteAdmin && typeof window.SiteAdmin.isUserFeatureRestricted === 'function') {
      const restricted = window.SiteAdmin.isUserFeatureRestricted(gateKey);
      if (restricted) {
        if (!opts || !opts.silent) {
          alert(`🚫 Tài khoản của bạn hiện bị Quản trị viên giới hạn quyền: ${featureTitle}.`);
        }
        return false;
      }
    }
    if (gateKey === 'proctorCreate' || gateKey === 'teacherStudio') {
      if (!internal.user) {
        if (!opts || !opts.silent) {
          openAuthModal('login', featureTitle || 'Tính năng Giáo viên (Tạo phòng thi & Quản lý Lớp)');
        }
        return false;
      }
      if (!isTeacherRole()) {
        if (!opts || !opts.silent) {
          alert('👩‍🏫 CHỈ DÀNH CHO GIÁO VIÊN:\nTài khoản Học sinh không có quyền tạo phòng thi hoặc quản lý lớp.\nBạn có thể dùng mục Tự luyện, Vào phòng hoặc Tham gia lớp bằng mã từ giáo viên!');
        }
        return false;
      }
      return true;
    }
    if (!internal.user) {
      const shouldLock = window.SiteAdmin && typeof window.SiteAdmin.shouldGateGuest === 'function'
        ? window.SiteAdmin.shouldGateGuest(gateKey)
        : false;
      if (shouldLock) {
        if (!opts || !opts.silent) {
          openAuthModal('login', featureTitle || 'Tính năng thành viên');
        }
        return false;
      }
    }
    return true;
  }

  async function forceGuestLogout(reason) {
    internal.session = null;
    internal.user = null;
    internal.profile = null;
    internal.syncStatus = 'idle';
    internal.lastSyncLabel = '';
    internal.activeTab = 'login';
    internal.gateNotice = '';
    try {
      if (internal.client) await internal.client.auth.signOut();
    } catch (e) {}
    clearUserStudyStorage();
    setFeedback('error', reason || 'Phiên đăng nhập đã được Quản trị viên kết thúc từ xa.');
    renderAuthUi();
  }

  function refreshMemberGateBadges() {
    if (typeof document === 'undefined' || !document.querySelectorAll) return;
    document.querySelectorAll('[data-member-gate]').forEach(el => {
      const gKey = el.getAttribute('data-member-gate');
      const gated = !internal.user && window.SiteAdmin && typeof window.SiteAdmin.shouldGateGuest === 'function'
        ? window.SiteAdmin.shouldGateGuest(gKey)
        : false;
      el.classList.toggle('ed-member-locked', gated);
      let badge = el.querySelector ? el.querySelector('.ed-gate-lock') : null;
      if (gated) {
        if (!badge && el.appendChild && document.createElement) {
          badge = document.createElement('span');
          badge.className = 'ed-gate-lock ed-member-lock-chip';
          badge.textContent = '🔒';
          badge.title = 'Đăng nhập tài khoản để mở khóa tính năng này';
          el.appendChild(badge);
        }
      } else if (badge && badge.remove) {
        badge.remove();
      }
    });

    document.querySelectorAll('[data-teacher-gate]').forEach(el => {
      const lockedForUser = !isTeacherRole();
      el.classList.toggle('ed-teacher-locked', lockedForUser);
      let badge = el.querySelector ? el.querySelector('.ed-teacher-lock') : null;
      if (lockedForUser) {
        if (!badge && el.appendChild && document.createElement) {
          badge = document.createElement('span');
          badge.className = 'ed-teacher-lock ed-member-lock-chip';
          badge.textContent = '🔒 GV';
          badge.title = 'Chỉ dành cho tài khoản Giáo viên';
          el.appendChild(badge);
        }
      } else if (badge && badge.remove) {
        badge.remove();
      }
    });
  }

  function switchAuthTab(tab) {
    if (tab === 'setup') return;
    internal.activeTab = tab;
    setFeedback(null, '');
    renderAuthModalBody();
  }

  function renderHeaderAuth() {
    const ov = (window.SiteAdmin && typeof window.SiteAdmin.getMyOverride === 'function')
      ? window.SiteAdmin.getMyOverride(internal.user)
      : null;
    const area = document.getElementById('headerAuthArea');
    if (area) {
      if (internal.user) {
        const name = (ov && ov.forcedName) || (internal.profile && internal.profile.full_name) || (internal.user.user_metadata && internal.user.user_metadata.full_name) || internal.user.email || 'Tài khoản';
        const rawRole = (internal.profile && internal.profile.role) || 'student';
        const isAdminUser = rawRole === 'admin';
        const role = isAdminUser ? 'ADMIN' : (rawRole === 'teacher' ? 'GV' : 'HS');
        const initial = String(name).trim().charAt(0).toUpperCase() || 'U';
        const dotColor = internal.syncStatus === 'syncing'
          ? 'bg-amber-400 animate-pulse'
          : (internal.syncStatus === 'error' ? 'bg-rose-500' : 'bg-emerald-400');
        const roleBadgeCls = isAdminUser
          ? 'bg-amber-300 text-slate-950'
          : 'bg-emerald-200/80 text-emerald-900';
        const isTeacherUser = rawRole === 'teacher' || isAdminUser;
        const adminBtnHtml = isAdminUser
          ? `<button id="headerAdminBtn" type="button" onclick="window.SiteAdmin && window.SiteAdmin.openModal()"
                     class="px-2 sm:px-2.5 py-1.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white font-extrabold text-xs flex items-center gap-1 shadow-xs transition cursor-pointer whitespace-nowrap"
                     title="Mở Bảng điều khiển Quản trị Website (Admin)">
               <span>🛡️</span>
               <span class="hidden md:inline">Admin</span>
             </button>`
          : '';
        const teacherBtnHtml = isTeacherUser
          ? `<button id="headerTeacherBtn" type="button" onclick="window.TeacherStudio && window.TeacherStudio.openModal()"
                     class="px-2 sm:px-2.5 py-1.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-extrabold text-xs flex items-center gap-1 shadow-xs transition cursor-pointer whitespace-nowrap"
                     title="Mở Bảng Giáo Viên & Quản lý Lớp học">
               <span>👩‍🏫</span>
               <span class="hidden md:inline">Lớp học</span>
             </button>`
          : `<button id="headerStudentClassBtn" type="button" onclick="window.TeacherStudio && window.TeacherStudio.openStudentClassModal()"
                     class="flex px-2 sm:px-2.5 py-1.5 rounded-xl bg-sky-50 hover:bg-sky-100 border border-sky-200 text-sky-800 font-bold text-xs items-center gap-1 transition cursor-pointer whitespace-nowrap"
                     title="Lớp học của em & Bài tập giáo viên giao">
               <span>🏫</span>
               <span class="hidden md:inline">Lớp</span>
             </button>`;
        const customBadgeHtml = (ov && ov.customBadge)
          ? `<span class="hidden sm:inline-block px-1.5 py-0.2 rounded bg-amber-100 text-amber-900 border border-amber-300 text-[9px] font-black max-w-[90px] truncate">${esc(ov.customBadge)}</span>`
          : '';

        area.innerHTML = `
          ${adminBtnHtml}
          ${teacherBtnHtml}
          <button id="headerAccountBtn" type="button" onclick="window.CloudAuth && window.CloudAuth.openModal('account')"
                  class="px-2 sm:px-2.5 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-950 font-bold text-xs flex items-center gap-1 sm:gap-1.5 transition cursor-pointer whitespace-nowrap"
                  title="Tài khoản (${esc(internal.user.email)})">
            <span class="w-5 h-5 rounded-full ${isAdminUser ? 'bg-violet-700' : 'bg-emerald-600'} text-white text-[10px] font-black flex items-center justify-center relative shrink-0">
              ${esc(initial)}
              <span class="w-2 h-2 rounded-full ${dotColor} border border-white absolute -bottom-0.5 -right-0.5"></span>
            </span>
            <span class="max-w-[64px] sm:max-w-[96px] truncate hidden min-[420px]:inline">${esc(name)}</span>
            ${customBadgeHtml}
            <span class="px-1.5 py-0.2 rounded ${roleBadgeCls} font-mono text-[9px] font-black">${role}</span>
          </button>
        `;
      } else {
        area.innerHTML = `
          <button id="openAuthModalBtn" type="button" onclick="window.CloudAuth && window.CloudAuth.openModal('login')"
                  class="px-2.5 sm:px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs flex items-center gap-1 sm:gap-1.5 shadow-2xs transition cursor-pointer whitespace-nowrap">
            <i data-lucide="user-circle-2" class="w-3.5 h-3.5 shrink-0"></i>
            <span>Đăng nhập</span>
          </button>
        `;
      }
    }

    const lobbyPill = document.getElementById('lobbyAuthStatusPill');
    if (lobbyPill) {
      const cfg = getConfig();
      if (internal.user) {
        const syncText = internal.syncStatus === 'syncing'
          ? '🔄 Đang đồng bộ Đám mây...'
          : (internal.syncStatus === 'error'
              ? '⚠️ Đang lưu tạm trên máy (chờ đồng bộ lại)'
              : `☁️ Đã đồng bộ Đám mây${internal.lastSyncLabel ? ' (' + internal.lastSyncLabel + ')' : ''}`);
        const customSuffix = (ov && ov.customBadge) ? ` • ${ov.customBadge}` : '';
        lobbyPill.className = 'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200 cursor-pointer max-w-full';
        lobbyPill.textContent = syncText + customSuffix;
        lobbyPill.onclick = () => openAuthModal('account');
      } else if (cfg.valid) {
        lobbyPill.className = 'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200 cursor-pointer hover:bg-indigo-100 max-w-full';
        lobbyPill.textContent = 'Chế độ Khách • Đăng nhập để mở full tính năng';
        lobbyPill.onclick = () => openAuthModal('login');
      } else {
        lobbyPill.className = 'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-600 border border-slate-200 max-w-full';
        lobbyPill.textContent = 'Chế độ Khách • Lưu cục bộ trên thiết bị này';
        lobbyPill.onclick = null;
      }
    }

    const lobbyAuthBtn = document.getElementById('lobbyAuthBtn');
    if (lobbyAuthBtn) {
      if (internal.user) {
        lobbyAuthBtn.className = 'px-2.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-1 shadow-2xs transition cursor-pointer whitespace-nowrap';
        lobbyAuthBtn.innerHTML = '<span>☁️ Tài khoản</span>';
        lobbyAuthBtn.onclick = () => openAuthModal('account');
      } else {
        lobbyAuthBtn.className = 'px-2.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold inline-flex items-center gap-1 shadow-2xs transition cursor-pointer whitespace-nowrap';
        lobbyAuthBtn.innerHTML = '<span>🔑 Đăng nhập</span>';
        lobbyAuthBtn.onclick = () => openAuthModal('login');
      }
    }
    refreshMemberGateBadges();
    if (window.SiteAdmin && typeof window.SiteAdmin.updateAdminPendingBadge === 'function') window.SiteAdmin.updateAdminPendingBadge();
  }

  function renderFeedbackBanner() {
    if (!internal.feedback || !internal.feedback.text) return '';
    const styles = {
      error: 'bg-rose-50 border-rose-200 text-rose-800',
      success: 'bg-emerald-50 border-emerald-200 text-emerald-800',
      info: 'bg-blue-50 border-blue-200 text-blue-800'
    }[internal.feedback.type] || 'bg-slate-50 border-slate-200 text-slate-800';
    return `<div class="p-3 rounded-xl border text-xs font-semibold ${styles}">${esc(internal.feedback.text)}</div>`;
  }

  function renderAuthModalBody() {
    const body = document.getElementById('authModalBody');
    if (!body) return;
    const isLoggedIn = Boolean(internal.user);
    const tab = (internal.activeTab === 'setup') ? (isLoggedIn ? 'account' : 'login') : internal.activeTab;

    const tabs = isLoggedIn
      ? [['account', '👤 Tài khoản & Đồng bộ']]
      : [['login', 'Đăng nhập'], ['register', 'Đăng ký'], ['forgot', 'Quên mật khẩu']];

    const navHtml = (tab === 'recovery' || tabs.length <= 1) ? '' : `
      <div class="flex flex-wrap gap-1 p-1 rounded-xl bg-slate-100 border border-slate-200 text-xs font-bold mb-4">
        ${tabs.map(([k, lbl]) => `
          <button type="button" onclick="window.CloudAuth.switchTab('${k}')"
                  class="flex-1 min-w-[90px] py-2 px-2.5 rounded-lg transition cursor-pointer ${tab === k ? 'bg-white text-indigo-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'}">
            ${lbl}
          </button>
        `).join('')}
      </div>
    `;

    let contentHtml = '';
    if (tab === 'recovery') {
      contentHtml = `
        <form id="authRecoveryForm" class="space-y-3 text-xs">
          <div>
            <label class="block font-bold text-slate-700 mb-1">Mật khẩu mới (tối thiểu 6 ký tự):</label>
            <input type="password" id="authRecPass1" required minlength="6" placeholder="••••••••" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-indigo-600 focus:outline-none" />
          </div>
          <div>
            <label class="block font-bold text-slate-700 mb-1">Nhập lại mật khẩu mới:</label>
            <input type="password" id="authRecPass2" required minlength="6" placeholder="••••••••" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-indigo-600 focus:outline-none" />
          </div>
          <button type="submit" class="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-sm cursor-pointer transition">
            Lưu mật khẩu mới
          </button>
        </form>
      `;
    } else if (tab === 'account' && isLoggedIn) {
      const p = internal.profile || {};
      const curName = p.full_name || snapshotLocalStudyData().full_name;
      const curClass = p.class_name || snapshotLocalStudyData().class_name;
      const curRole = normalizeRole(p.role, 'student');
      const isAdminUser = curRole === 'admin';
      const isTeacherUser = curRole === 'teacher' || isAdminUser;
      const adminCardHtml = isAdminUser ? `
          <div class="p-3.5 rounded-2xl bg-gradient-to-r from-violet-950 via-indigo-900 to-slate-900 text-white border border-violet-500/40 shadow-md flex flex-wrap items-center justify-between gap-2.5">
            <div>
              <div class="text-xs font-black flex items-center gap-1.5">
                <span>🛡️ QUYỀN QUẢN TRỊ VIÊN (ADMIN)</span>
              </div>
              <div class="text-[11px] text-indigo-200 mt-0.5">
                Tùy chỉnh giao diện, thông báo, bật/tắt tính năng &amp; quản lý thành viên toàn trang.
              </div>
            </div>
            <div class="flex flex-wrap gap-2 shrink-0">
              <button type="button" id="authOpenAppsBtn" onclick="window.CloudAuth && window.CloudAuth.closeModal(); window.SiteAdmin && window.SiteAdmin.openModal('apps');"
                      class="px-3.5 py-2 rounded-xl bg-white hover:bg-indigo-50 text-indigo-900 font-black text-xs cursor-pointer shadow-sm transition">
                📝 Duyệt đơn giáo viên${(window.SiteAdmin && typeof window.SiteAdmin.pendingAppsCount === 'function' && window.SiteAdmin.pendingAppsCount()) ? ' (' + window.SiteAdmin.pendingAppsCount() + ')' : ''}
              </button>
              <button type="button" id="authOpenAdminBtn" onclick="window.CloudAuth && window.CloudAuth.closeModal(); window.SiteAdmin && window.SiteAdmin.openModal();"
                      class="px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs cursor-pointer shadow-sm transition">
                ⚙️ Bảng điều khiển Admin
              </button>
            </div>
          </div>
      ` : '';
      const roleActionCardHtml = isTeacherUser ? `
          <div class="p-3.5 rounded-2xl bg-gradient-to-r from-purple-900 via-indigo-900 to-slate-900 text-white border border-purple-400/40 shadow-md flex flex-wrap items-center justify-between gap-2.5">
            <div>
              <div class="text-xs font-black flex items-center gap-1.5">
                <span>👩‍🏫 KHÔNG GIAN GIÁO VIÊN &amp; TẠO LỚP HỌC</span>
              </div>
              <div class="text-[11px] text-purple-200 mt-0.5">
                Tạo lớp, lấy mã mời học sinh, giao bài tập, theo dõi sổ điểm &amp; mở phòng thi Giám thị.
              </div>
            </div>
            <button type="button" id="authOpenTeacherBtn" onclick="window.CloudAuth && window.CloudAuth.closeModal(); window.TeacherStudio && window.TeacherStudio.openModal();"
                    class="px-3.5 py-2 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-black text-xs cursor-pointer shadow-sm transition shrink-0">
              🏫 Quản lý Lớp &amp; Đề
            </button>
          </div>
      ` : `
          <div class="p-3.5 rounded-2xl bg-gradient-to-r from-sky-50 to-indigo-50 border border-sky-200 flex flex-wrap items-center justify-between gap-2.5">
            <div>
              <div class="text-xs font-black text-sky-950 flex items-center gap-1.5">
                <span>🏫 LỚP HỌC CỦA EM</span>
              </div>
              <div class="text-[11px] text-sky-800 mt-0.5">
                Nhập mã lớp do thầy/cô cấp để nhận bài kiểm tra &amp; lưu điểm vào sổ lớp.
              </div>
            </div>
            <button type="button" id="authOpenStudentClassBtn" onclick="window.CloudAuth && window.CloudAuth.closeModal(); window.TeacherStudio && window.TeacherStudio.openStudentClassModal();"
                    class="px-3.5 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-black text-xs cursor-pointer shadow-xs transition shrink-0">
              🎓 Vào Lớp học
            </button>
          </div>
      `;
      const roleLabel = isAdminUser ? '🛡️ Quản trị viên (Admin)' : (curRole === 'teacher' ? '👩‍🏫 Giáo viên' : '🎓 Học sinh');
      const teacherAppHtml = curRole === 'student' ? renderTeacherApplicationCard() : '';
      const logoutBlockedHtml = internal.logoutBlocked ? `
          <div class="flex flex-wrap justify-end gap-2" role="group" aria-label="Lựa chọn khi chưa đồng bộ">
            <button type="button" id="authLogoutRetryBtn" class="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold cursor-pointer">↻ Thử đồng bộ lại rồi đăng xuất</button>
            <button type="button" id="authLogoutForceBtn" class="px-3.5 py-2 rounded-xl bg-white border border-rose-300 text-rose-700 font-bold cursor-pointer">Vẫn đăng xuất (cất dữ liệu trên máy)</button>
          </div>` : '';
      contentHtml = `
        <div class="space-y-4 text-xs">
          ${adminCardHtml}
          ${roleActionCardHtml}
          <div class="p-3.5 rounded-2xl bg-emerald-50/70 border border-emerald-200 flex flex-wrap items-center justify-between gap-2">
            <div>
              <div class="font-extrabold text-emerald-950 text-sm">${esc(internal.user.email)}</div>
              <div class="text-[11px] text-emerald-700 mt-0.5">
                ${internal.syncStatus === 'syncing' ? '🔄 Đang đồng bộ lên Đám mây...' : (internal.syncStatus === 'error' ? '⚠️ Chưa thể đồng bộ máy chủ (đang lưu tạm trên máy)' : `☁️ Đã đồng bộ${internal.lastSyncLabel ? ' lúc ' + internal.lastSyncLabel : ''}`)}
              </div>
            </div>
            <button type="button" id="authManualSyncBtn" class="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold cursor-pointer transition">
              ↻ Đồng bộ ngay
            </button>
          </div>

          <form id="authProfileForm" class="p-3.5 rounded-2xl border border-slate-200 space-y-3">
            <div class="font-extrabold text-slate-700 uppercase text-[11px]">Thông tin tài khoản</div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div>
                <label class="block font-semibold text-slate-600 mb-1">Họ và tên:</label>
                <input type="text" id="authProfName" value="${esc(curName)}" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-semibold" />
              </div>
              <div>
                <label class="block font-semibold text-slate-600 mb-1">Lớp / Đơn vị:</label>
                <input type="text" id="authProfClass" value="${esc(curClass)}" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-semibold" />
              </div>
            </div>
            <div>
              <span class="block font-semibold text-slate-600 mb-1">Vai trò tài khoản:</span>
              <div id="authProfRoleView" class="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold bg-slate-50 text-slate-700">${roleLabel}</div>
              <div class="text-[10px] text-slate-400 mt-1">Vai trò do máy chủ xác nhận. Học sinh muốn làm Giáo viên hãy gửi đơn bên dưới.</div>
            </div>
            <button type="submit" class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold cursor-pointer transition">
              Lưu thông tin hồ sơ
            </button>
          </form>

          <form id="authChangePassForm" class="p-3.5 rounded-2xl border border-slate-200 space-y-2.5">
            <div class="font-extrabold text-slate-700 uppercase text-[11px]">Đổi mật khẩu</div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <input type="password" id="authChgPass1" placeholder="Mật khẩu mới (>= 6 ký tự)" minlength="6" class="px-3 py-2 rounded-xl border border-slate-300 text-xs" />
              <input type="password" id="authChgPass2" placeholder="Nhập lại mật khẩu mới" minlength="6" class="px-3 py-2 rounded-xl border border-slate-300 text-xs" />
            </div>
            <button type="submit" class="px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-900 text-white font-bold cursor-pointer transition">
              Cập nhật mật khẩu
            </button>
          </form>

          ${teacherAppHtml}

          ${logoutBlockedHtml}
          <div class="flex justify-end pt-1">
            <button type="button" id="authLogoutBtn" class="px-4 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 font-extrabold cursor-pointer transition">
              Đăng xuất tài khoản
            </button>
          </div>
        </div>
      `;
    } else if (tab === 'register') {
      const snap = snapshotLocalStudyData();
      contentHtml = `
        <form id="authRegisterForm" class="space-y-3 text-xs">
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <div class="sm:col-span-2">
              <label class="block font-bold text-slate-700 mb-1">Họ và tên:</label>
              <input type="text" id="authRegName" required value="${esc(snap.full_name === 'Học sinh Lớp 10' ? '' : snap.full_name)}" placeholder="Ví dụ: Nguyễn Văn An" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:border-indigo-600 focus:outline-none" />
            </div>
            <div>
              <label class="block font-bold text-slate-700 mb-1">Lớp:</label>
              <input type="text" id="authRegClass" value="${esc(snap.class_name)}" placeholder="10A1" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:border-indigo-600 focus:outline-none" />
            </div>
          </div>
          <div class="text-[11px] text-slate-500 leading-relaxed">
            Tài khoản mới là <b>Học sinh</b>. Thầy/cô muốn tạo lớp &amp; phòng thi: sau khi đăng ký, vào <b>Tài khoản</b> → <b>Đăng ký trở thành giáo viên</b> để gửi đơn cho Quản trị viên duyệt.
          </div>
          <div>
            <label class="block font-bold text-slate-700 mb-1">Email:</label>
            <input type="email" id="authRegEmail" required placeholder="hocsinh@gmail.com" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:border-indigo-600 focus:outline-none" />
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div>
              <label class="block font-bold text-slate-700 mb-1">Mật khẩu (>= 6 ký tự):</label>
              <input type="password" id="authRegPassword" required minlength="6" placeholder="••••••••" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:border-indigo-600 focus:outline-none" />
            </div>
            <div>
              <label class="block font-bold text-slate-700 mb-1">Nhập lại mật khẩu:</label>
              <input type="password" id="authRegPassword2" required minlength="6" placeholder="••••••••" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:border-indigo-600 focus:outline-none" />
            </div>
          </div>
          <button type="submit" class="w-full py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 text-white font-extrabold text-sm cursor-pointer shadow-md transition">
            Tạo tài khoản &amp; Đồng bộ ngay
          </button>
          <div class="text-[11px] text-slate-500 text-center">
            Mọi bài thi &amp; Sổ Ôn Tập vừa làm ở Chế độ Khách sẽ tự động gộp vào tài khoản mới!
          </div>
        </form>
      `;
    } else if (tab === 'forgot') {
      contentHtml = `
        <form id="authForgotForm" class="space-y-3 text-xs">
          <p class="text-slate-600 leading-relaxed">
            Nhập Email bạn đã dùng để đăng ký. Hệ thống sẽ gửi liên kết đặt lại mật khẩu mới vào hộp thư của bạn.
          </p>
          <div>
            <label class="block font-bold text-slate-700 mb-1">Email tài khoản:</label>
            <input type="email" id="authForgotEmail" required placeholder="hocsinh@gmail.com" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-indigo-600 focus:outline-none" />
          </div>
          <button type="submit" class="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-extrabold text-sm cursor-pointer transition">
            Gửi link khôi phục mật khẩu
          </button>
          <div class="text-center">
            <button type="button" onclick="window.CloudAuth.switchTab('login')" class="text-indigo-600 font-bold hover:underline cursor-pointer">
              ← Quay lại Đăng nhập
            </button>
          </div>
        </form>
      `;
    } else {
      contentHtml = `
        <form id="authLoginForm" class="space-y-3 text-xs">
          <div>
            <label class="block font-bold text-slate-700 mb-1">Email:</label>
            <input type="email" id="authLoginEmail" required placeholder="hocsinh@gmail.com" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-indigo-600 focus:outline-none" />
          </div>
          <div>
            <div class="flex items-center justify-between mb-1">
              <label class="font-bold text-slate-700">Mật khẩu:</label>
              <button type="button" onclick="window.CloudAuth.switchTab('forgot')" class="text-[11px] font-bold text-indigo-600 hover:underline cursor-pointer">
                Quên mật khẩu?
              </button>
            </div>
            <input type="password" id="authLoginPassword" required placeholder="••••••••" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-indigo-600 focus:outline-none" />
          </div>
          <button type="submit" class="w-full py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 text-white font-extrabold text-sm cursor-pointer shadow-md transition">
            Đăng nhập &amp; Đồng bộ
          </button>
          <div class="text-center text-[11px] text-slate-500">
            Chưa có tài khoản?
            <button type="button" onclick="window.CloudAuth.switchTab('register')" class="text-indigo-600 font-bold hover:underline cursor-pointer">Đăng ký miễn phí</button>
          </div>
        </form>
      `;
    }

    const gateBannerHtml = (!isLoggedIn && internal.gateNotice) ? `
      <div class="mb-3.5 p-3.5 rounded-2xl bg-gradient-to-r from-amber-50 to-indigo-50 border border-amber-300 text-xs space-y-1.5">
        <div class="font-extrabold text-amber-950 flex items-center gap-1.5">
          <span>🔒 Tính năng dành riêng cho Thành viên</span>
        </div>
        <div class="text-slate-700 leading-relaxed">
          Chức năng <b>${esc(internal.gateNotice)}</b> hiện chỉ mở cho tài khoản đã đăng nhập. Hãy đăng nhập hoặc tạo tài khoản miễn phí để mở khóa ngay!
        </div>
      </div>
    ` : '';

    body.innerHTML = `${gateBannerHtml}${navHtml}<div class="space-y-3">${renderFeedbackBanner()}${contentHtml}</div>`;
    bindAuthModalEvents();
  }

  function bindAuthModalEvents() {
    const loginForm = document.getElementById('authLoginForm');
    if (loginForm) {
      loginForm.onsubmit = (e) => {
        e.preventDefault();
        login({
          email: (document.getElementById('authLoginEmail') || {}).value,
          password: (document.getElementById('authLoginPassword') || {}).value
        });
      };
    }

    const regForm = document.getElementById('authRegisterForm');
    if (regForm) {
      regForm.onsubmit = (e) => {
        e.preventDefault();
        register({
          fullName: (document.getElementById('authRegName') || {}).value,
          className: (document.getElementById('authRegClass') || {}).value,
          email: (document.getElementById('authRegEmail') || {}).value,
          password: (document.getElementById('authRegPassword') || {}).value,
          confirmPassword: (document.getElementById('authRegPassword2') || {}).value
        });
      };
    }

    const forgotForm = document.getElementById('authForgotForm');
    if (forgotForm) {
      forgotForm.onsubmit = (e) => {
        e.preventDefault();
        sendPasswordReset((document.getElementById('authForgotEmail') || {}).value);
      };
    }

    const recForm = document.getElementById('authRecoveryForm');
    if (recForm) {
      recForm.onsubmit = (e) => {
        e.preventDefault();
        updatePassword(
          (document.getElementById('authRecPass1') || {}).value,
          (document.getElementById('authRecPass2') || {}).value
        );
      };
    }


    const profForm = document.getElementById('authProfileForm');
    if (profForm) {
      profForm.onsubmit = (e) => {
        e.preventDefault();
        updateProfile({
          fullName: (document.getElementById('authProfName') || {}).value,
          className: (document.getElementById('authProfClass') || {}).value
        });
      };
    }

    const chgPassForm = document.getElementById('authChangePassForm');
    if (chgPassForm) {
      chgPassForm.onsubmit = (e) => {
        e.preventDefault();
        updatePassword(
          (document.getElementById('authChgPass1') || {}).value,
          (document.getElementById('authChgPass2') || {}).value
        );
      };
    }

    const manualSyncBtn = document.getElementById('authManualSyncBtn');
    if (manualSyncBtn) manualSyncBtn.onclick = () => syncNow();

    const logoutBtn = document.getElementById('authLogoutBtn');
    if (logoutBtn) logoutBtn.onclick = () => { logoutBtn.disabled = true; logout(); };
    const retryBtn = document.getElementById('authLogoutRetryBtn');
    if (retryBtn) retryBtn.onclick = () => { retryBtn.disabled = true; logout(); };
    const forceBtn = document.getElementById('authLogoutForceBtn');
    if (forceBtn) forceBtn.onclick = () => { forceBtn.disabled = true; logout({ force: true }); };

    const taForm = document.getElementById('authTaForm');
    if (taForm) {
      const ta = document.getElementById('authTaMessage');
      const cnt = document.getElementById('authTaCount');
      if (ta) ta.oninput = () => { getTeacherAppState().draft = ta.value; if (cnt) cnt.textContent = String(ta.value.length); };
      taForm.onsubmit = (e) => {
        e.preventDefault();
        submitTeacherApplication(ta ? ta.value : '').then(r => { if (r && r.ok) getTeacherAppState().draft = ''; });
      };
    }
    const taReload = document.getElementById('authTaReloadBtn');
    if (taReload) taReload.onclick = () => loadTeacherApplication(true);
    const taRole = document.getElementById('authTaRefreshRoleBtn');
    if (taRole) taRole.onclick = () => { taRole.disabled = true; refreshRoleFromServer(); };
  }

  function renderAuthUi() {
    renderHeaderAuth();
    const modal = document.getElementById('authModal');
    if (modal && !modal.classList.contains('hidden')) {
      renderAuthModalBody();
      if (window.lucide) window.lucide.createIcons({ root: modal });
    }
    if (window.SiteAdmin && typeof window.SiteAdmin.onAuthChanged === 'function') {
      window.SiteAdmin.onAuthChanged(internal.profile, internal.user);
    }
    try {
      window.dispatchEvent(new CustomEvent('edustudio:auth-changed', {
        detail: {
          loggedIn: Boolean(internal.user),
          isAdmin: Boolean(internal.user && internal.profile && internal.profile.role === 'admin'),
          isTeacher: isTeacherRole(),
          profile: internal.profile
        }
      }));
    } catch (e) {}
    if (window.lucide) window.lucide.createIcons();
  }

  window.CloudAuth = {
    init,
    isConfigured: () => getConfig().valid,
    isLoggedIn: () => Boolean(internal.user),
    isAdmin: () => Boolean(internal.user && internal.profile && internal.profile.role === 'admin'),
    isTeacher: isTeacherRole,
    canCreateProctorRoom: isTeacherRole,
    getClient: () => ensureClient(),
    getUser: () => internal.user,
    getProfile: () => internal.profile,
    getState: () => Object.assign({}, internal),
    openModal: openAuthModal,
    closeModal: closeAuthModal,
    switchTab: switchAuthTab,
    login,
    register,
    sendPasswordReset,
    updatePassword,
    updateProfile,
    logout,
    syncNow,
    scheduleSync,
    checkGate,
    forceGuestLogout,
    refreshMemberGateBadges,
    loadTeacherApplication,
    submitTeacherApplication,
    refreshRoleFromServer,
    _translateAuthError: translateAuthError,
    _mergeCloudAndLocal: mergeCloudAndLocal
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
