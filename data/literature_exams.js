// data/literature_exams.js
// Ngân hàng đề ôn luyện KTTX 4 - Môn Ngữ Văn 10 (Chuẩn Ma trận kiểm tra 45 phút)
// Viết 1 (5.0đ): Cảm nhận đoạn thơ Trữ tình hiện đại (~150 chữ)
// Viết 2 (5.0đ): Bàn về Ý nghĩa / Tác hại / Giải pháp của một Vấn đề xã hội (~150 chữ)

window.LITERATURE_EXAM_DATA = [
  {
    code: "4001",
    title: "ĐỀ ÔN LUYỆN KTTX 4 - NGỮ VĂN 10 (MÃ ĐỀ 4001)",
    timeMinutes: 45,
    subject: "literature",
    part1: {
      id: 1,
      libraryId: "183897",
      type: "cam_nhan_tho",
      title: "CÂU 1 (5.0 ĐIỂM) - CẢM NHẬN ĐOẠN THƠ TRỮ TÌNH HIỆN ĐẠI",
      author: "Hàn Mặc Tử",
      work: "Mùa xuân chín",
      prompt: "Viết một đoạn văn (khoảng 150 chữ) ghi lại cảm nhận của anh/chị về đoạn thơ sau trong bài thơ 'Mùa xuân chín' của Hàn Mặc Tử:",
      poem: `Trong làn nắng ửng: khói mơ tan,
Đôi mái nhà tranh lấm tấm vàng.
Sột soạt gió trêu tà áo biếc,
Trên giàn thiên lí. Bóng xuân sang.

Sóng cỏ xanh tươi gợn tới trời
Bao cô thôn nữ hát trên đồi;
- Ngày mai trong đám xuân xuân ấy,
Có kẻ theo chồng bỏ cuộc chơi...`,
      keyArts: [
        "Từ láy tượng hình, tượng thanh độc đáo ('lấm tấm', 'sột soạt')",
        "Nghệ thuật nhân hóa hóm hỉnh ('gió trêu tà áo biếc')",
        "Hình ảnh thơ căng tràn sức sống ('sóng cỏ xanh tươi gợn tới trời')",
        "Nhịp thơ ngập ngừng, lắng sâu chuyển từ cảnh sang tâm trạng ở hai câu cuối"
      ],
      keyMeanings: [
        "Khung cảnh mùa xuân miền thôn dã tươi thắm, rực rỡ, say đắm lòng người",
        "Tâm trạng bâng khuâng, tiếc nuối kín đáo của nhà thơ trước bước đi của thời gian và tuổi trẻ"
      ],
      sampleParagraph: "Trong bài thơ 'Mùa xuân chín', Hàn Mặc Tử đã vẽ nên một bức tranh xuân tuyệt mỹ đồng thời gửi gắm niềm bâng khuâng kín đáo trước bước đi vội vã của thời gian. Bằng ngòi bút tài hoa và thị giác tinh tế, thi nhân mở ra một không gian ngập tràn sắc xuân với làn 'nắng ửng', khói sương mờ ảo cùng 'đôi mái nhà tranh lấm tấm vàng'. Nghệ thuật nhân hóa 'gió trêu tà áo biếc' kết hợp từ láy 'sột soạt' khiến cảnh vật trở nên có hồn, sinh động lạ thường. Sắc xuân không chỉ đọng lại ở cảnh vật mà còn bừng nở trong lòng người với 'sóng cỏ xanh tươi' và tiếng hát trong trẻo của các cô thôn nữ. Tuy nhiên, đằng sau vẻ náo nức ấy là nhịp thơ chùng xuống với nỗi niềm tiếc nuối: 'Ngày mai trong đám xuân xuân ấy / Có kẻ theo chồng bỏ cuộc chơi'. Sự chuyển biến từ niềm say mê thiên nhiên sang nỗi hoài niệm đã khắc sâu quy luật tàn phai của tuổi trẻ. Đoạn thơ là tiếng lòng tha thiết, nhắc nhở ta biết trân quý từng khoảnh khắc tươi đẹp của cuộc đời."
    },
    part2: {
      id: 2,
      libraryId: "940356",
      type: "nghi_luan_xa_hoi",
      focus: "y_nghia", // Ý nghĩa
      focusLabel: "BÀN VỀ Ý NGHĨA",
      topic: "Ý nghĩa của tinh thần tự học đối với học sinh lớp 10",
      title: "CÂU 2 (5.0 ĐIỂM) - NGHỊ LUẬN XÃ HỘI (Ý NGHĨA)",
      prompt: "Viết một đoạn văn (khoảng 150 chữ) bàn về ý nghĩa của tinh thần tự học đối với học sinh trong giai đoạn hiện nay.",
      keyIdeas: [
        "Khái niệm & Bản chất: Tự học là chiếc chìa khóa giúp con người chủ động chiếm lĩnh tri thức",
        "Ý nghĩa cá nhân: Rèn luyện tính tự lập, tư duy phản biện, giúp nhớ lâu và hiểu sâu vấn đề",
        "Ý nghĩa tương lai: Tạo nền tảng để học tập suốt đời, thích ứng trong kỷ nguyên số"
      ],
      suggestedEvidences: [
        "Chủ tịch Hồ Chí Minh kiên trì tự học ngoại ngữ và lý luận cách mạng",
        "Thầy giáo Nguyễn Ngọc Ký tự luyện viết bằng chân vượt lên số phận"
      ],
      sampleParagraph: "Trong hành trình chiếm lĩnh tri thức của thời đại mới, tinh thần tự học đóng vai trò như chiếc chìa khóa vạn năng mở ra cánh cửa thành công cho mỗi học sinh. Tự học không chỉ đơn thuần là việc tự đọc sách hay làm bài tập về nhà, mà là quá trình chủ động tìm tòi, đào sâu và biến kiến thức của nhân loại thành tài sản của riêng mình. Trước hết, tinh thần tự giác giúp người học làm chủ thời gian, rèn luyện tư duy phản biện sắc bén và thoát khỏi sự ỷ lại thụ động vào thầy cô. Hơn thế nữa, người có năng lực tự học sẽ duy trì được ngọn lửa đam mê để không ngừng thích ứng với sự thay đổi chóng mặt của kỷ nguyên trí tuệ nhân tạo. Tấm gương của Chủ tịch Hồ Chí Minh – người đã tự học hàng chục ngoại ngữ qua trải nghiệm thực tế – chính là minh chứng bất hủ cho sức mạnh của sự tự học. Tóm lại, trau dồi tinh thần tự học mỗi ngày chính là cách thiết thực nhất để người trẻ làm chủ vận mệnh và vững bước hội nhập tương lai."
    }
  },
  {
    code: "4002",
    title: "ĐỀ ÔN LUYỆN KTTX 4 - NGỮ VĂN 10 (MÃ ĐỀ 4002)",
    timeMinutes: 45,
    subject: "literature",
    part1: {
      id: 1,
      libraryId: "457921",
      type: "cam_nhan_tho",
      title: "CÂU 1 (5.0 ĐIỂM) - CẢM NHẬN ĐOẠN THƠ TRỮ TÌNH HIỆN ĐẠI",
      author: "Huy Cận",
      work: "Tràng giang",
      prompt: "Viết một đoạn văn (khoảng 150 chữ) ghi lại cảm nhận của anh/chị về khổ thơ đầu trong bài thơ 'Tràng giang' của Huy Cận:",
      poem: `Sóng gợn tràng giang buồn điệp điệp,
Con thuyền xuôi mái nước song song.
Thuyền về nước lại, sầu trăm ngả;
Củi một cành khô lạc mấy dòng.`,
      keyArts: [
        "Từ láy giàu giá trị biểu cảm ('điệp điệp', 'song song')",
        "Hình ảnh đối lập giữa thiên nhiên mênh mông và cành củi khô đơn độc",
        "Nghệ thuật đối ngẫu tài tình ('thuyền về' đối 'nước lại')",
        "Cách dùng từ sáng tạo ('sầu trăm ngả', 'củi một cành khô')"
      ],
      keyMeanings: [
        "Bức tranh sông nước mênh mông, hiu quạnh, nhuốm màu cổ kính",
        "Nỗi buồn sâu sắc, nỗi sầu nhân thế và sự bơ vơ lạc lõng của kiếp người"
      ],
      sampleParagraph: "Khổ thơ mở đầu bài thơ 'Tràng giang' của Huy Cận đã dựng lên một không gian sông nước mênh mông, đồng thời gửi gắm nỗi sầu nhân thế sâu sắc của thi nhân. Bằng âm hưởng cổ điển trang nghiêm, câu thơ 'Sóng gợn tràng giang buồn điệp điệp' với từ láy 'điệp điệp' đã gợi lên những lớp sóng nước vô tận nối tiếp nhau, cũng chính là những đợt sóng lòng trào dâng khôn nguôi. Sự chia lìa, cô lẻ hiện rõ qua hình ảnh 'con thuyền xuôi mái nước song song' và mối sầu phân tán 'Thuyền về nước lại, sầu trăm ngả'. Đỉnh cao của nghệ thuật tương phản nằm ở hình ảnh 'Củi một cành khô lạc mấy dòng'. Biện pháp đảo ngữ cùng hình tượng cành củi mục trôi dạt giữa muôn dòng nước lớn đã biểu tượng hóa cho thân phận nhỏ bé, lênh đênh của kiếp người giữa cuộc đời rộng lớn. Khổ thơ không chỉ khắc họa một bức tranh sông nước hữu tình đượm buồn mà còn lay động lòng người bởi nỗi trăn trở về kiếp nhân sinh."
    },
    part2: {
      id: 2,
      libraryId: "687585",
      type: "nghi_luan_xa_hoi",
      focus: "tac_hai", // Tác hại
      focusLabel: "BÀN VỀ TÁC HẠI",
      topic: "Tác hại của thói quen trì hoãn đối với người trẻ",
      title: "CÂU 2 (5.0 ĐIỂM) - NGHỊ LUẬN XÃ HỘI (TÁC HẠI)",
      prompt: "Viết một đoạn văn (khoảng 150 chữ) bàn về tác hại khôn lường của thói quen trì hoãn trong cuộc sống của người trẻ hiện nay.",
      keyIdeas: [
        "Bản chất: Thói quen chần chừ, hẹn lần hẹn lữa, để nước đến chân mới nhảy",
        "Tác hại cá nhân: Đánh mất thời gian vàng ngọc, gây căng thẳng cực độ, bào mòn ý chí và sự tự tin",
        "Tác hại công việc & tương lai: Giảm sút uy tín, đánh mất cơ hội quý giá để bứt phá"
      ],
      suggestedEvidences: [
        "Hiện tượng thức trắng đêm trước ngày nộp bài tập khiến sức khỏe kiệt quệ và kết quả kém",
        "Câu danh ngôn: 'Sự trì hoãn chính là kẻ đánh cắp thời gian tàn nhẫn nhất'"
      ],
      sampleParagraph: "Thói quen trì hoãn được ví như một loại độc dược vô hình đang từng ngày bào mòn ý chí và hủy hoại tương lai của người trẻ. Trì hoãn là việc liên tục chần chừ, lùi lại các công việc cần làm với tâm lý 'để mai tính'. Tác hại trước mắt của nó là khiến chúng ta rơi vào vòng xoáy áp lực cực độ khi thời hạn đến gần, dẫn đến chất lượng học tập và công việc giảm sút nghiêm trọng. Không dừng lại ở đó, việc thường xuyên thoái thác trách nhiệm sẽ dần tạo thành lối sống lười biếng, làm xói mòn lòng tự trọng và sự tin cậy từ những người xung quanh. Khi cơ hội quý giá trôi qua, thứ duy nhất đọng lại trong người có thói trì hoãn chỉ là sự hối tiếc muộn màng. Đúng như ngạn ngữ từng khẳng định: 'Trì hoãn là kẻ đánh cắp thời gian'. Để không đánh mất tuổi thanh xuân, mỗi người cần học cách kỷ luật bản thân và hành động quyết đoán ngay từ hôm nay."
    }
  },
  {
    code: "4003",
    title: "ĐỀ ÔN LUYỆN KTTX 4 - NGỮ VĂN 10 (MÃ ĐỀ 4003)",
    timeMinutes: 45,
    subject: "literature",
    part1: {
      id: 1,
      libraryId: "954582",
      type: "cam_nhan_tho",
      title: "CÂU 1 (5.0 ĐIỂM) - CẢM NHẬN ĐOẠN THƠ TRỮ TÌNH HIỆN ĐẠI",
      author: "Chế Lan Viên",
      work: "Tiếng hát con tàu",
      prompt: "Viết một đoạn văn (khoảng 150 chữ) ghi lại cảm nhận của anh/chị về bốn câu thơ sau trong bài thơ 'Tiếng hát con tàu' của Chế Lan Viên:",
      poem: `Nhớ bản sương giăng, nhớ đèo mây phủ
Nơi nào qua, lòng lại chẳng yêu thương?
Khi ta ở, chỉ là nơi đất ở
Khi ta đi, đất đã hoá tâm hồn!`,
      keyArts: [
        "Điệp từ 'nhớ' lặp lại tha thiết, da diết",
        "Hình ảnh thiên nhiên Tây Bắc hùng vĩ, thơ mộng ('sương giăng', 'mây phủ')",
        "Cấu trúc đối xứng và triết lý nhân sinh sâu sắc: 'Khi ta ở...' - 'Khi ta đi...'",
        "Biện pháp nhân hóa sáng tạo: 'đất đã hóa tâm hồn'"
      ],
      keyMeanings: [
        "Nỗi nhớ thiết tha, gắn bó ruột thịt với mảnh đất và đồng bào Tây Bắc",
        "Triết lý nhân văn cao đẹp về sự chuyển hóa kỳ diệu giữa không gian địa lý và tâm hồn con người qua tình yêu thương"
      ],
      sampleParagraph: "Bốn câu thơ trong tác phẩm 'Tiếng hát con tàu' của Chế Lan Viên là sự thăng hoa rực rỡ giữa cảm xúc ân tình và triết lý nhân sinh sâu sắc. Bằng điệp từ 'nhớ' dồn dập ở dòng đầu tiên, thi sĩ mở ra một miền ký ức Tây Bắc huyền ảo với 'bản sương giăng' và 'đèo mây phủ'. Câu hỏi tu từ 'Nơi nào qua, lòng lại chẳng yêu thương?' cất lên như một lời khẳng định chắc nịch về sợi dây ân tình gắn kết giữa con người với quê hương. Đỉnh cao của đoạn thơ nằm ở hai câu đúc kết triết lý: 'Khi ta ở, chỉ là nơi đất ở / Khi ta đi, đất đã hoá tâm hồn!'. Phép đối tài tình cùng hình ảnh nhân hóa 'đất hóa tâm hồn' đã nâng tầm một địa danh vô tri trở thành một phần máu thịt, thiêng liêng trong tâm thức. Đoạn thơ không chỉ là khúc ca tri ân vùng đất kháng chiến mà còn nhắc nhở ta về lối sống thủy chung, luôn mở lòng gắn kết với cuộc đời."
    },
    part2: {
      id: 2,
      libraryId: "959109",
      type: "nghi_luan_xa_hoi",
      focus: "giai_phap", // Giải pháp
      focusLabel: "BÀN VỀ GIẢI PHÁP",
      topic: "Giải pháp vượt qua áp lực đồng trang lứa (peer pressure)",
      title: "CÂU 2 (5.0 ĐIỂM) - NGHỊ LUẬN XÃ HỘI (GIẢI PHÁP)",
      prompt: "Viết một đoạn văn (khoảng 150 chữ) đề xuất những giải pháp thiết thực giúp học sinh vượt qua áp lực đồng trang lứa (peer pressure) hiện nay.",
      keyIdeas: [
        "Nhận thức: Thấu hiểu và chấp nhận sự khác biệt của bản thân, ngừng so sánh mình với 'con nhà người ta'",
        "Hành động cá nhân: Tập trung xác định mục tiêu riêng, lập kế hoạch phát triển từng bước",
        "Tâm lý & Môi trường: Chọn lọc thông tin trên mạng xã hội, chia sẻ với bạn bè và thầy cô khi gặp bế tắc"
      ],
      suggestedEvidences: [
        "Hiện tượng tâm lý F.O.M.O và áp lực thành tích trên mạng xã hội",
        "Quan điểm giáo dục hiện đại: 'Mỗi cá nhân là một bông hoa có thời điểm nở rộ riêng biệt'"
      ],
      sampleParagraph: "Để vượt qua áp lực đồng trang lứa và tự tin vững bước, người trẻ cần trang bị cho mình những giải pháp tâm lý và hành động thực sự đúng đắn. Giải pháp then chốt đầu tiên là thay đổi tư duy: mỗi học sinh cần thấu hiểu rằng mỗi cá nhân đều có một xuất phát điểm và lộ trình phát triển riêng biệt, ngừng việc so sánh bản thân với thành công của người khác trên mạng xã hội. Thứ hai, chúng ta cần chủ động thiết lập mục tiêu phù hợp với năng lực cá nhân, tập trung cải thiện chính mình mỗi ngày thay vì mải miết chạy theo kỳ vọng của đám đông. Bên cạnh đó, việc hạn chế tiêu thụ những nội dung độc hại, biết chia sẻ tâm tư với cha mẹ hoặc thầy cô khi căng thẳng cũng là chiếc phao cứu sinh hữu hiệu. Khi biết trân trọng giá trị nội tại và kiên định với lối đi riêng, áp lực đồng trang lứa sẽ biến thành động lực tích cực giúp ta hoàn thiện bản thân."
    }
  },
  {
    code: "4004",
    title: "ĐỀ ÔN LUYỆN KTTX 4 - NGỮ VĂN 10 (MÃ ĐỀ 4004)",
    timeMinutes: 45,
    subject: "literature",
    part1: {
      id: 1,
      libraryId: "309509",
      type: "cam_nhan_tho",
      title: "CÂU 1 (5.0 ĐIỂM) - CẢM NHẬN ĐOẠN THƠ TRỮ TÌNH HIỆN ĐẠI",
      author: "Nguyễn Khoa Điềm",
      work: "Đất Nước (Trường ca Mặt đường khát vọng)",
      prompt: "Viết một đoạn văn (khoảng 150 chữ) cảm nhận về trách nhiệm của thế hệ trẻ đối với quê hương qua đoạn thơ sau của Nguyễn Khoa Điềm:",
      poem: `Trong anh và em hôm nay
Đều có một phần Đất Nước
Khi hai đứa cầm tay
Đất Nước trong chúng mình hài hoà nồng thắm
Khi chúng ta cầm tay mọi người
Đất Nước vẹn tròn, to lớn

Em ơi em Đất Nước là máu xương của mình
Phải biết gắn bó và san sẻ
Phải biết hoá thân cho dáng hình xứ sở
Làm nên Đất Nước muôn đời...`,
      keyArts: [
        "Giọng điệu trữ tình - chính luận ngọt ngào, tâm tình như lời trò chuyện lứa đôi ('anh và em')",
        "Cấu trúc thơ linh hoạt, tăng tiến từ 'hai đứa cầm tay' đến 'cầm tay mọi người'",
        "Hình ảnh so sánh mang tính thiêng liêng: 'Đất Nước là máu xương của mình'",
        "Các động từ mệnh lệnh tha thiết: 'phải biết gắn bó', 'san sẻ', 'hoá thân'"
      ],
      keyMeanings: [
        "Sự hòa quyện thiêng liêng giữa tình yêu lứa đôi với tình yêu Tổ quốc",
        "Lời kêu gọi trách nhiệm cống hiến, hi sinh cao cả của tuổi trẻ để làm nên Đất Nước trường tồn"
      ],
      sampleParagraph: "Đoạn trích trong trường ca 'Mặt đường khát vọng' của Nguyễn Khoa Điềm là khúc ca xúc động về mối quan hệ máu thịt giữa mỗi cá nhân với Tổ quốc. Bằng giọng điệu tâm tình tha thiết của đôi lứa 'anh và em', nhà thơ khẳng định một chân lý giản dị mà sâu sắc: Đất Nước không ở đâu xa mà hiện hữu trong từng tế bào của mỗi chúng ta. Sự gắn kết phát triển từ cái 'cầm tay' nồng thắm của tình yêu riêng tư đến cái 'cầm tay mọi người' của khối đại đoàn kết toàn dân, làm cho Đất Nước trở nên 'vẹn tròn, to lớn'. Đỉnh cao cảm xúc bộc lộ qua lời nhắn nhủ chân thành: 'Em ơi em Đất Nước là máu xương của mình'. Định nghĩa Đất Nước là 'máu xương' cùng hàng loạt động từ 'gắn bó', 'san sẻ', 'hóa thân' đã khắc sâu sứ mệnh phụng sự và hi sinh cao đẹp của người trẻ. Đoạn thơ thắp sáng trong lòng thế hệ hôm nay ý thức trách nhiệm cống hiến để dựng xây non sông muôn đời bền vững."
    },
    part2: {
      id: 2,
      libraryId: "488969",
      type: "nghi_luan_xa_hoi",
      focus: "y_nghia", // Ý nghĩa
      focusLabel: "BÀN VỀ Ý NGHĨA",
      topic: "Ý nghĩa của lòng trắc ẩn và sự thấu cảm trong thời đại số",
      title: "CÂU 2 (5.0 ĐIỂM) - NGHỊ LUẬN XÃ HỘI (Ý NGHĨA)",
      prompt: "Viết một đoạn văn (khoảng 150 chữ) bàn về ý nghĩa của lòng trắc ẩn và sự thấu cảm giữa người với người trong thời đại số.",
      keyIdeas: [
        "Bản chất: Khả năng biết lắng nghe, đặt mình vào hoàn cảnh của người khác để cảm thông và nâng đỡ",
        "Ý nghĩa xã hội: Sưởi ấm những tổn thương, hàn gắn khoảng cách xa cách trong thế giới ảo",
        "Ý nghĩa cá nhân: Nuôi dưỡng tâm hồn lương thiện, giúp cuộc sống có chiều sâu và ý nghĩa trọn vẹn"
      ],
      suggestedEvidences: [
        "Những chiến dịch quyên góp tương thân tương ái trên không gian mạng giúp đỡ các hoàn cảnh ngặt nghèo",
        "Câu nói nổi tiếng: 'Nơi lạnh nhất không phải là Bắc Cực, mà là nơi không có tình thương'"
      ],
      sampleParagraph: "Trong thời đại số hóa khi con người dễ bị cuốn vào màn hình ảo và trở nên lãnh cảm, lòng trắc ẩn chính là ngọn lửa ấm áp gìn giữ nhân tính. Thấu cảm là khả năng đặt mình vào vị trí của người khác để cảm nhận nỗi đau, từ đó mở rộng trái tim nâng đỡ và sẻ chia. Ý nghĩa lớn nhất của lòng nhân ái là phá tan sự cô độc, kéo con người lại gần nhau sau những tương tác vô hồn trên bàn phím. Khi biết xót xa trước nỗi bất hạnh của đồng loại, chúng ta sẽ không vội vàng buông những lời phán xét cay nghiệt trên mạng xã hội, mà ngược lại sẽ lan tỏa sự ấm áp qua những nghĩa cử tử tế. Tấm lòng sẻ chia cứu trợ đồng bào vùng bão lũ chính là biểu hiện rực rỡ nhất của tình người Việt Nam. Tóm lại, giữ trọn sự thấu cảm chính là tấm thẻ căn cước thiêng liêng nhất minh chứng cho phẩm giá con người trong thời đại công nghệ."
    }
  },
  {
    code: "4005",
    title: "ĐỀ ÔN LUYỆN KTTX 4 - NGỮ VĂN 10 (MÃ ĐỀ 4005)",
    timeMinutes: 45,
    subject: "literature",
    part1: {
      id: 1,
      libraryId: "704159",
      type: "cam_nhan_tho",
      title: "CÂU 1 (5.0 ĐIỂM) - CẢM NHẬN ĐOẠN THƠ TRỮ TÌNH HIỆN ĐẠI",
      author: "Y Phương",
      work: "Nói với con",
      prompt: "Viết một đoạn văn (khoảng 150 chữ) ghi lại cảm nhận của anh/chị về vẻ đẹp của 'người đồng mình' qua đoạn thơ sau trong bài 'Nói với con' của Y Phương:",
      poem: `Người đồng mình thương lắm con ơi
Cao đo nỗi buồn
Xa nuôi chí lớn
Dẫu làm sao thì cha vẫn muốn
Sống trên đá không chê đá gập ghềnh
Sống trong thung không chê thung nghèo đói
Sống như sông như suối
Lên thác xuống ghềnh
Không lo cực nhọc...`,
      keyArts: [
        "Cách diễn đạt mộc mạc, mang đậm tư duy người miền núi ('Cao đo nỗi buồn', 'Xa nuôi chí lớn')",
        "Điệp ngữ 'Sống...', 'Không chê...' tạo nhịp điệu dứt khoát, kiên cường",
        "Hình ảnh so sánh thiên nhiên khoáng đạt ('như sông như suối', 'lên thác xuống ghềnh')",
        "Thành ngữ dân gian tạo sức nặng cho lời răn dạy của cha"
      ],
      keyMeanings: [
        "Vẻ đẹp của người đồng mình: giàu lòng tự trọng, giàu ý chí, gắn bó thủy chung với cội nguồn quê hương dẫu còn nhiều gian khổ",
        "Lời răn dạy tha thiết của người cha mong con kế tục truyền thống bất khuất của quê hương"
      ],
      sampleParagraph: "Đoạn thơ trong tác phẩm 'Nói với con' của Y Phương đã ngợi ca vẻ đẹp mộc mạc mà kiên cường của 'người đồng mình', qua đó gửi gắm bài học nhân sinh sâu sắc cho con. Bằng lối tư duy hình tượng độc đáo của đồng bào miền núi, tác giả lấy chiều cao của trời và độ xa của đất để đo 'nỗi buồn' và 'chí lớn', khẳng định ý chí vượt lên nghịch cảnh phi thường. Điệp từ 'Sống...' kết hợp cấu trúc 'không chê đá gập ghềnh', 'không chê thung nghèo đói' thể hiện niềm tự hào và tình nghĩa thủy chung son sắt với mảnh đất chôn rau cắt rốn. Hình ảnh so sánh phóng khoáng 'Sống như sông như suối' cùng thành ngữ 'lên thác xuống ghềnh' đã khắc họa tư thế hiên ngang, dũng cảm đương đầu với mọi thử thách. Đoạn thơ vừa là lời ca ngợi cốt cách cao đẹp của dân tộc mình, vừa là hành trang tinh thần vô giá mà người cha trao gửi cho con trên đường đời."
    },
    part2: {
      id: 2,
      libraryId: "545946",
      type: "nghi_luan_xa_hoi",
      focus: "tac_hai", // Tác hại
      focusLabel: "BÀN VỀ TÁC HẠI",
      topic: "Tác hại của lối sống ảo và sự phụ thuộc vào mạng xã hội",
      title: "CÂU 2 (5.0 ĐIỂM) - NGHỊ LUẬN XÃ HỘI (TÁC HẠI)",
      prompt: "Viết một đoạn văn (khoảng 150 chữ) bàn về tác hại của lối 'sống ảo' và sự phụ thuộc mù quáng vào mạng xã hội đối với giới trẻ hiện nay.",
      keyIdeas: [
        "Bản chất: Chăm chút cho hình ảnh hào nhoáng trên thế giới ảo, tìm kiếm sự công nhận qua lượt like, share vô nghĩa",
        "Tác hại sức khỏe & tâm lý: Gây trầm cảm, bất an, đánh mất khả năng giao tiếp ngoài đời thực",
        "Tác hại thời gian & tương lai: Bỏ bê việc học, trôi dạt trong những giá trị phù phiếm"
      ],
      suggestedEvidences: [
        "Nhiều bạn trẻ mắc chứng nghiện lướt TikTok/Facebook hàng giờ mỗi ngày dẫn đến kiệt sức và kết quả học tập sa sút",
        "Hiện tượng dùng filter chỉnh sửa quá đà dẫn đến nỗi sợ hãi diện mạo thật ngoài đời"
      ],
      sampleParagraph: "Lối 'sống ảo' và thói quen lệ thuộc vào mạng xã hội đang trở thành một căn bệnh thời đại nguy hiểm, đe dọa trực tiếp tới tương lai của giới trẻ. Sống ảo là hiện tượng cá nhân mải mê xây dựng một hình tượng hào nhoáng trên không gian mạng, tìm kiếm giá trị bản thân qua những lượt 'like' và lời khen ngợi phù phiếm. Hậu quả nặng nề nhất là nó khiến người trẻ đánh mất sự kết nối chân thực với thế giới xung quanh, thu mình lại trong sự cô đơn và nỗi bất an triền miên. Không chỉ lãng phí hàng giờ đồng hồ quý giá cho những thông tin vô bổ, việc quá đắm chìm vào thế giới ảo còn khiến nhiều bạn trẻ rơi vào chứng mặc cảm ngoại hình và rối loạn tâm lý. Cuộc sống thực vốn muôn màu và chỉ có ý nghĩa khi ta sống trọn vẹn từng khoảnh khắc ngoài đời thực. Hãy học cách buông bỏ màn hình điện thoại để cảm nhận trọn vẹn hơi thở của cuộc đời."
    }
  },
  {
    code: "4006",
    title: "ĐỀ ÔN LUYỆN KTTX 4 - NGỮ VĂN 10 (MÃ ĐỀ 4006)",
    timeMinutes: 45,
    subject: "literature",
    part1: {
      id: 1,
      libraryId: "360084",
      type: "cam_nhan_tho",
      title: "CÂU 1 (5.0 ĐIỂM) - CẢM NHẬN ĐOẠN THƠ TRỮ TÌNH HIỆN ĐẠI",
      author: "Hữu Thỉnh",
      work: "Sang thu",
      prompt: "Viết một đoạn văn (khoảng 150 chữ) ghi lại cảm nhận của anh/chị về những rung động tinh tế trước thời khắc giao mùa qua khổ thơ đầu bài 'Sang thu' của Hữu Thỉnh:",
      poem: `Bỗng nhận ra hương ổi
Phả vào trong gió se
Sương chùng chình qua ngõ
Hình như thu đã về...`,
      keyArts: [
        "Từ cảm thán mở đầu 'Bỗng nhận ra' thể hiện sự ngỡ ngàng, bất ngờ thú vị",
        "Động từ mạnh 'phả' diễn tả hương thơm nồng nàn, sánh đậm của hương ổi đầu thu",
        "Từ láy nhân hóa 'chùng chình' diễn tả bước đi thong thả, quyến luyến của màn sương",
        "Từ tình thái 'Hình như' bộc lộ tâm trạng mơ hồ, phấp phỏng đón nhận thu sang"
      ],
      keyMeanings: [
        "Tín hiệu chuyển mùa của thiên nhiên làng quê Bắc Bộ lúc giao mùa từ hạ sang thu",
        "Tâm hồn nhạy cảm, tinh tế và tình yêu tha thiết với thiên nhiên của tác giả"
      ],
      sampleParagraph: "Khổ thơ mở đầu bài thơ 'Sang thu' của Hữu Thỉnh đã ghi lại trọn vẹn những xao xuyến tinh khôi của thi nhân trong khoảnh khắc thiên nhiên giao mùa hạ - thu. Không mở đầu bằng sắc vàng hoa cúc hay tiếng lá rơi quen thuộc, mùa thu bất ngờ gõ cửa tâm hồn bằng một tín hiệu rất đỗi mộc mạc: 'hương ổi'. Từ 'bỗng' diễn tả cảm giác giật mình ngỡ ngàng, trong khi động từ 'phả' lại gợi tả làn hương ổi nồng nàn, đậm đặc đang hòa quyện vào ngọn 'gió se' se lạnh. Nghệ thuật nhân hóa qua từ láy 'chùng chình' khiến làn sương mỏng manh như cũng có tâm trạng, ngập ngừng nửa muốn đi nửa muốn ở lại nơi đầu ngõ. Cảm xúc trữ tình khép lại bằng cụm từ tình thái 'Hình như thu đã về' – một chút mơ hồ, phấp phỏng đầy thi vị. Khổ thơ là khúc dạo đầu duyên dáng, khẳng định một tâm hồn nghệ sĩ vô cùng nhạy bén và tha thiết với thiên nhiên quê hương."
    },
    part2: {
      id: 2,
      libraryId: "476775",
      type: "nghi_luan_xa_hoi",
      focus: "giai_phap", // Giải pháp
      focusLabel: "BÀN VỀ GIẢI PHÁP",
      topic: "Giải pháp nuôi dưỡng đam mê và định hướng tương lai cho học sinh",
      title: "CÂU 2 (5.0 ĐIỂM) - NGHỊ LUẬN XÃ HỘI (GIẢI PHÁP)",
      prompt: "Viết một đoạn văn (khoảng 150 chữ) đề xuất những giải pháp thiết thực giúp học sinh THPT nuôi dưỡng niềm đam mê và tự tin định hướng tương lai.",
      keyIdeas: [
        "Khám phá bản thân: Chủ động thử sức với nhiều lĩnh vực để nhận diện thế mạnh và sở thích thật sự",
        "Rèn luyện kiên trì: Biến đam mê thành hành động cụ thể thông qua kỷ luật và học hỏi không ngừng",
        "Kết nối & Định hướng: Lắng nghe tư vấn từ thầy cô, gia đình và tìm kiếm người cố vấn (mentor) tin cậy"
      ],
      suggestedEvidences: [
        "Các bạn học sinh tích cực tham gia câu lạc bộ, dự án nghiên cứu khoa học kỹ thuật để khám phá nghề nghiệp",
        "Câu nói của Steve Jobs: 'Cách duy nhất để làm được công việc vĩ đại là yêu thích những gì bạn làm'"
      ],
      sampleParagraph: "Để ngọn lửa đam mê không bị dập tắt và tìm ra hướng đi đúng đắn cho tương lai, học sinh cấp ba cần chủ động thực hiện những giải pháp thiết thực. Điều quan trọng hàng đầu là mỗi bạn trẻ cần dũng cảm bước ra khỏi vùng an toàn, tích cực tham gia các câu lạc bộ, hoạt động ngoại khóa hoặc các dự án cộng đồng để khám phá tiềm năng ẩn giấu của bản thân. Tiếp theo, đam mê không thể chỉ dừng lại ở mơ ước viển vông mà phải được nuôi dưỡng bằng kỷ luật thép: lập kế hoạch học tập chi tiết và kiên trì trau dồi kỹ năng chuyên môn mỗi ngày. Ngoài ra, việc chủ động tìm kiếm sự cố vấn từ thầy cô và gia đình cũng sẽ giúp học sinh tránh được những quyết định cảm tính khi chọn ngành, chọn nghề. Khi kết hợp hài hòa giữa nhiệt huyết tuổi trẻ và sự định hướng khoa học, chúng ta sẽ tự tin kiến tạo một tương lai vững vàng."
    }
  },
  // ==================== NHÓM CƠ BẢN (4007 - 4009) ====================
  {
    code: "4007",
    title: "Đề luyện tập Cơ bản 01 — Thơ tự do: Khúc hát buổi mai bên triền đê",
    group: "co_ban",
    groupLabel: "Cơ bản",
    genre: "tho",
    genreLabel: "Thơ",
    promptType: "cam_nhan_tac_pham",
    promptTypeLabel: "Cảm nhận tác phẩm",
    examCategory: "practice",
    examCategoryLabel: "Đề luyện tập theo kỹ năng",
    matrixNote: "Cấu trúc luyện tập 45 phút (Đọc hiểu 4 câu + Đoạn văn 150 chữ). Có thể tùy biến lại trong Bộ cấu hình đề.",
    timeMinutes: 45,
    difficulty: "Cơ bản",
    totalPoints: 10,
    sourceMeta: {
      title: "Khúc hát buổi mai bên triền đê",
      author: "Nhóm biên soạn Heliora",
      source: "Ngữ liệu luyện tập biên soạn bởi Heliora — Ngữ văn 10 (tự do sử dụng trong học tập)",
      copyrightNote: "Văn bản sáng tác nội bộ phục vụ ôn luyện Ngữ văn 10."
    },
    reading: {
      title: "Đọc hiểu văn bản",
      points: 6.0,
      textTitle: "Khúc hát buổi mai bên triền đê",
      textAuthor: "Nhóm biên soạn Heliora",
      textGenre: "Thơ tự do",
      textContent: [
        "Sớm nay sương mỏng còn vương ngọn cỏ mật,",
        "Mẹ đội chiếc nón lá sờn vành bước xuống chân đê,",
        "Bàn tay gầy gạt nhẹ làn mây thấp,",
        "Gọi mặt trời thức dậy giữa đồng quê.",
        "",
        "Con trâu già thong thả gặm từng vạt nắng,",
        "Tiếng mõ tre lóc cóc gõ vào thinh không,",
        "Luống cày ướt ánh lên màu bạc trắng,",
        "Như trang giấy vừa mở đón bình minh trong.",
        "",
        "Mẹ không viết thành thơ những điều vất vả,",
        "Chỉ gửi vào hạt thóc tiếng cười giòn tan,",
        "Giọt mồ hôi rơi xuống hóa thành xanh thẫm,",
        "Cho chiều về bếp ấm khói rơm lan.",
        "",
        "Mai con đi qua trăm ngàn phố thị,",
        "Nghe tiếng còi xe hối hả buổi tan tầm,",
        "Vẫn nhớ mãi bàn tay mẹ chạm vào đất ẩm,",
        "Ươm giùm con lặng lẽ một mùa xanh."
      ].join("\n"),
      questions: [
        {
          id: "4007_q1",
          number: 1,
          level: "nhan_biet",
          levelLabel: "Nhận biết",
          points: 1.0,
          prompt: "Xác định thể thơ và những hình ảnh thiên nhiên gắn với buổi sớm làng quê được nhắc tới trong khổ thơ thứ nhất và thứ hai.",
          wordHint: "Trả lời ngắn gọn 2–4 câu, nêu rõ thể thơ và liệt kê chính xác từ ngữ trong bài.",
          keyClusters: [
            ["the tho tu do", "tu do"],
            ["suong mong", "ngon co mat", "may thap", "mat troi", "vat nang", "luong cay", "binh minh"]
          ],
          referenceAnswer: "Bài thơ được viết theo thể thơ tự do. Các hình ảnh thiên nhiên buổi sớm gồm: sương mỏng vương ngọn cỏ mật, làn mây thấp, mặt trời thức dậy giữa đồng quê, vạt nắng, luống cày ướt ánh màu bạc trắng đón bình minh.",
          scoringGuide: "0.5đ nêu đúng thể thơ tự do; 0.5đ chỉ ra được ít nhất 3 hình ảnh thiên nhiên buổi sớm từ hai khổ đầu."
        },
        {
          id: "4007_q2",
          number: 2,
          level: "thong_hieu",
          levelLabel: "Thông hiểu",
          points: 1.5,
          prompt: "Em hiểu như thế nào về hai dòng thơ: \"Mẹ không viết thành thơ những điều vất vả / Chỉ gửi vào hạt thóc tiếng cười giòn tan\"?",
          wordHint: "Viết khoảng 3–5 câu, giải thích ý nghĩa biểu đạt và vẻ đẹp tâm hồn người mẹ.",
          keyClusters: [
            ["vat va", "gian lao", "hi sinh", "tham lang", "khong ke le", "khong than van"],
            ["lac quan", "yeu lao dong", "nu cuoi", "niem vui", "thanh qua", "hat thoc"]
          ],
          referenceAnswer: "Hai dòng thơ khắc họa vẻ đẹp thầm lặng và tinh thần lạc quan của người mẹ nông dân: mẹ không kể lể hay than thở về nỗi nhọc nhằn mà lặng lẽ biến lao động vất vả thành niềm vui, thành những mùa vàng trĩu hạt. Tiếng cười giòn tan gửi vào hạt thóc thể hiện tình yêu lao động và sự bao dung dành cho gia đình.",
          scoringGuide: "0.75đ nêu được đức tính chịu thương chịu khó, không than vãn; 0.75đ làm rõ vẻ đẹp lạc quan, gửi niềm vui vào thành quả lao động."
        },
        {
          id: "4007_q3",
          number: 3,
          level: "phan_tich",
          levelLabel: "Phân tích",
          points: 2.0,
          prompt: "Chỉ ra và phân tích tác dụng của một biện pháp tu từ nổi bật trong hai khổ thơ đầu (ví dụ: nhân hóa ở dòng \"Gọi mặt trời thức dậy\" hoặc so sánh ở dòng \"Như trang giấy vừa mở\").",
          wordHint: "Gọi tên đúng biện pháp, trích dẫn câu thơ, phân tích cả tác dụng gợi hình và gợi cảm.",
          keyClusters: [
            ["nhan hoa", "so sanh"],
            ["goi mat troi", "nhu trang giay"],
            ["sinh dong", "goi hinh", "goi cam", "nang niu", "khoi dau moi", "hy vong", "lao dong"]
          ],
          referenceAnswer: "Có thể phân tích nhân hóa (\"Gọi mặt trời thức dậy\") giúp thiên nhiên trở nên gần gũi, đồng thời tôn vinh sức lao động tần tảo của người mẹ như người mở đầu ngày mới; hoặc so sánh (\"Luống cày ướt ánh lên màu bạc trắng / Như trang giấy vừa mở đón bình minh trong\") gợi vẻ tinh khôi, trang trọng của công việc đồng áng như một trang sáng tạo đầy hi vọng.",
          scoringGuide: "0.5đ gọi đúng tên biện pháp và dẫn chứng; 1.0đ phân tích giá trị gợi hình, gợi cảm; 0.5đ liên hệ thái độ trân trọng lao động/tình cảm tác giả."
        },
        {
          id: "4007_q4",
          number: 4,
          level: "van_dung",
          levelLabel: "Vận dụng",
          points: 1.5,
          prompt: "Từ hình ảnh người mẹ ở khổ cuối (\"Ươm giùm con lặng lẽ một mùa xanh\"), em rút ra thông điệp gì có ý nghĩa đối với người trẻ giữa nhịp sống đô thị hiện đại?",
          wordHint: "Nêu thông điệp rõ ràng, có lý giải chân thành (khoảng 4–6 câu).",
          keyClusters: [
            ["biet on", "tran trong", "gia dinh", "coi nguon", "que huong", "tinh mau tu"],
            ["diem tua", "suc manh", "giu gin", "ban sac", "loi song"]
          ],
          referenceAnswer: "Học sinh có thể nêu thông điệp về lòng biết ơn cội nguồn và sự hi sinh thầm lặng của cha mẹ; dẫu bước vào nhịp sống hối hả nơi phố thị, tình yêu thương từ gia đình chính là điểm tựa tinh thần vững chắc giúp người trẻ sống tử tế và không đánh mất gốc rễ.",
          scoringGuide: "Chấp nhận mọi thông điệp tích cực xuất phát hợp lý từ văn bản (biết ơn gia đình, trân trọng lao động bình dị, giữ gìn ký ức quê hương) kèm lý giải thuyết phục."
        }
      ]
    },
    paragraph: {
      title: "Viết đoạn văn cảm nhận",
      points: 4.0,
      targetWords: 150,
      promptType: "cam_nhan_tac_pham",
      prompt: "Viết một đoạn văn (khoảng 150 chữ) trình bày cảm nhận của em về hình ảnh người mẹ trong bài thơ \"Khúc hát buổi mai bên triền đê\".",
      topic: "Cảm nhận hình ảnh người mẹ trong bài thơ Khúc hát buổi mai bên triền đê",
      rubricType: "paragraph",
      keywords: ["mẹ", "chiếc nón lá", "bàn tay gầy", "vất vả", "hạt thóc", "tiếng cười", "mùa xanh", "hi sinh", "thầm lặng", "lao động"],
      artKeywords: ["tự do", "nhân hóa", "so sánh", "ẩn dụ", "hình ảnh giản dị", "giọng điệu thủ thỉ", "ngôn từ mộc mạc"],
      criteria: [
        "Hình ảnh người mẹ tảo tần gắn liền với buổi sớm làng quê (chiếc nón lá sờn vành, bàn tay gầy).",
        "Tinh thần lạc quan, yêu lao động, biến nhọc nhằn thành tiếng cười và mùa vụ no ấm.",
        "Tình thương con sâu sắc, thầm lặng nâng đỡ con từ quê nhà đến phố thị (\"ươm... một mùa xanh\").",
        "Nghệ thuật thể thơ tự do, hình ảnh mộc mạc giàu sức gợi và phép ẩn dụ tinh tế."
      ],
      approaches: [
        {
          title: "Hướng 1: Phân tích theo chiều dọc bài thơ (từ lao động -> tâm hồn -> tình mẫu tử)",
          outline: [
            "Mở đoạn: Giới thiệu bài thơ và ấn tượng bao trùm về người mẹ tảo tần, giàu yêu thương.",
            "Thân đoạn: (1) Dáng vẻ sớm mai cần mẫn trên đồng ruộng; (2) Vẻ đẹp tâm hồn lạc quan trong lao động; (3) Sức lan tỏa lặng lẽ sang tương lai của con.",
            "Kết đoạn: Khẳng định vẻ đẹp mộc mạc mà cao cả của hình tượng người mẹ."
          ]
        },
        {
          title: "Hướng 2: Tập trung vào cặp chi tiết đối lập 'vất vả — mùa xanh'",
          outline: [
            "Mở đoạn: Nêu nét đặc sắc khi tác giả khắc họa sự hi sinh qua hình ảnh thiên nhiên bình dị.",
            "Thân đoạn: Làm rõ cách chuyển hóa từ chiếc nón sờn vành, giọt mồ hôi thành 'xanh thẫm' và 'mùa xanh' nhờ bàn tay mẹ và nghệ thuật ẩn dụ.",
            "Kết đoạn: Liên hệ cảm xúc biết ơn cội nguồn của người đọc."
          ]
        }
      ],
      sampleParagraph: "Hình ảnh người mẹ trong \"Khúc hát buổi mai bên triền đê\" hiện lên vừa bình dị vừa sáng ngời vẻ đẹp hi sinh thầm lặng. Ngay từ buổi sớm tinh sương, dáng mẹ đội \"chiếc nón lá sờn vành\" với \"bàn tay gầy\" bước xuống chân đê gợi bao nỗi nhọc nhằn của một đời lam lũ. Bằng phép nhân hóa tinh tế \"Gọi mặt trời thức dậy giữa đồng quê\", tác giả nâng tầm vóc người lao động như đang đánh thức cả ngày mới. Tuy vất vả là thế, mẹ không một lời than vãn mà gửi vào hạt thóc \"tiếng cười giòn tan\", hóa giọt mồ hôi thành sắc \"xanh thẫm\" ấm áp khói rơm chiều. Đặc biệt, hình ảnh ẩn dụ \"ươm giùm con lặng lẽ một mùa xanh\" khép lại bài thơ đã kết tinh tình mẫu tử bao la, trở thành điểm tựa giúp con vững bước giữa phố thị ồn ã. Ngôn từ mộc mạc cùng nhịp thơ tự do thủ thỉ khiến hình tượng người mẹ neo đậu thật sâu trong lòng người đọc."
    }
  },
  {
    code: "4008",
    title: "Đề luyện tập Cơ bản 02 — Truyện ngắn: Chiếc đèn dầu trên bến đò cũ",
    group: "co_ban",
    groupLabel: "Cơ bản",
    genre: "truyen",
    genreLabel: "Truyện",
    promptType: "phan_tich_chi_tiet",
    promptTypeLabel: "Phân tích chi tiết nghệ thuật",
    examCategory: "practice",
    examCategoryLabel: "Đề luyện tập theo kỹ năng",
    matrixNote: "Cấu trúc luyện tập 45 phút (Đọc hiểu 4 câu + Đoạn văn 150 chữ). Tập trung kỹ năng đọc truyện ngắn và phân tích chi tiết nghệ thuật.",
    timeMinutes: 45,
    difficulty: "Cơ bản",
    totalPoints: 10,
    sourceMeta: {
      title: "Chiếc đèn dầu trên bến đò cũ",
      author: "Nhóm biên soạn Heliora",
      source: "Ngữ liệu luyện tập biên soạn bởi Heliora — Ngữ văn 10 (tự do sử dụng trong học tập)",
      copyrightNote: "Văn bản sáng tác nội bộ phục vụ ôn luyện Ngữ văn 10."
    },
    reading: {
      title: "Đọc hiểu văn bản",
      points: 6.0,
      textTitle: "Chiếc đèn dầu trên bến đò cũ",
      textAuthor: "Nhóm biên soạn Heliora",
      textGenre: "Truyện ngắn (lược trích)",
      textContent: [
        "Từ ngày cây cầu bê tông bắc qua khúc sông Trạm hoàn thành, bến đò ngang của ông Sáu thưa dần tiếng mái chèo. Người ta chạy xe máy vù qua nhịp cầu mới sáng choang đèn cao áp, ít ai còn nhớ tới bến nước lặng lẽ dưới rặng tre già. Vậy mà tối nào cũng vậy, hễ chạng vạng là ông Sáu lại lau sạch chiếc bóng thủy tinh ám khói, châm ngọn đèn dầu rồi treo lên cột cọc bến.",
        "Đứa cháu nội hỏi: \"Ông ơi, giờ còn mấy ai qua đò tối nữa đâu mà ông thắp đèn hoài cho tốn dầu?\". Ông Sáu cười hiền, tay vẫn xoay nhẹ núm bấc cho ngọn lửa bớt khói: \"Cháu không thấy sao, có hôm người đi câu lạc đường, có hôm chiếc thuyền chài hỏng máy cập bờ, thấy đốm lửa này người ta biết chỗ mà nương vào chứ\".",
        "Đêm tháng Chạp mưa phùn gió bấc, nước sông dâng đục ngầu. Nửa khuya, tiếng gọi đò đứt quãng vọng từ bên kia bãi bồi. Một cô gái trẻ chở mẹ ốm đi cấp cứu bị tắt máy ngay đoạn đường đất trơn trượt, không thể vòng lên đường dẫn cầu mới. Đúng lúc tuyệt vọng nhất, cô nhìn thấy quầng sáng vàng nhỏ nhoi hắt ra từ bến cũ. Con đò của ông Sáu lập tức rẽ màn mưa sang đón.",
        "Trên chuyến đò cập bến bình an, ánh đèn dầu rung rinh hắt lên gương mặt nhăn nheo mà điềm tĩnh của ông lão. Lúc ấy, đứa cháu mới hiểu có những ngọn đèn không chỉ soi đường cho bước chân, mà còn giữ ấm lòng người trong những đêm lạnh giá nhất."
      ].join("\n\n"),
      questions: [
        {
          id: "4008_q1",
          number: 1,
          level: "nhan_biet",
          levelLabel: "Nhận biết",
          points: 1.0,
          prompt: "Xác định ngôi kể và hoàn cảnh ra đời của hành động treo đèn dầu hằng đêm của ông Sáu.",
          wordHint: "Trả lời trực tiếp bằng 2–3 câu.",
          keyClusters: [
            ["ngoi thu ba", "ke theo ngoi thu ba"],
            ["cay cau be tong", "ben do thua", "it nguoi qua", "van thap den"]
          ],
          referenceAnswer: "Đoạn truyện được kể theo ngôi thứ ba. Dù cây cầu bê tông mới đã hoàn thành và bến đò trở nên vắng vẻ, ông Sáu vẫn đều đặn lau bóng, châm ngọn đèn dầu treo ở cọc bến mỗi tối.",
          scoringGuide: "0.5đ nêu đúng ngôi kể thứ ba; 0.5đ nêu đúng bối cảnh có cầu mới khiến bến đò vắng người."
        },
        {
          id: "4008_q2",
          number: 2,
          level: "thong_hieu",
          levelLabel: "Thông hiểu",
          points: 1.5,
          prompt: "Câu trả lời của ông Sáu với đứa cháu (\"thấy đốm lửa này người ta biết chỗ mà nương vào chứ\") cho thấy phẩm chất nào của nhân vật?",
          wordHint: "Viết 3–4 câu nêu phẩm chất và lý giải ngắn gọn.",
          keyClusters: [
            ["nhan hau", "tot bung", "trach nhiem", "chu dao", "san long giup do"],
            ["nghi cho nguoi khac", "cho dua", "hoan nan"]
          ],
          referenceAnswer: "Câu nói bộc lộ tấm lòng nhân hậu, sự chu đáo và tinh thần trách nhiệm thầm lặng của ông Sáu. Dù bến đò không còn đông khách, ông vẫn nghĩ đến những người lỡ bước, gặp hoạn nạn để kịp thời làm chỗ dựa cho họ.",
          scoringGuide: "0.75đ chỉ đúng phẩm chất (nhân hậu, giàu trách nhiệm, biết nghĩ cho người khác); 0.75đ lý giải gắn với lời thoại."
        },
        {
          id: "4008_q3",
          number: 3,
          level: "phan_tich",
          levelLabel: "Phân tích",
          points: 2.0,
          prompt: "Việc xuất hiện song song hai nguồn sáng: \"nhịp cầu mới sáng choang đèn cao áp\" và \"quầng sáng vàng nhỏ nhoi\" của chiếc đèn dầu tạo nên hiệu quả nghệ thuật gì?",
          wordHint: "Phân tích sự tương phản giữa hai hình ảnh ánh sáng trong truyện.",
          keyClusters: [
            ["tuong phan", "doi lap"],
            ["hien dai", "cao ap", "on ao", "nho nhoi", "am ap", "tinh nguoi"],
            ["ton vinh", "gia tri truyen thong", "cuu giup"]
          ],
          referenceAnswer: "Sự đối lập giữa đèn cao áp sáng choang trên cầu hiện đại và quầng sáng nhỏ nhoi của chiếc đèn dầu làm nổi bật một nghịch lý đầy nhân văn: thứ ánh sáng tưởng như cũ kỹ, nhỏ bé lại có mặt đúng lúc ở nơi công trình hiện đại chưa kịp chạm tới, qua đó tôn vinh giá trị bền bỉ của tình người và sự sẻ chia bình dị.",
          scoringGuide: "0.5đ nhận ra thủ pháp đối lập/tương phản; 1.5đ phân tích sâu ý nghĩa nhân văn của hai nguồn sáng."
        },
        {
          id: "4008_q4",
          number: 4,
          level: "van_dung",
          levelLabel: "Vận dụng",
          points: 1.5,
          prompt: "Theo em, trong đời sống hiện đại ngày càng nhiều tiện nghi, tinh thần giữ một \"ngọn đèn nhỏ\" như ông Sáu còn cần thiết không? Vì sao?",
          wordHint: "Trình bày quan điểm cá nhân mạch lạc với 1–2 lý lẽ thực tế (4–6 câu).",
          keyClusters: [
            ["can thiet", "rat quan trong"],
            ["se chia", "quan tam", "cong dong", "tien nghi khong thay the", "tinh nguoi", "tinh nguyen"]
          ],
          referenceAnswer: "Rất cần thiết. Tiện nghi hiện đại giúp cuộc sống nhanh chóng hơn nhưng không thể lấp đầy mọi khoảng trống hay hoàn cảnh bất trắc. Chính sự quan tâm chủ động và những hành động tử tế nhỏ bé của mỗi cá nhân mới tạo nên mạng lưới an toàn và hơi ấm cộng đồng.",
          scoringGuide: "Khuyến khích câu trả lời chân thực, lập luận có lý lẽ rõ ràng gắn với đời sống hiện nay."
        }
      ]
    },
    paragraph: {
      title: "Viết đoạn văn phân tích chi tiết nghệ thuật",
      points: 4.0,
      targetWords: 150,
      promptType: "phan_tich_chi_tiet",
      prompt: "Viết một đoạn văn (khoảng 150 chữ) phân tích ý nghĩa chi tiết \"chiếc đèn dầu\" trong truyện ngắn \"Chiếc đèn dầu trên bến đò cũ\".",
      topic: "Phân tích chi tiết chiếc đèn dầu trong Chiếc đèn dầu trên bến đò cũ",
      rubricType: "paragraph",
      keywords: ["chiếc đèn dầu", "bến đò", "ông Sáu", "tình người", "chỗ dựa", "đêm mưa", "hy vọng", "biểu tượng", "giữ ấm"],
      artKeywords: ["chi tiết nghệ thuật", "biểu tượng", "tương phản", "cốt truyện", "xây dựng nhân vật", "kết cấu đầu cuối"],
      criteria: [
        "Xác định đúng vai trò chi tiết chiếc đèn dầu vừa là vật dụng đời thực vừa là sợi dây nối mạch truyện.",
        "Làm rõ tầng nghĩa biểu tượng: điểm tựa hi vọng giữa đêm mưa gió, lòng nhân hậu bền bỉ của ông Sáu.",
        "Đặt chi tiết trong tương quan đối lập với ánh đèn cao áp trên cầu mới để thấy chiều sâu nhân văn.",
        "Chỉ ra cách chi tiết làm bừng sáng vẻ đẹp nhân vật và khơi thức nhận thức của đứa cháu ở kết truyện."
      ],
      approaches: [
        {
          title: "Hướng 1: Đi từ nghĩa thực đến nghĩa biểu tượng của chi tiết",
          outline: [
            "Mở đoạn: Nêu vị trí trung tâm của chi tiết chiếc đèn dầu từ nhan đề đến kết truyện.",
            "Thân đoạn: (1) Nghĩa thực — ngọn đèn soi đường bến cũ khi vắng đò; (2) Bước ngoặt cứu hai mẹ con trong đêm mưa tháng Chạp; (3) Nghĩa biểu tượng — ngọn lửa của tình người bền bỉ đối sánh với đèn cao áp.",
            "Kết đoạn: Giá trị cô đọng giúp chi tiết nhỏ chuyển tải thông điệp lớn."
          ]
        },
        {
          title: "Hướng 2: Tập trung vào vai trò kết nối nhân vật (ông Sáu — cháu nội — người qua đường)",
          outline: [
            "Mở đoạn: Khẳng định chiếc đèn dầu là linh hồn khắc họa nhân vật ông Sáu.",
            "Thân đoạn: Sự tương phản giữa câu hỏi thực dụng ban đầu của người cháu và bài học ấm áp cuối truyện qua ánh đèn rung rinh.",
            "Kết đoạn: Tôn vinh nghệ thuật chọn chi tiết đắt giá của tác phẩm."
          ]
        }
      ],
      sampleParagraph: "Trong truyện ngắn \"Chiếc đèn dầu trên bến đò cũ\", chiếc đèn dầu không chỉ là vật dụng mộc mạc nơi bến sông mà còn là chi tiết nghệ thuật giàu sức gợi, mang linh hồn của toàn tác phẩm. Thoạt đầu, hành động lau bóng, châm đèn mỗi tối khi cầu mới đã có đèn cao áp tưởng như dư thừa trong mắt người cháu nhỏ. Thế nhưng, bước ngoặt trong đêm mưa gió tháng Chạp đã chứng minh giá trị của quầng sáng vàng nhỏ nhoi ấy: nó kịp thời dẫn lối cho người con chở mẹ ốm qua cơn tuyệt vọng. Nhờ thủ pháp tương phản tinh tế giữa đèn cao áp lạnh lẽo và ánh đèn dầu rung rinh ấm áp, tác giả biến chi tiết đời thường thành biểu tượng cho lòng nhân hậu và trách nhiệm âm thầm của ông Sáu. Chi tiết khép lại truyện một lần nữa nâng tầm nhận thức cho nhân vật người cháu, đồng thời nhắn nhủ người đọc về những giá trị tử tế lặng thầm luôn giữ ấm cuộc đời."
    }
  },
  {
    code: "4009",
    title: "Đề luyện tập Cơ bản 03 — Nghị luận: Đọc chậm giữa thời đại lướt nhanh",
    group: "co_ban",
    groupLabel: "Cơ bản",
    genre: "nghi_luan",
    genreLabel: "Văn bản nghị luận",
    promptType: "nghi_luan_xa_hoi",
    promptTypeLabel: "Nghị luận về một vấn đề xã hội",
    examCategory: "practice",
    examCategoryLabel: "Đề luyện tập theo kỹ năng",
    matrixNote: "Cấu trúc luyện tập 45 phút (Đọc hiểu 4 câu + Đoạn văn NLXH 200 chữ). Phù hợp rèn đoạn văn nghị luận 200 chữ.",
    timeMinutes: 45,
    difficulty: "Cơ bản",
    totalPoints: 10,
    sourceMeta: {
      title: "Đọc chậm giữa thời đại lướt nhanh",
      author: "Nhóm biên soạn Heliora",
      source: "Ngữ liệu luyện tập biên soạn bởi Heliora — Ngữ văn 10 (tự do sử dụng trong học tập)",
      copyrightNote: "Văn bản nghị luận biên soạn nội bộ phục vụ ôn luyện Ngữ văn 10."
    },
    reading: {
      title: "Đọc hiểu văn bản",
      points: 6.0,
      textTitle: "Đọc chậm giữa thời đại lướt nhanh",
      textAuthor: "Nhóm biên soạn Heliora",
      textGenre: "Văn bản nghị luận xã hội",
      textContent: [
        "Mỗi ngày thức dậy, chỉ cần một cái chạm tay trên màn hình điện thoại, chúng ta có thể lướt qua hàng chục tiêu đề tin tức, hàng trăm đoạn video ngắn chỉ kéo dài mười lăm giây. Tốc độ tiếp nhận thông tin chưa bao giờ nhanh đến thế, nhưng nghịch lý thay, khả năng tập trung và lắng đọng của con người lại ngày càng ngắn dần.",
        "Thói quen \"đọc lướt\" khiến nhiều bạn trẻ chỉ dừng lại ở bề mặt của sự kiện: biết một cái tên gây tranh cãi, đọc một câu trích dẫn cắt khúc rồi vội vàng kết luận. Khi não bộ quen với những kích thích tức thì, những trang sách dày đòi hỏi sự kiên nhẫn suy ngẫm bỗng trở thành thử thách khó vượt qua. Ta tưởng mình biết rất nhiều, nhưng kiến thức ấy rời rạc như những hạt cát không thể kết thành nền móng vững chắc.",
        "Đọc chậm không phải là quay lưng với công nghệ hay đọc một cách chậm chạp kém hiệu quả. Đọc chậm là cho bản thân quyền dừng lại bên một trang viết hay, đối thoại với tác giả, kiểm chứng một lập luận và tự hỏi điều đó liên quan gì đến cuộc sống của chính mình. Một quyển sách được đọc sâu có thể mở ra cả một hệ quy chiếu mới, giúp người trẻ biết hoài nghi đúng lúc và biết đồng cảm trước những số phận phức tạp.",
        "Giữa dòng chảy thông tin cuồn cuộn, giữ lấy thói quen đọc chậm chính là giữ lấy chủ quyền của tư duy. Bởi chỉ khi đi sâu chứ không chỉ đi lướt, tri thức mới thực sự hóa thành hiểu biết và bản lĩnh của mỗi người."
      ].join("\n\n"),
      questions: [
        {
          id: "4009_q1",
          number: 1,
          level: "nhan_biet",
          levelLabel: "Nhận biết",
          points: 1.0,
          prompt: "Xác định luận đề chính của văn bản và chỉ ra ít nhất hai hệ quả của thói quen \"đọc lướt\" được tác giả nêu ở đoạn 2.",
          wordHint: "Trả lời ngắn gọn, bám sát thông tin trong văn bản.",
          keyClusters: [
            ["doc cham", "thoi dai luot nhanh", "gia tri cua doc cham"],
            ["nong can", "be mat", "roi rac", "mat kien nhan", "voi vang ket luan"]
          ],
          referenceAnswer: "Luận đề của văn bản bàn về giá trị và sự cần thiết của việc đọc chậm trong thời đại thông tin nhanh. Hai hệ quả của thói quen đọc lướt là: dễ chỉ dừng lại ở bề mặt để vội vàng kết luận và kiến thức tích lũy rời rạc, thiếu nền móng vững chắc (cùng sự suy giảm khả năng kiên nhẫn với sách sâu).",
          scoringGuide: "0.5đ xác định đúng luận đề; 0.5đ nêu đủ 2 hệ quả theo đoạn 2."
        },
        {
          id: "4009_q2",
          number: 2,
          level: "thong_hieu",
          levelLabel: "Thông hiểu",
          points: 1.5,
          prompt: "Theo tác giả, \"đọc chậm\" có đồng nghĩa với sự lạc hậu hay đọc máy móc chậm chạp không? Hãy giải thích ngắn gọn.",
          wordHint: "Trả lời 3–4 câu theo đúng tinh thần đoạn 3.",
          keyClusters: [
            ["khong", "khong dong nghia"],
            ["doi thoai", "kiem chung", "nghi ngoi", "tu duy", "suy ngam", "ket noi voi ban than"]
          ],
          referenceAnswer: "Không. Theo tác giả, đọc chậm không phải là quay lưng với công nghệ hay đọc kém hiệu quả, mà là thái độ đọc chủ động: biết dừng lại để suy ngẫm, đối thoại với tác giả, kiểm chứng lập luận và liên hệ với đời sống cá nhân.",
          scoringGuide: "0.5đ khẳng định Không; 1.0đ diễn giải đúng bản chất chủ động, tư duy sâu của đọc chậm."
        },
        {
          id: "4009_q3",
          number: 3,
          level: "phan_tich",
          levelLabel: "Phân tích",
          points: 2.0,
          prompt: "Phân tích tác dụng của hình ảnh so sánh \"kiến thức ấy rời rạc như những hạt cát không thể kết thành nền móng vững chắc\" trong lập luận của tác giả.",
          wordHint: "Nêu rõ giá trị biểu đạt và sức thuyết phục của câu so sánh.",
          keyClusters: [
            ["so sanh", "roi rac", "hat cat", "nen mong"],
            ["truc quan", "de hinh dung", "thuyet phuc", "tac hai doc luot", "thieu ket noi"]
          ],
          referenceAnswer: "Phép so sánh biến khái niệm trừu tượng về tri thức chắp vá trở nên hữu hình: thông tin tiếp nhận qua việc đọc lướt tuy nhiều về lượng nhưng tách rời nhau như cát vụn, không gắn kết thành năng lực tư duy bền vững. Cách ví von vừa tăng sức gợi hình vừa nâng cao tính thuyết phục cho lời cảnh báo ở đoạn 2.",
          scoringGuide: "1.0đ giải thích đúng nội dung so sánh; 1.0đ phân tích hiệu quả tăng tính trực quan và thuyết phục trong văn nghị luận."
        },
        {
          id: "4009_q4",
          number: 4,
          level: "van_dung",
          levelLabel: "Vận dụng",
          points: 1.5,
          prompt: "Đề xuất một thói quen cụ thể em có thể thực hiện hằng tuần để rèn luyện việc \"đọc sâu, đọc chậm\" hiệu quả hơn.",
          wordHint: "Nêu biện pháp khả thi và giải thích ngắn gọn tác dụng (3–5 câu).",
          keyClusters: [
            ["ghi chu", "so tay", "tat dien thoai", "khong gian yen tinh", "thao luan", "tom tat"],
            ["tap trung", "hiu sau", "duy tri", "nho lau"]
          ],
          referenceAnswer: "Ví dụ: Dành 20–30 phút mỗi tối cất điện thoại ra xa để đọc một chương sách giấy hoặc bài báo chuyên sâu và ghi lại 2–3 điều tâm đắc hoặc câu hỏi phản biện vào sổ tay. Cách làm này vừa cắt đứt xao nhãng số vừa rèn luyện thói quen đối thoại với văn bản.",
          scoringGuide: "Đề xuất cụ thể, thực tế và có lý giải hợp lý tác dụng rèn tư duy sâu."
        }
      ]
    },
    paragraph: {
      title: "Viết đoạn văn nghị luận xã hội (~200 chữ)",
      points: 4.0,
      targetWords: 200,
      promptType: "nghi_luan_xa_hoi",
      prompt: "Từ văn bản trên, hãy viết một đoạn văn nghị luận (khoảng 200 chữ) bàn về sự cần thiết của việc rèn luyện khả năng tập trung sâu cho học sinh trung học phổ thông hiện nay.",
      topic: "Sự cần thiết của khả năng tập trung sâu đối với học sinh THPT",
      rubricType: "paragraph",
      keywords: ["tập trung sâu", "đọc lướt", "mạng xã hội", "xao nhãng", "học sinh", "hiểu bản chất", "tư duy", "chủ động", "bản lĩnh"],
      artKeywords: ["luận điểm", "lý lẽ", "dẫn chứng", "phản đề", "kết nối logic", "diễn đạt mạch lạc"],
      criteria: [
        "Giải thích ngắn gọn thế nào là tập trung sâu (dành toàn tâm cho một việc đủ lâu để hiểu bản chất).",
        "Lý giải vì sao cần thiết: chống lại sự phân mảnh chú ý do mạng xã hội, giúp học hiểu sâu và tư duy độc lập.",
        "Nêu dẫn chứng thực tế tiêu biểu hoặc phản đề ngắn gọn về hậu quả của làm việc đa nhiệm hời hợt.",
        "Rút ra bài học hành động khả thi cho học sinh THPT; giữ đúng hình thức 1 đoạn văn ~200 chữ."
      ],
      approaches: [
        {
          title: "Hướng 1: Triển khai theo mạch Giải thích -> Vai trò -> Phản đề -> Giải pháp",
          outline: [
            "Câu mở đoạn: Nêu trực diện vấn đề sự cần thiết của tập trung sâu trong kỷ nguyên phân mảnh chú ý.",
            "Giải thích & Lý lẽ: Tập trung sâu giúp chuyển thông tin rời rạc thành tri thức có hệ thống và rèn sức bền tinh thần.",
            "Dẫn chứng & Mở rộng: Phản đề lối học vừa làm bài vừa lướt mạng; đề xuất phương pháp học theo phiên không thiết bị.",
            "Kết đoạn: Khẳng định đây là năng lực cạnh tranh bền vững của tuổi trẻ."
          ]
        },
        {
          title: "Hướng 2: Đối chiếu 'tốc độ bề mặt' với 'chiều sâu nội lực'",
          outline: [
            "Câu mở đoạn: Đặt nghịch lý thông tin càng nhanh, sự tập trung càng quý giá.",
            "Thân đoạn: Chứng minh tập trung sâu tạo ra sáng tạo thật, tránh bị dẫn dắt bởi tin giả và áp lực đồng trang lứa.",
            "Kết đoạn: Kêu gọi mỗi học sinh thiết lập kỷ luật số cho chính mình."
          ]
        }
      ],
      sampleParagraph: "Trong thời đại mà chiếc điện thoại liên tục phát đi vô số thông báo hấp dẫn, khả năng tập trung sâu trở thành năng lực sống còn giúp học sinh trung học phổ thông làm chủ việc học và tương lai của mình. Tập trung sâu là trạng thái dành trọn sự chú ý cho một nhiệm vụ trí tuệ trong khoảng thời gian liên tục mà không bị cắt vụn bởi xao nhãng. Trước hết, năng lực này giúp người học vượt qua kiểu tiếp thu bề mặt để thực sự hiểu bản chất vấn đề: khi giải một bài toán khó hay phân tích một trang văn hay, não bộ cần đủ sự tĩnh lặng để liên kết dữ liệu thành tư duy hệ thống. Ngược lại, thói quen vừa ôn bài vừa lướt video ngắn khiến kiến thức trở nên rời rạc, dễ tạo cảm giác bận rộn giả tạo mà hiệu quả lại thấp. Thực tế chứng minh nhiều học sinh đạt thành tích cao trong nghiên cứu khoa học kỹ thuật hay thi học sinh giỏi đều duy trì kỷ luật tắt thông báo để học theo từng phiên chuyên sâu 45 phút. Vì vậy, mỗi học sinh cần chủ động xây dựng không gian học tập không thiết bị gây nhiễu và rèn thói quen đọc hết một cuốn sách trọn vẹn. Biết giữ sự tập trung chính là cách thiết thực nhất để tuổi trẻ không bị cuốn trôi theo dòng chảy ồn ào của thời đại số."
    }
  },
  // ==================== NHÓM THÔNG HIỂU (4010 - 4012) ====================
  {
    code: "4010",
    title: "Đề Thông hiểu 01 — Thơ bảy chữ: Mùa gặt trên sườn núi đá",
    group: "thong_hieu",
    groupLabel: "Thông hiểu",
    genre: "tho",
    genreLabel: "Thơ",
    promptType: "phan_tich_tho",
    promptTypeLabel: "Phân tích thơ",
    examCategory: "practice",
    examCategoryLabel: "Đề luyện tập theo mức độ Thông hiểu",
    matrixNote: "Cấu trúc luyện tập 50 phút (Đọc hiểu 4 câu + Đoạn văn 200 chữ phân tích đoạn thơ).",
    timeMinutes: 50,
    difficulty: "Thông hiểu",
    totalPoints: 10,
    sourceMeta: {
      title: "Mùa gặt trên sườn núi đá",
      author: "Nhóm biên soạn Heliora",
      source: "Ngữ liệu luyện tập biên soạn bởi Heliora — Ngữ văn 10",
      copyrightNote: "Văn bản sáng tác nội bộ phục vụ ôn luyện Ngữ văn 10."
    },
    reading: {
      title: "Đọc hiểu văn bản",
      points: 6.0,
      textTitle: "Mùa gặt trên sườn núi đá",
      textAuthor: "Nhóm biên soạn Heliora",
      textGenre: "Thơ bảy chữ",
      textContent: [
        "Gió thu thổi rát triền đá xám,",
        "Lúa chín vàng ôm lấy sườn đồi,",
        "Hạt thóc nảy từ khe đất hẹp,",
        "Nghe tiếng liềm vang cả lưng trời.",
        "",
        "Áo chàm đẫm mồ hôi nắng quái,",
        "Vai gùi cong níu dốc quanh co,",
        "Giữa vách đá tưởng không sự sống,",
        "Nụ cười người thắp sáng mùa no.",
        "",
        "Bữa cơm chiều bên bếp lửa đỏ,",
        "Cơm mới thơm quyện khói lam chiều,",
        "Ngoài hiên đá trăng non vừa nhú,",
        "Nghe đất trời thầm nói lời yêu."
      ].join("\n"),
      questions: [
        {
          id: "4010_q1",
          number: 1,
          level: "nhan_biet",
          levelLabel: "Nhận biết",
          points: 1.0,
          prompt: "Xác định thể thơ và không gian thiên nhiên nơi mùa gặt diễn ra trong bài thơ.",
          wordHint: "Nêu đúng thể thơ và trích dẫn từ ngữ chỉ không gian khắc nghiệt ở vùng núi đá.",
          keyClusters: [
            ["bay chu", "that ngon"],
            ["trien da xam", "suon doi", "khe dat hep", "lung troi", "vach da", "doc quanh co"]
          ],
          referenceAnswer: "Bài thơ viết theo thể thơ bảy chữ (3 khổ, mỗi khổ 4 dòng). Không gian thiên nhiên hiện lên trên vùng núi cao hiểm trở qua các chi tiết: triền đá xám, khe đất hẹp, vách đá, dốc quanh co.",
          scoringGuide: "0.5đ nêu đúng thể thơ bảy chữ; 0.5đ chỉ đúng không gian sườn núi đá hiểm trở."
        },
        {
          id: "4010_q2",
          number: 2,
          level: "thong_hieu",
          levelLabel: "Thông hiểu",
          points: 1.5,
          prompt: "Sự kết hợp giữa hình ảnh \"triền đá xám\", \"khe đất hẹp\" với sắc \"lúa chín vàng\" gợi lên ý nghĩa gì về sức sống con người vùng cao?",
          wordHint: "Phân tích thế đối sánh màu sắc và hoàn cảnh để rút ra ý nghĩa (4–5 câu).",
          keyClusters: [
            ["khac nghiet", "thien nhien", "can coi"],
            ["suc song manh liet", "kien cuong", "vuot kho", "ban tay con nguoi", "thanh qua"]
          ],
          referenceAnswer: "Sự đối lập giữa nền thiên nhiên khắc nghiệt, cằn cỗi (đá xám, đất hẹp) và sắc vàng ấm áp của mùa lúa chín làm nổi bật ý chí kiên cường, sức lao động bền bỉ của con người vùng cao: chính bàn tay cần cù đã làm nảy nở sự sống ngay trên đá sỏi.",
          scoringGuide: "0.75đ nêu được tương phản thiên nhiên khắc nghiệt — thành quả rực rỡ; 0.75đ khái quát vẻ đẹp bền bỉ, chinh phục hoàn cảnh."
        },
        {
          id: "4010_q3",
          number: 3,
          level: "phan_tich",
          levelLabel: "Phân tích",
          points: 2.0,
          prompt: "Phân tích hiệu quả nghệ thuật của hình ảnh \"Nụ cười người thắp sáng mùa no\" (khổ 2) và phép nhân hóa \"Nghe đất trời thầm nói lời yêu\" (khổ 3).",
          wordHint: "Làm rõ cả hai hình ảnh trên phương diện nghệ thuật ẩn dụ/nhân hóa và cảm xúc.",
          keyClusters: [
            ["an du", "thap sang", "lac quan", "niem tin", "am ap"],
            ["nhan hoa", "dat troi", "hoa hop", "gan bo", "yeu thuong"]
          ],
          referenceAnswer: "Ẩn dụ \"nụ cười... thắp sáng mùa no\" biến niềm vui tinh thần thành nguồn ánh sáng sưởi ấm cả bức tranh lao động vất vả (áo chàm đẫm mồ hôi, vai gùi cong). Tiếp đó, phép nhân hóa \"đất trời thầm nói lời yêu\" diễn tả sự giao hòa sâu sắc giữa con người và thiên nhiên sau ngày gặt: thiên nhiên như đáp lại công sức cần lao bằng sự bình yên, ngọt ngào.",
          scoringGuide: "1.0đ phân tích hình ảnh ẩn dụ ở khổ 2; 1.0đ phân tích phép nhân hóa ở khổ 3."
        },
        {
          id: "4010_q4",
          number: 4,
          level: "danh_gia",
          levelLabel: "Đánh giá, liên hệ",
          points: 1.5,
          prompt: "Từ bức tranh lao động trong bài thơ, hãy nhận xét về thái độ của chủ thể trữ tình trước cuộc sống con người vùng núi đá.",
          wordHint: "Đánh giá tình cảm nhân vật trữ tình và liên hệ giá trị nhân văn (4–5 câu).",
          keyClusters: [
            ["tran trong", "kham phuc", "yeu men", "gan bo", "tu hao"],
            ["lao dong", "vung cao", "niem vui binh di"]
          ],
          referenceAnswer: "Chủ thể trữ tình nhìn bức tranh gặt hái bằng ánh mắt trân trọng, cảm phục và trìu mến sâu sắc. Tác giả không chỉ cảm thương nỗi nhọc nhằn mà còn ngợi ca phẩm chất lạc quan, khả năng biến gian lao thành mùa gặt ấm no của đồng bào vùng cao.",
          scoringGuide: "Nêu rõ cảm xúc ngưỡng mộ, trân trọng lao động và gắn bó với thiên nhiên, con người."
        }
      ]
    },
    paragraph: {
      title: "Viết đoạn văn phân tích thơ (~200 chữ)",
      points: 4.0,
      targetWords: 200,
      promptType: "phan_tich_tho",
      prompt: "Viết một đoạn văn (khoảng 200 chữ) phân tích vẻ đẹp bức tranh lao động và tâm hồn con người trong hai khổ thơ đầu của bài \"Mùa gặt trên sườn núi đá\".",
      topic: "Phân tích hai khổ thơ đầu Mùa gặt trên sườn núi đá",
      rubricType: "paragraph",
      keywords: ["triền đá xám", "lúa chín vàng", "tiếng liềm", "áo chàm", "mồ hôi", "vai gùi", "nụ cười", "mùa no", "kiên cường", "lạc quan"],
      artKeywords: ["thơ bảy chữ", "nhịp thơ", "tương phản", "ẩn dụ", "động từ mạnh", "tính từ gợi tả", "âm hưởng khỏe khoắn"],
      criteria: [
        "Tái hiện khung cảnh thiên nhiên vừa khắc nghiệt vừa rực rỡ sắc vàng lúa chín ở sườn núi đá.",
        "Làm rõ nét khỏe khoắn qua âm thanh \"tiếng liềm vang cả lưng trời\" và sắc \"áo chàm đẫm mồ hôi\".",
        "Phân tích được chiều sâu tinh thần qua hình ảnh tương phản \"vách đá tưởng không sự sống\" với \"nụ cười người thắp sáng mùa no\".",
        "Chỉ ra đặc sắc nghệ thuật thơ 7 chữ, cách dùng động từ/tính từ giàu sức gợi và phép ẩn dụ."
      ],
      approaches: [
        {
          title: "Hướng 1: Phân tích theo cặp tương phản Thiên nhiên khắc nghiệt — Con người làm chủ",
          outline: [
            "Mở đoạn: Nêu ấn tượng chung về bức tranh mùa gặt khỏe khoắn, ấm tình người ở hai khổ đầu.",
            "Thân đoạn: (1) Bối cảnh gió rát, đá xám, khe đất hẹp tôn lên màu lúa vàng; (2) Vẻ đẹp lao động quả cảm (tiếng liềm, áo chàm, vai gùi) và điểm sáng tinh thần ở câu cuối khổ 2.",
            "Kết đoạn: Đánh giá sự hòa quyện giữa cảm hứng hiện thực và chất trữ tình ngợi ca."
          ]
        },
        {
          title: "Hướng 2: Đi theo hệ thống giác quan (thị giác, thính giác, cảm giác)",
          outline: [
            "Mở đoạn: Giới thiệu nghệ thuật khắc họa bằng nhiều giác quan trong hai khổ đầu.",
            "Thân đoạn: Sắc xám—vàng—chàm (thị giác), tiếng liềm vang (thính giác), gió rát và vai gùi cong (xúc giác) hội tụ vào ánh sáng ẩn dụ của nụ cười.",
            "Kết đoạn: Khẳng định tài năng gợi tả cô đọng của thể thơ bảy chữ."
          ]
        }
      ],
      sampleParagraph: "Hai khổ đầu của bài thơ \"Mùa gặt trên sườn núi đá\" đã khắc họa thành công bức tranh lao động vừa khắc nghiệt vừa ngời sáng vẻ đẹp tâm hồn con người vùng cao. Trên nền không gian đầy thử thách của \"gió thu thổi rát\", \"triền đá xám\" và \"khe đất hẹp\", sắc \"lúa chín vàng ôm lấy sườn đồi\" hiện lên như một phép màu được dệt nên từ mồ hôi và nghị lực. Âm thanh \"tiếng liềm vang cả lưng trời\" mở rộng biên độ không gian, biến công việc gặt hái thành bản nhạc khỏe khoắn. Bước sang khổ hai, ống kính trữ tình thu hẹp vào hình ảnh người lao động với \"áo chàm đẫm mồ hôi\" và \"vai gùi cong níu dốc quanh co\" — những chi tiết chân thực gợi bao gian nan. Tuy nhiên, nghệ thuật tương phản giữa \"vách đá tưởng không sự sống\" và ẩn dụ giàu chất thơ \"nụ cười người thắp sáng mùa no\" đã bừng lên chất lạc quan kiêu hãnh: con người không khuất phục trước đá núi mà chính họ là ngọn lửa tạo ra ấm no. Thể thơ bảy chữ nhịp nhàng cùng động từ giàu sức gợi khiến khổ thơ vừa mộc mạc vừa thấm đẫm tinh thần ngợi ca lao động."
    }
  },
  {
    code: "4011",
    title: "Đề Thông hiểu 02 — Truyện ngắn: Người thợ sửa đồng hồ ở ngõ Hạc",
    group: "thong_hieu",
    groupLabel: "Thông hiểu",
    genre: "truyen",
    genreLabel: "Truyện",
    promptType: "phan_tich_nhan_vat",
    promptTypeLabel: "Phân tích nhân vật",
    examCategory: "practice",
    examCategoryLabel: "Đề luyện tập theo mức độ Thông hiểu",
    matrixNote: "Cấu trúc luyện tập 50 phút (Đọc hiểu 4 câu + Đoạn văn 200 chữ phân tích nhân vật).",
    timeMinutes: 50,
    difficulty: "Thông hiểu",
    totalPoints: 10,
    sourceMeta: {
      title: "Người thợ sửa đồng hồ ở ngõ Hạc",
      author: "Nhóm biên soạn Heliora",
      source: "Ngữ liệu luyện tập biên soạn bởi Heliora — Ngữ văn 10",
      copyrightNote: "Văn bản sáng tác nội bộ phục vụ ôn luyện Ngữ văn 10."
    },
    reading: {
      title: "Đọc hiểu văn bản",
      points: 6.0,
      textTitle: "Người thợ sửa đồng hồ ở ngõ Hạc",
      textAuthor: "Nhóm biên soạn Heliora",
      textGenre: "Truyện ngắn (lược trích)",
      textContent: [
        "Ở góc đầu ngõ Hạc, tiệm sửa đồng hồ của ông Tư nhỏ vừa bằng một sải tay, kê vừa chiếc bàn gỗ sẫm màu và tấm biển đồng đã xỉn theo năm tháng. Người dân quanh khu phố trẻ dần, hầu hết xem giờ bằng điện thoại thông minh; những chiếc đồng hồ đeo tay rẻ tiền hỏng pin thường bị bỏ vào ngăn kéo chứ chẳng mấy ai mang đi sửa. Nhưng ông Tư vẫn mở cửa đều đặn từ bảy giờ sáng, kẹp chiếc kính lúp đen vào hốc mắt, tỉ mỉ gắp từng bánh răng bé hơn hạt vừng.",
        "Một chiều cuối tuần, cậu học sinh tên Minh hớt hải chạy vào, đặt lên bàn chiếc đồng hồ quả lắc mặt số nứt kính mà bố cậu để lại trước khi đi công tác xa đảo. Cửa hàng lớn ngoài phố bảo máy cũ quá, không có linh kiện thay, khuyên cậu mua máy điện tử mới. Ông Tư nheo mắt soi rất lâu, khẽ gật đầu: \"Còn cứu được, chỉ mất công chờ ông mấy hôm để tiện lại trục nhỏ\".",
        "Suốt ba buổi tối liền, đèn bàn trong hốc tiệm nhỏ sáng tới khuya. Khi trao lại chiếc đồng hồ chạy đều nhịp tích tắc trong veo, ông Tư chỉ lấy công đúng bằng một bát phở sáng. Thấy Minh ngần ngại hỏi vì sao ông vất vả thế cho một món đồ cũ, ông lão đặt bàn tay gân guốc lên mặt kính mới: \"Có những thứ hỏng rồi người ta mua cái mới được, nhưng nhịp thời gian của kỷ niệm thì chẳng tiệm nào bán thay thế nổi, cháu ạ\"."
      ].join("\n\n"),
      questions: [
        {
          id: "4011_q1",
          number: 1,
          level: "nhan_biet",
          levelLabel: "Nhận biết",
          points: 1.0,
          prompt: "Tìm các chi tiết miêu tả không gian tiệm sửa đồng hồ và ngoại hình, cử chỉ làm việc của ông Tư.",
          wordHint: "Trích chọn chính xác từ ngữ trong đoạn văn 1.",
          keyClusters: [
            ["nho vua bang mot sai tay", "ban go sam mau", "tam bien dong xiin"],
            ["kinh lup den", "ti mi", "banh rang be hon hat vung", "ban tay gan guoc"]
          ],
          referenceAnswer: "Không gian tiệm nhỏ bằng một sải tay, có chiếc bàn gỗ sẫm màu và tấm biển đồng xỉn màu. Khi làm việc, ông Tư kẹp chiếc kính lúp đen vào hốc mắt, tỉ mỉ gắp từng bánh răng nhỏ hơn hạt vừng bằng đôi bàn tay gân guốc.",
          scoringGuide: "0.5đ nêu chi tiết không gian; 0.5đ nêu chi tiết cử chỉ/ngoại hình ông Tư."
        },
        {
          id: "4011_q2",
          number: 2,
          level: "thong_hieu",
          levelLabel: "Thông hiểu",
          points: 1.5,
          prompt: "Vì sao ông Tư quyết định tự tay tiện lại trục nhỏ suốt ba buổi tối để sửa chiếc đồng hồ cũ thay vì khuyên Minh mua cái mới như tiệm lớn ngoài phố?",
          wordHint: "Trả lời 3–5 câu, gắn với tình huống và tâm niệm nghề nghiệp của nhân vật.",
          keyClusters: [
            ["ky niem", "tinh cam", "nguoi bo", "khong thay the duoc"],
            ["yeu nghe", "tan tam", "tran trong qua khu", "nang niu gia tri tinh than"]
          ],
          referenceAnswer: "Bởi ông Tư hiểu giá trị của chiếc đồng hồ không nằm ở giá tiền mà ở tình cảm cha con và ký ức gia đình gửi gắm trong đó. Đồng thời, hành động ấy thể hiện lòng yêu nghề, sự tận tâm và ý thức nâng niu những giá trị tinh thần bền vững.",
          scoringGuide: "0.75đ nêu ý nghĩa kỷ niệm đối với Minh; 0.75đ làm rõ lòng yêu nghề và sự thấu hiểu của ông Tư."
        },
        {
          id: "4011_q3",
          number: 3,
          level: "phan_tich",
          levelLabel: "Phân tích",
          points: 2.0,
          prompt: "Nhận xét về ý nghĩa của sự đối sánh giữa \"tiệm lớn ngoài phố\" với \"hốc tiệm nhỏ\" của ông Tư trong cách khắc họa nhân vật.",
          wordHint: "Phân tích vai trò của phép đối sánh trong nghệ thuật xây dựng nhân vật.",
          keyClusters: [
            ["doi lap", "tuong phan"],
            ["thuc dung", "nhanh chong", "thuong mai", "kien nhan", "tam huyet", "gia tri tinh than"],
            ["lam noi bat nhan cach", "chieu sau nhan vat"]
          ],
          referenceAnswer: "Sự đối sánh giữa tiệm lớn ngoài phố (hoạt động theo logic thị trường, thấy phức tạp thì bỏ qua, khuyên thay mới) và tiệm nhỏ của ông Tư (sẵn sàng thức ba đêm tiện trục, chỉ lấy tiền công tượng trưng) làm nổi bật phẩm chất lặng thầm mà cao quý của người thợ già: ông không sửa vật dụng để tối đa lợi nhuận mà sửa để giữ gìn ký ức cho con người.",
          scoringGuide: "1.0đ chỉ rõ hai thái độ khác biệt; 1.0đ phân tích tác dụng tôn vinh nhân cách nhân vật."
        },
        {
          id: "4011_q4",
          number: 4,
          level: "danh_gia",
          levelLabel: "Đánh giá, liên hệ",
          points: 1.5,
          prompt: "Câu nói cuối truyện: \"Có những thứ hỏng rồi người ta mua cái mới được, nhưng nhịp thời gian của kỷ niệm thì chẳng tiệm nào bán thay thế nổi\" gợi cho em suy nghĩ gì về văn hóa tiêu dùng \"dùng một lần rồi bỏ\" hôm nay?",
          wordHint: "Trình bày suy nghĩ sâu sắc, có dẫn chứng ngắn hoặc góc nhìn thực tế (4–6 câu).",
          keyClusters: [
            ["tieu dung nhanh", "bo di", "sua chua", "giu gin"],
            ["tinh cam", "ky uc", "bao ve moi truong", "tran trong"]
          ],
          referenceAnswer: "Câu nói nhắc nhở người trẻ không nên để lối sống vội vàng và văn hóa tiêu dùng bỏ đi cái cũ làm chai sạn cảm xúc trước những vật mang dấu ấn tình thân. Học cách sửa chữa, gìn giữ đồ đạc gắn với ký ức vừa là lòng biết ơn quá khứ vừa là cách sống chậm rãi, trân trọng những giá trị phi vật chất giữa nhịp sống hiện đại.",
          scoringGuide: "Liên hệ đúng thông điệp câu nói với thói quen tiêu dùng hiện đại một cách thuyết phục."
        }
      ]
    },
    paragraph: {
      title: "Viết đoạn văn phân tích nhân vật (~200 chữ)",
      points: 4.0,
      targetWords: 200,
      promptType: "phan_tich_nhan_vat",
      prompt: "Viết một đoạn văn (khoảng 200 chữ) phân tích vẻ đẹp nhân vật ông Tư trong truyện ngắn \"Người thợ sửa đồng hồ ở ngõ Hạc\".",
      topic: "Phân tích vẻ đẹp nhân vật ông Tư trong Người thợ sửa đồng hồ ở ngõ Hạc",
      rubricType: "paragraph",
      keywords: ["ông Tư", "tỉ mỉ", "yêu nghề", "đồng hồ", "bánh răng", "kỷ niệm", "ba buổi tối", "nhân hậu", "lặng lẽ", "bản lĩnh nghề"],
      artKeywords: ["ngoại hình", "hành động", "ngôn ngữ đối thoại", "chi tiết đắt giá", "tương phản", "ngôi kể thứ ba"],
      criteria: [
        "Tâm huyết và đôi tay khéo léo với nghề (kiên nhẫn mở cửa hàng ngày dù ít khách, kẹp kính lúp gắp bánh răng nhỏ).",
        "Sự tận tụy, coi trọng giá trị tinh thần hơn vật chất (thức 3 đêm tiện trục nhỏ, chỉ lấy công tượng trưng).",
        "Tâm hồn nhân hậu, sâu sắc qua lời nói cuối truyện về 'nhịp thời gian của kỷ niệm'.",
        "Nghệ thuật khắc họa nhân vật qua không gian hẹp, cử chỉ tinh tế, đối thoại cô đọng và tương phản với tiệm lớn."
      ],
      approaches: [
        {
          title: "Hướng 1: Phân tích theo ba phương diện của nhân vật (Nghề nghiệp — Tấm lòng — Triết lý sống)",
          outline: [
            "Mở đoạn: Giới thiệu ông Tư là hình tượng người thợ truyền thống tận tụy và nhân hậu.",
            "Thân đoạn: (1) Sự thủy chung và tỉ mỉ với nghề sửa đồng hồ cổ; (2) Tấm lòng sẻ chia với cậu học trò qua ba đêm thức trắng và mức công giản dị; (3) Chiều sâu suy ngẫm qua lời thoại khép truyện.",
            "Kết đoạn: Nghệ thuật miêu tả qua chi tiết nhỏ, đối thoại đắt giá để làm sáng lên nhân cách."
          ]
        },
        {
          title: "Hướng 2: Tập trung vào sự tương phản giữa 'vật chất chật hẹp' và 'tấm lòng rộng lớn'",
          outline: [
            "Mở đoạn: Nêu nghịch lý đẹp ở nhân vật ông Tư trong một góc ngõ nhỏ.",
            "Thân đoạn: Từ tiệm nhỏ một sải tay và chiếc biển xỉn màu đến ánh sáng ba đêm đèn bàn bảo vệ kỷ niệm cho người khác.",
            "Kết đoạn: Tôn vinh sức sống bền bỉ của vẻ đẹp nghề thủ công và tình người."
          ]
        }
      ],
      sampleParagraph: "Nhân vật ông Tư trong truyện ngắn \"Người thợ sửa đồng hồ ở ngõ Hạc\" để lại ấn tượng sâu sắc về một người thợ già tận tụy, thủy chung với nghề và giàu lòng nhân hậu. Dù nhịp sống hiện đại khiến ít người còn dùng đồng hồ cơ, ông vẫn mở cửa từ bảy giờ sáng trong căn tiệm nhỏ vừa một sải tay, kẹp kính lúp tỉ mỉ chăm chút từng bánh răng bé hơn hạt vừng. Vẻ đẹp tâm hồn ông tỏa sáng rõ nhất qua tình huống sửa chiếc đồng hồ kỷ niệm cho cậu học sinh Minh. Đặt trong thế đối sánh với tiệm lớn ngoài phố vốn ngại việc khó để khuyên khách mua mới, ông Tư lại thức suốt ba buổi tối để tiện lại trục nhỏ rồi chỉ nhận công ngang bát phở sáng. Hành động ấy xuất phát từ sự trân trọng sâu sắc đối với tình cảm cha con và quá khứ của người khác, như chính lời ông tâm niệm về \"nhịp thời gian của kỷ niệm\" không tiệm nào bán nổi. Bằng nghệ thuật xây dựng không gian cô đọng, cử chỉ giàu sức gợi và lời thoại kết đắt giá, tác giả đã tạc nên chân dung một nhân cách lặng thầm mà tỏa sáng ấm áp giữa phố thị đổi thay."
    }
  },
  {
    code: "4012",
    title: "Đề Thông hiểu 03 — Nghị luận: Ánh sáng của câu hỏi biết nghi ngờ",
    group: "thong_hieu",
    groupLabel: "Thông hiểu",
    genre: "nghi_luan",
    genreLabel: "Văn bản nghị luận",
    promptType: "nghi_luan_xa_hoi",
    promptTypeLabel: "Nghị luận về một vấn đề xã hội",
    examCategory: "practice",
    examCategoryLabel: "Đề luyện tập theo mức độ Thông hiểu",
    matrixNote: "Cấu trúc luyện tập 60 phút (Đọc hiểu 4 câu 4.0đ + Bài văn NLXH ~500 chữ 6.0đ).",
    timeMinutes: 60,
    difficulty: "Thông hiểu",
    totalPoints: 10,
    sourceMeta: {
      title: "Ánh sáng của câu hỏi biết nghi ngờ",
      author: "Nhóm biên soạn Heliora",
      source: "Ngữ liệu luyện tập biên soạn bởi Heliora — Ngữ văn 10",
      copyrightNote: "Văn bản nghị luận biên soạn nội bộ phục vụ ôn luyện Ngữ văn 10."
    },
    reading: {
      title: "Đọc hiểu văn bản",
      points: 4.0,
      textTitle: "Ánh sáng của câu hỏi biết nghi ngờ",
      textAuthor: "Nhóm biên soạn Heliora",
      textGenre: "Văn bản nghị luận xã hội",
      textContent: [
        "Trong lớp học truyền thống, người ta thường khen ngợi những cánh tay giơ lên thật nhanh để đọc vanh vách đáp án đúng có sẵn trong sách. Ít khi người ta dừng lại khen ngợi một câu hỏi ngập ngừng: \"Thưa thầy, liệu kết luận này có còn ngoại lệ nào khác không?\". Thế nhưng, lịch sử tri thức nhân loại lại hiếm khi tiến lên nhờ những cái gật đầu đồng thuận tức thì; nó trưởng thành từ những câu hỏi dám nghi ngờ điều tưởng chừng hiển nhiên.",
        "Nghi ngờ khoa học hoàn toàn khác với thói đa nghi hay phủ nhận bừa bãi mọi giá trị. Kẻ đa nghi chỉ chăm chăm bác bỏ để tỏ ra khác người mà không đưa ra bằng chứng, khiến cuộc đối thoại đi vào ngõ cụt. Trái lại, người có tư duy phản biện biết đặt câu hỏi dựa trên tinh thần cầu thị: kiểm tra nguồn gốc thông tin, thử đặt giả thuyết ngược lại và sẵn sàng sửa sai khi bằng chứng thuyết phục xuất hiện.",
        "Trong môi trường học tập và không gian mạng hiện nay, thói quen tiếp nhận thụ động dễ biến người trẻ thành bản sao của đám đông. Một nhận định sai lệch khi được chia sẻ hàng nghìn lần bỗng mang vẻ ngoài của chân lý. Khi đó, một câu hỏi bình tĩnh kiểu \"Bằng chứng đâu?\" hay \"Có góc nhìn nào bị bỏ sót?\" giống như ngọn gió thổi tan lớp sương mù ngộ nhận, giúp ta giữ được đôi mắt sáng và lòng can đảm trí tuệ."
      ].join("\n\n"),
      questions: [
        {
          id: "4012_q1",
          number: 1,
          level: "nhan_biet",
          levelLabel: "Nhận biết",
          points: 0.75,
          prompt: "Theo đoạn 2, tác giả phân biệt sự khác nhau cơ bản nào giữa \"nghi ngờ khoa học\" và \"thói đa nghi\"?",
          wordHint: "Nêu rõ hai vế đối chiếu trực tiếp từ văn bản.",
          keyClusters: [
            ["da nghi", "phu nhan bua bai", "khong bang chung", "khac nguoi"],
            ["phan bien", "cau thi", "kiem tra nguon", "san sang sua sai", "co bang chung"]
          ],
          referenceAnswer: "Thói đa nghi chỉ phủ nhận bừa bãi để tỏ ra khác người mà không cần bằng chứng; còn nghi ngờ khoa học (tư duy phản biện) dựa trên tinh thần cầu thị, biết kiểm chứng nguồn tin, đặt giả thuyết ngược lại và sẵn sàng tiếp thu, sửa sai trước bằng chứng thuyết phục.",
          scoringGuide: "0.75đ chỉ đúng hai đặc điểm đối lập của đa nghi và nghi ngờ khoa học."
        },
        {
          id: "4012_q2",
          number: 2,
          level: "thong_hieu",
          levelLabel: "Thông hiểu",
          points: 1.0,
          prompt: "Vì sao tác giả cho rằng \"một nhận định sai lệch khi được chia sẻ hàng nghìn lần bỗng mang vẻ ngoài của chân lý\"?",
          wordHint: "Giải thích tâm lý đám đông và hiệu ứng lặp lại trong không gian mạng (3–4 câu).",
          keyClusters: [
            ["tam ly dam dong", "hieu ung so dong", "lap lai nhieu lan"],
            ["tiep nhan thu dong", "ngo nhan", "khong kiem chung"]
          ],
          referenceAnswer: "Do tâm lý tiếp nhận thụ động và tin theo số đông: khi một thông tin sai lệch xuất hiện dày đặc trên mạng xã hội, nhiều người dễ lầm tưởng độ phổ biến đồng nghĩa với tính xác thực và bỏ qua bước kiểm chứng.",
          scoringGuide: "Giải thích đúng tác động của hiệu ứng đám đông và sự lười kiểm chứng."
        },
        {
          id: "4012_q3",
          number: 3,
          level: "phan_tich",
          levelLabel: "Phân tích",
          points: 1.25,
          prompt: "Chỉ ra cách lập luận và tác dụng của việc tác giả mở đầu bằng sự đối chiếu giữa \"những cái gật đầu đồng thuận\" và \"câu hỏi ngập ngừng\".",
          wordHint: "Phân tích nghệ thuật vào đề và phép lập luận bác bỏ — khẳng định.",
          keyClusters: [
            ["vao de truc tiep", "doi chieu", "tuong phan", "dat van de hap dan"],
            ["pha vo dinh kien", "de cao tu duy phan bien", "cau hoi hay"]
          ],
          referenceAnswer: "Tác giả mở đầu bằng thói quen quen thuộc trong lớp học (chỉ khen đáp án đúng sẵn có) rồi đối chiếu ngay với lịch sử tri thức nhân loại (tiến lên nhờ dám đặt nghi vấn). Cách lập luận đối sánh đó gây bất ngờ, khơi gợi người đọc nhìn lại thói quen học tập thụ động và đề cao giá trị đích thực của câu hỏi phản biện.",
          scoringGuide: "0.5đ nêu đúng thao tác lập luận; 0.75đ phân tích hiệu quả thuyết phục."
        },
        {
          id: "4012_q4",
          number: 4,
          level: "van_dung",
          levelLabel: "Vận dụng",
          points: 1.0,
          prompt: "Trong thực tế thảo luận nhóm ở lớp, làm thế nào để đặt một câu hỏi phản biện vừa giữ được sự tôn trọng bạn bè vừa giúp vấn đề sáng tỏ hơn?",
          wordHint: "Nêu nguyên tắc ứng xử và cách đặt câu hỏi cụ thể (3–5 câu).",
          keyClusters: [
            ["ton trong", "lich su", "khach quan", "tap trung vao van de"],
            ["dua tren ly le", "lang nghe", "khong cong kich ca nhan"]
          ],
          referenceAnswer: "Cần lắng nghe hết ý kiến của bạn, ghi nhận điểm hợp lý trước khi nêu thắc mắc, hướng câu hỏi vào lập luận hoặc dẫn chứng thay vì công kích cá nhân (ví dụ: \"Mình đồng ý ở ý này, nhưng nếu xét trường hợp X thì kết luận có thay đổi không?\").",
          scoringGuide: "Đưa ra cách đặt câu hỏi văn minh, mang tính xây dựng."
        }
      ]
    },
    essay: {
      title: "Viết bài văn nghị luận xã hội (~500 chữ)",
      points: 6.0,
      targetWords: 500,
      promptType: "nghi_luan_xa_hoi",
      prompt: "Từ gợi mở của văn bản đọc hiểu, hãy viết bài văn nghị luận (khoảng 500 chữ) bàn về tầm quan trọng của tư duy độc lập và tinh thần dám đặt câu hỏi đối với người trẻ ngày nay.",
      topic: "Tầm quan trọng của tư duy độc lập và tinh thần dám đặt câu hỏi đối với người trẻ",
      rubricType: "essay",
      keywords: ["tư duy độc lập", "đặt câu hỏi", "phản biện", "đám đông", "kiểm chứng", "bản lĩnh", "sáng tạo", "tránh đa nghi", "tri thức", "chủ động"],
      artKeywords: ["mở bài", "luận điểm", "phân tích", "dẫn chứng", "phản biện", "mở rộng", "liên kết đoạn", "kết bài"],
      criteria: [
        "Xác định đúng vấn đề: vai trò của tư duy độc lập và tinh thần đặt câu hỏi có cơ sở với giới trẻ.",
        "Bố cục 3 phần rõ ràng (Mở bài - Thân bài nhiều đoạn tách bạch luận điểm - Kết bài).",
        "Triển khai hợp lý các luận điểm: giải thích, phân tích lợi ích trong học tập/cuộc sống/không gian mạng, phân biệt với bảo thủ/đa nghi cực đoan, bài học hành động.",
        "Dẫn chứng chọn lọc, tự nhiên (khoa học, học đường hoặc đời sống số), phân tích sắc sảo.",
        "Hành văn chuẩn xác, liên kết giữa các đoạn mượt mà, dung lượng đạt khoảng 500 chữ."
      ],
      approaches: [
        {
          title: "Hướng 1: Lập luận quy chuẩn 4 chặng (Giải thích -> Chứng minh tầm quan trọng -> Bàn luận mở rộng ranh giới -> Bài học)",
          outline: [
            "Mở bài: Dẫn từ thực trạng tiếp nhận thông tin nhanh hiện nay để nêu vấn đề tư duy độc lập và dám đặt câu hỏi.",
            "Thân bài — Đoạn 1 (Giải thích): Tư duy độc lập không phải cố chấp làm ngược, mà là năng lực tự kiểm chứng và suy xét bằng lý lẽ riêng.",
            "Thân bài — Đoạn 2 (Tầm quan trọng): Giúp học sâu hiểu bản chất, tạo đột phá sáng tạo và miễn dịch trước tin giả/hiệu ứng đám đông (kèm dẫn chứng).",
            "Thân bài — Đoạn 3 (Phản đề & ranh giới): Phê phán sự thụ động rập khuôn đồng thời lưu ý phân biệt phản biện cầu thị với thói ngụy biện, công kích.",
            "Thân bài — Đoạn 4 (Giải pháp): Rèn đọc đa chiều, đặt câu hỏi 'vì sao/bằng chứng nào', dám thử nghiệm.",
            "Kết bài: Khẳng định câu hỏi đúng là khởi đầu của trưởng thành trí tuệ."
          ]
        },
        {
          title: "Hướng 2: Tiếp cận theo trục đối thoại Cá nhân — Cộng đồng",
          outline: [
            "Mở bài: Đặt câu hỏi vì sao có những người trẻ đi đầu trong khi nhiều người mãi đi theo lối mòn.",
            "Thân bài: (1) Với cá nhân: thoát khỏi vùng an toàn tri thức, làm chủ lựa chọn nghề nghiệp; (2) Với cộng đồng: thúc đẩy đối thoại cởi mở, sửa chữa sai lầm tập thể; (3) Điều kiện để tư duy độc lập không biến thành cực đoan.",
            "Kết bài: Rút ra thông điệp hành động cho bản thân học sinh lớp 10."
          ]
        }
      ],
      sampleEssay: "Trong dòng chảy cuồn cuộn của thông tin đa chiều hôm nay, người trẻ dễ dàng tìm thấy hàng ngàn câu trả lời chỉ sau một cú nhấp chuột, nhưng điều làm nên bản lĩnh thật sự lại nằm ở việc biết tự đặt ra những câu hỏi đúng. Chính vì vậy, rèn luyện tư duy độc lập và tinh thần dám đặt câu hỏi có vai trò đặc biệt quan trọng giúp thế hệ trẻ trưởng thành vững vàng về trí tuệ lẫn nhân cách.\n\nTrước hết, cần hiểu đúng tư duy độc lập là năng lực tự quan sát, phân tích và đánh giá vấn đề dựa trên bằng chứng và lý lẽ khách quan chứ không sao chép thụ động ý kiến số đông. Gắn liền với đó là tinh thần dám đặt câu hỏi: biết hoài nghi những điều chưa sáng tỏ, không ngại hỏi \"tại sao\" hoặc \"liệu còn cách tiếp cận nào khác\". Đó là thái độ cầu thị đi tìm sự thật, hoàn toàn khác với thói bướng bỉnh phủ nhận tất cả để tỏ ra khác biệt.\n\nTrong học tập và cuộc sống, tư duy độc lập là động lực giúp người trẻ đi tới tận cùng bản chất tri thức. Một học sinh không học vẹt bài văn mẫu mà biết đặt câu hỏi về dụng ý nghệ thuật của tác giả sẽ hình thành năng lực cảm thụ thực chất. Xa hơn, trong lịch sử khoa học, biết bao bước ngoặt vĩ đại từ thuyết nhật tâm của Cô-péc-ních đến những khám phá vật lý hiện đại đều bắt nguồn từ bản lĩnh đặt nghi vấn trước những điều hàng thế kỷ vẫn mặc nhiên tin là đúng. Ở kỷ nguyên mạng xã hội, khi tin giả và hiệu ứng đám đông dễ dẫn dắt dư luận, tinh thần phản biện tỉnh táo chính là tấm khiên bảo vệ người trẻ khỏi sự cả tin và lối sống a dua.\n\nTuy nhiên, tư duy độc lập không đồng nghĩa với việc bảo thủ hay tự tách mình khỏi sự lắng nghe. Phản biện thiếu nền tảng tri thức và thiếu sự tôn trọng dễ trượt thành đa nghi cực đoan, gây chia rẽ. Song đáng lo hơn cả hiện nay vẫn là thái độ an phận, ngại nêu chính kiến vì sợ sai hoặc sợ lạc lõng giữa tập thể.\n\nĐể nuôi dưỡng năng lực quý giá này, mỗi học sinh cần tập thói quen đọc nhiều nguồn đối chiếu thay vì chỉ xem một chiều, tích cực trao đổi trong giờ học bằng những câu hỏi có dẫn chứng cụ thể và giữ sự bình tĩnh để sẵn sàng chỉnh sửa quan điểm khi có lý lẽ thuyết phục hơn. Tóm lại, dám hỏi và tự tư duy chính là chiếc la bàn giúp tuổi trẻ không bị hòa tan, từng bước kiến tạo giá trị riêng cho bản thân và đóng góp tích cực cho xã hội."
    }
  },
  // ==================== NHÓM VẬN DỤNG (4013 - 4015) ====================
  {
    code: "4013",
    title: "Đề Vận dụng 01 — Thơ hiện đại: Lá thư viết trên toa tàu đêm",
    group: "van_dung",
    groupLabel: "Vận dụng",
    genre: "tho",
    genreLabel: "Thơ",
    promptType: "phan_tich_tho",
    promptTypeLabel: "Phân tích thơ",
    examCategory: "practice",
    examCategoryLabel: "Đề luyện tập theo mức độ Vận dụng",
    matrixNote: "Cấu trúc luyện tập 75 phút (Đọc hiểu 4 câu 4.0đ + Bài văn Phân tích thơ ~500 chữ 6.0đ).",
    timeMinutes: 75,
    difficulty: "Vận dụng",
    totalPoints: 10,
    sourceMeta: {
      title: "Lá thư viết trên toa tàu đêm",
      author: "Nhóm biên soạn Heliora",
      source: "Ngữ liệu luyện tập biên soạn bởi Heliora — Ngữ văn 10",
      copyrightNote: "Văn bản sáng tác nội bộ phục vụ ôn luyện Ngữ văn 10."
    },
    reading: {
      title: "Đọc hiểu văn bản",
      points: 4.0,
      textTitle: "Lá thư viết trên toa tàu đêm",
      textAuthor: "Nhóm biên soạn Heliora",
      textGenre: "Thơ hiện đại (8 chữ — tự do)",
      textContent: [
        "Con tàu cắt ngang đồng khuya sương lạnh,",
        "Ô cửa kính nhòe ánh đèn ga xép lùi xa,",
        "Ngọn đèn đọc sách rung theo từng nhịp sắt,",
        "Chữ trên trang giấy nghiêng ngả nhớ nhà.",
        "",
        "Đêm nay toa vắng chỉ nghe tiếng gió,",
        "Chiếc ba lô cũ đặt cạnh vai gầy,",
        "Gửi lại sau lưng con đê mùa nước nổi,",
        "Mang theo giùm mẹ nắm cốm đầu tay.",
        "",
        "Người bạn trẻ ngồi ghế bên chợp mắt,",
        "Chiếc áo khoác bạc vai giấu giấc mơ xa,",
        "Tất cả chúng tôi trên chuyến tàu phương Bắc,",
        "Đều giữ một miền quê dưới ánh đèn khuya.",
        "",
        "Bút dừng lại khi bình minh sắp hé,",
        "Ngoài chân trời thành phố đã hiện dần,",
        "Lá thư chưa gửi cất sâu vào ngăn cặp,",
        "Làm ngọn lửa ấm sưởi bước thanh xuân."
      ].join("\n"),
      questions: [
        {
          id: "4013_q1",
          number: 1,
          level: "nhan_biet",
          levelLabel: "Nhận biết",
          points: 0.75,
          prompt: "Xác định nhân vật trữ tình và hoàn cảnh viết lá thư trong bài thơ.",
          wordHint: "Nêu rõ người viết, thời gian và không gian.",
          keyClusters: [
            ["nguoi con xa que", "nguoi tre", "hanh khach"],
            ["tren toa tau dem", "chuyen tau dem", "roi que ra thanh pho"]
          ],
          referenceAnswer: "Nhân vật trữ tình là một người trẻ rời quê lên thành phố trên chuyến tàu đêm (xưng \"tôi\" / \"con\" với mẹ). Lá thư được viết vào ban đêm trong toa tàu vắng giữa hành trình đi qua đồng khuya tới lúc bình minh sắp hé.",
          scoringGuide: "0.75đ xác định đúng nhân vật trữ tình và không gian thời gian viết thư."
        },
        {
          id: "4013_q2",
          number: 2,
          level: "thong_hieu",
          levelLabel: "Thông hiểu",
          points: 1.0,
          prompt: "Hình ảnh \"nắm cốm đầu tay\" và \"miền quê dưới ánh đèn khuya\" mang ý nghĩa biểu tượng gì đối với những người trẻ trên chuyến tàu?",
          wordHint: "Trả lời 3–4 câu về giá trị tinh thần của quê hương và gia đình.",
          keyClusters: [
            ["hanh trang tinh than", "tinh me", "ky uc que huong"],
            ["diem tua", "khong quen coi nguon", "suc manh"]
          ],
          referenceAnswer: "Đó là hành trang tinh thần vô giá: gói ghém tình thương của mẹ, ký ức ruộng đồng và gốc rễ quê hương. Dù đi tới thành phố xa xôi, chính miền quê nằm sâu trong tâm thức ấy tiếp thêm hơi ấm và bản sắc để người trẻ không lạc lối.",
          scoringGuide: "Làm rõ tầng nghĩa hành trang tình cảm, tình mẫu tử và điểm tựa quê hương."
        },
        {
          id: "4013_q3",
          number: 3,
          level: "phan_tich",
          levelLabel: "Phân tích",
          points: 1.25,
          prompt: "Phân tích giá trị biểu đạt của dòng thơ: \"Ngọn đèn đọc sách rung theo từng nhịp sắt / Chữ trên trang giấy nghiêng ngả nhớ nhà\".",
          wordHint: "Chú ý nghệ thuật chuyển đổi cảm giác / nhân hóa và nhịp điệu câu thơ.",
          keyClusters: [
            ["chuyen dong tau", "nhap nhip", "rung", "nghieng nga"],
            ["noi nho xon xang", "kho ta", "khong yen", "tam trang bo hoi"]
          ],
          referenceAnswer: "Hình ảnh nét chữ \"nghiêng ngả nhớ nhà\" vừa tả chân thực độ rung lắc của toa tàu đêm vừa như sự chuyển đổi cảm giác độc đáo: nỗi nhớ quê hương thấm cả vào từng con chữ, khiến tâm trạng bồn chồn, xao xuyến không yên hiện lên hữu hình trên trang giấy.",
          scoringGuide: "Chỉ ra được sự hòa quyện giữa chuyển động vật lý của con tàu và nhịp rung động nội tâm."
        },
        {
          id: "4013_q4",
          number: 4,
          level: "van_dung",
          levelLabel: "Vận dụng",
          points: 1.0,
          prompt: "Lá thư kết thúc bằng việc \"chưa gửi cất sâu vào ngăn cặp / Làm ngọn lửa ấm sưởi bước thanh xuân\". Theo em, vì sao có những tình cảm không nhất thiết gửi đi ngay mà vẫn có sức nâng đỡ lớn lao?",
          wordHint: "Trả lời chân thành, giàu suy ngẫm (4–5 câu).",
          keyClusters: [
            ["noi niem rieng", "dong luc ben trong", "loi hua tham", "truong thanh"],
            ["tinh cam gia dinh", "luon hien huu", "suoi am"]
          ],
          referenceAnswer: "Bởi khi được viết ra bằng tất cả chân thành và cất giữ trang trọng bên mình, lá thư trở thành lời tự nhủ và lời hứa thầm lặng của tuổi trẻ trước cuộc đời mới: mang theo tình thương của mẹ như nguồn nội lực âm thầm sưởi ấm trước mọi thử thách nơi đất khách.",
          scoringGuide: "Lý giải thấu đáo ý nghĩa nội lực tinh thần của lá thư."
        }
      ]
    },
    essay: {
      title: "Viết bài văn phân tích thơ (~500 chữ)",
      points: 6.0,
      targetWords: 500,
      promptType: "phan_tich_tho",
      prompt: "Viết một bài văn nghị luận (khoảng 500 chữ) phân tích bài thơ \"Lá thư viết trên toa tàu đêm\" để làm rõ cảm hứng quê hương và khát vọng tuổi trẻ.",
      topic: "Phân tích bài thơ Lá thư viết trên toa tàu đêm",
      rubricType: "essay",
      keywords: ["toa tàu đêm", "ga xép", "nắm cốm", "nhịp sắt", "áo khoác bạc vai", "giấc mơ xa", "bình minh", "thanh xuân", "nỗi nhớ nhà", "quê hương"],
      artKeywords: ["hình ảnh giàu sức gợi", "nhịp điệu", "ẩn dụ", "tương phản sáng tối", "tâm trạng trữ tình", "kết cấu hành trình"],
      criteria: [
        "Xác định đúng mạch cảm xúc xuyên suốt hành trình từ đêm khuya rời quê tới bình minh vào thành phố.",
        "Phân tích được nỗi nhớ nhà tinh tế qua chi tiết ô cửa kính, đèn đọc sách, nét chữ nghiêng ngả và nắm cốm.",
        "Làm rõ sự mở rộng từ cái 'tôi' cá nhân sang cái 'chúng tôi' của thế hệ trẻ cùng mang giấc mơ xa.",
        "Chỉ ra đặc sắc nghệ thuật: không gian chuyển dịch trên tàu, tương phản đêm khuya — bình minh, ẩn dụ 'ngọn lửa ấm'.",
        "Bố cục Mở - Thân - Kết cân đối, lập luận chặt chẽ, hành văn giàu chất văn học (~500 chữ)."
      ],
      approaches: [
        {
          title: "Hướng 1: Bám sát hành trình thời gian & không gian của chuyến tàu (Khởi hành trong đêm -> Giao cảm đồng hành -> Hướng tới bình minh)",
          outline: [
            "Mở bài: Giới thiệu bài thơ và nét độc đáo của thi phẩm viết trên hành trình chuyển giao không gian quê hương — thành thị.",
            "Thân bài — Đoạn 1 (Khổ 1-2): Nỗi nhớ nhà thấm qua từng nhịp tàu, chi tiết ký ức gia đình (con đê mùa nước nổi, nắm cốm đầu tay).",
            "Thân bài — Đoạn 2 (Khổ 3): Từ nỗi niềm riêng chuyển sang bức chân dung thế hệ trẻ qua hình ảnh người bạn cùng toa áo bạc vai với 'giấc mơ xa'.",
            "Thân bài — Đoạn 3 (Khổ 4 & Nghệ thuật): Khép lại bằng ánh bình minh và hình ảnh ẩn dụ lá thư cất giữ làm ngọn lửa sưởi ấm thanh xuân; đánh giá nhịp điệu và hình ảnh.",
            "Kết bài: Khẳng định thông điệp đẹp về sự hòa quyện giữa tình quê và khát vọng đi xa."
          ]
        },
        {
          title: "Hướng 2: Khám phá cặp cảm hứng song hành 'Hoài niệm cội nguồn' và 'Khát vọng lên đường'",
          outline: [
            "Mở bài: Nêu quy luật tâm lý giàu chất thơ khi người trẻ bước ra thế giới rộng lớn.",
            "Thân bài: (1) Chiều sâu hoài niệm qua vật kỷ niệm và ánh sáng nhỏ trên tàu đêm; (2) Khí chất bền bỉ của những người trẻ cùng chia sẻ chuyến tàu phương Bắc; (3) Hiệu quả nghệ thuật chuyển dịch từ tối sang sáng.",
            "Kết bài: Ý nghĩa nhân văn đối với người trẻ trưởng thành."
          ]
        }
      ],
      sampleEssay: "\"Lá thư viết trên toa tàu đêm\" là một thi phẩm giàu chất trữ tình hiện đại, chạm tới miền ký ức quen thuộc của bao người trẻ khi lần đầu rời quê hương bước vào hành trình tự lập. Qua mạch cảm xúc chuyển dịch từ đêm khuya cô tịch đến khoảnh khắc bình minh ló rạng nơi đô thị, bài thơ hòa quyện thật tự nhiên giữa nỗi nhớ nhà da diết và khát vọng thanh xuân lặng lẽ mà bền bỉ.\n\nHai khổ thơ đầu tái hiện khung cảnh khởi hành đầy bâng khuâng trên chuyến tàu cắt ngang đồng khuya sương lạnh. Không gian bên ngoài lùi xa qua ô cửa kính nhòe ánh đèn ga xép, đối sánh với không gian thu nhỏ bên trong là ngọn đèn đọc sách chao rung theo từng nhịp sắt. Chi tiết \"Chữ trên trang giấy nghiêng ngả nhớ nhà\" vừa chân thực vừa tinh tế, bởi sự xóc nảy của đường ray như hòa làm một với nhịp xao xuyến trong lồng ngực người đi xa. Hành trang của nhân vật trữ tình thật giản dị: một chiếc ba lô cũ bên \"vai gầy\" và \"nắm cốm đầu tay\" mẹ gói ghém. Sợi dây gắn bó với con đê mùa nước nổi không kéo bước chân lùi lại, trái lại trở thành điểm tựa ấm áp ngay từ giây phút rời bến.\n\nBước sang khổ thứ ba, góc nhìn của bài thơ mở rộng từ nỗi niềm cá nhân sang đồng điệu thế hệ. Hình ảnh người bạn trẻ chợp mắt cạnh bên với \"chiếc áo khoác bạc vai giấu giấc mơ xa\" gợi lên vẻ đẹp của những thanh xuân bình dị mà giàu nghị lực. Đại từ \"tôi\" tự nhiên chuyển thành \"tất cả chúng tôi trên chuyến tàu phương Bắc\" đã tạo nên sự cộng hưởng xúc động: mỗi người trẻ mang một xuất phát điểm, một miền quê riêng, nhưng cùng chung niềm hi vọng và sợi dây thương nhớ giữ chặt dưới ánh đèn khuya.\n\nKhổ thơ cuối khép lại hành trình bằng sự chuyển điệu ánh sáng đầy lạc quan: \"Bút dừng lại khi bình minh sắp hé\". Nếu bóng đêm làm nỗi nhớ cồn cào thì chân trời thành phố trong ban mai lại mở ra trang đời mới đầy hứa hẹn. Việc nhân vật trữ tình cất sâu lá thư chưa gửi vào ngăn cặp khiến kỷ vật ấy hóa thành biểu tượng ẩn dụ: \"ngọn lửa ấm sưởi bước thanh xuân\". Tình cảm dành cho gia đình không cần ồn ào phô bày mà lặng lẽ chuyển hóa thành nghị lực bên trong.\n\nVề nghệ thuật, bài thơ thành công nhờ kết cấu song hành giữa chuyển động địa lý của đoàn tàu và sự trưởng thành trong tâm thế nhân vật trữ tình. Hệ thống hình ảnh đối lập ánh sáng — bóng tối cùng ngôn ngữ mộc mạc, nhịp thơ tự nhiên dễ đi vào lòng người. Đọc bài thơ, mỗi chúng ta càng thấm thía rằng: cội nguồn yêu thương chính là nguồn năng lượng bền vững nhất nâng bước tuổi trẻ đi xa."
    }
  },
  {
    code: "4014",
    title: "Đề Vận dụng 02 — Truyện ngắn: Cuộc gặp gỡ dưới mái hiên mưa tháng Sáu",
    group: "van_dung",
    groupLabel: "Vận dụng",
    genre: "truyen",
    genreLabel: "Truyện",
    promptType: "phan_tich_tinh_huong",
    promptTypeLabel: "Phân tích tình huống truyện",
    examCategory: "practice",
    examCategoryLabel: "Đề luyện tập theo mức độ Vận dụng",
    matrixNote: "Cấu trúc luyện tập 75 phút (Đọc hiểu 4 câu 4.0đ + Bài văn Phân tích tình huống truyện ~500 chữ 6.0đ).",
    timeMinutes: 75,
    difficulty: "Vận dụng",
    totalPoints: 10,
    sourceMeta: {
      title: "Cuộc gặp gỡ dưới mái hiên mưa tháng Sáu",
      author: "Nhóm biên soạn Heliora",
      source: "Ngữ liệu luyện tập biên soạn bởi Heliora — Ngữ văn 10",
      copyrightNote: "Văn bản sáng tác nội bộ phục vụ ôn luyện Ngữ văn 10."
    },
    reading: {
      title: "Đọc hiểu văn bản",
      points: 4.0,
      textTitle: "Cuộc gặp gỡ dưới mái hiên mưa tháng Sáu",
      textAuthor: "Nhóm biên soạn Heliora",
      textGenre: "Truyện ngắn (lược trích)",
      textContent: [
        "Suốt học kỳ hai năm lớp Mười, Lâm và Khải gần như không nói với nhau nửa lời dù bàn học chỉ cách một lối đi nhỏ. Mọi chuyện bắt đầu từ hôm công bố giải nhì cuộc thi Khoa học kỹ thuật cấp trường: dự án chung của hai đứa bị trừ điểm ở phần trình bày mô hình, và trong cơn nóng giận, Lâm buột miệng trách Khải vụng về còn Khải sập cửa bỏ đi không thèm giải thích. Từ đó, mỗi lần chạm mặt ở hành lang, cả hai đều lảng mắt nhìn ra sân trường.",
        "Chiều tháng Sáu, cơn mưa giông bất ngờ trút xuống đúng lúc tan câu lạc bộ. Lâm đạp xe ra tới ngã ba phố Cũ thì tuột xích ngay trước mái hiên đóng cửa của một tiệm sách vắng. Đang loay hoay với bàn tay dính đầy dầu mỡ dưới màn mưa trắng xóa, Lâm bỗng thấy chiếc áo mưa màu xanh sẫm che ngang đầu mình. Ngẩng lên, cậu sững người: người đứng dưới mưa cầm chiếc kìm nhỏ mượn từ nhà dân bên cạnh chính là Khải.",
        "Cả hai im lặng gần một phút, chỉ có tiếng nước mưa gõ đều trên mái tôn. Khải cúi xuống gài lại sợi xích căng tới đau ngón tay rồi mới khẽ nói: \"Hôm thuyết trình trước tết, thực ra tớ bị sốt từ sáng nhưng không nói với cậu vì sợ cậu lo làm lại phần chữ một mình\". Lâm nghẹn cổ, nhận ra suốt mấy tháng qua mình chỉ nhìn thấy lỗi kỹ thuật trước mắt mà chưa từng hỏi bạn một câu tử tế. Lúc trao lại chiếc khăn giấy ướt lau tay, Lâm nói nhỏ: \"Xin lỗi cậu vì hồi đó tớ nói nặng lời\". Cơn mưa tháng Sáu bên ngoài vẫn rơi rào rạt, nhưng khoảng trống lạnh lẽo giữa hai người bạn đã tan biến hoàn toàn."
      ].join("\n\n"),
      questions: [
        {
          id: "4014_q1",
          number: 1,
          level: "nhan_biet",
          levelLabel: "Nhận biết",
          points: 0.75,
          prompt: "Nguyên nhân nào dẫn đến rạn nứt tình bạn giữa Lâm và Khải ở đầu truyện?",
          wordHint: "Nêu đúng sự việc và phản ứng của hai nhân vật.",
          keyClusters: [
            ["cuoc thi khoa hoc ky thuat", "tru diem mo hinh"],
            ["lam trach", "nong gian", "khai bo di", "khong giai thich"]
          ],
          referenceAnswer: "Rạn nứt bắt nguồn từ việc dự án chung ở cuộc thi Khoa học kỹ thuật bị trừ điểm phần mô hình; Lâm nóng giận buột miệng trách Khải vụng về còn Khải sập cửa bỏ đi không giải thích, khiến cả hai né tránh nhau suốt học kỳ hai.",
          scoringGuide: "0.75đ nêu đủ sự kiện và phản ứng gây hiểu lầm của cả hai bạn."
        },
        {
          id: "4014_q2",
          number: 2,
          level: "thong_hieu",
          levelLabel: "Thông hiểu",
          points: 1.0,
          prompt: "Khoảng im lặng \"gần một phút, chỉ có tiếng nước mưa gõ đều trên mái tôn\" đóng vai trò gì trong việc diễn tả tâm lý hai nhân vật?",
          wordHint: "Phân tích tâm trạng ngượng ngùng, suy nghĩ nội tâm của Lâm và Khải.",
          keyClusters: [
            ["nguong ngung", "bo ngo", "xuc dong", "chuyen bien noi tam"],
            ["lang lai", "nhan ra", "khoi dau cho su tha thu", "pha bo rao can"]
          ],
          referenceAnswer: "Khoảng lặng ấy chứa đầy sự ngượng ngùng, bối rối sau thời gian dài lạnh nhạt, nhưng đồng thời là khoảng thời gian lắng lại để cái tôi nóng nảy nhường chỗ cho sự cảm động và lắng nghe, mở đường cho lời giãi bày chân thành ngay sau đó.",
          scoringGuide: "Chỉ ra được giá trị tâm lý của khoảng lặng trong bước ngoặt hòa giải."
        },
        {
          id: "4014_q3",
          number: 3,
          level: "phan_tich",
          levelLabel: "Phân tích",
          points: 1.25,
          prompt: "Nêu ý nghĩa của chi tiết Khải tiết lộ sự thật \"bị sốt từ sáng nhưng không nói\" và phản ứng tự trách của Lâm.",
          wordHint: "Làm rõ vẻ đẹp trách nhiệm của Khải và bước trưởng thành của Lâm.",
          keyClusters: [
            ["hy sinh tham lang", "khai nghi cho ban", "khong bien minh luc dau"],
            ["lam thau hieu", "biet xin loi", "truong thanh", "nhin nhan thieu sot"]
          ],
          referenceAnswer: "Lời thú nhận giản dị của Khải xóa tan mọi trách móc cũ, cho thấy cậu vốn cố gắng vì nhóm chứ không hề vô trách nhiệm. Chi tiết Lâm nghẹn cổ và chủ động xin lỗi đánh dấu sự trưởng thành về nhận thức: biết nhìn lại sự vội vàng, ích kỷ của bản thân để trân trọng sự thấu hiểu.",
          scoringGuide: "0.75đ phân tích phẩm chất Khải qua lời thú nhận; 0.5đ nêu sự trưởng thành của Lâm."
        },
        {
          id: "4014_q4",
          number: 4,
          level: "van_dung",
          levelLabel: "Vận dụng",
          points: 1.0,
          prompt: "Từ câu chuyện của Lâm và Khải, em rút ra kinh nghiệm gì khi xảy ra bất đồng trong hợp tác làm việc nhóm?",
          wordHint: "Nêu bài học cụ thể về giao tiếp và thấu hiểu (3–5 câu).",
          keyClusters: [
            ["kiem che nong gian", "lang nghe", "hoi han hoan canh", "chia se kip thoi"],
            ["dat minh vao vi tri nguoi khac", "thien chi", "lam ro hieu lam"]
          ],
          referenceAnswer: "Khi kết quả nhóm chưa như ý, cần kiềm chế lời trách móc cảm tính, chủ động hỏi han hoàn cảnh của bạn bè trước khi phán xét; đồng thời mỗi thành viên cũng nên thẳng thắn chia sẻ khó khăn ngay từ đầu để tránh hiểu lầm tích tụ lâu dài.",
          scoringGuide: "Bài học sát thực tế làm việc nhóm và gắn trực tiếp với truyện."
        }
      ]
    },
    essay: {
      title: "Viết bài văn phân tích tình huống truyện (~500 chữ)",
      points: 6.0,
      targetWords: 500,
      promptType: "phan_tich_tinh_huong",
      prompt: "Viết bài văn nghị luận (khoảng 500 chữ) phân tích tình huống truyện và ý nghĩa nhân văn của cuộc gặp gỡ trong \"Cuộc gặp gỡ dưới mái hiên mưa tháng Sáu\".",
      topic: "Phân tích tình huống truyện Cuộc gặp gỡ dưới mái hiên mưa tháng Sáu",
      rubricType: "essay",
      keywords: ["tình huống truyện", "mâu thuẫn", "hiểu lầm", "mưa tháng Sáu", "tuột xích", "mái hiên", "áo mưa", "hòa giải", "lắng nghe", "trưởng thành"],
      artKeywords: ["tình huống bất ngờ mà hợp lý", "nút thắt", "mở nút", "không gian hẹp", "tâm lý nhân vật", "kết cấu đối lập"],
      criteria: [
        "Xác định chính xác hạt nhân tình huống truyện: sự cố tuột xích trong cơn mưa giông buộc hai người bạn đang giận nhau phải đối diện và giúp đỡ nhau dưới một mái hiên.",
        "Phân tích quá trình thắt nút (rạn nứt sau cuộc thi) -> đỉnh điểm tình huống (lâm vào thế khó giữa trời mưa, Khải chủ động chìa tay) -> mở nút (cởi bỏ hiểu lầm, nói lời xin lỗi).",
        "Làm nổi bật vai trò của tình huống trong việc bộc lộ bản chất nhân vật và gửi gắm thông điệp tình bạn tuổi học trò.",
        "Đánh giá nghệ thuật tạo dựng hoàn cảnh tự nhiên, không gian co lại dưới mái hiên tôn và biểu tượng mưa rơi bên ngoài — ấm áp bên trong.",
        "Bố cục rõ ràng, lập luận mạch lạc, phân tích có dẫn chứng cụ thể (~500 chữ)."
      ],
      approaches: [
        {
          title: "Hướng 1: Theo tiến trình cấu trúc Thắt nút — Tình huống gặp gỡ — Mở nút — Đánh giá nghệ thuật",
          outline: [
            "Mở bài: Giới thiệu vai trò xương sống của tình huống truyện và tình huống độc đáo trong 'Cuộc gặp gỡ dưới mái hiên mưa tháng Sáu'.",
            "Thân bài — Đoạn 1 (Tiền đề / Nút thắt): Hiểu lầm từ hai thái độ nóng vội và im lặng tạo khoảng cách cả học kỳ.",
            "Thân bài — Đoạn 2 (Tình huống bước ngoặt): Tai nạn tuột xích dưới cơn mưa tháng Sáu dưới mái hiên hẹp; sự chủ động thiện chí của Khải đã phá vỡ bức tường im lặng.",
            "Thân bài — Đoạn 3 (Mở nút & Chiều sâu tâm lý): Sự thật phía sau hôm thi giúp Lâm nhận ra sai lầm; lời xin lỗi chân thành đánh dấu sự trưởng thành.",
            "Thân bài — Đoạn 4 (Nghệ thuật): Bối cảnh tự nhiên hợp lý, tiếng mưa tạo nền xúc cảm, chi tiết chiếc áo mưa và khăn giấy.",
            "Kết bài: Khẳng định thông điệp: tình bạn chân thành luôn biết tìm đường trở về khi ta chịu lắng nghe."
          ]
        },
        {
          title: "Hướng 2: Tập trung vào chức năng của tình huống (Thử thách — Thanh lọc — Gắn kết)",
          outline: [
            "Mở bài: Nêu định nghĩa ngắn gọn về tình huống truyện và vị trí của cuộc trú mưa tháng Sáu.",
            "Thân bài: (1) Tình huống như phép thử bản lĩnh thiện chí của Khải; (2) Tình huống như tấm gương giúp Lâm tự soi lại cái tôi nóng nảy; (3) Hiệu quả nghệ thuật của sự đối lập thiên nhiên lạnh lẽo và hơi ấm tình bạn.",
            "Kết bài: Liên hệ giá trị giáo dục đối với lứa tuổi học trò."
          ]
        }
      ],
      sampleEssay: "Trong nghệ thuật viết truyện ngắn, tình huống truyện được ví như cái khung tâm lý đặt nhân vật vào những thử thách đột ngột để bản chất con người tự bộc lộ rõ nét nhất. Với truyện ngắn học đường \"Cuộc gặp gỡ dưới mái hiên mưa tháng Sáu\", tác giả đã kiến tạo một tình huống vừa dung dị, tự nhiên vừa giàu sức mở nút tâm lý: cuộc trú mưa và sửa xe bất ngờ của hai người bạn từng quay lưng với nhau suốt một học kỳ.\n\nTình huống ấy được chuẩn bị từ một nút thắt rất đời thường nơi tuổi học trò. Sau khi dự án Khoa học kỹ thuật bị trừ điểm mô hình, cái tôi nóng nảy khiến Lâm buột miệng trách móc, còn lòng tự trọng tổn thương khiến Khải bỏ đi không giải thích. Hai cách phản ứng thiếu bình tĩnh ấy tạo ra khoảng cách nặng nề dù bàn học chỉ cách một lối đi. Nút thắt tưởng chừng kéo dài mãi sang mùa hè nếu không có cú ngoặt ngẫu nhiên nhưng hoàn toàn hợp lý của buổi tan câu lạc bộ chiều tháng Sáu.\n\nCơn mưa giông bất chợt và chiếc xe đạp tuột xích ngay trước mái hiên tiệm sách đóng cửa đã đẩy Lâm vào thế bị động cả về hoàn cảnh lẫn cảm xúc. Không gian bỗng thu hẹp lại chỉ bằng độ rộng của một chiếc mái tôn, buộc hai con người từng né tránh không thể tiếp tục lảng mắt nhìn ra chỗ khác. Giữa lúc lúng túng tay đầy dầu mỡ, chi tiết Khải âm thầm giơ chiếc áo mưa che đầu cho bạn và mượn kìm sửa xích trở thành bước ngoặt quyết định. Ở đây, tình huống không chỉ giải quyết khó khăn vật chất mà còn thử thách bản chất nhân vật: hóa ra đằng sau vẻ trầm lặng của Khải là tấm lòng bao dung, đặt nghĩa bạn bè lên trên hiềm khích cũ.\n\nKhoảnh khắc im lặng \"gần một phút, chỉ có tiếng nước mưa gõ đều\" đóng vai trò bản lề để tình huống chuyển từ cứu giúp bên ngoài sang đối thoại nội tâm bên trong. Khi Khải nhẹ nhàng kể việc mình bị sốt hôm thuyết trình nhưng giấu vì sợ bạn lo lắng, bức màn hiểu lầm lập tức rơi xuống. Từ tình huống đó, nhân vật Lâm bộc lộ khả năng tự thức tỉnh đáng trân trọng: cậu nghẹn cổ tự trách mình từng nhìn người bạn qua một lỗi kỹ thuật và dũng cảm nói lời xin lỗi. Như vậy, tình huống truyện đã làm trọn hai nhiệm vụ: vừa giải oan cho Khải vừa giúp Lâm trưởng thành hơn trong cách thấu hiểu người khác.\n\nVề nghệ thuật, tác giả khéo léo sử dụng bối cảnh mưa tháng Sáu vừa tạo cớ tự nhiên cho cuộc hội ngộ vừa làm phông nền tương phản: ngoài trời mưa rào rạt lạnh lẽo đối lập với khoảng trống băng giá trong lòng hai người bạn vừa được sưởi ấm. Câu chuyện không cần kịch tính ồn ào mà vẫn thuyết phục sâu sắc, nhắn nhủ người đọc rằng đôi khi chỉ một hành động tử tế đúng lúc và một lời lắng nghe chân thành là đủ hàn gắn những rạn nứt tưởng khó nối liền."
    }
  },
  {
    code: "4015",
    title: "Đề Vận dụng 03 — Nghị luận văn học: Giá trị của khoảng lặng trong ngôn từ",
    group: "van_dung",
    groupLabel: "Vận dụng",
    genre: "nghi_luan",
    genreLabel: "Văn bản nghị luận",
    promptType: "nghi_luan_van_hoc",
    promptTypeLabel: "Nghị luận về một vấn đề văn học",
    examCategory: "practice",
    examCategoryLabel: "Đề luyện tập theo mức độ Vận dụng",
    matrixNote: "Cấu trúc luyện tập 75 phút (Đọc hiểu 4 câu 4.0đ + Bài văn Nghị luận văn học ~500 chữ 6.0đ).",
    timeMinutes: 75,
    difficulty: "Vận dụng",
    totalPoints: 10,
    sourceMeta: {
      title: "Giá trị của một khoảng lặng trong nghệ thuật ngôn từ",
      author: "Nhóm biên soạn Heliora",
      source: "Ngữ liệu luyện tập biên soạn bởi Heliora — Ngữ văn 10",
      copyrightNote: "Văn bản nghị luận văn học biên soạn nội bộ phục vụ ôn luyện Ngữ văn 10."
    },
    reading: {
      title: "Đọc hiểu văn bản",
      points: 4.0,
      textTitle: "Giá trị của một khoảng lặng trong nghệ thuật ngôn từ",
      textAuthor: "Nhóm biên soạn Heliora",
      textGenre: "Văn bản nghị luận văn học",
      textContent: [
        "Người mới cầm bút thường sợ trang giấy trống và sợ người đọc không hiểu hết ý mình, nên họ cố gắng giải thích cặn kẽ mọi tâm trạng của nhân vật từ đầu đến cuối. Ngược lại, một nhà văn từng trải lại biết lúc nào cần dừng ngòi bút để tạo ra những khoảng lặng giàu sức ngân vang. Trong âm nhạc, nốt lặng không phải là sự vắng mặt của giai điệu; trong văn chương cũng vậy, những điều không nói hết chính là nơi cảm xúc người đọc tự do cất tiếng.",
        "Khoảng lặng có thể nằm ở một câu văn bỏ lửng giữa hai lời thoại căng thẳng, ở một cái nhìn quay đi bên bến đò chiều, hay ở sự im lặng của người mẹ chỉ lặng lẽ nhét thêm gói muối vừng vào góc ba lô con. Nếu tác giả viết toẹt ra rằng \"người mẹ rất buồn và lo cho con\", câu văn sẽ trở nên nhạt nhòa và áp đặt. Nhưng chỉ bằng một chi tiết không lời hoặc một dấu ngắt nhịp giữa bài thơ, nỗi thương ấy bỗng lớn hơn mọi lời giải bày dài dòng.",
        "Chính những khoảng trống có chủ ý đó biến việc đọc văn từ tiếp nhận thụ động thành hành trình đồng sáng tạo. Người đọc phải bước vào trang sách bằng vốn sống, trí tưởng tượng và sự rung động của riêng mình để lấp đầy ý tại ngôn ngoại. Vì thế, một tác phẩm hay không khép kín mọi đáp án khi gấp trang cuối lại, mà vẫn còn tiếp tục vọng vang trong tâm trí bạn đọc rất lâu sau đó."
      ].join("\n\n"),
      questions: [
        {
          id: "4015_q1",
          number: 1,
          level: "nhan_biet",
          levelLabel: "Nhận biết",
          points: 0.75,
          prompt: "Theo đoạn 1 và 2, những biểu hiện nào trong tác phẩm văn học tạo nên \"khoảng lặng\" giàu sức ngân vang?",
          wordHint: "Liệt kê đúng các ví dụ/biểu hiện tác giả chỉ ra.",
          keyClusters: [
            ["cau van bo lung", "cai nhin quay di", "su im lang", "dau ngat nhip", "chi tiet khong loi"]
          ],
          referenceAnswer: "Khoảng lặng trong văn chương có thể thể hiện qua một câu văn bỏ lửng giữa cuộc đối thoại căng thẳng, một cái nhìn quay đi, hành động lặng lẽ không lời của nhân vật hoặc một dấu ngắt nhịp trong thơ.",
          scoringGuide: "0.75đ liệt kê được từ 3 biểu hiện trở lên sát văn bản."
        },
        {
          id: "4015_q2",
          number: 2,
          level: "thong_hieu",
          levelLabel: "Thông hiểu",
          points: 1.0,
          prompt: "Giải thích ý nghĩa nhận định: \"những điều không nói hết chính là nơi cảm xúc người đọc tự do cất tiếng\".",
          wordHint: "Làm rõ khái niệm 'ý tại ngôn ngoại' và vai trò trí tưởng tượng của người đọc (3–5 câu).",
          keyClusters: [
            ["goi mo", "y tai ngon ngoai", "khong ap dat", "tri tuong tuong", "dong cam"],
            ["nguoi doc tu cam nhan", "dong sang tao", "da nghia"]
          ],
          referenceAnswer: "Khi tác giả không kể lể cặn kẽ hay áp đặt kết luận sẵn có, khoảng trống nghệ thuật mở ra không gian cho người đọc vận dụng trải nghiệm sống và trí tưởng tượng để thấu cảm, tự tìm thấy tiếng nói đồng điệu và những tầng nghĩa riêng của mình.",
          scoringGuide: "Làm rõ mối quan hệ giữa sự tiết chế của nhà văn và sự rung động chủ động của bạn đọc."
        },
        {
          id: "4015_q3",
          number: 3,
          level: "phan_tich",
          levelLabel: "Phân tích",
          points: 1.25,
          prompt: "Phân tích tác dụng của việc tác giả liên hệ so sánh với \"nốt lặng trong âm nhạc\" (đoạn 1) và ví dụ viết thẳng \"người mẹ rất buồn\" (đoạn 2).",
          wordHint: "Phân tích sức thuyết phục của hai thao tác lập luận tương đồng và tương phản.",
          keyClusters: [
            ["am nhac", "not lang", "giai dieu", "truc quan", "tinh nghe thuat"],
            ["viet toet", "nhat nhoa", "doi chieu", "chung minh su khac biet", "tinh ham suc"]
          ],
          referenceAnswer: "So sánh với âm nhạc giúp người đọc dễ hình dung rằng khoảng lặng là yếu tố cấu thành nghệ thuật có chủ đích chứ không phải sự thiếu sót ngôn từ. Còn ví dụ đối chiếu giữa lối viết giải thích trực tiếp (nhạt nhòa, áp đặt) với chi tiết hành động không lời chứng minh cụ thể sức nặng cảm xúc của lối viết hàm súc.",
          scoringGuide: "0.65đ phân tích phép so sánh với âm nhạc; 0.6đ phân tích ví dụ đối chiếu ở đoạn 2."
        },
        {
          id: "4015_q4",
          number: 4,
          level: "van_dung",
          levelLabel: "Vận dụng",
          points: 1.0,
          prompt: "Khi viết một đoạn văn hoặc bài văn phân tích tác phẩm ở nhà trường, em rút ra kinh nghiệm gì từ bài viết trên để cách diễn đạt không bị kể lể dài dòng?",
          wordHint: "Nêu 1–2 nguyên tắc viết thiết thực (3–5 câu).",
          keyClusters: [
            ["chon loc chi tiet", "tiet che", "ham suc", "tranh ke le", "tap trung vao hinh anh dat gia"],
            ["goi cam", "khong giai thich thua"]
          ],
          referenceAnswer: "Thay vì thuật lại toàn bộ cốt truyện hoặc lặp đi lặp lại các tính từ cảm xúc sáo rỗng (rất buồn, vô cùng xúc động), cần chọn lọc chi tiết đắt giá, hành động hoặc nhịp điệu nổi bật rồi khai thác chiều sâu gợi mở của chúng bằng ngôn từ cô đọng.",
          scoringGuide: "Rút ra bài học viết bài hợp lý, có giá trị thực hành."
        }
      ]
    },
    essay: {
      title: "Viết bài văn nghị luận văn học (~500 chữ)",
      points: 6.0,
      targetWords: 500,
      promptType: "nghi_luan_van_hoc",
      prompt: "Từ gợi mở của văn bản đọc hiểu, hãy viết bài văn nghị luận (khoảng 500 chữ) bàn về sức gợi của \"lời chưa nói hết\" (tính hàm súc và khoảng lặng nghệ thuật) trong thơ ca hoặc truyện ngắn.",
      topic: "Sức gợi của tính hàm súc và khoảng lặng nghệ thuật trong văn chương",
      rubricType: "essay",
      keywords: ["hàm súc", "khoảng lặng", "ý tại ngôn ngoại", "gợi cảm", "trí tưởng tượng", "đồng sáng tạo", "tiết chế", "chi tiết", "dư âm", "bản chất nghệ thuật"],
      artKeywords: ["lý luận văn học", "chứng minh qua tác phẩm", "phản biện", "nhịp điệu", "kết cấu", "lập luận chặt chẽ"],
      criteria: [
        "Giải thích sáng rõ khái niệm 'khoảng lặng nghệ thuật' / tính hàm súc ('ý tại ngôn ngoại' — nói ít gợi nhiều).",
        "Lý giải căn nguyên thẩm mỹ: ngôn từ hữu hạn nhưng cảm xúc và đời sống vô hạn; tôn trọng vai trò đồng sáng tạo của độc giả.",
        "Phân tích chứng minh qua ít nhất 1–2 biểu hiện cụ thể trong thơ hoặc truyện đã học/đọc (chú ý phân tích đúng chi tiết hoặc câu thơ, tránh suy diễn gượng ép).",
        "Bàn luận mở rộng: hàm súc khác với viết tối nghĩa, mơ hồ; khoảng lặng phải được đặt trong mạch cảm xúc có cơ sở.",
        "Bố cục Mở - Thân - Kết cân đối, liên kết mạch lạc, đạt khoảng 500 chữ."
      ],
      approaches: [
        {
          title: "Hướng 1: Giải thích bản chất -> Lý giải vai trò kép (Tác giả & Bạn đọc) -> Chứng minh & Bàn luận giới hạn",
          outline: [
            "Mở bài: Nêu quy luật nghệ thuật 'lời ít ý nhiều' và đặt vấn đề về sức gợi của khoảng lặng trong văn học.",
            "Thân bài — Đoạn 1 (Giải thích): Tính hàm súc là sự cô đọng ngôn từ tạo ra khoảng mở ngữ nghĩa.",
            "Thân bài — Đoạn 2 (Chứng minh sức gợi): Phân tích cách một dòng bỏ lửng, một nhịp ngắt trong thơ (như ca dao, thơ trữ tình đã học) hoặc chi tiết im lặng trong truyện ngắn khơi gợi cảm xúc lớn.",
            "Thân bài — Đoạn 3 (Bàn luận ranh giới): Khoảng lặng nghệ thuật có chủ đích khác hoàn toàn với cách viết hời hợt, thiếu ý hay làm rối người đọc.",
            "Kết bài: Khẳng định bài học đối với cả người sáng tác và người đọc văn."
          ]
        },
        {
          title: "Hướng 2: Đối chiếu giữa 'kể hết, nói thẳng' và 'gợi mở, dừng đúng lúc'",
          outline: [
            "Mở bài: Đặt câu hỏi vì sao có những tác phẩm ngắn gọn lại sống lâu hơn những trang viết dài dòng.",
            "Thân bài: (1) Hạn chế của sự phô bày, giải thích cạn kiệt; (2) Vẻ đẹp đa thanh của những khoảng lặng nghệ thuật kết hợp minh họa tác phẩm cụ thể; (3) Yêu cầu đối với người đọc tinh tế.",
            "Kết bài: Nâng tầm nhận thức về nghệ thuật ngôn từ."
          ]
        }
      ],
      sampleEssay: "Nếu hội họa biết dùng khoảng trắng của nền giấy để làm nổi bật nét mực thì văn chương lại lấy những \"khoảng lặng\" và sự hàm súc làm thước đo của chiều sâu nghệ thuật. Một tác phẩm lớn không phải là bản tường thuật cạn kiệt mọi suy nghĩ, mà biết dừng ngòi bút đúng lúc để lời chưa nói hết tiếp tục ngân vang trong tâm trí bạn đọc.\n\nKhoảng lặng nghệ thuật, hay tinh thần \"ý tại ngôn ngoại\", là việc nhà văn chủ động tiết chế lời giải thích trực diện, dùng chi tiết cô đọng, nhịp ngắt hoặc khoảng trống giữa hai câu thoại để gợi mở nhiều tầng cảm xúc và suy ngẫm. Nó giống như nốt lặng trong âm nhạc: không làm đứt quãng giai điệu mà tạo nhịp thở giúp âm thanh trước đó lắng sâu hơn.\n\nSức gợi mạnh mẽ ấy trước hết bắt nguồn từ giới hạn của ngôn từ trước đời sống tinh thần vốn phong phú và phức tạp. Khi đứng trước nỗi đau, niềm hạnh phúc lớn lao hay khoảnh khắc chia ly, mọi tính từ miêu tả nhiều khi trở nên bất lực. Trong câu ca dao quen thuộc về nỗi nhớ, người dân gian chỉ mượn chiếc khăn thương nhớ ai rơi xuống đất hay ngọn đèn thương nhớ ai mà không tắt, không một chữ giải thích dài dòng nhưng nỗi xao xuyến cứ lan tỏa mãi. Tương tự, ở truyện ngắn hiện đại, một hành động lặng lẽ khâu lại manh áo rách hay một cái nhìn tránh mặt dưới mái hiên mưa đủ nói nhiều hơn hàng trang tâm sự rườm rà. Nhờ vậy, khoảng lặng giải phóng bạn đọc khỏi vai trò người nghe thụ động để trở thành người đồng sáng tạo: ta dùng chính ký ức và trải nghiệm đời mình để nghe ra phần tâm tình ẩn giấu sau con chữ.\n\nTuy nhiên, cần phân biệt rõ tính hàm súc giàu sức gợi với lối viết mơ hồ, hời hợt hay đánh đố người đọc. Một khoảng lặng chỉ có giá trị khi mạch văn dẫn tới nó đủ chắc chắn, tình huống đủ chín muồi và chi tiết đặt cạnh nó đủ đắt giá. Nếu người viết thiếu nội lực mà cứ bỏ lửng vô cớ, trang viết sẽ rơi vào tình trạng trống rỗng và rời rạc.\n\nNhư vậy, nghệ thuật biết nói ít mà gợi nhiều là biểu hiện của bản lĩnh cầm bút điêu luyện. Hiểu được giá trị của những điều chưa nói hết, mỗi học sinh khi đọc văn sẽ biết chậm lại để lắng nghe tiếng vọng sau dòng chữ, đồng thời học cách viết cô đọng, sâu sắc hơn thay vì sa đà vào lối diễn đạt dài dòng, sáo rỗng."
    }
  },
  // ==================== NHÓM VẬN DỤNG CAO (4016 - 4018) ====================
  {
    code: "4016",
    title: "Đề Vận dụng cao 01 — Thơ biểu tượng: Tiếng vọng từ chiếc giếng đá cổ",
    group: "van_dung_cao",
    groupLabel: "Vận dụng cao",
    genre: "tho",
    genreLabel: "Thơ",
    promptType: "danh_gia_noi_dung_nghe_thuat",
    promptTypeLabel: "Đánh giá nội dung và nghệ thuật",
    examCategory: "practice",
    examCategoryLabel: "Đề luyện tập nâng cao",
    matrixNote: "Đề luyện tập tổng hợp 3 phần (Đọc hiểu 5 câu 3.0đ + Đoạn văn 200 chữ 2.0đ + Bài văn ~500 chữ 5.0đ, 90 phút).",
    timeMinutes: 90,
    difficulty: "Vận dụng cao",
    totalPoints: 10,
    sourceMeta: {
      title: "Tiếng vọng từ chiếc giếng đá cổ",
      author: "Nhóm biên soạn Heliora",
      source: "Ngữ liệu luyện tập biên soạn bởi Heliora — Ngữ văn 10",
      copyrightNote: "Văn bản sáng tác nội bộ phục vụ ôn luyện Ngữ văn 10."
    },
    reading: {
      title: "Đọc hiểu văn bản",
      points: 3.0,
      textTitle: "Tiếng vọng từ chiếc giếng đá cổ",
      textAuthor: "Nhóm biên soạn Heliora",
      textGenre: "Thơ tự do nhiều tầng nghĩa",
      textContent: [
        "Giếng đá nằm im dưới gốc đa già đầu xóm,",
        "Miệng tròn như mắt thời gian mở suốt trăm năm,",
        "Soi vào đấy thấy mây trôi ngược chiều gió thổi,",
        "Thấy khuôn mặt ông cha lẫn trong tảo rêu trầm.",
        "",
        "Thả gầu sâu chạm mạch nước ngầm mát buốt,",
        "Tiếng nước xao vang tận đáy ký ức làng,",
        "Có giọt nước mang vị ngọt phù sa thuở trước,",
        "Có giọt lạnh vết chân người qua mùa hạn hán.",
        "",
        "Phố kéo về đặt ống dẫn sáng trưng đầu ngõ,",
        "Giếng khép rêu phong nghe tiếng bước vội vàng,",
        "Chiều cuối năm đứa trẻ cúi nhìn xuống đáy,",
        "Vẫn nghe từ lòng đá cổ tiếng vọng ngân vang."
      ].join("\n"),
      questions: [
        {
          id: "4016_q1",
          number: 1,
          level: "nhan_biet",
          levelLabel: "Nhận biết",
          points: 0.5,
          prompt: "Tìm các hình ảnh gắn với dấu vết thời gian của chiếc giếng đá trong bài thơ.",
          wordHint: "Liệt kê ít nhất 3 từ ngữ chỉ sự cổ kính, lâu đời.",
          keyClusters: [
            ["goc da gia", "tram nam", "tao reu tram", "reu phong", "long da co", "ky uc lang"]
          ],
          referenceAnswer: "Dấu vết thời gian hiện lên qua các chi tiết: gốc đa già, mắt thời gian mở suốt trăm năm, tảo rêu trầm, đáy ký ức làng, rêu phong, lòng đá cổ.",
          scoringGuide: "0.5đ liệt kê đúng từ 3 hình ảnh trở lên."
        },
        {
          id: "4016_q2",
          number: 2,
          level: "thong_hieu",
          levelLabel: "Thông hiểu",
          points: 0.5,
          prompt: "Giải thích ý nghĩa ẩn dụ của hình ảnh \"mắt thời gian mở suốt trăm năm\" khi miêu tả miệng giếng.",
          wordHint: "Nêu giá trị chứng nhân lịch sử và sự quan sát lặng lẽ.",
          keyClusters: [
            ["chung nhan", "luu giu", "ky uc", "lich su", "thoi gian"],
            ["soi chieu", "lang le", "nhin lai qua khu"]
          ],
          referenceAnswer: "Hình ảnh ẩn dụ ví miệng giếng như đôi mắt lặng lẽ chứng kiến, lưu giữ ký ức qua nhiều thế hệ, giúp người hôm nay soi chiếu lại lịch sử và gương mặt của ông cha trong dòng chảy thời gian.",
          scoringGuide: "0.5đ nêu đúng ý nghĩa chứng nhân ký ức và điểm soi chiếu quá khứ."
        },
        {
          id: "4016_q3",
          number: 3,
          level: "phan_tich",
          levelLabel: "Phân tích",
          points: 0.75,
          prompt: "Phân tích tầng nghĩa của hai dòng thơ: \"Có giọt nước mang vị ngọt phù sa thuở trước / Có giọt lạnh vết chân người qua mùa hạn hán\".",
          wordHint: "Chú ý phép điệp cấu trúc và sự hòa quyện giữa vị ngọt thành quả với dấu vết nhọc nhằn.",
          keyClusters: [
            ["diep ngu", "diep cau truc", "co giot"],
            ["thanh qua", "phu sa", "am no", "gian kho", "mat mat", "han han", "lich su cong dong"]
          ],
          referenceAnswer: "Điệp cấu trúc \"Có giọt...\" kết hợp tương phản cảm giác (vị ngọt phù sa — giọt lạnh mùa hạn hán) khái quát chiều sâu lịch sử cộng đồng: trong mạch nguồn văn hóa làng quê luôn kết tinh cả niềm vui no ấm lẫn những nhọc nhằn, thử thách mà cha ông đã đi qua.",
          scoringGuide: "0.75đ nêu được phép điệp và tầng nghĩa hai chiều của ký ức."
        },
        {
          id: "4016_q4",
          number: 4,
          level: "van_dung",
          levelLabel: "Vận dụng",
          points: 0.75,
          prompt: "Sự xuất hiện của chi tiết \"Phố kéo về đặt ống dẫn sáng trưng đầu ngõ\" đặt cạnh hành động \"đứa trẻ cúi nhìn xuống đáy\" ở khổ cuối mang lại thông điệp gì?",
          wordHint: "Liên hệ giữa hiện đại hóa và ý thức giữ gìn cội nguồn của thế hệ trẻ.",
          keyClusters: [
            ["hien dai hoa", "do thi hoa", "the he tre", "dua tre"],
            ["tiep noi", "khong lang quen", "giu gin ban sac", "lang nghe coi nguon"]
          ],
          referenceAnswer: "Dẫu tiện nghi đô thị thay thế dần công năng vật chất của chiếc giếng cổ, việc đứa trẻ cúi nhìn xuống đáy và vẫn nghe tiếng vọng ngân vang khẳng định sự tiếp nối tinh thần: thế hệ mới không quay lưng với hiện đại nhưng vẫn cần biết cúi xuống lắng nghe tiếng nói của cội nguồn.",
          scoringGuide: "Nêu đúng thông điệp đối thoại giữa hiện đại và truyền thống qua thế hệ trẻ."
        },
        {
          id: "4016_q5",
          number: 5,
          level: "danh_gia",
          levelLabel: "Đánh giá, liên hệ",
          points: 0.5,
          prompt: "Theo em, hình tượng chiếc giếng đá trong bài thơ có điểm nào gần gũi với một biểu tượng ký ức trong tác phẩm văn học hoặc đời sống mà em biết?",
          wordHint: "Nêu liên hệ hợp lý (cây đa, bến nước, mái đình, giếng làng...) kèm giải thích ngắn.",
          keyClusters: [
            ["ben nuoc", "cay da", "mai dinh", "dong song", "con do", "giu ky uc"],
            ["van hoa", "ban sac", "tam hon viet"]
          ],
          referenceAnswer: "Giếng đá cổ gặp gỡ ở chiều sâu văn hóa với các biểu tượng quen thuộc như bến nước, cây đa, con đò hay dòng sông quê hương: chúng vừa là không gian sinh hoạt vật chất xưa, vừa là nơi lưu giữ hồn cốt cộng đồng trước bước chuyển thời gian.",
          scoringGuide: "Liên hệ chân xác, giải thích rõ nét tương đồng biểu tượng."
        }
      ]
    },
    paragraph: {
      title: "Viết đoạn văn nghị luận xã hội (~200 chữ)",
      points: 2.0,
      targetWords: 200,
      promptType: "nghi_luan_xa_hoi",
      prompt: "Từ gợi mở của hình ảnh \"đứa trẻ cúi nhìn xuống đáy\" trong bài thơ trên, viết đoạn văn nghị luận (khoảng 200 chữ) về trách nhiệm của người trẻ trong việc giữ gìn ký ức văn hóa quê hương giữa quá trình đô thị hóa.",
      topic: "Trách nhiệm giữ gìn ký ức văn hóa quê hương giữa quá trình đô thị hóa",
      rubricType: "paragraph",
      keywords: ["đô thị hóa", "ký ức văn hóa", "cội nguồn", "người trẻ", "lắng nghe", "kế thừa", "sáng tạo", "bản sắc", "không hòa tan"],
      artKeywords: ["lập luận", "dẫn chứng thực tế", "phản đề", "kết nối logic", "diễn đạt cô đọng"],
      criteria: [
        "Nêu trúng vấn đề mối quan hệ giữa hiện đại hóa và bảo tồn ký ức văn hóa.",
        "Lý giải thuyết phục vì sao người trẻ cần giữ gìn bản sắc nguồn cội (tạo căn tính, tránh đánh mất mình).",
        "Đề xuất hành động gắn với đời sống hiện đại (số hóa tư liệu, tìm hiểu lịch sử địa phương, làm mới di sản).",
        "Tránh tư duy cực đoan bảo thủ; viết chuẩn một đoạn văn ~200 chữ."
      ],
      sampleParagraph: "Giữa nhịp điệu đô thị hóa làm thay đổi nhanh chóng diện mạo từ ngõ xóm đến phố phường, việc giữ gìn ký ức văn hóa quê hương đặt lên vai thế hệ trẻ một trách nhiệm giàu ý nghĩa nhân văn. Bảo tồn ký ức văn hóa không phải là níu kéo lối sinh hoạt lạc hậu hay khước từ tiện nghi hiện đại, mà là trân trọng những giá trị lịch sử, phong tục, tiếng nói và di sản tinh thần làm nên căn tính của cộng đồng. Nếu thiếu điểm tựa cội nguồn ấy, người trẻ bước vào thế giới phẳng rất dễ rơi vào cảm giác lạc lõng, sao chép lối sống đại trà thiếu bản sắc. Đáng quý là ngày nay nhiều bạn trẻ đã chủ động nối dài nhịp cầu quá khứ bằng cách hiện đại như phục dựng hoa văn cổ trên sản phẩm thiết kế, làm phim ngắn về nghề thủ công hay số hóa chuyện kể dân gian địa phương. Ngược lại, thái độ thờ ơ xem truyền thống là lỗi thời sẽ khiến bao di sản quý âm thầm biến mất trong lãng quên. Vì thế, mỗi học sinh hãy bắt đầu từ những việc giản dị như lắng nghe câu chuyện gia đình, tìm hiểu tên đất tên làng quê mình và lan tỏa vẻ đẹp văn hóa ấy bằng ngôn ngữ sáng tạo của tuổi trẻ."
    },
    essay: {
      title: "Viết bài văn đánh giá nội dung và nghệ thuật (~500 chữ)",
      points: 5.0,
      targetWords: 500,
      promptType: "danh_gia_noi_dung_nghe_thuat",
      prompt: "Viết bài văn nghị luận (khoảng 500 chữ) phân tích, đánh giá những nét đặc sắc về nội dung và nghệ thuật của bài thơ \"Tiếng vọng từ chiếc giếng đá cổ\".",
      topic: "Đánh giá nội dung và nghệ thuật bài thơ Tiếng vọng từ chiếc giếng đá cổ",
      rubricType: "essay",
      keywords: ["chiếc giếng đá", "mắt thời gian", "mây trôi ngược", "phù sa", "hạn hán", "ống dẫn sáng trưng", "tiếng vọng", "biểu tượng", "truyền thống", "hiện đại"],
      artKeywords: ["hình tượng trung tâm", "đa tầng nghĩa", "so sánh", "ẩn dụ", "điệp cấu trúc", "tương phản", "giọng điệu trầm lắng"],
      criteria: [
        "Đánh giá chuẩn xác giá trị nội dung: chiếc giếng như chứng nhân ký ức cộng đồng, nơi giao thoa lịch sử — hiện tại và khát vọng tiếp nối thế hệ.",
        "Phân tích sắc sảo đặc sắc nghệ thuật: xây dựng hệ thống biểu tượng xoay quanh hình tượng trung tâm (giếng đá — mặt gương — mắt thời gian — mạch nước ngầm — tiếng vọng).",
        "Chỉ ra hiệu quả của các biện pháp tu từ (so sánh, ẩn dụ, điệp cấu trúc, chuyển đổi thời đại ở khổ cuối).",
        "Bày tỏ đánh giá riêng có căn cứ về thành công thẩm mỹ và thông điệp văn hóa của thi phẩm.",
        "Bố cục 3 phần rõ ràng, diễn đạt tinh tế, đạt khoảng 500 chữ."
      ],
      approaches: [
        {
          title: "Hướng 1: Phân tích hai phương diện Nội dung & Nghệ thuật có đối chiếu xuyên suốt",
          outline: [
            "Mở bài: Giới thiệu bài thơ và vị trí nổi bật của hình tượng chiếc giếng đá cổ.",
            "Thân bài — Đoạn 1 (Chiều sâu nội dung khổ 1-2): Giếng đá như tấm gương soi chiếu chiều sâu lịch sử, lưu giữ cả ngọt bùi phù sa lẫn nhọc nhằn quá khứ.",
            "Thân bài — Đoạn 2 (Chuyển biến nội dung khổ 3): Đối thoại giữa phố xá hiện đại và mạch nguồn xưa qua ánh nhìn đứa trẻ.",
            "Thân bài — Đoạn 3 (Đánh giá nghệ thuật): Nghệ thuật kiến tạo biểu tượng đa nghĩa, hình ảnh 'mây trôi ngược', điệp cấu trúc và giọng thơ trầm lắng suy tư.",
            "Kết bài: Khẳng định sức sống thẩm mỹ và giá trị nhân văn bền vững."
          ]
        },
        {
          title: "Hướng 2: Đọc giải mã theo 3 tầng không gian của giếng (Miệng giếng — Mạch nước ngầm — Đáy vọng cuối bài)",
          outline: [
            "Mở bài: Nêu cấu trúc không gian chiều thẳng đứng đặc biệt của thi phẩm.",
            "Thân bài: (1) Bề mặt miệng giếng phản chiếu trời mây và gương mặt tiền nhân; (2) Chiều sâu lòng nước kết tinh lịch sử; (3) Âm thanh 'tiếng vọng' vượt lên không gian rêu phong để đối thoại với thế hệ tương lai.",
            "Kết bài: Tổng kết tài năng tổ chức hình tượng của tác giả."
          ]
        }
      ],
      sampleEssay: "Trong thơ ca trữ tình, những vật thể bình dị của làng quê khi đi qua cái nhìn chiêm nghiệm thường mang tầm vóc của biểu tượng văn hóa. Bài thơ \"Tiếng vọng từ chiếc giếng đá cổ\" gây ấn tượng sâu đậm chính bởi đã biến một chiếc giếng đầu xóm thành hình tượng nghệ thuật đa tầng, vừa nâng niu ký ức cộng đồng vừa đặt ra cuộc đối thoại tinh tế giữa quá khứ và hiện tại.\n\nVề nội dung, thi phẩm khám phá vẻ đẹp của sự tiếp nối âm thầm qua dòng chảy trăm năm. Ở khổ thơ đầu, chiếc giếng hiện lên như một nhân chứng trầm mặc khi \"soi vào đấy thấy mây trôi ngược chiều gió thổi\" và \"khuôn mặt ông cha lẫn trong tảo rêu trầm\". Hình ảnh ấy xóa nhòa ranh giới thời gian, khiến mặt nước trở thành cầu nối hữu hình giữa người hôm nay với bao thế hệ đi trước. Sang khổ hai, mạch nước ngầm không chỉ là nguồn nước vật chất mà hóa thành dòng chảy lịch sử mang hai sắc thái đối lập: vừa có \"vị ngọt phù sa\" của những mùa no ấm, vừa thấm \"giọt lạnh vết chân người qua mùa hạn hán\". Nhờ vậy, tình yêu cội nguồn trong bài thơ không hề thi vị hóa một chiều mà rất chân thực, bao dung cả niềm vui lẫn gian lao của cha ông.\n\nĐiểm sáng tư tưởng nằm ở khổ kết khi \"phố kéo về đặt ống dẫn sáng trưng đầu ngõ\". Không rơi vào tâm lý bi lụy hay bài xích đổi mới, nhà thơ để hình ảnh \"giếng khép rêu phong\" lặng lẽ nhường chỗ cho tiện nghi hiện đại nhưng đồng thời mở ra khoảnh khắc \"đứa trẻ cúi nhìn xuống đáy\". Tiếng vọng từ lòng đá cổ vẫn ngân vang trong tâm hồn non trẻ cho thấy công năng sinh hoạt có thể đổi thay, song giá trị tinh thần của nguồn cội vẫn bất biến nếu con người biết lắng lại để nghe.\n\nĐể chuyên chở chiều sâu nội dung ấy, tác giả đã vận dụng hệ thống thủ pháp nghệ thuật giàu sức gợi. Trước hết là nghệ thuật xây dựng hình tượng trung tâm mang tính biểu tượng cao: miệng giếng là \"mắt thời gian\", mặt nước là tấm gương lịch sử và âm thanh đáy giếng là \"tiếng vọng\" xuyên thế hệ. Phép so sánh bất ngờ, điệp cấu trúc \"Có giọt...\" cân xứng ở khổ hai tạo nhịp điệu suy tư trầm lắng như tiếng gầu chạm khẽ vào ký ức. Bên cạnh đó, sự tương phản giữa sắc \"trầm\", \"rêu phong\" của giếng xưa với ánh đèn \"sáng trưng\" của phố mới khắc họa rõ nét bước chuyển thời đại mà không cần bất kỳ lời bình luận khô khan nào.\n\nTóm lại, \"Tiếng vọng từ chiếc giếng đá cổ\" là một bài thơ cô đọng, hài hòa giữa ý nghĩa nhân văn sâu sắc và hình thức biểu đạt hàm súc. Đọc xong bài thơ, âm thanh từ đáy giếng dường như vẫn còn ngân rung, nhắc nhở mỗi người trẻ giữ lại một khoảng lắng trong tâm hồn giữa hành trình hướng tới tương lai."
    }
  },
  {
    code: "4017",
    title: "Đề Vận dụng cao 02 — Truyện ngắn: Người giữ vườn ươm giống lúa mồ côi",
    group: "van_dung_cao",
    groupLabel: "Vận dụng cao",
    genre: "truyen",
    genreLabel: "Truyện",
    promptType: "danh_gia_noi_dung_nghe_thuat",
    promptTypeLabel: "Đánh giá nội dung và nghệ thuật",
    examCategory: "practice",
    examCategoryLabel: "Đề luyện tập nâng cao",
    matrixNote: "Đề luyện tập tổng hợp 3 phần (Đọc hiểu 5 câu 3.0đ + Đoạn văn 200 chữ 2.0đ + Bài văn ~500 chữ 5.0đ, 90 phút).",
    timeMinutes: 90,
    difficulty: "Vận dụng cao",
    totalPoints: 10,
    sourceMeta: {
      title: "Người giữ vườn ươm giống lúa mồ côi",
      author: "Nhóm biên soạn Heliora",
      source: "Ngữ liệu luyện tập biên soạn bởi Heliora — Ngữ văn 10",
      copyrightNote: "Văn bản sáng tác nội bộ phục vụ ôn luyện Ngữ văn 10."
    },
    reading: {
      title: "Đọc hiểu văn bản",
      points: 3.0,
      textTitle: "Người giữ vườn ươm giống lúa mồ côi",
      textAuthor: "Nhóm biên soạn Heliora",
      textGenre: "Truyện ngắn (lược trích)",
      textContent: [
        "Suốt mười hai năm kể từ khi nghỉ hưu ở trạm khuyến nông, ông Bảy vẫn cặm cụi cấy trên hai sào ruộng trũng cuối đồng gần bốn mươi giống lúa cổ sắp thất truyền. Dân làng gọi đùa mảnh ruộng ấy là \"bảo tàng lúa mồ côi\" bởi năng suất của chúng chỉ bằng một nửa giống cao sản mới, hạt gạo lại nhỏ và chín muộn. Nhiều người khuyên ông phá bỏ để trồng hoa màu cho nhàn thân, ông chỉ lặng lẽ dựng thêm hàng rào tre ngăn chuột.",
        "Mùa hè năm ấy, một đợt xâm nhập mặn bất thường theo triều cường tràn vào sâu tận nội đồng, khiến hàng trăm hecta giống lúa mới héo rũ lá non. Khi cả hợp tác xã đứng ngồi không yên trước vụ thu hoạch sắp mất trắng, ông Bảy lội bùn ra ô ruộng góc bờ mương nơi có giống lúa rễ sâu chịu phèn cổ truyền tên Nàng Nhen vẫn xanh rì giữa váng phèn trắng. Ông mở tung nhà kho nhỏ chứa hàng trăm túi hạt giống đánh số cẩn thận bằng bút chì, giao hết cho đội kỹ thuật trẻ để kịp nhân giống chống mặn.",
        "Chiều hôm sinh viên nông nghiệp về lấy mẫu lai tạo, thấy ông Bảy đang phơi lại từng khay thóc ướt trên mảnh sân gạch, một cô sinh viên hỏi vì sao ông tin có ngày giống lúa cũ ấy được dùng tới. Ông Bảy xoa hai bàn tay dính trấu cười khà: \"Cây lúa nào sống được qua trăm mùa giông bão đất này đều có ký ức riêng của nó. Mình giữ cho nó còn tiếng thở, tới lúc đất cần, tự khắc nó lên tiếng trả lời\"."
      ].join("\n\n"),
      questions: [
        {
          id: "4017_q1",
          number: 1,
          level: "nhan_biet",
          levelLabel: "Nhận biết",
          points: 0.5,
          prompt: "Xác định điểm nhìn trần thuật chủ yếu và chỉ ra lý do dân làng từng gọi ruộng lúa của ông Bảy là \"bảo tàng lúa mồ côi\".",
          wordHint: "Trích dẫn chi tiết thực tế ở đoạn 1.",
          keyClusters: [
            ["ngoi thu ba", "diem nhin ben ngoai", "bao quat"],
            ["nang suat thap", "mot nua cao san", "hat nho", "chin muon", "sap that truyen"]
          ],
          referenceAnswer: "Truyện được kể ở ngôi thứ ba với điểm nhìn bao quát. Dân làng gọi ruộng của ông là \"bảo tàng lúa mồ côi\" vì ông giữ gần bốn mươi giống lúa cổ có năng suất thấp hơn hẳn giống cao sản mới, hạt nhỏ và chín muộn nên ít người còn muốn cấy.",
          scoringGuide: "0.5đ nêu đúng ngôi/điểm nhìn và lý do từ văn bản."
        },
        {
          id: "4017_q2",
          number: 2,
          level: "thong_hieu",
          levelLabel: "Thông hiểu",
          points: 0.5,
          prompt: "Thái độ im lặng \"dựng thêm hàng rào tre ngăn chuột\" khi nghe người ta khuyên phá bỏ ruộng cho thấy nét tính cách nào ở ông Bảy?",
          wordHint: "Trả lời 2–3 câu ngắn gọn, chính xác.",
          keyClusters: [
            ["kien dinh", "ben bi", "khong tranh cai", "hanh dong tham lang", "tin tuong"]
          ],
          referenceAnswer: "Hành động ấy bộc lộ tính cách kiên định, điềm tĩnh và trách nhiệm lặng thầm của ông Bảy: ông không tốn lời tranh cãi với định kiến trước mắt mà chứng minh niềm tin khoa học bằng sự chăm chút bền bỉ từng ngày.",
          scoringGuide: "Nêu đúng sự kiên định, không tranh cãi ồn ào mà hành động thực chất."
        },
        {
          id: "4017_q3",
          number: 3,
          level: "phan_tich",
          levelLabel: "Phân tích",
          points: 0.75,
          prompt: "Phân tích vai trò của tình huống đợt \"xâm nhập mặn bất thường\" trong việc bộc lộ chủ đề và giá trị nhân vật.",
          wordHint: "Chỉ rõ tình huống đảo ngược giá trị và thử thách bản lĩnh ông Bảy.",
          keyClusters: [
            ["thu thach", "dao nguoc", "chung minh gia tri", "tu vo ich thanh cuu canh"],
            ["se chia", "vi cong dong", "khong giu rieng"]
          ],
          referenceAnswer: "Đợt xâm nhập mặn là bước ngoặt đảo ngược mọi đánh giá trước đó: giống lúa cổ từng bị chê lạc hậu bỗng trở thành cứu cánh nguồn gen quý, đồng thời làm sáng ngời tấm lòng vô tư, sẵn sàng mở kho hiến tặng toàn bộ tâm huyết mười hai năm cho cộng đồng của ông Bảy.",
          scoringGuide: "0.75đ chỉ rõ tác dụng đảo ngược giá trị và tôn vinh phẩm chất cống hiến của nhân vật."
        },
        {
          id: "4017_q4",
          number: 4,
          level: "van_dung",
          levelLabel: "Vận dụng",
          points: 0.75,
          prompt: "Em hiểu thế nào về ý nghĩa lời nói của ông Bảy: \"Cây lúa nào sống được qua trăm mùa giông bão đất này đều có ký ức riêng của nó\"?",
          wordHint: "Giải thích cả nghĩa sinh học (gen thích nghi) lẫn nghĩa ẩn dụ văn hóa/tri thức.",
          keyClusters: [
            ["gen quy", "thich nghi", "suc song", "kinh nghiem tich luy"],
            ["gia tri lau dai", "ton trong qua khu", "nen tang tuong lai"]
          ],
          referenceAnswer: "Về mặt khoa học, giống bản địa tồn tại lâu đời luôn mang mã gen thích nghi quý giá trước thiên tai khắc nghiệt. Về mặt triết lý sống, mọi giá trị truyền thống được sàng lọc qua thời gian đều chứa đựng tri thức sinh tồn sâu sắc mà con người không nên nóng vội phủ nhận chỉ vì lợi ích ngắn hạn.",
          scoringGuide: "Kết hợp được cả góc nhìn khoa học nông nghiệp và chiều sâu triết lý văn hóa."
        },
        {
          id: "4017_q5",
          number: 5,
          level: "danh_gia",
          levelLabel: "Đánh giá, liên hệ",
          points: 0.5,
          prompt: "Việc chi tiết \"hàng trăm túi hạt giống đánh số cẩn thận bằng bút chì\" được chuyển sang tay \"đội kỹ thuật trẻ\" và \"sinh viên nông nghiệp\" gợi suy nghĩ gì?",
          wordHint: "Đánh giá sự kết hợp giữa kinh nghiệm bền bỉ và tri thức khoa học trẻ.",
          keyClusters: [
            ["ke thua", "khoa hoc", "kinh nghiem", "tuong lai", "the he tre"]
          ],
          referenceAnswer: "Chi tiết gợi lên sự tiếp sức đẹp đẽ giữa tấm lòng gìn giữ cần mẫn của người đi trước với tri thức công nghệ hiện đại của thế hệ trẻ, tạo nên giải pháp bền vững cho tương lai.",
          scoringGuide: "Nêu đúng ý nghĩa kế thừa và kết nối truyền thống — khoa học hiện đại."
        }
      ]
    },
    paragraph: {
      title: "Viết đoạn văn phân tích chi tiết nghệ thuật (~200 chữ)",
      points: 2.0,
      targetWords: 200,
      promptType: "phan_tich_chi_tiet",
      prompt: "Viết đoạn văn (khoảng 200 chữ) phân tích ý nghĩa chi tiết \"hàng trăm túi hạt giống đánh số cẩn thận bằng bút chì\" trong truyện ngắn trên.",
      topic: "Phân tích chi tiết túi hạt giống đánh số bằng bút chì",
      rubricType: "paragraph",
      keywords: ["túi hạt giống", "bút chì", "ông Bảy", "mười hai năm", "kiên nhẫn", "khoa học", "cộng đồng", "trao đi", "hy vọng"],
      artKeywords: ["chi tiết nhỏ ý nghĩa lớn", "tính cách nhân vật", "bước ngoặt cốt truyện", "nhân hóa", "ngôn ngữ mộc mạc"],
      criteria: [
        "Giải mã cụ thể chi tiết 'đánh số bằng bút chì': vừa cho thấy tác phong khoa học cẩn trọng vừa gợi sự giản dị mộc mạc.",
        "Gắn chi tiết với 12 năm thầm lặng đối diện định kiến và hành động mở kho không tính toán.",
        "Nêu bật ý nghĩa ẩn dụ: những túi hạt giống là 'ký ức di truyền' cứu cánh cho tương lai nông nghiệp."
      ],
      sampleParagraph: "Trong truyện ngắn \"Người giữ vườn ươm giống lúa mồ côi\", chi tiết \"hàng trăm túi hạt giống đánh số cẩn thận bằng bút chì\" tuy giản dị nhưng cô đọng sâu sắc cả chân dung nhân vật lẫn thông điệp tư tưởng. Hình ảnh từng túi nhỏ được đánh số bằng nét bút chì mộc mạc trước hết cho thấy phong thái làm việc khoa học, chỉn chu của một cựu cán bộ khuyến nông biết lưu giữ hệ thống gen quý suốt mười hai năm trời không công. Đằng sau những con số ấy là biết bao mùa nắng mưa ông Bảy lặng lẽ dựng rào tre, lội bùn giữ lại sức sống cho những giống lúa từng bị coi là thừa thãi. Đặc biệt, khi cơn xâm nhập mặn ập đến, kho hạt giống bình dị ấy lập tức phát huy giá trị quyết định: ông Bảy mở tung cửa kho giao hết cho đội kỹ thuật trẻ mà không hề giữ làm của riêng hay đòi hỏi công lao. Nhờ vậy, chi tiết nhỏ bé đã trở thành biểu tượng cho niềm tin bền bỉ vào giá trị dài lâu và tình yêu đất đai vô điều kiện của người làm khoa học chân chính."
    },
    essay: {
      title: "Viết bài văn đánh giá nội dung và nghệ thuật (~500 chữ)",
      points: 5.0,
      targetWords: 500,
      promptType: "danh_gia_noi_dung_nghe_thuat",
      prompt: "Viết bài văn nghị luận (khoảng 500 chữ) phân tích, đánh giá giá trị nội dung và nghệ thuật tự sự của truyện ngắn \"Người giữ vườn ươm giống lúa mồ côi\".",
      topic: "Đánh giá nội dung và nghệ thuật truyện Người giữ vườn ươm giống lúa mồ côi",
      rubricType: "essay",
      keywords: ["ông Bảy", "bảo tàng lúa mồ côi", "xâm nhập mặn", "Nàng Nhen", "túi hạt giống", "ký ức", "khoa học", "nhân văn", "tình huống", "giọng kể điềm đạm"],
      artKeywords: ["nghệ thuật tự sự", "tình huống đảo ngược", "xây dựng nhân vật", "chi tiết biểu tượng", "ngôn ngữ đối thoại", "kết cấu chặt chẽ"],
      criteria: [
        "Đánh giá trọn vẹn hai tầng nội dung: (1) vẻ đẹp của tầm nhìn dài hạn và lòng trung thực khoa học thầm lặng; (2) triết lý kết hợp bảo tồn đa dạng sinh học với phát triển hiện đại.",
        "Phân tích sắc nét nghệ thuật tự sự: dung lượng ngắn nhưng cốt truyện có đủ tiền đề — xung đột ngầm — bước ngoặt thiên tai — giải tỏa.",
        "Đánh giá cách khắc họa nhân vật bằng hành động kiệm lời, đối thoại hàm súc và hệ thống chi tiết đời thường giàu biểu tượng.",
        "Có bình luận riêng về sức thuyết phục của câu chuyện không giáo điều.",
        "Bố cục 3 phần chặt chẽ, hành văn mạch lạc, đạt khoảng 500 chữ."
      ],
      approaches: [
        {
          title: "Hướng 1: Phân tích theo 2 trục Nội dung tư tưởng — Nghệ thuật tự sự",
          outline: [
            "Mở bài: Giới thiệu tác phẩm và sức hấp dẫn của một truyện ngắn viết về đề tài nông nghiệp và tầm nhìn khoa học.",
            "Thân bài — Đoạn 1 (Nội dung 1 — Phẩm chất con người): Khắc họa ông Bảy với sự kiên trì vượt qua cái nhìn ngắn hạn để giữ nguồn gen cho mai sau.",
            "Thân bài — Đoạn 2 (Nội dung 2 — Triết lý văn hóa & phát triển): Sự cộng hưởng giữa truyền thống ('ký ức của đất') và thế hệ kỹ thuật trẻ.",
            "Thân bài — Đoạn 3 (Đánh giá nghệ thuật): Tình huống xâm nhập mặn làm đòn bẩy kịch tính; lối kể ngôi thứ ba tiết chế cảm xúc nhưng giàu dư vị; chi tiết bút chì và câu thoại kết.",
            "Kết bài: Khẳng định thông điệp: mọi thành tựu vững bền đều cần những người âm thầm giữ lửa."
          ]
        },
        {
          title: "Hướng 2: Đi theo hành trình thay đổi nhận thức của cộng đồng về 'vườn ươm lúa mồ côi'",
          outline: [
            "Mở bài: Nêu nghịch lý đầy gợi mở từ cụm từ đùa 'bảo tàng lúa mồ côi'.",
            "Thân bài: (1) Giai đoạn bị hiểu lầm là gàn dở, phi kinh tế; (2) Phép thử khắc nghiệt của thiên nhiên đảo chiều giá trị; (3) Tài năng nghệ thuật kể chuyện bình dị mà thấm thía.",
            "Kết bài: Liên hệ thái độ trân trọng giá trị nền tảng."
          ]
        }
      ],
      sampleEssay: "Không lấy bối cảnh thành thị hào nhoáng hay những biến cố giật gân, truyện ngắn \"Người giữ vườn ươm giống lúa mồ côi\" chinh phục bạn đọc bằng câu chuyện dung dị nơi đồng ruộng nhưng ẩn chứa chiều sâu tư tưởng và nghệ thuật tự sự đáng trân trọng.\n\nVề nội dung, tác phẩm trước hết tôn vinh phẩm chất kiên định và lòng vô tư của người làm khoa học gắn bó với đất đai. Trong suốt mười hai năm nghỉ hưu, ông Bảy chọn giữ lại gần bốn mươi giống lúa cổ dù bị xem là lạc hậu trước cơn sốt giống cao sản. Qua nhân vật ấy, truyện đặt ra vấn đề thời sự giàu tính triết lý: chạy theo lợi ích năng suất trước mắt có thể khiến con người đánh mất sự đa dạng quý giá tích lũy qua hàng trăm năm thích nghi. Khi đợt xâm nhập mặn bất ngờ ập xuống làm cả vùng đứng trước nguy cơ mất trắng, mảnh ruộng từng bị gọi đùa là \"lúa mồ côi\" bỗng trở thành điểm tựa cứu cánh, chứng minh rằng những gì thuộc về cội rễ bền vững không bao giờ vô ích. Hơn thế, hình ảnh ông Bảy sẵn lòng trao trọn kho giống cho sinh viên nông nghiệp lai tạo thể hiện sự kết nối nhân văn giữa kinh nghiệm truyền thống và tri thức khoa học tương lai.\n\nThành công ấy có được nhờ nghệ thuật tổ chức truyện ngắn gọn mà chặt chẽ. Chỉ với ba đoạn văn, tác giả đã thiết lập được xung đột ngầm giữa thói quen chạy theo cái lợi tức thời và sự bền bỉ nhìn xa, rồi đẩy lên cao trào bằng tình huống thiên tai hợp lý nhằm đảo ngược mọi định kiến. Nhân vật ông Bảy hiện lên không qua lời ca ngợi lộ liễu của người kể chuyện ngôi thứ ba, mà tự tỏa sáng bằng những hành động kiệm lời: dựng rào tre thay cho tranh cãi, lội bùn tìm giống Nàng Nhen, mở tung nhà kho không toan tính. Cách tác giả chọn chi tiết \"những túi hạt giống đánh số cẩn thận bằng bút chì\" hay \"bàn tay dính trấu\" mang lại cảm giác chân thực, giàu sức nặng đời sống. Cuối truyện, câu nói mộc mạc mà giàu chất triết lý về \"ký ức riêng\" của cây lúa khép lại tác phẩm với dư âm sâu lắng mà không hề rơi vào giáo điều.\n\nBằng giọng kể điềm đạm, kết cấu gọn ghẽ và hình tượng nhân vật ấm áp tình đất tình người, \"Người giữ vườn ươm giống lúa mồ côi\" để lại bài học thấm thía: những giá trị thật sự bảo vệ tương lai đôi khi nằm ngay trong sự kiên nhẫn gìn giữ những điều bình dị hôm nay."
    }
  },
  {
    code: "4018",
    title: "Đề Vận dụng cao 03 — Nghị luận văn học: Văn chương như cuộc đối thoại vượt thời gian",
    group: "van_dung_cao",
    groupLabel: "Vận dụng cao",
    genre: "nghi_luan",
    genreLabel: "Văn bản nghị luận",
    promptType: "nghi_luan_van_hoc",
    promptTypeLabel: "Nghị luận về một vấn đề văn học",
    examCategory: "practice",
    examCategoryLabel: "Đề luyện tập nâng cao",
    matrixNote: "Đề luyện tập tổng hợp 3 phần (Đọc hiểu 5 câu 3.0đ + Đoạn văn 200 chữ 2.0đ + Bài văn NL văn học ~500 chữ 5.0đ, 90 phút).",
    timeMinutes: 90,
    difficulty: "Vận dụng cao",
    totalPoints: 10,
    sourceMeta: {
      title: "Văn chương như một cuộc đối thoại vượt thời gian",
      author: "Nhóm biên soạn Heliora",
      source: "Ngữ liệu luyện tập biên soạn bởi Heliora — Ngữ văn 10",
      copyrightNote: "Văn bản nghị luận văn học biên soạn nội bộ phục vụ ôn luyện Ngữ văn 10."
    },
    reading: {
      title: "Đọc hiểu văn bản",
      points: 3.0,
      textTitle: "Văn chương như một cuộc đối thoại vượt thời gian",
      textAuthor: "Nhóm biên soạn Heliora",
      textGenre: "Văn bản nghị luận văn học",
      textContent: [
        "Nhiều học sinh từng thắc mắc vì sao ở thế kỷ hai mươi mốt, chúng ta vẫn đọc những trang viết ra đời từ hàng trăm năm trước, khi nếp sống, trang phục và phương tiện sinh hoạt đều đã đổi thay hoàn toàn. Nếu văn học chỉ là bản sao chép tin tức của một thời đại đã qua, cuốn sách ấy ắt hẳn chỉ còn giá trị trưng bày trong bảo tàng. Thế nhưng, điều kỳ diệu của văn chương chân chính nằm ở chỗ nó không khóa chặt mình trong quá khứ mà luôn mở cửa cho cuộc đối thoại mới với mỗi thế hệ bạn đọc.",
        "Tác phẩm văn học không phải bức thông điệp một chiều do nhà văn phát ra còn người đọc im lặng ghi chép. Khi người đọc trẻ hôm nay mở một bài thơ cổ hay một trang truyện viết về nỗi cô đơn, khát vọng công bằng hay sự giằng xé trước lựa chọn đạo đức, họ mang theo những băn khoăn của thời đại mình để hỏi lại trang sách. Chính trong cuộc gặp gỡ đó, tác phẩm cất lên những thanh âm mới mà ngay cả người viết thuở xưa có lẽ cũng chưa hình dung hết.",
        "Bởi vậy, đọc văn không bao giờ là đi tìm một đáp án đóng khung duy nhất. Giá trị bền vững của một tác phẩm vừa được giữ vững bởi tầng ý nghĩa cốt lõi mà hình tượng nghệ thuật tạo thành, vừa không ngừng sinh sôi nhờ bản lĩnh suy ngẫm độc lập và trái tim biết rung động của người tiếp nhận."
      ].join("\n\n"),
      questions: [
        {
          id: "4018_q1",
          number: 1,
          level: "nhan_biet",
          levelLabel: "Nhận biết",
          points: 0.5,
          prompt: "Xác định luận điểm chính mà tác giả bảo vệ trong văn bản trên.",
          wordHint: "Tóm tắt ngắn gọn trong 1–2 câu.",
          keyClusters: [
            ["doi thoai vuot thoi gian", "dong sang tao", "khong dong khung dap an", "gia tri ben vung"]
          ],
          referenceAnswer: "Văn chương chân chính mang sức sống vượt thời gian nhờ luôn mở ra cuộc đối thoại sống động giữa tác phẩm với những trải nghiệm mới mẻ của từng thế hệ bạn đọc, chứ không phải sự tiếp nhận một chiều theo đáp án đóng khung.",
          scoringGuide: "0.5đ nêu trúng luận điểm cốt lõi về tính đối thoại và sức sống của văn học."
        },
        {
          id: "4018_q2",
          number: 2,
          level: "thong_hieu",
          levelLabel: "Thông hiểu",
          points: 0.5,
          prompt: "Vì sao tác giả cho rằng nếu văn học chỉ chép lại sự việc thuần túy thì \"chỉ còn giá trị trưng bày trong bảo tàng\"?",
          wordHint: "Phân biệt thông tin bề mặt thời sự với giá trị nhân bản lâu dài của văn chương.",
          keyClusters: [
            ["nhat thoi", "lac hau", "khong cham toi ban chat con nguoi", "cam xuc pho quat"]
          ],
          referenceAnswer: "Bởi các chi tiết sinh hoạt vật chất hay tin tức bề mặt sẽ nhanh chóng lỗi thời theo lịch sử; chỉ khi chạm tới những câu hỏi phổ quát của thân phận con người (nỗi cô đơn, khát vọng công bằng, lựa chọn đạo đức), tác phẩm mới giữ được sức đối thoại lâu dài.",
          scoringGuide: "Làm rõ giới hạn của ghi chép sự kiện so với chiều sâu nhân bản."
        },
        {
          id: "4018_q3",
          number: 3,
          level: "phan_tich",
          levelLabel: "Phân tích",
          points: 0.75,
          prompt: "Ở đoạn 3, tác giả đặt song song hai yếu tố nào quyết định giá trị tác phẩm? Cách đặt song song ấy giúp tránh được cực đoan gì trong tiếp nhận văn học?",
          wordHint: "Chỉ ra cặp yếu tố 'ý nghĩa cốt lõi của văn bản' và 'sự suy ngẫm của người đọc'.",
          keyClusters: [
            ["cot loi hinh tuong", "ban linh suy ngam", "nguoi tiep nhan"],
            ["tranh giao dieu ap dat", "tranh suy dien tuy tien"]
          ],
          referenceAnswer: "Tác giả kết hợp hài hòa giữa (1) tầng ý nghĩa cốt lõi do hình tượng văn bản tạo nên và (2) sự rung động, suy ngẫm độc lập của người đọc. Cách nhìn hai chiều này giúp vừa tránh lối học vẹt đáp án đóng khung, vừa tránh rơi vào thói suy diễn tùy tiện thoát ly khỏi văn bản gốc.",
          scoringGuide: "0.75đ chỉ đúng hai yếu tố và tác dụng cân bằng hai cực đoan."
        },
        {
          id: "4018_q4",
          number: 4,
          level: "van_dung",
          levelLabel: "Vận dụng",
          points: 0.75,
          prompt: "Hãy nêu một băn khoăn trong đời sống học đường hiện nay có thể \"đối thoại\" với một tác phẩm cổ hoặc dân gian mà em từng học.",
          wordHint: "Liên hệ ngắn gọn, thuyết phục giữa vấn đề hôm nay và một tác phẩm có thật.",
          keyClusters: [
            ["tam cam", "than thoai", "su thi", "ca dao", "chinh phuc", "dieu thien", "long dung cam", "cong bang"]
          ],
          referenceAnswer: "Ví dụ: Khi đọc truyện cổ tích Tấm Cám hay sử thi Đăm Săn trong chương trình Ngữ văn 10, người trẻ hôm nay có thể đối thoại về ranh giới giữa khát vọng công bằng, bản lĩnh vượt lên nghịch cảnh với cách ứng xử nhân văn trong xã hội pháp quyền hiện đại.",
          scoringGuide: "Liên hệ đúng tác phẩm đã học và đặt câu hỏi đối thoại có ý nghĩa."
        },
        {
          id: "4018_q5",
          number: 5,
          level: "danh_gia",
          levelLabel: "Đánh giá, liên hệ",
          points: 0.5,
          prompt: "Nhận xét về thái độ và giọng điệu nghị luận của tác giả trong toàn văn bản.",
          wordHint: "Nhận xét cách xưng hô, đặt vấn đề và giọng văn (2–3 câu).",
          keyClusters: [
            ["khach quan", "coi mo", "thuyet phuc", "ton trong nguoi doc", "gan gui"]
          ],
          referenceAnswer: "Tác giả chọn giọng điệu cởi mở, điềm tĩnh và tôn trọng tư duy người học: bắt đầu từ chính băn khoăn quen thuộc của học sinh rồi từng bước lập luận chặt chẽ, khích lệ tinh thần đọc chủ động.",
          scoringGuide: "Nhận xét đúng giọng văn đối thoại, khách quan, truyền cảm hứng."
        }
      ]
    },
    paragraph: {
      title: "Viết đoạn văn phân tích lập luận (~200 chữ)",
      points: 2.0,
      targetWords: 200,
      promptType: "phan_tich_tac_pham",
      prompt: "Viết đoạn văn (khoảng 200 chữ) phân tích nghệ thuật lập luận thuyết phục của tác giả trong đoạn 2 văn bản \"Văn chương như một cuộc đối thoại vượt thời gian\".",
      topic: "Phân tích nghệ thuật lập luận ở đoạn 2 văn bản đối thoại văn chương",
      rubricType: "paragraph",
      keywords: ["lập luận", "bác bỏ", "khẳng định", "một chiều", "hỏi lại trang sách", "thanh âm mới", "đối thoại", "người đọc", "thuyết phục"],
      artKeywords: ["tương phản", "từ ngữ chuyển tiếp", "ẩn dụ âm thanh", "cấu trúc chặt chẽ", "tính đối thoại"],
      criteria: [
        "Chỉ ra cấu trúc lập luận 'không phải A mà là B' (bác bỏ tiếp nhận thụ động một chiều -> khẳng định quá trình tương tác).",
        "Phân tích được sức gợi của cách dùng động từ/hình ảnh ('hỏi lại trang sách', 'cất lên những thanh âm mới').",
        "Làm rõ tính liên kết chặt chẽ và hiệu quả làm sáng tỏ vai trò đồng sáng tạo của bạn đọc."
      ],
      sampleParagraph: "Nghệ thuật lập luận trong đoạn văn thứ hai của bài viết đạt độ thuyết phục cao nhờ kết cấu bác bỏ — khẳng định chặt chẽ kết hợp cùng ngôn ngữ giàu tính hình tượng. Mở đầu đoạn, tác giả sử dụng cấu trúc phủ định để gạt bỏ quan niệm xơ cứng xem tác phẩm như \"bức thông điệp một chiều\" khiến người đọc chỉ biết im lặng ghi chép. Ngay sau đó, liên từ chuyển ý kết hợp với chuỗi dẫn chứng giàu tính phổ quát về \"nỗi cô đơn, khát vọng công bằng hay sự giằng xé trước lựa chọn đạo đức\" mở ra chiều sâu tương tác giữa văn bản và tâm thế người đọc hôm nay. Cách dùng cụm từ giàu sức gợi như \"hỏi lại trang sách\" và ẩn dụ \"cất lên những thanh âm mới\" đã biến hoạt động đọc vốn trừu tượng thành một cuộc gặp gỡ sống động, đa thanh giữa hai thế hệ. Giọng điệu điềm tĩnh, mạch lạc cùng cách diễn đạt giàu tính đối thoại không hề áp đặt mà tự nhiên thuyết phục người học chủ động bước vào trang văn bằng chính tư duy và trái tim của mình."
    },
    essay: {
      title: "Viết bài văn nghị luận văn học (~500 chữ)",
      points: 5.0,
      targetWords: 500,
      promptType: "nghi_luan_van_hoc",
      prompt: "Từ gợi ý của văn bản đọc hiểu, hãy viết bài văn nghị luận (khoảng 500 chữ) bàn về vai trò của bạn đọc như một người \"đồng sáng tạo\" giúp tác phẩm văn học sống vượt thời gian.",
      topic: "Vai trò đồng sáng tạo của người đọc trong đời sống tác phẩm văn học",
      rubricType: "essay",
      keywords: ["đồng sáng tạo", "đời sống tác phẩm", "giải mã", "tính đa nghĩa", "trải nghiệm", "trí tưởng tượng", "căn cứ văn bản", "tránh suy diễn", "đối thoại", "vượt thời gian"],
      artKeywords: ["lý luận tiếp nhận", "dẫn chứng văn học", "phản biện cân bằng", "kết cấu ba phần", "ngôn ngữ học thuật trong sáng"],
      criteria: [
        "Giải thích sáng rõ: nhà văn tạo ra văn bản ngôn từ, nhưng chính người đọc bằng cảm xúc, vốn sống và tư duy phản biện làm văn bản hóa thành tác phẩm sống.",
        "Phân tích tại sao văn học cần người đọc đồng sáng tạo (tính đa nghĩa của hình tượng, khoảng lặng ngôn từ, sự biến đổi tâm thế qua từng thời đại).",
        "Đưa ra dẫn chứng hoặc liên hệ tác phẩm phù hợp để thấy cùng một tác phẩm có thể gợi nhiều cách hiểu sâu sắc khác nhau.",
        "Bàn luận cân bằng cực quan trọng: đồng sáng tạo phải dựa trên tôn trọng văn bản, không đồng nghĩa với xuyên tạc hay tán đồng lối hiểu tùy tiện.",
        "Bố cục chuẩn xác, lập luận sắc sảo, đạt khoảng 500 chữ."
      ],
      sampleEssay: "Nếu coi sáng tác là chặng đường thứ nhất của một tác phẩm văn học thì quá trình đọc và cảm thụ của công chúng chính là chặng đường thứ hai giúp trang viết thực sự bước vào đời sống. Nói cách khác, bạn đọc không phải kẻ đứng ngoài tiếp nhận thụ động mà chính là người \"đồng sáng tạo\" nối dài sinh mệnh cho tác phẩm vượt qua ranh giới thời gian.\n\nĐồng sáng tạo trong văn học là hoạt động người đọc bằng tri thức, trải nghiệm sống, trí tưởng tượng và sự rung động riêng giải mã các ký hiệu ngôn từ để tái hiện thế giới nghệ thuật, từ đó đối thoại và phát hiện thêm những tầng nghĩa mới mẻ. Trước khi có người đọc mở trang sách, tác phẩm chỉ tồn tại như một văn bản vật chất tĩnh lặng; chỉ khi ánh mắt và trái tim bạn đọc chạm tới, nhân vật mới bước ra hành động, tiếng thơ mới ngân vang cảm xúc.\n\nSở dĩ bạn đọc giữ vai trò đặc biệt như vậy trước hết bởi bản chất của ngôn từ nghệ thuật là tính hình tượng và hàm súc. Nhà văn không bao giờ nói toẹt hết mọi điều mà luôn tạo ra những khoảng trống gợi mở, đòi hỏi độc giả tự lấp đầy bằng sự đồng cảm. Một câu ca dao xưa về gánh lo hay thân phận người phụ nữ khi đến với độc giả thế kỷ hai mươi mốt vẫn có thể gợi lên suy ngẫm sâu sắc về quyền tự chủ và khát vọng bình đẳng — những góc nhìn mà chính người nghệ sĩ dân gian thuở trước không thể hình dung hết bối cảnh hiện đại, nhưng hạt giống nhân văn trong tác phẩm đủ sức nảy mầm dưới ánh nắng thời đại mới. Nhờ nhiều thế hệ tiếp nối nhau đặt câu hỏi và đối thoại, kiệt tác mới không trở thành di vật đóng bụi trong bảo tàng.\n\nTuy nhiên, đề cao vai trò đồng sáng tạo không có nghĩa là cổ súy cho lối suy diễn tùy tiện, gán ghép ý chủ quan thoát ly hoàn toàn khỏi văn bản. Văn bản nghệ thuật giống như bản tổng phổ âm nhạc: người biểu diễn có thể mang tới sắc thái mới mẻ, nhưng vẫn phải tôn trọng giai điệu và cấu trúc cốt lõi do tác giả viết nên. Đồng thời, lối học tập thụ động chỉ chép nguyên văn mẫu, xem một cách diễn đạt duy nhất là chân lý mới chính là rào cản lớn nhất bóp nghẹt khả năng cảm thụ văn chương của học sinh.\n\nNhận thức rõ tư cách người đồng sáng tạo sẽ giúp mỗi học sinh bước vào giờ Ngữ văn với tâm thế chủ động và hào hứng hơn. Biết đọc kỹ từng con chữ để tôn trọng tác giả, đồng thời dám lắng nghe tiếng nói chân thật từ trải nghiệm của chính mình, đó chính là cách chúng ta giữ cho những trang văn hay mãi sống động qua năm tháng."
    }
  },
  // ==================== NHÓM ĐỀ TỔNG HỢP (4019 - 4021) ====================
  {
    code: "4019",
    title: "Đề Tổng hợp 01 — Thơ: Khúc giao mùa bên hàng cây xà cừ",
    group: "tong_hop",
    groupLabel: "Đề tổng hợp",
    genre: "tho",
    genreLabel: "Thơ",
    promptType: "cam_nhan_tac_pham",
    promptTypeLabel: "Cảm nhận tác phẩm",
    examCategory: "reference",
    examCategoryLabel: "Đề tham khảo cấu trúc tổng hợp",
    matrixNote: "Đề tham khảo cấu trúc 3 phần phổ biến (Đọc hiểu 4.0đ + Đoạn văn NL văn học 200 chữ 2.0đ + Bài văn NLXH 500 chữ 4.0đ, 90 phút). Lưu ý: Ma trận thực tế có thể khác nhau theo từng trường.",
    timeMinutes: 90,
    difficulty: "Tổng hợp",
    totalPoints: 10,
    sourceMeta: {
      title: "Khúc giao mùa bên hàng cây xà cừ",
      author: "Nhóm biên soạn Heliora",
      source: "Ngữ liệu tham khảo biên soạn bởi Heliora — Ngữ văn 10",
      copyrightNote: "Văn bản sáng tác nội bộ phục vụ ôn luyện Ngữ văn 10."
    },
    reading: {
      title: "Đọc hiểu văn bản",
      points: 4.0,
      textTitle: "Khúc giao mùa bên hàng cây xà cừ",
      textAuthor: "Nhóm biên soạn Heliora",
      textGenre: "Thơ tự do",
      textContent: [
        "Tháng Tư đi qua phố cũ rất khẽ,",
        "Thả xuống vỉa hè thảm lá vàng xà cừ xao xác,",
        "Cây không giữ riêng màu xanh quen thuộc,",
        "Dũng cảm trút lá già để kịp đón lộc non.",
        "",
        "Chị lao công quét gom từng vệt nắng rụng,",
        "Bụi đường vương trên vành khăn vải sờn,",
        "Bỗng ngẩng đầu thấy tán cây thưa hé nắng,",
        "Và chồi biếc cựa mình giữa kẽ vỏ sần sùi.",
        "",
        "Hóa ra sự chia tay nào cũng mang mầm hẹn mới,",
        "Nếu sợ rơi rụng sao có được tán xanh mùa hạ?",
        "Con đường dài vẫn đi qua nhiều lần thay lá,",
        "Miễn trong thân cây mạch nhựa vẫn chảy thầm."
      ].join("\n"),
      questions: [
        {
          id: "4019_q1",
          number: 1,
          level: "nhan_biet",
          levelLabel: "Nhận biết",
          points: 0.5,
          prompt: "Xác định hình ảnh thiên nhiên đặc trưng cho khoảnh khắc giao mùa ở khổ thơ đầu.",
          wordHint: "Nêu đúng thời điểm và chi tiết lá xà cừ.",
          keyClusters: [
            ["thang tu", "tham la vang xa cu", "trut la gia", "don loc non"]
          ],
          referenceAnswer: "Khoảnh khắc giao mùa tháng Tư gắn với hình ảnh thảm lá vàng xà cừ rơi xao xác trên vỉa hè và sự chuyển hóa từ trút lá già sang đón lộc non.",
          scoringGuide: "0.5đ nêu đủ thời điểm tháng Tư và hình ảnh lá xà cừ rụng/lộc non."
        },
        {
          id: "4019_q2",
          number: 2,
          level: "thong_hieu",
          levelLabel: "Thông hiểu",
          points: 0.75,
          prompt: "Nghĩa của câu thơ \"Dũng cảm trút lá già để kịp đón lộc non\" gợi mở quy luật nào của tự nhiên và cuộc sống?",
          wordHint: "Nêu sự chuyển hóa cần thiết của đổi thay và buông bỏ đúng lúc.",
          keyClusters: [
            ["buong bo cai cu", "thay doi", "tai sinh", "truong thanh", "chap nhan mat mat"]
          ],
          referenceAnswer: "Câu thơ diễn tả quy luật đổi thay tất yếu: muốn phát triển và đón nhận sức sống mới, tự nhiên cũng như con người phải đủ can đảm từ bỏ những thói quen cũ kỹ hoặc giai đoạn đã qua.",
          scoringGuide: "Giải thích rõ ý nghĩa ẩn dụ của hành động 'dũng cảm trút lá già'."
        },
        {
          id: "4019_q3",
          number: 3,
          level: "phan_tich",
          levelLabel: "Phân tích",
          points: 1.0,
          prompt: "Phân tích hiệu quả của cặp hình ảnh đối sánh \"vỏ sần sùi\" — \"chồi biếc cựa mình\" và hình ảnh người lao công ở khổ 2.",
          wordHint: "Làm rõ vẻ đẹp sinh sôi bất ngờ giữa nhịp lao động bình dị.",
          keyClusters: [
            ["tuong phan", "vo san sui", "choi biec", "suc song moi"],
            ["lao cong", "binh di", "lac quan", "hi vong"]
          ],
          referenceAnswer: "Sự tương phản giữa lớp vỏ sần sùi thô ráp với mầm chồi biếc non tơ khơi dậy niềm ngạc nhiên trước sức sống âm ỉ bên trong. Đặt khám phá ấy qua ánh mắt người lao công tảo tần cho thấy cái đẹp luôn hiện diện ngay giữa lao động bình dị nếu con người biết ngẩng đầu quan sát.",
          scoringGuide: "0.5đ phân tích đối sánh vỏ sần sùi — chồi biếc; 0.5đ nêu ý nghĩa cái nhìn của chị lao công."
        },
        {
          id: "4019_q4",
          number: 4,
          level: "van_dung",
          levelLabel: "Vận dụng",
          points: 1.0,
          prompt: "Câu hỏi tu từ \"Nếu sợ rơi rụng sao có được tán xanh mùa hạ?\" gợi cho em bài học gì khi đứng trước những thay đổi hoặc vấp ngã tuổi mới lớn?",
          wordHint: "Nêu bài học gắn với tâm lý ngại thay đổi hay sợ thất bại của học sinh.",
          keyClusters: [
            ["khong so thay doi", "chap nhan thu thach", "buoc ra vung an toan", "truong thanh"]
          ],
          referenceAnswer: "Câu hỏi tu từ nhắc nhở chúng ta không nên né tránh thay đổi hay sợ mất đi điều quen thuộc vì lo âu; chính quá trình dám bước khỏi vùng an toàn và vượt qua thử thách mới giúp ta lớn lên vững vàng hơn.",
          scoringGuide: "Liên hệ sát với câu hỏi tu từ và tâm thế trưởng thành."
        },
        {
          id: "4019_q5",
          number: 5,
          level: "danh_gia",
          levelLabel: "Đánh giá, liên hệ",
          points: 0.75,
          prompt: "Điều kiện \"Miễn trong thân cây mạch nhựa vẫn chảy thầm\" ở câu kết có vai trò gì đối với thông điệp toàn bài?",
          wordHint: "Chỉ ra điểm tựa nội lực bên trong giữa biến động.",
          keyClusters: [
            ["noi luc", "ban chat", "khat vong song", "ben vung", "niem tin"]
          ],
          referenceAnswer: "Dòng kết đặt điều kiện cốt lõi cho mọi sự đổi thay: hình thức bên ngoài có thể thay lá liên tục, nhưng điều quyết định sự hồi sinh là nguồn nội lực và niềm tin âm thầm chảy bên trong không bao giờ cạn.",
          scoringGuide: "Làm rõ vai trò chốt nghĩa sâu sắc của 'mạch nhựa chảy thầm'."
        }
      ]
    },
    paragraph: {
      title: "Viết đoạn văn cảm nhận khổ thơ (~200 chữ)",
      points: 2.0,
      targetWords: 200,
      promptType: "cam_nhan_tac_pham",
      prompt: "Viết một đoạn văn (khoảng 200 chữ) trình bày cảm nhận của em về khổ thơ thứ hai trong bài \"Khúc giao mùa bên hàng cây xà cừ\".",
      topic: "Cảm nhận khổ 2 bài thơ Khúc giao mùa bên hàng cây xà cừ",
      rubricType: "paragraph",
      keywords: ["chị lao công", "vệt nắng rụng", "khăn vải sờn", "tán cây thưa", "chồi biếc", "vỏ sần sùi", "lao động", "tinh tế", "hy vọng"],
      artKeywords: ["ẩn dụ", "tương phản", "từ láy", "nhịp thơ chậm", "góc nhìn nhân văn"],
      criteria: [
        "Cảm nhận bức chân dung chị lao công tảo tần với chi tiết giàu chất thơ 'quét gom từng vệt nắng rụng'.",
        "Phân tích khoảnh khắc ngẩng đầu phát hiện 'chồi biếc cựa mình giữa kẽ vỏ sần sùi'.",
        "Đánh giá nghệ thuật tương phản, ẩn dụ và cái nhìn trân trọng người lao động bình dị của tác giả."
      ],
      sampleParagraph: "Khổ thơ thứ hai của \"Khúc giao mùa bên hàng cây xà cừ\" mang đến một góc nhìn vừa dung dị vừa đậm chất nhân văn khi đặt mầm sống giao mùa trong khoảnh khắc dừng chân của người lao động bình thường. Bức tranh mở ra bằng hình ảnh chị lao công đang \"quét gom từng vệt nắng rụng\" — một cách nói ẩn dụ thật đẹp biến lá vàng dưới chổi thành ánh nắng, làm nhẹ đi nỗi nhọc nhằn thường nhật. Chi tiết \"bụi đường vương trên vành khăn vải sờn\" gợi nét chân thực về mưu sinh vất vả, thế nhưng tâm hồn nhân vật không hề bị khuất lấp bởi bụi bặm ấy. Chỉ một cử chỉ \"ngẩng đầu\" rất tự nhiên, chị bắt gặp ánh sáng qua \"tán cây thưa\" và phép màu sinh sôi từ \"chồi biếc cựa mình giữa kẽ vỏ sần sùi\". Sự đối lập giữa vẻ sần sùi khô ráp với sức sống non tơ tạo thành điểm tựa tinh thần ấm áp, như phần thưởng thầm lặng dành cho đôi mắt biết nâng niu cái đẹp giữa đời thường."
    },
    essay: {
      title: "Viết bài văn nghị luận xã hội (~500 chữ)",
      points: 4.0,
      targetWords: 500,
      promptType: "nghi_luan_xa_hoi",
      prompt: "Từ gợi mở câu thơ \"Nếu sợ rơi rụng sao có được tán xanh mùa hạ?\", viết bài văn nghị luận (khoảng 500 chữ) bàn về sự can đảm chấp nhận thay đổi và từ bỏ vùng an toàn của tuổi trẻ.",
      topic: "Can đảm chấp nhận thay đổi và bước ra khỏi vùng an toàn",
      rubricType: "essay",
      keywords: ["vùng an toàn", "thay đổi", "rơi rụng", "tán xanh", "thử thách", "trưởng thành", "bản lĩnh", "giới hạn bản thân", "liều lĩnh mù quáng"],
      artKeywords: ["giải thích", "chứng minh", "phản đề cân bằng", "dẫn chứng thực tế", "kết bài mở rộng"],
      criteria: [
        "Giải thích hình ảnh ẩn dụ trong đề để rút ra vấn đề: dám buông bỏ thói quen/vùng an toàn cũ để tái tạo và trưởng thành.",
        "Phân tích lợi ích của bản lĩnh đón nhận thay đổi trong học tập, kỹ năng, định hướng tương lai.",
        "Phân biệt rạch ròi giữa dũng cảm đổi mới có suy xét với tâm lý bồng bột, thay đổi tùy hứng thiếu nền tảng.",
        "Đưa ra dẫn chứng thực tế thuyết phục và bài học hành động cho học sinh lớp 10 (~500 chữ)."
      ],
      sampleEssay: "Quy luật thay lá của hàng cây mỗi độ giao mùa luôn ẩn chứa một triết lý đẹp về sự phát triển: muốn đón lộc xanh tươi mới, thân cây buộc phải dũng cảm trút bỏ lớp lá đã ngả màu. Trong hành trình trưởng thành của tuổi trẻ cũng vậy, câu hỏi \"Nếu sợ rơi rụng sao có được tán xanh mùa hạ?\" nhắc nhở chúng ta về tầm quan trọng của việc dám chấp nhận thay đổi và bước ra khỏi vùng an toàn.\n\nVùng an toàn là khoảng không gian tâm lý nơi ta quen thuộc với những thói quen cũ, công việc vừa sức và cảm giác ít rủi ro. Chấp nhận thay đổi nghĩa là dám tự đặt mình vào những môi trường mới, thử sức với phương pháp học tập khác, hoặc sẵn sàng từ bỏ một thói quen trì trệ để hướng tới phiên bản tốt hơn của bản thân. Giống như tán cây phải qua những ngày thưa lá trước khi bừng lên sắc xanh mùa hạ, con người muốn tích lũy năng lực mới khó tránh khỏi giai đoạn bỡ ngỡ, vấp váp ban đầu.\n\nSự can đảm ấy mang lại sức bật lớn lao cho người trẻ. Trước hết, bước qua giới hạn quen thuộc giúp ta khám phá những tiềm năng còn ẩn giấu mà nếu chỉ ngồi yên ta chẳng bao giờ biết tới. Một học sinh vốn rụt rè nhưng dám đăng ký tham gia câu lạc bộ tranh biện hay dự án nghiên cứu cộng đồng sẽ dần rèn được sự tự tin và kỹ năng hợp tác. Hơn thế, trong xã hội biến chuyển nhanh bởi công nghệ, giữ nguyên một cách học hay tư duy cũ đồng nghĩa với tụt hậu; chỉ những ai biết thích nghi chủ động mới biến biến động thành cơ hội.\n\nTuy vậy, bước ra khỏi vùng an toàn cần đi cùng sự tỉnh táo chứ không phải liều lĩnh mù quáng hay chạy theo đổi thay một cách hời hợt. Thân cây trút lá nhưng trong thân vẫn giữ \"mạch nhựa chảy thầm\" — con người dù thử thách bản thân đến đâu cũng phải giữ vững giá trị đạo đức, kiến thức nền tảng và mục tiêu dài hạn. Đồng thời, cần thẳng thắn vượt qua tâm lý an phận, sợ thất bại hoặc sợ ánh nhìn phán xét vốn dễ trói buộc người trẻ trong chiếc kén an toàn giả tạo.\n\nVì thế, ngay từ năm đầu trung học phổ thông, mỗi học sinh hãy tập làm quen với những thay đổi nhỏ có chủ đích: đổi sang cách ghi chép tư duy chủ động, chủ động nhận phần việc khó trong nhóm và xem mỗi lần lúng túng ban đầu như mùa thay lá tất yếu. Khi không còn sợ sự \"rơi rụng\" của cái cũ, chúng ta sẽ đủ nội lực để tự trồng cho mình một \"tán xanh mùa hạ\" rực rỡ bằng chính trải nghiệm sống động của tuổi trẻ."
    }
  },
  {
    code: "4020",
    title: "Đề Tổng hợp 02 — Truyện ngắn: Hộp phấn màu không tên",
    group: "tong_hop",
    groupLabel: "Đề tổng hợp",
    genre: "truyen",
    genreLabel: "Truyện",
    promptType: "phan_tich_nhan_vat",
    promptTypeLabel: "Phân tích nhân vật",
    examCategory: "reference",
    examCategoryLabel: "Đề tham khảo cấu trúc tổng hợp",
    matrixNote: "Đề tham khảo cấu trúc 3 phần (Đọc hiểu 4.0đ + Đoạn văn 200 chữ phân tích nhân vật 2.0đ + Bài văn cảm nhận tác phẩm ~500 chữ 4.0đ, 90 phút).",
    timeMinutes: 90,
    difficulty: "Tổng hợp",
    totalPoints: 10,
    sourceMeta: {
      title: "Hộp phấn màu không tên",
      author: "Nhóm biên soạn Heliora",
      source: "Ngữ liệu tham khảo biên soạn bởi Heliora — Ngữ văn 10",
      copyrightNote: "Văn bản sáng tác nội bộ phục vụ ôn luyện Ngữ văn 10."
    },
    reading: {
      title: "Đọc hiểu văn bản",
      points: 4.0,
      textTitle: "Hộp phấn màu không tên",
      textAuthor: "Nhóm biên soạn Heliora",
      textGenre: "Truyện ngắn học đường (lược trích)",
      textContent: [
        "Lớp 10A chuyển về phòng học mới vào đầu tháng Mười, đúng lúc chuẩn bị thi báo tường chào mừng ngày Nhà giáo. An là học sinh chuyển trường từ huyện miền núi xuống, ngồi bàn cuối, ít nói và thường thu nhanh quyển sổ phác thảo mỗi khi chuông ra chơi reo lên. Khi tổ bầu người trang trí đầu báo, các bạn chọn Thảo — cô lớp phó từng đoạt giải vẽ thành phố — còn An chỉ lặng lẽ nhận phần cắt giấy nền.",
        "Sáng thứ Bảy trước hạn nộp hai hôm, trời đổ mưa dầm khiến hộp màu nước đắt tiền đặt trên bệ cửa sổ phòng học bị nước hắt làm loang ướt hết bảng pha màu và giấy bồi chính. Cả nhóm mỹ thuật đứng lặng, nét mặt Thảo tái đi vì cửa tiệm họa cụ gần nhất cách mười cây số mà chỉ còn hai tiếng trước giờ giao bài sơ khảo. Đúng lúc ấy, An mở cặp, đặt lên bàn một hộp phấn màu pastel đã mòn gần nửa đặt trong hộp gỗ cũ nắp trượt, giọng khẽ mà chắc: \"Thử vẽ lại bằng phấn tiên khô trên giấy nhám xem, phần chuyển màu trời bình minh tớ làm thử rồi, lên nhanh và không sợ ẩm\".",
        "Suốt hai tiếng đồng hồ, hai đôi tay — một của cô bạn thành phố từng tự hào nét cọ chuẩn xác, một của cậu bạn mới chuyển trường có đầu ngón tay bám đầy bụi phấn — phối hợp nhịp nhàng đến lạ. Khi bức tranh mái trường hiện lên dịu ấm dưới ánh chiều, Thảo ngỡ ngàng hỏi sao An không nhận vẽ ngay từ đầu. An chỉ cười hiền lau tay vào vạt áo: \"Tớ quen vẽ bằng thứ mình có sẵn ở quê, sợ màu phấn bụi không hợp với tờ báo sang của lớp\". Dưới góc tranh hôm ấy, Thảo tự tay viết thêm dòng chữ nhỏ: \"Sắc màu chung của 10A\"."
      ].join("\n\n"),
      questions: [
        {
          id: "4020_q1",
          number: 1,
          level: "nhan_biet",
          levelLabel: "Nhận biết",
          points: 0.5,
          prompt: "Xác định ngôi kể và tìm hai chi tiết thể hiện sự rụt rè, khép kín của nhân vật An ở phần đầu truyện.",
          wordHint: "Nêu đúng ngôi kể và trích 2 chi tiết ở đoạn 1.",
          keyClusters: [
            ["ngoi thu ba"],
            ["ngoi ban cuoi", "it noi", "thu nhanh quyen so phac thao", "lang le nhan cat giay"]
          ],
          referenceAnswer: "Truyện kể ở ngôi thứ ba. Sự rụt rè của An thể hiện qua việc ngồi bàn cuối, ít nói, thường thu nhanh quyển sổ phác thảo mỗi khi ra chơi và chỉ lặng lẽ nhận phần cắt giấy nền.",
          scoringGuide: "0.5đ nêu đúng ngôi kể và 2 chi tiết."
        },
        {
          id: "4020_q2",
          number: 2,
          level: "thong_hieu",
          levelLabel: "Thông hiểu",
          points: 0.75,
          prompt: "Vì sao An từng nghĩ \"sợ màu phấn bụi không hợp với tờ báo sang của lớp\"? Câu nói phản ánh tâm lý phổ biến nào ở người mới hòa nhập?",
          wordHint: "Giải thích sự tự ti xuất phát điểm và mong muốn không làm phiền tập thể.",
          keyClusters: [
            ["tu ti", "mac cam", "so khong bang ban", "khac biet hoan canh", "chuyen truong"]
          ],
          referenceAnswer: "Câu nói cho thấy sự tự ti nhẹ về xuất phát điểm từ trường huyện và nỗi e dè của học sinh mới chuyển trường sợ kỹ năng, chất liệu quen thuộc của mình không hợp chuẩn môi trường thành phố.",
          scoringGuide: "Nêu trúng tâm lý rụt rè/tự ti hoàn cảnh nhưng vẫn âm thầm quan tâm tập thể."
        },
        {
          id: "4020_q3",
          number: 3,
          level: "phan_tich",
          levelLabel: "Phân tích",
          points: 1.0,
          prompt: "Hình ảnh \"hai đôi tay\" cùng phối hợp trên trang giấy và dòng chữ kết \"Sắc màu chung của 10A\" biểu đạt thông điệp nghệ thuật gì?",
          wordHint: "Phân tích sự xóa nhòa khoảng cách vùng miền và sự cộng hưởng tài năng.",
          keyClusters: [
            ["doan ket", "cong huong", "xoa nho khoang cach", "ton trong su khac biet", "hoa nhap"]
          ],
          referenceAnswer: "Chi tiết hai đôi tay phối hợp (nét cọ chuẩn xác và đầu ngón tay bám bụi phấn) tượng trưng cho sự hòa hợp bình đẳng giữa hai hoàn cảnh khác nhau; dòng chữ \"Sắc màu chung của 10A\" khẳng định vẻ đẹp tập thể chỉ trọn vẹn khi mọi cá nhân đều được lắng nghe và trân trọng giá trị riêng.",
          scoringGuide: "Làm rõ biểu tượng gắn kết tập thể và xóa nhòa mặc cảm xuất phát điểm."
        },
        {
          id: "4020_q4",
          number: 4,
          level: "van_dung",
          levelLabel: "Vận dụng",
          points: 1.0,
          prompt: "Nếu lớp em có một người bạn mới chuyển trường còn rụt rè như An, em sẽ làm gì để giúp bạn tự tin cống hiến năng lực riêng?",
          wordHint: "Nêu hành động cụ thể, chân thành và tôn trọng (3–5 câu).",
          keyClusters: [
            ["chu dong bat chuyen", "moi tham gia", "lang nghe", "cong nhan", "khong dinh kien"]
          ],
          referenceAnswer: "Em sẽ chủ động trò chuyện làm quen, mời bạn vào nhóm sở thích chung, hỏi ý kiến của bạn trong các hoạt động lớp và ghi nhận chân thành những điểm mạnh riêng của bạn để bạn thấy mình thực sự thuộc về tập thể.",
          scoringGuide: "Đề xuất hành động thiết thực, thể hiện tinh thần đồng cảm học đường."
        },
        {
          id: "4020_q5",
          number: 5,
          level: "danh_gia",
          levelLabel: "Đánh giá, liên hệ",
          points: 0.75,
          prompt: "Theo em, chi tiết hộp phấn màu đã mòn gần nửa và không có tên thương hiệu mang nét ý nghĩa gì cho nhan đề truyện?",
          wordHint: "Liên hệ giữa vật dụng giản dị không thương hiệu với giá trị thật bên trong.",
          keyClusters: [
            ["gia tri that", "khong nam o thuong hieu", "noi luc", "khong danh bong", "su tan tam"]
          ],
          referenceAnswer: "Hộp phấn mòn không tên đối sánh với hộp màu nước đắt tiền: giá trị làm nên bức tranh không nằm ở nhãn hiệu hào nhoáng mà ở bàn tay lao động, sự chuẩn bị thầm lặng và tấm lòng vì tập thể.",
          scoringGuide: "Giải thích đúng mối liên hệ giữa nhan đề và thông điệp giá trị thực chất."
        }
      ]
    },
    paragraph: {
      title: "Viết đoạn văn phân tích nhân vật (~200 chữ)",
      points: 2.0,
      targetWords: 200,
      promptType: "phan_tich_nhan_vat",
      prompt: "Viết đoạn văn (khoảng 200 chữ) phân tích nét đẹp tính cách nhân vật An trong truyện ngắn \"Hộp phấn màu không tên\".",
      topic: "Phân tích nét đẹp nhân vật An trong Hộp phấn màu không tên",
      rubricType: "paragraph",
      keywords: ["An", "khiêm tốn", "rụt rè", "hộp phấn màu", "chủ động", "tự tin chuyên môn", "bụi phấn", "lớp 10A", "trách nhiệm"],
      artKeywords: ["hành động", "cử chỉ", "đối thoại", "chuyển biến tâm lý", "chi tiết sổ phác thảo"],
      criteria: [
        "Thấy được hai lớp tính cách chân thực của An: ban đầu rụt rè, khiêm nhường nhưng bên trong giàu đam mê (luôn mang sổ phác thảo).",
        "Làm nổi bật bản lĩnh đứng ra giải quyết khủng hoảng đúng lúc, bình tĩnh đưa phương án phấn tiên trên giấy nhám.",
        "Chỉ ra nét ấm áp, không khoe khoang khi lý giải ở kết truyện."
      ],
      sampleParagraph: "Nhân vật An trong truyện ngắn \"Hộp phấn màu không tên\" gây thiện cảm sâu sắc bởi sự hòa quyện giữa vẻ khiêm nhường lặng lẽ và tinh thần trách nhiệm sẵn sàng góp sức khi tập thể gặp khó. Vốn là học sinh miền núi mới chuyển trường, cậu giữ nét rụt rè tự nhiên qua thói quen ngồi bàn cuối và \"thu nhanh quyển sổ phác thảo\" mỗi giờ ra chơi — chi tiết kín đáo hé lộ một niềm say mê hội họa âm thầm. An không tranh phần nổi bật mà bằng lòng làm việc cắt giấy nền bình dị. Thế nhưng, bước ngoặt cơn mưa làm hỏng hộp màu đắt tiền đã làm tỏa sáng bản lĩnh thật sự của cậu: An bình tĩnh mở chiếc hộp gỗ cũ đặt lên bàn hộp phấn pastel đã mòn, nói \"khẽ mà chắc\" phương án vẽ thử trên giấy nhám mà cậu từng tự luyện trước. Bàn tay \"bám đầy bụi phấn\" phối hợp nhịp nhàng cùng Thảo cho thấy tài năng thực chất không đến từ vỏ bọc đắt giá mà từ quá trình rèn giũa cần mẫn. Khép lại bằng nụ cười hiền và lời giải thích mộc mạc, An trở thành điểm sáng về lòng tự trọng, khiêm tốn và tình bạn ấm áp nơi học đường."
    },
    essay: {
      title: "Viết bài văn cảm nhận tác phẩm (~500 chữ)",
      points: 4.0,
      targetWords: 500,
      promptType: "cam_nhan_tac_pham",
      prompt: "Viết bài văn nghị luận (khoảng 500 chữ) trình bày cảm nhận của em về nội dung và nghệ thuật truyện ngắn \"Hộp phấn màu không tên\".",
      topic: "Cảm nhận truyện ngắn Hộp phấn màu không tên",
      rubricType: "essay",
      keywords: ["hộp phấn màu không tên", "An", "Thảo", "chuyển trường", "màu nước", "phấn tiên", "cộng tác", "sắc màu chung", "tự ti", "hòa nhập"],
      artKeywords: ["tình huống vừa vặn", "đối lập vật liệu", "điểm nhìn ngôi thứ ba", "chi tiết đắt giá", "nhịp truyện tự nhiên"],
      criteria: [
        "Cảm nhận sâu sắc thông điệp gần gũi lứa tuổi lớp 10: vượt qua mặc cảm xuất phát điểm và xây dựng cộng đồng học đường bao dung.",
        "Phân tích được hành trình hai nhân vật An — Thảo cùng lớn lên qua một sự cố chung (tình huống mưa tạt hỏng màu).",
        "Đánh giá nghệ thuật kể chuyện tự nhiên, nhẹ nhàng không bi kịch hóa nhưng giàu sức lay động qua những chi tiết nhỏ (sổ phác thảo, đầu ngón tay bụi phấn, dòng chữ góc tranh).",
        "Bố cục 3 phần hài hòa, ngôn từ trong sáng, giàu cảm xúc (~500 chữ)."
      ],
      sampleEssay: "Tuổi mười lăm bước vào ngưỡng cửa trung học phổ thông thường mang theo bao bỡ ngỡ, đặc biệt với những học sinh phải rời ngôi trường quen để chuyển đến một môi trường hoàn toàn mới. Truyện ngắn \"Hộp phấn màu không tên\" đã chạm khéo vào tâm trạng ấy bằng một câu chuyện nhẹ nhàng, ấm áp về sự hòa nhập và giá trị đích thực của mỗi cá nhân trong tập thể.\n\nSức hấp dẫn đầu tiên của tác phẩm nằm ở cách dựng lên bức chân dung tâm lý rất thật của nhân vật An. Là cậu học trò từ huyện miền núi xuống thành phố, An khép mình ở bàn cuối và vội giấu quyển sổ phác thảo mỗi tiếng chuông ra chơi. Tác giả không cần viết dài dòng về sự cô độc mà chỉ qua vài nét chấm phá và câu thú nhận sau cùng — \"sợ màu phấn bụi không hợp với tờ báo sang của lớp\" — đã khiến người đọc đồng cảm sâu sắc với nỗi tự ti vô hình về xuất phát điểm. Song hành bên An là Thảo, cô lớp phó tài năng quen với danh hiệu và hộp màu nước đắt tiền. Khoảng cách ban đầu giữa họ không đến từ sự ác ý mà từ thói quen mặc định gắn vai trò với danh tiếng có sẵn.\n\nTình huống cơn mưa sáng thứ Bảy làm ướt bảng pha màu đóng vai trò bản lề tự nhiên giúp hai thế giới ấy tìm thấy nhau. Trước sự lúng túng của cả nhóm khi tiệm họa cụ ở quá xa, chiếc hộp phấn pastel mòn không nhãn hiệu mà An mang ra không chỉ là giải pháp kỹ thuật khéo léo cho giấy nhám mà còn là bước can đảm vượt qua rụt rè để nhận trách nhiệm chung. Đẹp nhất trong truyện là khoảnh khắc \"hai đôi tay\" cùng hoàn thiện bức tranh mái trường: sự chuẩn xác của Thảo hòa vào chất ấm áp của phấn bụi An, xóa nhòa mọi ranh giới vùng miền hay vật liệu sang — hèn.\n\nVề nghệ thuật, tác giả lựa chọn lối kể ngôi thứ ba hạn tri điểm nhìn vừa vặn, nhịp điệu điềm tĩnh và tránh mọi kịch tính hóa khiên cưỡng. Sức gợi của truyện tỏa ra từ hệ thống chi tiết đối xứng đầy ẩn ý: hộp màu nước đắt tiền bất lực trước cơn mưa đối sánh với hộp phấn gỗ cũ bền bỉ; quyển sổ khép kín đầu truyện mở ra thành dòng chữ \"Sắc màu chung của 10A\" ở kết truyện. Ngôn ngữ thoại ngắn gọn, tự nhiên khiến thông điệp về sự tôn trọng khác biệt thấm vào lòng người mà không cần lời thuyết giáo.\n\nKhép lại trang truyện, \"Hộp phấn màu không tên\" nhắc nhở mỗi học sinh rằng bất cứ ai trong lớp học cũng mang một gam màu quý giá riêng. Chỉ khi ta đủ khiêm tốn để cởi bỏ định kiến và đủ tin tưởng trao cho nhau cơ hội, tập thể mới thực sự tạo nên bức tranh hài hòa và rạng rỡ nhất."
    }
  },
  {
    code: "4021",
    title: "Đề Tổng hợp 03 — Nghị luận: Khi tốc độ trở thành nỗi sợ của thấu hiểu",
    group: "tong_hop",
    groupLabel: "Đề tổng hợp",
    genre: "nghi_luan",
    genreLabel: "Văn bản nghị luận",
    promptType: "nghi_luan_xa_hoi",
    promptTypeLabel: "Nghị luận về một vấn đề xã hội",
    examCategory: "reference",
    examCategoryLabel: "Đề tham khảo cấu trúc tổng hợp",
    matrixNote: "Đề tham khảo cấu trúc 3 phần (Đọc hiểu 4.0đ + Đoạn văn 200 chữ 2.0đ + Bài văn NLXH ~500 chữ 4.0đ, 90 phút).",
    timeMinutes: 90,
    difficulty: "Tổng hợp",
    totalPoints: 10,
    sourceMeta: {
      title: "Khi tốc độ trở thành nỗi sợ của sự thấu hiểu",
      author: "Nhóm biên soạn Heliora",
      source: "Ngữ liệu tham khảo biên soạn bởi Heliora — Ngữ văn 10",
      copyrightNote: "Văn bản nghị luận biên soạn nội bộ phục vụ ôn luyện Ngữ văn 10."
    },
    reading: {
      title: "Đọc hiểu văn bản",
      points: 4.0,
      textTitle: "Khi tốc độ trở thành nỗi sợ của sự thấu hiểu",
      textAuthor: "Nhóm biên soạn Heliora",
      textGenre: "Văn bản nghị luận xã hội",
      textContent: [
        "Chúng ta đang sống trong thời đại tôn vinh mọi thứ tức thì: tin nhắn gửi đi mong hồi âm trong vài giây, bài học khó mong tóm tắt trong ba gạch đầu dòng, và một cuộc tranh luận gay gắt trên mạng xã hội chỉ cần xem mười lăm giây video cắt ghép đã vội chọn phe phán xét. Tốc độ giúp guồng quay công việc hiệu quả hơn, nhưng khi tốc độ xâm chiếm cả địa hạt cảm xúc và nhận thức, nó biến sự chờ đợi để thấu hiểu thành điều xa xỉ.",
        "Thấu hiểu một con người hay một vấn đề phức tạp giống như chờ một hạt mầm tách vỏ: không thể dùng tay kéo mầm non lên nhanh hơn quy luật tự nhiên của nó. Khi người ta đòi mọi câu chuyện đời tư phải được kết luận trong một dòng trạng thái ngắn ngủi, bao uẩn khúc thầm lặng phía sau lập tức bị san phẳng thành hai nhãn dán đơn giản: đúng hoặc sai, tốt hoặc xấu. Nỗi sợ bị chậm nhịp khiến nhiều người ngại hỏi lại cho rõ đầu đuôi, và chính sự vội vã ấy sinh ra hàng loạt phán xét oan ức.",
        "Biết chậm lại một nhịp để lắng nghe không phải là biểu hiện của sự yếu thế hay thiếu quyết đoán. Ngược lại, trong một thế giới ai cũng vội lên tiếng, người giữ được sự kiên nhẫn đi hết nửa câu chuyện còn lại của người khác mới thực sự sở hữu bản lĩnh điềm tĩnh và lòng nhân hậu hiếm có."
      ].join("\n\n"),
      questions: [
        {
          id: "4021_q1",
          number: 1,
          level: "nhan_biet",
          levelLabel: "Nhận biết",
          points: 0.5,
          prompt: "Chỉ ra hai biểu hiện của lối sống \"tôn vinh mọi thứ tức thì\" được tác giả liệt kê ở đoạn 1.",
          wordHint: "Trích chọn đúng 2 biểu hiện cụ thể trong đoạn mở đầu.",
          keyClusters: [
            ["tin nhan hoi am vai giay", "tom tat ba gach dau dong", "xem muoi lam giay video chon phe phan xet"]
          ],
          referenceAnswer: "Hai biểu hiện gồm: gửi tin nhắn mong hồi âm chỉ trong vài giây; mong bài học khó được tóm tắt gọn trong ba gạch đầu dòng (hoặc xem 15 giây video cắt ghép đã vội chọn phe phán xét).",
          scoringGuide: "0.5đ nêu đủ 2 biểu hiện sát văn bản."
        },
        {
          id: "4021_q2",
          number: 2,
          level: "thong_hieu",
          levelLabel: "Thông hiểu",
          points: 0.75,
          prompt: "Theo tác giả, tác hại lớn nhất của việc ép mọi câu chuyện phức tạp vào kết luận ngắn ngủi là gì?",
          wordHint: "Trả lời gắn với đoạn 2 (đơn giản hóa, nhãn dán hai chiều, phán xét oan ức).",
          keyClusters: [
            ["don gian hoa", "nhan dan dung sai", "bo qua uan khuc", "phan xet oan uc"]
          ],
          referenceAnswer: "Nó làm mất đi những uẩn khúc và chiều sâu hoàn cảnh phía sau, ép các vấn đề đa chiều thành nhãn dán nhị nguyên (đúng/sai, tốt/xấu), từ đó dễ dẫn tới phán xét oan ức và vô cảm.",
          scoringGuide: "Giải thích đúng hệ quả đánh tráo góc nhìn đa chiều và gây oan ức."
        },
        {
          id: "4021_q3",
          number: 3,
          level: "phan_tich",
          levelLabel: "Phân tích",
          points: 1.0,
          prompt: "Phân tích tác dụng của hình ảnh ví von \"giống như chờ một hạt mầm tách vỏ: không thể dùng tay kéo mầm non lên nhanh hơn quy luật tự nhiên\" ở đoạn 2.",
          wordHint: "Nêu giá trị giải thích bản chất quá trình thấu hiểu và tính thuyết phục của hình ảnh.",
          keyClusters: [
            ["so sanh", "hat mam", "quy luat tu nhien", "khong the ep voi"],
            ["sinh dong", "cu the", "thuyet phuc", "ton trong thoi gian"]
          ],
          referenceAnswer: "Cách ví von cụ thể hóa một quy luật tâm lý trừu tượng: sự thấu hiểu cần thời gian tích lũy tự nhiên, nếu nóng vội thúc ép bằng thước đo tốc độ sẽ làm tổn thương sự thật, giống như kéo gãy mầm non. Hình ảnh vừa giản dị vừa có sức thuyết phục mạnh mẽ.",
          scoringGuide: "1.0đ làm rõ được tầng nghĩa ẩn dụ/so sánh và hiệu quả biểu đạt."
        },
        {
          id: "4021_q4",
          number: 4,
          level: "van_dung",
          levelLabel: "Vận dụng",
          points: 1.0,
          prompt: "Khi bắt gặp một đoạn clip gây bức xúc trên mạng xã hội chưa rõ bối cảnh đầu cuối, người trẻ nên ứng xử ra sao theo tinh thần bài viết?",
          wordHint: "Nêu cách ứng xử cụ thể thể hiện sự tỉnh táo trước tốc độ thông tin.",
          keyClusters: [
            ["khoan phan xet", "chua chia se voi", "kiem chung nguon", "tim hieu ngu canh", "lang nghe hai chieu"]
          ],
          referenceAnswer: "Nên tạm dừng vài phút, chưa vội bình luận chỉ trích hay chia sẻ lại; kiểm tra nguồn gốc, xem xét đầy đủ bối cảnh hai chiều và chờ thông tin xác thực trước khi bày tỏ thái độ.",
          scoringGuide: "Nêu ứng xử văn minh, tỉnh táo trên không gian mạng."
        },
        {
          id: "4021_q5",
          number: 5,
          level: "danh_gia",
          levelLabel: "Đánh giá, liên hệ",
          points: 0.75,
          prompt: "Tác giả có phủ nhận hoàn toàn giá trị của tốc độ trong cuộc sống hiện đại không? Nhận xét tính khách quan trong cách lập luận của bài viết.",
          wordHint: "Chỉ rõ sự cân bằng giữa hiệu quả công việc và chiều sâu cảm xúc.",
          keyClusters: [
            ["khong phu nhan", "thua nhan hieu qua cong viec", "can bang", "khach quan", "hai chieu"]
          ],
          referenceAnswer: "Không. Tác giả thừa nhận tốc độ giúp guồng quay công việc hiệu quả hơn, chỉ phê phán khi tốc độ xâm lấn vào cảm xúc và nhận thức. Cách lập luận hai chiều cân bằng giúp bài viết khách quan, không cực đoan.",
          scoringGuide: "Chỉ rõ thái độ khách quan, không cực đoan của tác giả."
        }
      ]
    },
    paragraph: {
      title: "Viết đoạn văn nghị luận về sự lắng nghe (~200 chữ)",
      points: 2.0,
      targetWords: 200,
      promptType: "nghi_luan_xa_hoi",
      prompt: "Viết một đoạn văn nghị luận (khoảng 200 chữ) trình bày suy nghĩ của em về giá trị của sự lắng nghe thấu cảm trong gia đình hoặc tình bạn.",
      topic: "Giá trị của sự lắng nghe thấu cảm trong gia đình và tình bạn",
      rubricType: "paragraph",
      keywords: ["lắng nghe", "thấu cảm", "gia đình", "tình bạn", "vội vã", "hiểu lầm", "chỗ dựa", "tôn trọng", "kết nối"],
      artKeywords: ["giải thích", "phân tích", "phản đề", "kết nối câu chặt chẽ", "diễn đạt truyền cảm"],
      criteria: [
        "Giải thích ngắn gọn lắng nghe thấu cảm (nghe không chỉ bằng tai để đáp lời, mà để đặt mình vào tâm trạng người nói).",
        "Lý giải vai trò hàn gắn khoảng cách thế hệ trong gia đình hoặc tháo gỡ hiểu lầm tình bạn.",
        "Nêu hậu quả của thói quen nghe qua loa hoặc vừa nghe vừa phán xét."
      ],
      sampleParagraph: "Giữa bộn bề áp lực học tập và nhịp sống vội vã, lắng nghe thấu cảm chính là sợi dây dịu dàng giữ ấm sự gắn kết trong gia đình và tình bạn. Lắng nghe thấu cảm không đơn thuần là giữ im lặng trong vài phút chờ đến lượt mình nói, mà là tạm gác những định kiến sẵn có để toàn tâm đặt mình vào cảm xúc của người đối diện. Khi cha mẹ và con cái biết kiên nhẫn nghe hết nỗi lo của nhau thay vì buông lời trách móc vội vàng, khoảng cách thế hệ sẽ tự nhiên thu hẹp. Trong tình bạn tuổi học trò cũng vậy, nhiều hiểu lầm tưởng chừng không thể hàn gắn thực chất chỉ cần một buổi ngồi lại nghe bạn giãi bày trọn vẹn câu chuyện. Ngược lại, thái độ vừa nghe vừa cắt ngang hay mải nhìn màn hình điện thoại dễ đẩy người thân vào cảm giác cô đơn ngay trong chính căn nhà mình. Vì vậy, tập thói quen nhìn vào mắt người đối diện khi trò chuyện và hỏi một câu chân thành \"Cậu có ổn không?\" là cách đơn giản nhất để mỗi chúng ta trao đi sự tôn trọng và hơi ấm yêu thương."
    },
    essay: {
      title: "Viết bài văn nghị luận xã hội (~500 chữ)",
      points: 4.0,
      targetWords: 500,
      promptType: "nghi_luan_xa_hoi",
      prompt: "Từ gợi ý của văn bản đọc hiểu, hãy viết bài văn nghị luận (khoảng 500 chữ) bàn về giá trị của sự kiên nhẫn đối với người trẻ trong học tập và cuộc sống hiện đại.",
      topic: "Giá trị của sự kiên nhẫn trong học tập và cuộc sống hiện đại",
      rubricType: "essay",
      keywords: ["kiên nhẫn", "tốc độ tức thì", "học tập", "tích lũy", "thấu hiểu", "thất bại", "trì trệ", "nội lực", "bền vững"],
      artKeywords: ["bố cục 3 phần", "luận điểm sáng rõ", "dẫn chứng thuyết phục", "phản đề sắc bén", "liên kết đoạn mượt mà"],
      criteria: [
        "Giải thích bản chất sự kiên nhẫn chủ động (kiên trì đi đường dài trên cơ sở phương pháp đúng, không phải thụ động chờ đợi).",
        "Chứng minh tầm quan trọng của kiên nhẫn trong việc chiếm lĩnh tri thức sâu, xây dựng nhân cách và giữ gìn các mối quan hệ.",
        "Bàn luận phân biệt kiên nhẫn với bảo thủ lì lợm theo phương pháp sai; phê phán tâm lý 'mì ăn liền' muốn thấy kết quả ngay.",
        "Nêu bài học thực tế cho học sinh (~500 chữ)."
      ],
      sampleEssay: "Trong kỷ nguyên mà nhiều ứng dụng hứa hẹn hoàn thành mọi thứ chỉ trong vài giây, con người càng dễ nôn nóng muốn gặt hái thành công tức thì mà quên mất rằng mọi giá trị bền vững đều đòi hỏi thời gian chín muồi. Vì vậy, rèn luyện đức tính kiên nhẫn chính là chìa khóa quan trọng giúp thế hệ trẻ trưởng thành vững vàng cả trong học tập lẫn cuộc sống.\n\nKiên nhẫn trước hết là khả năng giữ được sự bình tĩnh, bền bỉ theo đuổi mục tiêu đúng đắn qua những giai đoạn khó khăn hoặc chậm thấy kết quả, thay vì bỏ cuộc nửa chừng vì nản chí. Không phải ngẫu nhiên mà cha ông từng ví việc học với hình ảnh mài sắt hay gieo hạt: tri thức thật sự không thể nhồi nhét qua vài dòng tóm tắt vội, mà phải thấm dần qua từng ngày đọc, nghĩ, làm sai rồi tự sửa.\n\nTrong học tập, sự kiên nhẫn là nền móng tạo nên chiều sâu năng lực. Một học sinh lớp Mười không thể thành thạo viết bài nghị luận chỉ sau một đêm học thuộc văn mẫu; em cần kiên trì luyện từng luận điểm, chấp nhận sửa đi sửa lại những câu văn còn lủng củng để dần tìm thấy giọng điệu riêng của mình. Mở rộng ra cuộc sống, kiên nhẫn giúp người trẻ kiểm soát cảm xúc trước biến cố, biết chờ lắng nghe hai chiều trước khi đánh giá một con người và đứng vững sau những thất bại đầu đời. Bao công trình khoa học hay tác phẩm nghệ thuật lớn đều ra đời từ hàng nghìn ngày thử nghiệm lặng lẽ không ồn ào.\n\nTuy nhiên, cần phân biệt kiên nhẫn với sự trì trệ hay cố chấp bảo thủ đi mãi một con đường sai. Kiên nhẫn thông minh luôn đi kèm khả năng tự đánh giá và điều chỉnh phương pháp khi cần thiết, chứ không phải bám víu thụ động vào thói quen kém hiệu quả. Đồng thời, chúng ta cũng cần cảnh giác trước tâm lý \"mì ăn liền\" đang phổ biến: thấy môn học khó liền bỏ qua, thấy người khác thành công nhanh chóng dễ sinh nản lòng hoặc tìm đường tắt thiếu trung thực.\n\nĐể nuôi dưỡng sự kiên nhẫn trong nhịp sống vội vàng hôm nay, mỗi bạn trẻ nên chia mục tiêu lớn thành từng bước nhỏ hằng ngày, hạn chế so sánh tiến độ của bản thân với vẻ hào nhoáng bề nổi trên mạng xã hội và rèn thói quen đi đến cùng một việc trước khi chuyển sang việc mới. Kiên nhẫn không làm ta chậm bước, trái lại giúp từng bước đi của tuổi trẻ trở nên chắc chắn và sâu sắc hơn."
    }
  },
  // ==================== NHÓM ĐỀ MÔ PHỎNG CUỐI KỲ (4022 - 4024) ====================
  {
    code: "4022",
    title: "Đề Mô phỏng Cuối kỳ 01 — Thơ: Đêm trăng trên bãi bồi sông Hồng",
    group: "cuoi_ky",
    groupLabel: "Đề mô phỏng cuối kỳ",
    genre: "tho",
    genreLabel: "Thơ",
    promptType: "danh_gia_noi_dung_nghe_thuat",
    promptTypeLabel: "Đánh giá nội dung và nghệ thuật",
    examCategory: "reference",
    examCategoryLabel: "Đề mô phỏng tham khảo cuối kỳ",
    matrixNote: "Đề mô phỏng tham khảo cuối kỳ cấu trúc 4-2-4 (Đọc hiểu 4.0đ + Đoạn văn NLXH 200 chữ 2.0đ + Bài văn NLVH ~500 chữ 4.0đ, 90 phút). Lưu ý: Không đại diện ma trận cố định duy nhất của mọi trường.",
    timeMinutes: 90,
    difficulty: "Mô phỏng cuối kỳ",
    totalPoints: 10,
    sourceMeta: {
      title: "Đêm trăng trên bãi bồi sông Hồng",
      author: "Nhóm biên soạn Heliora",
      source: "Ngữ liệu mô phỏng tham khảo biên soạn bởi Heliora — Ngữ văn 10",
      copyrightNote: "Văn bản sáng tác nội bộ phục vụ ôn luyện Ngữ văn 10."
    },
    reading: {
      title: "Đọc hiểu văn bản",
      points: 4.0,
      textTitle: "Đêm trăng trên bãi bồi sông Hồng",
      textAuthor: "Nhóm biên soạn Heliora",
      textGenre: "Thơ 8 chữ",
      textContent: [
        "Con sông lớn ru mình qua bãi ngô xanh,",
        "Trăng thượng tuần dát bạc lên triền phù sa mới,",
        "Ngọn gió bãi mang mùi hương bùn non dịu ngọt,",
        "Gọi từng đàn đom đóm thắp sáng dọc bờ lau.",
        "",
        "Chú lái đò neo thuyền bên cọc tre già,",
        "Ấm trà mộc tỏa khói dưới mái lều tranh nhỏ,",
        "Kể chuyện mùa lũ cũ nước dâng ngập bến xưa,",
        "Mà đất bồi năm sau lại mở rộng thêm bờ bãi.",
        "",
        "Dòng sông đi qua bao thác ghềnh miền ngược,",
        "Biết giữ lại hạt phù sa trao tặng cánh đồng,",
        "Lòng người cũng như sông trong đêm trăng tĩnh lặng,",
        "Sau những mùa giông bão lại hóa thành bao dung."
      ].join("\n"),
      questions: [
        {
          id: "4022_q1",
          number: 1,
          level: "nhan_biet",
          levelLabel: "Nhận biết",
          points: 0.5,
          prompt: "Xác định thể thơ và những âm thanh, mùi hương hoặc ánh sáng tạo nên không gian đêm trăng ở khổ thơ đầu.",
          wordHint: "Nêu đúng thể thơ và trích chọn hình ảnh cảm giác ở khổ 1.",
          keyClusters: [
            ["tam chu", "the tho tam chu", "tu do"],
            ["dat bac", "mui huong bun non", "dom dom thap sang", "bai ngo xanh", "ru minh"]
          ],
          referenceAnswer: "Bài thơ kết hợp nhịp tám chữ (xen tự do). Không gian đêm trăng khổ 1 được tạo bởi ánh trăng dát bạc, sắc xanh bãi ngô, hương bùn non dịu ngọt và ánh sáng đom đóm dọc bờ lau.",
          scoringGuide: "0.5đ nêu đúng thể thơ và hình ảnh giác quan khổ 1."
        },
        {
          id: "4022_q2",
          number: 2,
          level: "thong_hieu",
          levelLabel: "Thông hiểu",
          points: 0.75,
          prompt: "Hình ảnh \"mùa lũ cũ nước dâng ngập bến xưa / Mà đất bồi năm sau lại mở rộng thêm bờ bãi\" mang ý nghĩa triết lý gì?",
          wordHint: "Giải thích sự chuyển hóa từ biến cố/gian nan thành bồi đắp trưởng thành.",
          keyClusters: [
            ["thu thach", "mat mat", "boi dap", "truong thanh", "tai sinh", "tich luy"]
          ],
          referenceAnswer: "Cặp hình ảnh cho thấy quy luật bù đắp kỳ diệu của thiên nhiên và đời người: những trận lũ dữ hay biến cố tưởng chỉ gây xáo trộn cuối cùng lại để lại lớp phù sa màu mỡ, mở rộng sức sống cho tương lai.",
          scoringGuide: "Làm rõ mối quan hệ biến cố — tích lũy/trưởng thành."
        },
        {
          id: "4022_q3",
          number: 3,
          level: "phan_tich",
          levelLabel: "Phân tích",
          points: 1.0,
          prompt: "Phân tích tác dụng của phép nhân hóa trong khổ thơ đầu (\"Con sông lớn ru mình...\", \"Ngọn gió bãi... Gọi từng đàn đom đóm thắp sáng\") và phép so sánh ở khổ cuối (\"Lòng người cũng như sông\").",
          wordHint: "Phân tích giá trị tạo sinh khí cho cảnh vật ở khổ 1 và chiều sâu suy tư ở khổ 3.",
          keyClusters: [
            ["nhan hoa", "am ap", "gan gui", "co hon", "thanh binh"],
            ["so sanh", "long nguoi nhu song", "bao dung", "chieu sau triet ly"]
          ],
          referenceAnswer: "Nhân hóa ở khổ 1 khiến sông và gió như những người bạn hiền hòa đang ru ngủ và thắp đèn cho bãi bồi, tạo bầu không khí thanh bình có hồn. So sánh \"Lòng người cũng như sông\" ở khổ 3 khép lại bằng sự hòa quyện giữa thiên nhiên và tâm hồn con người: trải nghiệm giông bão giúp lòng người mở rộng, biết trao đi sự bao dung như sông trao phù sa.",
          scoringGuide: "0.5đ phân tích nhân hóa; 0.5đ phân tích so sánh chuyển sang triết lý nhân sinh."
        },
        {
          id: "4022_q4",
          number: 4,
          level: "van_dung",
          levelLabel: "Vận dụng",
          points: 1.0,
          prompt: "Từ hình ảnh con sông \"qua bao thác ghềnh miền ngược / Biết giữ lại hạt phù sa trao tặng cánh đồng\", em rút ra bài học gì về thái độ sống trước khó khăn?",
          wordHint: "Nêu bài học thực tế cho bản thân (4–5 câu).",
          keyClusters: [
            ["vuot kho", "chat loc kinh nghiem", "khong cay dang", "song bao dung", "cong hien"]
          ],
          referenceAnswer: "Khi bước qua sóng gió hay thất bại, thay vì giữ lại cay đắng hay oán trách, mỗi người nên học cách gạn lọc những bài học quý giá nhất từ biến cố để làm giàu tâm hồn mình và sống bao dung, có ích hơn với mọi người xung quanh.",
          scoringGuide: "Rút ra thông điệp nhân văn sâu sắc, gắn chặt hình ảnh dòng sông — phù sa."
        },
        {
          id: "4022_q5",
          number: 5,
          level: "danh_gia",
          levelLabel: "Đánh giá, liên hệ",
          points: 0.75,
          prompt: "Nét gần gũi giữa không gian \"ấm trà mộc tỏa khói\" của chú lái đò với truyền thống thơ ca viết về vẻ đẹp bình dị quê hương là gì?",
          wordHint: "Nêu sự trân trọng đời sống dân dã và chất trữ tình trong lao động.",
          keyClusters: [
            ["binh di", "thon que", "lao dong", "gan bo con nguoi", "chat tho doi thuong"]
          ],
          referenceAnswer: "Chi tiết gợi lên truyền thống tìm thấy vẻ đẹp thi vị từ sinh hoạt bình dân nhất: một ấm trà mộc, một mái lều tranh hay câu chuyện của người lao động chính là nơi lưu giữ ký ức lịch sử và chất thơ mộc mạc của tâm hồn Việt.",
          scoringGuide: "Nhận xét đúng cảm hứng ngợi ca vẻ đẹp bình dị truyền thống."
        }
      ]
    },
    paragraph: {
      title: "Viết đoạn văn nghị luận xã hội (~200 chữ)",
      points: 2.0,
      targetWords: 200,
      promptType: "nghi_luan_xa_hoi",
      prompt: "Từ ý thơ \"Sau những mùa giông bão lại hóa thành bao dung\", hãy viết đoạn văn nghị luận (khoảng 200 chữ) về giá trị của lòng bao dung sau những va vấp, tổn thương.",
      topic: "Giá trị của lòng bao dung sau những va vấp, tổn thương",
      rubricType: "paragraph",
      keywords: ["bao dung", "giông bão", "tổn thương", "tha thứ", "bài học", "trưởng thành", "gắn kết", "nhân hậu", "giới hạn nguyên tắc"],
      artKeywords: ["giải thích", "phân tích", "lật ngược vấn đề", "lập luận logic", "ngôn từ giàu cảm xúc"],
      criteria: [
        "Giải thích bản chất lòng bao dung là khả năng thấu hiểu, mở rộng tấm lòng sau va vấp chứ không phải dễ dãi bỏ qua nguyên tắc.",
        "Phân tích giá trị: giải thoát chính bản thân khỏi oán giận và tạo cơ hội sửa sai cho người khác.",
        "Giữ góc nhìn tỉnh táo: bao dung đi kèm bài học kinh nghiệm và ranh giới đạo đức."
      ],
      sampleParagraph: "Trải qua những va vấp hay tổn thương trong cuộc đời, con người đứng trước hai lựa chọn: hoặc khép chặt lòng mình trong cay đắng, hoặc mở rộng tâm hồn để biến thử thách thành lòng bao dung như dòng sông sau mùa lũ dữ vẫn chắt chiu phù sa. Bao dung là thái độ thấu hiểu giới hạn tự nhiên của con người, biết tha thứ và trao cơ hội sửa sai thay vì ôm giữ hận thù kéo dài. Trước hết, lòng bao dung mang lại sự bình yên cho chính người sở hữu nó: buông bỏ oán trách giúp tâm trí nhẹ nhõm để tiếp tục sáng tạo và yêu thương. Đồng thời, sự bao dung chân thành từ gia đình hay bạn bè chính là điểm tựa nhân văn nâng người từng vấp ngã đứng dậy làm lại từ đầu. Tuy nhiên, bao dung không đồng nghĩa với sự thỏa hiệp dễ dãi trước cái xấu hay nhắm mắt làm ngơ trước sai trái lặp lại; trái lại, đó là lựa chọn tỉnh táo của người đã hiểu sâu bản chất vấn đề. Khi biết gạn đục khơi trong sau giông bão để đối đãi tử tế với đời, người trẻ sẽ trưởng thành không chỉ về bản lĩnh mà cả chiều sâu nhân cách."
    },
    essay: {
      title: "Viết bài văn phân tích, đánh giá nội dung và nghệ thuật (~500 chữ)",
      points: 4.0,
      targetWords: 500,
      promptType: "danh_gia_noi_dung_nghe_thuat",
      prompt: "Viết bài văn nghị luận (khoảng 500 chữ) phân tích, đánh giá những đặc sắc về nội dung và nghệ thuật của bài thơ \"Đêm trăng trên bãi bồi sông Hồng\".",
      topic: "Phân tích và đánh giá bài thơ Đêm trăng trên bãi bồi sông Hồng",
      rubricType: "essay",
      keywords: ["sông Hồng", "bãi bồi", "trăng thượng tuần", "bùn non", "đom đóm", "chú lái đò", "mùa lũ", "phù sa", "thác ghềnh", "bao dung"],
      artKeywords: ["tứ thơ", "mạch cảm xúc", "nhân hóa", "so sánh", "hình ảnh đa giác quan", "kết cấu đối xứng cảnh — người — triết lý"],
      criteria: [
        "Xác định được tứ thơ chặt chẽ từ cảnh thiên nhiên đêm trăng -> chuyện đời thường của chú lái đò -> triết lý nhân sinh về lòng bao dung.",
        "Phân tích đặc sắc từng khổ thơ với các chi tiết giác quan tinh tế (mùi bùn non, đom đóm, khói trà mộc, đất bồi).",
        "Đánh giá nghệ thuật nhân hóa, so sánh, âm điệu nhẹ nhàng của thơ tám chữ và ngôn từ mộc mạc mà giàu sức khái quát.",
        "Bố cục 3 phần chuẩn mực, mạch lạc, dung lượng khoảng 500 chữ."
      ],
      sampleEssay: "Sông nước phù sa luôn là mạch nguồn cảm hứng dạt dào của thi ca Việt Nam, và bài thơ \"Đêm trăng trên bãi bồi sông Hồng\" góp thêm một tiếng thơ trong trẻo, giàu sức chiêm nghiệm về mối giao cảm giữa thiên nhiên với tâm hồn con người. Qua ba khổ thơ ngắn gọn, tác phẩm đi tự nhiên từ bức tranh đêm trăng bình yên đến câu chuyện ký ức của người lao động, rồi lắng kết thành triết lý sâu xa về sự bao dung.\n\nVề nội dung, khổ thơ thứ nhất mở ra không gian bãi bồi thanh bình dưới ánh \"trăng thượng tuần dát bạc\". Bằng sự kết hợp khéo léo giữa thị giác (bãi ngô xanh, đom đóm thắp sáng) và khứu giác (mùi hương bùn non dịu ngọt), cảnh vật hiện lên tràn đầy sinh khí mà dịu êm đến lạ. Sang khổ thứ hai, khung cảnh có thêm hơi ấm con người qua dáng vẻ an nhiên của chú lái đò bên \"ấm trà mộc tỏa khói\". Câu chuyện về \"mùa lũ cũ nước dâng ngập bến xưa\" bỗng mở ra một nghịch lý thiên nhiên kỳ diệu: sau tàn phá dữ dội của dòng nước, đất bồi năm sau lại mở rộng thêm bờ bãi. Từ quy luật ấy, khổ cuối chuyển mạch tài tình sang chiều sâu nhân sinh khi ví \"lòng người cũng như sông\": trải qua bao thác ghềnh và giông bão cuộc đời, phẩm chất đáng quý nhất còn đọng lại không phải nỗi cay đắng mà là hạt phù sa của lòng bao dung.\n\nĐể chuyển tải mạch tứ thơ đẹp đẽ đó, tác giả sử dụng hệ thống nghệ thuật hàm súc và hài hòa. Bố cục ba khổ được tổ chức theo trình tự kinh điển của thơ trữ tình suy tưởng: tả cảnh sinh động — tự sự chuyện đời — khái quát triết lý, khiến tư tưởng cuối bài nảy sinh tự nhiên chứ không khô cứng áp đặt. Các biện pháp tu từ phát huy hiệu quả rõ nét: phép nhân hóa ở khổ đầu (\"con sông lớn ru mình\", ngọn gió \"gọi từng đàn đom đóm\") thổi hồn dịu dàng vào thiên nhiên, còn phép so sánh tương đồng ở khổ cuối mở rộng tầm vóc hình tượng dòng sông thành biểu tượng tâm thức con người. Nhịp thơ tám chữ uyển chuyển, cách dùng động từ tinh tế (\"dát bạc\", \"tỏa khói\", \"mở rộng\", \"hóa thành\") tạo nên giọng điệu trầm lắng, thiết tha.\n\nTổng hòa vẻ đẹp bình dị của cảnh sắc sông Hồng cùng triết lý nhân văn ấm áp, \"Đêm trăng trên bãi bồi sông Hồng\" khơi dậy tình yêu quê hương và nhắc nhở mỗi người trẻ học cách đón nhận thử thách như nguồn phù sa bồi đắp tâm hồn thêm rộng mở."
    }
  },
  {
    code: "4023",
    title: "Đề Mô phỏng Cuối kỳ 02 — Truyện ngắn: Chuyến tàu muộn ga Phủ Lý",
    group: "cuoi_ky",
    groupLabel: "Đề mô phỏng cuối kỳ",
    genre: "truyen",
    genreLabel: "Truyện",
    promptType: "phan_tich_tinh_huong",
    promptTypeLabel: "Phân tích tình huống truyện",
    examCategory: "reference",
    examCategoryLabel: "Đề mô phỏng tham khảo cuối kỳ",
    matrixNote: "Đề mô phỏng tham khảo cuối kỳ cấu trúc 4-2-4 (Đọc hiểu 4.0đ + Đoạn văn NLXH 200 chữ 2.0đ + Bài văn NLVH ~500 chữ 4.0đ, 90 phút).",
    timeMinutes: 90,
    difficulty: "Mô phỏng cuối kỳ",
    totalPoints: 10,
    sourceMeta: {
      title: "Chuyến tàu muộn ga Phủ Lý",
      author: "Nhóm biên soạn Heliora",
      source: "Ngữ liệu mô phỏng tham khảo biên soạn bởi Heliora — Ngữ văn 10",
      copyrightNote: "Văn bản sáng tác nội bộ phục vụ ôn luyện Ngữ văn 10."
    },
    reading: {
      title: "Đọc hiểu văn bản",
      points: 4.0,
      textTitle: "Chuyến tàu muộn ga Phủ Lý",
      textAuthor: "Nhóm biên soạn Heliora",
      textGenre: "Truyện ngắn (lược trích)",
      textContent: [
        "Gần mười giờ đêm, sân ga Phủ Lý thưa thớt chỉ còn vài hành khách thu mình trong gió rét cuối thu đợi chuyến tàu chậm giờ từ phía Nam ra. Dũng đứng nép cạnh cột đèn vàng, lòng nóng như lửa đốt vì túi áo chỉ còn đúng tiền vé tàu về thành phố sau khi trả hết tiền thuốc cho mẹ ở trạm xá huyện, bụng đói cồn cào từ trưa.",
        "Trên băng ghế gỗ cách đó vài bước, một bác gái chừng ngoài năm mươi tuổi mặc chiếc áo len sờn cổ tay đang buộc lại dây chiếc làn nhựa đầy ắp bánh chưng gấc và mấy quả bưởi quê gửi lên cho con gái mới sinh cháu. Thấy cậu sinh viên trẻ cứ thỉnh thoảng lại nhìn đồng hồ ga với vẻ mệt lả, bác nhẹ nhàng mở chiếc làn, lấy ra một gói xôi nếp bọc lá chuối còn hơi ấm đặt sang đầu ghế bên cạnh: \"Chú ăn tạm cho đỡ xót ruột, nhà bác gói dư nhiều lắm chẳng ăn hết trên tàu đâu\".",
        "Dũng ngần ngại toan từ chối vì tự trọng, nhưng ánh mắt nhân hậu và cách nói khéo léo \"sợ để tới sáng xôi cứng bỏ phí\" khiến cậu không nỡ chối từ. Suốt chặng tàu đêm chạy qua những cánh đồng tối mịt, hơi ấm từ gói xôi lá chuối lan khắp lòng bàn tay, giúp Dũng nhận ra giữa muôn vàn bất trắc trên đường đời, luôn có những sự tử tế lặng thầm giữ cho con người không cảm thấy đơn độc."
      ].join("\n\n"),
      questions: [
        {
          id: "4023_q1",
          number: 1,
          level: "nhan_biet",
          levelLabel: "Nhận biết",
          points: 0.5,
          prompt: "Xác định bối cảnh thời gian, không gian và hoàn cảnh của nhân vật Dũng trong đoạn đầu truyện.",
          wordHint: "Nêu giờ giấc, địa điểm và lý do Dũng đói lả, hết tiền.",
          keyClusters: [
            ["muoi gio dem", "ga phu ly", "gio ret"],
            ["tra tien thuoc cho me", "chi con du tien ve", "bung doi"]
          ],
          referenceAnswer: "Khoảng gần mười giờ đêm cuối thu gió rét tại sân ga Phủ Lý. Dũng là sinh viên đang đợi tàu muộn về thành phố; vì đã dồn hết tiền mua thuốc cho mẹ ở trạm xá huyện nên cậu chỉ còn đủ tiền vé tàu và bị đói từ trưa.",
          scoringGuide: "0.5đ nêu đủ thời gian, không gian và hoàn cảnh nhân vật Dũng."
        },
        {
          id: "4023_q2",
          number: 2,
          level: "thong_hieu",
          levelLabel: "Thông hiểu",
          points: 0.75,
          prompt: "Vì sao bác gái nói \"nhà bác gói dư nhiều lắm chẳng ăn hết trên tàu đâu\" dù thực tế hành lý là quà gói ghém gửi lên cho con gái mới sinh?",
          wordHint: "Phân tích sự tinh tế trong cách trao quà để bảo vệ lòng tự trọng của người nhận.",
          keyClusters: [
            ["tinh te", "giu long tu trong", "khong lam dung ngai", "de nhan", "nhan hau"]
          ],
          referenceAnswer: "Bác gái cố ý nói giảm giá trị thừa thãi của món ăn để xóa bỏ mặc cảm mang ơn hay sự ngại ngần vì lòng tự trọng của cậu thanh niên trẻ, giúp việc đón nhận trở nên tự nhiên và nhẹ nhàng.",
          scoringGuide: "Nêu đúng nét tinh tế, khéo léo bảo vệ lòng tự trọng người nhận."
        },
        {
          id: "4023_q3",
          number: 3,
          level: "phan_tich",
          levelLabel: "Phân tích",
          points: 1.0,
          prompt: "Phân tích hiệu quả nghệ thuật của hai chi tiết: \"chiếc áo len sờn cổ tay\" của bác gái và \"hơi ấm từ gói xôi lá chuối lan khắp lòng bàn tay\" của Dũng.",
          wordHint: "Làm rõ vẻ đẹp sẻ chia từ chính người không dư dả và bước chuyển cảm xúc ấm áp.",
          keyClusters: [
            ["ao len son", "khong giau co", "binh di", "san se tu tam long"],
            ["hoi am", "goi xoi la chuoi", "chuyen hoa noi tam", "bot co don"]
          ],
          referenceAnswer: "Chi tiết \"áo len sờn cổ tay\" cho thấy bác gái cũng là người lao động giản dị chứ chẳng hề dư dả, khiến hành động nhường phần xôi trở nên cao quý hơn nhiều. Còn chi tiết \"hơi ấm từ gói xôi... lan khắp lòng bàn tay\" đi từ cảm giác vật lý trong đêm rét đến hơi ấm tinh thần, làm dịu đi cái lạnh và nỗi cô độc trên chuyến tàu khuya.",
          scoringGuide: "0.5đ phân tích chi tiết áo len sờn; 0.5đ phân tích hơi ấm gói xôi."
        },
        {
          id: "4023_q4",
          number: 4,
          level: "van_dung",
          levelLabel: "Vận dụng",
          points: 1.0,
          prompt: "Từ cách ứng xử của bác gái, em rút ra bài học gì về \"nghệ thuật cho đi\" trong cuộc sống hằng ngày?",
          wordHint: "Nêu bài học về cách giúp đỡ tôn trọng nhân phẩm người khác (4–5 câu).",
          keyClusters: [
            ["ton trong nguoi nhan", "kheo leo", "khong ban on", "khong pho truong", "chan thanh"]
          ],
          referenceAnswer: "Cho đi có giá trị không nằm ở món quà đắt tiền hay sự phô trương, mà ở cách trao gửi tế nhị, không đặt người nhận vào thế mang ơn hoặc tổn thương lòng tự trọng. Sự chân thành và tinh tế biến một giúp đỡ nhỏ thành kỷ niệm sưởi ấm cả hành trình dài.",
          scoringGuide: "Nêu bài học rõ ràng về tinh thần 'cách cho hơn của đem cho'."
        },
        {
          id: "4023_q5",
          number: 5,
          level: "danh_gia",
          levelLabel: "Đánh giá, liên hệ",
          points: 0.75,
          prompt: "Cảnh cuối đối chiếu \"những cánh đồng tối mịt\" bên ngoài và cảm nhận ấm áp bên trong toa tàu đem lại dư vị thẩm mỹ gì?",
          wordHint: "Đánh giá hiệu quả tương phản không gian quen thuộc trong truyện ngắn hiện đại.",
          keyClusters: [
            ["tuong phan", "toi mit", "am ap", "niem tin", "du am nhan van"]
          ],
          referenceAnswer: "Sự đối lập giữa đêm khuya tối mịt ngoài khung cửa tàu và niềm ấm áp trong lòng Dũng tạo nên dư vị nhân văn dịu ngọt, gieo niềm tin rằng lòng tốt bình dị luôn đủ sức thắp sáng những chặng đường tối tăm nhất.",
          scoringGuide: "Phân tích tốt hiệu quả tương phản ngoài tối — trong ấm."
        }
      ]
    },
    paragraph: {
      title: "Viết đoạn văn nghị luận xã hội (~200 chữ)",
      points: 2.0,
      targetWords: 200,
      promptType: "nghi_luan_xa_hoi",
      prompt: "Từ câu chuyện ở ga Phủ Lý, hãy viết đoạn văn nghị luận (khoảng 200 chữ) bàn về sự tử tế từ những điều nhỏ bé giữa người xa lạ trong xã hội hôm nay.",
      topic: "Sự tử tế từ những điều nhỏ bé giữa người xa lạ",
      rubricType: "paragraph",
      keywords: ["tử tế", "nhỏ bé", "người xa lạ", "sẻ chia", "niềm tin", "cộng đồng", "tinh tế", "tính chân thành", "lan tỏa"],
      artKeywords: ["giải thích", "chứng minh", "phản đề", "liên kết câu chặt chẽ", "diễn đạt sâu sắc"],
      criteria: [
        "Giải thích tử tế không cần những chiến công lớn lao mà khởi từ hành động quan tâm tự nhiên giữa người với người.",
        "Phân tích giá trị gắn kết xã hội, xua tan cảm giác cô độc và lan tỏa phản ứng dây chuyền tích cực.",
        "Phê phán nhẹ nhàng sự thờ ơ, vô cảm hoặc làm từ thiện phô trương."
      ],
      sampleParagraph: "Không cần những nghĩa cử lớn lao hay nguồn lực tài chính dồi dào, chính sự tử tế lặng lẽ từ những điều nhỏ bé giữa những người vốn xa lạ lại là mạch nhựa ấm áp giữ cho xã hội văn minh và giàu tình người. Một lời chỉ đường tận tình, một lần nhường ghế trên xe buýt hay gói xôi ấm sẻ chia trên sân ga muộn tuy giản dị nhưng có thể xoa dịu nỗi mệt mỏi của một con người đang kiệt sức. Những hành động ấy trước hết xua tan bức tường nghi kỵ trong đô thị hiện đại, nhắc chúng ta rằng giữa đám đông vội vã vẫn còn sự quan tâm chân thành. Hơn thế, sự tử tế luôn mang sức lan tỏa dây chuyền kỳ diệu: người hôm nay nhận được hơi ấm thường có xu hướng trao tiếp lòng tốt ấy cho một người xa lạ khác vào ngày mai. Ngược lại, lối sống thờ ơ khép kín hoặc giúp đỡ theo kiểu phô trương cốt lấy danh tiếng sẽ khiến niềm tin cộng đồng ngày một mong manh. Vì vậy, mỗi người trẻ hãy bắt đầu nuôi dưỡng xã hội tốt đẹp từ chính thái độ lịch sự, ánh mắt lắng nghe và sự giúp đỡ kịp thời với những người gặp quanh mình mỗi ngày."
    },
    essay: {
      title: "Viết bài văn phân tích tình huống truyện và nhân vật (~500 chữ)",
      points: 4.0,
      targetWords: 500,
      promptType: "phan_tich_tinh_huong",
      prompt: "Viết bài văn nghị luận (khoảng 500 chữ) phân tích tình huống gặp gỡ và vẻ đẹp nhân vật bác gái trong truyện ngắn \"Chuyến tàu muộn ga Phủ Lý\".",
      topic: "Phân tích tình huống truyện và nhân vật bác gái trong Chuyến tàu muộn ga Phủ Lý",
      rubricType: "essay",
      keywords: ["ga Phủ Lý", "tàu muộn", "Dũng", "bác gái", "áo len sờn", "gói xôi lá chuối", "lòng tự trọng", "tình người", "hơi ấm"],
      artKeywords: ["tình huống gặp gỡ ngẫu nhiên", "tâm lý tinh tế", "lời thoại khéo léo", "chi tiết đối lập", "nhịp kể chậm rãi"],
      criteria: [
        "Phân tích được tình huống truyện vừa tự nhiên vừa giàu sức gợi: chuyến tàu chậm đêm rét đẩy cậu sinh viên hiếu thảo vào cảnh đói lạnh và đặt cậu cạnh một người mẹ quê giàu lòng nhân hậu.",
        "Khắc họa rõ vẻ đẹp bác gái qua ngoại hình giản dị ('áo len sờn'), ánh mắt quan sát tinh ý và lời mời khéo léo bảo vệ tự trọng người nhận.",
        "Chỉ ra diễn biến tâm lý chân thực của Dũng (ngần ngại -> cảm động -> chiêm nghiệm nhân sinh).",
        "Đánh giá nghệ thuật kể chuyện tiết chế, sử dụng chi tiết ấm — lạnh giàu biểu tượng (~500 chữ)."
      ],
      sampleEssay: "Có những truyện ngắn không cần kịch tính gay cấn hay cốt truyện phức tạp vẫn neo lại rất lâu trong lòng người đọc nhờ chạm trúng một lát cắt chân thực của tình người. \"Chuyến tàu muộn ga Phủ Lý\" là một câu chuyện như thế: chỉ từ tình huống tàu chậm trong đêm gió rét, tác giả đã làm bừng sáng vẻ đẹp nhân hậu, tinh tế của người bình dân Việt Nam.\n\nTình huống truyện được xây dựng vô cùng tự nhiên và hợp lý. Gần mười giờ đêm cuối thu, tại sân ga thưa thớt vì chuyến tàu chậm giờ, hai con người xa lạ tình cờ chia sẻ cùng một khoảng chờ lạnh lẽo. Tác giả khéo léo đẩy nhân vật Dũng vào hoàn cảnh éo le mà cao đẹp: cậu vừa dồn hết tiền mua thuốc cho mẹ ốm nên chỉ còn đủ tiền vé, bụng đói cồn cào từ trưa. Chuyến tàu chậm vô tình trở thành phép thử tâm trạng — vừa tăng thêm nỗi mệt lả cô đơn của người trẻ xa nhà, vừa tạo khoảng thời gian đủ để ánh nhìn nhân hậu bên băng ghế gỗ kịp nhận ra sự khác thường ấy.\n\nĐặt vào tình huống ấy, nhân vật bác gái hiện lên với vẻ đẹp mộc mạc mà sâu sắc hiếm có. Chi tiết ngoại hình \"chiếc áo len sờn cổ tay\" và \"chiếc làn nhựa đầy ắp bánh chưng gấc, bưởi quê\" ngay lập tức cho thấy bác cũng là người phụ nữ lao động tảo tần, mang chút quà quê lên cho con gái mới sinh cháu. Chính vì không giàu sang nên tấm lòng mở chiếc làn lấy gói xôi nếp còn hơi ấm sang cho cậu sinh viên lạ mặt càng thêm đáng quý. Đặc biệt, nghệ thuật khắc họa tính cách đạt đến độ tinh tế qua lời thoại: bác không nói mình thương hại hay giúp đỡ, mà khéo léo viện cớ \"nhà bác gói dư nhiều lắm\", \"sợ để tới sáng xôi cứng bỏ phí\". Cách nói giản dị ấy thể hiện sự thấu hiểu sâu sắc lòng tự trọng của người thanh niên nghèo hiếu thảo, khiến sự cho đi không mang gánh nặng ban ơn.\n\nTừ điểm tựa tình huống và lời nói ân cần đó, nội tâm Dũng có bước chuyển hóa tự nhiên từ rụt rè ngần ngại sang cảm nhận ấm áp trọn vẹn. Hơi ấm vật lý của \"gói xôi lá chuối lan khắp lòng bàn tay\" lập tức hòa với hơi ấm tinh thần, đối lập hoàn toàn với những cánh đồng tối mịt ngoài khung cửa tàu. Về nghệ thuật, tác giả giữ giọng kể điềm đạm, câu văn giàu chi tiết cảm giác (cột đèn vàng, gió rét, hơi ấm lá chuối) giúp câu chuyện dung dị mà giàu sức khái quát.\n\nKhép lại truyện ngắn, chuyến tàu đêm lăn bánh cũng mang theo thông điệp bình dị mà thấm thía: trong cuộc đời nhiều bất trắc, lòng tử tế chân thành và tinh tế luôn là nguồn ánh sáng ấm áp nhất nâng đỡ bước chân con người."
    }
  },
  {
    code: "4024",
    title: "Đề Mô phỏng Cuối kỳ 03 — Nghị luận: Giữ tiếng nói riêng giữa đám đông đồng phục",
    group: "cuoi_ky",
    groupLabel: "Đề mô phỏng cuối kỳ",
    genre: "nghi_luan",
    genreLabel: "Văn bản nghị luận",
    promptType: "nghi_luan_xa_hoi",
    promptTypeLabel: "Nghị luận về một vấn đề xã hội",
    examCategory: "reference",
    examCategoryLabel: "Đề mô phỏng tham khảo cuối kỳ",
    matrixNote: "Đề mô phỏng tham khảo cuối kỳ cấu trúc 4-2-4 (Đọc hiểu 4.0đ + Đoạn văn NL 200 chữ 2.0đ + Bài văn NLXH ~500 chữ 4.0đ, 90 phút). Lưu ý: Ma trận thực tế khác nhau theo từng trường.",
    timeMinutes: 90,
    difficulty: "Mô phỏng cuối kỳ",
    totalPoints: 10,
    sourceMeta: {
      title: "Giữ tiếng nói riêng giữa đám đông đồng phục",
      author: "Nhóm biên soạn Heliora",
      source: "Ngữ liệu mô phỏng tham khảo biên soạn bởi Heliora — Ngữ văn 10",
      copyrightNote: "Văn bản nghị luận biên soạn nội bộ phục vụ ôn luyện Ngữ văn 10."
    },
    reading: {
      title: "Đọc hiểu văn bản",
      points: 4.0,
      textTitle: "Giữ tiếng nói riêng giữa đám đông đồng phục",
      textAuthor: "Nhóm biên soạn Heliora",
      textGenre: "Văn bản nghị luận xã hội",
      textContent: [
        "Trên mạng xã hội và ngay cả trong những lựa chọn học tập, người trẻ rất dễ bị cuốn vào một kiểu \"đồng phục vô hình\" của suy nghĩ: thấy bạn bè đổ xô chọn ngành nào thì vội đăng ký ngành ấy, thấy trào lưu ngôn ngữ nào thịnh hành thì lặp lại y hệt để không bị xem là lạc loài. Mong muốn hòa nhập là nhu cầu chính đáng của tuổi trẻ, nhưng nếu đánh đổi toàn bộ bản sắc cá nhân chỉ để yên tâm đứng trong hàng ngũ giống hệt nhau, ta đang tự tước đi lý do tồn tại độc đáo của chính mình.",
        "Giữ tiếng nói riêng không đồng nghĩa với việc cố tình ăn mặc lập dị, nói ngược lại mọi quy chuẩn chung hay tự cô lập khỏi cộng đồng. Tiếng nói riêng là hiểu rõ mình thực sự quan tâm điều gì, có điểm mạnh nào, dám suy nghĩ trung thực trên cơ sở tri thức và tôn trọng giá trị chung của tập thể. Một dàn hợp xướng chỉ vang lên hài hòa khi mỗi bè giọng giữ đúng cao độ riêng của nó thay vì tất cả chỉ hát một nốt đơn điệu.",
        "Thế giới hiện đại cần sự hợp tác, nhưng lại chỉ trả phần thưởng xứng đáng cho những đóng góp mang dấu ấn cá nhân có chiều sâu. Bởi vậy, hòa nhập mà không hòa tan chính là bản lĩnh trưởng thành đầu tiên mà mỗi học sinh cần tự rèn luyện cho mình."
      ].join("\n\n"),
      questions: [
        {
          id: "4024_q1",
          number: 1,
          level: "nhan_biet",
          levelLabel: "Nhận biết",
          points: 0.5,
          prompt: "Tác giả gọi hiện tượng nào ở người trẻ là \"đồng phục vô hình của suy nghĩ\" trong đoạn 1?",
          wordHint: "Nêu đúng các ví dụ bắt chước đám đông ở đoạn 1.",
          keyClusters: [
            ["do xo chon nganh", "trao luu ngon ngu", "lap lai", "giong het nhau", "so lac loai"]
          ],
          referenceAnswer: "Đó là hiện tượng chạy theo số đông một cách thiếu suy xét: thấy bạn bè chọn ngành gì thì chọn theo, thấy trào lưu ngôn ngữ nào thịnh hành thì lặp lại y hệt vì sợ lạc loài.",
          scoringGuide: "0.5đ nêu đúng các biểu hiện của đồng phục vô hình."
        },
        {
          id: "4024_q2",
          number: 2,
          level: "thong_hieu",
          levelLabel: "Thông hiểu",
          points: 0.75,
          prompt: "Theo đoạn 2, sự khác biệt căn bản giữa \"giữ tiếng nói riêng\" và \"lối sống lập dị, cô lập\" là gì?",
          wordHint: "Đối chiếu hai thái độ dựa trên nền tảng hiểu mình và tôn trọng cộng đồng.",
          keyClusters: [
            ["lap di", "noi nguoc", "co lap", "hinh thuc be ngoai"],
            ["hieu ban than", "trung thuc", "tri thuc", "ton trong gia tri chung"]
          ],
          referenceAnswer: "Lập dị chỉ là phô trương hình thức khác người và tự tách khỏi tập thể; còn giữ tiếng nói riêng là hiểu rõ năng lực, đam mê bản thân, suy nghĩ trung thực trên nền tảng tri thức mà vẫn hài hòa tôn trọng giá trị chung.",
          scoringGuide: "Phân biệt rõ nội chất của tiếng nói riêng và hình thức lập dị."
        },
        {
          id: "4024_q3",
          number: 3,
          level: "phan_tich",
          levelLabel: "Phân tích",
          points: 1.0,
          prompt: "Phân tích hiệu quả lập luận của phép so sánh với \"một dàn hợp xướng\" ở cuối đoạn 2.",
          wordHint: "Làm rõ mối quan hệ giữa 'bản sắc cá nhân' và 'hài hòa tập thể'.",
          keyClusters: [
            ["dan hop xuong", "be giong", "hai hoa", "mot not don dieu"],
            ["ca nhan tao nen tap the", "da dang", "thuyet phuc"]
          ],
          referenceAnswer: "Hình ảnh dàn hợp xướng chứng minh trực quan rằng cái riêng và cái chung không hề loại trừ nhau: cá tính chân chính góp phần làm tập thể phong phú, sinh động hơn, còn sự rập khuôn đơn điệu lại làm mất đi sức sống chung.",
          scoringGuide: "1.0đ giải thích chính xác ẩn dụ dàn hợp xướng và tác dụng thuyết phục."
        },
        {
          id: "4024_q4",
          number: 4,
          level: "van_dung",
          levelLabel: "Vận dụng",
          points: 1.0,
          prompt: "Em có thể làm gì trong năm học lớp 10 để vừa hòa đồng với bạn bè vừa từng bước khám phá \"tiếng nói riêng\" của bản thân?",
          wordHint: "Nêu biện pháp cụ thể về học tập, định hướng sở thích và ứng xử (4–5 câu).",
          keyClusters: [
            ["tham gia hoat dong chung", "thu nghiem so thich", "chon nganh theo nang luc", "tu suy nghi bai viet"]
          ],
          referenceAnswer: "Tích cực tham gia hoạt động tập thể với tinh thần cởi mở, đồng thời dành thời gian tự thử sức ở 1–2 lĩnh vực mình yêu thích thật sự (viết, nghiên cứu, nghệ thuật hoặc thể thao), viết bài bằng chính quan điểm của mình thay vì sao chép ý kiến số đông.",
          scoringGuide: "Đưa ra giải pháp hài hòa cả hai vế: hòa nhập và giữ cá tính tích cực."
        },
        {
          id: "4024_q5",
          number: 5,
          level: "danh_gia",
          levelLabel: "Đánh giá, liên hệ",
          points: 0.75,
          prompt: "Nhận xét tính thời sự và giá trị định hướng của bài viết đối với học sinh sắp bước vào giai đoạn chọn tổ hợp môn và hướng nghiệp.",
          wordHint: "Liên hệ quyết định hướng nghiệp thực tế của học sinh THPT.",
          keyClusters: [
            ["huong nghiep", "chon nganh", "áp luc ban be", "thuc te", "thiet thuc"]
          ],
          referenceAnswer: "Bài viết rất thiết thực vì nhiều học sinh lớp 10 thường chọn ban học hoặc nghề nghiệp theo trào lưu bạn bè rồi hụt hẫng về sau; thông điệp giúp các bạn bình tĩnh lắng nghe năng lực riêng trước khi quyết định.",
          scoringGuide: "Liên hệ sát tâm lý chọn ngành, hướng nghiệp của học sinh lớp 10."
        }
      ]
    },
    paragraph: {
      title: "Viết đoạn văn phân tích quan điểm tác giả (~200 chữ)",
      points: 2.0,
      targetWords: 200,
      promptType: "phan_tich_tac_pham",
      prompt: "Viết đoạn văn nghị luận (khoảng 200 chữ) phân tích thông điệp \"hòa nhập mà không hòa tan\" được gợi ra từ hình ảnh dàn hợp xướng trong văn bản trên.",
      topic: "Phân tích thông điệp hòa nhập mà không hòa tan từ hình ảnh dàn hợp xướng",
      rubricType: "paragraph",
      keywords: ["hòa nhập", "không hòa tan", "dàn hợp xướng", "tiếng nói riêng", "tập thể", "bản sắc", "hài hòa", "đóng góp"],
      artKeywords: ["hình ảnh ẩn dụ", "giải thích", "chứng minh", "kết nối câu mạch lạc", "diễn đạt cô đọng"],
      criteria: [
        "Giải mã đúng ý nghĩa hình ảnh dàn hợp xướng: mỗi bè giữ đúng cao độ riêng để tạo âm thanh chung giàu sức sống.",
        "Làm rõ sự cân bằng giữa tôn trọng tập thể (hòa nhập) và giữ vững chính kiến, sở trường riêng (không hòa tan).",
        "Liên hệ gọn tác dụng với môi trường học đường hoặc cộng đồng."
      ],
      sampleParagraph: "Từ hình ảnh giàu sức gợi về một \"dàn hợp xướng\" trong văn bản, tác giả đã diễn đạt thật sáng rõ thông điệp sống sâu sắc dành cho người trẻ: biết hòa nhập mà không đánh mất mình trong đám đông. Ở môi trường học đường hay cộng đồng rộng lớn, hòa nhập là thái độ cởi mở, hợp tác và tôn trọng những nguyên tắc chung để cùng kiến tạo giá trị tập thể. Tuy nhiên, nếu hiểu lầm hòa nhập thành sự sao chép nhất loạt từ cách ăn mặc, chọn ngành nghề đến lối suy nghĩ, mỗi người sẽ tự biến mình thành một nốt nhạc đơn điệu giữa bản đồng ca rập khuôn. Hình ảnh dàn hợp xướng chứng minh điều ngược lại: chính khi từng bè giọng biết giữ đúng cao độ, màu sắc riêng nhưng vẫn lắng nghe nhịp chung của nhạc trưởng, tác phẩm mới vang lên hài hòa và giàu chiều sâu. Áp dụng vào cuộc sống học sinh hôm nay, không hòa tan đòi hỏi ta đủ tỉnh táo suy nghĩ độc lập, kiên trì nuôi dưỡng thế mạnh riêng thay vì chạy theo trào lưu nhất thời. Chỉ khi vừa biết hợp tác thân thiện vừa có bản sắc chân thực, người trẻ mới thực sự tạo được dấu ấn có giá trị cho chính mình và tập thể."
    },
    essay: {
      title: "Viết bài văn nghị luận về vấn đề xã hội (~500 chữ)",
      points: 4.0,
      targetWords: 500,
      promptType: "nghi_luan_xa_hoi",
      prompt: "Viết bài văn nghị luận (khoảng 500 chữ) bàn về sự cần thiết của việc hiểu rõ bản thân để tránh tâm lý chạy theo đám đông ở học sinh trung học phổ thông.",
      topic: "Hiểu rõ bản thân để tránh tâm lý chạy theo đám đông ở học sinh THPT",
      rubricType: "essay",
      keywords: ["hiểu rõ bản thân", "chạy theo đám đông", "áp lực đồng trang lứa", "hướng nghiệp", "năng lực riêng", "giá trị sống", "hợp tác", "bản lĩnh"],
      artKeywords: ["bố cục 3 phần", "luận điểm logic", "dẫn chứng học đường", "phản đề cân bằng", "kết nối đoạn tự nhiên"],
      criteria: [
        "Giải thích ngắn gọn thế nào là hiểu rõ bản thân (biết điểm mạnh, giới hạn, đam mê thực chất) và tâm lý chạy theo đám đông.",
        "Phân tích tác hại của tâm lý số đông và lợi ích của tự nhận thức trong chọn ngành, học tập, kết bạn.",
        "Phản đề hợp lý: lắng nghe kinh nghiệm từ thầy cô, bạn bè vẫn cần thiết, miễn có chọn lọc trên nền hiểu mình.",
        "Đề xuất phương pháp tự khám phá bản thân phù hợp với học sinh lớp 10 (~500 chữ)."
      ],
      sampleEssay: "Bước vào tuổi trung học phổ thông, học sinh đứng trước nhiều ngưỡng cửa lựa chọn từ tổ hợp môn học, câu lạc bộ ngoại khóa đến định hướng nghề nghiệp tương lai. Giữa áp lực đồng trang lứa và muôn vàn trào lưu trên mạng xã hội, hiểu rõ bản thân chính là chiếc neo vững chắc nhất giúp người trẻ không rơi vào tâm lý chạy theo đám đông.\n\nHiểu rõ bản thân là quá trình nhìn nhận trung thực năng lực sở trường, điểm hạn chế, sở thích bền bỉ và những giá trị sống mình thực sự coi trọng. Trái lại, tâm lý chạy theo đám đông là thói quen sao chép lựa chọn của số nhiều vì sợ bị lẻ loi, thiếu tự tin vào đánh giá cá nhân hoặc bị thu hút bởi vẻ hào nhoáng nhất thời của một xu hướng nào đó.\n\nKhi thiếu sự thấu hiểu chính mình, học sinh dễ phải trả giá bằng thời gian và niềm hứng thú tuổi trẻ. Một bạn có thế mạnh ngôn ngữ và đồng cảm xã hội nhưng lại đăng ký theo một nhóm ngành chỉ vì cả nhóm bạn cùng chọn có thể nhanh chóng rơi vào mệt mỏi, mất phương hướng. Trên không gian mạng, việc a dua theo những phát ngôn gay gắt hoặc trào lưu tiêu dùng vượt khả năng cũng khiến người trẻ tự đánh mất bản sắc riêng. Ngược lại, khi hiểu rõ mình phù hợp điều gì, người học sẽ tập trung được nguồn lực cho mục tiêu đích thực, tự tin cống hiến nét độc đáo của mình cho cộng đồng và ít bị dao động trước những lời bình phẩm bề nổi.\n\nTuy nhiên, đề cao bản lĩnh tự hiểu mình không có nghĩa là khép tai trước góp ý của người khác hay tách mình khỏi tập thể. Nhiều khi bạn bè, thầy cô và gia đình lại nhìn ra những tiềm năng hoặc điểm mù mà tự ta chưa thấy hết. Điều cốt lõi là tiếp nhận lời khuyên ấy như dữ liệu tham khảo để kiểm chứng qua trải nghiệm thực tế của bản thân, chứ không nhường quyền quyết định cuộc đời mình cho số đông.\n\nĐể từng bước hiểu mình hơn ngay từ lớp Mười, mỗi học sinh nên chủ động trải nghiệm đa dạng hoạt động học tập một cách nghiêm túc, ghi nhận lại điều gì khiến bản thân say mê tìm tòi ngay cả khi gặp khó, và dám giữ sự trung thực trong từng trang viết hay lựa chọn nhỏ. Khi tiếng nói bên trong đủ rõ ràng, đám đông ồn ào sẽ không bao giờ có thể cuốn trôi hướng đi của bạn."
    }
  }
];

// Metadata & Helper layer: enrich 4001-4006 non-destructively + expose catalogs + normalize schema
(function () {
  var list = window.LITERATURE_EXAM_DATA || [];

  window.LITERATURE_EXAM_GROUPS = [
    { id: "all", label: "Tất cả đề (24 đề)", short: "Tất cả", desc: "Toàn bộ ngân hàng đề Ngữ văn 10 đã phân tầng" },
    { id: "co_ban", label: "Cơ bản", short: "Cơ bản", desc: "Nắm chắc nhận biết — thông hiểu và viết đoạn ngắn chuẩn mực" },
    { id: "thong_hieu", label: "Thông hiểu", short: "Thông hiểu", desc: "Kết nối hình ảnh, nhân vật, lập luận trong đoạn/bài nghị luận" },
    { id: "van_dung", label: "Vận dụng", short: "Vận dụng", desc: "Đọc hiểu đa chiều kết hợp bài văn ~500 chữ theo từng kỹ năng" },
    { id: "van_dung_cao", label: "Vận dụng cao", short: "Vận dụng cao", desc: "Văn bản giàu tầng nghĩa biểu tượng, yêu cầu đánh giá & phản biện sâu" },
    { id: "tong_hop", label: "Đề tổng hợp", short: "Tổng hợp", desc: "Cấu trúc tham khảo tích hợp Đọc hiểu + Đoạn văn + Bài văn" },
    { id: "cuoi_ky", label: "Đề mô phỏng cuối kỳ", short: "Mô phỏng cuối kỳ", desc: "Bộ đề mô phỏng tham khảo cuối kỳ (4-2-4), 90 phút" }
  ];

  window.LITERATURE_GENRES = [
    { id: "all", label: "Mọi thể loại" },
    { id: "tho", label: "Thơ" },
    { id: "truyen", label: "Truyện" },
    { id: "nghi_luan", label: "Văn bản nghị luận" }
  ];

  window.LITERATURE_PROMPT_TYPES = [
    { id: "phan_tich_tho", label: "Phân tích thơ" },
    { id: "phan_tich_nhan_vat", label: "Phân tích nhân vật" },
    { id: "phan_tich_tinh_huong", label: "Phân tích tình huống truyện" },
    { id: "phan_tich_chi_tiet", label: "Phân tích chi tiết nghệ thuật" },
    { id: "nghi_luan_xa_hoi", label: "Nghị luận về một vấn đề xã hội" },
    { id: "nghi_luan_van_hoc", label: "Nghị luận về một vấn đề văn học" },
    { id: "cam_nhan_tac_pham", label: "Cảm nhận tác phẩm" },
    { id: "danh_gia_noi_dung_nghe_thuat", label: "Đánh giá nội dung và nghệ thuật" }
  ];

  var legacyMeta = {
    "4001": {
      group: "co_ban",
      groupLabel: "Cơ bản",
      genre: "tho",
      genreLabel: "Thơ",
      secondaryGenre: "nghi_luan",
      promptType: "phan_tich_tho",
      promptTypeLabel: "Phân tích thơ & Nghị luận xã hội",
      difficulty: "Cơ bản"
    },
    "4002": {
      group: "co_ban",
      groupLabel: "Cơ bản",
      genre: "tho",
      genreLabel: "Thơ",
      secondaryGenre: "nghi_luan",
      promptType: "cam_nhan_tac_pham",
      promptTypeLabel: "Cảm nhận tác phẩm & Nghị luận xã hội",
      difficulty: "Cơ bản"
    },
    "4003": {
      group: "thong_hieu",
      groupLabel: "Thông hiểu",
      genre: "tho",
      genreLabel: "Thơ",
      secondaryGenre: "nghi_luan",
      promptType: "phan_tich_tho",
      promptTypeLabel: "Phân tích thơ & Nghị luận xã hội",
      difficulty: "Thông hiểu"
    },
    "4004": {
      group: "thong_hieu",
      groupLabel: "Thông hiểu",
      genre: "tho",
      genreLabel: "Thơ",
      secondaryGenre: "nghi_luan",
      promptType: "cam_nhan_tac_pham",
      promptTypeLabel: "Cảm nhận tác phẩm & Nghị luận xã hội",
      difficulty: "Thông hiểu"
    },
    "4005": {
      group: "tong_hop",
      groupLabel: "Đề tổng hợp",
      genre: "tho",
      genreLabel: "Thơ",
      secondaryGenre: "nghi_luan",
      promptType: "danh_gia_noi_dung_nghe_thuat",
      promptTypeLabel: "Cảm nhận thơ & Nghị luận xã hội",
      difficulty: "Tổng hợp"
    },
    "4006": {
      group: "tong_hop",
      groupLabel: "Đề tổng hợp",
      genre: "tho",
      genreLabel: "Thơ",
      secondaryGenre: "nghi_luan",
      promptType: "cam_nhan_tac_pham",
      promptTypeLabel: "Cảm nhận thơ & Nghị luận xã hội",
      difficulty: "Tổng hợp"
    }
  };

  for (var i = 0; i < list.length; i++) {
    var ex = list[i];
    if (ex && legacyMeta[ex.code]) {
      var m = legacyMeta[ex.code];
      ex.group = m.group;
      ex.groupLabel = m.groupLabel;
      ex.genre = m.genre;
      ex.genreLabel = m.genreLabel;
      ex.secondaryGenre = m.secondaryGenre;
      ex.promptType = m.promptType;
      ex.promptTypeLabel = m.promptTypeLabel;
      ex.difficulty = m.difficulty;
      ex.examCategory = "practice";
      ex.examCategoryLabel = "Đề luyện tập KTTX 4 (2 đoạn văn)";
      ex.matrixNote = "Đề luyện tập nhanh 45 phút (KTTX 4): gồm 1 đoạn cảm nhận thơ ~150 chữ (5.0đ) và 1 đoạn nghị luận xã hội ~150 chữ (5.0đ).";
      ex.timeMinutes = 45;
      ex.totalPoints = 10;
      if (ex.part1 && !ex.part1.approaches) {
        ex.part1.approaches = [
          {
            title: "Hướng 1: Phân tích lần lượt theo hình ảnh và mạch cảm xúc",
            outline: [
              "Mở đoạn: Nêu tác giả, đoạn trích và ấn tượng thẩm mỹ bao trùm.",
              "Thân đoạn: Phân tích các hình ảnh nổi bật, biện pháp tu từ và tâm trạng chủ thể trữ tình.",
              "Kết đoạn: Khái quát vẻ đẹp nội dung và đặc sắc nghệ thuật thơ."
            ]
          },
          {
            title: "Hướng 2: Tiếp cận từ chi tiết nghệ thuật đắt giá mở rộng ra tư tưởng",
            outline: [
              "Mở đoạn: Gọi tên chi tiết hoặc từ ngữ trung tâm làm chìa khóa đoạn thơ.",
              "Thân đoạn: Giải mã lớp nghĩa gợi hình — gợi cảm rồi kết nối với nghệ thuật ngôn từ, nhịp điệu.",
              "Kết đoạn: Nêu dư âm thẩm mỹ đọng lại ở người đọc."
            ]
          }
        ];
      }
      if (ex.part2 && !ex.part2.approaches) {
        ex.part2.approaches = [
          {
            title: "Hướng 1: Cấu trúc NLXH ngắn gọn (Giải thích -> Lý lẽ -> Dẫn chứng -> Giải pháp)",
            outline: [
              "Câu mở: Khẳng định trực diện tầm quan trọng của vấn đề.",
              "Triển khai: Lý giải nguyên nhân/lợi ích (hoặc giải pháp trọng tâm) + 1 dẫn chứng xác đáng.",
              "Kết đoạn: Rút ra bài học nhận thức và hành động thiết thực."
            ]
          },
          {
            title: "Hướng 2: Đối chiếu hai thái cực (Nên làm — Cần tránh)",
            outline: [
              "Câu mở: Nêu vấn đề từ thực tế đời sống học sinh.",
              "Triển khai: Phân tích mặt tích cực song song với phản đề ngắn gọn về thái độ lệch lạc.",
              "Kết đoạn: Khẳng định lựa chọn đúng đắn cho tuổi trẻ."
            ]
          }
        ];
      }
    }
  }

  /**
   * Normalize any legacy (KTTX4 part1+part2), modern (reading/paragraph/essay), or custom exam
   * into a uniform model for the Writing Workspace & Grader.
   */
  window.getLiteratureExamModel = function (exam) {
    if (!exam) return null;
    if (exam.isNormalizedModel && Array.isArray(exam.tasks)) return exam;

    var isLegacy = !!(exam.part1 && exam.part2 && !exam.reading && !exam.essay);
    var tasks = [];

    if (isLegacy) {
      tasks.push({
        key: "part1",
        kind: "paragraph",
        label: "Phần I — Viết đoạn văn cảm nhận thơ",
        shortLabel: "Đoạn 1 (Thơ)",
        points: 5.0,
        targetWords: exam.part1.wordTarget || 150,
        promptType: "cam_nhan_tac_pham",
        prompt: exam.part1.prompt,
        topic: exam.part1.topic,
        poemTitle: exam.part1.poemTitle,
        poemAuthor: exam.part1.poemAuthor,
        excerpt: exam.part1.excerpt,
        rubricType: "paragraph",
        keywords: exam.part1.keywords || [],
        artKeywords: exam.part1.artKeywords || [],
        criteria: exam.part1.criteria || [],
        approaches: exam.part1.approaches || [],
        sampleText: exam.part1.sampleParagraph || ""
      });
      tasks.push({
        key: "part2",
        kind: "paragraph",
        label: "Phần II — Viết đoạn văn nghị luận xã hội",
        shortLabel: "Đoạn 2 (NLXH)",
        points: 5.0,
        targetWords: exam.part2.wordTarget || 150,
        promptType: "nghi_luan_xa_hoi",
        prompt: exam.part2.prompt,
        topic: exam.part2.topic,
        rubricType: "paragraph",
        keywords: exam.part2.keywords || [],
        artKeywords: exam.part2.artKeywords || [],
        criteria: exam.part2.criteria || [],
        approaches: exam.part2.approaches || [],
        sampleText: exam.part2.sampleParagraph || ""
      });
    } else {
      if (exam.paragraph) {
        tasks.push({
          key: "paragraph",
          kind: "paragraph",
          label: (exam.reading ? "Phần II — " : "Phần I — ") + (exam.paragraph.title || "Viết đoạn văn"),
          shortLabel: "Đoạn văn (" + (exam.paragraph.targetWords || 200) + " chữ)",
          points: exam.paragraph.points || 2.0,
          targetWords: exam.paragraph.targetWords || 200,
          promptType: exam.paragraph.promptType || exam.promptType || "nghi_luan_xa_hoi",
          prompt: exam.paragraph.prompt,
          topic: exam.paragraph.topic || exam.title,
          rubricType: "paragraph",
          keywords: exam.paragraph.keywords || [],
          artKeywords: exam.paragraph.artKeywords || [],
          criteria: exam.paragraph.criteria || [],
          approaches: exam.paragraph.approaches || [],
          sampleText: exam.paragraph.sampleParagraph || ""
        });
      }
      if (exam.essay) {
        var essayPartPrefix = exam.reading && exam.paragraph ? "Phần III — " : (exam.reading || exam.paragraph ? "Phần II — " : "Phần I — ");
        tasks.push({
          key: "essay",
          kind: "essay",
          label: essayPartPrefix + (exam.essay.title || "Viết bài văn"),
          shortLabel: "Bài văn (" + (exam.essay.targetWords || 500) + " chữ)",
          points: exam.essay.points || 4.0,
          targetWords: exam.essay.targetWords || 500,
          promptType: exam.essay.promptType || exam.promptType || "danh_gia_noi_dung_nghe_thuat",
          prompt: exam.essay.prompt,
          topic: exam.essay.topic || exam.title,
          rubricType: "essay",
          keywords: exam.essay.keywords || [],
          artKeywords: exam.essay.artKeywords || [],
          criteria: exam.essay.criteria || [],
          approaches: exam.essay.approaches || [],
          sampleText: exam.essay.sampleEssay || ""
        });
      }
    }

    return {
      code: exam.code,
      title: exam.title,
      group: exam.group || "tong_hop",
      groupLabel: exam.groupLabel || "Tổng hợp",
      genre: exam.genre || "tho",
      genreLabel: exam.genreLabel || "Thơ",
      promptType: exam.promptType || "cam_nhan_tac_pham",
      promptTypeLabel: exam.promptTypeLabel || "Cảm nhận tác phẩm",
      examCategory: exam.examCategory || "practice",
      examCategoryLabel: exam.examCategoryLabel || "Đề luyện tập",
      matrixNote: exam.matrixNote || "",
      timeMinutes: exam.timeMinutes || 45,
      totalPoints: exam.totalPoints || 10,
      difficulty: exam.difficulty || "Thông hiểu",
      sourceMeta: exam.sourceMeta || null,
      isLegacyKttx4: isLegacy,
      reading: exam.reading || null,
      tasks: tasks,
      isNormalizedModel: true,
      isCustom: !!exam.isCustom,
      raw: exam
    };
  };
})();

