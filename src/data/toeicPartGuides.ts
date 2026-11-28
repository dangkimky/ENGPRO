import { ToeicPartNumber } from '../types';

export interface ToeicPartCaseGuide {
  caseTitle: string;
  descriptionVi: string;
  exampleEn: string;
  exampleVi: string;
  trapToAvoidVi: string;
}

export interface ToeicPartGuideSpec {
  part: ToeicPartNumber;
  section: 'Listening' | 'Reading';
  titleVi: string;
  questionCountText: string;
  recommendedTimeText: string;
  overviewVi: string;
  stepByStepProcessVi: string[];
  cases: ToeicPartCaseGuide[];
  goldenTipsVi: string[];
}

export const TOEIC_PART_GUIDES: ToeicPartGuideSpec[] = [
  {
    part: 1,
    section: 'Listening',
    titleVi: 'Part 1: Mô Tả Tranh (Photographs)',
    questionCountText: '6 câu (Câu 1–6)',
    recommendedTimeText: '~3 phút (theo băng Audio)',
    overviewVi: 'Nghe 4 câu mô tả (A, B, C, D) không in trên đề và chọn 1 câu mô tả chính xác nhất nội dung bức ảnh.',
    stepByStepProcessVi: [
      'Bước 1 (3 giây trước khi nghe): Tách ảnh làm 2 phần — Ai đang ở trung tâm (người đơn, nhóm người) hay ảnh chỉ có đồ vật/phong cảnh?',
      'Bước 2 (Quét danh từ & động từ dự đoán): Nhẩm nhanh tư thế tay, hướng nhìn, đồ đang mặc/cầm và vị trí đồ vật (trên, dưới, xếp chồng).',
      'Bước 3 (Kỹ thuật đầu bút): Nghe câu nào thấy chắc chắn sai → loại ngay trong đầu; phân biệt S + is + V-ing (đang làm) vs S + has been + V3 (đã hoàn tất/trạng thái).',
      'Bước 4 (Chốt đáp án): Không chọn câu chứa vật có trong hình nhưng SAI động từ đi kèm.'
    ],
    cases: [
      {
        caseTitle: 'Trường hợp 1: Tranh tả 1 người (Tập trung Động tác & Trang phục)',
        descriptionVi: 'Chú ý động từ chỉ hành động đang diễn ra (V-ing) ở tay/mắt, hoặc trạng thái đang mặc/đeo (wearing glasses, holding a folder).',
        exampleEn: 'A technician is inspecting a circuit board while wearing safety goggles.',
        exampleVi: 'Một kỹ thuật viên đang kiểm tra bảng mạch trong khi đeo kính bảo hộ.',
        trapToAvoidVi: 'Bẫy thấy có người đứng gần máy móc nhưng thực tế KHÔNG hề chạm vào hoặc vận hành máy đó.'
      },
      {
        caseTitle: 'Trường hợp 2: Tranh tả nhiều người (Hành động chung vs Riêng)',
        descriptionVi: 'Nếu dùng "The people / Some coworkers are V-ing", hành động phải đúng với nhóm người. Nếu sai 1 đối tượng, loại ngay.',
        exampleEn: 'Several colleagues are gathered around a conference table reviewing charts.',
        exampleVi: 'Một vài đồng nghiệp đang tụ tập quanh bàn họp để xem xét các biểu đồ.',
        trapToAvoidVi: 'Cẩn thận chữ "all / every": Chỉ cần 1 người không làm hành động đó thì câu chứa "all" là SAI.'
      },
      {
        caseTitle: 'Trường hợp 3: Tranh KHÔNG có người (Bẫy "is being V3")',
        descriptionVi: 'Khi ảnh hoàn toàn không có con người xuất hiện, đáp án chứa "being + V3" (đang được ai đó làm lúc này) 99% là SAI. Chọn câu mô tả vị trí/trạng thái hoàn tất (are arranged, have been stacked, is parked).',
        exampleEn: 'Outdoor umbrellas have been set up over empty patio tables.',
        exampleVi: 'Những chiếc ô ngoài trời đã được dựng lên phía trên các bàn sân hiên trống.',
        trapToAvoidVi: 'Nghe lướt thấy đúng danh từ "umbrellas / tables" nhưng không nghe kỹ thì bị động "are being folded" (đang được gập lại).'
      }
    ],
    goldenTipsVi: [
      'Phân biệt "put on" (đang đội/mặc vào — hành động) vs "wear" (đang mang trên người — trạng thái).',
      'Thuộc nhóm từ dễ xuất hiện: lectern (bục giảng), railing (lan can), wheelbarrow (xe rùa), merchandise (hàng hóa), awning (mái hiên).'
    ]
  },
  {
    part: 2,
    section: 'Listening',
    titleVi: 'Part 2: Hỏi – Đáp Nhanh (Question–Response)',
    questionCountText: '25 câu (Câu 7–31)',
    recommendedTimeText: '~9 phút (theo băng Audio)',
    overviewVi: 'Nghe 1 câu hỏi hoặc câu nói ngắn và chọn câu đáp lại phù hợp nhất trong 3 lựa chọn (A, B, C). Không có chữ in trên đề.',
    stepByStepProcessVi: [
      'Bước 1: Tập trung 100% vào 2 chữ ĐẦU TIÊN của câu hỏi (Who / When / Where / Why / How / Trợ động từ) và Chủ ngữ.',
      'Bước 2: Nếu nghe câu Wh- (Who, What, Where, When, Why, How), LOẠI THẲNG bất kỳ phương án nào mở đầu bằng Yes / No / Sure / Okay.',
      'Bước 3: Cảnh giác tối đa bẫy Lặp Từ (nghe lại y hệt chữ trong câu hỏi) & Đồng Âm (sign/fine, write/right, close/clothes).',
      'Bước 4: Với câu từ câu 20 trở đi (Band 600–900), ưu tiên câu Trả lời Gián tiếp (trả lời thực tế, đề xuất giải pháp thay thế, hoặc nói "Tôi chưa rõ").'
    ],
    cases: [
      {
        caseTitle: 'Trường hợp 1: Câu hỏi Wh- (Who, Where, When, Why, How long/often/much)',
        descriptionVi: 'Câu đáp trực tiếp cung cấp đúng loại thông tin được hỏi (Who -> tên người/chức vụ/phòng ban; Where -> địa điểm; When/How long -> thời gian/thời lượng).',
        exampleEn: 'Q: When is the quarterly budget due? — A: By five o\'clock this Friday.',
        exampleVi: 'Hỏi: Khi nào báo cáo ngân sách quý đến hạn? — Đáp: Trước 5 giờ chiều thứ Sáu này.',
        trapToAvoidVi: 'Câu nhiễu hay lặp lại từ trong đề: "Yes, the budget was approved" (dùng Yes sai cho câu hỏi When!).'
      },
      {
        caseTitle: 'Trường hợp 2: Câu hỏi Phủ định & Câu hỏi Đuôi (Didn\'t you...? / ..., isn\'t it?)',
        descriptionVi: 'Dịch như câu khẳng định bình thường; chữ "Yes/No" đi kèm phải khớp logic sự thật phía sau chứ không phụ thuộc vào "not" trong câu hỏi.',
        exampleEn: 'Q: Didn\'t Mr. Patel already sign the contract? — A: No, he is still reviewing the pricing.',
        exampleVi: 'Hỏi: Chẳng phải ông Patel đã ký hợp đồng rồi sao? — Đáp: Chưa, ông ấy vẫn đang xem lại phần giá.',
        trapToAvoidVi: 'Bẫy đồng âm "sign" (ký tên) vs "neon sign" (biển hiệu đèn neon).'
      },
      {
        caseTitle: 'Trường hợp 3: Câu hỏi Lựa chọn (A or B) & Câu Trần thuật (Statement)',
        descriptionVi: 'Với A or B không trả lời Yes/No mà chọn A, chọn B, hoặc chọn "Cả hai / Cái nào cũng được (Either is fine)". Với câu trần thuật (khen/phàn nàn), đáp lại bằng thái độ đồng cảm hoặc hành động xử lý.',
        exampleEn: 'Q: The printer on this floor is jammed again. — A: Let me call IT support right away.',
        exampleVi: 'Hỏi: Máy in tầng này lại bị kẹt giấy nữa rồi. — Đáp: Để tôi gọi hỗ trợ kỹ thuật ngay.',
        trapToAvoidVi: 'Đừng tìm câu trả lời mang thông tin hỏi; câu trần thuật đòi hỏi phản xạ giao tiếp tự nhiên.'
      },
      {
        caseTitle: 'Trường hợp 4: Trả lời Gián tiếp Chuẩn ETS ("I don\'t know" / Chuyển người / Giải thích)',
        descriptionVi: 'Rất hay gặp ở các câu phân loại Band 600–900: Người nghe không trả lời thẳng mà đưa lý do, nhờ hỏi người khác hoặc đáp bằng câu hỏi ngược lại.',
        exampleEn: 'Q: Who is leading today\'s onboarding orientation? — A: Check the updated schedule posted at the front desk.',
        exampleVi: 'Hỏi: Ai chủ trì buổi định hướng hôm nay? — Đáp: Hãy xem lịch trình mới dán ở quầy lễ tân nhé.',
        trapToAvoidVi: 'Loại trừ 2 đáp án sai rõ ràng (sai thì, sai đối tượng, lặp từ vô nghĩa) để tự tin chọn câu gián tiếp.'
      }
    ],
    goldenTipsVi: [
      'Tỷ lệ câu "Yes/No" đúng cho câu hỏi Wh- gần như bằng 0% — gặp Yes/No trong câu Wh- là gạch bỏ ngay.',
      'Những câu đáp an toàn hay đúng ở Part 2: "Let me check...", "I haven\'t heard yet", "Ask Ms. X", "It hasn\'t been decided yet".'
    ]
  },
  {
    part: 3,
    section: 'Listening',
    titleVi: 'Part 3: Hội Thoại Ngắn (Conversations)',
    questionCountText: '39 câu (13 đoạn × 3 câu, Câu 32–70)',
    recommendedTimeText: '~17 phút (theo băng Audio)',
    overviewVi: 'Nghe hội thoại giữa 2–3 người (giọng US, UK, AU, CA) và trả lời 3 câu hỏi cho mỗi đoạn, bao gồm 2–3 đoạn có kèm bảng biểu/hình ảnh.',
    stepByStepProcessVi: [
      'Bước 1 (Tận dụng 8–10 giây vàng): Đọc nhanh 3 CÂU HỎI và gạch từ khóa Ai? Ở đâu? Vấn đề gì? (Không cần đọc kỹ hết 12 đáp án nếu chưa kịp).',
      'Bước 2 (Phân chia thông tin theo lượt thoại): Câu 1 thường nằm ở 1–2 lượt thoại đầu; Câu 2 ở phần giữa; Câu 3 ở câu chốt cuối.',
      'Bước 3 (Bắt Paraphrase): Trong băng nói "postpone / running behind schedule", đáp án ghi "reschedule / delayed" — hiểu nghĩa đồng nghĩa thay vì chờ nguyên văn.',
      'Bước 4 (Đánh dấu & Chuyển nhanh): Ngay khi băng đọc câu hỏi thứ nhất của đoạn vừa rồi, tay tô xong 3 câu và mắt chuyển ngay xuống đọc 3 câu của ĐOẠN TIẾP THEO!'
    ],
    cases: [
      {
        caseTitle: 'Trường hợp 1: Câu hỏi Tổng quan (Ngữ cảnh / Nghề nghiệp / Mục đích)',
        descriptionVi: 'Hỏi "Where are the speakers? / Who is the man? / Why is the woman calling?". Dựa vào danh từ bối cảnh 2 câu đầu (boarding pass -> airport; invoice -> accounting; blueprint -> architecture).',
        exampleEn: 'Audio: "Can I see your badge and warranty receipt?" -> Answer: At a customer service desk.',
        exampleVi: 'Nghe: "Cho tôi xem thẻ nhân viên và phiếu bảo hành?" -> Đáp: Tại quầy chăm sóc khách hàng.',
        trapToAvoidVi: 'Tránh bẫy người nói nhắc đến một nơi khác trong tương lai (VD đang ở văn phòng nhưng bàn về chuyến đi London).'
      },
      {
        caseTitle: 'Trường hợp 2: Câu hỏi Kết hợp Bảng biểu / Lịch trình (Graphic Question)',
        descriptionVi: 'Đề cho một bảng 2 cột trở lên (Giờ — Phòng, Gói — Giá). Trong băng sẽ KHÔNG đọc trực tiếp ô đáp án mà mô tả điều kiện/cột bên cạnh (VD: nói giá "$65" -> hỏi tên gói tương ứng "Battery Boost Pro").',
        exampleEn: 'Audio: "I need the same-day turnaround." -> Look at table row "Same Day" -> Pick "Battery Boost Pro".',
        exampleVi: 'Nghe: "Tôi cần sửa lấy ngay trong ngày." -> Soi bảng cột "Same Day" -> Chọn gói "Battery Boost Pro".',
        trapToAvoidVi: 'Không nhìn lộn dòng! Luôn đọc sẵn tiêu đề các cột và khác biệt của 4 lựa chọn trước khi băng chạy.'
      },
      {
        caseTitle: 'Trường hợp 3: Câu hỏi Hàm ý câu nói trong ngoặc kép (Implied Meaning)',
        descriptionVi: 'Dạng: "What does the woman mean when she says: \'My calendar is completely packed this afternoon\'?". Phải hiểu ý định từ chối hoặc hẹn giờ khác của người nói dựa vào câu ngay trước đó.',
        exampleEn: '"My calendar is packed this afternoon." = She cannot meet later today.',
        exampleVi: '"Lịch chiều nay của tôi kín mít rồi." = Cô ấy từ chối/không thể họp thêm vào chiều nay.',
        trapToAvoidVi: 'Không chọn đáp án hiểu theo nghĩa đen từ vựng trong câu ngoặc kép.'
      }
    ],
    goldenTipsVi: [
      'Với hội thoại 3 người (2 nam 1 nữ hoặc ngược lại), đọc kỹ câu hỏi xem hỏi "the man" hay "the woman" để bám đúng nhân vật.',
      'Luôn chuẩn bị sẵn tinh thần chuyển đoạn sớm hơn băng Audio 10 giây.'
    ]
  },
  {
    part: 4,
    section: 'Listening',
    titleVi: 'Part 4: Bài Nói Ngắn (Talks / Announcements)',
    questionCountText: '30 câu (10 bài nói × 3 câu, Câu 71–100)',
    recommendedTimeText: '~16 phút (theo băng Audio)',
    overviewVi: 'Một người nói độc thoại theo các chủ đề quen thuộc: Thư thoại (Voicemail), Thông báo sân bay/cửa hàng, Giới thiệu diễn giả, Quảng cáo radio, Hướng dẫn tham quan.',
    stepByStepProcessVi: [
      'Bước 1: Đọc tiêu đề ngữ cảnh nhỏ trước đoạn nếu có & 3 câu hỏi trước khi băng đọc.',
      'Bước 2: Tập trung 15 giây đầu để trả lời Câu 1 (Mục đích cuộc gọi / Ai đang nói / Sự kiện gì).',
      'Bước 3: Bắt các từ chuyển ý "However / Unfortunately / Remember that / Before you leave" — 80% đáp án Câu 2 & Câu 3 nằm ngay sau từ nối này!',
      'Bước 4: Kết thúc câu cuối bài nói thường có lời kêu gọi hành động ("Please visit our website / Call extension 204") tương ứng Câu 3 ("What should listeners do next?").'
    ],
    cases: [
      {
        caseTitle: 'Trường hợp 1: Tin nhắn thoại (Telephone Message / Voicemail)',
        descriptionVi: 'Câu mở đầu luôn có "Hi [Tên], this is [Tên] from [Công ty] calling about...". Chú ý lý do gọi và hành động yêu cầu người nghe gọi lại hoặc xác nhận.',
        exampleEn: '"Please call my direct line before noon so we can confirm the catering headcount."',
        exampleVi: '"Vui lòng gọi máy trực tiếp của tôi trước trưa để chúng ta chốt số lượng suất ăn."',
        trapToAvoidVi: 'Nhầm lẫn tên người GỌI và tên người NHẬN tin nhắn.'
      },
      {
        caseTitle: 'Trường hợp 2: Thông báo thay đổi / Sự cố (Announcement / Tour)',
        descriptionVi: 'Thông báo sân bay, bảo tàng, nhà máy luôn có phần cập nhật thay đổi giờ, đổi cổng, hoặc lưu ý an toàn.',
        exampleEn: '"Due to track maintenance, Express Train 402 will now depart from Platform 7 instead of 3."',
        exampleVi: '"Do bảo trì đường ray, tàu tốc hành 402 nay sẽ khởi hành từ Sân ga số 7 thay vì số 3."',
        trapToAvoidVi: 'Bẫy nhắc lại con số cũ ("Platform 3") xuất hiện ngay trước cụm "instead of".'
      }
    ],
    goldenTipsVi: [
      'Câu hỏi "Who is the speaker?" thường trả lời bằng đối tượng phục vụ (nói về lịch bay -> gate agent; nói về thuốc -> pharmacist; nói về triển lãm -> museum guide).',
      'Luyện nghe tốc độ 1.1x ở phần Trainer để vào phòng thi nghe tốc độ 1.0x thấy rất chậm rãi.'
    ]
  },
  {
    part: 5,
    section: 'Reading',
    titleVi: 'Part 5: Hoàn Thành Câu (Incomplete Sentences)',
    questionCountText: '30 câu (Câu 101–130)',
    recommendedTimeText: '10 PHÚT TỐI ĐA (~20 giây/câu)',
    overviewVi: 'Kiểm tra tốc độ phản xạ Ngữ pháp (Từ loại, Thì/Thể, Giới từ/Liên từ, MĐQH) và Từ vựng/Collocation. Đây là phần tích lũy thời gian cho Part 7.',
    stepByStepProcessVi: [
      'Bước 1 (2 giây đầu): Nhìn 4 ĐÁP ÁN A, B, C, D TRƯỚC khi đọc cả câu!',
      'Bước 2 (Phân loại câu): Nếu 4 đáp án cùng gốc từ (create / creative / creation / creatively) -> Câu Từ loại (không cần dịch cả câu!). Nếu khác hẳn nhau -> Câu Nghĩa/Giới từ/Liên từ.',
      'Bước 3: Xét cấu trúc 2 từ đứng ngay TRƯỚC và SAU chỗ trống để chốt ngữ pháp trong 3–10 giây.',
      'Bước 4: Câu nào vượt quá 25 giây chưa ra -> Tô tạm lựa chọn hợp lý nhất, gắn Cờ (Flag) rồi đi tiếp ngay để bảo toàn 55 phút cho Part 7.'
    ],
    cases: [
      {
        caseTitle: 'Trường hợp 1: Câu Từ Loại (Word Form — Cùng gốc từ)',
        descriptionVi: 'Xác định vị trí chỗ trống cần Danh từ (sau a/the/tính từ sở hữu/tính từ), Tính từ (trước N, sau be/seem/remain), Trạng từ (bổ nghĩa V/Adj/cả câu), hay Động từ (chưa có V chính).',
        exampleEn: 'We appreciate your prompt [cooperation] with our auditing team.',
        exampleVi: 'Chúng tôi trân trọng sự [hợp tác] (Danh từ) nhanh chóng của bạn với đội kiểm toán.',
        trapToAvoidVi: 'Thấy "prompt" (Adj) liền phản xạ nhầm sang Trạng từ thay vì Danh từ đứng sau tính từ sở hữu "your".'
      },
      {
        caseTitle: 'Trường hợp 2: Chia Thì, Bị Động & Chủ – Vị',
        descriptionVi: 'Tìm dấu hiệu thời gian (by the time, since, last week), gạch bỏ cụm giới từ dài (of/with/in...) để xác định đúng Chủ ngữ chính số ít hay số nhiều, và kiểm tra sau chỗ trống có Tân ngữ hay không để biết Chủ động vs Bị động.',
        exampleEn: 'All expense reports must be [submitted] before Friday.',
        exampleVi: 'Tất cả báo cáo chi phí phải [được nộp] (Bị động vì không có tân ngữ sau chỗ trống) trước thứ Sáu.',
        trapToAvoidVi: 'Chia động từ theo danh từ số nhiều đứng ngay trước chỗ trống thay vì Danh từ đầu tiên trước chữ "of".'
      },
      {
        caseTitle: 'Trường hợp 3: Liên từ vs Giới từ & Bẫy Cụm Cố Định',
        descriptionVi: 'Kiểm tra phía sau chỗ trống: có Cụm Chủ–Vị (S+V) -> chọn Liên từ (Although, Because, While); chỉ có Danh từ/Cụm N/V-ing -> chọn Giới từ (Despite, Due to, During).',
        exampleEn: '[Despite] the heavy rainstorm, the outdoor event attracted 800 guests.',
        exampleVi: '[Mặc dù] cơn mưa lớn (Cụm danh từ, không có V chia thì), sự kiện vẫn thu hút 800 khách.',
        trapToAvoidVi: 'Dịch thấy đều nghĩa "Mặc dù" nên chọn nhầm Although/Even though.'
      }
    ],
    goldenTipsVi: [
      'Quy tắc 10-8-55: Giữ Part 5 tối đa 10 phút (~20s/câu) — không sa lầy dịch từng chữ các câu Từ loại.',
      'Ôn kỹ 20 Công thức 3 giây và 8 Cặp từ dễ nhầm ngay trên Lộ trình Cấp 1–5.'
    ]
  },
  {
    part: 6,
    section: 'Reading',
    titleVi: 'Part 6: Hoàn Thành Đoạn Văn (Text Completion)',
    questionCountText: '16 câu (4 đoạn × 4 câu, Câu 131–146)',
    recommendedTimeText: '8 PHÚT TỐI ĐA (~2 phút/đoạn)',
    overviewVi: '4 đoạn văn ngắn (Email, Thông báo, Thư giới thiệu, Hướng dẫn), mỗi đoạn 4 chỗ trống gồm 3 câu ngữ pháp/từ vựng giống Part 5 và 1 CÂU ĐIỀN CẢ CÂU VÀO ĐOẠN VĂN.',
    stepByStepProcessVi: [
      'Bước 1: Đọc tiêu đề/chủ đề (Subject/To/From) để nắm bối cảnh (phàn nàn, xác nhận đơn, thông báo sửa chữa...).',
      'Bước 2: Với 3 câu hỏi ngắn, áp dụng tốc độ Part 5 nhưng LUÔN chú ý thì của các câu xung quanh và đại từ thay thế (it/they/this policy).',
      'Bước 3 (Câu điền cả câu): Đọc kỹ câu NGAY TRƯỚC và câu NGAY SAU chỗ trống. Gạch chân từ nối liên kết ("However", "For this reason", "Attached is...", "In addition").',
      'Bước 4: Chọn câu làm cầu nối logic mượt mà nhất giữa ý trước và ý sau, không lạc đề.'
    ],
    cases: [
      {
        caseTitle: 'Trường hợp 1: Liên từ nối hai câu độc lập (Therefore, However, Consequently)',
        descriptionVi: 'Xác định quan hệ logic giữa câu trước chỗ trống và câu chứa chỗ trống (Nguyên nhân–Kết quả -> Therefore; Tương phản -> However; Bổ sung -> In addition/Moreover).',
        exampleEn: 'The bridge is closed for repairs. [Therefore], commuters should take the northern bypass.',
        exampleVi: 'Cây cầu đóng cửa để sửa chữa. [Do đó], người đi làm nên đi đường vòng phía bắc.',
        trapToAvoidVi: 'Chọn "Despite" hoặc "Because" khi đứng đầu câu sau dấu chấm và theo sau bởi dấu phẩy.'
      },
      {
        caseTitle: 'Trường hợp 2: Điền nguyên cả câu vào chỗ trống (Sentence Insertion)',
        descriptionVi: 'Câu đúng thường giải thích chi tiết thêm cho danh từ vừa nhắc ở câu trước, hoặc giới thiệu sự việc mà câu sau gọi lại bằng "This delay / Those items / He or she".',
        exampleEn: '"We had to delay the product launch. [This adjustment allows engineers extra testing time.] We apologize for any inconvenience."',
        exampleVi: '"Chúng tôi phải hoãn ra mắt sản phẩm. [Sự điều chỉnh này giúp kỹ sư có thêm thời gian kiểm thử.] Chúng tôi xin lỗi vì sự bất tiện."',
        trapToAvoidVi: 'Chọn câu nghe rất đúng ngữ pháp nhưng dùng sai đại từ ("They" khi câu trước chỉ nói 1 công ty) hoặc nhảy sang chủ đề mới.'
      }
    ],
    goldenTipsVi: [
      'Với 16 câu Part 6, mục tiêu thời gian vàng là 8 phút (chừa tròn 55 phút cho Part 7).',
      'Chú ý các danh từ chỉ sự hồi đáp trong email: "This issue", "These changes", "Such feedback" luôn chỉ về câu ngay phía trước.'
    ]
  },
  {
    part: 7,
    section: 'Reading',
    titleVi: 'Part 7: Đọc Hiểu Đoạn Đơn, Kép & Ba (Reading Comprehension)',
    questionCountText: '54 câu (Câu 147–200: 29 câu Đơn + 25 câu Kép/Ba)',
    recommendedTimeText: '55 PHÚT CÒN LẠI (~1 phút/câu)',
    overviewVi: 'Đọc Email, Tin nhắn chat nhóm, Thông báo nội bộ, Bài báo, Hóa đơn, Biểu mẫu đánh giá; bao gồm bài 1 văn bản (Single), 2 văn bản (Double) và 3 văn bản liên kết (Triple).',
    stepByStepProcessVi: [
      'Bước 1 (Đọc câu hỏi trước — Không đọc dịch từ đầu tới cuối bài!): Gạch 2–3 từ khóa đặc biệt (Tên riêng, Ngày giờ, Số tiền, Động từ hành động) ở câu hỏi.',
      'Bước 2 (Quét Scan & Tìm vùng chứng cứ): Dò mắt theo thứ tự — câu 1 thường ở 1/3 đầu bài, câu cuối ở phần cuối bài (trừ câu hỏi tổng quan / NOT / liên kết).',
      'Bước 3 (Giải mã Paraphrase): Đáp án đúng trong Part 7 hầu như LUÔN viết lại bằng từ đồng nghĩa (VD trong bài viết "complimentary refreshments" -> đáp án chọn "free snacks and drinks").',
      'Bước 4 (Đối chiếu chéo Double/Triple): Ít nhất 1–2 câu ở mỗi cụm bài Kép/Ba bắt buộc ghép thông tin từ Văn bản 1 (vd: mã đơn hàng/tên người) sang Văn bản 2/3 (bảng giá/email hồi âm) mới tìm ra đáp án!'
    ],
    cases: [
      {
        caseTitle: 'Trường hợp 1: Câu hỏi Chi tiết & Tổng quan (Purpose / Main Idea / Detail)',
        descriptionVi: 'Câu hỏi "What is the purpose of the e-mail?" thường thấy đáp án ngay ở dòng Subject + 2 câu đầu tiên của đoạn 1.',
        exampleEn: 'Subject: Revised Warehouse Safety Audit -> Purpose: To inform staff of updated inspection procedures.',
        exampleVi: 'Tiêu đề: Kiểm tra An toàn Kho sửa đổi -> Mục đích: Thông báo nhân viên quy trình kiểm tra mới.',
        trapToAvoidVi: 'Bẫy đọc câu đầu thấy nói chi tiết nhỏ (câu chào hỏi xã giao) và chọn nhầm làm ý chính.'
      },
      {
        caseTitle: 'Trường hợp 2: Câu hỏi Phủ định "NOT mentioned / NOT true"',
        descriptionVi: 'Phải tìm đủ 3 thông tin CÓ xuất hiện trong bài để loại trừ; thông tin không được nhắc hoặc bị đảo ngược (sai ngày, miễn phí thành có phí) là đáp án cần chọn.',
        exampleEn: 'Passage lists Mon/Wed/Fri classes. Option (D) "Weekend yoga sessions" -> Chọn (D) vì KHÔNG có thứ 7/CN!',
        exampleVi: 'Bài liệt kê lớp Thứ 2/4/6. Đáp án (D) "Lớp cuối tuần" -> Chọn (D) vì sai thông tin.',
        trapToAvoidVi: 'Đừng chọn vội đáp án đầu tiên có từ khóa quen mà chưa đối chiếu đủ cả 4 phương án.'
      },
      {
        caseTitle: 'Trường hợp 3: Câu hỏi Chèn Câu [1][2][3][4] & Từ vựng trong ngữ cảnh',
        descriptionVi: 'Với "The word \'settled\' in paragraph 2 is closest in meaning to...", đọc lại CẢ CÂU chứa từ đó và thay thế 4 lựa chọn vào xem từ nào hợp ngữ cảnh kinh doanh nhất (VD "settled an account" = paid, không phải "lived in").',
        exampleEn: '"The word \'pending\' is closest in meaning to: awaiting approval / unresolved."',
        exampleVi: '"Từ \'pending\' (đang chờ xử lý) gần nghĩa nhất với: chờ phê duyệt."',
        trapToAvoidVi: 'Dịch nghĩa quen thuộc nhất ở đời sống mà không kiểm tra nghĩa chuyên ngành trong bài đọc.'
      },
      {
        caseTitle: 'Trường hợp 4: Đối chiếu Chéo Văn Bản (Double & Triple Passages)',
        descriptionVi: 'Trong đề thi 600–990: Văn bản 1 (Email phàn nàn không nêu tên sản phẩm, chỉ nêu "gói tôi mua ngày 12/5"). Phải nhảy sang Văn bản 2 (Hóa đơn ngày 12/5) để xem tên sản phẩm/mức phí tương ứng.',
        exampleEn: 'Doc 1 Email: "I attended the morning workshop on June 4." + Doc 2 Schedule: "June 4 Morning = Digital Tax Filing" -> Answer: Digital Tax Filing.',
        exampleVi: 'Email: "Tôi dự hội thảo sáng 4/6." + Lịch trình: "Sáng 4/6 = Kê khai Thuế số" -> Chốt đáp án hội thảo Thuế số.',
        trapToAvoidVi: 'Chỉ đọc 1 văn bản rồi chọn suy đoán khi chưa khớp mã/ngày/tên người ở văn bản thứ 2–3.'
      }
    ],
    goldenTipsVi: [
      'Trong 5 phút cuối giờ nếu còn nhiều câu Part 7 chưa kịp đọc sâu: ưu tiên làm hết các câu Từ vựng trong ngữ cảnh (closest in meaning) và các câu có tên riêng/con số cụ thể trước.',
      'Ôn thuần thục Ma Trận Paraphrase ETS để không bị mất điểm oan khi đề bài biến đổi từ ngữ.'
    ]
  }
];
