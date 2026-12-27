/* =====================================================================
   Heliora — Dữ liệu chủ đề Luyện Speaking (tách riêng để dễ mở rộng)
   Cách thêm chủ đề mới: thêm 1 object vào mảng `topics` bên dưới với cấu trúc:
   {
     id: 'ten-chu-de',
     title: 'Tên hiển thị tiếng Anh / Việt',
     subtitle: 'Mô tả ngắn',
     unit: 'Unit X',
     accent: '#34d399',
     items: [
       {
         id: 'xx-01', number: 1,
         question: '...', questionVi: '...',
         answer: '...', answerVi: '...',
         keywords: ['...'],            // từ/cụm khóa cho chặng Nhớ dần & chế độ cá nhân
         chunks: ['...', '...'],       // ghép bằng dấu cách phải khớp đúng answer
         ipa: [{ word: '...', ipa: '/.../', vi: '...' }],
         personal: false,              // true cho câu trả lời cá nhân
         personalGuide: {              // chỉ cần khi personal: true
           starters: ['Yes, I do.', ...],
           frames: ['... because ...'],
           keywords: ['...']
         }
       }
     ]
   }
   ===================================================================== */
(function (root) {
  'use strict';

  var DATA = {
    version: 1,
    topics: [
      {
        id: 'living-green',
        title: 'Living Green',
        subtitle: 'Sống xanh — Bảo vệ môi trường',
        unit: 'Tiếng Anh 10 · Speaking',
        accent: '#34d399',
        description: '10 câu hỏi – đáp luyện nói về lối sống xanh: tiết kiệm điện, nước, giảm rác thải nhựa, trồng cây và hoạt động hằng ngày.',
        items: [
          {
            id: 'lg-01',
            number: 1,
            question: 'What does living green mean?',
            questionVi: 'Sống xanh có nghĩa là gì?',
            answer: 'Living green means protecting the environment and making choices that are good for our planet.',
            answerVi: 'Sống xanh có nghĩa là bảo vệ môi trường và đưa ra những lựa chọn tốt cho hành tinh của chúng ta.',
            keywords: ['protecting', 'environment', 'choices', 'good', 'planet'],
            chunks: [
              'Living green means',
              'protecting the environment',
              'and making choices',
              'that are good for our planet.'
            ],
            ipa: [
              { word: 'protecting', ipa: '/prəˈtektɪŋ/', vi: 'bảo vệ' },
              { word: 'environment', ipa: '/ɪnˈvaɪrənmənt/', vi: 'môi trường' },
              { word: 'choices', ipa: '/ˈtʃɔɪsɪz/', vi: 'những lựa chọn' },
              { word: 'planet', ipa: '/ˈplænɪt/', vi: 'hành tinh' }
            ],
            personal: false
          },
          {
            id: 'lg-02',
            number: 2,
            question: 'Why should we live green?',
            questionVi: 'Tại sao chúng ta nên sống xanh?',
            answer: 'We should live green because it helps protect the environment, reduce pollution and save natural resources.',
            answerVi: 'Chúng ta nên sống xanh vì điều đó giúp bảo vệ môi trường, giảm ô nhiễm và tiết kiệm tài nguyên thiên nhiên.',
            keywords: ['protect', 'environment', 'reduce pollution', 'save', 'natural resources'],
            chunks: [
              'We should live green',
              'because it helps protect the environment,',
              'reduce pollution',
              'and save natural resources.'
            ],
            ipa: [
              { word: 'because', ipa: '/bɪˈkɒz/', vi: 'bởi vì' },
              { word: 'environment', ipa: '/ɪnˈvaɪrənmənt/', vi: 'môi trường' },
              { word: 'reduce', ipa: '/rɪˈdjuːs/', vi: 'làm giảm' },
              { word: 'pollution', ipa: '/pəˈluːʃn/', vi: 'ô nhiễm' },
              { word: 'natural', ipa: '/ˈnætʃərəl/', vi: 'tự nhiên' },
              { word: 'resources', ipa: '/rɪˈsɔːsɪz/', vi: 'tài nguyên' }
            ],
            personal: false
          },
          {
            id: 'lg-03',
            number: 3,
            question: 'What are some ways to live green?',
            questionVi: 'Một số cách để sống xanh là gì?',
            answer: 'There are many ways to live green. We can save water and electricity, recycle rubbish, use reusable bags and plant more trees.',
            answerVi: 'Có nhiều cách để sống xanh. Chúng ta có thể tiết kiệm nước và điện, tái chế rác, dùng túi tái sử dụng và trồng thêm cây.',
            keywords: ['save water', 'electricity', 'recycle rubbish', 'reusable bags', 'plant more trees'],
            chunks: [
              'There are many ways to live green.',
              'We can save water and electricity,',
              'recycle rubbish,',
              'use reusable bags',
              'and plant more trees.'
            ],
            ipa: [
              { word: 'electricity', ipa: '/ɪˌlekˈtrɪsəti/', vi: 'điện năng' },
              { word: 'recycle', ipa: '/ˌriːˈsaɪkl/', vi: 'tái chế' },
              { word: 'rubbish', ipa: '/ˈrʌbɪʃ/', vi: 'rác thải' },
              { word: 'reusable', ipa: '/ˌriːˈjuːzəbl/', vi: 'có thể tái sử dụng' }
            ],
            personal: false
          },
          {
            id: 'lg-04',
            number: 4,
            question: 'How can we save electricity at home?',
            questionVi: 'Chúng ta có thể tiết kiệm điện ở nhà bằng cách nào?',
            answer: "We can turn off lights and electrical devices when we don't use them. We should also use energy-saving light bulbs.",
            answerVi: 'Chúng ta có thể tắt đèn và các thiết bị điện khi không sử dụng. Chúng ta cũng nên dùng bóng đèn tiết kiệm điện.',
            keywords: ['turn off', 'lights', 'electrical devices', 'energy-saving', 'light bulbs'],
            chunks: [
              'We can turn off lights',
              'and electrical devices',
              "when we don't use them.",
              'We should also use',
              'energy-saving light bulbs.'
            ],
            ipa: [
              { word: 'electricity', ipa: '/ɪˌlekˈtrɪsəti/', vi: 'điện năng' },
              { word: 'electrical', ipa: '/ɪˈlektrɪkl/', vi: 'thuộc về điện' },
              { word: 'devices', ipa: '/dɪˈvaɪsɪz/', vi: 'thiết bị' },
              { word: 'energy-saving', ipa: '/ˈenədʒi ˌseɪvɪŋ/', vi: 'tiết kiệm năng lượng' },
              { word: 'bulbs', ipa: '/bʌlbz/', vi: 'bóng đèn' }
            ],
            personal: false
          },
          {
            id: 'lg-05',
            number: 5,
            question: 'How can we reduce plastic waste?',
            questionVi: 'Chúng ta có thể giảm rác thải nhựa bằng cách nào?',
            answer: 'We can use reusable bags, bottles and lunch boxes instead of single-use plastic products.',
            answerVi: 'Chúng ta có thể dùng túi, chai và hộp cơm tái sử dụng thay vì các sản phẩm nhựa dùng một lần.',
            keywords: ['reusable bags', 'bottles', 'lunch boxes', 'instead of', 'single-use', 'plastic products'],
            chunks: [
              'We can use reusable bags,',
              'bottles and lunch boxes',
              'instead of',
              'single-use plastic products.'
            ],
            ipa: [
              { word: 'reduce', ipa: '/rɪˈdjuːs/', vi: 'làm giảm' },
              { word: 'plastic', ipa: '/ˈplæstɪk/', vi: 'nhựa' },
              { word: 'reusable', ipa: '/ˌriːˈjuːzəbl/', vi: 'tái sử dụng được' },
              { word: 'bottles', ipa: '/ˈbɒtlz/', vi: 'chai, bình' },
              { word: 'instead', ipa: '/ɪnˈsted/', vi: 'thay vì' },
              { word: 'single-use', ipa: '/ˌsɪŋɡl ˈjuːs/', vi: 'dùng một lần' },
              { word: 'products', ipa: '/ˈprɒdʌkts/', vi: 'sản phẩm' }
            ],
            personal: false
          },
          {
            id: 'lg-06',
            number: 6,
            question: 'How can students help protect the environment at school?',
            questionVi: 'Học sinh có thể giúp bảo vệ môi trường ở trường bằng cách nào?',
            answer: 'Students can put rubbish in the bins, recycle paper, save electricity and take part in green activities at school.',
            answerVi: 'Học sinh có thể bỏ rác vào thùng, tái chế giấy, tiết kiệm điện và tham gia các hoạt động xanh ở trường.',
            keywords: ['rubbish', 'bins', 'recycle paper', 'save electricity', 'green activities'],
            chunks: [
              'Students can put rubbish in the bins,',
              'recycle paper,',
              'save electricity',
              'and take part in green activities at school.'
            ],
            ipa: [
              { word: 'rubbish', ipa: '/ˈrʌbɪʃ/', vi: 'rác thải' },
              { word: 'recycle', ipa: '/ˌriːˈsaɪkl/', vi: 'tái chế' },
              { word: 'electricity', ipa: '/ɪˌlekˈtrɪsəti/', vi: 'điện năng' },
              { word: 'activities', ipa: '/ækˈtɪvətiz/', vi: 'hoạt động' }
            ],
            personal: false
          },
          {
            id: 'lg-07',
            number: 7,
            question: 'Do you often use public transport? Why or why not?',
            questionVi: 'Bạn có thường xuyên đi phương tiện công cộng không? Tại sao có hoặc tại sao không?',
            answer: 'Not very often, but I sometimes take the bus because it helps reduce air pollution and traffic jams.',
            answerVi: 'Không thường xuyên lắm, nhưng thỉnh thoảng mình đi xe buýt vì nó giúp giảm ô nhiễm không khí và kẹt xe.',
            keywords: ['sometimes', 'bus', 'reduce', 'air pollution', 'traffic jams'],
            chunks: [
              'Not very often,',
              'but I sometimes take the bus',
              'because it helps reduce air pollution',
              'and traffic jams.'
            ],
            ipa: [
              { word: 'public transport', ipa: '/ˌpʌblɪk ˈtrænspɔːt/', vi: 'phương tiện công cộng' },
              { word: 'sometimes', ipa: '/ˈsʌmtaɪmz/', vi: 'thỉnh thoảng' },
              { word: 'reduce', ipa: '/rɪˈdjuːs/', vi: 'làm giảm' },
              { word: 'pollution', ipa: '/pəˈluːʃn/', vi: 'ô nhiễm' },
              { word: 'traffic jams', ipa: '/ˈtræfɪk dʒæmz/', vi: 'tắc đường, kẹt xe' }
            ],
            personal: true,
            personalGuide: {
              starters: ['Yes, I do.', "No, I don't.", 'Not very often, but ...'],
              frames: [
                'Yes, I do. I often take the bus / metro because it helps reduce air pollution and save money.',
                "No, I don't. I usually go to school by bike / on foot because my school is near my house.",
                'Not very often, but I sometimes ... because ...'
              ],
              keywords: ['public transport', 'bus', 'bike', 'walk', 'because', 'reduce', 'air pollution', 'traffic jams', 'save money', 'convenient', 'near']
            }
          },
          {
            id: 'lg-08',
            number: 8,
            question: 'Do you think planting trees is important? Why?',
            questionVi: 'Bạn có nghĩ trồng cây là quan trọng không? Tại sao?',
            answer: 'Yes, I do. Trees produce oxygen, provide shade and make the air cleaner.',
            answerVi: 'Có chứ. Cây xanh tạo ra khí ô-xi, cung cấp bóng mát và làm không khí sạch hơn.',
            keywords: ['Yes', 'produce oxygen', 'provide shade', 'air cleaner'],
            chunks: [
              'Yes, I do.',
              'Trees produce oxygen,',
              'provide shade',
              'and make the air cleaner.'
            ],
            ipa: [
              { word: 'important', ipa: '/ɪmˈpɔːtnt/', vi: 'quan trọng' },
              { word: 'produce', ipa: '/prəˈdjuːs/', vi: 'tạo ra, sản xuất' },
              { word: 'oxygen', ipa: '/ˈɒksɪdʒən/', vi: 'khí ô-xi' },
              { word: 'provide', ipa: '/prəˈvaɪd/', vi: 'cung cấp' },
              { word: 'shade', ipa: '/ʃeɪd/', vi: 'bóng mát' },
              { word: 'cleaner', ipa: '/ˈkliːnə/', vi: 'sạch hơn' }
            ],
            personal: true,
            personalGuide: {
              starters: ['Yes, I do.', 'Yes, I think it is very important because ...', "No, I don't think ..."],
              frames: [
                'Yes, I do. Trees ... because they help ...',
                'Yes, planting trees is very important because trees produce oxygen and reduce pollution.',
                'I think planting trees makes our city greener, cooler and cleaner.'
              ],
              keywords: ['important', 'because', 'oxygen', 'produce', 'shade', 'cleaner', 'cooler', 'air', 'pollution', 'environment', 'protect', 'greener']
            }
          },
          {
            id: 'lg-09',
            number: 9,
            question: 'What should people do to save water?',
            questionVi: 'Mọi người nên làm gì để tiết kiệm nước?',
            answer: "People should turn off the taps when they don't need water and use water carefully.",
            answerVi: 'Mọi người nên khóa vòi nước khi không cần dùng và sử dụng nước một cách cẩn thận.',
            keywords: ['turn off', 'taps', 'need water', 'use water carefully'],
            chunks: [
              'People should turn off the taps',
              "when they don't need water",
              'and use water carefully.'
            ],
            ipa: [
              { word: 'should', ipa: '/ʃʊd/', vi: 'nên' },
              { word: 'taps', ipa: '/tæps/', vi: 'vòi nước' },
              { word: 'carefully', ipa: '/ˈkeəfəli/', vi: 'một cách cẩn thận' }
            ],
            personal: false
          },
          {
            id: 'lg-10',
            number: 10,
            question: 'What green activities do you do every day?',
            questionVi: 'Bạn làm những hoạt động sống xanh nào mỗi ngày?',
            answer: 'I usually turn off the lights when I leave a room, use a reusable water bottle and put rubbish in the right bins.',
            answerVi: 'Mình thường tắt đèn khi rời khỏi phòng, dùng bình nước tái sử dụng và bỏ rác đúng thùng.',
            keywords: ['turn off the lights', 'leave a room', 'reusable water bottle', 'rubbish', 'right bins'],
            chunks: [
              'I usually turn off the lights',
              'when I leave a room,',
              'use a reusable water bottle',
              'and put rubbish in the right bins.'
            ],
            ipa: [
              { word: 'activities', ipa: '/ækˈtɪvətiz/', vi: 'hoạt động' },
              { word: 'usually', ipa: '/ˈjuːʒuəli/', vi: 'thường xuyên' },
              { word: 'reusable', ipa: '/ˌriːˈjuːzəbl/', vi: 'tái sử dụng được' },
              { word: 'bottle', ipa: '/ˈbɒtl/', vi: 'chai, bình' },
              { word: 'rubbish', ipa: '/ˈrʌbɪʃ/', vi: 'rác thải' }
            ],
            personal: true,
            personalGuide: {
              starters: ['I usually ...', 'Every day, I ...', 'At home / At school, I ...'],
              frames: [
                'Every day, I turn off ... and use ... because ...',
                'I usually bring a reusable bottle, recycle paper and save electricity.',
                'At home, I save water and sort rubbish into the right bins.'
              ],
              keywords: ['turn off', 'lights', 'save water', 'save electricity', 'reusable', 'bottle', 'bags', 'recycle', 'rubbish', 'bins', 'plant trees', 'bike', 'bus', 'because']
            }
          }
        ]
      }
    ]
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = DATA;
  }
  if (root) {
    root.SpeakingTopics = DATA;
  }
})(typeof window !== 'undefined' ? window : null);
