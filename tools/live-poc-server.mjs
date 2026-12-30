/**
 * Máy chủ chạy thử Live Classroom trên máy mình (Phase 0). Không cần cài thêm gì, chỉ cần Node 22+.
 *
 *   Bấm đúp tools/live-poc.cmd, hoặc: node tools/live-poc-server.mjs [--open]
 *   → http://localhost:8788/live-classroom-poc/
 *
 * Khóa LiveKit đọc từ tệp NGOÀI kho mã: <thư mục người dùng>/.heliora-live.env (mẫu: .env.example).
 * Lý do không dùng `wrangler pages dev .` với .dev.vars: lệnh đó phục vụ luôn tệp .dev.vars qua HTTP.
 * Chỉ nghe ở 127.0.0.1 và không trả tệp ẩn.
 * Khi LIVE_POC_ALLOWED_USERS trống, máy chủ này cho mọi tài khoản đăng nhập thật vào phòng thử.
 * Hàm cấp vé trên mạng không có ngoại lệ đó.
 */
import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseEnv } from 'node:util';
import { execFileSync, spawn } from 'node:child_process';
import { createHmac } from 'node:crypto';
import { onRequest } from '../functions/api/live/token.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PORT = Number(process.env.PORT || 8788);
const ENV_FILE = process.env.HELIORA_LIVE_ENV || path.join(os.homedir(), '.heliora-live.env');
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.webp': 'image/webp', '.woff2': 'font/woff2', '.mp3': 'audio/mpeg', '.txt': 'text/plain; charset=utf-8'
};

function loadEnv() {
  const env = {};
  if (fs.existsSync(ENV_FILE)) {
    for (const [k, v] of Object.entries(parseEnv(fs.readFileSync(ENV_FILE, 'utf8')))) if (v) env[k] = v;
  }
  return env;
}
let env = loadEnv();

const KEYS = ['LIVEKIT_URL', 'LIVEKIT_API_KEY', 'LIVEKIT_API_SECRET'];

/** Lấy ba dòng LIVEKIT_ từ bộ nhớ tạm, lưu ra tệp ngoài kho mã. Không in giá trị. */
function saveFromClipboard() {
  let got = {};
  try {
    got = parseEnv(execFileSync('powershell.exe', ['-NoProfile', '-Command', 'Get-Clipboard -Raw'], { encoding: 'utf8', windowsHide: true }));
  } catch (e) { return false; }
  const valid = /^wss:\/\/[\w.-]+$/.test(got.LIVEKIT_URL || '') && /^\w{8,}$/.test(got.LIVEKIT_API_KEY || '') && /^\w{20,}$/.test(got.LIVEKIT_API_SECRET || '');
  if (!valid) return false;
  const old = fs.existsSync(ENV_FILE) ? parseEnv(fs.readFileSync(ENV_FILE, 'utf8')) : {};
  for (const k of KEYS) old[k] = got[k];
  fs.writeFileSync(ENV_FILE, Object.entries(old).filter(([, v]) => v).map(([k, v]) => k + '=' + v).join('\n') + '\n', { mode: 0o600 });
  try { execFileSync('powershell.exe', ['-NoProfile', '-Command', "Set-Clipboard ' '"], { windowsHide: true }); } catch (e) { /* không xóa được bộ nhớ tạm */ }
  return true;
}

const enter = () => new Promise((resolve, reject) => {
  process.stdin.once('data', resolve);
  process.stdin.once('end', () => reject(new Error('Không có bàn phím để hỏi. Hãy bấm đúp tools/live-poc.cmd.')));
});

/** Hỏi LiveKit xem khóa có đúng không: 'ok' | 'rejected' | 'unreachable' */
async function checkKey() {
  const b64 = o => Buffer.from(JSON.stringify(o)).toString('base64url');
  const now = Math.floor(Date.now() / 1000);
  const input = b64({ alg: 'HS256', typ: 'JWT' }) + '.' + b64({ iss: env.LIVEKIT_API_KEY, nbf: now - 5, exp: now + 60, video: { roomList: true } });
  const jwt = input + '.' + createHmac('sha256', env.LIVEKIT_API_SECRET).update(input).digest('base64url');
  try {
    const res = await fetch(env.LIVEKIT_URL.replace(/^ws/, 'http').replace(/\/+$/, '') + '/twirp/livekit.RoomService/ListRooms', {
      method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + jwt }, body: '{}', signal: AbortSignal.timeout(8000)
    });
    return res.ok ? 'ok' : res.status === 401 || res.status === 403 ? 'rejected' : 'unreachable';
  } catch (e) { return 'unreachable'; }
}

