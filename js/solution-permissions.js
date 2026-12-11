/**
 * EduStudio 10 — Solution Library Access & Permission Control
 * Rules (Phần E):
 * - NEVER trust URL ?submitted=true or localStorage flags (isSubmitted=true) to unlock closed exams!
 * - Server-verified exam submissions (`exam_submissions` table / synced cloud `exam_history`) unlock closed exams.
 * - Draft/Review/Approved/Archived contents are NEVER visible to students or guests.
 */
(function (root) {
  'use strict';

  function getAuth() {
    return root.CloudAuth || null;
  }

  function isAdmin() {
    const auth = getAuth();
    return Boolean(auth && typeof auth.isAdmin === 'function' && auth.isAdmin());
  }

  function isTeacher() {
    const auth = getAuth();
    return Boolean(auth && typeof auth.isTeacher === 'function' && auth.isTeacher());
  }

  function isLoggedIn() {
    const auth = getAuth();
    return Boolean(auth && typeof auth.isLoggedIn === 'function' && auth.isLoggedIn());
  }

  function getClient() {
    const auth = getAuth();
    return auth && typeof auth.getClient === 'function' ? auth.getClient() : null;
  }

  /**
   * Checks whether current user has server-verified submission for an exam_code.
   * Rejects forged URL params or tampered standalone localStorage flags.
   */
  async function verifyExamSubmissionOnServer(examCode) {
    if (isAdmin() || isTeacher()) return { verified: true, source: 'staff' };
    const code = String(examCode || '').trim();
    if (!code) return { verified: false, source: 'missing_code' };

    const client = getClient();
    const auth = getAuth();
    if (!client || !isLoggedIn()) {
      return { verified: false, source: 'not_logged_in' };
    }

    const user = auth.getState && auth.getState().user;
    if (!user || !user.id) {
      return { verified: false, source: 'no_user' };
    }

    try {
      const { data, error } = await client
        .from('exam_submissions')
        .select('id,submitted_at')
        .eq('user_id', user.id)
        .eq('exam_code', code)
        .limit(1);
      if (!error && Array.isArray(data) && data.length > 0) {
        return { verified: true, source: 'server_submissions' };
      }
    } catch (e) {}

    // Secondary check against server-fetched authenticated Cloud profile history (not raw omr_exam_history!)
    try {
      const prof = auth.getProfile ? auth.getProfile() : null;
      const cloudHist = (prof && Array.isArray(prof.exam_history)) ? prof.exam_history : [];
      if (cloudHist.some(h => String(h.code) === code)) {
        return { verified: true, source: 'cloud_profile' };
      }
    } catch (e) {}

    return { verified: false, source: 'not_submitted' };
  }

  /**
   * Records an exam or practice submission to Supabase `exam_submissions` when authenticated.
   */
  async function recordSubmission(payload) {
    const client = getClient();
    if (!client || !isLoggedIn()) return { ok: false, reason: 'not_logged_in' };
    try {
      const { data, error } = await client.rpc('record_exam_submission', {
        p_exam_code: String(payload.examCode || ''),
        p_subject: String(payload.subject || 'math'),
        p_mode: payload.mode === 'practice' ? 'practice' : 'exam',
        p_score: payload.score != null ? Number(payload.score) : null,
        p_public_ids: Array.isArray(payload.publicIds) ? payload.publicIds : []
      });
      if (error) return { ok: false, reason: error.message || error.code };
      return data || { ok: true };
    } catch (e) {
      return { ok: false, reason: e.message || 'rpc_error' };
    }
  }

  /**
   * Evaluates access policy for a question record & content moderation status.
   */
  async function evaluateAccess(questionMeta, contentStatus) {
    const status = String(contentStatus || 'published').toLowerCase();
    const isPrivate = Boolean(questionMeta && (questionMeta.pv || questionMeta.requires_exam_submission || String(questionMeta.ec || questionMeta.exam_code) === '2999'));

    if (isAdmin()) {
      return { allowed: true, reason: 'admin', isStaffPreview: status !== 'published' };
    }

    // Strict moderation gate: students & guests NEVER view Draft, Review, Approved, or Archived solutions
    if (status !== 'published') {
      return {
        allowed: false,
        code: 'UNPUBLISHED',
        message: 'Lời giải cho câu hỏi này đang ở trạng thái biên tập/kiểm duyệt và chưa được xuất bản công khai.'
      };
    }

    // Closed / private exam protection: requires server-verified submission (never trust client isSubmitted)
    if (isPrivate) {
      const examCode = String((questionMeta && (questionMeta.ec || questionMeta.exam_code)) || '');
      if (!isLoggedIn()) {
        return {
          allowed: false,
          code: 'AUTH_REQUIRED',
          message: `Câu hỏi thuộc đề thi kín (${examCode}). Bạn cần đăng nhập và hoàn thành nộp bài thi trước khi xem lời giải.`
        };
      }
      const check = await verifyExamSubmissionOnServer(examCode);
      if (!check.verified) {
        return {
          allowed: false,
          code: 'SUBMISSION_REQUIRED',
          message: `Bạn chưa nộp bài thi mã ${examCode} trên hệ thống. Không thể truy cập lời giải đề thi kín trước khi nộp bài.`
        };
      }
    }

    return { allowed: true, reason: 'published' };
  }

  root.SolutionPermissions = {
    isAdmin,
    isTeacher,
    isLoggedIn,
    verifyExamSubmissionOnServer,
    recordSubmission,
    evaluateAccess
  };
})(typeof window !== 'undefined' ? window : globalThis);
