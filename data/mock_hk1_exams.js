// Đề thi thử cuối học kì I (chỉ quản trị viên thấy; học sinh chỉ nhận đề trong phòng thi).
// Nguồn: 3 file PDF đề thi thử của quản trị viên (Vật lí mã 101, Hóa học mã 301, Sinh học mã 201).
// Đáp án và lời giải do Claude giải, chưa có đáp án gốc kèm đề.
// Mã trên web: 2011 (Vật lí), 5002 (Hóa học), 6002 (Sinh học). Sinh bởi perf/mkthi.js.
(function () {
  'use strict';
  var EX = {
 "physics": [
  {
   "code": "2011",
   "title": "ĐỀ THI THỬ CUỐI HỌC KÌ I – VẬT LÍ 10 (MÃ ĐỀ 2011)",
   "subject": "Vật lí 10",
   "grade": "10",
   "setName": "Đề thi thử cuối học kì I",
   "number": 11,
   "timeMinutes": 45,
   "adminOnly": true,
   "mockHk1": true,
   "scoring": {
    "p1": 0.25,
    "p2": "bgd",
    "p2PerQ": 1,
    "p3": 0.25,
    "p4": 0.5
   },
   "part1": [
    {
     "id": 1,
     "question": "<div class=\"md-p\">Một máy bay bay thẳng 300 km về hướng Nam rồi bay tiếp 400 km về hướng Tây, tổng thời gian bay là 2 giờ. Tốc độ trung bình và độ lớn vận tốc trung bình của máy bay trên cả hành trình lần lượt là</div>",
     "options": [
      "A. 700 km/h và 500 km/h.",
      "B. 350 km/h và 250 km/h.",
      "C. 250 km/h và 350 km/h.",
      "D. 350 km/h và 350 km/h."
     ],
     "answer": "B",
     "solution": "<div class=\"md-p\">Quãng đường s = 300 + 400 = 700 km ⇒ tốc độ trung bình 700 : 2 = 350 km/h. Độ dịch chuyển d = √(300² + 400²) = 500 km ⇒ vận tốc trung bình 500 : 2 = 250 km/h.</div><div class=\"md-p\">Chọn <b>B</b>.</div>"
    },
    {
     "id": 2,
     "question": "<div class=\"md-p\">Một ô tô đi nửa quãng đường đầu với tốc độ trung bình 40 km/h và nửa quãng đường sau với tốc độ trung bình 60 km/h. Tốc độ trung bình của ô tô trên cả quãng đường là</div>",
     "options": [
      "A. 52 km/h.",
      "B. 45 km/h.",
      "C. 50 km/h.",
      "D. 48 km/h."
     ],
     "answer": "D",
     "solution": "<div class=\"md-p\">v = 2v₁v₂ : (v₁ + v₂) = 2·40·60 : 100 = 48 km/h.</div><div class=\"md-p\">Chọn <b>D</b>.</div>"
    },
    {
     "id": 3,
     "question": "<div class=\"md-p\">Một thuyền máy đi xuôi dòng từ bến A đến bến B cách nhau 6 km hết 20 phút, rồi đi ngược dòng từ B về A hết 30 phút. Coi tốc độ của thuyền so với nước và của nước so với bờ không đổi. Tốc độ của dòng nước so với bờ là</div>",
     "options": [
      "A. 18 km/h.",
      "B. 3 km/h.",
      "C. 6 km/h.",
      "D. 15 km/h."
     ],
     "answer": "B",
     "solution": "<div class=\"md-p\">Xuôi: 6 : (1/3) = 18 km/h; ngược: 6 : 0,5 = 12 km/h. Tốc độ nước = (18 − 12) : 2 = 3 km/h.</div><div class=\"md-p\">Chọn <b>B</b>.</div>"
    },
    {
     "id": 4,
     "question": "<div class=\"md-p\">Đồ thị độ dịch chuyển – thời gian của một vật chuyển động thẳng như hình bên. Vật có vận tốc lớn nhất trong khoảng thời gian</div><div class=\"md-p\"><figure class=\"q-figure\"><img src=\"images/hk1/thi-thu/vl-c4.png\" alt=\"Đồ thị độ dịch chuyển – thời gian, các điểm (2 s; 4 m), (5 s; 10 m), (6 s; 16 m)\"></figure></div>",
     "options": [
      "A. từ 5 s đến 6 s.",
      "B. từ 0 đến 2 s.",
      "C. từ 0 đến 5 s.",
      "D. từ 2 s đến 5 s."
     ],
     "answer": "A",
     "solution": "<div class=\"md-p\">Độ dốc lớn nhất: 0–2 s: 4 : 2 = 2 m/s; 2–5 s: 6 : 3 = 2 m/s; 5–6 s: 6 : 1 = 6 m/s.</div><div class=\"md-p\">Chọn <b>A</b>.</div>"
    },
    {
     "id": 5,
     "question": "<div class=\"md-p\">Đồ thị vận tốc – thời gian của một vật chuyển động thẳng như hình bên. Quãng đường vật đi được trong 8 s đầu là</div><div class=\"md-p\"><figure class=\"q-figure\"><img src=\"images/hk1/thi-thu/vl-c5.png\" alt=\"Đồ thị vận tốc – thời gian giảm từ 10 m/s ở t = 0 xuống −6 m/s ở t = 8 s\"></figure></div>",
     "options": [
      "A. 9 m.",
      "B. 16 m.",
      "C. 34 m.",
      "D. 25 m."
     ],
     "answer": "C",
     "solution": "<div class=\"md-p\">Từ 0 đến 5 s: diện tích tam giác ½·5·10 = 25 m. Từ 5 s đến 8 s vật đi ngược chiều: ½·3·6 = 9 m. Quãng đường = 25 + 9 = 34 m.</div><div class=\"md-p\">Chọn <b>C</b>.</div>"
    },
    {
     "id": 6,
     "question": "<div class=\"md-p\">Một ô tô hãm phanh, chuyển động thẳng chậm dần đều. Trong giây đầu tiên kể từ lúc hãm, xe đi được 19 m; trong giây cuối cùng trước khi dừng, xe đi được 1 m. Quãng đường xe đi được từ lúc hãm phanh đến khi dừng là</div>",
     "options": [
      "A. 200 m.",
      "B. 20 m.",
      "C. 100 m.",
      "D. 50 m."
     ],
     "answer": "C",
     "solution": "<div class=\"md-p\">Giây cuối (xét ngược thời gian): 1 = ½a·1² ⇒ a = 2 m/s². Giây đầu: 19 = v₀·1 − ½·2·1² ⇒ v₀ = 20 m/s. s = v₀² : (2a) = 400 : 4 = 100 m.</div><div class=\"md-p\">Chọn <b>C</b>.</div>"
    },
    {
     "id": 7,
     "question": "<div class=\"md-p\">Một xe đạp xuống dốc, chuyển động thẳng nhanh dần đều. Tốc độ của xe khi qua điểm A là 2 m/s, khi qua điểm B là 6 m/s. Tốc độ của xe khi qua trung điểm của đoạn AB xấp xỉ bằng</div>",
     "options": [
      "A. 4 m/s.",
      "B. 3,46 m/s.",
      "C. 5 m/s.",
      "D. 4,47 m/s."
     ],
     "answer": "D",
     "solution": "<div class=\"md-p\">v<sub>M</sub>² = (v<sub>A</sub>² + v<sub>B</sub>²) : 2 = (4 + 36) : 2 = 20 ⇒ v<sub>M</sub> ≈ 4,47 m/s.</div><div class=\"md-p\">Chọn <b>D</b>.</div>"
    },
    {
     "id": 8,
     "question": "<div class=\"md-p\">Một vật rơi tự do. Trong giây cuối cùng trước khi chạm đất, vật rơi được 35 m. Lấy g = 10 m/s². Độ cao nơi thả vật là</div>",
     "options": [
      "A. 125 m.",
      "B. 45 m.",
      "C. 35 m.",
      "D. 80 m."
     ],
     "answer": "D",
     "solution": "<div class=\"md-p\">Quãng đường giây cuối: 5t² − 5(t − 1)² = 10t − 5 = 35 ⇒ t = 4 s ⇒ h = 5·16 = 80 m.</div><div class=\"md-p\">Chọn <b>D</b>.</div>"
    },
    {
     "id": 9,
     "question": "<div class=\"md-p\">Một vật rơi tự do không vận tốc đầu. Quãng đường vật rơi được trong giây thứ 5 gấp bao nhiêu lần quãng đường vật rơi được trong giây thứ 2?</div>",
     "options": [
      "A. 2,5 lần.",
      "B. 9 lần.",
      "C. 3 lần.",
      "D. 5 lần."
     ],
     "answer": "C",
     "solution": "<div class=\"md-p\">Quãng đường trong giây thứ n tỉ lệ với (2n − 1): giây thứ 5 ứng với 9, giây thứ 2 ứng với 3 ⇒ gấp 3 lần.</div><div class=\"md-p\">Chọn <b>C</b>.</div>"
    },
    {
     "id": 10,
     "question": "<div class=\"md-p\">Hai vật được ném xiên từ mặt đất với cùng tốc độ ban đầu, vật (1) với góc ném 30°, vật (2) với góc ném 60° so với phương ngang. Bỏ qua sức cản không khí. Khẳng định nào sau đây đúng?</div>",
     "options": [
      "A. Hai vật có tầm xa bằng nhau, vật (2) lên cao hơn.",
      "B. Hai vật lên cao như nhau và bay xa như nhau.",
      "C. Vật (1) bay xa hơn vật (2).",
      "D. Vật (2) bay xa hơn và lên cao hơn vật (1)."
     ],
     "answer": "A",
     "solution": "<div class=\"md-p\">Tầm xa L = v₀²·sin2α : g, sin60° = sin120° nên L bằng nhau. Độ cao H = v₀²·sin²α : (2g) lớn hơn khi α = 60°.</div><div class=\"md-p\">Chọn <b>A</b>.</div>"
    },
    {
     "id": 11,
     "question": "<div class=\"md-p\">Một viên đạn đang bay với tốc độ 400 m/s thì xuyên qua một tấm gỗ dày 5 cm. Khi ra khỏi tấm gỗ, tốc độ của viên đạn còn 100 m/s. Coi chuyển động của đạn trong gỗ là chậm dần đều. Gia tốc của viên đạn trong tấm gỗ là</div>",
     "options": [
      "A. −3000 m/s².",
      "B. −3·10⁶ m/s².",
      "C. −1,5·10⁶ m/s².",
      "D. −1,5·10⁴ m/s²."
     ],
     "answer": "C",
     "solution": "<div class=\"md-p\">a = (v² − v₀²) : (2s) = (100² − 400²) : (2·0,05) = −150 000 : 0,1 = −1,5·10⁶ m/s².</div><div class=\"md-p\">Chọn <b>C</b>.</div>"
    },
    {
     "id": 12,
     "question": "<div class=\"md-p\">Tác dụng một lực F lần lượt vào vật khối lượng m₁ thì vật có gia tốc 2 m/s², vào vật khối lượng m₂ thì vật có gia tốc 3 m/s². Nếu tác dụng lực F đó vào vật có khối lượng m₁ + m₂ thì gia tốc của vật là</div>",
     "options": [
      "A. 1,2 m/s².",
      "B. 2,5 m/s².",
      "C. 6 m/s².",
      "D. 5 m/s²."
     ],
     "answer": "A",
     "solution": "<div class=\"md-p\">m₁ = F/2, m₂ = F/3 ⇒ m₁ + m₂ = 5F/6 ⇒ a = F : (5F/6) = 1,2 m/s².</div><div class=\"md-p\">Chọn <b>A</b>.</div>"
    },
    {
     "id": 13,
     "question": "<div class=\"md-p\">Một quả bóng khối lượng 0,4 kg bay theo phương ngang với tốc độ 15 m/s đến đập vuông góc vào tường rồi bật ngược trở lại với tốc độ 10 m/s. Thời gian bóng tiếp xúc với tường là 0,05 s. Độ lớn lực trung bình do tường tác dụng lên bóng là</div>",
     "options": [
      "A. 120 N.",
      "B. 100 N.",
      "C. 40 N.",
      "D. 200 N."
     ],
     "answer": "D",
     "solution": "<div class=\"md-p\">Δp = m(v₂ + v₁) = 0,4·(10 + 15) = 10 kg·m/s ⇒ F = Δp : Δt = 10 : 0,05 = 200 N.</div><div class=\"md-p\">Chọn <b>D</b>.</div>"
    },
    {
     "id": 14,
     "question": "<div class=\"md-p\">Một người đứng yên trên mặt đất. Theo định luật III Newton, phản lực của trọng lực mà Trái Đất tác dụng lên người là</div>",
     "options": [
      "A. lực người ép lên mặt đất.",
      "B. lực ma sát giữa chân và mặt đất.",
      "C. lực mặt đất đỡ người.",
      "D. lực hút mà người tác dụng lên Trái Đất."
     ],
     "answer": "D",
     "solution": "<div class=\"md-p\">Trọng lực là lực hút của Trái Đất lên người; phản lực của nó là lực hút của người lên Trái Đất (cùng bản chất hấp dẫn, đặt vào Trái Đất).</div><div class=\"md-p\">Chọn <b>D</b>.</div>"
    },
    {
     "id": 15,
     "question": "<div class=\"md-p\">Một đèn tín hiệu giao thông khối lượng 12 kg được treo ở chính giữa một sợi cáp căng giữa hai cột. Mỗi nửa sợi cáp hợp với phương ngang một góc 10° (hình bên). Lấy g = 10 m/s². Lực căng của mỗi nửa sợi cáp xấp xỉ bằng</div><div class=\"md-p\"><figure class=\"q-figure\"><img src=\"images/hk1/thi-thu/vl-c15.png\" alt=\"Đèn 12 kg treo giữa sợi cáp, mỗi nửa cáp nghiêng 10° so với phương ngang\"></figure></div>",
     "options": [
      "A. 691 N.",
      "B. 345,5 N.",
      "C. 60 N.",
      "D. 120 N."
     ],
     "answer": "B",
     "solution": "<div class=\"md-p\">2T·sin10° = mg = 120 N ⇒ T = 60 : sin10° ≈ 60 : 0,1736 ≈ 345,5 N.</div><div class=\"md-p\">Chọn <b>B</b>.</div>"
    },
    {
     "id": 16,
     "question": "<div class=\"md-p\">Một quả cầu khối lượng 4 kg treo vào đầu một sợi dây nhẹ. Tác dụng vào quả cầu một lực F nằm ngang thì quả cầu cân bằng khi dây treo lệch khỏi phương thẳng đứng một góc 30° (hình bên). Lấy g = 10 m/s². Lực căng của dây xấp xỉ bằng</div><div class=\"md-p\"><figure class=\"q-figure\"><img src=\"images/hk1/thi-thu/vl-c16.png\" alt=\"Quả cầu 4 kg treo dây lệch 30° so với phương thẳng đứng, chịu lực F nằm ngang\"></figure></div>",
     "options": [
      "A. 40 N.",
      "B. 46,2 N.",
      "C. 80 N.",
      "D. 23,1 N."
     ],
     "answer": "B",
     "solution": "<div class=\"md-p\">T·cos30° = mg = 40 N ⇒ T = 40 : 0,866 ≈ 46,2 N.</div><div class=\"md-p\">Chọn <b>B</b>.</div>"
    }
   ],
   "part2": [
    {
     "id": 1,
     "question": "<div class=\"md-p\">Minh và Tuấn thi chạy 100 m trên đường chạy thẳng. Do phản xạ chậm, Tuấn xuất phát sau Minh. Đồ thị độ dịch chuyển – thời gian của hai bạn như hình bên (coi cả hai chạy đều ngay từ khi xuất phát).</div><div class=\"md-p\"><figure class=\"q-figure\"><img src=\"images/hk1/thi-thu/vl-ds1.png\" alt=\"Đồ thị d–t của Minh (từ gốc tới 100 m lúc 12,5 s) và Tuấn (xuất phát lúc 1 s), cắt nhau tại 9 s, 72 m\"></figure></div>",
     "statements": [
      {
       "id": "a",
       "text": "Minh chạy với vận tốc 8 m/s.",
       "answer": true,
       "solution": "Minh đi 100 m hết 12,5 s ⇒ v = 8 m/s."
      },
      {
       "id": "b",
       "text": "Tuấn xuất phát muộn hơn Minh 1 s.",
       "answer": true,
       "solution": "Đường của Tuấn bắt đầu tại t = 1 s."
      },
      {
       "id": "c",
       "text": "Tuấn đuổi kịp Minh tại vị trí cách vạch xuất phát 72 m.",
       "answer": true,
       "solution": "Hai đường cắt nhau tại t = 9 s, d = 8·9 = 72 m."
      },
      {
       "id": "d",
       "text": "Minh về đích trước Tuấn.",
       "answer": false,
       "solution": "Tuấn chạy 72 m trong 8 s ⇒ 9 m/s, về đích lúc 1 + 100/9 ≈ 12,1 s, sớm hơn Minh (12,5 s)."
      }
     ],
     "solution": "<div class=\"md-p\">Đáp án: a Đúng, b Đúng, c Đúng, d Sai.</div>"
    },
    {
     "id": 2,
     "question": "<div class=\"md-p\">Một vật khối lượng 2 kg treo vào một lực kế gắn trên trần thang máy. Thang máy chuyển động đi lên từ trạng thái nghỉ, đồ thị vận tốc – thời gian của thang máy như hình bên. Lấy g = 10 m/s².</div><div class=\"md-p\"><figure class=\"q-figure\"><img src=\"images/hk1/thi-thu/vl-ds2.png\" alt=\"Đồ thị v–t của thang máy: tăng tới 4 m/s trong 2 s, giữ đến 8 s, giảm về 0 lúc 10 s\"></figure></div>",
     "statements": [
      {
       "id": "a",
       "text": "Trong 2 s đầu, lực kế chỉ 24 N.",
       "answer": true,
       "solution": "a = 4 : 2 = 2 m/s² hướng lên ⇒ F = m(g + a) = 2·12 = 24 N."
      },
      {
       "id": "b",
       "text": "Từ t = 2 s đến t = 8 s, lực kế chỉ 20 N.",
       "answer": true,
       "solution": "Chuyển động đều ⇒ F = mg = 20 N."
      },
      {
       "id": "c",
       "text": "Từ t = 8 s đến t = 10 s, lực kế chỉ 24 N.",
       "answer": false,
       "solution": "a = −2 m/s² ⇒ F = m(g − 2) = 16 N."
      },
      {
       "id": "d",
       "text": "Thang máy đã đi lên được tổng cộng 32 m.",
       "answer": true,
       "solution": "Diện tích hình thang: ½·2·4 + 6·4 + ½·2·4 = 32 m."
      }
     ],
     "solution": "<div class=\"md-p\">Đáp án: a Đúng, b Đúng, c Sai, d Đúng.</div>"
    },
    {
     "id": 3,
     "question": "<div class=\"md-p\">Một chiếc đèn khối lượng 5 kg được treo vào trần nhà bằng hai sợi dây OA và OB. Dây OA hợp với phương ngang góc 37°, dây OB hợp với phương ngang góc 53° (hình bên). Lấy g = 10 m/s²; sin37° = cos53° = 0,6; cos37° = sin53° = 0,8.</div><div class=\"md-p\"><figure class=\"q-figure\"><img src=\"images/hk1/thi-thu/vl-ds3.png\" alt=\"Đèn 5 kg treo tại O bằng dây OA (37°) và OB (53°)\"></figure></div>",
     "statements": [
      {
       "id": "a",
       "text": "Trọng lượng của đèn là 50 N.",
       "answer": true,
       "solution": "P = mg = 50 N."
      },
      {
       "id": "b",
       "text": "Hai sợi dây OA và OB vuông góc với nhau.",
       "answer": true,
       "solution": "Góc AOB = 180° − 37° − 53° = 90°."
      },
      {
       "id": "c",
       "text": "Lực căng của dây OA là 40 N.",
       "answer": false,
       "solution": "T<sub>A</sub>·cos37° = T<sub>B</sub>·cos53° và T<sub>A</sub>·sin37° + T<sub>B</sub>·sin53° = 50 ⇒ T<sub>A</sub> = 30 N, T<sub>B</sub> = 40 N."
      },
      {
       "id": "d",
       "text": "Hợp lực của hai lực căng dây có độ lớn 50 N và hướng thẳng đứng lên trên.",
       "answer": true,
       "solution": "Hợp lực cân bằng với trọng lực."
      }
     ],
     "solution": "<div class=\"md-p\">Đáp án: a Đúng, b Đúng, c Sai, d Đúng.</div>"
    },
    {
     "id": 4,
     "question": "<div class=\"md-p\">Một quả cầu nhỏ khối lượng 0,2 kg được treo bằng sợi dây nhẹ vào trần một toa xe. Khi toa xe chuyển động thẳng nhanh dần đều trên đường nằm ngang, dây treo lệch khỏi phương thẳng đứng một góc 15° và quả cầu đứng yên so với toa (hình bên). Lấy g = 10 m/s².</div><div class=\"md-p\"><figure class=\"q-figure\"><img src=\"images/hk1/thi-thu/vl-ds4.png\" alt=\"Toa xe tăng tốc, quả cầu treo lệch 15° về phía sau\"></figure></div>",
     "statements": [
      {
       "id": "a",
       "text": "Khi toa xe chuyển động thẳng đều, dây treo có phương thẳng đứng.",
       "answer": true,
       "solution": "a = 0 ⇒ T cân bằng với P, dây thẳng đứng."
      },
      {
       "id": "b",
       "text": "Khi toa xe tăng tốc, dây treo lệch về phía sau (ngược với chiều chuyển động).",
       "answer": true,
       "solution": "Thành phần ngang của lực căng phải hướng theo gia tốc ⇒ quả cầu lệch về phía sau."
      },
      {
       "id": "c",
       "text": "Gia tốc của toa xe xấp xỉ 2,68 m/s².",
       "answer": true,
       "solution": "a = g·tan15° ≈ 10·0,268 = 2,68 m/s²."
      },
      {
       "id": "d",
       "text": "Lực căng của dây treo nhỏ hơn trọng lượng của quả cầu.",
       "answer": false,
       "solution": "T = mg : cos15° > mg."
      }
     ],
     "solution": "<div class=\"md-p\">Đáp án: a Đúng, b Đúng, c Đúng, d Sai.</div>"
    }
   ],
   "part3": [
    {
     "id": 1,
     "question": "<div class=\"md-p\">Cùng một lúc tại cùng một vị trí, xe (1) bắt đầu chuyển động nhanh dần đều từ trạng thái nghỉ với gia tốc 1 m/s², còn xe (2) chạy qua với tốc độ không đổi 10 m/s, cùng chiều. Trước khi xe (1) đuổi kịp xe (2), khoảng cách lớn nhất giữa hai xe là bao nhiêu mét?</div>",
     "answer": "50",
     "accepted": [
      "50"
     ],
     "solution": "<div class=\"md-p\">Khoảng cách lớn nhất khi hai xe cùng tốc độ: t = 10 s. Δd = 10·10 − ½·1·10² = 50 m.</div>"
    },
    {
     "id": 2,
     "question": "<div class=\"md-p\">Một ô tô đang chạy thẳng với tốc độ 54 km/h thì người lái phát hiện một chướng ngại vật phía trước cách xe 40 m (hình bên). Thời gian phản xạ của người lái là 0,5 s (trong thời gian này xe vẫn chạy đều), sau đó xe hãm phanh chuyển động chậm dần đều với gia tốc có độ lớn 4 m/s². Hỏi xe dừng lại cách chướng ngại vật bao nhiêu mét? (Làm tròn kết quả đến hàng phần mười.)</div><div class=\"md-p\"><figure class=\"q-figure\"><img src=\"images/hk1/thi-thu/vl-tl2.png\" alt=\"Ô tô 54 km/h cách chướng ngại vật 40 m\"></figure></div>",
     "answer": "4,4",
     "accepted": [
      "4,4"
     ],
     "solution": "<div class=\"md-p\">v = 15 m/s. Phản xạ: 15·0,5 = 7,5 m. Hãm: 15² : (2·4) = 28,125 m. Còn cách 40 − 35,625 = 4,375 ≈ 4,4 m.</div>"
    },
    {
     "id": 3,
     "question": "<div class=\"md-p\">Một máy bay cần bay theo đúng hướng Bắc (so với mặt đất). Gió thổi từ Tây sang Đông với tốc độ 50 km/h. Tốc độ của máy bay so với không khí là 250 km/h. Tính tốc độ của máy bay so với mặt đất (đơn vị: km/h, làm tròn kết quả đến hàng đơn vị).</div>",
     "answer": "245",
     "accepted": [
      "245"
     ],
     "solution": "<div class=\"md-p\">Vận tốc so với đất vuông góc với vận tốc gió: v = √(250² − 50²) = √60 000 ≈ 244,9 ≈ 245 km/h. (Phiếu chỉ có 4 ô nên đề trên web làm tròn đến hàng đơn vị; đề giấy làm tròn hàng phần mười được 244,9.)</div>"
    },
    {
     "id": 4,
     "question": "<div class=\"md-p\">Hai vật m₁ = 3 kg và m₂ = 2 kg được nối với nhau bằng sợi dây nhẹ, không dãn vắt qua một ròng rọc cố định nhẹ (hình bên). Thả hệ từ trạng thái nghỉ, bỏ qua mọi ma sát, lấy g = 10 m/s². Tính lực căng của sợi dây (đơn vị: N).</div><div class=\"md-p\"><figure class=\"q-figure\"><img src=\"images/hk1/thi-thu/vl-tl4.png\" alt=\"Ròng rọc cố định, m₁ = 3 kg và m₂ = 2 kg treo hai bên\"></figure></div>",
     "answer": "24",
     "accepted": [
      "24"
     ],
     "solution": "<div class=\"md-p\">a = (m₁ − m₂)g : (m₁ + m₂) = 2 m/s². T = m₂(g + a) = 2·12 = 24 N.</div>"
    }
   ],
   "part4": [
    {
     "id": 1,
     "points": 0.5,
     "question": "<div class=\"md-p\">Trong một trận bóng chuyền, một vận động viên đập bóng theo phương ngang ở độ cao 3,2 m so với mặt sân, vận tốc bóng ngay sau khi đập là 20 m/s. Điểm đập bóng cách lưới 4 m (theo phương ngang); lưới cao 2,43 m; phần sân đối phương dài 9 m tính từ lưới (hình bên). Bỏ qua sức cản không khí và kích thước quả bóng, lấy g = 10 m/s².<br>a) Bóng có bay qua được lưới không? Vì sao?<br>b) Bóng rơi xuống trong hay ngoài sân đối phương? Tính tốc độ của bóng ngay trước khi chạm sân.</div><div class=\"md-p\"><figure class=\"q-figure\"><img src=\"images/hk1/thi-thu/vl-tl-tuluan1.png\" alt=\"Bóng đập ngang ở độ cao 3,2 m, cách lưới 4 m, lưới 2,43 m, sân đối phương 9 m\"></figure></div>",
     "solution": "<div class=\"md-p\"><b>a) (0,25 điểm)</b> Tới lưới: t₁ = 4 : 20 = 0,2 s; bóng rơi 5·0,2² = 0,2 m ⇒ độ cao 3,0 m > 2,43 m ⇒ bóng qua lưới.</div><div class=\"md-p\"><b>b) (0,25 điểm)</b> Thời gian rơi: 3,2 = 5t² ⇒ t = 0,8 s; tầm xa 20·0,8 = 16 m, tức cách lưới 12 m > 9 m ⇒ bóng rơi <b>ngoài sân</b>. v<sub>y</sub> = 8 m/s ⇒ v = √(20² + 8²) = √464 ≈ 21,5 m/s.</div>"
    },
    {
     "id": 2,
     "points": 0.5,
     "question": "<div class=\"md-p\">Vật m₁ = 2 kg đặt trên mặt bàn nằm ngang nhẵn, nối với một sợi dây nhẹ không dãn vắt qua ròng rọc cố định ở mép bàn, sau đó vòng qua một ròng rọc động (nhẹ) rồi buộc cố định đầu dây vào giá phía trên. Vật m₂ = 4 kg treo vào trục ròng rọc động (hình bên). Các đoạn dây không nằm trên bàn đều thẳng đứng. Thả hệ từ trạng thái nghỉ, bỏ qua mọi ma sát, lấy g = 10 m/s².<br>a) Chứng minh rằng độ lớn gia tốc của m₁ gấp đôi độ lớn gia tốc của m₂.<br>b) Tính gia tốc của mỗi vật và lực căng của sợi dây. Sau 0,6 s kể từ lúc thả, vật m₁ đã đi được quãng đường bao nhiêu?</div><div class=\"md-p\"><figure class=\"q-figure\"><img src=\"images/hk1/thi-thu/vl-tl-tuluan2.png\" alt=\"m₁ = 2 kg trên bàn, dây qua ròng rọc cố định và ròng rọc động treo m₂ = 4 kg\"></figure></div>",
     "solution": "<div class=\"md-p\"><b>a) (0,25 điểm)</b> Dây không dãn: khi m₁ đi được x thì hai nhánh dây đỡ ròng rọc động cùng dài thêm x/2 ⇒ m₂ đi xuống x/2 ⇒ a₁ = 2a₂.</div><div class=\"md-p\"><b>b) (0,25 điểm)</b> m₁: T = m₁a₁ = 4a₂. m₂: m₂g − 2T = m₂a₂ ⇒ 40 − 8a₂ = 4a₂ ⇒ a₂ = 10/3 ≈ 3,33 m/s², a₁ = 20/3 ≈ 6,67 m/s², T = 40/3 ≈ 13,3 N. Quãng đường của m₁: s = ½·(20/3)·0,6² = 1,2 m.</div>"
    }
   ]
  }
 ],
 "chemistry": [
  {
   "code": "5002",
   "title": "ĐỀ THI THỬ CUỐI HỌC KÌ I – HÓA HỌC 10 (MÃ ĐỀ 5002)",
   "subject": "Hóa học 10",
   "grade": "10",
   "setName": "Đề thi thử cuối học kì I",
   "number": 2,
   "timeMinutes": 45,
   "adminOnly": true,
   "mockHk1": true,
   "scoring": {
    "p1": 0.25,
    "p2": "bgd",
    "p2PerQ": 1,
    "p3": 0.25,
    "p4": 1
   },
   "part1": [
    {
     "id": 1,
     "question": "<div class=\"md-p\">Nguyên tử X có tổng số electron trên phân lớp s là 5. Vị trí của X trong bảng tuần hoàn là</div>",
     "options": [
      "A. ô 11, chu kì 3, nhóm IA.",
      "B. ô 5, chu kì 2, nhóm IIIA.",
      "C. ô 5, chu kì 2, nhóm IA.",
      "D. ô 11, chu kì 3, nhóm IIIA."
     ],
     "answer": "A",
     "solution": "<div class=\"md-p\">1s<sup>2</sup>2s<sup>2</sup>…3s<sup>1</sup> ⇒ 1s<sup>2</sup>2s<sup>2</sup>2p<sup>6</sup>3s<sup>1</sup>, Z = 11 (Na): ô 11, chu kì 3, nhóm IA.</div><div class=\"md-p\">Chọn <b>A</b>.</div>"
    },
    {
     "id": 2,
     "question": "<div class=\"md-p\">Nguyên tố nào sau đây có tính phi kim mạnh nhất?</div>",
     "options": [
      "A. Cl.",
      "B. F.",
      "C. K.",
      "D. Cs."
     ],
     "answer": "B",
     "solution": "<div class=\"md-p\">F có độ âm điện lớn nhất, tính phi kim mạnh nhất.</div><div class=\"md-p\">Chọn <b>B</b>.</div>"
    },
    {
     "id": 3,
     "question": "<div class=\"md-p\">Một nguyên tử của nguyên tố X có 18 electron và 20 neutron. Kí hiệu nguyên tử nào sau đây là của nguyên tố X?</div>",
     "options": [
      "A. <sup>38</sup><sub>20</sub>X.",
      "B. <sup>18</sup><sub>20</sub>X.",
      "C. <sup>38</sup><sub>18</sub>X.",
      "D. <sup>20</sup><sub>18</sub>X."
     ],
     "answer": "C",
     "solution": "<div class=\"md-p\">Z = 18, A = 18 + 20 = 38 ⇒ <sup>38</sup><sub>18</sub>X.</div><div class=\"md-p\">Chọn <b>C</b>.</div>"
    },
    {
     "id": 4,
     "question": "<div class=\"md-p\">Ở trạng thái cơ bản, nguyên tử sulfur (Z = 16) có bao nhiêu electron độc thân?</div>",
     "options": [
      "A. 4.",
      "B. 2.",
      "C. 6.",
      "D. 1."
     ],
     "answer": "B",
     "solution": "<div class=\"md-p\">S: [Ne]3s<sup>2</sup>3p<sup>4</sup>; phân lớp 3p có 1 ô ghép đôi và 2 ô độc thân ⇒ 2 electron độc thân.</div><div class=\"md-p\">Chọn <b>B</b>.</div>"
    },
    {
     "id": 5,
     "question": "<div class=\"md-p\">Nguyên tố Y có tổng số electron trên lớp 2 là 7. Vị trí của Y trong bảng tuần hoàn là</div>",
     "options": [
      "A. ô thứ 9, chu kì 2, nhóm VIIA.",
      "B. ô thứ 7, chu kì 3, nhóm VA.",
      "C. ô thứ 7, chu kì 2, nhóm VA.",
      "D. ô thứ 9, chu kì 3, nhóm VIIA."
     ],
     "answer": "A",
     "solution": "<div class=\"md-p\">1s<sup>2</sup>2s<sup>2</sup>2p<sup>5</sup>, Z = 9 (F): ô 9, chu kì 2, nhóm VIIA.</div><div class=\"md-p\">Chọn <b>A</b>.</div>"
    },
    {
     "id": 6,
     "question": "<div class=\"md-p\">Nguyên tố X có cấu hình electron là 1s<sup>2</sup>2s<sup>2</sup>2p<sup>3</sup>. Công thức oxide cao nhất và hợp chất khí với hydrogen của X là</div>",
     "options": [
      "A. XO<sub>2</sub>, XH<sub>4</sub>.",
      "B. X<sub>2</sub>O<sub>7</sub>, XH.",
      "C. X<sub>2</sub>O<sub>5</sub>, XH<sub>3</sub>.",
      "D. XO<sub>3</sub>, XH<sub>2</sub>."
     ],
     "answer": "C",
     "solution": "<div class=\"md-p\">X thuộc nhóm VA (N): oxide cao nhất X<sub>2</sub>O<sub>5</sub>, hợp chất khí với hydrogen XH<sub>3</sub>.</div><div class=\"md-p\">Chọn <b>C</b>.</div>"
    },
    {
     "id": 7,
     "question": "<div class=\"md-p\">Cho 3 nguyên tử: <sup>12</sup><sub>6</sub>X, <sup>14</sup><sub>7</sub>Y, <sup>14</sup><sub>6</sub>Z. Các nguyên tử nào là đồng vị của nhau?</div>",
     "options": [
      "A. X và Y.",
      "B. X, Y và Z.",
      "C. X và Z.",
      "D. Y và Z."
     ],
     "answer": "C",
     "solution": "<div class=\"md-p\">Đồng vị có cùng số proton: X và Z cùng Z = 6.</div><div class=\"md-p\">Chọn <b>C</b>.</div>"
    },
    {
     "id": 8,
     "question": "<div class=\"md-p\">Chất nào sau đây chứa liên kết ba?</div>",
     "options": [
      "A. N<sub>2</sub>.",
      "B. O<sub>2</sub>.",
      "C. H<sub>2</sub>.",
      "D. HCl."
     ],
     "answer": "A",
     "solution": "<div class=\"md-p\">N≡N có liên kết ba.</div><div class=\"md-p\">Chọn <b>A</b>.</div>"
    },
    {
     "id": 9,
     "question": "<div class=\"md-p\">Hợp chất nào sau đây tạo được liên kết hydrogen liên phân tử?</div>",
     "options": [
      "A. HI.",
      "B. CH<sub>3</sub>OH.",
      "C. PH<sub>3</sub>.",
      "D. H<sub>2</sub>S."
     ],
     "answer": "B",
     "solution": "<div class=\"md-p\">Cần H gắn trực tiếp với F, O hoặc N: chỉ CH<sub>3</sub>OH có nhóm O–H.</div><div class=\"md-p\">Chọn <b>B</b>.</div>"
    },
    {
     "id": 10,
     "question": "<div class=\"md-p\">Cho các nguyên tố K (Z = 19), N (Z = 7), Si (Z = 14), Mg (Z = 12). Dãy gồm các nguyên tố được sắp xếp theo chiều giảm dần bán kính nguyên tử từ trái sang phải là</div>",
     "options": [
      "A. K; Mg; Si; N.",
      "B. Mg; K; Si; N.",
      "C. N; Si; Mg; K.",
      "D. K; Mg; N; Si."
     ],
     "answer": "A",
     "solution": "<div class=\"md-p\">K (chu kì 4) lớn nhất; trong chu kì 3: Mg > Si; N (chu kì 2) nhỏ nhất.</div><div class=\"md-p\">Chọn <b>A</b>.</div>"
    },
    {
     "id": 11,
     "question": "<div class=\"md-p\">Cho các nguyên tố: <sub>13</sub>Al, <sub>11</sub>Na, <sub>4</sub>Be, <sub>12</sub>Mg. Trong các hydroxide sau, hydroxide nào mạnh nhất?</div>",
     "options": [
      "A. NaOH.",
      "B. Al(OH)<sub>3</sub>.",
      "C. Mg(OH)<sub>2</sub>.",
      "D. Be(OH)<sub>2</sub>."
     ],
     "answer": "A",
     "solution": "<div class=\"md-p\">Na có tính kim loại mạnh nhất ⇒ NaOH có tính base mạnh nhất.</div><div class=\"md-p\">Chọn <b>A</b>.</div>"
    },
    {
     "id": 12,
     "question": "<div class=\"md-p\">Các chất mà phân tử không phân cực là:</div>",
     "options": [
      "A. HBr, CO<sub>2</sub>, CH<sub>4</sub>.",
      "B. NH<sub>3</sub>, Br<sub>2</sub>, C<sub>2</sub>H<sub>4</sub>.",
      "C. Cl<sub>2</sub>, CO<sub>2</sub>, C<sub>2</sub>H<sub>2</sub>.",
      "D. HCl, C<sub>2</sub>H<sub>2</sub>, Br<sub>2</sub>."
     ],
     "answer": "C",
     "solution": "<div class=\"md-p\">Cl<sub>2</sub> (hai nguyên tử giống nhau), CO<sub>2</sub> và C<sub>2</sub>H<sub>2</sub> thẳng, đối xứng ⇒ không phân cực. HBr, NH<sub>3</sub>, HCl phân cực.</div><div class=\"md-p\">Chọn <b>C</b>.</div>"
    }
   ],
   "part2": [
    {
     "id": 1,
     "question": "<div class=\"md-p\">Cho cấu hình electron của nguyên tố X sau: 1s<sup>2</sup>2s<sup>2</sup>2p<sup>6</sup>3s<sup>2</sup>3p<sup>4</sup>.</div>",
     "statements": [
      {
       "id": "a",
       "text": "X có công thức oxide cao nhất và công thức hợp chất khí với hydrogen lần lượt là XO<sub>2</sub>; XH<sub>2</sub>.",
       "answer": false,
       "solution": "X là S (nhóm VIA): oxide cao nhất SO<sub>3</sub>, không phải SO<sub>2</sub>."
      },
      {
       "id": "b",
       "text": "X có 4 electron lớp ngoài cùng.",
       "answer": false,
       "solution": "Lớp ngoài cùng 3s<sup>2</sup>3p<sup>4</sup> có 6 electron."
      },
      {
       "id": "c",
       "text": "H<sub>2</sub>S có nhiệt độ sôi cao hơn H<sub>2</sub>O nhờ có liên kết hydrogen.",
       "answer": false,
       "solution": "H<sub>2</sub>O mới có liên kết hydrogen nên sôi cao hơn H<sub>2</sub>S."
      },
      {
       "id": "d",
       "text": "X thuộc chu kì 3.",
       "answer": true,
       "solution": "Có 3 lớp electron."
      }
     ],
     "solution": "<div class=\"md-p\">Đáp án: a Sai, b Sai, c Sai, d Đúng.</div>"
    },
    {
     "id": 2,
     "question": "<div class=\"md-p\">Silicon (Si, Z = 14) được dùng trong công nghệ sản xuất chip máy tính hiện đại. Aluminium (Al, Z = 13) được dùng để làm vỏ phủ vệ tinh nhân tạo hay khí cầu nhằm tăng nhiệt độ nhờ có tính hấp thụ bức xạ điện từ Mặt Trời khá tốt. Phosphorus (P, Z = 15) là một khoáng chất thiết yếu đối với sự phát triển của xương và răng.</div>",
     "statements": [
      {
       "id": "a",
       "text": "Al là kim loại, P là phi kim.",
       "answer": true,
       "solution": ""
      },
      {
       "id": "b",
       "text": "Si, Al và P đều thuộc chu kì 3 trong bảng tuần hoàn.",
       "answer": true,
       "solution": "Cả ba đều có 3 lớp electron."
      },
      {
       "id": "c",
       "text": "Si thuộc nhóm VA trong bảng tuần hoàn.",
       "answer": false,
       "solution": "Si: [Ne]3s<sup>2</sup>3p<sup>2</sup> ⇒ nhóm IVA."
      },
      {
       "id": "d",
       "text": "Tính phi kim tăng dần theo thứ tự: Al &lt; Si &lt; P.",
       "answer": true,
       "solution": "Trong một chu kì, Z tăng thì tính phi kim tăng."
      }
     ],
     "solution": "<div class=\"md-p\">Đáp án: a Đúng, b Đúng, c Sai, d Đúng.</div>"
    },
    {
     "id": 3,
     "question": "<div class=\"md-p\">Magnesium oxide (MgO) được dùng làm vật liệu chịu nhiệt lót lò nung. Xét sự hình thành MgO từ nguyên tử Mg (Z = 12) và nguyên tử O (Z = 8).</div>",
     "statements": [
      {
       "id": "a",
       "text": "Nguyên tử Mg nhường 2 electron để tạo thành ion Mg<sup>2+</sup>.",
       "answer": true,
       "solution": ""
      },
      {
       "id": "b",
       "text": "Nguyên tử O nhận 2 electron tạo thành ion O<sup>2−</sup> có cấu hình electron giống khí hiếm neon.",
       "answer": true,
       "solution": "O<sup>2−</sup>: 1s<sup>2</sup>2s<sup>2</sup>2p<sup>6</sup>."
      },
      {
       "id": "c",
       "text": "Liên kết giữa Mg và O trong MgO là liên kết cộng hóa trị phân cực.",
       "answer": false,
       "solution": "MgO là hợp chất ion (kim loại điển hình – phi kim điển hình)."
      },
      {
       "id": "d",
       "text": "Hai ion Mg<sup>2+</sup> và O<sup>2−</sup> có cùng số electron.",
       "answer": true,
       "solution": "Đều có 10 electron."
      }
     ],
     "solution": "<div class=\"md-p\">Đáp án: a Đúng, b Đúng, c Sai, d Đúng.</div>"
    },
    {
     "id": 4,
     "question": "<div class=\"md-p\">Ammonia (NH<sub>3</sub>) là hợp chất quan trọng trong ngành công nghiệp hóa chất, phần lớn được sử dụng làm nguyên liệu sản xuất phân bón. Cho biết:</div><div class=\"md-p\"><table class=\"md-table\"><tr><th>Nguyên tố</th><th>Số hiệu nguyên tử</th><th>Độ âm điện</th></tr><tr><td>Hydrogen (H)</td><td>1</td><td>2,20</td></tr><tr><td>Nitrogen (N)</td><td>7</td><td>3,04</td></tr></table></div>",
     "statements": [
      {
       "id": "a",
       "text": "Nguyên tử nitrogen có 7 electron.",
       "answer": true,
       "solution": ""
      },
      {
       "id": "b",
       "text": "Phân tử NH<sub>3</sub> có ba cặp electron dùng chung.",
       "answer": true,
       "solution": "Ba liên kết N–H."
      },
      {
       "id": "c",
       "text": "Trong bảng tuần hoàn, nguyên tố nitrogen ở chu kì 3.",
       "answer": false,
       "solution": "N: 1s<sup>2</sup>2s<sup>2</sup>2p<sup>3</sup> ⇒ chu kì 2."
      },
      {
       "id": "d",
       "text": "Liên kết trong phân tử NH<sub>3</sub> thuộc loại liên kết cộng hóa trị phân cực.",
       "answer": true,
       "solution": "Hiệu độ âm điện 3,04 − 2,20 = 0,84 (0,4 ≤ Δχ &lt; 1,7)."
      }
     ],
     "solution": "<div class=\"md-p\">Đáp án: a Đúng, b Đúng, c Sai, d Đúng.</div>"
    }
   ],
   "part3": [
    {
     "id": 1,
     "question": "<div class=\"md-p\">Cho cấu hình electron của các ion sau: X<sup>2−</sup>: 1s<sup>2</sup>2s<sup>2</sup>2p<sup>6</sup>3s<sup>2</sup>3p<sup>6</sup>; Y<sup>3+</sup>: 1s<sup>2</sup>2s<sup>2</sup>2p<sup>6</sup>; R<sup>2+</sup>: 1s<sup>2</sup>2s<sup>2</sup>2p<sup>6</sup>3s<sup>2</sup>3p<sup>6</sup>3d<sup>6</sup>; T<sup>−</sup>: 1s<sup>2</sup>2s<sup>2</sup>2p<sup>6</sup>. Có bao nhiêu nguyên tố trong dãy trên thuộc chu kì 3?</div>",
     "answer": "2",
     "accepted": [
      "2"
     ],
     "solution": "<div class=\"md-p\">X: Z = 16 (S, chu kì 3); Y: Z = 13 (Al, chu kì 3); R: Z = 26 (Fe, chu kì 4); T: Z = 9 (F, chu kì 2) ⇒ 2 nguyên tố.</div>"
    },
    {
     "id": 2,
     "question": "<div class=\"md-p\">Cho các chất sau: CaCl<sub>2</sub>; N<sub>2</sub>; H<sub>2</sub>; HCl; NH<sub>3</sub>; Na<sub>2</sub>O; NaCl; O<sub>2</sub>; MgCl<sub>2</sub>. Số chất chứa liên kết ion là bao nhiêu?</div>",
     "answer": "4",
     "accepted": [
      "4"
     ],
     "solution": "<div class=\"md-p\">CaCl<sub>2</sub>, Na<sub>2</sub>O, NaCl, MgCl<sub>2</sub> ⇒ 4 chất.</div>"
    },
    {
     "id": 3,
     "question": "<div class=\"md-p\">Cation M<sup>3+</sup> có cấu hình electron 1s<sup>2</sup>2s<sup>2</sup>2p<sup>6</sup>. M thuộc ô số bao nhiêu trong bảng tuần hoàn?</div>",
     "answer": "13",
     "accepted": [
      "13"
     ],
     "solution": "<div class=\"md-p\">M có 10 + 3 = 13 electron ⇒ ô 13.</div>"
    },
    {
     "id": 4,
     "question": "<div class=\"md-p\">Trong tự nhiên, chlorine có 2 đồng vị là <sup>35</sup><sub>17</sub>Cl chiếm 75,76% và <sup>37</sup><sub>17</sub>Cl chiếm 24,24%. Nguyên tử khối trung bình của nguyên tố chlorine là bao nhiêu? (Làm tròn kết quả đến hàng phần mười.)</div>",
     "answer": "35,5",
     "accepted": [
      "35,5"
     ],
     "solution": "<div class=\"md-p\">A = 35·0,7576 + 37·0,2424 = 35,4848 ≈ 35,5. (Phiếu chỉ có 4 ô nên đề trên web làm tròn đến hàng phần mười; đề giấy làm tròn hàng phần trăm được 35,48.)</div>"
    }
   ],
   "part4": [
    {
     "id": 1,
     "points": 1,
     "question": "<div class=\"md-p\">Trong tự nhiên, nguyên tố chlorine có 2 đồng vị là <sup>35</sup><sub>17</sub>Cl và <sup>37</sup><sub>17</sub>Cl.<br>a) Hãy cho biết số hạt proton, neutron, electron của đồng vị <sup>35</sup><sub>17</sub>Cl và viết cấu hình electron của nguyên tử chlorine.<br>b) Hãy tính tỉ lệ phần trăm số nguyên tử của mỗi đồng vị <sup>35</sup><sub>17</sub>Cl và <sup>37</sup><sub>17</sub>Cl, biết nguyên tử khối trung bình của chlorine là 35,5.</div>",
     "solution": "<div class=\"md-p\"><b>a) (0,5 điểm)</b> <sup>35</sup><sub>17</sub>Cl: p = e = 17, n = 35 − 17 = 18. Cấu hình: 1s<sup>2</sup>2s<sup>2</sup>2p<sup>6</sup>3s<sup>2</sup>3p<sup>5</sup>.</div><div class=\"md-p\"><b>b) (0,5 điểm)</b> Gọi x là % của <sup>35</sup>Cl: 35x + 37(100 − x) = 3550 ⇒ x = 75. Vậy <sup>35</sup>Cl chiếm 75%, <sup>37</sup>Cl chiếm 25%.</div>"
    },
    {
     "id": 2,
     "points": 1,
     "question": "<div class=\"md-p\">Y là nguyên tố hóa học có trong thành phần của chất có tác dụng oxi hóa và sát khuẩn cực mạnh, thường được sử dụng với mục đích khử trùng và tẩy trắng. Nguyên tử của nguyên tố Y có số hạt mang điện tích dương là 17. Số hạt không mang điện tích nhiều hơn số hạt mang điện tích âm là 1 hạt.<br>a) Viết kí hiệu nguyên tử của Y. Cho biết vị trí của Y trong bảng tuần hoàn.<br>b) So sánh nhiệt độ sôi của HCl với HF, giải thích.</div>",
     "solution": "<div class=\"md-p\"><b>a) (0,5 điểm)</b> p = e = 17, n = 18, A = 35 ⇒ <sup>35</sup><sub>17</sub>Cl. Cấu hình 1s<sup>2</sup>2s<sup>2</sup>2p<sup>6</sup>3s<sup>2</sup>3p<sup>5</sup> ⇒ ô 17, chu kì 3, nhóm VIIA.</div><div class=\"md-p\"><b>b) (0,5 điểm)</b> HF sôi cao hơn HCl vì giữa các phân tử HF có liên kết hydrogen (F có độ âm điện rất lớn), còn HCl không có.</div>"
    }
   ]
  }
 ],
 "biology": [
  {
   "code": "6002",
   "title": "ĐỀ THI THỬ CUỐI HỌC KÌ I – SINH HỌC 10 (MÃ ĐỀ 6002)",
   "subject": "Sinh học 10",
   "grade": "10",
   "setName": "Đề thi thử cuối học kì I",
   "number": 1,
   "timeMinutes": 45,
   "adminOnly": true,
   "mockHk1": true,
   "scoring": {
    "p1": 0.25,
    "p2": "bgd",
    "p2PerQ": 1,
    "p3": 0.25,
    "p4": 1
   },
   "part1": [
    {
     "id": 1,
     "question": "<div class=\"md-p\">Theo quy trình nghiên cứu khoa học, bước thực hiện ngay sau bước đặt câu hỏi nghiên cứu là</div>",
     "options": [
      "A. vẽ đồ thị phân tích số liệu.",
      "B. công bố kết quả trên tạp chí khoa học.",
      "C. hình thành giả thuyết khoa học.",
      "D. kết luận chấp nhận giả thuyết."
     ],
     "answer": "C",
     "solution": "<div class=\"md-p\">Quan sát → đặt câu hỏi → hình thành giả thuyết → kiểm chứng → kết luận.</div><div class=\"md-p\">Chọn <b>C</b>.</div>"
    },
    {
     "id": 2,
     "question": "<div class=\"md-p\">Khi đưa tế bào hồng cầu người vào môi trường nhược trương (nước cất), hiện tượng gì xảy ra?</div>",
     "options": [
      "A. Tế bào hình thành thành cellulose.",
      "B. Nước đi vào làm tế bào trương lên và có thể bị vỡ.",
      "C. Tế bào mất nước và teo lại.",
      "D. Tế bào giữ nguyên kích thước."
     ],
     "answer": "B",
     "solution": "<div class=\"md-p\">Môi trường nhược trương: nước thẩm thấu vào tế bào; hồng cầu không có thành tế bào nên trương lên và có thể vỡ.</div><div class=\"md-p\">Chọn <b>B</b>.</div>"
    },
    {
     "id": 3,
     "question": "<div class=\"md-p\">Vì sao nước được xem là dung môi vạn năng có khả năng hòa tan nhiều chất trong tế bào?</div>",
     "options": [
      "A. Vì phân tử nước có khối lượng lớn nhất trong tế bào.",
      "B. Vì phân tử nước có tính phân cực (một đầu mang điện tích dương nhẹ, một đầu mang điện tích âm nhẹ).",
      "C. Vì phân tử nước không có liên kết cộng hóa trị.",
      "D. Vì phân tử nước luôn ở thể rắn trong tế bào."
     ],
     "answer": "B",
     "solution": "<div class=\"md-p\">Tính phân cực giúp nước hút các ion và phân tử phân cực khác.</div><div class=\"md-p\">Chọn <b>B</b>.</div>"
    },
    {
     "id": 4,
     "question": "<div class=\"md-p\">Kiểu vận chuyển các chất qua màng sinh chất đi ngược chiều gradient nồng độ (từ nơi nồng độ thấp đến nơi nồng độ cao) và tiêu tốn ATP là</div>",
     "options": [
      "A. khuếch tán đơn giản.",
      "B. vận chuyển chủ động.",
      "C. khuếch tán tăng cường.",
      "D. thẩm thấu."
     ],
     "answer": "B",
     "solution": "<div class=\"md-p\">Vận chuyển chủ động đi ngược gradient và cần ATP.</div><div class=\"md-p\">Chọn <b>B</b>.</div>"
    },
    {
     "id": 5,
     "question": "<div class=\"md-p\">Khi bị sốt cao kéo dài trên 40 °C, enzyme trong cơ thể mất hoạt tính là do nhiệt độ cao làm</div>",
     "options": [
      "A. đứt gãy các liên kết yếu làm biến tính cấu trúc không gian của enzyme.",
      "B. đông đặc toàn bộ nước trong tế bào.",
      "C. tăng số lượng tế bào hồng cầu.",
      "D. cắt đứt liên kết peptide của protein."
     ],
     "answer": "A",
     "solution": "<div class=\"md-p\">Nhiệt độ cao phá các liên kết yếu (hydrogen, …), enzyme biến tính và mất trung tâm hoạt động.</div><div class=\"md-p\">Chọn <b>A</b>.</div>"
    },
    {
     "id": 6,
     "question": "<div class=\"md-p\">Ở thực vật, pha sáng của quá trình quang hợp xảy ra tại vị trí nào bên trong lục lạp?</div>",
     "options": [
      "A. Tế bào chất.",
      "B. Chất nền (stroma) của lục lạp.",
      "C. Chất nền của ti thể.",
      "D. Màng thylakoid."
     ],
     "answer": "D",
     "solution": "<div class=\"md-p\">Pha sáng ở màng thylakoid; pha tối (chu trình Calvin) ở chất nền stroma.</div><div class=\"md-p\">Chọn <b>D</b>.</div>"
    },
    {
     "id": 7,
     "question": "<div class=\"md-p\">Phân tử ATP có cấu tạo gồm ba thành phần cơ bản là</div>",
     "options": [
      "A. thymine, đường glucose và 3 gốc phosphate.",
      "B. adenine, đường ribose và 3 gốc phosphate.",
      "C. adenine, đường deoxyribose và 3 gốc phosphate.",
      "D. guanine, đường ribose và 2 gốc phosphate."
     ],
     "answer": "B",
     "solution": "<div class=\"md-p\">ATP = adenine + ribose + 3 gốc phosphate.</div><div class=\"md-p\">Chọn <b>B</b>.</div>"
    },
    {
     "id": 8,
     "question": "<div class=\"md-p\">Trên một mạch đơn của phân tử DNA, các nucleotide liên kết với nhau bằng loại liên kết nào sau đây?</div>",
     "options": [
      "A. Liên kết hydrogen.",
      "B. Liên kết ion.",
      "C. Liên kết phosphodiester.",
      "D. Liên kết peptide."
     ],
     "answer": "C",
     "solution": "<div class=\"md-p\">Trên một mạch: liên kết phosphodiester; giữa hai mạch: liên kết hydrogen.</div><div class=\"md-p\">Chọn <b>C</b>.</div>"
    },
    {
     "id": 9,
     "question": "<div class=\"md-p\">Bào quan nào có dạng túi màng đơn, chứa enzyme thủy phân giúp phân giải các bào quan già và tế bào hỏng ở động vật?</div>",
     "options": [
      "A. Lysosome.",
      "B. Ribosome.",
      "C. Trung thể.",
      "D. Lục lạp."
     ],
     "answer": "A",
     "solution": "<div class=\"md-p\">Lysosome là túi màng đơn chứa enzyme thủy phân.</div><div class=\"md-p\">Chọn <b>A</b>.</div>"
    },
    {
     "id": 10,
     "question": "<div class=\"md-p\">Trong quá trình lên men ở tế bào cơ người khi thiếu oxygen, 1 phân tử glucose tạo ra bao nhiêu phân tử ATP?</div>",
     "options": [
      "A. 36 ATP.",
      "B. 2 ATP.",
      "C. 18 ATP.",
      "D. 32 ATP."
     ],
     "answer": "B",
     "solution": "<div class=\"md-p\">Lên men chỉ thu ATP từ đường phân: 2 ATP.</div><div class=\"md-p\">Chọn <b>B</b>.</div>"
    },
    {
     "id": 11,
     "question": "<div class=\"md-p\">Trong hô hấp tế bào hiếu khí ở sinh vật nhân thực, giai đoạn đường phân diễn ra ở</div>",
     "options": [
      "A. tế bào chất.",
      "B. chất nền ti thể.",
      "C. màng trong ti thể.",
      "D. xoang thylakoid."
     ],
     "answer": "A",
     "solution": "<div class=\"md-p\">Đường phân diễn ra ở tế bào chất.</div><div class=\"md-p\">Chọn <b>A</b>.</div>"
    },
    {
     "id": 12,
     "question": "<div class=\"md-p\">Khả năng tư duy của con người chỉ xuất hiện khi hàng tỉ tế bào thần kinh liên kết trong bộ não chứ không có ở từng tế bào riêng lẻ. Ví dụ này chứng minh đặc điểm nào của thế giới sống?</div>",
     "options": [
      "A. Các cấp độ tổ chức sống hoạt động độc lập hoàn toàn.",
      "B. Tế bào là cấp độ tổ chức lớn nhất của sinh quyển.",
      "C. Thế giới sống không biến đổi qua các thế hệ.",
      "D. Thế giới sống tổ chức theo nguyên tắc thứ bậc và xuất hiện đặc tính nổi trội."
     ],
     "answer": "D",
     "solution": "<div class=\"md-p\">Đặc tính nổi trội chỉ có ở cấp tổ chức cao hơn, do sự tương tác của các bộ phận.</div><div class=\"md-p\">Chọn <b>D</b>.</div>"
    }
   ],
   "part2": [
    {
     "id": 1,
     "question": "<div class=\"md-p\">Khi tìm hiểu cấu tạo tế bào vi khuẩn <i>E. coli</i> (tế bào nhân sơ) và tế bào biểu bì lá cây (tế bào nhân thực), một học sinh lập bảng so sánh các thành phần cấu tạo. Mỗi nhận định sau đây là Đúng hay Sai?</div>",
     "statements": [
      {
       "id": "a",
       "text": "Tế bào vi khuẩn <i>E. coli</i> chưa có màng nhân bao bọc vật chất di truyền nên được gọi là tế bào nhân sơ.",
       "answer": true,
       "solution": ""
      },
      {
       "id": "b",
       "text": "Trong tế bào chất của vi khuẩn <i>E. coli</i> có chứa nhiều ti thể và lục lạp có màng kép bao bọc.",
       "answer": false,
       "solution": "Tế bào nhân sơ không có bào quan có màng; chỉ có ribosome."
      },
      {
       "id": "c",
       "text": "Kích thước nhỏ giúp tế bào vi khuẩn có tỉ lệ diện tích bề mặt trên thể tích (S/V) lớn nên trao đổi chất và sinh sản nhanh.",
       "answer": true,
       "solution": ""
      },
      {
       "id": "d",
       "text": "Thành tế bào của vi khuẩn <i>E. coli</i> được cấu tạo chủ yếu từ các sợi cellulose giống như ở thực vật.",
       "answer": false,
       "solution": "Thành tế bào vi khuẩn cấu tạo từ peptidoglycan."
      }
     ],
     "solution": "<div class=\"md-p\">Đáp án: a Đúng, b Sai, c Đúng, d Sai.</div>"
    },
    {
     "id": 2,
     "question": "<div class=\"md-p\">Trong đời sống hằng ngày, khi làm món dưa cải muối chua, người ta thường ngâm rau cải vào dung dịch nước muối (NaCl) có nồng độ khoảng 4% – 6% kèm một ít đường. Dựa vào cơ chế vận chuyển chất qua màng tế bào, mỗi nhận định sau đây là Đúng hay Sai?</div>",
     "statements": [
      {
       "id": "a",
       "text": "Nước muối 4% – 6% có nồng độ chất tan thấp hơn dịch bào của tế bào rau cải nên là môi trường nhược trương.",
       "answer": false,
       "solution": "Nước muối 4–6% là môi trường ưu trương."
      },
      {
       "id": "b",
       "text": "Khi ngâm vào nước muối ưu trương, nước từ trong tế bào rau cải thẩm thấu ra ngoài làm rau cải mềm và xẹp lại.",
       "answer": true,
       "solution": ""
      },
      {
       "id": "c",
       "text": "Các phân tử nước di chuyển qua màng tế bào rau cải theo cơ chế thẩm thấu (vận chuyển thụ động, không tốn ATP).",
       "answer": true,
       "solution": ""
      },
      {
       "id": "d",
       "text": "Nếu ngâm rau cải vào nước cất tinh khiết thì tế bào rau cải sẽ bị vỡ tung ngay lập tức vì không có thành tế bào.",
       "answer": false,
       "solution": "Tế bào thực vật có thành cellulose nên chỉ trương nước, không vỡ."
      }
     ],
     "solution": "<div class=\"md-p\">Đáp án: a Sai, b Đúng, c Đúng, d Sai.</div>"
    },
    {
     "id": 3,
     "question": "<div class=\"md-p\">Để tìm hiểu tác động của nhiệt độ lên hoạt tính của enzyme bromelain có trong quả dứa tươi, học sinh chia nước ép dứa vào 3 ống nghiệm chứa dung dịch lòng trắng trứng (protein): Ống A đặt ở 35 °C; Ống B ngâm trong nước đá 0 °C; Ống C đun sôi ở 100 °C. Mỗi nhận định sau đây là Đúng hay Sai?</div>",
     "statements": [
      {
       "id": "a",
       "text": "Bản chất hóa học chủ yếu của enzyme bromelain là đường đa cellulose.",
       "answer": false,
       "solution": "Enzyme có bản chất là protein."
      },
      {
       "id": "b",
       "text": "Tại 35 °C (Ống A), enzyme bromelain xúc tác phân giải protein lòng trắng trứng làm dung dịch chuyển từ đục sang trong.",
       "answer": true,
       "solution": ""
      },
      {
       "id": "c",
       "text": "Tại 100 °C (Ống C), nhiệt độ sôi giúp enzyme bromelain hoạt động mạnh gấp đôi nên phân giải protein nhanh nhất.",
       "answer": false,
       "solution": "Ở 100 °C enzyme bị biến tính, mất hoạt tính."
      },
      {
       "id": "d",
       "text": "Trong chế biến món ăn, dùng nước ép dứa tươi để ướp thịt bò giúp enzyme phân giải bớt protein làm thịt mềm hơn.",
       "answer": true,
       "solution": ""
      }
     ],
     "solution": "<div class=\"md-p\">Đáp án: a Sai, b Đúng, c Sai, d Đúng.</div>"
    },
    {
     "id": 4,
     "question": "<div class=\"md-p\">Khi nghiên cứu quá trình phân giải đường glucose ở tế bào cơ người và tế bào nấm men, các nhà khoa học theo dõi lượng khí oxygen tiêu thụ và số phân tử ATP tạo thành. Mỗi nhận định sau đây là Đúng hay Sai?</div>",
     "statements": [
      {
       "id": "a",
       "text": "Phân tử ATP là đồng tiền năng lượng của tế bào, gồm adenine, đường ribose và 3 gốc phosphate.",
       "answer": true,
       "solution": ""
      },
      {
       "id": "b",
       "text": "Hô hấp hiếu khí có sự tham gia của oxygen phân giải hoàn toàn 1 phân tử glucose tạo ra khoảng 30 – 32 ATP.",
       "answer": true,
       "solution": ""
      },
      {
       "id": "c",
       "text": "Khi người chạy nhanh quá sức bị thiếu oxygen tạm thời, tế bào cơ chuyển sang lên men tạo lactic acid gây mỏi cơ.",
       "answer": true,
       "solution": ""
      },
      {
       "id": "d",
       "text": "Quá trình lên men tạo ra số lượng phân tử ATP nhiều gấp 10 lần so với quá trình hô hấp hiếu khí.",
       "answer": false,
       "solution": "Ngược lại: lên men chỉ tạo 2 ATP, ít hơn rất nhiều."
      }
     ],
     "solution": "<div class=\"md-p\">Đáp án: a Đúng, b Đúng, c Đúng, d Sai.</div>"
    }
   ],
   "part3": [
    {
     "id": 1,
     "question": "<div class=\"md-p\">Khi tế bào nấm men thực hiện hô hấp hiếu khí (có đủ O<sub>2</sub>), 1 phân tử glucose tạo ra trung bình 32 phân tử ATP; khi lên men rượu (thiếu O<sub>2</sub>), 1 phân tử glucose chỉ tạo ra 2 phân tử ATP. Nếu tế bào nấm men phân giải 10 phân tử glucose theo con đường hô hấp hiếu khí thì tạo ra nhiều hơn bao nhiêu phân tử ATP so với khi phân giải 10 phân tử glucose đó theo con đường lên men rượu?</div>",
     "answer": "300",
     "accepted": [
      "300"
     ],
     "solution": "<div class=\"md-p\">10·32 − 10·2 = 320 − 20 = 300.</div>"
    },
    {
     "id": 2,
     "question": "<div class=\"md-p\">Một học sinh đo nồng độ chất tan trong dịch bào của tế bào biểu bì củ hành tím là 2,0%. Bạn học sinh này lần lượt ngâm các mảnh biểu bì hành tím vào 5 cốc dung dịch muối NaCl có nồng độ khác nhau: Cốc 1 (0,5%); Cốc 2 (1,0%); Cốc 3 (2,0%); Cốc 4 (4,0%); Cốc 5 (8,0%). Hỏi có bao nhiêu cốc dung dịch làm tế bào biểu bì hành tím bị trương nước (môi trường nhược trương)?</div>",
     "answer": "2",
     "accepted": [
      "2"
     ],
     "solution": "<div class=\"md-p\">Nhược trương khi nồng độ ngoài &lt; 2,0%: cốc 1 và cốc 2.</div>"
    },
    {
     "id": 3,
     "question": "<div class=\"md-p\">Một đoạn phân tử DNA mạch kép có chiều dài 510 nm. Biết mỗi cặp nucleotide có chiều dài 0,34 nm. Đoạn DNA này có tổng số bao nhiêu nucleotide?</div>",
     "answer": "3000",
     "accepted": [
      "3000"
     ],
     "solution": "<div class=\"md-p\">Số cặp = 510 : 0,34 = 1500 ⇒ N = 2·1500 = 3000 nucleotide.</div>"
    },
    {
     "id": 4,
     "question": "<div class=\"md-p\">Trong phòng thí nghiệm sinh học phân tử, một đoạn phân tử DNA mạch kép của vi khuẩn có tổng số 1600 nucleotide, trong đó số nucleotide loại Guanine (G) chiếm 30% tổng số nucleotide của đoạn DNA đó. Theo nguyên tắc bổ sung, hãy tính tổng số liên kết hydrogen có trong đoạn phân tử DNA này.</div>",
     "answer": "2080",
     "accepted": [
      "2080"
     ],
     "solution": "<div class=\"md-p\">G = X = 480; A = T = 320. H = 2A + 3G = 640 + 1440 = 2080.</div>"
    }
   ],
   "part4": [
    {
     "id": 1,
     "points": 1,
     "question": "<div class=\"md-p\">Nêu ba nội dung cơ bản của học thuyết tế bào hiện đại và trình bày vai trò sinh học của nước đối với tế bào.</div>",
     "solution": "<div class=\"md-p\"><b>Học thuyết tế bào (0,5 điểm):</b> (1) Tất cả sinh vật đều được cấu tạo từ một hoặc nhiều tế bào; (2) Tế bào là đơn vị cấu trúc và chức năng cơ bản của cơ thể sống; (3) Tế bào chỉ được sinh ra từ tế bào có trước (bằng phân chia).</div><div class=\"md-p\"><b>Vai trò của nước (0,5 điểm):</b> là thành phần chủ yếu cấu tạo tế bào; là dung môi hòa tan nhiều chất, môi trường cho các phản ứng; tham gia trực tiếp vào phản ứng (thủy phân, quang hợp); vận chuyển chất; điều hòa, ổn định nhiệt độ tế bào và cơ thể.</div>"
    },
    {
     "id": 2,
     "points": 1,
     "question": "<div class=\"md-p\">a) Khi chạy bộ hoặc lao động nặng quá sức trong thời gian dài, các bắp cơ thường bị đau mỏi. Dựa vào kiến thức về phân giải các chất trong tế bào, hãy giải thích nguyên nhân gây ra hiện tượng mỏi cơ trên và nêu cách khắc phục.<br>b) Giải thích vì sao trong cơ thể người, tế bào cơ tim lại chứa rất nhiều bào quan ti thể, còn tế bào bạch cầu lại chứa rất nhiều bào quan lysosome?</div>",
     "solution": "<div class=\"md-p\"><b>a) (0,5 điểm)</b> Vận động quá sức, máu cung cấp không đủ O<sub>2</sub> nên tế bào cơ chuyển sang lên men lactic: tạo ít ATP và tích lũy lactic acid gây đau mỏi. Khắc phục: nghỉ ngơi, hít thở sâu, xoa bóp, vận động nhẹ cho máu lưu thông; tập luyện vừa sức, tăng dần cường độ, khởi động kĩ.</div><div class=\"md-p\"><b>b) (0,5 điểm)</b> Cơ tim co bóp liên tục, cần rất nhiều năng lượng ⇒ nhiều ti thể (nơi hô hấp tạo ATP). Bạch cầu thực bào vi khuẩn, tế bào lạ ⇒ cần nhiều lysosome chứa enzyme thủy phân để tiêu hóa chúng.</div>"
    }
   ]
  }
 ]
};
  function add(key, list) {
    var arr = window[key] = window[key] || [];
    list.forEach(function (e) { if (!arr.some(function (x) { return String(x.code) === e.code; })) arr.push(e); });
  }
  add('PHYSICS_EXAM_DATA', EX.physics);
  add('CHEMISTRY_EXAM_DATA', EX.chemistry);
  add('BIOLOGY_EXAM_DATA', EX.biology);
  window.MOCK_HK1_CODES = ['2011', '5002', '6002'];
  window.MOCK_HK1_LOADED = true;
})();
