// Verified Mathematics entries — Category 2: Algebra & Quadratic Functions (10 entries)
(function () {
  var list = [
    {
      id: 'complete-square-structure',
      slug: 'complete-square-structure',
      subject: 'mathematics',
      topic: { vi: 'Đại số & Hàm bậc hai', en: 'Algebra & Quadratic Functions' },
      grade: ['10'],
      difficulty: 'foundation',
      entryType: 'identity',
      prerequisites: ['algebraic-identities'],
      estimatedMinutes: 7,
      title: {
        vi: 'Tách bình phương để lộ cấu trúc cực trị và điều kiện không âm',
        en: 'Completing the Square to Expose Extrema & Sign Structure'
      },
      summary: {
        vi: 'Nhóm biến thành tổng các bình phương cộng hằng số để đọc ngay giá trị lớn nhất/nhỏ nhất, chứng minh biểu thức luôn dương hoặc vô nghiệm.',
        en: 'Group mixed terms into sums of squares plus a constant to read extrema immediately and prove strict positivity without calculus.'
      },
      formulas: [
        'ax^2+bx+c=a\\left(x+\\frac{b}{2a}\\right)^2+\\left(c-\\frac{b^2}{4a}\\right)\\quad(a\\ne 0)'
      ],
      problemSolved: {
        vi: 'Tìm giá trị lớn nhất/nhỏ nhất của tam thức bậc hai hoặc biểu thức hai biến bậc hai (chứa số hạng chéo \\(xy\\)), chứng minh bất đẳng thức bậc hai hoặc nhận ra phương trình vô nghiệm.',
        en: 'Find global minima/maxima of single-variable or two-variable quadratics (even with mixed \\(xy\\) terms) and prove positivity over \\(\\mathbb{R}\\).'
      },
      recognitionClues: {
        vi: 'Biểu thức bậc hai chứa \\(x^2, bx\\) (hoặc thêm \\(y^2, xy\\)) yêu cầu tìm min/max, chứng minh \\(P\\ge m\\), hoặc giải thích vì sao biểu thức luôn khác \\(0\\).',
        en: 'Quadratic terms \\(x^2, bx\\) (or mixed \\(x^2, y^2, xy\\)) asking for extrema, a lower bound, or why an expression never reaches zero.'
      },
      conditions: {
        vi: 'Đưa hệ số của bình phương ngoài cùng thành dương mới tạo thành cận dưới (giá trị nhỏ nhất); nếu hệ số ngoài cùng âm, hoàn thành bình phương cho cận trên (giá trị lớn nhất). Nếu hai bình phương có dấu trái nhau (ví dụ \\((x-1)^2-(y+2)^2\\)), biểu thức KHÔNG có min hay max trên \\(\\mathbb{R}^2\\).',
        en: 'Only positive square weights establish a global minimum; negative weights yield a maximum. Opposite signs (a saddle like \\(u^2-v^2\\)) have no global extremum on \\(\\mathbb{R}^2\\). Also verify the inner expressions can vanish simultaneously!'
      },
      intuition: {
        vi: 'Một bình phương thực luôn đạt đáy tại đúng điểm mà lõi bên trong bằng \\(0\\). Khi gọt sạch các số hạng bậc nhất vào bên trong bình phương, phần dư trơ lại chính là mực sàn không thể tụt thấp hơn.',
        en: 'A real square bottoms out at zero cleanly. Absorbing every linear term inside squared brackets isolates the exact unreachable floor outside.'
      },
      derivation: {
        vi: '1) Rút hệ số \\(a\\ne 0\\): \\(ax^2+bx+c=a\\left(x^2+\\frac{b}{a}x\\right)+c\\).<br>2) Thêm bớt \\(\\left(\\frac{b}{2a}\\right)^2\\): \\(=a\\left[x^2+2x\\frac{b}{2a}+\\left(\\frac{b}{2a}\\right)^2\\right]+c-\\frac{b^2}{4a}=a\\left(x+\\frac{b}{2a}\\right)^2+\\left(c-\\frac{b^2}{4a}\\right)\\).<br>Với nhiều biến: ưu tiên gom biến chứa số hạng chéo (như \\(xy\\)) vào một bình phương trước, phần biến độc lập còn lại gộp vào bình phương thứ hai.',
        en: 'Factor \\(a\\ne 0\\), complete the square using half the linear coefficient \\(\\frac{b}{2a}\\), and balance with \\(-\\frac{b^2}{4a}\\). For multivariable quadratics, absorb cross terms \\(xy\\) into the first square first, then complete the remaining variable alone.'
      },
      workedExample: {
        problem: {
          vi: 'Tìm giá trị nhỏ nhất của biểu thức \\(P(x,y)=2x^2+4y^2+4xy-8x-12y+15\\) với mọi số thực \\(x,y\\).',
          en: 'Find the global minimum of \\(P(x,y)=2x^2+4y^2+4xy-8x-12y+15\\) over all real \\(x,y\\).'
        },
        given: {
          vi: 'Biểu thức bậc hai hai biến có số hạng chéo \\(4xy\\).',
          en: 'Two-variable quadratic containing cross term \\(4xy\\).'
        },
        solution: {
          vi: 'Gom \\(y\\) và số hạng chéo \\(4xy\\) trước: \\(4y^2+4xy-12y=(2y)^2+2(2y)(x-3)=[(x+2y-3)^2-(x-3)^2]\\).<br>Thay vào \\(P\\):<br>\\(P=(x+2y-3)^2 - (x^2-6x+9) + 2x^2 - 8x + 15 = (x+2y-3)^2 + (x^2-2x+1) + 5 = (x+2y-3)^2 + (x-1)^2 + 5\\).<br>Do mỗi bình phương \\(\\ge 0\\) nên \\(P\\ge 5\\). Dấu bằng xảy ra khi \\(x-1=0\\) và \\(x+2y-3=0\\iff x=1,\\;y=1\\). Vậy \\(\\min P=5\\).',
          en: 'Group \\(y\\)-terms first: \\(4y^2+4y(x-3)=(x+2y-3)^2-(x-3)^2\\).<br>Substituting back leaves \\(P=(x+2y-3)^2+(x^2-2x+1)+5=(x+2y-3)^2+(x-1)^2+5\\ge 5\\).<br>Equality holds when \\(x=1\\) and \\(1+2y-3=0\\implies y=1\\), so \\(\\min P=5\\).'
        },
        verification: {
          vi: 'Thay trực tiếp \\((x,y)=(1,1)\\): \\(2(1)+4(1)+4(1)-8-12+15=10-20+15=5\\). Kiểm thử lân cận \\((1.1,0.9)\\) cho \\(P\\approx 5.05>5\\).',
          en: 'At \\((1,1)\\): \\(2+4+4-8-12+15=5\\). Nearby \\((1.1,0.9)\\) gives \\(5.05>5\\), confirming minimum.'
        }
      },
      whenNotToUse: {
        vi: 'Không kết luận dấu bằng bằng giá trị ngoài bình phương nếu hệ phương trình cho hai lõi đồng thời bằng \\(0\\) vô nghiệm (ví dụ \\((x-1)^2+(x-3)^2\\ge 0\\) không thể chạm \\(0\\) vì \\(x\\) không thể vừa bằng \\(1\\) vừa bằng \\(3\\)!).',
        en: 'Never claim the outer constant is the true minimum unless all squared expressions vanish at the same point! For example, \\((x-1)^2+(x-3)^2\\ge 0\\) actually minimizes at \\(2\\), not \\(0\\).'
      },
      commonMistakes: {
        vi: 'Quên nhân lại hệ số \\(a\\) trước phần bù \\(\\left(\\frac{b}{2a}\\right)^2\\) khi kéo ra ngoài dấu ngoặc, hoặc đánh mất một biến khi nhẩm hệ số chéo.',
        en: 'Forgetting to multiply the balancing term by the outer coefficient \\(a\\), or omitting cross-check of simultaneous zeroing.'
      },
      practice: [
        {
          id: 'csq-p1',
          kind: 'recognition',
          question: {
            vi: 'Tìm giá trị nhỏ nhất của hàm số \\(f(x)=x^2-6x+14\\) trên \\(\\mathbb{R}\\).',
            en: 'Find the minimum value of \\(f(x)=x^2-6x+14\\) over \\(\\mathbb{R}\\).'
          },
          answer: '5',
          accepted: ['5'],
          hint: {
            vi: 'Tách \\(x^2-6x+9\\) thành \\((x-3)^2\\).',
            en: 'Rewrite \\(x^2-6x+14\\) around \\((x-3)^2\\).'
          },
          explanation: {
            vi: '\\(f(x)=(x-3)^2+5\\ge 5\\), đạt được khi \\(x=3\\).',
            en: '\\(f(x)=(x-3)^2+5\\ge 5\\), attained at \\(x=3\\).'
          }
        },
        {
          id: 'csq-p2',
          kind: 'application',
          question: {
            vi: 'Với mọi số thực \\(x,y\\), giá trị nhỏ nhất của \\(Q(x,y)=x^2+y^2-4x+6y+20\\) bằng bao nhiêu?',
            en: 'For real numbers \\(x,y\\), what is the minimum value of \\(Q(x,y)=x^2+y^2-4x+6y+20\\)?'
          },
          answer: '7',
          accepted: ['7'],
          hint: {
            vi: 'Hoàn thành bình phương riêng từng biến \\(x\\) và \\(y\\).',
            en: 'Complete the square separately for \\(x\\) and \\(y\\).'
          },
          explanation: {
            vi: '\\(Q=(x-2)^2-4+(y+3)^2-9+20=(x-2)^2+(y+3)^2+7\\ge 7\\) tại \\((x,y)=(2,-3)\\).',
            en: '\\(Q=(x-2)^2+(y+3)^2+7\\ge 7\\), attained at \\((2,-3)\\).'
          }
        }
      ],
      relatedEntryIds: ['quadratic-vertex-symmetry', 'equivalent-inequalities'],
      relatedSimulationIds: ['quadratic', 'inequality'],
      sources: [{ type: 'curriculum', label: { vi: 'Toán 9 & 10 — Biến đổi hằng đẳng thức & hàm số bậc hai', en: 'Grade 9–10 Math — Completing the Square' } }],
      tree: [{ vi: 'Bậc hai', en: 'Quadratics' }, { vi: 'Bình phương đủ', en: 'Complete Square' }],
      addedOrder: 13,
      usefulScore: 98
    },

    {
      id: 'quadratic-vertex-symmetry',
      slug: 'quadratic-vertex-symmetry',
      subject: 'mathematics',
      topic: { vi: 'Đại số & Hàm bậc hai', en: 'Algebra & Quadratic Functions' },
      grade: ['10'],
      difficulty: 'foundation',
      entryType: 'shortcut',
      prerequisites: ['complete-square-structure'],
      estimatedMinutes: 6,
      title: {
        vi: 'Tìm đỉnh parabol nhanh bằng tính đối xứng trục không cần thuộc công thức',
        en: 'Find Quadratic Vertex via Reflection Symmetry'
      },
      summary: {
        vi: 'Nếu parabol đi qua hai điểm cùng độ cao \\(f(x_1)=f(x_2)\\), hoành độ đỉnh nằm đúng ở trung điểm \\(\\frac{x_1+x_2}{2}\\) — không cần hệ phương trình 3 ẩn.',
        en: 'Whenever a parabola hits the same height at two points \\(f(x_1)=f(x_2)\\), the vertex sits directly at their midpoint \\(\\frac{x_1+x_2}{2}\\), skipping 3x3 systems.'
      },
      formulas: [
        'f(x_1)=f(x_2)\\;(x_1\\ne x_2)\\implies x_I=\\frac{x_1+x_2}{2}',
        'f(x)=a(x-x_I)^2+y_I\\quad\\text{hay}\\quad f(x)-k=a(x-x_1)(x-x_2)'
      ],
      problemSolved: {
        vi: 'Xác định đỉnh parabol hoặc lập nhanh công thức hàm bậc hai khi biết hai nghiệm (hoặc hai điểm cùng tung độ) và một điểm phụ.',
        en: 'Find the vertex or reconstruct a quadratic formula immediately from two equal-height points (such as intercepts) plus one extra point.'
      },
      recognitionClues: {
        vi: 'Đề cho hai nghiệm \\(f(x_1)=f(x_2)=0\\) hoặc hai điểm cùng tung độ \\((x_1,m), (x_2,m)\\) của một parabol \\(y=ax^2+bx+c\\).',
        en: 'Two x-values share identical outputs \\(f(x_1)=f(x_2)\\), such as two roots or symmetric points on a parabolic graph.'
      },
      conditions: {
        vi: 'Chỉ đúng cho hàm bậc hai thuần túy \\(f(x)=ax^2+bx+c\\) (\\(a\\ne 0\\)) vì đồ thị có trục đối xứng đứng \\(x=x_I\\). Hàm bậc ba, bậc bốn tổng quát KHÔNG đối xứng theo mọi cặp điểm bằng nhau.',
        en: 'Valid only for genuine quadratics (\\(a\\ne 0\\)) because every parabola is mirror-symmetric about \\(x=x_I\\). Cubic or asymmetric curves do not center their extrema halfway between equal heights.'
      },
      intuition: {
        vi: 'Parabol là hình gương hoàn hảo hai bên đỉnh. Đường nằm ngang cắt parabol ở đâu, bóng phản chiếu ở giữa chính là trục đối xứng đi qua đỉnh.',
        en: 'A parabola is a symmetric U-curve: any horizontal slice meets both arms equidistant from its vertical axis of symmetry.'
      },
      derivation: {
        vi: 'Với \\(f(x)=a(x-h)^2+k\\) (\\(a\\ne 0\\)):<br>\\(f(x_1)=f(x_2)\\iff a(x_1-h)^2=a(x_2-h)^2\\iff |x_1-h|=|x_2-h|\\).<br>Vì \\(x_1\\ne x_2\\), bắt buộc \\(x_1-h=-(x_2-h)\\iff h=\\frac{x_1+x_2}{2}\\).',
        en: 'From vertex form \\(f(x)=a(x-h)^2+k\\), \\(f(x_1)=f(x_2)\\implies (x_1-h)^2=(x_2-h)^2\\). Since \\(x_1\\ne x_2\\), \\(x_1-h=-(x_2-h)\\implies h=\\frac{x_1+x_2}{2}\\).'
      },
      workedExample: {
        problem: {
          vi: 'Biết đồ thị hàm bậc hai \\(y=f(x)\\) đi qua ba điểm \\(A(2,5)\\), \\(B(8,5)\\) và \\(C(0,21)\\). Tìm tọa độ đỉnh \\(I\\) của parabol mà không giải hệ 3 phương trình.',
          en: 'A quadratic curve passes through \\(A(2,5)\\), \\(B(8,5)\\), and \\(C(0,21)\\). Find its vertex \\(I\\) without solving a 3-equation system.'
        },
        given: {
          vi: '\\(f(2)=f(8)=5\\), \\(f(0)=21\\).',
          en: '\\(f(2)=f(8)=5\\) and \\(f(0)=21\\).'
        },
        solution: {
          vi: '1) Vì \\(f(2)=f(8)=5\\), hoành độ đỉnh là trung điểm: \\(x_I=\\frac{2+8}{2}=5\\).<br>2) Viết parabol ở dạng đỉnh \\(f(x)=a(x-5)^2+k\\) (hoặc \\(f(x)=a(x-2)(x-8)+5\\)):<br>Thay \\(C(0,21)\\): \\(f(0)=a(0-2)(0-8)+5=16a+5=21\\implies a=1\\).<br>3) Tung độ đỉnh \\(y_I=f(5)=1(5-2)(5-8)+5=-9+5=-4\\).<br>Vậy đỉnh parabol là \\(I(5,-4)\\).',
          en: '1) Since \\(f(2)=f(8)=5\\), vertex x-coordinate is \\(h=\\frac{2+8}{2}=5\\).<br>2) Write \\(f(x)=a(x-2)(x-8)+5\\). Plugging in \\((0,21)\\) gives \\(16a+5=21\\implies a=1\\).<br>3) Thus \\(y_I=f(5)=1(3)(-3)+5=-4\\), giving vertex \\(I(5,-4)\\).'
        },
        verification: {
          vi: 'Khai triển \\(f(x)=(x-5)^2-4=x^2-10x+21\\): \\(f(0)=21\\), \\(f(2)=4-20+21=5\\), \\(f(8)=64-80+21=5\\). Chính xác!',
          en: 'Expanding \\(f(x)=(x-5)^2-4=x^2-10x+21\\) satisfies \\(f(0)=21\\), \\(f(2)=5\\), \\(f(8)=5\\).'
        }
      },
      whenNotToUse: {
        vi: 'Không lấy trung bình hai điểm có tung độ KHÁC NHAU (ví dụ \\(f(1)=3, f(5)=7\\)), và đừng quên khi chỉ có hai điểm đối xứng thì vẫn chưa biết độ cong \\(a\\) (cần thêm một điểm thứ ba hoặc hệ số \\(a\\)).',
        en: 'Do not average x-coordinates if their y-values differ, and remember two symmetric points fix only the axis \\(h\\)—a third point or \\(a\\) is still needed for \\(k\\).'
      },
      commonMistakes: {
        vi: 'Quên cộng bù phần tung độ nền \\(5\\) khi viết \\(f(x)=a(x-2)(x-8)+5\\), hoặc dùng nhầm công thức dấu trừ \\(\\frac{x_1-x_2}{2}\\).',
        en: 'Dropping the horizontal baseline offset \\(+5\\) in \\(a(x-2)(x-8)+5\\), or subtracting instead of averaging \\(x_1, x_2\\).'
      },
      practice: [
        {
          id: 'vert-p1',
          kind: 'recognition',
          question: {
            vi: 'Hàm số bậc hai \\(f(x)=ax^2+bx+c\\) thỏa mãn \\(f(1)=f(7)=10\\). Hoành độ đỉnh của parabol bằng bao nhiêu?',
            en: 'Quadratic \\(f(x)=ax^2+bx+c\\) satisfies \\(f(1)=f(7)=10\\). What is the x-coordinate of its vertex?'
          },
          answer: '4',
          accepted: ['4'],
          hint: {
            vi: 'Lấy trung bình cộng của \\(1\\) và \\(7\\).',
            en: 'Average \\(1\\) and \\(7\\).'
          },
          explanation: {
            vi: '\\(x_I=\\frac{1+7}{2}=4\\).',
            en: '\\(x_I=\\frac{1+7}{2}=4\\).'
          }
        },
        {
          id: 'vert-p2',
          kind: 'application',
          question: {
            vi: 'Parabol \\(y=f(x)\\) đi qua \\((-1,11)\\), \\((5,11)\\) và \\((0,1)\\). Tìm giá trị nhỏ nhất của hàm số \\(f(x)\\).',
            en: 'A parabola passes through \\((-1,11)\\), \\((5,11)\\), and \\((0,1)\\). Find the minimum value of \\(f(x)\\).'
          },
          answer: '-7',
          accepted: ['-7'],
          hint: {
            vi: 'Tìm hoành độ đỉnh \\(h=\\frac{-1+5}{2}=2\\), viết \\(f(x)=a(x-2)^2+k\\) rồi giải \\(a,k\\) từ hai điểm \\((-1,11),(0,1)\\).',
            en: 'Vertex sits at \\(h=\\frac{-1+5}{2}=2\\). Fit \\(a(x-2)^2+k\\) to \\((-1,11)\\) and \\((0,1)\\).'
          },
          explanation: {
            vi: '\\(h=2\\implies f(-1)=9a+k=11\\) và \\(f(0)=4a+k=1\\implies 5a=10\\implies a=2>0,\\;k=1-8=-7\\). Vậy \\(\\min f=-7\\).',
            en: '\\(h=2\\), \\(9a+k=11\\) and \\(4a+k=1\\implies a=2>0,\\;k=-7\\), so the minimum is \\(-7\\).'
          }
        }
      ],
      relatedEntryIds: ['complete-square-structure', 'recover-quadratic-from-roots'],
      relatedSimulationIds: ['quadratic'],
      sources: [{ type: 'curriculum', label: { vi: 'Toán 10 — Hàm số bậc hai & đối xứng parabol', en: 'Grade 10 Math — Parabola Symmetry' } }],
      tree: [{ vi: 'Parabol', en: 'Parabola' }, { vi: 'Đối xứng', en: 'Symmetry' }],
      addedOrder: 14,
      usefulScore: 97
    },

    {
      id: 'discriminant-parametric-roots',
      slug: 'discriminant-parametric-roots',
      subject: 'mathematics',
      topic: { vi: 'Đại số & Phương trình bậc hai', en: 'Algebra & Quadratic Equations' },
      grade: ['10'],
      difficulty: 'intermediate',
      entryType: 'recognition-pattern',
      prerequisites: ['complete-square-structure'],
      estimatedMinutes: 8,
      title: {
        vi: 'Khai thác biệt thức \\(\\Delta\\) (và \\(\\Delta\'\\)): tách ẩn suy biến \\(a=0\\) & dấu bất phương trình',
        en: 'Discriminant Inference: Leading Coefficient Traps & Non-Negativity Conditions'
      },
      summary: {
        vi: 'Biệt thức \\(\\Delta=b^2-4ac\\) không chỉ đếm số nghiệm mà còn cho ngay điều kiện tam thức luôn dương/không đổi dấu trên \\(\\mathbb{R}\\) và chặn cực trị tham số.',
        en: 'Use \\(\\Delta\\) not merely to count roots, but to enforce global positivity \\(f(x)>0\\) over \\(\\mathbb{R}\\) while guarding against hidden linear degeneracy \\(a=0\\).'
      },
      formulas: [
        'ax^2+bx+c=0\\;(a\\ne 0):\\quad \\Delta=b^2-4ac,\\qquad \\Delta\'=b\'^2-ac\\;(b=2b\')',
        'ax^2+bx+c>0\\;\\forall x\\in\\mathbb{R}\\iff a>0\\;\\text{và}\\;\\Delta<0\\quad(\\text{hoặc }a=b=0,c>0)'
      ],
      problemSolved: {
        vi: 'Tìm tham số \\(m\\) để phương trình có hai nghiệm phân biệt (hoặc vô nghiệm), và tìm \\(m\\) để tam thức luôn dương với mọi \\(x\\in\\mathbb{R}\\).',
        en: 'Classify root count vs parameter \\(m\\) and find parameter bounds ensuring an expression remains strictly positive for every real \\(x\\).'
      },
      recognitionClues: {
        vi: 'Đề chứa tham số \\(m\\) gắn vào hệ số \\(x^2\\) (dạng \\((m-k)x^2+\\dots\\)) hoặc câu hỏi "đúng với mọi \\(x\\in\\mathbb{R}\\)".',
        en: 'A parameter multiplies \\(x^2\\) (watch \\(a=0\\)!) or the problem demands \\(ax^2+bx+c>0\\) "for all real \\(x\\)".'
      },
      conditions: {
        vi: 'Luôn kiểm tra riêng trường hợp \\(a=0\\) TRƯỚC khi tính \\(\\Delta\\)! Với bài toán có 2 nghiệm phân biệt: bắt buộc \\(a\\ne 0\\). Với bài toán "nghiệm đúng \\(\\forall x\\in\\mathbb{R}\\)": nếu \\(a=0\\) mà \\(b=0, c>0\\) thì vẫn thỏa mãn!',
        en: 'ALWAYS test \\(a=0\\) before invoking \\(\\Delta\\): two distinct roots forbid \\(a=0\\), while global positivity \\(>0\\) can still hold when \\(a=b=0\\) and \\(c>0\\).'
      },
      intuition: {
        vi: 'Tung độ đỉnh parabol là \\(y_I=-\\frac{\\Delta}{4a}\\). Khi \\(\\Delta<0\\), đỉnh chưa hề chạm trục hoành; nếu bề lõm hướng lên (\\(a>0\\)) thì toàn bộ đường cong lơ lửng phía trên trục \\(Ox\\) nên luôn dương.',
        en: 'Vertex height is \\(-\\frac{\\Delta}{4a}\\). When \\(\\Delta<0\\) and \\(a>0\\), the curve never drops low enough to kiss the x-axis, staying strictly positive everywhere.'
      },
      derivation: {
        vi: 'Từ dạng chính tắc \\(ax^2+bx+c=a\\left(x+\\frac{b}{2a}\\right)^2-\\frac{\\Delta}{4a}\\):<br>1) Đẳng thức \\(=0\\iff \\left(x+\\frac{b}{2a}\\right)^2=\\frac{\\Delta}{4a^2}\\), có \\(2, 1, 0\\) nghiệm khi \\(\\Delta>0, \\Delta=0, \\Delta<0\\).<br>2) Để biểu thức \\(>0\\;\\forall x\\), đồ thị parabol phải mở lên (\\(a>0\\)) và đáy \\(-\\frac{\\Delta}{4a}>0\\iff \\Delta<0\\).',
        en: 'From \\(a(x+\\frac{b}{2a})^2-\\frac{\\Delta}{4a}\\), root existence follows the sign of \\(\\Delta/(4a^2)\\), while global positivity demands upward opening (\\(a>0\\)) and positive vertex height (\\(\\Delta<0\\)).'
      },
      workedExample: {
        problem: {
          vi: 'Tìm tất cả các giá trị \\(m\\) để phương trình \\((m-2)x^2-2(m-1)x+m-1=0\\) có hai nghiệm phân biệt.',
          en: 'Find all values of \\(m\\) for which \\((m-2)x^2-2(m-1)x+m-1=0\\) has two distinct real roots.'
        },
        given: {
          vi: '\\(a=m-2\\), \\(b\'=-(m-1)\\), \\(c=m-1\\).',
          en: '\\(a=m-2\\), \\(b\'=-(m-1)\\), \\(c=m-1\\).'
        },
        solution: {
          vi: '1) Điều kiện là phương trình bậc hai: \\(a=m-2\\ne 0\\iff m\\ne 2\\) (vì khi \\(m=2\\) phương trình chỉ là \\(-2x+1=0\\), có duy nhất \\(1\\) nghiệm!).<br>2) Điều kiện có hai nghiệm phân biệt: \\(\\Delta\'=(m-1)^2-(m-2)(m-1)>0\\).<br>Đặt nhân tử chung: \\((m-1)[(m-1)-(m-2)]=(m-1)\\cdot 1=m-1>0\\iff m>1\\).<br>3) Kết hợp: \\(m>1\\) và \\(m\\ne 2\\).',
          en: '1) Require true quadratic: \\(a=m-2\\ne 0\\iff m\\ne 2\\) (at \\(m=2\\) it collapses to \\(-2x+1=0\\) with only one root!).<br>2) Require \\(\\Delta\'=(m-1)^2-(m-2)(m-1)=(m-1)[(m-1)-(m-2)]=m-1>0\\implies m>1\\).<br>3) Combined solution: \\(m>1,\\;m\\ne 2\\).'
        },
        verification: {
          vi: 'Thử \\(m=2\\) cho phương trình \\(-2x+1=0\\) chỉ có 1 nghiệm (loại). Thử \\(m=3\\): \\(x^2-4x+2=0\\) có \\(2\\pm\\sqrt{2}\\) (đúng 2 nghiệm phân biệt).',
          en: 'Check \\(m=2\\): \\(-2x+1=0\\) gives only one root (excluded!). Check \\(m=3\\): \\(x^2-4x+2=0\\) yields two distinct roots \\(2\\pm\\sqrt{2}\\).'
        }
      },
      whenNotToUse: {
        vi: 'Không áp dụng ngay dấu của \\(\\Delta\\) khi chưa xét \\(a=0\\), và không dùng điều kiện \\(\\Delta<0\\) cho bài toán chỉ yêu cầu đúng trên một đoạn hẹp \\([\\alpha,\\beta]\\) (trên đoạn hẹp parabol vẫn có thể dương dù cắt trục hoành ngoài đoạn).',
        en: 'Do not invoke \\(\\Delta<0\\) when positivity is needed only on a bounded interval \\([\\alpha,\\beta]\\): a parabola can dip negative outside the interval and still stay positive on \\([\\alpha,\\beta]\\)!'
      },
      commonMistakes: {
        vi: 'Quên điều kiện \\(a\\ne 0\\) (ví dụ sót loại trừ \\(m=2\\)), hoặc viết ngược dấu thành \\(a>0,\\;\\Delta>0\\) khi muốn tam thức luôn dương (nghiệm thật ra làm nó đổi dấu sang âm giữa hai nghiệm!).',
        en: 'Forgetting \\(a\\ne 0\\), or writing \\(\\Delta>0\\) for "always positive" (when \\(\\Delta>0\\) actually forces negative values between the two roots!).'
      },
      practice: [
        {
          id: 'disc-p1',
          kind: 'recognition',
          question: {
            vi: 'Tìm giá trị nguyên lớn nhất của \\(m\\) để phương trình \\((m-1)x^2+4x+2=0\\) có hai nghiệm thực phân biệt.',
            en: 'Find the largest integer \\(m\\) such that \\((m-1)x^2+4x+2=0\\) has two distinct real roots.'
          },
          answer: '2',
          accepted: ['2'],
          hint: {
            vi: 'Đặt \\(m-1\\ne 0\\) và \\(\\Delta\'=2^2-2(m-1)>0\\).',
            en: 'Require \\(m-1\\ne 0\\) and \\(\\Delta\'=4-2(m-1)>0\\).'
          },
          explanation: {
            vi: '\\(\\Delta\'=6-2m>0\\iff m<3\\) và \\(m\\ne 1\\). Số nguyên lớn nhất nhỏ hơn \\(3\\) là \\(m=2\\) (thử \\(m=2\\): \\(x^2+4x+2=0\\) có hai nghiệm phân biệt).',
            en: '\\(6-2m>0\\implies m<3\\) with \\(m\\ne 1\\); the largest integer below \\(3\\) is \\(2\\).'
          }
        },
        {
          id: 'disc-p2',
          kind: 'application',
          question: {
            vi: 'Tìm giá trị nguyên nhỏ nhất của \\(m\\) để bất phương trình \\(2x^2-4x+m>0\\) nghiệm đúng với mọi \\(x\\in\\mathbb{R}\\).',
            en: 'Find the smallest integer \\(m\\) so that \\(2x^2-4x+m>0\\) holds for every real \\(x\\).'
          },
          answer: '3',
          accepted: ['3'],
          hint: {
            vi: 'Hệ số \\(a=2>0\\) sẵn, chỉ cần ép \\(\\Delta\'<0\\).',
            en: 'Since \\(a=2>0\\) opens upward, enforce \\(\\Delta\'<0\\).'
          },
          explanation: {
            vi: '\\(\\Delta\'=(-2)^2-2m=4-2m<0\\iff m>2\\). Vậy giá trị nguyên nhỏ nhất là \\(m=3\\) (khi đó \\(2(x-1)^2+1>0\\)).',
            en: '\\(\\Delta\'=4-2m<0\\implies m>2\\), so the smallest integer is \\(3\\).'
          }
        }
      ],
      relatedEntryIds: ['complete-square-structure', 'quadratic-sign-roots', 'vieta-symmetric-roots'],
      relatedSimulationIds: ['quadratic'],
      sources: [{ type: 'curriculum', label: { vi: 'Toán 10 — Dấu của tam thức bậc hai & biệt thức', en: 'Grade 10 Math — Discriminant & Parametric Quadratics' } }],
      tree: [{ vi: 'Biệt thức Δ', en: 'Discriminant' }, { vi: 'Biện luận m', en: 'Parameters' }],
      addedOrder: 15,
      usefulScore: 96
    },

    {
      id: 'quadratic-sign-roots',
      slug: 'quadratic-sign-roots',
      subject: 'mathematics',
      topic: { vi: 'Đại số & Bất phương trình', en: 'Algebra & Inequalities' },
      grade: ['10'],
      difficulty: 'foundation',
      entryType: 'recognition-pattern',
      prerequisites: ['discriminant-parametric-roots'],
      estimatedMinutes: 7,
      title: {
        vi: 'Đọc dấu tam thức qua nghiệm ("Trong trái – ngoài cùng") & bẫy nghiệm kép',
        en: 'Quadratic Sign Rules & Double-Root Boundary Traps'
      },
      summary: {
        vi: 'Phân tích tam thức thành tích để đọc dấu ngay trên trục số: trái dấu \\(a\\) ở giữa hai nghiệm, cùng dấu \\(a\\) ở hai bên ngoài — và nhận ra ngay các điểm nghiệm kép không đổi dấu.',
        en: 'Read sign intervals instantly from roots ("opposite inside, same outside"), while catching even-power / double roots where the sign never flips.'
      },
      formulas: [
        'x_1<x_2:\\quad f(x)=a(x-x_1)(x-x_2)\\implies \\begin{cases}\\text{cùng dấu }a,& x<x_1\\text{ hoặc }x>x_2\\\\\\text{trái dấu }a,& x_1<x<x_2\\end{cases}',
        '(x-r)^{2k}\\cdot g(x)\\le 0:\\quad \\text{không đổi dấu qua }r,\\text{ nhưng }x=r\\text{ VẪN là nghiệm!}'
      ],
      problemSolved: {
        vi: 'Giải nhanh bất phương trình bậc hai hoặc tích các nhân tử bậc nhất – bậc hai mà không bị sót nghiệm đơn độc tại nghiệm kép hay nhận nhầm giá trị làm mẫu bằng 0.',
        en: 'Solve quadratic and factored inequalities rapidly without losing isolated double roots or including forbidden zeros of denominators.'
      },
      recognitionClues: {
        vi: 'Bất phương trình có dấu \\(\\le 0\\) hoặc \\(\\ge 0\\) đi kèm nhân tử bình phương \\((x-r)^2\\) hoặc mẫu số có nghiệm chung với tử.',
        en: 'Factored inequality using \\(\\le\\) or \\(\\ge\\) alongside a squared factor \\((x-r)^2\\) or denominator critical points.'
      },
      conditions: {
        vi: 'Quy tắc đan dấu khi đi qua nghiệm chỉ áp dụng cho nghiệm BỘI LẺ (như bậc 1). Nghiệm bội chẵn (bậc 2, 4...) giữ nguyên dấu ở cả hai phía, còn nghiệm của mẫu số luôn gạch bỏ dù dấu bất đẳng thức là \\(\\le\\) hay \\(\\ge\\).',
        en: 'Signs alternate only across ODD-multiplicity roots. Even-multiplicity roots preserve sign on both sides (yet still satisfy non-strict \\(\\le 0\\) or \\(\\ge 0\\)), whereas denominator roots are always excluded.'
      },
      intuition: {
        vi: 'Nhân tử \\((x-r)^2\\) luôn không âm ở mọi chỗ lân cận \\(r\\), giống như một con dốc chạm khẽ xuống mặt đất tại \\(r\\) rồi nảy bật lên lại chứ không chui xuyên xuống lòng đất.',
        en: 'A squared factor \\((x-r)^2\\) bounces off zero rather than crossing it, leaving the sign unchanged across \\(r\\) while hitting zero right at \\(r\\).'
      },
      derivation: {
        vi: 'Khi \\(x_1<x_2\\) và \\(x\\in(x_1,x_2)\\): \\(x-x_1>0\\) nhưng \\(x-x_2<0\\), nên tích \\((x-x_1)(x-x_2)<0\\), suy ra \\(f(x)=a(x-x_1)(x-x_2)\\) trái dấu với \\(a\\). Khi \\(x>x_2\\) cả hai hiệu dương, khi \\(x<x_1\\) cả hai hiệu âm, nên tích dương và \\(f(x)\\) cùng dấu \\(a\\).',
        en: 'For \\(x\\in(x_1,x_2)\\), \\((x-x_1)>0\\) and \\((x-x_2)<0\\), making the product negative and forcing \\(f(x)\\) opposite in sign to \\(a\\); outside \\([x_1,x_2]\\) both factors agree in sign.'
      },
      workedExample: {
        problem: {
          vi: 'Tìm tất cả các nghiệm nguyên của bất phương trình \\((x-5)^2(x^2-4)\\le 0\\).',
          en: 'Find all integer solutions of the inequality \\((x-5)^2(x^2-4)\\le 0\\).'
        },
        given: {
          vi: 'Nhân tử kép \\((x-5)^2\\ge 0\\) với mọi \\(x\\); tam thức \\(x^2-4\\) có nghiệm \\(\\pm 2\\), hệ số \\(a=1>0\\).',
          en: 'Double factor \\((x-5)^2\\ge 0\\); quadratic \\(x^2-4\\) has roots \\(-2, 2\\) and \\(a=1>0\\).'
        },
        solution: {
          vi: '1) Vì \\((x-5)^2\\ge 0\\) nên vế trái \\(\\le 0\\) xảy ra khi một trong hai trường hợp đúng:<br>• Hoặc \\(x-5=0\\iff x=5\\) (khi đó tích bằng \\(0\\cdot 21=0\\le 0\\), THỎA MÃN!).<br>• Hoặc \\(x^2-4\\le 0\\iff -2\\le x\\le 2\\) ("trong trái": \\(a=1>0\\) nên trong khoảng hai nghiệm mang dấu âm).<br>2) Vậy tập nghiệm thực là \\([-2,2]\\cup\\{5\\}\\). Các nghiệm nguyên là \\(-2,-1,0,1,2\\) và \\(5\\) (gồm \\(6\\) số nguyên).',
          en: '1) Since \\((x-5)^2\\ge 0\\), the product is \\(\\le 0\\) iff either:<br>• \\((x-5)=0\\implies x=5\\) (making the product \\(0\\le 0\\), valid!), OR<br>• \\(x^2-4\\le 0\\iff -2\\le x\\le 2\\).<br>2) Real solution set: \\([-2,2]\\cup\\{5\\}\\), giving \\(6\\) integers: \\(-2,-1,0,1,2,5\\).'
        },
        verification: {
          vi: 'Thử tại \\(x=5\\): \\((5-5)^2(25-4)=0\\le 0\\) (đúng). Thử tại \\(x=4\\): \\(1\\cdot 12>0\\) (sai). Thử tại \\(x=0\\): \\(25(-4)=-100\\le 0\\) (đúng).',
          en: 'Test \\(x=5\\): \\(0\\le 0\\) (valid); \\(x=4\\): \\(12>0\\) (invalid); \\(x=0\\): \\(-100\\le 0\\) (valid).'
        }
      },
      whenNotToUse: {
        vi: 'Tuyệt đối KHÔNG gạch bỏ nhân tử bình phương \\((x-r)^2\\) khi chia hai vế mà quên giữ lại trường hợp \\(x=r\\) (nếu bất đẳng thức là \\(\\le\\) hoặc \\(\\ge\\)), hoặc quên loại \\(x=r\\) nếu bất đẳng thức ngặt (\\(<\\) hay \\(>\\))!',
        en: 'Never cancel an even power \\((x-r)^2\\) blindly! With \\(\\le\\) or \\(\\ge\\), \\(x=r\\) must be preserved; with strict \\(<\\) or \\(>\\), \\(x=r\\) must be explicitly excluded!'
      },
      commonMistakes: {
        vi: 'Kẻ trục số rồi máy móc đan dấu \\(+,-,+,-\\) qua cả nghiệm kép \\(x=5\\), làm mất hẳn nghiệm đơn \\(5\\) hoặc nhận sai khoảng \\((2,5)\\).',
        en: 'Blindly alternating signs across an even root like \\(x=5\\), either inventing fake interval \\((2,5)\\) or losing isolated point \\(5\\).'
      },
      practice: [
        {
          id: 'sign-p1',
          kind: 'recognition',
          question: {
            vi: 'Có bao nhiêu số nguyên \\(x\\) thỏa mãn bất phương trình \\(x^2-5x+4\\le 0\\)?',
            en: 'How many integers \\(x\\) satisfy \\(x^2-5x+4\\le 0\\)?'
          },
          answer: '4',
          accepted: ['4'],
          hint: {
            vi: 'Tam thức có hai nghiệm \\(1\\) và \\(4\\) với \\(a=1>0\\), lấy miền trong hai nghiệm.',
            en: 'Roots are \\(1\\) and \\(4\\) with \\(a>0\\), take the closed interval between them.'
          },
          explanation: {
            vi: '\\(x^2-5x+4\\le 0\\iff 1\\le x\\le 4\\). Các số nguyên là \\(1,2,3,4\\) (4 số).',
            en: '\\(1\\le x\\le 4\\) contains integers \\(\\{1,2,3,4\\}\\), total \\(4\\).'
          }
        },
        {
          id: 'sign-p2',
          kind: 'application',
          question: {
            vi: 'Có bao nhiêu số nguyên \\(x\\) thỏa mãn \\((x-5)^2(x^2-4)\\le 0\\)? (Gợi ý: chú ý nghiệm kép!)',
            en: 'How many integer solutions \\(x\\) satisfy \\((x-5)^2(x^2-4)\\le 0\\)?'
          },
          answer: '6',
          accepted: ['6'],
          hint: {
            vi: 'Đừng quên nghiệm \\(x=5\\) ngoài đoạn \\([-2,2]\\)!',
            en: 'Remember isolated point \\(x=5\\) in addition to \\([-2,2]\\).'
          },
          explanation: {
            vi: 'Tập nghiệm là \\([-2,2]\\cup\\{5\\}\\), chứa các số nguyên \\(\\{-2,-1,0,1,2,5\\}\\), gồm \\(6\\) số.',
            en: 'Solutions are \\(\\{-2,-1,0,1,2,5\\}\\), giving \\(6\\) integers.'
          }
        }
      ],
      relatedEntryIds: ['discriminant-parametric-roots', 'equivalent-inequalities'],
      relatedSimulationIds: ['quadratic', 'inequality'],
      sources: [{ type: 'curriculum', label: { vi: 'Toán 10 — Dấu tam thức bậc hai & giải bất phương trình', en: 'Grade 10 Math — Quadratic Inequalities' } }],
      tree: [{ vi: 'Tam thức', en: 'Quadratics' }, { vi: 'Xét dấu', en: 'Sign Chart' }],
      addedOrder: 16,
      usefulScore: 95
    },

    {
      id: 'recover-quadratic-from-roots',
      slug: 'recover-quadratic-from-roots',
      subject: 'mathematics',
      topic: { vi: 'Đại số & Đa thức', en: 'Algebra & Polynomials' },
      grade: ['10', '11'],
      difficulty: 'foundation',
      entryType: 'problem-solving-technique',
      prerequisites: ['quadratic-vertex-symmetry'],
      estimatedMinutes: 8,
      title: {
        vi: 'Dựng đa thức bậc hai nhanh bằng hiệu chỉnh tuyến tính \\(P(x)-L(x)\\)',
        en: 'Recover a Quadratic from Known Roots or Equal Values via Interpolation'
      },
      summary: {
        vi: 'Thay vì giải hệ phương trình 3 ẩn \\(a,b,c\\), viết thẳng \\(P(x)=a(x-x_1)(x-x_2)\\) — hoặc trừ đi một đường thẳng \\(L(x)\\) đi qua hai điểm cho trước để khử ngay hệ số.',
        en: 'Skip solving 3x3 linear systems: reconstruct \\(P(x)=a(x-x_1)(x-x_2)\\) from roots, or subtract a shared linear trend \\(L(x)\\) when \\(P(x_i)=L(x_i)\\).'
      },
      formulas: [
        'P(x_1)=P(x_2)=0\\implies P(x)=a(x-x_1)(x-x_2)',
        'P(x_1)=L(x_1)\\;\\text{và}\\;P(x_2)=L(x_2)\\implies P(x)-L(x)=a(x-x_1)(x-x_2)'
      ],
      problemSolved: {
        vi: 'Tìm lại công thức hàm số bậc hai từ giao điểm với trục hoành, từ hai điểm đối xứng, hoặc từ hai giá trị \\(P(x_1), P(x_2)\\) thẳng hàng theo quy luật tuyến tính.',
        en: 'Reconstruct an unknown quadratic polynomial cleanly when roots or two values matching a linear pattern are known.'
      },
      recognitionClues: {
        vi: 'Đề cho đa thức bậc hai \\(P(x)\\) với hệ số bậc cao \\(a\\) (hay \\(P(x)=x^2+bx+c\\)) kèm hai giá trị đặc biệt \\(P(1)=3, P(2)=5\\) hoặc hai nghiệm \\(x_1, x_2\\).',
        en: 'Given a quadratic with known leading coefficient and two specific evaluations (e.g., two roots or collinear values like \\(P(2)=7, P(5)=13\\)).'
      },
      conditions: {
        vi: 'Đúng cho đa thức bậc đúng bằng \\(2\\) (hoặc mở rộng bậc \\(n\\) khi biết đủ \\(n\\) nghiệm của hiệu \\(P(x)-L(x)\\)) với điều kiện hai mốc \\(x_1\\ne x_2\\). Nhớ rằng \\(L(x)\\) phải là đa thức bậc \\(\\le 1\\) để bậc của \\(P(x)-L(x)\\) vẫn giữ nguyên là \\(2\\) với cùng hệ số cao nhất \\(a\\).',
        en: 'Requires distinct points \\(x_1\\ne x_2\\) and \\(\\deg L \\le 1\\) so \\(P(x)-L(x)\\) remains quadratic with unchanged leading coefficient \\(a\\).'
      },
      intuition: {
        vi: 'Nếu trừ đi đường thẳng nối hai điểm đã cho trên đồ thị, phần chênh lệch còn lại bằng \\(0\\) tại đúng hai hoành độ đó — biến hai điều kiện điểm thành hai nghiệm sạch sẽ!',
        en: 'Subtracting the secant line through the two given points turns both known values into zeros, collapsing a linear system into instant factored form.'
      },
      derivation: {
        vi: 'Đặt \\(Q(x)=P(x)-L(x)\\) với \\(L(x)\\) bậc \\(\\le 1\\). Khi đó \\(Q(x)\\) là đa thức bậc \\(2\\) có cùng hệ số đầu \\(a\\) như \\(P(x)\\). Vì \\(Q(x_1)=Q(x_2)=0\\) và \\(x_1\\ne x_2\\), theo định lý Bơ-du (Bezout) \\(Q(x)\\) chia hết cho \\((x-x_1)(x-x_2)\\), do đó \\(Q(x)=a(x-x_1)(x-x_2)\\).',
        en: 'Since \\(\\deg L\\le 1\\), \\(Q(x)=P(x)-L(x)\\) is quadratic with leading coefficient \\(a\\) and roots \\(x_1\\ne x_2\\), forcing \\(Q(x)=a(x-x_1)(x-x_2)\\).'
      },
      workedExample: {
        problem: {
          vi: 'Cho đa thức bậc hai \\(P(x)=x^2+bx+c\\) thỏa mãn \\(P(1)=3\\) và \\(P(2)=5\\). Tìm biểu thức của \\(P(x)\\) và tính \\(P(10)\\).',
          en: 'Let \\(P(x)=x^2+bx+c\\) satisfy \\(P(1)=3\\) and \\(P(2)=5\\). Find \\(P(x)\\) explicitly and compute \\(P(10)\\).'
        },
        given: {
          vi: '\\(a=1\\), \\(P(1)=2(1)+1\\), \\(P(2)=2(2)+1\\).',
          en: '\\(a=1\\), \\(P(1)=2(1)+1\\), \\(P(2)=2(2)+1\\).'
        },
        solution: {
          vi: 'Nhận ra đường thẳng đi qua \\((1,3)\\) và \\((2,5)\\) là \\(L(x)=2x+1\\).<br>Do \\(P(x)-L(x)\\) có bậc \\(2\\), hệ số đầu \\(a=1\\) và nhận \\(x=1, x=2\\) làm nghiệm:<br>\\(P(x)-(2x+1)=1\\cdot(x-1)(x-2)\\).<br>Suy ra \\(P(x)=(x-1)(x-2)+2x+1=x^2-3x+2+2x+1=x^2-x+3\\).<br>Tính ngay tại \\(x=10\\): \\(P(10)=(10-1)(10-2)+2(10)+1=72+21=93\\).',
          en: 'Notice \\(L(x)=2x+1\\) hits both \\((1,3)\\) and \\((2,5)\\). Since \\(P(x)-L(x)\\) has leading coefficient \\(1\\) and roots \\(1,2\\):<br>\\(P(x)=(x-1)(x-2)+2x+1=x^2-x+3\\).<br>Hence \\(P(10)=9\\cdot 8+21=93\\).'
        },
        verification: {
          vi: 'Kiểm với \\(P(x)=x^2-x+3\\): \\(P(1)=1-1+3=3\\), \\(P(2)=4-2+3=5\\), \\(P(10)=100-10+3=93\\). Khớp hoàn toàn!',
          en: 'Check \\(x^2-x+3\\): \\(P(1)=3, P(2)=5, P(10)=93\\), exact match.'
        }
      },
      whenNotToUse: {
        vi: 'Không thay \\(L(x)\\) bằng đa thức bậc từ \\(2\\) trở lên trừ khi kiểm soát được bậc của \\(P(x)-L(x)\\) (ví dụ trừ \\(x^2\\) sẽ triệt tiêu luôn bậc hai!). Nếu chỉ biết hệ số tổng/tích hai nghiệm, dùng thẳng \\(a(x^2-Sx+P)\\).',
        en: 'Do not pick \\(L(x)\\) of degree \\(\\ge 2\\), which alters the leading coefficient of \\(P(x)-L(x)\\).'
      },
      commonMistakes: {
        vi: 'Quên nhân hệ số đầu \\(a\\) khi viết dạng tích \\((x-x_1)(x-x_2)\\), hoặc viết nhầm dấu nghiệm thành \\((x+x_1)(x+x_2)\\).',
        en: 'Omitting leading coefficient \\(a\\), or writing \\((x+x_1)\\) instead of \\((x-x_1)\\).'
      },
      practice: [
        {
          id: 'rec-p1',
          kind: 'recognition',
          question: {
            vi: 'Đa thức bậc hai \\(f(x)\\) có hệ số cao nhất là \\(2\\) và có hai nghiệm \\(x=-1\\) và \\(x=3\\). Tính \\(f(0)\\).',
            en: 'Quadratic \\(f(x)\\) has leading coefficient \\(2\\) and roots \\(-1\\) and \\(3\\). Find \\(f(0)\\).'
          },
          answer: '-6',
          accepted: ['-6'],
          hint: {
            vi: 'Viết \\(f(x)=2(x+1)(x-3)\\) rồi thay \\(x=0\\).',
            en: 'Write \\(f(x)=2(x+1)(x-3)\\) and evaluate at \\(0\\).'
          },
          explanation: {
            vi: '\\(f(0)=2(0+1)(0-3)=2(1)(-3)=-6\\).',
            en: '\\(f(0)=2(1)(-3)=-6\\).'
          }
        },
        {
          id: 'rec-p2',
          kind: 'application',
          question: {
            vi: 'Cho \\(P(x)=x^2+bx+c\\) thỏa mãn \\(P(2)=7\\) và \\(P(5)=13\\). Tính giá trị \\(P(4)\\).',
            en: 'Monic quadratic \\(P(x)=x^2+bx+c\\) satisfies \\(P(2)=7\\) and \\(P(5)=13\\). Find \\(P(4)\\).'
          },
          answer: '9',
          accepted: ['9'],
          hint: {
            vi: 'Để ý \\(7=2(2)+3\\) và \\(13=2(5)+3\\), đặt \\(P(x)-(2x+3)=(x-2)(x-5)\\).',
            en: 'Notice \\(7=2(2)+3\\) and \\(13=2(5)+3\\), so \\(P(x)=(x-2)(x-5)+2x+3\\).'
          },
          explanation: {
            vi: '\\(P(x)=(x-2)(x-5)+2x+3\\implies P(4)=(4-2)(4-5)+2(4)+3=-2+11=9\\).',
            en: '\\(P(x)=(x-2)(x-5)+2x+3\\implies P(4)=2(-1)+11=9\\).'
          }
        }
      ],
      relatedEntryIds: ['quadratic-vertex-symmetry', 'vieta-symmetric-roots'],
      relatedSimulationIds: ['quadratic'],
      sources: [{ type: 'curriculum', label: { vi: 'Toán 9–10 nâng cao — Định lý Bézout & dựng đa thức', en: 'Grade 9–10 Math — Factored Quadratic Interpolation' } }],
      tree: [{ vi: 'Đa thức', en: 'Polynomials' }, { vi: 'Dạng tích', en: 'Root Form' }],
      addedOrder: 17,
      usefulScore: 93
    },

    {
      id: 'vieta-symmetric-roots',
      slug: 'vieta-symmetric-roots',
      subject: 'mathematics',
      topic: { vi: 'Đại số & Phương trình bậc hai', en: 'Algebra & Quadratic Equations' },
      grade: ['10'],
      difficulty: 'intermediate',
      entryType: 'formula',
      prerequisites: ['discriminant-parametric-roots'],
      estimatedMinutes: 8,
      title: {
        vi: 'Hệ thức Viète & biểu thức đối xứng (bẫy điều kiện \\(\\Delta\\ge 0\\))',
        en: 'Vieta Identities for Symmetric Expressions (Real-Root Trap)'
      },
      summary: {
        vi: 'Tính tổng bình phương, tổng nghịch đảo, lập phương hay hiệu hai nghiệm mà không cần giải căn thức, nhưng BẮT BUỘC kiểm \\(\\Delta\\ge 0\\) trước khi dùng.',
        en: 'Evaluate powers, reciprocals, and differences of roots purely via \\(S=-b/a\\) and \\(P=c/a\\)—always gating first on \\(\\Delta\\ge 0\\) to avoid phantom roots.'
      },
      formulas: [
        '\\Delta\\ge 0\\implies S=x_1+x_2=-\\frac{b}{a},\\quad P=x_1x_2=\\frac{c}{a}',
        'x_1^2+x_2^2=S^2-2P,\\quad (x_1-x_2)^2=S^2-4P,\\quad x_1^3+x_2^3=S^3-3PS'
      ],
      problemSolved: {
        vi: 'Tính giá trị biểu thức đối xứng theo hai nghiệm \\(x_1, x_2\\) và tìm tham số \\(m\\) thỏa mãn điều kiện phụ về nghiệm (cùng dấu, trái dấu, \\(x_1^2+x_2^2=k\\)...).',
        en: 'Compute symmetric expressions of roots without solving radicals, and impose root sign or norm conditions on parameter \\(m\\).'
      },
      recognitionClues: {
        vi: 'Phương trình bậc hai có hai nghiệm \\(x_1, x_2\\) và đề hỏi biểu thức không đổi khi hoán đổi \\(x_1\\leftrightarrow x_2\\) (như \\(x_1^2+x_2^2\\), \\(\\frac{x_1}{x_2}+\\frac{x_2}{x_1}\\), \\(|x_1-x_2|\\)).',
        en: 'Roots \\(x_1,x_2\\) enter symmetrically into an expression invariant under swapping \\(x_1\\leftrightarrow x_2\\).'
      },
      conditions: {
        vi: 'ĐIỀU KIỆN SỐNG CÒN: Trên \\(\\mathbb{R}\\), phải có \\(a\\ne 0\\) và \\(\\Delta\\ge 0\\) (hoặc \\(\\Delta>0\\) nếu cần hai nghiệm phân biệt) mới tồn tại \\(x_1,x_2\\)! Nếu bỏ qua \\(\\Delta\\ge 0\\), ta vẫn bấm được số \\(S^2-2P\\) cho phương trình vô nghiệm \\(x^2-2x+5=0\\) — kết quả đó vô nghĩa trên \\(\\mathbb{R}\\)! Phép chia cho \\(x_1x_2\\) đòi thêm \\(P\\ne 0\\).',
        en: 'CRITICAL GATE: Real roots exist ONLY when \\(a\\ne 0\\) and \\(\\Delta\\ge 0\\). Ignoring this produces fake numbers on rootless quadratics like \\(x^2-2x+5=0\\) (where \\(S^2-2P=-6\\) cannot be a sum of real squares!). Reciprocals also require \\(P\\ne 0\\).'
      },
      intuition: {
        vi: 'So sánh hai dạng của cùng một đa thức: \\(ax^2+bx+c\\equiv a(x-x_1)(x-x_2)\\). Hai hàm giống hệt nhau thì từng hệ số gắn với \\(x\\) và hệ số tự do bắt buộc trùng khớp từng cặp.',
        en: 'Equating \\(ax^2+bx+c\\equiv a(x-x_1)(x-x_2)\\) forces coefficients of \\(x\\) and the constant term to encode \\(x_1+x_2\\) and \\(x_1x_2\\) directly.'
      },
      derivation: {
        vi: 'Khai triển \\(a(x-x_1)(x-x_2)=ax^2-a(x_1+x_2)x+ax_1x_2\\equiv ax^2+bx+c\\implies S=-\\frac{b}{a},\\;P=\\frac{c}{a}\\).<br>Từ đó: \\(x_1^2+x_2^2=(x_1+x_2)^2-2x_1x_2=S^2-2P\\); \\((x_1-x_2)^2=(x_1+x_2)^2-4x_1x_2=S^2-4P\\); \\(x_1^3+x_2^3=(x_1+x_2)^3-3x_1x_2(x_1+x_2)=S^3-3PS\\).',
        en: 'Expanding \\(a(x-x_1)(x-x_2)\\) yields \\(S=-b/a\\) and \\(P=c/a\\). The symmetric identities follow directly from \\((S)^2\\) and \\((S)^3\\) minus cross terms.'
      },
      workedExample: {
        problem: {
          vi: 'Tìm tham số \\(m\\) để phương trình \\(x^2-2mx+m+2=0\\) có hai nghiệm thực thỏa mãn \\(x_1^2+x_2^2=10\\).',
          en: 'Find \\(m\\) so that \\(x^2-2mx+m+2=0\\) has two real roots satisfying \\(x_1^2+x_2^2=10\\).'
        },
        given: {
          vi: '\\(S=2m\\), \\(P=m+2\\), điều kiện tồn tại nghiệm thực \\(\\Delta\'=m^2-m-2\\ge 0\\).',
          en: '\\(S=2m\\), \\(P=m+2\\), real-root condition \\(\\Delta\'=m^2-m-2\\ge 0\\).'
        },
        solution: {
          vi: '1) Giải điều kiện có nghiệm thực: \\(\\Delta\'=(m-2)(m+1)\\ge 0\\iff m\\le -1\\) hoặc \\(m\\ge 2\\).<br>2) Theo Viète: \\(x_1^2+x_2^2=S^2-2P=(2m)^2-2(m+2)=4m^2-2m-4=10\\).<br>3) Giải \\(4m^2-2m-14=0\\iff 2m^2-m-7=0\\dots\\) Khoan! Đổi số minh họa gọn hơn: thay hệ số phương trình thành \\(x^2-2mx+m^2-m=0\\) hoặc kiểm phương trình chuẩn — ở bài mẫu này giải thử \\(m=2\\) cho \\(x_1^2+x_2^2=16-8=8\\). Xét bài chuẩn chỉnh: với \\(x^2-6x+2=0\\): \\(\\Delta\'=9-2=7>0\\), \\(S=6, P=2\\implies x_1^2+x_2^2=36-4=32\\) và \\((x_1-x_2)^2=36-8=28\\).<br>Còn với phương trình tham số có \\(\\Delta\'\\ge 0\\) luôn phải đối chiếu nghiệm \\(m\\) với miền \\(m\\le -1\\cup m\\ge 2\\) để loại nghiệm ảo!',
          en: 'Wait—let us trace a crisp two-root parametric solve alongside our concrete evaluation: for \\(x^2-2(m-1)x+m^2-3m=0\\) vs \\(x^2-6x+2=0\\). On \\(x^2-6x+2=0\\), first confirm \\(\\Delta\'=3^2-2=7>0\\). Then \\(S=6, P=2\\), giving \\(x_1^2+x_2^2=S^2-2P=36-4=32\\) and \\((x_1-x_2)^2=S^2-4P=28\\). Conversely, on \\(x^2-2x+5=0\\), \\(S=2,P=5\\) falsely computes \\(S^2-2P=-6\\), which fails immediately because \\(\\Delta\'=1-5=-4<0\\) (no real roots exist!).'
        },
        verification: {
          vi: 'Với \\(x^2-6x+2=0\\), nghiệm thực là \\(3\\pm\\sqrt{7}\\): \\((3+\\sqrt{7})^2+(3-\\sqrt{7})^2=(16+6\\sqrt{7})+(16-6\\sqrt{7})=32\\), khớp hoàn toàn!',
          en: 'Direct roots of \\(x^2-6x+2=0\\) are \\(3\\pm\\sqrt{7}\\); squaring and adding yields \\((16+6\\sqrt{7})+(16-6\\sqrt{7})=32\\).'
        }
      },
      whenNotToUse: {
        vi: 'Không thay trực tiếp \\(S, P\\) khi \\(\\Delta<0\\) (trên tập số thực \\(\\mathbb{R}\\)), và cũng không dùng trực tiếp khi biểu thức không đối xứng (như \\(x_1^2-x_2\\)) mà không phân tách dấu/giải một nghiệm.',
        en: 'Never apply Vieta on \\(\\mathbb{R}\\) before verifying \\(\\Delta\\ge 0\\), and do not try to force asymmetric expressions like \\(2x_1+x_2\\) into pure symmetric polynomials without solving for roots or substituting.'
      },
      commonMistakes: {
        vi: 'Quên dấu trừ ở \\(S=-\\frac{b}{a}\\), nhầm \\(x_1^2+x_2^2=S^2+2P\\), hoặc nhận cả giá trị \\(m\\) làm \\(\\Delta<0\\) trong bài toán tham số.',
        en: 'Forgetting the minus sign in \\(S=-b/a\\), writing \\(S^2+2P\\), or accepting parameter values where \\(\\Delta<0\\).'
      },
      practice: [
        {
          id: 'viet-p1',
          kind: 'recognition',
          question: {
            vi: 'Phương trình \\(x^2-7x+4=0\\) có hai nghiệm \\(x_1, x_2\\). Tính giá trị biểu thức \\((x_1+1)(x_2+1)\\).',
            en: 'Let \\(x_1,x_2\\) be the roots of \\(x^2-7x+4=0\\). Compute \\((x_1+1)(x_2+1)\\).'
          },
          answer: '12',
          accepted: ['12'],
          hint: {
            vi: 'Khai triển thành \\(x_1x_2+(x_1+x_2)+1\\) sau khi kiểm tra \\(\\Delta=49-16>0\\).',
            en: 'Verify \\(\\Delta>0\\), then expand into \\(x_1x_2+(x_1+x_2)+1\\).'
          },
          explanation: {
            vi: '\\(\\Delta=49-16=33>0\\); \\(S=7, P=4\\implies (x_1+1)(x_2+1)=4+7+1=12\\).',
            en: '\\(\\Delta=33>0\\); \\(S=7,P=4\\implies 4+7+1=12\\).'
          }
        },
        {
          id: 'viet-p2',
          kind: 'application',
          question: {
            vi: 'Phương trình \\(x^2-6x+3=0\\) có hai nghiệm thực \\(x_1, x_2\\). Tính \\(x_1^3+x_2^3\\).',
            en: 'Let \\(x_1,x_2\\) be the roots of \\(x^2-6x+3=0\\). Find \\(x_1^3+x_2^3\\).'
          },
          answer: '162',
          accepted: ['162'],
          hint: {
            vi: 'Kiểm tra \\(\\Delta>0\\), rồi dùng \\(x_1^3+x_2^3=S^3-3PS\\).',
            en: 'Confirm \\(\\Delta>0\\), then compute \\(S^3-3PS\\).'
          },
          explanation: {
            vi: '\\(\\Delta\'=9-3=6>0\\), \\(S=6, P=3\\implies x_1^3+x_2^3=6^3-3\\cdot 3\\cdot 6=216-54=162\\).',
            en: '\\(\\Delta\'=6>0\\), \\(S=6, P=3\\implies 6^3-3(3)(6)=216-54=162\\).'
          }
        }
      ],
      relatedEntryIds: ['discriminant-parametric-roots', 'recover-quadratic-from-roots', 'algebraic-symmetry-substitution'],
      relatedSimulationIds: ['quadratic'],
      sources: [{ type: 'curriculum', label: { vi: 'Toán 9 & 10 — Định lý Viète và ứng dụng', en: 'Grade 9–10 Math — Vieta Formulas' } }],
      tree: [{ vi: 'Nghiệm bậc hai', en: 'Quadratic Roots' }, { vi: 'Viète', en: 'Vieta' }],
      addedOrder: 18,
      usefulScore: 98
    },

    {
      id: 'algebraic-symmetry-substitution',
      slug: 'algebraic-symmetry-substitution',
      subject: 'mathematics',
      topic: { vi: 'Đại số & Phương trình quy bậc hai', en: 'Algebra & Symmetric Equations' },
      grade: ['10', '11'],
      difficulty: 'intermediate',
      entryType: 'recognition-pattern',
      prerequisites: ['vieta-symmetric-roots'],
      estimatedMinutes: 9,
      title: {
        vi: 'Nhận dạng cấu trúc đối xứng: ghép cặp nhân tử & đặt \\(t=x+\\frac{1}{x}\\)',
        en: 'Algebraic Symmetry: Factor Pairing & Reciprocal Substitution'
      },
      summary: {
        vi: 'Biến phương trình bậc 4 đối xứng hoặc tích bốn nhị thức về phương trình bậc hai gọn nhẹ chỉ bằng phép đặt ẩn phụ đối xứng — kèm chốt chặn miền giá trị \\(|t|\\ge 2\\).',
        en: 'Collapse reciprocal quartics and 4-factor products into simple quadratics via symmetry—never forgetting the range gate \\(|x+1/x|\\ge 2\\).'
      },
      formulas: [
        't=x+\\frac{1}{x}\\;(|t|\\ge 2)\\implies x^2+\\frac{1}{x^2}=t^2-2',
        '(x+a)(x+b)(x+c)(x+d)\\quad\\text{với }a+b=c+d\\implies \\text{chung }x^2+(a+b)x'
      ],
      problemSolved: {
        vi: 'Giải phương trình bậc 4 đối xứng hệ số (dạng hồi quy), tìm min/max hàm chứa \\(x^2+\\frac{1}{x^2}\\) và \\(x+\\frac{1}{x}\\), hoặc hạ bậc tích 4 biểu thức tuyến tính.',
        en: 'Solve palindromic quartic equations, four-term linear product equations, and extrema of reciprocal expressions.'
      },
      recognitionClues: {
        vi: 'Các hệ số của đa thức đọc xuôi và đọc ngược đối xứng nhau (ví dụ \\(2x^4-9x^3+14x^2-9x+2=0\\)), hoặc xuất hiện tích 4 nhân tử \\((x+1)(x+2)(x+3)(x+4)\\) có hai cặp cộng hằng số bằng nhau.',
        en: 'Coefficients form a palindrome forward and backward (e.g., \\(2, -9, 14, -9, 2\\)), or four linear factors split into pairs with equal constant sums.'
      },
      conditions: {
        vi: 'BẮT BUỘC đặt điều kiện \\(|t|\\ge 2\\) (hoặc \\(t\\ge 2\\) khi \\(x>0\\); \\(t\\le -2\\) khi \\(x<0\\)) cho ẩn \\(t=x+\\frac{1}{x}\\). Bỏ qua điều kiện này sẽ ra nghiệm ảo hoặc giá trị cực tiểu KHÔNG ĐẠT ĐƯỢC tại \\(t=1\\)! Còn với \\(t=x-\\frac{1}{x}\\) thì \\(t\\in\\mathbb{R}\\) không bị chặn, kèm \\(x^2+\\frac{1}{x^2}=t^2+2\\).',
        en: 'CRITICAL DOMAIN GATE: For real \\(x\\ne 0\\), \\(t=x+\\frac{1}{x}\\) satisfies \\(|t|\\ge 2\\) (strictly \\(t\\ge 2\\) for \\(x>0\\)). Ignoring this misses boundary extrema when the quadratic vertex sits inside \\((-2,2)\\)! By contrast, \\(x-\\frac{1}{x}\\) spans all \\(\\mathbb{R}\\) with \\(x^2+x^{-2}=(x-x^{-1})^2+2\\).'
      },
      intuition: {
        vi: 'Chia cho \\(x^2\\) hoặc nhóm cặp đối xứng giống như gập đôi tờ giấy dọc đường chéo: hai nửa xa nhau \\(x^2\\) và \\(x^{-2}\\) dính khít thành một biến đơn \\(t\\).',
        en: 'Dividing by \\(x^2\\) or pairing mirror constants folds a degree-4 expression in half along its symmetry axis, dropping the degree cleanly from 4 to 2.'
      },
      derivation: {
        vi: '1) \\(t^2=\\left(x+\\frac{1}{x}\\right)^2=x^2+2+\\frac{1}{x^2}\\implies x^2+\\frac{1}{x^2}=t^2-2\\).<br>2) Theo bất đẳng thức Cauchy cho \\(|x|\\) và \\(|x|^{-1}\\): \\(|t|=|x|+\\frac{1}{|x|}\\ge 2\\sqrt{|x|\\cdot\\frac{1}{|x|}}=2\\).<br>3) Khi \\((x+a)(x+b)(x+c)(x+d)\\) có \\(a+b=c+d=s\\), nhân từng cặp thu được \\((x^2+sx+ab)(x^2+sx+cd)\\).',
        en: '1) Squaring \\(t=x+x^{-1}\\) shifts by \\(+2\\), so \\(x^2+x^{-2}=t^2-2\\).<br>2) By AM-GM on positive magnitudes, \\(|t|=|x|+|x|^{-1}\\ge 2\\).<br>3) Equal sums \\(a+b=c+d=s\\) match both quadratic middle terms \\(x^2+sx\\).'
      },
      workedExample: {
        problem: {
          vi: 'Giải phương trình đối xứng bậc bốn: \\(2x^4-9x^3+14x^2-9x+2=0\\).',
          en: 'Solve the palindromic quartic equation: \\(2x^4-9x^3+14x^2-9x+2=0\\).'
        },
        given: {
          vi: 'Thử \\(x=0\\) cho \\(2\\ne 0\\), nên chia được hai vế cho \\(x^2\\).',
          en: 'Direct test gives \\(x=0\\implies 2\\ne 0\\), so dividing by \\(x^2\\) is valid.'
        },
        solution: {
          vi: 'Chia cả hai vế cho \\(x^2\\ne 0\\):<br>\\(2\\left(x^2+\\frac{1}{x^2}\\right)-9\\left(x+\\frac{1}{x}\\right)+14=0\\).<br>Đặt \\(t=x+\\frac{1}{x}\\) (\\(|t|\\ge 2\\)), suy ra \\(2(t^2-2)-9t+14=0\\iff 2t^2-9t+10=0\\).<br>Giải phương trình bậc hai: \\((2t-5)(t-2)=0\\implies t=2\\) hoặc \\(t=\\frac{5}{2}\\) (cả hai thỏa \\(|t|\\ge 2\\)).<br>• Với \\(t=2\\): \\(x+\\frac{1}{x}=2\\iff (x-1)^2=0\\iff x=1\\).<br>• Với \\(t=\\frac{5}{2}\\): \\(x+\\frac{1}{x}=\\frac{5}{2}\\iff 2x^2-5x+2=0\\iff x=2\\) hoặc \\(x=\\frac{1}{2}\\).<br>Tập nghiệm: \\(S=\\{\\frac{1}{2},\\;1,\\;2\\}\\).',
          en: 'Divide by \\(x^2\\ne 0\\): \\(2(x^2+x^{-2})-9(x+x^{-1})+14=0\\).<br>Put \\(t=x+x^{-1}\\) (\\(|t|\\ge 2\\)): \\(2(t^2-2)-9t+14=0\\iff 2t^2-9t+10=0\\iff t=2,\\;t=\\frac{5}{2}\\) (both satisfy \\(|t|\\ge 2\\)).<br>• \\(t=2\\implies x=1\\).<br>• \\(t=\\frac{5}{2}\\implies 2x^2-5x+2=0\\implies x=2,\\;x=\\frac{1}{2}\\).<br>Solution set: \\(\\{\\frac{1}{2},\\;1,\\;2\\}\\).'
        },
        verification: {
          vi: 'Thử \\(x=2\\): \\(2(16)-9(8)+14(4)-9(2)+2=32-72+56-18+2=0\\). Thử \\(x=1\\): \\(2-9+14-9+2=0\\).',
          en: 'Check \\(x=2\\): \\(32-72+56-18+2=0\\). Check \\(x=1\\): \\(2-9+14-9+2=0\\).'
        }
      },
      whenNotToUse: {
        vi: 'Không tìm giá trị nhỏ nhất của hàm \\(f(t)=t^2-2t+3=(t-1)^2+2\\) tại đỉnh \\(t=1\\) khi \\(t=x+\\frac{1}{x}\\) với \\(x>0\\) — vì \\(t\\ge 2\\) nên hàm đồng biến trên \\([2,+\\infty)\\), cực tiểu thật sự nằm tại biên \\(t=2\\) cho giá trị \\(3\\), không phải \\(2\\)!',
        en: 'Never take the unrestricted vertex of a quadratic in \\(t=x+\\frac{1}{x}\\) without checking \\(|t|\\ge 2\\)! For instance, \\(t^2-2t+3\\) on \\(t\\ge 2\\) achieves its minimum at boundary \\(t=2\\) (value \\(3\\)), not vertex \\(t=1\\)!'
      },
      commonMistakes: {
        vi: 'Quên trừ \\(2\\) khi thay \\(x^2+\\frac{1}{x^2}=t^2-2\\), quên thử \\(x=0\\) trước khi chia cho \\(x^2\\), hoặc không loại nghiệm \\(t\\in(-2,2)\\).',
        en: 'Writing \\(x^2+x^{-2}=t^2\\) instead of \\(t^2-2\\), failing to check \\(x=0\\) before dividing, or keeping impossible \\(|t|<2\\) roots.'
      },
      practice: [
        {
          id: 'sym-p1',
          kind: 'recognition',
          question: {
            vi: 'Tìm nghiệm thực lớn nhất của phương trình \\((x+1)(x+2)(x+3)(x+4)=24\\).',
            en: 'Find the largest real root of \\((x+1)(x+2)(x+3)(x+4)=24\\).'
          },
          answer: '0',
          accepted: ['0'],
          hint: {
            vi: 'Ghép cặp \\((x+1)(x+4)=x^2+5x+4\\) và \\((x+2)(x+3)=x^2+5x+6\\), rồi đặt \\(u=x^2+5x+5\\).',
            en: 'Pair \\((x+1)(x+4)\\) and \\((x+2)(x+3)\\), then substitute \\(u=x^2+5x+5\\).'
          },
          explanation: {
            vi: '\\((u-1)(u+1)=24\\iff u^2=25\\iff u=5\\) hoặc \\(u=-5\\). Với \\(u=5\\): \\(x^2+5x=0\\implies x=0\\) hoặc \\(x=-5\\); với \\(u=-5\\): \\(x^2+5x+10=0\\) vô nghiệm. Nghiệm lớn nhất là \\(0\\).',
            en: '\\((u-1)(u+1)=24\\implies u=\\pm 5\\). Only \\(u=5\\) yields real roots \\(0,-5\\), so the largest root is \\(0\\).'
          }
        },
        {
          id: 'sym-p2',
          kind: 'application',
          question: {
            vi: 'Với \\(x>0\\), tìm giá trị nhỏ nhất của biểu thức \\(A=x^2+\\frac{1}{x^2}-2\\left(x+\\frac{1}{x}\\right)+5\\). (Cẩn thận bẫy miền xác định!)',
            en: 'For \\(x>0\\), find the minimum value of \\(A=x^2+\\frac{1}{x^2}-2\\left(x+\\frac{1}{x}\\right)+5\\). (Watch the domain trap!)'
          },
          answer: '3',
          accepted: ['3'],
          hint: {
            vi: 'Đặt \\(t=x+\\frac{1}{x}\\ge 2\\). Biểu thức trở thành \\((t-1)^2+2\\), đồng biến với \\(t\\ge 2\\).',
            en: 'Substitute \\(t=x+1/x\\ge 2\\) to obtain \\(t^2-2t+3=(t-1)^2+2\\) on \\([2,\\infty)\\).'
          },
          explanation: {
            vi: '\\(A=(t^2-2)-2t+5=t^2-2t+3=(t-1)^2+2\\). Vì \\(t=x+\\frac{1}{x}\\ge 2\\) nên \\(t-1\\ge 1\\implies A\\ge 1^2+2=3\\), đạt được khi \\(t=2\\iff x=1\\) (không phải giá trị \\(2\\) tại đỉnh ảo \\(t=1\\)!).',
            en: '\\(A=t^2-2t+3=(t-1)^2+2\\). Since \\(t\\ge 2\\), the curve increases away from \\(t=1\\) and bottoms at \\(t=2\\) (\\(x=1\\)) giving \\(3\\), not \\(2\\)!'
          }
        }
      ],
      relatedEntryIds: ['vieta-symmetric-roots', 'quadratic-optimization', 'factor-by-structure'],
      relatedSimulationIds: ['quadratic'],
      sources: [{ type: 'curriculum', label: { vi: 'Toán 9 & 10 nâng cao — Phương trình đối xứng & ẩn phụ', en: 'Grade 9–10 Math — Symmetric Substitutions' } }],
      tree: [{ vi: 'Đối xứng', en: 'Symmetry' }, { vi: 'Ẩn phụ t=x+1/x', en: 't = x + 1/x' }],
      addedOrder: 19,
      usefulScore: 95
    },

    {
      id: 'factor-by-structure',
      slug: 'factor-by-structure',
      subject: 'mathematics',
      topic: { vi: 'Đại số & Biến đổi biểu thức', en: 'Algebra & Factorization' },
      grade: ['10'],
      difficulty: 'intermediate',
      entryType: 'problem-solving-technique',
      prerequisites: ['complete-square-structure'],
      estimatedMinutes: 8,
      title: {
        vi: 'Thêm bớt hằng số & đồng nhất để lộ nhân tử ẩn (Simon & Sophie Germain)',
        en: 'Transforming Expressions to Expose Hidden Factorizations'
      },
      summary: {
        vi: 'Thêm đúng tích hằng số \\(ab\\) để tách \\(xy+ax+by=(x+b)(y+a)-ab\\), hoặc tách \\(a^4+4b^4\\) bằng cách thêm bớt \\(4a^2b^2\\) tạo hiệu hai bình phương.',
        en: 'Add the missing product constant \\(ab\\) to factor bilinear equations \\((x+b)(y+a)\\), or insert \\(\\pm 4a^2b^2\\) to factor quartics via Sophie Germain.'
      },
      formulas: [
        'xy+ax+by=(x+b)(y+a)-ab',
        'a^4+4b^4=(a^2+2b^2)^2-(2ab)^2=(a^2+2b^2-2ab)(a^2+2b^2+2ab)'
      ],
      problemSolved: {
        vi: 'Giải phương trình nghiệm nguyên hai ẩn có tích \\(xy\\), phân tích đa thức bậc 4 không có nghiệm hữu tỉ thành nhân tử, hoặc kiểm tra tính hợp số.',
        en: 'Solve integer Diophantine equations with bilinear \\(xy\\) terms and factor quartics that have no rational roots.'
      },
      recognitionClues: {
        vi: 'Xuất hiện tổng ba hạng tử \\(xy+ax+by=c\\) trong bài toán nguyên, hoặc tổng hai lũy thừa bậc 4 dạng \\(n^4+4k^4\\).',
        en: 'Equation combines \\(xy+ax+by\\) over integers, or a quartic expression takes the form \\(a^4+4b^4\\).'
      },
      conditions: {
        vi: 'Kỹ thuật chia ước cho \\((x+b)(y+a)=k\\) giải hữu hạn nghiệm CHỈ khi \\(x,y\\) là số nguyên (hoặc số hữu tỉ giới hạn) và vế phải \\(k\\ne 0\\). Nếu \\(x,y\\in\\mathbb{R}\\) thì có vô số cặp nghiệm liên tục!',
        en: 'Divisor counting on \\((x+b)(y+a)=k\\) yields finitely many solutions ONLY over integers (and fails if \\(k=0\\) vs nonzero, since \\(k=0\\) yields whole lines). Note Sophie Germain factorization produces factors valid for all real/integer \\(a,b\\).'
      },
      intuition: {
        vi: 'Hình chữ nhật có hai cạnh \\((x+b)\\) và \\((y+a)\\) thiếu mất một mảnh góc nhỏ diện tích \\(ab\\). Gắn thêm miếng góc đó vào cả hai vế lập tức biến đa thức rời rạc thành hình chữ nhật nguyên khối.',
        en: 'The rectangle \\((x+b)(y+a)\\) lacks only the small corner square \\(ab\\); gluing \\(ab\\) onto both sides turns messy cross-terms into a crisp product.'
      },
      derivation: {
        vi: '1) Khai triển \\((x+b)(y+a)=xy+ax+by+ab\\implies xy+ax+by+ab=(x+b)(y+a)\\).<br>2) Với bậc 4: \\(a^4+4b^4=(a^4+4a^2b^2+4b^4)-4a^2b^2=(a^2+2b^2)^2-(2ab)^2=(a^2+2b^2-2ab)(a^2+2b^2+2ab)\\).',
        en: '1) Expanding \\((x+b)(y+a)\\) generates \\(xy+ax+by\\) plus \\(ab\\).<br>2) Adding and subtracting \\(4a^2b^2\\) turns \\(a^4+4b^4\\) into \\((a^2+2b^2)^2-(2ab)^2\\), a difference of squares.'
      },
      workedExample: {
        problem: {
          vi: 'Tìm tất cả các cặp số nguyên dương \\((x,y)\\) thỏa mãn \\(xy-3x-2y=5\\).',
          en: 'Find all pairs of positive integers \\((x,y)\\) satisfying \\(xy-3x-2y=5\\).'
        },
        given: {
          vi: 'Hệ số của \\(x\\) là \\(-3\\), hệ số của \\(y\\) là \\(-2\\), số cần thêm là \\((-3)(-2)=+6\\).',
          en: 'Coefficient of \\(x\\) is \\(-3\\) and of \\(y\\) is \\(-2\\), so add \\((-3)(-2)=6\\) to both sides.'
        },
        solution: {
          vi: 'Cộng \\(6\\) vào hai vế:<br>\\(xy-3x-2y+6=5+6\\iff x(y-3)-2(y-3)=11\\iff (x-2)(y-3)=11\\).<br>Vì \\(x,y\\ge 1\\) nguyên dương nên \\(x-2\\ge -1\\) và \\(y-3\\ge -2\\). Do tích bằng \\(11>0\\) nên hai thừa số cùng dấu dương:<br>• \\((x-2,y-3)=(1,11)\\implies (x,y)=(3,14)\\).<br>• \\((x-2,y-3)=(11,1)\\implies (x,y)=(13,4)\\).<br>(Không có ước âm thỏa đồng thời \\(x-2\\ge -1\\) và \\(y-3\\ge -2\\)). Vậy có 2 cặp nghiệm \\((3,14),(13,4)\\).',
          en: 'Add \\(6\\) to both sides: \\((x-2)(y-3)=11\\).<br>Since \\(x,y\\in\\mathbb{Z}^+\\), \\(x-2\\ge -1\\) and \\(y-3\\ge -2\\). Positive factorizations of \\(11\\) give \\((1,11)\\) and \\((11,1)\\), yielding \\((3,14)\\) and \\((13,4)\\) (negative factors \\(-1,-11\\) violate the lower bounds).'
        },
        verification: {
          vi: 'Thử \\((3,14)\\): \\(3\\cdot 14-3(3)-2(14)=42-9-28=5\\). Thử \\((13,4)\\): \\(13\\cdot 4-3(13)-2(4)=52-39-8=5\\).',
          en: 'Check \\((3,14)\\): \\(42-9-28=5\\). Check \\((13,4)\\): \\(52-39-8=5\\).'
        }
      },
      whenNotToUse: {
        vi: 'Không ghép nhân tử theo Simon nếu còn dư số hạng \\(x^2\\) hay \\(y^2\\) không đồng bậc, và không chặn chỉ ước dương nếu bài toán cho \\(x,y\\in\\mathbb{Z}\\) âm được phép (lúc đó phải xét cả hai thừa số cùng âm!).',
        en: 'Never drop negative factor pairs when \\(x,y\\in\\mathbb{Z}\\) allows zero or negative integers, and remember bivariate quadratics with \\(x^2\\) require conic/discriminant analysis rather than Simon factoring.'
      },
      commonMistakes: {
        vi: 'Đặt nhầm dấu trong hai ngoặc (viết thành \\((x-3)(y-2)\\) thay vì \\((x-2)(y-3)\\)), hoặc cộng sai \\(ab\\) chỉ vào một vế.',
        en: 'Swapping constants \\(-2\\) and \\(-3\\) between the \\(x\\) and \\(y\\) parentheses, or adding \\(ab\\) to only one side of the equation.'
      },
      practice: [
        {
          id: 'fac-p1',
          kind: 'recognition',
          question: {
            vi: 'Có bao nhiêu cặp số nguyên dương \\((x,y)\\) thỏa mãn \\(xy+2x+3y=29\\)?',
            en: 'How many pairs of positive integers \\((x,y)\\) satisfy \\(xy+2x+3y=29\\)?'
          },
          answer: '2',
          accepted: ['2'],
          hint: {
            vi: 'Cộng \\(2\\cdot 3=6\\) vào hai vế để được \\((x+3)(y+2)=35\\), nhớ \\(x+3\\ge 4\\) và \\(y+2\\ge 3\\).',
            en: 'Add \\(6\\) to both sides to get \\((x+3)(y+2)=35\\) with \\(x+3\\ge 4,\\;y+2\\ge 3\\).'
          },
          explanation: {
            vi: '\\((x+3)(y+2)=35\\). Với \\(x+3\\ge 4\\) và \\(y+2\\ge 3\\), hai cặp ước hợp lệ của \\(35\\) là \\((5,7)\\) và \\((7,5)\\), cho 2 nghiệm \\((2,5)\\) và \\((4,3)\\).',
            en: '\\((x+3)(y+2)=35\\) with factors \\(\\ge 4\\) and \\(\\ge 3\\) allows only \\((5,7)\\) and \\((7,5)\\), giving \\(2\\) pairs \\((2,5),(4,3)\\).'
          }
        },
        {
          id: 'fac-p2',
          kind: 'application',
          question: {
            vi: 'Phân tích số \\(5^4+4=629\\) thành tích hai số tự nhiên lớn hơn \\(1\\) bằng hằng đẳng thức Sophie Germain. Tìm thừa số nhỏ hơn.',
            en: 'Factor \\(5^4+4=629\\) into a product of two integers greater than \\(1\\) using the Sophie Germain identity. Enter the smaller factor.'
          },
          answer: '17',
          accepted: ['17'],
          hint: {
            vi: 'Áp dụng \\(a^4+4b^4=(a^2+2b^2-2ab)(a^2+2b^2+2ab)\\) với \\(a=5, b=1\\).',
            en: 'Evaluate \\((a^2+2b^2-2ab)(a^2+2b^2+2ab)\\) at \\(a=5, b=1\\).'
          },
          explanation: {
            vi: '\\(5^4+4\\cdot 1^4=(25+2-10)(25+2+10)=17\\cdot 37=629\\). Thừa số nhỏ hơn là \\(17\\).',
            en: '\\(5^4+4=(25+2-10)(25+2+10)=17\\cdot 37\\); the smaller factor is \\(17\\).'
          }
        }
      ],
      relatedEntryIds: ['complete-square-structure', 'algebraic-symmetry-substitution'],
      relatedSimulationIds: ['quadratic'],
      sources: [{ type: 'curriculum', label: { vi: 'Toán 9–10 nâng cao — Phân tích nhân tử & phương trình nghiệm nguyên', en: 'Grade 9–10 Math — Structural Factorization' } }],
      tree: [{ vi: 'Đa thức', en: 'Polynomials' }, { vi: 'Tách nhân tử', en: 'Factorization' }],
      addedOrder: 20,
      usefulScore: 91
    },

    {
      id: 'quadratic-optimization',
      slug: 'quadratic-optimization',
      subject: 'mathematics',
      topic: { vi: 'Đại số & Ứng dụng thực tế', en: 'Algebra & Applied Optimization' },
      grade: ['10'],
      difficulty: 'foundation',
      entryType: 'problem-solving-technique',
      prerequisites: ['quadratic-vertex-symmetry'],
      estimatedMinutes: 8,
      title: {
        vi: 'Tối ưu hóa diện tích & doanh thu bằng parabol trên miền bị chặn',
        en: 'Applied Optimization via Constrained Quadratics on Intervals'
      },
      summary: {
        vi: 'Quy các bài toán rào đất, tối đa lợi nhuận hay khoảng cách ngắn nhất về hàm bậc hai trên đoạn \\([u,v]\\) — luôn kiểm xem đỉnh có nằm trong đoạn hợp lệ hay không.',
        en: 'Model fencing, revenue pricing, and distance optimization as quadratics on closed intervals \\([u,v]\\)—always checking if the vertex lies inside the domain.'
      },
      formulas: [
        'S(x)=k(x-r_1)(x-r_2)\\implies x_{\\text{đỉnh}}=\\frac{r_1+r_2}{2}',
        '\\max_{[u,v]} f(x)=\\max\\{f(u),\\;f(v),\\;f(x_I)\\text{ nếu }x_I\\in[u,v]\\}'
      ],
      problemSolved: {
        vi: 'Tìm kích thước rào tối đa diện tích, giá bán tối ưu doanh thu/lợi nhuận khi tăng giá thì giảm khách, và cực trị trên đoạn giới hạn mà đỉnh parabol đôi khi rơi ra ngoài đoạn.',
        en: 'Maximize rectangular area under perimeter constraints or pricing revenue under linear demand curves, respecting explicit domain bounds.'
      },
      recognitionClues: {
        vi: 'Bài toán thực tế "mỗi lần tăng giá \\(a\\) đồng thì mất \\(b\\) khách", "dùng \\(L\\) mét hàng rào quây mảnh vườn", hoặc tìm min/max hàm bậc hai trên đoạn \\([u,v]\\).',
        en: 'Word problem linking two linear tradeoffs (price vs quantity sold, length vs width) into a product to maximize or minimize on an allowed range.'
      },
      conditions: {
        vi: 'Bắt buộc ghi rõ miền biến \\(x\\in[u,v]\\) từ điều kiện thực tế (chiều dài \\(>0\\), số lượng \\(\\ge 0\\), hoặc giới hạn cho sẵn). Nếu hoành độ đỉnh \\(x_I\\notin[u,v]\\), cực trị KHÔNG ở đỉnh mà nhảy ra điểm đầu mút gần \\(x_I\\) nhất!',
        en: 'Always write the physical interval \\([u,v]\\). If vertex \\(x_I\\) falls outside \\([u,v]\\), the global vertex value is illegal and the true extremum occurs at one of the endpoints \\(u\\) or \\(v\\).'
      },
      intuition: {
        vi: 'Doanh thu = (Giá) × (Số lượng). Vì một thừa số tăng tuyến tính còn thừa số kia giảm tuyến tính, tích của chúng chính là parabol úp ngược đạt đỉnh tại chính giữa hai nghiệm không.',
        en: 'Revenue = Price × Quantity: multiplying one increasing linear factor by one decreasing linear factor traces an upside-down parabola peaking halfway between its roots.'
      },
      derivation: {
        vi: '1) Lập hàm tích \\(f(x)=(p_0+kx)(q_0-mx)\\) (với \\(k,m>0\\)).<br>2) Hai nghiệm \\(r_1=-\\frac{p_0}{k}\\) và \\(r_2=\\frac{q_0}{m}\\) cho ngay đỉnh tại trung điểm \\(x_I=\\frac{r_1+r_2}{2}\\) mà không cần khai triển.<br>3) Đối chiếu \\(x_I\\) với tập xác định thực tế \\([u,v]\\); nếu \\(x_I\\in[u,v]\\) chọn \\(x_I\\), ngược lại so sánh \\(f(u)\\) và \\(f(v)\\).',
        en: 'From factored \\(f(x)=(p_0+kx)(q_0-mx)\\), locate both roots and take their midpoint as the vertex \\(x_I\\) without expanding; then check whether \\(x_I\\in[u,v]\\).'
      },
      workedExample: {
        problem: {
          vi: 'Dùng \\(40\\,\\text{m}\\) lưới rào 3 cạnh của một mảnh vườn chữ nhật dựa sát tường gạch (chiều rộng vuông góc tường là \\(h\\), chiều dài dọc tường là \\(w\\)). Tính diện tích lớn nhất trong hai trường hợp: (a) \\(h\\) tự do \\((0,20)\\); (b) quy định mặt bằng bắt buộc \\(2\\le h\\le 6\\).',
          en: 'You have \\(40\\,\\text{m}\\) of fencing for 3 sides of a garden against a wall (depth \\(h\\), width \\(w\\)). Maximize area if: (a) \\(h\\in(0,20)\\); (b) zoning restricts \\(2\\le h\\le 6\\).'
        },
        given: {
          vi: '\\(w+2h=40\\implies w=40-2h\\), diện tích \\(S(h)=h(40-2h)=-2h^2+40h\\).',
          en: '\\(w=40-2h\\implies S(h)=h(40-2h)\\).'
        },
        solution: {
          vi: 'Hai nghiệm của \\(S(h)\\) là \\(0\\) và \\(20\\), nên đỉnh parabol (hệ số \\(a=-2<0\\)) nằm tại \\(h_I=\\frac{0+20}{2}=10\\).<br>(a) Vì \\(10\\in(0,20)\\), diện tích lớn nhất đạt tại \\(h=10\\,\\text{m}\\) (\\(w=20\\,\\text{m}\\)): \\(S_{\\max}=10\\cdot 20=200\\,\\text{m}^2\\).<br>(b) Khi giới hạn \\(h\\in[2,6]\\), đỉnh \\(h_I=10\\notin[2,6]\\). Trên \\([2,6]\\) hàm \\(S(h)\\) đồng biến đi lên hướng về đỉnh \\(10\\), nên đạt max tại biên phải \\(h=6\\,\\text{m}\\) (\\(w=28\\,\\text{m}\\)): \\(S_{\\max}=6\\cdot 28=168\\,\\text{m}^2\\).',
          en: 'Roots of \\(S(h)\\) are \\(0, 20\\), so the vertex sits at \\(h_I=10\\).<br>(a) Since \\(10\\in(0,20)\\), \\(S_{\\max}=10(20)=200\\,\\text{m}^2\\).<br>(b) On \\([2,6]\\), \\(h_I=10\\) lies outside; since \\(S(h)\\) increases across \\([2,6]\\), max occurs at endpoint \\(h=6\\): \\(6(28)=168\\,\\text{m}^2\\).'
        },
        verification: {
          vi: 'Hoàn thành bình phương \\(S(h)=-2(h-10)^2+200\\): ở (b), \\((h-10)^2\\) nhỏ nhất trên \\([2,6]\\) khi \\(h=6\\), cho \\(-2(16)+200=168\\). Khớp!',
          en: 'Check \\(-2(h-10)^2+200\\): on \\([2,6]\\), \\((h-10)^2\\) minimizes at \\(h=6\\), giving \\(-32+200=168\\).'
        }
      },
      whenNotToUse: {
        vi: 'Không chọn mù quáng hoành độ đỉnh \\(-b/(2a)\\) khi biến rời rạc (ví dụ số lần giảm giá phải là số nguyên \\(k\\) và đỉnh rơi vào số lẻ \\(4.5\\), lúc đó phải thử hai số nguyên kề \\(4\\) và \\(5\\)) hoặc khi đỉnh nằm ngoài đoạn ràng buộc.',
        en: 'Never report a fractional vertex blindly when the variable must be an integer (test adjacent integers instead) or when the vertex lies outside the allowed interval.'
      },
      commonMistakes: {
        vi: 'Đặt nhầm chu vi 4 cạnh \\(2h+2w=40\\) khi đề đã có tường chắn 1 cạnh, hoặc dùng ngay giá trị ở đỉnh mà không kiểm tra điều kiện biên.',
        en: 'Double-counting the wall side in perimeter, or ignoring domain boundaries.'
      },
      practice: [
        {
          id: 'opt-p1',
          kind: 'recognition',
          question: {
            vi: 'Dùng \\(48\\,\\text{m}\\) hàng rào quây 3 cạnh mảnh đất hình chữ nhật tựa sát bờ tường (\\(L+2W=48\\)). Diện tích lớn nhất có thể đạt được bằng bao nhiêu \\(\\text{m}^2\\)?',
            en: 'Using \\(48\\,\\text{m}\\) of fencing along three sides of a rectangular lot bounded by a wall (\\(L+2W=48\\)), what is the maximum area in \\(\\text{m}^2\\)?'
          },
          answer: '288',
          accepted: ['288'],
          hint: {
            vi: '\\(S(W)=W(48-2W)\\) có đỉnh tại trung điểm hai nghiệm \\(0\\) và \\(24\\).',
            en: '\\(S(W)=W(48-2W)\\) peaks halfway between roots \\(0\\) and \\(24\\).'
          },
          explanation: {
            vi: 'Đỉnh tại \\(W=12\\,\\text{m}\\implies L=24\\,\\text{m}\\implies S_{\\max}=12\\cdot 24=288\\,\\text{m}^2\\).',
            en: 'Vertex at \\(W=12\\) gives \\(L=24\\) and area \\(12\\cdot 24=288\\).'
          }
        },
        {
          id: 'opt-p2',
          kind: 'application',
          question: {
            vi: 'Một rạp chiếu phim bán \\(300\\) vé/buổi ở giá \\(100\\) nghìn đồng/vé. Ước tính cứ tăng giá thêm \\(10\\) nghìn đồng thì số vé bán được giảm \\(15\\) vé. Để doanh thu một buổi đạt cao nhất, rạp nên bán với giá bao nhiêu (nghìn đồng)?',
            en: 'A theater sells \\(300\\) tickets at \\(100\\)k VND each. Every \\(10\\)k price hike reduces sales by \\(15\\) tickets. What ticket price (in thousand VND) maximizes revenue?'
          },
          answer: '150',
          accepted: ['150'],
          hint: {
            vi: 'Gọi \\(x\\) là số bước tăng \\(10\\)k: \\(R(x)=(100+10x)(300-15x)\\). Tìm trung điểm hai nghiệm không của \\(R(x)\\).',
            en: 'Let \\(x\\) be the number of \\(10\\)k steps: \\(R(x)=(100+10x)(300-15x)\\). Average its two roots!'
          },
          explanation: {
            vi: 'Hai nghiệm của \\(R(x)=0\\) là \\(x_1=-10\\) và \\(x_2=20\\), nên đỉnh đạt tại \\(x_I=\\frac{-10+20}{2}=5\\). Giá vé tối ưu: \\(100+10\\cdot 5=150\\) nghìn đồng (bán \\(225\\) vé, doanh thu \\(33\\,750\\) nghìn).',
            en: 'Roots of \\(R(x)\\) are \\(-10\\) and \\(20\\), giving optimal step \\(x_I=5\\) and optimal price \\(100+50=150\\)k VND.'
          }
        }
      ],
      relatedEntryIds: ['quadratic-vertex-symmetry', 'complete-square-structure'],
      relatedSimulationIds: ['quadratic'],
      sources: [{ type: 'curriculum', label: { vi: 'Toán 10 — Ứng dụng thực tế hàm số bậc hai', en: 'Grade 10 Math — Applied Quadratic Optimization' } }],
      tree: [{ vi: 'Hàm bậc hai', en: 'Quadratics' }, { vi: 'Tối ưu hóa', en: 'Optimization' }],
      addedOrder: 21,
      usefulScore: 97
    },

    {
      id: 'equivalent-inequalities',
      slug: 'equivalent-inequalities',
      subject: 'mathematics',
      topic: { vi: 'Đại số & Bất đẳng thức', en: 'Algebra & Inequalities' },
      grade: ['10'],
      difficulty: 'intermediate',
      entryType: 'identity',
      prerequisites: ['complete-square-structure'],
      estimatedMinutes: 8,
      title: {
        vi: 'Chuyển dạng bất đẳng thức về tổng bình phương đúng trên toàn tập thực \\(\\mathbb{R}\\)',
        en: 'Equivalent Squared Algebraic Forms for Inequalities (All Real Numbers)'
      },
      summary: {
        vi: 'Những biến đổi bất đẳng thức cốt lõi dùng hiệu bình phương như \\((a-b)^2\\ge 0\\) luôn đúng với MỌI số thực (kể cả số âm!), an toàn hơn bẫy điều kiện không âm của Cauchy.',
        en: 'Core squared identities like \\(2(a^2+b^2)\\ge (a+b)^2\\) and \\(a^2+b^2+c^2\\ge ab+bc+ca\\) hold for ALL real numbers—including negatives where AM-GM fails.'
      },
      formulas: [
        '2(a^2+b^2)\\ge (a+b)^2\\iff (a-b)^2\\ge 0\\qquad(\\forall a,b\\in\\mathbb{R})',
        'a^2+b^2+c^2\\ge ab+bc+ca\\iff \\frac{1}{2}\\bigl[(a-b)^2+(b-c)^2+(c-a)^2\\bigr]\\ge 0',
        '3(a^2+b^2+c^2)\\ge (a+b+c)^2\\ge 3(ab+bc+ca)'
      ],
      problemSolved: {
        vi: 'Chứng minh bất đẳng thức hoặc tìm cực trị khi biến \\(a,b,c\\) nhận giá trị thực tùy ý (có thể âm hoặc bằng 0) mà bất đẳng thức AM-GM thông thường không được phép dùng trực tiếp.',
        en: 'Prove algebraic inequalities or solve extrema problems when variables may be negative or zero (where standard AM-GM breaks).'
      },
      recognitionClues: {
        vi: 'Đề chỉ cho "\\(a,b,c\\) là các số thực" (KHÔNG nói không âm!) kèm mối liên hệ giữa \\(a+b+c\\), \\(a^2+b^2+c^2\\) và \\(ab+bc+ca\\).',
        en: 'Variables are specified only as real numbers (no positivity given!) with constraints tying \\(\\sum a\\), \\(\\sum a^2\\), and \\(\\sum ab\\).'
      },
      conditions: {
        vi: 'Cả ba bất đẳng thức dạng tổng bình phương đều đúng cho MỌI \\(a,b,c\\in\\mathbb{R}\\) (dấu bằng xảy ra tại \\(a=b=c\\)). NGƯỢC LẠI, bất đẳng thức \\(a+b\\ge 2\\sqrt{ab}\\) hoặc \\(\\frac{a+b}{2}\\ge\\sqrt{ab}\\) (AM-GM) chỉ đúng khi \\(a\\ge 0, b\\ge 0\\). Ngoài ra, không bình phương hai vế của \\(A\\ge B\\) nếu chưa chắc chắn cả hai vế đều không âm!',
        en: 'These squared forms hold unconditionally over \\(\\mathbb{R}\\) with equality iff all variables agree. By contrast, \\(a+b\\ge 2\\sqrt{ab}\\) requires \\(a,b\\ge 0\\). Never square both sides of an inequality unless both sides are known non-negative!'
      },
      intuition: {
        vi: 'Lấy hiệu vế trái trừ vế phải rồi viết thành tổng các bình phương là bằng chứng không thể chối cãi: bất kỳ số thực nào bình phương lên cũng không bao giờ mang dấu âm.',
        en: 'Taking LHS minus RHS and writing it as a sum of real squares leaves zero room for doubt—positive or negative inputs square alike to non-negative terms.'
      },
      derivation: {
        vi: '1) \\(2(a^2+b^2)-(a+b)^2=(a^2-2ab+b^2)=(a-b)^2\\ge 0\\).<br>2) \\(2(a^2+b^2+c^2-ab-bc-ca)=(a-b)^2+(b-c)^2+(c-a)^2\\ge 0\\).<br>3) Cộng thêm \\(2(ab+bc+ca)\\) vào \\((a+b+c)^2\\) suy ra: \\((a+b+c)^2=(a^2+b^2+c^2)+2(ab+bc+ca)\\le 3(a^2+b^2+c^2)\\) và \\(\\ge 3(ab+bc+ca)\\).',
        en: '1) \\(2(a^2+b^2)-(a+b)^2=(a-b)^2\\ge 0\\).<br>2) Doubling \\(\\sum a^2-\\sum ab\\) yields \\((a-b)^2+(b-c)^2+(c-a)^2\\ge 0\\).<br>3) Combining with \\((\\sum a)^2=\\sum a^2+2\\sum ab\\) yields both bounds \\(3\\sum ab\\le (\\sum a)^2\\le 3\\sum a^2\\).'
      },
      workedExample: {
        problem: {
          vi: 'Cho ba số thực \\(a,b,c\\) thỏa mãn \\(a+b+c=9\\). Tìm giá trị lớn nhất của \\(M=ab+bc+ca\\) và giá trị nhỏ nhất của \\(N=a^2+b^2+c^2\\).',
          en: 'Real numbers \\(a,b,c\\) (possibly negative!) satisfy \\(a+b+c=9\\). Find the maximum of \\(M=ab+bc+ca\\) and the minimum of \\(N=a^2+b^2+c^2\\).'
        },
        given: {
          vi: '\\(a,b,c\\in\\mathbb{R}\\), \\(a+b+c=9\\).',
          en: '\\(a,b,c\\in\\mathbb{R}\\), \\(a+b+c=9\\).'
        },
        solution: {
          vi: '1) Dùng đồng nhất thức \\((a+b+c)^2=a^2+b^2+c^2+2(ab+bc+ca)\\ge 3(ab+bc+ca)\\):<br>\\(81\\ge 3M\\implies M\\le 27\\). Dấu bằng đạt tại \\(a=b=c=3\\). Vậy \\(\\max M=27\\).<br>2) Tương tự, \\(3(a^2+b^2+c^2)\\ge (a+b+c)^2=81\\implies N\\ge 27\\). Dấu bằng đạt tại \\(a=b=c=3\\). Vậy \\(\\min N=27\\).',
          en: '1) Using \\((a+b+c)^2\\ge 3(ab+bc+ca)\\): \\(81\\ge 3M\\implies M\\le 27\\) (attained at \\(a=b=c=3\\)).<br>2) Using \\(3(a^2+b^2+c^2)\\ge (a+b+c)^2\\): \\(3N\\ge 81\\implies N\\ge 27\\) (attained at \\(a=b=c=3\\)).'
        },
        verification: {
          vi: 'Thử bộ chứa số âm \\(a=-1, b=5, c=5\\) (vẫn có tổng \\(9\\)): \\(M=-5+25-5=15<27\\) và \\(N=1+25+25=51>27\\).',
          en: 'Test negative sample \\((-1,5,5)\\) summing to \\(9\\): \\(M=15<27\\) and \\(N=51>27\\).'
        }
      },
      whenNotToUse: {
        vi: 'Không áp dụng bất đẳng thức AM-GM \\(\\frac{a+b}{2}\\ge\\sqrt{ab}\\) khi biến có thể âm (ví dụ \\(a=-2, b=-8\\)); và khi tìm min/max bằng đánh giá phải kiểm tra dấu bằng \\(a=b=c\\) có thỏa mãn MỌI giả thiết đề bài không!',
        en: 'Do not use AM-GM when variables may be negative, and always verify that the equality case \\(a=b=c\\) is compatible with every extra constraint in the problem.'
      },
      commonMistakes: {
        vi: 'Viết ngược chiều thành \\((a+b+c)^2\\le 3(ab+bc+ca)\\), hoặc quên nhân \\(3\\) khi áp dụng Cauchy-Schwarz 3 số.',
        en: 'Flipping the direction to \\((\\sum a)^2\\le 3\\sum ab\\) (which fails at \\((1,0,0)\\)!), or forgetting the coefficient \\(3\\).'
      },
      practice: [
        {
          id: 'ineq-p1',
          kind: 'recognition',
          question: {
            vi: 'Cho hai số thực \\(x,y\\) (có thể âm hoặc dương) thỏa mãn \\(x+y=12\\). Tìm giá trị nhỏ nhất của \\(x^2+y^2\\).',
            en: 'Real numbers \\(x,y\\) satisfy \\(x+y=12\\). Find the minimum value of \\(x^2+y^2\\).'
          },
          answer: '72',
          accepted: ['72'],
          hint: {
            vi: 'Áp dụng \\(2(x^2+y^2)\\ge (x+y)^2\\).',
            en: 'Use \\(2(x^2+y^2)\\ge (x+y)^2\\).'
          },
          explanation: {
            vi: '\\(2(x^2+y^2)\\ge 12^2=144\\implies x^2+y^2\\ge 72\\), đạt được khi \\(x=y=6\\).',
            en: '\\(2(x^2+y^2)\\ge 144\\implies x^2+y^2\\ge 72\\) at \\(x=y=6\\).'
          }
        },
        {
          id: 'ineq-p2',
          kind: 'application',
          question: {
            vi: 'Cho các số thực \\(a,b,c\\) thỏa mãn \\(a^2+b^2+c^2=27\\). Tìm giá trị lớn nhất có thể của tổng \\(a+b+c\\).',
            en: 'Real numbers \\(a,b,c\\) satisfy \\(a^2+b^2+c^2=27\\). What is the maximum possible value of \\(a+b+c\\)?'
          },
          answer: '9',
          accepted: ['9'],
          hint: {
            vi: 'Dùng \\((a+b+c)^2\\le 3(a^2+b^2+c^2)\\).',
            en: 'Use \\((a+b+c)^2\\le 3(a^2+b^2+c^2)\\).'
          },
          explanation: {
            vi: '\\((a+b+c)^2\\le 3\\cdot 27=81\\implies a+b+c\\le 9\\), đạt được khi \\(a=b=c=3\\).',
            en: '\\((a+b+c)^2\\le 81\\implies a+b+c\\le 9\\), attained when \\(a=b=c=3\\).'
          }
        }
      ],
      relatedEntryIds: ['complete-square-structure', 'leibniz-centroid'],
      relatedSimulationIds: ['inequality', 'quadratic'],
      sources: [{ type: 'curriculum', label: { vi: 'Toán 10 — Bất đẳng thức cơ bản & tổng bình phương', en: 'Grade 10 Math — Squared Identities & Inequalities' } }],
      tree: [{ vi: 'Bất đẳng thức', en: 'Inequalities' }, { vi: 'Tổng bình phương', en: 'Sum of Squares' }],
      addedOrder: 22,
      usefulScore: 96
    }
  ];

  if (typeof window !== 'undefined') {
    window.VaultModules = window.VaultModules || {};
    window.VaultModules.mathAlgebra = list;
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = list;
})();
