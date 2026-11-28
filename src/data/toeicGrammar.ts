import { ToeicTierLevel, ToeicTrapType } from '../types';

export interface ToeicGrammarCase {
  conditionVi: string;
  exampleEn: string;
  exampleVi: string;
}

export interface ToeicGrammarFormula {
  id: string;
  tier: ToeicTierLevel;
  title: string;
  rule3Seconds: string;
  formulaPattern: string;
  explanationVi: string;
  exampleSentence: string;
  exampleVi?: string;
  cases?: ToeicGrammarCase[];
  correctHighlight: string;
  commonTrap: string;
  trapType: ToeicTrapType;
}

export interface ConfusingPairItem {
  id: string;
  pair: [string, string];
  meanings: [string, string];
  tipVi: string;
  example: string;
  tier: ToeicTierLevel;
}

export interface ParaphrasePair {
  id: string;
  audioOrPassagePhrase: string;
  questionOptionPhrase: string;
  meaningVi: string;
  frequency: 'Rất cao' | 'Cao' | 'Nâng cao';
}

export const TOEIC_GRAMMAR_FORMULAS: ToeicGrammarFormula[] = [
  {
    id: 'gram_wordform_noun',
    tier: 1,
    title: 'Vị trí Danh từ sau Tính từ / Mạo từ',
    rule3Seconds: 'Thấy a/an/the/my/your + Tính từ + [___] → Bắt ngay Danh từ (-tion, -ment, -ness, -ity, -er).',
    formulaPattern: 'Det + (Adj) + [NOUN] + Prep/Verb',
    explanationVi: 'Khi phía trước chỗ trống là mạo từ hoặc tính từ sở hữu và phía sau là giới từ hoặc động từ chia thì, vị trí trống đóng vai trò trung tâm cụm danh từ.',
    exampleSentence: 'We appreciate your prompt [cooperation] with our auditing team.',
    exampleVi: 'Chúng tôi trân trọng sự hợp tác nhanh chóng của bạn với đội kiểm toán của chúng tôi.',
    cases: [
      {
        conditionVi: 'Trường hợp 1: Mạo từ / Sở hữu + Tính từ + [Danh từ chỉ vật/khái niệm]',
        exampleEn: 'Please send your signed [authorization] before noon.',
        exampleVi: 'Vui lòng gửi bản ủy quyền đã ký của bạn trước trưa.'
      },
      {
        conditionVi: 'Trường hợp 2: Mạo từ + [Danh từ chỉ NGƯỜI] (khi nghĩa là nhân viên, ứng viên, nhà phân tích)',
        exampleEn: 'An experienced [consultant] reviewed our tax filings.',
        exampleVi: 'Một chuyên gia tư vấn giàu kinh nghiệm đã rà soát hồ sơ thuế của chúng tôi.'
      },
      {
        conditionVi: 'Trường hợp 3: Cụm danh từ ghép [N1 + N2] (N1 bổ nghĩa cho N2 đằng sau)',
        exampleEn: 'Safety [regulations] apply to all warehouse visitors.',
        exampleVi: 'Các quy định an toàn áp dụng cho tất cả khách tham quan kho.'
      }
    ],
    correctHighlight: 'cooperation',
    commonTrap: 'Nhầm sang trạng từ (-ly) hoặc tính từ (-ive) khi thấy đứng cạnh tính từ khác.',
    trapType: 'word_form'
  },
  {
    id: 'gram_wordform_adv',
    tier: 1,
    title: 'Vị trí Trạng từ bổ nghĩa Động từ / Tính từ',
    rule3Seconds: 'Câu đã đủ S + V + O hoặc thấy [___] + Adj / V3 → Chọn ngay Trạng từ (-ly).',
    formulaPattern: 'be + [ADV] + Adj / V3 | S + V + O + [ADV]',
    explanationVi: 'Trạng từ đứng trước tính từ, đứng giữa trợ động từ và động từ chính (has [significantly] increased), hoặc ở cuối câu hoàn chỉnh.',
    exampleSentence: 'Production efficiency has [significantly] improved since the automated line opened.',
    exampleVi: 'Hiệu suất sản xuất đã cải thiện đáng kể kể từ khi dây chuyền tự động đi vào hoạt động.',
    cases: [
      {
        conditionVi: 'Trường hợp 1: Trạng từ đứng giữa Trợ động từ (has/will/be) và Động từ chính (V/V3)',
        exampleEn: 'Travel expenses will be [promptly] reimbursed upon receipt.',
        exampleVi: 'Chi phí công tác sẽ được hoàn trả kịp thời ngay khi nhận hóa đơn.'
      },
      {
        conditionVi: 'Trường hợp 2: Trạng từ bổ nghĩa cho Tính từ (Adj) đứng ngay sau đó',
        exampleEn: 'Ms. Park delivered an [exceptionally] clear presentation.',
        exampleVi: 'Cô Park đã có một bài thuyết trình rõ ràng một cách xuất sắc.'
      }
    ],
    correctHighlight: 'significantly',
    commonTrap: 'Chọn tính từ (significant) đứng giữa has và V3.',
    trapType: 'word_form'
  },
  {
    id: 'gram_sv_agreement',
    tier: 1,
    title: 'Hòa hợp Chủ – Vị với Cụm Giới Từ Dài',
    rule3Seconds: 'Gạch bỏ cụm từ sau "of / in / on / with" → Chia động từ theo DANH TỪ ĐẦU TIÊN.',
    formulaPattern: '[Head Noun] + of/with/for + N2 + [Verb]',
    explanationVi: 'ETS thường chèn danh từ số nhiều ngay trước chỗ trống để bẫy thí sinh chia số nhiều, dù chủ ngữ chính nằm trước giới từ.',
    exampleSentence: 'The quality of all imported electronic components [remains] consistently high.',
    exampleVi: 'Chất lượng của tất cả các linh kiện điện tử nhập khẩu vẫn duy trì ở mức cao ổn định.',
    cases: [
      {
        conditionVi: 'Trường hợp 1: Chủ ngữ số ít + of + Danh từ số nhiều → V số ít',
        exampleEn: 'A list of qualified vendors [is] attached to this e-mail.',
        exampleVi: 'Một danh sách các nhà cung cấp đủ điều kiện được đính kèm trong email này.'
      },
      {
        conditionVi: 'Trường hợp 2: Chủ ngữ V-ing / To-V đứng đầu câu → luôn chia V số ít',
        exampleEn: 'Reviewing quarterly invoices [requires] great attention to detail.',
        exampleVi: 'Việc kiểm tra hóa đơn hằng quý đòi hỏi sự chú ý tỉ mỉ vào từng chi tiết.'
      }
    ],
    correctHighlight: 'remains',
    commonTrap: 'Nhìn thấy "components" số nhiều liền chọn "remain".',
    trapType: 'tense_voice'
  },
  {
    id: 'gram_number_of',
    tier: 2,
    title: 'Bẫy Kinh Điển: A number of vs. The number of',
    rule3Seconds: '"A number of + N(s)" → V số nhiều | "The number of + N(s)" → V số ít.',
    formulaPattern: 'A number of + N(s) + V(plural) | The number of + N(s) + V(singular)',
    explanationVi: '"A number of" nghĩa là "nhiều" nên chia số nhiều. "The number of" nghĩa là "con số thống kê" nên chia số ít.',
    exampleSentence: 'The number of remote applicants [has] risen sharply this quarter.',
    exampleVi: 'Số lượng ứng viên làm việc từ xa đã tăng mạnh trong quý này.',
    cases: [
      {
        conditionVi: 'Trường hợp 1: A number of + N(số nhiều) (= Many) → V số nhiều (are / have / V-bare)',
        exampleEn: 'A growing number of clients [prefer] digital invoices.',
        exampleVi: 'Ngày càng nhiều khách hàng ưa chuộng hóa đơn điện tử.'
      },
      {
        conditionVi: 'Trường hợp 2: The number of + N(số nhiều) (= Con số thống kê) → V số ít (is / has / V-s)',
        exampleEn: 'The number of software licenses [exceeds] 400 seats.',
        exampleVi: 'Tổng số giấy phép phần mềm vượt quá 400 tài khoản.'
      }
    ],
    correctHighlight: 'has',
    commonTrap: 'Nhầm với danh từ số nhiều applicants đứng liền trước chỗ trống.',
    trapType: 'tense_voice'
  },
  {
    id: 'gram_passive_cue',
    tier: 2,
    title: 'Mẹo 3 Giây Phân Biệt Chủ Động vs Bị Động',
    rule3Seconds: 'Ngoại động từ + không thấy Tân ngữ ngay sau (thấy giới từ by/in/on/to) → Chọn BỊ ĐỘNG (be + V3).',
    formulaPattern: 'S + be + [V3/ed] + Prep (no direct Object)',
    explanationVi: 'Nếu động từ cần tân ngữ (require, complete, submit, deliver) nhưng sau chỗ trống là giới từ hoặc hết câu, câu đó chắc chắn là thể bị động.',
    exampleSentence: 'All expense reports must be [submitted] before the end of the month.',
    exampleVi: 'Tất cả các báo cáo chi phí phải được nộp trước cuối tháng.',
    cases: [
      {
        conditionVi: 'Trường hợp 1: Có Tân ngữ (Danh từ) ngay sau chỗ trống → Chủ động',
        exampleEn: 'Supervisors must [submit] expense reports by Friday.',
        exampleVi: 'Quản lý phải nộp (tự làm, có tân ngữ "expense reports") trước thứ Sáu.'
      },
      {
        conditionVi: 'Trường hợp 2: Không có Tân ngữ (sau là giới từ/trạng từ/dấu chấm) → Bị động (be + V3)',
        exampleEn: 'All shipments are carefully [inspected] prior to dispatch.',
        exampleVi: 'Mọi lô hàng đều được kiểm tra cẩn thận trước khi xuất kho.'
      }
    ],
    correctHighlight: 'submitted',
    commonTrap: 'Chọn động từ chủ động "submit" hoặc V-ing "submitting".',
    trapType: 'tense_voice'
  },
  {
    id: 'gram_prep_vs_conj',
    tier: 2,
    title: 'Liên Từ vs Giới Từ Chỉ Sự Nhượng Bộ & Nguyên Nhân',
    rule3Seconds: 'Sau chỗ trống là Mệnh đề (S+V) → Although/Because | Cụm danh từ/V-ing → Despite/Due to.',
    formulaPattern: 'Although/Even though/Because + [S+V] | Despite/In spite of/Due to + [NP/V-ing]',
    explanationVi: 'Rất nhiều câu Part 5 có 4 đáp án cùng nghĩa ("mặc dù" hoặc "bởi vì"), chỉ khác nhau về loại từ: liên từ vs giới từ.',
    exampleSentence: '[Despite] the unexpected rainstorm, the outdoor charity concert attracted 800 guests.',
    exampleVi: 'Mặc dù có cơn mưa bất chợt, buổi hòa nhạc từ thiện ngoài trời vẫn thu hút 800 khách.',
    cases: [
      {
        conditionVi: 'Nhóm Nhượng bộ: Although / Even though / Though (+ S+V) ↔ Despite / In spite of (+ Cụm Danh từ)',
        exampleEn: '[Although] sales dipped in May, annual profits grew 12%.',
        exampleVi: 'Mặc dù doanh số giảm nhẹ vào tháng 5, lợi nhuận cả năm vẫn tăng 12%.'
      },
      {
        conditionVi: 'Nhóm Nguyên nhân: Because / Since / Now that (+ S+V) ↔ Because of / Due to / Owing to (+ Cụm N)',
        exampleEn: 'Train service halted [due to] track signal maintenance.',
        exampleVi: 'Dịch vụ tàu hỏa tạm dừng do việc bảo trì tín hiệu đường ray.'
      }
    ],
    correctHighlight: 'Despite',
    commonTrap: 'Chọn Although trước một cụm danh từ không có động từ chia thì.',
    trapType: 'preposition_conj'
  },
  {
    id: 'gram_while_during',
    tier: 2,
    title: 'While vs. During & Until vs. By',
    rule3Seconds: 'During + [Danh từ] | While + [S+V / V-ing]. By + [Mốc hoàn thành] | Until + [Hành động kéo dài].',
    formulaPattern: 'During + N | While + Clause/V-ing | By + Deadline (V finish) | Until + End time (V continue)',
    explanationVi: 'Lưu ý "By Friday" dùng cho hành động hoàn tất tại hoặc trước hạn (submit, complete); "Until Friday" dùng cho hành động kéo dài liên tục (remain open, stay).',
    exampleSentence: 'Please return the signed lease [by] Friday afternoon at the latest.',
    exampleVi: 'Vui lòng gửi lại hợp đồng thuê đã ký chậm nhất trước chiều thứ Sáu.',
    cases: [
      {
        conditionVi: 'During + [Sự kiện/Khoảng thời gian là Danh từ] ↔ While + [Mệnh đề S+V hoặc V-ing]',
        exampleEn: 'Employees must wear visitor badges [during] the factory tour.',
        exampleVi: 'Nhân viên phải đeo thẻ khách trong suốt chuyến tham quan nhà máy.'
      },
      {
        conditionVi: 'By (Hạn chót hoàn thành: submit, arrive, finish) ↔ Until (Kéo dài liên tục: stay open, wait, last)',
        exampleEn: 'The library will remain open [until] 9:00 P.M. for finals week.',
        exampleVi: 'Thư viện sẽ tiếp tục mở cửa cho đến 9 giờ tối trong tuần thi.'
      }
    ],
    correctHighlight: 'by',
    commonTrap: 'Dùng "until" cho động từ mang tính khoảnh khắc như submit/return.',
    trapType: 'preposition_conj'
  },
  {
    id: 'gram_participle_adj',
    tier: 2,
    title: 'Tính từ đuôi -ing vs -ed (Chỉ tính chất vs Cảm xúc)',
    rule3Seconds: 'Chủ ngữ là Vật/Sự việc hoặc bổ nghĩa cho vật → V-ing | Người cảm nhận → V-ed.',
    formulaPattern: 'Person + be + [V-ed] | Thing/Event + be + [V-ing]',
    explanationVi: 'Các cặp kinh điển trong TOEIC: interested/interesting, satisfied/satisfying, disappointed/disappointing, qualified/qualifying.',
    exampleSentence: 'The board was thoroughly [impressed] by the regional manager’s cost-saving proposal.',
    exampleVi: 'Ban giám đốc đã hoàn toàn bị ấn tượng bởi đề xuất tiết kiệm chi phí của giám đốc khu vực.',
    cases: [
      {
        conditionVi: 'Trường hợp 1: Chủ ngữ chỉ Người cảm nhận (The board, customers, staff) → V-ed',
        exampleEn: 'Most subscribers felt [satisfied] with our faster response time.',
        exampleVi: 'Phần lớn người đăng ký cảm thấy hài lòng với tốc độ phản hồi nhanh hơn.'
      },
      {
        conditionVi: 'Trường hợp 2: Bổ nghĩa Danh từ chỉ Vật/Sự kiện mang tính chất gây ra cảm xúc → V-ing',
        exampleEn: 'Quarterly revenue figures showed an [encouraging] upward trend.',
        exampleVi: 'Số liệu doanh thu quý cho thấy một xu hướng đi lên đầy khích lệ.'
      }
    ],
    correctHighlight: 'impressed',
    commonTrap: 'Chọn impressive khi chủ ngữ là "The board" (ban giám đốc — chỉ người).',
    trapType: 'word_form'
  },
  {
    id: 'gram_relative_whose',
    tier: 3,
    title: 'Đại từ quan hệ sở hữu WHOSE & WHERE/WHICH',
    rule3Seconds: 'Giữa 2 danh từ [N1] + [___] + [N2 (không mạo từ)] → 99% chọn WHOSE.',
    formulaPattern: 'N1 (Person/Company) + [whose] + N2 + Verb',
    explanationVi: 'Whose thay thế cho sở hữu (his/her/its/their) nên danh từ đi sau whose không bao giờ có mạo từ a/an/the phía trước.',
    exampleSentence: 'We partnered with a vendor [whose] delivery fleet operates nationwide.',
    exampleVi: 'Chúng tôi hợp tác với một nhà cung cấp mà đội xe giao hàng của họ hoạt động trên toàn quốc.',
    cases: [
      {
        conditionVi: 'Whose + N2 (N1 sở hữu N2 — không dùng mạo từ a/the trước N2)',
        exampleEn: 'Mr. Cho is the engineer [whose] patent boosted battery life.',
        exampleVi: 'Ông Cho là kỹ sư mà bằng sáng chế của ông ấy đã tăng tuổi thọ pin.'
      },
      {
        conditionVi: 'Where (+ S + V đầy đủ, thay cho in/at which) vs Which (+ V hoặc thiếu O)',
        exampleEn: 'This is the plant [where] all hybrid engines are assembled.',
        exampleVi: 'Đây là nhà máy nơi toàn bộ động cơ lai được lắp ráp.'
      }
    ],
    correctHighlight: 'whose',
    commonTrap: 'Chọn which hoặc who dù giữa hai danh từ có quan hệ sở hữu.',
    trapType: 'preposition_conj'
  },
  {
    id: 'gram_reduced_relative',
    tier: 3,
    title: 'Rút gọn Mệnh đề Quan hệ (V-ing vs V3/ed)',
    rule3Seconds: 'Danh từ + [___] + Tân ngữ → V-ing (chủ động) | Danh từ + [___] + Giới từ/Hết câu → V3 (bị động).',
    formulaPattern: 'Noun + [V-ing + O] | Noun + [V3/ed + Prep]',
    explanationVi: 'Dạng bài cực kỳ phổ biến ở Band 600+: nhìn sau chỗ trống để xem hành động là chủ động hay bị động khi câu đã có động từ chính ở phía sau.',
    exampleSentence: 'Any merchandise [damaged] during transit will be replaced at no cost.',
    exampleVi: 'Bất kỳ hàng hóa nào bị hư hỏng trong lúc vận chuyển sẽ được thay thế miễn phí.',
    cases: [
      {
        conditionVi: 'Rút gọn Chủ động: Danh từ + [V-ing] + Tân ngữ (thực hiện hành động)',
        exampleEn: 'Applicants [seeking] managerial roles must attach two references.',
        exampleVi: 'Các ứng viên tìm kiếm vị trí quản lý phải đính kèm hai thư giới thiệu.'
      },
      {
        conditionVi: 'Rút gọn Bị động: Danh từ + [V3/ed] + Giới từ (chịu tác động)',
        exampleEn: 'Revisions [proposed] by the committee will take effect in July.',
        exampleVi: 'Những sửa đổi được đề xuất bởi ủy ban sẽ có hiệu lực vào tháng 7.'
      }
    ],
    correctHighlight: 'damaged',
    commonTrap: 'Chọn động từ chia thì "damages" khiến câu có 2 động từ chính không có liên từ.',
    trapType: 'tense_voice'
  },
  {
    id: 'gram_correlative',
    tier: 3,
    title: 'Liên từ Tương Quan (Cặp Đôi Bắt Buộc)',
    rule3Seconds: 'Thấy "and" → Both | Thấy "or" → Either | Thấy "nor" → Neither | Thấy "but also" → Not only.',
    formulaPattern: 'both A and B | either A or B | neither A nor B | not only A but also B',
    explanationVi: 'Với neither..nor và either..or, động từ chia theo chủ ngữ đứng gần động từ nhất (B).',
    exampleSentence: 'The conference pass covers [both] the keynote workshops and the networking banquet.',
    exampleVi: 'Thẻ hội nghị bao gồm cả các buổi hội thảo chuyên đề lẫn tiệc giao lưu buổi tối.',
    cases: [
      {
        conditionVi: 'Both A and B → luôn chia động từ SỐ NHIỀU',
        exampleEn: '[Both] the HR director and the CFO are attending Friday’s town hall.',
        exampleVi: 'Cả Giám đốc Nhân sự và Giám đốc Tài chính đều tham dự cuộc họp thứ Sáu.'
      },
      {
        conditionVi: 'Either A or B / Neither A nor B / Not only A but also B → Động từ chia theo B',
        exampleEn: 'Neither the regional director nor the local clerks [were] notified early.',
        exampleVi: 'Cả giám đốc khu vực lẫn các nhân viên địa phương đều không được báo sớm (chia theo clerks).'
      }
    ],
    correctHighlight: 'both',
    commonTrap: 'Chọn either đi với "and" hoặc neither đi với "or".',
    trapType: 'preposition_conj'
  },
  {
    id: 'gram_to_ving',
    tier: 3,
    title: 'Bẫy "TO + V-ing" (Cụm Giới Từ Kết Thúc Bằng TO)',
    rule3Seconds: 'Gặp "look forward to / be committed to / be dedicated to / prior to / object to" → Chọn V-ing!',
    formulaPattern: 'look forward to / be dedicated to / prior to + [V-ing / Noun]',
    explanationVi: 'Trong các cụm này, "to" là giới từ chứ không phải "to V nguyên mẫu", là bẫy đánh lừa rất nhiều thí sinh 500–650.',
    exampleSentence: 'Our engineering division is committed to [reducing] carbon emissions by 30%.',
    exampleVi: 'Bộ phận kỹ thuật của chúng tôi cam kết giảm lượng khí thải carbon xuống 30%.',
    cases: [
      {
        conditionVi: 'Các cụm cố định đi với + V-ing: look forward to, be dedicated/committed/devoted to, object to, be accustomed/used to',
        exampleEn: 'We look forward to [welcoming] you at our Tokyo branch.',
        exampleVi: 'Chúng tôi mong được chào đón bạn tại chi nhánh Tokyo.'
      },
      {
        conditionVi: 'Cụm giới từ thời gian: prior to + [V-ing / Danh từ] (= before)',
        exampleEn: 'Prior to [signing] any lease agreement, please consult legal counsel.',
        exampleVi: 'Trước khi ký bất kỳ hợp đồng thuê nào, hãy tham vấn cố vấn pháp lý.'
      }
    ],
    correctHighlight: 'reducing',
    commonTrap: 'Thấy "to" liền phản xạ chọn V-inf "reduce".',
    trapType: 'word_form'
  },
  {
    id: 'gram_pronoun_those',
    tier: 3,
    title: 'Đại từ chỉ định THOSE (+ who / V-ing / V3)',
    rule3Seconds: 'Đứng đầu câu trước "who + V(số nhiều)" hoặc "interested in / wishing to" → Chọn THOSE.',
    formulaPattern: '[Those] + who / V-ing / V3 (meaning: những người mà...)',
    explanationVi: 'Trong văn bản thông báo TOEIC, "Those" được dùng thay cho "People" với nghĩa trang trọng "Những người...". Không dùng "They who" hay "Them who".',
    exampleSentence: '[Those] wishing to attend the morning seminar should register online by Tuesday.',
    exampleVi: 'Những người mong muốn tham dự hội thảo buổi sáng nên đăng ký trực tuyến trước thứ Ba.',
    cases: [
      {
        conditionVi: 'Those + V-ing / Adj (rút gọn của Those who are/do...)',
        exampleEn: '[Those] interested in volunteering should sign the lobby roster.',
        exampleVi: 'Những ai quan tâm đến việc tình nguyện nên ký tên vào danh sách ở sảnh.'
      },
      {
        conditionVi: 'Those + who + V(số nhiều)',
        exampleEn: '[Those] who arrive early receive complimentary priority seating.',
        exampleVi: 'Những người đến sớm sẽ nhận được chỗ ngồi ưu tiên miễn phí.'
      }
    ],
    correctHighlight: 'Those',
    commonTrap: 'Chọn "They" hoặc "Anyone" (sai số ít/nhiều với wishing/who).',
    trapType: 'vocab_meaning'
  },
  {
    id: 'gram_future_perfect',
    tier: 4,
    title: 'Thì Tương Lai Hoàn Thành với "By the time"',
    rule3Seconds: 'Thấy "By the time + S + V(hiện tại)" hoặc "By next month/year" → Chọn WILL HAVE + V3.',
    formulaPattern: 'By the time + S + V(present) + , S + [will have + V3]',
    explanationVi: 'Diễn tả hành động sẽ hoàn tất trước một thời điểm cụ thể trong tương lai.',
    exampleSentence: 'By the time the CEO arrives from London, the audit team [will have finalized] the report.',
    exampleVi: 'Vào lúc CEO từ London tới nơi, đội kiểm toán sẽ đã hoàn tất xong bản báo cáo rồi.',
    cases: [
      {
        conditionVi: 'By the time + S + V(Hiện tại đơn) → Mệnh đề chính chia [will have + V3]',
        exampleEn: 'By the time contractors finish painting, the new desks [will have arrived].',
        exampleVi: 'Trước lúc thợ sơn xong, bàn làm việc mới sẽ đã được giao tới.'
      },
      {
        conditionVi: 'Mốc tương lai có "By" đứng đầu (By the end of Q4 / By next June)',
        exampleEn: 'By next year, the company [will have opened] twelve regional warehouses.',
        exampleVi: 'Tính đến năm tới, công ty sẽ đã mở được mười hai nhà kho khu vực.'
      }
    ],
    correctHighlight: 'will have finalized',
    commonTrap: 'Chọn thì tương lai đơn "will finalize" hoặc hiện tại hoàn thành "has finalized".',
    trapType: 'tense_voice'
  },
  {
    id: 'gram_conditional_inversion',
    tier: 4,
    title: 'Đảo Ngữ Câu Điều Kiện (SHOULD / WERE / HAD)',
    rule3Seconds: 'Đầu câu có [___] + S + V(nguyên mẫu) + , S + will/can/please → Chọn SHOULD (thay cho If).',
    formulaPattern: 'Should + S + V(inf) (Loại 1) | Were + S + to V (Loại 2) | Had + S + V3 (Loại 3)',
    explanationVi: 'Trong email trang trọng của TOEIC Part 5/6, "Should you have any questions..." = "If you should have any questions...".',
    exampleSentence: '[Should] you require technical assistance, please contact extension 402.',
    exampleVi: 'Nếu quý khách cần hỗ trợ kỹ thuật, vui lòng liên hệ số máy nhánh 402.',
    cases: [
      {
        conditionVi: 'Đảo ngữ ĐK Loại 1: Should + S + V(nguyên mẫu), Please V / S will V',
        exampleEn: '[Should] your shipment arrive damaged, notify customer care within 48 hours.',
        exampleVi: 'Nếu kiện hàng của bạn đến nơi bị hư hỏng, hãy báo cho CSKH trong vòng 48 giờ.'
      },
      {
        conditionVi: 'Đảo ngữ ĐK Loại 3: Had + S + (not) + V3, S + would have V3',
        exampleEn: '[Had] we invested earlier, our market share would have doubled.',
        exampleVi: 'Nếu chúng ta đầu tư sớm hơn thì thị phần đã tăng gấp đôi.'
      }
    ],
    correctHighlight: 'Should',
    commonTrap: 'Chọn "If" khi động từ không chia phù hợp hoặc nhầm "Would/Could" đầu câu.',
    trapType: 'tense_voice'
  },
  {
    id: 'gram_subjunctive',
    tier: 4,
    title: 'Thức Giả Định (Bỏ -s và -ed sau THAT)',
    rule3Seconds: 'Thấy "suggest / recommend / insist / essential / imperative + that + S + [___]" → Chọn V-NGUYÊN MẪU!',
    formulaPattern: 'recommend/require/essential + that + S + (should) + [V-bare / be + V3]',
    explanationVi: 'Dù chủ ngữ sau "that" là số ít (he, the manager) hay câu chia quá khứ (suggested), động từ ở mệnh đề sau vẫn giữ nguyên mẫu không "to".',
    exampleSentence: 'The safety inspector recommended that the faulty valve [be] replaced immediately.',
    exampleVi: 'Thanh tra an toàn kiến nghị rằng chiếc van hỏng phải được thay thế ngay lập tức.',
    cases: [
      {
        conditionVi: 'Thể chủ động giả định: Động từ cầu khiến + that + S + V(nguyên mẫu không s/ed)',
        exampleEn: 'Company policy requires that every visitor [sign] the confidentiality log.',
        exampleVi: 'Chính sách công ty yêu cầu mỗi khách đến đều phải ký sổ bảo mật (không chia signs).'
      },
      {
        conditionVi: 'Thể bị động giả định: ... that + S + [be + V3/ed]',
        exampleEn: 'It is imperative that all confidential files [be] encrypted immediately.',
        exampleVi: 'Điều tối quan trọng là mọi tập tin mật phải được mã hóa ngay.'
      }
    ],
    correctHighlight: 'be',
    commonTrap: 'Chia động từ "is" hoặc "was" theo chủ ngữ "valve".',
    trapType: 'tense_voice'
  },
  {
    id: 'gram_comparative_emph',
    tier: 4,
    title: 'Trạng từ Nhấn mạnh So sánh hơn',
    rule3Seconds: 'Thấy [___] + more + Adj / Adj-er → Chọn MUCH / FAR / EVEN / SIGNIFICANTLY (Cấm chọn VERY!).',
    formulaPattern: '[much / far / even / considerably] + Adj-er / more + Adj',
    explanationVi: '"Very" và "so" chỉ đi với tính từ thường, tuyệt đối không đứng trước dạng so sánh hơn.',
    exampleSentence: 'The redesigned tablet is [considerably] lighter than the previous generation.',
    exampleVi: 'Chiếc máy tính bảng thiết kế mới nhẹ hơn đáng kể so với thế hệ trước.',
    cases: [
      {
        conditionVi: 'Nhấn mạnh So sánh Hơn: much / far / even / considerably / significantly + Adj-er / more + Adj',
        exampleEn: 'Automated sorting is [far] more accurate than manual labeling.',
        exampleVi: 'Phân loại tự động chính xác hơn rất nhiều so với dán nhãn thủ công.'
      },
      {
        conditionVi: 'Nhấn mạnh So sánh Bằng / Thường: very / extremely + Adj gốc (không -er)',
        exampleEn: 'Client feedback has been [extremely] positive since March.',
        exampleVi: 'Phản hồi khách hàng vô cùng tích cực kể từ tháng Ba.'
      }
    ],
    correctHighlight: 'considerably',
    commonTrap: 'Chọn "very" hoặc "too" đứng trước tính từ so sánh hơn.',
    trapType: 'word_form'
  },
  {
    id: 'gram_causative',
    tier: 4,
    title: 'Cấu trúc Sai Khiến (Have / Get / Make)',
    rule3Seconds: 'have + Người + [V-bare] | get + Người + [to V] | have/get + Vật + [V3/ed].',
    formulaPattern: 'have + sb + V | get + sb + to V | have/get + sth + V3',
    explanationVi: 'Phân biệt nhanh dựa vào tân ngữ đứng sau have/get là Người hay Vật.',
    exampleSentence: 'Management had an external firm [redesign] the corporate website.',
    exampleVi: 'Ban quản lý đã thuê một công ty bên ngoài thiết kế lại trang web doanh nghiệp.',
    cases: [
      {
        conditionVi: 'Have + Người + V(nguyên mẫu) vs Get + Người + to V',
        exampleEn: 'We got a certified technician [to inspect] all warehouse forklifts.',
        exampleVi: 'Chúng tôi nhờ kỹ thuật viên có chứng chỉ đến kiểm tra toàn bộ xe nâng.'
      },
      {
        conditionVi: 'Have / Get + Vật + V3/ed (Nhờ cái gì ĐƯỢC làm)',
        exampleEn: 'Ms. Sato had the quarterly brochures [printed] by a local vendor.',
        exampleVi: 'Cô Sato cho in (nhờ được in) tập tài liệu giới thiệu bởi nhà in địa phương.'
      }
    ],
    correctHighlight: 'redesign',
    commonTrap: 'Chọn "to redesign" sau cấu trúc "have someone...".',
    trapType: 'word_form'
  },
  {
    id: 'gram_inversion_negative',
    tier: 5,
    title: 'Đảo Ngữ Phủ Định (Not until / Only after / Seldom)',
    rule3Seconds: 'Đầu câu có Not only / Never / Rarely / Only when → Mệnh đề chính đảo Trợ động từ lên trước Chủ ngữ.',
    formulaPattern: 'Negative Adverb + [Aux/Modal + S + V]',
    explanationVi: 'Xuất hiện ở câu phân loại Band 850–990. Chỉ đảo ngữ ở mệnh đề chính (với Not until / Only after thì đảo ở mệnh đề thứ 2).',
    exampleSentence: 'Not until the final contract was signed [did] the suppliers release the shipment.',
    exampleVi: 'Mãi đến khi hợp đồng cuối được ký xong thì các nhà cung cấp mới cho xuất kho lô hàng.',
    cases: [
      {
        conditionVi: 'Trường hợp 1: Trạng từ phủ định đứng ngay đầu câu (Never, Rarely, Seldom, Not only) → Đảo luôn ngay sau nó',
        exampleEn: 'Rarely [have] regional branches achieved 140% of their target.',
        exampleVi: 'Hiếm khi các chi nhánh khu vực đạt tới 140% chỉ tiêu đề ra.'
      },
      {
        conditionVi: 'Trường hợp 2: Not until / Only after + [Mệnh đề 1 (không đảo)] + [Mệnh đề 2 (ĐẢO NGỮ)]',
        exampleEn: 'Only after testing concluded [did] engineers approve public release.',
        exampleVi: 'Chỉ sau khi kiểm thử kết thúc, các kỹ sư mới phê duyệt phát hành rộng rãi.'
      }
    ],
    correctHighlight: 'did',
    commonTrap: 'Không đảo "did" mà viết xuôi "the suppliers released".',
    trapType: 'tense_voice'
  },
  {
    id: 'gram_provided_that',
    tier: 5,
    title: 'Liên từ Điều kiện Nâng cao (Provided that / Unless / As long as)',
    rule3Seconds: 'Provided that / As long as = If (miễn là) | Unless = If...not (trừ khi) | In case = phòng khi.',
    formulaPattern: 'Provided (that) / As long as / On condition that + S + V',
    explanationVi: 'Các từ nối điều kiện này thường thay thế hoàn toàn cho "If" trong câu hỏi nghĩa Part 5 & Part 6.',
    exampleSentence: 'Refunds are issued in full, [provided that] the item remains in sealed packaging.',
    exampleVi: 'Tiền hoàn lại được cấp đủ 100%, với điều kiện là sản phẩm vẫn còn nguyên bao bì niêm phong.',
    cases: [
      {
        conditionVi: 'Provided that / As long as / On condition that (= If — Miễn là)',
        exampleEn: 'You may exchange vouchers [as long as] the expiration date has not passed.',
        exampleVi: 'Bạn có thể đổi phiếu ưu đãi miễn là chưa quá ngày hết hạn.'
      },
      {
        conditionVi: 'Unless (= If... not — Trừ phi) & In case (= Phòng trường hợp)',
        exampleEn: 'Please pack extra brochures [in case] attendance exceeds 200 guests.',
        exampleVi: 'Vui lòng đóng thêm tài liệu phòng trường hợp số khách vượt 200 người.'
      }
    ],
    correctHighlight: 'provided that',
    commonTrap: 'Nhầm nghĩa "unless" (trừ khi) với "provided that" (miễn là).',
    trapType: 'preposition_conj'
  }
];

