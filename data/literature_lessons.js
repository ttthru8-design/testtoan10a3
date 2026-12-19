/**
 * Heliora — Grade 10 Literature Learning Mode (11 Writing Craft Skills)
 * Tập trung phân tích lỗi — tư duy viết — luyện viết thực hành, không học vẹt văn mẫu.
 */
window.LITERATURE_LESSONS = [
  {
    id: "xay_dung_luan_diem",
    number: 1,
    title: "Xây dựng luận điểm",
    badge: "Nền tảng nghị luận",
    summary: "Cách biến một ý nghĩ chung chung thành luận điểm sắc gọn, có góc nhìn rõ ràng và có khả năng triển khai chứng minh.",
    corePrinciples: [
      "Luận điểm là một phán đoán rõ thái độ/góc nhìn, không phải lời kể lại sự việc hay câu khẩu hiệu chung chung.",
      "Mỗi đoạn văn thân bài chỉ nên gánh một luận điểm hạt nhân để phân tích đủ sâu.",
      "Luận điểm tốt trả lời rõ một trong ba câu hỏi: Bản chất là gì? Tại sao quan trọng? Hoặc giới hạn nằm ở đâu?"
    ],
    weakDraft: "Tự học rất tốt cho học sinh lớp 10. Nếu các bạn chịu khó tự học thì các bạn sẽ học giỏi hơn và đạt điểm cao. Học sinh ngày nay phải biết tự học mỗi ngày để tiến bộ hơn trong học tập và cuộc sống sau này.",
    errorAnalysis: [
      { issue: "Luận điểm quá mờ nhạt ('rất tốt')", detail: "Từ 'tốt' là đánh giá cảm tính chung chung, chưa chỉ ra tự học giúp ích cụ thể ở cơ chế tư duy nào." },
      { issue: "Lặp ý vòng quanh", detail: "Cả ba câu chỉ xoay quanh một nhận định 'học giỏi / tiến bộ' mà không phân tách được khía cạnh mới." },
      { issue: "Thiếu đường dẫn sang lý lẽ & dẫn chứng", detail: "Người đọc không thấy khung sườn cần chứng minh tiếp theo là gì." }
    ],
    upgradedVersion: "Trước hết, tinh thần tự học giúp học sinh chuyển từ trạng thái tiếp nhận thụ động sang làm chủ quá trình kiến tạo tri thức. Khi tự đặt câu hỏi, tự tra cứu và đối chiếu nhiều nguồn trước khi lên lớp, người học không chỉ nhớ lâu hơn mà còn hình thành năng lực giải quyết những bài toán mới ngoài sách giáo khoa. Nói cách khác, tự học biến kiến thức sách vở thành nội lực trí tuệ thật sự của mỗi cá nhân.",
    whyBetter: [
      "Câu chủ đề xác định rõ cơ chế tác động ('từ tiếp nhận thụ động sang làm chủ kiến tạo tri thức').",
      "Các câu sau phát triển sâu dần theo logic nhân — quả, không lặp lại ý mở đoạn.",
      "Mở sẵn khoảng không tự nhiên để đưa dẫn chứng thực tế ở bước kế tiếp."
    ],
    practicePrompt: "Viết một đoạn mở luận điểm (4–6 câu) giải thích vì sao sự lắng nghe thấu cảm lại quan trọng trong tình bạn tuổi học trò (tránh dùng cụm sáo rỗng 'rất tốt' hoặc 'vô cùng quan trọng').",
    practiceHint: "Thử bắt đầu bằng cơ chế tâm lý: khi được lắng nghe mà không bị phán xét vội, người nói sẽ... và tình bạn nhờ đó chuyển từ xã giao sang...",
    selfCheckCriteria: [
      "Có câu chủ đề nêu rõ cơ chế tác động của lắng nghe?",
      "Không lặp nguyên từ khóa chung chung ở cả đoạn?",
      "Độ dài gọn từ 70–130 chữ, diễn đạt sáng rõ?"
    ]
  },
  {
    id: "phan_tich_tho",
    number: 2,
    title: "Phân tích thơ",
    badge: "Đọc hiểu & Cảm thụ",
    summary: "Đi từ tín hiệu nghệ thuật (từ ngữ, nhịp, hình ảnh, tu từ) đến rung động thẩm mỹ thay vì diễn xuôi câu thơ.",
    corePrinciples: [
      "Không dịch thơ thành văn xuôi rồi thêm cụm 'rất hay và xúc động'.",
      "Phải chỉ đích danh tín hiệu ngôn từ: động từ, tính từ, thanh điệu, phép ngắt nhịp hoặc ẩn dụ/nhân hóa.",
      "Luôn hỏi hai tầng: Hình ảnh gợi bức tranh gì (gợi hình)? Và ẩn sau bức tranh đó là tâm trạng, thái độ gì của tác giả (gợi cảm)?"
    ],
    weakDraft: "Câu thơ 'Ngọn đèn đọc sách rung theo từng nhịp sắt / Chữ trên trang giấy nghiêng ngả nhớ nhà' nói lên rằng tác giả đang đọc sách trên tàu vào ban đêm và cảm thấy rất nhớ nhà. Nhà thơ dùng câu thơ rất hay để thể hiện nỗi buồn của mình khi đi xa quê hương.",
    errorAnalysis: [
      { issue: "Diễn xuôi nôm na", detail: "Chỉ kể lại nội dung chữ trên mặt giấy (đọc sách trên tàu, nhớ nhà) mà bỏ qua tín hiệu nghệ thuật 'rung theo nhịp sắt' và 'nghiêng ngả nhớ nhà'." },
      { issue: "Nhận xét cảm tính ('rất hay')", detail: "Không gọi tên thủ pháp chuyển đổi cảm giác / nhân hóa nét chữ." },
      { issue: "Bỏ sót nhịp điệu", detail: "Chưa phân tích cách nhịp rung vật lý hòa vào nhịp bồn chồn nội tâm." }
    ],
    upgradedVersion: "Cặp câu thơ bộc lộ nỗi nhớ quê thấm thía thông qua sự hòa quyện tinh tế giữa chuyển động vật lý và rung động tâm hồn. Hình ảnh ngọn đèn rung theo từng nhịp sắt tái hiện chân thực sự xóc nảy của toa tàu đêm, nhưng điểm sáng nghệ thuật lại rơi vào cụm động từ nhân hóa giàu sức gợi 'nghiêng ngả nhớ nhà'. Nỗi nhớ không đứng tách rời ngoài con chữ mà như thấm vào chính nét bút đang viết, khiến tâm trạng bồn chồn, xao xuyến của người đi xa trở nên hữu hình trên trang giấy.",
    whyBetter: [
      "Chỉ đích danh từ ngữ đắt giá ('rung theo từng nhịp sắt', 'nghiêng ngả nhớ nhà').",
      "Giải thích rõ hiệu ứng chuyển hóa từ vật lý (tàu chạy) sang tâm lý (nỗi nhớ hữu hình).",
      "Tránh hoàn toàn lời khen chung chung mà vẫn bật lên giá trị thẩm mỹ."
    ],
    practicePrompt: "Phân tích hai dòng thơ: \"Giọt mồ hôi rơi xuống hóa thành xanh thẫm / Cho chiều về bếp ấm khói rơm lan\" (5–7 câu), chú ý cách chuyển hóa hình ảnh và sắc màu.",
    practiceHint: "Chú ý động từ 'hóa thành' nối giữa 'giọt mồ hôi' (nhọc nhằn) với 'xanh thẫm' (cây lúa, sự sống) và cảm giác khứu giác/xúc giác ở 'bếp ấm khói rơm lan'.",
    selfCheckCriteria: [
      "Có trích dẫn chính xác tín hiệu từ ngữ/biện pháp tu từ?",
      "Có phân tích cả giá trị gợi hình lẫn gợi cảm?",
      "Không sa vào kể lại nội dung thô?"
    ]
  },
  {
    id: "phan_tich_nhan_vat",
    number: 3,
    title: "Phân tích nhân vật",
    badge: "Kỹ năng tự sự",
    summary: "Khám phá nhân vật qua hệ thống hành động, đối thoại, nội tâm và nghệ thuật đặt nhân vật vào tình huống thử thách.",
    corePrinciples: [
      "Nhân vật văn học không chỉ là danh sách các tính từ khen ngợi ('hiền lành, tốt bụng, chăm chỉ'), mà là con người sống động qua lựa chọn trong hoàn cảnh cụ thể.",
      "Quan sát bước ngoặt tâm lý hoặc chi tiết đối sánh với nhân vật phụ để thấy chiều sâu tính cách.",
      "Gắn phân tích phẩm chất với phương thức nghệ thuật xây dựng nhân vật (ngoại hình, cử chỉ, ngôn ngữ đối thoại, điểm nhìn)."
    ],
    weakDraft: "Ông Tư trong truyện rất yêu nghề và rất tốt bụng. Ông làm việc rất chăm chỉ ở ngõ Hạc. Khi Minh mang đồng hồ đến sửa, ông đã sửa giúp Minh suốt ba buổi tối mà lấy ít tiền. Ông Tư là một người thợ đáng kính trọng.",
    errorAnalysis: [
      { issue: "Liệt kê sự việc và dán nhãn tính từ", detail: "Dùng liên tiếp các từ 'rất yêu nghề', 'rất tốt bụng', 'rất chăm chỉ' nhưng chỉ tóm tắt lại cốt truyện." },
      { issue: "Chưa khai thác thế đối sánh", detail: "Bỏ qua chi tiết tiệm lớn ngoài phố khuyên mua đồ mới — yếu tố giúp phẩm chất ông Tư bật sáng." },
      { issue: "Bỏ quên nghệ thuật khắc họa", detail: "Chưa bình luận về cử chỉ 'tỉ mỉ gắp bánh răng nhỏ hơn hạt vừng' hay câu nói kết." }
    ],
    upgradedVersion: "Vẻ đẹp nhân cách ông Tư không được tác giả giới thiệu bằng lời khen trực tiếp mà tỏa sáng từ sự đối lập giữa thế giới thực dụng ngoài phố và tâm huyết lặng thầm trong hốc tiệm nhỏ. Nếu tiệm lớn chọn cách an toàn khi khuyên Minh mua máy điện tử mới, thì đôi tay gân guốc của ông Tư lại thức ba buổi tối để tiện từng trục đồng hồ cổ. Chi tiết ông chỉ nhận tiền công ngang bát phở và nâng niu 'nhịp thời gian của kỷ niệm' chứng tỏ người thợ già không sửa món đồ vật lý thuần túy mà đang giữ gìn sợi dây tình cảm cha con cho cậu học trò.",
    whyBetter: [
      "Đặt nhân vật vào thế đối sánh với tiệm ngoài phố để làm nổi bật lựa chọn nhân văn.",
      "Khai thác chi tiết hành động ('đôi tay gân guốc', 'ba buổi tối') và lời thoại đắt giá.",
      "Từ hành động cụ thể suy ra triết lý sống của nhân vật tự nhiên."
    ],
    practicePrompt: "Viết đoạn phân tích nhân vật bác gái trong đoạn trích ga Phủ Lý (5–7 câu), tập trung vào lý do bác nói 'nhà bác gói dư nhiều lắm'.",
    practiceHint: "Đừng chỉ khen bác gái 'nhân hậu'; hãy phân tích chi tiết 'áo len sờn cổ tay' (hoàn cảnh thật) đối chiếu với lời nói giảm giá trị quà (sự tinh tế bảo vệ lòng tự trọng của Dũng).",
    selfCheckCriteria: [
      "Có chỉ ra ít nhất 2 chi tiết cụ thể (cử chỉ, trang phục hoặc lời thoại)?",
      "Có lý giải động cơ tâm lý sâu xa đằng sau lời nói?",
      "Có nhận xét khéo léo về cách tác giả khắc họa nhân vật?"
    ]
  },
  {
    id: "phan_tich_chi_tiet",
    number: 4,
    title: "Phân tích chi tiết nghệ thuật",
    badge: "Đọc sâu văn bản",
    summary: "Biến một chi tiết tưởng chừng nhỏ bé thành chìa khóa mở ra tư tưởng và cấu trúc nghệ thuật của tác phẩm.",
    corePrinciples: [
      "Chi tiết nghệ thuật đắt giá luôn gánh từ hai chức năng trở lên: nối mạch cốt truyện, bộc lộ nhân vật, hoặc mang nghĩa biểu tượng chủ đề.",
      "Đặt chi tiết vào vị trí xuất hiện (đầu truyện — bước ngoặt — kết truyện) để thấy sự vận động ý nghĩa.",
      "Phân tích nghĩa đen (chức năng đời thực) trước rồi mới nâng lên nghĩa biểu tượng có căn cứ văn bản."
    ],
    weakDraft: "Chi tiết hộp phấn màu trong truyện rất hay và ý nghĩa. An đã mang hộp phấn ra vẽ cùng Thảo nên lớp 10A hoàn thành được bức tranh báo tường rất đẹp. Chi tiết này giúp các bạn yêu quý nhau hơn.",
    errorAnalysis: [
      { issue: "Chỉ tóm tắt công dụng cốt truyện", detail: "Mới nói hộp phấn giúp hoàn thành tranh báo tường, chưa lý giải được tính chất 'mòn gần nửa' và 'không tên'." },
      { issue: "Chưa đối chiếu hệ thống chi tiết", detail: "Quên đối chiếu hộp phấn bụi không tên với hộp màu nước đắt tiền bị hỏng vì mưa." }
    ],
    upgradedVersion: "Chi tiết hộp phấn pastel cũ nằm gọn trong chiếc hộp gỗ nắp trượt đóng vai trò bản lề giải mã cả tính cách nhân vật lẫn chủ đề truyện. Đặt bên hộp màu nước đắt tiền vừa bị mưa làm loang nhòe, hộp phấn mòn gần nửa và không nhãn hiệu tượng trưng cho năng lực thực chất được rèn giũa từ sự giản dị, kiên trì. Không dừng ở việc cứu nguy kỹ thuật cho bức tranh trên giấy nhám, việc An đặt hộp phấn lên bàn còn đánh dấu bước vượt qua mặc cảm tự ti để dũng cảm hòa chung sắc màu riêng vào tập thể lớp 10A.",
    whyBetter: [
      "Giải thích đủ 3 tầng: vị trí mở nút cốt truyện + tương phản vật liệu + ẩn dụ tâm lý.",
      "Chứng minh chặt chẽ từ từng từ ngữ miêu tả vật ('mòn gần nửa', 'hộp gỗ cũ')."
    ],
    practicePrompt: "Phân tích ý nghĩa chi tiết 'ngọn đèn dầu trên bến đò cũ' (5–6 câu), làm rõ sự chuyển biến từ ánh sáng vật lý sang ánh sáng tình người.",
    practiceHint: "So sánh với 'đèn cao áp trên cầu mới', nhớ lại hoàn cảnh chiếc đèn xuất hiện trong đêm mưa tháng Chạp.",
    selfCheckCriteria: [
      "Phân tích được cả nghĩa thực và nghĩa biểu tượng?",
      "Đặt chi tiết trong thế tương quan với hình ảnh khác trong truyện?"
    ]
  },
  {
    id: "viet_doan_nghi_luan",
    number: 5,
    title: "Viết đoạn văn nghị luận",
    badge: "Kỹ năng trọng tâm 150–200 chữ",
    summary: "Tổ chức một đoạn văn 150–200 chữ đúng một chỉnh thể duy nhất: trúng trọng tâm, đủ ý, không xuống dòng tùy tiện và giữ nhịp chặt chẽ.",
    corePrinciples: [
      "Đoạn văn chỉ bắt đầu bằng lùi đầu dòng (hoặc câu mở) và kết thúc bằng dấu chấm xuống dòng — tuyệt đối không tách thành nhiều đoạn nhỏ khi đề yêu cầu viết ĐOẠN VĂN.",
      "Dùng khoảng 10–15% dung lượng cho câu mở đoạn, 70% cho lý lẽ + phân tích dẫn chứng + lật vấn đề ngắn, và 15% cho câu kết nâng tầm.",
      "Ưu tiên một dẫn chứng tiêu biểu phân tích trúng đích hơn là kể lể năm bảy cái tên lướt qua."
    ],
    weakDraft: "Kiên nhẫn là đức tính rất cần thiết cho học sinh.\n\nVì khi chúng ta kiên nhẫn, ta sẽ làm bài tập khó không bỏ cuộc. Ví dụ như Edison thử hàng nghìn lần mới tạo ra bóng đèn.\n\nVì vậy các bạn học sinh cần rèn sự kiên nhẫn mỗi ngày.",
    errorAnalysis: [
      { issue: "Sai hình thức đoạn văn", detail: "Tự ý xuống dòng tách thành 3 đoạn rời rạc, vi phạm quy tắc đoạn văn 150–200 chữ." },
      { issue: "Quá ngắn, hời hợt (47 chữ)", detail: "Thiếu giải thích khái niệm, chưa phân tích lý do trong bối cảnh hiện đại và đưa ví dụ sáo mòn không phân tích." },
      { issue: "Chuyển ý gãy", detail: "Bắt đầu câu bằng 'Vì khi...', 'Vì vậy...' khiến mạch văn rời rạc." }
    ],
    upgradedVersion: "Giữa nhịp sống ưa chuộng tốc độ tức thì, sự kiên nhẫn chính là năng lực nền tảng giúp học sinh biến tri thức bề mặt thành hiểu biết sâu sắc. Kiên nhẫn không phải sự chờ đợi thụ động, mà là khả năng giữ vững nhịp độ rèn luyện có phương pháp trước những nhiệm vụ đòi hỏi thời gian tích lũy. Khi viết một bài văn hay giải một bài toán khó, chính sự bền bỉ đi đến cùng với các lần tự sửa lỗi mới giúp tư duy thực sự trưởng thành. Thậm chí trong quá trình nghiên cứu khoa học kỹ thuật học đường, không ít nhóm học sinh lớp Mười từng phải thử nghiệm lại mô hình hàng chục lần thất bại mới đạt kết quả như ý. Trái lại, tâm lý nóng vội muốn hái quả nhanh dễ khiến người trẻ bỏ cuộc nửa chừng hoặc tìm đến giải pháp chép sẵn thiếu trung thực. Vì vậy, học cách chia nhỏ mục tiêu và kiên trì hoàn thiện từng bước mỗi ngày chính là chìa khóa tạo nên bản lĩnh học tập vững vàng.",
    whyBetter: [
      "Giữ trọn 1 khối đoạn văn liền mạch (~185 chữ), cấu trúc Mở — Thân — Kết trong một chỉnh thể.",
      "Có giải thích phân biệt 'chờ thụ động' với 'bền bỉ có phương pháp', có dẫn chứng gần lứa tuổi và phản đề cân bằng."
    ],
    practicePrompt: "Viết lại một đoạn văn hoàn chỉnh (~160–200 chữ, KHÔNG xuống dòng) bàn về tác hại của thói quen 'đọc lướt, kết luận vội' trên mạng xã hội.",
    practiceHint: "Kiểm tra số chữ đạt ~160–200 chữ và đảm bảo 0 ký tự xuống dòng.",
    selfCheckCriteria: [
      "Chỉ có đúng 1 đoạn văn duy nhất?",
      "Có câu chủ đề, lý lẽ, ít nhất 1 dẫn chứng/phản đề và câu kết?",
      "Dung lượng nằm gọn trong vùng mục tiêu 150–200 chữ?"
    ]
  },
  {
    id: "mo_bai",
    number: 6,
    title: "Mở bài",
    badge: "Thu hút & Chính xác",
    summary: "Cách vào bài tự nhiên, đặt đúng trọng tâm đề bài chỉ trong 3–5 câu, tránh công thức sáo rỗng 'Trong cuộc sống hiện nay...'.",
    corePrinciples: [
      "Mở bài phải hoàn thành hai việc: (1) Gợi mở bối cảnh/vấn đề hấp dẫn; (2) Gọi tên chính xác vấn đề nghị luận hoặc tác phẩm/tác giả.",
      "Tránh các khuôn mẫu sáo cũ như 'Từ xưa đến nay...', 'Ai trong chúng ta cũng biết rằng...', 'Văn học là tấm gương phản ánh hiện thực...'.",
      "Hai kiểu mở bài an toàn mà ấn tượng cho lớp 10: Vào trực tiếp bằng nghịch lý đời sống, hoặc đi từ một chi tiết tiêu biểu của tác phẩm."
    ],
    weakDraft: "Trong cuộc sống hiện nay, có rất nhiều phẩm chất đáng quý giúp con người thành công. Một trong những phẩm chất quan trọng nhất mà ai cũng cần có đó chính là tư duy độc lập. Dưới đây em xin bàn luận về tư duy độc lập của người trẻ.",
    errorAnalysis: [
      { issue: "Công thức nhàm chán ('Trong cuộc sống hiện nay... Một trong những...')", detail: "Có thể lắp bất kỳ đề tài nào vào mà câu văn không hề thay đổi, không tạo sắc thái riêng." },
      { issue: "Mở bài nặng tính thông báo ('Dưới đây em xin...')", detail: "Làm bài văn khô cứng, kém tự nhiên." }
    ],
    upgradedVersion: "Chỉ với một cú chạm màn hình, học sinh hôm nay có thể tiếp cận hàng nghìn lời giải hay bài bình luận có sẵn về bất kỳ chủ đề nào. Thế nhưng, giữa biển thông tin đồng dạng ấy, điều giúp người trẻ không trở thành bản sao mờ nhạt của số đông lại nằm ở năng lực tư duy độc lập và tinh thần dám đặt câu hỏi có căn cứ.",
    whyBetter: [
      "Dùng bối cảnh quen thuộc ngay bây giờ (một cú chạm màn hình -> thông tin đồng dạng) để tạo lực bật cho vấn đề.",
      "Chốt thẳng vào trọng tâm đề bài ở câu thứ hai chỉ bằng chưa đầy 70 chữ, hoàn toàn tự nhiên."
    ],
    practicePrompt: "Viết một mở bài (3–4 câu) cho đề: 'Phân tích tình huống truyện Cuộc gặp gỡ dưới mái hiên mưa tháng Sáu' (tránh mở đầu bằng 'Truyện ngắn là một thể loại...').",
    practiceHint: "Thử bắt đầu bằng vai trò nén lò xo tâm lý của một cơn mưa bất chợt, rồi giới thiệu tên truyện và tình huống hai người bạn gặp lại.",
    selfCheckCriteria: [
      "Không dùng công thức sáo mòn?",
      "Gọi đúng tên văn bản / tình huống trung tâm của đề?",
      "Ngắn gọn 3–5 câu, không kể dài dòng?"
    ]
  },
  {
    id: "ket_bai",
    number: 7,
    title: "Kết bài",
    badge: "Lắng đọng & Mở rộng",
    summary: "Đóng lại bài viết bằng sự đúc kết sáng suốt và dư âm gợi nghĩ, tránh chỉ lặp lại mở bài hoặc hô khẩu hiệu.",
    corePrinciples: [
      "Kết bài giỏi không chép lại nguyên văn các luận điểm thân bài theo kiểu 'Như vậy qua các ý trên...'.",
      "Chuyển từ phân tích cụ thể về nhận thức bản thân hoặc tầm nhìn tương lai một cách chân thành.",
      "Tránh kết bằng chuỗi mệnh lệnh giáo điều: 'Mọi người hãy cố gắng... các bạn trẻ cần phải ra sức...'."
    ],
    weakDraft: "Tóm lại, bài thơ Lá thư viết trên toa tàu đêm rất hay và ý nghĩa. Bài thơ cho ta thấy nỗi nhớ nhà của tác giả. Qua bài thơ, chúng ta hãy yêu quê hương mình hơn và cố gắng học tập thật giỏi để xây dựng đất nước.",
    errorAnalysis: [
      { issue: "Sáo rỗng & lặp từ ('rất hay', 'rất ý nghĩa')", detail: "Khái quát hời hợt, không phản ánh được dấu ấn nghệ thuật riêng của toa tàu đêm hay lá thư chưa gửi." },
      { issue: "Kết bài hô khẩu hiệu lạc nhịp", detail: "Đột ngột nhảy sang 'xây dựng đất nước' vốn không phải trọng tâm trực tiếp của thi phẩm." }
    ],
    upgradedVersion: "Khi đoàn tàu tiến gần ánh bình minh thành phố, lá thư chưa gửi được cất sâu vào ngăn cặp đã khép lại bài thơ bằng một dư âm ấm áp. Hành trình trưởng thành nào cũng đòi hỏi những chuyến rời bến, nhưng chính ký ức quê hương và tình thương lặng lẽ của gia đình mới là ngọn lửa bền bỉ giúp tuổi trẻ đi xa mà không đánh mất cội nguồn của mình.",
    whyBetter: [
      "Mượn chính hình ảnh kết của bài thơ (lá thư cất vào ngăn cặp, ngọn lửa ấm) để khép lại trọn vòng tròn thẩm mỹ.",
      "Giọng văn tự nhiên, đọng lại suy tư mà không hô khẩu hiệu gượng ép."
    ],
    practicePrompt: "Viết lại một đoạn kết bài (3–4 câu) cho đề: 'Giá trị của sự kiên nhẫn đối với học sinh THPT', tuyệt đối không dùng cụm 'Hãy cố gắng' hay 'Chúng ta cần phải...'.",
    practiceHint: "Mượn hình ảnh chuyển động chậm mà vững chắc (ví dụ: rễ cây bám sâu trước khi vươn tán) để gợi mở hành trình từng ngày.",
    selfCheckCriteria: [
      "Có sự chuyển hóa từ nội dung phân tích thành thông điệp sâu lắng?",
      "Không hô khẩu hiệu sáo rỗng hay lặp nguyên văn mở bài?"
    ]
  },
  {
    id: "lien_ket_doan",
    number: 8,
    title: "Liên kết đoạn",
    badge: "Mạch lạc bài văn",
    summary: "Kết nối các đoạn văn trong bài nghị luận sao cho ý sau nối tiếp tự nhiên ý trước bằng cầu nối ngữ nghĩa, không lạm dụng 'Thứ nhất, thứ hai'.",
    corePrinciples: [
      "Liên kết sâu tốt nhất là liên kết logic ý nghĩa: lấy hạt nhân cuối đoạn trước làm bệ phóng cho câu đầu đoạn sau.",
      "Chỉ dùng từ nối hình thức ('Tuy nhiên', 'Bên cạnh đó', 'Từ thực tế ấy') đúng quan hệ logic (tăng tiến, chuyển hướng, đối lập), tránh xếp hàng cứng nhắc 'Đầu tiên — Tiếp theo — Cuối cùng'.",
      "Trong bài văn ~500 chữ có 4–5 đoạn, mỗi chuyển đoạn phải giúp người đọc biết đang đi sang chặng nào (Giải thích -> Chứng minh -> Bàn luận giới hạn -> Bài học)."
    ],
    weakDraft: "Đoạn A: ...Tập trung sâu giúp học sinh hiểu sâu bản chất môn học hơn.\n\nĐoạn B: Tiếp theo, có rất nhiều bạn học sinh vừa học vừa xem điện thoại khiến điểm số đi xuống...",
    errorAnalysis: [
      { issue: "Chuyển ý bằng liên từ đơn giản ('Tiếp theo') dù quan hệ đang chuyển sang đối lập", detail: "Đoạn A nói mặt tích cực, Đoạn B chuyển sang mặt trái/thực trạng đáng lo, phải dùng quan hệ đối lập hoặc cảnh báo mới khớp logic." },
      { issue: "Đứt gãy câu chủ đề", detail: "Đoạn B bắt đầu ngay bằng hiện tượng 'có rất nhiều bạn...' mà thiếu cầu nối dẫn từ chiều sâu nhận thức sang nguy cơ phân mảnh." }
    ],
    upgradedVersion: "Đoạn A: ...Chỉ khi giữ được sự tĩnh lặng để tư duy liên tục, kiến thức sách vở mới kết tinh thành năng lực giải quyết vấn đề lâu dài.\n\nĐoạn B: Tuy nhiên, chính năng lực quý giá ấy lại đang bị bào mòn từng ngày bởi thói quen đa nhiệm bề mặt trong môi trường số. Không ít học sinh giữ cuốn vở trước mặt nhưng ánh mắt lại liên tục nhảy sang thông báo video ngắn...",
    whyBetter: [
      "Cụm từ hồi chỉ 'chính năng lực quý giá ấy' móc trực tiếp vào ý cuối đoạn A.",
      "Liên từ 'Tuy nhiên' đánh dấu rành mạch bước chuyển sang phân tích rào cản/phản đề."
    ],
    practicePrompt: "Viết hai câu kết đoạn trước và hai câu mở đoạn sau để nối từ ý 'Lợi ích của việc dám đặt câu hỏi' sang ý 'Ranh giới phân biệt với thói cãi bướng, đa nghi'.",
    practiceHint: "Dùng cầu nối chuyển hướng kiểu nhượng bộ — khẳng định: 'Song...', 'Tuy nhiên, đề cao tinh thần hoài nghi khoa học không đồng nghĩa với...'",
    selfCheckCriteria: [
      "Có sự lặp/thay thế khái niệm cốt lõi hoặc hồi chỉ rõ ràng giữa hai đoạn?",
      "Từ nối khớp đúng quan hệ chuyển hướng đối lập/mở rộng?"
    ]
  },
  {
    id: "dan_chung",
    number: 9,
    title: "Dẫn chứng",
    badge: "Thuyết phục có căn cứ",
    summary: "Chọn lọc, cắt tỉa và phân tích dẫn chứng vừa đủ để chứng minh luận điểm — tránh kể lể tiểu sử hay bịa số liệu.",
    corePrinciples: [
      "Một dẫn chứng sống gồm 3 bước gọn: Nêu đúng đối tượng/tình huống -> Chỉ rõ hành động then chốt -> Bình luận móc lại vào luận điểm (vì sao chi tiết đó chứng minh được ý của em).",
      "Không bao giờ bịa con số thống kê giả ('Theo khảo sát 92% học sinh...') hay gắn tên nhân vật vào câu chuyện không có thật.",
      "Trong nghị luận văn học, dẫn chứng chính là câu thơ/chi tiết truyện trích chính xác; trong nghị luận xã hội, ưu tiên nhân vật, sự kiện công chúng quen thuộc hoặc trải nghiệm học đường phổ biến có thật."
    ],
    weakDraft: "Lòng kiên nhẫn giúp chúng ta thành công. Ví dụ như nhà bác học Thomas Edison sinh năm 1847 ở Mỹ, hồi nhỏ ông từng bị cho là chậm hiểu nhưng mẹ ông vẫn dạy ông học, sau này ông phát minh ra rất nhiều thứ như máy hát, bóng đèn dây tóc. Ông là tấm gương sáng cho ta noi theo.",
    errorAnalysis: [
      { issue: "Kể tiểu sử dài dòng lạc trọng tâm", detail: "Năm sinh, tuổi thơ bị chê chậm hiểu, danh sách các phát minh... không phục vụ trực tiếp cho cơ chế của lòng kiên nhẫn." },
      { issue: "Thiếu câu bình luận kết nối", detail: "Chưa giải thích cách ông coi mỗi lần thất bại là một bước loại trừ phương án sai." }
    ],
    upgradedVersion: "Chính sự kiên trì tìm kiếm quy luật sau mỗi lần thất bại mới biến thử nghiệm thành phát minh. Nhà sáng chế Thomas Edison khi đi tìm vật liệu làm dây tóc bóng đèn đã bền bỉ ghi chép và sàng lọc qua hàng nghìn mẫu thử bất thành; thay vì bỏ cuộc, ông coi mỗi kết quả chưa đạt là dữ liệu giúp thu hẹp phạm vi tìm kiếm. Điều khiến tấm gương ấy có sức thuyết phục không nằm ở danh tiếng, mà ở thái độ kiên nhẫn rút kinh nghiệm có phương pháp trước sai lầm.",
    whyBetter: [
      "Cắt bỏ hoàn toàn chi tiết tiểu sử thừa.",
      "Giữ đúng 1 sự kiện trọng tâm và thêm 1 câu bình luận soi sáng bản chất luận điểm."
    ],
    practicePrompt: "Chọn một dẫn chứng thực tế phù hợp (hoặc hiện tượng quen thuộc trong lớp học/đời sống văn hóa) để minh họa cho ý 'Hòa nhập mà không đánh mất nét riêng' (4–5 câu, nhớ có câu bình luận nối lại luận điểm).",
    practiceHint: "Không kể lể dài dòng quá 2 câu về sự kiện; dành ít nhất 1–2 câu cuối trả lời 'Điều đó chứng minh gì cho vấn đề bàn luận?'.",
    selfCheckCriteria: [
      "Dẫn chứng ngắn gọn, xác thực, không bịa số liệu?",
      "Có lời bình phân tích liên kết chặt với luận điểm?"
    ]
  },
  {
    id: "phan_bien",
    number: 10,
    title: "Phản biện & Bàn luận mở rộng",
    badge: "Tư duy phản biện",
    summary: "Biết nhìn vấn đề hai chiều để lập luận không rơi vào cực đoan một chiều, đồng thời giữ chính kiến sáng rõ.",
    corePrinciples: [
      "Một luận đề nghị luận hiếm khi tuyệt đối 100%: luôn có ranh giới giữa đức tính tích cực và biểu hiện biến tướng (tự tin vs kiêu ngạo, bao dung vs dễ dãi, đọc chậm vs chậm tiến độ).",
      "Phản biện có hai mũi: (1) Phê phán biểu hiện lệch lạc trái ngược; (2) Tự đặt ngoại lệ/giới hạn cho chính quan điểm của mình.",
      "Phản biện để làm quan điểm thêm vững vàng và nhân văn chứ không để phủ định hoàn toàn điều mình vừa chứng minh."
    ],
    weakDraft: "Vì vậy đọc chậm luôn luôn đúng trong mọi hoàn cảnh, còn đọc nhanh hoàn toàn có hại và người trẻ không bao giờ nên đọc lướt tin tức gì cả.",
    errorAnalysis: [
      { issue: "Tuyệt đối hóa một chiều ('luôn luôn', 'không bao giờ')", detail: "Mâu thuẫn với thực tế khi con người vẫn cần đọc lướt để sàng lọc nguồn tài liệu trước khi chọn bài đọc sâu." },
      { issue: "Thiếu chiều sâu biện chứng", detail: "Dễ bị người phản biện bắt bẻ chỉ bằng một tình huống đọc nhanh tìm thông tin khẩn cấp." }
    ],
    upgradedVersion: "Tuy nhiên, đề cao giá trị của đọc chậm không có nghĩa là quay lưng với kỹ năng đọc lướt hay từ chối tốc độ của công nghệ. Khi cần tìm kiếm nhanh văn bản tham khảo hoặc nắm bắt tin tức thời sự khẩn cấp, việc quét thông tin giúp tiết kiệm đáng kể thời gian. Điều đáng phê phán chỉ là khi thói quen lướt nhanh biến thành thái độ tiếp nhận duy nhất khiến chúng ta đánh mất khả năng dừng lại suy ngẫm trước những vấn đề phức tạp.",
    whyBetter: [
      "Thừa nhận vai trò hợp lý của đọc nhanh trong đúng bối cảnh (sàng lọc dữ liệu).",
      "Khoanh vùng chính xác đối tượng cần phê phán, làm lập luận vừa khách quan vừa sắc bén."
    ],
    practicePrompt: "Viết một đoạn phản biện mở rộng (4–5 câu) cho vấn đề: 'Can đảm thay đổi và bước ra khỏi vùng an toàn' (nêu rõ ranh giới để không biến thành liều lĩnh bồng bột).",
    practiceHint: "Cấu trúc gợi ý: 'Tuy vậy, dám bước ra khỏi vùng an toàn không đồng nghĩa với... (liều lĩnh mù quáng / bỏ ngang thiếu trách nhiệm)... Ngược lại, cũng cần tỉnh táo phê phán tâm lý an phận...'",
    selfCheckCriteria: [
      "Tránh các từ cực đoan 100% ('luôn luôn', 'tất cả mọi người')?",
      "Đặt ra được ranh giới hợp lý giữa giá trị thật và sự biến tướng?"
    ]
  },
  {
    id: "dien_dat_dung_tu",
    number: 11,
    title: "Diễn đạt và dùng từ",
    badge: "Trong sáng & Chính xác",
    summary: "Chữa các lỗi lặp từ, dùng từ sai sắc thái, câu thiếu chủ ngữ hoặc câu văn rườm rà; ưu tiên sự tự nhiên, chính xác hơn phô trương chữ nghĩa.",
    corePrinciples: [
      "Một từ hay là một từ ĐÚNG nghĩa, ĐÚNG sắc thái và kết hợp hài hòa với từ đứng cạnh — không ghép các từ Hán Việt kêu to nhưng tối nghĩa.",
      "Cắt bỏ phần đệm rườm rà ('những cái mà...', 'một cách rất chi là...', 'càng ngày càng tăng lên hơn nữa').",
      "Đọc thầm thành tiếng câu vừa viết: hễ thấy câu quá 35–40 chữ hoặc hết hơi vẫn chưa thấy động từ chính, hãy tách làm hai câu."
    ],
    weakDraft: "Qua tác phẩm trên đã cho chúng ta thấy được vẻ đẹp tuyệt mỹ vô song của bác gái khi trao cho Dũng gói xôi một cách rất chi là nhân ái và bác gái là một người cực kỳ có tấm lòng nhân hậu.",
    errorAnalysis: [
      { issue: "Câu thiếu chủ ngữ do cấu trúc 'Qua... đã cho...'", detail: "Cụm 'Qua tác phẩm trên' là trạng ngữ, nên phía sau bị khuyết chủ ngữ chính." },
      { issue: "Dùng từ quá đà sai sắc thái ('tuyệt mỹ vô song', 'cực kỳ')", detail: "Bác gái là người lao động bình dị; từ 'tuyệt mỹ vô song' chỉ hợp miêu tả kỳ quan hay mỹ nhân cổ điển, gây vênh phong cách." },
      { issue: "Khẩu ngữ rườm rà & lặp từ ('một cách rất chi là', lặp 'bác gái')", detail: "Làm câu văn nặng nề, thiếu chuẩn mực văn viết." }
    ],
    upgradedVersion: "Tác phẩm đã khắc họa thành công vẻ đẹp mộc mạc mà sâu sắc của bác gái qua cử chỉ trao gói xôi ấm đầy tinh tế. Không cần lời hoa mỹ, tấm lòng nhân hậu của người phụ nữ lao động ấy hiện lên tự nhiên và sưởi ấm cả chuyến tàu đêm.",
    whyBetter: [
      "Khắc phục lỗi thiếu chủ ngữ bằng cách bỏ từ 'Qua' hoặc đổi thành chủ ngữ 'Tác phẩm'.",
      "Thay 'tuyệt mỹ vô song' bằng tính từ đúng sắc thái bình dị ('mộc mạc mà sâu sắc').",
      "Tách câu dài rối thành hai câu ngắn gọn, sáng nghĩa."
    ],
    practicePrompt: "Chữa lỗi câu sau sao cho đúng ngữ pháp, gọn và giữ đúng sắc thái văn học: \"Thông qua bài thơ Mùa gặt trên sườn núi đá đã thể hiện vô cùng cực kỳ sâu sắc vẻ đẹp lộng lẫy kiêu sa của người nông dân lao động vất vả.\"",
    practiceHint: "Chú ý: (1) Sửa lỗi 'Thông qua... đã thể hiện...'; (2) Bỏ cụm thừa 'vô cùng cực kỳ'; (3) Thay 'lộng lẫy kiêu sa' (sai sắc thái với người nông dân vùng núi) bằng từ hợp hơn (khỏe khoắn, bình dị, kiên cường...).",
    selfCheckCriteria: [
      "Đã sửa dứt điểm lỗi thiếu chủ ngữ ở 'Thông qua... đã...'?",
      "Đã loại bỏ khẩu ngữ/từ thừa và điều chỉnh sắc thái tính từ phù hợp người lao động?"
    ]
  }
];
