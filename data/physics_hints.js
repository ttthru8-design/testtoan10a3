// data/physics_hints.js
// 3-Tier Progressive Hints for all 29 Dạng bài (Physics 10 - Bài 8 to 12)
// Formatted with standard KaTeX LaTeX mathematical notation
// Flagged with needsReview: true for transparent teacher audit

(function() {
  'use strict';

  window.PHYSICS_HINTS = {
  "DANG_8_1": {
    "dang": "DANG_8_1",
    "name": "Khái niệm gia tốc, đơn vị, ý nghĩa vật lí",
    "bai": 8,
    "misconception": "MIS_8_1",
    "needsReview": true,
    "hints": [
      {
        "tier": 1,
        "title": "Cấp 1: Bản chất vật lí & Định hướng",
        "content": "Xác định đại lượng đặc trưng cho sự thay đổi nhanh hay chậm của vận tốc theo thời gian."
      },
      {
        "tier": 2,
        "title": "Cấp 2: Công thức & Hệ thống tọa độ",
        "content": "Sử dụng công thức định nghĩa gia tốc trung bình: $a = \\frac{\\Delta v}{\\Delta t}$. Đơn vị SI chuẩn là $\\text{m/s}^2$."
      },
      {
        "tier": 3,
        "title": "Cấp 3: Chỉ dẫn chi tiết & Lưu ý bẫy",
        "content": "Nếu vận tốc biến thiên một lượng $\\Delta v$ trong khoảng thời gian $\\Delta t$ thì $a = \\frac{\\Delta v}{\\Delta t}$. Ý nghĩa: Sau mỗi 1 giây, vận tốc của vật tăng thêm (hoặc giảm đi) một lượng bằng $|a|$."
      }
    ]
  },
  "DANG_8_2": {
    "dang": "DANG_8_2",
    "name": "Vectơ gia tốc: Phương, chiều, biểu diễn hình học",
    "bai": 8,
    "misconception": "MIS_8_4",
    "needsReview": true,
    "hints": [
      {
        "tier": 1,
        "title": "Cấp 1: Bản chất vật lí & Định hướng",
        "content": "Vectơ gia tốc biểu diễn cả phương, chiều và độ lớn của sự biến thiên vận tốc: $\\vec{a} = \\frac{\\Delta \\vec{v}}{\\Delta t}$."
      },
      {
        "tier": 2,
        "title": "Cấp 2: Công thức & Hệ thống tọa độ",
        "content": "Vectơ gia tốc luôn cùng hướng với vectơ độ biến thiên vận tốc: $\\Delta \\vec{v} = \\vec{v} - \\vec{v}_0$."
      },
      {
        "tier": 3,
        "title": "Cấp 3: Chỉ dẫn chi tiết & Lưu ý bẫy",
        "content": "Trong chuyển động nhanh dần đều $\\vec{a}$ cùng hướng $\\vec{v}$ ($a \\cdot v > 0$); trong chuyển động chậm dần đều $\\vec{a}$ ngược hướng $\\vec{v}$ ($a \\cdot v < 0$)."
      }
    ]
  },
  "DANG_8_3": {
    "dang": "DANG_8_3",
    "name": "Dấu của gia tốc và tính chất nhanh dần / chậm dần",
    "bai": 8,
    "misconception": "MIS_8_2",
    "needsReview": true,
    "hints": [
      {
        "tier": 1,
        "title": "Cấp 1: Bản chất vật lí & Định hướng",
        "content": "Nhận diện mối quan hệ giữa hướng chuyển động (dấu của $v$) và hướng gia tốc (dấu của $a$)."
      },
      {
        "tier": 2,
        "title": "Cấp 2: Công thức & Hệ thống tọa độ",
        "content": "Xét tích đại số $a \\cdot v$: Nếu $a \\cdot v > 0$ thì chuyển động nhanh dần đều; Nếu $a \\cdot v < 0$ thì chuyển động chậm dần đều."
      },
      {
        "tier": 3,
        "title": "Cấp 3: Chỉ dẫn chi tiết & Lưu ý bẫy",
        "content": "Quy ước: Chiều dương mặc định theo chiều chuyển động ban đầu ($v > 0$). Khi đó nhanh dần đều ứng với $a > 0$, chậm dần đều ứng với $a < 0$."
      }
    ]
  },
  "DANG_8_4A": {
    "dang": "DANG_8_4A",
    "name": "Tính gia tốc: Xe tăng tốc từ trạng thái nghỉ hoặc đang chạy",
    "bai": 8,
    "misconception": "MIS_8_3",
    "needsReview": true,
    "hints": [
      {
        "tier": 1,
        "title": "Cấp 1: Bản chất vật lí & Định hướng",
        "content": "Xác định vận tốc đầu $v_0$, vận tốc cuối $v$ và khoảng thời gian tăng tốc $\\Delta t$."
      },
      {
        "tier": 2,
        "title": "Cấp 2: Công thức & Hệ thống tọa độ",
        "content": "Áp dụng công thức tính gia tốc tăng tốc: $a = \\frac{v - v_0}{\\Delta t}$ với $v > v_0 > 0 \\implies a > 0$."
      },
      {
        "tier": 3,
        "title": "Cấp 3: Chỉ dẫn chi tiết & Lưu ý bẫy",
        "content": "Lưu ý đổi đơn vị vận tốc từ $\\text{km/h}$ sang $\\text{m/s}$ (chia cho 3,6). Nếu vật xuất phát từ trạng thái nghỉ thì $v_0 = 0$."
      }
    ]
  },
  "DANG_8_4B": {
    "dang": "DANG_8_4B",
    "name": "Tính gia tốc: Hãm phanh / Giảm tốc độ đến dừng hẳn",
    "bai": 8,
    "misconception": "MIS_8_2",
    "needsReview": true,
    "hints": [
      {
        "tier": 1,
        "title": "Cấp 1: Bản chất vật lí & Định hướng",
        "content": "Khi phanh xe hoặc giảm tốc độ theo chiều dương, gia tốc luôn mang giá trị âm ($a < 0$)."
      },
      {
        "tier": 2,
        "title": "Cấp 2: Công thức & Hệ thống tọa độ",
        "content": "Sử dụng công thức: $a = \\frac{v - v_0}{\\Delta t}$. Khi vật dừng hẳn thì $v = 0 \\implies a = -\\frac{v_0}{\\Delta t} < 0$."
      },
      {
        "tier": 3,
        "title": "Cấp 3: Chỉ dẫn chi tiết & Lưu ý bẫy",
        "content": "Độ lớn gia tốc hãm là $|a|$, nhưng khi viết phương trình hoặc tính toán đại số phải giữ đúng dấu âm $a < 0$."
      }
    ]
  },
  "DANG_8_4C": {
    "dang": "DANG_8_4C",
    "name": "Tính gia tốc: Va chạm đổi chiều chuyển động (Bật ngược lại)",
    "bai": 8,
    "misconception": "MIS_8_4",
    "needsReview": true,
    "hints": [
      {
        "tier": 1,
        "title": "Cấp 1: Bản chất vật lí & Định hướng",
        "content": "Vận tốc là đại lượng vectơ. Khi vật bật ngược trở lại, hướng vận tốc đã bị đảo chiều $180^\\circ$."
      },
      {
        "tier": 2,
        "title": "Cấp 2: Công thức & Hệ thống tọa độ",
        "content": "Chọn chiều dương theo chiều bật lại: $v > 0, v_0 < 0 \\implies \\Delta v = v - (-|v_0|) = |v| + |v_0|$. Gia tốc: $a = \\frac{\\Delta v}{\\Delta t}$."
      },
      {
        "tier": 3,
        "title": "Cấp 3: Chỉ dẫn chi tiết & Lưu ý bẫy",
        "content": "Tuyệt đối không lấy hiệu hai tốc độ (trừ nhau ra 0), mà phải lấy tổng độ lớn hai vận tốc chia cho thời gian va chạm."
      }
    ]
  },
  "DANG_9_1": {
    "dang": "DANG_9_1",
    "name": "Phương trình vận tốc, tọa độ, độ dịch chuyển",
    "bai": 9,
    "misconception": "MIS_9_1",
    "needsReview": true,
    "hints": [
      {
        "tier": 1,
        "title": "Cấp 1: Bản chất vật lí & Định hướng",
        "content": "Xác định trạng thái ban đầu ($x_0, v_0$) và tính chất chuyển động để thiết lập phương trình động học."
      },
      {
        "tier": 2,
        "title": "Cấp 2: Công thức & Hệ thống tọa độ",
        "content": "Hệ phương trình chuẩn: $v(t) = v_0 + at$; $d(t) = v_0 t + \\frac{1}{2}at^2$; $x(t) = x_0 + v_0 t + \\frac{1}{2}at^2$."
      },
      {
        "tier": 3,
        "title": "Cấp 3: Chỉ dẫn chi tiết & Lưu ý bẫy",
        "content": "Thay đúng dấu của $v_0$ và $a$: nhanh dần đều $a$ cùng dấu $v_0$, chậm dần đều $a$ trái dấu $v_0$. Đối chiếu các hệ số tương ứng."
      }
    ]
  },
  "DANG_9_2": {
    "dang": "DANG_9_2",
    "name": "Hệ thức độc lập thời gian ($v^2 - v_0^2 = 2ad$)",
    "bai": 9,
    "misconception": "MIS_9_2",
    "needsReview": true,
    "hints": [
      {
        "tier": 1,
        "title": "Cấp 1: Bản chất vật lí & Định hướng",
        "content": "Bài toán liên hệ vận tốc và độ dịch chuyển mà không cho hoặc không cần tìm thời gian $t$."
      },
      {
        "tier": 2,
        "title": "Cấp 2: Công thức & Hệ thống tọa độ",
        "content": "Sử dụng hệ thức độc lập thời gian: $v^2 - v_0^2 = 2ad$ (hoặc $2as$ khi không đổi chiều)."
      },
      {
        "tier": 3,
        "title": "Cấp 3: Chỉ dẫn chi tiết & Lưu ý bẫy",
        "content": "Khi phanh xe dừng lại: $v = 0 \\implies 0 - v_0^2 = 2ad \\implies$ Quãng đường hãm: $s = \\frac{v_0^2}{2|a|}$. Chú ý đổi $\\text{km/h}$ sang $\\text{m/s}$!"
      }
    ]
  },
  "DANG_9_3": {
    "dang": "DANG_9_3",
    "name": "Phân biệt quãng đường s và độ dịch chuyển d",
    "bai": 9,
    "misconception": "MIS_9_3",
    "needsReview": true,
    "hints": [
      {
        "tier": 1,
        "title": "Cấp 1: Bản chất vật lí & Định hướng",
        "content": "Phân biệt rõ: Quãng đường $s$ là độ dài quỹ đạo (luôn $\\ge 0$), còn độ dịch chuyển $d$ là vectơ nối điểm đầu và điểm cuối."
      },
      {
        "tier": 2,
        "title": "Cấp 2: Công thức & Hệ thống tọa độ",
        "content": "Nếu vật chuyển động thẳng không đổi chiều thì $s = |d|$. Nếu vật có dừng lại và đổi chiều chuyển động, cần chia thành 2 chặng: $s = s_1 + s_2$, còn $d = x_{\\text{cuối}} - x_{\\text{đầu}}$."
      },
      {
        "tier": 3,
        "title": "Cấp 3: Chỉ dẫn chi tiết & Lưu ý bẫy",
        "content": "Tìm thời điểm dừng đổi chiều tại $v = 0 \\implies t_{\\text{dừng}} = -\\frac{v_0}{a}$. Tính riêng quãng đường đi trước và sau thời điểm $t_{\\text{dừng}}$."
      }
    ]
  },
  "DANG_9_4": {
    "dang": "DANG_9_4",
    "name": "Khai thác đồ thị vận tốc – thời gian (v - t)",
    "bai": 9,
    "misconception": "MIS_9_4",
    "needsReview": true,
    "hints": [
      {
        "tier": 1,
        "title": "Cấp 1: Bản chất vật lí & Định hướng",
        "content": "Quan sát đồ thị $v - t$: đoạn dốc lên là tăng tốc ($a > 0$), đoạn nằm ngang là chuyển động đều ($a = 0$), đoạn dốc xuống là giảm tốc ($a < 0$)."
      },
      {
        "tier": 2,
        "title": "Cấp 2: Công thức & Hệ thống tọa độ",
        "content": "Độ dốc của đồ thị cho gia tốc: $a = \\frac{\\Delta v}{\\Delta t}$. Diện tích hình phẳng giới hạn bởi đồ thị và trục thời gian cho độ dịch chuyển $d$."
      },
      {
        "tier": 3,
        "title": "Cấp 3: Chỉ dẫn chi tiết & Lưu ý bẫy",
        "content": "Chia diện tích thành các hình thang, hình tam giác hoặc hình chữ nhật đơn giản để tính diện tích. Diện tích phía trên trục hoành mang dấu dương."
      }
    ]
  },
  "DANG_9_5": {
    "dang": "DANG_9_5",
    "name": "Bài toán hai vật chuyển động gặp nhau / đuổi nhau",
    "bai": 9,
    "misconception": "MIS_9_5",
    "needsReview": true,
    "hints": [
      {
        "tier": 1,
        "title": "Cấp 1: Bản chất vật lí & Định hướng",
        "content": "Hai vật chuyển động trên cùng đường thẳng gặp nhau khi tọa độ vị trí của chúng bằng nhau: $x_1(t) = x_2(t)$."
      },
      {
        "tier": 2,
        "title": "Cấp 2: Công thức & Hệ thống tọa độ",
        "content": "Chọn cùng một gốc tọa độ $O$ và chiều dương. Lập phương trình tọa độ $x_1(t)$ và $x_2(t)$. Giải phương trình $x_1(t) = x_2(t)$ tìm $t$."
      },
      {
        "tier": 3,
        "title": "Cấp 3: Chỉ dẫn chi tiết & Lưu ý bẫy",
        "content": "Khoảng cách giữa hai xe tại thời điểm $t$: $\\Delta x = |x_1(t) - x_2(t)|$. Khi xuất phát cách nhau khoảng cách $L$, nhớ xác định đúng tọa độ đầu $x_{02} = L$ hoặc $-L$."
      }
    ]
  },
  "DANG_9_6": {
    "dang": "DANG_9_6",
    "name": "Chuyển động có thời gian phản xạ của người lái xe",
    "bai": 9,
    "misconception": "MIS_9_6",
    "needsReview": true,
    "hints": [
      {
        "tier": 1,
        "title": "Cấp 1: Bản chất vật lí & Định hướng",
        "content": "Người lái xe cần một khoảng thời gian phản xạ $t_{px}$ để nhận biết chướng ngại vật trước khi bắt đầu đạp phanh hãm."
      },
      {
        "tier": 2,
        "title": "Cấp 2: Công thức & Hệ thống tọa độ",
        "content": "Giai đoạn 1 (phản xạ): Chuyển động thẳng đều: $s_{px} = v_0 \\cdot t_{px}$. Giai đoạn 2 (hãm phanh): Chậm dần đều: $s_{\\text{hãm}} = \\frac{v_0^2}{2|a|}$."
      },
      {
        "tier": 3,
        "title": "Cấp 3: Chỉ dẫn chi tiết & Lưu ý bẫy",
        "content": "Tổng quãng đường dừng an toàn: $s_{\\text{tổng}} = s_{px} + s_{\\text{hãm}} = v_0 t_{px} + \\frac{v_0^2}{2|a|}$. Xe tránh được va chạm nếu $s_{\\text{tổng}} \\le L_{\\text{vật cản}}$."
      }
    ]
  },
  "DANG_9_7": {
    "dang": "DANG_9_7",
    "name": "Quãng đường các khoảng thời gian bằng nhau (1:3:5:7), máng nghiêng Galileo",
    "bai": 9,
    "misconception": "MIS_9_6",
    "needsReview": true,
    "hints": [
      {
        "tier": 1,
        "title": "Cấp 1: Bản chất vật lí & Định hướng",
        "content": "Quy luật tỉ lệ khoảng cách Galileo trên máng nghiêng bắt đầu từ trạng thái nghỉ."
      },
      {
        "tier": 2,
        "title": "Cấp 2: Công thức & Hệ thống tọa độ",
        "content": "Trong các khoảng thời gian bằng nhau liên tiếp $\\Delta t$, quãng đường đi được tỉ lệ với các số lẻ liên tiếp: $s_1 : s_2 : s_3 : s_4 = 1 : 3 : 5 : 7$."
      },
      {
        "tier": 3,
        "title": "Cấp 3: Chỉ dẫn chi tiết & Lưu ý bẫy",
        "content": "Quãng đường trong khoảng thời gian $\\Delta t$ thứ $n$ là: $\\Delta s_n = \\frac{1}{2}a(2n - 1)(\\Delta t)^2$. ĐIỀU KIỆN: Chỉ đúng khi vật bắt đầu từ trạng thái nghỉ ($v_0 = 0$)!"
      }
    ]
  },
  "DANG_10_1": {
    "dang": "DANG_10_1",
    "name": "Khái niệm rơi tự do, đặc điểm gia tốc rơi tự do g",
    "bai": 10,
    "misconception": "MIS_10_1",
    "needsReview": true,
    "hints": [
      {
        "tier": 1,
        "title": "Cấp 1: Bản chất vật lí & Định hướng",
        "content": "Rơi tự do là sự rơi chỉ dưới tác dụng của trọng lực."
      },
      {
        "tier": 2,
        "title": "Cấp 2: Công thức & Hệ thống tọa độ",
        "content": "Đặc điểm: Phương thẳng đứng, chiều từ trên xuống dưới, là chuyển động thẳng nhanh dần đều với gia tốc $a = g$."
      },
      {
        "tier": 3,
        "title": "Cấp 3: Chỉ dẫn chi tiết & Lưu ý bẫy",
        "content": "Tại cùng một nơi trên Trái Đất và ở gần mặt đất, mọi vật rơi tự do với cùng gia tốc $g$. Khối lượng vật nặng hay nhẹ không ảnh hưởng đến gia tốc rơi tự do."
      }
    ]
  },
  "DANG_10_2": {
    "dang": "DANG_10_2",
    "name": "Yếu tố ảnh hưởng: Lực cản không khí, ống Newton",
    "bai": 10,
    "misconception": "MIS_10_2",
    "needsReview": true,
    "hints": [
      {
        "tier": 1,
        "title": "Cấp 1: Bản chất vật lí & Định hướng",
        "content": "Trong không khí, các vật rơi nhanh chậm khác nhau chủ yếu do độ lớn của lực cản không khí tác dụng lên vật."
      },
      {
        "tier": 2,
        "title": "Cấp 2: Công thức & Hệ thống tọa độ",
        "content": "Nếu hút hết không khí trong ống Newton (áp suất $p \\approx 0$), lông vũ và hòn bi rơi nhanh như nhau vì đều chỉ chịu trọng lực ($a = g$)."
      },
      {
        "tier": 3,
        "title": "Cấp 3: Chỉ dẫn chi tiết & Lưu ý bẫy",
        "content": "Khi rơi trong không khí đến tốc độ giới hạn (lực cản bằng trọng lực: $F_c = P$), vật sẽ chuyển động thẳng đều với vận tốc không đổi."
      }
    ]
  },
  "DANG_10_3A": {
    "dang": "DANG_10_3A",
    "name": "Rơi tự do: Vận tốc tức thời và vận tốc chạm đất ($v = gt, v = \sqrt{2gh}$)",
    "bai": 10,
    "misconception": "MIS_10_3",
    "needsReview": true,
    "hints": [
      {
        "tier": 1,
        "title": "Cấp 1: Bản chất vật lí & Định hướng",
        "content": "Chuyển động rơi tự do không vận tốc đầu ($v_0 = 0$) với gia tốc $a = g$."
      },
      {
        "tier": 2,
        "title": "Cấp 2: Công thức & Hệ thống tọa độ",
        "content": "Công thức vận tốc tức thời: $v = gt$. Công thức liên hệ vận tốc và độ cao rơi: $v = \\sqrt{2gh}$."
      },
      {
        "tier": 3,
        "title": "Cấp 3: Chỉ dẫn chi tiết & Lưu ý bẫy",
        "content": "Nếu biết $t \\implies v = gt$. Nếu biết độ cao $h \\implies v = \\sqrt{2gh}$. Lưu ý lấy đúng giá trị $g$ theo đề bài ($g = 10$ hoặc $9,8\\text{ m/s}^2$)."
      }
    ]
  },
  "DANG_10_3B": {
    "dang": "DANG_10_3B",
    "name": "Rơi tự do: Thời gian rơi và độ cao ($h = \\frac{1}{2}gt^2, t = \\sqrt{\\frac{2h}{g}}$)",
    "bai": 10,
    "misconception": "MIS_10_3",
    "needsReview": true,
    "hints": [
      {
        "tier": 1,
        "title": "Cấp 1: Bản chất vật lí & Định hướng",
        "content": "Mối quan hệ hàm số giữa độ cao rơi $h$ và thời gian rơi $t$."
      },
      {
        "tier": 2,
        "title": "Cấp 2: Công thức & Hệ thống tọa độ",
        "content": "Công thức độ cao rơi: $h = \\frac{1}{2}gt^2$. Thời gian rơi chạm đất: $t = \\sqrt{\\frac{2h}{g}}$."
      },
      {
        "tier": 3,
        "title": "Cấp 3: Chỉ dẫn chi tiết & Lưu ý bẫy",
        "content": "Nếu biết $t \\implies h = \\frac{1}{2}gt^2$. Nếu biết $h \\implies t = \\sqrt{\\frac{2h}{g}}$. Thời gian rơi tỉ lệ với căn bậc hai của độ cao $\\sqrt{h}$."
      }
    ]
  },
  "DANG_10_3C": {
    "dang": "DANG_10_3C",
    "name": "Rơi tự do: Hai vật thả rơi cách nhau thời gian $\Delta t$",
    "bai": 10,
    "misconception": "MIS_10_4",
    "needsReview": true,
    "hints": [
      {
        "tier": 1,
        "title": "Cấp 1: Bản chất vật lí & Định hướng",
        "content": "Bài toán hai vật thả rơi tự do cách nhau khoảng thời gian $\\Delta t$."
      },
      {
        "tier": 2,
        "title": "Cấp 2: Công thức & Hệ thống tọa độ",
        "content": "Chọn gốc thời gian khi thả vật 1. Khi đó tọa độ vật 1: $y_1 = \\frac{1}{2}gt^2$; vật 2 được thả sau $\\Delta t$ nên tọa độ: $y_2 = \\frac{1}{2}g(t - \\Delta t)^2$ (với $t \\ge \\Delta t$)."
      },
      {
        "tier": 3,
        "title": "Cấp 3: Chỉ dẫn chi tiết & Lưu ý bẫy",
        "content": "Khoảng cách giữa hai vật tại thời điểm $t$: $\\Delta y = y_1 - y_2 = g\\Delta t(t - 0,5\\Delta t)$. Khoảng cách này tăng tuyến tính theo thời gian!"
      }
    ]
  },
  "DANG_10_4": {
    "dang": "DANG_10_4",
    "name": "Quãng đường trong giây thứ n / giây cuối cùng; Ném thẳng đứng",
    "bai": 10,
    "misconception": "MIS_10_4",
    "needsReview": true,
    "hints": [
      {
        "tier": 1,
        "title": "Cấp 1: Bản chất vật lí & Định hướng",
        "content": "Quãng đường đi được trong giây thứ $n$ là hiệu số quãng đường sau $n$ giây và sau $(n - 1)$ giây."
      },
      {
        "tier": 2,
        "title": "Cấp 2: Công thức & Hệ thống tọa độ",
        "content": "Quãng đường trong giây thứ $n$: $\\Delta h_n = h(n) - h(n - 1) = \\frac{1}{2}gn^2 - \\frac{1}{2}g(n-1)^2 = g(n - 0,5)$. Ném thẳng đứng lên: $v_y = v_0 - gt$; $H_{\\max} = \\frac{v_0^2}{2g}$."
      },
      {
        "tier": 3,
        "title": "Cấp 3: Chỉ dẫn chi tiết & Lưu ý bẫy",
        "content": "Quãng đường trong 1 giây cuối cùng trước khi chạm đất: $\\Delta h_{\\text{cuối}} = g(t_{\\text{tổng}} - 0,5)$. Thay số giải phương trình bậc nhất tìm tổng thời gian $t_{\\text{tổng}}$."
      }
    ]
  },
  "DANG_11_1": {
    "dang": "DANG_11_1",
    "name": "Dụng cụ và nguyên lí đo gia tốc rơi tự do",
    "bai": 11,
    "misconception": "MIS_11_1",
    "needsReview": true,
    "hints": [
      {
        "tier": 1,
        "title": "Cấp 1: Bản chất vật lí & Định hướng",
        "content": "Nắm vững nguyên lí và chức năng các bộ phận trong thí nghiệm đo gia tốc rơi tự do."
      },
      {
        "tier": 2,
        "title": "Cấp 2: Công thức & Hệ thống tọa độ",
        "content": "Nam châm điện giữ và thả bi không vận tốc đầu; Cổng quang điện cảm biến ngắt chùm hồng ngoại để đóng/ngắt mạch đo thời gian; Đồng hồ hiện số đo khoảng thời gian chắn sáng."
      },
      {
        "tier": 3,
        "title": "Cấp 3: Chỉ dẫn chi tiết & Lưu ý bẫy",
        "content": "Khoảng cách giữa 2 cổng quang không nên quá nhỏ để giảm sai số tương đối của phép đo thời gian và khoảng cách."
      }
    ]
  },
  "DANG_11_2": {
    "dang": "DANG_11_2",
    "name": "Xử lí số liệu bảng đo, tính giá trị trung bình g_tb",
    "bai": 11,
    "misconception": "MIS_11_2",
    "needsReview": true,
    "hints": [
      {
        "tier": 1,
        "title": "Cấp 1: Bản chất vật lí & Định hướng",
        "content": "Xử lí bảng số liệu đo lặp lại nhiều lần trong phòng thí nghiệm."
      },
      {
        "tier": 2,
        "title": "Cấp 2: Công thức & Hệ thống tọa độ",
        "content": "Thời gian trung bình: $\\bar{t} = \\frac{t_1 + t_2 + ... + t_n}{n}$. Gia tốc trung bình: $\\bar{g} = \\frac{2\\bar{s}}{\\bar{t}^2}$."
      },
      {
        "tier": 3,
        "title": "Cấp 3: Chỉ dẫn chi tiết & Lưu ý bẫy",
        "content": "Tính toán cẩn thận số chữ số có nghĩa theo quy tắc làm tròn số liệu thực nghiệm. Giá trị chuẩn quanh $9,80\\text{ m/s}^2$."
      }
    ]
  },
  "DANG_11_3": {
    "dang": "DANG_11_3",
    "name": "Xử lí sai số tuyệt đối, sai số tỉ đối ($\delta g = \delta s + 2\delta t$)",
    "bai": 11,
    "misconception": "MIS_11_3",
    "needsReview": true,
    "hints": [
      {
        "tier": 1,
        "title": "Cấp 1: Bản chất vật lí & Định hướng",
        "content": "Xử lí sai số dụng cụ, sai số tuyệt đối và lan truyền sai số gián tiếp."
      },
      {
        "tier": 2,
        "title": "Cấp 2: Công thức & Hệ thống tọa độ",
        "content": "Sai số tỉ đối: $\\delta g = \\delta s + 2\\delta t$ với $\\delta s = \\frac{\\Delta \\bar{s}}{\\bar{s}}$ và $\\delta t = \\frac{\\Delta \\bar{t}}{\\bar{t}}$. Sai số tuyệt đối: $\\Delta \\bar{g} = \\bar{g} \\cdot \\delta g$."
      },
      {
        "tier": 3,
        "title": "Cấp 3: Chỉ dẫn chi tiết & Lưu ý bẫy",
        "content": "LƯU Ý: Kí hiệu $\\delta$ là sai số TỈ ĐỐI (tính bằng % hoặc tỉ số). Phải nhân 2 ở số hạng sai số thời gian vì $g$ tỉ lệ với $\\frac{1}{t^2}$."
      }
    ]
  },
  "DANG_12_1": {
    "dang": "DANG_12_1",
    "name": "Tính chất chuyển động thành phần trên Ox và Oy",
    "bai": 12,
    "misconception": "MIS_12_1",
    "needsReview": true,
    "hints": [
      {
        "tier": 1,
        "title": "Cấp 1: Bản chất vật lí & Định hướng",
        "content": "Nguyên lí độc lập chuyển động: Chuyển động ném là sự kết hợp đồng thời của 2 chuyển động thành phần độc lập trên 2 trục $Ox$ và $Oy$."
      },
      {
        "tier": 2,
        "title": "Cấp 2: Công thức & Hệ thống tọa độ",
        "content": "Theo phương ngang $Ox$: Không có gia tốc ($a_x = 0$), vật chuyển động thẳng đều với $v_x = v_0 \\cos\\alpha$. Theo phương đứng $Oy$: Gia tốc trọng trường $a_y = -g$ (hoặc $+g$), chuyển động biến đổi đều."
      },
      {
        "tier": 3,
        "title": "Cấp 3: Chỉ dẫn chi tiết & Lưu ý bẫy",
        "content": "Vectơ vận tốc toàn phần $\\vec{v} = \\vec{v}_x + \\vec{v}_y$ luôn tiếp tuyến với quỹ đạo tại mọi điểm. Độ lớn: $v = \\sqrt{v_x^2 + v_y^2}$."
      }
    ]
  },
  "DANG_12_2A": {
    "dang": "DANG_12_2A",
    "name": "Ném ngang: Thời gian rơi và phương trình quỹ đạo (nhánh parabol)",
    "bai": 12,
    "misconception": "MIS_12_2",
    "needsReview": true,
    "hints": [
      {
        "tier": 1,
        "title": "Cấp 1: Bản chất vật lí & Định hướng",
        "content": "Ném ngang từ độ cao $h$. Trục $Ox$ nằm ngang cùng chiều $v_0$, trục $Oy$ thẳng đứng hướng xuống."
      },
      {
        "tier": 2,
        "title": "Cấp 2: Công thức & Hệ thống tọa độ",
        "content": "Phương trình chuyển động: $x = v_0 t$; $y = \\frac{1}{2}gt^2$. Thời gian rơi chạm đất: $t = \\sqrt{\\frac{2h}{g}}$. Phương trình quỹ đạo: $y = \\frac{g}{2v_0^2}x^2$ (nhánh parabol)."
      },
      {
        "tier": 3,
        "title": "Cấp 3: Chỉ dẫn chi tiết & Lưu ý bẫy",
        "content": "Thời gian bay chạm đất $t = \\sqrt{\\frac{2h}{g}}$ hoàn toàn không phụ thuộc vào vận tốc ném $v_0$, chỉ phụ thuộc độ cao ném $h$."
      }
    ]
  },
  "DANG_12_2B": {
    "dang": "DANG_12_2B",
    "name": "Ném ngang: Tính tầm xa thực tế $L = v_0\\sqrt{\\frac{2h}{g}}$",
    "bai": 12,
    "misconception": "MIS_12_3",
    "needsReview": true,
    "hints": [
      {
        "tier": 1,
        "title": "Cấp 1: Bản chất vật lí & Định hướng",
        "content": "Tầm xa $L$ là khoảng cách nằm ngang cực đại từ vị trí ném đến điểm chạm đất."
      },
      {
        "tier": 2,
        "title": "Cấp 2: Công thức & Hệ thống tọa độ",
        "content": "Công thức tầm xa ném ngang: $L = x_{\\max} = v_0 t_{\\text{bay}} = v_0 \\sqrt{\\frac{2h}{g}}$."
      },
      {
        "tier": 3,
        "title": "Cấp 3: Chỉ dẫn chi tiết & Lưu ý bẫy",
        "content": "Thay số đúng đơn vị chuẩn (m, m/s). Nếu đề cho $L$ và $h \\implies$ tính $v_0 = \\frac{L}{\\sqrt{2h/g}} = L \\sqrt{\\frac{g}{2h}}$."
      }
    ]
  },
  "DANG_12_2C": {
    "dang": "DANG_12_2C",
    "name": "Ném ngang: Tỉ lệ tầm xa khi thay đổi $ hoặc $",
    "bai": 12,
    "misconception": "MIS_12_3",
    "needsReview": true,
    "hints": [
      {
        "tier": 1,
        "title": "Cấp 1: Bản chất vật lí & Định hướng",
        "content": "Bài toán tỉ lệ tầm xa khi thay đổi thông số ban đầu $v_0$ hoặc $h$."
      },
      {
        "tier": 2,
        "title": "Cấp 2: Công thức & Hệ thống tọa độ",
        "content": "Từ $L = v_0 \\sqrt{\\frac{2h}{g}} \\implies$ Tầm xa $L$ tỉ lệ thuận với $v_0$ và tỉ lệ thuận với căn bậc hai của $h$ ($\\sqrt{h}$)."
      },
      {
        "tier": 3,
        "title": "Cấp 3: Chỉ dẫn chi tiết & Lưu ý bẫy",
        "content": "Nếu tăng $v_0$ lên $k$ lần thì $L$ tăng $k$ lần. Nếu tăng độ cao $h$ lên 4 lần thì $L$ chỉ tăng $\\sqrt{4} = 2$ lần."
      }
    ]
  },
  "DANG_12_3": {
    "dang": "DANG_12_3",
    "name": "Ném ngang: Vận tốc chạm đất ($v = \sqrt{v_x^2 + v_y^2}$) và góc chạm",
    "bai": 12,
    "misconception": "MIS_12_2",
    "needsReview": true,
    "hints": [
      {
        "tier": 1,
        "title": "Cấp 1: Bản chất vật lí & Định hướng",
        "content": "Vận tốc toàn phần của vật ném ngang ngay trước khi chạm đất."
      },
      {
        "tier": 2,
        "title": "Cấp 2: Công thức & Hệ thống tọa độ",
        "content": "Các thành phần vận tốc khi chạm đất: $v_x = v_0$ (không đổi), $v_y = gt = \\sqrt{2gh}$. Vận tốc toàn phần: $v = \\sqrt{v_x^2 + v_y^2} = \\sqrt{v_0^2 + 2gh}$."
      },
      {
        "tier": 3,
        "title": "Cấp 3: Chỉ dẫn chi tiết & Lưu ý bẫy",
        "content": "Góc nghiêng của vectơ vận tốc so với phương ngang: $\\tan\\theta = \\frac{v_y}{v_x} = \\frac{\\sqrt{2gh}}{v_0}$."
      }
    ]
  },
  "DANG_12_4": {
    "dang": "DANG_12_4",
    "name": "Ném xiên: Thời gian bay, tầm bay cao cực đại $H_{\\max}$",
    "bai": 12,
    "misconception": "MIS_12_4",
    "needsReview": true,
    "hints": [
      {
        "tier": 1,
        "title": "Cấp 1: Bản chất vật lí & Định hướng",
        "content": "Ném xiên góc $\\alpha$ so với phương ngang. Trục $Ox$ nằm ngang, trục $Oy$ thẳng đứng hướng lên."
      },
      {
        "tier": 2,
        "title": "Cấp 2: Công thức & Hệ thống tọa độ",
        "content": "Thời gian lên đỉnh: $t_{\\text{đỉnh}} = \\frac{v_0 \\sin\\alpha}{g}$. Tổng thời gian bay: $t_{\\text{bay}} = \\frac{2v_0 \\sin\\alpha}{g}$. Tầm bay cao cực đại: $H_{\\max} = \\frac{v_0^2 \\sin^2\\alpha}{2g}$."
      },
      {
        "tier": 3,
        "title": "Cấp 3: Chỉ dẫn chi tiết & Lưu ý bẫy",
        "content": "Tại điểm cao nhất của quỹ đạo: $v_y = 0$ nhưng vận tốc toàn phần $v = v_x = v_0 \\cos\\alpha$ khác 0 (không bao giờ bằng 0)."
      }
    ]
  },
  "DANG_12_5": {
    "dang": "DANG_12_5",
    "name": "Ném xiên: Tầm xa cực đại $L_{\max}$ (góc $45^\circ$) và cặp góc phụ nhau",
    "bai": 12,
    "misconception": "MIS_12_3",
    "needsReview": true,
    "hints": [
      {
        "tier": 1,
        "title": "Cấp 1: Bản chất vật lí & Định hướng",
        "content": "Tầm xa ném xiên và các quy luật đặc biệt khi ném và chạm cùng độ cao."
      },
      {
        "tier": 2,
        "title": "Cấp 2: Công thức & Hệ thống tọa độ",
        "content": "Công thức tầm xa ném xiên: $L = \\frac{v_0^2 \\sin 2\\alpha}{g}$. Tầm xa đạt cực đại khi $\\sin 2\\alpha = 1 \\implies \\alpha = 45^\\circ$: $L_{\\max} = \\frac{v_0^2}{g}$."
      },
      {
        "tier": 3,
        "title": "Cấp 3: Chỉ dẫn chi tiết & Lưu ý bẫy",
        "content": "Hai góc ném phụ nhau ($\\alpha_1 + \\alpha_2 = 90^\\circ$, ví dụ $30^\\circ$ và $60^\\circ$) cho cùng một tầm xa vì $\\sin(2\\alpha_1) = \\sin(180^\\circ - 2\\alpha_2) = \\sin(2\\alpha_2)$. ĐIỀU KIỆN: Chỉ đúng khi ném và chạm cùng mặt phẳng ngang, bỏ qua lực cản."
      }
    ]
  }
};

  console.log('[PhysicsHints] Loaded successfully: 29 hint templates across 29 types.');
})();
