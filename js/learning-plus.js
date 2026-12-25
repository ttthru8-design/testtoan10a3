/* =====================================================================
   Heliora — Learning Plus (3 tính năng MVP, CHỈ dùng dữ liệu thật)
   1. Lịch ôn lặp lại cho Sổ Ôn Tập (Leitner: 1-2-4-7-15-30 ngày)
   2. Nhật ký lỗi: học sinh TỰ gắn loại lỗi + ghi chú cho từng câu sai
      (hệ thống không tự đoán loại lỗi vì không có dữ liệu bước làm bài)
   3. Bảng tiến độ theo môn từ lịch sử làm bài thật (omr_exam_history)
   Lưu cục bộ ở khoá riêng 'edu_lp_v1' — KHÔNG đổi cấu trúc Sổ Ôn Tập,
   lịch sử thi hay dữ liệu Supabase.
   ===================================================================== */
(function () {
  'use strict';
  var LS = 'edu_lp_v1';
  var INTERVALS = [1, 2, 4, 7, 15, 30];
  var TAGS = [
    ['concept', 'Kiến thức'], ['formula', 'Công thức'], ['sign', 'Dấu'], ['transform', 'Biến đổi'],
    ['unit', 'Đơn vị'], ['condition', 'Điều kiện'], ['calc', 'Bấm máy / tính'], ['read', 'Đọc đề']
  ];
  var TAGNAME = {}; TAGS.forEach(function (t) { TAGNAME[t[0]] = t[1]; });
  var data = load();
  function load() { try { var d = JSON.parse(localStorage.getItem(LS) || '{}'); d.items = d.items || {}; return d; } catch (e) { return { items: {} }; } }
  function save() { try { localStorage.setItem(LS, JSON.stringify(data)); } catch (e) { } }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function today() { var d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function addDays(n) { var d = new Date(); d.setDate(d.getDate() + n); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function vnDate(iso) { var p = iso.split('-'); return p[2] + '/' + p[1]; }
  function rec(key) { return data.items[key] || null; }
  function ensure(key) { if (!data.items[key]) data.items[key] = { box: 0, due: today(), reviews: 0, tags: [], note: '' }; return data.items[key]; }
  function isDue(key) { var r = rec(key); return !r || r.due <= today(); }
  function dueCount(list) { return (list || []).filter(function (x) { return isDue(x.key); }).length; }

  // ---------------- 1 + 2: trang trí Sổ Ôn Tập ----------------
  function slotHtml(key) {
    var r = rec(key), due = !r || r.due <= today(), t = today();
    var when = !r ? 'Chưa ôn lần nào — nên ôn hôm nay' : (r.due < t ? 'Quá hạn ôn (từ ' + vnDate(r.due) + ')' : r.due === t ? 'Đến hạn ôn hôm nay' : 'Lần ôn tới: ' + vnDate(r.due));
    var tags = (r && r.tags) || [];
    return '<div class="lp-box' + (due ? ' lp-due' : '') + '">' +
      '<div class="lp-line"><span class="lp-when">' + esc(when) + (r ? ' · đã ôn ' + r.reviews + ' lần' : '') + '</span>' +
      '<span class="lp-acts"><button type="button" data-lp="ok">✓ Nhớ rồi</button><button type="button" data-lp="again">↺ Chưa nhớ</button></span></div>' +
      '<div class="lp-tagline"><span class="lp-cap">Mình sai vì:</span>' + TAGS.map(function (tg) {
        var on = tags.indexOf(tg[0]) >= 0;
        return '<button type="button" class="lp-tag" data-lp="tag" data-tag="' + tg[0] + '" aria-pressed="' + on + '">' + tg[1] + '</button>';
      }).join('') + '</div>' +
      '<input type="text" class="lp-note" maxlength="200" placeholder="Ghi chú của mình (vì sao sai, cần nhớ gì)…" value="' + esc(r ? r.note : '') + '">' +
      '</div>';
  }
  function topHtml(list) {
    var due = dueCount(list), counts = {};
    list.forEach(function (x) { var r = rec(x.key); if (r) r.tags.forEach(function (t) { counts[t] = (counts[t] || 0) + 1; }); });
    var top = Object.keys(counts).sort(function (a, b) { return counts[b] - counts[a]; }).slice(0, 3);
    return '<div class="lp-top"><b>Đến hạn ôn hôm nay: ' + due + '/' + list.length + ' câu</b>' +
      (top.length ? '<span>· Lỗi bạn hay gặp nhất: ' + top.map(function (t) { return esc(TAGNAME[t]) + ' (' + counts[t] + ')'; }).join(', ') + '</span>' : '<span>· Gắn nhãn "Mình sai vì…" để biết lỗi hay gặp.</span>') +
      '</div>';
  }
  function decorate(body, list) {
    if (!body) return;
    var top = body.querySelector('#lpNotebookTop');
    if (top) top.innerHTML = topHtml(list || []);
    body.querySelectorAll('.lp-slot').forEach(function (s) { s.innerHTML = slotHtml(s.getAttribute('data-lp-key')); });
    if (body.__lpBound) return;
    body.__lpBound = true;
    body.addEventListener('click', function (e) {
      var b = e.target.closest('[data-lp]'); if (!b) return;
      var slot = b.closest('.lp-slot'); if (!slot) return;
      var key = slot.getAttribute('data-lp-key'), r = ensure(key), a = b.getAttribute('data-lp');
      if (a === 'ok') { r.box = Math.min(INTERVALS.length - 1, r.box + (r.reviews ? 1 : 0)); r.due = addDays(INTERVALS[r.box]); r.reviews++; r.last = today(); }
      if (a === 'again') { r.box = 0; r.due = addDays(1); r.reviews++; r.last = today(); }
      if (a === 'tag') { var t = b.getAttribute('data-tag'), i = r.tags.indexOf(t); if (i >= 0) r.tags.splice(i, 1); else r.tags.push(t); }
      save();
      slot.innerHTML = slotHtml(key);
      var tp = body.querySelector('#lpNotebookTop');
      if (tp && window.StudyHub && window.StudyHub.getNotebook) tp.innerHTML = topHtml(window.StudyHub.getNotebook());
    });
    body.addEventListener('change', function (e) {
      var inp = e.target.closest('.lp-note'); if (!inp) return;
      var slot = inp.closest('.lp-slot'); if (!slot) return;
      var r = ensure(slot.getAttribute('data-lp-key')); r.note = inp.value.slice(0, 200); save();
    });
  }

  // ---------------- 3: Bảng tiến độ ----------------
  var SUBJ = [['Toán', 'math', '#22d3ee'], ['Vật lí', 'physics', '#fbbf24'], ['Hóa học', 'chemistry', '#4fd1c5'], ['Sinh học', 'biology', '#9bd88a'], ['Tiếng Anh', 'english', '#34d399'], ['Ngữ văn', 'literature', '#fb7185'], ['Lịch sử', 'history', '#d8c08a']];
  function spark(scores, color) {
    if (scores.length < 2) return '<span class="lp-sm">Cần ít nhất 2 bài để vẽ xu hướng</span>';
    var W = 180, H = 40, max = 10, n = scores.length;
    var pts = scores.map(function (s, i) { return (i / (n - 1) * W).toFixed(1) + ',' + (H - Math.max(0, Math.min(max, s)) / max * H).toFixed(1); }).join(' ');
    return '<svg class="lp-spark" viewBox="-2 -2 ' + (W + 4) + ' ' + (H + 4) + '" role="img" aria-label="Điểm ' + n + ' bài gần nhất: ' + scores.join(', ') + '"><polyline fill="none" stroke="' + color + '" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" points="' + pts + '"/></svg>';
  }
  function num(x) { return (Math.round(x * 100) / 100).toString().replace('.', ','); }
  function dashHtml() {
    var hist = (window.StudyHub && window.StudyHub.getHistory) ? window.StudyHub.getHistory() : [];
    var nb = (window.StudyHub && window.StudyHub.getNotebook) ? window.StudyHub.getNotebook() : [];
    var cards = SUBJ.map(function (s) {
      var rows = hist.filter(function (h) { return h.subject === s[0] && isFinite(+h.score); }).slice().reverse(); // cũ → mới
      var sc = rows.map(function (h) { return +h.score; });
      var nbS = nb.filter(function (x) { return x.subject === s[1]; });
      if (!sc.length && !nbS.length) return '<div class="lp-card lp-empty" style="--c:' + s[2] + '"><div class="lp-ch">' + s[0] + '</div><div class="lp-sm">Chưa có bài làm nào trên thiết bị này.</div></div>';
      var avg = sc.length ? sc.reduce(function (a, b) { return a + b; }, 0) / sc.length : null;
      var trend = '';
      if (sc.length >= 6) {
        var a3 = sc.slice(-3), p3 = sc.slice(-6, -3), d = a3.reduce(function (a, b) { return a + b; }, 0) / 3 - p3.reduce(function (a, b) { return a + b; }, 0) / 3;
        trend = '<div class="lp-sm">3 bài gần nhất so với 3 bài trước: <b>' + (d >= 0 ? '+' : '−') + num(Math.abs(d)) + '</b> điểm TB</div>';
      } else if (sc.length) trend = '<div class="lp-sm">Cần ≥ 6 bài để so sánh xu hướng (hiện có ' + sc.length + ').</div>';
      return '<div class="lp-card" style="--c:' + s[2] + '"><div class="lp-ch">' + s[0] + '</div>' +
        '<div class="lp-kpis"><div><b>' + sc.length + '</b><span>bài đã làm</span></div><div><b>' + (avg == null ? '--' : num(avg)) + '</b><span>điểm TB</span></div><div><b>' + (sc.length ? num(Math.max.apply(null, sc)) : '--') + '</b><span>cao nhất</span></div><div><b>' + dueCount(nbS) + '/' + nbS.length + '</b><span>câu cần ôn</span></div></div>' +
        spark(sc.slice(-10), s[2]) + trend + '</div>';
    }).join('');
    var counts = {}; nb.forEach(function (x) { var r = rec(x.key); if (r) r.tags.forEach(function (t) { counts[t] = (counts[t] || 0) + 1; }); });
    var tagKeys = Object.keys(counts).sort(function (a, b) { return counts[b] - counts[a]; });
    var maxC = tagKeys.length ? counts[tagKeys[0]] : 1;
    var tagsHtml = tagKeys.length ? tagKeys.map(function (t) { return '<div class="lp-bar"><span>' + esc(TAGNAME[t]) + '</span><i style="width:' + Math.round(counts[t] / maxC * 100) + '%"></i><b>' + counts[t] + '</b></div>'; }).join('') :
      '<div class="lp-sm">Chưa có nhãn lỗi. Trong Sổ Ôn Tập, chọn "Mình sai vì…" cho từng câu để thấy bức tranh lỗi của bạn.</div>';
    return '<div class="lp-grid">' + cards + '</div>' +
      '<div class="lp-sec"><div class="lp-ch">Loại lỗi bạn tự ghi nhận</div>' + tagsHtml + '</div>' +
      '<div class="lp-foot"><button type="button" class="lp-btn" data-lpd="review">Ôn các câu đến hạn (' + dueCount(nb) + ')</button>' +
      '<span class="lp-sm">Số liệu lấy từ lịch sử làm bài & Sổ Ôn Tập trên thiết bị này. Không ước đoán năng lực hay xác suất.</span></div>';
  }
  var modal;
  function openDash() {
    if (!modal) {
      modal = document.createElement('div');
      modal.className = 'lp-modal'; modal.hidden = true;
      modal.innerHTML = '<div class="lp-dialog" role="dialog" aria-modal="true" aria-labelledby="lpDashTitle"><div class="lp-head"><h2 id="lpDashTitle">Tiến độ học tập</h2><button type="button" class="lp-x" aria-label="Đóng">✕</button></div><div class="lp-body"></div></div>';
      document.body.appendChild(modal);
      modal.addEventListener('click', function (e) {
        if (e.target === modal || e.target.closest('.lp-x')) closeDash();
        if (e.target.closest('[data-lpd="review"]')) { closeDash(); if (window.StudyHub) { window.StudyHub.openReviewModal(); window.StudyHub.setNotebookFilter('due'); } }
      });
      modal.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeDash(); });
    }
    modal.querySelector('.lp-body').innerHTML = dashHtml();
    modal.hidden = false;
    modal.querySelector('.lp-x').focus();
  }
  function closeDash() { if (modal) modal.hidden = true; var b = document.getElementById('lpDashBtn'); if (b) b.focus(); }

  function addEntry() {
    var hb = document.getElementById('viewHistoryBtn');
    if (!hb || document.getElementById('lpDashBtn')) return;
    var b = document.createElement('button');
    b.type = 'button'; b.id = 'lpDashBtn'; b.className = hb.className; b.title = 'Tiến độ học tập theo môn, câu cần ôn, loại lỗi';
    b.innerHTML = '<span aria-hidden="true"></span><span>Tiến độ</span>';
    b.addEventListener('click', openDash);
    hb.parentNode.insertBefore(b, hb.nextSibling);
  }

  window.LearningPlus = { isDue: isDue, dueCount: dueCount, decorate: decorate, openDashboard: openDash, _data: function () { return JSON.parse(JSON.stringify(data)); } };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', addEntry); else addEntry();
})();
