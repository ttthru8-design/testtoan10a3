/* Chữ song ngữ của phòng học trực tuyến. Dùng chung khóa ngôn ngữ edu_lang với cả trang web. */
(function () {
  'use strict';
  const TEXT = {
    newRoom: ['Tạo phòng mới', 'Create a room'], roomTitle: ['Tên phòng, ví dụ: Toán 10A3 tối thứ Tư', 'Room name, e.g. Math 10A3 Wednesday'], create: ['Tạo phòng', 'Create'],
    joinTitle: ['Vào phòng bằng mã', 'Join with a code'], codeHint: ['Mã 8 ký tự giáo viên gửi', '8-character code from your teacher'], ask: ['Xin vào', 'Ask to join'],
    myRooms: ['Phòng của tôi', 'My rooms'], noRooms: ['Chưa có phòng nào.', 'No rooms yet.'],
    enter: ['Vào phòng', 'Enter'], inside: ['Đang ở trong phòng', 'You are inside'], refresh: ['Tải lại', 'Refresh'],
    manage: ['Quản lý người vào', 'Manage people'], hide: ['Ẩn danh sách', 'Hide list'], close: ['Đóng phòng', 'Close room'], open: ['Mở lại phòng', 'Reopen room'],
    copy: ['Sao chép link mời', 'Copy invite link'], copied: ['Đã sao chép', 'Copied'],
    code: ['Mã', 'Code'], teacher: ['Giáo viên', 'Teacher'], opened: ['Đang mở', 'Open'], closed: ['Đã đóng', 'Closed'],
    waitingN: ['người đang chờ duyệt', 'waiting for approval'],
    'st.pending': ['Đang chờ duyệt', 'Waiting for approval'], 'st.active': ['Được vào', 'Allowed'], 'st.removed': ['Đã chặn', 'Blocked'],
    approve: ['Cho vào', 'Let in'], reject: ['Từ chối', 'Reject'], kick: ['Mời ra', 'Remove'], restore: ['Cho vào lại', 'Let back in'], noPeople: ['Chưa có ai xin vào.', 'Nobody has asked to join yet.'],
    askKick: ['Mời người này ra khỏi phòng? Họ sẽ không vào lại được cho đến khi bạn cho phép.', 'Remove this person? They cannot return until you allow it.'],
    askClose: ['Đóng phòng? Mọi người sẽ bị ngắt kết nối ngay.', 'Close the room? Everyone will be disconnected now.'],
    asked: ['Đã gửi yêu cầu. Giáo viên duyệt xong bạn sẽ vào được.', 'Request sent. You can enter once the teacher approves.'],
    'e.waiting': ['Giáo viên chưa duyệt bạn vào phòng này.', 'The teacher has not approved you yet.'],
    'e.removed': ['Giáo viên không cho bạn vào phòng này.', 'The teacher has blocked you from this room.'],
    'e.room_closed': ['Phòng này đang đóng.', 'This room is closed.'], 'e.room_full': ['Phòng đã quá nhiều người xin vào.', 'Too many people have asked to join this room.'],
    'e.not_teacher': ['Chỉ giáo viên mới tạo được phòng.', 'Only teachers can create rooms.'], 'e.not_host': ['Bạn không phải chủ phòng này.', 'You do not own this room.'],
    'e.bad_title': ['Tên phòng cần từ 1 đến 80 ký tự.', 'The room name must be 1 to 80 characters.'], 'e.too_many_rooms': ['Bạn đã có quá nhiều phòng.', 'You have too many rooms.'],
    'e.member_not_found': ['Không tìm thấy người này trong phòng.', 'This person is not in the room.'],
    'e.disconnect_failed': ['Đã chặn vào lại, nhưng chưa ngắt được kết nối đang mở. Hãy bấm lại.', 'They can no longer enter, but the open call was not cut. Press again.'],
    'e.not_ready': ['Phòng học chưa được cài đặt xong trên máy chủ.', 'Live rooms are not set up on the server yet.'],
    'e.PARTICIPANT_REMOVED': ['Giáo viên đã mời bạn ra khỏi phòng.', 'The teacher removed you from the room.'],
    'e.ROOM_DELETED': ['Giáo viên đã đóng phòng.', 'The teacher closed the room.'],
    title: ['Phòng học trực tuyến', 'Live classroom'],
    purpose: ['Mic và camera luôn tắt khi vào phòng, chỉ bật khi bạn bấm. Không ghi hình.', 'Mic and camera are always off when you enter. They turn on only when you press the button. Nothing is recorded.'],
    leave: ['Rời phòng', 'Leave'],
    micOn: ['Tắt mic', 'Mute mic'], micOff: ['Bật mic', 'Unmute mic'],
    camOn: ['Tắt camera', 'Turn camera off'], camOff: ['Bật camera', 'Turn camera on'],
    screenOn: ['Dừng chia sẻ', 'Stop sharing'], screenOff: ['Chia sẻ màn hình', 'Share screen'],
    audio: ['Bấm để nghe âm thanh', 'Click to hear audio'],
    headphones: ['Tôi đang đeo tai nghe (giọng rõ hơn, đỡ mất chữ)', 'I am wearing headphones (clearer voice, fewer lost words)'],
    sharedBy: ['Màn hình của', 'Screen of'], full: ['Toàn màn hình', 'Full screen'], small: ['Thu nhỏ', 'Exit full screen'],
    sPatched: ['tiếng phải bù', 'audio patched'],
    vNet: ['Mạng đang làm đứt tiếng', 'The network is breaking up the audio'], vSlow: ['Đường truyền chậm', 'Slow connection'], vOk: ['Đường truyền tiếng ổn', 'Audio connection is fine'],
    volume: ['Âm lượng người khác:', 'Volume of others:'],
    sRtt: ['mạng tới máy chủ', 'network to server'], sBuffer: ['bộ đệm tiếng', 'audio buffer'], sLost: ['mất gói', 'packet loss'], sLevel: ['mức tiếng nhận', 'received level'], sRoute: ['đường', 'route'],
    people: ['Người trong phòng', 'People in the room'], log: ['Nhật ký', 'Log'], you: ['bạn', 'you'],
    lang: ['English', 'Tiếng Việt'],
    checking: ['Đang kiểm tra đăng nhập…', 'Checking sign-in…'],
    signedOut: ['Bạn chưa đăng nhập. Hãy đăng nhập ở trang Học tập, rồi mở lại trang này.', 'You are signed out. Sign in on the Study page, then reopen this page.'],
    signin: ['Mở trang Học tập để đăng nhập', 'Open the Study page to sign in'],
    signedIn: ['Tài khoản: ', 'Account: '],
    idle: ['Chưa vào phòng', 'Not in the room'], connecting: ['Đang kết nối…', 'Connecting…'],
    connected: ['Đã kết nối', 'Connected'], reconnecting: ['Mất mạng, đang nối lại…', 'Connection lost, reconnecting…'],
    tMicOn: ['mic bật', 'mic on'], tMicOff: ['mic tắt', 'mic off'], tCamOn: ['camera bật', 'camera on'], tCamOff: ['camera tắt', 'camera off'],
    tScreen: ['đang chia sẻ màn hình', 'sharing screen'], quality: ['mạng', 'network'],
    'q.excellent': ['tốt', 'excellent'], 'q.good': ['khá', 'good'], 'q.poor': ['yếu', 'poor'], 'q.lost': ['mất', 'lost'], 'q.unknown': ['chưa rõ', 'unknown'],
    'n.joined': ['vào phòng', 'joined'], 'n.left': ['rời phòng', 'left'], 'n.reconnecting': ['Đang nối lại', 'Reconnecting'],
    'n.reconnected': ['Đã nối lại', 'Reconnected'], 'n.ended': ['Kết nối đã đóng', 'Connection closed'],
    'n.subscribe_failed': ['Không nhận được luồng của một người', 'Could not receive a participant’s stream'],
    'e.unauthenticated': ['Phiên đăng nhập không hợp lệ hoặc đã hết hạn. Hãy đăng nhập lại.', 'Your sign-in is invalid or has expired. Please sign in again.'],
    'e.no_profile': ['Tài khoản chưa có hồ sơ trên hệ thống.', 'This account has no profile yet.'],
    'e.account_locked': ['Tài khoản đang bị khóa.', 'This account is locked.'],
    'e.not_found': ['Phòng học chưa bật trên máy chủ này.', 'Live rooms are not enabled on this server.'],
    'e.room_not_found': ['Không có phòng này. Hãy kiểm tra lại mã.', 'This room does not exist. Check the code.'],
    'e.not_configured': ['Máy chủ chưa có đủ cấu hình LiveKit.', 'The server is missing its LiveKit configuration.'],
    'e.auth_unavailable': ['Chưa kiểm tra được tài khoản. Hãy thử lại sau ít phút.', 'Could not check your account. Please try again in a few minutes.'],
    'e.too_many_requests': ['Bạn thử quá nhiều lần. Hãy đợi một phút.', 'Too many attempts. Please wait a minute.'],
    'e.network': ['Không gọi được máy chủ. Hãy kiểm tra mạng.', 'Could not reach the server. Check your connection.'],
    'e.connect_failed': ['Không kết nối được máy chủ video. Mạng có thể đang chặn WebRTC.', 'Could not connect to the video server. The network may be blocking WebRTC.'],
    'e.permission_denied': ['Trình duyệt chưa cho phép. Hãy mở quyền ở biểu tượng cạnh thanh địa chỉ rồi bấm lại.', 'The browser blocked access. Allow it from the icon by the address bar, then try again.'],
    'e.device_not_found': ['Không tìm thấy thiết bị. Bạn vẫn ở trong phòng và dùng được phần còn lại.', 'Device not found. You are still in the room and can use everything else.'],
    'e.device_in_use': ['Thiết bị đang được ứng dụng khác dùng.', 'Another app is using this device.'],
    'e.DUPLICATE_IDENTITY': ['Tài khoản này vừa vào phòng ở một tab hoặc máy khác.', 'This account just joined from another tab or device.'],
    'e.other': ['Có lỗi, chưa thực hiện được. Hãy thử lại.', 'Something went wrong. Please try again.']
  };
  let lang = 'vi';
  try { lang = localStorage.getItem('edu_lang') === 'en' ? 'en' : 'vi'; } catch (e) { /* bị chặn lưu trữ */ }

  window.HeliLiveText = {
    t: key => (TEXT[key] || TEXT['e.other'])[lang === 'en' ? 1 : 0],
    get lang() { return lang; },
    toggle() {
      lang = lang === 'en' ? 'vi' : 'en';
      try { localStorage.setItem('edu_lang', lang); } catch (e) { /* bỏ qua */ }
    }
  };
})();
