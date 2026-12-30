/**
 * POST /api/live/token : cấp vé vào phòng LiveKit thử nghiệm (HELIORA Live Classroom, Phase 0).
 *
 * Gửi lên : Authorization: Bearer <access token Supabase>, thân { "room": "heliora-poc" }
 * Trả về  : { "serverUrl": "wss://…", "token": "<JWT ngắn hạn>" } hoặc { "error": "<mã>" }
 *
 * Nguyên tắc: danh tính, tên và quyền chỉ lấy từ máy chủ. Trình duyệt chỉ được chọn tên phòng.
 * Mọi điều kiện không kiểm được đều dẫn tới từ chối.
 */

// Hai giá trị công khai, trùng js/cloud-config.js. Biến môi trường cùng tên sẽ được ưu tiên.
const SUPABASE_URL = 'https://alfudbcptdonpkamdqgu.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_uKK35ed0lhyMyQkqCm-9ZA_iotnRWgz';

const ROOM = 'heliora-poc';
const TOKEN_TTL_SECONDS = 5 * 60;
const MAX_PARTICIPANTS = 4;
const MAX_BODY_BYTES = 1024;
const UPSTREAM_TIMEOUT_MS = 6000;
const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

class Refusal extends Error {
  constructor(status, code, headers, extra) {
    super(code);
    this.status = status;
    this.code = code;
    this.headers = headers || {};
    this.extra = extra || {};
  }
}

function reply(status, body, headers) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      ...headers
    }
  });
}

/* ---------- Cấu hình ---------- */

