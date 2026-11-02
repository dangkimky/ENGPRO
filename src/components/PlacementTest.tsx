import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles,
  Clock,
  Brain,
  Award,
  BookOpen,
  Headphones,
  FileText,
  Mic,
  MicOff,
  Volume2,
  ChevronRight,
  ChevronLeft,
  CheckCircle2,
  XCircle,
  AlertCircle,
  ArrowRight,
  RotateCcw,
  Target,
  Zap,
  Play,
  Pause,
  Send,
  Sliders,
  Flame,
  Check,
  Eye,
  HelpCircle,
  BarChart2,
  Compass,
  ArrowLeft
} from 'lucide-react';
import { PlacementResult, SkillScores } from '../types';
import { callGroqDirect } from '../services/aiService';

export interface PlacementTestProps {
  onComplete: (result: PlacementResult) => void;
  onBack: () => void;
}

// ----------------------------------------------------
// TEST CONTENT DATA DEFINITIONS
// ----------------------------------------------------

interface MultipleChoiceQ {
  id: string;
  pillar: 'vocabulary' | 'grammar' | 'listening' | 'reading';
  level: 'A2' | 'B1' | 'B2' | 'C1';
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  tag?: string;
}

interface ListeningItem {
  id: string;
  title: string;
  situation: string;
  audioText: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

interface ReadingItem {
  id: string;
  passageTitle: string;
  passageContent: string;
  questions: {
    id: string;
    question: string;
    options: string[];
    correctAnswer: number;
    explanation: string;
  }[];
}

interface SpeakingItem {
  id: string;
  scenarioTitle: string;
  situation: string;
  task: string;
  hints: string[];
  keyCollocations: string[];
  sampleB2: string;
  sampleC1: string;
}

// 1. VOCABULARY (5 questions from A2 to C1)
const VOCABULARY_QUESTIONS: MultipleChoiceQ[] = [
  {
    id: 'vocab-1',
    pillar: 'vocabulary',
    level: 'A2',
    question: 'We need to ______ a table at the restaurant because it gets very crowded on Friday evenings.',
    options: ['book', 'order', 'rent', 'make'],
    correctAnswer: 0,
    explanation: "'Book a table' là cụm kết hợp từ (collocation) phổ biến nhất mang nghĩa đặt bàn trước tại nhà hàng.",
    tag: 'Daily Collocations'
  },
  {
    id: 'vocab-2',
    pillar: 'vocabulary',
    level: 'B1',
    question: 'The management decided to ______ the deadline for the application by two weeks.',
    options: ['expand', 'extend', 'widen', 'stretch'],
    correctAnswer: 1,
    explanation: "'Extend a deadline' nghĩa là gia hạn hoặc kéo dài thời hạn hoàn thành công việc.",
    tag: 'Workplace English'
  },
  {
    id: 'vocab-3',
    pillar: 'vocabulary',
    level: 'B2',
    question: 'Her remarkable adaptability in fast-paced corporate environments is her greatest ______.',
    options: ['liability', 'asset', 'obstacle', 'drawback'],
    correctAnswer: 1,
    explanation: "'Asset' mang nghĩa là vốn quý, lợi thế hay thế mạnh giá trị của một người hoặc tổ chức.",
    tag: 'Business & Academic'
  },
  {
    id: 'vocab-4',
    pillar: 'vocabulary',
    level: 'B2',
    question: 'The central government implemented decisive fiscal policies to ______ rapid inflation.',
    options: ['curb', 'boost', 'foster', 'escalate'],
    correctAnswer: 0,
    explanation: "'Curb inflation' có nghĩa là kiểm soát, ghìm cương hoặc kìm hãm lạm phát tăng cao.",
    tag: 'Economy & Society'
  },
  {
    id: 'vocab-5',
    pillar: 'vocabulary',
    level: 'C1',
    question: 'The keynote speaker delivered a(n) ______ argument that persuaded even the most critical skeptics.',
    options: ['ambiguous', 'eloquent', 'tedious', 'superficial'],
    correctAnswer: 1,
    explanation: "'Eloquent' nghĩa là hùng hồn, lưu loát và có sức thuyết phục tinh tế cao độ (chuẩn C1).",
    tag: 'Advanced Rhetoric'
  }
];

// 2. GRAMMAR (5 questions: tenses, relative clauses, conditionals, inversion, subjunctive)
const GRAMMAR_QUESTIONS: MultipleChoiceQ[] = [
  {
    id: 'gram-1',
    pillar: 'grammar',
    level: 'B1',
    question: 'By the time Sarah arrives at the airport tomorrow afternoon, her flight ______.',
    options: ['will have departed', 'departed', 'has departed', 'will depart'],
    correctAnswer: 0,
    explanation: "Cấu trúc 'By the time + hiện tại đơn' diễn tả một hành động sẽ hoàn tất trước thời điểm đó, dùng thì Tương lai hoàn thành (will have departed).",
    tag: 'Advanced Tenses'
  },
  {
    id: 'gram-2',
    pillar: 'grammar',
    level: 'B1',
    question: 'The biomedical researcher, ______ innovative discovery received international awards, was invited to the summit.',
    options: ['whom', 'who', 'whose', 'which'],
    correctAnswer: 2,
    explanation: "'Whose + danh từ' dùng làm đại từ quan hệ chỉ quyền sở hữu ('whose innovative discovery').",
    tag: 'Relative Clauses'
  },
  {
    id: 'gram-3',
    pillar: 'grammar',
    level: 'B2',
    question: 'If the technicians ______ the security protocol earlier, the data breach would not have occurred.',
    options: ['followed', 'had followed', 'have followed', 'would follow'],
    correctAnswer: 1,
    explanation: "Câu điều kiện loại 3 (giả định trái ngược quá khứ): If + S + had V3/ed, S + would have V3/ed.",
    tag: 'Conditional Sentences'
  },
  {
    id: 'gram-4',
    pillar: 'grammar',
    level: 'C1',
    question: 'Rarely ______ such an extraordinary display of creative leadership under intense pressure.',
    options: ['we have witnessed', 'have we witnessed', 'did we witnessed', 'we witnessed'],
    correctAnswer: 1,
    explanation: "Cấu trúc đảo ngữ với trạng từ phủ định 'Rarely': Rarely + Trợ động từ + S + V chính ('Rarely have we witnessed...').",
    tag: 'Inversion'
  },
  {
    id: 'gram-5',
    pillar: 'grammar',
    level: 'B2',
    question: 'The committee strongly recommended that each department manager ______ a detailed audit report before Friday.',
    options: ['submit', 'submits', 'submitted', 'will submit'],
    correctAnswer: 0,
    explanation: "Thể giả định (Present Subjunctive): recommend that + S + V (bare infinitive không chia).",
    tag: 'Subjunctive Mood'
  }
];

// 3. LISTENING (3 questions with audio speech simulation)
const LISTENING_QUESTIONS: ListeningItem[] = [
  {
    id: 'list-1',
    title: 'Airport Travel Announcement',
    situation: 'Thông báo chuyến bay tại nhà ga quốc tế',
    audioText:
      'Attention all passengers on flight VN 412 to London Heathrow. Due to unexpected maintenance at the domestic terminal, boarding has been relocated from Gate 7 to Gate 19. Please gather your personal belongings and proceed to Gate 19 promptly. Complimentary refreshment vouchers are also available at the desk.',
    question: 'What are passengers of flight VN 412 instructed to do?',
    options: [
      'Proceed immediately to Gate 19 for boarding',
      'Wait at Gate 7 until maintenance is finished',
      'Collect their checked luggage from customer service',
      'Board the aircraft without their carry-on bags'
    ],
    correctAnswer: 0,
    explanation: "Thông báo chỉ rõ: 'boarding has been relocated from Gate 7 to Gate 19. Please... proceed to Gate 19 promptly'."
  },
  {
    id: 'list-2',
    title: 'Workplace Strategy Dialogue',
    situation: 'Cuộc trao đổi ngắn giữa hai quản lý dự án',
    audioText:
      'Woman: Mark, did you get a chance to examine the revised quarterly marketing forecast? Man: Yes, Sarah. The digital advertising budget appears reasonable, but travel expenditures surged by over forty percent. We definitely need to clarify that with the regional leads before submitting the proposal to the Chief Financial Officer.',
    question: 'What specific issue does the man point out about the revised forecast?',
    options: [
      'Digital advertising costs were severely underestimated',
      'Travel expenses showed an unexpected surge of over 40%',
      'The CFO already rejected the previous draft',
      'Regional team leads refused to submit their numbers'
    ],
    correctAnswer: 1,
    explanation: "Người đàn ông nêu rõ: 'travel expenditures surged by over forty percent. We definitely need to clarify that...'"
  },
  {
    id: 'list-3',
    title: 'Cognitive Science Lecture',
    situation: 'Đoạn trích từ bài giảng khoa học thần kinh',
    audioText:
      'Recent longitudinal studies in neuroscience reveal that bilingual individuals cultivate superior executive control. By constantly negotiating between two active linguistic systems, their brains develop robust cognitive resilience. Fascinatingly, this neural adaptation postpones the clinical manifestation of age-related cognitive decline by four to five years compared to monolinguals.',
    question: 'According to the lecturer, how does bilingualism benefit brain health in later years?',
    options: [
      'It delays the noticeable symptoms of cognitive decline by 4 to 5 years',
      'It completely prevents memory loss diseases in all individuals',
      'It eliminates the need for formal mental exercise in elderly populations',
      'It speeds up physical reflexes in emergency situations'
    ],
    correctAnswer: 0,
    explanation: "Giảng viên khẳng định: 'this neural adaptation postpones the clinical manifestation of age-related cognitive decline by four to five years'."
  }
];

// 4. READING (1 passage ~150 words + 3 inference/detail questions)
const READING_PASSAGE: ReadingItem = {
  id: 'read-1',
  passageTitle: 'The Architecture of Focus in Remote Work Environments',
  passageContent: `Over the past decade, the rapid shift toward remote and hybrid work models has transformed traditional professional dynamics. While telecommuting provides unprecedented autonomy and removes grueling daily commutes, cognitive scientists highlight significant latent psychological costs.

One foremost challenge is 'asynchronous hyper-connectivity'—the persistent pressure to respond to digital messaging outside standard working hours. This perpetual alertness fragments deep cognitive concentration and induces chronic mental fatigue. Moreover, the lack of spontaneous interpersonal micro-interactions can erode mutual trust and creative collaboration over time.

To mitigate these drawbacks, pioneering organizations are establishing mandatory 'digital quiet periods' and structured in-person strategy retreats. Organizational experts emphasize that sustainable remote productivity depends not merely on cloud-based collaboration software, but on deliberately engineering mental boundaries that safeguard well-being while sustaining genuine engagement.`,
  questions: [
    {
      id: 'read-q1',
      question: 'What is the primary objective of the author in this passage?',
      options: [
        'To examine the hidden cognitive drawbacks of remote work and suggest constructive remedies',
        'To advocate for a complete and immediate return to traditional office cubicles',
        'To review the software features of modern cloud-based telecommuting platforms',
        'To demonstrate that in-person employees produce higher revenue than remote staff'
      ],
      correctAnswer: 0,
      explanation: "Đoạn văn phân tích mặt trái tâm lý/nhận thức của làm việc từ xa (latent psychological costs) và đề xuất giải pháp bền vững (digital quiet periods, boundaries)."
    },
    {
      id: 'read-q2',
      question: 'According to paragraph 2, what direct consequence stems from "asynchronous hyper-connectivity"?',
      options: [
        'It disrupts sustained focus and leads to chronic cognitive fatigue',
        'It causes physical hardware malfunctions in home computers',
        'It lowers corporate internet speeds across multinational networks',
        'It forces companies to cut vacation days for global employees'
      ],
      correctAnswer: 0,
      explanation: "Văn bản nêu: 'This perpetual alertness fragments deep cognitive concentration and induces chronic mental fatigue'."
    },
    {
      id: 'read-q3',
      question: 'What can be inferred about companies adopting "digital quiet periods"?',
      options: [
        'They acknowledge that nonstop digital connectivity harms worker wellness and focus',
        'They plan to reduce energy consumption in corporate headquarters',
        'They intend to restrict all written communication to handwritten memos',
        'They want to eliminate international team collaborations entirely'
      ],
      correctAnswer: 0,
      explanation: "Việc áp dụng 'digital quiet periods' chứng tỏ doanh nghiệp nhận thức rõ tác hại của việc kết nối liên tục không biên giới đối với năng suất và sức khỏe nhân viên."
    }
  ]
};

// 5. SPEAKING / SENTENCE REFLEX (2 situational prompt questions)
const SPEAKING_PROMPTS: SpeakingItem[] = [
  {
    id: 'spk-1',
    scenarioTitle: 'Tình huống 1: Đề xuất trì hoãn để kiểm thử kỹ lưỡng',
    situation:
      'Trong cuộc họp nhóm, đồng nghiệp của bạn muốn ra mắt tính năng phần mềm ngay ngày mai để kịp hạn chót, nhưng bạn phát hiện ra hệ thống chưa được kiểm thử bảo mật (security testing).',
    task: 'Hãy phát biểu bằng tiếng Anh thể hiện sự lịch thiệp, nêu rõ mối lo ngại rủi ro và đề xuất dời lịch ra mắt 2 ngày để kiểm thử.',
    hints: [
      "Dùng cách diễn đạt lịch thiệp (Hedging): 'I understand the urgency, but...', 'I'm afraid that...', 'Would it be possible to...'",
      "Đề cập từ khóa: 'security testing', 'potential bugs / risks', 'postpone / delay by two days'"
    ],
    keyCollocations: ['understand', 'urgency', 'testing', 'risk', 'delay', 'postpone', 'suggest', 'quality'],
    sampleB2:
      "I understand the urgency to meet tomorrow's deadline, but I'm concerned that skipping security testing might lead to critical bugs. Could we perhaps postpone the release by two days to ensure system stability?",
    sampleC1:
      "While I fully appreciate the pressure to deliver by tomorrow, launching without thorough security validation poses a substantial liability. I strongly recommend deferring deployment by forty-eight hours so our QA team can verify system integrity."
  },
  {
    id: 'spk-2',
    scenarioTitle: 'Tình huống 2: Xử lý khiếu nại khách hàng quốc tế',
    situation:
      'Một đối tác quốc tế gửi tin nhắn phàn nàn vì đơn hàng giải pháp phần mềm của họ bị chậm 3 ngày do thủ tục hải quan và phê duyệt giấy phép mới.',
    task: 'Hãy phản hồi lịch sự bằng tiếng Anh: thấu hiểu sự thất vọng của họ, giải thích nguyên nhân khách quan và đề xuất gia hạn thêm 1 tháng dịch vụ miễn phí làm quà bù đắp.',
    hints: [
      "Bày tỏ đồng cảm: 'I sincerely apologize for the inconvenience...'",
      "Giải thích ngắn gọn: 'due to unexpected customs clearance / compliance procedures'",
      "Giải pháp bù đắp: 'offer a complimentary one-month extension / priority support'"
    ],
    keyCollocations: ['apologize', 'inconvenience', 'delay', 'customs', 'complimentary', 'compensation', 'appreciate', 'patience'],
    sampleB2:
      "I sincerely apologize for the delay in your order delivery. It was caused by unexpected customs clearance procedures. To make up for this inconvenience, we would love to offer you a complimentary one-month extension.",
    sampleC1:
      "Please accept our sincere apologies for the regrettable three-day delivery delay resulting from stringent customs compliance. As a gesture of our goodwill and commitment, we are providing a complimentary one-month subscription extension alongside dedicated priority support."
  }
];

// ----------------------------------------------------
// COMPONENT IMPLEMENTATION
// ----------------------------------------------------

export const PlacementTest: React.FC<PlacementTestProps> = ({ onComplete, onBack }) => {
  // Navigation / Phase State
  const [phase, setPhase] = useState<'intro' | 'test' | 'diagnosing' | 'result'>('intro');
  const [currentPillar, setCurrentPillar] = useState<'vocab' | 'grammar' | 'listening' | 'reading' | 'speaking'>('vocab');
  const [currentIndexInPillar, setCurrentIndexInPillar] = useState<number>(0);

  // Overall Timer (12 minutes = 720 seconds)
  const [timeLeft, setTimeLeft] = useState<number>(720);
  const [timerRunning, setTimerRunning] = useState<boolean>(false);

  // User Answers
  const [mcAnswers, setMcAnswers] = useState<Record<string, number>>({});
  const [speakingAnswers, setSpeakingAnswers] = useState<Record<string, string>>({
    'spk-1': '',
    'spk-2': ''
  });
  const [speakingEvaluations, setSpeakingEvaluations] = useState<
    Record<string, { score: number; feedback: string; highBandSample: string; isAiEvaluated: boolean }>
  >({});
  const [evaluatingSpeakingId, setEvaluatingSpeakingId] = useState<string | null>(null);

  // Speech Recognition (Microphone)
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const recognitionRef = useRef<any>(null);

  // Audio Playback (TTS for Listening)
  const [isPlayingAudio, setIsPlayingAudio] = useState<boolean>(false);
  const [activeAudioId, setActiveAudioId] = useState<string | null>(null);

  // Result & Customization Preferences
  const [calculatedResult, setCalculatedResult] = useState<PlacementResult | null>(null);
  const [selectedDailyGoal, setSelectedDailyGoal] = useState<number>(15);
  const [showReviewDetail, setShowReviewDetail] = useState<boolean>(false);

  // Confetti Canvas
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // ----------------------------------------------------
  // TIMER COUNTDOWN EFFECT
  // ----------------------------------------------------
  useEffect(() => {
    let interval: any = null;
    if (timerRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(interval);
            handleFinishTest();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [timerRunning, timeLeft]);

  // Format time mm:ss
  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remaining = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${remaining.toString().padStart(2, '0')}`;
  };

  // ----------------------------------------------------
  // AUDIO SYNTHESIS HELPER
  // ----------------------------------------------------
  const handlePlayAudio = (id: string, text: string) => {
    if (!('speechSynthesis' in window)) {
      alert('Trình duyệt không hỗ trợ phát âm Web Speech API.');
      return;
    }

    if (isPlayingAudio && activeAudioId === id) {
      window.speechSynthesis.cancel();
      setIsPlayingAudio(false);
      setActiveAudioId(null);
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 0.95;

    utterance.onstart = () => {
      setIsPlayingAudio(true);
      setActiveAudioId(id);
    };

    utterance.onend = () => {
      setIsPlayingAudio(false);
      setActiveAudioId(null);
    };

    utterance.onerror = () => {
      setIsPlayingAudio(false);
      setActiveAudioId(null);
    };

    window.speechSynthesis.speak(utterance);
  };

  // Stop audio on cleanup or step change
  useEffect(() => {
    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [currentPillar, currentIndexInPillar]);

  // ----------------------------------------------------
  // SPEECH RECOGNITION (MIC)
  // ----------------------------------------------------
  const toggleRecording = (promptId: string) => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert('Trình duyệt chưa hỗ trợ ghi âm Web Speech API. Bạn có thể gõ câu trả lời trực tiếp vào ô bên dưới!');
      return;
    }

    if (isRecording) {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      setIsRecording(false);
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = 'en-US';
      recognition.interimResults = true;
      recognition.continuous = true;

      recognition.onstart = () => setIsRecording(true);
      recognition.onend = () => setIsRecording(false);
      recognition.onerror = () => setIsRecording(false);

      recognition.onresult = (event: any) => {
        let finalTranscript = '';
        for (let i = 0; i < event.results.length; i++) {
          finalTranscript += event.results[i][0].transcript + ' ';
        }
        setSpeakingAnswers((prev) => ({
          ...prev,
          [promptId]: finalTranscript.trim()
        }));
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch (e) {
      console.error('Speech recognition error:', e);
      setIsRecording(false);
    }
  };

  // ----------------------------------------------------
  // SPEAKING EVALUATION (AI / LOCAL HEURISTIC)
  // ----------------------------------------------------
  const handleEvaluateSpeaking = async (prompt: SpeakingItem) => {
    const text = speakingAnswers[prompt.id]?.trim();
    if (!text || text.split(/\s+/).length < 4) {
      alert('Vui lòng nói hoặc gõ ít nhất 5 từ tiếng Anh để hệ thống phân tích phản xạ giao tiếp.');
      return;
    }

    setEvaluatingSpeakingId(prompt.id);

    try {
      // Prompt for Groq Direct AI
      const systemPrompt = `You are an expert CEFR English Examiner assessing an English Placement Speaking/Reflex response.
Scenario: "${prompt.situation}"
Task: "${prompt.task}"
Evaluate the candidate's spoken response transcript: "${text}".
Return valid JSON with schema:
{
  "score": number (0 to 100),
  "cefrLevel": "A1" | "A2" | "B1" | "B2" | "C1",
  "feedback": "Nhận xét ngắn gọn, thực tế 2-3 câu bằng tiếng Việt về độ trôi chảy, từ vựng và ngữ pháp",
  "highBandSample": "Câu diễn đạt tự nhiên chuẩn B2/C1 hơn"
}`;

      const aiRaw = await callGroqDirect(
        [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: `Candidate speech: "${text}"` }
        ],
        0.3,
        true
      );

      const parsed = JSON.parse(aiRaw);
      const score = Math.max(20, Math.min(100, Number(parsed.score) || 75));

      setSpeakingEvaluations((prev) => ({
        ...prev,
        [prompt.id]: {
          score,
          feedback: parsed.feedback || 'Phản xạ giao tiếp tự nhiên và giải quyết đúng trọng tâm tình huống.',
          highBandSample: parsed.highBandSample || prompt.sampleB2,
          isAiEvaluated: true
        }
      }));
    } catch (err) {
      // Local Heuristic Fallback
      console.warn('Speaking AI fallback to heuristic:', err);
      const wordCount = text.split(/\s+/).length;
      let matchedKeywords = 0;
      prompt.keyCollocations.forEach((kw) => {
        if (text.toLowerCase().includes(kw.toLowerCase())) matchedKeywords++;
      });

      let localScore = 50;
      if (wordCount >= 12) localScore += 20;
      else if (wordCount >= 7) localScore += 10;
      localScore += Math.min(30, matchedKeywords * 6);

      const score = Math.min(95, Math.max(35, localScore));

      setSpeakingEvaluations((prev) => ({
        ...prev,
        [prompt.id]: {
          score,
          feedback: `Phản hồi có độ dài ${wordCount} từ và kết hợp tốt các từ khóa tình huống. Hãy tiếp tục phát triển câu phản xạ dài và liên kết chặt chẽ hơn.`,
          highBandSample: prompt.sampleB2,
          isAiEvaluated: false
        }
      }));
    } finally {
      setEvaluatingSpeakingId(null);
    }
  };

  // ----------------------------------------------------
  // TOTAL QUESTIONS & PROGRESSION
  // ----------------------------------------------------
  // Total 18 questions: 5 Vocab + 5 Grammar + 3 Listening + 3 Reading + 2 Speaking
  const pillarsList: ('vocab' | 'grammar' | 'listening' | 'reading' | 'speaking')[] = [
    'vocab',
    'grammar',
    'listening',
    'reading',
    'speaking'
  ];

  const getPillarCount = (p: typeof currentPillar) => {
    switch (p) {
      case 'vocab':
        return VOCABULARY_QUESTIONS.length;
      case 'grammar':
        return GRAMMAR_QUESTIONS.length;
      case 'listening':
        return LISTENING_QUESTIONS.length;
      case 'reading':
        return READING_PASSAGE.questions.length;
      case 'speaking':
        return SPEAKING_PROMPTS.length;
    }
  };

  const getPillarLabel = (p: typeof currentPillar) => {
    switch (p) {
      case 'vocab':
        return 'Vocabulary (Từ vựng)';
      case 'grammar':
        return 'Grammar (Ngữ pháp)';
      case 'listening':
        return 'Listening (Nghe hiểu)';
      case 'reading':
        return 'Reading (Đọc suy luận)';
      case 'speaking':
        return 'Speaking Reflex (Phản xạ nói)';
    }
  };

  const getPillarIcon = (p: typeof currentPillar) => {
    switch (p) {
      case 'vocab':
        return BookOpen;
      case 'grammar':
        return Brain;
      case 'listening':
        return Headphones;
      case 'reading':
        return FileText;
      case 'speaking':
        return Mic;
    }
  };

  // Calculate current overall question index for the 1-18 progress bar
  const calculateOverallProgressIndex = () => {
    let offset = 0;
    if (currentPillar === 'grammar') offset = 5;
    else if (currentPillar === 'listening') offset = 10;
    else if (currentPillar === 'reading') offset = 13;
    else if (currentPillar === 'speaking') offset = 16;
    return offset + currentIndexInPillar + 1;
  };

  // Navigate to Next question
  const handleNextQuestion = () => {
    const currentMax = getPillarCount(currentPillar);
    if (currentIndexInPillar < currentMax - 1) {
      setCurrentIndexInPillar(currentIndexInPillar + 1);
    } else {
      // Move to next pillar
      const currentPillarIdx = pillarsList.indexOf(currentPillar);
      if (currentPillarIdx < pillarsList.length - 1) {
        setCurrentPillar(pillarsList[currentPillarIdx + 1]);
        setCurrentIndexInPillar(0);
      } else {
        // Last question reached
        handleFinishTest();
      }
    }
  };

  // Navigate to Prev question
  const handlePrevQuestion = () => {
    if (currentIndexInPillar > 0) {
      setCurrentIndexInPillar(currentIndexInPillar - 1);
    } else {
      const currentPillarIdx = pillarsList.indexOf(currentPillar);
      if (currentPillarIdx > 0) {
        const prevPillar = pillarsList[currentPillarIdx - 1];
        setCurrentPillar(prevPillar);
        setCurrentIndexInPillar(getPillarCount(prevPillar) - 1);
      }
    }
  };

  // ----------------------------------------------------
  // FINISH & DIAGNOSE RESULT CALCULATION
  // ----------------------------------------------------
  const handleFinishTest = () => {
    setTimerRunning(false);
    setPhase('diagnosing');

    // Simulate diagnostic AI crunching for 1.8s
    setTimeout(() => {
      // 1. Vocabulary Score
      let vocabCorrect = 0;
      VOCABULARY_QUESTIONS.forEach((q) => {
        if (mcAnswers[q.id] === q.correctAnswer) vocabCorrect++;
      });
      const vocabScore = Math.round((vocabCorrect / VOCABULARY_QUESTIONS.length) * 100);

      // 2. Grammar Score
      let gramCorrect = 0;
      GRAMMAR_QUESTIONS.forEach((q) => {
        if (mcAnswers[q.id] === q.correctAnswer) gramCorrect++;
      });
      const gramScore = Math.round((gramCorrect / GRAMMAR_QUESTIONS.length) * 100);

      // 3. Listening Score
      let listCorrect = 0;
      LISTENING_QUESTIONS.forEach((q) => {
        if (mcAnswers[q.id] === q.correctAnswer) listCorrect++;
      });
      const listScore = Math.round((listCorrect / LISTENING_QUESTIONS.length) * 100);

      // 4. Reading Score
      let readCorrect = 0;
      READING_PASSAGE.questions.forEach((q) => {
        if (mcAnswers[q.id] === q.correctAnswer) readCorrect++;
      });
      const readScore = Math.round((readCorrect / READING_PASSAGE.questions.length) * 100);

      // 5. Speaking Score
      let spkScoresTotal = 0;
      SPEAKING_PROMPTS.forEach((p) => {
        const evalItem = speakingEvaluations[p.id];
        if (evalItem) {
          spkScoresTotal += evalItem.score;
        } else {
          // If not evaluated yet, compute on answer length
          const ans = speakingAnswers[p.id]?.trim() || '';
          if (ans.length > 20) spkScoresTotal += 65;
          else if (ans.length > 5) spkScoresTotal += 40;
          else spkScoresTotal += 20;
        }
      });
      const spkScore = Math.round(spkScoresTotal / SPEAKING_PROMPTS.length);

      const skillScores: SkillScores = {
        vocabulary: vocabScore,
        grammar: gramScore,
        listening: listScore,
        reading: readScore,
        speaking: spkScore
      };

      const overallScore = Math.round(
        (vocabScore + gramScore + listScore + readScore + spkScore) / 5
      );

      // Determine CEFR level
      let cefrLevel: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' = 'A1';
      if (overallScore >= 85) cefrLevel = 'C1';
      else if (overallScore >= 70) cefrLevel = 'B2';
      else if (overallScore >= 55) cefrLevel = 'B1';
      else if (overallScore >= 40) cefrLevel = 'A2';
      else cefrLevel = 'A1';

      // Determine Strengths & Weaknesses
      const strengths: string[] = [];
      const weaknesses: string[] = [];

      const skillPairs = [
        { name: 'Vocabulary', score: vocabScore, strong: 'Vốn từ vựng nền tảng tốt, hiểu đúng ngữ cảnh collocation', weak: 'Vốn từ chủ động còn hạn chế, dễ nhầm lẫn các từ đồng nghĩa cao cấp' },
        { name: 'Grammar', score: gramScore, strong: 'Nắm vững các cấu trúc ngữ pháp then chốt (thì, mệnh đề, câu điều kiện)', weak: 'Cần củng cố cấu trúc đảo ngữ, thể giả định và câu phức nâng cao' },
        { name: 'Listening', score: listScore, strong: 'Khả năng nắm bắt ý chính và thông tin chi tiết qua âm thanh tốt', weak: 'Chưa bắt kịp tốc độ nói tự nhiên và các đoạn hội thoại có nhiều thông tin gây nhiễu' },
        { name: 'Reading', score: readScore, strong: 'Kỹ năng đọc lướt (skimming) và suy luận ngữ cảnh học thuật chuẩn xác', weak: 'Còn gặp khó khăn trong việc suy luận ẩn ý tác giả và bẫy từ vựng học thuật' },
        { name: 'Speaking', score: spkScore, strong: 'Phản xạ giao tiếp nhạy bén, biết sử dụng ngôn từ lịch thiệp phù hợp tình huống', weak: 'Cần nâng cấp từ vựng chủ động khi nói và kéo dài câu phản xạ mạch lạc hơn' }
      ];

      // Sort by score
      const sorted = [...skillPairs].sort((a, b) => b.score - a.score);

      // Top 2 as strengths
      strengths.push(sorted[0].strong);
      if (sorted[1].score >= 50) {
        strengths.push(sorted[1].strong);
      } else {
        strengths.push('Có tinh thần học tập chủ động và tiềm năng bứt phá nhanh chóng với lộ trình thích ứng.');
      }

      // Bottom 2 as weaknesses
      weaknesses.push(sorted[sorted.length - 1].weak);
      weaknesses.push(sorted[sorted.length - 2].weak);

      // Recommended daily goal based on level
      let suggestedGoal = 15;
      if (cefrLevel === 'A1' || cefrLevel === 'A2') suggestedGoal = 20;
      else if (cefrLevel === 'B1') suggestedGoal = 20;
      else suggestedGoal = 15;
      setSelectedDailyGoal(suggestedGoal);

      const result: PlacementResult = {
        cefrLevel,
        overallScore,
        skillScores,
        strengths,
        weaknesses,
        suggestedDailyGoal: suggestedGoal,
        completedAt: Date.now()
      };

      setCalculatedResult(result);
      setPhase('result');

      // Trigger Confetti effect
      setTimeout(() => {
        triggerCanvasConfetti();
      }, 300);
    }, 1800);
  };

  // Confetti helper
  const triggerCanvasConfetti = () => {
    const canvas = canvasRef.current;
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

    const colors = ['#6366f1', '#8b5cf6', '#10b981', '#38bdf8', '#f59e0b', '#ec4899'];

    for (let i = 0; i < 90; i++) {
      particles.push({
        x: canvas.width / 2 + (Math.random() - 0.5) * 200,
        y: canvas.height * 0.35,
        vx: (Math.random() - 0.5) * 12,
        vy: (Math.random() - 0.7) * 14,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: Math.random() * 8 + 4,
        alpha: 1
      });
    }

    let animationId: number;
    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.28; // gravity
        p.alpha -= 0.012;

        if (p.alpha > 0) {
          alive = true;
          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      });

      if (alive) {
        animationId = requestAnimationFrame(render);
      }
    };
    render();
  };

  // Start the test
  const handleStartTest = () => {
    setPhase('test');
    setTimeLeft(720);
    setTimerRunning(true);
    setCurrentPillar('vocab');
    setCurrentIndexInPillar(0);
  };

  // ----------------------------------------------------
  // RADAR CHART SVG GENERATOR (5 SKILLS)
  // ----------------------------------------------------
  const renderRadarChart = (scores: SkillScores) => {
    const size = 300;
    const center = size / 2;
    const radius = 105;

    // 5 axes: Vocabulary, Grammar, Listening, Reading, Speaking
    const axes = [
      { key: 'vocabulary' as const, label: 'Vocabulary', score: scores.vocabulary, icon: BookOpen },
      { key: 'grammar' as const, label: 'Grammar', score: scores.grammar, icon: Brain },
      { key: 'listening' as const, label: 'Listening', score: scores.listening, icon: Headphones },
      { key: 'reading' as const, label: 'Reading', score: scores.reading, icon: FileText },
      { key: 'speaking' as const, label: 'Speaking', score: scores.speaking, icon: Mic }
    ];

    const numAxes = axes.length;
    const angleStep = (Math.PI * 2) / numAxes;

    // Function to calculate (x, y) for an axis at given percentage (0 to 1)
    const getCoordinates = (index: number, pct: number) => {
      const angle = index * angleStep - Math.PI / 2;
      const x = center + radius * pct * Math.cos(angle);
      const y = center + radius * pct * Math.sin(angle);
      return { x, y };
    };

    // Concentric web polygons for 20%, 40%, 60%, 80%, 100%
    const levels = [0.2, 0.4, 0.6, 0.8, 1.0];

    // Data polygon points
    const dataPoints = axes.map((axis, i) => {
      const pct = Math.max(0.12, Math.min(1.0, axis.score / 100));
      return getCoordinates(i, pct);
    });
    const polygonPath = dataPoints.map((pt) => `${pt.x},${pt.y}`).join(' ');

    return (
      <div className="relative flex flex-col items-center justify-center p-2">
        <svg
          viewBox={`0 0 ${size} ${size}`}
          className="w-full max-w-[320px] h-auto drop-shadow-xl overflow-visible"
        >
          <defs>
            {/* Linear gradient for radar polygon */}
            <linearGradient id="radarGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#818cf8" stopOpacity="0.75" />
              <stop offset="50%" stopColor="#a855f7" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#10b981" stopOpacity="0.75" />
            </linearGradient>
            {/* Glow filter */}
            <filter id="radarGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Background Concentric Polygons */}
          {levels.map((lvl, lIdx) => {
            const pts = axes
              .map((_, i) => {
                const pt = getCoordinates(i, lvl);
                return `${pt.x},${pt.y}`;
              })
              .join(' ');
            return (
              <polygon
                key={`level-${lIdx}`}
                points={pts}
                fill={lIdx % 2 === 0 ? 'rgba(255, 255, 255, 0.03)' : 'rgba(255, 255, 255, 0.06)'}
                stroke="rgba(255, 255, 255, 0.15)"
                strokeWidth="1"
                strokeDasharray={lvl === 1.0 ? 'none' : '3 3'}
              />
            );
          })}

          {/* Axis Radial Lines */}
          {axes.map((_, i) => {
            const edge = getCoordinates(i, 1.0);
            return (
              <line
                key={`axis-${i}`}
                x1={center}
                y1={center}
                x2={edge.x}
                y2={edge.y}
                stroke="rgba(255, 255, 255, 0.2)"
                strokeWidth="1.2"
              />
            );
          })}

          {/* The Data Polygon */}
          <polygon
            points={polygonPath}
            fill="url(#radarGradient)"
            stroke="#34d399"
            strokeWidth="2.5"
            strokeLinejoin="round"
            filter="url(#radarGlow)"
            className="transition-all duration-700 ease-out"
          />

          {/* Data Points (Dots on vertices) */}
          {dataPoints.map((pt, i) => (
            <g key={`dot-${i}`}>
              <circle
                cx={pt.x}
                cy={pt.y}
                r="5"
                fill="#10b981"
                stroke="#ffffff"
                strokeWidth="2"
                className="drop-shadow-md"
              />
              <circle cx={pt.x} cy={pt.y} r="8" fill="#10b981" opacity="0.3" />
            </g>
          ))}

          {/* Axis Labels Around Radar */}
          {axes.map((axis, i) => {
            const labelCoord = getCoordinates(i, 1.25);
            return (
              <g key={`label-${i}`} transform={`translate(${labelCoord.x}, ${labelCoord.y})`}>
                <text
                  x="0"
                  y="0"
                  textAnchor="middle"
                  dominantBaseline="middle"
                  className="fill-slate-200 text-[11px] font-semibold tracking-wide drop-shadow"
                >
                  {axis.label}
                </text>
                <text
                  x="0"
                  y="13"
                  textAnchor="middle"
                  dominantBaseline="middle"
                  className="fill-emerald-400 text-[10px] font-bold"
                >
                  {axis.score}%
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    );
  };

  // ====================================================
  // VIEW: 1. INTRO SCREEN
  // ====================================================
  if (phase === 'intro') {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-center items-center p-4 sm:p-6 relative overflow-hidden">
        {/* Subtle Ambient Background Orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-600/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl w-full bg-slate-900/80 backdrop-blur-xl border border-white/10 shadow-2xl rounded-3xl p-6 sm:p-10 flex flex-col">
          {/* Header Bar */}
          <div className="flex items-center justify-between pb-6 border-b border-white/10">
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors py-1.5 px-3 rounded-lg hover:bg-white/5"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Quay lại trang chính</span>
            </button>
            <div className="flex items-center gap-2 bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-xs font-semibold px-3 py-1.5 rounded-full">
              <Sparkles className="w-3.5 h-3.5" />
              <span>AI English Diagnostic Engine</span>
            </div>
          </div>

          {/* Hero Content */}
          <div className="text-center mt-6 mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-emerald-500 shadow-lg shadow-indigo-500/20 mb-4">
              <Compass className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-indigo-100 to-emerald-300">
              Kiểm Tra Năng Lực Đầu Vào 10 Phút
            </h1>
            <p className="text-slate-300 text-sm sm:text-base mt-2 max-w-xl mx-auto">
              Đánh giá toàn diện 5 trụ cột năng lực tiếng Anh theo chuẩn CEFR (A1 - C1). AI phân tích chính xác điểm mạnh, điểm yếu và thiết lập lộ trình học cá nhân hóa cho bạn.
            </p>
          </div>

          {/* 5 Pillars Summary Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 mb-8">
            {[
              {
                title: 'Từ vựng',
                desc: '5 câu (A2-C1)',
                icon: BookOpen,
                color: 'from-blue-500 to-indigo-600'
              },
              {
                title: 'Ngữ pháp',
                desc: '5 câu cốt lõi',
                icon: Brain,
                color: 'from-indigo-500 to-violet-600'
              },
              {
                title: 'Nghe hiểu',
                desc: '3 bài audio',
                icon: Headphones,
                color: 'from-violet-500 to-fuchsia-600'
              },
              {
                title: 'Đọc hiểu',
                desc: '3 câu suy luận',
                icon: FileText,
                color: 'from-emerald-500 to-teal-600'
              },
              {
                title: 'Phản xạ nói',
                desc: '2 tình huống AI',
                icon: Mic,
                color: 'from-amber-500 to-emerald-500'
              }
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-white/5 border border-white/10 rounded-2xl p-3.5 flex flex-col items-center text-center transition-all hover:border-white/20 hover:bg-white/[0.08]"
              >
                <div
                  className={`w-9 h-9 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center text-white mb-2 shadow-sm`}
                >
                  <item.icon className="w-4 h-4" />
                </div>
                <span className="font-semibold text-xs text-white">{item.title}</span>
                <span className="text-[11px] text-slate-400 mt-0.5">{item.desc}</span>
              </div>
            ))}
          </div>

          {/* Test Guidelines */}
          <div className="bg-indigo-950/40 border border-indigo-500/20 rounded-2xl p-4 sm:p-5 mb-8">
            <h3 className="text-xs font-bold text-indigo-300 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" /> Quy định làm bài
            </h3>
            <ul className="text-xs sm:text-sm text-slate-300 space-y-2">
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>
                  Thời lượng tối đa <strong>12 phút</strong> (bộ đếm đếm ngược sẽ tự động lưu khi hết giờ).
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>
                  Không sử dụng từ điển để nhận kết quả chẩn đoán chính xác nhất với năng lực thực tế.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>
                  Phần Speaking hỗ trợ cả <strong>nói qua micro</strong> hoặc <strong>gõ trực tiếp</strong> câu phản xạ.
                </span>
              </li>
            </ul>
          </div>

          {/* Action CTA */}
          <button
            onClick={handleStartTest}
            className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-indigo-500 via-purple-600 to-emerald-500 hover:from-indigo-600 hover:via-purple-700 hover:to-emerald-600 text-white font-bold text-base shadow-xl shadow-indigo-500/25 flex items-center justify-center gap-2 transition-all transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
          >
            <span>Bắt đầu bài kiểm tra ngay</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    );
  }

  // ====================================================
  // VIEW: 2. DIAGNOSING TRANSITION SCREEN
  // ====================================================
  if (phase === 'diagnosing') {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-center items-center p-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md w-full bg-slate-900/80 border border-white/10 p-8 rounded-3xl shadow-2xl backdrop-blur-xl"
        >
          <div className="relative w-20 h-20 mx-auto mb-6">
            <div className="absolute inset-0 rounded-full border-4 border-indigo-500/30 border-t-emerald-400 animate-spin" />
            <div className="absolute inset-2 rounded-full border-4 border-purple-500/20 border-b-indigo-400 animate-spin [animation-duration:2s]" />
            <div className="absolute inset-0 flex items-center justify-center">
              <Brain className="w-7 h-7 text-indigo-300 animate-pulse" />
            </div>
          </div>
          <h2 className="text-xl font-bold text-white mb-2">Đang phân tích hồ sơ năng lực...</h2>
          <p className="text-xs text-slate-400">
            Hệ thống AI đang đối chiếu dữ liệu với khung tham chiếu chuẩn CEFR, tính điểm mạng nhện 5 kỹ năng và tổng hợp danh sách điểm yếu cần cải thiện.
          </p>
        </motion.div>
      </div>
    );
  }

  // ====================================================
  // VIEW: 3. RESULT & DIAGNOSIS SCREEN
  // ====================================================
  if (phase === 'result' && calculatedResult) {
    const { cefrLevel, overallScore, skillScores, strengths, weaknesses } = calculatedResult;

    // CEFR Level Information Map
    const cefrInfoMap: Record<
      string,
      { title: string; color: string; badgeBg: string; description: string }
    > = {
      A1: {
        title: 'Beginner (Căn bản)',
        color: 'text-amber-400',
        badgeBg: 'from-amber-600 to-orange-700',
        description: 'Bạn đã có bước khởi đầu tốt. Cần bổ sung vốn từ vựng nền tảng và phản xạ mẫu câu thông dụng hàng ngày.'
      },
      A2: {
        title: 'Elementary (Sơ cấp)',
        color: 'text-amber-300',
        badgeBg: 'from-yellow-600 to-amber-700',
        description: 'Hiểu các tình huống sinh hoạt cơ bản. Cần mở rộng câu ghép, ngữ pháp liên kết và luyện phát âm có ngữ điệu.'
      },
      B1: {
        title: 'Intermediate (Trung cấp)',
        color: 'text-emerald-400',
        badgeBg: 'from-emerald-600 to-teal-700',
        description: 'Có thể giao tiếp độc lập khi đi lại, làm việc và học tập. Cần tăng tốc độ phản xạ và loại bỏ các lỗi ngữ pháp thì nâng cao.'
      },
      B2: {
        title: 'Upper-Intermediate (Trung cao cấp)',
        color: 'text-blue-400',
        badgeBg: 'from-indigo-600 to-blue-700',
        description: 'Vận hành độc lập, tự tin giao tiếp học thuật và chuyên môn. Tiếp tục mở rộng collocations phong phú để vươn tới C1.'
      },
      C1: {
        title: 'Advanced (Cao cấp)',
        color: 'text-purple-300',
        badgeBg: 'from-purple-600 to-fuchsia-700',
        description: 'Thành thạo linh hoạt trong mọi bối cảnh học thuật và thương mại quốc tế. Khả năng lập luận hùng biện sâu sắc.'
      }
    };

    const cefrMeta = cefrInfoMap[cefrLevel] || cefrInfoMap.B1;

    const handleSaveAndProceed = () => {
      onComplete({
        ...calculatedResult,
        suggestedDailyGoal: selectedDailyGoal
      });
    };

    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 relative overflow-x-hidden">
        {/* Confetti canvas */}
        <canvas
          ref={canvasRef}
          className="fixed inset-0 pointer-events-none z-50 w-full h-full"
        />

        {/* Ambient Lights */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 left-10 w-96 h-96 bg-emerald-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-4xl mx-auto space-y-6 relative z-10">
          {/* Header Bar */}
          <div className="flex items-center justify-between">
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-xs font-medium text-slate-400 hover:text-white transition-colors bg-white/5 py-2 px-3.5 rounded-xl border border-white/10"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Quay lại</span>
            </button>
            <div className="flex items-center gap-2 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-semibold px-3 py-1.5 rounded-full">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>Đã hoàn thành chẩn đoán đầu vào</span>
            </div>
          </div>

          {/* Top Banner: Score & CEFR Level */}
          <div className="bg-gradient-to-r from-slate-900 via-indigo-950/70 to-slate-900 border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-5">
                {/* CEFR Badge */}
                <div
                  className={`w-24 h-24 rounded-2xl bg-gradient-to-tr ${cefrMeta.badgeBg} flex flex-col items-center justify-center text-white shadow-xl shadow-indigo-500/20 shrink-0 border border-white/20`}
                >
                  <span className="text-3xl font-black tracking-tight">{cefrLevel}</span>
                  <span className="text-[10px] uppercase font-bold tracking-wider opacity-90 mt-0.5">
                    CEFR Level
                  </span>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs uppercase font-bold tracking-wider text-indigo-400">
                      Kết quả xếp lớp chính thức
                    </span>
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  </div>
                  <h2 className="text-xl sm:text-2xl font-black text-white">{cefrMeta.title}</h2>
                  <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-md">
                    {cefrMeta.description}
                  </p>
                </div>
              </div>

              {/* Overall Score Dial */}
              <div className="flex flex-col items-center justify-center bg-white/5 border border-white/10 rounded-2xl px-6 py-4 shrink-0">
                <span className="text-xs text-slate-400 font-medium">Điểm tổng thể</span>
                <div className="flex items-baseline gap-1 my-0.5">
                  <span className="text-4xl font-black text-emerald-400">{overallScore}</span>
                  <span className="text-slate-400 text-sm font-semibold">/100</span>
                </div>
                <span className="text-[10px] text-slate-400">18 tiêu chí năng lực</span>
              </div>
            </div>
          </div>

          {/* Middle Row: Radar Chart + Skills Breakdown */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* 1. Radar Chart */}
            <div className="bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-xl flex flex-col items-center justify-between">
              <div className="w-full flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <BarChart2 className="w-4 h-4 text-emerald-400" />
                  <h3 className="text-sm font-bold text-white">Biểu đồ mạng nhện 5 kỹ năng</h3>
                </div>
                <span className="text-[11px] text-slate-400">SVG Radar Chart</span>
              </div>

              {renderRadarChart(skillScores)}

              <p className="text-[11px] text-slate-400 text-center mt-3">
                Biểu đồ phản ánh sự cân bằng giữa 5 trụ cột ngôn ngữ theo tiêu chuẩn quốc tế.
              </p>
            </div>

            {/* 2. Skills Score Breakdown Cards */}
            <div className="bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-xl flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Sliders className="w-4 h-4 text-indigo-400" />
                    <h3 className="text-sm font-bold text-white">Chi tiết từng trụ cột năng lực</h3>
                  </div>
                  <span className="text-[11px] text-slate-400">Thang điểm 0 - 100</span>
                </div>

                <div className="space-y-3.5">
                  {[
                    { key: 'vocabulary', label: 'Vocabulary (Từ vựng)', score: skillScores.vocabulary, icon: BookOpen, color: 'bg-blue-500' },
                    { key: 'grammar', label: 'Grammar (Ngữ pháp)', score: skillScores.grammar, icon: Brain, color: 'bg-indigo-500' },
                    { key: 'listening', label: 'Listening (Nghe hiểu)', score: skillScores.listening, icon: Headphones, color: 'bg-purple-500' },
                    { key: 'reading', label: 'Reading (Đọc suy luận)', score: skillScores.reading, icon: FileText, color: 'bg-emerald-500' },
                    { key: 'speaking', label: 'Speaking Reflex (Phản xạ)', score: skillScores.speaking, icon: Mic, color: 'bg-amber-500' }
                  ].map((sk, idx) => (
                    <div key={idx} className="bg-white/5 border border-white/5 rounded-xl p-3">
                      <div className="flex items-center justify-between text-xs mb-1.5">
                        <div className="flex items-center gap-2">
                          <sk.icon className="w-3.5 h-3.5 text-slate-400" />
                          <span className="font-semibold text-slate-200">{sk.label}</span>
                        </div>
                        <span className="font-bold text-emerald-400">{sk.score}%</span>
                      </div>
                      <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${sk.color} transition-all duration-1000 ease-out`}
                          style={{ width: `${sk.score}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Strengths & Weaknesses Detailed Diagnosis */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Điểm mạnh */}
            <div className="bg-slate-900/80 backdrop-blur-xl border border-emerald-500/20 rounded-3xl p-6 shadow-xl">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-7 h-7 rounded-lg bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-bold text-white">Điểm mạnh nổi bật (Strengths)</h3>
              </div>
              <ul className="space-y-3">
                {strengths.map((st, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs text-slate-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                    <span>{st}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Điểm yếu cần cải thiện */}
            <div className="bg-slate-900/80 backdrop-blur-xl border border-amber-500/20 rounded-3xl p-6 shadow-xl">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-7 h-7 rounded-lg bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400">
                  <AlertCircle className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-bold text-white">Điểm yếu cần ưu tiên (Weaknesses)</h3>
              </div>
              <ul className="space-y-3">
                {weaknesses.map((wk, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs text-slate-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                    <span>{wk}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Daily Goal Commitment Selector */}
          <div className="bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Target className="w-4 h-4 text-indigo-400" />
                <h3 className="text-sm font-bold text-white">
                  Thiết lập mục tiêu học hàng ngày (Daily Learning Goal)
                </h3>
              </div>
              <span className="text-[11px] text-slate-400">Micro-learning 10-30 phút</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[10, 15, 20, 30].map((mins) => {
                const isSelected = selectedDailyGoal === mins;
                const isRecommended = calculatedResult.suggestedDailyGoal === mins;

                return (
                  <button
                    key={mins}
                    onClick={() => setSelectedDailyGoal(mins)}
                    className={`relative p-4 rounded-2xl border text-center transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-indigo-600/30 border-indigo-500 shadow-lg shadow-indigo-500/20'
                        : 'bg-white/5 border-white/10 hover:border-white/20 hover:bg-white/[0.08]'
                    }`}
                  >
                    {isRecommended && (
                      <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-emerald-500 text-slate-950 text-[9px] font-black uppercase px-2 py-0.5 rounded-full shadow">
                        Khuyến nghị
                      </span>
                    )}
                    <div className="text-xl font-black text-white">{mins} phút</div>
                    <div className="text-[11px] text-slate-400 mt-1">mỗi ngày</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Review Answers Toggle */}
          <div className="flex justify-center">
            <button
              onClick={() => setShowReviewDetail(!showReviewDetail)}
              className="text-xs text-indigo-300 hover:text-white flex items-center gap-1.5 py-2 px-4 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-colors cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>{showReviewDetail ? 'Ẩn chi tiết đáp án' : 'Xem lại đáp án & Giải thích chi tiết'}</span>
            </button>
          </div>

          {/* Accordion / Drawer for Answers Review */}
          <AnimatePresence>
            {showReviewDetail && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="bg-slate-900 border border-white/10 rounded-3xl p-6 space-y-6 overflow-hidden"
              >
                <h4 className="text-sm font-bold text-white flex items-center gap-2">
                  <FileText className="w-4 h-4 text-emerald-400" />
                  <span>Chi tiết câu hỏi & Lời giải bài làm</span>
                </h4>

                {/* 1. Vocabulary Review */}
                <div className="space-y-3">
                  <h5 className="text-xs font-bold text-indigo-300 uppercase tracking-wider">
                    I. Phần Từ vựng (Vocabulary)
                  </h5>
                  {VOCABULARY_QUESTIONS.map((q, idx) => {
                    const userAns = mcAnswers[q.id];
                    const isCorrect = userAns === q.correctAnswer;
                    return (
                      <div
                        key={q.id}
                        className={`p-3.5 rounded-xl border text-xs ${
                          isCorrect
                            ? 'bg-emerald-950/20 border-emerald-500/30'
                            : 'bg-red-950/20 border-red-500/30'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-semibold text-slate-200">
                            Câu {idx + 1}: {q.question}
                          </span>
                          {isCorrect ? (
                            <span className="text-emerald-400 font-bold flex items-center gap-1">
                              <CheckCircle2 className="w-3.5 h-3.5" /> Đúng
                            </span>
                          ) : (
                            <span className="text-rose-400 font-bold flex items-center gap-1">
                              <XCircle className="w-3.5 h-3.5" /> Sai
                            </span>
                          )}
                        </div>
                        <p className="text-slate-400 mt-1">
                          Đáp án đúng:{' '}
                          <strong className="text-emerald-300">{q.options[q.correctAnswer]}</strong>
                          {userAns !== undefined && userAns !== q.correctAnswer && (
                            <>
                              {' '}
                              | Bạn chọn:{' '}
                              <span className="text-rose-300 line-through">
                                {q.options[userAns]}
                              </span>
                            </>
                          )}
                        </p>
                        <p className="text-[11px] text-slate-400 italic mt-1">{q.explanation}</p>
                      </div>
                    );
                  })}
                </div>

