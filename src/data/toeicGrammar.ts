import { ToeicTierLevel, ToeicTrapType } from '../types';

export interface ToeicGrammarFormula {
  id: string;
  tier: ToeicTierLevel;
  title: string;
  rule3Seconds: string;
  formulaPattern: string;
  explanationVi: string;
  exampleSentence: string;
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
