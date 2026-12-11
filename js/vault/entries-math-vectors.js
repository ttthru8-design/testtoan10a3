// Verified Mathematics entries — Category 1: Vector Techniques (12 entries)
(function () {
  var list = [
    {
      id: 'dot-from-sides',
      slug: 'dot-from-sides',
      subject: 'mathematics',
      topic: { vi: 'Vector & Tích vô hướng', en: 'Vectors & Dot Product' },
      grade: ['10'],
      difficulty: 'foundation',
      entryType: 'identity',
      prerequisites: ['vector-addition-subtraction', 'dot-product-definition'],
      estimatedMinutes: 7,
      title: {
        vi: 'Tính tích vô hướng chỉ từ ba độ dài (khử góc)',
        en: 'Dot Product from Three Vector Lengths (No Angle Needed)'
      },
      summary: {
        vi: 'Tính ngay tích vô hướng từ độ dài hai vector và độ dài vector hiệu (hoặc ba cạnh tam giác) mà không cần biết góc xen giữa.',
        en: 'Compute the dot product directly from two vector lengths and the length of their difference (or triangle sides) without knowing the angle.'
      },
      formulas: [
        '\\vec{a}\\cdot\\vec{b}=\\frac{|\\vec{a}|^2+|\\vec{b}|^2-|\\vec{a}-\\vec{b}|^2}{2}=\\frac{|\\vec{a}+\\vec{b}|^2-|\\vec{a}|^2-|\\vec{b}|^2}{2}'
      ],
      problemSolved: {
        vi: 'Tính \\(\\vec{a}\\cdot\\vec{b}\\) hoặc \\(\\cos(\\vec{a},\\vec{b})\\) trong tam giác khi biết cả ba độ dài nhưng không có số đo góc hay tọa độ.',
        en: 'Find \\(\\vec{a}\\cdot\\vec{b}\\) or \\(\\cos(\\vec{a},\\vec{b})\\) inside a triangle when all three side lengths are known, without any angle measure or coordinates.'
      },
      recognitionClues: {
        vi: 'Đề cho đồng thời \\(|\\vec{a}|\\), \\(|\\vec{b}|\\) và \\(|\\vec{a}-\\vec{b}|\\) (hoặc \\(|\\vec{a}+\\vec{b}|\\)), hoặc cho đủ ba cạnh \\(AB, AC, BC\\) rồi hỏi \\(\\vec{AB}\\cdot\\vec{AC}\\).',
        en: 'Given \\(|\\vec{a}|\\), \\(|\\vec{b}|\\), and \\(|\\vec{a}-\\vec{b}|\\) (or \\(|\\vec{a}+\\vec{b}|\\)), or all three side lengths \\(AB, AC, BC\\) while asking for \\(\\vec{AB}\\cdot\\vec{AC}\\).'
      },
      conditions: {
        vi: 'Áp dụng cho mọi cặp vector trong mặt phẳng hoặc không gian (kể cả cùng phương hoặc bằng \\(\\vec{0}\\)). Muốn suy ra \\(\\cos(\\vec{a},\\vec{b})\\) cần thêm điều kiện \\(|\\vec{a}|>0\\) và \\(|\\vec{b}|>0\\).',
        en: 'Valid for all vectors in 2D or 3D (including collinear or zero vectors). Extracting \\(\\cos(\\vec{a},\\vec{b})\\) additionally requires \\(|\\vec{a}|>0\\) and \\(|\\vec{b}|>0\\).'
      },
      intuition: {
        vi: 'Đây chính là định lý côsin viết dưới dạng bình phương độ dài: khoảng cách giữa hai đầu mút mang trọn vẹn thông tin về góc mở giữa hai vector.',
        en: 'This is the Law of Cosines in vector form: the third side closing the triangle uniquely locks in how much the two vectors align.'
      },
      derivation: {
        vi: '1) Bình phương độ dài hiệu: \\(|\\vec{a}-\\vec{b}|^2=(\\vec{a}-\\vec{b})^2=|\\vec{a}|^2-2\\vec{a}\\cdot\\vec{b}+|\\vec{b}|^2\\).<br>2) Chuyển \\(-2\\vec{a}\\cdot\\vec{b}\\) sang vế trái rồi chia cho \\(2\\): \\(\\vec{a}\\cdot\\vec{b}=\\frac{|\\vec{a}|^2+|\\vec{b}|^2-|\\vec{a}-\\vec{b}|^2}{2}\\).<br>3) Tương tự với \\(|\\vec{a}+\\vec{b}|^2=|\\vec{a}|^2+2\\vec{a}\\cdot\\vec{b}+|\\vec{b}|^2\\), suy ra công thức tổng.',
        en: '1) Expand the squared norm: \\(|\\vec{a}-\\vec{b}|^2=(\\vec{a}-\\vec{b})^2=|\\vec{a}|^2-2\\vec{a}\\cdot\\vec{b}+|\\vec{b}|^2\\).<br>2) Rearrange for \\(\\vec{a}\\cdot\\vec{b}\\): \\(\\vec{a}\\cdot\\vec{b}=\\frac{|\\vec{a}|^2+|\\vec{b}|^2-|\\vec{a}-\\vec{b}|^2}{2}\\).<br>3) Expanding \\(|\\vec{a}+\\vec{b}|^2\\) symmetrically yields the sum variant.'
      },
      workedExample: {
        problem: {
          vi: 'Cho tam giác \\(ABC\\) có \\(AB=5\\), \\(AC=8\\), \\(BC=7\\). Tính \\(\\vec{AB}\\cdot\\vec{AC}\\) và góc \\(\\widehat{BAC}\\).',
          en: 'Triangle \\(ABC\\) has \\(AB=5\\), \\(AC=8\\), and \\(BC=7\\). Find \\(\\vec{AB}\\cdot\\vec{AC}\\) and angle \\(\\widehat{BAC}\\).'
        },
        given: {
          vi: '\\(|\\vec{AB}|=5\\), \\(|\\vec{AC}|=8\\), \\(|\\vec{AC}-\\vec{AB}|=|\\vec{BC}|=7\\).',
          en: '\\(|\\vec{AB}|=5\\), \\(|\\vec{AC}|=8\\), \\(|\\vec{AC}-\\vec{AB}|=|\\vec{BC}|=7\\).'
        },
        solution: {
          vi: 'Đặt \\(\\vec{a}=\\vec{AB}\\), \\(\\vec{b}=\\vec{AC}\\), khi đó \\(\\vec{b}-\\vec{a}=\\vec{BC}\\).<br>\\(\\vec{AB}\\cdot\\vec{AC}=\\frac{5^2+8^2-7^2}{2}=\\frac{25+64-49}{2}=\\frac{40}{2}=20\\).<br>Suy ra \\(\\cos\\widehat{BAC}=\\frac{20}{5\\cdot 8}=\\frac{1}{2}\\implies \\widehat{BAC}=60^\\circ\\).',
          en: 'Let \\(\\vec{a}=\\vec{AB}\\) and \\(\\vec{b}=\\vec{AC}\\), so \\(\\vec{b}-\\vec{a}=\\vec{BC}\\).<br>\\(\\vec{AB}\\cdot\\vec{AC}=\\frac{5^2+8^2-7^2}{2}=\\frac{25+64-49}{2}=20\\).<br>Hence \\(\\cos\\widehat{BAC}=\\frac{20}{5\\cdot 8}=\\frac{1}{2}\\implies \\widehat{BAC}=60^\\circ\\).'
        },
        verification: {
          vi: 'Kiểm tra ngược: nếu \\(A=60^\\circ\\), định lý côsin cho \\(BC^2=25+64-2\\cdot 5\\cdot 8\\cdot\\frac{1}{2}=49\\implies BC=7\\), khớp giả thiết.',
          en: 'Cross-check: with \\(A=60^\\circ\\), Law of Cosines gives \\(BC^2=25+64-2\\cdot 5\\cdot 8\\cdot\\frac{1}{2}=49\\implies BC=7\\), matching the given data.'
        }
      },
      whenNotToUse: {
        vi: 'Không tự suy luận thành công thức dùng dấu cộng khi đoạn nối tạo thành hiệu: chẳng hạn \\(\\vec{BA}\\cdot\\vec{AC}=-\\vec{AB}\\cdot\\vec{AC}\\), phải đưa hai vector về cùng gốc trước. Ngoài ra, không ép tính góc bằng phép chia cho độ dài nếu một vector có thể bằng \\(\\vec{0}\\).',
        en: 'Do not confuse tail-to-head vectors with common-origin vectors: \\(\\vec{BA}\\cdot\\vec{AC}=-\\vec{AB}\\cdot\\vec{AC}\\), so align the tails first. Also avoid dividing by lengths to find an angle when either vector can be zero.'
      },
      commonMistakes: {
        vi: 'Nhầm dấu ở tử số giữa \\(|\\vec{a}-\\vec{b}|^2\\) (dấu trừ) và \\(|\\vec{a}+\\vec{b}|^2\\) (cộng rồi trừ hai bình phương riêng), hoặc quên chia \\(2\\) ở mẫu.',
        en: 'Swapping signs between \\(|\\vec{a}-\\vec{b}|^2\\) and \\(|\\vec{a}+\\vec{b}|^2\\), taking \\(\\vec{BA}\\cdot\\vec{AC}\\) without aligning tails, or forgetting to divide by \\(2\\).'
      },
      practice: [
        {
          id: 'dot-from-sides-p1',
          kind: 'recognition',
          question: {
            vi: 'Cho hai vector \\(\\vec{u},\\vec{v}\\) có \\(|\\vec{u}|=5\\), \\(|\\vec{v}|=6\\) và \\(|\\vec{u}-\\vec{v}|=7\\). Tính \\(\\vec{u}\\cdot\\vec{v}\\).',
            en: 'Given \\(|\\vec{u}|=5\\), \\(|\\vec{v}|=6\\), and \\(|\\vec{u}-\\vec{v}|=7\\). Find \\(\\vec{u}\\cdot\\vec{v}\\).'
          },
          answer: '6',
          accepted: ['6'],
          hint: {
            vi: 'Áp dụng trực tiếp \\(\\frac{|\\vec{u}|^2+|\\vec{v}|^2-|\\vec{u}-\\vec{v}|^2}{2}\\).',
            en: 'Substitute into \\(\\frac{|\\vec{u}|^2+|\\vec{v}|^2-|\\vec{u}-\\vec{v}|^2}{2}\\).'
          },
          explanation: {
            vi: '\\(\\vec{u}\\cdot\\vec{v}=\\frac{5^2+6^2-7^2}{2}=\\frac{25+36-49}{2}=\\frac{12}{2}=6\\).',
            en: '\\(\\vec{u}\\cdot\\vec{v}=\\frac{5^2+6^2-7^2}{2}=\\frac{25+36-49}{2}=6\\).'
          }
        },
        {
          id: 'dot-from-sides-p2',
          kind: 'application',
          question: {
            vi: 'Cho tam giác \\(ABC\\) có \\(AB=6\\), \\(AC=10\\), \\(BC=14\\). Tính tích vô hướng \\(\\vec{AB}\\cdot\\vec{AC}\\).',
            en: 'Triangle \\(ABC\\) has \\(AB=6\\), \\(AC=10\\), and \\(BC=14\\). Compute \\(\\vec{AB}\\cdot\\vec{AC}\\).'
          },
          answer: '-30',
          accepted: ['-30'],
          hint: {
            vi: 'Chú ý hai vector xuất phát cùng đỉnh \\(A\\), hiệu \\(\\vec{AC}-\\vec{AB}=\\vec{BC}\\), và tam giác có góc tù tại \\(A\\).',
            en: 'Both vectors start at \\(A\\), so \\(\\vec{AC}-\\vec{AB}=\\vec{BC}\\). Notice angle \\(A\\) is obtuse.'
          },
          explanation: {
            vi: '\\(\\vec{AB}\\cdot\\vec{AC}=\\frac{AB^2+AC^2-BC^2}{2}=\\frac{36+100-196}{2}=\\frac{-60}{2}=-30\\). (Do \\(AB^2+AC^2<BC^2\\) nên góc \\(A\\) tù, \\(\\cos A=-\\frac{1}{2}\\), tích vô hướng mang dấu âm).',
            en: '\\(\\vec{AB}\\cdot\\vec{AC}=\\frac{6^2+10^2-14^2}{2}=\\frac{-60}{2}=-30\\). (Angle \\(A=120^\\circ\\) is obtuse, explaining the negative dot product.)'
          }
        }
      ],
      relatedEntryIds: ['dot-from-sum-diff', 'median-product', 'perpendicular-dot-zero'],
      relatedSimulationIds: ['vector-lab', 'triangle'],
      sources: [{ type: 'curriculum', label: { vi: 'Toán 10 — Tích vô hướng của hai vector & hệ thức lượng tam giác', en: 'Grade 10 Math — Dot Product & Triangle Relations' } }],
      tree: [{ vi: 'Vector gốc', en: 'Vectors' }, { vi: 'Bình phương độ dài', en: 'Norm squared' }, { vi: 'Khử góc', en: 'Eliminate angle' }],
      addedOrder: 1,
      usefulScore: 98
    },

    {
      id: 'dot-from-sum-diff',
      slug: 'dot-from-sum-diff',
      subject: 'mathematics',
      topic: { vi: 'Vector & Tích vô hướng', en: 'Vectors & Dot Product' },
      grade: ['10'],
      difficulty: 'intermediate',
      entryType: 'identity',
      prerequisites: ['dot-from-sides'],
      estimatedMinutes: 8,
      title: {
        vi: 'Đồng nhất thức hình bình hành: tổng – hiệu bình phương độ dài',
        en: 'Parallelogram Law & Polarization Identity from Sum/Difference'
      },
      summary: {
        vi: 'Liên hệ trực tiếp hai đường chéo và hai cạnh hình bình hành để tính cạnh còn lại hoặc tích vô hướng mà không cần cả hai độ dài riêng lẻ.',
        en: 'Directly link parallelogram diagonals and sides to compute a missing diagonal or the dot product cleanly without trigonometry.'
      },
      formulas: [
        '|\\vec{a}+\\vec{b}|^2+|\\vec{a}-\\vec{b}|^2=2(|\\vec{a}|^2+|\\vec{b}|^2)',
        '\\vec{a}\\cdot\\vec{b}=\\frac{|\\vec{a}+\\vec{b}|^2-|\\vec{a}-\\vec{b}|^2}{4}'
      ],
      problemSolved: {
        vi: '1) Tính \\(\\vec{a}\\cdot\\vec{b}\\) khi chỉ biết \\(|\\vec{a}+\\vec{b}|\\) và \\(|\\vec{a}-\\vec{b}|\\) (thậm chí không biết \\(|\\vec{a}|,|\\vec{b}|\\)). 2) Tính đường chéo còn lại của hình bình hành khi biết hai cạnh và một đường chéo.',
        en: '1) Find \\(\\vec{a}\\cdot\\vec{b}\\) using only \\(|\\vec{a}+\\vec{b}|\\) and \\(|\\vec{a}-\\vec{b}|\\), even if \\(|\\vec{a}|,|\\vec{b}|\\) are unknown. 2) Find the second diagonal of a parallelogram from its sides and one diagonal.'
      },
      recognitionClues: {
        vi: 'Đề xuất hiện cặp đối xứng \\(|\\vec{a}+\\vec{b}|\\) và \\(|\\vec{a}-\\vec{b}|\\), hoặc cho hình bình hành biết hai cạnh bên và một đường chéo cần tìm đường chéo kia.',
        en: 'Both \\(|\\vec{a}+\\vec{b}|\\) and \\(|\\vec{a}-\\vec{b}|\\) appear together, or a parallelogram gives two adjacent sides and one diagonal while asking for the other.'
      },
      conditions: {
        vi: 'Công thức phân cực \\(\\vec{a}\\cdot\\vec{b}=\\frac{|\\vec{a}+\\vec{b}|^2-|\\vec{a}-\\vec{b}|^2}{4}\\) và đẳng thức hình bình hành đúng với mọi cặp vector thực bất kỳ.',
        en: 'Both identities hold unconditionally for all real vectors in 2D, 3D, or any inner-product space.'
      },
      intuition: {
        vi: 'Trong công thức hình bình hành, một đường chéo dài ra bao nhiêu thì đường chéo kia co lại tương ứng để tổng bình phương luôn gấp đôi tổng bình phương hai cạnh. Còn hiệu hai bình phương đường chéo làm triệt tiêu \\(|\\vec{a}|^2+|\\vec{b}|^2\\), chỉ giữ lại phần tương tác \\(4\\vec{a}\\cdot\\vec{b}\\).',
        en: 'Squaring \\(\\vec{a}+\\vec{b}\\) and \\(\\vec{a}-\\vec{b}\\) mirrors the cross term \\(\\pm 2\\vec{a}\\cdot\\vec{b}\\): adding cancels the cross term (Parallelogram Law), while subtracting cancels the individual lengths (Polarization).'
      },
      derivation: {
        vi: '1) \\(|\\vec{a}+\\vec{b}|^2=|\\vec{a}|^2+2\\vec{a}\\cdot\\vec{b}+|\\vec{b}|^2\\).<br>2) \\(|\\vec{a}-\\vec{b}|^2=|\\vec{a}|^2-2\\vec{a}\\cdot\\vec{b}+|\\vec{b}|^2\\).<br>3) Cộng vế với vế được \\(|\\vec{a}+\\vec{b}|^2+|\\vec{a}-\\vec{b}|^2=2(|\\vec{a}|^2+|\\vec{b}|^2)\\).<br>4) Trừ vế với vế được \\(|\\vec{a}+\\vec{b}|^2-|\\vec{a}-\\vec{b}|^2=4\\vec{a}\\cdot\\vec{b}\\implies\\vec{a}\\cdot\\vec{b}=\\frac{|\\vec{a}+\\vec{b}|^2-|\\vec{a}-\\vec{b}|^2}{4}\\).',
        en: '1) \\(|\\vec{a}+\\vec{b}|^2=|\\vec{a}|^2+2\\vec{a}\\cdot\\vec{b}+|\\vec{b}|^2\\).<br>2) \\(|\\vec{a}-\\vec{b}|^2=|\\vec{a}|^2-2\\vec{a}\\cdot\\vec{b}+|\\vec{b}|^2\\).<br>3) Adding cancels \\(\\pm 2\\vec{a}\\cdot\\vec{b}\\), yielding \\(2(|\\vec{a}|^2+|\\vec{b}|^2)\\).<br>4) Subtracting cancels \\(|\\vec{a}|^2+|\\vec{b}|^2\\), leaving \\(4\\vec{a}\\cdot\\vec{b}\\).'
      },
      workedExample: {
        problem: {
          vi: 'Hình bình hành \\(ABCD\\) có \\(AB=7\\), \\(AD=9\\) và đường chéo \\(BD=14\\). Tính độ dài đường chéo \\(AC\\) và tích vô hướng \\(\\vec{AB}\\cdot\\vec{AD}\\).',
          en: 'Parallelogram \\(ABCD\\) has \\(AB=7\\), \\(AD=9\\), and diagonal \\(BD=14\\). Find diagonal \\(AC\\) and dot product \\(\\vec{AB}\\cdot\\vec{AD}\\).'
        },
        given: {
          vi: '\\(\\vec{AC}=\\vec{AB}+\\vec{AD}\\), \\(\\vec{DB}=\\vec{AB}-\\vec{AD}\\), với \\(|\\vec{AB}|=7\\), \\(|\\vec{AD}|=9\\), \\(|\\vec{DB}|=14\\).',
          en: '\\(\\vec{AC}=\\vec{AB}+\\vec{AD}\\), \\(\\vec{DB}=\\vec{AB}-\\vec{AD}\\), with \\(|\\vec{AB}|=7\\), \\(|\\vec{AD}|=9\\), \\(|\\vec{DB}|=14\\).'
        },
        solution: {
          vi: 'Áp dụng đẳng thức hình bình hành:<br>\\(AC^2+BD^2=2(AB^2+AD^2)\\implies AC^2=2(7^2+9^2)-14^2=2(49+81)-196=260-196=64\\).<br>Do đó \\(AC=8\\).<br>Tính tích vô hướng bằng phân cực:<br>\\(\\vec{AB}\\cdot\\vec{AD}=\\frac{AC^2-BD^2}{4}=\\frac{64-196}{4}=-33\\).',
          en: 'By the Parallelogram Law:<br>\\(AC^2+BD^2=2(AB^2+AD^2)\\implies AC^2=2(49+81)-196=64\\implies AC=8\\).<br>Then by Polarization:<br>\\(\\vec{AB}\\cdot\\vec{AD}=\\frac{AC^2-BD^2}{4}=\\frac{64-196}{4}=-33\\).'
        },
        verification: {
          vi: 'Kiểm tra từ ba cạnh tam giác \\(ABD\\): \\(\\frac{7^2+9^2-14^2}{2}=\\frac{130-196}{2}=-33\\), hoàn toàn trùng khớp. Bất đẳng thức tam giác \\(9-7<8,14<9+7\\) đều thỏa mãn.',
          en: 'Cross-check via \\(\\triangle ABD\\): \\(\\frac{7^2+9^2-14^2}{2}=\\frac{-66}{2}=-33\\), exact match. Triangle inequalities \\(2<8,14<16\\) both hold.'
        }
      },
      whenNotToUse: {
        vi: 'Không áp dụng công thức hình bình hành trực tiếp cho hình thang hay tứ giác bất kỳ mà không ghép thành tổng/hiệu hai vector xuất phát từ cùng một điểm.',
        en: 'Do not apply the diagonal identity to a trapezoid or general quadrilateral unless the diagonals genuinely correspond to \\(\\vec{a}+\\vec{b}\\) and \\(\\vec{a}-\\vec{b}\\).'
      },
      commonMistakes: {
        vi: 'Quên bình phương các độ dài trước khi cộng/trừ, hoặc dùng nhầm mẫu số \\(2\\) thay vì \\(4\\) trong \\(\\frac{|\\vec{a}+\\vec{b}|^2-|\\vec{a}-\\vec{b}|^2}{4}\\).',
        en: 'Forgetting to square lengths before adding/subtracting, or dividing by \\(2\\) instead of \\(4\\) in the polarization formula.'
      },
      practice: [
        {
          id: 'dot-from-sum-diff-p1',
          kind: 'recognition',
          question: {
            vi: 'Biết \\(|\\vec{u}+\\vec{v}|=10\\) và \\(|\\vec{u}-\\vec{v}|=6\\). Tính \\(\\vec{u}\\cdot\\vec{v}\\).',
            en: 'Suppose \\(|\\vec{u}+\\vec{v}|=10\\) and \\(|\\vec{u}-\\vec{v}|=6\\). Find \\(\\vec{u}\\cdot\\vec{v}\\).'
          },
          answer: '16',
          accepted: ['16'],
          hint: {
            vi: 'Dùng \\(\\frac{|\\vec{u}+\\vec{v}|^2-|\\vec{u}-\\vec{v}|^2}{4}\\) (không cần biết \\(|\\vec{u}|\\) hay \\(|\\vec{v}|\\)).',
            en: 'Apply \\(\\frac{|\\vec{u}+\\vec{v}|^2-|\\vec{u}-\\vec{v}|^2}{4}\\); individual lengths are unnecessary.'
          },
          explanation: {
            vi: '\\(\\vec{u}\\cdot\\vec{v}=\\frac{10^2-6^2}{4}=\\frac{100-36}{4}=\\frac{64}{4}=16\\).',
            en: '\\(\\vec{u}\\cdot\\vec{v}=\\frac{10^2-6^2}{4}=\\frac{64}{4}=16\\).'
          }
        },
        {
          id: 'dot-from-sum-diff-p2',
          kind: 'application',
          question: {
            vi: 'Cho hình bình hành \\(ABCD\\) có \\(AB=4\\), \\(BC=7\\) và đường chéo \\(AC=9\\). Tính độ dài đường chéo \\(BD\\).',
            en: 'Parallelogram \\(ABCD\\) has \\(AB=4\\), \\(BC=7\\), and diagonal \\(AC=9\\). Find diagonal \\(BD\\).'
          },
          answer: '7',
          accepted: ['7'],
          hint: {
            vi: 'Đặt \\(BD^2=2(AB^2+BC^2)-AC^2\\) rồi khai căn.',
            en: 'Use \\(BD^2=2(AB^2+BC^2)-AC^2\\) and take the square root.'
          },
          explanation: {
            vi: '\\(BD^2=2(4^2+7^2)-9^2=2(16+49)-81=130-81=49\\implies BD=7\\).',
            en: '\\(BD^2=2(16+49)-81=130-81=49\\implies BD=7\\).'
          }
        }
      ],
      relatedEntryIds: ['dot-from-sides', 'median-product'],
      relatedSimulationIds: ['vector-lab'],
      sources: [{ type: 'curriculum', label: { vi: 'Toán 10 — Biểu thức bình phương vô hướng', en: 'Grade 10 Math — Squared Dot Product Identities' } }],
      tree: [{ vi: 'Vector gốc', en: 'Vectors' }, { vi: 'Tổng & Hiệu', en: 'Sum & Difference' }, { vi: 'Hình bình hành', en: 'Parallelogram Law' }],
      addedOrder: 2,
      usefulScore: 95
    },

    {
      id: 'perpendicular-dot-zero',
      slug: 'perpendicular-dot-zero',
      subject: 'mathematics',
      topic: { vi: 'Vector & Tích vô hướng', en: 'Vectors & Dot Product' },
      grade: ['10', '11'],
      difficulty: 'foundation',
      entryType: 'problem-solving-technique',
      prerequisites: ['dot-product-definition', 'vector-decomposition-basis'],
      estimatedMinutes: 7,
      title: {
        vi: 'Chứng minh vuông góc không cần đo góc bằng tích vô hướng 0',
        en: 'Prove Perpendicularity via Zero Dot Product'
      },
      summary: {
        vi: 'Biến bài toán góc vuông hình học thuần túy (thường cần kẻ thêm đường phụ) thành phép tính đại số gọn gàng \\(\\vec{u}\\cdot\\vec{v}=0\\).',
        en: 'Convert synthetic perpendicularity proofs into clean algebra by checking \\(\\vec{u}\\cdot\\vec{v}=0\\), bypassing auxiliary angle chasing.'
      },
      formulas: [
        '\\vec{u}\\perp\\vec{v}\\iff \\vec{u}\\cdot\\vec{v}=0\\quad(\\text{với }\\vec{u},\\vec{v}\\ne\\vec{0})',
        '\\text{Tọa độ: }\\vec{u}=(x_1,y_1),\\;\\vec{v}=(x_2,y_2)\\implies x_1x_2+y_1y_2=0'
      ],
      problemSolved: {
        vi: 'Chứng minh hai đường thẳng vuông góc trong hình vuông, hình chữ nhật, tam giác cân/đều, hoặc tìm tham số \\(m\\) để hai vector/đoạn thẳng vuông góc.',
        en: 'Prove two segments or lines are perpendicular in squares, rectangles, or triangles, or solve for a parameter forcing orthogonality.'
      },
      recognitionClues: {
        vi: 'Đề yêu cầu "Chứng minh \\(MN\\perp PQ\\)" hoặc "Tìm \\(x\\) để hai đường chéo/đoạn thẳng vuông góc" khi có sẵn bộ vector chuẩn vuông góc (như cạnh hình chữ nhật/hình vuông) hoặc tọa độ.',
        en: 'Prompt asks to prove two segments perpendicular or find when lines meet at \\(90^\\circ\\) inside shapes with a known perpendicular basis or coordinates.'
      },
      conditions: {
        vi: 'Điều kiện \\(\\vec{u}\\cdot\\vec{v}=0\\) cho biết hai đường thẳng chứa \\(\\vec{u},\\vec{v}\\) vuông góc chỉ khi CẢ \\(\\vec{u}\\ne\\vec{0}\\) và \\(\\vec{v}\\ne\\vec{0}\\). Nếu dùng hệ số góc \\(k_1\\cdot k_2=-1\\), phương pháp hệ số góc hỏng khi có đường thẳng đứng.',
        en: 'By convention \\(\\vec{0}\\cdot\\vec{v}=0\\), so to conclude lines are geometrically perpendicular you must verify both vectors are nonzero. Slope test \\(m_1m_2=-1\\) fails for vertical lines, whereas dot product handles all orientations.'
      },
      intuition: {
        vi: 'Vì \\(\\cos 90^\\circ=0\\), thành phần chiếu lên nhau biến mất hoàn toàn. Nếu phân tích được hai đoạn theo hai trục vuông góc \\(\\vec{a},\\vec{b}\\), tích chéo \\(\\vec{a}\\cdot\\vec{b}=0\\) tự triệt tiêu phần hỗn tạp.',
        en: 'Because \\(\\cos 90^\\circ=0\\), orthogonal vectors cast zero projection onto each other. In an orthogonal basis, mixed cross terms drop out immediately.'
      },
      derivation: {
        vi: '1) Với \\(\\vec{u},\\vec{v}\\ne\\vec{0}\\): \\(\\vec{u}\\cdot\\vec{v}=|\\vec{u}||\\vec{v}|\\cos(\\vec{u},\\vec{v})\\).<br>2) Tích bằng \\(0\\iff \\cos(\\vec{u},\\vec{v})=0\\iff (\\vec{u},\\vec{v})=90^\\circ\\).<br>3) Trong hệ tọa độ trực chuẩn: \\(\\vec{u}=x_1\\vec{i}+y_1\\vec{j}\\), \\(\\vec{v}=x_2\\vec{i}+y_2\\vec{j}\\). Do \\(\\vec{i}^2=\\vec{j}^2=1\\) và \\(\\vec{i}\\cdot\\vec{j}=0\\) nên \\(\\vec{u}\\cdot\\vec{v}=x_1x_2+y_1y_2\\).',
        en: '1) For nonzero \\(\\vec{u},\\vec{v}\\): \\(\\vec{u}\\cdot\\vec{v}=|\\vec{u}||\\vec{v}|\\cos\\theta\\).<br>2) Since lengths are positive, the dot product vanishes iff \\(\\cos\\theta=0\\iff\\theta=90^\\circ\\).<br>3) With orthonormal basis \\(\\vec{i},\\vec{j}\\) (\\(\\vec{i}\\cdot\\vec{j}=0\\)), expanding gives \\(x_1x_2+y_1y_2\\).'
      },
      workedExample: {
        problem: {
          vi: 'Cho hình vuông \\(ABCD\\) cạnh \\(a\\). Gọi \\(M, N\\) lần lượt là trung điểm của \\(BC\\) và \\(CD\\). Chứng minh \\(AM\\perp BN\\).',
          en: 'Square \\(ABCD\\) has side \\(a\\), with \\(M, N\\) midpoints of \\(BC, CD\\). Prove \\(AM\\perp BN\\).'
        },
        given: {
          vi: '\\(|\\vec{AB}|=|\\vec{AD}|=a\\), \\(\\vec{AB}\\cdot\\vec{AD}=0\\), \\(\\vec{BM}=\\frac{1}{2}\\vec{AD}\\), \\(\\vec{CN}=-\\frac{1}{2}\\vec{AB}\\).',
          en: '\\(|\\vec{AB}|=|\\vec{AD}|=a\\), \\(\\vec{AB}\\cdot\\vec{AD}=0\\), \\(\\vec{BM}=\\frac{1}{2}\\vec{AD}\\), \\(\\vec{CN}=-\\frac{1}{2}\\vec{AB}\\).'
        },
        solution: {
          vi: 'Phân tích hai vector theo \\(\\vec{AB}\\) và \\(\\vec{AD}\\):<br>\\(\\vec{AM}=\\vec{AB}+\\frac{1}{2}\\vec{AD}\\), và \\(\\vec{BN}=\\vec{BC}+\\vec{CN}=\\vec{AD}-\\frac{1}{2}\\vec{AB}\\).<br>Nhân vô hướng:<br>\\(\\vec{AM}\\cdot\\vec{BN}=\\left(\\vec{AB}+\\frac{1}{2}\\vec{AD}\\right)\\cdot\\left(-\\frac{1}{2}\\vec{AB}+\\vec{AD}\\right)=-\\frac{1}{2}AB^2+\\frac{1}{2}AD^2+\\frac{3}{4}\\vec{AB}\\cdot\\vec{AD}\\).<br>Vì \\(AB=AD=a\\) và \\(\\vec{AB}\\cdot\\vec{AD}=0\\), suy ra \\(\\vec{AM}\\cdot\\vec{BN}=-\\frac{1}{2}a^2+\\frac{1}{2}a^2=0\\).<br>Vì \\(AM,BN>0\\) nên \\(AM\\perp BN\\).',
          en: 'Decompose both segments along \\(\\vec{AB}, \\vec{AD}\\):<br>\\(\\vec{AM}=\\vec{AB}+\\frac{1}{2}\\vec{AD}\\), \\(\\vec{BN}=-\\frac{1}{2}\\vec{AB}+\\vec{AD}\\).<br>Take dot product (using \\(\\vec{AB}\\cdot\\vec{AD}=0\\)):<br>\\(\\vec{AM}\\cdot\\vec{BN}=-\\frac{1}{2}|\\vec{AB}|^2+\\frac{1}{2}|\\vec{AD}|^2=-\\frac{1}{2}a^2+\\frac{1}{2}a^2=0\\).<br>Both lengths are nonzero, hence \\(AM\\perp BN\\).'
        },
        verification: {
          vi: 'Kiểm chứng tọa độ với \\(A(0,0), B(a,0), C(a,a), D(0,a)\\): \\(M(a,a/2), N(a/2,a)\\implies \\vec{AM}=(a,a/2),\\;\\vec{BN}=(-a/2,a)\\implies a(-a/2)+(a/2)a=0\\).',
          en: 'Coordinate check with \\(A(0,0), B(a,0), C(a,a), D(0,a)\\): \\(\\vec{AM}=(a,a/2),\\;\\vec{BN}=(-a/2,a)\\implies -a^2/2+a^2/2=0\\).'
        }
      },
      whenNotToUse: {
        vi: 'Không áp dụng được nếu hai vector chỉ cùng độ dài nhưng góc gốc không rõ (lúc đó tính \\(\\vec{a}\\cdot\\vec{b}\\) trước), hoặc nếu quên kiểm tra vector có thể bị suy biến thành \\(\\vec{0}\\) (ví dụ khi hai điểm trùng nhau theo tham số).',
        en: 'Do not confuse \\(\\vec{u}\\cdot\\vec{v}=0\\) with orthogonality of lines when one parameter value collapses an endpoint so \\(\\vec{u}=\\vec{0}\\); also verify the metric is Euclidean (orthonormal basis).'
      },
      commonMistakes: {
        vi: 'Nhầm điều kiện vuông góc \\(x_1x_2+y_1y_2=0\\) với điều kiện cùng phương \\(x_1y_2-x_2y_1=0\\), hoặc nhầm chiều dấu của \\(\\vec{CN}=-\\frac{1}{2}\\vec{AB}\\).',
        en: 'Confusing the orthogonality condition \\(x_1x_2+y_1y_2=0\\) with collinearity \\(x_1y_2-x_2y_1=0\\), or flipping the orientation sign of \\(\\vec{CN}\\).'
      },
      practice: [
        {
          id: 'perp-p1',
          kind: 'recognition',
          question: {
            vi: 'Cho \\(\\vec{u}=(3,-2)\\) và \\(\\vec{v}=(4,m)\\). Tìm \\(m\\) để \\(\\vec{u}\\perp\\vec{v}\\).',
            en: 'Given \\(\\vec{u}=(3,-2)\\) and \\(\\vec{v}=(4,m)\\). Find \\(m\\) so that \\(\\vec{u}\\perp\\vec{v}\\).'
          },
          answer: '6',
          accepted: ['6'],
          hint: {
            vi: 'Lập phương trình \\(x_1x_2+y_1y_2=0\\).',
            en: 'Solve \\(x_1x_2+y_1y_2=0\\).'
          },
          explanation: {
            vi: '\\(3\\cdot 4+(-2)m=0\\iff 12-2m=0\\iff m=6\\).',
            en: '\\(3\\cdot 4+(-2)m=0\\iff 12-2m=0\\iff m=6\\).'
          }
        },
        {
          id: 'perp-p2',
          kind: 'application',
          question: {
            vi: 'Cho hình chữ nhật \\(ABCD\\) có \\(AB=8\\), \\(AD=4\\). Gọi \\(M\\) là trung điểm \\(BC\\), lấy \\(N\\) trên đoạn \\(CD\\) sao cho \\(CN=x\\). Tìm \\(x\\) để \\(AM\\perp BN\\).',
            en: 'Rectangle \\(ABCD\\) has \\(AB=8\\) and \\(AD=4\\). Let \\(M\\) be the midpoint of \\(BC\\) and \\(N\\) lie on segment \\(CD\\) with \\(CN=x\\). Find \\(x\\) so \\(AM\\perp BN\\).'
          },
          answer: '1',
          accepted: ['1'],
          hint: {
            vi: 'Viết \\(\\vec{AM}=\\vec{AB}+\\frac{1}{2}\\vec{AD}\\) và \\(\\vec{BN}=\\vec{AD}-\\frac{x}{8}\\vec{AB}\\), sau đó đặt \\(\\vec{AM}\\cdot\\vec{BN}=0\\).',
            en: 'Express \\(\\vec{AM}=\\vec{AB}+\\frac{1}{2}\\vec{AD}\\) and \\(\\vec{BN}=\\vec{AD}-\\frac{x}{8}\\vec{AB}\\), then enforce zero dot product.'
          },
          explanation: {
            vi: '\\(\\vec{AM}\\cdot\\vec{BN}=-\\frac{x}{8}AB^2+\\frac{1}{2}AD^2=-\\frac{x}{8}(64)+\\frac{1}{2}(16)=-8x+8=0\\implies x=1\\) (hợp lệ vì \\(0<1<8\\)).',
            en: '\\(\\vec{AM}\\cdot\\vec{BN}=-\\frac{x}{8}(64)+\\frac{1}{2}(16)=-8x+8=0\\implies x=1\\), which lies on segment \\(CD\\).'
          }
        }
      ],
      relatedEntryIds: ['dot-from-sides', 'vector-decomposition-basis', 'coord-perp-dot'],
      relatedSimulationIds: ['vector-lab'],
      sources: [{ type: 'curriculum', label: { vi: 'Toán 10 — Tích vô hướng & Ứng dụng chứng minh vuông góc', en: 'Grade 10 Math — Orthogonality via Dot Product' } }],
      tree: [{ vi: 'Vector', en: 'Vectors' }, { vi: 'Góc vuông', en: 'Right Angle' }, { vi: 'Khử tọa độ/cơ sở', en: 'Basis Expansion' }],
      addedOrder: 3,
      usefulScore: 96
    },

    {
      id: 'vector-decomposition-basis',
      slug: 'vector-decomposition-basis',
      subject: 'mathematics',
      topic: { vi: 'Vector & Hình học phẳng', en: 'Vectors & Plane Geometry' },
      grade: ['10', '11'],
      difficulty: 'foundation',
      entryType: 'problem-solving-technique',
      prerequisites: ['vector-addition-subtraction'],
      estimatedMinutes: 9,
      title: {
        vi: 'Phân tích vector theo hai vector gốc để tìm giao điểm & tỉ số',
        en: 'Basis Decomposition to Solve Intersections and Segment Ratios'
      },
      summary: {
        vi: 'Mọi vector đồng phẳng đều biểu diễn duy nhất qua hai vector không cùng phương \\(\\vec{a},\\vec{b}\\); đồng nhất hai cách biểu diễn giúp giải tỉ số thẳng hàng cực nhanh.',
        en: 'Every coplanar vector has a unique decomposition over two non-collinear basis vectors, letting you find intersections by equating coefficients.'
      },
      formulas: [
        '\\vec{x}=m\\vec{a}+n\\vec{b}\\quad(\\vec{a},\\vec{b}\\text{ không cùng phương}\\implies(m,n)\\text{ duy nhất})',
        'm_1\\vec{a}+n_1\\vec{b}=m_2\\vec{a}+n_2\\vec{b}\\iff m_1=m_2\\;\\text{và}\\;n_1=n_2'
      ],
      problemSolved: {
        vi: 'Tìm tỉ số đoạn thẳng tại giao điểm hai đường cắt nhau (thay cho định lý Menelaus) và biểu diễn mọi điểm phụ chỉ qua hai cạnh \\(\\vec{AB},\\vec{AC}\\) cố định.',
        en: 'Find intersection ratios inside triangles (replacing auxiliary parallels or Menelaus) by expressing points via two fixed sides \\(\\vec{AB},\\vec{AC}\\).'
      },
      recognitionClues: {
        vi: 'Đề cho tam giác \\(ABC\\) với các điểm chia cạnh theo tỉ số xác định (\\(BM=kBC, AN=pAC,...\\)) và hỏi vị trí giao điểm hoặc chứng minh thẳng hàng.',
        en: 'A triangle \\(ABC\\) has points dividing sides in fixed ratios and asks for a cevian intersection ratio or collinearity.'
      },
      conditions: {
        vi: 'BẮT BUỘC hai vector gốc \\(\\vec{a},\\vec{b}\\) phải không cùng phương (ví dụ hai cạnh thực sự của tam giác). Tính duy nhất của cặp \\((m,n)\\) mất hiệu lực nếu \\(\\vec{a},\\vec{b}\\) cùng phương hoặc đồng phẳng sai trong không gian 3D (khi cần 3 vector gốc).',
        en: 'Crucial condition: basis vectors \\(\\vec{a},\\vec{b}\\) MUST be non-collinear. Coefficient matching fails if they are parallel, or in 3D when a third non-coplanar direction is present.'
      },
      intuition: {
        vi: 'Hai cạnh \\(\\vec{AB},\\vec{AC}\\) giống như cặp trục tọa độ nghiêng: mỗi điểm trong mặt phẳng có một "tọa độ xiên" \\((m,n)\\) duy nhất, nên nếu đi đến giao điểm \\(I\\) theo hai đường khác nhau, hai cặp hệ số phải trùng khớp.',
        en: 'Two non-collinear edges act like a skewed coordinate grid: every point has unique coordinates \\((m,n)\\), so walking to an intersection along two lines must produce identical coefficients.'
      },
      derivation: {
        vi: 'Giả sử \\(m_1\\vec{a}+n_1\\vec{b}=m_2\\vec{a}+n_2\\vec{b}\\iff (m_1-m_2)\\vec{a}=(n_2-n_1)\\vec{b}\\).<br>Nếu \\(m_1\\ne m_2\\), chia hai vế cho \\(m_1-m_2\\) cho thấy \\(\\vec{a}\\) cùng phương với \\(\\vec{b}\\), mâu thuẫn giả thiết không cùng phương.<br>Vậy \\(m_1=m_2\\) và tương tự \\(n_1=n_2\\).',
        en: 'Suppose \\(m_1\\vec{a}+n_1\\vec{b}=m_2\\vec{a}+n_2\\vec{b}\\iff (m_1-m_2)\\vec{a}=(n_2-n_1)\\vec{b}\\). If \\(m_1\\ne m_2\\), then \\(\\vec{a}\\) would be a scalar multiple of \\(\\vec{b}\\), contradicting non-collinearity. Hence \\(m_1=m_2\\) and \\(n_1=n_2\\).'
      },
      workedExample: {
        problem: {
          vi: 'Cho tam giác \\(ABC\\), lấy \\(M\\) trên \\(BC\\) sao cho \\(MB=2MC\\), gọi \\(I\\) là trung điểm \\(AM\\). Đường thẳng \\(BI\\) cắt \\(AC\\) tại \\(K\\). Tính tỉ số \\(\\frac{AK}{AC}\\).',
          en: 'In \\(\\triangle ABC\\), point \\(M\\) on \\(BC\\) satisfies \\(MB=2MC\\), and \\(I\\) is the midpoint of \\(AM\\). Line \\(BI\\) meets \\(AC\\) at \\(K\\). Find \\(\\frac{AK}{AC}\\).'
        },
        given: {
          vi: '\\(\\vec{BM}=\\frac{2}{3}\\vec{BC}\\), \\(\\vec{AI}=\\frac{1}{2}\\vec{AM}\\), \\(B, I, K\\) thẳng hàng và \\(K\\in AC\\).',
          en: '\\(\\vec{BM}=\\frac{2}{3}\\vec{BC}\\), \\(\\vec{AI}=\\frac{1}{2}\\vec{AM}\\), with \\(B,I,K\\) collinear and \\(K\\in AC\\).'
        },
        solution: {
          vi: 'Chọn gốc \\(A\\) và cơ sở \\(\\vec{AB},\\vec{AC}\\).<br>1) \\(\\vec{AM}=\\vec{AB}+\\frac{2}{3}(\\vec{AC}-\\vec{AB})=\\frac{1}{3}\\vec{AB}+\\frac{2}{3}\\vec{AC}\\).<br>2) \\(\\vec{AI}=\\frac{1}{2}\\vec{AM}=\\frac{1}{6}\\vec{AB}+\\frac{1}{3}\\vec{AC}\\implies \\vec{BI}=\\vec{AI}-\\vec{AB}=-\\frac{5}{6}\\vec{AB}+\\frac{1}{3}\\vec{AC}\\).<br>3) Vì \\(B,I,K\\) thẳng hàng nên \\(\\vec{BK}=t\\vec{BI}=-\\frac{5t}{6}\\vec{AB}+\\frac{t}{3}\\vec{AC}\\), suy ra \\(\\vec{AK}=\\vec{AB}+\\vec{BK}=(1-\\frac{5t}{6})\\vec{AB}+\\frac{t}{3}\\vec{AC}\\).<br>4) Vì \\(K\\in AC\\), hệ số của \\(\\vec{AB}\\) phải bằng \\(0\\): \\(1-\\frac{5t}{6}=0\\implies t=\\frac{6}{5}\\).<br>Do đó \\(\\vec{AK}=\\frac{6/5}{3}\\vec{AC}=\\frac{2}{5}\\vec{AC}\\implies \\frac{AK}{AC}=\\frac{2}{5}\\).',
          en: 'Choose origin \\(A\\) and basis \\(\\vec{AB},\\vec{AC}\\).<br>1) \\(\\vec{AM}=\\frac{1}{3}\\vec{AB}+\\frac{2}{3}\\vec{AC}\\), so \\(\\vec{AI}=\\frac{1}{6}\\vec{AB}+\\frac{1}{3}\\vec{AC}\\).<br>2) \\(\\vec{BI}=\\vec{AI}-\\vec{AB}=-\\frac{5}{6}\\vec{AB}+\\frac{1}{3}\\vec{AC}\\).<br>3) Since \\(\\vec{BK}=t\\vec{BI}\\), we get \\(\\vec{AK}=(1-\\frac{5t}{6})\\vec{AB}+\\frac{t}{3}\\vec{AC}\\).<br>4) Because \\(K\\in AC\\), the \\(\\vec{AB}\\) coefficient vanishes: \\(1-\\frac{5t}{6}=0\\implies t=\\frac{6}{5}\\implies \\vec{AK}=\\frac{2}{5}\\vec{AC}\\). Ratio \\(=\\frac{2}{5}\\).'
        },
        verification: {
          vi: 'Kiểm chứng bằng định lý Menelaus cho \\(\\triangle AMC\\) và cát tuyến \\(BIK\\): \\(\\frac{KC}{KA}\\cdot\\frac{IA}{IM}\\cdot\\frac{BM}{BC}=1\\implies \\frac{KC}{KA}\\cdot 1\\cdot\\frac{2}{3}=1\\implies \\frac{KC}{KA}=\\frac{3}{2}\\implies \\frac{KA}{AC}=\\frac{2}{5}\\). Chính xác.',
          en: 'Menelaus check on \\(\\triangle AMC\\) with transversal \\(BIK\\): \\(\\frac{KC}{KA}\\cdot\\frac{IA}{IM}\\cdot\\frac{BM}{BC}=1\\implies \\frac{KC}{KA}\\cdot 1\\cdot\\frac{2}{3}=1\\implies \\frac{KA}{AC}=\\frac{2}{5}\\). Confirmed.'
        }
      },
      whenNotToUse: {
        vi: 'Không được đồng nhất hệ số nếu hai vector cơ sở \\(\\vec{a},\\vec{b}\\) suy biến cùng phương (ví dụ ba điểm \\(A,B,C\\) thẳng hàng), và tránh dùng khi bài toán cho sẵn hệ trục vuông góc thì tọa độ trực tiếp gọn hơn.',
        en: 'Never equate coefficients if the two basis vectors might become collinear (e.g., degenerate triangle), and in rectangular shapes direct Cartesian coordinates may be faster.'
      },
      commonMistakes: {
        vi: 'Ngược chiều tỉ số khi chia đoạn (nhầm \\(\\vec{BM}=\\frac{2}{3}\\vec{BC}\\) thành \\(\\frac{1}{3}\\)), hoặc quên chuyển cùng gốc \\(A\\) khi lập \\(\\vec{AK}\\).',
        en: 'Inverting the division fraction (\\(1/3\\) vs \\(2/3\\)), or failing to anchor all vectors at a common origin before equating coefficients.'
      },
      practice: [
        {
          id: 'basis-p1',
          kind: 'recognition',
          question: {
            vi: 'Cho tam giác \\(ABC\\), điểm \\(M\\) thuộc cạnh \\(BC\\) thỏa \\(\\vec{BM}=\\frac{1}{4}\\vec{BC}\\). Khi phân tích \\(\\vec{AM}=x\\vec{AB}+y\\vec{AC}\\), giá trị \\(y\\) bằng bao nhiêu (viết dưới dạng số thập phân)?',
            en: 'In \\(\\triangle ABC\\), point \\(M\\) satisfies \\(\\vec{BM}=\\frac{1}{4}\\vec{BC}\\). When writing \\(\\vec{AM}=x\\vec{AB}+y\\vec{AC}\\), what is \\(y\\) (as a fraction or decimal)?'
          },
          answer: '1/4',
          accepted: ['1/4', '0.25', '0,25'],
          hint: {
            vi: 'Viết \\(\\vec{AM}=\\vec{AB}+\\frac{1}{4}(\\vec{AC}-\\vec{AB})\\).',
            en: 'Expand \\(\\vec{AM}=\\vec{AB}+\\frac{1}{4}(\\vec{AC}-\\vec{AB})\\).'
          },
          explanation: {
            vi: '\\(\\vec{AM}=\\vec{AB}+\\frac{1}{4}\\vec{AC}-\\frac{1}{4}\\vec{AB}=\\frac{3}{4}\\vec{AB}+\\frac{1}{4}\\vec{AC}\\implies y=\\frac{1}{4}=0.25\\).',
            en: '\\(\\vec{AM}=\\frac{3}{4}\\vec{AB}+\\frac{1}{4}\\vec{AC}\\), so \\(y=1/4=0.25\\).'
          }
        },
        {
          id: 'basis-p2',
          kind: 'application',
          question: {
            vi: 'Cho tam giác \\(ABC\\), \\(D\\) là trung điểm \\(AC\\) và \\(E\\) trên \\(BC\\) sao cho \\(BE=\\frac{1}{3}BC\\). Hai đoạn \\(AE\\) và \\(BD\\) cắt nhau tại \\(I\\). Tính tỉ số \\(\\frac{BI}{BD}\\) (dạng phân số tối giản hoặc thập phân).',
            en: 'In \\(\\triangle ABC\\), \\(D\\) is the midpoint of \\(AC\\) and \\(E\\) lies on \\(BC\\) with \\(BE=\\frac{1}{3}BC\\). Segments \\(AE\\) and \\(BD\\) meet at \\(I\\). Find \\(\\frac{BI}{BD}\\).'
          },
          answer: '1/2',
          accepted: ['1/2', '0.5', '0,5'],
          hint: {
            vi: 'Biểu diễn \\(\\vec{AE}=\\frac{2}{3}\\vec{AB}+\\frac{1}{3}\\vec{AC}\\), đặt \\(\\vec{AI}=t\\vec{AE}\\) và đồng nhất với \\(\\vec{AI}=(1-u)\\vec{AB}+u\\vec{AD}\\).',
            en: 'Write \\(\\vec{AE}=\\frac{2}{3}\\vec{AB}+\\frac{1}{3}\\vec{AC}\\), set \\(\\vec{AI}=t\\vec{AE}=(1-u)\\vec{AB}+\\frac{u}{2}\\vec{AC}\\), and equate coefficients.'
          },
          explanation: {
            vi: 'Ta có \\(\\vec{AI}=t(\\frac{2}{3}\\vec{AB}+\\frac{1}{3}\\vec{AC})=(1-u)\\vec{AB}+\\frac{u}{2}\\vec{AC}\\). Đồng nhất hệ số: \\(1-u=\\frac{2}{3}t\\) và \\(\\frac{u}{2}=\\frac{1}{3}t\\implies u=\\frac{2}{3}t\\implies 1-u=u\\implies u=\\frac{1}{2}\\). Vì \\(\\vec{BI}=u\\vec{BD}\\) nên \\(\\frac{BI}{BD}=\\frac{1}{2}\\).',
            en: 'Equating coefficients of \\(\\vec{AB},\\vec{AC}\\): \\(1-u=\\frac{2}{3}t\\) and \\(\\frac{u}{2}=\\frac{1}{3}t\\implies u=1-u\\implies u=\\frac{1}{2}\\), so \\(\\frac{BI}{BD}=\\frac{1}{2}\\).'
          }
        }
      ],
      relatedEntryIds: ['collinear-sum-one', 'perpendicular-dot-zero'],
      relatedSimulationIds: ['vector-lab'],
      sources: [{ type: 'curriculum', label: { vi: 'Toán 10 — Phân tích một vector theo hai vector không cùng phương', en: 'Grade 10 Math — Vector Basis Decomposition' } }],
      tree: [{ vi: 'Vector', en: 'Vectors' }, { vi: 'Hệ số gốc', en: 'Basis Coeffs' }, { vi: 'Giao điểm', en: 'Intersections' }],
      addedOrder: 4,
      usefulScore: 94
    },

    {
      id: 'vector-projection-length',
      slug: 'vector-projection-length',
      subject: 'mathematics',
      topic: { vi: 'Vector & Tọa độ', en: 'Vectors & Coordinates' },
      grade: ['10', '12'],
      difficulty: 'intermediate',
      entryType: 'formula',
      prerequisites: ['dot-product-definition'],
      estimatedMinutes: 8,
      title: {
        vi: 'Hình chiếu vuông góc của vector & độ dài chiếu trực tiếp',
        en: 'Orthogonal Vector Projection & Direct Projection Length'
      },
      summary: {
        vi: 'Tìm ngay vector hình chiếu vuông góc \\(H\\) của một điểm xuống đường thẳng hoặc độ dài phần song song mà không cần viết phương trình đường thẳng vuông góc.',
        en: 'Find the orthogonal foot \\(H\\) and the parallel component directly using dot products, skipping perpendicular-line equations.'
      },
      formulas: [
        '\\operatorname{proj}_{\\vec{b}}\\vec{a}=\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|^2}\\vec{b},\\qquad \\ell_{\\parallel}=\\frac{|\\vec{a}\\cdot\\vec{b}|}{|\\vec{b}|}',
        '\\vec{a}_{\\perp}=\\vec{a}-\\operatorname{proj}_{\\vec{b}}\\vec{a}\\implies d(C,AB)=|\\vec{AC}-\\operatorname{proj}_{\\vec{AB}}\\vec{AC}|'
      ],
      problemSolved: {
        vi: 'Tìm tọa độ hình chiếu \\(H\\) của điểm \\(C\\) lên đường thẳng \\(AB\\), tính phần lực có ích theo phương dịch chuyển, hoặc phân tích vector thành hai thành phần vuông góc.',
        en: 'Find the orthogonal projection point \\(H\\) of \\(C\\) onto line \\(AB\\), resolve components along a direction, or compute perpendicular distance.'
      },
      recognitionClues: {
        vi: 'Đề cho tọa độ ba điểm \\(A,B,C\\) hỏi chân đường cao \\(H\\) hoặc độ dài đoạn \\(AH\\), hay cho hai vector \\(\\vec{a},\\vec{b}\\) yêu cầu tách phần song song và vuông góc với \\(\\vec{b}\\).',
        en: 'Coordinates of \\(A,B,C\\) asking for the altitude foot \\(H\\) or length \\(AH\\), or separating parallel and orthogonal components relative to \\(\\vec{b}\\).'
      },
      conditions: {
        vi: 'Yêu cầu \\(\\vec{b}\\ne\\vec{0}\\) (tức hai điểm \\(A\\ne B\\)). Độ dài \\(\\ell_\\parallel\\) có giá trị tuyệt đối; nếu tính hình chiếu có hướng (đại số) thì giữ nguyên dấu của \\(\\vec{a}\\cdot\\vec{b}\\).',
        en: 'Requires \\(\\vec{b}\\ne\\vec{0}\\) (distinct points \\(A\\ne B\\)). Scalar projection keeps the sign of \\(\\vec{a}\\cdot\\vec{b}\\) while geometric length takes the absolute value.'
      },
      intuition: {
        vi: 'Biểu thức \\(\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|}\\) đo "bóng đổ" đại số của \\(\\vec{a}\\) lên phương \\(\\vec{b}\\); nhân thêm vector đơn vị \\(\\frac{\\vec{b}}{|\\vec{b}|}\\) chính là dựng lại đúng mũi tên hình chiếu, vì thế mẫu số xuất hiện \\(|\\vec{b}|^2\\).',
        en: '\\(\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|}\\) gives the signed shadow length along \\(\\vec{b}\\); multiplying by unit direction \\(\\frac{\\vec{b}}{|\\vec{b}|}\\) scales \\(\\vec{b}\\) by \\(\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|^2}\\).'
      },
      derivation: {
        vi: '1) Vì \\(H\\in AB\\), đặt \\(\\vec{AH}=t\\vec{AB}\\).<br>2) Điều kiện \\(CH\\perp AB\\iff \\vec{HC}\\cdot\\vec{AB}=0\\iff (\\vec{AC}-t\\vec{AB})\\cdot\\vec{AB}=0\\).<br>3) Suy ra \\(\\vec{AC}\\cdot\\vec{AB}-t|\\vec{AB}|^2=0\\implies t=\\frac{\\vec{AC}\\cdot\\vec{AB}}{|\\vec{AB}|^2}\\).<br>4) Độ dài hình chiếu: \\(AH=|t||\\vec{AB}|=\\frac{|\\vec{AC}\\cdot\\vec{AB}|}{|\\vec{AB}|}\\).',
        en: '1) Since \\(H\\in AB\\), set \\(\\vec{AH}=t\\vec{AB}\\).<br>2) Orthogonality \\(CH\\perp AB\\) requires \\((\\vec{AC}-t\\vec{AB})\\cdot\\vec{AB}=0\\).<br>3) Solving for \\(t\\) gives \\(t=\\frac{\\vec{AC}\\cdot\\vec{AB}}{|\\vec{AB}|^2}\\), and length \\(AH=\\frac{|\\vec{AC}\\cdot\\vec{AB}|}{|\\vec{AB}|}\\).'
      },
      workedExample: {
        problem: {
          vi: 'Trong mặt phẳng \\(Oxy\\), cho \\(A(0,0)\\), \\(B(3,4)\\), \\(C(5,5)\\). Tìm hình chiếu \\(H\\) của \\(C\\) lên đường thẳng \\(AB\\) và tính độ dài \\(AH\\).',
          en: 'In the coordinate plane, let \\(A(0,0)\\), \\(B(3,4)\\), and \\(C(5,5)\\). Find the projection \\(H\\) of \\(C\\) onto \\(AB\\) and length \\(AH\\).'
        },
        given: {
          vi: '\\(\\vec{AB}=(3,4)\\), \\(|\\vec{AB}|^2=25\\), \\(\\vec{AC}=(5,5)\\).',
          en: '\\(\\vec{AB}=(3,4)\\), \\(|\\vec{AB}|^2=25\\), \\(\\vec{AC}=(5,5)\\).'
        },
        solution: {
          vi: 'Tính \\(\\vec{AC}\\cdot\\vec{AB}=5\\cdot 3+5\\cdot 4=35\\).<br>Hệ số chiếu \\(t=\\frac{35}{25}=\\frac{7}{5}\\).<br>Do đó \\(\\vec{AH}=\\frac{7}{5}(3,4)=(4.2,\\;5.6)\\implies H(4.2,\\;5.6)\\).<br>Độ dài \\(AH=\\frac{35}{\\sqrt{3^2+4^2}}=\\frac{35}{5}=7\\).',
          en: 'Compute \\(\\vec{AC}\\cdot\\vec{AB}=5\\cdot 3+5\\cdot 4=35\\).<br>Scale factor \\(t=\\frac{35}{25}=\\frac{7}{5}\\), giving \\(H=(4.2,5.6)\\).<br>Length \\(AH=\\frac{35}{5}=7\\).'
        },
        verification: {
          vi: 'Kiểm tra vuông góc: \\(\\vec{HC}=(5-4.2,\\;5-5.6)=(0.8,\\;-0.6)\\). Tích vô hướng \\(\\vec{HC}\\cdot\\vec{AB}=0.8\\cdot 3-0.6\\cdot 4=2.4-2.4=0\\). Và \\(|\\vec{AH}|=\\sqrt{4.2^2+5.6^2}=\\frac{7}{5}\\cdot 5=7\\).',
          en: 'Verify orthogonality: \\(\\vec{HC}=(0.8,-0.6)\\), dot product with \\((3,4)\\) is \\(2.4-2.4=0\\), and \\(|\\vec{AH}|=\\frac{7}{5}\\cdot 5=7\\).'
        }
      },
      whenNotToUse: {
        vi: 'Không thay công thức vector sang công thức hàm số \\(y=ax+b\\) khi \\(AB\\) thẳng đứng; đồng thời lưu ý khi đề hỏi hình chiếu của \\(\\vec{a}\\) lên \\(\\vec{b}\\) thì mẫu số là \\(|\\vec{b}|^2\\), KHÔNG phải \\(|\\vec{a}|^2\\).',
        en: 'Do not confuse \\(\\operatorname{proj}_{\\vec{b}}\\vec{a}\\) with \\(\\operatorname{proj}_{\\vec{a}}\\vec{b}\\): the denominator always squares the target direction \\(\\vec{b}\\), never \\(\\vec{a}\\).'
      },
      commonMistakes: {
        vi: 'Viết thiếu bình phương ở mẫu thành \\(\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|}\\vec{b}\\) (sai đơn vị chiều dài), hoặc chia nhầm cho \\(\\vec{a}\\cdot\\vec{a}\\).',
        en: 'Putting \\(|\\vec{b}|\\) instead of \\(|\\vec{b}|^2\\) in the vector projection denominator (giving wrong scaling), or dividing by \\(|\\vec{a}|^2\\).'
      },
      practice: [
        {
          id: 'proj-p1',
          kind: 'recognition',
          question: {
            vi: 'Tính độ dài hình chiếu vuông góc của \\(\\vec{a}=(5,5)\\) lên phương của \\(\\vec{b}=(4,3)\\).',
            en: 'Find the length of the orthogonal projection of \\(\\vec{a}=(5,5)\\) onto \\(\\vec{b}=(4,3)\\).'
          },
          answer: '7',
          accepted: ['7'],
          hint: {
            vi: 'Dùng \\(\\ell_{\\parallel}=\\frac{|\\vec{a}\\cdot\\vec{b}|}{|\\vec{b}|}\\).',
            en: 'Compute \\(\\frac{|\\vec{a}\\cdot\\vec{b}|}{|\\vec{b}|}\\).'
          },
          explanation: {
            vi: '\\(\\vec{a}\\cdot\\vec{b}=5\\cdot 4+5\\cdot 3=35\\), \\(|\\vec{b}|=\\sqrt{4^2+3^2}=5\\implies \\ell_{\\parallel}=\\frac{35}{5}=7\\).',
            en: '\\(\\vec{a}\\cdot\\vec{b}=35\\) and \\(|\\vec{b}|=5\\), so projection length \\(=\\frac{35}{5}=7\\).'
          }
        },
        {
          id: 'proj-p2',
          kind: 'application',
          question: {
            vi: 'Cho \\(A(1,1)\\), \\(B(7,9)\\), \\(C(11,1)\\). Gọi \\(H\\) là hình chiếu vuông góc của \\(C\\) lên đường thẳng \\(AB\\). Tính chiều cao \\(CH\\) bằng phương pháp chiếu vector.',
            en: 'Given \\(A(1,1)\\), \\(B(7,9)\\), and \\(C(11,1)\\), let \\(H\\) be the projection of \\(C\\) onto \\(AB\\). Find altitude \\(CH\\).'
          },
          answer: '8',
          accepted: ['8'],
          hint: {
            vi: 'Tính \\(AH=\\frac{|\\vec{AC}\\cdot\\vec{AB}|}{|\\vec{AB}|}\\), rồi dùng Pytago \\(CH=\\sqrt{AC^2-AH^2}\\).',
            en: 'Find \\(AH=\\frac{|\\vec{AC}\\cdot\\vec{AB}|}{|\\vec{AB}|}\\), then use \\(CH=\\sqrt{AC^2-AH^2}\\).'
          },
          explanation: {
            vi: '\\(\\vec{AB}=(6,8)\\implies AB=10\\); \\(\\vec{AC}=(10,0)\\implies AC=10\\). Tích vô hướng \\(\\vec{AC}\\cdot\\vec{AB}=60\\implies AH=\\frac{60}{10}=6\\). Do đó \\(CH=\\sqrt{10^2-6^2}=8\\).',
            en: '\\(\\vec{AB}=(6,8)\\) has length \\(10\\), \\(\\vec{AC}=(10,0)\\) has length \\(10\\), dot product \\(=60\\), so \\(AH=6\\) and \\(CH=\\sqrt{10^2-6^2}=8\\).'
          }
        }
      ],
      relatedEntryIds: ['perpendicular-dot-zero', 'dot-from-sides'],
      relatedSimulationIds: ['vector-lab'],
      sources: [{ type: 'curriculum', label: { vi: 'Toán 10 & 12 — Hình chiếu vuông góc và tích vô hướng', en: 'Grade 10–12 Math — Vector Projection' } }],
      tree: [{ vi: 'Vector', en: 'Vectors' }, { vi: 'Chiếu vuông góc', en: 'Projection' }, { vi: 'Khoảng cách', en: 'Distance' }],
      addedOrder: 5,
      usefulScore: 91
    },

    {
      id: 'centroid-vector-sum',
      slug: 'centroid-vector-sum',
      subject: 'mathematics',
      topic: { vi: 'Vector & Hình học phẳng', en: 'Vectors & Plane Geometry' },
      grade: ['10'],
      difficulty: 'foundation',
      entryType: 'identity',
      prerequisites: ['midpoint-vector-relation'],
      estimatedMinutes: 7,
      title: {
        vi: 'Quy tắc trọng tâm: gộp tổng ba vector thành một vector duy nhất',
        en: 'Triangle Centroid Center-Reduction Rule'
      },
      summary: {
        vi: 'Biến tổng ba vector rời \\(\\vec{MA}+\\vec{MB}+\\vec{MC}\\) thành đúng \\(3\\vec{MG}\\) để tìm quỹ tích điểm hoặc tính độ dài ngay lập tức.',
        en: 'Collapse the three-term sum \\(\\vec{MA}+\\vec{MB}+\\vec{MC}\\) into the single vector \\(3\\vec{MG}\\) to unlock lengths and geometric loci.'
      },
      formulas: [
        '\\vec{GA}+\\vec{GB}+\\vec{GC}=\\vec{0}',
        '\\vec{MA}+\\vec{MB}+\\vec{MC}=3\\vec{MG}\\quad(\\forall M)'
      ],
      problemSolved: {
        vi: 'Tìm tập hợp điểm \\(M\\) thỏa mãn điều kiện độ dài chứa \\(\\vec{MA}+\\vec{MB}+\\vec{MC}\\), hoặc tính nhanh độ dài/tọa độ tổng ba vector xuất phát từ một điểm bất kỳ.',
        en: 'Find geometric loci involving \\(|\\vec{MA}+\\vec{MB}+\\vec{MC}|\\), or quickly evaluate the sum of vectors from any point \\(M\\) to vertices \\(A,B,C\\).'
      },
      recognitionClues: {
        vi: 'Xuất hiện tổng đúng ba vector cùng hệ số bằng nhau \\(\\vec{MA}+\\vec{MB}+\\vec{MC}\\) (hoặc có hệ số trọng số như \\(k\\vec{MA}+k\\vec{MB}+k\\vec{MC}\\)).',
        en: 'An expression contains the equally weighted sum \\(\\vec{MA}+\\vec{MB}+\\vec{MC}\\) (or \\(c(\\vec{MA}+\\vec{MB}+\\vec{MC})\\)).'
      },
      conditions: {
        vi: 'Đúng với mọi điểm \\(M\\) và mọi bộ ba điểm \\(A,B,C\\) (ngay cả khi \\(A,B,C\\) thẳng hàng, khi đó \\(G\\) là trung bình cộng tọa độ). Chỉ thay được bằng \\(3\\vec{MG}\\) khi hệ số của \\(A, B, C\\) BẰNG NHAU.',
        en: 'Holds for every point \\(M\\) and any vertices \\(A,B,C\\), provided all three weights are equal; unequal weights reduce to a weighted barycenter instead of the geometric centroid \\(G\\).'
      },
      intuition: {
        vi: 'Trọng tâm \\(G\\) cân bằng hoàn toàn lực kéo từ ba đỉnh \\(A,B,C\\), nên mọi sự lệch vị trí từ \\(M\\) tới từng đỉnh cộng lại chỉ còn \\(3\\) lần khoảng lệch tới tâm cân bằng \\(G\\).',
        en: 'Because the centroid \\(G\\) perfectly balances \\(\\vec{GA}+\\vec{GB}+\\vec{GC}=\\vec{0}\\), decomposing each step through \\(G\\) leaves only three copies of \\(\\vec{MG}\\).'
      },
      derivation: {
        vi: '1) Chứng minh \\(\\vec{GA}+\\vec{GB}+\\vec{GC}=\\vec{0}\\): Gọi \\(I\\) là trung điểm \\(BC\\), ta có \\(\\vec{GB}+\\vec{GC}=2\\vec{GI}\\). Theo tính chất trọng tâm \\(AG=2GI\\) ngược hướng nên \\(\\vec{GA}=-2\\vec{GI}\\), suy ra tổng bằng \\(\\vec{0}\\).<br>2) Với \\(M\\) bất kỳ: \\(\\vec{MA}+\\vec{MB}+\\vec{MC}=(\\vec{MG}+\\vec{GA})+(\\vec{MG}+\\vec{GB})+(\\vec{MG}+\\vec{GC})=3\\vec{MG}+\\vec{0}=3\\vec{MG}\\).',
        en: '1) With \\(I\\) midpoint of \\(BC\\), \\(\\vec{GB}+\\vec{GC}=2\\vec{GI}\\). Since \\(\\vec{GA}=-2\\vec{GI}\\), \\(\\vec{GA}+\\vec{GB}+\\vec{GC}=\\vec{0}\\).<br>2) Insert \\(G\\) into each vector: \\(\\sum\\vec{MA}=3\\vec{MG}+(\\vec{GA}+\\vec{GB}+\\vec{GC})=3\\vec{MG}\\).'
      },
      workedExample: {
        problem: {
          vi: 'Cho tam giác \\(ABC\\) với \\(A(1,2), B(4,5), C(7,2)\\). Tìm tập hợp điểm \\(M\\) thỏa mãn \\(|\\vec{MA}+\\vec{MB}+\\vec{MC}|=12\\) và kiểm tra vị trí điểm \\(M_0(4,7)\\).',
          en: 'Given \\(A(1,2), B(4,5), C(7,2)\\), identify the locus of \\(M\\) satisfying \\(|\\vec{MA}+\\vec{MB}+\\vec{MC}|=12\\) and test \\(M_0(4,7)\\).'
        },
        given: {
          vi: 'Trọng tâm \\(G=\\left(\\frac{1+4+7}{3},\\;\\frac{2+5+2}{3}\\right)=(4,3)\\).',
          en: 'Centroid \\(G=\\left(\\frac{1+4+7}{3},\\;\\frac{2+5+2}{3}\\right)=(4,3)\\).'
        },
        solution: {
          vi: 'Thu gọn vế trái: \\(|\\vec{MA}+\\vec{MB}+\\vec{MC}|=|3\\vec{MG}|=3MG\\).<br>Phương trình trở thành \\(3MG=12\\iff MG=4\\).<br>Vậy tập hợp điểm \\(M\\) là đường tròn tâm \\(G(4,3)\\), bán kính \\(R=4\\).<br>Tại \\(M_0(4,7)\\): \\(M_0G=\\sqrt{(4-4)^2+(7-3)^2}=4=R\\), nên \\(M_0\\) nằm đúng trên đường tròn quỹ tích.',
          en: 'Collapse the LHS: \\(|\\vec{MA}+\\vec{MB}+\\vec{MC}|=3MG\\implies 3MG=12\\iff MG=4\\), a circle centered at \\(G(4,3)\\) with radius \\(R=4\\). At \\(M_0(4,7)\\), distance to \\(G\\) is \\(|7-3|=4\\), confirming \\(M_0\\) lies on the locus.'
        },
        verification: {
          vi: 'Tính trực tiếp tại \\(M_0(4,7)\\): \\(\\vec{M_0A}=(-3,-5)\\), \\(\\vec{M_0B}=(0,-2)\\), \\(\\vec{M_0C}=(3,-5)\\). Tổng \\(=(0,-12)\\), có độ dài bằng \\(12\\), hoàn toàn khớp.',
          en: 'Direct sum check at \\(M_0(4,7)\\): \\((-3,-5)+(0,-2)+(3,-5)=(0,-12)\\), whose norm is indeed \\(12\\).'
        }
      },
      whenNotToUse: {
        vi: 'Không thay \\(\\vec{MA}+\\vec{MB}+\\vec{MC}\\) bằng \\(3\\vec{MG}\\) nếu trước các vector có dấu trừ hoặc hệ số khác nhau (ví dụ \\(\\vec{MA}+2\\vec{MB}+\\vec{MC}\\)), cũng không thay \\(MA+MB+MC\\) (tổng độ dài vô hướng) bằng \\(3MG\\).',
        en: 'Never apply \\(3\\vec{MG}\\) when weights differ (e.g., \\(\\vec{MA}+2\\vec{MB}+\\vec{MC}\\)), and NEVER replace scalar distances \\(MA+MB+MC\\) with \\(3MG\\).'
      },
      commonMistakes: {
        vi: 'Quên hệ số \\(3\\) khi lấy độ dài (viết nhầm \\(|\\vec{MA}+\\vec{MB}+\\vec{MC}|=MG\\)), hoặc nhầm tổng vector với tổng độ dài.',
        en: 'Dropping the factor of \\(3\\), or confusing vector sum magnitude \\(|\\vec{MA}+\\vec{MB}+\\vec{MC}|\\) with scalar sum \\(MA+MB+MC\\).'
      },
      practice: [
        {
          id: 'cent-vec-p1',
          kind: 'recognition',
          question: {
            vi: 'Cho tam giác \\(ABC\\) có trọng tâm \\(G\\) và điểm \\(M\\) thỏa mãn \\(|\\vec{MA}+\\vec{MB}+\\vec{MC}|=18\\). Tính độ dài đoạn \\(MG\\).',
            en: 'Triangle \\(ABC\\) has centroid \\(G\\) and point \\(M\\) satisfies \\(|\\vec{MA}+\\vec{MB}+\\vec{MC}|=18\\). Find length \\(MG\\).'
          },
          answer: '6',
          accepted: ['6'],
          hint: {
            vi: 'Thay \\(\\vec{MA}+\\vec{MB}+\\vec{MC}=3\\vec{MG}\\).',
            en: 'Substitute \\(\\vec{MA}+\\vec{MB}+\\vec{MC}=3\\vec{MG}\\).'
          },
          explanation: {
            vi: '\\(3MG=18\\implies MG=6\\).',
            en: '\\(3MG=18\\implies MG=6\\).'
          }
        },
        {
          id: 'cent-vec-p2',
          kind: 'application',
          question: {
            vi: 'Cho \\(A(2,1)\\), \\(B(5,7)\\), \\(C(8,1)\\) và \\(M(1,0)\\). Tính giá trị \\(|\\vec{MA}+\\vec{MB}+\\vec{MC}|\\).',
            en: 'Given \\(A(2,1)\\), \\(B(5,7)\\), \\(C(8,1)\\), and \\(M(1,0)\\). Compute \\(|\\vec{MA}+\\vec{MB}+\\vec{MC}|\\).'
          },
          answer: '15',
          accepted: ['15'],
          hint: {
            vi: 'Tìm tọa độ trọng tâm \\(G\\) của \\(\\triangle ABC\\) trước, rồi tính \\(3|\\vec{MG}|\\).',
            en: 'Find centroid \\(G\\) first, then compute \\(3|\\vec{MG}|\\).'
          },
          explanation: {
            vi: 'Trọng tâm \\(G\\left(\\frac{2+5+8}{3},\\frac{1+7+1}{3}\\right)=(5,3)\\). Suy ra \\(\\vec{MG}=(4,3)\\implies |\\vec{MG}|=5\\), do đó \\(|\\vec{MA}+\\vec{MB}+\\vec{MC}|=3\\cdot 5=15\\).',
            en: 'Centroid \\(G=(5,3)\\), so \\(\\vec{MG}=(4,3)\\) with \\(MG=5\\), hence \\(|3\\vec{MG}|=15\\).'
          }
        }
      ],
      relatedEntryIds: ['midpoint-vector-relation', 'geometric-to-vector-equations', 'leibniz-centroid'],
      relatedSimulationIds: ['vector-lab'],
      sources: [{ type: 'curriculum', label: { vi: 'Toán 10 — Trọng tâm tam giác & tổng vector', en: 'Grade 10 Math — Centroid Vector Identity' } }],
      tree: [{ vi: 'Vector', en: 'Vectors' }, { vi: 'Trọng tâm', en: 'Centroid' }, { vi: 'Quỹ tích', en: 'Locus' }],
      addedOrder: 6,
      usefulScore: 95
    },

    {
      id: 'midpoint-vector-relation',
      slug: 'midpoint-vector-relation',
      subject: 'mathematics',
      topic: { vi: 'Vector & Hình học phẳng', en: 'Vectors & Plane Geometry' },
      grade: ['10'],
      difficulty: 'foundation',
      entryType: 'shortcut',
      prerequisites: ['vector-addition-subtraction'],
      estimatedMinutes: 6,
      title: {
        vi: 'Quy tắc trung điểm & khử bốn đỉnh tứ giác bằng một đoạn nối',
        en: 'Midpoint Vector Relation & Quadrilateral Diagonal Reduction'
      },
      summary: {
        vi: 'Biến tổng \\(\\vec{MA}+\\vec{MB}\\) thành \\(2\\vec{MI}\\) và tổng hai đường chéo tứ giác \\(\\vec{AC}+\\vec{BD}\\) thành hai lần đoạn nối trung điểm hai cạnh đối.',
        en: 'Collapse \\(\\vec{MA}+\\vec{MB}\\) to \\(2\\vec{MI}\\), immediately relating quadrilateral diagonals to the segment joining midpoints of opposite sides.'
      },
      formulas: [
        'I\\text{ là trung điểm }AB\\iff\\vec{IA}+\\vec{IB}=\\vec{0}\\iff\\vec{MA}+\\vec{MB}=2\\vec{MI}\\;(\\forall M)',
        'M,N\\text{ là trung điểm }AB,CD\\implies\\vec{AC}+\\vec{BD}=\\vec{AD}+\\vec{BC}=2\\vec{MN}'
      ],
      problemSolved: {
        vi: 'Tìm tập hợp điểm có tổng khoảng cách vector tới hai điểm cố định, chứng minh hai tứ giác có cùng trung điểm (hình bình hành Varignon), và tính \\(|\\vec{AC}+\\vec{BD}|\\) không cần biết 4 đỉnh.',
        en: 'Solve midpoint locus problems, prove Varignon parallelogram properties, and evaluate \\(\\vec{AC}+\\vec{BD}\\) using only midpoints without locating all four vertices.'
      },
      recognitionClues: {
        vi: 'Đề nhắc đến trung điểm của một hoặc hai đoạn thẳng (đặc biệt trung điểm cặp cạnh đối của tứ giác \\(ABCD\\)) kèm biểu thức \\(\\vec{MA}+\\vec{MB}\\) hoặc \\(\\vec{AC}+\\vec{BD}\\).',
        en: 'Midpoints of segments or opposite quadrilateral sides appear alongside sums such as \\(\\vec{MA}+\\vec{MB}\\) or \\(\\vec{AC}+\\vec{BD}\\).'
      },
      conditions: {
        vi: 'Đúng với mọi tứ giác (lồi, lõm hay tứ giác chéo trong không gian 3D) vì phép cộng vector chỉ phụ thuộc đầu mút, không cần bốn điểm đồng phẳng.',
        en: 'Holds universally even for non-planar skew quadrilaterals in 3D because vector addition depends solely on endpoints.'
      },
      intuition: {
        vi: 'Khi ghép hai hành trình từ hai đầu \\(A,B\\) về trung điểm \\(I\\), hai nửa đối hướng tự triệt tiêu nhau, chỉ còn lại dịch chuyển kép từ \\(M\\) tới \\(I\\).',
        en: 'Opposite half-steps from midpoint \\(I\\) to \\(A\\) and \\(B\\) cancel pairwise, leaving twice the vector to the midpoint.'
      },
      derivation: {
        vi: '1) \\(\\vec{MA}+\\vec{MB}=(\\vec{MI}+\\vec{IA})+(\\vec{MI}+\\vec{IB})=2\\vec{MI}+(\\vec{IA}+\\vec{IB})=2\\vec{MI}\\).<br>2) Với tứ giác \\(ABCD\\), gọi \\(M,N\\) là trung điểm \\(AB,CD\\):<br>\\(\\vec{AC}+\\vec{BD}=(\\vec{AM}+\\vec{MN}+\\vec{NC})+(\\vec{BM}+\\vec{MN}+\\vec{ND})=(\\vec{AM}+\\vec{BM})+2\\vec{MN}+(\\vec{NC}+\\vec{ND})=2\\vec{MN}\\).',
        en: '1) \\(\\vec{MA}+\\vec{MB}=2\\vec{MI}+(\\vec{IA}+\\vec{IB})=2\\vec{MI}\\).<br>2) Decompose \\(\\vec{AC}\\) and \\(\\vec{BD}\\) through \\(M\\) and \\(N\\): \\((\\vec{AM}+\\vec{BM})\\) and \\((\\vec{NC}+\\vec{ND})\\) both vanish, leaving \\(2\\vec{MN}\\).'
      },
      workedExample: {
        problem: {
          vi: 'Cho tứ giác \\(ABCD\\) bất kỳ có \\(M(1,2)\\) và \\(N(5,5)\\) lần lượt là trung điểm của \\(AB\\) và \\(CD\\). Tính \\(|\\vec{AC}+\\vec{BD}|\\) dù không biết tọa độ \\(A,B,C,D\\).',
          en: 'In an arbitrary quadrilateral \\(ABCD\\), midpoints of \\(AB\\) and \\(CD\\) are \\(M(1,2)\\) and \\(N(5,5)\\). Find \\(|\\vec{AC}+\\vec{BD}|\\) without knowing vertices \\(A,B,C,D\\).'
        },
        given: {
          vi: '\\(M(1,2)\\) trung điểm \\(AB\\), \\(N(5,5)\\) trung điểm \\(CD\\).',
          en: 'Midpoints \\(M(1,2)\\) of \\(AB\\) and \\(N(5,5)\\) of \\(CD\\).'
        },
        solution: {
          vi: 'Ta có \\(\\vec{MN}=(5-1,\\;5-2)=(4,3)\\), suy ra \\(MN=\\sqrt{4^2+3^2}=5\\).<br>Theo bổ đề trung điểm tứ giác: \\(\\vec{AC}+\\vec{BD}=2\\vec{MN}\\).<br>Do đó \\(|\\vec{AC}+\\vec{BD}|=2MN=10\\).',
          en: '\\(\\vec{MN}=(4,3)\\) gives \\(MN=5\\). By the quadrilateral midpoint lemma, \\(\\vec{AC}+\\vec{BD}=2\\vec{MN}\\), so \\(|\\vec{AC}+\\vec{BD}|=10\\).'
        },
        verification: {
          vi: 'Thử nghiệm một tứ giác bất kỳ thỏa giả thiết: \\(A(0,2),B(2,2)\\) (trung điểm \\(M(1,2)\\)) và \\(C(3,5),D(7,5)\\) (trung điểm \\(N(5,5)\\)). Khi đó \\(\\vec{AC}=(3,3)\\), \\(\\vec{BD}=(5,3)\\), tổng \\(=(8,6)\\) có độ dài \\(\\sqrt{64+36}=10\\).',
          en: 'Test with sample vertices \\(A(0,2),B(2,2),C(3,5),D(7,5)\\): \\(\\vec{AC}=(3,3)\\), \\(\\vec{BD}=(5,3)\\), sum \\(=(8,6)\\) with length \\(10\\).'
        }
      },
      whenNotToUse: {
        vi: 'Cẩn thận thứ tự đỉnh trong tứ giác \\(ABCD\\): trung điểm của cặp cạnh đối \\(AB,CD\\) cho \\(\\vec{AC}+\\vec{BD}\\), KHÔNG phải \\(\\vec{AC}-\\vec{BD}\\) (đảo thành \\(\\vec{AC}+\\vec{DB}\\) mới nối cạnh còn lại).',
        en: 'Watch endpoint ordering carefully: midpoints of \\(AB\\) and \\(CD\\) pair \\(\\vec{AC}+\\vec{BD}\\) (tails on \\(AB\\), tips on \\(CD\\)), not \\(\\vec{AC}+\\vec{DB}\\).'
      },
      commonMistakes: {
        vi: 'Viết nhầm chiều \\(\\vec{MA}-\\vec{MB}=2\\vec{MI}\\) (sai! \\(\\vec{MA}-\\vec{MB}=\\vec{BA}\\)), hoặc quên nhân \\(2\\) trước \\(\\vec{MN}\\).',
        en: 'Writing \\(\\vec{MA}-\\vec{MB}=2\\vec{MI}\\) (false: \\(\\vec{MA}-\\vec{MB}=\\vec{BA}\\)) or omitting the factor of \\(2\\).'
      },
      practice: [
        {
          id: 'mid-vec-p1',
          kind: 'recognition',
          question: {
            vi: 'Gọi \\(I\\) là trung điểm đoạn thẳng \\(AB\\). Điểm \\(M\\) thỏa mãn \\(|\\vec{MA}+\\vec{MB}|=14\\). Tính độ dài \\(MI\\).',
            en: 'Let \\(I\\) be the midpoint of \\(AB\\). If \\(|\\vec{MA}+\\vec{MB}|=14\\), find length \\(MI\\).'
          },
          answer: '7',
          accepted: ['7'],
          hint: {
            vi: 'Sử dụng \\(\\vec{MA}+\\vec{MB}=2\\vec{MI}\\).',
            en: 'Apply \\(\\vec{MA}+\\vec{MB}=2\\vec{MI}\\).'
          },
          explanation: {
            vi: '\\(2MI=14\\implies MI=7\\).',
            en: '\\(2MI=14\\implies MI=7\\).'
          }
        },
        {
          id: 'mid-vec-p2',
          kind: 'application',
          question: {
            vi: 'Tứ giác \\(ABCD\\) có \\(E, F\\) lần lượt là trung điểm \\(AB\\) và \\(CD\\). Biết \\(\\vec{AC}=(6,-2)\\) và \\(\\vec{BD}=(2,8)\\). Tính độ dài đoạn \\(EF\\).',
            en: 'In quadrilateral \\(ABCD\\), \\(E\\) and \\(F\\) are midpoints of \\(AB\\) and \\(CD\\). Given \\(\\vec{AC}=(6,-2)\\) and \\(\\vec{BD}=(2,8)\\), find length \\(EF\\).'
          },
          answer: '5',
          accepted: ['5'],
          hint: {
            vi: 'Tính \\(\\vec{EF}=\\frac{1}{2}(\\vec{AC}+\\vec{BD})\\), sau đó lấy độ dài.',
            en: 'Compute \\(\\vec{EF}=\\frac{1}{2}(\\vec{AC}+\\vec{BD})\\) and take its magnitude.'
          },
          explanation: {
            vi: '\\(\\vec{EF}=\\frac{1}{2}((6,-2)+(2,8))=\\frac{1}{2}(8,6)=(4,3)\\implies EF=\\sqrt{4^2+3^2}=5\\).',
            en: '\\(\\vec{EF}=\\frac{1}{2}(8,6)=(4,3)\\), so \\(EF=5\\).'
          }
        }
      ],
      relatedEntryIds: ['centroid-vector-sum', 'geom-midpoint-midline'],
      relatedSimulationIds: ['vector-lab'],
      sources: [{ type: 'curriculum', label: { vi: 'Toán 10 — Tính chất trung điểm bằng vector', en: 'Grade 10 Math — Midpoint Vector Identity' } }],
      tree: [{ vi: 'Vector', en: 'Vectors' }, { vi: 'Trung điểm', en: 'Midpoint' }, { vi: 'Tứ giác', en: 'Quadrilateral' }],
      addedOrder: 7,
      usefulScore: 93
    },

    {
      id: 'collinear-sum-one',
      slug: 'collinear-sum-one',
      subject: 'mathematics',
      topic: { vi: 'Vector & Hình học phẳng', en: 'Vectors & Plane Geometry' },
      grade: ['10', '11'],
      difficulty: 'intermediate',
      entryType: 'recognition-pattern',
      prerequisites: ['vector-decomposition-basis'],
      estimatedMinutes: 8,
      title: {
        vi: 'Dấu hiệu thẳng hàng tổng hệ số bằng 1 (tổ hợp afin)',
        en: 'Unit-Sum Affine Criterion for Three Collinear Points'
      },
      summary: {
        vi: 'Với một gốc \\(O\\) ngoài đường thẳng \\(AB\\), ba điểm \\(A,B,M\\) thẳng hàng khi và chỉ khi tổng hai hệ số trong \\(\\vec{OM}=\\alpha\\vec{OA}+\\beta\\vec{OB}\\) đúng bằng \\(1\\).',
        en: 'From any reference point \\(O\\notin AB\\), point \\(M\\) lies on line \\(AB\\) if and only if \\(\\vec{OM}=\\alpha\\vec{OA}+\\beta\\vec{OB}\\) satisfies \\(\\alpha+\\beta=1\\).'
      },
      formulas: [
        '\\vec{OM}=\\alpha\\vec{OA}+\\beta\\vec{OB}\\;(O\\notin AB)\\implies\\bigl(M\\in AB\\iff \\alpha+\\beta=1\\bigr)',
        '\\text{Trên đoạn thẳng }AB:\\quad \\alpha\\ge 0,\\;\\beta\\ge 0,\\;\\alpha+\\beta=1'
      ],
      problemSolved: {
        vi: 'Chứng minh ba điểm thẳng hàng hoặc tìm tham số chia cạnh để đường thẳng đi qua điểm cố định (như trọng tâm, tâm đường tròn) mà không cần lập hệ phương trình cồng kềnh.',
        en: 'Prove three points collinear or find a ratio parameter forcing a line through a fixed point (like a centroid) cleanly in two lines.'
      },
      recognitionClues: {
        vi: 'Có ba điểm \\(M,N,P\\) nằm trên các tia/cạnh phát xuất từ một đỉnh chung (hoặc biểu diễn được qua \\(\\vec{OA},\\vec{OB}\\)) và đề hỏi điều kiện thẳng hàng.',
        en: 'Points lie on rays/lines from a common vertex \\(O\\) and you need a parameter value making three points collinear.'
      },
      conditions: {
        vi: 'BẮT BUỘC điểm gốc \\(O\\) không thẳng hàng với \\(A,B\\) (tức \\(\\vec{OA},\\vec{OB}\\) không cùng phương). Nếu chọn \\(O\\) nằm sẵn trên \\(AB\\), mọi điểm \\(M\\in AB\\) có tổng hệ số tùy ý và dấu hiệu \\(\\alpha+\\beta=1\\) không còn đặc trưng.',
        en: 'Requires \\(O\\notin AB\\) so \\(\\vec{OA},\\vec{OB}\\) are linearly independent. Furthermore, if \\(\\alpha\\) or \\(\\beta\\) is negative, \\(M\\) lies on the extension of line \\(AB\\) outside segment \\(AB\\).'
      },
      intuition: {
        vi: 'Một phép lấy trung bình có trọng số luôn rơi đúng lên đường thẳng nối hai mốc. \\(\\alpha+\\beta=1\\) biến \\(\\vec{OM}-\\vec{OA}\\) thành bội đúng của \\(\\vec{AB}\\).',
        en: 'A weighted average whose weights add to \\(1\\) never leaves the line joining the two anchors, because removing \\(\\vec{OA}\\) turns the expression into \\(\\beta(\\vec{OB}-\\vec{OA})\\).'
      },
      derivation: {
        vi: 'Ta có: \\(\\alpha+\\beta=1\\iff\\alpha=1-\\beta\\iff \\vec{OM}=(1-\\beta)\\vec{OA}+\\beta\\vec{OB}\\iff \\vec{OM}-\\vec{OA}=\\beta(\\vec{OB}-\\vec{OA})\\iff \\vec{AM}=\\beta\\vec{AB}\\iff A,B,M\\) thẳng hàng.<br>Chiều đảo đúng vì \\(\\vec{OA},\\vec{OB}\\) không cùng phương nên biểu diễn qua cơ sở là duy nhất.',
        en: '\\(\\alpha=1-\\beta\\iff\\vec{OM}-\\vec{OA}=\\beta(\\vec{OB}-\\vec{OA})\\iff\\vec{AM}=\\beta\\vec{AB}\\), which defines line \\(AB\\). Uniqueness holds because \\(O\\notin AB\\).'
      },
      workedExample: {
        problem: {
          vi: 'Cho tam giác \\(ABC\\) có trọng tâm \\(G\\). Trên cạnh \\(BA\\) lấy \\(M\\) sao cho \\(BM=\\frac{2}{3}BA\\), trên cạnh \\(BC\\) lấy \\(N\\) sao cho \\(BN=k\\cdot BC\\) (\\(k>0\\)). Tìm \\(k\\) để \\(M, G, N\\) thẳng hàng.',
          en: 'In \\(\\triangle ABC\\) with centroid \\(G\\), \\(M\\) on \\(BA\\) satisfies \\(BM=\\frac{2}{3}BA\\) and \\(N\\) on \\(BC\\) satisfies \\(BN=k\\cdot BC\\). Find \\(k\\) so \\(M,G,N\\) are collinear.'
        },
        given: {
          vi: '\\(\\vec{BM}=\\frac{2}{3}\\vec{BA}\\implies\\vec{BA}=\\frac{3}{2}\\vec{BM}\\), \\(\\vec{BN}=k\\vec{BC}\\implies\\vec{BC}=\\frac{1}{k}\\vec{BN}\\), \\(\\vec{BG}=\\frac{1}{3}(\\vec{BA}+\\vec{BC})\\).',
          en: '\\(\\vec{BA}=\\frac{3}{2}\\vec{BM}\\), \\(\\vec{BC}=\\frac{1}{k}\\vec{BN}\\), and \\(\\vec{BG}=\\frac{1}{3}(\\vec{BA}+\\vec{BC})\\).'
        },
        solution: {
          vi: 'Chọn gốc \\(B\\) (với \\(B\\notin MN\\) vì \\(M,N\\) thuộc hai cạnh khác nhau \\(BA,BC\\) và \\(k>0\\)):<br>\\(\\vec{BG}=\\frac{1}{3}\\left(\\frac{3}{2}\\vec{BM}+\\frac{1}{k}\\vec{BN}\\right)=\\frac{1}{2}\\vec{BM}+\\frac{1}{3k}\\vec{BN}\\).<br>Để \\(M, G, N\\) thẳng hàng thì tổng hai hệ số bằng \\(1\\):<br>\\(\\frac{1}{2}+\\frac{1}{3k}=1\\iff \\frac{1}{3k}=\\frac{1}{2}\\iff k=\\frac{2}{3}\\).',
          en: 'Using origin \\(B\\) (note \\(B\\notin MN\\)): \\(\\vec{BG}=\\frac{1}{2}\\vec{BM}+\\frac{1}{3k}\\vec{BN}\\). Collinearity of \\(M,G,N\\) holds iff \\(\\frac{1}{2}+\\frac{1}{3k}=1\\iff k=\\frac{2}{3}\\).'
        },
        verification: {
          vi: 'Khi \\(k=2/3\\): \\(\\vec{BG}=\\frac{1}{2}\\vec{BM}+\\frac{1}{2}\\vec{BN}\\), tức \\(G\\) là trung điểm \\(MN\\), hiển nhiên \\(M,G,N\\) thẳng hàng. Kiểm tọa độ \\(B(0,0), A(3,0), C(0,3)\\): \\(G(1,1), M(2,0), N(0,2)\\implies\\) thẳng hàng trên \\(x+y=2\\).',
          en: 'When \\(k=2/3\\), \\(\\vec{BG}=\\frac{1}{2}(\\vec{BM}+\\vec{BN})\\), so \\(G\\) is the midpoint of \\(MN\\), trivially collinear!'
        }
      },
      whenNotToUse: {
        vi: 'Tuyệt đối không dùng nếu điểm gốc \\(O\\) cùng nằm trên đường thẳng đang xét (lúc đó \\(\\vec{OA}\\) và \\(\\vec{OB}\\) cùng phương nên hệ số không duy nhất).',
        en: 'Do not apply when reference origin \\(O\\) lies on line \\(AB\\), because \\(\\vec{OA},\\vec{OB}\\) are collinear and coefficients cease to be unique.'
      },
      commonMistakes: {
        vi: 'Thay nhầm tỉ số xuôi ngược (quên nghịch đảo \\(\\frac{1}{k}\\) khi thế \\(\\vec{BC}\\) theo \\(\\vec{BN}\\)), hoặc gộp nhầm hệ số chưa cùng một gốc.',
        en: 'Forgetting to invert the scale factor when rewriting \\(\\vec{BC}=\\frac{1}{k}\\vec{BN}\\), or mixing different reference points.'
      },
      practice: [
        {
          id: 'col-one-p1',
          kind: 'recognition',
          question: {
            vi: 'Cho tam giác \\(OAB\\) và điểm \\(C\\) thỏa \\(\\vec{OC}=\\frac{2}{5}\\vec{OA}+m\\vec{OB}\\). Tìm \\(m\\) để ba điểm \\(A,B,C\\) thẳng hàng.',
            en: 'In \\(\\triangle OAB\\), \\(\\vec{OC}=\\frac{2}{5}\\vec{OA}+m\\vec{OB}\\). Find \\(m\\) so \\(A,B,C\\) are collinear.'
          },
          answer: '3/5',
          accepted: ['3/5', '0.6', '0,6'],
          hint: {
            vi: 'Đặt tổng hai hệ số bằng \\(1\\).',
            en: 'Set the sum of coefficients equal to \\(1\\).'
          },
          explanation: {
            vi: 'Do \\(O\\notin AB\\), \\(A,B,C\\) thẳng hàng \\(\\iff \\frac{2}{5}+m=1\\iff m=\\frac{3}{5}=0.6\\).',
            en: 'Since \\(O\\notin AB\\), collinearity holds iff \\(\\frac{2}{5}+m=1\\iff m=\\frac{3}{5}=0.6\\).'
          }
        },
        {
          id: 'col-one-p2',
          kind: 'application',
          question: {
            vi: 'Cho tam giác \\(ABC\\), lấy \\(I\\) thỏa \\(\\vec{AI}=\\frac{2}{3}\\vec{AB}\\) và \\(J\\) trên tia \\(AC\\) kéo dài sao cho \\(\\vec{AJ}=\\frac{3}{2}\\vec{AC}\\). Đường thẳng \\(IJ\\) cắt cạnh \\(BC\\) tại \\(E\\) với \\(\\vec{BE}=x\\vec{BC}\\). Tìm \\(x\\).',
            en: 'In \\(\\triangle ABC\\), \\(\\vec{AI}=\\frac{2}{3}\\vec{AB}\\) and \\(\\vec{AJ}=\\frac{3}{2}\\vec{AC}\\). Line \\(IJ\\) meets side \\(BC\\) at \\(E\\) with \\(\\vec{BE}=x\\vec{BC}\\). Find \\(x\\).'
          },
          answer: '3/5',
          accepted: ['3/5', '0.6', '0,6'],
          hint: {
            vi: 'Viết \\(\\vec{AE}=(1-x)\\vec{AB}+x\\vec{AC}\\), thay \\(\\vec{AB}=\\frac{3}{2}\\vec{AI}\\), \\(\\vec{AC}=\\frac{2}{3}\\vec{AJ}\\) rồi cho tổng hệ số bằng \\(1\\).',
            en: 'Express \\(\\vec{AE}=(1-x)\\vec{AB}+x\\vec{AC}\\) in terms of \\(\\vec{AI}\\) and \\(\\vec{AJ}\\), then set the sum of coefficients to \\(1\\).'
          },
          explanation: {
            vi: '\\(\\vec{AE}=(1-x)\\frac{3}{2}\\vec{AI}+x\\cdot\\frac{2}{3}\\vec{AJ}\\). Vì \\(I,E,J\\) thẳng hàng và \\(A\\notin IJ\\): \\(\\frac{3}{2}(1-x)+\\frac{2}{3}x=1\\iff \\frac{3}{2}-\\frac{5}{6}x=1\\iff \\frac{5}{6}x=\\frac{1}{2}\\iff x=\\frac{3}{5}=0.6\\).',
            en: '\\(\\vec{AE}=\\frac{3}{2}(1-x)\\vec{AI}+\\frac{2}{3}x\\vec{AJ}\\). Setting coefficients sum to \\(1\\): \\(\\frac{3}{2}-\\frac{5}{6}x=1\\implies x=\\frac{3}{5}=0.6\\).'
          }
        }
      ],
      relatedEntryIds: ['vector-decomposition-basis', 'parallel-proportional-components'],
      relatedSimulationIds: ['vector-lab'],
      sources: [{ type: 'curriculum', label: { vi: 'Toán 10 — Điều kiện ba điểm thẳng hàng nâng cao', en: 'Grade 10 Math — Collinearity via Unit Coefficient Sum' } }],
      tree: [{ vi: 'Vector', en: 'Vectors' }, { vi: 'Thẳng hàng', en: 'Collinearity' }, { vi: 'Tổng hệ số = 1', en: 'Unit Sum' }],
      addedOrder: 8,
      usefulScore: 97
    },

    {
      id: 'parallel-proportional-components',
      slug: 'parallel-proportional-components',
      subject: 'mathematics',
      topic: { vi: 'Vector & Tọa độ', en: 'Vectors & Coordinates' },
      grade: ['10'],
      difficulty: 'foundation',
      entryType: 'shortcut',
      prerequisites: ['collinear-sum-one'],
      estimatedMinutes: 6,
      title: {
        vi: 'Kiểm tra cùng phương bằng tích chéo \\(x_1y_2-x_2y_1=0\\) (an toàn chia 0)',
        en: 'Collinearity & Parallelism via Zero Cross-Determinant'
      },
      summary: {
        vi: 'Thay phép chia tỉ số \\(x_1/x_2=y_1/y_2\\) (dễ chia cho 0 khi thành phần bằng 0) bằng đẳng thức nhân chéo \\(x_1y_2-x_2y_1=0\\) đúng trong mọi trường hợp.',
        en: 'Replace fragile fraction ratios \\(x_1/x_2=y_1/y_2\\) with the zero-safe cross-determinant \\(x_1y_2-x_2y_1=0\\).'
      },
      formulas: [
        '\\vec{u}=(x_1,y_1),\\;\\vec{v}=(x_2,y_2)\\text{ cùng phương}\\iff x_1y_2-x_2y_1=0',
        '\\text{Cùng hướng nếu }\\vec{u}=k\\vec{v}\\;(k>0),\\quad\\text{ngược hướng nếu }k<0'
      ],
      problemSolved: {
        vi: 'Tìm tham số \\(m\\) để ba điểm thẳng hàng hoặc hai đường thẳng song song, đồng thời phân biệt chính xác cùng hướng hay ngược hướng.',
        en: 'Solve for parameters making three points collinear or two lines parallel, and distinguish same vs opposite direction.'
      },
      recognitionClues: {
        vi: 'Cho tọa độ hai vector hoặc ba điểm \\(A,B,C\\) chứa tham số \\(m\\) (có thể có tọa độ bằng \\(0\\)) hỏi tính song song, thẳng hàng, cùng/ngược hướng.',
        en: 'Two coordinate vectors or three points \\(A,B,C\\) with parameter \\(m\\) asking for parallelism, collinearity, or orientation.'
      },
      conditions: {
        vi: 'Tích chéo \\(x_1y_2-x_2y_1=0\\) chỉ đúng trong không gian 2D (tọa độ có 2 thành phần); đồng thời lưu ý nó nghiệm đúng cả khi một trong hai vector là \\(\\vec{0}\\) (khi cần loại trừ điểm trùng nhau phải kiểm tra thêm \\(\\vec{u},\\vec{v}\\ne\\vec{0}\\)).',
        en: 'The 2x2 determinant test applies strictly to 2D vectors (in 3D you must test \\(\\vec{u}\\times\\vec{v}=\\vec{0}\\) via all three minors). Also check both vectors are nonzero if testing geometric parallelism of segments.'
      },
      intuition: {
        vi: '\\(|x_1y_2-x_2y_1|\\) chính là diện tích hình bình hành dựng trên \\(\\vec{u}\\) và \\(\\vec{v}\\). Hai mũi tên song song thì hình bình hành bị ép bẹp xuống diện tích bằng \\(0\\).',
        en: '\\(|x_1y_2-x_2y_1|\\) equals the area of the parallelogram spanned by \\(\\vec{u},\\vec{v}\\); parallel vectors flatten that area to zero.'
      },
      derivation: {
        vi: '1) Nếu \\(\\vec{u}=k\\vec{v}\\) thì \\((x_1,y_1)=(kx_2,ky_2)\\implies x_1y_2-x_2y_1=kx_2y_2-x_2(ky_2)=0\\).<br>2) Đảo lại: nếu \\(x_1y_2=x_2y_1\\) và \\(\\vec{v}\\ne\\vec{0}\\) (giả sử \\(x_2\\ne 0\\)), đặt \\(k=\\frac{x_1}{x_2}\\) suy ra \\(y_1=\\frac{x_1y_2}{x_2}=ky_2\\implies \\vec{u}=k\\vec{v}\\).',
        en: 'If \\(\\vec{u}=k\\vec{v}\\), clearly \\(x_1y_2-x_2y_1=0\\). Conversely, if \\(x_1y_2=x_2y_1\\) with say \\(x_2\\ne 0\\), setting \\(k=x_1/x_2\\) forces \\(y_1=ky_2\\), so \\(\\vec{u}=k\\vec{v}\\).'
      },
      workedExample: {
        problem: {
          vi: 'Cho \\(A(1,2)\\), \\(B(4,6)\\), \\(C(7,m)\\). Tìm \\(m\\) để \\(A,B,C\\) thẳng hàng và xác định với giá trị \\(m\\) đó thì \\(\\vec{AB}\\) và \\(\\vec{AC}\\) cùng hướng hay ngược hướng.',
          en: 'Given \\(A(1,2)\\), \\(B(4,6)\\), and \\(C(7,m)\\). Find \\(m\\) so \\(A,B,C\\) are collinear, and state whether \\(\\vec{AB}\\) and \\(\\vec{AC}\\) have the same or opposite direction.'
        },
        given: {
          vi: '\\(\\vec{AB}=(4-1,\\;6-2)=(3,4)\\), \\(\\vec{AC}=(7-1,\\;m-2)=(6,m-2)\\).',
          en: '\\(\\vec{AB}=(3,4)\\), \\(\\vec{AC}=(6,m-2)\\).'
        },
        solution: {
          vi: 'Ba điểm thẳng hàng \\(\\iff \\vec{AB},\\vec{AC}\\) cùng phương \\(\\iff 3(m-2)-4\\cdot 6=0\\iff 3m-6=24\\iff m=10\\).<br>Khi \\(m=10\\), \\(\\vec{AC}=(6,8)=2(3,4)=2\\vec{AB}\\). Vì \\(k=2>0\\) nên \\(\\vec{AB}\\) và \\(\\vec{AC}\\) cùng hướng.',
          en: 'Collinearity holds iff \\(3(m-2)-4\\cdot 6=0\\iff 3m=30\\iff m=10\\). For \\(m=10\\), \\(\\vec{AC}=(6,8)=2\\vec{AB}\\) with \\(k=2>0\\), so they share the same direction.'
        },
        verification: {
          vi: 'Phương trình đường \\(AB\\): qua \\((1,2)\\) với hệ số góc \\(\\frac{6-2}{4-1}=\\frac{4}{3}\\), tại \\(x=7\\) cho \\(y=2+\\frac{4}{3}(7-1)=2+8=10\\), trùng khớp.',
          en: 'Line check: slope \\((6-2)/(4-1)=4/3\\); at \\(x=7\\), \\(y=2+\\frac{4}{3}(6)=10\\), exact match.'
        }
      },
      whenNotToUse: {
        vi: 'Không thay trực tiếp bằng tỉ số \\(\\frac{x_1}{x_2}=\\frac{y_1}{y_2}\\) khi chưa chắc \\(x_2,y_2\\ne 0\\), và không dùng công thức 2 thành phần cho vector trong không gian 3D.',
        en: 'Never use fraction ratio \\(x_1/x_2=y_1/y_2\\) without checking denominators are nonzero, and do not drop the third minor when working in 3D space.'
      },
      commonMistakes: {
        vi: 'Viết nhầm thành \\(x_1y_2+x_2y_1=0\\), chia nhầm cho \\(0\\) làm sót nghiệm \\(m\\), hoặc bỏ quên việc thử lại trường hợp điểm trùng nhau.',
        en: 'Replacing minus with plus, dividing by a zero component and losing solutions, or forgetting to test whether \\(x_1y_2-x_2y_1=0\\) was triggered by a zero vector.'
      },
      practice: [
        {
          id: 'par-p1',
          kind: 'recognition',
          question: {
            vi: 'Tìm \\(m\\) để \\(\\vec{u}=(2,-5)\\) và \\(\\vec{v}=(m,15)\\) cùng phương.',
            en: 'Find \\(m\\) so that \\(\\vec{u}=(2,-5)\\) and \\(\\vec{v}=(m,15)\\) are collinear.'
          },
          answer: '-6',
          accepted: ['-6'],
          hint: {
            vi: 'Giải \\(x_1y_2-x_2y_1=0\\).',
            en: 'Solve \\(2\\cdot 15 - m(-5) = 0\\).'
          },
          explanation: {
            vi: '\\(2\\cdot 15 - m(-5)=0\\iff 30+5m=0\\iff m=-6\\) (khi đó \\(\\vec{v}=-3\\vec{u}\\), ngược hướng).',
            en: '\\(30+5m=0\\implies m=-6\\), giving \\(\\vec{v}=-3\\vec{u}\\).'
          }
        },
        {
          id: 'par-p2',
          kind: 'application',
          question: {
            vi: 'Cho \\(A(2,1)\\), \\(B(5,m)\\), \\(C(8,9)\\). Tìm \\(m\\) để ba điểm \\(A,B,C\\) thẳng hàng.',
            en: 'Find \\(m\\) so that \\(A(2,1)\\), \\(B(5,m)\\), and \\(C(8,9)\\) are collinear.'
          },
          answer: '5',
          accepted: ['5'],
          hint: {
            vi: 'Lập \\(\\vec{AB}=(3,m-1)\\) và \\(\\vec{AC}=(6,8)\\), rồi đặt tích chéo bằng \\(0\\).',
            en: 'Form \\(\\vec{AB}=(3,m-1)\\) and \\(\\vec{AC}=(6,8)\\), then set the cross-determinant to \\(0\\).'
          },
          explanation: {
            vi: '\\(3\\cdot 8 - 6(m-1)=0\\iff 24=6(m-1)\\iff m-1=4\\iff m=5\\) (lúc này \\(B(5,5)\\) là trung điểm \\(AC\\)).',
            en: '\\(24-6(m-1)=0\\implies m=5\\) (making \\(B\\) the midpoint of \\(AC\\)).'
          }
        }
      ],
      relatedEntryIds: ['collinear-sum-one', 'coord-parallel-diff'],
      relatedSimulationIds: ['vector-lab'],
      sources: [{ type: 'curriculum', label: { vi: 'Toán 10 — Tọa độ của vector & điều kiện cùng phương', en: 'Grade 10 Math — Vector Coordinates & Parallelism' } }],
      tree: [{ vi: 'Vector tọa độ', en: 'Coord Vectors' }, { vi: 'Cùng phương', en: 'Parallelism' }, { vi: 'Tích chéo = 0', en: 'Cross Det = 0' }],
      addedOrder: 9,
      usefulScore: 92
    },

    {
      id: 'geometric-to-vector-equations',
      slug: 'geometric-to-vector-equations',
      subject: 'mathematics',
      topic: { vi: 'Vector & Tích vô hướng', en: 'Vectors & Dot Product' },
      grade: ['10'],
      difficulty: 'intermediate',
      entryType: 'problem-solving-technique',
      prerequisites: ['centroid-vector-sum', 'midpoint-vector-relation'],
      estimatedMinutes: 9,
      title: {
        vi: 'Quy tâm trọng số để xử lý quỹ tích \\(|\\sum k_i\\vec{MA_i}|\\)',
        en: 'Weighted Barycenter Reduction for Vector Locus Equations'
      },
      summary: {
        vi: 'Phân biệt ngay hai chế độ của tổng \\(\\sum k_i\\vec{MA_i}\\): nếu \\(\\sum k_i\\ne 0\\) thì gộp về \\((\\sum k_i)\\vec{MI}\\); nếu \\(\\sum k_i=0\\) thì triệt tiêu hoàn toàn điểm \\(M\\) thành vector hằng!',
        en: 'Classify any linear sum \\(\\sum k_i\\vec{MA_i}\\) instantly: when \\(\\sum k_i\\ne 0\\), it reduces to \\((\\sum k_i)\\vec{MI}\\); when \\(\\sum k_i=0\\), point \\(M\\) vanishes into a constant vector!'
      },
      formulas: [
        '\\sum k_i\\ne 0:\\;\\exists!\\,I:\\sum k_i\\vec{IA_i}=\\vec{0}\\implies \\sum k_i\\vec{MA_i}=\\left(\\sum k_i\\right)\\vec{MI}',
        '\\sum k_i=0:\\;\\sum k_i\\vec{MA_i}=\\vec{v}_{\\text{cố định}}\\quad(\\text{không phụ thuộc }M!)'
      ],
      problemSolved: {
        vi: 'Giải mọi bài toán quỹ tích hoặc cực trị có dạng \\(|a\\vec{MA}+b\\vec{MB}+c\\vec{MC}| = |d\\vec{MA}+e\\vec{MB}+f\\vec{MC}|\\) chỉ bằng hai phép nhận dạng tổng hệ số.',
        en: 'Solve vector locus and optimization problems of the form \\(|\\sum a_i\\vec{MA_i}|=|\\sum b_i\\vec{MA_i}|\\) systematically by checking coefficient sums.'
      },
      recognitionClues: {
        vi: 'Biểu thức chứa nhiều vector cùng gốc \\(M\\) gắn với các điểm cố định \\(A,B,C\\) kèm các hệ số số học (có cả dấu cộng và dấu trừ).',
        en: 'Expression sums weighted vectors anchored at a moving point \\(M\\) toward fixed vertices \\(A,B,C\\) with mixed positive/negative signs.'
      },
      conditions: {
        vi: 'Hệ số \\(k_i\\) phải là hằng số không phụ thuộc vào \\(M\\). Trước khi kết luận quỹ tích, kiểm tra kỹ tổng hệ số bằng 0 (ra hằng số/đường trung trực/đường tròn) hay khác 0 (tạo tâm \\(I\\) mới).',
        en: 'Weights \\(k_i\\) must be constants independent of \\(M\\). A zero-sum term yields a constant magnitude (turning the locus into a circle), whereas two distinct non-zero sums with equal magnitude factor yield a perpendicular bisector.'
      },
      intuition: {
        vi: 'Chuyển hết vector về một gốc cố định \\(O\\): \\(\\vec{MA_i}=\\vec{OA_i}-\\vec{OM}\\). Khi đó hệ số gắn với \\(\\vec{OM}\\) là \\(-\\sum k_i\\). Nếu \\(\\sum k_i=0\\) thì \\(\\vec{OM}\\) biến mất sạch, chứng tỏ tổng không đổi khi \\(M\\) chạy khắp mặt phẳng!',
        en: 'Rewriting \\(\\vec{MA_i}=\\vec{OA_i}-\\vec{OM}\\) puts coefficient \\(-\\sum k_i\\) on \\(\\vec{OM}\\): zero sum erases \\(M\\) completely, while nonzero sum pins down a unique weighted center \\(I\\).'
      },
      derivation: {
        vi: '1) Trường hợp \\(S=\\sum k_i\\ne 0\\): Chọn điểm \\(I\\) sao cho \\(\\vec{OI}=\\frac{\\sum k_i\\vec{OA_i}}{S}\\implies \\sum k_i\\vec{IA_i}=\\vec{0}\\). Khi đó chèn \\(I\\) vào mỗi \\(\\vec{MA_i}=\\vec{MI}+\\vec{IA_i}\\) cho \\(\\sum k_i\\vec{MA_i}=S\\vec{MI}\\).<br>2) Trường hợp \\(S=0\\): Chèn gốc \\(O\\) cho \\(\\sum k_i(\\vec{OA_i}-\\vec{OM})=\\sum k_i\\vec{OA_i}-\\left(\\sum k_i\\right)\\vec{OM}=\\sum k_i\\vec{OA_i}\\), hoàn toàn độc lập với \\(M\\).',
        en: '1) When \\(S=\\sum k_i\\ne 0\\), point \\(I\\) defined by \\(\\sum k_i\\vec{IA_i}=\\vec{0}\\) gives \\(\\sum k_i\\vec{MA_i}=S\\vec{MI}\\).<br>2) When \\(S=0\\), expanding around fixed \\(O\\) yields \\(\\sum k_i\\vec{OA_i}-0\\cdot\\vec{OM}\\), strictly constant.'
      },
      workedExample: {
        problem: {
          vi: 'Cho tam giác \\(ABC\\) có trung tuyến \\(AD=8\\) (\\(D\\) là trung điểm \\(BC\\)). Tìm tập hợp điểm \\(M\\) thỏa mãn \\(|2\\vec{MA}+\\vec{MB}+\\vec{MC}|=|2\\vec{MA}-\\vec{MB}-\\vec{MC}|\\).',
          en: 'Triangle \\(ABC\\) has median \\(AD=8\\) (\\(D\\) midpoint of \\(BC\\)). Find the locus of \\(M\\) such that \\(|2\\vec{MA}+\\vec{MB}+\\vec{MC}|=|2\\vec{MA}-\\vec{MB}-\\vec{MC}|\\).'
        },
        given: {
          vi: 'Vế trái có tổng hệ số \\(2+1+1=4\\ne 0\\); vế phải có tổng hệ số \\(2-1-1=0\\).',
          en: 'LHS weights sum to \\(2+1+1=4\\ne 0\\); RHS weights sum to \\(2-1-1=0\\).'
        },
        solution: {
          vi: '1) Xác định tâm phụ \\(I\\) cho vế trái: \\(2\\vec{IA}+\\vec{IB}+\\vec{IC}=\\vec{0}\\iff 2\\vec{IA}+2\\vec{ID}=\\vec{0}\\implies I\\) là trung điểm \\(AD\\). Vậy vế trái bằng \\(|4\\vec{MI}|=4MI\\).<br>2) Thu gọn vế phải: \\(2\\vec{MA}-\\vec{MB}-\\vec{MC}=(\\vec{MA}-\\vec{MB})+(\\vec{MA}-\\vec{MC})=\\vec{BA}+\\vec{CA}=2\\vec{DA}\\), có độ dài hằng số \\(2AD=16\\).<br>3) Suy ra \\(4MI=16\\iff MI=4\\). Quỹ tích của \\(M\\) là đường tròn tâm \\(I\\) (trung điểm \\(AD\\)), bán kính \\(R=4\\).',
          en: '1) Left barycenter \\(I\\) satisfies \\(2\\vec{IA}+(\\vec{IB}+\\vec{IC})=2\\vec{IA}+2\\vec{ID}=\\vec{0}\\), so \\(I\\) is the midpoint of \\(AD\\) and LHS \\(=4MI\\).<br>2) RHS sums to \\(0\\): \\(\\vec{BA}+\\vec{CA}=2\\vec{DA}\\), constant length \\(2AD=16\\).<br>3) \\(4MI=16\\iff MI=4\\), a circle of radius \\(4\\) centered at the midpoint of \\(AD\\).'
        },
        verification: {
          vi: 'Thử với \\(A(0,8), B(-3,0), C(3,0)\\) (\\(D(0,0)\\), \\(AD=8\\), \\(I(0,4)\\)). Tại \\(M(0,0)\\) (cách \\(I\\) bằng \\(4\\)): vế trái \\(|2(0,8)+(-3,0)+(3,0)|=16\\), vế phải \\(|2(0,8)-(-3,0)-(3,0)|=16\\). Khớp!',
          en: 'Coordinate test with \\(A(0,8),B(-3,0),C(3,0)\\) gives \\(D(0,0), I(0,4)\\). At \\(M(0,0)\\) (where \\(MI=4\\)), LHS \\(=16\\) and RHS \\(=16\\). Verified!'
        }
      },
      whenNotToUse: {
        vi: 'Không đặt tên điểm \\(I\\) cố định cho biểu thức có tổng hệ số bằng \\(0\\) (phương trình \\(\\sum k_i\\vec{IA_i}=\\vec{0}\\) vô nghiệm khi biểu thức khác \\(\\vec{0}\\)), và nhớ phân biệt kết quả đường tròn (khi một vế là hằng số) với đường trung trực (khi hai vế bằng nhau ở dạng \\(MI=MJ\\)).',
        en: 'Do not try to solve \\(\\sum k_i\\vec{IA_i}=\\vec{0}\\) when \\(\\sum k_i=0\\)—no fixed barycenter exists because the vector itself is already constant!'
      },
      commonMistakes: {
        vi: 'Cộng nhầm dấu các hệ số tạo tâm phụ (ví dụ viết \\(\\vec{IA}-\\vec{IB}\\) với \\(I\\) sai vị trí), hoặc tính sai độ dài vector hằng khi ghép \\((\\vec{MA}-\\vec{MB})+(\\vec{MA}-\\vec{MC})\\).',
        en: 'Miscomputing the fixed constant vector \\(2\\vec{DA}\\) sign or magnitude, or forgetting that \\(\\sum k_i=0\\) eliminates \\(M\\).'
      },
      practice: [
        {
          id: 'gvec-p1',
          kind: 'recognition',
          question: {
            vi: 'Điểm \\(M\\) nằm trên đoạn \\(AB\\) thỏa mãn \\(2\\vec{MA}+3\\vec{MB}=\\vec{0}\\). Tính tỉ số \\(\\frac{AM}{AB}\\) (số thập phân hoặc phân số).',
            en: 'Point \\(M\\) satisfies \\(2\\vec{MA}+3\\vec{MB}=\\vec{0}\\). Find the ratio \\(\\frac{AM}{AB}\\).'
          },
          answer: '3/5',
          accepted: ['3/5', '0.6', '0,6'],
          hint: {
            vi: 'Chèn điểm \\(A\\) vào \\(\\vec{MB}=\\vec{AB}-\\vec{AM}\\) rồi rút \\(\\vec{AM}\\).',
            en: 'Substitute \\(\\vec{MB}=\\vec{AB}-\\vec{AM}\\) and solve for \\(\\vec{AM}\\).'
          },
          explanation: {
            vi: '\\(2\\vec{MA}+3(\\vec{AB}-\\vec{AM})=\\vec{0}\\iff 5\\vec{AM}=3\\vec{AB}\\implies \\frac{AM}{AB}=\\frac{3}{5}=0.6\\).',
            en: '\\(-2\\vec{AM}+3\\vec{AB}-3\\vec{AM}=\\vec{0}\\implies \\vec{AM}=\\frac{3}{5}\\vec{AB}\\), so \\(\\frac{AM}{AB}=0.6\\).'
          }
        },
        {
          id: 'gvec-p2',
          kind: 'application',
          question: {
            vi: 'Cho tam giác \\(ABC\\) có trung tuyến \\(AD=12\\) (\\(D\\) trung điểm \\(BC\\)) và trọng tâm \\(G\\). Tập hợp điểm \\(M\\) thỏa \\(|\\vec{MA}+\\vec{MB}+\\vec{MC}|=|2\\vec{MA}-\\vec{MB}-\\vec{MC}|\\) là một đường tròn bán kính \\(R\\) bằng bao nhiêu?',
            en: 'Triangle \\(ABC\\) has median \\(AD=12\\). The locus of \\(M\\) satisfying \\(|\\vec{MA}+\\vec{MB}+\\vec{MC}|=|2\\vec{MA}-\\vec{MB}-\\vec{MC}|\\) is a circle. Find its radius \\(R\\).'
          },
          answer: '8',
          accepted: ['8'],
          hint: {
            vi: 'Thu gọn vế trái thành \\(3MG\\) và vế phải thành \\(2AD\\).',
            en: 'Reduce LHS to \\(3MG\\) and RHS to \\(2AD\\).'
          },
          explanation: {
            vi: '\\(|3\\vec{MG}|=|2\\vec{DA}|\\iff 3MG=2\\cdot 12=24\\iff MG=8\\). Quỹ tích là đường tròn tâm \\(G\\), bán kính \\(R=8\\).',
            en: '\\(3MG=2AD=24\\implies MG=8\\), a circle centered at \\(G\\) with radius \\(8\\).'
          }
        }
      ],
      relatedEntryIds: ['centroid-vector-sum', 'midpoint-vector-relation', 'leibniz-centroid'],
      relatedSimulationIds: ['vector-lab'],
      sources: [{ type: 'curriculum', label: { vi: 'Toán 10 — Tập hợp điểm thỏa đẳng thức vector', en: 'Grade 10 Math — Vector Equation Loci' } }],
      tree: [{ vi: 'Vector', en: 'Vectors' }, { vi: 'Tâm tỉ cự', en: 'Barycenter' }, { vi: 'Quỹ tích', en: 'Locus' }],
      addedOrder: 10,
      usefulScore: 93
    },

    {
      id: 'median-product',
      slug: 'median-product',
      subject: 'mathematics',
      topic: { vi: 'Vector & Hệ thức lượng', en: 'Vectors & Triangle Geometry' },
      grade: ['10'],
      difficulty: 'intermediate',
      entryType: 'formula',
      prerequisites: ['midpoint-vector-relation', 'dot-from-sides'],
      estimatedMinutes: 8,
      title: {
        vi: 'Công thức đường trung tuyến & tính tích vô hướng từ trung tuyến',
        en: 'Median Length Theorem & Median-Side Dot Product Formula'
      },
      summary: {
        vi: 'Không cần biết độ dài từng cạnh \\(AB,AC\\), chỉ cần độ dài trung tuyến \\(AM\\) và cạnh đáy \\(BC\\) là tính được ngay tích vô hướng \\(\\vec{AB}\\cdot\\vec{AC}\\).',
        en: 'Compute \\(\\vec{AB}\\cdot\\vec{AC}\\) instantly using only median \\(AM\\) and opposite side \\(BC\\), even when individual sides \\(AB\\) and \\(AC\\) are unknown.'
      },
      formulas: [
        '\\vec{AB}\\cdot\\vec{AC}=AM^2-\\frac{BC^2}{4}',
        'm_a^2=AM^2=\\frac{b^2+c^2}{2}-\\frac{a^2}{4},\\qquad m_a^2+m_b^2+m_c^2=\\frac{3}{4}(a^2+b^2+c^2)'
      ],
      problemSolved: {
        vi: 'Tính \\(\\vec{AB}\\cdot\\vec{AC}\\) khi thiếu dữ kiện từng cạnh bên nhưng biết trung tuyến \\(AM\\), tính độ dài đường trung tuyến từ ba cạnh, hoặc chứng minh điều kiện tam giác vuông tại \\(A\\) (\\(AM=BC/2\\)).',
        en: 'Evaluate \\(\\vec{AB}\\cdot\\vec{AC}\\) when individual sides \\(AB,AC\\) are missing, compute median lengths from sides, or link perpendicular edges to \\(m_a=a/2\\).'
      },
      recognitionClues: {
        vi: 'Đề bài chỉ cho độ dài một đường trung tuyến \\(AM\\) và cạnh tương ứng \\(BC\\) (ẩn hai cạnh \\(AB, AC\\)) nhưng lại hỏi \\(\\vec{AB}\\cdot\\vec{AC}\\) hoặc tích vô hướng tương đương.',
        en: 'Only median length \\(AM\\) and opposite side \\(BC\\) are provided (sides \\(AB,AC\\) individually unknown), yet \\(\\vec{AB}\\cdot\\vec{AC}\\) is asked.'
      },
      conditions: {
        vi: '\\(M\\) phải là ĐÚNG trung điểm của cạnh \\(BC\\). Nếu \\(M\\) chia \\(BC\\) theo tỉ số khác \\(1:1\\) thì không dùng được hiệu hai bình phương \\(AM^2-MB^2\\).',
        en: '\\(M\\) MUST be the exact midpoint of \\(BC\\); any off-center cevian breaks the difference-of-squares cancellation.'
      },
      intuition: {
        vi: 'Bung \\(\\vec{AB}\\) và \\(\\vec{AC}\\) qua trung điểm \\(M\\) tạo ra bộ đôi đối xứng hoàn hảo \\((\\vec{AM}+\\vec{MB})\\cdot(\\vec{AM}-\\vec{MB})\\), đúng dạng hằng đẳng thức \\(x^2-y^2\\)!',
        en: 'Splitting \\(\\vec{AB}=\\vec{AM}+\\vec{MB}\\) and \\(\\vec{AC}=\\vec{AM}-\\vec{MB}\\) turns the dot product into a clean difference of squares \\(AM^2-MB^2\\).'
      },
      derivation: {
        vi: '1) Vì \\(M\\) là trung điểm \\(BC\\) nên \\(\\vec{MC}=-\\vec{MB}\\) và \\(MB=\\frac{BC}{2}\\).<br>2) \\(\\vec{AB}\\cdot\\vec{AC}=(\\vec{AM}+\\vec{MB})\\cdot(\\vec{AM}-\\vec{MB})=|\\vec{AM}|^2-|\\vec{MB}|^2=AM^2-\\frac{BC^2}{4}\\).<br>3) Từ \\(2\\vec{AM}=\\vec{AB}+\\vec{AC}\\), bình phương cho \\(4m_a^2=b^2+c^2+2\\vec{AB}\\cdot\\vec{AC}=2(b^2+c^2)-a^2\\implies m_a^2=\\frac{b^2+c^2}{2}-\\frac{a^2}{4}\\).',
        en: '1) Since \\(M\\) is the midpoint of \\(BC\\), \\(\\vec{MC}=-\\vec{MB}\\) and \\(MB=BC/2\\).<br>2) Expanding gives \\((\\vec{AM}+\\vec{MB})\\cdot(\\vec{AM}-\\vec{MB})=AM^2-MB^2=AM^2-\\frac{BC^2}{4}\\).<br>3) Substituting \\(\\vec{AB}\\cdot\\vec{AC}=\\frac{b^2+c^2-a^2}{2}\\) yields \\(m_a^2=\\frac{b^2+c^2}{2}-\\frac{a^2}{4}\\).'
      },
      workedExample: {
        problem: {
          vi: 'Cho tam giác \\(ABC\\) có \\(BC=10\\) và đường trung tuyến \\(AM=7\\) (không cho độ dài \\(AB, AC\\)). Tính tích vô hướng \\(\\vec{AB}\\cdot\\vec{AC}\\).',
          en: 'In \\(\\triangle ABC\\), side \\(BC=10\\) and median \\(AM=7\\) (sides \\(AB,AC\\) unknown). Calculate \\(\\vec{AB}\\cdot\\vec{AC}\\).'
        },
        given: {
          vi: '\\(BC=10\\), \\(AM=7\\), \\(M\\) là trung điểm \\(BC\\).',
          en: '\\(BC=10\\), \\(AM=7\\), midpoint \\(M\\) of \\(BC\\).'
        },
        solution: {
          vi: 'Áp dụng trực tiếp hằng đẳng thức trung tuyến:<br>\\(\\vec{AB}\\cdot\\vec{AC}=AM^2-\\frac{BC^2}{4}=7^2-\\frac{10^2}{4}=49-25=24\\).',
          en: 'Apply the median dot-product identity:<br>\\(\\vec{AB}\\cdot\\vec{AC}=7^2-\\frac{10^2}{4}=49-25=24\\).'
        },
        verification: {
          vi: 'Kiểm chứng trên một tam giác cụ thể có \\(BC=10, AM=7\\): lấy \\(M(0,0), B(-5,0), C(5,0), A(0,7)\\) (tam giác cân tại \\(A\\)). Khi đó \\(\\vec{AB}=(-5,-7)\\), \\(\\vec{AC}=(5,-7)\\), suy ra \\(\\vec{AB}\\cdot\\vec{AC}=-25+49=24\\). Kết quả không đổi dù \\(A\\) xoay trên đường tròn tâm \\(M\\) bán kính \\(7\\)!',
          en: 'Verify with an explicit instance \\(M(0,0), B(-5,0), C(5,0), A(0,7)\\): \\(\\vec{AB}=(-5,-7),\\;\\vec{AC}=(5,-7)\\implies \\vec{AB}\\cdot\\vec{AC}=-25+49=24\\).'
        }
      },
      whenNotToUse: {
        vi: 'Không áp dụng công thức khi \\(AM\\) là đường cao hay đường phân giác (không phải trung tuyến), trừ khi tam giác cân tại \\(A\\) nơi các đường này trùng nhau.',
        en: 'Do not substitute altitude or angle bisector lengths into the median identity unless the triangle is isosceles at \\(A\\).'
      },
      commonMistakes: {
        vi: 'Chia cho \\(2\\) thay vì \\(4\\) ở số hạng \\(\\frac{BC^2}{4}\\) (vì quên bình phương \\((BC/2)^2=BC^2/4\\)), hoặc đảo nhầm \\(a^2\\) với \\(b^2,c^2\\) trong công thức độ dài trung tuyến.',
        en: 'Writing \\(BC^2/2\\) instead of \\((BC/2)^2=BC^2/4\\), or swapping which side is halved in \\(m_a^2\\).'
      },
      practice: [
        {
          id: 'med-p1',
          kind: 'recognition',
          question: {
            vi: 'Cho tam giác \\(ABC\\) có \\(AB=5\\), \\(AC=7\\), \\(BC=6\\). Tính bình phương đường trung tuyến \\(AM^2\\) ứng với cạnh \\(BC\\).',
            en: 'Triangle \\(ABC\\) has \\(AB=5\\), \\(AC=7\\), and \\(BC=6\\). Find the squared median \\(AM^2\\) to side \\(BC\\).'
          },
          answer: '28',
          accepted: ['28'],
          hint: {
            vi: 'Dùng \\(m_a^2=\\frac{b^2+c^2}{2}-\\frac{a^2}{4}\\).',
            en: 'Apply \\(m_a^2=\\frac{b^2+c^2}{2}-\\frac{a^2}{4}\\).'
          },
          explanation: {
            vi: '\\(AM^2=\\frac{5^2+7^2}{2}-\\frac{6^2}{4}=\\frac{74}{2}-9=37-9=28\\).',
            en: '\\(AM^2=\\frac{25+49}{2}-\\frac{36}{4}=37-9=28\\).'
          }
        },
        {
          id: 'med-p2',
          kind: 'application',
          question: {
            vi: 'Tam giác \\(ABC\\) có đáy \\(BC=12\\) và đường trung tuyến \\(AM=8\\). Tính tích vô hướng \\(\\vec{AB}\\cdot\\vec{AC}\\).',
            en: 'Triangle \\(ABC\\) has \\(BC=12\\) and median \\(AM=8\\). Compute \\(\\vec{AB}\\cdot\\vec{AC}\\).'
          },
          answer: '28',
          accepted: ['28'],
          hint: {
            vi: 'Dù không biết \\(AB,AC\\), hãy dùng \\(\\vec{AB}\\cdot\\vec{AC}=AM^2-\\frac{BC^2}{4}\\).',
            en: 'Use \\(\\vec{AB}\\cdot\\vec{AC}=AM^2-\\frac{BC^2}{4}\\).'
          },
          explanation: {
            vi: '\\(\\vec{AB}\\cdot\\vec{AC}=8^2-\\frac{12^2}{4}=64-36=28\\).',
            en: '\\(\\vec{AB}\\cdot\\vec{AC}=64-36=28\\).'
          }
        }
      ],
      relatedEntryIds: ['dot-from-sides', 'dot-from-sum-diff', 'leibniz-centroid'],
      relatedSimulationIds: ['vector-lab', 'triangle'],
      sources: [{ type: 'curriculum', label: { vi: 'Toán 10 — Công thức trung tuyến & tích vô hướng', en: 'Grade 10 Math — Median Theorem' } }],
      tree: [{ vi: 'Trung tuyến', en: 'Median' }, { vi: 'Hiệu bình phương', en: 'Diff of Squares' }],
      addedOrder: 11,
      usefulScore: 95
    },

    {
      id: 'leibniz-centroid',
      slug: 'leibniz-centroid',
      subject: 'mathematics',
      topic: { vi: 'Vector & Cực trị hình học', en: 'Vectors & Geometric Optimization' },
      grade: ['10', '11'],
      difficulty: 'advanced',
      entryType: 'identity',
      prerequisites: ['centroid-vector-sum', 'median-product'],
      estimatedMinutes: 10,
      title: {
        vi: 'Hệ thức Leibniz thu gọn tổng bình phương \\(MA^2+MB^2+MC^2\\)',
        en: 'Leibniz Identity for Minimizing Sums of Squared Distances'
      },
      summary: {
        vi: 'Biến bài toán cực trị nhiều biến \\(\\min(MA^2+MB^2+MC^2)\\) trên đường thẳng hay đường tròn thành chỉ tìm điểm gần trọng tâm \\(G\\) nhất!',
        en: 'Turn multi-term distance optimization \\(\\min(MA^2+MB^2+MC^2)\\) into minimizing the single distance \\(MG\\) to the centroid!'
      },
      formulas: [
        'MA^2+MB^2+MC^2=3MG^2+GA^2+GB^2+GC^2=3MG^2+\\frac{a^2+b^2+c^2}{3}'
      ],
      problemSolved: {
        vi: 'Tìm điểm \\(M\\) thuộc đường thẳng \\(d\\) hoặc đường tròn \\((C)\\) sao cho \\(MA^2+MB^2+MC^2\\) đạt giá trị nhỏ nhất (hoặc lớn nhất), hoặc tính thẳng tổng bình phương khoảng cách tới ba đỉnh từ trọng tâm.',
        en: 'Minimize (or maximize) \\(MA^2+MB^2+MC^2\\) as \\(M\\) moves on a line, circle, or whole plane by reducing all terms to \\(MG^2\\) plus a triangle constant.'
      },
      recognitionClues: {
        vi: 'Đề yêu cầu tìm cực trị của tổng bình phương khoảng cách \\(MA^2+MB^2+MC^2\\) (hoặc trường hợp 2 điểm \\(MA^2+MB^2=2MI^2+\\frac{AB^2}{2}\\)) khi \\(M\\) di động trên hình cho trước.',
        en: 'Prompt asks to extremize \\(MA^2+MB^2+MC^2\\) over a line, circle, or unconstrained plane.'
      },
      conditions: {
        vi: 'CHỈ dùng công thức trên khi các bình phương có hệ số bằng \\(+1\\). Nếu biểu thức có trọng số khác nhau \\(k_1MA^2+k_2MB^2+k_3MC^2\\) (với \\(\\sum k_i\\ne 0\\)), tâm cực tiểu dời sang điểm tâm tỉ cự \\(I\\) tương ứng; còn nếu tính tổng khoảng cách bậc 1 (\\(MA+MB+MC\\), điểm Fermat–Torricelli) thì công thức này HOÀN TOÀN SAI.',
        en: 'Applies strictly to sums of SQUARED distances with equal weights. If weights differ, replace \\(G\\) with weighted center \\(I\\); NEVER apply to linear sums \\(MA+MB+MC\\) (the Fermat–Torricelli problem).'
      },
      intuition: {
        vi: 'Cũng như momen quán tính trong cơ học, tổng bình phương khoảng cách tới một đám điểm luôn phân tách sạch thành phần "quán tính quay quanh khối tâm" (hằng số) cộng phần "tịnh tiến tới khối tâm" (\\(3MG^2\\)).',
        en: 'Just like the parallel-axis theorem for moment of inertia, variance around \\(M\\) splits cleanly into internal spread around centroid \\(G\\) plus \\(3MG^2\\).'
      },
      derivation: {
        vi: '1) \\(MA^2+MB^2+MC^2=\\sum (\\vec{MG}+\\vec{GA})^2=3MG^2+2\\vec{MG}\\cdot(\\vec{GA}+\\vec{GB}+\\vec{GC})+(GA^2+GB^2+GC^2)\\).<br>2) Do \\(\\vec{GA}+\\vec{GB}+\\vec{GC}=\\vec{0}\\) nên số hạng chéo triệt tiêu.<br>3) Mặt khác \\(GA=\\frac{2}{3}m_a\\implies GA^2+GB^2+GC^2=\\frac{4}{9}(m_a^2+m_b^2+m_c^2)=\\frac{4}{9}\\cdot\\frac{3}{4}(a^2+b^2+c^2)=\\frac{a^2+b^2+c^2}{3}\\).',
        en: '1) Expand \\(\\sum(\\vec{MG}+\\vec{GA})^2=3MG^2+2\\vec{MG}\\cdot\\sum\\vec{GA}+\\sum GA^2\\).<br>2) The cross term vanishes because \\(\\sum\\vec{GA}=\\vec{0}\\).<br>3) Using \\(GA=\\frac{2}{3}m_a\\) and \\(\\sum m_a^2=\\frac{3}{4}(a^2+b^2+c^2)\\) yields \\(\\sum GA^2=\\frac{a^2+b^2+c^2}{3}\\).'
      },
      workedExample: {
        problem: {
          vi: 'Cho tam giác đều \\(ABC\\) cạnh \\(6\\). Biết đường thẳng \\(d\\) cách trọng tâm \\(G\\) một khoảng bằng \\(4\\). Tìm giá trị nhỏ nhất của \\(T=MA^2+MB^2+MC^2\\) khi \\(M\\in d\\).',
          en: 'Equilateral triangle \\(ABC\\) has side \\(6\\), and line \\(d\\) is at distance \\(4\\) from centroid \\(G\\). Minimize \\(T=MA^2+MB^2+MC^2\\) over \\(M\\in d\\).'
        },
        given: {
          vi: '\\(a=b=c=6\\), \\(d(G,d)=4\\).',
          en: '\\(a=b=c=6\\), \\(d(G,d)=4\\).'
        },
        solution: {
          vi: 'Theo hệ thức Leibniz:<br>\\(T=3MG^2+\\frac{6^2+6^2+6^2}{3}=3MG^2+36\\).<br>Khi \\(M\\) chạy trên \\(d\\), \\(MG\\) nhỏ nhất bằng khoảng cách từ \\(G\\) tới \\(d\\) (khi \\(M\\) là hình chiếu vuông góc của \\(G\\) lên \\(d\\)), tức \\(\\min MG=4\\).<br>Vậy \\(\\min T=3\\cdot 4^2+36=48+36=84\\).',
          en: 'By Leibniz: \\(T=3MG^2+\\frac{3\\cdot 36}{3}=3MG^2+36\\). Along line \\(d\\), \\(MG\\) is minimized at the foot of the perpendicular from \\(G\\), giving \\(MG_{\\min}=4\\), so \\(T_{\\min}=3(16)+36=84\\).'
        },
        verification: {
          vi: 'Kiểm tọa độ với \\(G(0,0)\\), \\(d: y=4\\), \\(A(0,2\\sqrt{3}), B(-3,-\\sqrt{3}), C(3,-\\sqrt{3})\\). Tại \\(M(0,4)\\): \\(MA^2=(4-2\\sqrt{3})^2=28-16\\sqrt{3}\\), \\(MB^2=MC^2=9+(4+\\sqrt{3})^2=28+8\\sqrt{3}\\). Cộng lại: \\((28-16\\sqrt{3})+2(28+8\\sqrt{3})=84\\). Đúng tuyệt đối.',
          en: 'Coordinate check with \\(G(0,0), M(0,4)\\): \\(MA^2=28-16\\sqrt{3}\\), \\(MB^2=MC^2=28+8\\sqrt{3}\\), summing cleanly to \\(84\\).'
        }
      },
      whenNotToUse: {
        vi: 'Không áp dụng cho tổng không bình phương \\(MA+MB+MC\\) hoặc tổng bình phương có hệ số tổng bằng 0 (khi tổng hệ số bằng 0 như \\(MA^2-MB^2\\), quỹ tích là đường thẳng chứ không còn dạng cực trị bình phương khoảng cách tới một tâm).',
        en: 'Never apply to linear distances \\(MA+MB+MC\\), or when weights sum to zero (which reduces to a linear dot product rather than a centered quadratic).'
      },
      commonMistakes: {
        vi: 'Quên hằng số \\(\\frac{a^2+b^2+c^2}{3}\\) nên tưởng giá trị nhỏ nhất bằng \\(0\\) tại \\(M\\equiv G\\), hoặc nhầm mẫu số hằng số thành \\(4\\) thay vì \\(3\\).',
        en: 'Claiming minimum is \\(0\\) at \\(M=G\\) (forgetting \\(\\frac{a^2+b^2+c^2}{3}\\)), or writing \\(4\\) instead of \\(3\\) in the constant denominator.'
      },
      practice: [
        {
          id: 'leib-p1',
          kind: 'recognition',
          question: {
            vi: 'Cho tam giác đều \\(ABC\\) cạnh \\(3\\), điểm \\(M\\) chạy tự do trong mặt phẳng. Tìm giá trị nhỏ nhất của \\(MA^2+MB^2+MC^2\\).',
            en: 'Equilateral triangle \\(ABC\\) has side \\(3\\), and \\(M\\) ranges over the whole plane. Find the minimum value of \\(MA^2+MB^2+MC^2\\).'
          },
          answer: '9',
          accepted: ['9'],
          hint: {
            vi: 'Đạt cực tiểu khi \\(M\\equiv G\\) (\\(MG=0\\)), còn lại hằng số \\(\\frac{a^2+b^2+c^2}{3}\\).',
            en: 'Minimum occurs at \\(M=G\\), leaving \\(\\frac{a^2+b^2+c^2}{3}\\).'
          },
          explanation: {
            vi: '\\(\\min(MA^2+MB^2+MC^2)=0+\\frac{3^2+3^2+3^2}{3}=9\\).',
            en: '\\(\\min=0+\\frac{9+9+9}{3}=9\\).'
          }
        },
        {
          id: 'leib-p2',
          kind: 'application',
          question: {
            vi: 'Cho tam giác \\(ABC\\) có \\(AB=5, BC=7, CA=8\\) và trọng tâm \\(G\\). Biết điểm \\(M\\) cách \\(G\\) đúng bằng \\(3\\). Tính giá trị \\(MA^2+MB^2+MC^2\\).',
            en: 'Triangle \\(ABC\\) has sides \\(AB=5, BC=7, CA=8\\) and centroid \\(G\\). If \\(MG=3\\), compute \\(MA^2+MB^2+MC^2\\).'
          },
          answer: '73',
          accepted: ['73'],
          hint: {
            vi: 'Tính \\(3MG^2 + \\frac{5^2+7^2+8^2}{3}\\).',
            en: 'Evaluate \\(3MG^2+\\frac{5^2+7^2+8^2}{3}\\).'
          },
          explanation: {
            vi: '\\(MA^2+MB^2+MC^2=3\\cdot 3^2+\\frac{25+49+64}{3}=27+\\frac{138}{3}=27+46=73\\).',
            en: '\\(MA^2+MB^2+MC^2=3(9)+\\frac{138}{3}=27+46=73\\).'
          }
        }
      ],
      relatedEntryIds: ['centroid-vector-sum', 'median-product', 'geometric-to-vector-equations'],
      relatedSimulationIds: ['vector-lab'],
      sources: [{ type: 'curriculum', label: { vi: 'Toán 10 nâng cao — Hệ thức Leibniz & cực trị hình học', en: 'Advanced Grade 10 Math — Leibniz Optimization' } }],
      tree: [{ vi: 'Vector', en: 'Vectors' }, { vi: 'Bình phương độ dài', en: 'Squared Distances' }, { vi: 'Cực trị', en: 'Optimization' }],
      addedOrder: 12,
      usefulScore: 96
    }
  ];

  if (typeof window !== 'undefined') {
    window.VaultModules = window.VaultModules || {};
    window.VaultModules.mathVectors = list;
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = list;
})();
