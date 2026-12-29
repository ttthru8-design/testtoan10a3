# Hành trình vào vũ trụ Heliora: kế hoạch ngắn

## Hiện trạng (đo ngày 29/12/2026)
- HTML/CSS/JS thuần, không framework, không bước build. Cloudflare Pages phục vụ nhánh `main`.
- Trang chủ: `index.html`, `css/home.css`, `js/home.js`, `js/orrery.js` (canvas 2D + 7 thẻ `<a>`), `js/cosmos-data.js` (dữ liệu môn).
- Khung điều hướng `js/shell.js`, chế độ nhẹ `js/lite.js`, song ngữ `js/i18n.js`, giao diện mùa `js/season.js` (gắn vào `#hero`).
- Trang môn: `mon-hoc.html` + `js/subject.js` (three.js 0.170 chỉ nạp khi máy khoẻ).
- Phòng luyện đề, OMR, đồng hồ, Supabase: `luyen-tap.html` + `js/app.js`, `cloud-auth.js`, `proctor.js`. **Không sửa.**

## Khoảnh khắc cuộn (một câu)
Cuộn trang đưa máy quay đi qua một **vòng kinh tuyến**, dụng cụ thiên văn gồm hai trụ đá đỡ một vòng chia độ (đúng hình chữ H của logo),
để hệ hành tinh bên trong mở ra rồi bảy hành tinh xếp thành bảng chọn môn.

## Nền kỹ thuật
Mẫu gần nhất: sân khấu nhiều lớp: lớp ảnh cắt từ cùng một thế giới, mỗi lớp một độ sâu, cuộn điều khiển trực tiếp.
Chuyển sang mã thuần của Heliora, không thêm thư viện, không thay cách cuộn của trình duyệt.

| Tiến trình | Nhịp |
|---|---|
| 0,00–0,16 | Mở đầu: cổng ở xa, tiêu đề và hai nút. Chữ rời đi trước khi máy quay tới |
| 0,04–0,70 | Máy quay tiến theo trục cổng; mỗi lớp phóng theo phối cảnh thật `z/(z−cam)` |
| 0,26–0,48 | Một dòng dẫn, đọc được khi cổng chiếm khung |
| 0,40–0,56 | Đi qua lần lượt hai trụ, vòng chia độ, hai vòng trong |
| 0,52–0,74 | Hệ hành tinh mở ra, quỹ đạo Kepler vẫn chạy |
| 0,76–0,94 | Bảy hành tinh rời quỹ đạo, xếp lên cung chia độ, thành bảng chọn môn |
| 0,94–1,00 | Giữ yên để đọc và bấm |

## Hệ hình ảnh
- Nền mực `#070b1a`, một màu nhấn hổ phách (mặt trời và hành động chính). Màu môn chỉ nằm trên hành tinh và chi tiết nhỏ.
- Ảnh dựng bằng thuật toán của dự án (`tools/hanh-trinh/`), không lấy ảnh ngoài, không có vấn đề bản quyền.
- Mỗi môn một hành tinh riêng, và một cách trình bày riêng cho phần "Nên đi theo thứ tự này" ở trang môn.

## Lối thoát
- Giảm chuyển động, màn hình thấp, hoặc không có JS: cảnh mở đầu đứng yên, bảng môn nằm trong dòng chảy bình thường.
- Chế độ nhẹ: đường cuộn ngắn hơn, ảnh nhỏ hơn, canvas độ phân giải thấp.
- Bàn phím: chuyển tiêu điểm vào một môn thì trang tự tới bảng chọn môn. Có nút nhảy thẳng tới bảng môn ngay màn hình đầu.
- Intro cũ và nút "Xem lại intro" giữ nguyên, dùng chung máy quay.