                {/* 2. Grammar Review */}
                <div className="space-y-3">
                  <h5 className="text-xs font-bold text-indigo-300 uppercase tracking-wider">
                    II. Phần Ngữ pháp (Grammar)
                  </h5>
                  {GRAMMAR_QUESTIONS.map((q, idx) => {
                    const userAns = mcAnswers[q.id];
                    const isCorrect = userAns === q.correctAnswer;
                    return (
                      <div
                        key={q.id}
                        className={`p-3.5 rounded-xl border text-xs ${
                          isCorrect
                            ? 'bg-emerald-950/20 border-emerald-500/30'
                            : 'bg-red-950/20 border-red-500/30'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-semibold text-slate-200">
                            Câu {idx + 1}: {q.question}
                          </span>
                          {isCorrect ? (
                            <span className="text-emerald-400 font-bold flex items-center gap-1">
                              <CheckCircle2 className="w-3.5 h-3.5" /> Đúng
                            </span>
                          ) : (
                            <span className="text-rose-400 font-bold flex items-center gap-1">
                              <XCircle className="w-3.5 h-3.5" /> Sai
                            </span>
                          )}
                        </div>
                        <p className="text-slate-400 mt-1">
                          Đáp án đúng:{' '}
                          <strong className="text-emerald-300">{q.options[q.correctAnswer]}</strong>
                        </p>
                        <p className="text-[11px] text-slate-400 italic mt-1">{q.explanation}</p>
                      </div>
                    );
                  })}
                </div>

                {/* 3. Speaking Reflex Review */}
                <div className="space-y-3">
                  <h5 className="text-xs font-bold text-indigo-300 uppercase tracking-wider">
                    III. Phần Phản xạ nói (Speaking Reflex)
                  </h5>
                  {SPEAKING_PROMPTS.map((p, idx) => {
                    const evalItem = speakingEvaluations[p.id];
                    const rawAns = speakingAnswers[p.id] || '(Chưa có câu trả lời)';
                    return (
                      <div key={p.id} className="p-3.5 rounded-xl border border-white/10 bg-white/5 text-xs">
                        <span className="font-semibold text-white">
                          Tình huống {idx + 1}: {p.scenarioTitle}
                        </span>
                        <p className="text-slate-300 mt-1">
                          Câu của bạn: <em className="text-indigo-200">"{rawAns}"</em>
                        </p>
                        {evalItem && (
                          <div className="mt-2 bg-indigo-950/40 p-2.5 rounded-lg border border-indigo-500/20">
                            <div className="flex items-center justify-between text-indigo-300 font-bold mb-1">
                              <span>Điểm phản xạ: {evalItem.score}/100</span>
                              <span>{evalItem.isAiEvaluated ? 'AI Verified' : 'Standard'}</span>
                            </div>
                            <p className="text-[11px] text-slate-300">{evalItem.feedback}</p>
                            <div className="mt-1.5 pt-1.5 border-t border-indigo-500/20 text-[11px]">
                              <span className="text-emerald-400 font-semibold">Mẫu chuẩn B2/C1: </span>
                              <span className="text-slate-300">{evalItem.highBandSample}</span>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Action CTAs */}
          <div className="pt-4 flex flex-col sm:flex-row gap-4 items-center justify-between">
            <button
              onClick={handleStartTest}
              className="w-full sm:w-auto py-3.5 px-6 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white font-semibold text-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Làm lại bài kiểm tra</span>
            </button>

            <button
              onClick={handleSaveAndProceed}
              className="w-full sm:w-auto flex-1 py-4 px-8 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-600 to-indigo-600 hover:from-emerald-600 hover:via-teal-700 hover:to-indigo-700 text-white font-bold text-base shadow-xl shadow-emerald-500/25 flex items-center justify-center gap-2 transition-all transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
            >
              <span>Bắt đầu lộ trình học cá nhân hóa</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ====================================================
  // VIEW: 4. MAIN TEST INTERACTION (TESTING IN PROGRESS)
  // ====================================================
  const overallQuestionNumber = calculateOverallProgressIndex();
  const totalQuestions = 18;
  const progressPct = Math.round((overallQuestionNumber / totalQuestions) * 100);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between p-4 sm:p-6 relative">
      {/* Top Header Bar */}
      <header className="max-w-4xl w-full mx-auto flex items-center justify-between pb-4 border-b border-white/10">
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              if (confirm('Bạn có chắc muốn thoát bài kiểm tra? Kết quả hiện tại sẽ không được lưu.')) {
                onBack();
              }
            }}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase font-bold tracking-wider text-indigo-400">
                Placement Test
              </span>
              <span className="text-slate-500">•</span>
              <span className="text-xs text-slate-300 font-medium">
                {getPillarLabel(currentPillar)}
              </span>
            </div>
            <span className="text-[11px] text-slate-400">
              Câu {overallQuestionNumber} / {totalQuestions}
            </span>
          </div>
        </div>

        {/* Countdown Timer Display */}
        <div
          className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-bold ${
            timeLeft <= 120
              ? 'bg-rose-500/20 border-rose-500/40 text-rose-300 animate-pulse'
              : 'bg-indigo-500/20 border-indigo-500/30 text-indigo-300'
          }`}
        >
          <Clock className="w-3.5 h-3.5" />
          <span>{formatTime(timeLeft)}</span>
        </div>
      </header>

      {/* Progress Bar */}
      <div className="max-w-4xl w-full mx-auto mt-3">
        <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden border border-white/5">
          <div
            className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-400 transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Main Question Body */}
      <main className="max-w-4xl w-full mx-auto my-auto py-6">
        <AnimatePresence mode="wait">
          {/* 1. VOCABULARY PILLAR */}
          {currentPillar === 'vocab' && (
            <motion.div
              key={`vocab-${currentIndexInPillar}`}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6"
            >
              {(() => {
                const q = VOCABULARY_QUESTIONS[currentIndexInPillar];
                const selectedOpt = mcAnswers[q.id];

                return (
                  <>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 bg-blue-500/20 text-blue-300 border border-blue-500/30 text-xs font-bold px-3 py-1 rounded-full">
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>Vocabulary • Level {q.level}</span>
                      </div>
                      {q.tag && <span className="text-xs text-slate-400">{q.tag}</span>}
                    </div>

                    <div className="py-2">
                      <h3 className="text-base sm:text-lg font-bold text-white leading-relaxed">
                        {q.question}
                      </h3>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {q.options.map((opt, optIdx) => {
                        const isChosen = selectedOpt === optIdx;
                        return (
                          <button
                            key={optIdx}
                            onClick={() => {
                              setMcAnswers((prev) => ({ ...prev, [q.id]: optIdx }));
                            }}
                            className={`p-4 rounded-2xl border text-left font-medium text-sm transition-all flex items-center justify-between cursor-pointer ${
                              isChosen
                                ? 'bg-indigo-600/30 border-indigo-500 text-white shadow-lg shadow-indigo-500/20'
                                : 'bg-white/5 border-white/10 text-slate-300 hover:border-white/20 hover:bg-white/[0.08]'
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <span
                                className={`w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold ${
                                  isChosen
                                    ? 'bg-indigo-500 text-white'
                                    : 'bg-white/10 text-slate-400'
                                }`}
                              >
                                {String.fromCharCode(65 + optIdx)}
                              </span>
                              <span>{opt}</span>
                            </div>
                            {isChosen && <Check className="w-4 h-4 text-emerald-400" />}
                          </button>
                        );
                      })}
                    </div>
                  </>
                );
              })()}
            </motion.div>
          )}

          {/* 2. GRAMMAR PILLAR */}
          {currentPillar === 'grammar' && (
            <motion.div
              key={`grammar-${currentIndexInPillar}`}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6"
            >
              {(() => {
                const q = GRAMMAR_QUESTIONS[currentIndexInPillar];
                const selectedOpt = mcAnswers[q.id];

                return (
                  <>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-xs font-bold px-3 py-1 rounded-full">
                        <Brain className="w-3.5 h-3.5" />
                        <span>Grammar Focus • {q.tag}</span>
                      </div>
                      <span className="text-xs text-slate-400">Level {q.level}</span>
                    </div>

                    <div className="py-2">
                      <h3 className="text-base sm:text-lg font-bold text-white leading-relaxed">
                        {q.question}
                      </h3>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {q.options.map((opt, optIdx) => {
                        const isChosen = selectedOpt === optIdx;
                        return (
                          <button
                            key={optIdx}
                            onClick={() => {
                              setMcAnswers((prev) => ({ ...prev, [q.id]: optIdx }));
                            }}
                            className={`p-4 rounded-2xl border text-left font-medium text-sm transition-all flex items-center justify-between cursor-pointer ${
                              isChosen
                                ? 'bg-indigo-600/30 border-indigo-500 text-white shadow-lg shadow-indigo-500/20'
                                : 'bg-white/5 border-white/10 text-slate-300 hover:border-white/20 hover:bg-white/[0.08]'
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <span
                                className={`w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold ${
                                  isChosen
                                    ? 'bg-indigo-500 text-white'
                                    : 'bg-white/10 text-slate-400'
                                }`}
                              >
                                {String.fromCharCode(65 + optIdx)}
                              </span>
                              <span>{opt}</span>
                            </div>
                            {isChosen && <Check className="w-4 h-4 text-emerald-400" />}
                          </button>
                        );
                      })}
                    </div>
                  </>
                );
              })()}
            </motion.div>
          )}

          {/* 3. LISTENING PILLAR */}
          {currentPillar === 'listening' && (
            <motion.div
              key={`listening-${currentIndexInPillar}`}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6"
            >
              {(() => {
                const item = LISTENING_QUESTIONS[currentIndexInPillar];
                const selectedOpt = mcAnswers[item.id];
                const isPlaying = isPlayingAudio && activeAudioId === item.id;

                return (
                  <>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 bg-purple-500/20 text-purple-300 border border-purple-500/30 text-xs font-bold px-3 py-1 rounded-full">
                        <Headphones className="w-3.5 h-3.5" />
                        <span>Listening • {item.title}</span>
                      </div>
                      <span className="text-xs text-slate-400">{item.situation}</span>
                    </div>

                    {/* Audio Player Card with Visual Equalizer */}
                    <div className="bg-gradient-to-r from-purple-950/40 via-indigo-950/50 to-slate-900 border border-purple-500/20 rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
                      <div className="flex items-center gap-4 w-full sm:w-auto">
                        <button
                          onClick={() => handlePlayAudio(item.id, item.audioText)}
                          className={`w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-lg transition-all shrink-0 cursor-pointer ${
                            isPlaying
                              ? 'bg-rose-600 hover:bg-rose-700 shadow-rose-600/30 animate-pulse'
                              : 'bg-purple-600 hover:bg-purple-700 shadow-purple-600/30'
                          }`}
                        >
                          {isPlaying ? (
                            <Pause className="w-6 h-6" />
                          ) : (
                            <Play className="w-6 h-6 ml-0.5" />
                          )}
                        </button>
                        <div>
                          <div className="text-sm font-bold text-white">
                            {isPlaying ? 'Đang phát âm thanh...' : 'Nhấn nút để nghe audio'}
                          </div>
                          <p className="text-xs text-slate-400 mt-0.5">
                            Phát âm chuẩn tiếng Anh bản ngữ (US Accent)
                          </p>
                        </div>
                      </div>

                      {/* Equalizer animation */}
                      <div className="flex items-center gap-1.5 h-8">
                        {[12, 24, 18, 30, 16, 26, 14].map((h, i) => (
                          <div
                            key={i}
                            className={`w-1.5 rounded-full transition-all duration-300 ${
                              isPlaying ? 'bg-purple-400 animate-bounce' : 'bg-slate-700'
                            }`}
                            style={{
                              height: isPlaying ? `${h}px` : '6px',
                              animationDelay: `${i * 120}ms`
                            }}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Question */}
                    <div className="pt-2">
                      <h4 className="text-base sm:text-lg font-bold text-white leading-relaxed">
                        {item.question}
                      </h4>
                    </div>

                    {/* Options */}
                    <div className="grid grid-cols-1 gap-2.5">
                      {item.options.map((opt, optIdx) => {
                        const isChosen = selectedOpt === optIdx;
                        return (
                          <button
                            key={optIdx}
                            onClick={() => {
                              setMcAnswers((prev) => ({ ...prev, [item.id]: optIdx }));
                            }}
                            className={`p-4 rounded-2xl border text-left font-medium text-sm transition-all flex items-center justify-between cursor-pointer ${
                              isChosen
                                ? 'bg-purple-600/30 border-purple-500 text-white shadow-lg shadow-purple-500/20'
                                : 'bg-white/5 border-white/10 text-slate-300 hover:border-white/20 hover:bg-white/[0.08]'
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <span
                                className={`w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold ${
                                  isChosen
                                    ? 'bg-purple-500 text-white'
                                    : 'bg-white/10 text-slate-400'
                                }`}
                              >
                                {String.fromCharCode(65 + optIdx)}
                              </span>
                              <span>{opt}</span>
                            </div>
                            {isChosen && <Check className="w-4 h-4 text-emerald-400" />}
                          </button>
                        );
                      })}
                    </div>
                  </>
                );
              })()}
            </motion.div>
          )}

          {/* 4. READING PILLAR */}
          {currentPillar === 'reading' && (
            <motion.div
              key={`reading-${currentIndexInPillar}`}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6"
            >
              {(() => {
                const q = READING_PASSAGE.questions[currentIndexInPillar];
                const selectedOpt = mcAnswers[q.id];

                return (
                  <>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold px-3 py-1 rounded-full">
                        <FileText className="w-3.5 h-3.5" />
                        <span>Reading Comprehension</span>
                      </div>
                      <span className="text-xs text-slate-400">
                        Câu {currentIndexInPillar + 1} / {READING_PASSAGE.questions.length}
                      </span>
                    </div>

                    {/* 2-Column or Stacked Passage & Question */}
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                      {/* Left: Passage */}
                      <div className="md:col-span-6 bg-slate-950/60 border border-white/10 rounded-2xl p-4 sm:p-5 max-h-[320px] overflow-y-auto space-y-3">
                        <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
                          {READING_PASSAGE.passageTitle}
                        </h4>
                        <p className="text-xs text-slate-300 leading-relaxed whitespace-pre-line font-serif">
                          {READING_PASSAGE.passageContent}
                        </p>
                      </div>

                      {/* Right: Question & Options */}
                      <div className="md:col-span-6 flex flex-col justify-between space-y-4">
                        <h4 className="text-sm sm:text-base font-bold text-white leading-relaxed">
                          {q.question}
                        </h4>

                        <div className="space-y-2.5">
                          {q.options.map((opt, optIdx) => {
                            const isChosen = selectedOpt === optIdx;
                            return (
                              <button
                                key={optIdx}
                                onClick={() => {
                                  setMcAnswers((prev) => ({ ...prev, [q.id]: optIdx }));
                                }}
                                className={`w-full p-3.5 rounded-xl border text-left font-medium text-xs sm:text-sm transition-all flex items-center justify-between cursor-pointer ${
                                  isChosen
                                    ? 'bg-emerald-600/30 border-emerald-500 text-white shadow-lg shadow-emerald-500/20'
                                    : 'bg-white/5 border-white/10 text-slate-300 hover:border-white/20 hover:bg-white/[0.08]'
                                }`}
                              >
                                <div className="flex items-center gap-2.5">
                                  <span
                                    className={`w-5 h-5 rounded-md flex items-center justify-center text-xs font-bold shrink-0 ${
                                      isChosen
                                        ? 'bg-emerald-500 text-white'
                                        : 'bg-white/10 text-slate-400'
                                    }`}
                                  >
                                    {String.fromCharCode(65 + optIdx)}
                                  </span>
                                  <span>{opt}</span>
                                </div>
                                {isChosen && <Check className="w-4 h-4 text-emerald-400 shrink-0" />}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </>
                );
              })()}
            </motion.div>
          )}

          {/* 5. SPEAKING / SENTENCE REFLEX PILLAR */}
          {currentPillar === 'speaking' && (
            <motion.div
              key={`speaking-${currentIndexInPillar}`}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6"
            >
              {(() => {
                const prompt = SPEAKING_PROMPTS[currentIndexInPillar];
                const currentAnswer = speakingAnswers[prompt.id] || '';
                const evaluation = speakingEvaluations[prompt.id];
                const isEvaluating = evaluatingSpeakingId === prompt.id;

                return (
                  <>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-bold px-3 py-1 rounded-full">
                        <Mic className="w-3.5 h-3.5" />
                        <span>Speaking Reflex • {prompt.scenarioTitle}</span>
                      </div>
                      <span className="text-xs text-slate-400">
                        Tình huống {currentIndexInPillar + 1} / {SPEAKING_PROMPTS.length}
                      </span>
                    </div>

                    {/* Situation Box */}
                    <div className="bg-amber-950/30 border border-amber-500/20 rounded-2xl p-4 sm:p-5 space-y-2">
                      <span className="text-xs font-bold text-amber-300 uppercase tracking-wider">
                        Bối cảnh tình huống:
                      </span>
                      <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-medium">
                        {prompt.situation}
                      </p>
                      <div className="pt-2 border-t border-amber-500/15">
                        <span className="text-xs font-bold text-white">Nhiệm vụ của bạn: </span>
                        <span className="text-xs text-slate-300">{prompt.task}</span>
                      </div>
                    </div>

                    {/* Hints & Suggestions */}
                    <div className="bg-white/5 border border-white/10 rounded-2xl p-4 text-xs space-y-1.5">
                      <span className="font-bold text-indigo-300 flex items-center gap-1.5">
                        <HelpCircle className="w-3.5 h-3.5" /> Gợi ý cấu trúc:
                      </span>
                      {prompt.hints.map((hint, hIdx) => (
                        <p key={hIdx} className="text-slate-300 pl-4 relative before:content-['•'] before:absolute before:left-1 before:text-indigo-400">
                          {hint}
                        </p>
                      ))}
                    </div>

                    {/* Speaking Input Area (Microphone + Textarea) */}
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-400 font-medium">
                          Nói qua micro hoặc gõ trực tiếp câu phản xạ của bạn:
                        </span>
                        <button
                          onClick={() => toggleRecording(prompt.id)}
                          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                            isRecording
                              ? 'bg-rose-500 text-white animate-pulse'
                              : 'bg-white/10 hover:bg-white/20 text-slate-200'
                          }`}
                        >
                          {isRecording ? (
                            <>
                              <MicOff className="w-3.5 h-3.5" />
                              <span>Dừng ghi âm</span>
                            </>
                          ) : (
                            <>
                              <Mic className="w-3.5 h-3.5" />
                              <span>Nói qua Micro</span>
                            </>
                          )}
                        </button>
                      </div>

                      <div className="relative">
                        <textarea
                          rows={3}
                          value={currentAnswer}
                          onChange={(e) =>
                            setSpeakingAnswers((prev) => ({
                              ...prev,
                              [prompt.id]: e.target.value
                            }))
                          }
                          placeholder="Ví dụ: I understand the urgency, but I'm afraid that launching without testing could cause serious bugs..."
                          className="w-full bg-slate-950/60 border border-white/15 focus:border-indigo-500 rounded-2xl p-4 text-sm text-white placeholder-slate-500 outline-none transition-all resize-none"
                        />
                      </div>

                      {/* Evaluate Reflex Button */}
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] text-slate-400">
                          {currentAnswer.split(/\s+/).filter(Boolean).length} từ
                        </span>

                        <button
                          onClick={() => handleEvaluateSpeaking(prompt)}
                          disabled={isEvaluating || !currentAnswer.trim()}
                          className={`flex items-center gap-2 py-2 px-4 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                            isEvaluating || !currentAnswer.trim()
                              ? 'bg-white/5 text-slate-500 cursor-not-allowed'
                              : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-600/30'
                          }`}
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>{isEvaluating ? 'AI đang phân tích...' : 'AI Chấm điểm phản xạ'}</span>
                        </button>
                      </div>

                      {/* Instant AI Evaluation Feedback */}
                      {evaluation && (
                        <div className="mt-4 bg-indigo-950/40 border border-indigo-500/30 rounded-2xl p-4 space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                              <CheckCircle2 className="w-4 h-4" /> Điểm phản xạ: {evaluation.score}/100
                            </span>
                            <span className="text-[10px] text-indigo-300 font-semibold bg-indigo-500/20 px-2 py-0.5 rounded-full">
                              AI Evaluated
                            </span>
                          </div>
                          <p className="text-xs text-slate-200">{evaluation.feedback}</p>
                          <div className="pt-2 border-t border-indigo-500/20 text-xs">
                            <span className="text-indigo-400 font-bold">Mẫu phản xạ nâng cao (B2/C1): </span>
                            <span className="text-slate-300 italic">{evaluation.highBandSample}</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </>
                );
              })()}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Bottom Sticky Control Footer */}
      <footer className="max-w-4xl w-full mx-auto pt-4 border-t border-white/10 flex items-center justify-between">
        <button
          onClick={handlePrevQuestion}
          disabled={currentPillar === 'vocab' && currentIndexInPillar === 0}
          className={`flex items-center gap-2 py-2.5 px-5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            currentPillar === 'vocab' && currentIndexInPillar === 0
              ? 'opacity-30 cursor-not-allowed text-slate-500'
              : 'bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white'
          }`}
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Câu trước</span>
        </button>

        <div className="flex items-center gap-3">
          <button
            onClick={handleNextQuestion}
            className="flex items-center gap-2 py-3 px-6 rounded-xl bg-gradient-to-r from-indigo-500 to-emerald-500 hover:from-indigo-600 hover:to-emerald-600 text-white text-xs font-bold shadow-lg shadow-indigo-500/20 transition-all cursor-pointer"
          >
            <span>
              {currentPillar === 'speaking' && currentIndexInPillar === SPEAKING_PROMPTS.length - 1
                ? 'Nộp bài & Xem kết quả'
                : 'Tiếp theo'}
            </span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </footer>
    </div>
  );
};
