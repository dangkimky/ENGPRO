import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeft,
  Sparkles,
  Target,
  Award,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  Plus,
  Trash2,
  Search,
  Filter,
  Volume2,
  Mic,
  BookOpen,
  Flame,
  Zap,
  Play,
  Check,
  X,
  ChevronRight,
  GraduationCap,
  TrendingUp,
  HelpCircle,
  Send,
  RefreshCw,
  Lightbulb,
  ShieldCheck,
  Brain
} from 'lucide-react';
import { WeaknessItem } from '../types';
import { callGroqDirect } from '../services/aiService';

export interface WeaknessEngineProps {
  weaknesses?: WeaknessItem[];
  onUpdateWeaknesses: (updated: WeaknessItem[]) => void;
  onBack: () => void;
  onAddXp?: (xp: number) => void;
}

// Kho dữ liệu mẫu chất lượng cao các lỗi kinh điển của người Việt
export const DEFAULT_WEAKNESSES: WeaknessItem[] = [
  // 1. PHÁT ÂM (Pronunciation)
  {
    id: 'w-pron-1',
    type: 'pronunciation',
    title: 'Quên phát âm âm đuôi (Ending Sounds /s/, /z/, /ed/)',
    description: 'Do tiếng Việt không có âm đuôi gió, người học thường nuốt hoặc bỏ quên /s/, /z/, /t/, /d/ khiến người nghe không nhận biết được số nhiều, sở hữu hoặc thì quá khứ.',
    exampleError: 'She like cat and dog. Yesterday I watch TV.',
    correction: 'She likes cats and dogs. Yesterday I watched TV.',
    occurredCount: 7,
    lastOccurred: Date.now() - 1000 * 60 * 60 * 2,
    mastered: false
  },
  {
    id: 'w-pron-2',
    type: 'pronunciation',
    title: 'Nhầm lẫn hai phụ âm /l/ và /n/',
    description: 'Thói quen phương ngữ khiến người học hoán đổi âm /l/ (lưỡi chạm vòm miệng) và /n/ (âm mũi), gây hiểu nhầm các cặp từ phổ biến như light/night, line/nine.',
    exampleError: 'I need a night to read a book in my room.',
    correction: 'I need a light to read a book in my room.',
    occurredCount: 4,
    lastOccurred: Date.now() - 1000 * 60 * 60 * 18,
    mastered: false
  },
  {
    id: 'w-pron-3',
    type: 'pronunciation',
    title: 'Sai trọng âm từ đa âm tiết (Word Stress)',
    description: 'Đọc đều đều bằng phẳng theo thanh điệu tiếng Việt hoặc nhấn sai vị trí trọng âm khiến từ thay đổi nghĩa (vd: danh từ record nhấn âm 1, động từ record nhấn âm 2).',
    exampleError: 'I want to \'record this song. / He broke the re\'cord.',
    correction: 'I want to re\'cord this song. / He broke the \'record.',
    occurredCount: 5,
    lastOccurred: Date.now() - 1000 * 60 * 60 * 24,
    mastered: true
  },

  // 2. NGỮ PHÁP (Grammar)
  {
    id: 'w-gram-1',
    type: 'grammar',
    title: 'Nhầm thì Quá khứ đơn & Hiện tại hoàn thành',
    description: 'Dùng Quá khứ đơn cho hành động bắt đầu trong quá khứ và vẫn đang tiếp diễn ở hiện tại (đi với "for" hoặc "since"), thay vì dùng Hiện tại hoàn thành.',
    exampleError: 'I lived in Da Nang for 5 years and I still live here now.',
    correction: 'I have lived in Da Nang for 5 years.',
    occurredCount: 9,
    lastOccurred: Date.now() - 1000 * 60 * 60 * 1,
    mastered: false
  },
  {
    id: 'w-gram-2',
    type: 'grammar',
    title: 'Bỏ quên hoặc dùng sai Mạo từ (A, An, The)',
    description: 'Tiếng Việt không có mạo từ nên người học hay quên đặt "a/an" trước danh từ đếm được số ít, hoặc dùng thừa "the" khi nói về danh từ mang tính đại chúng khái quát.',
    exampleError: 'I bought new laptop yesterday. Lap top is fast.',
    correction: 'I bought a new laptop yesterday. The laptop is fast.',
    occurredCount: 6,
    lastOccurred: Date.now() - 1000 * 60 * 60 * 8,
    mastered: false
  },
  {
    id: 'w-gram-3',
    type: 'grammar',
    title: 'Sự hòa hợp Chủ ngữ - Vị ngữ (Subject-Verb Agreement)',
    description: 'Nhầm lẫn chia động từ số nhiều với các đại từ bất định (Everyone, Nobody, Each of...) hoặc bối rối trước các chủ ngữ có cụm giới từ chen ngang.',
    exampleError: 'Everyone in my department are attending the meeting.',
    correction: 'Everyone in my department is attending the meeting.',
    occurredCount: 5,
    lastOccurred: Date.now() - 1000 * 60 * 60 * 12,
    mastered: false
  },
  {
    id: 'w-gram-4',
    type: 'grammar',
    title: 'Sai Giới từ Thời gian & Nơi chốn (In / On / At)',
    description: 'Dùng nhầm "in" cho các ngày trong tuần hoặc buổi cụ thể, nhầm "at" cho năm/tháng. Quy tắc chuẩn: At (giờ/thời điểm nhọn), On (ngày/thứ), In (tháng/năm/mùa).',
    exampleError: 'The conference starts at Monday morning in 9:00 AM.',
    correction: 'The conference starts on Monday morning at 9:00 AM.',
    occurredCount: 4,
    lastOccurred: Date.now() - 1000 * 60 * 60 * 36,
    mastered: true
  },

  // 3. TỪ VỰNG (Vocabulary)
  {
    id: 'w-voc-1',
    type: 'vocabulary',
    title: 'Nhầm lẫn cặp động từ Make vs Do (Collocations)',
    description: 'Thói quen dịch nghĩa chung là "làm" khiến người học hay dùng sai kết hợp từ: do a mistake (sai) -> make a mistake (đúng), make research (sai) -> do research (đúng).',
    exampleError: 'Don\'t worry if you do a mistake during the interview.',
    correction: 'Don\'t worry if you make a mistake during the interview.',
    occurredCount: 8,
    lastOccurred: Date.now() - 1000 * 60 * 60 * 3,
    mastered: false
  },
  {
    id: 'w-voc-2',
    type: 'vocabulary',
    title: 'Dịch từng chữ từ tiếng Việt (Vietlish Word-by-Word)',
    description: 'Ghép trực tiếp từ tiếng Việt sang tiếng Anh khiến câu ngô nghê hoặc sai nghĩa: "open air conditioner" thay vì "turn on", "I think yes" thay vì "I think so".',
    exampleError: 'Please open the light and open the air conditioner.',
    correction: 'Please turn on the light and turn on the air conditioner.',
    occurredCount: 6,
    lastOccurred: Date.now() - 1000 * 60 * 60 * 15,
    mastered: false
  },
  {
    id: 'w-voc-3',
    type: 'vocabulary',
    title: 'Nhầm lẫn giữa cặp từ Borrow (Mượn) và Lend (Cho mượn)',
    description: 'Nhầm chiều chuyển giao của hành động: Borrow là nhận vào (take), còn Lend là đưa cho người khác mượn (give).',
    exampleError: 'Can you borrow me your dictionary for a moment?',
    correction: 'Can you lend me your dictionary? / Can I borrow your dictionary?',
    occurredCount: 3,
    lastOccurred: Date.now() - 1000 * 60 * 60 * 48,
    mastered: true
  }
];

