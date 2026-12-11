# Máy tính khoa học 580X (bản web), hướng dẫn cài đặt

Đây là máy tính khoa học chạy hoàn toàn trên trình duyệt. Các chức năng mô phỏng dòng máy fx-580VN X.
- Không cần mạng sau khi tải.
- Không dùng thư viện ngoài.
- Không cần server đặc biệt: hosting tĩnh nào cũng chạy được.

> Đây là sản phẩm độc lập, không liên kết với hãng CASIO. Tên và nhãn hiệu thuộc về chủ sở hữu.

## 1. Cấu trúc thư mục

```
maytinh580/
├── index.html        ← trang máy tính (mở trực tiếp là dùng được)
├── mathnote.html     ← MATHNOTE STUDIO: sổ ghi chép Toán (viết tay + công thức + đồ thị + hình 2D/3D)
├── hinh-hoc.html     ← trang VẼ HÌNH (hình phẳng, toạ độ, đồ thị, hình không gian 3D)
├── lib/katex/        ← thư viện KaTeX (giấy phép MIT) để hiển thị công thức, chạy offline
├── embed.js          ← script tạo nút "Máy tính" (và "Vẽ hình") nổi trên trang đề
├── demo-de-thi.html  ← trang đề mẫu minh hoạ cách nhúng
├── css/style.css, css/geo.css
└── js/
    ├── math-core.js  ← lõi tính toán (dùng chung)
    ├── modes.js, app.js           ← máy tính
    ├── geo-common.js, geo2d.js, geo3d.js, geo-app.js  ← vẽ hình
    └── mn/  ← MathNote Studio (mn-geo, mn-graph, mn-solid, mn-export, mn-app)
```

## 2. Cài vào web đề toán

**Bước chung:** giải nén, rồi tải nguyên thư mục `maytinh580` lên hosting. Bạn có thể dùng FTP, File Manager của cPanel hoặc thư mục `public` của dự án. Ví dụ, sau khi tải lên, đường dẫn là `https://tenmien.vn/maytinh580/`.

### Cách 1: nút máy tính nổi (khuyên dùng)

Dán **một dòng** này vào trước thẻ `</body>` của trang đề (hoặc vào template chung của web):

```html
<script src="/maytinh580/embed.js"></script>
```

Muốn có thêm nút **"Vẽ hình"** thì dán dòng này thay cho dòng trên:

```html
<script src="/maytinh580/embed.js" data-geo="true"></script>
```

Khi đó, góc phải dưới màn hình sẽ có nút **"Máy tính"** (và nút **"Vẽ hình"** nếu bật). Bấm "Vẽ hình" sẽ mở trang vẽ hình trong một khung lớn ngay trên trang đề.
- Học sinh bấm vào nút để mở máy.
- Trên máy tính có thể kéo thanh tiêu đề để di chuyển máy.
- Trên điện thoại, máy hiện dạng bảng trượt từ dưới lên.

Có thể tuỳ chỉnh thêm:

```html
<script src="/maytinh580/embed.js"
        data-position="left"
        data-label="Máy tính Casio"
        data-color="#0b5ed7"
        data-open="false"></script>
```

Bạn cũng có thể mở/đóng máy bằng code: `MayTinh580.open()`, `MayTinh580.close()`, `MayTinh580.toggle()`.

### Cách 2: đặt cố định trong trang (iframe)

```html
<iframe src="/maytinh580/index.html" title="Máy tính"
        style="border:0;width:380px;max-width:100%;height:760px"></iframe>
```

### Cách 3: mở trong tab riêng

```html
<a href="/maytinh580/index.html" target="_blank">Mở máy tính</a>
```

### Ghi chú theo nền tảng

| Nền tảng | Cách làm |
|---|---|
| **WordPress** | Tải thư mục lên `wp-content/uploads/maytinh580/` (hoặc thư mục gốc). Thêm dòng `<script>` qua plugin chèn mã header/footer, hoặc khối "HTML tùy chỉnh". |
| **Web tự code** (PHP, Node, Laravel, React…) | Đặt thư mục vào thư mục tĩnh (`public/`, `static/`) rồi thêm dòng `<script>`. |
| **Google Sites / Blogger** | Không tải được file lên. Hãy đưa thư mục lên một hosting tĩnh miễn phí (GitHub Pages, Netlify), rồi dùng cách 2 (iframe) với đường dẫn đó. |
| **Moodle / LMS** | Dùng iframe trong phần nội dung HTML của bài kiểm tra. |

