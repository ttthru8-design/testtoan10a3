# Cần thầy cô kiểm tra: đáp án Lịch sử 10

Đề cương không in đáp án. Đáp án trên web được giải theo kiến thức SGK Lịch sử 10 (CT 2018), rồi đối chiếu với bảng tham khảo. Người soạn **không có bản SGK giấy để tra từng trang**, chỉ đối chiếu với các trang web ghi trong tệp này và `PHUC_HOI.md`.

Kết quả đối chiếu: 67/67 câu trắc nghiệm khớp bảng tham khảo. Đúng/Sai khớp 50/52 ý.

Muốn đổi đáp án: sửa `tools/lich-su/de-cuong.js`, chạy `node tools/lich-su/rap-de.node.js`, rồi `node tools/lich-su/kiem-tra.node.js`. Bộ đề giữ nguyên, chỉ đáp án thay đổi.

## 1. Hai ý web chọn KHÁC bảng tham khảo (cần chốt trước)

| Câu | Bảng tham khảo | Web đang dùng | Lí do |
|---|---|---|---|
| CĐ4B, câu 2, ý d: "Cách mạng công nghiệp lần thứ ba đã mở ra kỷ nguyên chinh phục vũ trụ" | S (?) | **Đúng** | Tài liệu tóm tắt bài 9 (bộ Cánh Diều) liệt kê "chinh phục vũ trụ" trong thành tựu thời hiện đại. Các mốc 1957, 1961, 1969 đều thuộc giai đoạn của lần thứ ba. Chưa đối chiếu được với SGK giấy. |
| CĐ5, câu 3, ý c: "Lễ hội té nước … được tổ chức ở nhiều thời điểm khác nhau" | Đ | **Sai** | Bản đầy đủ của tư liệu (phần đề cương đã lược) ghi lễ hội "được tổ chức cùng một mốc thời gian". VietJack và Toploigiai cũng chấm ý này sai. |

## 2. Câu có hai đáp án đều có lý

- **CĐ3, câu 8** (yếu tố thúc đẩy toán học Ai Cập): bảng tham khảo ghi C (?). Phương án B "nhu cầu tính toán trong xây dựng" cũng có cơ sở. **Web đang tính đúng cả B và C.** Khi chốt một đáp án, sửa hoặc xóa `alt` của câu `DC3-08`.

## 3. Các chỗ có dấu (?) mà web theo bảng tham khảo

| Câu | Web dùng | Điều cần xem lại |
|---|---|---|
| CĐ4A câu 1, ý a | S | Đoạn trích chủ yếu nói về sản xuất, chưa "toàn diện". Có trang chọn Đúng. |
| CĐ4A câu 1, ý b | Đ | Toploigiai chọn Sai (máy kéo sợi, máy dệt có trước máy hơi nước). Lazi chọn Đúng. |
| CĐ4A câu 2, ý c | Đ | Cách nói Anh, Mỹ, Đức cùng "khởi đầu" lần thứ hai tùy bộ sách. |
| CĐ4A câu 4, ý d | Đ | Tư liệu ghi Ê-đi-xơn "hoàn thiện phát minh", ý hỏi ghi "phát minh". |
| CĐ5 câu 2, ý d | Đ | Người Bồ Đào Nha chiếm Ma-lắc-ca từ 1511, nhưng tư liệu coi thánh lễ 1521 ở Phi-líp-pin là đầu tiên ở Đông Nam Á. |

## 4. Câu trắc nghiệm có thể bị hỏi lại

- **CĐ5 câu 11**: thờ thần Lúa. Chọn C (thần tự nhiên) theo gợi ý tự luận của chính đề cương. Một số tài liệu xếp vào tín ngưỡng phồn thực.
- **CĐ5 câu 13**: chọn D. Phương án A cũng có ý đúng.

## 5. Chỗ nghi in sai trong đề cương (web giữ nguyên bản in)

- CĐ2 câu 5, B: "từ **thế thế** này sang thế hệ khác" (có lẽ "thế hệ này").
- CĐ6 câu 6, A: "(đồng, sắt, **tin**)" (có lẽ "thiếc").
- CĐ6 Đúng/Sai câu 2, ý d: "uống nước **nhó** nguồn" (có lẽ "nhớ nguồn"). Tư liệu câu này mở hai lần dấu ngoặc kép.
- CĐ3 Đúng/Sai câu 1 và câu 2 cùng ghi nguồn trang 81.
- CĐ5 Đúng/Sai câu 1: nguồn "SGK Lịch sử 10 - Tầm quan trọng của di tích Pagan" thiếu tên bộ sách và số trang.
- CĐ5 Đúng/Sai câu 2, ý c: bản in ghi "các đoàn thám hiểm/giáo sĩ phương Tây", nguồn web ghi "các giáo sĩ người Tây Ban Nha".
- CĐ4A Đúng/Sai câu 4: bản in ghi "Joseph Swan", nguồn web ghi "Giô-dép Goan".

## 6. Phần do web tự đặt, thầy cô nên duyệt

- Thang điểm 6 câu tự luận đề cương (đề cương chỉ có gợi ý, không chia điểm).
- 40 câu bổ sung trong `tools/lich-su/cau-moi.js`: 36 câu tự soạn (`moi`) và 4 câu trắc nghiệm `tham_khao` lấy nguyên văn từ i-quiz. Đáp án 4 câu này do người soạn tự giải.
- Tư liệu có ghi tên sách trong câu mới được chép qua trang web trung gian, chưa đối chiếu sách giấy. Luật Di sản văn hóa năm 2001 dùng làm tư liệu nay đã được thay bằng luật mới.
