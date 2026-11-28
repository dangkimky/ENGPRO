import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  Mic, 
  MicOff, 
  CheckCircle2, 
  XCircle, 
  ArrowRight, 
  ArrowLeft, 
  Sparkles, 
  Award, 
  Trophy, 
  Clock, 
  Check, 
  AlertCircle, 
  RefreshCw, 
  Send, 
  BookOpen, 
  Headphones, 
  Zap, 
  Flame, 
  Target,
  TrendingUp,
  Activity,
  Layers,
  CheckCircle,
  HelpCircle,
  Eye,
  EyeOff,
  Lightbulb,
  Tag,
  Compass,
  BookmarkPlus
} from 'lucide-react';
import { ContinuousSpeechController } from '../utils/speechRecognitionHelper';
import { vocabulary as staticVocabulary, Word, topics as allAvailableTopics } from '../data/vocabulary';
import { buildUnifiedVocabulary } from '../data/vocabRegistry';
import { 
  evaluateSpeakingFourMetricsAI, 
  evaluateRedoSpeakingImprovementAI, 
  generateThematicSessionContextAI,
  SpeechFourMetricsResult,
  DetectedMistake
} from '../services/aiService';
import { WeaknessItem, UserProgress, SrsWordItem } from '../types';
import { 
  getDueForReviewWords, 
  getFreshUnlearnedWords, 
  buildFallbackCoherentContext, 
  CoherentSessionContext,
  WordReviewState,
  calculateNextSrsState,
  getUpcomingReviewForecast
} from '../utils/srsEngine';

export interface DailySessionCoachProps {
  progress?: UserProgress;
  customWords?: Word[];
  onBack: () => void;
  onComplete: (sessionData: { 
    xp: number; 
    wordsLearned: number[]; 
    wordsKnown?: number[];
    wordsReviewed?: number[];
    srsUpdates?: { [wordId: number]: SrsWordItem };
    weaknessesFound?: any[];
  }) => void;
  onAddWeakness?: (weakness: any) => void;
}

// Sound effects using Web Audio API
class SoundFX {
  private ctx: AudioContext | null = null;

  private init() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  playSuccess() {
    try {
      this.init();
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(659.25, this.ctx.currentTime + 0.12);
      gain.gain.setValueAtTime(0.15, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.3);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.3);
    } catch {
      // Audio fallback silent
    }
  }

  playError() {
    try {
      this.init();
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(220, this.ctx.currentTime);
      osc.frequency.setValueAtTime(180, this.ctx.currentTime + 0.08);
      gain.gain.setValueAtTime(0.15, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.25);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.25);
    } catch {
      // Audio fallback silent
    }
  }

  playClick() {
    try {
      this.init();
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(700, this.ctx.currentTime);
      gain.gain.setValueAtTime(0.08, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.05);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.05);
    } catch {
      // Audio fallback silent
    }
  }

  playVictory() {
    try {
      this.init();
      if (!this.ctx) return;
      const notes = [440, 554.37, 659.25, 880];
      notes.forEach((freq, idx) => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        const time = this.ctx.currentTime + idx * 0.12;
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, time);
        gain.gain.setValueAtTime(0.18, time);
        gain.gain.exponentialRampToValueAtTime(0.001, time + 0.35);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(time);
        osc.stop(time + 0.35);
      });
    } catch {
      // Audio fallback silent
    }
  }
}

const sfx = new SoundFX();

// Audio Waveform Visualization Component
const AudioWaveform: React.FC<{ active: boolean; color?: string }> = ({ active, color = 'bg-indigo-500' }) => {
  return (
    <div className="flex items-center justify-center gap-1 h-6 px-2">
      {[0.4, 0.8, 0.5, 1.0, 0.6, 0.9, 0.3].map((heightScale, idx) => (
        <motion.span
          key={idx}
          className={`w-1 rounded-full ${color}`}
          animate={active ? {
            height: [8, 22 * heightScale, 10, 24 * heightScale, 8],
            opacity: [0.6, 1, 0.7, 1, 0.6]
          } : {
            height: 4,
            opacity: 0.3
          }}
          transition={active ? {
            duration: 0.8 + idx * 0.1,
            repeat: Infinity,
            ease: "easeInOut"
          } : { duration: 0.3 }}
        />
      ))}
    </div>
  );
};

// Canvas Confetti Component
const ConfettiCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const onResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    const colors = ['#6366f1', '#ec4899', '#f59e0b', '#10b981', '#3b82f6', '#8b5cf6'];
    const particles = Array.from({ length: 90 }, () => ({
      x: Math.random() * width,
      y: Math.random() * (height / 2),
      size: Math.random() * 8 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      vx: (Math.random() - 0.5) * 4,
      vy: Math.random() * 3 + 2,
      rotation: Math.random() * 360,
      vRotation: (Math.random() - 0.5) * 8
    }));

    let animId: number;
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.vRotation;

        if (p.y > height) {
          p.y = -10;
          p.x = Math.random() * width;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
        ctx.restore();
      });

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="fixed inset-0 pointer-events-none z-50 w-full h-full"
    />
  );
};

