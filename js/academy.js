/* Heliora — Cosmic Academy: trang giới thiệu hai lộ trình chuyên (Coming soon).
   Thêm môn chuyên mới (Tin, Lí, Hóa, Sinh): thêm phần tử vào TRACKS với field khác 'math'. */
(function () {
  'use strict';
  var E = window.EduLang, $ = function (i) { return document.getElementById(i); }, L = function (o, h) { return E.L(o, h); };
  var TRACKS = [
    {
      id: 'lop-8', field: 'math', n: '8', c: '#4fd1c5', code: { vi: 'Foundation Expedition', en: 'Foundation Expedition' },
      t: { vi: 'Hành trình xây nền chuyên', en: 'Building the foundation' },
      p: { vi: 'Dành cho học sinh lớp 8 muốn học Toán sâu hơn chương trình. Mục tiêu là biết lập luận nhiều bước và tự viết được một chứng minh, không phải học trước lớp 10.', en: 'For Grade 8 students who want to go deeper than the syllabus. The aim is to reason through several steps and write your own proofs, not to race ahead to Grade 10.' },
      g: [{ vi: 'Viết một chứng minh đủ bước', en: 'Write a complete proof' }, { vi: 'Phân tích đa thức thành thạo', en: 'Factorise polynomials with confidence' }, { vi: 'Thử trường hợp nhỏ rồi tổng quát', en: 'Try small cases, then generalise' }],
      r: [
        [{ vi: 'Tư duy toán học', en: 'Mathematical thinking' }, { vi: 'Đặt giả thuyết, tìm phản ví dụ, lập luận đảo', en: 'Conjectures, counterexamples, working backwards' }],
        [{ vi: 'Đại số nền tảng', en: 'Core algebra' }, { vi: 'Hằng đẳng thức và biến đổi có mục đích', en: 'Identities and purposeful manipulation' }],
        [{ vi: 'Phân tích đa thức', en: 'Factorising polynomials' }, { vi: 'Tách hạng tử, thêm bớt, đặt ẩn phụ', en: 'Splitting terms, adding and subtracting, substitution' }],
        [{ vi: 'Số học', en: 'Number theory' }, { vi: 'Chia hết, số nguyên tố, đồng dư', en: 'Divisibility, primes, congruences' }],
        [{ vi: 'Phương trình', en: 'Equations' }, { vi: 'Phương trình tích, chứa ẩn ở mẫu, nghiệm nguyên đơn giản', en: 'Product form, rational equations, simple integer solutions' }],
        [{ vi: 'Hình học', en: 'Geometry' }, { vi: 'Tứ giác, định lí Thalès, tam giác đồng dạng', en: 'Quadrilaterals, the intercept theorem, similar triangles' }],
        [{ vi: 'Tổ hợp cơ bản', en: 'Basic combinatorics' }, { vi: 'Đếm có hệ thống, nguyên lí Dirichlet, tô màu', en: 'Systematic counting, the pigeonhole principle, colouring' }],
        [{ vi: 'Suy luận nhiều bước', en: 'Multi-step reasoning' }, { vi: 'Ghép nhiều ý thành một lời giải hoàn chỉnh', en: 'Joining several ideas into one full solution' }]],
      ex: { q: { vi: 'Cắt bỏ hai ô ở hai góc đối diện của bàn cờ 8 × 8. Có thể phủ kín 62 ô còn lại bằng 31 quân domino, mỗi quân che đúng hai ô kề nhau, hay không?', en: 'Remove two opposite corner squares from an 8 × 8 chessboard. Can the remaining 62 squares be covered by 31 dominoes, each covering exactly two adjacent squares?' }, h: { vi: 'Hãy để ý màu của hai ô bị cắt, rồi màu của hai ô mà một quân domino che.', en: 'Look at the colour of the two removed squares, then at the colours of the two squares a domino covers.' }, a: { vi: 'Không thể. Hai ô góc đối diện cùng màu, nên bàn cờ còn 32 ô màu này và 30 ô màu kia. Mỗi quân domino luôn che một ô mỗi màu, nên 31 quân che 31 ô mỗi màu. Hai số này không khớp.', en: 'It is impossible. Opposite corners have the same colour, so 32 squares of one colour and 30 of the other remain. Every domino covers one square of each colour, so 31 dominoes cover 31 of each. The counts do not match.' } }
    },
    {
      id: 'lop-9', field: 'math', n: '9', c: '#f2b866', code: { vi: 'Entrance Mission', en: 'Entrance Mission' },
      t: { vi: 'Chinh phục kỳ thi vào 10 chuyên', en: 'Into a specialised high school' },
      p: { vi: 'Dành cho học sinh lớp 9 chuẩn bị thi vào lớp 10 chuyên Toán. Trọng tâm là các mảng hay gặp trong đề, luyện đề trọn vẹn và trình bày chứng minh đủ ý.', en: 'For Grade 9 students preparing for the specialised maths entrance exam. The focus is on recurring exam areas, full practice papers and proofs that are written out completely.' },
      g: [{ vi: 'Nhận ra hướng đi của một bài lạ', en: 'Find a way into an unfamiliar problem' }, { vi: 'Làm trọn một đề đúng thời gian', en: 'Finish a full paper on time' }, { vi: 'Trình bày không mất điểm ý', en: 'Write proofs that keep every mark' }],
      r: [
        [{ vi: 'Đại số nâng cao', en: 'Advanced algebra' }, { vi: 'Biểu thức đối xứng, đa thức, định lí Viète', en: 'Symmetric expressions, polynomials, Vieta’s formulas' }],
        [{ vi: 'Phương trình và hệ', en: 'Equations and systems' }, { vi: 'Vô tỉ, hệ đối xứng, đánh giá hai vế', en: 'Radical equations, symmetric systems, bounding both sides' }],
        [{ vi: 'Số học', en: 'Number theory' }, { vi: 'Đồng dư, số chính phương, phương trình nghiệm nguyên', en: 'Congruences, perfect squares, integer equations' }],
        [{ vi: 'Bất đẳng thức', en: 'Inequalities' }, { vi: 'AM-GM, Cauchy-Schwarz, chọn điểm rơi', en: 'AM-GM, Cauchy-Schwarz, finding the equality case' }],
        [{ vi: 'Cực trị', en: 'Extreme values' }, { vi: 'Tìm giá trị lớn nhất, nhỏ nhất và chỉ ra dấu bằng', en: 'Find maxima and minima, and show when they occur' }],
        [{ vi: 'Hình học tổng hợp', en: 'Synthetic geometry' }, { vi: 'Tứ giác nội tiếp, tiếp tuyến, đồng quy, thẳng hàng', en: 'Cyclic quadrilaterals, tangents, concurrency, collinearity' }],
        [{ vi: 'Tổ hợp', en: 'Combinatorics' }, { vi: 'Bất biến, nguyên lí cực hạn, trò chơi', en: 'Invariants, the extremal principle, games' }],
        [{ vi: 'Bài toán tổng hợp', en: 'Mixed problems' }, { vi: 'Kết hợp nhiều mảng trong một bài', en: 'Several areas in a single problem' }],
        [{ vi: 'Luyện đề tuyển sinh chuyên', en: 'Entrance paper practice' }, { vi: 'Đề trọn vẹn, có thời gian và biểu điểm', en: 'Full timed papers with a marking scheme' }],
        [{ vi: 'Trình bày chứng minh', en: 'Writing proofs' }, { vi: 'Viết đủ điều kiện, đủ lí do, đủ kết luận', en: 'State every condition, reason and conclusion' }]],
      ex: { q: { vi: 'Cho a, b > 0 và a + b = 1. Tìm giá trị nhỏ nhất của P = 1/a + 1/b.', en: 'Let a, b > 0 with a + b = 1. Find the minimum value of P = 1/a + 1/b.' }, h: { vi: 'Quy đồng P, rồi tìm xem tích ab lớn nhất là bao nhiêu.', en: 'Combine the fractions, then ask how large the product ab can be.' }, a: { vi: 'P = (a + b)/(ab) = 1/(ab). Vì (a − b)² ≥ 0 nên ab ≤ (a + b)²/4 = 1/4, suy ra P ≥ 4. Dấu bằng xảy ra khi a = b = 1/2. Vậy P nhỏ nhất bằng 4.', en: 'P = (a + b)/(ab) = 1/(ab). Since (a − b)² ≥ 0, we have ab ≤ (a + b)²/4 = 1/4, so P ≥ 4. Equality holds when a = b = 1/2. The minimum is 4.' } }
    }
  ];
  var cur = /lop-9/.test(location.hash) ? 1 : 0;

  // Lộ trình là một chòm sao: lớp 8 lan rộng dần, lớp 9 đi lên một đích
  function map(t, i) {
    var n = t.r.length, W = 1000, H = 250, P = t.r.map(function (_, k) { var u = k / (n - 1), x = 40 + u * (W - 80); return [x, i ? 220 - 190 * Math.pow(u, 1.35) + (k % 2 ? 16 : -8) : 130 + (k % 2 ? 1 : -1) * (24 + 52 * u)]; });
    var d = P.map(function (p, k) { return (k ? 'L' : 'M') + p[0].toFixed(0) + ' ' + p[1].toFixed(0); }).join('');
    return '<svg class="ac-map" viewBox="0 0 ' + W + ' ' + H + '" aria-hidden="true"><path pathLength="1" d="' + d + '"/>' + P.map(function (p, k) { var e = k === n - 1; return '<circle cx="' + p[0].toFixed(0) + '" cy="' + p[1].toFixed(0) + '" r="' + (e ? 11 : 6) + '" style="--i:' + k + '"' + (e ? ' class="s"' : '') + '/><text x="' + p[0].toFixed(0) + '" y="' + (p[1] + 32).toFixed(0) + '">' + (k + 1) + '</text>'; }).join('') + '</svg>';
  }
  function paint(anim) {
    var t = TRACKS[cur];
    $('acHead').innerHTML = '<p class="soon">Coming soon</p><h1>Cosmic Academy</h1><p class="ac-tag" lang="en">Build the foundation. Reach beyond.</p><p>' + L({ vi: 'Hai lộ trình Toán cho học sinh muốn vào lớp chuyên. Nội dung đang được soạn, chưa mở học và chưa có ngày ra mắt. Trang này cho bạn xem trước sẽ học gì.', en: 'Two maths paths for students aiming at specialised classes. The content is still being written, so lessons are not open and there is no launch date yet. This page previews what you will study.' }, true) + '</p>';
    $('acTabs').innerHTML = TRACKS.map(function (x, i) { return '<a href="#' + x.id + '" style="--c:' + x.c + '"' + (i === cur ? ' aria-current="true"' : '') + '><b>' + L({ vi: 'Lớp ' + x.n, en: 'Grade ' + x.n }) + '</b><span>' + L(x.t) + '</span></a>'; }).join('');
    $('acBody').innerHTML = '<div class="ac-int"><div><p class="soon" lang="en">' + t.code.en + '</p><h2>' + L(t.t, true) + '</h2><p>' + L(t.p, true) + '</p></div><div><h3>' + L({ vi: 'Sau lộ trình này, bạn có thể', en: 'By the end you can' }) + '</h3><ul>' + t.g.map(function (g) { return '<li>' + L(g, true) + '</li>'; }).join('') + '</ul></div></div>' +
      '<h3 class="ac-h">' + L({ vi: 'Lộ trình dự kiến', en: 'Planned roadmap' }) + '</h3>' + map(t, cur) + '<ol class="ac-r">' + t.r.map(function (r) { return '<li><b>' + L(r[0]) + '</b><span>' + L(r[1], true) + '</span></li>'; }).join('') + '</ol>' +
      '<section class="ac-ex"><h3>' + L({ vi: 'Một bài theo tinh thần lộ trình này', en: 'A problem in the spirit of this path' }) + '</h3><p class="q">' + L(t.ex.q, true) + '</p><details><summary>' + L({ vi: 'Gợi ý', en: 'Hint' }) + '</summary><p>' + L(t.ex.h, true) + '</p></details><details><summary>' + L({ vi: 'Lời giải', en: 'Solution' }) + '</summary><p>' + L(t.ex.a, true) + '</p></details></section>';
    $('acMore').innerHTML = '<h2>' + L({ vi: 'Trong lúc chờ', en: 'In the meantime' }) + '</h2><p>' + L({ vi: 'Phần Toán trong Dark Arts có nhiều kỹ thuật kèm chứng minh, dùng được ngay để tập cách lập luận. Nội dung thuộc chương trình lớp 10.', en: 'The maths section of Dark Arts has many techniques with full proofs, good practice for reasoning right now. It follows the Grade 10 syllabus.' }, true) + '</p><a class="b2" href="kho-cong-thuc.html">' + L({ vi: 'Mở Dark Arts', en: 'Open Dark Arts' }) + '</a><p class="ac-later">' + L({ vi: 'Chuyên Toán được làm trước. Chuyên Tin, Lí, Hóa và Sinh có thể được thêm sau.', en: 'Maths comes first. Specialised tracks in Informatics, Physics, Chemistry and Biology may follow.' }, true) + '</p>';
    document.title = 'Cosmic Academy · Heliora';
    if (anim) { var b = $('acBody'); b.classList.remove('swap'); void b.offsetWidth; b.classList.add('swap'); }
  }
  paint(); E.onChange(function () { paint(); });
  addEventListener('hashchange', function () { var n = /lop-9/.test(location.hash) ? 1 : 0; if (n !== cur) { cur = n; paint(true); } });
  // đổi tab không được kéo trang nhảy xuống
  $('acTabs').addEventListener('click', function (e) { var a = e.target.closest('a'); if (!a) return; e.preventDefault(); history.replaceState(null, '', a.getAttribute('href')); dispatchEvent(new HashChangeEvent('hashchange')); $('acTabs').children[cur].focus({ preventScroll: true }); });
})();
