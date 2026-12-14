/* =====================================================================
   Heliora — Christmas Quest
   - Câu hỏi: data/christmas-quest.json (sửa ở đó, không sửa ở đây).
   - Tiến trình: localStorage 'hl_xmas_2026' = { v: 1, a: { <id câu>: <số thứ tự đáp án đã chọn, từ 0> } }.
   - Không gọi Supabase, không đọc hay ghi bất kỳ khóa điểm thi nào.
   ===================================================================== */
(function () {
  'use strict';
  var E = window.EduLang, Z = window.HelioraSeason, $ = function (i) { return document.getElementById(i); }, KEY = 'hl_xmas_2026';
  var L = function (o, h) { return E.L(o, h); }, main = $('xqMain'), tree = $('xqTree');
  var D = null, Q = [], A = {}, view = { k: 'map' }, saved = true;

  // chữ trong JSON là văn bản thường: thoát ký tự HTML trước, rồi mới đổi ^{ } và _{ }
  function F(s) { return E.esc(String(s)).replace(/\^\{([^}]{1,12})\}/g, '<sup>$1</sup>').replace(/_\{([^}]{1,12})\}/g, '<sub>$1</sub>'); }
  function M(o) { return L({ vi: F(o.vi), en: F(o.en) }, true); }
  function load() {
    var s = {}; try { s = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { }
    A = {}; Q.forEach(function (q) { var v = s.a && s.a[q.id]; if (Number.isInteger(v) && v >= 0 && v < q.options.length) A[q.id] = v; }); // bỏ qua dữ liệu lạ hoặc câu đã bị thay
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify({ v: 1, a: A })); saved = true; } catch (e) { saved = false; } }
  var did = function (q) { return q.id in A; }, ok = function (q) { return A[q.id] === q.answer - 1; };
  var count = function (l, f) { return l.filter(f).length; };
  var full = function (c) { return c.questions.every(did); }, isOpen = function (i) { return i === 0 || full(D.chapters[i - 1]) || D.chapters[i].questions.some(did); }; // tầng đã mở thì không khóa lại khi làm lại câu sai

  // ---------- Cây thông: 4 tầng × 5 bóng, thắp từ dưới lên ----------
  var TIER = [[505, 170, 30], [385, 136, 26], [275, 103, 22], [177, 70, 18]]; // y, nửa bề rộng, độ võng dây đèn
  function bulb(c, i) { var t = TIER[c], u = (i - 2) / 2; return [200 + u * t[1] * .8, t[0] + (1 - u * u) * t[2] - 16]; }
  function paintTree(cur) {
    var s = '<svg viewBox="0 0 400 600" role="img" aria-label="' + L({ vi: 'Cây thông: ' + count(Q, did) + ' trên 20 bóng đã thắp', en: 'Christmas tree: ' + count(Q, did) + ' of 20 bulbs answered' }) + '"><path class="tk" d="M186 540h28v44h-28z"/>';
    TIER.forEach(function (t, c) {
      var top = t[0] - [165, 145, 125, 110][c], w = t[1], y = t[0];
      s += '<path class="br' + (full(D.chapters[c]) ? ' lit' : '') + '" d="M200 ' + top + 'C' + (200 + w * .3) + ' ' + (y - 50) + ' ' + (200 + w * .7) + ' ' + (y - 14) + ' ' + (200 + w) + ' ' + y + 'Q' + (200 + w * .62) + ' ' + (y + 34) + ' 200 ' + (y + 34) + 'Q' + (200 - w * .62) + ' ' + (y + 34) + ' ' + (200 - w) + ' ' + y + 'C' + (200 - w * .7) + ' ' + (y - 14) + ' ' + (200 - w * .3) + ' ' + (y - 50) + ' 200 ' + top + 'Z"/>';
    });
    D.chapters.forEach(function (c, ci) {
      var a = bulb(ci, 0), m = bulb(ci, 2), b = bulb(ci, 4); s += '<path class="wr" d="M' + a + 'Q' + m[0] + ' ' + (2 * m[1] - a[1]) + ' ' + b + '"/>';
      c.questions.forEach(function (q, i) { var p = bulb(ci, i); s += '<g class="bu' + (did(q) ? ok(q) ? ' ok' : ' no' : '') + (q === cur ? ' cur' : '') + '" transform="translate(' + p + ')"><circle class="ha" r="17"/><circle class="co" r="6.5"/></g>'; });
    });
    s += '<path class="st' + (Q.every(did) ? ' on' : '') + '" d="M200 26l7 27 27 7-27 7-7 27-7-27-27-7 27-7z"/></svg>';
    tree.innerHTML = s; tree.classList.toggle('mini', view.k === 'q'); // điện thoại: cây nhỏ lại khi đang trả lời
  }

  // ---------- Màn hình ----------
  function say(t) { $('xqSay').textContent = t; }
  function firstOpen() { for (var i = 0; i < Q.length; i++) if (!did(Q[i])) return Q[i]; return null; }
  function map(focus) {
    view = { k: 'map' }; paintTree(firstOpen());
    var n = count(Q, did), r = count(Q, ok), done = n === Q.length, nx = firstOpen();
    main.innerHTML = '<h1>' + (done ? L({ vi: 'Cây thông đã sáng đèn', en: 'Your tree is lit' }, true) : 'Christmas Quest') + '</h1><p class="xq-lead">' +
      (done ? L({ vi: 'Bạn trả lời đúng ' + r + ' trên 20 câu. ' + (r === 20 ? 'Không sai câu nào!' : 'Bóng trắng là câu chưa đúng. Làm lại để đổi nó thành bóng vàng.'), en: 'You got ' + r + ' out of 20 right. ' + (r === 20 ? 'Not a single mistake!' : 'White bulbs are the ones you missed. Retry them to turn them gold.') }, true)
        : L({ vi: '20 câu đố, 20 bóng đèn. Trả lời đúng thì bóng sáng vàng, sai thì bóng sáng trắng. Thắp xong một tầng mới mở tầng trên.', en: '20 puzzles, 20 bulbs. A right answer glows gold, a wrong one glows white. Finish a tier to open the one above it.' }, true)) + '</p>' +
      '<div class="xq-act">' + (nx ? '<button type="button" class="b1" data-q="' + nx.id + '">' + (n ? L({ vi: 'Chơi tiếp câu ' + (Q.indexOf(nx) + 1), en: 'Continue with question ' + (Q.indexOf(nx) + 1) }) : L({ vi: 'Thắp bóng đầu tiên', en: 'Light the first bulb' })) + '</button>' : '') +
      (n > r ? '<button type="button" class="' + (nx ? 'b2' : 'b1') + '" data-redo>' + L({ vi: 'Làm lại ' + (n - r) + ' câu sai', en: 'Retry ' + (n - r) + ' missed' }) + '</button>' : '') + (n ? '<button type="button" class="b2" data-reset>' + L({ vi: 'Chơi lại từ đầu', en: 'Start over' }) + '</button>' : '') + '</div>' +
      '<ol class="xq-ch">' + D.chapters.map(function (c, i) {
        var m = count(c.questions, did), k = count(c.questions, ok), f = m === 5, op = isOpen(i);
        return '<li class="' + (f ? k >= 4 ? 'f g' : 'f' : op ? '' : 'lk') + '"><button type="button" data-c="' + i + '"' + (op ? '' : ' disabled') + '><i class="bd">' + badge(i) + '</i><span><b>' + M(c.title) + '</b><small>' + (f ? L({ vi: 'Huy hiệu ', en: 'Badge: ' }) + F(L(c.badge)) + (k >= 4 ? L({ vi: ', bản vàng', en: ', gold' }) : L({ vi: ', bản bạc. Đúng 4 câu để lên vàng', en: ', silver. Get 4 right for gold' })) : op ? M(c.intro) : L({ vi: 'Mở khi thắp xong tầng ', en: 'Opens after the ' }) + F(L(D.chapters[i - 1].title)) + L({ vi: '', en: ' tier' })) + '</small></span><em>' + (m ? k + '/5' : '') + '</em></button></li>';
      }).join('') + '</ol>' + (saved ? '' : '<p class="xq-warn">' + L({ vi: 'Trình duyệt đang chặn lưu trữ nên tiến trình sẽ mất khi đóng trang.', en: 'Your browser is blocking storage, so progress will be lost when you close this page.' }) + '</p>') +
      '<p class="xq-fine">' + L({ vi: 'Tiến trình lưu trên trình duyệt này. Quest không tính vào điểm thi.', en: 'Progress is stored in this browser. The quest never counts towards exam scores.' }) + '</p>';
    if (focus) go();
  }
  var BD = ['<path d="M12 3l2.6 6.4L21 12l-6.4 2.6L12 21l-2.6-6.4L3 12l6.4-2.6z"/>', '<path d="M4 8h11l3 6H6zM3 18h14c2.6 0 4-1.2 4-3M8 14v4M15 14v4"/>', '<path d="M9 11h6v10H9zM12 11V8.5M12 3c1.8 2 2.2 3 2.2 3.8a2.2 2.2 0 0 1-4.4 0C9.8 6 10.2 5 12 3z"/>', '<path d="M12 6.5C10 5 7 4.7 3.5 5v13c3.5-.3 6.5 0 8.5 1.5 2-1.5 5-1.8 8.5-1.5V5C17 4.7 14 5 12 6.5zM12 6.5v13"/>'];
  function badge(i) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + BD[i % BD.length] + '</svg>'; }
  function chapOf(q) { for (var i = 0; i < D.chapters.length; i++) if (D.chapters[i].questions.indexOf(q) >= 0) return i; }
  function go() { main.focus({ preventScroll: true }); var y = innerWidth < 900 ? tree.offsetTop - 8 : 0; scrollTo({ top: Math.max(0, y), behavior: 'auto' }); }

  function ask(q, list, focus) {
    var ci = chapOf(q), c = D.chapters[ci], n = Q.indexOf(q), done = did(q);
    view = { k: 'q', q: q, list: list || null }; paintTree(q);
    main.innerHTML = '<div class="xq-bar"><button type="button" class="xq-back" data-map>' + L({ vi: 'Về cây thông', en: 'Back to the tree' }) + '</button><span><b>' + F(L(c.title)) + '</b><span class="xq-dt" aria-hidden="true">' + c.questions.map(function (x) { return '<i class="' + (did(x) ? ok(x) ? 'ok' : 'no' : x === q ? 'cur' : '') + '"></i>'; }).join('') + '</span>' + (n + 1) + '/20</span></div>' +
      '<h2 class="xq-q" id="xqQ">' + M(q.q) + '</h2><div class="xq-o" role="group" aria-labelledby="xqQ">' + q.options.map(function (o, i) {
        var st = !done ? '' : i === q.answer - 1 ? ' ok' : i === A[q.id] ? ' no' : ' dim';
        var mark = !done ? '' : i === q.answer - 1 ? '<em>' + (i === A[q.id] ? L({ vi: 'Bạn chọn, đúng', en: 'Your answer, correct' }) : L({ vi: 'Đáp án đúng', en: 'Correct answer' })) + '</em>' : i === A[q.id] ? '<em>' + L({ vi: 'Bạn chọn', en: 'Your answer' }) + '</em>' : '';
        return '<button type="button" class="op' + st + '" data-o="' + i + '"' + (done ? ' aria-disabled="true"' : '') + '><kbd>' + 'ABCD'[i] + '</kbd><span>' + M(o) + mark + '</span></button>';
      }).join('') + '</div><div id="xqFb">' + (done ? feedback(q) : '') + '</div>';
    if (focus) go();
  }
  function nextOf() {
    if (view.list) { var l = view.list.slice(view.list.indexOf(view.q) + 1); return l.length ? { q: l[0], list: view.list } : null; }
    var i = Q.indexOf(view.q) + 1; for (; i < Q.length; i++) if (!did(Q[i])) return { q: Q[i] };
    var f = firstOpen(); return f ? { q: f } : null;
  }
  function feedback(q) {
    var good = ok(q), ci = chapOf(q), c = D.chapters[ci], nx = nextOf(), end = full(c) && (!nx || chapOf(nx.q) !== ci), k = count(c.questions, ok);
    var unlock = end ? '<div class="xq-un' + (k >= 4 ? ' g' : '') + '"><i class="bd">' + badge(ci) + '</i><p><b>' + L({ vi: 'Nhận huy hiệu ', en: 'Badge earned: ' }) + F(L(c.badge)) + '</b><br>' + L({ vi: 'Tầng ' + L(c.title) + ' đã sáng, đúng ' + k + '/5. ', en: 'The ' + L(c.title) + ' tier is lit, ' + k + '/5 right. ' }) + (nx && !view.list && !D.chapters[chapOf(nx.q)].questions.some(did) ? L({ vi: 'Tầng ' + L(D.chapters[chapOf(nx.q)].title) + ' vừa mở.', en: 'The ' + L(D.chapters[chapOf(nx.q)].title) + ' tier is now open.' }) : '') + '</p></div>' : '';
    return '<div class="xq-fb ' + (good ? 'ok' : 'no') + '"><h3>' + (good ? L({ vi: 'Đúng rồi', en: 'Correct' }) : L({ vi: 'Chưa đúng', en: 'Not quite' })) + '</h3><p>' + M(q.explain) + '</p></div>' + unlock +
      '<button type="button" class="b1" data-next>' + (nx ? L({ vi: 'Câu tiếp theo', en: 'Next question' }) : L({ vi: 'Xem cây thông', en: 'See your tree' })) + '</button>';
  }
  function pick(i) {
    var q = view.q; if (view.k !== 'q' || did(q) || i >= q.options.length) return;
    var before = Q.every(did); A[q.id] = i; save(); ask(q, view.list);
    if (!before && full(D.chapters[chapOf(q)]) && Z) Z.gust(); // tuyết rơi dày hơn một chút khi xong một tầng
    say(L(ok(q) ? { vi: 'Đúng rồi', en: 'Correct' } : { vi: 'Chưa đúng. Đáp án đúng là ' + 'ABCD'[q.answer - 1], en: 'Not quite. The correct answer is ' + 'ABCD'[q.answer - 1] }) + '. ' + L(q.explain).replace(/[\^_]\{([^}]+)\}/g, '$1'));
    var b = main.querySelector('[data-next]'); b.focus({ preventScroll: true }); var r = $('xqFb').getBoundingClientRect(), room = innerHeight - (innerWidth < 1024 ? 76 : 16);
    if (r.bottom > room) scrollBy({ top: Math.min(r.bottom - room, r.top - 70), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }
  function next() { var n = nextOf(); if (n) ask(n.q, n.list, true); else map(true); }
  function redo() { var w = Q.filter(function (q) { return did(q) && !ok(q); }); if (!w.length) return; w.forEach(function (q) { delete A[q.id]; }); save(); ask(w[0], w, true); }

  main.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return; var d = b.dataset;
    if ('o' in d) pick(+d.o); else if ('next' in d) next(); else if ('map' in d) map(true); else if ('redo' in d) redo();
    else if ('q' in d) ask(Q.filter(function (q) { return q.id === d.q; })[0], null, true);
    else if ('c' in d) { var c = D.chapters[+d.c].questions; ask(c.filter(function (q) { return !did(q); })[0] || c[0], full(D.chapters[+d.c]) ? c : null, true); }
    else if ('reset' in d) { if (confirm(L({ vi: 'Xóa tiến trình Christmas Quest trên máy này và chơi lại từ đầu?', en: 'Clear your Christmas Quest progress on this device and start over?' }))) { A = {}; save(); map(true); } }
    else if ('retry' in d) start();
  });
  document.addEventListener('keydown', function (e) {
    if (view.k !== 'q' || e.ctrlKey || e.altKey || e.metaKey || e.repeat || document.documentElement.classList.contains('hl-open')) return;
    var i = 'abcd'.indexOf(e.key.toLowerCase()); if (e.key.length !== 1) return; if (i < 0) i = '1234'.indexOf(e.key); if (i >= 0) { e.preventDefault(); pick(i); }
  });
  E.onChange(function () { if (!D) return closed ? shut() : 0; if (view.k === 'q') ask(view.q, view.list); else map(); });

  // ---------- Khởi động ----------
  var closed = false;
  function shut() { tree.hidden = true; main.innerHTML = '<h1>Christmas Quest</h1><p class="xq-lead">' + L({ vi: 'Mùa Giáng sinh này đã khép lại. Bạn vẫn có thể làm đề và chạy mô phỏng như mọi ngày.', en: 'This Christmas season has ended. Practice exams and simulations are open as always.' }, true) + '</p><div class="xq-act"><a class="b1" href="index.html">' + L({ vi: 'Về trang chủ', en: 'Go to the home page' }) + '</a></div>'; }
  function start() {
    fetch('data/christmas-quest.json?v=1').then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (d) {
      D = d; Q = []; d.chapters.forEach(function (c) { Q = Q.concat(c.questions); }); load(); map();
    }).catch(function () { main.innerHTML = '<h1>Christmas Quest</h1><p class="xq-lead">' + L({ vi: 'Chưa tải được câu hỏi. Kiểm tra mạng rồi thử lại.', en: 'The questions did not load. Check your connection and try again.' }) + '</p><div class="xq-act"><button type="button" class="b1" data-retry>' + L({ vi: 'Tải lại câu hỏi', en: 'Reload questions' }) + '</button></div>'; });
  }
  if (Z && !Z.active) { closed = true; shut(); } else start();
})();
