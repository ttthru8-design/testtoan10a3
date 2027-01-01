// Thử máy kiểm bằng lỗi cố ý.  node tools/content/test.mjs
import { createRequire } from 'node:module'; import { sha256, katex } from './pack.mjs';
const C = createRequire(import.meta.url)('../../js/content/validate.js'); let ok = 0, bad = 0;
const T = (n, c, x = '') => { c ? ok++ : bad++; if (!c) console.log('HỎNG', n, x); };
const mcq = () => ({ id: 'h10.math.c6.q0001', type: 'mcq', subject: 'math', grade: 10, semester: 2, unit: 'math.c6', topic: 't', track: 'core', usage: 'practice', scope: 'inferred', difficulty: 'nhan-biet', objectives: ['o'], provenance: { source: 's', license: 'l' }, body: { question: 'Trục đối xứng của $y=x^2-4x+1$ là $x=m$, $m$ bằng', options: { A: '$-4$', B: '$-2$', C: '$2$', D: '$4$' }, answer: 'C', solution: 'Chọn C.' }, check: { expr: '-b/(2*a)', vars: { a: 1, b: -4 }, options: { A: -4, B: -2, C: 2, D: 4 } } });
const pack = (...items) => ({ schema: 1, pack_id: 'thu-nghiem', pack_version: 1, title: 'x', generator: 'x', items });
const run = (p, o = {}) => C.validate(p, { katex: katex(), sha256, ...o });
const err = async (name, code, f, kind = 'errors') => { const i = mcq(), p = pack(i); f(i, p); const r = await run(p); T(name, r[kind].some(e => e.code === code), JSON.stringify(r)); };
T('có KaTeX', !!katex()); { const r = await run(pack(mcq())); T('mẫu sạch', r.ok && !r.warnings.length, JSON.stringify(r)); }
await err('đáp án sai', 'tinh-lai', i => { i.body.answer = 'D'; i.body.solution = 'Chọn D.'; });
await err('lời giải lệch', 'loi-giai-lech', i => { i.body.solution = 'Chọn B.'; });
await err('check khai khác phương án', 'check-lech', i => { i.check.options.A = 7; });
await err('phương án trùng', 'trung-phuong-an', i => { i.body.options.A = '$ 2 $'; });
await err('thiếu phương án', 'phuong-an', i => { delete i.body.options.D; });
await err('công thức hỏng', 'cong-thuc', i => { i.body.solution = '$\\frac{1$ Chọn C.'; });
await err('thiếu $', 'cong-thuc', i => { i.body.solution = '$x=2. Chọn C.'; });
await err('chữ hỏng', 'loi-chu', i => { i.body.question = Buffer.from('Mệnh đề nào đúng?', 'utf8').toString('latin1'); });
await err('chữ tách dấu', 'chuan-chu', i => { i.body.question = 'Mệnh đề'.normalize('NFD'); });
await err('thẻ HTML', 'khong-an-toan', i => { i.body.question = '<img src=x onerror=alert(1)>'; });
await err('javascript:', 'khong-an-toan', i => { i.body.solution = '[x](javascript:alert(1))'; });
await err('sai đơn vị', 'don-vi', i => { i.semester = 1; }); await err('mã lạ', 'ma-muc', i => { i.id = 'abc'; }); await err('mã khác đơn vị', 'ma-muc', i => { i.id = 'h10.math.c5.q0001'; });
await err('không nguồn', 'nguon', i => { delete i.provenance; }); await err('không mục tiêu', 'muc-tieu', i => { i.objectives = []; }); await err('không lời giải', 'thieu-loi-giai', i => { i.body.solution = ''; });
await err('loại lạ', 'loai', i => { i.type = 'virus'; }); await err('thiếu tệp', 'thieu-tep', i => { i.assets = [{ name: 'a.png', alt: 'a' }]; });
await err('trùng mã', 'trung-ma', (i, p) => { p.items.push(mcq()); }); await err('trùng câu', 'trung', (i, p) => { const j = mcq(); j.id = 'h10.math.c6.q0002'; p.items.push(j); });
await err('check chạy mã', 'check-hong', i => { i.check.expr = 'constructor("x")'; }); await err('không check thì nhắc', 'chua-kiem-may', i => { delete i.check; }, 'warnings');
await err('tệp giả ảnh', 'tep-gia', (i, p) => { const b = Buffer.from('<svg onload=1>'); p.media = [{ name: sha256(b) + '.png', type: 'image/png', data: b.toString('base64') }]; });
await err('băm lệch', 'bam-lech', (i, p) => { p.media = [{ name: 'a'.repeat(64) + '.png', type: 'image/png', data: Buffer.from([0x89, 0x50, 0x4e, 0x47]).toString('base64') }]; });
await err('đề thi lộ', 'de-lo', i => { i.type = 'exam'; i.body = { items: ['h10.math.c6.q0001'] }; });
{ const r = await run(pack(mcq()), { existing: [{ id: '123456', text: mcq().body.question }] }); T('giống kho cũ', r.warnings.some(e => e.code === 'giong-kho')); }
{ const r = await run(null); T('gói rỗng không sập', !r.ok); } { const r = await run(pack(null, 5, {})); T('mục rác không sập', !r.ok); }
T('chữ Ã hợp lệ', (await run((i => { i.body.question = 'ĐÃ CHO: ' + i.body.question; return pack(i); })(mcq()))).ok);
for (const [e, v] of [['-2^2', -4], ['2^3^2', 512], ['2^-1', .5], ['1-2-3', -4], ['8/4/2', 1], ['sqrt(16)+abs(-3)', 7], ['.1+.2==.3', null], ['0.1+0.2==0.3', true], ['1<2&&3<2', false], ['!(1>2)', true]]) { let r; try { r = C.calc(e); } catch { r = null; } T('tính ' + e, r === v, r); }
console.log(`Máy kiểm: ${ok} đạt, ${bad} hỏng`); process.exit(bad ? 1 : 0);
