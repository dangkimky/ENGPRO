import { ToeicPartNumber, ToeicTierLevel } from '../types';

export interface RoadmapExitStandard {
  minListening: number;
  minReading: number;
  minTotal: number;
  minPartAccuracyPct: number;
  maxPart5Seconds: number;
  minToeicWords: number;
  outcomeSummaryVi: string;
}

export interface RoadmapGrammarCheck {
  id: string;
  tier: ToeicTierLevel;
  question: string;
  options: string[];
  correctAnswer: number;
  explanationVi: string;
}

export interface RoadmapNodeSpec {
  id: string;
  label: string;
  desc: string;
  outcomeTagVi: string;
  kind: 'guide' | 'vocab' | 'grammar' | 'listening' | 'reading' | 'boss';
  focusPart?: ToeicPartNumber;
  vocabIds?: number[];
  formulaIds?: string[];
}

export interface RoadmapTierSpec {
  tier: ToeicTierLevel;
  badge: string;
  title: string;
  scoreRange: string;
  targetSubtitle: string;
  gradient: string;
  accentColor: string;
  exitStandard: RoadmapExitStandard;
  nodes: RoadmapNodeSpec[];
}

export const TOEIC_ROADMAP_TIERS: RoadmapTierSpec[] = [
  {
    tier: 1,
    badge: 'CẤP 1',
    title: 'Foundation — Xây Móng Nền Tảng 350+',
    scoreRange: '0 → 350+',
    targetSubtitle: 'Chiến thuật Part 1 & 2 cơ bản • 8 Từ loại cốt lõi • Từ vựng Văn phòng & Công việc',
    gradient: 'from-emerald-500 to-teal-600',
    accentColor: 'emerald',
    exitStandard: {
      minListening: 185,
      minReading: 165,
      minTotal: 350,
      minPartAccuracyPct: 60,
      maxPart5Seconds: 30,
      minToeicWords: 16,
      outcomeSummaryVi: 'Nghe bắt từ khóa hành động Part 1, phân biệt câu hỏi Wh- Part 2 và nhận diện đúng 4 từ loại chính trong Part 5.'
    },
    nodes: [
      {
        id: 't1_guide_p1',
        label: 'Hướng Dẫn Chiến Thuật Part 1 & Part 5 Cơ Bản',
        desc: 'Quy trình phân tích tranh tả người/vật 3 bước & mẹo tách Danh–Động–Tính–Trạng.',
        outcomeTagVi: 'Nắm quy trình',
        kind: 'guide',
        focusPart: 1
      },
      {
        id: 't1_vocab_office',
        label: 'Từ Vựng Công Sở & Quy Trình (Nhóm 1)',
        desc: 'Agenda, Expand, Confirm, Notify, Reschedule, Purchase... tự lưu vào Thư viện SRS.',
        outcomeTagVi: '+8 từ cốt lõi',
        kind: 'vocab',
        vocabIds: [5001, 5003, 5097, 5099, 5100, 5101, 5041, 5042]
      },
      {
        id: 't1_gram_wordform',
        label: 'Ngữ Pháp Nền: Vị Trí Danh Từ & Trạng Từ',
        desc: 'Học 2 công thức 3s nền tảng + làm Mini-Quiz 3 câu xác nhận hiểu bản chất.',
        outcomeTagVi: 'Pass Quiz ≥67%',
        kind: 'grammar',
        formulaIds: ['gram_wordform_noun', 'gram_wordform_adv']
      },
      {
        id: 't1_listen_p1',
        label: 'Thực Chiến Nghe Part 1 (Mô Tả Tranh)',
        desc: 'Luyện nghe 4 giọng US/UK/AU/CA phân biệt hành động đang làm và trạng thái tĩnh.',
        outcomeTagVi: 'Độ chính xác ≥65%',
        kind: 'listening',
        focusPart: 1
      },
      {
        id: 't1_vocab_logistics',
        label: 'Từ Vựng Nhân Sự & Hàng Hóa Cơ Bản (Nhóm 2)',
        desc: 'Củng cố từ vựng tuyển dụng, kho vận, họp hành xuất hiện nhiều nhất ở Band 350+.',
        outcomeTagVi: '+8 từ cốt lõi',
        kind: 'vocab',
        vocabIds: [5033, 5034, 5057, 5058, 5065, 5066, 5073, 5089]
      },
      {
        id: 't1_gram_sv',
        label: 'Ngữ Pháp Nền: Hòa Hợp Chủ–Vị Qua Cụm Giới Từ',
        desc: 'Mẹo gạch bỏ cụm "of/with/in" để chia động từ chuẩn theo Chủ ngữ chính.',
        outcomeTagVi: 'Công thức 3s',
        kind: 'grammar',
        formulaIds: ['gram_sv_agreement']
      },
      {
        id: 't1_read_p5',
        label: 'Thực Chiến Bắn Tỉa Part 5 Nền Tảng',
        desc: 'Rèn tốc độ giải câu Từ loại & Chủ-vị Part 5 dưới 25 giây/câu.',
        outcomeTagVi: 'Tốc độ ≤25s/câu',
        kind: 'reading',
        focusPart: 5
      },
      {
        id: 't1_boss',
        label: 'Boss Gate Cấp 1 — Chuẩn Đầu Ra 350+',
        desc: 'Thử thách 3 mạng tổng hợp kiến thức Cấp 1 để mở khóa Cấp 2.',
        outcomeTagVi: 'Hạ Boss Cấp 1',
        kind: 'boss'
      }
    ]
  },
  {
    tier: 2,
    badge: 'CẤP 2',
    title: 'Target 450+ — Chuẩn Đầu Ra Cơ Bản',
    scoreRange: '350 → 450+',
    targetSubtitle: 'Phá bẫy đồng âm Part 2 • Bị động & Giới từ/Liên từ • Đọc Email & Thông báo đơn',
    gradient: 'from-sky-500 to-blue-600',
    accentColor: 'sky',
    exitStandard: {
      minListening: 240,
      minReading: 210,
      minTotal: 450,
      minPartAccuracyPct: 68,
      maxPart5Seconds: 24,
      minToeicWords: 40,
      outcomeSummaryVi: 'Loại trừ thành thạo bẫy lặp âm Part 2, chia đúng thể Bị động, phân biệt Giới từ vs Liên từ và đọc hiểu văn bản đơn Part 7.'
    },
    nodes: [
      {
        id: 't2_guide_p2',
        label: 'Hướng Dẫn Phá Bẫy Đồng Âm & Câu Đuôi Part 2',
        desc: 'Chiến thuật 2 chữ đầu tiên, loại Yes/No trong câu Wh- và cách bắt câu trần thuật.',
        outcomeTagVi: 'Chiến thuật P2',
        kind: 'guide',
        focusPart: 2
      },
      {
        id: 't2_vocab_office2',
        label: 'Từ Vựng Hợp Tác & Vận Hành (Nhóm 3)',
        desc: 'Collaborate, Competitor, Enclosure, Inventory, Renovate, Complimentary...',
        outcomeTagVi: '+8 từ Band 450',
        kind: 'vocab',
        vocabIds: [5002, 5004, 5098, 5102, 5104, 5110, 5017, 5025]
      },
      {
        id: 't2_gram_passive',
        label: 'Ngữ Pháp: Chủ Động vs Bị Động & Tính Từ -ing/-ed',
        desc: 'Nhận diện bị động thiếu tân ngữ & phân biệt cảm xúc người vs tính chất vật.',
        outcomeTagVi: 'Pass Quiz ≥67%',
        kind: 'grammar',
        formulaIds: ['gram_passive_cue', 'gram_participle_adj', 'gram_number_of']
      },
      {
        id: 't2_listen_p2',
        label: 'Săn Bẫy Lặp Âm & Đồng Âm Part 2 (Đa Giọng)',
        desc: 'Luyện phản xạ 25 tình huống hỏi đáp giọng Anh–Úc–Mỹ–Canada.',
        outcomeTagVi: 'Độ chính xác ≥70%',
        kind: 'listening',
        focusPart: 2
      },
      {
        id: 't2_vocab_travel',
        label: 'Từ Vựng Du Lịch, Nhà Máy & Hóa Đơn (Nhóm 4)',
        desc: 'Các cụm từ lịch bay, kiểm tra chất lượng, gia hạn hợp đồng hay ra ở Part 2 & 7.',
        outcomeTagVi: '+8 từ Band 450',
        kind: 'vocab',
        vocabIds: [5009, 5010, 5049, 5050, 5067, 5068, 5074, 5082]
      },
      {
        id: 't2_gram_prep',
        label: 'Ngữ Pháp: Phân Biệt Liên Từ vs Giới Từ (Despite / Although)',
        desc: 'Giải nhanh các câu Although/Despite, Because/Due to, While/During, By/Until.',
        outcomeTagVi: 'Chốt bẫy nối câu',
        kind: 'grammar',
        formulaIds: ['gram_prep_vs_conj', 'gram_while_during']
      },
      {
        id: 't2_read_p5p7',
        label: 'Luyện Part 5 Tốc Độ & Đọc Email/Notice Đơn',
        desc: 'Thực hành quét thông tin chính trên giao diện đọc 2 cột Split-Pane.',
        outcomeTagVi: 'Tốc độ ≤22s/câu',
        kind: 'reading',
        focusPart: 5
      },
      {
        id: 't2_boss',
        label: 'Boss Gate Cấp 2 — Chuẩn Đầu Ra 450+',
        desc: 'Hoàn thành Boss 3 tim để mở khóa Cấp 3 (Chuẩn tốt nghiệp Đại học 600+).',
        outcomeTagVi: 'Hạ Boss Cấp 2',
        kind: 'boss'
      }
    ]
  },
  {
    tier: 3,
    badge: 'CẤP 3',
    title: 'Target 600+ — Chuẩn Tốt Nghiệp Đại Học',
    scoreRange: '450 → 600+',
    targetSubtitle: 'Rút gọn MĐQH • Câu Gián tiếp Part 2 • Part 3/4 Biểu đồ • Part 6 & Part 7 Kép',
    gradient: 'from-indigo-600 to-purple-600',
    accentColor: 'indigo',
    exitStandard: {
      minListening: 315,
      minReading: 285,
      minTotal: 600,
      minPartAccuracyPct: 75,
      maxPart5Seconds: 20,
      minToeicWords: 72,
      outcomeSummaryVi: 'Đọc kịp 21–24 câu trước khi nghe Part 3/4, làm chủ MĐQH rút gọn, bẫy "to + V-ing", nối câu Part 6 và đối chiếu 2 đoạn Part 7.'
    },
    nodes: [
      {
        id: 't3_guide_p3p6',
        label: 'Hướng Dẫn Chiến Thuật Part 3 Biểu Đồ & Part 6 Điền Câu',
        desc: 'Cách dò bảng biểu 2 chiều khi nghe Part 3 & nối đại từ thay thế trong Part 6.',
        outcomeTagVi: 'Chiến thuật 600+',
        kind: 'guide',
        focusPart: 3
      },
      {
        id: 't3_vocab_contracts',
        label: 'Từ Vựng Hợp Đồng, Tài Chính & Pháp Lý (Nhóm 5)',
        desc: 'Implement, Merge, Eligibility, Obligation, Authorize, Reimburse...',
        outcomeTagVi: '+8 từ Band 600',
        kind: 'vocab',
        vocabIds: [5005, 5006, 5103, 5106, 5107, 5108, 5109, 5113]
      },
      {
        id: 't3_gram_relative',
        label: 'Ngữ Pháp 600+: Rút Gọn MĐQH & Đại Từ WHOSE / THOSE',
        desc: 'Phân biệt N + V-ing (chủ động) vs N + V3 (bị động) và "Those wishing to...".',
        outcomeTagVi: 'Pass Quiz ≥67%',
        kind: 'grammar',
        formulaIds: ['gram_relative_whose', 'gram_reduced_relative', 'gram_pronoun_those']
      },
      {
        id: 't3_listen_p3',
        label: 'Thực Chiến Nghe Part 3 Hội Thoại & Bảng Biểu',
        desc: 'Luyện nghe 2–3 người đối thoại đổi giọng và bắt câu trả lời ghép cột biểu đồ.',
        outcomeTagVi: 'Độ chính xác ≥75%',
        kind: 'listening',
        focusPart: 3
      },
      {
        id: 't3_vocab_it_safety',
        label: 'Từ Vựng Công Nghệ, Bảo Hiểm & Dịch Vụ (Nhóm 6)',
        desc: 'Accommodate, Compatible, Precaution, Coverage, Evacuate, Sanitation...',
        outcomeTagVi: '+8 từ Band 600',
        kind: 'vocab',
        vocabIds: [5111, 5112, 5090, 5091, 5092, 5093, 5018, 5026]
      },
      {
        id: 't3_gram_correlative',
        label: 'Ngữ Pháp 600+: Liên Từ Tương Quan & Bẫy "TO + V-ing"',
        desc: 'Nhớ nhanh committed to / look forward to / prior to + V-ing & cặp Both/Neither.',
        outcomeTagVi: 'Phá bẫy To+Ving',
        kind: 'grammar',
        formulaIds: ['gram_correlative', 'gram_to_ving']
      },
      {
        id: 't3_read_p6p7',
        label: 'Thực Chiến Part 6 Điền Đoạn & Part 7 Đoạn Đơn/Kép',
        desc: 'Luyện Highlight dẫn chứng trực tiếp và nhận diện cụm Paraphrase ETS.',
        outcomeTagVi: 'Hoàn thành P6–7',
        kind: 'reading',
        focusPart: 6
      },
      {
        id: 't3_boss',
        label: 'Boss Gate Cấp 3 — Chuẩn Tốt Nghiệp 600+',
        desc: 'Chạm mốc 600+ TOEIC và mở khóa lộ trình Chuyên Viên 750+.',
        outcomeTagVi: 'Hạ Boss Cấp 3',
        kind: 'boss'
      }
    ]
  },
  {
    tier: 4,
    badge: 'CẤP 4',
    title: 'Target 750+ — Chuyên Viên Doanh Nghiệp',
    scoreRange: '600 → 750+',
    targetSubtitle: 'Giả định & Đảo ngữ Should/Were • Part 4 Hàm ý 1.1x • Part 7 Đoạn Kép & Ma Trận Paraphrase',
    gradient: 'from-amber-500 to-orange-600',
    accentColor: 'amber',
    exitStandard: {
      minListening: 395,
      minReading: 355,
      minTotal: 750,
      minPartAccuracyPct: 82,
      maxPart5Seconds: 17,
      minToeicWords: 96,
      outcomeSummaryVi: 'Xử lý chính xác câu Hàm ý trích dẫn Part 3–4 ở tốc độ 1.1x, nắm chắc Đảo ngữ ĐK/Thức Giả Định và đọc hiểu chéo 2–3 đoạn Part 7 kịp giờ 10-8-55.'
    },
    nodes: [
      {
        id: 't4_guide_p4p7',
        label: 'Hướng Dẫn Bắt Hàm Ý Part 4 & Đọc Chéo Double/Triple Part 7',
        desc: 'Kỹ thuật giải mã câu ngoặc kép & chiến lược ghép mã đơn/ngày giữa nhiều văn bản.',
        outcomeTagVi: 'Chiến thuật 750+',
        kind: 'guide',
        focusPart: 7
      },
      {
        id: 't4_vocab_finance',
        label: 'Từ Vựng Tài Chính, Chiến Lược & Nhân Khẩu (Nhóm 7)',
        desc: 'Feasible, Expedite, Demographic, Consensus, Hazardous, Fluctuate...',
        outcomeTagVi: '+8 từ Band 750',
        kind: 'vocab',
        vocabIds: [5007, 5105, 5114, 5118, 5094, 5029, 5030, 5038]
      },
      {
        id: 't4_gram_inversion',
        label: 'Ngữ Pháp 750+: Thức Giả Định & Đảo Ngữ Should / Were / Had',
        desc: 'Bắt bài "recommend that S + V(bare)" và đầu câu "Should you require...".',
        outcomeTagVi: 'Pass Quiz ≥67%',
        kind: 'grammar',
        formulaIds: ['gram_future_perfect', 'gram_conditional_inversion', 'gram_subjunctive']
      },
      {
        id: 't4_listen_p4',
        label: 'Thực Chiến Part 4 Voicemail & Thông Báo Tốc Độ Cao',
        desc: 'Luyện nghe thông báo thay đổi cổng/giờ và câu hỏi suy luận hành động tiếp theo.',
        outcomeTagVi: 'Độ chính xác ≥80%',
        kind: 'listening',
        focusPart: 4
      },
      {
        id: 't4_vocab_pairs',
        label: 'Từ Vựng Pháp Lý, Sản Xuất & Rủi Ro (Nhóm 8)',
        desc: 'Bộ từ phân loại điểm 700–850 trong các bài báo & hợp đồng doanh nghiệp.',
        outcomeTagVi: '+8 từ Band 750',
        kind: 'vocab',
        vocabIds: [5014, 5022, 5053, 5062, 5070, 5078, 5086, 5039]
      },
      {
        id: 't4_gram_causative',
        label: 'Ngữ Pháp 750+: Nhấn Mạnh So Sánh & Cấu Trúc Sai Khiến',
        desc: 'Phân biệt much/far + Adj-er (cấm very!) và have sb V vs get sb to V.',
        outcomeTagVi: 'Mẹo 3s nâng cao',
        kind: 'grammar',
        formulaIds: ['gram_comparative_emph', 'gram_causative']
      },
      {
        id: 't4_read_p7double',
        label: 'Thực Chiến Part 7 Đoạn Kép & Câu Phủ Định NOT/TRUE',
        desc: 'Tăng tốc tìm chứng cứ đối chiếu và né bẫy thông tin sai lệch.',
        outcomeTagVi: 'Độ chính xác ≥80%',
        kind: 'reading',
        focusPart: 7
      },
      {
        id: 't4_boss',
        label: 'Boss Gate Cấp 4 — Chuẩn Doanh Nghiệp 750+',
        desc: 'Hạ Boss Cấp 4 khẳng định năng lực Chuyên viên và mở Cấp 5 (990 Mastery).',
        outcomeTagVi: 'Hạ Boss Cấp 4',
        kind: 'boss'
      }
    ]
  },
  {
    tier: 5,
    badge: 'CẤP 5',
    title: 'Mastery 850–990 — Chinh Phục Đỉnh Cao ETS',
    scoreRange: '750 → 990',
    targetSubtitle: 'Cặp từ C1 dễ nhầm • Đảo ngữ phủ định • Nghe 1.2x • Triple Passages & Suy luận chéo',
    gradient: 'from-rose-600 via-purple-600 to-indigo-700',
    accentColor: 'rose',
    exitStandard: {
      minListening: 445,
      minReading: 405,
      minTotal: 850,
      minPartAccuracyPct: 88,
      maxPart5Seconds: 14,
      minToeicWords: 120,
      outcomeSummaryVi: 'Đạt chuẩn 850–990 toàn diện: không mất điểm ở cặp từ dễ nhầm C1, đảo ngữ phủ định, nghe đa giọng tốc độ cao và xử lý trọn vẹn cụm Triple Passages.'
    },
    nodes: [
      {
        id: 't5_guide_triple',
        label: 'Hướng Dẫn Xử Lý Cụm Triple Passages & Suy Luận Khó Part 7',
        desc: 'Kỹ năng liên kết Email + Bảng giá + Chat nội bộ dưới 4 phút/cụm 5 câu.',
        outcomeTagVi: 'Chiến thuật 990',
        kind: 'guide',
        focusPart: 7
      },
      {
        id: 't5_vocab_c1_a',
        label: 'Từ Vựng Thủ Khoa C1 — Pháp Lý & Tài Chính (Nhóm 9)',
        desc: 'Unprecedented, Stipulate, Lucrative, Contingent, Mitigate, Stringent...',
        outcomeTagVi: '+8 từ Band 900',
        kind: 'vocab',
        vocabIds: [5008, 5115, 5116, 5117, 5095, 5096, 5119, 5120]
      },
      {
        id: 't5_gram_neg_inv',
        label: 'Ngữ Pháp 900+: Đảo Ngữ Phủ Định (Not until / Only after)',
        desc: 'Nắm chắc trật tự đảo Trợ động từ ở mệnh đề chính & Liên từ điều kiện nâng cao.',
        outcomeTagVi: 'Pass Quiz ≥67%',
        kind: 'grammar',
        formulaIds: ['gram_inversion_negative', 'gram_provided_that']
      },
      {
        id: 't5_listen_speed',
        label: 'Luyện Tai Tốc Độ 1.2x Đa Giọng Úc/Anh (Part 2–4)',
        desc: 'Tăng khả năng nghe hiểu khi gặp từ nối nhanh & hàm ý ẩn dụ phức tạp.',
        outcomeTagVi: 'Độ chính xác ≥88%',
        kind: 'listening',
        focusPart: 4
      },
      {
        id: 't5_vocab_c1_b',
        label: 'Từ Vựng Thủ Khoa C1 — Quản Trị & Bảo Hiểm (Nhóm 10)',
        desc: 'Củng cố toàn bộ vốn từ phân loại câu 125–130 và Part 7 đoạn ba.',
        outcomeTagVi: '+8 từ Band 900',
        kind: 'vocab',
        vocabIds: [5015, 5016, 5024, 5032, 5040, 5048, 5056, 5064]
      },
      {
        id: 't5_gram_pairs',
        label: 'Tổng Ôn 8 Cặp Từ Dễ Nhầm & Ma Trận Paraphrase Kinh Điển',
        desc: 'Complement/Compliment, Economic/Economical, Considerable/Considerate...',
        outcomeTagVi: 'Chống mất điểm oan',
        kind: 'grammar',
        formulaIds: ['gram_inversion_negative', 'gram_provided_that']
      },
      {
        id: 't5_read_triple',
        label: 'Thực Chiến Triple Passages & Suy Luận Chéo Part 7',
        desc: 'Giải trọn bộ văn bản liên kết 3 nguồn và Highlight chứng cứ đối chiếu.',
        outcomeTagVi: 'Hoàn thành 90%+',
        kind: 'reading',
        focusPart: 7
      },
      {
        id: 't5_boss',
        label: 'Trùm Cuối 990 (Final Mastery Boss)',
        desc: 'Chinh phục huy hiệu Thủ Khoa TOEIC ENGPRO & mở khóa Kiểm định Đầu ra 850+.',
        outcomeTagVi: 'Vương miện 990',
        kind: 'boss'
      }
    ]
  }
];

