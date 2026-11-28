import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Flame, 
  Volume2, 
  ArrowLeft, 
  Sparkles, 
  CheckCircle2, 
  RotateCcw, 
  Zap, 
  Trophy, 
  Heart,
  ChevronRight,
  Bookmark,
  Award
} from 'lucide-react';
import { Word, vocabulary } from '../data/vocabulary';
import { toeicVocabulary, ToeicVocabWord } from '../data/toeicVocabulary';
import { ToeicTierLevel, UserProgress } from '../types';
import { calculateNextSrsState } from '../utils/srsEngine';
import { soundFx } from '../utils/soundFx';

interface SwipeVocabLabProps {
  onBack: () => void;
  progress: UserProgress;
  onUpdateProgress: (newProgress: Partial<UserProgress>) => void;
  onEquipCardBoost?: number;
  focusTier?: ToeicTierLevel;
  roadmapNodeId?: string;
}

export const SwipeVocabLab: React.FC<SwipeVocabLabProps> = ({
  onBack,
  progress,
  onUpdateProgress,
  onEquipCardBoost = 0,
  focusTier,
  roadmapNodeId
}) => {
  const [vocabSource, setVocabSource] = useState<'toeic' | 'general'>(
    progress.activeTrack === 'toeic' || focusTier ? 'toeic' : 'general'
  );
  // Vocabulary pool prioritized: unlearned first, then all
  const [deck, setDeck] = useState<(Word & Partial<ToeicVocabWord>)[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [combo, setCombo] = useState(0);
  const [maxComboSession, setMaxComboSession] = useState(0);
  const [feverActive, setFeverActive] = useState(false);
  const [feverTimeLeft, setFeverTimeLeft] = useState(0);
  const [sessionXpEarned, setSessionXpEarned] = useState(0);
  const [swipedCount, setSwipedCount] = useState(0);

  // Micro-Quiz state
  const [quizActive, setQuizActive] = useState(false);
  const [quizWord, setQuizWord] = useState<Word | null>(null);
  const [quizOptions, setQuizOptions] = useState<string[]>([]);
  const [quizTimer, setQuizTimer] = useState(6);
  const [quizAnswered, setQuizAnswered] = useState<boolean | null>(null);

  // Swipe animation direction
  const [swipeDirection, setSwipeDirection] = useState<'left' | 'right' | null>(null);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [touchDeltaX, setTouchDeltaX] = useState(0);

  // Floating XP notifications
  const [floatingXp, setFloatingXp] = useState<{ id: number; text: string; x: number; y: number }[]>([]);

  // Initialize deck based on selected source & optional TOEIC tier
  useEffect(() => {
    const baseList: (Word & Partial<ToeicVocabWord>)[] =
      vocabSource === 'toeic'
        ? focusTier
          ? toeicVocabulary.filter(w => w.tier <= focusTier)
          : toeicVocabulary
        : vocabulary;

    const unlearned = baseList.filter(w => !progress.learnedWords.includes(w.id));
    const pool = unlearned.length >= 8 ? unlearned : baseList;
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    setDeck(shuffled);
    setCurrentIndex(0);
  }, [vocabSource, focusTier]);

  // Fever Mode Countdown
  useEffect(() => {
    if (!feverActive) return;
    const interval = setInterval(() => {
      setFeverTimeLeft(prev => {
        if (prev <= 1) {
          setFeverActive(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [feverActive]);

  // Micro-Quiz Countdown
  useEffect(() => {
    if (!quizActive || quizAnswered !== null) return;
    const interval = setInterval(() => {
      setQuizTimer(prev => {
        if (prev <= 1) {
          handleQuizChoice('__TIMEOUT__');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [quizActive, quizAnswered]);

  const currentWord = deck[currentIndex];

  // Speech helper
  const speak = (text: string) => {
    soundFx.playTap(0.3);
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  // Play audio on new card reveal
  useEffect(() => {
    if (currentWord && !quizActive) {
      speak(currentWord.word);
    }
  }, [currentIndex, quizActive]);

  // Trigger floating XP effect
  const spawnFloatingXp = (amount: number, label = '') => {
    const id = Date.now() + Math.random();
    setFloatingXp(prev => [...prev, { id, text: `+${amount} XP ${label}`, x: 50 + (Math.random() * 20 - 10), y: 40 }]);
    setTimeout(() => {
      setFloatingXp(prev => prev.filter(item => item.id !== id));
    }, 1200);
  };

  // Trigger Micro-Quiz
  const triggerMicroQuiz = (lastWord: Word) => {
    const distractorSource = vocabSource === 'toeic' ? toeicVocabulary : vocabulary;
    const distractors = distractorSource
      .filter(w => w.id !== lastWord.id)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3)
      .map(w => w.meaning);
    const options = [lastWord.meaning, ...distractors].sort(() => Math.random() - 0.5);

    setQuizWord(lastWord);
    setQuizOptions(options);
    setQuizTimer(6);
    setQuizAnswered(null);
    setQuizActive(true);
    soundFx.playCombo(3);
  };

  // Handle Swipe Action (Right = Mastered, Left = Review)
  const handleSwipe = (direction: 'left' | 'right') => {
    if (!currentWord || quizActive) return;
    setSwipeDirection(direction);

    const isMastered = direction === 'right';
    const newSwipedTotal = swipedCount + 1;
    setSwipedCount(newSwipedTotal);

    if (isMastered) {
      // Correct / Mastered
      const nextCombo = combo + 1;
      setCombo(nextCombo);
      if (nextCombo > maxComboSession) setMaxComboSession(nextCombo);

      // Sound Escalation
      soundFx.playCorrect(nextCombo);

      // XP calculation with multipliers
      const multiplier = feverActive ? 2 : (nextCombo >= 5 ? 1.5 : 1);
      const baseEarn = Math.round(10 * multiplier * (1 + onEquipCardBoost / 100));
      setSessionXpEarned(prev => prev + baseEarn);
      spawnFloatingXp(baseEarn, nextCombo >= 3 ? `🔥x${nextCombo}` : '');

      // Check Fever Activation (Combo 5)
      if (nextCombo === 5 || (nextCombo > 5 && nextCombo % 5 === 0)) {
        setFeverActive(true);
        setFeverTimeLeft(prev => Math.min(prev + 20, 45));
        soundFx.playFever();
      }

      const now = Date.now();
      const updatedLearned = progress.learnedWords.includes(currentWord.id)
        ? progress.learnedWords
        : [...progress.learnedWords, currentWord.id];

      const existingFirstLearned = progress.vocabLearnedDates?.[currentWord.id];
      const nextSrs = calculateNextSrsState(
        currentWord.id,
        4,
        progress.srsData?.[currentWord.id],
        vocabSource === 'toeic' ? `toeic_tier_${currentWord.tier || focusTier || 1}` : 'core_swipe'
      );

      const updatedNodes =
        roadmapNodeId && newSwipedTotal >= 6
          ? Array.from(new Set([...(progress.completedRoadmapNodes || []), roadmapNodeId]))
          : progress.completedRoadmapNodes;

      onUpdateProgress({
        learnedWords: updatedLearned,
        lastActivity: { ...(progress.lastActivity || {}), [currentWord.id]: now },
        vocabLearnedDates: {
          ...(progress.vocabLearnedDates || {}),
          [currentWord.id]: existingFirstLearned || now
        },
        srsData: {
          ...(progress.srsData || {}),
          [currentWord.id]: nextSrs
        },
        xp: (progress.xp || 0) + baseEarn,
        weeklyLeagueXp: (progress.weeklyLeagueXp || 0) + baseEarn,
        totalSwipedWords: (progress.totalSwipedWords || 0) + 1,
        maxCombo: Math.max(progress.maxCombo || 0, nextCombo),
        ...(updatedNodes ? { completedRoadmapNodes: updatedNodes } : {})
      });
    } else {
      // Marked as needs review -> still enroll in library at weak SRS state so Daily Review surfaces it
      soundFx.playWrong();
      setCombo(0);
      const now = Date.now();
      const updatedLearned = progress.learnedWords.includes(currentWord.id)
        ? progress.learnedWords
        : [...progress.learnedWords, currentWord.id];
      const existingFirstLearned = progress.vocabLearnedDates?.[currentWord.id];
      const weakSrs = calculateNextSrsState(
        currentWord.id,
        1,
        progress.srsData?.[currentWord.id],
        vocabSource === 'toeic' ? `toeic_tier_${currentWord.tier || focusTier || 1}` : 'core_swipe'
      );
      onUpdateProgress({
        learnedWords: updatedLearned,
        lastActivity: { ...(progress.lastActivity || {}), [currentWord.id]: now },
        vocabLearnedDates: {
          ...(progress.vocabLearnedDates || {}),
          [currentWord.id]: existingFirstLearned || now
        },
        srsData: {
          ...(progress.srsData || {}),
          [currentWord.id]: weakSrs
        },
        totalSwipedWords: (progress.totalSwipedWords || 0) + 1
      });
    }

    // Check Micro-Quiz trigger every 3 cards
    setTimeout(() => {
      setSwipeDirection(null);
      setTouchDeltaX(0);

      if (newSwipedTotal % 3 === 0 && currentWord) {
        triggerMicroQuiz(currentWord);
      } else {
        advanceNextCard();
      }
    }, 280);
  };

  const advanceNextCard = () => {
    if (currentIndex < deck.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      // Loop with re-shuffle
      setDeck(prev => [...prev].sort(() => Math.random() - 0.5));
      setCurrentIndex(0);
    }
  };

  // Handle Micro-Quiz Answer
  const handleQuizChoice = (selectedMeaning: string) => {
    if (quizAnswered !== null || !quizWord) return;

    const isCorrect = selectedMeaning === quizWord.meaning;
    setQuizAnswered(isCorrect);

    if (isCorrect) {
      soundFx.playCorrect(combo + 2);
      soundFx.playCoinShower(5);
      const quizXp = feverActive ? 30 : 20;
      setSessionXpEarned(prev => prev + quizXp);
      spawnFloatingXp(quizXp, '⚡ SIÊU PHẢN XẠ!');

      // Reward 2 Gems on fast correct answers!
      const bonusGems = quizTimer >= 3 ? 2 : 1;
      onUpdateProgress({
        xp: (progress.xp || 0) + quizXp,
        weeklyLeagueXp: (progress.weeklyLeagueXp || 0) + quizXp,
        gems: (progress.gems || 0) + bonusGems
      });
    } else {
      soundFx.playWrong();
      setCombo(0);
    }

    setTimeout(() => {
      setQuizActive(false);
      advanceNextCard();
    }, 1200);
  };

  // Touch handlers for mobile gesture swipe
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const delta = e.touches[0].clientX - touchStartX;
    setTouchDeltaX(delta);
  };

  const handleTouchEnd = () => {
    if (touchDeltaX > 80) {
      handleSwipe('right');
    } else if (touchDeltaX < -80) {
      handleSwipe('left');
    }
    setTouchStartX(null);
    setTouchDeltaX(0);
  };

  return (
    <div className={`min-h-[85vh] flex flex-col justify-between max-w-lg mx-auto px-4 py-2 relative transition-all duration-300 ${
      feverActive ? 'ring-4 ring-amber-400 rounded-3xl shadow-2xl shadow-amber-400/30' : ''
    }`}>
      {/* Top Header Bar */}
      <div className="flex items-center justify-between py-2 border-b border-slate-100">
        <button
          onClick={() => { soundFx.playTap(); onBack(); }}
          className="p-2.5 rounded-2xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 transition-all flex items-center gap-1.5 active:scale-95"
        >
          <ArrowLeft size={18} />
          <span className="text-xs font-bold hidden xs:inline">Thoát</span>
        </button>

        {/* Combo & Fever Status */}
        <div className="flex items-center gap-2">
          {feverActive ? (
            <motion.div 
              animate={{ scale: [1, 1.05, 1] }} 
              transition={{ repeat: Infinity, duration: 0.8 }}
              className="flex items-center gap-1 px-3 py-1 bg-gradient-to-r from-amber-500 via-rose-500 to-amber-500 text-white rounded-full text-xs font-black shadow-lg shadow-amber-200"
            >
              <Zap size={14} className="fill-yellow-300 animate-spin" />
              <span>FEVER x2 XP ({feverTimeLeft}s)</span>
            </motion.div>
          ) : (
            <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black transition-all ${
              combo >= 3 
                ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-md shadow-orange-200' 
                : 'bg-slate-100 text-slate-700'
            }`}>
              <Flame size={14} className={combo >= 3 ? 'fill-yellow-300 animate-bounce' : 'text-slate-400'} />
              <span>{combo > 0 ? `Combo x${combo}` : '0 Combo'}</span>
            </div>
          )}

          {/* Session XP */}
          <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-black">
            <Sparkles size={13} className="text-indigo-500" />
            <span>+{sessionXpEarned} XP</span>
          </div>
        </div>
      </div>

      {/* Floating XP particle effects */}
      <div className="absolute inset-0 pointer-events-none z-50 overflow-hidden">
        {floatingXp.map(fx => (
          <motion.div
            key={fx.id}
            initial={{ opacity: 1, y: 0, scale: 0.9 }}
            animate={{ opacity: 0, y: -70, scale: 1.25 }}
            transition={{ duration: 1.1, ease: 'easeOut' }}
            className="absolute font-black text-amber-500 text-xl drop-shadow-md"
            style={{ left: `${fx.x}%`, top: `${fx.y}%` }}
          >
            {fx.text}
          </motion.div>
        ))}
      </div>

      {/* Source Filter Switcher: TOEIC vs General */}
      <div className="flex items-center justify-center gap-1.5 py-2">
        <button
          onClick={() => { soundFx.playTap(); setVocabSource('toeic'); }}
          className={`px-3 py-1 rounded-xl text-[11px] font-black transition-all ${
            vocabSource === 'toeic' ? 'bg-indigo-600 text-white shadow-sm' : 'bg-slate-100 text-slate-600'
          }`}
        >
          🏢 Từ vựng TOEIC ETS ({toeicVocabulary.length})
        </button>
        <button
          onClick={() => { soundFx.playTap(); setVocabSource('general'); }}
          className={`px-3 py-1 rounded-xl text-[11px] font-black transition-all ${
            vocabSource === 'general' ? 'bg-emerald-600 text-white shadow-sm' : 'bg-slate-100 text-slate-600'
          }`}
        >
          🌍 Giao Tiếp Cốt Lõi
        </button>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex items-center justify-center py-3 relative">
        <AnimatePresence mode="wait">
          {quizActive && quizWord ? (
            /* ================= MICRO-QUIZ MODAL ================= */
            <motion.div
              key="quiz"
              initial={{ scale: 0.85, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.85, opacity: 0 }}
              className="w-full bg-gradient-to-br from-indigo-900 via-indigo-950 to-slate-950 text-white p-6 rounded-3xl shadow-2xl border-2 border-indigo-500/50 space-y-5"
            >
              {/* Header with timer */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center font-black text-sm">
                    ⚡
                  </span>
                  <div>
                    <h4 className="font-black text-sm text-amber-300 uppercase tracking-wider">Phản Xạ Thần Tốc</h4>
                    <p className="text-[11px] text-slate-300">Chọn nghĩa đúng trong 5 giây</p>
                  </div>
                </div>
                <div className="text-xl font-black text-amber-400 font-mono bg-white/10 px-3 py-1 rounded-xl">
                  {quizTimer}s
                </div>
              </div>

              {/* Progress countdown line */}
              <div className="w-full h-1.5 bg-white/20 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: '100%' }}
                  animate={{ width: `${(quizTimer / 6) * 100}%` }}
                  transition={{ ease: 'linear', duration: 1 }}
                  className="h-full bg-gradient-to-r from-amber-400 to-rose-500 rounded-full"
                />
              </div>

              {/* Question Word */}
              <div className="text-center py-2">
                <span className="text-xs uppercase font-bold tracking-widest text-indigo-300">{quizWord.type}</span>
                <h3 className="text-3xl font-black text-white mt-1 tracking-tight">{quizWord.word}</h3>
                <p className="text-slate-400 text-sm font-mono mt-0.5">{quizWord.ipa}</p>
              </div>

              {/* Options */}
              <div className="space-y-2.5">
                {quizOptions.map((opt, idx) => {
                  let btnColor = 'bg-white/10 hover:bg-white/20 border-white/10 text-white';
                  if (quizAnswered !== null) {
                    if (opt === quizWord.meaning) {
                      btnColor = 'bg-emerald-500 border-emerald-400 text-white shadow-lg shadow-emerald-500/40';
                    } else {
                      btnColor = 'bg-white/5 opacity-40 border-transparent text-slate-400';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      disabled={quizAnswered !== null}
                      onClick={() => handleQuizChoice(opt)}
                      className={`w-full p-3.5 rounded-2xl border text-left font-bold text-sm transition-all flex items-center justify-between active:scale-[0.98] ${btnColor}`}
                    >
                      <span>{opt}</span>
                      <ChevronRight size={16} className="opacity-60" />
                    </button>
                  );
                })}
              </div>
            </motion.div>
          ) : currentWord ? (
            /* ================= SWIPEABLE VOCAB CARD ================= */
            <motion.div
              key={currentWord.id}
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ 
                scale: 1, 
                opacity: 1,
                x: swipeDirection === 'right' ? 300 : swipeDirection === 'left' ? -300 : touchDeltaX,
                rotate: touchDeltaX * 0.08
              }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
              className="w-full bg-white rounded-3xl shadow-xl border border-slate-200/80 p-6 flex flex-col justify-between select-none relative overflow-hidden"
              style={{ minHeight: '380px' }}
            >
              {/* Swipe Direction Indicators Overlay */}
              {touchDeltaX > 40 && (
                <div className="absolute top-4 right-4 bg-emerald-500 text-white px-3 py-1 rounded-full text-xs font-black shadow-md flex items-center gap-1 z-20">
                  <CheckCircle2 size={14} /> THUỘC RỒI (+10 XP)
                </div>
              )}
              {touchDeltaX < -40 && (
                <div className="absolute top-4 left-4 bg-rose-500 text-white px-3 py-1 rounded-full text-xs font-black shadow-md flex items-center gap-1 z-20">
                  <RotateCcw size={14} /> ÔN LẠI
                </div>
              )}

              {/* Card Header */}
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-xl bg-indigo-50 text-indigo-700 font-black text-xs">
                      {currentWord.topic}
                    </span>
                    <span className="px-2 py-0.5 rounded-lg bg-slate-100 text-slate-600 font-bold text-[10px] uppercase">
                      {currentWord.type}
                    </span>
                  </div>

                  <button
                    onClick={() => speak(currentWord.word)}
                    className="w-10 h-10 rounded-2xl bg-indigo-600 text-white flex items-center justify-center hover:bg-indigo-700 active:scale-95 transition-all shadow-md shadow-indigo-200"
                    title="Nghe phát âm bản xứ"
                  >
                    <Volume2 size={20} />
                  </button>
                </div>

                {/* Main Word Presentation */}
                <div className="text-center my-6">
                  <h2 className="text-4xl font-black text-slate-900 tracking-tight">
                    {currentWord.word}
                  </h2>
                  <p className="text-base text-indigo-600 font-mono font-medium mt-1">
                    {currentWord.ipa}
                  </p>
                  <div className="inline-block mt-3 px-4 py-1.5 rounded-2xl bg-amber-50 border border-amber-200 text-amber-950 font-black text-lg">
                    {currentWord.meaning}
                  </div>
                </div>
              </div>

              {/* Example Context & Sentence */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1.5 my-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider">
                    Ngữ cảnh thực tế
                  </span>
                  {currentWord.toeicBand && (
                    <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-800">
                      TOEIC {currentWord.toeicBand}+
                    </span>
                  )}
                </div>
                <p className="text-sm text-slate-800 font-medium leading-relaxed italic">
                  "{currentWord.example || currentWord.sentences?.[0] || 'Practice this word in daily workplace context.'}"
                </p>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {currentWord.exampleVi || currentWord.translations?.[0] || currentWord.meaning}
                </p>
                {currentWord.paraphrases && currentWord.paraphrases.length > 0 && (
                  <p className="text-[11px] font-bold text-emerald-700 pt-1">
                    🔄 Paraphrase ETS: {currentWord.paraphrases.join(' • ')}
                  </p>
                )}
              </div>

              {/* Micro Helper */}
              <div className="text-center text-[11px] text-slate-400 font-medium">
                👉 Vuốt phải: <span className="text-emerald-600 font-bold">Đã thuộc</span> | 👈 Vuốt trái: <span className="text-rose-500 font-bold">Ôn lại</span>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>

      {/* Bottom Action Controls (Thumb-Zone Friendly) */}
      <div className="grid grid-cols-2 gap-3 pt-2">
        <button
          onClick={() => handleSwipe('left')}
          disabled={quizActive}
          className="py-3.5 px-4 rounded-2xl border-2 border-rose-200 bg-rose-50 hover:bg-rose-100 active:scale-95 text-rose-700 font-black text-sm flex items-center justify-center gap-2 shadow-sm transition-all"
        >
          <RotateCcw size={18} />
          <span>Cần Ôn Lại</span>
        </button>

        <button
          onClick={() => handleSwipe('right')}
          disabled={quizActive}
          className="py-3.5 px-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 active:scale-95 text-white font-black text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-200 transition-all"
        >
          <CheckCircle2 size={18} />
          <span>Thuộc Rồi (+10 XP)</span>
        </button>
      </div>
    </div>
  );
};