// Bộ bài tập tương tác chuẩn bị sẵn cho từng lỗi mẫu
interface CuratedExercise {
  question: string;
  context: string;
  options: { text: string; isCorrect: boolean; feedback: string }[];
  explanation: string;
  rewritePrompt: string;
  rewriteSample: string;
}

const PRESET_EXERCISES: Record<string, CuratedExercise> = {
  'w-pron-1': {
    question: 'Chọn câu có phát âm âm đuôi chính xác và chia thì đúng:',
    context: 'Lỗi thường gặp: Bỏ quên âm đuôi /s/, /z/, /ed/ khi nói câu ở thì hiện tại đơn hoặc quá khứ.',
    options: [
      { text: 'My brother work in a bank and he like sports.', isCorrect: false, feedback: 'Thiếu âm đuôi /s/ ở cả "works" và "likes".' },
      { text: 'My brother works in a bank and he likes sports.', isCorrect: true, feedback: 'Chính xác! Cả "works" /s/ và "likes" /s/ đều có âm đuôi chuẩn.' },
      { text: 'My brother work in a bank and he likes sport.', isCorrect: false, feedback: '"work" thiếu âm đuôi ngôi thứ ba số ít.' }
    ],
    explanation: 'Với chủ ngữ số ít (He/She/My brother), động từ bắt buộc thêm đuôi -s/-es và cần phát âm rõ âm gió /s/ hoặc /z/.',
    rewritePrompt: 'Sửa lại câu sau cho chuẩn âm đuôi và ngữ pháp: "She visit three museum yesterday."',
    rewriteSample: 'She visited three museums yesterday.'
  },
  'w-pron-2': {
    question: 'Chọn từ chính xác để hoàn thành câu nghĩa hợp lý:',
    context: 'Lỗi thường gặp: Nhầm lẫn phát âm /l/ và /n/ khiến người nghe hiểu sai từ.',
    options: [
      { text: 'Could you turn on the light? It is too dark.', isCorrect: true, feedback: 'Chính xác! "light" /laɪt/ (ánh sáng), khác với "night" /naɪt/ (đêm).' },
      { text: 'Could you turn on the night? It is too dark.', isCorrect: false, feedback: 'Sai từ "night" do nhầm âm /l/ thành /n/.' },
      { text: 'Could you turn on the right? It is too dark.', isCorrect: false, feedback: 'Không hợp ngữ cảnh trong phòng tối.' }
    ],
    explanation: 'Để phát âm /l/, đầu lưỡi chạm vào vòm nướu trên và luồng hơi đi qua hai bên lưỡi. Đối với /n/, đầu lưỡi chạm chặn hơi và thoát ra qua mũi.',
    rewritePrompt: 'Viết lại câu sau với từ đúng (ánh sáng): "There is no night in this dark corridor."',
    rewriteSample: 'There is no light in this dark corridor.'
  },
  'w-pron-3': {
    question: 'Khi "record" đóng vai trò là ĐỘNG TỪ (ghi âm/ghi hình), trọng âm rơi vào đâu?',
    context: 'Lỗi thường gặp: Không đổi trọng âm giữa danh từ và động từ 2 âm tiết.',
    options: [
      { text: 'Âm tiết thứ 1: \'RE-cord', isCorrect: false, feedback: '\'RE-cord là danh từ (kỷ lục, đĩa hát).' },
      { text: 'Âm tiết thứ 2: re-\'CORD', isCorrect: true, feedback: 'Chính xác! Động từ 2 âm tiết thường nhấn vào âm thứ 2: re-\'CORD.' },
      { text: 'Cả hai âm tiết đều nhấn bằng nhau', isCorrect: false, feedback: 'Tiếng Anh là ngôn ngữ có trọng âm, không được phát âm bằng phẳng.' }
    ],
    explanation: 'Quy tắc vàng: Đa số từ 2 âm tiết có dạng danh từ - động từ: Danh từ nhấn âm 1 (\'record, \'present, \'project), Động từ nhấn âm 2 (re\'cord, pre\'sent, pro\'ject).',
    rewritePrompt: 'Viết câu hoàn chỉnh sử dụng "record" như một động từ trong thì hiện tại:',
    rewriteSample: 'They record a new podcast episode every week.'
  },
  'w-gram-1': {
    question: 'Chọn câu diễn tả đúng hành động: Bắt đầu học tiếng Anh cách đây 3 năm và hiện vẫn đang học:',
    context: 'Lỗi thường gặp: Dùng quá khứ đơn (I learned...) thay vì hiện tại hoàn thành.',
    options: [
      { text: 'I learned English for 3 years.', isCorrect: false, feedback: 'Câu này nghĩa là đã từng học 3 năm trong quá khứ và giờ ĐÃ NGHỈ HỌC.' },
      { text: 'I have learned English for 3 years.', isCorrect: true, feedback: 'Chính xác! Hiện tại hoàn thành diễn tả hành động kéo dài đến nay và còn tiếp diễn.' },
      { text: 'I am learning English since 3 years.', isCorrect: false, feedback: 'Sai cấu trúc: khoảng thời gian phải dùng "for", không dùng "since".' }
    ],
    explanation: 'Khi hành động bắt đầu trong quá khứ và vẫn đang tiếp diễn ở hiện tại kèm khoảng thời gian (for 3 years), bắt buộc dùng Hiện tại hoàn thành (Have/Has + V3/ed).',
    rewritePrompt: 'Sửa lại câu sau: "We worked at this company since 2020 and we love it."',
    rewriteSample: 'We have worked at this company since 2020 and we love it.'
  },
  'w-gram-2': {
    question: 'Chọn câu sử dụng mạo từ a/an/the chính xác:',
    context: 'Lỗi thường gặp: Bỏ quên mạo từ trước danh từ đếm được số ít.',
    options: [
      { text: 'She is reading interesting book on sofa.', isCorrect: false, feedback: 'Thiếu mạo từ trước danh từ số ít: "an interesting book", "the sofa".' },
      { text: 'She is reading an interesting book on the sofa.', isCorrect: true, feedback: 'Chính xác! "an" trước từ bắt đầu bằng nguyên âm, "the" trước đồ vật xác định.' },
      { text: 'She is reading a interesting book on sofa.', isCorrect: false, feedback: '"interesting" bắt đầu bằng nguyên âm /ɪ/ nên phải dùng "an".' }
    ],
    explanation: 'Danh từ đếm được số ít KHÔNG BAO GIỜ đứng trơ trọi một mình. Luôn cần a/an, the, hoặc từ chỉ định (this/my). Dùng "an" trước từ phát âm bằng nguyên âm (u, e, o, a, i).',
    rewritePrompt: 'Sửa câu sau bằng cách thêm mạo từ phù hợp: "He bought expensive car yesterday."',
    rewriteSample: 'He bought an expensive car yesterday.'
  },
  'w-gram-3': {
    question: 'Chọn câu chia động từ chính xác với đại từ bất định "Everyone":',
    context: 'Lỗi thường gặp: Nghĩ "Everyone" là nhiều người nên chia động từ số nhiều (are/have).',
    options: [
      { text: 'Everyone in our group have their own ideas.', isCorrect: false, feedback: '"Everyone" luôn coi là chủ ngữ số ít, phải dùng "has".' },
      { text: 'Everyone in our group has their own ideas.', isCorrect: true, feedback: 'Chính xác! Everyone / Everybody / Each đi với động từ số ít.' },
      { text: 'Everyone in our group are having great ideas.', isCorrect: false, feedback: 'Sai động từ "are", phải là "is".' }
    ],
    explanation: 'Các đại từ bất định kết thúc bằng -one, -body, -thing (Everyone, Somebody, Anyone, Everything...) luôn chia với động từ ở dạng SỐ ÍT (is, has, does, V-s/es).',
    rewritePrompt: 'Sửa lỗi hòa hợp chủ-vị trong câu: "Each of the students are required to submit homework."',
    rewriteSample: 'Each of the students is required to submit homework.'
  },
  'w-gram-4': {
    question: 'Điền giới từ thích hợp: "The workshop will start ___ Friday morning ___ 8:30 AM."',
    context: 'Lỗi thường gặp: Nhầm giới từ in, on, at.',
    options: [
      { text: 'in / at', isCorrect: false, feedback: 'Thứ trong tuần (Friday) phải dùng "on", không dùng "in".' },
      { text: 'on / at', isCorrect: true, feedback: 'Chính xác! "on Friday morning" (ngày/buổi kèm thứ) và "at 8:30 AM" (giờ cụ thể).' },
      { text: 'at / on', isCorrect: false, feedback: 'Ngược vị trí của quy tắc giới từ.' }
    ],
    explanation: 'Tam giác giới từ: IN (rộng: năm, tháng, mùa), ON (vừa: ngày, thứ, ngày lễ cụ thể), AT (hẹp/chính xác: giờ giấc, thời điểm tức thì).',
    rewritePrompt: 'Sửa giới từ trong câu sau: "My birthday is in 15th October at the evening."',
    rewriteSample: 'My birthday is on 15th October in the evening.'
  },
  'w-voc-1': {
    question: 'Chọn câu kết hợp từ (Collocation) đúng trong tiếng Anh:',
    context: 'Lỗi thường gặp: Dịch từ "làm" thành "do" trong mọi trường hợp.',
    options: [
      { text: 'I need to do a phone call before we make dinner.', isCorrect: false, feedback: 'Phải là "make a phone call", không dùng "do a phone call".' },
      { text: 'I need to make a phone call before we make dinner.', isCorrect: true, feedback: 'Chính xác! Cả hai đều dùng "make": make a call, make dinner.' },
      { text: 'I need to do a phone call before we do dinner.', isCorrect: false, feedback: 'Cả hai cụm từ đều sai collocation với "do".' }
    ],
    explanation: '"Make" thường dùng khi tạo ra sản phẩm mới, âm thanh, kế hoạch (make a decision, make a mistake, make money). "Do" dùng cho hành động chung chung, nhiệm vụ, công việc lặp lại (do homework, do research, do business).',
    rewritePrompt: 'Sửa lại câu sau cho chuẩn collocation: "He did a huge mistake in his calculation."',
    rewriteSample: 'He made a huge mistake in his calculation.'
  },
  'w-voc-2': {
    question: 'Chọn cách diễn đạt tự nhiên khi muốn bật điều hòa nhiệt độ:',
    context: 'Lỗi thường gặp: Dịch nguyên xi từ "mở" trong tiếng Việt thành "open".',
    options: [
      { text: 'Could you please open the air conditioner?', isCorrect: false, feedback: '"open" dùng cho cửa sổ, hộp, sách... Không dùng cho thiết bị điện.' },
      { text: 'Could you please turn on the air conditioner?', isCorrect: true, feedback: 'Chính xác! Bật thiết bị điện tử luôn dùng "turn on" hoặc "switch on".' },
      { text: 'Could you please start up the air conditioner?', isCorrect: false, feedback: '"start up" thường dùng cho động cơ xe hoặc khởi động phần mềm máy tính.' }
    ],
    explanation: 'Người Việt hay mắc lỗi dịch từng từ (Vietlish): "open/close" chỉ áp dụng cho vật thể có bản lề/nắp mở (open door, close book). Thiết bị điện dùng: "turn on / turn off" (hoặc switch on/off).',
    rewritePrompt: 'Viết lại câu chuẩn tự nhiên: "Don\'t forget to close the lights before leaving."',
    rewriteSample: 'Don\'t forget to turn off the lights before leaving.'
  },
  'w-voc-3': {
    question: 'Chọn câu diễn tả đúng: Bạn muốn cho bạn của mình mượn chiếc xe đạp của bạn:',
    context: 'Lỗi thường gặp: Nhầm lẫn giữa borrow (mượn) và lend (cho mượn).',
    options: [
      { text: 'I can borrow you my bicycle for today.', isCorrect: false, feedback: '"borrow" nghĩa là mượn của ai đó, không thể "borrow you".' },
      { text: 'I can lend you my bicycle for today.', isCorrect: true, feedback: 'Chính xác! "lend someone something" = cho ai đó mượn cái gì.' },
      { text: 'I can take you my bicycle for today.', isCorrect: false, feedback: 'Sai cấu trúc và nghĩa.' }
    ],
    explanation: 'Borrow: Nhận về từ người khác (Borrow something FROM someone). Lend: Đưa cho người khác mượn (Lend something TO someone hoặc Lend someone something).',
    rewritePrompt: 'Sửa câu sau: "Could you please borrow me 50 dollars until tomorrow?"',
    rewriteSample: 'Could you please lend me 50 dollars until tomorrow?'
  }
};

