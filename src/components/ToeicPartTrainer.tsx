import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeft,
  Volume2,
  Square,
  Zap,
  Flame,
  Shield,
  Heart,
  CheckCircle2,
  XCircle,
  Sparkles,
  Clock,
  Headphones,
  BookOpen,
  Bot,
  Trophy,
  RotateCcw,
  Eye,
  EyeOff,
  SplitSquareHorizontal
} from 'lucide-react';
import {
  ToeicAccent,
  ToeicPartNumber,
  ToeicTierLevel,
  ToeicTrapType,
  UserProgress,
  WeaknessItem
} from '../types';
import { TOEIC_PART_DRILLS } from '../data/toeicPartDrills';
import { TOEIC_MOCK_EXAMS } from '../data/toeicExams';
import { ToeicQuestionItem } from '../data/toeicTypes';
import { ToeicPart1Scene } from './ToeicPart1Scene';
import { ToeicGraphicCard } from './ToeicGraphicCard';
import { multiAccentAudio } from '../utils/multiAccentAudio';
import { soundFx } from '../utils/soundFx';
import { triggerConfetti } from '../utils/confetti';
import { COLLECTIBLE_CARDS } from '../data/cardsData';
import { explainQuestionAI } from '../services/aiService';

interface ToeicPartTrainerProps {
  onBack: () => void;
  progress: UserProgress;
  initialPart?: ToeicPartNumber | 'all';
  initialTier?: ToeicTierLevel;
  initialMode?: 'drill' | 'sniper' | 'boss';
  roadmapNodeId?: string;
  onUpdateProgress: (partial: Partial<UserProgress>) => void;
  onAddWeakness?: (w: WeaknessItem) => void;
}

const TRAP_LABELS: Record<ToeicTrapType, string> = {
  word_form: 'Bẫy Từ Loại (Word Form)',
  homophone: 'Bẫy Đồng Âm / Lặp Âm',
  tense_voice: 'Bẫy Thì & Bị Động / Đảo Ngữ',
  paraphrase_miss: 'Bẫy Biến Hình Từ Đồng Nghĩa (Paraphrase)',
  inference_error: 'Bẫy Suy Luận Sai / Đọc Chéo',
  preposition_conj: 'Bẫy Giới Từ & Liên Từ',
  vocab_meaning: 'Từ Vựng & Cụm Cố Định ETS',
  indirect_response: 'Bẫy Câu Trả Lời Gián Tiếp Part 2'
};