export const CONFUSING_PAIRS: ConfusingPairItem[] = [
  {
    id: 'pair_1',
    pair: ['economic', 'economical'],
    meanings: ['thuộc về kinh tế', 'tiết kiệm (chi phí, nhiên liệu)'],
    tipVi: 'Nhớ: economic = kinh tế vĩ mô; economical = tiết kiệm tiền/xăng.',
    example: 'Hybrid delivery vans are far more economical for urban routes.',
    tier: 3
  },
  {
    id: 'pair_2',
    pair: ['affect', 'effect'],
    meanings: ['động từ: tác động lên', 'danh từ: sự ảnh hưởng / hiệu quả'],
    tipVi: 'Affect (V) bắt đầu bằng A (Action); Effect (N) thường đứng sau the/an/positive.',
    example: 'Supply delays will directly affect our Q3 earnings.',
    tier: 2
  },
  {
    id: 'pair_3',
    pair: ['ensure', 'insure'],
    meanings: ['đảm bảo chắc chắn', 'mua/bán bảo hiểm'],
    tipVi: 'Ensure = make sure; Insure = insurance (bảo hiểm).',
    example: 'Please double-check the address to ensure timely delivery.',
    tier: 3
  },
  {
    id: 'pair_4',
    pair: ['rise', 'raise'],
    meanings: ['nội động từ: tự tăng lên (no O)', 'ngoại động từ: nâng cái gì lên (+ O)'],
    tipVi: 'Thấy tân ngữ phía sau (prices, funds, salaries) → chọn RAISE.',
    example: 'The charity dinner helped raise $50,000 for local schools.',
    tier: 2
  },
  {
    id: 'pair_5',
    pair: ['beside', 'besides'],
    meanings: ['giới từ: bên cạnh (vị trí)', 'trạng từ/giới từ: ngoài ra, bên cạnh đó'],
    tipVi: 'Có "s" (besides) = thêm vào đó (in addition to). Không "s" = cạnh bên (next to).',
    example: 'Besides fluency in English, candidates should know Excel.',
    tier: 3
  },
  {
    id: 'pair_6',
    pair: ['compliment', 'complement'],
    meanings: ['lời khen ngợi', 'bổ sung hoàn hảo cho nhau'],
    tipVi: 'Compliment (chữ i = "I like it" = khen); Complement (chữ e = "complete" = bổ sung).',
    example: 'This analytics plug-in complements our core CRM dashboard.',
    tier: 5
  },
  {
    id: 'pair_7',
    pair: ['comprehensive', 'comprehensible'],
    meanings: ['toàn diện, đầy đủ mọi mặt', 'dễ hiểu, có thể hiểu được'],
    tipVi: 'Comprehensive report/guide (toàn diện) xuất hiện cực dày trong TOEIC.',
    example: 'New hires receive a comprehensive orientation booklet.',
    tier: 4
  },
  {
    id: 'pair_8',
    pair: ['considerable', 'considerate'],
    meanings: ['đáng kể, lớn (số lượng/chi phí)', 'ân cần, chu đáo (tính cách người)'],
    tipVi: 'Considerable + amount/cost/time; Considerate + person/staff.',
    example: 'Upgrading the warehouse required a considerable financial investment.',
    tier: 4
  }
];