async function setup() {
  for (;;) {
    let ask = KEYS.some(k => !env[k]);
    if (!ask) {
      const result = await checkKey();
      if (result === 'ok') { console.log('Khóa LiveKit: ĐÚNG.'); return; }
      if (result === 'unreachable') { console.log('Chưa hỏi được LiveKit (mạng hoặc địa chỉ). Vẫn mở trang thử.'); return; }
      console.log('Khóa LiveKit: BỊ TỪ CHỐI (sai hoặc đã xóa).');
    }
    console.log('\nTrên trang LiveKit, sao chép cả ba dòng LIVEKIT_URL, LIVEKIT_API_KEY, LIVEKIT_API_SECRET.\nSao chép xong, quay lại đây bấm Enter (không cần dán).');
    await enter();
    if (saveFromClipboard()) { env = loadEnv(); console.log('Đã lưu khóa.'); }
    else console.log('Chưa thấy đủ ba dòng, hoặc Secret còn là dấu chấm.');
  }
}

/** Chỉ ở máy cục bộ: danh sách trống thì thêm chính người đang gọi. Hàm cấp vé vẫn hỏi Supabase vé có thật không. */
function envFor(headers) {
  if (env.LIVE_POC_ALLOWED_USERS) return env;
  try {
    const { sub } = JSON.parse(Buffer.from(headers.get('Authorization').split('.')[1], 'base64url'));
    return { ...env, LIVE_POC_ALLOWED_USERS: String(sub) };
  } catch (e) { return { ...env, LIVE_POC_ALLOWED_USERS: '-' }; }
}

async function api(req, res) {
  const chunks = [];
  let size = 0;
  for await (const c of req) { size += c.length; if (size > 65536) { res.writeHead(413).end(); return; } chunks.push(c); }
  const hasBody = req.method !== 'GET' && req.method !== 'HEAD';
  const headers = new Headers();
  for (const [k, v] of Object.entries(req.headers)) if (typeof v === 'string') headers.set(k, v);
  const request = new Request('http://' + req.headers.host + req.url, { method: req.method, headers, body: hasBody ? Buffer.concat(chunks) : undefined });
  const out = await onRequest({ request, env: envFor(headers) });
  res.writeHead(out.status, Object.fromEntries(out.headers));
  res.end(await out.text());
}

function serveFile(req, res) {
  const notFound = () => res.writeHead(404, { 'Content-Type': 'text/plain' }).end('404');
  let rel;
  try { rel = decodeURIComponent(new URL(req.url, 'http://x').pathname); } catch (e) { return notFound(); }
  const parts = rel.split(/[\\/]+/).filter(Boolean);
  if (parts.some(p => p.startsWith('.') || p.includes(':') || p.includes('\0')) || parts[0] === 'functions') return notFound();
  let file = path.join(ROOT, ...parts);
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) {
    if (!rel.endsWith('/')) return res.writeHead(302, { Location: '/' + parts.map(encodeURIComponent).join('/') + '/' }).end();
    file = path.join(file, 'index.html');
  } else if (!fs.existsSync(file)) file += '.html'; // địa chỉ gọn như Cloudflare Pages
  if (!fs.existsSync(file)) return notFound();
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'no-store' });
  fs.createReadStream(file).pipe(res);
}

await setup();

http.createServer((req, res) => {
  // Chỉ nhận đúng tên máy cục bộ, tránh trang lạ trỏ tên miền về 127.0.0.1
  if (!/^(localhost|127\.0\.0\.1):\d+$/.test(req.headers.host || '')) return res.writeHead(403).end();
  if (req.url.split('?')[0] === '/api/live/token') {
    return api(req, res).catch(() => { if (!res.headersSent) res.writeHead(500); res.end(); });
  }
  serveFile(req, res);
}).on('error', err => {
  console.log(err.code === 'EADDRINUSE' ? 'Trang thử đang chạy ở một cửa sổ khác. Hãy đóng cửa sổ đó trước.' : 'Không mở được máy chủ: ' + err.code);
  process.exit(1);
}).listen(PORT, '127.0.0.1', () => {
  const page = 'http://localhost:' + PORT + '/live-classroom-poc/';
  console.log('\nTrang thử : ' + page + '\nTệp khóa  : ' + ENV_FILE + '\nGiữ cửa sổ này mở trong lúc thử. Đóng cửa sổ là tắt.');
  if (process.argv.includes('--open')) {
    for (const browser of ['chrome', 'msedge']) spawn('cmd.exe', ['/c', 'start', '', browser, page], { stdio: 'ignore', windowsHide: true });
  }
  process.stdin.unref?.();
});