export const ToeicPartTrainer: React.FC<ToeicPartTrainerProps> = ({
  onBack,
  progress,
  initialPart = 'all',
  initialTier = 1,
  initialMode = 'drill',
  roadmapNodeId,
  onUpdateProgress,
  onAddWeakness
}) => {
  const [mode, setMode] = useState<'drill' | 'sniper' | 'boss'>(initialMode);
  const [selectedPart, setSelectedPart] = useState<ToeicPartNumber | 'all'>(
    initialMode === 'sniper' ? 5 : initialPart
  );
  const [selectedTier, setSelectedTier] = useState<ToeicTierLevel | 'all'>(
    initialMode === 'boss' ? initialTier : 'all'
  );
  const [accentOverride, setAccentOverride] = useState<ToeicAccent | 'auto'>('auto');
  const [audioRate, setAudioRate] = useState<number>(1.0);
  const [showTranscript, setShowTranscript] = useState<boolean>(false);

  // Active question index & stats
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [hiddenIndices, setHiddenIndices] = useState<number[]>([]); // 50/50 card perk
  const [fiftyFiftyUsed, setFiftyFiftyUsed] = useState<boolean>(false);

  // Dopamine Combo / Sniper / Boss states
  const [combo, setCombo] = useState<number>(0);
  const [sessionXp, setSessionXp] = useState<number>(0);
  const [correctCount, setCorrectCount] = useState<number>(0);
  const [sniperTimeLeft, setSniperTimeLeft] = useState<number>(15);
  const [headshotBanner, setHeadshotBanner] = useState<boolean>(false);

  // Boss Battle 3-Heart / HP states
  const equippedCard = COLLECTIBLE_CARDS.find(c => c.id === progress.equippedCardId);
  const hasShieldPerk = equippedCard?.perkType === 'streak_shield';
  const hasFiftyFiftyPerk =
    equippedCard?.rarity === 'SSR' ||
    equippedCard?.rarity === 'SR' ||
    equippedCard?.perkType === 'combo_bonus';

  const maxHearts = hasShieldPerk ? 4 : 3;
  const [hearts, setHearts] = useState<number>(maxHearts);
  const [sessionStatus, setSessionStatus] = useState<'playing' | 'won' | 'lost'>('playing');

  // Audio playback state
  const [isPlayingAudio, setIsPlayingAudio] = useState<boolean>(false);
  const [activeTurnIdx, setActiveTurnIdx] = useState<number>(-1);

  // AI Explainer state
  const [aiExplain, setAiExplain] = useState<any>(null);
  const [loadingAi, setLoadingAi] = useState<boolean>(false);

  const confettiRef = useRef<HTMLCanvasElement | null>(null);
  const questionStartTimeRef = useRef<number>(Date.now());

  // Build unified pool combining dedicated drills & non-overlapping Part 5/Listening items for rich variety
  const allAvailablePool = useMemo(() => {
    const extraExamItems = TOEIC_MOCK_EXAMS[0].questions.filter(q => q.part === 5 || q.part === 2);
    const merged = [...TOEIC_PART_DRILLS];
    extraExamItems.forEach(item => {
      if (!merged.some(m => m.question === item.question)) {
        merged.push(item);
      }
    });
    return merged;
  }, []);

  const deck: ToeicQuestionItem[] = useMemo(() => {
    let filtered = allAvailablePool;

    if (mode === 'sniper') {
      filtered = filtered.filter(q => q.part === 5);
    } else if (mode === 'boss') {
      const targetTier = selectedTier === 'all' ? initialTier : selectedTier;
      const tierMatches = filtered.filter(q => q.tier <= targetTier && q.tier >= Math.max(1, targetTier - 1));
      filtered = tierMatches.length >= 8 ? tierMatches : filtered;
      return [...filtered].sort((a, b) => b.tier - a.tier).slice(0, 10);
    } else {
      if (selectedPart !== 'all') {
        filtered = filtered.filter(q => q.part === selectedPart);
      }
      if (selectedTier !== 'all') {
        filtered = filtered.filter(q => q.tier === selectedTier);
      }
    }

    return filtered.length > 0 ? filtered : allAvailablePool.slice(0, 10);
  }, [allAvailablePool, mode, selectedPart, selectedTier, initialTier]);

  const currentQuestion = deck[currentIndex] || deck[0];

  // Reset per question
  useEffect(() => {
    multiAccentAudio.stop();
    setIsPlayingAudio(false);
    setActiveTurnIdx(-1);
    setSelectedOption(null);
    setHiddenIndices([]);
    setShowTranscript(false);
    setHeadshotBanner(false);
    setAiExplain(null);
    questionStartTimeRef.current = Date.now();
    if (mode === 'sniper') {
      setSniperTimeLeft(prev => Math.max(12, Math.min(25, prev === 0 ? 15 : 15)));
    }
  }, [currentIndex, mode, selectedPart, selectedTier]);

  // Cleanup audio on unmount
  useEffect(() => {
    return () => {
      multiAccentAudio.stop();
    };
  }, []);

  // Sniper Blitz Countdown Timer
  useEffect(() => {
    if (mode !== 'sniper' || sessionStatus !== 'playing' || selectedOption !== null) return;
    const timer = setInterval(() => {
      setSniperTimeLeft(prev => {
        if (prev <= 1) {
          handleAnswer(-1); // Timeout counts as wrong
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [mode, sessionStatus, selectedOption, currentIndex]);

  const handlePlayAudio = () => {
    if (!currentQuestion) return;
    if (isPlayingAudio) {
      multiAccentAudio.stop();
      setIsPlayingAudio(false);
      setActiveTurnIdx(-1);
      return;
    }

    setIsPlayingAudio(true);
    if (currentQuestion.dialogueTurns && currentQuestion.dialogueTurns.length > 0) {
      const turns = accentOverride === 'auto'
        ? currentQuestion.dialogueTurns
        : currentQuestion.dialogueTurns.map(t => ({ ...t, accent: accentOverride }));

      multiAccentAudio.playDialogueTurns(turns, {
        rate: audioRate,
        onTurnStart: idx => setActiveTurnIdx(idx),
        onComplete: () => {
          setIsPlayingAudio(false);
          setActiveTurnIdx(-1);
        }
      });
    } else if (currentQuestion.audioScript) {
      const accent = accentOverride === 'auto' ? (currentQuestion.accent || 'US') : accentOverride;
      multiAccentAudio.speakSingle(currentQuestion.audioScript, {
        accent,
        rate: audioRate,
        onEnd: () => setIsPlayingAudio(false)
      });
    }
  };

  const handleUseFiftyFifty = () => {
    if (!currentQuestion || selectedOption !== null || fiftyFiftyUsed) return;
    soundFx.playFever(0.35);
    const wrongIndices = currentQuestion.options
      .map((_, i) => i)
      .filter(i => i !== currentQuestion.correctAnswer);
    const toHide = wrongIndices.sort(() => Math.random() - 0.5).slice(0, currentQuestion.options.length === 3 ? 1 : 2);
    setHiddenIndices(toHide);
    setFiftyFiftyUsed(true);
  };

  const handleAnswer = (optionIdx: number) => {
    if (selectedOption !== null || !currentQuestion || sessionStatus !== 'playing') return;

    multiAccentAudio.stop();
    setIsPlayingAudio(false);
    setSelectedOption(optionIdx);

    const elapsedSec = Math.max(1, Math.round((Date.now() - questionStartTimeRef.current) / 1000));
    const isCorrect = optionIdx === currentQuestion.correctAnswer;

    // Update part telemetry stats
    const existingStats = progress.toeicPartStats?.[currentQuestion.part] || {
      attempted: 0,
      correct: 0,
      avgTimeSec: elapsedSec
    };
    const nextAttempted = existingStats.attempted + 1;
    const nextCorrect = existingStats.correct + (isCorrect ? 1 : 0);
    const nextAvgTime = Math.round(
      (existingStats.avgTimeSec * existingStats.attempted + elapsedSec) / nextAttempted
    );

    const updatedPartStats = {
      ...(progress.toeicPartStats || {}),
      [currentQuestion.part]: {
        attempted: nextAttempted,
        correct: nextCorrect,
        avgTimeSec: nextAvgTime
      }
    };

    if (isCorrect) {
      const nextCombo = combo + 1;
      setCombo(nextCombo);
      setCorrectCount(prev => prev + 1);
      soundFx.playCorrect(nextCombo);

      const isHeadshot = mode === 'sniper' && elapsedSec <= 5;
      if (isHeadshot) {
        setHeadshotBanner(true);
        setSniperTimeLeft(prev => Math.min(25, prev + 2));
      }

      const multiplier = nextCombo >= 5 ? 2 : nextCombo >= 3 ? 1.5 : 1;
      const earned = Math.round((mode === 'boss' ? 20 : 12) * multiplier);
      setSessionXp(prev => prev + earned);

      onUpdateProgress({
        xp: (progress.xp || 0) + earned,
        weeklyLeagueXp: (progress.weeklyLeagueXp || 0) + earned,
        maxCombo: Math.max(progress.maxCombo || 0, nextCombo),
        sniperBestCombo: mode === 'sniper'
          ? Math.max(progress.sniperBestCombo || 0, nextCombo)
          : progress.sniperBestCombo,
        toeicPartStats: updatedPartStats
      });
    } else {
      soundFx.playWrong();
      setCombo(0);

      onUpdateProgress({ toeicPartStats: updatedPartStats });

      // Automatically log to Sổ Tay Bẫy TOEIC
      if (onAddWeakness) {
        onAddWeakness({
          id: `toeic_trap_${currentQuestion.id}_${Date.now()}`,
          type: currentQuestion.trapType === 'vocab_meaning' || currentQuestion.trapType === 'paraphrase_miss'
            ? 'vocabulary'
            : currentQuestion.part <= 4
            ? 'pronunciation'
            : 'grammar',
          title: `[TOEIC Part ${currentQuestion.part}] ${TRAP_LABELS[currentQuestion.trapType]}`,
          description: `${currentQuestion.quickRule3s} — ${currentQuestion.explanationVi}`,
          exampleError: optionIdx >= 0 ? `Đã chọn: ${currentQuestion.options[optionIdx]}` : 'Hết giờ chưa chọn đáp án',
          correction: `Đáp án đúng: ${currentQuestion.options[currentQuestion.correctAnswer]}`,
          occurredCount: 1,
          lastOccurred: Date.now(),
          mastered: false
        });
      }

      if (mode === 'boss') {
        const remainingHearts = hearts - 1;
        setHearts(remainingHearts);
        if (remainingHearts <= 0) {
          setSessionStatus('lost');
        }
      }
    }
  };

  const handleNext = () => {
    soundFx.playTap(0.25);
    if (currentIndex < deck.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      // Finished deck
      const accuracy = Math.round((correctCount / deck.length) * 100);
      const passedBoss = mode === 'boss' && hearts > 0 && accuracy >= 70;
      setSessionStatus(mode === 'boss' && !passedBoss ? 'lost' : 'won');

      if (passedBoss || mode !== 'boss') {
        soundFx.playLevelUp();
        triggerConfetti(confettiRef.current, 80);

        const nextNodes = roadmapNodeId
          ? Array.from(new Set([...(progress.completedRoadmapNodes || []), roadmapNodeId]))
          : progress.completedRoadmapNodes;

        const targetTier = selectedTier === 'all' ? initialTier : selectedTier;
        const nextBosses = passedBoss
          ? Array.from(new Set([...(progress.bossesDefeated || []), targetTier]))
          : progress.bossesDefeated;

        const unlockedNextTier = passedBoss && targetTier < 5
          ? (Math.max(progress.toeicTier || 1, targetTier + 1) as ToeicTierLevel)
          : progress.toeicTier;

        onUpdateProgress({
          completedRoadmapNodes: nextNodes,
          bossesDefeated: nextBosses,
          toeicTier: unlockedNextTier,
          gems: (progress.gems || 60) + (passedBoss ? 15 : 3),
          xp: (progress.xp || 0) + (passedBoss ? 100 : 25)
        });
      }
    }
  };

  const handleAskAI = async () => {
    if (!currentQuestion || loadingAi) return;
    setLoadingAi(true);
    try {
      const ctx = currentQuestion.passages?.map(p => p.body).join('\n\n') || currentQuestion.audioScript || '';
      const res = await explainQuestionAI(
        currentQuestion.question,
        currentQuestion.options,
        currentQuestion.options[currentQuestion.correctAnswer],
        selectedOption !== null && selectedOption >= 0 ? currentQuestion.options[selectedOption] : null,
        ctx
      );
      setAiExplain(res);
    } catch {
      setAiExplain({
        whyCorrect: currentQuestion.explanationVi,
        distractorAnalysis: currentQuestion.quickRule3s,
        testTip: currentQuestion.paraphraseNote || 'Luôn gạch chân từ khóa bị biến hình đồng nghĩa.'
      });
    } finally {
      setLoadingAi(false);
    }
  };

  const restartSession = () => {
    soundFx.playTap();
    setCurrentIndex(0);
    setSelectedOption(null);
    setHearts(maxHearts);
    setCorrectCount(0);
    setSessionXp(0);
    setCombo(0);
    setFiftyFiftyUsed(false);
    setSessionStatus('playing');
  };

  const renderHighlightedBody = (body: string) => {
    const quote = selectedOption !== null ? currentQuestion?.evidenceQuote : undefined;
    if (!quote || quote.length < 6) {
      return <p className="whitespace-pre-line leading-relaxed text-sm text-slate-700">{body}</p>;
    }
    const idx = body.toLowerCase().indexOf(quote.toLowerCase().slice(0, 28));
    if (idx === -1) {
      return <p className="whitespace-pre-line leading-relaxed text-sm text-slate-700">{body}</p>;
    }
    const endIdx = Math.min(body.length, idx + quote.length);
    return (
      <p className="whitespace-pre-line leading-relaxed text-sm text-slate-700">
        {body.slice(0, idx)}
        <mark className="bg-amber-200 text-slate-950 font-bold px-1 rounded">
          {body.slice(idx, endIdx)}
        </mark>
        {body.slice(endIdx)}
      </p>
    );
  };

  const hasReadingPassages = Boolean(currentQuestion?.passages && currentQuestion.passages.length > 0);
  const isListeningPart = currentQuestion ? currentQuestion.part <= 4 : false;
  const bossHpPct = Math.max(0, Math.round(((deck.length - correctCount) / deck.length) * 100));

  return (
    <div className={`max-w-5xl mx-auto px-3 sm:px-4 py-3 space-y-4 relative ${
      combo >= 4 && mode === 'sniper' ? 'ring-2 ring-amber-400 rounded-3xl p-3 bg-amber-50/20' : ''
    }`}>
      <canvas ref={confettiRef} className="fixed inset-0 pointer-events-none z-50" />

      {/* Top Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200">
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              multiAccentAudio.stop();
              soundFx.playTap();
              onBack();
            }}
            className="p-2.5 rounded-2xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 flex items-center gap-1.5 text-xs font-bold active:scale-95"
          >
            <ArrowLeft size={16} />
            <span className="hidden xs:inline">Thoát</span>
          </button>

          <div>
            <h2 className="font-black text-sm sm:text-base text-slate-900 flex items-center gap-1.5">
              {mode === 'sniper' ? '⚡ Part 5 Sniper Blitz (15s)' : mode === 'boss' ? `👹 Boss Battle Cấp ${selectedTier === 'all' ? initialTier : selectedTier}` : '🎯 Luyện Chuyên Sâu TOEIC Part 1–7'}
            </h2>
            <p className="text-[11px] text-slate-500">
              Câu {currentIndex + 1} / {deck.length} • Part {currentQuestion?.part} (Cấp {currentQuestion?.tier})
            </p>
          </div>
        </div>

        {/* Mode & Telemetry Badges */}
        <div className="flex items-center gap-2 flex-wrap">
          {mode === 'boss' && (
            <div className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 font-black text-xs">
              {Array.from({ length: maxHearts }).map((_, i) => (
                <Heart
                  key={i}
                  size={14}
                  className={i < hearts ? 'fill-rose-500 text-rose-500' : 'text-slate-300'}
                />
              ))}
            </div>
          )}

          {mode === 'sniper' && (
            <div className={`flex items-center gap-1 px-3 py-1.5 rounded-xl font-black text-xs font-mono ${
              sniperTimeLeft <= 5 ? 'bg-rose-600 text-white animate-pulse' : 'bg-slate-900 text-amber-300'
            }`}>
              <Clock size={14} />
              <span>{sniperTimeLeft}s</span>
            </div>
          )}

          <div className={`flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-black ${
            combo >= 3 ? 'bg-amber-400 text-slate-950 shadow-sm' : 'bg-slate-100 text-slate-700'
          }`}>
            <Flame size={14} className={combo >= 3 ? 'fill-slate-950' : 'text-orange-500'} />
            <span>x{combo}</span>
          </div>

          <div className="px-2.5 py-1.5 rounded-xl bg-indigo-50 text-indigo-700 font-black text-xs">
            +{sessionXp} XP
          </div>
        </div>
      </div>

      {/* Mode & Filter Pills (Only in standard drill mode) */}
      {mode !== 'boss' && (
        <div className="bg-white p-2.5 rounded-2xl border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 overflow-x-auto">
            <button
              onClick={() => { setMode('drill'); setCurrentIndex(0); }}
              className={`px-3 py-1.5 rounded-xl text-xs font-black whitespace-nowrap ${
                mode === 'drill' ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600'
              }`}
            >
              🎯 Luyện Theo Part
            </button>
            <button
              onClick={() => { setMode('sniper'); setSelectedPart(5); setCurrentIndex(0); }}
              className={`px-3 py-1.5 rounded-xl text-xs font-black whitespace-nowrap ${
                mode === 'sniper' ? 'bg-amber-500 text-slate-950' : 'bg-slate-100 text-slate-600'
              }`}
            >
              ⚡ Part 5 Sniper (15s)
            </button>

            {mode === 'drill' && (['all', 1, 2, 3, 4, 5, 6, 7] as const).map(p => (
              <button
                key={p}
                onClick={() => { soundFx.playTap(); setSelectedPart(p); setCurrentIndex(0); }}
                className={`px-2.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap ${
                  selectedPart === p ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
                }`}
              >
                {p === 'all' ? 'Tất cả Parts' : `P${p}`}
              </button>
            ))}
          </div>

          {/* Multi-Accent Audio Controls */}
          {isListeningPart && (
            <div className="flex items-center gap-1.5 text-xs">
              <select
                value={accentOverride}
                onChange={e => setAccentOverride(e.target.value as any)}
                className="px-2 py-1 rounded-xl border border-slate-200 bg-slate-50 font-bold text-slate-700 text-xs outline-none"
                title="Chọn giọng đọc TOEIC"
              >
                <option value="auto">🎙️ Đa giọng Auto</option>
                <option value="US">🇺🇸 Mỹ (US)</option>
                <option value="UK">🇬🇧 Anh (UK)</option>
                <option value="AU">🇦🇺 Úc (AU)</option>
                <option value="CA">🇨🇦 Canada (CA)</option>
              </select>

              <select
                value={audioRate}
                onChange={e => setAudioRate(parseFloat(e.target.value))}
                className="px-2 py-1 rounded-xl border border-slate-200 bg-slate-50 font-bold text-slate-700 text-xs outline-none"
                title="Tốc độ nghe"
              >
                <option value={0.85}>0.85x</option>
                <option value={1.0}>1.0x</option>
                <option value={1.15}>1.15x</option>
                <option value={1.25}>1.25x</option>
              </select>
            </div>
          )}
        </div>
      )}

      {/* Boss HP Bar */}
      {mode === 'boss' && sessionStatus === 'playing' && (
        <div className="p-3.5 rounded-2xl bg-slate-900 text-white space-y-2 shadow-lg">
          <div className="flex items-center justify-between text-xs font-black">
            <span className="text-rose-400">👹 TRÙM CẤP {selectedTier === 'all' ? initialTier : selectedTier} — HP</span>
            <span>{bossHpPct}%</span>
          </div>
          <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden">
            <motion.div
              animate={{ width: `${bossHpPct}%` }}
              className="h-full bg-gradient-to-r from-rose-600 to-amber-500 rounded-full"
            />
          </div>
        </div>
      )}

      {/* Session Completed / Game Over Screen */}
      {sessionStatus !== 'playing' ? (
        <motion.div
          initial={{ scale: 0.94, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xl text-center space-y-5 max-w-lg mx-auto"
        >
          <div className={`w-16 h-16 rounded-2xl mx-auto flex items-center justify-center text-white shadow-lg ${
            sessionStatus === 'won' ? 'bg-gradient-to-tr from-emerald-500 to-teal-500' : 'bg-rose-500'
          }`}>
            {sessionStatus === 'won' ? <Trophy size={32} /> : <XCircle size={32} />}
          </div>

          <div className="space-y-1">
            <h3 className="text-2xl font-black text-slate-900">
              {sessionStatus === 'won'
                ? mode === 'boss' ? 'CHÚC MỪNG! ĐÃ HẠ GỤC BOSS!' : 'Hoàn Thành Chặng Luyện Tập!'
                : 'Hết Tim! Boss Vẫn Còn Sức'}
            </h3>
            <p className="text-sm text-slate-600">
              Đúng {correctCount}/{deck.length} câu ({Math.round((correctCount / deck.length) * 100)}%) • Kiếm được +{sessionXp} XP
            </p>
            {mode === 'boss' && sessionStatus === 'won' && (
              <p className="text-xs font-black text-amber-600 bg-amber-50 py-1.5 px-3 rounded-xl inline-block mt-2">
                🎁 Đã mở khóa cấp bậc tiếp theo & +15 Ngọc Tinh Thể!
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <button
              onClick={restartSession}
              className="py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-black text-xs flex items-center justify-center gap-1.5"
            >
              <RotateCcw size={15} /> Làm lại
            </button>
            <button
              onClick={onBack}
              className="py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xs shadow-md"
            >
              Quay về Lộ Trình
            </button>
          </div>
        </motion.div>
      ) : currentQuestion ? (
        /* ==================== ACTIVE QUESTION WORKSPACE (SPLIT-PANE FOR READING) ==================== */
        <div className={hasReadingPassages ? 'grid grid-cols-1 lg:grid-cols-2 gap-4 items-start' : 'max-w-2xl mx-auto space-y-4'}>
          {/* LEFT PANE (if Part 6/7 Passages) */}
          {hasReadingPassages && currentQuestion.passages && (
            <div className="bg-white rounded-3xl border border-slate-200 shadow-md p-4 sm:p-5 space-y-4 lg:sticky lg:top-20 max-h-[52vh] lg:max-h-[75vh] overflow-y-auto">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <span className="text-xs font-black text-indigo-700 flex items-center gap-1.5">
                  <SplitSquareHorizontal size={15} /> Tài liệu Đọc hiểu Part {currentQuestion.part}
                </span>
                <span className="text-[10px] font-bold text-slate-400">
                  {currentQuestion.passages.length > 1 ? `${currentQuestion.passages.length} văn bản đối chiếu` : 'Đoạn đơn'}
                </span>
              </div>

              {currentQuestion.passages.map((doc, dIdx) => (
                <div key={dIdx} className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
                  <div className="flex items-center justify-between gap-2 border-b border-slate-200 pb-1.5">
                    <span className="text-xs font-black text-slate-900">{doc.label}</span>
                    <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-indigo-100 text-indigo-800">
                      {doc.docType}
                    </span>
                  </div>
                  {doc.headerMeta && (
                    <p className="text-[11px] font-mono text-slate-500 border-b border-slate-200/60 pb-1.5">
                      {doc.headerMeta}
                    </p>
                  )}
                  {renderHighlightedBody(doc.body)}
                </div>
              ))}
            </div>
          )}

          {/* RIGHT PANE / CENTER CARD */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-md p-4 sm:p-6 space-y-4">
            {/* Part 1 SVG Visual */}
            {currentQuestion.part === 1 && currentQuestion.sceneId && (
              <ToeicPart1Scene sceneId={currentQuestion.sceneId} className="w-full h-52 sm:h-60" />
            )}

            {/* Part 3/4 Visual Table/Chart */}
            {currentQuestion.graphic && (
              <ToeicGraphicCard graphic={currentQuestion.graphic} />
            )}

            {/* Audio Player Widget for Parts 1–4 */}
            {isListeningPart && (
              <div className="p-3.5 rounded-2xl bg-gradient-to-r from-indigo-900 to-slate-900 text-white space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <button
                    onClick={handlePlayAudio}
                    className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs flex items-center gap-2 active:scale-95 transition-all"
                  >
                    {isPlayingAudio ? <Square size={14} className="fill-slate-950" /> : <Volume2 size={15} />}
                    <span>{isPlayingAudio ? 'Dừng Audio' : 'Phát Audio TOEIC'}</span>
                  </button>

                  <button
                    onClick={() => setShowTranscript(prev => !prev)}
                    className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold flex items-center gap-1"
                  >
                    {showTranscript ? <EyeOff size={14} /> : <Eye size={14} />}
                    <span>{showTranscript ? 'Ẩn lời thoại' : 'Xem Transcript'}</span>
                  </button>
                </div>

                {/* Dialogue Turns Indicator or Script Transcript */}
                {showTranscript && (
                  <div className="p-3 rounded-xl bg-white/10 text-xs leading-relaxed space-y-1.5 max-h-40 overflow-y-auto">
                    {currentQuestion.dialogueTurns ? (
                      currentQuestion.dialogueTurns.map((t, tIdx) => (
                        <p key={tIdx} className={activeTurnIdx === tIdx ? 'text-amber-300 font-bold' : 'text-slate-200'}>
                          <span className="font-black text-indigo-300">{t.speaker} ({t.accent}):</span> {t.text}
                        </p>
                      ))
                    ) : (
                      <p className="text-slate-200">{currentQuestion.audioScript}</p>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Headshot 3s Flash Badge */}
            <AnimatePresence>
              {headshotBanner && (
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="p-2 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 font-black text-xs text-center shadow-md"
                >
                  ⚡ HEADSHOT 3s! +2s THƯỞNG VÀO ĐỒNG HỒ!
                </motion.div>
              )}
            </AnimatePresence>

            {/* Question Prompt + Card 50/50 Perk */}
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-black text-sm sm:text-base text-slate-900 leading-snug">
                {currentQuestion.part <= 2 && selectedOption === null && !showTranscript
                  ? `🎧 Nghe băng Audio và chọn đáp án đúng cho câu hỏi Part ${currentQuestion.part}:`
                  : currentQuestion.question}
              </h3>

              {hasFiftyFiftyPerk && !fiftyFiftyUsed && selectedOption === null && (
                <button
                  onClick={handleUseFiftyFifty}
                  className="px-2.5 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-black text-[10px] whitespace-nowrap shadow-sm flex items-center gap-1 flex-shrink-0"
                  title={`Đặc quyền thẻ ${equippedCard?.title}`}
                >
                  <Sparkles size={12} /> 50/50
                </button>
              )}
            </div>

            {/* Options List */}
            <div className="space-y-2.5">
              {currentQuestion.options.map((opt, idx) => {
                const isHiddenByPerk = hiddenIndices.includes(idx);
                const isSelected = selectedOption === idx;
                const isCorrectOpt = idx === currentQuestion.correctAnswer;

                // Hide full Part 1/2 option texts until revealed or transcript toggled
                const displayOpt =
                  currentQuestion.part <= 2 && selectedOption === null && !showTranscript
                    ? `Đáp án (${String.fromCharCode(65 + idx)})`
                    : opt;

                let cardStyle = 'bg-white border-slate-200 hover:border-indigo-400 text-slate-800';
                if (isHiddenByPerk) {
                  cardStyle = 'bg-slate-100 border-slate-100 text-slate-300 opacity-40 cursor-not-allowed line-through';
                } else if (selectedOption !== null) {
                  if (isCorrectOpt) {
                    cardStyle = 'bg-emerald-50 border-emerald-500 text-emerald-950 ring-1 ring-emerald-400';
                  } else if (isSelected) {
                    cardStyle = 'bg-rose-50 border-rose-500 text-rose-900';
                  } else {
                    cardStyle = 'bg-slate-50 border-slate-200 text-slate-400 opacity-65';
                  }
                }

                return (
                  <button
                    key={idx}
                    disabled={selectedOption !== null || isHiddenByPerk}
                    onClick={() => handleAnswer(idx)}
                    className={`w-full p-3.5 rounded-2xl border-2 text-left font-bold text-xs sm:text-sm transition-all flex items-center justify-between gap-2 min-h-[48px] active:scale-[0.99] ${cardStyle}`}
                  >
                    <span>{displayOpt}</span>
                    {selectedOption !== null && isCorrectOpt && (
                      <CheckCircle2 size={18} className="text-emerald-600 flex-shrink-0" />
                    )}
                    {selectedOption !== null && isSelected && !isCorrectOpt && (
                      <XCircle size={18} className="text-rose-600 flex-shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Instant 3-Second Rule Feedback & AI Explainer */}
            {selectedOption !== null && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5"
              >
                <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-xs font-black text-amber-950">
                  ⚡ Mẹo 3 giây: {currentQuestion.quickRule3s}
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">{currentQuestion.explanationVi}</p>
                {currentQuestion.paraphraseNote && (
                  <p className="text-[11px] font-bold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-lg inline-block">
                    🔄 Paraphrase: {currentQuestion.paraphraseNote}
                  </p>
                )}

                {aiExplain && (
                  <div className="p-3 rounded-xl bg-white border border-indigo-200 text-xs space-y-1 text-slate-700">
                    <p className="font-black text-indigo-700">🤖 Phân tích từ Gia sư AI:</p>
                    <p>{aiExplain.whyCorrect}</p>
                    {aiExplain.distractorAnalysis && <p className="text-slate-600">{aiExplain.distractorAnalysis}</p>}
                  </div>
                )}

                <div className="flex items-center justify-between gap-2 pt-1">
                  <button
                    onClick={handleAskAI}
                    disabled={loadingAi}
                    className="px-3 py-2.5 rounded-xl bg-white border border-indigo-200 hover:bg-indigo-50 text-indigo-700 font-bold text-xs flex items-center gap-1.5"
                  >
                    <Bot size={15} />
                    <span>{loadingAi ? 'AI đang phân tích...' : 'Hỏi Gia Sư AI'}</span>
                  </button>

                  <button
                    onClick={handleNext}
                    className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xs shadow-md active:scale-95 transition-all"
                  >
                    {currentIndex < deck.length - 1 ? 'Câu tiếp theo →' : 'Hoàn tất chặng ✓'}
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
};
