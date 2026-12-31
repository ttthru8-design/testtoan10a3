/**
 * POST /api/live/token : cấp vé vào một phòng học.
 *
 * Gửi lên : Authorization: Bearer <access token Supabase>, thân { "room": "<uuid>" }
 * Trả về  : { "serverUrl": "wss://…", "token": "<JWT ngắn hạn>" } hoặc { "error": "<mã>" }
 *
 * Ai được vào do hàm SQL live_room_ticket() quyết định: phải là thành viên đã duyệt, phòng đang mở.
 */
import { endpoint, Refusal, UUID, rpc, signToken, livekitRoom } from '../../_lib/live.js';

const TOKEN_TTL_SECONDS = 2 * 60; // chỉ dùng lúc vào phòng; LiveKit tự làm mới cho người đang kết nối

export const onRequest = endpoint(['room'], async ctx => {
  const { cfg, userId, body } = ctx;
  if (!UUID.test(body.room || '')) throw new Refusal(404, 'room_not_found');
  const rows = await rpc(ctx, 'live_room_ticket', { p_room: body.room });
  const seat = Array.isArray(rows) && rows[0];
  if (!seat) throw new Refusal(503, 'auth_unavailable');
  const token = await signToken(cfg, {
    sub: userId,
    name: String(seat.display_name || '').replace(/[\u0000-\u001f\u007f]/g, '').trim().slice(0, 60) || 'Heliora',
    metadata: seat.room_role === 'host' ? 'host' : 'member', // máy chủ ký; người trong phòng dựa vào đây để biết ai là chủ phòng
    video: {
      room: livekitRoom(body.room),
      roomJoin: true,
      canSubscribe: true,
      canPublish: true,
      canPublishSources: ['camera', 'microphone', 'screen_share'],
      canPublishData: true, // tin nhắn trong phòng; người gửi do LiveKit xác nhận, không lưu lại
      canUpdateOwnMetadata: false
    },
    roomConfig: { maxParticipants: Number(seat.max_participants) || 40, emptyTimeout: 60, departureTimeout: 30 }
  }, TOKEN_TTL_SECONDS);
  return { serverUrl: cfg.livekitUrl, token };
});
