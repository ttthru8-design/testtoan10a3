/* =====================================================================
   DARK ARTS OF SCHOOL SCIENCE — Interactive Practice Mode
   Supports per-entry multi-question drills (answers gated until submit)
   + diagnostic "Which Technique Applies?" drill across the whole vault
   ===================================================================== */
(function (root) {
  'use strict';

  function L(o, html) {
    return root.EduLang ? root.EduLang.L(o, Boolean(html)) : (o && (o.vi || o.en)) || '';
  }

  function normAns(s) {
    return String(s || '')
      .trim()
      .toLowerCase()
      .replace(/\s+/g, '')
      .replace(/,/g, '.')
      .replace(/%$/, '');
  }

  function checkMatch(input, pq) {
    var val = normAns(input);
    if (!val) return false;
    var candidates = [pq.answer].concat(pq.accepted || []);
    for (var i = 0; i < candidates.length; i++) {
      if (normAns(candidates[i]) === val) return true;
    }
    // Evaluate numeric equivalence for simple fractions/decimals safely without eval
    var parsedIn = parseSimpleNumber(val);
    if (parsedIn !== null) {
      for (var j = 0; j < candidates.length; j++) {
        var cVal = parseSimpleNumber(normAns(candidates[j]));
        if (cVal !== null && Math.abs(parsedIn - cVal) < 1e-4) return true;
      }
    }
    return false;
  }

  function parseSimpleNumber(s) {
    if (!s) return null;
    if (/^-?\d+(\.\d+)?$/.test(s)) return Number(s);
    var m = /^(-?\d+)\/(-?\d+)$/.exec(s);
    if (m && Number(m[2]) !== 0) return Number(m[1]) / Number(m[2]);
    return null;
  }

  function renderPracticeSection(entry, container, onProgress) {
    var list = Array.isArray(entry.practice) ? entry.practice : [];
    if (!list.length || !container) return;

    var Store = root.VaultStorage;
    var labels = {
      title: L({ vi: 'Thực hành vận dụng kỹ thuật (ẩn đáp án đến khi bạn trả lời)', en: 'Practice Mode (Answers stay hidden until you submit)' }),
      recognition: L({ vi: 'Bài 1 · Nhận diện cơ bản', en: 'Q1 · Basic Recognition' }),
      application: L({ vi: 'Bài 2 · Vận dụng & Bẫy', en: 'Q2 · Application & Trap' }),
      check: L({ vi: 'Kiểm tra đáp án', en: 'Check Answer' }),
      hintBtn: L({ vi: 'Xem gợi ý', en: 'Show Hint' }),
      revealBtn: L({ vi: 'Xem lời giải đầy đủ', en: 'Reveal Full Explanation' }),
      placeholder: L({ vi: 'Nhập đáp án số hoặc phân số...', en: 'Type number or fraction...' }),
      correct: L({ vi: 'Chính xác! Bạn đã nhận diện và vận dụng đúng kỹ thuật này.', en: 'Correct! You identified and applied this technique accurately.' }),
      wrong: L({ vi: 'Chưa khớp. Hãy thử gợi ý bên dưới hoặc xem điều kiện áp dụng để tránh bẫy.', en: 'Not quite. Try the hint or inspect the Conditions / Traps above.' }),
      empty: L({ vi: 'Hãy nhập câu trả lời của bạn trước khi bấm kiểm tra.', en: 'Enter your answer before checking.' }),
      solvedMark: L({ vi: 'Đã vượt qua', en: 'Solved' })
    };

    var html = '<h3>✦ ' + labels.title + '</h3>';
    list.forEach(function (pq, idx) {
      var kindTag = pq.kind === 'recognition' ? labels.recognition : labels.application;
      var solved = Store && Store.isPracticeSolved(pq.id);
      html += '<div class="v-prac-card" data-pid="' + pq.id + '">' +
        '<div class="v-prac-head">' +
          '<span class="v-prac-tag">' + kindTag + '</span>' +
          (solved ? '<span class="v-pill v-tag-done">✓ ' + labels.solvedMark + '</span>' : '') +
        '</div>' +
        '<div class="v-prose">' + L(pq.question, true) + '</div>' +
        '<div class="v-prac-form">' +
          '<input type="text" class="v-prac-inp" aria-label="Answer ' + (idx + 1) + '" placeholder="' + labels.placeholder + '">' +
          '<button type="button" class="v-btn-pri v-prac-go">' + labels.check + '</button>' +
          '<button type="button" class="v-btn-ghost v-prac-hintbtn">' + labels.hintBtn + '</button>' +
          '<button type="button" class="v-btn-ghost v-prac-revbtn">' + labels.revealBtn + '</button>' +
        '</div>' +
        '<div class="v-prac-hint" hidden>' + L(pq.hint, true) + '</div>' +
        '<div class="v-prac-fb" hidden></div>' +
      '</div>';
    });

    container.innerHTML = html;

    var cards = container.querySelectorAll('.v-prac-card');
    cards.forEach(function (card, idx) {
      var pq = list[idx];
      var inp = card.querySelector('.v-prac-inp');
      var goBtn = card.querySelector('.v-prac-go');
      var hintBtn = card.querySelector('.v-prac-hintbtn');
      var revBtn = card.querySelector('.v-prac-revbtn');
      var hintEl = card.querySelector('.v-prac-hint');
      var fbEl = card.querySelector('.v-prac-fb');

      function showResult(isOk, showExpl) {
        fbEl.hidden = false;
        fbEl.className = 'v-prac-fb ' + (isOk ? 'ok' : 'bad');
        var msg = isOk
          ? ('<strong>✓ ' + labels.correct + '</strong><br>' + L({ vi: 'Đáp án chuẩn:', en: 'Answer:' }) + ' <code>' + pq.answer + '</code>')
          : ('<strong>✗ ' + labels.wrong + '</strong>');
        if (showExpl) {
          msg += '<div style="margin-top:8px;padding-top:8px;border-top:1px dashed var(--u-line2)">' + L(pq.explanation, true) + '</div>';
          if (entry.whenNotToUse) {
            msg += '<div style="margin-top:6px;font-size:12.5px;color:#fda4af"><strong>⚠ ' + L({ vi: 'Nhắc bẫy cần tránh:', en: 'Trap check:' }) + '</strong> ' + L(entry.whenNotToUse, false) + '</div>';
          }
        }
        fbEl.innerHTML = msg;
        if (root.VaultApp && root.VaultApp.typeset) root.VaultApp.typeset(fbEl);
      }

      goBtn.addEventListener('click', function () {
        var raw = (inp.value || '').trim();
        if (!raw) {
          fbEl.hidden = false;
          fbEl.className = 'v-prac-fb bad';
          fbEl.textContent = labels.empty;
          return;
        }
        var ok = checkMatch(raw, pq);
        if (ok) {
          if (Store) Store.markPracticeSolved(pq.id);
          showResult(true, true);
          if (onProgress) onProgress();
        } else {
          showResult(false, false);
        }
      });

      inp.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter') goBtn.click();
      });

      hintBtn.addEventListener('click', function () {
        hintEl.hidden = !hintEl.hidden;
        if (!hintEl.hidden && root.VaultApp && root.VaultApp.typeset) root.VaultApp.typeset(hintEl);
      });

      revBtn.addEventListener('click', function () {
        fbEl.hidden = false;
        fbEl.className = 'v-prac-fb ok';
        fbEl.innerHTML = '<strong>' + L({ vi: 'Đáp án:', en: 'Solution:' }) + ' <code>' + pq.answer + '</code></strong>' +
          '<div style="margin-top:6px">' + L(pq.explanation, true) + '</div>';
        if (root.VaultApp && root.VaultApp.typeset) root.VaultApp.typeset(fbEl);
      });
    });
  }

  root.VaultPractice = {
    renderPracticeSection: renderPracticeSection,
    checkMatch: checkMatch
  };
})(typeof window !== 'undefined' ? window : globalThis);
