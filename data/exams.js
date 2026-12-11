// Ngân Hàng Đề Thi Toán 10: 10 Đề Ôn Tập HK I (1001-1010) + Tuần 22 (1011-1012) + Đề 1013 (40 câu)
window.EXAM_DATA = [
  {
    "code": "1001",
    "title": "ĐỀ ÔN TẬP HỌC KÌ I – TOÁN 10 (ĐỀ SỐ 01 • MÃ ĐỀ 1001)",
    "subject": "Toán 10",
    "grade": "10",
    "setName": "Ôn tập cuối học kì I",
    "number": 1,
    "timeMinutes": 90,
    "scoring": {
      "p1": 0.25,
      "p2": "bgd",
      "p2PerQ": 1,
      "p3": 0.5,
      "p4": 1
    },
    "part1": [
      {
        "id": 1,
        "libraryId": "226194",
        "level": "Nhận biết",
        "topic": "Mệnh đề",
        "question": "<div class=\"md-p\">Mệnh đề phủ định của mệnh đề $P$: \"$\\exists x\\in\\mathbb{R},\\ x^2-2x+3\\le 0$\" là</div>",
        "options": [
          "A. $\\forall x\\in\\mathbb{R},\\ x^2-2x+3\\ge 0$.",
          "B. $\\exists x\\in\\mathbb{R},\\ x^2-2x+3\\gt 0$.",
          "C. $\\forall x\\in\\mathbb{R},\\ x^2-2x+3\\gt 0$.",
          "D. $\\forall x\\in\\mathbb{R},\\ x^2-2x+3\\lt 0$."
        ],
        "answer": "C",
        "solution": "<div class=\"md-p\">Quy tắc phủ định: đổi \"$\\exists$\" thành \"$\\forall$\" và phủ định tính chất phía sau.<br>Phủ định của \"$\\le 0$\" là \"$\\gt 0$\" (không phải \"$\\ge 0$\").<br>Vậy $\\overline{P}$: \"$\\forall x\\in\\mathbb{R},\\ x^2-2x+3\\gt 0$\". Chọn <b>C</b>.</div><div class=\"md-p\"><i>Lưu ý:</i> Mệnh đề $\\overline{P}$ này là mệnh đề <b>đúng</b> vì $x^2-2x+3=(x-1)^2+2\\gt 0$ với mọi $x$.</div>"
      },
      {
        "id": 2,
        "libraryId": "696133",
        "level": "Thông hiểu",
        "topic": "Tập hợp – các phép toán trên tập hợp",
        "question": "<div class=\"md-p\">Cho hai tập hợp $A=[-2;5)$ và $B=(1;7]$. Tập hợp $A\\setminus B$ là</div>",
        "options": [
          "A. $[-2;1)$.",
          "B. $[-2;1]$.",
          "C. $(5;7]$.",
          "D. $(1;5)$."
        ],
        "answer": "B",
        "solution": "<div class=\"md-p\">$A\\setminus B$ gồm các phần tử thuộc $A$ nhưng <b>không</b> thuộc $B$.</div><ul class=\"md-list\"><li>$B=(1;7]$ không chứa số $1$ (ngoặc tròn), nên số $1$ <b>không</b> bị loại khỏi $A$.</li><li>Các số thuộc $(1;5)$ đều thuộc $B$ nên bị loại.</li></ul><div class=\"md-p\">Do đó $A\\setminus B=[-2;1]$. Chọn <b>B</b>.</div><div class=\"md-p\"><i>Sai lầm thường gặp:</i> chọn $[-2;1)$ vì quên rằng $1\\notin B$.</div>"
      },
      {
        "id": 3,
        "libraryId": "805855",
        "level": "Nhận biết",
        "topic": "Bất phương trình bậc nhất hai ẩn",
        "question": "<div class=\"md-p\">Cặp số $(x;y)$ nào sau đây là một nghiệm của bất phương trình $2x-3y+1\\gt 0$?</div>",
        "options": [
          "A. $(1;1)$.",
          "B. $(0;1)$.",
          "C. $(-1;0)$.",
          "D. $(2;1)$."
        ],
        "answer": "D",
        "solution": "<div class=\"md-p\">Thay từng cặp vào vế trái $2x-3y+1$:</div><ul class=\"md-list\"><li>$(1;1)$: $2-3+1=0$, không $\\gt 0$.</li><li>$(0;1)$: $0-3+1=-2\\lt 0$.</li><li>$(-1;0)$: $-2-0+1=-1\\lt 0$.</li><li>$(2;1)$: $4-3+1=2\\gt 0$ ✓.</li></ul><div class=\"md-p\">Chọn <b>D</b>.</div>"
      },
      {
        "id": 4,
        "libraryId": "255549",
        "level": "Thông hiểu",
        "topic": "Giá trị lượng giác của góc từ 0° đến 180°",
        "question": "<div class=\"md-p\">Cho góc $\\alpha$ thỏa mãn $90^\\circ\\lt \\alpha\\lt 180^\\circ$ và $\\sin\\alpha=\\dfrac35$. Giá trị của $\\cos\\alpha$ là</div>",
        "options": [
          "A. $\\dfrac45$.",
          "B. $-\\dfrac45$.",
          "C. $\\dfrac34$.",
          "D. $-\\dfrac34$."
        ],
        "answer": "B",
        "solution": "<div class=\"md-p\">Từ $\\sin^2\\alpha+\\cos^2\\alpha=1$ suy ra $\\cos^2\\alpha=1-\\dfrac{9}{25}=\\dfrac{16}{25}$, nên $\\cos\\alpha=\\pm\\dfrac45$.<br>Vì $\\alpha$ là góc tù ($90^\\circ\\lt \\alpha\\lt 180^\\circ$) nên $\\cos\\alpha\\lt 0$. Vậy $\\cos\\alpha=-\\dfrac45$. Chọn <b>B</b>.</div><div class=\"md-p\"><i>Lưu ý:</i> $\\dfrac34$ là giá trị $|\\tan\\alpha|$, không phải $\\cos\\alpha$.</div>"
      },
      {
        "id": 5,
        "libraryId": "125872",
        "level": "Nhận biết",
        "topic": "Vectơ – hai vectơ bằng nhau",
        "question": "<div class=\"md-p\">Cho hình bình hành $ABCD$ có tâm $O$ (tham khảo hình vẽ). Vectơ nào sau đây <b>bằng</b> vectơ $\\overrightarrow{AO}$?</div><div class=\"md-p\"><figure class=\"q-figure\"><img src=\"images/hk1/toan/toan-de01-p1c05.svg\" alt=\"Hình bình hành ABCD tâm O\"></figure></div>",
        "options": [
          "A. $\\overrightarrow{OA}$.",
          "B. $\\overrightarrow{CO}$.",
          "C. $\\overrightarrow{OC}$.",
          "D. $\\overrightarrow{BO}$."
        ],
        "answer": "C",
        "solution": "<div class=\"md-p\">Hai vectơ bằng nhau khi cùng hướng và cùng độ dài.<br>$O$ là trung điểm của $AC$ nên $AO=OC$, và hai vectơ $\\overrightarrow{AO}$, $\\overrightarrow{OC}$ cùng hướng (cùng đi từ phía $A$ sang phía $C$).<br>Vậy $\\overrightarrow{AO}=\\overrightarrow{OC}$. Chọn <b>C</b>.</div><ul class=\"md-list\"><li>$\\overrightarrow{OA}$, $\\overrightarrow{CO}$ ngược hướng với $\\overrightarrow{AO}$.</li><li>$\\overrightarrow{BO}$ nằm trên đường chéo $BD$, không cùng phương với $\\overrightarrow{AO}$.</li></ul>"
      },
      {
        "id": 6,
        "libraryId": "819911",
        "level": "Thông hiểu",
        "topic": "Tổng và hiệu của hai vectơ",
        "question": "<div class=\"md-p\">Cho tứ giác $ABCD$. Vectơ $\\overrightarrow{AB}+\\overrightarrow{CD}+\\overrightarrow{BC}$ bằng</div>",
        "options": [
          "A. $\\overrightarrow{AC}$.",
          "B. $\\vec 0$.",
          "C. $\\overrightarrow{DA}$.",
          "D. $\\overrightarrow{AD}$."
        ],
        "answer": "D",
        "solution": "<div class=\"md-p\">Đổi chỗ các vectơ (phép cộng vectơ có tính giao hoán) rồi dùng quy tắc ba điểm:<br><div class=\"math-display\">$$\\overrightarrow{AB}+\\overrightarrow{CD}+\\overrightarrow{BC}=\\left(\\overrightarrow{AB}+\\overrightarrow{BC}\\right)+\\overrightarrow{CD}=\\overrightarrow{AC}+\\overrightarrow{CD}=\\overrightarrow{AD}.$$</div><br>Chọn <b>D</b>.</div>"
      },
      {
        "id": 7,
        "libraryId": "816737",
        "level": "Thông hiểu",
        "topic": "Tích của vectơ với một số – trọng tâm",
        "question": "<div class=\"md-p\">Cho tam giác $ABC$ có trọng tâm $G$, $M$ là trung điểm của $BC$. Khẳng định nào sau đây <b>đúng</b>?</div>",
        "options": [
          "A. $\\overrightarrow{GB}+\\overrightarrow{GC}=\\overrightarrow{GM}$.",
          "B. $\\overrightarrow{AM}=-3\\overrightarrow{GM}$.",
          "C. $\\overrightarrow{GA}=2\\overrightarrow{GM}$.",
          "D. $\\overrightarrow{GB}+\\overrightarrow{GC}=-\\overrightarrow{GA}$."
        ],
        "answer": "D",
        "solution": "<ul class=\"md-list\"><li>Vì $G$ là trọng tâm: $\\overrightarrow{GA}+\\overrightarrow{GB}+\\overrightarrow{GC}=\\vec 0\\Rightarrow \\overrightarrow{GB}+\\overrightarrow{GC}=-\\overrightarrow{GA}$. Vậy <b>D đúng</b>.</li><li>A sai: theo quy tắc trung điểm $\\overrightarrow{GB}+\\overrightarrow{GC}=2\\overrightarrow{GM}$.</li><li>B sai: $\\overrightarrow{AM}$ và $\\overrightarrow{GM}$ cùng hướng, $AM=3GM$ nên $\\overrightarrow{AM}=3\\overrightarrow{GM}$.</li><li>C sai: $\\overrightarrow{GA}$ và $\\overrightarrow{GM}$ ngược hướng nên $\\overrightarrow{GA}=-2\\overrightarrow{GM}$.</li></ul>"
      },
      {
        "id": 8,
        "libraryId": "950421",
        "level": "Nhận biết",
        "topic": "Tọa độ của vectơ",
        "question": "<div class=\"md-p\">Trong mặt phẳng $Oxy$, cho $\\vec a=(2;-1)$ và $\\vec b=(-3;4)$. Tọa độ của vectơ $2\\vec a-\\vec b$ là</div>",
        "options": [
          "A. $(7;-6)$.",
          "B. $(1;2)$.",
          "C. $(-7;6)$.",
          "D. $(7;2)$."
        ],
        "answer": "A",
        "solution": "<div class=\"md-p\">$2\\vec a=(4;-2)$. Khi đó $2\\vec a-\\vec b=(4-(-3);\\,-2-4)=(7;-6)$. Chọn <b>A</b>.</div>"
      },
      {
        "id": 9,
        "libraryId": "909856",
        "level": "Thông hiểu",
        "topic": "Tích vô hướng – góc giữa hai vectơ",
        "question": "<div class=\"md-p\">Trong mặt phẳng $Oxy$, cho $\\vec u=(1;2)$ và $\\vec v=(-1;3)$. Góc giữa hai vectơ $\\vec u$ và $\\vec v$ bằng</div>",
        "options": [
          "A. $30^\\circ$.",
          "B. $60^\\circ$.",
          "C. $45^\\circ$.",
          "D. $135^\\circ$."
        ],
        "answer": "C",
        "solution": "<div class=\"md-p\">$\\vec u\\cdot\\vec v=1\\cdot(-1)+2\\cdot 3=5$; $|\\vec u|=\\sqrt{1+4}=\\sqrt5$; $|\\vec v|=\\sqrt{1+9}=\\sqrt{10}$.<br><div class=\"math-display\">$$\\cos(\\vec u,\\vec v)=\\frac{\\vec u\\cdot\\vec v}{|\\vec u|\\cdot|\\vec v|}=\\frac{5}{\\sqrt5\\cdot\\sqrt{10}}=\\frac{5}{\\sqrt{50}}=\\frac{5}{5\\sqrt2}=\\frac{\\sqrt2}{2}.$$</div><br>Suy ra $(\\vec u,\\vec v)=45^\\circ$. Chọn <b>C</b>.</div>"
      },
      {
        "id": 10,
        "libraryId": "951635",
        "level": "Thông hiểu",
        "topic": "Số gần đúng – quy tròn",
        "question": "<div class=\"md-p\">Số dân của một huyện được thống kê là $\\bar a=3\\,841\\,276\\pm 400$ (người). Số quy tròn của số gần đúng $a=3\\,841\\,276$ là</div>",
        "options": [
          "A. $3\\,841\\,300$.",
          "B. $3\\,840\\,000$.",
          "C. $3\\,841\\,000$.",
          "D. $3\\,842\\,000$."
        ],
        "answer": "C",
        "solution": "<div class=\"md-p\">Độ chính xác $d=400$ thuộc <b>hàng trăm</b>. Quy tắc: quy tròn số gần đúng đến hàng <b>lớn hơn liền kề</b> hàng của $d$, tức là <b>hàng nghìn</b>.<br>Chữ số hàng trăm của $3\\,841\\,276$ là $2\\lt 5$ nên giữ nguyên hàng nghìn: $3\\,841\\,000$. Chọn <b>C</b>.</div>"
      },
      {
        "id": 11,
        "libraryId": "417962",
        "level": "Thông hiểu",
        "topic": "Tứ phân vị",
        "question": "<div class=\"md-p\">Thời gian (phút) chạy hết một vòng sân của 10 học sinh được ghi lại:<br><div class=\"math-display\">$$5;\\ 7;\\ 8;\\ 6;\\ 9;\\ 7;\\ 10;\\ 4;\\ 8;\\ 6.$$</div><br>Tứ phân vị thứ nhất $Q_1$ của mẫu số liệu là</div>",
        "options": [
          "A. $5$.",
          "B. $5{,}5$.",
          "C. $6$.",
          "D. $7$."
        ],
        "answer": "C",
        "solution": "<div class=\"md-p\">Sắp xếp tăng dần: $4;\\ 5;\\ 6;\\ 6;\\ 7;\\ 7;\\ 8;\\ 8;\\ 9;\\ 10$ ($n=10$).</div><ul class=\"md-list\"><li>Trung vị $Q_2=\\dfrac{7+7}{2}=7$.</li><li>Nửa dưới (5 số đầu): $4;5;6;6;7$ → trung vị là $6$. Vậy $Q_1=6$. Chọn <b>C</b>.</li></ul>"
      },
      {
        "id": 12,
        "libraryId": "547869",
        "level": "Thông hiểu",
        "topic": "Khoảng tứ phân vị",
        "question": "<div class=\"md-p\">Với mẫu số liệu ở <b>Câu 11</b>, khoảng tứ phân vị $\\Delta_Q$ bằng</div>",
        "options": [
          "A. $2$.",
          "B. $3$.",
          "C. $6$.",
          "D. $4$."
        ],
        "answer": "A",
        "solution": "<div class=\"md-p\">Nửa trên (5 số cuối): $7;8;8;9;10$ → $Q_3=8$.<br>$\\Delta_Q=Q_3-Q_1=8-6=2$. Chọn <b>A</b>.<br><i>Lưu ý:</i> $6$ là khoảng biến thiên $R=10-4$, không phải khoảng tứ phân vị.</div>"
      }
    ],
    "part2": [
      {
        "id": 1,
        "libraryId": "950737",
        "level": "Thông hiểu → Vận dụng cao",
        "topic": "Hệ thức lượng trong tam giác (bài toán thực tế)",
        "question": "<div class=\"md-p\">Hai tàu $B$ và $C$ cùng xuất phát từ cảng $A$ lúc 7 giờ sáng, đi theo hai hướng tạo với nhau một góc $60^\\circ$. Tàu $B$ chạy với tốc độ 20 hải lí/giờ, tàu $C$ chạy với tốc độ 15 hải lí/giờ (tham khảo hình vẽ). Xét vị trí hai tàu lúc 9 giờ sáng.</div><div class=\"md-p\"><figure class=\"q-figure\"><img src=\"images/hk1/toan/toan-de01-p2c01.svg\" alt=\"Hai tàu xuất phát từ cảng A\"></figure></div>",
        "statements": [
          {
            "id": "a",
            "text": "Khoảng cách giữa hai tàu được tính theo công thức $BC^2=AB^2+AC^2-2\\cdot AB\\cdot AC\\cdot\\cos 60^\\circ$.",
            "answer": true,
            "solution": ""
          },
          {
            "id": "b",
            "text": "Lúc 9 giờ, hai tàu cách nhau hơn 37 hải lí.",
            "answer": false,
            "solution": ""
          },
          {
            "id": "c",
            "text": "Diện tích tam giác $ABC$ bằng $300\\sqrt3$ (hải lí²).",
            "answer": true,
            "solution": ""
          },
          {
            "id": "d",
            "text": "Khoảng cách ngắn nhất từ cảng $A$ đến đường thẳng nối hai tàu (lúc 9 giờ) xấp xỉ $28{,}8$ hải lí.",
            "answer": true,
            "solution": ""
          }
        ],
        "solution": "<div class=\"md-p\">Sau 2 giờ: $AB=20\\cdot 2=40$ (hải lí), $AC=15\\cdot2=30$ (hải lí), $\\widehat{BAC}=60^\\circ$.</div><div class=\"md-p\"><b>a) Đúng.</b> Đây là định lí côsin trong tam giác $ABC$ (cạnh $BC$ đối diện góc $A$).</div><div class=\"md-p\"><b>b) Sai.</b> $BC^2=40^2+30^2-2\\cdot40\\cdot30\\cdot\\dfrac12=1600+900-1200=1300\\Rightarrow BC=\\sqrt{1300}=10\\sqrt{13}\\approx 36{,}06$ hải lí $\\lt 37$.</div><div class=\"md-p\"><b>c) Đúng.</b> $S=\\dfrac12\\cdot AB\\cdot AC\\cdot\\sin A=\\dfrac12\\cdot 40\\cdot 30\\cdot\\dfrac{\\sqrt3}{2}=300\\sqrt3$ (hải lí²).</div><div class=\"md-p\"><b>d) Đúng.</b> Khoảng cách ngắn nhất từ $A$ đến đường thẳng $BC$ chính là đường cao $AH$:<br><div class=\"math-display\">$$AH=\\frac{2S}{BC}=\\frac{600\\sqrt3}{10\\sqrt{13}}=\\frac{60\\sqrt3}{\\sqrt{13}}\\approx 28{,}82\\ \\text{(hải lí)}.$$</div></div>"
      },
      {
        "id": 2,
        "libraryId": "287934",
        "level": "Thông hiểu → Vận dụng cao",
        "topic": "Tọa độ trong mặt phẳng",
        "question": "<div class=\"md-p\">Trong mặt phẳng $Oxy$, cho tam giác $ABC$ có $A(1;2)$, $B(-2;-1)$, $C(4;-3)$.</div>",
        "statements": [
          {
            "id": "a",
            "text": "$\\overrightarrow{AB}=(-3;-3)$.",
            "answer": true,
            "solution": ""
          },
          {
            "id": "b",
            "text": "Trọng tâm của tam giác $ABC$ là $G(3;-2)$.",
            "answer": false,
            "solution": ""
          },
          {
            "id": "c",
            "text": "$\\overrightarrow{AB}\\cdot\\overrightarrow{AC}=6$.",
            "answer": true,
            "solution": ""
          },
          {
            "id": "d",
            "text": "Điểm $M$ thuộc trục hoành sao cho $MA+MB$ nhỏ nhất có hoành độ bằng $1$.",
            "answer": false,
            "solution": ""
          }
        ],
        "solution": "<div class=\"md-p\"><b>a) Đúng.</b> $\\overrightarrow{AB}=(x_B-x_A;\\,y_B-y_A)=(-2-1;\\,-1-2)=(-3;-3)$.</div><div class=\"md-p\"><b>b) Sai.</b> $G\\left(\\dfrac{1+(-2)+4}{3};\\dfrac{2+(-1)+(-3)}{3}\\right)=\\left(1;-\\dfrac23\\right)$. (Điểm $(3;-2)$ là do quên chia cho 3.)</div><div class=\"md-p\"><b>c) Đúng.</b> $\\overrightarrow{AC}=(3;-5)$, nên $\\overrightarrow{AB}\\cdot\\overrightarrow{AC}=(-3)\\cdot3+(-3)\\cdot(-5)=-9+15=6$.</div><div class=\"md-p\"><b>d) Sai.</b> $A(1;2)$ có tung độ dương, $B(-2;-1)$ có tung độ âm nên $A,B$ nằm <b>khác phía</b> đối với trục $Ox$. Khi đó $MA+MB\\ge AB$, dấu \"=\" xảy ra khi $M$ là giao điểm của đường thẳng $AB$ với trục $Ox$.<br>Đường thẳng $AB$ có vectơ chỉ phương $(-3;-3)$ cùng phương $(1;1)$, đi qua $A(1;2)$ nên có phương trình $y=x+1$. Cho $y=0\\Rightarrow x=-1$.<br>Vậy $M(-1;0)$, hoành độ bằng $-1$, không phải $1$.</div>"
      }
    ],
    "part3": [
      {
        "id": 1,
        "libraryId": "601526",
        "level": "Vận dụng",
        "topic": "Hệ bất phương trình bậc nhất hai ẩn – bài toán tối ưu",
        "question": "<div class=\"md-p\">Một xưởng mộc sản xuất bàn và ghế. Mỗi chiếc bàn cần 2 giờ ở khâu cắt và 1 giờ ở khâu lắp ráp; mỗi chiếc ghế cần 1 giờ ở khâu cắt và 2 giờ ở khâu lắp ráp. Mỗi ngày khâu cắt làm việc tối đa 16 giờ, khâu lắp ráp làm việc tối đa 14 giờ. Tiền lãi của mỗi chiếc bàn là 300 nghìn đồng, mỗi chiếc ghế là 200 nghìn đồng. Hỏi mỗi ngày xưởng có thể thu được tiền lãi <b>lớn nhất</b> là bao nhiêu <b>triệu đồng</b>?</div>",
        "answer": "2,6",
        "accepted": [
          "2,6",
          "2.6"
        ],
        "solution": "<div class=\"md-p\">Gọi $x, y$ lần lượt là số bàn, số ghế sản xuất mỗi ngày ($x,y\\in\\mathbb{N}$).<br>Ràng buộc:<br><div class=\"math-display\">$$\\begin{cases}2x+y\\le 16 &amp; \\text{(khâu cắt)}\\\\ x+2y\\le 14 &amp; \\text{(khâu lắp ráp)}\\\\ x\\ge0,\\ y\\ge0\\end{cases}$$</div><br>Tiền lãi (trăm nghìn đồng): $F=3x+2y$.</div><div class=\"md-p\">Miền nghiệm là tứ giác $OABC$ với $O(0;0)$, $A(8;0)$, $C(0;7)$ và $B$ là giao điểm của $2x+y=16$ và $x+2y=14$: giải hệ được $B(6;4)$.</div><div class=\"md-table-wrap\"><table class=\"md-table\"><tr><th>Đỉnh</th><th>$O(0;0)$</th><th>$A(8;0)$</th><th>$B(6;4)$</th><th>$C(0;7)$</th></tr><tr><td>$F=3x+2y$</td><td>0</td><td>24</td><td><b>26</b></td><td>14</td></tr></table></div><div class=\"md-p\">$F$ lớn nhất bằng $26$ (trăm nghìn đồng) $=2{,}6$ triệu đồng, đạt được khi làm 6 bàn và 4 ghế.</div>"
      },
      {
        "id": 2,
        "libraryId": "658944",
        "level": "Vận dụng",
        "topic": "Giải tam giác – ứng dụng đo chiều cao",
        "question": "<div class=\"md-p\">Để đo chiều cao $CD$ của một cột cờ, bạn An đặt giác kế tại hai vị trí $A$ và $B$ thẳng hàng với chân cột, cách nhau $AB=30$ m ($B$ gần cột hơn). Tại $A$ và $B$ đo được góc nâng tới đỉnh cột lần lượt là $35^\\circ$ và $50^\\circ$. Biết chân giác kế cao $1{,}5$ m so với mặt đất (tham khảo hình vẽ). Tính chiều cao của cột cờ (đơn vị: mét, làm tròn đến hàng phần mười).</div><div class=\"md-p\"><figure class=\"q-figure\"><img src=\"images/hk1/toan/toan-de01-p3c02.svg\" alt=\"Đo chiều cao cột cờ\"></figure></div>",
        "answer": "52,4",
        "accepted": [
          "52,4",
          "52.4"
        ],
        "solution": "<div class=\"md-p\">Gọi $A', B'$ là vị trí mắt giác kế, $C$ là đỉnh cột, $H$ là điểm trên cột ngang tầm giác kế ($CH\\perp A'H$).<br>Trong tam giác $A'B'C$: $\\widehat{CA'B'}=35^\\circ$; $\\widehat{A'B'C}=180^\\circ-50^\\circ=130^\\circ$ nên $\\widehat{A'CB'}=180^\\circ-35^\\circ-130^\\circ=15^\\circ$.</div><div class=\"md-p\">Định lí sin: $\\dfrac{B'C}{\\sin 35^\\circ}=\\dfrac{A'B'}{\\sin15^\\circ}\\Rightarrow B'C=\\dfrac{30\\sin35^\\circ}{\\sin 15^\\circ}\\approx 66{,}49$ (m).</div><div class=\"md-p\">Trong tam giác vuông $B'HC$: $CH=B'C\\cdot\\sin50^\\circ\\approx 66{,}49\\cdot0{,}766\\approx 50{,}93$ (m).</div><div class=\"md-p\">Chiều cao cột cờ: $CD=CH+1{,}5\\approx 52{,}43\\approx 52{,}4$ (m).</div><div class=\"md-p\"><i>Lưu ý:</i> Nhiều bạn quên cộng chiều cao giác kế $1{,}5$ m và ra $50{,}9$.</div>"
      },
      {
        "id": 3,
        "libraryId": "729557",
        "level": "Vận dụng",
        "topic": "Tổng của hai vectơ – ứng dụng hợp lực",
        "question": "<div class=\"md-p\">Hai bạn cùng kéo một thùng hàng bằng hai sợi dây. Lực kéo của hai bạn có độ lớn $F_1=40$ N, $F_2=30$ N và hai dây hợp với nhau một góc $60^\\circ$. Tính độ lớn hợp lực tác dụng lên thùng hàng (đơn vị: N, làm tròn đến hàng phần mười).</div>",
        "answer": "60,8",
        "accepted": [
          "60,8",
          "60.8"
        ],
        "solution": "<div class=\"md-p\">Hợp lực $\\vec F=\\vec F_1+\\vec F_2$. Bình phương vô hướng:<br><div class=\"math-display\">$$F^2=F_1^2+F_2^2+2\\vec F_1\\cdot\\vec F_2=F_1^2+F_2^2+2F_1F_2\\cos60^\\circ=1600+900+2\\cdot40\\cdot30\\cdot\\tfrac12=3700.$$</div><br>$F=\\sqrt{3700}\\approx 60{,}83\\approx 60{,}8$ (N).</div><div class=\"md-p\"><i>Chú ý dấu:</i> với hợp lực là <b>cộng</b> $2F_1F_2\\cos\\alpha$ ($\\alpha$ là góc giữa hai lực), khác với định lí côsin trong tam giác (trừ).</div>"
      },
      {
        "id": 4,
        "libraryId": "705601",
        "level": "Vận dụng",
        "topic": "Phương sai – độ lệch chuẩn",
        "question": "<div class=\"md-p\">Số giờ tự học mỗi ngày của 6 học sinh là: $2;\\ 3;\\ 3;\\ 4;\\ 5;\\ 7$. Tính độ lệch chuẩn của mẫu số liệu (làm tròn đến hàng phần trăm).</div>",
        "answer": "1,63",
        "accepted": [
          "1,63",
          "1.63"
        ],
        "solution": "<div class=\"md-p\">Số trung bình: $\\bar x=\\dfrac{2+3+3+4+5+7}{6}=\\dfrac{24}{6}=4$.<br>Phương sai:<br><div class=\"math-display\">$$s^2=\\frac{(2-4)^2+(3-4)^2+(3-4)^2+(4-4)^2+(5-4)^2+(7-4)^2}{6}=\\frac{4+1+1+0+1+9}{6}=\\frac{16}{6}\\approx2{,}667.$$</div><br>Độ lệch chuẩn: $s=\\sqrt{s^2}\\approx1{,}633\\approx 1{,}63$.</div>"
      }
    ],
    "part4": [
      {
        "id": 1,
        "libraryId": "350657",
        "level": "Vận dụng",
        "topic": "Tập hợp",
        "points": 1,
        "question": "<div class=\"md-p\">Cho các tập hợp $A=\\{x\\in\\mathbb{R}\\mid -3\\le x\\lt 4\\}$ và $B=\\{x\\in\\mathbb{R}\\mid x\\gt 1\\}$.<br>a) Viết $A, B$ dưới dạng khoảng, đoạn, nửa khoảng. Tìm $A\\cap B$, $A\\cup B$, $A\\setminus B$.<br>b) Cho $C=[m;\\,m+3]$. Tìm tất cả các giá trị của tham số $m$ để $C\\subset A$.</div>",
        "solution": "<div class=\"md-p\"><b>a) (0,5 điểm)</b> $A=[-3;4)$, $B=(1;+\\infty)$. <i>(0,125 đ)</i></div><ul class=\"md-list\"><li>$A\\cap B=(1;4)$. <i>(0,125 đ)</i></li><li>$A\\cup B=[-3;+\\infty)$. <i>(0,125 đ)</i></li><li>$A\\setminus B=[-3;1]$ (số $1$ không thuộc $B$ nên vẫn thuộc $A\\setminus B$). <i>(0,125 đ)</i></li></ul><div class=\"md-p\"><b>b) (0,5 điểm)</b> $C\\subset A\\Leftrightarrow\\begin{cases} m\\ge -3\\\\ m+3\\lt 4\\end{cases}$ <i>(0,25 đ)</i> $\\Leftrightarrow\\begin{cases} m\\ge-3\\\\ m\\lt 1\\end{cases}\\Leftrightarrow -3\\le m\\lt 1.$ <i>(0,25 đ)</i></div><div class=\"md-p\"><i>Lưu ý:</i> đầu mút $m+3$ thuộc $C$ (ngoặc vuông) nhưng $4\\notin A$, nên phải có $m+3\\lt 4$ (dấu nhỏ hơn <b>chặt</b>).</div>"
      },
      {
        "id": 2,
        "libraryId": "978565",
        "level": "Vận dụng",
        "topic": "Tọa độ trong mặt phẳng",
        "points": 1,
        "question": "<div class=\"md-p\">Trong mặt phẳng $Oxy$, cho ba điểm $A(-1;3)$, $B(2;-1)$, $C(5;3)$.<br>a) Chứng minh $A, B, C$ là ba đỉnh của một tam giác. Tính chu vi tam giác $ABC$.<br>b) Tìm tọa độ điểm $D$ sao cho $ABCD$ là hình bình hành. Tứ giác $ABCD$ là hình gì? Tính diện tích của nó.</div>",
        "solution": "<div class=\"md-p\"><b>a) (0,5 điểm)</b> $\\overrightarrow{AB}=(3;-4)$, $\\overrightarrow{AC}=(6;0)$. Vì $\\dfrac{3}{6}\\ne\\dfrac{-4}{0}$ (hay $3\\cdot0-(-4)\\cdot6=24\\neq0$) nên $\\overrightarrow{AB},\\overrightarrow{AC}$ không cùng phương ⇒ $A,B,C$ không thẳng hàng. <i>(0,25 đ)</i><br>$AB=\\sqrt{9+16}=5$; $BC=\\sqrt{3^2+4^2}=5$ (vì $\\overrightarrow{BC}=(3;4)$); $AC=6$.<br>Chu vi $=5+5+6=16$. <i>(0,25 đ)</i></div><div class=\"md-p\"><b>b) (0,5 điểm)</b> $ABCD$ là hình bình hành $\\Leftrightarrow\\overrightarrow{AD}=\\overrightarrow{BC}$<br>$\\Leftrightarrow (x_D+1;\\,y_D-3)=(3;4)\\Leftrightarrow D(2;7)$. <i>(0,25 đ)</i><br>Hình bình hành $ABCD$ có $AB=BC=5$ nên là <b>hình thoi</b>. Hai đường chéo $AC=6$, $BD=\\sqrt{0^2+8^2}=8$.<br>Diện tích: $S=\\dfrac12\\cdot AC\\cdot BD=\\dfrac12\\cdot6\\cdot8=24$ (đvdt). <i>(0,25 đ)</i></div>"
      },
      {
        "id": 3,
        "libraryId": "216147",
        "level": "Vận dụng cao",
        "topic": "Vectơ – tích vô hướng",
        "points": 1,
        "question": "<div class=\"md-p\">Cho tam giác đều $ABC$ cạnh $a$. Gọi $M$ là trung điểm $BC$, $N$ là điểm trên cạnh $AC$ sao cho $AN=2NC$.<br>a) Biểu diễn các vectơ $\\overrightarrow{AM}$ và $\\overrightarrow{BN}$ theo hai vectơ $\\overrightarrow{AB}$ và $\\overrightarrow{AC}$.<br>b) Tính tích vô hướng $\\overrightarrow{AM}\\cdot\\overrightarrow{BN}$ theo $a$, từ đó tính côsin góc giữa hai đường thẳng $AM$ và $BN$.</div>",
        "solution": "<div class=\"md-p\"><b>a) (0,5 điểm)</b></div><ul class=\"md-list\"><li>$M$ là trung điểm $BC$ ⇒ $\\overrightarrow{AM}=\\dfrac12\\overrightarrow{AB}+\\dfrac12\\overrightarrow{AC}$. <i>(0,25 đ)</i></li><li>$\\overrightarrow{AN}=\\dfrac23\\overrightarrow{AC}$ ⇒ $\\overrightarrow{BN}=\\overrightarrow{AN}-\\overrightarrow{AB}=\\dfrac23\\overrightarrow{AC}-\\overrightarrow{AB}$. <i>(0,25 đ)</i></li></ul><div class=\"md-p\"><b>b) (0,5 điểm)</b> Ta có $AB^2=AC^2=a^2$, $\\overrightarrow{AB}\\cdot\\overrightarrow{AC}=a\\cdot a\\cdot\\cos60^\\circ=\\dfrac{a^2}{2}$.<br><div class=\"math-display\">$$\\overrightarrow{AM}\\cdot\\overrightarrow{BN}=\\left(\\tfrac12\\overrightarrow{AB}+\\tfrac12\\overrightarrow{AC}\\right)\\left(\\tfrac23\\overrightarrow{AC}-\\overrightarrow{AB}\\right)=\\tfrac13\\overrightarrow{AB}\\cdot\\overrightarrow{AC}-\\tfrac12AB^2+\\tfrac13AC^2-\\tfrac12\\overrightarrow{AC}\\cdot\\overrightarrow{AB}$$</div><br><div class=\"math-display\">$$=\\frac{a^2}{6}-\\frac{a^2}{2}+\\frac{a^2}{3}-\\frac{a^2}{4}=-\\frac{a^2}{4}.\\quad (0{,}25\\text{ đ})$$</div><br>Độ dài: $AM=\\dfrac{a\\sqrt3}{2}$; $BN^2=\\dfrac49a^2+a^2-2\\cdot\\dfrac23\\cdot\\dfrac{a^2}{2}=\\dfrac79a^2\\Rightarrow BN=\\dfrac{a\\sqrt7}{3}$.<br>Góc $\\varphi$ giữa hai <b>đường thẳng</b> $AM, BN$ (lấy giá trị tuyệt đối):<br><div class=\"math-display\">$$\\cos\\varphi=\\frac{\\left|\\overrightarrow{AM}\\cdot\\overrightarrow{BN}\\right|}{AM\\cdot BN}=\\frac{\\frac{a^2}{4}}{\\frac{a\\sqrt3}{2}\\cdot\\frac{a\\sqrt7}{3}}=\\frac{6}{4\\sqrt{21}}=\\frac{\\sqrt{21}}{14}\\approx0{,}327.\\quad(0{,}25\\text{ đ})$$</div><br><i>Lưu ý:</i> góc giữa hai vectơ là góc tù (côsin âm), nhưng góc giữa hai đường thẳng luôn không vượt quá $90^\\circ$ nên côsin lấy trị tuyệt đối.</div>"
      }
    ]
  },
  {
    "code": "1002",
    "title": "ĐỀ ÔN TẬP HỌC KÌ I – TOÁN 10 (ĐỀ SỐ 02 • MÃ ĐỀ 1002)",
    "subject": "Toán 10",
    "grade": "10",
    "setName": "Ôn tập cuối học kì I",
    "number": 2,
    "timeMinutes": 90,
    "scoring": {
      "p1": 0.25,
      "p2": "bgd",
      "p2PerQ": 1,
      "p3": 0.5,
      "p4": 1
    },
    "part1": [
      {
        "id": 1,
        "libraryId": "509718",
        "level": "Nhận biết",
        "topic": "Mệnh đề",
        "question": "<div class=\"md-p\">Trong các câu sau, câu nào là <b>mệnh đề</b>?</div>",
        "options": [
          "A. Hôm nay trời đẹp quá!",
          "B. $x+2\\gt 5$.",
          "C. Số $15$ chia hết cho $4$.",
          "D. Bạn học lớp mấy?"
        ],
        "answer": "C",
        "solution": "<div class=\"md-p\">Mệnh đề là câu khẳng định có tính đúng hoặc sai xác định.</div><ul class=\"md-list\"><li>A là câu cảm thán, D là câu hỏi → không phải mệnh đề.</li><li>B chứa biến $x$, đúng hay sai còn tùy $x$ → là mệnh đề chứa biến, chưa phải mệnh đề.</li><li>C là câu khẳng định và <b>sai</b> (15 không chia hết cho 4) → vẫn là mệnh đề (mệnh đề sai). Chọn <b>C</b>.</li></ul>"
      },
      {
        "id": 2,
        "libraryId": "822811",
        "level": "Thông hiểu",
        "topic": "Tập hợp",
        "question": "<div class=\"md-p\">Cho $A=\\{x\\in\\mathbb{Z}\\mid -2\\lt x\\le 3\\}$ và $B=\\{x\\in\\mathbb{N}\\mid x^2\\lt 10\\}$. Số tập con của tập hợp $A\\cap B$ là</div>",
        "options": [
          "A. $8$.",
          "B. $15$.",
          "C. $16$.",
          "D. $4$."
        ],
        "answer": "C",
        "solution": "<ul class=\"md-list\"><li>$A=\\{-1;0;1;2;3\\}$ (số nguyên lớn hơn $-2$ và không quá $3$).</li><li>$B=\\{0;1;2;3\\}$ (số tự nhiên có bình phương nhỏ hơn 10: $0,1,4,9$).</li></ul><div class=\"md-p\">$A\\cap B=\\{0;1;2;3\\}$ có $4$ phần tử nên có $2^4=16$ tập con (kể cả $\\varnothing$ và chính nó). Chọn <b>C</b>.</div>"
      },
      {
        "id": 3,
        "libraryId": "189912",
        "level": "Nhận biết",
        "topic": "Hệ bất phương trình bậc nhất hai ẩn",
        "question": "<div class=\"md-p\">Hệ nào sau đây là hệ bất phương trình bậc nhất hai ẩn?</div>",
        "options": [
          "A. $\\begin{cases}x+y\\gt 2\\\\ x^2-y\\lt 1\\end{cases}$",
          "B. $\\begin{cases}2x-y\\ge 1\\\\ x+3y\\lt 5\\end{cases}$",
          "C. $\\begin{cases}xy\\gt 1\\\\ x+y\\lt 3\\end{cases}$",
          "D. $\\begin{cases}x+y+z\\lt 1\\\\ x\\gt 0\\end{cases}$"
        ],
        "answer": "B",
        "solution": "<div class=\"md-p\">Hệ bất phương trình bậc nhất hai ẩn gồm các bất phương trình dạng $ax+by+c\\lt 0$ (hoặc $\\gt,\\le,\\ge$).</div><ul class=\"md-list\"><li>A có $x^2$, C có $xy$ → không bậc nhất.</li><li>D có 3 ẩn $x,y,z$.</li><li>B thỏa mãn. Chọn <b>B</b>.</li></ul>"
      },
      {
        "id": 4,
        "libraryId": "757014",
        "level": "Thông hiểu",
        "topic": "Giá trị lượng giác của góc từ 0° đến 180°",
        "question": "<div class=\"md-p\">Giá trị của biểu thức $P=\\cos150^\\circ+\\sin120^\\circ+\\tan135^\\circ$ là</div>",
        "options": [
          "A. $1$.",
          "B. $\\sqrt3-1$.",
          "C. $0$.",
          "D. $-1$."
        ],
        "answer": "D",
        "solution": "<div class=\"md-p\">Dùng giá trị lượng giác của hai góc bù nhau:</div><ul class=\"md-list\"><li>$\\cos150^\\circ=-\\cos30^\\circ=-\\dfrac{\\sqrt3}{2}$;</li><li>$\\sin120^\\circ=\\sin60^\\circ=\\dfrac{\\sqrt3}{2}$;</li><li>$\\tan135^\\circ=-\\tan45^\\circ=-1$.</li></ul><div class=\"md-p\">$P=-\\dfrac{\\sqrt3}{2}+\\dfrac{\\sqrt3}{2}-1=-1$. Chọn <b>D</b>.</div>"
      },
      {
        "id": 5,
        "libraryId": "136842",
        "level": "Thông hiểu",
        "topic": "Tổng của hai vectơ – độ dài vectơ",
        "question": "<div class=\"md-p\">Cho hình vuông $ABCD$ cạnh bằng $2$ (tham khảo hình vẽ). Độ dài của vectơ $\\overrightarrow{AB}+\\overrightarrow{AD}$ bằng</div><div class=\"md-p\"><figure class=\"q-figure\"><img src=\"images/hk1/toan/toan-de02-p1c05.svg\" alt=\"Hình vuông ABCD\"></figure></div>",
        "options": [
          "A. $2$.",
          "B. $4$.",
          "C. $2\\sqrt2$.",
          "D. $\\sqrt2$."
        ],
        "answer": "C",
        "solution": "<div class=\"md-p\">Theo quy tắc hình bình hành: $\\overrightarrow{AB}+\\overrightarrow{AD}=\\overrightarrow{AC}$.<br>$\\left|\\overrightarrow{AC}\\right|=AC=2\\sqrt2$ (đường chéo hình vuông cạnh 2). Chọn <b>C</b>.<br><i>Sai lầm thường gặp:</i> cộng độ dài $2+2=4$ — độ dài tổng <b>không</b> bằng tổng độ dài.</div>"
      },
      {
        "id": 6,
        "libraryId": "691072",
        "level": "Thông hiểu",
        "topic": "Hiệu của hai vectơ",
        "question": "<div class=\"md-p\">Cho tam giác đều $ABC$ cạnh $a$. Độ dài của vectơ $\\overrightarrow{AB}-\\overrightarrow{AC}$ bằng</div>",
        "options": [
          "A. $a$.",
          "B. $a\\sqrt3$.",
          "C. $2a$.",
          "D. $\\dfrac{a\\sqrt3}{2}$."
        ],
        "answer": "A",
        "solution": "<div class=\"md-p\">Quy tắc hiệu: $\\overrightarrow{AB}-\\overrightarrow{AC}=\\overrightarrow{CB}$ (cùng điểm đầu $A$, hiệu là vectơ nối điểm cuối của vectơ trừ đến điểm cuối của vectơ bị trừ).<br>$\\left|\\overrightarrow{CB}\\right|=CB=a$. Chọn <b>A</b>.</div>"
      },
      {
        "id": 7,
        "libraryId": "793873",
        "level": "Thông hiểu",
        "topic": "Tích của vectơ với một số",
        "question": "<div class=\"md-p\">Cho đoạn thẳng $AB$ và điểm $M$ thỏa mãn $\\overrightarrow{MA}=-3\\overrightarrow{MB}$. Khẳng định nào sau đây đúng?</div>",
        "options": [
          "A. $\\overrightarrow{AM}=\\dfrac34\\overrightarrow{AB}$.",
          "B. $\\overrightarrow{AM}=\\dfrac13\\overrightarrow{AB}$.",
          "C. $\\overrightarrow{AM}=-\\dfrac34\\overrightarrow{AB}$.",
          "D. $\\overrightarrow{AM}=\\dfrac32\\overrightarrow{AB}$."
        ],
        "answer": "A",
        "solution": "<div class=\"md-p\">$\\overrightarrow{MA}=-3\\overrightarrow{MB}$ nên $\\overrightarrow{MA},\\overrightarrow{MB}$ ngược hướng ⇒ $M$ nằm <b>giữa</b> $A$ và $B$, và $MA=3MB$.<br>Chen điểm $A$: $\\overrightarrow{MA}=-3(\\overrightarrow{MA}+\\overrightarrow{AB})\\Rightarrow 4\\overrightarrow{MA}=-3\\overrightarrow{AB}\\Rightarrow\\overrightarrow{AM}=\\dfrac34\\overrightarrow{AB}$. Chọn <b>A</b>.<br><i>Kiểm tra:</i> $AM=\\dfrac34AB$, $MB=\\dfrac14AB$ ⇒ $MA=3MB$ ✓.</div>"
      },
      {
        "id": 8,
        "libraryId": "135740",
        "level": "Nhận biết",
        "topic": "Tọa độ trung điểm",
        "question": "<div class=\"md-p\">Trong mặt phẳng $Oxy$, cho $A(2;-3)$ và $B(4;7)$. Tọa độ trung điểm $I$ của đoạn thẳng $AB$ là</div>",
        "options": [
          "A. $(6;4)$.",
          "B. $(1;5)$.",
          "C. $(3;2)$.",
          "D. $(-1;-5)$."
        ],
        "answer": "C",
        "solution": "<div class=\"md-p\">$x_I=\\dfrac{2+4}{2}=3$, $y_I=\\dfrac{-3+7}{2}=2$. Vậy $I(3;2)$. Chọn <b>C</b>.</div>"
      },
      {
        "id": 9,
        "libraryId": "160403",
        "level": "Thông hiểu",
        "topic": "Tích vô hướng của hai vectơ",
        "question": "<div class=\"md-p\">Cho tam giác $ABC$ vuông tại $A$ có $AB=3$, $AC=4$. Tích vô hướng $\\overrightarrow{BA}\\cdot\\overrightarrow{BC}$ bằng</div>",
        "options": [
          "A. $-9$.",
          "B. $12$.",
          "C. $16$.",
          "D. $9$."
        ],
        "answer": "D",
        "solution": "<div class=\"md-p\">$BC=\\sqrt{3^2+4^2}=5$; $\\cos B=\\dfrac{AB}{BC}=\\dfrac35$.<br>$\\overrightarrow{BA}\\cdot\\overrightarrow{BC}=BA\\cdot BC\\cdot\\cos\\widehat{ABC}=3\\cdot5\\cdot\\dfrac35=9$. Chọn <b>D</b>.<br><i>Cách nhanh:</i> hình chiếu của $C$ lên đường thẳng $BA$ là $A$ nên $\\overrightarrow{BA}\\cdot\\overrightarrow{BC}=\\overrightarrow{BA}\\cdot\\overrightarrow{BA}=BA^2=9$.</div>"
      },
      {
        "id": 10,
        "libraryId": "590099",
        "level": "Thông hiểu",
        "topic": "Số gần đúng – sai số",
        "question": "<div class=\"md-p\">Kết quả đo chiều dài một cây cầu là $\\bar l=152\\ \\text{m}\\pm0{,}2\\ \\text{m}$. Sai số tương đối của phép đo <b>không vượt quá</b></div>",
        "options": [
          "A. $0{,}13\\%$.",
          "B. $0{,}2\\%$.",
          "C. $1{,}3\\%$.",
          "D. $0{,}013\\%$."
        ],
        "answer": "A",
        "solution": "<div class=\"md-p\">$\\delta_l\\le\\dfrac{d}{|l|}=\\dfrac{0{,}2}{152}\\approx0{,}001316\\approx0{,}13\\%$. Chọn <b>A</b>.</div>"
      },
      {
        "id": 11,
        "libraryId": "228530",
        "level": "Thông hiểu",
        "topic": "Số đặc trưng đo xu thế trung tâm",
        "question": "<div class=\"md-p\">Điểm kiểm tra của 30 học sinh được cho trong bảng:</div><div class=\"md-table-wrap\"><table class=\"md-table\"><tr><th>Điểm</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th></tr><tr><td>Số học sinh</td><td>3</td><td>5</td><td>8</td><td>10</td><td>4</td></tr></table></div><div class=\"md-p\">Trung vị của mẫu số liệu là</div>",
        "options": [
          "A. $8$.",
          "B. $7{,}5$.",
          "C. $7$.",
          "D. $10$."
        ],
        "answer": "C",
        "solution": "<div class=\"md-p\">$n=30$ (chẵn) ⇒ trung vị là trung bình cộng của số thứ 15 và số thứ 16.<br>Tần số tích lũy: điểm 5 → 3; điểm 6 → 8; điểm 7 → 16; …<br>Số thứ 15 và 16 đều là $7$ (vì vị trí 9 đến 16 là điểm 7). Vậy $M_e=7$. Chọn <b>C</b>.<br><i>Lưu ý:</i> $8$ là <b>mốt</b> (tần số lớn nhất), $10$ là tần số chứ không phải giá trị.</div>"
      },
      {
        "id": 12,
        "libraryId": "841218",
        "level": "Thông hiểu",
        "topic": "Phương sai",
        "question": "<div class=\"md-p\">Phương sai của mẫu số liệu $2;\\ 4;\\ 6;\\ 8;\\ 10$ là</div>",
        "options": [
          "A. $8$.",
          "B. $10$.",
          "C. $2\\sqrt2$.",
          "D. $40$."
        ],
        "answer": "A",
        "solution": "<div class=\"md-p\">$\\bar x=\\dfrac{2+4+6+8+10}{5}=6$.<br>$s^2=\\dfrac{(-4)^2+(-2)^2+0^2+2^2+4^2}{5}=\\dfrac{40}{5}=8$. Chọn <b>A</b>.<br>($2\\sqrt2$ là độ lệch chuẩn; $40$ là tổng bình phương chưa chia $n$.)</div>"
      }
    ],
    "part2": [
      {
        "id": 1,
        "libraryId": "690352",
        "level": "Thông hiểu → Vận dụng cao",
        "topic": "Định lí sin – bài toán thực tế",
        "question": "<div class=\"md-p\">Để đo khoảng cách từ vị trí $A$ trên bờ sông đến một cây $C$ ở bờ bên kia, người ta chọn thêm điểm $B$ trên cùng bờ với $A$ sao cho $AB=50$ m và đo được $\\widehat{CAB}=75^\\circ$, $\\widehat{CBA}=60^\\circ$ (tham khảo hình vẽ). Coi hai bờ sông là hai đường thẳng song song.</div><div class=\"md-p\"><figure class=\"q-figure\"><img src=\"images/hk1/toan/toan-de02-p2c01.svg\" alt=\"Đo khoảng cách qua sông\"></figure></div>",
        "statements": [
          {
            "id": "a",
            "text": "$\\widehat{ACB}=45^\\circ$.",
            "answer": true,
            "solution": ""
          },
          {
            "id": "b",
            "text": "$AC=25\\sqrt6$ m.",
            "answer": true,
            "solution": ""
          },
          {
            "id": "c",
            "text": "Khoảng cách từ $B$ đến cây $C$ nhỏ hơn $65$ m.",
            "answer": false,
            "solution": ""
          },
          {
            "id": "d",
            "text": "Chiều rộng con sông (khoảng cách từ $C$ đến đường thẳng $AB$) xấp xỉ $59{,}2$ m.",
            "answer": true,
            "solution": ""
          }
        ],
        "solution": "<div class=\"md-p\"><b>a) Đúng.</b> $\\widehat{ACB}=180^\\circ-75^\\circ-60^\\circ=45^\\circ$.</div><div class=\"md-p\"><b>b) Đúng.</b> Định lí sin: $\\dfrac{AC}{\\sin B}=\\dfrac{AB}{\\sin C}\\Rightarrow AC=\\dfrac{50\\sin60^\\circ}{\\sin45^\\circ}=\\dfrac{50\\cdot\\frac{\\sqrt3}{2}}{\\frac{\\sqrt2}{2}}=\\dfrac{50\\sqrt3}{\\sqrt2}=25\\sqrt6\\approx61{,}24$ m.</div><div class=\"md-p\"><b>c) Sai.</b> $BC=\\dfrac{AB\\sin A}{\\sin C}=\\dfrac{50\\sin75^\\circ}{\\sin45^\\circ}\\approx\\dfrac{50\\cdot0{,}9659}{0{,}7071}\\approx68{,}3$ m $\\gt 65$ m.</div><div class=\"md-p\"><b>d) Đúng.</b> Gọi $H$ là chân đường vuông góc từ $C$ xuống $AB$. Tam giác $ACH$ vuông tại $H$:<br>$CH=AC\\cdot\\sin\\widehat{CAH}=25\\sqrt6\\cdot\\sin75^\\circ\\approx61{,}24\\cdot0{,}9659\\approx59{,}15\\approx 59{,}2$ m.</div>"
      },
      {
        "id": 2,
        "libraryId": "724078",
        "level": "Thông hiểu → Vận dụng cao",
        "topic": "Tọa độ – tích vô hướng",
        "question": "<div class=\"md-p\">Trong mặt phẳng $Oxy$, cho ba điểm $A(-2;1)$, $B(1;5)$, $C(5;2)$.</div>",
        "statements": [
          {
            "id": "a",
            "text": "$\\overrightarrow{AB}\\perp\\overrightarrow{BC}$.",
            "answer": true,
            "solution": ""
          },
          {
            "id": "b",
            "text": "Diện tích tam giác $ABC$ bằng $25$.",
            "answer": false,
            "solution": ""
          },
          {
            "id": "c",
            "text": "Tâm đường tròn ngoại tiếp tam giác $ABC$ là điểm $I\\left(\\dfrac32;\\dfrac32\\right)$.",
            "answer": true,
            "solution": ""
          },
          {
            "id": "d",
            "text": "Điểm $E$ thuộc trục $Oy$ sao cho tam giác $ABE$ vuông tại $A$ có tung độ bằng $\\dfrac52$.",
            "answer": false,
            "solution": ""
          }
        ],
        "solution": "<div class=\"md-p\">$\\overrightarrow{AB}=(3;4)$, $\\overrightarrow{BC}=(4;-3)$, $AB=BC=5$.</div><div class=\"md-p\"><b>a) Đúng.</b> $\\overrightarrow{AB}\\cdot\\overrightarrow{BC}=3\\cdot4+4\\cdot(-3)=0$.</div><div class=\"md-p\"><b>b) Sai.</b> Tam giác vuông cân tại $B$: $S=\\dfrac12\\cdot AB\\cdot BC=\\dfrac12\\cdot5\\cdot5=12{,}5$.</div><div class=\"md-p\"><b>c) Đúng.</b> Tam giác vuông tại $B$ nên tâm đường tròn ngoại tiếp là trung điểm cạnh huyền $AC$: $I\\left(\\dfrac{-2+5}{2};\\dfrac{1+2}{2}\\right)=\\left(\\dfrac32;\\dfrac32\\right)$.</div><div class=\"md-p\"><b>d) Sai.</b> $E(0;y)$, $\\overrightarrow{AE}=(2;\\,y-1)$. Tam giác $ABE$ vuông tại $A$ $\\Leftrightarrow\\overrightarrow{AB}\\cdot\\overrightarrow{AE}=0\\Leftrightarrow 3\\cdot2+4(y-1)=0\\Leftrightarrow y=-\\dfrac12$.<br>Tung độ của $E$ là $-\\dfrac12$, không phải $\\dfrac52$.</div>"
      }
    ],
    "part3": [
      {
        "id": 1,
        "libraryId": "763526",
        "level": "Vận dụng",
        "topic": "Bài toán tối ưu",
        "question": "<div class=\"md-p\">Một hộ nông dân có 8 ha đất để trồng đậu và cà. Trồng 1 ha đậu cần 20 ngày công và thu lãi 3 triệu đồng; trồng 1 ha cà cần 30 ngày công và thu lãi 4 triệu đồng. Hộ chỉ có tối đa 180 ngày công. Hỏi tiền lãi <b>lớn nhất</b> hộ có thể thu được là bao nhiêu triệu đồng?</div>",
        "answer": "26",
        "accepted": [
          "26"
        ],
        "solution": "<div class=\"md-p\">Gọi $x$, $y$ (ha) lần lượt là diện tích trồng đậu, cà ($x,y\\ge0$).<br><div class=\"math-display\">$$\\begin{cases}x+y\\le 8\\\\ 20x+30y\\le180\\ \\Leftrightarrow\\ 2x+3y\\le18\\\\ x\\ge0,\\ y\\ge0\\end{cases}\\qquad F=3x+4y\\ \\text{(triệu đồng)}.$$</div><br>Miền nghiệm là tứ giác có các đỉnh $O(0;0)$, $(8;0)$, $(0;6)$ và giao điểm của $x+y=8$ với $2x+3y=18$: $(6;2)$.</div><div class=\"md-table-wrap\"><table class=\"md-table\"><tr><th>Đỉnh</th><th>$(0;0)$</th><th>$(8;0)$</th><th>$(6;2)$</th><th>$(0;6)$</th></tr><tr><td>$F$</td><td>0</td><td>24</td><td><b>26</b></td><td>24</td></tr></table></div><div class=\"md-p\">Lãi lớn nhất $26$ triệu đồng (trồng 6 ha đậu, 2 ha cà).</div>"
      },
      {
        "id": 2,
        "libraryId": "574639",
        "level": "Vận dụng",
        "topic": "Giải tam giác – ứng dụng thực tế",
        "question": "<div class=\"md-p\">Hai bạn đứng tại hai vị trí $A$, $B$ trên mặt đất cách nhau 500 m, cùng quan sát một khinh khí cầu $C$ đang lơ lửng ở <b>giữa</b> hai bạn (hình chiếu của $C$ xuống mặt đất nằm trên đoạn $AB$). Góc nâng nhìn khinh khí cầu từ $A$ và $B$ lần lượt là $40^\\circ$ và $55^\\circ$ (tham khảo hình vẽ). Tính độ cao của khinh khí cầu so với mặt đất (đơn vị: mét, làm tròn đến hàng đơn vị; bỏ qua chiều cao người quan sát).</div><div class=\"md-p\"><figure class=\"q-figure\"><img src=\"images/hk1/toan/toan-de02-p3c02.svg\" alt=\"Quan sát khinh khí cầu\"></figure></div>",
        "answer": "264",
        "accepted": [
          "264"
        ],
        "solution": "<div class=\"md-p\">Gọi $H$ là hình chiếu của $C$ trên $AB$, $h=CH$.</div><ul class=\"md-list\"><li>Tam giác $ACH$ vuông tại $H$: $AH=h\\cot40^\\circ$.</li><li>Tam giác $BCH$ vuông tại $H$: $BH=h\\cot55^\\circ$.</li></ul><div class=\"md-p\">$AH+HB=AB\\Rightarrow h(\\cot40^\\circ+\\cot55^\\circ)=500$<br><div class=\"math-display\">$$h=\\frac{500}{\\cot40^\\circ+\\cot55^\\circ}\\approx\\frac{500}{1{,}19175+0{,}70021}\\approx\\frac{500}{1{,}89196}\\approx264{,}28\\ \\text{m}.$$</div><br>Làm tròn: $264{,}3$ m.</div><div class=\"md-p\"><i>Cách khác:</i> $\\widehat{ACB}=85^\\circ$, định lí sin: $AC=\\dfrac{500\\sin55^\\circ}{\\sin85^\\circ}$, rồi $h=AC\\sin40^\\circ$ — cho cùng kết quả.</div><div class=\"md-p\"><b>Đáp số ghi trên phiếu (4 ô):</b> $h\\approx264{,}28\\approx 264$ m ⇒ tô <b>264</b>.</div>"
      },
      {
        "id": 3,
        "libraryId": "586015",
        "level": "Vận dụng",
        "topic": "Tích vô hướng – công của lực",
        "question": "<div class=\"md-p\">Một bạn kéo một chiếc xe trượt tuyết bằng sợi dây với lực có độ lớn không đổi $60$ N, dây hợp với phương ngang một góc $35^\\circ$. Xe di chuyển thẳng trên mặt phẳng ngang được $120$ m. Tính công của lực kéo (đơn vị: J, làm tròn đến hàng đơn vị).</div>",
        "answer": "5898",
        "accepted": [
          "5898"
        ],
        "solution": "<div class=\"md-p\">Công $A=\\vec F\\cdot\\vec d=|\\vec F|\\cdot|\\vec d|\\cdot\\cos(\\vec F,\\vec d)=60\\cdot120\\cdot\\cos35^\\circ\\approx7200\\cdot0{,}81915\\approx5897{,}9$ J.<br>Làm tròn: $5898$ J.</div>"
      },
      {
        "id": 4,
        "libraryId": "680529",
        "level": "Vận dụng",
        "topic": "Độ lệch chuẩn của mẫu số liệu dạng bảng",
        "question": "<div class=\"md-p\">Khảo sát số con của 40 hộ gia đình trong một tổ dân phố, thu được bảng sau:</div><div class=\"md-table-wrap\"><table class=\"md-table\"><tr><th>Số con</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><td>Số hộ</td><td>3</td><td>10</td><td>16</td><td>8</td><td>3</td></tr></table></div><div class=\"md-p\">Tính độ lệch chuẩn của mẫu số liệu (làm tròn đến hàng phần trăm).</div>",
        "answer": "1,02",
        "accepted": [
          "1,02",
          "1.02"
        ],
        "solution": "<div class=\"md-p\">$\\bar x=\\dfrac{0\\cdot3+1\\cdot10+2\\cdot16+3\\cdot8+4\\cdot3}{40}=\\dfrac{78}{40}=1{,}95$.<br>$\\overline{x^2}=\\dfrac{0\\cdot3+1\\cdot10+4\\cdot16+9\\cdot8+16\\cdot3}{40}=\\dfrac{194}{40}=4{,}85$.<br>Phương sai: $s^2=\\overline{x^2}-\\bar x^2=4{,}85-1{,}95^2=4{,}85-3{,}8025=1{,}0475$.<br>Độ lệch chuẩn: $s=\\sqrt{1{,}0475}\\approx1{,}0235\\approx1{,}02$.</div>"
      }
    ],
    "part4": [
      {
        "id": 1,
        "libraryId": "604632",
        "level": "Vận dụng",
        "topic": "Tập hợp – biểu đồ Ven",
        "points": 1,
        "question": "<div class=\"md-p\">Lớp 10A có 40 học sinh. Khảo sát cho thấy có 25 học sinh thích bóng đá, 18 học sinh thích cầu lông và 7 học sinh không thích môn nào trong hai môn trên.<br>a) Có bao nhiêu học sinh thích cả hai môn?<br>b) Có bao nhiêu học sinh chỉ thích đúng một môn?</div>",
        "solution": "<div class=\"md-p\">Gọi $A$, $B$ lần lượt là tập học sinh thích bóng đá, thích cầu lông.</div><div class=\"md-p\"><b>a) (0,5 điểm)</b> Số học sinh thích ít nhất một môn: $n(A\\cup B)=40-7=33$. <i>(0,25 đ)</i><br>$n(A\\cap B)=n(A)+n(B)-n(A\\cup B)=25+18-33=10$ học sinh. <i>(0,25 đ)</i></div><div class=\"md-p\"><b>b) (0,5 điểm)</b> Chỉ thích bóng đá: $25-10=15$; chỉ thích cầu lông: $18-10=8$. <i>(0,25 đ)</i><br>Chỉ thích đúng một môn: $15+8=23$ học sinh. <i>(0,25 đ)</i></div>"
      },
      {
        "id": 2,
        "libraryId": "509771",
        "level": "Vận dụng",
        "topic": "Tọa độ trong mặt phẳng",
        "points": 1,
        "question": "<div class=\"md-p\">Trong mặt phẳng $Oxy$, cho tam giác $ABC$ với $A(-1;0)$, $B(3;2)$, $C(-1;5)$.<br>a) Tìm tọa độ trọng tâm $G$ của tam giác $ABC$ và tọa độ điểm $M$ thỏa mãn $\\overrightarrow{MA}+2\\overrightarrow{MB}=\\vec 0$.<br>b) Tìm tọa độ chân đường cao $H$ kẻ từ $C$ của tam giác $ABC$, từ đó tính diện tích tam giác $ABC$.</div>",
        "solution": "<div class=\"md-p\"><b>a) (0,5 điểm)</b> $G\\left(\\dfrac{-1+3-1}{3};\\dfrac{0+2+5}{3}\\right)=\\left(\\dfrac13;\\dfrac73\\right)$. <i>(0,25 đ)</i><br>$\\overrightarrow{MA}+2\\overrightarrow{MB}=\\vec0\\Leftrightarrow(-1-x)+2(3-x)=0$ và $(0-y)+2(2-y)=0$<br>$\\Leftrightarrow x=\\dfrac53,\\ y=\\dfrac43$. Vậy $M\\left(\\dfrac53;\\dfrac43\\right)$. <i>(0,25 đ)</i></div><div class=\"md-p\"><b>b) (0,5 điểm)</b> $H$ thuộc $AB$ nên $\\overrightarrow{AH}=t\\overrightarrow{AB}=t(4;2)\\Rightarrow H(-1+4t;\\,2t)$.<br>$CH\\perp AB\\Leftrightarrow\\overrightarrow{CH}\\cdot\\overrightarrow{AB}=0$, với $\\overrightarrow{CH}=(4t;\\,2t-5)$:<br>$4\\cdot4t+2(2t-5)=0\\Leftrightarrow20t=10\\Leftrightarrow t=\\dfrac12$. Vậy $H(1;1)$. <i>(0,25 đ)</i><br>$AB=\\sqrt{16+4}=2\\sqrt5$, $CH=\\sqrt{2^2+(-4)^2}=2\\sqrt5$.<br>$S_{ABC}=\\dfrac12\\cdot AB\\cdot CH=\\dfrac12\\cdot2\\sqrt5\\cdot2\\sqrt5=10$ (đvdt). <i>(0,25 đ)</i></div>"
      },
      {
        "id": 3,
        "libraryId": "766838",
        "level": "Vận dụng cao",
        "topic": "Tích vô hướng trong hình học",
        "points": 1,
        "question": "<div class=\"md-p\">Cho hình chữ nhật $ABCD$ có $AB=2a$, $AD=a$.<br>a) Tính tích vô hướng $\\overrightarrow{AC}\\cdot\\overrightarrow{BD}$ theo $a$.<br>b) Gọi $M$ là điểm trên cạnh $CD$ sao cho $DM=x$ $(0\\le x\\le 2a)$. Tìm $x$ theo $a$ để $AM\\perp BD$.</div>",
        "solution": "<div class=\"md-p\">Chú ý $\\overrightarrow{AB}\\cdot\\overrightarrow{AD}=0$ (vì $AB\\perp AD$).</div><div class=\"md-p\"><b>a) (0,5 điểm)</b> $\\overrightarrow{AC}=\\overrightarrow{AB}+\\overrightarrow{AD}$, $\\overrightarrow{BD}=\\overrightarrow{AD}-\\overrightarrow{AB}$. <i>(0,25 đ)</i><br>$\\overrightarrow{AC}\\cdot\\overrightarrow{BD}=(\\overrightarrow{AD}+\\overrightarrow{AB})(\\overrightarrow{AD}-\\overrightarrow{AB})=AD^2-AB^2=a^2-4a^2=-3a^2.$ <i>(0,25 đ)</i></div><div class=\"md-p\"><b>b) (0,5 điểm)</b> $\\overrightarrow{DM}$ cùng hướng $\\overrightarrow{AB}$ và $DM=x$, nên $\\overrightarrow{DM}=\\dfrac{x}{2a}\\overrightarrow{AB}$.<br>$\\overrightarrow{AM}=\\overrightarrow{AD}+\\overrightarrow{DM}=\\overrightarrow{AD}+\\dfrac{x}{2a}\\overrightarrow{AB}$. <i>(0,25 đ)</i><br>$AM\\perp BD\\Leftrightarrow\\overrightarrow{AM}\\cdot\\overrightarrow{BD}=0\\Leftrightarrow\\left(\\overrightarrow{AD}+\\dfrac{x}{2a}\\overrightarrow{AB}\\right)(\\overrightarrow{AD}-\\overrightarrow{AB})=0$<br>$\\Leftrightarrow AD^2-\\dfrac{x}{2a}AB^2=0\\Leftrightarrow a^2-\\dfrac{x}{2a}\\cdot4a^2=0\\Leftrightarrow a^2-2ax=0\\Leftrightarrow x=\\dfrac a2.$ <i>(0,25 đ)</i><br>Vậy $M$ nằm trên $CD$ và cách $D$ một đoạn $\\dfrac a2$.</div>"
      }
    ]
  },
  {
    "code": "1003",
    "title": "ĐỀ ÔN TẬP HỌC KÌ I – TOÁN 10 (ĐỀ SỐ 03 • MÃ ĐỀ 1003)",
    "subject": "Toán 10",
    "grade": "10",
    "setName": "Ôn tập cuối học kì I",
    "number": 3,
    "timeMinutes": 90,
    "scoring": {
      "p1": 0.25,
      "p2": "bgd",
      "p2PerQ": 1,
      "p3": 0.5,
      "p4": 1
    },
    "part1": [
      {
        "id": 1,
        "libraryId": "746036",
        "level": "Nhận biết",
        "topic": "Mệnh đề đảo",
        "question": "<div class=\"md-p\">Cho mệnh đề: \"Nếu tam giác $ABC$ là tam giác đều thì tam giác $ABC$ là tam giác cân\". Mệnh đề đảo của mệnh đề trên là</div>",
        "options": [
          "A. \"Nếu tam giác $ABC$ không đều thì tam giác $ABC$ không cân\".",
          "B. \"Nếu tam giác $ABC$ là tam giác cân thì tam giác $ABC$ là tam giác đều\".",
          "C. \"Tam giác $ABC$ đều khi và chỉ khi tam giác $ABC$ cân\".",
          "D. \"Nếu tam giác $ABC$ không cân thì tam giác $ABC$ không đều\"."
        ],
        "answer": "B",
        "solution": "<div class=\"md-p\">Mệnh đề $P\\Rightarrow Q$ có mệnh đề đảo là $Q\\Rightarrow P$ (đổi chỗ giả thiết và kết luận).<br>$P$: \"tam giác $ABC$ đều\", $Q$: \"tam giác $ABC$ cân\" ⇒ mệnh đề đảo: \"Nếu tam giác $ABC$ cân thì tam giác $ABC$ đều\". Chọn <b>B</b>.<br><i>Nhận xét:</i> mệnh đề gốc đúng nhưng mệnh đề đảo <b>sai</b> (tam giác cân chưa chắc đều).</div>"
      },
      {
        "id": 2,
        "libraryId": "609364",
        "level": "Thông hiểu",
        "topic": "Phần bù – giao của hai tập hợp",
        "question": "<div class=\"md-p\">Cho $A=(-\\infty;3]$ và $B=(-1;+\\infty)$. Tập hợp $C_{\\mathbb{R}}(A\\cap B)$ là</div>",
        "options": [
          "A. $(-\\infty;-1)\\cup[3;+\\infty)$.",
          "B. $(-\\infty;-1]\\cup(3;+\\infty)$.",
          "C. $(-1;3]$.",
          "D. $(-\\infty;-1]\\cup[3;+\\infty)$."
        ],
        "answer": "B",
        "solution": "<div class=\"md-p\">$A\\cap B=(-1;3]$.<br>Phần bù trong $\\mathbb{R}$ là $\\mathbb{R}\\setminus(-1;3]$: lấy các số $\\le-1$ (vì $-1$ không thuộc $(-1;3]$) và các số $\\gt 3$ (vì $3$ thuộc $(-1;3]$).<br>Vậy $C_{\\mathbb{R}}(A\\cap B)=(-\\infty;-1]\\cup(3;+\\infty)$. Chọn <b>B</b>.<br><i>Mẹo:</i> khi lấy phần bù, đầu mút \"ngoặc tròn\" đổi thành \"ngoặc vuông\" và ngược lại.</div>"
      },
      {
        "id": 3,
        "libraryId": "410439",
        "level": "Thông hiểu",
        "topic": "Miền nghiệm của hệ bất phương trình bậc nhất hai ẩn",
        "question": "<div class=\"md-p\">Điểm nào sau đây thuộc miền nghiệm của hệ bất phương trình $\\begin{cases}x+y\\le4\\\\ 2x-y\\ge1\\\\ y\\ge0\\end{cases}$?</div>",
        "options": [
          "A. $(0;0)$.",
          "B. $(3;2)$.",
          "C. $(1;0)$.",
          "D. $(1;2)$."
        ],
        "answer": "C",
        "solution": "<div class=\"md-p\">Một điểm thuộc miền nghiệm của hệ khi thỏa mãn <b>tất cả</b> các bất phương trình.</div><ul class=\"md-list\"><li>$(0;0)$: $2\\cdot0-0=0\\ge1$ sai.</li><li>$(3;2)$: $3+2=5\\le4$ sai.</li><li>$(1;0)$: $1\\le4$ ✓; $2-0=2\\ge1$ ✓; $0\\ge0$ ✓.</li><li>$(1;2)$: $2-2=0\\ge1$ sai.</li></ul><div class=\"md-p\">Chọn <b>C</b>.</div>"
      },
      {
        "id": 4,
        "libraryId": "226073",
        "level": "Thông hiểu",
        "topic": "Giá trị lượng giác của góc từ 0° đến 180°",
        "question": "<div class=\"md-p\">Cho góc $\\alpha$ với $90^\\circ\\lt \\alpha\\lt 180^\\circ$ và $\\tan\\alpha=-2$. Giá trị của $\\cos\\alpha$ là</div>",
        "options": [
          "A. $\\dfrac{\\sqrt5}{5}$.",
          "B. $-\\dfrac{\\sqrt5}{5}$.",
          "C. $-\\dfrac{2\\sqrt5}{5}$.",
          "D. $\\dfrac{2\\sqrt5}{5}$."
        ],
        "answer": "B",
        "solution": "<div class=\"md-p\">$1+\\tan^2\\alpha=\\dfrac{1}{\\cos^2\\alpha}\\Rightarrow\\cos^2\\alpha=\\dfrac{1}{1+4}=\\dfrac15$.<br>$\\alpha$ tù nên $\\cos\\alpha\\lt 0$ ⇒ $\\cos\\alpha=-\\dfrac{1}{\\sqrt5}=-\\dfrac{\\sqrt5}{5}$. Chọn <b>B</b>.<br><i>Lưu ý:</i> $\\dfrac{2\\sqrt5}{5}$ là giá trị của $\\sin\\alpha=\\tan\\alpha\\cdot\\cos\\alpha=(-2)\\cdot\\left(-\\dfrac{\\sqrt5}{5}\\right)$, không phải $\\cos\\alpha$.</div>"
      },
      {
        "id": 5,
        "libraryId": "619462",
        "level": "Nhận biết",
        "topic": "Hai vectơ bằng nhau",
        "question": "<div class=\"md-p\">Cho lục giác đều $ABCDEF$ tâm $O$ (tham khảo hình vẽ). Ngoài chính nó, có bao nhiêu vectơ <b>bằng</b> vectơ $\\overrightarrow{OC}$ mà có điểm đầu và điểm cuối là các điểm trong $\\{A;B;C;D;E;F;O\\}$?</div><div class=\"md-p\"><figure class=\"q-figure\"><img src=\"images/hk1/toan/toan-de03-p1c05.svg\" alt=\"Lục giác đều ABCDEF tâm O\"></figure></div>",
        "options": [
          "A. $2$.",
          "B. $3$.",
          "C. $4$.",
          "D. $6$."
        ],
        "answer": "B",
        "solution": "<div class=\"md-p\">Lục giác đều được chia thành 6 tam giác đều chung đỉnh $O$, mọi cạnh đều bằng $OC$.<br>Các vectơ cùng hướng với $\\overrightarrow{OC}$ (hướng từ trái sang phải theo hình) và có độ dài bằng $OC$ là: $\\overrightarrow{AB}$, $\\overrightarrow{FO}$, $\\overrightarrow{ED}$.<br>Có <b>3</b> vectơ. Chọn <b>B</b>.<br><i>Sai lầm:</i> đếm cả $\\overrightarrow{CO}$, $\\overrightarrow{BA}$… — các vectơ này <b>ngược hướng</b> nên chỉ là vectơ đối.</div>"
      },
      {
        "id": 6,
        "libraryId": "718628",
        "level": "Thông hiểu",
        "topic": "Tổng và hiệu hai vectơ",
        "question": "<div class=\"md-p\">Cho bốn điểm bất kì $A, B, C, D$. Vectơ $\\overrightarrow{AB}-\\overrightarrow{CB}-\\overrightarrow{AD}$ bằng</div>",
        "options": [
          "A. $\\overrightarrow{CD}$.",
          "B. $\\overrightarrow{DC}$.",
          "C. $\\vec0$.",
          "D. $\\overrightarrow{AC}$."
        ],
        "answer": "B",
        "solution": "<div class=\"md-p\">$\\overrightarrow{AB}-\\overrightarrow{CB}=\\overrightarrow{AB}+\\overrightarrow{BC}=\\overrightarrow{AC}$.<br>$\\overrightarrow{AC}-\\overrightarrow{AD}=\\overrightarrow{DC}$ (quy tắc hiệu: cùng gốc $A$, được vectơ từ $D$ đến $C$).<br>Chọn <b>B</b>.</div>"
      },
      {
        "id": 7,
        "libraryId": "340982",
        "level": "Thông hiểu",
        "topic": "Phân tích một vectơ theo hai vectơ",
        "question": "<div class=\"md-p\">Cho tam giác $ABC$, điểm $M$ thuộc cạnh $BC$ sao cho $MB=2MC$. Khẳng định nào sau đây đúng?</div>",
        "options": [
          "A. $\\overrightarrow{AM}=\\dfrac13\\overrightarrow{AB}+\\dfrac23\\overrightarrow{AC}$.",
          "B. $\\overrightarrow{AM}=\\dfrac23\\overrightarrow{AB}+\\dfrac13\\overrightarrow{AC}$.",
          "C. $\\overrightarrow{AM}=\\dfrac12\\overrightarrow{AB}+\\dfrac12\\overrightarrow{AC}$.",
          "D. $\\overrightarrow{AM}=\\overrightarrow{AB}-\\dfrac23\\overrightarrow{AC}$."
        ],
        "answer": "A",
        "solution": "<div class=\"md-p\">$M$ thuộc cạnh $BC$ và $MB=2MC$ ⇒ $BM=\\dfrac23BC$ ⇒ $\\overrightarrow{BM}=\\dfrac23\\overrightarrow{BC}$.<br><div class=\"math-display\">$$\\overrightarrow{AM}=\\overrightarrow{AB}+\\overrightarrow{BM}=\\overrightarrow{AB}+\\frac23\\left(\\overrightarrow{AC}-\\overrightarrow{AB}\\right)=\\frac13\\overrightarrow{AB}+\\frac23\\overrightarrow{AC}.$$</div><br>Chọn <b>A</b>. *(Nhận xét: $M$ gần $C$ hơn nên hệ số của $\\overrightarrow{AC}$ lớn hơn.)*</div>"
      },
      {
        "id": 8,
        "libraryId": "832033",
        "level": "Nhận biết",
        "topic": "Tọa độ vectơ – độ dài",
        "question": "<div class=\"md-p\">Trong mặt phẳng $Oxy$, cho $\\vec u=3\\vec i-4\\vec j$. Độ dài của vectơ $\\vec u$ là</div>",
        "options": [
          "A. $7$.",
          "B. $25$.",
          "C. $1$.",
          "D. $5$."
        ],
        "answer": "D",
        "solution": "<div class=\"md-p\">$\\vec u=3\\vec i-4\\vec j\\Rightarrow\\vec u=(3;-4)$.<br>$|\\vec u|=\\sqrt{3^2+(-4)^2}=\\sqrt{25}=5$. Chọn <b>D</b>.</div>"
      },
      {
        "id": 9,
        "libraryId": "190073",
        "level": "Thông hiểu",
        "topic": "Hai vectơ vuông góc",
        "question": "<div class=\"md-p\">Trong mặt phẳng $Oxy$, cho $\\vec a=(2;-1)$ và $\\vec b=(3;m)$. Giá trị của $m$ để $\\vec a\\perp\\vec b$ là</div>",
        "options": [
          "A. $-6$.",
          "B. $6$.",
          "C. $\\dfrac32$.",
          "D. $-\\dfrac32$."
        ],
        "answer": "B",
        "solution": "<div class=\"md-p\">$\\vec a\\perp\\vec b\\Leftrightarrow\\vec a\\cdot\\vec b=0\\Leftrightarrow2\\cdot3+(-1)\\cdot m=0\\Leftrightarrow m=6$. Chọn <b>B</b>.</div>"
      },
      {
        "id": 10,
        "libraryId": "251612",
        "level": "Thông hiểu",
        "topic": "Số gần đúng – sai số",
        "question": "<div class=\"md-p\">Biết $e=2{,}718281\\ldots$. Khi quy tròn $e$ đến hàng phần trăm, ta được số gần đúng $a$ và sai số tuyệt đối $\\Delta_a$ thỏa mãn</div>",
        "options": [
          "A. $a=2{,}71$; $\\Delta_a\\le0{,}009$.",
          "B. $a=2{,}72$; $\\Delta_a\\le0{,}002$.",
          "C. $a=2{,}72$; $\\Delta_a\\ge0{,}02$.",
          "D. $a=2{,}7$; $\\Delta_a\\le0{,}001$."
        ],
        "answer": "B",
        "solution": "<div class=\"md-p\">Hàng phần trăm của $2{,}718\\ldots$ là chữ số $1$; chữ số sau nó là $8\\ge5$ nên làm tròn lên: $a=2{,}72$.<br>$\\Delta_a=|e-a|=|2{,}718281\\ldots-2{,}72|\\approx0{,}00172\\lt 0{,}002$. Chọn <b>B</b>.</div>"
      },
      {
        "id": 11,
        "libraryId": "196262",
        "level": "Thông hiểu",
        "topic": "Số trung bình",
        "question": "<div class=\"md-p\">Mẫu số liệu $5;\\ 7;\\ 9;\\ x;\\ 12$ có số trung bình bằng $8$. Giá trị của $x$ là</div>",
        "options": [
          "A. $7$.",
          "B. $8$.",
          "C. $6$.",
          "D. $9$."
        ],
        "answer": "A",
        "solution": "<div class=\"md-p\">$\\dfrac{5+7+9+x+12}{5}=8\\Leftrightarrow33+x=40\\Leftrightarrow x=7$. Chọn <b>A</b>.</div>"
      },
      {
        "id": 12,
        "libraryId": "611716",
        "level": "Thông hiểu",
        "topic": "Giá trị ngoại lệ",
        "question": "<div class=\"md-p\">Cho mẫu số liệu: $12;\\ 15;\\ 16;\\ 18;\\ 19;\\ 20;\\ 21;\\ 45$. Giá trị ngoại lệ của mẫu số liệu là</div>",
        "options": [
          "A. $12$.",
          "B. $45$.",
          "C. $12$ và $45$.",
          "D. Không có giá trị ngoại lệ."
        ],
        "answer": "B",
        "solution": "<div class=\"md-p\">$n=8$: nửa dưới $12;15;16;18$ ⇒ $Q_1=\\dfrac{15+16}{2}=15{,}5$; nửa trên $19;20;21;45$ ⇒ $Q_3=\\dfrac{20+21}{2}=20{,}5$.<br>$\\Delta_Q=20{,}5-15{,}5=5$.<br>Giá trị $x$ là ngoại lệ nếu $x\\gt Q_3+1{,}5\\Delta_Q=28$ hoặc $x\\lt Q_1-1{,}5\\Delta_Q=8$.<br>Chỉ có $45\\gt 28$ là giá trị ngoại lệ. Chọn <b>B</b>.</div>"
      }
    ],
    "part2": [
      {
        "id": 1,
        "libraryId": "242171",
        "level": "Thông hiểu → Vận dụng cao",
        "topic": "Hệ thức lượng trong tam giác",
        "question": "<div class=\"md-p\">Một mảnh vườn hình tam giác $ABC$ có $AB=40$ m, $AC=60$ m và $\\widehat{BAC}=120^\\circ$ (tham khảo hình vẽ).</div><div class=\"md-p\"><figure class=\"q-figure\"><img src=\"images/hk1/toan/toan-de03-p2c01.svg\" alt=\"Mảnh vườn tam giác\"></figure></div>",
        "statements": [
          {
            "id": "a",
            "text": "Độ dài cạnh $BC=20\\sqrt{19}$ m.",
            "answer": true,
            "solution": ""
          },
          {
            "id": "b",
            "text": "Diện tích mảnh vườn lớn hơn $1100$ m².",
            "answer": false,
            "solution": ""
          },
          {
            "id": "c",
            "text": "Bán kính đường tròn ngoại tiếp tam giác $ABC$ xấp xỉ $50{,}3$ m.",
            "answer": true,
            "solution": ""
          },
          {
            "id": "d",
            "text": "Người ta làm một lối đi thẳng từ $A$ đến trung điểm $M$ của cạnh $BC$. Lối đi này dài hơn $27$ m.",
            "answer": false,
            "solution": ""
          }
        ],
        "solution": "<div class=\"md-p\"><b>a) Đúng.</b> $BC^2=40^2+60^2-2\\cdot40\\cdot60\\cdot\\cos120^\\circ=1600+3600+2400=7600$<br>⇒ $BC=\\sqrt{7600}=20\\sqrt{19}\\approx87{,}18$ m. *(Chú ý $\\cos120^\\circ=-\\frac12$ nên dấu trừ thành cộng.)*</div><div class=\"md-p\"><b>b) Sai.</b> $S=\\dfrac12\\cdot40\\cdot60\\cdot\\sin120^\\circ=1200\\cdot\\dfrac{\\sqrt3}{2}=600\\sqrt3\\approx1039{,}2$ m² $\\lt 1100$ m².</div><div class=\"md-p\"><b>c) Đúng.</b> $R=\\dfrac{BC}{2\\sin A}=\\dfrac{20\\sqrt{19}}{2\\cdot\\frac{\\sqrt3}{2}}=\\dfrac{20\\sqrt{19}}{\\sqrt3}\\approx50{,}33$ m.</div><div class=\"md-p\"><b>d) Sai.</b> Công thức đường trung tuyến: $AM^2=\\dfrac{2AB^2+2AC^2-BC^2}{4}=\\dfrac{3200+7200-7600}{4}=700$<br>⇒ $AM=10\\sqrt7\\approx26{,}46$ m $\\lt 27$ m.</div>"
      },
      {
        "id": 2,
        "libraryId": "936497",
        "level": "Thông hiểu → Vận dụng cao",
        "topic": "Tọa độ vectơ",
        "question": "<div class=\"md-p\">Trong mặt phẳng $Oxy$, cho các vectơ $\\vec a=(1;2)$, $\\vec b=(-3;1)$, $\\vec c=(-1;12)$.</div>",
        "statements": [
          {
            "id": "a",
            "text": "$|\\vec a|=\\sqrt5$.",
            "answer": true,
            "solution": ""
          },
          {
            "id": "b",
            "text": "$2\\vec a-\\vec b=(5;3)$.",
            "answer": true,
            "solution": ""
          },
          {
            "id": "c",
            "text": "Góc giữa hai vectơ $\\vec a$ và $\\vec b$ là góc nhọn.",
            "answer": false,
            "solution": ""
          },
          {
            "id": "d",
            "text": "Nếu $\\vec c=m\\vec a+n\\vec b$ thì $m+n=7$.",
            "answer": true,
            "solution": ""
          }
        ],
        "solution": "<div class=\"md-p\"><b>a) Đúng.</b> $|\\vec a|=\\sqrt{1^2+2^2}=\\sqrt5$.</div><div class=\"md-p\"><b>b) Đúng.</b> $2\\vec a=(2;4)$, $2\\vec a-\\vec b=(2+3;\\,4-1)=(5;3)$.</div><div class=\"md-p\"><b>c) Sai.</b> $\\vec a\\cdot\\vec b=1\\cdot(-3)+2\\cdot1=-1\\lt 0$ ⇒ $\\cos(\\vec a,\\vec b)\\lt 0$ ⇒ góc tù.</div><div class=\"md-p\"><b>d) Đúng.</b> $m\\vec a+n\\vec b=(m-3n;\\,2m+n)=(-1;12)$<br>$\\Leftrightarrow\\begin{cases}m-3n=-1\\\\2m+n=12\\end{cases}\\Leftrightarrow\\begin{cases}m=5\\\\n=2\\end{cases}$ ⇒ $m+n=7$.</div>"
      }
    ],
    "part3": [
      {
        "id": 1,
        "libraryId": "799451",
        "level": "Vận dụng cao",
        "topic": "Bài toán tối ưu (tìm giá trị nhỏ nhất)",
        "question": "<div class=\"md-p\">Mỗi ngày một gia đình cần ít nhất 900 đơn vị protein và 400 đơn vị lipit từ thịt bò và thịt lợn. Mỗi kg thịt bò chứa 800 đơn vị protein và 200 đơn vị lipit; mỗi kg thịt lợn chứa 600 đơn vị protein và 400 đơn vị lipit. Gia đình chỉ mua được tối đa 1,6 kg thịt bò và 1,1 kg thịt lợn. Giá 1 kg thịt bò là 250 nghìn đồng, 1 kg thịt lợn là 160 nghìn đồng. Hỏi chi phí <b>ít nhất</b> mỗi ngày là bao nhiêu <b>nghìn đồng</b>?</div>",
        "answer": "251",
        "accepted": [
          "251"
        ],
        "solution": "<div class=\"md-p\">Gọi $x$, $y$ (kg) là khối lượng thịt bò, thịt lợn mua mỗi ngày.<br><div class=\"math-display\">$$\\begin{cases}0\\le x\\le1{,}6;\\quad 0\\le y\\le1{,}1\\\\ 800x+600y\\ge900\\ \\Leftrightarrow\\ 4x+3y\\ge4{,}5\\\\ 200x+400y\\ge400\\ \\Leftrightarrow\\ x+2y\\ge2\\end{cases}\\qquad F=250x+160y.$$</div><br>Miền nghiệm là tứ giác có 4 đỉnh:</div><ul class=\"md-list\"><li>$(1{,}6;1{,}1)$; $(1{,}6;0{,}2)$ (giao $x=1{,}6$ với $x+2y=2$);</li><li>$(0{,}6;0{,}7)$ (giao $4x+3y=4{,}5$ với $x+2y=2$);</li><li>$(0{,}3;1{,}1)$ (giao $4x+3y=4{,}5$ với $y=1{,}1$).</li></ul><div class=\"md-table-wrap\"><table class=\"md-table\"><tr><th>Đỉnh</th><th>$(1{,}6;1{,}1)$</th><th>$(1{,}6;0{,}2)$</th><th>$(0{,}6;0{,}7)$</th><th>$(0{,}3;1{,}1)$</th></tr><tr><td>$F$</td><td>576</td><td>432</td><td>262</td><td><b>251</b></td></tr></table></div><div class=\"md-p\">Chi phí ít nhất là $251$ nghìn đồng (mua 0,3 kg bò và 1,1 kg lợn).</div>"
      },
      {
        "id": 2,
        "libraryId": "927844",
        "level": "Vận dụng",
        "topic": "Giải tam giác – bài toán thực tế",
        "question": "<div class=\"md-p\">Một con tàu đi thẳng theo hướng Bắc với tốc độ không đổi 24 km/h. Lúc 8 giờ, tại vị trí $A$, thuyền trưởng nhìn thấy ngọn hải đăng $L$ theo hướng lệch về phía Đông một góc $30^\\circ$ so với hướng đi. Lúc 9 giờ 30 phút, tại vị trí $B$, góc lệch đó là $75^\\circ$ (tham khảo hình vẽ). Nếu tàu tiếp tục đi thẳng theo hướng cũ thì khoảng cách <b>gần nhất</b> giữa tàu và ngọn hải đăng là bao nhiêu km (làm tròn đến hàng phần mười)?</div><div class=\"md-p\"><figure class=\"q-figure\"><img src=\"images/hk1/toan/toan-de03-p3c02.svg\" alt=\"Tàu và hải đăng\"></figure></div>",
        "answer": "24,6",
        "accepted": [
          "24,6",
          "24.6"
        ],
        "solution": "<div class=\"md-p\">$AB=24\\cdot1{,}5=36$ km. Trong tam giác $ABL$: $\\widehat{A}=30^\\circ$, $\\widehat{ABL}=180^\\circ-75^\\circ=105^\\circ$ ⇒ $\\widehat{L}=45^\\circ$.<br>Định lí sin: $BL=\\dfrac{AB\\sin30^\\circ}{\\sin45^\\circ}=\\dfrac{36\\cdot0{,}5}{0{,}7071}\\approx25{,}46$ km.<br>Khoảng cách gần nhất là khoảng cách từ $L$ đến đường đi của tàu (đường thẳng $AB$), tức đường cao $LH$:<br>$LH=BL\\cdot\\sin75^\\circ\\approx25{,}46\\cdot0{,}9659\\approx24{,}59\\approx24{,}6$ km.</div>"
      },
      {
        "id": 3,
        "libraryId": "299407",
        "level": "Vận dụng",
        "topic": "Tích vô hướng – độ dài trung tuyến",
        "question": "<div class=\"md-p\">Cho tam giác $ABC$ có $AB=4$, $AC=6$, $\\widehat{BAC}=60^\\circ$. Gọi $M$ là trung điểm $BC$. Tính độ dài $AM$ (làm tròn đến hàng phần trăm).</div>",
        "answer": "4,36",
        "accepted": [
          "4,36",
          "4.36"
        ],
        "solution": "<div class=\"md-p\">$\\overrightarrow{AM}=\\dfrac12\\left(\\overrightarrow{AB}+\\overrightarrow{AC}\\right)\\Rightarrow AM^2=\\dfrac14\\left(AB^2+AC^2+2\\overrightarrow{AB}\\cdot\\overrightarrow{AC}\\right)$.<br>$\\overrightarrow{AB}\\cdot\\overrightarrow{AC}=4\\cdot6\\cdot\\cos60^\\circ=12$.<br>$AM^2=\\dfrac14(16+36+24)=19\\Rightarrow AM=\\sqrt{19}\\approx4{,}36$.</div>"
      },
      {
        "id": 4,
        "libraryId": "499699",
        "level": "Vận dụng",
        "topic": "Số trung bình – trung vị",
        "question": "<div class=\"md-p\">Thời gian (phút) đi từ nhà đến trường của 11 học sinh là:<br><div class=\"math-display\">$$5;\\ 8;\\ 10;\\ 12;\\ 12;\\ 15;\\ 18;\\ 20;\\ 22;\\ 25;\\ 40.$$</div><br>Tính hiệu giữa số trung bình và trung vị của mẫu số liệu.</div>",
        "answer": "2",
        "accepted": [
          "2"
        ],
        "solution": "<div class=\"md-p\">Tổng: $5+8+10+12+12+15+18+20+22+25+40=187$ ⇒ $\\bar x=\\dfrac{187}{11}=17$.<br>$n=11$ lẻ, số liệu đã sắp xếp ⇒ trung vị là số thứ 6: $M_e=15$.<br>Hiệu: $17-15=2$.<br><i>Nhận xét:</i> giá trị $40$ lớn bất thường kéo số trung bình lên cao hơn trung vị.</div>"
      }
    ],
    "part4": [
      {
        "id": 1,
        "libraryId": "163696",
        "level": "Vận dụng",
        "topic": "Tập hợp có tham số",
        "points": 1,
        "question": "<div class=\"md-p\">Cho hai tập hợp $A=(m;\\,m+2)$ và $B=[-1;3]$.<br>a) Với $m=2$, tìm $A\\cap B$, $A\\cup B$, $B\\setminus A$.<br>b) Tìm tất cả giá trị của $m$ để $A\\cap B=\\varnothing$.</div>",
        "solution": "<div class=\"md-p\"><b>a) (0,5 điểm)</b> Với $m=2$: $A=(2;4)$.<br>$A\\cap B=(2;3]$; $A\\cup B=[-1;4)$; $B\\setminus A=[-1;2]$. <i>(mỗi kết quả khoảng 0,125–0,25 đ)</i></div><div class=\"md-p\"><b>b) (0,5 điểm)</b> $A\\cap B=\\varnothing$ khi khoảng $A$ nằm hoàn toàn bên trái hoặc bên phải đoạn $B$:</div><ul class=\"md-list\"><li>Bên trái: $m+2\\le-1\\Leftrightarrow m\\le-3$ (vì $A$ không chứa đầu mút $m+2$, nên $m+2=-1$ vẫn thỏa). <i>(0,25 đ)</i></li><li>Bên phải: $m\\ge3$ (vì $A$ không chứa $m$). <i>(0,25 đ)</i></li></ul><div class=\"md-p\">Vậy $m\\le-3$ hoặc $m\\ge3$.</div>"
      },
      {
        "id": 2,
        "libraryId": "946154",
        "level": "Vận dụng",
        "topic": "Tọa độ trong mặt phẳng",
        "points": 1,
        "question": "<div class=\"md-p\">Trong mặt phẳng $Oxy$, cho $A(1;4)$, $B(-2;1)$, $C(4;-1)$.<br>a) Chứng minh $A, B, C$ không thẳng hàng. Tìm tọa độ điểm $D$ sao cho $ABCD$ là hình bình hành và tọa độ tâm $I$ của hình bình hành đó.<br>b) Tìm tọa độ điểm $M$ thuộc trục $Oy$ sao cho $\\left|\\overrightarrow{MA}+\\overrightarrow{MB}+\\overrightarrow{MC}\\right|$ đạt giá trị nhỏ nhất.</div>",
        "solution": "<div class=\"md-p\"><b>a) (0,5 điểm)</b> $\\overrightarrow{AB}=(-3;-3)$, $\\overrightarrow{AC}=(3;-5)$. Vì $(-3)(-5)-(-3)\\cdot3=24\\neq0$ nên hai vectơ không cùng phương ⇒ $A,B,C$ không thẳng hàng. <i>(0,125 đ)</i><br>$ABCD$ là hình bình hành $\\Leftrightarrow\\overrightarrow{AD}=\\overrightarrow{BC}=(6;-2)\\Leftrightarrow D(7;2)$. <i>(0,25 đ)</i><br>Tâm $I$ là trung điểm $AC$: $I\\left(\\dfrac52;\\dfrac32\\right)$. <i>(0,125 đ)</i></div><div class=\"md-p\"><b>b) (0,5 điểm)</b> Gọi $G$ là trọng tâm tam giác $ABC$: $G\\left(1;\\dfrac43\\right)$. <i>(0,125 đ)</i><br>$\\overrightarrow{MA}+\\overrightarrow{MB}+\\overrightarrow{MC}=3\\overrightarrow{MG}$ ⇒ biểu thức bằng $3MG$. <i>(0,125 đ)</i><br>$MG$ nhỏ nhất khi $M$ là hình chiếu vuông góc của $G$ trên trục $Oy$ ⇒ $M\\left(0;\\dfrac43\\right)$. <i>(0,25 đ)</i><br>(Giá trị nhỏ nhất là $3\\cdot1=3$.)</div>"
      },
      {
        "id": 3,
        "libraryId": "209824",
        "level": "Vận dụng cao",
        "topic": "Tích vô hướng trong hình học",
        "points": 1,
        "question": "<div class=\"md-p\">Cho hình thang vuông $ABCD$ vuông tại $A$ và $D$, có $AB=2a$, $AD=DC=a$ (tham khảo hình vẽ).</div><div class=\"md-p\"><figure class=\"q-figure\"><img src=\"images/hk1/toan/toan-de03-p4c03.svg\" alt=\"Hình thang vuông ABCD\"></figure></div><div class=\"md-p\">a) Biểu diễn $\\overrightarrow{AC}$, $\\overrightarrow{BD}$ theo $\\overrightarrow{AB}$, $\\overrightarrow{AD}$ và tính $\\overrightarrow{AC}\\cdot\\overrightarrow{BD}$.<br>b) Chứng minh $AC\\perp BC$.</div>",
        "solution": "<div class=\"md-p\">Vì $AB\\perp AD$ nên $\\overrightarrow{AB}\\cdot\\overrightarrow{AD}=0$; $\\overrightarrow{DC}$ cùng hướng $\\overrightarrow{AB}$ và $DC=\\dfrac12AB$ ⇒ $\\overrightarrow{DC}=\\dfrac12\\overrightarrow{AB}$.</div><div class=\"md-p\"><b>a) (0,5 điểm)</b> $\\overrightarrow{AC}=\\overrightarrow{AD}+\\overrightarrow{DC}=\\overrightarrow{AD}+\\dfrac12\\overrightarrow{AB}$; $\\overrightarrow{BD}=\\overrightarrow{AD}-\\overrightarrow{AB}$. <i>(0,25 đ)</i><br>$\\overrightarrow{AC}\\cdot\\overrightarrow{BD}=AD^2-\\overrightarrow{AD}\\cdot\\overrightarrow{AB}+\\tfrac12\\overrightarrow{AB}\\cdot\\overrightarrow{AD}-\\tfrac12AB^2=a^2-\\tfrac12\\cdot4a^2=-a^2.$ <i>(0,25 đ)</i></div><div class=\"md-p\"><b>b) (0,5 điểm)</b> $\\overrightarrow{BC}=\\overrightarrow{AC}-\\overrightarrow{AB}=\\overrightarrow{AD}-\\dfrac12\\overrightarrow{AB}$. <i>(0,25 đ)</i><br>$\\overrightarrow{AC}\\cdot\\overrightarrow{BC}=\\left(\\overrightarrow{AD}+\\tfrac12\\overrightarrow{AB}\\right)\\left(\\overrightarrow{AD}-\\tfrac12\\overrightarrow{AB}\\right)=AD^2-\\tfrac14AB^2=a^2-a^2=0.$<br>Vậy $AC\\perp BC$. <i>(0,25 đ)</i></div>"
      }
    ]
  },
  {
    "code": "1004",
    "title": "ĐỀ ÔN TẬP HỌC KÌ I – TOÁN 10 (ĐỀ SỐ 04 • MÃ ĐỀ 1004)",
    "subject": "Toán 10",
    "grade": "10",
    "setName": "Ôn tập cuối học kì I",
    "number": 4,
    "timeMinutes": 90,
    "scoring": {
      "p1": 0.25,
      "p2": "bgd",
      "p2PerQ": 1,
      "p3": 0.5,
      "p4": 1
    },
    "part1": [
      {
        "id": 1,
        "libraryId": "842968",
        "level": "Thông hiểu",
        "topic": "Mệnh đề chứa kí hiệu ∀, ∃",
        "question": "<div class=\"md-p\">Mệnh đề nào sau đây <b>đúng</b>?</div>",
        "options": [
          "A. $\\forall x\\in\\mathbb{R},\\ x^2\\gt x$.",
          "B. $\\exists n\\in\\mathbb{N},\\ n^2=2$.",
          "C. $\\forall n\\in\\mathbb{N},\\ n^2+n$ chia hết cho $2$.",
          "D. $\\exists x\\in\\mathbb{Q},\\ x^2=3$."
        ],
        "answer": "C",
        "solution": "<ul class=\"md-list\"><li>A sai: với $x=\\dfrac12$ thì $x^2=\\dfrac14\\lt \\dfrac12$.</li><li>B sai: $n^2=2\\Leftrightarrow n=\\pm\\sqrt2\\notin\\mathbb{N}$.</li><li>C đúng: $n^2+n=n(n+1)$ là tích hai số tự nhiên liên tiếp nên luôn chia hết cho 2.</li><li>D sai: $x^2=3\\Leftrightarrow x=\\pm\\sqrt3$ là số vô tỉ.</li></ul><div class=\"md-p\">Chọn <b>C</b>.</div>"
      },
      {
        "id": 2,
        "libraryId": "975276",
        "level": "Nhận biết",
        "topic": "Tập hợp – liệt kê phần tử",
        "question": "<div class=\"md-p\">Cho tập hợp $A=\\{x\\in\\mathbb{R}\\mid (x^2-4)(2x-1)=0\\}$. Tập hợp $A$ được viết bằng cách liệt kê phần tử là</div>",
        "options": [
          "A. $\\{-2;2\\}$.",
          "B. $\\left\\{-2;\\dfrac12;2\\right\\}$.",
          "C. $\\left\\{\\dfrac12\\right\\}$.",
          "D. $\\{-2;1;2\\}$."
        ],
        "answer": "B",
        "solution": "<div class=\"md-p\">$(x^2-4)(2x-1)=0\\Leftrightarrow x^2=4$ hoặc $2x-1=0\\Leftrightarrow x=\\pm2$ hoặc $x=\\dfrac12$.<br>Cả ba nghiệm đều là số thực nên $A=\\left\\{-2;\\dfrac12;2\\right\\}$. Chọn <b>B</b>.</div>"
      },
      {
        "id": 3,
        "libraryId": "768759",
        "level": "Nhận biết",
        "topic": "Bất phương trình bậc nhất hai ẩn",
        "question": "<div class=\"md-p\">Điểm $O(0;0)$ thuộc miền nghiệm của bất phương trình nào sau đây?</div>",
        "options": [
          "A. $x+2y\\gt 4$.",
          "B. $3x-y\\ge2$.",
          "C. $2x+5y\\ge1$.",
          "D. $x-y+1\\gt 0$."
        ],
        "answer": "D",
        "solution": "<div class=\"md-p\">Thay $x=0$, $y=0$:</div><ul class=\"md-list\"><li>A: $0\\gt 4$ sai. B: $0\\ge2$ sai. C: $0\\ge1$ sai.</li><li>D: $0-0+1=1\\gt 0$ đúng.</li></ul><div class=\"md-p\">Chọn <b>D</b>.</div>"
      },
      {
        "id": 4,
        "libraryId": "981396",
        "level": "Thông hiểu",
        "topic": "Giá trị lượng giác của hai góc bù nhau",
        "question": "<div class=\"md-p\">Cho tam giác $ABC$. Đẳng thức nào sau đây <b>sai</b>?</div>",
        "options": [
          "A. $\\cos A=\\cos(B+C)$.",
          "B. $\\sin A=\\sin(B+C)$.",
          "C. $\\cos A=-\\cos(B+C)$.",
          "D. $\\sin\\dfrac{A}{2}\\ne 0$."
        ],
        "answer": "A",
        "solution": "<div class=\"md-p\">Trong tam giác: $A+B+C=180^\\circ\\Rightarrow A=180^\\circ-(B+C)$, tức $A$ và $B+C$ là hai góc <b>bù nhau</b>.<br>Hai góc bù nhau có sin bằng nhau, côsin đối nhau:<br>$\\sin A=\\sin(B+C)$ (B đúng), $\\cos A=-\\cos(B+C)$ (C đúng) ⇒ A <b>sai</b>.<br>D đúng vì $0^\\circ\\lt \\dfrac A2\\lt 90^\\circ$ nên $\\sin\\dfrac A2\\gt 0$. Chọn <b>A</b>.</div>"
      },
      {
        "id": 5,
        "libraryId": "273016",
        "level": "Nhận biết",
        "topic": "Hai vectơ bằng nhau",
        "question": "<div class=\"md-p\">Cho hình thoi $ABCD$ (tham khảo hình vẽ). Khẳng định nào sau đây <b>sai</b>?</div><div class=\"md-p\"><figure class=\"q-figure\"><img src=\"images/hk1/toan/toan-de04-p1c05.svg\" alt=\"Hình thoi ABCD\"></figure></div>",
        "options": [
          "A. $\\overrightarrow{AB}=\\overrightarrow{DC}$.",
          "B. $\\left|\\overrightarrow{AB}\\right|=\\left|\\overrightarrow{BC}\\right|$.",
          "C. $\\overrightarrow{AB}=\\overrightarrow{AD}$.",
          "D. $\\overrightarrow{BC}=\\overrightarrow{AD}$."
        ],
        "answer": "C",
        "solution": "<ul class=\"md-list\"><li>A, D đúng: hình thoi là hình bình hành nên các cặp cạnh đối song song, cùng hướng, bằng nhau.</li><li>B đúng: hình thoi có bốn cạnh bằng nhau nên $AB=BC$.</li><li>C sai: $\\overrightarrow{AB}$ và $\\overrightarrow{AD}$ có độ dài bằng nhau nhưng <b>không cùng phương</b> nên không bằng nhau.</li></ul><div class=\"md-p\">Chọn <b>C</b>.</div>"
      },
      {
        "id": 6,
        "libraryId": "744100",
        "level": "Thông hiểu",
        "topic": "Tổng hai vectơ – độ dài",
        "question": "<div class=\"md-p\">Cho tam giác $ABC$ vuông tại $A$ có $AB=3$, $AC=4$. Độ dài của vectơ $\\overrightarrow{AB}+\\overrightarrow{AC}$ bằng</div>",
        "options": [
          "A. $7$.",
          "B. $5$.",
          "C. $2{,}5$.",
          "D. $1$."
        ],
        "answer": "B",
        "solution": "<div class=\"md-p\">Dựng hình chữ nhật $ABDC$: $\\overrightarrow{AB}+\\overrightarrow{AC}=\\overrightarrow{AD}$ (quy tắc hình bình hành).<br>$AD=BC=\\sqrt{3^2+4^2}=5$ (hai đường chéo hình chữ nhật bằng nhau). Chọn <b>B</b>.</div>"
      },
      {
        "id": 7,
        "libraryId": "395410",
        "level": "Thông hiểu",
        "topic": "Trọng tâm tam giác",
        "question": "<div class=\"md-p\">Cho tam giác $ABC$ có trọng tâm $G$. Khẳng định nào sau đây đúng?</div>",
        "options": [
          "A. $\\overrightarrow{CG}=\\dfrac12\\left(\\overrightarrow{CA}+\\overrightarrow{CB}\\right)$.",
          "B. $\\overrightarrow{CG}=\\dfrac13\\left(\\overrightarrow{CA}+\\overrightarrow{CB}\\right)$.",
          "C. $\\overrightarrow{CG}=\\dfrac23\\left(\\overrightarrow{CA}+\\overrightarrow{CB}\\right)$.",
          "D. $\\overrightarrow{CG}=\\overrightarrow{CA}+\\overrightarrow{CB}$."
        ],
        "answer": "B",
        "solution": "<div class=\"md-p\">Gọi $M$ là trung điểm $AB$: $\\overrightarrow{CA}+\\overrightarrow{CB}=2\\overrightarrow{CM}$.<br>$G$ thuộc trung tuyến $CM$ và $\\overrightarrow{CG}=\\dfrac23\\overrightarrow{CM}=\\dfrac23\\cdot\\dfrac12\\left(\\overrightarrow{CA}+\\overrightarrow{CB}\\right)=\\dfrac13\\left(\\overrightarrow{CA}+\\overrightarrow{CB}\\right)$. Chọn <b>B</b>.</div>"
      },
      {
        "id": 8,
        "libraryId": "983508",
        "level": "Thông hiểu",
        "topic": "Tọa độ – hình bình hành",
        "question": "<div class=\"md-p\">Trong mặt phẳng $Oxy$, cho $A(1;2)$, $B(3;-1)$, $C(-2;4)$. Tọa độ điểm $D$ để $ABCD$ là hình bình hành là</div>",
        "options": [
          "A. $(-4;7)$.",
          "B. $(6;-3)$.",
          "C. $(0;1)$.",
          "D. $(4;-7)$."
        ],
        "answer": "A",
        "solution": "<div class=\"md-p\">$ABCD$ là hình bình hành $\\Leftrightarrow\\overrightarrow{AD}=\\overrightarrow{BC}$.<br>$\\overrightarrow{BC}=(-5;5)$ ⇒ $x_D-1=-5$, $y_D-2=5$ ⇒ $D(-4;7)$. Chọn <b>A</b>.<br><i>Chú ý thứ tự đỉnh:</i> $ABCD$ nghĩa là $AB$ và $DC$ là hai cạnh đối (không phải $AC$ là cạnh).</div>"
      },
      {
        "id": 9,
        "libraryId": "935158",
        "level": "Thông hiểu",
        "topic": "Tích vô hướng – góc giữa hai vectơ",
        "question": "<div class=\"md-p\">Cho tam giác đều $ABC$ cạnh bằng $2$. Tích vô hướng $\\overrightarrow{AB}\\cdot\\overrightarrow{BC}$ bằng</div>",
        "options": [
          "A. $2$.",
          "B. $-2$.",
          "C. $2\\sqrt3$.",
          "D. $-2\\sqrt3$."
        ],
        "answer": "B",
        "solution": "<div class=\"md-p\">Hai vectơ $\\overrightarrow{AB}$ và $\\overrightarrow{BC}$ <b>không chung gốc</b>. Dời về chung gốc $B$: $\\overrightarrow{AB}=-\\overrightarrow{BA}$.<br>Góc $(\\overrightarrow{AB},\\overrightarrow{BC})=180^\\circ-\\widehat{ABC}=120^\\circ$.<br>$\\overrightarrow{AB}\\cdot\\overrightarrow{BC}=2\\cdot2\\cdot\\cos120^\\circ=-2$. Chọn <b>B</b>.<br><i>Sai lầm thường gặp:</i> lấy góc $60^\\circ$ và ra đáp án $2$.</div>"
      },
      {
        "id": 10,
        "libraryId": "543963",
        "level": "Thông hiểu",
        "topic": "Quy tròn số gần đúng",
        "question": "<div class=\"md-p\">Cho số gần đúng $a=17{,}658$ với độ chính xác $d=0{,}1$. Số quy tròn của $a$ là</div>",
        "options": [
          "A. $17{,}7$.",
          "B. $18$.",
          "C. $17{,}66$.",
          "D. $17{,}6$."
        ],
        "answer": "B",
        "solution": "<div class=\"md-p\">$d=0{,}1$ thuộc hàng phần mười ⇒ quy tròn $a$ đến hàng <b>lớn hơn liền kề</b> là hàng đơn vị.<br>$17{,}658$: chữ số hàng phần mười là $6\\ge5$ ⇒ $18$. Chọn <b>B</b>.</div>"
      },
      {
        "id": 11,
        "libraryId": "167152",
        "level": "Nhận biết",
        "topic": "Mốt",
        "question": "<div class=\"md-p\">Một cửa hàng giày thống kê số đôi giày bán được trong tháng theo cỡ:</div><div class=\"md-table-wrap\"><table class=\"md-table\"><tr><th>Cỡ giày</th><th>38</th><th>39</th><th>40</th><th>41</th><th>42</th></tr><tr><td>Số đôi bán được</td><td>12</td><td>25</td><td>30</td><td>18</td><td>5</td></tr></table></div><div class=\"md-p\">Mốt của mẫu số liệu là</div>",
        "options": [
          "A. $30$.",
          "B. $42$.",
          "C. $40$.",
          "D. $39$."
        ],
        "answer": "C",
        "solution": "<div class=\"md-p\">Mốt là <b>giá trị</b> có tần số lớn nhất. Tần số lớn nhất là 30 ứng với cỡ giày <b>40</b>. Vậy $M_o=40$. Chọn <b>C</b>.<br><i>(30 là tần số, không phải mốt.)</i></div>"
      },
      {
        "id": 12,
        "libraryId": "863248",
        "level": "Thông hiểu",
        "topic": "Ý nghĩa độ lệch chuẩn",
        "question": "<div class=\"md-p\">Điểm trung bình môn Toán của lớp 10A và 10B đều bằng $7{,}2$. Độ lệch chuẩn điểm của lớp 10A là $0{,}8$, của lớp 10B là $1{,}5$. Nhận xét nào sau đây đúng?</div>",
        "options": [
          "A. Điểm của lớp 10B đồng đều hơn lớp 10A.",
          "B. Lớp 10A có nhiều học sinh điểm cao hơn lớp 10B.",
          "C. Mức độ phân tán điểm của hai lớp như nhau.",
          "D. Điểm của lớp 10A đồng đều hơn lớp 10B."
        ],
        "answer": "D",
        "solution": "<div class=\"md-p\">Độ lệch chuẩn đo mức độ phân tán quanh số trung bình: <b>càng nhỏ thì số liệu càng đồng đều</b>.<br>$0{,}8\\lt 1{,}5$ ⇒ điểm lớp 10A đồng đều hơn. Chọn <b>D</b>.<br>(Độ lệch chuẩn không cho biết lớp nào nhiều học sinh điểm cao hơn, nên B không kết luận được.)</div>"
      }
    ],
    "part2": [
      {
        "id": 1,
        "libraryId": "165913",
        "level": "Thông hiểu → Vận dụng cao",
        "topic": "Định lí sin – bài toán thực tế",
        "question": "<div class=\"md-p\">Hai trạm quan sát $A$ và $B$ trên bờ biển cách nhau 6 km. Cùng lúc, hai trạm phát hiện một con tàu $C$ trên biển với $\\widehat{CAB}=52^\\circ$ và $\\widehat{CBA}=68^\\circ$ (tham khảo hình vẽ). Coi bờ biển là đường thẳng $AB$.</div><div class=\"md-p\"><figure class=\"q-figure\"><img src=\"images/hk1/toan/toan-de04-p2c01.svg\" alt=\"Hai trạm quan sát và con tàu\"></figure></div>",
        "statements": [
          {
            "id": "a",
            "text": "$\\widehat{ACB}=60^\\circ$.",
            "answer": true,
            "solution": ""
          },
          {
            "id": "b",
            "text": "Con tàu ở gần trạm $A$ hơn trạm $B$.",
            "answer": false,
            "solution": ""
          },
          {
            "id": "c",
            "text": "Bán kính đường tròn đi qua ba điểm $A, B, C$ bằng $2\\sqrt3$ km.",
            "answer": true,
            "solution": ""
          },
          {
            "id": "d",
            "text": "Khoảng cách từ con tàu đến bờ biển lớn hơn 5 km.",
            "answer": true,
            "solution": ""
          }
        ],
        "solution": "<div class=\"md-p\"><b>a) Đúng.</b> $\\widehat{C}=180^\\circ-52^\\circ-68^\\circ=60^\\circ$.</div><div class=\"md-p\"><b>b) Sai.</b> Trong tam giác, cạnh đối diện góc lớn hơn thì dài hơn. $AC$ đối diện góc $B=68^\\circ$, $BC$ đối diện góc $A=52^\\circ$ ⇒ $AC\\gt BC$: tàu gần $B$ hơn.<br>(Cụ thể: $AC=\\dfrac{6\\sin68^\\circ}{\\sin60^\\circ}\\approx6{,}42$ km; $BC=\\dfrac{6\\sin52^\\circ}{\\sin60^\\circ}\\approx5{,}46$ km.)</div><div class=\"md-p\"><b>c) Đúng.</b> $R=\\dfrac{AB}{2\\sin C}=\\dfrac{6}{2\\cdot\\frac{\\sqrt3}{2}}=\\dfrac{6}{\\sqrt3}=2\\sqrt3$ km.</div><div class=\"md-p\"><b>d) Đúng.</b> Khoảng cách từ $C$ đến $AB$: $CH=AC\\cdot\\sin52^\\circ\\approx6{,}424\\cdot0{,}788\\approx5{,}06$ km $\\gt 5$ km.</div>"
      },
      {
        "id": 2,
        "libraryId": "959613",
        "level": "Thông hiểu → Vận dụng cao",
        "topic": "Tọa độ trong mặt phẳng",
        "question": "<div class=\"md-p\">Trong mặt phẳng $Oxy$, cho ba điểm $A(-1;-1)$, $B(3;1)$, $C(1;5)$.</div>",
        "statements": [
          {
            "id": "a",
            "text": "Tam giác $ABC$ vuông tại $B$.",
            "answer": true,
            "solution": ""
          },
          {
            "id": "b",
            "text": "Diện tích tam giác $ABC$ bằng $20$.",
            "answer": false,
            "solution": ""
          },
          {
            "id": "c",
            "text": "Với $D(-3;3)$ thì $ABCD$ là hình vuông.",
            "answer": true,
            "solution": ""
          },
          {
            "id": "d",
            "text": "Điểm $M$ thuộc trục $Ox$ sao cho $\\left|\\overrightarrow{MA}+\\overrightarrow{MB}\\right|$ nhỏ nhất là $M(2;0)$.",
            "answer": false,
            "solution": ""
          }
        ],
        "solution": "<div class=\"md-p\">$\\overrightarrow{BA}=(-4;-2)$, $\\overrightarrow{BC}=(-2;4)$.</div><div class=\"md-p\"><b>a) Đúng.</b> $\\overrightarrow{BA}\\cdot\\overrightarrow{BC}=8-8=0$ ⇒ $BA\\perp BC$.</div><div class=\"md-p\"><b>b) Sai.</b> $BA=BC=\\sqrt{20}=2\\sqrt5$ ⇒ $S=\\dfrac12\\cdot BA\\cdot BC=\\dfrac12\\cdot20=10$.</div><div class=\"md-p\"><b>c) Đúng.</b> $\\overrightarrow{AD}=(-2;4)=\\overrightarrow{BC}$ ⇒ $ABCD$ là hình bình hành; lại có góc $B$ vuông và $BA=BC$ ⇒ $ABCD$ là hình vuông.</div><div class=\"md-p\"><b>d) Sai.</b> Gọi $I$ là trung điểm $AB$: $I(1;0)$. Khi đó $\\overrightarrow{MA}+\\overrightarrow{MB}=2\\overrightarrow{MI}$ nên biểu thức bằng $2MI\\ge0$, nhỏ nhất bằng $0$ khi $M\\equiv I(1;0)$ (vì $I$ nằm trên $Ox$). Vậy $M(1;0)$, không phải $(2;0)$.</div>"
      }
    ],
    "part3": [
      {
        "id": 1,
        "libraryId": "544259",
        "level": "Vận dụng",
        "topic": "Bài toán tối ưu",
        "question": "<div class=\"md-p\">Trong một trò chơi pha chế, mỗi cốc nước cam cần 30 g đường, 1 lít nước, 1 g hương liệu và được 60 điểm thưởng; mỗi cốc nước táo cần 10 g đường, 1 lít nước, 4 g hương liệu và được 80 điểm thưởng. Mỗi đội được phát 240 g đường, 10 lít nước và 28 g hương liệu. Hỏi một đội có thể đạt <b>tối đa</b> bao nhiêu điểm thưởng?</div>",
        "answer": "720",
        "accepted": [
          "720"
        ],
        "solution": "<div class=\"md-p\">Gọi $x$, $y$ là số cốc nước cam, nước táo ($x,y\\in\\mathbb{N}$).<br><div class=\"math-display\">$$\\begin{cases}30x+10y\\le240\\Leftrightarrow3x+y\\le24\\\\x+y\\le10\\\\x+4y\\le28\\\\x,y\\ge0\\end{cases}\\qquad F=60x+80y.$$</div><br>Các đỉnh của miền nghiệm: $O(0;0)$, $(8;0)$, $(7;3)$ (giao $3x+y=24$ và $x+y=10$), $(4;6)$ (giao $x+y=10$ và $x+4y=28$), $(0;7)$.</div><div class=\"md-table-wrap\"><table class=\"md-table\"><tr><th>Đỉnh</th><th>$(8;0)$</th><th>$(7;3)$</th><th>$(4;6)$</th><th>$(0;7)$</th></tr><tr><td>$F$</td><td>480</td><td>660</td><td><b>720</b></td><td>560</td></tr></table></div><div class=\"md-p\">Điểm tối đa là $720$ (pha 4 cốc cam, 6 cốc táo).</div>"
      },
      {
        "id": 2,
        "libraryId": "685729",
        "level": "Vận dụng",
        "topic": "Công thức Heron – diện tích thực tế",
        "question": "<div class=\"md-p\">Một mảnh đất có dạng tứ giác $ABCD$ với $AB=20$ m, $BC=30$ m, $CD=25$ m, $DA=15$ m và đường chéo $AC=35$ m (tham khảo hình vẽ). Tính diện tích mảnh đất (đơn vị: m², làm tròn đến hàng đơn vị).</div><div class=\"md-p\"><figure class=\"q-figure\"><img src=\"images/hk1/toan/toan-de04-p3c02.svg\" alt=\"Mảnh đất tứ giác ABCD\"></figure></div>",
        "answer": "462",
        "accepted": [
          "462"
        ],
        "solution": "<div class=\"md-p\">Đường chéo $AC$ chia mảnh đất thành hai tam giác $ABC$ và $ACD$. Dùng công thức Heron $S=\\sqrt{p(p-a)(p-b)(p-c)}$:</div><ul class=\"md-list\"><li>Tam giác $ABC$ ($20;30;35$): $p=42{,}5$ ⇒ $S_1=\\sqrt{42{,}5\\cdot22{,}5\\cdot12{,}5\\cdot7{,}5}\\approx299{,}41$ m².</li><li>Tam giác $ACD$ ($35;25;15$): $p=37{,}5$ ⇒ $S_2=\\sqrt{37{,}5\\cdot2{,}5\\cdot12{,}5\\cdot22{,}5}\\approx162{,}38$ m².</li></ul><div class=\"md-p\">$S=S_1+S_2\\approx461{,}79\\approx461{,}8$ m².</div><div class=\"md-p\"><b>Đáp số ghi trên phiếu (4 ô):</b> $S\\approx461{,}79\\approx 462$ m² ⇒ tô <b>462</b>.</div>"
      },
      {
        "id": 3,
        "libraryId": "822220",
        "level": "Vận dụng",
        "topic": "Tích vô hướng – điều kiện vuông góc",
        "question": "<div class=\"md-p\">Trong mặt phẳng $Oxy$, cho $A(2;1)$, $B(-1;3)$ và $C(m;\\,m+1)$. Tìm $m$ để tam giác $ABC$ vuông tại $A$.</div>",
        "answer": "6",
        "accepted": [
          "6"
        ],
        "solution": "<div class=\"md-p\">$\\overrightarrow{AB}=(-3;2)$, $\\overrightarrow{AC}=(m-2;\\,m)$.<br>Tam giác vuông tại $A\\Leftrightarrow\\overrightarrow{AB}\\cdot\\overrightarrow{AC}=0\\Leftrightarrow-3(m-2)+2m=0\\Leftrightarrow -m+6=0\\Leftrightarrow m=6$.<br>Kiểm tra: $C(6;7)$, $\\overrightarrow{AC}=(4;6)\\ne\\vec0$ ⇒ thỏa mãn.</div>"
      },
      {
        "id": 4,
        "libraryId": "280674",
        "level": "Vận dụng",
        "topic": "Số trung bình",
        "question": "<div class=\"md-p\">Điểm trung bình 5 bài kiểm tra môn Toán của An là $7{,}2$. An muốn sau bài kiểm tra thứ 6, điểm trung bình của 6 bài đạt đúng $7{,}5$. Hỏi bài thứ 6 An cần đạt bao nhiêu điểm?</div>",
        "answer": "9",
        "accepted": [
          "9"
        ],
        "solution": "<div class=\"md-p\">Tổng điểm 5 bài: $7{,}2\\cdot5=36$. Tổng điểm 6 bài cần đạt: $7{,}5\\cdot6=45$.<br>Điểm bài thứ 6: $45-36=9$.</div>"
      }
    ],
    "part4": [
      {
        "id": 1,
        "libraryId": "917520",
        "level": "Vận dụng cao",
        "topic": "Tập hợp có tham số",
        "points": 1,
        "question": "<div class=\"md-p\">Cho $A=[-3;5]$ và $B=(2m-1;\\,m+4)$.<br>a) Với $m=1$, tìm $A\\cap B$, $A\\cup B$ và $A\\setminus B$.<br>b) Tìm tất cả các giá trị của $m$ để $B\\subset A$.</div>",
        "solution": "<div class=\"md-p\"><b>a) (0,5 điểm)</b> Với $m=1$: $B=(1;5)$.</div><ul class=\"md-list\"><li>$A\\cap B=(1;5)$; $A\\cup B=[-3;5]$. <i>(0,25 đ)</i></li><li>$A\\setminus B=[-3;1]\\cup\\{5\\}$ (vì $5\\in A$ nhưng $5\\notin B$). <i>(0,25 đ)</i></li></ul><div class=\"md-p\"><b>b) (0,5 điểm)</b></div><ul class=\"md-list\"><li>Trường hợp $B=\\varnothing$: $2m-1\\ge m+4\\Leftrightarrow m\\ge5$. Khi đó $B\\subset A$ luôn đúng. <i>(0,125 đ)</i></li><li>Trường hợp $B\\ne\\varnothing$ ($m\\lt 5$): $B\\subset A\\Leftrightarrow\\begin{cases}2m-1\\ge-3\\\\ m+4\\le5\\end{cases}\\Leftrightarrow\\begin{cases}m\\ge-1\\\\m\\le1\\end{cases}$. Kết hợp $m\\lt 5$: $-1\\le m\\le1$. <i>(0,25 đ)</i></li></ul><div class=\"md-p\">Vậy $-1\\le m\\le1$ hoặc $m\\ge5$. <i>(0,125 đ)</i><br><i>Lưu ý:</i> $B$ là khoảng mở nên các đầu mút được phép bằng $-3$ và $5$. Nhiều bạn quên trường hợp $B=\\varnothing$.</div>"
      },
      {
        "id": 2,
        "libraryId": "254062",
        "level": "Vận dụng",
        "topic": "Tọa độ trong mặt phẳng",
        "points": 1,
        "question": "<div class=\"md-p\">Trong mặt phẳng $Oxy$, cho $A(2;3)$, $B(-1;-1)$, $C(6;0)$.<br>a) Chứng minh tam giác $ABC$ vuông cân. Tính diện tích tam giác $ABC$.<br>b) Tìm tọa độ tâm $I$, bán kính $R$ của đường tròn ngoại tiếp tam giác $ABC$ và tọa độ điểm $E$ sao cho $ABEC$ là hình vuông.</div>",
        "solution": "<div class=\"md-p\"><b>a) (0,5 điểm)</b> $\\overrightarrow{AB}=(-3;-4)$, $\\overrightarrow{AC}=(4;-3)$.<br>$\\overrightarrow{AB}\\cdot\\overrightarrow{AC}=-12+12=0$ ⇒ $AB\\perp AC$; $AB=AC=5$ ⇒ tam giác vuông cân tại $A$. <i>(0,25 đ)</i><br>$S=\\dfrac12\\cdot5\\cdot5=12{,}5$ (đvdt). <i>(0,25 đ)</i></div><div class=\"md-p\"><b>b) (0,5 điểm)</b> Tam giác vuông tại $A$ ⇒ $I$ là trung điểm cạnh huyền $BC$: $I\\left(\\dfrac52;-\\dfrac12\\right)$, $R=\\dfrac{BC}{2}=\\dfrac{5\\sqrt2}{2}$. <i>(0,25 đ)</i><br>$ABEC$ là hình vuông (đã có góc $A$ vuông, $AB=AC$) $\\Leftrightarrow ABEC$ là hình bình hành $\\Leftrightarrow\\overrightarrow{AB}=\\overrightarrow{CE}$<br>$\\Leftrightarrow (x_E-6;\\,y_E-0)=(-3;-4)\\Leftrightarrow E(3;-4)$. <i>(0,25 đ)</i></div>"
      },
      {
        "id": 3,
        "libraryId": "964895",
        "level": "Vận dụng cao",
        "topic": "Tích vô hướng – đường phân giác",
        "points": 1,
        "question": "<div class=\"md-p\">Cho tam giác $ABC$ có $AB=3$, $AC=5$, $BC=7$.<br>a) Tính $\\overrightarrow{AB}\\cdot\\overrightarrow{AC}$ và số đo góc $A$.<br>b) Gọi $D$ là chân đường phân giác trong của góc $A$. Biểu diễn $\\overrightarrow{AD}$ theo $\\overrightarrow{AB},\\overrightarrow{AC}$ và tính độ dài $AD$.</div>",
        "solution": "<div class=\"md-p\"><b>a) (0,5 điểm)</b> $\\overrightarrow{BC}=\\overrightarrow{AC}-\\overrightarrow{AB}\\Rightarrow BC^2=AC^2+AB^2-2\\overrightarrow{AB}\\cdot\\overrightarrow{AC}$<br>$\\Rightarrow\\overrightarrow{AB}\\cdot\\overrightarrow{AC}=\\dfrac{9+25-49}{2}=-\\dfrac{15}{2}$. <i>(0,25 đ)</i><br>$\\cos A=\\dfrac{-15/2}{3\\cdot5}=-\\dfrac12\\Rightarrow\\widehat{A}=120^\\circ$. <i>(0,25 đ)</i></div><div class=\"md-p\"><b>b) (0,5 điểm)</b> Tính chất đường phân giác: $\\dfrac{DB}{DC}=\\dfrac{AB}{AC}=\\dfrac35$ ⇒ $\\overrightarrow{BD}=\\dfrac38\\overrightarrow{BC}$.<br>$\\overrightarrow{AD}=\\overrightarrow{AB}+\\dfrac38\\left(\\overrightarrow{AC}-\\overrightarrow{AB}\\right)=\\dfrac58\\overrightarrow{AB}+\\dfrac38\\overrightarrow{AC}$. <i>(0,25 đ)</i><br>$AD^2=\\dfrac{1}{64}\\left(25AB^2+9AC^2+30\\,\\overrightarrow{AB}\\cdot\\overrightarrow{AC}\\right)=\\dfrac{1}{64}\\left(225+225-225\\right)=\\dfrac{225}{64}$ ⇒ $AD=\\dfrac{15}{8}$. <i>(0,25 đ)</i></div>"
      }
    ]
  },
  {
    "code": "1005",
    "title": "ĐỀ ÔN TẬP HỌC KÌ I – TOÁN 10 (ĐỀ SỐ 05 • MÃ ĐỀ 1005)",
    "subject": "Toán 10",
    "grade": "10",
    "setName": "Ôn tập cuối học kì I",
    "number": 5,
    "timeMinutes": 90,
    "scoring": {
      "p1": 0.25,
      "p2": "bgd",
      "p2PerQ": 1,
      "p3": 0.5,
      "p4": 1
    },
    "part1": [
      {
        "id": 1,
        "libraryId": "408900",
        "level": "Nhận biết",
        "topic": "Mệnh đề – kí hiệu ∀, ∃",
        "question": "<div class=\"md-p\">Mệnh đề \"Mọi số thực đều có bình phương không âm\" được viết là</div>",
        "options": [
          "A. $\\exists x\\in\\mathbb{R},\\ x^2\\ge0$.",
          "B. $\\forall x\\in\\mathbb{R},\\ x^2\\ge0$.",
          "C. $\\forall x\\in\\mathbb{R},\\ x^2\\gt 0$.",
          "D. $\\exists x\\in\\mathbb{R},\\ x^2\\lt 0$."
        ],
        "answer": "B",
        "solution": "<div class=\"md-p\">\"Mọi\" ứng với kí hiệu $\\forall$; \"không âm\" nghĩa là $\\ge0$ (khác với \"dương\" là $\\gt 0$). Chọn <b>B</b>.</div>"
      },
      {
        "id": 2,
        "libraryId": "832873",
        "level": "Thông hiểu",
        "topic": "Các phép toán trên tập hợp",
        "question": "<div class=\"md-p\">Cho $A=\\{1;2;3;4;5\\}$ và $B=\\{2;4;6\\}$. Số phần tử của tập hợp $(A\\setminus B)\\cup(B\\setminus A)$ là</div>",
        "options": [
          "A. $3$.",
          "B. $5$.",
          "C. $4$.",
          "D. $2$."
        ],
        "answer": "C",
        "solution": "<div class=\"md-p\">$A\\setminus B=\\{1;3;5\\}$ (thuộc $A$, không thuộc $B$); $B\\setminus A=\\{6\\}$.<br>$(A\\setminus B)\\cup(B\\setminus A)=\\{1;3;5;6\\}$ có $4$ phần tử. Chọn <b>C</b>.</div>"
      },
      {
        "id": 3,
        "libraryId": "553332",
        "level": "Thông hiểu",
        "topic": "Biểu diễn miền nghiệm của bất phương trình bậc nhất hai ẩn",
        "question": "<div class=\"md-p\">Phần <b>không bị gạch</b> (kể cả đường thẳng bờ) trong hình vẽ dưới đây là miền nghiệm của bất phương trình nào?</div><div class=\"md-p\"><figure class=\"q-figure\"><img src=\"images/hk1/toan/toan-de05-p1c03.svg\" alt=\"Miền nghiệm\"></figure></div>",
        "options": [
          "A. $3x+2y\\le6$.",
          "B. $3x+2y\\ge6$.",
          "C. $2x+3y\\le6$.",
          "D. $2x+3y\\ge6$."
        ],
        "answer": "A",
        "solution": "<div class=\"md-p\">Đường thẳng bờ đi qua hai điểm $(2;0)$ và $(0;3)$. Thử phương trình $3x+2y=6$: $(2;0)$ cho $6=6$ ✓; $(0;3)$ cho $6=6$ ✓. Vậy bờ là $3x+2y=6$ (loại C, D).<br>Miền không bị gạch chứa gốc $O(0;0)$: $3\\cdot0+2\\cdot0=0\\le6$ ✓ ⇒ miền nghiệm là $3x+2y\\le6$. Chọn <b>A</b>.</div>"
      },
      {
        "id": 4,
        "libraryId": "867578",
        "level": "Thông hiểu",
        "topic": "Giá trị lượng giác của hai góc phụ nhau",
        "question": "<div class=\"md-p\">Giá trị của biểu thức $P=\\sin^2 25^\\circ+\\sin^2 65^\\circ+\\tan40^\\circ\\cdot\\tan50^\\circ$ là</div>",
        "options": [
          "A. $1$.",
          "B. $2$.",
          "C. $0$.",
          "D. $3$."
        ],
        "answer": "B",
        "solution": "<div class=\"md-p\">Hai góc phụ nhau: $\\sin65^\\circ=\\cos25^\\circ$; $\\tan50^\\circ=\\cot40^\\circ$.<br>$P=\\sin^225^\\circ+\\cos^225^\\circ+\\tan40^\\circ\\cdot\\cot40^\\circ=1+1=2$. Chọn <b>B</b>.</div>"
      },
      {
        "id": 5,
        "libraryId": "260115",
        "level": "Nhận biết",
        "topic": "Hai vectơ cùng hướng",
        "question": "<div class=\"md-p\">Cho ba điểm phân biệt $A, B, C$ thẳng hàng, trong đó $B$ nằm giữa $A$ và $C$ (tham khảo hình vẽ). Cặp vectơ nào sau đây <b>cùng hướng</b>?</div><div class=\"md-p\"><figure class=\"q-figure\"><img src=\"images/hk1/toan/toan-de05-p1c05.svg\" alt=\"Ba điểm thẳng hàng\"></figure></div>",
        "options": [
          "A. $\\overrightarrow{AB}$ và $\\overrightarrow{CB}$.",
          "B. $\\overrightarrow{BA}$ và $\\overrightarrow{BC}$.",
          "C. $\\overrightarrow{CA}$ và $\\overrightarrow{AB}$.",
          "D. $\\overrightarrow{AB}$ và $\\overrightarrow{BC}$."
        ],
        "answer": "D",
        "solution": "<div class=\"md-p\">Theo hình: $\\overrightarrow{AB}$, $\\overrightarrow{BC}$, $\\overrightarrow{AC}$ đều hướng từ trái sang phải; $\\overrightarrow{CB}$, $\\overrightarrow{BA}$, $\\overrightarrow{CA}$ hướng từ phải sang trái.<br>Chỉ có cặp $\\overrightarrow{AB}$, $\\overrightarrow{BC}$ cùng hướng. Chọn <b>D</b>.</div>"
      },
      {
        "id": 6,
        "libraryId": "878264",
        "level": "Thông hiểu",
        "topic": "Tổng, hiệu vectơ trong hình bình hành",
        "question": "<div class=\"md-p\">Cho hình bình hành $ABCD$ tâm $O$. Vectơ $\\overrightarrow{OA}-\\overrightarrow{OB}+\\overrightarrow{DC}$ bằng</div>",
        "options": [
          "A. $\\overrightarrow{AC}$.",
          "B. $2\\overrightarrow{AB}$.",
          "C. $\\vec0$.",
          "D. $\\overrightarrow{BD}$."
        ],
        "answer": "C",
        "solution": "<div class=\"md-p\">$\\overrightarrow{OA}-\\overrightarrow{OB}=\\overrightarrow{BA}$ (quy tắc hiệu).<br>Trong hình bình hành $\\overrightarrow{DC}=\\overrightarrow{AB}$ ⇒ $\\overrightarrow{BA}+\\overrightarrow{AB}=\\vec0$. Chọn <b>C</b>.</div>"
      },
      {
        "id": 7,
        "libraryId": "980941",
        "level": "Thông hiểu",
        "topic": "Hai vectơ cùng phương",
        "question": "<div class=\"md-p\">Cho hai vectơ $\\vec a$, $\\vec b$ không cùng phương. Vectơ nào sau đây <b>cùng phương</b> với vectơ $\\vec u=2\\vec a-3\\vec b$?</div>",
        "options": [
          "A. $2\\vec a+3\\vec b$.",
          "B. $-4\\vec a+6\\vec b$.",
          "C. $4\\vec a-3\\vec b$.",
          "D. $-2\\vec a-3\\vec b$."
        ],
        "answer": "B",
        "solution": "<div class=\"md-p\">$-4\\vec a+6\\vec b=-2(2\\vec a-3\\vec b)=-2\\vec u$ ⇒ cùng phương với $\\vec u$ (ngược hướng). Chọn <b>B</b>.<br>Các vectơ còn lại có tỉ số hệ số $\\dfrac{\\text{hệ số của }\\vec a}{\\text{hệ số của }\\vec b}$ khác $\\dfrac{2}{-3}$ nên không cùng phương với $\\vec u$.</div>"
      },
      {
        "id": 8,
        "libraryId": "115666",
        "level": "Thông hiểu",
        "topic": "Tọa độ trọng tâm",
        "question": "<div class=\"md-p\">Trong mặt phẳng $Oxy$, tam giác $ABC$ có $A(1;3)$, $B(-2;4)$ và trọng tâm $G(0;2)$. Tọa độ đỉnh $C$ là</div>",
        "options": [
          "A. $(1;-1)$.",
          "B. $(-1;1)$.",
          "C. $(1;9)$.",
          "D. $(3;-5)$."
        ],
        "answer": "A",
        "solution": "<div class=\"md-p\">$x_C=3x_G-x_A-x_B=0-1+2=1$; $y_C=3y_G-y_A-y_B=6-3-4=-1$.<br>Vậy $C(1;-1)$. Chọn <b>A</b>.</div>"
      },
      {
        "id": 9,
        "libraryId": "157143",
        "level": "Thông hiểu",
        "topic": "Độ dài vectơ theo tọa độ",
        "question": "<div class=\"md-p\">Trong mặt phẳng $Oxy$, cho $\\vec a=(3;4)$, $\\vec b=(4;-3)$. Độ dài của vectơ $\\vec a+\\vec b$ là</div>",
        "options": [
          "A. $10$.",
          "B. $5\\sqrt2$.",
          "C. $7$.",
          "D. $\\sqrt2$."
        ],
        "answer": "B",
        "solution": "<div class=\"md-p\">$\\vec a+\\vec b=(7;1)$ ⇒ $|\\vec a+\\vec b|=\\sqrt{49+1}=\\sqrt{50}=5\\sqrt2$. Chọn <b>B</b>.<br>*(Có thể kiểm tra: $\\vec a\\perp\\vec b$ và $|\\vec a|=|\\vec b|=5$ nên $|\\vec a+\\vec b|=5\\sqrt2$.)*</div>"
      },
      {
        "id": 10,
        "libraryId": "601416",
        "level": "Thông hiểu",
        "topic": "Quy tròn số gần đúng",
        "question": "<div class=\"md-p\">Cho số gần đúng $a=0{,}1347$ với độ chính xác $d=0{,}001$. Số quy tròn của $a$ là</div>",
        "options": [
          "A. $0{,}13$.",
          "B. $0{,}135$.",
          "C. $0{,}1$.",
          "D. $0{,}14$."
        ],
        "answer": "A",
        "solution": "<div class=\"md-p\">$d=0{,}001$ thuộc hàng phần nghìn ⇒ quy tròn đến hàng phần trăm.<br>$0{,}1347$: chữ số hàng phần nghìn là $4\\lt 5$ ⇒ $0{,}13$. Chọn <b>A</b>.</div>"
      },
      {
        "id": 11,
        "libraryId": "150287",
        "level": "Nhận biết",
        "topic": "Trung vị",
        "question": "<div class=\"md-p\">Trung vị của mẫu số liệu $3;\\ 5;\\ 5;\\ 6;\\ 7;\\ 8;\\ 9;\\ 13$ là</div>",
        "options": [
          "A. $6$.",
          "B. $6{,}5$.",
          "C. $7$.",
          "D. $7{,}5$."
        ],
        "answer": "B",
        "solution": "<div class=\"md-p\">Mẫu đã sắp xếp, $n=8$ chẵn ⇒ $M_e$ là trung bình của số thứ 4 và thứ 5: $M_e=\\dfrac{6+7}{2}=6{,}5$. Chọn <b>B</b>.</div>"
      },
      {
        "id": 12,
        "libraryId": "118399",
        "level": "Thông hiểu",
        "topic": "Khoảng tứ phân vị",
        "question": "<div class=\"md-p\">Nhiệt độ cao nhất ($^\\circ$C) của 7 ngày trong tuần tại một thành phố là: $31;\\ 33;\\ 29;\\ 35;\\ 34;\\ 30;\\ 32$. Khoảng tứ phân vị của mẫu số liệu là</div>",
        "options": [
          "A. $6$.",
          "B. $4$.",
          "C. $5$.",
          "D. $3$."
        ],
        "answer": "B",
        "solution": "<div class=\"md-p\">Sắp xếp: $29;30;31;\\mathbf{32};33;34;35$ ⇒ $Q_2=32$.<br>Nửa dưới $29;30;31$ ⇒ $Q_1=30$; nửa trên $33;34;35$ ⇒ $Q_3=34$.<br>$\\Delta_Q=34-30=4$. Chọn <b>B</b>. <i>(6 là khoảng biến thiên.)</i></div>"
      }
    ],
    "part2": [
      {
        "id": 1,
        "libraryId": "826812",
        "level": "Thông hiểu → Vận dụng cao",
        "topic": "Giải tam giác – bài toán thực tế",
        "question": "<div class=\"md-p\">Một cây $BC$ mọc thẳng đứng trên một con dốc nghiêng $15^\\circ$ so với phương nằm ngang. Từ điểm $A$ ở chân dốc, cách gốc cây $B$ một đoạn $AB=30$ m (đo dọc theo mặt dốc), một người nhìn lên ngọn cây $C$ với góc nâng $45^\\circ$ so với phương nằm ngang (tham khảo hình vẽ).</div><div class=\"md-p\"><figure class=\"q-figure\"><img src=\"images/hk1/toan/toan-de05-p2c01.svg\" alt=\"Cây trên dốc\"></figure></div>",
        "statements": [
          {
            "id": "a",
            "text": "$\\widehat{CAB}=30^\\circ$.",
            "answer": true,
            "solution": ""
          },
          {
            "id": "b",
            "text": "$\\widehat{ABC}=75^\\circ$.",
            "answer": false,
            "solution": ""
          },
          {
            "id": "c",
            "text": "Chiều cao của cây là $BC=15\\sqrt2$ m.",
            "answer": true,
            "solution": ""
          },
          {
            "id": "d",
            "text": "Khoảng cách từ $A$ đến ngọn cây lớn hơn 41 m.",
            "answer": false,
            "solution": ""
          }
        ],
        "solution": "<div class=\"md-p\"><b>a) Đúng.</b> Góc nâng (so với phương ngang) là $45^\\circ$, mặt dốc nghiêng $15^\\circ$ ⇒ $\\widehat{CAB}=45^\\circ-15^\\circ=30^\\circ$.</div><div class=\"md-p\"><b>b) Sai.</b> Kẻ đường nằm ngang qua $B$. Tia $BA$ hướng xuống dưới phương ngang một góc $15^\\circ$, tia $BC$ hướng thẳng đứng lên trên ($90^\\circ$ so với phương ngang) ⇒ $\\widehat{ABC}=90^\\circ+15^\\circ=105^\\circ$.</div><div class=\"md-p\"><b>c) Đúng.</b> $\\widehat{ACB}=180^\\circ-30^\\circ-105^\\circ=45^\\circ$. Định lí sin:<br>$BC=\\dfrac{AB\\sin\\widehat{CAB}}{\\sin\\widehat{ACB}}=\\dfrac{30\\cdot\\frac12}{\\frac{\\sqrt2}{2}}=\\dfrac{30}{\\sqrt2}=15\\sqrt2\\approx21{,}2$ m.</div><div class=\"md-p\"><b>d) Sai.</b> $AC=\\dfrac{AB\\sin105^\\circ}{\\sin45^\\circ}=\\dfrac{30\\cdot0{,}9659}{0{,}7071}\\approx40{,}98$ m $\\lt 41$ m.</div>"
      },
      {
        "id": 2,
        "libraryId": "791008",
        "level": "Thông hiểu → Vận dụng cao",
        "topic": "Vectơ và tích vô hướng trong hình vuông",
        "question": "<div class=\"md-p\">Cho hình vuông $ABCD$ cạnh $a$. Gọi $M$ là trung điểm của $BC$, $N$ là trung điểm của $CD$ (tham khảo hình vẽ).</div><div class=\"md-p\"><figure class=\"q-figure\"><img src=\"images/hk1/toan/toan-de05-p2c02.svg\" alt=\"Hình vuông ABCD với M, N\"></figure></div>",
        "statements": [
          {
            "id": "a",
            "text": "$\\overrightarrow{AC}\\cdot\\overrightarrow{AB}=a^2\\sqrt2$.",
            "answer": false,
            "solution": ""
          },
          {
            "id": "b",
            "text": "$\\left|\\overrightarrow{AB}+\\overrightarrow{AC}+\\overrightarrow{AD}\\right|=2a\\sqrt2$.",
            "answer": true,
            "solution": ""
          },
          {
            "id": "c",
            "text": "$\\overrightarrow{DM}=\\overrightarrow{AB}-\\dfrac12\\overrightarrow{AD}$.",
            "answer": true,
            "solution": ""
          },
          {
            "id": "d",
            "text": "$\\cos\\widehat{MAN}=\\dfrac35$.",
            "answer": false,
            "solution": ""
          }
        ],
        "solution": "<div class=\"md-p\">Ta có $\\overrightarrow{AB}\\cdot\\overrightarrow{AD}=0$, $AB=AD=a$.</div><div class=\"md-p\"><b>a) Sai.</b> $\\overrightarrow{AC}\\cdot\\overrightarrow{AB}=AC\\cdot AB\\cdot\\cos45^\\circ=a\\sqrt2\\cdot a\\cdot\\dfrac{\\sqrt2}{2}=a^2$.</div><div class=\"md-p\"><b>b) Đúng.</b> $\\overrightarrow{AB}+\\overrightarrow{AD}=\\overrightarrow{AC}$ ⇒ tổng bằng $2\\overrightarrow{AC}$, độ dài $2a\\sqrt2$.</div><div class=\"md-p\"><b>c) Đúng.</b> $\\overrightarrow{DM}=\\overrightarrow{DC}+\\overrightarrow{CM}=\\overrightarrow{AB}+\\dfrac12\\overrightarrow{CB}=\\overrightarrow{AB}-\\dfrac12\\overrightarrow{AD}$.</div><div class=\"md-p\"><b>d) Sai.</b> $\\overrightarrow{AM}=\\overrightarrow{AB}+\\dfrac12\\overrightarrow{AD}$, $\\overrightarrow{AN}=\\overrightarrow{AD}+\\dfrac12\\overrightarrow{AB}$.<br>$\\overrightarrow{AM}\\cdot\\overrightarrow{AN}=\\dfrac12AB^2+\\dfrac12AD^2=a^2$; $AM=AN=\\sqrt{a^2+\\dfrac{a^2}{4}}=\\dfrac{a\\sqrt5}{2}$.<br>$\\cos\\widehat{MAN}=\\dfrac{a^2}{\\frac{5a^2}{4}}=\\dfrac45$, không phải $\\dfrac35$.</div>"
      }
    ],
    "part3": [
      {
        "id": 1,
        "libraryId": "407677",
        "level": "Vận dụng cao",
        "topic": "Bài toán tối ưu – chi phí nhỏ nhất",
        "question": "<div class=\"md-p\">Một công ty cần vận chuyển cùng lúc 140 người và 9 tấn hàng. Nơi cho thuê xe có tối đa 10 xe loại $A$ và 9 xe loại $B$. Mỗi xe loại $A$ chở được 20 người và 0,6 tấn hàng, giá thuê 4 triệu đồng; mỗi xe loại $B$ chở được 10 người và 1,5 tấn hàng, giá thuê 3 triệu đồng. Hỏi chi phí thuê xe <b>thấp nhất</b> là bao nhiêu triệu đồng?</div>",
        "answer": "32",
        "accepted": [
          "32"
        ],
        "solution": "<div class=\"md-p\">Gọi $x$, $y$ là số xe loại $A$, $B$ ($x,y\\in\\mathbb{N}$).<br><div class=\"math-display\">$$\\begin{cases}0\\le x\\le10;\\quad 0\\le y\\le9\\\\ 20x+10y\\ge140\\Leftrightarrow 2x+y\\ge14\\\\ 0{,}6x+1{,}5y\\ge9\\Leftrightarrow 2x+5y\\ge30\\end{cases}\\qquad F=4x+3y.$$</div><br>Các đỉnh của miền nghiệm:</div><ul class=\"md-list\"><li>$(5;4)$: giao của $2x+y=14$ và $2x+5y=30$;</li><li>$(2{,}5;9)$: giao của $2x+y=14$ và $y=9$;</li><li>$(10;9)$; $(10;2)$: giao của $2x+5y=30$ và $x=10$.</li></ul><div class=\"md-table-wrap\"><table class=\"md-table\"><tr><th>Đỉnh</th><th>$(5;4)$</th><th>$(2{,}5;9)$</th><th>$(10;9)$</th><th>$(10;2)$</th></tr><tr><td>$F$</td><td><b>32</b></td><td>37</td><td>67</td><td>46</td></tr></table></div><div class=\"md-p\">$F$ nhỏ nhất bằng $32$ tại $(5;4)$ (là số nguyên, thỏa mãn). Chi phí thấp nhất 32 triệu đồng.</div>"
      },
      {
        "id": 2,
        "libraryId": "872743",
        "level": "Vận dụng",
        "topic": "Định lí côsin",
        "question": "<div class=\"md-p\">Một bạn đạp xe đi thẳng từ $A$ đến $B$ dài 6 km, sau đó rẽ sang đường khác đi thẳng thêm 4 km đến $C$, biết $\\widehat{ABC}=120^\\circ$. Tính khoảng cách $AC$ (đơn vị: km, làm tròn đến hàng phần trăm).</div>",
        "answer": "8,72",
        "accepted": [
          "8,72",
          "8.72"
        ],
        "solution": "<div class=\"md-p\">$AC^2=AB^2+BC^2-2\\cdot AB\\cdot BC\\cdot\\cos120^\\circ=36+16-2\\cdot6\\cdot4\\cdot\\left(-\\dfrac12\\right)=52+24=76$.<br>$AC=\\sqrt{76}\\approx8{,}718\\approx8{,}72$ km.</div>"
      },
      {
        "id": 3,
        "libraryId": "839620",
        "level": "Vận dụng",
        "topic": "Tổng hai vectơ – vận tốc",
        "question": "<div class=\"md-p\">Một máy bay bay theo hướng Đông với vận tốc 600 km/h (so với không khí). Gió thổi theo hướng Đông Bắc (hợp với hướng Đông một góc $45^\\circ$) với vận tốc 50 km/h. Tính tốc độ thực của máy bay so với mặt đất (đơn vị: km/h, làm tròn đến hàng đơn vị).</div>",
        "answer": "636",
        "accepted": [
          "636"
        ],
        "solution": "<div class=\"md-p\">Vận tốc thực $\\vec v=\\vec v_1+\\vec v_2$, với $(\\vec v_1,\\vec v_2)=45^\\circ$.<br>$v^2=v_1^2+v_2^2+2v_1v_2\\cos45^\\circ=600^2+50^2+2\\cdot600\\cdot50\\cdot\\dfrac{\\sqrt2}{2}\\approx360000+2500+42426{,}4=404926{,}4$.<br>$v\\approx636{,}34\\approx636{,}3$ km/h.</div><div class=\"md-p\"><b>Đáp số ghi trên phiếu (4 ô):</b> $v\\approx636{,}34\\approx 636$ km/h ⇒ tô <b>636</b>.</div>"
      },
      {
        "id": 4,
        "libraryId": "595420",
        "level": "Vận dụng",
        "topic": "Phương sai",
        "question": "<div class=\"md-p\">Số sản phẩm lỗi của một dây chuyền trong 8 ngày lần lượt là: $2;\\ 0;\\ 3;\\ 1;\\ 4;\\ 2;\\ 3;\\ 1$. Tính phương sai của mẫu số liệu.</div>",
        "answer": "1,5",
        "accepted": [
          "1,5",
          "1.5"
        ],
        "solution": "<div class=\"md-p\">$\\bar x=\\dfrac{2+0+3+1+4+2+3+1}{8}=\\dfrac{16}{8}=2$.<br>Bình phương độ lệch: $0;4;1;1;4;0;1;1$, tổng bằng $12$.<br>$s^2=\\dfrac{12}{8}=1{,}5$.</div>"
      }
    ],
    "part4": [
      {
        "id": 1,
        "libraryId": "684114",
        "level": "Vận dụng",
        "topic": "Tập hợp",
        "points": 1,
        "question": "<div class=\"md-p\">Cho $A=\\{x\\in\\mathbb{R}\\mid -2\\le x\\le 4\\}$ và $B=(-\\infty;2)\\cup(5;+\\infty)$.<br>a) Tìm $A\\cap B$, $A\\cup B$ và $C_{\\mathbb{R}}B$.<br>b) Cho $C=[m;\\,m+1]$. Tìm $m$ để $C\\subset A\\setminus B$.</div>",
        "solution": "<div class=\"md-p\"><b>a) (0,5 điểm)</b> $A=[-2;4]$.</div><ul class=\"md-list\"><li>$A\\cap B=[-2;2)$. <i>(0,125 đ)</i></li><li>$A\\cup B=(-\\infty;4]\\cup(5;+\\infty)$. <i>(0,125 đ)</i></li><li>$C_{\\mathbb{R}}B=[2;5]$. <i>(0,25 đ)</i></li></ul><div class=\"md-p\"><b>b) (0,5 điểm)</b> $A\\setminus B=A\\cap C_{\\mathbb{R}}B=[2;4]$. <i>(0,25 đ)</i><br>$C\\subset[2;4]\\Leftrightarrow\\begin{cases}m\\ge2\\\\m+1\\le4\\end{cases}\\Leftrightarrow2\\le m\\le3$. <i>(0,25 đ)</i></div>"
      },
      {
        "id": 2,
        "libraryId": "425723",
        "level": "Vận dụng",
        "topic": "Tọa độ – trực tâm tam giác",
        "points": 1,
        "question": "<div class=\"md-p\">Trong mặt phẳng $Oxy$, cho $A(1;1)$, $B(5;3)$, $C(3;-1)$.<br>a) Chứng minh tam giác $ABC$ cân. Tính chu vi tam giác $ABC$.<br>b) Tìm tọa độ trực tâm $H$ của tam giác $ABC$.</div>",
        "solution": "<div class=\"md-p\"><b>a) (0,5 điểm)</b> $\\overrightarrow{AB}=(4;2)$, $\\overrightarrow{AC}=(2;-2)$, $\\overrightarrow{BC}=(-2;-4)$.<br>$AB=\\sqrt{20}=2\\sqrt5$; $BC=\\sqrt{20}=2\\sqrt5$; $AC=\\sqrt8=2\\sqrt2$. <i>(0,25 đ)</i><br>$AB=BC$ ⇒ tam giác cân tại $B$. Chu vi $=4\\sqrt5+2\\sqrt2$. <i>(0,25 đ)</i></div><div class=\"md-p\"><b>b) (0,5 điểm)</b> Gọi $H(x;y)$: $\\overrightarrow{AH}=(x-1;y-1)$, $\\overrightarrow{BH}=(x-5;y-3)$.<br>$\\begin{cases}\\overrightarrow{AH}\\cdot\\overrightarrow{BC}=0\\\\ \\overrightarrow{BH}\\cdot\\overrightarrow{AC}=0\\end{cases}\\Leftrightarrow\\begin{cases}-2(x-1)-4(y-1)=0\\\\ 2(x-5)-2(y-3)=0\\end{cases}\\Leftrightarrow\\begin{cases}x+2y=3\\\\ x-y=2\\end{cases}$ <i>(0,25 đ)</i><br>$\\Leftrightarrow x=\\dfrac73,\\ y=\\dfrac13$. Vậy $H\\left(\\dfrac73;\\dfrac13\\right)$. <i>(0,25 đ)</i><br><i>Kiểm tra:</i> tam giác cân tại $B$ nên $H$ nằm trên trung tuyến từ $B$ (qua trung điểm $(2;0)$ của $AC$), đường này có phương trình $y=x-2$: $\\dfrac13=\\dfrac73-2$ ✓.</div>"
      },
      {
        "id": 3,
        "libraryId": "962157",
        "level": "Vận dụng cao",
        "topic": "Vectơ – chứng minh thẳng hàng",
        "points": 1,
        "question": "<div class=\"md-p\">Cho tam giác $ABC$. Điểm $I$ thỏa mãn $\\overrightarrow{IA}+2\\overrightarrow{IB}+3\\overrightarrow{IC}=\\vec0$.<br>a) Biểu diễn $\\overrightarrow{AI}$ theo $\\overrightarrow{AB}$ và $\\overrightarrow{AC}$.<br>b) Gọi $E$ là điểm trên cạnh $AC$ sao cho $AE=3EC$. Chứng minh ba điểm $B, I, E$ thẳng hàng.</div>",
        "solution": "<div class=\"md-p\"><b>a) (0,5 điểm)</b> Chen điểm $A$: $\\overrightarrow{IB}=\\overrightarrow{IA}+\\overrightarrow{AB}$, $\\overrightarrow{IC}=\\overrightarrow{IA}+\\overrightarrow{AC}$.<br>$\\overrightarrow{IA}+2\\overrightarrow{IA}+2\\overrightarrow{AB}+3\\overrightarrow{IA}+3\\overrightarrow{AC}=\\vec0\\Leftrightarrow6\\overrightarrow{IA}=-2\\overrightarrow{AB}-3\\overrightarrow{AC}$. <i>(0,25 đ)</i><br>$\\Rightarrow\\overrightarrow{AI}=\\dfrac13\\overrightarrow{AB}+\\dfrac12\\overrightarrow{AC}$. <i>(0,25 đ)</i></div><div class=\"md-p\"><b>b) (0,5 điểm)</b> $AE=3EC$, $E$ thuộc cạnh $AC$ ⇒ $\\overrightarrow{AE}=\\dfrac34\\overrightarrow{AC}$.<br>$\\overrightarrow{BE}=\\overrightarrow{AE}-\\overrightarrow{AB}=\\dfrac34\\overrightarrow{AC}-\\overrightarrow{AB}$. <i>(0,125 đ)</i><br>$\\overrightarrow{BI}=\\overrightarrow{AI}-\\overrightarrow{AB}=\\dfrac12\\overrightarrow{AC}-\\dfrac23\\overrightarrow{AB}=\\dfrac23\\left(\\dfrac34\\overrightarrow{AC}-\\overrightarrow{AB}\\right)=\\dfrac23\\overrightarrow{BE}$. <i>(0,25 đ)</i><br>Hai vectơ $\\overrightarrow{BI}$, $\\overrightarrow{BE}$ cùng phương và chung điểm $B$ ⇒ $B, I, E$ thẳng hàng. <i>(0,125 đ)</i></div>"
      }
    ]
  },
  {
    "code": "1006",
    "title": "ĐỀ ÔN TẬP HỌC KÌ I – TOÁN 10 (ĐỀ SỐ 06 • MÃ ĐỀ 1006)",
    "subject": "Toán 10",
    "grade": "10",
    "setName": "Ôn tập cuối học kì I",
    "number": 6,
    "timeMinutes": 90,
    "scoring": {
      "p1": 0.25,
      "p2": "bgd",
      "p2PerQ": 1,
      "p3": 0.5,
      "p4": 1
    },
    "part1": [
      {
        "id": 1,
        "libraryId": "991036",
        "level": "Thông hiểu",
        "topic": "Mệnh đề tương đương",
        "question": "<div class=\"md-p\">Mệnh đề nào sau đây là mệnh đề <b>đúng</b>?</div>",
        "options": [
          "A. \"Tam giác $ABC$ vuông $\\Leftrightarrow AB^2+AC^2=BC^2$\".",
          "B. \"Tứ giác là hình vuông $\\Leftrightarrow$ tứ giác đó là hình thoi có một góc vuông\".",
          "C. \"$x\\gt 2\\Leftrightarrow x^2\\gt 4$\".",
          "D. \"Số tự nhiên $n$ chia hết cho $6\\Leftrightarrow n$ chia hết cho $3$\"."
        ],
        "answer": "B",
        "solution": "<div class=\"md-p\">Mệnh đề $P\\Leftrightarrow Q$ đúng khi cả $P\\Rightarrow Q$ và $Q\\Rightarrow P$ đều đúng.</div><ul class=\"md-list\"><li>A sai: tam giác $ABC$ vuông tại $B$ thì $AB^2+AC^2\\ne BC^2$.</li><li>B đúng: hình vuông là hình thoi có một góc vuông và ngược lại.</li><li>C sai: $x=-3$ có $x^2=9\\gt 4$ nhưng $x\\lt 2$.</li><li>D sai: $n=3$ chia hết cho 3 nhưng không chia hết cho 6.</li></ul><div class=\"md-p\">Chọn <b>B</b>.</div>"
      },
      {
        "id": 2,
        "libraryId": "419408",
        "level": "Nhận biết",
        "topic": "Các tập con thường dùng của ℝ",
        "question": "<div class=\"md-p\">Tập hợp $A=\\{x\\in\\mathbb{R}\\mid 1\\le x\\lt 5\\}$ được viết dưới dạng</div>",
        "options": [
          "A. $[1;5]$.",
          "B. $(1;5)$.",
          "C. $[1;5)$.",
          "D. $(1;5]$."
        ],
        "answer": "C",
        "solution": "<div class=\"md-p\">$1\\le x$ ⇒ lấy đầu mút $1$ (ngoặc vuông); $x\\lt 5$ ⇒ không lấy $5$ (ngoặc tròn). Vậy $A=[1;5)$. Chọn <b>C</b>.</div>"
      },
      {
        "id": 3,
        "libraryId": "106214",
        "level": "Thông hiểu",
        "topic": "Nghiệm của hệ bất phương trình bậc nhất hai ẩn",
        "question": "<div class=\"md-p\">Cặp số nào sau đây là nghiệm của hệ $\\begin{cases}x-2y\\lt 0\\\\x+3y\\gt-2\\\\y-x\\lt 3\\end{cases}$?</div>",
        "options": [
          "A. $(1;0)$.",
          "B. $(-3;1)$.",
          "C. $(2;-1)$.",
          "D. $(0;1)$."
        ],
        "answer": "D",
        "solution": "<ul class=\"md-list\"><li>$(1;0)$: $1-0=1\\lt 0$ sai.</li><li>$(-3;1)$: bất phương trình thứ ba $1-(-3)=4\\lt 3$ sai.</li><li>$(2;-1)$: $2+2=4\\lt 0$ sai.</li><li>$(0;1)$: $-2\\lt 0$ ✓; $3\\gt-2$ ✓; $1\\lt 3$ ✓.</li></ul><div class=\"md-p\">Chọn <b>D</b>.</div>"
      },
      {
        "id": 4,
        "libraryId": "744400",
        "level": "Thông hiểu",
        "topic": "Hệ thức lượng giác cơ bản",
        "question": "<div class=\"md-p\">Cho góc $\\alpha$ thỏa mãn $\\cos\\alpha=-\\dfrac13$. Giá trị của biểu thức $P=3\\sin^2\\alpha+\\cos^2\\alpha$ là</div>",
        "options": [
          "A. $\\dfrac{25}{9}$.",
          "B. $\\dfrac{11}{9}$.",
          "C. $1$.",
          "D. $\\dfrac{17}{9}$."
        ],
        "answer": "A",
        "solution": "<div class=\"md-p\">$\\sin^2\\alpha=1-\\cos^2\\alpha=1-\\dfrac19=\\dfrac89$.<br>$P=3\\cdot\\dfrac89+\\dfrac19=\\dfrac{24}{9}+\\dfrac19=\\dfrac{25}{9}$. Chọn <b>A</b>.<br>*(Không cần biết dấu của $\\sin\\alpha$ vì chỉ dùng $\\sin^2\\alpha$.)*</div>"
      },
      {
        "id": 5,
        "libraryId": "552068",
        "level": "Nhận biết",
        "topic": "Hai vectơ bằng nhau – đường trung bình",
        "question": "<div class=\"md-p\">Cho tam giác $ABC$ có $M, N, P$ lần lượt là trung điểm của $AB$, $BC$, $CA$ (tham khảo hình vẽ). Vectơ nào sau đây <b>bằng</b> vectơ $\\overrightarrow{MN}$?</div><div class=\"md-p\"><figure class=\"q-figure\"><img src=\"images/hk1/toan/toan-de06-p1c05.svg\" alt=\"Tam giác ABC và các trung điểm\"></figure></div>",
        "options": [
          "A. $\\overrightarrow{PA}$.",
          "B. $\\overrightarrow{AP}$.",
          "C. $\\overrightarrow{NP}$.",
          "D. $\\overrightarrow{CP}$."
        ],
        "answer": "B",
        "solution": "<div class=\"md-p\">$MN$ là đường trung bình của tam giác $ABC$ ⇒ $MN\\parallel AC$ và $MN=\\dfrac12AC=AP$.<br>Hướng: $\\overrightarrow{MN}$ đi từ cạnh $AB$ sang cạnh $BC$, cùng hướng với $\\overrightarrow{AC}$, tức cùng hướng với $\\overrightarrow{AP}$ (và $\\overrightarrow{PC}$).<br>Vậy $\\overrightarrow{MN}=\\overrightarrow{AP}$. Chọn <b>B</b>.</div>"
      },
      {
        "id": 6,
        "libraryId": "720025",
        "level": "Thông hiểu",
        "topic": "Trọng tâm – độ dài vectơ",
        "question": "<div class=\"md-p\">Cho tam giác đều $ABC$ cạnh $a$ có trọng tâm $G$. Độ dài của vectơ $\\overrightarrow{GB}+\\overrightarrow{GC}$ bằng</div>",
        "options": [
          "A. $\\dfrac{a\\sqrt3}{2}$.",
          "B. $a$.",
          "C. $\\dfrac{a\\sqrt3}{3}$.",
          "D. $\\dfrac{2a\\sqrt3}{3}$."
        ],
        "answer": "C",
        "solution": "<div class=\"md-p\">$\\overrightarrow{GA}+\\overrightarrow{GB}+\\overrightarrow{GC}=\\vec0\\Rightarrow\\overrightarrow{GB}+\\overrightarrow{GC}=-\\overrightarrow{GA}$, độ dài bằng $GA$.<br>$GA=\\dfrac23\\cdot\\dfrac{a\\sqrt3}{2}=\\dfrac{a\\sqrt3}{3}$. Chọn <b>C</b>.</div>"
      },
      {
        "id": 7,
        "libraryId": "468621",
        "level": "Thông hiểu",
        "topic": "Quy tắc trung điểm",
        "question": "<div class=\"md-p\">Cho hình bình hành $ABCD$. Tập hợp các điểm $M$ thỏa mãn $\\overrightarrow{MA}+\\overrightarrow{MC}=\\overrightarrow{MB}+\\overrightarrow{MD}$ là</div>",
        "options": [
          "A. trung điểm của $AC$.",
          "B. đường thẳng $AC$.",
          "C. mọi điểm $M$ trong mặt phẳng.",
          "D. tập rỗng."
        ],
        "answer": "C",
        "solution": "<div class=\"md-p\">Gọi $O$ là tâm hình bình hành, $O$ là trung điểm của cả $AC$ và $BD$.<br>$\\overrightarrow{MA}+\\overrightarrow{MC}=2\\overrightarrow{MO}$ và $\\overrightarrow{MB}+\\overrightarrow{MD}=2\\overrightarrow{MO}$.<br>Đẳng thức luôn đúng với <b>mọi</b> điểm $M$. Chọn <b>C</b>.</div>"
      },
      {
        "id": 8,
        "libraryId": "278265",
        "level": "Nhận biết",
        "topic": "Tọa độ vectơ",
        "question": "<div class=\"md-p\">Trong mặt phẳng $Oxy$, cho $A(3;-2)$ và $B(-1;4)$. Tọa độ của vectơ $\\overrightarrow{AB}$ là</div>",
        "options": [
          "A. $(4;-6)$.",
          "B. $(-4;6)$.",
          "C. $(2;2)$.",
          "D. $(1;1)$."
        ],
        "answer": "B",
        "solution": "<div class=\"md-p\">$\\overrightarrow{AB}=(x_B-x_A;\\,y_B-y_A)=(-1-3;\\,4-(-2))=(-4;6)$. Chọn <b>B</b>.<br>*(Đáp án A là tọa độ của $\\overrightarrow{BA}$ — lấy nhầm \"đầu trừ cuối\".)*</div>"
      },
      {
        "id": 9,
        "libraryId": "348210",
        "level": "Thông hiểu",
        "topic": "Tích vô hướng – nhận dạng tam giác",
        "question": "<div class=\"md-p\">Trong mặt phẳng $Oxy$, cho $A(1;1)$, $B(2;4)$, $C(-2;2)$. Tam giác $ABC$ là tam giác</div>",
        "options": [
          "A. đều.",
          "B. vuông tại $B$.",
          "C. vuông cân tại $A$.",
          "D. có một góc tù."
        ],
        "answer": "C",
        "solution": "<div class=\"md-p\">$\\overrightarrow{AB}=(1;3)$, $\\overrightarrow{AC}=(-3;1)$.<br>$\\overrightarrow{AB}\\cdot\\overrightarrow{AC}=-3+3=0$ ⇒ vuông tại $A$; $AB=AC=\\sqrt{10}$ ⇒ cân tại $A$. Chọn <b>C</b>.</div>"
      },
      {
        "id": 10,
        "libraryId": "794531",
        "level": "Thông hiểu",
        "topic": "Sai số tuyệt đối",
        "question": "<div class=\"md-p\">Cạnh của một hình vuông đo được là $a=10\\ \\text{cm}\\pm0{,}1\\ \\text{cm}$. Chu vi hình vuông tính theo số đo này là $40$ cm với sai số tuyệt đối không vượt quá</div>",
        "options": [
          "A. $0{,}1$ cm.",
          "B. $0{,}4$ cm.",
          "C. $0{,}04$ cm.",
          "D. $0{,}2$ cm."
        ],
        "answer": "B",
        "solution": "<div class=\"md-p\">Cạnh thật $\\bar a\\in[9{,}9;\\,10{,}1]$ ⇒ chu vi thật $4\\bar a\\in[39{,}6;\\,40{,}4]$.<br>$|4\\bar a-40|\\le0{,}4$. Chọn <b>B</b>.</div>"
      },
      {
        "id": 11,
        "libraryId": "977503",
        "level": "Thông hiểu",
        "topic": "Số trung bình của bảng tần số",
        "question": "<div class=\"md-p\">Điểm thi của 20 học sinh được cho trong bảng:</div><div class=\"md-table-wrap\"><table class=\"md-table\"><tr><th>Điểm</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th></tr><tr><td>Tần số</td><td>2</td><td>5</td><td>7</td><td>4</td><td>2</td></tr></table></div><div class=\"md-p\">Số trung bình của mẫu số liệu là</div>",
        "options": [
          "A. $7{,}95$.",
          "B. $8$.",
          "C. $7{,}5$.",
          "D. $8{,}15$."
        ],
        "answer": "A",
        "solution": "<div class=\"md-p\">$\\bar x=\\dfrac{6\\cdot2+7\\cdot5+8\\cdot7+9\\cdot4+10\\cdot2}{20}=\\dfrac{12+35+56+36+20}{20}=\\dfrac{159}{20}=7{,}95$. Chọn <b>A</b>.</div>"
      },
      {
        "id": 12,
        "libraryId": "205514",
        "level": "Thông hiểu",
        "topic": "Tính chất của độ lệch chuẩn",
        "question": "<div class=\"md-p\">Nếu cộng thêm $5$ vào <b>mỗi</b> giá trị của một mẫu số liệu thì độ lệch chuẩn của mẫu số liệu mới</div>",
        "options": [
          "A. tăng thêm $5$.",
          "B. tăng thêm $25$.",
          "C. không thay đổi.",
          "D. gấp $5$ lần."
        ],
        "answer": "C",
        "solution": "<div class=\"md-p\">Khi cộng 5 vào mọi giá trị thì số trung bình cũng tăng 5, nên mỗi độ lệch $(x_i+5)-(\\bar x+5)=x_i-\\bar x$ <b>không đổi</b>.<br>Phương sai và độ lệch chuẩn không đổi. Chọn <b>C</b>.<br><i>(Ghi nhớ: tịnh tiến dữ liệu không làm thay đổi độ phân tán.)</i></div>"
      }
    ],
    "part2": [
      {
        "id": 1,
        "libraryId": "331406",
        "level": "Thông hiểu → Vận dụng cao",
        "topic": "Hệ thức lượng trong tam giác vuông – góc nâng, góc hạ",
        "question": "<div class=\"md-p\">Từ điểm $A$ trên nóc một tòa nhà cao 30 m, bạn Minh nhìn sang cột ăng-ten $CD$ ($D$ là chân cột trên mặt đất, $C$ là đỉnh cột) ở bên kia đường: góc nâng tới đỉnh $C$ là $40^\\circ$, góc hạ tới chân $D$ là $25^\\circ$ (tham khảo hình vẽ). Mặt đất bằng phẳng, bỏ qua chiều cao người quan sát.</div><div class=\"md-p\"><figure class=\"q-figure\"><img src=\"images/hk1/toan/toan-de06-p2c01.svg\" alt=\"Tòa nhà và cột ăng-ten\"></figure></div>",
        "statements": [
          {
            "id": "a",
            "text": "Khoảng cách theo phương ngang giữa tòa nhà và cột ăng-ten bằng $\\dfrac{30}{\\tan25^\\circ}$ m.",
            "answer": true,
            "solution": ""
          },
          {
            "id": "b",
            "text": "Khoảng cách theo phương ngang giữa tòa nhà và cột ăng-ten nhỏ hơn 60 m.",
            "answer": false,
            "solution": ""
          },
          {
            "id": "c",
            "text": "Chiều cao cột ăng-ten xấp xỉ $84{,}0$ m.",
            "answer": true,
            "solution": ""
          },
          {
            "id": "d",
            "text": "Khoảng cách từ $A$ đến đỉnh cột $C$ lớn hơn 85 m.",
            "answer": false,
            "solution": ""
          }
        ],
        "solution": "<div class=\"md-p\">Gọi $H$ là điểm trên cột ngang tầm $A$ ($AH$ nằm ngang, $HD=30$ m), $d=AH$.</div><div class=\"md-p\"><b>a) Đúng.</b> Tam giác $AHD$ vuông tại $H$, $\\widehat{HAD}=25^\\circ$ (góc hạ): $\\tan25^\\circ=\\dfrac{HD}{AH}\\Rightarrow d=\\dfrac{30}{\\tan25^\\circ}$.</div><div class=\"md-p\"><b>b) Sai.</b> $d=\\dfrac{30}{0{,}4663}\\approx64{,}34$ m $\\gt 60$ m.</div><div class=\"md-p\"><b>c) Đúng.</b> Tam giác $AHC$ vuông tại $H$, $\\widehat{HAC}=40^\\circ$: $CH=d\\tan40^\\circ\\approx64{,}34\\cdot0{,}8391\\approx53{,}98$ m.<br>$CD=CH+HD\\approx53{,}98+30=83{,}98\\approx84{,}0$ m.</div><div class=\"md-p\"><b>d) Sai.</b> $AC=\\dfrac{d}{\\cos40^\\circ}\\approx\\dfrac{64{,}34}{0{,}766}\\approx83{,}98$ m $\\lt 85$ m.</div>"
      },
      {
        "id": 2,
        "libraryId": "793162",
        "level": "Thông hiểu → Vận dụng cao",
        "topic": "Tọa độ – tích vô hướng",
        "question": "<div class=\"md-p\">Trong mặt phẳng $Oxy$, cho tam giác $ABC$ có $A(1;0)$, $B(4;4)$, $C(-2;4)$.</div>",
        "statements": [
          {
            "id": "a",
            "text": "Tam giác $ABC$ cân tại $A$.",
            "answer": true,
            "solution": ""
          },
          {
            "id": "b",
            "text": "$\\cos\\widehat{BAC}=-\\dfrac{7}{25}$.",
            "answer": false,
            "solution": ""
          },
          {
            "id": "c",
            "text": "Diện tích tam giác $ABC$ bằng $24$.",
            "answer": false,
            "solution": ""
          },
          {
            "id": "d",
            "text": "Bán kính đường tròn ngoại tiếp tam giác $ABC$ bằng $\\dfrac{25}{8}$.",
            "answer": true,
            "solution": ""
          }
        ],
        "solution": "<div class=\"md-p\">$\\overrightarrow{AB}=(3;4)$, $\\overrightarrow{AC}=(-3;4)$, $\\overrightarrow{BC}=(-6;0)$.</div><div class=\"md-p\"><b>a) Đúng.</b> $AB=\\sqrt{9+16}=5$, $AC=5$ ⇒ cân tại $A$.</div><div class=\"md-p\"><b>b) Sai.</b> $\\cos A=\\dfrac{\\overrightarrow{AB}\\cdot\\overrightarrow{AC}}{AB\\cdot AC}=\\dfrac{-9+16}{25}=\\dfrac{7}{25}\\gt 0$.</div><div class=\"md-p\"><b>c) Sai.</b> $BC=6$; khoảng cách từ $A$ đến đường thẳng $BC$ ($y=4$) là $4$ ⇒ $S=\\dfrac12\\cdot6\\cdot4=12$.</div><div class=\"md-p\"><b>d) Đúng.</b> $R=\\dfrac{AB\\cdot AC\\cdot BC}{4S}=\\dfrac{5\\cdot5\\cdot6}{4\\cdot12}=\\dfrac{150}{48}=\\dfrac{25}{8}$.</div>"
      }
    ],
    "part3": [
      {
        "id": 1,
        "libraryId": "136749",
        "level": "Vận dụng",
        "topic": "Bài toán tối ưu",
        "question": "<div class=\"md-p\">Bác An có 12 ha đất để trồng ngô và khoai. Mỗi ha ngô cần vốn 2 triệu đồng, 10 ngày công và thu lãi 5 triệu đồng; mỗi ha khoai cần vốn 4 triệu đồng, 5 ngày công và thu lãi 6 triệu đồng. Bác chỉ có tối đa 40 triệu đồng tiền vốn và 100 ngày công. Hỏi tiền lãi <b>lớn nhất</b> bác An có thể thu được là bao nhiêu triệu đồng?</div>",
        "answer": "68",
        "accepted": [
          "68"
        ],
        "solution": "<div class=\"md-p\">Gọi $x, y$ (ha) là diện tích trồng ngô, khoai.<br><div class=\"math-display\">$$\\begin{cases}x+y\\le12\\\\2x+4y\\le40\\Leftrightarrow x+2y\\le20\\\\10x+5y\\le100\\Leftrightarrow2x+y\\le20\\\\x,y\\ge0\\end{cases}\\qquad F=5x+6y.$$</div><br>Các đỉnh: $O(0;0)$; $(10;0)$; $(8;4)$ (giao $2x+y=20$ và $x+y=12$); $(4;8)$ (giao $x+y=12$ và $x+2y=20$); $(0;10)$.</div><div class=\"md-table-wrap\"><table class=\"md-table\"><tr><th>Đỉnh</th><th>$(10;0)$</th><th>$(8;4)$</th><th>$(4;8)$</th><th>$(0;10)$</th></tr><tr><td>$F$</td><td>50</td><td>64</td><td><b>68</b></td><td>60</td></tr></table></div><div class=\"md-p\">Lãi lớn nhất 68 triệu đồng (4 ha ngô, 8 ha khoai).</div>"
      },
      {
        "id": 2,
        "libraryId": "191021",
        "level": "Vận dụng",
        "topic": "Định lí côsin – bài toán thực tế",
        "question": "<div class=\"md-p\">Một chiếc đồng hồ treo tường có kim giờ dài 6 cm và kim phút dài 9 cm (tính từ trục quay). Tính khoảng cách giữa hai đầu mút của hai kim lúc <b>4 giờ đúng</b> (đơn vị: cm, làm tròn đến hàng phần mười).</div>",
        "answer": "13,1",
        "accepted": [
          "13,1",
          "13.1"
        ],
        "solution": "<div class=\"md-p\">Mặt đồng hồ chia 12 giờ ứng với $360^\\circ$ ⇒ mỗi giờ ứng với $30^\\circ$. Lúc 4 giờ, kim phút chỉ số 12, kim giờ chỉ số 4 ⇒ góc giữa hai kim là $4\\cdot30^\\circ=120^\\circ$.<br>$d^2=6^2+9^2-2\\cdot6\\cdot9\\cdot\\cos120^\\circ=36+81+54=171$ ⇒ $d=\\sqrt{171}\\approx13{,}08$ cm.</div><div class=\"md-p\"><b>Đáp số ghi trên phiếu (4 ô):</b> $d=\\sqrt{171}\\approx13{,}08\\approx 13{,}1$ cm ⇒ tô <b>13,1</b>.</div>"
      },
      {
        "id": 3,
        "libraryId": "522548",
        "level": "Vận dụng",
        "topic": "Tổng hai vectơ – hợp lực",
        "question": "<div class=\"md-p\">Hai người đứng ở hai bên bờ kênh cùng kéo một chiếc thuyền chạy dọc theo kênh. Mỗi người kéo một sợi dây với lực 200 N, mỗi dây hợp với hướng của dòng kênh một góc $30^\\circ$ (hai dây ở hai phía, đối xứng nhau qua hướng chuyển động; tham khảo hình vẽ). Tính độ lớn hợp lực kéo thuyền (đơn vị: N, làm tròn đến hàng đơn vị).</div><div class=\"md-p\"><figure class=\"q-figure\"><img src=\"images/hk1/toan/toan-de06-p3c03.svg\" alt=\"Hai người kéo thuyền\"></figure></div>",
        "answer": "346",
        "accepted": [
          "346"
        ],
        "solution": "<div class=\"md-p\">Góc giữa hai dây là $30^\\circ+30^\\circ=60^\\circ$.<br>$F^2=200^2+200^2+2\\cdot200\\cdot200\\cdot\\cos60^\\circ=3\\cdot200^2$ ⇒ $F=200\\sqrt3\\approx346{,}4$ N.<br>*(Cách khác: các thành phần vuông góc với kênh triệt tiêu nhau, chỉ còn $2\\cdot200\\cos30^\\circ=200\\sqrt3$.)*</div><div class=\"md-p\"><b>Đáp số ghi trên phiếu (4 ô):</b> $F=200\\sqrt3\\approx346{,}4\\approx 346$ N ⇒ tô <b>346</b>.</div>"
      },
      {
        "id": 4,
        "libraryId": "555743",
        "level": "Vận dụng",
        "topic": "Tứ phân vị – giá trị ngoại lệ",
        "question": "<div class=\"md-p\">Cân nặng (kg) của 12 học sinh là:<br><div class=\"math-display\">$$38;\\ 40;\\ 42;\\ 43;\\ 45;\\ 45;\\ 46;\\ 48;\\ 50;\\ 52;\\ 55;\\ 70.$$</div><br>Tính giá trị $Q_3+1{,}5\\Delta_Q$ (ngưỡng trên dùng để phát hiện giá trị ngoại lệ). <i>(Làm tròn kết quả đến hàng đơn vị.)</i></div>",
        "answer": "64",
        "accepted": [
          "64"
        ],
        "solution": "<div class=\"md-p\">$n=12$: nửa dưới $38;40;42;43;45;45$ ⇒ $Q_1=\\dfrac{42+43}{2}=42{,}5$.<br>Nửa trên $46;48;50;52;55;70$ ⇒ $Q_3=\\dfrac{50+52}{2}=51$.<br>$\\Delta_Q=51-42{,}5=8{,}5$ ⇒ $Q_3+1{,}5\\Delta_Q=51+12{,}75=63{,}75$.<br>*(Do $70\\gt 63{,}75$ nên $70$ là giá trị ngoại lệ.)*</div><div class=\"md-p\"><b>Đáp số ghi trên phiếu (4 ô):</b> $Q_3+1{,}5\\Delta_Q=63{,}75\\approx 64$ ⇒ tô <b>64</b>.</div>"
      }
    ],
    "part4": [
      {
        "id": 1,
        "libraryId": "800715",
        "level": "Vận dụng",
        "topic": "Tập hợp – biểu đồ Ven ba tập hợp",
        "points": 1,
        "question": "<div class=\"md-p\">Lớp 10C có 45 học sinh. Có 20 bạn tham gia câu lạc bộ Toán, 18 bạn tham gia câu lạc bộ Tiếng Anh, 15 bạn tham gia câu lạc bộ Tin học; trong đó 7 bạn tham gia cả Toán và Tiếng Anh, 6 bạn tham gia cả Toán và Tin học, 5 bạn tham gia cả Tiếng Anh và Tin học, 2 bạn tham gia cả ba câu lạc bộ.<br>a) Có bao nhiêu bạn tham gia ít nhất một câu lạc bộ? Bao nhiêu bạn không tham gia câu lạc bộ nào?<br>b) Có bao nhiêu bạn chỉ tham gia đúng một câu lạc bộ?</div>",
        "solution": "<div class=\"md-p\">Gọi $T, A, I$ lần lượt là tập học sinh tham gia CLB Toán, Tiếng Anh, Tin học.</div><div class=\"md-p\"><b>a) (0,5 điểm)</b><br>$n(T\\cup A\\cup I)=n(T)+n(A)+n(I)-n(T\\cap A)-n(T\\cap I)-n(A\\cap I)+n(T\\cap A\\cap I)$<br>$=20+18+15-7-6-5+2=37$ bạn. <i>(0,25 đ)</i><br>Không tham gia CLB nào: $45-37=8$ bạn. <i>(0,25 đ)</i></div><div class=\"md-p\"><b>b) (0,5 điểm)</b> (Vẽ biểu đồ Ven, điền từ trong ra ngoài.)</div><ul class=\"md-list\"><li>Chỉ Toán: $20-7-6+2=9$; chỉ Tiếng Anh: $18-7-5+2=8$; chỉ Tin: $15-6-5+2=6$. <i>(0,25 đ)</i></li><li>Chỉ tham gia đúng một CLB: $9+8+6=23$ bạn. <i>(0,25 đ)</i></li></ul><div class=\"md-p\"><i>Giải thích \"+2\":</i> khi trừ $7$ và $6$, nhóm 2 bạn tham gia cả ba CLB bị trừ hai lần nên phải cộng lại một lần.</div>"
      },
      {
        "id": 2,
        "libraryId": "542804",
        "level": "Vận dụng",
        "topic": "Tọa độ – bài toán cực trị",
        "points": 1,
        "question": "<div class=\"md-p\">Trong mặt phẳng $Oxy$, cho hai điểm $A(-1;2)$ và $B(3;2)$.<br>a) Tìm tọa độ điểm $C$ thuộc trục $Ox$ sao cho tam giác $ABC$ vuông tại $C$.<br>b) Tìm tọa độ điểm $M$ thuộc trục $Ox$ sao cho $MA+MB$ nhỏ nhất và tính giá trị nhỏ nhất đó.</div>",
        "solution": "<div class=\"md-p\"><b>a) (0,5 điểm)</b> $C(x;0)$: $\\overrightarrow{CA}=(-1-x;2)$, $\\overrightarrow{CB}=(3-x;2)$.<br>Vuông tại $C\\Leftrightarrow\\overrightarrow{CA}\\cdot\\overrightarrow{CB}=0\\Leftrightarrow(-1-x)(3-x)+4=0\\Leftrightarrow x^2-2x+1=0\\Leftrightarrow x=1$. <i>(0,25 đ)</i><br>Vậy $C(1;0)$. <i>(0,25 đ)</i></div><div class=\"md-p\"><b>b) (0,5 điểm)</b> $A, B$ cùng nằm phía trên trục $Ox$. Lấy $A'(-1;-2)$ đối xứng với $A$ qua $Ox$ ⇒ $MA=MA'$. <i>(0,125 đ)</i><br>$MA+MB=MA'+MB\\ge A'B$; dấu \"=\" khi $M$ là giao điểm của $A'B$ với $Ox$. <i>(0,125 đ)</i><br>$\\overrightarrow{A'B}=(4;4)$ ⇒ đường thẳng $A'B$: $y=x-1$; cho $y=0$ ⇒ $M(1;0)$. <i>(0,125 đ)</i><br>Giá trị nhỏ nhất: $A'B=\\sqrt{16+16}=4\\sqrt2$. <i>(0,125 đ)</i></div>"
      },
      {
        "id": 3,
        "libraryId": "332173",
        "level": "Vận dụng cao",
        "topic": "Tích vô hướng – chân đường cao",
        "points": 1,
        "question": "<div class=\"md-p\">Cho tam giác $ABC$ có $AB=4$, $AC=6$, $\\widehat{BAC}=60^\\circ$.<br>a) Tính $\\overrightarrow{AB}\\cdot\\overrightarrow{AC}$ và độ dài cạnh $BC$.<br>b) Gọi $H$ là chân đường cao kẻ từ $A$. Tìm số thực $k$ sao cho $\\overrightarrow{BH}=k\\overrightarrow{BC}$ và tính độ dài $AH$.</div>",
        "solution": "<div class=\"md-p\"><b>a) (0,5 điểm)</b> $\\overrightarrow{AB}\\cdot\\overrightarrow{AC}=4\\cdot6\\cdot\\cos60^\\circ=12$. <i>(0,25 đ)</i><br>$BC^2=AB^2+AC^2-2\\overrightarrow{AB}\\cdot\\overrightarrow{AC}=16+36-24=28$ ⇒ $BC=2\\sqrt7$. <i>(0,25 đ)</i></div><div class=\"md-p\"><b>b) (0,5 điểm)</b> $\\overrightarrow{AH}=\\overrightarrow{AB}+k\\overrightarrow{BC}=(1-k)\\overrightarrow{AB}+k\\overrightarrow{AC}$.<br>$AH\\perp BC\\Leftrightarrow\\overrightarrow{AH}\\cdot(\\overrightarrow{AC}-\\overrightarrow{AB})=0$<br>$\\Leftrightarrow(1-k)(12-16)+k(36-12)=0\\Leftrightarrow-4+28k=0\\Leftrightarrow k=\\dfrac17$. <i>(0,25 đ)</i><br>$S_{ABC}=\\dfrac12\\cdot4\\cdot6\\cdot\\sin60^\\circ=6\\sqrt3$ ⇒ $AH=\\dfrac{2S}{BC}=\\dfrac{12\\sqrt3}{2\\sqrt7}=\\dfrac{6\\sqrt{21}}{7}\\approx3{,}93$. <i>(0,25 đ)</i></div>"
      }
    ]
  },
  {
    "code": "1007",
    "title": "ĐỀ ÔN TẬP HỌC KÌ I – TOÁN 10 (ĐỀ SỐ 07 • MÃ ĐỀ 1007)",
    "subject": "Toán 10",
    "grade": "10",
    "setName": "Ôn tập cuối học kì I",
    "number": 7,
    "timeMinutes": 90,
    "scoring": {
      "p1": 0.25,
      "p2": "bgd",
      "p2PerQ": 1,
      "p3": 0.5,
      "p4": 1
    },
    "part1": [
      {
        "id": 1,
        "libraryId": "408784",
        "level": "Thông hiểu",
        "topic": "Điều kiện cần, điều kiện đủ",
        "question": "<div class=\"md-p\">Cho mệnh đề đúng: \"Nếu $a$ và $b$ cùng chia hết cho $c$ thì $a+b$ chia hết cho $c$\". Cách phát biểu nào sau đây <b>đúng</b>?</div>",
        "options": [
          "A. $a+b$ chia hết cho $c$ là điều kiện đủ để $a$ và $b$ cùng chia hết cho $c$.",
          "B. $a$ và $b$ cùng chia hết cho $c$ là điều kiện đủ để $a+b$ chia hết cho $c$.",
          "C. $a$ và $b$ cùng chia hết cho $c$ là điều kiện cần để $a+b$ chia hết cho $c$.",
          "D. $a+b$ không chia hết cho $c$ là điều kiện đủ để $a$ và $b$ cùng chia hết cho $c$."
        ],
        "answer": "B",
        "solution": "<div class=\"md-p\">Với mệnh đề $P\\Rightarrow Q$: $P$ là <b>điều kiện đủ</b> để có $Q$; $Q$ là <b>điều kiện cần</b> để có $P$.<br>Ở đây $P$: \"$a$, $b$ cùng chia hết cho $c$\", $Q$: \"$a+b$ chia hết cho $c$\". Vậy $P$ là điều kiện đủ để có $Q$. Chọn <b>B</b>.<br>(C sai vì $a+b$ chia hết cho $c$ không đòi hỏi $a$, $b$ đều chia hết cho $c$, ví dụ $1+2=3$.)</div>"
      },
      {
        "id": 2,
        "libraryId": "280049",
        "level": "Thông hiểu",
        "topic": "Giao của hai tập hợp",
        "question": "<div class=\"md-p\">Cho $A=(-3;2]$ và $B=[0;5)$. Số các số nguyên thuộc tập hợp $A\\cap B$ là</div>",
        "options": [
          "A. $4$.",
          "B. $2$.",
          "C. $3$.",
          "D. $5$."
        ],
        "answer": "C",
        "solution": "<div class=\"md-p\">$A\\cap B=[0;2]$ (lấy phần chung của hai khoảng trên trục số).<br>Các số nguyên thuộc $[0;2]$: $0;1;2$ ⇒ có $3$ số. Chọn <b>C</b>.</div>"
      },
      {
        "id": 3,
        "libraryId": "234084",
        "level": "Nhận biết",
        "topic": "Bất phương trình bậc nhất hai ẩn",
        "question": "<div class=\"md-p\">Bất phương trình nào sau đây là bất phương trình bậc nhất hai ẩn?</div>",
        "options": [
          "A. $3x-4y+5\\ge0$.",
          "B. $2x^2+3y\\gt 0$.",
          "C. $x+y^2\\le2$.",
          "D. $xy+1\\lt 0$."
        ],
        "answer": "A",
        "solution": "<div class=\"md-p\">Bất phương trình bậc nhất hai ẩn có dạng $ax+by+c\\ge0$ (hoặc $\\gt,\\lt,\\le$) với $a,b$ không đồng thời bằng 0.<br>B có $x^2$, C có $y^2$, D có $xy$ → không phải bậc nhất. Chọn <b>A</b>.</div>"
      },
      {
        "id": 4,
        "libraryId": "497293",
        "level": "Thông hiểu",
        "topic": "Giá trị lượng giác của góc đặc biệt",
        "question": "<div class=\"md-p\">Cho $\\alpha=120^\\circ$. Khẳng định nào sau đây <b>sai</b>?</div>",
        "options": [
          "A. $\\sin\\alpha=\\dfrac{\\sqrt3}{2}$.",
          "B. $\\cos\\alpha=-\\dfrac12$.",
          "C. $\\tan\\alpha=-\\sqrt3$.",
          "D. $\\cot\\alpha=\\dfrac{\\sqrt3}{3}$."
        ],
        "answer": "D",
        "solution": "<div class=\"md-p\">$120^\\circ=180^\\circ-60^\\circ$ ⇒ $\\sin120^\\circ=\\sin60^\\circ=\\dfrac{\\sqrt3}{2}$; $\\cos120^\\circ=-\\cos60^\\circ=-\\dfrac12$;<br>$\\tan120^\\circ=-\\sqrt3$; $\\cot120^\\circ=-\\dfrac{\\sqrt3}{3}$ (góc tù có $\\cot\\lt 0$). Vậy D sai. Chọn <b>D</b>.</div>"
      },
      {
        "id": 5,
        "libraryId": "731922",
        "level": "Thông hiểu",
        "topic": "Hiệu của hai vectơ – độ dài",
        "question": "<div class=\"md-p\">Cho hình chữ nhật $ABCD$ có $AB=3$, $BC=4$ (tham khảo hình vẽ). Độ dài của vectơ $\\overrightarrow{AB}-\\overrightarrow{CB}$ bằng</div><div class=\"md-p\"><figure class=\"q-figure\"><img src=\"images/hk1/toan/toan-de07-p1c05.svg\" alt=\"Hình chữ nhật ABCD\"></figure></div>",
        "options": [
          "A. $1$.",
          "B. $7$.",
          "C. $5$.",
          "D. $\\sqrt7$."
        ],
        "answer": "C",
        "solution": "<div class=\"md-p\">$\\overrightarrow{AB}-\\overrightarrow{CB}=\\overrightarrow{AB}+\\overrightarrow{BC}=\\overrightarrow{AC}$ (vì $-\\overrightarrow{CB}=\\overrightarrow{BC}$).<br>$AC=\\sqrt{3^2+4^2}=5$. Chọn <b>C</b>.<br><i>Sai lầm thường gặp:</i> tính $4-3=1$ do nghĩ \"hiệu vectơ là hiệu độ dài\".</div>"
      },
      {
        "id": 6,
        "libraryId": "240434",
        "level": "Thông hiểu",
        "topic": "Tích của vectơ với một số – đường trung bình",
        "question": "<div class=\"md-p\">Cho tam giác $ABC$ có $M$, $N$ lần lượt là trung điểm của $AB$ và $AC$. Khẳng định nào sau đây đúng?</div>",
        "options": [
          "A. $\\overrightarrow{MN}=\\dfrac12\\overrightarrow{BC}$.",
          "B. $\\overrightarrow{MN}=-\\dfrac12\\overrightarrow{BC}$.",
          "C. $\\overrightarrow{MN}=2\\overrightarrow{BC}$.",
          "D. $\\overrightarrow{MN}=\\dfrac12\\overrightarrow{CB}$."
        ],
        "answer": "A",
        "solution": "<div class=\"md-p\">$\\overrightarrow{MN}=\\overrightarrow{AN}-\\overrightarrow{AM}=\\dfrac12\\overrightarrow{AC}-\\dfrac12\\overrightarrow{AB}=\\dfrac12\\left(\\overrightarrow{AC}-\\overrightarrow{AB}\\right)=\\dfrac12\\overrightarrow{BC}$. Chọn <b>A</b>.</div>"
      },
      {
        "id": 7,
        "libraryId": "718559",
        "level": "Thông hiểu",
        "topic": "Xác định điểm thỏa mãn đẳng thức vectơ",
        "question": "<div class=\"md-p\">Cho đoạn thẳng $AB$ và điểm $I$ thỏa mãn $\\overrightarrow{IA}=2\\overrightarrow{IB}$. Khẳng định nào sau đây đúng?</div>",
        "options": [
          "A. $I$ là trung điểm của $AB$.",
          "B. $A$ là trung điểm của $IB$.",
          "C. $IA=3IB$.",
          "D. $B$ là trung điểm của $AI$."
        ],
        "answer": "D",
        "solution": "<div class=\"md-p\">$\\overrightarrow{IA}=2\\overrightarrow{IB}$ ⇒ $\\overrightarrow{IA}$, $\\overrightarrow{IB}$ cùng hướng và $IA=2IB$ ⇒ $I$ nằm ngoài đoạn $AB$, phía $B$.<br>Chen điểm: $\\overrightarrow{IB}+\\overrightarrow{BA}=2\\overrightarrow{IB}\\Rightarrow\\overrightarrow{BA}=\\overrightarrow{IB}$, tức $\\overrightarrow{IB}=\\overrightarrow{BA}$ ⇒ $B$ là trung điểm của $AI$. Chọn <b>D</b>.</div>"
      },
      {
        "id": 8,
        "libraryId": "349529",
        "level": "Thông hiểu",
        "topic": "Hai vectơ cùng phương (tọa độ)",
        "question": "<div class=\"md-p\">Trong mặt phẳng $Oxy$, cho $\\vec a=(m;2)$ và $\\vec b=(3;6)$. Giá trị của $m$ để $\\vec a$ và $\\vec b$ cùng phương là</div>",
        "options": [
          "A. $1$.",
          "B. $-1$.",
          "C. $4$.",
          "D. $9$."
        ],
        "answer": "A",
        "solution": "<div class=\"md-p\">$\\vec a$ cùng phương $\\vec b\\Leftrightarrow m\\cdot6-2\\cdot3=0\\Leftrightarrow m=1$. Chọn <b>A</b>.<br>*(Kiểm tra: $\\vec b=(3;6)=3\\cdot(1;2)=3\\vec a$.)*</div>"
      },
      {
        "id": 9,
        "libraryId": "835071",
        "level": "Thông hiểu",
        "topic": "Góc giữa hai vectơ",
        "question": "<div class=\"md-p\">Cho hai vectơ $\\vec a$, $\\vec b$ thỏa mãn $|\\vec a|=3$, $|\\vec b|=2$ và $\\vec a\\cdot\\vec b=-3$. Góc giữa hai vectơ $\\vec a$ và $\\vec b$ bằng</div>",
        "options": [
          "A. $60^\\circ$.",
          "B. $120^\\circ$.",
          "C. $150^\\circ$.",
          "D. $30^\\circ$."
        ],
        "answer": "B",
        "solution": "<div class=\"md-p\">$\\cos(\\vec a,\\vec b)=\\dfrac{\\vec a\\cdot\\vec b}{|\\vec a|\\cdot|\\vec b|}=\\dfrac{-3}{3\\cdot2}=-\\dfrac12$ ⇒ $(\\vec a,\\vec b)=120^\\circ$. Chọn <b>B</b>.</div>"
      },
      {
        "id": 10,
        "libraryId": "885753",
        "level": "Thông hiểu",
        "topic": "Sai số tương đối",
        "question": "<div class=\"md-p\">Chiều cao một tòa nhà đo được là $85{,}2\\ \\text{m}\\pm0{,}5\\ \\text{m}$; chiều dài một cây cầu đo được là $1250\\ \\text{m}\\pm2\\ \\text{m}$. Nhận xét nào sau đây đúng?</div>",
        "options": [
          "A. Phép đo tòa nhà chính xác hơn vì sai số tuyệt đối $0{,}5\\lt 2$.",
          "B. Phép đo cây cầu chính xác hơn vì có sai số tương đối nhỏ hơn.",
          "C. Hai phép đo chính xác như nhau.",
          "D. Không thể so sánh vì hai đại lượng khác nhau."
        ],
        "answer": "B",
        "solution": "<div class=\"md-p\">Để so sánh độ chính xác của hai phép đo, ta dùng <b>sai số tương đối</b>:</div><ul class=\"md-list\"><li>Tòa nhà: $\\delta\\le\\dfrac{0{,}5}{85{,}2}\\approx0{,}59\\%$.</li><li>Cây cầu: $\\delta\\le\\dfrac{2}{1250}=0{,}16\\%$.</li></ul><div class=\"md-p\">$0{,}16\\%\\lt 0{,}59\\%$ ⇒ phép đo cây cầu chính xác hơn. Chọn <b>B</b>.</div>"
      },
      {
        "id": 11,
        "libraryId": "691047",
        "level": "Thông hiểu",
        "topic": "Tứ phân vị",
        "question": "<div class=\"md-p\">Tứ phân vị thứ ba $Q_3$ của mẫu số liệu $2;\\ 4;\\ 5;\\ 7;\\ 8;\\ 9;\\ 11;\\ 12;\\ 15$ là</div>",
        "options": [
          "A. $11$.",
          "B. $11{,}5$.",
          "C. $12$.",
          "D. $9$."
        ],
        "answer": "B",
        "solution": "<div class=\"md-p\">$n=9$ lẻ ⇒ $Q_2$ là số thứ 5: $Q_2=8$.<br>Nửa trên (không tính $Q_2$): $9;11;12;15$ ⇒ $Q_3=\\dfrac{11+12}{2}=11{,}5$. Chọn <b>B</b>.</div>"
      },
      {
        "id": 12,
        "libraryId": "185091",
        "level": "Thông hiểu",
        "topic": "Độ lệch chuẩn",
        "question": "<div class=\"md-p\">Độ lệch chuẩn của mẫu số liệu $1;\\ 3;\\ 5;\\ 7$ là</div>",
        "options": [
          "A. $\\sqrt5$.",
          "B. $5$.",
          "C. $20$.",
          "D. $2$."
        ],
        "answer": "A",
        "solution": "<div class=\"md-p\">$\\bar x=\\dfrac{1+3+5+7}{4}=4$. $s^2=\\dfrac{9+1+1+9}{4}=5$ ⇒ $s=\\sqrt5$. Chọn <b>A</b>.</div>"
      }
    ],
    "part2": [
      {
        "id": 1,
        "libraryId": "970650",
        "level": "Thông hiểu → Vận dụng cao",
        "topic": "Hệ thức lượng – bài toán thực tế",
        "question": "<div class=\"md-p\">Mặt cắt mái của một ngôi nhà là tam giác cân $ABC$ ($AB=AC$) với chiều rộng $BC=8$ m, mỗi mái nghiêng một góc $32^\\circ$ so với phương nằm ngang, tức $\\widehat{ABC}=\\widehat{ACB}=32^\\circ$ (tham khảo hình vẽ).</div><div class=\"md-p\"><figure class=\"q-figure\"><img src=\"images/hk1/toan/toan-de07-p2c01.svg\" alt=\"Mặt cắt mái nhà\"></figure></div>",
        "statements": [
          {
            "id": "a",
            "text": "$\\widehat{BAC}=116^\\circ$.",
            "answer": true,
            "solution": ""
          },
          {
            "id": "b",
            "text": "Độ dài mỗi mái $AB\\approx4{,}72$ m.",
            "answer": true,
            "solution": ""
          },
          {
            "id": "c",
            "text": "Chiều cao của mái (khoảng cách từ $A$ đến $BC$) nhỏ hơn $2{,}4$ m.",
            "answer": false,
            "solution": ""
          },
          {
            "id": "d",
            "text": "Bán kính đường tròn ngoại tiếp tam giác $ABC$ lớn hơn $4{,}5$ m.",
            "answer": false,
            "solution": ""
          }
        ],
        "solution": "<div class=\"md-p\">Gọi $H$ là trung điểm $BC$; tam giác cân nên $AH\\perp BC$, $BH=4$ m.</div><div class=\"md-p\"><b>a) Đúng.</b> $\\widehat{A}=180^\\circ-2\\cdot32^\\circ=116^\\circ$.</div><div class=\"md-p\"><b>b) Đúng.</b> Tam giác $ABH$ vuông tại $H$: $AB=\\dfrac{BH}{\\cos32^\\circ}=\\dfrac{4}{0{,}848}\\approx4{,}72$ m.</div><div class=\"md-p\"><b>c) Sai.</b> $AH=BH\\cdot\\tan32^\\circ\\approx4\\cdot0{,}6249\\approx2{,}50$ m $\\gt 2{,}4$ m.</div><div class=\"md-p\"><b>d) Sai.</b> $R=\\dfrac{BC}{2\\sin A}=\\dfrac{8}{2\\sin116^\\circ}\\approx\\dfrac{8}{2\\cdot0{,}8988}\\approx4{,}45$ m $\\lt 4{,}5$ m.</div>"
      },
      {
        "id": 2,
        "libraryId": "455948",
        "level": "Thông hiểu → Vận dụng cao",
        "topic": "Tọa độ trong mặt phẳng",
        "question": "<div class=\"md-p\">Trong mặt phẳng $Oxy$, cho ba điểm $A(1;2)$, $B(5;2)$, $C(1;-3)$.</div>",
        "statements": [
          {
            "id": "a",
            "text": "$\\overrightarrow{AB}\\cdot\\overrightarrow{AC}=0$.",
            "answer": true,
            "solution": ""
          },
          {
            "id": "b",
            "text": "$BC=9$.",
            "answer": false,
            "solution": ""
          },
          {
            "id": "c",
            "text": "Trọng tâm tam giác $ABC$ là $G\\left(\\dfrac73;\\dfrac13\\right)$.",
            "answer": true,
            "solution": ""
          },
          {
            "id": "d",
            "text": "Điểm $D$ thỏa mãn $\\overrightarrow{DA}+\\overrightarrow{DB}+2\\overrightarrow{DC}=\\vec0$ là $D(2;-1)$.",
            "answer": false,
            "solution": ""
          }
        ],
        "solution": "<div class=\"md-p\"><b>a) Đúng.</b> $\\overrightarrow{AB}=(4;0)$, $\\overrightarrow{AC}=(0;-5)$ ⇒ tích vô hướng $=0$.</div><div class=\"md-p\"><b>b) Sai.</b> $\\overrightarrow{BC}=(-4;-5)$ ⇒ $BC=\\sqrt{16+25}=\\sqrt{41}\\approx6{,}4$. (Con số 9 là do cộng $4+5$.)</div><div class=\"md-p\"><b>c) Đúng.</b> $G\\left(\\dfrac{1+5+1}{3};\\dfrac{2+2-3}{3}\\right)=\\left(\\dfrac73;\\dfrac13\\right)$.</div><div class=\"md-p\"><b>d) Sai.</b> Từ đẳng thức: $(x_A-x_D)+(x_B-x_D)+2(x_C-x_D)=0\\Rightarrow x_D=\\dfrac{x_A+x_B+2x_C}{4}=\\dfrac{1+5+2}{4}=2$.<br>Tương tự $y_D=\\dfrac{2+2-6}{4}=-\\dfrac12$. Vậy $D\\left(2;-\\dfrac12\\right)$, không phải $(2;-1)$.</div>"
      }
    ],
    "part3": [
      {
        "id": 1,
        "libraryId": "486946",
        "level": "Vận dụng",
        "topic": "Bài toán tối ưu",
        "question": "<div class=\"md-p\">Một xưởng may sản xuất áo sơ mi và quần âu. Mỗi áo cần 2 m vải và 3 giờ công; mỗi quần cần 3 m vải và 1 giờ công. Mỗi tuần xưởng có tối đa 120 m vải và 75 giờ công. Mỗi áo lãi 150 nghìn đồng, mỗi quần lãi 100 nghìn đồng. Tiền lãi <b>lớn nhất</b> mỗi tuần là bao nhiêu <b>triệu đồng</b>?</div>",
        "answer": "5,25",
        "accepted": [
          "5,25",
          "5.25"
        ],
        "solution": "<div class=\"md-p\">Gọi $x$, $y$ là số áo, số quần.<br><div class=\"math-display\">$$\\begin{cases}2x+3y\\le120\\\\3x+y\\le75\\\\x,y\\ge0\\end{cases}\\qquad F=150x+100y\\ \\text{(nghìn đồng)}.$$</div><br>Giao điểm của $2x+3y=120$ và $3x+y=75$: từ $y=75-3x$ ⇒ $2x+225-9x=120$ ⇒ $x=15$, $y=30$.<br>Các đỉnh: $O(0;0)$, $(25;0)$, $(15;30)$, $(0;40)$.</div><div class=\"md-table-wrap\"><table class=\"md-table\"><tr><th>Đỉnh</th><th>$(25;0)$</th><th>$(15;30)$</th><th>$(0;40)$</th></tr><tr><td>$F$</td><td>3750</td><td><b>5250</b></td><td>4000</td></tr></table></div><div class=\"md-p\">Lãi lớn nhất $5250$ nghìn đồng $=5{,}25$ triệu đồng.</div>"
      },
      {
        "id": 2,
        "libraryId": "883835",
        "level": "Vận dụng",
        "topic": "Công thức Heron – bán kính đường tròn ngoại tiếp",
        "question": "<div class=\"md-p\">Ba ngôi làng $A$, $B$, $C$ có khoảng cách $AB=6$ km, $BC=7$ km, $CA=5$ km. Người ta muốn đặt một trạm phát sóng cách đều ba ngôi làng. Hỏi trạm phát sóng cách mỗi làng bao nhiêu km (làm tròn đến hàng phần trăm)?</div>",
        "answer": "3,57",
        "accepted": [
          "3,57",
          "3.57"
        ],
        "solution": "<div class=\"md-p\">Điểm cách đều ba đỉnh là tâm đường tròn ngoại tiếp tam giác $ABC$; khoảng cách cần tìm là bán kính $R$.<br>Nửa chu vi $p=\\dfrac{6+7+5}{2}=9$; $S=\\sqrt{9\\cdot3\\cdot2\\cdot4}=\\sqrt{216}=6\\sqrt6\\approx14{,}697$ km².<br>$R=\\dfrac{abc}{4S}=\\dfrac{5\\cdot6\\cdot7}{4\\cdot6\\sqrt6}=\\dfrac{35}{4\\sqrt6}\\approx3{,}57$ km.</div>"
      },
      {
        "id": 3,
        "libraryId": "882721",
        "level": "Vận dụng",
        "topic": "Tích vô hướng – góc giữa hai lực",
        "question": "<div class=\"md-p\">Hai lực $\\vec F_1$, $\\vec F_2$ cùng tác dụng vào một vật, có độ lớn $F_1=30$ N, $F_2=40$ N. Hợp lực của chúng có độ lớn $60$ N. Tính góc giữa hai lực (đơn vị: độ, làm tròn đến hàng phần mười).</div>",
        "answer": "62,7",
        "accepted": [
          "62,7",
          "62.7"
        ],
        "solution": "<div class=\"md-p\">$F^2=F_1^2+F_2^2+2F_1F_2\\cos\\alpha\\Rightarrow3600=900+1600+2400\\cos\\alpha$<br>$\\Rightarrow\\cos\\alpha=\\dfrac{1100}{2400}\\approx0{,}4583\\Rightarrow\\alpha\\approx62{,}7^\\circ$.</div>"
      },
      {
        "id": 4,
        "libraryId": "450201",
        "level": "Vận dụng",
        "topic": "Số trung bình – tìm tần số chưa biết",
        "question": "<div class=\"md-p\">Điểm kiểm tra của một nhóm học sinh được cho trong bảng, trong đó $x$ là số nguyên dương chưa biết:</div><div class=\"md-table-wrap\"><table class=\"md-table\"><tr><th>Điểm</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th></tr><tr><td>Số học sinh</td><td>2</td><td>4</td><td>$x$</td><td>6</td><td>3</td></tr></table></div><div class=\"md-p\">Biết điểm trung bình của nhóm là $7{,}2$. Tìm $x$.</div>",
        "answer": "5",
        "accepted": [
          "5"
        ],
        "solution": "<div class=\"md-p\">Tổng điểm: $5\\cdot2+6\\cdot4+7x+8\\cdot6+9\\cdot3=109+7x$; số học sinh: $15+x$.<br>$\\dfrac{109+7x}{15+x}=7{,}2\\Leftrightarrow109+7x=108+7{,}2x\\Leftrightarrow0{,}2x=1\\Leftrightarrow x=5$.</div>"
      }
    ],
    "part4": [
      {
        "id": 1,
        "libraryId": "748972",
        "level": "Vận dụng",
        "topic": "Tập hợp – tập con",
        "points": 1,
        "question": "<div class=\"md-p\">Cho $A$ là tập hợp các ước tự nhiên của $12$ và $B=\\{x\\in\\mathbb{N}\\mid x\\lt 7\\}$.<br>a) Liệt kê các phần tử của $A$, $B$. Tìm $A\\cap B$, $A\\setminus B$, $B\\setminus A$.<br>b) Có bao nhiêu tập hợp $X$ thỏa mãn $A\\setminus B\\subset X\\subset A$?</div>",
        "solution": "<div class=\"md-p\"><b>a) (0,5 điểm)</b> $A=\\{1;2;3;4;6;12\\}$, $B=\\{0;1;2;3;4;5;6\\}$. <i>(0,125 đ)</i><br>$A\\cap B=\\{1;2;3;4;6\\}$; $A\\setminus B=\\{12\\}$; $B\\setminus A=\\{0;5\\}$. <i>(0,375 đ)</i></div><div class=\"md-p\"><b>b) (0,5 điểm)</b> $X$ phải chứa phần tử $12$ và là tập con của $A$. <i>(0,25 đ)</i><br>Mỗi phần tử trong 5 phần tử còn lại $\\{1;2;3;4;6\\}$ có 2 khả năng (có hoặc không có trong $X$) ⇒ số tập $X$ là $2^5=32$. <i>(0,25 đ)</i></div>"
      },
      {
        "id": 2,
        "libraryId": "462130",
        "level": "Vận dụng",
        "topic": "Tọa độ trong mặt phẳng",
        "points": 1,
        "question": "<div class=\"md-p\">Trong mặt phẳng $Oxy$, cho $A(1;3)$, $B(-2;0)$, $C(4;-1)$.<br>a) Chứng minh $A, B, C$ là ba đỉnh của một tam giác. Tính $\\cos\\widehat{BAC}$.<br>b) Tìm tọa độ điểm $E$ sao cho $\\overrightarrow{AE}=2\\overrightarrow{AB}-3\\overrightarrow{AC}$ và điểm $N$ thuộc trục $Oy$ sao cho $NA=NB$.</div>",
        "solution": "<div class=\"md-p\"><b>a) (0,5 điểm)</b> $\\overrightarrow{AB}=(-3;-3)$, $\\overrightarrow{AC}=(3;-4)$. Vì $(-3)(-4)-(-3)\\cdot3=21\\ne0$ nên không cùng phương ⇒ $A,B,C$ là ba đỉnh tam giác. <i>(0,25 đ)</i><br>$\\cos\\widehat{BAC}=\\dfrac{(-3)\\cdot3+(-3)(-4)}{\\sqrt{18}\\cdot5}=\\dfrac{3}{15\\sqrt2}=\\dfrac{\\sqrt2}{10}$. <i>(0,25 đ)</i></div><div class=\"md-p\"><b>b) (0,5 điểm)</b> $2\\overrightarrow{AB}-3\\overrightarrow{AC}=(-6-9;\\,-6+12)=(-15;6)$ ⇒ $E(1-15;\\,3+6)=(-14;9)$. <i>(0,25 đ)</i><br>$N(0;y)$: $NA^2=NB^2\\Leftrightarrow1+(3-y)^2=4+y^2\\Leftrightarrow10-6y=4\\Leftrightarrow y=1$ ⇒ $N(0;1)$. <i>(0,25 đ)</i></div>"
      },
      {
        "id": 3,
        "libraryId": "694071",
        "level": "Vận dụng cao",
        "topic": "Tích vô hướng trong hình bình hành",
        "points": 1,
        "question": "<div class=\"md-p\">Cho hình bình hành $ABCD$ có $AB=4$, $AD=3$, $\\widehat{BAD}=60^\\circ$.<br>a) Tính $\\overrightarrow{AB}\\cdot\\overrightarrow{AD}$ và độ dài hai đường chéo $AC$, $BD$.<br>b) Gọi $M$ là điểm thuộc cạnh $CD$ với $DM=x$. Tìm $x$ để $AM\\perp BD$.</div>",
        "solution": "<div class=\"md-p\"><b>a) (0,5 điểm)</b> $\\overrightarrow{AB}\\cdot\\overrightarrow{AD}=4\\cdot3\\cdot\\cos60^\\circ=6$. <i>(0,125 đ)</i><br>$\\overrightarrow{AC}=\\overrightarrow{AB}+\\overrightarrow{AD}$ ⇒ $AC^2=16+9+2\\cdot6=37$ ⇒ $AC=\\sqrt{37}$. <i>(0,125 đ)</i><br>$\\overrightarrow{BD}=\\overrightarrow{AD}-\\overrightarrow{AB}$ ⇒ $BD^2=16+9-2\\cdot6=13$ ⇒ $BD=\\sqrt{13}$. <i>(0,25 đ)</i></div><div class=\"md-p\"><b>b) (0,5 điểm)</b> $\\overrightarrow{DM}=\\dfrac{x}{4}\\overrightarrow{AB}$ ⇒ $\\overrightarrow{AM}=\\overrightarrow{AD}+\\dfrac x4\\overrightarrow{AB}$. <i>(0,125 đ)</i><br>$\\overrightarrow{AM}\\cdot\\overrightarrow{BD}=\\left(\\overrightarrow{AD}+\\tfrac x4\\overrightarrow{AB}\\right)\\left(\\overrightarrow{AD}-\\overrightarrow{AB}\\right)=AD^2-\\overrightarrow{AD}\\cdot\\overrightarrow{AB}+\\tfrac x4\\left(\\overrightarrow{AB}\\cdot\\overrightarrow{AD}-AB^2\\right)$<br>$=9-6+\\dfrac x4(6-16)=3-\\dfrac{5x}{2}$. <i>(0,25 đ)</i><br>$AM\\perp BD\\Leftrightarrow3-\\dfrac{5x}{2}=0\\Leftrightarrow x=\\dfrac65=1{,}2$ (thỏa $0\\le x\\le4$). <i>(0,125 đ)</i></div>"
      }
    ]
  },
  {
    "code": "1008",
    "title": "ĐỀ ÔN TẬP HỌC KÌ I – TOÁN 10 (ĐỀ SỐ 08 • MÃ ĐỀ 1008)",
    "subject": "Toán 10",
    "grade": "10",
    "setName": "Ôn tập cuối học kì I",
    "number": 8,
    "timeMinutes": 90,
    "scoring": {
      "p1": 0.25,
      "p2": "bgd",
      "p2PerQ": 1,
      "p3": 0.5,
      "p4": 1
    },
    "part1": [
      {
        "id": 1,
        "libraryId": "510027",
        "level": "Nhận biết",
        "topic": "Mệnh đề",
        "question": "<div class=\"md-p\">Mệnh đề nào sau đây <b>sai</b>?</div>",
        "options": [
          "A. $\\pi\\gt 3$.",
          "B. $2$ là số nguyên tố chẵn duy nhất.",
          "C. $\\sqrt2$ là số hữu tỉ.",
          "D. $21$ là hợp số."
        ],
        "answer": "C",
        "solution": "<ul class=\"md-list\"><li>A đúng ($\\pi\\approx3{,}14$). B đúng. D đúng ($21=3\\cdot7$).</li><li>C sai vì $\\sqrt2$ là số vô tỉ.</li></ul><div class=\"md-p\">Chọn <b>C</b>.</div>"
      },
      {
        "id": 2,
        "libraryId": "458069",
        "level": "Thông hiểu",
        "topic": "Hợp của hai tập hợp",
        "question": "<div class=\"md-p\">Cho $A=\\{x\\in\\mathbb{R}\\mid x^2-5x+4=0\\}$ và $B=\\{x\\in\\mathbb{N}\\mid x\\le3\\}$. Số phần tử của tập hợp $A\\cup B$ là</div>",
        "options": [
          "A. $6$.",
          "B. $4$.",
          "C. $3$.",
          "D. $5$."
        ],
        "answer": "D",
        "solution": "<div class=\"md-p\">$x^2-5x+4=0\\Leftrightarrow x=1$ hoặc $x=4$ ⇒ $A=\\{1;4\\}$. $B=\\{0;1;2;3\\}$ (nhớ $0\\in\\mathbb{N}$).<br>$A\\cup B=\\{0;1;2;3;4\\}$ có $5$ phần tử. Chọn <b>D</b>.</div>"
      },
      {
        "id": 3,
        "libraryId": "978799",
        "level": "Thông hiểu",
        "topic": "Giá trị lớn nhất, nhỏ nhất trên miền nghiệm",
        "question": "<div class=\"md-p\">Miền nghiệm của một hệ bất phương trình bậc nhất hai ẩn là tam giác (kể cả biên) có ba đỉnh $O(0;0)$, $A(4;0)$, $B(1;3)$. Giá trị nhỏ nhất của biểu thức $F=x-y$ trên miền nghiệm đó là</div>",
        "options": [
          "A. $-2$.",
          "B. $0$.",
          "C. $4$.",
          "D. $-3$."
        ],
        "answer": "A",
        "solution": "<div class=\"md-p\">Giá trị lớn nhất, nhỏ nhất của $F=ax+by$ trên miền đa giác đạt tại các đỉnh:<br>$F(O)=0$; $F(A)=4$; $F(B)=1-3=-2$.<br>Vậy $\\min F=-2$. Chọn <b>A</b>.</div>"
      },
      {
        "id": 4,
        "libraryId": "442172",
        "level": "Nhận biết",
        "topic": "Định lí côsin",
        "question": "<div class=\"md-p\">Cho tam giác $ABC$ có $BC=a$, $CA=b$, $AB=c$. Khẳng định nào sau đây đúng?</div>",
        "options": [
          "A. $a^2=b^2+c^2+2bc\\cos A$.",
          "B. $a^2=b^2+c^2-2bc\\cos A$.",
          "C. $a^2=b^2+c^2-bc\\cos A$.",
          "D. $a^2=b^2+c^2-2ab\\cos C$."
        ],
        "answer": "B",
        "solution": "<div class=\"md-p\">Định lí côsin: bình phương một cạnh bằng tổng bình phương hai cạnh kia <b>trừ</b> hai lần tích hai cạnh đó nhân côsin góc xen giữa: $a^2=b^2+c^2-2bc\\cos A$. Chọn <b>B</b>.</div>"
      },
      {
        "id": 5,
        "libraryId": "850226",
        "level": "Nhận biết",
        "topic": "Quy tắc hình bình hành",
        "question": "<div class=\"md-p\">Cho hình bình hành $ABCD$ (tham khảo hình vẽ). Vectơ $\\overrightarrow{AB}+\\overrightarrow{AD}$ bằng</div><div class=\"md-p\"><figure class=\"q-figure\"><img src=\"images/hk1/toan/toan-de08-p1c05.svg\" alt=\"Hình bình hành ABCD\"></figure></div>",
        "options": [
          "A. $\\overrightarrow{AC}$.",
          "B. $\\overrightarrow{BD}$.",
          "C. $\\overrightarrow{CA}$.",
          "D. $\\overrightarrow{DB}$."
        ],
        "answer": "A",
        "solution": "<div class=\"md-p\">Quy tắc hình bình hành: tổng hai vectơ chung gốc $A$ là vectơ đường chéo xuất phát từ $A$: $\\overrightarrow{AB}+\\overrightarrow{AD}=\\overrightarrow{AC}$. Chọn <b>A</b>.</div>"
      },
      {
        "id": 6,
        "libraryId": "642075",
        "level": "Thông hiểu",
        "topic": "Tổng vectơ trong hình vuông",
        "question": "<div class=\"md-p\">Cho hình vuông $ABCD$ cạnh $a$. Độ dài của vectơ $\\overrightarrow{AC}+\\overrightarrow{BD}$ bằng</div>",
        "options": [
          "A. $a\\sqrt2$.",
          "B. $2a$.",
          "C. $0$.",
          "D. $2a\\sqrt2$."
        ],
        "answer": "B",
        "solution": "<div class=\"md-p\">$\\overrightarrow{AC}=\\overrightarrow{AB}+\\overrightarrow{AD}$; $\\overrightarrow{BD}=\\overrightarrow{AD}-\\overrightarrow{AB}$.<br>$\\overrightarrow{AC}+\\overrightarrow{BD}=2\\overrightarrow{AD}$ ⇒ độ dài $2a$. Chọn <b>B</b>.<br>*(Sai lầm: cộng độ dài $a\\sqrt2+a\\sqrt2$, hoặc nghĩ hai đường chéo \"triệt tiêu\" thành $0$.)*</div>"
      },
      {
        "id": 7,
        "libraryId": "143333",
        "level": "Thông hiểu",
        "topic": "Phân tích vectơ",
        "question": "<div class=\"md-p\">Cho tam giác $ABC$. Điểm $M$ thuộc cạnh $AB$ sao cho $AM=3MB$, $N$ là trung điểm của $AC$. Khẳng định nào sau đây đúng?</div>",
        "options": [
          "A. $\\overrightarrow{MN}=\\dfrac34\\overrightarrow{AB}-\\dfrac12\\overrightarrow{AC}$.",
          "B. $\\overrightarrow{MN}=\\dfrac34\\overrightarrow{AB}+\\dfrac12\\overrightarrow{AC}$.",
          "C. $\\overrightarrow{MN}=-\\dfrac34\\overrightarrow{AB}+\\dfrac12\\overrightarrow{AC}$.",
          "D. $\\overrightarrow{MN}=\\dfrac14\\overrightarrow{AB}-\\dfrac12\\overrightarrow{AC}$."
        ],
        "answer": "C",
        "solution": "<div class=\"md-p\">$AM=3MB$, $M$ thuộc cạnh $AB$ ⇒ $AM=\\dfrac34AB$ ⇒ $\\overrightarrow{AM}=\\dfrac34\\overrightarrow{AB}$; $\\overrightarrow{AN}=\\dfrac12\\overrightarrow{AC}$.<br>$\\overrightarrow{MN}=\\overrightarrow{AN}-\\overrightarrow{AM}=\\dfrac12\\overrightarrow{AC}-\\dfrac34\\overrightarrow{AB}$. Chọn <b>C</b>.</div>"
      },
      {
        "id": 8,
        "libraryId": "508216",
        "level": "Nhận biết",
        "topic": "Phép toán vectơ theo tọa độ",
        "question": "<div class=\"md-p\">Trong mặt phẳng $Oxy$, cho $\\vec u=(2;-3)$ và $\\vec v=(-1;4)$. Tọa độ của vectơ $\\vec u+2\\vec v$ là</div>",
        "options": [
          "A. $(0;5)$.",
          "B. $(1;1)$.",
          "C. $(3;-7)$.",
          "D. $(0;-5)$."
        ],
        "answer": "A",
        "solution": "<div class=\"md-p\">$2\\vec v=(-2;8)$ ⇒ $\\vec u+2\\vec v=(2-2;\\,-3+8)=(0;5)$. Chọn <b>A</b>.</div>"
      },
      {
        "id": 9,
        "libraryId": "966824",
        "level": "Thông hiểu",
        "topic": "Góc giữa hai vectơ theo tọa độ",
        "question": "<div class=\"md-p\">Trong mặt phẳng $Oxy$, cho $\\vec a=(2;1)$ và $\\vec b=(-1;3)$. Giá trị $\\cos(\\vec a,\\vec b)$ bằng</div>",
        "options": [
          "A. $\\dfrac15$.",
          "B. $\\dfrac{\\sqrt2}{2}$.",
          "C. $\\dfrac{\\sqrt2}{10}$.",
          "D. $-\\dfrac{\\sqrt2}{10}$."
        ],
        "answer": "C",
        "solution": "<div class=\"md-p\">$\\vec a\\cdot\\vec b=-2+3=1$; $|\\vec a|=\\sqrt5$; $|\\vec b|=\\sqrt{10}$.<br>$\\cos(\\vec a,\\vec b)=\\dfrac{1}{\\sqrt5\\cdot\\sqrt{10}}=\\dfrac{1}{\\sqrt{50}}=\\dfrac{1}{5\\sqrt2}=\\dfrac{\\sqrt2}{10}$. Chọn <b>C</b>.</div>"
      },
      {
        "id": 10,
        "libraryId": "567361",
        "level": "Nhận biết",
        "topic": "Làm tròn số",
        "question": "<div class=\"md-p\">Biết $\\sqrt5=2{,}2360679\\ldots$ Số gần đúng của $\\sqrt5$ làm tròn đến hàng phần nghìn là</div>",
        "options": [
          "A. $2{,}236$.",
          "B. $2{,}237$.",
          "C. $2{,}24$.",
          "D. $2{,}2361$."
        ],
        "answer": "A",
        "solution": "<div class=\"md-p\">Hàng phần nghìn là chữ số $6$ (trong $2{,}23\\mathbf{6}0\\ldots$); chữ số ngay sau là $0\\lt 5$ ⇒ giữ nguyên: $2{,}236$. Chọn <b>A</b>.</div>"
      },
      {
        "id": 11,
        "libraryId": "208733",
        "level": "Thông hiểu",
        "topic": "Số đặc trưng đo xu thế trung tâm",
        "question": "<div class=\"md-p\">Số cuốn sách mỗi bạn đọc trong tháng của 10 học sinh là: $1;\\ 2;\\ 2;\\ 3;\\ 3;\\ 3;\\ 4;\\ 4;\\ 5;\\ 8$. Khẳng định nào sau đây đúng?</div>",
        "options": [
          "A. Số trung bình bằng trung vị.",
          "B. Mốt bằng $3$ và trung vị bằng $3$.",
          "C. Số trung bình bằng $3$.",
          "D. Trung vị bằng $3{,}5$."
        ],
        "answer": "B",
        "solution": "<ul class=\"md-list\"><li>Số trung bình: $\\bar x=\\dfrac{1+2+2+3+3+3+4+4+5+8}{10}=\\dfrac{35}{10}=3{,}5$.</li><li>Trung vị ($n=10$): trung bình số thứ 5 và 6: $\\dfrac{3+3}{2}=3$.</li><li>Mốt: giá trị $3$ xuất hiện nhiều nhất (3 lần).</li></ul><div class=\"md-p\">Vậy B đúng. Chọn <b>B</b>.</div>"
      },
      {
        "id": 12,
        "libraryId": "295081",
        "level": "Thông hiểu",
        "topic": "Khoảng biến thiên – khoảng tứ phân vị",
        "question": "<div class=\"md-p\">Với mẫu số liệu ở <b>Câu 11</b>, khoảng biến thiên $R$ và khoảng tứ phân vị $\\Delta_Q$ lần lượt là</div>",
        "options": [
          "A. $8$ và $2$.",
          "B. $7$ và $3$.",
          "C. $6$ và $2$.",
          "D. $7$ và $2$."
        ],
        "answer": "D",
        "solution": "<div class=\"md-p\">$R=8-1=7$.<br>Nửa dưới $1;2;2;3;3$ ⇒ $Q_1=2$; nửa trên $3;4;4;5;8$ ⇒ $Q_3=4$ ⇒ $\\Delta_Q=2$. Chọn <b>D</b>.</div>"
      }
    ],
    "part2": [
      {
        "id": 1,
        "libraryId": "404795",
        "level": "Thông hiểu → Vận dụng cao",
        "topic": "Hệ thức lượng – bài toán thực tế",
        "question": "<div class=\"md-p\">Một cột điện $AB$ cao 10 m đứng thẳng trên mặt đất phẳng ($B$ là chân cột). Cột được giữ bởi hai dây cáp $AC$ và $AD$ căng thẳng từ đỉnh $A$ xuống hai điểm $C$, $D$ trên mặt đất ở hai bên cột, $C, B, D$ thẳng hàng. Dây $AC$ tạo với mặt đất góc $60^\\circ$, dây $AD$ tạo với mặt đất góc $45^\\circ$ (tham khảo hình vẽ).</div><div class=\"md-p\"><figure class=\"q-figure\"><img src=\"images/hk1/toan/toan-de08-p2c01.svg\" alt=\"Cột điện và hai dây cáp\"></figure></div>",
        "statements": [
          {
            "id": "a",
            "text": "Chiều dài dây $AC=\\dfrac{20\\sqrt3}{3}$ m.",
            "answer": true,
            "solution": ""
          },
          {
            "id": "b",
            "text": "Tổng chiều dài hai dây cáp nhỏ hơn 25 m.",
            "answer": false,
            "solution": ""
          },
          {
            "id": "c",
            "text": "Khoảng cách giữa hai điểm neo $C$ và $D$ xấp xỉ $15{,}8$ m.",
            "answer": true,
            "solution": ""
          },
          {
            "id": "d",
            "text": "Góc giữa hai dây cáp tại đỉnh cột bằng $105^\\circ$.",
            "answer": false,
            "solution": ""
          }
        ],
        "solution": "<div class=\"md-p\"><b>a) Đúng.</b> Tam giác $ABC$ vuông tại $B$: $AC=\\dfrac{AB}{\\sin60^\\circ}=\\dfrac{10}{\\frac{\\sqrt3}{2}}=\\dfrac{20}{\\sqrt3}=\\dfrac{20\\sqrt3}{3}\\approx11{,}55$ m.</div><div class=\"md-p\"><b>b) Sai.</b> $AD=\\dfrac{10}{\\sin45^\\circ}=10\\sqrt2\\approx14{,}14$ m. Tổng $\\approx11{,}55+14{,}14=25{,}69$ m $\\gt 25$ m.</div><div class=\"md-p\"><b>c) Đúng.</b> $BC=\\dfrac{10}{\\tan60^\\circ}\\approx5{,}77$ m; $BD=\\dfrac{10}{\\tan45^\\circ}=10$ m. $C, D$ ở hai bên cột nên $CD=BC+BD\\approx15{,}77\\approx15{,}8$ m.</div><div class=\"md-p\"><b>d) Sai.</b> Trong tam giác $ACD$: $\\widehat{CAD}=180^\\circ-60^\\circ-45^\\circ=75^\\circ$.</div>"
      },
      {
        "id": 2,
        "libraryId": "109695",
        "level": "Thông hiểu → Vận dụng cao",
        "topic": "Tích vô hướng trong tam giác đều",
        "question": "<div class=\"md-p\">Cho tam giác đều $ABC$ cạnh bằng $6$, có trọng tâm $G$ và $M$ là trung điểm của $BC$.</div>",
        "statements": [
          {
            "id": "a",
            "text": "$\\overrightarrow{AB}\\cdot\\overrightarrow{AC}=18\\sqrt3$.",
            "answer": false,
            "solution": ""
          },
          {
            "id": "b",
            "text": "$\\left|\\overrightarrow{AB}+\\overrightarrow{AC}\\right|=6\\sqrt3$.",
            "answer": true,
            "solution": ""
          },
          {
            "id": "c",
            "text": "$\\overrightarrow{GA}\\cdot\\overrightarrow{GB}=-6$.",
            "answer": true,
            "solution": ""
          },
          {
            "id": "d",
            "text": "$\\overrightarrow{AB}\\cdot\\overrightarrow{BC}=18$.",
            "answer": false,
            "solution": ""
          }
        ],
        "solution": "<div class=\"md-p\"><b>a) Sai.</b> $\\overrightarrow{AB}\\cdot\\overrightarrow{AC}=6\\cdot6\\cdot\\cos60^\\circ=18$.</div><div class=\"md-p\"><b>b) Đúng.</b> $\\overrightarrow{AB}+\\overrightarrow{AC}=2\\overrightarrow{AM}$, $AM=\\dfrac{6\\sqrt3}{2}=3\\sqrt3$ ⇒ độ dài $6\\sqrt3$.</div><div class=\"md-p\"><b>c) Đúng.</b> $GA=GB=\\dfrac23AM=2\\sqrt3$; trong tam giác đều $\\widehat{AGB}=120^\\circ$.<br>$\\overrightarrow{GA}\\cdot\\overrightarrow{GB}=2\\sqrt3\\cdot2\\sqrt3\\cdot\\cos120^\\circ=12\\cdot\\left(-\\dfrac12\\right)=-6$.</div><div class=\"md-p\"><b>d) Sai.</b> Góc giữa $\\overrightarrow{AB}$ và $\\overrightarrow{BC}$ là $180^\\circ-60^\\circ=120^\\circ$ ⇒ $\\overrightarrow{AB}\\cdot\\overrightarrow{BC}=36\\cos120^\\circ=-18$.</div>"
      }
    ],
    "part3": [
      {
        "id": 1,
        "libraryId": "765544",
        "level": "Vận dụng",
        "topic": "Bài toán tối ưu",
        "question": "<div class=\"md-p\">Một cửa hàng quảng cáo sản phẩm trên đài phát thanh và truyền hình. Mỗi phút quảng cáo trên đài giá 0,8 triệu đồng và tiếp cận 1 nghìn khách hàng; mỗi phút trên truyền hình giá 4 triệu đồng và tiếp cận 6 nghìn khách hàng. Đài chỉ nhận tối đa 10 phút, truyền hình chỉ nhận tối đa 3 phút; ngân sách tối đa 16 triệu đồng. Hỏi cửa hàng tiếp cận được <b>nhiều nhất</b> bao nhiêu nghìn khách hàng?</div>",
        "answer": "23",
        "accepted": [
          "23"
        ],
        "solution": "<div class=\"md-p\">Gọi $x$, $y$ là số phút quảng cáo trên đài, truyền hình.<br><div class=\"math-display\">$$\\begin{cases}0\\le x\\le10;\\ 0\\le y\\le3\\\\0{,}8x+4y\\le16\\Leftrightarrow x+5y\\le20\\end{cases}\\qquad F=x+6y.$$</div><br>Các đỉnh: $(0;0)$, $(10;0)$, $(10;2)$ (giao $x=10$, $x+5y=20$), $(5;3)$ (giao $y=3$, $x+5y=20$), $(0;3)$.</div><div class=\"md-table-wrap\"><table class=\"md-table\"><tr><th>Đỉnh</th><th>$(10;0)$</th><th>$(10;2)$</th><th>$(5;3)$</th><th>$(0;3)$</th></tr><tr><td>$F$</td><td>10</td><td>22</td><td><b>23</b></td><td>18</td></tr></table></div><div class=\"md-p\">Nhiều nhất 23 nghìn khách hàng (5 phút trên đài, 3 phút trên truyền hình).</div>"
      },
      {
        "id": 2,
        "libraryId": "107359",
        "level": "Vận dụng",
        "topic": "Góc hạ – tam giác vuông",
        "question": "<div class=\"md-p\">Từ đỉnh một vách đá cao 80 m so với mặt biển, một người nhìn thấy hai chiếc thuyền $A$ và $B$ nằm cùng một phía và thẳng hàng với chân vách đá. Góc hạ nhìn xuống thuyền $A$ là $40^\\circ$, nhìn xuống thuyền $B$ là $25^\\circ$ (tham khảo hình vẽ). Tính khoảng cách giữa hai thuyền (đơn vị: m, làm tròn đến hàng phần mười).</div><div class=\"md-p\"><figure class=\"q-figure\"><img src=\"images/hk1/toan/toan-de08-p3c02.svg\" alt=\"Vách đá và hai thuyền\"></figure></div>",
        "answer": "76,2",
        "accepted": [
          "76,2",
          "76.2"
        ],
        "solution": "<div class=\"md-p\">Gọi $H$ là chân vách đá, $h=80$ m. Góc hạ bằng góc nâng từ thuyền nhìn lên (so le trong).</div><ul class=\"md-list\"><li>$HA=\\dfrac{h}{\\tan40^\\circ}=80\\cot40^\\circ\\approx95{,}34$ m.</li><li>$HB=\\dfrac{h}{\\tan25^\\circ}=80\\cot25^\\circ\\approx171{,}56$ m.</li></ul><div class=\"md-p\">$AB=HB-HA=80(\\cot25^\\circ-\\cot40^\\circ)\\approx76{,}22\\approx76{,}2$ m.</div>"
      },
      {
        "id": 3,
        "libraryId": "685851",
        "level": "Vận dụng",
        "topic": "Tọa độ vectơ – ứng dụng",
        "question": "<div class=\"md-p\">Trong mặt phẳng $Oxy$ (đơn vị trên trục là mét), một robot xuất phát từ gốc $O$, lần lượt dịch chuyển theo vectơ $\\vec u=(3;4)$ rồi theo vectơ $\\vec v=(5;-2)$. Tính khoảng cách từ vị trí cuối cùng của robot đến $O$ (đơn vị: m, làm tròn đến hàng phần trăm).</div>",
        "answer": "8,25",
        "accepted": [
          "8,25",
          "8.25"
        ],
        "solution": "<div class=\"md-p\">Dịch chuyển tổng hợp: $\\vec u+\\vec v=(8;2)$ ⇒ vị trí cuối $M(8;2)$.<br>$OM=\\sqrt{8^2+2^2}=\\sqrt{68}\\approx8{,}246\\approx8{,}25$ m.<br>*(Chú ý: quãng đường robot đi là $|\\vec u|+|\\vec v|=5+\\sqrt{29}$, khác khoảng cách $OM$.)*</div>"
      },
      {
        "id": 4,
        "libraryId": "171699",
        "level": "Vận dụng",
        "topic": "Phương sai của bảng tần số",
        "question": "<div class=\"md-p\">Số lỗi chính tả trong bài viết của 20 học sinh được thống kê:</div><div class=\"md-table-wrap\"><table class=\"md-table\"><tr><th>Số lỗi</th><th>0</th><th>1</th><th>2</th><th>3</th></tr><tr><td>Số học sinh</td><td>5</td><td>8</td><td>4</td><td>3</td></tr></table></div><div class=\"md-p\">Tính phương sai của mẫu số liệu (làm tròn đến hàng phần trăm).</div>",
        "answer": "0,99",
        "accepted": [
          "0,99",
          "0.99"
        ],
        "solution": "<div class=\"md-p\">$\\bar x=\\dfrac{0\\cdot5+1\\cdot8+2\\cdot4+3\\cdot3}{20}=\\dfrac{25}{20}=1{,}25$.<br>$\\overline{x^2}=\\dfrac{0+8+16+27}{20}=\\dfrac{51}{20}=2{,}55$.<br>$s^2=\\overline{x^2}-\\bar x^2=2{,}55-1{,}5625=0{,}9875\\approx0{,}99$.</div>"
      }
    ],
    "part4": [
      {
        "id": 1,
        "libraryId": "455947",
        "level": "Vận dụng",
        "topic": "Tập hợp có tham số",
        "points": 1,
        "question": "<div class=\"md-p\">Cho $A=[-4;1]$ và $B=[m-2;\\,m+3]$.<br>a) Với $m=0$, tìm $A\\cap B$, $A\\cup B$, $A\\setminus B$.<br>b) Tìm tất cả các giá trị của $m$ để $A\\cap B\\neq\\varnothing$.</div>",
        "solution": "<div class=\"md-p\"><b>a) (0,5 điểm)</b> $m=0$: $B=[-2;3]$.<br>$A\\cap B=[-2;1]$; $A\\cup B=[-4;3]$; $A\\setminus B=[-4;-2)$. <i>(mỗi ý khoảng 0,125–0,25 đ)</i></div><div class=\"md-p\"><b>b) (0,5 điểm)</b> Xét điều kiện ngược lại $A\\cap B=\\varnothing$: $B$ nằm hẳn bên phải $A$ ($m-2\\gt 1\\Leftrightarrow m\\gt 3$) hoặc nằm hẳn bên trái $A$ ($m+3\\lt-4\\Leftrightarrow m\\lt-7$). <i>(0,25 đ)</i><br>Vậy $A\\cap B\\neq\\varnothing\\Leftrightarrow-7\\le m\\le3$. <i>(0,25 đ)</i><br><i>Mẹo:</i> với bài \"khác rỗng\", tìm điều kiện \"rỗng\" rồi lấy phần bù thường nhanh hơn.</div>"
      },
      {
        "id": 2,
        "libraryId": "857226",
        "level": "Vận dụng",
        "topic": "Tọa độ trong mặt phẳng",
        "points": 1,
        "question": "<div class=\"md-p\">Trong mặt phẳng $Oxy$, cho $A(2;-1)$, $B(-1;3)$.<br>a) Tính độ dài $AB$. Tìm tọa độ điểm $C$ sao cho gốc tọa độ $O$ là trọng tâm tam giác $ABC$.<br>b) Tìm tọa độ điểm $K$ là chân đường cao kẻ từ $A$ của tam giác $ABC$ và tính diện tích tam giác $ABC$.</div>",
        "solution": "<div class=\"md-p\"><b>a) (0,5 điểm)</b> $\\overrightarrow{AB}=(-3;4)$ ⇒ $AB=5$. <i>(0,25 đ)</i><br>$O$ là trọng tâm ⇒ $x_C=0-2-(-1)=-1$, $y_C=0-(-1)-3=-2$ ⇒ $C(-1;-2)$. <i>(0,25 đ)</i></div><div class=\"md-p\"><b>b) (0,5 điểm)</b> $B(-1;3)$, $C(-1;-2)$ cùng hoành độ ⇒ $BC$ nằm trên đường thẳng $x=-1$ (song song $Oy$), $BC=5$.<br>Chân đường cao từ $A(2;-1)$ xuống đường thẳng $x=-1$ là $K(-1;-1)$. <i>(0,25 đ)</i><br>$AK=3$ ⇒ $S_{ABC}=\\dfrac12\\cdot BC\\cdot AK=\\dfrac12\\cdot5\\cdot3=7{,}5$ (đvdt). <i>(0,25 đ)</i></div>"
      },
      {
        "id": 3,
        "libraryId": "880703",
        "level": "Vận dụng cao",
        "topic": "Tích vô hướng – bài toán cực trị",
        "points": 1,
        "question": "<div class=\"md-p\">Cho tam giác $ABC$ có trọng tâm $G$.<br>a) Chứng minh rằng với mọi điểm $M$: $MA^2+MB^2+MC^2=3MG^2+GA^2+GB^2+GC^2$.<br>b) Áp dụng: cho tam giác $ABC$ đều cạnh $a$. Tìm vị trí điểm $M$ để $MA^2+MB^2+MC^2$ nhỏ nhất và tính giá trị nhỏ nhất đó theo $a$.</div>",
        "solution": "<div class=\"md-p\"><b>a) (0,5 điểm)</b> $MA^2=\\overrightarrow{MA}^2=\\left(\\overrightarrow{MG}+\\overrightarrow{GA}\\right)^2=MG^2+2\\overrightarrow{MG}\\cdot\\overrightarrow{GA}+GA^2$. Tương tự cho $MB^2$, $MC^2$. <i>(0,25 đ)</i><br>Cộng lại: $MA^2+MB^2+MC^2=3MG^2+2\\overrightarrow{MG}\\cdot\\left(\\overrightarrow{GA}+\\overrightarrow{GB}+\\overrightarrow{GC}\\right)+GA^2+GB^2+GC^2$.<br>Vì $\\overrightarrow{GA}+\\overrightarrow{GB}+\\overrightarrow{GC}=\\vec0$ nên được điều phải chứng minh. <i>(0,25 đ)</i></div><div class=\"md-p\"><b>b) (0,5 điểm)</b> $GA^2+GB^2+GC^2$ không đổi, $3MG^2\\ge0$ ⇒ tổng nhỏ nhất khi $MG=0$, tức $M\\equiv G$. <i>(0,25 đ)</i><br>Tam giác đều cạnh $a$: $GA=GB=GC=\\dfrac23\\cdot\\dfrac{a\\sqrt3}{2}=\\dfrac{a\\sqrt3}{3}$ ⇒ $GA^2+GB^2+GC^2=3\\cdot\\dfrac{a^2}{3}=a^2$.<br>Giá trị nhỏ nhất bằng $a^2$. <i>(0,25 đ)</i></div>"
      }
    ]
  },
  {
    "code": "1009",
    "title": "ĐỀ ÔN TẬP HỌC KÌ I – TOÁN 10 (ĐỀ SỐ 09 • MÃ ĐỀ 1009)",
    "subject": "Toán 10",
    "grade": "10",
    "setName": "Ôn tập cuối học kì I",
    "number": 9,
    "timeMinutes": 90,
    "scoring": {
      "p1": 0.25,
      "p2": "bgd",
      "p2PerQ": 1,
      "p3": 0.5,
      "p4": 1
    },
    "part1": [
      {
        "id": 1,
        "libraryId": "150177",
        "level": "Nhận biết",
        "topic": "Phủ định của mệnh đề",
        "question": "<div class=\"md-p\">Phủ định của mệnh đề \"Có ít nhất một học sinh lớp 10A không thích học môn Toán\" là</div>",
        "options": [
          "A. \"Có ít nhất một học sinh lớp 10A thích học môn Toán\".",
          "B. \"Không có học sinh nào lớp 10A thích học môn Toán\".",
          "C. \"Mọi học sinh lớp 10A đều không thích học môn Toán\".",
          "D. \"Mọi học sinh lớp 10A đều thích học môn Toán\"."
        ],
        "answer": "D",
        "solution": "<div class=\"md-p\">Mệnh đề có dạng \"$\\exists x$: $x$ <b>không</b> thích Toán\". Phủ định: \"$\\forall x$: $x$ thích Toán\", tức \"Mọi học sinh lớp 10A đều thích học môn Toán\". Chọn <b>D</b>.</div>"
      },
      {
        "id": 2,
        "libraryId": "497632",
        "level": "Thông hiểu",
        "topic": "Hợp của hai tập hợp",
        "question": "<div class=\"md-p\">Cho $A=[-1;4)$ và $B=\\{x\\in\\mathbb{R}\\mid |x|\\lt 2\\}$. Tập hợp $A\\cup B$ là</div>",
        "options": [
          "A. $(-2;4)$.",
          "B. $[-1;2)$.",
          "C. $(-2;4]$.",
          "D. $[-2;4)$."
        ],
        "answer": "A",
        "solution": "<div class=\"md-p\">$|x|\\lt 2\\Leftrightarrow-2\\lt x\\lt 2$ ⇒ $B=(-2;2)$.<br>$A\\cup B$: từ $-2$ (không lấy) đến $4$ (không lấy) ⇒ $(-2;4)$. Chọn <b>A</b>.<br>*(B là $A\\cap B$.)*</div>"
      },
      {
        "id": 3,
        "libraryId": "542462",
        "level": "Thông hiểu",
        "topic": "Giá trị lớn nhất trên miền nghiệm",
        "question": "<div class=\"md-p\">Giá trị lớn nhất của biểu thức $F=2x+y$ với $(x;y)$ thỏa mãn hệ $\\begin{cases}x\\ge0,\\ y\\ge0\\\\x+y\\le5\\\\x-y\\le1\\end{cases}$ là</div>",
        "options": [
          "A. $10$.",
          "B. $5$.",
          "C. $8$.",
          "D. $7$."
        ],
        "answer": "C",
        "solution": "<div class=\"md-p\">Miền nghiệm là tứ giác với các đỉnh $O(0;0)$, $(1;0)$ (giao $x-y=1$ và $y=0$), $(3;2)$ (giao $x+y=5$ và $x-y=1$), $(0;5)$.<br>$F$: $0$; $2$; $2\\cdot3+2=8$; $5$. Lớn nhất là $8$. Chọn <b>C</b>.<br>*(Đáp án 10 sai vì điểm $(5;0)$ không thỏa $x-y\\le1$.)*</div>"
      },
      {
        "id": 4,
        "libraryId": "910954",
        "level": "Thông hiểu",
        "topic": "Công thức diện tích tam giác",
        "question": "<div class=\"md-p\">Tam giác $ABC$ có $AB=5$, $AC=8$ và $\\widehat{BAC}=60^\\circ$. Diện tích tam giác $ABC$ bằng</div>",
        "options": [
          "A. $20$.",
          "B. $10\\sqrt3$.",
          "C. $20\\sqrt3$.",
          "D. $10$."
        ],
        "answer": "B",
        "solution": "<div class=\"md-p\">$S=\\dfrac12\\cdot AB\\cdot AC\\cdot\\sin A=\\dfrac12\\cdot5\\cdot8\\cdot\\dfrac{\\sqrt3}{2}=10\\sqrt3$. Chọn <b>B</b>.</div>"
      },
      {
        "id": 5,
        "libraryId": "519626",
        "level": "Nhận biết",
        "topic": "Hai vectơ cùng phương",
        "question": "<div class=\"md-p\">Cho hình thang $ABCD$ có hai đáy $AB$ và $CD$ (tham khảo hình vẽ). Vectơ nào sau đây <b>cùng phương</b> với vectơ $\\overrightarrow{AB}$?</div><div class=\"md-p\"><figure class=\"q-figure\"><img src=\"images/hk1/toan/toan-de09-p1c05.svg\" alt=\"Hình thang ABCD\"></figure></div>",
        "options": [
          "A. $\\overrightarrow{AD}$.",
          "B. $\\overrightarrow{BC}$.",
          "C. $\\overrightarrow{AC}$.",
          "D. $\\overrightarrow{CD}$."
        ],
        "answer": "D",
        "solution": "<div class=\"md-p\">Hai vectơ cùng phương khi giá của chúng song song hoặc trùng nhau. $AB\\parallel CD$ (hai đáy) ⇒ $\\overrightarrow{CD}$ cùng phương với $\\overrightarrow{AB}$ (dù ngược hướng). Chọn <b>D</b>.</div>"
      },
      {
        "id": 6,
        "libraryId": "164372",
        "level": "Thông hiểu",
        "topic": "Tổng và hiệu vectơ trong hình bình hành",
        "question": "<div class=\"md-p\">Cho hình bình hành $ABCD$. Đẳng thức nào sau đây <b>sai</b>?</div>",
        "options": [
          "A. $\\overrightarrow{AB}+\\overrightarrow{AD}=\\overrightarrow{AC}$.",
          "B. $\\overrightarrow{AB}-\\overrightarrow{AD}=\\overrightarrow{DB}$.",
          "C. $\\overrightarrow{BA}+\\overrightarrow{BC}=\\overrightarrow{BD}$.",
          "D. $\\overrightarrow{CA}=\\overrightarrow{CB}-\\overrightarrow{CD}$."
        ],
        "answer": "D",
        "solution": "<ul class=\"md-list\"><li>A, C đúng theo quy tắc hình bình hành (tại đỉnh $A$ và đỉnh $B$).</li><li>B đúng: hiệu hai vectơ chung gốc $A$ là vectơ $\\overrightarrow{DB}$.</li><li>D sai: $\\overrightarrow{CB}-\\overrightarrow{CD}=\\overrightarrow{DB}$, còn $\\overrightarrow{CA}=\\overrightarrow{CB}+\\overrightarrow{CD}$.</li></ul><div class=\"md-p\">Chọn <b>D</b>.</div>"
      },
      {
        "id": 7,
        "libraryId": "654414",
        "level": "Vận dụng",
        "topic": "Trọng tâm – trung điểm",
        "question": "<div class=\"md-p\">Cho tam giác $ABC$ có trọng tâm $G$. Gọi $I$ là trung điểm của đoạn $AG$. Đẳng thức nào sau đây đúng?</div>",
        "options": [
          "A. $2\\overrightarrow{IA}+\\overrightarrow{IB}+\\overrightarrow{IC}=\\vec0$.",
          "B. $\\overrightarrow{IA}+\\overrightarrow{IB}+\\overrightarrow{IC}=\\vec0$.",
          "C. $4\\overrightarrow{IA}+\\overrightarrow{IB}+\\overrightarrow{IC}=\\vec0$.",
          "D. $\\overrightarrow{IA}+2\\overrightarrow{IB}+2\\overrightarrow{IC}=\\vec0$."
        ],
        "answer": "C",
        "solution": "<div class=\"md-p\">Gọi $M$ là trung điểm $BC$: $\\overrightarrow{IB}+\\overrightarrow{IC}=2\\overrightarrow{IM}$.<br>Trên trung tuyến $AM$: $AG=2GM$ và $I$ là trung điểm $AG$ ⇒ $AI=IG=GM$. Do đó $IM=2IA$ và $\\overrightarrow{IM}$ ngược hướng $\\overrightarrow{IA}$ ⇒ $\\overrightarrow{IM}=-2\\overrightarrow{IA}$.<br>$\\overrightarrow{IB}+\\overrightarrow{IC}=-4\\overrightarrow{IA}\\Rightarrow4\\overrightarrow{IA}+\\overrightarrow{IB}+\\overrightarrow{IC}=\\vec0$. Chọn <b>C</b>.</div>"
      },
      {
        "id": 8,
        "libraryId": "722342",
        "level": "Thông hiểu",
        "topic": "Tọa độ điểm thỏa mãn đẳng thức vectơ",
        "question": "<div class=\"md-p\">Trong mặt phẳng $Oxy$, cho $A(-2;1)$ và $B(4;5)$. Điểm $M$ thỏa mãn $\\overrightarrow{AM}=\\dfrac13\\overrightarrow{AB}$ có tọa độ là</div>",
        "options": [
          "A. $\\left(2;\\dfrac43\\right)$.",
          "B. $\\left(0;\\dfrac73\\right)$.",
          "C. $(0;3)$.",
          "D. $\\left(-4;-\\dfrac13\\right)$."
        ],
        "answer": "B",
        "solution": "<div class=\"md-p\">$\\overrightarrow{AB}=(6;4)$ ⇒ $\\dfrac13\\overrightarrow{AB}=\\left(2;\\dfrac43\\right)$.<br>$M=A+\\dfrac13\\overrightarrow{AB}$: $x_M=-2+2=0$; $y_M=1+\\dfrac43=\\dfrac73$. Chọn <b>B</b>.<br>*(Đáp án A là tọa độ của vectơ $\\overrightarrow{AM}$, không phải điểm $M$.)*</div>"
      },
      {
        "id": 9,
        "libraryId": "321498",
        "level": "Thông hiểu",
        "topic": "Tích vô hướng – hình chiếu",
        "question": "<div class=\"md-p\">Cho tam giác $ABC$ vuông tại $C$ có $AC=4$. Tích vô hướng $\\overrightarrow{AB}\\cdot\\overrightarrow{AC}$ bằng</div>",
        "options": [
          "A. $16$.",
          "B. $4$.",
          "C. $8$.",
          "D. $-16$."
        ],
        "answer": "A",
        "solution": "<div class=\"md-p\">$\\overrightarrow{AB}\\cdot\\overrightarrow{AC}=AB\\cdot AC\\cdot\\cos A$. Trong tam giác vuông tại $C$: $\\cos A=\\dfrac{AC}{AB}$.<br>⇒ $\\overrightarrow{AB}\\cdot\\overrightarrow{AC}=AB\\cdot AC\\cdot\\dfrac{AC}{AB}=AC^2=16$. Chọn <b>A</b>.<br>*(Đây là \"công thức hình chiếu\": hình chiếu của $B$ lên $AC$ là $C$.)*</div>"
      },
      {
        "id": 10,
        "libraryId": "178921",
        "level": "Thông hiểu",
        "topic": "Quy tròn số gần đúng",
        "question": "<div class=\"md-p\">Cho giá trị gần đúng của $\\sqrt2$ là $a=1{,}4142$ với độ chính xác $d=0{,}0001$. Số quy tròn của $a$ là</div>",
        "options": [
          "A. $1{,}41$.",
          "B. $1{,}414$.",
          "C. $1{,}4142$.",
          "D. $1{,}415$."
        ],
        "answer": "B",
        "solution": "<div class=\"md-p\">$d=0{,}0001$ thuộc hàng phần chục nghìn ⇒ quy tròn đến hàng phần nghìn.<br>$1{,}414\\mathbf{2}$: chữ số bỏ đi là $2\\lt 5$ ⇒ $1{,}414$. Chọn <b>B</b>.</div>"
      },
      {
        "id": 11,
        "libraryId": "906599",
        "level": "Thông hiểu",
        "topic": "Trung vị",
        "question": "<div class=\"md-p\">Cho mẫu số liệu $2;\\ 3;\\ 3;\\ 5;\\ 7$. Nếu thêm giá trị $10$ vào mẫu số liệu thì trung vị của mẫu số liệu mới là</div>",
        "options": [
          "A. $3$.",
          "B. $4$.",
          "C. $5$.",
          "D. $3{,}5$."
        ],
        "answer": "B",
        "solution": "<div class=\"md-p\">Mẫu mới (đã sắp xếp): $2;3;3;5;7;10$, $n=6$ chẵn.<br>Trung vị $=\\dfrac{3+5}{2}=4$. Chọn <b>B</b>.</div>"
      },
      {
        "id": 12,
        "libraryId": "556016",
        "level": "Thông hiểu",
        "topic": "So sánh độ phân tán",
        "question": "<div class=\"md-p\">Trong các mẫu số liệu sau, mẫu nào có độ lệch chuẩn <b>lớn nhất</b>?</div>",
        "options": [
          "A. $5;\\ 5;\\ 5;\\ 5$.",
          "B. $4;\\ 5;\\ 5;\\ 6$.",
          "C. $1;\\ 5;\\ 5;\\ 9$.",
          "D. $3;\\ 5;\\ 5;\\ 7$."
        ],
        "answer": "C",
        "solution": "<div class=\"md-p\">Cả bốn mẫu đều có số trung bình bằng $5$. Mẫu nào có các giá trị <b>xa trung bình hơn</b> thì phân tán hơn.<br>Phương sai: A: $0$; B: $\\dfrac{1+0+0+1}{4}=0{,}5$; C: $\\dfrac{16+0+0+16}{4}=8$; D: $\\dfrac{4+0+0+4}{4}=2$.<br>Mẫu C có phương sai, độ lệch chuẩn lớn nhất. Chọn <b>C</b>.</div>"
      }
    ],
    "part2": [
      {
        "id": 1,
        "libraryId": "481775",
        "level": "Thông hiểu → Vận dụng cao",
        "topic": "Định lí côsin – bài toán thực tế (bóng đá)",
        "question": "<div class=\"md-p\">Một cầu thủ đứng tại điểm $P$ trên sân, cách hai cột dọc $A$ và $B$ của khung thành lần lượt $PA=20$ m và $PB=24$ m. Chiều rộng khung thành là $AB=7{,}32$ m (tham khảo hình vẽ). Góc $\\widehat{APB}$ gọi là <b>góc sút</b>.</div><div class=\"md-p\"><figure class=\"q-figure\"><img src=\"images/hk1/toan/toan-de09-p2c01.svg\" alt=\"Góc sút bóng đá\"></figure></div>",
        "statements": [
          {
            "id": "a",
            "text": "$\\cos\\widehat{APB}=\\dfrac{PA^2+PB^2-AB^2}{2\\cdot PA\\cdot PB}$.",
            "answer": true,
            "solution": ""
          },
          {
            "id": "b",
            "text": "Góc sút lớn hơn $15^\\circ$.",
            "answer": true,
            "solution": ""
          },
          {
            "id": "c",
            "text": "Diện tích tam giác $PAB$ nhỏ hơn $60$ m².",
            "answer": false,
            "solution": ""
          },
          {
            "id": "d",
            "text": "Khoảng cách từ cầu thủ đến đường thẳng $AB$ (đường cầu môn) lớn hơn $18$ m.",
            "answer": true,
            "solution": ""
          }
        ],
        "solution": "<div class=\"md-p\"><b>a) Đúng.</b> Hệ quả của định lí côsin trong tam giác $PAB$.</div><div class=\"md-p\"><b>b) Đúng.</b> $\\cos\\widehat{APB}=\\dfrac{400+576-53{,}5824}{960}\\approx0{,}9609$ ⇒ $\\widehat{APB}\\approx16{,}1^\\circ\\gt 15^\\circ$.</div><div class=\"md-p\"><b>c) Sai.</b> $\\sin\\widehat{APB}\\approx\\sin16{,}09^\\circ\\approx0{,}2771$ ⇒ $S=\\dfrac12\\cdot20\\cdot24\\cdot0{,}2771\\approx66{,}5$ m² $\\gt 60$ m².</div><div class=\"md-p\"><b>d) Đúng.</b> Khoảng cách từ $P$ đến $AB$: $h=\\dfrac{2S}{AB}\\approx\\dfrac{2\\cdot66{,}5}{7{,}32}\\approx18{,}17$ m $\\gt 18$ m.</div>"
      },
      {
        "id": 2,
        "libraryId": "849200",
        "level": "Thông hiểu → Vận dụng cao",
        "topic": "Tọa độ trong mặt phẳng",
        "question": "<div class=\"md-p\">Trong mặt phẳng $Oxy$, cho tam giác $ABC$ với $A(1;1)$, $B(3;5)$, $C(5;1)$.</div>",
        "statements": [
          {
            "id": "a",
            "text": "Tam giác $ABC$ cân tại $B$.",
            "answer": true,
            "solution": ""
          },
          {
            "id": "b",
            "text": "Trực tâm của tam giác $ABC$ là $H(3;3)$.",
            "answer": false,
            "solution": ""
          },
          {
            "id": "c",
            "text": "$\\cos\\widehat{ABC}=-\\dfrac35$.",
            "answer": false,
            "solution": ""
          },
          {
            "id": "d",
            "text": "Với $D(3;-3)$ thì $ABCD$ là hình thoi.",
            "answer": true,
            "solution": ""
          }
        ],
        "solution": "<div class=\"md-p\">$\\overrightarrow{BA}=(-2;-4)$, $\\overrightarrow{BC}=(2;-4)$, $\\overrightarrow{AC}=(4;0)$.</div><div class=\"md-p\"><b>a) Đúng.</b> $BA=BC=\\sqrt{20}$.</div><div class=\"md-p\"><b>b) Sai.</b> Tam giác cân tại $B$ nên đường cao từ $B$ là đường thẳng $x=3$. Đường cao từ $A$ vuông góc $BC$: $H(3;y)$ thỏa $\\overrightarrow{AH}\\cdot\\overrightarrow{BC}=0\\Leftrightarrow2\\cdot2+(y-1)(-4)=0\\Leftrightarrow y=2$. Vậy $H(3;2)$.</div><div class=\"md-p\"><b>c) Sai.</b> $\\cos\\widehat{ABC}=\\dfrac{\\overrightarrow{BA}\\cdot\\overrightarrow{BC}}{BA\\cdot BC}=\\dfrac{-4+16}{20}=\\dfrac35\\gt 0$.</div><div class=\"md-p\"><b>d) Đúng.</b> $\\overrightarrow{AD}=(2;-4)=\\overrightarrow{BC}$ ⇒ $ABCD$ là hình bình hành; lại có $AB=BC$ ⇒ hình thoi.</div>"
      }
    ],
    "part3": [
      {
        "id": 1,
        "libraryId": "481505",
        "level": "Vận dụng",
        "topic": "Bài toán tối ưu",
        "question": "<div class=\"md-p\">Mỗi tuần bạn Hà dành tối đa 12 giờ để làm thêm hai việc: phụ bán hàng (50 nghìn đồng/giờ) và dạy kèm (90 nghìn đồng/giờ). Mỗi giờ dạy kèm cần thêm 1 giờ soạn bài, và tổng thời gian làm việc cộng soạn bài không quá 16 giờ/tuần. Hà nhận dạy kèm ít nhất 1 giờ/tuần. Hỏi mỗi tuần Hà có thể kiếm được <b>nhiều nhất</b> bao nhiêu nghìn đồng?</div>",
        "answer": "760",
        "accepted": [
          "760"
        ],
        "solution": "<div class=\"md-p\">Gọi $x$, $y$ (giờ) là thời gian bán hàng, dạy kèm.<br><div class=\"math-display\">$$\\begin{cases}x+y\\le12\\\\x+2y\\le16\\\\x\\ge0,\\ y\\ge1\\end{cases}\\qquad F=50x+90y.$$</div><br>Các đỉnh: $(0;1)$, $(11;1)$, $(8;4)$ (giao $x+y=12$ và $x+2y=16$), $(0;8)$.</div><div class=\"md-table-wrap\"><table class=\"md-table\"><tr><th>Đỉnh</th><th>$(0;1)$</th><th>$(11;1)$</th><th>$(8;4)$</th><th>$(0;8)$</th></tr><tr><td>$F$</td><td>90</td><td>640</td><td><b>760</b></td><td>720</td></tr></table></div><div class=\"md-p\">Nhiều nhất 760 nghìn đồng.</div>"
      },
      {
        "id": 2,
        "libraryId": "337167",
        "level": "Vận dụng",
        "topic": "Giải tam giác – diện tích",
        "question": "<div class=\"md-p\">Một hồ nước có dạng tam giác $ABC$. Người ta đo được $AB=120$ m, $\\widehat{A}=48^\\circ$, $\\widehat{B}=70^\\circ$. Tính diện tích mặt hồ (đơn vị: m², làm tròn đến hàng đơn vị).</div>",
        "answer": "5695",
        "accepted": [
          "5695"
        ],
        "solution": "<div class=\"md-p\">$\\widehat C=180^\\circ-48^\\circ-70^\\circ=62^\\circ$.<br>Định lí sin: $AC=\\dfrac{AB\\sin B}{\\sin C}=\\dfrac{120\\sin70^\\circ}{\\sin62^\\circ}\\approx127{,}71$ m.<br>$S=\\dfrac12\\cdot AB\\cdot AC\\cdot\\sin A\\approx\\dfrac12\\cdot120\\cdot127{,}71\\cdot\\sin48^\\circ\\approx5694{,}5\\approx5695$ m².</div>"
      },
      {
        "id": 3,
        "libraryId": "445946",
        "level": "Vận dụng",
        "topic": "Hai vectơ vuông góc",
        "question": "<div class=\"md-p\">Trong mặt phẳng $Oxy$, cho $\\vec a=(2;-1)$ và $\\vec b=(1;3)$. Tìm số thực $k$ để vectơ $\\vec a+k\\vec b$ vuông góc với vectơ $\\vec a-\\vec b$ (làm tròn đến hàng phần trăm).</div>",
        "answer": "0,55",
        "accepted": [
          "0,55",
          "0.55"
        ],
        "solution": "<div class=\"md-p\">$\\vec a+k\\vec b=(2+k;\\,-1+3k)$; $\\vec a-\\vec b=(1;-4)$.<br>Vuông góc $\\Leftrightarrow(2+k)\\cdot1+(-1+3k)(-4)=0\\Leftrightarrow2+k+4-12k=0\\Leftrightarrow k=\\dfrac{6}{11}\\approx0{,}55$.</div>"
      },
      {
        "id": 4,
        "libraryId": "461175",
        "level": "Vận dụng",
        "topic": "Độ lệch chuẩn",
        "question": "<div class=\"md-p\">Chiều cao (cm) của 8 cây giống là: $52;\\ 48;\\ 55;\\ 60;\\ 47;\\ 58;\\ 50;\\ x$. Biết chiều cao trung bình của 8 cây là $53$ cm. Tính độ lệch chuẩn của mẫu số liệu (làm tròn đến hàng phần trăm).</div>",
        "answer": "4,33",
        "accepted": [
          "4,33",
          "4.33"
        ],
        "solution": "<div class=\"md-p\">Tổng 7 giá trị đã biết: $52+48+55+60+47+58+50=370$. Tổng 8 giá trị: $53\\cdot8=424$ ⇒ $x=54$.<br>Độ lệch so với 53: $-1;-5;2;7;-6;5;-3;1$; bình phương: $1;25;4;49;36;25;9;1$, tổng $150$.<br>$s^2=\\dfrac{150}{8}=18{,}75$ ⇒ $s\\approx4{,}33$ cm.</div>"
      }
    ],
    "part4": [
      {
        "id": 1,
        "libraryId": "962073",
        "level": "Vận dụng",
        "topic": "Tập hợp có tham số",
        "points": 1,
        "question": "<div class=\"md-p\">Cho $A=(-\\infty;\\,m+1)$ và $B=[3;+\\infty)$.<br>a) Với $m=4$, tìm $A\\cap B$, $A\\cup B$ và $C_{\\mathbb{R}}A$.<br>b) Tìm $m$ để $A\\cap B=\\varnothing$. Tìm $m$ để $A\\cup B=\\mathbb{R}$.</div>",
        "solution": "<div class=\"md-p\"><b>a) (0,5 điểm)</b> $m=4$: $A=(-\\infty;5)$.<br>$A\\cap B=[3;5)$; $A\\cup B=\\mathbb{R}$; $C_{\\mathbb{R}}A=[5;+\\infty)$.</div><div class=\"md-p\"><b>b) (0,5 điểm)</b></div><ul class=\"md-list\"><li>$A\\cap B=\\varnothing\\Leftrightarrow m+1\\le3\\Leftrightarrow m\\le2$ (vì $A$ không chứa $m+1$, nếu $m+1=3$ thì $3\\notin A$). <i>(0,25 đ)</i></li><li>$A\\cup B=\\mathbb{R}\\Leftrightarrow$ mọi $x\\lt 3$ đều thuộc $A\\Leftrightarrow m+1\\ge3\\Leftrightarrow m\\ge2$. <i>(0,25 đ)</i></li></ul><div class=\"md-p\"><i>Nhận xét:</i> với $m=2$, hai tập $A=(-\\infty;3)$ và $B=[3;+\\infty)$ vừa rời nhau vừa có hợp là $\\mathbb{R}$.</div>"
      },
      {
        "id": 2,
        "libraryId": "340948",
        "level": "Vận dụng",
        "topic": "Tọa độ – đường tròn ngoại tiếp",
        "points": 1,
        "question": "<div class=\"md-p\">Trong mặt phẳng $Oxy$, cho tam giác $ABC$ với $A(4;6)$, $B(-4;2)$, $C(5;-1)$.<br>a) Tìm tọa độ trọng tâm $G$. Tính $\\overrightarrow{AB}\\cdot\\overrightarrow{AC}$ và cho biết góc $A$ nhọn hay tù.<br>b) Tìm tọa độ tâm $I$ và bán kính $R$ của đường tròn ngoại tiếp tam giác $ABC$.</div>",
        "solution": "<div class=\"md-p\"><b>a) (0,5 điểm)</b> $G\\left(\\dfrac{4-4+5}{3};\\dfrac{6+2-1}{3}\\right)=\\left(\\dfrac53;\\dfrac73\\right)$. <i>(0,25 đ)</i><br>$\\overrightarrow{AB}=(-8;-4)$, $\\overrightarrow{AC}=(1;-7)$ ⇒ $\\overrightarrow{AB}\\cdot\\overrightarrow{AC}=-8+28=20\\gt 0$ ⇒ góc $A$ nhọn. <i>(0,25 đ)</i></div><div class=\"md-p\"><b>b) (0,5 điểm)</b> $I(x;y)$ thỏa $IA=IB=IC$:<br>$IA^2=IB^2\\Leftrightarrow(x-4)^2+(y-6)^2=(x+4)^2+(y-2)^2\\Leftrightarrow2x+y=4$.<br>$IA^2=IC^2\\Leftrightarrow(x-4)^2+(y-6)^2=(x-5)^2+(y+1)^2\\Leftrightarrow x-7y=-13$. <i>(0,25 đ)</i><br>Giải hệ: $x=1$, $y=2$ ⇒ $I(1;2)$; $R=IA=\\sqrt{9+16}=5$. <i>(0,25 đ)</i></div>"
      },
      {
        "id": 3,
        "libraryId": "122411",
        "level": "Vận dụng cao",
        "topic": "Vectơ – tập hợp điểm",
        "points": 1,
        "question": "<div class=\"md-p\">Cho tam giác $ABC$ có trọng tâm $G$, $I$ là trung điểm $AB$.<br>a) Tìm tập hợp các điểm $M$ thỏa mãn $\\left|\\overrightarrow{MA}+\\overrightarrow{MB}\\right|=\\left|\\overrightarrow{MA}-\\overrightarrow{MB}\\right|$.<br>b) Tìm tập hợp các điểm $M$ thỏa mãn $\\left|\\overrightarrow{MA}+\\overrightarrow{MB}+\\overrightarrow{MC}\\right|=\\left|\\overrightarrow{MB}-\\overrightarrow{MC}\\right|$.</div>",
        "solution": "<div class=\"md-p\"><b>a) (0,5 điểm)</b> $\\overrightarrow{MA}+\\overrightarrow{MB}=2\\overrightarrow{MI}$; $\\overrightarrow{MA}-\\overrightarrow{MB}=\\overrightarrow{BA}$. <i>(0,25 đ)</i><br>Đẳng thức $\\Leftrightarrow2MI=AB\\Leftrightarrow MI=\\dfrac{AB}{2}$.<br>Tập hợp điểm $M$ là đường tròn tâm $I$, bán kính $\\dfrac{AB}{2}$ (đường tròn đường kính $AB$). <i>(0,25 đ)</i></div><div class=\"md-p\"><b>b) (0,5 điểm)</b> $\\overrightarrow{MA}+\\overrightarrow{MB}+\\overrightarrow{MC}=3\\overrightarrow{MG}$; $\\overrightarrow{MB}-\\overrightarrow{MC}=\\overrightarrow{CB}$. <i>(0,25 đ)</i><br>Đẳng thức $\\Leftrightarrow3MG=BC\\Leftrightarrow MG=\\dfrac{BC}{3}$.<br>Tập hợp điểm $M$ là đường tròn tâm $G$, bán kính $\\dfrac{BC}{3}$. <i>(0,25 đ)</i></div>"
      }
    ]
  },
  {
    "code": "1010",
    "title": "ĐỀ ÔN TẬP HỌC KÌ I – TOÁN 10 (ĐỀ SỐ 10 • MÃ ĐỀ 1010)",
    "subject": "Toán 10",
    "grade": "10",
    "setName": "Ôn tập cuối học kì I",
    "number": 10,
    "timeMinutes": 90,
    "scoring": {
      "p1": 0.25,
      "p2": "bgd",
      "p2PerQ": 1,
      "p3": 0.5,
      "p4": 1
    },
    "part1": [
      {
        "id": 1,
        "libraryId": "843254",
        "level": "Thông hiểu",
        "topic": "Mệnh đề chứa biến",
        "question": "<div class=\"md-p\">Cho mệnh đề chứa biến $P(x)$: \"$x^2\\lt 2x$\". Mệnh đề nào sau đây <b>đúng</b>?</div>",
        "options": [
          "A. $P(0)$.",
          "B. $P(1)$.",
          "C. $P(2)$.",
          "D. $P(-1)$."
        ],
        "answer": "B",
        "solution": "<ul class=\"md-list\"><li>$P(0)$: $0\\lt 0$ sai. $P(1)$: $1\\lt 2$ đúng. $P(2)$: $4\\lt 4$ sai. $P(-1)$: $1\\lt-2$ sai.</li></ul><div class=\"md-p\">Chọn <b>B</b>.</div>"
      },
      {
        "id": 2,
        "libraryId": "689245",
        "level": "Thông hiểu",
        "topic": "Hiệu của hai tập hợp",
        "question": "<div class=\"md-p\">Cho $A=\\{x\\in\\mathbb{Z}\\mid |x|\\le2\\}$ và $B=\\{x\\in\\mathbb{Z}\\mid x^2-x-2=0\\}$. Tập hợp $A\\setminus B$ là</div>",
        "options": [
          "A. $\\{-2;0;1\\}$.",
          "B. $\\{-2;-1;0;1;2\\}$.",
          "C. $\\{0;1\\}$.",
          "D. $\\{-2;0;1;2\\}$."
        ],
        "answer": "A",
        "solution": "<div class=\"md-p\">$A=\\{-2;-1;0;1;2\\}$. $x^2-x-2=0\\Leftrightarrow x=-1$ hoặc $x=2$ ⇒ $B=\\{-1;2\\}$.<br>$A\\setminus B=\\{-2;0;1\\}$. Chọn <b>A</b>.</div>"
      },
      {
        "id": 3,
        "libraryId": "562037",
        "level": "Thông hiểu",
        "topic": "Hệ bất phương trình bậc nhất hai ẩn",
        "question": "<div class=\"md-p\">Miền nghiệm của hệ bất phương trình nào sau đây là tam giác $OAB$ (kể cả biên) với $O(0;0)$, $A(2;0)$, $B(0;4)$?</div>",
        "options": [
          "A. $\\begin{cases}x\\ge0,\\ y\\ge0\\\\x+2y\\le4\\end{cases}$",
          "B. $\\begin{cases}x\\ge0,\\ y\\ge0\\\\2x+y\\le4\\end{cases}$",
          "C. $\\begin{cases}x\\ge0,\\ y\\ge0\\\\2x+y\\ge4\\end{cases}$",
          "D. $\\begin{cases}x\\le0,\\ y\\ge0\\\\2x+y\\le4\\end{cases}$"
        ],
        "answer": "B",
        "solution": "<div class=\"md-p\">Đường thẳng $AB$ đi qua $(2;0)$ và $(0;4)$ có phương trình $\\dfrac x2+\\dfrac y4=1\\Leftrightarrow2x+y=4$.<br>Tam giác $OAB$ chứa $O$, mà $2\\cdot0+0=0\\le4$ ⇒ lấy $2x+y\\le4$, cùng với $x\\ge0$, $y\\ge0$. Chọn <b>B</b>.</div>"
      },
      {
        "id": 4,
        "libraryId": "858323",
        "level": "Thông hiểu",
        "topic": "Hệ thức lượng giác cơ bản",
        "question": "<div class=\"md-p\">Cho góc $\\alpha$ $(0^\\circ\\le\\alpha\\le180^\\circ)$ thỏa mãn $\\sin\\alpha+\\cos\\alpha=\\dfrac12$. Giá trị của $\\sin\\alpha\\cdot\\cos\\alpha$ là</div>",
        "options": [
          "A. $-\\dfrac38$.",
          "B. $\\dfrac38$.",
          "C. $-\\dfrac34$.",
          "D. $\\dfrac14$."
        ],
        "answer": "A",
        "solution": "<div class=\"md-p\">Bình phương hai vế: $\\sin^2\\alpha+2\\sin\\alpha\\cos\\alpha+\\cos^2\\alpha=\\dfrac14\\Rightarrow1+2\\sin\\alpha\\cos\\alpha=\\dfrac14$<br>$\\Rightarrow\\sin\\alpha\\cos\\alpha=-\\dfrac38$. Chọn <b>A</b>.</div>"
      },
      {
        "id": 5,
        "libraryId": "574289",
        "level": "Thông hiểu",
        "topic": "Tổng hai vectơ trong lục giác đều",
        "question": "<div class=\"md-p\">Cho lục giác đều $ABCDEF$ tâm $O$ (tham khảo hình vẽ). Vectơ $\\overrightarrow{AB}+\\overrightarrow{AF}$ bằng</div><div class=\"md-p\"><figure class=\"q-figure\"><img src=\"images/hk1/toan/toan-de10-p1c05.svg\" alt=\"Lục giác đều ABCDEF tâm O\"></figure></div>",
        "options": [
          "A. $\\overrightarrow{AD}$.",
          "B. $\\overrightarrow{AC}$.",
          "C. $\\overrightarrow{AO}$.",
          "D. $\\overrightarrow{AE}$."
        ],
        "answer": "C",
        "solution": "<div class=\"md-p\">Lục giác đều gồm 6 tam giác đều chung đỉnh $O$ ⇒ $AB=BO=OF=FA$ ⇒ tứ giác $ABOF$ là hình thoi (hình bình hành).<br>Quy tắc hình bình hành: $\\overrightarrow{AB}+\\overrightarrow{AF}=\\overrightarrow{AO}$. Chọn <b>C</b>.<br>*(Sai lầm: chọn $\\overrightarrow{AD}$ vì $AD$ đi qua $O$; thực ra $\\overrightarrow{AD}=2\\overrightarrow{AO}$.)*</div>"
      },
      {
        "id": 6,
        "libraryId": "976651",
        "level": "Thông hiểu",
        "topic": "Trung điểm – độ dài vectơ",
        "question": "<div class=\"md-p\">Cho tam giác $ABC$ vuông tại $A$, $AB=6$, $AC=8$, $M$ là trung điểm của $BC$. Độ dài vectơ $\\overrightarrow{MA}+\\overrightarrow{MB}+\\overrightarrow{MC}$ bằng</div>",
        "options": [
          "A. $10$.",
          "B. $7$.",
          "C. $14$.",
          "D. $5$."
        ],
        "answer": "D",
        "solution": "<div class=\"md-p\">$M$ là trung điểm $BC$ ⇒ $\\overrightarrow{MB}+\\overrightarrow{MC}=\\vec0$ ⇒ tổng bằng $\\overrightarrow{MA}$.<br>$BC=\\sqrt{36+64}=10$; trung tuyến ứng với cạnh huyền bằng nửa cạnh huyền ⇒ $MA=5$. Chọn <b>D</b>.</div>"
      },
      {
        "id": 7,
        "libraryId": "942845",
        "level": "Vận dụng",
        "topic": "Hai vectơ cùng phương",
        "question": "<div class=\"md-p\">Cho hai vectơ $\\vec a$, $\\vec b$ không cùng phương. Hai vectơ $\\vec u=(x-1)\\vec a+3\\vec b$ và $\\vec v=2\\vec a-\\vec b$ cùng phương khi</div>",
        "options": [
          "A. $x=-5$.",
          "B. $x=7$.",
          "C. $x=-7$.",
          "D. $x=5$."
        ],
        "answer": "A",
        "solution": "<div class=\"md-p\">$\\vec u$ cùng phương $\\vec v$ (với $\\vec v\\ne\\vec0$) $\\Leftrightarrow\\vec u=k\\vec v\\Leftrightarrow(x-1)\\vec a+3\\vec b=2k\\vec a-k\\vec b$.<br>Vì $\\vec a,\\vec b$ không cùng phương nên đồng nhất hệ số: $3=-k\\Rightarrow k=-3$; $x-1=2k=-6\\Rightarrow x=-5$. Chọn <b>A</b>.</div>"
      },
      {
        "id": 8,
        "libraryId": "454812",
        "level": "Thông hiểu",
        "topic": "Ba điểm thẳng hàng",
        "question": "<div class=\"md-p\">Trong mặt phẳng $Oxy$, cho $A(1;1)$, $B(2;3)$, $C(m;5)$. Giá trị của $m$ để $A, B, C$ thẳng hàng là</div>",
        "options": [
          "A. $2$.",
          "B. $3$.",
          "C. $4$.",
          "D. $-3$."
        ],
        "answer": "B",
        "solution": "<div class=\"md-p\">$\\overrightarrow{AB}=(1;2)$, $\\overrightarrow{AC}=(m-1;4)$. Thẳng hàng $\\Leftrightarrow\\overrightarrow{AB}$, $\\overrightarrow{AC}$ cùng phương $\\Leftrightarrow1\\cdot4-2(m-1)=0\\Leftrightarrow m=3$. Chọn <b>B</b>.</div>"
      },
      {
        "id": 9,
        "libraryId": "134015",
        "level": "Thông hiểu",
        "topic": "Độ dài hiệu hai vectơ",
        "question": "<div class=\"md-p\">Cho hai vectơ $\\vec a$, $\\vec b$ có $|\\vec a|=2$, $|\\vec b|=3$ và $(\\vec a,\\vec b)=60^\\circ$. Độ dài của vectơ $\\vec a-\\vec b$ là</div>",
        "options": [
          "A. $\\sqrt{19}$.",
          "B. $1$.",
          "C. $\\sqrt7$.",
          "D. $7$."
        ],
        "answer": "C",
        "solution": "<div class=\"md-p\">$|\\vec a-\\vec b|^2=|\\vec a|^2+|\\vec b|^2-2\\vec a\\cdot\\vec b=4+9-2\\cdot2\\cdot3\\cdot\\cos60^\\circ=13-6=7$ ⇒ $|\\vec a-\\vec b|=\\sqrt7$. Chọn <b>C</b>.<br>*($\\sqrt{19}$ là $|\\vec a+\\vec b|$.)*</div>"
      },
      {
        "id": 10,
        "libraryId": "550403",
        "level": "Thông hiểu",
        "topic": "Quy tròn số gần đúng",
        "question": "<div class=\"md-p\">Cho số gần đúng $a=37\\,975\\,421$ với độ chính xác $d=150$. Số quy tròn của $a$ là</div>",
        "options": [
          "A. $37\\,975\\,400$.",
          "B. $37\\,975\\,000$.",
          "C. $37\\,976\\,000$.",
          "D. $37\\,970\\,000$."
        ],
        "answer": "B",
        "solution": "<div class=\"md-p\">$d=150$ thuộc hàng trăm ⇒ quy tròn đến hàng nghìn.<br>Chữ số hàng trăm của $37\\,975\\,421$ là $4\\lt 5$ ⇒ $37\\,975\\,000$. Chọn <b>B</b>.</div>"
      },
      {
        "id": 11,
        "libraryId": "371454",
        "level": "Vận dụng",
        "topic": "Tứ phân vị của bảng tần số",
        "question": "<div class=\"md-p\">Thời gian (phút) làm xong một bài tập của 20 học sinh được cho trong bảng:</div><div class=\"md-table-wrap\"><table class=\"md-table\"><tr><th>Thời gian (phút)</th><th>10</th><th>15</th><th>20</th><th>25</th><th>30</th></tr><tr><td>Số học sinh</td><td>3</td><td>5</td><td>7</td><td>3</td><td>2</td></tr></table></div><div class=\"md-p\">Tứ phân vị thứ ba $Q_3$ của mẫu số liệu là</div>",
        "options": [
          "A. $22{,}5$.",
          "B. $25$.",
          "C. $20$.",
          "D. $23$."
        ],
        "answer": "A",
        "solution": "<div class=\"md-p\">Vị trí trong dãy đã sắp xếp: số thứ 1–3 là 10; 4–8 là 15; 9–15 là 20; 16–18 là 25; 19–20 là 30.<br>$n=20$ ⇒ nửa trên gồm 10 số từ vị trí 11 đến 20; $Q_3$ là trung bình của số thứ 15 và 16: $\\dfrac{20+25}{2}=22{,}5$. Chọn <b>A</b>.</div>"
      },
      {
        "id": 12,
        "libraryId": "312737",
        "level": "Thông hiểu",
        "topic": "Tính chất của phương sai",
        "question": "<div class=\"md-p\">Một mẫu số liệu có phương sai bằng $4$. Nếu nhân mỗi giá trị của mẫu số liệu với $3$ thì phương sai của mẫu số liệu mới bằng</div>",
        "options": [
          "A. $12$.",
          "B. $36$.",
          "C. $4$.",
          "D. $7$."
        ],
        "answer": "B",
        "solution": "<div class=\"md-p\">Nhân mỗi giá trị với 3 thì số trung bình cũng nhân 3, mỗi độ lệch nhân 3, mỗi bình phương độ lệch nhân $9$.<br>Phương sai mới $=9\\cdot4=36$ (độ lệch chuẩn mới $=3\\cdot2=6$). Chọn <b>B</b>.</div>"
      }
    ],
    "part2": [
      {
        "id": 1,
        "libraryId": "503950",
        "level": "Thông hiểu → Vận dụng cao",
        "topic": "Định lí côsin, định lí sin – bài toán thực tế",
        "question": "<div class=\"md-p\">Người ta cần đào một đường hầm thẳng xuyên qua quả núi từ $A$ đến $B$. Từ một điểm $C$ có thể nhìn thấy cả $A$ và $B$, đo được $CA=380$ m, $CB=450$ m và $\\widehat{ACB}=72^\\circ$ (tham khảo hình vẽ).</div><div class=\"md-p\"><figure class=\"q-figure\"><img src=\"images/hk1/toan/toan-de10-p2c01.svg\" alt=\"Đường hầm xuyên núi\"></figure></div>",
        "statements": [
          {
            "id": "a",
            "text": "$AB^2=CA^2+CB^2-2\\cdot CA\\cdot CB\\cdot\\cos72^\\circ$.",
            "answer": true,
            "solution": ""
          },
          {
            "id": "b",
            "text": "Đường hầm dài hơn 500 m.",
            "answer": false,
            "solution": ""
          },
          {
            "id": "c",
            "text": "$\\widehat{CAB}\\approx60{,}6^\\circ$.",
            "answer": true,
            "solution": ""
          },
          {
            "id": "d",
            "text": "Hai đội thi công đào đồng thời từ hai đầu $A$ và $B$ với tốc độ lần lượt 3 m/ngày và 2,5 m/ngày. Sau 90 ngày, đường hầm vẫn chưa được đào thông.",
            "answer": false,
            "solution": ""
          }
        ],
        "solution": "<div class=\"md-p\"><b>a) Đúng.</b> Định lí côsin cho cạnh $AB$ đối diện góc $C$.</div><div class=\"md-p\"><b>b) Sai.</b> $AB^2=144400+202500-342000\\cdot\\cos72^\\circ\\approx346900-105683{,}8=241216{,}2$ ⇒ $AB\\approx491{,}1$ m $\\lt 500$ m.</div><div class=\"md-p\"><b>c) Đúng.</b> Định lí sin: $\\sin\\widehat{CAB}=\\dfrac{CB\\sin C}{AB}\\approx\\dfrac{450\\cdot0{,}9511}{491{,}14}\\approx0{,}8714$ ⇒ $\\widehat{CAB}\\approx60{,}6^\\circ$ (góc nhọn vì $CB$ không phải cạnh lớn nhất — cạnh lớn nhất là $AB$ đối diện góc $72^\\circ$).</div><div class=\"md-p\"><b>d) Sai.</b> Mỗi ngày hai đội đào được $3+2{,}5=5{,}5$ m. Sau 90 ngày được $5{,}5\\cdot90=495$ m $\\gt 491{,}1$ m ⇒ đường hầm <b>đã</b> thông (chỉ cần khoảng $491{,}1:5{,}5\\approx89{,}3$ ngày).</div>"
      },
      {
        "id": 2,
        "libraryId": "234529",
        "level": "Thông hiểu → Vận dụng cao",
        "topic": "Tọa độ trong mặt phẳng",
        "question": "<div class=\"md-p\">Trong mặt phẳng $Oxy$, cho tam giác $ABC$ với $A(-1;1)$, $B(3;1)$, $C(1;5)$.</div>",
        "statements": [
          {
            "id": "a",
            "text": "Trọng tâm tam giác $ABC$ là $G\\left(1;\\dfrac73\\right)$.",
            "answer": true,
            "solution": ""
          },
          {
            "id": "b",
            "text": "$\\overrightarrow{AB}\\cdot\\overrightarrow{AC}=-8$.",
            "answer": false,
            "solution": ""
          },
          {
            "id": "c",
            "text": "Tâm đường tròn ngoại tiếp tam giác $ABC$ là $I\\left(1;\\dfrac52\\right)$.",
            "answer": true,
            "solution": ""
          },
          {
            "id": "d",
            "text": "Giá trị nhỏ nhất của $MA+MC$ với $M$ thuộc trục $Ox$ bằng $2\\sqrt{10}$.",
            "answer": true,
            "solution": ""
          }
        ],
        "solution": "<div class=\"md-p\"><b>a) Đúng.</b> $G\\left(\\dfrac{-1+3+1}{3};\\dfrac{1+1+5}{3}\\right)=\\left(1;\\dfrac73\\right)$.</div><div class=\"md-p\"><b>b) Sai.</b> $\\overrightarrow{AB}=(4;0)$, $\\overrightarrow{AC}=(2;4)$ ⇒ tích vô hướng $=8$.</div><div class=\"md-p\"><b>c) Đúng.</b> $I$ cách đều $A$, $B$ (cùng tung độ) ⇒ $I$ nằm trên đường trung trực $x=1$. $I(1;y)$: $IA^2=IC^2\\Leftrightarrow4+(y-1)^2=(y-5)^2\\Leftrightarrow8y=20\\Leftrightarrow y=\\dfrac52$.</div><div class=\"md-p\"><b>d) Đúng.</b> $A$, $C$ cùng phía trên $Ox$. Lấy $A'(-1;-1)$ đối xứng với $A$ qua $Ox$: $MA+MC=MA'+MC\\ge A'C=\\sqrt{2^2+6^2}=2\\sqrt{10}$. Dấu \"=\" xảy ra khi $M$ là giao điểm của $A'C$ với $Ox$ (tồn tại vì $A'$, $C$ khác phía).</div>"
      }
    ],
    "part3": [
      {
        "id": 1,
        "libraryId": "991953",
        "level": "Vận dụng cao",
        "topic": "Bài toán tối ưu với nghiệm nguyên",
        "question": "<div class=\"md-p\">Một xưởng làm hai loại đồ chơi gỗ. Mỗi chiếc loại I cần 2 giờ máy cắt và 1 giờ máy sơn; mỗi chiếc loại II cần 1 giờ máy cắt và 2 giờ máy sơn. Mỗi ngày máy cắt chạy tối đa 9 giờ, máy sơn chạy tối đa 10 giờ. Mỗi chiếc loại I lãi 400 nghìn đồng, loại II lãi 300 nghìn đồng. Số đồ chơi làm ra phải là số nguyên. Hỏi tiền lãi <b>lớn nhất</b> mỗi ngày là bao nhiêu <b>nghìn đồng</b>?</div>",
        "answer": "2100",
        "accepted": [
          "2100"
        ],
        "solution": "<div class=\"md-p\">Gọi $x, y\\in\\mathbb{N}$ là số đồ chơi loại I, II.<br><div class=\"math-display\">$$\\begin{cases}2x+y\\le9\\\\x+2y\\le10\\end{cases}\\qquad F=400x+300y.$$</div><br>Các đỉnh của miền nghiệm: $O(0;0)$, $(4{,}5;0)$, $\\left(\\dfrac83;\\dfrac{11}{3}\\right)$, $(0;5)$.<br>Tại đỉnh $\\left(\\dfrac83;\\dfrac{11}{3}\\right)$ thì $F\\approx2166{,}7$, nhưng $x,y$ <b>không nguyên</b> nên không chọn được.<br>Xét các điểm nguyên trong miền gần đỉnh đó:</div><div class=\"md-table-wrap\"><table class=\"md-table\"><tr><th>$(x;y)$</th><th>$(3;3)$</th><th>$(2;4)$</th><th>$(4;1)$</th><th>$(0;5)$</th><th>$(4;0)$</th></tr><tr><td>Kiểm tra</td><td>$9\\le9$; $9\\le10$ ✓</td><td>$8\\le9$; $10\\le10$ ✓</td><td>✓</td><td>✓</td><td>✓</td></tr><tr><td>$F$</td><td><b>2100</b></td><td>2000</td><td>1900</td><td>1500</td><td>1600</td></tr></table></div><div class=\"md-p\">(Thử tất cả điểm nguyên trong miền đều có $F\\le2100$.) Lãi lớn nhất 2100 nghìn đồng, làm 3 chiếc mỗi loại.</div><div class=\"md-p\"><i>Sai lầm thường gặp:</i> lấy $F$ tại đỉnh không nguyên ($\\approx2167$) hoặc làm tròn đỉnh thành $(3;4)$ — điểm này <b>vi phạm</b> $2x+y\\le9$ ($10\\gt 9$).</div>"
      },
      {
        "id": 2,
        "libraryId": "119094",
        "level": "Vận dụng cao",
        "topic": "Giải tam giác – khoảng cách giữa hai điểm không tới được",
        "question": "<div class=\"md-p\">Trên bờ hồ có hai điểm $C$ và $D$ cách nhau 200 m. Ngoài hồ có hai chiếc thuyền $A$ và $B$ (cùng phía đối với đường thẳng $CD$). Người ta đo được: $\\widehat{ACD}=110^\\circ$, $\\widehat{ADC}=40^\\circ$, $\\widehat{BCD}=50^\\circ$, $\\widehat{BDC}=105^\\circ$ (tham khảo hình vẽ). Tính khoảng cách giữa hai thuyền (đơn vị: m, làm tròn đến hàng đơn vị).</div><div class=\"md-p\"><figure class=\"q-figure\"><img src=\"images/hk1/toan/toan-de10-p3c02.svg\" alt=\"Hai thuyền trên hồ\"></figure></div>",
        "answer": "397",
        "accepted": [
          "397"
        ],
        "solution": "<div class=\"md-p\">**Tam giác $ACD$:** $\\widehat{CAD}=180^\\circ-110^\\circ-40^\\circ=30^\\circ$.<br>$AC=\\dfrac{CD\\sin40^\\circ}{\\sin30^\\circ}=\\dfrac{200\\cdot0{,}6428}{0{,}5}\\approx257{,}12$ m.</div><div class=\"md-p\">**Tam giác $BCD$:** $\\widehat{CBD}=180^\\circ-50^\\circ-105^\\circ=25^\\circ$.<br>$BC=\\dfrac{CD\\sin105^\\circ}{\\sin25^\\circ}=\\dfrac{200\\cdot0{,}9659}{0{,}4226}\\approx457{,}12$ m.</div><div class=\"md-p\">**Tam giác $ACB$:** $\\widehat{ACB}=\\widehat{ACD}-\\widehat{BCD}=110^\\circ-50^\\circ=60^\\circ$.<br>$AB^2=AC^2+BC^2-2\\cdot AC\\cdot BC\\cdot\\cos60^\\circ\\approx66108+208954-117531\\approx157531$<br>$AB\\approx396{,}9$ m.</div><div class=\"md-p\"><b>Đáp số ghi trên phiếu (4 ô):</b> $AB\\approx396{,}9\\approx 397$ m ⇒ tô <b>397</b>.</div>"
      },
      {
        "id": 3,
        "libraryId": "436839",
        "level": "Vận dụng",
        "topic": "Tổng vectơ – cân bằng lực",
        "question": "<div class=\"md-p\">Ba lực $\\vec F_1$, $\\vec F_2$, $\\vec F_3$ cùng tác dụng vào một vật và vật đứng yên (tức $\\vec F_1+\\vec F_2+\\vec F_3=\\vec0$). Biết $F_1=30$ N, $F_2=40$ N và góc giữa $\\vec F_1$, $\\vec F_2$ bằng $120^\\circ$. Tính độ lớn lực $\\vec F_3$ (đơn vị: N, làm tròn đến hàng phần mười).</div>",
        "answer": "36,1",
        "accepted": [
          "36,1",
          "36.1"
        ],
        "solution": "<div class=\"md-p\">$\\vec F_3=-(\\vec F_1+\\vec F_2)$ ⇒ $F_3=|\\vec F_1+\\vec F_2|$.<br>$F_3^2=30^2+40^2+2\\cdot30\\cdot40\\cdot\\cos120^\\circ=900+1600-1200=1300$ ⇒ $F_3=\\sqrt{1300}\\approx36{,}1$ N.</div>"
      },
      {
        "id": 4,
        "libraryId": "376304",
        "level": "Vận dụng cao",
        "topic": "Phương sai – công thức tính nhanh",
        "question": "<div class=\"md-p\">Một mẫu số liệu gồm 10 giá trị có số trung bình bằng $15$ và độ lệch chuẩn bằng $2$. Tính tổng bình phương của 10 giá trị đó.</div>",
        "answer": "2290",
        "accepted": [
          "2290"
        ],
        "solution": "<div class=\"md-p\">Công thức: $s^2=\\dfrac{x_1^2+\\cdots+x_n^2}{n}-\\bar x^2$.<br>$\\Rightarrow x_1^2+\\cdots+x_{10}^2=n\\left(s^2+\\bar x^2\\right)=10(4+225)=2290$.</div>"
      }
    ],
    "part4": [
      {
        "id": 1,
        "libraryId": "515627",
        "level": "Vận dụng",
        "topic": "Tập hợp có tham số",
        "points": 1,
        "question": "<div class=\"md-p\">Cho $A=[m;\\,m+2]$ và $B=(-1;3)$.<br>a) Với $m=0$, tìm $A\\cap B$, $A\\cup B$, $B\\setminus A$.<br>b) Tìm $m$ để $A\\subset B$. Tìm $m$ để $A\\cap B=\\varnothing$.</div>",
        "solution": "<div class=\"md-p\"><b>a) (0,5 điểm)</b> $m=0$: $A=[0;2]$. $A\\cap B=[0;2]$; $A\\cup B=(-1;3)$; $B\\setminus A=(-1;0)\\cup(2;3)$.</div><div class=\"md-p\"><b>b) (0,5 điểm)</b></div><ul class=\"md-list\"><li>$A\\subset B\\Leftrightarrow\\begin{cases}m\\gt-1\\\\m+2\\lt 3\\end{cases}\\Leftrightarrow-1\\lt m\\lt 1$ (dấu chặt vì $B$ là khoảng mở còn $A$ là đoạn chứa đầu mút). <i>(0,25 đ)</i></li><li>$A\\cap B=\\varnothing\\Leftrightarrow m+2\\le-1$ hoặc $m\\ge3\\Leftrightarrow m\\le-3$ hoặc $m\\ge3$. <i>(0,25 đ)</i></li></ul>"
      },
      {
        "id": 2,
        "libraryId": "894071",
        "level": "Vận dụng cao",
        "topic": "Tọa độ – tam giác vuông cân, hình vuông",
        "points": 1,
        "question": "<div class=\"md-p\">Trong mặt phẳng $Oxy$, cho $A(1;2)$ và $B(4;3)$.<br>a) Tìm tọa độ điểm $C$ sao cho tam giác $ABC$ vuông cân tại $B$.<br>b) Với điểm $C$ có tung độ dương tìm được ở câu a), tìm tọa độ điểm $D$ sao cho $ABCD$ là hình vuông và tính diện tích hình vuông đó.</div>",
        "solution": "<div class=\"md-p\"><b>a) (0,5 điểm)</b> $\\overrightarrow{BA}=(-3;-1)$. Gọi $\\overrightarrow{BC}=(a;b)$.<br>Điều kiện: $\\begin{cases}\\overrightarrow{BA}\\cdot\\overrightarrow{BC}=0\\\\BC=BA\\end{cases}\\Leftrightarrow\\begin{cases}-3a-b=0\\\\a^2+b^2=10\\end{cases}$. <i>(0,25 đ)</i><br>$b=-3a\\Rightarrow10a^2=10\\Rightarrow a=\\pm1$.</div><ul class=\"md-list\"><li>$a=1, b=-3$: $C(5;0)$. - $a=-1, b=3$: $C(3;6)$. <i>(0,25 đ)</i></li></ul><div class=\"md-p\"><b>b) (0,5 điểm)</b> Chọn $C(3;6)$. $ABCD$ là hình vuông (đã có góc $B$ vuông, $BA=BC$) $\\Leftrightarrow\\overrightarrow{AD}=\\overrightarrow{BC}=(-1;3)$ ⇒ $D(0;5)$. <i>(0,25 đ)</i><br>Diện tích: $S=AB^2=3^2+1^2=10$ (đvdt). <i>(0,25 đ)</i></div>"
      },
      {
        "id": 3,
        "libraryId": "852433",
        "level": "Vận dụng cao",
        "topic": "Tích vô hướng – hệ thức trong tam giác",
        "points": 1,
        "question": "<div class=\"md-p\">Cho tam giác $ABC$ có $BC=a$, $CA=b$, $AB=c$ và trọng tâm $G$.<br>a) Chứng minh $\\overrightarrow{AB}\\cdot\\overrightarrow{AC}+\\overrightarrow{BC}\\cdot\\overrightarrow{BA}+\\overrightarrow{CA}\\cdot\\overrightarrow{CB}=\\dfrac{a^2+b^2+c^2}{2}$.<br>b) Chứng minh $GA^2+GB^2+GC^2=\\dfrac{a^2+b^2+c^2}{3}$.</div>",
        "solution": "<div class=\"md-p\"><b>a) (0,5 điểm)</b> Từ $\\overrightarrow{BC}=\\overrightarrow{AC}-\\overrightarrow{AB}$, bình phương: $a^2=b^2+c^2-2\\overrightarrow{AB}\\cdot\\overrightarrow{AC}$ ⇒ $\\overrightarrow{AB}\\cdot\\overrightarrow{AC}=\\dfrac{b^2+c^2-a^2}{2}$. <i>(0,25 đ)</i><br>Tương tự: $\\overrightarrow{BC}\\cdot\\overrightarrow{BA}=\\dfrac{a^2+c^2-b^2}{2}$; $\\overrightarrow{CA}\\cdot\\overrightarrow{CB}=\\dfrac{a^2+b^2-c^2}{2}$.<br>Cộng lại được $\\dfrac{a^2+b^2+c^2}{2}$. <i>(0,25 đ)</i></div><div class=\"md-p\"><b>b) (0,5 điểm)</b> Gọi $M$ là trung điểm $BC$: $\\overrightarrow{GA}=-\\dfrac23\\overrightarrow{AM}=-\\dfrac13\\left(\\overrightarrow{AB}+\\overrightarrow{AC}\\right)$.<br>$GA^2=\\dfrac19\\left(c^2+b^2+2\\overrightarrow{AB}\\cdot\\overrightarrow{AC}\\right)=\\dfrac19\\left(b^2+c^2+b^2+c^2-a^2\\right)=\\dfrac{2b^2+2c^2-a^2}{9}$. <i>(0,25 đ)</i><br>Tương tự $GB^2=\\dfrac{2a^2+2c^2-b^2}{9}$, $GC^2=\\dfrac{2a^2+2b^2-c^2}{9}$.<br>Cộng lại: $\\dfrac{3a^2+3b^2+3c^2}{9}=\\dfrac{a^2+b^2+c^2}{3}$. <i>(0,25 đ)</i></div>"
      }
    ]
  },
  {
    "code": "1011",
    "title": "ĐỀ KIỂM TRA TẬP TRUNG TOÁN 10 - TUẦN 22 (MÃ ĐỀ 1011)",
    "subject": "Toán Học",
    "grade": "10",
    "timeMinutes": 45,
    "part1": [
      {
        "id": 1,
        "libraryId": "547345",
        "question": "Cho 8 điểm phân biệt. Có bao nhiêu đoạn thẳng nối hai trong số 8 điểm đó?",
        "options": [
          "A. 28",
          "B. 56",
          "C. 16",
          "D. 64"
        ],
        "answer": "A",
        "solution": "Số đoạn thẳng là $C_8^2 = \\frac{8 \\times 7}{2} = 28$."
      },
      {
        "id": 2,
        "libraryId": "860309",
        "question": "Cho bốn điểm $A, B, C, D$. Tổng $\\vec{BA} + \\vec{AC} + \\vec{CD}$ bằng vectơ nào sau đây?",
        "options": [
          "A. $\\vec{BD}$",
          "B. $\\vec{DB}$",
          "C. $\\vec{BC}$",
          "D. $\\vec{AD}$"
        ],
        "answer": "A",
        "solution": "$\\vec{BA} + \\vec{AC} + \\vec{CD} = \\vec{BC} + \\vec{CD} = \\vec{BD}$."
      },
      {
        "id": 3,
        "libraryId": "927591",
        "question": "Cho tam giác $ABC$. Tổng ba vectơ $\\vec{AB} + \\vec{BC} + \\vec{CA}$ có giá trị bằng:",
        "options": [
          "A. $\\vec{0}$",
          "B. $2\\vec{AB}$",
          "C. $3\\vec{AC}$",
          "D. $\\vec{BC}$"
        ],
        "answer": "A",
        "solution": "$\\vec{AB} + \\vec{BC} + \\vec{CA} = \\vec{AC} + \\vec{CA} = \\vec{AA} = \\vec{0}$."
      },
      {
        "id": 4,
        "libraryId": "984931",
        "question": "Cho đoạn thẳng $AB$. Điểm $I$ là trung điểm của đoạn thẳng $AB$ khi và chỉ khi:",
        "options": [
          "A. $\\vec{IA} = -\\vec{IB}$",
          "B. $\\vec{IA} = \\vec{IB}$",
          "C. $\\vec{AI} = \\vec{BI}$",
          "D. $\\vec{IA} + \\vec{BI} = \\vec{0}$"
        ],
        "answer": "A",
        "solution": "$I$ là trung điểm của $AB \\iff \\vec{IA} + \\vec{IB} = \\vec{0} \\iff \\vec{IA} = -\\vec{IB}$."
      },
      {
        "id": 5,
        "libraryId": "465366",
        "question": "Trong mặt phẳng tọa độ $Oxy$, cho ba điểm $A(0; 4), B(4; 8), C(8; 4)$. Tọa độ điểm $D$ để tứ giác $ABCD$ là hình bình hành là:",
        "options": [
          "A. $D(4; 0)$",
          "B. $D(12; 8)$",
          "C. $D(-4; 8)$",
          "D. $D(4; 4)$"
        ],
        "answer": "A",
        "solution": "$ABCD$ là hình bình hành $\\iff \\vec{AD} = \\vec{BC}$.<br>$\\vec{BC} = (8-4; 4-8) = (4; -4)$.<br>$\\vec{AD} = (x_D - 0; y_D - 4) = (4; -4) \\iff x_D = 4, y_D = 0$. Vậy $D(4; 0)$."
      },
      {
        "id": 6,
        "libraryId": "745635",
        "question": "Trong mặt phẳng tọa độ $Oxy$, cho điểm $B(5; -1)$ và điểm $M(2; 3)$ là trung điểm của đoạn thẳng $AB$. Tìm tọa độ điểm $A$.",
        "options": [
          "A. $A(-1; 7)$",
          "B. $A(7; 2)$",
          "C. $A(-1; 5)$",
          "D. $A(9; -5)$"
        ],
        "answer": "A",
        "solution": "$x_A = 2x_M - x_B = 2(2) - 5 = -1$.<br>$y_A = 2y_M - y_B = 2(3) - (-1) = 7$. Vậy $A(-1; 7)$."
      }
    ],
    "part2": [
      {
        "id": 1,
        "libraryId": "292995",
        "question": "Cho hình vuông $ABCD$ có cạnh bằng $5$. Xét tính Đúng/Sai của các mệnh đề sau:",
        "statements": [
          {
            "id": "a",
            "text": "Độ dài $|\\vec{BC}| = 5$.",
            "answer": true,
            "solution": "Vì $ABCD$ là hình vuông cạnh 5 nên $|\\vec{BC}| = 5$. Mệnh đề ĐÚNG."
          },
          {
            "id": "b",
            "text": "Độ dài vectơ hiệu $|\\vec{AB} - \\vec{AD}| = 5\\sqrt{2}$.",
            "answer": true,
            "solution": "$\\vec{AB} - \\vec{AD} = \\vec{DB} \\implies |\\vec{DB}| = BD = 5\\sqrt{2}$. Mệnh đề ĐÚNG."
          },
          {
            "id": "c",
            "text": "Góc giữa hai vectơ $(\\vec{AB}, \\vec{AC}) = 45^\\circ$.",
            "answer": true,
            "solution": "Đường chéo hình vuông tạo với cạnh một góc $45^\\circ$. Mệnh đề ĐÚNG."
          },
          {
            "id": "d",
            "text": "Tích vô hướng $\\vec{AC} \\cdot \\vec{BD} = 0$.",
            "answer": true,
            "solution": "Hai đường chéo của hình vuông vuông góc với nhau nên $\\vec{AC} \\cdot \\vec{BD} = 0$. Mệnh đề ĐÚNG."
          }
        ]
      },
      {
        "id": 2,
        "libraryId": "964518",
        "question": "Trong mặt phẳng tọa độ $Oxy$, cho tam giác $ABC$ có $A(4; 1), B(2; 5), C(0; 3)$. Xét tính Đúng/Sai của các mệnh đề sau:",
        "statements": [
          {
            "id": "a",
            "text": "Độ dài cạnh $AB = 2\\sqrt{5}$.",
            "answer": true,
            "solution": "$AB = \\sqrt{(2-4)^2 + (5-1)^2} = \\sqrt{4 + 16} = 2\\sqrt{5}$. Mệnh đề ĐÚNG."
          },
          {
            "id": "b",
            "text": "Tọa độ trung điểm $M$ của cạnh $AC$ là $M(2; 2)$.",
            "answer": true,
            "solution": "$x_M = \\frac{4+0}{2} = 2, y_M = \\frac{1+3}{2} = 2$. Mệnh đề ĐÚNG."
          },
          {
            "id": "c",
            "text": "Tọa độ trọng tâm $G$ của tam giác $ABC$ là $G(2; 3)$.",
            "answer": true,
            "solution": "$x_G = \\frac{4+2+0}{3} = 2, y_G = \\frac{1+5+3}{3} = 3$. Mệnh đề ĐÚNG."
          },
          {
            "id": "d",
            "text": "Điểm $E$ thuộc trục hoành $Ox$ sao cho ba điểm $A, B, E$ thẳng hàng có tọa độ là $E\\left(\\frac{9}{2}; 0\\right)$.",
            "answer": true,
            "solution": "$E(x_E; 0) \\in Ox$. $\\vec{BA} = (2; -4), \\vec{BE} = (x_E - 2; -5)$. $A, B, E$ thẳng hàng $\\iff \\frac{x_E - 2}{2} = \\frac{-5}{-4} = \\frac{5}{4} \\iff x_E - 2 = \\frac{5}{2} \\iff x_E = \\frac{9}{2}$. Mệnh đề ĐÚNG."
          }
        ]
      }
    ],
    "part3": [
      {
        "id": 1,
        "libraryId": "465151",
        "question": "Trong mặt phẳng tọa độ $Oxy$, cho hai vectơ $\\vec{u} = (0; 3)$ và $\\vec{v} = (3; 3)$. Tính số đo góc giữa hai vectơ $\\vec{u}$ và $\\vec{v}$ (đơn vị: độ).",
        "answer": "45",
        "solution": "$\\cos(\\vec{u}, \\vec{v}) = \\frac{0(3) + 3(3)}{\\sqrt{9} \\cdot \\sqrt{9+9}} = \\frac{9}{3 \\times 3\\sqrt{2}} = \\frac{1}{\\sqrt{2}} = \\frac{\\sqrt{2}}{2} \\implies (\\vec{u}, \\vec{v}) = 45^\\circ$."
      },
      {
        "id": 2,
        "libraryId": "536358",
        "question": "Cho tam giác $ABC$ có trọng tâm $G$. Gọi $M$ là trung điểm của cạnh $BC$. Phân tích vectơ $\\vec{MG} = x\\vec{AB} + y\\vec{AC}$ với $x, y \\in \\mathbb{R}$. Tính giá trị biểu thức $T = -12x - 18y$.",
        "answer": "5",
        "solution": "Ta có $\\vec{MG} = \\vec{AG} - \\vec{AM} = \\frac{1}{3}(\\vec{AB} + \\vec{AC}) - \\frac{1}{2}(\\vec{AB} + \\vec{AC}) = -\\frac{1}{6}\\vec{AB} - \\frac{1}{6}\\vec{AC}$.<br>Suy ra $x = -\\frac{1}{6}, y = -\\frac{1}{6}$.<br>Vậy $T = -12\\left(-\\frac{1}{6}\\right) - 18\\left(-\\frac{1}{6}\\right) = 2 + 3 = 5$."
      },
      {
        "id": 3,
        "libraryId": "572710",
        "question": "Một lực kéo $F = 110\\text{ N}$ làm vật dịch chuyển một đoạn $s = 6\\text{ m}$ theo phương hợp với lực góc $60^\\circ$. Tính công do lực sinh ra (đơn vị: Jun - J).",
        "answer": "330",
        "solution": "Công của lực là:<br>$W = F \\cdot s \\cdot \\cos 60^\\circ = 110 \\times 6 \\times 0.5 = 330\\text{ J}$."
      }
    ]
  },
  {
    "code": "1012",
    "title": "ĐỀ KIỂM TRA TẬP TRUNG TOÁN 10 - TUẦN 22 (MÃ ĐỀ 1012)",
    "subject": "Toán Học",
    "grade": "10",
    "timeMinutes": 45,
    "part1": [
      {
        "id": 1,
        "libraryId": "505565",
        "question": "Cho 6 điểm phân biệt. Có bao nhiêu vectơ khác vectơ $\\vec{0}$ có điểm đầu và điểm cuối từ 6 điểm đã cho?",
        "options": [
          "A. 30",
          "B. 15",
          "C. 36",
          "D. 12"
        ],
        "answer": "A",
        "solution": "Số vectơ là $A_6^2 = 6 \\times 5 = 30$."
      },
      {
        "id": 2,
        "libraryId": "913052",
        "question": "Cho ba điểm $A, B, C$. Kết quả của phép trừ $\\vec{AB} - \\vec{CB}$ bằng vectơ nào sau đây?",
        "options": [
          "A. $\\vec{AC}$",
          "B. $\\vec{CA}$",
          "C. $\\vec{BC}$",
          "D. $\\vec{0}$"
        ],
        "answer": "A",
        "solution": "$\\vec{AB} - \\vec{CB} = \\vec{AB} + \\vec{BC} = \\vec{AC}$."
      },
      {
        "id": 3,
        "libraryId": "558729",
        "question": "Với ba điểm bất kỳ $A, B, C$, đẳng thức nào sau đây luôn luôn đúng?",
        "options": [
          "A. $\\vec{AB} + \\vec{BC} = \\vec{AC}$",
          "B. $\\vec{AB} + \\vec{BC} = \\vec{CA}$",
          "C. $\\vec{AB} - \\vec{BC} = \\vec{AC}$",
          "D. $\\vec{BA} + \\vec{BC} = \\vec{AC}$"
        ],
        "answer": "A",
        "solution": "Theo quy tắc 3 điểm: $\\vec{AB} + \\vec{BC} = \\vec{AC}$."
      },
      {
        "id": 4,
        "libraryId": "990328",
        "question": "Cho tam giác $ABC$ có $M$ là trung điểm của cạnh $AB$. Với điểm $O$ bất kỳ trong mặt phẳng, đẳng thức nào sau đây đúng?",
        "options": [
          "A. $\\vec{OA} + \\vec{OB} = 2\\vec{OM}$",
          "B. $\\vec{OA} + \\vec{OB} = \\vec{OM}$",
          "C. $\\vec{OA} + \\vec{OB} = \\vec{0}$",
          "D. $\\vec{OA} - \\vec{OB} = 2\\vec{OM}$"
        ],
        "answer": "A",
        "solution": "Theo tính chất trung điểm, ta có $\\vec{OA} + \\vec{OB} = 2\\vec{OM}$."
      },
      {
        "id": 5,
        "libraryId": "866894",
        "question": "Trong mặt phẳng tọa độ $Oxy$, cho ba điểm $A(2; 2), B(5; 6), C(9; 2)$. Tìm tọa độ điểm $D$ để tứ giác $ABCD$ là hình bình hành.",
        "options": [
          "A. $D(6; -2)$",
          "B. $D(12; 6)$",
          "C. $D(2; 6)$",
          "D. $D(6; 2)$"
        ],
        "answer": "A",
        "solution": "$ABCD$ là hình bình hành $\\iff \\vec{AD} = \\vec{BC}$.<br>$\\vec{BC} = (9-5; 2-6) = (4; -4)$.<br>$\\vec{AD} = (x_D - 2; y_D - 2) = (4; -4) \\iff x_D = 6, y_D = -2$. Vậy $D(6; -2)$."
      },
      {
        "id": 6,
        "libraryId": "112492",
        "question": "Trong mặt phẳng tọa độ $Oxy$, cho điểm $B(4; 3)$ và điểm $M(1; -1)$ là trung điểm của đoạn thẳng $AB$. Tìm tọa độ điểm $A$.",
        "options": [
          "A. $A(-2; -5)$",
          "B. $A(2; 5)$",
          "C. $A(-2; 1)$",
          "D. $A(6; 7)$"
        ],
        "answer": "A",
        "solution": "$x_A = 2x_M - x_B = 2(1) - 4 = -2$.<br>$y_A = 2y_M - y_B = 2(-1) - 3 = -5$. Vậy $A(-2; -5)$."
      }
    ],
    "part2": [
      {
        "id": 1,
        "libraryId": "482253",
        "question": "Cho hình chữ nhật $ABCD$ có $AB = 6, AD = 8$. Xét tính Đúng/Sai của các mệnh đề sau:",
        "statements": [
          {
            "id": "a",
            "text": "Độ dài $|\\vec{CD}| = 6$.",
            "answer": true,
            "solution": "Vì $CD = AB = 6$ nên $|\\vec{CD}| = 6$. Mệnh đề ĐÚNG."
          },
          {
            "id": "b",
            "text": "Độ dài $|\\vec{AB} + \\vec{AD}| = 10$.",
            "answer": true,
            "solution": "$\\vec{AB} + \\vec{AD} = \\vec{AC} \\implies |\\vec{AC}| = \\sqrt{6^2 + 8^2} = 10$. Mệnh đề ĐÚNG."
          },
          {
            "id": "c",
            "text": "Góc $(\\vec{DA}, \\vec{DC}) = 90^\\circ$.",
            "answer": true,
            "solution": "Góc $\\widehat{ADC} = 90^\\circ$ nên $(\\vec{DA}, \\vec{DC}) = 90^\\circ$. Mệnh đề ĐÚNG."
          },
          {
            "id": "d",
            "text": "Tích vô hướng $\\vec{AD} \\cdot \\vec{AC} = 64$.",
            "answer": true,
            "solution": "$\\vec{AD} \\cdot \\vec{AC} = \\vec{AD} \\cdot (\\vec{AB} + \\vec{AD}) = 0 + AD^2 = 8^2 = 64$. Mệnh đề ĐÚNG."
          }
        ]
      },
      {
        "id": 2,
        "libraryId": "710035",
        "question": "Trong mặt phẳng tọa độ $Oxy$, cho tam giác $ABC$ có $A(1; 5), B(-2; 2), C(4; 2)$. Xét tính Đúng/Sai của các mệnh đề sau:",
        "statements": [
          {
            "id": "a",
            "text": "Độ dài cạnh $BC = 6$.",
            "answer": true,
            "solution": "$BC = \\sqrt{(4 - (-2))^2 + (2-2)^2} = \\sqrt{6^2} = 6$. Mệnh đề ĐÚNG."
          },
          {
            "id": "b",
            "text": "Tọa độ trung điểm $M$ của cạnh $BC$ là $M(1; 2)$.",
            "answer": true,
            "solution": "$x_M = \\frac{-2+4}{2} = 1, y_M = \\frac{2+2}{2} = 2$. Mệnh đề ĐÚNG."
          },
          {
            "id": "c",
            "text": "Tọa độ trọng tâm $G$ của tam giác $ABC$ là $G(1; 3)$.",
            "answer": true,
            "solution": "$x_G = \\frac{1-2+4}{3} = 1, y_G = \\frac{5+2+2}{3} = 3$. Mệnh đề ĐÚNG."
          },
          {
            "id": "d",
            "text": "Điểm $E$ thuộc trục hoành $Ox$ sao cho ba điểm $A, B, E$ thẳng hàng có tọa độ là $E(-4; 0)$.",
            "answer": true,
            "solution": "$E(x_E; 0) \\in Ox$. $\\vec{BA} = (3; 3), \\vec{BE} = (x_E + 2; -2)$. $A, B, E$ thẳng hàng $\\iff \\frac{x_E + 2}{3} = \\frac{-2}{3} \\iff x_E + 2 = -2 \\iff x_E = -4$. Mệnh đề ĐÚNG."
          }
        ]
      }
    ],
    "part3": [
      {
        "id": 1,
        "libraryId": "563375",
        "question": "Trong mặt phẳng tọa độ $Oxy$, cho hai vectơ $\\vec{u} = (0; -4)$ và $\\vec{v} = (3; 0)$. Tính số đo góc giữa hai vectơ $\\vec{u}$ và $\\vec{v}$ (đơn vị: độ).",
        "answer": "90",
        "solution": "$\\vec{u} \\cdot \\vec{v} = 0(3) + (-4)(0) = 0 \\implies (\\vec{u}, \\vec{v}) = 90^\\circ$."
      },
      {
        "id": 2,
        "libraryId": "967660",
        "question": "Cho tam giác $ABC$. Điểm $K$ trên cạnh $AC$ sao cho $AK = 2KC$. Phân tích vectơ $\\vec{BK} = x\\vec{BA} + y\\vec{BC}$ với $x, y \\in \\mathbb{R}$. Tính giá trị biểu thức $T = 9x + 6y$.",
        "answer": "7",
        "solution": "Vì $AK = 2KC$ nên $\\vec{AK} = \\frac{2}{3}\\vec{AC}$.<br>$\\vec{BK} = \\vec{BA} + \\vec{AK} = \\vec{BA} + \\frac{2}{3}(\\vec{BC} - \\vec{BA}) = \\frac{1}{3}\\vec{BA} + \\frac{2}{3}\\vec{BC}$.<br>Suy ra $x = \\frac{1}{3}, y = \\frac{2}{3}$.<br>Vậy $T = 9\\left(\\frac{1}{3}\\right) + 6\\left(\\frac{2}{3}\\right) = 3 + 4 = 7$."
      },
      {
        "id": 3,
        "libraryId": "134537",
        "question": "Một lực $\\vec{F}$ có độ lớn $F = 75\\text{ N}$ kéo một vật dịch chuyển một đoạn $s = 8\\text{ m}$ theo hướng hợp với lực một góc $60^\\circ$. Tính công sinh ra do lực thực hiện (đơn vị: Jun - J).",
        "answer": "300",
        "solution": "Công của lực kéo là:<br>$W = F \\cdot s \\cdot \\cos 60^\\circ = 75 \\times 8 \\times 0.5 = 300\\text{ J}$."
      }
    ]
  },
  {
    "code": "1013",
    "title": "BÀI TẬP TỐI TOÁN 10 - MINH HỌA KTTT LẦN 3 (40 CÂU TRẮC NGHIỆM ABCD)",
    "timeMinutes": 40,
    "isPracticeOnly": true,
    "part1": [
      {
        "id": 1,
        "libraryId": "557447",
        "question": "Bất phương trình nào sau đây là bất phương trình bậc nhất hai ẩn?",
        "options": [
          "A. $3x - 2y \\le 5$",
          "B. $x^2 + y < 1$",
          "C. $xy \\ge 4$",
          "D. $x + y + z \\le 3$"
        ],
        "answer": "A",
        "solution": "Bất phương trình bậc nhất hai ẩn có dạng tổng quát là $ax + by \\le c$ (hoặc $<, \\ge, >$) với $a, b$ không đồng thời bằng 0. Do đó $3x - 2y \\le 5$ là bất phương trình bậc nhất hai ẩn."
      },
      {
        "id": 2,
        "libraryId": "580851",
        "question": "Trong các cặp số sau đây, cặp nào không là nghiệm của bất phương trình $2x + y < 1$?",
        "options": [
          "A. $(-2; 1)$",
          "B. $(3; -7)$",
          "C. $(0; 1)$",
          "D. $(0; 0)$"
        ],
        "answer": "C",
        "solution": "Thay $(x; y) = (0; 1)$ vào bất phương trình: $2(0) + 1 = 1 < 1$ (mệnh đề sai). Vậy cặp số $(0; 1)$ không là nghiệm."
      },
      {
        "id": 3,
        "libraryId": "257713",
        "question": "Trong các hệ bất phương trình sau, hệ nào không phải hệ bất phương trình bậc nhất hai ẩn?",
        "options": [
          "A. $\\begin{cases} x + 2y > 0 \\\\ 2xy < 3 \\end{cases}$",
          "B. $\\begin{cases} 3x + y < 100 \\\\ x - 2y \\le 10 \\end{cases}$",
          "C. $\\begin{cases} x - 2y > 58 \\\\ 3y + x < 0 \\end{cases}$",
          "D. $\\begin{cases} 2x - y \\le 10 \\\\ x \\le 2 \\end{cases}$"
        ],
        "answer": "A",
        "solution": "Hệ A chứa bất phương trình $2xy < 3$ có số hạng $2xy$ là bậc hai (tích của $x$ và $y$) nên không phải hệ bất phương trình bậc nhất hai ẩn."
      },
      {
        "id": 4,
        "libraryId": "477843",
        "question": "Trong các cặp số sau, cặp nào không là nghiệm của hệ bất phương trình $\\begin{cases} x + y - 2 \\le 0 \\\\ 2x - 3y + 2 > 0 \\end{cases}$?",
        "options": [
          "A. $(0; 0)$",
          "B. $(1; 1)$",
          "C. $(-1; 1)$",
          "D. $(-1; -1)$"
        ],
        "answer": "C",
        "solution": "Thay $(-1; 1)$ vào bất phương trình thứ hai: $2(-1) - 3(1) + 2 = -3 > 0$ (sai). Vậy $(-1; 1)$ không là nghiệm của hệ."
      },
      {
        "id": 5,
        "libraryId": "344205",
        "question": "Cho tứ giác $ABCD$. Có bao nhiêu vectơ khác vectơ-không có điểm đầu và cuối là các đỉnh của tứ giác?",
        "options": [
          "A. 4",
          "B. 6",
          "C. 8",
          "D. 12"
        ],
        "answer": "D",
        "solution": "Từ 4 đỉnh phân biệt của tứ giác $ABCD$, số vectơ khác $\\vec{0}$ có điểm đầu và điểm cuối là các đỉnh bằng số chỉnh hợp chập 2 của 4 phần tử: $A_4^2 = 4 \\times 3 = 12$ vectơ."
      },
      {
        "id": 6,
        "libraryId": "196333",
        "question": "Khẳng định nào sau đây sai?",
        "options": [
          "A. $1 \\cdot \\vec{a} = \\vec{a}$",
          "B. $k\\vec{a}$ và $\\vec{a}$ cùng hướng khi $k > 0$",
          "C. $k\\vec{a}$ và $\\vec{a}$ cùng hướng khi $k < 0$",
          "D. Hai vectơ $\\vec{a}$ và $\\vec{b} \\ne \\vec{0}$ cùng phương khi có một số $k$ để $\\vec{a} = k\\vec{b}$"
        ],
        "answer": "C",
        "solution": "Theo định nghĩa phép nhân vectơ với một số: khi $k < 0$ thì $k\\vec{a}$ và $\\vec{a}$ phải ngược hướng. Do đó khẳng định C là khẳng định sai."
      },
      {
        "id": 7,
        "libraryId": "325914",
        "question": "Trên đường thẳng $MN$ lấy điểm $P$ sao cho $\\vec{MN} = -3\\vec{MP}$. Điểm $P$ được xác định đúng trong hình vẽ nào sau đây:\n<div class=\"my-3 p-3 bg-slate-50/90 rounded-xl border border-slate-200\">\n  <div class=\"grid grid-cols-1 sm:grid-cols-2 gap-3.5\">\n    <div class=\"p-2.5 bg-white rounded-lg border border-slate-200 text-center shadow-2xs\">\n      <svg viewBox=\"0 0 240 50\" class=\"w-full max-w-[230px] mx-auto\">\n        <line x1=\"20\" y1=\"25\" x2=\"220\" y2=\"25\" stroke=\"#334155\" stroke-width=\"2\"/>\n        <circle cx=\"30\" cy=\"25\" r=\"4\" fill=\"#dc2626\"/>\n        <text x=\"30\" y=\"42\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">M</text>\n        <circle cx=\"75\" cy=\"25\" r=\"3\" fill=\"#dc2626\"/>\n        <circle cx=\"120\" cy=\"25\" r=\"4\" fill=\"#dc2626\"/>\n        <text x=\"120\" y=\"42\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">P</text>\n        <circle cx=\"165\" cy=\"25\" r=\"3\" fill=\"#dc2626\"/>\n        <circle cx=\"210\" cy=\"25\" r=\"4\" fill=\"#dc2626\"/>\n        <text x=\"210\" y=\"42\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">N</text>\n      </svg>\n      <span class=\"block mt-1 font-bold text-xs text-slate-700\">Hình 1</span>\n    </div>\n    <div class=\"p-2.5 bg-white rounded-lg border border-slate-200 text-center shadow-2xs\">\n      <svg viewBox=\"0 0 240 50\" class=\"w-full max-w-[230px] mx-auto\">\n        <line x1=\"20\" y1=\"25\" x2=\"220\" y2=\"25\" stroke=\"#334155\" stroke-width=\"2\"/>\n        <circle cx=\"30\" cy=\"25\" r=\"4\" fill=\"#dc2626\"/>\n        <text x=\"30\" y=\"42\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">N</text>\n        <circle cx=\"75\" cy=\"25\" r=\"3\" fill=\"#dc2626\"/>\n        <circle cx=\"120\" cy=\"25\" r=\"4\" fill=\"#dc2626\"/>\n        <text x=\"120\" y=\"42\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">M</text>\n        <circle cx=\"165\" cy=\"25\" r=\"3\" fill=\"#dc2626\"/>\n        <circle cx=\"210\" cy=\"25\" r=\"4\" fill=\"#dc2626\"/>\n        <text x=\"210\" y=\"42\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">P</text>\n      </svg>\n      <span class=\"block mt-1 font-bold text-xs text-slate-700\">Hình 2</span>\n    </div>\n    <div class=\"p-2.5 bg-white rounded-lg border border-slate-200 text-center shadow-2xs\">\n      <svg viewBox=\"0 0 240 50\" class=\"w-full max-w-[230px] mx-auto\">\n        <line x1=\"20\" y1=\"25\" x2=\"220\" y2=\"25\" stroke=\"#334155\" stroke-width=\"2\"/>\n        <circle cx=\"30\" cy=\"25\" r=\"4\" fill=\"#dc2626\"/>\n        <text x=\"30\" y=\"42\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">N</text>\n        <circle cx=\"75\" cy=\"25\" r=\"3\" fill=\"#dc2626\"/>\n        <circle cx=\"120\" cy=\"25\" r=\"3\" fill=\"#dc2626\"/>\n        <circle cx=\"165\" cy=\"25\" r=\"4\" fill=\"#dc2626\"/>\n        <text x=\"165\" y=\"42\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">M</text>\n        <circle cx=\"210\" cy=\"25\" r=\"4\" fill=\"#dc2626\"/>\n        <text x=\"210\" y=\"42\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">P</text>\n      </svg>\n      <span class=\"block mt-1 font-bold text-xs text-slate-700\">Hình 3</span>\n    </div>\n    <div class=\"p-2.5 bg-white rounded-lg border border-slate-200 text-center shadow-2xs\">\n      <svg viewBox=\"0 0 240 50\" class=\"w-full max-w-[230px] mx-auto\">\n        <line x1=\"20\" y1=\"25\" x2=\"220\" y2=\"25\" stroke=\"#334155\" stroke-width=\"2\"/>\n        <circle cx=\"30\" cy=\"25\" r=\"4\" fill=\"#dc2626\"/>\n        <text x=\"30\" y=\"42\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">M</text>\n        <circle cx=\"75\" cy=\"25\" r=\"3\" fill=\"#dc2626\"/>\n        <circle cx=\"120\" cy=\"25\" r=\"3\" fill=\"#dc2626\"/>\n        <circle cx=\"165\" cy=\"25\" r=\"4\" fill=\"#dc2626\"/>\n        <text x=\"165\" y=\"42\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">P</text>\n        <circle cx=\"210\" cy=\"25\" r=\"4\" fill=\"#dc2626\"/>\n        <text x=\"210\" y=\"42\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">N</text>\n      </svg>\n      <span class=\"block mt-1 font-bold text-xs text-slate-700\">Hình 4</span>\n    </div>\n  </div>\n</div>",
        "options": [
          "A. Hình 3",
          "B. Hình 4",
          "C. Hình 1",
          "D. Hình 2"
        ],
        "answer": "A",
        "solution": "$\\vec{MN} = -3\\vec{MP} \\implies \\vec{MN}$ và $\\vec{MP}$ ngược hướng (điểm $M$ nằm giữa $N$ và $P$) và độ dài $MN = 3 MP$. Điều này tương ứng chính xác với Hình 3."
      },
      {
        "id": 8,
        "libraryId": "607147",
        "question": "Cho tam giác $ABC$. Gọi $M$ và $N$ lần lượt là trung điểm của $AB$ và $AC$. Trong các mệnh đề sau, tìm mệnh đề sai?",
        "options": [
          "A. $\\vec{AB} = 2\\vec{AM}$",
          "B. $\\vec{AC} = 2\\vec{CN}$",
          "C. $\\vec{BC} = -2\\vec{NM}$",
          "D. $\\vec{CN} = -\\frac{1}{2}\\vec{AC}$"
        ],
        "answer": "B",
        "solution": "Do $N$ là trung điểm $AC$ nên $\\vec{AC}$ và $\\vec{CN}$ là hai vectơ ngược hướng, đúng phải là $\\vec{AC} = -2\\vec{CN}$ hoặc $\\vec{AC} = 2\\vec{AN}$. Mệnh đề B sai."
      },
      {
        "id": 9,
        "libraryId": "679622",
        "question": "Trong mặt phẳng tọa độ $Oxy$ cho hai điểm $A(1; 4)$ và $B(3; 5)$. Khi đó tọa độ vectơ $\\vec{AB}$ là:",
        "options": [
          "A. $\\vec{AB} = (-2; -1)$",
          "B. $\\vec{BA} = (1; 2)$",
          "C. $\\vec{AB} = (2; 1)$",
          "D. $\\vec{AB} = (4; 9)$"
        ],
        "answer": "C",
        "solution": "$\\vec{AB} = (x_B - x_A; y_B - y_A) = (3 - 1; 5 - 4) = (2; 1)$."
      },
      {
        "id": 10,
        "libraryId": "943230",
        "question": "Cho $\\vec{a} = (-1; 2), \\vec{b} = (5; -7)$. Tìm tọa độ của vectơ $\\vec{a} - \\vec{b}$.",
        "options": [
          "A. $(6; -9)$",
          "B. $(4; -5)$",
          "C. $(-6; 9)$",
          "D. $(-5; -14)$"
        ],
        "answer": "C",
        "solution": "$\\vec{a} - \\vec{b} = (-1 - 5; 2 - (-7)) = (-6; 9)$."
      },
      {
        "id": 11,
        "libraryId": "877767",
        "question": "Cho hình bình hành $ABCD$. Vectơ tổng $\\vec{CB} + \\vec{CD}$ bằng:",
        "options": [
          "A. $\\vec{CA}$",
          "B. $\\vec{BD}$",
          "C. $\\vec{AC}$",
          "D. $\\vec{DB}$"
        ],
        "answer": "A",
        "solution": "Theo quy tắc hình bình hành xuất phát từ đỉnh $C$: $\\vec{CB} + \\vec{CD} = \\vec{CA}$."
      },
      {
        "id": 12,
        "libraryId": "334734",
        "question": "Cho $A(4; 0), B(2; -3), C(9; 6)$. Tọa độ trọng tâm $G$ của tam giác $ABC$ là:",
        "options": [
          "A. $(3; 5)$",
          "B. $(5; 1)$",
          "C. $(15; 9)$",
          "D. $(9; 15)$"
        ],
        "answer": "B",
        "solution": "$x_G = \\frac{4 + 2 + 9}{3} = 5$, $y_G = \\frac{0 - 3 + 6}{3} = 1 \\implies G(5; 1)$."
      },
      {
        "id": 13,
        "libraryId": "953627",
        "question": "Trong hệ tọa độ $Oxy$, cho $A(2; -3), B(4; 7)$. Tìm tọa độ trung điểm $I$ của đoạn thẳng $AB$.",
        "options": [
          "A. $(6; 4)$",
          "B. $(2; 10)$",
          "C. $(3; 2)$",
          "D. $(8; -21)$"
        ],
        "answer": "C",
        "solution": "$x_I = \\frac{2 + 4}{2} = 3$, $y_I = \\frac{-3 + 7}{2} = 2 \\implies I(3; 2)$."
      },
      {
        "id": 14,
        "libraryId": "926565",
        "question": "Trong hệ tọa độ $Oxy$, cho ba điểm $A(2; 1), B(0; -3), C(3; 1)$. Tìm tọa độ điểm $D$ để $ABCD$ là hình bình hành.",
        "options": [
          "A. $(5; 5)$",
          "B. $(5; -2)$",
          "C. $(5; -4)$",
          "D. $(-1; -4)$"
        ],
        "answer": "A",
        "solution": "$ABCD$ là hình bình hành $\\iff \\vec{AB} = \\vec{DC} \\iff (-2; -4) = (3 - x_D; 1 - y_D) \\implies x_D = 5, y_D = 5 \\implies D(5; 5)$."
      },
      {
        "id": 15,
        "libraryId": "603180",
        "question": "Cho $\\vec{a} = 2\\vec{i} - 3\\vec{j}, \\vec{b} = m\\vec{j} + \\vec{i}$. Nếu $\\vec{a}, \\vec{b}$ cùng phương thì:",
        "options": [
          "A. $m = -6$",
          "B. $m = 6$",
          "C. $m = -\\frac{2}{3}$",
          "D. $m = -\\frac{3}{2}$"
        ],
        "answer": "D",
        "solution": "Ta có $\\vec{a} = (2; -3)$ và $\\vec{b} = \\vec{i} + m\\vec{j} = (1; m)$. $\\vec{a}, \\vec{b}$ cùng phương $\\iff \\frac{1}{2} = \\frac{m}{-3} \\iff m = -\\frac{3}{2}$."
      },
      {
        "id": 16,
        "libraryId": "239059",
        "question": "Cho ba điểm $A(2; -4), B(6; 0), C(m; 4)$. Định $m$ để $A, B, C$ thẳng hàng?",
        "options": [
          "A. $m = 10$",
          "B. $m = -6$",
          "C. $m = 2$",
          "D. $m = -10$"
        ],
        "answer": "A",
        "solution": "$\\vec{AB} = (4; 4), \\vec{AC} = (m - 2; 8)$. Ba điểm thẳng hàng khi $\\frac{m - 2}{4} = \\frac{8}{4} = 2 \\iff m - 2 = 8 \\iff m = 10$."
      },
      {
        "id": 17,
        "libraryId": "728804",
        "question": "Cho 3 vectơ $\\vec{a} = (5; 3), \\vec{b} = (4; 2), \\vec{c} = (2; 0)$. Hãy phân tích vectơ $\\vec{c}$ theo 2 vectơ $\\vec{a}$ và $\\vec{b}$.",
        "options": [
          "A. $\\vec{c} = 2\\vec{a} - 3\\vec{b}$",
          "B. $\\vec{c} = -2\\vec{a} + 3\\vec{b}$",
          "C. $\\vec{c} = \\vec{a} - \\vec{b}$",
          "D. $\\vec{c} = \\vec{a} - 2\\vec{b}$"
        ],
        "answer": "B",
        "solution": "Đặt $\\vec{c} = x\\vec{a} + y\\vec{b} \\iff \\begin{cases} 5x + 4y = 2 \\\\ 3x + 2y = 0 \\end{cases} \\implies x = -2, y = 3 \\implies \\vec{c} = -2\\vec{a} + 3\\vec{b}$."
      },
      {
        "id": 18,
        "libraryId": "915586",
        "question": "Trong mặt phẳng tọa độ $Oxy$, biết $A(3; -2), B(10; 0)$. Độ dài của vectơ $\\vec{AB}$ là:",
        "options": [
          "A. $\\sqrt{53}$",
          "B. $3\\sqrt{5}$",
          "C. $\\sqrt{5}$",
          "D. $3$"
        ],
        "answer": "A",
        "solution": "$\\vec{AB} = (7; 2) \\implies |\\vec{AB}| = \\sqrt{7^2 + 2^2} = \\sqrt{49 + 4} = \\sqrt{53}$."
      },
      {
        "id": 19,
        "libraryId": "267812",
        "question": "Cho tam giác $ABC$ vuông cân tại $A$ có $AB = 1$. Tính bình phương độ dài $|\\vec{AB} + \\vec{AC}|$.",
        "options": [
          "A. $\\sqrt{2}$",
          "B. $\\frac{\\sqrt{2}}{2}$",
          "C. $2$",
          "D. $4$"
        ],
        "answer": "C",
        "solution": "Tam giác $ABC$ vuông cân tại $A$ nên $\\vec{AB} \\perp \\vec{AC} \\implies \\vec{AB}\\cdot\\vec{AC} = 0$. Khi đó $|\\vec{AB} + \\vec{AC}|^2 = AB^2 + AC^2 + 2\\vec{AB}\\cdot\\vec{AC} = 1^2 + 1^2 + 0 = 2$."
      },
      {
        "id": 20,
        "libraryId": "168168",
        "question": "Cho hình vuông $ABCD$ có cạnh là 3. Tính độ dài $|\\vec{AC} + \\vec{BD}|$.",
        "options": [
          "A. $6$",
          "B. $6\\sqrt{2}$",
          "C. $12$",
          "D. $0$"
        ],
        "answer": "A",
        "solution": "Ta có $\\vec{AC} = \\vec{AB} + \\vec{AD}$ và $\\vec{BD} = \\vec{AD} - \\vec{AB}$. Suy ra $\\vec{AC} + \\vec{BD} = 2\\vec{AD} \\implies |\\vec{AC} + \\vec{BD}| = 2|\\vec{AD}| = 2 \\times 3 = 6$."
      },
      {
        "id": 21,
        "libraryId": "711149",
        "question": "Cho hình chữ nhật $ABCD$ biết $AB = 4, AD = 3$. Gọi $O$ là giao điểm của hai đường chéo $AC$ và $BD$. Xét các mệnh đề sau: a) $\\vec{OB}$ không cùng phương với $\\vec{BD}$; b) $\\vec{OA} = -\\frac{1}{2}\\vec{AC}$; c) $\\vec{BA} + \\vec{BC} = \\vec{BO} + \\vec{OD}$; d) $|\\vec{BA} + \\vec{BC}| = 5$. Có bao nhiêu mệnh đề đúng?",
        "options": [
          "A. 1",
          "B. 2",
          "C. 3",
          "D. 4"
        ],
        "answer": "C",
        "solution": "a) Sai vì $O \\in BD$ nên $\\vec{OB}$ cùng phương $\\vec{BD}$. b) Đúng vì $O$ là trung điểm $AC$. c) Đúng vì cả hai vế đều bằng $\\vec{BD}$. d) Đúng vì $|\\vec{BD}| = \\sqrt{4^2 + 3^2} = 5$. Vậy có 3 mệnh đề đúng (b, c, d)."
      },
      {
        "id": 22,
        "libraryId": "493055",
        "question": "Xét bất phương trình $x + 2y \\le 6$. Xét các mệnh đề sau: a) Đường biên $x + 2y = 6$ được vẽ bằng nét liền; b) Gốc tọa độ thuộc miền nghiệm; c) Điểm $(6; 1)$ thuộc miền nghiệm; d) Miền nghiệm là nửa mặt phẳng (kể cả bờ) không chứa gốc tọa độ. Có bao nhiêu mệnh đề đúng?",
        "options": [
          "A. 1",
          "B. 2",
          "C. 3",
          "D. 4"
        ],
        "answer": "B",
        "solution": "a) Đúng vì dấu $\\le$ kể cả bờ nên vẽ nét liền. b) Đúng vì $0 + 0 = 0 \\le 6$. c) Sai vì $6 + 2(1) = 8 \\le 6$ (sai). d) Sai vì miền nghiệm chứa gốc tọa độ $O$. Có 2 mệnh đề đúng (a, b)."
      },
      {
        "id": 23,
        "libraryId": "417613",
        "question": "Một kho chứa hai loại kiện hàng, mỗi kiện loại A nặng 2 kg và mỗi kiện loại B nặng 5 kg. Nếu tổng khối lượng hàng phải nhỏ hơn 300 kg, với $x, y$ là số kiện tương ứng, điều kiện đúng là:",
        "options": [
          "A. $2x + 5y < 300$",
          "B. $2x + 5y \\le 300$",
          "C. $5x + 2y < 300$",
          "D. $2x + 5y > 300$"
        ],
        "answer": "A",
        "solution": "Tổng khối lượng hàng là $2x + 5y$. Yêu cầu 'nhỏ hơn 300 kg' tương ứng với bất đẳng thức ngặt: $2x + 5y < 300$."
      },
      {
        "id": 24,
        "libraryId": "897819",
        "question": "Một chương trình bán vé người lớn giá 80 nghìn đồng/vé và vé học sinh giá 50 nghìn đồng/vé. Gọi $x, y$ lần lượt là số vé người lớn và vé học sinh. Để doanh thu đạt ít nhất 6 triệu đồng, điều kiện tương đương là:",
        "options": [
          "A. $8x + 5y \\ge 600$",
          "B. $8x + 5y \\le 600$",
          "C. $5x + 8y \\ge 600$",
          "D. $80x + 50y < 6000$"
        ],
        "answer": "A",
        "solution": "6 triệu đồng = 6000 nghìn đồng. Doanh thu ít nhất 6 triệu: $80x + 50y \\ge 6000 \\iff 8x + 5y \\ge 600$."
      },
      {
        "id": 25,
        "libraryId": "927472",
        "question": "Một quầy sách bán sách loại A giá 25 nghìn đồng/quyển và loại B giá 40 nghìn đồng/quyển. Quầy cần doanh thu ít nhất 2000 nghìn đồng. Gọi $x, y$ là số sách hai loại bán được. Nếu không bán sách loại A thì cần bán ít nhất bao nhiêu quyển loại B?",
        "options": [
          "A. 50",
          "B. 25",
          "C. 30",
          "D. 40"
        ],
        "answer": "A",
        "solution": "Không bán sách loại A $\\implies x = 0$. Bất phương trình doanh thu: $40y \\ge 2000 \\iff y \\ge 50$. Cần bán ít nhất 50 quyển loại B."
      },
      {
        "id": 26,
        "libraryId": "577102",
        "question": "Một gian hàng bán hai loại sản phẩm. Doanh thu trên mỗi sản phẩm được cho trong bảng sau:\n<div class=\"my-2 max-w-sm mx-auto overflow-hidden rounded-lg border border-slate-300 shadow-2xs\">\n  <table class=\"w-full text-xs text-left\">\n    <thead class=\"bg-slate-100 text-slate-700 font-bold border-b\">\n      <tr>\n        <th class=\"p-2 border-r\">Loại sản phẩm</th>\n        <th class=\"p-2 text-right\">Doanh thu mỗi SP (nghìn đồng)</th>\n      </tr>\n    </thead>\n    <tbody class=\"divide-y divide-slate-100 bg-white\">\n      <tr>\n        <td class=\"p-2 border-r font-semibold\">Loại A</td>\n        <td class=\"p-2 text-right font-mono font-bold text-blue-700\">30</td>\n      </tr>\n      <tr>\n        <td class=\"p-2 border-r font-semibold\">Loại B</td>\n        <td class=\"p-2 text-right font-mono font-bold text-blue-700\">45</td>\n      </tr>\n    </tbody>\n  </table>\n</div>\nGọi $x, y$ lần lượt là số sản phẩm loại A và loại B bán được. Để doanh thu đạt ít nhất 1800 nghìn đồng, $x, y$ phải thỏa mãn:",
        "options": [
          "A. $2x + 3y \\le 120$",
          "B. $3x + 2y \\ge 120$",
          "C. $2x + 3y \\ge 120$",
          "D. $30x + 45y < 1800$"
        ],
        "answer": "C",
        "solution": "$30x + 45y \\ge 1800$. Chia cả hai vế cho 15 ta được bất phương trình tương đương: $2x + 3y \\ge 120$."
      },
      {
        "id": 27,
        "libraryId": "625169",
        "question": "Trong một cuộc thi pha chế, mỗi đội chơi được sử dụng tối đa 24 gam hương liệu, 9 lít nước và 210 gam đường để pha chế nước ngọt loại I và loại II. Để pha 1 lít nước ngọt loại I cần 10 gam đường, 1 lít nước và 4 gam hương liệu. Để pha 1 lít loại II cần 30 gam đường, 1 lít nước và 1 gam hương liệu. Mỗi lít loại I được 80 điểm thưởng, mỗi lít loại II được 60 điểm thưởng. Hỏi số điểm thưởng cao nhất có thể của mỗi đội là bao nhiêu?",
        "options": [
          "A. 540",
          "B. 600",
          "C. 640",
          "D. 720"
        ],
        "answer": "C",
        "solution": "<b>Bài toán tối ưu hóa quy hoạch tuyến tính:</b><br>\n• <i>Bước 1 (Lập hệ điều kiện):</i> Gọi $x, y$ lần lượt là số lít nước ngọt loại I và II ($x \\ge 0, y \\ge 0$).<br>\n  $\\begin{cases} 4x + y \\le 24 \\quad \\text{(Hương liệu)} \\\\ x + y \\le 9 \\quad \\text{(Nước)} \\\\ 10x + 30y \\le 210 \\iff x + 3y \\le 21 \\quad \\text{(Đường)} \\\\ x \\ge 0, y \\ge 0 \\end{cases}$<br>\n• <i>Bước 2 (Tìm các đỉnh của miền nghiệm):</i><br>\n  Miền nghiệm là đa giác ngũ giác lồi với các đỉnh: $O(0; 0), A(6; 0), B(5; 4), C(3; 6), D(0; 7)$.<br>\n• <i>Bước 3 (Tính điểm hàm mục tiêu $F(x, y) = 80x + 60y$ tại các đỉnh):</i><br>\n  + $F(0, 0) = 0$ điểm.<br>\n  + $F(6, 0) = 80(6) + 60(0) = 480$ điểm.<br>\n  + $F(5, 4) = 80(5) + 60(4) = 400 + 240 = 640$ điểm (Giá trị lớn nhất).<br>\n  + $F(3, 6) = 80(3) + 60(6) = 240 + 360 = 600$ điểm.<br>\n  + $F(0, 7) = 80(0) + 60(7) = 420$ điểm.<br>\n• Vậy số điểm thưởng cao nhất có thể đạt được là $640$ điểm."
      },
      {
        "id": 28,
        "libraryId": "894525",
        "question": "Có bao nhiêu giá trị nguyên dương của tham số $m$ để điểm $M(m; 1)$ thuộc miền nghiệm của hệ bất phương trình $\\begin{cases} x - y \\le 2 \\\\ 2x + y > 0 \\end{cases}$?",
        "options": [
          "A. 5",
          "B. 3",
          "C. 4",
          "D. 1"
        ],
        "answer": "B",
        "solution": "Thay $x = m, y = 1$: $\\begin{cases} m - 1 \\le 2 \\\\ 2m + 1 > 0 \\end{cases} \\iff -0.5 < m \\le 3$. Vì $m \\in \\mathbb{Z}^+$ nên $m \\in \\{1, 2, 3\\}$. Có 3 giá trị nguyên dương."
      },
      {
        "id": 29,
        "libraryId": "891016",
        "question": "Cho hai lực $F_1 = F_2 = 100\\text{ N}$ có điểm đặt tại $O$ và tạo với nhau góc $60^\\circ$. Cường độ lực tổng hợp của hai lực ấy bằng bao nhiêu?",
        "options": [
          "A. $100\\text{ N}$",
          "B. $50\\sqrt{3}\\text{ N}$",
          "C. $100\\sqrt{3}\\text{ N}$",
          "D. $200\\text{ N}$"
        ],
        "answer": "C",
        "solution": "$F = \\sqrt{F_1^2 + F_2^2 + 2F_1 F_2 \\cos 60^\\circ} = \\sqrt{100^2 + 100^2 + 2 \\cdot 100 \\cdot 100 \\cdot 0.5} = 100\\sqrt{3}\\text{ N}$."
      },
      {
        "id": 30,
        "libraryId": "865741",
        "question": "Cho ba lực $\\vec{F}_1 = \\vec{MA}, \\vec{F}_2 = \\vec{MB}, \\vec{F}_3 = \\vec{MC}$ cùng tác động vào một vật tại điểm $M$ và vật đứng yên. Cho biết cường độ của $\\vec{F}_1, \\vec{F}_2$ đều bằng $25\\text{ N}$ và góc $\\widehat{AMB} = 60^\\circ$.\n<div class=\"my-3 p-3 bg-slate-50/90 rounded-xl border border-slate-200 text-center\">\n  <svg viewBox=\"0 0 320 180\" class=\"w-full max-w-[300px] mx-auto\">\n    <defs>\n      <marker id=\"arrow-blue-30\" viewBox=\"0 0 10 10\" refX=\"6\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n        <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/>\n      </marker>\n    </defs>\n    <!-- Point M -->\n    <circle cx=\"160\" cy=\"90\" r=\"3.5\" fill=\"#0f172a\"/>\n    <text x=\"150\" y=\"110\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">M</text>\n\n    <!-- F3 Vector -->\n    <line x1=\"160\" y1=\"90\" x2=\"60\" y2=\"90\" stroke=\"#2563eb\" stroke-width=\"2.5\" marker-end=\"url(#arrow-blue-30)\"/>\n    <text x=\"105\" y=\"80\" font-size=\"12\" font-weight=\"bold\" fill=\"#1e40af\">F₃</text>\n    <circle cx=\"60\" cy=\"90\" r=\"3\" fill=\"#2563eb\"/>\n    <text x=\"45\" y=\"94\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">C</text>\n\n    <!-- F1 Vector -->\n    <line x1=\"160\" y1=\"90\" x2=\"250\" y2=\"40\" stroke=\"#2563eb\" stroke-width=\"2.5\" marker-end=\"url(#arrow-blue-30)\"/>\n    <text x=\"200\" y=\"55\" font-size=\"12\" font-weight=\"bold\" fill=\"#1e40af\">F₁</text>\n    <circle cx=\"250\" cy=\"40\" r=\"3\" fill=\"#2563eb\"/>\n    <text x=\"258\" y=\"38\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">A</text>\n\n    <!-- F2 Vector -->\n    <line x1=\"160\" y1=\"90\" x2=\"250\" y2=\"140\" stroke=\"#2563eb\" stroke-width=\"2.5\" marker-end=\"url(#arrow-blue-30)\"/>\n    <text x=\"200\" y=\"135\" font-size=\"12\" font-weight=\"bold\" fill=\"#1e40af\">F₂</text>\n    <circle cx=\"250\" cy=\"140\" r=\"3\" fill=\"#2563eb\"/>\n    <text x=\"258\" y=\"150\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">B</text>\n\n    <!-- Angle arc 60 deg -->\n    <path d=\"M 195 70 A 40 40 0 0 1 195 110\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"1.5\"/>\n    <text x=\"180\" y=\"94\" font-size=\"11\" font-weight=\"bold\" fill=\"#475569\">60°</text>\n  </svg>\n</div>\nKhi đó cường độ lực của $\\vec{F}_3$ là:",
        "options": [
          "A. $100\\sqrt{3}\\text{ N}$",
          "B. $25\\sqrt{3}\\text{ N}$",
          "C. $50\\sqrt{3}\\text{ N}$",
          "D. $50\\sqrt{2}\\text{ N}$"
        ],
        "answer": "B",
        "solution": "<b>Phân tích vật lý & Công thức hợp lực:</b><br>\n• Vật đứng yên khi và chỉ khi hợp lực của 3 lực bằng vectơ $\\vec{0}$:<br>\n  $\\vec{F}_1 + \\vec{F}_2 + \\vec{F}_3 = \\vec{0} \\iff \\vec{F}_3 = -(\\vec{F}_1 + \\vec{F}_2)$.<br>\n• Cường độ của $\\vec{F}_3$ bằng độ lớn của hợp lực $(\\vec{F}_1 + \\vec{F}_2)$:<br>\n  $|\\vec{F}_3|^2 = |\\vec{F}_1 + \\vec{F}_2|^2 = F_1^2 + F_2^2 + 2 F_1 F_2 \\cos 60^\\circ$.<br>\n• Thay số với $F_1 = F_2 = 25\\text{ N}$:<br>\n  $|\\vec{F}_3|^2 = 25^2 + 25^2 + 2 \\cdot 25 \\cdot 25 \\cdot \\frac{1}{2} = 3 \\cdot 25^2 = 1875$.<br>\n  $\\implies |\\vec{F}_3| = \\sqrt{1875} = 25\\sqrt{3}\\text{ N}$."
      },
      {
        "id": 31,
        "libraryId": "330401",
        "question": "Cho tam giác $ABC$ đều có cạnh bằng 2. Bình phương độ dài của $2\\vec{AB} + 3\\vec{AC}$ bằng:",
        "options": [
          "A. $2\\sqrt{19}$",
          "B. $2\\sqrt{7}$",
          "C. $76$",
          "D. $28$"
        ],
        "answer": "C",
        "solution": "Tam giác đều cạnh 2: $\\vec{AB}\\cdot\\vec{AC} = 2 \\cdot 2 \\cdot \\cos 60^\\circ = 2$. $|2\\vec{AB} + 3\\vec{AC}|^2 = 4 AB^2 + 9 AC^2 + 12 \\vec{AB}\\cdot\\vec{AC} = 4(4) + 9(4) + 12(2) = 16 + 36 + 24 = 76$."
      },
      {
        "id": 32,
        "libraryId": "969441",
        "question": "Trong mặt phẳng $Oxy$, cho bốn điểm $A(-1; -1), B(1; 0), C(2; 3), D(6; 1)$. Khi đó $\\vec{AD} = m\\vec{AB} + n\\vec{AC}$. Tính tổng $m + n$ bằng:",
        "options": [
          "A. 5",
          "B. 3,8",
          "C. -5",
          "D. -3,8"
        ],
        "answer": "B",
        "solution": "$\\vec{AD} = (7; 2), \\vec{AB} = (2; 1), \\vec{AC} = (3; 4)$. Hệ: $\\begin{cases} 2m + 3n = 7 \\\\ m + 4n = 2 \\end{cases} \\implies m = 4.4, n = -0.6 \\implies m + n = 3.8$."
      },
      {
        "id": 33,
        "libraryId": "393696",
        "question": "Trong mặt phẳng $Oxy$, cho tam giác $ABC$ với $A(2; 1), B(-3; 4), C(1; 7)$. Gọi $G$ là trọng tâm của tam giác $ABC$. Hai số thực $m, n$ thỏa mãn $m\\vec{AB} + n\\vec{AC} = \\vec{OG}$. Tính $27(m + n)$.",
        "options": [
          "A. 24",
          "B. -16",
          "C. 16",
          "D. -24"
        ],
        "answer": "C",
        "solution": "Trọng tâm $G$ của tam giác $ABC$ có tọa độ $G(0; 4) \\implies \\vec{OG} = (0; 4)$. Ta có $\\vec{AB} = (-5; 3), \\vec{AC} = (-1; 6)$. Từ $m\\vec{AB} + n\\vec{AC} = \\vec{OG}$ ta có hệ: $\\begin{cases} -5m - n = 0 \\\\ 3m + 6n = 4 \\end{cases} \\iff \\begin{cases} n = -5m \\\\ 3m - 30m = 4 \\end{cases} \\iff \\begin{cases} m = -\\frac{4}{27} \\\\ n = \\frac{20}{27} \\end{cases}$. Khi đó $m + n = \\frac{16}{27} \\implies 27(m + n) = 16$. Chọn C."
      },
      {
        "id": 34,
        "libraryId": "987347",
        "question": "Trong mặt phẳng $Oxy$, cho các điểm $A(-3; 3), B(1; 4), C(2; -5)$. Tọa độ điểm $M$ thỏa mãn $2\\vec{MA} - \\vec{BC} = 4\\vec{CM}$ là:",
        "options": [
          "A. $M\\left(\\frac{1}{6}; \\frac{5}{6}\\right)$",
          "B. $M\\left(-\\frac{1}{6}; -\\frac{5}{6}\\right)$",
          "C. $M\\left(\\frac{1}{6}; -\\frac{5}{6}\\right)$",
          "D. $M\\left(\\frac{5}{6}; -\\frac{1}{6}\\right)$"
        ],
        "answer": "C",
        "solution": "<b>Cách giải chi tiết:</b><br>\n• <i>Cách 1 (Biến đổi tọa độ):</i> Gọi $M(x; y)$.<br>\n  + $\\vec{MA} = (-3 - x; 3 - y) \\implies 2\\vec{MA} = (-6 - 2x; 6 - 2y)$.<br>\n  + $\\vec{BC} = (2 - 1; -5 - 4) = (1; -9)$.<br>\n  + $\\vec{CM} = (x - 2; y + 5) \\implies 4\\vec{CM} = (4x - 8; 4y + 20)$.<br>\n  Từ $2\\vec{MA} - \\vec{BC} = 4\\vec{CM}$, ta có hệ:<br>\n  $\\begin{cases} (-6 - 2x) - 1 = 4x - 8 \\\\ (6 - 2y) - (-9) = 4y + 20 \\end{cases} \\iff \\begin{cases} 6x = 1 \\\\ 6y = -5 \\end{cases} \\iff \\begin{cases} x = \\frac{1}{6} \\\\ y = -\\frac{5}{6} \\end{cases}$.<br>\n• <i>Cách 2 (Chèn gốc $O$):</i> $2\\vec{MA} + 4\\vec{MC} = \\vec{BC} \\iff 6\\vec{OM} = 2\\vec{OA} + 4\\vec{OC} - \\vec{BC} = (1; -5) \\implies M\\left(\\frac{1}{6}; -\\frac{5}{6}\\right)$."
      },
      {
        "id": 35,
        "libraryId": "302579",
        "question": "Trên màn hình radar kiểm soát không lưu (hệ trục tọa độ $Oxy$, đơn vị: km), hai máy bay đang ở vị trí $A(-1; 2)$ và $B(5; -4)$. Trạm điều khiển yêu cầu một máy bay không người lái (drone) tiếp nhiên liệu bay đến vị trí điểm $M$ nằm trên đoạn thẳng $AB$ sao cho khoảng cách từ $M$ đến $A$ gấp đôi khoảng cách từ $M$ đến $B$ (tức là $MA = 2MB$). Tọa độ vị trí $M$ mà drone cần đến là:",
        "options": [
          "A. $(3; -2)$",
          "B. $(11; -10)$",
          "C. $(1; 0)$",
          "D. $(2; -1)$"
        ],
        "answer": "A",
        "solution": "Vì $M$ nằm trên đoạn thẳng $AB$ và $MA = 2MB$ nên $\\vec{AM} = \\frac{2}{3}\\vec{AB}$. Với $\\vec{AB} = (6; -6) \\implies \\vec{AM} = (4; -4) \\implies M = (-1+4; 2-4) = (3; -2)$."
      },
      {
        "id": 36,
        "libraryId": "866944",
        "question": "Cho hình bình hành $ABCD$. Gọi $I$ là trung điểm của $CD$, $G$ là trọng tâm tam giác $BCI$. Đặt $\\vec{a} = \\vec{AB}, \\vec{b} = \\vec{AD}$.\n<div class=\"my-3 p-3 bg-slate-50/90 rounded-xl border border-slate-200 text-center\">\n  <svg viewBox=\"0 0 320 160\" class=\"w-full max-w-[300px] mx-auto\">\n    <defs>\n      <marker id=\"arrow-geo-36\" viewBox=\"0 0 10 10\" refX=\"6\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n        <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#1e40af\"/>\n      </marker>\n    </defs>\n    <!-- Parallelogram ABCD outer border -->\n    <polygon points=\"40,130 210,130 260,40 90,40\" fill=\"none\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n    \n    <!-- Vector a on AB -->\n    <line x1=\"40\" y1=\"130\" x2=\"210\" y2=\"130\" stroke=\"#1e40af\" stroke-width=\"2\" marker-end=\"url(#arrow-geo-36)\"/>\n    <text x=\"125\" y=\"148\" font-size=\"12\" font-weight=\"bold\" fill=\"#1e40af\">a</text>\n\n    <!-- Vector b on AD -->\n    <line x1=\"40\" y1=\"130\" x2=\"90\" y2=\"40\" stroke=\"#1e40af\" stroke-width=\"2\" marker-end=\"url(#arrow-geo-36)\"/>\n    <text x=\"50\" y=\"80\" font-size=\"12\" font-weight=\"bold\" fill=\"#1e40af\">b</text>\n\n    <!-- Vertex Labels -->\n    <text x=\"25\" y=\"142\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">A</text>\n    <text x=\"215\" y=\"145\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">B</text>\n    <text x=\"265\" y=\"38\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">C</text>\n    <text x=\"80\" y=\"35\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">D</text>\n\n    <!-- Point I (midpoint of CD) -->\n    <circle cx=\"175\" cy=\"40\" r=\"3.5\" fill=\"#dc2626\"/>\n    <text x=\"172\" y=\"28\" font-size=\"13\" font-weight=\"bold\" fill=\"#dc2626\">I</text>\n\n    <!-- Triangle BCI lines -->\n    <line x1=\"210\" y1=\"130\" x2=\"175\" y2=\"40\" stroke=\"#2563eb\" stroke-width=\"2\"/>\n    <line x1=\"210\" y1=\"130\" x2=\"260\" y2=\"40\" stroke=\"#2563eb\" stroke-width=\"2\"/>\n    <line x1=\"175\" y1=\"40\" x2=\"260\" y2=\"40\" stroke=\"#2563eb\" stroke-width=\"2\"/>\n\n    <!-- Medians in BCI -->\n    <line x1=\"210\" y1=\"130\" x2=\"217.5\" y2=\"40\" stroke=\"#94a3b8\" stroke-dasharray=\"2,2\" stroke-width=\"1.2\"/>\n    <line x1=\"175\" y1=\"40\" x2=\"235\" y2=\"85\" stroke=\"#94a3b8\" stroke-dasharray=\"2,2\" stroke-width=\"1.2\"/>\n\n    <!-- Line AG to centroid G -->\n    <line x1=\"40\" y1=\"130\" x2=\"215\" y2=\"70\" stroke=\"#dc2626\" stroke-width=\"2\"/>\n    <circle cx=\"215\" cy=\"70\" r=\"4\" fill=\"#dc2626\"/>\n    <text x=\"223\" y=\"68\" font-size=\"13\" font-weight=\"bold\" fill=\"#dc2626\">G</text>\n  </svg>\n</div>\nHãy tìm đẳng thức đúng trong các đẳng thức sau?",
        "options": [
          "A. $\\vec{AG} = \\frac{5}{6}\\vec{a} + \\frac{2}{3}\\vec{b}$",
          "B. $\\vec{AG} = \\frac{5}{6}\\vec{a} + \\vec{b}$",
          "C. $\\vec{AG} = \\vec{a} + \\frac{5}{6}\\vec{b}$",
          "D. $\\vec{AG} = \\frac{4}{3}\\vec{a} + \\frac{2}{3}\\vec{b}$"
        ],
        "answer": "A",
        "solution": "<b>Phân tích chi tiết:</b><br>\n• <i>Bước 1 (Biểu diễn theo cơ sở $\\vec{a}, \\vec{b}$):</i><br>\n  + Do $ABCD$ là hình bình hành nên $\\vec{AC} = \\vec{AB} + \\vec{AD} = \\vec{a} + \\vec{b}$.<br>\n  + Điểm $I$ là trung điểm $CD \\implies \\vec{AI} = \\vec{AD} + \\vec{DI} = \\vec{AD} + \\frac{1}{2}\\vec{DC} = \\vec{b} + \\frac{1}{2}\\vec{a}$.<br>\n• <i>Bước 2 (Áp dụng tính chất trọng tâm tam giác $BCI$):</i><br>\n  Vì $G$ là trọng tâm $\\triangle BCI$ nên với điểm $A$ bất kỳ:<br>\n  $\\vec{AG} = \\frac{1}{3}(\\vec{AB} + \\vec{AC} + \\vec{AI})$.<br>\n• <i>Bước 3 (Rút gọn):</i><br>\n  $\\vec{AG} = \\frac{1}{3}\\left[\\vec{a} + (\\vec{a} + \\vec{b}) + \\left(\\frac{1}{2}\\vec{a} + \\vec{b}\\right)\\right] = \\frac{1}{3}\\left(\\frac{5}{2}\\vec{a} + 2\\vec{b}\\right) = \\frac{5}{6}\\vec{a} + \\frac{2}{3}\\vec{b}$."
      },
      {
        "id": 37,
        "libraryId": "579209",
        "question": "Cho tam giác $ABC$ có trọng tâm $G$. Gọi các điểm $D, E, F$ lần lượt là trung điểm của các cạnh $BC, CA$ và $AB$. Trong các khẳng định sau, khẳng định nào đúng?",
        "options": [
          "A. $\\vec{AG} = \\frac{1}{2}\\vec{AE} + \\frac{1}{2}\\vec{AF}$",
          "B. $\\vec{AG} = \\frac{1}{3}\\vec{AE} + \\frac{1}{3}\\vec{AF}$",
          "C. $\\vec{AG} = \\frac{3}{2}\\vec{AE} + \\frac{3}{2}\\vec{AF}$",
          "D. $\\vec{AG} = \\frac{2}{3}\\vec{AE} + \\frac{2}{3}\\vec{AF}$"
        ],
        "answer": "D",
        "solution": "$\\vec{AG} = \\frac{1}{3}(\\vec{AB} + \\vec{AC}) = \\frac{1}{3}(2\\vec{AF} + 2\\vec{AE}) = \\frac{2}{3}\\vec{AE} + \\frac{2}{3}\\vec{AF}$."
      },
      {
        "id": 38,
        "libraryId": "569811",
        "question": "Trong hệ trục tọa độ $Oxy$, cho bốn điểm $A(2; -3), B(0; 4), C(3; 0)$ và $D(3; 3)$. Gọi $M$ là điểm thuộc trục $Oy$ sao cho biểu thức $|\\vec{MA} + \\vec{MB} + \\vec{MC} + \\vec{MD}|$ đạt giá trị nhỏ nhất. Khi đó tọa độ của $M$ là:",
        "options": [
          "A. $M(0; -1)$",
          "B. $M(2; 1)$",
          "C. $M(2; 0)$",
          "D. $M(0; 1)$"
        ],
        "answer": "D",
        "solution": "<b>Phương pháp trọng tâm hệ 4 điểm:</b><br>\n• <i>Bước 1 (Xác định trọng tâm $K$ của 4 điểm):</i><br>\n  Gọi $K(x_K; y_K)$ là trọng tâm hệ bốn điểm $A(2; -3), B(0; 4), C(3; 0), D(3; 3)$, thỏa mãn $\\vec{KA} + \\vec{KB} + \\vec{KC} + \\vec{KD} = \\vec{0}$.<br>\n  Tọa độ điểm $K$:<br>\n  $x_K = \\frac{x_A + x_B + x_C + x_D}{4} = \\frac{2 + 0 + 3 + 3}{4} = 2$<br>\n  $y_K = \\frac{y_A + y_B + y_C + y_D}{4} = \\frac{-3 + 4 + 0 + 3}{4} = 1 \\implies K(2; 1)$.<br>\n• <i>Bước 2 (Rút gọn biểu thức vectơ):</i><br>\n  $\\vec{MA} + \\vec{MB} + \\vec{MC} + \\vec{MD} = 4\\vec{MK} + (\\vec{KA} + \\vec{KB} + \\vec{KC} + \\vec{KD}) = 4\\vec{MK}$.<br>\n  Suy ra: $|\\vec{MA} + \\vec{MB} + \\vec{MC} + \\vec{MD}| = |4\\vec{MK}| = 4 MK$.<br>\n• <i>Bước 3 (Tìm điểm $M \\in Oy$):</i><br>\n  + Biểu thức nhỏ nhất khi và chỉ khi độ dài đoạn thẳng $MK$ ngắn nhất.<br>\n  + Điểm $M$ nằm trên trục $Oy$ gần $K(2; 1)$ nhất chính là hình chiếu vuông góc của $K$ lên trục tung $Oy$.<br>\n  + Do đó giữ nguyên tung độ $y = 1$ và đặt hoành độ $x = 0 \\implies M(0; 1)$."
      },
      {
        "id": 39,
        "libraryId": "141378",
        "question": "Trong hệ trục tọa độ $Oxy$, cho ba điểm $A(0; -2), B(-2; -4), C(1; 3)$. Tìm điểm $M$ sao cho $MA^2 + MB^2 + 2 MC^2$ đạt giá trị nhỏ nhất.",
        "options": [
          "A. $M(0; 0)$",
          "B. $M\\left(-\\frac{1}{2}; -\\frac{1}{2}\\right)$",
          "C. $M(2; 2)$",
          "D. $M(-2; -2)$"
        ],
        "answer": "A",
        "solution": "<b>Cách 1: Phương pháp đại số tọa độ (Trực quan, dễ hiểu nhất cho học sinh lớp 10)</b><br>\n• Gọi tọa độ điểm cần tìm là $M(x; y)$.<br>\n• Áp dụng công thức tính bình phương khoảng cách giữa hai điểm trong hệ tọa độ $Oxy$:<br>\n  + $MA^2 = (x - 0)^2 + (y + 2)^2 = x^2 + y^2 + 4y + 4$<br>\n  + $MB^2 = (x + 2)^2 + (y + 4)^2 = x^2 + 4x + 4 + y^2 + 8y + 16 = x^2 + y^2 + 4x + 8y + 20$<br>\n  + $2MC^2 = 2\\left[(x - 1)^2 + (y - 3)^2\\right] = 2(x^2 - 2x + 1 + y^2 - 6y + 9) = 2x^2 + 2y^2 - 4x - 12y + 20$<br>\n• Cộng tổng ba biểu thức lại:<br>\n  $P = MA^2 + MB^2 + 2MC^2$<br>\n  $= (x^2 + x^2 + 2x^2) + (y^2 + y^2 + 2y^2) + (4x - 4x) + (4y + 8y - 12y) + (4 + 20 + 20)$<br>\n  $= 4x^2 + 4y^2 + 44$<br>\n• <i>Đánh giá:</i> Do $4x^2 \\ge 0$ và $4y^2 \\ge 0$ với mọi $x, y \\in \\mathbb{R}$, nên ta luôn có:<br>\n  $P = 4x^2 + 4y^2 + 44 \\ge 44$.<br>\n• Dấu \"=\" xảy ra khi và chỉ khi: $\\begin{cases} 4x^2 = 0 \\\\ 4y^2 = 0 \\end{cases} \\iff \\begin{cases} x = 0 \\\\ y = 0 \\end{cases} \\implies M(0; 0)$.<br>\n• Vậy biểu thức đạt giá trị nhỏ nhất bằng 44 khi $M$ trùng gốc tọa độ $O(0; 0)$.<br>\n<hr class=\"my-2 border-slate-200\">\n<b>Cách 2: Phương pháp tâm tỉ cự (Hình học vectơ nâng cao)</b><br>\n• <i>Bước 1 (Xác định điểm cố định $I$):</i> Tìm điểm $I(x_I; y_I)$ thỏa mãn $\\vec{IA} + \\vec{IB} + 2\\vec{IC} = \\vec{0}$.<br>\n  Tọa độ của $I$: $x_I = \\frac{x_A + x_B + 2x_C}{1 + 1 + 2} = \\frac{0 + (-2) + 2(1)}{4} = 0$, $y_I = \\frac{y_A + y_B + 2y_C}{1 + 1 + 2} = \\frac{-2 + (-4) + 2(3)}{4} = 0 \\implies I(0; 0)$.<br>\n• <i>Bước 2 (Chèn điểm $I$):</i> $\\vec{MA} = \\vec{MI} + \\vec{IA} \\implies MA^2 = MI^2 + IA^2 + 2\\vec{MI}\\cdot\\vec{IA}$.<br>\n  Tương tự với $MB^2$ và $2MC^2$. Khi cộng lại:<br>\n  $MA^2 + MB^2 + 2MC^2 = (1 + 1 + 2)MI^2 + (IA^2 + IB^2 + 2IC^2) + 2\\vec{MI}\\cdot(\\vec{IA} + \\vec{IB} + 2\\vec{IC})$<br>\n  $= 4MI^2 + (IA^2 + IB^2 + 2IC^2)$.<br>\n• <i>Bước 3:</i> Do $A, B, C, I$ cố định nên $(IA^2 + IB^2 + 2IC^2)$ là hằng số. Biểu thức nhỏ nhất $\\iff MI = 0 \\iff M \\equiv I(0; 0)$."
      },
      {
        "id": 40,
        "libraryId": "860788",
        "question": "Trong hệ tọa độ $Oxy$, cho điểm $A(1; 3)$ và $B(4; 7)$. Tìm điểm $M$ trên trục $Oy$ sao cho $MA + MB$ là nhỏ nhất.",
        "options": [
          "A. $M\\left(0; \\frac{19}{5}\\right)$",
          "B. $M\\left(0; \\frac{1}{5}\\right)$",
          "C. $M\\left(0; \\frac{3}{5}\\right)$",
          "D. $M\\left(0; \\frac{11}{5}\\right)$"
        ],
        "answer": "A",
        "solution": "<b>Phân tích hình học & Bất đẳng thức tam giác:</b><br>\n• <i>Vị trí tương đối:</i> $A(1; 3)$ và $B(4; 7)$ đều có hoành độ dương ($x_A = 1 > 0, x_B = 4 > 0$), do đó hai điểm $A, B$ nằm <b>cùng một phía</b> so với trục tung $Oy$.<br>\n• <i>Phương pháp điểm đối xứng:</i><br>\n  + Lấy điểm $A'$ đối xứng với $A(1; 3)$ qua trục tung $Oy \\implies A'(-1; 3)$ (đổi dấu hoành độ, giữ nguyên tung độ).<br>\n  + Khi đó trục $Oy$ là đường trung trực của đoạn $AA'$. Với mọi điểm $M \\in Oy$, ta luôn có $MA = MA'$.<br>\n  + Khi đó tổng khoảng cách: $MA + MB = MA' + MB$.<br>\n  + Áp dụng bất đẳng thức tam giác cho 3 điểm $M, A', B$: Ta luôn có $MA' + MB \\ge A'B$ (với độ dài $A'B$ cố định).<br>\n  + Dấu đẳng thức xảy ra khi $M$ là giao điểm của đường thẳng $A'B$ với trục tung $Oy$.<br>\n• <i>Lập phương trình đường thẳng $A'B$ và tìm tọa độ $M$:</i><br>\n  + Ta có: $A'(-1; 3)$ và $B(4; 7) \\implies \\vec{A'B} = (4 - (-1); 7 - 3) = (5; 4)$.<br>\n  + Vectơ pháp tuyến của đường thẳng $A'B$ là $\\vec{n} = (4; -5)$.<br>\n  + Phương trình tổng quát đường thẳng $A'B$: $4(x - 4) - 5(y - 7) = 0 \\iff 4x - 5y + 19 = 0$.<br>\n  + Điểm $M$ thuộc trục tung $Oy \\implies x_M = 0$. Thay $x = 0$ vào phương trình $A'B$:<br>\n    $4(0) - 5y + 19 = 0 \\iff -5y = -19 \\iff y = \\frac{19}{5}$.<br>\n• Vậy điểm cần tìm là $M\\left(0; \\frac{19}{5}\\right)$."
      }
    ],
    "part2": [],
    "part3": []
  }
];
