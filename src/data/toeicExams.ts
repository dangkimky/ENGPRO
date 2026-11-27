import { ToeicMockExam, ToeicQuestionItem } from './toeicTypes';

const MINI_EXAM_QUESTIONS: ToeicQuestionItem[] = [
  // PART 1 (3 Questions)
  {
    id: 7101, part: 1, tier: 2, accent: 'US', sceneId: 'store_display',
    audioScript: 'Look at the picture. (A) A shopper is pushing a cart past display shelves. (B) Cashiers are scanning barcodes at the counter. (C) Boxes are stacked on top of a delivery van. (D) Employees are arranging fruit in a basket.',
    question: 'Choose the statement that best describes the photograph.',
    options: [
      '(A) A shopper is pushing a cart past display shelves.',
      '(B) Cashiers are scanning barcodes at the counter.',
      '(C) Boxes are stacked on top of a delivery van.',
      '(D) Employees are arranging fruit in a basket.'
    ],
    correctAnswer: 0,
    quickRule3s: 'Động từ hành động chính: "pushing a cart" (đẩy xe hàng) đi qua kệ trưng bày.',
    explanationVi: 'Người mua hàng bên phải đang đẩy xe đẩy hàng dọc theo các kệ hàng hóa trưng bày.',
    evidenceQuote: 'A shopper is pushing a cart past display shelves.',
    trapType: 'vocab_meaning'
  },
  {
    id: 7102, part: 1, tier: 2, accent: 'UK', sceneId: 'library_desk',
    audioScript: 'Look at the picture. (A) A woman is seated at a table reading an open book. (B) Several students are lifting books onto a high shelf. (C) A desk lamp has fallen onto the carpet. (D) All books have been packed into crates.',
    question: 'Choose the statement that best describes the photograph.',
    options: [
      '(A) A woman is seated at a table reading an open book.',
      '(B) Several students are lifting books onto a high shelf.',
      '(C) A desk lamp has fallen onto the carpet.',
      '(D) All books have been packed into crates.'
    ],
    correctAnswer: 0,
    quickRule3s: '"is seated at a table" = đang ngồi ở bàn (trạng thái tĩnh), đọc sách mở sẵn.',
    explanationVi: 'Chỉ có một người phụ nữ ngồi tại bàn đọc cuốn sách đang mở dưới ánh đèn bàn, phía sau là giá sách.',
    evidenceQuote: 'A woman is seated at a table reading an open book.',
    trapType: 'tense_voice'
  },
  {
    id: 7103, part: 1, tier: 3, accent: 'AU', sceneId: 'street_crossing',
    audioScript: 'Look at the picture. (A) Pedestrians are waiting near a crosswalk. (B) Road workers are painting white stripes on the lane. (C) A car is driving through an underground tunnel. (D) Bicycles are parked inside a garage.',
    question: 'Choose the statement that best describes the photograph.',
    options: [
      '(A) Pedestrians are waiting near a crosswalk.',
      '(B) Road workers are painting white stripes on the lane.',
      '(C) A car is driving through an underground tunnel.',
      '(D) Bicycles are parked inside a garage.'
    ],
    correctAnswer: 0,
    quickRule3s: 'Vạch kẻ trắng sang đường = "crosswalk". Người đi bộ đứng cạnh vạch sang đường = Pedestrians.',
    explanationVi: 'Người đi bộ đang đứng gần vạch kẻ sang đường trong khi một ô tô màu xanh đậu bên đường.',
    evidenceQuote: 'Pedestrians are waiting near a crosswalk.',
    trapType: 'vocab_meaning'
  },

  // PART 2 (5 Questions)
  {
    id: 7104, part: 2, tier: 2, accent: 'US',
    audioScript: 'When is the quarterly budget report due? (A) By five o\'clock this Friday. (B) In the main conference room. (C) Yes, the budget was approved.',
    question: 'When is the quarterly budget report due?',
    options: [
      '(A) By five o\'clock this Friday.',
      '(B) In the main conference room.',
      '(C) Yes, the budget was approved.'
    ],
    correctAnswer: 0,
    quickRule3s: 'Nghe "When" → Bắt mốc thời gian ("five o\'clock this Friday"). Loại (C) vì có Yes!',
    explanationVi: 'Câu hỏi thời hạn ("due"). (A) trả lời đúng hạn chót 5 giờ chiều thứ Sáu.',
    evidenceQuote: 'By five o\'clock this Friday.',
    trapType: 'homophone'
  },
  {
    id: 7105, part: 2, tier: 3, accent: 'UK',
    audioScript: 'How long will the building elevator repair take? (A) Take the stairs on the right. (B) Probably until late afternoon. (C) It is on the fourth floor.',
    question: 'How long will the building elevator repair take?',
    options: [
      '(A) Take the stairs on the right.',
      '(B) Probably until late afternoon.',
      '(C) It is on the fourth floor.'
    ],
    correctAnswer: 1,
    quickRule3s: 'Câu hỏi "How long" (Bao lâu) → Chọn khoảng/mốc kết thúc ("until late afternoon"). Bẫy (A) lặp từ "take"!',
    explanationVi: 'Hỏi mất bao lâu sửa thang máy → Cho tới cuối buổi chiều. (A) bẫy lặp từ "take".',
    evidenceQuote: 'Probably until late afternoon.',
    trapType: 'homophone'
  },
  {
    id: 7106, part: 2, tier: 3, accent: 'CA',
    audioScript: 'Would you like me to reserve a shuttle to the airport? (A) Actually, a colleague offered to drive me. (B) Yes, the hotel room was quiet. (C) At Gate 19.',
    question: 'Would you like me to reserve a shuttle to the airport?',
    options: [
      '(A) Actually, a colleague offered to drive me.',
      '(B) Yes, the hotel room was quiet.',
      '(C) At Gate 19.'
    ],
    correctAnswer: 0,
    quickRule3s: 'Lời đề nghị giúp ("Would you like me to...") → Từ chối gián tiếp vì có người chở rồi!',
    explanationVi: 'Từ chối lịch sự lời đề nghị đặt xe buýt sân bay vì đã có đồng nghiệp đề nghị lái xe chở đi.',
    evidenceQuote: 'Actually, a colleague offered to drive me.',
    trapType: 'indirect_response'
  },
  {
    id: 7107, part: 2, tier: 4, accent: 'AU',
    audioScript: 'Didn\'t Mr. Patel already sign the vendor contract? (A) The neon sign was fixed yesterday. (B) No, he is still reviewing the pricing section. (C) For three hundred units.',
    question: 'Didn\'t Mr. Patel already sign the vendor contract?',
    options: [
      '(A) The neon sign was fixed yesterday.',
      '(B) No, he is still reviewing the pricing section.',
      '(C) For three hundred units.'
    ],
    correctAnswer: 1,
    quickRule3s: 'Câu hỏi phủ định ("Didn\'t...?") → Trả lời bình thường theo sự thật. Bẫy (A) đồng âm "sign" (ký tên vs biển hiệu)!',
    explanationVi: 'Ông Patel chưa ký vì vẫn đang xem xét lại mục giá cả ("still reviewing").',
    evidenceQuote: 'No, he is still reviewing the pricing section.',
    trapType: 'homophone'
  },
  {
    id: 7108, part: 2, tier: 4, accent: 'UK',
    audioScript: 'Who should I contact about resetting my portal password? (A) Let me forward you the IT helpdesk extension. (B) In front of the security gate. (C) We reset the clock last Sunday.',
    question: 'Who should I contact about resetting my portal password?',
    options: [
      '(A) Let me forward you the IT helpdesk extension.',
      '(B) In front of the security gate.',
      '(C) We reset the clock last Sunday.'
    ],
    correctAnswer: 0,
    quickRule3s: 'Hỏi Who → Không nêu tên cụ thể mà đáp "Để tôi gửi bạn số máy nhánh bộ phận IT" (gián tiếp chuẩn ETS)!',
    explanationVi: 'Trả lời gián tiếp cung cấp số nội bộ bộ phận IT để xử lý đặt lại mật khẩu. (C) lặp từ "reset".',
    evidenceQuote: 'Let me forward you the IT helpdesk extension.',
    trapType: 'indirect_response'
  },

  // PART 3 (3 Questions sharing 1 multi-speaker conversation + Graphic)
  {
    id: 7109, part: 3, tier: 3, accent: 'US', groupId: 'mini_p3_1',
    graphic: {
      kind: 'coupon',
      title: 'MetroTech Electronics — Service & Trade-In Rates',
      headers: ['Package', 'Turnaround', 'Service Fee', 'Included Bonus'],
      rows: [
        ['Basic Screen Swap', '48 Hours', '$89', 'Microfiber Cloth'],
        ['Battery Boost Pro', 'Same Day', '$65', 'Diagnostic Scan'],
        ['Full Office Tune-Up', '24 Hours', '$120', '1-Year Warranty'],
        ['Express Data Backup', '2 Hours', '$45', '16GB USB Drive']
      ],
      footerNote: 'Corporate account holders receive a $15 discount on packages over $100.'
    },
    dialogueTurns: [
      { speaker: 'Woman', gender: 'female', accent: 'UK', text: 'Good afternoon, MetroTech Support. How can I assist your office today?' },
      { speaker: 'Man', gender: 'male', accent: 'US', text: 'Hi, our design department laptop has been shutting down unexpectedly, and our presentation is tomorrow morning. We need it inspected within twenty-four hours and backed by a warranty.' },
      { speaker: 'Woman', gender: 'female', accent: 'UK', text: 'Understood. And since your firm holds a corporate account with us, you also qualify for our standard corporate fee reduction.' }
    ],
    question: 'What problem is the man calling about?',
    options: [
      'A missing USB flash drive',
      'An office laptop turning off unexpectedly',
      'An incorrect invoice charge',
      'A cracked smartphone screen'
    ],
    correctAnswer: 1,
    quickRule3s: 'Paraphrase: "shutting down unexpectedly" = "turning off unexpectedly".',
    explanationVi: 'Người đàn ông gọi báo chiếc laptop phòng thiết kế đột ngột bị tắt nguồn ("shutting down unexpectedly").',
    evidenceQuote: 'our design department laptop has been shutting down unexpectedly',
    paraphraseNote: 'shutting down ↔ turning off',
    trapType: 'paraphrase_miss'
  },
  {
    id: 7110, part: 3, tier: 3, accent: 'US', groupId: 'mini_p3_1',
    graphic: {
      kind: 'coupon',
      title: 'MetroTech Electronics — Service & Trade-In Rates',
      headers: ['Package', 'Turnaround', 'Service Fee', 'Included Bonus'],
      rows: [
        ['Basic Screen Swap', '48 Hours', '$89', 'Microfiber Cloth'],
        ['Battery Boost Pro', 'Same Day', '$65', 'Diagnostic Scan'],
        ['Full Office Tune-Up', '24 Hours', '$120', '1-Year Warranty'],
        ['Express Data Backup', '2 Hours', '$45', '16GB USB Drive']
      ],
      footerNote: 'Corporate account holders receive a $15 discount on packages over $100.'
    },
    dialogueTurns: [
      { speaker: 'Woman', gender: 'female', accent: 'UK', text: 'Good afternoon, MetroTech Support. How can I assist your office today?' },
      { speaker: 'Man', gender: 'male', accent: 'US', text: 'Hi, our design department laptop has been shutting down unexpectedly, and our presentation is tomorrow morning. We need it inspected within twenty-four hours and backed by a warranty.' },
      { speaker: 'Woman', gender: 'female', accent: 'UK', text: 'Understood. And since your firm holds a corporate account with us, you also qualify for our standard corporate fee reduction.' }
    ],
    question: 'Look at the graphic. Which package best fits the man\'s requirements?',
    options: [
      'Basic Screen Swap',
      'Battery Boost Pro',
      'Full Office Tune-Up',
      'Express Data Backup'
    ],
    correctAnswer: 2,
    quickRule3s: 'Nối 2 điều kiện trong audio ("within twenty-four hours" + "backed by a warranty") vào bảng → Dòng 3!',
    explanationVi: 'Chỉ có gói "Full Office Tune-Up" đáp ứng đồng thời thời gian xử lý 24 giờ và kèm bảo hành 1 năm (1-Year Warranty).',
    evidenceQuote: 'within twenty-four hours and backed by a warranty -> Full Office Tune-Up',
    trapType: 'inference_error'
  },
  {
    id: 7111, part: 3, tier: 4, accent: 'US', groupId: 'mini_p3_1',
    graphic: {
      kind: 'coupon',
      title: 'MetroTech Electronics — Service & Trade-In Rates',
      headers: ['Package', 'Turnaround', 'Service Fee', 'Included Bonus'],
      rows: [
        ['Basic Screen Swap', '48 Hours', '$89', 'Microfiber Cloth'],
        ['Battery Boost Pro', 'Same Day', '$65', 'Diagnostic Scan'],
        ['Full Office Tune-Up', '24 Hours', '$120', '1-Year Warranty'],
        ['Express Data Backup', '2 Hours', '$45', '16GB USB Drive']
      ],
      footerNote: 'Corporate account holders receive a $15 discount on packages over $100.'
    },
    dialogueTurns: [
      { speaker: 'Woman', gender: 'female', accent: 'UK', text: 'Good afternoon, MetroTech Support. How can I assist your office today?' },
      { speaker: 'Man', gender: 'male', accent: 'US', text: 'Hi, our design department laptop has been shutting down unexpectedly, and our presentation is tomorrow morning. We need it inspected within twenty-four hours and backed by a warranty.' },
      { speaker: 'Woman', gender: 'female', accent: 'UK', text: 'Understood. And since your firm holds a corporate account with us, you also qualify for our standard corporate fee reduction.' }
    ],
    question: 'How much will the man\'s company pay after the discount?',
    options: ['$65', '$89', '$105', '$120'],
    correctAnswer: 2,
    quickRule3s: 'Tính toán trên bảng + footnote: Giá gốc $120 (> $100) - $15 ưu đãi khách doanh nghiệp = $105!',
    explanationVi: 'Gói Full Office Tune-Up giá $120 (trên $100), chú thích dưới bảng cho thấy khách hàng doanh nghiệp được giảm $15 → $120 - $15 = $105.',
    evidenceQuote: 'Corporate account holders receive a $15 discount on packages over $100.',
    trapType: 'inference_error'
  },

  // PART 4 (3 Questions)
  {
    id: 7112, part: 4, tier: 3, accent: 'CA', groupId: 'mini_p4_1',
    audioScript: 'Welcome to this morning\'s employee orientation at BlueRidge BioLabs. Before we tour the main laboratories, please make sure your visitor lanyard stays visible at all times. Also note that photography is strictly forbidden inside the testing rooms to safeguard our ongoing pharmaceutical patents. Afterward, we will gather in cafeteria B for complimentary lunch.',
    question: 'Who is most likely listening to this talk?',
    options: [
      'Newly hired employees',
      'Building security guards',
      'Newspaper journalists',
      'Delivery truck drivers'
    ],
    correctAnswer: 0,
    quickRule3s: 'Từ khóa câu mở đầu: "employee orientation" (buổi định hướng nhân viên mới)!',
    explanationVi: 'Người nói chào mừng đến buổi định hướng nhân viên ("employee orientation") tại BlueRidge BioLabs.',
    evidenceQuote: 'Welcome to this morning\'s employee orientation',
    paraphraseNote: 'employee orientation ↔ newly hired employees',
    trapType: 'paraphrase_miss'
  },
  {
    id: 7113, part: 4, tier: 3, accent: 'CA', groupId: 'mini_p4_1',
    audioScript: 'Welcome to this morning\'s employee orientation at BlueRidge BioLabs. Before we tour the main laboratories, please make sure your visitor lanyard stays visible at all times. Also note that photography is strictly forbidden inside the testing rooms to safeguard our ongoing pharmaceutical patents. Afterward, we will gather in cafeteria B for complimentary lunch.',
    question: 'Why is taking photographs prohibited inside the testing rooms?',
    options: [
      'Camera flashes damage laboratory glass.',
      'To protect unannounced pharmaceutical research.',
      'The lighting in cafeteria B is too dim.',
      'Visitors do not have security lanyards.'
    ],
    correctAnswer: 1,
    quickRule3s: 'Paraphrase: "safeguard our ongoing pharmaceutical patents" ↔ "protect unannounced pharmaceutical research".',
    explanationVi: 'Nghiêm cấm chụp ảnh nhằm bảo vệ các bằng sáng chế dược phẩm đang nghiên cứu ("safeguard our ongoing pharmaceutical patents").',
    evidenceQuote: 'to safeguard our ongoing pharmaceutical patents',
    paraphraseNote: 'safeguard patents ↔ protect research',
    trapType: 'paraphrase_miss'
  },
  {
    id: 7114, part: 4, tier: 2, accent: 'CA', groupId: 'mini_p4_1',
    audioScript: 'Welcome to this morning\'s employee orientation at BlueRidge BioLabs. Before we tour the main laboratories, please make sure your visitor lanyard stays visible at all times. Also note that photography is strictly forbidden inside the testing rooms to safeguard our ongoing pharmaceutical patents. Afterward, we will gather in cafeteria B for complimentary lunch.',
    question: 'What will listeners do following the laboratory tour?',
    options: [
      'Take a written safety quiz',
      'Eat a free lunch in cafeteria B',
      'Turn in their identity badges',
      'Meet the company founder'
    ],
    correctAnswer: 1,
    quickRule3s: '"complimentary lunch" = "free lunch" (bữa trưa miễn phí)!',
    explanationVi: 'Sau chuyến tham quan ("Afterward"), mọi người tập trung tại căng tin B để dùng bữa trưa miễn phí.',
    evidenceQuote: 'Afterward, we will gather in cafeteria B for complimentary lunch.',
    paraphraseNote: 'complimentary ↔ free',
    trapType: 'paraphrase_miss'
  },

  // PART 5 (6 Questions)
  {
    id: 7115, part: 5, tier: 2,
    question: 'The human resources director asked all job applicants to bring two forms of ______ identification.',
    options: ['office', 'official', 'officially', 'officiate'],
    correctAnswer: 1,
    quickRule3s: 'Trước Danh từ "identification" → Cần Tính từ ("official" = chính thức)!',
    explanationVi: 'Cần tính từ "official" bổ nghĩa cho danh từ "identification" (giấy tờ tùy thân chính thức).',
    evidenceQuote: 'official identification',
    trapType: 'word_form'
  },
  {
    id: 7116, part: 5, tier: 2,
    question: 'Flights to Singapore were temporarily delayed ______ severe tropical turbulence.',
    options: ['because', 'due to', 'although', 'since'],
    correctAnswer: 1,
    quickRule3s: 'Sau chỗ trống là Cụm Danh Từ ("severe tropical turbulence") → Chọn Giới từ chỉ nguyên nhân "due to"!',
    explanationVi: '"Because" và "since" là liên từ cần Mệnh đề (S+V). "Due to" + Noun Phrase chỉ nguyên nhân.',
    evidenceQuote: 'due to severe tropical turbulence',
    trapType: 'preposition_conj'
  },
  {
    id: 7117, part: 5, tier: 3,
    question: 'Every technician in the maintenance division ______ completed the annual electrical certification.',
    options: ['have', 'has', 'are', 'were'],
    correctAnswer: 1,
    quickRule3s: 'Chủ ngữ bắt đầu bằng "Every + Danh từ số ít" → Chia động từ SỐ ÍT (has)!',
    explanationVi: 'Every/Each + N(số ít) luôn đi với động từ chia số ít "has completed".',
    evidenceQuote: 'Every technician ... has completed',
    trapType: 'tense_voice'
  },
  {
    id: 7118, part: 5, tier: 3,
    question: 'Please review the attached draft carefully so that we can ______ any minor discrepancies before printing.',
    options: ['rectify', 'rectification', 'rectified', 'rectifying'],
    correctAnswer: 0,
    quickRule3s: 'Sau động từ khuyết thiếu "can" → Chọn ngay Động từ nguyên mẫu (rectify = khắc phục/sửa lỗi)!',
    explanationVi: 'Modal verb "can" + V-bare ("rectify" = chỉnh sửa các sai lệch nhỏ).',
    evidenceQuote: 'can rectify any minor discrepancies',
    trapType: 'word_form'
  },
  {
    id: 7119, part: 5, tier: 4,
    question: '______ its compact footprint, the new industrial printer handles over 90 pages per minute.',
    options: ['Even though', 'Despite', 'Whereas', 'Instead'],
    correctAnswer: 1,
    quickRule3s: 'Sau chỗ trống là Cụm Danh từ ("its compact footprint") + ngữ nghĩa tương phản → Chọn Despite!',
    explanationVi: 'Mặc dù kích thước nhỏ gọn, máy in vẫn đạt tốc độ 90 trang/phút. "Despite" đứng trước cụm danh từ.',
    evidenceQuote: 'Despite its compact footprint',
    trapType: 'preposition_conj'
  },
  {
    id: 7120, part: 5, tier: 4,
    question: 'Management insisted that the updated privacy policy ______ posted on the homepage immediately.',
    options: ['is', 'was', 'be', 'being'],
    correctAnswer: 2,
    quickRule3s: '"insisted that + S + [___]" → Thức Giả Định dùng V-nguyên mẫu (be)!',
    explanationVi: 'Cấu trúc thức giả định sau động từ insisted that đòi hỏi động từ nguyên mẫu "be posted".',
    evidenceQuote: 'insisted that the updated privacy policy be posted',
    trapType: 'tense_voice'
  },

  // PART 6 (4 Questions sharing 1 email)
  {
    id: 7121, part: 6, tier: 3, groupId: 'mini_p6_1',
    passages: [
      {
        label: 'Client Service E-mail',
        docType: 'email',
        headerMeta: 'To: Valued Subscribers | From: CloudVault Billing | Subject: Annual Plan Update',
        body: `Dear CloudVault Member,\n\nThank you for relying on CloudVault for secure file storage over the past year. Your annual subscription is scheduled to renew [7121]______ December 15.\n\nTo celebrate your loyalty, we are doubling your encrypted cloud storage space from 500GB to 1TB at no extra fee. [7122]______. You do not need to install any software update to access the extra capacity.\n\nIf you wish to switch to a monthly billing cycle or modify your payment card, please [7123]______ your account dashboard before December 10. [7124]______, your existing card will be billed at your locked-in renewal rate.`
      }
    ],
    question: 'Select the best preposition for blank [7121]:',
    options: ['on', 'at', 'in', 'by'],
    correctAnswer: 0,
    quickRule3s: 'Ngày tháng cụ thể ("December 15") → Luôn dùng giới từ ON!',
    explanationVi: 'Trước ngày cụ thể (có tháng + ngày) dùng giới từ "on December 15".',
    evidenceQuote: 'on December 15',
    trapType: 'preposition_conj'
  },
  {
    id: 7122, part: 6, tier: 3, groupId: 'mini_p6_1',
    passages: [
      {
        label: 'Client Service E-mail',
        docType: 'email',
        headerMeta: 'To: Valued Subscribers | From: CloudVault Billing | Subject: Annual Plan Update',
        body: `Dear CloudVault Member,\n\nThank you for relying on CloudVault for secure file storage over the past year. Your annual subscription is scheduled to renew [7121]______ December 15.\n\nTo celebrate your loyalty, we are doubling your encrypted cloud storage space from 500GB to 1TB at no extra fee. [7122]______. You do not need to install any software update to access the extra capacity.\n\nIf you wish to switch to a monthly billing cycle or modify your payment card, please [7123]______ your account dashboard before December 10. [7124]______, your existing card will be billed at your locked-in renewal rate.`
      }
    ],
    question: 'Which sentence fits best in blank [7122]?',
    options: [
      'Our branch offices will close for national holidays.',
      'This upgrade will be applied automatically to your profile.',
      'Passwords must contain at least twelve symbols.',
      'Please ship the damaged hard drive back to us.'
    ],
    correctAnswer: 1,
    quickRule3s: 'Câu trước nói tăng gấp đôi dung lượng + câu sau nói không cần cài gì thêm → Câu nối: "Nâng cấp tự động áp dụng!"',
    explanationVi: 'Câu sau bổ sung ý "Bạn không cần cài thêm phần mềm để nhận dung lượng mới", ăn khớp trực tiếp với "This upgrade will be applied automatically...".',
    evidenceQuote: 'This upgrade will be applied automatically to your profile.',
    trapType: 'inference_error'
  },
  {
    id: 7123, part: 6, tier: 2, groupId: 'mini_p6_1',
    passages: [
      {
        label: 'Client Service E-mail',
        docType: 'email',
        headerMeta: 'To: Valued Subscribers | From: CloudVault Billing | Subject: Annual Plan Update',
        body: `Dear CloudVault Member,\n\nThank you for relying on CloudVault for secure file storage over the past year. Your annual subscription is scheduled to renew [7121]______ December 15.\n\nTo celebrate your loyalty, we are doubling your encrypted cloud storage space from 500GB to 1TB at no extra fee. [7122]______. You do not need to install any software update to access the extra capacity.\n\nIf you wish to switch to a monthly billing cycle or modify your payment card, please [7123]______ your account dashboard before December 10. [7124]______, your existing card will be billed at your locked-in renewal rate.`
      }
    ],
    question: 'Select the best verb for blank [7123]:',
    options: ['visit', 'visiting', 'visited', 'visitor'],
    correctAnswer: 0,
    quickRule3s: 'Câu mệnh lệnh lịch sự "please + [V nguyên mẫu]" → visit!',
    explanationVi: 'Sau "please" trong câu yêu cầu dùng động từ nguyên mẫu "visit".',
    evidenceQuote: 'please visit your account dashboard',
    trapType: 'word_form'
  },
  {
    id: 7124, part: 6, tier: 3, groupId: 'mini_p6_1',
    passages: [
      {
        label: 'Client Service E-mail',
        docType: 'email',
        headerMeta: 'To: Valued Subscribers | From: CloudVault Billing | Subject: Annual Plan Update',
        body: `Dear CloudVault Member,\n\nThank you for relying on CloudVault for secure file storage over the past year. Your annual subscription is scheduled to renew [7121]______ December 15.\n\nTo celebrate your loyalty, we are doubling your encrypted cloud storage space from 500GB to 1TB at no extra fee. [7122]______. You do not need to install any software update to access the extra capacity.\n\nIf you wish to switch to a monthly billing cycle or modify your payment card, please [7123]______ your account dashboard before December 10. [7124]______, your existing card will be billed at your locked-in renewal rate.`
      }
    ],
    question: 'Select the best transition word for blank [7124]:',
    options: ['Otherwise', 'Moreover', 'Therefore', 'Meanwhile'],
    correctAnswer: 0,
    quickRule3s: 'Nếu muốn đổi thẻ thì vào trước ngày 10/12; NẾU KHÔNG (Otherwise) hệ thống tự trừ thẻ cũ!',
    explanationVi: 'Otherwise mang nghĩa "Nếu không làm vậy (nếu không thay đổi trước ngày 10/12), thẻ hiện tại sẽ tự động được thanh toán".',
    evidenceQuote: 'Otherwise, your existing card will be billed',
    trapType: 'preposition_conj'
  },

  // PART 7 (4 Questions: Single + Double Passage)
  {
    id: 7125, part: 7, tier: 3, groupId: 'mini_p7_1',
    passages: [
      {
        label: 'Newsletter Announcement — Greenfield Organic Market',
        docType: 'notice',
        headerMeta: 'Greenfield Organic Market • Store Relocation Notice',
        body: `After twelve successful years on Maple Avenue, Greenfield Organic Market is relocating to a spacious new storefront at 420 Riverfront Plaza on August 18. The expanded venue features twice as much refrigerated produce space, an on-site zero-waste bulk grain station, and free underground parking for 120 vehicles.\n\nOur Maple Avenue store will close permanently at 5:00 P.M. on August 15 to complete inventory moving. To thank our loyal neighborhood patrons, everyone visiting the new plaza location during opening weekend (August 18–20) will receive a reusable canvas tote bag with any purchase over $25.`
      }
    ],
    question: 'Why is Greenfield Organic Market moving to 420 Riverfront Plaza?',
    options: [
      'Rent prices increased on Maple Avenue.',
      'The new location offers significantly larger retail space.',
      'The previous store suffered storm damage.',
      'City officials required the old building to be demolished.'
    ],
    correctAnswer: 1,
    quickRule3s: 'Paraphrase: "spacious new storefront / expanded venue / twice as much space" ↔ "significantly larger retail space"!',
    explanationVi: 'Bài viết nhấn mạnh cửa hàng mới rộng rãi hơn với không gian rau củ đông lạnh gấp đôi và bãi xe 120 chỗ.',
    evidenceQuote: 'relocating to a spacious new storefront ... expanded venue features twice as much',
    paraphraseNote: 'spacious / expanded venue ↔ significantly larger retail space',
    trapType: 'paraphrase_miss'
  },
  {
    id: 7126, part: 7, tier: 3, groupId: 'mini_p7_1',
    passages: [
      {
        label: 'Newsletter Announcement — Greenfield Organic Market',
        docType: 'notice',
        headerMeta: 'Greenfield Organic Market • Store Relocation Notice',
        body: `After twelve successful years on Maple Avenue, Greenfield Organic Market is relocating to a spacious new storefront at 420 Riverfront Plaza on August 18. The expanded venue features twice as much refrigerated produce space, an on-site zero-waste bulk grain station, and free underground parking for 120 vehicles.\n\nOur Maple Avenue store will close permanently at 5:00 P.M. on August 15 to complete inventory moving. To thank our loyal neighborhood patrons, everyone visiting the new plaza location during opening weekend (August 18–20) will receive a reusable canvas tote bag with any purchase over $25.`
      }
    ],
    question: 'How can a customer receive a free canvas tote bag during opening weekend?',
    options: [
      'By helping volunteers move inventory on August 15',
      'By signing up for a monthly organic meal plan',
      'By spending more than $25 at the new store',
      'By parking in the underground garage before noon'
    ],
    correctAnswer: 2,
    quickRule3s: 'Quét từ khóa "canvas tote bag" → Đọc câu cuối: "with any purchase over $25"!',
    explanationVi: 'Khách hàng ghé địa điểm mới dịp khai trương (18–20/8) có hóa đơn mua sắm trên $25 sẽ nhận túi vải miễn phí.',
    evidenceQuote: 'receive a reusable canvas tote bag with any purchase over $25',
    paraphraseNote: 'purchase over $25 ↔ spending more than $25',
    trapType: 'paraphrase_miss'
  },
  {
    id: 7127, part: 7, tier: 4, groupId: 'mini_p7_2',
    passages: [
      {
        label: 'Document 1: Catering Request E-mail',
        docType: 'email',
        headerMeta: 'From: Daniel Cho <dcho@fintechhub.io> | To: Bistro Catering | Date: Sept 2',
        body: `Hi Bistro Catering,\n\nFinTech Hub is hosting our annual developer workshop on Friday, September 19, for 60 attendees. We would like to order your "Executive Sandwich Platter" package for a 12:30 P.M. delivery to our 7th-floor training suite at 88 Pine Street.\n\nPlease note that ten attendees follow a strict gluten-free diet. Could you package their meals separately with clear labels? Kindly send an itemized price estimate.`
      },
      {
        label: 'Document 2: Bistro Catering Menu & Policy',
        docType: 'invoice',
        headerMeta: 'Bistro Catering Corporate Menu • Updated August',
        body: `• Classic Box Lunch ($14/person): Wrap, chips, cookie (Min 15 guests)\n• Executive Sandwich Platter ($18/person): Artisan sandwiches, seasonal salad, sparkling water\n• Hot Mediterranean Buffet ($24/person): Grilled chicken, rice pilaf, hummus (Min 30 guests)\nDietary Requests: Gluten-free substitutions add $2 per special meal.\nDelivery Fee: Waived for all orders totaling $800 or more.`
      }
    ],
    question: 'What is the total cost of the catering order before tax, including any applicable fees?',
    options: ['$1,080', '$1,100', '$1,140', '$1,200'],
    correctAnswer: 1,
    quickRule3s: 'Đọc chéo 2 văn bản: 60 người × $18 = $1,080 + (10 suất gluten-free × $2 = $20) = $1,100. Miễn phí giao hàng vì > $800!',
    explanationVi: '60 khách × gói Executive Sandwich Platter ($18) = $1,080. Cộng thêm 10 suất ăn không gluten (mỗi suất +$2) = +$20. Tổng = $1,100. Phí ship được miễn (Waived) vì đơn trên $800.',
    evidenceQuote: '60 attendees × $18 + 10 gluten-free × $2 = $1,100 (Delivery waived >= $800)',
    trapType: 'inference_error'
  },
  {
    id: 7128, part: 7, tier: 4, groupId: 'mini_p7_2',
    passages: [
      {
        label: 'Document 1: Catering Request E-mail',
        docType: 'email',
        headerMeta: 'From: Daniel Cho <dcho@fintechhub.io> | To: Bistro Catering | Date: Sept 2',
        body: `Hi Bistro Catering,\n\nFinTech Hub is hosting our annual developer workshop on Friday, September 19, for 60 attendees. We would like to order your "Executive Sandwich Platter" package for a 12:30 P.M. delivery to our 7th-floor training suite at 88 Pine Street.\n\nPlease note that ten attendees follow a strict gluten-free diet. Could you package their meals separately with clear labels? Kindly send an itemized price estimate.`
      },
      {
        label: 'Document 2: Bistro Catering Menu & Policy',
        docType: 'invoice',
        headerMeta: 'Bistro Catering Corporate Menu • Updated August',
        body: `• Classic Box Lunch ($14/person): Wrap, chips, cookie (Min 15 guests)\n• Executive Sandwich Platter ($18/person): Artisan sandwiches, seasonal salad, sparkling water\n• Hot Mediterranean Buffet ($24/person): Grilled chicken, rice pilaf, hummus (Min 30 guests)\nDietary Requests: Gluten-free substitutions add $2 per special meal.\nDelivery Fee: Waived for all orders totaling $800 or more.`
      }
    ],
    question: 'What special instruction did Daniel Cho give regarding ten guests?',
    options: [
      'Their food should arrive thirty minutes earlier.',
      'Their gluten-free meals must be packed and labeled individually.',
      'They should receive the Hot Mediterranean Buffet instead.',
      'They prefer sparkling water over coffee.'
    ],
    correctAnswer: 1,
    quickRule3s: 'Tìm từ khóa "ten attendees" → "package their meals separately with clear labels"!',
    explanationVi: 'Trong email, Daniel yêu cầu đóng gói riêng và dán nhãn rõ ràng cho 10 người ăn chế độ không chứa gluten.',
    evidenceQuote: 'package their meals separately with clear labels',
    paraphraseNote: 'package separately ↔ packed individually',
    trapType: 'paraphrase_miss'
  }
];

