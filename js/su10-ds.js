/* Heliora — Lịch sử 10: mục "Luyện Đúng/Sai" (chỉ câu Đúng/Sai, 56 câu phủ đủ 6 chủ đề).
   Dữ liệu: data/history10_ds.js (sinh bởi tools/lich-su/build-ds.node.js).
   Lưu riêng tại localStorage edu_su10_ds_v1 để không đụng dữ liệu 10 đề thi thử (edu_su10_v1).
   Địa chỉ: #ds (chọn chế độ & lọc) · #ds=1..6 (chủ đề) · #ds=all (trộn tất cả) · #ds=weak (câu hay sai) */
(function () {
  'use strict';
  var D = window.SU10_DS;
  if (!D || !Array.isArray(D.items)) return;

  var E = window.EduLang;
  var L = function (o) { return E.L(o, true); };
  var P = function (o) { return E.L(o); };
  var esc = E.esc;
  var $ = function (i) { return document.getElementById(i); };

  var KEY = 'edu_su10_ds_v1';
  var SCALE = [0, 0.1, 0.25, 0.5, 1];
  var CATS = [
    { id: 'de_cuong', label: { vi: 'Đề cương', en: 'Study guide' } },
    { id: 'bo_sung', label: { vi: 'Bổ sung', en: 'Supplemental' } },
    { id: 'mo_rong', label: { vi: 'Mở rộng', en: 'Extended' } }
  ];
  var ITEMS = D.items;
  var BY_ID = {};
  ITEMS.forEach(function (q) { BY_ID[q.id] = q; });

  var S = load();
  var active = null; // { mode: '1'..'6'|'all'|'weak', title, q, val, shown, lastRes, sessionPts, sessionN, ... }

  function blankState() {
    return {
      filters: { de_cuong: true, bo_sung: true, mo_rong: true },
      mastered: {},
      need: {},
      wrong: {},
      attempts: {},
      lastPts: {},
      sessions: {}
    };
  }
  function load() {
    var s;
    try { s = JSON.parse(localStorage.getItem(KEY)); } catch (e) { }
    var base = blankState();
    if (!s || typeof s !== 'object') return base;
    if (s.filters && typeof s.filters === 'object') {
      CATS.forEach(function (c) { base.filters[c.id] = s.filters[c.id] !== false; });
      if (!CATS.some(function (c) { return base.filters[c.id]; })) {
        base.filters = { de_cuong: true, bo_sung: true, mo_rong: true };
      }
    }
    ['mastered', 'need', 'wrong', 'attempts', 'lastPts', 'sessions'].forEach(function (k) {
      if (s[k] && typeof s[k] === 'object') base[k] = s[k];
    });
    return base;
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { }
  }
  function say(t) {
    var el = $('suSay');
    if (!el) return;
    el.textContent = '';
    setTimeout(function () { el.textContent = t; }, 30);
  }
  function num(x) {
    return String(Math.round(x * 100) / 100).replace('.', E.mode === 'en' ? '.' : ',');
  }
  function mix(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)), t = a[i];
      a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function filterSig() {
    return CATS.filter(function (c) { return S.filters[c.id]; }).map(function (c) { return c.id; }).join(',');
  }
  function catInfo(cat) {
    return CATS.filter(function (c) { return c.id === cat; })[0] || CATS[1];
  }
  function badge(cat) {
    return '<span class="su-cat" data-cat="' + esc(cat) + '">' + L(catInfo(cat).label) + '</span>';
  }
  function srcHtml(q, mark) {
    var t = esc(q.full || q.cut);
    return mark ? t.replace(/\[\[/g, '<mark>').replace(/\]\]/g, '</mark>') : t.replace(/\[\[|\]\]/g, '');
  }
  function countCorrect(q, v) {
    return q.y.reduce(function (n, y, i) { return n + (v && v[i] === y[1] ? 1 : 0); }, 0);
  }
  function poolFor(mode, useFilter) {
    var list = ITEMS.filter(function (q) {
      if (useFilter && !S.filters[q.cat]) return false;
      if (mode === 'all') return true;
      if (mode === 'weak') return (S.wrong[q.id] || 0) > 0;
      return String(q.t) === String(mode);
    });
    if (mode === 'weak') {
      list.sort(function (a, b) {
        var am = S.mastered[a.id] ? 1 : 0, bm = S.mastered[b.id] ? 1 : 0;
        if (am !== bm) return am - bm;
        var dw = (S.wrong[b.id] || 0) - (S.wrong[a.id] || 0);
        if (dw !== 0) return dw;
        return a.t - b.t;
      });
    }
    return list;
  }
  function countMastered(list) {
    return list.reduce(function (n, q) { return n + (S.mastered[q.id] ? 1 : 0); }, 0);
  }
  function catBreakdown(list) {
    var c = { de_cuong: 0, bo_sung: 0, mo_rong: 0 };
    list.forEach(function (q) { c[q.cat] = (c[q.cat] || 0) + 1; });
    return c;
  }
  function breakdownText(list) {
    var c = catBreakdown(list), parts = [];
    if (c.de_cuong) parts.push(P({ vi: c.de_cuong + ' đề cương', en: c.de_cuong + ' guide' }));
    if (c.bo_sung) parts.push(P({ vi: c.bo_sung + ' bổ sung', en: c.bo_sung + ' supplemental' }));
    if (c.mo_rong) parts.push(P({ vi: c.mo_rong + ' mở rộng', en: c.mo_rong + ' extended' }));
    return parts.join(' · ');
  }
  function pct(done, total) {
    return total ? Math.round((done / total) * 100) : 0;
  }

  /* ───────── Bộ lọc nhãn ───────── */
  function filterBar() {
    var totAll = ITEMS.length;
    var activeCount = poolFor('all', true).length;
    return '<div class="su-ds-filters" role="group" aria-label="' + P({ vi: 'Lọc nhóm câu Đúng/Sai', en: 'Filter true/false question groups' }) + '">' +
      '<span class="su-ds-flbl">' + L({ vi: 'Lọc câu hỏi', en: 'Filter' }) + '</span>' +
      CATS.map(function (c) {
        var on = !!S.filters[c.id];
        var cnt = ITEMS.filter(function (q) { return q.cat === c.id; }).length;
        return '<button type="button" class="su-chip" data-cat="' + c.id + '" data-act="ds-filter" aria-pressed="' + String(on) + '">' +
          '<i class="su-chip-dot" aria-hidden="true"></i>' +
          '<span>' + P(c.label) + '</span>' +
          '<b>' + cnt + '</b></button>';
      }).join('') +
      '<span class="su-ds-fsum">' + L({ vi: 'Đang chọn ' + activeCount + '/' + totAll + ' câu', en: activeCount + '/' + totAll + ' selected' }) + '</span>' +
      '</div>';
  }

  /* ───────── Thẻ trên trang chủ lich-su.html ───────── */
  function homeCard() {
    var all = poolFor('all', false);
    var doneAll = countMastered(all);
    var weakAll = poolFor('weak', false).length;
    var br = catBreakdown(all);
    return '<section class="su-ds-home" aria-labelledby="suDsHomeT">' +
      '<div class="su-ds-hhead">' +
      '<div>' +
      '<h2 id="suDsHomeT">' + L({ vi: 'Luyện Đúng/Sai', en: 'True/False Practice' }) + '</h2>' +
      '<p class="su-dim">' + L({
        vi: all.length + ' câu Đúng/Sai Lịch sử 10 cuối HK1 (' + br.de_cuong + ' đề cương, ' + br.bo_sung + ' bổ sung, ' + br.mo_rong + ' mở rộng). Chọn đủ 4 ý mới chấm; câu chưa đúng cả 4 ý quay lại đến khi đúng 2 lần liên tiếp.',
        en: all.length + ' Grade 10 History true/false sets (' + br.de_cuong + ' guide, ' + br.bo_sung + ' supplemental, ' + br.mo_rong + ' extended). Answer all 4 statements to grade; any missed set returns until you get 4/4 twice in a row.'
      }) + '</p>' +
      '</div>' +
      '<div class="su-ds-hstat">' +
      '<b>' + doneAll + '/' + all.length + '</b>' +
      '<span>' + P({ vi: 'thành thạo', en: 'mastered' }) + '</span>' +
      '</div>' +
      '</div>' +
      '<span class="su-bar su-bar-lg" aria-hidden="true"><u style="width:' + pct(doneAll, all.length) + '%"></u></span>' +
      '<div class="su-row">' +
      '<a class="su-btn pri" href="#ds">' + L({ vi: 'Mở Luyện Đúng/Sai', en: 'Open True/False Practice' }) + '</a>' +
      '<a class="su-btn" href="#ds=all">' + L({ vi: 'Trộn tất cả (' + all.length + ')', en: 'Shuffle all (' + all.length + ')' }) + '</a>' +
      '<a class="su-btn' + (weakAll ? ' warn' : '') + '" href="#ds=weak">' + L({ vi: 'Câu hay sai (' + weakAll + ')', en: 'Frequently missed (' + weakAll + ')' }) + '</a>' +
      '</div>' +
      '</section>';
  }

  /* ───────── Hub #ds ───────── */
  function hubView() {
    var filteredAll = poolFor('all', true);
    var doneFiltered = countMastered(filteredAll);
    var weakFiltered = poolFor('weak', true);
    var weakUnmastered = weakFiltered.filter(function (q) { return !S.mastered[q.id]; }).length;
    var allTotal = ITEMS.length;
    var allDone = countMastered(ITEMS);

    var H = '<a class="su-back" href="#">' + L({ vi: '← Trang Lịch sử 10', en: '← History 10 home' }) + '</a>' +
      '<section class="su-hero">' +
      '<h1>' + L({ vi: 'Luyện Đúng/Sai', en: 'True/False Practice' }) + '</h1>' +
      '<p>' + L({
        vi: 'Gộp toàn bộ câu Đúng/Sai từ 10 đề, đề cương và câu bổ sung đủ 6 chủ đề cuối HK1. Thang điểm: 1 ý 0,1 · 2 ý 0,25 · 3 ý 0,5 · 4 ý 1 điểm.',
        en: 'All true/false sets from the 10 papers, study guide and supplemental bank across 6 topics. Marking: 1 = 0.1 · 2 = 0.25 · 3 = 0.5 · 4 = 1 pt.'
      }) + '</p>' +
      (E.mode === 'vi' ? '' : '<p class="su-dim">' + P({ vi: '', en: 'Historical passages and statements are in Vietnamese, as in the real exam.' }) + '</p>') +
      '</section>';

    // Tổng tiến độ
    H += '<section class="su-ds-overview">' +
      '<div class="su-ds-ovtop">' +
      '<span>' + L({ vi: 'Tiến độ thành thạo', en: 'Mastery progress' }) + '</span>' +
      '<b>' + doneFiltered + '/' + filteredAll.length + ' (' + pct(doneFiltered, filteredAll.length) + '%)' +
      (filteredAll.length !== allTotal ? ' <small class="su-dim">· ' + P({ vi: 'Toàn bộ: ' + allDone + '/' + allTotal, en: 'All: ' + allDone + '/' + allTotal }) + '</small>' : '') +
      '</b>' +
      '</div>' +
      '<span class="su-bar su-bar-lg" aria-hidden="true"><u style="width:' + pct(doneFiltered, filteredAll.length) + '%"></u></span>' +
      filterBar() +
      '<div class="su-row">' +
      '<a class="su-btn pri" href="#ds=all"' + (filteredAll.length ? '' : ' aria-disabled="true"') + '>' +
      L({ vi: 'Trộn tất cả (' + filteredAll.length + ' câu)', en: 'Shuffle all (' + filteredAll.length + ')' }) + '</a>' +
      '<a class="su-btn' + (weakFiltered.length ? ' warn' : '') + '" href="#ds=weak">' +
      L({
        vi: 'Câu hay sai (' + weakFiltered.length + (weakUnmastered ? ', ' + weakUnmastered + ' chưa vững' : '') + ')',
        en: 'Frequently missed (' + weakFiltered.length + (weakUnmastered ? ', ' + weakUnmastered + ' to master' : '') + ')'
      }) + '</a>' +
      (allDone || Object.keys(S.wrong).length || Object.keys(S.attempts).length
        ? '<button type="button" class="su-btn su-btn-ghost" data-act="ds-reset-ask" data-scope="all">' + P({ vi: 'Đặt lại tiến độ', en: 'Reset progress' }) + '</button>'
        : '') +
      '</div>' +
      '</section>';

    // 6 chủ đề
    H += '<section><h2>' + L({ vi: 'Chọn theo chủ đề', en: 'Practice by topic' }) + '</h2>' +
      '<ul class="su-topics su-ds-topics">' +
      [1, 2, 3, 4, 5, 6].map(function (t) {
        var list = poolFor(String(t), true);
        var fullList = poolFor(String(t), false);
        var d = countMastered(list);
        var w = list.filter(function (q) { return (S.wrong[q.id] || 0) > 0 && !S.mastered[q.id]; }).length;
        var br = breakdownText(list);
        var empty = list.length === 0;
        var body = '<i>' + t + '</i>' +
          '<span>' +
          '<b>' + esc(D.topics[t]) + '</b>' +
          '<small>' +
          (empty
            ? P({ vi: 'Không có câu nào khớp bộ lọc (có ' + fullList.length + ' câu ở nhóm khác)', en: 'No questions match current filter (' + fullList.length + ' in other groups)' })
            : P({ vi: list.length + ' câu · thành thạo ' + d + '/' + list.length, en: list.length + ' sets · ' + d + '/' + list.length + ' mastered' }) +
              (w ? ' · <em class="su-wtag">' + P({ vi: w + ' câu cần ôn lại', en: w + ' to review' }) + '</em>' : '') +
              (br ? '<span class="su-ds-br">' + esc(br) + '</span>' : '')) +
          '</small>' +
          '</span>' +
          '<span class="su-ds-tprog">' +
          '<span class="su-bar" aria-hidden="true"><u style="width:' + pct(d, list.length) + '%"></u></span>' +
          '<small>' + (empty ? '0/0' : d + '/' + list.length) + '</small>' +
          '</span>';
        return '<li' + (empty ? ' class="is-empty"' : '') + '>' +
          (empty ? '<div class="su-ds-trow">' + body + '</div>' : '<a class="su-ds-trow" href="#ds=' + t + '">' + body + '</a>') +
          '</li>';
      }).join('') +
      '</ul></section>';

    // Hướng dẫn ngắn
    H += '<section class="su-how"><h2>' + L({ vi: 'Cách chấm và lặp lại', en: 'Marking & retry rules' }) + '</h2>' +
      '<dl>' +
      '<dt>' + L({ vi: 'Thang điểm mỗi câu', en: 'Per-set score' }) + '</dt>' +
      '<dd>' + L({ vi: 'Đúng 1 ý: 0,1 · 2 ý: 0,25 · 3 ý: 0,5 · cả 4 ý: 1 điểm (0 ý: 0 điểm).', en: '1 correct: 0.1 · 2: 0.25 · 3: 0.5 · all 4: 1 pt (0: 0 pt).' }) + '</dd>' +
      '<dt>' + L({ vi: 'Cơ chế quay lại', en: 'Spaced retry' }) + '</dt>' +
      '<dd>' + L({ vi: 'Đúng cả 4 ý ngay lần đầu là thành thạo. Nếu chưa đúng cả 4 ý, câu sẽ quay lại cho đến khi bạn đúng cả 4 ý 2 lần liên tiếp.', en: 'Getting 4/4 on the first attempt masters a set. If you miss any statement, it returns until you score 4/4 twice in a row.' }) + '</dd>' +
      '<dt>' + L({ vi: 'Nhãn nguồn câu', en: 'Question tags' }) + '</dt>' +
      '<dd>' + L({ vi: 'Đề cương (13 câu in trong đề cương) · Bổ sung (câu biên soạn để phủ đủ CT 2018) · Mở rộng (Trung Hoa, Hy Lạp, La Mã ở CĐ3).', en: 'Study guide (13 printed sets) · Supplemental (added for full CT 2018 coverage) · Extended (China, Greece, Rome in Topic 3).' }) + '</dd>' +
      '</dl></section>';
    return H;
  }

  /* ───────── Quản lý phiên luyện ───────── */
  function modeTitle(mode) {
    if (mode === 'all') return P({ vi: 'Trộn tất cả Đúng/Sai', en: 'Shuffle all True/False' });
    if (mode === 'weak') return P({ vi: 'Câu hay sai', en: 'Frequently missed' });
    return P({ vi: 'Chủ đề ' + mode + ': ', en: 'Topic ' + mode + ': ' }) + D.topics[+mode];
  }

  function buildQueue(mode, forceReplayAll) {
    var list = poolFor(mode, true);
    var ids;
    if (forceReplayAll) {
      ids = mode === 'all' ? mix(list.map(function (q) { return q.id; })) : list.map(function (q) { return q.id; });
    } else if (mode === 'weak') {
      var unm = list.filter(function (q) { return !S.mastered[q.id]; }).map(function (q) { return q.id; });
      ids = unm.length ? unm : list.map(function (q) { return q.id; });
    } else {
      var todo = list.filter(function (q) { return !S.mastered[q.id]; }).map(function (q) { return q.id; });
      ids = mode === 'all' ? mix(todo) : todo;
    }
    return ids;
  }

  function openMode(mode, forceReplayAll) {
    var sig = filterSig();
    var list = poolFor(mode, true);
    var stored = !forceReplayAll ? S.sessions[mode] : null;
    var ses;

    if (stored && stored.filterSig === sig && Array.isArray(stored.q)) {
      var valid = {};
      list.forEach(function (q) { valid[q.id] = 1; });
      var cleanQ = stored.q.filter(function (id) { return BY_ID[id] && valid[id]; });
      if (cleanQ.length || stored.doneCount > 0) {
        ses = {
          q: cleanQ,
          pts: stored.pts || 0,
          doneCount: stored.doneCount || 0,
          filterSig: sig,
          replayAll: !!stored.replayAll
        };
      }
    }
    if (!ses) {
      ses = {
        q: buildQueue(mode, !!forceReplayAll),
        pts: 0,
        doneCount: 0,
        filterSig: sig,
        replayAll: !!forceReplayAll || (mode === 'weak' && list.length > 0 && list.every(function (q) { return S.mastered[q.id]; }))
      };
    }
    S.sessions[mode] = ses;
    save();
    active = {
      mode: mode,
      ses: ses,
      val: [null, null, null, null],
      shownId: null,
      lastRes: null
    };
  }

  function persistSession() {
    if (!active) return;
    S.sessions[active.mode] = active.ses;
    save();
  }

  function ready() {
    return active && !active.shownId && active.ses.q.length > 0 &&
      [0, 1, 2, 3].every(function (i) { return active.val[i] === 0 || active.val[i] === 1; });
  }

  function gradeCurrent() {
    if (!ready()) return;
    var ses = active.ses;
    var id = ses.q.shift();
    var q = BY_ID[id];
    var v = active.val.slice();
    var correct = countCorrect(q, v);
    var pts = SCALE[correct];
    var fullHit = correct === 4;

    S.attempts[id] = (S.attempts[id] || 0) + 1;
    S.lastPts[id] = pts;
    ses.pts = Math.round((ses.pts + pts) * 100) / 100;
    ses.doneCount += 1;

    var streakMsg = '';
    var streakCls = '';

    if (fullHit) {
      var prevNeed = S.need[id] || 1;
      var rem = prevNeed - 1;
      if (rem <= 0) {
        S.mastered[id] = 1;
        delete S.need[id];
        streakMsg = prevNeed === 1 && S.attempts[id] > 1 && S.wrong[id]
          ? P({ vi: 'Đúng 2 lần liên tiếp! Câu này đã thành thạo.', en: 'Twice in a row! This set is now mastered.' })
          : P({ vi: 'Đúng cả 4 ý! Đã ghi nhận thành thạo.', en: 'All 4 correct! Marked as mastered.' });
        streakCls = 'ok';
      } else {
        S.need[id] = rem;
        delete S.mastered[id];
        var pos1 = Math.min(3, ses.q.length);
        ses.q.splice(pos1, 0, id);
        streakMsg = P({ vi: 'Đúng cả 4 ý! Đúng thêm 1 lần liên tiếp nữa là thành thạo.', en: 'All 4 correct! One more 4/4 in a row to master it.' });
        streakCls = 'mid';
      }
    } else {
      S.wrong[id] = (S.wrong[id] || 0) + 1;
      S.need[id] = 2;
      delete S.mastered[id];
      var pos2 = Math.min(2, ses.q.length);
      ses.q.splice(pos2, 0, id);
      streakMsg = P({ vi: 'Chưa đúng cả 4 ý — câu này sẽ quay lại, cần đúng cả 4 ý 2 lần liên tiếp.', en: 'Not 4/4 yet — this set will return until you get 4/4 twice in a row.' });
      streakCls = 'no';
    }

    active.shownId = id;
    active.lastRes = { correct: correct, pts: pts, v: v, streakMsg: streakMsg, streakCls: streakCls, fullHit: fullHit };
    persistSession();
    say(P({ vi: 'Đúng ' + correct + ' trên 4 ý, được ' + num(pts) + ' điểm. ', en: correct + ' of 4 correct, ' + num(pts) + ' points. ' }) + streakMsg);
  }

  function nextQuestion() {
    if (!active) return;
    active.shownId = null;
    active.lastRes = null;
    active.val = [null, null, null, null];
  }

  /* ───────── Giao diện làm câu Đúng/Sai ───────── */
  function practiceView(mode) {
    if (!active || active.mode !== mode) openMode(mode, false);
    var list = poolFor(mode, true);
    var masteredInList = countMastered(list);
    var ses = active.ses;
    var id = active.shownId || ses.q[0];
    var title = modeTitle(mode);

    // Thanh tiến độ cố định phía trên khi luyện (gọn cho điện thoại)
    var H = '<div class="su-ds-top">' +
      '<div class="su-ds-topin">' +
      '<a class="su-ds-back" href="#ds">' + P({ vi: '← Đúng/Sai', en: '← True/False' }) + '</a>' +
      '<span class="su-ds-tname" lang="vi">' + esc(title) + '</span>' +
      (ses.doneCount
        ? '<span class="su-ds-score" title="' + P({ vi: 'Điểm phiên này', en: 'Session score' }) + '">' + num(ses.pts) + '/' + ses.doneCount + ' đ</span>'
        : '<span class="su-ds-score">' + masteredInList + '/' + list.length + '</span>') +
      '</div>' +
      '<span class="su-bar" aria-hidden="true"><u style="width:' + pct(masteredInList, list.length) + '%"></u></span>' +
      '</div>';

    // Nếu không có câu nào phù hợp
    if (!list.length) {
      if (mode === 'weak') {
        H += '<section class="su-ds-empty">' +
          '<h1>' + L({ vi: 'Chưa có câu hay sai', en: 'No missed sets yet' }) + '</h1>' +
          '<p class="su-dim">' + L({
            vi: 'Khi bạn làm một câu mà chưa đúng cả 4 ý (theo bộ lọc hiện tại), câu đó sẽ tự động vào danh sách này để bạn luyện lại.',
            en: 'Any set where you score under 4/4 (matching your active filters) will automatically appear here for focused review.'
          }) + '</p>' +
          '<div class="su-row">' +
          '<a class="su-btn pri" href="#ds=all">' + L({ vi: 'Trộn tất cả để bắt đầu', en: 'Shuffle all to start' }) + '</a>' +
          '<a class="su-btn" href="#ds">' + L({ vi: 'Về danh sách chủ đề', en: 'Back to topics' }) + '</a>' +
          '</div></section>';
      } else {
        H += '<section class="su-ds-empty">' +
          '<h1>' + L({ vi: 'Không có câu khớp bộ lọc', en: 'No sets match your filters' }) + '</h1>' +
          '<p class="su-dim">' + L({ vi: 'Hãy bật thêm nhóm câu hỏi Đề cương / Bổ sung / Mở rộng để luyện mục này.', en: 'Enable more groups (Study guide / Supplemental / Extended) to practise this section.' }) + '</p>' +
          '<div class="su-row"><a class="su-btn pri" href="#ds">' + L({ vi: 'Mở bộ lọc', en: 'Open filters' }) + '</a></div>' +
          '</section>';
      }
      return H;
    }

    // Đã xong hết hàng đợi của chế độ này
    if (!id) {
      var avg = ses.doneCount ? Math.round((ses.pts / ses.doneCount) * 100) / 100 : 0;
      H += '<section class="su-ds-fin">' +
        '<h1>' + L({ vi: 'Hoàn thành xuất sắc!', en: 'All done!' }) + '</h1>' +
        '<p>' + L({
          vi: 'Bạn đã làm đúng hết ' + list.length + ' câu Đúng/Sai trong mục này (câu sai đã vượt qua đủ 2 lần đúng liên tiếp).',
          en: 'You mastered all ' + list.length + ' true/false sets in this mode.'
        }) + '</p>' +
        (ses.doneCount
          ? '<dl class="su-split">' +
            '<div><dt>' + P({ vi: 'Điểm phiên này', en: 'Session score' }) + '</dt><dd><b>' + num(ses.pts) + '</b>/' + ses.doneCount + '</dd></div>' +
            '<div><dt>' + P({ vi: 'Trung bình mỗi lượt', en: 'Avg per attempt' }) + '</dt><dd><b>' + num(avg) + '</b>/1</dd></div>' +
            '</dl>'
          : '') +
        '<div class="su-row">' +
        '<button type="button" class="su-btn pri" data-act="ds-replay">' + L({ vi: 'Luyện lại cả mục (giữ thống kê)', en: 'Practice again (keep stats)' }) + '</button>' +
        '<a class="su-btn" href="#ds">' + L({ vi: 'Chọn chủ đề khác', en: 'Choose another topic' }) + '</a>' +
        '<button type="button" class="su-btn su-btn-ghost" data-act="ds-reset-ask" data-scope="' + esc(mode) + '">' + P({ vi: 'Đặt lại tiến độ', en: 'Reset progress' }) + '</button>' +
        '</div></section>';
      return H;
    }

    // Render 1 câu hỏi Đúng/Sai
    var q = BY_ID[id];
    var shown = !!active.shownId;
    var res = shown ? active.lastRes : null;
    var v = shown ? res.v : active.val;
    var chosenCount = v.filter(function (x) { return x === 0 || x === 1; }).length;
    var nd = S.need[id];
    var wrongCnt = S.wrong[id] || 0;
    var qPos = list.findIndex(function (x) { return x.id === id; }) + 1;
    var remain = ses.q.length + (shown ? 0 : 0);

    H += '<form id="suDsForm" class="su-ds-card' + (shown ? ' is-graded ' + (res.fullHit ? 'ok' : 'no') : '') + '">';

    // Meta hàng nhãn của câu
    H += '<div class="su-ds-meta">' +
      badge(q.cat) +
      '<span class="su-ds-topic" lang="vi">CĐ' + q.t + ' · ' + esc(D.topics[q.t]) + '</span>' +
      (wrongCnt ? '<span class="su-ds-wcnt">' + P({ vi: 'Đã sai ' + wrongCnt + ' lần', en: 'Missed ' + wrongCnt + '×' }) + '</span>' : '') +
      '<span class="su-ds-pos">' + (shown ? P({ vi: 'Còn ' + ses.q.length + ' câu trong lượt', en: ses.q.length + ' left' }) : P({ vi: 'Còn ' + remain + ' câu · Thành thạo ' + masteredInList + '/' + list.length, en: remain + ' left · ' + masteredInList + '/' + list.length + ' mastered' })) + '</span>' +
      '</div>';

    // Nhắc trạng thái luyện lại trước khi chấm
    if (!shown && nd) {
      H += '<p class="su-need">' + (nd === 2
        ? L({ vi: 'Câu quay lại: cần đúng cả 4 ý 2 lần liên tiếp.', en: 'Retry set: score 4/4 twice in a row.' })
        : L({ vi: 'Đúng cả 4 ý thêm 1 lần nữa là thành thạo!', en: 'One more 4/4 to master this set!' })) + '</p>';
    }

    // Banner kết quả ngay trên cùng sau khi chấm
    if (shown) {
      H += '<div class="su-ds-banner ' + res.streakCls + '" role="status">' +
        '<div class="su-ds-bscore">' +
        '<b>' + num(res.pts) + ' điểm</b>' +
        '<span>' + P({ vi: 'Đúng ' + res.correct + '/4 ý', en: res.correct + '/4 correct' }) + '</span>' +
        '</div>' +
        '<p>' + esc(res.streakMsg) + '</p>' +
        '</div>';
    }

    // Tư liệu + 4 ý
    H += '<fieldset class="su-q su-ds" data-id="' + esc(q.id) + '">' +
      '<legend><b>' + P({ vi: 'Câu ' + qPos, en: 'Set ' + qPos }) + '</b> ' + L({ vi: 'Đọc tư liệu, chọn Đúng hoặc Sai cho cả 4 ý rồi bấm Chấm điểm.', en: 'Read the source, mark all 4 statements true or false, then grade.' }) + '</legend>' +
      '<blockquote lang="vi"><p>' + srcHtml(q, shown) + '</p><footer>(' + esc(q.src === 'Tư liệu biên soạn' ? q.src : 'Nguồn: ' + q.src) + ')</footer></blockquote>' +
      (shown && q.full ? '<p class="su-dim su-res">' + L({ vi: 'Phần tô nền là đoạn bản in đề cương đã lược, web phục hồi từ nguồn công khai.', en: 'Highlighted text was omitted in print and restored from public sources.' }) + '</p>' : '') +
      '<ol class="su-ys su-ds-ys" lang="vi">' +
      q.y.map(function (y, i) {
        var user = v[i];
        var good = shown && user === y[1];
        var html = '<li' + (shown ? ' class="' + (good ? 'ok' : 'no') + '"' : '') + ' role="group" aria-label="' + P({ vi: 'Ý ', en: 'Statement ' }) + 'abcd'[i] + '">' +
          '<span class="t"><i>' + 'abcd'[i] + ')</i> ' + esc(y[0]) + '</span>' +
          '<span class="tf">' +
          [1, 0].map(function (b) {
            return '<label' + (shown && y[1] === b ? ' class="key"' : '') + '>' +
              '<input type="radio" name="dsy' + i + '" data-i="' + i + '" value="' + b + '"' + (user === b ? ' checked' : '') + (shown ? ' disabled' : '') + '>' +
              '<span>' + P(b ? { vi: 'Đúng', en: 'True' } : { vi: 'Sai', en: 'False' }) + '</span>' +
              '</label>';
          }).join('') +
          '</span>';
        if (shown) {
          html += '<div class="su-ds-exp">' +
            '<p class="su-ds-why"><b>' +
            (good ? P({ vi: 'Đúng!', en: 'Correct!' }) : P({ vi: 'Chưa đúng.', en: 'Incorrect.' })) + ' ' +
            P(y[1] ? { vi: 'Đáp án: Đúng.', en: 'Answer: True.' } : { vi: 'Đáp án: Sai.', en: 'Answer: False.' }) +
            '</b> ' + esc(y[2]) + '</p>' +
            (y[3]
              ? '<p class="su-ds-kw"><b>' + P(y[1] ? { vi: 'Từ khoá cần nhớ:', en: 'Key clue:' } : { vi: 'Từ khoá gài bẫy:', en: 'Trap keyword:' }) + '</b> <span>' + esc(y[3]) + '</span></p>'
              : '') +
            (y[1] === 0 && y[4]
              ? '<p class="su-ds-fix"><b>' + P({ vi: 'Sửa lại cho đúng:', en: 'Corrected:' }) + '</b> ' + esc(y[4]) + '</p>'
              : '') +
            (y[5]
              ? '<p class="su-note"><b>' + P({ vi: 'Còn ý kiến khác:', en: 'Disputed:' }) + '</b> ' + esc(y[5]) + '</p>'
              : '') +
            '</div>';
        }
        return html + '</li>';
      }).join('') +
      '</ol></fieldset>';

    if (shown) {
      H += '<p class="su-tip su-ds-tip"><b>' + P({ vi: 'Mẹo nhớ', en: 'Memory tip' }) + '</b> <span lang="vi">' + esc(q.m) + '</span></p>' +
        '<div class="su-row su-ds-actions">' +
        '<button type="button" class="su-btn pri" data-act="ds-next">' + P(ses.q.length ? { vi: 'Câu tiếp theo →', en: 'Next set →' } : { vi: 'Xem tổng kết →', en: 'See summary →' }) + '</button>' +
        '<a class="su-btn" href="#ds">' + P({ vi: 'Đổi chủ đề / lọc', en: 'Change topic / filter' }) + '</a>' +
        '</div>';
    } else {
      H += '<div class="su-row su-ds-actions su-ds-submitbar">' +
        '<span class="su-ds-chosen" id="suDsChosen">' + P({ vi: 'Đã chọn ' + chosenCount + '/4 ý', en: chosenCount + '/4 selected' }) + '</span>' +
        '<button type="submit" class="su-btn pri" id="suDsCheck"' + (ready() ? '' : ' disabled') + '>' + P({ vi: 'Chấm điểm', en: 'Grade' }) + '</button>' +
        '</div>';
    }

    H += '</form>';
    return H;
  }

  /* ───────── API gắn với su10.js ───────── */
  function parseHash(hash) {
    var m = /^#ds(?:=(all|weak|[1-6]))?$/.exec(hash || '');
    if (!m) return null;
    return m[1] || 'hub';
  }

  function render(mode) {
    if (mode === 'hub') {
      active = null;
      return hubView();
    }
    return practiceView(mode);
  }

  function titleFor(mode) {
    if (mode === 'hub') return P({ vi: 'Luyện Đúng/Sai', en: 'True/False Practice' });
    return modeTitle(mode);
  }

  function openResetDialog(scope) {
    var d = $('suDlg');
    if (!d) return;
    var label = scope === 'all'
      ? P({ vi: 'toàn bộ tiến độ Luyện Đúng/Sai (56 câu, thống kê câu hay sai)', en: 'all True/False Practice progress' })
      : modeTitle(scope);
    d.innerHTML = '<h2 id="suDlgT">' + L({ vi: 'Đặt lại tiến độ?', en: 'Reset progress?' }) + '</h2>' +
      '<p>' + L({
        vi: 'Thao tác này sẽ xóa trạng thái thành thạo của ' + label + '. Kết quả 10 đề thi thử không bị ảnh hưởng.',
        en: 'This clears mastery progress for ' + label + '. Your 10 mock papers are not affected.'
      }) + '</p>' +
      '<div class="su-row">' +
      '<button type="button" class="su-btn" data-act="ds-close">' + P({ vi: 'Huỷ', en: 'Cancel' }) + '</button>' +
      '<button type="button" class="su-btn pri" data-act="ds-reset-ok" data-scope="' + esc(scope) + '">' + P({ vi: 'Đặt lại', en: 'Reset' }) + '</button>' +
      '</div>';
    d.showModal();
  }

  function doReset(scope) {
    if (scope === 'all') {
      var keepFilters = S.filters;
      S = blankState();
      S.filters = keepFilters;
    } else if (scope === 'weak') {
      poolFor('weak', true).forEach(function (q) {
        delete S.mastered[q.id];
        delete S.need[q.id];
      });
      delete S.sessions[scope];
    } else {
      poolFor(scope, false).forEach(function (q) {
        delete S.mastered[q.id];
        delete S.need[q.id];
        delete S.wrong[q.id];
      });
      delete S.sessions[scope];
    }
    active = null;
    save();
  }

  function handleClick(ev, repaint) {
    var b = ev.target.closest('[data-act]');
    if (!b) return false;
    var act = b.dataset.act;
    if (act.indexOf('ds-') !== 0) return false;

    if (act === 'ds-filter') {
      var cat = b.dataset.cat;
      var cur = !!S.filters[cat];
      var nextCount = CATS.reduce(function (n, c) { return n + ((c.id === cat ? !cur : S.filters[c.id]) ? 1 : 0); }, 0);
      if (nextCount === 0) {
        say(P({ vi: 'Cần bật ít nhất 1 nhóm câu hỏi.', en: 'Keep at least 1 group enabled.' }));
        return true;
      }
      S.filters[cat] = !cur;
      S.sessions = {}; // tạo lại hàng đợi theo bộ lọc mới, vẫn giữ tiến độ thành thạo & câu hay sai
      active = null;
      save();
      repaint();
      return true;
    }
    if (act === 'ds-next') {
      nextQuestion();
      repaint();
      window.scrollTo(0, 0);
      var firstInput = document.querySelector('#suDsForm input');
      if (firstInput) firstInput.focus({ preventScroll: true });
      return true;
    }
    if (act === 'ds-replay') {
      if (active) openMode(active.mode, true);
      repaint();
      window.scrollTo(0, 0);
      return true;
    }
    if (act === 'ds-reset-ask') {
      openResetDialog(b.dataset.scope || 'all');
      return true;
    }
    if (act === 'ds-close') {
      if ($('suDlg') && $('suDlg').open) $('suDlg').close();
      return true;
    }
    if (act === 'ds-reset-ok') {
      var scope = b.dataset.scope || 'all';
      if ($('suDlg') && $('suDlg').open) $('suDlg').close();
      doReset(scope);
      repaint();
      window.scrollTo(0, 0);
      say(P({ vi: 'Đã đặt lại tiến độ.', en: 'Progress reset.' }));
      return true;
    }
    return false;
  }

  function handleChange(ev) {
    var t = ev.target;
    if (!active || active.shownId || t.type !== 'radio' || !t.closest('#suDsForm')) return false;
    var i = +t.dataset.i;
    if (isNaN(i)) return false;
    active.val[i] = +t.value;
    var cnt = active.val.filter(function (x) { return x === 0 || x === 1; }).length;
    var cEl = $('suDsChosen');
    if (cEl) cEl.textContent = P({ vi: 'Đã chọn ' + cnt + '/4 ý', en: cnt + '/4 selected' });
    var btn = $('suDsCheck');
    if (btn) btn.disabled = !ready();
    return true;
  }

  function handleSubmit(ev, repaint) {
    if (!active || !ev.target || ev.target.id !== 'suDsForm') return false;
    ev.preventDefault();
    if (!active.shownId && ready()) {
      gradeCurrent();
      repaint();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      var nx = document.querySelector('[data-act="ds-next"]');
      if (nx) nx.focus({ preventScroll: true });
    }
    return true;
  }

  window.addEventListener('storage', function (ev) {
    if (ev.key === KEY) {
      S = load();
      active = null;
      if (parseHash(location.hash)) window.dispatchEvent(new HashChangeEvent('hashchange'));
    }
  });

  window.SU10DS = {
    parseHash: parseHash,
    homeCard: homeCard,
    render: render,
    titleFor: titleFor,
    handleClick: handleClick,
    handleChange: handleChange,
    handleSubmit: handleSubmit
  };
})();