Mở `demo-de-thi.html` để xem thử cả 2 cách nhúng (đã bật sẵn nút Vẽ hình).

## 3. MathNote Studio (`mathnote.html`)

Đây là sổ ghi chép Toán kỹ thuật số. Trên cùng một trang giấy có thể đặt: chữ viết tay, văn bản, công thức, đồ thị, hình học động 2D và hình không gian 3D. Mọi đối tượng đều kéo, đổi kích thước và chỉnh sửa lại được.

**Thao tác cơ bản**
- Chọn công cụ ở cột trái rồi bấm lên trang để chèn.
- **Bấm đúp** vào một khung để chỉnh bên trong: gõ chữ, dựng hình, kéo đồ thị, xoay 3D. **Esc** để thoát.
- Ctrl+Z / Ctrl+Y hoàn tác/làm lại · Delete xoá · Ctrl+C / Ctrl+V sao chép · Ctrl + cuộn chuột để phóng to.

**Viết tay**
- Có bút thường, bút mực (nét đậm nhạt theo lực nhấn của bút cảm ứng, hoặc theo tốc độ khi dùng chuột) và bút dạ quang.
- Tẩy theo nét, hoặc xoá cả một vùng bằng cách kéo khung.
- Nét đã viết có thể chọn, di chuyển, đổi màu, đổi độ dày.

**Công thức:** gõ LaTeX, có xem trước và 34 mẫu sẵn (phân số, căn, hệ phương trình, ma trận, tổng, tích phân, giới hạn, đạo hàm, ký hiệu hình học, tập hợp, logic). Trong khung chữ, gõ `$...$` để chèn công thức ngay trong dòng.

**Văn bản:**
- Tiêu đề, in đậm/nghiêng, màu chữ, gạch đầu dòng, đánh số, 4 kiểu phông chữ.
- Các kiểu khung: chú ý, nhấn mạnh, hộp ghi nhớ. Có thêm mũi tên chú thích.

**Đồ thị hàm số**
- Vẽ nhiều hàm trên cùng một hệ trục, mỗi hàm một màu.
- Kéo để dời, cuộn để phóng to, nhập khoảng hiển thị, chọn tỉ lệ 1:1.
- Tự tìm nghiệm, giao với Oy, đỉnh parabol, cực trị và giao điểm, ghi dạng chính xác (ví dụ (1; −4)).
- Rê chuột lên đường cong để xem toạ độ.
- Lập bảng giá trị và chèn bảng đó vào trang.

**Hình học động 2D:** hơn 45 công cụ.
- *Điểm:* điểm tự do, điểm trên đường, trung điểm, giao điểm, tâm.
- *Đường:* đoạn, đường thẳng, tia, vectơ, song song, vuông góc, trung trực, phân giác, đường cao, trung tuyến.
- *Đường tròn:* theo tâm và điểm, theo bán kính, qua 3 điểm, theo đường kính, ngoại tiếp, nội tiếp, cung tròn, elip.
- *Đa giác:* tam giác vuông/cân/đều, hình bình hành, chữ nhật, thoi, vuông, thang, đa giác đều, đa giác tùy ý.
- *Ký hiệu:* góc, góc vuông, số đo góc, đoạn bằng nhau, ký hiệu song song, độ dài, tô màu miền.

Các quan hệ được giữ khi kéo điểm (tam giác vuông luôn vuông, đường cao luôn vuông góc…).
- Bắt điểm theo 6 loại, bật/tắt từng loại.
- 4 phong cách vẽ: Clean Notes (mặc định), Textbook, Proof, Colorful.
- Kéo nhãn tên điểm để đổi chỗ. Có khoá/ẩn từng đối tượng và sao chép/dán.
- Xuất riêng hình thành SVG, hoặc PNG ×2/×4, nền trắng hoặc trong suốt.