const MARATHON_EXTRA_QUESTIONS: ToeicQuestionItem[] = [
  {
    id: 7201, part: 1, tier: 2, accent: 'UK', sceneId: 'park_walkway',
    audioScript: 'Look at the picture. (A) A pedestrian is walking along a paved path. (B) Workers are trimming hedges near the pond. (C) Several benches are stacked on a truck. (D) People are cycling through thick fog.',
    question: 'Choose the statement that best describes the photograph.',
    options: [
      '(A) A pedestrian is walking along a paved path.',
      '(B) Workers are trimming hedges near the pond.',
      '(C) Several benches are stacked on a truck.',
      '(D) People are cycling through thick fog.'
    ],
    correctAnswer: 0,
    quickRule3s: 'Quan sát lối đi lát đá ("paved path") có 1 người đang bước đi và ghế công viên bên phải.',
    explanationVi: 'Một người đi bộ đang bước dọc theo con đường công viên cạnh hàng cây và ghế băng.',
    evidenceQuote: 'A pedestrian is walking along a paved path.',
    trapType: 'vocab_meaning'
  },
  {
    id: 7202, part: 2, tier: 4, accent: 'AU',
    audioScript: 'Why don\'t we move the product launch to next Thursday? (A) That actually works better for the design team. (B) Near the main lobby entrance. (C) We launched three rockets.',
    question: 'Why don\'t we move the product launch to next Thursday?',
    options: [
      '(A) That actually works better for the design team.',
      '(B) Near the main lobby entrance.',
      '(C) We launched three rockets.'
    ],
    correctAnswer: 0,
    quickRule3s: '"Why don\'t we + V?" là câu ĐỀ XUẤT (không hỏi lý do Why!) → Đáp đồng thuận "That works better..."!',
    explanationVi: 'Why don\'t we...? dùng để gợi ý dời lịch ra mắt sản phẩm; (A) đồng ý vì lịch đó thuận lợi hơn cho đội thiết kế.',
    evidenceQuote: 'That actually works better for the design team.',
    trapType: 'indirect_response'
  },
  {
    id: 7203, part: 5, tier: 4,
    question: 'Rarely ______ such unanimous enthusiasm from investors during an initial pitch.',
    options: ['the founders have seen', 'have the founders seen', 'did saw the founders', 'seen the founders'],
    correctAnswer: 1,
    quickRule3s: 'Trạng từ phủ định "Rarely" đứng đầu câu → Đảo trợ động từ lên trước Chủ ngữ ("have the founders seen")!',
    explanationVi: 'Cấu trúc đảo ngữ với từ phủ định đầu câu (Rarely, Seldom, Never): Aux + S + V.',
    evidenceQuote: 'Rarely have the founders seen',
    trapType: 'tense_voice'
  },
  {
    id: 7204, part: 5, tier: 5,
    question: 'The newly installed acoustic panels ______ the overall design of the executive conference suite.',
    options: ['compliment', 'complement', 'complimentary', 'complementary'],
    correctAnswer: 1,
    quickRule3s: 'Cặp từ dễ nhầm Band 850+: complement (V: bổ sung hoàn hảo) vs compliment (khen ngợi)!',
    explanationVi: 'Chỗ trống cần động từ chính nghĩa là "bổ trợ, tôn lên thiết kế tổng thể" → complement.',
    evidenceQuote: 'complement the overall design',
    trapType: 'vocab_meaning'
  },
  {
    id: 7205, part: 7, tier: 5, groupId: 'mar_p7_triple',
    passages: [
      {
        label: 'Document 1: Web Notice — Nordic Rail',
        docType: 'notice',
        headerMeta: 'Nordic Rail Summer Service Update',
        body: `All Blue Line express trains departing between 7:00 A.M. and 9:00 A.M. will skip Central Bridge Station during track resurfacing from June 2 to June 14. Commuters heading to Central Bridge should transfer at Oakwood Terminal to Shuttle Route S3 (departs every 10 minutes).`
      },
      {
        label: 'Document 2: E-mail to Project Team',
        docType: 'email',
        headerMeta: 'From: Nadia Jensen | To: Engineering Team | Date: June 4',
        body: `Hi Team,\n\nReminder: Tomorrow\'s 8:30 A.M. client inspection takes place at Central Bridge Station. I\'ll take the 7:40 A.M. Blue Line express from Northgate. Let\'s meet at the Shuttle S3 drop-off stop near the station café at 8:20 A.M.`
      },
      {
        label: 'Document 3: Text Message Thread',
        docType: 'chat',
        headerMeta: 'June 5 • 7:55 A.M.',
        body: `Nadia: Just boarded the 7:40 A.M. train! Wait—the conductor just announced Shuttle S3 is delayed 15 minutes due to street construction near Oakwood Terminal.\nSamir: No problem! I\'m already at Central Bridge café grabbing coffees. Take your time—client won\'t arrive until 8:40 A.M.`
      }
    ],
    question: 'Why must Nadia transfer at Oakwood Terminal on June 5?',
    options: [
      'Her ticket is invalid at Central Bridge Station.',
      'Express morning trains are bypassing Central Bridge due to track work.',
      'The café at Oakwood Terminal offers complimentary breakfast.',
      'Northgate Station is closed until June 14.'
    ],
    correctAnswer: 1,
    quickRule3s: 'Đối chiếu ngày tháng: Nadia đi tàu 7:40 sáng ngày 5/6 (nằm trong khung 7–9h từ 2/6–14/6 trong Doc 1) → Tàu bỏ qua trạm Central Bridge!',
    explanationVi: 'Theo thông báo Doc 1, từ 2/6 đến 14/6 các chuyến Blue Line sáng 7–9h không dừng tại Central Bridge để sửa đường ray nên khách phải chuyển xe trung chuyển S3 tại Oakwood Terminal.',
    evidenceQuote: 'skip Central Bridge Station during track resurfacing from June 2 to June 14',
    paraphraseNote: 'skip ↔ bypass | track resurfacing ↔ track work',
    trapType: 'paraphrase_miss'
  },
  {
    id: 7206, part: 7, tier: 5, groupId: 'mar_p7_triple',
    passages: [
      {
        label: 'Document 1: Web Notice — Nordic Rail',
        docType: 'notice',
        headerMeta: 'Nordic Rail Summer Service Update',
        body: `All Blue Line express trains departing between 7:00 A.M. and 9:00 A.M. will skip Central Bridge Station during track resurfacing from June 2 to June 14. Commuters heading to Central Bridge should transfer at Oakwood Terminal to Shuttle Route S3 (departs every 10 minutes).`
      },
      {
        label: 'Document 2: E-mail to Project Team',
        docType: 'email',
        headerMeta: 'From: Nadia Jensen | To: Engineering Team | Date: June 4',
        body: `Hi Team,\n\nReminder: Tomorrow\'s 8:30 A.M. client inspection takes place at Central Bridge Station. I\'ll take the 7:40 A.M. Blue Line express from Northgate. Let\'s meet at the Shuttle S3 drop-off stop near the station café at 8:20 A.M.`
      },
      {
        label: 'Document 3: Text Message Thread',
        docType: 'chat',
        headerMeta: 'June 5 • 7:55 A.M.',
        body: `Nadia: Just boarded the 7:40 A.M. train! Wait—the conductor just announced Shuttle S3 is delayed 15 minutes due to street construction near Oakwood Terminal.\nSamir: No problem! I\'m already at Central Bridge café grabbing coffees. Take your time—client won\'t arrive until 8:40 A.M.`
      }
    ],
    question: 'What is indicated about Samir in the text message thread?',
    options: [
      'He is stuck on Shuttle Route S3 with Nadia.',
      'He has already arrived at the meeting destination.',
      'He forgot the client inspection was moved to 9:00 A.M.',
      'He works as a train conductor on the Blue Line.'
    ],
    correctAnswer: 1,
    quickRule3s: 'Đọc Doc 3 dòng cuối: "I\'m already at Central Bridge café" → Đã có mặt tại điểm hẹn!',
    explanationVi: 'Samir nhắn mình đã có mặt tại quán cà phê ở ga Central Bridge (nơi kiểm tra thực địa với khách hàng).',
    evidenceQuote: 'I\'m already at Central Bridge café grabbing coffees.',
    trapType: 'inference_error'
  }
];

