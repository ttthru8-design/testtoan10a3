/**
 * Heliora — Site Admin Studio & Live Website Customization
 * Exclusively accessible to accounts with server-verified role === 'admin'.
 * Persists global settings in `public.site_settings` and manages member roles.
 */
(function () {
  'use strict';

  const LS_SITE_CACHE = 'edustudio_site_settings_v1';

  const DEFAULT_CONFIG = {
    branding: {
      siteTitle: 'Heliora',
      siteBadge: 'OMR',
      siteSubtitle: 'Toán • Vật Lí • Hóa học • Sinh học • Tiếng Anh • Ngữ Văn',
      heroOverrideTitle: '',
      heroOverrideDesc: '',
      footerText: ''
    },
    officialFooter: null, // null = mặc định trong js/brand.js (HelioraBrand.DEFAULTS)
    announcement: {
      enabled: false,
      text: '',
      tone: 'info', // 'info' | 'warning' | 'success' | 'urgent'
      linkText: '',
      linkUrl: ''
    },
    appearance: {
      defaultTheme: 'user', // 'user' | 'light' | 'dark'
      forceTheme: false,
      accentColor: 'indigo' // 'indigo' | 'blue' | 'emerald' | 'violet' | 'rose' | 'amber'
    },
    features: {
      subjects: { math: true, physics: true, chemistry: true, biology: true, english: true, literature: true },
      defaultSubject: 'math',
      modes: { solo: true, proctor: true, join: true, learnPhysics: true },
      tools: { casio: true, geo: true, note: true, quickSprint: true, handbook: true, reviewNotebook: true },
      hiddenExamCodes: [],
      memberOnly: {
        proctorRooms: true,
        advancedTools: true,
        casioTool: false,
        studyTools: true,
        viewSolutionsAndExport: true,
        specialExams: true,
        physicsPortalLab: true,
        lockAllGuests: false
      }
    },
    examRules: {
      requireLoginForExam: false,
      instantFeedbackDefault: false,
      anticheatEnabled: false,
      timeScale: 1,
      lockInstantModeForUsers: false
    },
    adminControl: {
      spyModeEnabled: false,
      bypassPrivatePins: true,
      godModeAutoUnlock: true,
      globalBroadcast: {
        id: '',
        title: '',
        message: '',
        tone: 'info',
        requireAck: true
      },
      userOverrides: {},
      auditLogs: []
    },
    maintenance: {
      enabled: false,
      message: 'Hệ thống đang được quản trị viên bảo trì và cập nhật đề thi mới. Vui lòng quay lại sau ít phút!'
    },
    classDirectory: {}
  };

  const state = {
    config: deepMergeConfig(readCachedConfig() || {}),
    draft: null,
    activeTab: 'design', // 'design' | 'features' | 'powers' | 'users' | 'system'
    saving: false,
    feedback: null, // { type: 'success' | 'error' | 'info', text: string }
    users: [],
    usersLoaded: false,
    usersLoading: false,
    usersError: '',
    userQuery: '',
    userRoleFilter: 'all',
    editingUserId: null,
    apps: [],
    appsLoaded: false,
    appsLoading: false,
    appsError: '',
    appsView: 'pending', // 'pending' | 'history'
    appsProfiles: {},
    busyAction: '', // khóa chống bấm đúp: 'approve:<id>' | 'reject:<id>' | 'revoke:<uid>'
    lastServerSync: '',
    defaultAppliedThisLoad: false,
    partial: true, // cấu hình đang giữ thiếu phần riêng của quản trị; khi còn true thì KHÔNG được lưu
    pollTimer: null
  };

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function sanitizeSafeUrl(raw) {
    const val = String(raw || '').trim();
    if (!val) return '';
    if (/^(javascript|data|vbscript):/i.test(val)) return '';
    if (/^https?:\/\//i.test(val) || val.startsWith('/') || /^[a-z0-9_.-]+\.html([?#].*)?$/i.test(val)) {
      return val;
    }
    return '';
  }

  function readCachedConfig() {
    try {
      const raw = localStorage.getItem(LS_SITE_CACHE);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function writeCachedConfig(cfg) {
    try {
      localStorage.setItem(LS_SITE_CACHE, JSON.stringify(cfg));
    } catch (e) {}
  }

  function deepMergeConfig(raw) {
    const src = raw && typeof raw === 'object' ? raw : {};
    const b = src.branding || {};
    const a = src.announcement || {};
    const ap = src.appearance || {};
    const f = src.features || {};
    const mo = f.memberOnly || {};
    const er = src.examRules || {};
    const ac = src.adminControl || {};
    const gb = ac.globalBroadcast || {};
    const m = src.maintenance || {};

    const validAccents = ['indigo', 'blue', 'emerald', 'violet', 'rose', 'amber'];
    const validThemes = ['user', 'light', 'dark'];
    const validTones = ['info', 'warning', 'success', 'urgent'];
    const validSubjects = ['math', 'physics', 'chemistry', 'biology', 'english', 'literature'];
    const rawScale = Number(er.timeScale);
    const cleanScale = (isFinite(rawScale) && rawScale >= 0.25 && rawScale <= 3) ? rawScale : 1;

    const cleanOverrides = {};
    if (ac.userOverrides && typeof ac.userOverrides === 'object') {
      Object.keys(ac.userOverrides).forEach(k => {
        const key = String(k || '').trim();
        const o = ac.userOverrides[k];
        if (!key || !o || typeof o !== 'object') return;
        const pn = o.privateNotice && typeof o.privateNotice === 'object' ? o.privateNotice : null;
        cleanOverrides[key] = {
          banned: Boolean(o.banned),
          banReason: String(o.banReason || '').trim(),
          blockExams: Boolean(o.blockExams),
          blockProctor: Boolean(o.blockProctor),
          forceLogoutAt: Number(o.forceLogoutAt || 0) || 0,
          forcedName: String(o.forcedName || '').trim(),
          forcedClass: String(o.forcedClass || '').trim(),
          customBadge: String(o.customBadge || '').trim(),
          privateNotice: (pn && pn.message) ? {
            id: String(pn.id || ''),
            title: String(pn.title || 'Thông báo từ Quản trị viên').trim(),
            message: String(pn.message || '').trim()
          } : null
        };
      });
    }

    const merged = {
      branding: {
        // Tên mặc định của bản cũ còn lưu trên đám mây được hiểu là thương hiệu hiện tại; tên do quản trị tự đặt vẫn giữ nguyên
        siteTitle: String(b.siteTitle || '').trim().replace(/^EduStudio(\s*10)?$/i, '') || DEFAULT_CONFIG.branding.siteTitle,
        siteBadge: String(b.siteBadge != null ? b.siteBadge : DEFAULT_CONFIG.branding.siteBadge).trim(),
        siteSubtitle: String(b.siteSubtitle != null ? b.siteSubtitle : DEFAULT_CONFIG.branding.siteSubtitle).trim(),
        heroOverrideTitle: String(b.heroOverrideTitle || '').trim(),
        heroOverrideDesc: String(b.heroOverrideDesc || '').trim(),
        footerText: String(b.footerText || '').trim()
      },
      // Chưa nạp được js/brand.js thì giữ nguyên dữ liệu đã lưu, không tự điền
      officialFooter: src.officialFooter ? (window.HelioraBrand ? window.HelioraBrand.clean(src.officialFooter) : src.officialFooter) : null,
      announcement: {
        enabled: Boolean(a.enabled),
        text: String(a.text || '').trim(),
        tone: validTones.includes(a.tone) ? a.tone : 'info',
        linkText: String(a.linkText || '').trim(),
        linkUrl: sanitizeSafeUrl(a.linkUrl)
      },
      appearance: {
        defaultTheme: validThemes.includes(ap.defaultTheme) ? ap.defaultTheme : 'user',
        forceTheme: Boolean(ap.forceTheme),
        accentColor: validAccents.includes(ap.accentColor) ? ap.accentColor : 'indigo'
      },
      features: {
        subjects: {
          math: !(f.subjects && f.subjects.math === false),
          physics: !(f.subjects && f.subjects.physics === false),
          chemistry: !(f.subjects && f.subjects.chemistry === false),
          biology: !(f.subjects && f.subjects.biology === false),
          english: !(f.subjects && f.subjects.english === false),
          literature: !(f.subjects && f.subjects.literature === false)
        },
        defaultSubject: validSubjects.includes(f.defaultSubject) ? f.defaultSubject : 'math',
        modes: {
          solo: !(f.modes && f.modes.solo === false),
          proctor: !(f.modes && f.modes.proctor === false),
          join: !(f.modes && f.modes.join === false),
          learnPhysics: !(f.modes && f.modes.learnPhysics === false)
        },
        tools: {
          casio: !(f.tools && f.tools.casio === false),
          geo: !(f.tools && f.tools.geo === false),
          note: !(f.tools && f.tools.note === false),
          quickSprint: !(f.tools && f.tools.quickSprint === false),
          handbook: !(f.tools && f.tools.handbook === false),
          reviewNotebook: !(f.tools && f.tools.reviewNotebook === false)
        },
        hiddenExamCodes: Array.isArray(f.hiddenExamCodes)
          ? Array.from(new Set(f.hiddenExamCodes.map(c => String(c || '').trim()).filter(Boolean)))
          : [],
        memberOnly: {
          proctorRooms: mo.proctorRooms !== undefined ? Boolean(mo.proctorRooms) : true,
          advancedTools: mo.advancedTools !== undefined ? Boolean(mo.advancedTools) : true,
          casioTool: Boolean(mo.casioTool),
          studyTools: mo.studyTools !== undefined ? Boolean(mo.studyTools) : true,
          viewSolutionsAndExport: mo.viewSolutionsAndExport !== undefined ? Boolean(mo.viewSolutionsAndExport) : true,
          specialExams: mo.specialExams !== undefined ? Boolean(mo.specialExams) : true,
          physicsPortalLab: mo.physicsPortalLab !== undefined ? Boolean(mo.physicsPortalLab) : true,
          lockAllGuests: Boolean(mo.lockAllGuests)
        }
      },
      examRules: {
        requireLoginForExam: Boolean(er.requireLoginForExam),
        instantFeedbackDefault: Boolean(er.instantFeedbackDefault),
        anticheatEnabled: Boolean(er.anticheatEnabled),
        timeScale: cleanScale,
        lockInstantModeForUsers: Boolean(er.lockInstantModeForUsers)
      },
      adminControl: {
        spyModeEnabled: Boolean(ac.spyModeEnabled),
        bypassPrivatePins: ac.bypassPrivatePins !== undefined ? Boolean(ac.bypassPrivatePins) : true,
        godModeAutoUnlock: ac.godModeAutoUnlock !== undefined ? Boolean(ac.godModeAutoUnlock) : true,
        globalBroadcast: {
          id: String(gb.id || ''),
          title: String(gb.title || '').trim(),
          message: String(gb.message || '').trim(),
          tone: validTones.includes(gb.tone) ? gb.tone : 'info',
          requireAck: gb.requireAck !== undefined ? Boolean(gb.requireAck) : true
        },
        userOverrides: cleanOverrides,
        auditLogs: Array.isArray(ac.auditLogs) ? ac.auditLogs.slice(0, 30).map(x => String(x || '')) : []
      },
      maintenance: {
        enabled: Boolean(m.enabled),
        message: String(m.message || '').trim() || DEFAULT_CONFIG.maintenance.message
      },
      classDirectory: (() => {
        const out = {};
        if (src.classDirectory && typeof src.classDirectory === 'object') {
          Object.keys(src.classDirectory).forEach(k => {
            const c = src.classDirectory[k];
            if (!c || typeof c !== 'object') return;
            const cKey = String(c.code || k || '').trim().toUpperCase();
            if (!cKey) return;
            out[cKey] = {
              id: String(c.id || cKey),
              code: cKey,
              name: String(c.name || '').trim() || ('Lớp ' + cKey),
              subject: String(c.subject || 'all'),
              description: String(c.description || '').trim(),
              teacherId: String(c.teacherId || ''),
              teacherName: String(c.teacherName || 'Giáo viên'),
              assignments: Array.isArray(c.assignments) ? c.assignments.slice(0, 30) : [],
              students: Array.isArray(c.students) ? c.students.slice(0, 120).map(s => ({
                id: String(s.id || ''),
                name: String(s.name || '').trim(),
                className: String(s.className || '').trim(),
                email: String(s.email || '').trim().toLowerCase(),
                joinedAt: String(s.joinedAt || ''),
                scores: Array.isArray(s.scores) ? s.scores.slice(0, 30) : []
              })) : [],
              updatedAt: Number(c.updatedAt || 0) || Date.now()
            };
          });
        }
        return out;
      })()
    };

    // Guarantee at least one subject stays enabled so the Lobby never becomes empty
    const anySubj = validSubjects.some(s => merged.features.subjects[s]);
    if (!anySubj) merged.features.subjects.math = true;
    if (!merged.features.subjects[merged.features.defaultSubject]) {
      merged.features.defaultSubject = validSubjects.find(s => merged.features.subjects[s]) || 'math';
    }
    return merged;
  }

  function isAdmin() {
    return Boolean(window.CloudAuth && typeof window.CloudAuth.isAdmin === 'function' && window.CloudAuth.isAdmin());
  }

  function getClient() {
    if (window.CloudAuth && typeof window.CloudAuth.getClient === 'function') {
      return window.CloudAuth.getClient();
    }
    return null;
  }

  function setToggleClass(ids, visible) {
    ids.forEach(id => {
      const el = document.getElementById(id);
      if (el) el.classList.toggle('admin-feature-hidden', !visible);
    });
  }

  // =========================================================================
  // APPLY SETTINGS LIVE ACROSS WEBSITE (index.html + hoc-tap.html)
  // =========================================================================
  function ensureAnnouncementBar() {
    let bar = document.getElementById('siteAnnouncementBar');
    if (bar) return bar;
    bar = document.createElement('div');
    bar.id = 'siteAnnouncementBar';
    bar.className = 'hidden px-4 py-2 text-xs font-bold border-b transition-colors';
    const header = document.getElementById('globalStudioHeader');
    if (header && header.parentNode) {
      header.parentNode.insertBefore(bar, header.nextSibling);
    } else if (document.body) {
      document.body.insertBefore(bar, document.body.firstChild);
    }
    return bar;
  }

  function ensureMaintenanceOverlay() {
    let ov = document.getElementById('siteMaintenanceOverlay');
    if (ov) return ov;
    ov = document.createElement('div');
    ov.id = 'siteMaintenanceOverlay';
    ov.className = 'fixed inset-0 z-[65] bg-slate-950/90 backdrop-blur-md hidden items-center justify-center p-4';
    document.body.appendChild(ov);
    return ov;
  }

  function ensureAdminMaintenanceStrip() {
    let strip = document.getElementById('adminMaintenanceStrip');
    if (strip) return strip;
    strip = document.createElement('div');
    strip.id = 'adminMaintenanceStrip';
    strip.className = 'hidden bg-amber-400 text-slate-950 px-4 py-1.5 text-xs font-extrabold border-b border-amber-500 flex flex-wrap items-center justify-center gap-3';
    const bar = document.getElementById('siteAnnouncementBar') || document.getElementById('globalStudioHeader');
    if (bar && bar.parentNode) {
      bar.parentNode.insertBefore(strip, bar);
    } else if (document.body) {
      document.body.insertBefore(strip, document.body.firstChild);
    }
    return strip;
  }

  function applyAnnouncement(cfg) {
    const ann = cfg.announcement;
    const bar = ensureAnnouncementBar();
    if (!ann.enabled || !ann.text) {
      bar.classList.add('hidden');
      bar.innerHTML = '';
      return;
    }
    const tones = {
      info: 'bg-indigo-600 text-white border-indigo-700',
      warning: 'bg-amber-400 text-slate-950 border-amber-500',
      success: 'bg-emerald-600 text-white border-emerald-700',
      urgent: 'bg-rose-600 text-white border-rose-700'
    };
    const cls = tones[ann.tone] || tones.info;
    bar.className = `px-4 py-2 text-xs font-bold border-b flex flex-wrap items-center justify-center gap-2 text-center ${cls}`;
    const safeUrl = sanitizeSafeUrl(ann.linkUrl);
    const linkHtml = safeUrl
      ? `<a href="${esc(safeUrl)}" ${safeUrl.startsWith('http') ? 'target="_blank" rel="noopener noreferrer"' : ''} class="px-2.5 py-0.5 rounded-lg bg-black/20 hover:bg-black/30 underline underline-offset-2 font-extrabold">${esc(ann.linkText || 'Xem chi tiết →')}</a>`
      : '';
    bar.innerHTML = `<span>📢 ${esc(ann.text)}</span>${linkHtml}`;
  }

  function applyAppearance(cfg) {
    const ap = cfg.appearance;
    if (document.documentElement) {
      document.documentElement.setAttribute('data-accent', ap.accentColor || 'indigo');
    }
    if (ap.defaultTheme === 'dark' || ap.defaultTheme === 'light') {
      const hasUserTheme = Boolean(localStorage.getItem('omr_theme'));
      if (ap.forceTheme || (!hasUserTheme && !state.defaultAppliedThisLoad)) {
        state.defaultAppliedThisLoad = true;
        if (window.StudyHub && typeof window.StudyHub.applyTheme === 'function') {
          window.StudyHub.applyTheme(ap.defaultTheme);
        } else if (document.documentElement) {
          document.documentElement.setAttribute('data-theme', ap.defaultTheme);
        }
      }
    }
  }

  function applyBranding(cfg) {
    const b = cfg.branding;
    const titleEl = document.getElementById('siteHeaderTitle');
    if (titleEl) { titleEl.textContent = b.siteTitle || DEFAULT_CONFIG.branding.siteTitle; titleEl.classList.toggle('hw', titleEl.textContent === 'Heliora'); }
    if (window.HelioraOfficialFooter) window.HelioraOfficialFooter.apply(cfg.officialFooter, false);

    const badgeEl = document.getElementById('siteHeaderBadge');
    if (badgeEl) {
      badgeEl.textContent = b.siteBadge || '';
      badgeEl.classList.toggle('admin-feature-hidden', !b.siteBadge);
    }

    const subEl = document.getElementById('siteHeaderSubtitle');
    if (subEl) {
      subEl.textContent = b.siteSubtitle || '';
      subEl.classList.toggle('admin-feature-hidden', !b.siteSubtitle);
    }

    const learnBrand = document.getElementById('learnHeaderBrandTitle');
    if (learnBrand) {
      learnBrand.textContent = `${b.siteTitle || 'Heliora'} • Cổng Học Tập Vật Lí`;
    }

    const footerEl = document.getElementById('siteCustomFooter');
    if (footerEl) {
      footerEl.textContent = b.footerText || '';
      footerEl.classList.toggle('admin-feature-hidden', !b.footerText);
    }
  }

  function applyLobbyBranding() {
    const b = state.config.branding;
    if (b.heroOverrideTitle) {
      const titleEl = document.getElementById('lobbyBannerTitle');
      if (titleEl) titleEl.innerText = b.heroOverrideTitle;
    }
    if (b.heroOverrideDesc) {
      const descEl = document.getElementById('lobbyBannerDesc');
      if (descEl) descEl.innerText = b.heroOverrideDesc;
    }
  }

  function applyFeatureToggles(cfg) {
    const f = cfg.features;
    const subjMap = {
      math: 'subjectTabMath',
      physics: 'subjectTabPhysics',
      chemistry: 'subjectTabChemistry',
      biology: 'subjectTabBiology',
      english: 'subjectTabEnglish',
      literature: 'subjectTabLiterature'
    };
    Object.keys(subjMap).forEach(k => setToggleClass([subjMap[k]], f.subjects[k] !== false));

    // Only redirect away if currently selected subject was explicitly disabled in SiteAdmin
    const activeBodySubj = document.body && document.body.getAttribute('data-subject');
    const isInExam = document.body && document.body.classList.contains('in-exam');
    if (!isInExam && activeBodySubj && f.subjects[activeBodySubj] === false) {
      const candidates = [f.defaultSubject, 'physics', 'math', 'chemistry', 'biology', 'english', 'literature'];
      const firstValid = candidates.find(k => k && f.subjects[k] !== false) || 'math';
      if (firstValid !== activeBodySubj) {
        const tabEl = document.getElementById(subjMap[firstValid]);
        if (tabEl) tabEl.click();
      }
    }

    setToggleClass(['modeTabSolo'], f.modes.solo);
    setToggleClass(['modeTabProctor'], f.modes.proctor);
    setToggleClass(['modeTabJoin'], f.modes.join);
    setToggleClass(['modeTabLearnPhysics', 'headerPhysicsLearnLink'], f.modes.learnPhysics);

    setToggleClass(['casioLobbyBtn', 'sidebarCasioBtn', 'casioHeaderBtn'], f.tools.casio);
    setToggleClass(['geoLobbyBtn', 'sidebarGeoBtn', 'geoHeaderBtn'], f.tools.geo);
    setToggleClass(['noteLobbyBtn', 'sidebarNoteBtn', 'noteHeaderBtn'], f.tools.note);
    setToggleClass(['lobbyQuickSprintBtn', 'sidebarQuickSprintBtn'], f.tools.quickSprint);
    setToggleClass(['lobbyHandbookBtn', 'sidebarHandbookBtn'], f.tools.handbook);
    setToggleClass(['lobbyNotebookBtn', 'lobbyReviewCardBtn'], f.tools.reviewNotebook);

    setToggleClass(['sidebarToolsCard'], f.tools.casio || f.tools.geo || f.tools.note);
    setToggleClass(['sidebarStudyFeaturesCard'], f.tools.quickSprint || f.tools.handbook);

    if (window.OMR_APP && typeof window.OMR_APP.refreshLobbySiteConfig === 'function') {
      window.OMR_APP.refreshLobbySiteConfig();
    }
    if (window.CloudAuth && typeof window.CloudAuth.refreshMemberGateBadges === 'function') {
      window.CloudAuth.refreshMemberGateBadges();
    }
    if (window.StudyHub && typeof window.StudyHub.refreshLobbySnapshot === 'function') {
      window.StudyHub.refreshLobbySnapshot();
    }
    if (window.TeacherStudio && typeof window.TeacherStudio.syncFromSiteDirectory === 'function') {
      window.TeacherStudio.syncFromSiteDirectory();
    }
    try {
      window.dispatchEvent(new CustomEvent('edustudio:site-config-updated', { detail: { config: state.config } }));
    } catch (e) {}
  }

  function getCurrentUser() {
    return (window.CloudAuth && typeof window.CloudAuth.getUser === 'function')
      ? window.CloudAuth.getUser()
      : null;
  }

  function getMyOverride(userOpt) {
    const user = userOpt !== undefined ? userOpt : getCurrentUser();
    if (!user || isAdmin()) return null;
    const map = (state.config.adminControl && state.config.adminControl.userOverrides) || {};
    const byId = user.id ? map[user.id] : null;
    const byEmail = user.email ? map[String(user.email).toLowerCase()] : null;
    return byId || byEmail || null;
  }

  function isUserBlocked() {
    if (isAdmin()) return false;
    const ov = getMyOverride();
    return Boolean(ov && ov.banned);
  }

  function shouldGateGuest(gateKey) {
    const loggedIn = Boolean(window.CloudAuth && typeof window.CloudAuth.isLoggedIn === 'function' && window.CloudAuth.isLoggedIn());
    if (loggedIn) return false;
    const mo = (state.config.features && state.config.features.memberOnly) || {};
    if (mo.lockAllGuests) return true;
    return Boolean(gateKey && mo[gateKey]);
  }

  function isUserFeatureRestricted(gateKey) {
    if (isAdmin()) return false;
    const ov = getMyOverride();
    if (!ov) return false;
    if (ov.banned) return true;
    if (ov.blockExams && (gateKey === 'exams' || gateKey === 'specialExams')) return true;
    if (ov.blockProctor && gateKey === 'proctorRooms') return true;
    return false;
  }

  function appendAuditLog(entry) {
    const target = state.draft || state.config;
    if (!target.adminControl) target.adminControl = clone(DEFAULT_CONFIG.adminControl);
    const stamp = new Date().toLocaleTimeString('vi-VN');
    target.adminControl.auditLogs = [`[${stamp}] ${entry}`]
      .concat(Array.isArray(target.adminControl.auditLogs) ? target.adminControl.auditLogs : [])
      .slice(0, 30);
  }

  function ensureOverlayById(id, zClass) {
    let el = document.getElementById(id);
    if (el) return el;
    el = document.createElement('div');
    el.id = id;
    el.className = `fixed inset-0 ${zClass} bg-slate-950/90 backdrop-blur-md hidden items-center justify-center p-4`;
    document.body.appendChild(el);
    return el;
  }

  function applyUserBanOverlay() {
    const ovEl = ensureOverlayById('siteUserBanOverlay', 'z-[92]');
    const ov = getMyOverride();
    if (!ov || !ov.banned || isAdmin()) {
      ovEl.classList.add('hidden');
      ovEl.classList.remove('flex');
      return;
    }
    ovEl.classList.remove('hidden');
    ovEl.classList.add('flex');
    ovEl.innerHTML = `
      <div class="bg-white rounded-3xl max-w-md w-full p-6 text-center shadow-2xl border-2 border-rose-500 space-y-4">
        <div class="w-16 h-16 mx-auto rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center text-3xl"></div>
        <h2 class="text-lg font-black text-rose-700">TÀI KHOẢN ĐÃ BỊ TẠM KHÓA</h2>
        <p class="text-xs sm:text-sm text-slate-700 leading-relaxed bg-rose-50 p-3 rounded-xl border border-rose-200">
          ${esc(ov.banReason || 'Quản trị viên đã tạm khóa quyền truy cập của tài khoản này.')}
        </p>
        <div class="flex flex-wrap justify-center gap-2 pt-1">
          <button type="button" onclick="window.CloudAuth && window.CloudAuth.logout()"
                  class="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs cursor-pointer">
            Đăng xuất về chế độ Khách
          </button>
        </div>
      </div>
    `;
  }

  function applyGuestWallOverlay(cfg) {
    const wall = ensureOverlayById('siteGuestWallOverlay', 'z-[64]');
    const loggedIn = Boolean(window.CloudAuth && typeof window.CloudAuth.isLoggedIn === 'function' && window.CloudAuth.isLoggedIn());
    const lockGuests = Boolean(cfg.features && cfg.features.memberOnly && cfg.features.memberOnly.lockAllGuests);
    const maintOpen = Boolean(cfg.maintenance && cfg.maintenance.enabled && !isAdmin());
    if (!lockGuests || loggedIn || isAdmin() || maintOpen) {
      wall.classList.add('hidden');
      wall.classList.remove('flex');
      return;
    }
    wall.classList.remove('hidden');
    wall.classList.add('flex');
    wall.innerHTML = `
      <div class="bg-white rounded-3xl max-w-md w-full p-6 sm:p-7 text-center shadow-2xl border border-indigo-200 space-y-4">
        <div class="w-16 h-16 mx-auto rounded-2xl bg-indigo-100 text-indigo-700 flex items-center justify-center text-3xl"></div>
        <h2 class="text-lg font-black text-slate-900">CHỈ DÀNH CHO THÀNH VIÊN</h2>
        <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
          Quản trị viên đã bật chế độ <b>bắt buộc đăng nhập tài khoản</b> mới được truy cập hệ thống thi &amp; học tập.
        </p>
        <div class="flex flex-wrap items-center justify-center gap-2.5 pt-2">
          <button type="button" onclick="window.CloudAuth && window.CloudAuth.openModal('login')"
                  class="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs shadow-md cursor-pointer">
            Đăng nhập ngay
          </button>
          <button type="button" onclick="window.CloudAuth && window.CloudAuth.openModal('register')"
                  class="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs cursor-pointer">
            Đăng ký tài khoản
          </button>
        </div>
      </div>
    `;
  }

  function applyRemoteForceLogout() {
    if (isAdmin()) return;
    const user = getCurrentUser();
    const ov = getMyOverride(user);
    if (!user || !ov || !ov.forceLogoutAt) return;
    const ackKey = `edustudio_ack_logout_${user.id}`;
    const lastAck = Number(localStorage.getItem(ackKey) || '0');
    if (ov.forceLogoutAt > lastAck) {
      try { localStorage.setItem(ackKey, String(ov.forceLogoutAt)); } catch (e) {}
      if (window.CloudAuth && typeof window.CloudAuth.forceGuestLogout === 'function') {
        window.CloudAuth.forceGuestLogout('Quản trị viên đã thu hồi phiên đăng nhập từ xa.');
      }
    }
  }

  function applyBroadcastAndPrivateNotices(cfg) {
    const modal = ensureOverlayById('siteBroadcastModal', 'z-[90]');
    const user = getCurrentUser();
    const ov = getMyOverride(user);
    const priv = (ov && ov.privateNotice && ov.privateNotice.id && ov.privateNotice.message) ? ov.privateNotice : null;
    const glob = (cfg.adminControl && cfg.adminControl.globalBroadcast && cfg.adminControl.globalBroadcast.id && cfg.adminControl.globalBroadcast.message)
      ? cfg.adminControl.globalBroadcast
      : null;

    let chosen = null;
    let storeKey = '';
    if (priv) {
      storeKey = `edustudio_ack_priv_${user ? user.id : 'g'}_${priv.id}`;
      if (!localStorage.getItem(storeKey)) chosen = { ...priv, isPrivate: true, tone: 'urgent' };
    }
    if (!chosen && glob && !isAdmin()) {
      storeKey = `edustudio_ack_glob_${glob.id}`;
      if (!localStorage.getItem(storeKey)) chosen = { ...glob, isPrivate: false };
    }
    if (!chosen) {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
      return;
    }
    const toneStyle = {
      urgent: 'from-rose-600 to-red-700',
      warning: 'from-amber-500 to-orange-600',
      success: 'from-emerald-600 to-teal-600',
      info: 'from-indigo-600 to-blue-700'
    }[chosen.tone || 'info'] || 'from-indigo-600 to-blue-700';

    modal.classList.remove('hidden');
    modal.classList.add('flex');
    modal.innerHTML = `
      <div class="bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl border border-slate-200">
        <div class="px-5 py-4 bg-gradient-to-r ${toneStyle} text-white flex items-center gap-2.5">
          <span class="text-xl">${chosen.isPrivate ? '💌' : '📢'}</span>
          <div class="font-black text-sm">${esc(chosen.title || (chosen.isPrivate ? 'Thông báo riêng từ Admin' : 'Thông báo toàn hệ thống'))}</div>
        </div>
        <div class="p-5 space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
          <div>${esc(chosen.message)}</div>
          <div class="flex justify-end">
            <button type="button" id="ackBroadcastBtn"
                    class="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs cursor-pointer">
              Đã hiểu ✓
            </button>
          </div>
        </div>
      </div>
    `;
    const ackBtn = document.getElementById('ackBroadcastBtn');
    if (ackBtn) {
      ackBtn.onclick = () => {
        try { localStorage.setItem(storeKey, '1'); } catch (e) {}
        modal.classList.add('hidden');
        modal.classList.remove('flex');
        applyBroadcastAndPrivateNotices(state.config);
      };
    }
  }

  function applyExamRules(cfg) {
    const er = cfg.examRules;
    window.OMR_ANTICHEAT_ENABLED = Boolean(er.anticheatEnabled);
    if (!window.OMR_ANTICHEAT_ENABLED && document.body) {
      document.body.classList.remove('anti-cheat-on');
    } else if (window.OMR_ANTICHEAT_ENABLED && document.body && document.body.classList.contains('in-exam')) {
      document.body.classList.add('anti-cheat-on');
    }
    const instantChk = document.getElementById('lobbyInstantModeChk');
    if (instantChk) {
      if (er.lockInstantModeForUsers && !isAdmin()) {
        instantChk.checked = false;
        instantChk.disabled = true;
      } else {
        instantChk.disabled = false;
        if (er.instantFeedbackDefault && !instantChk.__adminDefaulted) {
          instantChk.__adminDefaulted = true;
          if (!instantChk.checked) {
            instantChk.checked = true;
            try { instantChk.dispatchEvent(new Event('change')); } catch (e) {}
          }
        }
      }
    }
  }

  function applyMaintenance(cfg) {
    const m = cfg.maintenance;
    const ov = ensureMaintenanceOverlay();
    const strip = ensureAdminMaintenanceStrip();

    if (!m.enabled) {
      ov.classList.add('hidden');
      ov.classList.remove('flex');
      strip.classList.add('hidden');
      return;
    }

    if (isAdmin()) {
      ov.classList.add('hidden');
      ov.classList.remove('flex');
      strip.classList.remove('hidden');
      strip.innerHTML = `
        <span>Chế độ Bảo trì đang BẬT (Khách &amp; Học sinh tạm thời không thể truy cập)</span>
        <button type="button" onclick="window.SiteAdmin && window.SiteAdmin.openModal('design')" class="px-2.5 py-0.5 rounded-lg bg-slate-900 text-white font-bold cursor-pointer hover:bg-slate-800">
          Tắt trong Admin
        </button>
      `;
    } else {
      strip.classList.add('hidden');
      ov.classList.remove('hidden');
      ov.classList.add('flex');
      ov.innerHTML = `
        <div class="bg-white rounded-3xl max-w-md w-full p-6 sm:p-7 text-center shadow-2xl border border-slate-200 space-y-4">
          <div class="w-14 h-14 mx-auto rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center text-3xl shadow-xs">
            
          </div>
          <h2 class="text-lg font-black text-slate-900">HỆ THỐNG ĐANG BẢO TRÌ</h2>
          <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">${esc(m.message)}</p>
          <div class="pt-2 flex flex-wrap items-center justify-center gap-2">
            <button type="button" onclick="window.location.reload()" class="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs cursor-pointer transition">
              ↻ Tải lại trang
            </button>
            <button type="button" onclick="window.CloudAuth && window.CloudAuth.openModal('login')" class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs cursor-pointer transition">
              Đăng nhập Quản trị viên
            </button>
          </div>
        </div>
      `;
    }
  }

  function syncSettingsModalAdminShortcut() {
    const modal = document.getElementById('appSettingsModal');
    if (!modal) return;
    const card = modal.querySelector('.ed-card');
    if (!card) return;
    let row = document.getElementById('settingsAdminRow');
    if (!isAdmin()) {
      if (row) row.classList.add('hidden');
      return;
    }
    if (!row) {
      row = document.createElement('div');
      row.id = 'settingsAdminRow';
      row.className = 'p-3.5 rounded-2xl bg-gradient-to-r from-violet-50 to-indigo-50 border border-violet-200 flex items-center justify-between gap-3 text-xs';
      row.innerHTML = `
        <div>
          <div class="font-extrabold text-violet-950">Quản trị Website (Admin)</div>
          <div class="text-[11px] text-violet-700">Tùy chỉnh giao diện, thông báo, tính năng &amp; phân quyền</div>
        </div>
        <button type="button" onclick="const m=document.getElementById('appSettingsModal');if(m){m.classList.add('hidden');m.classList.remove('flex');} window.SiteAdmin && window.SiteAdmin.openModal();"
                class="px-3 py-1.5 rounded-xl bg-violet-700 hover:bg-violet-800 text-white font-bold text-xs cursor-pointer transition shrink-0">
          Mở Admin
        </button>
      `;
      const resetRow = card.lastElementChild;
      if (resetRow) card.insertBefore(row, resetRow);
      else card.appendChild(row);
    }
    row.classList.remove('hidden');
  }

  function applySiteSettings() {
    const cfg = state.config;
    applyBranding(cfg);
    applyAnnouncement(cfg);
    applyAppearance(cfg);
    applyFeatureToggles(cfg);
    applyExamRules(cfg);
    applyLobbyBranding();
    applyMaintenance(cfg);
    applyUserBanOverlay();
    applyGuestWallOverlay(cfg);
    applyRemoteForceLogout();
    applyBroadcastAndPrivateNotices(cfg);
    syncSettingsModalAdminShortcut();
    if (window.CloudAuth && typeof window.CloudAuth.refreshMemberGateBadges === 'function') {
      window.CloudAuth.refreshMemberGateBadges();
    }
    try {
      window.dispatchEvent(new CustomEvent('edustudio:site-settings-updated', { detail: { config: clone(cfg) } }));
    } catch (e) {}
  }

  // =========================================================================
  // SERVER SYNC (public.site_settings + Admin student_profiles)
  // =========================================================================
  let lastCloudJson = null;

  // Khách và học sinh chỉ nhận cấu hình công khai và phần của chính mình (hàm site_config trên máy chủ).
  // Quản trị viên, hoặc máy chủ chưa có hàm đó, thì đọc thẳng bảng như trước.
  async function readServerConfig(client) {
    const readTable = async () => {
      const r = await client.from('site_settings').select('config,updated_at').eq('id', 'global').maybeSingle();
      return { data: r.data, error: r.error, partial: false };
    };
    if (isAdmin()) return readTable();
    let codes = [];
    try { codes = (JSON.parse(localStorage.getItem('edustudio_joined_classes') || '[]') || []).map(c => c && c.code).filter(Boolean); } catch (e) {}
    const r = await client.rpc('site_config', { p_codes: pendingClassCodes.concat(codes).slice(0, 40).map(String) });
    if (r.error) return r.error.code === 'PGRST202' || r.error.code === '42883' ? readTable() : { data: null, error: r.error };
    return { data: r.data ? { config: r.data, updated_at: '' } : null, error: null, partial: Boolean(r.data && r.data._partial) };
  }
  let pendingClassCodes = [];

  // Mọi lần lưu đều ghi đè CẢ cấu hình, nên phải chắc đang giữ bản đầy đủ. Thiếu thì tải lại và ghép phần riêng vào.
  async function withFullConfig(cfg) {
    if (!state.partial) return cfg;
    await loadFromCloud();
    if (state.partial) throw new Error('Chưa tải được cấu hình đầy đủ từ máy chủ nên chưa lưu, để tránh mất dữ liệu. Hãy tải lại trang rồi thử lại.');
    return fillPrivate(cfg);
  }
  function fillPrivate(cfg) {
    const out = clone(cfg), full = state.config;
    out.adminControl = Object.assign({}, out.adminControl, { userOverrides: Object.assign({}, full.adminControl.userOverrides, (out.adminControl || {}).userOverrides), auditLogs: clone(((out.adminControl || {}).auditLogs || []).concat(full.adminControl.auditLogs || []).slice(0, 30)) });
    out.classDirectory = Object.assign({}, full.classDirectory, out.classDirectory);
    return clone(out);
  }

  async function loadFromCloud() {
    const client = getClient();
    if (!client) return false;
    try {
      const admin = isAdmin();
      const { data, error, partial } = await readServerConfig(client);
      if (admin !== isAdmin()) return loadFromCloud(); // vừa đăng nhập hoặc đăng xuất giữa chừng

      if (error) {
        console.warn('[SiteAdmin] loadFromCloud warning:', error.message || error);
        return false;
      }
      if (data && data.config) {
        const merged = deepMergeConfig(data.config);
        const nextJson = JSON.stringify(merged);
        const changed = nextJson !== lastCloudJson;
        const wasPartial = state.partial;
        state.config = merged;
        state.partial = partial;
        if (wasPartial && !partial && state.draft) state.draft = fillPrivate(state.draft);
        lastCloudJson = nextJson;
        writeCachedConfig(merged);
        state.lastServerSync = data.updated_at || new Date().toISOString();
        if (changed) {
          applySiteSettings();
        }
      }
      return true;
    } catch (e) {
      console.warn('[SiteAdmin] loadFromCloud error:', e);
      return false;
    }
  }

  async function saveToCloud(nextCfg) {
    if (!isAdmin()) {
      state.feedback = { type: 'error', text: 'Chỉ tài khoản có quyền Admin mới được lưu cài đặt hệ thống.' };
      renderAdminModalBody();
      return false;
    }
    const client = getClient();
    if (!client) {
      state.feedback = { type: 'error', text: 'Chưa kết nối được máy chủ đám mây.' };
      renderAdminModalBody();
      return false;
    }

    collectCurrentTabInputsIntoDraft();
    const ftBad = footerProblem((nextCfg || state.draft || {}).officialFooter);
    if (ftBad) {
      state.feedback = { type: 'error', text: ftBad };
      renderAdminModalBody();
      return false;
    }
    let cleaned;
    try {
      cleaned = deepMergeConfig(await withFullConfig(nextCfg || state.draft || state.config));
    } catch (e) {
      state.feedback = { type: 'error', text: e.message };
      renderAdminModalBody();
      return false;
    }
    state.saving = true;
    state.feedback = { type: 'info', text: 'Đang lưu cấu hình lên máy chủ và áp dụng toàn trang...' };
    renderAdminModalBody();

    try {
      const user = window.CloudAuth.getUser();
      const nowIso = new Date().toISOString();
      const { error } = await client
        .from('site_settings')
        .upsert({
          id: 'global',
          config: cleaned,
          updated_at: nowIso,
          updated_by: user ? user.id : null
        }, { onConflict: 'id' });

      if (error) throw error;

      state.config = cleaned;
      state.draft = clone(cleaned);
      state.lastServerSync = nowIso;
      writeCachedConfig(cleaned);
      try { localStorage.removeItem('hl_footer_at'); } catch (e) {} // trang khác hỏi lại chân trang mới ngay
      applySiteSettings();
      // Reset hero/banner titles nicely if overrides were cleared
      if (!cleaned.branding.heroOverrideTitle && !cleaned.branding.heroOverrideDesc && window.OMR_APP && typeof window.OMR_APP.refreshLobbySiteConfig === 'function') {
        window.OMR_APP.refreshLobbySiteConfig(true);
      }
      state.feedback = { type: 'success', text: `Đã lưu và cập nhật toàn bộ trang web lúc ${new Date().toLocaleTimeString('vi-VN')}!` };
      return true;
    } catch (err) {
      console.warn('[SiteAdmin] saveToCloud error:', err);
      const msg = (err && err.message) || 'Không thể lưu cấu hình lên máy chủ.';
      state.feedback = {
        type: 'error',
        text: msg.includes('does not exist') || String(err && err.code) === 'PGRST205'
          ? 'Bảng site_settings chưa được tạo trên máy chủ. Hãy chạy bản SQL cập nhật trong SQL Editor.'
          : `Lỗi lưu cài đặt: ${msg}`
      };
      return false;
    } finally {
      state.saving = false;
      renderAdminModalBody();
    }
  }

  async function loadUsers(force) {
    if (!isAdmin()) return;
    if (state.usersLoading) return;
    if (state.usersLoaded && !force) return;
    const client = getClient();
    if (!client) return;

    state.usersLoading = true;
    state.usersError = '';
    renderAdminModalBody();

    try {
      const { data, error } = await client
        .from('student_profiles')
        .select('id,email,full_name,class_name,role,exam_history,sprint_best,updated_at')
        .order('updated_at', { ascending: false });

      if (error) throw error;
      state.users = Array.isArray(data) ? data : [];
      state.usersLoaded = true;
    } catch (err) {
      state.usersError = (err && err.message) || 'Không tải được danh sách thành viên.';
    } finally {
      state.usersLoading = false;
      renderAdminModalBody();
    }
  }

  async function saveClassDirectoryQuiet(mutatorFn) {
    if (!isAdmin()) return false;
    const client = getClient();
    if (!client) return false;
    try {
      const nextCfg = clone(await withFullConfig(state.config));
      if (!nextCfg.classDirectory || typeof nextCfg.classDirectory !== 'object') {
        nextCfg.classDirectory = {};
      }
      if (typeof mutatorFn === 'function') mutatorFn(nextCfg.classDirectory);
      const cleaned = deepMergeConfig(nextCfg);
      const user = window.CloudAuth.getUser();
      const nowIso = new Date().toISOString();
      const { error } = await client
        .from('site_settings')
        .upsert({
          id: 'global',
          config: cleaned,
          updated_at: nowIso,
          updated_by: user ? user.id : null
        }, { onConflict: 'id' });
      if (error) throw error;
      state.config = cleaned;
      if (state.draft) state.draft.classDirectory = clone(cleaned.classDirectory);
      state.lastServerSync = nowIso;
      writeCachedConfig(cleaned);
      try { localStorage.removeItem('hl_footer_at'); } catch (e) {} // trang khác hỏi lại chân trang mới ngay
      applySiteSettings();
      return true;
    } catch (err) {
      console.warn('[SiteAdmin] saveClassDirectoryQuiet warning:', (err && err.message) || err);
      return false;
    }
  }

  async function fetchRegisteredAccounts(force) {
    if (!isAdmin()) return [];
    if (state.usersLoaded && !force && Array.isArray(state.users) && state.users.length > 0) {
      return clone(state.users);
    }
    const client = getClient();
    if (!client) return clone(state.users || []);
    try {
      const { data, error } = await client
        .from('student_profiles')
        .select('id,email,full_name,class_name,role,exam_history,vl10_data,sprint_best,updated_at')
        .order('updated_at', { ascending: false });
      if (error) throw error;
      if (Array.isArray(data)) {
        state.users = data;
        state.usersLoaded = true;
      }
    } catch (e) {}
    return clone(state.users || []);
  }

  // Đổi vai trò trực tiếp qua bảng đã bị gỡ bỏ (bảo mật). Mọi thay đổi quyền đi qua RPC phía máy chủ.
  async function updateMemberRole() {
    state.feedback = { type: 'error', text: 'Không hỗ trợ đổi vai trò trực tiếp. Hãy duyệt đơn xin làm giáo viên hoặc dùng "Thu hồi quyền GV".' };
    renderAdminModalBody();
    return false;
  }

  // ---------------- ĐƠN XIN LÀM GIÁO VIÊN (Admin) ----------------
  // Chữ ký RPC đã xác minh với máy chủ (PostgREST, 2026-12-03):
  //   approve_teacher_application(p_application_id) · reject_teacher_application(p_application_id) · admin_revoke_teacher(p_user_id)
  const RPC = {
    approve: 'approve_teacher_application',
    reject: 'reject_teacher_application',
    revoke: 'admin_revoke_teacher'
  };

  function rpcErrorText(err) {
    const code = err && err.code ? String(err.code) : '';
    if (code === 'PGRST202') return 'Máy chủ chưa có hàm RPC tương ứng (hoặc sai tham số). Kiểm tra lại SQL trên Supabase.';
    if (code === '42501') return 'Máy chủ từ chối: tài khoản không có quyền Admin.';
    return (err && err.message) || 'Lỗi không xác định.';
  }

  async function loadTeacherApplications(force) {
    if (!isAdmin()) return;
    if (state.appsLoading) return;
    if (state.appsLoaded && !force) return;
    const client = getClient();
    if (!client) return;
    state.appsLoading = true;
    state.appsError = '';
    renderAdminModalBody();
    try {
      const { data, error } = await client
        .from('teacher_applications')
        .select('id,user_id,message,status,created_at,reviewed_at,reviewed_by')
        .order('created_at', { ascending: false })
        .limit(300);
      if (error) throw error;
      state.apps = Array.isArray(data) ? data : [];
      const ids = Array.from(new Set(state.apps.map(a => a.user_id).concat(state.apps.map(a => a.reviewed_by)).filter(Boolean)));
      const profiles = {};
      (state.users || []).forEach(u => { profiles[u.id] = u; });
      const missing = ids.filter(id => !profiles[id]);
      if (missing.length) {
        const { data: pr, error: pErr } = await client
          .from('student_profiles')
          .select('id,email,full_name,class_name,role')
          .in('id', missing.slice(0, 300));
        if (!pErr && Array.isArray(pr)) pr.forEach(u => { profiles[u.id] = u; });
      }
      state.appsProfiles = profiles;
      state.appsLoaded = true;
    } catch (err) {
      const code = err && err.code ? String(err.code) : '';
      state.appsError = (code === 'PGRST205' || code === '42P01')
        ? 'Chưa có bảng teacher_applications trên máy chủ.'
        : 'Không tải được danh sách đơn: ' + ((err && err.message) || err);
    } finally {
      state.appsLoading = false;
      renderAdminModalBody();
      updateAdminPendingBadge();
    }
  }

  async function runRoleRpc(kind, id, label) {
    if (!isAdmin() || state.busyAction) return false;
    const client = getClient();
    if (!client) return false;
    state.busyAction = kind + ':' + id;
    state.feedback = { type: 'info', text: 'Đang gửi yêu cầu tới máy chủ...' };
    renderAdminModalBody();
    let ok = false;
    try {
      const args = kind === 'revoke' ? { p_user_id: id } : { p_application_id: id };
      const { error } = await client.rpc(RPC[kind], args);
      if (error) throw error;
      ok = true;
      state.feedback = { type: 'success', text: label + ' — máy chủ đã xác nhận.' };
    } catch (err) {
      state.feedback = { type: 'error', text: 'Thất bại: ' + rpcErrorText(err) };
    } finally {
      state.busyAction = '';
    }
    // Tải lại dữ liệu thật từ máy chủ sau mỗi thao tác (thành công hay thất bại).
    state.appsLoaded = false;
    state.usersLoaded = false;
    await loadUsers(true);
    await loadTeacherApplications(true);
    return ok;
  }

  function approveTeacherApplication(appId) {
    if (!confirm('Duyệt đơn này? Người gửi sẽ được cấp quyền Giáo viên.')) return;
    return runRoleRpc('approve', appId, 'Đã duyệt đơn');
  }
  function rejectTeacherApplication(appId) {
    if (!confirm('Từ chối đơn này?')) return;
    return runRoleRpc('reject', appId, 'Đã từ chối đơn');
  }
  function revokeTeacher(userId, name) {
    if (!confirm('Thu hồi quyền Giáo viên của "' + (name || 'thành viên này') + '"? Tài khoản sẽ trở về Học sinh.')) return;
    return runRoleRpc('revoke', userId, 'Đã thu hồi quyền Giáo viên');
  }
  function setAppsView(v) {
    state.appsView = v === 'history' ? 'history' : 'pending';
    renderAdminModalBody();
  }

  function fmtVnTime(iso) {
    if (!iso) return '--';
    try { return new Date(iso).toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit', year: 'numeric' }); } catch (e) { return '--'; }
  }

  function renderTeacherAppsSection() {
    const apps = state.apps || [];
    const pending = apps.filter(a => a.status === 'pending');
    const history = apps.filter(a => a.status !== 'pending');
    const list = state.appsView === 'history' ? history : pending;
    const P = state.appsProfiles || {};
    const statusChip = st => st === 'approved'
      ? '<span class="adm-chip adm-chip--ok">Đã duyệt</span>'
      : (st === 'rejected' ? '<span class="adm-chip adm-chip--bad">Đã từ chối</span>' : '<span class="adm-chip adm-chip--wait">Chờ duyệt</span>');
    let body;
    if (state.appsLoading && !state.appsLoaded) {
      body = '<div class="adm-skel" aria-busy="true"><span></span><span></span><span></span></div>';
    } else if (state.appsError) {
      body = `<div class="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 font-semibold" role="alert">${esc(state.appsError)}</div>`;
    } else if (!list.length) {
      body = `<div class="adm-empty">${state.appsView === 'history' ? 'Chưa có đơn nào được xử lý.' : 'Không có đơn nào đang chờ duyệt.'}</div>`;
    } else {
      body = '<ul class="adm-app-list">' + list.map(a => {
        const u = P[a.user_id] || {};
        const rv = a.reviewed_by ? (P[a.reviewed_by] || {}) : null;
        const busy = state.busyAction && (state.busyAction === 'approve:' + a.id || state.busyAction === 'reject:' + a.id);
        const dis = state.busyAction ? 'disabled' : '';
        return `
          <li class="adm-app">
            <div class="flex flex-wrap items-start justify-between gap-2">
              <div class="min-w-0">
                <div class="font-extrabold text-slate-900">${esc(u.full_name || 'Chưa đặt tên')} <span class="adm-chip">${esc(u.class_name || '--')}</span> ${statusChip(a.status)}</div>
                <div class="text-[11px] text-slate-500 truncate">${esc(u.email || a.user_id)} · gửi <span class="font-mono">${esc(fmtVnTime(a.created_at))}</span>${a.reviewed_at ? ` · xử lý <span class="font-mono">${esc(fmtVnTime(a.reviewed_at))}</span>${rv ? ' bởi ' + esc(rv.full_name || rv.email || '') : ''}` : ''}</div>
              </div>
              ${a.status === 'pending' ? `
                <div class="flex gap-1.5 shrink-0">
                  <button type="button" ${dis} onclick="window.SiteAdmin && window.SiteAdmin.approveTeacherApplication('${esc(a.id)}')" class="adm-btn adm-btn--ok">${busy && state.busyAction.startsWith('approve') ? 'Đang duyệt...' : 'Duyệt'}</button>
                  <button type="button" ${dis} onclick="window.SiteAdmin && window.SiteAdmin.rejectTeacherApplication('${esc(a.id)}')" class="adm-btn adm-btn--bad">${busy && state.busyAction.startsWith('reject') ? 'Đang từ chối...' : 'Từ chối'}</button>
                </div>` : ''}
            </div>
            <blockquote class="adm-quote">${esc(a.message || '(không có lời nhắn)')}</blockquote>
          </li>`;
      }).join('') + '</ul>';
    }
    return `
      <section class="adm-apps" aria-labelledby="admAppsTitle">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h3 id="admAppsTitle" class="adm-apps__title">QUẢN LÝ ĐƠN XIN LÀM GIÁO VIÊN</h3>
          <div class="flex flex-wrap gap-1.5">
            <button type="button" onclick="window.SiteAdmin && window.SiteAdmin.setAppsView('pending')" class="adm-tab ${state.appsView === 'pending' ? 'is-on' : ''}" aria-pressed="${state.appsView === 'pending'}">Chờ duyệt <span class="font-mono">${pending.length}</span></button>
            <button type="button" onclick="window.SiteAdmin && window.SiteAdmin.setAppsView('history')" class="adm-tab ${state.appsView === 'history' ? 'is-on' : ''}" aria-pressed="${state.appsView === 'history'}">Lịch sử <span class="font-mono">${history.length}</span></button>
            <button type="button" ${state.appsLoading || state.busyAction ? 'disabled' : ''} onclick="window.SiteAdmin && window.SiteAdmin.loadTeacherApplications(true)" class="adm-tab">${state.appsLoading ? 'Đang tải...' : '↻ Làm mới'}</button>
          </div>
        </div>
        ${body}
      </section>`;
  }

  // =========================================================================
  // ADMIN MODAL UI (#adminStudioModal)
  // =========================================================================
  function ensureAdminModalDom() {
    let modal = document.getElementById('adminStudioModal');
    if (modal) return modal;
    modal = document.createElement('div');
    modal.id = 'adminStudioModal';
    modal.className = 'fixed inset-0 z-[85] bg-slate-950/80 backdrop-blur-sm hidden items-center justify-center p-3 sm:p-5';
    modal.onclick = (e) => {
      if (e.target === modal) closeModal();
    };
    modal.innerHTML = `
      <div class="ed-card bg-white rounded-3xl max-w-4xl w-full shadow-2xl border border-slate-200 flex flex-col max-h-[92vh] overflow-hidden">
        <div class="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-3 bg-gradient-to-r from-violet-950 via-indigo-900 to-slate-900 text-white shrink-0">
          <div class="flex items-center gap-3">
            <img src="images/brand/heliora-mark.svg" width="40" height="40" alt="">
            <div>
              <h3 class="text-base font-black tracking-tight">Heliora · Bảng quản trị</h3>
              <p class="text-[11px] text-indigo-200">Tùy chỉnh giao diện, tính năng, đề thi &amp; phân quyền thành viên toàn trang</p>
            </div>
          </div>
          <button type="button" onclick="window.SiteAdmin && window.SiteAdmin.closeModal()" class="p-1.5 rounded-full hover:bg-white/15 text-slate-300 hover:text-white transition cursor-pointer">
            ✕
          </button>
        </div>
        <div id="adminStudioModalBody" class="p-4 sm:p-5 overflow-y-auto flex-1"></div>
      </div>
    `;
    document.body.appendChild(modal);
    return modal;
  }

  const ADMIN_TABS = ['apps', 'content', 'design', 'features', 'powers', 'users', 'system'];
  function pendingAppsCount() {
    return (state.apps || []).filter(a => a.status === 'pending').length;
  }
  // Chấm đỏ số đơn chờ trên nút Admin ở thanh trên cùng.
  function updateAdminPendingBadge() {
    const btn = document.getElementById('headerAdminBtn');
    if (!btn) return;
    let b = btn.querySelector('.adm-badge');
    const n = isAdmin() && state.appsLoaded ? pendingAppsCount() : 0;
    if (!n) { if (b) b.remove(); return; }
    if (!b) { b = document.createElement('span'); b.className = 'adm-badge'; btn.style.position = 'relative'; btn.appendChild(b); }
    b.textContent = n > 99 ? '99+' : String(n);
    btn.setAttribute('aria-label', 'Admin – ' + n + ' đơn xin làm giáo viên đang chờ duyệt');
  }

  function openModal(tab) {
    if (!isAdmin()) {
      alert('Bạn cần đăng nhập bằng tài khoản Quản trị viên (Admin) để mở mục này.');
      return;
    }
    const modal = ensureAdminModalDom();
    state.draft = clone(state.config);
    state.feedback = null;
    if (tab && ADMIN_TABS.includes(tab)) {
      state.activeTab = tab;
    }
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    renderAdminModalBody();
    if (state.activeTab === 'users') loadUsers(false);
    if (state.activeTab === 'apps') { loadUsers(false); loadTeacherApplications(false); }
  }

  function closeModal() {
    const modal = document.getElementById('adminStudioModal');
    if (!modal) return;
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }

  function switchTab(tab) {
    if (!ADMIN_TABS.includes(tab)) return;
    collectCurrentTabInputsIntoDraft();
    state.activeTab = tab;
    state.feedback = null;
    renderAdminModalBody();
    if (tab === 'users') loadUsers(false);
    if (tab === 'apps') loadTeacherApplications(false);
  }

  function getExamCatalog() {
    const pools = [
      ['Toán', window.EXAM_DATA || []],
      ['Lý', window.PHYSICS_EXAM_DATA || []],
      ['Hóa', window.CHEMISTRY_EXAM_DATA || []],
      ['Sinh', window.BIOLOGY_EXAM_DATA || []],
      ['Anh', window.ENGLISH_EXAM_DATA || []],
      ['Văn', window.LITERATURE_EXAM_DATA || []]
    ];
    const items = [];
    const seen = new Set();
    pools.forEach(([label, list]) => {
      list.forEach(ex => {
        const code = String(ex && ex.code ? ex.code : '');
        if (!code || seen.has(code) || ex.isPrivate) return;
        seen.add(code);
        items.push({ code, label });
      });
    });
    return items;
  }

  function collectCurrentTabInputsIntoDraft() {
    const body = document.getElementById('adminStudioModalBody');
    if (!body || !state.draft) return;
    const val = (id) => {
      const el = document.getElementById(id);
      return el ? el.value : null;
    };
    const chk = (id) => {
      const el = document.getElementById(id);
      return el ? Boolean(el.checked) : null;
    };

    if (state.activeTab === 'design' && document.getElementById('admSiteTitle')) {
      const d = state.draft;
      d.branding.siteTitle = val('admSiteTitle');
      d.branding.siteBadge = val('admSiteBadge');
      d.branding.siteSubtitle = val('admSiteSubtitle');
      d.branding.heroOverrideTitle = val('admHeroTitle');
      d.branding.heroOverrideDesc = val('admHeroDesc');
      d.branding.footerText = val('admFooterText');
      d.announcement.enabled = chk('admAnnEnabled');
      d.announcement.tone = val('admAnnTone');
      d.announcement.text = val('admAnnText');
      d.announcement.linkText = val('admAnnLinkText');
      d.announcement.linkUrl = val('admAnnLinkUrl');
      d.appearance.defaultTheme = val('admDefaultTheme');
      d.appearance.forceTheme = chk('admForceTheme');
      d.appearance.accentColor = val('admAccentColor');
      d.maintenance.enabled = chk('admMaintEnabled');
      d.maintenance.message = val('admMaintMsg');
      if (document.getElementById('admFooterBox')) d.officialFooter = readFooterForm();
    } else if (state.activeTab === 'features' && document.getElementById('admSubjMath')) {
      const d = state.draft;
      d.features.subjects.math = chk('admSubjMath');
      d.features.subjects.physics = chk('admSubjPhysics');
      d.features.subjects.chemistry = document.getElementById('admSubjChemistry') ? chk('admSubjChemistry') : true;
      d.features.subjects.biology = document.getElementById('admSubjBiology') ? chk('admSubjBiology') : true;
      d.features.subjects.english = chk('admSubjEnglish');
      d.features.subjects.literature = chk('admSubjLiterature');
      d.features.defaultSubject = val('admDefaultSubject');
      d.features.modes.solo = chk('admModeSolo');
      d.features.modes.proctor = chk('admModeProctor');
      d.features.modes.join = chk('admModeJoin');
      d.features.modes.learnPhysics = chk('admModeLearn');
      d.features.tools.casio = chk('admToolCasio');
      d.features.tools.geo = chk('admToolGeo');
      d.features.tools.note = chk('admToolNote');
      d.features.tools.quickSprint = chk('admToolSprint');
      d.features.tools.handbook = chk('admToolHandbook');
      d.features.tools.reviewNotebook = chk('admToolNotebook');
      d.examRules.requireLoginForExam = chk('admRuleLogin');
      d.examRules.instantFeedbackDefault = chk('admRuleInstant');
      d.examRules.anticheatEnabled = chk('admRuleAnticheat');
      if (document.getElementById('admGateProctor')) {
        d.features.memberOnly = {
          proctorRooms: chk('admGateProctor'),
          advancedTools: chk('admGateAdvTools'),
          casioTool: chk('admGateCasio'),
          studyTools: chk('admGateStudy'),
          viewSolutionsAndExport: chk('admGateSolutions'),
          specialExams: chk('admGateSpecialExams'),
          physicsPortalLab: chk('admGatePhysicsLab'),
          lockAllGuests: chk('admGateLockAll')
        };
      }

      const hiddenBoxes = Array.from(body.querySelectorAll('input[data-adm-hide-code]'))
        .filter(el => el.checked)
        .map(el => el.getAttribute('data-adm-hide-code'));
      const extraRaw = String(val('admExtraHiddenCodes') || '')
        .split(/[\s,;]+/)
        .map(s => s.trim())
        .filter(Boolean);
      d.features.hiddenExamCodes = Array.from(new Set(hiddenBoxes.concat(extraRaw)));
    } else if (state.activeTab === 'powers' && document.getElementById('admPowerSpy')) {
      const d = state.draft;
      d.adminControl.spyModeEnabled = chk('admPowerSpy');
      d.adminControl.bypassPrivatePins = chk('admPowerBypassPin');
      d.adminControl.godModeAutoUnlock = chk('admPowerAutoUnlock');
      d.features.memberOnly.lockAllGuests = chk('admPowerLockAllGuests');
      d.examRules.lockInstantModeForUsers = chk('admPowerLockInstant');
      const sc = Number(val('admPowerTimeScale'));
      if (isFinite(sc) && sc >= 0.25 && sc <= 3) d.examRules.timeScale = sc;
    }
  }

  function renderAdminFeedback() {
    if (!state.feedback || !state.feedback.text) return '';
    const clsMap = {
      success: 'bg-emerald-50 border-emerald-200 text-emerald-800',
      error: 'bg-rose-50 border-rose-200 text-rose-800',
      info: 'bg-blue-50 border-blue-200 text-blue-800'
    };
    return `<div class="p-3 rounded-xl border text-xs font-bold mb-3 ${clsMap[state.feedback.type] || clsMap.info}">${esc(state.feedback.text)}</div>`;
  }

  function renderDesignTab(d) {
    const accents = [
      ['indigo', 'Indigo (Mặc định)'],
      ['blue', 'Xanh Dương'],
      ['emerald', 'Xanh Ngọc'],
      ['violet', 'Tím Hoàng gia'],
      ['rose', 'Đỏ Hoa hồng'],
      ['amber', 'Vàng Hổ phách']
    ];
    return `
      <div class="space-y-4 text-xs">
        <div class="p-4 rounded-2xl border border-slate-200 bg-slate-50/70 space-y-3">
          <div class="font-extrabold text-slate-800 uppercase text-[11px]">1. Thương hiệu &amp; Tiêu đề trang</div>
          <div class="grid grid-cols-1 sm:grid-cols-4 gap-2.5">
            <div class="sm:col-span-2">
              <label class="block font-semibold text-slate-600 mb-1">Tên trang web (Header):</label>
              <input id="admSiteTitle" type="text" value="${esc(d.branding.siteTitle)}" class="w-full px-3 py-2 rounded-xl border border-slate-300 font-semibold" />
            </div>
            <div>
              <label class="block font-semibold text-slate-600 mb-1">Huy hiệu nhỏ:</label>
              <input id="admSiteBadge" type="text" value="${esc(d.branding.siteBadge)}" placeholder="OMR" class="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono font-bold" />
            </div>
            <div>
              <label class="block font-semibold text-slate-600 mb-1">Màu chủ đạo:</label>
              <select id="admAccentColor" class="w-full px-3 py-2 rounded-xl border border-slate-300 font-semibold bg-white">
                ${accents.map(([k, lbl]) => `<option value="${k}" ${d.appearance.accentColor === k ? 'selected' : ''}>${lbl}</option>`).join('')}
              </select>
            </div>
          </div>
          <div>
            <label class="block font-semibold text-slate-600 mb-1">Dòng mô tả dưới tên trang:</label>
            <input id="admSiteSubtitle" type="text" value="${esc(d.branding.siteSubtitle)}" class="w-full px-3 py-2 rounded-xl border border-slate-300" />
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div>
              <label class="block font-semibold text-slate-600 mb-1">Ghi đè tiêu đề Hero (để trống = tự đổi theo môn):</label>
              <input id="admHeroTitle" type="text" value="${esc(d.branding.heroOverrideTitle)}" placeholder="Ví dụ: CỔNG THI THỬ LỚP 10A3" class="w-full px-3 py-2 rounded-xl border border-slate-300" />
            </div>
            <div>
              <label class="block font-semibold text-slate-600 mb-1">Chữ chân trang (Footer tùy chỉnh):</label>
              <input id="admFooterText" type="text" value="${esc(d.branding.footerText)}" placeholder="Ví dụ: © 2026 Lớp 10A3 • Hệ thống ôn luyện nội bộ" class="w-full px-3 py-2 rounded-xl border border-slate-300" />
            </div>
          </div>
          <div>
            <label class="block font-semibold text-slate-600 mb-1">Ghi đè mô tả Hero (để trống = mặc định theo môn):</label>
            <input id="admHeroDesc" type="text" value="${esc(d.branding.heroOverrideDesc)}" placeholder="Để trống nếu muốn giữ mô tả riêng của Toán / Lý / Anh / Văn" class="w-full px-3 py-2 rounded-xl border border-slate-300" />
          </div>
        </div>

        <div class="p-4 rounded-2xl border border-slate-200 bg-slate-50/70 space-y-3">
          <div class="flex items-center justify-between gap-2">
            <div class="font-extrabold text-slate-800 uppercase text-[11px]">2. Thanh thông báo toàn trang (Banner)</div>
            <label class="inline-flex items-center gap-2 font-bold text-indigo-700 cursor-pointer">
              <input id="admAnnEnabled" type="checkbox" ${d.announcement.enabled ? 'checked' : ''} class="w-4 h-4 rounded accent-indigo-600" />
              <span>Hiển thị Banner</span>
            </label>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-4 gap-2.5">
            <div>
              <label class="block font-semibold text-slate-600 mb-1">Kiểu màu:</label>
              <select id="admAnnTone" class="w-full px-3 py-2 rounded-xl border border-slate-300 font-semibold bg-white">
                <option value="info" ${d.announcement.tone === 'info' ? 'selected' : ''}>Thông báo (Xanh)</option>
                <option value="warning" ${d.announcement.tone === 'warning' ? 'selected' : ''}>Lưu ý (Vàng)</option>
                <option value="success" ${d.announcement.tone === 'success' ? 'selected' : ''}>Tin vui (Lục)</option>
                <option value="urgent" ${d.announcement.tone === 'urgent' ? 'selected' : ''}>Khẩn cấp (Đỏ)</option>
              </select>
            </div>
            <div class="sm:col-span-3">
              <label class="block font-semibold text-slate-600 mb-1">Nội dung thông báo:</label>
              <input id="admAnnText" type="text" value="${esc(d.announcement.text)}" placeholder="Ví dụ: Thứ 6 kiểm tra 45 phút Vật Lí — các bạn ôn đề 2001–2005 nhé!" class="w-full px-3 py-2 rounded-xl border border-slate-300" />
            </div>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div>
              <label class="block font-semibold text-slate-600 mb-1">Chữ nút link đính kèm (tùy chọn):</label>
              <input id="admAnnLinkText" type="text" value="${esc(d.announcement.linkText)}" placeholder="Ví dụ: Mở Cổng Học Tập →" class="w-full px-3 py-2 rounded-xl border border-slate-300" />
            </div>
            <div>
              <label class="block font-semibold text-slate-600 mb-1">Đường dẫn (https://... hoặc hoc-tap.html):</label>
              <input id="admAnnLinkUrl" type="text" value="${esc(d.announcement.linkUrl)}" placeholder="hoc-tap.html" class="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono" />
            </div>
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div class="p-4 rounded-2xl border border-slate-200 bg-slate-50/70 space-y-2.5">
            <div class="font-extrabold text-slate-800 uppercase text-[11px]">3. Chế độ Sáng / Tối mặc định</div>
            <select id="admDefaultTheme" class="w-full px-3 py-2 rounded-xl border border-slate-300 font-semibold bg-white">
              <option value="user" ${d.appearance.defaultTheme === 'user' ? 'selected' : ''}>Tùy học sinh chọn (Mặc định Sáng)</option>
              <option value="light" ${d.appearance.defaultTheme === 'light' ? 'selected' : ''}>Mặc định Chế độ Sáng (Light)</option>
              <option value="dark" ${d.appearance.defaultTheme === 'dark' ? 'selected' : ''}>Mặc định Chế độ Tối (Dark)</option>
            </select>
            <label class="flex items-center gap-2 text-slate-700 font-semibold cursor-pointer">
              <input id="admForceTheme" type="checkbox" ${d.appearance.forceTheme ? 'checked' : ''} class="w-4 h-4 rounded accent-indigo-600" />
              <span>Áp dụng đồng bộ cho cả người đã truy cập trước đó</span>
            </label>
          </div>

          <div class="p-4 rounded-2xl border border-amber-200 bg-amber-50/70 space-y-2.5">
            <div class="flex items-center justify-between gap-2">
              <div class="font-extrabold text-amber-950 uppercase text-[11px]">4. Chế độ Bảo trì (Khóa tạm trang)</div>
              <label class="inline-flex items-center gap-1.5 font-bold text-rose-700 cursor-pointer">
                <input id="admMaintEnabled" type="checkbox" ${d.maintenance.enabled ? 'checked' : ''} class="w-4 h-4 rounded accent-rose-600" />
                <span>Bật bảo trì</span>
              </label>
            </div>
            <textarea id="admMaintMsg" rows="2" class="w-full px-3 py-2 rounded-xl border border-amber-300 bg-white text-xs">${esc(d.maintenance.message)}</textarea>
          </div>
        </div>
        ${footerFormHtml(d)}
      </div>
    `;
  }

  // ---------- Chân trang & liên hệ (mục officialFooter; kiểm dữ liệu bằng HelioraBrand.clean) ----------
  const FOOTER_FIELDS = [
    ['description', 'Mô tả ngắn', 'An integrated learning universe.'], ['developer', 'Người phát triển', 'Tùng Lâm'],
    ['zalo', 'Số Zalo hiển thị', '0354293028'], ['zaloUrl', 'Liên kết Zalo', 'https://zalo.me/…'],
    ['phone', 'Số điện thoại hiển thị', '0354293028'], ['phoneUri', 'Liên kết gọi', 'tel:+84…'],
    ['facebookUrl', 'Liên kết Facebook (để trống = ẩn)', 'https://www.facebook.com/…'], ['facebookName', 'Tên hiện cạnh Facebook', 'Trần Tùng Lâm'], ['email', 'Email hỗ trợ (để trống = ẩn)', ''],
    ['copyright', 'Dòng bản quyền (năm tự cập nhật)', 'Heliora. All rights reserved.'], ['version', 'Phiên bản (để trống = ẩn)', ''],
    ['historyUrl', 'Trang lịch sử cập nhật (để trống = ẩn)', 'cap-nhat.html']
  ];
  function footerFormHtml(d) {
    const B = window.HelioraBrand;
    if (!B) return '';
    const c = Object.assign({}, B.DEFAULTS, d.officialFooter || {}), show = Object.assign({}, B.DEFAULTS.show, c.show || {});
    const box = (id, on, label) => `<label class="inline-flex items-center gap-2 py-2 font-semibold text-slate-700 cursor-pointer"><input id="${id}" type="checkbox" ${on ? 'checked' : ''} class="w-4 h-4 rounded accent-indigo-600" /><span>${label}</span></label>`;
    return `
        <div id="admFooterBox" class="p-4 rounded-2xl border border-slate-200 bg-slate-50/70 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="font-extrabold text-slate-800 uppercase text-[11px]">5. Chân trang và liên hệ</div>
            ${box('admFt_enabled', c.enabled !== false, 'Hiện chân trang')}
          </div>
          <p class="text-slate-600">Mọi thông tin ở mục này đều công khai với người xem web.</p>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            ${FOOTER_FIELDS.map(([k, label, ph]) => `<div><label for="admFt_${k}" class="block font-semibold text-slate-600 mb-1">${label}</label><input id="admFt_${k}" type="text" value="${esc(c[k] || '')}" placeholder="${esc(ph)}" autocomplete="off" class="w-full px-3 py-2 rounded-xl border border-slate-300" /></div>`).join('')}
          </div>
          <div class="flex flex-wrap" style="column-gap:22px">${[['zalo', 'Hiện Zalo'], ['phone', 'Hiện điện thoại'], ['facebook', 'Hiện Facebook'], ['email', 'Hiện email']].map(([k, l]) => box('admFt_show_' + k, show[k] !== false, l)).join('')}</div>
        </div>`;
  }
  function readFooterForm() {
    const on = (id) => document.getElementById(id).checked, o = { enabled: on('admFt_enabled'), show: {} };
    FOOTER_FIELDS.forEach(([k]) => { o[k] = document.getElementById('admFt_' + k).value.trim(); });
    ['zalo', 'phone', 'facebook', 'email'].forEach((k) => { o.show[k] = on('admFt_show_' + k); });
    return o;
  }
  // Ô có chữ nhưng không hợp lệ thì báo rõ, không lặng lẽ xoá
  function footerProblem(o) {
    if (!o || !window.HelioraBrand) return '';
    const c = window.HelioraBrand.clean(o), bad = FOOTER_FIELDS.filter(([k]) => o[k] && !c[k]).map((x) => x[1].replace(/ \(.*/, ''));
    return bad.length ? 'Chưa lưu: ' + bad.join(', ') + ' chưa đúng định dạng.' : '';
  }

  function renderFeaturesTab(d) {
    const catalog = getExamCatalog();
    const knownSet = new Set(catalog.map(c => c.code));
    const hiddenSet = new Set(d.features.hiddenExamCodes || []);
    const extraCodes = (d.features.hiddenExamCodes || []).filter(c => !knownSet.has(c));

    const toggleBox = (id, checked, label) => `
      <label class="flex items-center gap-2 p-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 cursor-pointer select-none">
        <input id="${id}" type="checkbox" ${checked ? 'checked' : ''} class="w-4 h-4 rounded accent-indigo-600 shrink-0" />
        <span class="font-bold text-slate-800">${label}</span>
      </label>
    `;

    return `
      <div class="space-y-4 text-xs">
        <div class="p-4 rounded-2xl border border-slate-200 bg-slate-50/70 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="font-extrabold text-slate-800 uppercase text-[11px]">1. Môn học hiển thị</div>
            <div class="flex items-center gap-2">
              <span class="font-semibold text-slate-600">Môn mặc định:</span>
              <select id="admDefaultSubject" class="px-2.5 py-1 rounded-lg border border-slate-300 font-bold bg-white">
                <option value="math" ${d.features.defaultSubject === 'math' ? 'selected' : ''}>Toán 10</option>
                <option value="physics" ${d.features.defaultSubject === 'physics' ? 'selected' : ''}>Vật Lí 10</option>
                <option value="chemistry" ${d.features.defaultSubject === 'chemistry' ? 'selected' : ''}>Hóa 10</option>
                <option value="biology" ${d.features.defaultSubject === 'biology' ? 'selected' : ''}>Sinh 10</option>
                <option value="english" ${d.features.defaultSubject === 'english' ? 'selected' : ''}>Tiếng Anh 10</option>
                <option value="literature" ${d.features.defaultSubject === 'literature' ? 'selected' : ''}>Ngữ Văn 10</option>
              </select>
            </div>
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-3 gap-2">
            ${toggleBox('admSubjMath', d.features.subjects.math, 'Toán 10')}
            ${toggleBox('admSubjPhysics', d.features.subjects.physics, 'Vật Lí 10')}
            ${toggleBox('admSubjChemistry', d.features.subjects.chemistry !== false, 'Hóa 10')}
            ${toggleBox('admSubjBiology', d.features.subjects.biology !== false, 'Sinh 10')}
            ${toggleBox('admSubjEnglish', d.features.subjects.english, 'Anh 10')}
            ${toggleBox('admSubjLiterature', d.features.subjects.literature, 'Văn 10')}
          </div>
        </div>

        <div class="p-4 rounded-2xl border border-slate-200 bg-slate-50/70 space-y-3">
          <div class="font-extrabold text-slate-800 uppercase text-[11px]">2. Chế độ thi &amp; Công cụ học tập</div>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
            ${toggleBox('admModeSolo', d.features.modes.solo, 'Tự luyện')}
            ${toggleBox('admModeProctor', d.features.modes.proctor, 'Phòng Giám thị')}
            ${toggleBox('admModeJoin', d.features.modes.join, 'Vào phòng thi')}
            ${toggleBox('admModeLearn', d.features.modes.learnPhysics, 'Học tập Vật Lí 10')}
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-1">
            ${toggleBox('admToolCasio', d.features.tools.casio, 'Casio fx-580VN X')}
            ${toggleBox('admToolGeo', d.features.tools.geo, 'Vẽ hình 2D/3D')}
            ${toggleBox('admToolNote', d.features.tools.note, 'MathNote Studio')}
            ${toggleBox('admToolSprint', d.features.tools.quickSprint, 'Luyện Nhanh 10 Câu')}
            ${toggleBox('admToolHandbook', d.features.tools.handbook, 'Sổ Công Thức')}
            ${toggleBox('admToolNotebook', d.features.tools.reviewNotebook, 'Sổ Ôn Tập')}
          </div>
        </div>

        <div class="p-4 rounded-2xl border border-slate-200 bg-slate-50/70 space-y-2.5">
          <div class="font-extrabold text-slate-800 uppercase text-[11px]">3. Quy chế làm bài thi</div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
            ${toggleBox('admRuleLogin', d.examRules.requireLoginForExam, 'Bắt buộc đăng nhập mới được làm đề')}
            ${toggleBox('admRuleInstant', d.examRules.instantFeedbackDefault, 'Mặc định bật Ôn tập tức thì')}
            ${toggleBox('admRuleAnticheat', d.examRules.anticheatEnabled, 'Bật giám sát chống chuyển tab')}
          </div>
        </div>

        <div class="p-4 rounded-2xl border border-slate-200 bg-slate-50/70 space-y-2.5">
          <div class="font-extrabold text-slate-800 uppercase text-[11px]">4. Ẩn tạm thời mã đề (tích vào mã đề muốn ẩn)</div>
          ${catalog.length ? `
            <div class="grid grid-cols-3 sm:grid-cols-6 gap-1.5 max-h-36 overflow-y-auto p-1">
              ${catalog.map(it => `
                <label class="flex items-center gap-1.5 px-2 py-1.5 rounded-lg border border-slate-200 bg-white text-[11px] font-mono cursor-pointer">
                  <input type="checkbox" data-adm-hide-code="${esc(it.code)}" ${hiddenSet.has(it.code) ? 'checked' : ''} class="w-3.5 h-3.5 rounded accent-rose-600" />
                  <span>${esc(it.label)} ${esc(it.code)}</span>
                </label>
              `).join('')}
            </div>
          ` : ''}
          <div>
            <label class="block font-semibold text-slate-600 mb-1">Mã đề ẩn bổ sung (cách nhau bởi dấu phẩy):</label>
            <input id="admExtraHiddenCodes" type="text" value="${esc(extraCodes.join(', '))}" placeholder="Ví dụ: 1013, 2020" class="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono" />
          </div>
        </div>

        <div class="p-4 rounded-2xl border border-amber-200 bg-amber-50/60 space-y-2.5">
          <div class="font-extrabold text-amber-950 uppercase text-[11px]">5. Khóa tính năng đối với Khách (Chỉ tài khoản đăng nhập mới dùng được)</div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
            ${toggleBox('admGateProctor', d.features.memberOnly.proctorRooms, 'Tạo & Vào Phòng thi trực tuyến')}
            ${toggleBox('admGateAdvTools', d.features.memberOnly.advancedTools, 'Vẽ hình 2D/3D & MathNote (AutoFig)')}
            ${toggleBox('admGateCasio', d.features.memberOnly.casioTool, 'Máy tính Casio fx-580VN X')}
            ${toggleBox('admGateStudy', d.features.memberOnly.studyTools, 'Luyện Nhanh, Sổ Công Thức & Sổ Ôn Tập')}
            ${toggleBox('admGateSolutions', d.features.memberOnly.viewSolutionsAndExport, 'Xem Lời Giải Chi Tiết & Xuất CSV')}
            ${toggleBox('admGateSpecialExams', d.features.memberOnly.specialExams, 'Bộ đề Trọng tâm (1013, 2020, 3012–3015)')}
            ${toggleBox('admGatePhysicsLab', d.features.memberOnly.physicsPortalLab, '7 Mô phỏng, 29 Dạng & Sổ Leitner (Vật Lí)')}
            ${toggleBox('admGateLockAll', d.features.memberOnly.lockAllGuests, 'Đóng băng toàn Web đối với Khách')}
          </div>
        </div>
      </div>
    `;
  }

  function renderPowersTab(d) {
    const ac = d.adminControl || clone(DEFAULT_CONFIG.adminControl);
    const mo = (d.features && d.features.memberOnly) || {};
    const gb = ac.globalBroadcast || {};
    const toggleBox = (id, checked, label) => `
      <label class="flex items-center gap-2 p-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 cursor-pointer select-none">
        <input id="${id}" type="checkbox" ${checked ? 'checked' : ''} class="w-4 h-4 rounded accent-violet-600 shrink-0" />
        <span class="font-bold text-slate-800">${label}</span>
      </label>
    `;
    const logs = Array.isArray(ac.auditLogs) ? ac.auditLogs : [];

    return `
      <div class="space-y-4 text-xs">
        <div class="p-4 rounded-2xl bg-gradient-to-br from-violet-950 via-indigo-950 to-slate-900 text-white border border-violet-500/40 space-y-3 shadow-lg">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div class="font-black text-sm text-amber-300 flex items-center gap-1.5">Quyền quản trị đặc biệt</div>
              <div class="text-[11px] text-indigo-200 mt-0.5">Các đặc quyền trực tiếp áp đặt lên phòng thi, hệ thống và khách truy cập</div>
            </div>
            <div class="flex flex-wrap gap-1.5">
              <button type="button" onclick="window.SiteAdmin && window.SiteAdmin.quickTogglePower('spy')"
                      class="px-3 py-1.5 rounded-xl font-extrabold cursor-pointer transition ${ac.spyModeEnabled ? 'bg-amber-400 text-slate-950' : 'bg-white/15 hover:bg-white/25 text-white'}">
                ${ac.spyModeEnabled ? 'X-Ray: ĐANG BẬT' : 'Bật X-Ray ngay'}
              </button>
              <button type="button" onclick="window.SiteAdmin && window.SiteAdmin.quickTogglePower('lockGuests')"
                      class="px-3 py-1.5 rounded-xl font-extrabold cursor-pointer transition ${mo.lockAllGuests ? 'bg-rose-500 text-white' : 'bg-white/15 hover:bg-white/25 text-white'}">
                ${mo.lockAllGuests ? 'Đang khóa Khách' : 'Khóa hết Khách'}
              </button>
              <button type="button" onclick="window.SiteAdmin && window.SiteAdmin.quickTogglePower('maintenance')"
                      class="px-3 py-1.5 rounded-xl font-extrabold cursor-pointer transition ${d.maintenance.enabled ? 'bg-amber-500 text-slate-950' : 'bg-rose-600/80 hover:bg-rose-600 text-white'}">
                ${d.maintenance.enabled ? 'Tắt Bảo Trì' : 'Bảo Trì Khẩn'}
              </button>
            </div>
          </div>
        </div>

        <div class="p-4 rounded-2xl border border-slate-200 bg-slate-50/70 space-y-3">
          <div class="font-extrabold text-slate-800 uppercase text-[11px]">1. Đặc quyền Admin &amp; Áp đặt Luật thi toàn Server</div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
            ${toggleBox('admPowerSpy', ac.spyModeEnabled, 'Admin X-Ray: Hiện sẵn Đáp án & Lời giải khi Admin xem đề')}
            ${toggleBox('admPowerBypassPin', ac.bypassPrivatePins, 'God-Pass: Admin mở mọi Đề Kín (2999) không cần PIN')}
            ${toggleBox('admPowerAutoUnlock', ac.godModeAutoUnlock, 'Auto-Unlock OMR: Admin vào thi tự mở đề không cần tô mã')}
            ${toggleBox('admPowerLockAllGuests', mo.lockAllGuests, 'Đóng băng Khách: Bắt buộc đăng nhập mới được dùng Web')}
            ${toggleBox('admPowerLockInstant', d.examRules.lockInstantModeForUsers, 'Cấm học sinh bật Ôn tập tức thì (Ép thi thật 100%)')}
            <div class="p-2.5 rounded-xl border border-slate-200 bg-white flex items-center justify-between gap-2">
              <span class="font-bold text-slate-800">Tốc độ / Thời gian thi:</span>
              <select id="admPowerTimeScale" class="px-2.5 py-1 rounded-lg border border-slate-300 font-mono font-bold bg-slate-50">
                <option value="0.5" ${d.examRules.timeScale === 0.5 ? 'selected' : ''}>0.5x (Gắt - Giảm 50%)</option>
                <option value="0.75" ${d.examRules.timeScale === 0.75 ? 'selected' : ''}>0.75x (Giảm 25%)</option>
                <option value="1" ${d.examRules.timeScale === 1 ? 'selected' : ''}>1.0x (Chuẩn gốc)</option>
                <option value="1.5" ${d.examRules.timeScale === 1.5 ? 'selected' : ''}>1.5x (Tăng +50%)</option>
                <option value="2" ${d.examRules.timeScale === 2 ? 'selected' : ''}>2.0x (Gấp đôi thời gian)</option>
              </select>
            </div>
          </div>
        </div>

        <div class="p-4 rounded-2xl border border-indigo-200 bg-indigo-50/60 space-y-2.5">
          <div class="flex items-center justify-between gap-2">
            <div class="font-extrabold text-indigo-950 uppercase text-[11px]">2. Phát Loa Popup Toàn Server (Hiện tức thì trên máy mọi người)</div>
            ${gb.id ? `<button type="button" onclick="window.SiteAdmin && window.SiteAdmin.clearGlobalBroadcast()" class="px-2.5 py-1 rounded-lg bg-rose-100 hover:bg-rose-200 text-rose-800 font-bold cursor-pointer">Thu hồi Popup hiện tại</button>` : ''}
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <input id="admBroadcastTitle" type="text" value="${esc(gb.title || '')}" placeholder="Tiêu đề (VD: LỆNH TỪ ADMIN)" class="sm:col-span-2 px-3 py-2 rounded-xl border border-indigo-200 bg-white font-bold" />
            <select id="admBroadcastTone" class="px-3 py-2 rounded-xl border border-indigo-200 bg-white font-semibold">
              <option value="info" ${gb.tone === 'info' ? 'selected' : ''}>Thông báo chung</option>
              <option value="warning" ${gb.tone === 'warning' ? 'selected' : ''}>Cảnh báo</option>
              <option value="urgent" ${gb.tone === 'urgent' ? 'selected' : ''}>Khẩn cấp tối mật</option>
              <option value="success" ${gb.tone === 'success' ? 'selected' : ''}>Vinh danh / Tin vui</option>
            </select>
          </div>
          <div class="flex flex-col sm:flex-row gap-2">
            <input id="admBroadcastMsg" type="text" value="${esc(gb.message || '')}" placeholder="Nhập nội dung thông báo nổi bật lên toàn màn hình học sinh..." class="flex-1 px-3 py-2 rounded-xl border border-indigo-200 bg-white" />
            <button type="button" onclick="window.SiteAdmin && window.SiteAdmin.publishGlobalBroadcast()"
                    class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold cursor-pointer shrink-0">
              Phát Popup Toàn Web
            </button>
          </div>
        </div>

        <div class="p-3.5 rounded-2xl border border-slate-200 bg-slate-900 text-slate-200 space-y-2">
          <div class="font-extrabold text-amber-300 uppercase text-[10px]">Nhật ký Lạm Quyền Admin gần nhất</div>
          <div class="max-h-28 overflow-y-auto space-y-1 font-mono text-[11px]">
            ${logs.length ? logs.map(l => `<div class="text-emerald-300">${esc(l)}</div>`).join('') : '<div class="text-slate-400 italic">Chưa có thao tác đặc biệt nào được ghi nhận.</div>'}
          </div>
        </div>
      </div>
    `;
  }

  function getDraftOrLiveOverride(uid) {
    const src = state.draft || state.config;
    const map = (src.adminControl && src.adminControl.userOverrides) || {};
    return map[uid] || null;
  }

  function toggleUserControl(uid) {
    state.editingUserId = (state.editingUserId === uid) ? null : uid;
    renderAdminModalBody();
  }

  async function saveUserOverridePatch(uid, email, patch, auditDesc) {
    if (!isAdmin() || !uid) return false;
    const nextCfg = clone(state.config);
    if (!nextCfg.adminControl) nextCfg.adminControl = clone(DEFAULT_CONFIG.adminControl);
    if (!nextCfg.adminControl.userOverrides) nextCfg.adminControl.userOverrides = {};
    const cur = nextCfg.adminControl.userOverrides[uid] || {};
    nextCfg.adminControl.userOverrides[uid] = Object.assign({}, cur, patch);
    if (auditDesc) {
      const stamp = new Date().toLocaleTimeString('vi-VN');
      nextCfg.adminControl.auditLogs = [`[${stamp}] ${auditDesc} (${email || uid})`]
        .concat(nextCfg.adminControl.auditLogs || []).slice(0, 30);
    }
    state.draft = clone(nextCfg);
    return saveToCloud(nextCfg);
  }

  async function updateUserDbFields(targetId, email) {
    if (!isAdmin()) return false;
    const client = getClient();
    if (!client) return false;
    const nameEl = document.getElementById(`admUEditName_${targetId}`);
    const clsEl = document.getElementById(`admUEditClass_${targetId}`);
    const spEl = document.getElementById(`admUEditSprint_${targetId}`);
    const badgeEl = document.getElementById(`admUEditBadge_${targetId}`);
    const reasonEl = document.getElementById(`admUBanReason_${targetId}`);
    const banChk = document.getElementById(`admUBanChk_${targetId}`);
    const blkExChk = document.getElementById(`admUBlockExams_${targetId}`);
    const blkPrChk = document.getElementById(`admUBlockProctor_${targetId}`);

    const cleanName = String((nameEl && nameEl.value) || '').trim() || 'Học sinh Lớp 10';
    const cleanClass = String((clsEl && clsEl.value) || '').trim() || '10A1';
    const sprintVal = Math.max(0, Math.min(10, parseInt((spEl && spEl.value) || '0', 10) || 0));

    try {
      const { error } = await client
        .from('student_profiles')
        .update({
          full_name: cleanName,
          class_name: cleanClass,
          sprint_best: sprintVal,
          updated_at: new Date().toISOString()
        })
        .eq('id', targetId);
      if (error) throw error;
      const row = state.users.find(u => u.id === targetId);
      if (row) {
        row.full_name = cleanName;
        row.class_name = cleanClass;
        row.sprint_best = sprintVal;
      }
      await saveUserOverridePatch(targetId, email, {
        forcedName: cleanName,
        forcedClass: cleanClass,
        customBadge: String((badgeEl && badgeEl.value) || '').trim(),
        banned: Boolean(banChk && banChk.checked),
        banReason: String((reasonEl && reasonEl.value) || '').trim(),
        blockExams: Boolean(blkExChk && blkExChk.checked),
        blockProctor: Boolean(blkPrChk && blkPrChk.checked)
      }, `Cập nhật hồ sơ & đặc quyền cho ${cleanName}`);
      return true;
    } catch (err) {
      state.feedback = { type: 'error', text: 'Lỗi lưu thao tác thành viên: ' + ((err && err.message) || err) };
      renderAdminModalBody();
      return false;
    }
  }

  async function buffOrResetUserScore(targetId, email, mode) {
    if (!isAdmin()) return false;
    const client = getClient();
    const row = state.users.find(u => u.id === targetId);
    if (!client || !row) return false;
    let nextHist = Array.isArray(row.exam_history) ? row.exam_history.slice() : [];
    let nextSprint = Number(row.sprint_best || 0);
    let label = '';
    if (mode === 'buff10') {
      nextHist.unshift({
        code: '9999',
        subject: 'Vinh Danh Admin',
        name: row.full_name || 'Thành viên',
        className: row.class_name || '10A',
        score: 10,
        rank: 'XUẤT SẮC',
        date: new Date().toLocaleDateString('vi-VN')
      });
      nextSprint = 10;
      label = 'Buff +1 bài 10.0đ & Sprint 10/10';
    } else {
      nextHist = [];
      nextSprint = 0;
      label = 'Xóa sạch lịch sử điểm';
    }
    try {
      const { error } = await client
        .from('student_profiles')
        .update({ exam_history: nextHist, sprint_best: nextSprint, updated_at: new Date().toISOString() })
        .eq('id', targetId);
      if (error) throw error;
      row.exam_history = nextHist;
      row.sprint_best = nextSprint;
      const nextCfg = clone(state.config);
      nextCfg.adminControl.auditLogs = [`[${new Date().toLocaleTimeString('vi-VN')}] ${label} (${email || targetId})`]
        .concat(nextCfg.adminControl.auditLogs || []).slice(0, 30);
      await saveToCloud(nextCfg);
      state.feedback = { type: 'success', text: `Đã thực hiện: ${label} cho ${row.full_name || email}!` };
      renderAdminModalBody();
      return true;
    } catch (err) {
      state.feedback = { type: 'error', text: 'Không thể cập nhật điểm: ' + ((err && err.message) || err) };
      renderAdminModalBody();
      return false;
    }
  }

  async function sendPrivateUserNotice(targetId, email) {
    const inp = document.getElementById(`admUPrivMsg_${targetId}`);
    const msg = String((inp && inp.value) || '').trim();
    if (!msg) return;
    await saveUserOverridePatch(targetId, email, {
      privateNotice: { id: 'p_' + Date.now(), title: '💌 Thông báo riêng từ Quản trị viên', message: msg }
    }, `Gửi tối hậu thư riêng`);
  }

  async function forceLogoutUser(targetId, email) {
    await saveUserOverridePatch(targetId, email, { forceLogoutAt: Date.now() }, 'Ép đăng xuất từ xa');
  }

  async function quickTogglePower(which) {
    if (!isAdmin()) return false;
    const nextCfg = clone(state.config);
    if (!nextCfg.adminControl) nextCfg.adminControl = clone(DEFAULT_CONFIG.adminControl);
    if (!nextCfg.features.memberOnly) nextCfg.features.memberOnly = clone(DEFAULT_CONFIG.features.memberOnly);
    let logMsg = '';
    if (which === 'spy') {
      nextCfg.adminControl.spyModeEnabled = !nextCfg.adminControl.spyModeEnabled;
      logMsg = nextCfg.adminControl.spyModeEnabled ? 'BẬT Admin X-Ray Soi Đáp Án' : 'TẮT Admin X-Ray';
    } else if (which === 'lockGuests') {
      nextCfg.features.memberOnly.lockAllGuests = !nextCfg.features.memberOnly.lockAllGuests;
      logMsg = nextCfg.features.memberOnly.lockAllGuests ? 'KHÓA TOÀN BỘ KHÁCH (Chỉ thành viên)' : 'Mở khóa Khách truy cập';
    } else if (which === 'maintenance') {
      nextCfg.maintenance.enabled = !nextCfg.maintenance.enabled;
      logMsg = nextCfg.maintenance.enabled ? 'KÍCH HOẠT BẢO TRÌ KHẨN' : 'Tắt chế độ bảo trì';
    }
    nextCfg.adminControl.auditLogs = [`[${new Date().toLocaleTimeString('vi-VN')}] ${logMsg}`]
      .concat(nextCfg.adminControl.auditLogs || []).slice(0, 30);
    state.draft = clone(nextCfg);
    return saveToCloud(nextCfg);
  }

  async function publishGlobalBroadcast() {
    if (!isAdmin()) return false;
    const title = String((document.getElementById('admBroadcastTitle') || {}).value || '').trim() || '📢 THÔNG BÁO TỪ QUẢN TRỊ VIÊN';
    const message = String((document.getElementById('admBroadcastMsg') || {}).value || '').trim();
    const tone = String((document.getElementById('admBroadcastTone') || {}).value || 'info');
    if (!message) {
      state.feedback = { type: 'error', text: 'Hãy nhập nội dung thông báo để phát toàn hệ thống.' };
      renderAdminModalBody();
      return false;
    }
    const nextCfg = clone(state.config);
    nextCfg.adminControl.globalBroadcast = { id: 'gb_' + Date.now(), title, message, tone, requireAck: true };
    nextCfg.adminControl.auditLogs = [`[${new Date().toLocaleTimeString('vi-VN')}] Phát loa Popup: ${title}`]
      .concat(nextCfg.adminControl.auditLogs || []).slice(0, 30);
    state.draft = clone(nextCfg);
    return saveToCloud(nextCfg);
  }

  async function clearGlobalBroadcast() {
    if (!isAdmin()) return false;
    const nextCfg = clone(state.config);
    nextCfg.adminControl.globalBroadcast = { id: '', title: '', message: '', tone: 'info', requireAck: true };
    state.draft = clone(nextCfg);
    return saveToCloud(nextCfg);
  }

  function renderAppsTab() {
    if (!state.appsLoaded && !state.appsLoading && !state.appsError) setTimeout(() => loadTeacherApplications(false), 0);
    return `
      <div class="space-y-3 text-xs">
        <p class="text-[11px] text-slate-500 m-0">Học sinh gửi đơn trong mục <b>Tài khoản</b>. Bấm <b>Duyệt</b> để cấp quyền Giáo viên; thao tác do máy chủ thực hiện qua RPC và danh sách tự tải lại sau mỗi lần xử lý. Muốn thu hồi quyền, vào tab <b>Thành viên</b>.</p>
        ${renderTeacherAppsSection()}
      </div>`;
  }

  function renderUsersTab() {
    const q = state.userQuery.trim().toLowerCase();
    const roleFilter = state.userRoleFilter;
    const all = state.users || [];
    const counts = {
      total: all.length,
      admin: all.filter(u => u.role === 'admin').length,
      teacher: all.filter(u => u.role === 'teacher').length,
      student: all.filter(u => u.role === 'student').length
    };
    const filtered = all.filter(u => {
      if (roleFilter !== 'all' && u.role !== roleFilter) return false;
      if (!q) return true;
      const hay = `${u.full_name || ''} ${u.email || ''} ${u.class_name || ''}`.toLowerCase();
      return hay.includes(q);
    });

    if (!state.appsLoaded && !state.appsLoading && !state.appsError) setTimeout(() => loadTeacherApplications(false), 0);
    const nPending = pendingAppsCount();
    return `
      <div class="space-y-3 text-xs">
        <button type="button" onclick="window.SiteAdmin && window.SiteAdmin.switchTab('apps')" class="adm-shortcut">
          <span>Đơn xin làm giáo viên: <b class="font-mono">${state.appsLoaded ? nPending : '…'}</b> đơn đang chờ duyệt</span>
          <span aria-hidden="true">Mở →</span>
        </button>
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex flex-wrap gap-1.5 font-bold">
            <span class="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700">Tổng: ${counts.total}</span>
            <span class="px-2.5 py-1 rounded-lg bg-violet-100 text-violet-800">Admin: ${counts.admin}</span>
            <span class="px-2.5 py-1 rounded-lg bg-indigo-100 text-indigo-800">Giáo viên: ${counts.teacher}</span>
            <span class="px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-800">Học sinh: ${counts.student}</span>
          </div>
          <button type="button" onclick="window.SiteAdmin && window.SiteAdmin.loadUsers(true)" class="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold cursor-pointer">
            ↻ Làm mới danh sách
          </button>
        </div>

        <div class="flex flex-wrap gap-2">
          <input id="admUserSearch" type="search" value="${esc(state.userQuery)}" placeholder="Tìm theo tên, email hoặc lớp..."
                 oninput="window.SiteAdmin && window.SiteAdmin.setUserQuery(this.value)"
                 class="flex-1 min-w-[200px] px-3 py-2 rounded-xl border border-slate-300" />
          <select onchange="window.SiteAdmin && window.SiteAdmin.setUserRoleFilter(this.value)" class="px-3 py-2 rounded-xl border border-slate-300 font-semibold bg-white">
            <option value="all" ${roleFilter === 'all' ? 'selected' : ''}>Tất cả vai trò</option>
            <option value="student" ${roleFilter === 'student' ? 'selected' : ''}>Học sinh</option>
            <option value="teacher" ${roleFilter === 'teacher' ? 'selected' : ''}>Giáo viên</option>
            <option value="admin" ${roleFilter === 'admin' ? 'selected' : ''}>Admin</option>
          </select>
        </div>

        ${state.usersLoading ? '<div class="p-8 text-center text-slate-500 font-semibold">Đang tải danh sách thành viên...</div>' : ''}
        ${state.usersError ? `<div class="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 font-semibold">${esc(state.usersError)}</div>` : ''}

        ${!state.usersLoading && !state.usersError ? `
          <div class="space-y-2 max-h-[50vh] overflow-y-auto pr-1">
            ${filtered.length ? filtered.map(u => {
              const examsDone = Array.isArray(u.exam_history) ? u.exam_history.length : 0;
              const isRowAdmin = u.role === 'admin';
              const ov = getDraftOrLiveOverride(u.id) || {};
              const isOpen = state.editingUserId === u.id;
              const roleBadge = isRowAdmin
                ? '<span class="px-2 py-0.5 rounded-md bg-amber-300 text-slate-950 font-black text-[10px]">ADMIN</span>'
                : (u.role === 'teacher'
                    ? '<span class="px-2 py-0.5 rounded-md bg-indigo-100 text-indigo-800 font-bold text-[10px]">GV</span>'
                    : '<span class="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 font-bold text-[10px]">HS</span>');
              const statusTags = [
                ov.banned ? '<span class="px-1.5 py-0.5 rounded bg-rose-600 text-white font-black text-[9px]">ĐÃ KHÓA</span>' : '',
                ov.blockExams ? '<span class="px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 font-bold text-[9px]">Cấm thi</span>' : '',
                ov.customBadge ? `<span class="px-1.5 py-0.5 rounded bg-violet-100 text-violet-800 font-bold text-[9px]">${esc(ov.customBadge)}</span>` : ''
              ].filter(Boolean).join(' ');

              return `
                <div class="p-3 rounded-2xl border ${ov.banned ? 'border-rose-300 bg-rose-50/40' : 'border-slate-200 bg-white'} space-y-2.5">
                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <div class="min-w-0">
                      <div class="flex flex-wrap items-center gap-1.5">
                        <span class="font-extrabold text-slate-900">${esc(u.full_name || 'Chưa đặt tên')}</span>
                        <span class="px-1.5 py-0.2 rounded bg-slate-100 text-slate-600 font-mono text-[10px]">${esc(u.class_name || '--')}</span>
                        ${roleBadge}
                        ${statusTags}
                      </div>
                      <div class="text-[11px] text-slate-500 truncate mt-0.5">${esc(u.email || u.id)} • ${examsDone} đề đã làm • Sprint: ${Number(u.sprint_best || 0)}/10</div>
                    </div>
                    ${isRowAdmin ? '<span class="text-[11px] font-bold text-violet-700">Quản trị viên chính</span>' : `
                      <div class="flex items-center gap-1.5">
                        ${u.role === 'teacher' ? `<button type="button" ${state.busyAction ? 'disabled' : ''} onclick="window.SiteAdmin && window.SiteAdmin.revokeTeacher('${esc(u.id)}', this.dataset.name)" data-name="${esc(u.full_name || u.email || '')}" class="adm-btn adm-btn--bad">${state.busyAction === 'revoke:' + u.id ? 'Đang thu hồi...' : 'Thu hồi quyền GV'}</button>` : ''}
                        <button type="button" onclick="window.SiteAdmin && window.SiteAdmin.toggleUserControl('${esc(u.id)}')"
                                class="px-2.5 py-1.5 rounded-xl ${isOpen ? 'bg-violet-700 text-white' : 'bg-violet-50 hover:bg-violet-100 text-violet-800 border border-violet-200'} font-extrabold text-xs cursor-pointer transition">
                          Điều khiển
                        </button>
                      </div>
                    `}
                  </div>

                  ${(!isRowAdmin && isOpen) ? `
                    <div id="admUserControlPanel_${esc(u.id)}" class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
                      <div class="grid grid-cols-1 sm:grid-cols-4 gap-2">
                        <div>
                          <label class="block text-[10px] font-bold text-slate-500 mb-0.5">Sửa Họ Tên</label>
                          <input id="admUEditName_${esc(u.id)}" type="text" value="${esc(u.full_name || '')}" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white font-semibold" />
                        </div>
                        <div>
                          <label class="block text-[10px] font-bold text-slate-500 mb-0.5">Sửa Lớp</label>
                          <input id="admUEditClass_${esc(u.id)}" type="text" value="${esc(u.class_name || '')}" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white font-semibold" />
                        </div>
                        <div>
                          <label class="block text-[10px] font-bold text-slate-500 mb-0.5">Huy hiệu VIP (Badge)</label>
                          <input id="admUEditBadge_${esc(u.id)}" type="text" value="${esc(ov.customBadge || '')}" placeholder="VD: 👑 Học Bá" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white font-semibold" />
                        </div>
                        <div>
                          <label class="block text-[10px] font-bold text-slate-500 mb-0.5">Sprint Best (0-10)</label>
                          <input id="admUEditSprint_${esc(u.id)}" type="number" min="0" max="10" value="${Number(u.sprint_best || 0)}" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white font-mono font-bold" />
                        </div>
                      </div>

                      <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        <label class="flex items-center gap-1.5 p-2 rounded-lg bg-white border border-rose-200 text-rose-800 font-bold cursor-pointer">
                          <input id="admUBanChk_${esc(u.id)}" type="checkbox" ${ov.banned ? 'checked' : ''} class="w-4 h-4 accent-rose-600" />
                          <span>Phong sát / Khóa tài khoản</span>
                        </label>
                        <label class="flex items-center gap-1.5 p-2 rounded-lg bg-white border border-amber-200 text-amber-900 font-bold cursor-pointer">
                          <input id="admUBlockExams_${esc(u.id)}" type="checkbox" ${ov.blockExams ? 'checked' : ''} class="w-4 h-4 accent-amber-600" />
                          <span>Cấm làm đề thi</span>
                        </label>
                        <label class="flex items-center gap-1.5 p-2 rounded-lg bg-white border border-slate-200 text-slate-800 font-bold cursor-pointer">
                          <input id="admUBlockProctor_${esc(u.id)}" type="checkbox" ${ov.blockProctor ? 'checked' : ''} class="w-4 h-4 accent-indigo-600" />
                          <span>Cấm phòng Giám thị</span>
                        </label>
                      </div>

                      <input id="admUBanReason_${esc(u.id)}" type="text" value="${esc(ov.banReason || '')}" placeholder="Lý do khóa tài khoản (hiện lên màn hình của học sinh nếu bị khóa)..." class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white" />

                      <div class="flex flex-wrap gap-1.5 pt-1">
                        <button type="button" onclick="window.SiteAdmin && window.SiteAdmin.updateUserDbFields('${esc(u.id)}', '${esc(u.email || '')}')"
                                class="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold cursor-pointer">
                          Lưu áp đặt lên tài khoản này
                        </button>
                        <button type="button" onclick="window.SiteAdmin && window.SiteAdmin.buffOrResetUserScore('${esc(u.id)}', '${esc(u.email || '')}', 'buff10')"
                                class="px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold cursor-pointer">
                          Buff +1 bài 10.0đ
                        </button>
                        <button type="button" onclick="window.SiteAdmin && window.SiteAdmin.buffOrResetUserScore('${esc(u.id)}', '${esc(u.email || '')}', 'reset')"
                                class="px-2.5 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-bold cursor-pointer">
                          Xóa hết lịch sử thi
                        </button>
                        <button type="button" onclick="window.SiteAdmin && window.SiteAdmin.forceLogoutUser('${esc(u.id)}', '${esc(u.email || '')}')"
                                class="px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-bold cursor-pointer">
                          Ép đăng xuất từ xa
                        </button>
                      </div>

                      <div class="flex gap-1.5 pt-1 border-t border-slate-200">
                        <input id="admUPrivMsg_${esc(u.id)}" type="text" placeholder="Gửi popup nhắc nhở riêng chỉ hiện trên màn hình người này..." class="flex-1 px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white" />
                        <button type="button" onclick="window.SiteAdmin && window.SiteAdmin.sendPrivateUserNotice('${esc(u.id)}', '${esc(u.email || '')}')"
                                class="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-white font-bold cursor-pointer">
                          Gửi riêng
                        </button>
                      </div>
                    </div>
                  ` : ''}
                </div>
              `;
            }).join('') : '<div class="p-6 text-center text-slate-400">Không có thành viên nào phù hợp bộ lọc.</div>'}
          </div>
        ` : ''}
      </div>
    `;
  }

  function renderSystemTab(d) {
    const jsonText = JSON.stringify(d, null, 2);
    return `
      <div class="space-y-4 text-xs">
        <div class="p-4 rounded-2xl border border-slate-200 bg-slate-50/70 flex flex-wrap items-center justify-between gap-2">
          <div>
            <div class="font-extrabold text-slate-800">Sao lưu &amp; Khôi phục Cấu hình Web</div>
            <div class="text-[11px] text-slate-500">Xuất file cấu hình hoặc khôi phục toàn bộ cài đặt về mặc định ban đầu.</div>
          </div>
          <div class="flex flex-wrap gap-2">
            <button type="button" onclick="window.SiteAdmin && window.SiteAdmin.exportConfigJson()" class="px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold cursor-pointer">
              Tải JSON
            </button>
            <button type="button" onclick="window.SiteAdmin && window.SiteAdmin.reloadFromServer()" class="px-3 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold cursor-pointer">
              ↻ Tải từ máy chủ
            </button>
            <button type="button" onclick="window.SiteAdmin && window.SiteAdmin.resetDefaults()" class="px-3 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold cursor-pointer">
              ↺ Khôi phục mặc định
            </button>
          </div>
        </div>

        <div class="space-y-2">
          <label class="block font-extrabold text-slate-700">Chỉnh sửa / Dán cấu hình JSON trực tiếp:</label>
          <textarea id="admJsonEditor" rows="12" class="w-full p-3 rounded-2xl border border-slate-300 font-mono text-[11px] bg-slate-900 text-emerald-300">${esc(jsonText)}</textarea>
          <div class="flex justify-end">
            <button type="button" onclick="window.SiteAdmin && window.SiteAdmin.applyJsonEditor()" class="px-4 py-2 rounded-xl bg-violet-700 hover:bg-violet-800 text-white font-extrabold cursor-pointer">
              Áp dụng JSON &amp; Lưu toàn Web
            </button>
          </div>
        </div>
      </div>
    `;
  }

  // Kho nội dung: chỉ tải khi quản trị viên mở thẻ, học sinh không phải tải.
  let contentLoad = null;
  function loadContentStudio() {
    const add = src => new Promise((ok, no) => { const n = document.createElement('script'); n.src = src; n.onload = ok; n.onerror = () => { n.remove(); no(new Error(src)); }; document.head.appendChild(n); });
    if (!contentLoad) {
      if (!document.getElementById('admContentCss')) { const l = document.createElement('link'); l.id = 'admContentCss'; l.rel = 'stylesheet'; l.href = 'css/content-studio.css?v=2'; document.head.appendChild(l); }
      contentLoad = add('js/content/curriculum.js?v=1').then(() => add('js/content/figure.js?v=1')).then(() => add('js/content/validate.js?v=2')).then(() => add('js/content-studio.js?v=2')).catch(e => { contentLoad = null; throw e; });
    }
    return contentLoad;
  }
  function mountContentStudio() {
    loadContentStudio().then(() => {
      const slot = document.getElementById('admContentSlot');
      if (slot && isAdmin()) window.ContentStudio.mount(slot);
    }, () => {
      const slot = document.getElementById('admContentSlot');
      if (slot) slot.innerHTML = '<div class="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 font-semibold" role="alert">Không tải được kho nội dung. Kiểm tra mạng rồi bấm lại thẻ Nội dung.</div>';
    });
  }

  function renderAdminModalBody() {
    const body = document.getElementById('adminStudioModalBody');
    if (!body) return;
    if (!isAdmin()) {
      body.innerHTML = '<div class="p-6 text-center text-xs font-bold text-rose-600">Không có quyền truy cập.</div>';
      return;
    }
    const d = state.draft || clone(state.config);
    const nPend = pendingAppsCount();
    const tabs = [
      ['apps', 'Đơn GV' + (state.appsLoaded && nPend ? ` <span class="adm-tabbadge">${nPend}</span>` : '')],
      ['content', 'Nội dung'],
      ['design', 'Giao diện'],
      ['features', 'Khóa & Tính năng'],
      ['powers', 'Quyền Lực'],
      ['users', 'Thành viên'],
      ['system', 'Hệ thống']
    ];
    const navHtml = `
      <div class="flex overflow-x-auto sm:flex-wrap gap-1.5 p-1 rounded-2xl bg-slate-100 border border-slate-200 mb-4 text-xs font-bold scrollbar-none">
        ${tabs.map(([k, lbl]) => `
          <button type="button" onclick="window.SiteAdmin && window.SiteAdmin.switchTab('${k}')"
                  class="flex-1 min-w-[105px] py-2 px-2.5 rounded-xl transition cursor-pointer whitespace-nowrap ${state.activeTab === k ? 'bg-white text-violet-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'}">
            ${lbl}
          </button>
        `).join('')}
      </div>
    `;

    let contentHtml = '';
    if (state.activeTab === 'design') contentHtml = renderDesignTab(d);
    else if (state.activeTab === 'features') contentHtml = renderFeaturesTab(d);
    else if (state.activeTab === 'powers') contentHtml = renderPowersTab(d);
    else if (state.activeTab === 'users') contentHtml = renderUsersTab();
    else if (state.activeTab === 'apps') contentHtml = renderAppsTab();
    else if (state.activeTab === 'content') contentHtml = '<div id="admContentSlot"><div class="adm-skel" aria-busy="true"><span></span><span></span><span></span></div></div>';
    else contentHtml = renderSystemTab(d);

    const footerBar = (state.activeTab === 'design' || state.activeTab === 'features' || state.activeTab === 'powers') ? `
      <div class="mt-4 pt-3.5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2">
        <span class="text-[11px] text-slate-500">Thay đổi sau khi bấm Lưu sẽ áp dụng cho mọi người dùng trên toàn trang.</span>
        <div class="flex items-center gap-2">
          <button type="button" onclick="window.SiteAdmin && window.SiteAdmin.closeModal()" class="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs cursor-pointer">
            Đóng
          </button>
          <button type="button" id="admSaveBtn" ${state.saving ? 'disabled' : ''} onclick="window.SiteAdmin && window.SiteAdmin.saveToCloud()"
                  class="px-5 py-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white font-extrabold text-xs shadow-md cursor-pointer disabled:opacity-60">
            ${state.saving ? 'Đang lưu...' : 'Lưu & Áp dụng toàn Web'}
          </button>
        </div>
      </div>
    ` : '';

    body.innerHTML = `${navHtml}${renderAdminFeedback()}${contentHtml}${footerBar}`;
    if (state.activeTab === 'content') mountContentStudio();
  }

  function exportConfigJson() {
    const dataStr = JSON.stringify(state.config, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'edustudio-site-config.json';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  async function applyJsonEditor() {
    const el = document.getElementById('admJsonEditor');
    if (!el) return;
    try {
      const parsed = JSON.parse(el.value);
      const merged = deepMergeConfig(parsed);
      state.draft = merged;
      await saveToCloud(merged);
    } catch (e) {
      state.feedback = { type: 'error', text: 'JSON không hợp lệ: ' + e.message };
      renderAdminModalBody();
    }
  }

  async function resetDefaults() {
    if (!confirm('Khôi phục toàn bộ giao diện, thông báo và tính năng web về mặc định ban đầu?')) return;
    const def = clone(DEFAULT_CONFIG);
    state.draft = def;
    await saveToCloud(def);
  }

  async function reloadFromServer() {
    const ok = await loadFromCloud();
    state.draft = clone(state.config);
    state.feedback = ok
      ? { type: 'success', text: 'Đã đồng bộ cấu hình mới nhất từ máy chủ!' }
      : { type: 'error', text: 'Không tải được cấu hình từ máy chủ.' };
    renderAdminModalBody();
  }

  function init() {
    applySiteSettings();
    loadFromCloud();
    if (typeof window !== 'undefined' && typeof process === 'undefined' && typeof setInterval === 'function' && !state.pollTimer) {
      state.pollTimer = setInterval(() => {
        if (typeof document === 'undefined' || !document.hidden) loadFromCloud();
      }, 25000);
    }
  }

  window.SiteAdmin = {
    init,
    DEFAULT_CONFIG: clone(DEFAULT_CONFIG),
    isAdmin,
    getConfig: () => clone(state.config),
    getMyOverride,
    isUserBlocked,
    shouldGateGuest,
    isUserFeatureRestricted,
    isAdminSpyEnabled: () => Boolean(isAdmin() && state.config.adminControl && state.config.adminControl.spyModeEnabled),
    shouldAdminBypassPins: () => Boolean(isAdmin() && state.config.adminControl && state.config.adminControl.bypassPrivatePins),
    shouldAdminAutoUnlock: () => Boolean(isAdmin() && state.config.adminControl && state.config.adminControl.godModeAutoUnlock),
    getTimeScale: () => Number((state.config.examRules && state.config.examRules.timeScale) || 1),
    shouldLockInstantMode: () => Boolean(!isAdmin() && state.config.examRules && state.config.examRules.lockInstantModeForUsers),
    getHiddenExamCodes: () => (state.config.features && state.config.features.hiddenExamCodes) || [],
    shouldRequireLogin: () => Boolean(state.config.examRules && state.config.examRules.requireLoginForExam),
    applySiteSettings,
    applyLobbyBranding,
    getClassDirectory: () => clone(state.config.classDirectory || {}),
    saveClassDirectoryQuiet,
    fetchRegisteredAccounts,
    refreshConfig: codes => { if (Array.isArray(codes)) pendingClassCodes = codes; return loadFromCloud(); },
    openModal,
    closeModal,
    switchTab,
    saveToCloud,
    loadUsers,
    updateMemberRole,
    loadTeacherApplications,
    approveTeacherApplication,
    rejectTeacherApplication,
    revokeTeacher,
    setAppsView,
    updateAdminPendingBadge,
    pendingAppsCount,
    toggleUserControl,
    updateUserDbFields,
    buffOrResetUserScore,
    sendPrivateUserNotice,
    forceLogoutUser,
    quickTogglePower,
    publishGlobalBroadcast,
    clearGlobalBroadcast,
    setUserQuery: (q) => {
      state.userQuery = String(q || '');
      renderAdminModalBody();
      const inp = document.getElementById('admUserSearch');
      if (inp) { inp.focus(); inp.setSelectionRange(state.userQuery.length, state.userQuery.length); }
    },
    setUserRoleFilter: (f) => {
      state.userRoleFilter = f || 'all';
      renderAdminModalBody();
    },
    exportConfigJson,
    applyJsonEditor,
    resetDefaults,
    reloadFromServer,
    onAuthChanged: () => {
      applyMaintenance(state.config);
      applyUserBanOverlay();
      applyGuestWallOverlay(state.config);
      applyRemoteForceLogout();
      applyBroadcastAndPrivateNotices(state.config);
      applyExamRules(state.config);
      syncSettingsModalAdminShortcut();
      if (isAdmin()) { setTimeout(() => { loadTeacherApplications(false).then(updateAdminPendingBadge); }, 300); }
      else { state.apps = []; state.appsLoaded = false; state.appsProfiles = {}; if (window.ContentStudio) window.ContentStudio.reset(); }
      if (window.CloudAuth && typeof window.CloudAuth.refreshMemberGateBadges === 'function') {
        window.CloudAuth.refreshMemberGateBadges();
      }
      loadFromCloud();
    },
    _deepMergeConfig: deepMergeConfig,
    _sanitizeSafeUrl: sanitizeSafeUrl
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