**Hình không gian 3D**
- 13 khối mẫu, cộng thêm đa diện tùy chỉnh: nhập toạ độ đỉnh, máy tự dựng bao lồi.
- Phối cảnh thật, xoay/dời/phóng to, cạnh khuất vẽ nét đứt.
- Chọn đỉnh hoặc mặt, tô màu từng mặt.
- Lệnh dựng thêm và tính góc, khoảng cách, thể tích ra dạng chính xác.
- Chụp mô hình thành ảnh tĩnh để đặt lên trang.

**Trang và tài liệu**
- Thêm, xoá, nhân bản, đổi tên, sắp xếp trang.
- 5 loại nền: trắng, kẻ dòng, ô vuông, chấm, trong suốt.
- Chỉnh lề trang, chọn khổ A4/A4 ngang/A5/Letter.
- **Tự lưu trong trình duyệt** (IndexedDB): mở lại là tiếp tục làm.
- Nút **Lưu** tải về file `.mathnote` để mở lại sau hoặc chuyển sang máy khác (nút **Mở**).

**Xuất**
- PDF: một trang hoặc toàn bộ tài liệu.
- PNG: ×1, ×2, ×3.
- SVG vector cho từng trang.
- Chọn giữ nền giấy, nền trắng hoặc nền trong suốt.

**Giới hạn hiện tại (nói rõ để tránh hiểu nhầm)**
- Không dùng React/Three.js vì môi trường dựng không tải được thư viện. Toàn bộ viết bằng JavaScript thuần; 3D dùng bộ chiếu phối cảnh tự viết, xuất SVG.
- PDF chứa mỗi trang dưới dạng ảnh độ phân giải cao, nên chữ trong PDF không bôi đen để sao chép được. Muốn hình vector thì xuất SVG.
- Chữ viết tay không được nhận dạng thành chữ gõ.
- Sao chép/dán đối tượng hình học chỉ thực hiện trong cùng một khung hình.

## 4. Trang Vẽ hình (`hinh-hoc.html`)

Trang này có thể mở riêng (`/maytinh580/hinh-hoc.html`) hoặc mở từ nút "Vẽ hình". Trên trang có nút **🧮 Máy tính** để mở máy tính bên cạnh.

**Tab "Hình phẳng · Tọa độ · Đồ thị"**: vẽ hình động trên hệ trục Oxy, giống GeoGebra.
- **24 công cụ**:
  - Vẽ cơ bản: điểm, đoạn thẳng, đường thẳng, tia, vectơ, đa giác, đa giác đều.
  - Đường tròn: theo tâm và một điểm, theo tâm và bán kính, qua 3 điểm.
  - Dựng hình: trung điểm, giao điểm, đường vuông góc, đường song song, trung trực, phân giác, tiếp tuyến.
  - Đo đạc: góc, độ dài, diện tích.
  - Khác: ghi chữ, bút vẽ tay, xoá.
- **Hình động:** kéo một điểm thì mọi hình phụ thuộc (trung điểm, giao điểm, đường vuông góc…) tự cập nhật.
- **Ô lệnh:** gõ `y=x^2−4x+3`, `(x−1)^2+y^2=4`, `x^2/9+y^2/4=1`, `A=(2;3)`, `M=TrungDiem(A;B)`, `DuongTron(O;3)`…
- **Danh sách bên phải:** hiện toạ độ, phương trình đường thẳng và đường tròn, độ dài, chu vi, diện tích. Giá trị ở dạng chính xác (√34/2, 130/9…) kèm số gần đúng.
- **Tuỳ chỉnh và lưu:** đổi màu, nét đứt, độ dày. Hoàn tác/làm lại, lưu ảnh PNG.

**Tab "Hình không gian 3D"**
- **14 khối mẫu:**
  - Chóp: chóp tứ giác đều; chóp S.ABCD có SA ⊥ đáy (đáy vuông hoặc chữ nhật); chóp tam giác đều; chóp S.ABC có SA ⊥ đáy.
  - Đa diện: tứ diện đều, lập phương, hộp chữ nhật, lăng trụ tam giác/tứ giác đều.
  - Tròn xoay: hình nón, hình trụ, hình cầu.
  - Hệ trục Oxyz trống.
