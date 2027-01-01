/**
 * Heliora — Independent Solution Library Controller
 * Coordinates URL routing (?id=XXXXXX), debounced paginated search,
 * on-demand single-subject loading, permissions, feedback, and Admin CMS.
 */
(function (root) {
  'use strict';

  const BANK_FILE_BY_SUBJECT = {
    math: { src: 'data/exams.js?v=hk4-id2', varName: 'EXAM_DATA', deepSrc: 'data/deep_math.js?v=2' },
    physics: { src: 'data/physics_exams.js?v=hk4-id2', varName: 'PHYSICS_EXAM_DATA', deepSrc: 'data/deep_physics.js?v=2' },
    english: { src: 'data/english_exams.js?v=3-id2', varName: 'ENGLISH_EXAM_DATA', deepSrc: 'data/deep_english.js?v=2' },
    literature: { src: 'data/literature_exams.js?v=2-id1', varName: 'LITERATURE_EXAM_DATA', deepSrc: 'data/deep_literature.js?v=2' }
  };

  const state = {
    query: '',
    subject: 'all',
    topic: '',
    difficulty: 'all',
    page: 1,
    activeId: '',
    renderToken: 0,
    lastAuthSig: '',
    loadingBankPromises: {},
    debounceTimer: null
  };

  function getAuthSignature() {
    const p = root.SolutionPermissions;
    if (!p) return 'guest';
    return `${p.isLoggedIn() ? 1 : 0}:${p.isAdmin() ? 1 : 0}:${p.isTeacher() ? 1 : 0}`;
  }

  function showToast(msg) {
    const prev = document.getElementById('solToast');
    if (prev) prev.remove();
    const div = document.createElement('div');
    div.id = 'solToast';
    div.className = 'sol-toast';
    div.textContent = msg;
    document.body.appendChild(div);
    setTimeout(() => { if (div.parentNode) div.remove(); }, 2800);
  }

  function esc(v) {
    return root.SolutionRenderer ? root.SolutionRenderer.esc(v) : String(v || '');
  }

  function loadScriptOnce(src, key) {
    if (state.loadingBankPromises[key]) return state.loadingBankPromises[key];
    state.loadingBankPromises[key] = new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = src;
      s.async = true;
      s.onload = () => resolve(true);
      s.onerror = () => reject(new Error('Failed to load ' + src));
      document.head.appendChild(s);
    });
    return state.loadingBankPromises[key];
  }

  async function ensureSubjectBankLoaded(subj) {
    const info = BANK_FILE_BY_SUBJECT[subj];
    if (!info) return [];
    const tasks = [];
    if (subj === 'physics') {
      tasks.push(
        loadScriptOnce('data/physics_tags.js?v=5', 'physics_tags').catch(() => false),
        loadScriptOnce('data/physics_hints.js?v=4', 'physics_hints').catch(() => false)
      );
    }
    if (info.deepSrc) {
      tasks.push(loadScriptOnce(info.deepSrc, 'deep_' + subj).catch(() => false));
    }
    if (!Array.isArray(root[info.varName])) {
      tasks.push(loadScriptOnce(info.src, subj));
    }
    await Promise.all(tasks);
    return Array.isArray(root[info.varName]) ? root[info.varName] : [];
  }

  async function findRawItemByMeta(meta) {
    if (!meta || !meta.subject) return null;
    if (meta.questionHtml && String(meta.source_key || '').startsWith('custom:')) {
      return { question: meta.questionHtml, id: meta.question_number, libraryId: meta.public_id };
    }
    const exams = await ensureSubjectBankLoaded(meta.subject);
    const exam = exams.find(e => String(e.code) === String(meta.exam_code));
    if (!exam) return null;
    if (meta.subject === 'literature') {
      return exam[meta.part] || null;
    }
    const arr = exam[meta.part];
    if (!Array.isArray(arr)) return null;
    return arr.find(q => String(q.libraryId) === String(meta.public_id)) || arr.find(q => String(q.id) === String(meta.question_number)) || null;
  }

  async function fetchServerDetail(publicId) {
    const client = (root.CloudAuth && typeof root.CloudAuth.getClient === 'function')
      ? root.CloudAuth.getClient()
      : null;
    if (!client) return null;
    try {
      const timeoutPromise = new Promise(resolve => setTimeout(() => resolve({ data: null, error: { code: 'TIMEOUT' } }), 2200));
      const rpcPromise = client.rpc('get_solution_detail', { p_public_id: String(publicId) });
      const { data, error } = await Promise.race([rpcPromise, timeoutPromise]);
      if (error) return null;
      return data || null;
    } catch (e) {
      return null;
    }
  }

  function renderSidePanels() {
    const bmEl = document.getElementById('solBookmarksList');
    const histEl = document.getElementById('solHistoryList');
    if (bmEl && root.SolutionSearch) {
      const bms = root.SolutionSearch.getBookmarks();
      bmEl.innerHTML = bms.length
        ? bms.slice(0, 8).map(b => `
          <a href="?id=${esc(b.public_id)}" data-open-id="${esc(b.public_id)}"
             style="display:block;padding:8px 10px;border:1px solid var(--sol-line);border-radius:10px;text-decoration:none;color:inherit;margin-bottom:6px">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
              <span class="sol-id-chip">#${esc(b.public_id)}</span>
              <span style="font-size:11px;color:var(--sol-muted)">${esc(b.topic || '')}</span>
            </div>
            <div style="font-size:12px;margin-top:4px;color:var(--sol-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${root.SolutionRenderer ? root.SolutionRenderer.formatExcerptHtml(b.excerpt || '') : esc(b.excerpt || '')}</div>
          </a>
        `).join('')
        : '<div style="font-size:12px;color:var(--sol-muted)">Chưa lưu câu hỏi nào.</div>';
      if (bms.length && root.SolutionRenderer) root.SolutionRenderer.renderMathInto(bmEl);
    }
    if (histEl && root.SolutionSearch) {
      const hist = root.SolutionSearch.getHistory();
      histEl.innerHTML = hist.length
        ? hist.slice(0, 8).map(h => `
          <a href="?id=${esc(h.public_id)}" data-open-id="${esc(h.public_id)}"
             style="display:block;padding:7px 10px;border:1px solid var(--sol-line);border-radius:10px;text-decoration:none;color:inherit;margin-bottom:6px">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
              <span class="sol-id-chip">#${esc(h.public_id)}</span>
              <span style="font-size:11px;color:var(--sol-muted)">${esc(h.topic || '')}</span>
            </div>
          </a>
        `).join('')
        : '<div style="font-size:12px;color:var(--sol-muted)">Chưa có lịch sử tra cứu.</div>';
    }
  }

  function populateTopicsSelect() {
    const sel = document.getElementById('solTopicSelect');
    if (!sel || !root.SolutionSearch) return;
    const topics = root.SolutionSearch.getTopicsBySubject(state.subject);
    const cur = state.topic;
    sel.innerHTML = '<option value="">Tất cả chuyên đề</option>' + topics.map(t => `<option value="${esc(t)}">${esc(t)}</option>`).join('');
    if (cur && topics.includes(cur)) sel.value = cur;
    else state.topic = '';
  }

  async function renderCatalog() {
    state.activeId = '';
    const reqToken = ++state.renderToken;
    const main = document.getElementById('solMainArea');
    const filterBar = document.getElementById('solFiltersBar');
    if (filterBar) filterBar.hidden = false;
    if (!main || !root.SolutionSearch) return;

    main.innerHTML = '<div class="sol-loading" style="padding:16px;font-size:13px;color:var(--sol-muted)">Đang tải danh mục câu hỏi...</div>';
    const ovMap = root.SolutionAdmin ? root.SolutionAdmin.getOverridesMap() : {};
    const res = await root.SolutionSearch.search({
      query: state.query,
      subject: state.subject,
      topic: state.topic,
      difficulty: state.difficulty,
      page: state.page
    }, ovMap);
    if (state.renderToken !== reqToken || state.activeId) return;

    const totalPages = Math.max(1, Math.ceil((res.total || 0) / res.pageSize));
    if (!res.items.length) {
      main.innerHTML = `
        <div class="sol-empty">
          <div style="font-size:28px;margin-bottom:6px">🔎</div>
          <div style="font-weight:800;font-size:15px;color:var(--sol-ink)">Không tìm thấy câu hỏi phù hợp</div>
          <p style="font-size:13px;margin:6px 0 12px">Thử từ khóa khác, xóa bộ lọc chuyên đề, hoặc nhập chính xác mã câu hỏi gồm 6 chữ số (100000–999999).</p>
          <button type="button" id="solResetFiltersBtn" class="sol-btn sol-btn--primary">Đặt lại bộ lọc</button>
        </div>`;
      const rb = document.getElementById('solResetFiltersBtn');
      if (rb) rb.onclick = () => { resetFilters(); };
      return;
    }

    const cardsHtml = res.items.map(item => {
      const info = root.SolutionRenderer.subjectInfo(item.subject);
      const privBadge = item.requires_exam_submission ? `<span class="sol-tag sol-tag--rose">Đề thi kín</span>` : '';
      const statusChip = (item.content_status && item.content_status !== 'published')
        ? `<span class="sol-tag sol-tag--rose">${esc(item.content_status)}</span>` : '';
      return `
        <article class="sol-card sol-card--interactive">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px">
            <div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px">
              <span class="sol-id-chip">#${esc(item.public_id)}</span>
              <span class="${info.cls}">${esc(info.badge)}</span>
              <span class="sol-tag">${esc(item.topic || 'Chuyên đề')}</span>
              <span class="sol-tag sol-tag--gold">${esc(item.difficulty || 'Thông hiểu')}</span>
              ${privBadge}
              ${statusChip}
            </div>
            <a href="?id=${esc(item.public_id)}" data-open-id="${esc(item.public_id)}" class="sol-btn sol-btn--primary">Xem lời giải →</a>
          </div>
          <p class="sol-excerpt">${root.SolutionRenderer ? root.SolutionRenderer.formatExcerptHtml(item.excerpt || '') : esc(item.excerpt || '')}</p>
          <div style="margin-top:6px;font-size:11.5px;color:var(--sol-muted)">
            Mã đề ${esc(item.exam_code)} • ${esc(root.SolutionRenderer.partLabel(item.subject, item.part))} • Câu ${esc(item.question_number)}
          </div>
        </article>`;
    }).join('');

    main.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;font-size:12.5px;color:var(--sol-muted)">
        <span>Tìm thấy <b style="color:var(--sol-ink)">${res.total}</b> câu hỏi (Trang ${res.page}/${totalPages})</span>
        <span>Nguồn: <b>${res.source === 'supabase' ? 'Supabase Full-Text DB' : 'Chỉ mục cục bộ phân trang'}</b></span>
      </div>
      <div class="sol-list">${cardsHtml}</div>
      <div class="sol-pagination">
        <button type="button" id="solPrevPageBtn" class="sol-btn" ${res.page <= 1 ? 'disabled' : ''}>← Trang trước</button>
        <span style="font-size:12.5px;font-weight:700">Trang ${res.page} / ${totalPages}</span>
        <button type="button" id="solNextPageBtn" class="sol-btn" ${res.page >= totalPages ? 'disabled' : ''}>Trang sau →</button>
      </div>
    `;

    if (root.SolutionRenderer) root.SolutionRenderer.renderMathInto(main);

    const prevBtn = document.getElementById('solPrevPageBtn');
    const nextBtn = document.getElementById('solNextPageBtn');
    if (prevBtn) prevBtn.onclick = () => { if (state.page > 1) { state.page--; renderCatalog(); root.scrollTo({ top: 0, behavior: 'smooth' }); } };
    if (nextBtn) nextBtn.onclick = () => { if (state.page < totalPages) { state.page++; renderCatalog(); root.scrollTo({ top: 0, behavior: 'smooth' }); } };
  }

  function renderErrorState(main, icon, title, message, actionHtml) {
    main.innerHTML = `
      <div class="sol-detail-wrap">
        <button type="button" id="solBackErrBtn" class="sol-btn" style="margin-bottom:14px">← Quay lại tìm kiếm</button>
        <div class="sol-lock-box">
          <div style="font-size:32px;margin-bottom:8px">${icon}</div>
          <h2 style="margin:0 0 6px;font-size:18px;font-weight:800">${esc(title)}</h2>
          <p style="margin:0 auto 14px;max-width:560px;font-size:13.5px;line-height:1.6">${esc(message)}</p>
          ${actionHtml || ''}
        </div>
      </div>`;
    const back = document.getElementById('solBackErrBtn');
    if (back) back.onclick = () => { navigateToCatalog(); };
  }

  async function openQuestionById(rawId, pushUrl) {
    const main = document.getElementById('solMainArea');
    const filterBar = document.getElementById('solFiltersBar');
    if (!main) return;

    const reqToken = ++state.renderToken;
    const v = root.SolutionSearch.validateIdFormat(rawId);
    state.activeId = String(rawId || '').trim();
    if (pushUrl && state.activeId) {
      try { history.pushState({ id: state.activeId }, '', '?id=' + encodeURIComponent(state.activeId)); } catch (e) {}
    }
    if (!v.valid) {
      if (filterBar) filterBar.hidden = true;
      renderErrorState(main, '⚠️', 'Mã ID câu hỏi không hợp lệ', v.message);
      return;
    }

    const id = v.id;
    state.activeId = id;
    if (filterBar) filterBar.hidden = true;
    main.innerHTML = `<div class="sol-detail-wrap">Đang kiểm tra quyền và nạp lời giải cho mã <b>#${esc(id)}</b>...</div>`;

    // 1) Try authoritative Supabase RPC first
    const srv = await fetchServerDetail(id);
    if (state.renderToken !== reqToken) return;
    if (srv && srv.ok === false && srv.code) {
      renderErrorState(
        main,
        srv.code === 'UNPUBLISHED' ? '📝' : (srv.code === 'SUBMISSION_REQUIRED' ? '🔒' : '🔍'),
        srv.code === 'NOT_FOUND' ? 'Không tìm thấy câu hỏi' : (srv.code === 'UNPUBLISHED' ? 'Lời giải chưa xuất bản' : 'Cần hoàn thành bài thi'),
        srv.message,
        srv.code === 'SUBMISSION_REQUIRED' ? `<a href="luyen-tap.html" class="sol-btn sol-btn--primary">Về phòng thi để nộp bài</a>` : ''
      );
      return;
    }

    // 2) Resolve question metadata from server OR lightweight manifest
    let qMeta = (srv && srv.ok && srv.question) ? srv.question : root.SolutionSearch.findManifestById(id);
    if (!qMeta) {
      renderErrorState(main, '🔍', 'Không tìm thấy mã #' + id, 'Mã câu hỏi 6 chữ số này chưa tồn tại trong thư viện Heliora.');
      return;
    }

    const ov = root.SolutionAdmin ? root.SolutionAdmin.getOverrideForId(id) : null;
    const contentStatus = (srv && srv.content && srv.content.review_status) || (ov && ov.reviewStatus) || 'published';
    const access = await root.SolutionPermissions.evaluateAccess(qMeta, contentStatus);
    if (state.renderToken !== reqToken) return;
    if (!access.allowed) {
      renderErrorState(
        main,
        access.code === 'UNPUBLISHED' ? '📝' : '🔒',
        access.code === 'UNPUBLISHED' ? 'Nội dung đang chờ duyệt' : 'Yêu cầu xác thực bài nộp',
        access.message,
        access.code === 'AUTH_REQUIRED'
          ? `<button type="button" onclick="window.CloudAuth && window.CloudAuth.openModal('login','Mở lời giải đề kín')" class="sol-btn sol-btn--primary">🔑 Đăng nhập tài khoản</button>`
          : (access.code === 'SUBMISSION_REQUIRED' ? `<a href="luyen-tap.html" class="sol-btn sol-btn--primary">Làm bài &amp; Nộp bài trên Heliora</a>` : '')
      );
      return;
    }

    // 3) Load raw question data ONLY for this single question's subject on demand
    let rawItem = null;
    try {
      rawItem = await findRawItemByMeta(qMeta);
    } catch (e) {}
    if (state.renderToken !== reqToken) return;
    // Máy chủ đang có bản nháp và trang cũng không có sẵn lời giải nào cho câu này.
    if (srv && srv.content_pending && !rawItem) {
      renderErrorState(main, '📝', 'Lời giải chưa xuất bản', 'Lời giải cho câu này đang được biên soạn.');
      return;
    }

    const mergedContent = Object.assign(
      {},
      (srv && srv.content) || {},
      (ov && ov.content) ? Object.assign({}, ov.content, { review_status: (srv && srv.content && srv.content.review_status) || ov.reviewStatus, version: (srv && srv.content && srv.content.version) || ov.version }) : {}
    );

    root.SolutionSearch.pushHistory(qMeta);
    renderSidePanels();

    root.SolutionRenderer.renderDetailView(main, {
      questionMeta: qMeta,
      rawItem,
      dbContent: mergedContent,
      relations: srv && srv.relations,
      isBookmarked: root.SolutionSearch.isBookmarked(id),
      isAdmin: root.SolutionPermissions.isAdmin(),
      auxData: {
        physicsTags: root.PHYSICS_TAGS,
        physicsTaxo: root.PHYSICS_TAXONOMY,
        physicsHints: root.PHYSICS_HINTS
      }
    });

    wireDetailActions(qMeta, rawItem, mergedContent, (srv && srv.content) || null);
  }

  function wireDetailActions(qMeta, rawItem, mergedContent, serverContent) {
    const backBtn = document.getElementById('solBackToSearchBtn');
    if (backBtn) backBtn.onclick = () => navigateToCatalog();

    const copyIdBtn = document.getElementById('solCopyIdBtn');
    if (copyIdBtn) {
      copyIdBtn.onclick = () => copyText(qMeta.public_id, 'Đã sao chép ID #' + qMeta.public_id);
    }

    const copyLinkBtn = document.getElementById('solCopyLinkBtn');
    if (copyLinkBtn) {
      copyLinkBtn.onclick = () => {
        const u = new URL(location.href);
        u.search = '?id=' + encodeURIComponent(qMeta.public_id);
        copyText(u.toString(), 'Đã sao chép liên kết câu #' + qMeta.public_id);
      };
    }

    const bmBtn = document.getElementById('solBookmarkBtn');
    if (bmBtn) {
      bmBtn.onclick = () => {
        const saved = root.SolutionSearch.toggleBookmark(qMeta);
        bmBtn.textContent = saved ? '★ Đã lưu' : '☆ Đánh dấu';
        bmBtn.className = 'sol-btn ' + (saved ? 'sol-btn--gold' : '');
        renderSidePanels();
        showToast(saved ? 'Đã lưu câu hỏi #' + qMeta.public_id : 'Đã bỏ lưu câu hỏi');
      };
    }

    const fbBtn = document.getElementById('solFeedbackBtn');
    if (fbBtn) {
      fbBtn.onclick = () => openFeedbackModal(qMeta);
    }

    const editBtn = document.getElementById('solEditAdminBtn');
    if (editBtn && root.SolutionAdmin) {
      editBtn.onclick = () => {
        const model = root.SolutionRenderer.normalizeSolutionModel(qMeta, rawItem, mergedContent);
        root.SolutionAdmin.openEditorModal({
          questionMeta: qMeta,
          model,
          serverContent,
          onSaved: (msg) => {
            showToast(msg || ('Đã lưu cập nhật & kiểm duyệt cho #' + qMeta.public_id));
            openQuestionById(qMeta.public_id, false);
          }
        });
      };
    }

    const toggleStepsBtn = document.getElementById('solToggleStepsBtn');
    if (toggleStepsBtn) {
      toggleStepsBtn.onclick = () => {
        const steps = [...document.querySelectorAll('details.sol-step')];
        if (!steps.length) return;
        const anyClosed = steps.some(d => !d.open);
        steps.forEach(d => { d.open = anyClosed; });
        toggleStepsBtn.textContent = anyClosed ? '⊟ Thu gọn các bước' : '⊞ Mở toàn bộ từng bước';
      };
    }

    const casioBtn = document.getElementById('solOpenCasioModalBtn');
    if (casioBtn) {
      casioBtn.onclick = () => openCasioSandboxModal();
    }
  }

  function openCasioSandboxModal() {
    const modal = document.getElementById('solCasioModal');
    const body = document.getElementById('solCasioModalBody');
    if (!modal || !body) return;
    if (!body.querySelector('iframe')) {
      body.innerHTML = `<iframe src="maytinh580/index.html" title="Máy tính Casio fx-580VN X & fx-880BTG" style="width:100%;height:76vh;border:0;border-radius:12px;background:#0f172a"></iframe>`;
    }
    modal.hidden = false;
  }

  function copyText(txt, toastMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(() => showToast(toastMsg)).catch(() => fallbackCopy(txt, toastMsg));
    } else {
      fallbackCopy(txt, toastMsg);
    }
  }

  function fallbackCopy(txt, toastMsg) {
    const ta = document.createElement('textarea');
    ta.value = txt;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (e) {}
    ta.remove();
    showToast(toastMsg);
  }

  function openFeedbackModal(qMeta) {
    const modal = document.getElementById('solFeedbackModal');
    const idLabel = document.getElementById('solFbPublicId');
    const form = document.getElementById('solFeedbackForm');
    if (!modal || !form) return;
    if (idLabel) idLabel.textContent = '#' + qMeta.public_id;
    modal.hidden = false;
    form.onsubmit = async (e) => {
      e.preventDefault();
      const cat = document.getElementById('solFbCategory').value;
      const msg = document.getElementById('solFbMessage').value;
      const r = await root.SolutionAdmin.submitFeedback({ publicId: qMeta.public_id, questionUuid: qMeta.id || null, category: cat, message: msg });
      if (!r.ok) { showToast(r.message || 'Vui lòng nhập nội dung phản hồi'); return; }
      form.reset();
      modal.hidden = true;
      showToast(r.source === 'local' ? 'Chưa gửi được lên máy chủ. Phản hồi mới chỉ lưu trên máy này.' : 'Đã ghi nhận phản hồi lỗi cho câu #' + qMeta.public_id + '. Cảm ơn bạn!');
    };
  }

  function openCreateQuestionModal() {
    if (!root.SolutionPermissions.isAdmin()) return;
    const modal = document.getElementById('solCreateModal');
    const form = document.getElementById('solCreateForm');
    if (!modal || !form) return;
    modal.hidden = false;
    form.onsubmit = (e) => {
      e.preventDefault();
      const res = root.SolutionAdmin.createNewQuestionWithCentralId({
        subject: document.getElementById('solNewSubj').value,
        examCode: document.getElementById('solNewExamCode').value,
        examName: 'Câu hỏi biên soạn Heliora',
        topic: document.getElementById('solNewTopic').value,
        difficulty: document.getElementById('solNewDiff').value,
        excerpt: document.getElementById('solNewQuestion').value,
        questionHtml: document.getElementById('solNewQuestion').value,
        answer: document.getElementById('solNewAnswer').value,
        detailedSolution: document.getElementById('solNewSolution').value,
        requiresSubmission: document.getElementById('solNewPrivate').checked
      });
      if (!res.ok) { showToast('Không thể tạo câu hỏi: ' + res.reason); return; }
      modal.hidden = true;
      form.reset();
      populateTopicsSelect();
      showToast('Đã cấp ID 6 chữ số mới #' + res.public_id + ' (Draft)!');
      openQuestionById(res.public_id, true);
    };
  }

  function navigateToCatalog() {
    state.activeId = '';
    try { history.pushState({}, '', location.pathname); } catch (e) {}
    renderCatalog();
  }

  function resetFilters() {
    state.query = '';
    state.subject = 'all';
    state.topic = '';
    state.difficulty = 'all';
    state.page = 1;
    const qInp = document.getElementById('solSearchQueryInput');
    const idInp = document.getElementById('solIdLookupInput');
    const diffSel = document.getElementById('solDiffSelect');
    if (qInp) qInp.value = '';
    if (idInp) idInp.value = '';
    if (diffSel) diffSel.value = 'all';
    document.querySelectorAll('.sol-pill[data-subj]').forEach(p => {
      p.classList.toggle('is-active', p.getAttribute('data-subj') === 'all');
    });
    populateTopicsSelect();
    navigateToCatalog();
  }

  function syncAdminToolbarUi() {
    const isAdm = Boolean(root.SolutionPermissions && root.SolutionPermissions.isAdmin());
    const admWrap = document.getElementById('solAdminHeaderControls');
    if (admWrap) admWrap.hidden = !isAdm;
  }

  async function init() {
    if (root.SolutionAdmin) root.SolutionAdmin.hydrateExtraQuestionsIntoManifest();
    const urlId = new URLSearchParams(location.search).get('id');
    if (urlId) state.activeId = String(urlId).trim();
    state.lastAuthSig = getAuthSignature();
    syncAdminToolbarUi();
    root.addEventListener('edustudio:auth-changed', () => {
      syncAdminToolbarUi();
      renderSidePanels();
      const nextSig = getAuthSignature();
      if (nextSig === state.lastAuthSig) return;
      state.lastAuthSig = nextSig;
      if (state.activeId) openQuestionById(state.activeId, false);
      else renderCatalog();
    });
    if (root.CloudAuth && typeof root.CloudAuth.init === 'function') {
      root.CloudAuth.init().catch(() => {});
    }

    populateTopicsSelect();
    renderSidePanels();

    const idForm = document.getElementById('solIdLookupForm');
    if (idForm) {
      idForm.onsubmit = (e) => {
        e.preventDefault();
        const val = (document.getElementById('solIdLookupInput').value || '').trim();
        openQuestionById(val, true);
      };
    }

    const qInp = document.getElementById('solSearchQueryInput');
    if (qInp) {
      qInp.addEventListener('input', () => {
        clearTimeout(state.debounceTimer);
        state.debounceTimer = setTimeout(() => {
          state.query = qInp.value.trim();
          state.page = 1;
          if (/^[1-9][0-9]{5}$/.test(state.query)) {
            openQuestionById(state.query, true);
          } else {
            renderCatalog();
          }
        }, 280);
      });
    }

    document.querySelectorAll('.sol-pill[data-subj]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.subject = btn.getAttribute('data-subj');
        state.page = 1;
        document.querySelectorAll('.sol-pill[data-subj]').forEach(b => b.classList.toggle('is-active', b === btn));
        populateTopicsSelect();
        renderCatalog();
      });
    });

    const topicSel = document.getElementById('solTopicSelect');
    if (topicSel) topicSel.addEventListener('change', () => { state.topic = topicSel.value; state.page = 1; renderCatalog(); });

    const diffSel = document.getElementById('solDiffSelect');
    if (diffSel) diffSel.addEventListener('change', () => { state.difficulty = diffSel.value; state.page = 1; renderCatalog(); });

    const createBtn = document.getElementById('solOpenCreateBtn');
    if (createBtn) createBtn.onclick = openCreateQuestionModal;

    const closeCreateBtn = document.getElementById('solCreateCloseBtn');
    if (closeCreateBtn) closeCreateBtn.onclick = () => { document.getElementById('solCreateModal').hidden = true; };

    const closeFbBtn = document.getElementById('solFbCloseBtn');
    if (closeFbBtn) closeFbBtn.onclick = () => { document.getElementById('solFeedbackModal').hidden = true; };

    const closeCasioBtn = document.getElementById('solCasioCloseBtn');
    if (closeCasioBtn) closeCasioBtn.onclick = () => { document.getElementById('solCasioModal').hidden = true; };

    document.addEventListener('click', (e) => {
      const link = e.target.closest('[data-open-id]');
      if (!link) return;
      e.preventDefault();
      openQuestionById(link.getAttribute('data-open-id'), true);
    });

    window.addEventListener('popstate', () => {
      const p = new URLSearchParams(location.search);
      const id = p.get('id');
      if (id) openQuestionById(id, false);
      else renderCatalog();
    });

    // Theme toggle
    const themeBtn = document.getElementById('solThemeBtn');
    if (themeBtn) {
      themeBtn.onclick = () => {
        const dark = document.documentElement.getAttribute('data-theme') === 'dark';
        if (dark) {
          document.documentElement.removeAttribute('data-theme');
          try { localStorage.setItem('omr_theme', 'light'); } catch (e) {}
        } else {
          document.documentElement.setAttribute('data-theme', 'dark');
          try { localStorage.setItem('omr_theme', 'dark'); } catch (e) {}
        }
      };
    }

    if (urlId) {
      await openQuestionById(urlId, false);
    } else {
      await renderCatalog();
    }
  }

  document.addEventListener('DOMContentLoaded', init);

  root.SolutionLibrary = {
    openQuestionById,
    navigateToCatalog,
    resetFilters
  };
})(typeof window !== 'undefined' ? window : globalThis);
