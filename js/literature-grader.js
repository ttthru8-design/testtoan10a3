// js/literature-grader.js  —  v2.0 "VIP PRO"
// BỘ MÁY CHẤM ĐIỂM & CHẨN ĐOÁN ĐOẠN VĂN NGỮ VĂN 10 (KTTX 4) — chạy hoàn toàn offline trên trình duyệt.
// Chấm theo BAREM 5.0đ: Hình thức 0.5 | Trọng tâm 0.5 | Nội dung 2.5 | Diễn đạt 1.0 | Cảm xúc & Sáng tạo 0.5
// Điểm mới so với v1:
//  • Chấm theo ĐÁP ÁN TỪNG ĐỀ (keyArts / keyMeanings / keyIdeas / suggestedEvidences) thay vì vài từ khóa cứng
//  • Nhận diện chuỗi phân tích "dẫn thơ → biện pháp nghệ thuật → tác dụng" và lỗi DIỄN XUÔI / CHÉP THƠ
//  • Nhận diện cấu trúc Mở – Thân – Kết, dẫn chứng thật (tên riêng, số liệu), lí lẽ, phản đề, liên hệ bản thân
//  • Phát hiện lỗi chính tả thường gặp, teencode, viết hoa, dấu câu, câu què, lặp từ, lặp cấu trúc câu
//  • Phát hiện chép đoạn văn mẫu, gõ không dấu, spam bàn phím, lạc đề
//  • Trả về "MẤT ĐIỂM Ở ĐÂU", "ĐIỂM MẠNH", "BẢNG ĐỐI CHIẾU ĐÁP ÁN" và "3 VIỆC NÊN SỬA ĐỂ TĂNG ĐIỂM"

