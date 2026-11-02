import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Zap, 
  Flame, 
  Timer, 
  Trophy, 
  Sparkles, 
  Award, 
  RotateCcw, 
  ArrowLeft, 
  Volume2, 
  VolumeX, 
  CheckCircle2, 
  XCircle, 
  Play, 
  Pause, 
  Headphones, 
  Coffee, 
  CloudRain, 
  Flame as FireIcon, 
  Brain, 
  Gift, 
  Check, 
  ChevronRight, 
  AlertCircle,
  HelpCircle,
  Compass,
  Star,
  Shuffle
} from 'lucide-react';
import { vocabulary as staticVocabulary, Word } from '../data/vocabulary';
import { UserProgress } from '../types';

export interface NeuroLearningHubProps {
  progress?: UserProgress;
  customWords?: Word[];
  onBack: () => void;
  onAddXp: (amount: number) => void;
  onNavigateToView?: (view: string) => void;
}

// Procedural Web Audio Ambient Generator for Focus Room
class AmbientSoundEngine {
  private ctx: AudioContext | null = null;
  private rainNode: AudioNode | null = null;
  private alphaNode: OscillatorNode | null = null;
  private isRunning = false;

  private init() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  startRain(volume = 0.2) {
    try {
      this.init();
      if (!this.ctx) return;
      this.stopRain();

      // White/Pink noise buffer
      const bufferSize = this.ctx.sampleRate * 2;
      const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        output[i] = (b0 + b1 + b2) * 0.11;
      }

      const whiteNoise = this.ctx.createBufferSource();
      whiteNoise.buffer = noiseBuffer;
      whiteNoise.loop = true;

      // Lowpass filter for smooth rainfall sensation
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(800, this.ctx.currentTime);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(volume, this.ctx.currentTime);

      whiteNoise.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);

      whiteNoise.start();
      this.rainNode = whiteNoise;
    } catch {
      // Audio fallback
    }
  }

  stopRain() {
    try {
      if (this.rainNode) {
        (this.rainNode as any).stop();
        this.rainNode.disconnect();
        this.rainNode = null;
      }
    } catch {}
  }

  startAlphaWaves(volume = 0.08) {
    try {
      this.init();
      if (!this.ctx) return;
      this.stopAlphaWaves();

      // 10 Hz Binaural beat base carrier
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(196, this.ctx.currentTime); // G3

      // LFO for 10Hz Alpha pulse
      const lfo = this.ctx.createOscillator();
      const lfoGain = this.ctx.createGain();
      lfo.frequency.setValueAtTime(10, this.ctx.currentTime);
      lfoGain.gain.setValueAtTime(0.04, this.ctx.currentTime);
      lfo.connect(gain.gain);

      gain.gain.setValueAtTime(volume, this.ctx.currentTime);
      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      lfo.start();
      this.alphaNode = osc;
    } catch {}
  }

  stopAlphaWaves() {
    try {
      if (this.alphaNode) {
        this.alphaNode.stop();
        this.alphaNode.disconnect();
        this.alphaNode = null;
      }
    } catch {}
  }

  stopAll() {
    this.stopRain();
    this.stopAlphaWaves();
  }
}

const ambientEngine = new AmbientSoundEngine();

// Grammar Reflex Questions Pool
const GRAMMAR_QUESTIONS = [
  {
    id: 1,
    prompt: "Neither the supervisor nor the employees _____ informed about the policy change.",
    options: ["was", "were", "is", "has been"],
    correctAnswer: 1,
    rule: "Quy tắc: Với cấu trúc 'Neither A nor B', động từ chia theo chủ ngữ gần nhất (employees là số nhiều -> were)."
  },
  {
    id: 2,
    prompt: "She is thoroughly accustomed to _____ under high pressure.",
    options: ["work", "working", "worked", "be worked"],
    correctAnswer: 1,
    rule: "Quy tắc: Cụm 'be/get accustomed to + V-ing' mang nghĩa quen với việc gì."
  },
  {
    id: 3,
    prompt: "If I _____ his phone number yesterday, I would have called him immediately.",
    options: ["had", "had had", "have had", "would have"],
    correctAnswer: 1,
    rule: "Quy tắc: Câu điều kiện loại 3 diễn tả sự việc trái ngược quá khứ: Mệnh đề If dùng Past Perfect (had had)."
  },
  {
    id: 4,
    prompt: "The marketing director recommended that everyone _____ on time for tomorrow's briefing.",
    options: ["is", "was", "be", "are"],
    correctAnswer: 2,
    rule: "Quy tắc: Giả định thức (Subjunctive) sau động từ 'recommend that + S + (should) V-nguyên thể' -> be."
  },
  {
    id: 5,
    prompt: "There are very _____ opportunities left for applicants who miss the deadline.",
    options: ["few", "a few", "little", "a little"],
    correctAnswer: 0,
    rule: "Quy tắc: 'Few + danh từ đếm được số nhiều' mang nghĩa tiêu cực (rất ít, hầu như không còn)."
  },
  {
    id: 6,
    prompt: "He admitted _____ confidential information to the competitor.",
    options: ["to leak", "leaking", "leaked", "leak"],
    correctAnswer: 1,
    rule: "Quy tắc: Động từ 'admit + V-ing' mang nghĩa thừa nhận đã làm việc gì."
  },
  {
    id: 7,
    prompt: "Hardly had we started our journey _____ it began to rain heavily.",
    options: ["than", "when", "then", "that"],
    correctAnswer: 1,
    rule: "Quy tắc: Đảo ngữ thời gian: 'Hardly / Scarcely + had + S + V3/ed + WHEN + S + V2/ed'."
  },
  {
    id: 8,
    prompt: "The committee is responsible _____ allocating the annual research budget.",
    options: ["to", "for", "with", "about"],
    correctAnswer: 1,
    rule: "Quy tắc: Giới từ cố định: 'responsible for + V-ing/Noun' (chịu trách nhiệm về điều gì)."
  }
];

