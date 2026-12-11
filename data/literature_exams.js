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
  }
];
