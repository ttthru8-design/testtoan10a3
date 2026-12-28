/* Ngân hàng câu Đúng/Sai bổ sung cho mục "Luyện Đúng/Sai" Lịch sử 10 (CT 2018).
   KHÔNG ảnh hưởng tới 10 đề thi thử trong data/history10.js.
   Tất cả tư liệu mới biên soạn để dạy học ghi rõ src: 'Tư liệu biên soạn' (không bịa trích dẫn).
   cat: 'bo_sung' | 'mo_rong' (Trung Hoa, Hy Lạp, La Mã ở CĐ3 gắn nhãn 'mo_rong').
   Mỗi ý y: [nội dung, 1|0, giải thích vì sao, từ khoá gài bẫy/cần nhớ, câu sửa lại (bắt buộc khi đáp án = 0), ghi chú tranh cãi?]. */
module.exports = [
  // ───────────────────────── CĐ1: LỊCH SỬ VÀ SỬ HỌC (+7 → tổng 8) ─────────────────────────
  {
    id: 'DSB1-01', t: 1, cat: 'bo_sung', src: 'Tư liệu biên soạn',
    cut: '“Khi các nhà khảo cổ khai quật khu vực Hoàng thành Thăng Long từ năm 2002, nhiều dấu tích cung điện, giếng nước và đồ gốm qua các triều đại đã xuất lộ. Nhờ đó, hiểu biết của giới nghiên cứu về quy mô và đời sống kinh thành Thăng Long xưa được bổ sung và điều chỉnh đáng kể so với những ghi chép trước đó.”',
    y: [
      ['Việc phát hiện thêm dấu tích khảo cổ năm 2002 đã làm thay đổi hiện thực lịch sử của kinh thành Thăng Long thời xưa.', 0,
        'Hiện thực lịch sử là những gì đã xảy ra trong quá khứ nên không bao giờ thay đổi. Chỉ nhận thức lịch sử của con người được bổ sung.',
        'làm thay đổi hiện thực lịch sử',
        'Việc phát hiện thêm dấu tích khảo cổ đã giúp bổ sung và điều chỉnh nhận thức lịch sử của con người về kinh thành Thăng Long xưa.'],
      ['Những hiểu biết mới của giới nghiên cứu dựa trên di tích khai quật thuộc phạm vi lịch sử được con người nhận thức.', 1,
        'Tri thức, đánh giá của nhà nghiên cứu về quá khứ chính là lịch sử được con người nhận thức.',
        'hiểu biết mới ... nhận thức', ''],
      ['Sự xuất hiện của nguồn sử liệu mới có thể khiến nhận thức lịch sử về cùng một sự kiện trở nên đầy đủ và chính xác hơn.', 1,
        'Nhận thức lịch sử luôn vận động, phát triển khi có thêm chứng cứ và góc nhìn khoa học mới.',
        'sử liệu mới ... đầy đủ và chính xác hơn', ''],
      ['Vì ghi chép trước đây chưa đầy đủ nên có thể khẳng định toàn bộ sách sử cũ đều hoàn toàn vô giá trị.', 0,
        'Sách sử cũ vẫn là nguồn sử liệu quý, cần được đối chiếu với khảo cổ chứ không phủ nhận toàn bộ.',
        'toàn bộ ... hoàn toàn vô giá trị',
        'Sách sử cũ vẫn có giá trị tham khảo quan trọng, cần được đối chiếu và bổ sung bằng các phát hiện khảo cổ mới.']
    ],
    tip: 'Hiện thực quá khứ đứng yên; nhận thức con người tiến bộ theo sử liệu mới.'
  },
  {
    id: 'DSB1-02', t: 1, cat: 'bo_sung', src: 'Tư liệu biên soạn',
    cut: '“Sử học là khoa học nghiên cứu về quá khứ của loài người trên mọi lĩnh vực: chính trị, kinh tế, văn hóa, xã hội và tư tưởng. Khi làm việc, nhà sử học vừa khôi phục lại diễn biến sự kiện và tìm ra quy luật vận động, vừa đúc kết những bài học về lòng yêu nước, tinh thần nhân ái và ý thức công dân cho xã hội.”',
    y: [
      ['Tư liệu cho thấy đối tượng nghiên cứu của Sử học bao gồm nhiều lĩnh vực trong quá khứ xã hội loài người.', 1,
        'Tư liệu nêu rõ chính trị, kinh tế, văn hóa, xã hội và tư tưởng — tức toàn diện quá khứ loài người.',
        'mọi lĩnh vực ... quá khứ xã hội loài người', ''],
      ['Đối tượng nghiên cứu duy nhất của Sử học là các cuộc chiến tranh và đời tư của vua chúa.', 0,
        'Sử học nghiên cứu toàn bộ đời sống xã hội loài người trong quá khứ, không thu hẹp vào chiến tranh hay vua chúa.',
        'duy nhất ... chiến tranh và đời tư',
        'Đối tượng nghiên cứu của Sử học là toàn bộ quá trình phát triển của xã hội loài người trong quá khứ trên nhiều lĩnh vực.'],
      ['Việc khôi phục diễn biến sự kiện và tìm ra quy luật vận động của quá khứ thể hiện chức năng khoa học của Sử học.', 1,
        'Chức năng khoa học gồm hai mặt: khôi phục hiện thực lịch sử và rút ra bản chất, quy luật vận động.',
        'khôi phục ... quy luật ... chức năng khoa học', ''],
      ['Giáo dục lòng yêu nước và tinh thần nhân ái cho thế hệ sau là chức năng khoa học của Sử học.', 0,
        'Giáo dục tư tưởng, tình cảm, đạo đức và truyền thống cho cộng đồng là chức năng xã hội của Sử học.',
        'chức năng khoa học',
        'Giáo dục lòng yêu nước và tinh thần nhân ái cho thế hệ sau thể hiện chức năng xã hội của Sử học.']
    ],
    tip: 'Khoa học = khôi phục + quy luật; Xã hội = giáo dục + phục vụ cuộc sống.'
  },
  {
    id: 'DSB1-03', t: 1, cat: 'bo_sung', src: 'Tư liệu biên soạn',
    cut: '“Từ việc tìm hiểu nguyên nhân thắng lợi và thất bại trong lịch sử dựng nước, giữ nước, con người không chỉ hiểu rõ cội nguồn dân tộc mà còn rút ra kinh nghiệm về đoàn kết, giữ gìn chủ quyền và ứng phó biến đổi xã hội. Trên nền tảng quy luật đó, Sử học giúp định hướng và nhận diện những xu hướng có thể xảy ra trong tương lai.”',
    y: [
      ['Tìm hiểu nguyên nhân thắng lợi, thất bại của quá khứ gắn với nhiệm vụ nhận thức của Sử học.', 1,
        'Nhiệm vụ nhận thức là cung cấp tri thức khoa học, giúp con người hiểu đúng quá khứ.',
        'tìm hiểu ... nhiệm vụ nhận thức', ''],
      ['Rút ra bài học về đoàn kết và giữ gìn chủ quyền thể hiện nhiệm vụ giáo dục của Sử học.', 1,
        'Nhiệm vụ giáo dục hướng tới bồi dưỡng lòng yêu nước, nhân văn và bài học kinh nghiệm cho con người.',
        'bài học ... nhiệm vụ giáo dục', ''],
      ['Nhiệm vụ dự báo cho phép Sử học tiên đoán chính xác tuyệt đối mọi biến cố sẽ xảy ra trong tương lai.', 0,
        'Dự báo của Sử học là nhận diện xu hướng dựa trên quy luật quá khứ, không thể tiên tri chính xác tuyệt đối từng biến cố.',
        'tiên đoán chính xác tuyệt đối',
        'Nhiệm vụ dự báo của Sử học giúp phán đoán những xu hướng vận động có thể xảy ra dựa trên quy luật và kinh nghiệm lịch sử.'],
      ['Khi đã biết rõ quy luật quá khứ, con người chỉ cần lặp lại y nguyên giải pháp cũ là chắc chắn thành công trong mọi hoàn cảnh.', 0,
        'Mỗi thời đại có bối cảnh riêng; cần vận dụng linh hoạt bài học lịch sử chứ không sao chép máy móc.',
        'lặp lại y nguyên ... chắc chắn thành công',
        'Con người cần vận dụng sáng tạo bài học lịch sử cho phù hợp với bối cảnh và điều kiện của hiện tại.']
    ],
    tip: '3 nhiệm vụ Sử học: Nhận thức (hiểu) – Giáo dục (rút bài học) – Dự báo (nhìn xu hướng, không phải bói toán).'
  },
  {
    id: 'DSB1-04', t: 1, cat: 'bo_sung', src: 'Tư liệu biên soạn',
    cut: '“Khi biên soạn lại lịch sử một triều đại, nhà sử học Minh nhận thấy một vị vua nổi tiếng từng có công mở mang bờ cõi nhưng cuối đời cũng mắc sai lầm nghiêm trọng khiến dân chúng khổ cực. Một số ý kiến khuyên Minh chỉ nên chép công lao để giữ hình ảnh đẹp, song Minh quyết định trình bày cả hai mặt kèm chứng cứ xác thực.”',
    y: [
      ['Cách làm của nhà sử học Minh là trái với nguyên tắc cơ bản của Sử học vì làm giảm lòng tự hào dân tộc.', 0,
        'Sử học đòi hỏi khách quan và trung thực; nêu đủ cả công lao lẫn hạn chế mới giúp hiểu đúng lịch sử và rút bài học.',
        'trái với nguyên tắc',
        'Cách làm của nhà sử học Minh thể hiện đúng nguyên tắc khách quan và trung thực của Sử học.'],
      ['Để tăng sức thuyết phục, nhà sử học được phép lược bỏ những hạn chế nếu nhân vật lịch sử có nhiều công lao.', 0,
        'Cố ý che giấu hoặc bóp méo sự kiện là vi phạm nguyên tắc trung thực trong nghiên cứu lịch sử.',
        'được phép lược bỏ',
        'Nhà sử học không được tùy tiện lược bỏ hay xuyên tạc sự kiện, mà phải trình bày toàn diện dựa trên chứng cứ.'],
      ['Việc trình bày cả công lẫn tội dựa trên chứng cứ xác thực thể hiện nguyên tắc khách quan và trung thực.', 1,
        'Khách quan là tôn trọng sự thật vốn có; trung thực là phản ánh đúng chứng cứ, không thiên vị.',
        'chứng cứ xác thực ... khách quan và trung thực', ''],
      ['Nhìn nhận đúng sai lầm của quá khứ nhằm phục vụ lợi ích cộng đồng và sự tiến bộ xã hội gắn với nguyên tắc tiến bộ.', 1,
        'Nguyên tắc tiến bộ yêu cầu nghiên cứu lịch sử hướng tới sự phát triển lành mạnh, nhân văn của xã hội.',
        'lợi ích cộng đồng ... nguyên tắc tiến bộ', '']
    ],
    tip: '3 nguyên tắc: Khách quan (đúng sự thật) – Trung thực (không giấu, không bịa) – Tiến bộ (vì con người).'
  },
  {
    id: 'DSB1-05', t: 1, cat: 'bo_sung', src: 'Tư liệu biên soạn',
    cut: '“Để thực hiện dự án tìm hiểu lịch sử ngôi trường 60 năm tuổi, nhóm học sinh đã kết hợp nhiều nguồn tư liệu: sổ vàng truyền thống và văn bản thành lập trường, những chiếc trống trường đời đầu còn lưu giữ, lời kể của các cựu giáo viên và một số bức ảnh chụp ngày khai giảng thập niên 1970.”',
    y: [
      ['Sổ vàng truyền thống và văn bản thành lập trường thuộc nhóm sử liệu chữ viết.', 1,
        'Các văn bản, sách báo, bia ký, sổ sách ghi bằng chữ đều là sử liệu chữ viết.',
        'sổ vàng, văn bản ... chữ viết', ''],
      ['Chỉ có sử liệu chữ viết mới đáng tin cậy; lời kể của các cựu giáo viên hoàn toàn không có giá trị sử liệu.', 0,
        'Lời kể nhân chứng là sử liệu truyền miệng, rất quý để bổ sung chi tiết đời sống, dù vẫn cần kiểm chứng.',
        'chỉ ... hoàn toàn không có giá trị',
        'Cả sử liệu chữ viết lẫn sử liệu truyền miệng đều có giá trị khi được đối chiếu, kiểm chứng khoa học.'],
      ['Những chiếc trống trường đời đầu là sử liệu hiện vật, phản ánh trực tiếp dấu tích quá khứ.', 1,
        'Hiện vật là những đồ vật, công trình, di tích cụ thể từ quá khứ còn tồn tại.',
        'trống trường ... sử liệu hiện vật', ''],
      ['Các bức ảnh chụp ngày khai giảng thập niên 1970 thuộc nguồn sử liệu hình ảnh (tư liệu nghe nhìn).', 1,
        'Ảnh chụp, phim tài liệu, băng ghi âm là nguồn sử liệu hình ảnh / âm thanh giúp trực quan hóa lịch sử.',
        'ảnh chụp ... sử liệu hình ảnh', '']
    ],
    tip: 'Bốn nguồn quen thuộc: Chữ viết – Hiện vật – Truyền miệng – Hình ảnh/âm thanh. Nguồn nào cũng cần kiểm chứng.'
  },
  {
    id: 'DSB1-06', t: 1, cat: 'bo_sung', src: 'Tư liệu biên soạn',
    cut: '“Trên mạng xã hội lan truyền một đoạn clip ngắn khẳng định một sự kiện lịch sử nổi tiếng chưa từng xảy ra, kèm bức ảnh mờ không ghi nguồn. Trong khi đó, bảo tàng còn lưu bản sắc lệnh gốc có dấu triện đương thời và nhiều cuốn sách chuyên khảo xuất bản sau sự kiện vài chục năm.”',
    y: [
      ['Cuốn sách chuyên khảo xuất bản sau sự kiện vài chục năm là sử liệu sơ cấp (sử liệu gốc).', 0,
        'Sách viết sau sự kiện dựa trên việc tổng hợp, phân tích nguồn gốc là sử liệu thứ cấp.',
        'sau sự kiện vài chục năm ... sơ cấp',
        'Bản sắc lệnh gốc đương thời là sử liệu sơ cấp, còn sách chuyên khảo viết sau sự kiện là sử liệu thứ cấp.'],
      ['Bản sắc lệnh có dấu triện được ban hành đúng thời điểm sự kiện là sử liệu sơ cấp (trực tiếp).', 1,
        'Sử liệu sơ cấp được tạo ra trực tiếp trong thời điểm diễn ra sự kiện hoặc bởi người chứng kiến.',
        'ban hành đúng thời điểm ... sơ cấp', ''],
      ['Khi thấy một bài đăng có nhiều lượt chia sẻ trên mạng xã hội, học sinh có thể tin ngay mà không cần kiểm chứng.', 0,
        'Số lượt chia sẻ không chứng minh độ chính xác; luôn phải đối chiếu nguồn gốc đáng tin cậy.',
        'nhiều lượt chia sẻ ... tin ngay',
        'Khi gặp thông tin lịch sử trên mạng xã hội, học sinh cần kiểm tra nguồn gốc và đối chiếu với tư liệu đáng tin cậy.'],
      ['Để bác bỏ tin giả lịch sử, cần đối chiếu chéo nhiều nguồn tư liệu đáng tin cậy thay vì chỉ dựa vào một trích dẫn rời rạc.', 1,
        'Đối chiếu chéo (so sánh độc lập nhiều nguồn) là bước thiết yếu để xác minh tính xác thực của thông tin.',
        'đối chiếu chéo nhiều nguồn', '']
    ],
    tip: 'Sơ cấp = sinh ra cùng thời sự kiện. Thứ cấp = phân tích lại về sau. Viral ≠ đúng.'
  },
  {
    id: 'DSB1-07', t: 1, cat: 'bo_sung', src: 'Tư liệu biên soạn',
    cut: '“Sau khi tốt nghiệp phổ thông, Lan theo học ngành thiết kế đồ họa, thường xuyên tự đọc sách sử, xem phim tài liệu và đi tham quan bảo tàng để tạo các sản phẩm minh họa về trang phục truyền thống. Nhờ hiểu đúng bối cảnh từng triều đại, sản phẩm của Lan vừa sáng tạo vừa được công chúng đón nhận.”',
    y: [
      ['Trường hợp của Lan cho thấy tri thức lịch sử có thể hỗ trợ thiết thực cho nhiều ngành nghề ngoài lĩnh vực nghiên cứu sử học.', 1,
        'Thiết kế, du lịch, truyền thông, điện ảnh, giáo dục… đều cần vốn hiểu biết lịch sử chính xác.',
        'hỗ trợ thiết thực cho nhiều ngành nghề', ''],
      ['Học tập và khám phá lịch sử chỉ cần thực hiện ở trường phổ thông để phục vụ các kỳ thi.', 0,
        'Khám phá lịch sử là nhu cầu suốt đời giúp mở rộng hiểu biết, thích nghi xã hội và phát triển nghề nghiệp.',
        'chỉ cần ... phục vụ các kỳ thi',
        'Học tập và khám phá lịch sử là quá trình suốt đời, gắn với cả đời sống cá nhân lẫn nhiều nghề nghiệp hiện đại.'],
      ['Việc học thuộc lòng thật nhiều mốc năm tháng mà không hiểu ý nghĩa sự kiện là đủ để làm chủ tri thức lịch sử.', 0,
        'Học lịch sử cần hiểu nguyên nhân, diễn biến, ý nghĩa, biết liên hệ thực tiễn chứ không chỉ ghi nhớ máy móc năm tháng.',
        'học thuộc lòng ... là đủ',
        'Học lịch sử hiệu quả cần hiểu bản chất, liên hệ quá khứ với hiện tại và biết kiểm chứng, vận dụng thông tin.'],
      ['Việc đi bảo tàng, đọc sách và xem phim tài liệu là những hình thức học tập lịch sử suốt đời phù hợp với thời đại ngày nay.', 1,
        'Học lịch sử suốt đời có thể thực hiện qua nhiều kênh đa dạng ngoài lớp học.',
        'nhiều hình thức ... suốt đời', '']
    ],
    tip: 'Học lịch sử không chỉ để thi — nó đi cùng nhiều nghề và theo ta suốt đời.'
  },

  // ───────────────────────── CĐ2: VAI TRÒ CỦA SỬ HỌC (+7 → tổng 8) ─────────────────────────
  {
    id: 'DSB2-01', t: 2, cat: 'bo_sung', src: 'Tư liệu biên soạn',
    cut: '“Một ngôi chùa gỗ hơn 300 năm tuổi bị mối mọt ở phần mái. Ban quản lý thuê chuyên gia sử học và kiến trúc khảo sát kỹ thuật cũ, chỉ thay đúng những cấu kiện đã hỏng bằng gỗ cùng loại theo kiểu dáng ban đầu; đồng thời lập góc giới thiệu lịch sử ngôi chùa bằng mã QR cho khách tham quan.”',
    y: [
      ['Việc khảo sát và thay đúng phần hư hỏng bằng vật liệu cùng loại theo kiểu dáng ban đầu là hoạt động bảo tồn di sản.', 1,
        'Bảo tồn đòi hỏi giữ gìn tối đa yếu tố gốc và tính xác thực (nguyên trạng) của di tích.',
        'giữ kiểu dáng ban đầu ... bảo tồn', ''],
      ['Đặt mã QR giới thiệu lịch sử ngôi chùa nhằm kéo dài tuổi thọ vật lý cho phần mái gỗ.', 0,
        'Mã QR không tác động vật lý lên mái gỗ; nó thuộc hoạt động phát huy giá trị di sản để quảng bá và giáo dục.',
        'kéo dài tuổi thọ vật lý',
        'Đặt mã QR giới thiệu lịch sử ngôi chùa là hoạt động phát huy giá trị di sản, giúp khách hiểu và lan tỏa giá trị văn hóa.'],
      ['Nếu muốn thu hút đông khách hơn, ban quản lý nên phá bỏ hoàn toàn chùa cũ bằng gỗ để xây chùa mới bằng bê tông thật lớn.', 0,
        'Phá bỏ di tích gốc để xây mới làm mất tính nguyên trạng và giá trị lịch sử của di sản.',
        'phá bỏ hoàn toàn ... xây mới bằng bê tông',
        'Trùng tu cần tôn trọng cấu trúc, vật liệu gốc và dựa trên nghiên cứu khoa học thay vì phá bỏ xây mới.'],
      ['Bảo tồn và phát huy giá trị di sản là hai việc tách rời nhau, không thể kết hợp trong cùng một di tích.', 0,
        'Hai hoạt động này gắn bó chặt chẽ: bảo tồn là tiền đề để phát huy bền vững, phát huy tạo nguồn lực cho bảo tồn.',
        'tách rời nhau, không thể kết hợp',
        'Bảo tồn và phát huy giá trị di sản luôn gắn kết, hỗ trợ lẫn nhau để di sản tồn tại bền vững trong đời sống.']
    ],
    tip: 'Giữ xác thực = bảo tồn. Đưa vào đời sống (QR, thuyết minh) = phát huy. Phá đi xây mới = mất di sản.'
  },
  {
    id: 'DSB2-02', t: 2, cat: 'bo_sung', src: 'Tư liệu biên soạn',
    cut: '“Trước khi phục dựng một đoạn cổng thành cổ từng bị phá hủy trong chiến tranh, các nhà sử học phải đối chiếu bản vẽ cũ, ảnh chụp tư liệu, thư tịch và dấu tích nền móng dưới lòng đất. Ngược lại, chính cấu trúc gạch đá và hoa văn tìm thấy ở cổng thành lại giúp làm rõ kỹ thuật xây dựng của thời kỳ đó.”',
    y: [
      ['Sử học cung cấp cơ sở khoa học về niên đại, cấu trúc và giá trị để phục dựng di sản đúng thực tế.', 1,
        'Nhờ đối chiếu tư liệu và dấu tích khảo cổ, công tác bảo tồn mới tránh phục dựng sai lệch.',
        'cơ sở khoa học ... phục dựng', ''],
      ['Di sản văn hóa là nguồn sử liệu quan trọng giúp Sử học nghiên cứu và tái hiện lịch sử.', 1,
        'Cấu trúc gạch đá, hoa văn của cổng thành cung cấp bằng chứng trực tiếp cho nghiên cứu kỹ thuật xây dựng xưa.',
        'nguồn sử liệu ... tái hiện lịch sử', ''],
      ['Giữa Sử học và công tác bảo tồn di sản chỉ có quan hệ một chiều: di sản phục vụ Sử học, còn Sử học không giúp gì cho bảo tồn.', 0,
        'Hai lĩnh vực có mối quan hệ tác động qua lại hai chiều.',
        'chỉ có quan hệ một chiều',
        'Sử học và bảo tồn di sản có mối quan hệ hai chiều, gắn bó và hỗ trợ lẫn nhau.'],
      ['Dựa vào ví dụ trên, việc trùng tu một di tích chỉ cần thợ xây có tay nghề cao mà không cần chuyên gia lịch sử.', 0,
        'Không có nghiên cứu lịch sử, việc trùng tu dễ làm sai niên đại, kiểu dáng và hoa văn gốc.',
        'không cần chuyên gia lịch sử',
        'Trùng tu di tích cần sự phối hợp giữa chuyên gia lịch sử, khảo cổ, kiến trúc và nghệ nhân lành nghề.']
    ],
    tip: 'Sử học ↔ Di sản là đường hai chiều, không bao giờ là một chiều.'
  },
  {
    id: 'DSB2-03', t: 2, cat: 'bo_sung', src: 'Tư liệu biên soạn',
    cut: '“Ở một làng nghề gốm truyền thống, số nghệ nhân lớn tuổi còn nắm giữ kỹ thuật nung gốm cổ đang giảm dần, trong khi thanh niên ít theo nghề. Địa phương đã tổ chức lớp truyền nghề cho học sinh, ghi hình quy trình sản xuất để lưu trữ và đưa trải nghiệm nặn gốm vào hoạt động ngoại khóa.”',
    y: [
      ['Tri thức và kỹ thuật thủ công truyền thống được lưu truyền qua nhiều thế hệ thuộc loại di sản văn hóa vật thể.', 0,
        'Kỹ năng, bí quyết nghề thủ công gắn với con người và truyền dạy qua thực hành là di sản văn hóa phi vật thể.',
        'thuộc loại di sản văn hóa vật thể',
        'Tri thức và kỹ thuật thủ công truyền thống thuộc loại di sản văn hóa phi vật thể (còn sản phẩm gốm cụ thể mang yếu tố vật thể).'],
      ['Việc tổ chức lớp truyền nghề cho thế hệ trẻ góp phần bảo tồn sống động di sản trong cộng đồng.', 1,
        'Di sản phi vật thể chỉ tồn tại lâu dài khi tiếp tục được thực hành và truyền dạy qua các thế hệ.',
        'truyền nghề ... bảo tồn sống động', ''],
      ['Ghi hình quy trình sản xuất giúp lưu giữ tư liệu khi số lượng nghệ nhân lớn tuổi ngày càng giảm.', 1,
        'Lưu trữ số (quay phim, ghi âm, số hóa) hỗ trợ bảo quản thông tin về di sản trước nguy cơ mai một.',
        'ghi hình ... lưu giữ tư liệu', ''],
      ['Chỉ cần cất một vài bình gốm cổ trong tủ kính khóa kín là đã bảo tồn hoàn toàn kỹ thuật làm gốm truyền thống.', 0,
        'Đóng kín hiện vật không giữ được bí quyết, kỹ năng thực hành nằm trong trí nhớ và tay nghề của con người.',
        'chỉ cần cất ... bảo tồn hoàn toàn',
        'Muốn bảo tồn nghề truyền thống phải vừa giữ hiện vật, vừa hỗ trợ nghệ nhân thực hành và truyền dạy cho cộng đồng.']
    ],
    tip: 'Di sản phi vật thể "sống" nhờ người thực hành và truyền dạy, không sống trong tủ kính.'
  },
  {
    id: 'DSB2-04', t: 2, cat: 'bo_sung', src: 'Tư liệu biên soạn',
    cut: '“Nhờ khai thác các câu chuyện lịch sử được kiểm chứng về phố cổ, bến cảng và nếp sống cư dân xưa, một thành phố du lịch đã xây dựng nhiều tuyến tham quan theo chủ đề. Khách du lịch không chỉ chụp ảnh mà còn hiểu sâu hơn về văn hóa địa phương, tạo thêm việc làm và nguồn kinh phí tái đầu tư cho trùng tu di tích.”',
    y: [
      ['Tư liệu cho thấy Sử học cung cấp tri thức và câu chuyện chính xác giúp làm phong phú sản phẩm du lịch.', 1,
        'Tri thức lịch sử là nền tảng để xây dựng thuyết minh, tuyến điểm và trải nghiệm du lịch văn hóa hấp dẫn.',
        'tri thức và câu chuyện chính xác ... du lịch', ''],
      ['Vì là ngành khoa học nghiên cứu quá khứ nên Sử học hoàn toàn không tạo ra giá trị kinh tế cho xã hội.', 0,
        'Thông qua du lịch và công nghiệp văn hóa, tri thức lịch sử góp phần tạo việc làm, thu nhập và phát triển kinh tế địa phương.',
        'hoàn toàn không tạo ra giá trị kinh tế',
        'Sử học góp phần phát triển kinh tế thông qua du lịch di sản và các ngành công nghiệp văn hóa.'],
      ['Nguồn thu từ du lịch có thể quay lại hỗ trợ công tác bảo tồn và trùng tu di tích.', 1,
        'Khai thác hợp lý giúp tạo kinh phí bền vững để duy tu, bảo vệ di sản.',
        'nguồn thu ... hỗ trợ bảo tồn', ''],
      ['Để chuyến tham quan hấp dẫn hơn, hướng dẫn viên có thể tùy tiện bịa thêm truyền thuyết sai lịch sử mà không cần kiểm chứng.', 0,
        'Hướng dẫn viên cần tôn trọng tính chính xác lịch sử; nếu kể truyền thuyết dân gian phải nói rõ đó là truyền thuyết.',
        'tùy tiện bịa thêm',
        'Hoạt động thuyết minh du lịch cần dựa trên tri thức lịch sử đáng tin cậy và phân biệt rõ sự thật với truyền thuyết.']
    ],
    tip: 'Sử học ↔ Du lịch: Sử học làm du lịch sâu sắc hơn; du lịch giúp nuôi sống di sản.'
  },
  {
    id: 'DSB2-05', t: 2, cat: 'bo_sung', src: 'Tư liệu biên soạn',
    cut: '“Vào mùa cao điểm, một khu di tích nổi tiếng đón lượng khách vượt xa sức chứa. Xuất hiện tình trạng du khách xả rác, khắc tên lên vách đá cổ và một số gian hàng bày bán ồn ào làm mất vẻ trang nghiêm. Chính quyền sau đó phải giới hạn lượng khách theo khung giờ và tăng cường biển nhắc nhở.”',
    y: [
      ['Số lượng khách du lịch càng đông vô hạn thì di sản càng được bảo tồn tốt hơn.', 0,
        'Quá tải khách du lịch gây xuống cấp, hư hại vật lý và làm biến dạng không gian văn hóa của di tích.',
        'càng đông vô hạn ... càng tốt',
        'Cần kiểm soát lượng khách phù hợp với sức chứa để vừa phát triển du lịch vừa bảo vệ di sản.'],
      ['Hành vi khắc tên lên vách đá cổ xâm hại trực tiếp đến tính nguyên trạng của di sản.', 1,
        'Mọi hành động viết, vẽ, khắc, bẻ phá đều làm hư hại không thể phục hồi yếu tố gốc của di tích.',
        'khắc tên ... xâm hại ... nguyên trạng', ''],
      ['Việc giới hạn lượng khách theo khung giờ là biểu hiện của tư duy chống lại hoàn toàn ngành du lịch.', 0,
        'Điều tiết lượng khách là giải pháp phát triển du lịch bền vững nhằm bảo vệ di sản cho thế hệ tương lai.',
        'chống lại hoàn toàn',
        'Giới hạn lượng khách theo khung giờ là giải pháp hướng tới du lịch bền vững, hài hòa giữa khai thác và bảo tồn.'],
      ['Phát triển du lịch bền vững đòi hỏi cân bằng giữa lợi ích kinh tế trước mắt và bảo vệ di sản lâu dài.', 1,
        'Đây là nguyên tắc cốt lõi khi khai thác tài nguyên di sản phục vụ du lịch.',
        'cân bằng ... kinh tế ... lâu dài', '']
    ],
    tip: 'Quá tải khách = hại di sản. Giới hạn giờ tham quan = bảo vệ bền vững, không phải cấm du lịch.'
  },
  {
    id: 'DSB2-06', t: 2, cat: 'bo_sung', src: 'Tư liệu biên soạn',
    cut: '“Những năm gần đây, nhiều nhóm sáng tạo trẻ Việt Nam đưa chất liệu lịch sử và văn hóa truyền thống vào truyện tranh, trò chơi điện tử, phim hoạt hình và thiết kế cổ phục. Các sản phẩm này giúp người trẻ yêu thích tìm hiểu lịch sử hơn, đồng thời mở ra hướng kinh doanh mới trong các ngành công nghiệp văn hóa.”',
    y: [
      ['Tri thức lịch sử là một nguồn chất liệu phong phú cho các ngành công nghiệp văn hóa sáng tạo.', 1,
        'Điện ảnh, truyện tranh, trò chơi, thời trang… đều có thể khai thác đề tài, nhân vật, bối cảnh lịch sử.',
        'nguồn chất liệu ... công nghiệp văn hóa', ''],
      ['Các sản phẩm như trò chơi điện tử hay phim hoạt hình có thể góp phần khơi gợi hứng thú tìm hiểu lịch sử ở người trẻ.', 1,
        'Cách tiếp cận sinh động, gần gũi giúp đưa lịch sử đến gần hơn với thanh thiếu niên.',
        'khơi gợi hứng thú', ''],
      ['Các ngành công nghiệp văn hóa có thể góp phần quảng bá hình ảnh đất nước và tạo ra giá trị kinh tế.', 1,
        'Sản phẩm văn hóa có sức lan tỏa rộng giúp nâng cao sức mạnh mềm quốc gia và tạo nguồn thu.',
        'quảng bá ... giá trị kinh tế', ''],
      ['Vì là sản phẩm nghệ thuật nên nhà làm phim được quyền xuyên tạc hoàn toàn bản chất các sự kiện lịch sử có thật.', 0,
        'Nghệ thuật có thể sáng tạo chi tiết phụ hoặc cách kể chuyện, nhưng không được bóp méo bản chất lịch sử và làm sai lệch nhận thức cộng đồng.',
        'xuyên tạc hoàn toàn bản chất',
        'Khi sáng tạo tác phẩm lấy cảm hứng lịch sử, tác giả có thể hư cấu hợp lý chi tiết phụ nhưng cần tôn trọng các sự kiện và giá trị lịch sử cốt lõi.']
    ],
    tip: 'Công nghiệp văn hóa = sáng tạo trên nền lịch sử; hư cấu chi tiết khác với xuyên tạc sự thật.'
  },
  {
    id: 'DSB2-07', t: 2, cat: 'bo_sung', src: 'Tư liệu biên soạn',
    cut: '“Nhờ công nghệ quét 3D và thực tế ảo, nhiều bảo tàng đã xây dựng không gian tham quan trực tuyến để học sinh vùng xa có thể quan sát từng hoa văn của hiện vật cổ. Tuy vậy, các nhà quản lý vẫn khẳng định công tác bảo quản hiện vật gốc và giữ gìn bản sắc khi hội nhập là nhiệm vụ không thể thay thế.”',
    y: [
      ['Việc tạo bản quét 3D đã thay thế hoàn toàn sự cần thiết của việc bảo quản hiện vật gốc ngoài đời thực.', 0,
        'Bản số hóa giúp lưu hồ sơ và phổ biến kiến thức, nhưng không thể thay thế giá trị nguyên gốc của hiện vật thật.',
        'thay thế hoàn toàn ... hiện vật gốc',
        'Bản quét 3D là công cụ hỗ trợ bảo quản tư liệu và lan tỏa di sản, không thể thay thế việc gìn giữ hiện vật gốc.'],
      ['Trong bối cảnh toàn cầu hóa, mọi quốc gia nên xóa bỏ di sản bản địa để tiếp nhận hoàn toàn văn hóa bên ngoài.', 0,
        'Hội nhập quốc tế đòi hỏi giao lưu có chọn lọc, giữ gìn bản sắc văn hóa dân tộc thay vì hòa tan.',
        'xóa bỏ ... tiếp nhận hoàn toàn',
        'Trong toàn cầu hóa, các quốc gia cần giữ gìn và phát huy bản sắc di sản dân tộc song song với giao lưu văn hóa.'],
      ['Công nghệ số mở rộng cơ hội tiếp cận di sản cho học sinh ở xa và người ít điều kiện đi lại.', 1,
        'Bảo tàng số và tham quan trực tuyến thu hẹp khoảng cách địa lý trong tiếp cận văn hóa.',
        'công nghệ số ... mở rộng cơ hội', ''],
      ['Học sinh có thể góp phần bảo vệ di sản bằng việc ứng xử văn minh khi tham quan và chia sẻ thông tin chính xác về di tích.', 1,
        'Đây là những hành động thiết thực, vừa sức của học sinh trong cả đời thực lẫn trên môi trường mạng.',
        'ứng xử văn minh ... chia sẻ thông tin chính xác', '']
    ],
    tip: 'Số hóa hỗ trợ chứ không thay thế bản gốc; hội nhập là giữ bản sắc chứ không hòa tan.'
  },

  // ───────────────────────── CĐ3: VĂN MINH CỔ - TRUNG ĐẠI (+7 → tổng 10; 3 câu mở rộng) ─────────────────────────
  {
    id: 'DSB3-01', t: 3, cat: 'bo_sung', src: 'Tư liệu biên soạn',
    cut: '“Từ khi xuất hiện trên Trái Đất, con người đã tạo ra công cụ lao động, tín ngưỡng và nghệ thuật sơ khai để thích nghi với tự nhiên. Về sau, tại các vùng châu thổ sông Nin, sông Ấn, sông Hằng, sông Hoàng Hà, khi xã hội phân hóa, nhà nước hình thành và chữ viết ra đời, loài người bước sang thời kỳ văn minh.”',
    y: [
      ['Con người thời nguyên thủy đã bước vào thời kỳ văn minh ngay khi biết chế tạo công cụ bằng đá.', 0,
        'Người nguyên thủy mới có văn hóa; phải khi có nhà nước và chữ viết mới bước vào thời kỳ văn minh.',
        'ngay khi biết chế tạo công cụ bằng đá',
        'Con người thời nguyên thủy đã có văn hóa, nhưng phải đến khi xuất hiện nhà nước và chữ viết mới bước vào thời kỳ văn minh.'],
      ['Nhà nước và chữ viết là những dấu hiệu cơ bản đánh dấu sự xuất hiện của các nền văn minh cổ đại.', 1,
        'Đây là tiêu chí cốt lõi phân biệt thời kỳ văn minh với giai đoạn nguyên thủy trước đó.',
        'nhà nước và chữ viết ... dấu hiệu cơ bản', ''],
      ['Văn minh xuất hiện sớm hơn văn hóa và tách biệt hoàn toàn với những giá trị thời nguyên thủy.', 0,
        'Văn hóa có trước cùng với sự xuất hiện của con người; văn minh là trạng thái phát triển cao nảy sinh trên nền tảng văn hóa.',
        'xuất hiện sớm hơn ... tách biệt hoàn toàn',
        'Văn hóa có từ khi con người xuất hiện, còn văn minh là bước phát triển cao hơn được xây dựng trên cơ sở văn hóa.'],
      ['Nhiều nền văn minh cổ đại phương Đông đều hình thành trên lưu vực các dòng sông lớn.', 1,
        'Sông Nin, sông Ấn, sông Hằng, sông Hoàng Hà bồi đắp phù sa và cung cấp nước thuận lợi cho nông nghiệp.',
        'phương Đông ... lưu vực các dòng sông lớn', '']
    ],
    tip: 'Văn hóa có từ đầu; văn minh đợi NHÀ NƯỚC + CHỮ VIẾT. Phương Đông cổ đại gắn với sông lớn.'
  },
  {
    id: 'DSB3-02', t: 3, cat: 'bo_sung', src: 'Tư liệu biên soạn',
    cut: '“Cư dân Ai Cập cổ đại sáng tạo ra chữ tượng hình, khắc trên đá hoặc viết trên giấy làm từ thân cây pa-pi-rút mọc ven sông Nin. Họ cũng xây dựng nhiều kim tự tháp khổng lồ bằng hàng triệu khối đá nặng để làm lăng mộ cho các pha-ra-ông, thể hiện quyền lực tối cao của nhà nước và trình độ kỹ thuật ấn tượng.”',
    y: [
      ['Chữ tượng hình và giấy pa-pi-rút là những thành tựu tiêu biểu của văn minh Ai Cập cổ đại.', 1,
        'Người Ai Cập dùng cây pa-pi-rút ven sông Nin để tạo chất liệu viết chữ tượng hình.',
        'chữ tượng hình ... giấy pa-pi-rút', ''],
      ['Kim tự tháp Ai Cập được xây dựng chủ yếu làm nơi ở hằng ngày và chợ giao thương cho người dân thường.', 0,
        'Kim tự tháp là lăng mộ của các pha-ra-ông (vua Ai Cập cổ đại), không phải nhà ở hay chợ của dân thường.',
        'nơi ở hằng ngày và chợ',
        'Kim tự tháp Ai Cập được xây dựng làm lăng mộ của các pha-ra-ông, thể hiện quyền lực nhà nước chuyên chế.'],
      ['Quy mô đồ sộ của các kim tự tháp phản ánh trình độ tổ chức, toán học và kỹ thuật xây dựng cao của người Ai Cập cổ đại.', 1,
        'Tính toán, vận chuyển và xếp hàng triệu khối đá lớn đòi hỏi tri thức hình học và năng lực tổ chức rất cao.',
        'trình độ tổ chức, toán học và kỹ thuật', ''],
      ['Giấy pa-pi-rút của Ai Cập được chế tạo bằng kỹ thuật nghiền vỏ cây, vải cũ và lưới đánh cá của Thái Luân.', 0,
        'Kỹ thuật dùng vỏ cây, giẻ rách, lưới cũ là phát minh làm giấy của Thái Luân ở Trung Hoa cổ đại (TK II), khác với pa-pi-rút Ai Cập.',
        'Thái Luân',
        'Giấy pa-pi-rút của Ai Cập làm từ thân cây pa-pi-rút ven sông Nin; còn kỹ thuật làm giấy của Thái Luân thuộc văn minh Trung Hoa.']
    ],
    tip: 'Ai Cập: pa-pi-rút + lăng mộ kim tự tháp. Trung Hoa: giấy Thái Luân.'
  },
  {
    id: 'DSB3-03', t: 3, cat: 'bo_sung', src: 'Tư liệu biên soạn',
    cut: '“Nhờ tục ướp xác người chết kéo dài hàng nghìn năm, người Ai Cập cổ đại tích lũy được nhiều hiểu biết về cấu tạo cơ thể người và các loại thảo dược, nhựa thơm dùng để bảo quản thi thể. Trong toán học, họ sớm biết dùng hệ thập phân sơ khai và tính diện tích các hình cơ bản phục vụ đời sống.”',
    y: [
      ['Kỹ thuật ướp xác góp phần thúc đẩy sự phát triển của tri thức giải phẫu và y học ở Ai Cập cổ đại.', 1,
        'Quá trình ướp xác giúp thầy thuốc Ai Cập hiểu rõ nhiều cơ quan nội tạng và chất bảo quản.',
        'ướp xác ... giải phẫu và y học', ''],
      ['Các thành tựu y học và toán học của Ai Cập cổ đại nảy sinh gắn liền với tín ngưỡng và nhu cầu sản xuất, đời sống.', 1,
        'Tín ngưỡng bất tử dẫn đến ướp xác; đo ruộng đất và xây dựng thúc đẩy toán học.',
        'tín ngưỡng và nhu cầu ... đời sống', ''],
      ['Người Ai Cập cổ đại chỉ quan tâm tới chữ viết mà hoàn toàn không có hiểu biết nào về toán học hay y học.', 0,
        'Họ có thành tựu sớm và nổi bật về cả toán học (hệ thập phân, hình học) lẫn y học (ướp xác, thảo dược).',
        'hoàn toàn không có hiểu biết',
        'Người Ai Cập cổ đại đạt nhiều thành tựu sớm về cả chữ viết, toán học, thiên văn lẫn y học.'],
      ['Kỹ thuật ướp xác của Ai Cập cổ đại chứng minh họ đã có đầy đủ máy móc y tế hiện đại như ngày nay.', 0,
        'Họ dùng dụng cụ thủ công, thảo dược, nhựa thơm và muối khoáng; không có thiết bị y tế hiện đại.',
        'máy móc y tế hiện đại',
        'Người Ai Cập cổ đại thực hiện ướp xác bằng kinh nghiệm, dụng cụ thủ công, muối và thảo dược tự nhiên.']
    ],
    tip: 'Ướp xác → hiểu cơ thể → y học (bằng thảo dược thủ công, không phải máy hiện đại).'
  },
  {
    id: 'DSB3-04', t: 3, cat: 'bo_sung', src: 'Tư liệu biên soạn',
    cut: '“Trên cơ sở chữ viết cổ sớm xuất hiện ở vùng lưu vực sông Ấn, cư dân Ấn Độ dần phát triển chữ Bra-mi và hoàn thiện chữ Phạn (Xan-xkrít). Bằng chữ Phạn, nhiều tác phẩm văn học lớn như hai bộ sử thi Ma-ha-bha-ra-ta và Ra-ma-y-a-na được lưu truyền, đồng thời theo chân thương nhân và nhà sư lan tỏa sang nhiều nước Đông Nam Á.”',
    y: [
      ['Chữ Phạn của Ấn Độ cổ đại được sáng tạo hoàn toàn trên cơ sở chữ tượng hình Ai Cập.', 0,
        'Chữ Phạn phát triển trên cơ sở hệ thống chữ viết cổ tại Ấn Độ (qua chữ Bra-mi), không phải từ chữ tượng hình Ai Cập.',
        'hoàn toàn trên cơ sở chữ tượng hình Ai Cập',
        'Chữ Phạn (Xan-xkrít) là chữ viết cổ điển của Ấn Độ, phát triển từ truyền thống chữ viết bản địa qua chữ Bra-mi.'],
      ['Ma-ha-bha-ra-ta và Ra-ma-y-a-na là hai bộ sử thi nổi tiếng của văn học Ấn Độ cổ đại.', 1,
        'Hai bộ sử thi này phản ánh sâu sắc đời sống xã hội, tư tưởng và tín ngưỡng Ấn Độ xưa.',
        'hai bộ sử thi nổi tiếng', ''],
      ['Văn học và chữ viết Ấn Độ không chỉ phát triển trong nước mà còn ảnh hưởng sâu rộng tới nhiều quốc gia Đông Nam Á.', 1,
        'Nhiều nước Đông Nam Á đã tiếp nhận chữ Phạn và sáng tạo các phiên bản nghệ thuật từ sử thi Ấn Độ.',
        'ảnh hưởng sâu rộng ... Đông Nam Á', ''],
      ['Quá trình lan tỏa văn minh Ấn Độ sang Đông Nam Á gắn liền với hoạt động giao thương và truyền bá tôn giáo.', 1,
        'Tư liệu chỉ rõ chữ viết và tác phẩm đi theo chân thương nhân và nhà sư.',
        'giao thương và truyền bá tôn giáo', '']
    ],
    tip: 'Ấn Độ: chữ Phạn + 2 sử thi lớn (Ma-ha-bha-ra-ta, Ra-ma-y-a-na), lan sang Đông Nam Á nhờ thương nhân & nhà sư.'
  },
  {
    id: 'DSB3-05', t: 3, cat: 'mo_rong', src: 'Tư liệu biên soạn',
    cut: '“Trung Hoa thời cổ - trung đại đóng góp cho nhân loại bốn phát minh kỹ thuật lớn: kỹ thuật làm giấy, kỹ thuật in, la bàn và thuốc súng. Về sau, các phát minh này truyền sang thế giới Ả Rập rồi tới châu Âu, góp phần thúc đẩy in ấn tri thức, hàng hải viễn dương và làm biến đổi nghệ thuật quân sự.”',
    y: [
      ['Kỹ thuật làm giấy, kỹ thuật in, la bàn và thuốc súng là bốn phát minh lớn của văn minh Trung Hoa cổ - trung đại.', 1,
        'Đây là “Tứ đại phát minh” nổi tiếng có ảnh hưởng rộng lớn đến tiến trình lịch sử thế giới.',
        'bốn phát minh lớn ... Trung Hoa', ''],
      ['Trong bốn phát minh trên, thuốc súng có vai trò chủ yếu giúp định hướng tàu thuyền khi đi biển xa.', 0,
        'Phát minh dùng định hướng trên biển là la bàn; thuốc súng được ứng dụng trong pháo hoa và quân sự.',
        'thuốc súng ... định hướng tàu thuyền',
        'Trong bốn phát minh trên, la bàn giúp định hướng hàng hải; còn thuốc súng tác động lớn đến kỹ thuật quân sự.'],
      ['Các phát minh kỹ thuật của Trung Hoa không chỉ bó hẹp trong lãnh thổ nước này mà còn lan tỏa sang phương Tây qua người Ả Rập.', 1,
        'Theo tư liệu, các phát minh truyền sang thế giới Ả Rập rồi tới châu Âu, góp phần thay đổi nhiều lĩnh vực trên thế giới.',
        'lan tỏa sang phương Tây qua người Ả Rập', ''],
      ['Thành tựu làm giấy và kỹ thuật in đã góp phần quan trọng vào việc lưu giữ và phổ biến tri thức nhân loại.', 1,
        'Giấy nhẹ, dễ viết hơn thẻ tre, lụa; kỹ thuật in giúp nhân bản sách nhanh chóng và rộng rãi.',
        'lưu giữ và phổ biến tri thức', '']
    ],
    tip: 'Tứ đại phát minh Trung Hoa: Giấy – In (tri thức), La bàn (hàng hải), Thuốc súng (quân sự).'
  },
  {
    id: 'DSB3-06', t: 3, cat: 'mo_rong', src: 'Tư liệu biên soạn',
    cut: '“Ở thành bang A-ten (Hy Lạp cổ đại) thế kỷ V TCN, công dân nam tự do được trực tiếp tham gia Đại hội công dân để thảo luận và bỏ phiếu quyết định nhiều vấn đề lớn của nhà nước. Tuy vậy, phụ nữ, nô lệ và người ngoại kiều chiếm phần đông cư dân lại không có quyền tham gia bầu cử.”',
    y: [
      ['Nền dân chủ A-ten cổ đại cho phép mọi cư dân sống trong thành bang, kể cả phụ nữ và nô lệ, đều có quyền bầu cử bình đẳng.', 0,
        'Phụ nữ, nô lệ và người ngoại kiều không có quyền công dân nên bị loại khỏi quyền bầu cử ở A-ten.',
        'mọi cư dân ... kể cả phụ nữ và nô lệ',
        'Nền dân chủ A-ten cổ đại chỉ trao quyền tham gia chính trị trực tiếp cho công dân nam tự do; phụ nữ, nô lệ và ngoại kiều không có quyền bầu cử.'],
      ['Thể chế dân chủ của A-ten thời cổ đại hoàn toàn giống với nền dân chủ hiện đại ngày nay.', 0,
        'Nền dân chủ A-ten còn mang tính chất chiếm hữu nô lệ và hạn chế đối tượng tham gia, khác xa dân chủ phổ thông hiện đại.',
        'hoàn toàn giống',
        'Nền dân chủ A-ten đặt nền móng lịch sử cho tư tưởng dân chủ nhưng vẫn có hạn chế lớn so với dân chủ hiện đại.'],
      ['Hình thức tham gia trực tiếp của công dân nam tự do vào Đại hội công dân là điểm tiến bộ đáng chú ý của A-ten cổ đại.', 1,
        'So với nhiều nền quân chủ chuyên chế cùng thời, quyền thảo luận và bỏ phiếu của công dân là bước tiến lớn.',
        'tham gia trực tiếp ... điểm tiến bộ', ''],
      ['Phụ nữ và người ngoại kiều ở A-ten chiếm số ít và được ưu tiên nắm mọi chức vụ lãnh đạo nhà nước.', 0,
        'Tư liệu nêu rõ phụ nữ, nô lệ và ngoại kiều chiếm phần đông cư dân và không có quyền tham gia bầu cử.',
        'chiếm số ít ... nắm mọi chức vụ',
        'Phụ nữ, nô lệ và ngoại kiều chiếm phần đông dân cư ở A-ten nhưng không có quyền công dân và không được bầu cử.']
    ],
    tip: 'Dân chủ A-ten tiến bộ so với đương thời nhưng chỉ dành cho CÔNG DÂN NAM TỰ DO.'
  },
  {
    id: 'DSB3-07', t: 3, cat: 'mo_rong', src: 'Tư liệu biên soạn',
    cut: '“Văn minh La Mã cổ đại để lại nhiều di sản bền vững cho phương Tây và thế giới: hệ chữ cái La-tinh, lịch Giu-li-an, hệ thống luật pháp thành văn, những tuyến đường lát đá, cống dẫn nước bằng vòm cuốn và Đấu trường Cô-li-dê hùng vĩ ở trung tâm Rô-ma.”',
    y: [
      ['Hệ chữ cái La-tinh và luật La Mã là những di sản có ảnh hưởng lâu dài đối với thế giới phương Tây và nhân loại.', 1,
        'Chữ La-tinh là nền tảng của nhiều ngôn ngữ ngày nay (kể cả chữ Quốc ngữ Việt Nam); luật La Mã đặt cơ sở cho nhiều nguyên tắc pháp lý hiện đại.',
        'chữ cái La-tinh và luật La Mã', ''],
      ['Đấu trường Cô-li-dê ở Rô-ma được người La Mã xây dựng để làm lăng mộ chôn cất các pha-ra-ông.', 0,
        'Pha-ra-ông và lăng mộ kim tự tháp thuộc Ai Cập; Đấu trường Cô-li-dê là công trình biểu diễn công cộng ở La Mã.',
        'lăng mộ chôn cất các pha-ra-ông',
        'Đấu trường Cô-li-dê là công trình kiến trúc công cộng nổi tiếng của La Mã cổ đại, dùng tổ chức các cuộc thi đấu và biểu diễn.'],
      ['Lịch Giu-li-an do người La Mã ban hành chỉ phục vụ việc giải trí trong đấu trường, không liên quan gì tới lịch pháp hiện đại.', 0,
        'Lịch Giu-li-an (do Xê-da ban hành năm 46 TCN) là cơ sở quan trọng phát triển thành Dương lịch dùng rộng rãi ngày nay.',
        'không liên quan gì tới lịch pháp hiện đại',
        'Lịch Giu-li-an của La Mã cổ đại là tiền thân quan trọng của hệ thống Dương lịch hiện đại.'],
      ['Hệ thống đường lát đá và cống dẫn nước cho thấy trình độ quy hoạch đô thị và kỹ thuật xây dựng cao của La Mã cổ đại.', 1,
        'Kiến trúc vòm cuốn, đường sá và cấp thoát nước giúp kết nối đế chế rộng lớn và phục vụ sinh hoạt đô thị.',
        'đường lát đá và cống dẫn nước', '']
    ],
    tip: 'La Mã: chữ La-tinh – lịch Giu-li-an – luật pháp – Cô-li-dê – đường đá & cống vòm.'
  },

  // ───────────────────────── CĐ4: CÁCH MẠNG CÔNG NGHIỆP (+3 → tổng 12) ─────────────────────────
  {
    id: 'DSB4-01', t: 4, cat: 'bo_sung', src: 'Tư liệu biên soạn',
    cut: '“Cuộc cách mạng công nghiệp lần thứ nhất khởi phát ở Anh vào giữa thế kỷ XVIII, bắt đầu từ ngành dệt với phát minh máy kéo sợi Gien-ni (1764). Đến năm 1784, Giêm Oát hoàn thiện máy hơi nước, mở đường cho máy móc thay thế sức nước, sức gió; sang đầu thế kỷ XIX, tàu thủy và đầu máy xe lửa chạy bằng hơi nước lần lượt xuất hiện.”',
    y: [
      ['Cuộc cách mạng công nghiệp lần thứ nhất bắt đầu vào đầu thế kỷ XIX từ ngành điện lực ở nước Mỹ.', 0,
        'Lần thứ nhất bắt đầu giữa thế kỷ XVIII ở Anh từ ngành dệt; ngành điện lực và Mỹ nổi bật ở lần thứ hai cuối thế kỷ XIX.',
        'đầu thế kỷ XIX ... điện lực ... Mỹ',
        'Cuộc cách mạng công nghiệp lần thứ nhất bắt đầu giữa thế kỷ XVIII ở nước Anh, khởi nguồn từ ngành dệt.'],
      ['Máy kéo sợi Gien-ni (1764) ra đời trước khi Giêm Oát hoàn thiện máy hơi nước (1784).', 1,
        'So mốc thời gian: 1764 sớm hơn 1784 đúng 20 năm.',
        '1764 ... trước ... 1784', ''],
      ['Tàu thủy và đầu máy xe lửa chạy bằng hơi nước đầu thế kỷ XIX là thành tựu của động cơ đốt trong.', 0,
        'Cả hai chạy bằng năng lượng hơi nước; động cơ đốt trong gắn với ô tô, máy bay ở lần thứ hai.',
        'động cơ đốt trong',
        'Tàu thủy và đầu máy xe lửa đầu thế kỷ XIX sử dụng động cơ hơi nước, thuộc thành tựu của CMCN lần thứ nhất.'],
      ['Máy hơi nước giúp nhiều nhà máy không còn phụ thuộc hoàn toàn vào sức nước hay sức gió tự nhiên.', 1,
        'Nguồn động lực ổn định từ hơi nước giúp mở rộng quy mô sản xuất và đặt nhà máy ở nhiều nơi thuận lợi.',
        'không còn phụ thuộc ... sức nước, sức gió', '']
    ],
    tip: 'Anh – giữa XVIII – dệt (Gien-ni 1764) – hơi nước (1784) – tàu/xe lửa hơi nước (đầu XIX).'
  },
  {
    id: 'DSB4-02', t: 4, cat: 'bo_sung', src: 'Tư liệu biên soạn',
    cut: '“Các cuộc cách mạng công nghiệp thời cận đại tạo ra khối lượng của cải khổng lồ, thúc đẩy đô thị hóa, hình thành giai cấp tư sản và giai cấp vô sản, đồng thời mở rộng giao lưu văn hóa toàn cầu. Tuy nhiên, mặt trái cũng xuất hiện rõ nét: tình trạng lao động cực nhọc của phụ nữ và trẻ em trong hầm mỏ, ô nhiễm khói than đô thị và cuộc chạy đua tranh giành thuộc địa giữa các nước tư bản.”',
    y: [
      ['Các cuộc cách mạng công nghiệp thời cận đại tác động đến cả kinh tế, xã hội lẫn văn hóa.', 1,
        'Tư liệu nêu của cải vật chất (kinh tế), giai cấp và đô thị (xã hội), giao lưu toàn cầu (văn hóa).',
        'kinh tế, xã hội lẫn văn hóa', ''],
      ['Sự ra đời của giai cấp tư sản và giai cấp vô sản là biến đổi tiêu biểu về mặt xã hội thời cận đại.', 1,
        'Công nghiệp hóa hình thành hai lực lượng xã hội cơ bản mới là tư sản (chủ xưởng) và vô sản (công nhân).',
        'tư sản ... vô sản ... xã hội', ''],
      ['Nhờ có máy móc hiện đại, thời cận đại hoàn toàn chấm dứt tình trạng ô nhiễm môi trường và bóc lột lao động trẻ em.', 0,
        'Trái lại, máy móc chạy than đá và chạy theo lợi nhuận làm gia tăng ô nhiễm và tình trạng bóc lột phụ nữ, trẻ em.',
        'hoàn toàn chấm dứt',
        'Trong các cuộc CMCN thời cận đại, ô nhiễm khói than và tình trạng lao động cực nhọc của phụ nữ, trẻ em diễn ra nghiêm trọng.'],
      ['Cách mạng công nghiệp thời cận đại chỉ mang lại lợi ích tích cực, không gây ra bất kỳ hệ quả tiêu cực nào về môi trường hay quan hệ quốc tế.', 0,
        'Tác động luôn có hai mặt: bên cạnh tăng trưởng còn có ô nhiễm, bất bình đẳng và tranh giành thuộc địa.',
        'chỉ mang lại ... không gây ra bất kỳ',
        'CMCN thời cận đại mang lại tác động hai mặt: vừa thúc đẩy sản xuất, giao lưu văn hóa vừa gây ô nhiễm, phân hóa xã hội và tranh giành thuộc địa.']
    ],
    tip: 'CMCN luôn HAI MẶT: tăng năng suất + kết nối ↔ ô nhiễm + bóc lột + tranh giành thuộc địa.'
  },
  {
    id: 'DSB4-03', t: 4, cat: 'bo_sung', src: 'Tư liệu biên soạn',
    cut: '“Từ nửa sau thế kỷ XX, máy tính điện tử, tự động hóa và mạng Internet của cách mạng công nghiệp lần thứ ba làm thay đổi sâu sắc cách làm việc và học tập của con người. Sang đầu thế kỷ XXI, cách mạng công nghiệp lần thứ tư kết nối trí tuệ nhân tạo (AI), Internet vạn vật (IoT), dữ liệu lớn và công nghệ sinh học, mở ra cơ hội mới song cũng đặt ra thách thức về an ninh mạng, tin giả và nguy cơ mất một số việc làm giản đơn.”',
    y: [
      ['Mạng Internet, dữ liệu lớn và công nghệ sinh học giúp mở rộng khả năng học trực tuyến, chẩn đoán y tế và kết nối toàn cầu.', 1,
        'Đây là những tác động tích cực rõ nét của hai cuộc CMCN thời hiện đại đối với giáo dục, y tế và đời sống.',
        'học trực tuyến ... y tế ... kết nối', ''],
      ['Cuộc cách mạng công nghiệp lần thứ tư khởi phát từ giữa thế kỷ XIX cùng với sự ra đời của bóng đèn sợi đốt.', 0,
        'Bóng đèn sợi đốt cuối thế kỷ XIX thuộc lần thứ hai; cách mạng công nghiệp lần thứ tư diễn ra từ đầu thế kỷ XXI.',
        'giữa thế kỷ XIX ... bóng đèn sợi đốt',
        'Cách mạng công nghiệp lần thứ tư bắt đầu từ đầu thế kỷ XXI; bóng đèn sợi đốt là thành tựu của lần thứ hai cuối thế kỷ XIX.'],
      ['Cách mạng công nghiệp thời hiện đại vừa tạo nhiều cơ hội mới, vừa đặt ra thách thức về an ninh thông tin và việc làm.', 1,
        'Công nghệ hiện đại nâng cao năng suất nhưng cũng kéo theo nguy cơ rò rỉ dữ liệu, tin giả và thay thế lao động lặp lại.',
        'cơ hội mới ... thách thức ... an ninh thông tin', ''],
      ['Mọi người lao động đều chắc chắn bị thất nghiệp ngay lập tức trong cuộc cách mạng công nghiệp lần thứ tư.', 0,
        'Chỉ một số công việc giản đơn, lặp lại có nguy cơ bị thay thế; đồng thời nhiều ngành nghề sáng tạo và công nghệ mới cũng xuất hiện.',
        'mọi người ... chắc chắn bị thất nghiệp ngay lập tức',
        'CMCN 4.0 có thể thay thế một số công việc giản đơn, nhưng đồng thời tạo ra nhiều việc làm mới đòi hỏi kỹ năng số và sáng tạo.']
    ],
    tip: 'Lần 3: nửa sau XX (Cánh Diều ghi ~những năm 40) – máy tính, Internet. Lần 4: đầu XXI – AI, IoT, dữ liệu lớn, sinh học.'
  },

  // ───────────────────────── CĐ5: VĂN MINH ĐÔNG NAM Á (+5 → tổng 10) ─────────────────────────
  {
    id: 'DSB5-01', t: 5, cat: 'bo_sung', src: 'Tư liệu biên soạn',
    cut: '“Đông Nam Á có khí hậu nhiệt đới ẩm gió mùa, nhiều con sông lớn bồi đắp đồng bằng màu mỡ, thuận lợi cho nghề trồng lúa nước. Khu vực này còn nằm trên tuyến đường hàng hải huyết mạch nối Ấn Độ Dương với Thái Bình Dương, giữa hai trung tâm văn minh lớn là Ấn Độ và Trung Hoa.”',
    y: [
      ['Điều kiện tự nhiên nhiệt đới ẩm gió mùa và hệ thống sông lớn tạo nền tảng cho kinh tế nông nghiệp lúa nước ở Đông Nam Á.', 1,
        'Nhiệt ẩm dồi dào, mưa nhiều và đất phù sa màu mỡ rất thích hợp để trồng lúa nước.',
        'nhiệt đới ẩm ... lúa nước', ''],
      ['Do địa hình bị chia cắt hoàn toàn, Đông Nam Á cổ đại không thể giao lưu với bất kỳ nền văn minh nào bên ngoài.', 0,
        'Ngược lại, vị trí ngã tư đường biển giúp Đông Nam Á sớm giao thương, tiếp xúc với Ấn Độ, Trung Hoa và sau này là phương Tây.',
        'chia cắt hoàn toàn ... không thể giao lưu',
        'Nhờ nằm trên tuyến hàng hải huyết mạch, Đông Nam Á sớm giao lưu rộng rãi với văn minh Ấn Độ và Trung Hoa.'],
      ['Vị trí địa lý tiếp giáp tuyến hàng hải quốc tế giúp cư dân Đông Nam Á sớm tiếp nhận ảnh hưởng của văn minh Ấn Độ và Trung Hoa.', 1,
        'Thương nhân và nhà sư theo gió mùa đi biển qua Đông Nam Á đã mang theo tôn giáo, chữ viết và nghệ thuật.',
        'tuyến hàng hải ... tiếp nhận ảnh hưởng', ''],
      ['Văn minh Đông Nam Á hình thành trên sự kết hợp giữa cơ sở nội sinh bản địa và việc tiếp thu có chọn lọc yếu tố bên ngoài.', 1,
        'Nông nghiệp lúa nước, văn hóa làng xã là nền gốc; yếu tố Ấn Độ, Trung Hoa được biến đổi cho phù hợp.',
        'nội sinh bản địa ... tiếp thu có chọn lọc', '']
    ],
    tip: 'Cơ sở ĐNÁ = Lúa nước (tự nhiên) + Ngã tư biển (giao lưu Ấn Độ – Trung Hoa).'
  },
  {
    id: 'DSB5-02', t: 5, cat: 'bo_sung', src: 'Tư liệu biên soạn',
    cut: '“Tiến trình văn minh Đông Nam Á cổ - trung đại trải qua ba giai đoạn lớn: từ đầu Công nguyên đến thế kỷ VII là thời kỳ hình thành và bước đầu phát triển với sự ra đời của các quốc gia đầu tiên như Phù Nam, Chăm-pa; từ thế kỷ VII đến thế kỷ XV là giai đoạn phát triển rực rỡ; từ thế kỷ XVI đến thế kỷ XIX có nhiều chuyển biến mới khi văn minh phương Tây du nhập.”',
    y: [
      ['Giai đoạn từ đầu Công nguyên đến thế kỷ VII là thời kỳ các quốc gia Đông Nam Á phát triển cực thịnh và bị phương Tây xâm lược.', 0,
        'Thời kỳ đầu Công nguyên – TK VII mới là hình thành, ra đời nhà nước đầu tiên; cực thịnh là TK VII – XV, còn phương Tây xâm nhập từ TK XVI.',
        'phát triển cực thịnh và bị phương Tây xâm lược',
        'Từ đầu Công nguyên đến thế kỷ VII là giai đoạn hình thành và bước đầu phát triển với sự ra đời của các quốc gia đầu tiên.'],
      ['Phù Nam và Chăm-pa là hai quốc gia cổ sớm xuất hiện trên lãnh thổ Việt Nam ngày nay trong giai đoạn đầu Công nguyên – thế kỷ VII.', 1,
        'Phù Nam ở vùng Nam Bộ, Chăm-pa ở miền Trung Việt Nam đều ra đời trong giai đoạn này.',
        'Phù Nam và Chăm-pa ... lãnh thổ Việt Nam', ''],
      ['Từ thế kỷ VII đến thế kỷ XV, văn minh Đông Nam Á đạt giai đoạn phát triển rực rỡ nhất thời cổ - trung đại.', 1,
        'Đây là thời kỳ nhiều vương quốc lớn mạnh hình thành các trung tâm như Ăng-co, Pa-gan, Đại Việt, Ma-gia-pa-hít.',
        'thế kỷ VII đến XV ... phát triển rực rỡ', ''],
      ['Văn minh phương Tây đã chi phối toàn bộ đời sống Đông Nam Á ngay từ trước thế kỷ X.', 0,
        'Yếu tố văn minh phương Tây chỉ bắt đầu du nhập vào Đông Nam Á từ thế kỷ XVI.',
        'trước thế kỷ X',
        'Văn minh phương Tây bắt đầu du nhập và tạo chuyển biến mới cho Đông Nam Á từ thế kỷ XVI đến thế kỷ XIX.']
    ],
    tip: 'Đầu CN–VII: Ra đời. VII–XV: Rực rỡ. XVI–XIX: Phương Tây tới.'
  },
  {
    id: 'DSB5-03', t: 5, cat: 'bo_sung', src: 'Tư liệu biên soạn',
    cut: '“Trước khi các tôn giáo lớn từ bên ngoài du nhập, cư dân Đông Nam Á đã có hệ thống tín ngưỡng bản địa phong phú gắn với nền nông nghiệp lúa nước: sùng bái các lực lượng tự nhiên, tín ngưỡng phồn thực cầu sinh sôi nảy nở và tục thờ cúng tổ tiên, người đã mất. Các tín ngưỡng này không biến mất mà tiếp tục hòa quyện với tôn giáo mới.”',
    y: [
      ['Các tín ngưỡng bản địa ở Đông Nam Á xuất hiện trước khi các tôn giáo lớn từ bên ngoài du nhập.', 1,
        'Từ nhu cầu sản xuất và đời sống cộng đồng cổ sơ, cư dân đã hình thành tín ngưỡng bản địa trước khi tiếp xúc tôn giáo ngoại nhập.',
        'xuất hiện trước ... du nhập', ''],
      ['Mọi tín ngưỡng bản địa ở Đông Nam Á đều hoàn toàn mất đi ngay sau khi Phật giáo và Hin-đu giáo truyền vào.', 0,
        'Tín ngưỡng bản địa vẫn được bảo tồn và đan xen, dung hợp với các tôn giáo du nhập.',
        'hoàn toàn mất đi ngay sau khi',
        'Tín ngưỡng bản địa không mất đi mà được bảo tồn và hòa quyện cùng các tôn giáo lớn từ bên ngoài.'],
      ['Tín ngưỡng bản địa ở Đông Nam Á chỉ xuất hiện ở các đô thị thương mại, hoàn toàn không liên quan đến nghề trồng lúa nước.', 0,
        'Các tín ngưỡng như cầu mưa, cầu mùa, phồn thực gắn chặt với nền kinh tế nông nghiệp lúa nước.',
        'chỉ xuất hiện ở đô thị ... không liên quan lúa nước',
        'Tín ngưỡng bản địa của cư dân Đông Nam Á bắt nguồn sâu xa từ đời sống nông nghiệp trồng lúa nước.'],
      ['Mỗi dân tộc có cách thực hành khác nhau song vẫn chung nền tảng cầu mùa và nhớ tổ tiên, thể hiện nét thống nhất trong đa dạng.', 1,
        'Đây là đặc điểm nổi bật của văn hóa và tín ngưỡng khu vực Đông Nam Á.',
        'khác nhau ... chung nền tảng ... thống nhất trong đa dạng', '']
    ],
    tip: 'Tín ngưỡng bản địa: CÓ TRƯỚC – GẮN LÚA NƯỚC – DUNG HỢP – THỐNG NHẤT TRONG ĐA DẠNG.'
  },
  {
    id: 'DSB5-04', t: 5, cat: 'bo_sung', src: 'Tư liệu biên soạn',
    cut: '“Trong lịch sử cổ - trung đại, nhiều tôn giáo lớn đã truyền vào Đông Nam Á qua giao thương biển và truyền giáo: Phật giáo và Hin-đu giáo từ Ấn Độ lan tỏa sớm nhất; từ khoảng thế kỷ XIII, Hồi giáo có nguồn gốc từ bán đảo Ả Rập phát triển mạnh ở vùng hải đảo; từ thế kỷ XVI, Thiên Chúa giáo theo chân người phương Tây du nhập vào khu vực.”',
    y: [
      ['Hồi giáo có nguồn gốc từ Ấn Độ và được truyền vào Đông Nam Á sớm hơn cả Hin-đu giáo.', 0,
        'Hồi giáo bắt nguồn từ bán đảo Ả Rập và lan mạnh vào Đông Nam Á hải đảo từ khoảng thế kỷ XIII, muộn hơn Hin-đu giáo và Phật giáo.',
        'nguồn gốc từ Ấn Độ ... sớm hơn Hin-đu giáo',
        'Hồi giáo bắt nguồn từ bán đảo Ả Rập và lan tỏa mạnh ở Đông Nam Á hải đảo từ khoảng thế kỷ XIII, sau Phật giáo và Hin-đu giáo.'],
      ['Phật giáo và Hin-đu giáo đều có nguồn gốc từ Ấn Độ và ảnh hưởng sớm đến Đông Nam Á.', 1,
        'Cả hai tôn giáo lớn này theo con đường hàng hải Ấn Độ truyền vào ngay từ đầu Công nguyên.',
        'Phật giáo, Hin-đu giáo ... Ấn Độ ... sớm', ''],
      ['Sau thế kỷ XVI, tất cả các quốc gia Đông Nam Á đều chuyển sang chỉ theo một tôn giáo duy nhất là Thiên Chúa giáo.', 0,
        'Đông Nam Á là khu vực đa tôn giáo: Phật giáo, Hồi giáo, Hin-đu giáo, Thiên Chúa giáo cùng tồn tại tùy quốc gia.',
        'tất cả ... chỉ theo một tôn giáo duy nhất',
        'Đông Nam Á có đời sống tôn giáo đa dạng; Thiên Chúa giáo phát triển mạnh ở một số nơi (như Philippines) nhưng không thay thế các tôn giáo khác.'],
      ['Trong lịch sử, tôn giáo từ phương Tây du nhập sớm nhất vào Đông Nam Á là Phật giáo.', 0,
        'Phật giáo đến từ Ấn Độ (phương Đông), không phải phương Tây; tôn giáo từ phương Tây vào Đông Nam Á từ TK XVI là Thiên Chúa giáo.',
        'từ phương Tây ... là Phật giáo',
        'Phật giáo du nhập từ Ấn Độ (phương Đông); còn Thiên Chúa giáo mới là tôn giáo từ phương Tây truyền vào Đông Nam Á từ thế kỷ XVI.']
    ],
    tip: 'Nguồn gốc: Phật/Hin-đu ← Ấn Độ; Hồi ← Ả Rập (~XIII); Thiên Chúa ← phương Tây (XVI).'
  },
  {
    id: 'DSB5-05', t: 5, cat: 'bo_sung', src: 'Tư liệu biên soạn',
    cut: '“Kiến trúc Đông Nam Á cổ - trung đại đạt nhiều đỉnh cao độc đáo: đền Bô-rô-bu-đua ở In-đô-nê-xi-a là quần thể Phật giáo đồ sộ bằng đá xếp theo từng bậc; Ăng-co Vát ở Cam-pu-chia xây dựng nửa đầu thế kỷ XII, ban đầu thờ thần Vi-snu của Hin-đu giáo (sau mang thêm yếu tố Phật giáo); Thạt Luổng ở Lào là ngôi bảo tháp Phật giáo linh thiêng nổi tiếng.”',
    y: [
      ['Đền Bô-rô-bu-đua (In-đô-nê-xi-a) và Thạt Luổng (Lào) đều là công trình kiến trúc tiêu biểu gắn với Phật giáo.', 1,
        'Cả hai đều là biểu tượng lớn của nghệ thuật kiến trúc Phật giáo Đông Nam Á.',
        'Bô-rô-bu-đua ... Thạt Luổng ... Phật giáo', ''],
      ['Quần thể đền Ăng-co Vát ở Cam-pu-chia ban đầu được xây dựng nhằm thờ thần Vi-snu của Hin-đu giáo.', 1,
        'Được xây dựng nửa đầu thế kỷ XII dưới triều vua Xu-ry-a-vác-man II, Ăng-co Vát khởi đầu là đền thờ thần Vi-snu.',
        'ban đầu ... thần Vi-snu ... Hin-đu giáo', ''],
      ['Đền Bô-rô-bu-đua nằm ở Cam-pu-chia và được xây dựng từ thời cổ đại để thờ các pha-ra-ông.', 0,
        'Bô-rô-bu-đua nằm ở In-đô-nê-xi-a và là công trình Phật giáo; pha-ra-ông thuộc Ai Cập cổ đại.',
        'Cam-pu-chia ... pha-ra-ông',
        'Đền Bô-rô-bu-đua nằm ở In-đô-nê-xi-a và là quần thể kiến trúc Phật giáo nổi tiếng.'],
      ['Sự đa dạng của Bô-rô-bu-đua, Ăng-co Vát và Thạt Luổng phản ánh dấu ấn của nhiều tôn giáo trong nghệ thuật kiến trúc Đông Nam Á.', 1,
        'Các công trình kết hợp ảnh hưởng Hin-đu giáo, Phật giáo với kỹ thuật và thẩm mỹ bản địa từng nước.',
        'đa dạng ... dấu ấn của nhiều tôn giáo', '']
    ],
    tip: 'Bô-rô-bu-đua = Indo (Phật); Thạt Luổng = Lào (Phật); Ăng-co Vát = Cam-pu-chia (gốc Hin-đu thờ Vi-snu, sau thêm Phật).'
  },

  // ───────────────────────── CĐ6: VĂN LANG - ÂU LẠC (+4 → tổng 8) ─────────────────────────
  {
    id: 'DSB6-01', t: 6, cat: 'bo_sung', src: 'Tư liệu biên soạn',
    cut: '“Trên lưu vực sông Hồng, sông Mã, sông Cả, nền văn hóa Đông Sơn với kỹ thuật luyện kim và nghề nông trồng lúa nước phát triển đã tạo chuyển biến lớn về kinh tế và xã hội: xuất hiện sự phân hóa giàu nghèo, công xã nguyên thủy dần tan rã. Cùng với yêu cầu trị thủy, làm thủy lợi và chống ngoại xâm, nhà nước Văn Lang – Âu Lạc đã ra đời.”',
    y: [
      ['Văn minh Văn Lang – Âu Lạc hình thành trên cơ sở văn hóa Đông Sơn và lưu vực sông Hồng, sông Mã, sông Cả.', 1,
        'Đây là nền tảng địa lý và văn hóa khảo cổ trực tiếp của văn minh Văn Lang – Âu Lạc (Bắc Bộ và Bắc Trung Bộ).',
        'văn hóa Đông Sơn ... Hồng, Mã, Cả', ''],
      ['Nhà nước Văn Lang ra đời khi chế độ công xã nguyên thủy đang ở giai đoạn phát triển cực thịnh nhất.', 0,
        'Nhà nước ra đời khi công xã nguyên thủy dần tan rã và xã hội xuất hiện phân hóa giàu nghèo, tầng lớp.',
        'cực thịnh nhất',
        'Nhà nước Văn Lang ra đời khi chế độ công xã nguyên thủy dần tan rã, xã hội phân hóa giàu nghèo.'],
      ['Hoạt động trị thủy phục vụ nông nghiệp lúa nước và nhu cầu chống ngoại xâm thúc đẩy các cộng đồng liên kết thành nhà nước.', 1,
        'Trị thủy và giữ nước là những việc chung lớn mà từng làng riêng lẻ không làm nổi, cần có tổ chức chỉ huy chung.',
        'trị thủy ... chống ngoại xâm ... liên kết', ''],
      ['Nền văn hóa khảo cổ Óc Eo ở Nam Bộ là cơ sở trực tiếp hình thành nên nhà nước Văn Lang.', 0,
        'Óc Eo gắn với văn minh Phù Nam ở Nam Bộ; Văn Lang – Âu Lạc hình thành trên cơ sở văn hóa Đông Sơn.',
        'Óc Eo ở Nam Bộ',
        'Văn hóa Đông Sơn là cơ sở của văn minh Văn Lang – Âu Lạc (còn Óc Eo gắn với Phù Nam, Sa Huỳnh gắn với Chăm-pa).']
    ],
    tip: 'Đông Sơn → Văn Lang – Âu Lạc (công xã TAN RÃ + trị thủy + chống ngoại xâm). Sa Huỳnh → Chăm-pa; Óc Eo → Phù Nam.'
  },
  {
    id: 'DSB6-02', t: 6, cat: 'bo_sung', src: 'Tư liệu biên soạn',
    cut: '“Khoảng thế kỷ VII TCN, nhà nước Văn Lang ra đời do Hùng Vương đứng đầu, đóng đô ở Phong Châu (Phú Thọ). Đến cuối thế kỷ III TCN, nhà nước Âu Lạc kế tiếp dưới thời Thục Phán – An Dương Vương, dời kinh đô về Cổ Loa (Hà Nội), cho xây thành Cổ Loa kiên cố và chế tạo nỏ Liên Châu bắn nhiều mũi tên để tăng cường phòng thủ.”',
    y: [
      ['Kinh đô của nhà nước Văn Lang là Cổ Loa (Hà Nội), còn kinh đô của Âu Lạc là Phong Châu (Phú Thọ).', 0,
        'Hai kinh đô bị đảo ngược: Văn Lang đóng đô ở Phong Châu (Phú Thọ), Âu Lạc đóng đô ở Cổ Loa (Hà Nội).',
        'Văn Lang là Cổ Loa ... Âu Lạc là Phong Châu',
        'Kinh đô của Văn Lang đặt ở Phong Châu (Phú Thọ), còn kinh đô của Âu Lạc đặt ở Cổ Loa (Hà Nội).'],
      ['So với Văn Lang, nhà nước Âu Lạc có bước tiến rõ rệt về tổ chức phòng thủ và kỹ thuật quân sự.', 1,
        'Thành Cổ Loa kiên cố cùng vũ khí nỏ Liên Châu cho thấy năng lực tổ chức và phòng thủ phát triển hơn.',
        'tiến rõ rệt về ... phòng thủ và kỹ thuật quân sự', ''],
      ['Sang thời Âu Lạc, nước ta đã ban hành một bộ luật thành văn hoàn chỉnh như các triều đại phong kiến về sau.', 0,
        'Cả Văn Lang lẫn Âu Lạc vẫn là nhà nước sơ khai, chưa có luật pháp thành văn hoàn chỉnh.',
        'bộ luật thành văn hoàn chỉnh',
        'Thời Âu Lạc tổ chức nhà nước chặt chẽ hơn Văn Lang nhưng vẫn chưa có luật pháp thành văn hoàn chỉnh.'],
      ['Sự kế tiếp từ Văn Lang sang Âu Lạc diễn ra vào khoảng cuối thế kỷ III TCN.', 1,
        'Tư liệu nêu rõ cuối thế kỷ III TCN nhà nước Âu Lạc kế tiếp Văn Lang.',
        'cuối thế kỷ III TCN', '']
    ],
    tip: 'Hùng Vương – Phong Châu (VII TCN). An Dương Vương – Cổ Loa + nỏ Liên Châu (cuối III TCN). Chưa có luật thành văn!'
  },
  {
    id: 'DSB6-03', t: 6, cat: 'bo_sung', src: 'Tư liệu biên soạn',
    cut: '“Cư dân Văn Lang – Âu Lạc đạt đỉnh cao kỹ thuật đúc đồng với trống đồng Đông Sơn, rìu, mũi tên và lưỡi cày đồng; đồng thời bước đầu sử dụng công cụ bằng sắt. Trong sinh hoạt, nam thường đóng khố, ở trần; nữ mặc áo váy, lễ hội đeo thêm vòng tay, khuyên tai. Họ ở nhà sàn và chủ yếu đi lại bằng thuyền, bè trên sông nước.”',
    y: [
      ['Kỹ thuật đúc đồng thời Văn Lang – Âu Lạc đạt trình độ cao, tiêu biểu là trống đồng Đông Sơn.', 1,
        'Hoa văn phong phú và kích thước lớn của trống đồng chứng tỏ kỹ thuật đúc đồng điêu luyện.',
        'đúc đồng ... trình độ cao ... trống đồng', ''],
      ['Toàn bộ công cụ lao động của cư dân Văn Lang – Âu Lạc chỉ được làm từ đá ghè đẽo, chưa biết tới kim khí.', 0,
        'Cư dân đã dùng phổ biến đồ đồng (lưỡi cày, rìu, mũi tên) và bước đầu có công cụ sắt.',
        'chỉ ... đá ghè đẽo, chưa biết tới kim khí',
        'Cư dân Văn Lang – Âu Lạc đã sử dụng phổ biến công cụ bằng đồng và bước đầu có công cụ bằng sắt.'],
      ['Trang phục truyền thống của cư dân thời này hoàn toàn giống y phục triều Nguyễn với áo dài năm thân.', 0,
        'Thời Văn Lang – Âu Lạc nam đóng khố, ở trần; nữ mặc áo váy. Áo dài ra đời muộn hơn rất nhiều.',
        'hoàn toàn giống ... áo dài năm thân',
        'Thời Văn Lang – Âu Lạc, nam thường đóng khố, ở trần; nữ mặc áo váy, dịp lễ hội đeo đồ trang sức đồng hoặc đá.'],
      ['Nghề trồng lúa nước, trang sức lễ hội, nhà sàn và thuyền bè phản ánh đời sống vật chất gắn bó với môi trường sông nước.', 1,
        'Từ ăn, ở, đi lại đến sản xuất đều thích nghi hợp lý với đồng bằng châu thổ nhiệt đới ẩm gió mùa.',
        'đời sống vật chất ... môi trường sông nước', '']
    ],
    tip: 'Vật chất VL–ÂL: đúc đồng đỉnh cao + bước đầu có sắt; đóng khố/áo váy; nhà sàn + thuyền bè.'
  },
  {
    id: 'DSB6-04', t: 6, cat: 'bo_sung', src: 'Tư liệu biên soạn',
    cut: '“Đời sống tinh thần của cư dân Văn Lang – Âu Lạc rất phong phú: họ thờ cúng tổ tiên, thờ các vị thần tự nhiên gắn với mùa vụ như thần Mặt Trời, thần Sông, thần Núi. Họ duy trì các phong tục ăn trầu, nhuộm răng đen, xăm mình, gói bánh chưng bánh giầy; dịp lễ hội có đánh trống đồng, thổi khèn, ca hát và đua thuyền.”',
    y: [
      ['Đời sống tinh thần của cư dân Văn Lang – Âu Lạc đã bị Nho giáo và Đạo giáo chi phối toàn bộ ngay từ thế kỷ VII TCN.', 0,
        'Nho giáo và Đạo giáo du nhập từ Trung Hoa muộn hơn (từ thời Bắc thuộc); thời Văn Lang – Âu Lạc là tín ngưỡng bản địa.',
        'Nho giáo và Đạo giáo ... ngay từ thế kỷ VII TCN',
        'Đời sống tinh thần thời Văn Lang – Âu Lạc mang đậm tín ngưỡng và phong tục bản địa; Nho giáo và Đạo giáo du nhập muộn hơn (thời Bắc thuộc).'],
      ['Tục xăm mình, ăn trầu và nhuộm răng đen đến nay đều đã biến mất hoàn toàn ở mọi địa phương Việt Nam.', 0,
        'Một số tập tục truyền thống như ăn trầu vẫn còn hiện diện trong lễ cưới hỏi và sinh hoạt văn hóa truyền thống nhiều vùng.',
        'biến mất hoàn toàn ở mọi địa phương',
        'Nhiều phong tục từ thời Văn Lang – Âu Lạc (như ăn trầu, gói bánh chưng bánh giầy, thờ cúng tổ tiên) vẫn được tiếp nối trong văn hóa Việt Nam ngày nay.'],
      ['Âm nhạc trống đồng, thổi khèn và hội đua thuyền cho thấy tính cộng đồng gắn bó của cư dân làng xã.', 1,
        'Lễ hội là dịp vui chơi, tạ ơn thần linh và thắt chặt tình đoàn kết giữa các thành viên chiềng, chạ.',
        'tính cộng đồng gắn bó', ''],
      ['Việc thờ thần Mặt Trời, thần Sông, thần Núi phản ánh mối liên hệ mật thiết giữa tín ngưỡng với nghề nông lúa nước.', 1,
        'Cư dân tôn thờ các yếu tố tự nhiên quyết định nắng, mưa và mùa màng để cầu cuộc sống bình yên, bội thu.',
        'liên hệ mật thiết ... nghề nông lúa nước', '']
    ],
    tip: 'Tinh thần VL–ÂL = tín ngưỡng bản địa + phong tục (trầu, bánh chưng, nhuộm răng, xăm mình) + lễ hội cộng đồng. Chưa có Nho/Phật!'
  }
];
