# Không gian làm việc hai chế độ: kế hoạch và bản đồ thành phần

Mục tiêu: nâng cấp giao diện bên trong (sảnh luyện đề, phòng thi, phiếu OMR, kết quả) mà không thay lõi thi.
Không thêm thư viện. Không đổi cơ sở dữ liệu, đăng nhập, RLS, mã đề, thứ tự câu, cách chấm.

## Hai chế độ
| | A · Khám phá và chuẩn bị | B · Tập trung và làm bài |
|---|---|---|
| Ở đâu | `#lobbyScreen` | `#examRoomScreen`, `#resultModal` |
| Nền | xanh đêm, một hình vẽ riêng cho từng môn | giấy sáng, thanh lệnh tối |
| Chuyển động | hình môn vẽ chậm, thanh trượt chọn môn/chế độ | chỉ phản hồi nút, dấu "câu đang xem", tiến độ |
| Thời lượng | 140 / 260 / tối đa 350 ms | 120 / 180 / tối đa 240 ms |

## Bản đồ thành phần
| Thành phần | Tệp | Ghi chú |
|---|---|---|
| Token, hộp hỏi, thông báo, thanh trượt | `css/workspace.css`, `js/workspace.js` (`HLUI`) | dùng chung mọi khu |
| Thanh lệnh, thanh câu, tờ đề, phiếu OMR, kết quả | `css/room.css`, khung trong `luyen-tap.html` | giữ nguyên id |
| Lõi thi (trạng thái, chấm, đồng hồ) | `js/app.js` | chỉ sửa phần vẽ và các lỗi ghi bên dưới |
| Hình riêng từng môn | `js/subject-scene.js` + `js/practice.js` | canvas 2D, tối đa 30 khung/giây |
| Kho đề | `renderLobbyExamList` trong `js/app.js` | lọc và tìm trên đề có thật |
| Phòng thi trực tiếp | `js/proctor.js` | chỉ đổi chỗ đặt thông báo |

## Luồng giữ nguyên
Bốc đề → phiếu dự thi → tô mã đề → `checkAndRenderExamPaper` so mã → mở đề → trả lời trên giấy hoặc phiếu
(cùng `state.answers`) → `submitExam` → chấm → `showResultModal`.

## Lỗi có sẵn, sửa trong đợt này
1. Tạm dừng: đồng hồ vẫn trôi theo giờ máy, bấm tiếp tục là mất đúng khoảng đã dừng.
2. Hết giờ: hộp `alert` chặn việc thu bài cho tới khi học sinh bấm OK.
3. Trên máy tính, băng nhắc mã đề luôn ghi "1001", kể cả khi được phát mã khác.
4. Phiếu ghi cứng "PHẦN II (4 CÂU), 4.0 điểm" và "+0.5đ" cho mọi đề.
5. Khách bấm "Xem lời giải": trang đăng nhập mở phía sau bảng kết quả, không thấy gì.
6. Thoát phòng có giám thị: báo "đã thoát" cho giám thị dù học sinh bấm Hủy ở câu hỏi thứ hai.
7. Sau khi nộp, câu tự luận bị tô đỏ như câu sai dù chưa ai chấm.
8. Thông báo đè lên tiêu đề phiếu và thanh nút.
9. In đề chỉ ra được câu 1, kèm nền tối và thanh nút.
10. Kho Ngữ Văn: chữ sáng trên thẻ trắng, gần như không đọc được.

## Thứ tự
Nền chung → sảnh → phòng thi → nộp bài và kết quả → khu còn lại → kiểm tra. Kiểm tra sau mỗi chặng.
Điểm quay lại: `fa37442`.

## Kết quả kiểm tra (29/12/2026, trên máy, chưa phát hành)
- Hồi quy phòng thi bằng chuột và phím thật: 1440 px 31/31, 16/16, sảnh 8/8; 390 px 31/31, 16/16.
- Phòng có giám thị (3 đến 4 trình duyệt nối nhau): 15/15. Lịch sử: 31/31 và 7/7.
- So điểm bản cũ và bản mới, cùng bộ đáp án: 11 đề (Toán, Lí, Hóa, Sinh, Anh) trùng khớp mọi phần điểm.
- Chọn một đáp án, đề 59 câu: máy tính 37 → 23 ms; điện thoại chậm (giảm CPU 4 lần) 85 → 100 ms.
- Chưa thử: điện thoại thật, trình duyệt Safari và Firefox, tài khoản thật.
