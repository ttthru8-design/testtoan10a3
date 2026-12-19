/**
 * HELIORA — GRADE 10 LITERATURE RUBRIC & SENTENCE DIAGNOSTIC ENGINE (v3.0)
 *
 * Principles:
 * 1. Dedicated rubrics per task: Reading (5 criteria), Paragraph (8 criteria), Essay (10 criteria).
 * 2. Semantic/paraphrase clustering & analytical depth signals (not sample-essay comparison).
 * 3. Zero double-penalty accounting via single-deduction fault ledger.
 * 4. Explicit confidence/uncertainty indicator + strict AI-estimate vs Official-Teacher-Score distinction.
 * 5. Full 15-category sentence-level diagnostics with explanations, fix rules & non-destructive rewrites.
 */
(function (global) {
  "use strict";

  var VERSION = "3.0.0";

  // ==================== 1. VIETNAMESE TEXT & PHONOLOGY UTILITIES ====================

  function normalizeUnicode(str) {
    return String(str || "").normalize("NFC");
  }

  function stripDiacritics(str) {
    return String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/Đ/g, "D");
  }

  function toFoldedLower(str) {
    return stripDiacritics(normalizeUnicode(str)).toLowerCase();
  }

  function escapeRegExp(s) {
    return String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  var VIET_STOPWORDS = new Set([
    "la", "va", "cua", "nhung", "cac", "mot", "cho", "de", "khi", "trong", "voi",
    "khong", "duoc", "nguoi", "ta", "chung", "em", "minh", "ban", "da", "se", "dang",
    "cung", "ma", "nhu", "the", "nay", "do", "ay", "thi", "roi", "rat", "nhieu",
    "hon", "nhat", "nhung", "nham", "ve", "tu", "den", "len", "xuong", "ra", "vao",
    "lai", "di", "con", "van", "chi", "co", "khong", "phai", "moi", "tung", "deu",
    "bai", "tho", "truyen", "van", "doan", "tac", "gia", "pham"
  ]);

  var LOANWORDS = new Set([
    "mentor", "internet", "video", "radio", "email", "online", "offline", "stress",
    "robot", "pastel", "podcast", "laptop", "smartphone", "edison", "copecnic",
    "steve", "jobs", "facebook", "tiktok", "youtube", "fanpage", "feedback",
    "review", "checklist", "logic", "kilomet", "hecta", "gram", "pixel"
  ]);

  var VALID_ONSETS = new Set([
    "", "b", "c", "ch", "d", "g", "gh", "gi", "h", "k", "kh", "l", "m",
    "n", "ng", "ngh", "nh", "p", "ph", "qu", "q", "r", "s", "t", "th", "tr", "v", "x"
  ]);

  var VALID_CODAS = new Set(["", "c", "ch", "m", "n", "ng", "nh", "p", "t", "i", "y", "o", "u"]);
  var VOWELS = new Set(["a", "e", "i", "o", "u", "y"]);

  function isValidVietnameseWord(raw) {
    var w = normalizeUnicode(raw).replace(/^[^a-zA-ZÀ-ỹđĐ]+|[^a-zA-ZÀ-ỹđĐ]+$/g, "");
    if (!w) return true;
    if (/^\d+([.,/%-]\d+)*$/.test(w)) return true;
    if (w.length === 1) return /^[aAeEiIoOuUyYà-ỹ]$/.test(w) || /^[0-9]$/.test(w);
    if (w.length > 9) return LOANWORDS.has(toFoldedLower(w));

    var folded = toFoldedLower(w);
    if (folded === "gi") return true;
    if (LOANWORDS.has(folded)) return true;
    if (!/^[a-z]+$/.test(folded)) return false;

    // Catch obvious keyboard mashes (same char repeated 3+, rare foreign clusters)
    if (/(.)\1\1/.test(folded)) return false;
    if (/[fjzw]/.test(folded)) return false;

    // Separate onset + rhyme
    var idx = 0;
    if (folded.indexOf("ngh") === 0) idx = 3;
    else if (/^(ch|gh|gi|kh|ng|nh|ph|qu|th|tr)/.test(folded)) idx = 2;
    else if (!VOWELS.has(folded[0])) idx = 1;

    var onset = folded.slice(0, idx);
    var rest = folded.slice(idx);
    if (onset && !VALID_ONSETS.has(onset)) return false;
    if (!rest) return false;

    // Special gi/qu handling
    if (onset === "gi" && VOWELS.has(rest[0])) {
      // ok
    } else if (onset === "gi") {
      rest = "i" + rest;
    }

    var vowelEnd = 0;
    while (vowelEnd < rest.length && VOWELS.has(rest[vowelEnd])) vowelEnd++;
    if (vowelEnd === 0 || vowelEnd > 3) return false;

    var coda = rest.slice(vowelEnd);
    if (!VALID_CODAS.has(coda)) return false;

    return true;
  }

  function tokenizeWords(text) {
    var clean = normalizeUnicode(text).trim();
    if (!clean) return [];
    return clean.split(/\s+/).filter(Boolean);
  }

  function countWords(text) {
    var clean = normalizeUnicode(text)
      .replace(/[.,!?;:"'()\[\]{}…—–\-/\\]+/g, " ")
      .trim();
    if (!clean) return 0;
    return clean.split(/\s+/).filter(Boolean).length;
  }

  function splitParagraphs(text) {
    var src = normalizeUnicode(text).replace(/\r\n/g, "\n");
    var paras = [];
    var regex = /[^\n]+/g;
    var match;
    while ((match = regex.exec(src)) !== null) {
      var trimmed = match[0].trim();
      if (trimmed) {
        var leadingSpaces = match[0].search(/\S/);
        paras.push({
          index: paras.length,
          text: trimmed,
          start: match.index + leadingSpaces,
          end: match.index + leadingSpaces + trimmed.length
        });
      }
    }
    return paras;
  }

  /**
   * Sentence splitter preserving exact character start/end offsets in original text.
   */
  function splitSentences(text) {
    var src = normalizeUnicode(text);
    if (!src || !src.trim()) return [];
    var paras = splitParagraphs(src);
    var sentences = [];

    for (var p = 0; p < paras.length; p++) {
      var para = paras[p];
      var pText = para.text;
      // Split at ., !, ?, …, or sentence-ending quote followed by punctuation, without cutting abbreviations/numbers
      var curStart = 0;
      var inQuotes = false;
      for (var i = 0; i < pText.length; i++) {
        var ch = pText[i];
        if (ch === '"' || ch === "“" || ch === "”") inQuotes = !inQuotes;

        var isEndPunc = ch === "." || ch === "!" || ch === "?" || ch === "…";
        if (isEndPunc) {
          // Ignore decimal points (1.5) or ellipsis clusters
          if (ch === "." && i > 0 && /\d/.test(pText[i - 1]) && /\d/.test(pText[i + 1] || "")) continue;
          if ((ch === "." || ch === "!" || ch === "?") && pText[i + 1] === ch) continue;

          // Include closing quote or bracket immediately after punctuation
          var endPos = i + 1;
          while (endPos < pText.length && /["”’)\]]/.test(pText[endPos])) {
            endPos++;
          }
          var nextChar = pText[endPos];
          if (!nextChar || /\s/.test(nextChar)) {
            var seg = pText.slice(curStart, endPos).trim();
            if (seg) {
              var localOffset = pText.slice(curStart, endPos).search(/\S/);
              sentences.push({
                index: sentences.length,
                paragraphIndex: p,
                text: seg,
                start: para.start + curStart + (localOffset >= 0 ? localOffset : 0),
                end: para.start + endPos
              });
            }
            curStart = endPos;
          }
        }
      }
      if (curStart < pText.length) {
        var rem = pText.slice(curStart).trim();
        if (rem) {
          var remOff = pText.slice(curStart).search(/\S/);
          sentences.push({
            index: sentences.length,
            paragraphIndex: p,
            text: rem,
            start: para.start + curStart + (remOff >= 0 ? remOff : 0),
            end: para.end
          });
        }
      }
    }
    return sentences;
  }

  // ==================== 2. SEMANTIC PARAPHRASE & ANALYTICAL DEPTH SIGNALS ====================

  var ANALYTICAL_MARKERS = [
    "boi vi", "vi the", "do do", "chinh vi", "qua do", "tu do", "nho vay",
    "lam noi bat", "the hien", "goi len", "khac hoa", "chung minh", "ly giai",
    "phan tich", "dat trong the", "tuong phan", "doi lap", "an du", "nhan hoa",
    "so sanh", "diep", "hinh tuong", "bieu tuong", "thong diep", "tuy nhien",
    "trai lai", "nguoc lai", "song song", "khong chi", "ma con", "khong dong nghia",
    "can phan biet", "noi cach khac", "thuc chat", "chieu sau", "ket tinh"
  ];

  var EVIDENCE_MARKERS = [
    "chi tiet", "hinh anh", "cau tho", "dong tho", "loi thoai", "cau noi",
    "thuc te", "vi du", "minh chung", "dan chung", "trong doi song", "chang han",
    "nhan vat", "kho tho", "doan trich"
  ];

  var GENERIC_PRAISE_PATTERNS = [
    /\b(rất|vô cùng|cực kỳ|hết sức)\s+(hay|đẹp|tốt|ý nghĩa|xúc động|tuyệt vời|sâu sắc)\b/gi,
    /\b(bài thơ|tác phẩm|câu thơ|đoạn văn)\s+(rất|thật)\s+(hay|cảm động|ý nghĩa)\b/gi
  ];

  var SEMANTIC_FAMILIES = {
    "tham lang": ["lang le", "am tham", "khong phoi bay", "khong on ao", "im lang", "kin dao"],
    "hi sinh": ["hy sinh", "nhuong nhin", "chiu kho", "tao tan", "vat va", "gian lao", "lam lu"],
    "lac quan": ["niem tin", "hi vong", "hy vong", "tuoi sang", "tich cuc", "nu cuoi", "rang ro", "am ap"],
    "nhan hau": ["yeu thuong", "tinh nguoi", "se chia", "bao dung", "tu te", "an can", "chu dao", "vi tha"],
    "tu duy doc lap": ["phan bien", "tu chu", "kiem chung", "dat cau hoi", "chinh kien", "khach quan", "khong a dua"],
    "kien nhan": ["ben bi", "kien tri", "tich luy", "di duong dai", "khong bo cuoc", "tu tu", "cham lai"],
    "lang nghe": ["thau cam", "thau hieu", "dat minh vao", "chia se", "ton trong", "doi thoai"],
    "coi nguon": ["que huong", "gia dinh", "ky uc", "truyen thong", "ban sac", "goc re", "tinh mau tu"],
    "an du": ["ngam chi", "bieu tuong", "tang nghia", "nghia bong", "chi tiet bieu tuong", "goi mo"],
    "nhan hoa": ["co hon", "sinh dong", "tri giac nhu nguoi", "gan gui"],
    "so sanh": ["vi nhu", "tuong dong", "doi chieu"],
    "tuong phan": ["doi lap", "trai nguoc", "hai cuc", "gam mau doi", "song hanh"],
    "tinh huong": ["buoc ngoat", "nut that", "mo nut", "hoan canh thu thach", "khung tam ly"]
  };

  function expandConcepts(phrase) {
    var f = toFoldedLower(phrase).trim();
    var variants = [f];
    var words = f.split(/\s+/);
    Object.keys(SEMANTIC_FAMILIES).forEach(function (root) {
      if (f.indexOf(root) >= 0) {
        variants = variants.concat(SEMANTIC_FAMILIES[root]);
      } else {
        var fam = SEMANTIC_FAMILIES[root];
        for (var i = 0; i < fam.length; i++) {
          if (f.indexOf(fam[i]) >= 0) {
            variants.push(root);
            variants = variants.concat(fam);
            break;
          }
        }
      }
    });
    if (words.length >= 3) {
      // Partial meaningful bigram overlap as paraphrase cue
      for (var w = 0; w < words.length - 1; w++) {
        var bi = words[w] + " " + words[w + 1];
        if (!VIET_STOPWORDS.has(words[w]) || !VIET_STOPWORDS.has(words[w + 1])) {
          variants.push(bi);
        }
      }
    }
    return Array.from(new Set(variants));
  }

  function matchIdeaCoverage(foldedText, targetList) {
    if (!targetList || !targetList.length) return { hits: 0, total: 0, ratio: 0.65, uncertain: true };
    var hits = 0;
    for (var i = 0; i < targetList.length; i++) {
      var variants = expandConcepts(targetList[i]);
      var matched = false;
      for (var v = 0; v < variants.length; v++) {
        if (variants[v].length >= 3 && foldedText.indexOf(variants[v]) >= 0) {
          matched = true;
          break;
        }
      }
      if (matched) hits++;
    }
    return {
      hits: hits,
      total: targetList.length,
      ratio: targetList.length ? hits / targetList.length : 0,
      uncertain: false
    };
  }

  function measureDiscourseSignals(text, folded) {
    var quotes = (normalizeUnicode(text).match(/["“][^"”\n]{3,90}["”]/g) || []).length;
    var analyticalHits = 0;
    for (var i = 0; i < ANALYTICAL_MARKERS.length; i++) {
      if (folded.indexOf(ANALYTICAL_MARKERS[i]) >= 0) analyticalHits++;
    }
    var evidenceHits = quotes;
    for (var j = 0; j < EVIDENCE_MARKERS.length; j++) {
      if (folded.indexOf(EVIDENCE_MARKERS[j]) >= 0) evidenceHits++;
    }
    var counterArg = /(tuy nhien|tuy vay|nguoc lai|song|khong dong nghia|can phan biet|tranh)/.test(folded);
    return {
      quotes: quotes,
      analyticalHits: analyticalHits,
      evidenceHits: evidenceHits,
      hasCounterArgument: counterArg
    };
  }

  // ==================== 3. REPETITION & V2 COMPATIBILITY HELPERS ====================

  function getVocabAlternatives(foldedWord, rawWord) {
    var vocab = global.LITERATURE_VOCAB;
    if (vocab && vocab.repeatAlternatives) {
      if (vocab.repeatAlternatives[foldedWord]) return vocab.repeatAlternatives[foldedWord];
      var lower = rawWord.toLowerCase();
      if (vocab.repeatAlternatives[lower]) return vocab.repeatAlternatives[lower];
    }
    var builtIn = {
      "hay": ["giàu sức gợi", "tinh tế", "đặc sắc", "sâu sắc", "hàm súc"],
      "tot": ["tích cực", "đáng quý", "bền vững", "giá trị", "thiện lành"],
      "dep": ["trong sáng", "rạng rỡ", "thanh cao", "mộc mạc mà sâu sắc"],
      "buon": ["trầm lắng", "bâng khuâng", "day dứt", "ngậm ngùi"],
      "vui": ["hân hoan", "ấm áp", "lạc quan", "tươi sáng"],
      "quan": ["thiết yếu", "cốt lõi", "nền tảng", "then chốt"],
      "hoc": ["tiếp thu", "chiếm lĩnh tri thức", "rèn giũa", "tìm tòi"],
      "viet": ["thể hiện", "khắc họa", "tái hiện", "gửi gắm"],
      "noi": ["bày tỏ", "chia sẻ", "khẳng định", "lên tiếng"],
      "biet": ["nhận thức", "thấu hiểu", "chiêm nghiệm", "ý thức"],
      "lam": ["thực hiện", "kiến tạo", "góp phần", "hành động"],
      "nguoi": ["cá nhân", "thế hệ trẻ", "nhân vật", "con người"]
    };
    return builtIn[foldedWord] || [];
  }

  function detectRepetitions(text) {
    var sents = splitSentences(text);
    var hits = [];
    var seenPair = new Set();

    for (var s = 0; s < sents.length; s++) {
      var curWords = tokenizeWords(sents[s].text)
        .map(function (w) {
          return {
            raw: w.replace(/^[^a-zA-ZÀ-ỹđĐ]+|[^a-zA-ZÀ-ỹđĐ]+$/g, ""),
            folded: toFoldedLower(w.replace(/^[^a-zA-ZÀ-ỹđĐ]+|[^a-zA-ZÀ-ỹđĐ]+$/g, ""))
          };
        })
        .filter(function (item) {
          return item.folded.length >= 2 && !VIET_STOPWORDS.has(item.folded);
        });

      var counts = {};
      for (var i = 0; i < curWords.length; i++) {
        var fw = curWords[i].folded;
        if (!counts[fw]) counts[fw] = { count: 0, sample: curWords[i].raw };
        counts[fw].count++;
      }
      Object.keys(counts).forEach(function (fw) {
        if (counts[fw].count >= 3) {
          var key = s + ":" + fw;
          if (!seenPair.has(key)) {
            seenPair.add(key);
            hits.push({
              sentenceIndex: s,
              word: counts[fw].sample,
              count: counts[fw].count,
              alternatives: getVocabAlternatives(fw, counts[fw].sample)
            });
          }
        }
      });

      // Cross-adjacent sentence repetition of distinctive descriptive/content words (same word >= 2 in both s and s+1)
      if (s + 1 < sents.length) {
        var nextFolded = tokenizeWords(sents[s + 1].text)
          .map(function (w) { return toFoldedLower(w.replace(/^[^a-zA-ZÀ-ỹđĐ]+|[^a-zA-ZÀ-ỹđĐ]+$/g, "")); })
          .filter(function (w) { return w.length >= 3 && !VIET_STOPWORDS.has(w); });
        Object.keys(counts).forEach(function (fw) {
          if (counts[fw].count >= 2 && nextFolded.indexOf(fw) >= 0) {
            var crossKey = "cross:" + s + ":" + fw;
            if (!seenPair.has(crossKey)) {
              seenPair.add(crossKey);
              hits.push({
                sentenceIndex: s + 1,
                word: counts[fw].sample,
                count: counts[fw].count + 1,
                crossSentence: true,
                alternatives: getVocabAlternatives(fw, counts[fw].sample)
              });
            }
          }
        });
      }
    }
    return hits;
  }

  // Keep v2-compatible signature
  function detectGrammarIssues(text) {
    var analysis = analyzeSentences(text, {});
    return analysis.issues.map(function (it) {
      return {
        type: it.category,
        categoryLabel: it.categoryLabel,
        sentenceIndex: it.sentenceIndex,
        sentence: it.originalSentence,
        message: it.whyWeak,
        suggestion: it.suggestedRewrite
      };
    });
  }

  // ==================== 4. 15-CATEGORY SENTENCE-LEVEL DIAGNOSTICS & REWRITES ====================

  var ERROR_TAXONOMY = {
    sai_kien_thuc: { id: "sai_kien_thuc", label: "Sai kiến thức", severity: "high" },
    lac_de: { id: "lac_de", label: "Lạc đề", severity: "high" },
    luan_diem_chua_ro: { id: "luan_diem_chua_ro", label: "Luận điểm chưa rõ", severity: "medium" },
    lap_luan_thieu_logic: { id: "lap_luan_thieu_logic", label: "Lập luận thiếu logic", severity: "medium" },
    dan_chung_khong_phu_hop: { id: "dan_chung_khong_phu_hop", label: "Dẫn chứng không phù hợp", severity: "medium" },
    phan_tich_hoi_hot: { id: "phan_tich_hoi_hot", label: "Phân tích hời hợt", severity: "medium" },
    dien_dat_lung_cung: { id: "dien_dat_lung_cung", label: "Diễn đạt lủng củng", severity: "medium" },
    lap_tu: { id: "lap_tu", label: "Lặp từ", severity: "low" },
    lap_y: { id: "lap_y", label: "Lặp ý", severity: "medium" },
    dung_tu_sai_sac_thai: { id: "dung_tu_sai_sac_thai", label: "Dùng từ sai sắc thái", severity: "medium" },
    cau_qua_dai: { id: "cau_qua_dai", label: "Câu quá dài", severity: "low" },
    cau_thieu_thanh_phan: { id: "cau_thieu_thanh_phan", label: "Câu thiếu thành phần", severity: "high" },
    chinh_ta: { id: "chinh_ta", label: "Chính tả", severity: "medium" },
    dau_cau: { id: "dau_cau", label: "Dấu câu", severity: "low" },
    lien_ket_doan_chua_tot: { id: "lien_ket_doan_chua_tot", label: "Liên kết đoạn chưa tốt", severity: "medium" }
  };

  var SPELLING_FIXES = [
    { re: /(?<=^|[\s,.;:!?'"“(\-])xử dụng(?=$|[\s,.;:!?'"”)\-])/gi, right: "sử dụng", wrong: "xử dụng" },
    { re: /(?<=^|[\s,.;:!?'"“(\-])sát nhập(?=$|[\s,.;:!?'"”)\-])/gi, right: "sáp nhập", wrong: "sát nhập" },
    { re: /(?<=^|[\s,.;:!?'"“(\-])chính mùi(?=$|[\s,.;:!?'"”)\-])/gi, right: "chín muồi", wrong: "chính mùi" },
    { re: /(?<=^|[\s,.;:!?'"“(\-])vô hình chung(?=$|[\s,.;:!?'"”)\-])/gi, right: "vô hình trung", wrong: "vô hình chung" },
    { re: /(?<=^|[\s,.;:!?'"“(\-])tham quan(?=\s+(đến|cho)\s+các\s+tác\s+hại)/gi, right: "liên quan", wrong: "tham quan" },
    { re: /(?<=^|[\s,.;:!?'"“(\-])chấp bút(?=\s+lỗi)/gi, right: "chỉnh sửa", wrong: "chấp bút" },
    { re: /(?<=^|[\s,.;:!?'"“(\-])ngã ngũ(?=\s+nghiêng)/gi, right: "ngả nghiêng", wrong: "ngã ngũ" },
    { re: /(?<=^|[\s,.;:!?'"“(\-])bàng quan(?=\s+trước)/gi, right: "bàng quang", wrong: "bàng quan" },
    { re: /(?<=^|[\s,.;:!?'"“(\-])chia sẽ(?=$|[\s,.;:!?'"”)\-])/gi, right: "chia sẻ", wrong: "chia sẽ" },
    { re: /(?<=^|[\s,.;:!?'"“(\-])xuy nghĩ(?=$|[\s,.;:!?'"”)\-])/gi, right: "suy nghĩ", wrong: "xuy nghĩ" },
    { re: /(?<=^|[\s,.;:!?'"“(\-])xắc xảo(?=$|[\s,.;:!?'"”)\-])/gi, right: "sắc sảo", wrong: "xắc xảo" },
    { re: /(?<=^|[\s,.;:!?'"“(\-])tri thức(?=\s+cảm xúc)/gi, right: "nhận thức", wrong: "tri thức" }
  ];

  var SLANG_AND_REGISTER_MISMATCH = [
    { re: /(?<=^|[\s,.;:!?'"“(\-])(cực kỳ bá đạo|bá đạo|auto|trendy|chill|oke|okela|cực gắt|đỉnh của chóp|hết nước chấm|vãi|toang)(?=$|[\s,.;:!?'"”)\-])/gi, type: "slang", fix: "đặc sắc / ấn tượng / nổi bật" },
    { re: /(?<=^|[\s,.;:!?'"“(\-])(tuyệt mỹ vô song|nghiêng nước nghiêng thành|vĩ đại phi thường)(?=$|[\s,.;:!?'"”)\-])/gi, type: "overblown", fix: "bình dị mà sâu sắc / giàu tình người" },
    { re: /(?<=^|[\s,.;:!?'"“(\-])(từ xưa đến nay|ai trong chúng ta cũng biết rằng|như chúng ta đã biết)(?=$|[\s,.;:!?'"”)\-])/gi, type: "cliche", fix: "(mở trực tiếp vào vấn đề/chi tiết cụ thể)" }
  ];

  /**
   * Analyze a writing text sentence-by-sentence across ALL 15 error categories.
   * Never modifies the input text. Produces surgical offsets and Accept/Reject rewrites.
   */
  function analyzeSentences(text, ctx) {
    var src = normalizeUnicode(text);
    if (!src.trim()) {
      return { sentences: [], issues: [], summaryByCat: {} };
    }

    var context = ctx || {};
    var sents = splitSentences(src);
    var paras = splitParagraphs(src);
    var repHits = detectRepetitions(src);
    var issues = [];
    var issueIdCounter = 0;

    function addIssue(sentObj, catKey, span, whyWeak, howToFix, suggestedRewrite, principle) {
      var meta = ERROR_TAXONOMY[catKey];
      issueIdCounter++;
      issues.push({
        id: "iss_" + issueIdCounter + "_" + sentObj.index + "_" + catKey,
        sentenceIndex: sentObj.index,
        sentenceNumber: sentObj.index + 1,
        paragraphIndex: sentObj.paragraphIndex,
        start: sentObj.start,
        end: sentObj.end,
        originalSentence: sentObj.text,
        category: catKey,
        categoryLabel: meta.label,
        severity: meta.severity,
        problemSpan: span || sentObj.text,
        whyWeak: whyWeak,
        howToFix: howToFix,
        suggestedRewrite: suggestedRewrite || sentObj.text,
        principle: principle
      });
    }

    // Track paragraph transitions for Category 15
    var seenParagraphBoundary = new Set();

    for (var i = 0; i < sents.length; i++) {
      var s = sents[i];
      var sText = s.text;
      var sFold = toFoldedLower(sText);
      var sWords = tokenizeWords(sText);

      // 1. SAI KIẾN THỨC (genre/attribution/factual conflict with exam context)
      if (context.genre === "tho" && /\b(truyện ngắn|cốt truyện|tiểu thuyết|tác giả văn xuôi)\b/i.test(sText)) {
        var fixedGenre = sText.replace(/\b(truyện ngắn|tiểu thuyết)\b/gi, "bài thơ").replace(/\bcốt truyện\b/gi, "mạch cảm xúc");
        addIssue(
          s, "sai_kien_thuc", "truyện ngắn / cốt truyện",
          "Ngữ liệu của đề là tác phẩm THƠ, nhưng câu viết đang gọi nhầm là 'truyện ngắn' hoặc 'cốt truyện'.",
          "Đổi thuật ngữ thể loại sang 'bài thơ', 'thi phẩm' hoặc 'mạch cảm xúc / hình tượng thơ'.",
          fixedGenre,
          "Luôn xác định đúng thể loại (thơ / truyện / nghị luận) trước khi gọi tên phương diện nghệ thuật."
        );
      } else if (context.genre === "truyen" && /\b(khổ thơ|vần điệu|thể thơ tự do|bài thơ trên)\b/i.test(sText)) {
        var fixedProse = sText.replace(/\bbài thơ\b/gi, "truyện ngắn").replace(/\bkhổ thơ\b/gi, "đoạn truyện").replace(/\bvần điệu\b/gi, "nhịp kể");
        addIssue(
          s, "sai_kien_thuc", "bài thơ / khổ thơ",
          "Ngữ liệu của đề là TRUYỆN NGẮN (tự sự), không phải tác phẩm thơ trữ tình.",
          "Sửa lại thành 'truyện ngắn', 'đoạn văn', 'tình huống truyện' hoặc 'người kể chuyện'.",
          fixedProse,
          "Phân biệt rạch ròi đặc trưng thể loại tự sự (nhân vật, tình huống, điểm nhìn) với trữ tình (vần, nhịp, khổ thơ)."
        );
      } else if (context.genre === "nghi_luan" && /\b(bài thơ trên|nhân vật trữ tình trong văn bản)\b/i.test(sText)) {
        addIssue(
          s, "sai_kien_thuc", "bài thơ / nhân vật trữ tình",
          "Văn bản đọc hiểu thuộc loại VĂN BẢN NGHỊ LUẬN, không sử dụng khái niệm 'nhân vật trữ tình' hay 'bài thơ'.",
          "Thay bằng 'tác giả văn bản nghị luận', 'luận đề', 'luận điểm' và 'thao tác lập luận'.",
          sText.replace(/\bbài thơ trên\b/gi, "văn bản nghị luận trên").replace(/\bnhân vật trữ tình\b/gi, "tác giả"),
          "Với văn bản nghị luận, trọng tâm kiến thức là luận đề, luận điểm, lý lẽ và bằng chứng."
        );
      }

      // 12. CÂU THIẾU THÀNH PHẦN (subjectless prepositional opening: Qua... đã..., Thông qua... giúp...)
      var prepMatch = sText.match(/^((?:Thông qua|Qua|Bằng|Với|Từ)\s+[^,.!?]{4,60}?)\s+(đã\s+(?:cho\s+(?:ta|chúng ta)\s+thấy|thể hiện|khắc họa|phản ánh|làm\s+nổi\s+bật|mang\s+lại)|giúp\s+(?:ta|chúng ta|em)|làm\s+(?:cho\s+ta|nổi\s+bật))\b(.*)$/i);
      if (prepMatch) {
        var withoutPrep = sText.replace(/^(Thông qua|Qua|Từ)\s+/i, "");
        withoutPrep = withoutPrep.charAt(0).toUpperCase() + withoutPrep.slice(1);
        withoutPrep = withoutPrep.replace(/\bđã cho (?:chúng )?ta thấy\b/i, "đã giúp người đọc cảm nhận rõ");
        addIssue(
          s, "cau_thieu_thanh_phan", prepMatch[1] + " " + prepMatch[2],
          "Cấu trúc 'Qua / Thông qua / Với... đã / giúp...' biến vế đầu thành trạng ngữ nên câu bị khuyết chủ ngữ chính.",
          "Cách 1: Bỏ từ quan hệ đầu câu ('Qua', 'Thông qua') để biến danh từ thành chủ ngữ. Cách 2: Thêm dấu phẩy và bổ sung chủ ngữ 'tác giả / người đọc'.",
          withoutPrep,
          "Kiểm tra cấu trúc Nòng cốt câu (Chủ ngữ — Vị ngữ): tránh mở câu bằng giới từ rồi nối thẳng sang 'đã', 'giúp'."
        );
      }

      // 6. PHÂN TÍCH HỜI HỢT (empty praise formula without analytical reasoning)
      for (var g = 0; g < GENERIC_PRAISE_PATTERNS.length; g++) {
        var gm = sText.match(GENERIC_PRAISE_PATTERNS[g]);
        if (gm && !/(nhờ|bởi|qua|ẩn dụ|nhân hóa|so sánh|tương phản|điệp|chi tiết|hình ảnh)/i.test(sText)) {
          var upgradedShallow = sText.replace(
            GENERIC_PRAISE_PATTERNS[g],
            "giàu sức gợi khi kết hợp hình ảnh chân thực và cảm xúc chân thành"
          );
          if (upgradedShallow === sText) upgradedShallow = sText.replace(/[.!?]*$/, "") + " thông qua lựa chọn từ ngữ giàu sức gợi và nhịp điệu tự nhiên.";
          addIssue(
            s, "phan_tich_hoi_hot", gm[0],
            "Câu nhận xét còn cảm tính chung chung ('" + gm[0] + "'), chưa chỉ ra tín hiệu nghệ thuật hay lý do tạo nên cái hay.",
            "Thay tính từ khen sáo bằng tên biện pháp tu từ / chi tiết cụ thể + tác dụng gợi hình, gợi cảm.",
            upgradedShallow,
            "Không khen suông 'rất hay, sâu sắc'; luôn chứng minh HAY Ở ĐÂU (chi tiết/từ ngữ) và HAY NHƯ THẾ NÀO (tác dụng)."
          );
          break;
        }
      }

      // 3. LUẬN ĐIỂM CHƯA RÕ (topic sentence of paragraph / vague opening statement)
      if ((i === 0 || (s.paragraphIndex > 0 && sents[i - 1].paragraphIndex !== s.paragraphIndex)) &&
          /^(.*)\s+(rất tốt|vô cùng quan trọng|rất cần thiết|rất hay|có ý nghĩa lớn)\.?$/i.test(sText.trim()) &&
          sWords.length <= 22) {
        var clearTopic = sText.replace(/(rất tốt|vô cùng quan trọng|rất cần thiết|rất hay|có ý nghĩa lớn)\.?$/i, "đóng vai trò nền tảng giúp người trẻ nâng cao năng lực tự chủ và phát triển bền vững.");
        addIssue(
          s, "luan_diem_chua_ro", sText,
          "Câu chủ đề chưa bật rõ cơ chế hoặc khía cạnh cụ thể (dừng ở mức nhận định chung chung 'rất tốt / rất cần thiết').",
          "Chỉ rõ tác động cụ thể (ví dụ: giúp chuyển từ tiếp thu thụ động sang chủ động, rèn bản lĩnh gì).",
          clearTopic,
          "Câu nêu luận điểm phải trả lời rõ cơ chế hoặc góc nhìn riêng, làm kim chỉ nam cho cả đoạn."
        );
      }

      // 4. LẬP LUẬN THIẾU LOGIC (100% overgeneralizations or contradictory cause)
      var logicAbs = sText.match(/\b(luôn luôn|tất cả mọi người đều|không bao giờ|hoàn toàn sai|chắc chắn 100%|ai cũng phải)\b/i);
      if (logicAbs) {
        var nuLogic = sText
          .replace(/\bluôn luôn\b/gi, "thường")
          .replace(/\btất cả mọi người đều\b/gi, "phần lớn mọi người có xu hướng")
          .replace(/\bkhông bao giờ\b/gi, "hiếm khi")
          .replace(/\bhoàn toàn sai\b/gi, "dễ dẫn đến nhìn nhận phiến diện")
          .replace(/\bai cũng phải\b/gi, "mỗi người đều nên");
        addIssue(
          s, "lap_luan_thieu_logic", logicAbs[0],
          "Cách khẳng định tuyệt đối ('" + logicAbs[0] + "') làm lập luận trở nên cực đoan một chiều, dễ bị phản bác bằng một ngoại lệ thực tế.",
          "Dùng từ ngữ có sắc thái chừng mực, khách quan ('thường', 'phần lớn', 'trong nhiều trường hợp') và xét đến hoàn cảnh ngoại lệ.",
          nuLogic,
          "Trong văn nghị luận, hạn chế tuyệt đối hóa 100%; lập luận thuyết phục luôn tôn trọng ranh giới và ngoại lệ."
        );
      }

      // 5. DẪN CHỨNG KHÔNG PHÙ HỢP (fake percentages or uncontextualized cliché example)
      var fakeStat = sText.match(/\b(theo (?:nghiên cứu|khảo sát|thống kê).*?\d{2}%|\d{2,3}%\s+học sinh)\b/i);
      var dryNameDrop = sText.match(/^((?:Ví dụ|Chẳng hạn)\s+như\s+(?:Edison|Thomas Edison|Bác Hồ|Steve Jobs|Nick Vujicic)[^.]{0,65}\.?)$/i);
      if (fakeStat) {
        addIssue(
          s, "dan_chung_khong_phu_hop", fakeStat[0],
          "Con số phần trăm '" + fakeStat[0] + "' không nêu nguồn kiểm chứng dễ bị coi là dẫn chứng bịa đặt, làm giảm độ tin cậy bài viết.",
          "Thay số liệu ước đoán bằng hiện tượng thực tế quen thuộc trong học đường/đời sống hoặc dẫn chứng đã kiểm chứng.",
          sText.replace(fakeStat[0], "trong thực tế học đường hiện nay, không ít học sinh"),
          "Không tự đặt số liệu phần trăm không nguồn gốc; ưu tiên dẫn chứng xác thực gắn trực tiếp với luận điểm."
        );
      } else if (dryNameDrop && sWords.length < 24 && !/(bởi|cho thấy|chứng minh|từ đó|qua đó)/i.test(sText)) {
        addIssue(
          s, "dan_chung_khong_phu_hop", dryNameDrop[0],
          "Dẫn chứng chỉ dừng ở mức nêu tên nhân vật quen thuộc mà thiếu phần phân tích móc nối vào luận điểm đang bàn.",
          "Gắn chi tiết hành động cụ thể của dẫn chứng và thêm một vế bình luận lý giải ý nghĩa.",
          sText.replace(/[.!?]*$/, "") + ", qua đó chứng minh giá trị của sự kiên trì có phương pháp trước thử thách.",
          "Dẫn chứng chỉ thuyết phục khi có bộ ba: Đúng đối tượng — Chi tiết tiêu biểu — Câu bình kết nối luận điểm."
        );
      }

      // 7. DIỄN ĐẠT LỦNG CỦNG (wordy colloquial padding)
      var wordyMatch = sText.match(/(?<=^|[\s,.;:!?'"“(\-])(một cách rất chi là|những cái mà|càng ngày càng tăng lên hơn nữa|bởi vì do|vì thế cho nên là|chúng ta có thể thấy được rằng là)(?=$|[\s,.;:!?'"”)\-])/i);
      if (wordyMatch) {
        var cleanPadding = sText
          .replace(/một cách rất chi là/gi, "rất")
          .replace(/những cái mà/gi, "những điều")
          .replace(/càng ngày càng tăng lên hơn nữa/gi, "ngày càng gia tăng")
          .replace(/bởi vì do/gi, "bởi")
          .replace(/vì thế cho nên là/gi, "vì vậy")
          .replace(/chúng ta có thể thấy được rằng là/gi, "có thể thấy");
        addIssue(
          s, "dien_dat_lung_cung", wordyMatch[0],
          "Cụm từ '" + wordyMatch[0] + "' mang nặng văn nói rườm rà, dư thừa quan hệ từ khiến câu bị nặng nề.",
          "Lược bỏ từ đệm thừa ('chi là', 'cái mà', 'được rằng là'), giữ cặp quan hệ từ gọn gàng.",
          cleanPadding,
          "Đọc lại câu để cắt bỏ mọi từ nối trùng nghĩa và khẩu ngữ thừa trong văn viết học thuật."
        );
      }

      // 10. DÙNG TỪ SAI SẮC THÁI (register/tone mismatch)
      for (var rg = 0; rg < SLANG_AND_REGISTER_MISMATCH.length; rg++) {
        var rule = SLANG_AND_REGISTER_MISMATCH[rg];
        var rm = sText.match(rule.re);
        if (rm) {
          var regFix = rule.type === "cliche"
            ? sText.replace(rule.re, "").replace(/^[,\s]+/, "")
            : sText.replace(rule.re, rule.fix);
          if (regFix) regFix = regFix.charAt(0).toUpperCase() + regFix.slice(1);
          addIssue(
            s, "dung_tu_sai_sac_thai", rm[0],
            rule.type === "slang"
              ? "Từ ngữ khẩu ngữ/mạng xã hội ('" + rm[0] + "') không phù hợp sắc thái trang trọng của bài văn Ngữ văn."
              : rule.type === "overblown"
                ? "Từ khen phóng đại ('" + rm[0] + "') lệch sắc thái so với đối tượng đời thường bình dị."
                : "Cách mở ý khuôn sáo ('" + rm[0] + "') làm bài viết thiếu dấu ấn tư duy riêng.",
            "Chọn từ ngữ chính xác về mức độ biểu cảm, tự nhiên và chuẩn mực văn viết: " + rule.fix + ".",
            regFix || sText,
            "Từ hay không phải từ kêu to, mà là từ đúng sắc thái đối tượng và đúng hoàn cảnh giao tiếp."
          );
          break;
        }
      }

      // 11. CÂU QUÁ DÀI (> 42 words or multi-clause tangle)
      if (sWords.length > 42) {
        // Suggest smart comma->period split near the midpoint
        var midIdx = Math.floor(sText.length * 0.45);
        var commaPos = sText.indexOf(",", midIdx);
        var longFix = sText;
        if (commaPos > 15 && commaPos < sText.length - 15) {
          var partA = sText.slice(0, commaPos).trim();
          var partB = sText.slice(commaPos + 1).trim();
          partB = partB.replace(/^(và|nên|nhưng|rồi)\s+/i, "");
          if (partB) {
            partB = partB.charAt(0).toUpperCase() + partB.slice(1);
            longFix = partA + ". " + partB;
          }
        }
        addIssue(
          s, "cau_qua_dai", sWords.slice(0, 8).join(" ") + "...",
          "Câu dài tới " + sWords.length + " chữ chứa quá nhiều vế lồng nhau khiến người đọc khó nắm trọng tâm.",
          "Tách thành 2 câu ngắn mạch lạc: mỗi câu đảm nhận trọn vẹn một ý chính.",
          longFix,
          "Khi đọc thành tiếng một câu thấy hụt hơi (trên 35–40 chữ), hãy ngắt đôi ở điểm chuyển ý."
        );
      }

      // 8. LẶP TỪ
      for (var rh = 0; rh < repHits.length; rh++) {
        if (repHits[rh].sentenceIndex === i) {
          var rHit = repHits[rh];
          var altList = rHit.alternatives || [];
          var altWord = altList[0] || "(từ đồng nghĩa / đại từ thay thế)";
          var repFix = sText;
          if (altList.length) {
            var countOcc = 0;
            repFix = sText.replace(new RegExp("\\b" + escapeRegExp(rHit.word) + "\\b", "gi"), function (m) {
              countOcc++;
              return countOcc >= 2 ? altList[0] : m;
            });
          }
          addIssue(
            s, "lap_tu", rHit.word,
            "Từ '" + rHit.word + "' lặp lại nhiều lần (" + rHit.count + " lượt)" + (rHit.crossSentence ? " qua các câu liền kề" : " trong cùng một câu") + " làm câu văn đơn điệu.",
            altList.length
              ? "Thay thế bớt bằng từ phù hợp ngữ cảnh như: " + altList.slice(0, 4).join(", ") + "."
              : "Dùng đại từ hồi chỉ ('điều đó', 'hình ảnh ấy') hoặc gộp ý để tránh lặp chữ.",
            repFix,
            "Chú ý sử dụng phép thế đồng nghĩa hoặc đại từ thay thế khi nhắc lại cùng khái niệm ở câu kế tiếp."
          );
          break;
        }
      }

      // 9. LẶP Ý (near-duplicate adjacent sentence >= 65% meaningful word overlap)
      if (i > 0) {
        var prevContent = tokenizeWords(sents[i - 1].text)
          .map(function (w) { return toFoldedLower(w.replace(/^[^a-zA-ZÀ-ỹđĐ]+|[^a-zA-ZÀ-ỹđĐ]+$/g, "")); })
          .filter(function (w) { return w.length >= 3 && !VIET_STOPWORDS.has(w); });
        var curContent = sWords
          .map(function (w) { return toFoldedLower(w.replace(/^[^a-zA-ZÀ-ỹđĐ]+|[^a-zA-ZÀ-ỹđĐ]+$/g, "")); })
          .filter(function (w) { return w.length >= 3 && !VIET_STOPWORDS.has(w); });
        if (prevContent.length >= 4 && curContent.length >= 4) {
          var prevSet = new Set(prevContent);
          var overlapCount = 0;
          for (var c = 0; c < curContent.length; c++) {
            if (prevSet.has(curContent[c])) overlapCount++;
          }
          var ratio = overlapCount / Math.min(prevSet.size, curContent.length);
          if (ratio >= 0.65) {
            addIssue(
              s, "lap_y", sText,
              "Câu này lặp lại phần lớn ý đã nêu ở câu trước đó (" + Math.round(ratio * 100) + "% từ khóa trùng ý) mà chưa bổ sung dẫn chứng hay góc nhìn mới.",
              "Bổ sung lý giải nguyên nhân, dẫn chứng minh họa hoặc hệ quả thay vì viết lại ý cũ bằng chữ khác.",
              "Chẳng hạn, thực tế ấy thể hiện rõ qua chi tiết: " + sText.charAt(0).toLowerCase() + sText.slice(1),
              "Mỗi câu sau phải tiến thêm một bước tư duy so với câu trước (Giải thích -> Chứng minh -> Bình luận)."
            );
          }
        }
      }

      // 13. CHÍNH TẢ
      var badSpellingFound = false;
      for (var sp = 0; sp < SPELLING_FIXES.length; sp++) {
        var sf = SPELLING_FIXES[sp];
        if (sf.re.test(sText)) {
          sf.re.lastIndex = 0;
          addIssue(
            s, "chinh_ta", sf.wrong,
            "Sai chính tả chuẩn tiếng Việt: viết '" + sf.wrong + "' thay vì '" + sf.right + "'.",
            "Sửa thành '" + sf.right + "'.",
            sText.replace(sf.re, sf.right),
            "Phân biệt các cặp phụ âm đầu hay nhầm (s/x, d/gi/r, ch/tr) và quy tắc hỏi/ngã."
          );
          badSpellingFound = true;
          break;
        }
      }
      if (!badSpellingFound) {
        // Check invalid syllables / lowercase start
        var weirdWords = [];
        for (var wi = 0; wi < sWords.length; wi++) {
          var cleanToken = sWords[wi].replace(/^[^a-zA-ZÀ-ỹđĐ]+|[^a-zA-ZÀ-ỹđĐ]+$/g, "");
          if (cleanToken && cleanToken.length >= 2 && !isValidVietnameseWord(cleanToken)) {
            weirdWords.push(cleanToken);
          }
        }
        if (weirdWords.length > 0 && weirdWords.length <= 2) {
          addIssue(
            s, "chinh_ta", weirdWords[0],
            "Từ '" + weirdWords[0] + "' có cấu trúc âm tiết không chuẩn tiếng Việt hoặc bị gõ nhầm phím.",
            "Kiểm tra lại chính tả bộ gõ Tiếng Việt cho từ '" + weirdWords[0] + "'.",
            sText,
            "Đọc rà lại dấu thanh và lỗi gõ bàn phím trước khi nộp bài."
          );
        } else if (/^[a-zàáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/.test(sText)) {
          addIssue(
            s, "chinh_ta", sText.slice(0, 12),
            "Chữ cái đầu câu chưa được viết hoa theo quy chuẩn chính tả.",
            "Viết hoa chữ cái đầu tiên của câu.",
            sText.charAt(0).toUpperCase() + sText.slice(1),
            "Luôn viết hoa chữ cái đầu câu và sau dấu chấm kết thúc câu."
          );
        }
      }

      // 14. DẤU CÂU
      var badSpacePunc = sText.match(/\s+[.,!?;:]|[.,;][^\s"”’)\]\d\n]|!{2,}|\?{2,}/);
      var noEndPunc = (i === sents.length - 1 || sWords.length > 3) && !/[.!?…"”’\])]$/.test(sText.trim());
      if (badSpacePunc) {
        var fixedPunc = sText
          .replace(/\s+([.,!?;:])/g, "$1")
          .replace(/([.,;])([^\s"”’)\]\d\n])/g, "$1 $2")
          .replace(/!{2,}/g, "!")
          .replace(/\?{2,}/g, "?");
        addIssue(
          s, "dau_cau", badSpacePunc[0],
          "Lỗi đặt dấu câu: có khoảng trắng thừa trước dấu câu, thiếu dấu cách sau dấu câu hoặc lạm dụng nhiều dấu chấm than/hỏi.",
          "Đặt dấu câu dính liền vào chữ đứng trước và cách 1 khoảng trắng với chữ đứng sau.",
          fixedPunc,
          "Trình bày đúng quy chuẩn dấu câu để trang viết sạch đẹp và chuyên nghiệp."
        );
      } else if (noEndPunc) {
        addIssue(
          s, "dau_cau", sText.slice(-15),
          "Câu kết thúc nhưng thiếu dấu chấm (hoặc dấu kết câu).",
          "Thêm dấu chấm (.) kết thúc trọn vẹn câu văn.",
          sText.trim() + ".",
          "Mỗi câu hoàn chỉnh phải khép lại bằng dấu câu thích hợp."
        );
      }

      // 15. LIÊN KẾT ĐOẠN CHƯA TỐT
      if (s.paragraphIndex > 0 && !seenParagraphBoundary.has(s.paragraphIndex)) {
        seenParagraphBoundary.add(s.paragraphIndex);
        if (i > 0 && sents[i - 1].paragraphIndex !== s.paragraphIndex) {
          var isMechanical = /^(Đầu tiên|Thứ nhất|Thứ hai|Tiếp theo|Sau đó|Cuối cùng)\b/i.test(sText);
          var hasTransition = /(Trước hết|Tuy nhiên|Tuy vậy|Bên cạnh đó|Hơn nữa|Không dừng lại|Từ|Chính|Ngoài ra|Tóm lại|Như vậy|Nói cách khác|Nhìn lại|Cũng từ)/i.test(sText);
          if (isMechanical) {
            var improvedLink = sText
              .replace(/^Đầu tiên[,\s]*/i, "Trước hết, ")
              .replace(/^Tiếp theo[,\s]*/i, "Bên cạnh giá trị ấy, ")
              .replace(/^Cuối cùng[,\s]*/i, "Nhìn nhận một cách toàn diện, ");
            addIssue(
              s, "lien_ket_doan_chua_tot", sWords.slice(0, 2).join(" "),
              "Mở đầu đoạn mới bằng từ liệt kê cơ học ('" + sWords.slice(0, 2).join(" ") + "') chưa làm rõ mối quan hệ logic với đoạn trước.",
              "Dùng phương thức nối ngữ nghĩa (ví dụ: 'Bên cạnh khía cạnh trên...', 'Tuy nhiên, cần phân biệt...') để dẫn chuyển mượt hơn.",
              improvedLink,
              "Mỗi bước chuyển đoạn cần cho thấy quan hệ ý nghĩa (bổ sung, đối lập, đào sâu hay đúc kết)."
            );
          } else if (!hasTransition && paras.length >= 3) {
            addIssue(
              s, "lien_ket_doan_chua_tot", sWords.slice(0, 6).join(" "),
              "Đoạn văn mới bắt đầu đột ngột, thiếu cầu nối ngữ nghĩa hoặc từ chuyển tiếp với đoạn liền trước.",
              "Thêm cụm từ chuyển đoạn hoặc từ hồi chỉ khái niệm từ đoạn trước ở đầu câu chủ đề.",
              "Từ nền tảng đó, " + sText.charAt(0).toLowerCase() + sText.slice(1),
              "Liên kết đoạn tạo mạch chảy liên tục khiến bài văn ~500 chữ thành một chỉnh thể thống nhất."
            );
          }
        }
      }
    }

    // 2. LẠC ĐỀ (document-level topic anchor check across whole folded word tokens)
    if (context.topic || context.keywords) {
      var wordsTotal = countWords(src);
      var coreTokens = tokenizeWords((context.topic || "") + " " + (context.keywords || []).slice(0, 8).join(" "))
        .map(function (w) { return toFoldedLower(w.replace(/^[^a-zA-ZÀ-ỹđĐ]+|[^a-zA-ZÀ-ỹđĐ]+$/g, "")); })
        .filter(function (w) { return w.length >= 3 && !VIET_STOPWORDS.has(w); });
      var srcTokenSet = new Set(
        tokenizeWords(src)
          .map(function (w) { return toFoldedLower(w.replace(/^[^a-zA-ZÀ-ỹđĐ]+|[^a-zA-ZÀ-ỹđĐ]+$/g, "")); })
          .filter(Boolean)
      );
      var hitsTopic = 0;
      var uniqCore = Array.from(new Set(coreTokens));
      for (var t = 0; t < uniqCore.length; t++) {
        if (srcTokenSet.has(uniqCore[t])) hitsTopic++;
      }
      if (wordsTotal >= 30 && uniqCore.length >= 3 && hitsTopic === 0 && sents.length > 0) {
        addIssue(
          sents[0], "lac_de", sents[0].text,
          "Bài viết chưa chạm tới từ khóa trọng tâm hoặc đối tượng chính của đề bài ('" + (context.topic || "yêu cầu đề") + "').",
          "Đọc kỹ lại yêu cầu đề và đưa trực diện tên văn bản/vấn đề bàn luận ngay từ câu mở đầu.",
          "Bàn về " + (context.topic || "vấn đề trọng tâm của đề") + ", " + sents[0].text.charAt(0).toLowerCase() + sents[0].text.slice(1),
          "Luôn gạch chân từ khóa xác định đối tượng và phạm vi đề trước khi đặt bút viết câu đầu tiên."
        );
      }
    }

    var summaryByCat = {};
    for (var k = 0; k < issues.length; k++) {
      var cKey = issues[k].category;
      summaryByCat[cKey] = (summaryByCat[cKey] || 0) + 1;
    }

    return {
      sentences: sents,
      paragraphs: paras,
      issues: issues,
      summaryByCat: summaryByCat
    };
  }

  // ==================== 5. RUBRIC GRADING ENGINE (READING / PARAGRAPH / ESSAY) ====================

  function roundQuarter(val) {
    return Math.round(val * 4) / 4;
  }

  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }

  function makeCriterion(id, label, weight, maxPoints, rawScore, rationale, scoringMode, confidence, note) {
    var safeMax = Number(maxPoints.toFixed(2));
    var safeScore = Math.round(clamp(rawScore, 0, safeMax) * 100) / 100;
    return {
      id: id,
      label: label,
      weight: weight,
      maxPoints: safeMax,
      score: Math.min(safeMax, safeScore),
      rationale: rationale,
      scoringMode: scoringMode || "heuristic_estimated",
      confidence: confidence || "medium",
      note: note || ""
    };
  }

  /**
   * Assess Reading Question (5 Criteria):
   * understanding, requirement_focus, evidence_analysis, reasoning, expression
   */
  function gradeReadingQuestion(answerText, qSpec) {
    var text = normalizeUnicode(answerText).trim();
    var maxPts = Number(qSpec && qSpec.points) || 1.0;
    if (!text) {
      return {
        id: qSpec.id,
        number: qSpec.number,
        maxPoints: maxPts,
        score: 0,
        confidence: "high",
        needsTeacherReview: false,
        feedback: "Chưa trả lời câu hỏi này.",
        criteria: []
      };
    }

    var words = countWords(text);
    var folded = toFoldedLower(text);
    var clusters = qSpec.keyClusters || [];
    var clusterHits = 0;

    for (var i = 0; i < clusters.length; i++) {
      var grp = clusters[i];
      var found = false;
      for (var j = 0; j < grp.length; j++) {
        var expanded = expandConcepts(grp[j]);
        for (var e = 0; e < expanded.length; e++) {
          if (folded.indexOf(expanded[e]) >= 0) {
            found = true;
            break;
          }
        }
        if (found) break;
      }
      if (found) clusterHits++;
    }

    var clusterRatio = clusters.length ? clusterHits / clusters.length : 0.65;
    var disc = measureDiscourseSignals(text, folded);
    var analysis = analyzeSentences(text, { topic: qSpec.prompt });
    var invalidCount = analysis.issues.filter(function (x) { return x.category === "chinh_ta"; }).length;

    // Detect if student wrote an authentic substantive answer using non-cluster wording
    var independentStyle = words >= 18 && clusterRatio < 0.45 && (disc.analyticalHits >= 1 || disc.quotes >= 1);
    var effectiveIdeaRatio = independentStyle ? Math.max(clusterRatio, 0.62) : clusterRatio;

    var lengthFit = words >= 12 ? 1.0 : (words >= 6 ? 0.72 : 0.35);
    var c1 = makeCriterion("understanding", "Hiểu đúng văn bản", 0.25, maxPts * 0.25, maxPts * 0.25 * (0.35 * lengthFit + 0.65 * effectiveIdeaRatio),
      effectiveIdeaRatio >= 0.65 ? "Nắm đúng nội dung trọng tâm của ngữ liệu." : "Ý hiểu còn chung hoặc chưa bao quát hết ý chính của đoạn.",
      "heuristic_estimated", independentStyle ? "low" : "high"
    );
    var c2 = makeCriterion("requirement_focus", "Xác định đúng yêu cầu câu hỏi", 0.20, maxPts * 0.20, maxPts * 0.20 * (0.45 * lengthFit + 0.55 * effectiveIdeaRatio),
      clusterHits > 0 ? "Trả lời sát câu hỏi đặt ra." : "Cần bám sát từ khóa hỏi của đề hơn.",
      "heuristic_estimated", independentStyle ? "low" : "medium"
    );
    var evRatio = qSpec.level === "nhan_biet" ? Math.max(effectiveIdeaRatio, words >= 8 ? 0.8 : 0.4) : clamp((disc.evidenceHits * 0.35 + effectiveIdeaRatio * 0.65), 0.2, 1.0);
    var c3 = makeCriterion("evidence_analysis", "Phân tích bằng chứng", 0.25, maxPts * 0.25, maxPts * 0.25 * evRatio,
      disc.quotes > 0 ? "Có trích dẫn bằng chứng từ văn bản." : "Nên trích ngắn từ ngữ/chi tiết trong bài để làm chỗ dựa.",
      "heuristic_estimated", "medium"
    );
    var reasRatio = qSpec.level === "nhan_biet" ? (words >= 6 ? 0.9 : 0.5) : clamp(0.45 + disc.analyticalHits * 0.22 + (words >= 20 ? 0.25 : 0), 0.3, 1.0);
    var c4 = makeCriterion("reasoning", "Lập luận giải thích", 0.15, maxPts * 0.15, maxPts * 0.15 * reasRatio,
      disc.analyticalHits > 0 ? "Có lập luận giải thích rõ ràng." : "Câu trả lời hơi ngắn, có thể giải thích thêm nguyên nhân/ý nghĩa.",
      "heuristic_estimated", independentStyle ? "low" : "medium"
    );
    var expRatio = invalidCount > 0 ? 0.65 : (words >= 8 ? 0.92 : 0.6);
    var c5 = makeCriterion("expression", "Diễn đạt mạch lạc", 0.15, maxPts * 0.15, maxPts * 0.15 * expRatio,
      invalidCount === 0 ? "Diễn đạt sáng rõ, đúng quy chuẩn." : "Cần rà lại lỗi gõ chữ/chính tả nhỏ.",
      "measurable", "high"
    );

    var sum = c1.score + c2.score + c3.score + c4.score + c5.score;
    // Do not penalize tiny wording deviation harshly when answer is well-formed
    var total = roundQuarter(clamp(sum, 0, maxPts));

    var confidence = independentStyle ? "low" : (clusters.length ? "medium" : "low");
    var feedbackParts = [];
    if (independentStyle) {
      feedbackParts.push("Câu trả lời diễn đạt theo cách riêng khác với từ ngữ mẫu — cần giáo viên đối chiếu trực tiếp.");
    } else if (clusterHits === clusters.length && clusters.length > 0) {
      feedbackParts.push("Đáp ứng đầy đủ các ý trọng tâm của yêu cầu câu hỏi.");
    } else {
      feedbackParts.push("Đã chạm tới phần chính; có thể bổ sung dẫn chứng trực tiếp từ văn bản hoặc làm rõ vế gợi ý còn thiếu.");
    }
    if (analysis.issues.length > 0) {
      feedbackParts.push("Lưu ý nhỏ ở diễn đạt: " + analysis.issues[0].whyWeak);
    }

    return {
      id: qSpec.id,
      number: qSpec.number,
      levelLabel: qSpec.levelLabel,
      maxPoints: maxPts,
      score: total,
      confidence: confidence,
      needsTeacherReview: confidence === "low",
      criteria: [c1, c2, c3, c4, c5],
      feedback: feedbackParts.join(" "),
      issues: analysis.issues
    };
  }

  function gradeReadingSection(readingAnswers, readingSpec) {
    if (!readingSpec || !Array.isArray(readingSpec.questions)) return null;
    var results = [];
    var totalScore = 0;
    var maxScore = 0;
    var lowConfCount = 0;

    for (var i = 0; i < readingSpec.questions.length; i++) {
      var q = readingSpec.questions[i];
      var ans = readingAnswers ? (readingAnswers[q.id] || "") : "";
      var res = gradeReadingQuestion(ans, q);
      results.push(res);
      totalScore += res.score;
      maxScore += Number(q.points || 0);
      if (res.needsTeacherReview) lowConfCount++;
    }

    return {
      totalScore: roundQuarter(clamp(totalScore, 0, maxScore || readingSpec.points || 4)),
      maxScore: Number((maxScore || readingSpec.points || 4).toFixed(2)),
      questionResults: results,
      needsTeacherReview: lowConfCount > 0,
      confidence: lowConfCount > 0 ? "low" : "medium"
    };
  }

  /**
   * Internal core for both Paragraph (8 criteria) and Essay (10 criteria).
   * Enforces zero double-penalties via single-fault registry.
   */
  function gradeWrittenTask(text, kind, spec) {
    var src = normalizeUnicode(text).trim();
    var targetWords = Number(spec && (spec.targetWords || spec.wordTarget)) || (kind === "essay" ? 500 : 150);
    var maxPts = Number(spec && spec.points) || (kind === "essay" ? 5.0 : kind === "paragraph" ? 4.0 : 5.0);

    var emptyResult = {
      kind: kind,
      maxPoints: maxPts,
      totalScore: 0,
      wordCount: 0,
      targetWords: targetWords,
      paragraphCount: 0,
      confidence: "high",
      needsTeacherReview: false,
      criteria: [],
      strengths: [],
      weaknesses: ["Chưa có nội dung bài viết."],
      seriousErrors: [],
      strongPassages: [],
      weakPassages: [],
      issues: []
    };
    if (!src) return emptyResult;

    var wc = countWords(src);
    var folded = toFoldedLower(src);
    var analysis = analyzeSentences(src, {
      genre: spec && spec.genre,
      topic: spec && spec.topic,
      keywords: spec && spec.keywords
    });
    var sents = analysis.sentences;
    var paras = analysis.paragraphs;
    var disc = measureDiscourseSignals(src, folded);
    var ideaCov = matchIdeaCoverage(folded, spec && spec.keywords ? spec.keywords : []);
    var artCov = matchIdeaCoverage(folded, spec && spec.artKeywords ? spec.artKeywords : []);

    // Single-deduction fault ledger (no double penalty for same error!)
    var penaltyLedger = new Set();
    var registerFault = function (faultKey) {
      if (penaltyLedger.has(faultKey)) return false;
      penaltyLedger.add(faultKey);
      return true;
    };

    var issueByCat = analysis.summaryByCat || {};
    var spellingCount = issueByCat.chinh_ta || 0;
    var punctCount = issueByCat.dau_cau || 0;
    var syntaxCount = issueByCat.cau_thieu_thanh_phan || 0;
    var repCount = issueByCat.lap_tu || 0;
    var repeatIdeaCount = issueByCat.lap_y || 0;
    var wordyCount = issueByCat.dien_dat_lung_cung || 0;
    var registerCount = issueByCat.dung_tu_sai_sac_thai || 0;
    var longCount = issueByCat.cau_qua_dai || 0;
    var logicCount = issueByCat.lap_luan_thieu_logic || 0;
    var shallowCount = issueByCat.phan_tich_hoi_hot || 0;
    var factCount = issueByCat.sai_kien_thuc || 0;
    var offTopicCount = issueByCat.lac_de || 0;
    var badEvidenceCount = issueByCat.dan_chung_khong_phu_hop || 0;
    var linkCount = issueByCat.lien_ket_doan_chua_tot || 0;

    // Detect gibberish spam
    var invalidRatio = 0;
    var tokens = tokenizeWords(src);
    var badWordsCount = 0;
    for (var ti = 0; ti < tokens.length; ti++) {
      if (!isValidVietnameseWord(tokens[ti])) badWordsCount++;
    }
    invalidRatio = tokens.length ? badWordsCount / tokens.length : 0;
    var isGibberish = wc < 10 || invalidRatio > 0.35;
    if (isGibberish) {
      return {
        kind: kind,
        maxPoints: maxPts,
        totalScore: 0.25,
        wordCount: wc,
        targetWords: targetWords,
        paragraphCount: paras.length,
        confidence: "high",
        needsTeacherReview: false,
        criteria: [],
        strengths: [],
        weaknesses: ["Văn bản quá ngắn hoặc chứa nhiều ký tự không có nghĩa."],
        seriousErrors: ["Nội dung không đạt mức tối thiểu để đánh giá bài viết Tiếng Việt chuẩn."],
        strongPassages: [],
        weakPassages: [],
        issues: analysis.issues
      };
    }

    // Independent phrasing detection (valid grammar + analytical flow even with low template keyword hit)
    var independentAuthoring = wc >= Math.round(targetWords * 0.55) && ideaCov.ratio < 0.3 && disc.analyticalHits >= 3 && offTopicCount === 0;
    var semanticDepthRatio = independentAuthoring ? Math.max(ideaCov.ratio, 0.65) : clamp(0.45 * ideaCov.ratio + 0.35 * Math.min(disc.analyticalHits / 5, 1) + 0.20 * artCov.ratio, 0, 1);

    // Build shared diagnostic highlights
    var strongPassages = [];
    var weakPassages = [];
    var issueSentenceSet = new Set(analysis.issues.map(function (it) { return it.sentenceIndex; }));

    for (var si = 0; si < sents.length; si++) {
      var st = sents[si];
      var sFold = toFoldedLower(st.text);
      var sWords = tokenizeWords(st.text).length;
      if (!issueSentenceSet.has(si) && sWords >= 14 && sWords <= 40) {
        var hasAnalyticCue = ANALYTICAL_MARKERS.some(function (m) { return sFold.indexOf(m) >= 0; }) || /["“][^"”]+["”]/.test(st.text);
        if (hasAnalyticCue && strongPassages.length < 3) {
          strongPassages.push({
            sentenceIndex: si,
            text: st.text,
            reason: /["“]/.test(st.text)
              ? "Kết hợp trích dẫn/dẫn chứng trực tiếp với diễn đạt gãy gọn, tự nhiên."
              : "Lập luận mạch lạc, có từ ngữ nối lý lẽ rõ nét và độ dài câu cân đối."
          });
        }
      }
    }
    for (var isIdx = 0; isIdx < analysis.issues.length && weakPassages.length < 4; isIdx++) {
      var iss = analysis.issues[isIdx];
      weakPassages.push({
        sentenceIndex: iss.sentenceIndex,
        categoryLabel: iss.categoryLabel,
        text: iss.originalSentence,
        reason: iss.whyWeak
      });
    }

    var seriousErrors = [];
    if (factCount > 0) seriousErrors.push("Nhầm lẫn thuật ngữ thể loại / kiến thức ngữ liệu (" + factCount + " câu).");
    if (offTopicCount > 0) seriousErrors.push("Mở bài hoặc trọng tâm bài viết có dấu hiệu lạc khỏi đối tượng đề yêu cầu.");
    if (syntaxCount > 0) seriousErrors.push("Có câu thiếu thành phần nòng cốt chủ ngữ — vị ngữ (" + syntaxCount + " câu).");
    if (wc < targetWords * 0.45) seriousErrors.push("Dung lượng bài quá thiếu hụt (" + wc + "/" + targetWords + " chữ).");

    var criteria = [];
    var confidence = independentAuthoring ? "low" : (wc < targetWords * 0.5 ? "medium" : "medium");

    if (kind === "paragraph") {
      // ===== 8 CRITERIA FOR PARAGRAPH (150 or 200 words) =====
      // Penalty allocations strictly single-deducted:
      var focusRatio = offTopicCount > 0 && registerFault("lac_de") ? 0.35 : clamp(0.55 + semanticDepthRatio * 0.45 - (factCount > 0 && registerFault("sai_kt") ? 0.2 : 0), 0.2, 1.0);
      var singleParaOk = paras.length === 1;
      if (!singleParaOk && registerFault("paragraph_split")) {
        seriousErrors.push("Đề yêu cầu viết ĐOẠN VĂN nhưng bài đang tách thành " + paras.length + " đoạn xuống dòng.");
      }
      var structRatio = singleParaOk ? (sents.length >= 4 ? 1.0 : 0.7) : 0.4;
      var claimRatio = clamp((issueByCat.luan_diem_chua_ro ? (registerFault("claim") ? 0.5 : 0.8) : 0.88) * (wc >= targetWords * 0.45 ? 1 : 0.65), 0.25, 1.0);
      var evRatio = clamp(0.35 + Math.min(disc.evidenceHits, 3) * 0.2 - (badEvidenceCount > 0 && registerFault("bad_ev") ? 0.25 : 0) + (disc.hasCounterArgument ? 0.1 : 0), 0.2, 1.0);
      var depthRatio = clamp(0.3 + semanticDepthRatio * 0.7 - (shallowCount > 0 && registerFault("shallow") ? Math.min(shallowCount * 0.12, 0.25) : 0) - (logicCount > 0 && registerFault("logic") ? 0.15 : 0), 0.2, 1.0);
      var exprRatio = clamp(0.95 - (repCount > 0 && registerFault("rep") ? 0.15 : 0) - (wordyCount > 0 && registerFault("wordy") ? 0.15 : 0) - (registerCount > 0 && registerFault("reg") ? 0.15 : 0) - (longCount > 0 && registerFault("long") ? 0.1 : 0) - (repeatIdeaCount > 0 && registerFault("rep_idea") ? 0.15 : 0), 0.25, 1.0);
      var grammarRatio = clamp(0.96 - (syntaxCount > 0 && registerFault("syntax") ? 0.25 : 0) - (spellingCount > 0 && registerFault("spell") ? Math.min(spellingCount * 0.12, 0.25) : 0) - (punctCount > 0 && registerFault("punct") ? 0.12 : 0), 0.2, 1.0);

      // Word count sweet spot: target +/- 28%
      var minGood = Math.round(targetWords * 0.72);
      var maxGood = Math.round(targetWords * 1.35);
      var lenRatio = (wc >= minGood && wc <= maxGood) ? 1.0 : (wc < minGood ? clamp(wc / minGood, 0.15, 0.95) : (wc <= maxGood * 1.35 ? 0.8 : 0.65));
      if (lenRatio < 1.0) registerFault("length");

      criteria = [
        makeCriterion("focus", "Đúng trọng tâm", 0.15, maxPts * 0.15, maxPts * 0.15 * focusRatio, offTopicCount ? "Chưa bám sát đối tượng đề bài." : "Xác định đúng vấn đề cần bàn.", "heuristic_estimated", independentAuthoring ? "low" : "medium"),
        makeCriterion("structure", "Cấu trúc đoạn văn", 0.10, maxPts * 0.10, maxPts * 0.10 * structRatio, singleParaOk ? "Đảm bảo hình thức một chỉnh thể đoạn văn liền mạch." : "Cần gộp thành 1 đoạn văn duy nhất (không xuống dòng).", "measurable", "high"),
        makeCriterion("claim", "Luận điểm", 0.15, maxPts * 0.15, maxPts * 0.15 * claimRatio, issueByCat.luan_diem_chua_ro ? "Câu chủ đề/luận điểm cần cụ thể hơn." : "Nêu được luận điểm rõ nét.", "heuristic_estimated", independentAuthoring ? "low" : "medium"),
        makeCriterion("evidence", "Lý lẽ & dẫn chứng", 0.15, maxPts * 0.15, maxPts * 0.15 * evRatio, disc.evidenceHits > 0 ? "Có kết hợp lý lẽ và dẫn chứng." : "Cần bổ sung dẫn chứng cụ thể từ ngữ liệu hoặc thực tế.", "heuristic_estimated", "medium"),
        makeCriterion("analysis", "Chiều sâu phân tích", 0.15, maxPts * 0.15, maxPts * 0.15 * depthRatio, shallowCount > 0 ? "Một số chỗ nhận xét còn lướt nhẹ, cần đào sâu cơ chế/tín hiệu." : "Có ý thức phân tích giải thích ý nghĩa.", "heuristic_estimated", independentAuthoring ? "low" : "low", "Cần giáo viên thẩm định thêm độ sâu cảm thụ."),
        makeCriterion("expression", "Diễn đạt", 0.12, maxPts * 0.12, maxPts * 0.12 * exprRatio, (repCount + wordyCount + registerCount) === 0 ? "Câu văn tự nhiên, dùng từ phù hợp." : "Cần tinh chỉnh một vài lỗi lặp từ, rườm rà hoặc sắc thái.", "measurable", "high"),
        makeCriterion("grammar_spelling", "Chính tả & ngữ pháp", 0.08, maxPts * 0.08, maxPts * 0.08 * grammarRatio, (syntaxCount + spellingCount + punctCount) === 0 ? "Ngữ pháp và chính tả chuẩn mực." : "Có lỗi ngữ pháp/chính tả cần xem lại trong bảng sửa lỗi.", "measurable", "high"),
        makeCriterion("length", "Dung lượng (" + targetWords + " chữ)", 0.10, maxPts * 0.10, maxPts * 0.10 * lenRatio, wc >= minGood && wc <= maxGood ? "Đạt chuẩn dung lượng (" + wc + " chữ)." : (wc < minGood ? "Còn ngắn (" + wc + "/" + targetWords + " chữ)." : "Hơi dài so với khung đoạn (" + wc + "/" + targetWords + " chữ)."), "measurable", "high")
      ];
    } else {
      // ===== 10 CRITERIA FOR ESSAY (~500 words) =====
      // Note: Multi-paragraph structure (>= 3 paragraphs) is REQUIRED & REWARDED!
      var hasMultiPara = paras.length >= 3;
      if (paras.length < 3 && wc >= 160 && registerFault("essay_layout")) {
        seriousErrors.push("Bài văn ~500 chữ cần tách bố cục Mở bài – Thân bài (các đoạn luận điểm) – Kết bài rõ ràng (hiện mới có " + paras.length + " đoạn).");
      }
      var eFocus = offTopicCount > 0 && registerFault("lac_de") ? 0.3 : clamp(0.55 + semanticDepthRatio * 0.45 - (factCount > 0 && registerFault("sai_kt") ? 0.25 : 0), 0.2, 1.0);
      var eLayout = paras.length >= 4 ? 1.0 : (paras.length === 3 ? 0.85 : (paras.length === 2 ? 0.55 : 0.35));
      var eThesis = clamp(0.45 + semanticDepthRatio * 0.4 + (hasMultiPara ? 0.15 : 0) - (linkCount > 0 && registerFault("link") ? 0.15 : 0) - (issueByCat.luan_diem_chua_ro && registerFault("claim") ? 0.15 : 0), 0.2, 1.0);
      var eDepth = clamp(0.32 + semanticDepthRatio * 0.65 - (shallowCount > 0 && registerFault("shallow") ? Math.min(shallowCount * 0.1, 0.22) : 0), 0.2, 1.0);
      var eEv = clamp(0.35 + Math.min(disc.evidenceHits, 5) * 0.13 - (badEvidenceCount > 0 && registerFault("bad_ev") ? 0.25 : 0), 0.2, 1.0);
      var eApprec = clamp(0.38 + artCov.ratio * 0.4 + Math.min(disc.quotes, 3) * 0.08, 0.25, 0.95);
      var eIndep = clamp(0.45 + (disc.hasCounterArgument ? 0.3 : 0.1) + (independentAuthoring ? 0.2 : 0) - (logicCount > 0 && registerFault("logic") ? 0.2 : 0), 0.25, 0.95);
      var eExpr = clamp(0.95 - (repCount > 0 && registerFault("rep") ? 0.14 : 0) - (wordyCount > 0 && registerFault("wordy") ? 0.14 : 0) - (registerCount > 0 && registerFault("reg") ? 0.14 : 0) - (longCount > 0 && registerFault("long") ? 0.1 : 0) - (repeatIdeaCount > 0 && registerFault("rep_idea") ? 0.12 : 0), 0.25, 1.0);
      var eCreate = wc >= targetWords * 0.6 ? clamp(0.55 + (independentAuthoring ? 0.25 : 0.1) - (registerCount > 0 ? 0.15 : 0), 0.3, 0.85) : 0.45;
      var eSpell = clamp(0.96 - (syntaxCount > 0 && registerFault("syntax") ? 0.25 : 0) - (spellingCount > 0 && registerFault("spell") ? Math.min(spellingCount * 0.1, 0.25) : 0) - (punctCount > 0 && registerFault("punct") ? 0.12 : 0) - (wc < targetWords * 0.65 && registerFault("length") ? 0.18 : 0), 0.2, 1.0);

      criteria = [
        makeCriterion("focus", "Xác định đúng vấn đề", 0.10, maxPts * 0.10, maxPts * 0.10 * eFocus, offTopicCount ? "Chưa bám đúng đối tượng/phạm vi đề." : "Xác định trúng vấn đề cần nghị luận/phân tích.", "heuristic_estimated", independentAuthoring ? "low" : "medium"),
        makeCriterion("layout", "Bố cục (Mở – Thân – Kết)", 0.10, maxPts * 0.10, maxPts * 0.10 * eLayout, paras.length >= 3 ? "Tách đoạn rõ ràng theo bố cục " + paras.length + " đoạn." : "Cần tách rõ Mở bài, các đoạn Thân bài và Kết bài.", "measurable", "high"),
        makeCriterion("thesis_system", "Hệ thống luận điểm & liên kết", 0.12, maxPts * 0.12, maxPts * 0.12 * eThesis, linkCount > 0 ? "Một số chỗ chuyển đoạn cần mượt hơn." : "Triển khai luận điểm theo trình tự hợp lý.", "heuristic_estimated", "medium"),
        makeCriterion("analysis_depth", "Chiều sâu phân tích", 0.15, maxPts * 0.15, maxPts * 0.15 * eDepth, shallowCount > 0 ? "Còn một vài nhận xét khái quát nhanh, cần đào sâu hơn." : "Có khả năng phân tích dẫn giải sâu sắc.", "heuristic_estimated", "low", "Mức ước lượng theo mật độ lập luận; cần giáo viên đánh giá thêm."),
        makeCriterion("evidence", "Dẫn chứng chọn lọc", 0.10, maxPts * 0.10, maxPts * 0.10 * eEv, disc.evidenceHits >= 2 ? "Có sử dụng dẫn chứng kết hợp bình luận." : "Cần bổ sung dẫn chứng tiêu biểu gắn sát luận điểm.", "heuristic_estimated", "medium"),
        makeCriterion("appreciation", "Khả năng cảm thụ", 0.10, maxPts * 0.10, maxPts * 0.10 * eApprec, artCov.hits > 0 ? "Nhạy cảm với chi tiết/tín hiệu nghệ thuật." : "Có thể nhấn mạnh thêm giá trị thẩm mỹ và thông điệp tinh thần.", "heuristic_estimated", "low", "Tiêu chí mang tính cảm thụ chủ quan cao — đề xuất giáo viên xem xét."),
        makeCriterion("independent_thinking", "Tư duy độc lập & phản biện", 0.10, maxPts * 0.10, maxPts * 0.10 * eIndep, disc.hasCounterArgument ? "Thể hiện được góc nhìn phản biện hai chiều cân bằng." : "Nên bổ sung lật ngược vấn đề/ngoại lệ để lập luận sắc hơn.", "heuristic_estimated", "low", "Đánh giá góc nhìn cá nhân cần giáo viên đọc trực tiếp."),
        makeCriterion("expression", "Diễn đạt mạch lạc", 0.10, maxPts * 0.10, maxPts * 0.10 * eExpr, (repCount + wordyCount + registerCount) === 0 ? "Hành văn trong sáng, nhịp câu hài hòa." : "Có lỗi lặp từ, rườm rà hoặc sắc thái cần trau chuốt.", "measurable", "high"),
        makeCriterion("creativity", "Sáng tạo có cơ sở", 0.05, maxPts * 0.05, maxPts * 0.05 * eCreate, "Máy không đủ cơ sở đánh giá chắc chắn độ sáng tạo độc đáo — điểm mục này chỉ mang tính tham khảo sơ bộ.", "heuristic_estimated", "low", "Bắt buộc cần giáo viên chấm trực tiếp nếu muốn ghi nhận điểm sáng tạo."),
        makeCriterion("spelling_presentation", "Chính tả, trình bày & dung lượng (" + wc + "/" + targetWords + ")", 0.08, maxPts * 0.08, maxPts * 0.08 * eSpell, wc >= targetWords * 0.7 ? "Đạt yêu cầu dung lượng và trình bày." : "Còn thiếu dung lượng hoặc còn lỗi chính tả/câu.", "measurable", "high")
      ];
      confidence = independentAuthoring || wc >= 150 ? "low" : "medium";
    }

    var total = 0;
    for (var ci = 0; ci < criteria.length; ci++) total += criteria[ci].score;
    total = roundQuarter(clamp(total, 0.25, maxPts));

    var strengths = [];
    var weaknesses = [];
    criteria.forEach(function (cr) {
      if (cr.score >= cr.maxPoints * 0.78) strengths.push(cr.label + ": " + cr.rationale);
      else if (cr.score < cr.maxPoints * 0.58) weaknesses.push(cr.label + ": " + cr.rationale);
    });

    return {
      kind: kind,
      maxPoints: maxPts,
      totalScore: total,
      wordCount: wc,
      targetWords: targetWords,
      paragraphCount: paras.length,
      confidence: confidence,
      needsTeacherReview: confidence === "low" || kind === "essay",
      criteria: criteria,
      strengths: strengths,
      weaknesses: weaknesses,
      seriousErrors: seriousErrors,
      strongPassages: strongPassages,
      weakPassages: weakPassages,
      issues: analysis.issues,
      feedback: strengths.slice(0, 2).concat(weaknesses.slice(0, 2)).join(" ")
    };
  }

  function gradeParagraph(text, type, promptData) {
    var spec = promptData || {};
    var normalizedSpec = {
      genre: spec.genre || (type === "cam_nhan_tho" ? "tho" : ""),
      topic: spec.topic || spec.prompt || "",
      keywords: spec.keywords || [],
      artKeywords: spec.artKeywords || [],
      targetWords: spec.targetWords || spec.wordTarget || 150,
      points: spec.points || 5.0
    };
    return gradeWrittenTask(text, "paragraph", normalizedSpec);
  }

  function gradeEssay(text, promptData) {
    var spec = promptData || {};
    return gradeWrittenTask(text, "essay", {
      genre: spec.genre || "",
      topic: spec.topic || spec.prompt || "",
      keywords: spec.keywords || [],
      artKeywords: spec.artKeywords || [],
      targetWords: spec.targetWords || spec.wordTarget || 500,
      points: spec.points || 5.0
    });
  }

  /**
   * Grade an entire exam (works for legacy KTTX4 two-paragraph AND new multi-part exams).
   * Returns ALL 8 required structured sections + confidence & AI disclaimer.
   */
  function gradeLiteratureExam(examModel, submission) {
    var model = global.getLiteratureExamModel ? global.getLiteratureExamModel(examModel) : examModel;
    var sub = submission || {};
    var sectionResults = {};
    var totalScore = 0;
    var maxScore = 0;
    var criteriaBreakdown = [];
    var strongPassages = [];
    var weakPassages = [];
    var seriousErrors = [];
    var specificComments = [];
    var improvementDirections = [];
    var rewriteSuggestions = [];
    var allIssues = [];
    var needsTeacherReview = false;

    // 1. Reading section
    if (model.reading) {
      var rRes = gradeReadingSection(sub.readingAnswers || {}, model.reading);
      sectionResults.reading = rRes;
      totalScore += rRes.totalScore;
      maxScore += rRes.maxScore;
      if (rRes.needsTeacherReview) needsTeacherReview = true;
      criteriaBreakdown.push({
        sectionTitle: "Phần I — Đọc hiểu",
        score: rRes.totalScore,
        maxPoints: rRes.maxScore,
        questions: rRes.questionResults
      });
      rRes.questionResults.forEach(function (qr) {
        specificComments.push("Câu " + qr.number + " (" + qr.score + "/" + qr.maxPoints + "đ): " + qr.feedback);
        if (qr.issues && qr.issues.length) allIssues = allIssues.concat(qr.issues);
      });
    }

    // 2. Writing tasks (paragraphs / essay)
    var tasks = model.tasks || [];
    for (var t = 0; t < tasks.length; t++) {
      var tk = tasks[t];
      var rawAnswer = (sub.writingAnswers && sub.writingAnswers[tk.key]) || sub[tk.key] || "";
      var wRes = tk.kind === "essay"
        ? gradeEssay(rawAnswer, { genre: model.genre, topic: tk.topic || tk.prompt, keywords: tk.keywords, artKeywords: tk.artKeywords, targetWords: tk.targetWords, points: tk.points })
        : gradeParagraph(rawAnswer, tk.promptType, { genre: model.genre, topic: tk.topic || tk.prompt, keywords: tk.keywords, artKeywords: tk.artKeywords, targetWords: tk.targetWords, points: tk.points });

      wRes.taskKey = tk.key;
      wRes.taskLabel = tk.label;
      sectionResults[tk.key] = wRes;
      totalScore += wRes.totalScore;
      maxScore += wRes.maxPoints;
      if (wRes.needsTeacherReview) needsTeacherReview = true;

      criteriaBreakdown.push({
        sectionTitle: tk.label,
        score: wRes.totalScore,
        maxPoints: wRes.maxPoints,
        wordCount: wRes.wordCount,
        targetWords: wRes.targetWords,
        confidence: wRes.confidence,
        criteria: wRes.criteria
      });

      if (wRes.strengths.length) {
        specificComments.push("[" + tk.shortLabel + " — Điểm nổi bật]: " + wRes.strengths.slice(0, 2).join("; "));
      }
      if (wRes.weaknesses.length) {
        specificComments.push("[" + tk.shortLabel + " — Điểm cần bổ sung]: " + wRes.weaknesses.slice(0, 2).join("; "));
      }
      wRes.strongPassages.forEach(function (sp) {
        strongPassages.push({ part: tk.shortLabel, text: sp.text, reason: sp.reason });
      });
      wRes.weakPassages.forEach(function (wp) {
        weakPassages.push({ part: tk.shortLabel, categoryLabel: wp.categoryLabel, text: wp.text, reason: wp.reason });
      });
      wRes.seriousErrors.forEach(function (se) {
        seriousErrors.push("[" + tk.shortLabel + "] " + se);
      });
      wRes.issues.forEach(function (iss) {
        iss.taskKey = tk.key;
        iss.partLabel = tk.shortLabel;
        allIssues.push(iss);
        if (rewriteSuggestions.length < 6) {
          rewriteSuggestions.push({
            taskKey: tk.key,
            partLabel: tk.shortLabel,
            categoryLabel: iss.categoryLabel,
            before: iss.originalSentence,
            after: iss.suggestedRewrite,
            why: iss.whyWeak,
            principle: iss.principle
          });
        }
      });
    }

    if (seriousErrors.length) {
      improvementDirections.push("Ưu tiên xử lý các lỗi nghiêm trọng trước (đúng thể loại, cấu trúc nòng cốt câu và đúng hình thức đoạn/bài văn).");
    }
    if (allIssues.some(function (x) { return x.category === "phan_tich_hoi_hot"; })) {
      improvementDirections.push("Khi nhận xét thơ/truyện, gọi đích danh tín hiệu nghệ thuật (biện pháp tu từ, chi tiết đắt giá) và phân tích tác dụng gợi hình — gợi cảm thay vì khen chung chung.");
    }
    if (allIssues.some(function (x) { return x.category === "lap_tu" || x.category === "dien_dat_lung_cung"; })) {
      improvementDirections.push("Mở Kho Từ Vựng để thay thế bớt các từ lặp và cắt gọn câu rườm rà.");
    }
    if (!improvementDirections.length) {
      improvementDirections.push("Duy trì giọng viết trong sáng, thử sức mở rộng góc nhìn phản biện cân bằng và liên hệ sâu hơn ở các đề Vận dụng cao.");
    }

    var finalMax = maxScore > 0 ? Number(maxScore.toFixed(2)) : 10;
    var finalTotal = roundQuarter(clamp(totalScore, 0, finalMax));

    return {
      version: VERSION,
      scoreDisclaimer: "Điểm số trên là ĐIỂM AI ƯỚC LƯỢNG THAM KHẢO theo rubric cấu trúc — không thay thế điểm chấm chính thức của giáo viên.",
      uncertaintyNote: needsTeacherReview
        ? "Một số tiêu chí cảm thụ sâu, sáng tạo hoặc diễn đạt độc lập có độ tin cậy ước lượng trung bình/thấp — khuyến khích giáo viên đọc trực tiếp để điều chỉnh công bằng."
        : "Các tiêu chí cấu trúc, dung lượng, chính tả và ngữ liệu trọng tâm có cơ sở đánh giá rõ ràng; phần cảm thụ nghệ thuật vẫn nên đối chiếu thêm với giáo viên.",
      confidence: needsTeacherReview ? "medium_low" : "medium",
      needsTeacherReview: needsTeacherReview,
      // 1. Điểm tổng
      totalScore: finalTotal,
      maxScore: finalMax,
      // 2. Điểm từng tiêu chí
      criteriaBreakdown: criteriaBreakdown,
      sectionResults: sectionResults,
      // 3. Nhận xét cụ thể
      specificComments: specificComments,
      // 4. Những đoạn làm tốt
      strongPassages: strongPassages,
      // 5. Những đoạn cần sửa
      weakPassages: weakPassages,
      // 6. Lỗi nghiêm trọng
      seriousErrors: seriousErrors,
      // 7. Hướng cải thiện
      improvementDirections: improvementDirections,
      // 8. Gợi ý viết lại một số câu hoặc đoạn
      rewriteSuggestions: rewriteSuggestions,
      allIssues: allIssues
    };
  }

  global.LiteratureGrader = {
    version: VERSION,
    ERROR_TAXONOMY: ERROR_TAXONOMY,
    countWords: countWords,
    tokenizeWords: tokenizeWords,
    splitParagraphs: splitParagraphs,
    splitSentences: splitSentences,
    stripDiacritics: stripDiacritics,
    isValidVietnameseWord: isValidVietnameseWord,
    detectRepetitions: detectRepetitions,
    detectGrammarIssues: detectGrammarIssues,
    analyzeSentences: analyzeSentences,
    gradeReadingQuestion: gradeReadingQuestion,
    gradeReadingSection: gradeReadingSection,
    gradeParagraph: gradeParagraph,
    gradeEssay: gradeEssay,
    gradeLiteratureExam: gradeLiteratureExam
  };
})(window);
