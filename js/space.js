/* Heliora — Của tôi: gom tiến độ từ mọi khu vực. CHỈ ĐỌC localStorage, không ghi, không gọi máy chủ. */
(function () {
  'use strict';
  var E = window.EduLang, C = window.Cosmos, $ = function (i) { return document.getElementById(i); }, L = function (o, h) { return E.L(o, h); }, go = C.go;
  var esc = function (s) { return E.esc(String(s == null ? '' : s)); };
  function chart(ex) {
    var a = ex.slice(0, 20).reverse().map(function (e) { return { s: parseFloat(e.score), c: e.code }; }).filter(function (x) { return isFinite(x.s); });
    if (a.length < 2) return '';
    var W = 720, H = 200, x = function (i) { return 34 + i * (W - 56) / (a.length - 1); }, y = function (s) { return 12 + (10 - Math.max(0, Math.min(10, s))) * (H - 40) / 10; };
    return '<figure class="sp-ch"><svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + L({ vi: 'Điểm các bài gần đây', en: 'Scores of recent papers' }) + '">' + [0, 5, 10].map(function (g) { return '<path class="g" d="M34 ' + y(g) + 'H' + (W - 14) + '"/><text x="24" y="' + (y(g) + 4) + '" text-anchor="end">' + g + '</text>'; }).join('') +
      '<path class="l" d="' + a.map(function (p, i) { return (i ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(p.s).toFixed(1); }).join('') + '"/>' + a.map(function (p, i) { return '<circle cx="' + x(i).toFixed(1) + '" cy="' + y(p.s).toFixed(1) + '" r="4"><title>' + esc(p.c) + ': ' + p.s + '</title></circle>'; }).join('') + '</svg><figcaption>' + L({ vi: a.length + ' bài gần nhất, cũ bên trái, mới bên phải', en: 'Last ' + a.length + ' papers, oldest on the left' }) + '</figcaption></figure>';
  }
  function next(P) {
    if (P.mistakes >= 5) return [go('notebook'), { vi: 'Sửa câu sai trước', en: 'Fix your mistakes first' }, { vi: 'Bạn có ' + P.mistakes + ' câu trong sổ. Làm lại chúng có ích hơn làm thêm một đề mới.', en: 'There are ' + P.mistakes + ' questions in your notebook. Retrying them helps more than another new paper.' }];
    if (P.exams.length) return ['luyen-tap.html', { vi: 'Làm đề tiếp theo', en: 'Take the next paper' }, { vi: 'Điểm trung bình hiện tại của bạn là ' + P.avg.toFixed(2).replace('.', ',') + '.', en: 'Your current average is ' + P.avg.toFixed(2) + '.' }];
    return ['index.html#start', { vi: 'Tìm điểm bắt đầu', en: 'Find a starting point' }, { vi: 'Trả lời hai câu hỏi, Heliora sẽ gợi ý nơi nên mở đầu tiên.', en: 'Answer two questions and Heliora will suggest what to open first.' }];
  }
  function paint() {
    var P = C.progress(), n = next(P), num = function (v) { return E.mode === 'vi' ? String(v).replace('.', ',') : String(v); }, NO = L({ vi: 'Chưa bắt đầu', en: 'Not started' });
    var R = [
      [go('history'), { vi: 'Đề thi', en: 'Exam papers' }, P.exams.length, L({ vi: P.exams.length + ' bài đã nộp, cao nhất ' + num(P.best), en: P.exams.length + ' submitted, best score ' + P.best })],
      [go('notebook'), { vi: 'Sổ câu sai', en: 'Mistake notebook' }, P.mistakes, L({ vi: P.mistakes + ' câu cần làm lại', en: P.mistakes + ' questions to retry' })],
      ['hoc-tap.html', { vi: 'Vật Lí 10', en: 'Physics 10' }, P.phys, L({ vi: P.phys + ' câu đã làm, đúng ' + P.physOk, en: P.phys + ' answered, ' + P.physOk + ' correct' })],
      ['mo-phong.html', { vi: 'Mô phỏng', en: 'Simulations' }, P.simOpened.length, L({ vi: P.simOpened.length + ' trên 26 đã mở, ' + P.simDone.length + ' thử thách hoàn thành', en: P.simOpened.length + ' of 26 opened, ' + P.simDone.length + ' challenges done' })],
      ['kho-cong-thuc.html#tab=saved', { vi: 'Dark Arts', en: 'Dark Arts' }, P.vaultSaved + P.vaultKnown + P.vaultNotes.length, L({ vi: P.vaultKnown + ' kỹ thuật đã hiểu, ' + P.vaultSaved + ' đã lưu', en: P.vaultKnown + ' understood, ' + P.vaultSaved + ' saved' })],
      ['sat.html', { vi: 'SAT Math', en: 'SAT Math' }, P.satN + P.satTests, L({ vi: P.satN + ' câu đã làm, đúng ' + P.satC + '; ' + P.satTests + ' bài thi thử', en: P.satN + ' answered, ' + P.satC + ' correct; ' + P.satTests + ' full tests' })],
      ['toan-song-ngu.html', { vi: 'Toán song ngữ', en: 'Bilingual maths' }, P.biTests + P.biWrong, L({ vi: P.biTests + ' bài kiểm tra, ' + P.biWrong + ' câu sai đang lưu', en: P.biTests + ' tests, ' + P.biWrong + ' mistakes saved' })],
      ['tu-vung.html', { vi: 'Từ vựng STEM', en: 'STEM vocabulary' }, P.vocab, L({ vi: P.vocab + ' từ đã lưu', en: P.vocab + ' words saved' })],
      ['luyen-noi.html', { vi: 'Luyện Speaking', en: 'Speaking Practice' }, P.speakingTried || P.speakingTrees, L({ vi: (P.speakingTrees || 0) + '/10 cây xanh (Living Green)', en: (P.speakingTrees || 0) + '/10 green trees (Living Green)' })]
    ];
    $('sp').innerHTML = '<h1>' + L({ vi: 'Của tôi', en: 'My space' }) + '</h1>' +
      '<section class="sp-n"><div><h2>' + L(n[1]) + '</h2><p>' + L(n[2], true) + '</p></div><a class="b1" href="' + n[0] + '">' + L({ vi: 'Mở', en: 'Open' }) + '</a></section>' + chart(P.exams) +
      '<h2 class="sp-h">' + L({ vi: 'Theo khu vực', en: 'By area' }) + '</h2><ul class="rows sp-r">' + R.map(function (r) { return '<li><a href="' + r[0] + '"><span>' + L(r[1]) + '</span><small' + (r[2] ? ' class="on"' : '') + '>' + (r[2] ? r[3] : NO) + '</small></a></li>'; }).join('') + '</ul>' +
      '<p class="sp-f">' + L({ vi: 'Số liệu lấy từ trình duyệt này. Đăng nhập để đồng bộ điểm, sổ câu sai và tiến độ Vật Lí giữa các máy; các khu vực còn lại chỉ lưu trên máy này.', en: 'These figures come from this browser. Sign in to sync scores, mistakes and physics progress across devices; the other areas are kept on this device only.' }, true) + '</p><div class="hero-a"><a class="b2" href="' + go('account') + '">' + L({ vi: 'Tài khoản', en: 'Account' }) + '</a><a class="b2" href="' + go('class') + '">' + L({ vi: 'Lớp của em', en: 'My class' }) + '</a><a class="b2" href="' + go('settings') + '">' + L({ vi: 'Cài đặt', en: 'Settings' }) + '</a></div>';
    document.title = L({ vi: 'Của tôi', en: 'My space' }) + ' · Heliora';
  }
  paint(); E.onChange(paint); addEventListener('pageshow', function (e) { if (e.persisted) paint(); }); addEventListener('storage', paint);
})();
