import React, { useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Clock,
  Flame,
  AlertTriangle,
  Library,
  Plus,
  Search,
  Sparkles,
  Trash2,
  Volume2,
  Zap,
  RotateCcw,
  Eye,
  Trophy,
  Filter
} from 'lucide-react';
import { UserProgress } from '../types';
import { UnifiedVocabWord, isToeicWord } from '../data/vocabRegistry';
import { Word } from '../data/vocabulary';
import {
  WordReviewState,
  computeWordMemoryHealth,
  getDailyReviewBuckets
} from '../utils/srsEngine';
import { multiAccentAudio } from '../utils/multiAccentAudio';
import { soundFx } from '../utils/soundFx';
import { triggerConfetti } from '../utils/confetti';

interface VocabLibraryAndReviewProps {
  onBack: () => void;
  initialTab?: 'review' | 'library';
  initialReviewMode?: 'mix' | 'recent' | 'forgetting';
  allVocabulary: UnifiedVocabWord[];
  customWords: Word[];
  progress: UserProgress;
  onGradeWord: (wordId: number, grade: number) => void;
  onAddCustomWord: (wordData: { word: string; meaning: string; type: string; topic: string; ipa: string }) => void;
  onDeleteWord: (wordId: number, isCustom: boolean) => void;
  onGoLearnSwipe: () => void;
}

type ReviewBucketMode = 'mix' | 'recent' | 'forgetting';
type LibraryFilter = 'all' | 'recent' | 'forgetting' | 'mastered' | 'toeic' | 'custom';

