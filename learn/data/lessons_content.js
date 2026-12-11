// learn/data/lessons_content.js
// Core Pedagogical Concepts for Physics 10 (Bài 8 - 12 GDPT 2018)
// Authored by AI Web Engineer & Physics Teacher

(function() {
  'use strict';

  window.PHYSICS_LESSONS_CONTENT = {
    8: {
      id: 8,
      title: "Bài 8: Chuyển động biến đổi. Gia tốc",
      subtitle: "Bản chất của sự thay đổi vận tốc theo thời gian",
      icon: "zap",
      color: "amber",
      objectives: [
        "Hiểu bản chất gia tốc là đại lượng vectơ đặc trưng cho tốc độ biến thiên của vận tốc theo thời gian.",
        "Phân biệt rõ ràng giữa vận tốc tức thời và gia tốc (gia tốc lớn không có nghĩa là đang chạy nhanh).",
        "Xác định đúng dấu của gia tốc và vận tốc: a · v > 0 là nhanh dần đều, a · v < 0 là chậm dần đều."
      ],
      coreConcept: `
        <div class="space-y-4 text-slate-700 leading-relaxed text-sm">
          <div class="p-4 bg-amber-50 rounded-2xl border border-amber-200">
            <h4 class="font-bold text-amber-950 text-base mb-1">💡 Bản chất cốt lõi: Gia tốc không phải là vận tốc!</h4>
            <p>Học sinh thường hay nhầm: <em>"Vật có gia tốc lớn nghĩa là vật đang chuyển động rất nhanh"</em>. Đây là một quan niệm hoàn toàn sai lầm!</p>
            <p class="mt-2"><strong>Gia tốc ($a$)</strong> chỉ đo lường xem <em>vận tốc biến thiên nhanh hay chậm</em> trong mỗi giây. Một chiếc siêu xe F1 đang đứng yên ở vạch xuất phát ($v = 0$) nhưng vừa nhấn ga thì gia tốc có thể lên tới $15\\text{ m/s}^2$. Ngược lại, một chiếc máy bay chở khách đang bay đều ở độ cao 10.000 m với tốc độ kinh hoàng $900\\text{ km/h}$ ($250\\text{ m/s}$) thì gia tốc lại bằng đúng $0\\text{ m/s}^2$.</p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="p-4 bg-white rounded-2xl border border-slate-200 shadow-xs">
              <h5 class="font-bold text-blue-900 mb-1">1. Định nghĩa vectơ gia tốc</h5>
              <p>$$\\vec{a} = \\frac{\\Delta \\vec{v}}{\\Delta t} = \\frac{\\vec{v} - \\vec{v}_0}{t - t_0}$$</p>
              <p class="text-xs text-slate-600 mt-2">Đơn vị SI chuẩn là mét trên giây bình phương ($\\text{m/s}^2$). Ý nghĩa: Gia tốc $a = 2\\text{ m/s}^2$ nghĩa là sau mỗi 1 giây, vận tốc tăng thêm $2\\text{ m/s}$.</p>
            </div>
            <div class="p-4 bg-white rounded-2xl border border-slate-200 shadow-xs">
              <h5 class="font-bold text-purple-900 mb-1">2. Quy tắc dấu $a$ và $v$</h5>
              <p>Chọn chiều dương theo chiều chuyển động ($v > 0$):</p>
              <ul class="text-xs space-y-1.5 mt-2">
                <li><span class="font-bold text-emerald-600">Nhanh dần đều:</span> $\\vec{a}$ cùng chiều $\\vec{v} \\implies a \\cdot v > 0$ (với $v > 0$ thì $a > 0$).</li>
                <li><span class="font-bold text-rose-600">Chậm dần đều:</span> $\\vec{a}$ ngược chiều $\\vec{v} \\implies a \\cdot v < 0$ (với $v > 0$ thì $a < 0$).</li>
              </ul>
            </div>
          </div>

          <div class="p-4 bg-rose-50 rounded-2xl border border-rose-200">
            <h5 class="font-bold text-rose-950 text-xs uppercase tracking-wider mb-1">⚠️ Cảnh báo bẫy thi thường gặp</h5>
            <p class="text-xs text-rose-900 leading-normal">
              1. <em>Đổi hướng chuyển động mà tốc độ không đổi:</em> Vận tốc là vectơ. Khi vật đổi hướng (ví dụ đập bóng vào tường bật ngược lại), $\\Delta \\vec{v} = \\vec{v} - \\vec{v}_0 \\neq \\vec{0}$, vẫn có gia tốc biến thiên hướng!<br>
              2. <em>Dừng lại trong tích tắc ($v = 0$):</em> Khi ném bóng lên cao, tại điểm cao nhất bóng dừng lại $v = 0$ nhưng gia tốc vẫn là $g \\neq 0$. Vận tốc bằng 0 không đồng nghĩa gia tốc bằng 0!
            </p>
          </div>
        </div>
      `,
      keyFormulas: [
        { name: "Gia tốc trung bình", formula: "$a = \\frac{\\Delta v}{\\Delta t} = \\frac{v - v_0}{t}$" },
        { name: "Điều kiện nhanh dần đều", formula: "$a \\cdot v > 0 \\quad (\\vec{a} \\uparrow\\uparrow \\vec{v})$" },
        { name: "Điều kiện chậm dần đều", formula: "$a \\cdot v < 0 \\quad (\\vec{a} \\uparrow\\downarrow \\vec{v})$" }
      ],
      simId: "sim1",
      simTitle: "Mô phỏng 1: Khảo sát Vectơ Gia tốc & Vận tốc xe chạy",
      misconceptionCodes: ["MIS_8_1", "MIS_8_2", "MIS_8_3", "MIS_8_4"]
    },

    9: {
      id: 9,
      title: "Bài 9: Chuyển động thẳng biến đổi đều",
      subtitle: "Bộ 4 phương trình động học & Phân tích đồ thị vận tốc – thời gian",
      icon: "activity",
      color: "blue",
      objectives: [
        "Vận dụng thuần thục bộ phương trình vận tốc, độ dịch chuyển và hệ thức độc lập thời gian.",
        "Phân biệt bản chất giữa độ dịch chuyển d và quãng đường s khi xe có phanh đổi chiều.",
        "Đọc hiểu đồ thị vận tốc – thời gian (v - t): độ dốc là gia tốc, diện tích hình phẳng là độ dịch chuyển.",
        "Hiểu quy luật số lẻ Galileo 1:3:5:7 trong các khoảng thời gian liên tiếp xuất phát từ nghỉ."
      ],
      coreConcept: `
        <div class="space-y-4 text-slate-700 leading-relaxed text-sm">
          <div class="p-4 bg-blue-50 rounded-2xl border border-blue-200">
            <h4 class="font-bold text-blue-950 text-base mb-1">💡 Bản chất cốt lõi: Độ dịch chuyển d khác Quãng đường s thế nào?</h4>
            <p>Trong chuyển động thẳng một chiều không đổi hướng, quãng đường $s$ bằng độ dịch chuyển $d$. Nhưng nếu xe đi tới rồi lùi lại, hoặc phanh xe trượt lùi: <strong>Độ dịch chuyển $d$</strong> là vectơ nối điểm đầu đến điểm cuối ($d = x - x_0$, có thể âm, dương hoặc bằng 0); còn <strong>quãng đường $s$</strong> là tổng chiều dài đường đi (luôn dương và luôn tăng tích lũy).</p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="p-4 bg-white rounded-2xl border border-slate-200 shadow-xs">
              <h5 class="font-bold text-slate-900 mb-1">1. Bộ phương trình chuẩn</h5>
              <ul class="text-xs space-y-1.5">
                <li>Vận tốc: $v = v_0 + at$</li>
                <li>Độ dịch chuyển: $d = v_0 t + \\frac{1}{2}at^2$</li>
                <li>Tọa độ: $x = x_0 + v_0 t + \\frac{1}{2}at^2$</li>
                <li>Hệ thức độc lập: $v^2 - v_0^2 = 2ad$</li>
              </ul>
            </div>
            <div class="p-4 bg-white rounded-2xl border border-slate-200 shadow-xs">
              <h5 class="font-bold text-slate-900 mb-1">2. Giải mã Đồ thị $(v - t)$</h5>
              <p class="text-xs text-slate-600 mb-2">Đồ thị vận tốc – thời gian là công cụ mạnh nhất của Động học:</p>
              <ul class="text-xs space-y-1.5">
                <li><strong>Độ dốc (Slope):</strong> Cho biết gia tốc $a = \\frac{\\Delta v}{\\Delta t}$. Đường dốc lên $a > 0$, dốc xuống $a < 0$, nằm ngang $a = 0$.</li>
                <li><strong>Diện tích (Area):</strong> Diện tích hình giới hạn bởi đồ thị và trục thời gian $Ot$ chính là độ dịch chuyển $d$.</li>
              </ul>
            </div>
          </div>

          <div class="p-4 bg-emerald-50 rounded-2xl border border-emerald-200">
            <h5 class="font-bold text-emerald-950 text-xs uppercase tracking-wider mb-1">🌟 Phát hiện vĩ đại của Galileo: Tỉ lệ 1:3:5:7</h5>
            <p class="text-xs text-emerald-900">
              Galileo Galilei thả hòn bi lăn không vận tốc đầu ($v_0 = 0$) trên máng nghiêng. Ông nhận thấy: Trong các khoảng thời gian bằng nhau liên tiếp $\\Delta t$, quãng đường bi lăn được tỉ lệ với các số lẻ liên tiếp:
              $$\\Delta s_1 : \\Delta s_2 : \\Delta s_3 : \\Delta s_4 = 1 : 3 : 5 : 7$$
              <em>Lưu ý bắt buộc:</em> Quy luật này chỉ đúng khi bắt đầu từ trạng thái nghỉ ($v_0 = 0$)!
            </p>
          </div>
        </div>
      `,
      keyFormulas: [
        { name: "Vận tốc tức thời", formula: "$v = v_0 + at$" },
        { name: "Độ dịch chuyển", formula: "$d = v_0 t + \\frac{1}{2}at^2$" },
        { name: "Hệ thức độc lập thời gian", formula: "$v^2 - v_0^2 = 2ad$" },
        { name: "Quãng đường phanh dừng hẳn", formula: "$s_{\\text{phanh}} = \\frac{v_0^2}{2|a|}$" },
        { name: "Tổng quãng đường dừng an toàn", formula: "$s_{\\text{tổng}} = v_0 t_{\\text{px}} + \\frac{v_0^2}{2|a|}$" }
      ],
      simId: "sim1",
      simTitle: "Mô phỏng 1: Khảo sát Chuyển động biến đổi đều & Đồ thị v - t",
      misconceptionCodes: ["MIS_9_1", "MIS_9_2", "MIS_9_3", "MIS_9_4", "MIS_9_5", "MIS_9_6"]
    },

    10: {
      id: 10,
      title: "Bài 10: Sự rơi tự do",
      subtitle: "Mọi vật trong chân không đều rơi như nhau dưới tác dụng của trọng lực",
      icon: "arrow-down-circle",
      color: "indigo",
      objectives: [
        "Hiểu bản chất rơi tự do là chuyển động chỉ dưới tác dụng của trọng lực (trong chân không).",
        "Hiểu vì sao trong không khí lông vũ rơi chậm hơn bi sắt (do lực cản, không phải do khối lượng).",
        "Vận dụng chính xác công thức rơi tự do không vận tốc đầu với quy ước trục Oy hướng xuống: a = +g.",
        "Mở rộng khảo sát ném thẳng đứng lên cao với trục Oy hướng lên: a = -g."
      ],
      coreConcept: `
        <div class="space-y-4 text-slate-700 leading-relaxed text-sm">
          <div class="p-4 bg-indigo-50 rounded-2xl border border-indigo-200">
            <h4 class="font-bold text-indigo-950 text-base mb-1">💡 Bản chất cốt lõi: Ống Newton và Sứ mệnh Apollo 15</h4>
            <p>Từ thời cổ đại, Aristotle tin rằng <em>"Vật càng nặng thì rơi càng nhanh"</em>. Quan niệm sai lầm này tồn tại gần 2000 năm cho đến khi Galileo và Isaac Newton dùng <strong>Ống Newton</strong> hút cạn không khí: Khi không còn lực cản, chiếc lông chim mỏng manh và hòn bi chì nặng trịch rơi chạm đáy ống <strong>hoàn toàn đồng thời</strong>!</p>
            <p class="mt-2 text-xs">Năm 1971, trên Mặt Trăng (nơi không có bầu khí quyển), phi hành gia David Scott (Apollo 15) đã thả rơi một chiếc búa địa chất nặng 1,32 kg và một chiếc lông chim ưng. Cả hai đã rơi với gia tốc $g_{\\text{Mặt Trăng}} \\approx 1,6\\text{ m/s}^2$ và chạm bề mặt cùng một lúc trước sự chứng kiến trực tiếp của hàng triệu người trên Trái Đất qua truyền hình.</p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="p-4 bg-white rounded-2xl border border-slate-200 shadow-xs">
              <h5 class="font-bold text-indigo-900 mb-1">1. Rơi tự do (Trục $Oy$ hướng xuống)</h5>
              <p class="text-xs text-slate-600 mb-2">Thả rơi từ vị trí $y_0 = 0$, $v_0 = 0$, $a_y = +g$:</p>
              <ul class="text-xs space-y-1.5">
                <li>Vận tốc: $v = gt$</li>
                <li>Độ cao / Tọa độ: $h = \\frac{1}{2}gt^2$</li>
                <li>Thời gian rơi: $t = \\sqrt{\\frac{2h}{g}}$</li>
                <li>Vận tốc chạm đất: $v = \\sqrt{2gh}$</li>
              </ul>
            </div>
            <div class="p-4 bg-white rounded-2xl border border-slate-200 shadow-xs">
              <h5 class="font-bold text-purple-900 mb-1">2. Ném thẳng đứng lên (Trục $Oy$ hướng lên)</h5>
              <p class="text-xs text-slate-600 mb-2">Ném từ mặt đất $y_0 = 0$, $v_0 > 0$, $a_y = -g$:</p>
              <ul class="text-xs space-y-1.5">
                <li>Vận tốc: $v_y = v_0 - gt$</li>
                <li>Tọa độ: $y = v_0 t - \\frac{1}{2}gt^2$</li>
                <li>Tại đỉnh: $v_y = 0 \\implies t_{\\text{lên}} = \\frac{v_0}{g}$</li>
                <li>Độ cao cực đại: $H_{\\max} = \\frac{v_0^2}{2g}$</li>
              </ul>
            </div>
          </div>
        </div>
      `,
      keyFormulas: [
        { name: "Thời gian rơi tự do", formula: "$t = \\sqrt{\\frac{2h}{g}}$" },
        { name: "Vận tốc chạm đất", formula: "$v = \\sqrt{2gh}$" },
        { name: "Quãng đường rơi giây thứ n", formula: "$\\Delta h_n = g\\left(n - \\frac{1}{2}\\right)$" },
        { name: "Độ cao ném thẳng đứng cực đại", formula: "$H_{\\max} = \\frac{v_0^2}{2g}$" }
      ],
      simId: "sim2",
      simTitle: "Mô phỏng 2: Ống chân không Newton & Rơi tự do đa thiên thể",
      misconceptionCodes: ["MIS_10_1", "MIS_10_2", "MIS_10_3", "MIS_10_4"]
    },

    11: {
      id: 11,
      title: "Bài 11: Thực hành đo gia tốc rơi tự do",
      subtitle: "Thao tác dụng cụ chuẩn xác, loại bỏ sai số ngẫu nhiên & xử lí số liệu khoa học",
      icon: "wrench",
      color: "emerald",
      objectives: [
        "Nắm chắc cấu tạo và nguyên lí của bộ thí nghiệm: nam châm điện, cổng quang điện, đồng hồ hiện số.",
        "Hiểu vì sao phải đo lặp lại nhiều lần để lấy giá trị trung bình triệt tiêu sai số ngẫu nhiên.",
        "Phân biệt chính xác giữa sai số tuyệt đối $\Delta g$ và sai số tỉ đối $\delta g$.",
        "Áp dụng thành thạo công thức lan truyền sai số tỉ đối: delta g = delta s + 2*delta t."
      ],
      coreConcept: `
        <div class="space-y-4 text-slate-700 leading-relaxed text-sm">
          <div class="p-4 bg-emerald-50 rounded-2xl border border-emerald-200">
            <h4 class="font-bold text-emerald-950 text-base mb-1">💡 Bản chất cốt lõi: Làm sao đo được $g$ chỉ với thước thẳng và đồng hồ?</h4>
            <p>Từ công thức rơi tự do $s = \\frac{1}{2}gt^2$, ta rút ra biểu thức gián tiếp để đo gia tốc rơi tự do:
            $$\\bar{g} = \\frac{2\\bar{s}}{\\bar{t}^2}$$
            Chỉ cần đo quãng đường rơi $s$ (bằng thước thẳng có ĐCNN 1 mm) và thời gian rơi $t$ qua cổng quang điện (bằng đồng hồ đo hiện số độ phân giải $0,001\\text{ s}$), ta hoàn toàn xác định được gia tốc trọng trường tại phòng học!</p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="p-4 bg-white rounded-2xl border border-slate-200 shadow-xs">
              <h5 class="font-bold text-emerald-900 mb-1">1. Dụng cụ thí nghiệm</h5>
              <ul class="text-xs space-y-1.5 text-slate-600">
                <li><strong>Nam châm điện:</strong> Giữ viên bi thép đứng yên và ngắt điện thả rơi không vận tốc đầu ($v_0 = 0$).</li>
                <li><strong>Cổng quang điện (Photogate):</strong> Cảm biến hồng ngoại, khi bi chắn chùm sáng sẽ kích hoạt đếm/dừng đồng hồ mà không gây ma sát cơ học.</li>
                <li><strong>Đồng hồ đo hiện số:</strong> Đo thời gian với độ chính xác mili-giây ($0,001\\text{ s}$).</li>
              </ul>
            </div>
            <div class="p-4 bg-white rounded-2xl border border-slate-200 shadow-xs">
              <h5 class="font-bold text-teal-900 mb-1">2. Quy tắc lan truyền sai số</h5>
              <p class="text-xs text-slate-600 mb-2">Vì $g = \\frac{2s}{t^2}$, sai số tỉ đối lan truyền theo quy tắc lũy thừa:</p>
              <p class="font-bold text-xs text-blue-900">$$\\delta g = \\delta s + 2\\delta t$$</p>
              <p class="text-[11px] text-slate-500 mt-1">Trong đó $\\delta s = \\frac{\\Delta \\bar{s}}{\\bar{s}}$, $\\delta t = \\frac{\\Delta \\bar{t}}{\\bar{t}}$. Sai số tuyệt đối của phép đo: $\\Delta \\bar{g} = \\bar{g} \\times \\delta g$.</p>
            </div>
          </div>
        </div>
      `,
      keyFormulas: [
        { name: "Gia tốc trung bình", formula: "$\\bar{g} = \\frac{2\\bar{s}}{\\bar{t}^2}$" },
        { name: "Sai số tỉ đối", formula: "$\\delta g = \\delta s + 2\\delta t = \\frac{\\Delta \\bar{s}}{\\bar{s}} + 2\\frac{\\Delta \\bar{t}}{\\bar{t}}$" },
        { name: "Sai số tuyệt đối", formula: "$\\Delta \\bar{g} = \\bar{g} \\times \\delta g$" },
        { name: "Cách ghi kết quả đo", formula: "$g = \\bar{g} \\pm \\Delta \\bar{g} \\quad (\\text{m/s}^2)$" }
      ],
      simId: "sim4",
      simTitle: "Mô phỏng 4: Phòng Thí nghiệm Ảo Đo Gia tốc Rơi tự do Cổng quang điện",
      misconceptionCodes: ["MIS_11_1", "MIS_11_2", "MIS_11_3"]
    },

    12: {
      id: 12,
      title: "Bài 12: Chuyển động ném",
      subtitle: "Phân tách chuyển động hai chiều độc lập: Ném ngang & Ném xiên",
      icon: "send",
      color: "rose",
      objectives: [
        "Nắm vững nguyên lí độc lập chuyển động: hợp thành từ chuyển động thẳng đều (Ox) và biến đổi đều (Oy).",
        "Hiểu vì sao thời gian rơi của ném ngang bằng đúng thời gian rơi tự do từ cùng độ cao.",
        "Thiết lập phương trình quỹ đạo parabol, tính tầm xa L và vận tốc chạm đất ném ngang.",
        "Hiểu quy luật tầm xa cực đại tại góc 45° và tính chất đối xứng hai góc ném phụ nhau (ném cùng độ cao)."
      ],
      coreConcept: `
        <div class="space-y-4 text-slate-700 leading-relaxed text-sm">
          <div class="p-4 bg-rose-50 rounded-2xl border border-rose-200">
            <h4 class="font-bold text-rose-950 text-base mb-1">💡 Bản chất cốt lõi: Thí nghiệm hai viên bi của Galileo</h4>
            <p>Nếu đồng thời thả một viên bi A rơi tự do và bắn một viên bi B theo phương nằm ngang từ cùng một độ cao: <strong>Cả hai viên bi sẽ chạm đất hoàn toàn cùng một lúc!</strong></p>
            <p class="mt-2 text-xs">Bởi vì theo phương thẳng đứng ($Oy$), cả hai vật đều có vận tốc ban đầu bằng 0 ($v_{0y} = 0$) và chịu cùng gia tốc trọng trường $a_y = +g$. Chuyển động nằm ngang ($Ox$) với vận tốc $v_0$ hoàn toàn không thể làm vật rơi chậm lại hay nhanh hơn!</p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="p-4 bg-white rounded-2xl border border-slate-200 shadow-xs">
              <h5 class="font-bold text-rose-900 mb-1">1. Ném ngang (Trục $Oy$ hướng xuống)</h5>
              <ul class="text-xs space-y-1.5 text-slate-600">
                <li>Ngang ($Ox$): $a_x = 0, v_x = v_0, x = v_0 t$</li>
                <li>Đứng ($Oy$): $a_y = +g, v_y = gt, y = \\frac{1}{2}gt^2$</li>
                <li>Thời gian chạm đất: $t = \\sqrt{\\frac{2h}{g}}$ (không phụ thuộc $v_0$)</li>
                <li>Tầm xa: $L = v_0 t = v_0\\sqrt{\\frac{2h}{g}}$</li>
                <li>Vận tốc chạm đất: $v = \\sqrt{v_x^2 + v_y^2} = \\sqrt{v_0^2 + 2gh}$</li>
              </ul>
            </div>
            <div class="p-4 bg-white rounded-2xl border border-slate-200 shadow-xs">
              <h5 class="font-bold text-purple-900 mb-1">2. Ném xiên (Trục $Oy$ hướng lên)</h5>
              <ul class="text-xs space-y-1.5 text-slate-600">
                <li>Ngang: $v_x = v_0\\cos\\alpha, x = (v_0\\cos\\alpha)t$</li>
                <li>Đứng: $v_y = v_0\\sin\\alpha - gt, y = (v_0\\sin\\alpha)t - \\frac{1}{2}gt^2$</li>
                <li>Tại đỉnh cao nhất: $v_y = 0$, nhưng $v = v_x = v_0\\cos\\alpha \\neq 0$</li>
                <li>Tầm cao: $H_{\\max} = \\frac{v_0^2\\sin^2\\alpha}{2g}$</li>
                <li>Tầm xa (cùng độ cao): $L = \\frac{v_0^2\\sin(2\\alpha)}{g}$ (đạt cực đại khi $\\alpha = 45^\\circ$)</li>
              </ul>
            </div>
          </div>
        </div>
      `,
      keyFormulas: [
        { name: "Thời gian bay ném ngang", formula: "$t = \\sqrt{\\frac{2h}{g}}$" },
        { name: "Tầm xa ném ngang", formula: "$L = v_0\\sqrt{\\frac{2h}{g}}$" },
        { name: "Vận tốc chạm đất ném ngang", formula: "$v = \\sqrt{v_0^2 + 2gh}$" },
        { name: "Tầm cao ném xiên", formula: "$H_{\\max} = \\frac{v_0^2\\sin^2\\alpha}{2g}$" },
        { name: "Tầm xa ném xiên cực đại (45°)", formula: "$L_{\\max} = \\frac{v_0^2}{g}$" }
      ],
      simId: "sim3",
      simTitle: "Mô phỏng 3: Pháo đài Thử nghiệm Quỹ đạo Chuyển động Ném (Ngang & Xiên)",
      misconceptionCodes: ["MIS_12_1", "MIS_12_2", "MIS_12_3", "MIS_12_4"]
    }
  };

  console.log('[LessonsContent] Loaded pedagogical content for Lessons 8, 9, 10, 11, 12.');
})();
