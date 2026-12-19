// data/literature_vocab.js
// Kho Từ Vựng Ngữ Văn 10 — 9 nhóm ngữ nghĩa, sắc thái, kết hợp từ, ngữ cảnh tránh dùng và bài tập thực hành
(function (root) {
  'use strict';

  const CATEGORIES = [
    { id: 'phan_tich_tho', label: 'Phân tích thơ', desc: 'Từ ngữ gọi tên thanh âm, nhịp điệu, hình ảnh, cấu tứ và sức gợi của thi ca' },
    { id: 'phan_tich_truyen', label: 'Phân tích truyện', desc: 'Từ ngữ phân tích tình huống, tâm lí nhân vật, chi tiết và điểm nhìn trần thuật' },
    { id: 'nghi_luan_xa_hoi', label: 'Nghị luận xã hội', desc: 'Từ ngữ bàn luận vấn đề đời sống, trách nhiệm, giá trị và phản biện' },
    { id: 'nghi_luan_van_hoc', label: 'Nghị luận văn học', desc: 'Từ ngữ khái quát giá trị nhân đạo, hiện thực, phong cách và tiếp nhận' },
    { id: 'mieu_ta_cam_xuc', label: 'Miêu tả cảm xúc', desc: 'Từ ngữ chỉ cung bậc nội tâm tinh tế, tránh sáo rỗng' },
    { id: 'danh_gia_nghe_thuat', label: 'Đánh giá nghệ thuật', desc: 'Từ ngữ nhận xét bút pháp, kĩ thuật biểu đạt và hiệu quả thẩm mĩ' },
    { id: 'dien_dat_lap_luan', label: 'Diễn đạt lập luận', desc: 'Từ ngữ tổ chức lí lẽ, nhân – quả, chứng minh và bác bỏ' },
    { id: 'tu_noi_chuyen_y', label: 'Từ nối & Chuyển ý', desc: 'Phương tiện liên kết mạch lạc giữa các câu và các đoạn' },
    { id: 'sac_thai_bieu_cam', label: 'Giàu sắc thái biểu cảm', desc: 'Từ ngữ có độ ngân, giàu hình ảnh nhưng tiết chế và đúng mực' }
  ];

  const ENTRIES = [
    // 1. PHÂN TÍCH THƠ
    {
      id: 'v_tho_1', term: 'tứ thơ', group: 'phan_tich_tho',
      themes: ['nghệ thuật ngôn từ', 'cảm xúc'],
      meaning: 'Ý tưởng nghệ thuật trung tâm xuyên suốt, tổ chức và kết nối toàn bộ hình ảnh, cảm xúc trong bài thơ.',
      nuance: 'Học thuật, chính xác, đi thẳng vào cấu trúc bài thơ',
      context: 'Dùng khi chỉ ra sợi chỉ đỏ gắn kết các khổ thơ hoặc bước chuyển bất ngờ ở cuối bài.',
      example: 'Sự chuyển dịch từ cảnh sang tình đã khép lại tứ thơ về vẻ đẹp mong manh của tuổi trẻ.',
      avoidWhen: 'Không dùng khi chỉ nói về một biện pháp tu từ đơn lẻ ở một chữ (như từ láy hay dấu phẩy).',
      synonyms: ['mạch cảm xúc', 'cấu tứ', 'trục cảm hứng'],
      collocations: ['tổ chức tứ thơ', 'tứ thơ vận động', 'khơi mở tứ thơ', 'tứ thơ độc đáo']
    },
    {
      id: 'v_tho_2', term: 'nhãn tự', group: 'phan_tich_tho',
      themes: ['nghệ thuật ngôn từ'],
      meaning: 'Từ ngữ đắt giá nhất, đóng vai trò điểm sáng làm bật lên thần thái của cả câu hoặc khổ thơ.',
      nuance: 'Tinh tế, chuyên sâu về thi pháp',
      context: 'Dùng khi tách một động từ, tính từ hoặc từ láy trung tâm để giải mã sức gợi.',
      example: 'Động từ "phả" trở thành nhãn tự gợi hương ổi chín nồng nàn hòa vào làn gió se đầu thu.',
      avoidWhen: 'Tránh gọi mọi từ bình thường là "nhãn tự"; chỉ dùng với từ thật sự gánh nghĩa và tạo bước ngoặt.',
      synonyms: ['từ khóa nghệ thuật', 'chữ đắt', 'điểm sáng ngôn từ'],
      collocations: ['trở thành nhãn tự', 'đọng lại ở nhãn tự', 'giải mã nhãn tự']
    },
    {
      id: 'v_tho_3', term: 'nhịp thơ chùng xuống', group: 'phan_tich_tho',
      themes: ['thời gian', 'cảm xúc'],
      meaning: 'Cách ngắt nhịp chậm, nhiều thanh bằng hoặc dấu ngắt tạo cảm giác lắng lại, suy tư.',
      nuance: 'Trầm lắng, giàu cảm thụ âm điệu',
      context: 'Dùng khi thơ chuyển từ không khí rộn rã sang chiêm nghiệm, tiếc nuối.',
      example: 'Đến hai câu kết, nhịp thơ chùng xuống như một thoáng ngậm ngùi trước bước đi của năm tháng.',
      avoidWhen: 'Không dùng cho câu thơ hành khúc nhanh, dồn dập hay giọng đanh thép.',
      synonyms: ['giọng thơ lắng lại', 'âm điệu trầm xuống', 'tiết tấu chậm rãi'],
      collocations: ['nhịp thơ chùng xuống', 'tạo khoảng lặng', 'chuyển giọng trầm tư']
    },
    {
      id: 'v_tho_4', term: 'thi liệu', group: 'phan_tich_tho',
      themes: ['nghệ thuật ngôn từ', 'thiên nhiên'],
      meaning: 'Chất liệu đời sống hoặc văn hóa được nhà thơ chọn lọc, nâng lên thành hình ảnh nghệ thuật.',
      nuance: 'Chính xác, phù hợp cả thơ cổ điển và hiện đại',
      context: 'Dùng khi nhận xét nguồn gốc hình ảnh (thôn quê, sông nước, ước lệ cổ điển...).',
      example: 'Nhà thơ chọn những thi liệu bình dị của làng quê để gợi bước chuyển mùa tinh tế.',
      avoidWhen: 'Không đồng nhất với "vật liệu"; tránh dùng trong văn nghị luận xã hội.',
      synonyms: ['chất liệu thơ', 'hình ảnh quen thuộc', 'hệ thống biểu tượng'],
      collocations: ['chọn lọc thi liệu', 'làm mới thi liệu', 'thi liệu dân dã']
    },
    {
      id: 'v_tho_5', term: 'chủ thể trữ tình', group: 'phan_tich_tho',
      themes: ['cảm xúc', 'nghệ thuật ngôn từ'],
      meaning: 'Người bộc lộ trực tiếp cảm xúc, suy tư trong bài thơ (có thể trùng hoặc không trùng hoàn toàn với tác giả ngoài đời).',
      nuance: 'Chuẩn mực theo ngữ văn học đường mới',
      context: 'Dùng khi phân tích tâm trạng, điểm nhìn và tiếng lòng trong thơ trữ tình.',
      example: 'Chủ thể trữ tình không chỉ ngắm cảnh mà còn lắng nghe từng rung động khẽ khàng của không gian.',
      avoidWhen: 'Không dùng cho nhân vật trong truyện kể ngôi thứ ba thuần túy.',
      synonyms: ['cái tôi trữ tình', 'nhân vật trữ tình', 'người phát ngôn cảm xúc'],
      collocations: ['tâm thế của chủ thể trữ tình', 'nỗi niềm của chủ thể trữ tình']
    },
    {
      id: 'v_tho_6', term: 'dư âm', group: 'phan_tich_tho',
      themes: ['cảm xúc', 'nghệ thuật ngôn từ'],
      meaning: 'Ấn tượng cảm xúc hoặc suy ngẫm còn vang vọng mãi sau khi câu thơ khép lại.',
      nuance: 'Lắng đọng, mềm mại',
      context: 'Phù hợp cho phần phân tích câu kết hoặc đoạn kết bài cảm nhận thơ.',
      example: 'Dấu chấm lửng cuối khổ thơ để lại dư âm bâng khuâng về những điều sắp trôi qua.',
      avoidWhen: 'Không dùng khi diễn tả cảm giác căng thẳng, dữ dội tức thì.',
      synonyms: ['dư vị', 'tiếng vọng', 'ấn tượng lắng sâu'],
      collocations: ['để lại dư âm', 'dư âm sâu lắng', 'ngân vang dư âm']
    },
    {
      id: 'v_tho_7', term: 'sức gợi', group: 'phan_tich_tho',
      themes: ['nghệ thuật ngôn từ'],
      meaning: 'Khả năng từ ngữ hoặc hình ảnh mở ra nhiều liên tưởng ngoài nghĩa đen câu chữ.',
      nuance: 'Gọn, sáng, giàu tính phân tích',
      context: 'Dùng thay cho cách nói chung chung "rất hay", "rất đẹp".',
      example: 'Từ láy đặt ở cuối câu có sức gợi lớn, mở ra cả khoảng không gian mênh mông vắng lặng.',
      avoidWhen: 'Nếu dùng "sức gợi", ngay sau đó phải chỉ rõ gợi ra hình ảnh, âm thanh hay cảm xúc gì.',
      synonyms: ['khả năng liên tưởng', 'hàm nghĩa biểu cảm', 'độ mở của hình ảnh'],
      collocations: ['giàu sức gợi', 'tăng sức gợi hình, gợi cảm', 'sức gợi đa tầng']
    },
    {
      id: 'v_tho_8', term: 'tả cảnh ngụ tình', group: 'phan_tich_tho',
      themes: ['thiên nhiên', 'cảm xúc'],
      meaning: 'Bút pháp mượn việc miêu tả cảnh vật bên ngoài để gửi gắm tâm trạng, nỗi niềm bên trong.',
      nuance: 'Cổ điển, chuẩn xác cho thơ trung đại và thơ trữ tình',
      context: 'Dùng khi cảnh thiên nhiên mang màu sắc tâm trạng con người.',
      example: 'Bằng bút pháp tả cảnh ngụ tình, tám câu thơ vừa vẽ chiều thu hiu hắt vừa hé mở nỗi cô đơn.',
      avoidWhen: 'Không gán cho bài thơ thuần túy tự sự khách quan không bộc lộ nội tâm.',
      synonyms: ['ngoại cảnh thấm đượm tâm cảnh', 'mượn cảnh nói tình'],
      collocations: ['bút pháp tả cảnh ngụ tình', 'cảnh và tình hòa quyện']
    },
    {
      id: 'v_tho_9', term: 'câu hỏi tu từ', group: 'phan_tich_tho',
      themes: ['nghệ thuật ngôn từ'],
      meaning: 'Câu hỏi đặt ra không nhằm tìm câu trả lời mà để nhấn mạnh cảm xúc, khẳng định hoặc day dứt.',
      nuance: 'Chính xác về thuật ngữ tu từ',
      context: 'Dùng khi gặp câu thơ mang dấu hỏi dùng để bộc lộ tâm trạng.',
      example: 'Câu hỏi tu từ vang lên như một lời tự khẳng định ân tình sâu nặng với mảnh đất quê hương.',
      avoidWhen: 'Không gọi nhầm câu hỏi giao tiếp thông thường lấy thông tin là câu hỏi tu từ.',
      synonyms: ['câu nghi vấn biểu cảm'],
      collocations: ['sử dụng câu hỏi tu từ', 'câu hỏi tu từ xoáy sâu vào']
    },
    {
      id: 'v_tho_10', term: 'ngắt nhịp bất thường', group: 'phan_tich_tho',
      themes: ['nghệ thuật ngôn từ'],
      meaning: 'Cách chia nhịp phá vỡ khuôn nhịp quen thuộc để tạo điểm nhấn về cảm xúc hoặc ý nghĩa.',
      nuance: 'Sắc nét, chứng tỏ người viết có quan sát hình thức thơ',
      context: 'Dùng khi gặp dấu chấm giữa dòng, câu ngắn bất ngờ hoặc vắt dòng.',
      example: 'Cách ngắt nhịp bất thường giữa dòng tách cụm ba chữ đứng riêng, làm bước chuyển mùa thêm rõ nét.',
      avoidWhen: 'Chỉ dùng khi thật sự có biến đổi nhịp rõ ràng trong văn bản.',
      synonyms: ['biến tấu nhịp điệu', 'phá vỡ nhịp cân đối'],
      collocations: ['ngắt nhịp bất thường', 'tạo điểm nhấn tiết tấu']
    },
    {
      id: 'v_tho_11', term: 'hình tượng thơ', group: 'phan_tich_tho',
      themes: ['nghệ thuật ngôn từ', 'thân phận con người'],
      meaning: 'Hình ảnh trung tâm được kiến tạo bằng ngôn từ, kết tinh nhiều tầng ý nghĩa và cảm xúc.',
      nuance: 'Trang trọng, khái quát cao',
      context: 'Dùng khi hình ảnh vượt lên vật thật để mang tính biểu trưng (con thuyền, ngọn sóng, cành củi...).',
      example: 'Cành củi khô trôi dạt trở thành hình tượng thơ cô đúc cho thân phận bé nhỏ giữa dòng đời.',
      avoidWhen: 'Không lạm dụng cho những chi tiết thoáng qua không mang sức khái quát.',
      synonyms: ['biểu tượng trung tâm', 'hình ảnh mang tính khái quát'],
      collocations: ['kiến tạo hình tượng thơ', 'hình tượng đa nghĩa']
    },

    // 2. PHÂN TÍCH TRUYỆN
    {
      id: 'v_truyen_1', term: 'tình huống truyện', group: 'phan_tich_truyen',
      themes: ['thân phận con người', 'nghệ thuật ngôn từ'],
      meaning: 'Sự kiện hoặc hoàn cảnh đặc biệt mà tác giả đặt nhân vật vào đó để bộc lộ rõ bản chất, tâm lí và tư tưởng tác phẩm.',
      nuance: 'Thuật ngữ cốt lõi khi phân tích tác phẩm tự sự',
      context: 'Dùng ở mở hoặc thân đoạn khi giải thích vì sao nhân vật hành động như vậy.',
      example: 'Chính tình huống truyện éo le ấy đã buộc nhân vật phải đối diện với lựa chọn giữa danh dự và sinh tồn.',
      avoidWhen: 'Không nhầm tình huống truyện với toàn bộ cốt truyện dài dòng.',
      synonyms: ['hoàn cảnh thử thách', 'bước ngoặt tự sự'],
      collocations: ['xây dựng tình huống truyện', 'đẩy nhân vật vào tình huống', 'tình huống giàu kịch tính']
    },
    {
      id: 'v_truyen_2', term: 'diễn biến tâm lí', group: 'phan_tich_truyen',
      themes: ['cảm xúc', 'thân phận con người'],
      meaning: 'Quá trình thay đổi, giằng xé hoặc thức tỉnh trong suy nghĩ và tình cảm của nhân vật theo thời gian.',
      nuance: 'Khoa học, sát thực với nghệ thuật miêu tả nội tâm',
      context: 'Dùng khi phân tích sự chuyển biến từ ngạc nhiên → xúc động → thay đổi thái độ.',
      example: 'Nhà văn theo sát diễn biến tâm lí nhân vật từ ngỡ ngàng ban đầu đến nỗi day dứt muộn màng.',
      avoidWhen: 'Không dùng nếu truyện dân gian chỉ kể hành động bên ngoài mà không miêu tả nội tâm.',
      synonyms: ['mạch vận động nội tâm', 'chuyển biến tâm trạng', 'đời sống tinh thần'],
      collocations: ['khắc họa diễn biến tâm lí', 'diễn biến tâm lí tinh tế', 'bước ngoặt tâm lí']
    },
    {
      id: 'v_truyen_3', term: 'chi tiết nghệ thuật', group: 'phan_tich_truyen',
      themes: ['nghệ thuật ngôn từ', 'thân phận con người'],
      meaning: 'Một cử chỉ, đồ vật, lời nói hoặc khoảnh khắc nhỏ nhưng chứa đựng sức nặng tư tưởng và thẩm mĩ lớn.',
      nuance: 'Chính xác, tránh thói quen kể lể cốt truyện',
      context: 'Dùng khi soi vào một chi tiết đắt (giọt nước mắt, chiếc áo cũ, bát cháo, ngọn đèn...).',
      example: 'Chi tiết nghệ thuật nhỏ bé ấy không chỉ kết nối hai số phận mà còn đánh thức phần người lương thiện.',
      avoidWhen: 'Đừng liệt kê mọi hành động nhỏ nhặt; chỉ gọi là chi tiết nghệ thuật khi bạn phân tích được ý nghĩa của nó.',
      synonyms: ['điểm sáng tự sự', 'chi tiết đắt giá'],
      collocations: ['chọn lọc chi tiết nghệ thuật', 'tỏa sáng qua chi tiết', 'chi tiết mang hàm nghĩa']
    },
    {
      id: 'v_truyen_4', term: 'điểm nhìn trần thuật', group: 'phan_tich_truyen',
      themes: ['nghệ thuật ngôn từ'],
      meaning: 'Vị trí và góc quan sát mà người kể chuyện sử dụng để nhìn nhận, miêu tả sự việc và nhân vật.',
      nuance: 'Hiện đại, bám sát chương trình Ngữ văn 10 mới',
      context: 'Dùng khi nhận xét người kể chuyện đứng bên ngoài toàn tri hay nương theo cảm nhận của nhân vật.',
      example: 'Nhờ dịch chuyển điểm nhìn trần thuật vào bên trong nhân vật, nỗi cô độc hiện lên chân thực hơn.',
      avoidWhen: 'Tránh nêu khái niệm rồi bỏ lửng; cần chỉ rõ dịch chuyển điểm nhìn giúp người đọc thấy điều gì.',
      synonyms: ['góc nhìn kể chuyện', 'điểm nhìn bên trong / bên ngoài'],
      collocations: ['dịch chuyển điểm nhìn', 'điểm nhìn trần thuật linh hoạt', 'từ điểm nhìn của']
    },
    {
      id: 'v_truyen_5', term: 'độc thoại nội tâm', group: 'phan_tich_truyen',
      themes: ['cảm xúc', 'thân phận con người'],
      meaning: 'Lời nhân vật tự nói thầm với chính mình trong suy nghĩ, không phát ra thành tiếng.',
      nuance: 'Rõ ràng, chuyên sâu về phân tích nhân vật',
      context: 'Dùng khi nhân vật tự vấn, dằn vặt, suy tư về hoàn cảnh hoặc lương tâm.',
      example: 'Những dòng độc thoại nội tâm dồn dập cho thấy cuộc đấu tranh âm thầm giữa tự trọng và tuyệt vọng.',
      avoidWhen: 'Không nhầm với đối thoại giữa hai nhân vật hoặc lời bình của người kể chuyện.',
      synonyms: ['tiếng nói bên trong', 'lời tự vấn nội tâm'],
      collocations: ['đan xen độc thoại nội tâm', 'giằng xé trong độc thoại nội tâm']
    },
    {
      id: 'v_truyen_6', term: 'giọng điệu trần thuật', group: 'phan_tich_truyen',
      themes: ['nghệ thuật ngôn từ', 'cảm xúc'],
      meaning: 'Thái độ tình cảm và cách kể đặc trưng của tác giả toát ra qua ngôn ngữ truyện (trầm buồn, mỉa mai, cảm thông...).',
      nuance: 'Nhạy bén, nâng chiều sâu bài viết',
      context: 'Dùng khi nhận xét không khí chung của trang văn xuôi.',
      example: 'Ẩn sau giọng điệu trần thuật tưởng như lạnh lùng là tấm lòng xót thương sâu thẳm của nhà văn.',
      avoidWhen: 'Cần gọi tên cụ thể giọng gì (châm biếm, thủ thỉ, xót xa), không viết trống không "giọng điệu hay".',
      synonyms: ['âm hưởng kể chuyện', 'giọng văn'],
      collocations: ['giọng điệu trần thuật đa thanh', 'giọng văn trầm lắng', 'ẩn sau giọng điệu']
    },
    {
      id: 'v_truyen_7', term: 'tính cách nhân vật', group: 'phan_tich_truyen',
      themes: ['thân phận con người'],
      meaning: 'Hệ thống phẩm chất, thói quen, cách ứng xử nhất quán làm nên diện mạo riêng của nhân vật.',
      nuance: 'Rõ nét, dùng để tổng hợp từ hành động và lời nói',
      context: 'Dùng khi kết nối nhiều chi tiết thành chân dung phẩm chất nhân vật.',
      example: 'Qua cách đối đáp điềm tĩnh, tính cách nhân vật hiện lên vừa khẳng khái vừa giàu lòng vị tha.',
      avoidWhen: 'Không dán nhãn tính cách trước khi dẫn hành động, lời nói chứng minh.',
      synonyms: ['phẩm chất nhân vật', 'cốt cách', 'bản tính'],
      collocations: ['tô đậm tính cách nhân vật', 'bộc lộ nét tính cách', 'nhất quán trong tính cách']
    },
    {
      id: 'v_truyen_8', term: 'xung đột kịch tính', group: 'phan_tich_truyen',
      themes: ['thân phận con người', 'tư duy phản biện'],
      meaning: 'Sự va chạm gay gắt giữa các lực lượng, quan niệm hoặc giữa khát vọng cá nhân với hoàn cảnh.',
      nuance: 'Mạnh mẽ, rõ mạch',
      context: 'Dùng với truyện sử thi, truyện lịch sử, bi kịch hoặc truyện có cao trào.',
      example: 'Xung đột kịch tính được đẩy lên cao độ khi lợi ích cộng đồng va chạm trực diện với tình cảm riêng.',
      avoidWhen: 'Không gượng ép dùng cho truyện trữ tình nhẹ nhàng không có đối kháng gay gắt (như truyện ngắn tâm trạng êm đềm).',
      synonyms: ['cao trào đối kháng', 'mâu thuẫn trung tâm'],
      collocations: ['đẩy xung đột lên cao trào', 'nút thắt xung đột', 'giải quyết xung đột']
    },
    {
      id: 'v_truyen_9', term: 'bi kịch tinh thần', group: 'phan_tich_truyen',
      themes: ['thân phận con người', 'cảm xúc'],
      meaning: 'Nỗi đau đớn kéo dài khi nhân vật bị tước đoạt nhân phẩm, niềm tin hoặc ý nghĩa sống.',
      nuance: 'Sâu sắc, nhân bản',
      context: 'Phù hợp với văn học hiện thực phê phán hoặc nhân vật mang khát vọng bị dập vùi.',
      example: 'Bi kịch tinh thần của nhân vật không nằm ở cái đói thể xác mà ở nỗi sợ đánh mất lương tri.',
      avoidWhen: 'Tránh lạm dụng cho những rắc rối nhỏ nhặt đời thường.',
      synonyms: ['nỗi đau nhân phẩm', 'khủng hoảng hiện sinh'],
      collocations: ['rơi vào bi kịch tinh thần', 'soi chiếu bi kịch', 'vượt thoát bi kịch']
    },
    {
      id: 'v_truyen_10', term: 'chi tiết kì ảo', group: 'phan_tich_truyen',
      themes: ['nghệ thuật ngôn từ', 'thiên nhiên'],
      meaning: 'Yếu tố phi hiện thực, siêu nhiên được đưa vào truyện nhằm tôn vinh nhân vật hoặc gửi gắm khát vọng dân gian.',
      nuance: 'Chính xác cho thần thoại, truyền thuyết, truyện trung đại',
      context: 'Dùng khi phân tích thần thoại, sử thi, truyền thuyết lớp 10.',
      example: 'Chi tiết kì ảo cuối truyện không nhằm đánh lừa lí trí mà để hóa giải nỗi oan khuất trong tâm thức dân gian.',
      avoidWhen: 'Không đánh đồng chi tiết kì ảo với sự phi lí thiếu logic trong truyện hiện thực.',
      synonyms: ['yếu tố hoang đường', 'màu sắc huyền thoại'],
      collocations: ['đan cài chi tiết kì ảo', 'hàm nghĩa của chi tiết kì ảo']
    },

    // 3. NGHỊ LUẬN XÃ HỘI
    {
      id: 'v_nlxh_1', term: 'nội lực', group: 'nghi_luan_xa_hoi',
      themes: ['tự học', 'đạo đức & lối sống', 'khát vọng'],
      meaning: 'Sức mạnh tinh thần, ý chí và năng lực tích lũy từ bên trong mỗi con người.',
      nuance: 'Chắc chắn, hiện đại, không khẩu hiệu',
      context: 'Dùng khi bàn về tự học, bản lĩnh vượt áp lực, giữ lập trường.',
      example: 'Tri thức tự tìm tòi giúp người trẻ tích lũy nội lực vững vàng thay vì chạy theo thành tích bề nổi.',
      avoidWhen: 'Tránh dùng chung chung nếu chưa giải thích nội lực gồm những năng lực gì.',
      synonyms: ['sức mạnh tự thân', 'nền tảng bên trong', 'bản lĩnh cá nhân'],
      collocations: ['bồi đắp nội lực', 'tích lũy nội lực', 'dựa vào nội lực']
    },
    {
      id: 'v_nlxh_2', term: 'bản lĩnh đối diện', group: 'nghi_luan_xa_hoi',
      themes: ['trách nhiệm', 'tư duy phản biện'],
      meaning: 'Thái độ tỉnh táo, không né tránh khó khăn, sai lầm hay áp lực từ bên ngoài.',
      nuance: 'Chín chắn, thuyết phục',
      context: 'Dùng khi bàn về thất bại, trì hoãn, áp lực đồng trang lứa.',
      example: 'Vượt qua nỗi sợ sai đòi hỏi bản lĩnh đối diện với khuyết điểm của chính mình.',
      avoidWhen: 'Không dùng như khẩu hiệu suông; nên gắn với hành động cụ thể.',
      synonyms: ['sự dũng cảm tinh thần', 'tâm thế vững vàng'],
      collocations: ['rèn bản lĩnh đối diện', 'thể hiện bản lĩnh']
    },
    {
      id: 'v_nlxh_3', term: 'giá trị cốt lõi', group: 'nghi_luan_xa_hoi',
      themes: ['đạo đức & lối sống', 'trách nhiệm'],
      meaning: 'Những phẩm chất, nguyên tắc bền vững làm nên nhân cách và phương hướng sống của một người.',
      nuance: 'Mạch lạc, chuẩn văn nghị luận hiện đại',
      context: 'Dùng khi đối lập giữa giá trị bền vững bên trong và hào nhoáng nhất thời bên ngoài.',
      example: 'Sống ảo khiến nhiều người đánh đổi giá trị cốt lõi lấy những lời khen ngợi thoáng qua.',
      avoidWhen: 'Không lặp lại cụm này quá hai lần trong một đoạn ngắn.',
      synonyms: ['nền tảng nhân cách', 'phẩm chất bền vững'],
      collocations: ['gìn giữ giá trị cốt lõi', 'xác lập giá trị cốt lõi']
    },
    {
      id: 'v_nlxh_4', term: 'hệ lụy lâu dài', group: 'nghi_luan_xa_hoi',
      themes: ['trách nhiệm', 'tư duy phản biện'],
      meaning: 'Chuỗi hậu quả kéo dài và khó khắc phục phát sinh từ một thói quen hoặc lựa chọn sai lầm.',
      nuance: 'Nghiêm túc, giàu sức cảnh tỉnh hơn chữ "tác hại" lặp đi lặp lại',
      context: 'Dùng ở đoạn bàn về tác hại của trì hoãn, sống ảo, vô cảm.',
      example: 'Thói quen trì hoãn không chỉ làm hỏng một bài kiểm tra mà còn kéo theo hệ lụy lâu dài lên uy tín cá nhân.',
      avoidWhen: 'Không dùng cho hậu quả tức thời nhẹ nhàng.',
      synonyms: ['di chứng tinh thần', 'hậu quả dây chuyền', 'tác động tiêu cực bền bỉ'],
      collocations: ['kéo theo hệ lụy', 'để lại hệ lụy lâu dài', 'nhận diện hệ lụy']
    },
    {
      id: 'v_nlxh_5', term: 'tư duy phản biện', group: 'nghi_luan_xa_hoi',
      themes: ['tự học', 'tư duy phản biện'],
      meaning: 'Khả năng phân tích, đặt câu hỏi, kiểm chứng bằng chứng trước khi tin hay làm theo số đông.',
      nuance: 'Học thuật, sát bối cảnh công dân số',
      context: 'Dùng khi bàn về tự học, đọc hiểu thông tin mạng, áp lực đám đông.',
      example: 'Thiếu tư duy phản biện khiến người đọc dễ bị dẫn dắt bởi những tin tức cắt ghép giật gân.',
      avoidWhen: 'Không nhầm tư duy phản biện với thái độ bảo thủ hay cãi bướng phủ nhận mọi thứ.',
      synonyms: ['năng lực đánh giá độc lập', 'tinh thần chất vấn'],
      collocations: ['rèn luyện tư duy phản biện', 'tiếp nhận có phản biện']
    },
    {
      id: 'v_nlxh_6', term: 'tính tự chủ', group: 'nghi_luan_xa_hoi',
      themes: ['tự học', 'trách nhiệm'],
      meaning: 'Khả năng tự quyết định, tự điều chỉnh hành vi và chịu trách nhiệm cho lựa chọn của bản thân.',
      nuance: 'Rõ ràng, thiết thực với học sinh THPT',
      context: 'Dùng khi viết về giải pháp học tập, quản lí thời gian, sử dụng mạng xã hội.',
      example: 'Giữa biển thông tin mở, tính tự chủ là ranh giới giữa người làm chủ công cụ và người bị công cụ chi phối.',
      avoidWhen: 'Không đồng nhất tự chủ với sự tách biệt, từ chối hợp tác.',
      synonyms: ['khả năng làm chủ bản thân', 'tinh thần tự giác'],
      collocations: ['nâng cao tính tự chủ', 'giữ vững tính tự chủ']
    },
    {
      id: 'v_nlxh_7', term: 'sự thấu cảm', group: 'nghi_luan_xa_hoi',
      themes: ['đạo đức & lối sống', 'cảm xúc'],
      meaning: 'Năng lực lắng nghe và đặt mình vào hoàn cảnh người khác để hiểu đúng cảm xúc của họ mà không phán xét vội.',
      nuance: 'Nhân văn, sâu sắc hơn "thương hại"',
      context: 'Dùng trong chủ đề lòng nhân ái, giao tiếp học đường, ứng xử trên mạng.',
      example: 'Sự thấu cảm giúp ta dừng lại một nhịp trước khi buông lời bình phẩm vội vàng về nỗi đau của người khác.',
      avoidWhen: 'Không dùng như sự đồng lõa mù quáng với cái sai.',
      synonyms: ['lòng trắc ẩn', 'sự đồng cảm sâu sắc'],
      collocations: ['nuôi dưỡng sự thấu cảm', 'lắng nghe bằng sự thấu cảm']
    },
    {
      id: 'v_nlxh_8', term: 'hào nhoáng bề nổi', group: 'nghi_luan_xa_hoi',
      themes: ['đạo đức & lối sống', 'tư duy phản biện'],
      meaning: 'Vẻ đẹp phô trương bên ngoài, dễ gây choáng ngợp nhưng thiếu chiều sâu giá trị thật.',
      nuance: 'Sắc sảo, mang tính phê phán chừng mực',
      context: 'Dùng khi bàn về lối sống ảo, bệnh thành tích, chạy theo đám đông.',
      example: 'Nếu chỉ chạy theo hào nhoáng bề nổi trên trang cá nhân, người trẻ sẽ dần bỏ quên việc bồi đắp năng lực thật.',
      avoidWhen: 'Không đánh đồng vẻ đẹp chỉnh chu chính đáng với sự hào nhoáng rỗng.',
      synonyms: ['vỏ bọc phù phiếm', 'giá trị ảo'],
      collocations: ['chạy theo hào nhoáng bề nổi', 'bóc tách lớp hào nhoáng']
    },
    {
      id: 'v_nlxh_9', term: 'kỉ luật tự giác', group: 'nghi_luan_xa_hoi',
      themes: ['tự học', 'trách nhiệm'],
      meaning: 'Sự kiên trì tuân theo nguyên tắc do chính mình đặt ra, ngay cả khi không có ai giám sát.',
      nuance: 'Thực tế, khỏe khoắn',
      context: 'Dùng cho đề giải pháp vượt trì hoãn, nuôi dưỡng đam mê.',
      example: 'Đam mê chỉ đi được đường dài khi được nâng đỡ bởi kỉ luật tự giác mỗi ngày.',
      avoidWhen: 'Tránh nhầm với sự áp đặt cứng nhắc từ bên ngoài.',
      synonyms: ['nguyên tắc cá nhân', 'thói quen bền bỉ'],
      collocations: ['duy trì kỉ luật tự giác', 'rèn kỉ luật tự giác']
    },
    {
      id: 'v_nlxh_10', term: 'góc nhìn đa chiều', group: 'nghi_luan_xa_hoi',
      themes: ['tư duy phản biện'],
      meaning: 'Cách xem xét vấn đề từ nhiều phía, đặt trong bối cảnh cụ thể thay vì kết luận một chiều.',
      nuance: 'Khách quan, chững chạc',
      context: 'Dùng khi mở phản đề hoặc đánh giá hiện tượng xã hội phức tạp.',
      example: 'Nhìn nhận mạng xã hội bằng góc nhìn đa chiều giúp ta tận dụng cơ hội kết nối mà vẫn tỉnh táo phòng rủi ro.',
      avoidWhen: 'Không biến "đa chiều" thành sự ba phải, không có lập trường.',
      synonyms: ['cái nhìn toàn diện', 'cách tiếp cận biện chứng'],
      collocations: ['tiếp cận bằng góc nhìn đa chiều', 'mở rộng góc nhìn']
    },

    // 4. NGHỊ LUẬN VĂN HỌC
    {
      id: 'v_nlvh_1', term: 'giá trị nhân đạo', group: 'nghi_luan_van_hoc',
      themes: ['thân phận con người', 'đạo đức & lối sống'],
      meaning: 'Tư tưởng yêu thương, cảm thông với nỗi đau, trân trọng vẻ đẹp và lên tiếng bảo vệ quyền sống của con người trong tác phẩm.',
      nuance: 'Chuẩn mực lý luận văn học',
      context: 'Dùng khi đánh giá chiều sâu tư tưởng của thơ, truyện cổ điển lẫn hiện đại.',
      example: 'Giá trị nhân đạo của đoạn trích tỏa sáng ở niềm tin vào phần lương thiện còn ẩn sâu trong tâm hồn nhân vật.',
      avoidWhen: 'Không nêu tên chung chung mà phải chỉ rõ tác phẩm thương xót, ca ngợi hay bênh vực điều gì.',
      synonyms: ['chiều sâu nhân bản', 'tinh thần nhân văn'],
      collocations: ['kết tinh giá trị nhân đạo', 'thấm đẫm tinh thần nhân đạo']
    },
    {
      id: 'v_nlvh_2', term: 'giá trị hiện thực', group: 'nghi_luan_van_hoc',
      themes: ['thân phận con người'],
      meaning: 'Khả năng tác phẩm phản ánh chân thực đời sống xã hội, mâu thuẫn lịch sử và số phận con người trong bối cảnh nhất định.',
      nuance: 'Khách quan, chuẩn thuật ngữ',
      context: 'Dùng khi phân tích bức tranh đời sống, hoàn cảnh lịch sử – xã hội trong truyện hoặc thơ.',
      example: 'Bên cạnh nỗi cảm thương, tác phẩm còn mang giá trị hiện thực khi phơi bày cảnh bần cùng hóa của người nông dân.',
      avoidWhen: 'Không nhầm giá trị hiện thực với việc kể lại y nguyên chuyện có thật ngoài đời.',
      synonyms: ['sức phản ánh đời sống', 'bức tranh xã hội chân thực'],
      collocations: ['mang giá trị hiện thực sâu sắc', 'phản ánh hiện thực']
    },
    {
      id: 'v_nlvh_3', term: 'phong cách nghệ thuật', group: 'nghi_luan_van_hoc',
      themes: ['nghệ thuật ngôn từ'],
      meaning: 'Nét độc đáo ổn định trong cách nhìn đời, tổ chức hình ảnh và sử dụng ngôn từ của một nhà văn, nhà thơ.',
      nuance: 'Khái quát cao, chuẩn học thuật',
      context: 'Dùng ở đoạn tổng kết đánh giá đóng góp riêng của tác giả.',
      example: 'Lối viết nhẹ nhàng mà giàu dư ba tạo nên phong cách nghệ thuật riêng biệt của tác giả truyện ngắn trữ tình.',
      avoidWhen: 'Tránh gán cho những đặc điểm chung ai cũng viết được.',
      synonyms: ['dấu ấn sáng tạo', 'bản sắc nghệ thuật', 'bút pháp riêng'],
      collocations: ['in đậm phong cách nghệ thuật', 'khẳng định phong cách riêng']
    },
    {
      id: 'v_nlvh_4', term: 'người đọc đồng sáng tạo', group: 'nghi_luan_van_hoc',
      themes: ['nghệ thuật ngôn từ', 'tư duy phản biện'],
      meaning: 'Vai trò chủ động của người đọc trong việc giải mã khoảng trống, đối thoại và làm sống dậy ý nghĩa tác phẩm.',
      nuance: 'Hiện đại, phù hợp văn bản nghị luận văn học GDPT 2018',
      context: 'Dùng khi bàn về giá trị tiếp nhận văn học, đọc sâu, sức sống tác phẩm.',
      example: 'Một tác phẩm mở không kết thúc trên trang giấy mà tiếp tục ngân vang nhờ người đọc đồng sáng tạo.',
      avoidWhen: 'Không dùng để biện minh cho việc suy diễn tùy tiện trái với văn bản gốc.',
      synonyms: ['chủ thể tiếp nhận tích cực', 'sự đối thoại thẩm mĩ'],
      collocations: ['vai trò người đọc đồng sáng tạo', 'khoảng trống mời gọi đồng sáng tạo']
    },
    {
      id: 'v_nlvh_5', term: 'chiều sâu tư tưởng', group: 'nghi_luan_van_hoc',
      themes: ['nghệ thuật ngôn từ', 'tư duy phản biện'],
      meaning: 'Tầng ý nghĩa triết lí, nhân sinh sâu xa ẩn phía sau lớp câu chữ và cốt truyện bề mặt.',
      nuance: 'Trang trọng, đĩnh đạc',
      context: 'Dùng khi chuyển từ phân tích nghệ thuật sang đánh giá thông điệp sâu sắc.',
      example: 'Chính sự đối lập giữa không gian rộng và kiếp người nhỏ bé đã mở ra chiều sâu tư tưởng về thân phận.',
      avoidWhen: 'Tránh viết "có chiều sâu tư tưởng" nếu bạn chưa gọi tên được tư tưởng đó là gì.',
      synonyms: ['tầm vóc tư tưởng', 'tầng nghĩa triết lí'],
      collocations: ['vươn tới chiều sâu tư tưởng', 'mở ra tầng nghĩa tư tưởng']
    },
    {
      id: 'v_nlvh_6', term: 'tính biểu trưng', group: 'nghi_luan_van_hoc',
      themes: ['nghệ thuật ngôn từ'],
      meaning: 'Đặc tính một chi tiết hoặc hình ảnh vừa mang nghĩa cụ thể vừa đại diện cho một ý niệm trừu tượng rộng lớn hơn.',
      nuance: 'Chính xác, sáng rõ',
      context: 'Dùng cho hình ảnh con đường, ánh sáng, mùa xuân, ngôi nhà, chiếc áo...',
      example: 'Ánh sáng cuối con đường không chỉ tả cảnh đêm mà còn mang tính biểu trưng cho niềm hi vọng mong manh.',
      avoidWhen: 'Không áp đặt nghĩa biểu trưng khi chi tiết chỉ thuần túy tả thực vật dụng.',
      synonyms: ['ý nghĩa biểu tượng', 'hàm nghĩa khái quát'],
      collocations: ['mang tính biểu trưng cao', 'nâng chi tiết lên tầm biểu trưng']
    },
    {
      id: 'v_nlvh_7', term: 'kết cấu đầu cuối tương ứng', group: 'nghi_luan_van_hoc',
      themes: ['nghệ thuật ngôn từ'],
      meaning: 'Cách tổ chức văn bản trong đó hình ảnh hoặc chi tiết mở đầu lặp lại có biến đổi ở phần kết để tô đậm chủ đề.',
      nuance: 'Chuyên môn, rõ ràng',
      context: 'Dùng khi phần kết soi chiếu lại phần mở với sắc thái mới.',
      example: 'Kết cấu đầu cuối tương ứng làm nỗi cô đơn ở cuối truyện trở nên day dứt hơn lúc khởi đầu.',
      avoidWhen: 'Chỉ dùng khi văn bản thực sự có sự lặp lại đối chiếu mở – kết.',
      synonyms: ['vòng tròn kết cấu', 'sự hô ứng mở – kết'],
      collocations: ['tạo kết cấu đầu cuối tương ứng', 'hô ứng giàu ý nghĩa']
    },

    // 5. MIÊU TẢ CẢM XÚC
    {
      id: 'v_camxuc_1', term: 'bâng khuâng', group: 'mieu_ta_cam_xuc',
      themes: ['cảm xúc', 'thời gian'],
      meaning: 'Trạng thái nhớ nhung, xao xuyến nhẹ nhàng pha chút tiếc nuối mơ hồ, khó gọi thành tên dứt khoát.',
      nuance: 'Dịu nhẹ, tinh tế, rất hợp thơ trữ tình',
      context: 'Dùng khi phân tích khoảnh khắc chuyển mùa, chia xa, hoài niệm tuổi trẻ.',
      example: 'Nỗi niềm bâng khuâng lan tỏa khi nhà thơ chợt nhận ra tuổi xuân không dừng lại mãi.',
      avoidWhen: 'Không dùng cho nỗi đau dữ dội, phẫn nộ hay bi kịch khốc liệt.',
      synonyms: ['xao xuyến', 'vương vấn', 'man mác'],
      collocations: ['niềm bâng khuâng kín đáo', 'dư vị bâng khuâng']
    },
    {
      id: 'v_camxuc_2', term: 'day dứt khôn nguôi', group: 'mieu_ta_cam_xuc',
      themes: ['cảm xúc', 'thân phận con người'],
      meaning: 'Nỗi trăn trở, ân hận hoặc thương xót kéo dài dai dẳng trong tâm khảm, không dễ lắng xuống.',
      nuance: 'Nặng chiều sâu nội tâm, có sức nặng đạo đức',
      context: 'Dùng khi phân tích bi kịch lương tâm, sự hối hận muộn màng hoặc nỗi đau nhân thế.',
      example: 'Cái chết âm thầm của nhân vật để lại trong người kể chuyện niềm day dứt khôn nguôi về sự bất lực.',
      avoidWhen: 'Tránh dùng cho cảnh thiên nhiên vui tươi hay sự việc nhỏ nhặt.',
      synonyms: ['trăn trở', 'ám ảnh', 'khắc khoải'],
      collocations: ['niềm day dứt khôn nguôi', 'nỗi day dứt lương tâm']
    },
    {
      id: 'v_camxuc_3', term: 'lắng đọng', group: 'mieu_ta_cam_xuc',
      themes: ['cảm xúc'],
      meaning: 'Cảm xúc không ồn ào phô trương mà chìm sâu, chín dần và đọng lại bền lâu.',
      nuance: 'Điềm tĩnh, sâu sắc, tránh sến súa',
      context: 'Dùng cho cảm xúc chín muồi ở phần kết đoạn thơ/truyện.',
      example: 'Tình cha con hiện lên không bằng lời hoa mĩ mà qua những câu dặn dò lắng đọng.',
      avoidWhen: 'Không ghép với trạng thái kích động, gào thét.',
      synonyms: ['trầm lắng', 'sâu lắng', 'thấm thía'],
      collocations: ['cảm xúc lắng đọng', 'lắng đọng trong tâm thức']
    },
    {
      id: 'v_camxuc_4', term: 'xót xa kín đáo', group: 'mieu_ta_cam_xuc',
      themes: ['cảm xúc', 'thân phận con người'],
      meaning: 'Nỗi thương cảm sâu sắc nhưng được giấu sau giọng kể bình thản hoặc nụ cười gượng.',
      nuance: 'Tinh tế, tránh bi lụy hóa văn bản',
      context: 'Rất phù hợp với văn phong Nam Cao, Thạch Lam hoặc thơ trào phúng chứa nước mắt.',
      example: 'Đằng sau câu chữ tưởng như dửng dưng là nỗi xót xa kín đáo cho những kiếp người nhỏ bé.',
      avoidWhen: 'Không dùng khi tác giả bộc lộ tiếng khóc than trực diện ồn ào.',
      synonyms: ['ngậm ngùi', 'chua xót lặng lẽ'],
      collocations: ['nỗi xót xa kín đáo', 'nhìn đời bằng cái nhìn xót xa']
    },
    {
      id: 'v_camxuc_5', term: 'ngỡ ngàng', group: 'mieu_ta_cam_xuc',
      themes: ['cảm xúc', 'thiên nhiên'],
      meaning: 'Cảm giác bất ngờ, vừa lạ vừa quen trước một tín hiệu tinh khôi mới phát hiện.',
      nuance: 'Trong trẻo, giàu sức sống',
      context: 'Dùng cho khoảnh khắc phát hiện vẻ đẹp thiên nhiên hoặc sự thức tỉnh bất chợt.',
      example: 'Chữ "bỗng" mở ra trạng thái ngỡ ngàng khi mùi hương quen thuộc báo hiệu mùa mới đã sang.',
      avoidWhen: 'Không dùng cho sự việc đã dự đoán từ trước hoặc tin dữ gây sốc nặng.',
      synonyms: ['bất ngờ dịu nhẹ', 'xao động đột ngột'],
      collocations: ['giây phút ngỡ ngàng', 'niềm ngỡ ngàng tinh khôi']
    },
    {
      id: 'v_camxuc_6', term: 'tha thiết', group: 'mieu_ta_cam_xuc',
      themes: ['cảm xúc', 'tình yêu quê hương'],
      meaning: 'Tình cảm gắn bó sâu nặng, chân thành và hướng về đối tượng với tất cả tấm lòng.',
      nuance: 'Ấm áp, tự nhiên',
      context: 'Dùng cho tình yêu quê hương, lời nhắn nhủ gia đình, khát vọng gắn kết.',
      example: 'Lời dặn con mang giọng điệu tha thiết như truyền cả mạch nguồn quê hương vào tâm hồn thế hệ sau.',
      avoidWhen: 'Đừng viết "rất vô cùng tha thiết" (thừa phó từ mức độ).',
      synonyms: ['thiết tha', 'chân thành sâu nặng'],
      collocations: ['tiếng lòng tha thiết', 'tình cảm tha thiết']
    },
    {
      id: 'v_camxuc_7', term: 'khắc khoải', group: 'mieu_ta_cam_xuc',
      themes: ['cảm xúc', 'thời gian'],
      meaning: 'Nỗi chờ mong, nhớ nhung hoặc lo âu âm ỉ khôn yên trong lòng.',
      nuance: 'Mạnh và sâu hơn "bâng khuâng"',
      context: 'Phù hợp với tâm trạng đợi chờ, nỗi nhớ quê hương, dự cảm chia lìa.',
      example: 'Tiếng chim kêu giữa chiều tàn khơi dậy nỗi nhớ nhà khắc khoải nơi đất khách.',
      avoidWhen: 'Không dùng trong không khí vui chơi vô tư.',
      synonyms: ['day dứt', 'canh cánh', 'đau đáu'],
      collocations: ['nỗi nhớ khắc khoải', 'khắc khoải đợi chờ']
    },
    {
      id: 'v_camxuc_8', term: 'bình yên mong manh', group: 'mieu_ta_cam_xuc',
      themes: ['cảm xúc', 'thân phận con người'],
      meaning: 'Khoảnh khắc ấm áp, tĩnh lặng quý giá nhưng dễ bị thực tại khắc nghiệt phá vỡ.',
      nuance: 'Giàu chất gợi, tạo chiều sâu tương phản',
      context: 'Dùng khi phân tích những khoảnh khắc sáng lên ngắn ngủi trong truyện hiện thực/trữ tình.',
      example: 'Buổi sáng tỉnh dậy mang đến một niềm bình yên mong manh trước khi hiện thực nghiệt ngã ập về.',
      avoidWhen: 'Không dùng cho sự an toàn bền vững lâu dài.',
      synonyms: ['khoảnh khắc an ủi ngắn ngủi'],
      collocations: ['niềm bình yên mong manh', 'níu giữ chút bình yên']
    },

    // 6. ĐÁNH GIÁ NGHỆ THUẬT
    {
      id: 'v_nghethuat_1', term: 'tinh tế trong quan sát', group: 'danh_gia_nghe_thuat',
      themes: ['nghệ thuật ngôn từ', 'thiên nhiên'],
      meaning: 'Khả năng cảm nhận những biến đổi rất nhỏ của cảnh vật, ánh sáng, âm thanh hay tâm trạng.',
      nuance: 'Chuẩn mực, có căn cứ khi đi kèm dẫn chứng cụ thể',
      context: 'Dùng khi tác giả bắt được chi tiết nhỏ mà người thường dễ bỏ qua.',
      example: 'Sự tinh tế trong quan sát giúp tác giả nhận ra chuyển động khẽ khàng của làn sương đầu ngõ.',
      avoidWhen: 'Phải chỉ ra chi tiết cụ thể được quan sát; tránh khen chung chung.',
      synonyms: ['nhạy cảm thẩm mĩ', 'cảm nhận sắc sảo'],
      collocations: ['sự tinh tế trong quan sát', 'ngòi bút quan sát tinh tế']
    },
    {
      id: 'v_nghethuat_2', term: 'tiết chế mà hàm súc', group: 'danh_gia_nghe_thuat',
      themes: ['nghệ thuật ngôn từ'],
      meaning: 'Ít lời, không phô trương tính từ cầu kì nhưng dồn nén được nhiều tầng ý nghĩa.',
      nuance: 'Đỉnh cao đánh giá phong cách văn học hiện đại và thơ Đường',
      context: 'Dùng khi tác phẩm ngắn gọn (thơ tứ tuyệt, haiku, truyện ngắn Thạch Lam) mà giàu sức vang.',
      example: 'Lối viết tiết chế mà hàm súc khiến chỉ một tiếng động nhỏ ở cuối bài đủ làm xao động cả không gian.',
      avoidWhen: 'Không dùng cho lối viết dài dòng, hoa mĩ, liệt kê dồn dập.',
      synonyms: ['cô đọng', 'ý tại ngôn ngoại', 'giản dị giàu sức chứa'],
      collocations: ['bút pháp tiết chế mà hàm súc', 'ngôn từ hàm súc']
    },
    {
      id: 'v_nghethuat_3', term: 'giao thoa cổ điển và hiện đại', group: 'danh_gia_nghe_thuat',
      themes: ['nghệ thuật ngôn từ'],
      meaning: 'Sự kết hợp hài hòa giữa thi pháp truyền thống (đối, ước lệ, trang nhã) với cảm thức cá nhân mới mẻ.',
      nuance: 'Học thuật, sắc nét',
      context: 'Dùng với thơ mới giai đoạn 1932–1945 (Huy Cận, Xuân Diệu, Hàn Mặc Tử) hoặc văn trung đại có yếu tố mới.',
      example: 'Sự giao thoa cổ điển và hiện đại giúp bức tranh sông nước vừa trang nghiêm vừa thấm nỗi cô đơn cái tôi.',
      avoidWhen: 'Không gán ghép khi tác phẩm thuần túy dùng hình thức tự do hiện đại không mang dấu ấn cổ điển.',
      synonyms: ['hòa quyện truyền thống và cách tân'],
      collocations: ['điểm gặp gỡ giữa cổ điển và hiện đại', 'nét giao thoa độc đáo']
    },
    {
      id: 'v_nghethuat_4', term: 'tạo hình giàu sức biểu cảm', group: 'danh_gia_nghe_thuat',
      themes: ['nghệ thuật ngôn từ', 'thiên nhiên'],
      meaning: 'Cách dựng đường nét, màu sắc, ánh sáng không chỉ để đẹp mắt mà còn chuyên chở tâm trạng.',
      nuance: 'Rõ nét, liên ngành hội họa – văn chương',
      context: 'Dùng khi bức tranh ngôn từ có bố cục, tương phản sáng tối, màu sắc rõ rệt.',
      example: 'Những nét chấm phá sáng – tối tạo hình giàu sức biểu cảm cho cảnh phố huyện lúc đêm buông.',
      avoidWhen: 'Cần chỉ ra màu sắc/đường nét cụ thể trong đoạn trích.',
      synonyms: ['giàu chất tạo hình', 'bức tranh thấm đẫm tâm tình'],
      collocations: ['bút pháp tạo hình giàu sức biểu cảm', 'đường nét tạo hình']
    },
    {
      id: 'v_nghethuat_5', term: 'chuyển hóa từ vựng đời thường', group: 'danh_gia_nghe_thuat',
      themes: ['nghệ thuật ngôn từ'],
      meaning: 'Đưa những từ ngữ mộc mạc, dân dã hàng ngày vào tác phẩm khiến chúng mang giá trị thẩm mĩ mới.',
      nuance: 'Sáng tạo, thể hiện con mắt phát hiện cái đẹp',
      context: 'Dùng với từ ngữ bình dị (mái tranh, củi khô, chợ cá, hương ổi, tiếng ve...).',
      example: 'Việc chuyển hóa từ vựng đời thường vào thơ Nôm khiến bức tranh mùa hè vừa gần gũi vừa rạo rực sức sống.',
      avoidWhen: 'Không dùng với văn bản thuần túy dùng điển cố, từ Hán Việt trang trọng.',
      synonyms: ['thẩm mĩ hóa cái bình dị', 'nâng tầm ngôn ngữ đời sống'],
      collocations: ['chuyển hóa từ vựng đời thường', 'thổi hồn vào chi tiết mộc mạc']
    },
    {
      id: 'v_nghethuat_6', term: 'tương phản đối lập', group: 'danh_gia_nghe_thuat',
      themes: ['nghệ thuật ngôn từ', 'thân phận con người'],
      meaning: 'Đặt hai hình ảnh, trạng thái hoặc không gian trái ngược cạnh nhau để làm bật lên ý nghĩa trung tâm.',
      nuance: 'Rõ ràng, dễ áp dụng chính xác',
      context: 'Dùng cho đối lập lớn/nhỏ, sáng/tối, vui/buồn, quá khứ/hiện tại.',
      example: 'Nghệ thuật tương phản đối lập giữa dòng sông mênh mông và một cành củi khô tô đậm thân phận lạc loài.',
      avoidWhen: 'Phải nêu rõ A đối lập với B ở điểm nào, tránh nói trống không.',
      synonyms: ['đối chiếu tương phản', 'làm nổi bật qua thế đối lập'],
      collocations: ['thế tương phản đối lập', 'khắc sâu qua tương phản']
    },
    {
      id: 'v_nghethuat_7', term: 'đan cài đa thanh', group: 'danh_gia_nghe_thuat',
      themes: ['nghệ thuật ngôn từ'],
      meaning: 'Sự hòa trộn nhiều giọng điệu hoặc nhiều luồng ý thức (giọng người kể, giọng nhân vật, giọng tự vấn) trong cùng một trang viết.',
      nuance: 'Nâng cao, ấn tượng trong phân tích truyện hiện đại',
      context: 'Dùng khi câu văn chuyển mượt giữa lời trần thuật và suy nghĩ nhân vật.',
      example: 'Ngòi bút đan cài đa thanh giúp người đọc vừa nhìn từ bên ngoài vừa nghe thấy tiếng tự vấn thầm kín.',
      avoidWhen: 'Tránh dùng với truyện dân gian kể một tuyến đơn giản.',
      synonyms: ['lồng ghép điểm nhìn', 'đa giọng điệu'],
      collocations: ['lối trần thuật đan cài đa thanh', 'cấu trúc đa thanh']
    },

    // 7. DIỄN ĐẠT LẬP LUẬN
    {
      id: 'v_lapluan_1', term: 'tiền đề tất yếu', group: 'dien_dat_lap_luan',
      themes: ['tự học', 'tư duy phản biện'],
      meaning: 'Điều kiện nền tảng phải có trước thì kết quả phía sau mới hình thành vững chắc.',
      nuance: 'Chặt chẽ, logic',
      context: 'Dùng để khẳng định vai trò nền móng của một phẩm chất hay phương pháp.',
      example: 'Khả năng tự đặt câu hỏi là tiền đề tất yếu để người học thoát khỏi thói quen ghi nhớ máy móc.',
      avoidWhen: 'Không dùng nếu hai sự việc chỉ liên quan lỏng lẻo chứ không phải điều kiện bắt buộc.',
      synonyms: ['nền tảng căn cốt', 'điều kiện tiên quyết'],
      collocations: ['tạo tiền đề tất yếu', 'là tiền đề cho']
    },
    {
      id: 'v_lapluan_2', term: 'minh chứng xác đáng', group: 'dien_dat_lap_luan',
      themes: ['tư duy phản biện'],
      meaning: 'Dẫn chứng cụ thể, có thực và gắn trực tiếp với luận điểm đang chứng minh.',
      nuance: 'Thuyết phục, trang trọng hơn "ví dụ"',
      context: 'Dùng khi đưa dẫn chứng lịch sử, văn học hoặc số liệu đời sống.',
      example: 'Hành trình tự học ngoại ngữ giữa muôn vàn thiếu thốn là minh chứng xác đáng cho sức mạnh của ý chí.',
      avoidWhen: 'Đừng gọi một nhận định mơ hồ ("nhiều người trên thế giới") là minh chứng xác đáng.',
      synonyms: ['bằng chứng thuyết phục', 'dẫn chứng tiêu biểu'],
      collocations: ['là minh chứng xác đáng cho', 'đưa ra minh chứng']
    },
    {
      id: 'v_lapluan_3', term: 'bản chất vấn đề', group: 'dien_dat_lap_luan',
      themes: ['tư duy phản biện'],
      meaning: 'Phần cốt lõi sâu xa bên trong của một hiện tượng, phân biệt với biểu hiện bề ngoài.',
      nuance: 'Sâu sắc, phân tích logic',
      context: 'Dùng khi chuyển từ miêu tả hiện tượng sang lí giải nguyên nhân gốc rễ.',
      example: 'Nhìn vào bản chất vấn đề, trì hoãn không phải do thiếu thời gian mà do nỗi sợ thất bại hoặc thiếu mục tiêu.',
      avoidWhen: 'Không dùng nếu phía sau bạn chỉ mô tả lại hiện tượng mà không giải thích nguyên nhân.',
      synonyms: ['căn nguyên cốt lõi', 'nội hàm bản chất'],
      collocations: ['đi thẳng vào bản chất vấn đề', 'bóc tách bản chất']
    },
    {
      id: 'v_lapluan_4', term: 'cần phân biệt rạch ròi', group: 'dien_dat_lap_luan',
      themes: ['tư duy phản biện'],
      meaning: 'Cụm lập luận dùng để tách hai khái niệm dễ bị đánh đồng, tạo chiều sâu phản biện.',
      nuance: 'Sắc bén, trí tuệ',
      context: 'Rất hiệu quả ở câu phản đề trong đoạn/bài nghị luận xã hội.',
      example: 'Ta cần phân biệt rạch ròi giữa tự tin dựa trên năng lực thật với sự tự phụ thiếu cơ sở.',
      avoidWhen: 'Sau cụm này bắt buộc phải chỉ ra rõ ranh giới giữa hai khái niệm.',
      synonyms: ['cần tách bạch rõ', 'không thể đánh đồng'],
      collocations: ['cần phân biệt rạch ròi giữa … với …']
    },
    {
      id: 'v_lapluan_5', term: 'vòng xoáy nhân – quả', group: 'dien_dat_lap_luan',
      themes: ['tư duy phản biện', 'trách nhiệm'],
      meaning: 'Mối liên kết dây chuyền trong đó hậu quả của hành động trước lại trở thành nguyên nhân của hệ lụy sau.',
      nuance: 'Có hình ảnh, giàu tính logic',
      context: 'Dùng khi phân tích thói quen xấu lặp đi lặp lại (trì hoãn → stress → mất tự tin → càng trì hoãn).',
      example: 'Việc chần chừ kéo học sinh vào vòng xoáy nhân – quả: càng sợ hãi càng né tránh, càng né tránh càng bế tắc.',
      avoidWhen: 'Không dùng cho hai sự kiện ngẫu nhiên không sinh ra nhau.',
      synonyms: ['chuỗi hệ lụy dây chuyền', 'tác động luẩn quẩn'],
      collocations: ['rơi vào vòng xoáy nhân – quả', 'cắt đứt vòng xoáy']
    },
    {
      id: 'v_lapluan_6', term: 'chỉ dừng lại ở bề mặt', group: 'dien_dat_lap_luan',
      themes: ['tư duy phản biện'],
      meaning: 'Nhận xét cách làm hoặc cách hiểu hời hợt, chưa chạm tới ý nghĩa sâu xa.',
      nuance: 'Phê bình nhẹ nhàng nhưng sắc',
      context: 'Dùng khi bác bỏ lối học vẹt, đọc lướt hoặc cảm nhận văn học qua loa.',
      example: 'Nếu việc đọc chỉ dừng lại ở bề mặt cốt truyện, người đọc sẽ bỏ lỡ tiếng nói nhân văn ẩn sau từng chi tiết.',
      avoidWhen: 'Cần nêu thêm điều gì nằm ở "chiều sâu" đối lập với bề mặt ấy.',
      synonyms: ['còn nông cạn', 'mới chạm lớp vỏ ngoài'],
      collocations: ['chỉ dừng lại ở bề mặt', 'vượt qua lớp vỏ bề mặt']
    },
    {
      id: 'v_lapluan_7', term: 'thước đo giá trị', group: 'dien_dat_lap_luan',
      themes: ['đạo đức & lối sống', 'tư duy phản biện'],
      meaning: 'Tiêu chuẩn đáng tin cậy để đánh giá phẩm chất, năng lực hay thành công thực chất.',
      nuance: 'Trang trọng, thuyết phục',
      context: 'Dùng khi đặt câu hỏi cái gì mới thực sự quyết định giá trị một con người hay tác phẩm.',
      example: 'Thước đo giá trị của tuổi trẻ không nằm ở số lượt thích trên mạng mà ở những việc có ích ta kiên trì làm.',
      avoidWhen: 'Tránh lạm dụng trong các văn bản miêu tả cảm xúc thuần túy.',
      synonyms: ['chuẩn mực đánh giá', 'hệ quy chiếu giá trị'],
      collocations: ['là thước đo giá trị', 'xác lập thước đo đúng đắn']
    },

    // 8. TỪ NỐI VÀ CHUYỂN Ý
    {
      id: 'v_noi_1', term: 'không dừng lại ở đó', group: 'tu_noi_chuyen_y',
      themes: ['tư duy phản biện', 'nghệ thuật ngôn từ'],
      meaning: 'Cụm chuyển ý dùng để nâng mức độ lập luận hoặc phân tích từ tầng nghĩa thứ nhất lên tầng sâu hơn.',
      nuance: 'Mượt, tăng tiến tự nhiên',
      context: 'Dùng khi sang ý 2 sâu sắc/rộng lớn hơn ý 1.',
      example: 'Không dừng lại ở bức tranh thiên nhiên tươi sáng, hai câu thơ cuối còn mở ra nỗi suy tư về thời gian.',
      avoidWhen: 'Không dùng nếu ý tiếp theo lại nhẹ hơn hoặc không liên quan ý trước.',
      synonyms: ['vượt lên trên điều ấy', 'tiến thêm một bước'],
      collocations: ['không dừng lại ở đó, … còn …']
    },
    {
      id: 'v_noi_2', term: 'nhìn ở chiều ngược lại', group: 'tu_noi_chuyen_y',
      themes: ['tư duy phản biện'],
      meaning: 'Cụm chuyển hướng sang góc nhìn phản biện, mặt trái hoặc giới hạn của vấn đề.',
      nuance: 'Lịch sự, chững chạc hơn "tuy nhiên" dùng lặp nhiều lần',
      context: 'Dùng khi mở câu/đoạn phản đề.',
      example: 'Nhìn ở chiều ngược lại, việc chia sẻ quá mức cảm xúc tiêu cực đôi khi khiến người trẻ thu mình hơn.',
      avoidWhen: 'Chỉ dùng khi nội dung theo sau thực sự đối sánh/phản biện lại ý trước.',
      synonyms: ['xét ở một góc độ khác', 'tuy nhiên, cần thấy rằng'],
      collocations: ['nhìn ở chiều ngược lại, nếu …']
    },
    {
      id: 'v_noi_3', term: 'từ góc độ khác', group: 'tu_noi_chuyen_y',
      themes: ['tư duy phản biện', 'nghệ thuật ngôn từ'],
      meaning: 'Mở ra một phương diện tiếp cận mới (từ nội dung sang nghệ thuật, từ cá nhân sang cộng đồng).',
      nuance: 'Trung tính, linh hoạt',
      context: 'Dùng để tránh lối liệt kê khô cứng "Thứ nhất, Thứ hai, Thứ ba".',
      example: 'Từ góc độ khác, thành công của trang truyện còn đến từ nhịp văn chậm rãi gợi không khí hoài niệm.',
      avoidWhen: 'Đừng dùng nếu hai câu thực chất vẫn đang nói cùng một góc độ.',
      synonyms: ['trên bình diện khác', 'xét về phương diện'],
      collocations: ['nhìn từ góc độ khác', 'tiếp cận từ góc độ']
    },
    {
      id: 'v_noi_4', term: 'cũng chính vì lẽ đó', group: 'tu_noi_chuyen_y',
      themes: ['tư duy phản biện'],
      meaning: 'Cụm nối nhân – quả nhấn mạnh hệ quả tất yếu rút ra từ phân tích vừa trình bày.',
      nuance: 'Chặt chẽ, tự nhiên',
      context: 'Dùng để kết nối phần lí lẽ với kết luận hoặc bài học.',
      example: 'Cũng chính vì lẽ đó, bài thơ qua bao năm tháng vẫn đánh thức sự đồng cảm nơi người đọc trẻ.',
      avoidWhen: 'Không đặt ở đầu bài khi chưa có lập luận đi trước.',
      synonyms: ['chính từ điều này', 'bởi vậy', 'từ đây'],
      collocations: ['cũng chính vì lẽ đó mà']
    },
    {
      id: 'v_noi_5', term: 'đặt trong mạch chảy chung', group: 'tu_noi_chuyen_y',
      themes: ['nghệ thuật ngôn từ'],
      meaning: 'Cụm chuyển ý kết nối một chi tiết/khổ thơ riêng lẻ với toàn bộ tác phẩm hoặc bối cảnh thời đại.',
      nuance: 'Sâu sắc, học thuật tự nhiên',
      context: 'Dùng trong phần nâng cao của bài văn phân tích thơ hoặc truyện.',
      example: 'Đặt trong mạch chảy chung của cả bài thơ, khổ đầu giống như khúc dạo trầm lắng mở đường cho cao trào sau.',
      avoidWhen: 'Chỉ dùng khi bạn thực sự liên hệ được với phần khác của tác phẩm/bối cảnh.',
      synonyms: ['soi chiếu trong tổng thể', 'gắn với mạch toàn bài'],
      collocations: ['đặt trong mạch chảy chung của']
    },
    {
      id: 'v_noi_6', term: 'song song với điều ấy', group: 'tu_noi_chuyen_y',
      themes: ['tư duy phản biện'],
      meaning: 'Cụm bổ sung một phương diện đồng thời tồn tại mà không phủ nhận ý vừa nêu.',
      nuance: 'Cân bằng, rõ ý',
      context: 'Dùng khi ghép giải pháp cá nhân với giải pháp môi trường/nhà trường.',
      example: 'Song song với nỗ lực tự rèn luyện của học sinh, gia đình cần tạo không gian lắng nghe không áp đặt.',
      avoidWhen: 'Không dùng khi hai ý mâu thuẫn trái ngược nhau.',
      synonyms: ['đồng thời', 'bên cạnh đó', 'cùng với'],
      collocations: ['song song với điều ấy, … cần …']
    },
    {
      id: 'v_noi_7', term: 'tựu trung lại', group: 'tu_noi_chuyen_y',
      themes: ['tư duy phản biện', 'nghệ thuật ngôn từ'],
      meaning: 'Khái quát tổng hợp các luận điểm vừa trình bày thành một nhận định cô đọng ở phần kết.',
      nuance: 'Trang trọng, tránh sáo rỗng hơn "tóm lại vấn đề này rất..."',
      context: 'Dùng cho câu chốt đoạn hoặc mở đầu kết bài.',
      example: 'Tựu trung lại, sức hấp dẫn của đoạn trích nằm ở sự hòa quyện giữa ngôn từ bình dị và nỗi niềm nhân hậu.',
      avoidWhen: 'Không dùng ở phần thân đoạn khi còn đang triển khai ý mới.',
      synonyms: ['khép lại vấn đề', 'nói một cách khái quát'],
      collocations: ['tựu trung lại, giá trị lớn nhất là']
    },

    // 9. TỪ NGỮ GIÀU SẮC THÁI BIỂU CẢM (TIẾT CHẾ, KHÔNG SÁO RỖNG)
    {
      id: 'v_sacthai_1', term: 'chắt chiu', group: 'sac_thai_bieu_cam',
      themes: ['thân phận con người', 'nghệ thuật ngôn từ', 'cảm xúc'],
      meaning: 'Góp nhặt, giữ gìn từng chút một bằng tất cả sự trân trọng và nâng niu.',
      nuance: 'Ấm áp, giàu sức gợi nhân văn',
      context: 'Dùng khi tác giả/nhân vật nâng niu từng kỉ niệm nhỏ, từng chút ánh sáng hoặc tình người.',
      example: 'Trang văn như chắt chiu từng tia sáng nhỏ nhoi để sưởi ấm những phận đời lặng lẽ nơi phố huyện.',
      avoidWhen: 'Không dùng cho hành động tích trữ vật chất tầm thường hoặc quá dư dả.',
      synonyms: ['nâng niu', 'góp nhặt cẩn trọng'],
      collocations: ['chắt chiu từng khoảnh khắc', 'chắt chiu từng thanh âm']
    },
    {
      id: 'v_sacthai_2', term: 'thấm thía', group: 'sac_thai_bieu_cam',
      themes: ['cảm xúc', 'đạo đức & lối sống'],
      meaning: 'Cảm nhận sâu vào nhận thức và tâm hồn, càng ngẫm càng thấy đúng và xúc động.',
      nuance: 'Chín chắn, thật cảm xúc',
      context: 'Dùng khi nhận xét bài học nhân sinh hoặc lời triết lí trong thơ/truyện.',
      example: 'Hai câu thơ cuối không hô hào mà gợi ra một chiêm nghiệm thấm thía về sự gắn bó với quê hương.',
      avoidWhen: 'Không dùng cho cảm xúc hời hợt thoáng qua.',
      synonyms: ['sâu sắc', 'thấm đẫm suy tư'],
      collocations: ['bài học thấm thía', 'chiêm nghiệm thấm thía']
    },
    {
      id: 'v_sacthai_3', term: 'khẽ khàng', group: 'sac_thai_bieu_cam',
      themes: ['thiên nhiên', 'cảm xúc'],
      meaning: 'Nhẹ nhàng, êm ái như sợ làm tan biến một khoảnh khắc mong manh.',
      nuance: 'Dịu êm, tinh tế',
      context: 'Dùng cho chuyển động của thiên nhiên (sương, nắng, gió) hoặc cử chỉ ân cần.',
      example: 'Mùa thu bước vào thơ bằng những tín hiệu khẽ khàng của hương ổi và làn gió se.',
      avoidWhen: 'Không dùng cho cảnh bão tố, chiến trận hay hành động quyết liệt.',
      synonyms: ['nhẹ bẫng', 'êm dịu', 'từ tốn'],
      collocations: ['bước đi khẽ khàng', 'chạm khẽ khàng vào tâm hồn']
    },
    {
      id: 'v_sacthai_4', term: 'bền bỉ nâng đỡ', group: 'sac_thai_bieu_cam',
      themes: ['tình yêu quê hương', 'đạo đức & lối sống'],
      meaning: 'Sự trợ giúp âm thầm nhưng lâu dài của giá trị tinh thần, gia đình hoặc văn hóa đối với con người.',
      nuance: 'Vững chãi, giàu tình cảm',
      context: 'Dùng khi kết nối kỉ niệm tuổi thơ, cội nguồn, sách hay với hành trình trưởng thành.',
      example: 'Kí ức quê hương trở thành mạch nguồn bền bỉ nâng đỡ con người giữa những ngày thử thách.',
      avoidWhen: 'Không dùng cho sự giúp đỡ nhất thời mang tính hình thức.',
      synonyms: ['làm điểm tựa âm thầm', 'nuôi dưỡng bền lâu'],
      collocations: ['bền bỉ nâng đỡ tâm hồn', 'làm điểm tựa nâng đỡ']
    },
    {
      id: 'v_sacthai_5', term: 'mộc mạc mà sâu nặng', group: 'sac_thai_bieu_cam',
      themes: ['tình yêu quê hương', 'cảm xúc'],
      meaning: 'Vẻ đẹp không cầu kì trau chuốt bề ngoài nhưng chứa đựng tình cảm chân thành và sức nặng nội tâm.',
      nuance: 'Chân thật, rất hợp thơ dân gian, thơ miền núi, truyện đời thường',
      context: 'Dùng khi đánh giá giọng điệu hoặc hình ảnh giản dị mà cảm động.',
      example: 'Cách ví von mộc mạc mà sâu nặng của người cha giúp lời răn dạy in sâu vào lòng con.',
      avoidWhen: 'Không dùng cho văn phong hoa lệ, cầu kì kiểu quý tộc.',
      synonyms: ['giản dị giàu ân tình', 'bình dị mà thấm sâu'],
      collocations: ['lời thơ mộc mạc mà sâu nặng', 'nghĩa tình mộc mạc mà sâu nặng']
    },
    {
      id: 'v_sacthai_6', term: 'neo giữ', group: 'sac_thai_bieu_cam',
      themes: ['thời gian', 'cảm xúc'],
      meaning: 'Giữ lại một giá trị, kí ức hoặc phần lương thiện để không bị cuốn trôi theo dòng biến động.',
      nuance: 'Gợi hình mạnh nhưng chừng mực',
      context: 'Dùng khi nói về văn chương, kí ức, nhân phẩm hoặc tình thương.',
      example: 'Sự thấu cảm giúp neo giữ phần người ấm áp giữa nhịp sống ngày càng gấp gáp.',
      avoidWhen: 'Không dùng khi nói về trạng thái trì trệ bảo thủ không chịu đổi mới.',
      synonyms: ['gìn giữ bền chặt', 'làm điểm neo tinh thần'],
      collocations: ['neo giữ kí ức', 'neo giữ giá trị nhân bản']
    },
    {
      id: 'v_sacthai_7', term: 'tỉnh thức', group: 'sac_thai_bieu_cam',
      themes: ['tư duy phản biện', 'đạo đức & lối sống'],
      meaning: 'Khoảnh khắc nhận ra sự thật hoặc giới hạn của bản thân để kịp thời điều chỉnh thái độ sống.',
      nuance: 'Trưởng thành, sáng suốt',
      context: 'Dùng ở phần kết bài NLXH hoặc khi phân tích bước ngoặt nhận thức của nhân vật.',
      example: 'Tác phẩm không kết thúc bằng bài học giáo điều mà khơi lên một lời nhắc nhở tỉnh thức.',
      avoidWhen: 'Tránh ghép sáo rỗng theo kiểu "cần phải tỉnh thức ngay lập tức" nếu chưa có lí lẽ đi trước.',
      synonyms: ['nhận ra bản chất', 'thức tỉnh nhận thức'],
      collocations: ['khơi gợi sự tỉnh thức', 'khoảnh khắc tỉnh thức']
    }
  ];

  // Bảng gợi ý thay thế khi học sinh lặp các từ phổ biến (dùng trong Kiểm tra & Kho từ vựng)
  const REPEAT_ALTERNATIVES = {
    'thể hiện': [
      { word: 'khắc họa', note: 'dùng khi dựng hình ảnh, chân dung rõ nét' },
      { word: 'bộc lộ', note: 'dùng khi nói về cảm xúc, tâm trạng bên trong' },
      { word: 'gửi gắm', note: 'dùng khi nói về thông điệp, tâm tư kín đáo' },
      { word: 'phản ánh', note: 'dùng khi văn bản tái hiện hiện thực đời sống' }
    ],
    'hình ảnh': [
      { word: 'thi liệu', note: 'chất liệu thơ ca được chọn lọc' },
      { word: 'chi tiết nghệ thuật', note: 'dùng khi phân tích điểm sáng trong truyện' },
      { word: 'biểu tượng', note: 'khi hình ảnh mang tầng nghĩa khái quát' }
    ],
    'tác giả': [
      { word: 'thi nhân / thi sĩ', note: 'chỉ dùng cho tác giả thơ' },
      { word: 'nhà văn / cây bút', note: 'chỉ dùng cho tác giả văn xuôi, nghị luận' },
      { word: 'người nghệ sĩ ngôn từ', note: 'dùng khi khái quát lao động sáng tạo' }
    ],
    'quan trọng': [
      { word: 'then chốt', note: 'yếu tố quyết định sự thành bại' },
      { word: 'cốt lõi', note: 'phần nền tảng không thể thiếu' },
      { word: 'nền tảng', note: 'điểm tựa ban đầu cho sự phát triển lâu dài' }
    ],
    'giúp': [
      { word: 'tạo tiền đề', note: 'chuẩn bị điều kiện vững chắc' },
      { word: 'nâng đỡ', note: 'khi mang sắc thái tinh thần, nhân văn' },
      { word: 'thúc đẩy', note: 'tạo động lực chuyển biến tích cực' }
    ],
    'buồn': [
      { word: 'bâng khuâng', note: 'buồn nhẹ pha tiếc nuối mơ hồ' },
      { word: 'day dứt', note: 'nỗi trăn trở dai dẳng, có chiều sâu lương tâm' },
      { word: 'xót xa kín đáo', note: 'thương cảm ẩn sau giọng kể bình thản' }
    ],
    'đẹp': [
      { word: 'tinh khôi', note: 'vẻ đẹp mới mẻ, trong trẻo' },
      { word: 'hàm súc', note: 'đẹp ở độ cô đọng nhiều tầng nghĩa' },
      { word: 'giàu sức gợi', note: 'đẹp vì mở ra nhiều liên tưởng thẩm mĩ' }
    ]
  };

  // Bài tập chọn từ đúng ngữ cảnh (tránh lạm dụng từ hoa mỹ sai chỗ)
  const CONTEXT_PRACTICES = [
    {
      id: 'vp1',
      prompt: 'Chọn từ phù hợp nhất cho chỗ trống: "Đằng sau giọng kể bình thản, nhà văn gửi gắm nỗi ______ trước cảnh người lao động bị đẩy vào bước đường cùng."',
      options: ['xót xa kín đáo', 'hân hoan rạng rỡ', 'tuyệt mỹ kiêu sa', 'bạo liệt gào thét'],
      answer: 0,
      explain: '"Xót xa kín đáo" khớp sắc thái đồng cảm ẩn sau giọng trần thuật bình thản; các lựa chọn khác lệch hẳn cảm xúc hoặc phô trương vô căn cứ.'
    },
    {
      id: 'vp2',
      prompt: 'Câu văn nào dùng từ chính xác và tiết chế hơn khi phân tích 2 câu thơ cuối mang nỗi lo thời gian trôi qua?',
      options: [
        'Đến hai câu kết, nhịp thơ chùng xuống như một thoáng bâng khuâng trước quy luật thời gian.',
        'Đến hai câu kết, bài thơ trở nên cực kỳ buồn thảm bi đát không gì sánh nổi.',
        'Hai câu cuối siêu đỉnh khi nói về việc thời gian trôi đi rất nhanh.',
        'Hai câu thơ cuối vẽ nên một bức tranh tuyệt đẹp hoàn mỹ vô cùng.'
      ],
      answer: 0,
      explain: '"Nhịp thơ chùng xuống" và "bâng khuâng" bám sát hình thức nhịp điệu và đúng cung bậc cảm xúc kín đáo của đoạn thơ.'
    },
    {
      id: 'vp3',
      prompt: 'Khi viết câu phản đề trong bài nghị luận về mạng xã hội, cụm nào mở ý sắc bén và khách quan nhất?',
      options: [
        'Ta cần phân biệt rạch ròi giữa kết nối tri thức trên mạng với thói quen sống ảo phụ thuộc lượt thích.',
        'Nói chung là mạng xã hội cũng có cái tốt cái xấu tùy người dùng thôi.',
        'Ai cũng biết rằng mạng xã hội ngày nay vừa tốt vừa hại vô cùng.',
        'Em xin hứa sẽ không bao giờ dùng mạng xã hội khi đang ngồi trên ghế nhà trường.'
      ],
      answer: 0,
      explain: '"Cần phân biệt rạch ròi..." tách đúng hai khái niệm dễ lẫn lộn; ba phương án còn lại đều mắc lỗi văn nói hoặc sáo rỗng.'
    },
    {
      id: 'vp4',
      prompt: 'Trong bài phân tích truyện ngắn có chi tiết "bát cháo hành" hay "chiếc áo bông cũ", gọi tên đối tượng phân tích nào là chuẩn xác nhất?',
      options: ['chi tiết nghệ thuật', 'tứ thơ', 'nhãn tự vần điệu', 'chủ thể trữ tình'],
      answer: 0,
      explain: '"Chi tiết nghệ thuật" dùng cho yếu tố đắt giá trong tác phẩm tự sự; "tứ thơ", "nhãn tự", "chủ thể trữ tình" thuộc thi pháp thơ.'
    },
    {
      id: 'vp5',
      prompt: 'Khi cần tránh lặp chữ "Tuy nhiên" ở đoạn văn thứ 3 của bài nghị luận xã hội, cụm chuyển ý nào giữ mạch đối chiếu tự nhiên?',
      options: ['Nhìn ở chiều ngược lại', 'Tựu trung lại', 'Cũng chính vì lẽ đó', 'Song song với điều ấy'],
      answer: 0,
      explain: '"Nhìn ở chiều ngược lại" mở hướng đối sánh/phản biện; "Tựu trung lại" dùng để kết, "Cũng chính vì lẽ đó" chỉ hệ quả, "Song song" dùng để bổ sung cùng chiều.'
    },
    {
      id: 'vp6',
      prompt: 'Chọn cách sửa tốt nhất cho câu sáo rỗng: "Trong cuộc sống hiện đại ngày nay, tự học có vai trò vô cùng quan trọng."',
      options: [
        'Trong bối cảnh tri thức biến đổi từng ngày, tự học là tiền đề tất yếu giúp người học làm chủ nhận thức.',
        'Từ xưa đến nay, ai cũng biết rằng tự học cực kỳ cần thiết cho tất cả mọi người.',
        'Ngồi trên ghế nhà trường, học sinh nào cũng cần tự học thật chăm chỉ.',
        'Nói chung là tự học rất giúp ích cho việc học giỏi hơn mỗi ngày.'
      ],
      answer: 0,
      explain: 'Thay mở đầu công thức bằng lí do thực tế ("tri thức biến đổi từng ngày") và thuật ngữ chuẩn ("tiền đề tất yếu", "làm chủ nhận thức").'
    }
  ];

  root.LITERATURE_VOCAB = {
    categories: CATEGORIES,
    entries: ENTRIES,
    repeatAlternatives: REPEAT_ALTERNATIVES,
    contextPractices: CONTEXT_PRACTICES
  };
})(typeof window !== 'undefined' ? window : globalThis);
