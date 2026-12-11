// Verified Mathematics entries — Geometry & Coordinate (9) + Probability & Stats (5) + Percentage & Scaling (4) = 18 entries
(function () {
  var list = [
    // --- 4.3 GEOMETRY & COORDINATE METHODS (9) ---
    {
      id: 'geom-midpoint-midline',
      slug: 'geom-midpoint-midline',
      subject: 'mathematics',
      topic: { vi: 'Hình học phẳng & Tọa độ', en: 'Geometry & Coordinates' },
      grade: ['8', '10'],
      difficulty: 'foundation',
      entryType: 'identity',
      prerequisites: ['triangle-midline'],
      estimatedMinutes: 7,
      title: {
        vi: 'Đường trung bình & hình bình hành Varignon bên trong mọi tứ giác',
        en: 'Midpoint Midline & Varignon Parallelogram Inside Any Quadrilateral'
      },
      summary: {
        vi: 'Nối 4 trung điểm các cạnh của MỌI tứ giác luôn tạo ra một hình bình hành (Varignon) có cạnh song song bằng nửa hai đường chéo và diện tích đúng bằng nửa tứ giác gốc.',
        en: 'Joining the four edge midpoints of ANY quadrilateral always forms a parallelogram whose sides halve the diagonals and whose area is exactly half the original area.'
      },
      formulas: [
        'MN\\parallel BC,\\;MN=\\frac{1}{2}BC\\qquad(\\text{với }M,N\\text{ trung điểm }AB,AC)',
        'MNPQ\\text{ là hình bình hành với }S_{MNPQ}=\\frac{1}{2}S_{ABCD}'
      ],
      problemSolved: {
        vi: 'Tính chu vi, góc, hoặc diện tích hình tạo bởi trung điểm bốn cạnh tứ giác, và chứng minh tính vuông/bằng nhau của đường chéo qua hình thoi/chữ nhật trung điểm.',
        en: 'Determine the type, perimeter, or area of a midpoint quadrilateral immediately from diagonal lengths and intersection angles.'
      },
      recognitionClues: {
        vi: 'Đề cho một tứ giác tùy ý \\(ABCD\\) cùng trung điểm các cạnh liên tiếp \\(M,N,P,Q\\) rồi hỏi độ dài, góc hoặc diện tích \\(MNPQ\\) dựa trên hai đường chéo \\(AC, BD\\).',
        en: 'An arbitrary quadrilateral has midpoints \\(M,N,P,Q\\) marked on consecutive sides alongside known diagonals \\(AC, BD\\).'
      },
      conditions: {
        vi: 'Hai trung điểm phải nối hai cạnh KỀ NHAU của tứ giác mới tạo đường trung bình theo đường chéo. Riêng định lý \\(S_{MNPQ}=\\frac{1}{2}S_{ABCD}\\) đúng với tứ giác lồi (hoặc tứ giác đơn không tự cắt; với tứ giác tự cắt cần lấy diện tích đại số). Hình bình hành Varignon trở thành hình chữ nhật khi \\(AC\\perp BD\\), và thành hình thoi khi \\(AC=BD\\).',
        en: 'Varignon parallelogram always holds (even for non-convex or skew quadrilaterals); \\(S_{MNPQ}=\\frac{1}{2}S_{ABCD}\\) holds for simple non-self-intersecting quadrilaterals. It specializes to a rectangle iff \\(AC\\perp BD\\), and a rhombus iff \\(AC=BD\\).'
      },
      intuition: {
        vi: 'Đường chéo \\(AC\\) chia tứ giác thành hai tam giác chung đáy \\(AC\\). Đường trung bình ở hai bên giống như hai thanh ray cùng chạy song song và bằng đúng một nửa thanh \\(AC\\), ép hình giữa thành hình bình hành.',
        en: 'Diagonal \\(AC\\) splits \\(ABCD\\) into two triangles sharing base \\(AC\\); the midlines on both sides run parallel to \\(AC\\) at half its length, locking in opposite parallel equal sides.'
      },
      derivation: {
        vi: '1) Trong \\(\\triangle ABC\\): \\(MN\\parallel AC,\\;MN=\\frac{1}{2}AC\\). Trong \\(\\triangle ADC\\): \\(PQ\\parallel AC,\\;PQ=\\frac{1}{2}AC\\). Suy ra \\(MN\\parallel PQ\\) và \\(MN=PQ\\implies MNPQ\\) là hình bình hành.<br>2) Diện tích góc: \\(S_{MBN}=\\frac{1}{4}S_{ABC}\\) và \\(S_{PDQ}=\\frac{1}{4}S_{ADC}\\implies S_{MBN}+S_{PDQ}=\\frac{1}{4}S_{ABCD}\\). Tương tự hai góc kia tổng bằng \\(\\frac{1}{4}S_{ABCD}\\). Trừ khỏi \\(S_{ABCD}\\) còn lại đúng \\(\\frac{1}{2}S_{ABCD}\\).',
        en: '1) Midlines in \\(\\triangle ABC\\) and \\(\\triangle ADC\\) show \\(MN\\parallel PQ\\) and \\(MN=PQ=\\frac{1}{2}AC\\), proving parallelogram \\(MNPQ\\).<br>2) Each corner triangle is \\(\\frac{1}{4}\\) of its diagonal half-triangle, so opposite corner pairs sum to \\(\\frac{1}{4}+\\frac{1}{4}=\\frac{1}{2}\\) of \\(S_{ABCD}\\), leaving \\(\\frac{1}{2}S_{ABCD}\\) inside.'
      },
      workedExample: {
        problem: {
          vi: 'Cho tứ giác lồi \\(ABCD\\) có hai đường chéo vuông góc nhau, \\(AC=12\\) và \\(BD=16\\). Gọi \\(M,N,P,Q\\) lần lượt là trung điểm \\(AB, BC, CD, DA\\). Xác định dạng, diện tích và độ dài đường chéo của \\(MNPQ\\).',
          en: 'Convex quadrilateral \\(ABCD\\) has perpendicular diagonals \\(AC=12\\) and \\(BD=16\\). Let \\(M,N,P,Q\\) be the midpoints of consecutive sides. Classify \\(MNPQ\\) and find its area and diagonals.'
        },
        given: {
          vi: '\\(AC=12\\), \\(BD=16\\), \\(AC\\perp BD\\).',
          en: '\\(AC=12\\), \\(BD=16\\), \\(AC\\perp BD\\).'
        },
        solution: {
          vi: '1) Vì \\(MN\\parallel AC\\) và \\(NP\\parallel BD\\) mà \\(AC\\perp BD\\) nên \\(MN\\perp NP\\implies MNPQ\\) là hình chữ nhật.<br>2) Kích thước các cạnh: \\(MN=\\frac{AC}{2}=6\\), \\(NP=\\frac{BD}{2}=8\\).<br>3) Diện tích \\(S_{MNPQ}=6\\cdot 8=48\\) (khớp đúng \\(\\frac{1}{2}S_{ABCD}=\\frac{1}{2}\\cdot\\frac{12\\cdot 16}{2}=48\\)). Đường chéo hình chữ nhật: \\(MP=\\sqrt{6^2+8^2}=10\\).',
          en: '1) Since \\(MN\\parallel AC\\), \\(NP\\parallel BD\\), and \\(AC\\perp BD\\), \\(MNPQ\\) is a rectangle.<br>2) Side lengths: \\(MN=6\\), \\(NP=8\\).<br>3) Area \\(=6\\cdot 8=48=\\frac{1}{2}S_{ABCD}\\), and diagonal \\(MP=\\sqrt{6^2+8^2}=10\\).'
        },
        verification: {
          vi: 'Diện tích tứ giác có hai đường chéo vuông góc là \\(\\frac{1}{2}AC\\cdot BD=\\frac{1}{2}(12)(16)=96\\), và một nửa của \\(96\\) đúng bằng \\(48\\).',
          en: 'Orthogonal-diagonal area \\(=\\frac{1}{2}(12)(16)=96\\), and half of \\(96\\) equals \\(48\\).'
        }
      },
      whenNotToUse: {
        vi: 'Không áp dụng công thức chiều dài \\(\\frac{1}{2}AC\\) nếu điểm trên cạnh không đúng trung điểm (cần chuyển sang định lý Thales tổng quát), và không dùng công thức hình chữ nhật cho \\(MNPQ\\) nếu hai đường chéo không vuông góc.',
        en: 'Do not assume \\(MNPQ\\) is a rectangle unless \\(AC\\perp BD\\), and switch to general Thales ratios whenever points are not exact midpoints.'
      },
      commonMistakes: {
        vi: 'Quên chia đôi độ dài đường chéo khi tính cạnh hình bình hành Varignon, hoặc nhầm diện tích \\(S_{MNPQ}=\\frac{1}{4}S_{ABCD}\\).',
        en: 'Using full diagonal lengths instead of halves, or confusing Varignon area \\(\\frac{1}{2}S\\) with medial-triangle area \\(\\frac{1}{4}S\\).'
      },
      practice: [
        {
          id: 'midl-p1',
          kind: 'recognition',
          question: {
            vi: 'Cho tam giác \\(ABC\\) có \\(BC=14\\). Gọi \\(M,N\\) là trung điểm của \\(AB\\) và \\(AC\\). Tính độ dài đoạn \\(MN\\).',
            en: 'In \\(\\triangle ABC\\) with \\(BC=14\\), \\(M\\) and \\(N\\) are midpoints of \\(AB\\) and \\(AC\\). Find \\(MN\\).'
          },
          answer: '7',
          accepted: ['7'],
          hint: {
            vi: 'Đường trung bình bằng một nửa cạnh đáy.',
            en: 'A triangle midline equals half the opposite side.'
          },
          explanation: {
            vi: '\\(MN=\\frac{1}{2}BC=7\\).',
            en: '\\(MN=\\frac{1}{2}(14)=7\\).'
          }
        },
        {
          id: 'midl-p2',
          kind: 'application',
          question: {
            vi: 'Tứ giác lồi \\(ABCD\\) có hai đường chéo vuông góc nhau với \\(AC=10\\) và \\(BD=24\\). Tính diện tích tứ giác có bốn đỉnh là trung điểm bốn cạnh của \\(ABCD\\).',
            en: 'Convex quadrilateral \\(ABCD\\) has perpendicular diagonals \\(AC=10\\) and \\(BD=24\\). Find the area of the quadrilateral formed by its four edge midpoints.'
          },
          answer: '60',
          accepted: ['60'],
          hint: {
            vi: 'Hình Varignon là hình chữ nhật kích thước \\(\\frac{10}{2}\\) và \\(\\frac{24}{2}\\).',
            en: 'The Varignon shape is a rectangle with sides \\(10/2\\) and \\(24/2\\).'
          },
          explanation: {
            vi: 'Hai cạnh hình chữ nhật Varignon là \\(5\\) và \\(12\\), nên diện tích bằng \\(5\\cdot 12=60\\) (đúng bằng \\(\\frac{1}{2}\\cdot\\frac{1}{2}\\cdot 10\\cdot 24\\)).',
            en: 'Rectangle dimensions are \\(5\\) and \\(12\\), giving area \\(5\\cdot 12=60\\).'
          }
        }
      ],
      relatedEntryIds: ['midpoint-vector-relation', 'geom-centroid-ratio', 'geom-area-proportion'],
      relatedSimulationIds: ['triangle', 'vector-lab'],
      sources: [{ type: 'curriculum', label: { vi: 'Toán 8 & 10 — Đường trung bình & Định lý Varignon', en: 'Grade 8–10 Math — Midline & Varignon Theorem' } }],
      tree: [{ vi: 'Hình phẳng', en: 'Geometry' }, { vi: 'Trung điểm', en: 'Midpoints' }],
      addedOrder: 23,
      usefulScore: 92
    },

    {
      id: 'geom-centroid-ratio',
      slug: 'geom-centroid-ratio',
      subject: 'mathematics',
      topic: { vi: 'Hình học phẳng', en: 'Plane Geometry' },
      grade: ['8', '10'],
      difficulty: 'foundation',
      entryType: 'formula',
      prerequisites: ['geom-midpoint-midline'],
      estimatedMinutes: 6,
      title: {
        vi: 'Tỉ số trọng tâm \\(2:1\\) và phép chia sáu tam giác đồng diện tích',
        en: 'Centroid `2:1` Median Ratio & Six Equal-Area Sub-Triangles'
      },
      summary: {
        vi: 'Ba đường trung tuyến chia mọi tam giác thành đúng 6 tam giác nhỏ CÓ DIỆN TÍCH BẰNG NHAU \\(\\frac{S}{6}\\), đồng thời cắt mỗi trung tuyến theo tỉ lệ vàng hình học \\(GA:GM=2:1\\).',
        en: 'Three medians slice any triangle into six smaller triangles of IDENTICAL area \\(S/6\\), while splitting every median in a \\(2:1\\) ratio from vertex to midpoint.'
      },
      formulas: [
        'AG=\\frac{2}{3}AM,\\quad GM=\\frac{1}{3}AM\\implies AG=2GM',
        'S_{GAB}=S_{GBC}=S_{GCA}=\\frac{1}{3}S_{ABC},\\qquad S_{\\text{mỗi phần nhỏ}}=\\frac{1}{6}S_{ABC}'
      ],
      problemSolved: {
        vi: 'Tính nhanh diện tích các miền tạo bởi trung tuyến hoặc đoạn nối đỉnh – trọng tâm – trung điểm mà không cần đo chiều cao hay góc.',
        en: 'Evaluate triangle partition areas involving centroids and midpoints instantly without computing any altitudes or angles.'
      },
      recognitionClues: {
        vi: 'Xuất hiện trọng tâm \\(G\\) (giao hai/ba trung tuyến) đi kèm câu hỏi tính diện tích tam giác con hoặc đoạn \\(AG, GM\\).',
        en: 'A centroid \\(G\\) or two intersecting medians appear alongside questions on sub-triangle areas or segment lengths \\(AG, GM\\).'
      },
      conditions: {
        vi: 'Chỉ đúng cho TRỌNG TÂM \\(G\\) (giao các đường trung tuyến nối đỉnh tới trung điểm cạnh đối). Không áp dụng tỉ số \\(2:1\\) hay chia đều diện tích \\(1/6\\) cho trực tâm \\(H\\), tâm đường tròn nội tiếp \\(I\\), hay tâm ngoại tiếp \\(O\\) (trừ trường hợp tam giác đều!).',
        en: 'Holds exclusively for the CENTROID \\(G\\). Never assign \\(2:1\\) or equal \\(1/6\\) area splits to the orthocenter \\(H\\), incenter \\(I\\), or circumcenter \\(O\\) of a non-equilateral triangle!'
      },
      intuition: {
        vi: 'Mỗi trung tuyến chia đôi đáy nên tạo hai tam giác chung chiều cao bằng diện tích nhau. Ba trung tuyến cân bằng cả 3 hướng khiến 6 miếng ghép quanh \\(G\\) cùng trọng lượng hệt như 6 lát bánh cân khối tâm.',
        en: 'Each median halves a base (equal height -> equal area); balancing around all three medians leaves six equal-weight wedges centered at \\(G\\).'
      },
      derivation: {
        vi: '1) Do đường trung bình \\(MN\\parallel AB,\\;MN=\\frac{1}{2}AB\\) nên \\(\\triangle GMN\\sim\\triangle GAB\\) tỉ số \\(\\frac{1}{2}\\implies \\frac{GM}{GA}=\\frac{1}{2}\\).<br>2) Trên \\(\\triangle GBC\\) có trung tuyến \\(GM\\implies S_{GBM}=S_{GCM}\\). Tương tự \\(S_{GBN}=S_{GAN}\\) và từ \\(S_{ABN}=S_{CBN}\\) suy ra cả 6 tam giác nhỏ quanh \\(G\\) đều có diện tích bằng \\(\\frac{1}{6}S_{ABC}\\).',
        en: '1) Midline \\(MN\\parallel AB\\) makes \\(\\triangle GMN\\sim\\triangle GAB\\) with ratio \\(1:2\\), yielding \\(GA=2GM\\).<br>2) Halving bases at each midpoint equates opposite pairs of the six sub-triangles, forcing all six areas equal to \\(S/6\\).'
      },
      workedExample: {
        problem: {
          vi: 'Tam giác \\(ABC\\) có diện tích \\(72\\,\\text{cm}^2\\), trọng tâm \\(G\\) và ba trung tuyến \\(AM, BN, CP\\) (với \\(AM=15\\,\\text{cm}\\)). Tính độ dài \\(AG\\) và diện tích tứ giác \\(GMBP\\) (gồm hai tam giác quanh \\(B\\)? Cụ thể tính diện tích tứ giác \\(GNCP\\) — gồm \\(\\triangle GNC\\) và \\(\\triangle GPC\\)? Gồm \\(\\triangle BGM\\) và \\(\\triangle BGP\\) nối tiếp nhau quanh \\(B\\)).',
          en: 'Triangle \\(ABC\\) has area \\(72\\,\\text{cm}^2\\), centroid \\(G\\), and medians \\(AM, BN, CP\\) with \\(AM=15\\,\\text{cm}\\). Find \\(AG\\) and the area of quadrilateral \\(BPMG\\).'
        },
        given: {
          vi: '\\(S_{ABC}=72\\), \\(AM=15\\), \\(M,N,P\\) lần lượt là trung điểm \\(BC, CA, AB\\).',
          en: '\\(S_{ABC}=72\\), \\(AM=15\\), with midpoints \\(M\\) of \\(BC\\) and \\(P\\) of \\(AB\\).'
        },
        solution: {
          vi: '1) Theo tỉ số trọng tâm: \\(AG=\\frac{2}{3}AM=\\frac{2}{3}\\cdot 15=10\\,\\text{cm}\\).<br>2) Tứ giác \\(BPMG\\) được ghép từ đúng hai tam giác cơ sở quanh \\(G\\) là \\(\\triangle BPG\\) và \\(\\triangle BMG\\).<br>Mỗi tam giác cơ sở có diện tích \\(\\frac{72}{6}=12\\,\\text{cm}^2\\implies S_{BPMG}=12+12=24\\,\\text{cm}^2\\).',
          en: '1) \\(AG=\\frac{2}{3}(15)=10\\,\\text{cm}\\).<br>2) Quadrilateral \\(BPMG\\) splits along \\(BG\\) into \\(\\triangle BPG\\) and \\(\\triangle BMG\\), each of area \\(72/6=12\\,\\text{cm}^2\\), giving \\(S_{BPMG}=24\\,\\text{cm}^2\\).'
        },
        verification: {
          vi: 'Kiểm chứng độc lập: \\(S_{ABM}=36\\) và \\(\\frac{S_{AGM}}{S_{ABM}}=\\frac{GM}{AM}=\\frac{1}{3}\\implies S_{ABG}=24\\). Mà \\(P\\) trung điểm \\(AB\\) nên \\(S_{BPG}=12\\). Cộng \\(S_{BMG}=\\frac{1}{2}S_{BGC}=12\\), tổng đúng \\(24\\).',
          en: 'Independent check: \\(S_{ABG}=\\frac{1}{3}S_{ABC}=24\\), halved at midpoint \\(P\\) gives \\(S_{BPG}=12\\); adding \\(S_{BMG}=12\\) yields \\(24\\).'
        }
      },
      whenNotToUse: {
        vi: 'Không áp dụng tỉ số \\(2:1\\) nếu điểm cắt không phải trọng tâm (ví dụ đường phân giác chia theo tỉ số cạnh \\(AB:AC\\), không phải \\(1:1\\)).',
        en: 'Do not confuse centroid medians with angle bisectors or altitudes; only medians guarantee equal areas and the \\(2:1\\) ratio.'
      },
      commonMistakes: {
        vi: 'Nhầm chiều \\(2:1\\) (tưởng đoạn từ đỉnh ngắn hơn đoạn tới trung điểm), hoặc quên 6 mảnh là tạo bởi TẤT CẢ 3 trung tuyến (chứ 1 trung tuyến chỉ cắt 2 phần).',
        en: 'Swapping which segment gets \\(2/3\\) vs \\(1/3\\) (remember vertex-to-centroid is always longer!), or thinking one median gives \\(1/6\\) areas.'
      },
      practice: [
        {
          id: 'gcent-p1',
          kind: 'recognition',
          question: {
            vi: 'Cho tam giác \\(ABC\\) có trung tuyến \\(AM=18\\,\\text{cm}\\) và trọng tâm \\(G\\). Tính độ dài đoạn \\(AG\\) (\\(\\text{cm}\\)).',
            en: 'In \\(\\triangle ABC\\) with median \\(AM=18\\,\\text{cm}\\) and centroid \\(G\\), find length \\(AG\\) (in \\(\\text{cm}\\)).'
          },
          answer: '12',
          accepted: ['12'],
          hint: {
            vi: '\\(AG=\\frac{2}{3}AM\\).',
            en: '\\(AG=\\frac{2}{3}AM\\).'
          },
          explanation: {
            vi: '\\(AG=\\frac{2}{3}\\cdot 18=12\\,\\text{cm}\\).',
            en: '\\(AG=\\frac{2}{3}(18)=12\\,\\text{cm}\\).'
          }
        },
        {
          id: 'gcent-p2',
          kind: 'application',
          question: {
            vi: 'Tam giác \\(ABC\\) có diện tích bằng \\(54\\), trọng tâm \\(G\\), gọi \\(M\\) là trung điểm \\(BC\\). Tính diện tích tam giác \\(BGM\\).',
            en: 'Triangle \\(ABC\\) has area \\(54\\), centroid \\(G\\), and midpoint \\(M\\) of \\(BC\\). Find the area of \\(\\triangle BGM\\).'
          },
          answer: '9',
          accepted: ['9'],
          hint: {
            vi: '\\(\\triangle BGM\\) là một trong 6 phần đồng diện tích tạo bởi ba trung tuyến.',
            en: '\\(\\triangle BGM\\) is one of the six equal sub-triangles.'
          },
          explanation: {
            vi: '\\(S_{BGM}=\\frac{1}{2}S_{GBC}=\\frac{1}{2}\\cdot\\frac{1}{3}S_{ABC}=\\frac{54}{6}=9\\).',
            en: '\\(S_{BGM}=\\frac{1}{6}S_{ABC}=\\frac{54}{6}=9\\).'
          }
        }
      ],
      relatedEntryIds: ['centroid-vector-sum', 'geom-area-proportion'],
      relatedSimulationIds: ['triangle'],
      sources: [{ type: 'curriculum', label: { vi: 'Toán 7 & 10 — Tính chất ba đường trung tuyến', en: 'Grade 7–10 Math — Centroid Properties' } }],
      tree: [{ vi: 'Hình phẳng', en: 'Geometry' }, { vi: 'Trọng tâm', en: 'Centroid' }],
      addedOrder: 24,
      usefulScore: 95
    },

    {
      id: 'coord-vs-synthetic',
      slug: 'coord-vs-synthetic',
      subject: 'mathematics',
      topic: { vi: 'Tọa độ phẳng Oxy', en: 'Coordinate Geometry' },
      grade: ['10'],
      difficulty: 'intermediate',
      entryType: 'problem-solving-technique',
      prerequisites: ['perpendicular-dot-zero', 'parallel-proportional-components'],
      estimatedMinutes: 9,
      title: {
        vi: 'Gắn hệ trục tọa độ \\(Oxy\\) để giải gọn hình học tổng hợp bế tắc',
        en: 'Strategic Coordinate Embedding for Stubborn Euclidean Problems'
      },
      summary: {
        vi: 'Khi bài toán hình chữ nhật, hình vuông hoặc hình thang vuông yêu cầu chứng minh vuông góc, thẳng hàng hay tính độ dài khó kẻ đường phụ, hãy đặt ngay hai cạnh vuông góc làm trục \\(Ox, Oy\\)!',
        en: 'Whenever a square, rectangle, or right trapezoid stalls synthetic angle chasing, anchor orthogonal edges onto the coordinate axes and compute everything via coordinates.'
      },
      formulas: [
        '\\text{Gốc }O(0,0)\\text{ tại góc vuông}\\implies \\vec{AB}=(x_B-x_A,y_B-y_A)',
        '\\text{Kiểm tra nhanh: }\\vec{u}\\cdot\\vec{v}=x_1x_2+y_1y_2,\\quad d(P,Q)=\\sqrt{\\Delta x^2+\\Delta y^2}'
      ],
      problemSolved: {
        vi: 'Thay thế việc đoán đường phụ trong các hình có góc vuông tự nhiên (hình vuông, hình chữ nhật, tam giác vuông, hình thang vuông) bằng phép tính tọa độ chắc chắn ra đáp số.',
        en: 'Replace trial-and-error auxiliary constructions in orthogonal polygons with deterministic coordinate calculations.'
      },
      recognitionClues: {
        vi: 'Hình vẽ có sẵn một góc vuông tự nhiên cùng nhiều điểm chia tỉ số trung điểm/\\(\\frac{1}{3}\\)/\\(\\frac{1}{4}\\) và hỏi vuông góc, thẳng hàng hoặc độ dài chéo.',
        en: 'Shape provides a natural right angle alongside midpoints or ratio subdivisions and asks for perpendicularity, collinearity, or lengths.'
      },
      conditions: {
        vi: 'CHỈ đặt được một cặp trục trực chuẩn \\(Ox\\perp Oy\\) khi hai đường chọn làm trục thực sự vuông góc và dùng chung một đơn vị độ dài trên cả hai trục! Không bao giờ ép trục xiên làm trục \\(Oxy\\) rồi áp dụng công thức khoảng cách hoặc tích vô hướng trực chuẩn.',
        en: 'The chosen axes MUST genuinely meet at \\(90^\\circ\\) and share equal scale units! Never pretend oblique edges are perpendicular Cartesian axes when computing Euclidean distances or dot products.'
      },
      intuition: {
        vi: 'Góc vuông chính là chiếc mỏ neo tọa độ miễn phí: một khi tất cả đỉnh có tọa độ cụ thể, không còn chỗ cho trực giác đánh lừa — mọi câu hỏi vuông góc hay độ dài biến thành phép nhân cộng số học.',
        en: 'A single right angle unlocks Cartesian coordinates immediately, reducing subtle geometric conjectures to foolproof arithmetic.'
      },
      derivation: {
        vi: 'Vì không gian phẳng Euclid đồng cấu đẳng cự với \\(\\mathbb{R}^2\\) qua phép đặt tâm góc vuông tại \\(O(0,0)\\) và hai tia cạnh vuông góc làm \\(Ox, Oy\\), mọi tính chất bất biến dời hình (độ dài, góc, thẳng hàng, diện tích) đều giữ nguyên 100% giá trị.',
        en: 'Any Euclidean rigid motion preserves distances, angles, collinearity, and areas identically, so placing an existing right angle at \\((0,0)\\) faithfully models the exact geometry.'
      },
      workedExample: {
        problem: {
          vi: 'Cho hình thang vuông \\(ABCD\\) vuông tại \\(A\\) và \\(D\\), biết \\(AD=4\\), đáy nhỏ \\(AB=2\\), đáy lớn \\(CD=8\\). Chứng minh hai đường chéo \\(AC\\) và \\(BD\\) vuông góc bằng phương pháp tọa độ.',
          en: 'Right trapezoid \\(ABCD\\) has right angles at \\(A\\) and \\(D\\), with \\(AD=4\\), \\(AB=2\\), and \\(CD=8\\). Prove diagonals \\(AC\\perp BD\\) via coordinates.'
        },
        given: {
          vi: '\\(\\widehat{A}=\\widehat{D}=90^\\circ\\), \\(AD=4, AB=2, CD=8\\).',
          en: '\\(\\widehat{A}=\\widehat{D}=90^\\circ\\), \\(AD=4, AB=2, CD=8\\).'
        },
        solution: {
          vi: 'Đặt gốc tọa độ tại \\(D(0,0)\\), tia \\(DC\\) là trục \\(Ox\\), tia \\(DA\\) là trục \\(Oy\\). Khi đó:<br>\\(D(0,0)\\), \\(C(8,0)\\), \\(A(0,4)\\), \\(B(2,4)\\).<br>Tính hai vector đường chéo:<br>\\(\\vec{AC}=(8-0,\\;0-4)=(8,-4)\\); \\(\\vec{BD}=(0-2,\\;0-4)=(-2,-4)\\).<br>Nhân vô hướng: \\(\\vec{AC}\\cdot\\vec{BD}=8(-2)+(-4)(-4)=-16+16=0\\).<br>Vì cả hai đường chéo khác \\(\\vec{0}\\) nên \\(AC\\perp BD\\).',
          en: 'Place origin at \\(D(0,0)\\) with \\(DC\\) along \\(Ox\\) and \\(DA\\) along \\(Oy\\): \\(D(0,0), C(8,0), A(0,4), B(2,4)\\).<br>Then \\(\\vec{AC}=(8,-4)\\) and \\(\\vec{BD}=(-2,-4)\\), so \\(\\vec{AC}\\cdot\\vec{BD}=8(-2)+(-4)(-4)=0\\implies AC\\perp BD\\).'
        },
        verification: {
          vi: 'Khớp kết quả tổng hợp: trong hình thang vuông hai đường chéo vuông góc khi \\(AD^2=AB\\cdot CD\\), ở đây \\(4^2=16=2\\cdot 8\\), chuẩn xác.',
          en: 'Synthetic check: right trapezoid diagonals are perpendicular iff \\(AD^2=AB\\cdot CD\\), and \\(4^2=2\\cdot 8\\).'
        }
      },
      whenNotToUse: {
        vi: 'Tránh gắn tọa độ bừa bãi khi hình không có sẵn góc vuông (phải giải lượng giác đặt tọa độ xiên rất rối), hoặc khi đề chỉ hỏi một câu đồng dạng 2 dòng thì hình tổng hợp nhanh hơn hẳn.',
        en: 'Avoid brute-force coordinates when there is no natural right angle (producing ugly radicals) or when a 2-line similarity solves it directly.'
      },
      commonMistakes: {
        vi: 'Đọc nhầm hoành độ và tung độ (đảo ngược trục \\(x, y\\)), hoặc đặt tỉ lệ hai trục không đều nhau.',
        en: 'Swapping \\(x\\) and \\(y\\) coordinates while listing vertices, or forgetting a sign on vectors ending at \\(O(0,0)\\).'
      },
      practice: [
        {
          id: 'cemb-p1',
          kind: 'recognition',
          question: {
            vi: 'Hình vuông \\(ABCD\\) cạnh \\(4\\) được đặt tại \\(A(0,0), B(4,0), C(4,4), D(0,4)\\). Gọi \\(M,N\\) lần lượt là trung điểm \\(BC\\) và \\(CD\\). Tính tích vô hướng \\(\\vec{AM}\\cdot\\vec{AN}\\).',
            en: 'Square \\(ABCD\\) of side \\(4\\) is embedded with \\(A(0,0), B(4,0), C(4,4), D(0,4)\\), and \\(M,N\\) are midpoints of \\(BC,CD\\). Compute \\(\\vec{AM}\\cdot\\vec{AN}\\).'
          },
          answer: '16',
          accepted: ['16'],
          hint: {
            vi: 'Tìm tọa độ \\(M(4,2)\\) và \\(N(2,4)\\), rồi lấy tích vô hướng.',
            en: 'Write \\(M(4,2)\\) and \\(N(2,4)\\), then take their dot product.'
          },
          explanation: {
            vi: '\\(\\vec{AM}=(4,2)\\), \\(\\vec{AN}=(2,4)\\implies \\vec{AM}\\cdot\\vec{AN}=4\\cdot 2+2\\cdot 4=8+8=16\\).',
            en: '\\((4,2)\\cdot(2,4)=8+8=16\\).'
          }
        },
        {
          id: 'cemb-p2',
          kind: 'application',
          question: {
            vi: 'Hình thang vuông \\(ABCD\\) (\\(\\widehat{A}=\\widehat{D}=90^\\circ\\)) có \\(AD=6\\), \\(AB=3\\), \\(CD=12\\). Dùng phương pháp gắn tọa độ tính tích vô hướng \\(\\vec{AC}\\cdot\\vec{BD}\\).',
            en: 'Right trapezoid \\(ABCD\\) (\\(\\widehat{A}=\\widehat{D}=90^\\circ\\)) has \\(AD=6\\), \\(AB=3\\), and \\(CD=12\\). Use coordinates to compute \\(\\vec{AC}\\cdot\\vec{BD}\\).'
          },
          answer: '0',
          accepted: ['0'],
          hint: {
            vi: 'Đặt \\(D(0,0), C(12,0), A(0,6), B(3,6)\\).',
            en: 'Set \\(D(0,0), C(12,0), A(0,6), B(3,6)\\).'
          },
          explanation: {
            vi: '\\(\\vec{AC}=(12,-6)\\), \\(\\vec{BD}=(-3,-6)\\implies \\vec{AC}\\cdot\\vec{BD}=12(-3)+(-6)(-6)=-36+36=0\\).',
            en: '\\((12,-6)\\cdot(-3,-6)=-36+36=0\\).'
          }
        }
      ],
      relatedEntryIds: ['perpendicular-dot-zero', 'coord-perp-dot'],
      relatedSimulationIds: ['vector-lab', 'triangle'],
      sources: [{ type: 'curriculum', label: { vi: 'Toán 10 — Phương pháp tọa độ trong mặt phẳng', en: 'Grade 10 Math — Analytic Coordinate Method' } }],
      tree: [{ vi: 'Tọa độ Oxy', en: 'Coordinates' }, { vi: 'Gắn hệ trục', en: 'Axes Embedding' }],
      addedOrder: 25,
      usefulScore: 97
    },

    {
      id: 'coord-parallel-diff',
      slug: 'coord-parallel-diff',
      subject: 'mathematics',
      topic: { vi: 'Tọa độ phẳng Oxy', en: 'Coordinate Geometry' },
      grade: ['10'],
      difficulty: 'foundation',
      entryType: 'recognition-pattern',
      prerequisites: ['parallel-proportional-components'],
      estimatedMinutes: 7,
      title: {
        vi: 'Phân biệt song song thật và trùng nhau khi biện luận hai đường thẳng',
        en: 'Parallel vs Coincident Lines via Coordinate & Constant Ratios'
      },
      summary: {
        vi: 'Cùng vectơ pháp tuyến chỉ bảo đảm hai đường thẳng không cắt nhau tại một điểm — muốn song song thực sự PHẢI kiểm tra tỷ số hệ số tự do khác tỷ số \\((a,b)\\) để loại trường hợp trùng nhau!',
        en: 'Equal or proportional normal vectors cannot tell parallel lines apart from identical lines—always verify the constant term breaks the proportion!'
      },
      formulas: [
        'd_1:\\;a_1x+b_1y+c_1=0,\\;d_2:\\;a_2x+b_2y+c_2=0',
        'd_1\\parallel d_2\\iff a_1b_2-a_2b_1=0\\;\\text{VÀ}\\;(a_1c_2-a_2c_1\\ne 0\\;\\text{hoặc}\\;b_1c_2-b_2c_1\\ne 0)'
      ],
      problemSolved: {
        vi: 'Tìm tham số \\(m\\) để hai đường thẳng song song (không trùng nhau!), giải thích hệ phương trình bậc nhất hai ẩn vô nghiệm hay vô số nghiệm.',
        en: 'Solve parameter constraints for strictly parallel lines while safely eliminating hidden parameter values where both equations collapse into the same line.'
      },
      recognitionClues: {
        vi: 'Hai đường thẳng chứa tham số \\(m\\) ở cả hệ số \\(x, y\\) lẫn hệ số tự do (ví dụ \\(mx+4y=8\\) và \\(x+my=4\\)) và hỏi "song song".',
        en: 'Two parametrized linear equations have \\(m\\) in multiple coefficients and ask specifically for distinct parallel lines.'
      },
      conditions: {
        vi: 'Chỉ viết thương \\(\\frac{a_1}{a_2}=\\frac{b_1}{b_2}\\ne\\frac{c_1}{c_2}\\) khi chắc chắn các mẫu số \\(a_2,b_2,c_2\\ne 0\\). Cách tổng quát không lo chia 0 là giải \\(a_1b_2-a_2b_1=0\\) trước, rồi thay từng nghiệm tìm được vào hai phương trình để so sánh trực tiếp!',
        en: 'Only use fraction triples \\(a_1/a_2=b_1/b_2\\ne c_1/c_2\\) when denominators are nonzero. Safer universal method: solve \\(a_1b_2-a_2b_1=0\\), then plug each root back in to separate strictly parallel from coincident!'
      },
      intuition: {
        vi: 'Hai thanh ray song song hướng đi hệt nhau (cùng vectơ pháp tuyến), nhưng phải bắt đầu ở hai vạch xuất phát khác nhau (hệ số tự do không đồng tỉ lệ), nếu không chúng đè khít lên thành một đường.',
        en: 'Parallel tracks share exact direction (normal ratio), yet must remain offset by different intercepts—matching intercepts collapse them into one identical line.'
      },
      derivation: {
        vi: 'Hệ hai phương trình tuyến tính có định thức chính \\(D=a_1b_2-a_2b_1\\). Khi \\(D=0\\), hai đường không cắt nhau: nếu vectơ \\((a_1,b_1,c_1)=k(a_2,b_2,c_2)\\) thì tập nghiệm hai đường trùng hệt nhau (trùng nhau); ngược lại hệ vô nghiệm (hai đường song song phân biệt).',
        en: 'Zero determinant \\(a_1b_2-a_2b_1=0\\) aligns slopes/normals; if all three coefficients scale by the same factor \\(k\\), the equations represent the exact same line; otherwise the system has zero solutions (distinct parallel).'
      },
      workedExample: {
        problem: {
          vi: 'Tìm tất cả giá trị \\(m\\) để hai đường thẳng \\(d_1: mx+4y=8\\) và \\(d_2: x+my=4\\) song song với nhau (phân biệt).',
          en: 'Find all values of \\(m\\) such that \\(d_1: mx+4y=8\\) and \\(d_2: x+my=4\\) are strictly parallel.'
        },
        given: {
          vi: '\\(a_1=m, b_1=4, c_1=-8\\); \\(a_2=1, b_2=m, c_2=-4\\).',
          en: '\\(a_1=m, b_1=4, c_1=-8\\); \\(a_2=1, b_2=m, c_2=-4\\).'
        },
        solution: {
          vi: '1) Điều kiện hai vectơ pháp tuyến cùng phương: \\(m\\cdot m - 4\\cdot 1=0\\iff m^2=4\\iff m=2\\) hoặc \\(m=-2\\).<br>2) Thử từng giá trị để loại trùng nhau:<br>• Với \\(m=2\\): \\(d_1: 2x+4y=8\\iff x+2y=4\\), trùng hệt \\(d_2: x+2y=4\\) -> LOẠI!<br>• Với \\(m=-2\\): \\(d_1: -2x+4y=8\\iff x-2y=-4\\), còn \\(d_2: x-2y=4\\). Vì \\(-4\\ne 4\\) nên hai đường song song phân biệt.<br>Kết luận: \\(m=-2\\).',
          en: '1) Proportional normals: \\(m^2-4=0\\implies m=\\pm 2\\).<br>2) Test each value: at \\(m=2\\), \\(d_1: 2x+4y=8\\) simplifies to \\(x+2y=4\\equiv d_2\\) (coincident — REJECT!). At \\(m=-2\\), \\(x-2y=-4\\) vs \\(x-2y=4\\) have different constants (strictly parallel!). Thus \\(m=-2\\).'
        },
        verification: {
          vi: 'Tại \\(m=-2\\): lấy \\((0,2)\\) trên \\(d_1\\) thay vào \\(d_2\\) được \\(0-4=-4\\ne 4\\), khẳng định hai đường không có điểm chung.',
          en: 'At \\(m=-2\\), point \\((0,2)\\in d_1\\) gives \\(0-4\\ne 4\\) in \\(d_2\\), confirming zero intersection.'
        }
      },
      whenNotToUse: {
        vi: 'Không kết luận ngay cả hai giá trị \\(m=\\pm 2\\) chỉ vì thấy chúng làm định thức \\(a_1b_2-a_2b_1=0\\), và đừng dùng phép chia \\(c_1/c_2\\) nếu một đường đi qua gốc tọa độ (\\(c_2=0\\)).',
        en: 'Never return all roots of \\(a_1b_2-a_2b_1=0\\) without plugging them back to reject coincidences, and avoid dividing by \\(c_2\\) if a line crosses the origin.'
      },
      commonMistakes: {
        vi: 'Chuyển hệ số tự do không đồng nhất vế (một đường viết \\(ax+by=c\\), đường kia viết \\(ax+by+c=0\\)) khiến dấu của \\(c\\) sai khi so sánh tỷ số.',
        en: 'Mixing \\(ax+by=c\\) with \\(ax+by+c=0\\) formats when comparing constant ratios, flipping the sign of \\(c\\).'
      },
      practice: [
        {
          id: 'cpar-p1',
          kind: 'recognition',
          question: {
            vi: 'Tìm \\(m\\) để đường thẳng \\((m+1)x-2y=5\\) song song với đường thẳng \\(3x-y=1\\).',
            en: 'Find \\(m\\) so that \\((m+1)x-2y=5\\) is parallel to \\(3x-y=1\\).'
          },
          answer: '5',
          accepted: ['5'],
          hint: {
            vi: 'Lập \\((m+1)(-1)-(-2)(3)=0\\) rồi kiểm lại hằng số.',
            en: 'Solve \\(-(m+1)+6=0\\) and verify distinct constants.'
          },
          explanation: {
            vi: '\\(-(m+1)+6=0\\implies m=5\\). Khi đó \\(6x-2y=5\\) còn \\(2(3x-y)=2\\), do \\(5\\ne 2\\) nên hai đường song song phân biệt.',
            en: '\\(-(m+1)+6=0\\implies m=5\\); since \\(6x-2y=5\\) vs \\(6x-2y=2\\) differ, they are strictly parallel.'
          }
        },
        {
          id: 'cpar-p2',
          kind: 'application',
          question: {
            vi: 'Tìm \\(m\\) để hai đường thẳng \\(d_1: mx+9y=6\\) và \\(d_2: x+my=2\\) song song phân biệt (không trùng nhau).',
            en: 'Find \\(m\\) such that \\(d_1: mx+9y=6\\) and \\(d_2: x+my=2\\) are strictly parallel (not coincident).'
          },
          answer: '-3',
          accepted: ['-3'],
          hint: {
            vi: 'Giải \\(m^2=9\\implies m=\\pm 3\\), rồi loại giá trị làm hai đường trùng khít.',
            en: 'Solve \\(m^2=9\\implies m=\\pm 3\\), then test which value makes both lines identical.'
          },
          explanation: {
            vi: '\\(m^2-9=0\\implies m=3\\) hoặc \\(m=-3\\). Thử \\(m=3\\): \\(3x+9y=6\\iff x+3y=2\\equiv d_2\\) (trùng nhau, loại). Với \\(m=-3\\): \\(x-3y=-2\\) song song \\(x-3y=2\\). Vậy \\(m=-3\\).',
            en: '\\(m=3\\) yields \\(3x+9y=6\\equiv x+3y=2\\) (coincident, rejected); \\(m=-3\\) gives distinct parallel lines.'
          }
        }
      ],
      relatedEntryIds: ['parallel-proportional-components', 'coord-vs-synthetic'],
      relatedSimulationIds: ['vector-lab'],
      sources: [{ type: 'curriculum', label: { vi: 'Toán 10 — Vị trí tương đối của hai đường thẳng', en: 'Grade 10 Math — Relative Position of Lines' } }],
      tree: [{ vi: 'Đường thẳng Oxy', en: 'Lines Oxy' }, { vi: 'Song song', en: 'Parallel' }],
      addedOrder: 26,
      usefulScore: 93
    },

    {
      id: 'coord-perp-dot',
      slug: 'coord-perp-dot',
      subject: 'mathematics',
      topic: { vi: 'Tọa độ phẳng Oxy', en: 'Coordinate Geometry' },
      grade: ['10'],
      difficulty: 'foundation',
      entryType: 'formula',
      prerequisites: ['perpendicular-dot-zero'],
      estimatedMinutes: 7,
      title: {
        vi: 'Khoảng cách điểm đến đường thẳng & đổi nhanh pháp tuyến đường vuông góc',
        en: 'Point-to-Line Distance & Orthogonal Normal Swapping'
      },
      summary: {
        vi: 'Mọi đường thẳng vuông góc với \\(ax+by+c=0\\) chỉ cần đảo vị trí và đổi dấu một hệ số thành \\(bx-ay+k=0\\), kết hợp công thức khoảng cách \\(d(M,\\Delta)\\) xử lý gọn tiếp tuyến đường tròn và chiều cao.',
        en: 'Flip coefficients and negate one to get any perpendicular line \\(bx-ay+k=0\\) instantaneously, pairing with the point-line distance formula for tangents and altitudes.'
      },
      formulas: [
        '\\Delta:\\;ax+by+c=0\\implies \\Delta_{\\perp}:\\;bx-ay+k=0',
        'd(M(x_0,y_0),\\Delta)=\\frac{|ax_0+by_0+c|}{\\sqrt{a^2+b^2}}'
      ],
      problemSolved: {
        vi: 'Viết đường cao, đường trung trực, kiểm tra bán kính tiếp xúc đường tròn, hoặc tìm khoảng cách giữa hai đường thẳng song song.',
        en: 'Write perpendicular lines immediately, test circle tangency \\(d(I,\\Delta)=R\\), or measure parallel-line separation.'
      },
      recognitionClues: {
        vi: 'Biết phương trình tổng quát \\(ax+by+c=0\\) và cần đường vuông góc, đường tiếp tuyến đường tròn tâm \\(I\\), hay chiều cao tam giác tọa độ.',
        en: 'General line \\(ax+by+c=0\\) appears with perpendicular construction, circle tangency from center \\(I\\), or triangle altitude questions.'
      },
      conditions: {
        vi: 'BẮT BUỘC \\(a^2+b^2\\ne 0\\) (đường thẳng hợp lệ) và toàn bộ hằng số \\(c\\) phải đứng CÙNG VẾ trong \\(ax+by+c=0\\) trước khi thế \\((x_0,y_0)\\) vào công thức khoảng cách! (Nếu đề viết \\(3x-4y=5\\), phải chuyển thành \\(3x-4y-5=0\\) rồi mới tính!). Khi tính khoảng cách hai đường song song, hệ số \\((a,b)\\) ở hai phương trình phải nhân quy về GIỐNG HỆT NHAU trước khi lấy \\(|c_1-c_2|/\\sqrt{a^2+b^2}\\).',
        en: 'Requires \\(a^2+b^2>0\\) and ALL terms brought to one side (\\(ax+by+c=0\\)) before substituting \\((x_0,y_0)\\)! When computing distance between two parallel lines via \\(|c_1-c_2|/\\sqrt{a^2+b^2}\\), match their \\((a,b)\\) coefficients first.'
      },
      intuition: {
        vi: 'Tích vô hướng giữa \\((a,b)\\) và \\((b,-a)\\) luôn bằng \\(ab-ba=0\\), nên lật ngược cặp hệ số chắc chắn xoay góc \\(90^\\circ\\). Còn \\(|ax_0+by_0+c|/\\sqrt{a^2+b^2}\\) chính là hình chiếu vector từ đường tới \\(M\\) lên phương pháp tuyến đơn vị.',
        en: 'Because \\((a,b)\\cdot(b,-a)=0\\), coefficient-swapping guarantees a \\(90^\\circ\\) turn, while dividing \\(|ax_0+by_0+c|\\) by \\(|\\vec{n}|\\) measures perpendicular displacement along the unit normal.'
      },
      derivation: {
        vi: 'Lấy điểm \\(A(x_1,y_1)\\in\\Delta\\implies ax_1+by_1+c=0\\). Chiếu vector \\(\\vec{AM}=(x_0-x_1,y_0-y_1)\\) lên vectơ pháp tuyến \\(\\vec{n}=(a,b)\\):<br>\\(d(M,\\Delta)=\\frac{|\\vec{AM}\\cdot\\vec{n}|}{|\\vec{n}|}=\\frac{|a(x_0-x_1)+b(y_0-y_1)|}{\\sqrt{a^2+b^2}}=\\frac{|ax_0+by_0-(ax_1+by_1)|}{\\sqrt{a^2+b^2}}=\\frac{|ax_0+by_0+c|}{\\sqrt{a^2+b^2}}\\).',
        en: 'For any point \\(A(x_1,y_1)\\in\\Delta\\), substituting \\(c=-ax_1-by_1\\) shows \\(|\\vec{AM}\\cdot\\vec{n}|/|\\vec{n}|=|a(x_0-x_1)+b(y_0-y_1)|/\\sqrt{a^2+b^2}=|ax_0+by_0+c|/\\sqrt{a^2+b^2}\\).'
      },
      workedExample: {
        problem: {
          vi: 'Cho tam giác \\(ABC\\) với \\(A(1,1), B(5,4), C(4,-3)\\). Viết phương trình đường cao hạ từ \\(C\\) xuống \\(AB\\) và tính độ dài đường cao đó.',
          en: 'Triangle \\(ABC\\) has vertices \\(A(1,1), B(5,4), C(4,-3)\\). Find the altitude line from \\(C\\) to \\(AB\\) and its length.'
        },
        given: {
          vi: '\\(\\vec{AB}=(4,3)\\) là vectơ pháp tuyến trực tiếp cho đường cao qua \\(C\\), và cũng cho phương trình \\(AB\\).',
          en: '\\(\\vec{AB}=(4,3)\\) serves directly as normal vector for the altitude from \\(C\\).'
        },
        solution: {
          vi: '1) Đường cao \\(CH\\perp AB\\) nhận \\(\\vec{AB}=(4,3)\\) làm vectơ pháp tuyến, đi qua \\(C(4,-3)\\):<br>\\(4(x-4)+3(y+3)=0\\iff 4x+3y-7=0\\).<br>2) Đường thẳng \\(AB\\) nhận pháp tuyến \\(\\vec{n}=(3,-4)\\) đi qua \\(A(1,1)\\): \\(3(x-1)-4(y-1)=0\\iff 3x-4y+1=0\\).<br>3) Chiều cao \\(CH=d(C,AB)=\\frac{|3(4)-4(-3)+1|}{\\sqrt{3^2+(-4)^2}}=\\frac{|12+12+1|}{5}=\\frac{25}{5}=5\\).',
          en: '1) Altitude from \\(C(4,-3)\\) perpendicular to \\(\\vec{AB}=(4,3)\\): \\(4(x-4)+3(y+3)=0\\iff 4x+3y-7=0\\).<br>2) Line \\(AB\\) has normal \\((3,-4)\\) through \\((1,1)\\): \\(3x-4y+1=0\\).<br>3) Altitude length \\(d(C,AB)=\\frac{|3(4)-4(-3)+1|}{5}=\\frac{25}{5}=5\\).'
        },
        verification: {
          vi: 'Kiểm giao điểm \\(H\\) của \\(CH\\) và \\(AB\\): giải \\(4x+3y=7, 3x-4y=-1\\implies H(1,1)\\equiv A\\)! Vì \\(\\vec{AC}=(3,-4)\\) đúng vuông góc \\(\\vec{AB}=(4,3)\\), nên chiều cao chính bằng \\(AC=\\sqrt{3^2+(-4)^2}=5\\). Tuyệt đối chính xác.',
          en: 'Intersection of \\(4x+3y=7\\) and \\(3x-4y=-1\\) is \\(A(1,1)\\), since \\(\\vec{AC}=(3,-4)\\perp\\vec{AB}=(4,3)\\) and \\(AC=5\\).'
        }
      },
      whenNotToUse: {
        vi: 'Không thay trực tiếp vế phải của phương trình viết dạng \\(ax+by=c\\) vào tử số khoảng cách mà quên đổi dấu \\(c\\); cũng không lấy vectơ chỉ phương của \\(AB\\) làm vectơ pháp tuyến của chính \\(AB\\) (chỉ vuông góc với \\(AB\\) mới nhận \\(\\vec{AB}\\) làm pháp tuyến!).',
        en: 'Do not plug constants from \\(ax+by=c\\) without moving \\(c\\) to LHS, and do not confuse tangent direction vectors with normal vectors.'
      },
      commonMistakes: {
        vi: 'Quên trị tuyệt đối ở tử số \\(d(M,\\Delta)\\), thay tọa độ điểm nằm ngoài mẫu, hoặc quên đổi dấu một hệ số khi lập đường vuông góc \\(bx-ay+k=0\\).',
        en: 'Forgetting absolute value bars around \\(ax_0+by_0+c\\), or swapping coefficients without negating one of them.'
      },
      practice: [
        {
          id: 'cperp-p1',
          kind: 'recognition',
          question: {
            vi: 'Tính khoảng cách từ điểm \\(M(2,-1)\\) đến đường thẳng \\(\\Delta:\\;3x-4y+5=0\\).',
            en: 'Find the distance from \\(M(2,-1)\\) to line \\(\\Delta:\\;3x-4y+5=0\\).'
          },
          answer: '3',
          accepted: ['3'],
          hint: {
            vi: 'Thế \\((2,-1)\\) vào \\(\\frac{|3x-4y+5|}{\\sqrt{3^2+(-4)^2}}\\).',
            en: 'Evaluate \\(\\frac{|3(2)-4(-1)+5|}{\\sqrt{3^2+(-4)^2}}\\).'
          },
          explanation: {
            vi: '\\(d(M,\\Delta)=\\frac{|6+4+5|}{5}=\\frac{15}{5}=3\\).',
            en: '\\(d=\\frac{|6+4+5|}{5}=3\\).'
          }
        },
        {
          id: 'cperp-p2',
          kind: 'application',
          question: {
            vi: 'Đường tròn tâm \\(I(3,1)\\) tiếp xúc với đường thẳng \\(4x+3y-5=0\\). Bán kính \\(R\\) của đường tròn bằng bao nhiêu?',
            en: 'A circle centered at \\(I(3,1)\\) is tangent to line \\(4x+3y-5=0\\). Find its radius \\(R\\).'
          },
          answer: '2',
          accepted: ['2'],
          hint: {
            vi: 'Điều kiện tiếp xúc: \\(R=d(I,\\Delta)\\).',
            en: 'Tangency means \\(R=d(I,\\Delta)\\).'
          },
          explanation: {
            vi: '\\(R=d(I,\\Delta)=\\frac{|4(3)+3(1)-5|}{\\sqrt{4^2+3^2}}=\\frac{|10|}{5}=2\\).',
            en: '\\(R=\\frac{|12+3-5|}{5}=2\\).'
          }
        }
      ],
      relatedEntryIds: ['perpendicular-dot-zero', 'coord-vs-synthetic'],
      relatedSimulationIds: ['vector-lab'],
      sources: [{ type: 'curriculum', label: { vi: 'Toán 10 — Phương trình đường thẳng & khoảng cách', en: 'Grade 10 Math — Line Equations & Distance' } }],
      tree: [{ vi: 'Đường thẳng Oxy', en: 'Lines Oxy' }, { vi: 'Khoảng cách', en: 'Distance' }],
      addedOrder: 27,
      usefulScore: 96
    },

    {
      id: 'geom-distance-locus',
      slug: 'geom-distance-locus',
      subject: 'mathematics',
      topic: { vi: 'Hình học & Cực trị đại số', en: 'Geometry & Algebraic Extrema' },
      grade: ['10'],
      difficulty: 'advanced',
      entryType: 'recognition-pattern',
      prerequisites: ['coord-perp-dot'],
      estimatedMinutes: 9,
      title: {
        vi: 'Giải mã tổng hai căn \\(\\sqrt{(x-a)^2+b^2}+\\sqrt{(x-c)^2+d^2}\\) thành khoảng cách hình học',
        en: 'Decode Two-Radical Expressions as Shortest Geometric Paths'
      },
      summary: {
        vi: 'Thấy tổng hai căn thức chứa bình phương hiệu trong bài cực trị đại số? Hãy đọc chúng thành tổng hai đoạn thẳng \\(MA+MB\\) rồi giải trong một nốt nhạc bằng bất đẳng thức tam giác và phép đối xứng!',
        en: 'Spot sums of two Euclidean radicals like \\(\\sqrt{(x-a)^2+b^2}+\\sqrt{(x-c)^2+d^2}\\)? Interpret them geometrically as \\(MA+MB\\) and solve via reflection + triangle inequality!'
      },
      formulas: [
        '\\sqrt{(x-x_1)^2+(y-y_1)^2}+\\sqrt{(x-x_2)^2+(y-y_2)^2}=MA+MB\\ge AB',
        'A,B\\text{ cùng phía trục }Ox,\\;M(x,0):\\quad MA+MB=MA\'+MB\\ge A\'B\\quad(A\'(x_1,-y_1))'
      ],
      problemSolved: {
        vi: 'Tìm giá trị nhỏ nhất của tổng hai căn bậc hai bậc hai mà phép bình phương hai vế biến đổi đại số làm phồng lên bậc bốn cực kỳ rắc rối.',
        en: 'Minimize two-radical algebraic expressions cleanly in seconds without squaring twice into degree-4 equations or using derivatives.'
      },
      recognitionClues: {
        vi: 'Biểu thức dạng \\(\\sqrt{(x-x_1)^2+p}+\\sqrt{(x-x_2)^2+q}\\) (với \\(p,q>0\\), hoặc tách bằng hoàn thành bình phương) hỏi giá trị nhỏ nhất.',
        en: 'Sum of two square roots \\(\\sqrt{(x-a)^2+y_1^2}+\\sqrt{(x-c)^2+y_2^2}\\) (possibly needing completing-the-square first) asking for minimum.'
      },
      conditions: {
        vi: 'Trong mỗi căn thức: số hạng ngoài biến \\((x-a)^2\\) phải có giá trị dương (hoặc không âm để lấy căn làm tung độ \\(y_1=\\pm\\sqrt{p}\\)). Quan trọng nhất: với \\(M(x,0)\\) trên trục \\(Ox\\), hai điểm \\(A(x_1,y_1), B(x_2,y_2)\\) phải được chọn nằm KHÁC PHÍA trục \\(Ox\\) (chọn một điểm mang dấu \\(+\\), một điểm mang dấu \\(-\\), tức phản chiếu!) thì đoạn nối thẳng mới cắt được trục \\(Ox\\) tại điểm dấu bằng!',
        en: 'Crucial setup: to minimize \\(MA+MB\\) over \\(M(x,0)\\) on the x-axis, assign \\(y_1\\) and \\(y_2\\) OPPOSITE signs (e.g., \\(A(a,+\\sqrt{p})\\), \\(B(c,-\\sqrt{q})\\)) so segment \\(AB\\) crosses \\(Ox\\) and achieves equality directly! Same-sign assignment forces a wall bounce reflection first.'
      },
      intuition: {
        vi: 'Khoảng cách ngắn nhất giữa hai địa điểm luôn là một đường thẳng. Biến căn đại số thành độ dài quãng đường giúp trực giác hình học giải hộ phần tính toán khó nhất.',
        en: 'The shortest path between two points is always a straight line. Translating radicals into travel legs turns thorny algebra into elementary sightlines.'
      },
      derivation: {
        vi: 'Với \\(M(x,0)\\), \\(A(a,\\sqrt{p})\\), \\(B(c,-\\sqrt{q})\\) (trong đó \\(p,q\\ge 0\\)):<br>\\(MA=\\sqrt{(x-a)^2+p}\\), \\(MB=\\sqrt{(x-c)^2+q}\\).<br>Theo bất đẳng thức tam giác: \\(MA+MB\\ge AB=\\sqrt{(c-a)^2+(\\sqrt{p}+\\sqrt{q})^2}\\). Dấu bằng đạt được tại giao điểm của đoạn \\(AB\\) với trục \\(Ox\\) (luôn tồn tại vì \\(A,B\\) nằm hai phía trục \\(Ox\\)!).',
        en: 'Set \\(M(x,0), A(a,\\sqrt{p}), B(c,-\\sqrt{q})\\). Since \\(A,B\\) straddle \\(y=0\\), triangle inequality gives \\(MA+MB\\ge AB=\\sqrt{(c-a)^2+(\\sqrt{p}+\\sqrt{q})^2}\\), with guaranteed equality where segment \\(AB\\) cuts the x-axis.'
      },
      workedExample: {
        problem: {
          vi: 'Tìm giá trị nhỏ nhất của hàm số \\(P(x)=\\sqrt{x^2-2x+10}+\\sqrt{x^2-14x+74}\\) với mọi \\(x\\in\\mathbb{R}\\).',
          en: 'Minimize \\(P(x)=\\sqrt{x^2-2x+10}+\\sqrt{x^2-14x+74}\\) over \\(x\\in\\mathbb{R}\\).'
        },
        given: {
          vi: 'Hoàn thành bình phương bên trong mỗi căn: \\(x^2-2x+10=(x-1)^2+9=(x-1)^2+3^2\\) và \\(x^2-14x+74=(x-7)^2+25=(x-7)^2+5^2\\).',
          en: 'Complete squares inside radicals: \\((x-1)^2+3^2\\) and \\((x-7)^2+5^2\\).'
        },
        solution: {
          vi: 'Chọn \\(M(x,0)\\), \\(A(1,3)\\) và \\(B(7,-5)\\) (chọn tung độ trái dấu để \\(A,B\\) nằm khác phía trục \\(Ox\\)!).<br>Khi đó \\(MA=\\sqrt{(x-1)^2+3^2}\\) và \\(MB=\\sqrt{(x-7)^2+(-5)^2}\\), suy ra \\(P(x)=MA+MB\\).<br>Theo bất đẳng thức tam giác:<br>\\(P(x)=MA+MB\\ge AB=\\sqrt{(7-1)^2+(-5-3)^2}=\\sqrt{6^2+8^2}=10\\).<br>Dấu bằng xảy ra khi \\(M\\) thuộc đoạn \\(AB\\): giải \\(\\frac{x-1}{7-1}=\\frac{0-3}{-5-3}\\iff x-1=6\\cdot\\frac{3}{8}=\\frac{9}{4}\\iff x=\\frac{13}{4}\\). Vậy \\(\\min P=10\\).',
          en: 'Take \\(M(x,0), A(1,3), B(7,-5)\\) (opposite y-signs ensure segment \\(AB\\) crosses \\(y=0\\)). Then \\(P(x)=MA+MB\\ge AB=\\sqrt{(7-1)^2+(-5-3)^2}=\\sqrt{36+64}=10\\), achieved at \\(x=13/4\\).'
        },
        verification: {
          vi: 'Thay \\(x=3.25=13/4\\): \\(MA=\\sqrt{2.25^2+3^2}=3.75\\), \\(MB=\\sqrt{3.75^2+5^2}=6.25\\), tổng \\(3.75+6.25=10\\). Quá gọn!',
          en: 'Check \\(x=3.25\\): \\(MA=3.75\\) and \\(MB=6.25\\), summing directly to \\(10\\).'
        }
      },
      whenNotToUse: {
        vi: 'Không chọn hai điểm cùng dấu tung độ \\(A(1,3), B(7,5)\\) rồi viết ngay \\(MA+MB\\ge AB=\\sqrt{6^2+2^2}\\), vì khi đó \\(M(x,0)\\) KHÔNG THỂ nằm giữa đoạn \\(AB\\) nên dấu bằng không bao giờ xảy ra! Ngoài ra với HIỆU hai căn \\(MA-MB\\), dấu bằng đạt thẳng hàng ngoài đoạn (nên đặt hai điểm CÙNG PHÍA trục để tìm max \\(|MA-MB|\\le AB\\)).',
        en: 'Warning: choosing same-sign coordinates \\(A(1,3), B(7,5)\\) gives \\(\\sqrt{40}<10\\), which is unreachable on the x-axis! Same-side placement is for MAXIMIZING \\(|MA-MB|\\le AB\\), whereas MINIMIZING \\(MA+MB\\) requires opposite signs across the axis.'
      },
      commonMistakes: {
        vi: 'Đặt cùng dấu \\(y\\) (tức quên phản chiếu đối xứng) khi tìm cực tiểu \\(MA+MB\\), dẫn tới kết quả sai bé hơn giá trị thực.',
        en: 'Forgetting to negate one y-coordinate (reflect across the line) when minimizing \\(MA+MB\\).'
      },
      practice: [
        {
          id: 'dist-p1',
          kind: 'recognition',
          question: {
            vi: 'Tìm giá trị nhỏ nhất của \\(f(x,y)=\\sqrt{x^2+y^2}+\\sqrt{(x-3)^2+(y-4)^2}\\).',
            en: 'Find the minimum value of \\(f(x,y)=\\sqrt{x^2+y^2}+\\sqrt{(x-3)^2+(y-4)^2}\\).'
          },
          answer: '5',
          accepted: ['5'],
          hint: {
            vi: 'Đọc là \\(MO+MA\\) với \\(O(0,0), A(3,4)\\).',
            en: 'Recognize \\(MO+MA\\) for \\(O(0,0), A(3,4)\\).'
          },
          explanation: {
            vi: '\\(MO+MA\\ge OA=\\sqrt{3^2+4^2}=5\\), đạt khi \\(M\\) nằm trên đoạn \\(OA\\) (ví dụ \\(M(0,0)\\)).',
            en: '\\(MO+MA\\ge OA=5\\), achieved on segment \\(OA\\).'
          }
        },
        {
          id: 'dist-p2',
          kind: 'application',
          question: {
            vi: 'Tìm giá trị nhỏ nhất của \\(g(x)=\\sqrt{(x-1)^2+9}+\\sqrt{(x-9)^2+9}\\) với \\(x\\in\\mathbb{R}\\).',
            en: 'Find the minimum value of \\(g(x)=\\sqrt{(x-1)^2+9}+\\sqrt{(x-9)^2+9}\\) over \\(x\\in\\mathbb{R}\\).'
          },
          answer: '10',
          accepted: ['10'],
          hint: {
            vi: 'Đặt \\(M(x,0)\\), \\(A(1,3)\\) và \\(B(9,-3)\\), tính độ dài đoạn \\(AB\\).',
            en: 'Set \\(M(x,0), A(1,3), B(9,-3)\\) and compute \\(AB\\).'
          },
          explanation: {
            vi: '\\(g(x)=MA+MB\\ge AB=\\sqrt{(9-1)^2+(-3-3)^2}=\\sqrt{8^2+6^2}=10\\), đạt tại trung điểm \\(x=5\\).',
            en: '\\(g(x)=MA+MB\\ge AB=\\sqrt{8^2+6^2}=10\\), attained at \\(x=5\\).'
          }
        }
      ],
      relatedEntryIds: ['coord-perp-dot', 'equivalent-inequalities'],
      relatedSimulationIds: ['vector-lab', 'inequality'],
      sources: [{ type: 'curriculum', label: { vi: 'Toán 9–10 nâng cao — Phương pháp hình học giải bất đẳng thức', en: 'Grade 9–10 Math — Geometric Optimization' } }],
      tree: [{ vi: 'Khoảng cách', en: 'Distances' }, { vi: 'Đối xứng cực trị', en: 'Reflection Min' }],
      addedOrder: 28,
      usefulScore: 98
    },

    {
      id: 'geom-area-proportion',
      slug: 'geom-area-proportion',
      subject: 'mathematics',
      topic: { vi: 'Hình học phẳng', en: 'Plane Geometry' },
      grade: ['8', '10'],
      difficulty: 'foundation',
      entryType: 'formula',
      prerequisites: ['geom-centroid-ratio'],
      estimatedMinutes: 7,
      title: {
        vi: 'Phương pháp tỉ số diện tích theo chung góc \\(\\frac{S_{AMN}}{S_{ABC}}=\\frac{AM}{AB}\\cdot\\frac{AN}{AC}\\)',
        en: 'Common-Angle Triangle Area Ratio Method'
      },
      summary: {
        vi: 'Không cần kẻ bất kỳ đường cao nào: hai tam giác chung một góc (hoặc bù góc) có tỉ số diện tích bằng đúng tích tỉ số hai cặp cạnh kề góc đó.',
        en: 'Compare two triangles sharing an angle without dropping any altitudes: their area ratio equals the exact product of their adjacent side ratios.'
      },
      formulas: [
        '\\widehat{MAN}=\\widehat{BAC}\\;(\\text{hoặc bù nhau})\\implies \\frac{S_{\\triangle AMN}}{S_{\\triangle ABC}}=\\frac{AM}{AB}\\cdot\\frac{AN}{AC}',
        '\\text{Chung chiều cao}\\implies \\frac{S_1}{S_2}=\\frac{\\text{đáy}_1}{\\text{đáy}_2}'
      ],
      problemSolved: {
        vi: 'Tính nhanh diện tích tam giác lồng bên trong tạo bởi các điểm chia cạnh theo tỉ số xác định (cả phần góc lẫn phần lõi tam giác ở giữa), và suy ngược tỉ số khoảng cách.',
        en: 'Compute nested triangle and leftover core areas directly from side subdivision fractions.'
      },
      recognitionClues: {
        vi: 'Các điểm \\(M,N,P\\) nằm trên ba cạnh (hoặc tia cạnh) tam giác \\(ABC\\) với các phân số độ dài cho trước, hỏi diện tích \\(\\triangle MNP\\) hoặc tỉ số diện tích.',
        en: 'Side ratios \\(AM/AB, BN/BC, CP/CA\\) are provided on a triangle of known area, asking for an interior sub-triangle area.'
      },
      conditions: {
        vi: 'Công thức áp dụng đúng khi hai điểm chia nằm trên hai tia chứa góc \\(A\\) (tức góc tại \\(A\\) của hai tam giác BẰNG NHAU hoặc BÙ NHAU vì \\(\\sin(180^\\circ-\\alpha)=\\sin\\alpha\\)). Với phép cộng trừ mảnh ghép tạo vùng lõi \\(S_{MNP}\\), ba điểm chia phải nằm TRONG các đoạn cạnh \\(AB,BC,CA\\).',
        en: 'Valid whenever both pairs of rays form equal or supplementary angles at the shared vertex (since \\(\\sin(180^\\circ-A)=\\sin A\\)). Subtracting corner triangles to isolate core \\(\\triangle MNP\\) requires \\(M,N,P\\) to lie inside the edges.'
      },
      intuition: {
        vi: 'Diện tích tam giác tỉ lệ thuận với từng cạnh kề góc xen giữa (\\(\\frac{1}{2}bc\\sin A\\)). Thu ngắn cạnh thứ nhất còn \\(\\frac{1}{3}\\), cạnh thứ hai còn \\(\\frac{3}{5}\\) thì diện tích thu nhỏ ngay theo tích \\(\\frac{1}{3}\\cdot\\frac{3}{5}=\\frac{1}{5}\\).',
        en: 'From \\(\\frac{1}{2}bc\\sin A\\), shrinking the left edge by \\(p\\) and right edge by \\(q\\) scales the shared triangle area identically by \\(p\\cdot q\\).'
      },
      derivation: {
        vi: 'Viết công thức diện tích lượng giác: \\(S_{\\triangle AMN}=\\frac{1}{2}AM\\cdot AN\\sin A\\) và \\(S_{\\triangle ABC}=\\frac{1}{2}AB\\cdot AC\\sin A\\). Chia hai vế triệt tiêu gọn \\(\\frac{1}{2}\\sin A\\) cho ngay \\(\\frac{AM}{AB}\\cdot\\frac{AN}{AC}\\).',
        en: 'Divide \\(S_{\\triangle AMN}=\\frac{1}{2}AM\\cdot AN\\sin A\\) by \\(S_{\\triangle ABC}=\\frac{1}{2}AB\\cdot AC\\sin A\\); \\(\\frac{1}{2}\\sin A\\) cancels completely.'
      },
      workedExample: {
        problem: {
          vi: 'Cho tam giác \\(ABC\\) có diện tích \\(S=60\\). Lấy \\(M, N, P\\) trên ba cạnh \\(AB, BC, CA\\) sao cho \\(AM=\\frac{1}{3}AB\\), \\(BN=\\frac{1}{4}BC\\), \\(CP=\\frac{2}{5}CA\\). Tính diện tích tam giác \\(MNP\\).',
          en: 'Triangle \\(ABC\\) has area \\(60\\). Points \\(M,N,P\\) lie on edges \\(AB,BC,CA\\) with \\(AM=\\frac{1}{3}AB\\), \\(BN=\\frac{1}{4}BC\\), and \\(CP=\\frac{2}{5}CA\\). Find the area of \\(\\triangle MNP\\).'
        },
        given: {
          vi: 'Phần bù trên các cạnh: \\(BM=\\frac{2}{3}BA\\), \\(CN=\\frac{3}{4}CB\\), \\(AP=\\frac{3}{5}AC\\).',
          en: 'Complementary fractions: \\(BM=\\frac{2}{3}BA\\), \\(CN=\\frac{3}{4}CB\\), \\(AP=\\frac{3}{5}AC\\).'
        },
        solution: {
          vi: 'Tính diện tích ba tam giác góc bằng quy tắc chung góc:<br>• \\(S_{AMP}=\\frac{AM}{AB}\\cdot\\frac{AP}{AC}\\cdot 60=\\frac{1}{3}\\cdot\\frac{3}{5}\\cdot 60=12\\).<br>• \\(S_{BMN}=\\frac{BM}{BA}\\cdot\\frac{BN}{BC}\\cdot 60=\\frac{2}{3}\\cdot\\frac{1}{4}\\cdot 60=10\\).<br>• \\(S_{CNP}=\\frac{CN}{CB}\\cdot\\frac{CP}{CA}\\cdot 60=\\frac{3}{4}\\cdot\\frac{2}{5}\\cdot 60=18\\).<br>Lấy tổng trừ ba góc: \\(S_{MNP}=60-(12+10+18)=60-40=20\\).',
          en: 'Evaluate the three corner triangles via shared-angle ratios:<br>• \\(S_{AMP}=\\frac{1}{3}\\cdot\\frac{3}{5}\\cdot 60=12\\).<br>• \\(S_{BMN}=\\frac{2}{3}\\cdot\\frac{1}{4}\\cdot 60=10\\).<br>• \\(S_{CNP}=\\frac{3}{4}\\cdot\\frac{2}{5}\\cdot 60=18\\).<br>Subtracting from the whole: \\(S_{MNP}=60-(12+10+18)=20\\).'
        },
        verification: {
          vi: 'Kiểm công thức Routh cho tam giác lõi: với tỉ lệ góc phân hoạch \\((x,y,z)=(\\frac{1}{3},\\frac{1}{4},\\frac{2}{5})\\), tỉ số diện tích phần lõi cũng tính được trực tiếp thành \\((1-\\frac{1}{5}-\\frac{1}{6}-\\frac{3}{10})=1-\\frac{20}{30}=\\frac{1}{3}\\), và \\(\\frac{1}{3}\\cdot 60=20\\).',
          en: 'Fraction check: \\(1-(\\frac{1}{5}+\\frac{1}{6}+\\frac{3}{10})=1-\\frac{20}{30}=\\frac{1}{3}\\), and \\(\\frac{1}{3}\\cdot 60=20\\).'
        }
      },
      whenNotToUse: {
        vi: 'Không ghép tỉ số hai cạnh KHÔNG xuất phát từ cùng một đỉnh tam giác chung, và tránh dùng phép trừ trực tiếp khi một điểm chia nằm ngoài đoạn cạnh (lúc đó tam giác góc nhô ra ngoài nên diện tích có thể mang dấu âm).',
        en: 'Never multiply side ratios from DIFFERENT vertices, and do not subtract corner areas naively if any subdivision point lies on a side extension.'
      },
      commonMistakes: {
        vi: 'Lấy nhầm phần tỉ số đoạn (ví dụ quên lấy \\(1-\\frac{1}{3}=\\frac{2}{3}\\) cho đoạn \\(BM\\)), hoặc nhầm cộng thêm thay vì trừ đi khỏi \\(S_{ABC}\\).',
        en: 'Forgetting to take complements like \\(1-1/3=2/3\\) when switching from vertex \\(A\\) to vertex \\(B\\).'
      },
      practice: [
        {
          id: 'area-p1',
          kind: 'recognition',
          question: {
            vi: 'Tam giác \\(ABC\\) có diện tích \\(40\\). Trên cạnh \\(AB\\) lấy \\(M\\) sao cho \\(AM=\\frac{1}{2}AB\\), trên cạnh \\(AC\\) lấy \\(N\\) sao cho \\(AN=\\frac{3}{5}AC\\). Tính diện tích \\(\\triangle AMN\\).',
            en: 'Triangle \\(ABC\\) has area \\(40\\). Points \\(M\\) on \\(AB\\) and \\(N\\) on \\(AC\\) satisfy \\(AM=\\frac{1}{2}AB\\) and \\(AN=\\frac{3}{5}AC\\). Find \\(S_{\\triangle AMN}\\).'
          },
          answer: '12',
          accepted: ['12'],
          hint: {
            vi: 'Nhân hai tỉ số \\(\\frac{1}{2}\\cdot\\frac{3}{5}\\) với \\(40\\).',
            en: 'Multiply \\(\\frac{1}{2}\\cdot\\frac{3}{5}\\cdot 40\\).'
          },
          explanation: {
            vi: '\\(S_{\\triangle AMN}=\\frac{1}{2}\\cdot\\frac{3}{5}\\cdot 40=12\\).',
            en: '\\(S_{\\triangle AMN}=\\frac{1}{2}\\cdot\\frac{3}{5}\\cdot 40=12\\).'
          }
        },
        {
          id: 'area-p2',
          kind: 'application',
          question: {
            vi: 'Tam giác \\(ABC\\) diện tích \\(36\\), lấy \\(M,N,P\\) lần lượt trên \\(AB,BC,CA\\) sao cho \\(AM=\\frac{1}{2}AB\\), \\(BN=\\frac{1}{3}BC\\), \\(CP=\\frac{1}{3}CA\\). Tính diện tích \\(\\triangle MNP\\).',
            en: 'Triangle \\(ABC\\) has area \\(36\\). Points \\(M,N,P\\) on \\(AB,BC,CA\\) satisfy \\(AM=\\frac{1}{2}AB\\), \\(BN=\\frac{1}{3}BC\\), and \\(CP=\\frac{1}{3}CA\\). Find \\(S_{\\triangle MNP}\\).'
          },
          answer: '10',
          accepted: ['10'],
          hint: {
            vi: 'Tính diện tích 3 góc \\(AMP, BMN, CNP\\) (với \\(AP=\\frac{2}{3}AC\\), \\(BM=\\frac{1}{2}BA\\), \\(CN=\\frac{2}{3}CB\\)) rồi lấy \\(36\\) trừ đi.',
            en: 'Compute the three corner areas \\(\\frac{1}{2}\\cdot\\frac{2}{3}\\), \\(\\frac{1}{2}\\cdot\\frac{1}{3}\\), \\(\\frac{2}{3}\\cdot\\frac{1}{3}\\) times \\(36\\) and subtract.'
          },
          explanation: {
            vi: '\\(S_{AMP}=\\frac{1}{2}\\cdot\\frac{2}{3}\\cdot 36=12\\); \\(S_{BMN}=\\frac{1}{2}\\cdot\\frac{1}{3}\\cdot 36=6\\); \\(S_{CNP}=\\frac{2}{3}\\cdot\\frac{1}{3}\\cdot 36=8\\). Vậy \\(S_{MNP}=36-(12+6+8)=10\\).',
            en: 'Corners are \\(12, 6, 8\\); subtracting from \\(36\\) leaves \\(S_{MNP}=10\\).'
          }
        }
      ],
      relatedEntryIds: ['geom-centroid-ratio', 'geom-midpoint-midline'],
      relatedSimulationIds: ['triangle'],
      sources: [{ type: 'curriculum', label: { vi: 'Toán 8 & 10 — Công thức diện tích tam giác & tỉ số', en: 'Grade 8–10 Math — Area Ratio Method' } }],
      tree: [{ vi: 'Diện tích', en: 'Area' }, { vi: 'Tỉ số góc chung', en: 'Shared Angle Ratio' }],
      addedOrder: 29,
      usefulScore: 97
    },

    {
      id: 'geom-similar-elimination',
      slug: 'geom-similar-elimination',
      subject: 'mathematics',
      topic: { vi: 'Hình học phẳng', en: 'Plane Geometry' },
      grade: ['8', '10'],
      difficulty: 'intermediate',
      entryType: 'shortcut',
      prerequisites: ['geom-midpoint-midline'],
      estimatedMinutes: 8,
      title: {
        vi: 'Tam giác đồng dạng khử ẩn phụ (đường cao vuông & trung bình điều hòa hình thang)',
        en: 'Similar Triangles to Eliminate Unknowns (Altitude & Harmonic Trapezoid)'
      },
      summary: {
        vi: 'Cặp tam giác đồng dạng rút gọn phép tính thành tỉ lệ thức không cần ẩn trung gian: từ hệ thức đường cao \\(h^2=b\'c\'\\) đến đoạn qua giao hai đường chéo hình thang \\(MN=\\frac{2ab}{a+b}\\).',
        en: 'Similar triangles bypass missing edge lengths via clean proportions—producing right-triangle altitude \\(h^2=p\\cdot q\\) and the trapezoid harmonic cross-segment \\(\\frac{2ab}{a+b}\\).'
      },
      formulas: [
        '\\triangle ABC\\text{ vuông tại }A,\\;AH\\perp BC\\implies AH^2=HB\\cdot HC,\\;AB^2=BH\\cdot BC',
        '\\text{Hình thang }AB\\parallel CD,\\;O=AC\\cap BD,\\;MN\\parallel AB\\text{ qua }O\\implies MN=\\frac{2\\cdot AB\\cdot CD}{AB+CD}'
      ],
      problemSolved: {
        vi: 'Tính trực tiếp độ dài đoạn cắt qua giao điểm đường chéo hình thang mà không cần biết chiều cao hay cạnh bên, hoặc tính đường cao tam giác vuông chỉ từ hai hình chiếu cạnh.',
        en: 'Compute the parallel segment through a trapezoid diagonal intersection without knowing height or legs, and recover right altitudes from leg projections.'
      },
      recognitionClues: {
        vi: 'Xuất hiện hình đồng hồ cát (hai đường song song cắt bởi hai cát tuyến tạo giao điểm \\(O\\)) hoặc tam giác vuông có đường cao từ đỉnh góc vuông.',
        en: 'Bow-tie parallel triangles meeting at diagonal intersection \\(O\\), or right-triangle altitude onto hypotenuse.'
      },
      conditions: {
        vi: 'Hệ thức \\(h^2=b\'c\'\\) CHỈ đúng khi \\(\\widehat{BAC}=90^\\circ\\) và \\(AH\\perp BC\\). Công thức điều hòa \\(\\frac{2ab}{a+b}\\) yêu cầu đường \\(MN\\) đi ĐÚNG qua giao điểm \\(O\\) của hai đường chéo và song song hai đáy (khác hoàn toàn với đường trung bình \\(\\frac{a+b}{2}\\)!).',
        en: 'Altitude identity \\(h^2=p\\cdot q\\) demands an exact \\(90^\\circ\\) vertex. The harmonic length \\(\\frac{2ab}{a+b}\\) applies strictly to the segment through diagonal intersection \\(O\\), NOT the midline (\\(\\frac{a+b}{2}\\))!'
      },
      intuition: {
        vi: 'Tỉ số song song bảo toàn dọc mọi cát tuyến: từ \\(O\\) sang đáy nhỏ \\(a\\) hay đáy lớn \\(b\\), đoạn \\(OM\\) và \\(ON\\) đều bằng nhau và chia đoạn chiều cao theo đúng tỉ lệ \\(a:b\\), tự động sinh ra trung bình điều hòa!',
        en: 'Bow-tie similarity locks both halves \\(OM\\) and \\(ON\\) equal to \\(\\frac{ab}{a+b}\\), automatically producing the harmonic mean when added!'
      },
      derivation: {
        vi: '1) Trong hình thang \\(AB\\parallel CD\\): \\(\\triangle OAB\\sim\\triangle OCD\\implies \\frac{OA}{OC}=\\frac{a}{b}\\implies \\frac{OC}{AC}=\\frac{b}{a+b}\\).<br>2) Vì \\(OM\\parallel AB\\), theo Thales trong \\(\\triangle ACD\\): \\(\\frac{OM}{CD}=\\frac{AO}{AC}\\dots\\) chính xác hơn trong \\(\\triangle ABD\\): \\(\\frac{OM}{a}=\\frac{DM}{DA}=\\frac{OC}{AC}=\\frac{b}{a+b}\\implies OM=\\frac{ab}{a+b}\\).<br>3) Tương tự \\(ON=\\frac{ab}{a+b}\\implies MN=2\\cdot\\frac{ab}{a+b}=\\frac{2ab}{a+b}\\).',
        en: '1) \\(\\triangle OAB\\sim\\triangle OCD\\implies \\frac{AO}{AC}=\\frac{a}{a+b}\\implies \\frac{OC}{AC}=\\frac{b}{a+b}\\).<br>2) By Thales in \\(\\triangle ABC\\): \\(\\frac{ON}{AB}=\\frac{OC}{AC}=\\frac{b}{a+b}\\implies ON=\\frac{ab}{a+b}\\); symmetrically in \\(\\triangle ABD\\), \\(OM=\\frac{ab}{a+b}\\), summing to \\(\\frac{2ab}{a+b}\\).'
      },
      workedExample: {
        problem: {
          vi: 'Hình thang \\(ABCD\\) (\\(AB\\parallel CD\\)) có hai đáy \\(AB=6\\), \\(CD=10\\) (không cho chiều cao hay góc!). Hai đường chéo cắt nhau tại \\(O\\), đường thẳng qua \\(O\\) song song với hai đáy cắt \\(AD, BC\\) tại \\(M,N\\). Tính \\(MN\\).',
          en: 'Trapezoid \\(ABCD\\) has parallel bases \\(AB=6\\) and \\(CD=10\\) (no height or side angles given). A line through diagonal intersection \\(O\\) parallel to the bases meets \\(AD,BC\\) at \\(M,N\\). Find \\(MN\\).'
        },
        given: {
          vi: '\\(a=AB=6\\), \\(b=CD=10\\), \\(MN\\parallel AB\\parallel CD\\) và đi qua \\(O=AC\\cap BD\\).',
          en: '\\(a=6, b=10\\), \\(MN\\parallel AB\\) passing through \\(AC\\cap BD\\).'
        },
        solution: {
          vi: 'Áp dụng công thức đồng dạng qua giao đường chéo:<br>\\(\\frac{1}{OM}=\\frac{1}{AB}+\\frac{1}{CD}\\implies OM=ON=\\frac{6\\cdot 10}{6+10}=\\frac{60}{16}=3.75\\).<br>Vậy \\(MN=OM+ON=7.5\\).',
          en: 'Each half equals \\(\\frac{ab}{a+b}=\\frac{6\\cdot 10}{6+10}=3.75\\), giving total cross-segment \\(MN=2(3.75)=7.5\\).'
        },
        verification: {
          vi: 'Thử nghiệm hình thang vuông chiều cao \\(h=16\\), \\(A(0,16), B(6,16), D(0,0), C(10,0)\\). Đường chéo cắt tại \\(O\\) có hoành độ chia theo tỉ lệ \\(6:10\\): tung độ \\(y_O=10\\). Khi đó \\(MN=7.5\\) đúng nhỏ hơn đường trung bình \\(\\frac{6+10}{2}=8\\) vì \\(O\\) lệch về phía đáy nhỏ \\(AB\\)!',
          en: 'Coordinate check at height \\(16\\): \\(O\\) sits at \\(y=10\\) (closer to the shorter top base \\(6\\)), giving width \\(7.5<8\\) (shorter than the midline \\(8\\)).'
        }
      },
      whenNotToUse: {
        vi: 'Không thay công thức \\(\\frac{2ab}{a+b}\\) bằng trung bình cộng \\(\\frac{a+b}{2}\\) (đó là đường trung bình đi qua trung điểm hai cạnh bên, luôn lớn hơn \\(MN\\) khi \\(a\\ne b\\)!), và không dùng \\(h^2=b\'c\'\\) cho tam giác không vuông.',
        en: 'Do not confuse the diagonal-intersection segment \\(\\frac{2ab}{a+b}\\) (harmonic mean) with the midline \\(\\frac{a+b}{2}\\) (arithmetic mean), and never use \\(h^2=b\'c\'\\) in non-right triangles.'
      },
      commonMistakes: {
        vi: 'Quên nhân đôi \\(OM\\) (chỉ tính \\(\\frac{ab}{a+b}\\) mà quên \\(MN=OM+ON\\)), hoặc gán nhầm tỉ số \\(AB/CD\\) thành tỉ số không đúng chiều.',
        en: 'Returning \\(OM=\\frac{ab}{a+b}\\) instead of doubling it to get full \\(MN=\\frac{2ab}{a+b}\\).'
      },
      practice: [
        {
          id: 'sim-p1',
          kind: 'recognition',
          question: {
            vi: 'Cho tam giác \\(ABC\\) vuông tại \\(A\\) có đường cao \\(AH\\). Biết \\(BH=9\\) và \\(CH=16\\). Tính độ dài đường cao \\(AH\\).',
            en: 'Right triangle \\(ABC\\) (\\(\\widehat{A}=90^\\circ\\)) has altitude \\(AH\\) with \\(BH=9\\) and \\(CH=16\\). Find \\(AH\\).'
          },
          answer: '12',
          accepted: ['12'],
          hint: {
            vi: 'Dùng \\(AH^2=BH\\cdot CH\\).',
            en: 'Use \\(AH^2=BH\\cdot CH\\).'
          },
          explanation: {
            vi: '\\(AH=\\sqrt{9\\cdot 16}=\\sqrt{144}=12\\).',
            en: '\\(AH=\\sqrt{9\\cdot 16}=12\\).'
          }
        },
        {
          id: 'sim-p2',
          kind: 'application',
          question: {
            vi: 'Hình thang \\(ABCD\\) (\\(AB\\parallel CD\\)) có \\(AB=6\\), \\(CD=12\\). Đường thẳng qua giao điểm \\(O\\) của hai đường chéo và song song hai đáy cắt hai cạnh bên tại \\(M,N\\). Tính \\(MN\\).',
            en: 'Trapezoid \\(ABCD\\) (\\(AB\\parallel CD\\)) has bases \\(AB=6\\) and \\(CD=12\\). A line through the diagonal intersection \\(O\\) parallel to the bases meets the legs at \\(M,N\\). Find \\(MN\\).'
          },
          answer: '8',
          accepted: ['8'],
          hint: {
            vi: 'Áp dụng \\(MN=\\frac{2ab}{a+b}\\).',
            en: 'Compute \\(MN=\\frac{2ab}{a+b}\\).'
          },
          explanation: {
            vi: '\\(MN=\\frac{2\\cdot 6\\cdot 12}{6+12}=\\frac{144}{18}=8\\).',
            en: '\\(MN=\\frac{144}{18}=8\\).'
          }
        }
      ],
      relatedEntryIds: ['geom-area-proportion', 'geom-midpoint-midline'],
      relatedSimulationIds: ['triangle'],
      sources: [{ type: 'curriculum', label: { vi: 'Toán 8 & 9 — Tam giác đồng dạng & hệ thức lượng', en: 'Grade 8–9 Math — Similar Triangles & Mean Harmonics' } }],
      tree: [{ vi: 'Đồng dạng', en: 'Similarity' }, { vi: 'Tỉ lệ ẩn', en: 'Eliminate Unknowns' }],
      addedOrder: 30,
      usefulScore: 94
    },

    {
      id: 'geom-auxiliary-decomp',
      slug: 'geom-auxiliary-decomp',
      subject: 'mathematics',
      topic: { vi: 'Hình học & Hệ thức lượng', en: 'Geometry & Trigonometry' },
      grade: ['9', '10'],
      difficulty: 'intermediate',
      entryType: 'formula',
      prerequisites: ['geom-area-proportion'],
      estimatedMinutes: 8,
      title: {
        vi: 'Tính chất & độ dài phân giác trong qua phép tách diện tích',
        en: 'Angle Bisector Theorem & Length Formula via Area Decomposition'
      },
      summary: {
        vi: 'Kẻ đường phân giác chia góc thành hai nửa bằng nhau không chỉ cho tỉ lệ cắt đáy \\(\\frac{DB}{DC}=\\frac{AB}{AC}\\), mà ghép phương trình diện tích \\(S_{ABD}+S_{ACD}=S_{ABC}\\) ra ngay công thức độ dài phân giác trong một dòng.',
        en: 'An angle bisector immediately splits the opposite side as \\(\\frac{DB}{DC}=\\frac{AB}{AC}\\), and summing the two sub-triangle areas yields a closed-form bisector length.'
      },
      formulas: [
        'AD\\text{ là phân giác }\\widehat{BAC}\\implies \\frac{DB}{DC}=\\frac{AB}{AC}',
        '\\ell_a=AD=\\frac{2bc\\cos(A/2)}{b+c}'
      ],
      problemSolved: {
        vi: 'Tìm đoạn chia trên cạnh đáy bởi phân giác, tính độ dài đường phân giác trong khi biết hai cạnh kề và góc xen giữa (đặc biệt góc \\(60^\\circ, 90^\\circ, 120^\\circ\\)).',
        en: 'Partition the opposite edge and calculate internal angle-bisector length directly from two adjacent sides and the included angle.'
      },
      recognitionClues: {
        vi: 'Tam giác biết hai cạnh \\(b,c\\) kề góc \\(A\\) (thường góc \\(60^\\circ, 90^\\circ, 120^\\circ\\) để \\(\\cos(A/2)\\) đẹp) và nhắc đến đường phân giác trong \\(AD\\).',
        en: 'A triangle mentions an internal angle bisector alongside adjacent edges \\(b,c\\) and angle \\(A\\) (often \\(60^\\circ, 90^\\circ, 120^\\circ\\)).'
      },
      conditions: {
        vi: 'Công thức cộng diện tích và dấu cộng \\(b+c\\) ở mẫu chỉ dùng cho PHÂN GIÁC TRONG (vì tia phân giác nằm giữa hai cạnh). Phân giác ngoài thỏa mãn \\(\\frac{DB}{DC}=\\frac{AB}{AC}\\) về tỉ số nhưng điểm \\(D\\) nằm ngoài đoạn \\(BC\\), còn công thức độ dài phân giác ngoài dùng \\(|b-c|\\) ở mẫu cùng \\(\\sin(A/2)\\) (không tồn tại khi \\(b=c\\) vì phân giác ngoài song song đáy!).',
        en: 'Area summation holds only for the INTERNAL angle bisector (when \\(AD\\) splits \\(\\triangle ABC\\)). An external bisector divides \\(BC\\) externally and fails to intersect line \\(BC\\) altogether when \\(b=c\\) (becoming parallel to \\(BC\\)).'
      },
      intuition: {
        vi: 'Mọi điểm trên tia phân giác cách đều hai cạnh góc, nên hai tam giác bên trái và bên phải có chung chiều cao hạ xuống hai cạnh — tỉ số diện tích lập tức bằng tỉ số hai cạnh kề, đồng thời tổng diện tích chốt chặt độ dài đường chia.',
        en: 'Equidistance from the bisector to both sides equates the sub-triangle altitudes, linking edge ratios directly while total area pins down bisector length.'
      },
      derivation: {
        vi: '1) Vì điểm \\(D\\) trên phân giác cách đều \\(AB, AC\\) khoảng \\(h\\): \\(\\frac{DB}{DC}=\\frac{S_{ABD}}{S_{ACD}}=\\frac{\\frac{1}{2}AB\\cdot h}{\\frac{1}{2}AC\\cdot h}=\\frac{AB}{AC}\\).<br>2) Mặt khác: \\(\\frac{1}{2}b\\ell_a\\sin\\frac{A}{2}+\\frac{1}{2}c\\ell_a\\sin\\frac{A}{2}=\\frac{1}{2}bc\\sin A\\). Rút gọn \\(\\frac{1}{2}\\) và thay \\(\\sin A=2\\sin\\frac{A}{2}\\cos\\frac{A}{2}\\): \\(\\ell_a(b+c)=2bc\\cos\\frac{A}{2}\\implies \\ell_a=\\frac{2bc\\cos(A/2)}{b+c}\\).',
        en: '1) Equal distance \\(h\\) to sides gives \\(\\frac{DB}{DC}=\\frac{S_{ABD}}{S_{ACD}}=\\frac{AB}{AC}\\).<br>2) Writing \\(S_{ABD}+S_{ACD}=S_{ABC}\\) as \\(\\frac{1}{2}(b+c)\\ell_a\\sin\\frac{A}{2}=\\frac{1}{2}bc(2\\sin\\frac{A}{2}\\cos\\frac{A}{2})\\) immediately gives \\(\\ell_a=\\frac{2bc\\cos(A/2)}{b+c}\\).'
      },
      workedExample: {
        problem: {
          vi: 'Cho tam giác \\(ABC\\) có \\(AB=10\\), \\(AC=15\\) và \\(\\widehat{BAC}=120^\\circ\\). Vẽ đường phân giác trong \\(AD\\). Tính độ dài \\(AD\\).',
          en: 'In \\(\\triangle ABC\\) with \\(AB=10\\), \\(AC=15\\), and \\(\\widehat{BAC}=120^\\circ\\), let \\(AD\\) be the internal angle bisector. Find \\(AD\\).'
        },
        given: {
          vi: '\\(c=10, b=15, A=120^\\circ\\implies \\frac{A}{2}=60^\\circ\\).',
          en: '\\(c=10, b=15, A=120^\\circ\\implies A/2=60^\\circ\\).'
        },
        solution: {
          vi: 'Áp dụng công thức tách diện tích (\\(S_{ABD}+S_{ACD}=S_{ABC}\\)):<br>\\(\\frac{1}{2}\\cdot 10\\cdot AD\\sin 60^\\circ + \\frac{1}{2}\\cdot 15\\cdot AD\\sin 60^\\circ = \\frac{1}{2}\\cdot 10\\cdot 15\\sin 120^\\circ\\).<br>Vì \\(\\sin 120^\\circ=\\sin 60^\\circ\\ne 0\\), chia cả hai vế cho \\(\\frac{1}{2}\\sin 60^\\circ\\):<br>\\((10+15)AD=150\\implies 25\\,AD=150\\implies AD=6\\).',
          en: 'Using \\(AD=\\frac{2bc\\cos(A/2)}{b+c}\\): \\(AD=\\frac{2(15)(10)\\cos 60^\\circ}{15+10}=\\frac{300(0.5)}{25}=\\frac{150}{25}=6\\).'
        },
        verification: {
          vi: 'Thử công thức trực tiếp: \\(\\frac{2\\cdot 15\\cdot 10\\cdot \\cos 60^\\circ}{15+10}=\\frac{300\\cdot 0.5}{25}=6\\), và kiểm định lý hàm côsin tìm \\(BC=\\sqrt{100+225+150}=\\sqrt{475}=5\\sqrt{19}\\), chia \\(BD=2\\sqrt{19}, CD=3\\sqrt{19}\\) thỏa mãn hệ thức Stewart: \\(AD^2=10\\cdot 15 - 2\\sqrt{19}\\cdot 3\\sqrt{19}=150-114=36\\implies AD=6\\)!',
          en: 'Stewart theorem check: \\(BC=\\sqrt{100+225+150}=5\\sqrt{19}\\), splitting into \\(2\\sqrt{19}\\) and \\(3\\sqrt{19}\\), giving \\(AD^2=150-(2\\sqrt{19})(3\\sqrt{19})=150-114=36\\implies AD=6\\).'
        }
      },
      whenNotToUse: {
        vi: 'Không ghép nhầm \\(DB\\) với \\(AC\\) trong định lý phân giác (đoạn \\(DB\\) kề đỉnh \\(B\\) phải đi cặp với cạnh \\(AB\\)!), và nhớ chia đôi góc \\(A\\) thành \\(\\frac{A}{2}\\) khi lấy \\(\\cos(A/2)\\).',
        en: 'Never match segment \\(DB\\) with opposite side \\(AC\\) (keep adjacent pairs \\(DB\\leftrightarrow AB\\) and \\(DC\\leftrightarrow AC\\)!), and remember to halve \\(A\\) inside \\(\\cos(A/2)\\).'
      },
      commonMistakes: {
        vi: 'Quên yếu tố \\(2\\) ở tử số \\(\\frac{2bc\\cos(A/2)}{b+c}\\), hoặc thay thẳng \\(\\cos A\\) thay vì \\(\\cos(A/2)\\).',
        en: 'Forgetting the factor of \\(2\\) in the numerator, or using \\(\\cos A\\) instead of \\(\\cos(A/2)\\).'
      },
      practice: [
        {
          id: 'bis-p1',
          kind: 'recognition',
          question: {
            vi: 'Cho tam giác \\(ABC\\) có \\(AB=8\\), \\(AC=12\\), \\(BC=15\\). Đường phân giác trong \\(AD\\) cắt cạnh \\(BC\\) tại \\(D\\). Tính độ dài đoạn \\(BD\\).',
            en: 'Triangle \\(ABC\\) has \\(AB=8\\), \\(AC=12\\), and \\(BC=15\\). Internal angle bisector \\(AD\\) meets \\(BC\\) at \\(D\\). Find \\(BD\\).'
          },
          answer: '6',
          accepted: ['6'],
          hint: {
            vi: 'Chia \\(BC=15\\) theo tỉ lệ \\(AB:AC=8:12=2:3\\).',
            en: 'Split \\(BC=15\\) in ratio \\(8:12=2:3\\).'
          },
          explanation: {
            vi: '\\(\\frac{BD}{BC}=\\frac{AB}{AB+AC}=\\frac{8}{20}=\\frac{2}{5}\\implies BD=\\frac{2}{5}\\cdot 15=6\\).',
            en: '\\(BD=\\frac{8}{8+12}\\cdot 15=6\\).'
          }
        },
        {
          id: 'bis-p2',
          kind: 'application',
          question: {
            vi: 'Cho tam giác \\(ABC\\) có \\(AB=6\\), \\(AC=12\\) và \\(\\widehat{BAC}=120^\\circ\\). Tính độ dài đường phân giác trong \\(AD\\).',
            en: 'Triangle \\(ABC\\) has \\(AB=6\\), \\(AC=12\\), and \\(\\widehat{BAC}=120^\\circ\\). Find the length of internal angle bisector \\(AD\\).'
          },
          answer: '4',
          accepted: ['4'],
          hint: {
            vi: 'Dùng \\(AD=\\frac{2bc\\cos 60^\\circ}{b+c}\\).',
            en: 'Evaluate \\(\\frac{2(6)(12)\\cos 60^\\circ}{6+12}\\).'
          },
          explanation: {
            vi: '\\(AD=\\frac{2\\cdot 6\\cdot 12\\cdot 0.5}{6+12}=\\frac{72}{18}=4\\).',
            en: '\\(AD=\\frac{72}{18}=4\\).'
          }
        }
      ],
      relatedEntryIds: ['geom-area-proportion', 'geom-similar-elimination'],
      relatedSimulationIds: ['triangle'],
      sources: [{ type: 'curriculum', label: { vi: 'Toán 8 & 10 — Tính chất đường phân giác & diện tích', en: 'Grade 8–10 Math — Angle Bisector Theorem' } }],
      tree: [{ vi: 'Đường phụ', en: 'Auxiliary Lines' }, { vi: 'Phân giác', en: 'Angle Bisector' }],
      addedOrder: 31,
      usefulScore: 94
    },

    // --- 4.4 PROBABILITY AND STATISTICS (5) ---
    {
      id: 'prob-complement',
      slug: 'prob-complement',
      subject: 'mathematics',
      topic: { vi: 'Xác suất & Tổ hợp', en: 'Probability & Combinatorics' },
      grade: ['10'],
      difficulty: 'foundation',
      entryType: 'problem-solving-technique',
      prerequisites: ['combinatorics-basic'],
      estimatedMinutes: 7,
      title: {
        vi: 'Chiến thuật biến cố đối: hóa giải từ khóa "Ít nhất một"',
        en: 'Complementary Counting & Probability for "At Least One"'
      },
      summary: {
        vi: 'Thay vì chia hàng loạt trường hợp 1, 2, 3,... dễ đếm sót hoặc đếm trùng, lấy toàn bộ không gian mẫu trừ đi đúng một trường hợp phủ định "không có phần tử nào".',
        en: 'Instead of summing messy cases (1, 2, 3, ...), subtract the single clean opposite case ("none at all") from 1 or from the total count.'
      },
      formulas: [
        'P(A)=1-P(\\overline{A}),\\qquad |A|=|\\Omega|-|\\overline{A}|',
        '\\text{"Ít nhất một"}\\xleftrightarrow{\\text{phủ định}}\\text{"Không có cái nào (tất cả đều ngược lại)"}'
      ],
      problemSolved: {
        vi: 'Tính xác suất hoặc đếm số cách chọn khi điều kiện chứa "ít nhất 1", "tồn tại", hoặc "không tất cả giống nhau".',
        en: 'Solve counting or probability problems gated by phrases like "at least one", "not all equal", or "never two missing".'
      },
      recognitionClues: {
        vi: 'Đề có cụm từ "ít nhất 1", "có tối thiểu 1", "không toàn là...", hoặc đếm trực tiếp cần tách từ 3 trường hợp trở lên trong khi phần phủ định chỉ có đúng 1 trường hợp.',
        en: 'Prompt contains "at least one" or "not all", or direct counting splinters into 3+ cases while its negation is a single uniform case.'
      },
      conditions: {
        vi: 'Cả tập thuận \\(A\\) và tập đối \\(\\overline{A}\\) phải TẠO THÀNH PHÂN HOẠCH HOÀN CHỈNH của không gian \\(\\Omega\\) (tức \\(A\\cup\\overline{A}=\\Omega\\) và \\(A\\cap\\overline{A}=\\emptyset\\)). Đặc biệt cẩn trọng khi dùng với cụm "ít nhất \\(A\\) VÀ ít nhất \\(B\\)" — phủ định của ("cả A và B") là ("thiếu A HOẶC thiếu B"), không phải ("thiếu cả hai")!',
        en: '\\(A\\) and \\(\\overline{A}\\) must be mutually exclusive and exhaustive (\\(A\\cap\\overline{A}=\\emptyset,\\;A\\cup\\overline{A}=\\Omega\\)). Watch De Morgan trap: the negation of "(at least one A) AND (at least one B)" is "(no A) OR (no B)", NOT "(no A AND no B)"!'
      },
      intuition: {
        vi: 'Đếm số hạt đậu đen trong rổ 1000 hạt gồm 995 hạt đen và 5 hạt trắng: đếm ngược 5 hạt trắng rồi lấy \\(1000-5=995\\) vừa nhanh gấp trăm lần vừa không bao giờ nhầm.',
        en: 'If a jar of 1000 beans has 995 black and 5 white, counting the 5 white beans and subtracting from 1000 beats counting 995 directly.'
      },
      derivation: {
        vi: 'Theo tiên đề xác suất trên tập hữu hạn đẳng xác suất (hoặc tổng quát): vì \\(\\Omega=A\\sqcup\\overline{A}\\) là hợp rời rạc nên \\(|\\Omega|=|A|+|\\overline{A}|\\) và \\(P(A)+P(\\overline{A})=P(\\Omega)=1\\implies P(A)=1-P(\\overline{A})\\).',
        en: 'Since \\(\\Omega\\) partitions disjointly into \\(A\\) and \\(\\overline{A}\\), \\(|\\Omega|=|A|+|\\overline{A}|\\) and \\(P(A)+P(\\overline{A})=1\\).'
      },
      workedExample: {
        problem: {
          vi: 'Có bao nhiêu số tự nhiên có \\(3\\) chữ số ĐÔI MỘT KHÁC NHAU sao cho trong số đó có ÍT NHẤT một chữ số chẵn?',
          en: 'How many 3-digit natural numbers with DISTINCT digits contain AT LEAST ONE even digit?'
        },
        given: {
          vi: 'Chữ số hàng trăm khác \\(0\\). Tập chữ số lẻ \\(\\{1,3,5,7,9\\}\\) gồm 5 chữ số.',
          en: 'Leading digit nonzero; odd digits are \\(\\{1,3,5,7,9\\}\\) (5 digits).'
        },
        solution: {
          vi: '1) Đếm tổng số có 3 chữ số khác nhau (\\(|\\Omega|\\)):<br>• Hàng trăm \\(\\ne 0\\): 9 cách; hàng chục: 9 cách (kể cả 0); hàng đơn vị: 8 cách.<br>\\(|\\Omega|=9\\cdot 9\\cdot 8=648\\).<br>2) Biến cố đối \\(\\overline{A}\\): cả 3 chữ số ĐỀU LÀ SỐ LẺ khác nhau (lấy từ 5 số lẻ \\(\\{1,3,5,7,9\\}\\), không số nào bằng 0):<br>\\(|\\overline{A}|=5\\cdot 4\\cdot 3=60\\).<br>3) Kết quả: \\(|A|=648-60=588\\) số.',
          en: '1) Total 3-digit numbers with distinct digits: \\(9\\cdot 9\\cdot 8=648\\) (hundreds nonzero, tens can use 0).<br>2) Complement (all 3 digits odd and distinct from \\(\\{1,3,5,7,9\\}\\)): \\(5\\cdot 4\\cdot 3=60\\).<br>3) Answer: \\(648-60=588\\).'
        },
        verification: {
          vi: 'Nếu tính trực tiếp phải chia các vị trí chữ số 0 riêng với 2,4,6,8 ở 3 trường hợp (1 chẵn, 2 chẵn, 3 chẵn): 3 chẵn là \\(4\\cdot 4\\cdot 3=48\\), 2 chẵn + 1 lẻ là \\(4\\cdot 4\\cdot 5+4\\cdot 5\\cdot 4\\dots\\) phức tạp hơn gấp bội, cộng lại đúng \\(588\\).',
          en: 'Direct counting splits across 1, 2, or 3 even digits AND leading-zero exclusions, matching \\(588\\) with far more work.'
        }
      },
      whenNotToUse: {
        vi: 'Không tự ý đổi "ít nhất một nam VÀ ít nhất một nữ" thành lấy tổng trừ đi "(0 nam) và (0 nữ)" mà quên trường hợp xen lẫn; khi bài có RÀNG BUỘC KÉP thì đôi khi đếm tổng trừ hai nhánh hợp bằng bao hàm – loại trừ: \\(|\\overline{A}\\cup\\overline{B}|=|\\overline{A}|+|\\overline{B}|-|\\overline{A}\\cap\\overline{B}|\\).',
        en: 'For "at least one boy AND at least one girl", subtracting only all-boys or all-girls without inclusion-exclusion fails if empty sets don\'t match; here all-boys and all-girls are actually disjoint when selecting \\(\\ge 1\\) person, so \\(|\\Omega|-|\\text{all B}|-|\\text{all G}|\\) works—always verify whether the two forbidden sets overlap!'
      },
      commonMistakes: {
        vi: 'Quên trừ đi từ \\(1\\) (trả lời nhầm bằng xác suất phần bù \\(P(\\overline{A})\\)!), hoặc phủ định sai từ "ít nhất 2" thành "bằng 0" (phủ định đúng của "\\(\\ge 2\\)" là "0 hoặc 1").',
        en: 'Stopping at \\(P(\\overline{A})\\) and forgetting \\(1-P(\\overline{A})\\), or negating "\\(\\ge 2\\)" as "0" instead of "0 or 1".'
      },
      practice: [
        {
          id: 'comp-p1',
          kind: 'recognition',
          question: {
            vi: 'Tung một đồng xu cân đối 4 lần liên tiếp. Tính xác suất để có ÍT NHẤT một lần xuất hiện mặt Ngửa (viết dạng phân số hoặc thập phân).',
            en: 'A fair coin is tossed 4 times. Find the probability of getting AT LEAST ONE Head (fraction or decimal).'
          },
          answer: '15/16',
          accepted: ['15/16', '0.9375', '0,9375'],
          hint: {
            vi: 'Biến cố đối là cả 4 lần đều ra Sấp: \\((1/2)^4=1/16\\).',
            en: 'Complement is all 4 Tails: \\((1/2)^4=1/16\\).'
          },
          explanation: {
            vi: '\\(P=1-\\left(\\frac{1}{2}\\right)^4=1-\\frac{1}{16}=\\frac{15}{16}=0.9375\\).',
            en: '\\(P=1-\\frac{1}{16}=\\frac{15}{16}=0.9375\\).'
          }
        },
        {
          id: 'comp-p2',
          kind: 'application',
          question: {
            vi: 'Một tổ có 5 nam và 4 nữ. Chọn ngẫu nhiên một nhóm 3 học sinh. Có bao nhiêu cách chọn sao cho trong nhóm có ÍT NHẤT 1 bạn nữ?',
            en: 'From 5 boys and 4 girls, choose a committee of 3 students. How many selections include AT LEAST 1 girl?'
          },
          answer: '74',
          accepted: ['74'],
          hint: {
            vi: 'Lấy tổng số cách \\(C_9^3\\) trừ đi số cách chọn toàn nam \\(C_5^3\\).',
            en: 'Subtract all-boys committees \\(\\binom{5}{3}\\) from total \\(\\binom{9}{3}\\).'
          },
          explanation: {
            vi: '\\(|A|=C_9^3-C_5^3=84-10=74\\) cách (nếu chia trực tiếp \\(C_4^1C_5^2+C_4^2C_5^1+C_4^3=40+30+4=74\\)).',
            en: '\\(\\binom{9}{3}-\\binom{5}{3}=84-10=74\\).'
          }
        }
      ],
      relatedEntryIds: ['prob-disjoint-cases', 'prob-multiplication-independence'],
      relatedSimulationIds: ['probability'],
      sources: [{ type: 'curriculum', label: { vi: 'Toán 10 — Quy tắc đếm & Biến cố đối trong xác suất', en: 'Grade 10 Math — Complementary Events' } }],
      tree: [{ vi: 'Xác suất', en: 'Probability' }, { vi: 'Biến cố đối', en: 'Complement' }],
      addedOrder: 32,
      usefulScore: 99
    },

    {
      id: 'prob-multiplication-independence',
      slug: 'prob-multiplication-independence',
      subject: 'mathematics',
      topic: { vi: 'Xác suất', en: 'Probability' },
      grade: ['10', '11'],
      difficulty: 'foundation',
      entryType: 'formula',
      prerequisites: ['prob-complement'],
      estimatedMinutes: 8,
      title: {
        vi: 'Quy tắc nhân xác suất & điều kiện ĐỘC LẬP (bẫy có hoàn lại vs không hoàn lại)',
        en: 'Multiplication Rule & Independence Gate (With vs Without Replacement)'
      },
      summary: {
        vi: 'Phép nhân \\(P(A\\cap B)=P(A)\\cdot P(B)\\) CHỈ hợp lệ khi hai sự kiện độc lập nhau (như tung nhiều đồng xu, nhiều xạ thủ bắn độc lập, hoặc rút CÓ hoàn lại). Nếu rút KHÔNG hoàn lại, xác suất bước sau thay đổi theo bước trước!',
        en: 'Multiplying \\(P(A)P(B)\\) holds ONLY when events are independent (distinct trials or sampling WITH replacement); sampling WITHOUT replacement shrinks denominators and requires conditional probabilities.'
      },
      formulas: [
        'A,B\\text{ độc lập}\\iff P(A\\cap B)=P(A)\\cdot P(B)',
        '\\text{Tổng quát (có ràng buộc): }P(A\\cap B)=P(A)\\cdot P(B\\mid A)'
      ],
      problemSolved: {
        vi: 'Tính xác suất đồng thời cả hai sự kiện xảy ra, xác suất "đúng 1 người bắn trúng" hoặc "ít nhất 1 người giải được" trong các phép thử độc lập.',
        en: 'Find probabilities of joint events, exactly one success, or at least one success across independent Bernoulli-like trials.'
      },
      recognitionClues: {
        vi: 'Đề ghi rõ "hai người làm bài độc lập", "bắn độc lập vào bia", "gieo lần lượt" hoặc "lấy liên tiếp có hoàn lại / không hoàn lại".',
        en: 'Keywords like "independently", "successive rolls", "with replacement", or "without replacement".'
      },
      conditions: {
        vi: 'BẮT BUỘC phân biệt HAI KHÁI NIỆM HAY NHẦM:<br>1) Độc lập (\\(P(A\\cap B)=P(A)P(B)\\)): phép thử này không làm thay đổi xác suất của phép thử kia.<br>2) Xung khắc (\\(A\\cap B=\\emptyset\\)): hai biến cố KHÔNG THỂ xảy ra cùng lúc (tức \\(P(A\\cap B)=0\\), nên hai biến cố có xác suất dương mà xung khắc thì CHẮC CHẮN KHÔNG độc lập!). Ngoài ra, khi rút KHÔNG hoàn lại, phải hạ mẫu số và tử số bằng xác suất có điều kiện \\(P(B\\mid A)\\).',
        en: 'Never confuse INDEPENDENCE (\\(P(A\\cap B)=P(A)P(B)\\)) with MUTUAL EXCLUSIVITY (\\(P(A\\cap B)=0\\))! Two positive-probability mutually exclusive events are strongly DEPENDENT (one happening makes the other zero). Also never multiply unconditional probabilities during WITHOUT-replacement draws.'
      },
      intuition: {
        vi: 'Giống diện tích hình chữ nhật tỷ lệ \\(P(A)\\times P(B)\\): phần bị cắt dọc không phụ thuộc phần cắt ngang. Nhưng nếu bạn lấy mất một viên bi rồi không trả lại vào hộp, chiếc hộp đã thay đổi trước lượt bốc thứ hai!',
        en: 'Independence is like intersecting two unrelated bands of width \\(P(A)\\) and height \\(P(B)\\). Removing a marble without putting it back physically alters the jar for the second draw.'
      },
      derivation: {
        vi: 'Nếu lặp độc lập: chọn không gian tích Đề-các \\(\\Omega=\\Omega_1\\times\\Omega_2\\) với cặp biến cố \\(A\\times\\Omega_2\\) và \\(\\Omega_1\\times B\\), có số phần tử giao là \\(|A|\\cdot |B|\\) trên tổng số \\(|\\Omega_1|\\cdot |\\Omega_2|\\), cho ngay \\(\\frac{|A|}{\\Omega_1|}\\cdot\\frac{|B|}{|\\Omega_2|}=P(A)\\cdot P(B)\\).',
        en: 'On independent sample product spaces \\(\\Omega_1\\times\\Omega_2\\), event \\(A\\cap B\\) occupies fraction \\((|A|/|\\Omega_1|)(|B|/|\\Omega_2|)=P(A)P(B)\\).'
      },
      workedExample: {
        problem: {
          vi: 'Một hộp có \\(3\\) bi đỏ và \\(2\\) bi xanh. So sánh xác suất lấy được cả hai viên đều ĐỎ trong hai cách rút liên tiếp 2 bi:<br>(a) Rút CÓ hoàn lại (độc lập);<br>(b) Rút KHÔNG hoàn lại (phụ thuộc).',
          en: 'A box contains \\(3\\) red and \\(2\\) blue balls. Compare the probability of drawing two RED balls in sequence under:<br>(a) WITH replacement (independent);<br>(b) WITHOUT replacement (dependent).'
        },
        given: {
          vi: 'Tổng \\(5\\) bi, trong đó có \\(3\\) đỏ.',
          en: '\\(5\\) total balls, \\(3\\) red.'
        },
        solution: {
          vi: '(a) CÓ hoàn lại: lượt 2 vẫn đủ \\(3\\) đỏ trên \\(5\\) bi nên hai lượt độc lập:<br>\\(P_a=\\frac{3}{5}\\cdot\\frac{3}{5}=\\frac{9}{25}=0.36\\).<br>(b) KHÔNG hoàn lại: khi lượt 1 đã lấy 1 bi đỏ thì trong hộp chỉ còn \\(2\\) đỏ trong tổng \\(4\\) bi!<br>\\(P_b=\\frac{3}{5}\\cdot\\frac{2}{4}=\\frac{6}{20}=\\frac{3}{10}=0.30\\).',
          en: '(a) WITH replacement: jar resets to 3 red / 5 total -> independent: \\(P_a=\\frac{3}{5}\\cdot\\frac{3}{5}=0.36\\).<br>(b) WITHOUT replacement: after 1 red leaves, only 2 red remain out of 4 -> \\(P_b=\\frac{3}{5}\\cdot\\frac{2}{4}=0.30\\).'
        },
        verification: {
          vi: 'Kiểm (b) bằng tổ hợp đồng thời 2 bi từ 5 bi: \\(\\frac{C_3^2}{C_5^2}=\\frac{3}{10}=0.30\\), khớp 100%.',
          en: 'Check (b) via combinations: \\(\\binom{3}{2}/\\binom{5}{2}=3/10=0.30\\).'
        }
      },
      whenNotToUse: {
        vi: 'Không nhân \\(P(A)P(B)\\) nếu hai biến cố dùng chung một tập hữu hạn không hoàn lại, hoặc nếu tác nhân sau nhìn kết quả của tác nhân trước rồi thay đổi chiến lược.',
        en: 'Never multiply marginal probabilities when trials share a finite pool without replacement or influence each other sequentially.'
      },
      commonMistakes: {
        vi: 'Quên các biến cố xung khắc của xác suất dương KHÔNG bao giờ độc lập, hoặc nhân \\(\\frac{3}{5}\\cdot\\frac{3}{5}\\) ngay cả khi lấy một nắm 2 viên bi cùng lúc.',
        en: 'Treating simultaneous draws ("grab 2 balls") as independent \\((3/5)^2\\), or thinking mutually exclusive means independent.'
      },
      practice: [
        {
          id: 'ind-p1',
          kind: 'recognition',
          question: {
            vi: 'Hai học sinh An và Bình làm bài độc lập. Xác suất giải đúng bài toán của An là \\(0.6\\) và của Bình là \\(0.7\\). Tính xác suất để CẢ HAI bạn cùng giải đúng.',
            en: 'Students A and B work independently on a puzzle with success probabilities \\(0.6\\) and \\(0.7\\). Find the probability BOTH solve it.'
          },
          answer: '0.42',
          accepted: ['0.42', '0,42', '21/50'],
          hint: {
            vi: 'Vì hai sự kiện độc lập nên nhân hai xác suất.',
            en: 'Multiply both probabilities by independence.'
          },
          explanation: {
            vi: '\\(P(A\\cap B)=0.6\\cdot 0.7=0.42\\).',
            en: '\\(P(A\\cap B)=0.6\\cdot 0.7=0.42\\).'
          }
        },
        {
          id: 'ind-p2',
          kind: 'application',
          question: {
            vi: 'Cũng với xác suất làm đúng độc lập là \\(0.6\\) và \\(0.7\\), tính xác suất để có ÍT NHẤT MỘT trong hai bạn giải đúng bài toán.',
            en: 'With independent success probabilities \\(0.6\\) and \\(0.7\\), find the probability AT LEAST ONE solves the puzzle.'
          },
          answer: '0.88',
          accepted: ['0.88', '0,88', '22/25'],
          hint: {
            vi: 'Dùng biến cố đối "cả hai đều giải sai": \\((1-0.6)\\cdot(1-0.7)\\).',
            en: 'Use the complement "both fail": \\((1-0.6)(1-0.7)\\).'
          },
          explanation: {
            vi: '\\(P(\\text{ít nhất 1})=1-(1-0.6)(1-0.7)=1-0.4\\cdot 0.3=1-0.12=0.88\\). (Kiểm công thức cộng: \\(0.6+0.7-0.42=0.88\\)).',
            en: '\\(P=1-0.4(0.3)=1-0.12=0.88\\).'
          }
        }
      ],
      relatedEntryIds: ['prob-complement', 'prob-disjoint-cases'],
      relatedSimulationIds: ['probability'],
      sources: [{ type: 'curriculum', label: { vi: 'Toán 10–11 — Hai biến cố độc lập & quy tắc nhân xác suất', en: 'Grade 10–11 Math — Independence & Multiplication Rule' } }],
      tree: [{ vi: 'Xác suất', en: 'Probability' }, { vi: 'Quy tắc nhân', en: 'Multiplication' }],
      addedOrder: 33,
      usefulScore: 96
    },

    {
      id: 'stat-weighted-average',
      slug: 'stat-weighted-average',
      subject: 'mathematics',
      topic: { vi: 'Thống kê & Dữ liệu', en: 'Statistics & Data' },
      grade: ['10'],
      difficulty: 'foundation',
      entryType: 'calculation-method',
      prerequisites: ['mean-weighted-concept'],
      estimatedMinutes: 7,
      title: {
        vi: 'Trung bình có trọng số & bẫy "cộng hai số trung bình rồi chia đôi"',
        en: 'Weighted Averages vs Blindly Averaging Averages'
      },
      summary: {
        vi: 'Chỉ được chia đôi trực tiếp khi hai nhóm CÓ CÙNG KÍCH THƯỚC MẪU (hoặc cùng thời gian đi). Khi cỡ nhóm khác nhau, mỗi số trung bình phải được nhân với "sức nặng" \\(n_i\\) của nhóm đó.',
        en: 'Averaging group averages without weighting by group size \\(n_i\\) (or travel duration) biases the combined mean toward smaller groups—always weight by actual denominators.'
      },
      formulas: [
        '\\overline{x}_{\\text{gộp}}=\\frac{n_1\\overline{x}_1+n_2\\overline{x}_2+\\dots+n_k\\overline{x}_k}{n_1+n_2+\\dots+n_k}',
        '\\text{Vận tốc TB hai chặng BẰNG QUÃNG ĐƯỜNG: }v_{\\text{TB}}=\\frac{2v_1v_2}{v_1+v_2}\\;(\\text{trung bình điều hòa!})'
      ],
      problemSolved: {
        vi: 'Tính điểm trung bình chung nhiều lớp khác sĩ số, nồng độ hỗn hợp nhiều bình khác thể tích, hoặc tốc độ trung bình cả hành trình đi và về.',
        en: 'Combine class test means of unequal sizes, mixture concentrations, and average speeds across equal-distance legs accurately.'
      },
      recognitionClues: {
        vi: 'Đề cho sẵn hai hay nhiều giá trị trung bình (điểm TB, tốc độ TB, mật độ, lãi suất/tỉ lệ %) kèm theo quy mô mỗi nhóm khác nhau (\\(n_1\\ne n_2\\)).',
        en: 'Two or more group averages are paired with unequal sample counts, weights, or equal-distance segments.'
      },
      conditions: {
        vi: 'Luôn kiểm tra MẪU SỐ ĐỊNH NGHĨA của đại lượng trước khi gộp! Điểm TB = Tổng điểm / Số HS -> trọng số là Số HS. Vận tốc TB = Tổng quãng đường / Tổng thời gian -> trọng số là THỜI GIAN từng chặng; nếu đề cho CÙNG QUÃNG ĐƯỜNG đi và về thì thời gian đi khác thời gian về, nên vận tốc TB là trung bình điều hòa \\(\\frac{2v_1v_2}{v_1+v_2}\\), KHÔNG PHẢI \\(\\frac{v_1+v_2}{2}\\)!',
        en: 'Always weight by the variable in the rate\'s denominator! Test mean weights by student count; speed weights by TIME elapsed (never average speeds across equal distances—use harmonic mean \\(\\frac{2v_1v_2}{v_1+v_2}\\)).'
      },
      intuition: {
        vi: 'Lớp 40 người kéo lệch điểm chung mạnh gấp 4 lần lớp 10 người. Lấy trung bình cộng đơn thuần chẳng khác nào cho 1 người ở nhóm nhỏ quyền biểu quyết ngang 4 người ở nhóm lớn.',
        en: 'A 40-student class holds four times the total score mass of a 10-student group; simple unweighted averaging overweights the smaller group.'
      },
      derivation: {
        vi: '1) Tổng giá trị toàn bộ mẫu: \\(S=S_1+S_2=n_1\\overline{x}_1+n_2\\overline{x}_2\\). Chia tổng cỡ mẫu \\(n_1+n_2\\) ra ngay \\(\\overline{x}_{\\text{gộp}}\\).<br>2) Với hai chặng cùng độ dài \\(d\\): tổng đường \\(2d\\), tổng thời gian \\(\\frac{d}{v_1}+\\frac{d}{v_2}=d\\frac{v_1+v_2}{v_1v_2}\\implies v_{\\text{TB}}=\\frac{2v_1v_2}{v_1+v_2}\\).',
        en: '1) Total sum across groups equals \\(n_1\\overline{x}_1+n_2\\overline{x}_2\\); dividing by \\(n_1+n_2\\) yields the weighted mean.<br>2) Equal legs of length \\(d\\) take total time \\(d/v_1+d/v_2\\), dividing total distance \\(2d\\) produces \\(\\frac{2v_1v_2}{v_1+v_2}\\).'
      },
      workedExample: {
        problem: {
          vi: 'Lớp 10A có \\(30\\) học sinh đạt điểm trung bình \\(8.0\\); lớp 10B có \\(20\\) học sinh đạt điểm trung bình \\(6.5\\). Tính điểm trung bình chung của cả hai lớp (và so với cách lấy trung bình cộng mù quáng).',
          en: 'Class 10A (\\(30\\) students) averages \\(8.0\\) and Class 10B (\\(20\\) students) averages \\(6.5\\). Compute the true combined mean vs a naive average of averages.'
        },
        given: {
          vi: '\\(n_1=30,\\;\\overline{x}_1=8.0\\); \\(n_2=20,\\;\\overline{x}_2=6.5\\).',
          en: '\\(n_1=30,\\;\\overline{x}_1=8.0\\); \\(n_2=20,\\;\\overline{x}_2=6.5\\).'
        },
        solution: {
          vi: 'Tổng điểm cả hai lớp: \\(30\\cdot 8.0 + 20\\cdot 6.5 = 240 + 130 = 370\\).<br>Tổng số học sinh: \\(30+20=50\\).<br>Điểm trung bình chuẩn: \\(\\overline{x}=\\frac{370}{50}=7.4\\).<br>(Cách chia đôi mù quáng \\(\\frac{8.0+6.5}{2}=7.25\\) là SAI vì đánh đồng sĩ số 30 với 20!).',
          en: 'Total points: \\(30(8.0)+20(6.5)=240+130=370\\) across \\(50\\) students.<br>Combined mean \\(=\\frac{370}{50}=7.4\\) (whereas naive \\((8.0+6.5)/2=7.25\\) wrongly gives equal weight to unequal classes!).'
        },
        verification: {
          vi: 'Kiểm theo độ lệch quanh điểm chuẩn \\(7.4\\): lớp 10A dư \\(30\\cdot(8.0-7.4)=+18\\), lớp 10B thiếu \\(20\\cdot(7.4-6.5)=-18\\). Cân bằng hoàn hảo \\(+18-18=0\\).',
          en: 'Deviation check around \\(7.4\\): \\(30(+0.6)+20(-0.9)=+18-18=0\\).'
        }
      },
      whenNotToUse: {
        vi: 'Không dùng trung bình cộng \\(\\frac{v_1+v_2}{2}\\) cho bài toán vận tốc trên cùng QUÃNG ĐƯỜNG (vì thời gian đi chậm dài hơn thời gian đi nhanh nên tốc độ chậm chiếm nhiều thời gian hơn!). Ngược lại, nếu đi trong CÙNG KHOẢNG THỜI GIAN thì lúc đó mới dùng trung bình cộng.',
        en: 'Never use unweighted arithmetic mean for equal-distance speeds (use harmonic mean), and conversely only average two percentages directly if both groups share identical denominators!'
      },
      commonMistakes: {
        vi: 'Cộng thẳng các giá trị trung bình rồi chia cho số nhóm (mắc bẫy nghịch lý Simpson khi các nhóm không đều cỡ), hoặc chia nhầm tổng thời gian bằng tổng quãng đường.',
        en: 'Dividing the sum of group means by the number of groups when sample sizes differ.'
      },
      practice: [
        {
          id: 'wavg-p1',
          kind: 'recognition',
          question: {
            vi: 'Nhóm 1 gồm \\(10\\) bạn có chiều cao/điểm trung bình là \\(7\\); nhóm 2 gồm \\(40\\) bạn có trung bình là \\(9\\). Tính giá trị trung bình gộp của cả \\(50\\) bạn.',
            en: 'A group of \\(10\\) averages \\(7\\) and a group of \\(40\\) averages \\(9\\). Find the combined average across all \\(50\\).'
          },
          answer: '8.6',
          accepted: ['8.6', '8,6', '43/5'],
          hint: {
            vi: 'Tính tổng điểm \\(10\\cdot 7+40\\cdot 9\\) rồi chia cho \\(50\\).',
            en: 'Compute \\((10\\cdot 7+40\\cdot 9)/50\\).'
          },
          explanation: {
            vi: '\\(\\overline{x}=\\frac{10\\cdot 7+40\\cdot 9}{10+40}=\\frac{70+360}{50}=\\frac{430}{50}=8.6\\).',
            en: '\\(\\frac{70+360}{50}=8.6\\).'
          }
        },
        {
          id: 'wavg-p2',
          kind: 'application',
          question: {
            vi: 'Một xe đi quãng đường \\(60\\,\\text{km}\\) từ A đến B với vận tốc \\(40\\,\\text{km/h}\\), rồi quay ngay từ B về A với vận tốc \\(60\\,\\text{km/h}\\). Tính vận tốc trung bình (\\(\\text{km/h}\\)) trên cả hành trình đi và về.',
            en: 'A car drives \\(60\\,\\text{km}\\) from A to B at \\(40\\,\\text{km/h}\\) and returns the same \\(60\\,\\text{km}\\) at \\(60\\,\\text{km/h}\\). What is its average speed (in \\(\\text{km/h}\\)) over the whole round trip?'
          },
          answer: '48',
          accepted: ['48'],
          hint: {
            vi: 'Cảnh giác bẫy \\((40+60)/2=50\\)! Hãy lấy tổng quãng đường \\(120\\,\\text{km}\\) chia tổng thời gian \\(t_1+t_2\\).',
            en: 'Avoid the trap \\((40+60)/2=50\\)! Divide total distance \\(120\\) by total travel time \\(60/40+60/60\\).'
          },
          explanation: {
            vi: 'Thời gian đi \\(t_1=\\frac{60}{40}=1.5\\,\\text{h}\\), thời gian về \\(t_2=\\frac{60}{60}=1\\,\\text{h}\\). Vận tốc trung bình \\(=\\frac{120}{1.5+1}=\\frac{120}{2.5}=48\\,\\text{km/h}\\).',
            en: 'Travel times are \\(1.5\\,\\text{h}\\) and \\(1\\,\\text{h}\\), so average speed \\(=\\frac{120}{2.5}=48\\,\\text{km/h}\\).'
          }
        }
      ],
      relatedEntryIds: ['pct-successive-multiplier', 'geom-similar-elimination'],
      relatedSimulationIds: ['statistics'],
      sources: [{ type: 'curriculum', label: { vi: 'Toán 10 — Số đặc trưng đo xu thế trung tâm & trung bình gia quyền', en: 'Grade 10 Math — Weighted Averages & Statistics' } }],
      tree: [{ vi: 'Thống kê', en: 'Statistics' }, { vi: 'Trọng số', en: 'Weighted Mean' }],
      addedOrder: 34,
      usefulScore: 98
    },

    {
      id: 'prob-theoretical-vs-empirical',
      slug: 'prob-theoretical-vs-empirical',
      subject: 'mathematics',
      topic: { vi: 'Xác suất & Thống kê', en: 'Probability & Statistics' },
      grade: ['8', '10'],
      difficulty: 'foundation',
      entryType: 'recognition-pattern',
      prerequisites: ['prob-complement'],
      estimatedMinutes: 6,
      title: {
        vi: 'Phân biệt Xác suất lý thuyết và Tần suất thực nghiệm (Luật số lớn)',
        en: 'Theoretical Probability vs Experimental Frequency (Law of Large Numbers)'
      },
      summary: {
        vi: 'Xác suất lý thuyết \\(P(A)\\) là một hằng số toán học từ không gian mẫu cân đối, còn tần suất thực nghiệm \\(f_n=\\frac{k}{n}\\) dao động quanh \\(P(A)\\) và chỉ hội tụ sát khi số lần thử \\(n\\) đủ lớn.',
        en: 'Theoretical probability \\(P(A)\\) stays fixed from symmetry, whereas experimental relative frequency \\(f_n=k/n\\) fluctuates randomly around \\(P(A)\\) and stabilizes only as sample count \\(n\\) grows large.'
      },
      formulas: [
        'f_n(A)=\\frac{n(A)}{n}\\xrightarrow{\\text{khi }n\\text{ lớn}} P(A)=\\frac{|A|}{|\\Omega|},\\qquad \\text{Kỳ vọng số lần}\\approx n\\cdot P(A)'
      ],
      problemSolved: {
        vi: 'Ước lượng xác suất chưa biết hoặc số lượng thành phần trong quần thể từ phép thử lặp lại nhiều lần (bắt – thả – bắt lại), và bác bỏ ngộ nhận khi mẫu nhỏ lệch lý thuyết.',
        en: 'Estimate hidden probabilities or population counts from repeated trials, and distinguish normal small-sample randomness from biased experiments.'
      },
      recognitionClues: {
        vi: 'Đề ghi số liệu thực nghiệm "tung thử \\(N\\) lần thấy ra mặt ngửa \\(k\\) lần" rồi yêu cầu ước lượng tỷ lệ quần thể hoặc so sánh với xác suất lý thuyết.',
        en: 'Empirical trial data ("out of \\(N\\) independent trials, event happened \\(k\\) times") used to estimate unknown counts or compare against theoretical models.'
      },
      conditions: {
        vi: '1) Xác suất lý thuyết \\(\\frac{|A|}{|\\Omega|}\\) CHỈ đúng khi các kết cục đồng khả năng (xúc xắc cân đối, bốc hoàn toàn ngẫu nhiên). Nếu vật thể lệch trọng tâm, xác suất thực nghiệm lâu dài mới là thước đo đúng!<br>2) Sai lệch ngẫu nhiên của \\(f_n\\) giảm tỉ lệ với \\(\\frac{1}{\\sqrt{n}}\\) (nên muốn sai lệch nhỏ đi 2 lần phải thử nhiều gấp 4 lần, đừng kết luận đồng xu bịp chỉ sau 10 lần tung!).',
        en: 'Theoretical \\(|A|/|\\Omega|\\) requires symmetric equally-likely outcomes; for biased objects only large-n empirical frequency reveals the true probability. Also random fluctuation shrinks only as \\(1/\\sqrt{n}\\), so small runs (like 10 tosses) fluctuate wildly by pure chance.'
      },
      intuition: {
        vi: 'Xác suất lý thuyết giống "nhiệt độ mục tiêu", còn tần suất thực nghiệm giống số đo nhảy liên tục trên nhiệt kế khi chưa ổn định — thử càng nhiều lần, đường thực nghiệm càng bám sát đường lý thuyết.',
        en: 'Theoretical probability is the true center of gravity; experimental frequencies wander around it on small runs before homing in tightly as trials scale into the hundreds or thousands.'
      },
      derivation: {
        vi: 'Trong chuỗi \\(n\\) phép thử độc lập cùng xác suất \\(p=P(A)\\), số lần thành công \\(k\\) có kỳ vọng \\(n\\cdot p\\) và phương sai \\(np(1-p)\\). Độ lệch chuẩn của tần suất thực nghiệm \\(f_n=\\frac{k}{n}\\) là \\(\\sigma(f_n)=\\sqrt{\\frac{p(1-p)}{n}}\\), tiến dần về \\(0\\) khi \\(n\\to\\infty\\).',
        en: 'Across \\(n\\) i.i.d. Bernoulli trials of probability \\(p\\), \\(E[k/n]=p\\) and standard deviation \\(\\sqrt{p(1-p)/n}\\to 0\\) as \\(n\\to\\infty\\).'
      },
      workedExample: {
        problem: {
          vi: 'Một túi kín chứa \\(20\\) viên bi giống hệt nhau gồm bi đỏ và bi trắng (không mở ra đếm). Một bạn rút ngẫu nhiên 1 viên ghi màu rồi TRẢ LẠI TÚI (lắc đều), lặp lại \\(200\\) lần thì thấy bi đỏ xuất hiện \\(60\\) lần. Hỏi ước lượng hợp lý nhất về số bi đỏ trong túi là bao nhiêu?',
          en: 'A bag holds \\(20\\) identical red and white balls. Drawing one ball with replacement and shaking \\(200\\) times yields \\(60\\) red balls. Estimate the number of red balls in the bag.'
        },
        given: {
          vi: 'Tổng \\(N=20\\), số lần thử \\(n=200\\), số lần ra đỏ \\(k=60\\).',
          en: 'Bag total \\(20\\), trials \\(200\\), red count \\(60\\).'
        },
        solution: {
          vi: '1) Tần suất thực nghiệm xuất hiện bi đỏ là: \\(f_{200}=\\frac{60}{200}=0.3\\).<br>2) Vì mỗi lượt hoàn lại và lắc đều, các phép thử độc lập với xác suất lý thuyết \\(P(\\text{Đỏ})=\\frac{r}{20}\\).<br>3) Lấy tần suất xấp xỉ xác suất (\\(n=200\\) đủ lớn để ước lượng): \\(\\frac{r}{20}\\approx 0.3\\implies r\\approx 20\\cdot 0.3=6\\) viên bi đỏ.',
          en: '1) Empirical frequency \\(f_{200}=\\frac{60}{200}=0.3\\).<br>2) Matching theoretical ratio \\(r/20\\approx 0.3\\) gives estimate \\(r\\approx 20\\cdot 0.3=6\\) red balls.'
        },
        verification: {
          vi: 'Kiểm ngược: nếu túi có đúng 6 bi đỏ và 14 bi trắng thì xác suất lý thuyết \\(\\frac{6}{20}=0.30\\), kỳ vọng trong 200 lần bốc đúng bằng \\(200\\cdot 0.3=60\\) lần.',
          en: 'With 6 red / 20 balls, expected count in 200 trials is \\(200(6/20)=60\\).'
        }
      },
      whenNotToUse: {
        vi: 'Không tin tuyệt đối tỷ lệ từ mẫu quá nhỏ (ví dụ bốc 5 lần được 3 đỏ không đủ chứng minh 60% là bi đỏ), và nhớ đây là ƯỚC LƯỢNG XÁC SUẤT (không phải giá trị chắc chắn tuyệt đối nếu không đếm trực tiếp). Đồng thời không dùng \\(f_n\\) ở mẫu có rút KHÔNG hoàn lại mà thiếu điều chỉnh!',
        en: 'Do not treat a small sample (like 3 out of 5) as an exact ratio, nor mistake an experimental estimate for an exact mathematical certainty.'
      },
      commonMistakes: {
        vi: 'Tưởng rằng tung đồng xu 4 lần sấp liên tiếp thì lần thứ 5 "chắc chắn bù bằng mặt ngửa" (ngụy biện con bạc — mỗi lần tung đồng xu vẫn độc lập có \\(P=0.5\\)!), hoặc nhầm giữa số lần xảy ra \\(k\\) và tần suất \\(k/n\\).',
        en: 'Gambler\'s fallacy: thinking past Tails make the next fair coin toss more likely to land Heads (coins have no memory!), or reporting count \\(k\\) instead of relative frequency \\(k/n\\).'
      },
      practice: [
        {
          id: 'emp-p1',
          kind: 'recognition',
          question: {
            vi: 'Gieo một con xúc xắc \\(500\\) lần thu được mặt có số chấm chẵn \\(260\\) lần. Tính tần suất thực nghiệm xuất hiện số chấm chẵn (dạng số thập phân).',
            en: 'Rolling a die \\(500\\) times yields an even outcome \\(260\\) times. Find the experimental relative frequency (as a decimal).'
          },
          answer: '0.52',
          accepted: ['0.52', '0,52', '13/25'],
          hint: {
            vi: 'Chia số lần xuất hiện \\(260\\) cho tổng số phép thử \\(500\\).',
            en: 'Divide \\(260\\) by total trials \\(500\\).'
          },
          explanation: {
            vi: '\\(f=\\frac{260}{500}=0.52\\) (dao động gần xác suất lý thuyết \\(0.5\\)).',
            en: '\\(f=\\frac{260}{500}=0.52\\), close to theoretical \\(0.5\\).'
          }
        },
        {
          id: 'emp-p2',
          kind: 'application',
          question: {
            vi: 'Một hộp chứa \\(25\\) viên bi xanh và vàng. Rút ngẫu nhiên 1 bi rồi trả lại vào hộp lặp lại \\(100\\) lần, thấy ra bi xanh \\(36\\) lần. Hãy ước lượng số bi xanh có trong hộp.',
            en: 'A box holds \\(25\\) blue and yellow balls. In \\(100\\) draws with replacement, blue appears \\(36\\) times. Estimate the number of blue balls in the box.'
          },
          answer: '9',
          accepted: ['9'],
          hint: {
            vi: 'Lấy tần suất \\(\\frac{36}{100}\\) nhân với tổng số \\(25\\) viên bi.',
            en: 'Multiply frequency \\(36/100\\) by total ball count \\(25\\).'
          },
          explanation: {
            vi: '\\(r\\approx 25\\cdot\\frac{36}{100}=25\\cdot 0.36=9\\) viên bi xanh.',
            en: '\\(r\\approx 25\\cdot 0.36=9\\) blue balls.'
          }
        }
      ],
      relatedEntryIds: ['prob-multiplication-independence', 'stat-weighted-average'],
      relatedSimulationIds: ['probability', 'statistics'],
      sources: [{ type: 'curriculum', label: { vi: 'Toán 8 & 10 — Xác suất thực nghiệm & xác suất cổ điển', en: 'Grade 8–10 Math — Experimental vs Theoretical Probability' } }],
      tree: [{ vi: 'Xác suất', en: 'Probability' }, { vi: 'Thực nghiệm', en: 'Empirical' }],
      addedOrder: 35,
      usefulScore: 91
    },

    {
      id: 'prob-disjoint-cases',
      slug: 'prob-disjoint-cases',
      subject: 'mathematics',
      topic: { vi: 'Tổ hợp & Xác suất', en: 'Combinatorics & Probability' },
      grade: ['10'],
      difficulty: 'intermediate',
      entryType: 'problem-solving-technique',
      prerequisites: ['prob-complement'],
      estimatedMinutes: 8,
      title: {
        vi: 'Phân hoạch trường hợp xung khắc để tuyệt đối không đếm trùng',
        en: 'Disjoint Case Decomposition to Prevent Overcounting'
      },
      summary: {
        vi: 'Khi có các ràng buộc chéo (như chữ số 0 đứng đầu, chọn đủ hai nhóm nam–nữ), đừng chọn đại diện trước rồi "bốc thêm tùy ý phần còn lại" — hãy chia thẳng thành các trường hợp xung khắc hoàn toàn!',
        en: 'When counting under constraints (like "at least 2 boys" or nonzero leading digits), avoid picking "representatives first, remaining anywhere" (which overcounts symmetrically!). Partition into strictly disjoint cases instead.'
      },
      formulas: [
        'A_i\\cap A_j=\\emptyset\\;(\\forall i\\ne j)\\implies |\\bigcup A_i|=\\sum |A_i|\\quad\\text{và}\\quad P\\Big(\\bigcup A_i\\Big)=\\sum P(A_i)',
        '\\text{Nếu còn giao nhau: }P(A\\cup B)=P(A)+P(B)-P(A\\cap B)'
      ],
      problemSolved: {
        vi: 'Đếm chính xác các cấu hình số (có chữ số 0), lập tổ gồm ít nhất \\(k\\) phần tử loại này và \\(m\\) loại kia, và tránh cái bẫy kinh điển "chọn 1 đại diện trước rồi lấy phần dư".',
        en: 'Count multi-constraint teams or numbers cleanly without duplicating permutations or triggering leading-zero overlaps.'
      },
      recognitionClues: {
        vi: 'Bài đếm tổ hợp có đồng thời hai điều kiện (ít nhất k A và ít nhất m B), hoặc lập số chẵn có chữ số đôi một khác nhau từ tập chứa số 0.',
        en: 'Counting problem combining two conditions ("at least k A and m B") or forming distinct-digit even numbers from a set containing 0.'
      },
      conditions: {
        vi: 'Mọi cặp trường hợp tách ra bắt buộc PHẢI RỜI NHAU HOÀN TOÀN (không cấu hình nào có thể xuất hiện ở cả hai trường hợp!). Tuyệt đối không dùng lối suy nghĩ: "Chọn trước 2 nam \\(C_5^2\\), 1 nữ \\(C_4^1\\), người thứ tư chọn đại trong 6 người còn lại" — vì một tổ gồm 3 nam 1 nữ sẽ bị đếm trùng tới \\(C_3^2=3\\) lần!',
        en: 'Every case MUST be strictly mutually exclusive! NEVER solve "choose 4 with \\(\\ge 2\\) boys, \\(\\ge 1\\) girl" by picking 2 boys, 1 girl, then 1 remaining person—that triples every (3B, 1G) team and doubles every (2B, 2G) team!'
      },
      intuition: {
        vi: 'Chia phòng rõ biển hiệu theo đúng số lượng: phòng "(2 Nam, 2 Nữ)" và phòng "(3 Nam, 1 Nữ)". Mỗi đội bước vào chỉ có thể ngồi đúng một phòng, nên tổng kết quả cộng lại không bao giờ bị trùng.',
        en: 'Label rooms by exact composition: "(2B, 2G)" vs "(3B, 1G)". Every valid committee belongs to one exact room—eliminating overlap by design.'
      },
      derivation: {
        vi: 'Nếu tập \\(S\\) được chia thành hợp các tập rời nhau \\(S=S_1\\sqcup S_2\\sqcup\\dots\\sqcup S_m\\) sao cho mỗi phần tử thuộc đúng một \\(S_i\\), theo quy tắc cộng rời rạc \\(|S|=\\sum_{i=1}^m |S_i|\\). Nếu \\(S_i\\cap S_j\\ne\\emptyset\\), bắt buộc phải trừ phần giao theo công thức bao hàm – loại trừ.',
        en: 'Disjoint partitioning maps every target element into one unique bucket \\(S_i\\), guaranteeing exact summation \\(|S|=\\sum |S_i|\\) with zero double-counting.'
      },
      workedExample: {
        problem: {
          vi: 'Từ \\(5\\) nam và \\(4\\) nữ, cần lập một đội \\(4\\) người sao cho có ÍT NHẤT \\(2\\) nam và ÍT NHẤT \\(1\\) nữ. Có bao nhiêu cách lập đúng?',
          en: 'From \\(5\\) boys and \\(4\\) girls, form a team of \\(4\\) with AT LEAST \\(2\\) boys and AT LEAST \\(1\\) girl. How many teams are possible?'
        },
        given: {
          vi: 'Tổng 4 người, Nam \\(\\ge 2\\), Nữ \\(\\ge 1\\)\\(\\implies\\) Nam chỉ có thể là \\(2\\) hoặc \\(3\\).',
          en: 'Team size \\(4\\) with Boys \\(\\ge 2\\), Girls \\(\\ge 1\\implies\\) valid counts are only (2B, 2G) or (3B, 1G).'
        },
        solution: {
          vi: 'Tách thành 2 trường hợp XUNG KHẮC theo cặp số lượng chính xác:<br>• TH1: \\(2\\) nam và \\(2\\) nữ: \\(C_5^2\\cdot C_4^2 = 10\\cdot 6 = 60\\) cách.<br>• TH2: \\(3\\) nam và \\(1\\) nữ: \\(C_5^3\\cdot C_4^1 = 10\\cdot 4 = 40\\) cách.<br>Cộng rời rạc: \\(60+40=100\\) cách.<br>(Cảnh báo: cách làm bẫy \\(C_5^2\\cdot C_4^1\\cdot C_6^1=240\\) sai nặng vì đếm lặp!).',
          en: 'Partition cleanly into mutually exclusive compositions:<br>• Case 1: exactly 2 boys, 2 girls: \\(\\binom{5}{2}\\binom{4}{2}=10\\cdot 6=60\\).<br>• Case 2: exactly 3 boys, 1 girl: \\(\\binom{5}{3}\\binom{4}{1}=10\\cdot 4=40\\).<br>Total disjoint sum: \\(60+40=100\\) (vs the buggy \\(\\binom{5}{2}\\binom{4}{1}\\binom{6}{1}=240\\) trap!).'
        },
        verification: {
          vi: 'Kiểm ngược bằng biến cố đối từ tổng \\(C_9^4=126\\): trừ đi (4 nam: \\(C_5^4=5\\)), (1 nam 3 nữ: \\(5\\cdot 4=20\\)) và (0 nam 4 nữ: \\(1\\))\\(=126-(5+20+1)=100\\). Trùng khớp hoàn hảo!',
          en: 'Complementary check from \\(\\binom{9}{4}=126\\): subtract (4B: 5), (1B+3G: 20), (4G: 1) \\(\\implies 126-26=100\\).'
        }
      },
      whenNotToUse: {
        vi: 'Không áp dụng quy tắc cộng trực tiếp \\(|A|+|B|\\) nếu hai trường hợp còn giao nhau (chẳng hạn "tạo số chia hết cho 2 hoặc chia hết cho 5" cần trừ đi số vừa chia hết cho 10!).',
        en: 'Never sum counts without subtracting the overlap when cases are NOT disjoint (e.g., multiples of 2 OR 5 overlap on multiples of 10).'
      },
      commonMistakes: {
        vi: 'Mắc bẫy "chọn trước cho đủ điều kiện rồi nhân thêm tổ hợp các người còn lại" (gây lặp nhiều lần cùng một đội), hoặc quên loại số 0 đứng đầu cùng lúc khi gán chữ số chẵn cuối.',
        en: 'Picking mandatory representatives first then choosing extras from the remaining pool (guaranteed overcount!), or merging \\(c=0\\) with \\(c\\in\\{2,4\\}\\) when forming distinct-digit numbers.'
      },
      practice: [
        {
          id: 'disj-p1',
          kind: 'recognition',
          question: {
            vi: 'Trên kệ có \\(4\\) sách Toán và \\(3\\) sách Hóa khác nhau. Có bao nhiêu cách chọn \\(3\\) quyển sách sao cho có ÍT NHẤT \\(2\\) quyển Toán?',
            en: 'A shelf has \\(4\\) distinct Math and \\(3\\) distinct Chemistry books. How many ways can you pick \\(3\\) books with AT LEAST \\(2\\) Math books?'
          },
          answer: '22',
          accepted: ['22'],
          hint: {
            vi: 'Tách thành 2 trường hợp xung khắc: (2 Toán, 1 Hóa) hoặc (3 Toán, 0 Hóa).',
            en: 'Split into exact cases: (2 Math, 1 Chem) or (3 Math, 0 Chem).'
          },
          explanation: {
            vi: '\\(C_4^2\\cdot C_3^1 + C_4^3\\cdot C_3^0 = 6\\cdot 3 + 4\\cdot 1 = 18 + 4 = 22\\) cách.',
            en: '\\(\\binom{4}{2}\\binom{3}{1}+\\binom{4}{3}=18+4=22\\).'
          }
        },
        {
          id: 'disj-p2',
          kind: 'application',
          question: {
            vi: 'Từ tập \\(\\{0,1,2,3,4\\}\\) lập được bao nhiêu số tự nhiên chẵn gồm \\(3\\) chữ số ĐÔI MỘT KHÁC NHAU?',
            en: 'How many \\(3\\)-digit EVEN natural numbers with DISTINCT digits can be formed from \\(\\{0,1,2,3,4\\}\\)?'
          },
          answer: '30',
          accepted: ['30'],
          hint: {
            vi: 'Vì chữ số hàng trăm khác 0 nên PHẢI tách riêng 2 trường hợp chữ số tận cùng: (TH1) tận cùng là 0; (TH2) tận cùng thuộc \\(\\{2,4\\}\\).',
            en: 'Because the leading digit cannot be 0, split last digit \\(c\\) into two disjoint cases: \\(c=0\\) vs \\(c\\in\\{2,4\\}\\).'
          },
          explanation: {
            vi: '• TH1 (\\(c=0\\)): \\(a\\) có 4 cách (\\(1,2,3,4\\)), \\(b\\) có 3 cách\\(\\implies 4\\cdot 3=12\\) số.<br>• TH2 (\\(c\\in\\{2,4\\}\\), 2 cách): \\(a\\ne 0,c\\) có 3 cách, \\(b\\) có 3 cách (kể cả 0)\\(\\implies 2\\cdot 3\\cdot 3=18\\) số.<br>Tổng: \\(12+18=30\\) số.',
            en: '• \\(c=0\\): \\(4\\cdot 3=12\\) numbers. • \\(c\\in\\{2,4\\}\\) (2 choices): \\(a\\ne 0,c\\) has 3 choices, \\(b\\) has 3 choices \\(\\implies 2\\cdot 3\\cdot 3=18\\). Total \\(=30\\).'
          }
        }
      ],
      relatedEntryIds: ['prob-complement', 'prob-multiplication-independence'],
      relatedSimulationIds: ['probability'],
      sources: [{ type: 'curriculum', label: { vi: 'Toán 10 — Quy tắc cộng & phân hoạch trường hợp rời rạc', en: 'Grade 10 Math — Disjoint Case Counting' } }],
      tree: [{ vi: 'Tổ hợp', en: 'Counting' }, { vi: 'Phân hoạch rời', en: 'Disjoint Cases' }],
      addedOrder: 36,
      usefulScore: 98
    },

    // --- 4.5 PERCENTAGE & REAL-WORLD MATHEMATICS (4) ---
    {
      id: 'pct-successive-multiplier',
      slug: 'pct-successive-multiplier',
      subject: 'mathematics',
      topic: { vi: 'Phần trăm & Mô hình thực tế', en: 'Percentages & Applied Modeling' },
      grade: ['7', '10'],
      difficulty: 'foundation',
      entryType: 'calculation-method',
      prerequisites: ['ratio-proportion'],
      estimatedMinutes: 6,
      title: {
        vi: 'Nhân tử lũy tiếp cho tăng – giảm phần trăm liên tiếp (vì sao \\(+20\\%\\) rồi \\(-20\\%\\ne 0\\))',
        en: 'Successive Percentage Multipliers (Why +20% Then -20% Never Cancels)'
      },
      summary: {
        vi: 'Đổi mỗi lần tăng \\(r\\) thành nhân với \\((1+r)\\) và giảm \\(r\\) thành nhân với \\((1-r)\\). Phép nhân gộp cho thấy ngay lý do tăng \\(20\\%\\) rồi giảm \\(20\\%\\) luôn làm giá trị gốc bị hụt \\(4\\%\\)!',
        en: 'Convert every percentage shift into a multiplier \\((1\\pm r)\\): chaining them reveals instantly why +20% followed by -20% actually drops the original value by 4%!'
      },
      formulas: [
        'V_{\\text{cuối}}=V_0\\cdot(1+r_1)(1+r_2)\\cdots(1+r_k)',
        '(1+r)(1-r)=1-r^2<1\\quad(\\text{tăng rồi giảm cùng tỉ lệ }r\\text{ luôn nhỏ hơn ban đầu }r^2!)'
      ],
      problemSolved: {
        vi: 'Tính biến động phần trăm ròng sau 2–3 đợt tăng/giảm giá, tăng năng suất hoặc mất mát dây chuyền mà không cần đặt giá trị mẫu.',
        en: 'Compute net cumulative percentage change across sequential markups, discounts, or growth/loss stages instantly.'
      },
      recognitionClues: {
        vi: 'Bài toán thực tế "tăng \\(a\\%\\) rồi sau đó giảm \\(b\\%\\)" hoặc "giảm giá 2 lần liên tiếp \\(10\\%\\) và \\(20\\%\\)".',
        en: 'Sequential adjustments such as "marked up a%, then discounted b%" or "two consecutive discounts".'
      },
      conditions: {
        vi: 'CHỈ cộng trực tiếp hai tỉ lệ phần trăm (\\(a\\%+b\\%\\)) nếu cả hai tính trên CÙNG MỘT MỐC BAN ĐẦU (như lãi đơn). Khi tỉ lệ sau tính trên GIÁ MỚI ĐÃ ĐỔI, bắt buộc phải NHÂN các hệ số \\((1+r_1)(1+r_2)\\)!',
        en: 'Never add percentages unless both refer strictly to the original baseline! Whenever step 2 applies to step 1\'s new value, you MUST multiply factors \\((1+r_1)(1+r_2)\\).'
      },
      intuition: {
        vi: 'Sau khi tăng 20%, chiếc bánh to ra thành 120%; khi cắt mất 20% của chiếc bánh LỚN ĐÓ, phần bị cắt ra tương đương \\(24\\%\\) chiếc bánh gốc, nặng tay hơn phần vừa đắp thêm!',
        en: 'Raising 100 to 120 enlarges the base; taking 20% off the LARGER base removes 24, leaving 96—a net 4% loss regardless of order!'
      },
      derivation: {
        vi: 'Sau bước 1: \\(V_1=V_0+r_1 V_0=V_0(1+r_1)\\).<br>Bước 2 thay đổi \\(r_2\\) trên \\(V_1\\): \\(V_2=V_1(1+r_2)=V_0(1+r_1)(1+r_2)\\).<br>Riêng khi \\(r_1=+r, r_2=-r\\): \\(V_2=V_0(1+r)(1-r)=V_0(1-r^2)\\), giảm đi \\(r^2\\).',
        en: '\\(V_1=V_0(1+r_1)\\) and \\(V_2=V_1(1+r_2)=V_0(1+r_1)(1+r_2)\\). Notice \\((1+r)(1-r)=1-r^2<1\\), proving symmetric rise/drop always loses \\(r^2\\).'
      },
      workedExample: {
        problem: {
          vi: 'Giá một cổ phiếu ngày thứ nhất giảm \\(20\\%\\), ngày thứ hai tăng \\(25\\%\\) so với cuối ngày thứ nhất. Hỏi cuối ngày thứ hai giá trở về bao nhiêu phần trăm so với ban đầu (và so sánh nếu ngày 1 tăng \\(10\\%\\) rồi ngày 2 lại tăng \\(10\\%\\))?',
          en: 'A stock drops \\(20\\%\\) on Day 1, then rises \\(25\\%\\) on Day 2 relative to Day 1\'s close. What percentage of the initial price is it now (and contrast with two consecutive +10% days)?'
        },
        given: {
          vi: 'Đợt 1: \\(r_1=-0.20\\implies 0.80\\); Đợt 2: \\(r_2=+0.25\\implies 1.25\\).',
          en: 'Multipliers: \\(1-0.20=0.80\\) and \\(1+0.25=1.25\\).'
        },
        solution: {
          vi: '1) Hệ số gộp: \\(0.80\\cdot 1.25 = \\frac{4}{5}\\cdot\\frac{5}{4}=1.00=100\\%\\) — về đúng y giá ban đầu! (Lý do: \\(25\\%\\) của cái nền nhỏ \\(0.8\\) bù vừa khít \\(20\\%\\) đã mất).<br>2) Với hai lần tăng \\(10\\%\\): \\(1.10\\cdot 1.10=1.21=121\\%\\), tức tăng ròng \\(+21\\%\\) chứ không phải \\(20\\%\\).',
          en: '1) Combined multiplier: \\(0.80\\cdot 1.25 = 1.00\\) (back to \\(100\\%\\)! Notice it takes a +25% gain to recover from a -20% drop).<br>2) Two consecutive 10% gains multiply to \\(1.1\\cdot 1.1=1.21\\) (+21% net, not +20%).'
        },
        verification: {
          vi: 'Thử với giá khởi điểm \\(100\\): giảm 20% còn \\(80\\); tăng 25% của 80 là tăng thêm \\(20\\) thành \\(100\\).',
          en: 'Test starting at \\(100\\): down 20% -> \\(80\\); up 25% of 80 -> \\(80+20=100\\).'
        }
      },
      whenNotToUse: {
        vi: 'Không cộng hai số phần trăm liên tiếp như \\(-10\\%+(-20\\%)=-30\\%\\) (thực chất \\(0.9\\cdot 0.8=0.72\\), chỉ giảm \\(28\\%\\) vì đợt 2 giảm trên giá đã giảm sẵn).',
        en: 'Do not sum sequential discounts or markups linearly (two consecutive 20% and 10% discounts total 28% off, not 30% off!).'
      },
      commonMistakes: {
        vi: 'Viết nhầm nhân tử tăng \\(8\\%\\) thành \\(1.8\\) (đúng là \\(1.08\\)!) hoặc nhầm giảm \\(5\\%\\) thành \\(0.5\\) (đúng là \\(0.95\\)!).',
        en: 'Writing \\(1.8\\) instead of \\(1.08\\) for +8%, or \\(0.5\\) instead of \\(0.95\\) for -5%.'
      },
      practice: [
        {
          id: 'pmul-p1',
          kind: 'recognition',
          question: {
            vi: 'Một chiếc áo tăng giá \\(25\\%\\), sau đó lại được giảm giá \\(20\\%\\) trên giá mới. Giá sau cùng bằng bao nhiêu phần trăm giá gốc ban đầu (nhập số, ví dụ 100)?',
            en: 'A jacket is marked up by \\(25\\%\\), then discounted by \\(20\\%\\) off the new tag. What percentage of the original price is the final price?'
          },
          answer: '100',
          accepted: ['100', '100%'],
          hint: {
            vi: 'Nhân \\(1.25\\times 0.80\\).',
            en: 'Multiply \\(1.25\\times 0.80\\).'
          },
          explanation: {
            vi: '\\(1.25\\cdot 0.80=1.00=100\\%\\) (nhân đổi chéo ngược vẫn cho đúng giá gốc).',
            en: '\\(1.25\\cdot 0.80=1.00=100\\%\\).'
          }
        },
        {
          id: 'pmul-p2',
          kind: 'application',
          question: {
            vi: 'Một mặt hàng tháng trước giảm \\(10\\%\\), tháng này tăng \\(30\\%\\) so với giá tháng trước. So với giá gốc ban đầu, giá cuối cùng tăng thêm bao nhiêu phần trăm (nhập số, ví dụ 17)?',
            en: 'An item drops \\(10\\%\\) last month and rises \\(30\\%\\) this month relative to last month. By what net percentage has it increased compared to the original price?'
          },
          answer: '17',
          accepted: ['17', '17%'],
          hint: {
            vi: 'Tính \\(0.90\\times 1.30\\) rồi trừ đi \\(1\\).',
            en: 'Multiply \\(0.90\\times 1.30\\) and subtract \\(1\\).'
          },
          explanation: {
            vi: 'Hệ số gộp \\(0.90\\cdot 1.30=1.17\\implies\\) tăng thêm \\(17\\%\\) (không phải \\(-10+30=20\\%\\)!).',
            en: 'Net multiplier is \\(0.90\\cdot 1.30=1.17\\), a net increase of \\(17\\%\\) (not \\(20\\%\\)).'
          }
        }
      ],
      relatedEntryIds: ['pct-reverse-discount', 'pct-compound-growth', 'stat-weighted-average'],
      relatedSimulationIds: ['compound'],
      sources: [{ type: 'curriculum', label: { vi: 'Toán 7–10 — Tỉ lệ phần trăm & phép nhân tích lũy', en: 'Grade 7–10 Math — Percentage Multipliers' } }],
      tree: [{ vi: 'Phần trăm', en: 'Percentages' }, { vi: 'Nhân tử', en: 'Multipliers' }],
      addedOrder: 37,
      usefulScore: 95
    },

    {
      id: 'pct-reverse-discount',
      slug: 'pct-reverse-discount',
      subject: 'mathematics',
      topic: { vi: 'Phần trăm & Mô hình thực tế', en: 'Percentages & Applied Modeling' },
      grade: ['7', '10'],
      difficulty: 'foundation',
      entryType: 'shortcut',
      prerequisites: ['pct-successive-multiplier'],
      estimatedMinutes: 6,
      title: {
        vi: 'Tính ngược giá gốc bằng phép CHIA hệ số (cấm cộng ngược % vào giá sau giảm)',
        en: 'Reverse Percentages via Division (Never Add % Back to Sale Price)'
      },
      summary: {
        vi: 'Biết giá sau khi giảm \\(20\\%\\) hoặc thuế VAT \\(10\\%\\) và muốn tìm giá gốc? Đừng lấy giá cuối nhân \\((1+r)\\) — hãy CHIA trực tiếp cho nhân tử \\((1-r)\\) hoặc \\((1+r)\\)!',
        en: 'To recover the original price after a 20% discount or 10% tax, NEVER multiply by the opposite %—divide directly by the forward multiplier \\((1\\pm r)\\)!'
      },
      formulas: [
        'V_{\\text{cuối}}=V_0\\cdot k_1k_2\\implies V_0=\\frac{V_{\\text{cuối}}}{k_1k_2}\\quad(k_i=1\\pm r_i)'
      ],
      problemSolved: {
        vi: 'Tìm giá niêm yết trước khi giảm giá kép, giá trước thuế VAT (10%), hoặc số lượng trước khi hao hụt/bay hơi.',
        en: 'Recover pre-discount sticker prices, pre-VAT invoices, and initial inventory quantities from post-change totals.'
      },
      recognitionClues: {
        vi: 'Đề cho giá SAU KHI ĐÃ tăng hoặc giảm \\(r\\%\\) (cả một hoặc nhiều đợt) và hỏi giá BAN ĐẦU trước khi thay đổi.',
        en: 'Final value AFTER percentage discounts or markups is known and you are asked for the ORIGINAL base value.'
      },
      conditions: {
        vi: 'Chỉ dùng được khi tỉ lệ giảm khác \\(100\\%\\) (\\(k_i>0\\)) và mỗi tỉ lệ phải rõ ràng tính trên kết quả liền trước. Riêng hai đợt tăng/giảm nối tiếp có thể chia một lần cho tích \\(k_1\\cdot k_2\\).',
        en: 'Requires strictly positive multipliers (discounts < 100%) with each % applied to the preceding step\'s price.'
      },
      intuition: {
        vi: 'Đi xuôi là "nhân với \\(0.8\\)", nên đi ngược lại phải "chia cho \\(0.8\\)" — giống tháo khóa bằng đúng chiều nghịch đảo chứ không phải nhân với \\(1.2\\) (vốn chỉ bằng \\(0.8\\times 1.2=0.96\\)).',
        en: 'Undoing "multiply by \\(0.8\\)" means "divide by \\(0.8\\)" (\\(=\\times 1.25\\)), never "multiply by \\(1.2\\)"!'
      },
      derivation: {
        vi: 'Từ phương trình bước xuôi \\(V_{\\text{cuối}}=V_0(1-r_1)(1-r_2)\\), chia hai vế cho tích \\((1-r_1)(1-r_2)\\ne 0\\) thu được ngay \\(V_0=\\frac{V_{\\text{cuối}}}{(1-r_1)(1-r_2)}\\).',
        en: 'Inverting \\(V_{\\text{final}}=V_0\\cdot k_1 k_2\\) directly yields \\(V_0=V_{\\text{final}}/(k_1 k_2)\\).'
      },
      workedExample: {
        problem: {
          vi: 'Một chiếc áo được giảm giá \\(10\\%\\), sau đó nhân dịp sinh nhật cửa hàng giảm thêm \\(20\\%\\) trên giá đã giảm nên khách chỉ phải trả \\(720\\) nghìn đồng. Tìm giá niêm yết gốc ban đầu.',
          en: 'A coat is discounted \\(10\\%\\), then discounted an extra \\(20\\%\\) off the sale price, selling finally for \\(720\\)k VND. Find the original list price.'
        },
        given: {
          vi: '\\(V_{\\text{cuối}}=720\\), các nhân tử xuôi \\(k_1=0.90\\), \\(k_2=0.80\\).',
          en: '\\(V_{\\text{final}}=720\\), forward multipliers \\(0.90\\) and \\(0.80\\).'
        },
        solution: {
          vi: 'Hệ số gộp sau hai lần giảm: \\(k=0.90\\cdot 0.80=0.72\\).<br>Giá niêm yết ban đầu: \\(V_0=\\frac{720}{0.72}=1000\\) nghìn đồng (1 triệu đồng).<br>(Chú ý lỗi sai phổ biến: lấy \\(720\\cdot 1.3=936\\) hoặc \\(720\\cdot 1.1\\cdot 1.2=950.4\\) đều SAI!).',
          en: 'Combined discount factor: \\(0.90\\cdot 0.80=0.72\\). Original list price: \\(V_0=\\frac{720}{0.72}=1000\\)k VND (not \\(720\\cdot 1.3=936\\)k!).'
        },
        verification: {
          vi: 'Tính xuôi từ \\(1000\\): giảm 10% còn \\(900\\); giảm tiếp 20% của 900 (bớt 180) còn đúng \\(720\\) nghìn đồng.',
          en: 'Forward check from \\(1000\\): \\(-10\\%\\to 900\\), \\(-20\\%\\to 720\\).'
        }
      },
      whenNotToUse: {
        vi: 'Không cộng ngược \\(+r\\%\\) vào giá sau giảm, và chú ý với các bài giảm giá có thêm khoản phí cố định cộng thêm (ví dụ trừ voucher 50k trước hay sau khi giảm %), phải hoàn tác từng phép tính theo ĐÚNG THỨ TỰ NGƯỢC LẠI!',
        en: 'Never multiply the sale price by \\((1+r)\\), and if flat-dollar coupons were mixed with percentage discounts, invert operations strictly in reverse order!'
      },
      commonMistakes: {
        vi: 'Nhân nhầm giá sau VAT 10% với \\(0.9\\) để ra giá trước thuế (thực ra giá gồm VAT là \\(1.10 V_0\\implies V_0=V/1.10\\), không phải \\(0.9V\\)!).',
        en: 'Taking 90% of a VAT-inclusive price (with 10% VAT) to get pre-tax price—it must be divided by \\(1.10\\), not multiplied by \\(0.9\\)!'
      },
      practice: [
        {
          id: 'rrev-p1',
          kind: 'recognition',
          question: {
            vi: 'Sau khi giảm giá \\(20\\%\\), một quyển sách có giá bán \\(120\\) nghìn đồng. Hỏi giá gốc của quyển sách trước khi giảm là bao nhiêu nghìn đồng?',
            en: 'After a \\(20\\%\\) discount, a book costs \\(120\\)k VND. What was its original price (in thousand VND)?'
          },
          answer: '150',
          accepted: ['150'],
          hint: {
            vi: 'Chia \\(120\\) cho \\(0.80\\) (đừng nhân với \\(1.20\\)!).',
            en: 'Divide \\(120\\) by \\(0.80\\) (not \\(\\times 1.20\\)!).'
          },
          explanation: {
            vi: '\\(V_0=\\frac{120}{0.80}=150\\) nghìn đồng (tránh bẫy \\(120\\cdot 1.2=144\\)).',
            en: '\\(V_0=\\frac{120}{0.8}=150\\)k VND.'
          }
        },
        {
          id: 'rrev-p2',
          kind: 'application',
          question: {
            vi: 'Một món hàng sau hai đợt giảm giá liên tiếp lần lượt \\(20\\%\\) và \\(25\\%\\) được bán với giá \\(540\\) nghìn đồng. Giá ban đầu của món hàng là bao nhiêu nghìn đồng?',
            en: 'After two successive discounts of \\(20\\%\\) and \\(25\\%\\), an item sells for \\(540\\)k VND. Find its original price (in thousand VND).'
          },
          answer: '900',
          accepted: ['900'],
          hint: {
            vi: 'Tính tích nhân tử \\(0.80\\cdot 0.75=0.60\\), rồi lấy \\(540 / 0.60\\).',
            en: 'Multiply forward factors \\(0.80\\cdot 0.75=0.60\\), then divide \\(540/0.60\\).'
          },
          explanation: {
            vi: '\\(V_0=\\frac{540}{0.80\\cdot 0.75}=\\frac{540}{0.60}=900\\) nghìn đồng (giảm 20% còn 720, giảm tiếp 25% của 720 còn 540).',
            en: '\\(V_0=\\frac{540}{0.8\\cdot 0.75}=\\frac{540}{0.6}=900\\)k VND.'
          }
        }
      ],
      relatedEntryIds: ['pct-successive-multiplier', 'pct-compound-growth'],
      relatedSimulationIds: ['compound'],
      sources: [{ type: 'curriculum', label: { vi: 'Toán 7–10 — Bài toán phần trăm ngược & giá trước thuế', en: 'Grade 7–10 Math — Reverse Percentage Method' } }],
      tree: [{ vi: 'Phần trăm', en: 'Percentages' }, { vi: 'Tính ngược', en: 'Reverse Division' }],
      addedOrder: 38,
      usefulScore: 97
    },

    {
      id: 'pct-compound-growth',
      slug: 'pct-compound-growth',
      subject: 'mathematics',
      topic: { vi: 'Tăng trưởng & Tài chính', en: 'Growth & Finance' },
      grade: ['10', '12'],
      difficulty: 'foundation',
      entryType: 'formula',
      prerequisites: ['pct-successive-multiplier'],
      estimatedMinutes: 7,
      title: {
        vi: 'Lãi kép và tăng trưởng lũy thừa \\(A=P(1+r)^n\\) (tách rõ đơn vị kỳ hạn)',
        en: 'Compound Growth Formula (Matching Period Length & Rate)'
      },
      summary: {
        vi: 'Khi phần trăm sinh lời hoặc tăng trưởng được nhập dồn vào vốn sau mỗi kỳ (lãi mẹ đẻ lãi con), tăng trưởng rời rời dạng nhân \\(r\\) biến thành hàm mũ \\((1+r)^n\\).',
        en: 'When growth or interest compounds back into the base each period, linear simple growth gives way to exponential \\(P(1+r)^n\\)—provided rate \\(r\\) and count \\(n\\) share the exact same period.'
      },
      formulas: [
        'A_n=P(1+r)^n\\quad\\text{(lãi kép, với }r\\text{ là lãi suất của MỖI KỲ và }n\\text{ là SỐ KỲ ghép)}',
        '\\text{Lãi đơn: }A_{\\text{đơn}}=P(1+nr)<P(1+r)^n\\;(n\\ge 2, r>0)'
      ],
      problemSolved: {
        vi: 'Tính số tiền gửi ngân hàng sau nhiều kỳ hạn, dự báo dân số/vi khuẩn tăng theo phần trăm mỗi năm, hoặc tính khấu hao lũy thừa \\(P(1-r)^n\\).',
        en: 'Compute compound savings balances, population/bacterial growth by periodic %, and exponential asset depreciation \\(P(1-r)^n\\).'
      },
      recognitionClues: {
        vi: 'Từ khóa "lãi nhập gốc sau mỗi kỳ", "kỳ hạn quý/tháng/năm", hoặc "tăng đều đặn \\(r\\%\\) mỗi năm so với năm liền trước" trong \\(n\\) năm.',
        en: 'Compounded savings, "grows r% each year over the previous year", or depreciation "loses r% of remaining value annually".'
      },
      conditions: {
        vi: 'ĐIỀU KIỆN BẮT BUỘC: Lãi suất \\(r\\) và số kỳ \\(n\\) PHẢI CÙNG ĐƠN VỊ THỜI GIAN! Nếu ngân hàng niêm yết lãi suất danh nghĩa \\(12\\%/\\text{năm}\\) nhưng ghép lãi HÀNG THÁNG trong \\(2\\) năm, bạn phải lấy \\(r=\\frac{12\\%}{12}=1\\%=0.01\\) và \\(n=2\\cdot 12=24\\) kỳ (KHÔNG dùng \\(r=0.12, n=2\\)!). Với gửi tiết kiệm thực tế rút trước kỳ hạn chỉ tính lãi không kỳ hạn, công thức \\(P(1+r)^n\\) giả định không rút/nạp thêm giữa chừng.',
        en: 'PERIOD ALIGNMENT RULE: \\(r\\) and \\(n\\) must refer to the SAME compounding period (e.g., 12%/yr compounded monthly for 2 years means \\(r=0.01\\) per month and \\(n=24\\) months!). Assumes no mid-term deposits or withdrawals and constant rate \\(r\\).'
      },
      intuition: {
        vi: 'Mỗi kỳ ghép giống như bấm nút nhân \\(\\times(1+r)\\) thêm một lần. Nhân lặp \\(n\\) lần liên tiếp biến một phép cộng nhỏ thành đường cong dốc dần lên.',
        en: 'Each period triggers one more multiply by \\((1+r)\\), turning steady proportional increments into a steeper exponential curve.'
      },
      derivation: {
        vi: 'Sau kỳ 1: \\(A_1=P(1+r)\\).<br>Sau kỳ 2 (lãi kỳ 1 gộp vào gốc): \\(A_2=A_1(1+r)=P(1+r)^2\\).<br>Quy nạp sau \\(n\\) kỳ giống hệt nhau: \\(A_n=P(1+r)^n\\). Theo khai triển nhị thức Newton với \\(r>0, n\\ge 2\\): \\((1+r)^n=1+nr+\\binom{n}{2}r^2+\\dots>1+nr\\), phần chênh chính là lãi phát sinh trên lãi.',
        en: 'By induction \\(A_k=A_{k-1}(1+r)\\implies A_n=P(1+r)^n\\). Expanding via Binomial Theorem \\((1+r)^n>1+nr\\) for \\(n\\ge 2\\) isolates the extra compound interest generated by prior interest.'
      },
      workedExample: {
        problem: {
          vi: 'Gửi tiết kiệm \\(100\\) triệu đồng với lãi suất \\(8\\%/\\text{năm}\\) theo hình thức lãi kép hàng năm trong \\(2\\) năm, và so sánh số tiền nhận được với lãi đơn cùng lãi suất.',
          en: 'Invest \\(100\\) million VND at \\(8\\%\\) per year compounded annually for \\(2\\) years, and compare with simple interest.'
        },
        given: {
          vi: '\\(P=100\\), \\(r=0.08/\\text{năm}\\), \\(n=2\\text{ năm}\\).',
          en: '\\(P=100\\), \\(r=0.08/\\text{yr}\\), \\(n=2\\text{ yr}\\).'
        },
        solution: {
          vi: '1) Lãi kép: \\(A_2=100(1+0.08)^2=100\\cdot 1.1664=116.64\\) triệu đồng (lãi \\(16.64\\) triệu).<br>2) Lãi đơn: \\(A_{\\text{đơn}}=100(1+2\\cdot 0.08)=116\\) triệu đồng.<br>Số tiền chênh lệch \\(0.64\\) triệu chính là \\(8\\%\\) tiền lãi sinh ra từ \\(8\\) triệu tiền lãi năm thứ nhất!',
          en: '1) Compound: \\(100(1.08)^2=100(1.1664)=116.64\\) million.<br>2) Simple: \\(100(1+0.16)=116\\) million. The extra \\(0.64\\) million is \\(8\\%\\) earned on Year 1\'s \\(8\\) million interest!'
        },
        verification: {
          vi: 'Từng năm: Cuối năm 1 có \\(108\\) triệu; cuối năm 2 nhân thêm \\(1.08\\) thành \\(108+8.64=116.64\\) triệu.',
          en: 'Year-by-year: Year 1 closes at \\(108\\); Year 2 adds \\(8\\%\\) of \\(108=8.64\\) to reach \\(116.64\\).'
        }
      },
      whenNotToUse: {
        vi: 'Không ghép sai chu kỳ giữa lãi suất năm với số tháng (nhất định quy đổi cùng kỳ), và không dùng công thức dấu cộng \\((1+r)^n\\) cho bài khấu hao mất giá máy móc/tài sản (phải thay dấu trừ \\((1-r)^n\\)!).',
        en: 'Do not plug an annual nominal rate directly with monthly \\(n\\) without dividing the rate by 12, and switch to \\((1-r)^n\\) for value depreciation.'
      },
      commonMistakes: {
        vi: 'Viết \\(100(1.8)^2\\) thay vì \\(100(1.08)^2\\) (nhầm \\(8\\%=0.8\\) thay vì \\(0.08\\)), hoặc dùng nhầm công thức lãi đơn \\(P(1+nr)\\) cho bài lãi kép.',
        en: 'Converting \\(8\\%\\) to \\(0.8\\) instead of \\(0.08\\), or applying simple interest when interest compounds.'
      },
      practice: [
        {
          id: 'cmp-p1',
          kind: 'recognition',
          question: {
            vi: 'Gửi \\(100\\) triệu đồng với lãi suất kép \\(10\\%/\\text{năm}\\) (ghép lãi hằng năm). Hỏi sau \\(2\\) năm tổng số tiền thu về là bao nhiêu triệu đồng?',
            en: 'Invest \\(100\\) million VND at \\(10\\%\\) per year compounded annually. What is the total balance (in million VND) after \\(2\\) years?'
          },
          answer: '121',
          accepted: ['121'],
          hint: {
            vi: 'Tính \\(100\\cdot(1+0.10)^2\\).',
            en: 'Evaluate \\(100\\cdot(1+0.1)^2\\).'
          },
          explanation: {
            vi: '\\(A_2=100\\cdot 1.1^2=100\\cdot 1.21=121\\) triệu đồng.',
            en: '\\(A_2=100(1.21)=121\\) million VND.'
          }
        },
        {
          id: 'cmp-p2',
          kind: 'application',
          question: {
            vi: 'Dân số một thị trấn hiện là \\(50\\,000\\) người và tăng ổn định \\(20\\%\\) mỗi năm so với năm trước đó. Hỏi sau đúng \\(2\\) năm dân số thị trấn là bao nhiêu người?',
            en: 'A town has \\(50\\,000\\) residents and grows steadily by \\(20\\%\\) each year over the prior year. What will the population be after \\(2\\) years?'
          },
          answer: '72000',
          accepted: ['72000', '72 000', '72.000'],
          hint: {
            vi: 'Áp dụng \\(50\\,000\\cdot(1.2)^2\\).',
            en: 'Compute \\(50\\,000\\cdot 1.2^2\\).'
          },
          explanation: {
            vi: '\\(50\\,000\\cdot 1.2^2=50\\,000\\cdot 1.44=72\\,000\\) người.',
            en: '\\(50\\,000\\cdot 1.44=72\\,000\\).'
          }
        }
      ],
      relatedEntryIds: ['pct-successive-multiplier', 'pct-reverse-discount'],
      relatedSimulationIds: ['compound'],
      sources: [{ type: 'curriculum', label: { vi: 'Toán 10–12 — Bài toán lãi kép & tăng trưởng mũ', en: 'Grade 10–12 Math — Compound Interest & Exponential Growth' } }],
      tree: [{ vi: 'Lãi kép', en: 'Compound Growth' }, { vi: 'Hàm mũ', en: 'Exponential' }],
      addedOrder: 39,
      usefulScore: 96
    },

    {
      id: 'pct-scale-dimension',
      slug: 'pct-scale-dimension',
      subject: 'mathematics',
      topic: { vi: 'Hình học & Tỉ lệ quy mô', en: 'Scaling & Dimensional Analysis' },
      grade: ['8', '10'],
      difficulty: 'foundation',
      entryType: 'identity',
      prerequisites: ['geom-similar-elimination'],
      estimatedMinutes: 6,
      title: {
        vi: 'Luật tỉ lệ bậc diện tích \\(k^2\\) và thể tích \\(k^3\\) khi phóng đại đồng dạng',
        en: 'Quadratic Area & Cubic Volume Scaling Laws Under Uniform Scaling'
      },
      summary: {
        vi: 'Phóng to mọi kích thước dài của một vật đồng dạng lên \\(k\\) lần thì diện tích (sơn phủ, vỏ bánh) tăng \\(k^2\\) lần, còn thể tích/khối lượng đồng chất tăng vọt \\(k^3\\) lần — không cần tính lại từng công thức \\(\\pi r^2\\) hay \\(\\frac{4}{3}\\pi r^3\\)!',
        en: 'Scaling every linear dimension of any similar shape by \\(k\\) scales surface area by \\(k^2\\) and volume (or uniform-density mass) by \\(k^3\\)—skipping repeated \\(\\pi\\) algebra!'
      },
      formulas: [
        'L\'=kL\\implies \\text{Diện tích }S\'=k^2 S,\\qquad \\text{Thể tích }V\'=k^3 V'
      ],
      problemSolved: {
        vi: 'So sánh lượng bánh giữa hai cỡ pizza, lượng sơn cần dùng, khối lượng hai bức tượng đồng dạng cùng chất liệu, hoặc % thay đổi diện tích khi tăng giảm các cạnh.',
        en: 'Compare similar pizza sizes, surface-paint consumption, solid statue weights, and percentage shifts in area/volume instantaneously.'
      },
      recognitionClues: {
        vi: 'Đề phóng to/thu nhỏ ĐỒNG ĐỀU mọi chiều (bán kính, tất cả các cạnh hình đồng dạng) rồi hỏi tỷ số diện tích hoặc tỷ số thể tích/khối lượng.',
        en: 'All linear dimensions scale uniformly by a common factor \\(k\\) (or percentage) and the question asks for new area, volume, or mass ratio.'
      },
      conditions: {
        vi: 'QUY TẮC SỐNG CÒN: Công thức \\(k^2, k^3\\) chỉ đúng khi TẤT CẢ các chiều (chiều dài, chiều rộng, chiều cao/độ dày) đều nhân cùng một hệ số \\(k\\) (hình đồng dạng thực sự!). Nếu một hình chữ nhật chỉ tăng chiều dài 2 lần mà giữ nguyên chiều rộng (hoặc pizza gấp đôi đường kính nhưng ĐỘ DÀY ĐẾ KHÔNG ĐỔI), thì đại lượng chỉ tỉ lệ bậc thấp hơn theo số chiều thực sự thay đổi (pizza cùng độ dày tăng diện tích \\(k^2\\) chứ không tăng thể tích \\(k^3\\))!',
        en: 'STRICT SIMILARITY CONDITION: \\(k^2\\) and \\(k^3\\) apply ONLY when EVERY dimension scales by \\(k\\)! If you double a cylinder\'s radius while keeping height fixed (or double a pizza\'s diameter with constant crust thickness), volume scales by \\(k^2\\cdot 1 = k^2\\), NOT \\(k^3\\)!'
      },
      intuition: {
        vi: 'Diện tích đo bằng cách trải các ô vuông 2 chiều nên bị nhân hai hướng \\(k\\times k=k^2\\); thể tích chất đầy bằng các khối lập phương 3 chiều nên bị nhân cả ba hướng \\(k\\times k\\times k=k^3\\).',
        en: 'Area tiles two directions (\\(k\\times k=k^2\\)) while volume stacks three dimensions (\\(k\\times k\\times k=k^3\\)).'
      },
      derivation: {
        vi: 'Nếu mọi tọa độ không gian biến đổi đồng dạng \\((x,y,z)\\mapsto(kx,ky,kz)\\), thì mỗi mảnh vuông đơn vị \\(dx\\,dy\\mapsto k^2\\,dx\\,dy\\) và mỗi khối lập phương đơn vị \\(dx\\,dy\\,dz\\mapsto k^3\\,dx\\,dy\\,dz\\). Riêng các công thức đại diện: hình tròn \\(\\pi(kr)^2=k^2(\\pi r^2)\\), khối cầu \\(\\frac{4}{3}\\pi(kr)^3=k^3(\\frac{4}{3}\\pi r^3)\\).',
        en: 'Uniform dilation \\((x,y,z)\\mapsto(kx,ky,kz)\\) pulls out \\(k^2\\) from every planar area element and \\(k^3\\) from every volume element.'
      },
      workedExample: {
        problem: {
          vi: 'Một bức tượng đồng đặc cao \\(20\\,\\text{cm}\\) nặng \\(3\\,\\text{kg}\\). Một bản sao thu nhỏ/phóng to ĐỒNG DẠNG hoàn toàn bằng cùng loại đồng cao \\(40\\,\\text{cm}\\) sẽ nặng bao nhiêu \\(\\text{kg}\\) và cần lượng sơn phủ bề mặt gấp mấy lần tượng nhỏ?',
          en: 'A solid bronze statue \\(20\\,\\text{cm}\\) tall weighs \\(3\\,\\text{kg}\\). A geometrically similar scale model made of the exact same bronze stands \\(40\\,\\text{cm}\\) tall. What is its mass (\\(\\text{kg}\\)) and surface-area multiplier?'
        },
        given: {
          vi: 'Tỉ số đồng dạng chiều dài \\(k=\\frac{40}{20}=2\\), cùng chất liệu đồng nhất khối lượng riêng.',
          en: 'Linear scale \\(k=40/20=2\\) in identical homogeneous bronze.'
        },
        solution: {
          vi: '1) Diện tích bề mặt cần sơn tăng theo bậc hai: \\(k^2=2^2=4\\) lần.<br>2) Vì đồng nhất khối lượng riêng nên khối lượng tỷ lệ thuận với thể tích, tăng theo bậc ba: \\(k^3=2^3=8\\) lần.<br>3) Khối lượng tượng lớn: \\(3\\cdot 8=24\\,\\text{kg}\\).',
          en: '1) Surface area (paint) scales by \\(k^2=2^2=4\\).<br>2) Constant density implies mass scales with volume by \\(k^3=2^3=8\\).<br>3) Mass \\(=3\\cdot 8=24\\,\\text{kg}\\).'
        },
        verification: {
          vi: 'Kiểm thử hình lập phương đồng dạng: cạnh 20 cm có thể tích \\(8000\\,\\text{cm}^3\\), cạnh 40 cm có thể tích \\(64000\\,\\text{cm}^3=8\\cdot 8000\\). Khớp tỉ lệ 8.',
          en: 'Check with cubes: \\(40^3/20^3=64000/8000=8\\), and \\(40^2/20^2=4\\).'
        }
      },
      whenNotToUse: {
        vi: 'Không áp dụng \\(k^3\\) khi một chiều cố định (ví dụ tăng bán kính ống nước lên 2 lần nhưng giữ nguyên chiều dài ống thì dung tích ống chỉ tăng \\(2^2=4\\) lần chứ không phải \\(8\\) lần!), hoặc khi hai vật khác khối lượng riêng (đặc vs rỗng ruột).',
        en: 'Never apply \\(k^3\\) when one dimension stays constant (doubling pipe radius at fixed length multiplies volume by \\(4\\), not \\(8\\)!), or when density/hollowness differs.'
      },
      commonMistakes: {
        vi: 'Tưởng tăng cạnh hình vuông lên 30% thì diện tích cũng chỉ tăng 30% (thực ra tăng \\(1.3^2-1=69\\%\\)!), hoặc nhầm \\(k^2\\) với \\(k^3\\).',
        en: 'Assuming a +30% side increase raises area by +30% instead of \\(1.3^2-1=+69\\%\\).'
      },
      practice: [
        {
          id: 'scl-p1',
          kind: 'recognition',
          question: {
            vi: 'Nếu tăng mỗi cạnh của một hình vuông thêm \\(30\\%\\) thì diện tích của nó tăng thêm bao nhiêu phần trăm (nhập số, ví dụ 69)?',
            en: 'If every side of a square increases by \\(30\\%\\), by what percentage does its area increase?'
          },
          answer: '69',
          accepted: ['69', '69%'],
          hint: {
            vi: 'Tính \\(1.30^2 - 1\\).',
            en: 'Evaluate \\(1.30^2 - 1\\).'
          },
          explanation: {
            vi: 'Hệ số độ dài \\(k=1.3\\implies\\) hệ số diện tích \\(k^2=1.69\\), tức tăng thêm \\(69\\%\\).',
            en: 'Linear scale \\(1.3\\) scales area by \\(1.3^2=1.69\\), a \\(+69\\%\\) jump.'
          }
        },
        {
          id: 'scl-p2',
          kind: 'application',
          question: {
            vi: 'Tăng bán kính một quả cầu đặc bằng sắt lên gấp \\(3\\) lần (giữ nguyên chất liệu đồng chất). Thể tích và khối lượng quả cầu mới gấp mấy lần quả cầu cũ?',
            en: 'If a solid iron sphere\'s radius triples (same uniform density), by what factor do its volume and mass increase?'
          },
          answer: '27',
          accepted: ['27'],
          hint: {
            vi: 'Thể tích tỉ lệ bậc ba: \\(k^3\\).',
            en: 'Volume scales cubically: \\(k^3\\).'
          },
          explanation: {
            vi: '\\(k=3\\implies\\) thể tích (và khối lượng đồng chất) tăng \\(3^3=27\\) lần.',
            en: '\\(k=3\\implies k^3=3^3=27\\) times larger.'
          }
        }
      ],
      relatedEntryIds: ['pct-successive-multiplier', 'geom-similar-elimination'],
      relatedSimulationIds: ['triangle', 'compound'],
      sources: [{ type: 'curriculum', label: { vi: 'Toán 8–10 — Tính chất hình đồng dạng & phân tích thứ nguyên', en: 'Grade 8–10 Math — Similarity & Dimensional Scaling' } }],
      tree: [{ vi: 'Đồng dạng', en: 'Similarity' }, { vi: 'Tỉ lệ k², k³', en: 'Scaling k², k³' }],
      addedOrder: 40,
      usefulScore: 97
    }
  ];

  if (typeof window !== 'undefined') {
    window.VaultModules = window.VaultModules || {};
    window.VaultModules.mathGeoProb = list;
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = list;
})();
