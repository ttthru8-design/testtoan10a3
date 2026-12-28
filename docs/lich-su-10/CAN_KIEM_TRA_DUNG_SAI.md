# Cần thầy cô kiểm tra: mục Luyện Đúng/Sai Lịch sử 10 (cuối HK1)

Tệp này liệt kê các điểm cần giáo viên dò lại trong ngân hàng **56 câu Đúng/Sai** (`data/history10_ds.js`), tách biệt hoàn toàn khỏi 10 đề thi thử (`data/history10.js`).

> Đối chiếu đề cương: Đã kiểm tra toàn bộ 11 trang file `Lịch Sử 10.pdf` (tr. 52–62 / 82–92). **Cả 13/13 câu Đúng/Sai đề cương đều có mặt đầy đủ** trong `de-cuong.js`, `data/history10.js` và `data/history10_ds.js` (CĐ1: 0, CĐ2: 0, CĐ3: 2, CĐ4A: 4, CĐ4B: 2, CĐ5: 3, CĐ6: 2).

## 1. Thống kê câu cũ và câu mới theo chủ đề

| Chủ đề | Đề cương (cũ) | Bổ sung (cũ `DSM-*`) | Bổ sung (mới `DSB*`) | Mở rộng (mới) | Tổng | Tối thiểu yêu cầu |
|---|---:|---:|---:|---:|---:|---:|
| CĐ1. Lịch sử và Sử học | 0 | 1 | 7 | 0 | **8** | 8 |
| CĐ2. Vai trò của Sử học | 0 | 1 | 7 | 0 | **8** | 8 |
| CĐ3. Văn minh cổ – trung đại | 2 | 1 | 4 | 3 | **10** | 10 |
| CĐ4. Các cuộc cách mạng công nghiệp | 6 | 3 | 3 | 0 | **12** | 10 |
| CĐ5. Văn minh Đông Nam Á | 3 | 2 | 5 | 0 | **10** | 10 |
| CĐ6. Văn Lang – Âu Lạc | 2 | 2 | 4 | 0 | **8** | 8 |
| **Tổng cộng** | **13** | **10** | **30** | **3** | **56** | **54** |

- Toàn bộ 23 câu cũ (13 đề cương + 10 `DSM-*`) được **giữ nguyên** tư liệu, nguồn, 4 ý a–d, đáp án và lời giải gốc; chỉ bổ sung thêm `từ khoá gài bẫy / cần nhớ` và `câu sửa lại cho đúng` trong `tools/lich-su/ds-enrich.js`.
- Toàn bộ 33 câu mới (`DSB*` trong `tools/lich-su/ds-bo-sung.js`) đều ghi rõ nguồn **`Tư liệu biên soạn`**, không bịa trích dẫn sách báo.
- 3 câu gắn nhãn **`Mở rộng`** ở CĐ3 là: `DSB3-05` (Trung Hoa), `DSB3-06` (Hy Lạp), `DSB3-07` (La Mã).

## 2. Điểm còn khác nhau hoặc có tranh luận giữa các bộ sách

### A. Điểm kế thừa từ 13 câu đề cương cũ (xem thêm `CAN_KIEM_TRA.md`)
1. **`DS4A-1` ý b**: Tư liệu Cánh Diều ghi *"máy hơi nước... dùng máy móc thay thế sức lao động của con người"*. Web giữ **Đúng** theo bảng tham khảo, nhưng do SGK KNTT trình bày máy kéo sợi Gien-ni (1764) trước máy hơi nước (1784) nên chữ *"lần đầu tiên"* vẫn có thể bị chấm khác. **Nên nhờ thầy cô chốt.**
2. **`DS4B-2` ý d**: *"mở ra kỷ nguyên chinh phục vũ trụ"* — bảng tham khảo cũ ghi `S (?)`, nhưng web giữ **Đúng** theo SBT KNTT (câu 3, tr. 44 xếp vệ tinh nhân tạo vào thành tựu CMCN lần thứ ba). **Nên nhờ thầy cô xác nhận.**
3. **`DS5-3` ý c**: *"lễ hội té nước... ở nhiều thời điểm khác nhau"* — bảng tham khảo cũ ghi `Đ`, nhưng web giữ **Sai** vì bản đầy đủ của chính tư liệu (Chân trời sáng tạo) ghi *"được tổ chức cùng một mốc thời gian"*. **Nên nhờ thầy cô xác nhận.**
4. **`DS4A-2` ý c**: Mốc các nước khởi đầu CMCN lần thứ hai (Anh, Mỹ, Đức — SBT KNTT còn nhắc Pháp, Nhật Bản).
5. **`DS4A-4` ý d**: Chữ *"hoàn thiện phát minh"* vs *"phát minh"* bóng đèn sợi đốt của Edison (cùng Joseph Swan).
6. **Lỗi in bản đề cương gốc** (web giữ nguyên bản in): `DS6-2` ý d (`"uống nước nhó nguồn"`, mở ngoặc kép hai lần), `DS3-1` và `DS3-2` cùng ghi tr. 81, `DS5-1` thiếu tên bộ sách/trang, `DS5-2` ý c ghi `"các đoàn thám hiểm/giáo sĩ phương Tây"`.
7. **2 tư liệu CĐ4B bị lược chưa phục hồi** (`DS4B-1`, `DS4B-2`): xem `PHUC_HOI.md`, nếu thầy cô có SGK Cánh Diều tr. 38 có thể bổ sung vào `full` của `de-cuong.js`.

