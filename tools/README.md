# Công cụ dựng lại (chỉ cần khi sửa giao diện)

Web không còn chạy Tailwind trong trình duyệt. Nếu thêm **class Tailwind mới** vào HTML/JS, dựng lại CSS (cần Node.js), chạy tại thư mục gốc:

    npx tailwindcss@3.4.17 -c tools/tailwind/index.config.js -i tools/tailwind/input.css -o css/tw-index.css --minify
    npx tailwindcss@3.4.17 -c tools/tailwind/learn.config.js -i tools/tailwind/input.css -o css/tw-learn.css --minify

Sau đó tăng số `?v=` của `css/tw-index.css` trong `luyen-tap.html` (và `css/tw-learn.css` trong `hoc-tap.html`).

Sửa nội dung đề, chữ, dữ liệu hoặc CSS thường thì không cần bước này.
Biểu tượng lucide mới: không bắt buộc dựng lại, web tự nạp bản đầy đủ khi gặp biểu tượng lạ.

# Kiểm số liệu môn học

    node tools/check-counts.node.js

Đếm số đề, mô phỏng, kỹ thuật từ dữ liệu thật rồi so với số ghi trong `js/cosmos-data.js`; lệch thì báo và thoát mã 1. Chạy mỗi khi thêm đề hoặc mô phỏng.

# Gói nội dung

    node tools/content/pack.mjs content/packs/<mã-gói>   # kiểm và đóng gói
    node tools/content/test.mjs                          # thử chính máy kiểm

Thư mục `content/` chứa đáp án chưa duyệt nên bị git bỏ qua, không lên web.
