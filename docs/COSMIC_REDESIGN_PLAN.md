# HELIORA — Kế hoạch tái thiết kế (prompt kỹ thuật tự viết)

Nhánh làm việc: `cosmic-redesign`, tách từ `main` (`1b25daf`). Không push, không deploy, không đổi cấu hình Cloudflare/Supabase.

## 1. Audit trên mã nguồn thật

| Hạng mục | Thực tế |
|---|---|
| Framework | Không có. HTML/CSS/JS tĩnh, không `package.json`, không bước build. |
| Cloudflare | Pages, build command để trống, output = gốc repo (`index.html` ở gốc). Lỗi "Could not detect a directory containing static files" là của lệnh `wrangler deploy` (Workers) hoặc của repo chỉ chứa ZIP. Repo hiện không còn ZIP. |
| Đề thi | Toán, Lý, Anh, Văn. 1.199 câu có ID 6 số. Hóa/Sinh/Sử chưa có đề. |
| Mô phỏng | 26 mô phỏng riêng (SimKit: tham số, số đo, đồ thị khi phù hợp, công thức, thí nghiệm hướng dẫn, thử thách, Reset/Pause) + 7 lab Vật Lí trong `hoc-tap.html`. |
| Dark Arts | 64 kỹ thuật: 40 Toán, 13 Hóa, 11 Sinh. Không có Vật Lí. Đã vượt chỉ tiêu 35/12/10. |
| Song ngữ | Dashboard tự đếm: 62,8 % chuỗi có tiếng Anh. Thiếu nhiều nhất: Admin/Giáo viên, nội dung đề. |

### Điểm yếu → nguyên nhân → cách sửa

| # | Điểm yếu | Nguyên nhân | Cách sửa |
|---|---|---|---|
| 1 | Trang chủ là phòng thi | `index.html` gánh cả giới thiệu, sảnh, phòng thi, giám thị (2.483 dòng, ~1,4 MB) | Tách: `index.html` mới rất nhẹ; phòng thi nguyên vẹn chuyển sang `luyen-tap.html` |
| 2 | Người mới không biết bắt đầu | Không có lời giới thiệu, mở ra là biểu mẫu họ tên + OMR | Hero một câu, 3 hướng, gợi ý 3 bước |
| 3 | Menu mỗi trang một kiểu | 4 bộ header khác nhau, danh sách link lệch nhau | Một nguồn điều hướng duy nhất `js/shell.js`, 5 nhóm |
| 4 | Dark Arts, SAT, Toán song ngữ, Từ vựng khó tìm | Lối vào nằm cuối cột phụ, dưới nhiều thẻ khác | Có mặt trong nhóm Explore / Learn |
| 5 | Nút trùng lặp | Casio/Vẽ hình/MathNote xuất hiện ở menu, ở bento, ở nút nổi | Giữ chức năng, gom lối vào ở nhóm Công cụ |
| 6 | Giao diện 3 phong cách | cam–ngà (trang con), tím–xanh (phòng thi), xanh đậm (thư viện) | Một bộ token Heliora áp lên cả ba |
| 7 | Chuyển trang giật trắng | Điều hướng cứng | View Transitions liên trang (trình duyệt hỗ trợ), prefetch khi rê chuột |
| 8 | Các môn chỉ khác màu tab | Cảnh 3D riêng từng môn đã có nhưng bị giấu trong sảnh thi | Trang môn học riêng dùng lại các cảnh đó |
| 9 | Tiến độ rải rác 6 nơi | Mỗi module một khoá localStorage | Trang `khong-gian.html` chỉ ĐỌC và tổng hợp |
| 10 | Nội dung quảng bá | "Sắp có" lẫn với tính năng thật; số liệu gõ tay | Trạng thái lấy từ registry; số đếm kiểm tra bằng script |

## 2. Thương hiệu

Đã cân nhắc: **Heliora**, Perihelia, Almagest, Astrolis, Novarium. Tra web sơ bộ (không phải tra cứu nhãn hiệu pháp lý): "Astrolis" đã được dùng cho công cụ điều hướng thiên văn → loại. "Almagest" khó đọc, "Perihelia" dài, "Novarium" gần nhiều tên có sẵn.

**Chọn Heliora** — từ *helios*, mặt trời ở tâm hệ: học sinh ở tâm, các môn quay quanh. Ba âm, đọc được cả tiếng Việt lẫn Anh, không gắn với lớp 10 nên mở rộng được xuống lớp 8–9.
Tagline: *Một vũ trụ để học, luyện và khám phá.* / *One universe to learn, practise and explore.*
Logo: hai trụ chữ H, thanh ngang là cung quỹ đạo, mặt trời hổ phách ở giao điểm.

Token: Deep Space `#070b1a`, Starlight `#edf0fa`, Indigo `#7c8cff`, Teal `#4fd1c5`, Cyan `#7cc7ff`, Amber `#f2b866`. Hổ phách chỉ dành cho hành động chính và mặt trời. Tiêu đề Newsreader, nội dung Be Vietnam Pro, số liệu JetBrains Mono.

## 3. Sitemap mới (5 nhóm)

- **Khám phá**: Các môn học · Vũ trụ mô phỏng · Dark Arts · Từ vựng STEM
- **Học**: Vật Lí 10 · Toán song ngữ · SAT Math · Cosmic Academy (Coming soon)
- **Luyện tập**: Phòng luyện đề · Vào phòng thi · Thư viện lời giải · Luyện nhanh 10 câu · Sổ câu sai · Đấu trường
- **Công cụ**: Casio · MathNote · Vẽ hình · Sổ công thức
- **Của tôi**: Tiến độ · Lịch sử · Lớp của em · Tài khoản · Cài đặt · (Giáo viên: quản lý lớp, tạo phòng; Admin: quản trị) · Độ phủ song ngữ

