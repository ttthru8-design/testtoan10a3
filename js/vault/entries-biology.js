// Verified Biology entries — Genetics, Cell Division, Molecular Biology & Ecology (11 entries)
(function () {
  var list = [
    {
      id: 'bio-prob-rules',
      slug: 'bio-prob-rules',
      subject: 'biology',
      topic: { vi: 'Di truyền Mendel & Xác suất', en: 'Mendelian Genetics & Probability' },
      grade: ['9', '10', '12'],
      difficulty: 'foundation',
      entryType: 'calculation-method',
      prerequisites: ['prob-multiplication-independence'],
      estimatedMinutes: 7,
      title: {
        vi: 'Quy tắc nhân và cộng xác suất trong bài toán lai nhiều cặp tính trạng',
        en: 'Multiplication & Addition Rules in Multi-Trait Genetic Crosses'
      },
      summary: {
        vi: 'Khi các gen phân li độc lập, xác suất xuất hiện đồng thời nhiều kiểu gen/tính trạng tách thành tích từng cặp riêng (quy tắc nhân), còn hai con đường xung khắc tạo cùng kiểu gen thì cộng lại (quy tắc cộng).',
        en: 'Under independent assortment, joint offspring probabilities factor trait-by-trait (Multiplication Rule), while mutually exclusive ways to reach the same genotype sum (Addition Rule).'
      },
      formulas: [
        'P(A\\;\\text{và}\\;B)=P(A)\\cdot P(B)\\quad(\\text{các lôcut phân li độc lập})',
        'P(Aa\\text{ từ }Aa\\times Aa)=P(A_{\\text{mẹ}}a_{\\text{bố}})+P(a_{\\text{mẹ}}A_{\\text{bố}})=\\frac{1}{4}+\\frac{1}{4}=\\frac{1}{2}'
      ],
      problemSolved: {
        vi: 'Tính tỉ lệ kiểu gen, kiểu hình của thế hệ lai hoặc xác suất sinh một đứa con mang đồng thời nhiều tính trạng lặn/trội mà không vẽ bảng tổ hợp lớn.',
        en: 'Compute multi-locus genotype/phenotype odds or family genetic risks cleanly without expanding full cross tables.'
      },
      recognitionClues: {
        vi: 'Đề cho phép lai 2–4 cặp gen phân li độc lập (trên các NST thường khác nhau) và hỏi xác suất cá thể đời con có tổ hợp tính trạng xác định.',
        en: 'A cross tracks 2+ unlinked traits ("independent assortment") and asks for the fraction of offspring carrying a specific combined genotype or phenotype.'
      },
      conditions: {
        vi: 'ĐIỀU KIỆN BẮT BUỘC: Phép nhân trực tiếp \\(P(A)\\cdot P(B)\\) CHỈ ĐÚNG khi các gen nằm trên các cặp NST TƯƠNG ĐỒNG KHÁC NHAU (phân li độc lập). Nếu hai gen cùng nằm trên MỘT CẶP NST (liên kết hoàn toàn hoặc hoán vị gen), KHÔNG BAO GIỜ được nhân rời từng cặp gen! Ngoài ra nhớ phân biệt phép hỏi "xác suất con dị hợp Aa trong phép lai Aa x Aa là 1/2" với "tỉ lệ con dị hợp trong số các con biểu hiện kiểu hình trội A- là 2/3"!',
        en: 'INDEPENDENCE GATE: Multiplying locus odds holds strictly when loci sit on non-homologous chromosomes (unlinked); linked loci violate this immediately! Also distinguish unconditional heterozygous odds (\\(1/2\\)) from conditional odds among dominant phenotypes (\\(Aa\\) among \\(A-\\) is \\(2/3\\)).'
      },
      intuition: {
        vi: 'Mỗi cặp NST tương đồng xếp ngẫu nhiên ở mặt phẳng xích đạo giống như từng đồng xu độc lập: đồng xu gen A cho \\(1/4\\) hay \\(3/4\\), đồng xu gen B cho \\(1/4\\) — hai kết quả xảy ra cùng lúc đơn giản là nhân hai xác suất.',
        en: 'Unlinked chromosome pairs orient like independent coins at Metaphase I: multiply separate locus probabilities just like tossing separate coins.'
      },
      derivation: {
        vi: 'Vì các cặp NST phân li độc lập trong giảm phân, xác suất giao tử tạo tổ hợp \\(g_1 g_2\\) bằng \\(P(g_1)P(g_2)\\) và sự thụ tinh ngẫu nhiên nhân thêm từng cặp giao tử, cho phép tách hoàn toàn phép nhân giữa các lôcut độc lập.',
        en: 'Independent metaphase orientation factors gamete production into \\(P(g_1)P(g_2)\\), and random fertilization preserves locus-by-locus factorization.'
      },
      workedExample: {
        problem: {
          vi: 'Ở đậu Hà Lan, alen \\(A\\) (hạt vàng) trội hoàn toàn so với \\(a\\) (hạt xanh), alen \\(B\\) (hạt trơn) trội hoàn toàn so với \\(b\\) (hạt nhăn); hai gen nằm trên hai cặp NST khác nhau. Thực hiện phép lai \\(AaBb\\times AaBb\\). Tính tỉ lệ đời con: (a) mang kiểu gen \\(AaBb\\); (b) có kiểu hình vàng – nhăn (\\(A-bb\\)); (c) có ít nhất một tính trạng trội.',
          en: 'In garden peas, \\(A\\) (yellow) is dominant to \\(a\\) (green) and \\(B\\) (round) is dominant to \\(b\\) (wrinkled) on separate chromosomes. Cross \\(AaBb\\times AaBb\\). Find offspring fractions for: (a) genotype \\(AaBb\\); (b) yellow wrinkled phenotype (\\(A-bb\\)); (c) at least one dominant trait.'
        },
        given: {
          vi: 'Tách từng cặp: \\(Aa\\times Aa\\to \\frac{1}{4}AA:\\frac{1}{2}Aa:\\frac{1}{4}aa\\) (và \\(\\frac{3}{4}A-:\\frac{1}{4}aa\\)); tương tự \\(Bb\\times Bb\\).',
          en: 'Separate single-locus outcomes: \\(1/4\\) AA, \\(1/2\\) Aa, \\(1/4\\) aa (so \\(3/4\\) dominant, \\(1/4\\) recessive), and identically for \\(Bb\\).'
        },
        solution: {
          vi: '(a) Kiểu gen \\(AaBb\\): \\(P(Aa)\\cdot P(Bb)=\\frac{1}{2}\\cdot\\frac{1}{2}=\\frac{1}{4}\\).<br>(b) Kiểu hình vàng – nhăn (\\(A-bb\\)): \\(P(A-)\\cdot P(bb)=\\frac{3}{4}\\cdot\\frac{1}{4}=\\frac{3}{16}\\).<br>(c) Dùng biến cố đối của "cả hai đều lặn" (\\(aabb\\)): \\(1-P(aa)P(bb)=1-\\frac{1}{4}\\cdot\\frac{1}{4}=1-\\frac{1}{16}=\\frac{15}{16}\\).',
          en: '(a) \\(P(AaBb)=\\frac{1}{2}\\cdot\\frac{1}{2}=\\frac{1}{4}\\).<br>(b) \\(P(A-bb)=\\frac{3}{4}\\cdot\\frac{1}{4}=\\frac{3}{16}\\).<br>(c) Complement of double-recessive \\(aabb\\): \\(1-(\\frac{1}{4})(\\frac{1}{4})=\\frac{15}{16}\\).'
        },
        verification: {
          vi: 'Đối chiếu bảng \\(4\\times 4=16\\) ô Mendel kinh điển: tỉ lệ \\(9\\;A-B- : 3\\;A-bb : 3\\;aaB- : 1\\;aabb\\). Trong đó \\(AaBb\\) xuất hiện đúng 4 ô dọc đường chéo (\\(4/16=1/4\\)), \\(A-bb\\) có 3 ô (\\(3/16\\)), còn nhóm có ít nhất 1 trội là \\(9+3+3=15\\) ô (\\(15/16\\)).',
          en: 'Matches classic 16-box Punnett ratios (9:3:3:1): 4 diagonal boxes are \\(AaBb\\) (1/4), 3 are \\(A-bb\\) (3/16), and \\(9+3+3=15\\) boxes carry at least one dominant trait.'
        }
      },
      whenNotToUse: {
        vi: 'Không áp dụng phép nhân xác suất trực tiếp khi hai gen liên kết trên cùng một NST (hoặc liên kết giới tính kèm hai lôcut trên X!), hoặc khi có tương tác gen làm thay đổi cách đếm nhóm kiểu hình (như át chế \\(9:3:4\\) thì không dùng quy tắc tính độc lập từng tính trạng biểu hiện ra ngoài mà phải nhân theo tổ hợp kiểu gen gốc!).',
        en: 'Do not multiply independent locus ratios when genes are linked on the same chromosome, and note that epistasis alters PHENOTYPE grouping (though unlinked GENOTYPES still multiply cleanly first!).'
      },
      commonMistakes: {
        vi: 'Nhầm tỉ lệ \\(P(Aa)\\) của phép lai \\(Aa\\times Aa\\) thành \\(\\frac{1}{4}\\) (quên cộng hai trường hợp xung khắc \\(A_{\\text{bố}}a_{\\text{mẹ}} + a_{\\text{bố}}A_{\\text{mẹ}}\\)), hoặc quên tách bài toán liên kết.',
        en: 'Listing \\(P(Aa)=1/4\\) instead of \\(1/4+1/4=1/2\\) in \\(Aa\\times Aa\\).'
      },
      practice: [
        {
          id: 'biop-p1',
          kind: 'recognition',
          question: {
            vi: 'Thực hiện phép lai hai cặp gen phân li độc lập \\(AaBb\\times aabb\\). Tỉ lệ cá thể đời con mang kiểu gen \\(AaBb\\) là bao nhiêu (viết dạng phân số hoặc thập phân)?',
            en: 'Cross two independently assorting loci \\(AaBb\\times aabb\\). What fraction of offspring have genotype \\(AaBb\\)?'
          },
          answer: '1/4',
          accepted: ['1/4', '0.25', '0,25', '25%'],
          hint: {
            vi: 'Từ \\(Aa\\times aa\\) xác suất \\(Aa\\) là \\(1/2\\); từ \\(Bb\\times bb\\) xác suất \\(Bb\\) là \\(1/2\\).',
            en: '\\(P(Aa)=1/2\\) and \\(P(Bb)=1/2\\); multiply.'
          },
          explanation: {
            vi: '\\(P(AaBb)=P(Aa)\\cdot P(Bb)=\\frac{1}{2}\\cdot\\frac{1}{2}=\\frac{1}{4}=0.25\\).',
            en: '\\(P(AaBb)=(1/2)(1/2)=1/4=0.25\\).'
          }
        },
        {
          id: 'biop-p2',
          kind: 'application',
          question: {
            vi: 'Phép lai hai tính trạng phân li độc lập \\(AaBb\\times AaBb\\) (trội hoàn toàn). Tính xác suất để một cây con bất kỳ mang KIỂU HÌNH LẶN Ở CẢ HAI TÍNH TRẠNG (dạng phân số tối giản).',
            en: 'In an independent cross \\(AaBb\\times AaBb\\) (complete dominance), what fraction of offspring exhibit the DOUBLE RECESSIVE phenotype?'
          },
          answer: '1/16',
          accepted: ['1/16', '0.0625', '0,0625'],
          hint: {
            vi: 'Tính \\(P(aa)\\cdot P(bb)\\).',
            en: 'Compute \\(P(aa)\\cdot P(bb)\\).'
          },
          explanation: {
            vi: '\\(P(aabb)=\\frac{1}{4}\\cdot\\frac{1}{4}=\\frac{1}{16}\\).',
            en: '\\(P(aabb)=(1/4)(1/4)=1/16\\).'
          }
        }
      ],
      relatedEntryIds: ['bio-independent-vs-linkage', 'bio-punnett-decomposition', 'prob-multiplication-independence'],
      relatedSimulationIds: ['genetics'],
      sources: [{ type: 'curriculum', label: { vi: 'Sinh học 9 & 12 — Quy luật phân li độc lập & xác suất di truyền', en: 'Biology — Independent Assortment Probability' } }],
      tree: [{ vi: 'Di truyền', en: 'Genetics' }, { vi: 'Xác suất lai', en: 'Genetic Odds' }],
      addedOrder: 54,
      usefulScore: 99
    },

    {
      id: 'bio-independent-vs-linkage',
      slug: 'bio-independent-vs-linkage',
      subject: 'biology',
      topic: { vi: 'Di truyền liên kết & Hoán vị gen', en: 'Linkage & Recombination' },
      grade: ['10', '12'],
      difficulty: 'intermediate',
      entryType: 'recognition-pattern',
      prerequisites: ['bio-prob-rules'],
      estimatedMinutes: 8,
      title: {
        vi: 'Nhận diện phân li độc lập hay liên kết – hoán vị gen (không rập khuôn Mendel)',
        en: 'Detecting Independent Assortment vs Gene Linkage via Testcross Ratios'
      },
      summary: {
        vi: 'Khi phép lai phân tích \\(AaBb\\times aabb\\) cho 4 nhóm KHÔNG BẰNG NHAU (ví dụ 2 nhóm lớn bằng nhau, 2 nhóm nhỏ bằng nhau), hai gen đang nằm trên CÙNG MỘT CẶP NST (liên kết có hoán vị), hoàn toàn KHÔNG thể dùng quy luật Mendel \\(9:3:3:1\\)!',
        en: 'When testcross \\(AaBb\\times aabb\\) deviates from \\(1:1:1:1\\) into two large equal parental classes plus two smaller recombinant classes, the genes sit on the SAME chromosome—making \\(9:3:3:1\\) invalid!'
      },
      formulas: [
        '\\text{Độc lập: }AaBb\\times aabb\\to 1:1:1:1\\quad(\\text{tức }f=50\\%)',
        '\\text{Hoán vị gen: }f=\\frac{\\text{Số cá thể tái tổ hợp (2 lớp nhỏ)}}{\\text{Tổng số cá thể đời con}}\\times 100\\%\\quad(0\\%\\le f<50\\%)'
      ],
      problemSolved: {
        vi: 'Phân biệt chính xác khi nào hai gen phân li độc lập, liên kết hoàn toàn, hay liên kết không hoàn toàn có hoán vị gen, và tính tần số hoán vị gen \\(f\\).',
        en: 'Diagnose unlinked assortment, complete linkage, or partial recombination directly from testcross counts and compute recombination frequency \\(f\\).'
      },
      recognitionClues: {
        vi: 'Kết quả lai phân tích cho 2 kiểu hình chiếm đa số bằng nhau và 2 kiểu hình thiểu số bằng nhau (lệch hẳn khỏi tỉ lệ 1:1:1:1), hoặc phép lai \\(F_1\\times F_1\\) không ra \\(9:3:3:1\\) dù chỉ có 2 gen trội hoàn toàn.',
        en: 'Testcross offspring show symmetric unequal pairs (large parental, small recombinant) or F2 departs sharply from \\(9:3:3:1\\) under complete dominance.'
      },
      conditions: {
        vi: 'Điều kiện bắt buộc: (1) Tần số hoán vị gen thực nghiệm giữa hai lôcut trên cùng NST luôn thỏa \\(0\\%\\le f\\le 50\\%\\) (không bao giờ vượt 50% vì trao đổi chéo giữa tối đa 2/4 crômatit chỉ tạo tối đa 50% giao tử hoán vị!). (2) Nếu chỉ biết kết quả một phép lai mà không chắc gen nằm trên NST thường hay giới tính, phải kiểm tra tỷ lệ ở giới đực so với giới cái trước khi kết luận!',
        en: 'Recombination frequency \\(f\\) between two loci is strictly bounded by \\(0\\%\\le f\\le 50\\%\\) (crossing-over between 2 of 4 chromatids yields at most 50% recombinant gametes per meiosis!). Always verify sexes behave symmetrically before ruling out sex linkage.'
      },
      intuition: {
        vi: 'Hai gen nằm trên hai NST khác nhau xoay hoàn toàn ngẫu nhiên nên sinh 4 kiểu giao tử ngang cơ \\(25\\%\\) mỗi loại. Ngược lại, hai gen đính chung trên một NST giống hai hành khách ngồi chung xe buýt: hầu hết đi cùng nhau, chỉ một tỉ lệ nhỏ \\(f<50\\%\\) đổi xe khi có trao đổi chéo!',
        en: 'Genes on separate chromosomes shuffle freely (25% each). Genes anchored onto the same chromosome ride together unless a physical crossover swaps one passenger.'
      },
      derivation: {
        vi: 'Trong cặp NST tương đồng kép ở kì đầu I (4 crômatit), nếu tỉ lệ tế bào sinh dục có trao đổi chéo giữa A và B là \\(p\\) (\\(0\\le p\\le 1\\)), mỗi tế bào trao đổi chéo tạo 4 giao tử gồm 2 giao tử liên kết và 2 giao tử hoán vị (tức \\(50\\%\\) giao tử hoán vị trong tế bào đó). Suy ra \\(f=\\frac{p}{2}\\le 50\\%\\).',
        en: 'When fraction \\(p\\) (\\(\\le 1\\)) of meiocytes undergo a crossover between two loci, half of their 4 haploid products are recombinant, fixing \\(f=p/2\\le 50\\%\\).'
      },
      workedExample: {
        problem: {
          vi: 'Lai phân tích cá thể dị hợp 2 cặp gen \\(AaBb\\times aabb\\) thu được \\(1000\\) cá thể con gồm: \\(400\\) thân xám – cánh dài (\\(A-B-\\)), \\(400\\) thân đen – cánh cụt (\\(aabb\\)), \\(100\\) thân xám – cánh cụt (\\(A-bb\\)) và \\(100\\) thân đen – cánh dài (\\(aaB-\\)). Hai gen này phân li độc lập hay liên kết? Xác định kiểu gen \\(F_1\\) và tần số hoán vị \\(f\\).',
          en: 'Testcrossing heterozygote \\(AaBb\\times aabb\\) yields 1000 progeny: 400 gray-long (\\(A-B-\\)), 400 black-vestigial (\\(aabb\\)), 100 gray-vestigial (\\(A-bb\\)), and 100 black-long (\\(aaB-\\)). Are these genes unlinked or linked? Determine parental arrangement and recombination frequency \\(f\\).'
        },
        given: {
          vi: 'Tổng \\(1000\\) cá thể. Nhóm trội hoàn toàn & lặn hoàn toàn chiếm đa số (\\(400+400=800\\)), hai nhóm tái tổ hợp chiếm thiểu số (\\(100+100=200\\)).',
          en: 'Total 1000 offspring: 800 parental (400+400) vs 200 recombinant (100+100).'
        },
        solution: {
          vi: '1) Nếu phân li độc lập, tỉ lệ lý thuyết phải xấp xỉ \\(250:250:250:250\\). Tỉ lệ \\(4:4:1:1\\) chứng tỏ hai gen LIÊN KẾT trên cùng một cặp NST và có hoán vị gen.<br>2) Hai kiểu hình đa số (\\(A-B-\\) và \\(aabb\\)) mang giao tử liên kết \\(\\underline{AB}\\) và \\(\\underline{ab}\\), suy ra kiểu gen dị hợp đều (cis): \\(\\frac{AB}{ab}\\).<br>3) Tần số hoán vị gen: \\(f=\\frac{100+100}{1000}\\cdot 100\\%=20\\%\\).',
          en: '1) Expected independent ratio is \\(250:250:250:250\\); actual \\(4:4:1:1\\) proves linkage with crossing over.<br>2) Majority classes correspond to gametes \\(\\underline{AB}\\) and \\(\\underline{ab}\\), so the parent is cis-heterozygous \\(AB/ab\\).<br>3) Recombination frequency \\(f=\\frac{100+100}{1000}=20\\%\\).'
        },
        verification: {
          vi: 'Kiểm giao tử tạo thành từ \\(\\frac{AB}{ab}\\) với \\(f=20\\%\\): \\(\\underline{AB}=\\underline{ab}=\\frac{1-0.2}{2}=40\\%\\), \\(\\underline{Ab}=\\underline{aB}=\\frac{0.2}{2}=10\\%\\). Lai với \\(\\underline{ab}\\) cho \\(400:400:100:100\\), khớp tuyệt đối.',
          en: 'Reverse check: \\(AB/ab\\) with \\(f=20\\%\\) makes 40% each parental and 10% each recombinant gamete, matching 400:400:100:100.'
        }
      },
      whenNotToUse: {
        vi: 'Không áp dụng công thức nhân \\(Aa\\cdot Bb\\) cho các gen liên kết, không tính tần số hoán vị \\(f\\) vượt quá \\(50\\%\\) (nếu lấy tổng hai lớp lớn chia 1000 thành 80% là nhầm giữa giao tử liên kết và hoán vị!), và lưu ý có loài chỉ hoán vị ở một giới (như ruồi giấm đực không có hoán vị gen!).',
        en: 'Never take the LARGE parental classes as the numerator for \\(f\\) (\\(f\\) must be \\(\\le 50\\%\\)!), and remember organism quirks (e.g., male *Drosophila* show zero crossing over).'
      },
      commonMistakes: {
        vi: 'Nhân tách rời hai cặp tính trạng Mendel dù đề bài ghi hai cặp gen nằm trên cùng 1 NST, hoặc tính nhầm phần trăm từng giao tử hoán vị thành \\(f\\) (quên một giao tử chỉ là \\(f/2\\)!).',
        en: 'Confusing single-gamete frequency \\(f/2\\) with total recombination frequency \\(f\\) (which sums BOTH reciprocal recombinant classes!).'
      },
      practice: [
        {
          id: 'link-p1',
          kind: 'recognition',
          question: {
            vi: 'Nếu hai cặp gen \\(A,a\\) và \\(B,b\\) phân li ĐỘC LẬP hoàn toàn, khi lai phân tích \\(AaBb\\times aabb\\) thu được \\(400\\) cây con thì theo lý thuyết kỳ vọng bao nhiêu cây có kiểu gen \\(aabb\\)?',
            en: 'If loci \\(A\\) and \\(B\\) assort INDEPENDENTLY, out of \\(400\\) offspring from testcross \\(AaBb\\times aabb\\), how many are expected to be \\(aabb\\)?'
          },
          answer: '100',
          accepted: ['100'],
          hint: {
            vi: 'Tỉ lệ phân li độc lập cho phép lai phân tích là \\(1:1:1:1\\) (tức \\(1/4\\) mỗi loại).',
            en: 'Independent testcross yields a \\(1:1:1:1\\) ratio (\\(1/4\\) each).'
          },
          explanation: {
            vi: '\\(400\\cdot\\frac{1}{4}=100\\) cá thể.',
            en: '\\(400/4=100\\) individuals.'
          }
        },
        {
          id: 'link-p2',
          kind: 'application',
          question: {
            vi: 'Lai phân tích \\(AaBb\\times aabb\\) thu được 1000 cá thể gồm: 350 trội-trội, 350 lặn-lặn, 150 trội-lặn và 150 lặn-trội. Tính tần số hoán vị gen \\(f\\) (nhập số theo đơn vị %, ví dụ 30).',
            en: 'A testcross \\(AaBb\\times aabb\\) gives 1000 offspring: 350 \\(A-B-\\), 350 \\(aabb\\), 150 \\(A-bb\\), 150 \\(aaB-\\). Find the recombination frequency \\(f\\) (as %, e.g. 30).'
          },
          answer: '30',
          accepted: ['30', '30%'],
          hint: {
            vi: 'Lấy tổng hai lớp tái tổ hợp nhỏ (\\(150+150\\)) chia cho tổng 1000 rồi nhân 100%.',
            en: 'Divide the sum of the two recombinant minority classes (\\(150+150\\)) by 1000.'
          },
          explanation: {
            vi: '\\(f=\\frac{150+150}{1000}\\cdot 100\\%=\\frac{300}{1000}\\cdot 100\\%=30\\%\\).',
            en: '\\(f=(150+150)/1000=30\\%\\).'
          }
        }
      ],
      relatedEntryIds: ['bio-prob-rules', 'bio-mitosis-vs-meiosis-contrast'],
      relatedSimulationIds: ['genetics', 'meiosis'],
      sources: [{ type: 'curriculum', label: { vi: 'Sinh học 12 — Di truyền liên kết hoàn toàn & hoán vị gen', en: 'Biology — Genetic Linkage & Recombination' } }],
      tree: [{ vi: 'Di truyền', en: 'Genetics' }, { vi: 'Liên kết & Hoán vị', en: 'Linkage' }],
      addedOrder: 55,
      usefulScore: 98
    },

    {
      id: 'bio-punnett-decomposition',
      slug: 'bio-punnett-decomposition',
      subject: 'biology',
      topic: { vi: 'Di truyền Mendel & Tổ hợp gen', en: 'Punnett & Combinatorial Genetics' },
      grade: ['9', '12'],
      difficulty: 'foundation',
      entryType: 'shortcut',
      prerequisites: ['bio-prob-rules'],
      estimatedMinutes: 7,
      title: {
        vi: 'Tách nhánh từng cặp gen thay cho vẽ khung Punnett 64 ô khổng lồ',
        en: 'Factoring Multi-Locus Crosses Trait-by-Trait Instead of Huge Punnett Grids'
      },
      summary: {
        vi: 'Kẻ bảng Punnett cho phép lai 3–4 cặp gen đòi hỏi tới 64 hay 256 ô rất dễ sai sót. Với các gen phân li độc lập, tách rời thành các phép lai 1 cặp gen nhỏ \\(2\\times 2\\) rồi nhân số kiểu gen/kiểu hình và xác suất thành phần lại với nhau!',
        en: 'Replace error-prone 64-box 3-gene Punnett squares with three rapid \\(2\\times 2\\) single-gene crosses—multiplying genotype counts, phenotype counts, and specific target odds in seconds.'
      },
      formulas: [
        '\\text{Số kiểu giao tử khác nhau} = 2^n\\quad(n\\text{ là SỐ CẶP DỊ HỢP như }Aa,\\text{ KHÔNG đếm }AA, bb)',
        '\\text{Số kiểu gen đời con} = \\prod_{i} G_i,\\qquad \\text{Số kiểu hình} = \\prod_{i} P_i'
      ],
      problemSolved: {
        vi: 'Đếm số loại giao tử, tổng số kiểu gen, tổng số kiểu hình và tỷ lệ một kiểu gen đích cụ thể trong phép lai 3–5 cặp gen phân li độc lập.',
        en: 'Count distinct gametes, total offspring genotypes/phenotypes, and target multi-locus odds in 3–5 trait crosses without giant grids.'
      },
      recognitionClues: {
        vi: 'Kiểu gen bố mẹ có từ 3 cặp gen trở lên (ví dụ \\(AaBbCc\\times aaBbCc\\)) với các cặp gen phân li độc lập, hỏi số loại kiểu gen, kiểu hình hoặc tỉ lệ 1 tổ hợp.',
        en: 'Three or more independently assorting loci (e.g., \\(AaBbCc\\times aaBbCc\\)) asking for gamete diversity, genotype/phenotype counts, or target fractions.'
      },
      conditions: {
        vi: 'CHỈ nhân số loại giao tử \\(2^n\\) hay nhân từng cặp kiểu gen khi các lôcut phân li độc lập trên các NST khác nhau! Đặc biệt chú ý khi tính SỐ LƯỢNG KHÁC NHAU (ví dụ tổng số kiểu gen): phải kiểm tra mỗi cặp đơn xem lai \\(Aa\\times Aa\\) cho **3** kiểu gen nhưng chỉ **2** kiểu hình (nếu trội hoàn toàn) hay **3** kiểu hình (nếu trội không hoàn toàn)!',
        en: 'Applies strictly to UNLINKED loci. Count distinct outcomes per locus accurately: \\(Aa\\times Aa\\) yields 3 genotypes and 2 phenotypes under complete dominance (3 under incomplete dominance!), whereas \\(Aa\\times aa\\) yields 2 genotypes and 2 phenotypes.'
      },
      intuition: {
        vi: 'Menu quán ăn có 2 món khai vị, 3 món chính và 3 món tráng miệng tạo tổng \\(2\\times 3\\times 3=18\\) thực đơn — không ai vẽ bảng 64 ô chỉ để đếm thực đơn cả!',
        en: 'Just as 2 appetizers \\(\\times\\) 3 mains \\(\\times\\) 3 desserts yield 18 menus by multiplying choices, independent genetic loci multiply cleanly locus-by-locus.'
      },
      derivation: {
        vi: 'Trong \\(n\\) cặp dị hợp độc lập và \\(m\\) cặp đồng hợp, mỗi cặp đồng hợp chỉ có \\(1\\) khả năng alen, mỗi cặp dị hợp cho \\(2\\) khả năng nên tổng số giao tử khác nhau bằng \\(2^n\\cdot 1^m=2^n\\). Tương tự tập kiểu gen đời con là tích Đề-các của từng tập kiểu gen từng cặp.',
        en: 'Homozygous loci contribute 1 allele state while heterozygous loci fork into 2 equally likely states, producing \\(2^n\\) distinct gametes and a Cartesian product of locus genotypes.'
      },
      workedExample: {
        problem: {
          vi: 'Xét phép lai 3 cặp gen phân li độc lập (trội hoàn toàn): \\(AaBbCc\\times aaBbCc\\). Tính nhanh mà không kẻ bảng 64 ô: (a) số kiểu gen tối đa ở đời con; (b) số kiểu hình; (c) tỉ lệ cá thể có kiểu gen \\(AabbCc\\).',
          en: 'Consider an unlinked trihybrid cross with complete dominance: \\(AaBbCc\\times aaBbCc\\). Without drawing a 64-box grid, find: (a) number of distinct offspring genotypes; (b) distinct phenotypes; (c) fraction of offspring with genotype \\(AabbCc\\).'
        },
        given: {
          vi: 'Tách thành 3 phép lai nhỏ: (1) \\(Aa\\times aa\\); (2) \\(Bb\\times Bb\\); (3) \\(Cc\\times Cc\\).',
          en: 'Factor into 3 single-locus crosses: (1) \\(Aa\\times aa\\), (2) \\(Bb\\times Bb\\), (3) \\(Cc\\times Cc\\).'
        },
        solution: {
          vi: '• Cặp 1 (\\(Aa\\times aa\\)): \\(\\frac{1}{2}Aa:\\frac{1}{2}aa\\implies 2\\) kiểu gen, \\(2\\) kiểu hình.<br>• Cặp 2 (\\(Bb\\times Bb\\)): \\(\\frac{1}{4}BB:\\frac{1}{2}Bb:\\frac{1}{4}bb\\implies 3\\) kiểu gen, \\(2\\) kiểu hình.<br>• Cặp 3 (\\(Cc\\times Cc\\)): \\(\\frac{1}{4}CC:\\frac{1}{2}Cc:\\frac{1}{4}cc\\implies 3\\) kiểu gen, \\(2\\) kiểu hình.<br>(a) Số kiểu gen đời con: \\(2\\cdot 3\\cdot 3=18\\).<br>(b) Số kiểu hình đời con: \\(2\\cdot 2\\cdot 2=8\\).<br>(c) Tỉ lệ \\(AabbCc = P(Aa)\\cdot P(bb)\\cdot P(Cc)=\\frac{1}{2}\\cdot\\frac{1}{4}\\cdot\\frac{1}{2}=\\frac{1}{16}\\).',
          en: '• \\(Aa\\times aa\\): 2 genotypes, 2 phenotypes (\\(P(Aa)=1/2\\)).<br>• \\(Bb\\times Bb\\): 3 genotypes, 2 phenotypes (\\(P(bb)=1/4\\)).<br>• \\(Cc\\times Cc\\): 3 genotypes, 2 phenotypes (\\(P(Cc)=1/2\\)).<br>(a) Genotypes \\(=2\\cdot 3\\cdot 3=18\\). (b) Phenotypes \\(=2\\cdot 2\\cdot 2=8\\). (c) \\(P(AabbCc)=\\frac{1}{2}\\cdot\\frac{1}{4}\\cdot\\frac{1}{2}=\\frac{1}{16}\\).'
        },
        verification: {
          vi: 'Số tổ hợp giao tử là \\(2^3\\times 2^2=8\\times 4=32\\) tổ hợp; trong đó kiểu gen \\(AabbCc\\) xuất hiện với tần số \\(\\frac{2}{32}=\\frac{1}{16}\\), khớp tuyệt đối.',
          en: 'Gamete combinations total \\(8\\times 4=32\\); \\(AabbCc\\) arises in 2 of the 32 boxes (\\(2/32=1/16\\)).'
        }
      },
      whenNotToUse: {
        vi: 'Không áp dụng công thức đếm \\(2^n\\) cho cơ thể tự thụ hay đếm tổng số giao tử nếu các cặp gen liên kết trên cùng NST, và không quên trừ cặp ĐỒNG HỢP (như \\(BB, dd\\)) khi tính số mũ \\(n\\) trong \\(2^n\\)!',
        en: 'Never include HOMOZYGOUS pairs (like \\(BB\\)) in exponent \\(n\\) of \\(2^n\\), and never multiply separate locus counts for linked loci.'
      },
      commonMistakes: {
        vi: 'Đếm nhầm số cặp gen tổng cộng thay vì số cặp DỊ HỢP vào công thức \\(2^n\\) (ví dụ viết \\(AaBB\\) cho \\(2^2=4\\) giao tử thay vì đúng là \\(2^1=2\\) giao tử \\(AB, aB\\)!), hoặc cộng số kiểu gen thay vì nhân.',
        en: 'Counting total loci instead of HETEROZYGOUS loci in \\(2^n\\) (e.g., thinking \\(AaBB\\) makes 4 gametes when it only makes 2: \\(AB\\) and \\(aB\\)!), or adding instead of multiplying.'
      },
      practice: [
        {
          id: 'pun-p1',
          kind: 'recognition',
          question: {
            vi: 'Một cơ thể có kiểu gen \\(AaBBCcDd\\) (các gen phân li độc lập). Quá trình giảm phân bình thường tạo ra tối đa bao nhiêu loại giao tử khác nhau?',
            en: 'An organism has genotype \\(AaBBCcDd\\) (independently assorting loci). How many genetically distinct gamete types can it form?'
          },
          answer: '8',
          accepted: ['8'],
          hint: {
            vi: 'Chỉ đếm các cặp DỊ HỢP (\\(Aa, Cc, Dd\\) = 3 cặp; \\(BB\\) chỉ cho duy nhất alen \\(B\\)).',
            en: 'Count ONLY heterozygous loci (\\(Aa, Cc, Dd\\) = 3; \\(BB\\) gives only \\(B\\)), then compute \\(2^3\\).'
          },
          explanation: {
            vi: 'Có \\(n=3\\) cặp dị hợp (\\(Aa, Cc, Dd\\)) nên số loại giao tử là \\(2^3=8\\) loại.',
            en: '3 heterozygous loci give \\(2^3=8\\) distinct gametes.'
          }
        },
        {
          id: 'pun-p2',
          kind: 'application',
          question: {
            vi: 'Trong phép lai các cặp gen phân li độc lập \\(AaBbCc\\times AaBbcc\\), đời con có tối đa bao nhiêu loại KIỂU GEN khác nhau?',
            en: 'In an independent cross \\(AaBbCc\\times AaBbcc\\), how many distinct OFFSPIRNG GENOTYPES are possible?'
          },
          answer: '18',
          accepted: ['18'],
          hint: {
            vi: 'Nhân số kiểu gen từng cặp: \\((Aa\\times Aa)\\cdot(Bb\\times Bb)\\cdot(Cc\\times cc)\\).',
            en: 'Multiply genotype counts per pair: \\((Aa\\times Aa)\\cdot(Bb\\times Bb)\\cdot(Cc\\times cc)\\).'
          },
          explanation: {
            vi: 'Cặp 1 cho \\(3\\) kiểu gen (\\(AA, Aa, aa\\)); cặp 2 cho \\(3\\) kiểu gen (\\(BB, Bb, bb\\)); cặp 3 cho \\(2\\) kiểu gen (\\(Cc, cc\\)). Tổng số kiểu gen \\(=3\\cdot 3\\cdot 2=18\\).',
            en: '\\(3\\times 3\\times 2=18\\) distinct genotypes.'
          }
        }
      ],
      relatedEntryIds: ['bio-prob-rules', 'bio-independent-vs-linkage'],
      relatedSimulationIds: ['genetics'],
      sources: [{ type: 'curriculum', label: { vi: 'Sinh học 9 & 12 — Tổ hợp giao tử & phép lai nhiều tính trạng', en: 'Biology — Trait-by-Trait Cross Factorization' } }],
      tree: [{ vi: 'Phép lai', en: 'Crosses' }, { vi: 'Tách từng cặp', en: 'Factor Traits' }],
      addedOrder: 56,
      usefulScore: 98
    },

    {
      id: 'bio-pedigree-elimination',
      slug: 'bio-pedigree-elimination',
      subject: 'biology',
      topic: { vi: 'Di truyền học người & Phả hệ', en: 'Human Pedigree Analysis' },
      grade: ['9', '12'],
      difficulty: 'intermediate',
      entryType: 'recognition-pattern',
      prerequisites: ['bio-prob-rules'],
      estimatedMinutes: 9,
      title: {
        vi: 'Giải phả hệ bằng dấu hiệu loại trừ "Bố mẹ giống nhau sinh con khác biệt"',
        en: 'Systematic Pedigree Analysis via Opposite-Offspring Elimination'
      },
      summary: {
        vi: 'Tìm ngay quy luật di truyền chỉ bằng hai phép thử loại trừ sắc bén: (1) Bố mẹ đều bình thường sinh con bị bệnh \\(\\implies\\) gen LẶN; (2) Sau đó kiểm tra cặp Bố–Con gái hoặc Mẹ–Con trai để tách NST thường hay NST X!',
        en: 'Pinpoint inheritance modes cleanly in two logical tests: (1) Unaffected parents with an affected child prove RECESSIVE (affected parents with unaffected child prove DOMINANT); (2) Check father–daughter pairs to rule out X-linkage!'
      },
      formulas: [
        '\\text{Bố mẹ bình thường}\\to\\text{con BỆNH}\\implies \\text{Bệnh do gen LẶN }a\\quad(\\text{và ngược lại: Bệnh + Bệnh}\\to\\text{Bình thường}\\implies \\text{TRỘI }A)',
        '\\text{Bệnh LẶN trên X: Con gái bệnh }(X^aX^a)\\implies\\text{Bố BẮT BUỘC bệnh }(X^aY)\\;(\\text{trái lại}\\implies\\text{NST thường!})'
      ],
      problemSolved: {
        vi: 'Xác định gen trội/lặn, NST thường hay NST giới tính X từ sơ đồ phả hệ, suy ra kiểu gen các thành viên chắc chắn hay có thể (cùng xác suất có điều kiện \\(2/3\\)!).',
        en: 'Classify autosomal vs X-linked and dominant vs recessive traits in human pedigrees and compute conditional carrier risks (like \\(2/3\\)).'
      },
      recognitionClues: {
        vi: 'Sơ đồ phả hệ có hai bố mẹ cùng một kiểu hình (cùng khỏe hoặc cùng mắc bệnh) nhưng sinh ra ít nhất một người con có kiểu hình trái ngược.',
        en: 'Pedigree displays two phenotypically identical parents producing at least one offspring of the opposite phenotype.'
      },
      conditions: {
        vi: 'Giả định bệnh do MỘT gen (hai alen) quy định, độ thấm 100%, không phát sinh đột biến mới và những người kết hôn từ ngoài gia tộc bình thường không mang gen bệnh (TRỪ KHI đề cho biết xác suất quần thể hay "đều có thể mang alen lặn"). Lưu ý đặc biệt: nếu anh/chị em bị bệnh lặn (\\(aa\\)) trong gia đình có bố mẹ \\(Aa\\times Aa\\), thì người anh/chị em BÌNH THƯỜNG ĐÃ LOẠI TRỪ \\(aa\\) nên xác suất mang gen bệnh \\(Aa\\) là **\\(2/3\\)** chứ KHÔNG phải \\(1/2\\)!',
        en: 'Assumes single-locus Mendelian trait with complete penetrance and zero new mutations. Crucial conditional-probability rule: if a healthy sibling of an \\(aa\\) patient comes from \\(Aa\\times Aa\\) parents, \\(aa\\) is already eliminated, leaving a **\\(2/3\\)** carrier probability (NOT \\(1/2\\)!)!'
      },
      intuition: {
        vi: 'Hai người bình thường mang một alen bệnh ẩn giống hai túi kín đều giấu lá bài đen; khi ghép ngẫu nhiên hai lá bài đen gặp nhau mới lộ ra đứa con bị bệnh — trái lại nếu bệnh là gen trội thì bố mẹ bình thường hoàn toàn sạch bóng alen bệnh, không thể nào đẻ ra con bệnh được.',
        en: 'Two unaffected parents can only harbor a hidden disease allele if that allele is RECESSIVE; dominant diseases cannot hide in two unaffected parents.'
      },
      derivation: {
        vi: '1) Nếu bệnh do gen trội \\(A\\): người bình thường đều là \\(aa\\), lai \\(aa\\times aa\\) chỉ cho \\(100\\%\\;aa\\) (không thể sinh con bệnh). Do đó "Bình thường \\(\\times\\) Bình thường \\(\\to\\) Bệnh" chắc chắn loại trừ hoàn toàn giả thuyết gen trội.<br>2) Đối với gen lặn liên kết X: con gái bị bệnh là \\(X^aX^a\\) phải nhận 1 \\(X^a\\) từ bố (chỉ có 1 NST X duy nhất là \\(X^aY\\)), nên bố bắt buộc bị bệnh. Nếu bố bình thường (\\(X^AY\\)), giả thuyết liên kết X bị bác bỏ ngay.',
        en: '1) Dominant hypothesis forbids unaffected parents (\\(aa\\times aa\\)) from having an \\(A-\\) child.<br>2) X-linked recessive female (\\(X^aX^a\\)) requires an \\(X^aY\\) affected father; an unaffected father immediately proves autosomal recessive inheritance.'
      },
      workedExample: {
        problem: {
          vi: 'Trong một gia đình, cả bố và mẹ (\\(\\text{I}_1, \\text{I}_2\\)) đều bình thường nhưng sinh được con gái (\\(\\text{II}_1\\)) mắc bệnh bạch tạng và con trai (\\(\\text{II}_2\\)) bình thường. (a) Bệnh do gen trội hay lặn, nằm trên NST thường hay X? (b) Tính xác suất người con trai \\(\\text{II}_2\\) mang alen gây bệnh.',
          en: 'In a family, both parents (\\(\\text{I}_1, \\text{I}_2\\)) are unaffected, yet their daughter (\\(\\text{II}_1\\)) has the condition while their son (\\(\\text{II}_2\\)) is unaffected. (a) Classify the trait. (b) Find the probability son \\(\\text{II}_2\\) is a carrier.'
        },
        given: {
          vi: 'Bố mẹ đều bình thường; con gái mắc bệnh.',
          en: 'Both parents unaffected; affected daughter; unaffected son.'
        },
        solution: {
          vi: '(a) Bố mẹ bình thường sinh con mắc bệnh \\(\\implies\\) bệnh do **gen lặn** \\(a\\). Nếu gen nằm trên NST \\(X\\), con gái bệnh (\\(X^aX^a\\)) bắt buộc nhận \\(X^a\\) từ bố, suy ra bố phải bị bệnh — trái giả thiết bố bình thường! Vậy bệnh do **gen lặn trên NST thường**.<br>(b) Bố mẹ đều có kiểu gen dị hợp \\(Aa\\times Aa\\to \\frac{1}{4}AA:\\frac{2}{4}Aa:\\frac{1}{4}aa\\). Vì con trai \\(\\text{II}_2\\) ĐÃ BIẾT BÌNH THƯỜNG (tức không thể là \\(aa\\)), xác suất có điều kiện để \\(\\text{II}_2\\) dị hợp \\(Aa\\) là: \\(\\frac{2/4}{1/4+2/4}=\\frac{2}{3}\\).',
          en: '(a) Unaffected parents -> affected child proves RECESSIVE. An unaffected father with an affected daughter rules out X-linkage, proving **autosomal recessive**.<br>(b) Parents are \\(Aa\\times Aa\\). Knowing son \\(\\text{II}_2\\) is healthy eliminates \\(aa\\), so \\(P(Aa\\mid\\text{healthy})=\\frac{2/4}{3/4}=\\frac{2}{3}\\).'
        },
        verification: {
          vi: 'Kiểm không gian mẫu thu gọn cho người con khỏe mạnh từ \\(Aa\\times Aa\\): gồm 3 khả năng đồng xác suất \\(\\{AA,\\;Aa,\\;aA\\}\\), trong đó đúng 2/3 khả năng mang kiểu gen dị hợp \\(Aa\\).',
          en: 'Reduced sample space for healthy offspring: \\(\\{AA, Aa, aA\\}\\) -> exactly 2 of 3 are carriers.'
        }
      },
      whenNotToUse: {
        vi: 'Không kết luận "Bệnh chưa xuất hiện ở đời bố mẹ là gen lặn" khi bố mẹ là Bệnh \\(\\times\\) Bình thường (trường hợp \\(Aa\\times aa\\) hợp cả trội lẫn lặn!), và không quên chia cho \\(3/4\\) (để ra \\(2/3\\)) khi người con đã có kiểu hình khỏe mạnh xác định trong phả hệ.',
        en: 'Do not infer recessive/dominant from an affected \\(\\times\\) unaffected pairing alone (compatible with both!), and never report \\(1/2\\) instead of \\(2/3\\) for a healthy sibling of an autosomal-recessive patient from \\(Aa\\times Aa\\).'
      },
      commonMistakes: {
        vi: 'Lấy nhầm xác suất \\(1/2\\) cho người anh/chị/em lành mạnh mang kiểu gen \\(Aa\\) (quên bỏ đi phần \\(1/4\\;aa\\) không xảy ra), hoặc nhầm chiều quy tắc bố – con gái của bệnh trội trên X (bệnh trội X thì bố bệnh sinh 100% con gái bệnh!).',
        en: 'Using \\(1/2\\) instead of \\(2/3\\) for an already-known healthy sibling, or mixing up X-linked dominant vs X-linked recessive father-daughter checks.'
      },
      practice: [
        {
          id: 'ped-p1',
          kind: 'recognition',
          question: {
            vi: 'Cả bố và mẹ đều khỏe mạnh mang kiểu gen dị hợp \\(Aa\\times Aa\\) đối với một bệnh lặn trên NST thường. Biết người con của họ có kiểu hình BÌNH THƯỜNG, tính xác suất để người con đó mang kiểu gen dị hợp \\(Aa\\) (dạng phân số).',
            en: 'Both healthy parents carry autosomal recessive genotype \\(Aa\\). Given that their child is phenotypically HEALTHY, what is the probability the child is a heterozygous carrier \\(Aa\\) (fraction)?'
          },
          answer: '2/3',
          accepted: ['2/3', '0.667', '0.67'],
          hint: {
            vi: 'Vì con đã bình thường (loại trừ \\(aa\\)), chỉ xét trong nhóm \\(AA\\) và \\(Aa\\) (tỉ lệ \\(1:2\\)).',
            en: 'Conditioned on healthy (no \\(aa\\)), the possibilities are \\(1\\,AA : 2\\,Aa\\).'
          },
          explanation: {
            vi: 'Không gian con bình thường gồm \\(\\frac{1}{4}AA\\) và \\(\\frac{2}{4}Aa\\), nên xác suất mang gen bệnh \\(Aa\\) là \\(\\frac{2/4}{3/4}=\\frac{2}{3}\\).',
            en: 'Out of \\(1/4\\;AA + 2/4\\;Aa\\), probability is \\((2/4)/(3/4)=2/3\\).'
          }
        },
        {
          id: 'ped-p2',
          kind: 'application',
          question: {
            vi: 'Bệnh máu khó đông do alen lặn \\(a\\) nằm trên NST giới tính \\(X\\). Mẹ bình thường mang gen bệnh (\\(X^AX^a\\)) kết hôn với bố bình thường (\\(X^AY\\)). Trong số các CON TRAI sinh ra, xác suất bị bệnh là bao nhiêu (phân số hoặc thập phân)?',
            en: 'Hemophilia is X-linked recessive (\\(a\\)). A carrier mother (\\(X^AX^a\\)) and unaffected father (\\(X^AY\\)) have a SON. What is the probability that this son has hemophilia?'
          },
          answer: '1/2',
          accepted: ['1/2', '0.5', '0,5', '50%'],
          hint: {
            vi: 'Đề hỏi xác suất TRONG SỐ CÁC CON TRAI (đã biết con trai nhận Y từ bố, nên chỉ xét 2 alen từ mẹ: \\(X^A\\) hoặc \\(X^a\\))!',
            en: 'Already conditioned on being a SON (Y came from father), the trait depends solely on which X chromosome he gets from mother!'
          },
          explanation: {
            vi: 'Con trai luôn nhận \\(Y\\) từ bố; xác suất nhận \\(X^a\\) từ mẹ \\(X^AX^a\\) để thành \\(X^aY\\) là \\(\\frac{1}{2}=0.5\\) (phân biệt với xác suất trong TỔNG SỐ CON là \\(\\frac{1}{4}\\)).',
            en: 'A son receives Y from father and has a \\(1/2\\) chance of inheriting \\(X^a\\) (vs \\(1/4\\) across all children).'
          }
        }
      ],
      relatedEntryIds: ['bio-prob-rules', 'bio-independent-vs-linkage'],
      relatedSimulationIds: ['genetics'],
      sources: [{ type: 'curriculum', label: { vi: 'Sinh học 9 & 12 — Di truyền học người & phân tích phả hệ', en: 'Biology — Pedigree & Conditional Genetic Risk' } }],
      tree: [{ vi: 'Phả hệ', en: 'Pedigree' }, { vi: 'Loại trừ & 2/3', en: 'Elimination & 2/3' }],
      addedOrder: 57,
      usefulScore: 99
    },

    {
      id: 'bio-mitosis-meiosis-counts',
      slug: 'bio-mitosis-meiosis-counts',
      subject: 'biology',
      topic: { vi: 'Phân bào: Nguyên phân & Giảm phân', en: 'Cell Division Counting' },
      grade: ['10'],
      difficulty: 'foundation',
      entryType: 'calculation-method',
      prerequisites: [],
      estimatedMinutes: 8,
      title: {
        vi: 'Đếm số NST và số crômatit qua từng kỳ Nguyên phân – Giảm phân (đếm theo tâm động)',
        en: 'Chromosome vs Chromatid Counting Across Mitosis & Meiosis'
      },
      summary: {
        vi: 'Quy tắc vàng không bao giờ nhầm: **Số NST luôn bằng số TÂM ĐỘNG**! Khi nhân đôi ở pha S, ADN gấp đôi thành NST kép chữ X (gồm 2 crômatit chung 1 tâm động) nên số crômatit tăng lên \\(4n\\) trong khi số NST VẪN LÀ \\(2n\\) — chỉ đến kỳ sau nguyên phân hay kỳ sau II tâm động tách đôi mới đổi số NST và làm số crômatit về \\(0\\)!',
        en: 'Ironclad rule: **chromosome count ALWAYS equals centromere count**! S-phase DNA replication creates sister chromatids (\\(4n\\) chromatids) on the SAME centromeres (chromosome count stays \\(2n\\)); only centromere splitting at Anaphase/Anaphase II doubles chromosome count and drops chromatids to \\(0\\).'
      },
      formulas: [
        '\\text{Kì giữa NP và GPI: }2n\\text{ NST kép},\\;4n\\text{ crômatit};\\quad\\text{Kì sau NP: }4n\\text{ NST đơn},\\;0\\text{ crômatit}',
        '\\text{Kì giữa GPII: }n\\text{ NST kép},\\;2n\\text{ crômatit};\\quad\\text{Kết thúc GP: }n\\text{ NST đơn},\\;0\\text{ crômatit}',
        'a\\text{ tế bào qua }k\\text{ lần NP}\\to a\\cdot 2^k\\text{ tế bào con};\\quad 1\\text{ TB sinh tinh}\\to 4\\text{ tinh trùng},\\;1\\text{ TB sinh trứng}\\to 1\\text{ trứng}'
      ],
      problemSolved: {
        vi: 'Xác định nhanh số NST, trạng thái đơn/kép, số crômatit và số tâm động ở bất kỳ kỳ phân bào nào, và tính tổng số giao tử sinh ra sau chuỗi nguyên phân + giảm phân.',
        en: 'Identify chromosome count, chromatid count, and centromeres at every division phase and compute total gametes formed from serial mitosis + meiosis.'
      },
      recognitionClues: {
        vi: 'Đề cho loài có bộ lưỡng bội \\(2n\\) và hỏi số NST, số crômatit hoặc số tâm động tại kỳ đầu/giữa/sau của Nguyên phân, Giảm phân I hoặc Giảm phân II.',
        en: 'Diploid number \\(2n\\) given with questions asking for chromosomes, chromatids, or centromeres at Metaphase, Anaphase I, or Anaphase II.'
      },
      conditions: {
        vi: 'Cần chú ý hai cái bẫy sinh học kinh điển: (1) Ở KÌ SAU NGUYÊN PHÂN và KÌ SAU II GIẢM PHÂN (khi các crômatit chị em vừa tách nhau ở tâm động), mỗi crômatit cũ nay trở thành một NST đơn ĐỘC LẬP nên **số crômatit bằng 0**! (2) Sau giảm phân ở ĐỰC \\(1\\) tế bào sinh tinh tạo **4** tinh trùng thụ tinh được, còn ở CÁI \\(1\\) tế bào sinh trứng chỉ tạo **1** tế bào trứng và **3** thể cực tiêu biến!',
        en: 'WATCH TWO CLASSIC TRAPS: (1) At Anaphase of Mitosis and Anaphase II of Meiosis, sister chromatids separate at the centromere into individual single chromosomes, so **chromatid count becomes 0**! (2) Male meiosis produces **4** sperm per spermatocyte, whereas female oogenesis yields only **1** functional ovum (plus 3 polar bodies)!'
      },
      intuition: {
        vi: 'Đếm tâm động như đếm kẹp giấy giữ tài liệu: bản sao chép (2 tờ giấy kẹp chung 1 kẹp) vẫn chỉ tính là 1 bộ NST (1 tâm động) nhưng có 2 trang rời (2 crômatit). Khi tháo kẹp ở kỳ sau, 2 tờ tách thành 2 bộ đơn độc lập và khái niệm "crômatit chị em chung kẹp" không còn nữa.',
        en: 'Count centromeres like paperclips: duplicating a page into two sister chromatids joined at 1 clip keeps the clip count unchanged (chromosome = 1, chromatids = 2); removing the clip yields 2 independent single chromosomes and 0 chromatids.'
      },
      derivation: {
        vi: 'Pha S: \\(2n\\) NST đơn \\(\\to 2n\\) NST kép (\\(4n\\) crômatit).<br>• Nguyên phân: kỳ đầu/giữa giữ \\(2n\\) kép (\\(4n\\) crômatit); kỳ sau tách tâm động thành \\(4n\\) đơn (\\(0\\) crômatit), chia đôi thành 2 tế bào \\(2n\\) đơn.<br>• Giảm phân: GP I phân li cặp tương đồng giữ nguyên tâm động kép \\(\\to 2\\) tế bào có \\(n\\) kép (\\(2n\\) crômatit mỗi tế bào); GP II tách tâm động \\(\\to n\\) đơn (\\(0\\) crômatit).',
        en: 'S-phase doubles chromatids to \\(4n\\) on \\(2n\\) centromeres. Mitosis keeps \\(2n\\) centromeres at Metaphase then splits them to \\(4n\\) singles (0 chromatids) at Anaphase. Meiosis I halves centromeres to \\(n\\) doubled chromosomes (\\(2n\\) chromatids per cell) before Meiosis II splits centromeres to \\(n\\) singles.'
      },
      workedExample: {
        problem: {
          vi: 'Ở ruồi giấm \\(2n=8\\), xác định số NST và số crômatit có trong MỖI tế bào tại ba thời điểm: (a) Kì giữa Nguyên phân; (b) Kì sau Nguyên phân; (c) Kì giữa Giảm phân II.',
          en: 'For fruit fly (*Drosophila*, \\(2n=8\\)), find the chromosome count and chromatid count per cell at: (a) Mitotic Metaphase; (b) Mitotic Anaphase; (c) Meiosis II Metaphase.'
        },
        given: {
          vi: '\\(2n=8\\implies n=4\\).',
          en: '\\(2n=8\\implies n=4\\).'
        },
        solution: {
          vi: '(a) **Kì giữa Nguyên phân**: có \\(2n=8\\) NST kép \\(\\implies 8\\) NST, \\(2\\cdot 8=16\\) crômatit, \\(8\\) tâm động.<br>(b) **Kì sau Nguyên phân**: tâm động tách đôi thành \\(4n=16\\) NST đơn đứng riêng rẽ \\(\\implies 16\\) NST, **0** crômatit, \\(16\\) tâm động.<br>(c) **Kì giữa Giảm phân II**: sau khi chia đôi ở GP I, mỗi tế bào chỉ còn bộ đơn bội ở trạng thái kép \\(n=4\\) NST kép \\(\\implies 4\\) NST, \\(2\\cdot 4=8\\) crômatit, \\(4\\) tâm động.',
          en: '(a) **Mitotic Metaphase**: \\(2n=8\\) doubled chromosomes -> **8** chromosomes, **16** chromatids.<br>(b) **Mitotic Anaphase**: centromeres split -> **16** single chromosomes, **0** chromatids.<br>(c) **Meiosis II Metaphase**: haploid doubled set -> **4** chromosomes, **8** chromatids.'
        },
        verification: {
          vi: 'Hàm lượng ADN (ký hiệu \\(c\\)): (a) \\(2n=8\\) kép ứng với \\(4c\\); (b) vẫn ở cùng tế bào chưa phân chia chất tế bào nên tổng ADN vẫn là \\(4c\\) chia cho 16 NST đơn; (c) sau GP I ADN giảm một nửa còn \\(2c\\) cho 4 NST kép.',
          en: 'DNA content verification: (a) \\(4c\\) in 8 doubled -> (b) still \\(4c\\) across 16 single -> (c) halved after Meiosis I to \\(2c\\) across 4 doubled.'
        }
      },
      whenNotToUse: {
        vi: 'Không trả lời số crômatit bằng \\(4n\\) ở Kì sau Nguyên phân hay \\(2n\\) ở Kì sau II (đó là trạng thái TRƯỚC khi tâm động tách ở Kì giữa!), và nhớ nhân đúng hệ số **1** thay vì **4** khi đề hỏi số TRỨNG được tạo ra.',
        en: 'Never list chromatids as \\(4n\\) during Mitotic Anaphase (centromeres already split, making chromatids 0!) and never multiply female oocytes by 4 when counting functional eggs (each yields 1 ovum).'
      },
      commonMistakes: {
        vi: 'Nghĩ rằng sau khi ADN nhân đôi ở pha S thì tế bào đã có \\(4n\\) nhiễm sắc thể (SAI: vẫn là \\(2n\\) NST kép!), hoặc nhầm Kì sau Nguyên phân với Kì sau I Giảm phân.',
        en: 'Confusing \\(2n\\) duplicated chromosomes after S-phase with \\(4n\\) chromosomes, or confusing Anaphase I (homolog separation, still doubled) with Mitotic Anaphase (sister separation, single).'
      },
      practice: [
        {
          id: 'mit-p1',
          kind: 'recognition',
          question: {
            vi: 'Một tế bào lưỡng bội \\(2n=16\\) đang ở **Kì giữa của Nguyên phân**. Tế bào này chứa bao nhiêu crômatit?',
            en: 'A diploid cell (\\(2n=16\\)) is at **Metaphase of Mitosis**. How many sister chromatids are inside this cell?'
          },
          answer: '32',
          accepted: ['32'],
          hint: {
            vi: 'Ở kì giữa nguyên phân có \\(2n\\) NST KÉP, mỗi NST kép có \\(2\\) crômatit (\\(4n\\)).',
            en: 'At mitotic metaphase all \\(2n\\) chromosomes are doubled (2 chromatids each = \\(4n\\)).'
          },
          explanation: {
            vi: 'Số crômatit \\(=2\\cdot(2n)=4n=2\\cdot 16=32\\) crômatit (trên 16 tâm động).',
            en: '\\(2\\times 16=32\\) chromatids.'
          }
        },
        {
          id: 'mit-p2',
          kind: 'application',
          question: {
            vi: 'Có \\(3\\) tế bào sinh dục sơ khai đực (\\(2n=8\\)) nguyên phân liên tiếp \\(2\\) lần bình thường, sau đó TẤT CẢ các tế bào con đều đi vào giảm phân tạo tinh trùng. Có tổng cộng bao nhiêu tinh trùng được tạo thành?',
            en: '\\(3\\) primary male germ cells (\\(2n=8\\)) undergo \\(2\\) consecutive rounds of mitosis, and ALL resulting cells then complete meiosis to form sperm. How many sperm cells are produced in total?'
          },
          answer: '48',
          accepted: ['48'],
          hint: {
            vi: 'Sau 2 lần nguyên phân tạo \\(3\\cdot 2^2=12\\) tế bào; mỗi tế bào sinh tinh qua giảm phân tạo 4 tinh trùng.',
            en: '\\(3\\cdot 2^2=12\\) cells enter meiosis; each spermatocyte produces \\(4\\) sperm.'
          },
          explanation: {
            vi: 'Số tinh trùng \\(=3\\cdot 2^2\\cdot 4=12\\cdot 4=48\\) tinh trùng.',
            en: '\\(3\\times 2^2\\times 4=48\\) sperm cells.'
          }
        }
      ],
      relatedEntryIds: ['bio-mitosis-vs-meiosis-contrast', 'bio-dna-replication-semi'],
      relatedSimulationIds: ['mitosis', 'meiosis'],
      sources: [{ type: 'curriculum', label: { vi: 'Sinh học 10 — Chu kì tế bào, Nguyên phân & Giảm phân', en: 'Grade 10 Biology — Mitosis & Meiosis Counting' } }],
      tree: [{ vi: 'Phân bào', en: 'Cell Division' }, { vi: 'NST & Crômatit', en: 'Chromosomes' }],
      addedOrder: 58,
      usefulScore: 98
    },

    {
      id: 'bio-dna-chargaff',
      slug: 'bio-dna-chargaff',
      subject: 'biology',
      topic: { vi: 'Cơ sở vật chất di truyền (ADN)', en: 'Molecular Biology (DNA)' },
      grade: ['10', '12'],
      difficulty: 'foundation',
      entryType: 'formula',
      prerequisites: [],
      estimatedMinutes: 8,
      title: {
        vi: 'Nguyên tắc bổ sung Chargaff & liên kết giữa chiều dài, số nuclêôtit và liên kết hiđrô ADN',
        en: 'DNA Base-Pair Complementarity (Chargaff), Length & Hydrogen-Bond Shortcuts'
      },
      summary: {
        vi: 'Trong ADN mạch kép, \\(A=T\\) và \\(G=X(C)\\) rút gọn toàn bộ bốn biến số xuống chỉ còn hai thông số độc lập: công thức nhanh \\(G = H - N\\) và \\(\\%A + \\%G = 50\\%\\) giải gọn hầu hết các bài toán cấu trúc gen.',
        en: 'Double-stranded pairing \\(A=T,\\;G=C\\) compresses four base counts into two equations—giving instant shortcuts \\(G = H - N\\) and \\(\\%A+\\%G=50\\%\\) for gene calculations.'
      },
      formulas: [
        'A=T,\\;G=C\\implies N=2A+2G=2(A+G),\\qquad \\%A+\\%G=50\\%',
        'L_{\\text{ADN}}=\\frac{N}{2}\\cdot 3.4\\;(\\text{\\AA}),\\qquad H=2A+3G=N+G\\implies G=H-N'
      ],
      problemSolved: {
        vi: 'Tìm số lượng từng loại nuclêôtit \\(A,T,G,C\\) và phần trăm mỗi loại từ dữ kiện chiều dài, khối lượng, hoặc số liên kết hiđrô \\(H\\) của một gen hay phân tử ADN mạch kép.',
        en: 'Recover exact counts of \\(A, T, G, C\\) from DNA length (Å), molecular weight, or hydrogen bond counts \\(H\\).'
      },
      recognitionClues: {
        vi: 'Đề nói về "phân tử ADN mạch kép" hay "một gen" (mạch kép chuẩn) cho biết tổng số nuclêôtit / chiều dài Å và số liên kết hiđrô \\(H\\) (hoặc tỉ lệ phần trăm một loại nuclêôtit).',
        en: 'Double-stranded DNA or gene problem stating base-pair length (in Å or pairs), total nucleotides \\(N\\), hydrogen bonds \\(H\\), or one base percentage.'
      },
      conditions: {
        vi: 'ĐIỀU KIỆN BẮT BUỘC: Chỉ đúng cho **ADN MẠCH KÉP chuẩn (chuỗi xoắn kép B-DNA)**! Không áp dụng \\(A=T, G=C\\) cho phân tử **ARN** (chỉ có 1 mạch và dùng \\(U\\) thay \\(T\\)) hay các virut có **ADN MẠCH ĐƠN** (nơi \\(A\\ne T\\) hoàn toàn bình thường!). Ngoài ra chú ý đổi đơn vị chiều dài: \\(1\\,\\mu\\text{m}=10^4\\,\\text{\\AA}\\), \\(1\\,\\text{nm}=10\\,\\text{\\AA}\\).',
        en: 'DOUBLE-STRAND CONDITION: Holds strictly for standard **double-stranded DNA**! Never enforce \\(A=T\\) or \\(G=C\\) on **single-stranded viral DNA** or single-stranded **RNA** (where U replaces T and bases don\'t globally match)! Also check units: \\(1\\,\\text{nm}=10\\,\\text{\\AA}\\), \\(1\\,\\mu\\text{m}=10^4\\,\\text{\\AA}\\).'
      },
      intuition: {
        vi: 'Cặp \\(A=T\\) bắt tay bằng 2 liên kết hiđrô, cặp \\(G\\equiv C\\) bắt tay bằng 3 liên kết hiđrô. Mỗi cặp bazơ (2 nuclêôtit) chắc chắn có tối thiểu 2 liên kết (tổng \\(N\\) liên kết cho toàn gen nếu mọi cặp đều chỉ có 2), nên phần DƯ vượt quá \\(N\\) chính xác bằng số cặp \\(G-C\\) (mỗi cặp thêm 1 liên kết thứ ba)!',
        en: 'Every A–T pair has 2 H-bonds and every G–C pair has 3; subtracting 2 H-bonds per base pair (which equals total nucleotides \\(N\\)!) leaves 1 extra bond per G–C pair—so \\(G = H - N\\) immediately!'
      },
      derivation: {
        vi: '1) Vì \\(N=2A+2G\\) và \\(H=2A+3G\\): trừ vế theo vế thu ngay \\(H-N=(2A+3G)-(2A+2G)=G\\).<br>2) Chiều dài: mỗi bậc thang gồm 2 nuclêôtit đối diện (1 cặp) chiếm bước xoắn \\(3.4\\,\\text{\\AA}\\), nên tổng chiều dài là \\(\\frac{N}{2}\\cdot 3.4\\;\\text{\\AA}\\).',
        en: 'Subtracting \\(N=2A+2G\\) from \\(H=2A+3G\\) eliminates \\(2A\\) cleanly, yielding \\(H-N=G\\); each base pair spans \\(3.4\\,\\text{\\AA}\\), giving \\(L=\\frac{N}{2}(3.4)\\,\\text{\\AA}\\).'
      },
      workedExample: {
        problem: {
          vi: 'Một gen cấu trúc (ADN mạch kép) dài \\(4080\\,\\text{\\AA}\\) và có tổng cộng \\(3100\\) liên kết hiđrô. Tính tổng số nuclêôtit \\(N\\) và số lượng từng loại \\(A, T, G, C\\) của gen.',
          en: 'A double-stranded DNA gene measures \\(4080\\,\\text{\\AA}\\) in length and contains \\(3100\\) hydrogen bonds. Find total nucleotides \\(N\\) and the count of each base \\(A, T, G, C\\).'
        },
        given: {
          vi: '\\(L=4080\\,\\text{\\AA}\\), \\(H=3100\\).',
          en: '\\(L=4080\\,\\text{\\AA}\\), \\(H=3100\\).'
        },
        solution: {
          vi: '1) Tổng số nuclêôtit: \\(N=\\frac{2L}{3.4}=\\frac{2\\cdot 4080}{3.4}=2400\\) nuclêôtit (gồm 1200 cặp bazơ).<br>2) Dùng công thức nhanh \\(G = H - N\\):<br>\\(G = C = 3100 - 2400 = 700\\).<br>3) Suy ra \\(A = T = \\frac{N}{2} - G = 1200 - 700 = 500\\).',
          en: '1) Total nucleotides: \\(N=2(4080)/3.4=2400\\) (1200 base pairs).<br>2) Shortcut \\(G=H-N\\): \\(G=C=3100-2400=700\\).<br>3) Remaining base pairs: \\(A=T=1200-700=500\\).'
        },
        verification: {
          vi: 'Kiểm ngược: \\(2A+2G=2(500)+2(700)=2400=N\\), và \\(H=2(500)+3(700)=1000+2100=3100\\). Khớp 100%!',
          en: 'Verify: \\(2(500)+2(700)=2400=N\\) and \\(2(500)+3(700)=1000+2100=3100=H\\).'
        }
      },
      whenNotToUse: {
        vi: 'Không áp dụng \\(A=T, G=C\\) khi tính trên MỘT MẠCH ĐƠN hay trên phân tử **mARN** (trên một mạch đơn nói chung \\(A_1\\ne T_1\\), chỉ có \\(A_1=T_2\\)!), và đừng quên \\(N\\) là tổng số nuclêôtit của CẢ HAI MẠCH (gấp đôi số cặp bazơ!).',
        en: 'Do not equate \\(A=T\\) on a single strand or mRNA, and never divide length by \\(3.4\\) without multiplying by 2 if you need single-nucleotide total \\(N\\) (rather than base pairs \\(N/2\\))!'
      },
      commonMistakes: {
        vi: 'Quên nhân 2 trong \\(N=\\frac{2L}{3.4}\\) (nhầm số cặp với tổng số nu), hoặc trừ \\(\\frac{N}{2}\\) vào \\(H\\) thay vì trừ cả \\(N\\) khi dùng \\(G=H-N\\).',
        en: 'Omitting the factor of 2 in \\(N=2L/3.4\\), or forgetting \\(\\%A+\\%G=50\\%\\) (writing \\(100\\%\\) instead!).'
      },
      practice: [
        {
          id: 'dna-p1',
          kind: 'recognition',
          question: {
            vi: 'Một phân tử ADN mạch kép có tổng số \\(2400\\) nuclêôtit, trong đó nuclêôtit loại Ađênin (\\(A\\)) chiếm \\(30\\%\\). Phân tử ADN này chứa bao nhiêu nuclêôtit loại Guanin (\\(G\\))?',
            en: 'A double-stranded DNA molecule has \\(2400\\) total nucleotides, with Adenine (\\(A\\)) comprising \\(30\\%\\). How many Guanine (\\(G\\)) nucleotides does it contain?'
          },
          answer: '480',
          accepted: ['480'],
          hint: {
            vi: 'Tìm \\(\\%G = 50\\% - 30\\% = 20\\%\\), rồi nhân với \\(2400\\).',
            en: '\\(\\%G = 50\\% - 30\\% = 20\\%\\); multiply by \\(2400\\).'
          },
          explanation: {
            vi: '\\(\\%G=50\\%-\\%A=50\\%-30\\%=20\\%\\implies G=0.20\\cdot 2400=480\\) nuclêôtit.',
            en: '\\(\\%G=50\\%-30\\%=20\\%\\implies G=0.20(2400)=480\\).'
          }
        },
        {
          id: 'dna-p2',
          kind: 'application',
          question: {
            vi: 'Một đoạn ADN mạch kép dài \\(5100\\,\\text{\\AA}\\) và có \\(3900\\) liên kết hiđrô. Tính số nuclêôtit loại \\(A\\) của đoạn ADN này.',
            en: 'A double-stranded DNA segment is \\(5100\\,\\text{\\AA}\\) long and has \\(3900\\) hydrogen bonds. Find the number of Adenine (\\(A\\)) nucleotides.'
          },
          answer: '600',
          accepted: ['600'],
          hint: {
            vi: 'Tính \\(N=2(5100)/3.4=3000\\), rồi \\(G=3900-3000=900\\), sau đó \\(A=N/2-G\\).',
            en: 'Find \\(N=2(5100)/3.4=3000\\), then \\(G=H-N=900\\), and \\(A=N/2-G\\).'
          },
          explanation: {
            vi: '\\(N=3000\\implies G=3900-3000=900\\implies A=1500-900=600\\). (Kiểm: \\(2(600)+3(900)=1200+2700=3900\\)).',
            en: '\\(N=3000\\implies G=900\\implies A=1500-900=600\\).'
          }
        }
      ],
      relatedEntryIds: ['bio-dna-strands', 'bio-dna-replication-semi', 'bio-codon-amino-acid'],
      relatedSimulationIds: ['genetics'],
      sources: [{ type: 'curriculum', label: { vi: 'Sinh học 10 & 12 — Cấu trúc không gian ADN & nguyên tắc bổ sung', en: 'Biology — DNA Structure & Chargaff Rules' } }],
      tree: [{ vi: 'ADN', en: 'DNA' }, { vi: 'Chargaff & H-bond', en: 'Base Pairing' }],
      addedOrder: 59,
      usefulScore: 99
    },

    {
      id: 'bio-dna-strands',
      slug: 'bio-dna-strands',
      subject: 'biology',
      topic: { vi: 'ADN hai mạch & Phiên mã', en: 'Single Strands & Transcription' },
      grade: ['12', '10'],
      difficulty: 'intermediate',
      entryType: 'calculation-method',
      prerequisites: ['bio-dna-chargaff'],
      estimatedMinutes: 8,
      title: {
        vi: 'Liên hệ hai mạch đơn ADN và chiều phiên mã tổng hợp mARN',
        en: 'Single-Strand vs Duplex Accounting & mRNA Transcription'
      },
      summary: {
        vi: 'Trên từng mạch đơn riêng lẻ không hề có \\(A_1=T_1\\), nhưng bù lại có đối xứng chéo \\(A_1=T_2\\) và \\(T_1=A_2\\), suy ra ngay tỉ lệ cả gen bằng trung bình cộng hai mạch và đếm thẳng từng ribônuclêôtit của mARN từ mạch khuôn!',
        en: 'Individual DNA strands do NOT obey \\(A_1=T_1\\), yet cross-complementarity (\\(A_1=T_2\\)) ensures duplex % equals the exact average of both strands and gives mRNA composition straight from the template strand.'
      },
      formulas: [
        'A=T=A_1+A_2=A_1+T_1\\implies \\%A=\\%T=\\frac{\\%A_1+\\%T_1}{2}',
        '\\text{Phiên mã từ mạch khuôn }1:\\quad rA=T_1,\\;rU=A_1,\\;rG=C_1,\\;rC=G_1,\\quad N_{\\text{mARN}}=\\frac{N_{\\text{gen}}}{2}'
      ],
      problemSolved: {
        vi: 'Quy đổi phần trăm từ 1 mạch ADN sang cả gen (và ngược lại), hoặc tính số lượng từng loại \\(rA, rU, rG, rC\\) môi trường nội bào cần cung cấp khi gen phiên mã nhiều lần.',
        en: 'Convert single-strand base fractions into double-strand percentages and calculate free ribonucleotides (\\(rA,rU,rG,rC\\)) consumed over \\(k\\) transcription runs.'
      },
      recognitionClues: {
        vi: 'Đề ghi "trên mạch 1 của gen có \\(A_1=\\dots,\\;T_1=\\dots\\)" hoặc hỏi số ribônuclêôtit tự do môi trường cung cấp cho quá trình phiên mã tạo \\(k\\) phân tử mARN.',
        en: 'Data specifies single-strand percentages (\\(A_1, T_1, G_1, C_1\\)) or asks for ribonucleotides consumed when a gene is transcribed \\(k\\) times.'
      },
      conditions: {
        vi: 'Chú ý hai điểm dễ nhầm: (1) Nếu mạch 1 làm khuôn phiên mã tạo mARN thì trình tự mARN GIỐNG MẠCH 2 (mạch bổ sung) chỉ thay \\(T\\) thành \\(U\\)! Do đó \\(rU=A_1\\) (KHÔNG phải \\(rU=T_1\\)!). (2) Công thức \\(N_{\\text{mARN trưởng thành}}=\\frac{N_{\\text{gen}}}{2}\\) đúng cho gen KHÔNG PHÂN MẢNH (sinh vật nhân sơ) hoặc bản tiền-mARN trước khi cắt bỏ intron ở sinh vật nhân thực!',
        en: 'NOTE TWO ESSENTIALS: (1) Since mRNA pairs with template Strand 1 (\\(A_1\\to rU,\\;T_1\\to rA\\)), mRNA actually mirrors non-template Strand 2 with U substituting for T! (2) \\(N_{\\text{mRNA}}=N_{\\text{gene}}/2\\) gives pre-mRNA (or prokaryotic mRNA) length; eukaryotic mature mRNA loses non-coding introns during splicing.'
      },
      intuition: {
        vi: 'Hai mạch ADN là hai nửa khuôn dương bản – âm bản úp khít nhau: đếm lượng \\(A\\) trên cả hai mảnh ghép chính là đếm \\(A\\) trên mạch 1 cộng với lượng \\(T\\) trên chính mạch 1 (vì mỗi \\(T_1\\) nắm tay đúng một \\(A_2\\) đối diện)!',
        en: 'Counting total \\(A\\) across both complementary strands simply sums \\(A_1\\) on Strand 1 plus \\(T_1\\) on Strand 1 (since every \\(T_1\\) holds an \\(A_2\\) across the helix).'
      },
      derivation: {
        vi: 'Vì mạch 1 có tổng \\(N/2\\) nuclêôtit và mạch 2 có tổng \\(N/2\\) nuclêôtit:<br>\\(\\%A=\\frac{A_1+A_2}{N}=\\frac{A_1+T_1}{2(N/2)}=\\frac{1}{2}\\left(\\frac{A_1}{N/2}+\\frac{T_1}{N/2}\\right)=\\frac{\\%A_1+\\%T_1}{2}\\).<br>Tương tự \\(\\%G=\\frac{\\%G_1+\\%C_1}{2}\\). Trong phiên mã từ mạch 1 (3\'\\(\\to\\)5\'), ARN pôlimeraza ghép bổ sung \\(A_1-rU,\\;T_1-rA,\\;G_1-rC,\\;C_1-rG\\).',
        en: 'Dividing \\(A=A_1+A_2=A_1+T_1\\) by \\(N=2(N/2)\\) averages single-strand \\(\\%A_1\\) and \\(\\%T_1\\). RNA polymerase transcribes Strand 1 via Watson–Crick pairing \\(A_1\\to rU,\\;T_1\\to rA,\\;G_1\\to rC,\\;C_1\\to rG\\).'
      },
      workedExample: {
        problem: {
          vi: 'Một gen dài \\(2040\\,\\text{\\AA}\\) (\\(N=1200\\) nuclêôtit, mỗi mạch \\(600\\)). Trên mạch khuôn 1 có \\(A_1=100,\\;T_1=200,\\;G_1=120,\\;C_1=180\\). Tìm số lượng từng loại nuclêôtit của gen và từng loại ribônuclêôtit trên một phân tử mARN phiên mã từ mạch 1.',
          en: 'A gene of length \\(2040\\,\\text{\\AA}\\) (\\(1200\\) nucleotides; \\(600\\) per strand) has template Strand 1 counts \\(A_1=100,\\;T_1=200,\\;G_1=120,\\;C_1=180\\). Find gene totals (\\(A,T,G,C\\)) and mRNA counts (\\(rA,rU,rG,rC\\)) transcribed from Strand 1.'
        },
        given: {
          vi: 'Mỗi mạch \\(600\\) nu: \\(A_1=100,\\;T_1=200,\\;G_1=120,\\;C_1=180\\).',
          en: 'Template Strand 1 (600 nt): \\(A_1=100,\\;T_1=200,\\;G_1=120,\\;C_1=180\\).'
        },
        solution: {
          vi: '1) Cho cả gen: \\(A=T=A_1+T_1=100+200=300\\); \\(G=C=G_1+C_1=120+180=300\\).<br>2) Trên phân tử mARN (khớp bổ sung với mạch 1):<br>\\(rA=T_1=200\\), \\(rU=A_1=100\\), \\(rG=C_1=180\\), \\(rC=G_1=120\\).',
          en: '1) Whole duplex: \\(A=T=100+200=300\\); \\(G=C=120+180=300\\).<br>2) mRNA molecule (pairing Strand 1): \\(rA=T_1=200,\\;rU=A_1=100,\\;rG=C_1=180,\\;rC=G_1=120\\).'
        },
        verification: {
          vi: 'Kiểm tổng từng phía: gen \\(2(300)+2(300)=1200\\); mARN \\(200+100+180+120=600=N/2\\); đồng thời \\(rA+rU=300=A=T\\) và \\(rG+rC=300=G=C\\)!',
          en: 'Sum check: gene total \\(1200\\); mRNA total \\(200+100+180+120=600\\), with \\(rA+rU=300=A\\) and \\(rG+rC=300=G\\).'
        }
      },
      whenNotToUse: {
        vi: 'Không ghép nhầm \\(rA=A_1\\) hay \\(rU=T_1\\) (mARN BỔ SUNG với mạch khuôn 1, chỉ giống hệt mạch 2 bổ sung!), và nhớ kiểm xem đề phiên mã \\(k\\) lần phải nhân kết quả với \\(k\\).',
        en: 'Never match \\(rA=A_1\\) directly to the template strand (template complementarity flips A with U and G with C!), and remember to multiply by copy count \\(k\\) for multiple mRNA transcripts.'
      },
      commonMistakes: {
        vi: 'Cộng trực tiếp \\(A_1\\%+T_1\\%\\) rồi quên CHIA ĐÔI khi quy đổi về \\(\\%A\\) của toàn bộ ADN (vì \\(A_1\\%\\) tính trên \\(N/2\\) nuclêôtit còn \\(\\%A\\) tính trên cả \\(N\\) nuclêôtit!).',
        en: 'Adding \\(\\%A_1+\\%T_1\\) without dividing by 2 when scaling from one strand (\\(N/2\\)) to the double helix (\\(N\\))!'
      },
      practice: [
        {
          id: 'dnas-p1',
          kind: 'recognition',
          question: {
            vi: 'Trên mạch 1 của một phân tử ADN mạch kép có \\(A_1=15\\%\\) và \\(T_1=25\\%\\) tổng số nuclêôtit của mạch 1 đó. Hỏi nuclêôtit loại \\(A\\) chiếm bao nhiêu phần trăm trên CẢ phân tử ADN (nhập số, ví dụ 20)?',
            en: 'On Strand 1 of a double-stranded DNA molecule, \\(A_1=15\\%\\) and \\(T_1=25\\%\\) of Strand 1. What percentage of the ENTIRE double-stranded DNA is Adenine (\\(A\\))?'
          },
          answer: '20',
          accepted: ['20', '20%'],
          hint: {
            vi: 'Lấy trung bình cộng \\(\\frac{\\%A_1+\\%T_1}{2}\\).',
            en: 'Average \\(\\%A_1\\) and \\(\\%T_1\\): \\((15+25)/2\\).'
          },
          explanation: {
            vi: '\\(\\%A=\\frac{\\%A_1+\\%T_1}{2}=\\frac{15\\%+25\\%}{2}=20\\%\\).',
            en: '\\(\\%A=(15\\%+25\\%)/2=20\\%\\).'
          }
        },
        {
          id: 'dnas-p2',
          kind: 'application',
          question: {
            vi: 'Mạch khuôn của một gen không phân mảnh dài \\(5100\\,\\text{\\AA}\\) chứa \\(250\\) nuclêôtit loại Xitôzin (\\(C_1\\)). Gen này phiên mã tổng hợp \\(4\\) phân tử mARN giống nhau cần môi trường nội bào cung cấp bao nhiêu ribônuclêôtit loại Guanin (\\(rG\\))?',
            en: 'The template strand of an unsplit gene contains \\(250\\) Cytosine (\\(C_1\\)) bases. Transcribing \\(4\\) identical mRNA copies consumes how many free Guanine ribonucleotides (\\(rG\\))?'
          },
          answer: '1000',
          accepted: ['1000', '1 000', '1.000'],
          hint: {
            vi: 'Trên mỗi mARN có \\(rG=C_1=250\\), nhân cho \\(4\\) lần phiên mã.',
            en: 'Each mRNA takes \\(rG=C_1=250\\); multiply by \\(4\\) copies.'
          },
          explanation: {
            vi: 'Mỗi mARN cần \\(rG=C_1=250\\implies 4\\) phân tử mARN cần \\(4\\cdot 250=1000\\) ribônuclêôtit loại \\(rG\\).',
            en: 'Each transcript incorporates \\(rG=C_1=250\\), so 4 transcripts consume \\(4\\times 250=1000\\;rG\\).'
          }
        }
      ],
      relatedEntryIds: ['bio-dna-chargaff', 'bio-codon-amino-acid'],
      relatedSimulationIds: ['genetics'],
      sources: [{ type: 'curriculum', label: { vi: 'Sinh học 12 — Cơ chế phiên mã & toán mạch đơn ADN', en: 'Grade 12 Biology — Strand Complementarity & Transcription' } }],
      tree: [{ vi: 'Phiên mã', en: 'Transcription' }, { vi: 'Mạch khuôn', en: 'Template Strand' }],
      addedOrder: 60,
      usefulScore: 97
    },

    {
      id: 'bio-codon-amino-acid',
      slug: 'bio-codon-amino-acid',
      subject: 'biology',
      topic: { vi: 'Dịch mã & Tổng hợp Prôtêin', en: 'Translation & Protein Synthesis' },
      grade: ['12'],
      difficulty: 'intermediate',
      entryType: 'formula',
      prerequisites: ['bio-dna-strands'],
      estimatedMinutes: 8,
      title: {
        vi: 'Mã bộ ba & quy tắc trừ bộ ba kết thúc (`-1` vs `-2` axit amin prôtêin hoàn chỉnh)',
        en: 'Codon Triplets, Stop-Codon Offsets (`-1` vs `-2`) & Protein Counting'
      },
      summary: {
        vi: 'Mỗi bộ ba mã hóa gồm 3 ribônuclêôtit: chia \\(N_{\\text{mARN}}/3\\) ra tổng số bộ ba, TRỪ \\(1\\) (bộ ba kết thúc không mang axit amin) ra số axit amin môi trường cung cấp cho chuỗi đang tổng hợp, và TRỪ \\(2\\) (cắt bỏ thêm Met mở đầu) ra số axit amin trong prôtêin hoàn chỉnh!',
        en: 'Dividing coding mRNA length by 3 gives total codons; subtract 1 (stop codon carries NO tRNA/amino acid) for delivered amino acids, and subtract 2 (cleaving initial Methionine) for the mature protein length!'
      },
      formulas: [
        '\\text{Số bộ ba mã hóa đầy đủ} = \\frac{N_{\\text{mARN mã hóa}}}{3} = \\frac{N_{\\text{gen mã hóa}}}{6}',
        '\\text{aa môi trường cung cấp (1 chuỗi)}=\\frac{N_{\\text{mARN}}}{3}-1;\\qquad \\text{aa trong prôtêin hoàn chỉnh}=\\frac{N_{\\text{mARN}}}{3}-2',
        '\\text{Số liên kết peptit trong chuỗi hoàn chỉnh} = (\\text{số aa hoàn chỉnh})-1'
      ],
      problemSolved: {
        vi: 'Tính chuẩn xác số axit amin môi trường cung cấp, số axit amin trong phân tử prôtêin hoàn chỉnh, số liên kết peptit và số phân tử nước giải phóng khi có nhiều ribôxôm (pôlixôm) cùng trượt qua mARN.',
        en: 'Compute tRNA-supplied amino acids, mature polypeptide residues, peptide bonds, and water formed across multi-ribosome translation.'
      },
      recognitionClues: {
        vi: 'Đề hỏi phân biệt "số axit amin cần thiết cho quá trình dịch mã" vs "số axit amin có trong phân tử prôtêin hoàn chỉnh" từ chiều dài gen không phân mảnh hay chiều dài mARN trưởng thành.',
        en: 'Prompt compares "amino acids supplied to synthesize polypeptides" against "amino acids in the mature protein" from coding DNA or mature mRNA length.'
      },
      conditions: {
        vi: 'BA ĐIỀU KIỆN BẮT BUỘC:<br>1) Công thức \\(\\frac{N_{\\text{gen}}}{6}-1\\) chỉ đúng cho vùng MÃ HÓA LIÊN TỤC (gen vi khuẩn không phân mảnh, hoặc đoạn ADN chỉ tính các exon đã nối sau khi loại hết intron!). Nếu là gen sinh vật nhân thực chưa cắt intron, phải trừ tổng độ dài các intron trước khi chia 6!<br>2) Đọc kỹ vùng mARN đã tính đúng 1 bộ ba mở đầu (AUG) + đoạn mã hóa + đúng 1 bộ ba kết thúc (UAA/UAG/UGA), không dư các đoạn UTR 5\' hay đuôi poly-A ở 3\'.<br>3) Với prôtêin ở vi khuẩn (mở đầu bằng fMet) hay nhân thực sau xử lý, đề thi THPT chuẩn quy ước axit amin mở đầu bị enzim cắt bỏ nên trừ **2**, còn khi hỏi axit amin môi trường cung cấp qua tARN thì trừ **1**.',
        en: 'THREE REQUIRED CHECKS:<br>1) \\(N_{\\text{DNA}}/6\\) applies ONLY to continuous coding sequence (prokaryotic genes or spliced exon length; eukaryotic introns must be subtracted first!).<br>2) Assumes ORF spans strictly from Start codon (AUG) through exactly one Stop codon (UAA/UAG/UGA) without untranslated flanking regions.<br>3) `-1` counts every residue delivered by tRNA (including initial Met); `-2` counts the mature protein after cleavage of initial Met (and peptide bonds inside the mature chain = `aa_mature - 1`).'
      },
      intuition: {
        vi: 'Cả chuỗi mã hóa như một đoàn tàu gồm các toa 3 chữ: toa cuối cùng là biển báo "DỪNG LẠI" (không chở axit amin -> trừ 1 khi xếp hàng). Khi tàu về xưởng hoàn thiện, đầu tàu mở đầu (Met) được tháo riêng khỏi đoàn -> còn lại \\(\\text{số toa}-2\\)!',
        en: 'Think of codons as 3-base railcars: the caboose says STOP (carries zero cargo -> subtract 1 when loading tRNA), and after docking, the front engine (Met) uncouples -> subtract 2 for the finished train.'
      },
      derivation: {
        vi: 'Với \\(k=N_{\\text{mARN}}/3\\) bộ ba liên tiếp từ AUG đến một bộ ba kết thúc: gồm 1 bộ ba mở đầu (Met), \\(k-2\\) bộ ba nội bộ, và 1 bộ ba kết thúc (không mã hóa). Tổng axit amin tARN mang đến là \\(1+(k-2)=k-1\\); sau khi cắt Met mở đầu còn đúng \\(k-2\\).',
        en: 'Across \\(k=N_{\\text{mRNA}}/3\\) coding triplets: 1 Start + \\((k-2)\\) internal sense codons + 1 Stop (zero aa). Thus tRNA loads \\(k-1\\) amino acids, and post-translational Met removal leaves \\(k-2\\) in the mature chain.'
      },
      workedExample: {
        problem: {
          vi: 'Một phân tử mARN trưởng thành (vùng mã hóa liên tục gồm 1 bộ ba mở đầu đến 1 bộ ba kết thúc) có chiều dài \\(5100\\,\\text{\\AA}\\), tức \\(1500\\) ribônuclêôtit. Có \\(4\\) ribôxôm trượt qua 1 lần không quay lại để dịch mã tạo 4 chuỗi pôlipeptit. Tính: (a) số axit amin mỗi phân tử prôtêin hoàn chỉnh; (b) tổng số axit amin môi trường cung cấp cho cả 4 chuỗi.',
          en: 'A mature coding mRNA (from start to single stop codon) is \\(1500\\) ribonucleotides long. Four ribosomes each translate it once, creating 4 polypeptide chains. Find: (a) amino acids in each MATURE protein; (b) total amino acids supplied from the cytoplasm across all 4 chains.'
        },
        given: {
          vi: '\\(N_{\\text{mARN}}=1500\\) ribônuclêôtit \\(\\implies\\) số bộ ba \\(=1500/3=500\\).',
          en: '\\(1500\\) mRNA bases \\(\\implies 1500/3=500\\) codons.'
        },
        solution: {
          vi: '(a) Trong mỗi phân tử prôtêin hoàn chỉnh (cắt bỏ Met mở đầu và không tính bộ ba kết thúc):<br>\\(\\text{Số aa hoàn chỉnh}=500-2=498\\) axit amin (chứa \\(498-1=497\\) liên kết peptit).<br>(b) Số axit amin tự do môi trường nội bào cung cấp (kể cả Met mở đầu cho từng chuỗi) là \\(500-1=499\\) aa/chuỗi.<br>Với \\(4\\) ribôxôm: \\(4\\cdot 499=1996\\) axit amin.',
          en: '(a) Each mature protein (excluding stop codon AND cleaved initial Met) holds \\(500-2=498\\) amino acids (with \\(497\\) peptide bonds).<br>(b) Total cytoplasmic amino acids delivered by tRNA (including initial Met per chain) = \\(500-1=499\\) per chain, times 4 ribosomes \\(=4\\cdot 499=1996\\).'
        },
        verification: {
          vi: 'Tỉ số giữa số aa cung cấp (\\(499\\)) và aa trong chuỗi hoàn chỉnh (\\(498\\)) đúng bằng chênh lệch 1 axit amin mở đầu bị thủy phân cắt ra sau khi dịch mã xong.',
          en: 'Difference of 1 residue per chain (499 supplied vs 498 retained) accounts precisely for the cleaved initiator Methionine.'
        }
      },
      whenNotToUse: {
        vi: 'Không áp dụng công thức trừ 1 hay 2 khi biết chiều dài của một **đoạn gen phân mảnh ở sinh vật nhân thực** chưa trừ chiều dài intron, và không quên phân biệt đề hỏi "cung cấp" (`-1`) hay "trong prôtêin hoàn chỉnh" (`-2`)!',
        en: 'Never divide raw eukaryotic genomic DNA length by 6 without stripping introns first, and never confuse delivered amino acids (`-1`) with mature retained amino acids (`-2`).'
      },
      commonMistakes: {
        vi: 'Chia cho \\(3\\) trên tổng số nuclêôtit CẢ HAI MẠCH của gen (phải chia cho \\(6\\) với gen mạch kép!), hoặc nhầm lúc nào trừ 1 lúc nào trừ 2.',
        en: 'Dividing double-stranded gene nucleotide count by 3 instead of 6, or mixing up `-1` vs `-2` rules.'
      },
      practice: [
        {
          id: 'cod-p1',
          kind: 'recognition',
          question: {
            vi: 'Một vùng mã hóa mARN trưởng thành (từ bộ ba mở đầu đến hết 1 bộ ba kết thúc) có \\(900\\) ribônuclêôtit. Một phân tử prôtêin HOÀN CHỈNH (sau khi cắt axit amin mở đầu) được tổng hợp từ mARN này gồm bao nhiêu axit amin?',
            en: 'A mature mRNA coding region (start codon through one stop codon) contains \\(900\\) ribonucleotides. How many amino acids remain in one MATURE protein (after cleavage of initiator Met)?'
          },
          answer: '298',
          accepted: ['298'],
          hint: {
            vi: 'Số bộ ba \\(900/3=300\\), dùng quy tắc `-2` cho prôtêin hoàn chỉnh.',
            en: 'Codons \\(=900/3=300\\); apply the `-2` mature-protein offset.'
          },
          explanation: {
            vi: '\\(\\frac{900}{3}-2=300-2=298\\) axit amin.',
            en: '\\(900/3 - 2 = 298\\) amino acids.'
          }
        },
        {
          id: 'cod-p2',
          kind: 'application',
          question: {
            vi: 'Một gen vi khuẩn có vùng mã hóa liên tục dài \\(5100\\,\\text{\\AA}\\) (tức tổng số \\(3000\\) nuclêôtit cả hai mạch, \\(1500\\) ribônuclêôtit trên mARN gồm 1 bộ ba kết thúc). Khi có \\(5\\) ribôxôm cùng dịch mã qua 1 lần trên một phân tử mARN này, môi trường đã cung cấp tổng cộng bao nhiêu axit amin (lấy từ tARN, kể cả Met)?',
            en: 'A bacterial coding mRNA is \\(1500\\) ribonucleotides long (including 1 stop codon). When \\(5\\) ribosomes translate this mRNA once, how many total amino acids (including initial Met per chain) are delivered from the cytoplasm?'
          },
          answer: '2495',
          accepted: ['2495', '2 495', '2.495'],
          hint: {
            vi: 'Mỗi chuỗi cần \\(\\frac{1500}{3}-1=499\\) axit amin từ môi trường, nhân với 5 chuỗi.',
            en: 'Each chain takes \\(1500/3 - 1 = 499\\) tRNA-delivered amino acids; multiply by 5 chains.'
          },
          explanation: {
            vi: 'Số axit amin cung cấp \\(=5\\cdot\\left(\\frac{1500}{3}-1\\right)=5\\cdot 499=2495\\) axit amin.',
            en: '\\(5\\cdot(500-1)=5\\cdot 499=2495\\) amino acids.'
          }
        }
      ],
      relatedEntryIds: ['bio-dna-strands', 'bio-dna-chargaff'],
      relatedSimulationIds: ['genetics', 'enzyme'],
      sources: [{ type: 'curriculum', label: { vi: 'Sinh học 12 — Mã di truyền & quá trình dịch mã', en: 'Grade 12 Biology — Genetic Code & Translation' } }],
      tree: [{ vi: 'Dịch mã', en: 'Translation' }, { vi: 'Bộ ba -1/-2', en: 'Codon Offset' }],
      addedOrder: 61,
      usefulScore: 98
    },

    {
      id: 'bio-mitosis-vs-meiosis-contrast',
      slug: 'bio-mitosis-vs-meiosis-contrast',
      subject: 'biology',
      topic: { vi: 'Phân bào & Biến dị tổ hợp', en: 'Mitosis vs Meiosis Mechanics' },
      grade: ['10'],
      difficulty: 'foundation',
      entryType: 'recognition-pattern',
      prerequisites: ['bio-mitosis-meiosis-counts'],
      estimatedMinutes: 7,
      title: {
        vi: 'Nhận diện Nguyên phân vs Giảm phân qua tập trung NST tương đồng & số kiểu giao tử',
        en: 'Distinguishing Mitosis vs Meiosis via Homolog Pairing & Gamete Types'
      },
      summary: {
        vi: 'Điểm khác biệt cốt lõi không nằm ở hình chữ X mà ở **kì đầu/kì giữa I giảm phân**: các NST kép TƯƠNG ĐỒNG bắt cặp đôi xếp thành **2 hàng** và có thể trao đổi chéo — còn trong nguyên phân chúng xếp thành **1 hàng** độc lập hoàn toàn!',
        en: 'Mitosis aligns doubled chromosomes single-file with ZERO homolog pairing (producing clonal \\(2n\\) cells), whereas Meiosis I pairs homologous chromosomes into tetrads/2 rows (enabling crossing-over and reducing ploidy to \\(n\\)).'
      },
      formulas: [
        '\\text{Số kiểu giao tử toàn cơ thể (}k\\text{ cặp dị hợp độc lập, không HVG)} = 2^k',
        '\\text{BẪY: }1\\text{ TẾ BÀO sinh tinh giảm phân (không HVG)}\\to 4\\text{ tinh trùng nhưng CHỈ CÓ }\\mathbf{2}\\text{ loại kiểu gen!}'
      ],
      problemSolved: {
        vi: 'Nhận biết ngay bức ảnh hoặc mô tả tế bào đang ở Nguyên phân, Giảm phân I hay Giảm phân II, và tránh cái bẫy kinh điển giữa "1 tế bào giảm phân" so với "cả cơ thể giảm phân".',
        en: 'Identify unknown cell-division stages visually/conceptually and distinguish single-cell meiotic output from organism-wide gamete diversity.'
      },
      recognitionClues: {
        vi: 'Hình ảnh NST xếp **2 hàng** (đối diện từng cặp tương đồng) là Giảm phân I; xếp **1 hàng** mà tâm động tách kéo NST đơn là Nguyên phân (nếu số lượng là \\(2n\\)) hoặc Giảm phân II (nếu còn \\(n\\) hoặc các NST trong cặp đã khác kích thước!).',
        en: 'Two aligned rows of paired homologs mark Metaphase I; single-file rows mark Mitosis (\\(2n\\), paired homologs present) or Meiosis II (\\(n\\), one member per homolog pair).'
      },
      conditions: {
        vi: 'LUẬT 1 TẾ BÀO VS CẢ CƠ THỂ: Với cơ thể có \\(n\\) cặp NST dị hợp (ví dụ \\(AaBbDd\\), \\(2n=6\\)), cả cơ thể có hàng triệu tế bào giảm phân theo đủ mọi cách sắp xếp nên tạo được tối đa \\(2^3=8\\) loại giao tử. Nhưng chỉ **MỘT tế bào sinh tinh** duy nhất tại kì giữa I chỉ chọn được MỘT kiểu xếp hàng ngẫu nhiên nên 4 tinh trùng sinh ra (nếu không trao đổi chéo) chỉ thuộc **2 loại** đối nhau (ví dụ 2 \\(ABD\\) và 2 \\(abd\\))! Nếu có trao đổi chéo tại 1 điểm ở 1 cặp thì 1 tế bào cho tối đa **4** loại!',
        en: 'ONE-CELL vs WHOLE-ORGANISM GATE: A organism with \\(k\\) unlinked heterozygous pairs forms \\(2^k\\) gamete types across many cells, yet a SINGLE spermatocyte (without crossover) commits to ONE metaphase alignment and makes 4 sperm of ONLY **2** complementary types (or **4** types with a crossover)!'
      },
      intuition: {
        vi: 'Nguyên phân giống photocopy y nguyên bản gốc giữ đúng \\(2n\\) cho mọi tế bào cơ thể; Giảm phân giống chia bộ bài tú lơ khơ thành từng tụ nửa bộ (chọn ngẫu nhiên đỏ-đen từng đôi) để khi thụ tinh ghép lại không bị tăng gấp đôi bộ NST qua mỗi thế hệ.',
        en: 'Mitosis photocopies the diploid genome intact for growth; Meiosis deals one card from each matching pair to halve ploidy before fertilization.'
      },
      derivation: {
        vi: 'Tại Kì giữa I, mỗi trong \\(k\\) cặp NST tương đồng dị hợp có 2 cách định hướng về 2 cực. Cả cơ thể thử hết \\(2^k\\) cấu hình khả dĩ. Nhưng một tế bào cụ thể chỉ đứng ở đúng 1 trong \\(2^k\\) cấu hình đó, tách sang 2 tế bào ở GP I rồi mỗi tế bào lại nhân đôi thành 2 tinh trùng giống hệt nhau ở GP II, chỉ ra tối đa 2 kiểu giao tử khác nhau.',
        en: 'At Metaphase I, \\(k\\) heterozygous bivalents can adopt \\(2^k\\) orientations organism-wide; any single cell executes exactly one alignment, splitting once in Meiosis I and copying equally in Meiosis II to yield just 2 distinct gamete genotypes (without crossing over).'
      },
      workedExample: {
        problem: {
          vi: 'Một loài động vật có bộ NST \\(2n=6\\) (kiểu gen \\(AaBbDd\\), các gen nằm trên 3 cặp NST khác nhau, KHÔNG xảy ra trao đổi chéo). So sánh số loại tinh trùng tạo ra từ: (a) 1 tế bào sinh tinh giảm phân; (b) 1000 tế bào sinh tinh của cơ thể đực giảm phân; và (c) chỉ ra dấu hiệu phân biệt Kì sau NP với Kì sau GP II qua hình ảnh tế bào \\(2n=6\\).',
          en: 'An organism has \\(2n=6\\) with genotype \\(AaBbDd\\) on 3 separate pairs and zero crossing over. Compare distinct sperm types formed by: (a) a SINGLE spermatocyte; (b) 1000 spermatocytes across the testes; and (c) how to tell Mitotic Anaphase from Meiosis II Anaphase visually for \\(2n=6\\).'
        },
        given: {
          vi: '\\(2n=6\\implies n=3\\) cặp tương đồng, đều dị hợp, không hoán vị gen.',
          en: '\\(2n=6\\) (3 pairs), all heterozygous, no crossing over.'
        },
        solution: {
          vi: '(a) **1 tế bào sinh tinh** chỉ chọn 1 kiểu xếp ở kì giữa I (ví dụ \\(A,b,D\\) về 1 cực và \\(a,B,d\\) về cực kia) \\(\\implies\\) tạo 4 tinh trùng gồm **2 loại** (2 \\(AbD\\) và 2 \\(aBd\\)).<br>(b) **Nhiều tế bào (1000 TB)** thực hiện đủ mọi kiểu xếp ngẫu nhiên \\(\\implies 2^3=8\\) loại tinh trùng tối đa.<br>(c) Ở **Kì sau Nguyên phân**, mỗi cực nhận \\(2n=6\\) NST đơn (tổng 12, luôn tồn tại các cặp tương đồng kích thước giống hệt nhau ở MỖI cực). Ở **Kì sau GP II**, mỗi cực chỉ nhận \\(n=3\\) NST đơn (tổng 6 — lẻ, không có cặp tương đồng trong một cực!).',
          en: '(a) **1 spermatocyte** picks 1 alignment at Metaphase I, producing 4 sperm of only **2** types.<br>(b) **1000 spermatocytes** explore all alignments, forming up to \\(2^3=8\\) types.<br>(c) Visual check: **Mitotic Anaphase** sends \\(2n=6\\) chromosomes (homolog pairs intact!) to EACH pole (12 total), whereas **Anaphase II** sends only \\(n=3\\) unpaired chromosomes to each pole (6 total).'
        },
        verification: {
          vi: 'Với cơ thể chỉ có 2 tế bào sinh tinh thì tối đa tạo \\(2\\cdot 2=4\\) loại (luôn \\(\\le\\) cả \\(2n_{\\text{tế bào}}\\) lẫn \\(2^k\\)!).',
          en: 'Check: \\(m\\) cells can never make more than \\(\\min(2m,\\;2^k)\\) gamete types without crossing over.'
        }
      },
      whenNotToUse: {
        vi: 'Không trả lời \\(2^k\\) cho câu hỏi về **1 tế bào** hoặc **2 tế bào** giảm phân (luôn kiểm công thức giới hạn \\(\\min(2\\times\\text{số TB},\\;2^k)\\) khi không hoán vị, và với tế bào sinh trứng thì 1 tế bào chỉ tạo ĐÚNG **1** loại trứng duy nhất!).',
        en: 'Never give \\(2^k\\) when the prompt asks about ONE cell (which gives 2 sperm types without crossover, or just **1** egg type per oocyte!).'
      },
      commonMistakes: {
        vi: 'Đọc lướt chữ "1 tế bào sinh tinh có kiểu gen AaBbDd" rồi bấm ngay \\(2^3=8\\) (bẫy kinh điển trong đề thi Sinh!), hoặc quên 1 tế bào sinh trứng chỉ ra 1 loại trứng duy nhất.',
        en: 'Answering \\(2^k\\) on a 1-cell question (the single biggest exam trap in cell genetics!).'
      },
      practice: [
        {
          id: 'mvs-p1',
          kind: 'recognition',
          question: {
            vi: 'Ở một loài thực vật \\(2n=14\\), khi tế bào đang ở **Kì giữa I của Giảm phân**, có bao nhiêu cặp NST kép tương đồng (thể lưỡng trị) đang xếp thành 2 hàng trên mặt phẳng xích đạo?',
            en: 'In a plant species with \\(2n=14\\), at **Metaphase I of Meiosis**, how many homologous tetrads (bivalents) align on the metaphase plate?'
          },
          answer: '7',
          accepted: ['7'],
          hint: {
            vi: 'Số cặp tương đồng bằng đúng bộ đơn bội \\(n\\).',
            en: 'The number of homologous pairs equals haploid \\(n\\).'
          },
          explanation: {
            vi: '\\(2n=14\\implies n=7\\) cặp NST kép tương đồng (tức 14 NST kép xếp thành 7 đôi).',
            en: '\\(n=14/2=7\\) homologous pairs (bivalents).'
          }
        },
        {
          id: 'mvs-p2',
          kind: 'application',
          question: {
            vi: 'Từ **1 tế bào sinh tinh DUY NHẤT** có kiểu gen \\(AaBbDdEe\\) (\\(2n=8\\), không xảy ra hoán vị gen), khi kết thúc giảm phân tạo ra 4 tinh trùng thuộc tối đa bao nhiêu LOẠI kiểu gen khác nhau?',
            en: 'From a **SINGLE primary spermatocyte** of genotype \\(AaBbDdEe\\) (\\(2n=8\\), zero crossing over), the 4 resulting sperm represent how many DISTINCT gamete genotypes?'
          },
          answer: '2',
          accepted: ['2'],
          hint: {
            vi: 'Cẩn thận bẫy "1 tế bào" vs "cơ thể"! Một tế bào không hoán vị chỉ chọn một hướng xếp NST kép ở Kì giữa I.',
            en: 'Watch the 1-cell trap! One non-crossover spermatocyte commits to a single Metaphase I alignment.'
          },
          explanation: {
            vi: '1 tế bào sinh tinh không hoán vị gen chỉ tạo ra 4 tinh trùng gồm **2 loại** đối nhau (khác với toàn cơ thể tạo \\(2^4=16\\) loại!).',
            en: 'A single non-crossover spermatocyte yields **2** complementary types (2 sperm each), NOT \\(2^4=16\\)!'
          }
        }
      ],
      relatedEntryIds: ['bio-mitosis-meiosis-counts', 'bio-independent-vs-linkage'],
      relatedSimulationIds: ['mitosis', 'meiosis'],
      sources: [{ type: 'curriculum', label: { vi: 'Sinh học 10 & 12 — Nguyên phân, Giảm phân & tạo biến dị tổ hợp', en: 'Biology — Mitosis vs Meiosis & Gamete Diversity' } }],
      tree: [{ vi: 'Phân bào', en: 'Cell Division' }, { vi: 'Loại giao tử', en: 'Gamete Types' }],
      addedOrder: 62,
      usefulScore: 98
    },

    {
      id: 'bio-dna-replication-semi',
      slug: 'bio-dna-replication-semi',
      subject: 'biology',
      topic: { vi: 'Tái bản ADN bán bảo toàn', en: 'Semi-Conservative DNA Replication' },
      grade: ['12'],
      difficulty: 'foundation',
      entryType: 'formula',
      prerequisites: ['bio-dna-chargaff'],
      estimatedMinutes: 7,
      title: {
        vi: 'Tái bản ADN bán bảo toàn: vì sao luôn còn đúng \\(2\\) phân tử mang mạch gốc sau \\(k\\) lần nhân đôi?',
        en: 'Semi-Conservative Replication: Original Strands Retained vs Entirely New DNA'
      },
      summary: {
        vi: 'Theo nguyên tắc bán bảo toàn (Meselson–Stahl), 2 mạch đơn ban đầu của một phân tử ADN mẹ KHÔNG BAO GIỜ bị phá hủy mà luôn giữ lại trong đúng **2** phân tử ADN con (một cũ + một mới), nên số phân tử hoàn toàn mới sau \\(k\\) lần nhân đôi là \\(2^k-2\\)!',
        en: 'Because the 2 parental strands survive intact inside **2** hybrid daughter duplexes after any \\(k\\ge 1\\) replication rounds, the number of entirely new molecules is always \\(2^k-2\\) (not \\(2^k-1\\))!'
      },
      formulas: [
        '\\text{Từ }a\\text{ phân tử ADN nhân đôi }k\\text{ lần}\\;(k\\ge 1):\\quad\\text{Tổng ADN con} = a\\cdot 2^k',
        '\\text{ADN mang 1 mạch cũ (lai)}=2a;\\qquad \\text{ADN hoàn toàn mới}=a(2^k-2)',
        'N_{\\text{môi trường cung cấp}} = N_{\\text{ADN}}\\cdot a(2^k-1)'
      ],
      problemSolved: {
        vi: 'Tính số phân tử ADN con mang mạch nguyên liệu cũ (đánh dấu phóng xạ \\(^{15}\\text{N}\\)), số ADN mới hoàn toàn (chứa toàn \\(^{14}\\text{N}\\)), và tổng số nuclêôtit tự do môi trường phải cung cấp qua \\(k\\) thế hệ.',
        en: 'Track isotope-labeled hybrid duplexes vs entirely unlabeled daughter molecules and free nucleotide demand across \\(k\\) replication rounds.'
      },
      recognitionClues: {
        vi: 'Đề mô tả "nuôi cấy ADN đánh dấu đồng vị nặng \\(^{15}\\text{N}\\) chuyển sang môi trường \\(^{14}\\text{N}\\) nhân đôi \\(k\\) lần" hoặc hỏi số gen hoàn toàn từ nguyên liệu mới.',
        en: 'Isotope-labeling experiment (\\(^{15}\\text{N}\\) transferred to \\(^{14}\\text{N}\\)) or counting DNA molecules built entirely from new medium after \\(k\\) cycles.'
      },
      conditions: {
        vi: 'Công thức ADN hoàn toàn mới \\(a(2^k-2)\\) đúng từ \\(k\\ge 1\\) trở lên (khi \\(k=1\\) cho \\(2^1-2=0\\) phân tử hoàn toàn mới vì CẢ 2 phân tử ở F1 đều mang 1 mạch cũ + 1 mạch mới!). Lưu ý phân biệt giữa thí nghiệm **chuyển môi trường 1 lần** (chỉ 2 mạch gốc chứa \\(^{15}\\text{N}\\)) với **nuôi lâu ở \\(^{15}\\text{N}\\) rồi chỉ sau cùng mới lấy vài thế hệ**; và nhớ tổng số nuclêôtit cung cấp dùng hệ số \\((2^k-1)\\) chứ không phải \\((2^k-2)\\)!',
        en: 'Applies for \\(k\\ge 1\\) in a single medium-switch setup (at \\(k=1\\), \\(2^1-2=0\\) completely new duplexes—both F1 molecules are hybrids!). Distinguish carefully between hybrid duplex counts (`2a`), completely new duplexes (`a(2^k-2)`), and new nucleotides consumed (`N·a(2^k-1)`).'
      },
      intuition: {
        vi: 'Phân tử ADN gốc có 2 thanh đường ray cũ tách đôi làm 2 bản mẫu riêng: mỗi thế hệ ghép thêm đường ray mới nhưng 2 thanh ray cũ vẫn mãi nằm ở đúng 2 đầu phân tử khác nhau (vì mỗi mạch cũ chỉ thuộc về 1 ADN con!). Mọi ADN con còn lại (\\(2^k-2\\)) hoàn toàn làm bằng ray mới.',
        en: 'The original duplex has 2 template strands that segregate permanently into 2 distinct daughter duplexes at Round 1 and stay separated forever—so precisely 2 hybrid molecules always exist while \\(2^k-2\\) carry only new strands.'
      },
      derivation: {
        vi: 'Tổng số mạch đơn ở thế hệ thứ \\(k\\) từ \\(1\\) ADN gốc là \\(2\\cdot 2^k\\) mạch; trong đó có đúng \\(2\\) mạch cũ nguyên vẹn từ thế hệ 0 nằm ở 2 phân tử ADN riêng biệt (vì 2 mạch cũ tách ra từ lần nhân đôi đầu tiên và không thể ghép chung lại). Phần còn lại gồm \\(2(2^k-2)\\) mạch mới tạo \\(2^k-2\\) phân tử kép mới hoàn toàn. Đồng thời số nuclêôtit mới tổng hợp tương ứng \\(2^k-1\\) phân tử ADN: \\(N_{\\text{mt}}=N(2^k-1)\\).',
        en: 'Total strands at generation \\(k\\) equal \\(2\\cdot 2^k\\), of which exactly 2 are original templates residing in 2 distinct hybrid duplexes; the remaining \\(2^k-2\\) duplexes contain solely new strands. New DNA mass equals \\(2^k-1\\) full duplexes.'
      },
      workedExample: {
        problem: {
          vi: 'Một phân tử ADN (gồm \\(N=2000\\) nuclêôtit) được đánh dấu bằng đồng vị \\(^{15}\\text{N}\\) ở cả hai mạch rồi chuyển sang nuôi trong môi trường chỉ chứa \\(^{14}\\text{N}\\). Phân tử này nhân đôi liên tiếp \\(4\\) lần. Hỏi kết thúc quá trình có: (a) bao nhiêu phân tử ADN mang mạch \\(^{15}\\text{N}\\); (b) bao nhiêu phân tử chứa hoàn toàn \\(^{14}\\text{N}\\); (c) môi trường cung cấp bao nhiêu nuclêôtit tự do?',
          en: 'One DNA duplex (\\(N=2000\\) nt) fully labeled with \\(^{15}\\text{N}\\) shifts to \\(^{14}\\text{N}\\) medium and replicates \\(4\\) times. Find: (a) molecules still containing \\(^{15}\\text{N}\\); (b) molecules containing ONLY \\(^{14}\\text{N}\\); (c) free nucleotides absorbed from the medium.'
        },
        given: {
          vi: '\\(a=1\\), \\(N=2000\\), \\(k=4\\) lần nhân đôi.',
          en: '\\(a=1\\), \\(N=2000\\), \\(k=4\\) replications.'
        },
        solution: {
          vi: 'Tổng số phân tử ADN tạo thành: \\(2^4=16\\) phân tử.<br>(a) 2 mạch cũ \\(^{15}\\text{N}\\) chia vào **2** phân tử ADN lai (một mạch \\(^{15}\\text{N}\\) + một mạch \\(^{14}\\text{N}\\)).<br>(b) Số phân tử ADN hoàn toàn \\(^{14}\\text{N}\\) (mới hoàn toàn): \\(2^4-2=16-2=14\\) phân tử.<br>(c) Môi trường cung cấp số nuclêôtit để xây thêm \\(16-1=15\\) phân tử mới tương đương: \\(N_{\\text{mt}}=2000\\cdot(2^4-1)=2000\\cdot 15=30\\,000\\) nuclêôtit.',
          en: 'Total daughters: \\(2^4=16\\) duplexes.<br>(a) Exactly **2** hybrid molecules contain one \\(^{15}\\text{N}\\) strand each.<br>(b) Pure \\(^{14}\\text{N}\\) molecules: \\(2^4-2=14\\).<br>(c) Free nucleotides absorbed \\(=2000(2^4-1)=2000(15)=30\\,000\\).'
        },
        verification: {
          vi: 'Đếm số mạch đơn: 2 mạch \\(^{15}\\text{N}\\) + 30 mạch \\(^{14}\\text{N}\\) = 32 mạch (\\(=16\\) phân tử ADN kép). Khớp số mạch mới \\(30\\times 1000=30\\,000\\) nuclêôtit tự do.',
          en: 'Strand count check: 2 old + 30 new = 32 strands (16 duplexes), consuming \\(30\\times 1000=30\\,000\\) free nucleotides.'
        }
      },
      whenNotToUse: {
        vi: 'Không trừ \\(2\\) khi tính số nuclêôtit môi trường cung cấp (phải là \\(2^k-1\\), vì trong 2 phân tử lai cũng có một nửa là mạch MỚI tổng hợp từ môi trường!), và không quên nhân với \\(a\\) nếu lúc đầu có nhiều hơn 1 phân tử ADN.',
        en: 'Never use \\((2^k-2)\\) for free nucleotides consumed! Each of the 2 hybrid molecules also contains one newly synthesized strand, so total new DNA matches \\((2^k-1)\\) duplexes.'
      },
      commonMistakes: {
        vi: 'Lấy nhầm \\(2^k-1\\) làm số ADN hoàn toàn mới (nghĩ nhầm có 1 ADN mẹ nguyên vẹn không tách đôi!), hoặc ngược lại lấy \\(2^k-2\\) cho số nuclêôtit môi trường.',
        en: 'Thinking conservative replication leaves 1 old duplex and \\(2^k-1\\) all-new ones—Meselson–Stahl proved semi-conservative replication leaves 2 hybrids and \\(2^k-2\\) all-new!'
      },
      practice: [
        {
          id: 'rep-p1',
          kind: 'recognition',
          question: {
            vi: 'Một phân tử ADN mạch kép được đánh dấu nguyên tử phóng xạ ở cả hai mạch, chuyển sang môi trường thường nhân đôi \\(4\\) lần liên tiếp. Trong tổng số \\(16\\) phân tử ADN con tạo ra, có bao nhiêu phân tử cấu tạo HOÀN TOÀN từ các nuclêôtit mới của môi trường?',
            en: 'A single double-labeled DNA molecule replicates \\(4\\) times in unlabeled medium. Out of the \\(16\\) resulting duplexes, how many are composed ENTIRELY of new unlabeled nucleotides?'
          },
          answer: '14',
          accepted: ['14'],
          hint: {
            vi: 'Dùng \\(2^k-2\\) (trừ đi đúng 2 phân tử giữ 2 mạch gốc).',
            en: 'Compute \\(2^4 - 2\\).'
          },
          explanation: {
            vi: 'Số phân tử mới hoàn toàn \\(=2^4-2=16-2=14\\).',
            en: '\\(2^4-2=14\\) completely new duplexes.'
          }
        },
        {
          id: 'rep-p2',
          kind: 'application',
          question: {
            vi: 'Một gen có tổng số \\(2000\\) nuclêôtit nhân đôi liên tiếp \\(3\\) lần bình thường. Hỏi môi trường nội bào đã phải cung cấp bao nhiêu nuclêôtit tự do?',
            en: 'A gene of \\(2000\\) total nucleotides replicates \\(3\\) times consecutively. How many free nucleotides must the cell supply?'
          },
          answer: '14000',
          accepted: ['14000', '14 000', '14.000'],
          hint: {
            vi: 'Áp dụng \\(N_{\\text{mt}}=N\\cdot(2^k-1)\\).',
            en: 'Compute \\(2000\\cdot(2^3-1)\\).'
          },
          explanation: {
            vi: '\\(N_{\\text{mt}}=2000\\cdot(2^3-1)=2000\\cdot 7=14\\,000\\) nuclêôtit.',
            en: '\\(2000\\cdot(8-1)=14\\,000\\) free nucleotides.'
          }
        }
      ],
      relatedEntryIds: ['bio-dna-chargaff', 'bio-mitosis-meiosis-counts'],
      relatedSimulationIds: ['genetics', 'mitosis'],
      sources: [{ type: 'curriculum', label: { vi: 'Sinh học 12 — Nhân đôi ADN & cơ chế bán bảo toàn', en: 'Biology — Semi-Conservative DNA Replication' } }],
      tree: [{ vi: 'Tái bản ADN', en: 'Replication' }, { vi: 'Bán bảo toàn', en: 'Semi-Conservative' }],
      addedOrder: 63,
      usefulScore: 98
    },

    {
      id: 'bio-population-ecology',
      slug: 'bio-population-ecology',
      subject: 'biology',
      topic: { vi: 'Quần thể & Sinh thái học', en: 'Population & Ecosystem Ecology' },
      grade: ['9', '12'],
      difficulty: 'foundation',
      entryType: 'calculation-method',
      prerequisites: ['prob-theoretical-vs-empirical'],
      estimatedMinutes: 7,
      title: {
        vi: 'Ước lượng kích thước quần thể (bắt – đánh dấu – thả) & hiệu suất sinh thái 10%',
        en: 'Population Estimation (Mark–Recapture) & Ecological Energy Transfer (`~10%` Rule)'
      },
      summary: {
        vi: 'Không thể đếm tay hết từng con cá dưới hồ? Dùng tỉ lệ đánh dấu bắt lại \\(N=\\frac{M\\cdot C}{R}\\) (chỉ số Lincoln–Petersen) và quy tắc thất thoát \\(\\approx 90\\%\\) năng lượng qua mỗi bậc dinh dưỡng.',
        en: 'Estimate hidden mobile populations via Lincoln–Petersen mark–recapture proportions (\\(N = M\\cdot C/R\\)), and track trophic pyramid energy attenuation where roughly only \\(10\\%\\) advances per level.'
      },
      formulas: [
        'N_{\\text{ước lượng}}=\\frac{M\\cdot C}{R}\\quad(M:\\text{ đánh dấu thả ban đầu},\\;C:\\text{ bắt lần 2},\\;R:\\text{ gặp lại dấu})',
        'H_{\\text{sinh thái}}=\\frac{E_{\\text{bậc sau}}}{E_{\\text{bậc trước}}}\\times 100\\%\\quad(\\text{quy tắc mặc định SGK}\\approx 10\\%)'
      ],
      problemSolved: {
        vi: 'Ước lượng tổng số cá thể quần thể động vật di động trong tự nhiên và tính năng lượng truyền lên qua chuỗi thức ăn 3–5 bậc dinh dưỡng.',
        en: 'Estimate wild population sizes from mark–recapture fieldwork and calculate available energy across trophic food-chain levels.'
      },
      recognitionClues: {
        vi: 'Bài toán đánh dấu \\(M\\) cá thể thả vào quần thể rồi bắt lại mẫu \\(C\\) có \\(R\\) con đánh dấu, hoặc chuỗi thức ăn hỏi sản lượng/năng lượng còn lại ở sinh vật tiêu thụ bậc cao.',
        en: 'Wildlife tagging study (capture M, mark, recapture C with R marked) or food-chain energy transfer across producer and consumer tiers.'
      },
      conditions: {
        vi: 'GIẢ ĐỊNH SINH THÁI BẮT BUỘC:<br>1) Công thức Lincoln–Petersen giả sử quần thể **đóng** (không sinh thêm, chết hay di cư đáng kể giữa hai lần bắt), cá thể đánh dấu **trộn đều ngẫu nhiên**, nhãn **không rơi mất** và không làm con vật dễ bị săn hơn.<br>2) Quy tắc **10%** chỉ là mức trung bình ước lượng sinh thái (thực tế dao động khoảng \\(5\\%-20\\%\\) tùy hệ sinh thái nước hay cạn): nếu đề cho cụ thể hiệu suất từng bậc (ví dụ \\(8\\%\\) hoặc \\(15\\%\\)), BẮT BUỘC dùng số cho trước của đề thay vì ép cứng \\(10\\%\\)!',
        en: 'ECOLOGICAL ASSUMPTIONS:<br>1) Mark–recapture assumes a **closed population**, uniform mixing after release, durable marks, and equal catchability.<br>2) The **10% trophic efficiency** is a stylized rule of thumb (real ecosystems vary ~5%–20%); always use explicit step efficiencies if provided by the problem!'
      },
      intuition: {
        vi: 'Nếu tỉ lệ cá thể mang thẻ trong mẫu bắt lại (\\(R/C\\)) đại diện cho tỉ lệ mang thẻ trên toàn hồ (\\(M/N\\)), ta giải ngay \\(N\\) bằng quy tắc tỉ lệ thức. Còn qua mỗi bậc ăn nhau, khoảng \\(70\\%\\) năng lượng tiêu hao qua hô hấp tỏa nhiệt và \\(20\\%\\) nằm ở chất thải/xác rụng, chỉ chừa lại khoảng \\(10\\%\\) cho vật ăn ở bậc kế tiếp.',
        en: 'Mark–recapture equates sample marked fraction \\(R/C\\) with population marked fraction \\(M/N\\). Meanwhile each trophic step loses ~70% to respiration heat and ~20% to unassimilated waste/detritus, leaving only ~10% in new biomass.'
      },
      derivation: {
        vi: '1) Giả sử trộn đều và chọn mẫu ngẫu nhiên: \\(\\frac{R}{C}\\approx\\frac{M}{N}\\implies N\\approx\\frac{M\\cdot C}{R}\\).<br>2) Qua \\(k\\) bước chuyển bậc dinh dưỡng với hiệu suất từng bước \\(h_1,h_2,\\dots,h_k\\): \\(E_k=E_0\\cdot h_1\\cdot h_2\\cdots h_k\\).',
        en: '1) Equating sample ratio \\(R/C\\) to population ratio \\(M/N\\) yields \\(N=M\\cdot C/R\\).<br>2) Chaining trophic efficiencies \\(h_i\\) over \\(k\\) trophic transitions multiplies to \\(E_0\\prod h_i\\).'
      },
      workedExample: {
        problem: {
          vi: 'Trên một hồ nước, người ta bắt \\(80\\) con cá chép, gắn thẻ rồi thả lại hồ. Một tuần sau bắt ngẫu nhiên \\(100\\) con cá chép thấy có \\(20\\) con mang thẻ. (a) Ước lượng tổng số cá chép trong hồ. (b) Nếu sinh vật sản xuất (tảo) tích lũy được \\(50\\,000\\,\\text{kcal}\\) và hiệu suất chuyển hóa giữa mỗi bậc là \\(10\\%\\), năng lượng đến được bậc sinh vật tiêu thụ bậc 2 là bao nhiêu \\(\\text{kcal}\\)?',
          en: 'Researchers tag and release \\(80\\) lake carp. One week later, a random catch of \\(100\\) carp includes \\(20\\) tagged fish. (a) Estimate the lake carp population. (b) If producers store \\(50\\,000\\,\\text{kcal}\\) and each trophic link has \\(10\\%\\) efficiency, how many \\(\\text{kcal}\\) reach Secondary Consumers?'
        },
        given: {
          vi: '(a) \\(M=80,\\;C=100,\\;R=20\\). (b) \\(E_0=50\\,000\\,\\text{kcal}\\), chuỗi 2 bước: Sản xuất \\(\\to\\) Tiêu thụ bậc 1 \\(\\to\\) Tiêu thụ bậc 2.',
          en: '(a) \\(M=80, C=100, R=20\\). (b) \\(E_0=50\\,000\\,\\text{kcal}\\), 2 steps: Producer -> Primary -> Secondary Consumer.'
        },
        solution: {
          vi: '(a) Tổng kích thước quần thể ước lượng: \\(N\\approx\\frac{80\\cdot 100}{20}=400\\) con cá chép.<br>(b) Bậc tiêu thụ 1 nhận \\(50\\,000\\cdot 0.1=5000\\,\\text{kcal}\\); bậc tiêu thụ 2 nhận tiếp \\(5000\\cdot 0.1=500\\,\\text{kcal}\\).',
          en: '(a) \\(N\\approx\\frac{80\\cdot 100}{20}=400\\) carp.<br>(b) Primary Consumers get \\(5000\\,\\text{kcal}\\), and Secondary Consumers get \\(500\\,\\text{kcal}\\).'
        },
        verification: {
          vi: 'Tỉ lệ cá gắn thẻ là \\(80/400=20\\%\\), khớp đúng tỷ lệ \\(20/100=20\\%\\) trong mẻ bắt kiểm tra.',
          en: 'Tagged fraction check: \\(80/400=20\\%=20/100\\).'
        }
      },
      whenNotToUse: {
        vi: 'Không áp dụng tỉ lệ bắt lại nếu số cá thể bắt lại có thẻ \\(R=0\\), hoặc khi cá bị dính bẫy quen rồi tránh bẫy lần hai ("trap-shy" làm ước lượng bị thổi phồng giả tạo!). Không dùng cứng \\(10\\%\\) cho dòng vật chất hay khi đề ghi hiệu suất riêng.',
        en: 'Do not divide when \\(R=0\\) or ignore trap-avoidance bias; never apply 10% energy attenuation blindly when explicit trophic efficiencies or non-energy biogeochemical cycles are tested.'
      },
      commonMistakes: {
        vi: 'Đếm nhầm số bước mũi tên trong tháp sinh thái (ví dụ từ Sinh vật sản xuất sang Sinh vật tiêu thụ BẬC 2 là **2** bước nhân \\(0.1^2\\), KHÔNG phải 3 bước!).',
        en: 'Miscounting trophic arrows: Producer -> Primary Consumer -> Secondary Consumer is **2** transfers (\\(0.1^2\\)), not 3!'
      },
      practice: [
        {
          id: 'eco-p1',
          kind: 'recognition',
          question: {
            vi: 'Đánh dấu và thả \\(60\\) con côn trùng vào khu vườn. Sau đó bắt lại mẫu \\(90\\) con thấy có \\(15\\) con mang dấu. Ước lượng tổng số côn trùng của quần thể đó.',
            en: 'Tag and release \\(60\\) insects in a garden. Later, catching \\(90\\) insects finds \\(15\\) tagged. Estimate the total population size.'
          },
          answer: '360',
          accepted: ['360'],
          hint: {
            vi: 'Áp dụng \\(N=\\frac{M\\cdot C}{R}=\\frac{60\\cdot 90}{15}\\).',
            en: 'Compute \\(N=(60\\cdot 90)/15\\).'
          },
          explanation: {
            vi: '\\(N\\approx\\frac{60\\cdot 90}{15}=360\\) cá thể.',
            en: '\\(N=(60\\cdot 90)/15=360\\) individuals.'
          }
        },
        {
          id: 'eco-p2',
          kind: 'application',
          question: {
            vi: 'Sinh vật sản xuất trong một hệ sinh thái tích lũy \\(10\\,000\\,\\text{kcal}\\). Giả sử hiệu suất sinh thái ở mọi bước chuyển bậc đều bằng \\(10\\%\\). Năng lượng truyền tới Sinh vật tiêu thụ bậc 2 (qua đúng 2 bậc chuyển) là bao nhiêu \\(\\text{kcal}\\)?',
            en: 'Primary producers capture \\(10\\,000\\,\\text{kcal}\\). With \\(10\\%\\) trophic transfer efficiency at each step (Producer -> Primary -> Secondary Consumer), how many \\(\\text{kcal}\\) reach Secondary Consumers?'
          },
          answer: '100',
          accepted: ['100'],
          hint: {
            vi: 'Nhân \\(10\\,000\\) với \\(0.10\\) rồi nhân tiếp \\(0.10\\).',
            en: 'Multiply \\(10\\,000\\) by \\(0.10^2\\).'
          },
          explanation: {
            vi: '\\(E_2=10\\,000\\cdot 0.1\\cdot 0.1=100\\,\\text{kcal}\\) (tổng cộng có 2 mũi tên truyền năng lượng).',
            en: '\\(10\\,000\\times 0.1\\times 0.1=100\\,\\text{kcal}\\).'
          }
        }
      ],
      relatedEntryIds: ['prob-theoretical-vs-empirical', 'pct-compound-growth'],
      relatedSimulationIds: ['growth', 'cell'],
      sources: [{ type: 'curriculum', label: { vi: 'Sinh học 12 — Quần thể sinh vật & Hệ sinh thái', en: 'Biology — Mark–Recapture & Trophic Energy' } }],
      tree: [{ vi: 'Sinh thái', en: 'Ecology' }, { vi: 'Quần thể & 10%', en: 'Mark & Trophic 10%' }],
      addedOrder: 64,
      usefulScore: 95
    }
  ];

  if (typeof window !== 'undefined') {
    window.VaultModules = window.VaultModules || {};
    window.VaultModules.biology = list;
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = list;
})();
