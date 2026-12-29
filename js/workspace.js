/* Heliora — phần giao diện dùng chung của không gian làm việc (HLUI):
   hộp hỏi, thông báo, thực đơn phòng thi, câu đang xem, trạng thái phiếu, phím mũi tên trên phiếu tô.
   Không giữ đáp án, không chấm điểm: mọi dữ liệu thi nằm trong app.js. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var calm = function () { return matchMedia('(prefers-reduced-motion: reduce)').matches; };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); };

  /* ---------- Hộp hỏi ---------- */
  var openBox = null, ghost = false;
  // Bấm đúp nút trong hộp: cú bấm thứ hai không được rơi xuống thứ nằm phía sau
  document.addEventListener('click', function (e) {
    if (!e.isTrusted) return;
    if (ghost && e.detail > 1) { e.preventDefault(); e.stopPropagation(); } else ghost = false;
  }, true);
  function ask(o) {
    closeAsk();
    return new Promise(function (done) {
      var d = document.createElement('dialog');
      d.className = 'hl-ask' + (o.tone === 'bad' ? ' bad' : '');
      d.setAttribute('aria-labelledby', 'hlAskT');
      d.innerHTML = '<h2 id="hlAskT">' + esc(o.title) + '</h2>' + (o.text ? '<p>' + esc(o.text) + '</p>' : '') + (o.html || '') +
        '<div class="hl-ask-b"><button type="button" class="hl-b" data-no>' + esc(o.cancel || 'Hủy') + '</button><button type="button" class="hl-b go" data-ok>' + esc(o.ok || 'Đồng ý') + '</button></div>';
      var over = false;
      var end = function (v) {
        if (over) return; over = true; ghost = true;
        if (openBox === box) openBox = null;
        if (d.open) d.close();
        d.remove(); done(v);
      };
      var box = openBox = { end: end };
      d.addEventListener('close', function () { end(false); });
      var ready = false; // cú bấm thứ hai của lần bấm đúp mở hộp không được tính là trả lời
      d.addEventListener('click', function (e) {
        if (e.isTrusted && e.detail > 1 && !ready) return;
        ready = true;
        if (e.target === d) return end(false);
        var b = e.target.closest('button'); if (!b) return;
        if (b.hasAttribute('data-ok')) end(true);
        else if (b.hasAttribute('data-no')) end(false);
        else if (b.dataset.jump) { end(false); window.scrollToQuestion(b.dataset.jump); }
      });
      (document.fullscreenElement || document.body).appendChild(d);
      d.showModal();
      d.querySelector(o.tone === 'bad' ? '[data-no]' : '[data-ok]').focus();
    });
  }
  function closeAsk() { if (openBox) openBox.end(false); }

  function clock(s) { s = Math.max(0, s | 0); return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); }
  function askSubmit(items, left) {
    var main = items.filter(function (i) { return i.part !== 4; }), essay = items.filter(function (i) { return i.part === 4; });
    var todo = main.filter(function (i) { return !i.isAnswered; }), bad = main.filter(function (i) { return i.isInvalid; }), flags = items.filter(function (i) { return i.isFlagged; }).length;
    var row = function (k, v, c) { return '<div class="' + (c || '') + '"><dt>' + k + '</dt><dd>' + v + '</dd></div>'; };
    var html = '<dl class="hl-sum">' + row('Tổng số câu', main.length) + row('Đã trả lời', main.length - todo.length) + row('Chưa trả lời', todo.length, todo.length ? 'warn' : '') +
      row('Đã đánh dấu', flags) + row('Thời gian còn lại', clock(left)) + '</dl>' +
      (essay.length ? '<p class="hl-sub">Phần tự luận không tính vào điểm máy chấm, bạn tự chấm theo đáp án sau khi nộp.</p>' : '') +
      (bad.length ? '<p class="hl-sub warn">Có câu trả lời ngắn chưa phải một số hợp lệ.</p>' : '') +
      (todo.length ? '<button type="button" class="hl-link" data-jump="' + todo[0].anchorId + '">Tới câu chưa trả lời đầu tiên</button>' : '');
    return ask({ title: todo.length ? 'Nộp khi còn câu trống?' : 'Nộp bài và chấm điểm?', text: 'Sau khi nộp bạn không sửa được đáp án.', html: html, ok: 'Nộp bài', cancel: 'Làm tiếp' });
  }

  /* ---------- Thông báo: một chỗ duy nhất, không đè lên đề, đồng hồ hay phiếu ---------- */
  var noteTimer = 0;
  function note(msg, bad) {
    var text = String(msg).replace(/<[^>]*>/g, '').replace(/[\p{Extended_Pictographic}\u{FE0F}\u{200D}]/gu, '').replace(/\s+/g, ' ').trim();
    var room = $('examRoomScreen'), bar = $('xrNote');
    var inBar = bar && room && !room.classList.contains('hidden') && innerWidth >= 1024 && bar.offsetWidth > 190;
    var el = inBar ? bar : $('hlNote');
    if (!el) { el = document.createElement('div'); el.id = 'hlNote'; el.setAttribute('role', 'status'); el.setAttribute('aria-live', 'polite'); document.body.appendChild(el); }
    [bar, $('hlNote')].forEach(function (x) { if (x && x !== el) x.classList.remove('on'); });
    el.textContent = text; el.title = inBar ? text : '';
    el.classList.toggle('bad', !!bad); el.classList.add('on');
    clearTimeout(noteTimer);
    noteTimer = setTimeout(function () { el.classList.remove('on'); }, Math.min(7000, 2200 + text.length * 35));
  }

  /* ---------- Thanh câu hỏi: đánh dấu câu đang xem theo vị trí cuộn ---------- */
  var items = [], pinned = '', pinTimer = 0, queued = false, last = '';
  function sync() {
    queued = false;
    var bar = $('examQuestionNavBar'), paper = $('examPaperContainer');
    if (!bar || !paper || !bar.offsetWidth) return;
    var id = pinned;
    if (!id) {
      var y = paper.getBoundingClientRect().top + 90, list = paper.querySelectorAll('.question-item:not(.hidden)');
      for (var i = 0; i < list.length; i++) { if (list[i].getBoundingClientRect().top > y && id) break; id = list[i].id; }
    }
    bar.querySelectorAll('[data-now]').forEach(function (p) { if (p.dataset.navTarget !== id) { delete p.dataset.now; p.removeAttribute('aria-current'); } });
    var pill = id && bar.querySelector('[data-nav-target="' + id + '"]');
    if (!pill) return;
    pill.dataset.now = ''; pill.setAttribute('aria-current', 'true');
    var strip = pill.closest('.nv-s'), a = strip.getBoundingClientRect(), b = pill.getBoundingClientRect();
    if (id !== last || b.left < a.left || b.right > a.right) strip.scrollTo({ left: strip.scrollLeft + b.left - a.left - (a.width - b.width) / 2, behavior: calm() || !last ? 'auto' : 'smooth' });
    last = id;
  }
  function queue() { if (!queued) { queued = true; requestAnimationFrame(sync); } }
  function nav(built, list) { items = list || items; if (built) last = ''; sync(); omr(); }
  function pin(id) { pinned = id; sync(); clearTimeout(pinTimer); pinTimer = setTimeout(function () { pinned = ''; }, 900); }

  /* ---------- Trạng thái phiếu trả lời ---------- */
  function omr() {
    var st = window.OMR_APP && window.OMR_APP.state, el = $('omrStatus');
    if (!st || !el) return;
    var d = [0, 1, 2, 3].filter(function (i) { return st.omrState.codeDigits[i]; }).length;
    var main = items.filter(function (i) { return i.part !== 4; }), todo = main.filter(function (i) { return !i.isAnswered; }).length, bad = main.some(function (i) { return i.isInvalid; });
    var r = st.isSubmitted ? ['done', 'Đã chấm. Ô viền xanh là đáp án đúng.']
      : !st.omrState.isCodeUnlocked ? (d === 0 ? ['wait', 'Chờ tô mã đề'] : d < 4 ? ['wait', 'Đã tô ' + d + '/4 số mã đề'] : ['bad', 'Mã vừa tô chưa khớp mã được phát'])
      : bad ? ['bad', 'Có câu trả lời ngắn chưa hợp lệ'] : todo ? ['ok', 'Đã khớp mã đề, còn ' + todo + ' câu'] : ['ready', 'Đã trả lời hết, sẵn sàng nộp'];
    el.dataset.s = r[0];
    if (el.textContent !== r[1]) el.textContent = r[1];
  }

  /* ---------- Bàn phím ---------- */
  var KEY = ['data-p1-qid', 'data-p2-qid', 'data-p3-paper-bubble', 'data-p3-paper-clear', 'data-opt', 'data-stmt', 'data-val', 'data-col'];
  document.addEventListener('click', function (e) {
    // Câu vừa trả lời được vẽ lại: trả con trỏ bàn phím về đúng nút đó
    var t = e.target.closest && e.target.closest('#examQuestions :is(.option-item, .p2-toggle-btn, [data-p3-paper-bubble], [data-p3-paper-clear])');
    if (!t || document.activeElement !== t) return;
    var sel = KEY.filter(function (k) { return t.hasAttribute(k); }).map(function (k) { return '[' + k + '="' + CSS.escape(t.getAttribute(k)) + '"]'; }).join('');
    setTimeout(function () {
      if (t.isConnected || (document.activeElement && document.activeElement !== document.body)) return;
      var n = document.querySelector('#examQuestions ' + sel); if (n) n.focus({ preventScroll: true });
    }, 0);
  }, true);

  document.addEventListener('keydown', function (e) {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    var t = e.target; if (!t.closest) return;
    if ((e.key === 'Enter' || e.key === ' ') && t.classList.contains('option-item')) { e.preventDefault(); t.click(); return; }
    var dx = { ArrowLeft: -1, ArrowRight: 1 }[e.key] || 0, dy = { ArrowUp: -1, ArrowDown: 1 }[e.key] || 0;
    if (!dx && !dy) return;
    var menu = t.closest('#xrMenu');
    if (menu && dy) { e.preventDefault(); var bs = [].filter.call(menu.querySelectorAll('button'), function (b) { return b.offsetWidth; }), n = bs[(bs.indexOf(t) + dy + bs.length) % bs.length]; if (n) n.focus(); return; }
    if (!t.matches('.omr-bubble, .omr-bubble-sm')) return;
    e.preventDefault();
    var upright = t.closest('.mx-c, .p3-c'), line = upright || t.closest('.om-r, .om-2r'), along = upright ? dy : dx, across = upright ? dx : dy;
    if (!line) return;
    var cells = function (g) { return [].slice.call(g.children).filter(function (c) { return c.matches('button.omr-bubble, button.omr-bubble-sm, .p3-x'); }); };
    var here = cells(line), i = here.indexOf(t), to = null;
    if (along) { for (i += along; here[i]; i += along) if (here[i].tagName === 'BUTTON' && !here[i].disabled) { to = here[i]; break; } }
    else { var g = line; while ((g = across > 0 ? g.nextElementSibling : g.previousElementSibling)) { if (!g.matches('.mx-c, .p3-c, .om-r, .om-2r')) continue; to = cells(g)[i]; if (to && to.tagName !== 'BUTTON') to = null; break; } }
    if (to) to.focus();
  });

  /* ---------- Khởi tạo ---------- */
  function init() {
    var paper = $('examPaperContainer'); if (paper) paper.addEventListener('scroll', queue, { passive: true });
    addEventListener('resize', queue, { passive: true });
    var btn = $('xrMenuBtn'), menu = $('xrMenu');
    if (btn && menu) {
      var set = function (on) { menu.hidden = !on; btn.setAttribute('aria-expanded', String(on)); };
      btn.addEventListener('click', function () { set(menu.hidden); if (!menu.hidden) { var f = [].filter.call(menu.querySelectorAll('button'), function (b) { return b.offsetWidth; })[0]; if (f) f.focus(); } });
      document.addEventListener('click', function (e) { if (!menu.hidden && !e.target.closest('.xr-more')) set(false); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !menu.hidden) { set(false); btn.focus(); } });
      menu.addEventListener('click', function (e) { if (e.target.closest('[data-close]')) set(false); });
    }
    var fold = $('omrFoldBtn');
    if (fold) fold.addEventListener('click', function () {
      var shut = $('omrIdCard').classList.toggle('shut');
      fold.setAttribute('aria-expanded', String(!shut)); fold.textContent = shut ? 'Mở khung tô' : 'Thu gọn';
    });
  }
  window.HLUI = { ask: ask, askSubmit: askSubmit, closeAsk: closeAsk, note: note, nav: nav, sync: queue, pin: pin, omr: omr };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
