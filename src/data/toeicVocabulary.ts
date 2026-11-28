import { ToeicTierLevel } from '../types';
import { Word } from './vocabulary';

export interface ToeicVocabWord extends Word {
  toeicBand: 350 | 450 | 600 | 750 | 900;
  tier: ToeicTierLevel;
  wordFamily?: string[];
  paraphrases?: string[];
  collocations?: string[];
  example: string;
  exampleVi: string;
}

export const TOEIC_TOPICS = [
  'General Business',
  'Contracts & Legal',
  'Marketing & Sales',
  'Finance & Budgeting',
  'Human Resources',
  'Office Procedures',
  'Manufacturing & QA',
  'Purchasing & Logistics',
  'Travel & Hospitality',
  'IT & Telecommunications',
  'Real Estate & Property',
  'Health, Safety & Insurance'
] as const;

export type ToeicTopic = (typeof TOEIC_TOPICS)[number];

/**
 * Curated 12-domain ETS TOEIC Vocabulary Bank (IDs 5001-5096).
 * Every entry includes IPA, TOEIC target band, word family, paraphrases, collocations, and workplace examples.
 */
export const toeicVocabulary: ToeicVocabWord[] = [
  // ==================== 1. GENERAL BUSINESS (5001-5008) ====================
  {
    id: 5001, word: 'Agenda', type: 'n', meaning: 'Chương trình nghị sự, lịch họp',
    topic: 'General Business', level: 1, toeicBand: 350, tier: 1, ipa: '/əˈdʒen.də/',
    wordFamily: ['agenda (n)'], paraphrases: ['schedule', 'meeting plan'], collocations: ['on the agenda', 'set the agenda'],
    example: 'Please review the meeting agenda before we convene at 9 A.M.',
    exampleVi: 'Vui lòng xem qua chương trình cuộc họp trước khi chúng ta họp lúc 9 giờ sáng.',
    sentences: ['Please review the meeting agenda before we convene at 9 A.M.'],
    translations: ['Vui lòng xem qua chương trình cuộc họp trước khi chúng ta họp lúc 9 giờ sáng.']
  },
  {
    id: 5002, word: 'Collaborate', type: 'v', meaning: 'Cộng tác, phối hợp làm việc',
    topic: 'General Business', level: 2, toeicBand: 450, tier: 2, ipa: '/kəˈlæb.ə.reɪt/',
    wordFamily: ['collaborate (v)', 'collaboration (n)', 'collaborative (adj)'], paraphrases: ['cooperate', 'work together'], collocations: ['collaborate closely with'],
    example: 'Our engineering and design teams collaborate closely on every product launch.',
    exampleVi: 'Đội ngũ kỹ sư và thiết kế phối hợp chặt chẽ trong mỗi lần ra mắt sản phẩm.',
    sentences: ['Our engineering and design teams collaborate closely on every product launch.'],
    translations: ['Đội ngũ kỹ sư và thiết kế phối hợp chặt chẽ trong mỗi lần ra mắt sản phẩm.']
  },
  {
    id: 5003, word: 'Expand', type: 'v', meaning: 'Mở rộng, phát triển quy mô',
    topic: 'General Business', level: 1, toeicBand: 350, tier: 1, ipa: '/ɪkˈspænd/',
    wordFamily: ['expand (v)', 'expansion (n)', 'expansive (adj)'], paraphrases: ['grow', 'broaden', 'scale up'], collocations: ['expand into new markets'],
    example: 'The retail chain plans to expand into Southeast Asian markets next quarter.',
    exampleVi: 'Chuỗi bán lẻ dự định mở rộng sang thị trường Đông Nam Á vào quý tới.',
    sentences: ['The retail chain plans to expand into Southeast Asian markets next quarter.'],
    translations: ['Chuỗi bán lẻ dự định mở rộng sang thị trường Đông Nam Á vào quý tới.']
  },
  {
    id: 5004, word: 'Competitor', type: 'n', meaning: 'Đối thủ cạnh tranh',
    topic: 'General Business', level: 1, toeicBand: 450, tier: 2, ipa: '/kəmˈpet.ɪ.tər/',
    wordFamily: ['compete (v)', 'competition (n)', 'competitive (adj)'], paraphrases: ['rival', 'contender'], collocations: ['competitive pricing'],
    example: 'Lower production costs give us a clear advantage over our main competitors.',
    exampleVi: 'Chi phí sản xuất thấp hơn mang lại lợi thế rõ rệt trước các đối thủ chính.',
    sentences: ['Lower production costs give us a clear advantage over our main competitors.'],
    translations: ['Chi phí sản xuất thấp hơn mang lại lợi thế rõ rệt trước các đối thủ chính.']
  },
  {
    id: 5005, word: 'Implement', type: 'v', meaning: 'Triển khai, thực thi kế hoạch',
    topic: 'General Business', level: 2, toeicBand: 600, tier: 3, ipa: '/ˈɪm.plɪ.ment/',
    wordFamily: ['implement (v)', 'implementation (n)'], paraphrases: ['execute', 'carry out', 'enforce'], collocations: ['implement a policy'],
    example: 'The new quality-control protocol will be implemented starting Monday.',
    exampleVi: 'Quy trình kiểm soát chất lượng mới sẽ được triển khai bắt đầu từ thứ Hai.',
    sentences: ['The new quality-control protocol will be implemented starting Monday.'],
    translations: ['Quy trình kiểm soát chất lượng mới sẽ được triển khai bắt đầu từ thứ Hai.']
  },
  {
    id: 5006, word: 'Merge', type: 'v', meaning: 'Sáp nhập, hợp nhất công ty',
    topic: 'General Business', level: 3, toeicBand: 600, tier: 3, ipa: '/mɜːrdʒ/',
    wordFamily: ['merge (v)', 'merger (n)'], paraphrases: ['combine', 'consolidate', 'unite'], collocations: ['corporate merger'],
    example: 'Two leading logistics firms agreed to merge to reduce overlapping routes.',
    exampleVi: 'Hai công ty vận tải hàng đầu đã đồng ý sáp nhập để giảm tuyến giao hàng chồng chéo.',
    sentences: ['Two leading logistics firms agreed to merge to reduce overlapping routes.'],
    translations: ['Hai công ty vận tải hàng đầu đã đồng ý sáp nhập để giảm tuyến giao hàng chồng chéo.']
  },
  {
    id: 5007, word: 'Feasible', type: 'adj', meaning: 'Khả thi, có thể thực hiện được',
    topic: 'General Business', level: 3, toeicBand: 750, tier: 4, ipa: '/ˈfiː.zə.bəl/',
    wordFamily: ['feasible (adj)', 'feasibility (n)'], paraphrases: ['viable', 'practical', 'workable'], collocations: ['feasibility study'],
    example: 'Before approving relocation, management requested a detailed feasibility study.',
    exampleVi: 'Trước khi phê duyệt di dời, ban giám đốc yêu cầu một nghiên cứu tính khả thi chi tiết.',
    sentences: ['Before approving relocation, management requested a detailed feasibility study.'],
    translations: ['Trước khi phê duyệt di dời, ban giám đốc yêu cầu một nghiên cứu tính khả thi chi tiết.']
  },
  {
    id: 5008, word: 'Unprecedented', type: 'adj', meaning: 'Chưa từng có tiền lệ',
    topic: 'General Business', level: 3, toeicBand: 900, tier: 5, ipa: '/ʌnˈpres.ɪ.den.tɪd/',
    wordFamily: ['precedent (n)', 'unprecedented (adj)'], paraphrases: ['unmatched', 'record-breaking'], collocations: ['unprecedented growth'],
    example: 'The software division achieved unprecedented quarterly growth this year.',
    exampleVi: 'Bộ phận phần mềm đạt mức tăng trưởng quý chưa từng có trong năm nay.',
    sentences: ['The software division achieved unprecedented quarterly growth this year.'],
    translations: ['Bộ phận phần mềm đạt mức tăng trưởng quý chưa từng có trong năm nay.']
  },

  // ==================== 2. CONTRACTS & LEGAL (5009-5016) ====================
  {
    id: 5009, word: 'Agreement', type: 'n', meaning: 'Hợp đồng, thỏa thuận',
    topic: 'Contracts & Legal', level: 1, toeicBand: 350, tier: 1, ipa: '/əˈɡriː.mənt/',
    wordFamily: ['agree (v)', 'agreement (n)', 'agreeable (adj)'], paraphrases: ['contract', 'pact'], collocations: ['sign an agreement'],
    example: 'Both parties signed the licensing agreement yesterday afternoon.',
    exampleVi: 'Cả hai bên đã ký thỏa thuận cấp phép vào chiều hôm qua.',
    sentences: ['Both parties signed the licensing agreement yesterday afternoon.'],
    translations: ['Cả hai bên đã ký thỏa thuận cấp phép vào chiều hôm qua.']
  },
  {
    id: 5010, word: 'Comply', type: 'v', meaning: 'Tuân thủ (quy định, luật lệ)',
    topic: 'Contracts & Legal', level: 2, toeicBand: 600, tier: 3, ipa: '/kəmˈplaɪ/',
    wordFamily: ['comply (v)', 'compliance (n)', 'compliant (adj)'], paraphrases: ['obey', 'adhere to', 'abide by'], collocations: ['comply with regulations'],
    example: 'All suppliers must comply with international safety standards.',
    exampleVi: 'Mọi nhà cung cấp phải tuân thủ các tiêu chuẩn an toàn quốc tế.',
    sentences: ['All suppliers must comply with international safety standards.'],
    translations: ['Mọi nhà cung cấp phải tuân thủ các tiêu chuẩn an toàn quốc tế.']
  },
  {
    id: 5011, word: 'Terminate', type: 'v', meaning: 'Chấm dứt, hủy bỏ hợp đồng',
    topic: 'Contracts & Legal', level: 2, toeicBand: 600, tier: 3, ipa: '/ˈtɜːr.mɪ.neɪt/',
    wordFamily: ['terminate (v)', 'termination (n)'], paraphrases: ['end', 'cancel', 'discontinue'], collocations: ['terminate a contract'],
    example: 'Either party may terminate this contract with 30 days written notice.',
    exampleVi: 'Một trong hai bên có thể chấm dứt hợp đồng này bằng thông báo trước 30 ngày.',
    sentences: ['Either party may terminate this contract with 30 days written notice.'],
    translations: ['Một trong hai bên có thể chấm dứt hợp đồng này bằng thông báo trước 30 ngày.']
  },
  {
    id: 5012, word: 'Obligation', type: 'n', meaning: 'Nghĩa vụ pháp lý',
    topic: 'Contracts & Legal', level: 2, toeicBand: 600, tier: 3, ipa: '/ˌɒb.lɪˈɡeɪ.ʃən/',
    wordFamily: ['oblige (v)', 'obligation (n)', 'obligatory (adj)'], paraphrases: ['duty', 'commitment'], collocations: ['under no obligation'],
    example: 'Signing up for a free trial places you under no obligation to purchase.',
    exampleVi: 'Đăng ký dùng thử miễn phí không ràng buộc bạn phải mua hàng.',
    sentences: ['Signing up for a free trial places you under no obligation to purchase.'],
    translations: ['Đăng ký dùng thử miễn phí không ràng buộc bạn phải mua hàng.']
  },
  {
    id: 5013, word: 'Clause', type: 'n', meaning: 'Điều khoản trong hợp đồng',
    topic: 'Contracts & Legal', level: 2, toeicBand: 600, tier: 3, ipa: '/klɔːz/',
    wordFamily: ['clause (n)'], paraphrases: ['provision', 'stipulation', 'term'], collocations: ['confidentiality clause'],
    example: 'Legal counsel revised the liability clause before final signing.',
    exampleVi: 'Cố vấn pháp lý đã rà soát lại điều khoản trách nhiệm trước khi ký kết.',
    sentences: ['Legal counsel revised the liability clause before final signing.'],
    translations: ['Cố vấn pháp lý đã rà soát lại điều khoản trách nhiệm trước khi ký kết.']
  },
  {
    id: 5014, word: 'Mandatory', type: 'adj', meaning: 'Bắt buộc',
    topic: 'Contracts & Legal', level: 2, toeicBand: 600, tier: 3, ipa: '/ˈmæn.də.tɔːr.i/',
    wordFamily: ['mandate (v/n)', 'mandatory (adj)'], paraphrases: ['required', 'compulsory'], collocations: ['mandatory training'],
    example: 'Attendance at Friday’s cybersecurity briefing is mandatory for all staff.',
    exampleVi: 'Việc tham dự buổi phổ biến an ninh mạng thứ Sáu là bắt buộc với toàn bộ nhân viên.',
    sentences: ['Attendance at Friday’s cybersecurity briefing is mandatory for all staff.'],
    translations: ['Việc tham dự buổi phổ biến an ninh mạng thứ Sáu là bắt buộc với toàn bộ nhân viên.']
  },
  {
    id: 5015, word: 'Stipulate', type: 'v', meaning: 'Quy định rõ ràng (trong văn bản)',
    topic: 'Contracts & Legal', level: 3, toeicBand: 750, tier: 4, ipa: '/ˈstɪp.jə.leɪt/',
    wordFamily: ['stipulate (v)', 'stipulation (n)'], paraphrases: ['specify', 'state clearly'], collocations: ['contract stipulates that'],
    example: 'The warranty stipulates that unauthorized repairs void coverage.',
    exampleVi: 'Phiếu bảo hành quy định rõ việc tự ý sửa chữa sẽ làm mất hiệu lực.',
    sentences: ['The warranty stipulates that unauthorized repairs void coverage.'],
    translations: ['Phiếu bảo hành quy định rõ việc tự ý sửa chữa sẽ làm mất hiệu lực.']
  },
  {
    id: 5016, word: 'Arbitration', type: 'n', meaning: 'Phân xử trọng tài',
    topic: 'Contracts & Legal', level: 3, toeicBand: 900, tier: 5, ipa: '/ˌɑːr.bɪˈtreɪ.ʃən/',
    wordFamily: ['arbitrate (v)', 'arbitrator (n)', 'arbitration (n)'], paraphrases: ['mediation', 'dispute settlement'], collocations: ['submit to arbitration'],
    example: 'Any unresolved commercial dispute shall be settled through neutral arbitration.',
    exampleVi: 'Mọi tranh chấp thương mại sẽ được giải quyết thông qua trọng tài trung lập.',
    sentences: ['Any unresolved commercial dispute shall be settled through neutral arbitration.'],
    translations: ['Mọi tranh chấp thương mại sẽ được giải quyết thông qua trọng tài trung lập.']
  },

  // ==================== 3. MARKETING & SALES (5017-5024) ====================
  {
    id: 5017, word: 'Promote', type: 'v', meaning: 'Quảng bá; thăng chức',
    topic: 'Marketing & Sales', level: 1, toeicBand: 350, tier: 1, ipa: '/prəˈmoʊt/',
    wordFamily: ['promote (v)', 'promotion (n)', 'promotional (adj)'], paraphrases: ['advertise', 'publicize'], collocations: ['promotional campaign'],
    example: 'The agency launched a campaign to promote the eco-friendly bottles.',
    exampleVi: 'Công ty truyền thông tung chiến dịch quảng bá dòng bình nước thân thiện môi trường.',
    sentences: ['The agency launched a campaign to promote the eco-friendly bottles.'],
    translations: ['Công ty truyền thông tung chiến dịch quảng bá dòng bình nước thân thiện môi trường.']
  },
  {
    id: 5018, word: 'Survey', type: 'n', meaning: 'Cuộc khảo sát ý kiến',
    topic: 'Marketing & Sales', level: 1, toeicBand: 450, tier: 2, ipa: '/ˈsɜːr.veɪ/',
    wordFamily: ['survey (n/v)'], paraphrases: ['poll', 'questionnaire'], collocations: ['conduct a survey'],
    example: 'Over 2,000 shoppers completed our online satisfaction survey.',
    exampleVi: 'Hơn 2.000 người mua sắm đã hoàn thành khảo sát hài lòng trực tuyến.',
    sentences: ['Over 2,000 shoppers completed our online satisfaction survey.'],
    translations: ['Hơn 2.000 người mua sắm đã hoàn thành khảo sát hài lòng trực tuyến.']
  },
  {
    id: 5019, word: 'Merchandise', type: 'n', meaning: 'Hàng hóa (không đếm được)',
    topic: 'Marketing & Sales', level: 2, toeicBand: 450, tier: 2, ipa: '/ˈmɜːr.tʃən.daɪs/',
    wordFamily: ['merchandise (n/v)', 'merchant (n)'], paraphrases: ['goods', 'products', 'items'], collocations: ['defective merchandise'],
    example: 'Defective merchandise may be exchanged within 14 days with a receipt.',
    exampleVi: 'Hàng hóa lỗi có thể được đổi trong 14 ngày kèm hóa đơn.',
    sentences: ['Defective merchandise may be exchanged within 14 days with a receipt.'],
    translations: ['Hàng hóa lỗi có thể được đổi trong 14 ngày kèm hóa đơn.']
  },
  {
    id: 5020, word: 'Incentive', type: 'n', meaning: 'Ưu đãi khuyến khích',
    topic: 'Marketing & Sales', level: 2, toeicBand: 600, tier: 3, ipa: '/ɪnˈsen.tɪv/',
    wordFamily: ['incentive (n)', 'incentivize (v)'], paraphrases: ['bonus', 'perk', 'rebate'], collocations: ['financial incentive'],
    example: 'Early-bird registrants receive a 20% discount as a booking incentive.',
    exampleVi: 'Người đăng ký sớm nhận giảm giá 20% như một chính sách khuyến khích đặt chỗ.',
    sentences: ['Early-bird registrants receive a 20% discount as a booking incentive.'],
    translations: ['Người đăng ký sớm nhận giảm giá 20% như một chính sách khuyến khích đặt chỗ.']
  },
  {
    id: 5021, word: 'Brochure', type: 'n', meaning: 'Tờ gấp quảng cáo',
    topic: 'Marketing & Sales', level: 1, toeicBand: 450, tier: 2, ipa: '/broʊˈʃʊr/',
    wordFamily: ['brochure (n)'], paraphrases: ['pamphlet', 'leaflet', 'booklet'], collocations: ['product brochure'],
    example: 'Detailed pricing tiers are printed inside the glossy product brochure.',
    exampleVi: 'Bảng giá chi tiết được in bên trong tờ gấp giới thiệu sản phẩm.',
    sentences: ['Detailed pricing tiers are printed inside the glossy product brochure.'],
    translations: ['Bảng giá chi tiết được in bên trong tờ gấp giới thiệu sản phẩm.']
  },
  {
    id: 5022, word: 'Demographic', type: 'n', meaning: 'Phân khúc nhân khẩu học',
    topic: 'Marketing & Sales', level: 3, toeicBand: 750, tier: 4, ipa: '/ˌdem.əˈɡræf.ɪk/',
    wordFamily: ['demography (n)', 'demographic (adj/n)'], paraphrases: ['target audience', 'market segment'], collocations: ['target demographic'],
    example: 'Our mobile app primarily appeals to the 18-to-30 urban demographic.',
    exampleVi: 'Ứng dụng di động chủ yếu thu hút nhóm khách hàng đô thị 18 đến 30 tuổi.',
    sentences: ['Our mobile app primarily appeals to the 18-to-30 urban demographic.'],
    translations: ['Ứng dụng di động chủ yếu thu hút nhóm khách hàng đô thị 18 đến 30 tuổi.']
  },
  {
    id: 5023, word: 'Endorse', type: 'v', meaning: 'Chứng thực, đại diện quảng bá',
    topic: 'Marketing & Sales', level: 3, toeicBand: 750, tier: 4, ipa: '/ɪnˈdɔːrs/',
    wordFamily: ['endorse (v)', 'endorsement (n)'], paraphrases: ['approve', 'sponsor', 'back'], collocations: ['celebrity endorsement'],
    example: 'Several Olympic athletes have endorsed the brand’s new running shoes.',
    exampleVi: 'Một số vận động viên Olympic đã làm đại diện quảng bá dòng giày chạy mới.',
    sentences: ['Several Olympic athletes have endorsed the brand’s new running shoes.'],
    translations: ['Một số vận động viên Olympic đã làm đại diện quảng bá dòng giày chạy mới.']
  },
  {
    id: 5024, word: 'Outperform', type: 'v', meaning: 'Vượt trội hơn về doanh số/hiệu suất',
    topic: 'Marketing & Sales', level: 3, toeicBand: 900, tier: 5, ipa: '/ˌaʊt.pərˈfɔːrm/',
    wordFamily: ['outperform (v)', 'performance (n)'], paraphrases: ['surpass', 'exceed', 'beat'], collocations: ['outperform forecasts'],
    example: 'Our Q4 laptop sales outperformed all initial analyst forecasts by 18%.',
    exampleVi: 'Doanh số laptop quý 4 vượt mọi dự báo ban đầu của chuyên gia tới 18%.',
    sentences: ['Our Q4 laptop sales outperformed all initial analyst forecasts by 18%.'],
    translations: ['Doanh số laptop quý 4 vượt mọi dự báo ban đầu của chuyên gia tới 18%.']
  },

  // ==================== 4. FINANCE & BUDGETING (5025-5032) ====================
  {
    id: 5025, word: 'Invoice', type: 'n', meaning: 'Hóa đơn yêu cầu thanh toán',
    topic: 'Finance & Budgeting', level: 1, toeicBand: 350, tier: 1, ipa: '/ˈɪn.vɔɪs/',
    wordFamily: ['invoice (n/v)'], paraphrases: ['bill', 'statement'], collocations: ['issue an invoice', 'overdue invoice'],
    example: 'Please reference invoice #4089 when submitting your wire transfer.',
    exampleVi: 'Vui lòng ghi rõ mã hóa đơn #4089 khi thực hiện chuyển khoản.',
    sentences: ['Please reference invoice #4089 when submitting your wire transfer.'],
    translations: ['Vui lòng ghi rõ mã hóa đơn #4089 khi thực hiện chuyển khoản.']
  },
  {
    id: 5026, word: 'Budget', type: 'n', meaning: 'Ngân sách dự toán',
    topic: 'Finance & Budgeting', level: 1, toeicBand: 350, tier: 1, ipa: '/ˈbʌdʒ.ɪt/',
    wordFamily: ['budget (n/v)', 'budgetary (adj)'], paraphrases: ['allocated funds', 'financial plan'], collocations: ['within budget', 'under budget'],
    example: 'Despite rising material prices, the renovation finished under budget.',
    exampleVi: 'Dù giá vật liệu tăng, dự án cải tạo vẫn hoàn thành dưới mức ngân sách.',
    sentences: ['Despite rising material prices, the renovation finished under budget.'],
    translations: ['Dù giá vật liệu tăng, dự án cải tạo vẫn hoàn thành dưới mức ngân sách.']
  },
  {
    id: 5027, word: 'Revenue', type: 'n', meaning: 'Doanh thu',
    topic: 'Finance & Budgeting', level: 2, toeicBand: 450, tier: 2, ipa: '/ˈrev.ən.juː/',
    wordFamily: ['revenue (n)'], paraphrases: ['income', 'earnings', 'proceeds'], collocations: ['annual revenue'],
    example: 'Subscription renewals now account for 65% of our total annual revenue.',
    exampleVi: 'Gia hạn gói cước hiện chiếm 65% tổng doanh thu hàng năm.',
    sentences: ['Subscription renewals now account for 65% of our total annual revenue.'],
    translations: ['Gia hạn gói cước hiện chiếm 65% tổng doanh thu hàng năm.']
  },
  {
    id: 5028, word: 'Reimburse', type: 'v', meaning: 'Hoàn trả chi phí đã ứng trước',
    topic: 'Finance & Budgeting', level: 2, toeicBand: 600, tier: 3, ipa: '/ˌriː.ɪmˈbɜːrs/',
    wordFamily: ['reimburse (v)', 'reimbursement (n)'], paraphrases: ['refund', 'pay back', 'compensate'], collocations: ['reimburse travel expenses'],
    example: 'Employees will be reimbursed for hotel expenses upon submitting receipts.',
    exampleVi: 'Nhân viên sẽ được hoàn trả chi phí khách sạn sau khi nộp hóa đơn.',
    sentences: ['Employees will be reimbursed for hotel expenses upon submitting receipts.'],
    translations: ['Nhân viên sẽ được hoàn trả chi phí khách sạn sau khi nộp hóa đơn.']
  },
  {
    id: 5029, word: 'Audit', type: 'n', meaning: 'Kiểm toán sổ sách tài chính',
    topic: 'Finance & Budgeting', level: 3, toeicBand: 750, tier: 4, ipa: '/ˈɔː.dɪt/',
    wordFamily: ['audit (n/v)', 'auditor (n)'], paraphrases: ['financial review', 'inspection'], collocations: ['conduct an audit'],
    example: 'External auditors will examine our quarterly tax records next week.',
    exampleVi: 'Kiểm toán viên độc lập sẽ rà soát hồ sơ thuế quý vào tuần tới.',
    sentences: ['External auditors will examine our quarterly tax records next week.'],
    translations: ['Kiểm toán viên độc lập sẽ rà soát hồ sơ thuế quý vào tuần tới.']
  },
  {
    id: 5030, word: 'Fluctuate', type: 'v', meaning: 'Dao động, biến động lên xuống',
    topic: 'Finance & Budgeting', level: 3, toeicBand: 750, tier: 4, ipa: '/ˈflʌk.tʃu.eɪt/',
    wordFamily: ['fluctuate (v)', 'fluctuation (n)'], paraphrases: ['vary', 'shift'], collocations: ['currency fluctuations'],
    example: 'Raw material costs tend to fluctuate throughout the winter season.',
    exampleVi: 'Chi phí nguyên vật liệu thô thường biến động suốt mùa đông.',
    sentences: ['Raw material costs tend to fluctuate throughout the winter season.'],
    translations: ['Chi phí nguyên vật liệu thô thường biến động suốt mùa đông.']
  },
  {
    id: 5031, word: 'Lucrative', type: 'adj', meaning: 'Sinh lời cao, béo bở',
    topic: 'Finance & Budgeting', level: 3, toeicBand: 900, tier: 5, ipa: '/ˈluː.krə.tɪv/',
    wordFamily: ['lucrative (adj)', 'lucratively (adv)'], paraphrases: ['profitable', 'high-yielding'], collocations: ['lucrative contract'],
    example: 'Securing the government infrastructure contract proved highly lucrative.',
    exampleVi: 'Giành được hợp đồng hạ tầng mang lại lợi nhuận rất cao.',
    sentences: ['Securing the government infrastructure contract proved highly lucrative.'],
    translations: ['Giành được hợp đồng hạ tầng mang lại lợi nhuận rất cao.']
  },
  {
    id: 5032, word: 'Deficit', type: 'n', meaning: 'Thâm hụt ngân sách/thương mại',
    topic: 'Finance & Budgeting', level: 3, toeicBand: 900, tier: 5, ipa: '/ˈdef.ɪ.sɪt/',
    wordFamily: ['deficit (n)'], paraphrases: ['shortfall', 'shortage'], collocations: ['reduce the deficit'],
    example: 'Strict cost-cutting helped the branch eliminate its operating deficit.',
    exampleVi: 'Cắt giảm chi phí nghiêm ngặt giúp chi nhánh xóa bỏ thâm hụt vận hành.',
    sentences: ['Strict cost-cutting helped the branch eliminate its operating deficit.'],
    translations: ['Cắt giảm chi phí nghiêm ngặt giúp chi nhánh xóa bỏ thâm hụt vận hành.']
  },

  // ==================== 5. HUMAN RESOURCES (5033-5040) ====================
  {
    id: 5033, word: 'Candidate', type: 'n', meaning: 'Ứng viên xin việc',
    topic: 'Human Resources', level: 1, toeicBand: 350, tier: 1, ipa: '/ˈkæn.dɪ.dət/',
    wordFamily: ['candidate (n)', 'candidacy (n)'], paraphrases: ['applicant', 'job seeker'], collocations: ['qualified candidate'],
    example: 'We interviewed five strong candidates for the Marketing Manager role.',
    exampleVi: 'Chúng tôi đã phỏng vấn 5 ứng viên sáng giá cho vị trí Trưởng phòng Marketing.',
    sentences: ['We interviewed five strong candidates for the Marketing Manager role.'],
    translations: ['Chúng tôi đã phỏng vấn 5 ứng viên sáng giá cho vị trí Trưởng phòng Marketing.']
  },
  {
    id: 5034, word: 'Recruit', type: 'v', meaning: 'Tuyển dụng nhân sự',
    topic: 'Human Resources', level: 2, toeicBand: 450, tier: 2, ipa: '/rɪˈkruːt/',
    wordFamily: ['recruit (v/n)', 'recruitment (n)', 'recruiter (n)'], paraphrases: ['hire', 'employ'], collocations: ['recruitment drive'],
    example: 'The tech firm plans to recruit 50 software engineers this summer.',
    exampleVi: 'Công ty công nghệ dự kiến tuyển 50 kỹ sư phần mềm mùa hè này.',
    sentences: ['The tech firm plans to recruit 50 software engineers this summer.'],
    translations: ['Công ty công nghệ dự kiến tuyển 50 kỹ sư phần mềm mùa hè này.']
  },
  {
    id: 5035, word: 'Resign', type: 'v', meaning: 'Từ chức, xin nghỉ việc',
    topic: 'Human Resources', level: 2, toeicBand: 450, tier: 2, ipa: '/rɪˈzaɪn/',
    wordFamily: ['resign (v)', 'resignation (n)'], paraphrases: ['step down', 'quit'], collocations: ['letter of resignation'],
    example: 'Mr. Vance submitted his resignation letter after ten years with the company.',
    exampleVi: 'Ông Vance đã nộp đơn nghỉ việc sau 10 năm làm việc tại công ty.',
    sentences: ['Mr. Vance submitted his resignation letter after ten years with the company.'],
    translations: ['Ông Vance đã nộp đơn nghỉ việc sau 10 năm làm việc tại công ty.']
  },
  {
    id: 5036, word: 'Eligible', type: 'adj', meaning: 'Đủ điều kiện, đủ tư cách',
    topic: 'Human Resources', level: 2, toeicBand: 600, tier: 3, ipa: '/ˈel.ɪ.dʒə.bəl/',
    wordFamily: ['eligible (adj)', 'eligibility (n)'], paraphrases: ['qualified', 'entitled'], collocations: ['eligible for benefits'],
    example: 'Full-time staff become eligible for health insurance after 90 days.',
    exampleVi: 'Nhân viên toàn thời gian đủ điều kiện hưởng bảo hiểm sau 90 ngày.',
    sentences: ['Full-time staff become eligible for health insurance after 90 days.'],
    translations: ['Nhân viên toàn thời gian đủ điều kiện hưởng bảo hiểm sau 90 ngày.']
  },
  {
    id: 5037, word: 'Orientation', type: 'n', meaning: 'Buổi định hướng nhân viên mới',
    topic: 'Human Resources', level: 2, toeicBand: 450, tier: 2, ipa: '/ˌɔːr.i.enˈteɪ.ʃən/',
    wordFamily: ['orient (v)', 'orientation (n)'], paraphrases: ['onboarding', 'introductory training'], collocations: ['employee orientation'],
    example: 'New interns attend a mandatory orientation session on Monday morning.',
    exampleVi: 'Thực tập sinh mới tham dự buổi định hướng bắt buộc vào sáng thứ Hai.',
    sentences: ['New interns attend a mandatory orientation session on Monday morning.'],
    translations: ['Thực tập sinh mới tham dự buổi định hướng bắt buộc vào sáng thứ Hai.']
  },
  {
    id: 5038, word: 'Appraise', type: 'v', meaning: 'Đánh giá năng lực, thẩm định',
    topic: 'Human Resources', level: 3, toeicBand: 750, tier: 4, ipa: '/əˈpreɪz/',
    wordFamily: ['appraise (v)', 'appraisal (n)'], paraphrases: ['evaluate', 'assess'], collocations: ['performance appraisal'],
    example: 'Supervisors conduct formal performance appraisals every December.',
    exampleVi: 'Quản lý đánh giá hiệu suất công việc chính thức vào tháng 12 hàng năm.',
    sentences: ['Supervisors conduct formal performance appraisals every December.'],
    translations: ['Quản lý đánh giá hiệu suất công việc chính thức vào tháng 12 hàng năm.']
  },
  {
    id: 5039, word: 'Probation', type: 'n', meaning: 'Thời gian thử việc',
    topic: 'Human Resources', level: 3, toeicBand: 750, tier: 4, ipa: '/prəˈbeɪ.ʃən/',
    wordFamily: ['probation (n)', 'probationary (adj)'], paraphrases: ['trial period'], collocations: ['probationary period'],
    example: 'All new hires undergo a two-month probationary period before permanent placement.',
    exampleVi: 'Nhân viên mới trải qua giai đoạn thử việc 2 tháng trước khi ký chính thức.',
    sentences: ['All new hires undergo a two-month probationary period before permanent placement.'],
    translations: ['Nhân viên mới trải qua giai đoạn thử việc 2 tháng trước khi ký chính thức.']
  },
  {
    id: 5040, word: 'Delegate', type: 'v', meaning: 'Ủy thác, phân công công việc',
    topic: 'Human Resources', level: 3, toeicBand: 900, tier: 5, ipa: '/ˈdel.ɪ.ɡeɪt/',
    wordFamily: ['delegate (v/n)', 'delegation (n)'], paraphrases: ['assign', 'entrust'], collocations: ['delegate responsibilities'],
    example: 'Effective project managers know how to delegate routine tasks to junior staff.',
    exampleVi: 'Quản lý dự án giỏi biết cách phân giao đầu việc thường nhật cho nhân viên cấp dưới.',
    sentences: ['Effective project managers know how to delegate routine tasks to junior staff.'],
    translations: ['Quản lý dự án giỏi biết cách phân giao đầu việc thường nhật cho nhân viên cấp dưới.']
  },

  // ==================== 6. OFFICE PROCEDURES (5041-5048) ====================
  {
    id: 5041, word: 'Submit', type: 'v', meaning: 'Nộp, đệ trình tài liệu',
    topic: 'Office Procedures', level: 1, toeicBand: 350, tier: 1, ipa: '/səbˈmɪt/',
    wordFamily: ['submit (v)', 'submission (n)'], paraphrases: ['hand in', 'turn in', 'file'], collocations: ['submit timesheets'],
    example: 'Please submit your timesheets to payroll before 5:00 P.M. on Friday.',
    exampleVi: 'Vui lòng nộp bảng chấm công cho bộ phận lương trước 5 giờ chiều thứ Sáu.',
    sentences: ['Please submit your timesheets to payroll before 5:00 P.M. on Friday.'],
    translations: ['Vui lòng nộp bảng chấm công cho bộ phận lương trước 5 giờ chiều thứ Sáu.']
  },
  {
    id: 5042, word: 'Postpone', type: 'v', meaning: 'Trì hoãn, dời lịch sang sau',
    topic: 'Office Procedures', level: 1, toeicBand: 450, tier: 2, ipa: '/poʊstˈpoʊn/',
    wordFamily: ['postpone (v)', 'postponement (n)'], paraphrases: ['delay', 'reschedule', 'put off'], collocations: ['postpone until Thursday'],
    example: 'Due to a scheduling conflict, the board meeting has been postponed until Thursday.',
    exampleVi: 'Do trùng lịch, cuộc họp hội đồng được dời sang thứ Năm.',
    sentences: ['Due to a scheduling conflict, the board meeting has been postponed until Thursday.'],
    translations: ['Do trùng lịch, cuộc họp hội đồng được dời sang thứ Năm.']
  },
  {
    id: 5043, word: 'Distribute', type: 'v', meaning: 'Phân phát tài liệu, phân phối',
    topic: 'Office Procedures', level: 2, toeicBand: 450, tier: 2, ipa: '/dɪˈstrɪb.juːt/',
    wordFamily: ['distribute (v)', 'distribution (n)'], paraphrases: ['hand out', 'circulate'], collocations: ['distribute handouts'],
    example: 'Printed copies of the updated handbook will be distributed in the lobby.',
    exampleVi: 'Bản in cẩm nang cập nhật sẽ được phát tại sảnh chính.',
    sentences: ['Printed copies of the updated handbook will be distributed in the lobby.'],
    translations: ['Bản in cẩm nang cập nhật sẽ được phát tại sảnh chính.']
  },
  {
    id: 5044, word: 'Notify', type: 'v', meaning: 'Thông báo trước',
    topic: 'Office Procedures', level: 1, toeicBand: 450, tier: 2, ipa: '/ˈnoʊ.tɪ.faɪ/',
    wordFamily: ['notify (v)', 'notification (n)'], paraphrases: ['inform', 'alert', 'advise'], collocations: ['notify in advance'],
    example: 'Guests must notify reception 24 hours in advance to cancel a booking.',
    exampleVi: 'Khách phải báo lễ tân trước 24 giờ nếu muốn hủy đặt chỗ.',
    sentences: ['Guests must notify reception 24 hours in advance to cancel a booking.'],
    translations: ['Khách phải báo lễ tân trước 24 giờ nếu muốn hủy đặt chỗ.']
  },
  {
    id: 5045, word: 'Confidential', type: 'adj', meaning: 'Bảo mật, tuyệt mật',
    topic: 'Office Procedures', level: 2, toeicBand: 600, tier: 3, ipa: '/ˌkɒn.fɪˈden.ʃəl/',
    wordFamily: ['confide (v)', 'confidential (adj)', 'confidentiality (n)'], paraphrases: ['private', 'classified'], collocations: ['strictly confidential'],
    example: 'Do not leave confidential client files unattended on your desk.',
    exampleVi: 'Không để tài liệu bảo mật của khách hàng trên bàn làm việc.',
    sentences: ['Do not leave confidential client files unattended on your desk.'],
    translations: ['Không để tài liệu bảo mật của khách hàng trên bàn làm việc.']
  },
  {
    id: 5046, word: 'Authorize', type: 'v', meaning: 'Ủy quyền, cấp phép chính thức',
    topic: 'Office Procedures', level: 2, toeicBand: 600, tier: 3, ipa: '/ˈɔː.θər.aɪz/',
    wordFamily: ['authorize (v)', 'authorization (n)', 'authorized (adj)'], paraphrases: ['approve', 'permit'], collocations: ['authorized personnel only'],
    example: 'Only authorized laboratory staff may enter the sterile storage wing.',
    exampleVi: 'Chỉ nhân viên được cấp phép mới được vào khu lưu trữ vô trùng.',
    sentences: ['Only authorized laboratory staff may enter the sterile storage wing.'],
    translations: ['Chỉ nhân viên được cấp phép mới được vào khu lưu trữ vô trùng.']
  },
  {
    id: 5047, word: 'Discrepancy', type: 'n', meaning: 'Sự sai lệch, không khớp số liệu',
    topic: 'Office Procedures', level: 3, toeicBand: 750, tier: 4, ipa: '/dɪˈskrep.ən.si/',
    wordFamily: ['discrepancy (n)'], paraphrases: ['mismatch', 'inconsistency', 'error'], collocations: ['minor discrepancy'],
    example: 'Accounting spotted a minor discrepancy between the receipt and the ledger.',
    exampleVi: 'Phòng kế toán phát hiện sai lệch nhỏ giữa hóa đơn và sổ cái.',
    sentences: ['Accounting spotted a minor discrepancy between the receipt and the ledger.'],
    translations: ['Phòng kế toán phát hiện sai lệch nhỏ giữa hóa đơn và sổ cái.']
  },
  {
    id: 5048, word: 'Rectify', type: 'v', meaning: 'Chỉnh sửa, khắc phục sai sót',
    topic: 'Office Procedures', level: 3, toeicBand: 900, tier: 5, ipa: '/ˈrek.tɪ.faɪ/',
    wordFamily: ['rectify (v)', 'rectification (n)'], paraphrases: ['correct', 'fix', 'remedy'], collocations: ['rectify an error'],
    example: 'Support apologized and moved quickly to rectify the billing mistake.',
    exampleVi: 'Bộ phận hỗ trợ xin lỗi và nhanh chóng khắc phục sai sót hóa đơn.',
    sentences: ['Support apologized and moved quickly to rectify the billing mistake.'],
    translations: ['Bộ phận hỗ trợ xin lỗi và nhanh chóng khắc phục sai sót hóa đơn.']
  },

  // ==================== 7. MANUFACTURING & QA (5049-5056) ====================
  {
    id: 5049, word: 'Inspect', type: 'v', meaning: 'Kiểm tra kỹ thuật, thanh tra',
    topic: 'Manufacturing & QA', level: 1, toeicBand: 350, tier: 1, ipa: '/ɪnˈspekt/',
    wordFamily: ['inspect (v)', 'inspection (n)', 'inspector (n)'], paraphrases: ['examine', 'check'], collocations: ['routine inspection'],
    example: 'Technicians are inspecting the overhead pipes for minor leaks.',
    exampleVi: 'Kỹ thuật viên đang kiểm tra đường ống trên cao tìm vết rò rỉ.',
    sentences: ['Technicians are inspecting the overhead pipes for minor leaks.'],
    translations: ['Kỹ thuật viên đang kiểm tra đường ống trên cao tìm vết rò rỉ.']
  },
  {
    id: 5050, word: 'Assemble', type: 'v', meaning: 'Lắp ráp; tập hợp lại',
    topic: 'Manufacturing & QA', level: 2, toeicBand: 450, tier: 2, ipa: '/əˈsem.bəl/',
    wordFamily: ['assemble (v)', 'assembly (n)'], paraphrases: ['put together', 'construct'], collocations: ['assembly line'],
    example: 'Each worker on the assembly line inspects the frame before attaching wheels.',
    exampleVi: 'Công nhân trên dây chuyền lắp ráp kiểm tra khung trước khi gắn bánh xe.',
    sentences: ['Each worker on the assembly line inspects the frame before attaching wheels.'],
    translations: ['Công nhân trên dây chuyền lắp ráp kiểm tra khung trước khi gắn bánh xe.']
  },
  {
    id: 5051, word: 'Defective', type: 'adj', meaning: 'Bị lỗi, hư hỏng (sản phẩm)',
    topic: 'Manufacturing & QA', level: 2, toeicBand: 600, tier: 3, ipa: '/dɪˈfek.tɪv/',
    wordFamily: ['defect (n)', 'defective (adj)'], paraphrases: ['faulty', 'flawed'], collocations: ['replace defective units'],
    example: 'Quality assurance recalled 300 defective chargers from the warehouse.',
    exampleVi: 'Bộ phận QA đã thu hồi 300 bộ sạc lỗi khỏi kho hàng.',
    sentences: ['Quality assurance recalled 300 defective chargers from the warehouse.'],
    translations: ['Bộ phận QA đã thu hồi 300 bộ sạc lỗi khỏi kho hàng.']
  },
  {
    id: 5052, word: 'Malfunction', type: 'n', meaning: 'Sự trục trặc máy móc',
    topic: 'Manufacturing & QA', level: 2, toeicBand: 600, tier: 3, ipa: '/ˌmælˈfʌŋk.ʃən/',
    wordFamily: ['malfunction (n/v)'], paraphrases: ['breakdown', 'glitch'], collocations: ['equipment malfunction'],
    example: 'Production paused briefly due to a conveyor belt malfunction.',
    exampleVi: 'Quá trình sản xuất tạm dừng ngắn do trục trặc băng chuyền.',
    sentences: ['Production paused briefly due to a conveyor belt malfunction.'],
    translations: ['Quá trình sản xuất tạm dừng ngắn do trục trặc băng chuyền.']
  },
  {
    id: 5053, word: 'Calibrate', type: 'v', meaning: 'Hiệu chỉnh độ chính xác thiết bị',
    topic: 'Manufacturing & QA', level: 3, toeicBand: 750, tier: 4, ipa: '/ˈkæl.ɪ.breɪt/',
    wordFamily: ['calibrate (v)', 'calibration (n)'], paraphrases: ['adjust', 'fine-tune'], collocations: ['calibrate sensors'],
    example: 'Engineers must calibrate the laser sensors before starting the night shift.',
    exampleVi: 'Kỹ sư phải hiệu chỉnh cảm biến laser trước khi bắt đầu ca đêm.',
    sentences: ['Engineers must calibrate the laser sensors before starting the night shift.'],
    translations: ['Kỹ sư phải hiệu chỉnh cảm biến laser trước khi bắt đầu ca đêm.']
  },
  {
    id: 5054, word: 'Streamline', type: 'v', meaning: 'Tinh gọn hóa quy trình',
    topic: 'Manufacturing & QA', level: 3, toeicBand: 750, tier: 4, ipa: '/ˈstriːm.laɪn/',
    wordFamily: ['streamline (v)', 'streamlined (adj)'], paraphrases: ['simplify', 'optimize'], collocations: ['streamline workflow'],
    example: 'Automating inventory scans streamlined our daily packing workflow.',
    exampleVi: 'Tự động hóa quét tồn kho đã tinh gọn quy trình đóng gói hàng ngày.',
    sentences: ['Automating inventory scans streamlined our daily packing workflow.'],
    translations: ['Tự động hóa quét tồn kho đã tinh gọn quy trình đóng gói hàng ngày.']
  },
  {
    id: 5055, word: 'Output', type: 'n', meaning: 'Sản lượng, đầu ra sản xuất',
    topic: 'Manufacturing & QA', level: 2, toeicBand: 600, tier: 3, ipa: '/ˈaʊt.pʊt/',
    wordFamily: ['output (n)'], paraphrases: ['production volume', 'yield'], collocations: ['boost daily output'],
    example: 'Installing robotic welders boosted daily factory output by 22 percent.',
    exampleVi: 'Lắp đặt robot hàn giúp tăng sản lượng nhà máy hàng ngày lên 22%.',
    sentences: ['Installing robotic welders boosted daily factory output by 22 percent.'],
    translations: ['Lắp đặt robot hàn giúp tăng sản lượng nhà máy hàng ngày lên 22%.']
  },
  {
    id: 5056, word: 'Stringent', type: 'adj', meaning: 'Nghiêm ngặt, khắt khe',
    topic: 'Manufacturing & QA', level: 3, toeicBand: 900, tier: 5, ipa: '/ˈstrɪn.dʒənt/',
    wordFamily: ['stringent (adj)', 'stringently (adv)'], paraphrases: ['strict', 'rigorous'], collocations: ['stringent safety regulations'],
    example: 'Pharmaceutical plants operate under the most stringent sanitation standards.',
    exampleVi: 'Nhà máy dược vận hành dưới những tiêu chuẩn vệ sinh nghiêm ngặt nhất.',
    sentences: ['Pharmaceutical plants operate under the most stringent sanitation standards.'],
    translations: ['Nhà máy dược vận hành dưới những tiêu chuẩn vệ sinh nghiêm ngặt nhất.']
  },

  // ==================== 8. PURCHASING & LOGISTICS (5057-5064) ====================
  {
    id: 5057, word: 'Shipment', type: 'n', meaning: 'Lô hàng vận chuyển',
    topic: 'Purchasing & Logistics', level: 1, toeicBand: 350, tier: 1, ipa: '/ˈʃɪp.mənt/',
    wordFamily: ['ship (v/n)', 'shipment (n)'], paraphrases: ['delivery', 'freight', 'cargo'], collocations: ['track a shipment'],
    example: 'Your wholesale shipment of office chairs arrives Tuesday.',
    exampleVi: 'Lô hàng ghế văn phòng giá sỉ của bạn sẽ đến vào thứ Ba.',
    sentences: ['Your wholesale shipment of office chairs arrives Tuesday.'],
    translations: ['Lô hàng ghế văn phòng giá sỉ của bạn sẽ đến vào thứ Ba.']
  },
  {
    id: 5058, word: 'Inventory', type: 'n', meaning: 'Hàng tồn kho, bảng kiểm kê',
    topic: 'Purchasing & Logistics', level: 2, toeicBand: 450, tier: 2, ipa: '/ˈɪn.vən.tɔːr.i/',
    wordFamily: ['inventory (n/v)'], paraphrases: ['stock', 'supply'], collocations: ['take inventory'],
    example: 'The store closes early Sunday so staff can take annual inventory.',
    exampleVi: 'Cửa hàng đóng sớm Chủ Nhật để nhân viên kiểm kê hàng tồn cuối năm.',
    sentences: ['The store closes early Sunday so staff can take annual inventory.'],
    translations: ['Cửa hàng đóng sớm Chủ Nhật để nhân viên kiểm kê hàng tồn cuối năm.']
  },
  {
    id: 5059, word: 'Vendor', type: 'n', meaning: 'Nhà cung cấp, người bán hàng',
    topic: 'Purchasing & Logistics', level: 2, toeicBand: 600, tier: 3, ipa: '/ˈven.dər/',
    wordFamily: ['vendor (n)', 'vend (v)'], paraphrases: ['supplier', 'distributor'], collocations: ['preferred vendor'],
    example: 'Procurement compared quotes from three certified paper vendors.',
    exampleVi: 'Bộ phận thu mua đã so sánh báo giá từ ba nhà cung cấp giấy đạt chuẩn.',
    sentences: ['Procurement compared quotes from three certified paper vendors.'],
    translations: ['Bộ phận thu mua đã so sánh báo giá từ ba nhà cung cấp giấy đạt chuẩn.']
  },
  {
    id: 5060, word: 'Backordered', type: 'adj', meaning: 'Tạm hết hàng (đang chờ nhập kho)',
    topic: 'Purchasing & Logistics', level: 2, toeicBand: 600, tier: 3, ipa: '/ˈbækˌɔːr.dərd/',
    wordFamily: ['backorder (n/v)', 'backordered (adj)'], paraphrases: ['temporarily out of stock'], collocations: ['item is backordered'],
    example: 'Aluminum stands are backordered until October 6 due to factory demand.',
    exampleVi: 'Kệ nhôm tạm hết hàng đến ngày 6/10 do nhu cầu nhà máy tăng cao.',
    sentences: ['Aluminum stands are backordered until October 6 due to factory demand.'],
    translations: ['Kệ nhôm tạm hết hàng đến ngày 6/10 do nhu cầu nhà máy tăng cao.']
  },
  {
    id: 5061, word: 'Courier', type: 'n', meaning: 'Đơn vị / nhân viên chuyển phát nhanh',
    topic: 'Purchasing & Logistics', level: 2, toeicBand: 450, tier: 2, ipa: '/ˈkʊr.i.ər/',
    wordFamily: ['courier (n)'], paraphrases: ['messenger', 'express carrier'], collocations: ['overnight courier'],
    example: 'Send the signed original deed via overnight courier before 4 P.M.',
    exampleVi: 'Hãy gửi bản hợp đồng gốc đã ký qua chuyển phát nhanh qua đêm trước 4 giờ chiều.',
    sentences: ['Send the signed original deed via overnight courier before 4 P.M.'],
    translations: ['Hãy gửi bản hợp đồng gốc đã ký qua chuyển phát nhanh qua đêm trước 4 giờ chiều.']
  },
  {
    id: 5062, word: 'Expedite', type: 'v', meaning: 'Xúc tiến, đẩy nhanh giao hàng',
    topic: 'Purchasing & Logistics', level: 3, toeicBand: 750, tier: 4, ipa: '/ˈek.spə.daɪt/',
    wordFamily: ['expedite (v)', 'expedited (adj)'], paraphrases: ['speed up', 'fast-track'], collocations: ['expedited shipping'],
    example: 'We paid an extra fee to expedite customs clearance for urgent parts.',
    exampleVi: 'Chúng tôi trả thêm phí để đẩy nhanh thông quan cho linh kiện khẩn cấp.',
    sentences: ['We paid an extra fee to expedite customs clearance for urgent parts.'],
    translations: ['Chúng tôi trả thêm phí để đẩy nhanh thông quan cho linh kiện khẩn cấp.']
  },
  {
    id: 5063, word: 'Wholesale', type: 'adj', meaning: 'Bán buôn, giá sỉ',
    topic: 'Purchasing & Logistics', level: 2, toeicBand: 600, tier: 3, ipa: '/ˈhoʊl.seɪl/',
    wordFamily: ['wholesale (adj/n)', 'wholesaler (n)'], paraphrases: ['bulk', 'trade rate'], collocations: ['wholesale price'],
    example: 'Cafes ordering over 50 kilograms qualify for our wholesale coffee price.',
    exampleVi: 'Các quán cà phê đặt trên 50kg đủ điều kiện hưởng giá bán sỉ.',
    sentences: ['Cafes ordering over 50 kilograms qualify for our wholesale coffee price.'],
    translations: ['Các quán cà phê đặt trên 50kg đủ điều kiện hưởng giá bán sỉ.']
  },
  {
    id: 5064, word: 'Procure', type: 'v', meaning: 'Thu mua, tìm nguồn cung ứng',
    topic: 'Purchasing & Logistics', level: 3, toeicBand: 900, tier: 5, ipa: '/prəˈkjʊr/',
    wordFamily: ['procure (v)', 'procurement (n)'], paraphrases: ['acquire', 'obtain', 'source'], collocations: ['procurement department'],
    example: 'The procurement team secured reliable aluminum suppliers before Q3.',
    exampleVi: 'Đội thu mua đã chốt được các nhà cung ứng nhôm tin cậy trước quý 3.',
    sentences: ['The procurement team secured reliable aluminum suppliers before Q3.'],
    translations: ['Đội thu mua đã chốt được các nhà cung ứng nhôm tin cậy trước quý 3.']
  },

  // ==================== 9. TRAVEL & HOSPITALITY (5065-5072) ====================
  {
    id: 5065, word: 'Departure', type: 'n', meaning: 'Sự khởi hành',
    topic: 'Travel & Hospitality', level: 1, toeicBand: 350, tier: 1, ipa: '/dɪˈpɑːr.tʃər/',
    wordFamily: ['depart (v)', 'departure (n)'], paraphrases: ['leaving', 'takeoff'], collocations: ['departure gate'],
    example: 'Passengers must proceed to departure gate 12 forty minutes before takeoff.',
    exampleVi: 'Hành khách di chuyển tới cửa khởi hành số 12 trước giờ cất cánh 40 phút.',
    sentences: ['Passengers must proceed to departure gate 12 forty minutes before takeoff.'],
    translations: ['Hành khách di chuyển tới cửa khởi hành số 12 trước giờ cất cánh 40 phút.']
  },
  {
    id: 5066, word: 'Reservation', type: 'n', meaning: 'Sự đặt chỗ trước',
    topic: 'Travel & Hospitality', level: 1, toeicBand: 350, tier: 1, ipa: '/ˌrez.ərˈveɪ.ʃən/',
    wordFamily: ['reserve (v)', 'reservation (n)'], paraphrases: ['booking', 'appointment'], collocations: ['make a reservation'],
    example: 'Because Saturday evenings are busy, advance dinner reservations are advised.',
    exampleVi: 'Vì tối thứ Bảy đông khách, bạn nên đặt bàn ăn tối trước.',
    sentences: ['Because Saturday evenings are busy, advance dinner reservations are advised.'],
    translations: ['Vì tối thứ Bảy đông khách, bạn nên đặt bàn ăn tối trước.']
  },
  {
    id: 5067, word: 'Itinerary', type: 'n', meaning: 'Lịch trình chuyến đi chi tiết',
    topic: 'Travel & Hospitality', level: 2, toeicBand: 450, tier: 2, ipa: '/aɪˈtɪn.ə.rer.i/',
    wordFamily: ['itinerary (n)'], paraphrases: ['travel schedule', 'route plan'], collocations: ['flight itinerary'],
    example: 'Your travel agent emailed an updated itinerary showing the earlier flight.',
    exampleVi: 'Đại lý du lịch đã gửi email lịch trình cập nhật chuyến bay sớm hơn.',
    sentences: ['Your travel agent emailed an updated itinerary showing the earlier flight.'],
    translations: ['Đại lý du lịch đã gửi email lịch trình cập nhật chuyến bay sớm hơn.']
  },
  {
    id: 5068, word: 'Accommodation', type: 'n', meaning: 'Chỗ ở, nơi lưu trú',
    topic: 'Travel & Hospitality', level: 1, toeicBand: 450, tier: 2, ipa: '/əˌkɒm.əˈdeɪ.ʃən/',
    wordFamily: ['accommodate (v)', 'accommodation (n)'], paraphrases: ['lodging', 'hotel room'], collocations: ['hotel accommodations'],
    example: 'Conference organizers arranged complimentary accommodations near the venue.',
    exampleVi: 'Ban tổ chức hội nghị bố trí chỗ lưu trú miễn phí gần địa điểm.',
    sentences: ['Conference organizers arranged complimentary accommodations near the venue.'],
    translations: ['Ban tổ chức hội nghị bố trí chỗ lưu trú miễn phí gần địa điểm.']
  },
  {
    id: 5069, word: 'Complimentary', type: 'adj', meaning: 'Miễn phí (đi kèm dịch vụ)',
    topic: 'Travel & Hospitality', level: 2, toeicBand: 600, tier: 3, ipa: '/ˌkɒm.plɪˈmen.tər.i/',
    wordFamily: ['compliment (n/v)', 'complimentary (adj)'], paraphrases: ['free of charge', 'at no cost'], collocations: ['complimentary shuttle'],
    example: 'All hotel guests enjoy a complimentary airport shuttle every 30 minutes.',
    exampleVi: 'Mọi khách lưu trú khách sạn được hưởng xe đưa đón sân bay miễn phí.',
    sentences: ['All hotel guests enjoy a complimentary airport shuttle every 30 minutes.'],
    translations: ['Mọi khách lưu trú khách sạn được hưởng xe đưa đón sân bay miễn phí.']
  },
  {
    id: 5070, word: 'Commuter', type: 'n', meaning: 'Người đi lại hàng ngày (đi làm bằng tàu/xe)',
    topic: 'Travel & Hospitality', level: 2, toeicBand: 600, tier: 3, ipa: '/kəˈmjuː.tər/',
    wordFamily: ['commute (v/n)', 'commuter (n)'], paraphrases: ['daily traveler', 'passenger'], collocations: ['commuter rail'],
    example: 'Morning express trains serve thousands of suburban commuters each weekday.',
    exampleVi: 'Các chuyến tàu tốc hành sáng phục vụ hàng ngàn người đi làm ngoại ô mỗi ngày.',
    sentences: ['Morning express trains serve thousands of suburban commuters each weekday.'],
    translations: ['Các chuyến tàu tốc hành sáng phục vụ hàng ngàn người đi làm ngoại ô mỗi ngày.']
  },
  {
    id: 5071, word: 'Layover', type: 'n', meaning: 'Thời gian quá cảnh chờ nối chuyến',
    topic: 'Travel & Hospitality', level: 3, toeicBand: 750, tier: 4, ipa: '/ˈleɪ.oʊ.vər/',
    wordFamily: ['layover (n)'], paraphrases: ['stopover', 'transit wait'], collocations: ['two-hour layover'],
    example: 'Travelers with a four-hour layover in Seoul can access the transit lounge.',
    exampleVi: 'Hành khách quá cảnh 4 giờ ở Seoul có thể sử dụng phòng chờ chuyển tiếp.',
    sentences: ['Travelers with a four-hour layover in Seoul can access the transit lounge.'],
    translations: ['Hành khách quá cảnh 4 giờ ở Seoul có thể sử dụng phòng chờ chuyển tiếp.']
  },
  {
    id: 5072, word: 'Concierge', type: 'n', meaning: 'Nhân viên hỗ trợ thông tin khách sạn',
    topic: 'Travel & Hospitality', level: 3, toeicBand: 900, tier: 5, ipa: '/ˌkɑːn.siˈerʒ/',
    wordFamily: ['concierge (n)'], paraphrases: ['guest relations desk', 'attendant'], collocations: ['hotel concierge'],
    example: 'Ask the hotel concierge to reserve theater tickets and airport taxis.',
    exampleVi: 'Hãy nhờ nhân viên hỗ trợ khách sạn đặt vé xem kịch và taxi sân bay.',
    sentences: ['Ask the hotel concierge to reserve theater tickets and airport taxis.'],
    translations: ['Hãy nhờ nhân viên hỗ trợ khách sạn đặt vé xem kịch và taxi sân bay.']
  },

  // ==================== 10. IT & TELECOMMUNICATIONS (5073-5080) ====================
  {
    id: 5073, word: 'Upgrade', type: 'v', meaning: 'Nâng cấp phần mềm, hệ thống',
    topic: 'IT & Telecommunications', level: 1, toeicBand: 350, tier: 1, ipa: '/ʌpˈɡreɪd/',
    wordFamily: ['upgrade (v/n)'], paraphrases: ['update', 'enhance'], collocations: ['system upgrade'],
    example: 'IT will upgrade the company email servers between midnight and 3:00 A.M.',
    exampleVi: 'Bộ phận IT sẽ nâng cấp máy chủ email từ nửa đêm đến 3 giờ sáng.',
    sentences: ['IT will upgrade the company email servers between midnight and 3:00 A.M.'],
    translations: ['Bộ phận IT sẽ nâng cấp máy chủ email từ nửa đêm đến 3 giờ sáng.']
  },
  {
    id: 5074, word: 'Attach', type: 'v', meaning: 'Đính kèm tệp tin trong email',
    topic: 'IT & Telecommunications', level: 1, toeicBand: 350, tier: 1, ipa: '/əˈtætʃ/',
    wordFamily: ['attach (v)', 'attachment (n)'], paraphrases: ['enclose', 'include'], collocations: ['email attachment'],
    example: 'I have attached the revised budget spreadsheet for your review.',
    exampleVi: 'Tôi đã đính kèm bảng tính ngân sách sửa đổi để bạn xem xét.',
    sentences: ['I have attached the revised budget spreadsheet for your review.'],
    translations: ['Tôi đã đính kèm bảng tính ngân sách sửa đổi để bạn xem xét.']
  },
  {
    id: 5075, word: 'Compatible', type: 'adj', meaning: 'Tương thích phần mềm/phần cứng',
    topic: 'IT & Telecommunications', level: 2, toeicBand: 600, tier: 3, ipa: '/kəmˈpæt.ə.bəl/',
    wordFamily: ['compatible (adj)', 'compatibility (n)'], paraphrases: ['matching', 'supported'], collocations: ['compatible with'],
    example: 'Please confirm that your software is compatible with the new operating system.',
    exampleVi: 'Vui lòng xác nhận phần mềm tương thích với hệ điều hành mới.',
    sentences: ['Please confirm that your software is compatible with the new operating system.'],
    translations: ['Vui lòng xác nhận phần mềm tương thích với hệ điều hành mới.']
  },
  {
    id: 5076, word: 'Troubleshoot', type: 'v', meaning: 'Chẩn đoán và khắc phục sự cố',
    topic: 'IT & Telecommunications', level: 2, toeicBand: 600, tier: 3, ipa: '/ˈtrʌb.əl.ʃuːt/',
    wordFamily: ['troubleshoot (v)', 'troubleshooting (n)'], paraphrases: ['diagnose', 'resolve an issue'], collocations: ['troubleshoot connectivity'],
    example: 'Call the help desk if you need help troubleshooting printer connectivity.',
    exampleVi: 'Hãy gọi bộ phận hỗ trợ nếu cần trợ giúp sửa lỗi kết nối máy in.',
    sentences: ['Call the help desk if you need help troubleshooting printer connectivity.'],
    translations: ['Hãy gọi bộ phận hỗ trợ nếu cần trợ giúp sửa lỗi kết nối máy in.']
  },
  {
    id: 5077, word: 'Encrypt', type: 'v', meaning: 'Mã hóa bảo mật dữ liệu',
    topic: 'IT & Telecommunications', level: 3, toeicBand: 750, tier: 4, ipa: '/ɪnˈkrɪpt/',
    wordFamily: ['encrypt (v)', 'encryption (n)', 'encrypted (adj)'], paraphrases: ['encode', 'secure data'], collocations: ['encrypted cloud storage'],
    example: 'All sensitive medical records are automatically encrypted before upload.',
    exampleVi: 'Toàn bộ hồ sơ y tế nhạy cảm đều được tự động mã hóa trước khi tải lên.',
    sentences: ['All sensitive medical records are automatically encrypted before upload.'],
    translations: ['Toàn bộ hồ sơ y tế nhạy cảm đều được tự động mã hóa trước khi tải lên.']
  },
  {
    id: 5078, word: 'Outage', type: 'n', meaning: 'Sự cố mất điện / mất mạng',
    topic: 'IT & Telecommunications', level: 3, toeicBand: 750, tier: 4, ipa: '/ˈaʊ.tɪdʒ/',
    wordFamily: ['outage (n)'], paraphrases: ['blackout', 'service downtime'], collocations: ['power outage'],
    example: 'Backup generators kept servers running smoothly during last night’s power outage.',
    exampleVi: 'Máy phát điện dự phòng giúp máy chủ chạy ổn định trong sự cố mất điện tối qua.',
    sentences: ['Backup generators kept servers running smoothly during last night’s power outage.'],
    translations: ['Máy phát điện dự phòng giúp máy chủ chạy ổn định trong sự cố mất điện tối qua.']
  },
  {
    id: 5079, word: 'Bandwidth', type: 'n', meaning: 'Băng thông kết nối mạng',
    topic: 'IT & Telecommunications', level: 3, toeicBand: 750, tier: 4, ipa: '/ˈbænd.wɪdθ/',
    wordFamily: ['bandwidth (n)'], paraphrases: ['network capacity', 'connection speed'], collocations: ['high bandwidth'],
    example: 'Video conferences consume substantial network bandwidth during peak hours.',
    exampleVi: 'Hội nghị truyền hình tiêu tốn nhiều băng thông mạng trong giờ cao điểm.',
    sentences: ['Video conferences consume substantial network bandwidth during peak hours.'],
    translations: ['Hội nghị truyền hình tiêu tốn nhiều băng thông mạng trong giờ cao điểm.']
  },
  {
    id: 5080, word: 'Obsolete', type: 'adj', meaning: 'Lỗi thời, không còn dùng nữa',
    topic: 'IT & Telecommunications', level: 3, toeicBand: 900, tier: 5, ipa: '/ˌɒb.səˈliːt/',
    wordFamily: ['obsolete (adj)', 'obsolescence (n)'], paraphrases: ['outdated', 'antiquated'], collocations: ['render obsolete'],
    example: 'Cloud storage quickly rendered physical floppy disks completely obsolete.',
    exampleVi: 'Lưu trữ đám mây nhanh chóng khiến đĩa mềm trở nên hoàn toàn lỗi thời.',
    sentences: ['Cloud storage quickly rendered physical floppy disks completely obsolete.'],
    translations: ['Lưu trữ đám mây nhanh chóng khiến đĩa mềm trở nên hoàn toàn lỗi thời.']
  },

  // ==================== 11. REAL ESTATE & PROPERTY (5081-5088) ====================
  {
    id: 5081, word: 'Lease', type: 'n', meaning: 'Hợp đồng thuê mặt bằng; cho thuê',
    topic: 'Real Estate & Property', level: 2, toeicBand: 450, tier: 2, ipa: '/liːs/',
    wordFamily: ['lease (n/v)'], paraphrases: ['rental agreement', 'tenancy'], collocations: ['renew a lease'],
    example: 'The clinic plans to renew its office lease on Oak Street for three years.',
    exampleVi: 'Phòng khám dự định gia hạn hợp đồng thuê văn phòng thêm ba năm.',
    sentences: ['The clinic plans to renew its office lease on Oak Street for three years.'],
    translations: ['Phòng khám dự định gia hạn hợp đồng thuê văn phòng thêm ba năm.']
  },
  {
    id: 5082, word: 'Renovate', type: 'v', meaning: 'Cải tạo, tân trang tòa nhà',
    topic: 'Real Estate & Property', level: 2, toeicBand: 450, tier: 2, ipa: '/ˈren.ə.veɪt/',
    wordFamily: ['renovate (v)', 'renovation (n)'], paraphrases: ['remodel', 'refurbish'], collocations: ['undergo renovation'],
    example: 'The lobby is temporarily closed while contractors renovate the reception area.',
    exampleVi: 'Khu vực sảnh tạm đóng cửa trong lúc nhà thầu cải tạo quầy lễ tân.',
    sentences: ['The lobby is temporarily closed while contractors renovate the reception area.'],
    translations: ['Khu vực sảnh tạm đóng cửa trong lúc nhà thầu cải tạo quầy lễ tân.']
  },
  {
    id: 5083, word: 'Tenant', type: 'n', meaning: 'Người thuê nhà / văn phòng',
    topic: 'Real Estate & Property', level: 2, toeicBand: 600, tier: 3, ipa: '/ˈten.ənt/',
    wordFamily: ['tenant (n)', 'tenancy (n)'], paraphrases: ['renter', 'occupant'], collocations: ['commercial tenant'],
    example: 'Building management notified all tenants about elevator maintenance Saturday.',
    exampleVi: 'Ban quản lý tòa nhà thông báo cho người thuê về bảo trì thang máy thứ Bảy.',
    sentences: ['Building management notified all tenants about elevator maintenance Saturday.'],
    translations: ['Ban quản lý tòa nhà thông báo cho người thuê về bảo trì thang máy thứ Bảy.']
  },
  {
    id: 5084, word: 'Vacancy', type: 'n', meaning: 'Mặt bằng trống; vị trí còn trống',
    topic: 'Real Estate & Property', level: 2, toeicBand: 600, tier: 3, ipa: '/ˈveɪ.kən.si/',
    wordFamily: ['vacant (adj)', 'vacancy (n)', 'vacate (v)'], paraphrases: ['opening', 'available unit'], collocations: ['no vacancies'],
    example: 'Due to high demand, there are currently no retail vacancies in the plaza.',
    exampleVi: 'Do nhu cầu cao, hiện không còn mặt bằng bán lẻ trống tại khu thương mại.',
    sentences: ['Due to high demand, there are currently no retail vacancies in the plaza.'],
    translations: ['Do nhu cầu cao, hiện không còn mặt bằng bán lẻ trống tại khu thương mại.']
  },
  {
    id: 5085, word: 'Relocate', type: 'v', meaning: 'Di dời địa điểm văn phòng',
    topic: 'Real Estate & Property', level: 2, toeicBand: 450, tier: 2, ipa: '/ˌriː.loʊˈkeɪt/',
    wordFamily: ['relocate (v)', 'relocation (n)'], paraphrases: ['move to a new site'], collocations: ['relocate headquarters'],
    example: 'Greenfield Market is relocating to a larger storefront at Riverfront Plaza.',
    exampleVi: 'Cửa hàng Greenfield đang chuyển tới mặt bằng lớn hơn tại Riverfront Plaza.',
    sentences: ['Greenfield Market is relocating to a larger storefront at Riverfront Plaza.'],
    translations: ['Cửa hàng Greenfield đang chuyển tới mặt bằng lớn hơn tại Riverfront Plaza.']
  },
  {
    id: 5086, word: 'Adjacent', type: 'adj', meaning: 'Liền kề, ngay sát cạnh',
    topic: 'Real Estate & Property', level: 3, toeicBand: 750, tier: 4, ipa: '/əˈdʒeɪ.sənt/',
    wordFamily: ['adjacent (adj)'], paraphrases: ['next to', 'adjoining'], collocations: ['adjacent to the garage'],
    example: 'Visitor parking is located in the garage directly adjacent to the West Wing.',
    exampleVi: 'Bãi đỗ xe khách nằm ở nhà xe ngay sát cạnh Khu Tây.',
    sentences: ['Visitor parking is located in the garage directly adjacent to the West Wing.'],
    translations: ['Bãi đỗ xe khách nằm ở nhà xe ngay sát cạnh Khu Tây.']
  },
  {
    id: 5087, word: 'Premises', type: 'n', meaning: 'Khuôn viên, cơ sở mặt bằng',
    topic: 'Real Estate & Property', level: 3, toeicBand: 750, tier: 4, ipa: '/ˈprem.ɪ.sɪz/',
    wordFamily: ['premises (n)'], paraphrases: ['property', 'building grounds'], collocations: ['on the premises'],
    example: 'Smoking is strictly prohibited anywhere on the hospital premises.',
    exampleVi: 'Hút thuốc bị nghiêm cấm tại mọi khu vực trong khuôn viên bệnh viện.',
    sentences: ['Smoking is strictly prohibited anywhere on the hospital premises.'],
    translations: ['Hút thuốc bị nghiêm cấm tại mọi khu vực trong khuôn viên bệnh viện.']
  },
  {
    id: 5088, word: 'Appraise', type: 'v', meaning: 'Định giá bất động sản',
    topic: 'Real Estate & Property', level: 3, toeicBand: 900, tier: 5, ipa: '/əˈpreɪz/',
    wordFamily: ['appraise (v)', 'appraisal (n)'], paraphrases: ['assess value', 'estimate'], collocations: ['property appraisal'],
    example: 'An independent inspector appraised the commercial warehouse at $2.4 million.',
    exampleVi: 'Thẩm định viên độc lập định giá nhà kho thương mại ở mức 2,4 triệu USD.',
    sentences: ['An independent inspector appraised the commercial warehouse at $2.4 million.'],
    translations: ['Thẩm định viên độc lập định giá nhà kho thương mại ở mức 2,4 triệu USD.']
  },

  // ==================== 12. HEALTH, SAFETY & INSURANCE (5089-5096) ====================
  {
    id: 5089, word: 'Claim', type: 'n', meaning: 'Đơn yêu cầu bồi thường bảo hiểm',
    topic: 'Health, Safety & Insurance', level: 2, toeicBand: 450, tier: 2, ipa: '/kleɪm/',
    wordFamily: ['claim (n/v)', 'claimant (n)'], paraphrases: ['compensation request'], collocations: ['file an insurance claim'],
    example: 'Please submit your medical claim form within 30 days of hospital discharge.',
    exampleVi: 'Vui lòng nộp đơn yêu cầu bồi thường y tế trong vòng 30 ngày kể từ ngày xuất viện.',
    sentences: ['Please submit your medical claim form within 30 days of hospital discharge.'],
    translations: ['Vui lòng nộp đơn yêu cầu bồi thường y tế trong vòng 30 ngày kể từ ngày xuất viện.']
  },
  {
    id: 5090, word: 'Precaution', type: 'n', meaning: 'Biện pháp phòng ngừa an toàn',
    topic: 'Health, Safety & Insurance', level: 2, toeicBand: 600, tier: 3, ipa: '/prɪˈkɔː.ʃən/',
    wordFamily: ['precaution (n)', 'precautionary (adj)'], paraphrases: ['safeguard', 'safety measure'], collocations: ['as a safety precaution'],
    example: 'As a safety precaution, technicians must wear protective goggles on the floor.',
    exampleVi: 'Như biện pháp phòng ngừa an toàn, kỹ thuật viên phải đeo kính bảo hộ ở xưởng.',
    sentences: ['As a safety precaution, technicians must wear protective goggles on the floor.'],
    translations: ['Như biện pháp phòng ngừa an toàn, kỹ thuật viên phải đeo kính bảo hộ ở xưởng.']
  },
  {
    id: 5091, word: 'Coverage', type: 'n', meaning: 'Phạm vi bảo hiểm',
    topic: 'Health, Safety & Insurance', level: 2, toeicBand: 600, tier: 3, ipa: '/ˈkʌv.ər.ɪdʒ/',
    wordFamily: ['cover (v/n)', 'coverage (n)'], paraphrases: ['protection', 'benefits'], collocations: ['comprehensive coverage'],
    example: 'Our premium policy offers dental and vision coverage at no extra cost.',
    exampleVi: 'Gói bảo hiểm cao cấp cung cấp quyền lợi nha khoa và thị lực không tính phí thêm.',
    sentences: ['Our premium policy offers dental and vision coverage at no extra cost.'],
    translations: ['Gói bảo hiểm cao cấp cung cấp quyền lợi nha khoa và thị lực không tính phí thêm.']
  },
  {
    id: 5092, word: 'Evacuate', type: 'v', meaning: 'Sơ tán khẩn cấp',
    topic: 'Health, Safety & Insurance', level: 2, toeicBand: 600, tier: 3, ipa: '/ɪˈvæk.ju.eɪt/',
    wordFamily: ['evacuate (v)', 'evacuation (n)'], paraphrases: ['clear out', 'exit rapidly'], collocations: ['evacuation drill'],
    example: 'During the fire drill, all personnel evacuated the building within four minutes.',
    exampleVi: 'Trong buổi diễn tập chữa cháy, toàn bộ nhân sự sơ tán khỏi tòa nhà trong 4 phút.',
    sentences: ['During the fire drill, all personnel evacuated the building within four minutes.'],
    translations: ['Trong buổi diễn tập chữa cháy, toàn bộ nhân sự sơ tán khỏi tòa nhà trong 4 phút.']
  },
  {
    id: 5093, word: 'Sanitation', type: 'n', meaning: 'Vệ sinh an toàn thực phẩm/môi trường',
    topic: 'Health, Safety & Insurance', level: 2, toeicBand: 600, tier: 3, ipa: '/ˌsæn.ɪˈteɪ.ʃən/',
    wordFamily: ['sanitize (v)', 'sanitation (n)', 'sanitary (adj)'], paraphrases: ['hygiene', 'cleanliness'], collocations: ['sanitation standards'],
    example: 'Restaurant kitchens must pass surprise municipal sanitation inspections.',
    exampleVi: 'Bếp nhà hàng phải vượt qua các đợt kiểm tra vệ sinh đột xuất của thành phố.',
    sentences: ['Restaurant kitchens must pass surprise municipal sanitation inspections.'],
    translations: ['Bếp nhà hàng phải vượt qua các đợt kiểm tra vệ sinh đột xuất của thành phố.']
  },
  {
    id: 5094, word: 'Hazardous', type: 'adj', meaning: 'Nguy hiểm, độc hại',
    topic: 'Health, Safety & Insurance', level: 3, toeicBand: 750, tier: 4, ipa: '/ˈhæz.ər.dəs/',
    wordFamily: ['hazard (n)', 'hazardous (adj)'], paraphrases: ['dangerous', 'toxic', 'risky'], collocations: ['hazardous materials'],
    example: 'Hazardous chemicals must be stored inside labeled, sealed steel cabinets.',
    exampleVi: 'Các hóa chất độc hại phải được bảo quản trong tủ thép dán nhãn kín.',
    sentences: ['Hazardous chemicals must be stored inside labeled, sealed steel cabinets.'],
    translations: ['Các hóa chất độc hại phải được bảo quản trong tủ thép dán nhãn kín.']
  },
  {
    id: 5095, word: 'Deductible', type: 'n', meaning: 'Khoản tự chi trả / mức miễn thường bảo hiểm',
    topic: 'Health, Safety & Insurance', level: 3, toeicBand: 900, tier: 5, ipa: '/dɪˈdʌk.tə.bəl/',
    wordFamily: ['deduct (v)', 'deductible (n/adj)'], paraphrases: ['out-of-pocket minimum'], collocations: ['annual deductible'],
    example: 'Choosing a higher annual deductible lowers your monthly insurance premium.',
    exampleVi: 'Chọn mức khấu trừ hàng năm cao hơn giúp giảm phí bảo hiểm đóng hàng tháng.',
    sentences: ['Choosing a higher annual deductible lowers your monthly insurance premium.'],
    translations: ['Chọn mức khấu trừ hàng năm cao hơn giúp giảm phí bảo hiểm đóng hàng tháng.']
  },
  {
    id: 5096, word: 'Mitigate', type: 'v', meaning: 'Giảm thiểu rủi ro',
    topic: 'Health, Safety & Insurance', level: 3, toeicBand: 900, tier: 5, ipa: '/ˈmɪt.ɪ.ɡeɪt/',
    wordFamily: ['mitigate (v)', 'mitigation (n)'], paraphrases: ['alleviate', 'reduce', 'minimize'], collocations: ['mitigate risk'],
    example: 'Installing anti-slip flooring mitigated workplace injury claims significantly.',
    exampleVi: 'Lắp đặt sàn chống trượt đã giảm thiểu đáng kể số vụ yêu cầu bồi thường tai nạn.',
    sentences: ['Installing anti-slip flooring mitigated workplace injury claims significantly.'],
    translations: ['Lắp đặt sàn chống trượt đã giảm thiểu đáng kể số vụ yêu cầu bồi thường tai nạn.']
  },
  // ==================== EXPANDED CORE & HIGH-BAND ETS DECK (5097-5120) ====================
  {
    id: 5097, word: 'Confirm', type: 'v', meaning: 'Xác nhận chính thức (lịch hẹn, đơn hàng)',
    topic: 'Office Procedures', level: 1, toeicBand: 350, tier: 1, ipa: '/kənˈfɜːrm/',
    wordFamily: ['confirm (v)', 'confirmation (n)', 'confirmed (adj)'], paraphrases: ['verify', 'validate'], collocations: ['confirm attendance'],
    example: 'Please reply by Friday to confirm your attendance at the annual workshop.',
    exampleVi: 'Vui lòng phản hồi trước thứ Sáu để xác nhận sự tham dự của bạn tại hội thảo thường niên.',
    sentences: ['Please reply by Friday to confirm your attendance at the annual workshop.'],
    translations: ['Vui lòng phản hồi trước thứ Sáu để xác nhận sự tham dự của bạn tại hội thảo thường niên.']
  },
  {
    id: 5098, word: 'Enclosure', type: 'n', meaning: 'Tài liệu đính kèm (trong thư/bưu kiện)',
    topic: 'Office Procedures', level: 1, toeicBand: 450, tier: 2, ipa: '/ɪnˈkloʊ.ʒər/',
    wordFamily: ['enclose (v)', 'enclosure (n)', 'enclosed (adj)'], paraphrases: ['attachment', 'inserted document'], collocations: ['review the enclosed brochure'],
    example: 'Please see the enclosed brochure for updated membership rates.',
    exampleVi: 'Vui lòng xem tài liệu đính kèm để biết biểu phí thành viên mới nhất.',
    sentences: ['Please see the enclosed brochure for updated membership rates.'],
    translations: ['Vui lòng xem tài liệu đính kèm để biết biểu phí thành viên mới nhất.']
  },
  {
    id: 5099, word: 'Notify', type: 'v', meaning: 'Thông báo cho ai biết',
    topic: 'General Business', level: 1, toeicBand: 350, tier: 1, ipa: '/ˈnoʊ.tɪ.faɪ/',
    wordFamily: ['notify (v)', 'notification (n)'], paraphrases: ['inform', 'alert', 'advise'], collocations: ['notify in advance'],
    example: 'Tenants must notify the building manager two weeks before moving out.',
    exampleVi: 'Người thuê phải thông báo cho quản lý tòa nhà trước 2 tuần khi chuyển đi.',
    sentences: ['Tenants must notify the building manager two weeks before moving out.'],
    translations: ['Người thuê phải thông báo cho quản lý tòa nhà trước 2 tuần khi chuyển đi.']
  },
  {
    id: 5100, word: 'Reschedule', type: 'v', meaning: 'Dời lịch, sắp xếp lại thời gian',
    topic: 'General Business', level: 1, toeicBand: 350, tier: 1, ipa: '/ˌriːˈskedʒ.uːl/',
    wordFamily: ['reschedule (v)', 'schedule (n/v)'], paraphrases: ['postpone', 'move to a later date'], collocations: ['reschedule the appointment'],
    example: 'Due to heavy snow, the client decided to reschedule Thursday’s inspection.',
    exampleVi: 'Do tuyết rơi dày, khách hàng quyết định dời buổi kiểm tra ngày thứ Năm.',
    sentences: ['Due to heavy snow, the client decided to reschedule Thursday’s inspection.'],
    translations: ['Do tuyết rơi dày, khách hàng quyết định dời buổi kiểm tra ngày thứ Năm.']
  },
  {
    id: 5101, word: 'Purchase', type: 'v', meaning: 'Mua sắm, thu mua thiết bị',
    topic: 'Purchasing & Logistics', level: 1, toeicBand: 350, tier: 1, ipa: '/ˈpɜːr.tʃəs/',
    wordFamily: ['purchase (v/n)', 'purchaser (n)'], paraphrases: ['buy', 'acquire', 'procure'], collocations: ['make a purchase'],
    example: 'The department purchased ten ergonomic office chairs last month.',
    exampleVi: 'Phòng ban đã mua mười chiếc ghế văn phòng công thái học vào tháng trước.',
    sentences: ['The department purchased ten ergonomic office chairs last month.'],
    translations: ['Phòng ban đã mua mười chiếc ghế văn phòng công thái học vào tháng trước.']
  },
  {
    id: 5102, word: 'Inventory', type: 'n', meaning: 'Hàng tồn kho, bảng kiểm kê',
    topic: 'Purchasing & Logistics', level: 2, toeicBand: 450, tier: 2, ipa: '/ˈɪn.vən.tɔːr.i/',
    wordFamily: ['inventory (n/v)'], paraphrases: ['stock', 'merchandise on hand'], collocations: ['take inventory'],
    example: 'Warehouse staff perform a complete inventory audit every December.',
    exampleVi: 'Nhân viên kho tiến hành kiểm kê toàn bộ hàng tồn kho vào mỗi tháng Mười Hai.',
    sentences: ['Warehouse staff perform a complete inventory audit every December.'],
    translations: ['Nhân viên kho tiến hành kiểm kê toàn bộ hàng tồn kho vào mỗi tháng Mười Hai.']
  },
  {
    id: 5103, word: 'Eligibility', type: 'n', meaning: 'Tư cách hợp lệ, đủ điều kiện',
    topic: 'Human Resources', level: 2, toeicBand: 600, tier: 3, ipa: '/ˌel.ɪ.dʒəˈbɪl.ə.ti/',
    wordFamily: ['eligible (adj)', 'eligibility (n)'], paraphrases: ['qualification', 'entitlement'], collocations: ['meet eligibility criteria'],
    example: 'Part-time staff gain eligibility for health benefits after ninety days.',
    exampleVi: 'Nhân viên bán thời gian đủ điều kiện hưởng phúc lợi y tế sau chín mươi ngày.',
    sentences: ['Part-time staff gain eligibility for health benefits after ninety days.'],
    translations: ['Nhân viên bán thời gian đủ điều kiện hưởng phúc lợi y tế sau chín mươi ngày.']
  },
  {
    id: 5104, word: 'Complimentary', type: 'adj', meaning: 'Miễn phí (quà tặng, đồ uống kèm theo)',
    topic: 'Travel & Hospitality', level: 2, toeicBand: 450, tier: 2, ipa: '/ˌkɑːm.pləˈmen.tər.i/',
    wordFamily: ['compliment (n/v)', 'complimentary (adj)'], paraphrases: ['free of charge', 'on the house'], collocations: ['complimentary breakfast'],
    example: 'Hotel guests receive complimentary airport shuttle service every hour.',
    exampleVi: 'Khách lưu trú khách sạn được hưởng dịch vụ xe đưa đón sân bay miễn phí mỗi giờ.',
    sentences: ['Hotel guests receive complimentary airport shuttle service every hour.'],
    translations: ['Khách lưu trú khách sạn được hưởng dịch vụ xe đưa đón sân bay miễn phí mỗi giờ.']
  },
  {
    id: 5105, word: 'Expedite', type: 'v', meaning: 'Đẩy nhanh tiến độ xử lý',
    topic: 'Purchasing & Logistics', level: 3, toeicBand: 750, tier: 4, ipa: '/ˈek.spə.daɪt/',
    wordFamily: ['expedite (v)', 'expedited (adj)'], paraphrases: ['speed up', 'accelerate'], collocations: ['expedited shipping'],
    example: 'Customers can select expedited shipping for an additional fifteen-dollar fee.',
    exampleVi: 'Khách hàng có thể chọn giao hàng hỏa tốc với phụ phí 15 đô la.',
    sentences: ['Customers can select expedited shipping for an additional fifteen-dollar fee.'],
    translations: ['Khách hàng có thể chọn giao hàng hỏa tốc với phụ phí 15 đô la.']
  },
  {
    id: 5106, word: 'Obligation', type: 'n', meaning: 'Nghĩa vụ pháp lý / trách nhiệm bắt buộc',
    topic: 'Contracts & Legal', level: 2, toeicBand: 600, tier: 3, ipa: '/ˌɑːb.ləˈɡeɪ.ʃən/',
    wordFamily: ['oblige (v)', 'obligatory (adj)', 'obligation (n)'], paraphrases: ['duty', 'contractual commitment'], collocations: ['under no obligation'],
    example: 'Subscribers are under no obligation to renew after the trial ends.',
    exampleVi: 'Người đăng ký không có nghĩa vụ phải gia hạn sau khi thời gian dùng thử kết thúc.',
    sentences: ['Subscribers are under no obligation to renew after the trial ends.'],
    translations: ['Người đăng ký không có nghĩa vụ phải gia hạn sau khi thời gian dùng thử kết thúc.']
  },
  {
    id: 5107, word: 'Substantial', type: 'adj', meaning: 'Đáng kể, lớn về quy mô/giá trị',
    topic: 'Finance & Budgeting', level: 2, toeicBand: 600, tier: 3, ipa: '/səbˈstæn.ʃəl/',
    wordFamily: ['substance (n)', 'substantial (adj)', 'substantially (adv)'], paraphrases: ['considerable', 'significant'], collocations: ['substantial savings'],
    example: 'Switching to LED fixtures produced substantial energy savings across our plants.',
    exampleVi: 'Chuyển sang đèn LED mang lại khoản tiết kiệm điện đáng kể tại các nhà máy.',
    sentences: ['Switching to LED fixtures produced substantial energy savings across our plants.'],
    translations: ['Chuyển sang đèn LED mang lại khoản tiết kiệm điện đáng kể tại các nhà máy.']
  },
  {
    id: 5108, word: 'Malfunction', type: 'n', meaning: 'Sự cố hỏng hóc kỹ thuật',
    topic: 'Manufacturing & QA', level: 2, toeicBand: 600, tier: 3, ipa: '/ˌmælˈfʌŋk.ʃən/',
    wordFamily: ['malfunction (n/v)'], paraphrases: ['breakdown', 'technical failure'], collocations: ['equipment malfunction'],
    example: 'A software malfunction briefly interrupted online ticket checkout yesterday.',
    exampleVi: 'Một sự cố phần mềm đã làm gián đoạn ngắn quá trình thanh toán vé trực tuyến hôm qua.',
    sentences: ['A software malfunction briefly interrupted online ticket checkout yesterday.'],
    translations: ['Một sự cố phần mềm đã làm gián đoạn ngắn quá trình thanh toán vé trực tuyến hôm qua.']
  },
  {
    id: 5109, word: 'Authorize', type: 'v', meaning: 'Ủy quyền, phê duyệt chính thức',
    topic: 'Contracts & Legal', level: 2, toeicBand: 600, tier: 3, ipa: '/ˈɔː.θə.raɪz/',
    wordFamily: ['authorize (v)', 'authorization (n)', 'authorized (adj)'], paraphrases: ['approve', 'empower'], collocations: ['authorized personnel only'],
    example: 'Only authorized supervisors may access the payroll archive.',
    exampleVi: 'Chỉ những quản lý được ủy quyền mới được truy cập kho dữ liệu bảng lương.',
    sentences: ['Only authorized supervisors may access the payroll archive.'],
    translations: ['Chỉ những quản lý được ủy quyền mới được truy cập kho dữ liệu bảng lương.']
  },
  {
    id: 5110, word: 'Renovate', type: 'v', meaning: 'Cải tạo, tu sửa tòa nhà',
    topic: 'Real Estate & Property', level: 1, toeicBand: 450, tier: 2, ipa: '/ˈren.ə.veɪt/',
    wordFamily: ['renovate (v)', 'renovation (n)'], paraphrases: ['remodel', 'refurbish'], collocations: ['undergo renovation'],
    example: 'The historic lobby will be closed for two weeks while contractors renovate it.',
    exampleVi: 'Sảnh đón khách lịch sử sẽ đóng cửa 2 tuần trong lúc nhà thầu tiến hành cải tạo.',
    sentences: ['The historic lobby will be closed for two weeks while contractors renovate it.'],
    translations: ['Sảnh đón khách lịch sử sẽ đóng cửa 2 tuần trong lúc nhà thầu tiến hành cải tạo.']
  },
  {
    id: 5111, word: 'Accommodate', type: 'v', meaning: 'Đáp ứng (nhu cầu) / chứa được (số người)',
    topic: 'Travel & Hospitality', level: 2, toeicBand: 600, tier: 3, ipa: '/əˈkɑː.mə.deɪt/',
    wordFamily: ['accommodate (v)', 'accommodation (n)'], paraphrases: ['seat', 'cater to', 'fulfill'], collocations: ['accommodate special requests'],
    example: 'The grand ballroom can comfortably accommodate up to 350 banquet guests.',
    exampleVi: 'Phòng tiệc lớn có thể chứa thoải mái tối đa 350 khách dự tiệc.',
    sentences: ['The grand ballroom can comfortably accommodate up to 350 banquet guests.'],
    translations: ['Phòng tiệc lớn có thể chứa thoải mái tối đa 350 khách dự tiệc.']
  },
  {
    id: 5112, word: 'Compatible', type: 'adj', meaning: 'Tương thích (phần mềm, linh kiện)',
    topic: 'IT & Telecommunications', level: 2, toeicBand: 600, tier: 3, ipa: '/kəmˈpæt.ə.bəl/',
    wordFamily: ['compatible (adj)', 'compatibility (n)'], paraphrases: ['workable with', 'matched'], collocations: ['compatible with all devices'],
    example: 'The upgraded cloud portal is compatible with both Android and iOS tablets.',
    exampleVi: 'Cổng điện toán đám mây nâng cấp tương thích với cả máy tính bảng Android và iOS.',
    sentences: ['The upgraded cloud portal is compatible with both Android and iOS tablets.'],
    translations: ['Cổng điện toán đám mây nâng cấp tương thích với cả máy tính bảng Android và iOS.']
  },
  {
    id: 5113, word: 'Reimburse', type: 'v', meaning: 'Hoàn trả tiền công tác/chi phí',
    topic: 'Finance & Budgeting', level: 2, toeicBand: 600, tier: 3, ipa: '/ˌriː.ɪmˈbɜːrs/',
    wordFamily: ['reimburse (v)', 'reimbursement (n)'], paraphrases: ['pay back', 'refund expenses'], collocations: ['reimburse travel expenses'],
    example: 'Accounting will reimburse approved meal receipts within ten business days.',
    exampleVi: 'Kế toán sẽ hoàn trả các hóa đơn ăn uống được duyệt trong vòng 10 ngày làm việc.',
    sentences: ['Accounting will reimburse approved meal receipts within ten business days.'],
    translations: ['Kế toán sẽ hoàn trả các hóa đơn ăn uống được duyệt trong vòng 10 ngày làm việc.']
  },
  {
    id: 5114, word: 'Demographic', type: 'n', meaning: 'Nhóm nhân khẩu học / phân khúc khách hàng',
    topic: 'Marketing & Sales', level: 3, toeicBand: 750, tier: 4, ipa: '/ˌdem.əˈɡræf.ɪk/',
    wordFamily: ['demographic (n/adj)', 'demographics (n)'], paraphrases: ['target audience', 'age group'], collocations: ['target demographic'],
    example: 'Market researchers analyzed the purchasing habits of the 25–34 demographic.',
    exampleVi: 'Chuyên viên nghiên cứu thị trường phân tích thói quen mua sắm của nhóm tuổi 25–34.',
    sentences: ['Market researchers analyzed the purchasing habits of the 25–34 demographic.'],
    translations: ['Chuyên viên nghiên cứu thị trường phân tích thói quen mua sắm của nhóm tuổi 25–34.']
  },
  {
    id: 5115, word: 'Stipulate', type: 'v', meaning: 'Quy định rõ (trong hợp đồng)',
    topic: 'Contracts & Legal', level: 3, toeicBand: 900, tier: 5, ipa: '/ˈstɪp.jə.leɪt/',
    wordFamily: ['stipulate (v)', 'stipulation (n)'], paraphrases: ['specify', 'state explicitly'], collocations: ['stipulation in the lease'],
    example: 'Clause 8 stipulates that all packaging materials must be recyclable.',
    exampleVi: 'Điều khoản 8 quy định rõ toàn bộ vật liệu đóng gói phải có thể tái chế.',
    sentences: ['Clause 8 stipulates that all packaging materials must be recyclable.'],
    translations: ['Điều khoản 8 quy định rõ toàn bộ vật liệu đóng gói phải có thể tái chế.']
  },
  {
    id: 5116, word: 'Lucrative', type: 'adj', meaning: 'Sinh lời cao, béo bở',
    topic: 'Finance & Budgeting', level: 3, toeicBand: 900, tier: 5, ipa: '/ˈluː.krə.tɪv/',
    wordFamily: ['lucrative (adj)', 'lucratively (adv)'], paraphrases: ['profitable', 'high-yielding'], collocations: ['lucrative partnership'],
    example: 'Securing the distribution contract proved extremely lucrative for our regional branch.',
    exampleVi: 'Giành được hợp đồng phân phối mang lại lợi nhuận rất cao cho chi nhánh khu vực.',
    sentences: ['Securing the distribution contract proved extremely lucrative for our regional branch.'],
    translations: ['Giành được hợp đồng phân phối mang lại lợi nhuận rất cao cho chi nhánh khu vực.']
  },
  {
    id: 5117, word: 'Contingent', type: 'adj', meaning: 'Phụ thuộc vào điều kiện xảy ra',
    topic: 'Contracts & Legal', level: 3, toeicBand: 900, tier: 5, ipa: '/kənˈtɪn.dʒənt/',
    wordFamily: ['contingent (adj/n)', 'contingency (n)'], paraphrases: ['dependent on', 'subject to'], collocations: ['contingent upon approval'],
    example: 'The hiring offer is contingent upon successful completion of a background check.',
    exampleVi: 'Đề nghị tuyển dụng phụ thuộc vào việc hoàn tất kiểm tra lý lịch thành công.',
    sentences: ['The hiring offer is contingent upon successful completion of a background check.'],
    translations: ['Đề nghị tuyển dụng phụ thuộc vào việc hoàn tất kiểm tra lý lịch thành công.']
  },
  {
    id: 5118, word: 'Consensus', type: 'n', meaning: 'Sự đồng thuận chung',
    topic: 'General Business', level: 3, toeicBand: 750, tier: 4, ipa: '/kənˈsen.səs/',
    wordFamily: ['consensus (n)'], paraphrases: ['unanimous agreement'], collocations: ['reach a consensus'],
    example: 'After two hours of debate, the board reached a consensus on the expansion budget.',
    exampleVi: 'Sau 2 giờ tranh luận, hội đồng đạt được sự đồng thuận về ngân sách mở rộng.',
    sentences: ['After two hours of debate, the board reached a consensus on the expansion budget.'],
    translations: ['Sau 2 giờ tranh luận, hội đồng đạt được sự đồng thuận về ngân sách mở rộng.']
  },
  {
    id: 5119, word: 'Stringent', type: 'adj', meaning: 'Nghiêm ngặt, khắt khe (quy định, tiêu chuẩn)',
    topic: 'Manufacturing & QA', level: 3, toeicBand: 900, tier: 5, ipa: '/ˈstrɪn.dʒənt/',
    wordFamily: ['stringent (adj)', 'stringently (adv)'], paraphrases: ['strict', 'rigorous'], collocations: ['stringent safety guidelines'],
    example: 'Medical device makers must adhere to stringent sterilization protocols.',
    exampleVi: 'Nhà sản xuất thiết bị y tế phải tuân thủ các quy trình khử trùng nghiêm ngặt.',
    sentences: ['Medical device makers must adhere to stringent sterilization protocols.'],
    translations: ['Nhà sản xuất thiết bị y tế phải tuân thủ các quy trình khử trùng nghiêm ngặt.']
  },
  {
    id: 5120, word: 'Redundant', type: 'adj', meaning: 'Dư thừa, trùng lặp không cần thiết',
    topic: 'IT & Telecommunications', level: 3, toeicBand: 900, tier: 5, ipa: '/rɪˈdʌn.dənt/',
    wordFamily: ['redundant (adj)', 'redundancy (n)'], paraphrases: ['repetitive', 'unnecessary'], collocations: ['eliminate redundant steps'],
    example: 'Automating invoice entry eliminated three hours of redundant clerical work daily.',
    exampleVi: 'Tự động hóa nhập hóa đơn đã loại bỏ ba giờ công việc văn phòng trùng lặp mỗi ngày.',
    sentences: ['Automating invoice entry eliminated three hours of redundant clerical work daily.'],
    translations: ['Tự động hóa nhập hóa đơn đã loại bỏ ba giờ công việc văn phòng trùng lặp mỗi ngày.']
  }
];