- **Xoay và nét khuất:** kéo để xoay, nét khuất tự động vẽ đứt. Có các góc nhìn kiểu SGK / từ trên / chính diện.
- **Dựng thêm:** trung điểm, trọng tâm, điểm chia đoạn, hình chiếu lên mặt phẳng hoặc đường thẳng, giao điểm, nối đoạn, tô mặt phẳng.
- **Tính toán:** độ dài, góc, góc giữa 2 đường thẳng, góc giữa đường thẳng và mặt phẳng, góc giữa 2 mặt phẳng; khoảng cách từ điểm đến mặt hoặc đường, khoảng cách giữa 2 đường chéo nhau; thể tích, diện tích.
- **Kết quả ra dạng chính xác**, ví dụ SC = 2√3, V = 8/3, sin = √3/3.

## 5. Chức năng máy tính

**Hiển thị kiểu sách giáo khoa:** biểu thức hiện ngay khi gõ. Phân số xếp chồng, căn có gạch ngang trên, số mũ nhỏ phía trên, tích phân có cận trên/dưới, Σ, |x|, ×10ⁿ.
- Bấm phím phân số khi chưa có số → con trỏ nằm ở ô tử số. Dùng ▼ / ▲ để chuyển giữa tử và mẫu.

**Dấu thập phân:** mặc định là **dấu phẩy** theo SGK Việt Nam (2,5). Dấu ngăn tham số đổi thành **;**, ví dụ `log(2;8)`. Có thể đổi về dấu chấm trong SETUP.

**Giao diện:** 3 kiểu là Hiện đại (sáng), Tối, LCD cổ điển. Chọn trong SETUP.

**Bàn phím:** bố trí theo kiểu ClassWiz, có SHIFT (chữ vàng) và ALPHA (chữ đỏ).
- Các phím ◀ ▶ ▲ ▼ dùng để sửa biểu thức và xem lại lịch sử.
- Có DEL, INS, AC, Ans, PreAns.
- Bàn phím máy tính thật cũng gõ được: số, `+ - * / ^ ( )`, Enter (=), Backspace (DEL), Esc (AC). Khi dùng dấu phẩy thập phân, phím `,` gõ dấu thập phân và phím `;` gõ dấu ngăn tham số.

**MENU: 12 chế độ**

| # | Chế độ | Nội dung |
|---|---|---|
| 1 | Tính toán | Phân số ▭/▭, hỗn số, √ ∛ ˣ√, xⁿ, log, logₐb, ln, eˣ, 10ˣ, lượng giác & lượng giác ngược, hyperbolic. Thêm: n!, nPr, nCr, %, ÷R (chia có dư), GCD, LCM, Int, Intg, Rnd, Ran#, RanInt#, Abs, Pol, Rec. Thêm nữa: ∫ tích phân, d/dx đạo hàm, Σ, Π, độ-phút-giây, đổi đơn vị góc. Kiểm tra đúng/sai (Verify) bằng các dấu =, ≠, <, >, ≤, ≥. |
| 2 | Số phức | i, a+bi ↔ r∠θ, arg, Conjg, ReP, ImP |
| 3 | Cơ số N | DEC, HEX, BIN, OCT (32 bit), and, or, xor, xnor, Not, Neg |
| 4 | Ma trận | MatA đến MatD (tối đa 4×4): +, −, ×, nghịch đảo x⁻¹, x², x³, det, Trn, Identity |
| 5 | Vectơ | VctA đến VctD (2 hoặc 3 chiều): tích vô hướng •, tích có hướng ×, Angle, UnitV, Abs |
| 6 | Thống kê | 1 biến và 7 dạng hồi quy, có cột tần số, Q1/Med/Q3, ước lượng ŷ, x̂ |
| 7 | Phân phối | Chuẩn PD/CD, chuẩn nghịch đảo, nhị thức PD/CD, Poisson PD/CD (nhập danh sách bằng dấu `|`, ví dụ `1|2|3`) |
| 8 | Bảng tính | 5 cột × 45 dòng, công thức `=A1+B2`, Sum, Mean, Min, Max |
| 9 | Bảng giá trị | f(x), g(x) với bắt đầu, kết thúc, bước (tối đa 45 dòng) |
| A | Phương trình | Hệ 2, 3, 4 ẩn; phương trình bậc 2, 3, 4, có nghiệm phức; đỉnh parabol |
| B | Bất phương trình | Bậc 2, 3, 4 với >, <, ≥, ≤ |
| C | Tỉ lệ | A:B = X:D và A:B = C:X |

