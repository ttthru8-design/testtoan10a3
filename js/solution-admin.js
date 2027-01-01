/**
 * Heliora — Solution Library Admin Content Management & Moderation (Phần F)
 * - Strictly restricted to Admin (`SolutionPermissions.isAdmin()`).
 * - Creates questions via centralized 6-digit allocator (`admin_create_solution_question` / `EduIdAllocator`).
 * - Public ID is strictly locked and NEVER editable after allocation.
 * - Editorial workflow: draft -> review -> approved -> published -> archived.
 * - Saves immutable version snapshots on each edit & supports version restore.
 */
(function (root) {
  'use strict';

  const LS_CONTENT_OVERRIDES = 'edustudio_sol_admin_overrides_v1';
  const LS_FEEDBACK_QUEUE = 'edustudio_sol_feedback_v1';
  const LS_EXTRA_QUESTIONS = 'edustudio_sol_admin_questions_v1';

  const WORKFLOW_LABELS = {
    draft: 'Bản nháp (Draft)',
    review: 'Chờ duyệt (Review)',
    approved: 'Đã duyệt (Approved)',
    published: 'Đã xuất bản (Published)',
    archived: 'Lưu trữ (Archived)'
  };

  function readJson(k, fb) {
    try { const raw = localStorage.getItem(k); return raw ? JSON.parse(raw) : fb; } catch (e) { return fb; }
  }
  function writeJson(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {}
  }

  function esc(v) {
    return String(v == null ? '' : v)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getClient() {
    return (root.CloudAuth && typeof root.CloudAuth.getClient === 'function')
      ? root.CloudAuth.getClient()
      : null;
  }

  function assertAdmin() {
    return Boolean(root.SolutionPermissions && root.SolutionPermissions.isAdmin());
  }

  function getOverridesMap() {
    return readJson(LS_CONTENT_OVERRIDES, {});
  }

  function getOverrideForId(publicId) {
    const map = getOverridesMap();
    return map[String(publicId)] || null;
  }

  function saveContentLocalVersion(publicId, contentPayload, changeNote, nextStatus) {
    if (!assertAdmin()) return { ok: false, reason: 'PERMISSION_DENIED' };
    const id = String(publicId || '').trim();
    const map = getOverridesMap();
    const prev = map[id] || { version: 0, versions: [], reviewStatus: 'draft' };
    const versions = Array.isArray(prev.versions) ? prev.versions.slice() : [];
    if (prev.version > 0) {
      versions.unshift({
        version: prev.version,
        reviewStatus: prev.reviewStatus,
        savedAt: prev.updatedAt || new Date().toISOString(),
        changeNote: prev.lastNote || '',
        content: Object.assign({}, prev.content)
      });
    }
    const nextVer = (prev.version || 0) + 1;
    const status = nextStatus || prev.reviewStatus || 'draft';
    const entry = {
      public_id: id,
      version: nextVer,
      reviewStatus: status,
      lastNote: changeNote || '',
      updatedAt: new Date().toISOString(),
      content: Object.assign({}, contentPayload),
      versions: versions.slice(0, 25)
    };
    map[id] = entry;
    writeJson(LS_CONTENT_OVERRIDES, map);
    return { ok: true, entry };
  }

  function restoreLocalVersion(publicId, targetVersion) {
    if (!assertAdmin()) return { ok: false, reason: 'PERMISSION_DENIED' };
    const id = String(publicId || '').trim();
    const map = getOverridesMap();
    const cur = map[id];
    if (!cur || !Array.isArray(cur.versions)) return { ok: false, reason: 'NO_HISTORY' };
    const hit = cur.versions.find(v => Number(v.version) === Number(targetVersion));
    if (!hit) return { ok: false, reason: 'VERSION_NOT_FOUND' };
    return saveContentLocalVersion(id, hit.content, `Khôi phục từ v${targetVersion}`, cur.reviewStatus);
  }

  function transitionLocalStatus(publicId, nextStatus) {
    if (!assertAdmin()) return { ok: false, reason: 'PERMISSION_DENIED' };
    if (!WORKFLOW_LABELS[nextStatus]) return { ok: false, reason: 'INVALID_STATUS' };
    const id = String(publicId || '').trim();
    const map = getOverridesMap();
    const cur = map[id] || { public_id: id, version: 1, content: {}, versions: [] };
    cur.reviewStatus = nextStatus;
    cur.updatedAt = new Date().toISOString();
    map[id] = cur;
    writeJson(LS_CONTENT_OVERRIDES, map);
    return { ok: true, status: nextStatus };
  }

  async function submitFeedback(payload) {
    const client = getClient();
    const item = {
      id: 'fb_' + Date.now(),
      public_id: String(payload.publicId || ''),
      question_id: payload.questionUuid || null,
      category: payload.category || 'error',
      message: String(payload.message || '').trim(),
      status: 'open',
      created_at: new Date().toISOString()
    };
    if (item.message.length < 5) return { ok: false, message: 'Vui lòng mô tả chi tiết ít nhất 5 ký tự.' };

    if (client && item.question_id) {
      try {
        const uid = (root.CloudAuth && root.CloudAuth.getState && root.CloudAuth.getState().user && root.CloudAuth.getState().user.id) || null;
        const { error } = await client.from('solution_feedback').insert({
          question_id: item.question_id,
          public_id: item.public_id,
          user_id: uid,
          category: item.category,
          message: item.message
        });
        if (!error) return { ok: true, source: 'supabase' };
        if (/too_many_feedback/.test(error.message || '')) return { ok: false, message: 'Bạn đã gửi nhiều phản hồi trong một giờ. Hãy thử lại sau.' };
        if (/bad_feedback/.test(error.message || '')) return { ok: false, message: 'Phản hồi cần từ 5 đến 2000 ký tự.' };
      } catch (e) {}
    }

    const q = readJson(LS_FEEDBACK_QUEUE, []);
    q.unshift(item);
    writeJson(LS_FEEDBACK_QUEUE, q.slice(0, 100));
    return { ok: true, source: 'local' };
  }

  function getFeedbackList() {
    return readJson(LS_FEEDBACK_QUEUE, []);
  }

  function resolveFeedback(fbId, adminNote) {
    if (!assertAdmin()) return false;
    const q = getFeedbackList();
    const hit = q.find(x => x.id === fbId);
    if (!hit) return false;
    hit.status = 'resolved';
    hit.admin_note = String(adminNote || '').trim();
    hit.resolved_at = new Date().toISOString();
    writeJson(LS_FEEDBACK_QUEUE, q);
    return true;
  }

  function createNewQuestionWithCentralId(form) {
    if (!assertAdmin()) return { ok: false, reason: 'PERMISSION_DENIED' };
    if (!root.EduIdAllocator) return { ok: false, reason: 'NO_ALLOCATOR' };

    // Build registry from manifest + existing admin-created questions
    const seedReg = { usedIds: {}, keyToId: {} };
    (root.SOLUTION_MANIFEST || []).forEach(m => {
      seedReg.usedIds[m.id] = { sourceKey: m.sk, status: 'active', version: 1 };
      seedReg.keyToId[m.sk] = m.id;
    });
    const extras = readJson(LS_EXTRA_QUESTIONS, []);
    extras.forEach(x => {
      seedReg.usedIds[x.id] = { sourceKey: x.sk, status: 'active', version: 1 };
      seedReg.keyToId[x.sk] = x.id;
    });

    const reg = root.EduIdAllocator.createRegistry(seedReg);
    const sourceKey = `custom:${form.subject}:${form.examCode || 'CUSTOM'}:${Date.now()}`;
    const alloc = root.EduIdAllocator.allocateForQuestion(reg, sourceKey, null);

    const record = {
      id: alloc.id,
      sk: sourceKey,
      s: form.subject || 'math',
      ec: form.examCode || 'CUSTOM',
      en: form.examName || 'Ngân hàng bổ sung Heliora',
      p: form.part || 'part1',
      qn: Number(form.questionNumber || 1),
      tp: form.topic || 'Chuyên đề mới',
      lv: form.difficulty || 'Thông hiểu',
      pv: form.requiresSubmission ? 1 : 0,
      ex: String(form.excerpt || '').slice(0, 150),
      questionHtml: form.questionHtml || form.excerpt || '',
      sb: (root.SolutionSearch ? root.SolutionSearch.foldVi(form.excerpt + ' ' + form.topic) : '')
    };

    extras.unshift(record);
    writeJson(LS_EXTRA_QUESTIONS, extras);
    if (Array.isArray(root.SOLUTION_MANIFEST)) {
      root.SOLUTION_MANIFEST.unshift(record);
    }

    saveContentLocalVersion(alloc.id, {
      answer: form.answer || '',
      analysis: form.analysis || '',
      detailed_solution: form.detailedSolution || ''
    }, 'Tạo câu hỏi mới kèm ID 6 chữ số', 'draft');

    return { ok: true, public_id: alloc.id, record };
  }

  function hydrateExtraQuestionsIntoManifest() {
    const extras = readJson(LS_EXTRA_QUESTIONS, []);
    if (!extras.length || !Array.isArray(root.SOLUTION_MANIFEST)) return;
    const seen = new Set(root.SOLUTION_MANIFEST.map(m => m.id));
    extras.forEach(x => {
      if (!seen.has(x.id)) {
        root.SOLUTION_MANIFEST.unshift(x);
        seen.add(x.id);
      }
    });
  }

  function openEditorModal(opts) {
    if (!assertAdmin()) {
      alert('Chỉ Quản trị viên (Admin) mới được quyền biên tập và xuất bản lời giải.');
      return;
    }
    const modal = document.getElementById('solAdminModal');
    const body = document.getElementById('solAdminModalBody');
    if (!modal || !body) return;

    const qMeta = opts.questionMeta;
    const model = opts.model || {};
    const ov = getOverrideForId(qMeta.public_id);
    const curStatus = (opts.serverContent && opts.serverContent.review_status) || (ov && ov.reviewStatus) || model.reviewStatus || 'published';
    const curVer = (ov && ov.version) || model.version || 1;
    const versions = (ov && Array.isArray(ov.versions)) ? ov.versions : [];
    const feedbacks = getFeedbackList().filter(f => f.public_id === qMeta.public_id || opts.showAllFeedback);

    body.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;border-bottom:1px solid var(--sol-line);padding-bottom:10px;margin-bottom:12px">
        <div>
          <div style="font-weight:800;font-size:15px">🛡️ Quản trị Biên tập &amp; Kiểm duyệt Lời giải</div>
          <div style="font-size:12px;color:var(--sol-muted);margin-top:2px">
            Mã câu hỏi bất biến: <span class="sol-id-chip">#${esc(qMeta.public_id)}</span>
            <span style="margin-left:8px">Phiên bản: <b>v${esc(curVer)}</b></span>
            <span style="margin-left:8px">Trạng thái: <b>${esc(WORKFLOW_LABELS[curStatus] || curStatus)}</b></span>
          </div>
        </div>
        <button type="button" id="solAdminCloseBtn" class="sol-btn">✕ Đóng</button>
      </div>

      <div style="display:grid;gap:10px">
        <div>
          <label style="display:block;font-size:12px;font-weight:700;margin-bottom:4px">ID công khai (Khóa bất biến — không cho chỉnh sửa)</label>
          <input type="text" readonly disabled value="${esc(qMeta.public_id)}" class="sol-input sol-input--id" style="max-width:180px;opacity:.75;cursor:not-allowed">
        </div>

        <div>
          <label style="display:block;font-size:12px;font-weight:700;margin-bottom:4px">Đáp án chuẩn</label>
          <input id="admSolAnswer" type="text" value="${esc((ov && ov.content && ov.content.answer) || model.answer || '')}" class="sol-input">
        </div>

        <div>
          <label style="display:block;font-size:12px;font-weight:700;margin-bottom:4px">Phân tích yêu cầu / Định hướng</label>
          <textarea id="admSolAnalysis" rows="3" class="sol-textarea">${esc((ov && ov.content && ov.content.analysis) || model.analysis || '')}</textarea>
        </div>

        <div>
          <label style="display:block;font-size:12px;font-weight:700;margin-bottom:4px">Lời giải chi tiết (Hỗ trợ KaTeX $...$)</label>
          <textarea id="admSolDetail" rows="6" class="sol-textarea">${esc((ov && ov.content && ov.content.detailed_solution) || model.detailedSolution || '')}</textarea>
        </div>

        <div>
          <label style="display:block;font-size:12px;font-weight:700;margin-bottom:4px">Kiến thức cốt lõi cần nhớ (Takeaway)</label>
          <input id="admSolTakeaway" type="text" value="${esc((ov && ov.content && ov.content.takeaway) || model.takeaway || '')}" class="sol-input">
        </div>

        <div>
          <label style="display:block;font-size:12px;font-weight:700;margin-bottom:4px">Ghi chú phiên bản</label>
          <input id="admSolNote" type="text" placeholder="VD: Bổ sung giải thích bước biến đổi" class="sol-input">
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:8px;padding-top:4px">
          <button type="button" id="admSolSaveDraftBtn" class="sol-btn sol-btn--primary">💾 Lưu phiên bản mới</button>
          <button type="button" data-sol-wf="draft" class="sol-btn">Chuyển Draft</button>
          <button type="button" data-sol-wf="review" class="sol-btn sol-btn--gold">Gửi Review</button>
          <button type="button" data-sol-wf="approved" class="sol-btn">✓ Approved</button>
          <button type="button" data-sol-wf="published" class="sol-btn sol-btn--emerald">🚀 Published</button>
          <button type="button" data-sol-wf="archived" class="sol-btn sol-btn--danger">Lưu trữ (Archived)</button>
        </div>
      </div>

      ${versions.length ? `
        <div style="margin-top:16px;padding-top:12px;border-top:1px solid var(--sol-line)">
          <div style="font-weight:800;font-size:12.5px;margin-bottom:6px">🕘 Lịch sử phiên bản (${versions.length})</div>
          <div style="display:grid;gap:6px">
            ${versions.map(v => `
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:7px 10px;border:1px solid var(--sol-line);border-radius:10px;font-size:12px">
                <span><b>v${esc(v.version)}</b> • ${esc(v.reviewStatus)} • ${esc(v.changeNote || 'Cập nhật')}</span>
                <button type="button" data-restore-ver="${esc(v.version)}" class="sol-btn">↶ Khôi phục</button>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}

      <div style="margin-top:16px;padding-top:12px;border-top:1px solid var(--sol-line)">
        <div style="font-weight:800;font-size:12.5px;margin-bottom:6px">⚑ Phản hồi lỗi câu #${esc(qMeta.public_id)} (${feedbacks.length})</div>
        ${feedbacks.length ? feedbacks.map(f => `
          <div style="padding:8px 10px;border:1px solid var(--sol-line);border-radius:10px;font-size:12px;margin-bottom:6px">
            <div><b>${esc(f.category)}</b> • ${esc(f.status)} • <span style="color:var(--sol-muted)">${esc(f.created_at)}</span></div>
            <div style="margin-top:4px">${esc(f.message)}</div>
            ${f.status === 'open' ? `<button type="button" data-resolve-fb="${esc(f.id)}" class="sol-btn" style="margin-top:6px">✓ Đánh dấu đã xử lý</button>` : ''}
          </div>
        `).join('') : '<div style="font-size:12px;color:var(--sol-muted)">Chưa có phản hồi nào cho câu hỏi này.</div>'}
      </div>
    `;

    modal.hidden = false;

    document.getElementById('solAdminCloseBtn').onclick = () => { modal.hidden = true; };
    const saveBtn = document.getElementById('admSolSaveDraftBtn');
    const buttons = [saveBtn].concat([...body.querySelectorAll('[data-sol-wf], [data-restore-ver]')]);
    const server = opts.serverContent || null; // bản đang có trên máy chủ, null nếu chưa từng lưu
    const showError = (text) => {
      let box = document.getElementById('admSolSaveError');
      if (!box) { box = document.createElement('p'); box.id = 'admSolSaveError'; box.setAttribute('role', 'alert'); box.style.cssText = 'margin:8px 0;padding:9px 12px;border-radius:8px;background:#fdecea;color:#9b1c13;font-size:13px;flex-basis:100%'; saveBtn.parentNode.insertBefore(box, saveBtn); }
      box.textContent = text;
    };
    const finish = (msg) => { modal.hidden = true; if (typeof opts.onSaved === 'function') opts.onSaved(msg); };
    // Gọi máy chủ; lỗi thì giữ nguyên cửa sổ và nói rõ. Không có máy chủ (câu chỉ có trên máy này) thì trả null.
    const call = async (name, args) => {
      const client = getClient();
      if (!client || !qMeta.id) return { offline: true };
      buttons.forEach(b => { b.disabled = true; });
      try {
        const { data, error } = await client.rpc(name, args);
        return error ? { error: error.message || error.code || 'không rõ' } : { data: data || {} };
      } catch (e) { return { error: (e && e.message) || 'mất kết nối' }; }
      finally { buttons.forEach(b => { b.disabled = false; }); }
    };
    // Các phần cửa sổ này không sửa được thì gửi lại đúng bản đang có, nếu gửi rỗng sẽ bị xoá trắng.
    const saveToServer = (content, note) => call('save_solution_content', {
      p_question_id: qMeta.id,
      p_answer: content.answer || '',
      p_analysis: content.analysis || '',
      p_knowledge: (server && server.knowledge) || {},
      p_reasoning_steps: (server && server.reasoning_steps) || [],
      p_detailed_solution: content.detailed_solution || '',
      p_alternative_methods: (server && server.alternative_methods) || [],
      p_wrong_options: (server && server.wrong_options) || [],
      p_common_mistakes: (server && server.common_mistakes) || [],
      p_takeaway: content.takeaway || '',
      p_change_note: note || ''
    });
    const savedText = (status) => status === 'published' ? 'Đã lưu. Học sinh thấy bản mới ngay.' : 'Đã lưu bản nháp. Bấm Published để học sinh thấy.';

    saveBtn.onclick = async () => {
      const content = {
        answer: document.getElementById('admSolAnswer').value,
        analysis: document.getElementById('admSolAnalysis').value,
        detailed_solution: document.getElementById('admSolDetail').value,
        takeaway: document.getElementById('admSolTakeaway').value
      };
      const note = document.getElementById('admSolNote').value;
      const r = await saveToServer(content, note);
      const status = r.offline ? curStatus : ((server && server.review_status) || 'draft');
      saveContentLocalVersion(qMeta.public_id, content, note, status);
      if (r.error) return showError('Chưa lưu lên máy chủ: ' + r.error + '. Bản nháp chỉ nằm trên máy này, học sinh chưa thấy. Hãy bấm lưu lại.');
      finish(r.offline ? 'Chỉ lưu trên máy này, chưa lên máy chủ.' : savedText(status));
    };

    body.querySelectorAll('[data-sol-wf]').forEach(btn => {
      btn.onclick = async () => {
        const next = btn.getAttribute('data-sol-wf');
        const online = Boolean(getClient() && qMeta.id);
        if (online) {
          if (!server) return showError('Câu này chưa có lời giải trên máy chủ. Hãy bấm Lưu phiên bản mới trước, rồi mới đổi trạng thái.');
          const r = await call('transition_solution_status', { p_content_id: server.id, p_next_status: next });
          if (r.error) return showError('Chưa đổi được trạng thái: ' + r.error + '.');
        }
        transitionLocalStatus(qMeta.public_id, next);
        finish(!online ? 'Chỉ đổi trên máy này, chưa lên máy chủ nên học sinh chưa thấy.' : next === 'published' ? 'Đã công bố lời giải.' : 'Đã chuyển sang: ' + WORKFLOW_LABELS[next]);
      };
    });

    body.querySelectorAll('[data-restore-ver]').forEach(btn => {
      btn.onclick = async () => {
        const ver = Number(btn.getAttribute('data-restore-ver'));
        const hit = versions.find(v => Number(v.version) === ver);
        if (!hit) return;
        const r = await saveToServer(hit.content || {}, 'Khôi phục từ v' + ver);
        if (r.error) return showError('Chưa khôi phục được trên máy chủ: ' + r.error + '.');
        restoreLocalVersion(qMeta.public_id, ver);
        finish(r.offline ? 'Chỉ khôi phục trên máy này, chưa lên máy chủ.' : 'Đã khôi phục bản v' + ver + '.');
      };
    });

    body.querySelectorAll('[data-resolve-fb]').forEach(btn => {
      btn.onclick = () => {
        resolveFeedback(btn.getAttribute('data-resolve-fb'), 'Admin đã kiểm tra và xử lý');
        openEditorModal(opts);
      };
    });
  }

  root.SolutionAdmin = {
    WORKFLOW_LABELS,
    assertAdmin,
    getOverridesMap,
    getOverrideForId,
    saveContentLocalVersion,
    restoreLocalVersion,
    transitionLocalStatus,
    submitFeedback,
    getFeedbackList,
    resolveFeedback,
    createNewQuestionWithCentralId,
    hydrateExtraQuestionsIntoManifest,
    openEditorModal
  };
})(typeof window !== 'undefined' ? window : globalThis);
