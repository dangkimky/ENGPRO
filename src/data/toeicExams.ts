import { ToeicMockExam, ToeicQuestionItem } from './toeicTypes';

const MINI_EXAM_QUESTIONS: ToeicQuestionItem[] = [
  // PART 1 (3 Questions)
  {
    id: 7101, part: 1, tier: 2, accent: 'US', sceneId: 'store_display',
    audioScript: 'Look at the picture. (A) A shopper is pushing a cart past display shelves. (B) Cashiers are scanning barcodes at the counter. (C) Boxes are stacked on top of a delivery van. (D) Employees are arranging fruit in a basket.',
    audioScriptVi: 'Hãy nhìn ảnh. (A) Một người mua hàng đang đẩy xe qua các kệ trưng bày. (B) Nhân viên thu ngân đang quét mã vạch tại quầy. (C) Các thùng hàng xếp chồng trên nóc xe giao hàng. (D) Nhân viên đang xếp trái cây vào giỏ.',
    question: 'Choose the statement that best describes the photograph.',
    questionVi: 'Chọn câu mô tả đúng nhất nội dung bức ảnh cửa hàng.',
    options: [
      '(A) A shopper is pushing a cart past display shelves.',
      '(B) Cashiers are scanning barcodes at the counter.',
      '(C) Boxes are stacked on top of a delivery van.',
      '(D) Employees are arranging fruit in a basket.'
    ],
    optionsVi: [
      'Một người mua hàng đang đẩy xe qua các kệ hàng trưng bày.',
      'Thu ngân đang quét mã vạch ở quầy thanh toán.',
      'Các hộp hàng xếp chồng lên nóc xe tải giao hàng.',
      'Nhân viên đang sắp trái cây vào giỏ.'
    ],
    optionExplanations: [
      'Chính xác: Khách hàng bên phải đang đẩy xe đẩy hàng dọc theo kệ hàng ("pushing a cart past display shelves").',
      'Sai nhân vật & hành động: Không có thu ngân quét mã vạch.',
      'Sai bối cảnh: Bên trong siêu thị/cửa hàng chứ không phải ngoài đường với xe van.',
      'Sai chi tiết: Không có nhân viên xếp trái cây vào giỏ.'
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
    audioScriptVi: 'Hãy nhìn ảnh. (A) Một phụ nữ đang ngồi ở bàn đọc cuốn sách mở. (B) Một vài sinh viên đang nhấc sách lên kệ cao. (C) Một chiếc đèn bàn đã rơi xuống thảm. (D) Tất cả sách đã được đóng vào thùng.',
    question: 'Choose the statement that best describes the photograph.',
    questionVi: 'Chọn câu mô tả chính xác bức ảnh thư viện.',
    options: [
      '(A) A woman is seated at a table reading an open book.',
      '(B) Several students are lifting books onto a high shelf.',
      '(C) A desk lamp has fallen onto the carpet.',
      '(D) All books have been packed into crates.'
    ],
    optionsVi: [
      'Một phụ nữ đang ngồi tại bàn đọc một cuốn sách mở.',
      'Nhiều sinh viên đang nhấc sách đặt lên kệ cao.',
      'Chiếc đèn bàn đã ngã rơi xuống nền thảm.',
      'Tất cả sách vở đã được đóng thùng hết.'
    ],
    optionExplanations: [
      'Chính xác: Người phụ nữ ngồi tại bàn ("is seated at a table") chăm chú đọc cuốn sách mở sẵn.',
      'Sai số người & hành động: Chỉ có một người đang ngồi đọc sách.',
      'Sai trạng thái đồ vật: Đèn bàn đang đứng yên và bật sáng trên mặt bàn.',
      'Trái sự thật: Sách vẫn xếp ngay ngắn trên các giá phía sau.'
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
    audioScriptVi: 'Hãy nhìn ảnh. (A) Người đi bộ đang chờ gần vạch kẻ sang đường. (B) Công nhân cầu đường đang sơn vạch trắng trên làn xe. (C) Một chiếc ô tô đang chạy qua đường hầm ngầm. (D) Xe đạp đang đỗ bên trong nhà để xe.',
    question: 'Choose the statement that best describes the photograph.',
    questionVi: 'Chọn câu mô tả chính xác nhất cho bức ảnh đường phố.',
    options: [
      '(A) Pedestrians are waiting near a crosswalk.',
      '(B) Road workers are painting white stripes on the lane.',
      '(C) A car is driving through an underground tunnel.',
      '(D) Bicycles are parked inside a garage.'
    ],
    optionsVi: [
      'Người đi bộ đang đứng chờ cạnh vạch qua đường.',
      'Công nhân đang sơn vạch kẻ trắng dưới lòng đường.',
      'Chiếc xe hơi đang chạy xuyên qua hầm chui.',
      'Xe đạp đang dựng bên trong gara.'
    ],
    optionExplanations: [
      'Chính xác: Người đi bộ ("pedestrians") đang đứng bên vỉa hè cạnh vạch kẻ sang đường ("crosswalk").',
      'Sai hành động: Vạch kẻ trắng có sẵn, không có công nhân đang sơn.',
      'Sai bối cảnh: Phố lộ thiên ngoài trời, không phải đường hầm.',
      'Sai vật thể & địa điểm: Không có xe đạp hay gara.'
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
    audioScriptVi: 'Khi nào báo cáo ngân sách quý đến hạn? (A) Trước 5 giờ chiều thứ Sáu tuần này. (B) Trong phòng hội nghị chính. (C) Có, ngân sách đã được duyệt.',
    question: 'When is the quarterly budget report due?',
    questionVi: 'Khi nào báo cáo ngân sách hằng quý đến hạn nộp?',
    options: [
      '(A) By five o\'clock this Friday.',
      '(B) In the main conference room.',
      '(C) Yes, the budget was approved.'
    ],
    optionsVi: [
      'Trước năm giờ chiều thứ Sáu này.',
      'Ở trong phòng hội nghị chính.',
      'Vâng, ngân sách đã được thông qua.'
    ],
    optionExplanations: [
      'Chính xác: Đưa ra mốc hạn chót cụ thể ("By five o\'clock this Friday") trả lời thẳng câu hỏi When.',
      'Sai loại thông tin: Đáp địa điểm (cho Where).',
      'Sai quy tắc Wh-: Câu hỏi When không trả lời bằng "Yes", đồng thời gài bẫy lặp từ "budget".'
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
    audioScriptVi: 'Việc sửa chữa thang máy tòa nhà sẽ mất bao lâu? (A) Hãy đi thang bộ bên phải. (B) Chắc tới cuối buổi chiều. (C) Nó ở tầng bốn.',
    question: 'How long will the building elevator repair take?',
    questionVi: 'Việc sửa thang máy tòa nhà sẽ kéo dài bao lâu?',
    options: [
      '(A) Take the stairs on the right.',
      '(B) Probably until late afternoon.',
      '(C) It is on the fourth floor.'
    ],
    optionsVi: [
      'Hãy đi cầu thang bộ ở bên phải.',
      'Có lẽ kéo dài tới tận chiều muộn.',
      'Nó nằm ở tầng thứ tư.'
    ],
    optionExplanations: [
      'Bẫy lặp từ: Nhại chữ "take" (mất thời gian) thành câu chỉ dẫn đi thang bộ ("take the stairs").',
      'Chính xác: Trả lời khoảng kéo dài đến khi nào xong ("until late afternoon") cho câu hỏi How long.',
      'Sai loại thông tin: Đáp vị trí tầng lầu (cho Where).'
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
    audioScriptVi: 'Bạn có muốn tôi đặt giúp xe trung chuyển ra sân bay không? (A) Thực ra có một đồng nghiệp đã ngỏ ý lái xe chở tôi rồi. (B) Có, phòng khách sạn rất yên tĩnh. (C) Tại Cổng 19.',
    question: 'Would you like me to reserve a shuttle to the airport?',
    questionVi: 'Bạn có muốn tôi đặt giúp xe ra sân bay không?',
    options: [
      '(A) Actually, a colleague offered to drive me.',
      '(B) Yes, the hotel room was quiet.',
      '(C) At Gate 19.'
    ],
    optionsVi: [
      'Thực ra một đồng nghiệp đã đề nghị chở tôi đi rồi.',
      'Có, phòng khách sạn yên tĩnh lắm.',
      'Ở Cổng số 19.'
    ],
    optionExplanations: [
      'Chính xác: Từ chối gián tiếp lời đề nghị giúp vì đã có đồng nghiệp chở đi rồi.',
      'Sai ngữ cảnh & thì: Tự dưng khen phòng khách sạn yên tĩnh (quá khứ).',
      'Sai loại câu: Đáp địa điểm cổng bay không ăn nhập lời mời đặt xe.'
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
    audioScriptVi: 'Chẳng phải ông Patel đã ký hợp đồng nhà cung cấp rồi sao? (A) Biển hiệu đèn neon đã được sửa hôm qua. (B) Chưa, ông ấy vẫn đang xem lại phần giá. (C) Cho ba trăm sản phẩm.',
    question: 'Didn\'t Mr. Patel already sign the vendor contract?',
    questionVi: 'Chẳng phải ông Patel đã ký hợp đồng với nhà cung cấp rồi hay sao?',
    options: [
      '(A) The neon sign was fixed yesterday.',
      '(B) No, he is still reviewing the pricing section.',
      '(C) For three hundred units.'
    ],
    optionsVi: [
      'Biển hiệu đèn neon được sửa từ hôm qua rồi.',
      'Chưa đâu, ông ấy vẫn đang kiểm tra lại mục giá.',
      'Cho đơn hàng ba trăm chiếc.'
    ],
    optionExplanations: [
      'Bẫy đa nghĩa kinh điển: "sign" trong câu hỏi là động từ "ký tên", ở (A) là danh từ "biển hiệu"!',
      'Chính xác: Câu hỏi phủ định dịch bình thường → Trả lời "No, ông ấy vẫn đang xem phần giá" rất tự nhiên.',
      'Sai loại câu hỏi: Đáp số lượng (cho How many).'
    ],
    correctAnswer: 1,
    quickRule3s: 'Câu hỏi phủ định ("Didn\'t...?") → Trả lời bình thường theo sự thật. Bẫy (A) đồng âm "sign"!',
    explanationVi: 'Ông Patel chưa ký vì vẫn đang xem xét lại mục giá cả ("still reviewing").',
    evidenceQuote: 'No, he is still reviewing the pricing section.',
    trapType: 'homophone'
  },
  {
    id: 7108, part: 2, tier: 4, accent: 'UK',
    audioScript: 'Who should I contact about resetting my portal password? (A) Let me forward you the IT helpdesk extension. (B) In front of the security gate. (C) We reset the clock last Sunday.',
    audioScriptVi: 'Tôi nên liên hệ ai để đặt lại mật khẩu cổng thông tin? (A) Để tôi chuyển bạn số máy nhánh bộ phận hỗ trợ IT. (B) Phía trước cổng bảo vệ. (C) Chúng tôi đã chỉnh lại đồng hồ Chủ nhật trước.',
    question: 'Who should I contact about resetting my portal password?',
    questionVi: 'Tôi cần liên hệ ai để cấp lại mật khẩu cổng thông tin?',
    options: [
      '(A) Let me forward you the IT helpdesk extension.',
      '(B) In front of the security gate.',
      '(C) We reset the clock last Sunday.'
    ],
    optionsVi: [
      'Để tôi gửi cho bạn số máy nhánh của bộ phận hỗ trợ IT.',
      'Ở ngay phía trước cổng an ninh.',
      'Chúng tôi đã cài lại đồng hồ vào Chủ nhật vừa rồi.'
    ],
    optionExplanations: [
      'Chính xác: Đáp gián tiếp chỉ bộ phận xử lý ("IT helpdesk") bằng cách cung cấp số máy nhánh liên hệ.',
      'Sai loại câu hỏi: Đáp vị trí không gian thay cho người/bộ phận phụ trách.',
      'Bẫy lặp từ: Nhại chữ "reset" nhưng chuyển sang chuyện đặt lại đồng hồ.'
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
      {
        speaker: 'Woman', gender: 'female', accent: 'UK',
        text: 'Good afternoon, MetroTech Support. How can I assist your office today?',
        textVi: 'Chào buổi chiều, Hỗ trợ MetroTech xin nghe. Tôi có thể giúp gì cho văn phòng của anh hôm nay?'
      },
      {
        speaker: 'Man', gender: 'male', accent: 'US',
        text: 'Hi, our design department laptop has been shutting down unexpectedly, and our presentation is tomorrow morning. We need it inspected within twenty-four hours and backed by a warranty.',
        textVi: 'Chào chị, laptop phòng thiết kế bên tôi đột ngột bị tắt nguồn liên tục mà sáng mai chúng tôi có buổi thuyết trình. Chúng tôi cần kiểm tra xong trong 24 giờ và có kèm bảo hành.'
      },
      {
        speaker: 'Woman', gender: 'female', accent: 'UK',
        text: 'Understood. And since your firm holds a corporate account with us, you also qualify for our standard corporate fee reduction.',
        textVi: 'Tôi hiểu rồi. Và vì công ty anh có tài khoản doanh nghiệp bên tôi nên anh cũng đủ điều kiện nhận mức giảm giá chuẩn dành cho doanh nghiệp.'
      }
    ],
    question: 'What problem is the man calling about?',
    questionVi: 'Người đàn ông đang gọi điện để báo vấn đề gì?',
    options: [
      'A missing USB flash drive',
      'An office laptop turning off unexpectedly',
      'An incorrect invoice charge',
      'A cracked smartphone screen'
    ],
    optionsVi: [
      'Một chiếc USB bị thất lạc',
      'Một chiếc laptop văn phòng đột ngột tắt nguồn',
      'Một khoản thu sai trên hóa đơn',
      'Màn hình điện thoại bị nứt vỡ'
    ],
    optionExplanations: [
      'Nhiễu bảng biểu: Bảng có mục USB Drive nhưng không phải sự cố anh ta báo.',
      'Chính xác: "shutting down unexpectedly" được paraphrase thành "turning off unexpectedly".',
      'Không được đề cập trong đoạn hội thoại.',
      'Nhiễu từ bảng (Basic Screen Swap): Không nói về màn hình điện thoại vỡ.'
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
      {
        speaker: 'Woman', gender: 'female', accent: 'UK',
        text: 'Good afternoon, MetroTech Support. How can I assist your office today?',
        textVi: 'Chào buổi chiều, Hỗ trợ MetroTech xin nghe. Tôi có thể giúp gì cho văn phòng của anh hôm nay?'
      },
      {
        speaker: 'Man', gender: 'male', accent: 'US',
        text: 'Hi, our design department laptop has been shutting down unexpectedly, and our presentation is tomorrow morning. We need it inspected within twenty-four hours and backed by a warranty.',
        textVi: 'Chào chị, laptop phòng thiết kế bên tôi đột ngột bị tắt nguồn liên tục mà sáng mai chúng tôi có buổi thuyết trình. Chúng tôi cần kiểm tra xong trong 24 giờ và có kèm bảo hành.'
      },
      {
        speaker: 'Woman', gender: 'female', accent: 'UK',
        text: 'Understood. And since your firm holds a corporate account with us, you also qualify for our standard corporate fee reduction.',
        textVi: 'Tôi hiểu rồi. Và vì công ty anh có tài khoản doanh nghiệp bên tôi nên anh cũng đủ điều kiện nhận mức giảm giá chuẩn dành cho doanh nghiệp.'
      }
    ],
    question: 'Look at the graphic. Which package best fits the man\'s requirements?',
    questionVi: 'Nhìn vào bảng giá. Gói dịch vụ nào đáp ứng đúng yêu cầu của người đàn ông?',
    options: [
      'Basic Screen Swap',
      'Battery Boost Pro',
      'Full Office Tune-Up',
      'Express Data Backup'
    ],
    optionsVi: [
      'Gói Thay Màn Hình Cơ Bản (48 giờ, không bảo hành)',
      'Gói Nâng Pin Pro (Trong ngày, chỉ quét chẩn đoán)',
      'Gói Bảo Dưỡng Văn Phòng Toàn Diện (24 giờ + Bảo hành 1 năm)',
      'Gói Sao Lưu Dữ Liệu Nhanh (2 giờ, tặng USB)'
    ],
    optionExplanations: [
      'Sai thời gian: Mất 48 giờ, quá trễ cho buổi thuyết trình sáng mai.',
      'Thiếu bảo hành: Không bao gồm "1-Year Warranty".',
      'Chính xác: Gói duy nhất đáp ứng 24 Hours + 1-Year Warranty như người đàn ông yêu cầu.',
      'Sai nhu cầu & thiếu bảo hành.'
    ],
    correctAnswer: 2,
    quickRule3s: 'Nối 2 điều kiện trong audio ("within twenty-four hours" + "backed by a warranty") vào bảng → Dòng 3!',
    explanationVi: 'Chỉ có gói "Full Office Tune-Up" đáp ứng đồng thời thời gian xử lý 24 giờ và kèm bảo hành 1 năm.',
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
      {
        speaker: 'Woman', gender: 'female', accent: 'UK',
        text: 'Good afternoon, MetroTech Support. How can I assist your office today?',
        textVi: 'Chào buổi chiều, Hỗ trợ MetroTech xin nghe. Tôi có thể giúp gì cho văn phòng của anh hôm nay?'
      },
      {
        speaker: 'Man', gender: 'male', accent: 'US',
        text: 'Hi, our design department laptop has been shutting down unexpectedly, and our presentation is tomorrow morning. We need it inspected within twenty-four hours and backed by a warranty.',
        textVi: 'Chào chị, laptop phòng thiết kế bên tôi đột ngột bị tắt nguồn liên tục mà sáng mai chúng tôi có buổi thuyết trình. Chúng tôi cần kiểm tra xong trong 24 giờ và có kèm bảo hành.'
      },
      {
        speaker: 'Woman', gender: 'female', accent: 'UK',
        text: 'Understood. And since your firm holds a corporate account with us, you also qualify for our standard corporate fee reduction.',
        textVi: 'Tôi hiểu rồi. Và vì công ty anh có tài khoản doanh nghiệp bên tôi nên anh cũng đủ điều kiện nhận mức giảm giá chuẩn dành cho doanh nghiệp.'
      }
    ],
    question: 'How much will the man\'s company pay after the discount?',
    questionVi: 'Công ty của người đàn ông sẽ phải trả bao nhiêu sau khi áp dụng giảm giá?',
    options: ['$65', '$89', '$105', '$120'],
    optionsVi: ['$65 (giá gói Battery)', '$89 (giá gói Screen Swap)', '$105 (đã trừ ưu đãi $15)', '$120 (giá gốc chưa giảm)'],
    optionExplanations: [
      'Sai gói dịch vụ.',
      'Sai gói dịch vụ.',
      'Chính xác: Giá gốc gói Full Office Tune-Up là $120 (trên $100 nên đủ điều kiện) trừ $15 ưu đãi tài khoản doanh nghiệp = $105.',
      'Bẫy quên trừ khuyến mãi: $120 là giá gốc chưa trừ $15 theo ghi chú cuối bảng.'
    ],
    correctAnswer: 2,
    quickRule3s: 'Tính toán trên bảng + footnote: Giá gốc $120 (> $100) - $15 ưu đãi khách doanh nghiệp = $105!',
    explanationVi: 'Gói Full Office Tune-Up giá $120, khách doanh nghiệp được giảm $15 → $120 - $15 = $105.',
    evidenceQuote: 'Corporate account holders receive a $15 discount on packages over $100.',
    trapType: 'inference_error'
  },

  // PART 4 (3 Questions)
  {
    id: 7112, part: 4, tier: 3, accent: 'CA', groupId: 'mini_p4_1',
    audioScript: 'Welcome to this morning\'s employee orientation at BlueRidge BioLabs. Before we tour the main laboratories, please make sure your visitor lanyard stays visible at all times. Also note that photography is strictly forbidden inside the testing rooms to safeguard our ongoing pharmaceutical patents. Afterward, we will gather in cafeteria B for complimentary lunch.',
    audioScriptVi: 'Chào mừng đến buổi định hướng nhân viên sáng nay tại BlueRidge BioLabs. Trước khi tham quan các phòng thí nghiệm chính, vui lòng đeo thẻ dây của bạn ở vị trí dễ nhìn mọi lúc. Ngoài ra lưu ý nghiêm cấm chụp ảnh bên trong phòng thử nghiệm để bảo vệ các bằng sáng chế dược phẩm đang nghiên cứu. Sau đó, chúng ta sẽ tập trung tại nhà ăn B dùng bữa trưa miễn phí.',
    question: 'Who is most likely listening to this talk?',
    questionVi: 'Ai nhiều khả năng đang lắng nghe bài nói này?',
    options: [
      'Newly hired employees',
      'Building security guards',
      'Newspaper journalists',
      'Delivery truck drivers'
    ],
    optionsVi: [
      'Các nhân viên mới được tuyển dụng',
      'Nhân viên bảo vệ tòa nhà',
      'Phóng viên báo chí',
      'Tài xế xe giao hàng'
    ],
    optionExplanations: [
      'Chính xác: "employee orientation" = buổi định hướng dành cho nhân viên mới vào công ty.',
      'Sai đối tượng: Bảo vệ không tham dự buổi định hướng nhân viên dùng cơm trưa.',
      'Trái thông tin: Cấm quay phim chụp ảnh chứ không phải đón phóng viên.',
      'Sai bối cảnh hoàn toàn.'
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
    audioScriptVi: 'Chào mừng đến buổi định hướng nhân viên sáng nay tại BlueRidge BioLabs. Trước khi tham quan các phòng thí nghiệm chính, vui lòng đeo thẻ dây của bạn ở vị trí dễ nhìn mọi lúc. Ngoài ra lưu ý nghiêm cấm chụp ảnh bên trong phòng thử nghiệm để bảo vệ các bằng sáng chế dược phẩm đang nghiên cứu. Sau đó, chúng ta sẽ tập trung tại nhà ăn B dùng bữa trưa miễn phí.',
    question: 'Why is taking photographs prohibited inside the testing rooms?',
    questionVi: 'Vì sao việc chụp ảnh bị nghiêm cấm bên trong các phòng thử nghiệm?',
    options: [
      'Camera flashes damage laboratory glass.',
      'To protect unannounced pharmaceutical research.',
      'The lighting in cafeteria B is too dim.',
      'Visitors do not have security lanyards.'
    ],
    optionsVi: [
      'Đèn flash máy ảnh làm hỏng kính phòng lab.',
      'Để bảo vệ các nghiên cứu dược phẩm chưa công bố.',
      'Ánh sáng ở căng tin B quá tối.',
      'Khách tham quan không có thẻ dây an ninh.'
    ],
    optionExplanations: [
      'Không có trong bài: Không nhắc tới ánh đèn flash hay kính.',
      'Chính xác: "safeguard our ongoing pharmaceutical patents" đồng nghĩa với "protect unannounced pharmaceutical research".',
      'Bẫy ghép sai từ khóa "cafeteria B".',
      'Trái thông tin: Ai cũng phải đeo visitor lanyard rõ ràng.'
    ],
    correctAnswer: 1,
    quickRule3s: 'Paraphrase: "safeguard our ongoing pharmaceutical patents" ↔ "protect unannounced pharmaceutical research".',
    explanationVi: 'Nghiêm cấm chụp ảnh nhằm bảo vệ các bằng sáng chế dược phẩm đang nghiên cứu.',
    evidenceQuote: 'to safeguard our ongoing pharmaceutical patents',
    paraphraseNote: 'safeguard patents ↔ protect research',
    trapType: 'paraphrase_miss'
  },
  {
    id: 7114, part: 4, tier: 2, accent: 'CA', groupId: 'mini_p4_1',
    audioScript: 'Welcome to this morning\'s employee orientation at BlueRidge BioLabs. Before we tour the main laboratories, please make sure your visitor lanyard stays visible at all times. Also note that photography is strictly forbidden inside the testing rooms to safeguard our ongoing pharmaceutical patents. Afterward, we will gather in cafeteria B for complimentary lunch.',
    audioScriptVi: 'Chào mừng đến buổi định hướng nhân viên sáng nay tại BlueRidge BioLabs. Trước khi tham quan các phòng thí nghiệm chính, vui lòng đeo thẻ dây của bạn ở vị trí dễ nhìn mọi lúc. Ngoài ra lưu ý nghiêm cấm chụp ảnh bên trong phòng thử nghiệm để bảo vệ các bằng sáng chế dược phẩm đang nghiên cứu. Sau đó, chúng ta sẽ tập trung tại nhà ăn B dùng bữa trưa miễn phí.',
    question: 'What will listeners do following the laboratory tour?',
    questionVi: 'Người nghe sẽ làm gì sau chuyến tham quan phòng thí nghiệm?',
    options: [
      'Take a written safety quiz',
      'Eat a free lunch in cafeteria B',
      'Turn in their identity badges',
      'Meet the company founder'
    ],
    optionsVi: [
      'Làm bài kiểm tra an toàn viết tay',
      'Ăn bữa trưa miễn phí tại căng tin B',
      'Nộp lại thẻ định danh',
      'Gặp nhà sáng lập công ty'
    ],
    optionExplanations: [
      'Không có trong băng.',
      'Chính xác: "Afterward, we will gather in cafeteria B for complimentary lunch" (complimentary = free).',
      'Không có chi tiết thu lại thẻ.',
      'Không được nhắc tới.'
    ],
    correctAnswer: 1,
    quickRule3s: '"complimentary lunch" = "free lunch" (bữa trưa miễn phí)!',
    explanationVi: 'Sau chuyến tham quan ("Afterward"), mọi người tập trung tại căng tin B dùng bữa trưa miễn phí.',
    evidenceQuote: 'Afterward, we will gather in cafeteria B for complimentary lunch.',
    paraphraseNote: 'complimentary ↔ free',
    trapType: 'paraphrase_miss'
  },

  // PART 5 (6 Questions)
  {
    id: 7115, part: 5, tier: 2,
    question: 'The human resources director asked all job applicants to bring two forms of ______ identification.',
    questionVi: 'Giám đốc nhân sự yêu cầu tất cả ứng viên mang theo hai loại giấy tờ tùy thân chính thức.',
    options: ['office', 'official', 'officially', 'officiate'],
    optionsVi: ['văn phòng (danh từ)', 'chính thức (tính từ)', 'một cách chính thức (trạng từ)', 'làm chủ lễ / điều hành (động từ)'],
    optionExplanations: [
      'Sai nghĩa ghép cụm: Người ta nói "official ID" (giấy tờ hợp lệ chính thức), không nói "office identification".',
      'Chính xác: Tính từ "official" bổ nghĩa cho danh từ "identification".',
      'Sai từ loại: Trạng từ không đứng trước bổ nghĩa danh từ.',
      'Sai từ loại: Động từ không đi sau giới từ "of".'
    ],
    correctAnswer: 1,
    quickRule3s: 'Trước Danh từ "identification" → Cần Tính từ ("official" = chính thức)!',
    explanationVi: 'Cần tính từ "official" bổ nghĩa cho danh từ "identification" (giấy tờ tùy thân chính thức).',
    evidenceQuote: 'official identification',
    trapType: 'word_form'
  },
  {
    id: 7116, part: 5, tier: 2,
    question: 'Flights to Singapore were temporarily delayed ______ severe tropical turbulence.',
    questionVi: 'Các chuyến bay tới Singapore đã bị hoãn tạm thời do nhiễu động nhiệt đới nghiêm trọng.',
    options: ['because', 'due to', 'although', 'since'],
    optionsVi: ['bởi vì (liên từ + S+V)', 'do / bởi vì (giới từ + Cụm Danh từ)', 'mặc dù (liên từ + S+V)', 'vì / kể từ khi (liên từ + S+V)'],
    optionExplanations: [
      'Sai cấu trúc: "because" phải theo sau bởi mệnh đề S+V.',
      'Chính xác: "due to" là cụm giới từ đi thẳng trước cụm danh từ "severe tropical turbulence".',
      'Sai cả ngữ pháp (+ S+V) lẫn nghĩa tương phản.',
      'Sai cấu trúc: "since" + mệnh đề S+V.'
    ],
    correctAnswer: 1,
    quickRule3s: 'Sau chỗ trống là Cụm Danh Từ ("severe tropical turbulence") → Chọn Giới từ chỉ nguyên nhân "due to"!',
    explanationVi: '"Because" và "since" là liên từ cần Mệnh đề (S+V). "Due to" + Noun Phrase chỉ nguyên nhân.',
    evidenceQuote: 'due to severe tropical turbulence',
    trapType: 'preposition_conj'
  },
  {
    id: 7117, part: 5, tier: 3,
    question: 'Every technician in the maintenance division ______ completed the annual electrical certification.',
    questionVi: 'Mỗi kỹ thuật viên trong bộ phận bảo trì đều đã hoàn thành chứng chỉ điện hằng năm.',
    options: ['have', 'has', 'are', 'were'],
    optionsVi: ['đã (trợ động từ số nhiều)', 'đã (trợ động từ số ít)', 'là/được (số nhiều)', 'đã là/được (quá khứ số nhiều)'],
    optionExplanations: [
      'Sai hòa hợp chủ vị: Chủ ngữ mở đầu bằng "Every + N(số ít)" buộc phải chia số ít.',
      'Chính xác: "Every technician" (số ít) + "has completed" (Thì hiện tại hoàn thành).',
      'Sai thể & số: Dùng "are completed" thành bị động nghĩa vô lý ("kỹ thuật viên bị hoàn thành chứng chỉ?").',
      'Sai tương tự C (số nhiều & bị động).'
    ],
    correctAnswer: 1,
    quickRule3s: 'Chủ ngữ bắt đầu bằng "Every + Danh từ số ít" → Chia động từ SỐ ÍT (has)!',
    explanationVi: 'Every/Each + N(số ít) luôn đi với động từ chia số ít "has completed".',
    evidenceQuote: 'Every technician ... has completed',
    trapType: 'tense_voice'
  },
  {
    id: 7118, part: 5, tier: 3,
    question: 'Please review the attached draft carefully so that we can ______ any minor discrepancies before printing.',
    questionVi: 'Vui lòng xem kỹ bản nháp đính kèm để chúng ta có thể chỉnh sửa mọi sai lệch nhỏ trước khi in.',
    options: ['rectify', 'rectification', 'rectified', 'rectifying'],
    optionsVi: ['chỉnh sửa, khắc phục (V nguyên mẫu)', 'sự khắc phục (danh từ)', 'đã khắc phục (V-ed)', 'đang khắc phục (V-ing)'],
    optionExplanations: [
      'Chính xác: Sau động từ khuyết thiếu "can" bắt buộc dùng Động từ nguyên mẫu không "to" ("rectify").',
      'Sai từ loại: Danh từ không đứng sau "can".',
      'Sai dạng: V-ed không đứng sau "can".',
      'Sai dạng: V-ing không đứng ngay sau "can".'
    ],
    correctAnswer: 0,
    quickRule3s: 'Sau động từ khuyết thiếu "can" → Chọn ngay Động từ nguyên mẫu (rectify = khắc phục/sửa lỗi)!',
    explanationVi: 'Modal verb "can" + V-bare ("rectify" = chỉnh sửa các sai lệch nhỏ).',
    evidenceQuote: 'can rectify any minor discrepancies',
    trapType: 'word_form'
  },
  {
    id: 7119, part: 5, tier: 4,
    question: '______ its compact footprint, the new industrial printer handles over 90 pages per minute.',
    questionVi: 'Mặc dù kích thước chiếm chỗ nhỏ gọn, máy in công nghiệp mới vẫn xử lý hơn 90 trang mỗi phút.',
    options: ['Even though', 'Despite', 'Whereas', 'Instead'],
    optionsVi: ['Mặc dù (liên từ + S+V)', 'Mặc dù (giới từ + Cụm N)', 'Trong khi đó (liên từ + S+V)', 'Thay vì (trạng từ, phải dùng "Instead of")'],
    optionExplanations: [
      'Sai cấu trúc: Cần mệnh đề có V chia thì.',
      'Chính xác: "Despite" + Cụm danh từ ("its compact footprint") diễn tả sự tương phản.',
      'Sai cấu trúc: Cần mệnh đề S+V.',
      'Sai cấu trúc & thiếu "of": Cần "Instead of" chứ "Instead" đứng một mình là trạng từ.'
    ],
    correctAnswer: 1,
    quickRule3s: 'Sau chỗ trống là Cụm Danh từ ("its compact footprint") + ngữ nghĩa tương phản → Chọn Despite!',
    explanationVi: 'Mặc dù kích thước nhỏ gọn, máy in vẫn đạt tốc độ 90 trang/phút. "Despite" đứng trước cụm danh từ.',
    evidenceQuote: 'Despite its compact footprint',
    trapType: 'preposition_conj'
  },
  {
    id: 7120, part: 5, tier: 4,
    question: 'Management insisted that the updated privacy policy ______ posted on the homepage immediately.',
    questionVi: 'Ban giám đốc nhấn mạnh yêu cầu rằng chính sách bảo mật cập nhật phải được đăng ngay lên trang chủ.',
    options: ['is', 'was', 'be', 'being'],
    optionsVi: ['là (chia hiện tại)', 'đã là (chia quá khứ)', 'được (nguyên mẫu thức giả định)', 'đang (V-ing)'],
    optionExplanations: [
      'Bẫy chia thì theo "policy": Trong thức giả định sau "insisted that...", không chia "is".',
      'Bẫy chia thì quá khứ theo "insisted": Không chia "was".',
      'Chính xác: Sau "insist / recommend / suggest + that + S" dùng nguyên mẫu "(should) be".',
      'Sai cấu trúc.'
    ],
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
        body: `Dear CloudVault Member,\n\nThank you for relying on CloudVault for secure file storage over the past year. Your annual subscription is scheduled to renew [7121]______ December 15.\n\nTo celebrate your loyalty, we are doubling your encrypted cloud storage space from 500GB to 1TB at no extra fee. [7122]______. You do not need to install any software update to access the extra capacity.\n\nIf you wish to switch to a monthly billing cycle or modify your payment card, please [7123]______ your account dashboard before December 10. [7124]______, your existing card will be billed at your locked-in renewal rate.`,
        bodyVi: `Kính gửi Thành viên CloudVault,\n\nCảm ơn bạn đã tin dùng CloudVault để lưu trữ tệp tin bảo mật trong năm qua. Gói đăng ký hằng năm của bạn dự kiến sẽ tự động gia hạn vào ngày 15 tháng 12.\n\nĐể tri ân sự gắn bó của bạn, chúng tôi đang tăng gấp đôi dung lượng lưu trữ đám mây mã hóa từ 500GB lên 1TB miễn phí. Bản nâng cấp này sẽ được tự động áp dụng vào hồ sơ của bạn. Bạn không cần cài đặt bất kỳ bản cập nhật phần mềm nào để dùng dung lượng tăng thêm.\n\nNếu bạn muốn chuyển sang chu kỳ thanh toán hằng tháng hoặc đổi thẻ thanh toán, vui lòng truy cập bảng điều khiển tài khoản trước ngày 10 tháng 12. Nếu không, thẻ hiện tại của bạn sẽ được tính phí theo mức giá gia hạn cố định sẵn.`
      }
    ],
    question: 'Select the best preposition for blank [7121]:',
    questionVi: 'Chọn giới từ đúng nhất điền vào chỗ trống [7121]:',
    options: ['on', 'at', 'in', 'by'],
    optionsVi: ['vào ngày (dùng cho ngày cụ thể)', 'vào lúc (giờ cụ thể)', 'vào tháng/năm', 'trước hạn chót'],
    optionExplanations: [
      'Chính xác: Trước ngày tháng cụ thể có cả tháng và ngày ("December 15") luôn dùng giới từ "on".',
      'Sai cách dùng: "at" dùng với giờ giấc (at 5 P.M.).',
      'Sai cách dùng: "in" dùng cho tháng/năm không có ngày (in December).',
      'Không chuẩn ngữ cảnh lịch gia hạn cố định ("scheduled to renew on + ngày").'
    ],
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
        body: `Dear CloudVault Member,\n\nThank you for relying on CloudVault for secure file storage over the past year. Your annual subscription is scheduled to renew [7121]______ December 15.\n\nTo celebrate your loyalty, we are doubling your encrypted cloud storage space from 500GB to 1TB at no extra fee. [7122]______. You do not need to install any software update to access the extra capacity.\n\nIf you wish to switch to a monthly billing cycle or modify your payment card, please [7123]______ your account dashboard before December 10. [7124]______, your existing card will be billed at your locked-in renewal rate.`,
        bodyVi: `Kính gửi Thành viên CloudVault,\n\nCảm ơn bạn đã tin dùng CloudVault để lưu trữ tệp tin bảo mật trong năm qua. Gói đăng ký hằng năm của bạn dự kiến sẽ tự động gia hạn vào ngày 15 tháng 12.\n\nĐể tri ân sự gắn bó của bạn, chúng tôi đang tăng gấp đôi dung lượng lưu trữ đám mây mã hóa từ 500GB lên 1TB miễn phí. Bản nâng cấp này sẽ được tự động áp dụng vào hồ sơ của bạn. Bạn không cần cài đặt bất kỳ bản cập nhật phần mềm nào để dùng dung lượng tăng thêm.\n\nNếu bạn muốn chuyển sang chu kỳ thanh toán hằng tháng hoặc đổi thẻ thanh toán, vui lòng truy cập bảng điều khiển tài khoản trước ngày 10 tháng 12. Nếu không, thẻ hiện tại của bạn sẽ được tính phí theo mức giá gia hạn cố định sẵn.`
      }
    ],
    question: 'Which sentence fits best in blank [7122]?',
    questionVi: 'Câu nào phù hợp nhất để chèn vào chỗ trống [7122]?',
    options: [
      'Our branch offices will close for national holidays.',
      'This upgrade will be applied automatically to your profile.',
      'Passwords must contain at least twelve symbols.',
      'Please ship the damaged hard drive back to us.'
    ],
    optionsVi: [
      'Các văn phòng chi nhánh của chúng tôi sẽ đóng cửa nghỉ lễ.',
      'Gói nâng cấp này sẽ được áp dụng tự động cho hồ sơ của bạn.',
      'Mật khẩu phải chứa ít nhất mười hai ký tự đặc biệt.',
      'Vui lòng gửi trả lại ổ cứng bị hỏng cho chúng tôi.'
    ],
    optionExplanations: [
      'Lạc đề hoàn toàn.',
      'Chính xác: Câu sau nói "Bạn không cần cài thêm bản cập nhật phần mềm" liên kết trực tiếp với ý "Nâng cấp này được áp dụng tự động" ("This upgrade").',
      'Lạc đề về mật khẩu.',
      'Sai bối cảnh: CloudVault là dịch vụ lưu trữ đám mây, không nói ổ cứng vật lý hỏng.'
    ],
    correctAnswer: 1,
    quickRule3s: 'Câu trước nói tăng gấp đôi dung lượng + câu sau nói không cần cài gì thêm → Câu nối: "Nâng cấp tự động áp dụng!"',
    explanationVi: 'Câu sau bổ sung ý "Bạn không cần cài thêm phần mềm", ăn khớp với "This upgrade will be applied automatically...".',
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
        body: `Dear CloudVault Member,\n\nThank you for relying on CloudVault for secure file storage over the past year. Your annual subscription is scheduled to renew [7121]______ December 15.\n\nTo celebrate your loyalty, we are doubling your encrypted cloud storage space from 500GB to 1TB at no extra fee. [7122]______. You do not need to install any software update to access the extra capacity.\n\nIf you wish to switch to a monthly billing cycle or modify your payment card, please [7123]______ your account dashboard before December 10. [7124]______, your existing card will be billed at your locked-in renewal rate.`,
        bodyVi: `Kính gửi Thành viên CloudVault,\n\nCảm ơn bạn đã tin dùng CloudVault để lưu trữ tệp tin bảo mật trong năm qua. Gói đăng ký hằng năm của bạn dự kiến sẽ tự động gia hạn vào ngày 15 tháng 12.\n\nĐể tri ân sự gắn bó của bạn, chúng tôi đang tăng gấp đôi dung lượng lưu trữ đám mây mã hóa từ 500GB lên 1TB miễn phí. Bản nâng cấp này sẽ được tự động áp dụng vào hồ sơ của bạn. Bạn không cần cài đặt bất kỳ bản cập nhật phần mềm nào để dùng dung lượng tăng thêm.\n\nNếu bạn muốn chuyển sang chu kỳ thanh toán hằng tháng hoặc đổi thẻ thanh toán, vui lòng truy cập bảng điều khiển tài khoản trước ngày 10 tháng 12. Nếu không, thẻ hiện tại của bạn sẽ được tính phí theo mức giá gia hạn cố định sẵn.`
      }
    ],
    question: 'Select the best verb for blank [7123]:',
    questionVi: 'Chọn từ loại phù hợp nhất cho chỗ trống [7123]:',
    options: ['visit', 'visiting', 'visited', 'visitor'],
    optionsVi: [
      'truy cập / ghé thăm (V nguyên mẫu)',
      'đang truy cập (V-ing)',
      'đã truy cập (V-ed)',
      'khách ghé thăm (danh từ)'
    ],
    optionExplanations: [
      'Chính xác: Câu mệnh lệnh lịch sự "please + V(nguyên mẫu)" → visit.',
      'Sai dạng sau "please".',
      'Sai thì & dạng động từ.',
      'Sai từ loại (danh từ).'
    ],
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
        body: `Dear CloudVault Member,\n\nThank you for relying on CloudVault for secure file storage over the past year. Your annual subscription is scheduled to renew [7121]______ December 15.\n\nTo celebrate your loyalty, we are doubling your encrypted cloud storage space from 500GB to 1TB at no extra fee. [7122]______. You do not need to install any software update to access the extra capacity.\n\nIf you wish to switch to a monthly billing cycle or modify your payment card, please [7123]______ your account dashboard before December 10. [7124]______, your existing card will be billed at your locked-in renewal rate.`,
        bodyVi: `Kính gửi Thành viên CloudVault,\n\nCảm ơn bạn đã tin dùng CloudVault để lưu trữ tệp tin bảo mật trong năm qua. Gói đăng ký hằng năm của bạn dự kiến sẽ tự động gia hạn vào ngày 15 tháng 12.\n\nĐể tri ân sự gắn bó của bạn, chúng tôi đang tăng gấp đôi dung lượng lưu trữ đám mây mã hóa từ 500GB lên 1TB miễn phí. Bản nâng cấp này sẽ được tự động áp dụng vào hồ sơ của bạn. Bạn không cần cài đặt bất kỳ bản cập nhật phần mềm nào để dùng dung lượng tăng thêm.\n\nNếu bạn muốn chuyển sang chu kỳ thanh toán hằng tháng hoặc đổi thẻ thanh toán, vui lòng truy cập bảng điều khiển tài khoản trước ngày 10 tháng 12. Nếu không, thẻ hiện tại của bạn sẽ được tính phí theo mức giá gia hạn cố định sẵn.`
      }
    ],
    question: 'Select the best transition word for blank [7124]:',
    questionVi: 'Chọn từ nối phù hợp nhất điền vào chỗ trống [7124]:',
    options: ['Otherwise', 'Moreover', 'Therefore', 'Meanwhile'],
    optionsVi: [
      'Nếu không thì / Trái lại (nếu không thực hiện bước trước)',
      'Hơn nữa / Thêm vào đó',
      'Do đó / Vì vậy',
      'Trong khi đó'
    ],
    optionExplanations: [
      'Chính xác: Nếu muốn đổi thẻ thì làm trước 10/12; NẾU KHÔNG ("Otherwise"), hệ thống sẽ trừ vào thẻ cũ.',
      'Sai logic: Không phải bổ sung thêm một ưu đãi cùng chiều.',
      'Sai quan hệ nhân–quả.',
      'Sai ngữ cảnh thời gian song song.'
    ],
    correctAnswer: 0,
    quickRule3s: 'Nếu muốn đổi thẻ thì vào trước ngày 10/12; NẾU KHÔNG (Otherwise) hệ thống tự trừ thẻ cũ!',
    explanationVi: 'Otherwise mang nghĩa "Nếu không làm vậy, thẻ hiện tại sẽ tự động được thanh toán".',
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
        body: `After twelve successful years on Maple Avenue, Greenfield Organic Market is relocating to a spacious new storefront at 420 Riverfront Plaza on August 18. The expanded venue features twice as much refrigerated produce space, an on-site zero-waste bulk grain station, and free underground parking for 120 vehicles.\n\nOur Maple Avenue store will close permanently at 5:00 P.M. on August 15 to complete inventory moving. To thank our loyal neighborhood patrons, everyone visiting the new plaza location during opening weekend (August 18–20) will receive a reusable canvas tote bag with any purchase over $25.`,
        bodyVi: `Sau 12 năm thành công tại Đại lộ Maple, Cửa hàng Thực phẩm Hữu cơ Greenfield chuyển sang mặt bằng rộng rãi mới tại số 420 Riverfront Plaza vào ngày 18/8. Địa điểm mở rộng mới có không gian trưng bày rau củ đông lạnh rộng gấp đôi, quầy ngũ cốc không rác thải và bãi đậu xe ngầm miễn phí cho 120 xe.\n\nCửa hàng ở Đại lộ Maple sẽ đóng cửa vĩnh viễn lúc 5 giờ chiều ngày 15/8 để chuyển hàng tồn kho. Để tri ân khách hàng, mọi người ghé địa điểm mới vào cuối tuần khai trương (18–20/8) sẽ được tặng túi vải canvas tái sử dụng cho hóa đơn mua sắm trên $25.`
      }
    ],
    question: 'Why is Greenfield Organic Market moving to 420 Riverfront Plaza?',
    questionVi: 'Tại sao Greenfield Organic Market lại chuyển địa điểm đến 420 Riverfront Plaza?',
    options: [
      'Rent prices increased on Maple Avenue.',
      'The new location offers significantly larger retail space.',
      'The previous store suffered storm damage.',
      'City officials required the old building to be demolished.'
    ],
    optionsVi: [
      'Giá thuê mặt bằng ở Đại lộ Maple tăng cao.',
      'Địa điểm mới mang lại không gian bán lẻ rộng lớn hơn hẳn.',
      'Cửa hàng cũ bị hư hại do bão.',
      'Chính quyền thành phố yêu cầu phá dỡ tòa nhà cũ.'
    ],
    optionExplanations: [
      'Không nhắc tới giá thuê mặt bằng.',
      'Chính xác: "spacious new storefront / expanded venue / twice as much space" được diễn đạt lại thành "significantly larger retail space".',
      'Không nhắc tới thiên tai hay hư hại.',
      'Không có chi tiết tháo dỡ tòa nhà.'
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
        body: `After twelve successful years on Maple Avenue, Greenfield Organic Market is relocating to a spacious new storefront at 420 Riverfront Plaza on August 18. The expanded venue features twice as much refrigerated produce space, an on-site zero-waste bulk grain station, and free underground parking for 120 vehicles.\n\nOur Maple Avenue store will close permanently at 5:00 P.M. on August 15 to complete inventory moving. To thank our loyal neighborhood patrons, everyone visiting the new plaza location during opening weekend (August 18–20) will receive a reusable canvas tote bag with any purchase over $25.`,
        bodyVi: `Sau 12 năm thành công tại Đại lộ Maple, Cửa hàng Thực phẩm Hữu cơ Greenfield chuyển sang mặt bằng rộng rãi mới tại số 420 Riverfront Plaza vào ngày 18/8. Địa điểm mở rộng mới có không gian trưng bày rau củ đông lạnh rộng gấp đôi, quầy ngũ cốc không rác thải và bãi đậu xe ngầm miễn phí cho 120 xe.\n\nCửa hàng ở Đại lộ Maple sẽ đóng cửa vĩnh viễn lúc 5 giờ chiều ngày 15/8 để chuyển hàng tồn kho. Để tri ân khách hàng, mọi người ghé địa điểm mới vào cuối tuần khai trương (18–20/8) sẽ được tặng túi vải canvas tái sử dụng cho hóa đơn mua sắm trên $25.`
      }
    ],
    question: 'How can a customer receive a free canvas tote bag during opening weekend?',
    questionVi: 'Làm thế nào khách hàng có thể nhận được túi vải miễn phí dịp cuối tuần khai trương?',
    options: [
      'By helping volunteers move inventory on August 15',
      'By signing up for a monthly organic meal plan',
      'By spending more than $25 at the new store',
      'By parking in the underground garage before noon'
    ],
    optionsVi: [
      'Bằng cách phụ tình nguyện viên chuyển hàng vào ngày 15/8',
      'Bằng cách đăng ký gói thực đơn hữu cơ hằng tháng',
      'Bằng cách mua sắm hóa đơn hơn $25 tại cửa hàng mới',
      'Bằng cách gửi xe dưới hầm trước buổi trưa'
    ],
    optionExplanations: [
      'Không có chi tiết khách hàng phụ chuyển hàng.',
      'Không có nhắc gói đăng ký tháng.',
      'Chính xác: Câu cuối ghi "with any purchase over $25" = spending more than $25.',
      'Bãi xe ngầm miễn phí là tiện ích riêng, không phải điều kiện tặng túi.'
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
        body: `Hi Bistro Catering,\n\nFinTech Hub is hosting our annual developer workshop on Friday, September 19, for 60 attendees. We would like to order your "Executive Sandwich Platter" package for a 12:30 P.M. delivery to our 7th-floor training suite at 88 Pine Street.\n\nPlease note that ten attendees follow a strict gluten-free diet. Could you package their meals separately with clear labels? Kindly send an itemized price estimate.`,
        bodyVi: `Chào Bistro Catering,\n\nFinTech Hub sẽ tổ chức hội thảo lập trình viên thường niên vào thứ Sáu, ngày 19/9 cho 60 người tham dự. Chúng tôi muốn đặt gói "Executive Sandwich Platter" giao lúc 12:30 trưa tới phòng đào tạo tầng 7 tại số 88 phố Pine.\n\nLưu ý có 10 người theo chế độ ăn không gluten nghiêm ngặt. Quý công ty vui lòng đóng gói phần ăn của họ riêng biệt kèm nhãn rõ ràng nhé? Xin gửi bảng báo giá chi tiết từng mục.`
      },
      {
        label: 'Document 2: Bistro Catering Menu & Policy',
        docType: 'invoice',
        headerMeta: 'Bistro Catering Corporate Menu • Updated August',
        body: `• Classic Box Lunch ($14/person): Wrap, chips, cookie (Min 15 guests)\n• Executive Sandwich Platter ($18/person): Artisan sandwiches, seasonal salad, sparkling water\n• Hot Mediterranean Buffet ($24/person): Grilled chicken, rice pilaf, hummus (Min 30 guests)\nDietary Requests: Gluten-free substitutions add $2 per special meal.\nDelivery Fee: Waived for all orders totaling $800 or more.`,
        bodyVi: `• Hộp Cơm Trưa Cổ Điển ($14/người): Bánh cuộn, khoai tây chiên, bánh quy (Tối thiểu 15 khách)\n• Khay Sandwich Cao Cấp ($18/người): Sandwich thủ công, salad theo mùa, nước khoáng có ga\n• Buffet Địa Trung Hải Nóng ($24/người): Gà nướng, cơm pilaf, sốt hummus (Tối thiểu 30 khách)\nYêu cầu ăn kiêng: Đổi sang món không gluten phụ thu $2 mỗi suất đặc biệt.\nPhí giao hàng: Miễn phí toàn bộ đơn hàng từ $800 trở lên.`
      }
    ],
    question: 'What is the total cost of the catering order before tax, including any applicable fees?',
    questionVi: 'Tổng chi phí đơn đặt tiệc trước thuế bao gồm các phụ phí liên quan là bao nhiêu?',
    options: ['$1,080', '$1,100', '$1,140', '$1,200'],
    optionsVi: [
      '$1,080 (chưa cộng phụ phí 10 suất ăn kiêng)',
      '$1,100 (đúng tổng: 60×$18 + 10×$2, miễn ship)',
      '$1,140',
      '$1,200'
    ],
    optionExplanations: [
      'Bẫy tính thiếu phụ phí: 60 × $18 = $1,080 nhưng quên 10 suất gluten-free × $2 = $20.',
      'Chính xác: (60 × $18) + (10 × $2) = $1,080 + $20 = $1,100. Vì > $800 nên phí ship = $0 (Waived).',
      'Sai phép tính.',
      'Sai phép tính.'
    ],
    correctAnswer: 1,
    quickRule3s: 'Đọc chéo 2 văn bản: 60 người × $18 = $1,080 + (10 suất gluten-free × $2 = $20) = $1,100. Miễn phí ship vì > $800!',
    explanationVi: '60 khách × gói $18 = $1,080, cộng 10 suất ăn không gluten (+$2/suất) = $1,100. Phí giao hàng miễn phí.',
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
        body: `Hi Bistro Catering,\n\nFinTech Hub is hosting our annual developer workshop on Friday, September 19, for 60 attendees. We would like to order your "Executive Sandwich Platter" package for a 12:30 P.M. delivery to our 7th-floor training suite at 88 Pine Street.\n\nPlease note that ten attendees follow a strict gluten-free diet. Could you package their meals separately with clear labels? Kindly send an itemized price estimate.`,
        bodyVi: `Chào Bistro Catering,\n\nFinTech Hub sẽ tổ chức hội thảo lập trình viên thường niên vào thứ Sáu, ngày 19/9 cho 60 người tham dự. Chúng tôi muốn đặt gói "Executive Sandwich Platter" giao lúc 12:30 trưa tới phòng đào tạo tầng 7 tại số 88 phố Pine.\n\nLưu ý có 10 người theo chế độ ăn không gluten nghiêm ngặt. Quý công ty vui lòng đóng gói phần ăn của họ riêng biệt kèm nhãn rõ ràng nhé? Xin gửi bảng báo giá chi tiết từng mục.`
      },
      {
        label: 'Document 2: Bistro Catering Menu & Policy',
        docType: 'invoice',
        headerMeta: 'Bistro Catering Corporate Menu • Updated August',
        body: `• Classic Box Lunch ($14/person): Wrap, chips, cookie (Min 15 guests)\n• Executive Sandwich Platter ($18/person): Artisan sandwiches, seasonal salad, sparkling water\n• Hot Mediterranean Buffet ($24/person): Grilled chicken, rice pilaf, hummus (Min 30 guests)\nDietary Requests: Gluten-free substitutions add $2 per special meal.\nDelivery Fee: Waived for all orders totaling $800 or more.`,
        bodyVi: `• Hộp Cơm Trưa Cổ Điển ($14/người): Bánh cuộn, khoai tây chiên, bánh quy (Tối thiểu 15 khách)\n• Khay Sandwich Cao Cấp ($18/người): Sandwich thủ công, salad theo mùa, nước khoáng có ga\n• Buffet Địa Trung Hải Nóng ($24/người): Gà nướng, cơm pilaf, sốt hummus (Tối thiểu 30 khách)\nYêu cầu ăn kiêng: Đổi sang món không gluten phụ thu $2 mỗi suất đặc biệt.\nPhí giao hàng: Miễn phí toàn bộ đơn hàng từ $800 trở lên.`
      }
    ],
    question: 'What special instruction did Daniel Cho give regarding ten guests?',
    questionVi: 'Daniel Cho đã dặn dò yêu cầu đặc biệt gì liên quan tới 10 vị khách?',
    options: [
      'Their food should arrive thirty minutes earlier.',
      'Their gluten-free meals must be packed and labeled individually.',
      'They should receive the Hot Mediterranean Buffet instead.',
      'They prefer sparkling water over coffee.'
    ],
    optionsVi: [
      'Đồ ăn của họ phải tới sớm hơn ba mươi phút.',
      'Các suất ăn không gluten của họ phải được đóng gói riêng và dán nhãn rõ.',
      'Họ nên nhận gói Buffet Địa Trung Hải Nóng thay thế.',
      'Họ thích nước có ga hơn cà phê.'
    ],
    optionExplanations: [
      'Không nhắc giao sớm 30 phút.',
      'Chính xác: Email ghi "package their meals separately with clear labels".',
      'Sai gói đặt.',
      'Không nhắc cà phê hay sở thích nước uống.'
    ],
    correctAnswer: 1,
    quickRule3s: 'Tìm từ khóa "ten attendees" → "package their meals separately with clear labels"!',
    explanationVi: 'Trong email, Daniel yêu cầu đóng gói riêng và dán nhãn rõ ràng cho 10 người ăn không chứa gluten.',
    evidenceQuote: 'package their meals separately with clear labels',
    paraphraseNote: 'package separately ↔ packed individually',
    trapType: 'paraphrase_miss'
  }
];

