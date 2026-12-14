# HELIORA – Kiểm tra hiện trạng (Giai đoạn 0)

Ngày 14/12/2026 · bản được kiểm tra: `9bd355b` (đang chạy ở https://testtoan10a3.pages.dev) · chỉ đọc, không sửa code của web.

Cách kiểm tra: đọc mã nguồn, chạy web trên máy bằng Chrome không giao diện ở bề ngang 1366 và 360 px, chạy riêng bộ tính bằng Node. Supabase và ntfy bị chặn khi thử, nên không có dữ liệu thật nào bị đụng tới.

## Tóm tắt

1. Máy tính **tính đúng**; lỗi nằm ở phần **hiển thị**. Số mũ nằm trong căn, phân số hoặc trị tuyệt đối bị tụt xuống: `√(x²+1)` hiện thành `√(x2+1)`. Đã tái hiện và chứng minh nguyên nhân (mục 4).
2. MathNote có lúc mất chữ trong công thức, chỉ còn dấu căn và gạch phân số. Nguyên nhân là font toán chưa tải xong. Cũng đã tái hiện được.
3. Không có thành phần nào tên là "popup MathNote". Có bốn thứ có thể là nó, cần bạn chọn (câu hỏi 3).
4. Xóa Vẽ hình phải sửa ở nhiều nơi hơn phần nhìn thấy: còn các liên kết ẩn trong máy tính Casio, trong mã QR, trong bảng quản trị và trong mã nhúng.
5. Từ hôm nay đến 20/12 còn 6 ngày. Giai đoạn 1 làm kịp nếu bộ câu hỏi được duyệt khoảng ngày 17–18/12.

## 1. Cấu trúc, công nghệ, build và deploy

- Web tĩnh: HTML, CSS, JavaScript thuần. Không framework, không `package.json`, không bước build, không có test tự động hay CI trong repo.
- 14 tệp ở gốc (13 trang HTML và `_headers`), cùng các thư mục `js/`, `css/`, `data/`, `learn/`, `maytinh580/`, `images/`, `tools/`, `docs/`. Tổng khoảng 18 MB.
- Tailwind được dựng sẵn thành `css/tw-index.css` và `css/tw-learn.css`. Chỉ khi thêm class mới mới phải dựng lại (xem `tools/README.md`).
- Đổi tệp js/css thì phải tăng số `?v=`; có sẵn `node tools/bump.node.js <commit-gốc>`.
- Deploy: Cloudflare Pages lấy thẳng thư mục gốc của nhánh `main` trên GitHub. **Đẩy lên `main` là lên production ngay.** Chưa kiểm tra được cấu hình Cloudflare có bật preview cho nhánh khác hay không.
- Thư viện ngoài: KaTeX 0.16.8, supabase-js 2.120.0, canvas-confetti 1.6.0 (jsDelivr, đã ghim phiên bản); font từ Google Fonts và Fontshare; PeerJS để trong repo. MathNote mang bản KaTeX riêng 0.16.47.
- Backend: Supabase (đăng nhập, hồ sơ, lớp học, quản trị, lời giải). Phòng thi trực tiếp dùng thêm PeerJS và ntfy.sh. Repo **không có tệp SQL**, nên không đối chiếu được RLS từ đây.

Hai điều cần nhớ khi làm tiếp:

- **Đường dẫn không tồn tại vẫn trả về trang chủ với mã 200**, không phải 404. Vì vậy tìm link chết phải đọc nội dung trang, không thể chỉ nhìn mã trả về.
- **`docs/` và `tools/` nằm trong thư mục được đăng công khai.** Nếu nhánh này được gộp vào `main`, ai cũng mở được tệp bạn đang đọc.

## 2. Chức năng đang hoạt động (checklist hồi quy)

Ký hiệu: ✅ đã chạy thử và đạt · 🔶 có trong code, lần này chưa thử · 🔒 cần tài khoản thật, tôi không đăng nhập nên chưa thử.

**Toàn web**
- ✅ 13 trang và 4 trang trong `maytinh580/` mở được, không lỗi JavaScript, không tràn ngang ở 1366 và 360 px
- 🔶 Thanh điều hướng, đổi ngôn ngữ VI / EN / VI+EN, chế độ nhẹ, nhạc lo-fi, giao diện sáng/tối

**Khám phá và học**
- ✅ (mở trang) Trang chủ, trang môn học, Của tôi, Vật lí 10, 26 mô phỏng, 64 kỹ thuật trong kho công thức, 108 thuật ngữ, Toán song ngữ, SAT Math, Cosmic Academy (sắp ra mắt)
- 🔶 Làm bài, chấm và lưu tiến độ bên trong từng trang trên

**Luyện đề**
- Có 46 đề: Toán 13, Vật lí 12, Anh 15, Văn 6
- ✅ ở bản `9bd355b`, trước đợt kiểm tra này: tô phiếu OMR, đếm giờ, nộp và chấm; điểm trùng bản cũ trên đề 1001, 1013, 2001, 2020, 3001, 3012
- 🔶 Chấm Ngữ văn, giải thích sau khi nộp, đánh dấu câu, lịch sử, theo dõi rời tab khi thi
- 🔒 Luyện nhanh 10 câu, sổ câu sai, sổ công thức
- 🔶 Thư viện lời giải tra bằng mã 6 chữ số

**Công cụ**
- ✅ Casio fx-580VN X / fx-880BTG: khách dùng được, Alt+C mở được
- ✅ Vẽ hình (Alt+G) và MathNote (Alt+N): khách bị hỏi đăng nhập; khi giả lập đã qua cổng đăng nhập thì cửa sổ mở bình thường
- ✅ Đấu trường Toán – Lý mở được

**Tài khoản, lớp học, phòng thi**
- 🔒 Đăng nhập, đăng ký, quên mật khẩu, đồng bộ; lớp học, giao bài, sổ điểm; bảng quản trị, duyệt giáo viên
- 🔒 Phòng thi trực tiếp: tạo phòng, vào phòng bằng mã, giám thị theo dõi

## 3. Mọi tham chiếu tới Vẽ hình và MathNote

### 3.1 Vẽ hình – sẽ xóa ở Giai đoạn 2

| Nơi | Vị trí |
|---|---|
| Trang công cụ | `maytinh580/hinh-hoc.html`, `css/geo.css`, `js/geo-common.js`, `js/geo2d.js`, `js/geo3d.js`, `js/geo-app.js` |
| Nút và cửa sổ | `luyen-tap.html` dòng 102, 291, 473–475, 516–518, 772–774, 1811, 1833–1849 |
| Mở/đóng, Alt+G | `js/casio-exam.js` dòng 69–71 (khi con trỏ ở trong cửa sổ công cụ), 103–109, 136–160, 360–386, 501–524, 559–566, 581–583 |
| Menu và đường dẫn `#go=geo` | `js/shell.js` dòng 46, 133 và danh sách `LOCK` |
| Quản trị | `js/admin-studio.js` dòng 475, 1516, 1555 |
| Hiệu ứng, CSS | `js/motion/motion-nav.js` 128–129; `css/styles.css` 466–473, 578–586; `css/room.css` 58; `css/windows.css` mục 4 |
| Song ngữ | `js/i18n-site-dict.js` dòng 24, 33, 193–194, 233, 379–380, 1402 |
| **Link trong Casio** | `maytinh580/index.html` dòng 19 |
| **Link trong bảng QR của Casio** | `maytinh580/js/app.js` dòng 1522, nút "Vẽ đồ thị 2D" |
| **Mã nhúng cho web khác** | `maytinh580/embed.js` dòng 12, 106–125; `demo-de-thi.html` dòng 19 |
| Khác | `_headers` dòng 15–18; `maytinh580/HUONG-DAN.md` dòng 16, 85, 153–155 |

**Không được xóa nhầm:**
- "Xem lời giải chi tiết + Vẽ hình" trong `js/study-hub.js` (356, 402, 657): đây là link tới thư viện lời giải.
- "Đề → Hình" trong MathNote và `js/mn/mn-geo.js`: bộ hình riêng của MathNote, không dùng chung mã với Vẽ hình.
- `maytinh580/js/math-core.js`: Casio, MathNote và Vẽ hình cùng dùng.
- Chữ `hinh-hoc` trong `mn-export.js` và `mn-symbols.js`: chỉ là tên tệp xuất và tên nhóm ký hiệu.

### 3.2 MathNote

- Trang: `maytinh580/mathnote.html` và `maytinh580/js/mn/*`.
- Lối mở: `luyen-tap.html` dòng 103, 292, 466–467, 512, 768, 1808 và cửa sổ 1852–1868; `js/casio-exam.js` (openNote/toggleNote, Alt+N); `js/shell.js` dòng 45, 133; `js/admin-studio.js` dòng 476, 1517, 1555; link "Nháp" ở `maytinh580/index.html` dòng 20.
- **Đấu trường dùng chung mã với MathNote** (`mn-quest.js`, `mn-quest-gen.js`) và dùng `mathnote.html#quest` làm đường dự phòng (`luyen-tap.html` dòng 41–64). Xóa hay thay trang MathNote mà quên chỗ này thì Đấu trường có thể hỏng.

**"Popup MathNote" có thể là một trong bốn thứ:**
- (a) Trang mẫu "Chào mừng đến MathNote Studio", hiện khi chưa có tài liệu (`mn-app.js`, hàm `demoDoc`)
- (b) Khung gợi ý nổi ở đáy khi chọn công cụ
- (c) Cửa sổ nổi chứa MathNote trong phòng luyện đề
- (d) Màn hình đăng nhập hiện ra khi khách bấm MathNote

## 4. Cách MathNote và Casio hoạt động, nguyên nhân gốc của lỗi hiển thị

### 4.1 Cách hoạt động

- **Casio:** phím bấm → danh sách token → parser → AST → bộ tính. Không dùng `eval`. Nhưng phần vẽ biểu thức **không đọc AST**: `renderTokens` trong `maytinh580/js/app.js` (dòng 943–1075) tự đoán lại cấu trúc từ token rồi dựng HTML/CSS riêng. Đây là hai cách hiểu song song cho cùng một biểu thức.
- **MathNote:** công thức là LaTeX, vẽ bằng KaTeX; hàm số của đồ thị dùng `math-core.js`. Công thức LaTeX và biểu thức tính được là hai thứ tách rời, nên không thể bấm "tính" từ một công thức.

### 4.2 Nguyên nhân 1 – số mũ và chỉ số bị tụt (Casio) – đã chứng minh

- Hiện tượng: `√(x²+1)` → `√(x2+1)`; `|x³|` → `|x3|`; `√(log₂8)` → số 2 ngang dòng; công thức nghiệm có `B²` → `B2`. Ngoài căn thì `x²` vẫn đúng, nên lỗi trông như lúc có lúc không.
- Nguyên nhân: `maytinh580/css/style.css` đặt ruột căn `.rad .ri` và trị tuyệt đối `.absv` là `inline-flex`, căn giữa. Phần tử con của flex **bỏ qua `vertical-align`**, mà số mũ được nâng lên bằng chính thuộc tính đó.
- Với phân số, nguyên nhân khác một chút: quy tắc `.fr .fn > *, .fr .fd > *` ép mọi phần tử con về `vertical-align: middle`, gồm cả số mũ.
- Bằng chứng, đo vị trí tâm số mũ theo chiều cao khung chứa nó (0% là mép trên), sửa CSS tạm ngay trong trang chạy thử:
  - Căn và trị tuyệt đối: bỏ `flex` thì từ 50–52% thành 33–36%, ảnh chụp hiện đúng `√(x²+1)`.
  - Phân số: trả lại `vertical-align` cho số mũ thì từ 46% và 56% thành 26% và 35%.

### 4.3 Nguyên nhân 2 – dấu căn không cao theo nội dung (Casio)

Dấu `√` là một ký tự cỡ cố định, còn gạch ngang là đường viền của khung bên cạnh. Trong căn có phân số thì hai phần rời nhau. Cách vẽ bằng ký tự không sửa triệt để được; cần dấu căn dạng SVG hoặc dùng KaTeX.

### 4.4 Nguyên nhân 3 – công thức mất chữ (MathNote) – đã chứng minh

- Hiện tượng: "Ví dụ công thức trong dòng: √ ." Chỉ còn dấu căn và gạch phân số; hệ phương trình biến mất.
- Nguyên nhân: font KaTeX khai báo `font-display: block`, nên trình duyệt **giấu chữ** trong lúc chờ font. Trang không tải trước font. Giữ font lại khi chạy thử thì ra đúng ảnh này.
- Điểm yếu kèm theo: CSS còn trỏ tới bản `.woff` và `.ttf` không có trong repo; máy chủ trả về trang chủ thay cho chúng. Trình duyệt không đọc được `.woff2` sẽ không có bản thay thế.

### 4.5 Nguyên nhân 4 – ô nhập hàm số không hiểu cách viết quen thuộc (MathNote)

- Báo lỗi: `sin x`, `ln x`, `cos²(x)`, `cot(x)`, `log2(x)`, `½x`, `\frac{1}{2}x`.
- Hiểu đúng: `2x`, `x²`, `|x-2|`, `2,5x+1`, `√x`, `e^x`, `3sin(2x)`.
- Báo lỗi chỉ là "Syntax ERROR", không nói sai ở đâu.

### 4.6 Nguyên nhân 5 – phụ thuộc font của máy (Casio) – chưa kiểm chứng

Màn hình Casio dùng `Cambria Math`, có sẵn trên Windows nhưng thường không có trên Android và iPhone. Một số ký hiệu như 𝐏, 𝐂, ʳ, ⌟ có thể hiện khác hoặc thành ô vuông. Tôi không có máy Android hay iPhone để thử.

### 4.7 Bộ test tối thiểu, chạy trên bộ tính hiện tại

| Nhập | Kết quả | |
|---|---|---|
| 1/3 + 1/6 | 1/2 | đạt |
| √8 | 2√2 | đạt |
| -3² | -9 | đạt |
| (-3)² | 9 | đạt |
| 2 + 3×4 | 14 | đạt |
| sin 30 (Deg) | 1/2 | đạt |
| log₂32 | 5 khi nhập `log(2,32)`; chuỗi `log₂32` báo lỗi cú pháp | đạt một phần |
| 0,1 + 0,2 | 3/10, bằng 0,3 | đạt |
| 1/0 | Math ERROR | đạt |
| √(-4) | Math ERROR | đạt |

Kết quả "chính xác" hiện nay thực ra được **đoán ngược từ số thập phân**, không phải tính ký hiệu. Hệ quả đo được:
- 14 trên 20.000 số ngẫu nhiên có 12 chữ số thập phân bị hiện thành phân số hoặc căn không liên quan. Ví dụ `2.700865946086` → `(164 − 28√31)/3`.
- `10¹⁶ + 1 − 10¹⁶` ra 0 thay vì 1.

Math Core mới nên giữ phân số và căn ở dạng chính xác ngay từ đầu.

## 5. Dữ liệu người dùng đang lưu ở đâu

### 5.1 Trên trình duyệt

| Nhóm | Khóa | Lên Supabase khi đăng nhập |
|---|---|---|
| Hồ sơ, lịch sử thi, sổ câu sai, đánh dấu, ngày học, kỷ lục, giao diện | `omr_student_profile`, `omr_exam_history`, `omr_review_notebook`, `omr_exam_flags`, `omr_study_days`, `omr_sprint_best`, `omr_theme` | Có |
| Vật lí 10 | `vl10_progress`, `vl10_leitner`, `vl10_stats` | Có |
| Lớp học | `edustudio_teacher_classes`, `edustudio_joined_classes` | Có |
| **MathNote** | IndexedDB `mathnote-studio` → kho `docs` → khóa `current`; dự phòng `mathnote-current`; `mathnote-clip`, `mn_sym_prefs` | **Không** |
| **Vẽ hình** | `geo2d_v1`, `geo3d_v1`, `geo_tab` | **Không** |
| **Casio** | `mt580x_v1` (cài đặt, biến nhớ), `mt580x_learn_v1` | **Không** |
| Đấu trường | `mnq_save_v1` | Không |
| Mô phỏng, SAT, Toán song ngữ, từ vựng, kho công thức, học thêm | `edu_sim_v1`, `edu_sat_v1`, `edu_bimath_v1`, `edu_vocab_v1`, `edu_vault_v2`, `edu_lp_v1`, `vl10_sim_missions` | Không |
| Thư viện lời giải | `edustudio_sol_*` | Không (góp ý và nội dung quản trị có đường riêng) |
| Cài đặt, trạng thái | `edu_lang`, `edu_lite`, `edu_music`, `vl10_sim_muted`, `hl_*`, `edustudio_last_uid`, `edustudio_last_sync`, `edustudio_unsynced_backup`, `edustudio_site_settings_v1` | Không |

- MathNote chỉ giữ **một** tài liệu đang mở. Mất dữ liệu trình duyệt là mất tài liệu, trừ khi học sinh đã bấm Lưu ra tệp.
- Khi đăng xuất, hoặc khi quản trị viên kết thúc phiên từ xa, web xóa ba nhóm đầu khỏi máy (trừ giao diện). Các nhóm còn lại vẫn ở trên máy, nên trên máy dùng chung người sau có thể thấy.

### 5.2 Trên Supabase

- Bảng được gọi từ web: `student_profiles`, `teacher_applications`, `site_settings`, `classrooms`, `classroom_members`, `exam_submissions`, `solution_feedback`.
- Hàm: `approve_teacher_application`, `reject_teacher_application`, `admin_revoke_teacher`, `record_exam_submission`, `get_solution_detail`, `search_solution_questions`, `save_solution_content`.
- Trong `js/cloud-config.js` chỉ có khóa công khai, và có đoạn từ chối khóa quản trị.

## 6. Kế hoạch, rủi ro, câu hỏi

| GĐ | Làm gì | Rủi ro chính và cách giữ an toàn |
|---|---|---|
| 1 Christmas Edition + Quest | `js/season.js` và `css/season.css`, một tệp cấu hình ngày, nạp từ `shell.js`; trang `giang-sinh.html`; câu hỏi ở JSON riêng | `shell.js` chạy cả ở trang luyện đề, nên phải tắt hẳn khi vào phòng thi. Quest dùng khóa lưu riêng, không ghi vào `omr_exam_history` |
| 2 Xóa Vẽ hình và popup | Theo bảng mục 3 | Đấu trường, Casio và MathNote phải chạy như cũ. Không xóa `geo2d_v1`, `geo3d_v1` của học sinh |
| 3 Kiến trúc, thử WASM | `docs/ARCHITECTURE.md`, so một bài tính giữa JavaScript và Rust | Máy này có Rust nhưng chưa có đích `wasm32`; cần bạn đồng ý cài. Dự đoán của tôi là toán lớp 10 chưa cần WASM, sẽ đo để trả lời |
| 4 Math Core + Calculator | Số chính xác, renderer đọc AST; máy cũ giữ sau cờ | `math-core.js` đang dùng chung, nên viết lõi mới ở tệp riêng |
| 5 Geometry Studio 2D | Mô hình phụ thuộc, kéo điểm | Tam giác tù và suy biến; cảm ứng trên điện thoại |
| 6 Graph + Notebook | Tài liệu có số phiên bản | Dùng kho lưu mới, **sao chép** tài liệu cũ sang, giữ nguyên bản gốc |
| 7 AI | Qua backend, có giới hạn lượt | Chi phí, dữ liệu học sinh; sẽ trình nhà cung cấp và giá trước khi viết code |
| 8 Kiểm thử tổng | Chạy lại checklist mục 2 | Phần 🔒 cần bạn đăng nhập thử |

"TypeScript" được nhắc ở Giai đoạn 3, nhưng dự án hiện không có bước build. Dùng TypeScript hay Rust đều kéo theo bước build, hoặc phải đưa tệp đã biên dịch vào repo. Tôi đề xuất JavaScript thuần có chú thích kiểu, sẽ quyết ở `ARCHITECTURE.md`.

### Câu hỏi cần trả lời

**Trước Giai đoạn 1**

1. **Tôi có được đẩy các nhánh lên GitHub để tạo link preview không?** Repo công khai thì người khác thấy được nhánh. Preview sẽ dùng chung Supabase thật, nên chỉ thử những phần không cần đăng nhập.
2. **Christmas Edition kết thúc hết 06/01/2027, đúng chứ?** Đề xuất bật từ lúc phát hành.

**Trước Giai đoạn 2**

3. **Popup MathNote là cái nào trong (a), (b), (c), (d) ở mục 3.2?** Đề xuất: bỏ (a) và (b). Giữ (c) vì đó là cách mở MathNote khi đang làm bài, và giữ (d) vì đó là quyền truy cập.
4. **Xóa Vẽ hình ở Giai đoạn 2 nhưng Geometry Studio đến Giai đoạn 5 mới có.** Trong lúc đó học sinh dùng công cụ hình sẵn có trong MathNote. Hình cũ vẫn nằm trong trình duyệt nhưng không mở được. Bạn chấp nhận, hay muốn lùi việc xóa tới khi có bản thay thế? Đề xuất: ẩn mọi lối vào ở Giai đoạn 2, xóa tệp sau khi Giai đoạn 5 đạt.
5. **Có web nào khác đang nhúng máy tính với tùy chọn `data-geo` không?** Nếu có, nút Vẽ hình ở đó cũng sẽ mất.

**Trước Giai đoạn 4**

6. **Có sửa ngay lỗi số mũ (mục 4.2) không?** Chỉ là vài dòng CSS, không đụng tới phép tính. Đề xuất: sửa sớm trên nhánh riêng, vì học sinh đang thấy `x2` thay cho `x²`.

## Chưa kiểm tra được

- Mọi phần cần đăng nhập thật, gồm đồng bộ, lớp học, quản trị và phòng thi trực tiếp.
- iPhone, Safari, Android thật, Firefox.
- Cấu hình Cloudflare Pages và RLS của Supabase.
- Nếu lỗi ký tự bạn gặp khác với các hiện tượng ở mục 4, tôi cần ảnh chụp màn hình.
