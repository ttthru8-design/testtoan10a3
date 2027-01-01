// Kiểm và đóng gói nội dung.  node tools/content/pack.mjs content/packs/<mã-gói>
// Đọc pack.json + items/*.json + media/*, chạy máy kiểm, ghi report.json và (khi không lỗi) <mã-gói>.heliora.json để nhập ở trang quản trị.
import fs from 'node:fs'; import path from 'node:path'; import { createHash } from 'node:crypto'; import { createRequire } from 'node:module'; import { pathToFileURL } from 'node:url';
const req = createRequire(import.meta.url), Check = req('../../js/content/validate.js'), root = path.resolve(import.meta.dirname, '../..');
const TYPE = { png: 'image/png', jpg: 'image/jpeg', webp: 'image/webp', mp3: 'audio/mpeg', ogg: 'audio/ogg' };
export const sha256 = u => createHash('sha256').update(u).digest('hex');
export function katex() { try { return req(path.join(root, 'maytinh580/lib/katex/katex.min.js')); } catch { return null; } }
export function existing() { const w = {}; new Function('window', fs.readFileSync(path.join(root, 'data/solution-manifest.js'), 'utf8'))(w); return w.SOLUTION_MANIFEST.map(x => ({ id: x.id, text: x.ex || '' })); }
export function read(dir) {
  const js = f => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')), pack = js('pack.json');
  pack.items = fs.readdirSync(path.join(dir, 'items')).filter(f => f.endsWith('.json')).sort().flatMap(f => js('items/' + f));
  const md = path.join(dir, 'media'); pack.media = []; const names = {};
  if (fs.existsSync(md)) for (const f of fs.readdirSync(md).sort()) { const b = fs.readFileSync(path.join(md, f)), ext = f.split('.').pop().toLowerCase().replace('jpeg', 'jpg'); names[f] = sha256(b) + '.' + ext; pack.media.push({ name: names[f], type: TYPE[ext] || ext, data: b.toString('base64') }); }
  pack.items.forEach(i => (i.assets || []).forEach(a => { if (names[a.name]) a.name = names[a.name]; })); // trong nguồn ghi tên dễ đọc, khi đóng gói đổi sang mã băm
  return pack;
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const dir = path.resolve(process.argv[2] || ''); if (!fs.existsSync(path.join(dir, 'pack.json'))) { console.error('Không thấy pack.json trong ' + dir); process.exit(2); }
  const k = katex(), pack = read(dir), r = await Check.validate(pack, { katex: k, existing: existing(), sha256 });
  if (!k) r.warnings.push({ id: '(gói)', code: 'khong-katex', msg: 'Không có KaTeX, chưa kiểm công thức.' });
  const show = (t, l) => l.forEach(e => console.log(`  ${t} ${e.id} [${e.code}] ${e.msg}`));
  show('LỖI     ', r.errors); show('cảnh báo', r.warnings); fs.writeFileSync(path.join(dir, 'report.json'), JSON.stringify({ at: new Date().toISOString(), ...r }, null, 1));
  const out = path.join(dir, pack.pack_id + '.heliora.json'); fs.rmSync(out, { force: true });
  if (r.ok) fs.writeFileSync(out, JSON.stringify(pack));
  console.log(`${r.items} mục, ${r.errors.length} lỗi, ${r.warnings.length} cảnh báo. ${r.ok ? 'Đã đóng gói: ' + out : 'Chưa đóng gói.'}`); process.exit(r.ok ? 0 : 1);
}