export const TOEIC_MOCK_EXAMS: ToeicMockExam[] = [
  {
    id: 'toeic-mini-01',
    title: 'Đề Thi Thử TOEIC L&R Chuẩn Cấu Trúc Số 01 (Mini Test 7 Parts)',
    mode: 'mini',
    targetAudience: 'Mục tiêu 450 – 750+ (Kiểm tra nhanh toàn diện)',
    listeningMinutes: 15,
    readingMinutes: 20,
    description: '28 câu tinh tuyển trải đều đủ 7 Parts (Listening Part 1–4 đa giọng Mỹ/Anh/Úc/Canada + Reading Part 5–7 kèm bảng biểu, email, hóa đơn). Quy đổi thang 10–990.',
    questions: MINI_EXAM_QUESTIONS
  },
  {
    id: 'toeic-marathon-02',
    title: 'Đề Thi Tổng Hợp TOEIC L&R Nâng Cao Số 02 (Full-Format 7 Parts)',
    mode: 'full',
    targetAudience: 'Mục tiêu 600 – 990 (Đo sức bền & Chiến thuật 10-8-55)',
    listeningMinutes: 20,
    readingMinutes: 25,
    description: 'Bộ đề chuẩn đầu ra kết hợp đầy đủ câu hỏi bẫy Band 750–990, đảo ngữ, thức giả định, biểu đồ Part 3/4 và đoạn văn ba (Triple Passages) Part 7.',
    questions: [
      ...MARATHON_EXTRA_QUESTIONS.slice(0, 2),
      ...MINI_EXAM_QUESTIONS.slice(0, 14),
      ...MARATHON_EXTRA_QUESTIONS.slice(2),
      ...MINI_EXAM_QUESTIONS.slice(14)
    ].map((q, idx) => ({ ...q, id: 7301 + idx }))
  }
];