// Daily Idioms Data
const DAILY_IDIOMS = [
  {
    id: 'bite-the-bullet',
    idiom: "Bite the bullet",
    ipa: "/baɪt ðə ˈbʊl.ɪt/",
    meaningVi: "Cắn răng chịu đựng, dũng cảm đối mặt với điều khó khăn",
    origin: "Bắt nguồn từ thời chiến khi thương binh phải cắn vào viên đạn chì để giảm đau khi phẫu thuật dã chiến.",
    dialogue: {
      speakerA: "I really don't want to tell my boss that the project failed.",
      speakerB: "You have to bite the bullet and be honest. It's the only way forward."
    },
    practiceQuestion: {
      sentence: "Stop procrastinating your exam revision! It's time to _____ and study.",
      options: ["bite the bullet", "break the ice", "spill the beans"],
      correct: 0
    }
  },
  {
    id: 'break-the-ice',
    idiom: "Break the ice",
    ipa: "/breɪk ði aɪs/",
    meaningVi: "Phá vỡ bầu không khí ngượng ngùng lúc mới gặp gỡ",
    origin: "Hình ảnh những con tàu phá băng mở đường cho tàu buôn lưu thông tại các cảng biển mùa đông.",
    dialogue: {
      speakerA: "The meeting started so awkwardly, nobody said a word.",
      speakerB: "Until David cracked a joke and broke the ice!"
    },
    practiceQuestion: {
      sentence: "Playing a quick fun game is a great way to _____ at a new workshop.",
      options: ["burn the bridge", "break the ice", "cost an arm and a leg"],
      correct: 1
    }
  },
  {
    id: 'see-eye-to-eye',
    idiom: "See eye to eye",
    ipa: "/siː aɪ tuː aɪ/",
    meaningVi: "Đồng thuận, cùng chung quan điểm và góc nhìn",
    origin: "Hình ảnh hai người nhìn thẳng vào mắt nhau với sự thấu hiểu tuyệt đối.",
    dialogue: {
      speakerA: "My brother and I rarely see eye to eye on politics.",
      speakerB: "That's common! As long as you respect each other's opinions."
    },
    practiceQuestion: {
      sentence: "Though they argue often, the co-founders always _____ on the company's vision.",
      options: ["see eye to eye", "hit the sack", "let the cat out"],
      correct: 0
    }
  }
];

