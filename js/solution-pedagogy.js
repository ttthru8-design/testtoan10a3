/**
 * EduStudio 10 — Deep Pedagogical Solution Analyzer
 * Decomposes verified question data, calculations, physics taxonomy/hints,
 * English syntax/vocab rules, and option distractors into rich, step-by-step
 * "Tại sao?" explanations without modifying or fabricating answers.
 */
(function (root) {
  'use strict';

  function stripTags(html) {
    return String(html || '')
      .replace(/<br\s*\/?>/gi, ' ')
      .replace(/<\/(div|p|li|tr|h[1-6])>/gi, ' ')
      .replace(/<\/?(?:div|p|span|b|strong|i|em|u|br|hr|ul|ol|li|table|thead|tbody|tr|th|td|figure|figcaption|img|a|code|pre|sub|sup|h[1-6]|blockquote|small)\b[^>]*>/gi, ' ')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&amp;/g, '&')
      .replace(/&nbsp;/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  /**
   * Splits HTML/text blocks safely without breaking inside $...$, $$...$$, or <table>...</table>.
   */
  function splitSolutionClauses(rawHtml) {
    let s = String(rawHtml || '').trim();
    if (!s) return [];
    // Normalize block wrappers into split markers
    s = s
      .replace(/<\/li>/gi, '|||')
      .replace(/<li[^>]*>/gi, '')
      .replace(/<\/div>/gi, '|||')
      .replace(/<div[^>]*>/gi, '')
      .replace(/<\/p>/gi, '|||')
      .replace(/<p[^>]*>/gi, '')
      .replace(/<br\s*\/?>/gi, '|||')
      .replace(/<ul[^>]*>|<\/ul>|<ol[^>]*>|<\/ol>/gi, '');

    const rawParts = s.split('|||').map(x => x.trim()).filter(Boolean);
    const merged = [];
    for (const part of rawParts) {
      // Remove pure score markers like "(0,25 đ)" standalone or trailing score notes nicely kept
      const plain = stripTags(part);
      if (!plain || /^📝\s*Hướng dẫn giải chi tiết:?$/i.test(plain)) continue;
      // Split long single blocks that contain multiple "• " bullets
      if (part.includes('• ') && !/<table/i.test(part)) {
        const sub = part.split(/(?:^|\s)•\s+/).map(x => x.trim()).filter(Boolean);
        sub.forEach(item => merged.push(item));
      } else {
        merged.push(part);
      }
    }
    return merged;
  }

  function inferStepTitleAndReason(clause, idx, subj) {
    const low = stripTags(clause).toLowerCase();

    if (subj === 'math') {
      if (/quy tắc phủ định|phủ định|lượng từ|∃|∀/.test(low)) {
        return {
          title: `Bước ${idx + 1}: Đảo lượng từ và phủ định mệnh đề chứa biến`,
          reason: 'Phủ định của "tồn tại (∃)" là "với mọi (∀)" (và ngược lại); đồng thời phải lật ngược dấu bất đẳng thức theo đúng nghĩa logic (≤ đổi thành > chặt, không giữ dấu =).'
        };
      }
      if (/gọi\s+[a-z]|đặt\s+|ràng buộc|điều kiện|hệ bất phương trình|bất phương trình/.test(low)) {
        return {
          title: `Bước ${idx + 1}: Mô hình hóa ẩn số và thiết lập điều kiện ràng buộc`,
          reason: 'Chuyển các dữ kiện thực tế trong đề thành biến số và hệ điều kiện toán học để có thể xét trên trục số hoặc mặt phẳng tọa độ.'
        };
      }
      if (/miền nghiệm|đỉnh|giao điểm|bờ|gốc o\(0;0\)/.test(low)) {
        return {
          title: `Bước ${idx + 1}: Xác định đường bờ, miền nghiệm và tọa độ các đỉnh`,
          reason: 'Đường thẳng bờ chia mặt phẳng làm 2 nửa; thay điểm thử (như O(0;0)) để chọn đúng phía không bị gạch, rồi giải hệ 2 phương trình bờ để tìm tọa độ giao điểm (đỉnh).'
        };
      }
      if (/f\s*=|lớn nhất|nhỏ nhất|thay|bảng giá trị/.test(low)) {
        return {
          title: `Bước ${idx + 1}: Tính giá trị hàm mục tiêu tại các đỉnh và kết luận`,
          reason: 'Theo định lí quy hoạch tuyến tính lớp 10, biểu thức bậc nhất F = ax + by luôn đạt GTLN/GTNN tại một đỉnh của miền nghiệm đa giác lồi, nên không cần thử các điểm bên trong.'
        };
      }
      if (/định lí côsin|định lí sin|công thức heron|diện tích|đường cao/.test(low)) {
        return {
          title: `Bước ${idx + 1}: Áp dụng hệ thức lượng thích hợp trong tam giác`,
          reason: 'Chọn Côsin khi biết 2 cạnh & góc xen giữa (hoặc 3 cạnh); chọn Sin khi biết cặp cạnh–góc đối diện; dùng công thức diện tích S = ½ab·sin C = ½a·hₐ để suy ra đường cao.'
        };
      }
      if (/trọng tâm|trung điểm|quy tắc|tổng|hiệu|tích vô hướng|vuông góc|cùng phương|thẳng hàng/.test(low)) {
        return {
          title: `Bước ${idx + 1}: Biến đổi đại số / hình học vectơ theo quy tắc chuẩn`,
          reason: 'Đưa vectơ về cùng điểm gốc hoặc trung điểm/trọng tâm để triệt tiêu thành phần phụ (GA⃗+GB⃗+GC⃗=0⃗; hai vectơ vuông góc ⇔ tích vô hướng bằng 0).'
        };
      }
      if (/tứ phân vị|trung vị|trung bình|phương sai|độ lệch chuẩn|ngoại lệ|quy tròn|sai số/.test(low)) {
        return {
          title: `Bước ${idx + 1}: Xử lí số liệu thống kê theo đúng thứ tự định nghĩa`,
          reason: 'Với trung vị và tứ phân vị, luôn phải sắp xếp mẫu theo thứ tự không giảm trước khi chia đôi dữ liệu; với độ lệch chuẩn thì lấy căn bậc hai của phương sai.'
        };
      }
      if (/kết luận|chọn\s*[a-d]|vậy\s|suy ra/.test(low)) {
        return {
          title: `Bước ${idx + 1}: Đối chiếu điều kiện và chốt kết quả cuối cùng`,
          reason: 'Kiểm tra lại đơn vị (ví dụ triệu đồng vs trăm nghìn đồng, hải lí), dấu ngoặc tròn/vuông hay điều kiện làm tròn trước khi chọn đáp án.'
        };
      }
    }

    if (subj === 'physics') {
      if (/đổi|km\/h|phút|cm|mm/.test(low)) {
        return {
          title: `Bước ${idx + 1}: Quy đổi toàn bộ dữ kiện về đơn vị chuẩn SI`,
          reason: 'Các công thức vật lí (v = v₀ + at, s = ½at², F = ma...) chỉ cho kết quả đúng khi dùng đồng bộ đơn vị SI (m, s, kg, N); ví dụ chia 3,6 để đổi km/h → m/s.'
        };
      }
      if (/đọc đồ thị|từ hình|từ đồ thị|giai đoạn 1/.test(low)) {
        return {
          title: `Bước ${idx + 1}: Khai thác tọa độ các điểm nút trên đồ thị`,
          reason: 'Đọc chính xác tọa độ đầu/cuối từng đoạn thẳng (hoặc đỉnh parabol) giúp xác định độ dốc (vận tốc từ đồ thị d–t, hoặc gia tốc từ đồ thị v–t) và diện tích (độ dịch chuyển).'
        };
      }
      if (/phương trình|công thức|định luật|phản ứng|tổng hợp|chiếu|cộng vận tốc/.test(low)) {
        return {
          title: `Bước ${idx + 1}: Lựa chọn định luật vật lí và thiết lập phương trình chuyển động/lực`,
          reason: 'Xác định mô hình chuyển động (thẳng đều, biến đổi đều, rơi tự do, ném ngang, cân bằng lực) để viết đúng phương trình liên hệ giữa đại lượng đã biết và ẩn cần tìm.'
        };
      }
      if (/thay số|tổng độ dịch chuyển|gặp nhau|kết luận|do đó/.test(low)) {
        return {
          title: `Bước ${idx + 1}: Giải phương trình, thay số và kiểm tra tính hợp lí vật lí`,
          reason: 'Kiểm tra dấu (± theo chiều dương), độ lớn hợp lí và đơn vị cuối cùng của kết quả.'
        };
      }
    }

    return {
      title: `Bước ${idx + 1}: Triển khai lập luận & tính toán`,
      reason: 'Thực hiện biến đổi tương đương dựa trên giả thiết đề bài và các quy tắc chuẩn để tiến gần tới kết quả.'
    };
  }

  const MATH_TOPIC_KB = [
    {
      match: /phủ định của mệnh đề|mệnh đề đảo|mệnh đề tương đương|chứa kí hiệu|lượng từ|\\forall|\\exists|^mệnh đề/i,
      foundation: 'Mệnh đề toán học có tính đúng hoặc sai rõ ràng. Phủ định của $\\exists x \\in X, P(x)$ là $\\forall x \\in X, \\overline{P(x)}$; phủ định của $\\le$ là $>$, của $<$ là $\\ge$, của $=$ là $\\ne$. Mệnh đề kéo theo $P \\Rightarrow Q$ chỉ sai khi $P$ đúng và $Q$ sai.',
      conditions: 'Chú ý cả hai vế: vừa phải đổi lượng từ ($\\forall \\leftrightarrow \\exists$), vừa phải phủ định chuẩn bất đẳng thức/tính chất phía sau.',
      pattern: 'Logic Mệnh đề – Lượng từ $\\forall, \\exists$',
      idea: 'Tách câu thành 2 thành phần: lượng từ đứng đầu và biểu thức điều kiện theo biến, xử lí lần lượt từng phần để không bị sập bẫy giữ nguyên dấu $=$ hay quên đổi lượng từ.',
      alt: ['Thử tìm 1 phản ví dụ cụ thể (như $x=0$, $x=1$) để kiểm tra xem mệnh đề tổng quát là đúng hay sai.'],
      mistakes: ['Quên đổi lượng từ $\\exists \\leftrightarrow \\forall$.', 'Nhầm phủ định của "$\\le 0$" thành "$\\ge 0$" thay vì dấu chặt "$> 0$".'],
      takeaway: 'Ghi nhớ cặp đối ngẫu chuẩn: $\\exists \\leftrightarrow \\forall$ và $\\le \\leftrightarrow >$, $< \\leftrightarrow \\ge$.'
    },
    {
      match: /tập hợp|biểu đồ ven|phần bù|c_?\{\\mathbb\{r\}\}|\\cap|\\cup|\\setminus|nửa khoảng|tìm m để|giao của|hợp của/i,
      foundation: 'Giao $A \\cap B$ lấy phần tử thuộc <b>cả hai</b> tập; Hợp $A \\cup B$ lấy phần tử thuộc <b>ít nhất một</b> tập; Hiệu $A \\setminus B$ gồm phần tử thuộc $A$ nhưng <b>không</b> thuộc $B$. Phần bù $C_{\\mathbb{R}} A = \\mathbb{R} \\setminus A$. Với bài toán đếm: $n(A\\cup B) = n(A) + n(B) - n(A\\cap B)$.',
      conditions: 'Kiểm tra kĩ đầu mút ngoặc vuông <code>[ ]</code> (có lấy điểm đầu mút) và ngoặc tròn <code>( )</code> (không lấy điểm đầu mút) khi lấy phần bù hoặc xét điều kiện tập con $C \\subset A$.',
      pattern: 'Phép toán Tập hợp trên $\\mathbb{R}$ & Tham số $m$',
      idea: 'Vẽ các tập trên nhiều trục số thẳng hàng từ nhỏ đến lớn; riêng điều kiện tập con $[a;b] \\subset (c;d)$ kiểm tra riêng hai đầu mút trái và phải bằng quy tắc giữ/bỏ dấu $=$.',
      alt: ['Thay một giá trị biên (ví dụ $m = 1$) trực tiếp vào tập tham số để kiểm chứng xem có nên lấy dấu $=$ ở điều kiện hay không.'],
      mistakes: ['Đảo sai ngoặc ở phần bù (phần bù của <code>[a; b)</code> là <code>(-∞; a) ∪ [b; +∞)</code>).', 'Quên tính đến dấu bằng chặt khi một đầu mút thuộc tập con nhưng không thuộc tập mẹ.'],
      takeaway: 'Luôn vẽ trục số và kiểm tra riêng từng điểm biên bằng cách thế ngược giá trị $m$ ở đầu mút.'
    },
    {
      match: /bất phương trình|miền nghiệm|tối ưu|lớn nhất|nhỏ nhất/i,
      foundation: 'Đường thẳng $ax + by = c$ làm bờ chia mặt phẳng $Oxy$ thành hai nửa. Giá trị lớn nhất/nhỏ nhất của hàm bậc nhất $F(x;y) = mx + ny$ trên miền đa giác lồi luôn đạt tại <b>một trong các đỉnh</b> của miền nghiệm.',
      conditions: 'Biến số thực tế ($x$ sản phẩm, khối lượng...) phải có $x \\ge 0, y \\ge 0$ (và $x, y \\in \\mathbb{N}$ nếu đếm chiếc/cái). Dấu $\\le, \\ge$ thì lấy cả bờ (nét liền); $<, >$ bỏ bờ (nét đứt).',
      pattern: 'Hệ bất phương trình bậc nhất hai ẩn & Bài toán tối ưu',
      idea: 'Thiết lập đủ các bất đẳng thức ràng buộc $\\to$ giải từng cặp phương trình bờ cắt nhau tìm tọa độ tất cả các đỉnh $\\to$ thay tọa độ từng đỉnh vào hàm mục tiêu $F(x;y)$ và so sánh.',
      alt: ['Kiểm tra lại từng đỉnh bằng cách thay vào TẤT CẢ các BPT của hệ: điểm nào vi phạm dù chỉ 1 BPT lập tức bị loại khỏi miền nghiệm.'],
      mistakes: ['Lấy nhầm giao điểm nằm ngoài miền nghiệm (như $(5;0)$ không thỏa $x-y\\le 1$).', 'Quên đổi đơn vị kết luận (trăm nghìn $\\leftrightarrow$ triệu đồng).'],
      takeaway: 'Cứ xác định đúng tập đỉnh hợp lệ (thỏa mãn toàn bộ hệ) rồi thay từng đỉnh vào $F(x;y)$ là chắc chắn ra kết quả đúng.'
    },
    {
      match: /lượng giác|côsin|sin|hệ thức lượng|chiều cao|heron|góc nâng/i,
      foundation: 'Với $0^\\circ \\le \\alpha \\le 180^\\circ$: $\\sin(180^\\circ - \\alpha) = \\sin\\alpha \\ge 0$; $\\cos(180^\\circ - \\alpha) = -\\cos\\alpha$; $\\sin^2\\alpha + \\cos^2\\alpha = 1$. Định lí Côsin: $a^2 = b^2 + c^2 - 2bc\\cos A$. Định lí Sin: $\\frac{a}{\\sin A} = 2R$. Diện tích $S = \\frac{1}{2}ab\\sin C = \\sqrt{p(p-a)(p-b)(p-c)}$.',
      conditions: 'Chú ý dấu của $\\cos\\alpha$: góc nhọn ($< 90^\\circ$) cho $\\cos\\alpha > 0$, góc tù ($> 90^\\circ$) cho $\\cos\\alpha < 0$. Đổi đồng nhất thời gian $\\times$ vận tốc thành quãng đường nếu là bài toán chuyển động.',
      pattern: 'Giá trị lượng giác & Hệ thức lượng trong tam giác',
      idea: 'Phác thảo tam giác $ABC$, điền các cạnh/góc đã biết. Khi cần khoảng cách ngắn nhất từ điểm tới đường thẳng đối diện, sử dụng ngay đường cao $h_a = \\frac{2S}{a}$.',
      alt: ['Bấm máy Casio (để chế độ Deg <code>D</code>) tính trực tiếp biểu thức lượng giác hoặc kiểm tra giá trị góc tù/nhọn.'],
      mistakes: ['Quên dấu trừ ở $\\cos\\alpha$ khi $\\alpha$ là góc tù ($90^\\circ < \\alpha < 180^\\circ$).', 'Bấm máy tính để nhầm sang chế độ Radian (<code>R</code>) thay vì Độ (<code>D</code>).'],
      takeaway: 'Cạnh + Góc xen giữa $\\Rightarrow$ Côsin; Cặp cạnh–góc đối diện $\\Rightarrow$ Sin; Chiều cao ngắn nhất $\\Rightarrow h = 2S/a$.'
    },
    {
      match: /vectơ|trọng tâm|trung điểm|hình bình hành|hình vuông|hình chữ nhật|tọa độ|tích vô hướng|thẳng hàng|trực tâm|oxy/i,
      foundation: 'Quy tắc 3 điểm: $\\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}$. Quy tắc hiệu chung gốc: $\\overrightarrow{AB} - \\overrightarrow{AD} = \\overrightarrow{DB}$. Trọng tâm $G$: $\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} = \\vec{0}$ và $x_G = \\frac{x_A+x_B+x_C}{3}$. Tọa độ $\\overrightarrow{AB} = (x_B - x_A; y_B - y_A)$. Tích vô hướng $\\vec{u}\\cdot\\vec{v} = x_1x_2 + y_1y_2 = |\\vec{u}||\\vec{v}|\\cos(\\vec{u},\\vec{v})$.',
      conditions: 'Hai vectơ vuông góc $\\Leftrightarrow \\vec{u}\\cdot\\vec{v} = 0$. Ba điểm $A, B, E$ thẳng hàng $\\Leftrightarrow \\overrightarrow{AB}, \\overrightarrow{AE}$ cùng phương ($x_1y_2 - x_2y_1 = 0$). Điểm thuộc $Ox$ có tung độ $y = 0$.',
      pattern: 'Vectơ hình học & Hệ tọa độ $Oxy$',
      idea: 'Nếu bài không có tọa độ, dùng quy tắc cộng/trừ/trung điểm đưa về cặp vectơ cơ sở hoặc hình bình hành; nếu có tọa độ $Oxy$, tính thẳng tọa độ các vectơ rồi dùng công thức đại số.',
      alt: ['Với bài hình học thuần (hình vuông/chữ nhật), có thể gắn hệ trục tọa độ $Oxy$ ảo (như $A(0;0), B(a;0), D(0;b)$) để kiểm chứng nhanh bất kì đẳng thức vectơ nào!'],
      mistakes: ['Ngược chiều hiệu vectơ: viết nhầm $\\overrightarrow{AB} - \\overrightarrow{AD} = \\overrightarrow{BD}$ thay vì $\\overrightarrow{DB}$.', 'Tính tọa độ $\\overrightarrow{AB}$ lấy nhầm $A - B$ thay vì <b>sau trừ trước</b> ($B - A$).'],
      takeaway: 'Hiệu chung gốc: "Điểm cuối vectơ trừ nối sang điểm cuối vectơ bị trừ". Tọa độ vectơ: "Lấy điểm sau trừ điểm đầu".'
    },
    {
      match: /tứ phân vị|trung vị|trung bình|mốt|ngoại lệ|phương sai|độ lệch chuẩn|sai số|quy tròn|gần đúng/i,
      foundation: 'Trung vị $Q_2$ chia đôi dãy đã sắp xếp; $Q_1, Q_3$ là trung vị nửa trái và nửa phải; Khoảng tứ phân vị $\\Delta_Q = Q_3 - Q_1$. Giá trị ngoại lệ nằm ngoài $[Q_1 - 1{,}5\\Delta_Q;\\; Q_3 + 1{,}5\\Delta_Q]$. Độ lệch chuẩn $s = \\sqrt{s^2}$. Quy tròn hàng $d$ (vd hàng trăm $100$) làm tròn đến chữ số ngay bên trái độ chính xác $d$.',
      conditions: 'BẮT BUỘC sắp xếp mẫu số liệu theo thứ tự tăng dần trước khi tìm $Q_1, Q_2, Q_3$. Phân biệt phương sai $s^2$ (bình phương) với độ lệch chuẩn $s$ (cùng đơn vị mẫu).',
      pattern: 'Thống kê mô tả & Số gần đúng lớp 10',
      idea: 'Kiểm đếm đúng cỡ mẫu $n$ chẵn hay lẻ để chọn phần tử giữa chính xác, sau đó tính tuần tự từng đại lượng đo xu thế trung tâm hoặc độ phân tán.',
      alt: ['Dùng chế độ <code>STAT</code> (6: Statistics → 1-Variable) trên Casio 580 để đối chiếu ngay $\\bar{x}, s^2, s, Q_1, Med, Q_3$.'],
      mistakes: ['Quên sắp xếp dãy số từ nhỏ đến lớn trước khi tìm trung vị/tứ phân vị.', 'Nhầm lẫn công thức phương sai $s^2$ với độ lệch chuẩn $s$, hoặc quy tròn nhầm hàng độ chính xác $d$.'],
      takeaway: 'Thứ tự vàng Thống kê: Xếp tăng dần $\\to$ Đếm $n$ $\\to$ Chia đôi tìm $Q_2$ $\\to$ Tách hai nửa tìm $Q_1, Q_3$.'
    }
  ];

  function extractPhysicsDataBlock(text) {
    const tokens = [];
    const patterns = [
      { re: /v_?0\s*=\s*([^,;.\n<]{1,22}(?:m\/s|km\/h))/gi, label: 'Vận tốc đầu $v_0$' },
      { re: /(\d+(?:[.,]\d+)?\s*km\/h)/gi, label: 'Tốc độ ban đầu (cần đổi $\\div 3{,}6$ sang m/s)' },
      { re: /(?:độ cao|cao)\s*h?\s*=?\s*(\d+(?:[.,]\d+)?\s*m)/gi, label: 'Độ cao $h$' },
      { re: /g\s*=\s*(\d+(?:[.,]\d+)?\s*(?:\\text\{m\/s\}\^2|m\/s²|m\/s\^2))/gi, label: 'Gia tốc rơi tự do $g$' },
      { re: /(?:gia tốc|độ lớn gia tốc)\s*(?:là|bằng|=)?\s*(\$?[^,;.]{1,20}(?:m\/s²|m\/s\^2|\\text\{m\/s\}\^2)\$?)/gi, label: 'Gia tốc $a$' }
    ];
    for (const p of patterns) {
      const m = p.re.exec(text);
      if (m && m[1]) {
        const val = m[1].trim();
        tokens.push(`• <b>${p.label}:</b> ${val}`);
      }
    }
    return tokens.length
      ? tokens.join('<br>')
      : '• Bóc tách trực tiếp các thông số vật lí (vận tốc, thời gian, gia tốc, lực, góc...) và xác định đại lượng cần tìm từ yêu cầu cuối câu hỏi.';
  }

  function analyzeWrongOptions(options, correctLetter, solPlain, subj, fullText) {
    const letter = String(correctLetter || '').trim().toUpperCase();
    if (!Array.isArray(options) || !options.length || !/^[A-D]$/.test(letter)) return [];

    // 1. Check if solution already mentions specific letter rebuttals ("A sai:", "loại C, D", ...)
    const out = [];
    for (const opt of options) {
      const m = String(opt).match(/^\s*([A-D])\.\s*([\s\S]+)$/);
      if (!m) continue;
      const optLet = m[1].toUpperCase();
      const optBody = m[2].trim();
      if (optLet === letter) continue;

      let reason = '';
      // Search explicit mention in solution like "A sai: ..." or "A có ..."
      const reExpl = new RegExp(`(?:^|[.;•\\s])${optLet}\\s*(?:sai|không đúng|bị loại|có|nhầm)[^.;•\\n]{3,160}`, 'i');
      const mExpl = solPlain.match(reExpl);
      if (mExpl) {
        reason = mExpl[0].replace(/^[.;•\s]+/, '').trim();
      } else if (subj === 'math') {
        if (/mệnh đề phủ định/i.test(fullText)) {
          if (/\\ge\s*0/.test(optBody)) reason = 'Dùng dấu ≥ là sai (phủ định của ≤ phải là > chặt, không có dấu =).';
          else if (/\\exists/.test(optBody)) reason = 'Chưa đổi lượng từ tồn tại (∃) sang với mọi (∀).';
          else if (/\\lt|<|\\le/.test(optBody)) reason = 'Đổi sai chiều bất đẳng thức khi phủ định.';
        } else if (/bất phương trình|miền nghiệm|tối ưu/i.test(fullText)) {
          reason = `Giá trị / biểu thức ở phương án ${optLet} không khớp với điều kiện bờ, miền nghiệm hoặc đỉnh đạt cực trị đã tính ở trên.`;
        } else {
          reason = `Khi thế điều kiện/biến đổi theo đáp án chuẩn, kết quả ở phương án ${optLet} (${optBody}) bị lệch về giá trị số, dấu hoặc tính chất so với đáp án ${letter}.`;
        }
      } else if (subj === 'physics') {
        if (/đơn vị|km\/h|m\/s/.test(fullText)) {
          reason = `Phương án ${optLet} (${optBody}) sai lệch do nhầm dấu/hướng vectơ, chưa đổi đơn vị chuẩn SI hoặc nhầm công thức đặc trưng.`;
        } else {
          reason = `Phương án ${optLet} (${optBody}) mâu thuẫn với bản chất vật lí / phương trình đã thiết lập ở đáp án ${letter}.`;
        }
      } else if (subj === 'english') {
        reason = buildEnglishDistractorReason(optLet, optBody, solPlain, fullText);
      }

      if (reason) {
        out.push(`<b>Phương án ${optLet} (${optBody}):</b> Loại — ${reason}`);
      }
    }
    return out;
  }

  const ENG_LEXICON = {
    'clean up': 'dọn sạch, làm sạch',
    'put away': 'cất gọn đồ đạc vào chỗ cũ',
    'break into': 'đột nhập trái phép vào nhà',
    'turn off': 'tắt (điện, thiết bị)',
    'give up': 'từ bỏ',
    'look after': 'chăm sóc',
    'take part in': 'tham gia vào',
    'get involved in': 'tham gia, dấn thân vào',
    'in': 'giới từ đi cùng involved / interested / participate / rich',
    'on': 'thường đi với focus on / depend on / base on, không khớp cấu trúc câu này',
    'with': 'thường đi với deal with / provide ... with, không khớp giới từ cố định cần tìm',
    'for': 'thường chỉ mục đích/khoảng thời gian hoặc đi với wait for / apply for, sai kết hợp từ ở đây'
  };

  function classifyEnglishTopic(qText, solPlain) {
    const combined = (qText + ' ' + solPlain).toLowerCase();
    if (/chèn câu|sentence insertion|where in paragraph/i.test(combined)) return 'Đọc hiểu • Chèn câu';
    if (/quy chiếu|pronoun|refer to|what does/i.test(combined)) return 'Đọc hiểu • Đại từ quy chiếu';
    if (/đồng nghĩa|synonym|trái nghĩa|antonym|closest in meaning|opposite in meaning/i.test(combined)) return 'Từ vựng • Đồng / Trái nghĩa';
    if (/suy luận|inference|not mentioned|not true|ý chính|tiêu đề|chi tiết trong bài/i.test(combined)) return 'Đọc hiểu • Chi tiết & Suy luận';
    if (/hội thoại|thư|đoạn văn|sắp xếp|trật tự/i.test(combined)) return 'Viết & Giao tiếp • Sắp xếp mạch câu';
    if (/cụm động từ|phrasal verb/i.test(combined)) return 'Từ vựng • Cụm động từ';
    if (/quá khứ|while|when|thì|chia động từ|song song|xen/i.test(combined)) return 'Ngữ pháp • Phối hợp thì (Past Simple / Cont)';
    if (/bị động|passive/i.test(combined)) return 'Ngữ pháp • Câu bị động';
    if (/mệnh đề quan hệ|đại từ quan hệ/i.test(combined)) return 'Ngữ pháp • Mệnh đề quan hệ';
    if (/tính từ đuôi|từ loại|danh từ|động từ|trạng từ|vị trí từ loại/i.test(combined)) return 'Từ loại • Cấu tạo từ (Word Form)';
    if (/liên từ/i.test(combined)) return 'Ngữ pháp • Liên từ & Mệnh đề';
    if (/giới từ|cấu trúc|collocation|cụm từ/i.test(combined)) return 'Từ vựng • Collocation & Giới từ';
    return 'Tiếng Anh 10 • Unit 4';
  }

  function buildEnglishDistractorReason(optLet, optBody, solPlain, fullText) {
    const cleanWord = stripTags(optBody).toLowerCase().trim();
    if (ENG_LEXICON[cleanWord]) {
      return `Nghĩa/cách dùng "${cleanWord}" là "${ENG_LEXICON[cleanWord]}", không phù hợp về ngữ nghĩa hoặc kết hợp từ (collocation) với ngữ cảnh câu.`;
    }
    if (/^[A-D]\.\s*\[[IVX]+\]$|\[[IVX]+\]/.test(optBody)) {
      return `Đặt tại vị trí ${optBody} sẽ làm đứt mạch liên kết logic giữa câu đứng trước và câu đứng sau trong đoạn văn.`;
    }
    if (/^[a-e]-[a-e]/i.test(cleanWord)) {
      return `Trật tự sắp xếp ${optBody} bị ngược mạch mở đầu – phát triển – kết thúc tự nhiên của hội thoại/thư/đoạn văn.`;
    }
    if (/quá khứ|thì|when|while/i.test(solPlain)) {
      return `Dạng chia động từ "${stripTags(optBody)}" sai thì, sai hòa hợp chủ–vị hoặc không khớp mối quan hệ thời gian (đang diễn ra vs xen ngang).`;
    }
    return `"${stripTags(optBody)}" không thỏa mãn đồng thời cả ngữ pháp (từ loại/cấu trúc) và ngữ nghĩa trong ngữ cảnh đề bài.`;
  }

  function enrichPart2Statements(statements, solHtml, subj) {
    const steps = [];
    const plainSol = String(solHtml || '');
    statements.forEach((st) => {
      const idLow = String(st.id || '').toLowerCase();
      const verdict = st.answer ? 'ĐÚNG' : 'SAI';
      let body = String(st.solution || '').trim();
      if (!body && plainSol) {
        const reSt = new RegExp(`(?:<b>)?\\s*${idLow}\\)\\s*(?:Đúng|Sai)?\\.?\\s*(?:<\\/b>)?([\\s\\S]*?)(?=(?:<div[^>]*>\\s*<b>\\s*[abcd]\\)|<br>\\s*<b>\\s*[abcd]\\)|$))`, 'i');
        const m = plainSol.match(reSt);
        if (m && m[1]) body = m[1].trim();
      }
      steps.push({
        title: `Kiểm chứng ý ${idLow}) — Kết luận: ${verdict}`,
        content: `<div><b>Mệnh đề xét:</b> ${st.text || ''}</div><div style="margin-top:6px"><b>Giải thích chi tiết:</b> ${body || (st.answer ? 'Khớp hoàn toàn với công thức/dữ kiện chuẩn của đề.' : 'Mâu thuẫn với phép tính hoặc điều kiện thực tế của đề.')}</div>`,
        reason: st.answer
          ? (subj === 'math' ? 'Khi kiểm chứng công thức/tính toán trực tiếp từ giả thiết đều cho đúng giá trị và dấu như mệnh đề nêu.' : 'Phù hợp với quy luật vật lí và số liệu đọc trực tiếp từ đề/đồ thị.')
          : 'Đây là mệnh đề bẫy Đúng/Sai thường gặp: chỉ cần chỉ ra đúng 1 sai lệch về giá trị số, đơn vị, điều kiện hoặc thời điểm là kết luận được ngay SAI.'
      });
    });
    return steps;
  }

  function enrichMath(qMeta, rawItem, c) {
    const qText = stripTags(rawItem.question || qMeta.question_html || '');
    const solHtml = rawItem.solution || '';
    const solPlain = stripTags(solHtml);
    const topicText = qMeta.topic || rawItem.topic || 'Toán học 10';
    const kb = MATH_TOPIC_KB.find(x => x.match.test(topicText + ' ' + qText)) || MATH_TOPIC_KB[0];

    let steps = [];
    if (Array.isArray(rawItem.statements) && rawItem.statements.length) {
      // Check introductory context before a) in solHtml (e.g. "Sau 2 giờ: AB = 40...")
      const introM = solHtml.match(/^([\s\S]*?)(?=(?:<div[^>]*>)?\s*<b>\s*a\))/i);
      if (introM && stripTags(introM[1])) {
        steps.push({
          title: 'Bước nền: Tính toán các đại lượng cơ bản ban đầu',
          content: introM[1].trim(),
          reason: 'Quy đổi vận tốc–thời gian thành độ dài cạnh hoặc xác định các thông số chung trước khi kiểm chứng từng mệnh đề a, b, c, d.'
        });
      }
      steps = steps.concat(enrichPart2Statements(rawItem.statements, solHtml, 'math'));
    } else {
      const clauses = splitSolutionClauses(solHtml);
      steps = clauses.map((cl, idx) => {
        const info = inferStepTitleAndReason(cl, idx, 'math');
        return { title: info.title, content: cl, reason: info.reason };
      });
    }

    const wrongOpts = analyzeWrongOptions(rawItem.options, rawItem.answer, solPlain, 'math', qText + ' ' + solPlain);

    return {
      analysis: c.analysis || `Đề thuộc chủ đề <b>${topicText}</b> (mức độ: <i>${qMeta.difficulty || rawItem.level || 'Thông hiểu'}</i>). ${Array.isArray(rawItem.statements) ? 'Cần kiểm chứng tính Đúng/Sai độc lập cho cả 4 phát biểu a, b, c, d.' : (rawItem.options ? 'Yêu cầu tìm duy nhất 1 phương án đúng trong 4 lựa chọn A, B, C, D.' : 'Cần giải chặt chẽ theo từng bước và đối chiếu đúng đơn vị yêu cầu.')}`,
      knowledge: Object.assign({
        foundation: kb.foundation,
        conditions: kb.conditions,
        pattern: kb.pattern,
        idea: kb.idea
      }, c.knowledge || {}),
      reasoning_steps: (Array.isArray(c.reasoning_steps) && c.reasoning_steps.length) ? c.reasoning_steps : steps,
      wrong_options: (Array.isArray(c.wrong_options) && c.wrong_options.length) ? c.wrong_options : wrongOpts,
      alternative_methods: (Array.isArray(c.alternative_methods) && c.alternative_methods.length) ? c.alternative_methods : kb.alt,
      common_mistakes: (Array.isArray(c.common_mistakes) && c.common_mistakes.length) ? c.common_mistakes : kb.mistakes,
      takeaway: c.takeaway || kb.takeaway
    };
  }

  function enrichPhysics(qMeta, rawItem, c, auxData) {
    const qText = stripTags(rawItem.question || qMeta.question_html || '');
    const solHtml = rawItem.solution || '';
    const solPlain = stripTags(solHtml);

    // Match PHYSICS_TAGS / PHYSICS_HINTS if available
    const pMatch = String(qMeta.part || 'part1').match(/part(\d)/i);
    const pCode = pMatch ? `p${pMatch[1]}` : 'p1';
    const tagKey = `${qMeta.exam_code}-${pCode}-${qMeta.question_number || rawItem.id || 1}`;
    const tagsMap = (auxData && auxData.physicsTags) || root.PHYSICS_TAGS || {};
    const taxo = (auxData && auxData.physicsTaxo) || root.PHYSICS_TAXONOMY || {};
    const hintsMap = (auxData && auxData.physicsHints) || root.PHYSICS_HINTS || {};

    const tag = tagsMap[tagKey] || null;
    const hintObj = (tag && hintsMap[tag.dang]) || null;
    const misObj = (tag && taxo.misconceptions && taxo.misconceptions[tag.misconception]) || null;
    const lessonObj = (tag && taxo.lessons && taxo.lessons[String(tag.bai)]) || null;

    let steps = [];
    if (Array.isArray(rawItem.statements) && rawItem.statements.length) {
      const introM = solHtml.match(/^([\s\S]*?)(?=(?:<div[^>]*>)?\s*<b>\s*a\))/i);
      if (introM && stripTags(introM[1])) {
        steps.push({
          title: 'Bước nền: Đọc số liệu chuẩn từ đồ thị / hiện tượng',
          content: introM[1].trim(),
          reason: 'Xác định tọa độ điểm nút (vị trí đầu/cuối, vận tốc, thời gian) trước khi kiểm tra từng phát biểu.'
        });
      }
      steps = steps.concat(enrichPart2Statements(rawItem.statements, solHtml, 'physics'));
    } else {
      const clauses = splitSolutionClauses(solHtml);
      steps = clauses.map((cl, idx) => {
        const info = inferStepTitleAndReason(cl, idx, 'physics');
        return { title: info.title, content: cl, reason: info.reason };
      });
    }

    const wrongOpts = analyzeWrongOptions(rawItem.options, rawItem.answer, solPlain, 'physics', qText + ' ' + solPlain);
    const mistakes = [];
    if (misObj) {
      mistakes.push(`<b>Bẫy ${misObj.name}:</b> ${misObj.description}`);
    }
    if (/km\/h/i.test(qText)) {
      mistakes.push('Quên đổi tốc độ từ km/h sang m/s (chia 3,6) trước khi thay vào công thức gia tốc/quãng đường.');
    }
    if (/tổng hợp lực|định luật iii|lực căng/i.test(qText + ' ' + (qMeta.topic || ''))) {
      mistakes.push('Cộng đại số độ lớn lực như số thường thay vì cộng theo quy tắc vectơ hình bình hành; hoặc nhầm lực–phản lực tác dụng vào cùng một vật.');
    }
    if (!mistakes.length) {
      mistakes.push('Nhầm dấu của gia tốc $a$ và vận tốc $v$ khi chọn chiều dương, hoặc nhầm độ dịch chuyển $d$ với quãng đường $s$ khi vật đổi chiều.');
    }

    const tier1 = hintObj && hintObj.hints && hintObj.hints[0] ? hintObj.hints[0].content : '';
    const tier2 = hintObj && hintObj.hints && hintObj.hints[1] ? hintObj.hints[1].content : '';
    const tier3 = hintObj && hintObj.hints && hintObj.hints[2] ? hintObj.hints[2].content : '';

    const low = (qText + ' ' + (qMeta.topic || '')).toLowerCase();
    const defaultModel = /ném ngang|ném xiên/.test(low)
      ? 'Phân tách chuyển động ném thành 2 chuyển động độc lập: thẳng đều theo phương ngang $Ox$ ($a_x = 0$) và rơi tự do/biến đổi đều theo phương đứng $Oy$ ($a_y = g$).'
      : (/tổng hợp lực|cân bằng|định luật|mặt phẳng nghiêng|lực căng/.test(low)
        ? 'Mô hình chất điểm chịu tác dụng của các lực; hợp lực quyết định gia tốc theo Định luật II Newton $\\vec{F}_{hl} = m\\vec{a}$ (khi cân bằng thì $\\vec{F}_{hl} = \\vec{0}$).'
        : 'Mô hình chất điểm chuyển động thẳng; xét mối liên hệ giữa tọa độ/độ dịch chuyển $d$, vận tốc $v$, gia tốc $a$ và thời gian $t$.');

    return {
      resolvedTopic: (lessonObj && hintObj) ? `${lessonObj.short} • ${hintObj.name}` : (qMeta.topic || 'Vật lí 10'),
      analysis: c.analysis || (tier1 || `Bài toán khảo sát hiện tượng thuộc chuyên đề <b>${qMeta.topic || 'Vật lí 10'}</b>. Cần xác định đúng đại lượng vật lí đặc trưng và quy luật biến đổi theo thời gian hoặc tương tác lực.`),
      knowledge: Object.assign({
        given: extractPhysicsDataBlock(qText),
        model: defaultModel,
        frame: /đồ thị|trục|chiếu|chiều dương|tăng tốc|giảm tốc|phanh/.test(low)
          ? 'Chọn hệ quy chiếu gắn với mặt đất đứng yên, chiều dương là chiều chuyển động ban đầu (hoặc dọc mặt phẳng nghiêng), gốc thời gian lúc vật bắt đầu quá trình xét.'
          : 'Hệ quy chiếu quán tính gắn với mặt đất (hoặc trục tọa độ thích hợp theo đề bài).',
        lawBasis: tier2 || (/cộng vận tốc/.test(low)
          ? 'Áp dụng công thức cộng vận tốc vectơ $\\vec{v}_{13} = \\vec{v}_{12} + \\vec{v}_{23}$, sau đó dùng Pytago / lượng giác tùy góc giữa hai vectơ.'
          : 'Chọn công thức từ 4 hệ thức cơ bản của động học/động lực học khớp đúng với những đại lượng đã có và đại lượng cần tìm.'),
        sanityCheck: tier3 || 'Kiểm tra lại đơn vị SI (m, s, m/s, m/s², N), kiểm tra dấu đại số (±) và tính hợp lí thực tế của độ lớn vừa tính.'
      }, c.knowledge || {}),
      reasoning_steps: (Array.isArray(c.reasoning_steps) && c.reasoning_steps.length) ? c.reasoning_steps : steps,
      wrong_options: (Array.isArray(c.wrong_options) && c.wrong_options.length) ? c.wrong_options : wrongOpts,
      common_mistakes: (Array.isArray(c.common_mistakes) && c.common_mistakes.length) ? c.common_mistakes : mistakes,
      takeaway: c.takeaway || (tier3 || `Nắm chắc bản chất vectơ của vận tốc/gia tốc/lực và luôn kiểm tra điều kiện áp dụng trước khi thế số.`)
    };
  }

  function enrichEnglish(qMeta, rawItem, c) {
    const qRaw = String(rawItem.question || qMeta.question_html || '');
    const qPlain = stripTags(qRaw);
    const solHtml = rawItem.solution || '';
    const solPlain = stripTags(solHtml);
    const classifiedTopic = classifyEnglishTopic(qPlain, solPlain);

    // Extract translation & rule header from existing solution
    const transM = solPlain.match(/(?:Tạm dịch|Dịch nghĩa)\s*:\s*([\s\S]+)$/i);
    const transText = transM ? transM[1].trim() : 'Xác định ý nghĩa câu chứa chỗ trống (hoặc đoạn hội thoại/bài đọc) bằng cách gắn từ khóa ngữ cảnh ngay trước và sau vị trí cần điền.';

    const ruleM = solPlain.match(/([^.:💡📝]+):\s*([^💡]+)/i);
    const coreRule = ruleM ? `${ruleM[1].trim()}: ${ruleM[2].trim()}` : solPlain;

    const steps = [
      {
        title: 'Bước 1: Nhận diện dạng câu hỏi và dấu hiệu ngữ cảnh',
        content: `Câu hỏi thuộc dạng <b>${classifiedTopic}</b>. Quan sát các từ đứng ngay trước/sau chỗ trống (hoặc mệnh đề liền kề, liên từ nối) để khoanh vùng phạm vi kiến thức.`,
        reason: 'Trong đề Tiếng Anh 10 GDPT 2018, 80% dấu hiệu ngữ pháp/từ vựng nằm ngay trong phạm vi 2–4 từ kề trước và sau chỗ trống (hoặc từ chỉ thời gian của mệnh đề).'
      },
      {
        title: 'Bước 2: Áp dụng quy tắc / nghĩa cốt lõi',
        content: solHtml.replace(/<b>\s*💡\s*Tạm dịch:<\/b>[\s\S]*/i, '').trim() || coreRule,
        reason: 'Xác định cấu trúc cố định, thì động từ, từ loại hay mạch liên kết đoạn văn chính xác trước khi đọc các phương án bẫy.'
      },
      {
        title: `Bước 3: Đối chiếu 4 phương án và chốt đáp án ${rawItem.answer || ''}`,
        content: `So sánh nghĩa và cấu trúc ngữ pháp vừa xác định với các phương án để chọn <b>${rawItem.answer || ''}</b> và loại bỏ 3 phương án nhiễu.`,
        reason: 'Kiểm tra lại sự hòa hợp thì, số ít/nhiều, giới từ đi kèm và nghĩa logic cả câu sau khi điền.'
      }
    ];

    const wrongOpts = analyzeWrongOptions(rawItem.options, rawItem.answer, solPlain, 'english', qPlain + ' ' + solPlain);

    return {
      resolvedTopic: classifiedTopic,
      analysis: c.analysis || `Câu hỏi kiểm tra kỹ năng <b>${classifiedTopic}</b> trong chương trình Tiếng Anh 10 (Unit 4 / ôn tập tổng hợp).`,
      knowledge: Object.assign({
        translation: transText,
        vocabulary: /cụm động từ|từ vựng|đồng nghĩa|trái nghĩa|collocation|giới từ/i.test(classifiedTopic) ? coreRule : '',
        grammar: /ngữ pháp|thì|bị động|mệnh đề|liên từ|từ loại/i.test(classifiedTopic) ? coreRule : '',
        structure: /chèn câu|sắp xếp|đại từ|đọc hiểu/i.test(classifiedTopic) ? coreRule : ''
      }, c.knowledge || {}),
      reasoning_steps: (Array.isArray(c.reasoning_steps) && c.reasoning_steps.length) ? c.reasoning_steps : steps,
      wrong_options: (Array.isArray(c.wrong_options) && c.wrong_options.length) ? c.wrong_options : wrongOpts,
      common_mistakes: (Array.isArray(c.common_mistakes) && c.common_mistakes.length) ? c.common_mistakes : [
        'Chỉ dịch nghĩa từng từ rời rạc mà bỏ qua cụm động từ cố định (phrasal verb) hoặc giới từ đi kèm (collocation).',
        'Trong câu phối hợp thì While/When, nhầm hành động nền đang kéo dài (was/were + V-ing) với hành động ngắn cắt ngang (V2/V-ed).'
      ],
      takeaway: c.takeaway || `Ghi chú cấu trúc cốt lõi: ${coreRule}`
    };
  }

  function enrichLiterature(qMeta, rawItem, c) {
    const isPoem = qMeta.part === 'part1';
    const topicName = isPoem
      ? `Cảm nhận thơ: ${rawItem.work || 'Tác phẩm'} (${rawItem.author || 'Tác giả'})`
      : (rawItem.topic || qMeta.topic || 'Nghị luận xã hội');

    const steps = isPoem
      ? [
        {
          title: 'Bước 1: Mở đoạn — Dẫn dắt tác giả, tác phẩm & yêu cầu đề (0.5 đ)',
          content: `Nêu ngắn gọn tên bài thơ <b>${rawItem.work || ''}</b>, tác giả <b>${rawItem.author || ''}</b> và khái quát vẻ đẹp nội dung/nghệ thuật của đoạn trích trong 1–2 câu mở.`,
          reason: 'Đoạn văn 150 chữ cần vào thẳng trọng tâm ngay từ câu đầu tiên để không bị thừa chữ ở phần thân.'
        },
        {
          title: 'Bước 2: Phân tích tín hiệu nghệ thuật đặc sắc (1.5 đ)',
          content: (rawItem.keyArts || []).map(x => `• ${x}`).join('<br>') || 'Chỉ ra từ láy, biện pháp tu từ, nhịp điệu và tác dụng gợi hình, gợi cảm.',
          reason: 'Thơ không chỉ tóm tắt ý mà phải gọi đúng tên biện pháp nghệ thuật + trích dẫn từ ngữ đắt giá rồi giải mã hiệu quả thẩm mĩ.'
        },
        {
          title: 'Bước 3: Làm rõ mạch nội dung & tâm trạng chủ thể trữ tình (1.0 đ)',
          content: (rawItem.keyMeanings || []).map(x => `• ${x}`).join('<br>') || 'Làm rõ bức tranh thiên nhiên, con người và chiều sâu cảm xúc của tác giả.',
          reason: 'Liên kết hình thức nghệ thuật với thông điệp tình cảm để bài viết có chiều sâu cảm thụ.'
        },
        {
          title: 'Bước 4: Kết đoạn & Rà soát hình thức 150 chữ (1.5 đ diễn đạt/sáng tạo)',
          content: 'Khẳng định lại sức sống đoạn thơ bằng 1 câu đọng cảm xúc. Kiểm tra tuyệt đối KHÔNG xuống dòng giữa đoạn, độ dài khoảng 120–180 chữ.',
          reason: 'Ngắt xuống dòng giữa bài đoạn văn sẽ mất điểm Hình thức (0.5 đ) trong rubric chuẩn.'
        }
      ]
      : [
        {
          title: 'Bước 1: Mở đoạn — Nêu trực diện vấn đề nghị luận (0.5 đ)',
          content: `Giới thiệu thẳng vấn đề <b>${rawItem.topic || ''}</b> với thái độ/góc nhìn rõ ràng ngay câu mở đầu.`,
          reason: 'Giúp người chấm nhận ra ngay bạn xác định đúng trọng tâm nghị luận (ý nghĩa / tác hại / giải pháp).'
        },
        {
          title: 'Bước 2: Giải thích & Triển khai hệ thống luận điểm (1.5 đ)',
          content: (rawItem.keyIdeas || []).map(x => `• ${x}`).join('<br>') || 'Giải thích ngắn gọn khái niệm và nêu 2–3 luận điểm trả lời câu hỏi Vì sao / Như thế nào.',
          reason: 'Lí lẽ phải chặt chẽ, tránh hô khẩu hiệu chung chung không phân tích bản chất.'
        },
        {
          title: 'Bước 3: Đưa dẫn chứng thực tế tiêu biểu (1.0 đ)',
          content: (rawItem.suggestedEvidences || []).map(x => `• ${x}`).join('<br>') || 'Chọn 1–2 dẫn chứng thật, xác thực, ngắn gọn trong 1–2 câu.',
          reason: 'Dẫn chứng cụ thể biến lí lẽ trừu tượng thành lập luận thuyết phục và tăng điểm sáng tạo.'
        },
        {
          title: 'Bước 4: Kết đoạn — Bài học nhận thức & hành động (1.5 đ)',
          content: 'Rút ra bài học thiết thực cho bản thân học sinh THPT, giữ cấu trúc 1 đoạn văn duy nhất (~150 chữ).',
          reason: 'Tạo dư âm tích cực và chốt gọn mạch lập luận theo đúng dung lượng quy định.'
        }
      ];

    return {
      resolvedTopic: topicName,
      analysis: c.analysis || `Bài viết đoạn văn khoảng 150 chữ (thang điểm 5.0: Hình thức 0.5 • Trọng tâm 0.5 • Nội dung 2.5 • Diễn đạt 1.0 • Sáng tạo 0.5).`,
      reasoning_steps: (Array.isArray(c.reasoning_steps) && c.reasoning_steps.length) ? c.reasoning_steps : steps,
      common_mistakes: (Array.isArray(c.common_mistakes) && c.common_mistakes.length) ? c.common_mistakes : [
        'Tách thành nhiều đoạn (xuống dòng) làm mất trọn vẹn điểm Hình thức đoạn văn.',
        isPoem ? 'Chỉ kể lại nội dung đoạn thơ bằng văn xuôi mà quên chỉ tên biện pháp nghệ thuật & từ khóa thơ.' : 'Viết chung chung kiểu khẩu hiệu, thiếu dẫn chứng cụ thể hoặc bàn lan man sang khía cạnh khác.'
      ],
      takeaway: c.takeaway || (isPoem ? 'Công thức cảm thụ thơ: Trích hình ảnh/từ ngữ đắt → Gọi tên nghệ thuật → Phân tích tác dụng & cảm xúc.' : 'Công thức đoạn NLXH 150 chữ: Nêu vấn đề (1 câu) → Giải thích & Bàn luận (4–5 câu) → Dẫn chứng (1–2 câu) → Bài học (1 câu).')
    };
  }

  function lookupDeepEntry(qMeta, rawItem, auxData) {
    const id = String((qMeta && qMeta.public_id) || (rawItem && rawItem.libraryId) || '').trim();
    if (!id) return null;
    if (auxData && auxData.deepBank && auxData.deepBank[id]) return auxData.deepBank[id];
    const subj = (qMeta && qMeta.subject) || 'math';
    const bySubj = {
      math: root.DEEP_MATH_SOLUTIONS,
      physics: root.DEEP_PHYSICS_SOLUTIONS,
      english: root.DEEP_ENGLISH_SOLUTIONS,
      literature: root.DEEP_LITERATURE_SOLUTIONS
    };
    const store = bySubj[subj];
    if (store && store[id]) return store[id];
    if (root.SOLUTION_DEEP_BANK && root.SOLUTION_DEEP_BANK[id]) return root.SOLUTION_DEEP_BANK[id];
    return null;
  }

  function enrichModel(qMeta, rawItem, dbContent, auxData) {
    const c = dbContent || {};
    const item = rawItem || {};
    const subj = (qMeta && qMeta.subject) || 'math';
    const deep = lookupDeepEntry(qMeta, item, auxData);

    let enriched = {};
    if (subj === 'math') enriched = enrichMath(qMeta, item, c);
    else if (subj === 'physics') enriched = enrichPhysics(qMeta, item, c, auxData);
    else if (subj === 'english') enriched = enrichEnglish(qMeta, item, c);
    else if (subj === 'literature') enriched = enrichLiterature(qMeta, item, c);

    if (deep) {
      enriched = Object.assign({}, enriched, {
        resolvedTopic: deep.resolvedTopic || enriched.resolvedTopic,
        analysis: c.analysis || deep.analysis || enriched.analysis,
        knowledge: (c.knowledge && Object.keys(c.knowledge).length) ? c.knowledge : (deep.knowledge || enriched.knowledge),
        reasoning_steps: (Array.isArray(c.reasoning_steps) && c.reasoning_steps.length) ? c.reasoning_steps : (deep.reasoning_steps || enriched.reasoning_steps),
        wrong_options: (Array.isArray(c.wrong_options) && c.wrong_options.length) ? c.wrong_options : (deep.wrong_options || enriched.wrong_options),
        alternative_methods: (Array.isArray(c.alternative_methods) && c.alternative_methods.length) ? c.alternative_methods : (deep.alternative_methods || enriched.alternative_methods),
        common_mistakes: (Array.isArray(c.common_mistakes) && c.common_mistakes.length) ? c.common_mistakes : (deep.common_mistakes || enriched.common_mistakes),
        takeaway: c.takeaway || deep.takeaway || enriched.takeaway,
        casio_guide: c.casio_guide || deep.casio_guide || null,
        eng_meta: c.eng_meta || deep.eng_meta || null,
        lit_meta: c.lit_meta || deep.lit_meta || ((deep.line_analysis || deep.rubric || deep.upgrade_phrases) ? {
          line_analysis: deep.line_analysis || [],
          rubric: deep.rubric || [],
          upgrade_phrases: deep.upgrade_phrases || []
        } : null)
      });
    }

    const diagram = (root.SolutionDiagrams && typeof root.SolutionDiagrams.generateForQuestion === 'function')
      ? root.SolutionDiagrams.generateForQuestion(qMeta, item)
      : null;

    return Object.assign({}, enriched, { diagram });
  }

  root.SolutionPedagogy = {
    enrichModel
  };
})(typeof window !== 'undefined' ? window : globalThis);
