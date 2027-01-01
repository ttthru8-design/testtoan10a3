/* Đếm số đề, mô phỏng, kỹ thuật từ chính dữ liệu rồi so với con số ghi trong js/cosmos-data.js.
   Chạy: node tools/check-counts.node.js   (lệch thì thoát mã 1). Cũng kiểm danh mục môn khớp nhau giữa ba nơi. */
const fs = require('fs'), path = require('path'), vm = require('vm'); process.chdir(path.join(__dirname, '..'));
const w = {}; w.window = w; w.self = w; w.console = { log() {}, warn() {}, error() {} }; const ctx = vm.createContext(w);
const load = f => vm.runInContext(fs.readFileSync(f, 'utf8'), ctx, { filename: f });
['data/exams.js', 'data/physics_exams.js', 'data/chemistry_exams.js', 'data/biology_exams.js', 'data/mock_hk1_exams.js', 'data/english_exams.js', 'data/literature_exams.js', 'data/literature_lessons.js', 'data/history10.js', 'data/history10_ds.js', 'js/sim/registry.js', 'js/vault/index-lite.js', 'js/subject-registry.js'].forEach(f => { if (fs.existsSync(f)) load(f); else console.log('thiếu tệp', f); });
const src = fs.readFileSync('js/cosmos-data.js', 'utf8'), said = {};
for (const m of src.matchAll(/\{ id: '(\w+)', c: [^\n]*?exams: (\d+), sims: (\d+), arts: (\d+)/g)) said[m[1]] = { exams: +m[2], sims: +m[3], arts: +m[4] };
const n = o => Object.keys(o || {}).length, by = (l, k, s) => (l || []).filter(x => x[k] === s).length;
const DATA = { math: w.EXAM_DATA, physics: w.PHYSICS_EXAM_DATA, chemistry: w.CHEMISTRY_EXAM_DATA, biology: w.BIOLOGY_EXAM_DATA, english: w.ENGLISH_EXAM_DATA, literature: w.LITERATURE_EXAM_DATA };
let bad = 0;
for (const s of Object.keys(said)) {
  const real = { exams: s === 'history' ? n((w.SU10 || {}).exams) : n(DATA[s]), sims: by(w.SimRegistry, 'subject', s), arts: s === 'literature' ? w.LITERATURE_LESSONS.length : by(w.VaultIndex, 's', s) } /* Văn: số bài kỹ thuật viết */;
  for (const k of ['exams', 'sims', 'arts']) { const ok = real[k] === said[s][k]; if (!ok) bad++; if (!ok) console.log(`LỆCH ${s}.${k}: trang ghi ${said[s][k]}, đếm được ${real[k]}`); }
}
const ids = a => a.slice().sort().join(), C = require('../js/content/curriculum.js'), lists = { 'cosmos-data': Object.keys(said), 'subject-registry': w.EduSubjects.list.map(x => x.id), curriculum: [...new Set(C.units.map(u => u.subject))] };
if (new Set(Object.values(lists).map(ids)).size > 1) { bad++; console.log('LỆCH danh mục môn:', JSON.stringify(lists)); }
console.log(bad ? bad + ' chỗ lệch' : 'Khớp: ' + Object.keys(said).length + ' môn'); process.exit(bad ? 1 : 0);
