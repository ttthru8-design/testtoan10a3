/* Ráp 10 đề Lịch sử 10 cố định từ ngân hàng. Cùng seed thì luôn ra cùng một bộ đề.
   Chạy: node tools/lich-su/rap-de.node.js   →  ghi data/history10.js */
const fs = require('fs'), path = require('path');
const DC = require('./de-cuong.js'), MOI = require('./cau-moi.js');
const SEED = 20261225, N = 10;
let st = SEED >>> 0;
const rnd = () => { st = (st + 0x6D2B79F5) >>> 0; let t = st; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const mix = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* ── Ngân hàng ── */
const bank = {};
const addTn = (x, moi) => { const o = x[7] || {}; bank[x[0]] = { k: 'tn', t: x[1], s: moi ? (x[0].startsWith('TK') ? 'tham_khao' : 'moi') : 'de_cuong', q: x[2], o: x[3], a: 'ABCD'.indexOf(x[4]), e: x[5], m: x[6], ...(o.alt ? { alt: 'ABCD'.indexOf(o.alt) } : {}), ...(o.note ? { n: o.note } : {}) }; };
const addDs = (d, moi) => { bank[d.id] = { k: 'ds', t: d.t, s: moi ? 'moi' : 'de_cuong', cut: d.cut, ...(d.full ? { full: d.full } : {}), src: d.src, y: d.y, m: d.tip }; };
const addTl = (d, moi) => { bank[d.id] = { k: 'tl', t: d.t, s: moi ? 'moi' : 'de_cuong', q: d.q, h: d.hint, r: d.rub }; };
DC.tn.forEach(x => addTn(x)); DC.ds.forEach(x => addDs(x)); DC.tl.forEach(x => addTl(x));
MOI.tn.forEach(x => addTn(x, 1)); MOI.ds.forEach(x => addDs(x, 1)); MOI.tl.forEach(x => addTl(x, 1));

/* ── Các ô cần điền: mỗi ô là một "bộ bài" chia đều cho 10 đề ── */
const ids = f => Object.keys(bank).filter(f);
const dc = p => ids(id => id.startsWith(p + '-') && bank[id].k === 'tn');
const deck = (pool, need) => { let d = []; while (d.length < need) d = d.concat(mix(pool)); return d.slice(0, need); };
const POOLS = [
  [dc('DC1'), 1], [dc('DC2'), 1], [dc('DC3'), 2], [dc('DC4A'), 2], [dc('DC4B'), 2], [dc('DC5'), 3], [dc('DC6'), 3],
  [ids(i => bank[i].k === 'tn' && bank[i].s !== 'de_cuong'), 2],
  [ids(i => bank[i].k === 'ds' && bank[i].s === 'de_cuong'), 2], [ids(i => bank[i].k === 'ds' && bank[i].s !== 'de_cuong'), 1],
  [ids(i => bank[i].k === 'tl' && bank[i].s === 'de_cuong'), 1], [ids(i => bank[i].k === 'tl' && bank[i].s !== 'de_cuong'), 1]
];
let slots;

/* Nhóm câu gần giống nhau hoặc câu này lộ đáp án câu kia: không để chung một đề. */
const TRANH = [
  ['TK-01', 'DC1-02', 'DC1-04', 'DC1-05'], ['M1-02', 'DC1-05', 'DSM-01'], ['DSM-01', 'DC1-01'], ['DSM-01', 'DC1-02'], ['DSM-01', 'DC1-04'], ['TLM-01', 'DSM-01'], ['TLM-01', 'DC1-01'], ['TLM-01', 'DC1-02'], ['TLM-01', 'DC1-04'], ['TLM-01', 'TK-01'], ['TLM-01', 'M1-02'],
  ['M2-02', 'DC2-01'], ['M2-02', 'DC2-03'], ['TK-02', 'DSM-02'], ['TLM-02', 'DSM-02'],
  ['DC3-01', 'DC3-04', 'DC3-02'], ['DC3-01', 'DC3-05'], ['DC3-04', 'DC3-05'], ['DC3-03', 'M3-02', 'DC3-04'], ['DC3-06', 'DC3-08', 'DC3-07', 'DSM-03', 'TLM-03'], ['DC3-09', 'DC3-10'],
  ['DC4A-03', 'DC4A-05', 'DC4A-07', 'DC4A-09'], ['DSM-04', 'DC4A-05'], ['DSM-04', 'DC4A-09'], ['TLM-04', 'DC4A-05'], ['TLM-04', 'DC4A-09'], ['TLM-04', 'DC4A-04'], ['TLM-04', 'DSM-04'], ['DC4A-06', 'DC4A-10', 'DC4A-08'], ['DS4A-1', 'DC4A-05'], ['DS4A-1', 'DC4A-09'], ['DS4A-1', 'M4-04'], ['DS4A-1', 'DSM-06'], ['DS4A-1', 'TLM-04'], ['M4-03', 'TLM-04'], ['M4-03', 'DSM-04'],
  ['DS4B-2', 'DC4B-01'], ['DS4B-2', 'DC4B-02'], ['DS4B-2', 'DC4B-03'], ['DS4B-2', 'DC4B-08'], ['DS4B-2', 'DC4B-10'], ['DS4B-2', 'TLM-06'], ['DC4B-03', 'DC4B-10'], ['DC4B-04', 'DC4B-09'], ['DSM-06', 'M4-04'], ['DSM-06', 'M4-02'], ['DSM-06', 'TL4A-1'], ['DSM-06', 'TLM-06'], ['TL4A-1', 'M4-02'], ['TL4A-1', 'DS4A-4'],
  ['TLM-06', 'DC4B-01'], ['TLM-06', 'DC4B-05'], ['TLM-06', 'DC4B-03'], ['TLM-06', 'DC4B-10'], ['TLM-06', 'DC4B-06'], ['TL4B-2', 'M4-05'], ['TL4B-1', 'DS4B-1'],
  ['DC5-02', 'DC5-07', 'M5-04'], ['DC5-01', 'DC5-03'], ['DC5-09', 'DS5-2'], ['DC5-02', 'DS5-2'], ['DC5-12', 'DS6-2'], ['DC5-12', 'TLM-10'], ['DS6-2', 'TLM-10'], ['DC5-11', 'DC5-14'], ['DC5-13', 'TL5-1'], ['DS5-3', 'TL5-1'], ['TL5-1', 'DC5-11'], ['TL5-1', 'DC5-14'], ['TL5-2', 'M5-02'],
  ['TLM-08', 'DC5-01'], ['TLM-08', 'DC5-02'], ['TLM-08', 'DC5-07'], ['TLM-08', 'DC5-04'], ['TLM-08', 'M5-04'], ['TLM-07', 'DSM-07'], ['TLM-07', 'DSM-08'], ['TLM-07', 'M5-01'], ['DSM-07', 'M5-01'], ['DSM-07', 'M5-04'], ['DSM-08', 'M5-03'],
  ['DC6-02', 'DC6-03'], ['DC6-04', 'DC6-06', 'DC6-10', 'TLM-09'], ['TLM-09', 'DC6-02'], ['TLM-09', 'DC6-03'], ['DC6-05', 'DC6-08'], ['DC6-07', 'DS6-1'], ['DC6-07', 'M6-02'], ['DS6-1', 'M6-02'], ['DC6-09', 'M6-01'], ['DC6-05', 'DS6-1'], ['DSM-10', 'TL6-1'], ['DSM-10', 'M6-03'], ['DSM-10', 'TLM-10'], ['TL6-1', 'M6-03'], ['TL6-1', 'M6-02']
];
const bad = new Set(); TRANH.forEach(g => g.forEach(a => g.forEach(b => a !== b && bad.add(a + '|' + b))));
const exam = i => slots.map(s => s.cells.slice(i * s.k, (i + 1) * s.k));
const T = id => bank[id].t;
const hard = i => {                                            // bắt buộc = 0
  const e = exam(i), all = e.flat(); let c = 0;
  for (let a = 0; a < all.length; a++) for (let b = a + 1; b < all.length; b++) if (all[a] === all[b] || bad.has(all[a] + '|' + all[b])) c++;
  if (T(e[7][0]) === T(e[7][1])) c++;                          // hai câu mới phần I khác chủ đề
  if (T(e[8][0]) === T(e[8][1])) c++;                          // hai câu Đúng/Sai đề cương khác chủ đề
  return c;
};
const soft = i => { const e = exam(i); return (e[8].some(x => T(x) === T(e[9][0])) ? 1 : 0) + (T(e[10][0]) === T(e[11][0]) ? 1 : 0); }; // nên khác chủ đề
const cost = i => 5 * hard(i) + soft(i);
let H = 1, thu = 0;
while (H > 0 && thu++ < 12) {
  slots = POOLS.map(([pool, k]) => ({ k, cells: deck(pool, k * N) }));
  const cs = Array.from({ length: N }, (_, i) => cost(i)), M = 40000;
  for (let step = 0; step < M; step++) {
    const s = slots[Math.floor(rnd() * slots.length)], a = Math.floor(rnd() * N), b = Math.floor(rnd() * N);
    if (a === b || cs[a] + cs[b] === 0 && rnd() < .9) continue;
    const x = a * s.k + Math.floor(rnd() * s.k), y = b * s.k + Math.floor(rnd() * s.k);
    [s.cells[x], s.cells[y]] = [s.cells[y], s.cells[x]];
    const ca = cost(a), cb = cost(b), d = ca + cb - cs[a] - cs[b];
    if (d > 0 && rnd() > Math.exp(-d / (2 * (1 - step / M) + .05))) [s.cells[x], s.cells[y]] = [s.cells[y], s.cells[x]]; else { cs[a] = ca; cs[b] = cb; }
  }
  H = 0; for (let i = 0; i < N; i++) H += hard(i);
}
if (H > 0) { console.error('Chưa thỏa hết ràng buộc bắt buộc, còn', H); process.exit(1); }

/* ── Xáo câu, xáo phương án: mỗi đề đáp án đúng rơi vào A, B, C, D đúng 4 lần ── */
const exams = [];
for (let i = 0; i < N; i++) {
  const e = exam(i); let spots, run;
  do { spots = mix([0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3]); run = spots.some((v, j) => j > 1 && v === spots[j - 1] && v === spots[j - 2]); } while (run);
  const p1 = mix(e.slice(0, 8).flat()).map((id, j) => {
    const a = bank[id].a, rest = mix([0, 1, 2, 3].filter(x => x !== a)), ord = []; let r = 0;
    for (let z = 0; z < 4; z++) ord[z] = z === spots[j] ? a : rest[r++];
    return [id, ord.join(''), 'ABCD'[spots[j]]];              // mã câu, thứ tự phương án gốc, đáp án sau khi xáo
  });
  exams.push({ code: String(7001 + i), n: i + 1, p1, p2: mix(e[8]).concat(e[9]), p3: [e[10][0], e[11][0]] });
}
/* Câu đề cương đã bỏ (bo: true): thay đúng ô tự luận đó, không ráp lại, để các đề còn lại giữ nguyên. */
const THAY = { 1: 'TL5-2', 7: 'TL4A-1' }, BO = DC.tl.filter(d => d.bo).map(d => d.id);
exams.forEach(e => {
  if (!BO.includes(e.p3[0])) return;
  const m = THAY[e.n], all = [...e.p1.map(x => x[0]), ...e.p2, e.p3[1]];
  if (!m || BO.includes(m) || all.some(x => bad.has(m + '|' + x))) { console.error('Đề', e.n, 'cần câu thay khác cho', e.p3[0]); process.exit(1); }
  e.p3[0] = m;
});
BO.forEach(id => delete bank[id]);
const topics = ['', 'Lịch sử và Sử học', 'Vai trò của Sử học', 'Một số nền văn minh thế giới thời cổ - trung đại', 'Các cuộc cách mạng công nghiệp trong lịch sử thế giới', 'Văn minh Đông Nam Á thời cổ - trung đại', 'Một số nền văn minh trên đất nước Việt Nam (trước năm 1858)'];
const out = '/* TỆP SINH TỰ ĐỘNG bởi tools/lich-su/rap-de.node.js (seed ' + SEED + '). Đừng sửa tay: sửa de-cuong.js / cau-moi.js rồi chạy lại. */\nwindow.SU10=' + JSON.stringify({ seed: SEED, topics, bank, exams }) + ';\n';
fs.writeFileSync(path.join(__dirname, '../../data/history10.js'), out);
console.log('Đã ghi data/history10.js', Math.round(out.length / 1024) + 'KB');