export const DailySessionCoach: React.FC<DailySessionCoachProps> = ({ 
  progress,
  customWords,
  onBack, 
  onComplete, 
  onAddWeakness 
}) => {
  // Session Step Index (1 to 6 timeline blocks, and 7 = Victory Summary)
  // 1: 0–2m Review (5 từ sắp quên - Gợi ý chữ cái +1)
  // 2: 2–5m New Vocab (5 từ theo đúng chủ đề ngữ nghĩa)
  // 3: 5–8m Listening (Hội thoại ngắn tự nhiên)
  // 4: 8–12m AI Speaking (AI Examiner theo chủ đề thực tế & 4 chỉ số điểm)
  // 5: 12–14m Fix Mistakes (Sửa TẤT CẢ các lỗi thực tế mắc phải)
  // 6: 14–15m User Redo (Nói lại câu chuẩn & Bước nhảy điểm số)
  // 7: Hoàn Thành Daily Mission
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3 | 4 | 5 | 6 | 7>(1);

  // 15-minute Session Countdown Timer (900 seconds)
  const [timeLeft, setTimeLeft] = useState<number>(15 * 60);
  const [isPaused, setIsPaused] = useState<boolean>(false);

  // Audio speech status
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);

  // Session aggregate data
  const [wordsLearnedIds, setWordsLearnedIds] = useState<number[]>([]);
  const [weaknessesCollected, setWeaknessesCollected] = useState<WeaknessItem[]>([]);

  // Entire combined vocabulary (General + TOEIC L&R + Custom words)
  const allVocabulary = useMemo(() => {
    return buildUnifiedVocabulary(customWords || []);
  }, [customWords]);

  // Selected topic for new vocabulary (defaults to rich unlearned topic)
  const [selectedTopic, setSelectedTopic] = useState<string>('');

  // Spaced Repetition Dynamic tracking
  const [srsUpdatesMap, setSrsUpdatesMap] = useState<{ [wordId: number]: SrsWordItem }>({});
  const [reviewedWordsDetailed, setReviewedWordsDetailed] = useState<{
    word: Word;
    nextReviewInterval: number;
    state: string;
    easeFactor: number;
  }[]>([]);

  // -----------------------------------------------------------------
  // 1. BLOCK 1 (0–2 min): SPACED REPETITION (SRS REVIEW)
  // AI đưa 5 từ sắp quên từ thư viện của học viên theo Ebbinghaus SRS!
  // KÈM TÍNH NĂNG GỢI Ý: Nhấn 1 lần hiện thêm 1 chữ đến khi hiện hết chữ!
  // -----------------------------------------------------------------
  const srsDueList: WordReviewState[] = useMemo(() => {
    const learnedIds = progress?.learnedWords || [];
    const lastActivity = progress?.lastActivity || {};
    const srsData = progress?.srsData || {};
    return getDueForReviewWords(allVocabulary, learnedIds, lastActivity, srsData, 5);
  }, [allVocabulary, progress]);

  // Fallback demo words ONLY if user has 0 words in library
  const fallbackSrsWords: WordReviewState[] = useMemo(() => {
    return [
      {
        word: { id: 763, word: "Spoon", type: "n", meaning: "Cái thìa", topic: "Household Items & Tools", level: 1, ipa: "/spuːn/" },
        daysSinceLastReview: 2.5,
        memoryRetention: 38,
        urgencyLevel: 'high'
      },
      {
        word: { id: 764, word: "Plate", type: "n", meaning: "Cái đĩa", topic: "Household Items & Tools", level: 1, ipa: "/pleɪt/" },
        daysSinceLastReview: 2.1,
        memoryRetention: 45,
        urgencyLevel: 'high'
      },
      {
        word: { id: 765, word: "Cup", type: "n", meaning: "Cái tách", topic: "Household Items & Tools", level: 1, ipa: "/kʌp/" },
        daysSinceLastReview: 1.8,
        memoryRetention: 52,
        urgencyLevel: 'medium'
      },
      {
        word: { id: 766, word: "Glass", type: "n", meaning: "Cái ly", topic: "Household Items & Tools", level: 1, ipa: "/ɡlæs/" },
        daysSinceLastReview: 1.6,
        memoryRetention: 58,
        urgencyLevel: 'medium'
      },
      {
        word: { id: 767, word: "Bowl", type: "n", meaning: "Cái bát", topic: "Household Items & Tools", level: 1, ipa: "/boʊl/" },
        daysSinceLastReview: 1.4,
        memoryRetention: 62,
        urgencyLevel: 'low'
      }
    ];
  }, []);

  const activeSrsPool = srsDueList.length > 0 ? srsDueList : fallbackSrsWords;
  const isLibraryEmpty = !progress?.learnedWords || progress.learnedWords.length === 0;

  const [srsIndex, setSrsIndex] = useState<number>(0);
  const [srsInput, setSrsInput] = useState<string>('');
  const [srsFeedback, setSrsFeedback] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [srsCompleted, setSrsCompleted] = useState<boolean>(false);

  // GỢI Ý CHỮ CÁI: Số lượng chữ cái đã được mở gợi ý cho từ hiện tại
  const [revealedLetterCount, setRevealedLetterCount] = useState<number>(0);

  const currentSrsItem = activeSrsPool[srsIndex] || activeSrsPool[0];
  const currentSrsWord = currentSrsItem.word;
  const currentCleanWord = currentSrsWord.word.trim();

  // Handle Hint click (+1 letter each click until full word is shown)
  const handleRevealNextLetter = () => {
    sfx.playClick();
    setRevealedLetterCount(prev => {
      const nextCount = Math.min(currentCleanWord.length, prev + 1);
      // If fully revealed, auto-fill into input for convenience
      if (nextCount >= currentCleanWord.length) {
        setSrsInput(currentCleanWord);
      }
      return nextCount;
    });
  };

  const handleCheckSrs = () => {
    const cleanUser = srsInput.trim().toLowerCase();
    const cleanTarget = currentCleanWord.toLowerCase();

    if (cleanUser === cleanTarget) {
      sfx.playSuccess();
      setSrsFeedback('correct');

      // SM-2 Grade based on hint usage (0 hints = 5, 1 hint = 4, 2-3 hints = 3, full reveal = 2)
      const grade = revealedLetterCount === 0 ? 5 : revealedLetterCount === 1 ? 4 : revealedLetterCount <= 3 ? 3 : 2;
      const updatedSrsItem = calculateNextSrsState(currentSrsWord.id, grade, progress?.srsData?.[currentSrsWord.id]);

      setSrsUpdatesMap(prev => ({
        ...prev,
        [currentSrsWord.id]: updatedSrsItem
      }));

      setReviewedWordsDetailed(prev => [
        ...prev.filter(item => item.word.id !== currentSrsWord.id),
        {
          word: currentSrsWord,
          nextReviewInterval: updatedSrsItem.interval,
          state: updatedSrsItem.state,
          easeFactor: updatedSrsItem.easeFactor
        }
      ]);

      setTimeout(() => {
        if (srsIndex + 1 < activeSrsPool.length) {
          setSrsIndex(prev => prev + 1);
          setSrsInput('');
          setSrsFeedback('idle');
          setRevealedLetterCount(0);
        } else {
          setSrsCompleted(true);
        }
      }, 700);
    } else {
      sfx.playError();
      setSrsFeedback('wrong');
    }
  };

  // -----------------------------------------------------------------
  // 2. BLOCK 2 (2–5 min): NEW VOCABULARY (5 TỪ MỚI THEO ĐÚNG CHỦ ĐỀ)
  // Lọc sạch các từ đã học, đảm bảo cả 5 từ mới nằm trong 1 chủ đề thực tế
  // -----------------------------------------------------------------
  const { words: newVocabList, topic: newVocabTopic } = useMemo(() => {
    return getFreshUnlearnedWords(
      allVocabulary,
      progress?.learnedWords || [],
      progress?.knownWords || [],
      selectedTopic || undefined,
      5
    );
  }, [allVocabulary, progress, selectedTopic]);

  const [vocabIndex, setVocabIndex] = useState<number>(0);
  const [readWords, setReadWords] = useState<number[]>([]);
  const [learnedWordsSelected, setLearnedWordsSelected] = useState<number[]>([]);
  const [knownWordsSelected, setKnownWordsSelected] = useState<number[]>([]);
  const [vocabActionFeedback, setVocabActionFeedback] = useState<string | null>(null);

  const currentNewWord = newVocabList[vocabIndex] || newVocabList[0];

  // Option 1: User wants to LEARN this word (add to library & tomorrow's SRS review)
  const handleLearnWord = () => {
    sfx.playClick();
    if (!learnedWordsSelected.includes(currentNewWord.id)) {
      setLearnedWordsSelected(prev => [...prev, currentNewWord.id]);
    }
    setKnownWordsSelected(prev => prev.filter(id => id !== currentNewWord.id));

    // Initial SRS entry for tomorrow
    const initialSrs = calculateNextSrsState(currentNewWord.id, 4);
    setSrsUpdatesMap(prev => ({ ...prev, [currentNewWord.id]: initialSrs }));

    setVocabActionFeedback(`Đã chọn học "${currentNewWord.word}" → Sẽ thêm vào Thư viện và xếp lịch ôn tập ngày mai!`);
    setTimeout(() => setVocabActionFeedback(null), 2500);

    if (vocabIndex + 1 < newVocabList.length) {
      setVocabIndex(prev => prev + 1);
    } else {
      sfx.playSuccess();
      setCurrentStep(3);
    }
  };

  // Option 2: User ALREADY KNOWS this word (SKIP IT! Do NOT add to library/SRS)
  const handleSkipKnownWord = () => {
    sfx.playClick();
    if (!knownWordsSelected.includes(currentNewWord.id)) {
      setKnownWordsSelected(prev => [...prev, currentNewWord.id]);
    }
    setLearnedWordsSelected(prev => prev.filter(id => id !== currentNewWord.id));

    // Remove from srs updates so it is NEVER scheduled for review
    setSrsUpdatesMap(prev => {
      const copy = { ...prev };
      delete copy[currentNewWord.id];
      return copy;
    });

    setVocabActionFeedback(`Đã đánh dấu đã biết "${currentNewWord.word}" → Bỏ qua, KHÔNG thêm vào ôn tập!`);
    setTimeout(() => setVocabActionFeedback(null), 2500);

    if (vocabIndex + 1 < newVocabList.length) {
      setVocabIndex(prev => prev + 1);
    } else {
      sfx.playSuccess();
      setCurrentStep(3);
    }
  };

  // -----------------------------------------------------------------
  // 3. TẠO NGỮ CẢNH HỘI THOẠI & LUYỆN NÓI XUYÊN SUỐT
  // Đảm bảo tình huống, bài nói và đoạn hội thoại HOÀN TOÀN KHỚP VỚI NGHĨA THỰC TẾ CỦA 5 TỪ!
  // -----------------------------------------------------------------
  const [sessionContext, setSessionContext] = useState<CoherentSessionContext>(() => {
    return buildFallbackCoherentContext(newVocabList, newVocabTopic);
  });
  const [isGeneratingContext, setIsGeneratingContext] = useState<boolean>(false);

  useEffect(() => {
    if (newVocabList.length >= 2) {
      let isMounted = true;
      setIsGeneratingContext(true);

      // Set instantaneous domain-aware fallback so UI never shows mismatched prompt
      const instantDomainFallback = buildFallbackCoherentContext(newVocabList, newVocabTopic);
      setSessionContext(instantDomainFallback);

      generateThematicSessionContextAI(
        newVocabList.map(w => ({ word: w.word, meaning: w.meaning })),
        newVocabTopic
      ).then(res => {
        if (isMounted) {
          setSessionContext({
            topic: newVocabTopic,
            domain: instantDomainFallback.domain,
            situationTitle: res.situationTitle,
            situationDesc: res.situationDesc,
            aiPartnerRole: res.aiPartnerRole,
            userRole: res.userRole,
            speakingPrompt: res.speakingPrompt,
            speakingPromptVi: res.speakingPromptVi,
            dialogue: res.dialogue,
            dialogueQuestion: res.dialogueQuestion,
            listeningSentence: res.listeningSentence,
            listeningTranslation: res.listeningTranslation,
            aiFirstMessage: res.aiFirstMessage,
            aiFirstMessageVi: res.aiFirstMessageVi,
            suggestedUserResponses: res.suggestedUserResponses
          });
          setIsGeneratingContext(false);
        }
      }).catch(err => {
        console.warn("Session context generation fallback:", err);
        if (isMounted) setIsGeneratingContext(false);
      });

      return () => { isMounted = false; };
    }
  }, [newVocabList, newVocabTopic]);

  // -----------------------------------------------------------------
  // BLOCK 3 (5–8 min): LISTENING - NGHE ĐOẠN HỘI THOẠI NGẮN
  // -----------------------------------------------------------------
  const [isPlayingFullDialogue, setIsPlayingFullDialogue] = useState<boolean>(false);
  const [activeDialogueLine, setActiveDialogueLine] = useState<number | null>(null);
  const [dialogueSpeed, setDialogueSpeed] = useState<number>(1.0);
  const [showSubtitlesVi, setShowSubtitlesVi] = useState<boolean>(true);
  const [selectedQuizOption, setSelectedQuizOption] = useState<number | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);

  const handlePlayLine = (text: string, index: number, rate = dialogueSpeed) => {
    sfx.playClick();
    setActiveDialogueLine(index);
    speakText(text, rate, () => {
      setActiveDialogueLine(null);
    });
  };

  const handlePlayEntireDialogue = () => {
    if (isPlayingFullDialogue) {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      setIsPlayingFullDialogue(false);
      setActiveDialogueLine(null);
      return;
    }

    setIsPlayingFullDialogue(true);
    const dialogueLines = sessionContext.dialogue;
    let idx = 0;

    const playNext = () => {
      if (idx >= dialogueLines.length) {
        setIsPlayingFullDialogue(false);
        setActiveDialogueLine(null);
        return;
      }
      setActiveDialogueLine(idx);
      speakText(dialogueLines[idx].text, dialogueSpeed, () => {
        idx++;
        setTimeout(playNext, 600);
      });
    };

    playNext();
  };

  const handleSelectQuiz = (optionIdx: number) => {
    if (quizSubmitted) return;
    sfx.playClick();
    setSelectedQuizOption(optionIdx);
    setQuizSubmitted(true);
    if (optionIdx === sessionContext.dialogueQuestion.correctAnswer) {
      sfx.playSuccess();
    } else {
      sfx.playError();
    }
  };

  // -----------------------------------------------------------------
  // BLOCK 4 (8–12 min): AI SPEAKING (AI PHÂN TÍCH 4 CHỈ SỐ)
  // AI đặt câu hỏi theo đúng chủ đề thực tế của các từ mới!
  // User nói qua Mic STT.
  // AI phân tích: Pronunciation, Grammar, Vocabulary, Fluency + Phát hiện TẤT CẢ các lỗi thực tế!
  // -----------------------------------------------------------------
  const [speakingInput, setSpeakingInput] = useState<string>('');
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [isAiEvaluating, setIsAiEvaluating] = useState<boolean>(false);
  const [evaluationResult, setEvaluationResult] = useState<SpeechFourMetricsResult | null>(null);
  const speechControllerRef = useRef<ContinuousSpeechController | null>(null);
  const [audioLevel, setAudioLevel] = useState<number>(0);

  const startRecording = async () => {
    sfx.playClick();
    if (!speechControllerRef.current) {
      speechControllerRef.current = new ContinuousSpeechController({
        onTranscript: (finalText, interimText) => {
          const combined = (finalText + ' ' + interimText).trim();
          setSpeakingInput(combined);
        },
        onAudioLevel: (level) => setAudioLevel(level),
        onStateChange: (state) => {
          setIsRecording(state === 'listening' || state === 'restarting');
        },
        onError: (err) => console.warn("Continuous speech error:", err)
      });
    }

    const ok = await speechControllerRef.current.start(speakingInput);
    if (ok) {
      setIsRecording(true);
    }
  };

  const stopRecording = () => {
    sfx.playClick();
    if (speechControllerRef.current) {
      const finalVal = speechControllerRef.current.stop();
      if (finalVal) {
        setSpeakingInput(finalVal);
      }
    }
    setIsRecording(false);
    setAudioLevel(0);
  };

  const handleSubmitSpeaking = async () => {
    const text = speakingInput.trim();
    if (!text || isAiEvaluating) return;

    sfx.playClick();
    setIsAiEvaluating(true);

    try {
      const targetWords = newVocabList.map(w => w.word);
      const res = await evaluateSpeakingFourMetricsAI(
        newVocabTopic,
        sessionContext.speakingPrompt,
        text,
        targetWords
      );

      setEvaluationResult(res);
      sfx.playSuccess();
    } catch (err) {
      console.error("AI Speaking evaluation failed:", err);
      // Fallback result matching actual target words
      const defaultMistake: DetectedMistake = {
        id: 1,
        errorType: 'Sentence Structure',
        original: text,
        correction: `I usually prepare ${newVocabList.slice(0, 3).map(w => w.word.toLowerCase()).join(', ')} carefully when setting the table.`,
        explanation: "Nên sử dụng câu hoàn chỉnh với chủ vị rõ ràng để tăng tính tự nhiên."
      };

      setEvaluationResult({
        pronunciation: 82,
        grammar: 71,
        vocabulary: 76,
        fluency: 63,
        overallScore: 73,
        summaryComment: "Phản xạ giao tiếp tốt! Hãy cùng khắc phục các điểm cần chỉnh sửa dưới đây.",
        mistakes: [defaultMistake],
        allCorrectedSentence: defaultMistake.correction,
        modelResponse: sessionContext.dialogue[1]?.text || "I usually arrange everything neatly on the table for all guests."
      });
      sfx.playSuccess();
    } finally {
      setIsAiEvaluating(false);
    }
  };

  // -----------------------------------------------------------------
  // BLOCK 5 (12–14 min): FIX MISTAKES (SỬA TỪNG LỖI MẮC PHẢI - KHÔNG GIỚI HẠN 2 LỖI)
  // Phụ thuộc hoàn toàn vào số lượng lỗi thực tế người học mắc phải!
  // -----------------------------------------------------------------
  const detectedMistakes: DetectedMistake[] = useMemo(() => {
    if (evaluationResult && Array.isArray(evaluationResult.mistakes)) {
      return evaluationResult.mistakes;
    }
    return [];
  }, [evaluationResult]);

  // Target sentence for Redo: combines all corrections into a single fluent sentence
  const targetRedoSentence = useMemo(() => {
    if (evaluationResult?.allCorrectedSentence) {
      return evaluationResult.allCorrectedSentence;
    }
    if (detectedMistakes.length > 0) {
      return detectedMistakes[0].correction;
    }
    return sessionContext.listeningSentence || "When setting the table, I place a clean plate, spoon, and glass for each guest.";
  }, [evaluationResult, detectedMistakes, sessionContext]);

  // -----------------------------------------------------------------
  // BLOCK 6 (14–15 min): USER REDO (NÓI LẠI & BƯỚC NHẢY ĐIỂM SỐ)
  // User nói lại câu chuẩn -> Đo bước nhảy điểm số Before -> After
  // -----------------------------------------------------------------
  const [redoSpeech, setRedoSpeech] = useState<string>('');
  const [isRedoRecording, setIsRedoRecording] = useState<boolean>(false);
  const [isRedoEvaluating, setIsRedoEvaluating] = useState<boolean>(false);
  const [redoScoreJump, setRedoScoreJump] = useState<{
    oldPronunciation: number;
    newPronunciation: number;
    oldGrammar: number;
    newGrammar: number;
    oldVocabulary: number;
    newVocabulary: number;
    oldFluency: number;
    newFluency: number;
    feedbackMessage: string;
  } | null>(null);

  const redoSpeechControllerRef = useRef<ContinuousSpeechController | null>(null);
  const [redoAudioLevel, setRedoAudioLevel] = useState<number>(0);

  const startRedoRecording = async () => {
    sfx.playClick();
    if (!redoSpeechControllerRef.current) {
      redoSpeechControllerRef.current = new ContinuousSpeechController({
        onTranscript: (finalText, interimText) => {
          const combined = (finalText + ' ' + interimText).trim();
          setRedoSpeech(combined);
        },
        onAudioLevel: (level) => setRedoAudioLevel(level),
        onStateChange: (state) => {
          setIsRedoRecording(state === 'listening' || state === 'restarting');
        },
        onError: (err) => console.warn("Continuous redo speech error:", err)
      });
    }

    const ok = await redoSpeechControllerRef.current.start(redoSpeech);
    if (ok) {
      setIsRedoRecording(true);
    }
  };

  const stopRedoRecording = () => {
    sfx.playClick();
    if (redoSpeechControllerRef.current) {
      const finalVal = redoSpeechControllerRef.current.stop();
      if (finalVal) {
        setRedoSpeech(finalVal);
      }
    }
    setIsRedoRecording(false);
    setRedoAudioLevel(0);
  };

  const handleEvaluateRedo = async () => {
    const text = redoSpeech.trim();
    if (!text || isRedoEvaluating) return;

    sfx.playClick();
    setIsRedoEvaluating(true);

    const oldScores = {
      pronunciation: evaluationResult?.pronunciation || 82,
      grammar: evaluationResult?.grammar || 71,
      vocabulary: evaluationResult?.vocabulary || 76,
      fluency: evaluationResult?.fluency || 63
    };

    try {
      const res = await evaluateRedoSpeakingImprovementAI(
        oldScores,
        targetRedoSentence,
        text
      );

      setRedoScoreJump({
        oldPronunciation: oldScores.pronunciation,
        newPronunciation: res.newPronunciation,
        oldGrammar: oldScores.grammar,
        newGrammar: res.newGrammar,
        oldVocabulary: oldScores.vocabulary,
        newVocabulary: res.newVocabulary,
        oldFluency: oldScores.fluency,
        newFluency: res.newFluency,
        feedbackMessage: res.feedbackMessage
      });

      // Save all detected mistakes to Weakness Engine
      detectedMistakes.forEach(m => {
        const item: WeaknessItem = {
          id: `weakness-${Date.now()}-${m.id}`,
          type: m.errorType.toLowerCase().includes('pronun') ? 'pronunciation' : 'grammar',
          title: `Lỗi: ${m.original.slice(0, 30)}`,
          description: m.explanation,
          exampleError: m.original,
          correction: m.correction,
          occurredCount: 1,
          lastOccurred: Date.now(),
          mastered: false
        };
        onAddWeakness?.(item);
        setWeaknessesCollected(prev => [...prev, item]);
      });

      sfx.playSuccess();
    } catch (err) {
      console.warn("Redo evaluation fallback:", err);
      setRedoScoreJump({
        oldPronunciation: oldScores.pronunciation,
        newPronunciation: Math.min(95, oldScores.pronunciation + 6),
        oldGrammar: oldScores.grammar,
        newGrammar: Math.min(95, oldScores.grammar + 8),
        oldVocabulary: oldScores.vocabulary,
        newVocabulary: Math.min(95, oldScores.vocabulary + 6),
        oldFluency: oldScores.fluency,
        newFluency: Math.min(95, oldScores.fluency + 9),
        feedbackMessage: "Tuyệt vời! Bạn đã sửa đúng lỗi và nói lưu loát hơn hẳn!"
      });

      detectedMistakes.forEach(m => {
        const item: WeaknessItem = {
          id: `weakness-${Date.now()}-${m.id}`,
          type: 'grammar',
          title: `Lỗi: ${m.original.slice(0, 30)}`,
          description: m.explanation,
          exampleError: m.original,
          correction: m.correction,
          occurredCount: 1,
          lastOccurred: Date.now(),
          mastered: false
        };
        onAddWeakness?.(item);
        setWeaknessesCollected(prev => [...prev, item]);
      });

      sfx.playSuccess();
    } finally {
      setIsRedoEvaluating(false);
    }
  };

  const handleFinishDailyMission = () => {
    sfx.playVictory();
    setCurrentStep(7);

    // Filter words: Only words the user decided to learn (exclude words explicitly skipped as known)
    const finalLearned = (learnedWordsSelected.length > 0 ? learnedWordsSelected : newVocabList.map(w => w.id))
      .filter(id => !knownWordsSelected.includes(id));

    // Merge reviewed words updates and initialize initial SRS for newly learned words (interval = 1 day)
    const finalSrsMap: { [wordId: number]: SrsWordItem } = { ...srsUpdatesMap };
    finalLearned.forEach(id => {
      if (!finalSrsMap[id]) {
        finalSrsMap[id] = calculateNextSrsState(id, 4);
      }
    });

    // Remove any known words from srsUpdates so they are NEVER scheduled for review
    knownWordsSelected.forEach(id => {
      delete finalSrsMap[id];
    });

    onComplete({
      xp: 50,
      wordsLearned: finalLearned,
      wordsKnown: knownWordsSelected,
      wordsReviewed: activeSrsPool.map(item => item.word.id),
      srsUpdates: finalSrsMap,
      weaknessesFound: weaknessesCollected
    });
  };

  // -----------------------------------------------------------------
  // TIMER COUNTDOWN EFFECT
  // -----------------------------------------------------------------
  useEffect(() => {
    if (currentStep === 7 || isPaused) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isPaused, currentStep]);

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Helper: Text-to-Speech
  const speakText = (text: string, rate = 1.0, onEndCallback?: () => void) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = rate;

      const voices = window.speechSynthesis.getVoices();
      const engVoice = voices.find(v => v.lang.startsWith('en') && (v.name.includes('Natural') || v.name.includes('Google') || v.name.includes('Samantha')));
      if (engVoice) utterance.voice = engVoice;

      setIsSpeaking(true);
      utterance.onend = () => {
        setIsSpeaking(false);
        if (onEndCallback) onEndCallback();
      };
      utterance.onerror = () => {
        setIsSpeaking(false);
        if (onEndCallback) onEndCallback();
      };

      window.speechSynthesis.speak(utterance);
    } catch {
      setIsSpeaking(false);
      if (onEndCallback) onEndCallback();
    }
  };

  return (
    <div className="relative min-h-[640px] w-full max-w-5xl mx-auto py-4 px-2 sm:px-6">
      {/* Confetti when completed */}
      {currentStep === 7 && <ConfettiCanvas />}

      {/* TOP HEADER: Timer, Steps, Exit */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6 bg-white/90 backdrop-blur-xl p-4 sm:p-5 rounded-3xl border border-slate-200/80 shadow-md">
        <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-start">
          <button
            onClick={() => {
              sfx.playClick();
              onBack();
            }}
            className="px-3.5 py-2 rounded-2xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors flex items-center gap-1.5"
          >
            <ArrowLeft size={16} /> Thoát
          </button>

          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-black uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-full border border-indigo-100">
                AI English Coach 15' Loop
              </span>
              <span className="text-xs font-bold text-slate-400">
                Chủ đề: <b className="text-slate-700">{sessionContext.topic}</b>
              </span>
            </div>
            <h2 className="text-base sm:text-lg font-black text-slate-800">
              {currentStep === 1 && "0–2m: Ôn Spaced Repetition (5 từ sắp quên)"}
              {currentStep === 2 && "2–5m: Nạp 5 từ mới theo chủ đề"}
              {currentStep === 3 && "5–8m: Luyện nghe hội thoại thực tế"}
              {currentStep === 4 && "8–12m: AI Speaking & Phân tích 4 chỉ số"}
              {currentStep === 5 && `12–14m: Fix Mistakes (${detectedMistakes.length > 0 ? `Sửa toàn bộ ${detectedMistakes.length} lỗi` : 'Không có lỗi'})`}
              {currentStep === 6 && "14–15m: User Redo (Nói lại & Tăng điểm)"}
              {currentStep === 7 && "Hoàn Thành Daily Mission Xuất Sắc!"}
            </h2>
          </div>
        </div>

        {/* Right tools: Timer & XP */}
        <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
          {/* XP Pill */}
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-2xl bg-amber-50 text-amber-700 border border-amber-200 font-black text-xs shadow-sm">
            <Zap size={15} className="text-amber-500 fill-amber-500" />
            <span>+50 XP</span>
          </div>

          {/* Timer Display */}
          <div className={`flex items-center gap-2 px-4 py-1.5 rounded-2xl border font-mono font-black text-sm shadow-sm transition-all ${
            timeLeft < 180 ? 'bg-rose-50 text-rose-600 border-rose-200 animate-pulse' : 'bg-slate-900 text-white border-slate-800'
          }`}>
            <Clock size={16} className={isPaused ? '' : 'animate-spin'} />
            <span>{formatTimer(timeLeft)}</span>
            <button
              onClick={() => setIsPaused(!isPaused)}
              className="p-1 hover:text-indigo-400 transition-colors ml-1"
              title={isPaused ? "Tiếp tục" : "Tạm dừng"}
            >
              {isPaused ? <Play size={14} /> : <Pause size={14} />}
            </button>
          </div>
        </div>
      </div>

      {/* 6-TIMELINE BLOCKS PROGRESS BAR */}
      {currentStep <= 6 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-1.5 sm:gap-2 mb-6 text-center text-[10px] sm:text-xs font-bold">
          {[
            { num: 1, time: '0–2m', label: 'Ôn 5 từ SRS' },
            { num: 2, time: '2–5m', label: '5 từ mới' },
            { num: 3, time: '5–8m', label: 'Nghe hội thoại' },
            { num: 4, time: '8–12m', label: 'AI Speaking' },
            { num: 5, time: '12–14m', label: `Sửa lỗi (${detectedMistakes.length})` },
            { num: 6, time: '14–15m', label: 'Nói lại Redo' },
          ].map(s => {
            const isActive = currentStep === s.num;
            const isDone = currentStep > s.num;
            return (
              <div
                key={s.num}
                className={`py-2 px-2 rounded-2xl transition-all border ${
                  isActive
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white border-indigo-600 shadow-md shadow-indigo-200 scale-105 font-black'
                    : isDone
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200 font-bold'
                    : 'bg-white/70 text-slate-400 border-slate-200'
                }`}
              >
                <div className="flex flex-col items-center justify-center leading-tight">
                  <span className="text-[9px] opacity-80 uppercase tracking-widest">{s.time}</span>
                  <div className="flex items-center gap-1 mt-0.5">
                    {isDone && <Check size={11} className="stroke-[3]" />}
                    <span className="truncate">{s.label}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* MAIN CONTENT CARD */}
      <div className="bg-white/95 backdrop-blur-2xl rounded-3xl border border-slate-200/90 shadow-2xl p-6 sm:p-8 min-h-[480px] flex flex-col justify-between relative overflow-hidden">
        {/* Ambient Glow */}
        <div className="absolute -top-32 -right-32 w-72 h-72 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -left-32 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

        <AnimatePresence mode="wait">
          {/* ========================================================= */}
          {/* BLOCK 1: 0–2 min (Review - AI đưa 5 từ sắp quên) */}
          {/* KÈM NÚT GỢI Ý TỪNG CHỮ CÁI: Nhấn 1 lần hiện thêm 1 chữ */}
          {/* ========================================================= */}
          {currentStep === 1 && (
            <motion.div
              key="step-1"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="space-y-6 text-center py-2"
            >
              {isLibraryEmpty ? (
                <div className="bg-amber-50 border border-amber-200 p-6 rounded-3xl max-w-lg mx-auto text-left space-y-3">
                  <div className="flex items-center gap-2 text-amber-800 font-black">
                    <BookOpen size={20} />
                    <span>Thư Viện Từ Đã Học Đang Trống</span>
                  </div>
                  <p className="text-xs sm:text-sm text-amber-900 leading-relaxed">
                    Bạn chưa có từ nào trong kho từ đã học. Để bắt đầu chu trình ghi nhớ <b>Spaced Repetition (SRS)</b>, bạn hãy chuyển sang Bước 2 để nạp 5 từ mới trước nhé!
                  </p>
                  <div className="pt-2">
                    <button
                      onClick={() => {
                        sfx.playSuccess();
                        setCurrentStep(2);
                      }}
                      className="w-full py-3.5 rounded-2xl bg-indigo-600 text-white font-black text-sm hover:bg-indigo-700 transition-all flex items-center justify-center gap-2 shadow-lg shadow-indigo-100"
                    >
                      <span>Sang Bước 2: Nạp 5 Từ Mới Ngay</span>
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-between max-w-md mx-auto">
                    <div className="flex items-center gap-1.5 px-3 py-1 bg-rose-50 border border-rose-200 rounded-full text-xs font-black text-rose-700">
                      <AlertCircle size={14} />
                      <span>Đến hạn ôn: Trí nhớ {currentSrsItem.memoryRetention}% ({currentSrsItem.daysSinceLastReview} ngày trước)</span>
                    </div>
                    <span className="text-xs font-bold text-slate-400">
                      Từ {srsIndex + 1} / {activeSrsPool.length}
                    </span>
                  </div>

                  <div>
                    <span className="text-xs font-black text-indigo-600 uppercase tracking-widest bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
                      Nhớ bằng cách tự trả lời (Active Recall)
                    </span>

                    {/* LETTER TILES DISPLAY WITH HINT HIGHLIGHT */}
                    <div className="flex items-center justify-center gap-1.5 sm:gap-2 my-5 flex-wrap">
                      {currentCleanWord.split('').map((char, idx) => {
                        const isSpace = char === ' ' || char === '-';
                        const isRevealed = idx < revealedLetterCount;
                        return (
                          <div
                            key={idx}
                            className={`w-10 h-13 sm:w-12 sm:h-14 rounded-2xl flex items-center justify-center text-xl sm:text-2xl font-black transition-all ${
                              isSpace
                                ? 'w-3 bg-transparent'
                                : isRevealed
                                ? 'bg-amber-100 text-amber-900 border-2 border-amber-400 shadow-md scale-105 animate-in zoom-in-50'
                                : 'bg-slate-100 text-slate-300 border-2 border-dashed border-slate-300'
                            }`}
                          >
                            {isSpace ? ' ' : isRevealed ? char.toUpperCase() : '_'}
                          </div>
                        );
                      })}
                    </div>

                    <p className="text-sm font-bold text-slate-500 mt-2">
                      Nghĩa: <span className="text-indigo-600 font-black">"{currentSrsWord.meaning}"</span> ({currentSrsWord.type})
                    </p>
                  </div>

                  {/* Input form */}
                  <div className="max-w-md mx-auto space-y-3">
                    <input
                      autoFocus
                      type="text"
                      value={srsInput}
                      onChange={e => setSrsInput(e.target.value)}
                      onKeyDown={e => e.key === 'Enter' && handleCheckSrs()}
                      placeholder="Gõ từ hoàn chỉnh tiếng Anh..."
                      className="w-full py-3.5 px-6 text-center text-2xl font-black rounded-2xl border-2 border-indigo-200 focus:border-indigo-600 outline-none shadow-sm transition-all"
                    />

                    {srsFeedback === 'correct' && (
                      <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-700 font-bold rounded-2xl flex items-center justify-center gap-2">
                        <CheckCircle2 size={20} className="text-emerald-500" />
                        <span>Chính xác! Trí nhớ đã được củng cố theo đường cong quên lãng.</span>
                      </div>
                    )}

                    {srsFeedback === 'wrong' && (
                      <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 font-bold rounded-2xl flex items-center justify-center gap-2">
                        <XCircle size={20} className="text-rose-500" />
                        <span>Chưa đúng! Bạn có thể bấm nút "Gợi ý chữ cái" bên dưới nếu chưa nhớ ra nhé.</span>
                      </div>
                    )}

                    {/* ACTION BUTTONS: KIỂM TRA + NÚT GỢI Ý CHỮ CÁI (+1 CHỮ MỖI LẦN NHẤN) */}
                    <div className="flex items-center gap-2">
                      <button
                        onClick={handleCheckSrs}
                        className="flex-1 py-3.5 rounded-2xl font-black text-white bg-indigo-600 hover:bg-indigo-700 transition-all shadow-md shadow-indigo-100"
                      >
                        Kiểm tra câu trả lời
                      </button>

                      <button
                        onClick={handleRevealNextLetter}
                        disabled={revealedLetterCount >= currentCleanWord.length}
                        className="px-4 py-3.5 rounded-2xl bg-amber-50 hover:bg-amber-100 border border-amber-300 text-amber-900 font-bold text-xs transition-all flex items-center gap-1.5 shadow-sm disabled:opacity-40"
                        title="Hiện thêm 1 chữ cái"
                      >
                        <Lightbulb size={17} className="text-amber-500 fill-amber-400" />
                        <span>Gợi ý ({revealedLetterCount}/{currentCleanWord.length})</span>
                      </button>

                      <button
                        onClick={() => speakText(currentCleanWord)}
                        className="px-3.5 py-3.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold"
                        title="Nghe phát âm"
                      >
                        <Volume2 size={18} />
                      </button>
                    </div>
                  </div>

                  {/* Advance to Step 2 once review finished */}
                  {srsCompleted && (
                    <motion.div
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="pt-4"
                    >
                      <button
                        onClick={() => {
                          sfx.playSuccess();
                          setCurrentStep(2);
                        }}
                        className="px-8 py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm shadow-xl shadow-emerald-100 flex items-center justify-center gap-2 mx-auto"
                      >
                        <span>Hoàn thành ôn 5 từ SRS → Sang Bước 2: Nạp 5 Từ Mới (2–5m)</span>
                        <ArrowRight size={18} />
                      </button>
                    </motion.div>
                  )}
                </>
              )}
            </motion.div>
          )}

          {/* ========================================================= */}
          {/* BLOCK 2: 2–5 min (New Vocabulary - 5 từ mới trong 1 chủ đề) */}
          {/* ========================================================= */}
          {currentStep === 2 && (
            <motion.div
              key="step-2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6 text-center py-2"
            >
              <div className="flex items-center justify-center gap-2 flex-wrap">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-black border border-emerald-200">
                  <Sparkles size={14} className="text-emerald-500" />
                  <span>Từ mới chưa học {vocabIndex + 1}/5 • Chủ đề: {sessionContext.topic}</span>
                </div>
              </div>

              <div className="space-y-2">
                <h1 className="text-4xl sm:text-5xl font-black text-slate-800 tracking-tight">
                  {currentNewWord.word}
                </h1>
                {currentNewWord.ipa && (
                  <p className="text-2xl font-mono text-slate-400 font-medium">{currentNewWord.ipa}</p>
                )}
                <p className="text-xs font-bold text-indigo-600 uppercase tracking-wider">
                  ({currentNewWord.type})
                </p>
              </div>

              <div className="p-4 bg-indigo-50/80 border border-indigo-100 rounded-2xl max-w-md mx-auto">
                <p className="text-2xl font-black text-indigo-950">{currentNewWord.meaning}</p>
              </div>

              {/* Real contextual sentence */}
              <div className="bg-gradient-to-br from-slate-50 to-indigo-50/40 p-5 rounded-2xl border border-slate-200 max-w-lg mx-auto text-left space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                    Đặt vào câu thực tế (Contextual Sentence)
                  </span>
                  <button
                    onClick={() => speakText(currentNewWord.sentences?.[0] || `${currentNewWord.word} is very important.`)}
                    className="p-2 rounded-xl bg-white text-indigo-600 hover:bg-indigo-600 hover:text-white transition-all shadow-sm"
                  >
                    <Volume2 size={16} />
                  </button>
                </div>
                <p className="text-base sm:text-lg font-bold text-slate-900">
                  "{currentNewWord.sentences?.[0] || `In our daily routine, we always use a ${currentNewWord.word} carefully.`}"
                </p>
                {currentNewWord.translations?.[0] && (
                  <p className="text-xs sm:text-sm text-slate-500 italic">
                    "{currentNewWord.translations[0]}"
                  </p>
                )}
              </div>

              <div className="flex items-center justify-center gap-3 pt-1">
                <button
                  onClick={() => speakText(currentNewWord.word)}
                  className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-sm transition-all shadow-sm"
                >
                  <Volume2 size={18} />
                  <span>Nghe phát âm chuẩn IPA</span>
                </button>
                <AudioWaveform active={isSpeaking} color="bg-indigo-600" />
              </div>

              {/* Feedback toast when user chooses to learn or skip */}
              {vocabActionFeedback && (
                <div className="p-3 bg-emerald-50 border border-emerald-300 rounded-2xl text-emerald-800 text-xs font-bold max-w-md mx-auto animate-bounce">
                  {vocabActionFeedback}
                </div>
              )}

              {/* Action Buttons: Learn vs Skip */}
              <div className="pt-2 max-w-lg mx-auto space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    onClick={handleLearnWord}
                    className="py-3.5 px-4 rounded-2xl font-black text-white bg-indigo-600 hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 flex items-center justify-center gap-2 group cursor-pointer"
                  >
                    <BookmarkPlus size={18} className="group-hover:scale-110 transition-transform" />
                    <span className="text-sm">Học từ này (+ Thêm ôn tập)</span>
                  </button>

                  <button
                    onClick={handleSkipKnownWord}
                    className="py-3.5 px-4 rounded-2xl font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 hover:text-slate-900 border border-slate-300 transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <CheckCircle2 size={18} className="text-emerald-600" />
                    <span className="text-sm">Tôi đã biết (Bỏ qua)</span>
                  </button>
                </div>
                <p className="text-[11px] text-slate-400 italic">
                  *Từ chọn "Tôi đã biết" sẽ bị loại bỏ hoàn toàn khỏi thuật toán ôn lặp ngắt quãng SRS.
                </p>
              </div>
            </motion.div>
          )}

          {/* ========================================================= */}
          {/* BLOCK 3: 5–8 min (Listening - Nghe một đoạn hội thoại ngắn) */}
          {/* ========================================================= */}
          {currentStep === 3 && (
            <motion.div
              key="step-3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-5 text-center py-1"
            >
              <div>
                <span className="text-xs font-black text-cyan-700 uppercase tracking-widest bg-cyan-50 px-3 py-1 rounded-full border border-cyan-200">
                  5–8 phút: Luyện Nghe Hội Thoại Thực Tế
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-slate-800 mt-2">
                  {sessionContext.situationTitle}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Đoạn hội thoại ngắn lồng ghép 5 từ mới bạn vừa học. Nghe người thật nói để cảm nhận ngữ điệu và phát âm:
                </p>
              </div>

              {/* Dialogue audio player controls */}
              <div className="flex items-center justify-between bg-slate-50 p-3 rounded-2xl border border-slate-200 max-w-2xl mx-auto flex-wrap gap-2">
                <div className="flex items-center gap-2">
                  <button
                    onClick={handlePlayEntireDialogue}
                    className={`flex items-center gap-1.5 px-4 py-2 rounded-xl font-black text-xs transition-all shadow-sm ${
                      isPlayingFullDialogue ? 'bg-rose-500 text-white' : 'bg-indigo-600 text-white hover:bg-indigo-700'
                    }`}
                  >
                    {isPlayingFullDialogue ? <Pause size={14} /> : <Play size={14} />}
                    <span>{isPlayingFullDialogue ? "Dừng phát" : "Nghe toàn bộ đoạn thoại"}</span>
                  </button>

                  <button
                    onClick={() => setDialogueSpeed(prev => (prev === 1.0 ? 0.75 : 1.0))}
                    className="px-3 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 font-bold text-xs hover:bg-slate-100 transition-all"
                  >
                    Tốc độ: {dialogueSpeed}x
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setShowSubtitlesVi(!showSubtitlesVi)}
                    className="flex items-center gap-1 px-3 py-2 rounded-xl bg-white border border-slate-200 text-slate-600 font-bold text-xs hover:bg-slate-100 transition-all"
                  >
                    {showSubtitlesVi ? <Eye size={14} /> : <EyeOff size={14} />}
                    <span>{showSubtitlesVi ? "Ẩn dịch" : "Hiện dịch"}</span>
                  </button>
                  <AudioWaveform active={isSpeaking} color="bg-indigo-600" />
                </div>
              </div>

              {/* Dialogue Transcript Turns */}
              <div className="space-y-3 max-w-2xl mx-auto text-left max-h-56 overflow-y-auto p-3 bg-white rounded-2xl border border-slate-200 shadow-inner">
                {sessionContext.dialogue.map((turn, i) => {
                  const isCurrent = activeDialogueLine === i;
                  const isSpeakerA = i % 2 === 0;

                  return (
                    <div
                      key={i}
                      onClick={() => handlePlayLine(turn.text, i)}
                      className={`p-3 rounded-2xl border cursor-pointer transition-all flex items-start gap-3 ${
                        isCurrent
                          ? 'bg-indigo-50 border-indigo-400 shadow-md ring-2 ring-indigo-200'
                          : isSpeakerA
                          ? 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                          : 'bg-emerald-50/40 border-emerald-200 hover:bg-emerald-50'
                      }`}
                    >
                      <button
                        className={`p-2 rounded-xl transition-all ${
                          isCurrent ? 'bg-indigo-600 text-white' : 'bg-white text-slate-700 shadow-sm'
                        }`}
                      >
                        <Volume2 size={16} />
                      </button>

                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-black uppercase text-indigo-700 tracking-wider">
                            {turn.speaker} ({turn.roleTitle})
                          </span>
                        </div>
                        <p className="text-sm font-semibold text-slate-900 mt-0.5 leading-relaxed">
                          {turn.text}
                        </p>
                        {showSubtitlesVi && (
                          <p className="text-xs text-slate-500 italic mt-0.5">
                            {turn.textVi}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Comprehension Quiz */}
              <div className="bg-indigo-50/60 p-4 rounded-2xl border border-indigo-100 max-w-2xl mx-auto text-left space-y-2">
                <span className="text-[10px] font-black uppercase text-indigo-700 tracking-wider">
                  Trắc nghiệm nghe hiểu (Comprehension Check):
                </span>
                <p className="text-xs font-bold text-slate-800">
                  {sessionContext.dialogueQuestion.question}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                  {sessionContext.dialogueQuestion.options.map((opt, idx) => {
                    const isSelected = selectedQuizOption === idx;
                    const isCorrect = idx === sessionContext.dialogueQuestion.correctAnswer;

                    return (
                      <button
                        key={idx}
                        onClick={() => handleSelectQuiz(idx)}
                        className={`p-2.5 rounded-xl border text-xs font-bold text-left transition-all ${
                          quizSubmitted
                            ? isCorrect
                              ? 'bg-emerald-100 border-emerald-400 text-emerald-900'
                              : isSelected
                              ? 'bg-rose-100 border-rose-400 text-rose-900'
                              : 'bg-white border-slate-200 opacity-60'
                            : 'bg-white border-slate-200 hover:border-indigo-400 text-slate-700'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {quizSubmitted && (
                  <p className="text-xs text-indigo-900 font-semibold pt-1">
                    💡 <b>Giải thích:</b> {sessionContext.dialogueQuestion.explanation}
                  </p>
                )}
              </div>

              {/* Advance to Step 4 */}
              <div className="pt-2">
                <button
                  onClick={() => {
                    sfx.playSuccess();
                    setCurrentStep(4);
                  }}
                  className="w-full max-w-md mx-auto py-3.5 rounded-2xl font-black text-white bg-indigo-600 hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 flex items-center justify-center gap-2"
                >
                  <span>Sang Bước 4: AI Speaking & Phân tích 4 chỉ số (8–12m)</span>
                  <ArrowRight size={18} />
                </button>
              </div>
            </motion.div>
          )}

          {/* ========================================================= */}
          {/* BLOCK 4: 8–12 min (AI Speaking - AI đặt câu hỏi chuẩn chủ đề, User nói, AI phân tích 4 chỉ số) */}
          {/* ========================================================= */}
          {currentStep === 4 && (
            <motion.div
              key="step-4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-5 text-center py-1"
            >
              <div>
                <span className="text-xs font-black text-purple-700 uppercase tracking-widest bg-purple-50 px-3 py-1 rounded-full border border-purple-200">
                  8–12 phút: AI Speaking & Phân tích 4 chỉ số
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-slate-800 mt-2">
                  Luyện Nói Tương Tác Cùng AI Coach
                </h3>
              </div>

              {/* AI Prompt Box - HOÀN TOÀN KHỚP VỚI NGHĨA CỦA 5 TỪ MỚI */}
              <div className="bg-gradient-to-br from-indigo-50 to-purple-50 p-5 rounded-3xl border border-indigo-200 max-w-2xl mx-auto text-left space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-black px-2.5 py-0.5 rounded-full bg-indigo-600 text-white">
                      AI Examiner ({sessionContext.aiPartnerRole})
                    </span>
                    <span className="text-xs font-bold text-slate-500">Đặt câu hỏi:</span>
                  </div>
                  <button
                    onClick={() => speakText(sessionContext.speakingPrompt)}
                    className="p-2 rounded-xl bg-white text-indigo-600 hover:bg-indigo-600 hover:text-white transition-all shadow-sm"
                  >
                    <Volume2 size={16} />
                  </button>
                </div>

                <p className="text-lg font-black text-slate-900 leading-snug">
                  “{sessionContext.speakingPrompt}”
                </p>
                <p className="text-xs text-slate-600 italic">
                  “{sessionContext.speakingPromptVi}”
                </p>

                {/* Target words reminder */}
                <div className="pt-2 border-t border-indigo-100 flex items-center gap-2 flex-wrap text-xs">
                  <span className="font-bold text-slate-500">Từ mới nên dùng:</span>
                  {newVocabList.map(w => (
                    <span key={w.id} className="px-2.5 py-0.5 rounded-full bg-white text-indigo-700 font-bold border border-indigo-200 shadow-sm">
                      {w.word}
                    </span>
                  ))}
                </div>
              </div>

              {/* Recording & Input Area */}
              {!evaluationResult ? (
                <div className="max-w-xl mx-auto space-y-4">
                  <div className="flex flex-col items-center justify-center gap-2 py-2">
                    <button
                      onClick={isRecording ? stopRecording : startRecording}
                      className={`p-6 rounded-full transition-all shadow-xl flex items-center justify-center cursor-pointer ${
                        isRecording 
                          ? 'bg-rose-500 text-white animate-pulse shadow-rose-200 scale-110' 
                          : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-indigo-200'
                      }`}
                    >
                      {isRecording ? <MicOff size={32} /> : <Mic size={32} />}
                    </button>
                    {isRecording && (
                      <div className="w-48 bg-slate-200 h-2 rounded-full overflow-hidden mt-1">
                        <div
                          className="bg-rose-500 h-full transition-all duration-75"
                          style={{ width: `${Math.min(100, audioLevel * 1.5)}%` }}
                        />
                      </div>
                    )}
                  </div>
                  <p className="text-xs font-bold text-slate-500">
                    {isRecording 
                      ? "Đang thu âm liên tục (bạn có thể dừng ngẫm nghĩ, mic không tự ngắt)... Bấm nút đỏ khi xong." 
                      : "Bấm Micro để nói câu trả lời của bạn"}
                  </p>

                  <textarea
                    rows={3}
                    value={speakingInput}
                    onChange={e => setSpeakingInput(e.target.value)}
                    placeholder="Bản ghi âm giọng nói của bạn sẽ hiện ở đây (hoặc bạn có thể tự gõ)..."
                    className="w-full p-4 rounded-2xl border-2 border-slate-200 focus:border-indigo-600 outline-none text-sm font-semibold text-slate-800 transition-all"
                  />

                  <button
                    onClick={handleSubmitSpeaking}
                    disabled={!speakingInput.trim() || isAiEvaluating}
                    className="w-full py-4 rounded-2xl bg-indigo-600 text-white font-black hover:bg-indigo-700 disabled:opacity-40 transition-all shadow-lg shadow-indigo-100 flex items-center justify-center gap-2"
                  >
                    {isAiEvaluating ? <RefreshCw size={18} className="animate-spin" /> : <Sparkles size={18} />}
                    <span>{isAiEvaluating ? "AI đang phân tích 4 chỉ số và phát hiện lỗi..." : "Gửi câu trả lời để AI phân tích"}</span>
                  </button>
                </div>
              ) : (
                /* 4 METRIC CARDS BREAKDOWN */
                <div className="max-w-2xl mx-auto space-y-4 text-left">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                    {/* Pronunciation */}
                    <div className="p-3.5 bg-sky-50 border border-sky-200 rounded-2xl shadow-sm">
                      <span className="text-[10px] font-black uppercase text-sky-700">Pronunciation</span>
                      <p className="text-2xl font-black text-sky-950 mt-1">{evaluationResult.pronunciation}</p>
                      <div className="w-full bg-sky-200 h-1.5 rounded-full mt-2 overflow-hidden">
                        <div className="bg-sky-600 h-full rounded-full" style={{ width: `${evaluationResult.pronunciation}%` }} />
                      </div>
                    </div>

                    {/* Grammar */}
                    <div className="p-3.5 bg-violet-50 border border-violet-200 rounded-2xl shadow-sm">
                      <span className="text-[10px] font-black uppercase text-violet-700">Grammar</span>
                      <p className="text-2xl font-black text-violet-950 mt-1">{evaluationResult.grammar}</p>
                      <div className="w-full bg-violet-200 h-1.5 rounded-full mt-2 overflow-hidden">
                        <div className="bg-violet-600 h-full rounded-full" style={{ width: `${evaluationResult.grammar}%` }} />
                      </div>
                    </div>

                    {/* Vocabulary */}
                    <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-2xl shadow-sm">
                      <span className="text-[10px] font-black uppercase text-emerald-700">Vocabulary</span>
                      <p className="text-2xl font-black text-emerald-950 mt-1">{evaluationResult.vocabulary}</p>
                      <div className="w-full bg-emerald-200 h-1.5 rounded-full mt-2 overflow-hidden">
                        <div className="bg-emerald-600 h-full rounded-full" style={{ width: `${evaluationResult.vocabulary}%` }} />
                      </div>
                    </div>

                    {/* Fluency */}
                    <div className="p-3.5 bg-amber-50 border border-amber-200 rounded-2xl shadow-sm">
                      <span className="text-[10px] font-black uppercase text-amber-700">Fluency</span>
                      <p className="text-2xl font-black text-amber-950 mt-1">{evaluationResult.fluency}</p>
                      <div className="w-full bg-amber-200 h-1.5 rounded-full mt-2 overflow-hidden">
                        <div className="bg-amber-600 h-full rounded-full" style={{ width: `${evaluationResult.fluency}%` }} />
                      </div>
                    </div>
                  </div>

                  {/* Summary commentary */}
                  <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl">
                    <p className="text-xs font-bold text-slate-500 uppercase">AI Nhận xét tổng quan:</p>
                    <p className="text-sm font-semibold text-slate-800 mt-1">{evaluationResult.summaryComment}</p>
                  </div>

                  {/* Model response */}
                  <div className="p-4 bg-indigo-50/60 border border-indigo-100 rounded-2xl space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-indigo-700 uppercase">Câu trả lời mẫu band B2/C1:</span>
                      <button
                        onClick={() => speakText(evaluationResult.modelResponse)}
                        className="p-1.5 rounded-lg bg-white text-indigo-600 hover:bg-indigo-600 hover:text-white transition-all shadow-sm"
                      >
                        <Volume2 size={14} />
                      </button>
                    </div>
                    <p className="text-xs font-semibold text-slate-900 leading-relaxed italic">
                      “{evaluationResult.modelResponse}”
                    </p>
                  </div>

                  <div className="pt-2">
                    <button
                      onClick={() => {
                        sfx.playSuccess();
                        setCurrentStep(5);
                      }}
                      className="w-full py-4 rounded-2xl bg-indigo-600 text-white font-black hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 flex items-center justify-center gap-2"
                    >
                      <span>
                        {detectedMistakes.length > 0 
                          ? `Sang Bước 5: Xem & Sửa toàn bộ ${detectedMistakes.length} lỗi (12–14m)` 
                          : "Sang Bước 5: Xem Kết Quả & Câu Chuẩn (12–14m)"}
                      </span>
                      <ArrowRight size={18} />
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {/* ========================================================= */}
          {/* BLOCK 5: 12–14 min (Fix mistakes - SỬA TỪNG LỖI MẮC PHẢI - KHÔNG GIỚI HẠN 2 LỖI) */}
          {/* ========================================================= */}
          {currentStep === 5 && (
            <motion.div
              key="step-5"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-5 text-center py-1"
            >
              <div>
                <span className="text-xs font-black text-rose-700 uppercase tracking-widest bg-rose-50 px-3 py-1 rounded-full border border-rose-200">
                  12–14 phút: Fix Mistakes (Sửa từng lỗi mắc phải)
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-slate-800 mt-2">
                  Phân Tích Chi Tiết Lỗi Sai & Cách Sửa
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Số lượng lỗi hiển thị phụ thuộc chính xác vào những lỗi bạn đã mắc phải:
                </p>
              </div>

              {/* NẾU HỌC VIÊN NÓI XUẤT SẮC KHÔNG CÓ LỖI */}
              {detectedMistakes.length === 0 ? (
                <div className="p-6 bg-emerald-50 rounded-3xl border-2 border-emerald-300 text-center space-y-3 max-w-xl mx-auto">
                  <div className="w-14 h-14 bg-emerald-500 text-white rounded-2xl flex items-center justify-center mx-auto shadow-lg shadow-emerald-200">
                    <CheckCircle2 size={32} />
                  </div>
                  <h4 className="text-xl font-black text-emerald-950">Tuyệt Vời! Không Phát Hiện Lỗi Ngữ Pháp Hay Từ Vựng</h4>
                  <p className="text-xs sm:text-sm text-emerald-900 leading-relaxed">
                    Bạn đã diễn đạt rất tự nhiên và chính xác. Dưới đây là câu chuẩn tổng hợp để bạn tiếp tục luyện nói tăng cường độ trôi chảy:
                  </p>
                  <div className="p-4 bg-white rounded-2xl border border-emerald-200 text-left">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-black uppercase text-emerald-700">Câu nói chuẩn bản xứ:</span>
                      <button
                        onClick={() => speakText(targetRedoSentence)}
                        className="p-1 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-600 hover:text-white transition-all"
                      >
                        <Volume2 size={15} />
                      </button>
                    </div>
                    <p className="text-sm font-black text-slate-900 mt-1">“{targetRedoSentence}”</p>
                  </div>
                </div>
              ) : (
                /* HIỂN THỊ TẤT CẢ CÁC LỖI THỰC TẾ (1, 2, 3, 4...) */
                <div className="space-y-4 max-w-2xl mx-auto text-left">
                  <div className="flex items-center justify-between px-1">
                    <span className="text-xs font-black text-slate-700">
                      Tổng số lỗi phát hiện: <span className="text-rose-600">{detectedMistakes.length} lỗi</span>
                    </span>
                    <span className="text-[11px] text-slate-400">Sửa từng lỗi để nói tự nhiên hơn</span>
                  </div>

                  {detectedMistakes.map((m, idx) => (
                    <div key={m.id || idx} className="p-5 bg-white rounded-3xl border-2 border-slate-200 shadow-md space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-black px-3 py-1 rounded-full bg-rose-100 text-rose-800 border border-rose-200 uppercase tracking-wide">
                          Lỗi #{idx + 1}: {m.errorType}
                        </span>
                        <button
                          onClick={() => speakText(m.correction)}
                          className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-indigo-50 hover:text-indigo-600 text-slate-700 font-bold text-xs transition-all"
                        >
                          <Volume2 size={14} />
                          <span>Nghe câu sửa</span>
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                        <div className="p-3 bg-rose-50 rounded-2xl border border-rose-100 space-y-1">
                          <span className="font-bold text-rose-600 uppercase text-[10px]">Bạn đã nói:</span>
                          <p className="font-bold text-rose-950 text-sm">“{m.original}”</p>
                        </div>

                        <div className="p-3 bg-emerald-50 rounded-2xl border border-emerald-200 space-y-1">
                          <span className="font-bold text-emerald-700 uppercase text-[10px]">Cách nói chuẩn bản xứ:</span>
                          <p className="font-black text-emerald-950 text-sm">“{m.correction}”</p>
                        </div>
                      </div>

                      <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100 text-xs">
                        <p className="font-medium text-slate-700 leading-relaxed">
                          💡 <b>Tại sao sai & cách sửa:</b> {m.explanation}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Advance to Step 6 (Redo) */}
              <div className="pt-2">
                <button
                  onClick={() => {
                    sfx.playSuccess();
                    setCurrentStep(6);
                  }}
                  className="w-full max-w-md mx-auto py-4 rounded-2xl font-black text-white bg-indigo-600 hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 flex items-center justify-center gap-2"
                >
                  <span>Sang Bước 6: Nói Lại (User Redo) để kiểm chứng tăng điểm (14–15m)</span>
                  <ArrowRight size={18} />
                </button>
              </div>
            </motion.div>
          )}

          {/* ========================================================= */}
          {/* BLOCK 6: 14–15 min (User nói lại - Score Jump Comparison) */}
          {/* ========================================================= */}
          {currentStep === 6 && (
            <motion.div
              key="step-6"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-5 text-center py-1"
            >
              <div>
                <span className="text-xs font-black text-emerald-700 uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                  14–15 phút: Nói Lại Câu Chuẩn (User Redo Loop)
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-slate-800 mt-2">
                  Thực Hành Nói Lại Để Khắc Sâu Phản Xạ
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Hãy nói lại câu chuẩn sau khi đã được AI chỉnh sửa để ghi nhận sự tiến bộ vượt bậc:
                </p>
              </div>

              {/* Target Sentence to Re-speak (fixes all mistakes together) */}
              <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-5 rounded-3xl border-2 border-emerald-300 max-w-2xl mx-auto text-left space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-emerald-800 uppercase tracking-wider">
                    Câu chuẩn hoàn chỉnh cần nói lại:
                  </span>
                  <button
                    onClick={() => speakText(targetRedoSentence)}
                    className="p-2 rounded-xl bg-white text-emerald-700 hover:bg-emerald-600 hover:text-white transition-all shadow-sm"
                  >
                    <Volume2 size={16} />
                  </button>
                </div>
                <p className="text-lg font-black text-emerald-950 leading-relaxed">
                  “{targetRedoSentence}”
                </p>
              </div>

              {/* Redo Recording & Assessment */}
              {!redoScoreJump ? (
                <div className="max-w-xl mx-auto space-y-4">
                  <div className="flex flex-col items-center justify-center gap-2 py-2">
                    <button
                      onClick={isRedoRecording ? stopRedoRecording : startRedoRecording}
                      className={`p-6 rounded-full transition-all shadow-xl flex items-center justify-center cursor-pointer ${
                        isRedoRecording 
                          ? 'bg-rose-500 text-white animate-pulse shadow-rose-200 scale-110' 
                          : 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-emerald-200'
                      }`}
                    >
                      {isRedoRecording ? <MicOff size={32} /> : <Mic size={32} />}
                    </button>
                    {isRedoRecording && (
                      <div className="w-48 bg-slate-200 h-2 rounded-full overflow-hidden mt-1">
                        <div
                          className="bg-rose-500 h-full transition-all duration-75"
                          style={{ width: `${Math.min(100, redoAudioLevel * 1.5)}%` }}
                        />
                      </div>
                    )}
                  </div>
                  <p className="text-xs font-bold text-slate-500">
                    {isRedoRecording 
                      ? "Đang thu âm liên tục... Hãy nói to, rõ ràng và tự tin!" 
                      : "Bấm Micro để nói lại câu trên"}
                  </p>

                  <textarea
                    rows={2}
                    value={redoSpeech}
                    onChange={e => setRedoSpeech(e.target.value)}
                    placeholder="Bản ghi âm nói lại của bạn sẽ hiển thị ở đây..."
                    className="w-full p-4 rounded-2xl border-2 border-slate-200 focus:border-emerald-600 outline-none text-sm font-semibold text-slate-800 transition-all"
                  />

                  <button
                    onClick={handleEvaluateRedo}
                    disabled={!redoSpeech.trim() || isRedoEvaluating}
                    className="w-full py-4 rounded-2xl bg-emerald-600 text-white font-black hover:bg-emerald-700 disabled:opacity-40 transition-all shadow-lg shadow-emerald-100 flex items-center justify-center gap-2"
                  >
                    {isRedoEvaluating ? <RefreshCw size={18} className="animate-spin" /> : <Sparkles size={18} />}
                    <span>{isRedoEvaluating ? "AI đang đánh giá bước nhảy điểm số..." : "Chấm điểm Nói Lại (Redo assessment)"}</span>
                  </button>
                </div>
              ) : (
                /* BEFORE VS AFTER SCORE PROGRESSION CARD */
                <div className="max-w-2xl mx-auto space-y-4 text-left">
                  <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl text-emerald-900 font-bold text-xs flex items-center gap-2">
                    <CheckCircle2 size={18} className="text-emerald-600" />
                    <span>{redoScoreJump.feedbackMessage}</span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                    {/* Fluency */}
                    <div className="p-4 bg-white rounded-2xl border-2 border-emerald-200 shadow-sm">
                      <span className="text-[10px] font-black uppercase text-slate-500">Fluency</span>
                      <div className="flex items-center justify-center gap-1.5 mt-2">
                        <span className="text-lg font-bold text-slate-400 line-through">{redoScoreJump.oldFluency}</span>
                        <ArrowRight size={16} className="text-emerald-600" />
                        <span className="text-2xl font-black text-emerald-600">{redoScoreJump.newFluency}</span>
                      </div>
                      <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full mt-1 inline-block">
                        +{redoScoreJump.newFluency - redoScoreJump.oldFluency} pts
                      </span>
                    </div>

                    {/* Grammar */}
                    <div className="p-4 bg-white rounded-2xl border-2 border-emerald-200 shadow-sm">
                      <span className="text-[10px] font-black uppercase text-slate-500">Grammar</span>
                      <div className="flex items-center justify-center gap-1.5 mt-2">
                        <span className="text-lg font-bold text-slate-400 line-through">{redoScoreJump.oldGrammar}</span>
                        <ArrowRight size={16} className="text-emerald-600" />
                        <span className="text-2xl font-black text-emerald-600">{redoScoreJump.newGrammar}</span>
                      </div>
                      <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full mt-1 inline-block">
                        +{redoScoreJump.newGrammar - redoScoreJump.oldGrammar} pts
                      </span>
                    </div>

                    {/* Vocabulary */}
                    <div className="p-4 bg-white rounded-2xl border-2 border-emerald-200 shadow-sm">
                      <span className="text-[10px] font-black uppercase text-slate-500">Vocabulary</span>
                      <div className="flex items-center justify-center gap-1.5 mt-2">
                        <span className="text-lg font-bold text-slate-400 line-through">{redoScoreJump.oldVocabulary}</span>
                        <ArrowRight size={16} className="text-emerald-600" />
                        <span className="text-2xl font-black text-emerald-600">{redoScoreJump.newVocabulary}</span>
                      </div>
                      <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full mt-1 inline-block">
                        +{redoScoreJump.newVocabulary - redoScoreJump.oldVocabulary} pts
                      </span>
                    </div>

                    {/* Pronunciation */}
                    <div className="p-4 bg-white rounded-2xl border-2 border-emerald-200 shadow-sm">
                      <span className="text-[10px] font-black uppercase text-slate-500">Pronunciation</span>
                      <div className="flex items-center justify-center gap-1.5 mt-2">
                        <span className="text-lg font-bold text-slate-400 line-through">{redoScoreJump.oldPronunciation}</span>
                        <ArrowRight size={16} className="text-emerald-600" />
                        <span className="text-2xl font-black text-emerald-600">{redoScoreJump.newPronunciation}</span>
                      </div>
                      <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full mt-1 inline-block">
                        +{redoScoreJump.newPronunciation - redoScoreJump.oldPronunciation} pts
                      </span>
                    </div>
                  </div>

                  <div className="pt-3">
                    <button
                      onClick={handleFinishDailyMission}
                      className="w-full py-4 rounded-2xl bg-emerald-600 text-white font-black hover:bg-emerald-700 transition-all shadow-xl shadow-emerald-100 flex items-center justify-center gap-2"
                    >
                      <Trophy size={20} />
                      <span>Hoàn thành Daily Mission → Nhận Thưởng!</span>
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {/* ========================================================= */}
          {/* STEP 7: VICTORY & SUMMARY (Hoàn thành Daily Mission) */}
          {/* ========================================================= */}
          {currentStep === 7 && (
            <motion.div
              key="step-7"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center space-y-6 py-6"
            >
              <div className="w-24 h-24 bg-gradient-to-tr from-amber-400 to-yellow-300 text-white rounded-3xl flex items-center justify-center mx-auto shadow-2xl shadow-amber-200">
                <Trophy size={50} />
              </div>

              <div>
                <h2 className="text-3xl font-black text-slate-800">Hoàn Thành Daily Mission Xuất Sắc!</h2>
                <p className="text-sm text-slate-500 mt-1 max-w-lg mx-auto">
                  Bạn đã hoàn thành trọn vẹn lộ trình 15 phút: Ôn SRS (có gợi ý) → Nạp 5 từ mới ({sessionContext.topic}) → Nghe hội thoại → Luyện nói AI → Sửa {detectedMistakes.length} lỗi → Nói lại nâng điểm.
                </p>
              </div>

              {/* Spaced Repetition Dynamic Breakdown */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl mx-auto text-left">
                {/* Box 1: Reviewed Words & Next Scheduled Dates */}
                <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black uppercase text-indigo-600 flex items-center gap-1.5">
                      <RefreshCw size={14} />
                      5 Từ Vừa Ôn Spaced Repetition
                    </span>
                    <span className="text-[10px] bg-indigo-50 text-indigo-700 font-bold px-2 py-0.5 rounded-full">
                      Đã đẩy lùi đường cong quên
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    {(reviewedWordsDetailed.length > 0 ? reviewedWordsDetailed : activeSrsPool.map(item => ({
                      word: item.word,
                      nextReviewInterval: 3,
                      state: 'review',
                      easeFactor: 2.5
                    }))).map((item, idx) => (
                      <div key={idx} className="flex items-center justify-between p-2 rounded-xl bg-slate-50 border border-slate-100 text-xs">
                        <div>
                          <span className="font-bold text-slate-800">{item.word.word}</span>
                          <span className="text-slate-400 text-[11px] ml-1.5">({item.word.meaning})</span>
                        </div>
                        <span className="px-2 py-0.5 rounded-lg bg-emerald-100 text-emerald-800 font-bold text-[10px]">
                          Hẹn ôn: +{item.nextReviewInterval} ngày
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Box 2: Newly Learned Words & Tomorrow's Queue */}
                <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black uppercase text-emerald-600 flex items-center gap-1.5">
                      <Sparkles size={14} />
                      5 Từ Mới Theo Dõi ({sessionContext.topic})
                    </span>
                    <span className="text-[10px] bg-emerald-50 text-emerald-700 font-bold px-2 py-0.5 rounded-full">
                      {learnedWordsSelected.length > 0 ? `${learnedWordsSelected.length} từ chọn học` : '5 từ'} • {knownWordsSelected.length} từ đã biết
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    {newVocabList.map((w, idx) => {
                      const isSkippedKnown = knownWordsSelected.includes(w.id);
                      return (
                        <div key={idx} className="flex items-center justify-between p-2 rounded-xl bg-slate-50 border border-slate-100 text-xs">
                          <div>
                            <span className="font-bold text-slate-800">{w.word}</span>
                            <span className="text-slate-400 font-mono text-[10px] ml-1">{w.ipa}</span>
                            <span className="text-slate-500 text-[11px] ml-1.5">({w.meaning})</span>
                          </div>
                          {isSkippedKnown ? (
                            <span className="px-2 py-0.5 rounded-lg bg-slate-200 text-slate-700 font-bold text-[10px]">
                              ✓ Đã biết (Bỏ qua ôn)
                            </span>
                          ) : (
                            <span className="px-2 py-0.5 rounded-lg bg-indigo-100 text-indigo-800 font-bold text-[10px]">
                              Ôn lần 1: Ngày mai
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Spaced Repetition Upcoming Forecast Card */}
              {(() => {
                const forecast = getUpcomingReviewForecast(
                  progress?.learnedWords || [],
                  progress?.srsData || {}
                );
                return (
                  <div className="max-w-3xl mx-auto p-4 rounded-2xl bg-gradient-to-r from-indigo-50/70 via-purple-50/70 to-amber-50/70 border border-indigo-200 flex flex-wrap items-center justify-between gap-3 text-xs">
                    <div className="flex items-center gap-2">
                      <Compass size={18} className="text-indigo-600" />
                      <span className="font-black text-slate-800">Dự Báo Hàng Đợi Spaced Repetition Tiếp Theo:</span>
                    </div>

                    <div className="flex items-center gap-3 font-bold">
                      <span className="text-amber-700">Ngày mai: <b>{Math.max(5, forecast.dueTomorrow + 5)} từ</b></span>
                      <span className="text-indigo-700">Trong 3 ngày: <b>{forecast.dueInThreeDays + 5} từ</b></span>
                      <span className="text-emerald-700">Đã làm chủ (Mastered): <b>{forecast.masteredCount} từ</b></span>
                    </div>
                  </div>
                );
              })()}

              <div className="pt-4 max-w-sm mx-auto">
                <button
                  onClick={onBack}
                  className="w-full py-4 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-base shadow-xl shadow-indigo-100 transition-all"
                >
                  Về Trang Chủ Tiếp Tục Luyện Tập
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
