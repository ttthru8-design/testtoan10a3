/* Gộp câu Đúng/Sai từ 10 đề + ngân hàng data/history10.js (kèm đối chiếu de-cuong.js, cau-moi.js)
   cùng ds-enrich.js (từ khoá bẫy + câu sửa lại cho 23 câu cũ) và ds-bo-sung.js (33 câu mới).
   KHÔNG sửa data/history10.js để giữ nguyên 100% 10 đề thi thử.
   Chạy: node tools/lich-su/build-ds.node.js  →  ghi data/history10_ds.js */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.join(__dirname, '../..');
const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, 'data/history10.js'), 'utf8'), ctx);
if (!ctx.window.SU10 || !ctx.window.SU10.exams || ctx.window.SU10.exams.length !== 10) {
  console.error('Không tìm thấy đủ 10 đề thi thử trong data/history10.js — dừng.');
  process.exit(1);
}

const { bank, exams, topics } = ctx.window.SU10;
const DC = require('./de-cuong.js');
const MOI = require('./cau-moi.js');
const ENRICH = require('./ds-enrich.js');
const NEW_DS = require('./ds-bo-sung.js');

const norm = s => String(s || '')
  .toLowerCase()
  .replace(/\[\[|\]\]/g, '')
  .replace(/[“”"'.,;:!?()–—\-…/]/g, ' ')
  .replace(/\s+/g, ' ')
  .trim();

const sig = q => norm(q.full || q.cut) + '|' + q.y.map(y => norm(y[0])).join('|');

// 1. Gom mọi mã câu Đúng/Sai từ 10 đề + bank + de-cuong.js + cau-moi.js
const ordered = [];
const seenIds = new Set();
const seenSigs = new Set();
const dupSkipped = [];

function pushRaw(item, origin) {
  const s = sig(item);
  if (seenIds.has(item.id) || seenSigs.has(s)) {
    dupSkipped.push(item.id);
    return;
  }
  seenIds.add(item.id);
  seenSigs.add(s);
  ordered.push({ item, origin });
}

// Đề cương gốc (13 câu)
DC.ds.forEach(d => {
  const b = bank[d.id];
  if (!b) {
    // phòng trường hợp có câu đề cương chưa nằm trong bank
    pushRaw({
      id: d.id, t: d.t, s: 'de_cuong', cut: d.cut,
      ...(d.full ? { full: d.full } : {}),
      src: d.src, y: d.y, m: d.tip
    }, 'cu');
  } else {
    pushRaw({ id: d.id, ...b }, 'cu');
  }
});

// Câu trong 10 đề thi thử (phần II)
exams.forEach(e => {
  e.p2.forEach(id => {
    const b = bank[id];
    if (b && b.k === 'ds') pushRaw({ id, ...b }, 'cu');
  });
});

// Câu Đúng/Sai còn lại trong bank (kể cả câu chưa vào đề nào)
Object.entries(bank).forEach(([id, b]) => {
  if (b.k === 'ds') pushRaw({ id, ...b }, 'cu');
});

// Đối chiếu thêm cau-moi.js phòng trường hợp có câu chưa vào bank
MOI.ds.forEach(d => {
  const b = bank[d.id];
  pushRaw(b ? { id: d.id, ...b } : {
    id: d.id, t: d.t, s: 'moi', cut: d.cut,
    ...(d.full ? { full: d.full } : {}),
    src: d.src, y: d.y, m: d.tip
  }, 'cu');
});

// 2. Chuyển đổi 23 câu cũ (giữ nguyên tư liệu, nguồn, 4 ý, đáp án, giải thích gốc)
const items = [];
const counts = { oldDc: 0, oldMoi: 0, newBs: 0, newMr: 0 };

ordered.forEach(({ item: q }) => {
  const ex = ENRICH[q.id];
  if (!ex || ex.length !== 4) {
    console.error('Thiếu enrichment (kw/fix) cho câu cũ:', q.id);
    process.exit(1);
  }
  const cat = q.s === 'de_cuong' ? 'de_cuong' : 'bo_sung';
  if (cat === 'de_cuong') counts.oldDc++;
  else counts.oldMoi++;

  items.push({
    id: q.id,
    t: q.t,
    cat,
    origin: 'cu',
    src: q.src,
    cut: q.cut,
    ...(q.full ? { full: q.full } : {}),
    y: q.y.map((y, i) => [
      y[0],      // nội dung ý (giữ nguyên)
      y[1],      // đáp án 1|0 (giữ nguyên)
      y[2],      // vì sao (giữ nguyên)
      ex[i].kw,  // từ khoá gài bẫy / cần chú ý
      y[1] === 0 ? (ex[i].fix || '') : '', // câu sửa lại cho đúng
      ...(y[3] ? [y[3]] : []) // ghi chú tranh cãi (giữ nguyên nếu có)
    ]),
    m: q.m
  });
});

// 3. Thêm 33 câu mới (bo_sung + mo_rong)
NEW_DS.forEach(d => {
  const s = sig(d);
  if (seenIds.has(d.id)) {
    console.error('Trùng mã câu mới:', d.id);
    process.exit(1);
  }
  if (seenSigs.has(s)) {
    console.error('Trùng nội dung câu mới:', d.id);
    process.exit(1);
  }
  seenIds.add(d.id);
  seenSigs.add(s);
  if (d.cat === 'mo_rong') counts.newMr++;
  else counts.newBs++;

  items.push({
    id: d.id,
    t: d.t,
    cat: d.cat,
    origin: 'moi',
    src: d.src,
    cut: d.cut,
    y: d.y.map(y => [
      y[0], y[1], y[2], y[3], y[1] === 0 ? y[4] : '',
      ...(y[5] ? [y[5]] : [])
    ]),
    m: d.tip
  });
});

const outPath = path.join(root, 'data/history10_ds.js');
const payload = {
  version: 1,
  topics,
  items
};
const header = '/* TỆP SINH TỰ ĐỘNG bởi tools/lich-su/build-ds.node.js. Đừng sửa tay: sửa ds-enrich.js / ds-bo-sung.js rồi chạy lại. */\n';
const out = header + 'window.SU10_DS=' + JSON.stringify(payload) + ';\n';
fs.writeFileSync(outPath, out, 'utf8');

console.log(
  'Đã ghi data/history10_ds.js (' + Math.round(out.length / 1024) + 'KB) · ' +
  'Tổng ' + items.length + ' câu ' +
  '(cũ: ' + counts.oldDc + ' đề cương + ' + counts.oldMoi + ' bổ sung cũ; ' +
  'mới: ' + counts.newBs + ' bổ sung + ' + counts.newMr + ' mở rộng) · ' +
  'bỏ qua ' + dupSkipped.length + ' lượt trùng khi gộp.'
);
