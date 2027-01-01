/* Heliora — danh mục đơn vị học lớp 10 (Kết nối tri thức; Tiếng Anh: Global Success).
   Nguồn DUY NHẤT của mã đơn vị: máy kiểm, trang quản trị và SQL đều đọc từ đây.
   semesterSource: 'verified' = học kì có nguồn (tập sách hoặc đề của trường); 'inferred' = suy ra, cần giáo viên xác nhận.
   Mã đã dùng thì không đổi, không tái sử dụng. */
(function (root, make) { var v = make(); if (typeof module === 'object' && module.exports) module.exports = v; else root.HelioraCurriculum = v; })(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var ROWS = [
    // mã, môn, học kì, thứ tự, tên, bài trong sách, nguồn học kì
    ["math.c1","math",1,1,"Mệnh đề và tập hợp","Bài 1–2","verified"],
    ["math.c2","math",1,2,"BPT và hệ BPT bậc nhất hai ẩn","Bài 3–4","verified"],
    ["math.c3","math",1,3,"Hệ thức lượng trong tam giác","Bài 5–6","verified"],
    ["math.c4","math",1,4,"Vectơ","Bài 7–11","verified"],
    ["math.c5","math",1,5,"Số đặc trưng của mẫu số liệu","Bài 12–14","verified"],
    ["math.c6","math",2,6,"Hàm số, đồ thị và ứng dụng","Bài 15–18","verified"],
    ["math.c7","math",2,7,"Phương pháp toạ độ trong mặt phẳng","Bài 19–22","verified"],
    ["math.c8","math",2,8,"Đại số tổ hợp","Bài 23–25","verified"],
    ["math.c9","math",2,9,"Xác suất cổ điển","Bài 26–27","verified"],
    ["physics.c1","physics",1,1,"Mở đầu","Bài 1–3","inferred"],
    ["physics.c2","physics",1,2,"Động học","Bài 4–12","inferred"],
    ["physics.c3","physics",1,3,"Động lực học","Bài 13–22","inferred"],
    ["physics.c4","physics",2,4,"Năng lượng, công, công suất","Bài 23–27","inferred"],
    ["physics.c5","physics",2,5,"Động lượng","Bài 28–30","inferred"],
    ["physics.c6","physics",2,6,"Chuyển động tròn đều","Bài 31–32","inferred"],
    ["physics.c7","physics",2,7,"Biến dạng. Áp suất chất lỏng","Bài 33–34","inferred"],
    ["chemistry.c1","chemistry",1,1,"Cấu tạo nguyên tử","Bài 1–4","inferred"],
    ["chemistry.c2","chemistry",1,2,"Bảng tuần hoàn và định luật tuần hoàn","Bài 5–9","inferred"],
    ["chemistry.c3","chemistry",1,3,"Liên kết hoá học","Bài 10–14","inferred"],
    ["chemistry.c4","chemistry",2,4,"Phản ứng oxi hoá – khử","Bài 15–16","inferred"],
    ["chemistry.c5","chemistry",2,5,"Năng lượng hoá học","Bài 17–18","inferred"],
    ["chemistry.c6","chemistry",2,6,"Tốc độ phản ứng","Bài 19–20","inferred"],
    ["chemistry.c7","chemistry",2,7,"Nguyên tố nhóm halogen","Bài 21–23","inferred"],
    ["biology.c0","biology",1,0,"Mở đầu","Bài 1–3","inferred"],
    ["biology.c1","biology",1,1,"Thành phần hoá học của tế bào","Bài 4–6","inferred"],
    ["biology.c2","biology",1,2,"Cấu trúc tế bào","Bài 7–9","inferred"],
    ["biology.c3","biology",1,3,"Trao đổi chất qua màng và truyền tin","Bài 10–12","inferred"],
    ["biology.c4","biology",1,4,"Chuyển hoá năng lượng","Bài 13–15","inferred"],
    ["biology.c5","biology",2,5,"Chu kì tế bào và phân bào","Bài 16–19","inferred"],
    ["biology.c6","biology",2,6,"Sinh học vi sinh vật","Bài 20–23","inferred"],
    ["biology.c7","biology",2,7,"Virus","Bài 24–26","inferred"],
    ["english.u1","english",1,1,"Family Life","","verified"],
    ["english.u2","english",1,2,"Humans and the Environment","","verified"],
    ["english.u3","english",1,3,"Music","","verified"],
    ["english.u4","english",1,4,"For a Better Community","","verified"],
    ["english.u5","english",1,5,"Inventions","","verified"],
    ["english.u6","english",2,6,"Gender Equality","","verified"],
    ["english.u7","english",2,7,"Viet Nam and International Organisations","","verified"],
    ["english.u8","english",2,8,"New Ways to Learn","","verified"],
    ["english.u9","english",2,9,"Protecting the Environment","","verified"],
    ["english.u10","english",2,10,"Ecotourism","","verified"],
    ["literature.b1","literature",1,1,"Sức hấp dẫn của truyện kể","","verified"],
    ["literature.b2","literature",1,2,"Vẻ đẹp của thơ ca","","verified"],
    ["literature.b3","literature",1,3,"Nghệ thuật thuyết phục trong văn nghị luận","","verified"],
    ["literature.b4","literature",1,4,"Sức sống của sử thi","","verified"],
    ["literature.b5","literature",1,5,"Tích trò sân khấu dân gian","","verified"],
    ["literature.b6","literature",2,6,"Nguyễn Trãi – \"Dành còn để trợ dân này\"","","verified"],
    ["literature.b7","literature",2,7,"Quyền năng của người kể chuyện","","verified"],
    ["literature.b8","literature",2,8,"Thế giới đa dạng của thông tin","","verified"],
    ["literature.b9","literature",2,9,"Hành trang cuộc sống","","verified"],
    ["history.t1","history",1,1,"Lịch sử và Sử học","","verified"],
    ["history.t2","history",1,2,"Vai trò của Sử học","","verified"],
    ["history.t3","history",1,3,"Văn minh thế giới cổ – trung đại","","verified"],
    ["history.t4","history",1,4,"Các cuộc cách mạng công nghiệp","","verified"],
    ["history.t5","history",1,5,"Văn minh Đông Nam Á","","verified"],
    ["history.t6","history",1,6,"Văn minh trên đất nước Việt Nam (trước 1858)","","verified"],
    ["history.t7","history",2,7,"Cộng đồng các dân tộc Việt Nam","","verified"]
  ];
  var units = ROWS.map(function (r) { return Object.freeze({ id: r[0], subject: r[1], grade: 10, semester: r[2], order: r[3], title: r[4], lessons: r[5], semesterSource: r[6] }); }), by = {};
  units.forEach(function (u) { by[u.id] = u; });
  return Object.freeze({ units: units, get: function (id) { return by[id] || null; }, bySubject: function (s) { return units.filter(function (u) { return u.subject === s; }); } });
});
