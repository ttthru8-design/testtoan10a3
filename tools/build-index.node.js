/* Dựng chỉ mục nhẹ của kho kỹ thuật (trang môn học không phải nạp 600 KB nội dung) và KIỂM lại các con số ghi trên trang.
   Chạy từ thư mục gốc: node tools/build-index.node.js   — lỗi nếu số trong js/cosmos-data.js lệch với dữ liệu thật. */
const fs = require('fs'), vm = require('vm');
const run = (files, w = {}) => { w.window = w; w.document = { documentElement: { getAttribute() { } }, addEventListener() { }, querySelectorAll: () => [] }; w.localStorage = { getItem: () => null, setItem() { } }; const c = vm.createContext(w); files.forEach(f => vm.runInContext(fs.readFileSync(f, 'utf8'), c, { filename: f })); return w; };
const v = run(['schema', 'entries-math-vectors', 'entries-math-algebra', 'entries-math-geo-prob', 'entries-chemistry', 'entries-biology', 'entries'].map(f => `js/vault/${f}.js`));
const K = { math: 'math', mathematics: 'math', chemistry: 'chemistry', chem: 'chemistry', biology: 'biology', bio: 'biology' };
const list = v.VaultEntries.map(e => ({ id: e.id, s: K[[].concat(e.subject)[0]] || [].concat(e.subject)[0], d: e.difficulty, t: { vi: e.title.vi, en: e.title.en } }));
fs.writeFileSync('js/vault/index-lite.js', '/* TỰ SINH bởi tools/build-index.node.js — đừng sửa tay */\nwindow.VaultIndex = ' + JSON.stringify(list) + ';\n');
const sims = run(['js/sim/registry.js']).SimRegistry, cos = run(['js/cosmos-data.js']).Cosmos;
let bad = 0; cos.subjects.forEach(s => { const a = sims.filter(x => x.subject === s.id).length, b = list.filter(x => x.s === s.id).length; if (a !== s.sims || b !== s.arts) { bad++; console.error('LỆCH', s.id, { sims: [s.sims, a], arts: [s.arts, b] }); } });
console.log(list.length, 'kỹ thuật,', sims.length, 'mô phỏng', bad ? 'CÓ LỆCH' : '— khớp'); process.exit(bad ? 1 : 0);
