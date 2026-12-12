# Công cụ dựng lại (chỉ cần khi sửa giao diện)

Web không còn chạy Tailwind trong trình duyệt. Nếu thêm **class Tailwind mới** vào HTML/JS, dựng lại CSS (cần Node.js), chạy tại thư mục gốc:

    npx tailwindcss@3.4.17 -c tools/tailwind/index.config.js -i tools/tailwind/input.css -o css/tw-index.css --minify
    npx tailwindcss@3.4.17 -c tools/tailwind/learn.config.js -i tools/tailwind/input.css -o css/tw-learn.css --minify

Sau đó tăng số `?v=` của `css/tw-index.css` trong `luyen-tap.html` (và `css/tw-learn.css` trong `hoc-tap.html`).

Sửa nội dung đề, chữ, dữ liệu hoặc CSS thường thì không cần bước này.
Biểu tượng lucide mới: không bắt buộc dựng lại, web tự nạp bản đầy đủ khi gặp biểu tượng lạ.
