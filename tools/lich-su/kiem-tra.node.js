/* Kiểm tra data/history10.js. Chạy: node tools/lich-su/kiem-tra.node.js  (mã thoát 1 nếu có lỗi) */
const fs = require('fs'), path = require('path'), vm = require('vm');
const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../../data/history10.js'), 'utf8'), ctx);
const { bank, exams, topics } = ctx.window.SU10, DC = require('./de-cuong.js');
let n = 0, fail = 0; const ok = (c, m) => { n++; if (!c) { fail++; console.log('  ✗ ' + m); } };
const B = Object.entries(bank), sel = (k, s) => B.filter(([, q]) => q.k === k && (s === 'dc' ? q.s === 'de_cuong' : q.s !== 'de_cuong')).map(x => x[0]);
/* ngân hàng */
ok(sel('tn', 'dc').length === 67, '67 câu trắc nghiệm đề cương'); ok(sel('ds', 'dc').length === 13, '13 câu Đúng/Sai đề cương'); ok(sel('tl', 'dc').length === 5 && !bank['TL5-1'], '5 câu tự luận đề cương (đã bỏ TL5-1)');
ok(sel('tn').length === 20, '20 câu trắc nghiệm mới'); ok(sel('ds').length === 10, '10 câu Đúng/Sai mới'); ok(sel('tl').length === 10, '10 câu tự luận mới');
B.forEach(([id, q]) => {
  ok(q.t >= 1 && q.t <= 6 && topics[q.t], id + ' chủ đề'); ok(['de_cuong', 'moi', 'tham_khao'].includes(q.s), id + ' nguồn');
  if (q.k === 'tn') { ok(q.o.length === 4 && new Set(q.o).size === 4 && q.o.every(Boolean), id + ' 4 phương án khác nhau'); ok(q.a >= 0 && q.a < 4, id + ' có đáp án'); ok(q.e && q.m, id + ' có giải thích, mẹo'); }
  if (q.k === 'ds') { ok(q.cut && q.src, id + ' có tư liệu, nguồn'); ok(q.y.length === 4 && q.y.every(y => y[0] && (y[1] === 0 || y[1] === 1) && y[2]), id + ' đủ 4 ý, đáp án, giải thích'); }
  if (q.k === 'tl') { const s = q.r.reduce((a, r) => a + r[1], 0); ok(Math.abs(s - (q.s === 'de_cuong' ? 2 : 1)) < 1e-9, id + ' tổng thang điểm ' + s); ok(q.h.length && q.r.some(r => r[2]), id + ' có gợi ý, ý bắt buộc'); }
});
const texts = B.filter(x => x[1].q).map(x => x[1].q + JSON.stringify(x[1].o || '')); ok(new Set(texts).size === texts.length, 'không có hai câu trùng nội dung');
/* từng đề */
ok(exams.length === 10, 'đủ 10 đề'); const used = {}, pos = [0, 0, 0, 0];
exams.forEach(e => {
  const p = 'Đề ' + e.n + ': ', all = [...e.p1.map(x => x[0]), ...e.p2, ...e.p3], g = id => bank[id]; all.forEach(id => used[id] = (used[id] || 0) + 1);
  ok(all.every(id => g(id)), p + 'mọi mã câu tồn tại'); ok(new Set(all).size === all.length, p + 'không trùng câu');
  ok(e.p1.length === 16 && e.p2.length === 3 && e.p3.length === 2, p + '16 + 3 + 2 câu');
  const cd = [0, 0, 0, 0, 0, 0, 0]; let moi = 0; e.p1.forEach(([id]) => g(id).s === 'de_cuong' ? cd[g(id).t]++ : moi++);
  ok(cd.join() === '0,1,1,2,4,3,3', p + 'phân bố chủ đề phần I ' + cd); ok(moi === 2, p + '2 câu mới phần I');
  const dd = e.p2.filter(id => g(id).s === 'de_cuong'); ok(e.p2.every(id => g(id).k === 'ds') && dd.length === 2 && g(dd[0]).t !== g(dd[1]).t, p + '2 câu Đúng/Sai đề cương khác chủ đề');
  ok(g(e.p3[0]).k === 'tl' && g(e.p3[0]).s === 'de_cuong' && g(e.p3[1]).k === 'tl' && g(e.p3[1]).s !== 'de_cuong', p + 'tự luận 1 đề cương, 2 câu mới');
  const pts = [0, 0], add = (id, v) => pts[g(id).s === 'de_cuong' ? 0 : 1] += v; e.p1.forEach(x => add(x[0], .25)); e.p2.forEach(id => add(id, 1)); e.p3.forEach(id => add(id, g(id).r.reduce((a, r) => a + r[1], 0)));
  ok(pts[0] === 7.5 && pts[1] === 2.5, p + 'tỉ lệ điểm ' + pts);
  e.p1.forEach(([id, ord, key]) => { ok([...ord].sort().join('') === '0123', p + id + ' hoán vị phương án'); ok('ABCD'[ord.indexOf(String(g(id).a))] === key, p + id + ' đáp án sau khi xáo'); pos['ABCD'.indexOf(key)]++; });
});
/* độ phủ */
B.forEach(([id, q]) => { if (q.s !== 'de_cuong') ok(used[id] === 1, id + ' câu mới dùng đúng 1 lần, thực tế ' + used[id]); else ok(used[id] >= 1, id + ' câu đề cương chưa được dùng'); });
const groups = {}; B.filter(x => x[1].s === 'de_cuong').forEach(([id, q]) => { const k = q.k + ' CĐ' + (q.k === 'tn' ? q.t : ''); (groups[k] = groups[k] || []).push(used[id]); });
Object.entries(groups).forEach(([k, a]) => { const lo = Math.min(...a), hi = Math.max(...a); ok(hi - lo <= 1, k + ' chia chưa đều ' + lo + '–' + hi); console.log('  ' + k.padEnd(8), 'mỗi câu xuất hiện', lo + '–' + hi, 'lần'); });
ok(Math.max(...pos) - Math.min(...pos) <= 4, 'vị trí đáp án đúng'); console.log('  Vị trí đáp án đúng A/B/C/D:', pos.join('/'));
/* đáp án khớp bảng tham khảo của giáo viên (trừ các chỗ đã ghi trong CAN_KIEM_TRA.md) */
const ref = { DC1: 'BADDD', DC2: 'BCAAB', DC3: 'BBAACCACBD', DC4A: 'ABCACDAADB', DC4B: 'ACBACDABBCA', DC5: 'CCABCCBCADCCDDA', DC6: 'ACACDACAABB' };
Object.entries(ref).forEach(([k, s]) => ok(DC.tn.filter(x => x[0].startsWith(k + '-')).map(x => x[4]).join('') === s, 'đáp án ' + k + ' khớp bảng tham khảo'));
const rds = { 'DS3-1': '1011', 'DS3-2': '1001', 'DS4A-1': '0101', 'DS4A-2': '0110', 'DS4A-3': '1101', 'DS4A-4': '1011', 'DS4B-1': '1000', 'DS4B-2': '1100', 'DS5-1': '1001', 'DS5-2': '0011', 'DS5-3': '1110', 'DS6-1': '0110', 'DS6-2': '0100' }, lech = [];
DC.ds.forEach(d => d.y.forEach((y, i) => String(y[1]) !== rds[d.id][i] && lech.push(d.id + ' ý ' + 'abcd'[i]))); ok(lech.join() === 'DS4B-2 ý d,DS5-3 ý c', 'chỗ lệch bảng tham khảo: ' + lech); console.log('  Chỗ lệch bảng tham khảo (đã ghi CAN_KIEM_TRA.md):', lech.join(', '));
console.log((fail ? '✗ ' + fail + ' lỗi / ' : '✓ ') + n + ' phép kiểm'); process.exit(fail ? 1 : 0);