Công cụ và không gian giáo viên mở qua `luyen-tap.html#go=…`, tức là bấm đúng nút cũ, nên **mọi cổng quyền cũ vẫn chạy**. Không mở thẳng file công cụ để lách quyền.

## 4. Ràng buộc không được phá

- ID trong DOM mà JS dùng, khoá localStorage, tên biến toàn cục: giữ nguyên.
- Link cũ `/?room=`, `/?joinClass=`, link xác nhận/đặt lại mật khẩu Supabase: trang chủ mới chuyển tiếp sang `luyen-tap.html` kèm nguyên query và hash.
- OMR, chấm điểm, đếm giờ, chống gian lận, Alt+C/G/N, RLS, Auth: không sửa.
- Thanh điều hướng biến mất hoàn toàn khi vào phòng thi hoặc bảng giám thị.

## 5. Motion system

| Token | Giá trị | Dùng cho |
|---|---|---|
| `--t1` | 140 ms | hover, nhấn |
| `--t2` | 260 ms | tab, menu, sheet |
| `--t3` | 520 ms | hiện nội dung |
| `--ease` | `cubic-bezier(.22,.8,.24,1)` | vào |
| `--ease-in` | `cubic-bezier(.5,0,.8,.4)` | ra |

Chỉ chuyển động `transform` và `opacity`. Không smooth-scroll giả. Một vòng `requestAnimationFrame` mỗi cảnh, dừng khi khuất màn hình, ẩn tab, chế độ nhẹ hoặc `prefers-reduced-motion`.
Intro: chính canvas của hero diễn intro rồi camera lùi về vị trí hero, không có lớp phủ để gỡ → không đứt đoạn. ≤ 3 giây, Skip, một lần mỗi phiên, không chạy ở máy yếu.

## 6. Tự phản biện

1. *Tách `index.html` có làm gãy link cũ?* → Có nguy cơ; xử lý bằng chuyển tiếp đồng bộ trong `<head>` và test từng dạng link.
2. *Supabase chỉ cho phép redirect về gốc?* → Không biết cấu hình. Nếu Supabase trả về gốc thì trang chủ chuyển tiếp hash; nếu trả về `/luyen-tap` thì vào thẳng. Cả hai đều chạy.
3. *Viết lại CSS phòng thi?* → Không. Chỉ đổi token và phần khung. Rủi ro cao, lợi ích thấp.
4. *Hero 3D WebGL?* → Không. Orrery là canvas tĩnh + 7 phần tử DOM di chuyển bằng transform: rẻ hơn nhiều, bấm được, đọc được bằng trình đọc màn hình.
5. *Thêm mô phỏng và kỹ thuật mới?* → Đã đủ chỉ tiêu. Ưu tiên lọc theo độ khó/chủ đề và khả năng tìm thấy.
6. *Song ngữ 100 %?* → Không khả thi trung thực trong một đợt: 1.199 câu cần người dịch và duyệt. Mọi trang mới phải đủ VI/EN; phần còn lại dashboard hiển thị đúng số thiếu.
7. *Trùng ý tưởng với Quỹ Đạo?* → Tránh sidebar rộng có chữ, thẻ 3D pastel, quả cầu armillary, màu tím–vàng. Heliora dùng thanh ray hẹp có ngăn mở, danh sách kiểu biên tập, hệ hành tinh bấm được.

## 7. Checkpoint

1. Plan · 2. Tách trang + khung chung · 3. Trang chủ + intro + onboarding · 4. Môn học, mô phỏng, Dark Arts, không gian cá nhân · 5. Cosmic Academy · 6. QA. Mỗi chặng một commit trên nhánh local.

## 8. Kết quả kiểm thử (chạy trên máy, Chrome headless, 2026-12-12)

| Kiểm tra | Kết quả |
|---|---|
| 474 thao tác ngẫu nhiên trên 6 đề (1001, 2001, 3001, 1013, 2005, 1005), so với v19 | Đáp án, phiếu OMR, HTML câu hỏi (bỏ tên thương hiệu) và điểm giống hệt |
| Phòng thi giám thị – thí sinh | Giám thị thấy thí sinh, phát đề được |
| Link cũ `?room=`, `?joinClass=`, đặt lại mật khẩu | Chuyển đúng sang `luyen-tap.html` |
| 18 lối `#go=`, 18 tổ hợp gợi ý, 108 liên kết | Không có đích chết |
| 13 trang × 1366 và 390 px; trang chủ và môn học ở 820 px | Không tràn ngang, không lỗi JS |
| Giảm chuyển động, chế độ nhẹ | Không intro, không nội dung bị ẩn |
| Trang chủ, CPU thường | FCP 0,8 s · LCP 3,0 s (gồm intro) · CLS 0 · INP 112 ms · 60 FPS |
| Trang chủ, CPU chậm 6× | FCP 1,9 s · tiêu đề 2,5 s khi không intro · cuộn 52 FPS |

Chưa kiểm: đăng nhập thật (học sinh, giáo viên, admin), đồng bộ Supabase, iPhone/Safari, Firefox.
Công cụ: `node tools/build-index.node.js` (chỉ mục kỹ thuật + đối chiếu số liệu), `node tools/bump.node.js <mốc>` (tăng `?v=`).