function readConfig(env) {
  const get = name => String(env[name] || '').trim().replace(/^(["'])(.*)\1$/, '$2'); // bỏ dấu nháy nếu lỡ dán kèm
  const cfg = {
    livekitUrl: get('LIVEKIT_URL').replace(/^https:/, 'wss:'),
    apiKey: get('LIVEKIT_API_KEY'),
    apiSecret: get('LIVEKIT_API_SECRET'),
    supabaseUrl: (get('SUPABASE_URL') || SUPABASE_URL).replace(/\/+$/, ''),
    supabaseKey: get('SUPABASE_PUBLISHABLE_KEY') || SUPABASE_PUBLISHABLE_KEY,
    // email hoặc UUID; để trống là không ai vào được
    allowed: new Set(get('LIVE_POC_ALLOWED_USERS').toLowerCase().split(/[\s,;"'<>()\[\]\u200b\u00a0\ufeff]+/).filter(Boolean))
  };
  const local = /^ws:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(cfg.livekitUrl);
  // Chỉ nêu TÊN biến còn thiếu hoặc sai dạng, không bao giờ nêu giá trị
  const missing = [];
  if (!(cfg.livekitUrl.startsWith('wss://') || local)) missing.push('LIVEKIT_URL');
  if (!cfg.apiKey) missing.push('LIVEKIT_API_KEY');
  if (!/^[\x21-\x7e]+$/.test(cfg.apiSecret)) missing.push('LIVEKIT_API_SECRET');
  if (!cfg.allowed.size) missing.push('LIVE_POC_ALLOWED_USERS');
  if (missing.length) throw new Refusal(503, 'not_configured', {}, { missing });
  return cfg;
}

/* ---------- Giới hạn tần suất ----------
 * Bộ đếm nằm trong bộ nhớ của từng isolate nên chỉ giảm tải, không phải hàng rào tuyệt đối.
 * Phase 1 cần bộ đếm dùng chung. */

const buckets = new Map();
function limit(key, max, windowMs = 60000) {
  const now = Date.now();
  if (buckets.size > 5000) {
    for (const [k, b] of buckets) if (b.until <= now) buckets.delete(k);
    if (buckets.size > 5000) buckets.clear();
  }
  let b = buckets.get(key);
  if (!b || b.until <= now) buckets.set(key, (b = { n: 0, until: now + windowMs }));
  b.n += 1;
  if (b.n > max) throw new Refusal(429, 'too_many_requests', { 'Retry-After': String(Math.ceil((b.until - now) / 1000)) });
}

/* ---------- Đọc yêu cầu ---------- */

function readBearer(request) {
  const m = /^Bearer ([A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+)$/.exec(request.headers.get('Authorization') || '');
  if (!m || m[1].length > 8192) throw new Refusal(401, 'unauthenticated');
  return m[1];
}

function checkOrigin(request) {
  const origin = request.headers.get('Origin');
  if (origin && origin !== new URL(request.url).origin) throw new Refusal(403, 'bad_origin');
}

async function readRoom(request) {
  if (!/^application\/json\b/i.test(request.headers.get('Content-Type') || '')) throw new Refusal(415, 'json_required');
  if (Number(request.headers.get('Content-Length') || 0) > MAX_BODY_BYTES) throw new Refusal(413, 'too_large');
  const text = await request.text();
  if (text.length > MAX_BODY_BYTES) throw new Refusal(413, 'too_large');
  let body;
  try { body = JSON.parse(text); } catch (e) { throw new Refusal(400, 'bad_request'); }
  // Chỉ nhận đúng một trường. Kèm identity, role, roomAdmin… là bị từ chối, không âm thầm bỏ qua.
  if (!body || typeof body !== 'object' || Array.isArray(body)) throw new Refusal(400, 'bad_request');
  if (Object.keys(body).some(k => k !== 'room') || typeof body.room !== 'string') throw new Refusal(400, 'bad_request');
  return body.room;
}

/* ---------- Supabase: xác thực và tra quyền bằng chính vé của người dùng (RLS vẫn áp dụng) ---------- */

async function supabase(cfg, path, accessToken) {
  let res;
  try {
    res = await fetch(cfg.supabaseUrl + path, {
      headers: { apikey: cfg.supabaseKey, Authorization: 'Bearer ' + accessToken },
      signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS)
    });
  } catch (e) { throw new Refusal(503, 'auth_unavailable'); }
  if (res.status === 401 || res.status === 403) throw new Refusal(401, 'unauthenticated');
  if (!res.ok) throw new Refusal(503, 'auth_unavailable');
  try { return await res.json(); } catch (e) { throw new Refusal(503, 'auth_unavailable'); }
}

async function verifyUser(cfg, accessToken) {
  const user = await supabase(cfg, '/auth/v1/user', accessToken);
  if (!user || !UUID.test(user.id || '') || user.is_anonymous) throw new Refusal(401, 'unauthenticated');
  // Chỉ tin email mà Supabase đã xác nhận
  const confirmed = user.email_confirmed_at || user.confirmed_at;
  return { id: user.id.toLowerCase(), email: confirmed ? String(user.email || '').toLowerCase() : '' };
}

async function authorize(cfg, user, accessToken) {
  const userId = user.id;
  if (!cfg.allowed.has(userId) && !(user.email && cfg.allowed.has(user.email))) {
    // Chỉ nói với chính chủ tài khoản: email của họ đã xác nhận hay chưa
    throw new Refusal(403, user.email ? 'not_a_member' : 'email_unconfirmed');
  }
  const [profiles, settings] = await Promise.all([
    supabase(cfg, '/rest/v1/student_profiles?select=id,full_name&id=eq.' + userId, accessToken),
    supabase(cfg, '/rest/v1/site_settings?select=config&id=eq.global', accessToken)
  ]);
  const profile = Array.isArray(profiles) && profiles[0];
  if (!profile || String(profile.id).toLowerCase() !== userId) throw new Refusal(403, 'no_profile');
  // Không đọc được cấu hình thì không biết tài khoản có bị khóa hay không: từ chối.
  if (!Array.isArray(settings) || !settings[0]) throw new Refusal(503, 'auth_unavailable');
  const control = (settings[0].config || {}).adminControl || {};
  const mine = (control.userOverrides || {})[userId];
  if (mine && mine.banned) throw new Refusal(403, 'account_locked');
  return String(profile.full_name || '').replace(/[\u0000-\u001f\u007f]/g, '').trim().slice(0, 60) || 'Heliora';
}

/* ---------- Vé LiveKit (JWT HS256) ---------- */

function base64url(bytes) {
  let s = '';
  for (const b of bytes) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

async function signToken(cfg, identity, name) {
  const enc = new TextEncoder();
  const now = Math.floor(Date.now() / 1000);
  const claims = {
    iss: cfg.apiKey,
    sub: identity,
    name,
    nbf: now - 5,
    exp: now + TOKEN_TTL_SECONDS,
    video: {
      room: ROOM,
      roomJoin: true,
      canSubscribe: true,
      canPublish: true,
      canPublishSources: ['camera', 'microphone', 'screen_share'],
      canPublishData: false,
      canUpdateOwnMetadata: false
    },
    roomConfig: { maxParticipants: MAX_PARTICIPANTS, emptyTimeout: 60, departureTimeout: 30 }
  };
  const part = obj => base64url(enc.encode(JSON.stringify(obj)));
  const input = part({ alg: 'HS256', typ: 'JWT' }) + '.' + part(claims);
  const key = await crypto.subtle.importKey('raw', enc.encode(cfg.apiSecret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return input + '.' + base64url(new Uint8Array(await crypto.subtle.sign('HMAC', key, enc.encode(input))));
}

/* ---------- Điểm vào ---------- */

export async function onRequest({ request, env }) {
  try {
    if (request.method !== 'POST') throw new Refusal(405, 'method_not_allowed', { Allow: 'POST' });
    checkOrigin(request);
    const cfg = readConfig(env);
    limit('ip:' + (request.headers.get('CF-Connecting-IP') || '?'), 60);
    const accessToken = readBearer(request);
    const room = await readRoom(request);
    const user = await verifyUser(cfg, accessToken);
    limit('user:' + user.id, 10);
    if (room !== ROOM) throw new Refusal(404, 'room_not_found');
    const name = await authorize(cfg, user, accessToken);
    return reply(200, { serverUrl: cfg.livekitUrl, token: await signToken(cfg, user.id, name) });
  } catch (err) {
    if (err instanceof Refusal) return reply(err.status, { error: err.code, ...err.extra }, err.headers);
    console.error('live/token: lỗi không lường trước', err && err.name); // không ghi vé, khóa hay thông tin người dùng
    return reply(500, { error: 'internal' });
  }
}
