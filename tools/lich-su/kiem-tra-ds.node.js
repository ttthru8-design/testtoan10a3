/* Kiểm tra data/history10_ds.js (mục Luyện Đúng/Sai).
   Chạy: node tools/lich-su/kiem-tra-ds.node.js  (mã thoát 1 nếu có lỗi) */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.join(__dirname, '../..');
const loadWin = file => {
  const ctx = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(root, file), 'utf8'), ctx);
  return ctx.window;
};

const { SU10 } = loadWin('data/history10.js');
const { SU10_DS } = loadWin('data/history10_ds.js');
const DC = require('./de-cuong.js');
const MOI = require('./cau-moi.js');

let n = 0;
let fail = 0;
const ok = (c, m) => { n++; if (!c) { fail++; console.log('  ✗ ' + m); } };

const norm = s => String(s || '')
  .toLowerCase()
  .replace(/\[\[|\]\]/g, '')
  .replace(/[“”"'.,;:!?()–—\-…/]/g, ' ')
  .replace(/\s+/g, ' ')
  .trim();

const items = SU10_DS.items || [];
const byId = Object.fromEntries(items.map(q => [q.id, q]));

// 1. Giữ nguyên 13 đề cương + 10 câu mới cũ từ data/history10.js
ok(DC.ds.length === 13, 'de-cuong.js có đúng 13 câu Đúng/Sai');
DC.ds.forEach(d => {
  const x = byId[d.id];
  ok(!!x, 'Có câu đề cương ' + d.id);
  if (!x) return;
  ok(x.cat === 'de_cuong' && x.origin === 'cu', d.id + ' gắn nhãn de_cuong / cu');
  ok(x.t === d.t && x.src === d.src && x.cut === d.cut && (x.full || '') === (d.full || ''), d.id + ' giữ nguyên chủ đề, nguồn, tư liệu');
  ok(x.y.length === 4 && d.y.every((y, i) => x.y[i][0] === y[0] && x.y[i][1] === y[1] && x.y[i][2] === y[2] && (x.y[i][5] || '') === (y[3] || '')), d.id + ' giữ nguyên 4 ý, đáp án, giải thích, ghi chú');
});

const oldBankDs = Object.entries(SU10.bank).filter(([, q]) => q.k === 'ds');
ok(oldBankDs.length === 23, 'Ngân hàng cũ có 23 câu Đúng/Sai');
oldBankDs.forEach(([id, q]) => {
  const x = byId[id];
  ok(!!x, 'Gộp đủ câu cũ ' + id);
  if (!x) return;
  ok(x.cut === q.cut && (x.full || '') === (q.full || '') && x.src === q.src, id + ' khớp bản trong history10.js');
  ok(x.y.length === 4 && q.y.every((y, i) => x.y[i][0] === y[0] && x.y[i][1] === y[1]), id + ' khớp đáp án history10.js');
});

const examDs = new Set(SU10.exams.flatMap(e => e.p2));
examDs.forEach(id => ok(!!byId[id], 'Có câu Đúng/Sai từ 10 đề: ' + id));
MOI.ds.forEach(d => ok(!!byId[d.id], 'Có câu Đúng/Sai từ cau-moi.js: ' + d.id));

// 2. Cấu trúc & chất lượng từng câu
const ids = new Set();
const cutNorms = new Set();
const stmtNorms = new Set();
const dupStmts = [];
const patCount = {};
const newPatCount = {};
const minPerTopic = { 1: 8, 2: 8, 3: 10, 4: 10, 5: 10, 6: 8 };
const stats = {};
for (let t = 1; t <= 6; t++) stats[t] = { oldDc: 0, oldMoi: 0, newBs: 0, newMr: 0, total: 0 };

items.forEach(q => {
  ok(!ids.has(q.id), 'Không trùng ID: ' + q.id);
  ids.add(q.id);

  const cn = norm(q.cut);
  ok(!cutNorms.has(cn), 'Không trùng tư liệu: ' + q.id);
  cutNorms.add(cn);

  ok(q.t >= 1 && q.t <= 6 && SU10_DS.topics[q.t], q.id + ' chủ đề hợp lệ');
  ok(['de_cuong', 'bo_sung', 'mo_rong'].includes(q.cat), q.id + ' nhãn phân loại hợp lệ');
  ok(['cu', 'moi'].includes(q.origin), q.id + ' origin hợp lệ');
  ok(q.cut && q.cut.trim().length >= 60, q.id + ' tư liệu đủ nội dung');
  ok(q.src && q.src.trim().length > 0, q.id + ' có nguồn');
  ok(q.m && q.m.trim().length > 0, q.id + ' có mẹo nhớ');
  if (q.origin === 'moi') {
    ok(q.src === 'Tư liệu biên soạn', q.id + ' câu mới không bịa trích dẫn (ghi "Tư liệu biên soạn")');
  }

  ok(Array.isArray(q.y) && q.y.length === 4, q.id + ' có đúng 4 ý');
  let nTrue = 0;
  let pat = '';
  q.y.forEach((y, i) => {
    const lbl = q.id + ' ý ' + 'abcd'[i];
    ok(y[0] && y[0].trim().length >= 12, lbl + ' có nội dung');
    ok(y[1] === 0 || y[1] === 1, lbl + ' đáp án là 0 hoặc 1');
    ok(y[2] && y[2].trim().length >= 10, lbl + ' có giải thích vì sao');
    ok(y[3] && y[3].trim().length >= 2, lbl + ' có từ khoá gài bẫy / cần chú ý');
    if (y[1] === 0) {
      ok(y[4] && y[4].trim().length >= 12, lbl + ' (Sai) có câu sửa lại cho đúng');
    } else {
      nTrue++;
    }
    pat += String(y[1]);
    const sn = norm(y[0]);
    if (stmtNorms.has(sn)) dupStmts.push(lbl);
    stmtNorms.add(sn);
  });

  ok(nTrue >= 1 && nTrue <= 3, q.id + ' có cả ý Đúng lẫn ý Sai (không toàn Đ hoặc toàn S)');
  patCount[pat] = (patCount[pat] || 0) + 1;
  if (q.origin === 'moi') newPatCount[pat] = (newPatCount[pat] || 0) + 1;

  stats[q.t].total++;
  if (q.origin === 'cu' && q.cat === 'de_cuong') stats[q.t].oldDc++;
  else if (q.origin === 'cu') stats[q.t].oldMoi++;
  else if (q.cat === 'mo_rong') stats[q.t].newMr++;
  else stats[q.t].newBs++;
});

ok(dupStmts.length === 0, 'Không có 2 ý trùng hệt nhau: ' + dupStmts.join(', '));

// 3. Nhãn mở rộng CĐ3: Trung Hoa, Hy Lạp, La Mã
const mrC3 = items.filter(q => q.t === 3 && q.cat === 'mo_rong');
ok(mrC3.length === 3, 'CĐ3 có 3 câu gắn nhãn mở rộng (Trung Hoa, Hy Lạp, La Mã)');
const mrJoined = norm(mrC3.map(q => q.cut).join(' '));
ok(mrJoined.includes('trung hoa') && mrJoined.includes('hy lạp') && mrJoined.includes('la mã'), '3 câu mở rộng CĐ3 phủ đủ Trung Hoa, Hy Lạp, La Mã');

// 4. Phân bố khuôn đáp án câu mới (không lặp khuôn đoán được)
const maxNewPat = Math.max(...Object.values(newPatCount));
ok(Object.keys(newPatCount).length >= 8, 'Câu mới có ≥ 8 khuôn đáp án khác nhau (hiện: ' + Object.keys(newPatCount).length + ')');
ok(maxNewPat <= 5, 'Không có khuôn đáp án nào quá lặp ở câu mới (tối đa: ' + maxNewPat + ')');

// 5. Đủ số lượng tối thiểu từng chủ đề
console.log('  Thống kê Đúng/Sai theo chủ đề:');
console.log('  CĐ | Cũ ĐC | Cũ BS | Mới BS | Mới MR | Tổng | Tối thiểu');
for (let t = 1; t <= 6; t++) {
  const s = stats[t];
  ok(s.total >= minPerTopic[t], 'CĐ' + t + ' đạt tối thiểu ' + minPerTopic[t] + ' câu (hiện ' + s.total + ')');
  console.log('  ' + t + '  |   ' + String(s.oldDc).padStart(2) + '  |   ' + String(s.oldMoi).padStart(2) + '  |   ' + String(s.newBs).padStart(3) + '  |   ' + String(s.newMr).padStart(3) + '  |  ' + String(s.total).padStart(2) + '  |   ' + String(minPerTopic[t]).padStart(2));
}
console.log('  Tổng cộng: ' + items.length + ' câu · Khuôn đáp án câu mới (' + Object.keys(newPatCount).length + ' loại):', JSON.stringify(newPatCount));
console.log((fail ? '✗ ' + fail + ' lỗi / ' : '✓ ') + n + ' phép kiểm Đúng/Sai');
process.exit(fail ? 1 : 0);
