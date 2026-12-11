// Kiểm định ngân hàng SAT: chạy N đề cho mỗi mẫu × mỗi độ khó
const path = process.argv[2];
require(path);
const B = globalThis.SATBank;
const N = +(process.argv[3] || 3000);
let total = 0, fails = {}, samples = {};
function bad(tid, why, q) { fails[tid] = fails[tid] || {}; fails[tid][why] = (fails[tid][why] || 0) + 1; if (!samples[tid + why]) samples[tid + why] = q; }
for (const t of B.templates) {
  for (const d of t.diffs) {
    for (let i = 1; i <= N; i++) {
      const seed = (i * 2654435761 + d * 97) >>> 0;
      let q;
      try { q = B.make(t.id, seed, d); } catch (e) { bad(t.id, 'throw:' + e.message, null); continue; }
      total++;
      const txt = JSON.stringify([q.stem, q.explain, q.choices || [], q.spr || {}]);
      if (/undefined|NaN|Infinity|null/.test(txt)) bad(t.id, 'bad-text', q);
      if (!q.stem || !q.stem.vi || !q.stem.en || !q.explain.vi || !q.explain.en) bad(t.id, 'missing-lang', q);
      if (q.type === 'mc') {
        if (q.choices.length !== 4) bad(t.id, 'not-4-choices', q);
        if (new Set(q.choices).size !== q.choices.length) bad(t.id, 'dup-choice', q);
        if (!(q.answer >= 0 && q.answer < 4)) bad(t.id, 'answer-index', q);
      } else {
        if (!isFinite(q.spr.n / q.spr.d)) bad(t.id, 'spr-nan', q);
        if (!B.checkSpr(q, q.spr.show)) bad(t.id, 'spr-self-check', q);
        // SAT: đáp án điền phải vừa ô (≤5 ký tự dương, ≤6 âm)
        const L = q.spr.show.replace('-', '').length;
        if (L > 5 && !(q.spr.d !== 1 && false)) bad(t.id, 'spr-too-long', q);
      }
      let ok = false; try { ok = t.verify(q); } catch (e) { bad(t.id, 'verify-throw:' + e.message, q); }
      if (!ok) bad(t.id, 'VERIFY-FAIL', q);
      // tính tất định: cùng seed → cùng đề
      if (i < 5) { const q2 = B.make(t.id, seed, d); if (JSON.stringify(q2.stem) !== JSON.stringify(q.stem)) bad(t.id, 'nondeterministic', q); }
    }
  }
}
// kiểm tra checkSpr theo quy tắc SAT
const fake = { spr: { n: 2, d: 3, show: '2/3' } };
const sprCases = [['2/3', true], ['.6666', true], ['.6667', true], ['0.666', true], ['0.667', true], ['.66', false], ['0.67', false], ['4/6', true], ['0.7', false]];
const neg = { spr: { n: -7, d: 2, show: '-7/2' } };
const sprCases2 = [['-3.5', true], ['-7/2', true], ['3.5', false]];
const sprBad = sprCases.filter(([s, w]) => B.checkSpr(fake, s) !== w).concat(sprCases2.filter(([s, w]) => B.checkSpr(neg, s) !== w));
console.log('templates', B.templates.length, 'questions generated', total);
const dom = {}; B.templates.forEach(t => dom[t.domain] = (dom[t.domain] || 0) + 1); console.log('per domain', JSON.stringify(dom));
console.log('checkSpr rule mismatches', JSON.stringify(sprBad));
console.log('FAILS', JSON.stringify(fails, null, 1));
for (const k in samples) { const q = samples[k]; if (q) console.log('--', k, JSON.stringify({ p: q.p, stem: q.stem.en, choices: q.choices, answer: q.answer, spr: q.spr }).slice(0, 700)); }
