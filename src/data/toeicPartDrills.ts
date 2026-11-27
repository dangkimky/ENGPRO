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
    question: 'Select the statement that best describes what you see in the picture.',
    options: [
      '(A) A woman is pointing toward a presentation board.',
      '(B) The employees are packing cardboard boxes.',
      '(C) All chairs around the table are empty.',
      '(D) Someone is erasing the whiteboard.'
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
    question: 'Select the statement that best describes what you see in the picture.',
    options: [
      '(A) A worker is wearing a safety helmet near shelving units.',
      '(B) Cargo boxes are being loaded onto an airplane.',
      '(C) A forklift driver is sitting inside the cab.',
      '(D) Shelves have been completely cleared of merchandise.'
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
    question: 'Select the statement that best describes what you see in the picture.',
    options: [
      '(A) Waiters are clearing plates from the counter.',
      '(B) Outdoor umbrellas have been set up over patio tables.',
      '(C) Customers are lining up inside the cafe.',
      '(D) A musician is performing on the sidewalk.'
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
    question: 'Select the statement that best describes what you see in the picture.',
    options: [
      '(A) Two workers are reviewing a document together.',
      '(B) A technician is climbing up a wooden ladder.',
      '(C) Heavy machinery is being washed by crew members.',
      '(D) Paint cans are stacked along the rooftop.'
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
    question: 'Select the statement that best describes what you see in the picture.',
    options: [
      '(A) A traveler is standing on the platform beside a suitcase.',
      '(B) Conductors are collecting tickets at the entrance.',
      '(C) Passengers are boarding the train in a line.',
      '(D) Luggage is being unloaded from a bus.'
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
    question: 'Select the statement that best describes what you see in the picture.',
    options: [
      '(A) A speaker is standing behind a lectern facing an audience.',
      '(B) Audience members are taking notes on laptops.',
      '(C) The projection screen is being lowered from the ceiling.',
      '(D) Chairs are stacked against the back wall.'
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
    question: 'Select the statement that best describes what you see in the picture.',
    options: [
      '(A) A researcher in a white coat is adjusting laboratory equipment.',
      '(B) Glass bottles are being boxed for shipment.',
      '(C) Two technicians are shaking hands across a counter.',
      '(D) Protective curtains have been drawn shut.'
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
    question: 'Select the statement that best describes what you see in the picture.',
    options: [
      '(A) Pots are suspended above a kitchen counter.',
      '(B) Customers are placing orders at the register.',
      '(C) A chef is wiping down the refrigerator door.',
      '(D) Fresh vegetables are piled on a wooden cart.'
    ],
    correctAnswer: 0,
    quickRule3s: 'Từ vựng Band 750+ Part 1: "suspended above" = "hanging above" (được treo lơ lửng phía trên).',
    explanationVi: 'Các chiếc chảo/nồi đang được treo trên thanh ngang phía trên quầy bếp inox nơi đầu bếp đứng.',
    evidenceQuote: 'Pots are suspended above a kitchen counter.',
    paraphraseNote: 'are suspended = are hanging',
    trapType: 'vocab_meaning'
  },

  // ==================== PART 2: QUESTION-RESPONSE (IDs 6201-6210) ====================
  {
    id: 6201,
    part: 2,
    tier: 1,
    accent: 'US',
    audioScript: 'Where will the annual sales conference take place this year? (A) On the third Thursday of October. (B) At the Harbor Grand Hotel downtown. (C) Yes, the sales targets were met.',
    question: 'Where will the annual sales conference take place this year?',
    options: [
      '(A) On the third Thursday of October.',
      '(B) At the Harbor Grand Hotel downtown.',
      '(C) Yes, the sales targets were met.'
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
    question: 'Who is responsible for updating the client database?',
    options: [
      '(A) Check with Ms. Lin in IT support.',
      '(B) Next Tuesday morning at ten.',
      '(C) Yes, the data is accurate.'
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
    question: 'Have you already booked a flight to Chicago?',
    options: [
      '(A) The flight attendant was polite.',
      '(B) Actually, I am taking the train instead.',
      '(C) Yes, every Wednesday.'
    ],
    correctAnswer: 1,
    quickRule3s: 'Bẫy lặp âm "flight" ở (A). Câu trả lời gián tiếp "Actually, I am taking the train instead" phủ định khéo!',
    explanationVi: 'Người hỏi hỏi đã đặt vé máy bay chưa; người trả lời đáp gián tiếp rằng họ sẽ đi tàu hỏa thay thế. (A) lặp lại "flight", (C) sai thì với câu hỏi "already booked".',
    evidenceQuote: 'Actually, I am taking the train instead.',
    trapType: 'indirect_response'
  },
  {
    id: 6204,
    part: 2,
    tier: 3,
    accent: 'AU',
    audioScript: 'Why was the shipment delayed at customs? (A) Because some export forms were missing. (B) They shipped it yesterday afternoon. (C) Around three hundred dollars.',
    question: 'Why was the shipment delayed at customs?',
    options: [
      '(A) Because some export forms were missing.',
      '(B) They shipped it yesterday afternoon.',
      '(C) Around three hundred dollars.'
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
    question: 'Could you review my budget draft before noon?',
    options: [
      '(A) Sorry, my morning schedule is completely packed.',
      '(B) The draft was from the open window.',
      '(C) On the second shelf.'
    ],
    correctAnswer: 0,
    quickRule3s: 'Từ chối lịch sự câu nhờ vả ("Could you...") bằng lý do bận ("morning schedule is packed"). Bẫy (B) đồng âm "draft" (bản nháp vs gió lùa)!',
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
    question: 'Should we rent the smaller conference room or the main auditorium?',
    options: [
      '(A) Yes, we rented it last year.',
      '(B) Let us wait until we get the final headcount.',
      '(C) In front of the building.'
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
    question: 'The new accounting software is much faster, isn\'t it?',
    options: [
      '(A) Keep the receipt for your account.',
      '(B) I haven\'t had a chance to install it yet.',
      '(C) Only for ten minutes.'
    ],
    correctAnswer: 1,
    quickRule3s: 'Câu hỏi đuôi (Tag Question) → Dạng đáp gián tiếp "Tôi chưa kịp cài đặt/dùng thử" (I haven\'t had a chance...). Bẫy (A) đồng âm accounting/account!',
    explanationVi: 'Đây là dạng trả lời gián tiếp kinh điển ở Band 700+: chưa cài đặt nên chưa đánh giá được phần mềm có nhanh hơn không.',
    evidenceQuote: 'I haven\'t had a chance to install it yet.',
    trapType: 'indirect_response'
  },
  {
    id: 6208,
    part: 2,
    tier: 4,
    accent: 'AU',
    audioScript: 'Do you know when the downtown branch opens? (A) Not until nine o\'clock on weekdays. (B) You can open the box carefully. (C) A branch fell near the parking lot.',
    question: 'Do you know when the downtown branch opens?',
    options: [
      '(A) Not until nine o\'clock on weekdays.',
      '(B) You can open the box carefully.',
      '(C) A branch fell near the parking lot.'
    ],
    correctAnswer: 0,
    quickRule3s: 'Câu hỏi lồng ghép ("Do you know WHEN...") → Trọng tâm là WHEN! Bẫy (B) lặp "open", (C) đa nghĩa "branch" (chi nhánh vs cành cây).',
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
      { speaker: 'Woman', gender: 'female', accent: 'US', text: 'Hi David, have you checked the maintenance schedule for the copy machines on floor four?' },
      { speaker: 'Man', gender: 'male', accent: 'UK', text: 'Yes, the technician arrived ten minutes ago. Since the color printer is out of service until noon, we need to forward large print jobs to the third-floor print room.' },
      { speaker: 'Woman', gender: 'female', accent: 'US', text: 'Thanks for the heads-up. I will send a quick email alert to our marketing staff right now so nobody wastes time walking over.' }
    ],
    question: 'What problem does the man mention?',
    options: [
      'A computer server is being upgraded.',
      'A printer on the fourth floor is unavailable.',
      'The marketing team missed a deadline.',
      'A technician failed to arrive on time.'
    ],
    correctAnswer: 1,
    quickRule3s: 'Paraphrase kinh điển: "out of service" (hỏng/ngừng hoạt động) = "unavailable".',
    explanationVi: 'Người đàn ông nói máy in màu ở tầng 4 tạm ngừng phục vụ đến trưa ("out of service until noon").',
    evidenceQuote: 'the color printer is out of service until noon',
    paraphraseNote: 'out of service ↔ unavailable',
    trapType: 'paraphrase_miss'
  },
  {
    id: 6302,
    part: 3,
    tier: 2,
    accent: 'US',
    groupId: 'drill_p3_g1',
    dialogueTurns: [
      { speaker: 'Woman', gender: 'female', accent: 'US', text: 'Hi David, have you checked the maintenance schedule for the copy machines on floor four?' },
      { speaker: 'Man', gender: 'male', accent: 'UK', text: 'Yes, the technician arrived ten minutes ago. Since the color printer is out of service until noon, we need to forward large print jobs to the third-floor print room.' },
      { speaker: 'Woman', gender: 'female', accent: 'US', text: 'Thanks for the heads-up. I will send a quick email alert to our marketing staff right now so nobody wastes time walking over.' }
    ],
    question: 'What will the woman do next?',
    options: [
      'Repair the fourth-floor copy machine',
      'Send an electronic notice to colleagues',
      'Walk down to the third-floor print room',
      'Call the external repair agency'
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
      { speaker: 'Man', gender: 'male', accent: 'AU', text: 'Excuse me, I need to reach the Harbor Convention Center for our trade booth setup before ten.' },
      { speaker: 'Woman', gender: 'female', accent: 'CA', text: 'Let me check the morning shuttle board. There is a bus departing at nine o\'clock sharp that goes directly there.' },
      { speaker: 'Man', gender: 'male', accent: 'AU', text: 'Great, and since I am carrying our exhibition display banner, where should I go?' }
    ],
    question: 'Look at the graphic. Which gate should the man proceed to?',
    options: [
      'Gate A2',
      'Gate B1',
      'Gate C4',
      'Gate D2'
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
      { speaker: 'Man', gender: 'male', accent: 'AU', text: 'Excuse me, I need to reach the Harbor Convention Center for our trade booth setup before ten.' },
      { speaker: 'Woman', gender: 'female', accent: 'CA', text: 'Let me check the morning shuttle board. There is a bus departing at nine o\'clock sharp that goes directly there.' },
      { speaker: 'Man', gender: 'male', accent: 'AU', text: 'Great, and since I am carrying our exhibition display banner, where should I go?' }
    ],
    question: 'Based on the schedule note, by what time should the man board?',
    options: [
      '08:30 A.M.',
      '08:45 A.M.',
      '09:00 A.M.',
      '09:15 A.M.'
    ],
    correctAnswer: 1,
    quickRule3s: 'Đọc kỹ Footnote bên dưới bảng ("must board 15 minutes early") kết hợp giờ khởi hành 09:00!',
    explanationVi: 'Chuyến Express 14 chạy lúc 09:00 A.M., chú thích ghi người mang thiết bị trưng bày cỡ lớn (exhibition display banner) phải lên xe sớm 15 phút → 08:45 A.M.',
    evidenceQuote: 'must board 15 minutes early',
    trapType: 'inference_error'
  },

  // ==================== PART 4: SHORT TALKS + GRAPHIC (IDs 6401-6404) ====================
  {
    id: 6401,
    part: 4,
    tier: 3,
    accent: 'UK',
    groupId: 'drill_p4_g1',
    audioScript: 'Attention all GreenLeaf Supermarket shoppers. Our bakery counter is offering fresh sourdough loaves at fifty percent off for the next forty-five minutes only. Also, please note that lane three will close temporarily at four P.M. for register maintenance, so kindly use self-checkout stations at the front exit. Thank you for shopping with us.',
    question: 'Where is this announcement most likely being made?',
    options: [
      'At a train terminal',
      'Inside a grocery store',
      'At an electronics trade fair',
      'Inside a public library'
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
    question: 'Why will checkout lane three be closed at four P.M.?',
    options: [
      'A cashier is going on lunch break.',
      'Equipment needs to be serviced.',
      'The store is closing early for inventory.',
      'Fresh bread is being restocked there.'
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
    question: 'Look at the graphic. To which channel will three additional specialists be assigned?',
    options: [
      'Live Phone',
      'Email Desk',
      'Mobile Chat',
      'Web Portal'
    ],
    correctAnswer: 2,
    quickRule3s: 'Nghe từ khóa định lượng "more than doubling between July and September" → Dò số tăng gấp đôi: 280 lên 690!',
    explanationVi: 'Audio nói kênh tăng trưởng bùng nổ hơn gấp đôi từ tháng 7 đến tháng 9. Nhìn bảng: Mobile Chat tăng từ 280 lên 690 (hơn gấp đôi).',
    evidenceQuote: 'more than doubling in volume between July and September -> Mobile Chat (280 -> 690)',
    trapType: 'inference_error'
  },

  // ==================== PART 5: INCOMPLETE SENTENCES (SNIPER DRILLS IDs 6501-6515) ====================
  {
    id: 6501,
    part: 5,
    tier: 1,
    question: 'Ms. Sato will attend the regional sales summit in Osaka next week by ______.',
    options: ['her', 'she', 'herself', 'hers'],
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
    options: ['detail', 'detailed', 'detailing', 'detailer'],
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
    options: ['during', 'while', 'despite', 'because of'],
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
    options: ['affect', 'effect', 'effective', 'effectively'],
    correctAnswer: 1,
    quickRule3s: 'Cụm Collocation cố định trong TOEIC: "take effect" = có hiệu lực thi hành!',
    explanationVi: '"Take effect" là cụm động từ danh từ bất di bất dịch trong văn bản công ty mang nghĩa bắt đầu có hiệu lực. "Affect" là động từ nên sai.',
    evidenceQuote: 'take effect',
    trapType: 'vocab_meaning'
  },
  {
    id: 6505,
    part: 5,
    tier: 2,
    question: 'Our customer service team ______ responds to urgent technical tickets within two hours.',
    options: ['consistent', 'consistency', 'consistently', 'consist'],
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
    options: ['Although', 'Even though', 'Despite', 'However'],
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
    options: ['who', 'which', 'whose', 'whom'],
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
    options: ['reduce', 'reducing', 'reduction', 'reduced'],
    correctAnswer: 1,
    quickRule3s: 'Bẫy "be committed to + V-ing"! Sau cụm này có Tân ngữ "carbon emissions" nên chọn V-ing (không chọn Noun)!',
    explanationVi: 'Cụm "be committed to" chứa giới từ "to" (không phải to-V). Phía sau có tân ngữ "carbon emissions" nên động từ dạng danh động từ "reducing" mới nhận được tân ngữ.',
    evidenceQuote: 'committed to reducing carbon emissions',
    trapType: 'word_form'
  },
  {
    id: 6509,
    part: 5,
    tier: 3,
    question: 'Any electronic equipment ______ during shipping will be replaced free of charge.',
    options: ['damaging', 'damaged', 'damages', 'damage'],
    correctAnswer: 1,
    quickRule3s: 'Câu đã có V chính "will be replaced" → Chỗ trống là Rút gọn Mệnh đề Quan hệ bị động (V3/ed)!',
    explanationVi: 'Thiết bị "bị hư hỏng" trong quá trình vận chuyển (which is damaged → rút gọn thành damaged). Không thể dùng "damages" vì câu đã có động từ chia thì.',
    evidenceQuote: 'equipment damaged during shipping',
    trapType: 'tense_voice'
  },
  {
    id: 6510,
    part: 5,
    tier: 3,
    question: '______ wishing to volunteer for the community clean-up day must register online by Thursday.',
    options: ['They', 'Who', 'Those', 'Anyone'],
    correctAnswer: 2,
    quickRule3s: 'Đứng đầu câu trước "wishing / interested in / who + V(số nhiều)" → Chọn THOSE ("Những người...")!',
    explanationVi: 'Trong văn phong thông báo TOEIC, "Those wishing to..." tương đương "People who wish to...". Không dùng "They wishing" hay "Anyone" vì ngữ pháp chuẩn ETS ưu tiên "Those".',
    evidenceQuote: 'Those wishing to volunteer',
    trapType: 'vocab_meaning'
  },
  {
    id: 6511,
    part: 5,
    tier: 4,
    question: '______ you experience any login problems with the new portal, please notify IT support immediately.',
    options: ['Should', 'Would', 'Unless', 'Were'],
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
    options: ['is', 'was', 'be', 'being'],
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
    options: ['very', 'so', 'considerably', 'too'],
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
    options: ['finalize', 'will finalize', 'have finalized', 'will have finalized'],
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
    options: ['did', 'had', 'were', 'do'],
    correctAnswer: 0,
    quickRule3s: 'Đảo ngữ "Not until + Mệnh đề quá khứ + [Trợ động từ did] + S + V-bare (sign)"!',
    explanationVi: 'Với cấu trúc "Not until...", đảo ngữ nằm ở mệnh đề chính phía sau. Động từ chính là "sign" (nguyên mẫu ở quá khứ) nên mượn trợ động từ "did".',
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
        body: `Beginning next Monday, May 12, the third-floor lounge will undergo scheduled electrical upgrades. [6601]______, employees who normally take lunch breaks in that area are encouraged to use the second-floor terrace.\n\nThe contractors estimate that wiring work will take four business days. [6602]______. To keep noise disruptions to a minimum, noisy drilling will be restricted strictly to hours after 6:00 P.M.\n\nWe appreciate your patience as we [6603]______ our shared workspace amenities. [6604]______, please direct any urgent safety inquiries to Mr. Park at extension 204.`
      }
    ],
    question: 'Select the best transition word for blank [6601]:',
    options: ['Consequently', 'Nevertheless', 'Similarly', 'Otherwise'],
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
        body: `Beginning next Monday, May 12, the third-floor lounge will undergo scheduled electrical upgrades. [6601]______, employees who normally take lunch breaks in that area are encouraged to use the second-floor terrace.\n\nThe contractors estimate that wiring work will take four business days. [6602]______. To keep noise disruptions to a minimum, noisy drilling will be restricted strictly to hours after 6:00 P.M.\n\nWe appreciate your patience as we [6603]______ our shared workspace amenities. [6604]______, please direct any urgent safety inquiries to Mr. Park at extension 204.`
      }
    ],
    question: 'Choose the best sentence to insert at blank [6602]:',
    options: [
      'The outdoor parking garage is currently full.',
      'Normal lounge access is expected to resume on Friday morning.',
      'All vending machines accept credit cards only.',
      'Mr. Park recently transferred from the Seattle branch.'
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
        body: `Beginning next Monday, May 12, the third-floor lounge will undergo scheduled electrical upgrades. [6601]______, employees who normally take lunch breaks in that area are encouraged to use the second-floor terrace.\n\nThe contractors estimate that wiring work will take four business days. [6602]______. To keep noise disruptions to a minimum, noisy drilling will be restricted strictly to hours after 6:00 P.M.\n\nWe appreciate your patience as we [6603]______ our shared workspace amenities. [6604]______, please direct any urgent safety inquiries to Mr. Park at extension 204.`
      }
    ],
    question: 'Select the best verb to complete blank [6603]:',
    options: ['modernize', 'modernizing', 'modernization', 'modern'],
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
        body: `Beginning next Monday, May 12, the third-floor lounge will undergo scheduled electrical upgrades. [6601]______, employees who normally take lunch breaks in that area are encouraged to use the second-floor terrace.\n\nThe contractors estimate that wiring work will take four business days. [6602]______. To keep noise disruptions to a minimum, noisy drilling will be restricted strictly to hours after 6:00 P.M.\n\nWe appreciate your patience as we [6603]______ our shared workspace amenities. [6604]______, please direct any urgent safety inquiries to Mr. Park at extension 204.`
      }
    ],
    question: 'Select the best transitional phrase for blank [6604]:',
    options: ['In the meantime', 'By contrast', 'For example', 'As a result'],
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
        body: `Effective July 1, Oakridge Municipal Library is introducing an extended borrowing period for digital audiobooks and e-books. Patrons may now keep digital titles for 21 days instead of the previous 14-day limit. Unlike printed volumes, digital loans automatically expire on the due date, ensuring patrons will never incur late fines.\n\nAdditionally, our main reading hall on the second floor will close at 6:00 P.M. every Wednesday during July so volunteers can install high-efficiency LED lighting fixtures. During those evening hours, study rooms on the ground floor will remain accessible until our regular 9:00 P.M. closing time.`
      }
    ],
    question: 'What policy change takes effect on July 1?',
    options: [
      'Late fines for printed books will be eliminated.',
      'Digital items can be borrowed for a longer duration.',
      'Volunteers will manage the book checkout desk.',
      'The entire building will close at 6:00 P.M. daily.'
    ],
    correctAnswer: 1,
    quickRule3s: 'Paraphrase: "extended borrowing period for digital audiobooks (21 days instead of 14)" ↔ "borrowed for a longer duration".',
    explanationVi: 'Thông báo nêu rõ từ 1/7 bạn đọc được mượn sách điện tử/sách nói 21 ngày thay vì 14 ngày trước đây. Bẫy (A): chỉ sách điện tử không bị phạt trễ hạn, không phải sách in.',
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
        body: `Effective July 1, Oakridge Municipal Library is introducing an extended borrowing period for digital audiobooks and e-books. Patrons may now keep digital titles for 21 days instead of the previous 14-day limit. Unlike printed volumes, digital loans automatically expire on the due date, ensuring patrons will never incur late fines.\n\nAdditionally, our main reading hall on the second floor will close at 6:00 P.M. every Wednesday during July so volunteers can install high-efficiency LED lighting fixtures. During those evening hours, study rooms on the ground floor will remain accessible until our regular 9:00 P.M. closing time.`
      }
    ],
    question: 'Where can visitors study on Wednesday evenings in July?',
    options: [
      'In the second-floor reading hall',
      'On the ground floor',
      'In the digital archive basement',
      'Outside on the library courtyard'
    ],
    correctAnswer: 1,
    quickRule3s: 'Quét từ khóa "Wednesday evenings in July" → Đọc câu cuối đoạn 2: "study rooms on the ground floor"!',
    explanationVi: 'Phòng đọc tầng 2 đóng lúc 6 giờ tối thứ Tư để lắp đèn LED, nhưng các phòng học tầng trệt (ground floor) vẫn mở tới 9 giờ tối.',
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
        body: `Hello PrintCraft Team,\n\nWe just unpacked Order #PC-912 for our upcoming product showcase. While the vinyl display banners look vibrant, we noticed two issues: first, we received 50 glossy brochures instead of the 200 listed on our purchase order. Second, the portable brochure stands were accidentally left out of the box entirely.\n\nSince our trade show opens in Chicago on October 9, could you rush the missing stands and remaining brochures via overnight courier? Please send an updated delivery tracking link once dispatched.`
      },
      {
        label: 'Document 2: Order Invoice #PC-912',
        docType: 'invoice',
        headerMeta: 'PrintCraft Custom Printing • Invoice #PC-912 • Ship Date: Oct 1',
        body: `Item 1: Retractable Vinyl Banner (Qty: 4) — $320.00 [Packed]\nItem 2: Tri-fold Glossy Brochure (Qty: 200) — $140.00 [Packed]\nItem 3: Aluminum Brochure Stand (Qty: 2) — $90.00 [Backordered — Restock Oct 6]\nShipping Method: Standard Ground ($25.00)\nTotal Charged: $575.00`
      }
    ],
    question: 'Why did the portable stands fail to arrive in Order #PC-912?',
    options: [
      'Horizon Media forgot to pay the invoice.',
      'The manufacturer ran out of stock at the time of shipping.',
      'They were delivered to the Chicago venue by mistake.',
      'Standard ground couriers do not carry aluminum items.'
    ],
    correctAnswer: 1,
    quickRule3s: 'Đọc chéo 2 văn bản! Email phàn nàn thiếu kệ đứng → Tra Hóa đơn Item 3 thấy chữ [Backordered] = Hết hàng tạm thời!',
    explanationVi: 'Trên hóa đơn mục Item 3 (Aluminum Brochure Stand) ghi "[Backordered — Restock Oct 6]", nghĩa là mặt hàng tạm hết hàng trong kho khi gửi đi ngày 1/10.',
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
        body: `Hello PrintCraft Team,\n\nWe just unpacked Order #PC-912 for our upcoming product showcase. While the vinyl display banners look vibrant, we noticed two issues: first, we received 50 glossy brochures instead of the 200 listed on our purchase order. Second, the portable brochure stands were accidentally left out of the box entirely.\n\nSince our trade show opens in Chicago on October 9, could you rush the missing stands and remaining brochures via overnight courier? Please send an updated delivery tracking link once dispatched.`
      },
      {
        label: 'Document 2: Order Invoice #PC-912',
        docType: 'invoice',
        headerMeta: 'PrintCraft Custom Printing • Invoice #PC-912 • Ship Date: Oct 1',
        body: `Item 1: Retractable Vinyl Banner (Qty: 4) — $320.00 [Packed]\nItem 2: Tri-fold Glossy Brochure (Qty: 200) — $140.00 [Packed]\nItem 3: Aluminum Brochure Stand (Qty: 2) — $90.00 [Backordered — Restock Oct 6]\nShipping Method: Standard Ground ($25.00)\nTotal Charged: $575.00`
      }
    ],
    question: 'How many brochures does PrintCraft still owe Horizon Media?',
    options: ['50', '100', '150', '200'],
    correctAnswer: 2,
    quickRule3s: 'Câu hỏi tính toán đối chiếu 2 đoạn: Đặt 200 (Invoice) - Đã nhận 50 (Email) = Còn thiếu 150!',
    explanationVi: 'Hóa đơn ghi đã đặt 200 cuốn brochures, email nói chỉ nhận được 50 cuốn trong thùng hàng → PrintCraft vẫn còn thiếu 150 cuốn.',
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
        body: `Crestline Architecture is proud to expand its Green Design Grant program. Each employee who earns a certified Sustainable Building Credential may apply for tuition reimbursement up to $1,200. Completed reimbursement forms must be submitted to Finance within 45 calendar days of passing the certification exam.`
      },
      {
        label: 'Document 2: Internal Chat Thread',
        docType: 'chat',
        headerMeta: 'Design Team Channel • Nov 18',
        body: `Elena (10:02 AM): Great news—I finally passed the Sustainable Building exam this morning! Time to celebrate!\nMarcus (10:05 AM): Congrats Elena! Don't forget to send your exam receipt to Carlos before the holiday closure.\nElena (10:07 AM): Wait, I thought Linda handles tuition grants? Let me check the portal directory.`
      },
      {
        label: 'Document 3: Finance Department Staff Directory',
        docType: 'schedule',
        headerMeta: 'Crestline Finance Portal',
        body: `• Linda Nguyen — Payroll & Overtime Adjustments (Ext. 301)\n• Carlos Alvarez — Grants, Reimbursements & Travel Vouchers (Ext. 304)\n• Priya Nair — Client Invoicing & Vendor Contracts (Ext. 308)\nNote: Finance offices will close Dec 24 – Jan 2.`
      }
    ],
    question: 'To whom should Elena submit her certification reimbursement form?',
    options: [
      'Marcus',
      'Linda Nguyen',
      'Carlos Alvarez',
      'Priya Nair'
    ],
    correctAnswer: 2,
    quickRule3s: 'Đoạn văn ba (Triple Passage): Nối "tuition reimbursement" (Doc 1) → Chat hỏi ai xử lý (Doc 2) → Danh bạ Finance (Doc 3: Carlos Alvarez)!',
    explanationVi: 'Trong danh bạ nhân sự Phòng Tài chính (Doc 3), Carlos Alvarez là người phụ trách Grants & Reimbursements, xác nhận lời khuyên của Marcus ở Doc 2 là chính xác (Linda phụ trách lương chứ không phụ trách hoàn học phí).',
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
        body: `Crestline Architecture is proud to expand its Green Design Grant program. Each employee who earns a certified Sustainable Building Credential may apply for tuition reimbursement up to $1,200. Completed reimbursement forms must be submitted to Finance within 45 calendar days of passing the certification exam.`
      },
      {
        label: 'Document 2: Internal Chat Thread',
        docType: 'chat',
        headerMeta: 'Design Team Channel • Nov 18',
        body: `Elena (10:02 AM): Great news—I finally passed the Sustainable Building exam this morning! Time to celebrate!\nMarcus (10:05 AM): Congrats Elena! Don't forget to send your exam receipt to Carlos before the holiday closure.\nElena (10:07 AM): Wait, I thought Linda handles tuition grants? Let me check the portal directory.`
      },
      {
        label: 'Document 3: Finance Department Staff Directory',
        docType: 'schedule',
        headerMeta: 'Crestline Finance Portal',
        body: `• Linda Nguyen — Payroll & Overtime Adjustments (Ext. 301)\n• Carlos Alvarez — Grants, Reimbursements & Travel Vouchers (Ext. 304)\n• Priya Nair — Client Invoicing & Vendor Contracts (Ext. 308)\nNote: Finance offices will close Dec 24 – Jan 2.`
      }
    ],
    question: 'What is the latest day Elena can submit her paperwork according to company policy?',
    options: [
      'Within 30 days of Dec 24',
      'Within 45 calendar days after Nov 18',
      'On Jan 15 regardless of exam date',
      'Before Nov 30 only'
    ],
    correctAnswer: 1,
    quickRule3s: 'Đọc Doc 1 ("45 calendar days of passing") + Doc 2 (ngày thi đậu là Nov 18)!',
    explanationVi: 'Elena báo vừa thi đậu sáng 18/11 ("this morning" trên chat ngày Nov 18). Chính sách công ty cho phép nộp trong vòng 45 ngày lịch kể từ ngày đậu.',
    evidenceQuote: 'within 45 calendar days of passing the certification exam + Nov 18',
    trapType: 'inference_error'
  }
];
