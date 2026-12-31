/**
 * POST /api/live/moderate : chủ phòng mời một người ra, hoặc đóng phòng, và ngắt kết nối ngay.
 *
 *   { "room": "<uuid>", "action": "remove", "user": "<uuid>" }
 *   { "room": "<uuid>", "action": "close" }
 *
 * Ghi vào cơ sở dữ liệu TRƯỚC (hàm SQL tự kiểm người gọi có phải chủ phòng), rồi mới ngắt ở LiveKit.
 * Nếu bước sau lỗi, người đó vẫn bị chặn vào lại; gọi lại lần nữa là an toàn.
 */
import { endpoint, Refusal, UUID, rpc, livekitAdmin, livekitRoom } from '../../_lib/live.js';

export const onRequest = endpoint(['room', 'action', 'user'], async ctx => {
  const { room, action, user } = ctx.body;
  if (!UUID.test(room || '')) throw new Refusal(404, 'room_not_found');
  const name = livekitRoom(room);
  if (action === 'remove' && UUID.test(user || '')) {
    await rpc(ctx, 'live_set_member', { p_room: room, p_user: user, p_state: 'removed' });
    await livekitAdmin(ctx.cfg, 'RemoveParticipant', { roomAdmin: true, room: name }, { room: name, identity: user.toLowerCase() });
  } else if (action === 'close' && user === undefined) {
    await rpc(ctx, 'live_set_room_status', { p_room: room, p_status: 'closed' });
    await livekitAdmin(ctx.cfg, 'DeleteRoom', { roomCreate: true }, { room: name });
  } else throw new Refusal(400, 'bad_request');
  return { ok: true };
});
