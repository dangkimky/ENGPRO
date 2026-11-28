import { ToeicQuestionItem } from './toeicTypes';

/**
 * Comprehensive TOEIC Listening & Reading Practice Drills across Parts 1-7 and Tiers 1-5.
 * Includes SVG scenes (Part 1), multi-accent traps (Part 2), multi-speaker dialogues + graphics (Part 3),
 * announcements/talks (Part 4), 3-second Sniper grammar/vocab (Part 5), text completions (Part 6),
 * and single/double/triple passages (Part 7).
 */
export const TOEIC_PART_DRILLS: ToeicQuestionItem[] = [
  // ==================== PART 1: PHOTOGRAPHS (IDs 6101-6108) ====================
  {
    id: 6101,
    part: 1,
    tier: 1,
    accent: 'US',
    sceneId: 'office_meeting',
    audioScript: 'Look at the picture. (A) A woman is pointing toward a presentation board. (B) The employees are packing cardboard boxes. (C) All chairs around the table are empty. (D) Someone is erasing the whiteboard.',
    audioScriptVi: 'Hãy nhìn bức ảnh. (A) Một người phụ nữ đang chỉ tay về phía bảng thuyết trình. (B) Các nhân viên đang đóng gói thùng carton. (C) Tất cả các ghế quanh bàn đều trống. (D) Ai đó đang lau bảng trắng.',
    question: 'Select the statement that best describes what you see in the picture.',
    questionVi: 'Chọn câu mô tả chính xác nhất những gì bạn thấy trong bức ảnh.',
    options: [
      '(A) A woman is pointing toward a presentation board.',
      '(B) The employees are packing cardboard boxes.',
      '(C) All chairs around the table are empty.',
      '(D) Someone is erasing the whiteboard.'
    ],
    optionsVi: [
      'Một người phụ nữ đang chỉ tay về phía bảng thuyết trình.',
      'Các nhân viên đang đóng gói thùng các-tông.',
      'Tất cả ghế quanh bàn đều trống không có người ngồi.',
      'Có người đang xóa bảng trắng.'
    ],
    optionExplanations: [
      'Chính xác: Người phụ nữ đứng bên trái đang giơ tay chỉ thẳng vào biểu đồ trên bảng thuyết trình.',
      'Sai danh từ & hành động: Không hề có thùng các-tông hay việc đóng gói trong phòng họp.',
      'Sai từ "empty" (trống): Hai đồng nghiệp vẫn đang ngồi trên ghế quanh bàn họp.',
      'Sai động từ "erasing" (xóa): Người phụ nữ đang thuyết trình bằng tay chỉ chứ không cầm khăn lau bảng.'
    ],
    correctAnswer: 0,
    quickRule3s: 'Quan sát động tác tay người đứng bên trái: "pointing toward" (đang chỉ tay về bảng).',
    explanationVi: 'Người phụ nữ đang đứng chỉ tay về phía bảng biểu đồ trong khi hai đồng nghiệp ngồi quan sát quanh bàn họp.',
    evidenceQuote: 'A woman is pointing toward a presentation board.',
    trapType: 'vocab_meaning'
  },
  {
    id: 6102,
    part: 1,
    tier: 2,
    accent: 'UK',
    sceneId: 'warehouse_forklift',
    audioScript: 'Look at the picture. (A) A worker is wearing a safety helmet near shelving units. (B) Cargo boxes are being loaded onto an airplane. (C) A forklift driver is sitting inside the cab. (D) Shelves have been completely cleared of merchandise.',
    audioScriptVi: 'Hãy nhìn bức ảnh. (A) Một công nhân đang đội mũ bảo hộ gần các kệ hàng. (B) Các thùng hàng đang được chất lên máy bay. (C) Tài xế xe nâng đang ngồi trong buồng lái. (D) Các kệ hàng đã được dọn sạch hoàn toàn không còn hàng.',
    question: 'Select the statement that best describes what you see in the picture.',
    questionVi: 'Chọn câu mô tả đúng nhất nội dung bức ảnh nhà kho.',
    options: [
      '(A) A worker is wearing a safety helmet near shelving units.',
      '(B) Cargo boxes are being loaded onto an airplane.',
      '(C) A forklift driver is sitting inside the cab.',
      '(D) Shelves have been completely cleared of merchandise.'
    ],
    optionsVi: [
      'Một công nhân đang đội mũ bảo hộ gần dãy kệ hàng.',
      'Các thùng hàng đang được chất lên một chiếc máy bay.',
      'Một tài xế xe nâng đang ngồi bên trong buồng lái.',
      'Các kệ hàng đã bị dọn sạch hoàn toàn hàng hóa.'
    ],
    optionExplanations: [
      'Chính xác: Công nhân đứng bên trái đang đội mũ bảo hộ màu vàng ("is wearing a safety helmet") cạnh các kệ hàng.',
      'Sai bối cảnh: Bức ảnh ở trong nhà kho, không phải sân bay hay máy bay ("airplane").',
      'Bẫy đối tượng: Trong ảnh có xe nâng nhưng KHÔNG có người ngồi bên trong buồng lái.',
      'Sai trạng thái: Trên các kệ vẫn còn xếp rất nhiều thùng hàng chứ không hề bị dọn trống ("cleared").'
    ],
    correctAnswer: 0,
    quickRule3s: 'Phân biệt trạng thái mặc đồ ("is wearing") vs hành động không có trong ảnh ("sitting inside the cab").',
    explanationVi: 'Công nhân đứng bên trái đang đội mũ bảo hộ màu vàng và áo phản quang cam cạnh giá hàng trong kho. Xe nâng không có người ngồi bên trong (loại C).',
    evidenceQuote: 'A worker is wearing a safety helmet near shelving units.',
    trapType: 'tense_voice'
  },
  {
    id: 6103,
    part: 1,
    tier: 2,
    accent: 'AU',
    sceneId: 'cafe_patio',
    audioScript: 'Look at the picture. (A) Waiters are clearing plates from the counter. (B) Outdoor umbrellas have been set up over patio tables. (C) Customers are lining up inside the cafe. (D) A musician is performing on the sidewalk.',
    audioScriptVi: 'Hãy nhìn bức ảnh. (A) Nhân viên phục vụ đang dọn đĩa khỏi quầy. (B) Những chiếc ô ngoài trời đã được dựng lên phía trên bàn sân hiên. (C) Khách hàng đang xếp hàng bên trong quán cà phê. (D) Một nhạc công đang biểu diễn trên vỉa hè.',
    question: 'Select the statement that best describes what you see in the picture.',
    questionVi: 'Chọn câu mô tả chính xác bức ảnh sân hiên quán cà phê.',
    options: [
      '(A) Waiters are clearing plates from the counter.',
      '(B) Outdoor umbrellas have been set up over patio tables.',
      '(C) Customers are lining up inside the cafe.',
      '(D) A musician is performing on the sidewalk.'
    ],
    optionsVi: [
      'Nhân viên phục vụ đang dọn đĩa khỏi quầy bar.',
      'Những chiếc ô ngoài trời đã được dựng lên trên bàn sân hiên.',
      'Khách hàng đang xếp hàng bên trong quán cà phê.',
      'Một nhạc sĩ đang biểu diễn ngoài vỉa hè.'
    ],
    optionExplanations: [
      'Loại ngay: Bức ảnh hoàn toàn không có nhân viên phục vụ hay đĩa bát nào.',
      'Chính xác: Tranh vắng người dùng thì Hiện tại hoàn thành bị động "have been set up" mô tả các chiếc ô mở sẵn trên bàn.',
      'Loại ngay: Không thấy khách hàng xếp hàng trong ảnh.',
      'Loại ngay: Không có nhạc công hay nhạc cụ trên vỉa hè.'
    ],
    correctAnswer: 1,
    quickRule3s: 'Ảnh không có người → Ưu tiên tìm câu BỊ ĐỘNG trạng thái "have been set up / are arranged".',
    explanationVi: 'Không có người xuất hiện trong ảnh (loại các câu có "Waiters, Customers, musician"). Các chiếc ô ngoài trời đã được dựng lên phía trên bàn sân hiên.',
    evidenceQuote: 'Outdoor umbrellas have been set up over patio tables.',
    trapType: 'tense_voice'
  },
  {
    id: 6104,
    part: 1,
    tier: 3,
    accent: 'CA',
    sceneId: 'construction_site',
    audioScript: 'Look at the picture. (A) Two workers are reviewing a document together. (B) A technician is climbing up a wooden ladder. (C) Heavy machinery is being washed by crew members. (D) Paint cans are stacked along the rooftop.',
    audioScriptVi: 'Hãy nhìn bức ảnh. (A) Hai công nhân đang cùng xem một tài liệu. (B) Một kỹ thuật viên đang trèo lên chiếc thang gỗ. (C) Máy móc hạng nặng đang được đội thi công rửa sạch. (D) Các thùng sơn được xếp dọc trên mái nhà.',
    question: 'Select the statement that best describes what you see in the picture.',
    questionVi: 'Chọn mô tả đúng nhất cho bức ảnh công trường xây dựng.',
    options: [
      '(A) Two workers are reviewing a document together.',
      '(B) A technician is climbing up a wooden ladder.',
      '(C) Heavy machinery is being washed by crew members.',
      '(D) Paint cans are stacked along the rooftop.'
    ],
    optionsVi: [
      'Hai công nhân đang cùng nhau xem xét một tài liệu/bản vẽ.',
      'Một kỹ thuật viên đang trèo lên chiếc thang gỗ.',
      'Máy móc hạng nặng đang được nhóm công nhân cọ rửa.',
      'Các thùng sơn được xếp dọc theo mái nhà.'
    ],
    optionExplanations: [
      'Chính xác: Hai kỹ sư đội mũ bảo hộ đang cùng xem bản thiết kế cầm trên tay.',
      'Bẫy danh từ có mặt: Chiếc thang xuất hiện trong hình nhưng KHÔNG có ai đang leo lên nó.',
      'Sai động từ bị động: Không có ai đang rửa máy móc ("being washed").',
      'Sai vị trí & vật thể: Không có thùng sơn xếp trên mái nhà.'
    ],
    correctAnswer: 0,
    quickRule3s: 'Bẫy Part 1 kinh điển: Chiếc thang có xuất hiện nhưng KHÔNG ai đang leo lên nó (loại B)!',
    explanationVi: 'Hai kỹ sư đội mũ bảo hộ đang cùng xem bản thiết kế màu xanh. Cái thang đặt dựa tường phía sau nhưng không ai trèo lên.',
    evidenceQuote: 'Two workers are reviewing a document together.',
    trapType: 'vocab_meaning'
  },
  {
    id: 6105,
    part: 1,
    tier: 2,
    accent: 'US',
    sceneId: 'train_station',
    audioScript: 'Look at the picture. (A) A traveler is standing on the platform beside a suitcase. (B) Conductors are collecting tickets at the entrance. (C) Passengers are boarding the train in a line. (D) Luggage is being unloaded from a bus.',
    audioScriptVi: 'Hãy nhìn bức ảnh. (A) Một hành khách đang đứng trên sân ga bên cạnh một chiếc vali. (B) Nhân viên soát vé đang thu vé ở cửa vào. (C) Hành khách đang xếp hàng bước lên tàu. (D) Hành lý đang được dỡ khỏi xe buýt.',
    question: 'Select the statement that best describes what you see in the picture.',
    questionVi: 'Chọn câu mô tả chính xác bức ảnh nhà ga tàu hỏa.',
    options: [
      '(A) A traveler is standing on the platform beside a suitcase.',
      '(B) Conductors are collecting tickets at the entrance.',
      '(C) Passengers are boarding the train in a line.',
      '(D) Luggage is being unloaded from a bus.'
    ],
    optionsVi: [
      'Một hành khách đang đứng trên sân ga bên cạnh chiếc vali.',
      'Nhân viên soát vé đang thu vé ở lối vào.',
      'Các hành khách đang xếp thành hàng bước lên tàu.',
      'Hành lý đang được dỡ xuống từ một chiếc xe buýt.'
    ],
    optionExplanations: [
      'Chính xác: Trong ảnh chỉ có một người hành khách đứng chờ cạnh chiếc vali đỏ tại sân ga Platform 4.',
      'Sai nhân vật: Không có nhân viên soát vé đang thu vé.',
      'Sai số lượng & hành động: Không có đám đông xếp hàng lên tàu.',
      'Sai phương tiện: Đây là ga tàu hỏa chứ không phải xe buýt và không có việc bốc dỡ.'
    ],
    correctAnswer: 0,
    quickRule3s: 'Hành khách đứng chờ cạnh vali màu đỏ dưới biển PLATFORM 4.',
    explanationVi: 'Trong ảnh chỉ có 1 hành khách đứng trên sân ga bên cạnh chiếc vali kéo; không có cảnh xếp hàng lên tàu hay xe buýt.',
    evidenceQuote: 'A traveler is standing on the platform beside a suitcase.',
    trapType: 'vocab_meaning'
  },
  {
    id: 6106,
    part: 1,
    tier: 3,
    accent: 'UK',
    sceneId: 'presentation_hall',
    audioScript: 'Look at the picture. (A) A speaker is standing behind a lectern facing an audience. (B) Audience members are taking notes on laptops. (C) The projection screen is being lowered from the ceiling. (D) Chairs are stacked against the back wall.',
    audioScriptVi: 'Hãy nhìn bức ảnh. (A) Một diễn giả đang đứng sau bục phát biểu hướng mặt về khán giả. (B) Khán giả đang ghi chú trên máy tính xách tay. (C) Màn hình máy chiếu đang được hạ từ trần nhà xuống. (D) Các chiếc ghế được xếp chồng dựa vào bức tường phía sau.',
    question: 'Select the statement that best describes what you see in the picture.',
    questionVi: 'Chọn mô tả chính xác nhất cho bức ảnh hội trường thuyết trình.',
    options: [
      '(A) A speaker is standing behind a lectern facing an audience.',
      '(B) Audience members are taking notes on laptops.',
      '(C) The projection screen is being lowered from the ceiling.',
      '(D) Chairs are stacked against the back wall.'
    ],
    optionsVi: [
      'Một diễn giả đang đứng sau bục phát biểu đối diện khán giả.',
      'Các khán giả đang ghi chép trên laptop.',
      'Màn chiếu đang được hạ xuống từ trần nhà.',
      'Ghế ngồi đang được xếp chồng sát bức tường sau.'
    ],
    optionExplanations: [
      'Chính xác: Người nói đứng sau bục gỗ ("lectern") hướng mắt về hàng ghế khán giả phía trước.',
      'Sai chi tiết: Khán giả đang ngồi nghe trực diện, không mở laptop ghi chép.',
      'Bẫy "being + V3": Màn hình đang mở cố định hiển thị biểu đồ cột, không có ai đang kéo hạ xuống.',
      'Sai trạng thái ghế: Ghế được kê ngay ngắn thành hàng cho khán giả ngồi, không xếp chồng.'
    ],
    correctAnswer: 0,
    quickRule3s: 'Lectern / podium = bục phát biểu. Bẫy C: "being lowered" (đang được hạ xuống) sai vì màn hình cố định sẵn.',
    explanationVi: 'Diễn giả đang đứng sau bục phát biểu trước hàng ghế khán giả, phía sau là màn chiếu biểu đồ cột đã cố định.',
    evidenceQuote: 'A speaker is standing behind a lectern facing an audience.',
    trapType: 'tense_voice'
  },
  {
    id: 6107,
    part: 1,
    tier: 3,
    accent: 'US',
    sceneId: 'lab_technician',
    audioScript: 'Look at the picture. (A) A researcher in a white coat is adjusting laboratory equipment. (B) Glass bottles are being boxed for shipment. (C) Two technicians are shaking hands across a counter. (D) Protective curtains have been drawn shut.',
    audioScriptVi: 'Hãy nhìn bức ảnh. (A) Một nhà nghiên cứu mặc áo choàng trắng đang điều chỉnh thiết bị phòng thí nghiệm. (B) Các chai thủy tinh đang được đóng hộp để gửi đi. (C) Hai kỹ thuật viên đang bắt tay qua quầy bàn. (D) Rèm bảo vệ đã được kéo đóng lại.',
    question: 'Select the statement that best describes what you see in the picture.',
    questionVi: 'Chọn câu mô tả chính xác bức ảnh phòng thí nghiệm.',
    options: [
      '(A) A researcher in a white coat is adjusting laboratory equipment.',
      '(B) Glass bottles are being boxed for shipment.',
      '(C) Two technicians are shaking hands across a counter.',
      '(D) Protective curtains have been drawn shut.'
    ],
    optionsVi: [
      'Một nhà nghiên cứu mặc áo blouse trắng đang chỉnh thiết bị thí nghiệm.',
      'Các chai thủy tinh đang được đóng thùng để vận chuyển.',
      'Hai kỹ thuật viên đang bắt tay nhau qua quầy.',
      'Rèm chắn bảo hộ đã được kéo kín lại.'
    ],
    optionExplanations: [
      'Chính xác: Duy nhất 1 nhà nghiên cứu mặc áo trắng chạm tay điều chỉnh kính hiển vi.',
      'Bẫy hành động: Có bình/chai thủy tinh trên bàn nhưng không ai đóng gói gửi hàng ("being boxed").',
      'Sai số người: Chỉ có 1 kỹ thuật viên chứ không phải 2 người bắt tay.',
      'Sai vật thể: Không có rèm bảo vệ kéo đóng.'
    ],
    correctAnswer: 0,
    quickRule3s: 'Chỉ có 1 người mặc áo blouse trắng chạm tay vào kính hiển vi → "adjusting laboratory equipment".',
    explanationVi: 'Nhà nghiên cứu mặc áo trắng đang điều chỉnh kính hiển vi trên bàn thí nghiệm có các bình hóa chất.',
    evidenceQuote: 'A researcher in a white coat is adjusting laboratory equipment.',
    trapType: 'vocab_meaning'
  },
  {
    id: 6108,
    part: 1,
    tier: 4,
    accent: 'AU',
    sceneId: 'kitchen_chef',
    audioScript: 'Look at the picture. (A) Pots are suspended above a kitchen counter. (B) Customers are placing orders at the register. (C) A chef is wiping down the refrigerator door. (D) Fresh vegetables are piled on a wooden cart.',
    audioScriptVi: 'Hãy nhìn bức ảnh. (A) Những chiếc nồi/chảo được treo phía trên quầy bếp. (B) Khách hàng đang gọi món ở quầy thu ngân. (C) Một đầu bếp đang lau cửa tủ lạnh. (D) Rau tươi được chất đống trên xe đẩy gỗ.',
    question: 'Select the statement that best describes what you see in the picture.',
    questionVi: 'Chọn mô tả đúng nhất cho bức ảnh căn bếp nhà hàng.',
    options: [
      '(A) Pots are suspended above a kitchen counter.',
      '(B) Customers are placing orders at the register.',
      '(C) A chef is wiping down the refrigerator door.',
      '(D) Fresh vegetables are piled on a wooden cart.'
    ],
    optionsVi: [
      'Nồi chảo được treo lơ lửng phía trên quầy bếp.',
      'Khách hàng đang đặt món tại quầy tính tiền.',
      'Đầu bếp đang lau sạch cánh cửa tủ lạnh.',
      'Rau củ tươi được chất thành đống trên xe gỗ.'
    ],
    optionExplanations: [
      'Chính xác: Từ "suspended above" đồng nghĩa với "hanging above" — miêu tả dàn nồi chảo treo trên giá cao.',
      'Sai bối cảnh: Ảnh chụp khu vực bếp nấu, không phải quầy thu ngân có khách đứng gọi món.',
      'Sai hành động: Đầu bếp đang chuẩn bị đồ ăn trên quầy chứ không lau cửa tủ lạnh.',
      'Sai chi tiết: Không có xe đẩy gỗ chất đầy rau củ.'
    ],
    correctAnswer: 0,
    quickRule3s: 'Từ vựng Band 750+ Part 1: "suspended above" = "hanging above" (được treo lơ lửng phía trên).',
    explanationVi: 'Các chiếc chảo/nồi đang được treo trên thanh ngang phía trên quầy bếp inox nơi đầu bếp đứng.',
    evidenceQuote: 'Pots are suspended above a kitchen counter.',
    paraphraseNote: 'are suspended = are hanging',
    trapType: 'vocab_meaning'
  },

  // ==================== PART 2: QUESTION-RESPONSE (IDs 6201-6208) ====================
  {
    id: 6201,
    part: 2,
    tier: 1,
    accent: 'US',
    audioScript: 'Where will the annual sales conference take place this year? (A) On the third Thursday of October. (B) At the Harbor Grand Hotel downtown. (C) Yes, the sales targets were met.',
    audioScriptVi: 'Hội nghị bán hàng thường niên năm nay sẽ diễn ra ở đâu? (A) Vào thứ Năm tuần thứ ba tháng Mười. (B) Tại khách sạn Harbor Grand ở trung tâm. (C) Có, các chỉ tiêu doanh số đã đạt.',
    question: 'Where will the annual sales conference take place this year?',
    questionVi: 'Hội nghị bán hàng thường niên năm nay sẽ diễn ra ở đâu?',
    options: [
      '(A) On the third Thursday of October.',
      '(B) At the Harbor Grand Hotel downtown.',
      '(C) Yes, the sales targets were met.'
    ],
    optionsVi: [
      'Vào ngày thứ Năm thứ ba của tháng Mười.',
      'Tại khách sạn Harbor Grand ở trung tâm thành phố.',
      'Vâng, chỉ tiêu bán hàng đã hoàn thành.'
    ],
    optionExplanations: [
      'Sai loại thông tin: Đáp mốc thời gian (trả lời cho câu When), trong khi đề hỏi Where.',
      'Chính xác: Cung cấp địa điểm cụ thể "At the Harbor Grand Hotel" khớp câu hỏi Where.',
      'Sai quy tắc Wh-: Câu hỏi Where không bao giờ đáp bằng "Yes", đồng thời gài bẫy lặp từ "sales".'
    ],
    correctAnswer: 1,
    quickRule3s: 'Nghe từ để hỏi "Where" → Bắt địa điểm ("At the Harbor Grand Hotel"). Loại câu trả lời Yes/No!',
    explanationVi: 'Câu hỏi Where hỏi địa điểm. (A) trả lời thời gian (When), (C) bắt đầu bằng Yes (sai cho Wh-question) và lặp lại từ "sales".',
    evidenceQuote: 'At the Harbor Grand Hotel downtown.',
    trapType: 'homophone'
  },
  {
    id: 6202,
    part: 2,
    tier: 2,
    accent: 'UK',
    audioScript: 'Who is responsible for updating the client database? (A) Check with Ms. Lin in IT support. (B) Next Tuesday morning at ten. (C) Yes, the data is accurate.',
    audioScriptVi: 'Ai chịu trách nhiệm cập nhật cơ sở dữ liệu khách hàng? (A) Hãy hỏi cô Lin ở bộ phận hỗ trợ IT. (B) Sáng thứ Ba tuần tới lúc 10 giờ. (C) Vâng, dữ liệu đã chính xác.',
    question: 'Who is responsible for updating the client database?',
    questionVi: 'Ai chịu trách nhiệm cập nhật cơ sở dữ liệu khách hàng?',
    options: [
      '(A) Check with Ms. Lin in IT support.',
      '(B) Next Tuesday morning at ten.',
      '(C) Yes, the data is accurate.'
    ],
    optionsVi: [
      'Hãy kiểm tra lại với cô Lin bên bộ phận hỗ trợ IT.',
      'Vào 10 giờ sáng thứ Ba tuần sau.',
      'Có, dữ liệu rất chính xác.'
    ],
    optionExplanations: [
      'Chính xác: Chỉ rõ người/bộ phận có thẩm quyền ("Ms. Lin in IT support") theo kiểu gián tiếp tự nhiên.',
      'Sai loại từ hỏi: Trả lời thời gian (cho When) thay vì người (Who).',
      'Sai quy tắc & bẫy lặp từ: Dùng "Yes" cho câu Who và nhại từ "data/database".'
    ],
    correctAnswer: 0,
    quickRule3s: 'Câu hỏi "Who" → Bắt tên người/chức danh ("Ms. Lin in IT support"). Bẫy (C) lặp từ "data/database".',
    explanationVi: 'Câu hỏi Who cần câu trả lời chỉ người hoặc bộ phận phụ trách. (A) gợi ý hỏi cô Lin ở bộ phận IT.',
    evidenceQuote: 'Check with Ms. Lin in IT support.',
    trapType: 'indirect_response'
  },
  {
    id: 6203,
    part: 2,
    tier: 2,
    accent: 'CA',
    audioScript: 'Have you already booked a flight to Chicago? (A) The flight attendant was polite. (B) Actually, I am taking the train instead. (C) Yes, every Wednesday.',
    audioScriptVi: 'Bạn đã đặt vé máy bay đi Chicago rồi chứ? (A) Tiếp viên hàng không rất lịch sự. (B) Thực ra tôi lại chọn đi tàu hỏa rồi. (C) Có, vào mỗi thứ Tư.',
    question: 'Have you already booked a flight to Chicago?',
    questionVi: 'Bạn đã đặt vé máy bay đến Chicago chưa?',
    options: [
      '(A) The flight attendant was polite.',
      '(B) Actually, I am taking the train instead.',
      '(C) Yes, every Wednesday.'
    ],
    optionsVi: [
      'Cô tiếp viên hàng không đã rất lịch sự.',
      'Thực ra thì tôi đi bằng tàu hỏa thay vì máy bay.',
      'Có, vào mỗi thứ Tư hằng tuần.'
    ],
    optionExplanations: [
      'Bẫy lặp từ: Nhắc lại chữ "flight" nhưng kể chuyện ngoài lề về thái độ tiếp viên trong quá khứ.',
      'Chính xác: Trả lời gián tiếp khéo léo cho biết không đặt vé máy bay vì đã chuyển sang đi tàu ("instead").',
      'Sai thì & logic: Câu hỏi đã đặt 1 chuyến bay chưa ("Have you already booked") không thể đáp bằng tần suất lặp lại "every Wednesday".'
    ],
    correctAnswer: 1,
    quickRule3s: 'Bẫy lặp âm "flight" ở (A). Câu trả lời gián tiếp "Actually, I am taking the train instead" phủ định khéo!',
    explanationVi: 'Người hỏi hỏi đã đặt vé máy bay chưa; người trả lời đáp gián tiếp rằng họ sẽ đi tàu hỏa thay thế.',
    evidenceQuote: 'Actually, I am taking the train instead.',
    trapType: 'indirect_response'
  },
  {
    id: 6204,
    part: 2,
    tier: 3,
    accent: 'AU',
    audioScript: 'Why was the shipment delayed at customs? (A) Because some export forms were missing. (B) They shipped it yesterday afternoon. (C) Around three hundred dollars.',
    audioScriptVi: 'Tại sao lô hàng bị chậm ở hải quan? (A) Vì thiếu mất một vài biểu mẫu xuất khẩu. (B) Họ đã gửi hàng từ chiều hôm qua. (C) Khoảng ba trăm đô la.',
    question: 'Why was the shipment delayed at customs?',
    questionVi: 'Tại sao lô hàng lại bị giữ chậm ở khâu hải quan?',
    options: [
      '(A) Because some export forms were missing.',
      '(B) They shipped it yesterday afternoon.',
      '(C) Around three hundred dollars.'
    ],
    optionsVi: [
      'Bởi vì thiếu một số giấy tờ xuất khẩu.',
      'Họ đã chuyển hàng đi từ chiều qua.',
      'Khoảng ba trăm đô la Mỹ.'
    ],
    optionExplanations: [
      'Chính xác: Nêu đúng nguyên nhân ("Because...") trả lời thẳng câu hỏi Why.',
      'Bẫy biến thể từ: Lặp gốc "shipment / shipped" nhưng trả lời thời điểm gửi (trả lời When).',
      'Sai loại thông tin: Đáp giá tiền (trả lời How much).'
    ],
    correctAnswer: 0,
    quickRule3s: 'Câu hỏi "Why" → Tìm lý do ("Because..."). Bẫy (B) lặp biến thể từ "shipment/shipped".',
    explanationVi: 'Hỏi nguyên nhân giao hàng trễ; (A) đưa ra lý do thiếu giấy tờ xuất khẩu.',
    evidenceQuote: 'Because some export forms were missing.',
    trapType: 'homophone'
  },
  {
    id: 6205,
    part: 2,
    tier: 3,
    accent: 'UK',
    audioScript: 'Could you review my budget draft before noon? (A) Sorry, my morning schedule is completely packed. (B) The draft was from the open window. (C) On the second shelf.',
    audioScriptVi: 'Bạn có thể xem giúp bản nháp ngân sách trước trưa không? (A) Xin lỗi, lịch buổi sáng của tôi kín đặc rồi. (B) Gió lùa thổi từ cửa sổ mở. (C) Trên kệ thứ hai.',
    question: 'Could you review my budget draft before noon?',
    questionVi: 'Bạn xem qua giúp tôi bản nháp ngân sách trước trưa được không?',
    options: [
      '(A) Sorry, my morning schedule is completely packed.',
      '(B) The draft was from the open window.',
      '(C) On the second shelf.'
    ],
    optionsVi: [
      'Xin lỗi, lịch làm việc sáng nay của tôi kín lịch rồi.',
      'Luồng gió lùa thổi tới từ khung cửa sổ mở.',
      'Nằm trên tầng kệ thứ hai.'
    ],
    optionExplanations: [
      'Chính xác: Câu nhờ vả lịch sự "Could you..." đáp bằng lời từ chối kèm lý do hợp lý ("morning schedule is completely packed").',
      'Bẫy đa nghĩa kinh điển: "draft" trong câu hỏi là "bản nháp", còn ở (B) lại là "gió lùa"!',
      'Sai ngữ cảnh: Đáp vị trí đồ vật (cho Where).'
    ],
    correctAnswer: 0,
    quickRule3s: 'Từ chối lịch sự câu nhờ vả ("Could you...") bằng lý do bận ("morning schedule is packed"). Bẫy (B) đồng âm "draft"!',
    explanationVi: 'Câu yêu cầu lịch sự: từ chối khéo vì lịch buổi sáng đã kín. (B) bẫy đa nghĩa từ "draft".',
    evidenceQuote: 'Sorry, my morning schedule is completely packed.',
    trapType: 'homophone'
  },
  {
    id: 6206,
    part: 2,
    tier: 3,
    accent: 'US',
    audioScript: 'Should we rent the smaller conference room or the main auditorium? (A) Yes, we rented it last year. (B) Let us wait until we get the final headcount. (C) In front of the building.',
    audioScriptVi: 'Chúng ta nên thuê phòng họp nhỏ hay khán phòng chính? (A) Vâng, năm ngoái ta đã thuê nó. (B) Hãy đợi đến khi chốt được số lượng người tham dự cuối cùng. (C) Ở phía trước tòa nhà.',
    question: 'Should we rent the smaller conference room or the main auditorium?',
    questionVi: 'Chúng ta nên thuê phòng họp nhỏ hay hội trường lớn?',
    options: [
      '(A) Yes, we rented it last year.',
      '(B) Let us wait until we get the final headcount.',
      '(C) In front of the building.'
    ],
    optionsVi: [
      'Vâng, năm ngoái chúng tôi đã thuê rồi.',
      'Hãy chờ đến khi biết số lượng người tham dự chính thức đã.',
      'Ở phía trước tòa nhà.'
    ],
    optionExplanations: [
      'Sai quy tắc câu Lựa chọn: Câu hỏi "A or B" không bao giờ trả lời Yes/No, thêm bẫy lặp từ "rent / rented".',
      'Chính xác: Cách trả lời trung tính hay gặp của ETS — chưa chốt chọn A hay B vì còn chờ yếu tố khách quan ("final headcount").',
      'Sai đối tượng hỏi: Đáp vị trí (Where) trong khi câu hỏi hỏi chọn phương án.'
    ],
    correctAnswer: 1,
    quickRule3s: 'Câu hỏi lựa chọn (A or B) → Cấm chọn Yes/No (A)! Câu trả lời trung tính "Let\'s wait..." rất hay gặp.',
    explanationVi: 'Câu hỏi lựa chọn không bao giờ trả lời bằng Yes/No. (B) đề xuất đợi có số lượng người tham dự cuối cùng rồi mới quyết định.',
    evidenceQuote: 'Let us wait until we get the final headcount.',
    trapType: 'indirect_response'
  },
  {
    id: 6207,
    part: 2,
    tier: 4,
    accent: 'UK',
    audioScript: 'The new accounting software is much faster, isn\'t it? (A) Keep the receipt for your account. (B) I haven\'t had a chance to install it yet. (C) Only for ten minutes.',
    audioScriptVi: 'Phần mềm kế toán mới chạy nhanh hơn nhiều phải không? (A) Hãy giữ hóa đơn cho tài khoản của bạn. (B) Tôi vẫn chưa có dịp cài đặt nó nữa. (C) Chỉ khoảng mười phút thôi.',
    question: 'The new accounting software is much faster, isn\'t it?',
    questionVi: 'Phần mềm kế toán mới nhanh hơn hẳn đúng không?',
    options: [
      '(A) Keep the receipt for your account.',
      '(B) I haven\'t had a chance to install it yet.',
      '(C) Only for ten minutes.'
    ],
    optionsVi: [
      'Hãy giữ lại biên lai cho tài khoản của bạn.',
      'Tôi vẫn chưa có dịp cài đặt thử phần mềm đó.',
      'Chỉ trong vòng mười phút thôi.'
    ],
    optionExplanations: [
      'Bẫy lặp âm: Ghép âm "accounting" với danh từ "account" nhưng lạc đề hoàn toàn.',
      'Chính xác: Câu trả lời gián tiếp chuẩn ETS — giải thích chưa dùng thử/chưa cài đặt nên chưa thể xác nhận có nhanh hơn không.',
      'Sai ngữ cảnh: Đáp thời lượng (cho How long).'
    ],
    correctAnswer: 1,
    quickRule3s: 'Câu hỏi đuôi (Tag Question) → Dạng đáp gián tiếp "Tôi chưa kịp cài đặt/dùng thử". Bẫy (A) đồng âm accounting/account!',
    explanationVi: 'Chưa cài đặt nên chưa đánh giá được phần mềm có nhanh hơn không.',
    evidenceQuote: 'I haven\'t had a chance to install it yet.',
    trapType: 'indirect_response'
  },
  {
    id: 6208,
    part: 2,
    tier: 4,
    accent: 'AU',
    audioScript: 'Do you know when the downtown branch opens? (A) Not until nine o\'clock on weekdays. (B) You can open the box carefully. (C) A branch fell near the parking lot.',
    audioScriptVi: 'Bạn có biết chi nhánh trung tâm mở cửa lúc mấy giờ không? (A) Phải đến 9 giờ sáng vào các ngày trong tuần. (B) Bạn có thể mở hộp ra cẩn thận. (C) Một cành cây rơi gần bãi đỗ xe.',
    question: 'Do you know when the downtown branch opens?',
    questionVi: 'Bạn có biết mấy giờ chi nhánh trung tâm mở cửa không?',
    options: [
      '(A) Not until nine o\'clock on weekdays.',
      '(B) You can open the box carefully.',
      '(C) A branch fell near the parking lot.'
    ],
    optionsVi: [
      'Phải tới chín giờ sáng vào các ngày trong tuần mới mở.',
      'Bạn có thể mở chiếc hộp đó một cách cẩn thận.',
      'Một cành cây vừa rơi xuống gần bãi đậu xe.'
    ],
    optionExplanations: [
      'Chính xác: Trả lời trực tiếp giờ mở cửa ("9 o\'clock") cho phần câu hỏi nhúng "when... opens".',
      'Bẫy lặp từ: Nhại lại chữ "open" nhưng đổi ngữ cảnh sang mở chiếc hộp.',
      'Bẫy đa nghĩa kinh điển: "branch" trong đề là "chi nhánh công ty", ở (C) lại nghĩa là "cành cây"!'
    ],
    correctAnswer: 0,
    quickRule3s: 'Câu hỏi lồng ghép ("Do you know WHEN...") → Trọng tâm là WHEN! Bẫy (B) lặp "open", (C) đa nghĩa "branch".',
    explanationVi: 'Mở cửa lúc 9 giờ sáng các ngày trong tuần ("Not until nine o\'clock"). (C) gài bẫy nghĩa cành cây của từ branch.',
    evidenceQuote: 'Not until nine o\'clock on weekdays.',
    trapType: 'homophone'
  },

  // ==================== PART 3: MULTI-SPEAKER CONVERSATIONS + GRAPHICS (IDs 6301-6306) ====================
  {
    id: 6301,
    part: 3,
    tier: 2,
    accent: 'US',
    groupId: 'drill_p3_g1',
    dialogueTurns: [
      {
        speaker: 'Woman', gender: 'female', accent: 'US',
        text: 'Hi David, have you checked the maintenance schedule for the copy machines on floor four?',
        textVi: 'Chào David, anh đã xem lịch bảo trì cho các máy photocopy ở tầng bốn chưa?'
      },
      {
        speaker: 'Man', gender: 'male', accent: 'UK',
        text: 'Yes, the technician arrived ten minutes ago. Since the color printer is out of service until noon, we need to forward large print jobs to the third-floor print room.',
        textVi: 'Rồi, kỹ thuật viên vừa tới mười phút trước. Vì máy in màu tạm ngừng hoạt động đến trưa, chúng ta cần chuyển các lệnh in lớn sang phòng in tầng ba.'
      },
      {
        speaker: 'Woman', gender: 'female', accent: 'US',
        text: 'Thanks for the heads-up. I will send a quick email alert to our marketing staff right now so nobody wastes time walking over.',
        textVi: 'Cảm ơn anh đã báo trước. Tôi sẽ gửi ngay thông báo email nhanh cho nhân viên marketing để không ai mất công đi sang đó.'
      }
    ],
    question: 'What problem does the man mention?',
    questionVi: 'Người đàn ông đề cập đến vấn đề gì?',
    options: [
      'A computer server is being upgraded.',
      'A printer on the fourth floor is unavailable.',
      'The marketing team missed a deadline.',
      'A technician failed to arrive on time.'
    ],
    optionsVi: [
      'Một máy chủ máy tính đang được nâng cấp.',
      'Một máy in ở tầng bốn hiện không sử dụng được.',
      'Đội ngũ marketing đã trễ hạn công việc.',
      'Kỹ thuật viên đã không đến đúng giờ.'
    ],
    optionExplanations: [
      'Sai thiết bị: Hội thoại nói về máy in màu / máy photocopy, không phải máy chủ.',
      'Chính xác: "out of service until noon" (ngừng phục vụ tới trưa) đồng nghĩa với "is unavailable".',
      'Sai thông tin: Đội marketing không trễ hạn mà chỉ cần được báo tránh mất công di chuyển.',
      'Trái sự thật: Kỹ thuật viên ĐÃ tới từ mười phút trước rồi.'
    ],
    correctAnswer: 1,
    quickRule3s: 'Paraphrase kinh điển: "out of service" (hỏng/ngừng hoạt động) = "unavailable".',
    explanationVi: 'Người đàn ông nói máy in màu ở tầng 4 tạm ngừng phục vụ đến trưa ("out of service until noon").',
    evidenceQuote: 'the color printer is out of service until noon',
    paraphraseNote: 'out of service ↔ unavailable',
    vocabTakeaways: [
      { word: 'Maintenance', ipa: '/ˈmeɪn.tən.əns/', pos: 'n', meaningVi: 'Việc bảo trì, sửa chữa định kỳ' },
      { word: 'Out of service', pos: 'phrase', meaningVi: 'Ngừng hoạt động / hỏng hóc' }
    ],
    trapType: 'paraphrase_miss'
  },
  {
    id: 6302,
    part: 3,
    tier: 2,
    accent: 'US',
    groupId: 'drill_p3_g1',
    dialogueTurns: [
      {
        speaker: 'Woman', gender: 'female', accent: 'US',
        text: 'Hi David, have you checked the maintenance schedule for the copy machines on floor four?',
        textVi: 'Chào David, anh đã xem lịch bảo trì cho các máy photocopy ở tầng bốn chưa?'
      },
      {
        speaker: 'Man', gender: 'male', accent: 'UK',
        text: 'Yes, the technician arrived ten minutes ago. Since the color printer is out of service until noon, we need to forward large print jobs to the third-floor print room.',
        textVi: 'Rồi, kỹ thuật viên vừa tới mười phút trước. Vì máy in màu tạm ngừng hoạt động đến trưa, chúng ta cần chuyển các lệnh in lớn sang phòng in tầng ba.'
      },
      {
        speaker: 'Woman', gender: 'female', accent: 'US',
        text: 'Thanks for the heads-up. I will send a quick email alert to our marketing staff right now so nobody wastes time walking over.',
        textVi: 'Cảm ơn anh đã báo trước. Tôi sẽ gửi ngay thông báo email nhanh cho nhân viên marketing để không ai mất công đi sang đó.'
      }
    ],
    question: 'What will the woman do next?',
    questionVi: 'Người phụ nữ sẽ làm gì tiếp theo?',
    options: [
      'Repair the fourth-floor copy machine',
      'Send an electronic notice to colleagues',
      'Walk down to the third-floor print room',
      'Call the external repair agency'
    ],
    optionsVi: [
      'Sửa chiếc máy photocopy ở tầng bốn',
      'Gửi thông báo điện tử cho các đồng nghiệp',
      'Đi bộ xuống phòng in ở tầng ba',
      'Gọi cho đơn vị sửa chữa bên ngoài'
    ],
    optionExplanations: [
      'Sai vai trò: Đã có kỹ thuật viên đến xử lý, cô ấy không tự sửa.',
      'Chính xác: "send a quick email alert to our marketing staff" = "send an electronic notice to colleagues".',
      'Trái ý: Cô ấy gửi email chính là ĐỂ mọi người không phải đi bộ xuống.',
      'Không được nhắc đến: Không hề có chi tiết gọi cho đơn vị ngoài.'
    ],
    correctAnswer: 1,
    quickRule3s: 'Hỏi "What will X do next?" → Nghe kỹ lượt nói CUỐI của người phụ nữ!',
    explanationVi: 'Ở lượt nói cuối, người phụ nữ nói: "I will send a quick email alert to our marketing staff right now". "email alert" = "electronic notice".',
    evidenceQuote: 'I will send a quick email alert to our marketing staff right now',
    paraphraseNote: 'send an email alert ↔ send an electronic notice',
    trapType: 'paraphrase_miss'
  },
  {
    id: 6303,
    part: 3,
    tier: 3,
    accent: 'AU',
    groupId: 'drill_p3_g2',
    graphic: {
      kind: 'schedule',
      title: 'Apex Logistics — Regional Shuttle Schedule',
      subtitle: 'Terminal B Departure',
      headers: ['Route', 'Departure', 'Destination', 'Platform'],
      rows: [
        ['Express 10', '08:15 A.M.', 'West Tech Park', 'Gate A2'],
        ['Express 14', '09:00 A.M.', 'Harbor Convention Center', 'Gate B1'],
        ['Express 22', '09:45 A.M.', 'Central Train Depot', 'Gate C4'],
        ['Express 30', '10:30 A.M.', 'Airport Terminal 1', 'Gate D2']
      ],
      footerNote: 'Passengers carrying large display equipment must board 15 minutes early.'
    },
    dialogueTurns: [
      {
        speaker: 'Man', gender: 'male', accent: 'AU',
        text: 'Excuse me, I need to reach the Harbor Convention Center for our trade booth setup before ten.',
        textVi: 'Xin lỗi, tôi cần tới Trung tâm Hội nghị Harbor trước mười giờ để dựng gian hàng triển lãm.'
      },
      {
        speaker: 'Woman', gender: 'female', accent: 'CA',
        text: 'Let me check the morning shuttle board. There is a bus departing at nine o\'clock sharp that goes directly there.',
        textVi: 'Để tôi kiểm tra bảng lịch xe buýt buổi sáng. Có một chuyến khởi hành đúng 9 giờ chạy thẳng đến đó.'
      },
      {
        speaker: 'Man', gender: 'male', accent: 'AU',
        text: 'Great, and since I am carrying our exhibition display banner, where should I go?',
        textVi: 'Tuyệt vời, và vì tôi đang mang theo băng rôn trưng bày triển lãm nên tôi phải đi cổng nào?'
      }
    ],
    question: 'Look at the graphic. Which gate should the man proceed to?',
    questionVi: 'Nhìn vào bảng lịch trình. Người đàn ông nên đi tới cổng nào?',
    options: ['Gate A2', 'Gate B1', 'Gate C4', 'Gate D2'],
    optionsVi: ['Cổng A2', 'Cổng B1', 'Cổng C4', 'Cổng D2'],
    optionExplanations: [
      'Sai điểm đến: Cổng A2 (08:15) đi West Tech Park.',
      'Chính xác: Chuyến 09:00 A.M. đến Harbor Convention Center đón khách tại Gate B1.',
      'Sai điểm đến: Cổng C4 (09:45) đi Central Train Depot.',
      'Sai điểm đến: Cổng D2 (10:30) đi Airport Terminal 1.'
    ],
    correctAnswer: 1,
    quickRule3s: 'Câu hỏi "Look at the graphic": Tai nghe tên điểm đến/giờ trong audio → Mắt dò bảng sang cột còn lại!',
    explanationVi: 'Audio nhắc chuyến 9:00 đến "Harbor Convention Center". Đối chiếu bảng lịch trình dòng thứ 2 → Khởi hành tại Gate B1.',
    evidenceQuote: 'Harbor Convention Center -> 09:00 A.M. -> Gate B1',
    trapType: 'paraphrase_miss'
  },
  {
    id: 6304,
    part: 3,
    tier: 4,
    accent: 'AU',
    groupId: 'drill_p3_g2',
    graphic: {
      kind: 'schedule',
      title: 'Apex Logistics — Regional Shuttle Schedule',
      subtitle: 'Terminal B Departure',
      headers: ['Route', 'Departure', 'Destination', 'Platform'],
      rows: [
        ['Express 10', '08:15 A.M.', 'West Tech Park', 'Gate A2'],
        ['Express 14', '09:00 A.M.', 'Harbor Convention Center', 'Gate B1'],
        ['Express 22', '09:45 A.M.', 'Central Train Depot', 'Gate C4'],
        ['Express 30', '10:30 A.M.', 'Airport Terminal 1', 'Gate D2']
      ],
      footerNote: 'Passengers carrying large display equipment must board 15 minutes early.'
    },
    dialogueTurns: [
      {
        speaker: 'Man', gender: 'male', accent: 'AU',
        text: 'Excuse me, I need to reach the Harbor Convention Center for our trade booth setup before ten.',
        textVi: 'Xin lỗi, tôi cần tới Trung tâm Hội nghị Harbor trước mười giờ để dựng gian hàng triển lãm.'
      },
      {
        speaker: 'Woman', gender: 'female', accent: 'CA',
        text: 'Let me check the morning shuttle board. There is a bus departing at nine o\'clock sharp that goes directly there.',
        textVi: 'Để tôi kiểm tra bảng lịch xe buýt buổi sáng. Có một chuyến khởi hành đúng 9 giờ chạy thẳng đến đó.'
      },
      {
        speaker: 'Man', gender: 'male', accent: 'AU',
        text: 'Great, and since I am carrying our exhibition display banner, where should I go?',
        textVi: 'Tuyệt vời, và vì tôi đang mang theo băng rôn trưng bày triển lãm nên tôi phải đi cổng nào?'
      }
    ],
    question: 'Based on the schedule note, by what time should the man board?',
    questionVi: 'Dựa theo lưu ý dưới lịch trình, trễ nhất mấy giờ người đàn ông phải lên xe?',
    options: ['08:30 A.M.', '08:45 A.M.', '09:00 A.M.', '09:15 A.M.'],
    optionsVi: ['8 giờ 30 sáng', '8 giờ 45 sáng', '9 giờ 00 sáng', '9 giờ 15 sáng'],
    optionExplanations: [
      'Sai tính toán: Sớm trước 30 phút không khớp với ghi chú "15 minutes early".',
      'Chính xác: Chuyến xe chạy lúc 09:00 sáng và vì anh ấy mang thiết bị trưng bày cỡ lớn nên phải lên xe sớm hơn 15 phút = 08:45 A.M.',
      'Bẫy đọc thiếu footnote: 09:00 là giờ xe chạy nhưng không tính điều kiện mang đồ cồng kềnh.',
      'Sai hoàn toàn: Lúc 09:15 xe đã chạy mất 15 phút.'
    ],
    correctAnswer: 1,
    quickRule3s: 'Đọc kỹ Footnote bên dưới bảng ("must board 15 minutes early") kết hợp giờ khởi hành 09:00!',
    explanationVi: 'Chuyến Express 14 chạy lúc 09:00 A.M., chú thích ghi người mang thiết bị trưng bày cỡ lớn phải lên xe sớm 15 phút → 08:45 A.M.',
    evidenceQuote: 'must board 15 minutes early',
    trapType: 'inference_error'
  },

  // ==================== PART 4: SHORT TALKS + GRAPHIC (IDs 6401-6403) ====================
  {
    id: 6401,
    part: 4,
    tier: 3,
    accent: 'UK',
    groupId: 'drill_p4_g1',
    audioScript: 'Attention all GreenLeaf Supermarket shoppers. Our bakery counter is offering fresh sourdough loaves at fifty percent off for the next forty-five minutes only. Also, please note that lane three will close temporarily at four P.M. for register maintenance, so kindly use self-checkout stations at the front exit. Thank you for shopping with us.',
    audioScriptVi: 'Xin chú ý toàn thể quý khách đang mua sắm tại Siêu thị GreenLeaf. Quầy bánh mì của chúng tôi đang giảm giá 50% cho các ổ bánh mì men chua tươi chỉ trong 45 phút tới. Ngoài ra, xin lưu ý quầy thu ngân số 3 sẽ tạm đóng lúc 4 giờ chiều để bảo trì máy tính tiền, vui lòng dùng máy tự thanh toán ở cửa ra phía trước. Xin cảm ơn.',
    question: 'Where is this announcement most likely being made?',
    questionVi: 'Thông báo này nhiều khả năng đang được phát ở đâu?',
    options: [
      'At a train terminal',
      'Inside a grocery store',
      'At an electronics trade fair',
      'Inside a public library'
    ],
    optionsVi: [
      'Tại một nhà ga tàu hỏa',
      'Bên trong một cửa hàng tạp hóa / siêu thị',
      'Tại hội chợ triển lãm điện tử',
      'Bên trong một thư viện công cộng'
    ],
    optionExplanations: [
      'Sai bối cảnh: Không có tàu hỏa hay sân ga.',
      'Chính xác: "GreenLeaf Supermarket", "bakery counter", "self-checkout stations" là đặc trưng của siêu thị / cửa hàng tạp hóa.',
      'Sai chủ đề: Bán bánh mì không liên quan hội chợ điện tử.',
      'Sai bối cảnh: Thư viện không bán bánh mì giảm giá.'
    ],
    correctAnswer: 1,
    quickRule3s: 'Nghe 2 câu đầu để bắt bối cảnh: "shoppers, bakery counter, self-checkout" → Siêu thị tạp hóa!',
    explanationVi: 'Người nói chào "GreenLeaf Supermarket shoppers", nhắc quầy bánh mì và quầy tự thanh toán (self-checkout) → Bên trong cửa hàng tạp hóa/siêu thị.',
    evidenceQuote: 'Attention all GreenLeaf Supermarket shoppers.',
    paraphraseNote: 'supermarket ↔ grocery store',
    trapType: 'paraphrase_miss'
  },
  {
    id: 6402,
    part: 4,
    tier: 3,
    accent: 'UK',
    groupId: 'drill_p4_g1',
    audioScript: 'Attention all GreenLeaf Supermarket shoppers. Our bakery counter is offering fresh sourdough loaves at fifty percent off for the next forty-five minutes only. Also, please note that lane three will close temporarily at four P.M. for register maintenance, so kindly use self-checkout stations at the front exit. Thank you for shopping with us.',
    audioScriptVi: 'Xin chú ý toàn thể quý khách đang mua sắm tại Siêu thị GreenLeaf. Quầy bánh mì của chúng tôi đang giảm giá 50% cho các ổ bánh mì men chua tươi chỉ trong 45 phút tới. Ngoài ra, xin lưu ý quầy thu ngân số 3 sẽ tạm đóng lúc 4 giờ chiều để bảo trì máy tính tiền, vui lòng dùng máy tự thanh toán ở cửa ra phía trước. Xin cảm ơn.',
    question: 'Why will checkout lane three be closed at four P.M.?',
    questionVi: 'Vì sao quầy thanh toán số 3 sẽ bị đóng vào lúc 4 giờ chiều?',
    options: [
      'A cashier is going on lunch break.',
      'Equipment needs to be serviced.',
      'The store is closing early for inventory.',
      'Fresh bread is being restocked there.'
    ],
    optionsVi: [
      'Một thu ngân đi nghỉ ăn trưa.',
      'Thiết bị cần được bảo dưỡng / sửa chữa.',
      'Cửa hàng đóng sớm để kiểm kê hàng.',
      'Bánh mì tươi đang được chất thêm ra đó.'
    ],
    optionExplanations: [
      'Không nhắc tới: Audio không đề cập thu ngân nghỉ trưa.',
      'Chính xác: "for register maintenance" (bảo trì máy thu ngân) được viết lại thành "Equipment needs to be serviced".',
      'Sai thông tin: Cửa hàng vẫn mở bình thường, chỉ đóng riêng làn số 3.',
      'Nhiễu từ "fresh bread": Bánh mì giảm giá thuộc quầy bakery riêng.'
    ],
    correctAnswer: 1,
    quickRule3s: 'Paraphrase "register maintenance" (bảo trì máy thu ngân) ↔ "equipment needs to be serviced".',
    explanationVi: 'Quầy số 3 đóng tạm thời lúc 4 giờ chiều để bảo trì máy thu ngân ("for register maintenance").',
    evidenceQuote: 'lane three will close temporarily at four P.M. for register maintenance',
    paraphraseNote: 'register maintenance ↔ equipment needs to be serviced',
    trapType: 'paraphrase_miss'
  },
  {
    id: 6403,
    part: 4,
    tier: 4,
    accent: 'US',
    groupId: 'drill_p4_g2',
    graphic: {
      kind: 'chart',
      title: 'Q3 Software Support Ticket Volume by Channel',
      subtitle: 'Monthly Client Requests',
      headers: ['Channel', 'July', 'August', 'September'],
      rows: [
        ['Live Phone', '420', '390', '310'],
        ['Email Desk', '510', '480', '460'],
        ['Mobile Chat', '280', '410', '690'],
        ['Web Portal', '190', '205', '215']
      ],
      footerNote: 'Automated AI chatbot triage rolled out inside Mobile Chat on August 15.'
    },
    audioScript: 'Good morning everyone. Looking at our third-quarter customer support metrics, phone calls steadily declined as customers shifted away from waiting on hold. Instead, one channel experienced a dramatic surge, more than doubling in volume between July and September. Starting next month, we will assign three additional specialists to support that fastest-growing platform.',
    audioScriptVi: 'Chào buổi sáng mọi người. Nhìn vào chỉ số hỗ trợ khách hàng quý 3, cuộc gọi điện thoại giảm đều do khách ngại chờ máy. Ngược lại, có một kênh tăng vọt mạnh mẽ, tăng hơn gấp đôi khối lượng từ tháng 7 đến tháng 9. Từ tháng sau, chúng ta sẽ điều thêm ba chuyên viên hỗ trợ nền tảng tăng trưởng nhanh nhất này.',
    question: 'Look at the graphic. To which channel will three additional specialists be assigned?',
    questionVi: 'Nhìn vào bảng biểu. Ba chuyên viên bổ sung sẽ được điều động cho kênh nào?',
    options: ['Live Phone', 'Email Desk', 'Mobile Chat', 'Web Portal'],
    optionsVi: ['Tổng đài điện thoại (giảm dần)', 'Bàn Email (giảm nhẹ)', 'Chat trên Di động (tăng >2 lần)', 'Cổng Web (tăng nhẹ)'],
    optionExplanations: [
      'Loại: Live Phone giảm từ 420 xuống 310.',
      'Loại: Email Desk giảm từ 510 xuống 460.',
      'Chính xác: Mobile Chat tăng từ 280 (tháng 7) lên 690 (tháng 9) — tăng hơn gấp đôi đúng như băng nói.',
      'Loại: Web Portal tăng rất ít (190 → 215), chưa đạt mức gấp đôi.'
    ],
    correctAnswer: 2,
    quickRule3s: 'Nghe từ khóa định lượng "more than doubling between July and September" → Dò số tăng gấp đôi: 280 lên 690!',
    explanationVi: 'Audio nói kênh tăng trưởng bùng nổ hơn gấp đôi từ tháng 7 đến tháng 9. Nhìn bảng: Mobile Chat tăng từ 280 lên 690.',
    evidenceQuote: 'more than doubling in volume between July and September -> Mobile Chat (280 -> 690)',
    trapType: 'inference_error'
  },

  // ==================== PART 5: INCOMPLETE SENTENCES (SNIPER DRILLS IDs 6501-6515) ====================
  {
    id: 6501,
    part: 5,
    tier: 1,
    question: 'Ms. Sato will attend the regional sales summit in Osaka next week by ______.',
    questionVi: 'Cô Sato sẽ tham dự hội nghị bán hàng khu vực tại Osaka tuần tới một mình.',
    options: ['her', 'she', 'herself', 'hers'],
    optionsVi: ['cô ấy (tân ngữ / tính từ sở hữu)', 'cô ấy (chủ ngữ)', 'tự cô ấy / một mình (đại từ phản thân)', 'của cô ấy (đại từ sở hữu)'],
    optionExplanations: [
      'Loại: Sau giới từ "by" ở cuối câu mang nghĩa "tự mình", không dùng tân ngữ "her" vì thiếu nghĩa phản thân.',
      'Loại: "she" chỉ làm Chủ ngữ, không đứng sau giới từ "by".',
      'Chính xác: Cấu trúc "by + Đại từ phản thân (-self)" mang nghĩa tự mình làm / một mình không đi cùng ai.',
      'Loại: "hers" (= her + noun) sai ngữ pháp và nghĩa ở đây.'
    ],
    correctAnswer: 2,
    quickRule3s: 'Thấy "by + [___]" (một mình, tự mình) → Chọn ngay Đại từ phản thân (-self/-selves)!',
    explanationVi: 'Cụm cố định "by oneself" (tự mình / một mình). Chủ ngữ là Ms. Sato (nữ) nên chọn "herself".',
    evidenceQuote: 'by herself',
    trapType: 'word_form'
  },
  {
    id: 6502,
    part: 5,
    tier: 1,
    question: 'The marketing coordinator is preparing a ______ report on social media engagement.',
    questionVi: 'Điều phối viên marketing đang chuẩn bị một báo cáo chi tiết về mức độ tương tác mạng xã hội.',
    options: ['detail', 'detailed', 'detailing', 'detailer'],
    optionsVi: ['chi tiết (danh từ / động từ nguyên mẫu)', 'chi tiết, cặn kẽ (tính từ)', 'đang mô tả chi tiết (V-ing)', 'người liệt kê chi tiết (danh từ ít dùng)'],
    optionExplanations: [
      'Chưa tối ưu: Sau mạo từ "a" và trước danh từ đếm được "report", ETS kiểm tra tính từ mô tả đặc tính báo cáo.',
      'Chính xác: Tính từ "detailed" (đầy đủ chi tiết) bổ nghĩa hoàn hảo trong cụm danh từ "a detailed report".',
      'Sai chức năng: "detailing" mang nghĩa chủ động không hợp nghĩa thụ động của bản báo cáo được làm sẵn.',
      'Sai nghĩa hoàn toàn.'
    ],
    correctAnswer: 1,
    quickRule3s: 'Mạo từ "a" + [___] + Danh từ "report" → Cần Tính từ bổ nghĩa ("detailed" = chi tiết).',
    explanationVi: '"Detailed" đóng vai trò tính từ nghĩa là chi tiết, cặn kẽ bổ nghĩa cho danh từ report.',
    evidenceQuote: 'a detailed report',
    trapType: 'word_form'
  },
  {
    id: 6503,
    part: 5,
    tier: 2,
    question: 'All laboratory visitors must wear protective badges ______ inside the research facility.',
    questionVi: 'Tất cả khách tham quan phòng thí nghiệm phải đeo thẻ bảo vệ trong khi ở bên trong cơ sở nghiên cứu.',
    options: ['during', 'while', 'despite', 'because of'],
    optionsVi: ['trong suốt (giới từ + Danh từ)', 'trong khi (liên từ có thể rút gọn + Cụm giới từ/V-ing)', 'mặc dù (giới từ + N)', 'bởi vì (giới từ + N)'],
    optionExplanations: [
      'Bẫy kinh điển: "During" bắt buộc đi với Danh từ (during the visit), KHÔNG đứng trực tiếp trước giới từ "inside".',
      'Chính xác: Mệnh đề rút gọn chủ ngữ trùng nhau ("while they are inside..." → rút gọn thành "while inside...").',
      'Sai nghĩa & loại từ: "Despite" nghĩa "mặc dù" không hợp logic và không đi trực tiếp với cụm "inside...".',
      'Sai nghĩa & loại từ: "Because of" + Danh từ.'
    ],
    correctAnswer: 1,
    quickRule3s: 'Rút gọn mệnh đề trạng ngữ: [while] + cụm giới từ/V-ing ("while inside..."). "During" bắt buộc đi với Danh từ!',
    explanationVi: 'Sau chỗ trống là giới từ chỉ nơi chốn "inside..." (dạng rút gọn của "while they are inside"). "During" chỉ cộng trực tiếp với danh từ.',
    evidenceQuote: 'while inside the research facility',
    trapType: 'preposition_conj'
  },
  {
    id: 6504,
    part: 5,
    tier: 2,
    question: 'The revised travel policy will take ______ on the first day of next month.',
    questionVi: 'Chính sách công tác sửa đổi sẽ bắt đầu có hiệu lực vào ngày đầu tiên của tháng tới.',
    options: ['affect', 'effect', 'effective', 'effectively'],
    optionsVi: ['ảnh hưởng (động từ)', 'hiệu lực / tác động (danh từ)', 'có hiệu quả (tính từ)', 'một cách hiệu quả (trạng từ)'],
    optionExplanations: [
      'Bẫy cặp từ dễ nhầm: "affect" là động từ, không đi sau "take".',
      'Chính xác: Cụm cố định "take effect" = có hiệu lực thi hành.',
      'Loại từ loại: "take + adj" không tạo thành cụm cố định chỉ ngày hiệu lực.',
      'Loại trạng từ: Sau ngoại động từ "take" thiếu danh từ tân ngữ.'
    ],
    correctAnswer: 1,
    quickRule3s: 'Cụm Collocation cố định trong TOEIC: "take effect" = có hiệu lực thi hành!',
    explanationVi: '"Take effect" là cụm động từ danh từ bất di bất dịch trong văn bản công ty mang nghĩa bắt đầu có hiệu lực.',
    evidenceQuote: 'take effect',
    trapType: 'vocab_meaning'
  },
  {
    id: 6505,
    part: 5,
    tier: 2,
    question: 'Our customer service team ______ responds to urgent technical tickets within two hours.',
    questionVi: 'Đội ngũ chăm sóc khách hàng của chúng tôi luôn phản hồi nhất quán các yêu cầu kỹ thuật khẩn trong vòng hai giờ.',
    options: ['consistent', 'consistency', 'consistently', 'consist'],
    optionsVi: ['nhất quán, đều đặn (tính từ)', 'tính nhất quán (danh từ)', 'một cách đều đặn, nhất quán (trạng từ)', 'bao gồm (động từ)'],
    optionExplanations: [
      'Sai từ loại: Tính từ không dùng để bổ nghĩa trực tiếp cho động từ thường "responds".',
      'Sai từ loại: Câu đã đủ Chủ ngữ "Our customer service team" và Động từ "responds".',
      'Chính xác: Trạng từ "consistently" đứng ngay trước động từ "responds" để bổ nghĩa mức độ đều đặn.',
      'Sai ngữ pháp: Ghép 2 động từ chính đứng cạnh nhau.'
    ],
    correctAnswer: 2,
    quickRule3s: 'Đứng giữa Chủ ngữ và Động từ thường "responds" → Cần Trạng từ (-ly) bổ nghĩa cho động từ!',
    explanationVi: 'Trạng từ "consistently" đứng trước động từ responds để bổ nghĩa cho mức độ đều đặn của hành động.',
    evidenceQuote: 'consistently responds',
    trapType: 'word_form'
  },
  {
    id: 6506,
    part: 5,
    tier: 3,
    question: '______ the heavy morning fog, all commuter trains departed right on schedule.',
    questionVi: 'Mặc dù sương mù buổi sáng dày đặc, tất cả các chuyến tàu đi làm đều khởi hành đúng lịch.',
    options: ['Although', 'Even though', 'Despite', 'However'],
    optionsVi: ['Mặc dù (liên từ + S+V)', 'Mặc dù (liên từ + S+V)', 'Mặc dù (giới từ + Cụm Danh từ)', 'Tuy nhiên (trạng từ nối + dấu phẩy)'],
    optionExplanations: [
      'Sai cấu trúc: "Although" là liên từ phải đi kèm mệnh đề có động từ chia thì (S+V).',
      'Sai cấu trúc: "Even though" tương tự Although, cần S+V phía sau.',
      'Chính xác: "Despite" là giới từ đứng trước cụm danh từ "the heavy morning fog" diễn tả sự nhượng bộ.',
      'Sai dấu câu: "However" đứng đầu câu phải có dấu phẩy ngay sau nó, không thể đứng trực tiếp trước danh từ.'
    ],
    correctAnswer: 2,
    quickRule3s: 'Sau chỗ trống là Cụm danh từ ("the heavy morning fog", không có Động từ) → Chọn Giới từ Despite!',
    explanationVi: '"Although" và "Even though" là liên từ phải đi với mệnh đề (S + V). "However" cần dấu chấm phẩy/phẩy tách câu.',
    evidenceQuote: 'Despite the heavy morning fog',
    trapType: 'preposition_conj'
  },
  {
    id: 6507,
    part: 5,
    tier: 3,
    question: 'The logistics firm partnered with an insurer ______ fleet covers cross-border freight.',
    questionVi: 'Công ty hậu cần đã hợp tác với một hãng bảo hiểm mà đội xe của hãng đó bảo hiểm hàng hóa xuyên biên giới.',
    options: ['who', 'which', 'whose', 'whom'],
    optionsVi: ['người mà (thay Chủ ngữ)', 'cái mà (thay Vật làm S/O)', 'của người/công ty đó (sở hữu)', 'người mà (thay Tân ngữ)'],
    optionExplanations: [
      'Sai cấu trúc: Sau "who" phải có Động từ hoặc Mệnh đề hoàn chỉnh, không đứng trơ giữa 2 danh từ.',
      'Sai ngữ pháp: Nếu dùng "which", danh từ "fleet" phía sau sẽ thiếu mạo từ và sai quan hệ sở hữu.',
      'Chính xác: Giữa 2 danh từ [an insurer] + [fleet (không mạo từ)] thể hiện quan hệ sở hữu ("đội xe của hãng bảo hiểm") → dùng whose.',
      'Sai chức năng: "whom" chỉ thay thế cho người làm tân ngữ.'
    ],
    correctAnswer: 2,
    quickRule3s: 'Giữa 2 danh từ [an insurer] + [___] + [fleet (không mạo từ)] → Bắt ngay WHOSE!',
    explanationVi: '"Fleet" (đội xe) thuộc quyền sở hữu của "an insurer" và không có mạo từ a/the ở trước → Dùng đại từ sở hữu "whose".',
    evidenceQuote: 'an insurer whose fleet',
    trapType: 'preposition_conj'
  },
  {
    id: 6508,
    part: 5,
    tier: 3,
    question: 'Our engineering department is committed to ______ carbon emissions across every plant.',
    questionVi: 'Bộ phận kỹ thuật của chúng tôi cam kết giảm thiểu lượng khí thải carbon tại mọi nhà máy.',
    options: ['reduce', 'reducing', 'reduction', 'reduced'],
    optionsVi: ['cắt giảm (động từ nguyên mẫu)', 'việc cắt giảm (danh động từ V-ing)', 'sự cắt giảm (danh từ)', 'đã cắt giảm (V-ed/P2)'],
    optionExplanations: [
      'Bẫy kinh điển "to": Trong cụm "be committed to", chữ "to" là giới từ, KHÔNG phải "to V"!',
      'Chính xác: Giới từ "to" + V-ing ("reducing") vừa đóng vai trò danh động từ sau giới từ vừa nhận được tân ngữ "carbon emissions" ngay sau.',
      'Bẫy danh từ: Sau "reduction" nếu muốn nối với "carbon emissions" phải có giới từ "of/in" ở giữa; đứng sát nhau không nhận trực tiếp tân ngữ.',
      'Sai dạng: V-ed không đứng sau giới từ "to".'
    ],
    correctAnswer: 1,
    quickRule3s: 'Bẫy "be committed to + V-ing"! Sau cụm này có Tân ngữ "carbon emissions" nên chọn V-ing (không chọn Noun)!',
    explanationVi: 'Cụm "be committed to" chứa giới từ "to". Phía sau có tân ngữ "carbon emissions" nên động từ dạng danh động từ "reducing" mới nhận được tân ngữ.',
    evidenceQuote: 'committed to reducing carbon emissions',
    trapType: 'word_form'
  },
  {
    id: 6509,
    part: 5,
    tier: 3,
    question: 'Any electronic equipment ______ during shipping will be replaced free of charge.',
    questionVi: 'Bất kỳ thiết bị điện tử nào bị hư hỏng trong lúc vận chuyển đều sẽ được thay mới miễn phí.',
    options: ['damaging', 'damaged', 'damages', 'damage'],
    optionsVi: ['gây hư hại (V-ing chủ động)', 'bị hư hỏng (V3/ed rút gọn bị động)', 'gây hại (động từ hiện tại số ít)', 'thiệt hại (V-bare / danh từ)'],
    optionExplanations: [
      'Sai thể: Thiết bị không tự gây hại ("damaging") mà chịu tác động bị hư hại.',
      'Chính xác: Câu đã có V chính "will be replaced", chỗ trống rút gọn mệnh đề quan hệ bị động "which is damaged" → damaged.',
      'Sai cấu trúc: Không được đặt thêm động từ chia thì "damages" khi không có liên từ hay đại từ quan hệ.',
      'Sai cấu trúc: Tương tự C, không chia động từ chính lần 2.'
    ],
    correctAnswer: 1,
    quickRule3s: 'Câu đã có V chính "will be replaced" → Chỗ trống là Rút gọn Mệnh đề Quan hệ bị động (V3/ed)!',
    explanationVi: 'Thiết bị "bị hư hỏng" trong quá trình vận chuyển (which is damaged → rút gọn thành damaged).',
    evidenceQuote: 'equipment damaged during shipping',
    trapType: 'tense_voice'
  },
  {
    id: 6510,
    part: 5,
    tier: 3,
    question: '______ wishing to volunteer for the community clean-up day must register online by Thursday.',
    questionVi: 'Những ai muốn tình nguyện tham gia ngày dọn dẹp cộng đồng phải đăng ký trực tuyến trước thứ Năm.',
    options: ['They', 'Who', 'Those', 'Anyone'],
    optionsVi: ['Họ (không đứng trực tiếp trước V-ing làm chủ ngữ)', 'Ai (từ nghi vấn)', 'Những người (đại từ chỉ định + V-ing/who)', 'Bất kỳ ai (thường đi với who + V số ít hoặc trong câu khác chuẩn ETS)'],
    optionExplanations: [
      'Sai ngữ pháp: Đại từ nhân xưng "They" không thể rút gọn trực tiếp kèm "wishing".',
      'Sai ngữ pháp: "Who wishing..." thiếu động từ trợ và không làm chủ ngữ câu khẳng định kiểu này.',
      'Chính xác: Mẫu câu thông báo chuẩn ETS: "Those + V-ing / who + V(số nhiều)" = Những người mong muốn...',
      'Không chuẩn mẫu ETS bằng "Those wishing to...": trong văn bản trang trọng TOEIC, "Those" dùng làm chủ ngữ rút gọn + V-ing chuẩn xác nhất.'
    ],
    correctAnswer: 2,
    quickRule3s: 'Đứng đầu câu trước "wishing / interested in / who + V(số nhiều)" → Chọn THOSE ("Những người...")!',
    explanationVi: 'Trong văn phong thông báo TOEIC, "Those wishing to..." tương đương "People who wish to...".',
    evidenceQuote: 'Those wishing to volunteer',
    trapType: 'vocab_meaning'
  },
  {
    id: 6511,
    part: 5,
    tier: 4,
    question: '______ you experience any login problems with the new portal, please notify IT support immediately.',
    questionVi: 'Nếu bạn gặp bất kỳ sự cố đăng nhập nào với cổng thông tin mới, vui lòng báo ngay cho bộ phận hỗ trợ IT.',
    options: ['Should', 'Would', 'Unless', 'Were'],
    optionsVi: ['Nếu như (đảo ngữ ĐK loại 1 = If)', 'Sẽ (trợ động từ loại 2 — không đảo thay If)', 'Trừ khi (sai nghĩa: nếu không gặp sự cố -> báo IT?)', 'Nếu (ĐK loại 2: bắt buộc phải có "to V" -> Were you to...)'],
    optionExplanations: [
      'Chính xác: Đảo ngữ câu điều kiện loại 1 "Should + S + V(inf), Please V..." tương đương "If you should experience...".',
      'Sai cấu trúc: Không dùng "Would" để mở đầu mệnh đề điều kiện thay cho If.',
      'Sai nghĩa logic: "Unless you experience..." (Trừ khi bạn gặp vấn đề thì mới báo? — vô lý).',
      'Sai cấu trúc: Đảo ngữ ĐK loại 2 cần "Were you TO experience", còn đây động từ không có "to".'
    ],
    correctAnswer: 0,
    quickRule3s: 'Đầu câu + S (you) + V nguyên mẫu (experience) + , please... → Đảo ngữ điều kiện Loại 1: SHOULD!',
    explanationVi: '"Should you experience..." = "If you should experience...". Loại "Were" vì cấu trúc loại 2 cần "Were you to experience".',
    evidenceQuote: 'Should you experience',
    trapType: 'tense_voice'
  },
  {
    id: 6512,
    part: 5,
    tier: 4,
    question: 'The quality assurance lead recommended that the defective circuit board ______ withdrawn from retail stores.',
    questionVi: 'Trưởng nhóm kiểm định chất lượng kiến nghị rằng bảng mạch lỗi phải được thu hồi khỏi các cửa hàng bán lẻ.',
    options: ['is', 'was', 'be', 'being'],
    optionsVi: ['là (hiện tại số ít)', 'đã là (quá khứ số ít)', 'phải được (nguyên mẫu giả định)', 'đang là (V-ing thiếu trợ động từ)'],
    optionExplanations: [
      'Bẫy chia thì: Thấy chủ ngữ "circuit board" số ít nên nhiều người chia "is" là SAI trong thức giả định!',
      'Bẫy hòa hợp quá khứ: Thấy "recommended" quá khứ nên chia "was" — vẫn SAI quy tắc thức giả định.',
      'Chính xác: Sau "recommend / suggest / insist / require + that + S", dùng nguyên mẫu "(should) be".',
      'Sai dạng: V-ing không đứng làm vị ngữ chính cho mệnh đề "that".'
    ],
    correctAnswer: 2,
    quickRule3s: 'Thấy "recommended that + S + [___]" → Thức Giả Định: luôn dùng V nguyên mẫu BE!',
    explanationVi: 'Sau động từ đề xuất (recommend, suggest, insist, demand) + that, động từ mệnh đề sau luôn ở dạng nguyên mẫu không chia thì ("be withdrawn").',
    evidenceQuote: 'recommended that the defective circuit board be withdrawn',
    trapType: 'tense_voice'
  },
  {
    id: 6513,
    part: 5,
    tier: 4,
    question: 'Hybrid delivery trucks proved to be ______ more fuel-efficient than older diesel models.',
    questionVi: 'Xe tải giao hàng chạy điện lai xăng chứng tỏ tiết kiệm nhiên liệu hơn đáng kể so với các mẫu xe dầu cũ.',
    options: ['very', 'so', 'considerably', 'too'],
    optionsVi: ['rất (chỉ đi với tính từ gốc)', 'quá / rất (không nhấn so sánh hơn)', 'đáng kể, nhiều (nhấn mạnh so sánh hơn)', 'quá mức (không đi trước so sánh hơn)'],
    optionExplanations: [
      'Bẫy phổ biến: "very" chỉ bổ nghĩa tính từ thường ("very good"), KHÔNG bao giờ đứng trước "more / -er".',
      'Sai ngữ pháp: Tương tự, "so" không đứng trước so sánh hơn.',
      'Chính xác: "considerably / far / much / significantly / even" dùng để nhấn mạnh cấp độ trước "more + Adj".',
      'Sai ngữ pháp: "too" đi với tính từ gốc trong cấu trúc "too... to...".'
    ],
    correctAnswer: 2,
    quickRule3s: 'Trước so sánh hơn ("more fuel-efficient") → Tuyệt đối CẤM dùng very/so/too! Chọn trạng từ nhấn mạnh considerably!',
    explanationVi: 'Các từ nhấn mạnh đứng trước so sánh hơn gồm: much, far, even, considerably, significantly.',
    evidenceQuote: 'considerably more fuel-efficient',
    trapType: 'word_form'
  },
  {
    id: 6514,
    part: 5,
    tier: 4,
    question: 'By the time the quarterly board meeting convenes on Friday, accountants ______ the tax audit.',
    questionVi: 'Vào thời điểm cuộc họp hội đồng quý khai mạc vào thứ Sáu tới, các kế toán viên sẽ đã hoàn tất xong kỳ kiểm toán thuế.',
    options: ['finalize', 'will finalize', 'have finalized', 'will have finalized'],
    optionsVi: ['hoàn tất (hiện tại đơn)', 'sẽ hoàn tất (tương lai đơn)', 'đã hoàn tất (hiện tại hoàn thành)', 'sẽ đã hoàn tất xong trước mốc (tương lai hoàn thành)'],
    optionExplanations: [
      'Sai thì: "By the time + Hiện tại đơn" diễn tả mốc tương lai sắp diễn ra.',
      'Chưa chính xác mốc: Tương lai đơn không thể hiện ý hoàn tất XONG TRƯỚC một sự kiện khác trong tương lai.',
      'Sai thì: Hiện tại hoàn thành chỉ hành động tính từ quá khứ đến hiện tại.',
      'Chính xác: Quy tắc "By the time + S + V(hiện tại đơn), S + will have + V3" diễn tả việc xong trước lúc cuộc họp bắt đầu.'
    ],
    correctAnswer: 3,
    quickRule3s: 'Thấy "By the time + S + V(hiện tại đơn)" → Chốt thì Tương Lai Hoàn Thành (will have + V3)!',
    explanationVi: 'Hành động hoàn tất sổ sách kiểm toán sẽ xong TRƯỚC thời điểm cuộc họp diễn ra vào thứ Sáu.',
    evidenceQuote: 'By the time ... convenes ... will have finalized',
    trapType: 'tense_voice'
  },
  {
    id: 6515,
    part: 5,
    tier: 5,
    question: 'Not until the final licensing terms were clarified ______ the two media companies sign the joint agreement.',
    questionVi: 'Mãi cho đến khi các điều khoản cấp phép cuối cùng được làm rõ thì hai công ty truyền thông mới ký thỏa thuận chung.',
    options: ['did', 'had', 'were', 'do'],
    optionsVi: ['đã (trợ động từ quá khứ cho V-bare "sign")', 'đã hoàn thành (cần V3 "signed", không hợp "sign")', 'được/là (câu bị động hoặc V-ing)', 'làm (thì hiện tại, lệch thì quá khứ "were clarified")'],
    optionExplanations: [
      'Chính xác: Với "Not until...", đảo ngữ thực hiện ở mệnh đề chính thứ hai; động từ chính là "sign" nguyên mẫu + vế đầu quá khứ ("were") → mượn "did".',
      'Sai dạng động từ: Nếu mượn "had" thì động từ "sign" phía sau phải chia phân từ "signed".',
      'Sai cấu trúc: "were" không đi với động từ nguyên mẫu "sign".',
      'Sai thì: Mệnh đề điều kiện đang ở quá khứ ("were clarified").'
    ],
    correctAnswer: 0,
    quickRule3s: 'Đảo ngữ "Not until + Mệnh đề quá khứ + [Trợ động từ did] + S + V-bare (sign)"!',
    explanationVi: 'Với cấu trúc "Not until...", đảo ngữ nằm ở mệnh đề chính phía sau. Động từ chính là "sign" nên mượn trợ động từ "did".',
    evidenceQuote: 'did the two media companies sign',
    trapType: 'tense_voice'
  },

  // ==================== PART 6: TEXT COMPLETION (IDs 6601-6604) ====================
  {
    id: 6601,
    part: 6,
    tier: 3,
    groupId: 'drill_p6_g1',
    passages: [
      {
        label: 'Internal Memo — Office Relocation',
        docType: 'memo',
        headerMeta: 'To: All Personnel | From: Facilities Management | Subject: East Wing Renovation',
        body: `Beginning next Monday, May 12, the third-floor lounge will undergo scheduled electrical upgrades. [6601]______, employees who normally take lunch breaks in that area are encouraged to use the second-floor terrace.\n\nThe contractors estimate that wiring work will take four business days. [6602]______. To keep noise disruptions to a minimum, noisy drilling will be restricted strictly to hours after 6:00 P.M.\n\nWe appreciate your patience as we [6603]______ our shared workspace amenities. [6604]______, please direct any urgent safety inquiries to Mr. Park at extension 204.`,
        bodyVi: `Bắt đầu từ thứ Hai tuần tới, ngày 12 tháng 5, phòng nghỉ tầng ba sẽ tiến hành nâng cấp hệ thống điện theo kế hoạch. Do đó, các nhân viên thường nghỉ trưa tại khu vực đó được khuyến khích sử dụng sân thượng tầng hai.\n\nNhà thầu ước tính việc đi dây sẽ mất bốn ngày làm việc. Quyền sử dụng phòng nghỉ bình thường dự kiến sẽ khôi phục vào sáng thứ Sáu. Để giảm thiểu tối đa tiếng ồn gián đoạn, việc khoan đục ồn ào chỉ được giới hạn sau 6 giờ chiều.\n\nChúng tôi trân trọng sự kiên nhẫn của các bạn khi chúng tôi hiện đại hóa các tiện ích không gian làm việc chung. Trong thời gian chờ đợi, vui lòng gửi mọi thắc mắc khẩn cấp về an toàn cho ông Park qua máy nhánh 204.`
      }
    ],
    question: 'Select the best transition word for blank [6601]:',
    questionVi: 'Chọn từ nối phù hợp nhất điền vào chỗ trống [6601]:',
    options: ['Consequently', 'Nevertheless', 'Similarly', 'Otherwise'],
    optionsVi: [
      'Do đó / Vì vậy (chỉ kết quả)',
      'Tuy nhiên (chỉ tương phản)',
      'Tương tự như vậy (so sánh giống nhau)',
      'Nếu không thì (chỉ giả định trái ngược)'
    ],
    optionExplanations: [
      'Chính xác: Câu trước báo phòng tầng 3 sửa điện → kết quả hợp logic là nhân viên chuyển sang ăn trưa ở tầng 2 ("Consequently").',
      'Sai logic: Không có sự tương phản giữa sửa phòng và đổi nơi ăn trưa.',
      'Sai nghĩa: Hai hành động không giống nhau để dùng "Tương tự".',
      'Sai ngữ cảnh: Không phải câu cảnh báo điều kiện giả định.'
    ],
    correctAnswer: 0,
    quickRule3s: 'Quan hệ Nguyên nhân (phòng nghỉ sửa điện) → Kết quả (nhân viên sang sân thượng ăn trưa) = Consequently!',
    explanationVi: 'Khu vực tầng 3 đang sửa chữa nâng cấp điện; DO ĐÓ (Consequently), nhân viên được khuyến khích dùng khu vực tầng 2.',
    evidenceQuote: 'undergo scheduled electrical upgrades. Consequently, employees... are encouraged to use',
    trapType: 'preposition_conj'
  },
  {
    id: 6602,
    part: 6,
    tier: 3,
    groupId: 'drill_p6_g1',
    passages: [
      {
        label: 'Internal Memo — Office Relocation',
        docType: 'memo',
        headerMeta: 'To: All Personnel | From: Facilities Management | Subject: East Wing Renovation',
        body: `Beginning next Monday, May 12, the third-floor lounge will undergo scheduled electrical upgrades. [6601]______, employees who normally take lunch breaks in that area are encouraged to use the second-floor terrace.\n\nThe contractors estimate that wiring work will take four business days. [6602]______. To keep noise disruptions to a minimum, noisy drilling will be restricted strictly to hours after 6:00 P.M.\n\nWe appreciate your patience as we [6603]______ our shared workspace amenities. [6604]______, please direct any urgent safety inquiries to Mr. Park at extension 204.`,
        bodyVi: `Bắt đầu từ thứ Hai tuần tới, ngày 12 tháng 5, phòng nghỉ tầng ba sẽ tiến hành nâng cấp hệ thống điện theo kế hoạch. Do đó, các nhân viên thường nghỉ trưa tại khu vực đó được khuyến khích sử dụng sân thượng tầng hai.\n\nNhà thầu ước tính việc đi dây sẽ mất bốn ngày làm việc. Quyền sử dụng phòng nghỉ bình thường dự kiến sẽ khôi phục vào sáng thứ Sáu. Để giảm thiểu tối đa tiếng ồn gián đoạn, việc khoan đục ồn ào chỉ được giới hạn sau 6 giờ chiều.\n\nChúng tôi trân trọng sự kiên nhẫn của các bạn khi chúng tôi hiện đại hóa các tiện ích không gian làm việc chung. Trong thời gian chờ đợi, vui lòng gửi mọi thắc mắc khẩn cấp về an toàn cho ông Park qua máy nhánh 204.`
      }
    ],
    question: 'Choose the best sentence to insert at blank [6602]:',
    questionVi: 'Chọn câu phù hợp nhất để chèn vào chỗ trống [6602]:',
    options: [
      'The outdoor parking garage is currently full.',
      'Normal lounge access is expected to resume on Friday morning.',
      'All vending machines accept credit cards only.',
      'Mr. Park recently transferred from the Seattle branch.'
    ],
    optionsVi: [
      'Bãi đỗ xe ngoài trời hiện đã đầy chỗ.',
      'Việc sử dụng phòng nghỉ bình thường dự kiến sẽ khôi phục vào sáng thứ Sáu.',
      'Mọi máy bán hàng tự động chỉ chấp nhận thẻ tín dụng.',
      'Ông Park mới chuyển công tác từ chi nhánh Seattle.'
    ],
    optionExplanations: [
      'Lạc đề: Bãi đỗ xe không liên quan thời gian sửa điện 4 ngày.',
      'Chính xác: Bắt đầu sửa từ thứ Hai (May 12) + mất 4 ngày làm việc (T2, T3, T4, T5) → Sáng thứ Sáu mở cửa lại bình thường.',
      'Lạc đề: Máy bán hàng tự động không liên quan tiến độ thi công.',
      'Lạc mạch văn: Quá khứ công tác của ông Park không ăn nhập đoạn tiến độ.'
    ],
    correctAnswer: 1,
    quickRule3s: 'Đọc câu ngay trước ("Monday May 12... take four business days") → Tính nhẩm Thứ Hai + 4 ngày = Thứ Sáu mở lại!',
    explanationVi: 'Câu trước nói bắt đầu từ thứ Hai và kéo dài 4 ngày làm việc → Câu nối hợp logic nhất là thông báo thứ Sáu phòng nghỉ sẽ mở cửa trở lại bình thường.',
    evidenceQuote: 'take four business days. Normal lounge access is expected to resume on Friday morning.',
    trapType: 'inference_error'
  },
  {
    id: 6603,
    part: 6,
    tier: 2,
    groupId: 'drill_p6_g1',
    passages: [
      {
        label: 'Internal Memo — Office Relocation',
        docType: 'memo',
        headerMeta: 'To: All Personnel | From: Facilities Management | Subject: East Wing Renovation',
        body: `Beginning next Monday, May 12, the third-floor lounge will undergo scheduled electrical upgrades. [6601]______, employees who normally take lunch breaks in that area are encouraged to use the second-floor terrace.\n\nThe contractors estimate that wiring work will take four business days. [6602]______. To keep noise disruptions to a minimum, noisy drilling will be restricted strictly to hours after 6:00 P.M.\n\nWe appreciate your patience as we [6603]______ our shared workspace amenities. [6604]______, please direct any urgent safety inquiries to Mr. Park at extension 204.`,
        bodyVi: `Bắt đầu từ thứ Hai tuần tới, ngày 12 tháng 5, phòng nghỉ tầng ba sẽ tiến hành nâng cấp hệ thống điện theo kế hoạch. Do đó, các nhân viên thường nghỉ trưa tại khu vực đó được khuyến khích sử dụng sân thượng tầng hai.\n\nNhà thầu ước tính việc đi dây sẽ mất bốn ngày làm việc. Quyền sử dụng phòng nghỉ bình thường dự kiến sẽ khôi phục vào sáng thứ Sáu. Để giảm thiểu tối đa tiếng ồn gián đoạn, việc khoan đục ồn ào chỉ được giới hạn sau 6 giờ chiều.\n\nChúng tôi trân trọng sự kiên nhẫn của các bạn khi chúng tôi hiện đại hóa các tiện ích không gian làm việc chung. Trong thời gian chờ đợi, vui lòng gửi mọi thắc mắc khẩn cấp về an toàn cho ông Park qua máy nhánh 204.`
      }
    ],
    question: 'Select the best verb to complete blank [6603]:',
    questionVi: 'Chọn dạng động từ đúng điền vào chỗ trống [6603]:',
    options: ['modernize', 'modernizing', 'modernization', 'modern'],
    optionsVi: [
      'hiện đại hóa (động từ chính chia thì)',
      'đang hiện đại hóa (V-ing thiếu to be)',
      'sự hiện đại hóa (danh từ)',
      'hiện đại (tính từ)'
    ],
    optionExplanations: [
      'Chính xác: Mệnh đề "as we [___] our shared workspace amenities" cần một Động từ chia theo chủ ngữ "we" mang nghĩa hiện đại hóa.',
      'Sai ngữ pháp: Thiếu động từ to be ("are modernizing") nên không làm vị ngữ.',
      'Sai từ loại: Phía trước đã có Chủ ngữ "we", không thể ghép Danh từ trực tiếp thiếu động từ.',
      'Sai từ loại: Tính từ không nối Chủ ngữ "we" với Tân ngữ "amenities".'
    ],
    correctAnswer: 0,
    quickRule3s: 'Sau Chủ ngữ "we" cần Động từ chính chia thì hiện tại đơn: modernize!',
    explanationVi: 'Cụm "as we [V] our shared workspace amenities" cần một ngoại động từ chia ở hiện tại để nhận tân ngữ "amenities".',
    evidenceQuote: 'as we modernize our shared workspace amenities',
    trapType: 'word_form'
  },
  {
    id: 6604,
    part: 6,
    tier: 3,
    groupId: 'drill_p6_g1',
    passages: [
      {
        label: 'Internal Memo — Office Relocation',
        docType: 'memo',
        headerMeta: 'To: All Personnel | From: Facilities Management | Subject: East Wing Renovation',
        body: `Beginning next Monday, May 12, the third-floor lounge will undergo scheduled electrical upgrades. [6601]______, employees who normally take lunch breaks in that area are encouraged to use the second-floor terrace.\n\nThe contractors estimate that wiring work will take four business days. [6602]______. To keep noise disruptions to a minimum, noisy drilling will be restricted strictly to hours after 6:00 P.M.\n\nWe appreciate your patience as we [6603]______ our shared workspace amenities. [6604]______, please direct any urgent safety inquiries to Mr. Park at extension 204.`,
        bodyVi: `Bắt đầu từ thứ Hai tuần tới, ngày 12 tháng 5, phòng nghỉ tầng ba sẽ tiến hành nâng cấp hệ thống điện theo kế hoạch. Do đó, các nhân viên thường nghỉ trưa tại khu vực đó được khuyến khích sử dụng sân thượng tầng hai.\n\nNhà thầu ước tính việc đi dây sẽ mất bốn ngày làm việc. Quyền sử dụng phòng nghỉ bình thường dự kiến sẽ khôi phục vào sáng thứ Sáu. Để giảm thiểu tối đa tiếng ồn gián đoạn, việc khoan đục ồn ào chỉ được giới hạn sau 6 giờ chiều.\n\nChúng tôi trân trọng sự kiên nhẫn của các bạn khi chúng tôi hiện đại hóa các tiện ích không gian làm việc chung. Trong thời gian chờ đợi, vui lòng gửi mọi thắc mắc khẩn cấp về an toàn cho ông Park qua máy nhánh 204.`
      }
    ],
    question: 'Select the best transitional phrase for blank [6604]:',
    questionVi: 'Chọn cụm từ chuyển tiếp phù hợp nhất điền vào chỗ trống [6604]:',
    options: ['In the meantime', 'By contrast', 'For example', 'As a result'],
    optionsVi: [
      'Trong thời gian chờ đợi',
      'Trái lại / Ngược lại',
      'Ví dụ như',
      'Do đó / Kết quả là'
    ],
    optionExplanations: [
      'Chính xác: "Trong thời gian chờ hoàn tất nâng cấp, mọi câu hỏi khẩn về an toàn xin liên hệ ông Park".',
      'Sai logic: Không có hai vế đối lập nhau.',
      'Sai nghĩa: Không phải đang nêu ví dụ minh họa.',
      'Sai quan hệ: Việc gửi câu hỏi an toàn không phải là kết quả trực tiếp của lời cảm ơn.'
    ],
    correctAnswer: 0,
    quickRule3s: 'Đoạn kết email thông báo sửa chữa: "Trong thời gian chờ đợi (In the meantime), mọi thắc mắc vui lòng liên hệ...".',
    explanationVi: '"In the meantime" mang nghĩa "trong khoảng thời gian tạm thời đó", cực kỳ chuẩn xác trong memo thông báo bảo trì.',
    evidenceQuote: 'In the meantime, please direct any urgent safety inquiries to Mr. Park',
    trapType: 'vocab_meaning'
  },

  // ==================== PART 7: READING COMPREHENSION (SINGLE + DOUBLE + TRIPLE) ====================
  {
    id: 6701,
    part: 7,
    tier: 3,
    groupId: 'drill_p7_single',
    passages: [
      {
        label: 'Public Notice — Oakridge Municipal Library',
        docType: 'notice',
        headerMeta: 'Oakridge Municipal Library • Membership Policy Update',
        body: `Effective July 1, Oakridge Municipal Library is introducing an extended borrowing period for digital audiobooks and e-books. Patrons may now keep digital titles for 21 days instead of the previous 14-day limit. Unlike printed volumes, digital loans automatically expire on the due date, ensuring patrons will never incur late fines.\n\nAdditionally, our main reading hall on the second floor will close at 6:00 P.M. every Wednesday during July so volunteers can install high-efficiency LED lighting fixtures. During those evening hours, study rooms on the ground floor will remain accessible until our regular 9:00 P.M. closing time.`,
        bodyVi: `Có hiệu lực từ ngày 1 tháng 7, Thư viện Thành phố Oakridge triển khai gia hạn thời gian mượn cho sách nói kỹ thuật số và sách điện tử. Bạn đọc giờ đây có thể giữ các đầu sách số trong 21 ngày thay vì giới hạn 14 ngày trước đây. Khác với sách in, sách mượn điện tử tự động hết hạn vào đúng ngày đáo hạn, đảm bảo bạn đọc không bao giờ bị phạt trễ hạn.\n\nNgoài ra, phòng đọc chính ở tầng hai sẽ đóng cửa lúc 6 giờ chiều mỗi thứ Tư trong suốt tháng 7 để tình nguyện viên lắp đặt hệ thống đèn LED tiết kiệm điện. Trong khung giờ tối đó, các phòng tự học ở tầng trệt vẫn mở cửa phục vụ đến 9 giờ tối như thường lệ.`
      }
    ],
    question: 'What policy change takes effect on July 1?',
    questionVi: 'Thay đổi chính sách nào bắt đầu có hiệu lực vào ngày 1 tháng 7?',
    options: [
      'Late fines for printed books will be eliminated.',
      'Digital items can be borrowed for a longer duration.',
      'Volunteers will manage the book checkout desk.',
      'The entire building will close at 6:00 P.M. daily.'
    ],
    optionsVi: [
      'Tiền phạt trễ hạn đối với sách in sẽ được xóa bỏ.',
      'Các tài liệu kỹ thuật số có thể được mượn lâu hơn.',
      'Tình nguyện viên sẽ trực tiếp quản lý quầy mượn sách.',
      'Toàn bộ tòa nhà sẽ đóng cửa lúc 6 giờ tối hằng ngày.'
    ],
    optionExplanations: [
      'Bẫy đánh tráo đối tượng ("Unlike printed volumes"): Chỉ sách điện tử không bị phạt trễ hạn, không phải sách in.',
      'Chính xác: "extended borrowing period for digital audiobooks (21 days instead of 14)" = "Digital items can be borrowed for a longer duration".',
      'Sai thông tin: Tình nguyện viên chỉ đến lắp đèn LED, không quản lý quầy mượn.',
      'Sai phạm vi & ngày: Chỉ phòng đọc tầng 2 đóng lúc 6 giờ vào tối Thứ Tư trong tháng 7.'
    ],
    correctAnswer: 1,
    quickRule3s: 'Paraphrase: "extended borrowing period for digital audiobooks (21 days instead of 14)" ↔ "borrowed for a longer duration".',
    explanationVi: 'Thông báo nêu rõ từ 1/7 bạn đọc được mượn sách điện tử/sách nói 21 ngày thay vì 14 ngày trước đây.',
    evidenceQuote: 'introducing an extended borrowing period for digital audiobooks and e-books',
    paraphraseNote: 'extended borrowing period ↔ borrowed for a longer duration',
    trapType: 'paraphrase_miss'
  },
  {
    id: 6702,
    part: 7,
    tier: 3,
    groupId: 'drill_p7_single',
    passages: [
      {
        label: 'Public Notice — Oakridge Municipal Library',
        docType: 'notice',
        headerMeta: 'Oakridge Municipal Library • Membership Policy Update',
        body: `Effective July 1, Oakridge Municipal Library is introducing an extended borrowing period for digital audiobooks and e-books. Patrons may now keep digital titles for 21 days instead of the previous 14-day limit. Unlike printed volumes, digital loans automatically expire on the due date, ensuring patrons will never incur late fines.\n\nAdditionally, our main reading hall on the second floor will close at 6:00 P.M. every Wednesday during July so volunteers can install high-efficiency LED lighting fixtures. During those evening hours, study rooms on the ground floor will remain accessible until our regular 9:00 P.M. closing time.`,
        bodyVi: `Có hiệu lực từ ngày 1 tháng 7, Thư viện Thành phố Oakridge triển khai gia hạn thời gian mượn cho sách nói kỹ thuật số và sách điện tử. Bạn đọc giờ đây có thể giữ các đầu sách số trong 21 ngày thay vì giới hạn 14 ngày trước đây. Khác với sách in, sách mượn điện tử tự động hết hạn vào đúng ngày đáo hạn, đảm bảo bạn đọc không bao giờ bị phạt trễ hạn.\n\nNgoài ra, phòng đọc chính ở tầng hai sẽ đóng cửa lúc 6 giờ chiều mỗi thứ Tư trong suốt tháng 7 để tình nguyện viên lắp đặt hệ thống đèn LED tiết kiệm điện. Trong khung giờ tối đó, các phòng tự học ở tầng trệt vẫn mở cửa phục vụ đến 9 giờ tối như thường lệ.`
      }
    ],
    question: 'Where can visitors study on Wednesday evenings in July?',
    questionVi: 'Khách tham quan có thể ngồi học ở đâu vào các buổi tối thứ Tư trong tháng 7?',
    options: [
      'In the second-floor reading hall',
      'On the ground floor',
      'In the digital archive basement',
      'Outside on the library courtyard'
    ],
    optionsVi: [
      'Tại phòng đọc tầng hai',
      'Tại tầng trệt',
      'Trong tầng hầm lưu trữ số',
      'Ngoài sân thư viện'
    ],
    optionExplanations: [
      'Trái thông tin: Phòng đọc tầng hai đóng cửa lúc 6 giờ tối thứ Tư để lắp đèn.',
      'Chính xác: Câu cuối ghi rõ "study rooms on the ground floor will remain accessible until 9:00 P.M.".',
      'Không có trong bài: Không nhắc tầng hầm lưu trữ.',
      'Không có trong bài: Không nhắc khu vực sân ngoài trời.'
    ],
    correctAnswer: 1,
    quickRule3s: 'Quét từ khóa "Wednesday evenings in July" → Đọc câu cuối đoạn 2: "study rooms on the ground floor"!',
    explanationVi: 'Phòng đọc tầng 2 đóng lúc 6 giờ tối thứ Tư để lắp đèn LED, nhưng các phòng học tầng trệt vẫn mở tới 9 giờ tối.',
    evidenceQuote: 'study rooms on the ground floor will remain accessible until our regular 9:00 P.M. closing time',
    trapType: 'inference_error'
  },
  // Double Passage: Email + Order Invoice (Tier 4)
  {
    id: 6703,
    part: 7,
    tier: 4,
    groupId: 'drill_p7_double',
    passages: [
      {
        label: 'Document 1: E-mail',
        docType: 'email',
        headerMeta: 'From: Hannah Brooks <hbrooks@horizonmedia.com> | To: Support <orders@printcraft.com> | Date: Oct 4',
        body: `Hello PrintCraft Team,\n\nWe just unpacked Order #PC-912 for our upcoming product showcase. While the vinyl display banners look vibrant, we noticed two issues: first, we received 50 glossy brochures instead of the 200 listed on our purchase order. Second, the portable brochure stands were accidentally left out of the box entirely.\n\nSince our trade show opens in Chicago on October 9, could you rush the missing stands and remaining brochures via overnight courier? Please send an updated delivery tracking link once dispatched.`,
        bodyVi: `Xin chào đội ngũ PrintCraft,\n\nChúng tôi vừa mở kiện Đơn hàng #PC-912 cho buổi trưng bày sản phẩm sắp tới. Tuy các băng rôn nhựa vinyl trông rất rực rỡ, chúng tôi nhận thấy hai vấn đề: thứ nhất, chúng tôi chỉ nhận được 50 tờ rơi bóng thay vì 200 tờ như trên đơn đặt hàng. Thứ hai, các kệ dựng tờ rơi di động hoàn toàn không có trong thùng hàng.\n\nVì hội chợ của chúng tôi khai mạc tại Chicago vào ngày 9 tháng 10, các bạn có thể chuyển phát nhanh qua đêm số kệ còn thiếu và số tờ rơi còn lại không? Xin hãy gửi link theo dõi vận đơn mới ngay khi xuất kho.`
      },
      {
        label: 'Document 2: Order Invoice #PC-912',
        docType: 'invoice',
        headerMeta: 'PrintCraft Custom Printing • Invoice #PC-912 • Ship Date: Oct 1',
        body: `Item 1: Retractable Vinyl Banner (Qty: 4) — $320.00 [Packed]\nItem 2: Tri-fold Glossy Brochure (Qty: 200) — $140.00 [Packed]\nItem 3: Aluminum Brochure Stand (Qty: 2) — $90.00 [Backordered — Restock Oct 6]\nShipping Method: Standard Ground ($25.00)\nTotal Charged: $575.00`,
        bodyVi: `Mục 1: Băng rôn cuốn Vinyl (SL: 4) — $320.00 [Đã đóng gói]\nMục 2: Tờ rơi bóng gấp ba (SL: 200) — $140.00 [Đã đóng gói]\nMục 3: Kệ tờ rơi bằng nhôm (SL: 2) — $90.00 [Hết hàng chờ nhập — Có hàng lại 6/10]\nHình thức vận chuyển: Tiêu chuẩn đường bộ ($25.00)\nTổng thanh toán: $575.00`
      }
    ],
    question: 'Why did the portable stands fail to arrive in Order #PC-912?',
    questionVi: 'Tại sao các giá đỡ tờ rơi di động lại không tới trong Đơn hàng #PC-912?',
    options: [
      'Horizon Media forgot to pay the invoice.',
      'The manufacturer ran out of stock at the time of shipping.',
      'They were delivered to the Chicago venue by mistake.',
      'Standard ground couriers do not carry aluminum items.'
    ],
    optionsVi: [
      'Horizon Media đã quên thanh toán hóa đơn.',
      'Nhà cung cấp đã hết hàng tại thời điểm gửi đi.',
      'Chúng bị giao nhầm thẳng tới địa điểm triển lãm ở Chicago.',
      'Chuyển phát đường bộ tiêu chuẩn không nhận chở đồ nhôm.'
    ],
    optionExplanations: [
      'Trái thông tin: Hóa đơn ghi "Total Charged: $575.00" (đã thu tiền xong).',
      'Chính xác: Hóa đơn mục Item 3 chú thích "[Backordered — Restock Oct 6]", nghĩa là đang hết hàng tại kho lúc xuất đơn ngày 1/10.',
      'Không có chi tiết này trong cả 2 tài liệu.',
      'Suy diễn vô căn cứ.'
    ],
    correctAnswer: 1,
    quickRule3s: 'Đọc chéo 2 văn bản! Email phàn nàn thiếu kệ đứng → Tra Hóa đơn Item 3 thấy chữ [Backordered] = Hết hàng tạm thời!',
    explanationVi: 'Trên hóa đơn mục Item 3 ghi "[Backordered — Restock Oct 6]", nghĩa là mặt hàng tạm hết hàng trong kho khi gửi đi ngày 1/10.',
    evidenceQuote: 'Item 3: Aluminum Brochure Stand (Qty: 2) — $90.00 [Backordered — Restock Oct 6]',
    paraphraseNote: 'backordered ↔ ran out of stock at the time of shipping',
    trapType: 'paraphrase_miss'
  },
  {
    id: 6704,
    part: 7,
    tier: 4,
    groupId: 'drill_p7_double',
    passages: [
      {
        label: 'Document 1: E-mail',
        docType: 'email',
        headerMeta: 'From: Hannah Brooks <hbrooks@horizonmedia.com> | To: Support <orders@printcraft.com> | Date: Oct 4',
        body: `Hello PrintCraft Team,\n\nWe just unpacked Order #PC-912 for our upcoming product showcase. While the vinyl display banners look vibrant, we noticed two issues: first, we received 50 glossy brochures instead of the 200 listed on our purchase order. Second, the portable brochure stands were accidentally left out of the box entirely.\n\nSince our trade show opens in Chicago on October 9, could you rush the missing stands and remaining brochures via overnight courier? Please send an updated delivery tracking link once dispatched.`,
        bodyVi: `Xin chào đội ngũ PrintCraft,\n\nChúng tôi vừa mở kiện Đơn hàng #PC-912 cho buổi trưng bày sản phẩm sắp tới. Tuy các băng rôn nhựa vinyl trông rất rực rỡ, chúng tôi nhận thấy hai vấn đề: thứ nhất, chúng tôi chỉ nhận được 50 tờ rơi bóng thay vì 200 tờ như trên đơn đặt hàng. Thứ hai, các kệ dựng tờ rơi di động hoàn toàn không có trong thùng hàng.\n\nVì hội chợ của chúng tôi khai mạc tại Chicago vào ngày 9 tháng 10, các bạn có thể chuyển phát nhanh qua đêm số kệ còn thiếu và số tờ rơi còn lại không? Xin hãy gửi link theo dõi vận đơn mới ngay khi xuất kho.`
      },
      {
        label: 'Document 2: Order Invoice #PC-912',
        docType: 'invoice',
        headerMeta: 'PrintCraft Custom Printing • Invoice #PC-912 • Ship Date: Oct 1',
        body: `Item 1: Retractable Vinyl Banner (Qty: 4) — $320.00 [Packed]\nItem 2: Tri-fold Glossy Brochure (Qty: 200) — $140.00 [Packed]\nItem 3: Aluminum Brochure Stand (Qty: 2) — $90.00 [Backordered — Restock Oct 6]\nShipping Method: Standard Ground ($25.00)\nTotal Charged: $575.00`,
        bodyVi: `Mục 1: Băng rôn cuốn Vinyl (SL: 4) — $320.00 [Đã đóng gói]\nMục 2: Tờ rơi bóng gấp ba (SL: 200) — $140.00 [Đã đóng gói]\nMục 3: Kệ tờ rơi bằng nhôm (SL: 2) — $90.00 [Hết hàng chờ nhập — Có hàng lại 6/10]\nHình thức vận chuyển: Tiêu chuẩn đường bộ ($25.00)\nTổng thanh toán: $575.00`
      }
    ],
    question: 'How many brochures does PrintCraft still owe Horizon Media?',
    questionVi: 'PrintCraft vẫn còn nợ Horizon Media bao nhiêu cuốn tờ rơi?',
    options: ['50', '100', '150', '200'],
    optionsVi: ['50 cuốn (số ĐÃ nhận)', '100 cuốn', '150 cuốn (số CÒN THIẾU)', '200 cuốn (tổng đơn đặt)'],
    optionExplanations: [
      'Bẫy đọc nhầm con số: 50 là số lượng khách hàng ĐÃ nhận được, không phải số còn nợ.',
      'Tính sai phép trừ.',
      'Chính xác: Đã đặt & thanh toán 200 cuốn (trên hóa đơn) trừ 50 cuốn đã giao trong thùng (theo email) = còn nợ 150 cuốn.',
      'Bẫy đọc số gốc: 200 là tổng số lượng đặt ban đầu.'
    ],
    correctAnswer: 2,
    quickRule3s: 'Câu hỏi tính toán đối chiếu 2 đoạn: Đặt 200 (Invoice) - Đã nhận 50 (Email) = Còn thiếu 150!',
    explanationVi: 'Hóa đơn ghi đã đặt 200 cuốn brochures, email nói chỉ nhận được 50 cuốn → PrintCraft còn thiếu 150 cuốn.',
    evidenceQuote: 'received 50 glossy brochures instead of the 200 listed',
    trapType: 'inference_error'
  },
  // Triple Passage (Tier 5: 850-990)
  {
    id: 6705,
    part: 7,
    tier: 5,
    groupId: 'drill_p7_triple',
    passages: [
      {
        label: 'Document 1: Company Newsletter',
        docType: 'article',
        headerMeta: 'Crestline Architecture Quarterly',
        body: `Crestline Architecture is proud to expand its Green Design Grant program. Each employee who earns a certified Sustainable Building Credential may apply for tuition reimbursement up to $1,200. Completed reimbursement forms must be submitted to Finance within 45 calendar days of passing the certification exam.`,
        bodyVi: `Công ty Kiến trúc Crestline tự hào mở rộng chương trình Tài trợ Thiết kế Xanh. Mỗi nhân viên đạt Chứng chỉ Công trình Bền vững có thể nộp đơn xin hoàn học phí tối đa $1,200. Biểu mẫu hoàn phí hoàn chỉnh phải nộp về Phòng Tài chính trong vòng 45 ngày lịch kể từ khi thi đậu.`
      },
      {
        label: 'Document 2: Internal Chat Thread',
        docType: 'chat',
        headerMeta: 'Design Team Channel • Nov 18',
        body: `Elena (10:02 AM): Great news—I finally passed the Sustainable Building exam this morning! Time to celebrate!\nMarcus (10:05 AM): Congrats Elena! Don't forget to send your exam receipt to Carlos before the holiday closure.\nElena (10:07 AM): Wait, I thought Linda handles tuition grants? Let me check the portal directory.`,
        bodyVi: `Elena (10:02 SA): Tin vui — sáng nay mình thi đậu Chứng chỉ Công trình Bền vững rồi! Ăn mừng thôi!\nMarcus (10:05 SA): Chúc mừng Elena! Đừng quên gửi biên lai thi cho Carlos trước kỳ nghỉ lễ nhé.\nElena (10:07 SA): Khoan, mình tưởng Linda lo mảng trợ cấp học phí chứ? Để mình tra danh bạ cổng nội bộ.`
      },
      {
        label: 'Document 3: Finance Department Staff Directory',
        docType: 'schedule',
        headerMeta: 'Crestline Finance Portal',
        body: `• Linda Nguyen — Payroll & Overtime Adjustments (Ext. 301)\n• Carlos Alvarez — Grants, Reimbursements & Travel Vouchers (Ext. 304)\n• Priya Nair — Client Invoicing & Vendor Contracts (Ext. 308)\nNote: Finance offices will close Dec 24 – Jan 2.`,
        bodyVi: `• Linda Nguyen — Bảng lương & Điều chỉnh tăng ca (Máy nhánh 301)\n• Carlos Alvarez — Tài trợ học phí, Hoàn chi phí & Phiếu công tác (Máy nhánh 304)\n• Priya Nair — Xuất hóa đơn khách hàng & Hợp đồng nhà cung cấp (Máy nhánh 308)\nLưu ý: Phòng Tài chính nghỉ lễ từ 24/12 – 2/1.`
      }
    ],
    question: 'To whom should Elena submit her certification reimbursement form?',
    questionVi: 'Elena nên nộp mẫu đơn hoàn phí chứng chỉ cho ai?',
    options: ['Marcus', 'Linda Nguyen', 'Carlos Alvarez', 'Priya Nair'],
    optionsVi: [
      'Marcus (đồng nghiệp báo tin trên nhóm chat)',
      'Linda Nguyen (phụ trách Bảng lương & Tăng ca)',
      'Carlos Alvarez (phụ trách Tài trợ & Hoàn chi phí)',
      'Priya Nair (phụ trách Hóa đơn khách hàng & Hợp đồng)'
    ],
    optionExplanations: [
      'Sai vai trò: Marcus là đồng nghiệp ở nhóm Design Team nhắc Elena, không thuộc Phòng Tài chính.',
      'Bẫy hiểu nhầm trong Chat (Elena nói "I thought Linda..."): Danh bạ Doc 3 xác nhận Linda chỉ lo Payroll (Lương).',
      'Chính xác: Danh bạ Doc 3 ghi Carlos Alvarez phụ trách "Grants, Reimbursements" khớp với Doc 1.',
      'Sai chuyên trách: Priya Nair xử lý hóa đơn khách và hợp đồng nhà cung cấp.'
    ],
    correctAnswer: 2,
    quickRule3s: 'Đoạn văn ba (Triple Passage): Nối "tuition reimbursement" (Doc 1) → Chat hỏi ai xử lý (Doc 2) → Danh bạ Finance (Doc 3: Carlos Alvarez)!',
    explanationVi: 'Trong danh bạ nhân sự Phòng Tài chính (Doc 3), Carlos Alvarez là người phụ trách Grants & Reimbursements, xác nhận lời khuyên của Marcus ở Doc 2 là chính xác.',
    evidenceQuote: 'Carlos Alvarez — Grants, Reimbursements & Travel Vouchers',
    trapType: 'inference_error'
  },
  {
    id: 6706,
    part: 7,
    tier: 5,
    groupId: 'drill_p7_triple',
    passages: [
      {
        label: 'Document 1: Company Newsletter',
        docType: 'article',
        headerMeta: 'Crestline Architecture Quarterly',
        body: `Crestline Architecture is proud to expand its Green Design Grant program. Each employee who earns a certified Sustainable Building Credential may apply for tuition reimbursement up to $1,200. Completed reimbursement forms must be submitted to Finance within 45 calendar days of passing the certification exam.`,
        bodyVi: `Công ty Kiến trúc Crestline tự hào mở rộng chương trình Tài trợ Thiết kế Xanh. Mỗi nhân viên đạt Chứng chỉ Công trình Bền vững có thể nộp đơn xin hoàn học phí tối đa $1,200. Biểu mẫu hoàn phí hoàn chỉnh phải nộp về Phòng Tài chính trong vòng 45 ngày lịch kể từ khi thi đậu.`
      },
      {
        label: 'Document 2: Internal Chat Thread',
        docType: 'chat',
        headerMeta: 'Design Team Channel • Nov 18',
        body: `Elena (10:02 AM): Great news—I finally passed the Sustainable Building exam this morning! Time to celebrate!\nMarcus (10:05 AM): Congrats Elena! Don't forget to send your exam receipt to Carlos before the holiday closure.\nElena (10:07 AM): Wait, I thought Linda handles tuition grants? Let me check the portal directory.`,
        bodyVi: `Elena (10:02 SA): Tin vui — sáng nay mình thi đậu Chứng chỉ Công trình Bền vững rồi! Ăn mừng thôi!\nMarcus (10:05 SA): Chúc mừng Elena! Đừng quên gửi biên lai thi cho Carlos trước kỳ nghỉ lễ nhé.\nElena (10:07 SA): Khoan, mình tưởng Linda lo mảng trợ cấp học phí chứ? Để mình tra danh bạ cổng nội bộ.`
      },
      {
        label: 'Document 3: Finance Department Staff Directory',
        docType: 'schedule',
        headerMeta: 'Crestline Finance Portal',
        body: `• Linda Nguyen — Payroll & Overtime Adjustments (Ext. 301)\n• Carlos Alvarez — Grants, Reimbursements & Travel Vouchers (Ext. 304)\n• Priya Nair — Client Invoicing & Vendor Contracts (Ext. 308)\nNote: Finance offices will close Dec 24 – Jan 2.`,
        bodyVi: `• Linda Nguyen — Bảng lương & Điều chỉnh tăng ca (Máy nhánh 301)\n• Carlos Alvarez — Tài trợ học phí, Hoàn chi phí & Phiếu công tác (Máy nhánh 304)\n• Priya Nair — Xuất hóa đơn khách hàng & Hợp đồng nhà cung cấp (Máy nhánh 308)\nLưu ý: Phòng Tài chính nghỉ lễ từ 24/12 – 2/1.`
      }
    ],
    question: 'What is the latest day Elena can submit her paperwork according to company policy?',
    questionVi: 'Theo chính sách công ty, hạn chót muộn nhất Elena được nộp hồ sơ là khi nào?',
    options: [
      'Within 30 days of Dec 24',
      'Within 45 calendar days after Nov 18',
      'On Jan 15 regardless of exam date',
      'Before Nov 30 only'
    ],
    optionsVi: [
      'Trong vòng 30 ngày kể từ ngày 24/12',
      'Trong vòng 45 ngày lịch sau ngày 18/11',
      'Vào ngày 15 tháng 1 bất kể ngày thi',
      'Chỉ trước ngày 30 tháng 11'
    ],
    optionExplanations: [
      'Sai số ngày & mốc: Không có quy định 30 ngày từ 24/12.',
      'Chính xác: Ghép Doc 1 ("within 45 calendar days of passing") + Doc 2 (ngày chat báo thi đậu sáng nay là "Nov 18").',
      'Sai quy định: Chính sách tính theo ngày thi đậu chứ không cố định Jan 15.',
      'Sai thời hạn: 45 ngày sau 18/11 kéo dài sang đầu tháng 1 năm sau.'
    ],
    correctAnswer: 1,
    quickRule3s: 'Đọc Doc 1 ("45 calendar days of passing") + Doc 2 (ngày thi đậu là Nov 18)!',
    explanationVi: 'Elena báo vừa thi đậu sáng 18/11 ("this morning" trên chat ngày Nov 18). Chính sách công ty cho phép nộp trong vòng 45 ngày lịch kể từ ngày đậu.',
    evidenceQuote: 'within 45 calendar days of passing the certification exam + Nov 18',
    trapType: 'inference_error'
  }
];