### B. Điểm cần lưu ý ở câu mới biên soạn & câu bổ sung cũ
1. **Mốc thời gian CMCN lần thứ ba (`DSB4-03`, `DS4B-2`)**: SGK **KNTT** ghi khái quát *"nửa sau thế kỷ XX"*, trong khi **Cánh Diều** (và đề cương gốc) ghi *"khoảng những năm 40 của thế kỷ XX"*. `DSB4-03` dùng cách ghi *"nửa sau thế kỷ XX"* trong tư liệu và ghi chú rõ cả hai cách ở phần mẹo nhớ để tránh gây nhầm lẫn cho học sinh.
2. **Cách phân nhóm tín ngưỡng bản địa Đông Nam Á (`DSB5-03`)**: SGK **KNTT** chia 3 nhóm (*sùng bái tự nhiên, phồn thực, thờ cúng người đã mất*); đề cương chia (*thờ thần tự nhiên, thờ thần động vật, thờ cúng tổ tiên*). Ở `DSB5-03`, câu hỏi tập trung vào nguồn gốc lúa nước, tính có trước và sự dung hợp, tránh hỏi tranh cãi phân nhóm cụ thể (ví dụ không ép xếp *"thần Lúa"* vào nhóm nào). Thầy cô nên xem lại xem trường chốt cách phân nhóm theo bộ nào.
3. **Niên đại thành lập Âu Lạc (`DSB6-02`)**: Một số tài liệu ghi năm 208 TCN (cuối thế kỷ III TCN, cũng là mốc phổ biến trong SGK mới CT 2018), một số tài liệu cũ ghi 258 TCN. Câu `DSB6-02` dùng *"cuối thế kỷ III TCN"* theo mạch SGK CT 2018. Thầy cô nên xác nhận theo bản SGK trường đang dùng.
4. **Đền Ăng-co Vát (`DSB5-05`)**: Tư liệu ghi rõ Ăng-co Vát xây dựng nửa đầu thế kỷ XII *"ban đầu thờ thần Vi-snu của Hin-đu giáo (sau mang thêm yếu tố Phật giáo)"* vì một số câu trắc nghiệm sơ lược chỉ gọi là công trình Hin-đu giáo. Nên nhờ thầy cô kiểm tra xem học sinh có cần chốt nhãn *"ban đầu Hin-đu giáo"* như câu đã viết hay không.
5. **Di sản văn hóa — Luật Di sản (`DSM-02`)**: Câu bổ sung cũ `DSM-02` trích Điều 1 Luật Di sản văn hóa năm 2001 (nay đã có Luật Di sản văn hóa sửa đổi mới). Nội dung hai loại hình vật thể/phi vật thể và trách nhiệm cộng đồng vẫn phù hợp kiến thức lớp 10, nhưng thầy cô có thể cân nhắc cập nhật trích dẫn nếu muốn.
6. **Phân loại sử liệu (`DSB1-05`, `DSB1-06`)**: Một số bộ sách gọi nhóm tư liệu ảnh/phim/ghi âm là *"sử liệu hình ảnh và âm thanh"* hoặc xếp chung trong *"tư liệu nghe nhìn"*, đồng thời dùng thuật ngữ *"sử liệu sơ cấp/thứ cấp"* (một số tài liệu gọi *"gốc/gián tiếp"*). Web ghi kèm chú thích trong ngoặc để học sinh đọc hiểu dù học bộ sách nào.
7. **Mốc `1784` của máy hơi nước Giêm Oát (`DSB4-01`)**: Máy hơi nước được Giêm Oát đăng ký bằng sáng chế cải tiến qua nhiều mốc (1769, 1775, 1781, **1784**). CT 2018 Việt Nam phổ biến mốc **1784** (máy hơi nước dùng cho sản xuất công nghiệp); nhờ thầy cô dò lại với bản in của lớp.
8. **3 câu `Mở rộng` CĐ3 (`DSB3-05`, `DSB3-06`, `DSB3-07`)**: Phạm vi đề cương của trường chỉ nhấn mạnh Ai Cập & Ấn Độ trong CĐ3, nên Trung Hoa, Hy Lạp, La Mã đã được gắn nhãn **`Mở rộng`** và cho phép học sinh bật/tắt bằng bộ lọc. Thầy cô nên xem lại mức độ chi tiết (ví dụ lịch Giu-li-an năm 46 TCN, *Tứ đại phát minh*, hạn chế dân chủ A-ten) xem có phù hợp yêu cầu đề kiểm tra của trường không.

## 3. Việc nên dò thêm trước khi giao học sinh làm rộng rãi
- Duyệt nhanh **từ khoá gài bẫy (`kw`)** và **câu sửa lại (`fix`)** của 23 câu cũ trong `tools/lich-su/ds-enrich.js` và 33 câu mới trong `tools/lich-su/ds-bo-sung.js`.
- Khi chỉnh sửa bất kỳ nội dung câu nào:
  ```bash
  node tools/lich-su/build-ds.node.js
  node tools/lich-su/kiem-tra-ds.node.js
  node tools/lich-su/kiem-tra.node.js
  ```
- Sau khi sửa `tools/lich-su/build-ds.node.js` xuất lại `data/history10_ds.js`, nhớ tăng số `?v=` của `data/history10_ds.js` trong `lich-su.html` để trình duyệt không dùng bản cũ.