export const PARAPHRASE_MATRIX: ParaphrasePair[] = [
  { id: 'pp_1', audioOrPassagePhrase: 'reimburse employees', questionOptionPhrase: 'pay back staff expenses', meaningVi: 'hoàn trả chi phí cho nhân viên', frequency: 'Rất cao' },
  { id: 'pp_2', audioOrPassagePhrase: 'prior to departure', questionOptionPhrase: 'before leaving', meaningVi: 'trước khi khởi hành', frequency: 'Rất cao' },
  { id: 'pp_3', audioOrPassagePhrase: 'complimentary refreshments', questionOptionPhrase: 'free drinks and snacks', meaningVi: 'đồ uống và ăn nhẹ miễn phí', frequency: 'Rất cao' },
  { id: 'pp_4', audioOrPassagePhrase: 'postpone the workshop', questionOptionPhrase: 'reschedule / delay the training', meaningVi: 'hoãn / dời lịch buổi tập huấn', frequency: 'Rất cao' },
  { id: 'pp_5', audioOrPassagePhrase: 'under renovation', questionOptionPhrase: 'being remodeled / repaired', meaningVi: 'đang được cải tạo / sửa chữa', frequency: 'Rất cao' },
  { id: 'pp_6', audioOrPassagePhrase: 'mandatory attendance', questionOptionPhrase: 'required to participate', meaningVi: 'bắt buộc phải tham dự', frequency: 'Rất cao' },
  { id: 'pp_7', audioOrPassagePhrase: 'out of stock', questionOptionPhrase: 'currently unavailable / sold out', meaningVi: 'hiện tại đang hết hàng', frequency: 'Cao' },
  { id: 'pp_8', audioOrPassagePhrase: 'notify in advance', questionOptionPhrase: 'inform beforehand', meaningVi: 'thông báo trước', frequency: 'Cao' },
  { id: 'pp_9', audioOrPassagePhrase: 'at no additional charge', questionOptionPhrase: 'included for free', meaningVi: 'không tính thêm phụ phí', frequency: 'Rất cao' },
  { id: 'pp_10', audioOrPassagePhrase: 'streamline workflow', questionOptionPhrase: 'make processes more efficient', meaningVi: 'tinh gọn quy trình làm việc', frequency: 'Cao' },
  { id: 'pp_11', audioOrPassagePhrase: 'adjacent to the lobby', questionOptionPhrase: 'next to the reception hall', meaningVi: 'nằm ngay cạnh sảnh chính', frequency: 'Cao' },
  { id: 'pp_12', audioOrPassagePhrase: 'defective merchandise', questionOptionPhrase: 'faulty or damaged items', meaningVi: 'hàng hóa bị lỗi / hư hỏng', frequency: 'Rất cao' },
  { id: 'pp_13', audioOrPassagePhrase: 'exceed expectations', questionOptionPhrase: 'perform better than predicted', meaningVi: 'vượt qua kỳ vọng ban đầu', frequency: 'Cao' },
  { id: 'pp_14', audioOrPassagePhrase: 'eligible for a refund', questionOptionPhrase: 'qualifies to get money back', meaningVi: 'đủ điều kiện nhận hoàn tiền', frequency: 'Rất cao' },
  { id: 'pp_15', audioOrPassagePhrase: 'reach full capacity', questionOptionPhrase: 'all seats/slots are taken', meaningVi: 'đã kín chỗ / tối đa công suất', frequency: 'Nâng cao' },
  { id: 'pp_16', audioOrPassagePhrase: 'submit a resume', questionOptionPhrase: 'apply for a job opening', meaningVi: 'nộp hồ sơ ứng tuyển', frequency: 'Rất cao' }
];