**Các chức năng khác**
- **CALC**: thay giá trị biến. **SOLVE**: giải phương trình một ẩn bằng phương pháp Newton. **STO/RCL**: lưu và gọi 10 biến A đến F, x, y, z, M. Có M+ và M−.
- **S⇔D**: đổi giữa kết quả chính xác (phân số, căn, π) và số thập phân. **SHIFT =** cho kết quả thập phân ngay.
- **ENG / SHIFT ENG** để hiện dạng kỹ thuật. **FACT** để phân tích ra thừa số nguyên tố. **°′″** để đổi sang độ-phút-giây.
- **CONST**: 41 hằng số khoa học. **CONV**: 40 phép đổi đơn vị.
- **SETUP**: chọn Độ/Radian/Grad, Norm1/Norm2/Fix/Sci, kết quả chính xác hoặc thập phân, phân số hay hỗn số, a+bi hay r∠θ, bật/tắt cột tần số, bật/tắt g(x).
- **RESET**: xoá cài đặt, bộ nhớ hoặc tất cả.
- Cài đặt và bộ nhớ được lưu lại trên trình duyệt của từng học sinh.

## 6. Khác biệt so với máy thật

- Con trỏ di chuyển theo từng ký hiệu (◀ ▶), và ▼/▲ để nhảy giữa tử và mẫu.
- Các chế độ Thống kê, Phân phối, Phương trình… dùng ô nhập dạng bảng. Bấm vào ô, rồi gõ bằng bàn phím của máy tính.
- Độ chính xác nội bộ khoảng 15 chữ số, hiển thị 10 chữ số. Với một số phép tính rất sát giới hạn, chữ số cuối có thể khác máy thật.

---

## 📐 Nhập đề → tự tạo hình (MathNote Studio)

Trong `mathnote.html`, bấm nút **📐 Đề → Hình** trên thanh trên cùng, dán hoặc gõ đề bài (có dấu hay không dấu đều được). Hình xem trước hiện ngay bên phải, kèm danh sách các bước đã nhận ra (✓) và các câu chưa hiểu (⚠). Bấm **Chèn hình vào trang**: hình được đặt vào chỗ trống của trang hiện tại (hết chỗ thì tự tạo trang mới), có thể chèn kèm đề bài phía trên.

Hình tạo ra là **hình động** như khi tự vẽ: bấm đúp để chỉnh, kéo các điểm A, B, C… thì trung điểm, đường cao, giao điểm… vẫn đúng quan hệ.

**Hình cơ sở nhận ra được**
- Tam giác ABC: thường, nhọn, tù, vuông tại …, cân tại …, vuông cân tại …, đều; dùng độ dài nếu đề cho (AB = 6 cm, AC = 8 cm, BC = …, "đều cạnh 4").
- Hình vuông, hình chữ nhật, hình bình hành, hình thoi, hình thang, hình thang cân, hình thang vuông, tứ giác ABCD (dùng AB, BC nếu có).
- Đường tròn (O; R), đường tròn tâm O bán kính R, đường tròn (O) đường kính AB.
- Không gian: hình chóp S.ABCD / S.ABC (SA ⊥ đáy, chóp đều), tứ diện, lập phương, hộp chữ nhật, lăng trụ, nón, trụ, cầu (dùng cạnh, SA, chiều cao, bán kính nếu có).
- Đồ thị: y = 2x − 1, (P): y = x², … (tham số m phải có giá trị, ví dụ "với m = 2").

