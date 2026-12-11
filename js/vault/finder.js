/* =====================================================================
   DARK ARTS OF SCHOOL SCIENCE — Interactive Technique Finder
   "Which Technique Should I Use?" — Honest condition-aware matcher
   ===================================================================== */
(function (root) {
  'use strict';

  function L(o, html) {
    return root.EduLang ? root.EduLang.L(o, Boolean(html)) : (o && (o.vi || o.en)) || '';
  }

  var GIVENS = [
    { id: 'vec-lengths', sub: 'mathematics', label: { vi: 'Biết độ dài vector / 3 cạnh tam giác (thiếu góc)', en: 'Vector lengths / 3 sides known (no angle)' }, ids: ['dot-from-sides', 'dot-from-sum-diff', 'median-product', 'leibniz-centroid'] },
    { id: 'vec-sum', sub: 'mathematics', label: { vi: 'Biểu thức tổng nhiều vector cùng gốc M (trọng tâm/trung điểm)', en: 'Weighted sum of anchored vectors (MA, MB, MC)' }, ids: ['centroid-vector-sum', 'midpoint-vector-relation', 'geometric-to-vector-equations', 'vector-decomposition-basis', 'collinear-sum-one'] },
    { id: 'coord-xy', sub: 'mathematics', label: { vi: 'Cho tọa độ điểm (x,y) hoặc hình có góc vuông tự nhiên', en: 'Coordinate points (x,y) or orthogonal shape' }, ids: ['perpendicular-dot-zero', 'parallel-proportional-components', 'vector-projection-length', 'coord-vs-synthetic', 'coord-parallel-diff', 'coord-perp-dot', 'geom-distance-locus'] },
    { id: 'quad-expr', sub: 'mathematics', label: { vi: 'Biểu thức / phương trình bậc hai, đối xứng, căn thức', en: 'Quadratic equations, roots, symmetry, or paired radicals' }, ids: ['complete-square-structure', 'quadratic-vertex-symmetry', 'discriminant-parametric-roots', 'quadratic-sign-roots', 'recover-quadratic-from-roots', 'vieta-symmetric-roots', 'algebraic-symmetry-substitution', 'factor-by-structure', 'quadratic-optimization', 'equivalent-inequalities', 'geom-distance-locus'] },
    { id: 'geom-ratios', sub: 'mathematics', label: { vi: 'Điểm chia cạnh tam giác / tứ giác / đường trung tuyến / phân giác', en: 'Side subdivisions, midpoints, medians, or bisectors' }, ids: ['geom-midpoint-midline', 'geom-centroid-ratio', 'geom-area-proportion', 'geom-similar-elimination', 'geom-auxiliary-decomp'] },
    { id: 'prob-count', sub: 'mathematics', label: { vi: 'Từ khóa "ít nhất một", rút mẫu, hoặc nhiều nhóm khác cỡ', en: '"At least one", random draws, or unequal group averages' }, ids: ['prob-complement', 'prob-multiplication-independence', 'stat-weighted-average', 'prob-theoretical-vs-empirical', 'prob-disjoint-cases'] },
    { id: 'pct-rate', sub: 'mathematics', label: { vi: 'Tăng/giảm % liên tiếp, lãi kép, hoặc phóng đại đồng dạng', en: 'Sequential %, compound growth, or uniform scaling' }, ids: ['pct-successive-multiplier', 'pct-reverse-discount', 'pct-compound-growth', 'pct-scale-dimension'] },
    { id: 'chem-mix', sub: 'chemistry', label: { vi: 'Hỗn hợp nhiều chất / chuỗi oxit qua axit (ẩn từng chất)', en: 'Unknown mixture components or multi-step oxide chain' }, ids: ['chem-mass-conservation', 'chem-atom-conservation', 'chem-electron-conservation', 'chem-equivalent-paths', 'chem-charge-conservation'] },
    { id: 'chem-quant', sub: 'chemistry', label: { vi: 'Số mol ban đầu 2 chất, hiệu suất H%, hoặc khí (T, P)', en: 'Two reactant amounts, reaction yield %, or gas (T,P)' }, ids: ['chem-mole-ratio', 'chem-limiting-reactant', 'chem-mole-mass-particles', 'chem-reaction-yield', 'chem-gas-conditions', 'chem-empirical-formula'] },
    { id: 'chem-sol', sub: 'chemistry', label: { vi: 'Pha loãng hay pha trộn hai dung dịch khác nồng độ', en: 'Diluting a stock or blending two solution concentrations' }, ids: ['chem-dilution', 'chem-weighted-concentration', 'chem-charge-conservation'] },
    { id: 'bio-gen', sub: 'biology', label: { vi: 'Phép lai nhiều cặp gen, lai phân tích hoặc sơ đồ phả hệ', en: 'Multi-trait crosses, testcrosses, or human pedigrees' }, ids: ['bio-prob-rules', 'bio-independent-vs-linkage', 'bio-punnett-decomposition', 'bio-pedigree-elimination'] },
    { id: 'bio-cell-dna', sub: 'biology', label: { vi: 'ADN hai mạch, phiên/dịch mã, nguyên phân – giảm phân hoặc sinh thái', en: 'DNA strands, transcription/translation, cell division, or ecology' }, ids: ['bio-mitosis-meiosis-counts', 'bio-dna-chargaff', 'bio-dna-strands', 'bio-codon-amino-acid', 'bio-mitosis-vs-meiosis-contrast', 'bio-dna-replication-semi', 'bio-population-ecology'] }
  ];

  var GOALS = [
    { id: 'goal-angle-dot', label: { vi: 'Tính tích vô hướng / góc / kiểm vuông góc hoặc song song', en: 'Compute dot product / prove 90° or collinearity' }, ids: ['dot-from-sides', 'dot-from-sum-diff', 'perpendicular-dot-zero', 'collinear-sum-one', 'parallel-proportional-components', 'median-product', 'coord-parallel-diff', 'coord-perp-dot', 'coord-vs-synthetic'] },
    { id: 'goal-opt', label: { vi: 'Tìm giá trị lớn nhất / nhỏ nhất / quỹ tích điểm', en: 'Find minimum, maximum, or geometric locus' }, ids: ['leibniz-centroid', 'geometric-to-vector-equations', 'centroid-vector-sum', 'midpoint-vector-relation', 'complete-square-structure', 'quadratic-optimization', 'equivalent-inequalities', 'geom-distance-locus'] },
    { id: 'goal-roots', label: { vi: 'Biện luận nghiệm, xét dấu hoặc dựng lại đa thức', en: 'Analyze roots, inequality signs, or reconstruct quadratic' }, ids: ['quadratic-vertex-symmetry', 'discriminant-parametric-roots', 'quadratic-sign-roots', 'recover-quadratic-from-roots', 'vieta-symmetric-roots', 'algebraic-symmetry-substitution', 'factor-by-structure'] },
    { id: 'goal-geo', label: { vi: 'Tính độ dài đoạn cắt, chiều cao hoặc tỉ số diện tích', en: 'Find segment lengths, heights, or area ratios' }, ids: ['vector-decomposition-basis', 'vector-projection-length', 'geom-midpoint-midline', 'geom-centroid-ratio', 'geom-area-proportion', 'geom-similar-elimination', 'geom-auxiliary-decomp'] },
    { id: 'goal-prob-real', label: { vi: 'Đếm không trùng, xác suất, trung bình đúng hay giá gốc %', en: 'Count disjoint cases, weighted mean, probability, or original price' }, ids: ['prob-complement', 'prob-multiplication-independence', 'stat-weighted-average', 'prob-theoretical-vs-empirical', 'prob-disjoint-cases', 'pct-successive-multiplier', 'pct-reverse-discount', 'pct-compound-growth', 'pct-scale-dimension'] },
    { id: 'goal-chem', label: { vi: 'Tính muối khan, thể tích khí, C%, hiệu suất hoặc CTPT', en: 'Find dry salt mass, gas volume, C%, yield, or formula' }, ids: ['chem-mole-ratio', 'chem-limiting-reactant', 'chem-mass-conservation', 'chem-atom-conservation', 'chem-electron-conservation', 'chem-mole-mass-particles', 'chem-dilution', 'chem-weighted-concentration', 'chem-empirical-formula', 'chem-reaction-yield', 'chem-gas-conditions', 'chem-charge-conservation', 'chem-equivalent-paths'] },
    { id: 'goal-bio', label: { vi: 'Tính xác suất đời con, số NST/aa/nuclêôtit hay mật độ quần thể', en: 'Find genetic odds, DNA/amino-acid/chromosome counts, or ecology' }, ids: ['bio-prob-rules', 'bio-independent-vs-linkage', 'bio-punnett-decomposition', 'bio-pedigree-elimination', 'bio-mitosis-meiosis-counts', 'bio-dna-chargaff', 'bio-dna-strands', 'bio-codon-amino-acid', 'bio-mitosis-vs-meiosis-contrast', 'bio-dna-replication-semi', 'bio-population-ecology'] }
  ];

  function renderFinder(entries, container, onOpenEntry) {
    var state = { subject: 'all', givenId: '', goalId: '' };

    function render() {
      var visibleGivens = GIVENS.filter(function (g) {
        return state.subject === 'all' || g.sub === state.subject;
      });
      if (state.givenId && !visibleGivens.some(function (g) { return g.id === state.givenId; })) {
        state.givenId = '';
      }

      var matches = [];
      if (state.givenId || state.goalId || state.subject !== 'all') {
        var gObj = visibleGivens.find(function (g) { return g.id === state.givenId; });
        var oObj = GOALS.find(function (o) { return o.id === state.goalId; });

        entries.forEach(function (e) {
          if (state.subject !== 'all' && e.subject !== state.subject) return;
          var score = 0;
          var reasons = [];
          if (gObj && gObj.ids.indexOf(e.id) >= 0) {
            score += 3;
            reasons.push(L(gObj.label));
          }
          if (oObj && oObj.ids.indexOf(e.id) >= 0) {
            score += 3;
            reasons.push(L(oObj.label));
          }
          if (!state.givenId && !state.goalId && state.subject !== 'all') {
            score = e.usefulScore ? e.usefulScore / 20 : 1;
          }
          if (score > 0) {
            matches.push({ entry: e, score: score, reasons: reasons });
          }
        });
        matches.sort(function (a, b) {
          if (b.score !== a.score) return b.score - a.score;
          return (b.entry.usefulScore || 0) - (a.entry.usefulScore || 0);
        });
      }

      var html = '<div class="v-finder-box">' +
        '<div class="v-finder-step">' +
          '<h4>1. ' + L({ vi: 'Chọn môn học', en: 'Choose Subject' }) + '</h4>' +
          '<div class="v-chips">' +
            ['all', 'mathematics', 'chemistry', 'biology'].map(function (s) {
              var lbl = s === 'all' ? L({ vi: 'Cả 3 môn', en: 'All 3 Subjects' }) : L((root.VaultSchema.ALLOWED_SUBJECTS[s] || {}));
              return '<button type="button" class="v-chip" data-fsub="' + s + '" aria-pressed="' + (state.subject === s) + '">' + lbl + '</button>';
            }).join('') +
          '</div>' +
        '</div>' +
        '<div class="v-finder-step">' +
          '<h4>2. ' + L({ vi: 'Đề bài đang cho những dữ kiện gì?', en: 'What Information Is Given in Your Problem?' }) + '</h4>' +
          '<div class="v-chips">' +
            visibleGivens.map(function (g) {
              return '<button type="button" class="v-chip" data-fgiven="' + g.id + '" aria-pressed="' + (state.givenId === g.id) + '">' + L(g.label) + '</button>';
            }).join('') +
          '</div>' +
        '</div>' +
        '<div class="v-finder-step">' +
          '<h4>3. ' + L({ vi: 'Bạn cần tìm hoặc chứng minh điều gì?', en: 'What Are You Trying to Find or Prove?' }) + '</h4>' +
          '<div class="v-chips">' +
            GOALS.map(function (o) {
              return '<button type="button" class="v-chip" data-fgoal="' + o.id + '" aria-pressed="' + (state.goalId === o.id) + '">' + L(o.label) + '</button>';
            }).join('') +
          '</div>' +
        '</div>' +
      '</div>';

      if (!state.givenId && !state.goalId) {
        html += '<div class="v-empty">' + L({
          vi: 'Hãy chọn ít nhất 1 dữ kiện ở Bước 2 hoặc mục tiêu ở Bước 3 để hệ thống đối chiếu điều kiện và đề xuất đúng kỹ thuật giải.',
          en: 'Select at least one Given (Step 2) or Goal (Step 3) above so we can verify prerequisites and recommend matching techniques honestly.'
        }) + '</div>';
      } else if (!matches.length) {
        html += '<div class="v-empty"><strong>' + L({
          vi: 'Không đủ dữ kiện tương thích trong tổ hợp bạn vừa chọn.',
          en: 'No single technique matches that exact combination of constraints.'
        }) + '</strong><br><small>' + L({
          vi: 'Gợi ý: hãy kiểm tra lại môn học ở Bước 1 hoặc bớt ràng buộc để xem tất cả công cụ khả dụng.',
          en: 'Tip: check your selected Subject in Step 1 or clear one filter chip—never force a method when required assumptions are missing.'
        }) + '</small></div>';
      } else {
        var topList = matches.slice(0, 12);
        html += '<div class="v-sec-head"><h2>' + L({ vi: 'Đề xuất phù hợp nhất (' + matches.length + ')', en: 'Recommended Techniques (' + matches.length + ' matches)' }) + '</h2>' +
          '<button type="button" class="v-btn-ghost" id="vfReset">' + L({ vi: 'Chọn lại', en: 'Reset Finder' }) + '</button></div>';
        html += '<div class="v-featured-grid">';
        topList.forEach(function (m) {
          var e = m.entry;
          var subCls = e.subject === 'mathematics' ? 'v-sub-math' : (e.subject === 'chemistry' ? 'v-sub-chem' : 'v-sub-bio');
          var whyText = m.reasons.length
            ? (L({ vi: 'Khớp do: ', en: 'Matches: ' }) + m.reasons.join(' + '))
            : L({ vi: 'Phù hợp mức độ phổ biến', en: 'High-utility technique' });
          html += '<div class="v-match-card ' + subCls + '">' +
            '<div class="v-card-top">' +
              '<span class="v-pill v-pill-sub">' + L(root.VaultSchema.ALLOWED_SUBJECTS[e.subject]) + '</span>' +
              '<span class="v-pill">' + L({ vi: 'Điểm khớp', en: 'Fit' }) + ' ' + Math.round((m.score / 6) * 100) + '%</span>' +
            '</div>' +
            '<h4 style="margin:4px 0">' + L(e.title, true) + '</h4>' +
            '<div class="v-why-badge">' + whyText + '</div>' +
            '<p class="v-card-use"><strong>' + L({ vi: 'Nhận diện:', en: 'Clue:' }) + '</strong> ' + L(e.recognitionClues) + '</p>' +
            '<p class="v-card-use" style="color:#fde68a"><strong>' + L({ vi: 'Điều kiện:', en: 'Gate:' }) + '</strong> ' + L(e.conditions).slice(0, 130) + '...</p>' +
            '<div><button type="button" class="v-btn-pri" data-fopen="' + e.id + '">' + L({ vi: 'Mở chứng minh & ví dụ →', en: 'Open Proof & Example →' }) + '</button></div>' +
          '</div>';
        });
        html += '</div>';
      }

      container.innerHTML = html;

      container.querySelectorAll('[data-fsub]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          state.subject = btn.getAttribute('data-fsub');
          render();
        });
      });
      container.querySelectorAll('[data-fgiven]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var gid = btn.getAttribute('data-fgiven');
          state.givenId = state.givenId === gid ? '' : gid;
          render();
        });
      });
      container.querySelectorAll('[data-fgoal]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var oid = btn.getAttribute('data-fgoal');
          state.goalId = state.goalId === oid ? '' : oid;
          render();
        });
      });
      var resetBtn = container.querySelector('#vfReset');
      if (resetBtn) {
        resetBtn.addEventListener('click', function () {
          state = { subject: 'all', givenId: '', goalId: '' };
          render();
        });
      }
      container.querySelectorAll('[data-fopen]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          onOpenEntry(btn.getAttribute('data-fopen'));
        });
      });
      if (root.VaultApp && root.VaultApp.typeset) root.VaultApp.typeset(container);
    }

    render();
  }

  root.VaultFinder = { renderFinder: renderFinder };
})(typeof window !== 'undefined' ? window : globalThis);
