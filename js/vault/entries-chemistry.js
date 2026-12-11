// Verified Chemistry entries — Molecular & Reaction Techniques (13 entries)
(function () {
  var list = [
    {
      id: 'chem-mole-ratio',
      slug: 'chem-mole-ratio',
      subject: 'chemistry',
      topic: { vi: 'Tỉ lượng & Phương trình phản ứng', en: 'Stoichiometry & Balanced Equations' },
      grade: ['8', '10'],
      difficulty: 'foundation',
      entryType: 'calculation-method',
      prerequisites: ['chem-mole-mass-particles'],
      estimatedMinutes: 7,
      title: {
        vi: 'Suy luận tỉ lệ mol trực tiếp từ hệ số tỉ lượng (không qua quy tắc tam suất gam)',
        en: 'Direct Mole-Ratio Stoichiometry from Balanced Coefficients'
      },
      summary: {
        vi: 'Chuyển hết khối lượng hoặc thể tích về số mol rồi đối chiếu tỉ lệ hệ số \\(\\frac{n_A}{a}=\\frac{n_B}{b}\\), tránh cái bẫy so sánh khối lượng gam trực tiếp như tỉ lệ phản ứng.',
        en: 'Convert grams or liters to moles first and equate normalized ratios \\(n_A/a = n_B/b\\), never mistakenly matching raw gram ratios to balanced coefficients.'
      },
      formulas: [
        'a\\text{A}+b\\text{B}\\longrightarrow c\\text{C}+d\\text{D}\\implies \\frac{n_{\\text{pư}}(A)}{a}=\\frac{n_{\\text{pư}}(B)}{b}=\\frac{n_{\\text{tạo}}(C)}{c}=\\frac{n_{\\text{tạo}}(D)}{d}'
      ],
      problemSolved: {
        vi: 'Tính lượng chất phản ứng vừa đủ hoặc lượng sản phẩm sinh ra khi biết một chất duy nhất tham gia hay tạo thành hoàn toàn.',
        en: 'Calculate consumed reactants or formed products from a single known species in a complete chemical reaction.'
      },
      recognitionClues: {
        vi: 'Phản ứng cho trước xảy ra hoàn toàn, biết rõ lượng một chất (theo gam, mol, hoặc lít khí ở ĐKC) và cần tìm lượng các chất còn lại.',
        en: 'A chemical reaction proceeds to completion with one known species mass, mole count, or gas volume at stated temperature/pressure.'
      },
      conditions: {
        vi: 'Chỉ dùng được cho LƯỢNG CHẤT THỰC TẾ ĐÃ PHẢN ỨNG (nếu một chất còn dư, lượng ban đầu không bằng lượng phản ứng!), với phương trình đã CÂN BẰNG ĐÚNG số nguyên tử hai vế và hiệu suất \\(100\\%\\). Tỉ lệ hệ số là tỉ lệ SỐ MOL / SỐ PHÂN TỬ, không phải tỉ lệ khối lượng!',
        en: 'Ratios strictly connect REACTED moles in an accurately balanced equation at \\(100\\%\\) yield. Never treat stoichiometric coefficients as gram ratios or apply them to leftover excess reactants.'
      },
      intuition: {
        vi: 'Hệ số cân bằng là công thức lắp ghép từng phân tử: cần 2 khung nhôm (Al) ghép với 3 cặp clo (\\(\\text{Cl}_2\\)) để đóng thành 2 bộ \\(\\text{AlCl}_3\\). Vì mỗi phân tử cân nặng khác nhau nên phải đếm theo "tá phân tử" (mol) mới ghép vừa.',
        en: 'Balanced coefficients act like an assembly recipe per particle count: 2 Al atoms + 3 \\(\\text{Cl}_2\\) molecules build 2 \\(\\text{AlCl}_3\\) units; counting in moles matches molecules rather than mismatched gram weights.'
      },
      derivation: {
        vi: 'Nếu mỗi lần sự kiện phản ứng vi mô diễn ra (gọi số lượt là \\(\\xi\\) mol phản ứng), đúng \\(a\\xi\\) mol A mất đi và \\(c\\xi\\) mol C xuất hiện. Chia ngược từng lượng biến thiên cho hệ số cân bằng đều thu chung một biến tiến trình \\(\\xi=\\frac{n_A}{a}=\\frac{n_C}{c}\\).',
        en: 'Each reaction cycle consumes \\(a\\) units of A and produces \\(c\\) units of C; for \\(\\xi\\) moles of reaction cycles, \\(n_{\\text{reacted}}(A)/a = \\xi = n_{\\text{formed}}(C)/c\\).'
      },
      workedExample: {
        problem: {
          vi: 'Cho \\(5.4\\,\\text{g}\\) kim loại nhôm (\\(\\text{Al}=27\\)) tác dụng vừa hết với khí clo theo phương trình \\(2\\text{Al}+3\\text{Cl}_2\\xrightarrow{t^\\circ}2\\text{AlCl}_3\\). Tính số mol khí \\(\\text{Cl}_2\\) cần dùng và khối lượng muối \\(\\text{AlCl}_3\\) thu được (\\(\\text{Cl}=35.5\\)).',
          en: 'React \\(5.4\\,\\text{g}\\) of aluminum (\\(M_{\\text{Al}}=27\\)) completely with chlorine: \\(2\\text{Al}+3\\text{Cl}_2\\to 2\\text{AlCl}_3\\). Find moles of \\(\\text{Cl}_2\\) consumed and grams of \\(\\text{AlCl}_3\\) formed (\\(M_{\\text{Cl}}=35.5\\)).'
        },
        given: {
          vi: '\\(n_{\\text{Al}}=\\frac{5.4}{27}=0.2\\,\\text{mol}\\), hệ số tỉ lượng \\(2:3:2\\).',
          en: '\\(n_{\\text{Al}}=5.4/27=0.2\\,\\text{mol}\\), equation coefficients \\(2:3:2\\).'
        },
        solution: {
          vi: '1) Lập dãy tỉ lệ mol theo phương trình cân bằng:<br>\\(\\frac{n_{\\text{Al}}}{2}=\\frac{n_{\\text{Cl}_2}}{3}=\\frac{n_{\\text{AlCl}_3}}{2}=\\frac{0.2}{2}=0.1\\,\\text{mol}\\).<br>2) Suy ra \\(n_{\\text{Cl}_2}=3\\cdot 0.1=0.3\\,\\text{mol}\\) và \\(n_{\\text{AlCl}_3}=2\\cdot 0.1=0.2\\,\\text{mol}\\).<br>3) Khối lượng \\(\\text{AlCl}_3\\): \\(M=27+3(35.5)=133.5\\implies m=0.2\\cdot 133.5=26.7\\,\\text{g}\\).',
          en: '1) Equate normalized ratios: \\(\\frac{0.2}{2}=0.1=\\frac{n_{\\text{Cl}_2}}{3}=\\frac{n_{\\text{AlCl}_3}}{2}\\).<br>2) Thus \\(n_{\\text{Cl}_2}=0.3\\,\\text{mol}\\) and \\(n_{\\text{AlCl}_3}=0.2\\,\\text{mol}\\).<br>3) Mass \\(=0.2\\times 133.5=26.7\\,\\text{g}\\).'
        },
        verification: {
          vi: 'Kiểm bảo toàn khối lượng: \\(m_{\\text{Al}}+m_{\\text{Cl}_2}=5.4+0.3\\cdot 71=5.4+21.3=26.7\\,\\text{g}\\), khớp từng miligam!',
          en: 'Mass conservation check: \\(5.4\\,\\text{g Al}+0.3(71)\\,\\text{g Cl}_2=5.4+21.3=26.7\\,\\text{g}\\), exact match.'
        }
      },
      whenNotToUse: {
        vi: 'Không chia hệ số trên phương trình CHƯA CÂN BẰNG, không thay tỉ lệ gam trực tiếp vào tỉ lệ hệ số, và không dùng lượng ban đầu của chất bị dư để tính sản phẩm.',
        en: 'Never apply ratios to an unbalanced equation, never equate gram ratios to mole coefficients, and never compute product from an excess reactant.'
      },
      commonMistakes: {
        vi: 'Quên nhân chỉ số nguyên tử khi tính phân tử khối (ví dụ lấy \\(M_{\\text{Cl}_2}=35.5\\) thay vì \\(71\\)), hoặc nhân ngược tỉ lệ hệ số (lấy \\(0.2\\cdot\\frac{2}{3}\\) thay vì \\(0.2\\cdot\\frac{3}{2}\\)).',
        en: 'Forgetting subscripts in molar mass (taking \\(35.5\\) instead of \\(71\\) for \\(\\text{Cl}_2\\)), or inverting the coefficient ratio.'
      },
      practice: [
        {
          id: 'cmole-p1',
          kind: 'recognition',
          question: {
            vi: 'Cho phản ứng \\(\\text{N}_2+3\\text{H}_2\\to 2\\text{NH}_3\\) (giả sử phản ứng vừa đủ hoàn toàn). Nếu \\(0.15\\,\\text{mol}\\;\\text{N}_2\\) phản ứng hết thì cần bao nhiêu mol \\(\\text{H}_2\\)?',
            en: 'For \\(\\text{N}_2+3\\text{H}_2\\to 2\\text{NH}_3\\) (assuming complete conversion), how many moles of \\(\\text{H}_2\\) react completely with \\(0.15\\,\\text{mol}\\;\\text{N}_2\\)?'
          },
          answer: '0.45',
          accepted: ['0.45', '0,45', '9/20'],
          hint: {
            vi: 'Theo phương trình, số mol \\(\\text{H}_2\\) gấp \\(3\\) lần số mol \\(\\text{N}_2\\).',
            en: '\\(n_{\\text{H}_2}=3\\,n_{\\text{N}_2}\\).'
          },
          explanation: {
            vi: '\\(n_{\\text{H}_2}=3\\cdot 0.15=0.45\\,\\text{mol}\\).',
            en: '\\(n_{\\text{H}_2}=3(0.15)=0.45\\,\\text{mol}\\).'
          }
        },
        {
          id: 'cmole-p2',
          kind: 'application',
          question: {
            vi: 'Đốt cháy hoàn toàn \\(24\\,\\text{g}\\) quặng pirit \\(\\text{FeS}_2\\) (\\(\\text{Fe}=56,\\text{S}=32\\)) theo phương trình \\(4\\text{FeS}_2+11\\text{O}_2\\xrightarrow{t^\\circ}2\\text{Fe}_2\\text{O}_3+8\\text{SO}_2\\). Tính số mol khí \\(\\text{SO}_2\\) thu được.',
            en: 'Roasting \\(24\\,\\text{g}\\) pure \\(\\text{FeS}_2\\) (\\(M=120\\)) via \\(4\\text{FeS}_2+11\\text{O}_2\\to 2\\text{Fe}_2\\text{O}_3+8\\text{SO}_2\\) produces how many moles of \\(\\text{SO}_2\\)?'
          },
          answer: '0.4',
          accepted: ['0.4', '0,4', '2/5'],
          hint: {
            vi: 'Tính \\(n_{\\text{FeS}_2}=24/120=0.2\\,\\text{mol}\\), rồi nhận thấy tỉ lệ \\(4:8=1:2\\) (hoặc bảo toàn S: mỗi \\(\\text{FeS}_2\\) cho \\(2\\;\\text{SO}_2\\)).',
            en: 'Compute \\(n_{\\text{FeS}_2}=24/120=0.2\\,\\text{mol}\\), then double by \\(8/4=2\\).'
          },
          explanation: {
            vi: '\\(n_{\\text{FeS}_2}=\\frac{24}{120}=0.2\\,\\text{mol}\\implies n_{\\text{SO}_2}=\\frac{8}{4}\\cdot 0.2=0.4\\,\\text{mol}\\).',
            en: '\\(n_{\\text{FeS}_2}=0.2\\,\\text{mol}\\implies n_{\\text{SO}_2}=2(0.2)=0.4\\,\\text{mol}\\).'
          }
        }
      ],
      relatedEntryIds: ['chem-limiting-reactant', 'chem-mass-conservation', 'chem-atom-conservation'],
      relatedSimulationIds: ['balance', 'mole', 'reaction'],
      sources: [{ type: 'curriculum', label: { vi: 'Hóa học 8 & 10 — Tính theo phương trình hóa học', en: 'Grade 8–10 Chemistry — Stoichiometry' } }],
      tree: [{ vi: 'Tỉ lượng', en: 'Stoichiometry' }, { vi: 'Tỉ lệ mol', en: 'Mole Ratios' }],
      addedOrder: 41,
      usefulScore: 98
    },

    {
      id: 'chem-limiting-reactant',
      slug: 'chem-limiting-reactant',
      subject: 'chemistry',
      topic: { vi: 'Tỉ lượng & Phản ứng', en: 'Stoichiometry & Reactions' },
      grade: ['8', '10'],
      difficulty: 'foundation',
      entryType: 'problem-solving-technique',
      prerequisites: ['chem-mole-ratio'],
      estimatedMinutes: 7,
      title: {
        vi: 'Xác định chất hết – chất dư bằng thương số phản ứng \\(\\xi = n/\\nu\\)',
        en: 'Limiting-Reactant Identification via Normalized Extent Ratio'
      },
      summary: {
        vi: 'Đừng bao giờ chọn "chất nào ít mol hơn thì hết trước"! Phải chia số mol từng chất cho hệ số cân bằng của chính nó: chất có tỉ số \\(\\frac{n_i}{\\nu_i}\\) nhỏ hơn mới là chất hết trước và quyết định toàn bộ sản phẩm.',
        en: 'Never pick whichever reactant has fewer moles! Divide each reactant\'s moles by its balanced coefficient \\(n_i/\\nu_i\\): the SMALLER ratio identifies the limiting reactant governing all products.'
      },
      formulas: [
        '\\xi_A=\\frac{n_{A,\\text{ban đầu}}}{a},\\quad \\xi_B=\\frac{n_{B,\\text{ban đầu}}}{b}\\implies \\xi_{\\text{thực}}=\\min(\\xi_A,\\xi_B)'
      ],
      problemSolved: {
        vi: 'Biết lượng ban đầu của CẢ HAI chất phản ứng và tìm lượng sản phẩm sinh ra cùng lượng chất còn dư sau phản ứng.',
        en: 'Determine exact product yields and leftover excess reactant when initial quantities of BOTH reactants are provided.'
      },
      recognitionClues: {
        vi: 'Đề bài cho số liệu (khối lượng/mol/nồng độ) của TỪ HAI CHẤT THAM GIA TRỞ LÊN trong cùng một phản ứng mà không nói "lấy dư" chất nào.',
        en: 'Initial amounts of TWO OR MORE reactants are given simultaneously without saying which one is in excess.'
      },
      conditions: {
        vi: 'Chỉ đúng cho một phản ứng đã cân bằng hoàn toàn (không tính chất xúc tác hoặc dung môi trơ không tham gia phương trình, và không áp dụng trực tiếp thương số đơn khi phản ứng xảy ra nhiều nấc nối tiếp như \\(\\text{CO}_2 + \\text{Ca(OH)}_2\\) tạo 2 muối nếu không tính cả nấc thứ hai).',
        en: 'Applies cleanly to balanced single-step irreversible reactions; sequential multi-step reactions (like excess acid converting carbonate products) must track subsequent steps after the primary limiting step finishes.'
      },
      intuition: {
        vi: 'Làm một chiếc ô tô cần 1 thân xe và 4 bánh xe. Nếu kho có 3 thân xe và 8 bánh xe: số bánh (8) nhiều hơn số thân (3), nhưng chia theo công thức thì \\(8/4=2\\) bộ nhỏ hơn \\(3/1=3\\) bộ, nên bánh xe mới là thứ hết trước!',
        en: 'Building cars takes 1 body + 4 wheels: 3 bodies and 8 wheels gives 8 > 3 parts, yet \\(8/4=2 < 3/1=3\\)—you run out of wheels first!'
      },
      derivation: {
        vi: 'Khi phản ứng chạy được \\(\\xi\\) mol lượt, lượng còn lại của A và B là \\(n_A-a\\xi\\ge 0\\) và \\(n_B-b\\xi\\ge 0\\). Do đó \\(\\xi\\le \\frac{n_A}{a}\\) và \\(\\xi\\le \\frac{n_B}{b}\\implies\\) phản ứng dừng ngay khi \\(\\xi\\) chạm giá trị nhỏ hơn \\(\\min\\left(\\frac{n_A}{a},\\frac{n_B}{b}\\right)\\).',
        en: 'Non-negativity of leftovers demands \\(n_A-a\\xi\\ge 0\\) and \\(n_B-b\\xi\\ge 0\\), capping reaction progress at \\(\\min(n_A/a,\\;n_B/b)\\).'
      },
      workedExample: {
        problem: {
          vi: 'Đốt hỗn hợp gồm \\(0.30\\,\\text{mol}\\;\\text{H}_2\\) và \\(0.20\\,\\text{mol}\\;\\text{O}_2\\) theo phản ứng \\(2\\text{H}_2+\\text{O}_2\\xrightarrow{t^\\circ}2\\text{H}_2\\text{O}\\). Tính số gam \\(\\text{H}_2\\text{O}\\) tạo thành và số mol chất còn dư.',
          en: 'Ignite \\(0.30\\,\\text{mol}\\;\\text{H}_2\\) with \\(0.20\\,\\text{mol}\\;\\text{O}_2\\): \\(2\\text{H}_2+\\text{O}_2\\to 2\\text{H}_2\\text{O}\\). Find grams of water formed and moles of excess reactant left.'
        },
        given: {
          vi: '\\(n_{\\text{H}_2}=0.30\\) (hệ số 2), \\(n_{\\text{O}_2}=0.20\\) (hệ số 1).',
          en: '\\(n_{\\text{H}_2}=0.30\\) (coeff 2), \\(n_{\\text{O}_2}=0.20\\) (coeff 1).'
        },
        solution: {
          vi: '1) So sánh thương số chuẩn hóa:<br>\\(\\xi_{\\text{H}_2}=\\frac{0.30}{2}=0.15 < \\xi_{\\text{O}_2}=\\frac{0.20}{1}=0.20\\).<br>Dù \\(\\text{O}_2\\) ít mol hơn (\\(0.20<0.30\\)) nhưng \\(\\text{H}_2\\) mới là CHẤT HẾT trước! (\\(\\xi=0.15\\)).<br>2) Tính theo chất hết \\(\\text{H}_2\\): \\(n_{\\text{H}_2\\text{O}}=2\\xi=0.30\\,\\text{mol}\\implies m_{\\text{H}_2\\text{O}}=0.30\\cdot 18=5.4\\,\\text{g}\\).<br>3) Lượng \\(\\text{O}_2\\) phản ứng: \\(1\\cdot 0.15=0.15\\,\\text{mol}\\implies\\text{O}_2\\) dư \\(0.20-0.15=0.05\\,\\text{mol}\\).',
          en: '1) Compare normalized ratios: \\(\\xi_{\\text{H}_2}=0.30/2=0.15 < \\xi_{\\text{O}_2}=0.20/1=0.20\\). Even though \\(0.20<0.30\\), \\(\\text{H}_2\\) is limiting!<br>2) Water formed: \\(2(0.15)=0.30\\,\\text{mol}=5.4\\,\\text{g}\\).<br>3) Excess \\(\\text{O}_2\\): \\(0.20-0.15=0.05\\,\\text{mol}\\).'
        },
        verification: {
          vi: 'Kiểm tổng khối lượng: Trước \\(0.30\\cdot 2 + 0.20\\cdot 32 = 0.6+6.4=7.0\\,\\text{g}\\). Sau: \\(5.4\\,\\text{g H}_2\\text{O} + 0.05\\cdot 32\\,\\text{g O}_2 = 5.4+1.6=7.0\\,\\text{g}\\).',
          en: 'Mass check: before \\(0.6+6.4=7.0\\,\\text{g}\\); after \\(5.4\\,\\text{g H}_2\\text{O}+1.6\\,\\text{g excess O}_2=7.0\\,\\text{g}\\).'
        }
      },
      whenNotToUse: {
        vi: 'Không chọn chất hết chỉ bằng cách so số mol ban đầu hoặc khối lượng ban đầu chưa chia hệ số cân bằng!',
        en: 'Never determine the limiting reactant by comparing raw grams or undivided mole counts.'
      },
      commonMistakes: {
        vi: 'Thấy \\(0.20 < 0.30\\) nên chọn nhầm \\(\\text{O}_2\\) hết và suy ra \\(0.40\\,\\text{mol H}_2\\text{O}\\) (vô lý vì \\(\\text{H}_2\\) ban đầu chỉ có \\(0.30\\,\\text{mol}\\)!), hoặc dùng nhầm thương số \\(\\xi\\) thay cho \\(c\\cdot\\xi\\).',
        en: 'Picking \\(\\text{O}_2\\) as limiting just because \\(0.20<0.30\\), or forgetting to multiply \\(\\xi\\) back by product coefficient \\(c\\).'
      },
      practice: [
        {
          id: 'clim-p1',
          kind: 'recognition',
          question: {
            vi: 'Cho \\(0.15\\,\\text{mol}\\;\\text{Fe}\\) tác dụng với dung dịch chứa \\(0.24\\,\\text{mol}\\;\\text{HCl}\\) theo phản ứng \\(\\text{Fe}+2\\text{HCl}\\to\\text{FeCl}_2+\\text{H}_2\\). Tính số mol khí \\(\\text{H}_2\\) sinh ra.',
            en: 'Mix \\(0.15\\,\\text{mol}\\;\\text{Fe}\\) with \\(0.24\\,\\text{mol}\\;\\text{HCl}\\): \\(\\text{Fe}+2\\text{HCl}\\to\\text{FeCl}_2+\\text{H}_2\\). How many moles of \\(\\text{H}_2\\) form?'
          },
          answer: '0.12',
          accepted: ['0.12', '0,12', '3/25'],
          hint: {
            vi: 'So sánh \\(0.15/1\\) với \\(0.24/2\\). Chất nào nhỏ hơn quyết định \\(\\text{H}_2\\)?',
            en: 'Compare \\(0.15/1\\) with \\(0.24/2\\).'
          },
          explanation: {
            vi: '\\(\\frac{0.24}{2}=0.12 < \\frac{0.15}{1}=0.15\\implies\\text{HCl}\\) hết, \\(\\text{Fe}\\) dư. Số mol \\(\\text{H}_2=\\frac{1}{2}n_{\\text{HCl}}=0.12\\,\\text{mol}\\).',
            en: '\\(0.24/2=0.12<0.15\\implies\\text{HCl}\\) is limiting, yielding \\(0.12\\,\\text{mol}\\;\\text{H}_2\\).'
          }
        },
        {
          id: 'clim-p2',
          kind: 'application',
          question: {
            vi: 'Cho \\(0.24\\,\\text{mol}\\;\\text{Cu}\\) phản ứng với dung dịch chứa \\(0.48\\,\\text{mol}\\;\\text{HNO}_3\\) theo phương trình \\(3\\text{Cu}+8\\text{HNO}_3\\to 3\\text{Cu(NO}_3)_2+2\\text{NO}+4\\text{H}_2\\text{O}\\). Tính số mol khí \\(\\text{NO}\\) tối đa thu được.',
            en: 'React \\(0.24\\,\\text{mol}\\;\\text{Cu}\\) with \\(0.48\\,\\text{mol}\\;\\text{HNO}_3\\) via \\(3\\text{Cu}+8\\text{HNO}_3\\to 3\\text{Cu(NO}_3)_2+2\\text{NO}+4\\text{H}_2\\text{O}\\). Find moles of \\(\\text{NO}\\) gas produced.'
          },
          answer: '0.12',
          accepted: ['0.12', '0,12', '3/25'],
          hint: {
            vi: 'Chia cho hệ số: \\(0.24/3=0.08\\) còn \\(0.48/8=0.06\\).',
            en: 'Compare \\(0.24/3=0.08\\) vs \\(0.48/8=0.06\\).'
          },
          explanation: {
            vi: '\\(\\frac{0.48}{8}=0.06 < \\frac{0.24}{3}=0.08\\implies \\text{HNO}_3\\) hết. Số mol \\(\\text{NO}=2\\cdot 0.06=0.12\\,\\text{mol}\\).',
            en: '\\(0.48/8=0.06<0.08\\implies\\text{HNO}_3\\) limits reaction extent to \\(0.06\\), giving \\(2(0.06)=0.12\\,\\text{mol NO}\\).'
          }
        }
      ],
      relatedEntryIds: ['chem-mole-ratio', 'chem-reaction-yield'],
      relatedSimulationIds: ['balance', 'reaction', 'mole'],
      sources: [{ type: 'curriculum', label: { vi: 'Hóa học 8 & 10 — Bài toán lượng chất dư – hết', en: 'Grade 8–10 Chemistry — Limiting Reactant' } }],
      tree: [{ vi: 'Phản ứng', en: 'Reactions' }, { vi: 'Chất hết – dư', en: 'Limiting Reactant' }],
      addedOrder: 42,
      usefulScore: 99
    },

    {
      id: 'chem-mass-conservation',
      slug: 'chem-mass-conservation',
      subject: 'chemistry',
      topic: { vi: 'Các định luật bảo toàn', en: 'Conservation Laws' },
      grade: ['8', '10'],
      difficulty: 'foundation',
      entryType: 'conservation-method',
      prerequisites: ['chem-mole-ratio'],
      estimatedMinutes: 7,
      title: {
        vi: 'Bảo toàn khối lượng bỏ qua toàn bộ thành phần hỗn hợp phức tạp',
        en: 'Mass Conservation Shortcut Without Solving Mixture Compositions'
      },
      summary: {
        vi: 'Khi một hỗn hợp gồm nhiều kim loại hoặc hợp chất cùng phản ứng tạo muối và một khí/nước duy nhất, cộng trừ trực tiếp khối lượng tổng các chất vào–ra giải bài toán trong 15 giây mà không cần lập hệ phương trình cho từng kim loại.',
        en: 'When an unmeasured multi-component mixture reacts cleanly, total reactant mass equals total product mass—solving salt or gas quantities immediately without unknown variables for individual components.'
      },
      formulas: [
        '\\sum m_{\\text{chất tham gia PHẢN ỨNG}} = \\sum m_{\\text{sản phẩm tạo thành}}',
        '\\text{Hệ thống có chất dư: }\\sum m_{\\text{ban đầu}} = \\sum m_{\\text{sau phản ứng (gồm cả chất dư và khí bay ra)}}'
      ],
      problemSolved: {
        vi: 'Tính khối lượng muối khan, khối lượng khí thoát ra, hoặc khối lượng oxi đã kết hợp vào hỗn hợp kim loại mà không đủ dữ kiện (cũng không cần thiết!) tìm riêng từng chất trong hỗn hợp.',
        en: 'Find total anhydrous salt mass, absorbed oxygen mass, or evolved gas mass from multi-component mixtures when component fractions are unknown.'
      },
      recognitionClues: {
        vi: 'Đề cho hỗn hợp 2–4 chất (ví dụ hỗn hợp Al, Fe, Mg) mà chỉ cho TỔNG khối lượng (thiếu dữ kiện để giải số mol từng kim loại) nhưng hỏi tổng khối lượng oxit hoặc muối tạo thành.',
        en: 'Mixture of 2–4 substances specifies only total mixture mass (underdetermined for individual components) yet asks for total product or salt mass.'
      },
      conditions: {
        vi: 'BẮT BUỘC tính đủ MỌI chất tham gia (kể cả khí \\(\\text{O}_2\\) hút từ không khí) và MỌI sản phẩm (kể cả khí bay đi như \\(\\text{H}_2,\\;\\text{CO}_2\\) hay hơi \\(\\text{H}_2\\text{O}\\)). Khi lọc lấy "chất rắn sau nung trong bình hở", khối lượng chất rắn giảm chính bằng khối lượng khí thoát đi chứ khối lượng toàn hệ vẫn bảo toàn!',
        en: 'Every physical participant MUST be accounted for—including colorless gases entering (\\(\\text{O}_2\\)) or leaving (\\(\\text{CO}_2,\\;\\text{H}_2\\)) an open vessel, plus evaporated water when measuring dry salt mass.'
      },
      intuition: {
        vi: 'Phản ứng hóa học chỉ tháo lắp lại các hạt nguyên tử sẵn có chứ không tạo thêm hay làm biến mất một nguyên tử nào; tổng cân nặng của toàn bộ các viên gạch trước và sau khi xây luôn y hệt nhau.',
        en: 'Chemical reactions rearrange existing atoms without creating or destroying mass; the combined weight of every building block before and after assembly stays identical.'
      },
      derivation: {
        vi: 'Vì mỗi nguyên tố bảo toàn số nguyên tử \\(N_i\\) và khối lượng nguyên tử không đổi đáng kể ở mức năng lượng hóa học, tổng \\(\\sum N_i m_i\\) là bất biến qua mọi phản ứng hóa học thông thường.',
        en: 'Conservation of atoms and atomic weights across non-nuclear chemical rearrangements makes total closed-system mass strictly invariant.'
      },
      workedExample: {
        problem: {
          vi: 'Hòa tan hoàn toàn \\(11.2\\,\\text{g}\\) hỗn hợp gồm hai kim loại \\(\\text{Fe}\\) và \\(\\text{Al}\\) bằng lượng vừa đủ dung dịch \\(\\text{H}_2\\text{SO}_4\\) loãng thu được \\(0.3\\,\\text{mol}\\) khí \\(\\text{H}_2\\). Tính khối lượng muối sunfat khan thu được (\\(\\text{H}=1,\\;\\text{S}=32,\\;\\text{O}=16\\)).',
          en: 'Dissolve \\(11.2\\,\\text{g}\\) of mixed \\(\\text{Fe}\\) and \\(\\text{Al}\\) completely in exact dilute \\(\\text{H}_2\\text{SO}_4\\), releasing \\(0.3\\,\\text{mol}\\;\\text{H}_2\\). Find the mass of anhydrous sulfate salts obtained.'
        },
        given: {
          vi: '\\(m_{\\text{KL}}=11.2\\,\\text{g}\\), \\(n_{\\text{H}_2}=0.3\\,\\text{mol}\\). Theo bảo toàn H: \\(n_{\\text{H}_2\\text{SO}_4}=n_{\\text{H}_2}=0.3\\,\\text{mol}\\).',
          en: '\\(m_{\\text{metal}}=11.2\\,\\text{g}\\), \\(n_{\\text{H}_2}=0.3\\,\\text{mol}\\), and by H-conservation \\(n_{\\text{H}_2\\text{SO}_4}=0.3\\,\\text{mol}\\).'
        },
        solution: {
          vi: '1) Khối lượng \\(\\text{H}_2\\text{SO}_4\\) phản ứng: \\(0.3\\cdot 98=29.4\\,\\text{g}\\).<br>2) Khối lượng khí \\(\\text{H}_2\\) thoát ra: \\(0.3\\cdot 2=0.6\\,\\text{g}\\).<br>3) Theo bảo toàn khối lượng (\\(m_{\\text{KL}}+m_{\\text{axit}}=m_{\\text{muối}}+m_{\\text{H}_2}\\)):<br>\\(m_{\\text{muối}}=11.2+29.4-0.6=40.0\\,\\text{g}\\).',
          en: '1) Reacted acid mass: \\(0.3\\cdot 98=29.4\\,\\text{g}\\).<br>2) Released \\(\\text{H}_2\\) mass: \\(0.3\\cdot 2=0.6\\,\\text{g}\\).<br>3) By mass conservation (\\(m_{\\text{metal}}+m_{\\text{acid}}=m_{\\text{salt}}+m_{\\text{H}_2}\\)):<br>\\(m_{\\text{salt}}=11.2+29.4-0.6=40.0\\,\\text{g}\\).'
        },
        verification: {
          vi: 'Kiểm định trực tiếp gốc \\(\\text{SO}_4^{2-}\\): \\(m_{\\text{muối}}=m_{\\text{KL}}+96\\cdot n_{\\text{SO}_4}=11.2+96(0.3)=11.2+28.8=40.0\\,\\text{g}\\). (Lưu ý thêm: bài này thậm chí tìm ngược được hỗn hợp này không phải tùy ý: \\(56x+27y=11.2\\), nhưng bảo toàn khối lượng giải nhanh không cần tìm \\(x,y\\)!).',
          en: 'Cross-check via sulfate anion mass: \\(11.2+0.3(96)=11.2+28.8=40.0\\,\\text{g}\\).'
        }
      },
      whenNotToUse: {
        vi: 'Không áp dụng trực tiếp bảo toàn khối lượng lấy "khối lượng hỗn hợp muối sau cô cạn" bằng tổng khối lượng cho vào nếu dung dịch có chất dư dễ bay hơi (như \\(\\text{HCl}\\) dư bay hơi khi cô cạn), hoặc ngậm nước kết tinh chưa đuổi hết, hoặc kết tủa bị bỏ sót.',
        en: 'When evaporating a solution to dry salt, volatile excess acid (like HCl) escapes as vapor and water evaporates—do not add leftover HCl mass into dry salt mass!'
      },
      commonMistakes: {
        vi: 'Quên trừ khối lượng khí bay ra (hoặc cộng nhầm ngược dấu), hay dùng khối lượng dung dịch axit thay vì khối lượng chất tan nguyên chất \\(\\text{H}_2\\text{SO}_4\\) / \\(\\text{HCl}\\) khi tính muối khan.',
        en: 'Adding total aqueous acid solution mass (including water!) into dry anhydrous salt mass instead of pure acid solute mass.'
      },
      practice: [
        {
          id: 'cmass-p1',
          kind: 'recognition',
          question: {
            vi: 'Đốt cháy hoàn toàn \\(4.4\\,\\text{g}\\) một ankan tiêu tốn hết \\(16.0\\,\\text{g}\\) khí \\(\\text{O}_2\\), thu được \\(13.2\\,\\text{g}\\;\\text{CO}_2\\) và hơi nước. Tính khối lượng nước (\\(\\text{g}\\)) tạo thành.',
            en: 'Complete combustion of \\(4.4\\,\\text{g}\\) alkane consumes \\(16.0\\,\\text{g}\\;\\text{O}_2\\) and forms \\(13.2\\,\\text{g}\\;\\text{CO}_2\\) plus water. Find the mass (in \\(\\text{g}\\)) of water produced.'
          },
          answer: '7.2',
          accepted: ['7.2', '7,2'],
          hint: {
            vi: '\\(m_{\\text{ankan}}+m_{\\text{O}_2}=m_{\\text{CO}_2}+m_{\\text{H}_2\\text{O}}\\).',
            en: '\\(m_{\\text{alkane}}+m_{\\text{O}_2}=m_{\\text{CO}_2}+m_{\\text{H}_2\\text{O}}\\).'
          },
          explanation: {
            vi: '\\(m_{\\text{H}_2\\text{O}}=4.4+16.0-13.2=7.2\\,\\text{g}\\) (tương ứng \\(0.1\\,\\text{mol}\\;\\text{C}_3\\text{H}_8\\)).',
            en: '\\(m_{\\text{H}_2\\text{O}}=4.4+16.0-13.2=7.2\\,\\text{g}\\).'
          }
        },
        {
          id: 'cmass-p2',
          kind: 'application',
          question: {
            vi: 'Hòa tan hoàn toàn \\(10.4\\,\\text{g}\\) hỗn hợp các kim loại hoạt động bằng lượng vừa đủ dung dịch \\(\\text{HCl}\\) (hệ số H trong axit thành H2), thu được \\(0.4\\,\\text{mol}\\;\\text{H}_2\\) và dung dịch chỉ chứa các muối clorua. Cô cạn cẩn thận thu được bao nhiêu gam muối clorua khan (\\(\\text{H}=1,\\;\\text{Cl}=35.5\\))?',
            en: 'Dissolve \\(10.4\\,\\text{g}\\) of active metals completely with exact dilute \\(\\text{HCl}\\), producing \\(0.4\\,\\text{mol}\\;\\text{H}_2\\). Find the mass (\\(\\text{g}\\)) of dry chloride salts obtained (\\(\\text{H}=1,\\;\\text{Cl}=35.5\\)).'
          },
          answer: '38.8',
          accepted: ['38.8', '38,8'],
          hint: {
            vi: 'Bảo toàn H: \\(n_{\\text{HCl}}=2\\,n_{\\text{H}_2}=0.8\\,\\text{mol}\\). Áp dụng bảo toàn khối lượng (hoặc cộng \\(m_{\\text{Cl}^-}=0.8\\cdot 35.5\\)).',
            en: 'By H-conservation, \\(n_{\\text{HCl}}=2\\,n_{\\text{H}_2}=0.8\\,\\text{mol}\\); apply \\(m_{\\text{metal}}+m_{\\text{HCl}}-m_{\\text{H}_2}\\).'
          },
          explanation: {
            vi: '\\(n_{\\text{HCl}}=0.8\\,\\text{mol}\\implies m_{\\text{HCl}}=0.8\\cdot 36.5=29.2\\,\\text{g}\\), \\(m_{\\text{H}_2}=0.8\\,\\text{g}\\). Muối khan: \\(10.4+29.2-0.8=38.8\\,\\text{g}\\).',
            en: '\\(m_{\\text{salt}}=10.4+0.8(36.5)-0.4(2)=10.4+29.2-0.8=38.8\\,\\text{g}\\).'
          }
        }
      ],
      relatedEntryIds: ['chem-atom-conservation', 'chem-equivalent-paths', 'chem-mole-ratio'],
      relatedSimulationIds: ['balance', 'mole'],
      sources: [{ type: 'curriculum', label: { vi: 'Hóa học 8 & 10 — Định luật bảo toàn khối lượng', en: 'Grade 8–10 Chemistry — Law of Mass Conservation' } }],
      tree: [{ vi: 'Bảo toàn', en: 'Conservation' }, { vi: 'Khối lượng', en: 'Mass' }],
      addedOrder: 43,
      usefulScore: 99
    },

    {
      id: 'chem-atom-conservation',
      slug: 'chem-atom-conservation',
      subject: 'chemistry',
      topic: { vi: 'Các định luật bảo toàn', en: 'Conservation Laws' },
      grade: ['10', '11'],
      difficulty: 'intermediate',
      entryType: 'conservation-method',
      prerequisites: ['chem-mass-conservation'],
      estimatedMinutes: 8,
      title: {
        vi: 'Bảo toàn nguyên tố: xuyên thẳng chuỗi nhiều phản ứng không cần viết phương trình trung gian',
        en: 'Element (Atom) Conservation Shortcut Across Multi-Step Reaction Chains'
      },
      summary: {
        vi: 'Khi một nguyên tố đi từ chất đầu qua hàng loạt hợp chất trung gian mù mờ rồi tập trung hết về một sản phẩm cuối, tổng số mol nguyên tử nguyên tố đó ở đầu chuỗi BẰNG ĐÚNG tổng số mol nguyên tử nó ở cuối chuỗi!',
        en: 'When an element travels through messy unknown intermediates (like mixed iron oxides) into one final pure compound, its total atom moles at entry MUST equal its total atom moles at exit.'
      },
      formulas: [
        '\\sum x_i\\cdot n(\\text{chất đầu}_i)=\\sum y_j\\cdot n(\\text{sản phẩm cuối}_j)\\quad(\\text{với nguyên tố E có }x_i,y_j\\text{ nguyên tử})'
      ],
      problemSolved: {
        vi: 'Giải bài toán chuỗi 3–5 phản ứng song song hoặc nối tiếp (như kim loại \\(\\to\\) hỗn hợp 4 oxit \\(\\to\\) muối sắt (III), hay đốt hỗn hợp hiđrocacbon hấp thụ toàn bộ \\(\\text{CO}_2\\) vào kiềm dư) chỉ trong một dòng.',
        en: 'Solve multi-step chains (e.g., metal -> mixed oxide -> final nitrate salt, or hydrocarbon mix -> CO2 -> carbonate precipitate) without writing intermediate stoichiometry.'
      },
      recognitionClues: {
        vi: 'Đề bài tạo một hỗn hợp trung gian không xác định tỉ lệ (Fe, FeO, \\(\\text{Fe}_2\\text{O}_3\\), \\(\\text{Fe}_3\\text{O}_4\\)) rồi đem hòa tan hết vào axit dư để đẩy về duy nhất một muối cuối.',
        en: 'Unknown intermediate mixtures converge completely under an excess reagent into one clean final product carrying the conserved element.'
      },
      conditions: {
        vi: 'ĐIỀU KIỆN BẮT BUỘC: Toàn bộ 100% nguyên tử của nguyên tố đang xét từ nguồn đầu phải chuyển vào sản phẩm cuối đang đếm (tức KHÔNG BỊ RÒ RỈ sang sản phẩm phụ, kết tủa khác, hay bị mất đi vì lọc bỏ phần không tan / phản ứng không hết!). Ví dụ: nếu khí \\(\\text{CO}_2\\) sục vào kiềm tạo ĐỒNG THỜI \\(\\text{CaCO}_3\\) và \\(\\text{Ca(HCO}_3)_2\\) thì \\(n_{\\text{C}}=n_{\\text{CaCO}_3}+2\\,n_{\\text{Ca(HCO}_3)_2}\\), KHÔNG bằng riêng \\(n_{\\text{CaCO}_3}\\)!',
        en: '100% TRANSFER CONDITION: Every atom from the chosen source must end up exclusively in the counted final product(s)! If carbon splits between precipitate \\(\\text{CaCO}_3\\) AND soluble \\(\\text{Ca(HCO}_3)_2\\), you must sum BOTH pools; missing one breaks balance!'
      },
      intuition: {
        vi: 'Hãy tưởng tượng mỗi nguyên tử Fe được sơn một mã màu không phai. Dù qua bước trung gian nó chui vào \\(\\text{FeO}\\) hay \\(\\text{Fe}_3\\text{O}_4\\), cuối cùng mọi mã Fe đều chui gọn vào \\(\\text{Fe(NO}_3)_3\\) — đếm số chấm màu lúc đầu và lúc cuối nhất định bằng nhau.',
        en: 'Tag every Fe atom at the start: regardless of which transient oxide it briefly visits, counting tagged Fe atoms in the final salt gives the exact initial mole count.'
      },
      derivation: {
        vi: 'Bảo toàn nguyên tử qua từng phản ứng sơ cấp \\(k\\): \\(\\sum_{i} a_i n_{i}^{(k-1)}=\\sum_{j} b_j n_{j}^{(k)}\\). Lồng liên tiếp từ bước 1 đến bước cuối \\(M\\) cho tổng đầu bằng tổng cuối bất chấp đường đi trung gian.',
        en: 'Atom count invariance across each elementary step telescopes cleanly from initial state to final state regardless of branching pathways.'
      },
      workedExample: {
        problem: {
          vi: 'Để \\(11.2\\,\\text{g}\\) bột sắt (\\(\\text{Fe}=56\\)) ngoài không khí thu được hỗn hợp chất rắn \\(X\\) gồm \\(\\text{Fe},\\;\\text{FeO},\\;\\text{Fe}_2\\text{O}_3,\\;\\text{Fe}_3\\text{O}_4\\). Hòa tan hoàn toàn \\(X\\) trong lượng dư dung dịch \\(\\text{HNO}_3\\) đặc nóng thu được dung dịch chỉ chứa muối \\(\\text{Fe(NO}_3)_3\\) (\\(M=242\\)) và khí \\(\\text{NO}_2\\). Tính khối lượng muối khan thu được.',
          en: 'Expose \\(11.2\\,\\text{g}\\) iron (\\(M=56\\)) to air, forming mixed solid \\(X\\) (\\(\\text{Fe}, \\text{FeO}, \\text{Fe}_2\\text{O}_3, \\text{Fe}_3\\text{O}_4\\)). Dissolve \\(X\\) completely in excess hot conc. \\(\\text{HNO}_3\\) to form only \\(\\text{Fe(NO}_3)_3\\) (\\(M=242\\)) plus \\(\\text{NO}_2\\). Find anhydrous \\(\\text{Fe(NO}_3)_3\\) mass.'
        },
        given: {
          vi: '\\(n_{\\text{Fe ban đầu}}=\\frac{11.2}{56}=0.2\\,\\text{mol}\\). Toàn bộ sắt chuyển hết về duy nhất \\(\\text{Fe(NO}_3)_3\\).',
          en: 'Initial \\(n_{\\text{Fe}}=11.2/56=0.2\\,\\text{mol}\\), transferring completely into \\(\\text{Fe(NO}_3)_3\\).'
        },
        solution: {
          vi: 'Không cần biết tỷ lệ từng oxit trong \\(X\\) và không cần viết tới 4 phương trình oxi hóa – khử!<br>Bảo toàn nguyên tố Fe từ đầu tới cuối chuỗi:<br>\\(n_{\\text{Fe(NO}_3)_3} = n_{\\text{Fe}} = 0.2\\,\\text{mol}\\).<br>Khối lượng muối khan: \\(m = 0.2\\cdot 242 = 48.4\\,\\text{g}\\).',
          en: 'Bypassing all intermediate oxide ratios and four redox equations:<br>By Fe atom conservation from start to finish: \\(n_{\\text{Fe(NO}_3)_3}=n_{\\text{Fe}}=0.2\\,\\text{mol}\\).<br>Dry salt mass \\(=0.2\\cdot 242=48.4\\,\\text{g}\\).'
        },
        verification: {
          vi: 'Giả sử trường hợp cực đoan: 100% biến thành \\(\\text{Fe}_2\\text{O}_3\\) (\\(0.1\\,\\text{mol}\\)), hòa vào \\(\\text{HNO}_3\\) cho \\(2\\cdot 0.1=0.2\\,\\text{mol Fe(NO}_3)_3=48.4\\,\\text{g}\\). Nếu 0% oxi hóa (còn nguyên \\(0.2\\,\\text{mol Fe}\\)), vẫn cho \\(0.2\\,\\text{mol Fe(NO}_3)_3=48.4\\,\\text{g}\\).',
          en: 'Boundary check: whether 0% or 100% oxidized initially to \\(0.1\\,\\text{mol Fe}_2\\text{O}_3\\), final \\(\\text{Fe(NO}_3)_3\\) is identically \\(0.2\\,\\text{mol}=48.4\\,\\text{g}\\).'
        }
      },
      whenNotToUse: {
        vi: 'Không bảo toàn trực tiếp sang một sản phẩm khi sản phẩm có chứa thêm nguyên tố bị chia nhánh (như \\(\\text{N}\\) trong \\(\\text{HNO}_3\\) vừa đi vào muối nitrat vừa bay ra trong \\(\\text{NO}, \\text{NO}_2, \\text{N}_2\\text{O}\\)), hoặc khi phản ứng hòa tan dừng lại chưa hết kim loại dư.',
        en: 'Never balance nitrogen into the salt alone when \\(\\text{HNO}_3\\) also emits \\(\\text{NO}/\\text{NO}_2\\) gas (sum salt nitrate + gas N!), and never apply if leftover unreacted solid was filtered away.'
      },
      commonMistakes: {
        vi: 'Quên nhân hệ số chỉ số nguyên tử trong phân tử (ví dụ trong \\(\\text{Fe}_2\\text{O}_3\\) hay \\(\\text{Al}_2(\\text{SO}_4)_3\\) phải lấy \\(2\\cdot n_{\\text{Fe}_2\\text{O}_3}\\)), hoặc quên nhánh phụ chứa cùng nguyên tố.',
        en: 'Forgetting stoichiometry subscripts like \\(2\\times n_{\\text{Fe}_2\\text{O}_3}\\) or missing soluble side-products.'
      },
      practice: [
        {
          id: 'catom-p1',
          kind: 'recognition',
          question: {
            vi: 'Đốt \\(5.6\\,\\text{g}\\) sắt (\\(\\text{Fe}=56\\)) trong oxi dư thiếu lẫn lộn được hỗn hợp oxit và sắt dư, sau đó hòa tan hoàn toàn vào dung dịch \\(\\text{HNO}_3\\) dư thu được muối duy nhất \\(\\text{Fe(NO}_3)_3\\) (\\(M=242\\)). Tính khối lượng muối \\(\\text{Fe(NO}_3)_3\\) khan thu được (\\(\\text{g}\\)).',
            en: 'Partially oxidize \\(5.6\\,\\text{g}\\) iron (\\(M=56\\)), then dissolve everything completely in excess \\(\\text{HNO}_3\\) to form solely \\(\\text{Fe(NO}_3)_3\\) (\\(M=242\\)). Find the mass (in \\(\\text{g}\\)) of dry \\(\\text{Fe(NO}_3)_3\\).'
          },
          answer: '24.2',
          accepted: ['24.2', '24,2'],
          hint: {
            vi: '\\(n_{\\text{Fe(NO}_3)_3}=n_{\\text{Fe}}=5.6/56\\).',
            en: '\\(n_{\\text{Fe(NO}_3)_3}=n_{\\text{Fe}}=5.6/56\\).'
          },
          explanation: {
            vi: '\\(n_{\\text{Fe}}=0.1\\,\\text{mol}\\implies m_{\\text{Fe(NO}_3)_3}=0.1\\cdot 242=24.2\\,\\text{g}\\).',
            en: '\\(0.1\\cdot 242=24.2\\,\\text{g}\\).'
          }
        },
        {
          id: 'catom-p2',
          kind: 'application',
          question: {
            vi: 'Đốt cháy hoàn toàn \\(0.2\\,\\text{mol}\\) hỗn hợp khí \\(\\text{CH}_4,\\;\\text{C}_2\\text{H}_6,\\;\\text{C}_3\\text{H}_8\\) thu được \\(0.45\\,\\text{mol}\\;\\text{CO}_2\\). Sục toàn bộ lượng \\(\\text{CO}_2\\) đó vào dung dịch \\(\\text{Ca(OH)}_2\\) DƯ thu được bao nhiêu gam kết tủa trắng \\(\\text{CaCO}_3\\) (\\(\\text{Ca}=40,\\;\\text{C}=12,\\;\\text{O}=16\\))?',
            en: 'Combustion of \\(0.2\\,\\text{mol}\\) alkane mix produces \\(0.45\\,\\text{mol}\\;\\text{CO}_2\\). Absorbing all \\(\\text{CO}_2\\) into EXCESS \\(\\text{Ca(OH)}_2\\) yields how many grams of \\(\\text{CaCO}_3\\) (\\(M=100\\))?'
          },
          answer: '45',
          accepted: ['45'],
          hint: {
            vi: 'Vì \\(\\text{Ca(OH)}_2\\) dư nên mọi nguyên tử C trong \\(\\text{CO}_2\\) tạo hoàn toàn \\(\\text{CaCO}_3\\) (không tạo muối axit).',
            en: 'Excess \\(\\text{Ca(OH)}_2\\) forces 100% of C atoms into \\(\\text{CaCO}_3\\) precipitate.'
          },
          explanation: {
            vi: 'Bảo toàn C: \\(n_{\\text{CaCO}_3}=n_{\\text{CO}_2}=0.45\\,\\text{mol}\\implies m=0.45\\cdot 100=45\\,\\text{g}\\).',
            en: 'C-conservation gives \\(n_{\\text{CaCO}_3}=0.45\\,\\text{mol}\\implies 45\\,\\text{g}\\).'
          }
        }
      ],
      relatedEntryIds: ['chem-mass-conservation', 'chem-electron-conservation', 'chem-equivalent-paths'],
      relatedSimulationIds: ['balance', 'mole', 'reaction'],
      sources: [{ type: 'curriculum', label: { vi: 'Hóa học 10 — Phương pháp bảo toàn nguyên tố', en: 'Grade 10 Chemistry — Element Conservation' } }],
      tree: [{ vi: 'Bảo toàn', en: 'Conservation' }, { vi: 'Nguyên tố', en: 'Atoms' }],
      addedOrder: 44,
      usefulScore: 99
    },

    {
      id: 'chem-electron-conservation',
      slug: 'chem-electron-conservation',
      subject: 'chemistry',
      topic: { vi: 'Phản ứng Oxi hóa – Khử', en: 'Redox Reactions' },
      grade: ['10'],
      difficulty: 'intermediate',
      entryType: 'conservation-method',
      prerequisites: ['chem-atom-conservation'],
      estimatedMinutes: 9,
      title: {
        vi: 'Bảo toàn electron: so sánh thẳng trạng thái ĐẦU và CUỐI bỏ qua oxi trung gian',
        en: 'Electron Conservation Across Multi-Stage Redox Chains'
      },
      summary: {
        vi: 'Trong mọi chuỗi phản ứng oxi hóa – khử, tổng mol electron các chất khử nhường ra luôn đúng bằng tổng mol electron các chất oxi hóa thu vào — chỉ cần đối chiếu số oxi hóa ĐẦU và CUỐI!',
        en: 'Across any redox sequence, total moles of electrons lost by reducing agents equal total moles gained by oxidizing agents—tracking ONLY initial and final oxidation states.'
      },
      formulas: [
        '\\sum n_{e\\text{ nhường}} = \\sum n_{e\\text{ nhận}}',
        '\\text{Ví dụ Fe}\\to \\text{oxit}\\xrightarrow{\\text{HNO}_3\\text{ dư}}\\text{Fe}^{3+}+\\text{NO}:\\quad 3\\,n_{\\text{Fe}} = 2\\,n_{\\text{O trong oxit}} + 3\\,n_{\\text{NO}}'
      ],
      problemSolved: {
        vi: 'Tính khí sinh ra khi hỗn hợp kim loại tan trong axit oxi hóa mạnh (\\(\\text{HNO}_3, \\text{H}_2\\text{SO}_4\\) đặc), hoặc tìm lượng oxi trung gian trong bài toán hai giai đoạn "đốt kim loại ngoài không khí rồi hòa axit".',
        en: 'Solve multi-metal + oxidizing acid problems and two-step air-oxidation + acid-dissolution chains without balancing full equations.'
      },
      recognitionClues: {
        vi: 'Đề có sự thay đổi số oxi hóa (kim loại lên muối, \\(\\text{N}^{+5}\\) xuống \\(\\text{NO}, \\text{NO}_2, \\text{N}_2\\)), đặc biệt khi có bước trung gian tạo hỗn hợp nhiều oxit.',
        en: 'Oxidation numbers shift between metals, \\(\\text{O}_2\\), and nitrogen oxides (\\(\\text{NO}, \\text{NO}_2, \\text{N}_2\\)), especially across intermediate oxide mixtures.'
      },
      conditions: {
        vi: 'PHẢI kiểm tra hai điều kiện: (1) Đếm ĐỦ mọi sản phẩm khử hoặc oxi hóa (ví dụ Mg, Zn tác dụng \\(\\text{HNO}_3\\) rất hay sinh thêm muối \\(\\text{NH}_4\\text{NO}_3\\) ẩn trong dung dịch — nếu bỏ sót \\(8e\\) của \\(\\text{NH}_4^+\\) kết quả sẽ sai!); (2) Xác định ĐÚNG số oxi hóa cuối cùng (Fe dư phản ứng tiếp với \\(\\text{Fe}^{3+}\\) tạo \\(\\text{Fe}^{2+}\\), chỉ cho \\(2e\\) chứ không phải \\(3e\\)!).',
        en: 'COMPLETE INVENTORY GATE: You must include EVERY oxidized and reduced product—watch out for hidden dissolved \\(\\text{NH}_4\\text{NO}_3\\) (8e per mole!) with active metals like Mg/Zn in \\(\\text{HNO}_3\\), and confirm whether Fe ends at \\(\\text{Fe}^{3+}\\) (acid excess) or \\(\\text{Fe}^{2+}\\) (Fe excess).'
      },
      intuition: {
        vi: 'Electron giống như tiền mặt chuyển tay giữa người cho (chất khử) và người nhận (chất oxi hóa). Dù chạy qua ba lần trao đổi trung gian, không đồng tiền nào tự sinh ra hay biến mất: tổng chi tiêu cuối cùng luôn bằng tổng tiền đã đưa ra.',
        en: 'Electrons behave like cash conserved inside a closed ledger: no matter how many intermediate oxidation states form temporarily, final electrons donated equal final electrons accepted.'
      },
      derivation: {
        vi: 'Cộng hai bán phản ứng nhường \\(e\\) (\\(\\text{M}\\to \\text{M}^{n+}+ne^-\\)) và nhận \\(e\\) (\\(\\text{X}+me^-\\to \\text{Y}\\)): bảo toàn điện tích ròng đòi hỏi tổng đại số điện tích tự do không đổi, tức \\(\\sum n_{e\\text{ nhường}}=\\sum n_{e\\text{ nhận}}\\).',
        en: 'Summing oxidation and reduction half-reactions requires zero net uncompensated free electrons, equating total donated and accepted electron moles.'
      },
      workedExample: {
        problem: {
          vi: 'Hòa tan hoàn toàn hỗn hợp gồm \\(0.20\\,\\text{mol Al}\\) và \\(0.15\\,\\text{mol Cu}\\) bằng lượng dư dung dịch \\(\\text{HNO}_3\\) loãng thu được sản phẩm khử DUY NHẤT là khí \\(\\text{NO}\\). Tính số mol \\(\\text{NO}\\) thu được.',
          en: 'Dissolve \\(0.20\\,\\text{mol Al}\\) and \\(0.15\\,\\text{mol Cu}\\) completely in excess dilute \\(\\text{HNO}_3\\), yielding \\(\\text{NO}\\) as the SOLE reduction product. Find moles of \\(\\text{NO}\\) formed.'
        },
        given: {
          vi: '\\(\\text{Al}^0\\to\\text{Al}^{+3}+3e\\); \\(\\text{Cu}^0\\to\\text{Cu}^{+2}+2e\\); \\(\\text{N}^{+5}+3e\\to\\text{N}^{+2}(\\text{NO})\\).',
          en: 'Half-reactions: \\(\\text{Al}\\to\\text{Al}^{3+}+3e^-\\), \\(\\text{Cu}\\to\\text{Cu}^{2+}+2e^-\\), \\(\\text{N}^{+5}+3e^-\\to\\text{NO}\\).'
        },
        solution: {
          vi: 'Tổng mol electron hai kim loại nhường:<br>\\(n_{e\\text{ nhường}}=3\\,n_{\\text{Al}}+2\\,n_{\\text{Cu}}=3(0.20)+2(0.15)=0.60+0.30=0.90\\,\\text{mol}\\).<br>Do \\(\\text{NO}\\) là sản phẩm khử duy nhất, bảo toàn electron:<br>\\(3\\,n_{\\text{NO}}=0.90\\implies n_{\\text{NO}}=0.30\\,\\text{mol}\\).',
          en: 'Total electrons donated: \\(3(0.20)+2(0.15)=0.60+0.30=0.90\\,\\text{mol}\\).<br>Equating to electrons gained by \\(\\text{NO}\\): \\(3\\,n_{\\text{NO}}=0.90\\implies n_{\\text{NO}}=0.30\\,\\text{mol}\\).'
        },
        verification: {
          vi: 'Viết tách từng phương trình kiểm tra: \\(\\text{Al}+4\\text{HNO}_3\\to\\text{Al(NO}_3)_3+\\text{NO}+2\\text{H}_2\\text{O}\\) cho \\(0.20\\,\\text{mol NO}\\); \\(3\\text{Cu}+8\\text{HNO}_3\\to\\dots+2\\text{NO}\\) cho \\(\\frac{2}{3}(0.15)=0.10\\,\\text{mol NO}\\). Tổng \\(0.20+0.10=0.30\\,\\text{mol}\\).',
          en: 'Balanced equations check: Al produces \\(0.20\\,\\text{mol NO}\\) and Cu produces \\(\\frac{2}{3}(0.15)=0.10\\,\\text{mol NO}\\), totaling \\(0.30\\,\\text{mol}\\).'
        }
      },
      whenNotToUse: {
        vi: 'Không áp dụng công thức đơn sản phẩm nếu đề KHÔNG khẳng định "sản phẩm khử duy nhất" (phải thử cân bằng thêm \\(\\text{NH}_4\\text{NO}_3\\) nếu dữ kiện khí hụt electron), và nhớ hai nguyên tử trong \\(\\text{O}_2\\) nhận \\(4e\\) (một nguyên tử O nhận \\(2e\\)) còn \\(\\text{N}_2\\) nhận tới \\(10e\\) từ \\(\\text{N}^{+5}\\)!',
        en: 'Do not assume a single gas is the sole reduction product unless explicitly guaranteed (test for \\(\\text{NH}_4\\text{NO}_3\\)!), and count electrons PER MOLECULE accurately (\\(\\text{O}_2\\to 2\\text{O}^{2-}\\) takes \\(4e^-\\); \\(2\\text{NO}_3^-\\to\\text{N}_2\\) takes \\(10e^-\\)).'
      },
      commonMistakes: {
        vi: 'Quên nhân \\(2\\) nguyên tử trong phân tử \\(\\text{N}_2, \\text{O}_2\\) (ví dụ viết nhầm \\(\\text{O}_2\\) nhận \\(2e\\) hoặc \\(\\text{N}_2\\) nhận \\(5e\\)!), hoặc cộng sai số oxi hóa của Fe khi Fe còn dư.',
        en: 'Taking 2 electrons per \\(\\text{O}_2\\) (actual: 4!) or 5 per \\(\\text{N}_2\\) (actual: 10!).'
      },
      practice: [
        {
          id: 'cele-p1',
          kind: 'recognition',
          question: {
            vi: 'Hòa tan hết \\(0.12\\,\\text{mol Mg}\\) trong dung dịch \\(\\text{HNO}_3\\) loãng thu được sản phẩm khử DUY NHẤT là khí \\(\\text{N}_2\\) (\\(2\\text{N}^{+5}+10e\\to\\text{N}_2\\)). Tính số mol khí \\(\\text{N}_2\\) thoát ra.',
            en: 'Dissolve \\(0.12\\,\\text{mol Mg}\\) completely in dilute \\(\\text{HNO}_3\\), forming \\(\\text{N}_2\\) as the SOLE reduction product. How many moles of \\(\\text{N}_2\\) gas are evolved?'
          },
          answer: '0.024',
          accepted: ['0.024', '0,024', '3/125'],
          hint: {
            vi: '\\(2\\,n_{\\text{Mg}}=10\\,n_{\\text{N}_2}\\).',
            en: '\\(2\\,n_{\\text{Mg}}=10\\,n_{\\text{N}_2}\\).'
          },
          explanation: {
            vi: '\\(2(0.12)=10\\,n_{\\text{N}_2}\\implies n_{\\text{N}_2}=\\frac{0.24}{10}=0.024\\,\\text{mol}\\).',
            en: '\\(n_{\\text{N}_2}=0.24/10=0.024\\,\\text{mol}\\).'
          }
        },
        {
          id: 'cele-p2',
          kind: 'application',
          question: {
            vi: 'Đốt cháy \\(0.18\\,\\text{mol Fe}\\) trong lượng thiếu khí \\(\\text{O}_2\\) được hỗn hợp rắn \\(X\\), rồi hòa tan hoàn toàn \\(X\\) vào dung dịch \\(\\text{HNO}_3\\) đặc nóng dư thu được \\(\\text{Fe(NO}_3)_3\\) và \\(0.14\\,\\text{mol}\\;\\text{NO}_2\\) (sản phẩm khử duy nhất của nitơ). Tính số mol khí \\(\\text{O}_2\\) đã tham gia ở bước đốt đầu tiên.',
            en: 'Burn \\(0.18\\,\\text{mol Fe}\\) partially in \\(\\text{O}_2\\) to solid mixture \\(X\\), then dissolve \\(X\\) completely in excess hot conc. \\(\\text{HNO}_3\\) forming \\(\\text{Fe}^{3+}\\) and \\(0.14\\,\\text{mol NO}_2\\) (sole N product). Find moles of \\(\\text{O}_2\\) gas consumed in the initial burn.'
          },
          answer: '0.1',
          accepted: ['0.1', '0,1', '0.10', '1/10'],
          hint: {
            vi: 'Cả chuỗi: \\(\\text{Fe}\\) nhường \\(3e\\), còn \\(\\text{O}_2\\) nhận \\(4e\\) và \\(\\text{NO}_2\\) nhận \\(1e\\): \\(3\\,n_{\\text{Fe}}=4\\,n_{\\text{O}_2}+1\\,n_{\\text{NO}_2}\\).',
            en: 'Across the whole chain: \\(3\\,n_{\\text{Fe}}=4\\,n_{\\text{O}_2}+1\\,n_{\\text{NO}_2}\\).'
          },
          explanation: {
            vi: '\\(3(0.18)=4\\,n_{\\text{O}_2}+0.14\\iff 0.54-0.14=4\\,n_{\\text{O}_2}\\iff 4\\,n_{\\text{O}_2}=0.40\\implies n_{\\text{O}_2}=0.1\\,\\text{mol}\\).',
            en: '\\(0.54=4\\,n_{\\text{O}_2}+0.14\\implies n_{\\text{O}_2}=0.40/4=0.1\\,\\text{mol}\\).'
          }
        }
      ],
      relatedEntryIds: ['chem-atom-conservation', 'chem-mass-conservation'],
      relatedSimulationIds: ['atom', 'econfig', 'reaction'],
      sources: [{ type: 'curriculum', label: { vi: 'Hóa học 10 — Phản ứng oxi hóa khử & bảo toàn electron', en: 'Grade 10 Chemistry — Electron Conservation' } }],
      tree: [{ vi: 'Oxi hóa khử', en: 'Redox' }, { vi: 'Bảo toàn e', en: 'e-Balance' }],
      addedOrder: 45,
      usefulScore: 99
    },

    {
      id: 'chem-mole-mass-particles',
      slug: 'chem-mole-mass-particles',
      subject: 'chemistry',
      topic: { vi: 'Mol & Số lượng hạt', en: 'Moles & Particle Counting' },
      grade: ['8', '10'],
      difficulty: 'foundation',
      entryType: 'calculation-method',
      prerequisites: [],
      estimatedMinutes: 6,
      title: {
        vi: 'Cầu nối Mol – Khối lượng – Số hạt Avogadro (tách bạch Phân tử vs Nguyên tử)',
        en: 'Mass–Mole–Particle Bridge (Molecule Count vs Constituent Atom Count)'
      },
      summary: {
        vi: 'Mọi bài chuyển đổi qua lại giữa gam, mol và số lượng hạt vi mô đều bắc qua trung tâm \\(n\\) mol — nhưng phải kiểm tra kỹ câu hỏi đếm số PHÂN TỬ hay tổng số NGUYÊN TỬ thành phần bên trong!',
        en: 'Convert effortlessly between grams, moles, and microscopic counts through mole hub \\(n\\), carefully checking whether the target is whole MOLECULES or constituent ATOMS.'
      },
      formulas: [
        'n=\\frac{m}{M}=\\frac{N_{\\text{hạt}}}{N_A}\\quad(N_A\\approx 6.022\\times 10^{23}\\text{ mol}^{-1})',
        'N_{\\text{nguyên tử nguyên tố }X}=(\\text{chỉ số }X\\text{ trong công thức})\\cdot n_{\\text{chất}}\\cdot N_A'
      ],
      problemSolved: {
        vi: 'Quy đổi chính xác giữa khối lượng (\\(\\text{g}\\)), số mol, và số phân tử hoặc số nguyên tử của từng nguyên tố trong một hợp chất.',
        en: 'Interconvert sample mass, substance moles, molecule count, and individual constituent atom moles cleanly.'
      },
      recognitionClues: {
        vi: 'Đề cho khối lượng \\(m\\) (hoặc số hạt \\(10^{23}\\)) của một hợp chất nhiều nguyên tử (như \\(\\text{H}_2\\text{SO}_4, \\text{NH}_3, \\text{Ca}_3(\\text{PO}_4)_2\\)) và hỏi số nguyên tử của riêng nguyên tố \\(H\\) hoặc \\(O\\).',
        en: 'Mass or particle count of a polyatomic compound asking specifically for moles or counts of one constituent atom (like H or O).'
      },
      conditions: {
        vi: 'Luôn xác định rõ loại hạt được đếm (nguyên tử tự do, phân tử, ion hay công thức đơn vị). Với phân tử \\(\\text{H}_2\\text{SO}_4\\), \\(1\\,\\text{mol}\\) chứa \\(6.022\\times 10^{23}\\) phân tử nhưng tới \\(2\\,\\text{mol H}\\), \\(1\\,\\text{mol S}\\), \\(4\\,\\text{mol O}\\) (tổng cộng \\(7\\,\\text{mol}\\) nguyên tử!).',
        en: 'Always distinguish molecular moles from atomic moles: \\(1\\,\\text{mol}\\;\\text{H}_2\\text{SO}_4\\) holds \\(N_A\\) molecules, yet contains \\(2\\,\\text{mol}\\) H atoms, \\(4\\,\\text{mol}\\) O atoms, and \\(7\\,\\text{mol}\\) total atoms.'
      },
      intuition: {
        vi: 'Mol giống như đơn vị "tá trứng": một tá hộp bánh (mỗi hộp 6 cái) có 12 hộp nhưng chứa tới \\(12\\times 6=72\\) chiếc bánh bên trong. Số hộp là mol phân tử; số bánh bên trong là mol nguyên tử!',
        en: 'A mole acts like a chemist\'s dozen: 1 mole of \\(\\text{NH}_3\\) packs contains \\(N_A\\) packs, holding \\(3 N_A\\) hydrogen atoms inside.'
      },
      derivation: {
        vi: 'Theo định nghĩa SI của mol: \\(1\\,\\text{mol}\\) chứa đúng \\(N_A=6.02214076\\times 10^{23}\\) thực thể cơ bản, và khối lượng mol \\(M\\) (\\(\\text{g/mol}\\)) có trị số bằng khối lượng phân tử/nguyên tử tính theo amu (\\(\\text{Da}\\)), cho ngay \\(m=n\\cdot M\\).',
        en: 'By SI definition, 1 mole equals \\(6.022\\times 10^{23}\\) elementary entities while molar mass \\(M\\) in \\(\\text{g/mol}\\) matches molecular weight in daltons.'
      },
      workedExample: {
        problem: {
          vi: 'Trong \\(9.8\\,\\text{g}\\;\\text{H}_2\\text{SO}_4\\) (\\(M=98\\)) có bao nhiêu phân tử \\(\\text{H}_2\\text{SO}_4\\), bao nhiêu mol nguyên tử oxi và bao nhiêu nguyên tử oxi?',
          en: 'In \\(9.8\\,\\text{g}\\;\\text{H}_2\\text{SO}_4\\) (\\(M=98\\)), how many molecules of \\(\\text{H}_2\\text{SO}_4\\), moles of O atoms, and individual O atoms are present?'
        },
        given: {
          vi: '\\(m=9.8\\,\\text{g}\\), \\(M=98\\,\\text{g/mol}\\), chỉ số \\(\\text{O}=4\\).',
          en: '\\(m=9.8\\,\\text{g}\\), \\(M=98\\,\\text{g/mol}\\), 4 O atoms per molecule.'
        },
        solution: {
          vi: '1) Số mol phân tử \\(\\text{H}_2\\text{SO}_4\\): \\(n=\\frac{9.8}{98}=0.1\\,\\text{mol}\\implies 0.1\\cdot 6.022\\times 10^{23}=6.022\\times 10^{22}\\) phân tử.<br>2) Vì mỗi phân tử có 4 nguyên tử O: \\(n_{\\text{O}}=4\\cdot 0.1=0.4\\,\\text{mol}\\) nguyên tử O.<br>3) Số nguyên tử O: \\(N_{\\text{O}}=0.4\\cdot 6.022\\times 10^{23}\\approx 2.409\\times 10^{23}\\) nguyên tử O.',
          en: '1) Molecule moles \\(=9.8/98=0.1\\,\\text{mol}=6.022\\times 10^{22}\\) molecules.<br>2) O atom moles \\(=4\\cdot 0.1=0.4\\,\\text{mol}\\).<br>3) Individual O atoms \\(=0.4\\cdot 6.022\\times 10^{23}\\approx 2.409\\times 10^{23}\\).'
        },
        verification: {
          vi: 'Khối lượng riêng của oxi là \\(0.4\\cdot 16=6.4\\,\\text{g}\\), hiđro là \\(0.2\\cdot 1=0.2\\,\\text{g}\\), lưu huỳnh là \\(0.1\\cdot 32=3.2\\,\\text{g}\\); cộng lại \\(6.4+0.2+3.2=9.8\\,\\text{g}\\).',
          en: 'Component mass check: O \\(6.4\\,\\text{g}\\) + H \\(0.2\\,\\text{g}\\) + S \\(3.2\\,\\text{g}=9.8\\,\\text{g}\\).'
        }
      },
      whenNotToUse: {
        vi: 'Không thay trực tiếp số mol phân tử trả lời câu hỏi về số nguyên tử khi chỉ số nguyên tố khác 1, và không nhầm khối lượng \\(\\text{mg}\\) hay \\(\\text{kg}\\) thành \\(\\text{g}\\) khi chia cho \\(M\\).',
        en: 'Never skip converting kg or mg to grams before dividing by molar mass in \\(\\text{g/mol}\\), and never equate molecule moles with constituent atom moles when subscripts exceed 1.'
      },
      commonMistakes: {
        vi: 'Nhầm chia ngược \\(M/m\\), hoặc quên nhân \\(2\\) cho số nguyên tử trong các đơn chất hai nguyên tử như \\(\\text{H}_2,\\;\\text{O}_2,\\;\\text{N}_2\\).',
        en: 'Computing \\(M/m\\) instead of \\(m/M\\), or forgetting diatomics \\(\\text{H}_2,\\text{O}_2\\) have 2 atoms per molecule.'
      },
      practice: [
        {
          id: 'cmol-p1',
          kind: 'recognition',
          question: {
            vi: 'Tính khối lượng (theo gam) của \\(0.25\\,\\text{mol}\\) canxi cacbonat \\(\\text{CaCO}_3\\) (\\(\\text{Ca}=40,\\;\\text{C}=12,\\;\\text{O}=16\\)).',
            en: 'Calculate the mass (in grams) of \\(0.25\\,\\text{mol}\\;\\text{CaCO}_3\\) (\\(\\text{Ca}=40,\\;\\text{C}=12,\\;\\text{O}=16\\)).'
          },
          answer: '25',
          accepted: ['25'],
          hint: {
            vi: 'Tính phân tử khối \\(M_{\\text{CaCO}_3}=40+12+3\\cdot 16=100\\).',
            en: 'Molar mass \\(M=40+12+48=100\\,\\text{g/mol}\\).'
          },
          explanation: {
            vi: '\\(m=0.25\\cdot 100=25\\,\\text{g}\\).',
            en: '\\(m=0.25\\cdot 100=25\\,\\text{g}\\).'
          }
        },
        {
          id: 'cmol-p2',
          kind: 'application',
          question: {
            vi: 'Trong \\(34\\,\\text{g}\\) khí amoniac \\(\\text{NH}_3\\) (\\(\\text{N}=14,\\;\\text{H}=1\\)) chứa tổng cộng bao nhiêu MOL NGUYÊN TỬ hiđro (\\(\\text{H}\\))?',
            en: 'How many MOLES of HYDROGEN ATOMS (\\(\\text{H}\\)) are contained in \\(34\\,\\text{g}\\) of ammonia \\(\\text{NH}_3\\) (\\(\\text{N}=14,\\;\\text{H}=1\\))?'
          },
          answer: '6',
          accepted: ['6'],
          hint: {
            vi: 'Tìm số mol phân tử \\(\\text{NH}_3\\) trước (\\(34/17\\)), rồi nhân với \\(3\\) nguyên tử H trong mỗi phân tử.',
            en: 'Find moles of \\(\\text{NH}_3\\) first (\\(34/17\\)), then multiply by \\(3\\) H atoms per molecule.'
          },
          explanation: {
            vi: '\\(n_{\\text{NH}_3}=\\frac{34}{17}=2\\,\\text{mol}\\implies n_{\\text{H}}=3\\cdot 2=6\\,\\text{mol}\\) nguyên tử H.',
            en: '\\(n_{\\text{NH}_3}=2\\,\\text{mol}\\implies n_{\\text{H}}=3\\cdot 2=6\\,\\text{mol}\\) H atoms.'
          }
        }
      ],
      relatedEntryIds: ['chem-mole-ratio', 'chem-gas-conditions'],
      relatedSimulationIds: ['mole', 'atom'],
      sources: [{ type: 'curriculum', label: { vi: 'Hóa học 8 & 10 — Khái niệm Mol, Khối lượng mol & Số Avogadro', en: 'Grade 8–10 Chemistry — Moles & Avogadro Number' } }],
      tree: [{ vi: 'Định lượng cơ bản', en: 'Quantities' }, { vi: 'Mol & Avogadro', en: 'Mole Hub' }],
      addedOrder: 46,
      usefulScore: 95
    },

    {
      id: 'chem-dilution',
      slug: 'chem-dilution',
      subject: 'chemistry',
      topic: { vi: 'Dung dịch & Nồng độ', en: 'Solutions & Concentration' },
      grade: ['8', '10'],
      difficulty: 'foundation',
      entryType: 'formula',
      prerequisites: ['chem-mole-mass-particles'],
      estimatedMinutes: 7,
      title: {
        vi: 'Công thức pha loãng \\(C_1 V_1 = C_2 V_2\\) (và điều kiện tuyệt đối KHÔNG phản ứng)',
        en: 'Dilution Law \\(C_1 V_1 = C_2 V_2\\) & Non-Reaction Assumptions'
      },
      summary: {
        vi: 'Khi chỉ thêm nước nguyên chất vào dung dịch loãng (không có phản ứng hóa học hay kết tủa), số mol chất tan bảo toàn nguyên vẹn nên \\(C_1V_1=C_2V_2\\) — và nhớ lấy \\(V_2-V_1\\) nếu đề hỏi thể tích nước cần thêm!',
        en: 'Adding pure solvent preserves dissolved solute moles (\\(n_1=n_2\\)), giving \\(C_1 V_1 = C_2 V_2\\) for dilute solutions—and remember water added equals \\(V_2 - V_1\\), not \\(V_2\\)!'
      },
      formulas: [
        'C_1 V_1 = C_2 V_2\\qquad(\\text{cùng đơn vị thể tích và nồng độ mol }C_M)',
        'V_{\\text{nước thêm vào}} \\approx V_2 - V_1\\quad(\\text{với giả thiết cộng thể tích})'
      ],
      problemSolved: {
        vi: 'Tính nồng độ mol mới sau khi pha loãng bằng nước, hoặc tính lượng nước cần chêm thêm để hạ nồng độ xuống mức mong muốn.',
        en: 'Calculate post-dilution molarity or the exact volume of pure water needed to dilute a stock solution.'
      },
      recognitionClues: {
        vi: 'Đề nói "thêm nước vào dung dịch", "pha loãng từ nồng độ cao xuống thấp" cùng một chất tan duy nhất (ví dụ \\(\\text{HCl}\\) loãng thêm nước).',
        en: 'Adding pure water/solvent to a single-solute stock solution to reduce molarity.'
      },
      conditions: {
        vi: 'BA ĐIỀU KIỆN BẮT BUỘC:<br>1) KHÔNG CÓ PHẢN ỨNG HÓA HỌC làm đổi số mol chất tan (cấm dùng \\(C_1V_1=C_2V_2\\) khi trộn HCl với NaOH hoặc cho \\(\\text{SO}_3\\) vào nước!).<br>2) Nồng độ \\(C\\) phải tính theo THỂ TÍCH (mol/L hay g/L) nếu ghép với thể tích \\(V\\) — nếu dùng nồng độ PHẦN TRĂM KHỐI LƯỢNG \\(C\\%\\) thì công thức là \\(m_{\\text{dd1}}C_1 = m_{\\text{dd2}}C_2\\) (khối lượng, KHÔNG phải \\(V\\)!).<br>3) Giả định thể tích sau pha xấp xỉ tổng thể tích (đúng tốt cho dung dịch loãng; khi pha axit đặc cực đậm đặc như \\(\\text{H}_2\\text{SO}_4\\) 98% có sự co thể tích nhẹ và tỏa nhiệt mạnh).',
        en: 'THREE REQUIRED ASSUMPTIONS:<br>1) ZERO chemical reaction alters solute moles (invalid when mixing acid + base or reacting \\(\\text{SO}_3\\) with water!).<br>2) Concentration paired with volume \\(V\\) must be volumetric (e.g., molarity); mass percent \\(C\\%\\) pairs with MASS (\\(m_1 C_1=m_2 C_2\\)).<br>3) Dilute aqueous volume additivity holds closely (concentrated acid dilutions contract slightly and require caution).'
      },
      intuition: {
        vi: 'Trong cốc nước đường có đúng 100 viên đường (số mol). Chế thêm nước chỉ làm cốc đầy lên (\\(V\\) tăng) chứ không thêm hay bớt một viên đường nào, nên độ ngọt \\(C=n/V\\) giảm tỉ lệ nghịch với \\(V\\).',
        en: 'Adding water expands the cup volume without creating or removing a single dissolved solute molecule—so concentration drops inversely with total volume.'
      },
      derivation: {
        vi: 'Vì không thêm/bớt chất tan và không xảy ra phản ứng: \\(n_{\\text{trước}}=n_{\\text{sau}}\\iff C_{M1}V_1=C_{M2}V_2\\).',
        en: 'Conservation of unchanged solute moles before and after dilution gives \\(n_1=C_1 V_1 = C_2 V_2 = n_2\\).'
      },
      workedExample: {
        problem: {
          vi: 'Cần thêm bao nhiêu ml nước nguyên chất vào \\(200\\,\\text{mL}\\) dung dịch \\(\\text{HCl}\\;2.0\\text{ M}\\) để thu được dung dịch \\(\\text{HCl}\\;0.5\\text{ M}\\) (giả sử thể tích pha loãng cộng dồn được)?',
          en: 'How many milliliters of pure water should be ADDED to \\(200\\,\\text{mL}\\) of \\(2.0\\text{ M HCl}\\) to obtain \\(0.5\\text{ M HCl}\\) (assuming additive volumes)?'
        },
        given: {
          vi: '\\(C_1=2.0\\text{ M}\\), \\(V_1=200\\,\\text{mL}\\), \\(C_2=0.5\\text{ M}\\).',
          en: '\\(C_1=2.0\\text{ M}\\), \\(V_1=200\\,\\text{mL}\\), \\(C_2=0.5\\text{ M}\\).'
        },
        solution: {
          vi: 'Áp dụng \\(C_1 V_1 = C_2 V_2\\):<br>\\(2.0\\cdot 200 = 0.5\\cdot V_2\\implies V_2=\\frac{400}{0.5}=800\\,\\text{mL}\\) (đây là tổng thể tích dung dịch SAU pha).<br>Lượng nước nguyên chất cần THÊM vào: \\(V_{\\text{H}_2\\text{O}}=800-200=600\\,\\text{mL}\\).',
          en: 'Using \\(C_1 V_1=C_2 V_2\\): \\(2.0(200)=0.5\\,V_2\\implies V_2=800\\,\\text{mL}\\) total solution volume.<br>Pure water ADDED \\(=800-200=600\\,\\text{mL}\\).'
        },
        verification: {
          vi: 'Kiểm số mol: \\(n_{\\text{HCl}}=2.0\\cdot 0.2=0.4\\,\\text{mol}\\). Sau khi thêm \\(600\\,\\text{mL}\\) nước thành \\(0.8\\,\\text{L}\\): \\(C_2=\\frac{0.4}{0.8}=0.5\\text{ M}\\).',
          en: 'Mole check: \\(n=2.0(0.2)=0.4\\,\\text{mol}\\); in \\(0.8\\,\\text{L}\\) total, \\(0.4/0.8=0.5\\text{ M}\\).'
        }
      },
      whenNotToUse: {
        vi: 'Không áp dụng công thức cho hỗn hợp có phản ứng trung hòa hay kết tủa, không lắp lẫn đơn vị \\(\\text{mL}\\) ở vế trái với \\(\\text{L}\\) ở vế phải, và không dùng thể tích \\(V\\) thay cho khối lượng khi bài cho nồng độ \\(C\\%\\)!',
        en: 'Never apply across reacting mixtures (acid + base neutralization!), never mix mL on one side with L on the other, and never replace solution mass with volume in \\(C\\%\\) calculations.'
      },
      commonMistakes: {
        vi: 'Trả lời thẳng \\(V_2=800\\,\\text{mL}\\) dù đề hỏi "cần thêm bao nhiêu nước" (phải trừ \\(V_1\\)!), hoặc quên phản ứng hóa học khi cho Na kim loại/NaOH vào dung dịch.',
        en: 'Reporting final total volume \\(V_2\\) instead of added water \\(V_2-V_1\\).'
      },
      practice: [
        {
          id: 'cdil-p1',
          kind: 'recognition',
          question: {
            vi: 'Pha loãng \\(150\\,\\text{mL}\\) dung dịch \\(\\text{NaOH}\\;4.0\\text{ M}\\) bằng nước cất cho đủ tổng thể tích \\(600\\,\\text{mL}\\). Nồng độ mol (\\(\\text{M}\\)) của dung dịch mới là bao nhiêu?',
            en: 'Diluting \\(150\\,\\text{mL}\\) of \\(4.0\\text{ M NaOH}\\) with water to a final total volume of \\(600\\,\\text{mL}\\) gives what molarity (\\(\\text{M}\\))?'
          },
          answer: '1',
          accepted: ['1', '1.0', '1,0'],
          hint: {
            vi: 'Tính \\(C_2 = \\frac{150\\cdot 4.0}{600}\\).',
            en: 'Compute \\(C_2=(150\\cdot 4.0)/600\\).'
          },
          explanation: {
            vi: '\\(C_2=\\frac{150\\cdot 4.0}{600}=1.0\\text{ M}\\).',
            en: '\\(C_2=600/600=1.0\\text{ M}\\).'
          }
        },
        {
          id: 'cdil-p2',
          kind: 'application',
          question: {
            vi: 'Cần THÊM bao nhiêu mililit (\\(\\text{mL}\\)) nước nguyên chất vào \\(250\\,\\text{mL}\\) dung dịch \\(\\text{H}_2\\text{SO}_4\\;2.0\\text{ M}\\) để pha được dung dịch \\(\\text{H}_2\\text{SO}_4\\;0.5\\text{ M}\\)?',
            en: 'How many milliliters (\\(\\text{mL}\\)) of water must be ADDED to \\(250\\,\\text{mL}\\) of \\(2.0\\text{ M H}_2\\text{SO}_4\\) to dilute it to \\(0.5\\text{ M}\\)?'
          },
          answer: '750',
          accepted: ['750'],
          hint: {
            vi: 'Tìm \\(V_2=(2.0\\cdot 250)/0.5\\), sau đó lấy \\(V_2 - 250\\).',
            en: 'Solve for \\(V_2=(2.0\\cdot 250)/0.5\\), then subtract \\(250\\).'
          },
          explanation: {
            vi: '\\(V_2=\\frac{2.0\\cdot 250}{0.5}=1000\\,\\text{mL}\\implies V_{\\text{nước thêm}}=1000-250=750\\,\\text{mL}\\).',
            en: '\\(V_2=1000\\,\\text{mL}\\implies\\) added water \\(=1000-250=750\\,\\text{mL}\\).'
          }
        }
      ],
      relatedEntryIds: ['chem-weighted-concentration', 'chem-mole-mass-particles'],
      relatedSimulationIds: ['mole', 'ph'],
      sources: [{ type: 'curriculum', label: { vi: 'Hóa học 8 & 10 — Pha chế & pha loãng dung dịch', en: 'Grade 8–10 Chemistry — Solution Dilution' } }],
      tree: [{ vi: 'Dung dịch', en: 'Solutions' }, { vi: 'Pha loãng', en: 'Dilution' }],
      addedOrder: 47,
      usefulScore: 98
    },

    {
      id: 'chem-weighted-concentration',
      slug: 'chem-weighted-concentration',
      subject: 'chemistry',
      topic: { vi: 'Dung dịch & Nồng độ', en: 'Solutions & Concentration' },
      grade: ['8', '10'],
      difficulty: 'intermediate',
      entryType: 'calculation-method',
      prerequisites: ['chem-dilution', 'stat-weighted-average'],
      estimatedMinutes: 8,
      title: {
        vi: 'Trộn hai dung dịch không phản ứng: Trung bình trọng số & Quy tắc đường chéo',
        en: 'Weighted Concentration Mixing & Alligation Cross Rule'
      },
      summary: {
        vi: 'Khi trộn hai dung dịch cùng chất tan (không phản ứng), nồng độ hỗn hợp không bao giờ là trung bình cộng hai nồng độ trừ phi khối lượng hai bình bằng nhau — dùng trung bình gia quyền hoặc tỉ lệ đường chéo giải cực nhanh!',
        en: 'Mixing two stock solutions follows weighted averages (or the diagonal alligation cross ratio)—never simple averaging unless the two sample sizes match.'
      },
      formulas: [
        'C_{\\%}=\\frac{m_1 C_1+m_2 C_2}{m_1+m_2}\\iff \\frac{m_1}{m_2}=\\frac{|C_2-C|}{|C-C_1|}\\quad(C_1<C<C_2)',
        'C_M\\approx\\frac{C_{M1}V_1+C_{M2}V_2}{V_1+V_2}\\iff \\frac{V_1}{V_2}\\approx\\frac{|C_{M2}-C_M|}{|C_M-C_{M1}|}'
      ],
      problemSolved: {
        vi: 'Tìm nồng độ phần trăm (hoặc nồng độ mol) sau khi trộn hai dung dịch cùng chất tan, hay tìm khối lượng/thể tích cần trộn để đạt đúng một nồng độ trung gian.',
        en: 'Calculate mixed solution concentrations or reverse-engineer exact mixing ratios to hit a target concentration.'
      },
      recognitionClues: {
        vi: 'Trộn hai dung dịch của CÙNG MỘT CHẤT (ví dụ NaCl 10% với NaCl 35%), hoặc cho nước nguyên chất (coi như nồng độ 0%) / chất tan tinh khiết (nồng độ 100%) vào dung dịch.',
        en: 'Blending two solutions of the SAME solute (including pure water at 0% or dry solute crystal at 100%).'
      },
      conditions: {
        vi: 'QUY TẮC TRỌNG SỐ BẤT BIẾN: Trộn theo nồng độ \\(C\\%\\) phải gắn với KHỐI LƯỢNG dung dịch (\\(m_1, m_2\\)); trộn theo nồng độ mol \\(C_M\\) gắn với THỂ TÍCH (\\(V_1, V_2\\), giả sử cộng thể tích tốt trên dung dịch loãng). TUYỆT ĐỐI không dùng đường chéo trực tiếp cho \\(\\text{SO}_3\\) tan vào dung dịch \\(\\text{H}_2\\text{SO}_4\\) mà chưa quy đổi \\(\\text{SO}_3\\) thành dung dịch \\(\\text{H}_2\\text{SO}_4\\) tương đương \\(122.5\\%\\), hay khi hai chất phản ứng hóa học với nhau!',
        en: 'WEIGHT MATCHING RULE: Pair mass-percent \\(C\\%\\) strictly with solution MASS (\\(m_1,m_2\\)), and molarity \\(C_M\\) with VOLUME (\\(V_1,V_2\\)). Never mix un-converted reacting species like \\(\\text{SO}_3 + \\text{H}_2\\text{O}\\) directly at 100% without converting to equivalent \\(\\text{H}_2\\text{SO}_4\\) mass percent (\\(98/80 = 122.5\\%\\))!'
      },
      intuition: {
        vi: 'Khoảng cách từ đích \\(C\\) tới từng đầu mút quyết định tỉ lệ nghịch trọng lượng (quy tắc đòn bẩy): muốn kéo nồng độ lệch gần về phía bình đậm đặc hơn thì phải đổ bình đậm đặc nhiều hơn.',
        en: 'Like a balance seesaw: the closer the target concentration sits to Stock 2, the heavier the required weight of Stock 2 relative to Stock 1.'
      },
      derivation: {
        vi: 'Bảo toàn khối lượng chất tan: \\(m_{\\text{ct}}=m_1\\frac{C_1}{100}+m_2\\frac{C_2}{100}=(m_1+m_2)\\frac{C}{100}\\implies m_1(C-C_1)=m_2(C_2-C)\\implies \\frac{m_1}{m_2}=\\frac{C_2-C}{C-C_1}\\).',
        en: 'Conserving solute mass gives \\(m_1 C_1+m_2 C_2=(m_1+m_2)C\\), rearranging cleanly to \\(m_1/m_2=(C_2-C)/(C-C_1)\\).'
      },
      workedExample: {
        problem: {
          vi: 'Trộn \\(300\\,\\text{g}\\) dung dịch \\(\\text{NaCl}\;10\\%\\) với \\(200\\,\\text{g}\\) dung dịch \\(\\text{NaCl}\;35\\%\\). Tính nồng độ phần trăm dung dịch thu được và kiểm chứng bằng quy tắc đường chéo.',
          en: 'Mix \\(300\\,\\text{g}\\) of \\(10\\%\\;\\text{NaCl}\\) with \\(200\\,\\text{g}\\) of \\(35\\%\\;\\text{NaCl}\\). Find the final mass percent and verify using the alligation cross rule.'
        },
        given: {
          vi: '\\(m_1=300\\,\\text{g},\\;C_1=10\\%\\); \\(m_2=200\\,\\text{g},\\;C_2=35\\%\\).',
          en: '\\(m_1=300\\,\\text{g}, C_1=10\\%\\); \\(m_2=200\\,\\text{g}, C_2=35\\%\\).'
        },
        solution: {
          vi: 'Tổng khối lượng muối tan: \\(300\\cdot 10\\%+200\\cdot 35\\%=30+70=100\\,\\text{g}\\).<br>Tổng khối lượng dung dịch: \\(300+200=500\\,\\text{g}\\).<br>Nồng độ hỗn hợp: \\(C\\%=\\frac{100}{500}\\cdot 100\\%=20\\%\\).<br>(Hoặc công thức: \\(\\frac{300\\cdot 10+200\\cdot 35}{500}=\\frac{10000}{500}=20\\%\\)).',
          en: 'Total solute: \\(300(0.10)+200(0.35)=30+70=100\\,\\text{g}\\) in \\(500\\,\\text{g}\\) solution \\(\\implies C\\%=100/500=20\\%\\).'
        },
        verification: {
          vi: 'Kiểm chứng đường chéo: \\(\\frac{m_1}{m_2}=\\frac{35-20}{20-10}=\\frac{15}{10}=\\frac{3}{2}\\), khớp đúng tỉ lệ khối lượng \\(\\frac{300}{200}=\\frac{3}{2}\\)!',
          en: 'Cross check: \\(m_1/m_2=(35-20)/(20-10)=15/10=3/2=300/200\\), exact match.'
        }
      },
      whenNotToUse: {
        vi: 'Không thay thể tích \\(V\\) (mL) thẳng vào đường chéo của nồng độ \\(C\\%\\) khi chưa nhân khối lượng riêng \\(m=D\\cdot V\\), và không quên đổi chất tác dụng với nước (như \\(\\text{Na}_2\\text{O}, \\text{SO}_3\\)) sang chất tương ứng.',
        en: 'Do not feed mL volumes into a % mass cross without multiplying by density \\(D\\), and never treat reactive anhydrides as inert solute.'
      },
      commonMistakes: {
        vi: 'Đặt nhầm chiều hiệu ở quy tắc đường chéo (gán \\(|C_2-C|\\) cho \\(m_2\\) thay vì \\(m_1\\) — nhớ rằng kết quả trừ chéo nằm NGANG HÀNG với dung dịch đầu tương ứng!).',
        en: 'Mixing up the top and bottom rows of the cross diagram, which swaps which solution gets the larger weight.'
      },
      practice: [
        {
          id: 'cmix-p1',
          kind: 'recognition',
          question: {
            vi: 'Trộn \\(400\\,\\text{g}\\) dung dịch \\(\\text{KCl}\;15\\%\\) với \\(100\\,\\text{g}\\) dung dịch \\(\\text{KCl}\;40\\%\\). Tính nồng độ phần trăm (\\(\\%\\)) của dung dịch thu được.',
            en: 'Mix \\(400\\,\\text{g}\\) of \\(15\\%\\;\\text{KCl}\\) with \\(100\\,\\text{g}\\) of \\(40\\%\\;\\text{KCl}\\). What is the final mass percent concentration?'
          },
          answer: '20',
          accepted: ['20', '20%'],
          hint: {
            vi: 'Lấy \\(\\frac{400\\cdot 15+100\\cdot 40}{400+100}\\).',
            en: 'Compute \\(\\frac{400(15)+100(40)}{500}\\).'
          },
          explanation: {
            vi: '\\(C\\%=\\frac{6000+4000}{500}=\\frac{10000}{500}=20\\%\\).',
            en: '\\(C\\%=(6000+4000)/500=20\\%\\).'
          }
        },
        {
          id: 'cmix-p2',
          kind: 'application',
          question: {
            vi: 'Cần lấy bao nhiêu gam dung dịch \\(\\text{NaCl}\;40\\%\\) trộn với \\(300\\,\\text{g}\\) dung dịch \\(\\text{NaCl}\;10\\%\\) để thu được dung dịch \\(\\text{NaCl}\;20\\%\\)?',
            en: 'How many grams of \\(40\\%\\;\\text{NaCl}\\) solution must be mixed with \\(300\\,\\text{g}\\) of \\(10\\%\\;\\text{NaCl}\\) to obtain a \\(20\\%\\;\\text{NaCl}\\) solution?'
          },
          answer: '150',
          accepted: ['150'],
          hint: {
            vi: 'Dùng quy tắc đường chéo: \\(\\frac{m_{40}}{300}=\\frac{20-10}{40-20}\\).',
            en: 'Alligation cross ratio: \\(\\frac{m_{40}}{300}=\\frac{20-10}{40-20}\\).'
          },
          explanation: {
            vi: '\\(\\frac{m_{40}}{300}=\\frac{20-10}{40-20}=\\frac{10}{20}=\\frac{1}{2}\\implies m_{40}=150\\,\\text{g}\\). (Kiểm: \\((150\\cdot 40+300\\cdot 10)/450=9000/450=20\\%\\)).',
            en: '\\(m_{40}/300=10/20=1/2\\implies m_{40}=150\\,\\text{g}\\).'
          }
        }
      ],
      relatedEntryIds: ['chem-dilution', 'stat-weighted-average'],
      relatedSimulationIds: ['mole', 'ph'],
      sources: [{ type: 'curriculum', label: { vi: 'Hóa học 8 & 10 — Pha trộn dung dịch & sơ đồ đường chéo', en: 'Grade 8–10 Chemistry — Solution Mixing & Alligation' } }],
      tree: [{ vi: 'Dung dịch', en: 'Solutions' }, { vi: 'Pha trộn', en: 'Mixing' }],
      addedOrder: 48,
      usefulScore: 97
    },

    {
      id: 'chem-empirical-formula',
      slug: 'chem-empirical-formula',
      subject: 'chemistry',
      topic: { vi: 'Công thức hóa học & Phân tích nguyên tố', en: 'Empirical & Molecular Formulas' },
      grade: ['10', '11'],
      difficulty: 'intermediate',
      entryType: 'calculation-method',
      prerequisites: ['chem-mole-mass-particles'],
      estimatedMinutes: 8,
      title: {
        vi: 'Tìm công thức đơn giản nhất từ % khối lượng & chốt công thức phân tử qua M',
        en: 'Empirical & Molecular Formulas from Elemental Percentages'
      },
      summary: {
        vi: 'Chia phần trăm khối lượng từng nguyên tố cho nguyên tử khối để lấy tỉ lệ mol tối giản — rồi nhân thêm số nguyên \\(n\\) dựa trên phân tử khối \\(M\\) vì nhiều chất khác nhau có cùng công thức đơn giản nhất.',
        en: 'Divide each elemental mass percentage by its atomic weight to lock in simplest integer subscripts, then scale by integer \\(n\\) using molar mass \\(M\\).'
      },
      formulas: [
        'x:y:z=n_{\\text{C}}:n_{\\text{H}}:n_{\\text{O}}=\\frac{\\%\\text{C}}{12}:\\frac{\\%\\text{H}}{1}:\\frac{\\%\\text{O}}{16}',
        '\\text{CTPT}=(\\text{CTĐGN})_n\\quad\\text{với }n=\\frac{M_{\\text{phân tử}}}{M_{\\text{CTĐGN}}}\\in\\mathbb{Z}^+'
      ],
      problemSolved: {
        vi: 'Xác định công thức đơn giản nhất (CTĐGN) và công thức phân tử (CTPT) của hợp chất hữu cơ hoặc vô cơ từ dữ kiện phân tích phần trăm hay đốt cháy.',
        en: 'Deduce empirical and true molecular formulas cleanly from elemental composition percentages or combustion data.'
      },
      recognitionClues: {
        vi: 'Đề cho thành phần phần trăm khối lượng các nguyên tố (\\(\\%\\text{C}, \\%\\text{H}, \\%\\text{O}\\)) hoặc cho số mol \\(\\text{CO}_2, \\text{H}_2\\text{O}\\) kèm phân tử khối \\(M\\) (hay tỉ khối hơi).',
        en: 'Elemental mass percents (like 40% C, 6.67% H, 53.33% O) or combustion products combined with molar mass or vapor density.'
      },
      conditions: {
        vi: '1) Phân tích phần trăm khối lượng CHỈ cho ra TỈ LỆ TỐI GIẢN (công thức đơn giản nhất), KHÔNG phân biệt được \\(\\text{HCHO}\\) (\\(M=30\\)), \\(\\text{CH}_3\\text{COOH}\\) (\\(M=60\\)) và \\(\\text{C}_6\\text{H}_{12}\\text{O}_6\\) (\\(M=180\\)) nếu thiếu phân tử khối \\(M\\)!<br>2) Tổng phần trăm các nguyên tố biết trước nhỏ hơn \\(100\\%\\) thì phần hụt còn lại thường là oxi (hoặc nitơ nếu đề báo có N).<br>3) Khi chia cho số mol nhỏ nhất được các số thập phân như \\(1.5\\) hay \\(1.33\\), KHÔNG làm tròn vội mà nhân cả bộ với \\(2\\) hoặc \\(3\\) thành số nguyên chuẩn.',
        en: '1) Elemental % alone reveals ONLY the empirical ratio; without molar mass \\(M\\), \\(\\text{CH}_2\\text{O}\\) (30), \\(\\text{C}_2\\text{H}_4\\text{O}_2\\) (60), and \\(\\text{C}_6\\text{H}_{12}\\text{O}_6\\) (180) look identical!<br>2) Never prematurely round ratios like \\(1.5\\) or \\(1.33\\)—scale every subscript up by 2 or 3 cleanly.'
      },
      intuition: {
        vi: 'Phần trăm khối lượng giống như tổng cân nặng của các bao gạo, ngô, đậu; phải chia cho cân nặng mỗi hạt (nguyên tử khối) mới đếm được tỷ lệ SỐ HẠT ghép thành một phân tử.',
        en: 'Mass percentages weigh the sacks; dividing by atomic weights translates sack weights back into exact atom-to-atom ratios.'
      },
      derivation: {
        vi: 'Xét \\(100\\,\\text{g}\\) hợp chất \\(\\text{C}_x\\text{H}_y\\text{O}_z\\): khối lượng từng nguyên tố đúng bằng trị số phần trăm, suy ra số mol nguyên tử tỉ lệ thuận với chỉ số \\(x:y:z = \\frac{\\%\\text{C}}{12}:\\frac{\\%\\text{H}}{1}:\\frac{\\%\\text{O}}{16}\\).',
        en: 'In a \\(100\\,\\text{g}\\) sample, elemental grams numerically match percentages, making atomic mole ratios equal \\(\\%m_i/A_i\\).'
      },
      workedExample: {
        problem: {
          vi: 'Hợp chất hữu cơ \\(Y\\) chứa \\(40.0\\%\\;\\text{C}\\), \\(6.67\\%\\;\\text{H}\\), phần còn lại là oxi, và có phân tử khối đo được \\(M=60\\,\\text{g/mol}\\). Tìm CTĐGN và CTPT của \\(Y\\).',
          en: 'Organic compound \\(Y\\) contains \\(40.0\\%\\;\\text{C}\\), \\(6.67\\%\\;\\text{H}\\), and the rest oxygen, with molar mass \\(M=60\\,\\text{g/mol}\\). Determine its empirical and molecular formulas.'
        },
        given: {
          vi: '\\(\\%\\text{O}=100-40.0-6.67=53.33\\%\\); \\(M=60\\).',
          en: '\\(\\%\\text{O}=100-40.0-6.67=53.33\\%\\); \\(M=60\\).'
        },
        solution: {
          vi: '1) Lập tỉ lệ mol nguyên tử:<br>\\(x:y:z = \\frac{40.0}{12}:\\frac{6.67}{1}:\\frac{53.33}{16}\\approx 3.333:6.67:3.333 = 1:2:1\\).<br>Vậy CTĐGN là \\(\\text{CH}_2\\text{O}\\) (có khối lượng đơn vị \\(12+2+16=30\\)).<br>2) Tìm \\(n\\): \\(30n=60\\implies n=2\\).<br>Vậy CTPT của \\(Y\\) là \\(\\text{C}_2\\text{H}_4\\text{O}_2\\) (ví dụ axit axetic).',
          en: '1) Atomic ratio: \\(\\frac{40.0}{12}:\\frac{6.67}{1}:\\frac{53.33}{16}\\approx 3.333:6.67:3.333 = 1:2:1\\), giving empirical formula \\(\\text{CH}_2\\text{O}\\) (formula mass \\(30\\)).<br>2) Scale by \\(n=60/30=2\\) to obtain \\(\\text{C}_2\\text{H}_4\\text{O}_2\\).'
        },
        verification: {
          vi: 'Kiểm ngược với \\(\\text{C}_2\\text{H}_4\\text{O}_2\\) (\\(M=60\\)): \\(\\%\\text{C}=\\frac{24}{60}=40\\%\\), \\(\\%\\text{H}=\\frac{4}{60}\\approx 6.67\\%\\), \\(\\%\\text{O}=\\frac{32}{60}\\approx 53.33\\%\\).',
          en: 'Reverse check for \\(\\text{C}_2\\text{H}_4\\text{O}_2\\): \\(24/60=40\\%\\) C, \\(4/60=6.67\\%\\) H, \\(32/60=53.33\\%\\) O.'
        }
      },
      whenNotToUse: {
        vi: 'Không kết luận CTĐGN là công thức phân tử duy nhất nếu thiếu dữ kiện phân tử khối \\(M\\) (hoặc điều kiện hóa trị/dãy đồng đẳng như ankan \\(\\text{C}_n\\text{H}_{2n+2}\\)), và nhớ từ kết quả đốt \\(n_{\\text{H}_2\\text{O}}\\) phải NHÂN \\(2\\) mới ra \\(n_{\\text{H}}\\)!',
        en: 'Never assume the empirical formula is the molecular formula without molar mass \\(M\\), and always double \\(n_{\\text{H}_2\\text{O}}\\) to obtain \\(n_{\\text{H}}\\) from combustion!'
      },
      commonMistakes: {
        vi: 'Làm tròn sai tỉ số \\(1:1.5\\) thành \\(1:2\\) (phải nhân 2 thành \\(2:3\\)!), hoặc quên trừ \\(100\\%\\) để kiểm xem hợp chất có chứa oxi không.',
        en: 'Rounding \\(1:1.5\\) to \\(1:2\\) instead of multiplying both by 2 to get \\(2:3\\).'
      },
      practice: [
        {
          id: 'cemp-p1',
          kind: 'recognition',
          question: {
            vi: 'Một hiđrocacbon chứa \\(80\\%\\;\\text{C}\\) và \\(20\\%\\;\\text{H}\\) về khối lượng, có phân tử khối \\(M=30\\). Trong một phân tử chất này có bao nhiêu nguyên tử hiđro (\\(\\text{H}\\))?',
            en: 'A hydrocarbon is \\(80\\%\\;\\text{C}\\) and \\(20\\%\\;\\text{H}\\) by mass, with molar mass \\(M=30\\). How many H atoms are in one molecule?'
          },
          answer: '6',
          accepted: ['6'],
          hint: {
            vi: 'Tính tỉ lệ \\(\\frac{80}{12}:\\frac{20}{1}=1:3\\implies (\\text{CH}_3)_n=30\\).',
            en: '\\(80/12:20/1 = 1:3\\implies (\\text{CH}_3)_n=30\\).'
          },
          explanation: {
            vi: 'CTĐGN là \\(\\text{CH}_3\\) (\\(15\\)). Với \\(M=30\\implies n=2\\implies\\text{C}_2\\text{H}_6\\), có \\(6\\) nguyên tử H.',
            en: 'Empirical formula \\(\\text{CH}_3\\) (15) scales by \\(n=2\\) to \\(\\text{C}_2\\text{H}_6\\) (6 H atoms).'
          }
        },
        {
          id: 'cemp-p2',
          kind: 'application',
          question: {
            vi: 'Chất hữu cơ \\(Z\\) có thành phần \\(40\\%\\;\\text{C},\\;6.67\\%\\;\\text{H},\\;53.33\\%\\;\\text{O}\\) và có phân tử khối \\(M=180\\). Hỏi một phân tử \\(Z\\) chứa bao nhiêu nguyên tử cacbon (\\(\\text{C}\\))?',
            en: 'A compound is \\(40\\%\\;\\text{C},\\;6.67\\%\\;\\text{H},\\;53.33\\%\\;\\text{O}\\) with molar mass \\(M=180\\). How many carbon atoms are in one molecule?'
          },
          answer: '6',
          accepted: ['6'],
          hint: {
            vi: 'CTĐGN là \\(\\text{CH}_2\\text{O}\\) (30); chia \\(180\\) cho \\(30\\).',
            en: 'Empirical unit \\(\\text{CH}_2\\text{O}\\) weighs 30; divide \\(180\\) by \\(30\\).'
          },
          explanation: {
            vi: '\\(n=180/30=6\\implies\\) công thức phân tử \\(\\text{C}_6\\text{H}_{12}\\text{O}_6\\) (glucozơ), chứa \\(6\\) nguyên tử C.',
            en: '\\(n=180/30=6\\implies \\text{C}_6\\text{H}_{12}\\text{O}_6\\), containing \\(6\\) carbon atoms.'
          }
        }
      ],
      relatedEntryIds: ['chem-mole-mass-particles', 'chem-atom-conservation'],
      relatedSimulationIds: ['mole', 'atom'],
      sources: [{ type: 'curriculum', label: { vi: 'Hóa học 11 & 10 — Công thức đơn giản nhất & công thức phân tử', en: 'Chemistry — Empirical & Molecular Formulas' } }],
      tree: [{ vi: 'Phân tích', en: 'Composition' }, { vi: 'CTĐGN → CTPT', en: 'Empirical → Molecular' }],
      addedOrder: 49,
      usefulScore: 95
    },

    {
      id: 'chem-reaction-yield',
      slug: 'chem-reaction-yield',
      subject: 'chemistry',
      topic: { vi: 'Tỉ lượng & Hiệu suất', en: 'Stoichiometry & Yield' },
      grade: ['8', '10'],
      difficulty: 'foundation',
      entryType: 'formula',
      prerequisites: ['chem-limiting-reactant'],
      estimatedMinutes: 7,
      title: {
        vi: 'Hiệu suất phản ứng \\(H\\%\\): phân biệt chiều thuận (nhân) và chiều nghịch (chia)',
        en: 'Reaction Yield Calculations: Product Output vs Reactant Input Direction'
      },
      summary: {
        vi: 'Do hao hụt thực tế (\\(H\\le 100\\%\\)), sản phẩm thực tế thu được luôn ÍT HƠN lý thuyết (nhân \\(H\\)), còn nguyên liệu thực tế cần mua luôn NHIỀU HƠN lý thuyết (chia \\(H\\)) — và nếu có nhiều chất đầu, hiệu suất phải tính theo chất HẾT!',
        en: 'Since real yield \\(H\\le 100\\%\\), actual product is LESS than theory (multiply by \\(H\\)), whereas required starting reactant is MORE than theory (divide by \\(H\\))—always measured relative to the limiting reactant.'
      },
      formulas: [
        'H=\\%=\\frac{n_{\\text{thực tế}}}{n_{\\text{lý thuyết}}}\\cdot 100\\%\\quad(\\text{tính theo CHẤT HẾT nếu hiệu suất tính hiệu quả tối đa})',
        'm_{\\text{sản phẩm thực tế}} = m_{\\text{sản phẩm LT}}\\cdot H,\\qquad m_{\\text{nguyên liệu cần dùng}} = \\frac{m_{\\text{nguyên liệu LT}}}{H}'
      ],
      problemSolved: {
        vi: 'Tính khối lượng sản phẩm thực thu khi biết hiệu suất, tính lượng nguyên liệu ban đầu phải chuẩn bị để bù hao hụt, hoặc tính phần trăm hiệu suất từ kết quả thí nghiệm.',
        en: 'Compute actual yield from theoretical expectations, adjust starting feedstock upward for yield loss, or report experimental % yield.'
      },
      recognitionClues: {
        vi: 'Đề ghi "hiệu suất phản ứng đạt \\(H\\%\\)", "hao hụt \\(20\\%\\)", hoặc phản ứng thuận nghịch tổng hợp \\(\\text{NH}_3, \\text{SO}_3\\) kèm số liệu thực tế nhỏ hơn lý thuyết.',
        en: 'Given "% yield", "loss during process", or comparing actual isolated product to stoichiometric maximum.'
      },
      conditions: {
        vi: 'BA CHÚ Ý QUAN TRỌNG: (1) Không bao giờ có hiệu suất vượt quá \\(100\\%\\) cho một phản ứng sạch tinh khiết (nếu tính ra \\(>100\\%\\) thì hoặc bấm nhầm chất dư làm mốc lý thuyết, hoặc sản phẩm còn ướt/lẫn tạp chất!). (2) Nếu cho cả hai chất tham gia như \\(\\text{N}_2+3\\text{H}_2\\), hiệu suất tính theo chất CÓ TỈ SỐ \\(\\frac{n}{\\nu}\\) NHỎ HƠN (chất hết nếu chạy 100%). (3) Với bài nối tiếp 2 phản ứng có hiệu suất \\(H_1, H_2\\), hiệu suất tổng hợp là tích \\(H_{\\text{tổng}}=H_1\\cdot H_2\\).',
        en: 'CRITICAL CHECKS: (1) Pure chemical yield cannot exceed \\(100\\%\\) (numbers > 100% indicate either wet/impure product or basing theory on an excess reactant!). (2) Multi-reactant yield is ALWAYS relative to the limiting reactant. (3) Sequential stages multiply yields: \\(H_{\\text{overall}}=H_1\\cdot H_2\\).'
      },
      intuition: {
        vi: 'Giống như vắt cam: 1 kg cam lý thuyết ép ra 500 ml nước, nhưng máy ép đạt hiệu suất 80% thì chỉ hứng được \\(500\\cdot 0.8=400\\,\\text{ml}\\). Muốn có đủ 400 ml nước uống thì phải mua ngược lại \\(400/0.8\\) cam lý thuyết (= 1 kg cam).',
        en: 'Real-world losses mean output is scaled down by \\(H\\), so if you want a fixed output target, you must order EXTRA starting material divided by \\(H\\).'
      },
      derivation: {
        vi: 'Theo định nghĩa tỉ số chuyển hóa hữu ích của chất giới hạn: \\(H=\\frac{n_{\\text{pư thực tế}}}{n_{\\text{tối đa theo tỉ lượng}}}=\\frac{n_{\\text{SP thực tế}}}{n_{\\text{SP LT}}}\\). Nhân chéo thu được ngay công thức thuận cho sản phẩm và nghịch đảo chia \\(H\\) cho nguyên liệu.',
        en: 'Yield \\(H\\) is the fraction of limiting reactant converted into isolated target product, giving multiplication forward to products and division backward to feedstock.'
      },
      workedExample: {
        problem: {
          vi: 'Thực hiện phản ứng tổng hợp amoniac \\(\\text{N}_2+3\\text{H}_2\\rightleftharpoons 2\\text{NH}_3\\) từ hỗn hợp gồm \\(1.0\\,\\text{mol}\\;\\text{N}_2\\) và \\(2.4\\,\\text{mol}\\;\\text{H}_2\\), biết hiệu suất phản ứng đạt \\(25\\%\\). Tính số mol \\(\\text{NH}_3\\) thu được (và so với cách chọn nhầm \\(\\text{N}_2\\)).',
          en: 'Synthesize ammonia \\(\\text{N}_2+3\\text{H}_2\\rightleftharpoons 2\\text{NH}_3\\) from \\(1.0\\,\\text{mol}\\;\\text{N}_2\\) and \\(2.4\\,\\text{mol}\\;\\text{H}_2\\) at \\(25\\%\\) yield. Find moles of \\(\\text{NH}_3\\) formed.'
        },
        given: {
          vi: '\\(\\xi_{\\text{N}_2}=\\frac{1.0}{1}=1.0\\), \\(\\xi_{\\text{H}_2}=\\frac{2.4}{3}=0.8\\), \\(H=0.25\\).',
          en: '\\(\\xi_{\\text{N}_2}=1.0/1=1.0\\), \\(\\xi_{\\text{H}_2}=2.4/3=0.8\\), \\(H=0.25\\).'
        },
        solution: {
          vi: '1) Vì \\(\\frac{2.4}{3}=0.8 < \\frac{1.0}{1}=1.0\\) nên nếu hiệu suất đạt 100%, \\(\\text{H}_2\\) sẽ hết trước! Do đó phải tính hiệu suất theo \\(\\text{H}_2\\).<br>2) Lượng \\(\\text{NH}_3\\) lý thuyết tối đa theo \\(\\text{H}_2\\): \\(\\frac{2}{3}\\cdot 2.4 = 1.6\\,\\text{mol}\\).<br>3) Lượng \\(\\text{NH}_3\\) thực tế ở \\(H=25\\%\\): \\(n_{\\text{NH}_3}=1.6\\cdot 0.25=0.4\\,\\text{mol}\\).<br>(Bẫy: tính theo chất dư \\(\\text{N}_2\\) sẽ ra sai \\(2.0\\cdot 0.25=0.5\\,\\text{mol}\\)!).',
          en: '1) Compare \\(2.4/3=0.8 < 1.0/1=1.0\\): \\(\\text{H}_2\\) is limiting, so yield \\(25\\%\\) is anchored to \\(\\text{H}_2\\).<br>2) Theoretical max \\(\\text{NH}_3=\\frac{2}{3}(2.4)=1.6\\,\\text{mol}\\).<br>3) Actual \\(\\text{NH}_3=1.6\\cdot 0.25=0.4\\,\\text{mol}\\).'
        },
        verification: {
          vi: 'Thực tế tiêu tốn \\(0.25\\cdot 2.4=0.6\\,\\text{mol}\\;\\text{H}_2\\) và \\(0.2\\,\\text{mol}\\;\\text{N}_2\\) (cả hai đều nhỏ hơn lượng ban đầu), tạo \\(0.4\\,\\text{mol}\\;\\text{NH}_3\\).',
          en: 'Consumed: \\(0.6\\,\\text{mol H}_2\\) and \\(0.2\\,\\text{mol N}_2\\) (both well within available stock), producing \\(0.4\\,\\text{mol NH}_3\\).'
        }
      },
      whenNotToUse: {
        vi: 'Không nhân thêm \\(H\\) khi tính lượng NGUYÊN LIỆU CẦN MUA (phải CHIA cho \\(H\\) vì lấy thiếu thì sau hao hụt sẽ không đủ sản phẩm!), và không tính hiệu suất theo chất dư.',
        en: 'Never multiply required feedstock by \\(H<1\\) (multiplying reduces needed feedstock instead of inflating it to cover losses—DIVIDE by \\(H\\)!), and never base yield on an excess reactant.'
      },
      commonMistakes: {
        vi: 'Nhầm lẫn giữa chiều nhân \\(\\cdot H\\) và chiều chia \\(/H\\) (rất hay gặp ở bài "cần bao nhiêu tấn quặng..."), hoặc tính phần trăm trên một nguyên liệu chưa trừ tạp chất.',
        en: 'Swapping multiplication and division by \\(H\\) on reactant-input problems, or forgetting to account for % impurity in raw ore separately from yield.'
      },
      practice: [
        {
          id: 'cyld-p1',
          kind: 'recognition',
          question: {
            vi: 'Nung \\(50\\,\\text{g}\\;\\text{CaCO}_3\\) nguyên chất (\\(M=100\\)) thành \\(\\text{CaO}\\) (\\(M=56\\)) và \\(\\text{CO}_2\\) với hiệu suất đạt \\(80\\%\\). Khối lượng \\(\\text{CaO}\\) thực tế thu được là bao nhiêu gam?',
            en: 'Decompose \\(50\\,\\text{g}\\) pure \\(\\text{CaCO}_3\\) (\\(M=100\\)) into \\(\\text{CaO}\\) (\\(M=56\\)) + \\(\\text{CO}_2\\) at \\(80\\%\\) yield. Find actual grams of \\(\\text{CaO}\\) formed.'
          },
          answer: '22.4',
          accepted: ['22.4', '22,4'],
          hint: {
            vi: 'Số mol lý thuyết là \\(0.5\\,\\text{mol}\\), nhân với \\(56\\) rồi nhân hiệu suất \\(0.80\\).',
            en: 'Theoretical yield is \\(0.5\\,\\text{mol}=28\\,\\text{g}\\); multiply by \\(0.80\\).'
          },
          explanation: {
            vi: '\\(n_{\\text{CaCO}_3}=0.5\\,\\text{mol}\\implies m_{\\text{CaO LT}}=0.5\\cdot 56=28\\,\\text{g}\\implies m_{\\text{thực tế}}=28\\cdot 0.80=22.4\\,\\text{g}\\).',
            en: '\\(m_{\\text{actual}}=0.5(56)(0.80)=22.4\\,\\text{g}\\).'
          }
        },
        {
          id: 'cyld-p2',
          kind: 'application',
          question: {
            vi: 'Để thu được ĐÚNG \\(22.4\\,\\text{g}\\;\\text{CaO}\\) (\\(M=56\\)) bằng cách nung \\(\\text{CaCO}_3\\) nguyên chất (\\(M=100\\)) với hiệu suất \\(80\\%\\), cần dùng bao nhiêu gam \\(\\text{CaCO}_3\\) ban đầu?',
            en: 'To isolate \\(22.4\\,\\text{g}\\;\\text{CaO}\\) (\\(M=56\\)) from decomposing pure \\(\\text{CaCO}_3\\) (\\(M=100\\)) when reaction yield is \\(80\\%\\), how many grams of starting \\(\\text{CaCO}_3\\) are needed?'
          },
          answer: '50',
          accepted: ['50'],
          hint: {
            vi: 'Tìm \\(n_{\\text{CaO thực}}=22.4/56=0.4\\,\\text{mol}\\), rồi CHIA cho hiệu suất \\(0.80\\) để bù hao hụt!',
            en: 'Find \\(n_{\\text{CaO actual}}=22.4/56=0.4\\,\\text{mol}\\), then DIVIDE by \\(0.80\\).'
          },
          explanation: {
            vi: '\\(n_{\\text{CaCO}_3\\text{ LT}}=0.4\\,\\text{mol}\\implies n_{\\text{cần lấy}}=\\frac{0.4}{0.80}=0.5\\,\\text{mol}\\implies m_{\\text{CaCO}_3}=0.5\\cdot 100=50\\,\\text{g}\\).',
            en: '\\(n_{\\text{needed}}=0.4/0.80=0.5\\,\\text{mol}\\implies 0.5\\cdot 100=50\\,\\text{g}\\).'
          }
        }
      ],
      relatedEntryIds: ['chem-limiting-reactant', 'chem-mole-ratio', 'pct-reverse-discount'],
      relatedSimulationIds: ['reaction', 'mole'],
      sources: [{ type: 'curriculum', label: { vi: 'Hóa học 8 & 10 — Hiệu suất phản ứng hóa học', en: 'Grade 8–10 Chemistry — Reaction Yield' } }],
      tree: [{ vi: 'Phản ứng', en: 'Reactions' }, { vi: 'Hiệu suất H%', en: 'Yield H%' }],
      addedOrder: 50,
      usefulScore: 99
    },

    {
      id: 'chem-gas-conditions',
      slug: 'chem-gas-conditions',
      subject: 'chemistry',
      topic: { vi: 'Chất khí & Khí lý tưởng', en: 'Gases & Molar Volume' },
      grade: ['8', '10'],
      difficulty: 'foundation',
      entryType: 'formula',
      prerequisites: ['chem-mole-mass-particles'],
      estimatedMinutes: 7,
      title: {
        vi: 'Thể tích khí và số mol gắn chặt điều kiện \\((T, P)\\): ĐKC \\(24.79\\) vs \\(PV=nRT\\)',
        en: 'Gas Volume & Mole Relations Under Explicitly Stated \\((T,P)\\) Conditions'
      },
      summary: {
        vi: 'Thể tích 1 mol khí KHÔNG phải hằng số bất biến! Chương trình GDPT mới dùng Điều kiện chuẩn (\\(25^\\circ\\text{C}, 1\\text{ bar}: 24.79\\text{ L/mol}\\)), đề cũ dùng đktc (\\(0^\\circ\\text{C}, 1\\text{ atm}: 22.4\\text{ L/mol}\\)), còn điều kiện bất kỳ dùng \\(PV=nRT\\) — và tuyệt đối CẤM dùng cho chất lỏng/rắn!',
        en: 'Molar gas volume depends strictly on temperature and pressure: \\(24.79\\text{ L/mol}\\) at \\(25^\\circ\\text{C}, 1\\text{ bar}\\) (or \\(22.4\\text{ L/mol}\\) at \\(0^\\circ\\text{C}, 1\\text{ atm}\\)), using \\(PV=nRT\\) elsewhere—and NEVER for liquids or solids!'
      },
      formulas: [
        '\\text{ĐKC }(25^\\circ\\text{C},\\;1\\text{ bar}):\\quad V=24.79\\cdot n\\quad(\\text{hoặc đktc }0^\\circ\\text{C},\\;1\\text{ atm}: V=22.4\\cdot n)',
        '\\text{Tổng quát: }PV=nRT\\quad(T\\text{ theo Kelvin }K=t^\\circ\\text{C}+273.15;\\;R\\approx 0.082\\text{ L}\\cdot\\text{atm}/(\\text{mol}\\cdot\\text{K}))'
      ],
      problemSolved: {
        vi: 'Đổi chuẩn xác giữa số mol và thể tích khí trong phản ứng ở điều kiện chuẩn hiện hành, điều kiện tiêu chuẩn cũ, hay bình kín có áp suất và nhiệt độ bất kỳ.',
        en: 'Convert accurately between moles and gas volume across different standard benchmarks or arbitrary temperature/pressure states.'
      },
      recognitionClues: {
        vi: 'Đề nhắc đến "lít khí", "điều kiện chuẩn (đkc)", "đktc", hoặc "bình dung tích \\(V\\) lít ở nhiệt độ \\(t^\\circ\\text{C}\\), áp suất \\(P\\)".',
        en: 'Prompt mentions gas liters alongside "ambient standard (25 C, 1 bar)", "STP (0 C, 1 atm)", or arbitrary \\((T, P)\\).'
      },
      conditions: {
        vi: 'BA GIỚI HẠN BẮT BUỘC:<br>1) CHỈ DÙNG CHO CHẤT KHÍ lý tưởng (áp suất không quá cao, nhiệt độ không quá thấp). TUYỆT ĐỐI KHÔNG lấy \\(n=V/24.79\\) cho nước lỏng (\\(\\text{H}_2\\text{O}_{(l)}\\)), rượu etylic lỏng hay dung dịch NaCl!<br>2) Luôn đọc kỹ đề ghi **đkc** (\\(24.79\\)) hay **đktc** (\\(22.4\\)) hoặc nhiệt độ/áp suất riêng.<br>3) Trong \\(PV=nRT\\), nhiệt độ \\(T\\) BẮT BUỘC đổi sang Kelvin (\\(+273.15\\)) chứ không bao giờ thế thẳng độ C!',
        en: 'THREE MANDATORY RULES:<br>1) Valid ONLY for gases—NEVER plug liquid water, ethanol, or aqueous solution volumes into \\(V/24.79\\)!<br>2) Check stated reference carefully: GDPT 2018 ĐKC (\\(25^\\circ\\text{C},1\\text{ bar}\\)) = \\(24.79\\,\\text{L/mol}\\) vs legacy STP (\\(0^\\circ\\text{C},1\\text{ atm}\\)) = \\(22.4\\,\\text{L/mol}\\).<br>3) Always convert \\(^\\circ\\text{C}\\) to Kelvin inside \\(PV=nRT\\).'
      },
      intuition: {
        vi: 'Các phân tử khí ở đủ xa nhau nên lực đẩy riêng nhỏ bé không đáng kể — dưới cùng nhiệt độ và áp suất, 1 mol phân tử khí nhẹ \\(\\text{H}_2\\) hay khí nặng \\(\\text{CO}_2\\) đều chiếm khoảng trống y hệt nhau! Làm nóng lên (\\(25^\\circ\\text{C}\\) so với \\(0^\\circ\\text{C}\\)) khí giãn ra từ \\(22.4\\) lên \\(24.79\\text{ L}\\).',
        en: 'At moderate pressures gas molecules occupy mostly empty space, so 1 mole of light \\(\\text{H}_2\\) or heavy \\(\\text{CO}_2\\) takes equal volume at equal \\((T,P)\\); warming from \\(0^\\circ\\text{C}\\) to \\(25^\\circ\\text{C}\\) expands molar volume from \\(22.4\\) to \\(24.79\\text{ L}\\).'
      },
      derivation: {
        vi: 'Từ phương trình trạng thái khí lý tưởng \\(PV=nRT\\), với \\(n=1\\,\\text{mol}\\), \\(T=298.15\\,\\text{K}\\), \\(P=10^5\\,\\text{Pa}=1\\text{ bar}\\), \\(R=8.31446\\,\\text{J/(mol}\\cdot\\text{K)}\\):<br>\\(V_m=\\frac{8.31446\\cdot 298.15}{10^5}\\approx 0.024789\\,\\text{m}^3=24.79\\,\\text{L/mol}\\).',
        en: 'Evaluating \\(V_m=RT/P\\) at \\(T=298.15\\,\\text{K}\\), \\(P=10^5\\,\\text{Pa}\\), \\(R=8.31446\\,\\text{J/(mol}\\cdot\\text{K)}\\) yields \\(24.789\\text{ L/mol}\\approx 24.79\\text{ L/mol}\\).'
      },
      workedExample: {
        problem: {
          vi: 'Tính thể tích của \\(0.2\\,\\text{mol}\\) khí \\(\\text{CO}_2\\) ở hai điều kiện khác nhau: (a) Điều kiện chuẩn (\\(25^\\circ\\text{C},\\;1\\text{ bar}\\)); (b) Bình có \\(t=27^\\circ\\text{C}\\), áp suất \\(P=1.5\\text{ atm}\\) (dùng \\(R=0.082\\text{ L}\\cdot\\text{atm}/(\\text{mol}\\cdot\\text{K})\\)).',
          en: 'Find the volume of \\(0.2\\,\\text{mol}\\;\\text{CO}_2\\) gas under: (a) Standard ambient condition (\\(25^\\circ\\text{C},\\;1\\text{ bar}\\)); (b) \\(27^\\circ\\text{C}\\) and \\(1.5\\text{ atm}\\) using \\(R=0.082\\,\\text{L}\\cdot\\text{atm}/(\\text{mol}\\cdot\\text{K})\\).'
        },
        given: {
          vi: '\\(n=0.2\\,\\text{mol}\\). Ở (a): \\(V_m=24.79\\text{ L/mol}\\); ở (b): \\(T=27+273=300\\,\\text{K},\\;P=1.5\\text{ atm}\\).',
          en: '\\(n=0.2\\,\\text{mol}\\); (a) \\(V_m=24.79\\); (b) \\(T=27+273=300\\,\\text{K},\\;P=1.5\\text{ atm}\\).'
        },
        solution: {
          vi: '(a) Ở ĐKC (\\(25^\\circ\\text{C},\\;1\\text{ bar}\\)): \\(V=0.2\\cdot 24.79=4.958\\,\\text{L}\\).<br>(b) Áp dụng \\(PV=nRT\\): \\(V=\\frac{0.2\\cdot 0.082\\cdot 300}{1.5}=\\frac{4.92}{1.5}=3.28\\,\\text{L}\\).',
          en: '(a) Ambient standard: \\(V=0.2\\cdot 24.79=4.958\\,\\text{L}\\).<br>(b) Ideal gas law: \\(V=\\frac{0.2(0.082)(300)}{1.5}=3.28\\,\\text{L}\\).'
        },
        verification: {
          vi: 'Áp suất (b) cao hơn \\(1.5\\) lần nên khí bị nén thể tích nhỏ hơn hẳn thể tích ở 1 bar: \\(3.28\\,\\text{L} < 4.958\\,\\text{L}\\), hợp lý vật lý.',
          en: 'At \\(1.5\\text{ atm}\\), compression lowers gas volume to \\(3.28\\,\\text{L}<4.958\\,\\text{L}\\), physically consistent.'
        }
      },
      whenNotToUse: {
        vi: 'Không áp dụng công thức khí cho hơi nước đã ngưng tụ thành nước lỏng ở \\(25^\\circ\\text{C}\\) (phải dùng \\(m=n\\cdot 18\\) và khối lượng riêng \\(D\\approx 1\\,\\text{g/mL}\\)), và không trộn lẫn hệ số \\(24.79\\) với \\(22.4\\).',
        en: 'Do not apply gas molar volume to liquid water condensed at \\(25^\\circ\\text{C}\\), and never plug °C directly into \\(PV=nRT\\).'
      },
      commonMistakes: {
        vi: 'Quên đổi \\(t^\\circ\\text{C}\\) sang Kelvin trong \\(PV=nRT\\), hoặc bấm quen tay chia cho \\(22.4\\) khi đề thi chương trình mới ghi rõ ở điều kiện chuẩn \\(25^\\circ\\text{C},\\;1\\text{ bar}\\).',
        en: 'Plugging Celsius into \\(PV=nRT\\), or reflexively using \\(22.4\\) when the prompt specifies \\(25^\\circ\\text{C}, 1\\text{ bar}\\) (\\(24.79\\)).'
      },
      practice: [
        {
          id: 'cgas-p1',
          kind: 'recognition',
          question: {
            vi: 'Ở điều kiện chuẩn (\\(25^\\circ\\text{C},\\;1\\text{ bar}\\), thể tích mol \\(24.79\\,\\text{L/mol}\\)), \\(0.4\\,\\text{mol}\\) khí \\(\\text{O}_2\\) chiếm thể tích bao nhiêu lít (viết đầy đủ phần thập phân)?',
            en: 'At standard ambient conditions (\\(25^\\circ\\text{C},\\;1\\text{ bar}\\), \\(V_m=24.79\\,\\text{L/mol}\\)), what volume in liters does \\(0.4\\,\\text{mol}\\;\\text{O}_2\\) occupy?'
          },
          answer: '9.916',
          accepted: ['9.916', '9,916'],
          hint: {
            vi: 'Nhân \\(0.4\\) với \\(24.79\\).',
            en: 'Multiply \\(0.4\\times 24.79\\).'
          },
          explanation: {
            vi: '\\(V=0.4\\cdot 24.79=9.916\\,\\text{L}\\).',
            en: '\\(V=0.4\\cdot 24.79=9.916\\,\\text{L}\\).'
          }
        },
        {
          id: 'cgas-p2',
          kind: 'application',
          question: {
            vi: 'Một bình chứa hỗn hợp gồm \\(0.5\\,\\text{mol N}_2\\) và \\(0.5\\,\\text{mol O}_2\\) (không phản ứng nhau) ở điều kiện chuẩn (\\(25^\\circ\\text{C},\\;1\\text{ bar}\\), \\(V_m=24.79\\,\\text{L/mol}\\)). Tổng thể tích hỗn hợp khí là bao nhiêu lít?',
            en: 'A mixture holds \\(0.5\\,\\text{mol N}_2\\) and \\(0.5\\,\\text{mol O}_2\\) (non-reacting) at \\(25^\\circ\\text{C},\\;1\\text{ bar}\\) (\\(V_m=24.79\\,\\text{L/mol}\\)). What is the total gas volume in liters?'
          },
          answer: '24.79',
          accepted: ['24.79', '24,79'],
          hint: {
            vi: 'Cộng tổng số mol khí \\(0.5+0.5\\) rồi nhân \\(24.79\\).',
            en: 'Sum total gas moles \\(0.5+0.5\\) and multiply by \\(24.79\\).'
          },
          explanation: {
            vi: 'Tổng mol khí \\(n_{\\text{khí}}=0.5+0.5=1.0\\,\\text{mol}\\implies V=1.0\\cdot 24.79=24.79\\,\\text{L}\\) (ở cùng điều kiện, thể tích không phụ thuộc bản chất phân tử khí!).',
            en: 'Total gas moles \\(=1.0\\,\\text{mol}\\implies V=24.79\\,\\text{L}\\).'
          }
        }
      ],
      relatedEntryIds: ['chem-mole-mass-particles', 'chem-mole-ratio'],
      relatedSimulationIds: ['mole'],
      sources: [{ type: 'curriculum', label: { vi: 'Hóa học 8 & 10 (GDPT 2018) — Thể tích mol chất khí ở 25°C, 1 bar', en: 'Grade 8–10 Chemistry — Molar Gas Volume & Ideal Gas Law' } }],
      tree: [{ vi: 'Chất khí', en: 'Gases' }, { vi: '24.79 / PV=nRT', en: '24.79 / PV=nRT' }],
      addedOrder: 51,
      usefulScore: 97
    },

    {
      id: 'chem-charge-conservation',
      slug: 'chem-charge-conservation',
      subject: 'chemistry',
      topic: { vi: 'Dung dịch chất điện li', en: 'Electrolytes & Ionic Solutions' },
      grade: ['10', '11'],
      difficulty: 'intermediate',
      entryType: 'conservation-method',
      prerequisites: ['chem-atom-conservation'],
      estimatedMinutes: 8,
      title: {
        vi: 'Bảo toàn điện tích trong dung dịch & tính thẳng khối lượng muối khan',
        en: 'Ionic Charge Conservation & Direct Anhydrous Salt Mass Calculation'
      },
      summary: {
        vi: 'Mọi dung dịch chất điện li luôn trung hòa về điện nên tổng điện tích dương (nhân với số oxi hóa/điện tích ion) luôn bằng tổng trị tuyệt đối điện tích âm — giúp giải ngay ion còn thiếu và tổng khối lượng muối khan.',
        en: 'Every macroscopic electrolyte solution is electrically neutral, equating total cation positive moles to total anion negative moles and giving dry salt mass by summing all constituent ions.'
      },
      formulas: [
        '\\sum z_+\\cdot n_{\\text{cation}} = \\sum |z_-|\\cdot n_{\\text{anion}}',
        'm_{\\text{muối khan}} = \\sum m_{\\text{cation}} + \\sum m_{\\text{anion}}\\quad(\\text{khi không tạo bazơ/axit dư bay hơi})'
      ],
      problemSolved: {
        vi: 'Tìm số mol một ion ẩn trong hỗn hợp ion đa thành phần và tính tổng khối lượng muối khan thu được sau cô cạn mà không phải ghép từng cặp muối rời rạc.',
        en: 'Solve an unknown ion concentration in multi-ion mixtures and compute dry salt residue directly without pairing salts.'
      },
      recognitionClues: {
        vi: 'Đề liệt kê các ion cùng tồn tại trong dung dịch (\\(\\text{Na}^+,\\;\\text{Mg}^{2+},\\;\\text{Cl}^-,\\;\\text{SO}_4^{2-}\\)) kèm một ion ẩn \\(x\\) mol và hỏi giá trị \\(x\\) hoặc khối lượng muối khi cô cạn.',
        en: 'Electrolyte solution lists spectator cations and anions with one missing ion count \\(x\\) and asks for \\(x\\) or evaporated salt weight.'
      },
      conditions: {
        vi: 'Hai điều kiện quan trọng: (1) Không bỏ sót \\(\\text{H}^+\\) (nếu môi trường axit mạnh rõ rệt) hay \\(\\text{OH}^-\\) (nếu môi trường kiềm mạnh); (2) Khi cô cạn tính khối lượng muối khan, hỗn hợp không chứa cặp ion tự phản ứng tạo kết tủa/khí bay hơi khi đun nóng (như \\(\\text{HCO}_3^-\\) tự nhiệt phân khi cô cạn thành \\(\\text{CO}_3^{2-}\\uparrow\\), hoặc \\(\\text{H}^+ + \\text{Cl}^-\\) bay hơi dưới dạng khí \\(\\text{HCl}\\)!).',
        en: 'Account for significant \\(\\text{H}^+\\) or \\(\\text{OH}^-\\) if strongly acidic/basic. For dry residue weights, ensure evaporation doesn\'t decompose ions like \\(\\text{HCO}_3^-\\) or volatilize excess \\(\\text{HCl}\\).'
      },
      intuition: {
        vi: 'Một cốc nước muối không thể tự tích điện giật hàng trăm ngàn vôn! Bao nhiêu đơn vị điện tích \\(+\\) của các cation lơ lửng trong nước thì bắt buộc phải có bấy nhiêu đơn vị điện tích \\(-\\) của các anion đi kèm để triệt tiêu.',
        en: 'Electroneutrality enforces strict macroscopic balance: every \\(+1\\) charge on dissolved cations must be matched by a \\(-1\\) charge on anions.'
      },
      derivation: {
        vi: 'Mỗi muối điện li trung hòa \\(\\text{M}_p\\text{X}_q\\) phân ly cho \\(p\\) cation điện tích \\(+q\\) và \\(q\\) anion điện tích \\(-p\\), thỏa \\(p(+q)+q(-p)=0\\). Cộng tuyến tính toàn bộ các muối và nước trung hòa cho hệ thức bất biến tổng điện tích bằng 0.',
        en: 'Dissociating neutral salts yields \\(p(+q)+q(-p)=0\\) per formula unit; summing across all dissolved species preserves exact electroneutrality.'
      },
      workedExample: {
        problem: {
          vi: 'Một dung dịch chứa \\(0.1\\,\\text{mol Na}^+\\), \\(0.2\\,\\text{mol Mg}^{2+}\\), \\(0.2\\,\\text{mol Cl}^-\\) và \\(x\\,\\text{mol SO}_4^{2-}\\) (bỏ qua sự điện li của nước). Tìm \\(x\\) và khối lượng muối khan thu được khi cô cạn cẩn thận dung dịch.',
          en: 'A neutral solution contains \\(0.1\\,\\text{mol Na}^+\\), \\(0.2\\,\\text{mol Mg}^{2+}\\), \\(0.2\\,\\text{mol Cl}^-\\), and \\(x\\,\\text{mol SO}_4^{2-}\\). Find \\(x\\) and the mass of dry salt after careful evaporation (\\(\\text{Na}=23,\\;\\text{Mg}=24,\\;\\text{Cl}=35.5,\\;\\text{S}=32,\\;\\text{O}=16\\)).'
        },
        given: {
          vi: 'Điện tích dương: \\(+1\\) (\\(\\text{Na}^+\\)), \\(+2\\) (\\(\\text{Mg}^{2+}\\)). Điện tích âm: \\(-1\\) (\\(\\text{Cl}^-\\)), \\(-2\\) (\\(\\text{SO}_4^{2-}\\)).',
          en: 'Charges: \\(+1, +2\\) cations; \\(-1, -2\\) anions.'
        },
        solution: {
          vi: '1) Áp dụng bảo toàn điện tích:<br>\\(1\\cdot 0.1 + 2\\cdot 0.2 = 1\\cdot 0.2 + 2\\cdot x\\iff 0.50 = 0.20 + 2x\\iff x=0.15\\,\\text{mol}\\).<br>2) Tổng khối lượng muối khan = tổng khối lượng các ion:<br>\\(m = 0.1(23) + 0.2(24) + 0.2(35.5) + 0.15(96) = 2.3 + 4.8 + 7.1 + 14.4 = 28.6\\,\\text{g}\\).',
          en: '1) Charge conservation: \\(1(0.1)+2(0.2)=1(0.2)+2x\\iff 0.50=0.20+2x\\implies x=0.15\\,\\text{mol}\\).<br>2) Dry salt mass = sum of all ion masses: \\(0.1(23)+0.2(24)+0.2(35.5)+0.15(96)=2.3+4.8+7.1+14.4=28.6\\,\\text{g}\\).'
        },
        verification: {
          vi: 'Ghép thử một bộ muối hợp lệ: \\(0.1\\,\\text{mol NaCl}\\; (5.85) + 0.05\\,\\text{mol MgCl}_2\\; (4.75) + 0.15\\,\\text{mol MgSO}_4\\; (18.0) = 28.6\\,\\text{g}\\). Trùng khớp hoàn hảo dù chọn kiểu ghép muối nào!',
          en: 'Salt-pairing check: \\(0.1\\,\\text{NaCl}(5.85)+0.05\\,\\text{MgCl}_2(4.75)+0.15\\,\\text{MgSO}_4(18.0)=28.6\\,\\text{g}\\).'
        }
      },
      whenNotToUse: {
        vi: 'Không cộng lẫn ion tự triệt tiêu khi cùng chung dung dịch (ví dụ \\(\\text{Ba}^{2+}\\) và \\(\\text{SO}_4^{2-}\\) sẽ kết tủa lắng xuống đáy chứ không cùng tồn tại hòa tan hết, hoặc \\(\\text{H}^++\\text{OH}^-\\to\\text{H}_2\\text{O}\\)), và nhớ nhân ĐÚNG điện tích ion (\\(2+\\) nhân \\(2\\), \\(3+\\) nhân \\(3\\)).',
        en: 'Do not list incompatible ions that precipitate (like \\(\\text{Ba}^{2+}\\) + \\(\\text{SO}_4^{2-}\\)) or neutralize as all coexisting solutes, and always multiply each mole count by its charge magnitude!'
      },
      commonMistakes: {
        vi: 'Quên nhân điện tích \\(2\\) cho ion hóa trị 2 (như \\(\\text{Mg}^{2+}, \\text{SO}_4^{2-}\\)), hoặc chỉ cộng kim loại và quên mất khối lượng oxi bên trong gốc \\(\\text{SO}_4^{2-}\\) (\\(96\\)) / \\(\\text{NO}_3^-\\) (\\(62\\)).',
        en: 'Omitting the charge factor of 2 on divalent ions (\\(\\text{Mg}^{2+}, \\text{SO}_4^{2-}\\)), or miscalculating polyatomic anion molar mass.'
      },
      practice: [
        {
          id: 'cchg-p1',
          kind: 'recognition',
          question: {
            vi: 'Dung dịch chứa \\(0.2\\,\\text{mol K}^+\\), \\(0.1\\,\\text{mol Ca}^{2+}\\), \\(0.1\\,\\text{mol Cl}^-\\) và \\(x\\,\\text{mol NO}_3^-\\). Tìm \\(x\\).',
            en: 'A solution contains \\(0.2\\,\\text{mol K}^+\\), \\(0.1\\,\\text{mol Ca}^{2+}\\), \\(0.1\\,\\text{mol Cl}^-\\), and \\(x\\,\\text{mol NO}_3^-\\). Find \\(x\\).'
          },
          answer: '0.3',
          accepted: ['0.3', '0,3'],
          hint: {
            vi: '\\(1(0.2)+2(0.1)=1(0.1)+1(x)\\).',
            en: '\\(1(0.2)+2(0.1)=1(0.1)+1(x)\\).'
          },
          explanation: {
            vi: '\\(0.2+0.2=0.1+x\\implies x=0.3\\,\\text{mol}\\).',
            en: '\\(0.4=0.1+x\\implies x=0.3\\,\\text{mol}\\).'
          }
        },
        {
          id: 'cchg-p2',
          kind: 'application',
          question: {
            vi: 'Dung dịch X chứa \\(0.2\\,\\text{mol Na}^+\\), \\(0.1\\,\\text{mol Mg}^{2+}\\), \\(0.1\\,\\text{mol SO}_4^{2-}\\) và \\(y\\,\\text{mol Cl}^-\\). Tính tổng khối lượng muối khan (\\(\\text{g}\\)) thu được sau khi cô cạn cẩn thận dung dịch X (\\(\\text{Na}=23,\\;\\text{Mg}=24,\\;\\text{Cl}=35.5,\\;\\text{SO}_4=96\\)).',
            en: 'Solution X contains \\(0.2\\,\\text{mol Na}^+\\), \\(0.1\\,\\text{mol Mg}^{2+}\\), \\(0.1\\,\\text{mol SO}_4^{2-}\\), and \\(y\\,\\text{mol Cl}^-\\). Find dry salt residue mass (\\(\\text{g}\\)) after evaporation.'
          },
          answer: '23.7',
          accepted: ['23.7', '23,7'],
          hint: {
            vi: 'Tìm \\(y\\) qua bảo toàn điện tích: \\(0.2+0.2=2(0.1)+y\\implies y=0.2\\), rồi cộng khối lượng 4 ion.',
            en: 'First find \\(y\\) by charge balance (\\(0.2+0.2=0.2+y\\implies y=0.2\\)), then sum all four ion masses.'
          },
          explanation: {
            vi: '\\(y=0.2\\,\\text{mol}\\). Tổng khối lượng muối \\(=0.2(23)+0.1(24)+0.1(96)+0.2(35.5)=4.6+2.4+9.6+7.1=23.7\\,\\text{g}\\).',
            en: '\\(y=0.2\\,\\text{mol}\\); salt mass \\(=4.6+2.4+9.6+7.1=23.7\\,\\text{g}\\).'
          }
        }
      ],
      relatedEntryIds: ['chem-atom-conservation', 'chem-equivalent-paths'],
      relatedSimulationIds: ['ph', 'bonding'],
      sources: [{ type: 'curriculum', label: { vi: 'Hóa học 11 — Định luật bảo toàn điện tích trong dung dịch', en: 'Chemistry — Ionic Charge Conservation' } }],
      tree: [{ vi: 'Bảo toàn', en: 'Conservation' }, { vi: 'Điện tích', en: 'Charge' }],
      addedOrder: 52,
      usefulScore: 98
    },

    {
      id: 'chem-equivalent-paths',
      slug: 'chem-equivalent-paths',
      subject: 'chemistry',
      topic: { vi: 'Phương pháp giải nhanh hỗn hợp', en: 'Mixture & Equivalent Paths' },
      grade: ['10', '11'],
      difficulty: 'advanced',
      entryType: 'problem-solving-technique',
      prerequisites: ['chem-mass-conservation', 'chem-charge-conservation'],
      estimatedMinutes: 9,
      title: {
        vi: 'Quy đổi tương đương & tăng giảm gốc axit khi hòa tan hỗn hợp nhiều oxit',
        en: 'Equivalent Ion-Swap Paths for Multi-Oxide Acid Dissolution'
      },
      summary: {
        vi: 'Hòa tan bất kỳ hỗn hợp oxit kim loại nào vào axit HCl hay \\(\\text{H}_2\\text{SO}_4\\) thực chất chỉ là phép thế \\(1\\;\\text{O}^{2-}\\) bằng \\(2\\;\\text{Cl}^-\\) (hoặc \\(1\\;\\text{SO}_4^{2-}\\)) và đẩy ra \\(1\\;\\text{H}_2\\text{O}\\) — giải muối ngay lập tức không cần viết phương trình cho từng oxit!',
        en: 'Dissolving ANY mixture of metal oxides in HCl or \\(\\text{H}_2\\text{SO}_4\\) simply swaps each oxide \\(\\text{O}^{2-}\\) for \\(2\\;\\text{Cl}^-\\) (or one \\(\\text{SO}_4^{2-}\\)) while releasing \\(1\\;\\text{H}_2\\text{O}\\), computing salt mass directly in one line.'
      },
      formulas: [
        '\\text{O}^{2-}+2\\text{H}^+\\longrightarrow \\text{H}_2\\text{O}\\implies n_{\\text{O trong oxit}} = n_{\\text{H}_2\\text{O}} = n_{\\text{H}_2\\text{SO}_4} = \\frac{1}{2}n_{\\text{HCl}}',
        'm_{\\text{muối sunfat}} = m_{\\text{oxit}} + 80\\,n_{\\text{H}_2\\text{SO}_4};\\qquad m_{\\text{muối clorua}} = m_{\\text{oxit}} + 27.5\\,n_{\\text{HCl}}'
      ],
      problemSolved: {
        vi: 'Tính khối lượng muối khan khi hòa tan hỗn hợp phức tạp 3–5 oxit (\\(\\text{CuO}, \\text{Fe}_2\\text{O}_3, \\text{Fe}_3\\text{O}_4, \\text{MgO}, \\text{Al}_2\\text{O}_3\\)) bằng axit vừa đủ mà không cần giải từng oxit.',
        en: 'Compute anhydrous salt yield from arbitrary multi-oxide dissolution in mineral acids with zero system-solving.'
      },
      recognitionClues: {
        vi: 'Hỗn hợp gồm nhiều oxit kim loại không rõ số lượng từng chất tan vừa hết trong một lượng đã biết axit \\(\\text{HCl}\\) hoặc \\(\\text{H}_2\\text{SO}_4\\) loãng (không có khí thoát ra).',
        en: 'An uncharacterized mixture of basic/amphoteric metal oxides dissolves cleanly without gas evolution in a known mole amount of acid.'
      },
      conditions: {
        vi: 'QUAN TRỌNG: Chỉ áp dụng công thức tăng giảm trực tiếp \\(\\Delta m\\) này khi axit phản ứng KHÔNG SINH KHÍ (tức hỗn hợp chỉ chứa oxit/hiđroxit với axit không oxi hóa mạnh, HOẶC nếu có \\(\\text{FeO}/\\text{Fe}_3\\text{O}_4\\) tan vào \\(\\text{HNO}_3\\) hay \\(\\text{H}_2\\text{SO}_4\\) đặc thì phải tính thêm số mol khí khử bay ra chứ không đơn thuần là \\(\\text{O}^{2-}+2\\text{H}^+\\to\\text{H}_2\\text{O}\\)!). Đồng thời axit phải phản ứng VỪA ĐỦ hết sạch.',
        en: 'CRITICAL BOUNDARY: Direct \\(\\Delta m\\) swap applies cleanly when dissolution yields ONLY water + salt (non-redox oxides in HCl or dilute \\(\\text{H}_2\\text{SO}_4\\)). If mixed oxides undergo redox (e.g., FeO in hot \\(\\text{HNO}_3\\) evolving NO/\\(\\text{NO}_2\\)) or leftover acid remains, switch to general mass + charge balance!'
      },
      intuition: {
        vi: 'Mọi ion kim loại đều đứng yên làm "bộ khung". Phản ứng thực chất chỉ móc 1 hạt O (nặng 16) ra khỏi bộ khung rồi gắn thay vào 1 hạt \\(\\text{SO}_4\\) (nặng 96) — vậy cứ mỗi mol axit phản ứng, cả khối muối tự động nặng thêm đúng \\(96-16=80\\,\\text{g}\\)!',
        en: 'Metal cations stay untouched as spectators: replacing one \\(\\text{O}^{2-}\\) (16 g/mol) with one \\(\\text{SO}_4^{2-}\\) (96 g/mol) boosts mass by exactly \\(96-16=80\\,\\text{g}\\) per mole of acid reacted.'
      },
      derivation: {
        vi: '1) Trong phản ứng oxit + axit không oxi hóa: \\(\\text{O}^{2-}+2\\text{H}^+\\to\\text{H}_2\\text{O}\\). Do đó \\(n_{\\text{H}_2\\text{O}}=n_{\\text{O}^{2-}}=n_{\\text{H}_2\\text{SO}_4}\\) (hoặc \\(\\frac{1}{2}n_{\\text{HCl}}\\)).<br>2) Bằng bảo toàn khối lượng với \\(\\text{H}_2\\text{SO}_4\\): \\(m_{\\text{muối}}=m_{\\text{oxit}}+98n-18n=m_{\\text{oxit}}+80n\\).<br>3) Với \\(\\text{HCl}\\): \\(m_{\\text{muối}}=m_{\\text{oxit}}+36.5n_{\\text{HCl}}-18\\cdot\\frac{1}{2}n_{\\text{HCl}}=m_{\\text{oxit}}+(36.5-9)n_{\\text{HCl}}=m_{\\text{oxit}}+27.5\\,n_{\\text{HCl}}\\).',
        en: 'Since \\(\\text{O}^{2-}+2\\text{H}^+\\to\\text{H}_2\\text{O}\\), \\(n_{\\text{H}_2\\text{O}}=n_{\\text{H}_2\\text{SO}_4}\\) gives \\(m_{\\text{salt}}=m_{\\text{oxide}}+(98-18)n=m_{\\text{oxide}}+80n\\), while HCl gives \\(m_{\\text{oxide}}+(36.5-9)n_{\\text{HCl}}=m_{\\text{oxide}}+27.5n_{\\text{HCl}}\\).'
      },
      workedExample: {
        problem: {
          vi: 'Hòa tan hoàn toàn \\(14.4\\,\\text{g}\\) hỗn hợp gồm \\(\\text{MgO},\\;\\text{CuO},\\;\\text{Fe}_2\\text{O}_3\\) cần dùng vừa đủ \\(0.2\\,\\text{mol}\\) dung dịch \\(\\text{H}_2\\text{SO}_4\\) loãng. Tính khối lượng muối sunfat khan thu được.',
          en: 'Dissolve \\(14.4\\,\\text{g}\\) mixed \\(\\text{MgO},\\;\\text{CuO},\\;\\text{Fe}_2\\text{O}_3\\) completely with exact \\(0.2\\,\\text{mol}\\) dilute \\(\\text{H}_2\\text{SO}_4\\). Find total mass of anhydrous sulfate salts obtained.'
        },
        given: {
          vi: '\\(m_{\\text{oxit}}=14.4\\,\\text{g}\\), \\(n_{\\text{H}_2\\text{SO}_4}=0.2\\,\\text{mol}\\). Không có phản ứng oxi hóa khử hay khí thoát.',
          en: '\\(m_{\\text{oxide}}=14.4\\,\\text{g}\\), \\(n_{\\text{H}_2\\text{SO}_4}=0.2\\,\\text{mol}\\); non-redox dissolution.'
        },
        solution: {
          vi: 'Phản ứng bản chất là \\(\\text{O}^{2-}+2\\text{H}^+\\to\\text{H}_2\\text{O}\\implies n_{\\text{H}_2\\text{O}}=n_{\\text{H}_2\\text{SO}_4}=0.2\\,\\text{mol}\\).<br>Áp dụng phép thế tương đương (hoặc bảo toàn khối lượng):<br>\\(m_{\\text{muối}}=m_{\\text{oxit}}+80\\,n_{\\text{H}_2\\text{SO}_4}=14.4+80\\cdot 0.2=14.4+16.0=30.4\\,\\text{g}\\).',
          en: 'Net ionic step \\(\\text{O}^{2-}+2\\text{H}^+\\to\\text{H}_2\\text{O}\\) yields \\(n_{\\text{H}_2\\text{O}}=0.2\\,\\text{mol}\\).<br>By ion swap: \\(m_{\\text{salt}}=14.4+80(0.2)=14.4+16.0=30.4\\,\\text{g}\\).'
        },
        verification: {
          vi: 'Thử nghiệm hỗn hợp cụ thể tổng 14.4 g có \\(0.2\\,\\text{mol O}\\): \\(0.1\\,\\text{mol CuO}\\;(8.0\\,\\text{g}) + 0.1\\,\\text{mol MgO}\\;(4.0\\,\\text{g})\\dots\\) (nếu \\(0.2\\,\\text{mol CuO}\\) là 16 g; lấy \\(0.1\\,\\text{mol MgO}\\;(4.0\\,\\text{g}) + 0.033\\,\\text{mol Fe}_2\\text{O}_3\\)) hoặc giải trực tiếp \\(m_{\\text{oxit}}+0.2\\cdot 98 - 0.2\\cdot 18 = 14.4 + 19.6 - 3.6 = 30.4\\,\\text{g}\\). Hoàn toàn khớp!',
          en: 'Mass conservation cross-check: \\(14.4 + 0.2(98) - 0.2(18) = 14.4 + 19.6 - 3.6 = 30.4\\,\\text{g}\\).'
        }
      },
      whenNotToUse: {
        vi: 'Không áp dụng hệ số \\(+80n\\) hay \\(+27.5n\\) khi trong hỗn hợp có KIM LOẠI nguyên chất (vì kim loại nhả \\(\\text{H}_2\\) chứ không nhả \\(\\text{H}_2\\text{O}\\): lúc đó \\(\\Delta m=+96n\\) với sunfat và \\(+35.5n\\) với HCl!), hoặc khi có muối cacbonat nhả thêm \\(\\text{CO}_2\\uparrow\\).',
        en: 'Never apply oxide \\(+80n\\) to pure metals (which emit \\(\\text{H}_2\\) instead of \\(\\text{H}_2\\text{O}\\), gaining \\(+96\\,\\text{g/mol SO}_4\\) instead!) or carbonates releasing \\(\\text{CO}_2\\).'
      },
      commonMistakes: {
        vi: 'Nhầm hệ số tăng giảm giữa \\(\\text{Cl}^-\\) (\\(+35.5-8=+27.5\\) mỗi mol HCl) với phản ứng kim loại (\\(+35.5\\)), hoặc dùng cho trường hợp HCl dư chưa bay hơi trừ đi.',
        en: 'Confusing oxide dissolution (+27.5 g per mol HCl reacted) with metal dissolution (+35.5 g per mol HCl).'
      },
      practice: [
        {
          id: 'ceqv-p1',
          kind: 'recognition',
          question: {
            vi: 'Hòa tan hoàn toàn \\(12.0\\,\\text{g}\\) hỗn hợp các oxit kim loại bằng vừa đủ \\(0.25\\,\\text{mol}\\;\\text{H}_2\\text{SO}_4\\) loãng (không sinh khí). Tính khối lượng muối sunfat khan thu được (\\(\\text{g}\\)).',
            en: 'Dissolve \\(12.0\\,\\text{g}\\) mixed metal oxides cleanly in exact \\(0.25\\,\\text{mol}\\) dilute \\(\\text{H}_2\\text{SO}_4\\) (no gas). Find total anhydrous sulfate salt mass (\\(\\text{g}\\)).'
          },
          answer: '32',
          accepted: ['32', '32.0', '32,0'],
          hint: {
            vi: 'Áp dụng \\(m_{\\text{muối}}=m_{\\text{oxit}}+80\\,n_{\\text{H}_2\\text{SO}_4}\\).',
            en: 'Compute \\(12.0 + 80(0.25)\\).'
          },
          explanation: {
            vi: '\\(m_{\\text{muối}}=12.0+80\\cdot 0.25=12.0+20.0=32\\,\\text{g}\\).',
            en: '\\(12.0+20.0=32\\,\\text{g}\\).'
          }
        },
        {
          id: 'ceqv-p2',
          kind: 'application',
          question: {
            vi: 'Hòa tan hết \\(16.0\\,\\text{g}\\) hỗn hợp oxit \\(\\text{CuO},\\;\\text{Fe}_2\\text{O}_3,\\;\\text{MgO}\\) bằng lượng vừa đủ \\(0.4\\,\\text{mol}\\;\\text{HCl}\\) (\\(M=36.5\\)), tạo muối và \\(0.2\\,\\text{mol}\\;\\text{H}_2\\text{O}\\). Tính khối lượng muối clorua khan thu được (\\(\\text{g}\\)).',
            en: 'Dissolve \\(16.0\\,\\text{g}\\) mixed \\(\\text{CuO},\\;\\text{Fe}_2\\text{O}_3,\\;\\text{MgO}\\) with exact \\(0.4\\,\\text{mol}\\;\\text{HCl}\\), yielding chloride salts and \\(0.2\\,\\text{mol}\\;\\text{H}_2\\text{O}\\). Find dry chloride salt mass (\\(\\text{g}\\)).'
          },
          answer: '27',
          accepted: ['27', '27.0', '27,0'],
          hint: {
            vi: 'Áp dụng \\(16.0+27.5\\cdot 0.4\\) (hoặc \\(16.0+0.4\\cdot 36.5-0.2\\cdot 18\\)).',
            en: 'Compute \\(16.0+27.5(0.4)\\) or \\(16.0+0.4(36.5)-0.2(18)\\).'
          },
          explanation: {
            vi: '\\(m_{\\text{muối}}=16.0+0.4(36.5)-0.2(18)=16.0+14.6-3.6=27\\,\\text{g}\\).',
            en: '\\(16.0+14.6-3.6=27\\,\\text{g}\\).'
          }
        }
      ],
      relatedEntryIds: ['chem-mass-conservation', 'chem-charge-conservation', 'chem-atom-conservation'],
      relatedSimulationIds: ['reaction', 'balance'],
      sources: [{ type: 'curriculum', label: { vi: 'Hóa học 10 & 11 — Phương pháp quy đổi & tăng giảm khối lượng', en: 'Chemistry — Equivalent Mass-Swap Method' } }],
      tree: [{ vi: 'Giải nhanh', en: 'Shortcuts' }, { vi: 'Quy đổi oxit', en: 'Oxide Ion-Swap' }],
      addedOrder: 53,
      usefulScore: 96
    }
  ];

  if (typeof window !== 'undefined') {
    window.VaultModules = window.VaultModules || {};
    window.VaultModules.chemistry = list;
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = list;
})();
