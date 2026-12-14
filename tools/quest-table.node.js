/* Kiểm tra data/christmas-quest.json và xuất bảng câu hỏi kèm đáp án để duyệt.
   Chạy ở thư mục gốc: node tools/quest-table.node.js   →  docs/CHRISTMAS_QUEST_CAU_HOI.md */
const fs = require('fs'), D = JSON.parse(fs.readFileSync('data/christmas-quest.json', 'utf8')), bad = [], ids = new Set(), pos = [0, 0, 0, 0];
const SUP = s => String(s).replace(/\^\{([^}]+)\}/g, '<sup>$1</sup>').replace(/_\{([^}]+)\}/g, '<sub>$1</sub>').replace(/\|/g, '\\|');
const both = (o, at) => { if (!o || !String(o.vi || '').trim() || !String(o.en || '').trim()) bad.push(at + ': thiếu tiếng Việt hoặc tiếng Anh'); };
let md = '# Christmas Quest: bảng câu hỏi và đáp án\n\nTệp này được tạo tự động từ `data/christmas-quest.json`. Muốn sửa câu hỏi, sửa tệp JSON rồi chạy `node tools/quest-table.node.js`.\n', n = 0;
for (const c of D.chapters) {
  both(c.title, c.id); both(c.intro, c.id); both(c.badge, c.id); if (c.questions.length !== 5) bad.push(c.id + ': mỗi tầng cần đúng 5 câu');
  md += `\n## ${c.title.vi} / ${c.title.en}\n`;
  for (const q of c.questions) {
    n++; if (ids.has(q.id)) bad.push(q.id + ': trùng id'); ids.add(q.id); both(q.q, q.id); both(q.explain, q.id);
    if (q.options.length !== 4) bad.push(q.id + ': cần 4 đáp án'); if (!(q.answer >= 1 && q.answer <= q.options.length)) bad.push(q.id + ': answer sai'); else pos[q.answer - 1]++;
    q.options.forEach((o, i) => both(o, q.id + ' đáp án ' + (i + 1)));
    for (const l of ['vi', 'en']) if (new Set(q.options.map(o => o[l])).size !== q.options.length) bad.push(q.id + ': đáp án trùng nhau');
    md += `\n### Câu ${n} (${q.id}) – ${q.topic}\n\n${SUP(q.q.vi)}\n\n*${SUP(q.q.en)}*\n\n| | Tiếng Việt | English |\n|---|---|---|\n` + q.options.map((o, i) => `| ${'ABCD'[i]}${i === q.answer - 1 ? ' ✅' : ''} | ${SUP(o.vi)} | ${SUP(o.en)} |`).join('\n') + `\n\n**Đáp án: ${'ABCD'[q.answer - 1]}.** ${SUP(q.explain.vi)}\n\n*${SUP(q.explain.en)}*\n`;
  }
}
if (bad.length) { console.error('LỖI:\n' + bad.join('\n')); process.exit(1); }
fs.writeFileSync('docs/CHRISTMAS_QUEST_CAU_HOI.md', md); console.log(n + ' câu, đạt. Vị trí đáp án đúng A/B/C/D: ' + pos.join('/'));