(function (window) {
  'use strict';

  const VERSION = '2.0';

  /* ============================== TIỆN ÍCH VĂN BẢN ============================== */
  const TONE_MAP = { 'oá': 'óa', 'oà': 'òa', 'oả': 'ỏa', 'oã': 'õa', 'oạ': 'ọa', 'oé': 'óe', 'oè': 'òe', 'oẻ': 'ỏe', 'oẽ': 'õe', 'oẹ': 'ọe', 'uý': 'úy', 'uỳ': 'ùy', 'uỷ': 'ủy', 'uỹ': 'ũy', 'uỵ': 'ụy' };
  const TONE_RE = new RegExp('(' + Object.keys(TONE_MAP).join('|') + ')(?![\\p{L}])', 'gu');

  // Chuẩn hóa: NFC + chữ thường + thống nhất kiểu bỏ dấu (hóa/hoá, thủy/thuỷ)
  function norm(s) { return (s || '').normalize('NFC').toLowerCase().replace(TONE_RE, m => TONE_MAP[m]); }
  function plain(s) { return norm(s).replace(/[^\p{L}\p{N}\s]/gu, ' ').replace(/\s+/g, ' ').trim(); }
  function syllables(s) { const p = plain(s); return p ? p.split(' ') : []; }
  function uniq(a) { return Array.from(new Set(a)); }
  function round2(n) { return Math.round(n * 100) / 100; }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }

  const QUOTE_RE = /'([^'\n]{2,220})'|"([^"\n]{2,220})"|“([^”\n]{2,220})”|‘([^’\n]{2,220})’|«([^»\n]{2,220})»/g;
  function extractQuotes(text) {
    const out = []; let m; QUOTE_RE.lastIndex = 0;
    while ((m = QUOTE_RE.exec(text || ''))) out.push(m[1] || m[2] || m[3] || m[4] || m[5]);
    return out;
  }
  function stripQuotes(text, rep) { return (text || '').replace(QUOTE_RE, rep === undefined ? ' ' : rep); }

  // Độ dài đoạn chung liên tiếp lớn nhất (tính theo âm tiết)
  function lcsRun(a, b) {
    let best = 0, prev = new Array(b.length + 1).fill(0);
    for (let i = 1; i <= a.length; i++) {
      const cur = new Array(b.length + 1).fill(0);
      for (let j = 1; j <= b.length; j++) {
        if (a[i - 1] === b[j - 1]) { cur[j] = prev[j - 1] + 1; if (cur[j] > best) best = cur[j]; }
      }
      prev = cur;
    }
    return best;
  }
  function ngrams(arr, n) { const s = new Set(); for (let i = 0; i + n <= arr.length; i++) s.add(arr.slice(i, i + n).join(' ')); return s; }

  function countWords(text) {
    if (!text || typeof text !== 'string') return 0;
    const clean = text.trim();
    return clean ? clean.split(/\s+/).filter(Boolean).length : 0;
  }
  function splitSentences(text) {
    if (!text) return [];
    return text.split(/(?<=[.?!…;])\s+/).map(s => s.trim()).filter(Boolean);
  }

  /* ============================== TỪ ĐIỂN & MẪU NHẬN DIỆN ============================== */
  const VOWEL_REGEX = /[aăâeêioôơuưyàằầèềìòồờùừỳáắấéếíóốớúứýảẳẩẻểỉỏổởủửỷãẵẫẽễĩõỗỡũữỹạặậẹệịọộợụựỵ]/i;

  function isValidVietnameseWord(rawWord) {
    if (!rawWord) return false;
    const isCapName = /^\p{Lu}/u.test(rawWord) && rawWord.length >= 3;
    const clean = rawWord.toLowerCase().replace(/[^a-zàằầèềìòồờùừỳáắấéếíóốớúứýảẳẩẻểỉỏổởủửỷãẵẫẽễĩõỗỡũữỹạặậẹệịọộợụựỵđâăêôơư]/gi, '');
    if (!clean) return true;
    if (clean.length === 1 && !['a', 'y', 'ơ', 'ô', 'è', 'ê', 'ở', 'ổ', 'ó', 'ú', 'ý', 'e', 'o', 'u', 'i'].includes(clean)) return false;
    if (!VOWEL_REGEX.test(clean)) return false;
    if (/(?:asd|dsad|asdad|gzsdf|dsfa|csaf|adwa|fdf|ghj|jkl|qwe|zxc|xcv|bnm|vâyada)/i.test(clean)) return false;
    if (isCapName && !/(?:asd|dsad|asdad|gzsdf|dsfa|csaf|adwa|fdf|ghj|jkl|qwe|zxc|xcv|bnm)/i.test(clean)) return true; // tên riêng nước ngoài: Zuckerberg, Jobs...
    if (/[fzjw]/.test(clean) && !['facebook', 'wifi', 'zalo', 'fanpage', 'peer', 'pressure', 'tiktok', 'gen', 'youtube', 'online', 'offline', 'internet', 'email', 'google', 'fomo', 'app', 'chatgpt', 'wow'].includes(clean)) return false;
    if (/(?:ds|sd|sc|fs|sf|gz|df|adw|wq)/i.test(clean)) return false;
    return true;
  }

  // Từ chức năng (không tính khi đếm lặp từ)
  const FUNC = new Set(['và', 'của', 'là', 'có', 'những', 'các', 'một', 'trong', 'để', 'người', 'thì', 'mà', 'ở', 'được', 'này', 'đó', 'khi', 'ta', 'mình', 'cho', 'với', 'nhưng', 'từ', 'như', 'về', 'do', 'ra', 'vào', 'lại', 'thấy', 'rất', 'sẽ', 'đã', 'đang', 'cũng', 'bởi', 'vì', 'hay', 'nếu', 'thế', 'vậy', 'đến', 'nơi', 'nào', 'ai', 'gì', 'sao', 'lên', 'xuống', 'qua', 'nhiều', 'hơn', 'bằng', 'cùng', 'ấy', 'nữa', 'thôi', 'bị', 'còn', 'nên', 'phải', 'cần', 'mọi', 'mỗi', 'từng', 'luôn', 'rồi', 'chỉ', 'cứ', 'không', 'chỉ', 'sự', 'việc', 'đối', 'tại', 'theo', 'trên', 'dưới', 'sau', 'trước', 'nhất', 'cả', 'thật', 'đều', 'nhau', 'ra', 'đi', 'làm', 'tới', 'hết', 'này', 'kia', 'đây']);
  // Từ quá chung chung, không dùng làm bằng chứng "đã đúng ý đáp án"
  const RUBRIC_STOP = new Set([...FUNC, 'thể', 'hiện', 'nghệ', 'thuật', 'hình', 'ảnh', 'biện', 'pháp', 'tác', 'giả', 'bài', 'thơ', 'đoạn', 'câu', 'khung', 'cảnh', 'con', 'tự', 'giúp', 'vấn', 'đề', 'khái', 'niệm', 'bản', 'chất', 'nhận', 'thức', 'hành', 'động', 'ý', 'nghĩa', 'giá', 'trị', 'sâu', 'sắc', 'độc', 'đáo', 'sáng', 'tạo']);

  const SYNONYM_DICT = {
    'cuộc sống': ['đời sống', 'nhân sinh', 'hành trình sống', 'thực tại'],
    'con người': ['mỗi cá nhân', 'người trẻ', 'thế hệ hôm nay', 'bản thân'],
    'chúng ta': ['mỗi người', 'thế hệ trẻ', 'người học', 'mỗi cá nhân'],
    'giúp': ['hỗ trợ', 'tạo tiền đề', 'mở ra cơ hội', 'thúc đẩy', 'tiếp sức', 'chắp cánh'],
    'quan trọng': ['then chốt', 'cốt lõi', 'thiết yếu', 'nền tảng', 'sống còn'],
    'thành công': ['bứt phá', 'chạm tới đỉnh cao', 'gặt hái quả ngọt', 'khẳng định bản thân'],
    'khó khăn': ['thách thức', 'nghịch cảnh', 'chông gai', 'gian nan'],
    'tác giả': ['thi nhân', 'thi sĩ', 'người nghệ sĩ', 'nhà thơ'],
    'bài thơ': ['thi phẩm', 'tác phẩm', 'thi khúc', 'những vần thơ'],
    'đoạn thơ': ['khổ thơ', 'khúc thơ', 'những dòng thơ', 'đoạn trích'],
    'nói lên': ['khắc họa', 'thể hiện', 'phản ánh', 'bộc lộ', 'gợi mở'],
    'thể hiện': ['bộc lộ', 'diễn tả', 'khắc họa', 'gửi gắm', 'phản ánh'],
    'cho thấy': ['chứng tỏ', 'hé lộ', 'minh chứng', 'khẳng định'],
    'rất': ['vô cùng', 'hết sức', 'cực kỳ', 'thật sự'],
    'nhiều': ['vô vàn', 'muôn vàn', 'biết bao', 'không ít'],
    'đẹp': ['tuyệt mỹ', 'rực rỡ', 'diễm lệ', 'thơ mộng'],
    'buồn': ['u hoài', 'man mác', 'ngậm ngùi', 'se lòng'],
    'tình yêu': ['nỗi niềm yêu thương', 'tấm lòng', 'ân tình', 'tình cảm'],
    'cảm xúc': ['rung động', 'nỗi lòng', 'tâm trạng', 'tiếng lòng'],
    'thời gian': ['năm tháng', 'tuổi xuân', 'dòng chảy thời gian', 'quang âm'],
    'học': ['rèn luyện', 'trau dồi', 'tích lũy', 'tiếp thu'],
    'làm': ['thực hiện', 'tiến hành', 'bắt tay vào', 'hành động'],
    'có': ['sở hữu', 'mang', 'chứa đựng', 'tồn tại']
  };

  const CLICHE_PATTERNS = [
    { pattern: /ngồi trên ghế nhà trường/i, label: 'Khẩu hiệu học trò', tip: 'Thay bằng: "khi còn ở lứa tuổi học sinh", "trong những năm tháng tuổi trẻ"...' },
    { pattern: /từ xưa đến nay/i, label: 'Lối mòn diễn đạt', tip: 'Thay bằng: "suốt chiều dài lịch sử", "từ bao đời nay"...' },
    { pattern: /ai cũng biết rằng/i, label: 'Khẳng định suông', tip: 'Đặt vấn đề trực diện hoặc dẫn một quan điểm/số liệu cụ thể.' },
    { pattern: /cuộc sống (vô cùng|rất) tươi đẹp/i, label: 'Sáo rỗng, chung chung', tip: 'Cụ thể hóa vẻ đẹp ấy mang lại giá trị hay cảm xúc gì.' },
    { pattern: /tóm lại (vấn đề )?này rất/i, label: 'Kết đoạn rập khuôn', tip: 'Kết đoạn nên khái quát sâu sắc hoặc nêu bài học hành động.' },
    { pattern: /em xin hứa/i, label: 'Văn mẫu tiểu học', tip: 'Ở THPT, hãy thể hiện trách nhiệm bằng nhận thức và hành động cụ thể.' },
    { pattern: /trong cuộc sống hiện đại ngày nay|trong xã hội ngày nay hiện nay/i, label: 'Mở đoạn công thức', tip: 'Mở đoạn bằng một nhận định/hình ảnh gắn đúng vấn đề thay vì câu dẫn chung chung.' },
    { pattern: /một bức tranh (tuyệt đẹp|đẹp tuyệt vời)/i, label: 'Ví von đã quá quen thuộc', tip: 'Chỉ rõ bức tranh ấy có đường nét, màu sắc, âm thanh nào.' }
  ];

  // Lỗi chính tả / dùng từ sai phổ biến ở học sinh
  const SPELLING_FIXES = [
    ['xử dụng', 'sử dụng'], ['sử lý', 'xử lý'], ['xắp xếp', 'sắp xếp'], ['sắp sếp', 'sắp xếp'], ['sáng xuốt', 'sáng suốt'],
    ['dành được', 'giành được'], ['dành lấy', 'giành lấy'], ['dành giật', 'giành giật'], ['giành thời gian', 'dành thời gian'], ['giành tình cảm', 'dành tình cảm'],
    ['trao chuốt', 'trau chuốt'], ['chao chuốt', 'trau chuốt'], ['bàng quang', 'bàng quan'], ['rộng rải', 'rộng rãi'],
    ['trưỡng thành', 'trưởng thành'], ['khiếm tốn', 'khiêm tốn'], ['chăn chỉ', 'chăm chỉ'], ['chuyên cần', 'chuyên cần'],
    ['tư vấn viên', 'tư vấn viên'], ['nghành', 'ngành'], ['nghỉ ngợi', 'nghĩ ngợi'], ['ý nghỉa', 'ý nghĩa'], ['nghỉa', 'nghĩa'],
    ['cảm ssức', 'cảm xúc'], ['cảm súc', 'cảm xúc'], ['xúc cảm', 'xúc cảm'], ['dản dị', 'giản dị'], 
    ['tự tinh', 'tự tin'], ['quyết tâm', 'quyết tâm'], ['trân trong', 'trân trọng'], ['thiên liên', 'thiêng liêng'],
    ['cam đoan', 'cam đoan'], ['tuyệt vọng', 'tuyệt vọng'], ['đã kích', 'đả kích'], ['sót xa', 'xót xa'], ['xót sa', 'xót xa'],
    ['lẫn tránh', 'lẩn tránh'], ['mỉa mai', 'mỉa mai'], ['bão tố', 'bão tố'], ['hy sinh', 'hi sinh'] // hy/hi đều chấp nhận → lọc ở dưới
  ].filter(([a, b]) => a !== b && !(a === 'hy sinh'));

  // Teencode / văn nói / từ không phù hợp văn bản nghị luận
  const INFORMAL_RE = /(^|[\s(])(ko|k0|hok|hông|dc|đc|j|vs|ntn|nma|nhg|mk|mik|bn|trc|ng|nc|thik|iu|bít|cx|cug|z|zậy|r|rùi|oke|ok|haha|hihi|kkk|=\)\)|:\)|:v)(?=[\s.,;!?)]|$)|nói chung là|kiểu như|đại loại|thì là mà|ý là|luôn á|nhỉ|nhé|nha\b|ừ thì|bla bla|\bmày\b(?!\s+mò)|\btao\b|\bthằng\b|\bcon nhỏ\b|\bvãi\b|\bphết\b|chứ sao|gì gì đó|\.{4,}|!{2,}|\?{2,}/i;
  const REDUNDANT_RE = /\b(rất vô cùng|vô cùng rất|hết sức vô cùng|cực kỳ rất|những các|các những|một số những|của của|là là|và và|để để|bởi vì do|mặc dù tuy|tuy nhiên nhưng|nhưng tuy|vì nên vì|những mọi|mọi những|đã từng đã|rất là rất)\b/i;

  // Họ nghệ thuật thơ
  const ART_FAMILIES = {
    tu_lay: /từ láy|láy âm|từ tượng (hình|thanh)/, nhan_hoa: /nhân hóa/, an_du: /ẩn dụ/, so_sanh: /so sánh/, hoan_du: /hoán dụ/,
    diep: /điệp (từ|ngữ|cấu trúc|điệp)|phép điệp|điệp/, dao_ngu: /đảo ngữ|đảo trật tự/, tuong_phan: /tương phản|đối lập|phép đối|đối xứng|đối ngữ|cấu trúc đối/,
    liet_ke: /liệt kê/, cau_hoi: /câu hỏi tu từ|câu hỏi/, cam_than: /cảm thán/, nhip: /nhịp (thơ|điệu|ngắt)|ngắt nhịp|nhịp/, the_tho: /thể thơ|thơ (tự do|lục bát|năm chữ|bảy chữ|tám chữ)|lục bát|tám chữ|bảy chữ|năm chữ/,
    hinh_anh: /hình ảnh|bức tranh|thi liệu/, mau_sac: /màu sắc|sắc (xanh|vàng|đỏ|hồng|trắng|tím)/, am_thanh: /âm điệu|âm thanh|thanh điệu|thanh bằng|thanh trắc|vần|gieo vần/,
    ngon_tu: /ngôn từ|từ ngữ|ngôn ngữ|dùng từ/, giong_dieu: /giọng (điệu|thơ)|giọng/, tu_hinh: /gợi (hình|tả)|giàu hình ảnh|giàu sức gợi/, tuong_trung: /biểu tượng|tượng trưng|tứ thơ|mạch thơ|mạch cảm xúc|cấu tứ/
  };
  const EFFECT_RE = /(gợi (lên|tả|ra|mở|nhắc|cảm)?|khiến|làm cho|làm nổi bật|làm hiện lên|nhấn mạnh|thể hiện|diễn tả|cho thấy|tạo nên|tạo ra|góp phần|bộc lộ|gửi gắm|khắc họa|khắc sâu|vẽ nên|phác họa|bày tỏ|ngợi ca|ca ngợi|dựng nên|mở ra|đem lại|mang lại|làm sống dậy|gieo vào|lay động|truyền tải|hé lộ|đánh thức|cất lên|dồn nén|bừng nở|nâng tầm|đúc kết|khẳng định|nhắn nhủ|kêu gọi|thắp sáng|dựng xây|đề cao|tôn vinh|gợi nhắc|tô đậm|tô điểm|gói trọn|khơi gợi|thổi vào|trao gửi|hé mở|chuyển tải|trở nên|làm nên|biến)/;
  const EMOTION_RE = /(bâng khuâng|tha thiết|xúc động|rung động|say đắm|ám ảnh|thổn thức|nghẹn ngào|da diết|trân trọng|trân qúy|ngưỡng mộ|tự hào|xót xa|tiếc nuối|khắc khoải|rưng rưng|bồi hồi|nao nao|lắng đọng|ngân vang|day dứt|thổn thức|cháy bỏng|nồng nàn|trìu mến|dạt dào|khắc khoải|man mác|se sắt|lặng lẽ|tâm hồn|tiếng lòng|nỗi niềm|trái tim|dư âm|thôi thúc|bồi đắp|khơi dậy|thức tỉnh|khát vọng|thăng hoa|thiêng liêng|ân tình|chân thành|thủy chung|mãnh liệt|tự tin|vững bước|kiên định|nồng thắm|xúc cảm|ngọt ngào|tử tế|ấm áp|phẩm giá|nhân ái|trắc ẩn|thấu cảm)/;
  const IMAGERY_RE = /(như (một )?(chiếc|ngọn|dòng|con|đóa|bức|đôi|cánh|hạt)|là (chiếc|ngọn|hành trang|chìa khóa|nền móng|con đường|cây cầu|bệ phóng|đôi cánh|điểm tựa|ngọn lửa|liều thuốc|tấm gương|kim chỉ nam|chiếc phao|bức tranh)|chắp cánh|thắp sáng|thắp lên|bồi đắp|vun đắp|vun trồng|gieo mầm|soi (sáng|đường)|bứt phá|vươn xa|hành trang|ngọn lửa|chiếc chìa khóa|bão giông|sương khói|nhành|mầm xanh|cánh cửa|chân trời|thăng hoa|khúc ca|bản (giao hưởng|hòa ca)|sợi dây|phao cứu sinh|tấm thẻ|ngọn đèn|nhịp cầu|mạch nguồn|dòng chảy|cội nguồn|bóng tối|ánh sáng|tuyệt mỹ|rực rỡ|huyền ảo|thiêng liêng|vô giá|bất hủ|đỉnh cao|sưởi ấm|phá tan|hàn gắn|lan tỏa|khúc nhạc)/;
  const BIO_RE = /(sinh năm|quê (ở|quán)|tên thật|bút danh|sự nghiệp|năm \d{4}.*(sáng tác|ra đời)|sáng tác năm|xuất thân|gia đình nghèo|lớn lên|cuộc đời (ông|bà|nhà thơ)|tập thơ)/;

  // Họ trọng tâm nghị luận xã hội
  const FOCUS_KEYS = {
    y_nghia: /(ý nghĩa|vai trò|giá trị|sức mạnh|động lực|bồi đắp|hoàn thiện|nâng đỡ|tạo dựng|nền tảng|chìa khóa|lợi ích|mang lại|giúp|tạo (nên|ra|dựng)|nền tảng|trưởng thành|phát triển|thành công|hoàn thiện|thích ứng|tư duy|năng lực|bản lĩnh|tự lập|hiểu sâu|nhớ lâu|góp phần|làm nên|hành trang|quan trọng|thiết yếu|cốt lõi|đem lại|là chiếc)/g,
    tac_hai: /(tác hại|hậu quả|hệ lụy|bào mòn|đánh mất|tha hóa|tiêu cực|cản trở|nguy hại|gây ra|kéo theo|dẫn đến|dẫn tới|suy giảm|sa sút|lãng phí|mất đi|đáng báo động|hủy hoại|phá hủy|tổn hại|căng thẳng|trầm cảm|cô lập)/g,
    giai_phap: /(giải pháp|cần phải|nên làm|hãy|biện pháp|khắc phục|cần |nên |phải |bên cạnh đó cần|trước hết cần|rèn luyện|xây dựng|thiết lập|lập kế hoạch|chủ động|hạn chế|tăng cường|đề cao|nuôi dưỡng|định hướng|thay đổi)/g
  };
  const SOLUTION_AGENTS = /(bản thân|gia đình|cha mẹ|nhà trường|thầy cô|xã hội|nhà nước|cộng đồng|bạn bè|mỗi (học sinh|người|cá nhân))/g;

  const OPENING_PREFIXES = /^(ý nghĩa|tác hại|giải pháp|vai trò|hậu quả|vấn đề|bàn về)\s+(của\s+)?/;

  /* ============================== CHẤM ĐỐI CHIẾU ĐÁP ÁN ============================== */
  function buildCtx(text, type, q) {
    const raw = (text || '').trim();
    const nrm = norm(raw);
    const syl = syllables(raw);
    const sentences = splitSentences(raw);
    const quotes = extractQuotes(raw);
    const outside = stripQuotes(raw);
    return {
      raw, norm: nrm, plainText: plain(raw), syl, sylSet: new Set(syl), sentences, quotes,
      outsideSyl: syllables(outside), outsideText: outside, wordCount: countWords(raw), type, q: q || {}
    };
  }

  // Cụm đồng nghĩa/gần nghĩa: giúp nhận ra học sinh diễn đạt đúng ý đáp án bằng từ khác
  const CLUSTERS = [
    ['đất nước', 'tổ quốc', 'non sông', 'quê hương', 'xứ sở', 'dân tộc', 'giang sơn'],
    ['hi sinh', 'cống hiến', 'phụng sự', 'dâng hiến', 'hóa thân', 'dựng xây', 'xây dựng'],
    ['thiêng liêng', 'cao cả', 'cao đẹp', 'thiêng', 'cao quý'],
    ['tâm tình', 'tha thiết', 'chân thành', 'ngọt ngào', 'nồng thắm', 'thủ thỉ'],
    ['thấu cảm', 'đồng cảm', 'cảm thông', 'trắc ẩn', 'nhân ái', 'sẻ chia', 'san sẻ', 'thương người', 'lòng trắc ẩn'],
    ['cô độc', 'cô đơn', 'xa cách', 'lãnh cảm', 'vô hồn', 'thờ ơ', 'vô cảm'],
    ['ấm áp', 'sưởi ấm', 'hơi ấm', 'xoa dịu', 'hàn gắn', 'nâng đỡ'],
    ['ý chí', 'kiên cường', 'bất khuất', 'nghị lực', 'kiên trì', 'bản lĩnh', 'vượt lên'],
    ['nỗi buồn', 'u buồn', 'buồn', 'tiếc nuối', 'bâng khuâng', 'man mác', 'nỗi nhớ'],
    ['tâm hồn', 'tấm lòng', 'trái tim', 'tiếng lòng', 'nỗi lòng'],
    ['mùa xuân', 'sắc xuân', 'bóng xuân', 'xuân'],
    ['tự học', 'chủ động học', 'tự giác học', 'tự nghiên cứu', 'tự tìm tòi', 'tự rèn luyện', 'tự lập'],
    ['trì hoãn', 'chần chừ', 'dây dưa', 'để mai', 'lười biếng', 'procrastination'],
    ['áp lực', 'căng thẳng', 'sức ép', 'kỳ vọng', 'so sánh'],
    ['mạng xã hội', 'không gian ảo', 'thế giới ảo', 'màn hình', 'facebook', 'tiktok', 'sống ảo'],
    ['đam mê', 'ước mơ', 'khát vọng', 'sở thích', 'định hướng', 'tương lai', 'hoài bão', 'mục tiêu'],
    ['thời gian', 'năm tháng', 'tuổi xuân', 'tuổi trẻ', 'thanh xuân'],
    ['thiên nhiên', 'cảnh vật', 'cảnh sắc', 'sông nước', 'trời đất', 'không gian'],
    ['tình yêu', 'yêu thương', 'ân tình', 'tình cảm', 'gắn bó', 'gắn kết'],
    ['triết lý', 'triết lí', 'chân lý', 'chân lí', 'quy luật', 'nhân sinh', 'bài học', 'suy ngẫm']
  ].map(c => c.map(plain));
  function clusterIndexFor(ctx) {
    if (ctx._cl) return ctx._cl;
    const hay = ' ' + ctx.plainText + ' ';
    ctx._cl = new Set(); CLUSTERS.forEach((c, i) => { if (c.some(p => hay.includes(' ' + p + ' '))) ctx._cl.add(i); });
    return ctx._cl;
  }
  const SYL_TO_CLUSTER = (() => { const m = {}; CLUSTERS.forEach((c, i) => c.forEach(p => p.split(' ').forEach(w => { if (w.length >= 3) (m[w] = m[w] || new Set()).add(i); }))); return m; })();

  function famsIn(str) { const n = norm(str); return Object.keys(ART_FAMILIES).filter(f => ART_FAMILIES[f].test(n)); }

  // Cho điểm 0..1 mức độ bài làm chạm tới một ý trong đáp án
  function scoreRubricItem(itemStr, ctx, sat) {
    sat = sat || 0.45;
    const quotes = extractQuotes(itemStr).map(plain).filter(Boolean);
    let body = stripQuotes(itemStr);
    const colon = body.indexOf(':');
    if (colon > -1 && colon < 50) body = body.slice(colon + 1);
    const toks = uniq(syllables(body).filter(w => w.length >= 3 && !RUBRIC_STOP.has(w)));
    const cl = clusterIndexFor(ctx);
    const hit = toks.filter(w => ctx.sylSet.has(w) || (SYL_TO_CLUSTER[w] && Array.from(SYL_TO_CLUSTER[w]).some(i => cl.has(i)))).length;
    const ratio = toks.length ? hit / toks.length : 0;
    const ratioN = clamp(ratio / sat, 0, 1);
    let quoteHit = 0;
    if (quotes.length) {
      const hits = quotes.filter(qt => {
        const qs = qt.split(' ');
        return ctx.plainText.includes(qt) || lcsRun(qs, ctx.syl) >= Math.min(3, qs.length);
      }).length;
      quoteHit = hits / quotes.length;
    }
    const fams = famsIn(itemStr);
    const famHit = fams.length ? (fams.some(f => ART_FAMILIES[f].test(ctx.norm)) ? 1 : 0) : ratioN;
    const score = quotes.length ? (0.3 * ratioN + 0.4 * quoteHit + 0.3 * famHit) : (0.7 * ratioN + 0.3 * famHit);
    return { score: clamp(score, 0, 1), ratio, quoteHit, famHit: fams.length ? !!famHit : null };
  }

  function coverageList(items, ctx, sat, kind) {
    return (items || []).map(it => {
      const r = scoreRubricItem(it, ctx, sat);
      const status = r.score >= 0.6 ? 'full' : (r.score >= 0.3 ? 'partial' : 'missing');
      return { kind, label: it, score: r.score, status };
    });
  }
  function mass(list, need) {
    if (!list.length) return 1;
    return clamp(list.reduce((s, x) => s + x.score, 0) / (list.length * need), 0, 1);
  }

  /* ============================== PHÁT HIỆN LỖI DIỄN ĐẠT ============================== */
  function detectRepetitions(text, exemptSyl) {
    exemptSyl = exemptSyl || new Set();
    const words = plain(text).split(' ').filter(w => w.length >= 3 && !FUNC.has(w) && !exemptSyl.has(w));
    const total = Math.max(1, words.length);
    const freq = {};
    words.forEach(w => { freq[w] = (freq[w] || 0) + 1; });
    const out = [];
    Object.keys(freq).forEach(w => {
      if (freq[w] >= 5 && freq[w] / total >= 0.035) out.push({ word: w, count: freq[w], synonyms: SYNONYM_DICT[w] || [] });
    });
    // cụm 2 âm tiết lặp ≥ 3 lần
    const all = plain(text).split(' ');
    const bi = {};
    for (let i = 0; i + 1 < all.length; i++) {
      if (FUNC.has(all[i]) || FUNC.has(all[i + 1]) || all[i].length < 2 || all[i + 1].length < 2) continue;
      if (exemptSyl.has(all[i]) && exemptSyl.has(all[i + 1])) continue;
      const k = all[i] + ' ' + all[i + 1]; bi[k] = (bi[k] || 0) + 1;
    }
    Object.keys(bi).forEach(k => {
      if (bi[k] >= 4 && !out.some(o => o.word.includes(k) || k.includes(o.word))) out.push({ word: k, count: bi[k], synonyms: SYNONYM_DICT[k] || [] });
    });
    return out.sort((a, b) => b.count - a.count).slice(0, 4);
  }

  function detectGrammarIssues(text) {
    const issues = [];
    const sentences = splitSentences(text);
    const noQuote = stripQuotes(text, 'Q');

    // 1) Câu què thiếu chủ ngữ: "Qua/Bằng/Với/Từ/Nhờ ... đã ..."
    const danglerRegex = /^(Qua|Bằng|Với|Từ|Nhờ|Thông qua)\s+([^,.?!;\n]{4,90}?)\s+(đã\s+(?:cho\s+thấy|giúp|thể\s+hiện|làm\s+nổi\s+bật|khắc\s+họa|chứng\s+minh|mang\s+lại|nói\s+lên|gợi\s+lên|bộc\s+lộ))/i;
    sentences.forEach(s => {
      const m = s.match(danglerRegex);
      if (m) issues.push({
        type: 'grammar', severity: 'high', title: 'Lỗi câu què thiếu chủ ngữ', quote: m[0],
        message: `Câu mở đầu bằng "${m[1]}..." (trạng ngữ) rồi nối thẳng vào vị ngữ "${m[3]}", nên không có chủ ngữ.`,
        suggestion: `Thêm chủ ngữ: "${m[1]} ${m[2]}, tác giả đã ${m[3].replace(/^đã\s+/i, '')}..." hoặc bỏ từ "${m[1]}" ở đầu câu.`
      });
    });

    // 2) Câu quá dài, không ngắt vế
    sentences.forEach(s => {
      const wc = countWords(s);
      if (wc > 42 && (s.match(/[,;:]/g) || []).length < 2) {
        issues.push({
          type: 'phrasing', severity: 'medium', title: 'Câu quá dài, ít ngắt vế', quote: s.substring(0, 60) + '...',
          message: `Câu dài ${wc} chữ nhưng gần như không có dấu phẩy ngắt vế → khó đọc, dễ lủng củng.`,
          suggestion: 'Tách thành 2 câu hoặc dùng dấu phẩy/liên từ để phân tách các vế.'
        });
      }
    });

    // 3) Sáo rỗng
    CLICHE_PATTERNS.forEach(it => {
      const m = text.match(it.pattern);
      if (m) issues.push({ type: 'cliche', severity: 'low', title: `Sáo rỗng: ${it.label}`, quote: m[0], message: 'Diễn đạt theo lối mòn, thiếu dấu ấn cá nhân.', suggestion: it.tip });
    });

    // 4) Chính tả / dùng từ sai
    const n = norm(text);
    SPELLING_FIXES.forEach(([wrong, right]) => {
      if (n.includes(wrong)) issues.push({ type: 'spelling', severity: 'medium', title: 'Sai chính tả / dùng từ', quote: wrong, message: `"${wrong}" là cách viết chưa chuẩn.`, suggestion: `Sửa thành "${right}".` });
    });

    // 5) Teencode, văn nói
    const inf = noQuote.match(INFORMAL_RE);
    if (inf) issues.push({ type: 'informal', severity: 'medium', title: 'Văn nói / viết tắt / teencode', quote: inf[0].trim(), message: 'Bài thi viết cần ngôn ngữ chuẩn mực, không dùng viết tắt, teencode, ký hiệu cảm xúc hay văn nói.', suggestion: 'Thay bằng từ ngữ trang trọng, đầy đủ.' });

    // 6) Lặp thừa / thừa từ
    const red = text.match(REDUNDANT_RE);
    if (red) issues.push({ type: 'phrasing', severity: 'medium', title: 'Thừa từ / dùng từ chồng chéo', quote: red[0], message: `Cụm "${red[0]}" bị thừa hoặc mâu thuẫn về ngữ pháp.`, suggestion: 'Chỉ giữ lại một từ có nghĩa tương đương.' });

    // 7) Viết hoa đầu câu
    if (/^[a-zàáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/.test(noQuote.trim())) {
      issues.push({ type: 'capital', severity: 'low', title: 'Quên viết hoa đầu đoạn', quote: noQuote.trim().slice(0, 20), message: 'Chữ đầu tiên của đoạn văn phải viết hoa.', suggestion: 'Viết hoa chữ cái đầu tiên.' });
    }
    const lowAfterDot = noQuote.match(/[.!?]\s+[a-zàáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]\w*/);
    if (lowAfterDot) issues.push({ type: 'capital', severity: 'low', title: 'Quên viết hoa sau dấu chấm', quote: lowAfterDot[0], message: 'Chữ đầu câu sau dấu chấm/hỏi/than phải viết hoa.', suggestion: 'Viết hoa chữ cái đầu mỗi câu.' });

    // 8) Dấu câu
    if (/\s[,.;:!?]/.test(noQuote) || /[,;:][^\s\d)"'”’»]/.test(noQuote.replace(/\d[.,]\d/g, '')) || /,,|;;|\.\./.test(noQuote.replace(/\.\.\./g, ''))) {
      issues.push({ type: 'punctuation', severity: 'low', title: 'Lỗi dấu câu / khoảng trắng', message: 'Có dấu câu dính liền chữ phía sau, thừa khoảng trắng trước dấu câu hoặc lặp dấu.', suggestion: 'Quy tắc: dấu câu dính chữ trước, cách một khoảng trắng với chữ sau.' });
    }
    if (!/[.!?…"'”’)]$/.test(text.trim())) {
      issues.push({ type: 'punctuation', severity: 'low', title: 'Chưa có dấu kết câu', message: 'Đoạn văn kết thúc mà không có dấu chấm.', suggestion: 'Thêm dấu chấm cuối đoạn.' });
    }

    // 9) Lặp kiểu mở câu
    const starters = {};
    sentences.forEach(s => { const w = norm(s).split(/\s+/)[0]; if (w && w.length >= 2) starters[w] = (starters[w] || 0) + 1; });
    Object.keys(starters).forEach(w => {
      if (starters[w] >= 3 && !['và', 'nhưng', 'vì', 'khi', 'nếu'].includes(w)) {
        issues.push({ type: 'phrasing', severity: 'low', title: 'Lặp cấu trúc mở câu', quote: `"${w}..." (${starters[w]} câu)`, message: `${starters[w]} câu liền cùng bắt đầu bằng "${w}", làm nhịp văn đơn điệu.`, suggestion: 'Đổi cách mở câu: dùng trạng ngữ, liên từ chuyển ý hoặc đảo trật tự câu.' });
      }
    });

    return issues;
  }

  /* ============================== PHÂN TÍCH NỘI DUNG ============================== */
  function analyzePoem(ctx, q) {
    const author = plain(q.author || ''), work = plain(q.work || '').replace(/\(.*$/, '').trim();
    const workCore = plain((q.work || '').replace(/\(.*?\)/g, ''));
    const poemLines = (q.poem || '').split(/\n/).map(l => plain(l.replace(/^\s*-\s*/, ''))).filter(l => l.length > 0);
    const poemPlain = poemLines.join(' ');
    const poemSyl = poemPlain ? poemPlain.split(' ') : [];

    const mentionAuthor = author && ctx.plainText.includes(author);
    const mentionWork = workCore && ctx.plainText.includes(workCore);

    // Dẫn thơ đúng (đếm số dòng thơ khác nhau được trích)
    const quotedLines = new Set();
    ctx.quotes.forEach(qt => {
      const qs = syllables(qt);
      if (qs.length < 2) return;
      poemLines.forEach((ln, i) => { if (lcsRun(qs, ln.split(' ')) >= Math.min(3, qs.length)) quotedLines.add(i); });
    });
    const quotesFromPoem = ctx.quotes.filter(qt => { const qs = syllables(qt); return qs.length >= 2 && lcsRun(qs, poemSyl) >= Math.min(2, qs.length); }).length;

    // Chép thơ không dấu ngoặc / diễn xuôi: so khớp 4-gram phần ngoài ngoặc kép với bài thơ
    const pg = ngrams(poemSyl, 4);
    const og = []; for (let i = 0; i + 4 <= ctx.outsideSyl.length; i++) og.push(ctx.outsideSyl.slice(i, i + 4).join(' '));
    const overlap = og.length ? og.filter(g => pg.has(g)).length / og.length : 0;
    const quoteWordShare = ctx.quotes.reduce((s, x) => s + countWords(x), 0) / Math.max(1, ctx.wordCount);

    // Họ nghệ thuật + chuỗi phân tích
    const famsUsed = Object.keys(ART_FAMILIES).filter(f => ART_FAMILIES[f].test(ctx.norm));
    let fullChain = 0, halfChain = 0;
    ctx.sentences.forEach(s => {
      const sn = norm(s);
      const hasArt = Object.keys(ART_FAMILIES).some(f => f !== 'hinh_anh' && ART_FAMILIES[f].test(sn)) || (ART_FAMILIES.hinh_anh.test(sn) && EFFECT_RE.test(sn));
      const hasEffect = EFFECT_RE.test(sn);
      const hasQuote = /['"“‘«]/.test(s) || (() => { const ss = syllables(s); return ss.length >= 4 && lcsRun(ss, poemSyl) >= 3; })();
      if (hasArt && hasEffect && hasQuote) fullChain++;
      else if ((hasArt && hasEffect) || (hasQuote && hasEffect)) halfChain++;
    });
    const chain = fullChain + 0.5 * halfChain;

    const emoCount = uniq((ctx.norm.match(new RegExp(EMOTION_RE.source, 'g')) || [])).length;
    const bio = BIO_RE.test(ctx.norm);
    const otherWorkMention = false;

    const retell = (famsUsed.length === 0 && chain < 0.5) || (overlap > 0.4 && chain < 1.5);
    return { mentionAuthor, mentionWork, quotedLines: quotedLines.size, quotesFromPoem, overlap, quoteWordShare, famsUsed, fullChain, halfChain, chain, emoCount, bio, retell, poemLineCount: poemLines.length, otherWorkMention };
  }

  function analyzeSocial(ctx, q) {
    const focus = q.focus || 'y_nghia';
    const rawTopic = plain(q.topic || '');
    const topicBody = rawTopic.replace(OPENING_PREFIXES, '');
    const phrases = topicBody.split(/ đối với | của | trong | khi | để | cho | ở /).map(s => s.trim()).filter(s => s.length > 1);
    const core = phrases[0] || topicBody;
    const coreToks = uniq(core.split(' ').filter(w => w.length >= 2 && !FUNC.has(w)));
    const coreHit = coreToks.length ? coreToks.filter(w => ctx.sylSet.has(w)).length / coreToks.length : 0;
    const topicToks = uniq(topicBody.split(' ').filter(w => w.length >= 2 && !FUNC.has(w)));
    const topicHit = topicToks.length ? topicToks.filter(w => ctx.sylSet.has(w)).length / topicToks.length : 0;

    const cnt = key => (ctx.norm.match(FOCUS_KEYS[key]) || []).length;
    const counts = { y_nghia: cnt('y_nghia'), tac_hai: cnt('tac_hai'), giai_phap: cnt('giai_phap') };
    const agents = uniq((ctx.norm.match(SOLUTION_AGENTS) || []));

    // Dẫn chứng thật: tên riêng, số liệu, hoặc khớp gợi ý đề
    let entities = [];
    ctx.sentences.forEach(s => {
      const toks = s.replace(/[“”"'‘’«»]/g, ' ').split(/\s+/).filter(Boolean).slice(1);
      let run = [];
      toks.concat(['.']).forEach(t => {
        if (/^\p{Lu}[\p{L}]+$/u.test(t) && t.length >= 2) run.push(t);
        else { if (run.length >= 2 || (run.length === 1 && run[0].length >= 4)) entities.push(run.join(' ')); run = []; }
      });
    });
    entities = uniq(entities).filter(e => !/^(Tuy|Bên|Hơn|Thứ|Trước|Tóm|Như|Vì|Do|Khi|Nếu)/.test(e));
    const numeric = /\b(19|20)\d{2}\b|\d+\s?%|\d+\s?(triệu|tỉ|tỷ|nghìn|người)/i.test(ctx.raw);
    const sugg = (q.suggestedEvidences || []).map(e => scoreRubricItem(e, ctx, 0.5).score);
    const suggHit = sugg.some(s => s >= 0.45);
    const marker = /(ví dụ|chẳng hạn|điển hình|tấm gương|câu chuyện|minh chứng|dẫn chứng|như trường hợp|có thể kể đến|tiêu biểu|nhớ đến|nhìn vào|thực tế cho thấy|theo (khảo sát|thống kê|báo cáo)|hiện tượng|thực trạng|nhiều bạn|không ít (người|bạn|học sinh)|biểu hiện|cứu trợ|bão lũ|đại dịch)/.test(ctx.norm);
    const defMarker = /(là |được hiểu|nghĩa là|có thể hiểu|chính là|đó là|hiểu là|bao gồm|chỉ việc|chỉ sự)/;
    const firstTwo = norm(ctx.sentences.slice(0, 2).join(' '));
    const hasDef = defMarker.test(firstTwo);
    const openTopic = coreToks.length ? coreToks.filter(w => syllables(firstTwo).includes(w)).length / coreToks.length : 0;

    const reasonConn = uniq(ctx.norm.match(/(bởi vì|bởi|vì vậy|vì thế|do đó|bởi vậy|nên|nhờ|giúp|khiến|dẫn đến|dẫn tới|từ đó|làm cho|góp phần|điều đó|nếu|chính vì|nguyên nhân|hệ quả|kết quả|có thể|cho phép|bởi lẽ|chính là|nhằm|cho nên|nhờ đó|qua đó|bởi thế|tạo ra|tạo nên|mang lại|đem lại|thay vì|mới có thể|chỉ khi|khi biết|khi đó|sẽ|để )/g) || []).length;
    const transitions = uniq(ctx.norm.match(/(trước hết|thứ nhất|thứ hai|bên cạnh đó|hơn nữa|hơn thế nữa|ngoài ra|mặt khác|đồng thời|thêm vào đó|không chỉ|tiếp theo|cuối cùng|một mặt|trước tiên|đầu tiên|giải pháp (then chốt|đầu tiên)|thứ ba|mà còn|tuy nhiên|đặc biệt|kế đến|cùng với|song song|tóm lại|có thể nói|như vậy|nhìn chung|ý nghĩa lớn nhất|đỉnh cao)/g) || []).length;
    const counter = /(tuy nhiên|ngược lại|trái lại|phê phán|đáng buồn|đáng tiếc|một bộ phận|không ít (người|bạn|học sinh)|vẫn còn|bên cạnh mặt|nếu không|ngược với|mặt trái|nhưng)/.test(ctx.norm);
    const selfLink = /(bản thân|chúng ta|mỗi (người|học sinh|cá nhân|chúng ta)|học sinh chúng ta|tuổi trẻ|người trẻ|thế hệ trẻ|giới trẻ|học sinh|con người)/.test(ctx.norm) && /(cần|hãy|nên|phải|rèn luyện|trau dồi|nỗ lực|ý thức|trách nhiệm|biết |giữ|trân trọng|làm chủ|vững bước|chủ động)/.test(ctx.norm);

    return { focus, coreHit, topicHit, openTopic, hasDef, counts, agents, entities, numeric, suggHit, marker, reasonConn, transitions, counter, selfLink };
  }

  /* ============================== HÀM CHÍNH ============================== */
  const STRUCT_CLOSE = /(tóm lại|có thể nói|nhìn chung|như vậy|chung quy|nói tóm lại|đoạn thơ (là|đã|khép|để lại|như)|bài thơ (là|đã|để lại)|tiếng lòng|bài học|nhắc nhở|gửi gắm|mỗi (chúng ta|người|học sinh|cá nhân)|người trẻ|thế hệ trẻ|chúng ta (cần|hãy|phải)|hãy|vì vậy|do vậy|dư âm|ngân vang|để lại|khúc ca|lời (nhắn|nhủ|khẳng định)|khép lại)/;

  function zeroResult(total, wordCount, issue, summary, breakdown) {
    return {
      version: VERSION, totalScore: total, wordCount, level: total >= 1 ? 'Yếu' : 'Không đạt',
      breakdown: breakdown || { format: 0, focus: 0, content: 0, expression: 0, creativity: 0 },
      issues: [issue], repetitions: [], deductions: [], strengths: [], coverage: [], plan: [], metrics: { words: wordCount },
      summaryFeedback: summary
    };
  }

  function gradeParagraph(text, type, questionData, opts) {
    opts = opts || {};
    const q = questionData || {};
    const rawText = (text || '').trim();
    const wordCount = countWords(rawText);

    // 0. TRỐNG / QUÁ NGẮN
    if (!rawText || wordCount < 5) {
      return zeroResult(0, wordCount, { type: 'format', severity: 'high', title: 'Chưa có nội dung bài làm', message: 'Bạn chưa viết bài hoặc bài viết dưới 5 chữ.', suggestion: 'Hãy viết đoạn văn khoảng 150 chữ theo yêu cầu đề bài.' }, 'Chưa hoàn thành bài viết. Điểm: 0.00 / 5.0đ.');
    }

    // 1. SPAM / GÕ KHÔNG DẤU
    const wordsList = rawText.split(/\s+/).filter(Boolean);
    const invalidWords = wordsList.filter(w => !isValidVietnameseWord(w));
    const invalidRatio = invalidWords.length / wordsList.length;
    let consecRepeat = 0;
    for (let i = 1; i < wordsList.length; i++) if (wordsList[i].toLowerCase() === wordsList[i - 1].toLowerCase()) consecRepeat++;
    const isSpam = (invalidWords.length >= 2 && invalidRatio >= 0.08) || invalidWords.length >= 3 || consecRepeat >= 3;
    if (isSpam) {
      return zeroResult(0, wordCount, { type: 'spam', severity: 'high', title: '⛔ PHÁT HIỆN TỪ VÔ NGHĨA / SPAM BÀN PHÍM', message: `Bài viết chứa các từ vô nghĩa hoặc gõ phím linh tinh (${invalidWords.slice(0, 8).join(', ')}...).`, suggestion: 'Hãy viết nghiêm túc bằng tiếng Việt chuẩn để được chấm chính xác.' }, '⛔ BÀI THI VI PHẠM DO SPAM CHỮ VÔ NGHĨA! Điểm số: 0.00 / 5.0đ.');
    }
    const accented = wordsList.filter(w => /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i.test(w)).length;
    if (wordCount >= 20 && accented / wordCount < 0.18) {
      return zeroResult(0, wordCount, { type: 'format', severity: 'high', title: '⛔ GÕ KHÔNG DẤU / KHÔNG PHẢI TIẾNG VIỆT CÓ DẤU', message: 'Bài viết gần như không có dấu tiếng Việt, không thể đánh giá nội dung và chính tả.', suggestion: 'Bật bộ gõ tiếng Việt (Telex/VNI) và viết lại có đầy đủ dấu.' }, '⛔ Bài viết không dấu nên bị 0.00 / 5.0đ.', { format: 0, focus: 0, content: 0, expression: 0, creativity: 0 });
    }

    // 2. NGỮ CẢNH & PHÂN TÍCH
    const ctx = buildCtx(rawText, type, q);
    const isPoem = type === 'cam_nhan_tho';
    const P = isPoem ? analyzePoem(ctx, q) : null;
    const S = isPoem ? null : analyzeSocial(ctx, q);

    // 3. CHỐNG CHÉP ĐOẠN VĂN MẪU
    let copyRatio = 0, copySource = '';
    if (!opts.skipCopyCheck) {
      const pool = [q.sampleParagraph];
      (window.LITERATURE_EXAM_DATA || []).forEach(e => { if (e.part1) pool.push(e.part1.sampleParagraph); if (e.part2) pool.push(e.part2.sampleParagraph); });
      const mine = ngrams(ctx.syl, 5);
      const myG = []; for (let i = 0; i + 5 <= ctx.syl.length; i++) myG.push(ctx.syl.slice(i, i + 5).join(' '));
      uniq(pool.filter(Boolean)).forEach(sp => {
        const sg = ngrams(syllables(sp), 5);
        const r = myG.length ? myG.filter(g => sg.has(g)).length / myG.length : 0;
        if (r > copyRatio) { copyRatio = r; copySource = sp; }
      });
    }

    // 4. KIỂM TRA LẠC ĐỀ
    const items = isPoem
      ? [...coverageList(q.keyMeanings, ctx, 0.4, 'meaning'), ...coverageList(q.keyArts, ctx, 0.5, 'art')]
      : coverageList(q.keyIdeas, ctx, 0.4, 'idea');
    const overallCover = items.length ? items.reduce((s, x) => s + x.score, 0) / items.length : 0;
    let offTopic = false;
    if (isPoem) {
      offTopic = !P.mentionAuthor && !P.mentionWork && P.quotesFromPoem === 0 && P.overlap < 0.08 && overallCover < 0.15;
    } else {
      const topicNorm = plain(q.topic || '');
      const hasTopicCluster = CLUSTERS.some(cluster => {
        const clusterMatchesTopic = cluster.some(keyword => topicNorm.includes(keyword));
        if (!clusterMatchesTopic) return false;
        const studentHay = ' ' + ctx.plainText + ' ';
        return cluster.some(w => studentHay.includes(' ' + w + ' '));
      });
      offTopic = (!hasTopicCluster && S.coreHit < 0.6) || (S.coreHit < 0.3 && overallCover < 0.18);
    }

    if (offTopic) {
      const isShort = wordCount < 60;
      const offScore = isShort ? 0 : 0.25;
      return {
        version: VERSION, totalScore: offScore, wordCount, level: isShort ? 'Không đạt' : 'Yếu',
        breakdown: { format: offScore, focus: 0, content: 0, expression: 0, creativity: 0 },
        issues: [{ type: 'off_topic', severity: 'high', title: '⛔ LẠC ĐỀ HOÀN TOÀN', message: isShort ? 'Bài viết quá ngắn và không chạm tới tác phẩm/vấn đề đề bài yêu cầu.' : 'Bài viết không chạm tới tác phẩm, đoạn thơ hay vấn đề nghị luận mà đề yêu cầu.', suggestion: isPoem ? 'Đọc kỹ đoạn thơ, nêu đúng tên tác giả - tác phẩm và phân tích hình ảnh, nghệ thuật trong đoạn.' : 'Đọc kỹ đề, nêu đúng vấn đề cần bàn trong câu mở đoạn.' }],
        repetitions: [], deductions: [], strengths: [], coverage: items, plan: [], metrics: { words: wordCount },
        summaryFeedback: isShort ? '⛔ BÀI VIẾT LẠC ĐỀ / VÔ NGHĨA & QUÁ NGẮN. Không được tính điểm: 0.00 / 5.0đ.' : '⛔ BÀI VIẾT LẠC ĐỀ HOÀN TOÀN. Chỉ cho điểm khuyến khích hình thức: 0.25 / 5.0đ.'
      };
    }

    // 5. ====== CHẤM BAREM ======
    const deductions = []; const strengths = []; const issues = [];
    const lose = (criterion, lost, reason, fix) => { if (lost >= 0.05) deductions.push({ criterion, lost: round2(lost), reason, fix }); };

    const sentCount = ctx.sentences.length;
    const lens = ctx.sentences.map(countWords);
    const avgLen = lens.length ? lens.reduce((a, b) => a + b, 0) / lens.length : 0;
    const ttr = ctx.syl.length ? new Set(ctx.syl).size / ctx.syl.length : 0;

    // ---- (A) HÌNH THỨC 0.5 ----
    let formatScore = 0;
    const hasLineBreaks = /\r?\n/.test(rawText);
    if (hasLineBreaks) {
      issues.push({ type: 'format', severity: 'high', title: 'VI PHẠM QUY CÁCH ĐOẠN VĂN', message: 'Bạn đã bấm Enter xuống dòng giữa bài. Đoạn văn phải viết liền mạch, không ngắt dòng.', suggestion: 'Xóa các dấu xuống dòng để đưa bài về một đoạn văn duy nhất.' });
      lose('format', 0.5, 'Xuống dòng giữa đoạn văn', 'Viết liền mạch thành một đoạn, không bấm Enter.');
    } else {
      let lenPts = 0.15;
      if (wordCount < 60) lenPts = 0; else if (wordCount < 100 || wordCount > 240) lenPts = 0.05; else if (wordCount < 120 || wordCount > 215) lenPts = 0.1;
      if (wordCount < 120) { issues.push({ type: 'format', severity: wordCount < 90 ? 'high' : 'medium', title: wordCount < 60 ? 'Dung lượng quá ngắn' : 'Dung lượng hơi ngắn', message: `Bài có ${wordCount} chữ (chuẩn ~150 chữ, nên viết 120–200).`, suggestion: 'Thêm 1–2 câu phân tích sâu hoặc một dẫn chứng/hình ảnh cụ thể.' }); }
      else if (wordCount > 215) { issues.push({ type: 'format', severity: 'low', title: 'Dung lượng hơi dài', message: `Bài có ${wordCount} chữ (chuẩn ~150 chữ), dễ bị trừ vì vượt dung lượng.`, suggestion: 'Lược bớt từ ngữ rườm rà, giữ ý chính.' }); }
      else strengths.push(`Dung lượng chuẩn (${wordCount} chữ).`);
      lose('format', 0.15 - lenPts, `Dung lượng ${wordCount} chữ chưa chuẩn (nên 120–200 chữ)`, wordCount < 120 ? 'Viết thêm cho đủ ~150 chữ.' : 'Cô đọng bớt cho gần 150 chữ.');

      // Cấu trúc Mở - Thân - Kết
      const firstTwo = ctx.sentences.slice(0, 2).join(' '); const lastTwo = ctx.sentences.slice(-2).join(' ');
      let openOk;
      if (isPoem) openOk = P.mentionAuthor || P.mentionWork || /(bài thơ|đoạn thơ|tác phẩm|khổ thơ)/.test(norm(firstTwo));
      else openOk = S.openTopic >= 0.5 || (S.coreHit >= 0.5 && S.hasDef) || S.openTopic >= 0.34;
      const lastSent = norm(ctx.sentences[sentCount - 1] || '');
      const closeOk = STRUCT_CLOSE.test(norm(lastTwo)) || (countWords(lastSent) >= 8 && /(không chỉ|chính là|trở thành|khi biết|mới là|sẽ (là|giúp|trở|không)|đã (trở|khẳng|để)|minh chứng|là (chiếc|cách|lời|khúc|hành trang)|thắp sáng|vững bước|làm chủ|đoạn thơ|bài thơ|tác phẩm|mỗi)/.test(lastSent));
      const bodyOk = sentCount >= 4;
      const openPts = openOk ? 0.1 : (S && S.openTopic > 0 ? 0.05 : 0.03);
      const closePts = closeOk ? 0.1 : (countWords(ctx.sentences[sentCount - 1] || '') >= 8 ? 0.03 : 0);
      const bodyPts = bodyOk ? 0.05 : (sentCount >= 3 ? 0.03 : 0);
      if (openOk) strengths.push(isPoem ? 'Mở đoạn nêu đúng tác giả – tác phẩm/đoạn thơ.' : 'Mở đoạn nêu đúng vấn đề nghị luận.');
      else { issues.push({ type: 'structure', severity: 'medium', title: 'Mở đoạn chưa rõ', message: isPoem ? 'Câu đầu chưa nêu tên tác giả, tên tác phẩm hoặc đoạn thơ cần cảm nhận.' : 'Câu đầu chưa nêu trực tiếp vấn đề cần bàn (và chưa giải thích ngắn gọn).', suggestion: isPoem ? 'Mẫu: "Trong bài thơ \'…\', [tác giả] đã … qua đoạn thơ …".' : 'Mẫu: "[Vấn đề] là …, có ý nghĩa/tác hại … đối với …".' }); }
      lose('format', 0.1 - openPts, 'Mở đoạn chưa nêu đúng đối tượng nghị luận', isPoem ? 'Câu 1 nêu rõ tên tác giả, tác phẩm và nhận định chung về đoạn thơ.' : 'Câu 1 nêu vấn đề + giải thích ngắn.');
      if (closeOk) strengths.push('Kết đoạn khái quát/nâng tầm vấn đề.');
      else { issues.push({ type: 'structure', severity: 'medium', title: 'Thiếu kết đoạn', message: 'Câu cuối chưa khái quát giá trị đoạn thơ/vấn đề hoặc nêu bài học.', suggestion: 'Kết bằng một câu: "Có thể nói… / Tóm lại… + bài học hoặc ý nghĩa nâng tầm".' }); }
      lose('format', 0.1 - closePts, 'Kết đoạn chưa khái quát', 'Thêm 1 câu kết khái quát giá trị/bài học.');
      lose('format', 0.05 - bodyPts, 'Thân đoạn còn ít câu', 'Triển khai thân đoạn tối thiểu 3 câu có chuyển ý.');
      formatScore = lenPts + openPts + closePts + bodyPts;
    }
    formatScore = clamp(formatScore, 0, 0.5);

    // ---- (B) TRỌNG TÂM 0.5 & (C) NỘI DUNG 2.5 ----
    let focusScore = 0, contentScore = 0;
    if (isPoem) {
      const meaning = coverageList(q.keyMeanings, ctx, 0.4, 'meaning');
      const arts = coverageList(q.keyArts, ctx, 0.5, 'art');
      const meaningMass = mass(meaning, 0.8);
      const ownArt = clamp(P.chain / 3, 0, 1);
      const artMass = Math.max(mass(arts, 0.65), 0.85 * ownArt);

      let aPts = clamp(Math.max(meaningMass, Math.min(0.35, P.emoCount * 0.08)) * 1.0, 0, 1.0);
      let bPts = artMass * 0.8;
      const cPts = P.chain >= 3 ? 0.7 : P.chain >= 2 ? 0.55 : P.chain >= 1 ? 0.35 : (P.quotesFromPoem >= 1 ? 0.1 : 0);
      if (P.retell) {
        aPts *= 0.6; bPts *= 0.5;
        issues.push({ type: 'content', severity: 'high', title: 'Nguy cơ DIỄN XUÔI THƠ', message: P.overlap > 0.4 ? 'Phần lớn câu chữ lặp lại nguyên văn đoạn thơ (chép thơ/kể lại), ít phân tích.' : 'Rất ít từ ngữ phân tích nghệ thuật (từ láy, nhân hóa, điệp, nhịp thơ, hình ảnh...) và tác dụng của chúng.', suggestion: 'Mỗi ý phân tích theo chuỗi: DẪN THƠ → BIỆN PHÁP/HÌNH ẢNH → TÁC DỤNG (gợi/khiến/thể hiện...) → CẢM NHẬN của em.' });
      } else if (P.overlap > 0.22 && ctx.quotes.length === 0 && P.quotesFromPoem === 0) {
        issues.push({ type: 'content', severity: 'low', title: 'Chép thơ không đặt trong ngoặc kép', message: 'Có nhiều cụm trùng với đoạn thơ nhưng không đặt trong dấu ngoặc kép.', suggestion: 'Khi trích thơ hãy đặt trong dấu nháy/ngoặc kép và phân tích ngay sau đó.' });
      }
      if (P.quoteWordShare > 0.5) {
        bPts *= 0.8; issues.push({ type: 'content', severity: 'medium', title: 'Trích thơ quá nhiều', message: 'Hơn một nửa bài là lời thơ trích dẫn, phần lời bình còn mỏng.', suggestion: 'Chỉ trích những từ/cụm có giá trị nghệ thuật rồi phân tích.' });
      }
      if (P.fullChain >= 2) strengths.push(`Phân tích có chuỗi "dẫn thơ → nghệ thuật → tác dụng" (${P.fullChain} câu đạt chuẩn).`);
      if (P.quotedLines >= 3) strengths.push(`Dẫn đúng ${P.quotedLines} dòng thơ khác nhau – bám sát đoạn thơ.`);
      if (P.famsUsed.length >= 3) strengths.push(`Nêu được ${P.famsUsed.length} phương diện nghệ thuật khác nhau.`);
      if (meaningMass >= 0.85) strengths.push('Nắm được nội dung – cảm xúc chủ đạo của đoạn thơ.');

      lose('content', 1.0 - aPts, 'Chưa làm rõ nội dung/cảm xúc chủ đạo của đoạn thơ', meaning.find(m => m.status !== 'full') ? `Làm rõ ý: ${meaning.find(m => m.status !== 'full').label}` : 'Nêu rõ bức tranh và tâm trạng nhà thơ.');
      const missArt = arts.filter(a => a.status === 'missing').slice(0, 2).map(a => a.label);
      lose('content', 0.8 - bPts, 'Chưa khai thác đủ nét nghệ thuật đặc sắc của đoạn thơ', missArt.length ? `Bổ sung phân tích: ${missArt.join(' | ')}` : 'Nêu thêm 1–2 nét nghệ thuật và tác dụng.');
      lose('content', 0.7 - cPts, 'Phân tích chưa theo chuỗi dẫn thơ → nghệ thuật → tác dụng', 'Sau mỗi dẫn chứng thơ phải nêu biện pháp và hiệu quả biểu đạt.');
      contentScore = aPts + bPts + cPts;
      P.coverage = [...meaning, ...arts];

      // Trọng tâm
      let f1 = (P.mentionAuthor || P.mentionWork) ? 0.2 : (/(bài thơ|đoạn thơ)/.test(ctx.norm) ? 0.1 : 0);
      let f2 = P.quotedLines >= 2 ? 0.2 : (P.quotedLines === 1 || P.quotesFromPoem >= 1 ? 0.12 : (P.overlap > 0.1 ? 0.08 : 0));
      let f3 = 0.1;
      if (P.bio) { f3 = 0; issues.push({ type: 'focus', severity: 'medium', title: 'Lan man sang tiểu sử tác giả', message: 'Đoạn văn cảm nhận không cần kể tiểu sử, năm sinh, quê quán.', suggestion: 'Dành dung lượng để phân tích đoạn thơ được yêu cầu.' }); }
      if (P.quotedLines === 0 && P.quotesFromPoem === 0) { issues.push({ type: 'focus', severity: 'medium', title: 'Chưa bám vào câu chữ trong đoạn thơ', message: 'Chưa trích dẫn từ ngữ, hình ảnh cụ thể nào từ đoạn thơ.', suggestion: 'Trích 3–4 từ/cụm thơ tiêu biểu đặt trong ngoặc kép.' }); }
      lose('focus', 0.2 - f1, 'Chưa nêu rõ tác giả – tác phẩm', 'Nêu tên tác giả, bài thơ trong câu mở đoạn.');
      lose('focus', 0.2 - f2, 'Chưa bám sát câu chữ đoạn thơ', 'Dẫn ít nhất 3 từ/cụm thơ cụ thể rồi phân tích.');
      lose('focus', 0.1 - f3, 'Lan man ngoài yêu cầu (tiểu sử...)', 'Bỏ phần tiểu sử, giữ phần cảm nhận đoạn thơ.');
      focusScore = f1 + f2 + f3;
    } else {
      const ideas = coverageList(q.keyIdeas, ctx, 0.4, 'idea');
      let ideaMass = mass(ideas, 0.75);
      const f = S.focus;
      const c = S.counts;
      let focusPts = 0.5;

      if (f === 'y_nghia') {
        if (c.giai_phap >= 4 && c.giai_phap > c.y_nghia + 2) { focusPts -= 0.25; ideaMass *= 0.75; issues.push({ type: 'focus', severity: 'high', title: 'LỆCH TRỌNG TÂM: đang viết sang GIẢI PHÁP', message: 'Đề yêu cầu bàn về Ý NGHĨA nhưng bài có quá nhiều câu nêu giải pháp (cần/nên/hãy...).', suggestion: 'Làm rõ: giá trị này giúp con người trưởng thành thế nào? Đem lại điều gì cho xã hội?' }); }
        else if (c.y_nghia === 0) { focusPts -= 0.3; ideaMass *= 0.7; issues.push({ type: 'focus', severity: 'high', title: 'Chưa nêu rõ Ý NGHĨA', message: 'Chưa thấy các từ khóa chỉ vai trò, giá trị, lợi ích của vấn đề.', suggestion: 'Nêu ý nghĩa với bản thân (rèn luyện, trưởng thành) và với xã hội/tương lai.' }); }
      } else if (f === 'tac_hai') {
        if (c.tac_hai === 0) { focusPts -= 0.3; ideaMass *= 0.6; issues.push({ type: 'focus', severity: 'high', title: 'Chưa làm nổi bật TÁC HẠI', message: 'Chưa nhấn mạnh hậu quả, hệ lụy tiêu cực mà vấn đề gây ra.', suggestion: 'Chỉ ra tác hại: bào mòn thời gian, ý chí, kết quả học tập, tâm lý, tương lai...' }); }
        else if (c.giai_phap >= 5 && c.giai_phap > c.tac_hai + 3) { focusPts -= 0.15; ideaMass *= 0.85; issues.push({ type: 'focus', severity: 'medium', title: 'Lệch sang giải pháp', message: 'Đề bàn về TÁC HẠI nhưng bài thiên về nêu giải pháp.', suggestion: 'Dành phần lớn dung lượng phân tích hậu quả, chỉ nhắc giải pháp ở câu kết.' }); }
      } else if (f === 'giai_phap') {
        if (c.giai_phap < 2) { focusPts -= 0.3; ideaMass *= 0.6; issues.push({ type: 'focus', severity: 'high', title: 'Chưa nêu rõ GIẢI PHÁP', message: 'Số lượng giải pháp cụ thể quá ít.', suggestion: 'Nêu 2–3 giải pháp: nhận thức, hành động của bản thân, vai trò gia đình/nhà trường/xã hội.' }); }
        else if (S.agents.length < 2) { focusPts -= 0.1; issues.push({ type: 'focus', severity: 'low', title: 'Giải pháp chưa đa chiều', message: 'Mới nêu giải pháp từ một phía.', suggestion: 'Kết hợp vai trò của bản thân với gia đình, nhà trường, xã hội.' }); }
        else strengths.push('Giải pháp đa chiều (bản thân – gia đình – nhà trường – xã hội).');
      }
      if (S.coreHit < 0.5) { focusPts -= 0.1; }
      focusPts = clamp(focusPts, 0, 0.5);

      // Nội dung nghị luận
      let defPts = S.hasDef && S.openTopic >= 0.34 ? 0.5 : (S.openTopic >= 0.34 || S.coreHit >= 0.5 ? 0.3 : (S.hasDef ? 0.15 : 0));
      const ideaPts = ideaMass * 1.0;
      let reasonPts = (S.reasonConn >= 4 ? 0.25 : S.reasonConn === 3 ? 0.22 : S.reasonConn === 2 ? 0.16 : S.reasonConn === 1 ? 0.08 : 0) + (S.transitions >= 2 ? 0.15 : S.transitions === 1 ? 0.09 : 0);
      let evPts = 0;
      const realEv = S.entities.length > 0 || S.numeric || S.suggHit;
      if (realEv && S.marker) evPts = 0.4; else if (realEv) evPts = 0.34; else if (S.marker) evPts = 0.22;
      let extraPts = (S.counter && S.selfLink) ? 0.2 : ((S.counter || S.selfLink) ? 0.14 : 0);

      if (realEv) strengths.push(S.entities.length ? `Dẫn chứng cụ thể: ${S.entities.slice(0, 2).join(', ')}.` : 'Dẫn chứng/số liệu cụ thể, có sức thuyết phục.');
      else issues.push({ type: 'evidence', severity: 'medium', title: 'Thiếu dẫn chứng thực tế', message: 'Chưa có người thật việc thật hoặc số liệu cụ thể (nói "như nhiều bạn" chưa tính là dẫn chứng).', suggestion: 'Thêm 1 câu dẫn chứng 1–2 dòng: tên người/sự kiện/số liệu + điều họ làm được.' });
      if (S.transitions >= 2 && S.reasonConn >= 3) strengths.push('Lập luận mạch lạc, có từ nối chuyển ý.');
      if (S.counter) strengths.push('Có yếu tố phản đề/mở rộng vấn đề.');
      if (S.hasDef && S.openTopic >= 0.34) strengths.push('Có giải thích khái niệm ngay từ mở đoạn.');
      if (ideaMass >= 0.85) strengths.push('Bao quát được các luận điểm chính của đề.');

      const missIdea = ideas.filter(x => x.status !== 'full').slice(0, 2).map(x => x.label);
      lose('content', 0.5 - defPts, 'Chưa giải thích/nêu rõ vấn đề ngay từ đầu', 'Câu 1: "[Vấn đề] là …" – giải thích ngắn rồi nêu hướng bàn.');
      lose('content', 1.0 - ideaPts, 'Chưa triển khai đủ luận điểm theo trọng tâm đề', missIdea.length ? `Bổ sung ý: ${missIdea.join(' | ')}` : 'Thêm luận điểm.');
      lose('content', 0.4 - reasonPts, 'Lí lẽ/liên kết chưa chặt (ít từ nối nguyên nhân – kết quả, chuyển ý)', 'Dùng: trước hết, bên cạnh đó, bởi vì…nên, từ đó, do đó...');
      lose('content', 0.4 - evPts, 'Dẫn chứng chưa cụ thể', 'Nêu tên người/sự việc/số liệu thật + ý nghĩa của nó.');
      lose('content', 0.2 - extraPts, 'Chưa có phản đề hoặc liên hệ bản thân', 'Thêm 1 câu "Tuy nhiên..." hoặc liên hệ trách nhiệm của học sinh.');
      contentScore = defPts + ideaPts + reasonPts + evPts + extraPts;
      S.coverage = ideas;
      focusScore = focusPts;
      lose('focus', 0.5 - focusPts, 'Chưa bám đúng trọng tâm đề (Ý nghĩa / Tác hại / Giải pháp)', 'Đọc lại yêu cầu của đề và dồn ý vào đúng trọng tâm.');
    }
    focusScore = clamp(focusScore, 0, 0.5);
    contentScore = clamp(contentScore, 0, 2.5);

    // ---- (D) DIỄN ĐẠT 1.0 ----
    const grammarIssues = detectGrammarIssues(rawText);
    const exempt = new Set([...(isPoem ? syllables((q.author || '') + ' ' + (q.work || '') + ' thơ nghệ thuật hình ảnh tác giả') : syllables(q.topic || '')), ...(S ? [] : [])]);
    const repIssues = detectRepetitions(rawText, exempt);
    let expr = 1.0;
    const cntType = t => grammarIssues.filter(i => i.type === t).length;
    const hi = grammarIssues.filter(i => i.severity === 'high').length;
    const dGram = Math.min(0.4, hi * 0.25);
    const dSpell = Math.min(0.3, cntType('spelling') * 0.1);
    const dInf = Math.min(0.3, cntType('informal') * 0.15);
    const dPhr = Math.min(0.25, cntType('phrasing') * 0.1);
    const dRep = Math.min(0.2, repIssues.length * 0.1);
    const dCap = Math.min(0.1, cntType('capital') * 0.05 + cntType('punctuation') * 0.03);
    const dCli = Math.min(0.1, cntType('cliche') * 0.05);
    const dInv = Math.min(0.2, invalidWords.length * 0.1);
    lose('expression', dGram, 'Câu què / thiếu chủ ngữ', 'Thêm chủ ngữ rõ ràng cho câu mở đầu bằng "Qua/Bằng/Với...".');
    lose('expression', dSpell, 'Sai chính tả/dùng từ', grammarIssues.filter(i => i.type === 'spelling').map(i => `${i.quote} → ${i.suggestion}`).join('; ') || 'Rà lại chính tả.');
    lose('expression', dInf, 'Dùng văn nói/teencode', 'Dùng ngôn ngữ trang trọng, viết đầy đủ từ.');
    lose('expression', dPhr, 'Câu dài, thừa từ hoặc lặp cấu trúc', 'Tách câu dài, bỏ từ thừa, đa dạng cách mở câu.');
    lose('expression', dRep, 'Lặp từ nhiều lần', repIssues.length ? `Thay từ "${repIssues[0].word}" bằng từ đồng nghĩa.` : '');
    lose('expression', dCap + dCli + dInv, 'Lỗi viết hoa, dấu câu, sáo rỗng', 'Rà soát viết hoa đầu câu, dấu chấm, bỏ câu sáo.');
    expr = clamp(1.0 - dGram - dSpell - dInf - dPhr - dRep - dCap - dCli - dInv, 0.1, 1.0);
    const mainExpressionIssues = grammarIssues.filter(i => ['grammar', 'phrasing', 'spelling', 'informal'].includes(i.type)).length;
    if (mainExpressionIssues === 0 && repIssues.length === 0) strengths.push('Diễn đạt sạch lỗi: câu cú rõ ràng, không lặp từ, chính tả chuẩn.');
    if (avgLen > 38) { expr = Math.max(0.1, expr - 0.1); issues.push({ type: 'phrasing', severity: 'low', title: 'Câu trung bình khá dài', message: `Độ dài câu trung bình ${avgLen.toFixed(0)} chữ, dễ làm lời văn nặng nề.`, suggestion: 'Xen kẽ câu ngắn và dài để tạo nhịp.' }); lose('expression', 0.1, 'Câu văn trung bình quá dài', 'Xen câu ngắn giữa các câu dài.'); }

    // ---- (E) CẢM XÚC & SÁNG TẠO 0.5 ----
    const emoOwn = uniq(ctx.norm.match(new RegExp(EMOTION_RE.source, 'g')) || []).length;
    const imagery = (ctx.norm.match(new RegExp(IMAGERY_RE.source, 'g')) || []).length;
    const varLen = lens.length >= 3 ? Math.sqrt(lens.reduce((s, l) => s + Math.pow(l - avgLen, 2), 0) / lens.length) : 0;
    const closingLesson = /(bài học|nhắc nhở|hãy|mỗi (chúng ta|người|học sinh)|thế hệ|trân qúy|trân trọng|khát vọng|thức tỉnh|ngân vang|dư âm|vững bước|làm chủ|thắp sáng|minh chứng|phẩm giá|hành trang|sứ mệnh|trách nhiệm|khúc ca|lối sống|gắn kết|tri ân|kiên định|vô giá)/.test(norm(ctx.sentences.slice(-1).join(' ')));
    let cre = Math.min(0.15, emoOwn * 0.06) + (imagery >= 2 ? 0.15 : imagery === 1 ? 0.08 : 0) + (ttr >= 0.58 && wordCount >= 100 ? 0.1 : (ttr >= 0.5 ? 0.05 : 0)) + (varLen >= 5 ? 0.05 : 0) + (closingLesson ? 0.1 : 0);
    cre = clamp(cre, 0, 0.5);
    if (wordCount < 60) cre = 0;
    if (imagery >= 2) strengths.push('Có hình ảnh, cách nói giàu sức gợi (so sánh/ẩn dụ của riêng em).');
    if (cre >= 0.4) strengths.push('Văn có cảm xúc, từ ngữ phong phú.');
    lose('creativity', 0.5 - cre, 'Văn còn khô, ít hình ảnh/cảm xúc riêng', 'Thêm 1 hình ảnh so sánh/ẩn dụ của riêng em và 1–2 từ ngữ bộc lộ cảm xúc.');

    // 6. TRẦN ĐIỂM THEO DUNG LƯỢNG
    if (wordCount < 60) { contentScore = Math.min(contentScore, 0.9); focusScore = Math.min(focusScore, 0.25); expr = Math.min(expr, 0.4); }
    else if (wordCount < 100) { contentScore = Math.min(contentScore, 1.6); }

    // 7. TRỪ ĐIỂM CHÉP VĂN MẪU
    let copyCap = 5.0;
    if (copyRatio >= 0.55) {
      copyCap = 1.0; issues.unshift({ type: 'copy', severity: 'high', title: '⛔ SAO CHÉP ĐOẠN VĂN MẪU', message: `Khoảng ${Math.round(copyRatio * 100)}% bài trùng với đoạn văn mẫu có sẵn trong hệ thống. Chép mẫu không phản ánh năng lực của em.`, suggestion: 'Hãy tự viết bằng lời của mình; có thể dùng mẫu để học cấu trúc và cách phân tích.' });
    } else if (copyRatio >= 0.3) {
      copyCap = 3.0; issues.unshift({ type: 'copy', severity: 'high', title: '⚠️ GIỐNG ĐOẠN VĂN MẪU', message: `Khoảng ${Math.round(copyRatio * 100)}% bài trùng với đoạn văn mẫu.`, suggestion: 'Diễn đạt lại bằng ý và lời của riêng em.' });
    }

    // 8. TỔNG HỢP
    let total = formatScore + focusScore + contentScore + expr + cre;
    total = Math.min(copyCap, clamp(round2(total), 0, 5.0));
    if (copyCap < 5.0) deductions.unshift({ criterion: 'integrity', lost: round2(Math.max(0, formatScore + focusScore + contentScore + expr + cre - total)), reason: 'Bài trùng đoạn văn mẫu', fix: 'Tự viết bằng lời của em.' });

    const allIssues = [...issues, ...grammarIssues.filter(i => !['capital', 'punctuation', 'cliche'].includes(i.type) || true)];
    // loại trùng tiêu đề
    const seen = new Set(); const finalIssues = allIssues.filter(i => { const k = i.title + (i.quote || ''); if (seen.has(k)) return false; seen.add(k); return true; });
    const order = { high: 0, medium: 1, low: 2 };
    finalIssues.sort((a, b) => order[a.severity] - order[b.severity]);

    // Kế hoạch sửa để tăng điểm
    const plan = copyCap < 5.0 ? [{ gain: round2(Math.max(0, formatScore + focusScore + contentScore + expr + cre - total)), criterion: 'integrity', action: 'Tự viết lại bằng ý và lời của em; chỉ học cấu trúc và cách phân tích từ đoạn mẫu.', why: 'Bài trùng đoạn văn mẫu' }] : deductions.filter(d => d.fix && d.criterion !== 'integrity').sort((a, b) => b.lost - a.lost).slice(0, 3).map(d => ({ gain: d.lost, criterion: d.criterion, action: d.fix, why: d.reason }));

    const level = total >= 4.5 ? 'Xuất sắc' : total >= 3.75 ? 'Giỏi' : total >= 3.0 ? 'Khá' : total >= 2.0 ? 'Trung bình' : total >= 1.0 ? 'Yếu' : 'Kém';
    const summaryFeedback = total >= 4.5 ? 'Đoạn văn xuất sắc! Bám sát đáp án, lập luận/phân tích chặt, diễn đạt giàu cảm xúc.'
      : total >= 3.75 ? 'Bài viết tốt, hiểu đề và hành văn lưu loát. Chỉ cần trau chuốt thêm vài điểm (xem "3 việc nên sửa") để tiến sát điểm tối đa.'
        : total >= 3.0 ? 'Bài đạt mức khá. Cần bám sát hơn vào đáp án/trọng tâm và làm rõ chuỗi phân tích – lập luận.'
          : total >= 2.0 ? 'Bài mới đạt mức trung bình: còn thiếu ý chính hoặc diễn đạt lủng củng. Hãy làm theo 3 việc ưu tiên bên dưới.'
            : 'Chưa đạt yêu cầu: bài sơ sài hoặc mắc nhiều lỗi nghiêm trọng.';

    const metrics = {
      words: wordCount, sentences: sentCount, avgSentence: round2(avgLen), lexicalRichness: round2(ttr),
      quotes: ctx.quotes.length, analysisChains: isPoem ? round2(P.chain) : null, artDevices: isPoem ? P.famsUsed.length : null,
      evidence: !isPoem ? S.entities : null, copyRatio: round2(copyRatio), quotedPoemLines: isPoem ? P.quotedLines : null
    };

    return {
      version: VERSION, totalScore: total, wordCount, level,
      breakdown: { format: round2(formatScore), focus: round2(focusScore), content: round2(contentScore), expression: round2(expr), creativity: round2(cre) },
      issues: finalIssues, repetitions: repIssues, deductions: deductions.sort((a, b) => b.lost - a.lost),
      strengths: uniq(strengths), coverage: (isPoem ? P.coverage : S.coverage) || [], plan, metrics, summaryFeedback
    };
  }

  window.LiteratureGrader = { version: VERSION, countWords, splitSentences, detectRepetitions, detectGrammarIssues, gradeParagraph, isValidVietnameseWord };
})(window);