export const WeaknessEngine: React.FC<WeaknessEngineProps> = ({
  weaknesses,
  onUpdateWeaknesses,
  onBack,
  onAddXp
}) => {
  // Đồng bộ hoặc khởi tạo dữ liệu mẫu nếu rỗng
  const [items, setItems] = useState<WeaknessItem[]>(() => {
    if (weaknesses && weaknesses.length > 0) {
      return weaknesses;
    }
    return DEFAULT_WEAKNESSES;
  });

  // Nếu props thay đổi từ ngoài
  useEffect(() => {
    if (weaknesses && weaknesses.length > 0) {
      setItems(weaknesses);
    }
  }, [weaknesses]);

  // Bộ lọc & Tìm kiếm
  const [activeCategory, setActiveCategory] = useState<
    'all' | 'pronunciation' | 'grammar' | 'vocabulary' | 'needs_work' | 'mastered'
  >('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Trạng thái Drill Modal (Luyện tập điểm yếu ngay)
  const [selectedDrillItem, setSelectedDrillItem] = useState<WeaknessItem | null>(null);
  const [drillMode, setDrillMode] = useState<'quiz' | 'ai_rewrite'>('quiz');
  const [selectedQuizOption, setSelectedQuizOption] = useState<number | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizResult, setQuizResult] = useState<{ isCorrect: boolean; feedback: string } | null>(null);

  // Trạng thái AI Rewrite Drill
  const [userRewriteText, setUserRewriteText] = useState('');
  const [isAiEvaluating, setIsAiEvaluating] = useState(false);
  const [aiEvaluationResult, setAiEvaluationResult] = useState<{
    isCorrect: boolean;
    score: number;
    feedback: string;
    correctedSentence: string;
    nativeTip?: string;
  } | null>(null);

  // Trạng thái Modal Thêm mới
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newType, setNewType] = useState<'pronunciation' | 'grammar' | 'vocabulary'>('grammar');
  const [newTitle, setNewTitle] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [newExampleError, setNewExampleError] = useState('');
  const [newCorrection, setNewCorrection] = useState('');

  // Canvas Confetti
  const confettiCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const triggerCelebration = () => {
    const canvas = confettiCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      color: string;
      size: number;
      alpha: number;
    }[] = [];

    const colors = ['#8b5cf6', '#ec4899', '#10b981', '#3b82f6', '#f59e0b'];
    for (let i = 0; i < 70; i++) {
      particles.push({
        x: canvas.width / 2 + (Math.random() - 0.5) * 200,
        y: canvas.height / 2 + (Math.random() - 0.5) * 100,
        vx: (Math.random() - 0.5) * 12,
        vy: (Math.random() - 0.5) * 12 - 3,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: Math.random() * 6 + 3,
        alpha: 1
      });
    }

    let frameId: number;
    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.2;
        p.alpha -= 0.015;
        if (p.alpha > 0) {
          alive = true;
          ctx.save();
          ctx.fillStyle = p.color;
          ctx.globalAlpha = Math.max(0, p.alpha);
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      });
      if (alive) {
        frameId = requestAnimationFrame(render);
      }
    };
    render();
  };

  // Text-To-Speech phát âm mẫu
  const speakText = (text: string) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const cleanText = text.replace(/[\'\/]/g, ' ').trim();
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = 'en-US';
    utterance.rate = 0.85;
    window.speechSynthesis.speak(utterance);
  };

  // Cập nhật lên parent và lưu trữ
  const updateList = (updated: WeaknessItem[]) => {
    setItems(updated);
    onUpdateWeaknesses(updated);
  };

  // Thống kê trực quan
  const stats = useMemo(() => {
    const total = items.length;
    const mastered = items.filter(i => i.mastered).length;
    const needsWork = total - mastered;
    const rate = total > 0 ? Math.round((mastered / total) * 100) : 0;
    const pronCount = items.filter(i => i.type === 'pronunciation').length;
    const gramCount = items.filter(i => i.type === 'grammar').length;
    const vocCount = items.filter(i => i.type === 'vocabulary').length;
    return { total, mastered, needsWork, rate, pronCount, gramCount, vocCount };
  }, [items]);

  // Lọc và tìm kiếm
  const filteredItems = useMemo(() => {
    return items.filter(item => {
      // Category filter
      if (activeCategory === 'pronunciation' && item.type !== 'pronunciation') return false;
      if (activeCategory === 'grammar' && item.type !== 'grammar') return false;
      if (activeCategory === 'vocabulary' && item.type !== 'vocabulary') return false;
      if (activeCategory === 'needs_work' && item.mastered) return false;
      if (activeCategory === 'mastered' && !item.mastered) return false;

      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchTitle = item.title.toLowerCase().includes(q);
        const matchDesc = item.description.toLowerCase().includes(q);
        const matchErr = item.exampleError.toLowerCase().includes(q);
        const matchCorr = item.correction.toLowerCase().includes(q);
        return matchTitle || matchDesc || matchErr || matchCorr;
      }
      return true;
    });
  }, [items, activeCategory, searchQuery]);

  // Đổi trạng thái Mastered
  const toggleMastered = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const updated = items.map(i => {
      if (i.id === id) {
        const nextMastered = !i.mastered;
        if (nextMastered) {
          triggerCelebration();
          onAddXp?.(20);
        }
        return { ...i, mastered: nextMastered };
      }
      return i;
    });
    updateList(updated);
  };

  // Xóa điểm yếu
  const deleteItem = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (window.confirm('Bạn có chắc muốn xóa điểm yếu này khỏi danh sách theo dõi?')) {
      const updated = items.filter(i => i.id !== id);
      updateList(updated);
    }
  };

  // Khôi phục bộ dữ liệu mặc định
  const handleResetToPresets = () => {
    if (window.confirm('Khôi phục lại toàn bộ danh sách điểm yếu mẫu chuẩn của người Việt?')) {
      updateList(DEFAULT_WEAKNESSES);
    }
  };

  // Thêm điểm yếu mới thủ công
  const handleAddNew = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newCorrection.trim()) {
      alert('Vui lòng nhập ít nhất Tiêu đề và Câu sửa đúng!');
      return;
    }

    const newItem: WeaknessItem = {
      id: `w-custom-${Date.now()}`,
      type: newType,
      title: newTitle.trim(),
      description: newDescription.trim() || 'Ghi chú điểm yếu tự thêm để rèn luyện.',
      exampleError: newExampleError.trim() || 'Chưa ghi chú câu sai.',
      correction: newCorrection.trim(),
      occurredCount: 1,
      lastOccurred: Date.now(),
      mastered: false
    };

    updateList([newItem, ...items]);
    setIsAddModalOpen(false);
    setNewTitle('');
    setNewDescription('');
    setNewExampleError('');
    setNewCorrection('');
  };

  // Mở Adaptive Drill Mode
  const startDrill = (item: WeaknessItem) => {
    setSelectedDrillItem(item);
    setDrillMode('quiz');
    setSelectedQuizOption(null);
    setQuizSubmitted(false);
    setQuizResult(null);
    setUserRewriteText('');
    setAiEvaluationResult(null);
  };

  // Nộp bài quiz trắc nghiệm
  const handleQuizSubmit = () => {
    if (!selectedDrillItem || selectedQuizOption === null) return;
    const exercise = PRESET_EXERCISES[selectedDrillItem.id];
    if (!exercise) return;

    const chosen = exercise.options[selectedQuizOption];
    setQuizSubmitted(true);
    setQuizResult({
      isCorrect: chosen.isCorrect,
      feedback: chosen.feedback
    });

    if (chosen.isCorrect) {
      triggerCelebration();
      onAddXp?.(25);
      // Tăng số lần hoặc tự động gợi ý master
    }
  };

  // AI Evaluate người dùng tự viết lại câu
  const handleAiEvaluateRewrite = async () => {
    if (!selectedDrillItem || !userRewriteText.trim() || isAiEvaluating) return;

    setIsAiEvaluating(true);
    setAiEvaluationResult(null);

    const systemPrompt = `Bạn là chuyên gia ngôn ngữ học tiếng Anh giúp người Việt khắc phục điểm yếu ngôn ngữ.
Điểm yếu mục tiêu: "${selectedDrillItem.title}" (${selectedDrillItem.type})
Lỗi điển hình: "${selectedDrillItem.exampleError}"
Câu chuẩn mẫu: "${selectedDrillItem.correction}"

Câu người học viết lại: "${userRewriteText.trim()}"

Yêu cầu:
1. Đánh giá xem câu người học đã sửa triệt để điểm yếu trên chưa.
2. Kiểm tra ngữ pháp, chính tả, cách dùng từ.
3. Trả về đúng JSON format:
{
  "isCorrect": boolean (true nếu sửa đúng lỗi và câu chuẩn ngữ pháp, false nếu vẫn còn lỗi),
  "score": number (thang điểm 1-10),
  "feedback": "Nhận xét chi tiết bằng tiếng Việt, chỉ rõ ưu điểm và chỗ cần cải thiện",
  "correctedSentence": "Câu sửa hoàn thiện và chuẩn xác nhất",
  "nativeTip": "Mẹo ghi nhớ từ người bản xứ để không bao giờ tái phạm lỗi này"
}`;

    try {
      const raw = await callGroqDirect([
        { role: 'system', content: systemPrompt },
        { role: 'user', content: `Đánh giá câu của tôi: "${userRewriteText.trim()}"` }
      ], 0.3, true);

      const parsed = JSON.parse(raw);
      setAiEvaluationResult({
        isCorrect: Boolean(parsed.isCorrect),
        score: Number(parsed.score || (parsed.isCorrect ? 9 : 4)),
        feedback: parsed.feedback || 'AI đã phân tích câu của bạn.',
        correctedSentence: parsed.correctedSentence || userRewriteText,
        nativeTip: parsed.nativeTip
      });

      if (parsed.isCorrect) {
        triggerCelebration();
        onAddXp?.(30);
      }
    } catch (err) {
      console.warn('AI eval error, fallback offline checking:', err);
      // Fallback offline
      const isClose = userRewriteText.toLowerCase().includes(
        selectedDrillItem.correction.toLowerCase().split(' ')[0] || ''
      );
      setAiEvaluationResult({
        isCorrect: isClose && userRewriteText.length > 8,
        score: isClose ? 8 : 5,
        feedback: isClose
          ? 'Bạn đã khắc phục tốt lỗi này! Tiếp tục phát huy nhé.'
          : 'Hãy chú ý đối chiếu với câu sửa chuẩn để hoàn thiện hơn.',
        correctedSentence: selectedDrillItem.correction,
        nativeTip: 'Luyện đọc to thành tiếng 5 lần để tạo phản xạ cơ miệng tự nhiên.'
      });
      if (isClose) {
        triggerCelebration();
        onAddXp?.(20);
      }
    } finally {
      setIsAiEvaluating(false);
    }
  };

  // Đánh dấu Master ngay trong Modal Drill
  const markCurrentDrillMastered = () => {
    if (!selectedDrillItem) return;
    const updated = items.map(i => {
      if (i.id === selectedDrillItem.id) {
        return { ...i, mastered: true, occurredCount: Math.max(1, i.occurredCount) };
      }
      return i;
    });
    updateList(updated);
    setSelectedDrillItem(prev => (prev ? { ...prev, mastered: true } : null));
    triggerCelebration();
    onAddXp?.(35);
  };

  const getCategoryBadge = (type: WeaknessItem['type']) => {
    switch (type) {
      case 'pronunciation':
        return {
          label: 'Phát âm (Pronunciation)',
          icon: Mic,
          color: 'text-fuchsia-400 bg-fuchsia-500/10 border-fuchsia-500/30'
        };
      case 'grammar':
        return {
          label: 'Ngữ pháp (Grammar)',
          icon: BookOpen,
          color: 'text-blue-400 bg-blue-500/10 border-blue-500/30'
        };
      case 'vocabulary':
        return {
          label: 'Từ vựng (Vocabulary)',
          icon: Target,
          color: 'text-amber-400 bg-amber-500/10 border-amber-500/30'
        };
    }
  };

  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-6 md:p-8 font-sans selection:bg-purple-500/30">
      {/* Canvas Confetti cho hiệu ứng chúc mừng */}
      <canvas
        ref={confettiCanvasRef}
        className="pointer-events-none fixed inset-0 z-50 h-full w-full"
      />

      {/* Background Neon Glows */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-purple-600/15 rounded-full blur-3xl" />
        <div className="absolute top-1/3 -right-40 w-96 h-96 bg-pink-600/15 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 left-1/3 w-96 h-96 bg-emerald-600/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header Bar */}
        <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <button
              onClick={onBack}
              className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white transition-all active:scale-95"
              title="Quay lại"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-gradient-to-tr from-purple-600 to-pink-500 text-white shadow-lg shadow-purple-500/30">
                  <Brain className="w-6 h-6" />
                </div>
                <div>
                  <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight bg-gradient-to-r from-purple-400 via-pink-400 to-amber-300 bg-clip-text text-transparent">
                    Weakness Engine
                  </h1>
                  <p className="text-xs sm:text-sm text-slate-400 font-medium">
                    Sổ tay điểm yếu thông minh & rèn luyện thích ứng theo chuẩn VSTEP
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 self-stretch sm:self-auto">
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-medium text-sm shadow-lg shadow-purple-500/25 transition-all active:scale-95"
            >
              <Plus className="w-4 h-4" />
              <span>Thêm điểm yếu</span>
            </button>
            <button
              onClick={handleResetToPresets}
              className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-400 hover:text-slate-200 transition-all active:scale-95"
              title="Khôi phục danh sách mẫu ban đầu"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </header>

        {/* Dashboard Thống kê trực quan (Glassmorphism Stats) */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {/* Card 1: Tổng số lỗi */}
          <div className="p-4 sm:p-5 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-white/10 shadow-lg relative overflow-hidden group">
            <div className="absolute -right-4 -bottom-4 w-20 h-20 bg-purple-500/10 rounded-full blur-xl group-hover:bg-purple-500/20 transition-all" />
            <div className="flex items-center justify-between text-slate-400 mb-2">
              <span className="text-xs sm:text-sm font-medium">Đang theo dõi</span>
              <Target className="w-4 h-4 text-purple-400" />
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold text-white">{stats.total}</div>
            <div className="text-xs text-slate-400 mt-1 flex items-center gap-1.5">
              <span>🗣️ {stats.pronCount}</span>
              <span>•</span>
              <span>✍️ {stats.gramCount}</span>
              <span>•</span>
              <span>📖 {stats.vocCount}</span>
            </div>
          </div>

          {/* Card 2: Cần khắc phục */}
          <div className="p-4 sm:p-5 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-rose-500/20 shadow-lg relative overflow-hidden group">
            <div className="absolute -right-4 -bottom-4 w-20 h-20 bg-rose-500/10 rounded-full blur-xl group-hover:bg-rose-500/20 transition-all" />
            <div className="flex items-center justify-between text-rose-300 mb-2">
              <span className="text-xs sm:text-sm font-medium">Cần khắc phục</span>
              <AlertTriangle className="w-4 h-4 text-rose-400" />
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold text-rose-400">{stats.needsWork}</div>
            <div className="text-xs text-rose-400/80 mt-1 flex items-center gap-1">
              <Flame className="w-3.5 h-3.5" />
              <span>Ưu tiên luyện tập hàng ngày</span>
            </div>
          </div>

          {/* Card 3: Đã làm chủ */}
          <div className="p-4 sm:p-5 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-emerald-500/20 shadow-lg relative overflow-hidden group">
            <div className="absolute -right-4 -bottom-4 w-20 h-20 bg-emerald-500/10 rounded-full blur-xl group-hover:bg-emerald-500/20 transition-all" />
            <div className="flex items-center justify-between text-emerald-300 mb-2">
              <span className="text-xs sm:text-sm font-medium">Đã làm chủ</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold text-emerald-400">{stats.mastered}</div>
            <div className="text-xs text-emerald-400/80 mt-1 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Đạt phản xạ chuẩn xác</span>
            </div>
          </div>

          {/* Card 4: Tỷ lệ Mastery */}
          <div className="p-4 sm:p-5 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-white/10 shadow-lg relative overflow-hidden">
            <div className="flex items-center justify-between text-slate-400 mb-2">
              <span className="text-xs sm:text-sm font-medium">Tỉ lệ làm chủ</span>
              <Award className="w-4 h-4 text-amber-400" />
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold text-amber-400">{stats.rate}%</div>
            {/* Thanh tiến độ */}
            <div className="w-full bg-slate-800 rounded-full h-2 mt-2 overflow-hidden">
              <motion.div
                className="bg-gradient-to-r from-purple-500 via-pink-500 to-emerald-400 h-2 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${stats.rate}%` }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
              />
            </div>
          </div>
        </section>

        {/* Search & Category Filter Pills */}
        <section className="space-y-3">
          {/* Search Bar */}
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Tìm kiếm lỗi theo tên, giải thích, câu sai, câu sửa..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900/60 border border-white/10 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-purple-500/60 focus:ring-1 focus:ring-purple-500/60 transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none text-xs sm:text-sm">
            {[
              { id: 'all', label: 'Tất cả', count: stats.total },
              { id: 'pronunciation', label: '🗣️ Phát âm', count: stats.pronCount },
              { id: 'grammar', label: '✍️ Ngữ pháp', count: stats.gramCount },
              { id: 'vocabulary', label: '📖 Từ vựng', count: stats.vocCount },
              { id: 'needs_work', label: '⚠️ Cần sửa', count: stats.needsWork },
              { id: 'mastered', label: '⭐ Đã làm chủ', count: stats.mastered }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id as any)}
                className={`px-3.5 py-1.5 rounded-xl font-medium whitespace-nowrap transition-all border ${
                  activeCategory === tab.id
                    ? 'bg-purple-600/30 border-purple-500 text-white shadow-md shadow-purple-500/20'
                    : 'bg-slate-900/40 border-white/5 text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                }`}
              >
                {tab.label} <span className="opacity-70 ml-1">({tab.count})</span>
              </button>
            ))}
          </div>
        </section>

        {/* Danh sách Thẻ Điểm Yếu (Cards Grid) */}
        <section className="space-y-4">
          {filteredItems.length === 0 ? (
            <div className="text-center py-16 px-4 rounded-2xl bg-slate-900/40 border border-white/5">
              <ShieldCheck className="w-12 h-12 mx-auto text-emerald-400/60 mb-3" />
              <h3 className="text-lg font-semibold text-slate-300">Không tìm thấy điểm yếu nào</h3>
              <p className="text-sm text-slate-500 mt-1 max-w-md mx-auto">
                Không có lỗi nào phù hợp với bộ lọc hiện tại. Bạn có thể xóa từ khóa tìm kiếm hoặc chọn danh mục khác.
              </p>
              <button
                onClick={() => {
                  setActiveCategory('all');
                  setSearchQuery('');
                }}
                className="mt-4 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-medium text-slate-300 transition-all"
              >
                Hiển thị tất cả điểm yếu
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <AnimatePresence mode="popLayout">
                {filteredItems.map(item => {
                  const badge = getCategoryBadge(item.type);
                  const Icon = badge.icon;

                  return (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className={`relative p-5 rounded-2xl backdrop-blur-xl border transition-all shadow-xl flex flex-col justify-between ${
                        item.mastered
                          ? 'bg-slate-900/50 border-emerald-500/30 hover:border-emerald-500/50'
                          : 'bg-slate-900/70 border-white/10 hover:border-purple-500/40'
                      }`}
                    >
                      {/* Top Badges & Actions */}
                      <div>
                        <div className="flex items-start justify-between gap-3 mb-3">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium border ${badge.color}`}
                            >
                              <Icon className="w-3.5 h-3.5" />
                              <span>{badge.label}</span>
                            </span>

                            {item.mastered ? (
                              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-sm shadow-emerald-500/20">
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                <span>Mastered</span>
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium bg-rose-500/15 text-rose-300 border border-rose-500/30">
                                <AlertTriangle className="w-3.5 h-3.5" />
                                <span>Cần khắc phục ({item.occurredCount} lần)</span>
                              </span>
                            )}
                          </div>

                          <div className="flex items-center gap-1">
                            <button
                              onClick={e => toggleMastered(item.id, e)}
                              title={item.mastered ? 'Chuyển về Cần khắc phục' : 'Đánh dấu Đã làm chủ'}
                              className={`p-1.5 rounded-lg border transition-all ${
                                item.mastered
                                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30 hover:bg-emerald-500/30'
                                  : 'bg-white/5 text-slate-400 border-white/10 hover:text-emerald-300 hover:bg-emerald-500/10'
                              }`}
                            >
                              <Check className="w-4 h-4" />
                            </button>
                            <button
                              onClick={e => deleteItem(item.id, e)}
                              title="Xóa lỗi này"
                              className="p-1.5 rounded-lg bg-white/5 text-slate-400 border border-white/10 hover:text-rose-400 hover:bg-rose-500/10 transition-all"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>

                        {/* Title & Description */}
                        <h3 className="text-base sm:text-lg font-bold text-slate-100 group-hover:text-purple-300 transition-colors">
                          {item.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-400 mt-1 leading-relaxed">
                          {item.description}
                        </p>

                        {/* Side-by-side Câu Sai vs Câu Đúng */}
                        <div className="mt-4 space-y-2">
                          {/* Câu sai */}
                          <div className="p-3 rounded-xl bg-rose-950/30 border border-rose-500/20 text-xs sm:text-sm flex items-start justify-between gap-2">
                            <div className="flex items-start gap-2">
                              <span className="text-rose-400 font-bold shrink-0">✕</span>
                              <div>
                                <span className="text-rose-300/80 font-mono line-through decoration-rose-500/60">
                                  {item.exampleError}
                                </span>
                              </div>
                            </div>
                            <button
                              onClick={() => speakText(item.exampleError)}
                              className="p-1 text-slate-400 hover:text-rose-300 transition-colors shrink-0"
                              title="Nghe câu"
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          {/* Câu sửa đúng */}
                          <div className="p-3 rounded-xl bg-emerald-950/30 border border-emerald-500/30 text-xs sm:text-sm flex items-start justify-between gap-2">
                            <div className="flex items-start gap-2">
                              <span className="text-emerald-400 font-bold shrink-0">✓</span>
                              <div>
                                <span className="text-emerald-300 font-semibold">
                                  {item.correction}
                                </span>
                              </div>
                            </div>
                            <button
                              onClick={() => speakText(item.correction)}
                              className="p-1 text-slate-400 hover:text-emerald-300 transition-colors shrink-0"
                              title="Nghe phát âm chuẩn"
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Footer: Nút Luyện Tập Thích Ứng */}
                      <div className="mt-5 pt-3 border-t border-white/5 flex items-center justify-between">
                        <span className="text-[11px] text-slate-500">
                          {item.mastered ? '⭐ Đã vững vàng kiến thức' : '⚡ Sẵn sàng bài tập thực hành'}
                        </span>

                        <button
                          onClick={() => startDrill(item)}
                          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-medium text-xs shadow-md shadow-purple-500/20 transition-all active:scale-95"
                        >
                          <Play className="w-3.5 h-3.5 fill-current" />
                          <span>Luyện tập ngay</span>
                        </button>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          )}
        </section>
      </div>

      {/* ========================================================================= */}
      {/* MODAL 1: ADAPTIVE DRILL MODE (LUYỆN TẬP ĐIỂM YẾU TƯƠNG TÁC) */}
      {/* ========================================================================= */}
      <AnimatePresence>
        {selectedDrillItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="w-full max-w-2xl bg-slate-900 border border-purple-500/30 rounded-3xl p-6 shadow-2xl shadow-purple-500/20 max-h-[90vh] overflow-y-auto space-y-5"
            >
              {/* Header Modal */}
              <div className="flex items-start justify-between gap-3 border-b border-white/10 pb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="px-2.5 py-0.5 rounded-lg text-xs font-semibold bg-purple-500/20 text-purple-300 border border-purple-500/30">
                      Adaptive Drill
                    </span>
                    <span className="text-xs text-slate-400 capitalize">
                      {selectedDrillItem.type}
                    </span>
                  </div>
                  <h2 className="text-xl font-bold text-white">
                    {selectedDrillItem.title}
                  </h2>
                </div>
                <button
                  onClick={() => setSelectedDrillItem(null)}
                  className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-all"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Toggle Chế độ Luyện Tập: Trắc nghiệm vs Viết lại câu với AI */}
              <div className="flex p-1 bg-slate-950/60 rounded-xl border border-white/10 text-xs sm:text-sm">
                <button
                  onClick={() => setDrillMode('quiz')}
                  className={`flex-1 py-2 rounded-lg font-medium transition-all ${
                    drillMode === 'quiz'
                      ? 'bg-purple-600 text-white shadow-md'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Trắc nghiệm phản xạ
                </button>
                <button
                  onClick={() => setDrillMode('ai_rewrite')}
                  className={`flex-1 py-2 rounded-lg font-medium transition-all flex items-center justify-center gap-1.5 ${
                    drillMode === 'ai_rewrite'
                      ? 'bg-purple-600 text-white shadow-md'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5 text-pink-300" />
                  <span>Tự sửa câu & AI Thẩm định</span>
                </button>
              </div>

              {/* CHẾ ĐỘ 1: QUIZ TRẮC NGHIỆM */}
              {drillMode === 'quiz' && (
                <div className="space-y-4">
                  {(() => {
                    const exercise = PRESET_EXERCISES[selectedDrillItem.id] || {
                      question: 'Chọn câu sửa lỗi chính xác nhất:',
                      context: selectedDrillItem.description,
                      options: [
                        { text: selectedDrillItem.correction, isCorrect: true, feedback: 'Hoàn toàn chính xác!' },
                        { text: selectedDrillItem.exampleError, isCorrect: false, feedback: 'Đây là câu chứa lỗi sai.' }
                      ],
                      explanation: selectedDrillItem.description,
                      rewritePrompt: '',
                      rewriteSample: ''
                    };

                    return (
                      <>
                        <div className="p-4 rounded-2xl bg-purple-950/20 border border-purple-500/20">
                          <p className="text-xs text-purple-300 font-semibold mb-1">
                            {exercise.context}
                          </p>
                          <h4 className="text-base font-bold text-white">
                            {exercise.question}
                          </h4>
                        </div>

                        {/* Options */}
                        <div className="space-y-2.5">
                          {exercise.options.map((opt, idx) => {
                            const isSelected = selectedQuizOption === idx;
                            let btnStyle = 'bg-slate-800/60 border-white/10 hover:border-purple-500/50 text-slate-200';

                            if (quizSubmitted) {
                              if (opt.isCorrect) {
                                btnStyle = 'bg-emerald-950/50 border-emerald-500 text-emerald-200 shadow-md shadow-emerald-500/20';
                              } else if (isSelected && !opt.isCorrect) {
                                btnStyle = 'bg-rose-950/50 border-rose-500 text-rose-200';
                              } else {
                                btnStyle = 'opacity-40 bg-slate-900 border-white/5 text-slate-400';
                              }
                            } else if (isSelected) {
                              btnStyle = 'bg-purple-600/30 border-purple-500 text-white shadow-md';
                            }

                            return (
                              <button
                                key={idx}
                                disabled={quizSubmitted}
                                onClick={() => setSelectedQuizOption(idx)}
                                className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-start justify-between gap-3 ${btnStyle}`}
                              >
                                <span className="text-sm font-medium leading-relaxed">{opt.text}</span>
                                {quizSubmitted && opt.isCorrect && (
                                  <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                                )}
                                {quizSubmitted && isSelected && !opt.isCorrect && (
                                  <X className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                                )}
                              </button>
                            );
                          })}
                        </div>

                        {/* Kết quả phản hồi */}
                        {quizSubmitted && quizResult && (
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={`p-4 rounded-2xl border ${
                              quizResult.isCorrect
                                ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-200'
                                : 'bg-rose-950/40 border-rose-500/40 text-rose-200'
                            }`}
                          >
                            <div className="flex items-center gap-2 font-bold mb-1">
                              {quizResult.isCorrect ? (
                                <>
                                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                                  <span>Tuyệt vời! +25 XP</span>
                                </>
                              ) : (
                                <>
                                  <AlertTriangle className="w-5 h-5 text-rose-400" />
                                  <span>Chưa chính xác</span>
                                </>
                              )}
                            </div>
                            <p className="text-sm">{quizResult.feedback}</p>
                            <div className="mt-2 text-xs opacity-80 pt-2 border-t border-white/10">
                              <strong>💡 Giải thích chuyên sâu: </strong> {exercise.explanation}
                            </div>
                          </motion.div>
                        )}

                        {/* Actions */}
                        <div className="pt-2 flex items-center justify-between gap-3">
                          {!quizSubmitted ? (
                            <button
                              onClick={handleQuizSubmit}
                              disabled={selectedQuizOption === null}
                              className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold text-sm shadow-lg shadow-purple-500/25 disabled:opacity-50 transition-all active:scale-95"
                            >
                              Kiểm tra đáp án
                            </button>
                          ) : (
                            <div className="flex items-center gap-3 w-full">
                              <button
                                onClick={() => {
                                  setSelectedQuizOption(null);
                                  setQuizSubmitted(false);
                                  setQuizResult(null);
                                }}
                                className="flex-1 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-medium text-sm transition-all"
                              >
                                Làm lại câu này
                              </button>
                              <button
                                onClick={markCurrentDrillMastered}
                                className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-lg shadow-emerald-500/25 transition-all flex items-center justify-center gap-1.5"
                              >
                                <CheckCircle2 className="w-4 h-4" />
                                <span>Đánh dấu Mastered</span>
                              </button>
                            </div>
                          )}
                        </div>
                      </>
                    );
                  })()}
                </div>
              )}

              {/* CHẾ ĐỘ 2: TỰ VIẾT LẠI CÂU & AI THẨM ĐỊNH */}
              {drillMode === 'ai_rewrite' && (
                <div className="space-y-4">
                  <div className="p-4 rounded-2xl bg-slate-950/50 border border-white/10 space-y-2">
                    <div className="text-xs text-rose-400 font-semibold flex items-center gap-1">
                      <AlertTriangle className="w-3.5 h-3.5" />
                      <span>Câu gốc mắc lỗi cần bạn sửa:</span>
                    </div>
                    <div className="p-3 rounded-xl bg-rose-950/20 border border-rose-500/20 text-rose-300 font-mono text-sm">
                      {selectedDrillItem.exampleError}
                    </div>
                    <p className="text-xs text-slate-400">
                      Gợi ý: Viết lại câu trên bằng tiếng Anh sao cho chuẩn ngữ pháp và khắc phục hoàn toàn điểm yếu "{selectedDrillItem.title}".
                    </p>
                  </div>

                  {/* Input viết câu */}
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-slate-300">
                      Câu sửa của bạn:
                    </label>
                    <textarea
                      rows={3}
                      value={userRewriteText}
                      onChange={e => setUserRewriteText(e.target.value)}
                      placeholder="Gõ câu hoàn chỉnh của bạn tại đây..."
                      className="w-full p-3.5 rounded-xl bg-slate-950/60 border border-white/10 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
                    />
                  </div>

                  <button
                    onClick={handleAiEvaluateRewrite}
                    disabled={!userRewriteText.trim() || isAiEvaluating}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 hover:opacity-95 text-white font-bold text-sm shadow-lg shadow-purple-500/25 disabled:opacity-50 transition-all flex items-center justify-center gap-2 active:scale-95"
                  >
                    {isAiEvaluating ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin text-pink-300" />
                        <span>AI đang thẩm định câu của bạn...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4 text-pink-300" />
                        <span>Gửi AI Chấm Điểm & Phân Tích (+30 XP)</span>
                      </>
                    )}
                  </button>

                  {/* Kết quả AI Đánh giá */}
                  {aiEvaluationResult && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`p-4 rounded-2xl border space-y-3 ${
                        aiEvaluationResult.isCorrect
                          ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-100'
                          : 'bg-rose-950/30 border-rose-500/40 text-rose-100'
                      }`}
                    >
                      <div className="flex items-center justify-between border-b border-white/10 pb-2">
                        <div className="flex items-center gap-2">
                          {aiEvaluationResult.isCorrect ? (
                            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                          ) : (
                            <AlertTriangle className="w-5 h-5 text-rose-400" />
                          )}
                          <span className="font-bold">
                            {aiEvaluationResult.isCorrect ? 'Sửa câu thành công!' : 'Vẫn còn lỗi cần điều chỉnh'}
                          </span>
                        </div>
                        <span className="text-sm font-extrabold px-2.5 py-1 rounded-lg bg-white/10">
                          Điểm: {aiEvaluationResult.score}/10
                        </span>
                      </div>

                      <p className="text-sm leading-relaxed text-slate-200">
                        {aiEvaluationResult.feedback}
                      </p>

                      <div className="p-3 rounded-xl bg-slate-950/60 border border-white/10 text-xs space-y-1">
                        <div className="text-slate-400 font-semibold">Câu chuẩn được đề xuất:</div>
                        <div className="text-emerald-300 font-medium font-mono">
                          {aiEvaluationResult.correctedSentence}
                        </div>
                      </div>

                      {aiEvaluationResult.nativeTip && (
                        <div className="text-xs text-amber-300/90 flex items-start gap-1.5 pt-1">
                          <Lightbulb className="w-4 h-4 shrink-0 text-amber-400" />
                          <span><strong>Mẹo bản xứ:</strong> {aiEvaluationResult.nativeTip}</span>
                        </div>
                      )}

                      {aiEvaluationResult.isCorrect && (
                        <button
                          onClick={markCurrentDrillMastered}
                          className="w-full mt-2 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-1.5"
                        >
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Làm chủ điểm yếu này ngay!</span>
                        </button>
                      )}
                    </motion.div>
                  )}
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ========================================================================= */}
      {/* MODAL 2: THÊM ĐIỂM YẾU THỦ CÔNG */}
      {/* ========================================================================= */}
      <AnimatePresence>
        {isAddModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-lg bg-slate-900 border border-white/15 rounded-3xl p-6 shadow-2xl space-y-4"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <Plus className="w-5 h-5 text-purple-400" />
                  <span>Thêm Điểm Yếu Cần Theo Dõi</span>
                </h3>
                <button
                  onClick={() => setIsAddModalOpen(false)}
                  className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleAddNew} className="space-y-4 text-xs sm:text-sm">
                {/* Chọn danh mục */}
                <div>
                  <label className="block text-slate-300 font-semibold mb-1.5">
                    Danh mục điểm yếu:
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'pronunciation', label: '🗣️ Phát âm' },
                      { id: 'grammar', label: '✍️ Ngữ pháp' },
                      { id: 'vocabulary', label: '📖 Từ vựng' }
                    ].map(c => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => setNewType(c.id as any)}
                        className={`py-2 rounded-xl border text-center font-medium transition-all ${
                          newType === c.id
                            ? 'bg-purple-600 border-purple-500 text-white shadow-md'
                            : 'bg-slate-950 border-white/10 text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        {c.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Tiêu đề lỗi */}
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">
                    Tiêu đề lỗi <span className="text-rose-400">*</span>:
                  </label>
                  <input
                    type="text"
                    required
                    value={newTitle}
                    onChange={e => setNewTitle(e.target.value)}
                    placeholder="VD: Nuốt âm /s/ khi nói số nhiều..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
                  />
                </div>

                {/* Mô tả giải thích */}
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">
                    Giải thích nguyên nhân bằng tiếng Việt:
                  </label>
                  <textarea
                    rows={2}
                    value={newDescription}
                    onChange={e => setNewDescription(e.target.value)}
                    placeholder="VD: Do thói quen tiếng mẹ đẻ không có âm đuôi gió..."
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
                  />
                </div>

                {/* Câu sai */}
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">
                    Ví dụ câu sai bạn hay mắc:
                  </label>
                  <input
                    type="text"
                    value={newExampleError}
                    onChange={e => setNewExampleError(e.target.value)}
                    placeholder="VD: She like eat apple."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
                  />
                </div>

                {/* Câu sửa đúng */}
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">
                    Câu sửa chuẩn xác <span className="text-rose-400">*</span>:
                  </label>
                  <input
                    type="text"
                    required
                    value={newCorrection}
                    onChange={e => setNewCorrection(e.target.value)}
                    placeholder="VD: She likes eating apples."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
                  />
                </div>

                <div className="pt-2 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setIsAddModalOpen(false)}
                    className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 font-medium"
                  >
                    Hủy
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold shadow-lg shadow-purple-500/20"
                  >
                    Lưu vào Sổ tay
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default WeaknessEngine;