**Các bước dựng nhận ra được**
trung điểm ("M, N lần lượt là trung điểm của AB, AC"), đường cao, trung tuyến, phân giác ("phân giác AD", "tia phân giác của góc B cắt AC tại E"), vuông góc ("kẻ HD vuông góc với AB (D thuộc AB)", "từ A kẻ đường vuông góc với BC tại H", "H là hình chiếu của A trên BC"), song song ("qua D kẻ đường thẳng song song với AB, cắt AC tại E"), giao điểm ("AD cắt BE tại I", "O là giao điểm của AC và BD", "các đường cao AD, BE, CF cắt nhau tại H"), đối xứng qua điểm hoặc qua đường thẳng, tia đối ("trên tia đối của tia MA lấy D sao cho MD = MA"), điểm thuộc cạnh ("lấy điểm D thuộc cạnh AC", "trên cạnh BC lấy điểm E"), dây, đường kính, điểm trên đường tròn, điểm nằm ngoài đường tròn, tiếp tuyến MA, MB, tiếp tuyến tại A (cắt BC tại D), đường tròn ngoại tiếp / nội tiếp, tam giác nội tiếp đường tròn (O), trọng tâm, trực tâm, nối đoạn.

**Đề dài, nhiều bước** — đọc được chuỗi "… cắt … tại M và cắt … tại D", tia/tiếp tuyến có tên như "tiếp tuyến Ax", "tia Ax", "đường thẳng qua H song song với AC cắt BC tại P", "C thuộc (O) sao cho AC < BC" (đặt C đúng phía), "kẻ đường kính CE". Phần "Chứng minh: a) … b) … c) …" được bỏ qua trọn vẹn.

**Vectơ** — viết kiểu nào cũng được: `vectơ AB`, `vecto AB`, `\vec{AB}`, `\overrightarrow{AB}`, `→AB`, `AB→`; vectơ không: `vectơ 0`, `\vec{0}`, `→0`.
- Mọi vectơ nhắc trong đề (kể cả trong câu "Chứng minh…") được vẽ thành mũi tên màu xanh.
- Đẳng thức vectơ xác định điểm mới được giải tự động, ví dụ: "M thỏa mãn vectơ MA + 2 vectơ MB = vectơ 0", "→AD = →BC", "→AE = →AB + →AD", "Tìm điểm I sao cho →IA + →IB + 2→IC = →0", "→AD = 1/3→AB".
- Đề chỉ có "cho bốn điểm A, B, C, D" cũng dựng được.

**Điểm chia đoạn theo tỉ lệ** — "N nằm trên AC sao cho AN = 6NC", "M thuộc cạnh BC sao cho BM = 2MC", "trên cạnh AB lấy N sao cho AN = 1/3 AB", "AD = 3 cm" (khi đề cho độ dài AC). Điểm được đặt đúng tỉ lệ và luôn giữ tỉ lệ khi kéo các đỉnh.

Phần "Chứng minh…", "Tính…", "So sánh…" được bỏ qua để không vẽ nhầm (trừ vectơ được nhắc tới, vẫn được vẽ). Câu nào chưa nhận ra sẽ được báo lại để bạn vẽ thêm bằng tay. Bộ đọc đề chạy hoàn toàn trên máy, không cần mạng hay tài khoản AI.


## ✏️ Vẽ hình 2D trong MathNote — thao tác mới

- **Con trỏ dấu thập** có viền trắng, nhìn rõ trên mọi nền; ở công cụ Chọn/kéo, con trỏ đổi thành bàn tay khi rê lên điểm kéo được.
- **Xem trước khi bấm:** vòng tròn màu cho biết điểm sẽ được lấy và có nhãn: Điểm A (cam), Giao điểm (đỏ), Trung điểm (xanh lá), Tâm (tím), Trên đường/đường tròn (xanh dương), Lưới (xanh ngọc). Đang vẽ đoạn, đường, đa giác hay đường tròn thì có nét đứt xem trước theo chuột.
- **Khung vẽ gọn hơn:** viền mảnh nét đứt; các nút co giãn chỉ hiện khi rê chuột tới; nút **✥ Dời** phía trên khung để kéo dời khung ngay cả khi đang dựng hình.
- Dòng gợi ý thu nhỏ ở góc dưới và tự mờ sau 5 giây, không che hình.
- **Nhập toạ độ điểm (Oxy)** ở bảng bên phải: gõ tên, x, y (dùng được 1/2, √3, 2,5) rồi bấm "+ Đặt" hoặc Enter; trục Oxy tự bật.
- **+ Khung 2D mới:** tạo khung vẽ mới ngay dưới khung hiện tại (hết trang thì sang trang mới).
