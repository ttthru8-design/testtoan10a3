/* Tăng ?v= cho các tệp js/css đã đổi so với một mốc git: node tools/bump.node.js <mốc>. Mỗi tệp chỉ tăng đúng 1 so với mốc đó nên chạy lại không cộng dồn. */
const { execSync } = require('child_process'), fs = require('fs'); const base = process.argv[2] || 'origin/main';
const sh = c => { try { return execSync(c, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 1e9 }); } catch { return ''; } };
const changed = sh(`git diff --name-only ${base}`).split('\n').filter(f => /\.(js|css)$/.test(f) && fs.existsSync(f) && sh(`git cat-file -t ${base}:${f}`).trim() === 'blob');
const pages = fs.readdirSync('.').filter(f => f.endsWith('.html')).concat(sh('git ls-files js learn/js maytinh580').split('\n').filter(f => /\.(js|html)$/.test(f) && fs.existsSync(f)));
const old = sh(`git grep -hoE "[A-Za-z0-9_./-]+\\.(js|css)\\?v=[0-9]+" ${base}`).split('\n'); let n = 0;
for (const f of changed) { const b = f.split('/').pop(), vs = old.filter(x => x.split('?')[0].split('/').pop() === b).map(x => +x.split('=')[1]); if (!vs.length) { console.log('không có ?v=:', f); continue; } const nv = Math.max(...vs) + 1, re = new RegExp('((?:^|[\\s"\'`/(])' + b.replace(/\./g, '\\.') + ')\\?v=\\d+', 'g');
  pages.forEach(p => { const s = fs.readFileSync(p, 'utf8'), t = s.replace(re, '$1?v=' + nv); if (t !== s) { fs.writeFileSync(p, t); n++; } }); }
console.log(changed.length, 'tệp đổi,', n, 'chỗ cập nhật');