export const NeuroLearningHub: React.FC<NeuroLearningHubProps> = ({
  progress,
  customWords,
  onBack,
  onAddXp,
  onNavigateToView
}) => {
  const [activeTab, setActiveTab] = useState<'hub' | 'speed_blitz' | 'grammar_duel' | 'pomodoro' | 'idiom'>('hub');

  // Combined vocabulary
  const allVocab = useMemo(() => {
    return [...staticVocabulary, ...(customWords || [])];
  }, [customWords]);

  // Sound play
  const speakWord = (text: string) => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'en-US';
      window.speechSynthesis.speak(u);
    }
  };

  // -------------------------------------------------------------
  // TAB 1: SPEED VOCAB BLITZ (60s)
  // -------------------------------------------------------------
  const [blitzRunning, setBlitzRunning] = useState<boolean>(false);
  const [blitzTimeLeft, setBlitzTimeLeft] = useState<number>(60);
  const [blitzScore, setBlitzScore] = useState<number>(0);
  const [blitzCombo, setBlitzCombo] = useState<number>(0);
  const [blitzMaxCombo, setBlitzMaxCombo] = useState<number>(0);
  const [blitzCorrectCount, setBlitzCorrectCount] = useState<number>(0);
  const [blitzTotalCount, setBlitzTotalCount] = useState<number>(0);
  const [blitzFinished, setBlitzFinished] = useState<boolean>(false);

  // Blitz Question
  const [blitzQuestion, setBlitzQuestion] = useState<{
    targetWord: Word;
    options: string[];
    correctAnswer: number;
  } | null>(null);

  const generateBlitzQuestion = () => {
    if (allVocab.length < 4) return;
    const targetIdx = Math.floor(Math.random() * allVocab.length);
    const target = allVocab[targetIdx];

    // Pick 3 random distractors
    const distractors: string[] = [];
    while (distractors.length < 3) {
      const rand = allVocab[Math.floor(Math.random() * allVocab.length)];
      if (rand.id !== target.id && !distractors.includes(rand.meaning)) {
        distractors.push(rand.meaning);
      }
    }

    const options = [target.meaning, ...distractors].sort(() => Math.random() - 0.5);
    const correctIdx = options.indexOf(target.meaning);

    setBlitzQuestion({
      targetWord: target,
      options,
      correctAnswer: correctIdx
    });
  };

  const startBlitz = () => {
    setBlitzScore(0);
    setBlitzCombo(0);
    setBlitzMaxCombo(0);
    setBlitzCorrectCount(0);
    setBlitzTotalCount(0);
    setBlitzTimeLeft(60);
    setBlitzFinished(false);
    setBlitzRunning(true);
    generateBlitzQuestion();
  };

  // Timer loop
  useEffect(() => {
    if (!blitzRunning) return;
    const interval = setInterval(() => {
      setBlitzTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          setBlitzRunning(false);
          setBlitzFinished(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [blitzRunning]);

  const handleBlitzAnswer = (selectedIdx: number) => {
    if (!blitzQuestion || !blitzRunning) return;
    setBlitzTotalCount(prev => prev + 1);

    if (selectedIdx === blitzQuestion.correctAnswer) {
      // Combo boost
      const newCombo = blitzCombo + 1;
      setBlitzCombo(newCombo);
      if (newCombo > blitzMaxCombo) setBlitzMaxCombo(newCombo);

      const multiplier = newCombo >= 5 ? 3 : newCombo >= 3 ? 2 : 1;
      const points = 10 * multiplier;
      setBlitzScore(prev => prev + points);
      setBlitzCorrectCount(prev => prev + 1);
      speakWord(blitzQuestion.targetWord.word);
    } else {
      // Reset combo
      setBlitzCombo(0);
    }

    generateBlitzQuestion();
  };

  const handleClaimBlitzReward = () => {
    const earnedXp = Math.min(100, Math.floor(blitzScore / 10));
    onAddXp(earnedXp);
    setActiveTab('hub');
  };

  // -------------------------------------------------------------
  // TAB 2: GRAMMAR REFLEX DUEL (90s)
  // -------------------------------------------------------------
  const [grammarRunning, setGrammarRunning] = useState<boolean>(false);
  const [grammarTimeLeft, setGrammarTimeLeft] = useState<number>(90);
  const [grammarScore, setGrammarScore] = useState<number>(0);
  const [grammarCurrentIdx, setGrammarCurrentIdx] = useState<number>(0);
  const [grammarAnswerFeedback, setGrammarAnswerFeedback] = useState<{
    selected: number;
    correct: boolean;
    rule: string;
  } | null>(null);
  const [grammarFinished, setGrammarFinished] = useState<boolean>(false);

  const startGrammarDuel = () => {
    setGrammarTimeLeft(90);
    setGrammarScore(0);
    setGrammarCurrentIdx(0);
    setGrammarAnswerFeedback(null);
    setGrammarFinished(false);
    setGrammarRunning(true);
  };

  useEffect(() => {
    if (!grammarRunning) return;
    const interval = setInterval(() => {
      setGrammarTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          setGrammarRunning(false);
          setGrammarFinished(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [grammarRunning]);

  const handleGrammarAnswer = (optIdx: number) => {
    if (grammarAnswerFeedback || !grammarRunning) return;
    const q = GRAMMAR_QUESTIONS[grammarCurrentIdx];
    const isCorrect = optIdx === q.correctAnswer;

    if (isCorrect) {
      setGrammarScore(prev => prev + 15);
    }

    setGrammarAnswerFeedback({
      selected: optIdx,
      correct: isCorrect,
      rule: q.rule
    });

    setTimeout(() => {
      setGrammarAnswerFeedback(null);
      if (grammarCurrentIdx + 1 < GRAMMAR_QUESTIONS.length) {
        setGrammarCurrentIdx(prev => prev + 1);
      } else {
        setGrammarRunning(false);
        setGrammarFinished(true);
      }
    }, 2200);
  };

  // -------------------------------------------------------------
  // TAB 3: POMODORO LO-FI FOCUS STUDY ROOM
  // -------------------------------------------------------------
  const [pomoMinutes, setPomoMinutes] = useState<number>(25);
  const [pomoSeconds, setPomoSeconds] = useState<number>(0);
  const [pomoActive, setPomoActive] = useState<boolean>(false);
  const [rainEnabled, setRainEnabled] = useState<boolean>(false);
  const [alphaWavesEnabled, setAlphaWavesEnabled] = useState<boolean>(false);

  // Passive Vocabulary Immersion Stream
  const [pomoVocabIndex, setPomoVocabIndex] = useState<number>(0);
  const activePomoWord = allVocab[pomoVocabIndex] || allVocab[0];

  useEffect(() => {
    if (!pomoActive) return;
    const interval = setInterval(() => {
      if (pomoSeconds === 0) {
        if (pomoMinutes === 0) {
          setPomoActive(false);
          ambientEngine.stopAll();
          onAddXp(50);
          alert("Tuyệt vời! Bạn đã hoàn thành phiên tập trung sâu 25 phút (+50 XP)!");
          return;
        }
        setPomoMinutes(prev => prev - 1);
        setPomoSeconds(59);
      } else {
        setPomoSeconds(prev => prev - 1);
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [pomoActive, pomoMinutes, pomoSeconds]);

  // Cycle passive vocab every 12 seconds
  useEffect(() => {
    if (!pomoActive) return;
    const interval = setInterval(() => {
      setPomoVocabIndex(prev => (prev + 1) % allVocab.length);
    }, 12000);
    return () => clearInterval(interval);
  }, [pomoActive, allVocab]);

  const toggleRain = () => {
    if (rainEnabled) {
      ambientEngine.stopRain();
      setRainEnabled(false);
    } else {
      ambientEngine.startRain(0.2);
      setRainEnabled(true);
    }
  };

  const toggleAlphaWaves = () => {
    if (alphaWavesEnabled) {
      ambientEngine.stopAlphaWaves();
      setAlphaWavesEnabled(false);
    } else {
      ambientEngine.startAlphaWaves(0.08);
      setAlphaWavesEnabled(true);
    }
  };

  // -------------------------------------------------------------
  // TAB 4: DAILY IDIOM OF THE DAY
  // -------------------------------------------------------------
  const [currentIdiomIndex, setCurrentIdiomIndex] = useState<number>(0);
  const [idiomAnswered, setIdiomAnswered] = useState<boolean>(false);
  const [idiomSelectedOpt, setIdiomSelectedOpt] = useState<number | null>(null);
  const currentIdiom = DAILY_IDIOMS[currentIdiomIndex];

  // -------------------------------------------------------------
  // DAILY QUESTS & MYSTERY CHEST
  // -------------------------------------------------------------
  const [mysteryChestOpened, setMysteryChestOpened] = useState<boolean>(false);
  const [chestReward, setChestReward] = useState<number>(0);

  const dailyQuests = [
    {
      id: 'q1',
      title: 'Hoàn thành 1 Phiên 15p AI Coach',
      xp: 50,
      completed: (progress?.streak || 0) > 0,
      actionText: 'Làm ngay',
      targetView: 'daily_session'
    },
    {
      id: 'q2',
      title: 'Đạt tối thiểu 60 điểm Speed Blitz',
      xp: 30,
      completed: blitzScore >= 60,
      actionText: 'Bắt đầu',
      actionTab: 'speed_blitz'
    },
    {
      id: 'q3',
      title: 'Đọc 1 chương truyện song ngữ tương tác',
      xp: 40,
      completed: (progress?.learnedWords?.length || 0) >= 5,
      actionText: 'Vào đọc',
      targetView: 'stories_reader'
    },
    {
      id: 'q4',
      title: 'Thực hành điểm yếu trong Sổ tay',
      xp: 25,
      completed: (progress?.weaknesses?.some(w => w.mastered) || false),
      actionText: 'Luyện tập',
      targetView: 'weakness_notebook'
    }
  ];

  const completedQuestsCount = dailyQuests.filter(q => q.completed).length;

  const handleOpenChest = () => {
    if (mysteryChestOpened || completedQuestsCount < 2) return;
    const bonusXp = 80;
    setChestReward(bonusXp);
    setMysteryChestOpened(true);
    onAddXp(bonusXp);
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      ambientEngine.stopAll();
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8 font-sans">
      {/* Top Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          onClick={() => {
            ambientEngine.stopAll();
            if (activeTab === 'hub') {
              onBack();
            } else {
              setActiveTab('hub');
            }
          }}
          className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 transition-all font-bold text-sm shadow-sm"
        >
          <ArrowLeft size={16} />
          {activeTab === 'hub' ? 'Quay lại Trang Chủ' : 'Quay lại Neuro Hub'}
        </button>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-2xl bg-amber-500/10 text-amber-600 border border-amber-500/20 font-black text-xs">
            <Flame size={16} className="fill-amber-500" />
            <span>Streak {progress?.streak || 0} ngày</span>
          </div>

          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-2xl bg-yellow-500/10 text-yellow-600 border border-yellow-500/20 font-black text-xs">
            <Zap size={16} className="fill-yellow-500" />
            <span>{progress?.xp || 0} XP</span>
          </div>
        </div>
      </div>

      {/* ----------------------------------------------------------- */}
      {/* HUB MAIN DASHBOARD VIEW                                     */}
      {/* ----------------------------------------------------------- */}
      {activeTab === 'hub' && (
        <div className="space-y-8">
          {/* Hero Banner */}
          <div className="relative rounded-3xl p-6 sm:p-10 bg-gradient-to-r from-violet-950 via-slate-900 to-indigo-950 text-white shadow-2xl overflow-hidden border border-violet-500/20">
            <div className="relative z-10 max-w-2xl space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-xs font-bold text-violet-300">
                <Brain size={14} className="text-pink-400" />
                NEURO-LEARNING • KÍCH THÍCH PHẢN XẠ & DUY TRÌ ĐỘNG LỰC
              </div>

              <h1 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
                Đấu Trường Phản Xạ & Không Gian Tập Trung Sâu
              </h1>

              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                Tận dụng quy luật Dopamine và Spaced Repetition thông qua các thử thách chớp nhoáng 60s, đấu trường ngữ pháp 90s, phòng học Pomodoro sóng não và nhiệm vụ mở rương bí ẩn mỗi ngày.
              </p>
            </div>
          </div>

          {/* 4 Core Modes Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Mode 1: Speed Vocab Blitz */}
            <div
              onClick={() => {
                setActiveTab('speed_blitz');
                startBlitz();
              }}
              className="p-5 rounded-3xl bg-gradient-to-br from-amber-50 to-orange-50 dark:from-slate-900 dark:to-slate-800 border-2 border-amber-300 hover:border-amber-500 hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer group space-y-3 relative overflow-hidden"
            >
              <div className="w-12 h-12 rounded-2xl bg-amber-500 text-slate-950 flex items-center justify-center font-black group-hover:scale-110 transition-transform shadow-lg shadow-amber-500/20">
                <Zap size={24} className="fill-slate-950" />
              </div>
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase text-amber-700 dark:text-amber-400">Dopamine Rush</span>
                  <span className="text-[10px] bg-amber-400 text-slate-950 font-black px-2 py-0.5 rounded-full">60 Giây</span>
                </div>
                <h3 className="font-black text-slate-900 dark:text-white text-base mt-1">
                  Speed Vocab Blitz
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                  Đo tốc độ phản xạ nhận diện từ vựng cực nhanh kèm chuỗi Combo x2, x3 XP!
                </p>
              </div>
            </div>

            {/* Mode 2: Grammar Reflex Duel */}
            <div
              onClick={() => {
                setActiveTab('grammar_duel');
                startGrammarDuel();
              }}
              className="p-5 rounded-3xl bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-slate-900 dark:to-slate-800 border-2 border-indigo-300 hover:border-indigo-500 hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer group space-y-3 relative overflow-hidden"
            >
              <div className="w-12 h-12 rounded-2xl bg-indigo-600 text-white flex items-center justify-center font-bold group-hover:scale-110 transition-transform shadow-lg shadow-indigo-500/20">
                <Award size={24} />
              </div>
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase text-indigo-700 dark:text-indigo-400">Bẫy Đề Thi</span>
                  <span className="text-[10px] bg-indigo-100 text-indigo-800 font-black px-2 py-0.5 rounded-full">90 Giây</span>
                </div>
                <h3 className="font-black text-slate-900 dark:text-white text-base mt-1">
                  Grammar Reflex Duel
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                  Phản xạ nhanh các bẫy ngữ pháp VSTEP & CEFR, nhận giải thích siêu tốc 1 câu.
                </p>
              </div>
            </div>

            {/* Mode 3: Pomodoro Lo-Fi Study Room */}
            <div
              onClick={() => setActiveTab('pomodoro')}
              className="p-5 rounded-3xl bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-slate-900 dark:to-slate-800 border-2 border-emerald-300 hover:border-emerald-500 hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer group space-y-3 relative overflow-hidden"
            >
              <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center font-bold group-hover:scale-110 transition-transform shadow-lg shadow-emerald-500/20">
                <Coffee size={24} />
              </div>
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase text-emerald-700 dark:text-emerald-400">Deep Work</span>
                  <span className="text-[10px] bg-emerald-100 text-emerald-800 font-black px-2 py-0.5 rounded-full">25 Phút</span>
                </div>
                <h3 className="font-black text-slate-900 dark:text-white text-base mt-1">
                  Pomodoro Lo-Fi Room
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                  Môi trường học tập trung với âm thanh mưa rào, sóng não Alpha 10Hz và flashcards thụ động.
                </p>
              </div>
            </div>

            {/* Mode 4: Daily Idiom of the Day */}
            <div
              onClick={() => setActiveTab('idiom')}
              className="p-5 rounded-3xl bg-gradient-to-br from-pink-50 to-rose-50 dark:from-slate-900 dark:to-slate-800 border-2 border-pink-300 hover:border-pink-500 hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer group space-y-3 relative overflow-hidden"
            >
              <div className="w-12 h-12 rounded-2xl bg-pink-500 text-white flex items-center justify-center font-bold group-hover:scale-110 transition-transform shadow-lg shadow-pink-500/20">
                <Star size={24} className="fill-white" />
              </div>
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase text-pink-700 dark:text-pink-400">Bản Xứ Giao Tiếp</span>
                  <span className="text-[10px] bg-pink-100 text-pink-800 font-black px-2 py-0.5 rounded-full">Hàng Ngày</span>
                </div>
                <h3 className="font-black text-slate-900 dark:text-white text-base mt-1">
                  Idiom of the Day
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                  Nắm bắt thành ngữ và tiếng lóng chuẩn người bản xứ kèm audio và câu đố 10 giây.
                </p>
              </div>
            </div>
          </div>

          {/* Daily Quests & Mystery Chest Section */}
          <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="text-xs font-black uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                  Daily Quests System
                </span>
                <h3 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white">
                  Nhiệm Vụ Thói Quen Nhỏ & Rương Bí Ẩn Mỗi Ngày
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-500">
                  Tiến độ: {completedQuestsCount} / {dailyQuests.length} nhiệm vụ
                </span>
              </div>
            </div>

            {/* Quests List */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {dailyQuests.map((quest, qIdx) => (
                <div
                  key={quest.id}
                  className={`p-4 rounded-2xl border flex items-center justify-between gap-3 transition-all ${
                    quest.completed
                      ? 'bg-emerald-50/60 dark:bg-emerald-950/20 border-emerald-300 dark:border-emerald-800'
                      : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                      quest.completed ? 'bg-emerald-500 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-500'
                    }`}>
                      {quest.completed ? <Check size={18} /> : <span className="text-xs font-black">{qIdx + 1}</span>}
                    </div>
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100">{quest.title}</h4>
                      <span className="text-[11px] font-black text-amber-500">+{quest.xp} XP</span>
                    </div>
                  </div>

                  {!quest.completed && (
                    <button
                      onClick={() => {
                        if (quest.actionTab) {
                          setActiveTab(quest.actionTab as any);
                          if (quest.actionTab === 'speed_blitz') startBlitz();
                        } else if (quest.targetView && onNavigateToView) {
                          onNavigateToView(quest.targetView);
                        }
                      }}
                      className="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs"
                    >
                      {quest.actionText}
                    </button>
                  )}
                </div>
              ))}
            </div>

            {/* Mystery Chest Card */}
            <div className="p-6 rounded-3xl bg-gradient-to-r from-amber-500/10 via-purple-500/10 to-indigo-500/10 border-2 border-dashed border-amber-400/50 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4 text-center sm:text-left">
                <div className="w-16 h-16 rounded-2xl bg-amber-400 text-slate-950 flex items-center justify-center text-3xl shadow-lg shadow-amber-400/30">
                  🎁
                </div>
                <div>
                  <h4 className="font-black text-slate-900 dark:text-white text-base">
                    Rương Bí Ẩn Khoa Học Thói Quen (Mystery Chest)
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Hoàn thành từ 2 nhiệm vụ trở lên trong ngày để mở khóa phần thưởng bất ngờ (+80 XP)!
                  </p>
                </div>
              </div>

              <button
                onClick={handleOpenChest}
                disabled={mysteryChestOpened || completedQuestsCount < 2}
                className={`px-6 py-3 rounded-2xl font-black text-xs sm:text-sm transition-all shadow-lg ${
                  mysteryChestOpened
                    ? 'bg-emerald-500 text-white'
                    : completedQuestsCount >= 2
                    ? 'bg-gradient-to-r from-amber-400 to-orange-400 hover:scale-105 text-slate-950 animate-bounce'
                    : 'bg-slate-200 dark:bg-slate-800 text-slate-400 cursor-not-allowed'
                }`}
              >
                {mysteryChestOpened ? `Đã nhận +${chestReward} XP! 🎉` : completedQuestsCount >= 2 ? 'Mở Rương Ngay! ✨' : `Khóa (Cần thêm ${2 - completedQuestsCount})`}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ----------------------------------------------------------- */}
      {/* TAB 1 MODAL/VIEW: SPEED VOCAB BLITZ (60s)                    */}
      {/* ----------------------------------------------------------- */}
      {activeTab === 'speed_blitz' && (
        <div className="max-w-xl mx-auto p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl space-y-6">
          {/* Header Bar */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-10 h-10 rounded-2xl bg-amber-500 text-slate-950 flex items-center justify-center font-black">
                <Zap size={20} className="fill-slate-950" />
              </span>
              <div>
                <span className="text-[10px] font-black uppercase text-amber-500">Speed Blitz</span>
                <h3 className="font-black text-lg text-slate-900 dark:text-white">Thử Thách 60 Giây</h3>
              </div>
            </div>

            {/* Countdown Badge */}
            <div className={`px-4 py-2 rounded-2xl font-mono font-black text-lg flex items-center gap-1.5 ${
              blitzTimeLeft <= 10 ? 'bg-rose-500 text-white animate-pulse' : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-white'
            }`}>
              <Timer size={18} />
              <span>{blitzTimeLeft}s</span>
            </div>
          </div>

          {!blitzFinished ? (
            <div className="space-y-6">
              {/* Score & Combo Bar */}
              <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800">
                <div>
                  <span className="text-[10px] font-bold text-slate-400">Điểm số</span>
                  <p className="text-xl font-black text-amber-500">{blitzScore}</p>
                </div>

                <div className="text-center">
                  <span className="text-[10px] font-bold text-slate-400">Chuỗi Combo</span>
                  <div className="flex items-center justify-center gap-1 text-base font-black text-orange-500">
                    <Flame size={16} className={blitzCombo > 2 ? 'animate-bounce fill-orange-500' : ''} />
                    <span>x{blitzCombo >= 5 ? 3 : blitzCombo >= 3 ? 2 : 1} ({blitzCombo})</span>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-[10px] font-bold text-slate-400">Đã trả lời</span>
                  <p className="text-xl font-black text-indigo-500">{blitzTotalCount}</p>
                </div>
              </div>

              {/* Word Display */}
              {blitzQuestion && (
                <div className="text-center py-6 space-y-2 rounded-2xl bg-gradient-to-b from-indigo-50/50 to-purple-50/50 dark:from-slate-800/50 dark:to-slate-800/30 border border-indigo-100 dark:border-slate-800">
                  <span className="text-xs font-mono text-slate-400">
                    {blitzQuestion.targetWord.ipa || `/${blitzQuestion.targetWord.word.toLowerCase()}/`}
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-wide">
                    {blitzQuestion.targetWord.word}
                  </h2>
                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 font-bold">
                    {blitzQuestion.targetWord.type}
                  </span>
                </div>
              )}

              {/* 4 Options */}
              {blitzQuestion && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {blitzQuestion.options.map((opt, oIdx) => (
                    <button
                      key={oIdx}
                      onClick={() => handleBlitzAnswer(oIdx)}
                      className="p-4 rounded-2xl bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 hover:border-amber-500 hover:scale-[1.02] active:scale-95 transition-all text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100 text-left shadow-sm"
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ) : (
            /* Finished Card */
            <div className="text-center py-6 space-y-6">
              <div className="w-20 h-20 mx-auto rounded-3xl bg-amber-400 text-slate-950 flex items-center justify-center text-4xl shadow-xl shadow-amber-400/20">
                🏆
              </div>

              <div className="space-y-1">
                <h3 className="text-2xl font-black text-slate-900 dark:text-white">
                  Hoàn Thành Thử Thách Blitz!
                </h3>
                <p className="text-xs text-slate-500">
                  Tốc độ phản xạ kích thích vùng não ghi nhớ từ vựng siêu tốc.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                <div>
                  <span className="text-[10px] font-bold text-slate-400">Tổng điểm</span>
                  <p className="text-2xl font-black text-amber-500">{blitzScore}</p>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-slate-400">Max Combo</span>
                  <p className="text-2xl font-black text-orange-500">{blitzMaxCombo}</p>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-slate-400">Độ chính xác</span>
                  <p className="text-2xl font-black text-emerald-500">
                    {blitzTotalCount > 0 ? Math.round((blitzCorrectCount / blitzTotalCount) * 100) : 0}%
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={startBlitz}
                  className="flex-1 py-3 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-800 dark:text-slate-100 font-bold text-xs"
                >
                  Chơi lại (60s)
                </button>
                <button
                  onClick={handleClaimBlitzReward}
                  className="flex-1 py-3 rounded-2xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs sm:text-sm shadow-lg shadow-amber-500/20"
                >
                  Nhận thưởng (+{Math.min(100, Math.floor(blitzScore / 10))} XP)
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ----------------------------------------------------------- */}
      {/* TAB 2 MODAL/VIEW: GRAMMAR REFLEX DUEL (90s)                 */}
      {/* ----------------------------------------------------------- */}
      {activeTab === 'grammar_duel' && (
        <div className="max-w-2xl mx-auto p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-10 h-10 rounded-2xl bg-indigo-600 text-white flex items-center justify-center font-bold">
                <Award size={20} />
              </span>
              <div>
                <span className="text-[10px] font-black uppercase text-indigo-500">Grammar Duel</span>
                <h3 className="font-black text-lg text-slate-900 dark:text-white">
                  Câu {grammarCurrentIdx + 1} / {GRAMMAR_QUESTIONS.length}
                </h3>
              </div>
            </div>

            <div className={`px-4 py-2 rounded-2xl font-mono font-black text-lg flex items-center gap-1.5 ${
              grammarTimeLeft <= 15 ? 'bg-rose-500 text-white animate-pulse' : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-white'
            }`}>
              <Timer size={18} />
              <span>{grammarTimeLeft}s</span>
            </div>
          </div>

          {!grammarFinished ? (
            <div className="space-y-6">
              {/* Question Card */}
              <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 text-center">
                <p className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-relaxed">
                  "{GRAMMAR_QUESTIONS[grammarCurrentIdx].prompt}"
                </p>
              </div>

              {/* Options */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {GRAMMAR_QUESTIONS[grammarCurrentIdx].options.map((opt, oIdx) => {
                  let optStyle = 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-indigo-500';
                  if (grammarAnswerFeedback) {
                    if (oIdx === GRAMMAR_QUESTIONS[grammarCurrentIdx].correctAnswer) {
                      optStyle = 'bg-emerald-500 text-white border-emerald-500 font-black';
                    } else if (oIdx === grammarAnswerFeedback.selected && !grammarAnswerFeedback.correct) {
                      optStyle = 'bg-rose-500 text-white border-rose-500';
                    } else {
                      optStyle = 'opacity-40 border-slate-200 dark:border-slate-700';
                    }
                  }

                  return (
                    <button
                      key={oIdx}
                      disabled={grammarAnswerFeedback !== null}
                      onClick={() => handleGrammarAnswer(oIdx)}
                      className={`p-4 rounded-2xl border-2 text-xs sm:text-sm font-bold text-left transition-all ${optStyle}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {/* Instant Rule Pop-Card */}
              <AnimatePresence>
                {grammarAnswerFeedback && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className={`p-4 rounded-2xl border text-xs sm:text-sm font-medium ${
                      grammarAnswerFeedback.correct
                        ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 text-emerald-800 dark:text-emerald-200'
                        : 'bg-amber-50 dark:bg-amber-950/40 border-amber-300 text-amber-800 dark:text-amber-200'
                    }`}
                  >
                    <span className="font-bold">Mẹo ngữ pháp: </span>
                    {grammarAnswerFeedback.rule}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <div className="text-center py-6 space-y-6">
              <div className="w-20 h-20 mx-auto rounded-3xl bg-indigo-600 text-white flex items-center justify-center text-4xl shadow-xl shadow-indigo-500/20">
                🎯
              </div>

              <div className="space-y-1">
                <h3 className="text-2xl font-black text-slate-900 dark:text-white">
                  Hoàn Thành Grammar Reflex Duel!
                </h3>
                <p className="text-xs text-slate-500">
                  Điểm số đạt được: <span className="font-bold text-indigo-600 text-sm">{grammarScore} điểm</span>
                </p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={startGrammarDuel}
                  className="flex-1 py-3 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-800 dark:text-slate-100 font-bold text-xs"
                >
                  Luyện lại
                </button>
                <button
                  onClick={() => {
                    onAddXp(30);
                    setActiveTab('hub');
                  }}
                  className="flex-1 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xs sm:text-sm shadow-md"
                >
                  Xong (+30 XP)
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ----------------------------------------------------------- */}
      {/* TAB 3: POMODORO LO-FI FOCUS STUDY ROOM                      */}
      {/* ----------------------------------------------------------- */}
      {activeTab === 'pomodoro' && (
        <div className="max-w-2xl mx-auto p-6 sm:p-10 rounded-3xl bg-slate-900 text-white border border-slate-800 shadow-2xl space-y-8 text-center relative overflow-hidden">
          <div className="space-y-1">
            <span className="text-xs font-black uppercase text-emerald-400 tracking-wider">Focus Sanctuary</span>
            <h2 className="text-2xl font-black">Phòng Học Tập Trung Sóng Não & Lo-Fi</h2>
            <p className="text-xs text-slate-400">
              Kết hợp kỹ thuật Pomodoro 25 phút và âm thanh mưa rào giúp duy trì nhịp tập trung đỉnh cao.
            </p>
          </div>

          {/* Clock Display */}
          <div className="py-6">
            <div className="inline-block p-8 rounded-full border-4 border-emerald-500/30 bg-emerald-950/20 shadow-2xl shadow-emerald-500/10">
              <span className="text-5xl sm:text-6xl font-black font-mono tracking-wider text-emerald-400">
                {String(pomoMinutes).padStart(2, '0')}:{String(pomoSeconds).padStart(2, '0')}
              </span>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4">
            <button
              onClick={() => setPomoActive(!pomoActive)}
              className={`px-8 py-3.5 rounded-2xl font-black text-sm flex items-center gap-2 transition-all shadow-xl ${
                pomoActive
                  ? 'bg-rose-500 text-white hover:bg-rose-600'
                  : 'bg-emerald-500 text-slate-950 hover:bg-emerald-400'
              }`}
            >
              {pomoActive ? <Pause size={18} /> : <Play size={18} />}
              <span>{pomoActive ? 'Tạm dừng' : 'Bắt đầu 25 phút'}</span>
            </button>

            <button
              onClick={() => {
                setPomoActive(false);
                setPomoMinutes(25);
                setPomoSeconds(0);
              }}
              className="p-3.5 rounded-2xl bg-white/10 hover:bg-white/20 text-slate-300"
              title="Đặt lại đồng hồ"
            >
              <RotateCcw size={18} />
            </button>
          </div>

          {/* Procedural Soundscape Toggles */}
          <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={toggleRain}
              className={`px-4 py-2.5 rounded-2xl text-xs font-bold flex items-center gap-2 border transition-all ${
                rainEnabled
                  ? 'bg-blue-500/20 border-blue-400 text-blue-300'
                  : 'bg-white/5 border-white/10 text-slate-400 hover:text-white'
              }`}
            >
              <CloudRain size={16} />
              <span>Tiếng mưa rào: {rainEnabled ? 'BẬT' : 'TẮT'}</span>
            </button>

            <button
              onClick={toggleAlphaWaves}
              className={`px-4 py-2.5 rounded-2xl text-xs font-bold flex items-center gap-2 border transition-all ${
                alphaWavesEnabled
                  ? 'bg-purple-500/20 border-purple-400 text-purple-300'
                  : 'bg-white/5 border-white/10 text-slate-400 hover:text-white'
              }`}
            >
              <Brain size={16} />
              <span>Sóng não Alpha 10Hz: {alphaWavesEnabled ? 'BẬT' : 'TẮT'}</span>
            </button>
          </div>

          {/* Passive Vocabulary Immersion Stream Card */}
          {activePomoWord && (
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-left flex items-center justify-between gap-3">
              <div>
                <span className="text-[10px] font-bold text-slate-400">Từ vựng thẩm thấu thụ động:</span>
                <p className="text-sm font-bold text-emerald-300">
                  {activePomoWord.word} <span className="text-xs font-mono text-slate-400">{activePomoWord.ipa}</span>
                </p>
                <p className="text-xs text-slate-300">{activePomoWord.meaning}</p>
              </div>

              <button
                onClick={() => speakWord(activePomoWord.word)}
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-slate-300"
              >
                <Volume2 size={16} />
              </button>
            </div>
          )}
        </div>
      )}

      {/* ----------------------------------------------------------- */}
      {/* TAB 4: DAILY IDIOM OF THE DAY                               */}
      {/* ----------------------------------------------------------- */}
      {activeTab === 'idiom' && currentIdiom && (
        <div className="max-w-2xl mx-auto p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-10 h-10 rounded-2xl bg-pink-500 text-white flex items-center justify-center font-bold">
                <Star size={20} className="fill-white" />
              </span>
              <div>
                <span className="text-[10px] font-black uppercase text-pink-500">Bản Xứ Giao Tiếp</span>
                <h3 className="font-black text-lg text-slate-900 dark:text-white">Thành Ngữ Của Ngày</h3>
              </div>
            </div>

            <button
              onClick={() => {
                setCurrentIdiomIndex(prev => (prev + 1) % DAILY_IDIOMS.length);
                setIdiomAnswered(false);
                setIdiomSelectedOpt(null);
              }}
              className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-800 text-xs font-bold flex items-center gap-1.5"
            >
              <Shuffle size={14} />
              <span>Đổi thành ngữ khác</span>
            </button>
          </div>

          {/* Idiom Card */}
          <div className="p-6 rounded-3xl bg-gradient-to-r from-pink-50 to-rose-50 dark:from-slate-800 dark:to-slate-800 border border-pink-200 dark:border-slate-700 space-y-3 text-center">
            <div className="flex items-center justify-center gap-2">
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
                "{currentIdiom.idiom}"
              </h2>
              <button
                onClick={() => speakWord(currentIdiom.idiom)}
                className="p-2 rounded-full bg-pink-100 dark:bg-slate-700 text-pink-600 hover:scale-110 transition-transform"
              >
                <Volume2 size={16} />
              </button>
            </div>
            <p className="text-xs font-mono text-slate-500">{currentIdiom.ipa}</p>
            <p className="text-sm font-bold text-pink-700 dark:text-pink-300">{currentIdiom.meaningVi}</p>
          </div>

          {/* Origin & Dialogue */}
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 space-y-1">
              <span className="text-[11px] font-bold text-slate-400">Nguồn gốc thú vị:</span>
              <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                {currentIdiom.origin}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-indigo-50/50 dark:bg-slate-800/40 border border-indigo-100 dark:border-slate-800 space-y-2">
              <span className="text-[11px] font-bold text-indigo-500">Đối thoại thực tế:</span>
              <p className="text-xs text-slate-700 dark:text-slate-300">
                <span className="font-bold text-indigo-600">A:</span> "{currentIdiom.dialogue.speakerA}"
              </p>
              <p className="text-xs text-slate-700 dark:text-slate-300">
                <span className="font-bold text-pink-600">B:</span> "{currentIdiom.dialogue.speakerB}"
              </p>
            </div>
          </div>

          {/* 10-Second Quick Drill */}
          <div className="space-y-3 pt-2">
            <span className="text-xs font-black uppercase text-slate-500">Thử thách áp dụng 10 giây:</span>
            <p className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200">
              {currentIdiom.practiceQuestion.sentence}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {currentIdiom.practiceQuestion.options.map((opt, oIdx) => {
                let optClass = 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700';
                if (idiomAnswered) {
                  if (oIdx === currentIdiom.practiceQuestion.correct) {
                    optClass = 'bg-emerald-500 text-white border-emerald-500 font-bold';
                  } else if (oIdx === idiomSelectedOpt) {
                    optClass = 'bg-rose-500 text-white border-rose-500';
                  }
                }

                return (
                  <button
                    key={oIdx}
                    onClick={() => {
                      setIdiomSelectedOpt(oIdx);
                      setIdiomAnswered(true);
                      if (oIdx === currentIdiom.practiceQuestion.correct) {
                        onAddXp(15);
                      }
                    }}
                    className={`p-3 rounded-xl border text-xs font-bold transition-all ${optClass}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
