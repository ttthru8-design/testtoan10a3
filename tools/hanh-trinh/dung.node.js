// Dựng các lớp ảnh của cảnh mở đầu: node tools/hanh-trinh/dung.node.js <thư mục PNG> [tên lớp,…] [tỉ lệ]
// Cần Chrome có WebGL2. Vẽ theo ô 256 px để không treo card đồ hoạ. Sau đó chạy nen.py để nén WebP.
const { spawn } = require('child_process'), fs = require('fs'), os = require('os'), path = require('path');
const sl = t => new Promise(r => setTimeout(r, t));
const L = { troi: [0, 2400, 1350], 'troi-m': [0, 900, 1500], tru: [1, 1700, 1700], vong: [2, 1700, 1700], 'vong-trong': [3, 1200, 1200], 'vong-nho': [4, 1000, 1000], dat: [5, 2200, 917], trang: [6, 480, 480] };
['math', 'physics', 'chemistry', 'biology', 'english', 'literature', 'history'].forEach((s, i) => L['ht-' + s] = [10 + i, 320, 320]);
const [, , out = 'png', pick = '', k = '1'] = process.argv, names = pick ? pick.split(',') : Object.keys(L);
(async () => {
  fs.mkdirSync(out, { recursive: true });
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'cmp-')), port = 9700 + Math.floor(Math.random() * 90);
  const ch = spawn(process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless=new', '--remote-debugging-port=' + port, '--user-data-dir=' + dir, '--ignore-gpu-blocklist', '--enable-gpu', '--use-angle=' + (process.env.ANGLE || 'gl'), 'about:blank'], { stdio: 'ignore' });
  let t; for (let i = 0; i < 40 && !t; i++) { await sl(250); try { t = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find(x => x.type == 'page'); } catch { } }
  const ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise(r => ws.onopen = r); let id = 0; const P = {}; ws.onmessage = m => { const d = JSON.parse(m.data); if (P[d.id]) P[d.id](d); };
  const E = x => new Promise(r => { const i = ++id; P[i] = d => r(d.result.exceptionDetails ? 'LỖI ' + d.result.exceptionDetails.exception.description : d.result.result.value); ws.send(JSON.stringify({ id: i, method: 'Runtime.evaluate', params: { expression: x, awaitPromise: true, returnByValue: true } })); });
  const fsrc = fs.readFileSync(path.join(__dirname, 'canh.glsl'), 'utf8').split('#version 300 es')[1];
  const prog = pc => `(()=>{if(!window.g){const c=document.createElement('canvas');c.width=c.height=256;window.g=c.getContext('webgl2',{premultipliedAlpha:false,preserveDrawingBuffer:true})}const g=window.g;const S=(t,s)=>{const x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);if(!g.getShaderParameter(x,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(x));return x};const p=g.createProgram();g.attachShader(p,S(g.VERTEX_SHADER,'#version 300 es\\nvoid main(){vec2 v=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);gl_Position=vec4(v,0,1);}'));g.attachShader(p,S(g.FRAGMENT_SHADER,${JSON.stringify('#version 300 es' + fsrc.replace('uniform int PIECE;', 'const int PIECE=@@;')).replace('@@', '§')}.replace('§',${pc})));g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))throw Error(g.getProgramInfoLog(p));g.useProgram(p);window.U=n=>g.getUniformLocation(p,n);return 'ok'})()`; // mỗi lớp một chương trình: trình biên dịch bỏ được phần không dùng
  let r;
  for (const n of names) {
    let [pc, W, H] = L[n]; W = Math.round(W * +k); H = Math.round(H * +k); const t0 = Date.now();
    r = await E(prog(pc)); if (r !== 'ok') { console.log(n, r); break; } const tc = Date.now() - t0;
    r = await E(`(async()=>{const g=window.g,W=${W},H=${H},o=document.createElement('canvas');o.width=W;o.height=H;const x=o.getContext('2d'),b=new Uint8ClampedArray(256*256*4);g.uniform2f(U('uRes'),W,H);g.uniform1f(U('uAsp'),W/H);
for(let Y=0;Y<H;Y+=256)for(let X=0;X<W;X+=256){g.uniform2f(U('uOff'),X,Y);g.viewport(0,0,256,256);g.drawArrays(g.TRIANGLES,0,3);g.readPixels(0,0,256,256,g.RGBA,g.UNSIGNED_BYTE,b);const im=new ImageData(256,256);for(let y=0;y<256;y++)im.data.set(b.subarray(y*1024,y*1024+1024),(255-y)*1024);x.putImageData(im,X,H-Y-256);await new Promise(r=>setTimeout(r,0))}
return o.toDataURL('image/png').slice(22)})()`);
    if (/^LỖI/.test(r)) { console.log(n, r); break; } fs.writeFileSync(path.join(out, n + '.png'), Buffer.from(r, 'base64')); console.log(n, W + '×' + H, ((Date.now() - t0) / 1000).toFixed(1) + ' s (biên dịch ' + tc + ' ms)');
  }
  ch.kill(); await sl(500); try { fs.rmSync(dir, { recursive: true, force: true }); } catch { } process.exit();
})();