const MARATHON_EXTRA_QUESTIONS: ToeicQuestionItem[] = [
  {
    id: 7201, part: 1, tier: 2, accent: 'UK', sceneId: 'park_walkway',
    audioScript: 'Look at the picture. (A) A pedestrian is walking along a paved path. (B) Workers are trimming hedges near the pond. (C) Several benches are stacked on a truck. (D) People are cycling through thick fog.',
    audioScriptVi: 'Hãy nhìn ảnh. (A) Một người đi bộ đang bước dọc theo lối đi lát đá. (B) Công nhân đang tỉa hàng rào cây gần ao. (C) Nhiều ghế băng đang được chất lên xe tải. (D) Mọi người đang đạp xe qua lớp sương mù dày.',
    question: 'Choose the statement that best describes the photograph.',
    questionVi: 'Chọn câu mô tả chính xác bức ảnh lối đi công viên.',
    options: [
      '(A) A pedestrian is walking along a paved path.',
      '(B) Workers are trimming hedges near the pond.',
      '(C) Several benches are stacked on a truck.',
      '(D) People are cycling through thick fog.'
    ],
    optionsVi: [
      'Một người đi bộ đang đi dọc theo con đường lát đá.',
      'Công nhân đang cắt tỉa bụi cây gần hồ nước.',
      'Vài chiếc ghế băng đang xếp chồng trên xe tải.',
      'Mọi người đang đạp xe trong sương mù dày đặc.'
    ],
    optionExplanations: [
      'Chính xác: Hình có một người đi bộ dọc theo con đường lát đá ("paved path").',
      'Sai nhân vật: Không có công nhân cắt tỉa cây.',
      'Sai trạng thái: Ghế công viên đặt dọc lối đi, không chất lên xe tải.',
      'Sai bối cảnh: Trời sáng rõ, không có sương mù hay xe đạp.'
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
    audioScriptVi: 'Sao chúng ta không dời ngày ra mắt sản phẩm sang thứ Năm tuần tới nhỉ? (A) Lịch đó thực sự thuận tiện hơn cho đội thiết kế đấy. (B) Gần cửa sảnh chính. (C) Chúng tôi đã phóng ba tên lửa.',
    question: 'Why don\'t we move the product launch to next Thursday?',
    questionVi: 'Hay là chúng ta chuyển lịch ra mắt sản phẩm sang thứ Năm tuần tới nhé?',
    options: [
      '(A) That actually works better for the design team.',
      '(B) Near the main lobby entrance.',
      '(C) We launched three rockets.'
    ],
    optionsVi: [
      'Thực ra lịch đó lại phù hợp hơn với đội thiết kế.',
      'Ở gần lối vào sảnh chính.',
      'Chúng tôi đã phóng ba quả tên lửa.'
    ],
    optionExplanations: [
      'Chính xác: "Why don\'t we...?" là câu ĐỀ XUẤT chứ không hỏi lý do → Đồng ý "That actually works better...".',
      'Sai loại: Đáp nơi chốn không ăn nhập lời gợi ý đổi ngày.',
      'Bẫy đa nghĩa "launch": Ra mắt sản phẩm vs phóng tên lửa!'
    ],
    correctAnswer: 0,
    quickRule3s: '"Why don\'t we + V?" là câu ĐỀ XUẤT (không hỏi lý do Why!) → Đáp đồng thuận "That works better..."!',
    explanationVi: 'Why don\'t we...? dùng để gợi ý dời lịch; (A) đồng ý vì lịch đó thuận lợi hơn.',
    evidenceQuote: 'That actually works better for the design team.',
    trapType: 'indirect_response'
  },
  {
    id: 7203, part: 5, tier: 4,
    question: 'Rarely ______ such unanimous enthusiasm from investors during an initial pitch.',
    questionVi: 'Hiếm khi nào các nhà sáng lập chứng kiến sự hào hứng đồng thuận như vậy từ nhà đầu tư trong buổi gọi vốn đầu tiên.',
    options: ['the founders have seen', 'have the founders seen', 'did saw the founders', 'seen the founders'],
    optionsVi: [
      'chủ ngữ đứng trước (không đảo ngữ — SAI)',
      'đảo trợ động từ "have" lên trước "the founders" + seen (ĐÚNG)',
      'sai ngữ pháp (dùng "did" với quá khứ "saw")',
      'thiếu trợ động từ'
    ],
    optionExplanations: [
      'Sai quy tắc đảo ngữ: Trạng từ phủ định "Rarely" đầu câu buộc phải đảo Trợ động từ lên trước Chủ ngữ.',
      'Chính xác: Công thức chuẩn [Negative Adverb + Aux (have) + S (the founders) + V3 (seen)].',
      'Sai ngữ pháp kép: Không dùng "did" cùng "saw".',
      'Thiếu trợ động từ.'
    ],
    correctAnswer: 1,
    quickRule3s: 'Trạng từ phủ định "Rarely" đứng đầu câu → Đảo trợ động từ lên trước Chủ ngữ ("have the founders seen")!',
    explanationVi: 'Cấu trúc đảo ngữ với từ phủ định đầu câu (Rarely, Seldom, Never): Aux + S + V.',
    evidenceQuote: 'Rarely have the founders seen',
    trapType: 'tense_voice'
  },
  {
    id: 7204, part: 5, tier: 5,
    question: 'The newly installed acoustic panels ______ the overall design of the executive conference suite.',
    questionVi: 'Các tấm cách âm mới lắp đặt bổ sung hài hòa cho thiết kế tổng thể của phòng họp ban điều hành.',
    options: ['compliment', 'complement', 'complimentary', 'complementary'],
    optionsVi: [
      'khen ngợi (động từ)',
      'bổ sung, làm hoàn thiện (động từ)',
      'miễn phí / khen ngợi (tính từ)',
      'có tính bổ trợ (tính từ)'
    ],
    optionExplanations: [
      'Bẫy cặp từ dễ nhầm: Tấm cách âm không biết "khen ngợi" (compliment).',
      'Chính xác: Câu thiếu động từ chính số nhiều hợp với "panels", mang nghĩa bổ trợ/tôn lên hoàn hảo ("complement").',
      'Sai từ loại: Tính từ không làm động từ chính.',
      'Sai từ loại: Tính từ không làm động từ chính.'
    ],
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
        body: `All Blue Line express trains departing between 7:00 A.M. and 9:00 A.M. will skip Central Bridge Station during track resurfacing from June 2 to June 14. Commuters heading to Central Bridge should transfer at Oakwood Terminal to Shuttle Route S3 (departs every 10 minutes).`,
        bodyVi: `Tất cả các chuyến tàu tốc hành Tuyến Xanh Dương khởi hành từ 7:00 SA đến 9:00 SA sẽ bỏ qua Ga Central Bridge trong đợt làm lại mặt đường ray từ ngày 2/6 đến 14/6. Hành khách đi tới Central Bridge vui lòng chuyển sang xe trung chuyển Tuyến S3 tại Bến Oakwood (khởi hành mỗi 10 phút).`
      },
      {
        label: 'Document 2: E-mail to Project Team',
        docType: 'email',
        headerMeta: 'From: Nadia Jensen | To: Engineering Team | Date: June 4',
        body: `Hi Team,\n\nReminder: Tomorrow\'s 8:30 A.M. client inspection takes place at Central Bridge Station. I\'ll take the 7:40 A.M. Blue Line express from Northgate. Let\'s meet at the Shuttle S3 drop-off stop near the station café at 8:20 A.M.`,
        bodyVi: `Chào cả nhóm,\n\nNhắc lịch: Buổi kiểm tra với khách hàng lúc 8:30 sáng mai (5/6) diễn ra tại Ga Central Bridge. Tôi sẽ bắt chuyến tàu nhanh Tuyến Xanh Dương lúc 7:40 sáng từ Northgate. Hãy gặp nhau tại điểm dừng xe buýt S3 gần quán cà phê nhà ga lúc 8:20 sáng nhé.`
      },
      {
        label: 'Document 3: Text Message Thread',
        docType: 'chat',
        headerMeta: 'June 5 • 7:55 A.M.',
        body: `Nadia: Just boarded the 7:40 A.M. train! Wait—the conductor just announced Shuttle S3 is delayed 15 minutes due to street construction near Oakwood Terminal.\nSamir: No problem! I\'m already at Central Bridge café grabbing coffees. Take your time—client won\'t arrive until 8:40 A.M.`,
        bodyVi: `Nadia: Vừa lên chuyến tàu 7:40 sáng rồi! Khoan — trưởng tàu vừa báo xe trung chuyển S3 bị trễ 15 phút vì thi công đường gần Bến Oakwood.\nSamir: Không sao đâu! Mình đang ở sẵn quán cà phê ga Central Bridge mua cà phê đây rồi. Cứ thong thả nhé — khách 8:40 sáng mới tới.`
      }
    ],
    question: 'Why must Nadia transfer at Oakwood Terminal on June 5?',
    questionVi: 'Tại sao Nadia phải chuyển tuyến tại Bến Oakwood vào ngày 5 tháng 6?',
    options: [
      'Her ticket is invalid at Central Bridge Station.',
      'Express morning trains are bypassing Central Bridge due to track work.',
      'The café at Oakwood Terminal offers complimentary breakfast.',
      'Northgate Station is closed until June 14.'
    ],
    optionsVi: [
      'Vé của cô ấy không hợp lệ ở Ga Central Bridge.',
      'Các chuyến tàu nhanh buổi sáng đang bỏ qua ga Central Bridge do sửa đường ray.',
      'Quán cà phê ở Oakwood phục vụ bữa sáng miễn phí.',
      'Ga Northgate bị đóng cửa đến tận 14/6.'
    ],
    optionExplanations: [
      'Sai nguyên nhân.',
      'Chính xác: Ngày 5/6 nằm trong giai đoạn 2/6–14/6 và tàu 7:40 AM nằm trong khung 7–9 AM phải bỏ qua Central Bridge ("skip" = "bypass").',
      'Thông tin bịa đặt không có trong bài.',
      'Sai tên ga: Ga Northgate mở bình thường, Nadia vừa lên tàu từ đó.'
    ],
    correctAnswer: 1,
    quickRule3s: 'Đối chiếu ngày tháng: Nadia đi tàu 7:40 sáng ngày 5/6 (nằm trong khung 7–9h từ 2/6–14/6 trong Doc 1) → Tàu bỏ qua trạm Central Bridge!',
    explanationVi: 'Theo Doc 1, từ 2/6 đến 14/6 các chuyến Blue Line sáng 7–9h không dừng tại Central Bridge để sửa đường ray nên khách phải chuyển xe tại Oakwood.',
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
        body: `All Blue Line express trains departing between 7:00 A.M. and 9:00 A.M. will skip Central Bridge Station during track resurfacing from June 2 to June 14. Commuters heading to Central Bridge should transfer at Oakwood Terminal to Shuttle Route S3 (departs every 10 minutes).`,
        bodyVi: `Tất cả các chuyến tàu tốc hành Tuyến Xanh Dương khởi hành từ 7:00 SA đến 9:00 SA sẽ bỏ qua Ga Central Bridge trong đợt làm lại mặt đường ray từ ngày 2/6 đến 14/6. Hành khách đi tới Central Bridge vui lòng chuyển sang xe trung chuyển Tuyến S3 tại Bến Oakwood (khởi hành mỗi 10 phút).`
      },
      {
        label: 'Document 2: E-mail to Project Team',
        docType: 'email',
        headerMeta: 'From: Nadia Jensen | To: Engineering Team | Date: June 4',
        body: `Hi Team,\n\nReminder: Tomorrow\'s 8:30 A.M. client inspection takes place at Central Bridge Station. I\'ll take the 7:40 A.M. Blue Line express from Northgate. Let\'s meet at the Shuttle S3 drop-off stop near the station café at 8:20 A.M.`,
        bodyVi: `Chào cả nhóm,\n\nNhắc lịch: Buổi kiểm tra với khách hàng lúc 8:30 sáng mai (5/6) diễn ra tại Ga Central Bridge. Tôi sẽ bắt chuyến tàu nhanh Tuyến Xanh Dương lúc 7:40 sáng từ Northgate. Hãy gặp nhau tại điểm dừng xe buýt S3 gần quán cà phê nhà ga lúc 8:20 sáng nhé.`
      },
      {
        label: 'Document 3: Text Message Thread',
        docType: 'chat',
        headerMeta: 'June 5 • 7:55 A.M.',
        body: `Nadia: Just boarded the 7:40 A.M. train! Wait—the conductor just announced Shuttle S3 is delayed 15 minutes due to street construction near Oakwood Terminal.\nSamir: No problem! I\'m already at Central Bridge café grabbing coffees. Take your time—client won\'t arrive until 8:40 A.M.`,
        bodyVi: `Nadia: Vừa lên chuyến tàu 7:40 sáng rồi! Khoan — trưởng tàu vừa báo xe trung chuyển S3 bị trễ 15 phút vì thi công đường gần Bến Oakwood.\nSamir: Không sao đâu! Mình đang ở sẵn quán cà phê ga Central Bridge mua cà phê đây rồi. Cứ thong thả nhé — khách 8:40 sáng mới tới.`
      }
    ],
    question: 'What is indicated about Samir in the text message thread?',
    questionVi: 'Điều gì được cho thấy về Samir trong đoạn tin nhắn?',
    options: [
      'He is stuck on Shuttle Route S3 with Nadia.',
      'He has already arrived at the meeting destination.',
      'He forgot the client inspection was moved to 9:00 A.M.',
      'He works as a train conductor on the Blue Line.'
    ],
    optionsVi: [
      'Anh ấy đang bị kẹt trên xe trung chuyển S3 cùng Nadia.',
      'Anh ấy đã tới nơi hẹn gặp rồi.',
      'Anh ấy quên mất cuộc kiểm tra đã chuyển sang 9:00 sáng.',
      'Anh ấy làm trưởng tàu trên Tuyến Xanh Dương.'
    ],
    optionExplanations: [
      'Sai vị trí: Nadia đang ở trên tàu còn Samir đã ở quán cà phê ga Central Bridge.',
      'Chính xác: Samir nhắn "I\'m already at Central Bridge café" (chính là nơi họp ở Doc 2).',
      'Sai thông tin: Khách hàng tới lúc 8:40 A.M., không phải 9:00 A.M.',
      'Sai nghề nghiệp: Samir là thành viên đội Engineering Team.'
    ],
    correctAnswer: 1,
    quickRule3s: 'Đọc Doc 3 dòng cuối: "I\'m already at Central Bridge café" → Đã có mặt tại điểm hẹn!',
    explanationVi: 'Samir nhắn mình đã có mặt tại quán cà phê ở ga Central Bridge (nơi kiểm tra với khách hàng).',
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
