/**
 * Phần dùng chung của các hàm /api/live/*. Tệp này không phải một địa chỉ web.
 *
 * Nguyên tắc: danh tính và quyền chỉ lấy từ Supabase, bằng chính vé của người gọi. Không có khóa
 * service_role. Điều kiện nào không kiểm được thì từ chối. Không ghi vé hay khóa ra log.
 */

// Hai giá trị công khai, trùng js/cloud-config.js. Biến môi trường cùng tên sẽ được ưu tiên.
const SUPABASE_URL = 'https://alfudbcptdonpkamdqgu.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_uKK35ed0lhyMyQkqCm-9ZA_iotnRWgz';

const MAX_BODY_BYTES = 1024;
const UPSTREAM_TIMEOUT_MS = 6000;
export const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

export class Refusal extends Error {
  constructor(status, code, { headers = {}, extra = {} } = {}) {
    super(code);
    Object.assign(this, { status, code, headers, extra });
  }
}

export function reply(status, body, headers) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', ...headers }
  });
}

/* ---------- Cấu hình ---------- */

function readConfig(env) {
  const get = name => String(env[name] || '').trim().replace(/^(["'])(.*)\1$/, '$2'); // bỏ dấu nháy nếu lỡ dán kèm
  const cfg = {
    livekitUrl: get('LIVEKIT_URL').replace(/^https:/, 'wss:').replace(/\/+$/, ''),
    apiKey: get('LIVEKIT_API_KEY'),
    apiSecret: get('LIVEKIT_API_SECRET'),
    supabaseUrl: (get('SUPABASE_URL') || SUPABASE_URL).replace(/\/+$/, ''),
    supabaseKey: get('SUPABASE_PUBLISHABLE_KEY') || SUPABASE_PUBLISHABLE_KEY
  };
  const local = /^ws:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(cfg.livekitUrl);
  // Chỉ nêu TÊN biến còn thiếu hoặc sai dạng, không bao giờ nêu giá trị
  const missing = [];
  if (!(cfg.livekitUrl.startsWith('wss://') || local)) missing.push('LIVEKIT_URL');
  if (!cfg.apiKey) missing.push('LIVEKIT_API_KEY');
  if (!/^[\x21-\x7e]+$/.test(cfg.apiSecret)) missing.push('LIVEKIT_API_SECRET');
  if (missing.length) throw new Refusal(503, 'not_configured', { extra: { missing } });
  return cfg;
}

/* ---------- Giới hạn theo địa chỉ mạng ----------
 * Nằm trong bộ nhớ từng máy chủ nên chỉ giảm tải. Giới hạn chính xác theo người nằm ở live_room_ticket().
 * Đặt cao vì cả lớp có thể chung một Wi-Fi. */

const buckets = new Map();
function limit(key, max, windowMs = 60000) {
  const now = Date.now();
  if (buckets.size > 5000) buckets.clear();
  let b = buckets.get(key);
  if (!b || b.until <= now) buckets.set(key, (b = { n: 0, until: now + windowMs }));
  b.n += 1;
  if (b.n > max) throw new Refusal(429, 'too_many_requests', { headers: { 'Retry-After': String(Math.ceil((b.until - now) / 1000)) } });
}

/* ---------- Đọc yêu cầu ---------- */

function readBearer(request) {
  const m = /^Bearer ([A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+)$/.exec(request.headers.get('Authorization') || '');
  if (!m || m[1].length > 8192) throw new Refusal(401, 'unauthenticated');
  return m[1];
}

/** Chỉ nhận đúng các trường đã nêu, đều là chuỗi. Kèm identity, role, roomAdmin… là bị từ chối. */
async function readBody(request, fields) {
  if (!/^application\/json\b/i.test(request.headers.get('Content-Type') || '')) throw new Refusal(415, 'json_required');
  if (Number(request.headers.get('Content-Length') || 0) > MAX_BODY_BYTES) throw new Refusal(413, 'too_large');
  const text = await request.text();
  if (text.length > MAX_BODY_BYTES) throw new Refusal(413, 'too_large');
  let body;
  try { body = JSON.parse(text); } catch (e) { throw new Refusal(400, 'bad_request'); }
  if (!body || typeof body !== 'object' || Array.isArray(body)) throw new Refusal(400, 'bad_request');
  if (Object.entries(body).some(([k, v]) => !fields.includes(k) || typeof v !== 'string')) throw new Refusal(400, 'bad_request');
  return body;
}

/* ---------- Supabase ---------- */

async function supabaseFetch(cfg, path, accessToken, body) {
  const headers = { apikey: cfg.supabaseKey, Authorization: 'Bearer ' + accessToken };
  if (body) headers['Content-Type'] = 'application/json';
  try {
    return await fetch(cfg.supabaseUrl + path, {
      method: body ? 'POST' : 'GET', headers, body: body && JSON.stringify(body), signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS)
    });
  } catch (e) { throw new Refusal(503, 'auth_unavailable'); }
}

async function verifyUser(cfg, accessToken) {
  const res = await supabaseFetch(cfg, '/auth/v1/user', accessToken);
  if (res.status === 401 || res.status === 403) throw new Refusal(401, 'unauthenticated');
  const user = res.ok && await res.json().catch(() => null);
  if (!user) throw new Refusal(503, 'auth_unavailable');
  if (!UUID.test(user.id || '') || user.is_anonymous) throw new Refusal(401, 'unauthenticated');
  return user.id.toLowerCase();
}

/** Lỗi do hàm SQL chủ động báo → mã HTTP. Lỗi lạ thì coi như không kiểm được, tức là từ chối. */
const SQL_ERRORS = {
  unauthenticated: 401, no_profile: 403, account_locked: 403, not_host: 403, waiting: 403, removed: 403,
  room_closed: 403, room_not_found: 404, member_not_found: 404, too_many_requests: 429, bad_request: 400
};
export async function rpc(ctx, name, args) {
  const res = await supabaseFetch(ctx.cfg, '/rest/v1/rpc/' + name, ctx.accessToken, args);
  const data = await res.json().catch(() => null);
  if (res.ok) return data;
  const code = data && data.code === 'P0001' ? data.message : '';
  if (SQL_ERRORS[code]) throw new Refusal(SQL_ERRORS[code], code);
  throw new Refusal(503, 'auth_unavailable');
}

/* ---------- Vé LiveKit (JWT HS256) và lệnh quản lý phòng ---------- */

export const livekitRoom = roomId => 'live-' + roomId.toLowerCase();

function base64url(bytes) {
  let s = '';
  for (const b of bytes) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export async function signToken(cfg, claims, ttlSeconds) {
  const enc = new TextEncoder();
  const now = Math.floor(Date.now() / 1000);
  const part = obj => base64url(enc.encode(JSON.stringify(obj)));
  const input = part({ alg: 'HS256', typ: 'JWT' }) + '.' + part({ iss: cfg.apiKey, nbf: now - 1, exp: now + ttlSeconds, ...claims });
  const key = await crypto.subtle.importKey('raw', enc.encode(cfg.apiSecret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return input + '.' + base64url(new Uint8Array(await crypto.subtle.sign('HMAC', key, enc.encode(input))));
}

/** Vé quản trị chỉ sống 30 giây và không bao giờ rời máy chủ. "Không tìm thấy" nghĩa là người đó/phòng đó đã ngắt sẵn. */
export async function livekitAdmin(cfg, method, video, body) {
  const token = await signToken(cfg, { video }, 30);
  let res;
  try {
    res = await fetch(cfg.livekitUrl.replace(/^ws/, 'http') + '/twirp/livekit.RoomService/' + method, {
      method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
      body: JSON.stringify(body), signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS)
    });
  } catch (e) { throw new Refusal(502, 'disconnect_failed'); }
  if (!res.ok && res.status !== 404) throw new Refusal(502, 'disconnect_failed');
}

/* ---------- Khung chung cho mọi địa chỉ ---------- */

export function endpoint(fields, handler) {
  return async ({ request, env }) => {
    try {
      if (request.method !== 'POST') throw new Refusal(405, 'method_not_allowed', { headers: { Allow: 'POST' } });
      const origin = request.headers.get('Origin');
      if (origin && origin !== new URL(request.url).origin) throw new Refusal(403, 'bad_origin');
      const cfg = readConfig(env);
      limit('ip:' + (request.headers.get('CF-Connecting-IP') || '?'), 240);
      const accessToken = readBearer(request);
      const body = await readBody(request, fields);
      const userId = await verifyUser(cfg, accessToken);
      return reply(200, await handler({ cfg, accessToken, userId, body }));
    } catch (err) {
      if (err instanceof Refusal) return reply(err.status, { error: err.code, ...err.extra }, err.headers);
      console.error('live: lỗi không lường trước', err && err.name);
      return reply(500, { error: 'internal' });
    }
  };
}