export const VocabLibraryAndReview: React.FC<VocabLibraryAndReviewProps> = ({
  onBack,
  initialTab = 'review',
  initialReviewMode = 'mix',
  allVocabulary,
  customWords,
  progress,
  onGradeWord,
  onAddCustomWord,
  onDeleteWord,
  onGoLearnSwipe
}) => {
  const confettiRef = useRef<HTMLCanvasElement | null>(null);
  const [activeTab, setActiveTab] = useState<'review' | 'library'>(initialTab);
  const [reviewMode, setReviewMode] = useState<ReviewBucketMode>(initialReviewMode);
  const [libraryFilter, setLibraryFilter] = useState<LibraryFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);

  const [newWord, setNewWord] = useState({
    word: '',
    meaning: '',
    type: 'noun',
    topic: 'TOEIC Personal',
    ipa: ''
  });

  // Review session state
  const [sessionIndex, setSessionIndex] = useState(0);
  const [isRevealed, setIsRevealed] = useState(false);
  const [sessionCompletedCount, setSessionCompletedCount] = useState(0);
  const [sessionFinished, setSessionFinished] = useState(false);
  const [quizSelected, setQuizSelected] = useState<string | null>(null);
  const [quizModeEnabled, setQuizModeEnabled] = useState(true);

  const customIdSet = useMemo(() => new Set(customWords.map(w => w.id)), [customWords]);

  const buckets = useMemo(() => {
    return getDailyReviewBuckets(
      allVocabulary,
      progress.learnedWords || [],
      progress.lastActivity || {},
      progress.srsData || {},
      progress.vocabLearnedDates || {},
      15
    );
  }, [allVocabulary, progress.learnedWords, progress.lastActivity, progress.srsData, progress.vocabLearnedDates]);

  const health = useMemo(() => {
    return computeWordMemoryHealth(
      allVocabulary,
      progress.learnedWords || [],
      progress.lastActivity || {},
      progress.srsData || {},
      progress.vocabLearnedDates || {}
    );
  }, [allVocabulary, progress.learnedWords, progress.lastActivity, progress.srsData, progress.vocabLearnedDates]);

  const activeDeck: WordReviewState[] = useMemo(() => {
    if (reviewMode === 'recent') return buckets.recentlyLearned;
    if (reviewMode === 'forgetting') return buckets.forgettingRisk;
    return buckets.smartDailyMix;
  }, [buckets, reviewMode]);

  const currentReviewItem = activeDeck[sessionIndex];
  const currentWord: UnifiedVocabWord | undefined = currentReviewItem?.word;

  const quizOptions = useMemo(() => {
    if (!currentWord) return [];
    const pool = allVocabulary.filter(w => w.id !== currentWord.id);
    const step = Math.max(1, Math.floor(pool.length / 7));
    const distractors: string[] = [];
    for (let i = 0; i < pool.length && distractors.length < 3; i += step) {
      const candidate = pool[(i + currentWord.id) % pool.length];
      if (candidate.meaning && candidate.meaning !== currentWord.meaning && !distractors.includes(candidate.meaning)) {
        distractors.push(candidate.meaning);
      }
    }
    while (distractors.length < 3 && pool.length > distractors.length) {
      const extra = pool[distractors.length].meaning;
      if (!distractors.includes(extra)) distractors.push(extra);
      else break;
    }
    // Deterministic shuffle based on word id so options don't jump mid-card
    const raw = [currentWord.meaning, ...distractors];
    return raw.sort((a, b) => ((a.length * 7 + currentWord.id) % 13) - ((b.length * 5 + currentWord.id) % 13));
  }, [allVocabulary, currentWord]);

  const speakWord = (text: string, accent: 'US' | 'UK' | 'AU' = 'US') => {
    soundFx.playTap(0.2);
    multiAccentAudio.speakSingle(text, { accent, rate: 0.94 });
  };

  const resetDeckSession = (nextMode: ReviewBucketMode) => {
    soundFx.playTap();
    setReviewMode(nextMode);
    setSessionIndex(0);
    setIsRevealed(false);
    setQuizSelected(null);
    setSessionCompletedCount(0);
    setSessionFinished(false);
  };

  const handleSelfGrade = (grade: number) => {
    if (!currentWord) return;
    if (grade >= 3) soundFx.playCorrect(Math.min(grade, 5));
    else soundFx.playWrong();

    onGradeWord(currentWord.id, grade);
    const nextCompleted = sessionCompletedCount + 1;
    setSessionCompletedCount(nextCompleted);

    if (sessionIndex < activeDeck.length - 1) {
      setSessionIndex(prev => prev + 1);
      setIsRevealed(false);
      setQuizSelected(null);
    } else {
      setSessionFinished(true);
      soundFx.playLevelUp();
      if (confettiRef.current) triggerConfetti(confettiRef.current);
    }
  };

  const handleSubmitCustomWord = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWord.word.trim() || !newWord.meaning.trim()) return;
    onAddCustomWord(newWord);
    setNewWord({ word: '', meaning: '', type: 'noun', topic: 'TOEIC Personal', ipa: '' });
    setShowAddForm(false);
  };

  const filteredLibraryStates = useMemo(() => {
    const recentIds = new Set(buckets.recentlyLearned.map(i => i.word.id));
    const forgettingIds = new Set(buckets.forgettingRisk.map(i => i.word.id));
    const q = searchQuery.trim().toLowerCase();

    return buckets.allStates
      .filter(state => {
        const w = state.word as UnifiedVocabWord;
        if (libraryFilter === 'recent' && !recentIds.has(w.id)) return false;
        if (libraryFilter === 'forgetting' && !forgettingIds.has(w.id)) return false;
        if (libraryFilter === 'mastered' && state.srsState !== 'mastered') return false;
        if (libraryFilter === 'toeic' && !isToeicWord(w)) return false;
        if (libraryFilter === 'custom' && !customIdSet.has(w.id)) return false;
        if (!q) return true;
        return (
          w.word.toLowerCase().includes(q) ||
          w.meaning.toLowerCase().includes(q) ||
          (w.topic || '').toLowerCase().includes(q)
        );
      })
      .sort((a, b) => a.memoryRetention - b.memoryRetention);
  }, [buckets, customIdSet, libraryFilter, searchQuery]);

  const retentionBadgeClass = (pct: number) => {
    if (pct >= 75) return 'bg-emerald-100 text-emerald-800 border-emerald-200';
    if (pct >= 55) return 'bg-amber-100 text-amber-800 border-amber-200';
    return 'bg-rose-100 text-rose-800 border-rose-200';
  };

  return (
    <div className="max-w-5xl mx-auto px-3 sm:px-4 py-3 space-y-5 pb-16 relative">
      <canvas ref={confettiRef} className="fixed inset-0 pointer-events-none z-50" />

      {/* Top Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-200">
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => { multiAccentAudio.stop(); soundFx.playTap(); onBack(); }}
            className="p-2.5 rounded-2xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 flex items-center gap-1.5 text-xs font-bold active:scale-95"
          >
            <ArrowLeft size={16} />
            <span>Quay lại</span>
          </button>
          <div>
            <h2 className="font-black text-base sm:text-lg text-slate-900 flex items-center gap-2">
              <Library size={20} className="text-indigo-600" />
              <span>Thư Viện Từ Vựng & Ôn Tập Hằng Ngày</span>
            </h2>
            <p className="text-xs text-slate-500">
              SM-2 Ebbinghaus SRS • Gộp đủ từ mới học gần đây & từ có nguy cơ quên cao
            </p>
          </div>
        </div>

        {/* Main Tab Switcher */}
        <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-2xl border border-slate-200">
          <button
            onClick={() => { soundFx.playTap(); setActiveTab('review'); }}
            className={`px-3.5 py-2 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 ${
              activeTab === 'review' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Flame size={14} className={activeTab === 'review' ? 'fill-white' : 'text-orange-500'} />
            <span>Ôn Hằng Ngày ({buckets.smartDailyMix.length})</span>
          </button>
          <button
            onClick={() => { soundFx.playTap(); setActiveTab('library'); }}
            className={`px-3.5 py-2 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 ${
              activeTab === 'library' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <BookOpen size={14} />
            <span>Kho Từ ({health.totalInLibrary})</span>
          </button>
        </div>
      </div>

      {/* Memory Health Summary Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <div className="p-3.5 rounded-2xl bg-white border border-slate-200 shadow-sm">
          <span className="text-[11px] font-bold text-slate-500">Tổng từ trong Thư viện</span>
          <div className="text-xl font-black text-slate-900 mt-0.5">{health.totalInLibrary} từ</div>
        </div>
        <div className="p-3.5 rounded-2xl bg-sky-50 border border-sky-200">
          <span className="text-[11px] font-bold text-sky-700">Mới học gần đây (≤72h)</span>
          <div className="text-xl font-black text-sky-900 mt-0.5">{health.recentCount} từ</div>
        </div>
        <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200">
          <span className="text-[11px] font-bold text-rose-700">Nguy cơ quên cao ⚠️</span>
          <div className="text-xl font-black text-rose-700 mt-0.5">{health.forgettingRiskCount} từ</div>
        </div>
        <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200">
          <span className="text-[11px] font-bold text-emerald-700">Độ nhớ trung bình</span>
          <div className="text-xl font-black text-emerald-800 mt-0.5">{health.averageRetentionPct}%</div>
        </div>
      </div>

      {/* ================= TAB 1: DAILY SMART REVIEW ================= */}
      {activeTab === 'review' && (
        <div className="space-y-4">
          {/* Bucket Mode Selector */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {[
              {
                id: 'mix' as const,
                title: '⚡ Ôn Hỗn Hợp Hôm Nay',
                desc: 'Ưu tiên 60% Sắp quên + 40% Mới học gần đây',
                count: buckets.smartDailyMix.length,
                activeCls: 'border-indigo-600 bg-indigo-50/70 ring-1 ring-indigo-300'
              },
              {
                id: 'recent' as const,
                title: '🆕 Từ Mới Học Gần Đây',
                desc: 'Khóa chắc các từ mới nạp trong 72 giờ qua',
                count: buckets.recentlyLearned.length,
                activeCls: 'border-sky-600 bg-sky-50/70 ring-1 ring-sky-300'
              },
              {
                id: 'forgetting' as const,
                title: '🚨 Cứu Nguy Từ Sắp Quên',
                desc: 'Quá hạn lịch SRS hoặc độ nhớ < 65%',
                count: buckets.forgettingRisk.length,
                activeCls: 'border-rose-600 bg-rose-50/70 ring-1 ring-rose-300'
              }
            ].map(item => {
              const isSelected = reviewMode === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => resetDeckSession(item.id)}
                  className={`p-3.5 rounded-2xl border-2 text-left transition-all ${
                    isSelected ? item.activeCls : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-black text-xs text-slate-900">{item.title}</span>
                    <span className="px-2 py-0.5 rounded-full bg-slate-900 text-white text-[10px] font-black">
                      {item.count}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 mt-1">{item.desc}</p>
                </button>
              );
            })}
          </div>

          {activeDeck.length === 0 ? (
            <div className="p-8 rounded-3xl bg-white border border-slate-200 text-center space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto">
                <Sparkles size={32} />
              </div>
              <div className="space-y-1">
                <h3 className="text-lg font-black text-slate-900">
                  {health.totalInLibrary === 0
                    ? 'Thư viện của bạn chưa có từ vựng nào!'
                    : 'Không có từ cần ôn ở nhóm này ngay lúc này 🎉'}
                </h3>
                <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">
                  {health.totalInLibrary === 0
                    ? 'Hãy vuốt học 1 vòng từ vựng TOEIC trong Swipe Vocab hoặc lưu từ mới trực tiếp từ các bài Part 1–7 để kích hoạt chế độ Ôn Hằng Ngày.'
                    : 'Bạn có thể chuyển sang Ôn Hỗn Hợp Hôm Nay hoặc tiếp tục nạp thêm từ mới chuyên ngành TOEIC.'}
                </p>
              </div>
              <div className="flex flex-wrap justify-center gap-2.5">
                <button
                  onClick={onGoLearnSwipe}
                  className="px-5 py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 text-white font-black text-xs shadow-md flex items-center gap-1.5"
                >
                  <Zap size={16} className="fill-white" />
                  <span>Học & Nạp Từ TOEIC Ngay (Swipe Vocab)</span>
                </button>
                {reviewMode !== 'mix' && buckets.smartDailyMix.length > 0 && (
                  <button
                    onClick={() => resetDeckSession('mix')}
                    className="px-4 py-3 rounded-2xl bg-indigo-600 text-white font-black text-xs"
                  >
                    Chuyển sang Ôn Hỗn Hợp ({buckets.smartDailyMix.length})
                  </button>
                )}
              </div>
            </div>
          ) : sessionFinished ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-8 rounded-3xl bg-gradient-to-br from-emerald-500 to-indigo-600 text-white text-center space-y-4 shadow-xl"
            >
              <Trophy size={48} className="mx-auto text-amber-300" />
              <h3 className="text-2xl font-black">Hoàn Thành Phiên Ôn Hằng Ngày!</h3>
              <p className="text-sm text-white/90">
                Bạn vừa củng cố trí nhớ cho <strong>{sessionCompletedCount} từ vựng</strong> theo chu kỳ lặp lại ngắt quãng SM-2.
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <button
                  onClick={() => resetDeckSession(reviewMode)}
                  className="px-5 py-3 rounded-2xl bg-white text-slate-900 font-black text-xs flex items-center gap-1.5"
                >
                  <RotateCcw size={15} /> Ôn lại vòng này
                </button>
                <button
                  onClick={onGoLearnSwipe}
                  className="px-5 py-3 rounded-2xl bg-amber-400 text-slate-950 font-black text-xs flex items-center gap-1.5"
                >
                  <Zap size={15} className="fill-slate-950" /> Nạp thêm từ mới TOEIC
                </button>
              </div>
            </motion.div>
          ) : currentWord ? (
            <div className="bg-white rounded-3xl border-2 border-slate-200 p-5 sm:p-7 shadow-lg space-y-5">
              {/* Progress & Mode Toggle */}
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-black text-slate-700">
                    Từ {sessionIndex + 1} / {activeDeck.length}
                  </span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-black border ${retentionBadgeClass(currentReviewItem.memoryRetention)}`}>
                    Độ nhớ: {currentReviewItem.memoryRetention}%
                  </span>
                  {currentReviewItem.daysSinceLastReview <= 3 && (
                    <span className="px-2 py-0.5 rounded-full bg-sky-100 text-sky-800 text-[10px] font-black">
                      Gần đây
                    </span>
                  )}
                </div>

                <button
                  onClick={() => setQuizModeEnabled(prev => !prev)}
                  className="px-3 py-1 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-bold"
                >
                  {quizModeEnabled ? '🧩 Chế độ Trắc nghiệm' : '👁️ Chế độ Lật thẻ'}
                </button>
              </div>

              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-indigo-600 rounded-full transition-all"
                  style={{ width: `${((sessionIndex + 1) / activeDeck.length) * 100}%` }}
                />
              </div>

              {/* Word Center Display */}
              <div className="text-center space-y-2 py-2">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 font-black text-[11px]">
                  <span>{currentWord.topic}</span>
                  {currentWord.toeicBand && <span>• Band {currentWord.toeicBand}+</span>}
                  <span>• {currentWord.type}</span>
                </div>

                <h3 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
                  {currentWord.word}
                </h3>

                {currentWord.ipa && (
                  <p className="text-sm font-mono text-slate-500">{currentWord.ipa}</p>
                )}

                <div className="flex items-center justify-center gap-2 pt-1">
                  {(['US', 'UK', 'AU'] as const).map(acc => (
                    <button
                      key={acc}
                      onClick={() => speakWord(currentWord.word, acc)}
                      className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-indigo-100 text-slate-700 hover:text-indigo-800 font-black text-xs flex items-center gap-1 transition-all"
                    >
                      <Volume2 size={14} className="text-indigo-600" />
                      <span>{acc}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Active Recall Quiz or Reveal Trigger */}
              {!isRevealed && quizModeEnabled && quizOptions.length >= 2 && (
                <div className="space-y-2">
                  <p className="text-xs font-bold text-slate-500 text-center">
                    Chọn nghĩa tiếng Việt đúng trước khi lật thẻ:
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {quizOptions.map((opt, idx) => {
                      const isChosen = quizSelected === opt;
                      const isRight = opt === currentWord.meaning;
                      let cls = 'bg-slate-50 border-slate-200 hover:border-indigo-400 text-slate-800';
                      if (quizSelected) {
                        if (isRight) cls = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-black';
                        else if (isChosen) cls = 'bg-rose-50 border-rose-500 text-rose-900';
                      }
                      return (
                        <button
                          key={idx}
                          disabled={quizSelected !== null}
                          onClick={() => {
                            setQuizSelected(opt);
                            if (opt === currentWord.meaning) soundFx.playCorrect(2);
                            else soundFx.playWrong();
                            setIsRevealed(true);
                          }}
                          className={`p-3.5 rounded-2xl border-2 text-left text-xs sm:text-sm font-bold transition-all ${cls}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {!isRevealed && (
                <div className="text-center pt-1">
                  <button
                    onClick={() => { soundFx.playTap(); setIsRevealed(true); }}
                    className="px-6 py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-black text-xs inline-flex items-center gap-2"
                  >
                    <Eye size={16} /> Hiện Nghĩa & Ví Dụ Song Ngữ
                  </button>
                </div>
              )}

              {/* Revealed Details + SM-2 Self Grading */}
              <AnimatePresence>
                {isRevealed && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-4 border-t border-slate-100 pt-4"
                  >
                    <div className="p-4 rounded-2xl bg-indigo-50/70 border border-indigo-200 space-y-2">
                      <div className="text-base sm:text-lg font-black text-indigo-950">
                        {currentWord.meaning}
                      </div>
                      {(currentWord.example || currentWord.sentences?.[0]) && (
                        <div className="text-xs space-y-1 text-slate-700">
                          <div className="flex items-start gap-2">
                            <button
                              onClick={() => speakWord(currentWord.example || currentWord.sentences?.[0] || '')}
                              className="p-1 rounded-lg bg-white text-indigo-600 border border-indigo-200 flex-shrink-0"
                            >
                              <Volume2 size={13} />
                            </button>
                            <div>
                              <p className="font-semibold italic text-slate-900">
                                "{currentWord.example || currentWord.sentences?.[0]}"
                              </p>
                              {(currentWord.exampleVi || currentWord.translations?.[0]) && (
                                <p className="text-slate-600 mt-0.5">
                                  → {currentWord.exampleVi || currentWord.translations?.[0]}
                                </p>
                              )}
                            </div>
                          </div>
                        </div>
                      )}

                      {currentWord.wordFamily && currentWord.wordFamily.length > 0 && (
                        <p className="text-[11px] font-bold text-slate-700">
                          🧬 Họ từ (Word Family): <span className="text-indigo-700">{currentWord.wordFamily.join(' • ')}</span>
                        </p>
                      )}
                      {currentWord.paraphrases && currentWord.paraphrases.length > 0 && (
                        <p className="text-[11px] font-bold text-emerald-800">
                          🔄 Paraphrase TOEIC: {currentWord.paraphrases.join(', ')}
                        </p>
                      )}
                    </div>

                    {/* SM-2 Self-Rating Buttons */}
                    <div className="space-y-2">
                      <p className="text-xs font-black text-slate-700 text-center">
                        Đánh giá mức độ ghi nhớ của bạn để hệ thống xếp lịch ôn tiếp theo:
                      </p>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        <button
                          onClick={() => handleSelfGrade(1)}
                          className="p-3 rounded-2xl bg-rose-50 hover:bg-rose-100 border-2 border-rose-300 text-rose-900 font-black text-xs transition-all active:scale-95"
                        >
                          😰 Quên rồi
                          <span className="block text-[10px] font-bold opacity-75">Ôn lại sớm (1 ngày)</span>
                        </button>
                        <button
                          onClick={() => handleSelfGrade(3)}
                          className="p-3 rounded-2xl bg-amber-50 hover:bg-amber-100 border-2 border-amber-300 text-amber-900 font-black text-xs transition-all active:scale-95"
                        >
                          🤔 Hơi nhớ
                          <span className="block text-[10px] font-bold opacity-75">Chu kỳ ngắn</span>
                        </button>
                        <button
                          onClick={() => handleSelfGrade(4)}
                          className="p-3 rounded-2xl bg-emerald-50 hover:bg-emerald-100 border-2 border-emerald-300 text-emerald-900 font-black text-xs transition-all active:scale-95"
                        >
                          🎯 Nhớ rõ
                          <span className="block text-[10px] font-bold opacity-75">Giãn cách SM-2</span>
                        </button>
                        <button
                          onClick={() => handleSelfGrade(5)}
                          className="p-3 rounded-2xl bg-indigo-50 hover:bg-indigo-100 border-2 border-indigo-300 text-indigo-900 font-black text-xs transition-all active:scale-95"
                        >
                          ⚡ Quá dễ
                          <span className="block text-[10px] font-bold opacity-75">Tăng x2 khoảng cách</span>
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : null}
        </div>
      )}

      {/* ================= TAB 2: VOCABULARY LIBRARY ================= */}
      {activeTab === 'library' && (
        <div className="space-y-4">
          {/* Search & Add Button */}
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex-1 min-w-[220px] relative">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Tìm từ tiếng Anh, nghĩa tiếng Việt hoặc chủ đề..."
                className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-white border border-slate-200 text-xs sm:text-sm outline-none focus:border-indigo-500 text-slate-900"
              />
            </div>
            <button
              onClick={() => setShowAddForm(prev => !prev)}
              className="px-4 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xs flex items-center gap-1.5 shadow-sm"
            >
              <Plus size={16} />
              <span>Thêm Từ Cá Nhân</span>
            </button>
          </div>

          {/* Add Custom Word Drawer */}
          {showAddForm && (
            <form onSubmit={handleSubmitCustomWord} className="bg-white p-5 rounded-3xl border border-indigo-200 shadow-sm space-y-3">
              <h3 className="font-black text-sm text-slate-900">Thêm Từ Vựng Mới Vào Thư Viện</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  placeholder="Từ tiếng Anh (vd: Reimburse)"
                  value={newWord.word}
                  onChange={e => setNewWord({ ...newWord, word: e.target.value })}
                  className="p-3 rounded-xl border border-slate-200 text-xs sm:text-sm outline-none focus:border-indigo-500 text-slate-900"
                />
                <input
                  type="text"
                  placeholder="IPA (tùy chọn, vd: /ˌriː.ɪmˈbɜːrs/)"
                  value={newWord.ipa}
                  onChange={e => setNewWord({ ...newWord, ipa: e.target.value })}
                  className="p-3 rounded-xl border border-slate-200 text-xs sm:text-sm outline-none focus:border-indigo-500 text-slate-900"
                />
                <input
                  type="text"
                  required
                  placeholder="Nghĩa tiếng Việt (vd: Hoàn trả chi phí)"
                  value={newWord.meaning}
                  onChange={e => setNewWord({ ...newWord, meaning: e.target.value })}
                  className="p-3 rounded-xl border border-slate-200 text-xs sm:text-sm outline-none focus:border-indigo-500 text-slate-900"
                />
                <select
                  value={newWord.type}
                  onChange={e => setNewWord({ ...newWord, type: e.target.value })}
                  className="p-3 rounded-xl border border-slate-200 text-xs sm:text-sm bg-white outline-none focus:border-indigo-500 text-slate-900"
                >
                  <option value="noun">Danh từ (noun)</option>
                  <option value="verb">Động từ (verb)</option>
                  <option value="adj">Tính từ (adj)</option>
                  <option value="adv">Trạng từ (adv)</option>
                </select>
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 text-slate-600 font-bold text-xs"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-indigo-600 text-white font-black text-xs"
                >
                  Lưu vào Thư viện & SRS
                </button>
              </div>
            </form>
          )}

          {/* Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            <Filter size={14} className="text-slate-400 flex-shrink-0 mr-1" />
            {(
              [
                { id: 'all', label: `Tất cả (${buckets.allStates.length})` },
                { id: 'forgetting', label: `Nguy cơ quên ⚠️ (${buckets.forgettingRisk.length})` },
                { id: 'recent', label: `Học gần đây (${buckets.recentlyLearned.length})` },
                { id: 'mastered', label: `Thành thạo (${buckets.masteredWords.length})` },
                { id: 'toeic', label: 'Từ TOEIC L&R' },
                { id: 'custom', label: 'Từ Cá Nhân' }
              ] as const
            ).map(f => (
              <button
                key={f.id}
                onClick={() => { soundFx.playTap(); setLibraryFilter(f.id); }}
                className={`px-3 py-1.5 rounded-xl font-black text-xs whitespace-nowrap transition-all ${
                  libraryFilter === f.id
                    ? 'bg-slate-900 text-white'
                    : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Vocabulary Cards Grid */}
          {filteredLibraryStates.length === 0 ? (
            <div className="p-10 rounded-3xl bg-white border border-slate-200 text-center space-y-3 text-slate-500">
              <Library size={32} className="mx-auto text-slate-300" />
              <p className="text-sm font-bold">Chưa có từ phù hợp với bộ lọc hiện tại.</p>
              <button
                onClick={onGoLearnSwipe}
                className="px-4 py-2 rounded-xl bg-indigo-600 text-white font-black text-xs"
              >
                Đi học thêm từ TOEIC ngay →
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {filteredLibraryStates.map(state => {
                const w = state.word as UnifiedVocabWord;
                const isCustom = customIdSet.has(w.id);
                const barColor =
                  state.memoryRetention >= 75
                    ? 'bg-emerald-500'
                    : state.memoryRetention >= 55
                    ? 'bg-amber-500'
                    : 'bg-rose-500';

                return (
                  <div
                    key={w.id}
                    className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-2.5 flex flex-col justify-between"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <h4 className="font-black text-base text-indigo-700">{w.word}</h4>
                          {w.ipa && <span className="text-xs font-mono text-slate-400">{w.ipa}</span>}
                          <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-600 text-[10px] font-bold">
                            {w.type}
                          </span>
                          {w.toeicBand && (
                            <span className="px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 text-[10px] font-black">
                              TOEIC {w.toeicBand}+
                            </span>
                          )}
                          {isCustom && (
                            <span className="px-2 py-0.5 rounded bg-purple-100 text-purple-700 text-[10px] font-black">
                              Cá nhân
                            </span>
                          )}
                        </div>
                        <p className="text-sm font-bold text-slate-800 mt-1">{w.meaning}</p>
                        {w.paraphrases && w.paraphrases.length > 0 && (
                          <p className="text-[11px] text-emerald-700 font-semibold mt-0.5">
                            ↔ Đồng nghĩa: {w.paraphrases.join(', ')}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center gap-1 flex-shrink-0">
                        <button
                          onClick={() => speakWord(w.word)}
                          className="p-2 rounded-xl bg-slate-50 hover:bg-indigo-50 text-slate-500 hover:text-indigo-600 transition-colors"
                          title="Nghe phát âm"
                        >
                          <Volume2 size={17} />
                        </button>
                        <button
                          onClick={() => onDeleteWord(w.id, isCustom)}
                          className="p-2 rounded-xl bg-slate-50 hover:bg-rose-50 text-slate-300 hover:text-rose-600 transition-colors"
                          title="Xóa khỏi thư viện"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>

                    {/* Memory Retention Meter */}
                    <div className="pt-1 space-y-1">
                      <div className="flex items-center justify-between text-[11px] font-bold">
                        <span className="text-slate-500 flex items-center gap-1">
                          {state.urgencyLevel === 'high' ? (
                            <AlertTriangle size={12} className="text-rose-500" />
                          ) : state.srsState === 'mastered' ? (
                            <CheckCircle2 size={12} className="text-emerald-500" />
                          ) : (
                            <Clock size={12} className="text-amber-500" />
                          )}
                          Độ bền trí nhớ: {state.memoryRetention}%
                        </span>
                        <span className="text-slate-400">
                          {state.scheduledIntervalDays
                            ? `Chu kỳ: ${state.scheduledIntervalDays} ngày`
                            : 'Chưa ôn SM-2'}
                        </span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div className={`h-full rounded-full ${barColor}`} style={{ width: `${state.memoryRetention}%` }} />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