/**
 * Interactive 3-question mini-checks embedded inside each Tier's Grammar Drawer
 * so learners verify comprehension of rules & traps before marking a grammar node complete.
 */
export const ROADMAP_GRAMMAR_CHECKS: Record<ToeicTierLevel, RoadmapGrammarCheck[]> = {
  1: [
    {
      id: 'rg_t1_1',
      tier: 1,
      question: 'We appreciate your prompt _______ with our external auditors during the annual review.',
      options: ['(A) cooperate', '(B) cooperative', '(C) cooperation', '(D) cooperatively'],
      correctAnswer: 2,
      explanationVi: 'Sau tính từ sở hữu "your" và tính từ "prompt" cần Danh từ trung tâm → (C) cooperation (sự hợp tác). Loại (A) động từ, (B) tính từ, (D) trạng từ.'
    },
    {
      id: 'rg_t1_2',
      tier: 1,
      question: 'The quality of all imported electronic parts _______ consistently high despite supply pressures.',
      options: ['(A) remain', '(B) remains', '(C) remaining', '(D) are remaining'],
      correctAnswer: 1,
      explanationVi: 'Gạch bỏ cụm giới từ "of all imported electronic parts", chủ ngữ chính là danh từ số ít "The quality" → chia động từ số ít (B) remains.'
    },
    {
      id: 'rg_t1_3',
      tier: 1,
      question: 'Overall factory productivity has _______ improved since we upgraded the conveyor system.',
      options: ['(A) significant', '(B) signify', '(C) significance', '(D) significantly'],
      correctAnswer: 3,
      explanationVi: 'Giữa trợ động từ "has" và động từ chính "improved" phải dùng Trạng từ bổ nghĩa → (D) significantly (đáng kể).'
    }
  ],
  2: [
    {
      id: 'rg_t2_1',
      tier: 2,
      question: 'All quarterly travel expense claims must be _______ to Accounting before the thirtieth.',
      options: ['(A) submit', '(B) submitted', '(C) submitting', '(D) submission'],
      correctAnswer: 1,
      explanationVi: 'Sau "must be" và phía sau không có tân ngữ trực tiếp (chỉ có giới từ "to Accounting") → dùng Bị động "be + V3" → (B) submitted (được nộp).'
    },
    {
      id: 'rg_t2_2',
      tier: 2,
      question: '_______ the unexpected storm warning, attendance at the regional expo exceeded 1,200 guests.',
      options: ['(A) Although', '(B) Because', '(C) Despite', '(D) While'],
      correctAnswer: 2,
      explanationVi: 'Phía sau chỗ trống là Cụm Danh từ ("the unexpected storm warning" — không có động từ chia thì) nên phải dùng Giới từ chỉ nhượng bộ → (C) Despite (Mặc dù).'
    },
    {
      id: 'rg_t2_3',
      tier: 2,
      question: 'Please return the signed equipment lease _______ Friday noon at the latest.',
      options: ['(A) by', '(B) until', '(C) during', '(D) while'],
      correctAnswer: 0,
      explanationVi: 'Hành động mang tính hoàn tất tại một thời điểm hạn chót ("return") đi với (A) by (trước/tại mốc). Dùng "until" cho hành động kéo dài liên tục.'
    }
  ],
  3: [
    {
      id: 'rg_t3_1',
      tier: 3,
      question: 'Any merchandise _______ during transit will be replaced at zero cost to the buyer.',
      options: ['(A) damage', '(B) damages', '(C) damaging', '(D) damaged'],
      correctAnswer: 3,
      explanationVi: 'Câu đã có động từ chính "will be replaced" phía sau → chỗ trống là rút gọn MĐQH bổ nghĩa "merchandise". Hàng hóa "bị làm hỏng" (bị động, sau có giới từ "during") → chọn (D) damaged.'
    },
    {
      id: 'rg_t3_2',
      tier: 3,
      question: 'Our research department is fully committed to _______ packaging waste by thirty percent.',
      options: ['(A) reduce', '(B) reducing', '(C) reduced', '(D) reduction of'],
      correctAnswer: 1,
      explanationVi: 'Cụm "be committed to" chứa "to" là giới từ, theo sau bởi Danh từ hoặc V-ing (có tân ngữ "packaging waste") → chọn (B) reducing.'
    },
    {
      id: 'rg_t3_3',
      tier: 3,
      question: 'We signed an agreement with a logistics firm _______ delivery fleet covers every province.',
      options: ['(A) who', '(B) which', '(C) whose', '(D) whom'],
      correctAnswer: 2,
      explanationVi: 'Giữa hai danh từ ("a logistics firm" và "delivery fleet" không có mạo từ) mang nghĩa sở hữu "công ty có đội xe..." → dùng (C) whose.'
    }
  ],
  4: [
    {
      id: 'rg_t4_1',
      tier: 4,
      question: 'The facility inspector strongly recommended that the faulty pressure valve _______ replaced today.',
      options: ['(A) is', '(B) was', '(C) be', '(D) will be'],
      correctAnswer: 2,
      explanationVi: 'Sau động từ cầu khiến "recommended that + S", dùng Thức Giả Định giữ động từ ở dạng nguyên mẫu không "to" → (C) (should) be.'
    },
    {
      id: 'rg_t4_2',
      tier: 4,
      question: '_______ you experience any network interruptions after the update, please call extension 402.',
      options: ['(A) Should', '(B) Would', '(C) Could', '(D) Might'],
      correctAnswer: 0,
      explanationVi: 'Đảo ngữ câu điều kiện loại 1 trang trọng trong email doanh nghiệp thay thế "If you should experience..." → đứng đầu câu chọn (A) Should.'
    },
    {
      id: 'rg_t4_3',
      tier: 4,
      question: 'The newly launched ultrabook is _______ lighter than last year’s enterprise model.',
      options: ['(A) very', '(B) too', '(C) so', '(D) considerably'],
      correctAnswer: 3,
      explanationVi: 'Trước hình thức so sánh hơn ("lighter") tuyệt đối không dùng "very/too/so" — phải dùng trạng từ nhấn mạnh → (D) considerably (đáng kể).'
    }
  ],
  5: [
    {
      id: 'rg_t5_1',
      tier: 5,
      question: 'Not until the final contract was countersigned _______ the suppliers release the shipment.',
      options: ['(A) did', '(B) do', '(C) were', '(D) had'],
      correctAnswer: 0,
      explanationVi: 'Đầu câu có trạng từ phủ định "Not until..." với động từ thường quá khứ "release" (nguyên mẫu sau đảo ngữ) ở mệnh đề chính → đảo trợ động từ quá khứ (A) did lên trước chủ ngữ.'
    },
    {
      id: 'rg_t5_2',
      tier: 5,
      question: 'Full refunds are guaranteed, _______ that all items are returned in their unopened boxes.',
      options: ['(A) unless', '(B) provided', '(C) despite', '(D) whereas'],
      correctAnswer: 1,
      explanationVi: 'Cần liên từ điều kiện mang nghĩa "miễn là / với điều kiện là" đi cùng chữ "that" → (B) provided that (= as long as). "Unless" (trừ khi) không đi với "that" ở đây.'
    },
    {
      id: 'rg_t5_3',
      tier: 5,
      question: 'Our new analytics plug-in seamlessly _______ the core accounting dashboard without extra hardware.',
      options: ['(A) compliments', '(B) complements', '(C) considers', '(D) comprises'],
      correctAnswer: 1,
      explanationVi: 'Cặp từ dễ nhầm C1: complement (chữ e = bổ sung hoàn thiện cho nhau) vs compliment (khen ngợi). Chọn (B) complements.'
    }
  ]
};
