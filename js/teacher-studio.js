/**
 * Heliora - Teacher Studio & Classroom Management
 * Dành riêng cho tài khoản Giáo viên (và Admin):
 * - Tạo & quản lý Lớp học (Mã mời CL-XXXX, danh sách học sinh)
 * - Giao bài kiểm tra cho từng lớp
 * - Tổ chức Phòng thi Giám thị gắn với Lớp học & tự động lưu điểm
 * - Xem Sổ điểm tổng hợp & Xuất Excel (.csv)
 * - Duyệt Ngân hàng 46 Đề & Đáp án nhanh
 * - Cổng "Lớp học của em" cho Học sinh tham gia bằng Mã Lớp & làm bài được giao
 */
(function () {
  'use strict';

  const LS_TEACHER_CLASSES = 'edustudio_teacher_classes';
  const LS_JOINED_CLASSES = 'edustudio_joined_classes';
  const LS_SHARED_CLASS_REG = 'edustudio_shared_classes_v1';

  const state = {
    activeTab: 'classes',
    selectedClassId: '',
    bankFilterSubject: 'all',
    feedback: null,
    teacherClasses: [],
    joinedClasses: [],
    cloudAccounts: [],
    cloudAccountsLoaded: false,
    pendingJoinPrefill: null,
    pendingAssignmentContext: null
  };

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function readJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function writeJson(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) {}
  }

  function isTeacherUser() {
    return Boolean(window.CloudAuth && typeof window.CloudAuth.isTeacher === 'function' && window.CloudAuth.isTeacher());
  }

  function getCurrentUser() {
    return (window.CloudAuth && typeof window.CloudAuth.getUser === 'function')
      ? window.CloudAuth.getUser()
      : null;
  }

  function getCurrentProfile() {
    return (window.CloudAuth && typeof window.CloudAuth.getProfile === 'function')
      ? window.CloudAuth.getProfile()
      : null;
  }

  function getClient() {
    return (window.CloudAuth && typeof window.CloudAuth.getClient === 'function')
      ? window.CloudAuth.getClient()
      : null;
  }

  function isMissingTableError(err) {
    const code = err && err.code ? String(err.code) : '';
    const msg = err && err.message ? String(err.message).toLowerCase() : '';
    return code === 'PGRST205' || code === '42P01' || msg.includes('could not find the table') || msg.includes('does not exist');
  }

  function generateClassCode() {
    const digits = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
    let suf = '';
    for (let i = 0; i < 4; i++) suf += digits.charAt(Math.floor(Math.random() * digits.length));
    return `CL-${suf}`;
  }

  function getSubjectLabel(sub) {
    const map = {
      math: 'Toán 10',
      physics: 'Vật Lí 10',
      chemistry: 'Hóa học 10',
      biology: 'Sinh học 10',
      english: 'Tiếng Anh 10',
      literature: 'Ngữ Văn 10',
      all: 'Tổng hợp'
    };
    return map[sub] || 'Tổng hợp';
  }

  function readSharedRegistry() {
    const obj = readJson(LS_SHARED_CLASS_REG, {});
    return obj && typeof obj === 'object' ? obj : {};
  }

  function writeSharedClassEntry(cls) {
    if (!cls || !cls.code) return;
    const reg = readSharedRegistry();
    reg[String(cls.code).trim().toUpperCase()] = JSON.parse(JSON.stringify(cls));
    writeJson(LS_SHARED_CLASS_REG, reg);
  }

  function removeSharedClassEntry(code) {
    if (!code) return;
    const reg = readSharedRegistry();
    delete reg[String(code).trim().toUpperCase()];
    writeJson(LS_SHARED_CLASS_REG, reg);
  }

  async function publishClassEverywhere(cls) {
    if (!cls) return;
    writeSharedClassEntry(cls);
    await syncClassToCloudTable(cls);
    if (window.CloudAuth && typeof window.CloudAuth.isAdmin === 'function' && window.CloudAuth.isAdmin()
      && window.SiteAdmin && typeof window.SiteAdmin.saveClassDirectoryQuiet === 'function') {
      await window.SiteAdmin.saveClassDirectoryQuiet(dir => {
        dir[String(cls.code).trim().toUpperCase()] = JSON.parse(JSON.stringify(cls));
      });
    }
  }

  function collectAllKnownClassesMap() {
    const map = {};
    const shared = readSharedRegistry();
    Object.keys(shared).forEach(k => {
      if (shared[k] && shared[k].code) map[String(shared[k].code).toUpperCase()] = shared[k];
    });
    if (window.SiteAdmin && typeof window.SiteAdmin.getClassDirectory === 'function') {
      const dir = window.SiteAdmin.getClassDirectory() || {};
      Object.keys(dir).forEach(k => {
        if (dir[k] && dir[k].code) map[String(dir[k].code).toUpperCase()] = dir[k];
      });
    }
    (state.teacherClasses || []).forEach(c => {
      if (c && c.code) map[String(c.code).toUpperCase()] = c;
    });
    return map;
  }

  function doesStudentMatchEntry(stu, user, profile) {
    if (!stu || !user) return false;
    if (stu.id && user.id && String(stu.id) === String(user.id)) return true;
    const uEmail = String(user.email || '').trim().toLowerCase();
    const sEmail = String(stu.email || '').trim().toLowerCase();
    if (uEmail && sEmail && uEmail === sEmail) return true;
    const uName = String((profile && profile.full_name) || (user.user_metadata && user.user_metadata.full_name) || '').trim().toLowerCase();
    const sName = String(stu.name || '').trim().toLowerCase();
    if (!sEmail && uName && uName !== 'học sinh lớp 10' && sName && uName === sName) return true;
    return false;
  }

  function syncFromSiteDirectory() {
    loadLocalClasses();
    const allMap = collectAllKnownClassesMap();
    const user = getCurrentUser();
    const prof = getCurrentProfile();
    let changedJoined = false;
    let changedTeacher = false;

    if (user && window.CloudAuth && typeof window.CloudAuth.isAdmin === 'function' && window.CloudAuth.isAdmin()
      && window.SiteAdmin && typeof window.SiteAdmin.getClassDirectory === 'function') {
      const dir = window.SiteAdmin.getClassDirectory() || {};
      Object.keys(dir).forEach(k => {
        const dc = dir[k];
        if (!dc || !dc.code) return;
        const idx = state.teacherClasses.findIndex(c => String(c.code).toUpperCase() === String(dc.code).toUpperCase());
        if (idx < 0) {
          state.teacherClasses.unshift(JSON.parse(JSON.stringify(dc)));
          changedTeacher = true;
        }
      });
      if (changedTeacher) {
        writeJson(LS_TEACHER_CLASSES, state.teacherClasses);
        syncProctorClassSelect();
        refreshLobbyTeacherBanner();
      }
    }

    if (user) {
      Object.keys(allMap).forEach(code => {
        const cls = allMap[code];
        const existingIdx = state.joinedClasses.findIndex(j => String(j.code).toUpperCase() === code);
        const enrolled = Array.isArray(cls.students) && cls.students.some(s => doesStudentMatchEntry(s, user, prof));
        if (enrolled || existingIdx >= 0) {
          const prevScores = existingIdx >= 0 && Array.isArray(state.joinedClasses[existingIdx].myScores)
            ? state.joinedClasses[existingIdx].myScores
            : [];
          const nextEntry = {
            id: cls.id || code,
            code,
            name: cls.name || ('Lớp ' + code),
            subject: cls.subject || 'all',
            teacherName: cls.teacherName || 'Giáo viên',
            description: cls.description || '',
            assignments: Array.isArray(cls.assignments) ? cls.assignments : [],
            myScores: prevScores,
            joinedAt: existingIdx >= 0 ? state.joinedClasses[existingIdx].joinedAt : new Date().toLocaleDateString('vi-VN'),
            updatedAt: Date.now()
          };
          if (existingIdx >= 0) {
            state.joinedClasses[existingIdx] = nextEntry;
          } else {
            state.joinedClasses.unshift(nextEntry);
          }
          changedJoined = true;
        }
      });
      if (changedJoined) {
        writeJson(LS_JOINED_CLASSES, state.joinedClasses);
      }
    }
    return { changedJoined, changedTeacher };
  }

  function loadLocalClasses() {
    const tArr = readJson(LS_TEACHER_CLASSES, []);
    state.teacherClasses = Array.isArray(tArr) ? tArr : [];
    const jArr = readJson(LS_JOINED_CLASSES, []);
    state.joinedClasses = Array.isArray(jArr) ? jArr : [];
    state.teacherClasses.forEach(c => writeSharedClassEntry(c));
    if (!state.selectedClassId && state.teacherClasses.length > 0) {
      state.selectedClassId = state.teacherClasses[0].id;
    } else if (state.selectedClassId && !state.teacherClasses.find(c => c.id === state.selectedClassId)) {
      state.selectedClassId = state.teacherClasses[0] ? state.teacherClasses[0].id : '';
    }
  }

  function persistTeacherClasses() {
    writeJson(LS_TEACHER_CLASSES, state.teacherClasses);
    state.teacherClasses.forEach(c => writeSharedClassEntry(c));
    if (window.CloudAuth && typeof window.CloudAuth.scheduleSync === 'function') {
      window.CloudAuth.scheduleSync();
    }
    syncProctorClassSelect();
    refreshLobbyTeacherBanner();
  }

  function persistJoinedClasses() {
    writeJson(LS_JOINED_CLASSES, state.joinedClasses);
    if (window.CloudAuth && typeof window.CloudAuth.scheduleSync === 'function') {
      window.CloudAuth.scheduleSync();
    }
  }

  function encodeShareMeta(cls) {
    try {
      const compact = {
        id: cls.id,
        code: cls.code,
        name: cls.name,
        subject: cls.subject,
        teacherName: cls.teacherName,
        description: cls.description || '',
        assignments: (cls.assignments || []).slice(0, 12)
      };
      return btoa(unescape(encodeURIComponent(JSON.stringify(compact))));
    } catch (e) {
      return '';
    }
  }

  function decodeShareMeta(str) {
    try {
      if (!str) return null;
      return JSON.parse(decodeURIComponent(escape(atob(str))));
    } catch (e) {
      return null;
    }
  }

  function buildJoinLink(cls) {
    try {
      const origin = (window.location && window.location.origin && window.location.origin !== 'null')
        ? window.location.origin
        : 'https://testtoan10a3.pages.dev';
      const path = (window.location && window.location.pathname) ? window.location.pathname : '/luyen-tap.html';
      const meta = encodeShareMeta(cls);
      return `${origin}${path}?joinClass=${encodeURIComponent(cls.code)}${meta ? '&cinfo=' + encodeURIComponent(meta) : ''}`;
    } catch (e) {
      return `?joinClass=${encodeURIComponent(cls.code)}`;
    }
  }

  async function syncClassToCloudTable(cls) {
    const client = getClient();
    const user = getCurrentUser();
    if (!client || !user || !cls) return false;
    try {
      const { error } = await client
        .from('classrooms')
        .upsert({
          id: cls.id,
          code: cls.code,
          teacher_id: user.id,
          teacher_name: cls.teacherName || 'Giáo viên',
          name: cls.name,
          subject: cls.subject || 'all',
          description: cls.description || '',
          assignments: Array.isArray(cls.assignments) ? cls.assignments : [],
          updated_at: new Date().toISOString()
        }, { onConflict: 'id' });
      if (error) {
        if (!isMissingTableError(error)) console.warn('[TeacherStudio] upsert classroom warn:', error.message);
        return false;
      }
      return true;
    } catch (e) {
      return false;
    }
  }

  async function refreshCloudTeacherClasses() {
    if (!isTeacherUser()) return;
    syncFromSiteDirectory();
    if (window.CloudAuth && typeof window.CloudAuth.isAdmin === 'function' && window.CloudAuth.isAdmin()
      && window.SiteAdmin && typeof window.SiteAdmin.fetchRegisteredAccounts === 'function') {
      try {
        const accounts = await window.SiteAdmin.fetchRegisteredAccounts(true);
        state.cloudAccounts = Array.isArray(accounts) ? accounts : [];
        state.cloudAccountsLoaded = true;
        // Pull student assignment scores from student_profiles.vl10_data & exam_history
        if (state.cloudAccounts.length > 0 && state.teacherClasses.length > 0) {
          let dirty = false;
          state.teacherClasses.forEach(cls => {
            if (!Array.isArray(cls.students)) cls.students = [];
            const assignedCodes = new Set((cls.assignments || []).map(a => String(a.examCode || '')).filter(c => c && c !== 'random'));
            state.cloudAccounts.forEach(acc => {
              const joined = acc.vl10_data && Array.isArray(acc.vl10_data.joined_classes) ? acc.vl10_data.joined_classes : [];
              const jMatch = joined.find(j => String(j.code || '').toUpperCase() === String(cls.code || '').toUpperCase());
              const stu = cls.students.find(s => doesStudentMatchEntry(s, acc, acc));
              let extraScores = (jMatch && Array.isArray(jMatch.myScores)) ? jMatch.myScores.slice() : [];
              if (stu && Array.isArray(acc.exam_history) && assignedCodes.size > 0) {
                acc.exam_history.forEach(eh => {
                  if (eh && eh.code && assignedCodes.has(String(eh.code))) {
                    extraScores.push({
                      examCode: String(eh.code),
                      subject: eh.subject || getSubjectLabel(cls.subject),
                      score: Number(eh.score || 0),
                      source: `Bài giao mã ${eh.code}`,
                      date: eh.date || new Date().toLocaleDateString('vi-VN')
                    });
                  }
                });
              }
              if (extraScores.length > 0) {
                if (!stu && jMatch) {
                  cls.students.unshift({
                    id: acc.id,
                    name: acc.full_name || acc.email,
                    email: (acc.email || '').toLowerCase(),
                    className: acc.class_name || cls.name,
                    joinedAt: jMatch.joinedAt || new Date().toLocaleDateString('vi-VN'),
                    scores: mergeScoreLists(extraScores, [])
                  });
                  dirty = true;
                } else if (stu) {
                  const merged = mergeScoreLists(stu.scores || [], extraScores);
                  if (merged.length !== (stu.scores || []).length) {
                    stu.scores = merged;
                    dirty = true;
                  }
                }
              }
            });
          });
          if (dirty) persistTeacherClasses();
        }
        renderTeacherModalBody();
      } catch (e) {}
    }

    // Also ensure any Admin local class not yet published to SiteConfig directory gets synced up
    if (window.CloudAuth && typeof window.CloudAuth.isAdmin === 'function' && window.CloudAuth.isAdmin()
      && window.SiteAdmin && typeof window.SiteAdmin.getClassDirectory === 'function') {
      const curDir = window.SiteAdmin.getClassDirectory() || {};
      const missingInDir = state.teacherClasses.filter(c => c && c.code && !curDir[String(c.code).toUpperCase()]);
      if (missingInDir.length > 0 && typeof window.SiteAdmin.saveClassDirectoryQuiet === 'function') {
        await window.SiteAdmin.saveClassDirectoryQuiet(dir => {
          missingInDir.forEach(c => { dir[String(c.code).toUpperCase()] = JSON.parse(JSON.stringify(c)); });
        });
      }
    }

    const client = getClient();
    const user = getCurrentUser();
    if (!client || !user) return;
    try {
      const { data, error } = await client
        .from('classrooms')
        .select('*')
        .eq('teacher_id', user.id)
        .order('created_at', { ascending: false });
      if (error) return;
      if (Array.isArray(data) && data.length > 0) {
        for (const row of data) {
          let localCls = state.teacherClasses.find(c => c.id === row.id || c.code === row.code);
          let members = [];
          try {
            const { data: mData } = await client
              .from('classroom_members')
              .select('*')
              .eq('class_id', row.id);
            if (Array.isArray(mData)) members = mData;
          } catch (e) {}

          if (!localCls) {
            localCls = {
              id: row.id,
              code: row.code,
              name: row.name,
              subject: row.subject || 'all',
              description: row.description || '',
              teacherName: row.teacher_name || 'Giáo viên',
              assignments: Array.isArray(row.assignments) ? row.assignments : [],
              students: [],
              updatedAt: Date.now()
            };
            state.teacherClasses.unshift(localCls);
          } else {
            localCls.name = row.name || localCls.name;
            localCls.subject = row.subject || localCls.subject;
            localCls.description = row.description || '';
            if (Array.isArray(row.assignments)) localCls.assignments = row.assignments;
          }

          if (members.length > 0) {
            const existingMap = new Map((localCls.students || []).map(s => [String(s.id), s]));
            members.forEach(m => {
              const sid = String(m.student_id || m.id);
              const prev = existingMap.get(sid) || {};
              const mScores = Array.isArray(m.scores) ? m.scores : [];
              const mergedScores = mergeScoreLists(mScores, prev.scores || []);
              existingMap.set(sid, {
                id: sid,
                name: m.student_name || prev.name || 'Học sinh',
                email: m.student_email || prev.email || '',
                className: m.student_class || prev.className || localCls.name,
                joinedAt: m.joined_at || prev.joinedAt || new Date().toISOString(),
                scores: mergedScores
              });
            });
            localCls.students = Array.from(existingMap.values());
          }
        }
        persistTeacherClasses();
        renderTeacherModalBody();
      }
    } catch (e) {}
  }

  function mergeScoreLists(a, b) {
    const map = new Map();
    [].concat(a || [], b || []).forEach(sc => {
      if (!sc) return;
      const key = `${sc.date || ''}|${sc.examCode || ''}|${Number(sc.score || 0).toFixed(2)}`;
      if (!map.has(key)) map.set(key, sc);
    });
    return Array.from(map.values()).slice(0, 40);
  }

  // =========================================================================
  // CLASSROOM & ASSIGNMENT CRUD (TEACHER ONLY)
  // =========================================================================
  async function createClass(input) {
    if (!window.CloudAuth || !window.CloudAuth.checkGate('teacherStudio', 'Tạo Lớp học (Chỉ dành cho Giáo viên)')) {
      return null;
    }
    const nameEl = document.getElementById('tsNewClassName');
    const subEl = document.getElementById('tsNewClassSubject');
    const descEl = document.getElementById('tsNewClassDesc');

    const name = String((input && input.name) || (nameEl && nameEl.value) || '').trim();
    const subject = String((input && input.subject) || (subEl && subEl.value) || 'all');
    const description = String((input && input.description) || (descEl && descEl.value) || '').trim();
    if (!name) {
      state.feedback = { type: 'error', text: 'Vui lòng nhập Tên lớp học (ví dụ: Lớp 10A3 Toán).' };
      renderTeacherModalBody();
      return null;
    }

    const prof = getCurrentProfile() || {};
    const user = getCurrentUser();
    let code = generateClassCode();
    const used = new Set(state.teacherClasses.map(c => c.code));
    while (used.has(code)) code = generateClassCode();

    const cls = {
      id: code,
      code,
      name,
      subject,
      description,
      teacherId: user ? user.id : 'local',
      teacherName: prof.full_name || 'Giáo viên',
      students: [],
      assignments: [],
      createdAt: new Date().toISOString(),
      updatedAt: Date.now()
    };

    state.teacherClasses.unshift(cls);
    state.selectedClassId = cls.id;
    state.feedback = { type: 'success', text: `Đã tạo lớp "${name}" thành công! Mã tham gia lớp: ${code}` };
    persistTeacherClasses();
    await publishClassEverywhere(cls);
    renderTeacherModalBody();
    return cls;
  }

  async function deleteClass(classId) {
    if (!isTeacherUser()) return false;
    const target = state.teacherClasses.find(c => c.id === classId);
    if (!target) return false;
    if (!confirm(`Xóa lớp "${target.name}" (${target.code})? Dữ liệu sổ điểm của lớp này sẽ bị gỡ bỏ.`)) return false;
    state.teacherClasses = state.teacherClasses.filter(c => c.id !== classId);
    if (state.selectedClassId === classId) {
      state.selectedClassId = state.teacherClasses[0] ? state.teacherClasses[0].id : '';
    }
    persistTeacherClasses();
    removeSharedClassEntry(target.code);
    const client = getClient();
    if (client) {
      try { await client.from('classrooms').delete().eq('id', classId); } catch (e) {}
    }
    if (window.CloudAuth && typeof window.CloudAuth.isAdmin === 'function' && window.CloudAuth.isAdmin()
      && window.SiteAdmin && typeof window.SiteAdmin.saveClassDirectoryQuiet === 'function') {
      await window.SiteAdmin.saveClassDirectoryQuiet(dir => {
        delete dir[String(target.code).trim().toUpperCase()];
      });
    }
    state.feedback = { type: 'info', text: `Đã xóa lớp "${target.name}".` };
    renderTeacherModalBody();
    return true;
  }

  async function addManualStudent(classId, directObj) {
    if (!isTeacherUser()) return false;
    const cls = state.teacherClasses.find(c => c.id === classId);
    if (!cls) return false;
    const nameEl = document.getElementById('tsAddStuName');
    const clsNameEl = document.getElementById('tsAddStuClass');
    const emailEl = document.getElementById('tsAddStuEmail');
    const fullName = String((directObj && directObj.name) || (nameEl && nameEl.value) || '').trim();
    const stuEmail = String((directObj && directObj.email) || (emailEl && emailEl.value) || '').trim().toLowerCase();
    const stuClass = String((directObj && directObj.className) || (clsNameEl && clsNameEl.value) || cls.name).trim() || cls.name;
    const stuId = String((directObj && directObj.id) || '').trim();

    if (!fullName && !stuEmail) {
      state.feedback = { type: 'error', text: 'Hãy nhập Họ tên hoặc Email tài khoản phụ cần thêm vào lớp.' };
      renderTeacherModalBody();
      return false;
    }
    if (!Array.isArray(cls.students)) cls.students = [];
    const dup = cls.students.find(s =>
      (stuId && s.id === stuId)
      || (stuEmail && String(s.email || '').toLowerCase() === stuEmail)
      || (!stuEmail && fullName && String(s.name || '').toLowerCase() === fullName.toLowerCase())
    );
    if (dup) {
      state.feedback = { type: 'info', text: `Học sinh "${dup.name}" đã có trong danh sách lớp ${cls.name}.` };
      renderTeacherModalBody();
      return false;
    }
    const stu = {
      id: stuId || ('stu_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6)),
      name: fullName || stuEmail,
      className: stuClass,
      email: stuEmail,
      joinedAt: new Date().toLocaleDateString('vi-VN'),
      scores: []
    };
    cls.students.unshift(stu);
    cls.updatedAt = Date.now();
    persistTeacherClasses();
    await publishClassEverywhere(cls);
    state.feedback = { type: 'success', text: `Đã thêm "${stu.name}" vào lớp ${cls.name}! Khi đăng nhập tài khoản này sẽ tự thấy lớp.` };
    renderTeacherModalBody();
    return true;
  }

  async function addSelectedAccountToClass(classId) {
    const sel = document.getElementById('tsPickAccountSelect');
    const uid = sel ? sel.value : '';
    if (!uid) return false;
    const acc = (state.cloudAccounts || []).find(a => String(a.id) === String(uid));
    if (!acc) return false;
    return addManualStudent(classId, {
      id: acc.id,
      name: acc.full_name || acc.email,
      email: acc.email || '',
      className: acc.class_name || ''
    });
  }

  async function removeStudentFromClass(classId, stuId) {
    if (!isTeacherUser()) return false;
    const cls = state.teacherClasses.find(c => c.id === classId);
    if (!cls) return false;
    cls.students = (cls.students || []).filter(s => String(s.id) !== String(stuId));
    cls.updatedAt = Date.now();
    persistTeacherClasses();
    await publishClassEverywhere(cls);
    renderTeacherModalBody();
    return true;
  }

  async function addAssignment(classId, payload) {
    if (!isTeacherUser()) return null;
    const cls = state.teacherClasses.find(c => c.id === classId);
    if (!cls) {
      state.feedback = { type: 'error', text: 'Hãy tạo hoặc chọn một lớp học trước khi giao bài.' };
      renderTeacherModalBody();
      return null;
    }
    const titleEl = document.getElementById('tsAssignTitle');
    const subEl = document.getElementById('tsAssignSubject');
    const codeEl = document.getElementById('tsAssignCode');
    const dueEl = document.getElementById('tsAssignDue');
    const noteEl = document.getElementById('tsAssignNote');

    const title = String((payload && payload.title) || (titleEl && titleEl.value) || '').trim();
    const subject = String((payload && payload.subject) || (subEl && subEl.value) || 'math');
    const examCode = String((payload && payload.examCode) || (codeEl && codeEl.value) || '').trim();
    const dueDate = String((payload && payload.dueDate) || (dueEl && dueEl.value) || '').trim();
    const note = String((payload && payload.note) || (noteEl && noteEl.value) || '').trim();
    if (!title) {
      state.feedback = { type: 'error', text: 'Vui lòng nhập Tên bài tập / Bài kiểm tra giao cho lớp.' };
      renderTeacherModalBody();
      return null;
    }

    const assign = {
      id: 'asg_' + Date.now(),
      title,
      subject,
      examCode: examCode || 'random',
      dueDate: dueDate || 'Không giới hạn',
      note,
      createdAt: new Date().toLocaleDateString('vi-VN')
    };
    if (!Array.isArray(cls.assignments)) cls.assignments = [];
    cls.assignments.unshift(assign);
    cls.updatedAt = Date.now();
    persistTeacherClasses();
    await publishClassEverywhere(cls);
    state.feedback = { type: 'success', text: `Đã giao bài "${title}" cho lớp ${cls.name}!` };
    renderTeacherModalBody();
    return assign;
  }

  async function removeAssignment(classId, assignId) {
    if (!isTeacherUser()) return false;
    const cls = state.teacherClasses.find(c => c.id === classId);
    if (!cls) return false;
    cls.assignments = (cls.assignments || []).filter(a => a.id !== assignId);
    cls.updatedAt = Date.now();
    persistTeacherClasses();
    await publishClassEverywhere(cls);
    renderTeacherModalBody();
    return true;
  }

  function recordProctorResult(classId, entry) {
    if (!classId || !entry) return;
    loadLocalClasses();
    const cls = state.teacherClasses.find(c => c.id === classId || c.code === classId);
    if (!cls) return;
    if (!Array.isArray(cls.students)) cls.students = [];
    const stuName = String(entry.studentName || 'Thí sinh').trim();
    let stu = cls.students.find(s => String(s.name || '').trim().toLowerCase() === stuName.toLowerCase());
    if (!stu) {
      stu = {
        id: 'stu_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5),
        name: stuName,
        className: entry.className || cls.name,
        email: '',
        joinedAt: new Date().toLocaleDateString('vi-VN'),
        scores: []
      };
      cls.students.unshift(stu);
    }
    if (!Array.isArray(stu.scores)) stu.scores = [];
    stu.scores.unshift({
      examCode: entry.examCode || 'Phòng thi',
      subject: getSubjectLabel(entry.subject || cls.subject),
      score: Number(entry.score || 0),
      source: entry.roomCode ? `Phòng ${entry.roomCode}` : 'Phòng thi',
      date: new Date().toLocaleDateString('vi-VN')
    });
    stu.scores = stu.scores.slice(0, 40);
    cls.updatedAt = Date.now();
    persistTeacherClasses();
    publishClassEverywhere(cls);
  }

  function launchClassProctorRoom(classId) {
    if (!window.CloudAuth || !window.CloudAuth.checkGate('proctorCreate', 'Tạo Phòng thi cho Lớp học')) return;
    const cls = state.teacherClasses.find(c => c.id === classId);
    if (!cls) return;
    closeModal();
    if (typeof window.switchLobbyMode === 'function') window.switchLobbyMode('proctor');
    const hostInput = document.getElementById('proctorHostNameInput');
    const prof = getCurrentProfile() || {};
    if (hostInput && !hostInput.value.trim()) hostInput.value = prof.full_name || cls.teacherName || 'Giáo viên';
    const subSel = document.getElementById('proctorSubjectSelect');
    if (subSel && cls.subject && cls.subject !== 'all') subSel.value = cls.subject;
    syncProctorClassSelect(cls.id);
    const prSel = document.getElementById('proctorClassSelect');
    if (prSel) prSel.value = cls.id;
    state.feedback = null;
    const sec = document.getElementById('proctorModeContainer');
    if (sec && sec.scrollIntoView) sec.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  function exportClassGradebookCsv(classId) {
    const cls = state.teacherClasses.find(c => c.id === classId);
    if (!cls) return;
    const rows = [['STT', 'Họ và tên', 'Lớp', 'Email', 'Số bài', 'Điểm TB', 'Điểm cao nhất', 'Chi tiết điểm gần nhất']];
    (cls.students || []).forEach((s, idx) => {
      const scores = Array.isArray(s.scores) ? s.scores : [];
      const avg = scores.length ? (scores.reduce((sum, x) => sum + Number(x.score || 0), 0) / scores.length).toFixed(2) : '--';
      const max = scores.length ? Math.max(...scores.map(x => Number(x.score || 0))).toFixed(2) : '--';
      const detail = scores.slice(0, 5).map(x => `${x.examCode}:${Number(x.score || 0).toFixed(2)}đ`).join(' | ');
      rows.push([idx + 1, s.name || '', s.className || cls.name, s.email || '', scores.length, avg, max, detail]);
    });
    const csv = '\uFEFF' + rows.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
    try {
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `so_diem_${String(cls.code || 'lop').toLowerCase()}.csv`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (e) {}
  }

  function copyClassInvite(classId) {
    const cls = state.teacherClasses.find(c => c.id === classId);
    if (!cls) return;
    const link = buildJoinLink(cls);
    const text = `Mã tham gia Lớp ${cls.name}: ${cls.code}\nLink vào lớp: ${link}`;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(link);
      }
    } catch (e) {}
    state.feedback = { type: 'success', text: `Đã sao chép Link mời Lớp ${cls.name} (Mã: ${cls.code})!` };
    renderTeacherModalBody();
    return text;
  }

  // =========================================================================
  // STUDENT CLASSROOM PORTAL (JOIN BY CODE + DO TEACHER ASSIGNMENTS)
  // =========================================================================
  async function joinClassByCode(codeRaw, metaObj) {
    if (!window.CloudAuth || !window.CloudAuth.isLoggedIn()) {
      window.CloudAuth && window.CloudAuth.openModal('login', 'Tham gia Lớp học & Làm bài giáo viên giao');
      return { ok: false };
    }
    const clean = String(codeRaw || '').trim().toUpperCase();
    if (!clean) return { ok: false, error: 'Vui lòng nhập Mã lớp.' };
    const candidateCodes = clean.startsWith('CL-') ? [clean] : [clean, `CL-${clean}`];

    if (window.SiteAdmin && typeof window.SiteAdmin.refreshConfig === 'function') {
      try { await window.SiteAdmin.refreshConfig(candidateCodes); } catch (e) {}
    }
    loadLocalClasses();
    const knownMap = collectAllKnownClassesMap();
    let matchedCode = candidateCodes.find(c => knownMap[c]) || clean;
    let targetCls = knownMap[matchedCode] || metaObj || null;
    const client = getClient();
    const user = getCurrentUser();
    const prof = getCurrentProfile() || {};

    if (client) {
      for (const candCode of candidateCodes) {
        try {
          const { data, error } = await client
            .from('classrooms')
            .select('*')
            .eq('code', candCode)
            .maybeSingle();
          if (!error && data) {
            matchedCode = String(data.code || candCode).toUpperCase();
            targetCls = {
              id: data.id,
              code: matchedCode,
              name: data.name,
              subject: data.subject || 'all',
              description: data.description || '',
              teacherName: data.teacher_name || 'Giáo viên',
              assignments: Array.isArray(data.assignments) ? data.assignments : [],
              updatedAt: Date.now()
            };
            const memId = `${data.id}_${user.id}`;
            await client.from('classroom_members').upsert({
              id: memId,
              class_id: data.id,
              student_id: user.id,
              student_name: prof.full_name || 'Học sinh',
              student_email: user.email || '',
              student_class: prof.class_name || '10A',
              joined_at: new Date().toISOString()
            }, { onConflict: 'id' });
            break;
          }
        } catch (e) {}
      }
    }

    if (!targetCls) {
      return { ok: false, error: `Không tìm thấy lớp học có mã "${clean}". Hãy kiểm tra lại mã hoặc dùng Link mời trực tiếp từ thầy/cô!` };
    }

    const finalCode = String(targetCls.code || matchedCode).toUpperCase();
    const idx = state.joinedClasses.findIndex(c => String(c.code).toUpperCase() === finalCode);
    const entry = {
      id: targetCls.id || finalCode,
      code: finalCode,
      name: targetCls.name || ('Lớp ' + finalCode),
      subject: targetCls.subject || 'all',
      teacherName: targetCls.teacherName || 'Giáo viên',
      description: targetCls.description || '',
      assignments: Array.isArray(targetCls.assignments) ? targetCls.assignments : [],
      myScores: (idx >= 0 && Array.isArray(state.joinedClasses[idx].myScores)) ? state.joinedClasses[idx].myScores : [],
      joinedAt: new Date().toLocaleDateString('vi-VN'),
      updatedAt: Date.now()
    };
    if (idx >= 0) state.joinedClasses[idx] = entry;
    else state.joinedClasses.unshift(entry);
    persistJoinedClasses();

    // Update shared same-device registry & local teacher roster if present
    const localHost = state.teacherClasses.find(c => String(c.code).toUpperCase() === finalCode);
    if (localHost && user) {
      if (!Array.isArray(localHost.students)) localHost.students = [];
      if (!localHost.students.find(s => doesStudentMatchEntry(s, user, prof))) {
        localHost.students.unshift({
          id: user.id,
          name: prof.full_name || 'Học sinh',
          className: prof.class_name || localHost.name,
          email: user.email || '',
          joinedAt: new Date().toLocaleDateString('vi-VN'),
          scores: []
        });
        persistTeacherClasses();
      }
    }
    return { ok: true, classroom: entry };
  }

  async function onExamSubmitted(results, examCode, subject) {
    loadLocalClasses();
    const user = getCurrentUser();
    const prof = getCurrentProfile() || {};
    const scoreVal = Number((results && results.totalScore) || 0);
    const dateStr = new Date().toLocaleDateString('vi-VN');
    const ctx = state.pendingAssignmentContext ? Object.assign({}, state.pendingAssignmentContext) : null;
    state.pendingAssignmentContext = null;

    const codeStr = String(examCode || '').trim();
    const scoreItem = {
      assignId: ctx ? String(ctx.assignId || '') : '',
      assignTitle: ctx ? String(ctx.title || '') : '',
      examCode: codeStr,
      subject: getSubjectLabel(subject),
      score: scoreVal,
      source: ctx && ctx.title ? `Bài giao: ${ctx.title}` : `Đề ${codeStr}`,
      date: dateStr,
      submittedAt: new Date().toLocaleTimeString('vi-VN')
    };

    const targetClassId = ctx ? ctx.classId : '';
    const matchedJoined = state.joinedClasses.filter(jc =>
      (targetClassId && (jc.id === targetClassId || jc.code === targetClassId))
      || (codeStr && Array.isArray(jc.assignments) && jc.assignments.some(a => String(a.examCode) === codeStr))
    );

    if (matchedJoined.length > 0) {
      matchedJoined.forEach(jc => {
        if (!Array.isArray(jc.myScores)) jc.myScores = [];
        jc.myScores.unshift(Object.assign({}, scoreItem));
        jc.myScores = jc.myScores.slice(0, 40);
        jc.updatedAt = Date.now();
      });
      writeJson(LS_JOINED_CLASSES, state.joinedClasses);
      if (window.CloudAuth && typeof window.CloudAuth.syncNow === 'function') {
        try { await window.CloudAuth.syncNow(); } catch (e) {}
      }
    }

    const hostClassIds = new Set(matchedJoined.map(j => String(j.id || j.code)));
    if (targetClassId) hostClassIds.add(String(targetClassId));
    hostClassIds.forEach(cid => {
      const localHost = state.teacherClasses.find(c => String(c.id) === cid || String(c.code) === cid);
      if (localHost && user) {
        recordProctorResult(localHost.id, {
          studentName: prof.full_name || 'Học sinh',
          className: prof.class_name || localHost.name,
          examCode: codeStr,
          subject,
          score: scoreVal
        });
      }
    });

    const stuModal = document.getElementById('studentClassModal');
    if (stuModal && !stuModal.classList.contains('hidden')) {
      renderStudentClassModalBody({ type: 'success', text: `Đã lưu kết quả Đề ${codeStr} (${scoreVal.toFixed(2)}đ) vào Lớp học!` });
    }

    const client = getClient();
    if (client && user && state.joinedClasses.length > 0) {
      const classesToUpdate = targetClassId
        ? state.joinedClasses.filter(c => c.id === targetClassId || c.code === targetClassId)
        : state.joinedClasses;
      for (const jc of classesToUpdate) {
        try {
          const memId = `${jc.id}_${user.id}`;
          const { data: existingMem } = await client.from('classroom_members').select('scores').eq('id', memId).maybeSingle();
          const prevScores = (existingMem && Array.isArray(existingMem.scores)) ? existingMem.scores : [];
          prevScores.unshift(scoreItem);
          await client.from('classroom_members').update({ scores: prevScores.slice(0, 40) }).eq('id', memId);
        } catch (e) {}
      }
    }
  }

  function startAssignedExam(classId, assignId) {
    loadLocalClasses();
    const cls = state.joinedClasses.find(c => c.id === classId || c.code === classId)
      || state.teacherClasses.find(c => c.id === classId || c.code === classId);
    if (!cls) return;
    const asg = (cls.assignments || []).find(a => a.id === assignId);
    if (!asg) return;
    state.pendingAssignmentContext = { classId: cls.id || cls.code, assignId: asg.id, title: asg.title };
    closeStudentClassModal();

    if (typeof window.switchLobbyMode === 'function') window.switchLobbyMode('solo');
    if (window.OMR_APP && typeof window.OMR_APP.switchSubject === 'function' && asg.subject && asg.subject !== 'all') {
      window.OMR_APP.switchSubject(asg.subject);
    }
    if (asg.examCode && asg.examCode !== 'random' && window.OMR_APP && typeof window.OMR_APP.startExamByCode === 'function') {
      window.OMR_APP.startExamByCode(asg.examCode);
    } else {
      const btn = document.getElementById('lobbyQuickStartBtn');
      if (btn) btn.click();
    }
  }

  // =========================================================================
  // TEACHER STUDIO MODAL RENDERER
  // =========================================================================
  function getAllSubjectExams() {
    const out = [];
    const pushArr = (arr, sub) => {
      (Array.isArray(arr) ? arr : []).forEach(e => {
        if (!e || !e.code) return;
        out.push({
          code: String(e.code),
          subject: sub,
          title: e.title || `Đề ${e.code}`,
          timeMinutes: e.timeMinutes || (sub === 'math' ? 90 : (sub === 'english' ? 40 : 45)),
          p1Count: Array.isArray(e.part1) ? e.part1.length : 0,
          p2Count: Array.isArray(e.part2) ? e.part2.length : 0,
          p3Count: Array.isArray(e.part3) ? e.part3.length : 0,
          exam: e
        });
      });
    };
    pushArr(window.EXAM_DATA, 'math');
    pushArr(window.PHYSICS_EXAM_DATA, 'physics');
    pushArr(window.CHEMISTRY_EXAM_DATA, 'chemistry');
    pushArr(window.BIOLOGY_EXAM_DATA, 'biology');
    pushArr(window.ENGLISH_EXAM_DATA, 'english');
    pushArr(window.LITERATURE_EXAM_DATA, 'literature');
    return out;
  }

  function ensureTeacherModalDom() {
    let modal = document.getElementById('teacherStudioModal');
    if (modal) return modal;
    modal = document.createElement('div');
    modal.id = 'teacherStudioModal';
    modal.className = 'fixed inset-0 z-[84] bg-slate-950/80 backdrop-blur-sm hidden items-center justify-center p-2.5 sm:p-5';
    modal.onclick = (e) => { if (e.target === modal) closeModal(); };
    modal.innerHTML = `
      <div class="ed-card bg-white rounded-3xl max-w-4xl w-full shadow-2xl border border-slate-200 flex flex-col max-h-[92vh] overflow-hidden">
        <div class="px-4 sm:px-5 py-3.5 sm:py-4 border-b border-slate-200 flex items-center justify-between gap-2 bg-gradient-to-r from-purple-950 via-indigo-900 to-slate-900 text-white shrink-0">
          <div class="flex items-center gap-2.5 min-w-0">
            <span class="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-emerald-400 text-slate-950 flex items-center justify-center text-lg sm:text-xl shadow-md shrink-0"></span>
            <div class="min-w-0">
              <h3 class="text-sm sm:text-base font-black tracking-tight truncate">Không gian giáo viên</h3>
              <p class="text-[10px] sm:text-[11px] text-purple-200 truncate">Tạo lớp, phát mã mời, giao bài tập, mở phòng thi &amp; sổ điểm lớp</p>
            </div>
          </div>
          <button type="button" onclick="window.TeacherStudio && window.TeacherStudio.closeModal()" class="p-1.5 rounded-full hover:bg-white/15 text-slate-300 hover:text-white transition cursor-pointer shrink-0">
            ✕
          </button>
        </div>
        <div id="teacherStudioModalBody" class="p-3.5 sm:p-5 overflow-y-auto flex-1"></div>
      </div>
    `;
    document.body.appendChild(modal);
    return modal;
  }

  function renderFeedback() {
    if (!state.feedback || !state.feedback.text) return '';
    const map = {
      success: 'bg-emerald-50 border-emerald-200 text-emerald-800',
      error: 'bg-rose-50 border-rose-200 text-rose-800',
      info: 'bg-blue-50 border-blue-200 text-blue-800'
    };
    return `<div class="p-3 rounded-xl border text-xs font-bold mb-3 ${map[state.feedback.type] || map.info}">${esc(state.feedback.text)}</div>`;
  }

  function renderClassesTab(selectedCls) {
    const clsList = state.teacherClasses;
    return `
      <div class="space-y-4 text-xs">
        <!-- Create Class Form -->
        <div class="p-3.5 sm:p-4 rounded-2xl border border-purple-200 bg-purple-50/60 space-y-3">
          <div class="font-extrabold text-purple-950 uppercase text-[11px] flex items-center gap-1.5">
            <span>Tạo lớp học mới</span>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-4 gap-2">
            <input id="tsNewClassName" type="text" placeholder="Tên lớp (VD: 10A3 Lý)" class="sm:col-span-2 px-3 py-2 rounded-xl border border-purple-200 bg-white font-semibold" />
            <select id="tsNewClassSubject" class="px-3 py-2 rounded-xl border border-purple-200 bg-white font-semibold">
              <option value="math">Toán 10</option>
              <option value="physics">Vật Lí 10</option>
              <option value="chemistry">Hóa học 10</option>
              <option value="biology">Sinh học 10</option>
              <option value="english">Tiếng Anh 10</option>
              <option value="literature">Ngữ Văn 10</option>
              <option value="all">Tất cả môn</option>
            </select>
            <button type="button" id="tsCreateClassBtn" onclick="window.TeacherStudio && window.TeacherStudio.createClass()"
                    class="px-4 py-2 rounded-xl bg-purple-700 hover:bg-purple-800 text-white font-extrabold cursor-pointer shadow-xs">
              Tạo Lớp Ngay
            </button>
          </div>
          <input id="tsNewClassDesc" type="text" placeholder="Ghi chú lớp / Năm học (tùy chọn, VD: HK2 2025-2026)" class="w-full px-3 py-2 rounded-xl border border-purple-200 bg-white text-[11px]" />
        </div>

        <!-- Classes Grid + Active Class Detail -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-start">
          <div class="lg:col-span-5 space-y-2">
            <div class="font-extrabold text-slate-700 uppercase text-[11px]">Danh sách lớp của bạn (${clsList.length})</div>
            ${clsList.length === 0 ? `
              <div class="p-5 rounded-2xl border border-dashed border-slate-300 text-center text-slate-400">
                Chưa có lớp nào. Hãy tạo lớp đầu tiên ở trên!
              </div>
            ` : clsList.map(c => {
              const active = selectedCls && selectedCls.id === c.id;
              return `
                <div onclick="window.TeacherStudio && window.TeacherStudio.selectClass('${esc(c.id)}')"
                     class="p-3 rounded-2xl border cursor-pointer transition ${active ? 'bg-indigo-50 border-indigo-400 shadow-xs' : 'bg-white border-slate-200 hover:border-indigo-200'}">
                  <div class="flex items-center justify-between gap-2">
                    <div class="font-black text-sm text-slate-900 truncate">${esc(c.name)}</div>
                    <span class="px-2 py-0.5 rounded-lg bg-slate-900 text-amber-300 font-mono text-[10px] font-black shrink-0">${esc(c.code)}</span>
                  </div>
                  <div class="mt-1 flex flex-wrap items-center gap-2 text-[11px] text-slate-500">
                    <span>${getSubjectLabel(c.subject)}</span>
                    <span>•</span>
                    <span><b>${(c.students || []).length}</b> HS</span>
                    <span>•</span>
                    <span><b>${(c.assignments || []).length}</b> bài giao</span>
                  </div>
                </div>
              `;
            }).join('')}
          </div>

          <div class="lg:col-span-7">
            ${selectedCls ? `
              <div class="p-4 rounded-2xl border border-slate-200 bg-white space-y-3.5 shadow-2xs">
                <div class="flex flex-wrap items-start justify-between gap-2 pb-3 border-b border-slate-100">
                  <div>
                    <div class="flex flex-wrap items-center gap-2">
                      <span class="font-black text-base text-slate-900">${esc(selectedCls.name)}</span>
                      <span class="px-2 py-0.5 rounded-lg bg-purple-100 text-purple-800 font-mono font-bold text-[11px]">Mã mời: ${esc(selectedCls.code)}</span>
                    </div>
                    <div class="text-[11px] text-slate-500 mt-0.5">${getSubjectLabel(selectedCls.subject)}${selectedCls.description ? ' • ' + esc(selectedCls.description) : ''}</div>
                  </div>
                  <div class="flex flex-wrap gap-1.5">
                    <button type="button" onclick="window.TeacherStudio && window.TeacherStudio.copyClassInvite('${esc(selectedCls.id)}')"
                            class="px-2.5 py-1.5 rounded-lg bg-sky-100 hover:bg-sky-200 text-sky-800 font-bold cursor-pointer">
                      Copy link mời
                    </button>
                    <button type="button" onclick="window.TeacherStudio && window.TeacherStudio.launchClassProctorRoom('${esc(selectedCls.id)}')"
                            class="px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold cursor-pointer">
                      Mở phòng thi cho lớp
                    </button>
                    <button type="button" onclick="window.TeacherStudio && window.TeacherStudio.deleteClass('${esc(selectedCls.id)}')"
                            class="px-2.5 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold cursor-pointer">
                      
                    </button>
                  </div>
                </div>

                <!-- Quick Add Student -->
                <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <div class="font-bold text-slate-700 text-[11px]">Thêm học sinh vào lớp (Email hoặc Tên phải khớp tài khoản học sinh để tự động nhận lớp):</div>
                  ${(window.CloudAuth && typeof window.CloudAuth.isAdmin === 'function' && window.CloudAuth.isAdmin() && state.cloudAccounts.length > 0) ? `
                    <div class="flex flex-wrap gap-1.5 pb-1.5 border-b border-slate-200/80">
                      <select id="tsPickAccountSelect" class="flex-1 min-w-[200px] px-2.5 py-1.5 rounded-lg border border-indigo-200 bg-white font-semibold text-[11px]">
                        <option value="">-- Chọn nhanh tài khoản đã đăng ký --</option>
                        ${state.cloudAccounts.filter(a => a.role !== 'admin').map(a => `<option value="${esc(a.id)}">${esc(a.full_name || 'Chưa đặt tên')} (${esc(a.email || '')}) • ${esc(a.class_name || '10A')}</option>`).join('')}
                      </select>
                      <button type="button" onclick="window.TeacherStudio && window.TeacherStudio.addSelectedAccountToClass('${esc(selectedCls.id)}')"
                              class="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[11px] cursor-pointer shrink-0">
                        Thêm tài khoản này
                      </button>
                    </div>
                  ` : ''}
                  <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <input id="tsAddStuName" type="text" placeholder="Họ tên học sinh..." class="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white" />
                    <input id="tsAddStuClass" type="text" placeholder="Lớp (${esc(selectedCls.name)})" class="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white" />
                    <div class="flex gap-1.5">
                      <input id="tsAddStuEmail" type="email" placeholder="Email acc học sinh..." class="flex-1 min-w-0 px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white" />
                      <button type="button" onclick="window.TeacherStudio && window.TeacherStudio.addManualStudent('${esc(selectedCls.id)}')"
                              class="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold cursor-pointer shrink-0">
                        + Thêm
                      </button>
                    </div>
                  </div>
                </div>

                <!-- Roster -->
                <div class="space-y-1.5 max-h-[240px] overflow-y-auto">
                  ${(selectedCls.students || []).length === 0 ? `
                    <div class="p-4 text-center text-slate-400 text-[11px]">Chưa có học sinh nào trong lớp. Chia sẻ mã <b>${esc(selectedCls.code)}</b> hoặc thêm nhanh ở trên.</div>
                  ` : (selectedCls.students || []).map((s, idx) => {
                    const sc = Array.isArray(s.scores) ? s.scores : [];
                    const avg = sc.length ? (sc.reduce((a, b) => a + Number(b.score || 0), 0) / sc.length).toFixed(1) + 'đ' : '--';
                    return `
                      <div class="p-2.5 rounded-xl border border-slate-200 flex items-center justify-between gap-2 bg-slate-50/40">
                        <div class="min-w-0">
                          <div class="font-bold text-slate-900 truncate">${idx + 1}. ${esc(s.name)} <span class="text-[10px] font-semibold text-indigo-700">(${esc(s.className || selectedCls.name)})</span></div>
                          <div class="text-[10px] text-slate-500 truncate">Đã nộp: <b>${sc.length}</b> bài • TB: <b class="text-emerald-700">${avg}</b>${s.email ? ' • ' + esc(s.email) : ''}</div>
                        </div>
                        <button type="button" onclick="window.TeacherStudio && window.TeacherStudio.removeStudentFromClass('${esc(selectedCls.id)}', '${esc(s.id)}')"
                                class="px-2 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-[10px] cursor-pointer shrink-0">
                          Gỡ
                        </button>
                      </div>
                    `;
                  }).join('')}
                </div>
              </div>
            ` : `
              <div class="p-8 rounded-2xl border border-dashed border-slate-300 text-center text-slate-400">
                Chọn một lớp học bên trái để xem danh sách học sinh và điều khiển phòng thi.
              </div>
            `}
          </div>
        </div>
      </div>
    `;
  }

  function renderAssignmentsTab(selectedCls) {
    if (!selectedCls) {
      return '<div class="p-8 text-center text-xs text-slate-500">Hãy tạo ít nhất một Lớp học ở tab <b>Lớp học của tôi</b> trước khi giao bài!</div>';
    }
    const allExams = getAllSubjectExams();
    return `
      <div class="space-y-4 text-xs">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="font-extrabold text-slate-800">Giao bài tập / Đề thi cho lớp:</div>
          <select onchange="window.TeacherStudio && window.TeacherStudio.selectClass(this.value)" class="px-3 py-1.5 rounded-xl border border-slate-300 font-bold bg-white">
            ${state.teacherClasses.map(c => `<option value="${esc(c.id)}" ${c.id === selectedCls.id ? 'selected' : ''}>${esc(c.name)} (${esc(c.code)})</option>`).join('')}
          </select>
        </div>

        <div class="p-4 rounded-2xl border border-indigo-200 bg-indigo-50/60 space-y-2.5">
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <input id="tsAssignTitle" type="text" placeholder="Tên bài kiểm tra (VD: Ôn tập Chương 3)" class="sm:col-span-2 px-3 py-2 rounded-xl border border-indigo-200 bg-white font-semibold" />
            <select id="tsAssignSubject" class="px-3 py-2 rounded-xl border border-indigo-200 bg-white font-semibold">
              <option value="math">Toán 10</option>
              <option value="physics">Vật Lí 10</option>
              <option value="chemistry">Hóa học 10</option>
              <option value="biology">Sinh học 10</option>
              <option value="english">Tiếng Anh 10</option>
              <option value="literature">Ngữ Văn 10</option>
            </select>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <select id="tsAssignCode" onchange="window.TeacherStudio && window.TeacherStudio.onAssignCodeChanged(this.value)" class="px-3 py-2 rounded-xl border border-indigo-200 bg-white font-mono font-bold">
              <option value="random">Bốc đề ngẫu nhiên</option>
              ${allExams.map(ex => `<option value="${esc(ex.code)}">${esc(ex.code)} • [${getSubjectLabel(ex.subject)}] ${esc(ex.title.slice(0, 22))}</option>`).join('')}
            </select>
            <input id="tsAssignDue" type="text" placeholder="Hạn nộp (VD: Thứ 6 20:00)" class="px-3 py-2 rounded-xl border border-indigo-200 bg-white" />
            <button type="button" onclick="window.TeacherStudio && window.TeacherStudio.addAssignment('${esc(selectedCls.id)}')"
                    class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold cursor-pointer">
              Giao Bài Ngay
            </button>
          </div>
          <input id="tsAssignNote" type="text" placeholder="Lời dặn của thầy/cô cho lớp (tuỳ chọn)..." class="w-full px-3 py-2 rounded-xl border border-indigo-200 bg-white text-[11px]" />
        </div>

        <div class="space-y-2">
          <div class="font-extrabold text-slate-700 uppercase text-[11px]">Bài đã giao cho ${esc(selectedCls.name)} (${(selectedCls.assignments || []).length})</div>
          ${(selectedCls.assignments || []).length === 0 ? `
            <div class="p-6 rounded-2xl border border-dashed border-slate-300 text-center text-slate-400">Chưa giao bài tập nào cho lớp này.</div>
          ` : (selectedCls.assignments || []).map(a => `
            <div class="p-3 rounded-2xl border border-slate-200 bg-white flex flex-wrap items-center justify-between gap-2">
              <div class="min-w-0">
                <div class="font-black text-slate-900">${esc(a.title)}</div>
                <div class="text-[11px] text-slate-500 mt-0.5">
                  ${getSubjectLabel(a.subject)} • Mã đề: <b class="font-mono text-indigo-700">${esc(a.examCode)}</b> • Hạn: <b>${esc(a.dueDate)}</b>
                </div>
                ${a.note ? `<div class="text-[11px] text-slate-600 italic mt-0.5">${esc(a.note)}</div>` : ''}
              </div>
              <button type="button" onclick="window.TeacherStudio && window.TeacherStudio.removeAssignment('${esc(selectedCls.id)}', '${esc(a.id)}')"
                      class="px-3 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold cursor-pointer">
                Xóa bài
              </button>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  function renderGradebookTab(selectedCls) {
    if (!selectedCls) {
      return '<div class="p-8 text-center text-xs text-slate-500">Hãy tạo hoặc chọn Lớp học để xem Sổ điểm lớp.</div>';
    }
    const students = selectedCls.students || [];
    const allScores = students.flatMap(s => (s.scores || []).map(x => Number(x.score || 0)));
    const classAvg = allScores.length ? (allScores.reduce((a, b) => a + b, 0) / allScores.length).toFixed(2) : '--';
    const classMax = allScores.length ? Math.max(...allScores).toFixed(2) : '--';

    return `
      <div class="space-y-4 text-xs">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex items-center gap-2">
            <select onchange="window.TeacherStudio && window.TeacherStudio.selectClass(this.value)" class="px-3 py-1.5 rounded-xl border border-slate-300 font-bold bg-white">
              ${state.teacherClasses.map(c => `<option value="${esc(c.id)}" ${c.id === selectedCls.id ? 'selected' : ''}>${esc(c.name)} (${esc(c.code)})</option>`).join('')}
            </select>
            <span class="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold">TB lớp: ${classAvg}</span>
            <span class="px-2.5 py-1 rounded-lg bg-amber-50 text-amber-800 border border-amber-200 font-bold">Cao nhất: ${classMax}</span>
          </div>
          <div class="flex flex-wrap gap-1.5 items-center">
            <button type="button" onclick="window.TeacherStudio && window.TeacherStudio.refreshCloudTeacherClasses()"
                    class="px-3 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 font-bold cursor-pointer">
              ↻ Cập nhật điểm HS
            </button>
            <button type="button" onclick="window.TeacherStudio && window.TeacherStudio.exportClassGradebookCsv('${esc(selectedCls.id)}')"
                    class="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold cursor-pointer">
              Xuất Sổ Điểm (.csv)
            </button>
          </div>
        </div>

        <div class="border border-slate-200 rounded-2xl overflow-x-auto bg-white">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-slate-100 text-slate-700 font-extrabold text-[11px] uppercase border-b border-slate-200">
                <th class="py-2.5 px-3">#</th>
                <th class="py-2.5 px-3">Học sinh</th>
                <th class="py-2.5 px-3 text-center">Số bài</th>
                <th class="py-2.5 px-3 text-center">Điểm TB</th>
                <th class="py-2.5 px-3">Điểm gần nhất</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              ${students.length === 0 ? `
                <tr><td colspan="5" class="py-8 text-center text-slate-400">Chưa có học sinh trong lớp này.</td></tr>
              ` : students.map((s, idx) => {
                const sc = Array.isArray(s.scores) ? s.scores : [];
                const avg = sc.length ? (sc.reduce((a, b) => a + Number(b.score || 0), 0) / sc.length).toFixed(2) : '--';
                const recent = sc.slice(0, 3).map(x => `<span class="inline-block px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 font-mono text-[10px] mr-1">${esc(x.examCode)}: <b>${Number(x.score || 0).toFixed(2)}đ</b></span>`).join('');
                return `
                  <tr class="hover:bg-slate-50">
                    <td class="py-2.5 px-3 font-mono text-slate-400">${idx + 1}</td>
                    <td class="py-2.5 px-3 font-bold text-slate-900">${esc(s.name)} <span class="text-[10px] text-slate-500">(${esc(s.className || selectedCls.name)})</span></td>
                    <td class="py-2.5 px-3 text-center font-mono font-bold">${sc.length}</td>
                    <td class="py-2.5 px-3 text-center font-mono font-black ${Number(avg) >= 8 ? 'text-emerald-700' : (Number(avg) >= 5 ? 'text-blue-700' : 'text-slate-600')}">${avg}</td>
                    <td class="py-2.5 px-3">${recent || '<span class="text-slate-400">Chưa có bài nộp</span>'}</td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderBankTab() {
    const all = getAllSubjectExams();
    const filtered = state.bankFilterSubject === 'all'
      ? all
      : all.filter(x => x.subject === state.bankFilterSubject);
    return `
      <div class="space-y-3 text-xs">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="font-extrabold text-slate-800">Kho đề chuẩn toàn hệ thống (${filtered.length} / ${all.length} mã đề)</div>
          <select onchange="window.TeacherStudio && window.TeacherStudio.setBankFilter(this.value)" class="px-3 py-1.5 rounded-xl border border-slate-300 font-bold bg-white">
            <option value="all" ${state.bankFilterSubject === 'all' ? 'selected' : ''}>Tất cả các môn</option>
            <option value="math" ${state.bankFilterSubject === 'math' ? 'selected' : ''}>Toán 10</option>
            <option value="physics" ${state.bankFilterSubject === 'physics' ? 'selected' : ''}>Vật Lí 10</option>
            <option value="chemistry" ${state.bankFilterSubject === 'chemistry' ? 'selected' : ''}>Hóa học 10</option>
            <option value="biology" ${state.bankFilterSubject === 'biology' ? 'selected' : ''}>Sinh học 10</option>
            <option value="english" ${state.bankFilterSubject === 'english' ? 'selected' : ''}>Tiếng Anh 10</option>
            <option value="literature" ${state.bankFilterSubject === 'literature' ? 'selected' : ''}>Ngữ Văn 10</option>
          </select>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[380px] overflow-y-auto pr-1">
          ${filtered.map(item => `
            <div class="p-3 rounded-2xl border border-slate-200 bg-white flex flex-col justify-between gap-2">
              <div>
                <div class="flex items-center justify-between gap-2">
                  <span class="px-2 py-0.5 rounded-lg bg-indigo-50 text-indigo-700 border border-indigo-200 font-mono font-black text-[11px]">Mã ${esc(item.code)}</span>
                  <span class="text-[10px] font-bold text-slate-500">${getSubjectLabel(item.subject)} • ${item.timeMinutes}p</span>
                </div>
                <div class="font-bold text-slate-900 mt-1.5 line-clamp-2">${esc(item.title)}</div>
                <div class="text-[10px] text-slate-500 mt-0.5">P.I: ${item.p1Count} • P.II: ${item.p2Count} • P.III: ${item.p3Count}</div>
              </div>
              <div class="flex items-center gap-1.5 pt-1">
                <button type="button" onclick="window.TeacherStudio && window.TeacherStudio.hostSpecificExam('${esc(item.code)}', '${esc(item.subject)}', ${item.timeMinutes})"
                        class="flex-1 py-1.5 px-2.5 rounded-lg bg-purple-600 hover:bg-purple-700 text-white font-bold cursor-pointer">
                  Phát phòng thi
                </button>
                <button type="button" onclick="window.TeacherStudio && window.TeacherStudio.previewExamAsTeacher('${esc(item.code)}', '${esc(item.subject)}')"
                        class="py-1.5 px-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold cursor-pointer">
                  Xem đề
                </button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  function hostSpecificExam(code, subject, durationMinutes) {
    if (!window.CloudAuth || !window.CloudAuth.checkGate('proctorCreate', 'Tạo Phòng thi Giám thị')) return;
    closeModal();
    if (typeof window.switchLobbyMode === 'function') window.switchLobbyMode('proctor');
    const prof = getCurrentProfile() || {};
    const hostInput = document.getElementById('proctorHostNameInput');
    if (hostInput && !hostInput.value.trim()) hostInput.value = prof.full_name || 'Giáo viên';
    const subSel = document.getElementById('proctorSubjectSelect');
    if (subSel) subSel.value = subject;
    const durSel = document.getElementById('proctorDurationSelect');
    if (durSel) durSel.value = String(durationMinutes || 45);
    const modeSel = document.getElementById('proctorCodeModeSelect');
    if (modeSel) {
      modeSel.value = 'custom';
      if (typeof window.toggleProctorCustomCode === 'function') window.toggleProctorCustomCode('custom');
    }
    const codeInp = document.getElementById('proctorCustomCodeInput');
    if (codeInp) codeInp.value = String(code);
  }

  function previewExamAsTeacher(code, subject) {
    closeModal();
    if (window.OMR_APP && typeof window.OMR_APP.switchSubject === 'function') {
      window.OMR_APP.switchSubject(subject);
    }
    if (window.OMR_APP && typeof window.OMR_APP.startExamByCode === 'function') {
      window.OMR_APP.startExamByCode(code);
    }
  }

  function renderTeacherModalBody() {
    const body = document.getElementById('teacherStudioModalBody');
    if (!body) return;
    if (!isTeacherUser()) {
      body.innerHTML = '<div class="p-6 text-center text-xs font-bold text-rose-600">Chức năng này chỉ dành cho tài khoản Giáo viên hoặc Quản trị viên.</div>';
      return;
    }
    loadLocalClasses();
    const selectedCls = state.teacherClasses.find(c => c.id === state.selectedClassId) || state.teacherClasses[0] || null;
    const tabs = [
      ['classes', 'Lớp học của tôi'],
      ['assignments', 'Giao bài cho Lớp'],
      ['gradebook', 'Sổ điểm Lớp'],
      ['bank', 'Kho Đề & Đáp án']
    ];
    const navHtml = `
      <div class="flex overflow-x-auto sm:flex-wrap gap-1.5 p-1 rounded-2xl bg-slate-100 border border-slate-200 mb-4 text-xs font-bold scrollbar-none">
        ${tabs.map(([k, lbl]) => `
          <button type="button" onclick="window.TeacherStudio && window.TeacherStudio.switchTab('${k}')"
                  class="flex-1 min-w-[110px] py-2 px-2.5 rounded-xl transition cursor-pointer whitespace-nowrap ${state.activeTab === k ? 'bg-white text-purple-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'}">
            ${lbl}
          </button>
        `).join('')}
      </div>
    `;
    let content = '';
    if (state.activeTab === 'classes') content = renderClassesTab(selectedCls);
    else if (state.activeTab === 'assignments') content = renderAssignmentsTab(selectedCls);
    else if (state.activeTab === 'gradebook') content = renderGradebookTab(selectedCls);
    else content = renderBankTab();

    body.innerHTML = `${navHtml}${renderFeedback()}${content}`;
  }

  function openModal(tab) {
    if (!window.CloudAuth || !window.CloudAuth.checkGate('teacherStudio', 'Bảng Giáo Viên & Tạo Lớp Học')) return;
    loadLocalClasses();
    const modal = ensureTeacherModalDom();
    state.feedback = null;
    if (tab && ['classes', 'assignments', 'gradebook', 'bank'].includes(tab)) state.activeTab = tab;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    renderTeacherModalBody();
    refreshCloudTeacherClasses();
  }

  function closeModal() {
    const modal = document.getElementById('teacherStudioModal');
    if (modal) {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }
  }

  // =========================================================================
  // STUDENT CLASS MODAL ("Lớp học của em")
  // =========================================================================
  function ensureStudentClassModalDom() {
    let modal = document.getElementById('studentClassModal');
    if (modal) return modal;
    modal = document.createElement('div');
    modal.id = 'studentClassModal';
    modal.className = 'fixed inset-0 z-[83] bg-slate-950/75 backdrop-blur-sm hidden items-center justify-center p-2.5 sm:p-5';
    modal.onclick = (e) => { if (e.target === modal) closeStudentClassModal(); };
    modal.innerHTML = `
      <div class="ed-card bg-white rounded-3xl max-w-2xl w-full shadow-2xl border border-slate-200 flex flex-col max-h-[90vh] overflow-hidden">
        <div class="px-4 sm:px-5 py-3.5 border-b border-slate-200 flex items-center justify-between gap-2 bg-gradient-to-r from-sky-700 to-indigo-700 text-white shrink-0">
          <div class="flex items-center gap-2.5">
            <span class="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center text-lg"></span>
            <div>
              <h3 class="text-sm sm:text-base font-black">Lớp học của em</h3>
              <p class="text-[10px] sm:text-[11px] text-sky-100">Nhập Mã lớp do thầy/cô cung cấp để vào lớp &amp; nhận đề kiểm tra</p>
            </div>
          </div>
          <button type="button" onclick="window.TeacherStudio && window.TeacherStudio.closeStudentClassModal()" class="p-1.5 rounded-full hover:bg-white/15 text-white cursor-pointer">✕</button>
        </div>
        <div id="studentClassModalBody" class="p-4 sm:p-5 overflow-y-auto flex-1 space-y-4 text-xs"></div>
      </div>
    `;
    document.body.appendChild(modal);
    return modal;
  }

  function renderStudentClassModalBody(msgObj) {
    const body = document.getElementById('studentClassModalBody');
    if (!body) return;
    loadLocalClasses();
    const prefillCode = state.pendingJoinPrefill ? state.pendingJoinPrefill.code : '';
    const msgHtml = msgObj && msgObj.text
      ? `<div class="p-3 rounded-xl border font-bold ${msgObj.type === 'error' ? 'bg-rose-50 border-rose-200 text-rose-800' : 'bg-emerald-50 border-emerald-200 text-emerald-800'}">${esc(msgObj.text)}</div>`
      : '';

    body.innerHTML = `
      ${msgHtml}
      <div class="p-3.5 rounded-2xl border border-sky-200 bg-sky-50/70 space-y-2.5">
        <div class="font-extrabold text-sky-950 uppercase text-[11px]">Tham gia Lớp học mới bằng Mã Lớp</div>
        <div class="flex gap-2">
          <input id="stuJoinClassInput" type="text" value="${esc(prefillCode)}" placeholder="Nhập mã lớp (VD: CL-4829)" class="flex-1 px-3 py-2 rounded-xl border border-sky-300 bg-white font-mono font-extrabold uppercase" />
          <button type="button" id="stuJoinClassBtn" onclick="window.TeacherStudio && window.TeacherStudio.submitStudentJoinClass()"
                  class="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-extrabold cursor-pointer shrink-0">
            Vào Lớp
          </button>
        </div>
      </div>

      <div class="space-y-3">
        <div class="font-extrabold text-slate-700 uppercase text-[11px]">Các lớp em đã tham gia (${state.joinedClasses.length})</div>
        ${state.joinedClasses.length === 0 ? `
          <div class="p-6 rounded-2xl border border-dashed border-slate-300 text-center text-slate-400">
            Em chưa tham gia lớp học nào. Hãy hỏi Mã lớp từ thầy/cô giáo!
          </div>
        ` : state.joinedClasses.map(jc => `
          <div class="p-3.5 rounded-2xl border border-slate-200 bg-white space-y-2.5">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div class="font-black text-sm text-slate-900">${esc(jc.name)}</div>
                <div class="text-[11px] text-slate-500">GV: <b>${esc(jc.teacherName)}</b> • ${getSubjectLabel(jc.subject)} • Mã: <b class="font-mono text-indigo-700">${esc(jc.code)}</b></div>
              </div>
              <button type="button" onclick="window.TeacherStudio && window.TeacherStudio.leaveJoinedClass('${esc(jc.code)}')" class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-rose-50 text-slate-600 hover:text-rose-700 font-bold text-[10px] cursor-pointer">
                Rời lớp
              </button>
            </div>
            <div class="space-y-1.5 pt-2 border-t border-slate-100">
              <div class="text-[11px] font-bold text-slate-600">Bài tập giáo viên giao (${(jc.assignments || []).length}):</div>
              ${(jc.assignments || []).length === 0 ? '<div class="text-[11px] text-slate-400 italic">Chưa có bài kiểm tra nào được giao.</div>' : (jc.assignments || []).map(a => {
                const myList = Array.isArray(jc.myScores) ? jc.myScores : [];
                const hit = myList.find(sc => (sc.assignId && sc.assignId === a.id) || (a.examCode && a.examCode !== 'random' && String(sc.examCode) === String(a.examCode)));
                const doneBadge = hit
                  ? `<span class="inline-block px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 border border-emerald-300 text-[10px] font-black mt-1">Đã nộp: ${Number(hit.score || 0).toFixed(2)}đ</span>`
                  : `<span class="inline-block px-2 py-0.5 rounded-md bg-amber-100 text-amber-800 text-[10px] font-bold mt-1">Chưa làm</span>`;
                return `
                <div class="p-2.5 rounded-xl bg-indigo-50/70 border border-indigo-200 flex items-center justify-between gap-2">
                  <div class="min-w-0">
                    <div class="font-bold text-slate-900 truncate">${esc(a.title)}</div>
                    <div class="text-[10px] text-indigo-700">${getSubjectLabel(a.subject)} • Mã đề: <b>${esc(a.examCode)}</b> • Hạn: ${esc(a.dueDate)}</div>
                    ${doneBadge}
                  </div>
                  <button type="button" onclick="window.TeacherStudio && window.TeacherStudio.startAssignedExam('${esc(jc.id || jc.code)}', '${esc(a.id)}')"
                          class="px-3 py-1.5 rounded-lg ${hit ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-indigo-600 hover:bg-indigo-700'} text-white font-bold cursor-pointer shrink-0">
                    ${hit ? '↻ Làm lại' : '▶ Làm bài'}
                  </button>
                </div>`;
              }).join('')}
            </div>
            ${Array.isArray(jc.myScores) && jc.myScores.length > 0 ? `
              <div class="pt-2 border-t border-slate-100 space-y-1">
                <div class="text-[11px] font-bold text-emerald-800">Điểm đã nộp của em trong lớp (${jc.myScores.length}):</div>
                <div class="flex flex-wrap gap-1.5">
                  ${jc.myScores.slice(0, 8).map(sc => `
                    <span class="px-2 py-0.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900 text-[10px] font-bold">
                      ${esc(sc.assignTitle || ('Đề ' + sc.examCode))}: <b class="font-mono">${Number(sc.score || 0).toFixed(2)}đ</b> (${esc(sc.date || '')})
                    </span>
                  `).join('')}
                </div>
              </div>
            ` : ''}
          </div>
        `).join('')}
      </div>
    `;
  }

  async function submitStudentJoinClass() {
    const inp = document.getElementById('stuJoinClassInput');
    const code = inp ? inp.value.trim().toUpperCase() : '';
    const meta = (state.pendingJoinPrefill && state.pendingJoinPrefill.code === code) ? state.pendingJoinPrefill.meta : null;
    const res = await joinClassByCode(code, meta);
    if (res.ok) {
      state.pendingJoinPrefill = null;
      renderStudentClassModalBody({ type: 'success', text: `Đã tham gia thành công lớp "${res.classroom.name}"!` });
    } else {
      renderStudentClassModalBody({ type: 'error', text: res.error || 'Không thể tham gia lớp.' });
    }
  }

  function leaveJoinedClass(code) {
    loadLocalClasses();
    state.joinedClasses = state.joinedClasses.filter(c => String(c.code).toUpperCase() !== String(code).toUpperCase());
    persistJoinedClasses();
    renderStudentClassModalBody({ type: 'info', text: `Đã rời khỏi lớp mã ${code}.` });
  }

  async function openStudentClassModal() {
    if (!window.CloudAuth || !window.CloudAuth.isLoggedIn()) {
      window.CloudAuth && window.CloudAuth.openModal('login', 'Lớp học của em & Bài tập giáo viên giao');
      return;
    }
    syncFromSiteDirectory();
    const modal = ensureStudentClassModalDom();
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    renderStudentClassModalBody();

    let updated = false;
    if (window.SiteAdmin && typeof window.SiteAdmin.refreshConfig === 'function') {
      try {
        await window.SiteAdmin.refreshConfig();
        const res = syncFromSiteDirectory();
        if (res.changedJoined) updated = true;
      } catch (e) {}
    }
    const client = getClient();
    const user = getCurrentUser();
    if (client && user) {
      try {
        const { data: mems, error } = await client
          .from('classroom_members')
          .select('class_id')
          .eq('student_id', user.id);
        if (!error && Array.isArray(mems) && mems.length > 0) {
          for (const m of mems) {
            const { data: clsRow } = await client.from('classrooms').select('*').eq('id', m.class_id).maybeSingle();
            if (clsRow && clsRow.code) {
              const idx = state.joinedClasses.findIndex(j => String(j.code).toUpperCase() === String(clsRow.code).toUpperCase());
              const entry = {
                id: clsRow.id,
                code: String(clsRow.code).toUpperCase(),
                name: clsRow.name,
                subject: clsRow.subject || 'all',
                teacherName: clsRow.teacher_name || 'Giáo viên',
                description: clsRow.description || '',
                assignments: Array.isArray(clsRow.assignments) ? clsRow.assignments : [],
                myScores: (idx >= 0 && Array.isArray(state.joinedClasses[idx].myScores)) ? state.joinedClasses[idx].myScores : [],
                joinedAt: idx >= 0 ? state.joinedClasses[idx].joinedAt : new Date().toLocaleDateString('vi-VN'),
                updatedAt: Date.now()
              };
              if (idx >= 0) state.joinedClasses[idx] = entry;
              else state.joinedClasses.unshift(entry);
              updated = true;
            }
          }
          if (updated) persistJoinedClasses();
        }
      } catch (e) {}
    }
    if (updated) renderStudentClassModalBody();
  }

  function closeStudentClassModal() {
    const modal = document.getElementById('studentClassModal');
    if (modal) {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }
  }

  // =========================================================================
  // LOBBY & PROCTOR ROLE SYNC
  // =========================================================================
  function syncProctorClassSelect(forceVal) {
    const sel = document.getElementById('proctorClassSelect');
    if (!sel) return;
    loadLocalClasses();
    const curVal = forceVal !== undefined ? forceVal : sel.value;
    sel.innerHTML = `<option value="">-- Không gắn lớp cụ thể (Phòng tự do) --</option>` +
      state.teacherClasses.map(c => `<option value="${esc(c.id)}">${esc(c.name)} (${esc(c.code)})</option>`).join('');
    if (curVal && state.teacherClasses.find(c => c.id === curVal)) sel.value = curVal;
  }

  function syncProctorTeacherLockUI() {
    const lockBox = document.getElementById('proctorTeacherLockBox');
    const formWrap = document.getElementById('proctorCreateFormWrap');
    const allow = isTeacherUser();
    if (lockBox) lockBox.classList.toggle('hidden', allow);
    if (formWrap) formWrap.classList.toggle('hidden', !allow);
    if (allow) syncProctorClassSelect();
  }

  function refreshLobbyTeacherBanner() {
    const card = document.getElementById('lobbyTeacherPanel');
    if (!card) return;
    const allow = isTeacherUser();
    card.classList.toggle('hidden', !allow);
    if (allow) {
      loadLocalClasses();
      const badge = document.getElementById('lobbyTeacherClassCount');
      if (badge) badge.textContent = `${state.teacherClasses.length} lớp học`;
    }
  }

  function checkInviteUrlParams() {
    try {
      const sp = new URLSearchParams(window.location ? window.location.search : '');
      const code = (sp.get('joinClass') || '').trim().toUpperCase();
      if (!code) return;
      const meta = decodeShareMeta(sp.get('cinfo'));
      state.pendingJoinPrefill = { code, meta };
      if (window.CloudAuth && window.CloudAuth.isLoggedIn()) {
        setTimeout(() => openStudentClassModal(), 250);
      } else {
        setTimeout(() => {
          window.CloudAuth && window.CloudAuth.openModal('login', `Tham gia Lớp học (Mã ${code})`);
        }, 300);
      }
    } catch (e) {}
  }

  function init() {
    loadLocalClasses();
    syncFromSiteDirectory();
    syncProctorTeacherLockUI();
    refreshLobbyTeacherBanner();
    checkInviteUrlParams();
  }

  window.addEventListener('edustudio:auth-changed', () => {
    loadLocalClasses();
    syncFromSiteDirectory();
    syncProctorTeacherLockUI();
    refreshLobbyTeacherBanner();
    if (state.pendingJoinPrefill && window.CloudAuth && window.CloudAuth.isLoggedIn()) {
      openStudentClassModal();
    }
  });

  window.addEventListener('edustudio:cloud-synced', () => {
    loadLocalClasses();
    syncFromSiteDirectory();
    syncProctorClassSelect();
    refreshLobbyTeacherBanner();
  });

  window.addEventListener('edustudio:site-config-updated', () => {
    syncFromSiteDirectory();
    const stuModal = document.getElementById('studentClassModal');
    if (stuModal && !stuModal.classList.contains('hidden')) {
      renderStudentClassModalBody();
    }
  });

  function onAssignCodeChanged(code) {
    const cStr = String(code || '').trim();
    const subSel = document.getElementById('tsAssignSubject');
    if (!subSel || !cStr || cStr === 'random') return;
    if (cStr.startsWith('40')) subSel.value = 'literature';
    else if (cStr.startsWith('30')) subSel.value = 'english';
    else if (cStr.startsWith('20') || cStr === '2999') subSel.value = 'physics';
    else if (cStr.startsWith('50')) subSel.value = 'chemistry';
    else if (cStr.startsWith('60')) subSel.value = 'biology';
    else if (cStr.startsWith('10')) subSel.value = 'math';
  }

  window.TeacherStudio = {
    init,
    openModal,
    closeModal,
    switchTab: (t) => {
      state.activeTab = t;
      state.feedback = null;
      renderTeacherModalBody();
      if (t === 'classes' || t === 'gradebook') refreshCloudTeacherClasses();
    },
    selectClass: (id) => { state.selectedClassId = id; renderTeacherModalBody(); },
    setBankFilter: (sub) => { state.bankFilterSubject = sub || 'all'; renderTeacherModalBody(); },
    onAssignCodeChanged,
    refreshCloudTeacherClasses,
    createClass,
    deleteClass,
    addManualStudent,
    addSelectedAccountToClass,
    removeStudentFromClass,
    addAssignment,
    removeAssignment,
    recordProctorResult,
    onExamSubmitted,
    launchClassProctorRoom,
    exportClassGradebookCsv,
    copyClassInvite,
    hostSpecificExam,
    previewExamAsTeacher,
    openStudentClassModal,
    closeStudentClassModal,
    submitStudentJoinClass,
    leaveJoinedClass,
    joinClassByCode,
    startAssignedExam,
    syncFromSiteDirectory,
    syncProctorTeacherLockUI,
    syncProctorClassSelect,
    refreshLobbyTeacherBanner
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
