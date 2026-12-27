/* Heliora — dữ liệu 7 môn (dùng chung trang chủ + trang môn học) và bộ đọc tiến độ.
   Số đề / mô phỏng / kỹ thuật được kiểm bằng tools/check-counts.node.js, không ước lượng. */
(function () {
  'use strict';
  var go = function (k) { return 'luyen-tap.html#go=' + k; };
  function dna() {
    var a = 'M', b = 'M', r = '', x, s;
    for (x = 0; x <= 320; x += 4) { s = Math.sin(x / 320 * Math.PI * 4); a += (x ? 'L' : '') + x + ' ' + (100 + 46 * s).toFixed(1); b += (x ? 'L' : '') + x + ' ' + (100 - 46 * s).toFixed(1); if (x % 16 === 0 && Math.abs(s) > .25) r += 'M' + x + ' ' + (100 + 46 * s).toFixed(1) + 'V' + (100 - 46 * s).toFixed(1); }
    return '<path d="' + r + '" class="f"/><path d="' + a + '"/><path d="' + b + '" opacity=".55"/>';
  }
  var ART = {
    math: '<path class="f" d="M0 160H320M96 0V200M36 0V200M156 0V200M216 0V200M276 0V200M0 40H320M0 100H320"/><path d="M96 160 216 124M96 160 132 52" stroke-width="2.6"/><path d="M216 124 252 16M132 52 252 16" stroke-dasharray="4 6" opacity=".6"/><path d="M96 160 252 16" class="k" stroke-width="2.8"/><path class="k" d="M240 19 252 16 247 28"/><path d="M206 121 216 124 208 131M127 62 132 52 138 61"/><circle cx="96" cy="160" r="4" class="s"/>',
    physics: '<path class="f" d="M70 18H250"/><path d="M160 18 160 152" opacity=".18"/><path d="M160 18 107 141" opacity=".35"/><path d="M160 18 213 141" opacity=".35"/><path d="M160 18 70 117" stroke-width="2.4"/><path class="f" d="M66 122A134 134 0 0 0 254 114" stroke-dasharray="3 6"/><circle cx="160" cy="152" r="12" opacity=".25"/><circle cx="107" cy="141" r="12" opacity=".45"/><circle cx="213" cy="141" r="12" opacity=".45"/><circle cx="68" cy="119" r="13" class="s"/><path class="k" d="M68 119 98 150M98 138V150H86" stroke-width="2.6"/>',
    chemistry: '<path d="M160 88 92 140M160 88 228 140" stroke-width="7" opacity=".4"/><circle cx="160" cy="84" r="36" class="b"/><circle cx="86" cy="144" r="21" class="b"/><circle cx="234" cy="144" r="21" class="b"/><path class="k" d="M134 124A46 46 0 0 0 186 124"/><g class="t"><text x="160" y="92">O</text><text x="86" y="150">H</text><text x="234" y="150">H</text><text x="160" y="152" class="m">104,5°</text></g>',
    biology: dna(),
    english: '<g class="t"><text x="104" y="132" style="font-size:118px">A</text><text x="196" y="132" style="font-size:118px;opacity:.5">a</text><text x="160" y="178" class="m">/ˈlæŋɡwɪdʒ/</text></g>',
    literature: '<path class="f" d="M84 20V184"/><path d="M104 42H246M104 66H214M104 90H262M104 114H190M104 138H238M104 162H206" opacity=".55"/><g class="t"><text x="52" y="84" style="font-size:88px">“</text></g><path class="k" d="M104 97H262"/>',
    history: '<path d="M20 132H300"/><path class="f" d="M40 124V140M80 124V140M120 124V140M160 124V140M200 124V140M240 124V140M280 124V140"/><path d="M132 112V58M148 112V58M172 112V58M188 112V58M122 112H198M122 58H198M118 50 160 30 202 50Z"/><circle cx="80" cy="132" r="5" class="s"/><circle cx="240" cy="132" r="5" class="s"/><path class="k" d="M160 132V166"/>'
  };
  // Một bộ biểu tượng chung: lưới 24, nét 1,6, đầu tròn; nằm trên thiên thể được mặt trời chiếu sáng.
  var GLYPH = {
    math: '<path d="M2.8 13.2h2.6l3.2 6.6L12.8 4.2h8.4"/><path d="m14 10 5.4 7M19.4 10 14 17"/>',
    physics: '<ellipse cx="12" cy="12" rx="10" ry="3.9"/><ellipse cx="12" cy="12" rx="10" ry="3.9" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="3.9" transform="rotate(120 12 12)"/><circle cx="12" cy="12" r="1.7" class="s"/>',
    chemistry: '<path class="f" d="M7.6 14.2h8.8l2.5 4.4a1.6 1.6 0 0 1-1.4 2.4h-11a1.6 1.6 0 0 1-1.4-2.4z"/><path d="M8.6 3h6.8M9.9 3v6.6l-4.8 8.9A1.7 1.7 0 0 0 6.6 21h10.8a1.7 1.7 0 0 0 1.5-2.5l-4.8-8.9V3M7.5 14.2h9"/>',
    biology: '<path d="M7 2c0 5.2 10 6 10 10S7 16.8 7 22M17 2c0 5.2-10 6-10 10s10 4.8 10 10"/><path d="M7.8 4.6h8.4M7.8 19.4h8.4M7.5 10.6h9M7.5 13.4h9" opacity=".75"/>',
    english: '<path d="M5 4h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-7l-4.6 3.8V17H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/><path d="m9.2 13.6 2.8-6.4 2.8 6.4M10.2 11.5h3.6"/>',
    literature: '<path d="M12 6.6C9.9 5 6.9 4.4 3 4.7v13.4c3.9-.3 6.9.3 9 1.9 2.1-1.6 5.1-2.2 9-1.9V4.7c-3.9-.3-6.9.3-9 1.9zM12 6.6V20"/><path d="M6 9c1.2 0 2.2.2 3.2.6M6 12.4c1.2 0 2.2.2 3.2.6M18 9c-1.2 0-2.2.2-3.2.6M18 12.4c-1.2 0-2.2.2-3.2.6" opacity=".75"/>',
    history: '<path d="M3.5 8.8 12 3.8l8.5 5zM3.5 20.5h17M5 17.6h14M6.8 11.2v4M12 11.2v4M17.2 11.2v4"/>'
  };
  var S = [
    { id: 'math', c: '#8f9cff', t: { vi: 'Toán', en: 'Mathematics' }, exams: 13, sims: 8, arts: 40, q: { vi: 'Nhìn thấy cấu trúc trước khi tính.', en: 'See the structure before you calculate.' } },
    { id: 'physics', c: '#7cc7ff', t: { vi: 'Vật Lí', en: 'Physics' }, exams: 13, sims: 9, arts: 0, q: { vi: 'Mọi chuyển động đều có phương trình.', en: 'Every motion has an equation.' } },
    { id: 'chemistry', c: '#4fd1c5', t: { vi: 'Hóa học', en: 'Chemistry' }, exams: 2, sims: 8, arts: 13, q: { vi: 'Hình dạng phân tử quyết định tính chất.', en: 'Shape decides how a molecule behaves.' } },
    { id: 'biology', c: '#9bd88a', t: { vi: 'Sinh học', en: 'Biology' }, exams: 2, sims: 8, arts: 11, q: { vi: 'Từ một tế bào đến cả quần thể.', en: 'From a single cell to a population.' } },
    { id: 'english', c: '#f0a58f', t: { vi: 'Tiếng Anh', en: 'English' }, exams: 15, sims: 0, arts: 0, q: { vi: 'Ngữ pháp và từ vựng theo từng Unit.', en: 'Grammar and vocabulary, unit by unit.' } },
    { id: 'literature', c: '#d9a5e0', t: { vi: 'Ngữ văn', en: 'Literature' }, exams: 24, sims: 0, arts: 11, q: { vi: 'Đọc kĩ, rồi viết có luận điểm.', en: 'Read closely, then argue clearly.' } },
    { id: 'history', c: '#d8c08a', t: { vi: 'Lịch sử', en: 'History' }, exams: 10, sims: 0, arts: 0, href: 'lich-su.html', q: { vi: 'Biết điều đã xảy ra, hiểu vì sao xảy ra.', en: 'Know what happened, understand why.' } }
  ];
  S.forEach(function (s) { s.art = '<svg class="art" viewBox="0 0 320 200" aria-hidden="true">' + ART[s.id] + '</svg>'; });
  function facts(s, L) {
    var o = []; if (s.exams) o.push(L({ vi: s.exams + ' đề', en: s.exams + (s.exams === 1 ? ' paper' : ' papers') })); if (s.sims) o.push(L({ vi: s.sims + ' mô phỏng', en: s.sims + ' simulations' })); if (s.arts) o.push(L({ vi: s.arts + ' kỹ thuật', en: s.arts + ' techniques' }));
    return o.length ? o.join(', ') : L({ vi: 'Đang soạn', en: 'In preparation' });
  }

  // ---------- Tiến độ: CHỈ ĐỌC các khoá mà từng khu vực tự lưu ----------
  function rd(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  var n = function (o) { return o && typeof o === 'object' ? Object.keys(o).length : 0; };
  function progress() {
    var ex = rd('omr_exam_history', []), sim = rd('edu_sim_v1', {}), sat = rd('edu_sat_v1', {}), bi = rd('edu_bimath_v1', {}), vo = rd('edu_vocab_v1', {}), va = rd('edu_vault_v2', {}), ph = rd('vl10_progress', {}), spk = rd('edu_speaking_v1', {});
    var spkProg = (spk && spk.progress && spk.progress['living-green']) || {}, spkIds = Object.keys(spkProg);
    var spkTrees = spkIds.filter(function (k) { return spkProg[k] && typeof spkProg[k].bestScore === 'number' && spkProg[k].bestScore >= 80; }).length;
    var spkTried = spkIds.filter(function (k) { return spkProg[k] && (spkProg[k].attempts > 0 || spkProg[k].personalDone); }).length;
    if (!Array.isArray(ex)) ex = [];
    var sk = sat.sk || {}, satN = 0, satC = 0; Object.keys(sk).forEach(function (k) { satN += sk[k].n || 0; satC += sk[k].c || 0; });
    var phA = Object.keys(ph || {}).map(function (k) { return ph[k]; }).filter(function (p) { return p && p.solved; });
    var sc = ex.map(function (e) { return parseFloat(e.score); }).filter(isFinite);
    var P = {
      exams: ex, avg: sc.length ? sc.reduce(function (a, b) { return a + b; }, 0) / sc.length : null, best: sc.length ? Math.max.apply(null, sc) : null,
      simOpened: Object.keys(sim).filter(function (k) { return sim[k].visited; }), simDone: Object.keys(sim).filter(function (k) { return sim[k].challenge; }),
      satN: satN, satC: satC, satTests: (sat.hist || []).length, biTests: (bi.hist || []).length, biWrong: (bi.wrong || []).length,
      vocab: n(vo.nb), speakingTrees: spkTrees, speakingTried: spkTried, vaultSaved: n(va.bookmarks), vaultKnown: Object.keys(va.status || {}).filter(function (k) { return va.status[k] === 'understood'; }).length, vaultNotes: Object.keys(va.notes || {}).filter(function (k) { return String(va.notes[k] || '').trim(); }),
      phys: phA.length, physOk: phA.filter(function (p) { return p.correct; }).length, mistakes: (rd('omr_review_notebook', []) || []).length, days: rd('omr_study_days', []) || [], last: rd('hl_last', null), start: rd('hl_start', null),
      notes: va.notes || {}
    };
    P.any = !!(ex.length || P.simOpened.length || satN || P.biTests || P.vocab || P.speakingTried || P.vaultSaved || P.vaultKnown || P.phys || P.mistakes);
    return P;
  }
  window.Cosmos = { subjects: S, glyph: GLYPH, by: function (id) { return S.filter(function (s) { return s.id === id; })[0]; }, facts: facts, progress: progress, go: go };
})();
