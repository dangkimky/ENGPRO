import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Lock,
  CheckCircle2,
  Zap,
  Headphones,
  BookOpen,
  Trophy,
  Sparkles,
  Flame,
  Shield,
  ChevronRight,
  BookMarked,
  X,
  Volume2,
  AlertTriangle,
  Compass,
  Target,
  PlusCircle
} from 'lucide-react';
import { ToeicPartNumber, ToeicTierLevel, UserProgress } from '../types';
import { TOEIC_GRAMMAR_FORMULAS, CONFUSING_PAIRS, PARAPHRASE_MATRIX } from '../data/toeicGrammar';
import { TOEIC_ROADMAP_TIERS, ROADMAP_GRAMMAR_CHECKS, RoadmapNodeSpec } from '../data/toeicRoadmapData';
import { toeicVocabulary } from '../data/toeicVocabulary';
import { ToeicPartGuideModal } from './ToeicPartGuideModal';
import { soundFx } from '../utils/soundFx';
import { multiAccentAudio } from '../utils/multiAccentAudio';

export { TOEIC_ROADMAP_TIERS };

interface ToeicRoadmapViewProps {
  progress: UserProgress;
  onStartPartDrill: (options: {
    part?: ToeicPartNumber;
    tier: ToeicTierLevel;
    mode: 'drill' | 'sniper' | 'boss';
    nodeId: string;
  }) => void;
  onStartVocabSwipe: (tier: ToeicTierLevel, nodeId: string) => void;
  onCompleteNode?: (nodeId: string) => void;
  onEnrollVocabBatch?: (vocabIds: number[], nodeId?: string) => void;
}

export const ToeicRoadmapView: React.FC<ToeicRoadmapViewProps> = ({
  progress,
  onStartPartDrill,
  onStartVocabSwipe,
  onCompleteNode,
  onEnrollVocabBatch
}) => {
  const currentTier: ToeicTierLevel = progress.toeicTier || 1;
  const completedNodes = progress.completedRoadmapNodes || [];
  const bossesDefeated = progress.bossesDefeated || [];

  const [grammarDrawerTier, setGrammarDrawerTier] = useState<ToeicTierLevel | null>(null);
  const [activeGrammarNodeId, setActiveGrammarNodeId] = useState<string | null>(null);
  const [activeCheatsheetTab, setActiveCheatsheetTab] = useState<'formulas' | 'quiz' | 'pairs' | 'paraphrase'>('formulas');

  // Guide modal state
  const [guideOpen, setGuideOpen] = useState(false);
  const [guidePart, setGuidePart] = useState<ToeicPartNumber>(1);
  const [activeGuideNodeId, setActiveGuideNodeId] = useState<string | null>(null);

  // Mini-Quiz inside Grammar Drawer state
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [enrolledFeedbackNode, setEnrolledFeedbackNode] = useState<string | null>(null);

  const toeicLearnedCount = useMemo(() => {
    const learnedSet = new Set(progress.learnedWords || []);
    return toeicVocabulary.filter(v => learnedSet.has(v.id)).length;
  }, [progress.learnedWords]);

  const tierFormulas = useMemo(() => {
    if (!grammarDrawerTier) return [];
    return TOEIC_GRAMMAR_FORMULAS.filter(f => f.tier <= grammarDrawerTier).reverse();
  }, [grammarDrawerTier]);

  const tierMiniChecks = useMemo(() => {
    if (!grammarDrawerTier) return [];
    return ROADMAP_GRAMMAR_CHECKS[grammarDrawerTier] || [];
  }, [grammarDrawerTier]);

  const miniCheckScore = useMemo(() => {
    return tierMiniChecks.filter(q => quizAnswers[q.id] === q.correctAnswer).length;
  }, [tierMiniChecks, quizAnswers]);

  const speakPhrase = (text: string) => {
    soundFx.playTap(0.25);
    multiAccentAudio.speakSingle(text, { accent: 'US', rate: 0.94 });
  };

  const openGrammarModal = (tier: ToeicTierLevel, tab: 'formulas' | 'quiz' | 'pairs' | 'paraphrase', nodeId?: string) => {
    soundFx.playTap();
    setGrammarDrawerTier(tier);
    setActiveCheatsheetTab(tab);
    setActiveGrammarNodeId(nodeId || null);
    setQuizAnswers({});
  };

  const handleNodeClick = (tier: ToeicTierLevel, node: RoadmapNodeSpec, isUnlocked: boolean) => {
    if (!isUnlocked) {
      soundFx.playWrong();
      return;
    }
    soundFx.playTap();
    if (node.kind === 'guide') {
      setGuidePart(node.focusPart || 1);
      setActiveGuideNodeId(node.id);
      setGuideOpen(true);
    } else if (node.kind === 'vocab') {
      onStartVocabSwipe(tier, node.id);
    } else if (node.kind === 'grammar') {
      openGrammarModal(tier, 'formulas', node.id);
    } else if (node.kind === 'boss') {
      onStartPartDrill({ tier, mode: 'boss', nodeId: node.id });
    } else {
      onStartPartDrill({
        tier,
        part: node.focusPart,
        mode: node.focusPart === 5 ? 'sniper' : 'drill',
        nodeId: node.id
      });
    }
  };

  const handleQuickEnrollNodeVocab = (e: React.MouseEvent, node: RoadmapNodeSpec) => {
    e.stopPropagation();
    if (!node.vocabIds || node.vocabIds.length === 0 || !onEnrollVocabBatch) return;
    soundFx.playCorrect(2);
    onEnrollVocabBatch(node.vocabIds, node.id);
    setEnrolledFeedbackNode(node.id);
    setTimeout(() => setEnrolledFeedbackNode(null), 2000);
  };

  const totalRoadmapNodes = TOEIC_ROADMAP_TIERS.reduce((sum, t) => sum + t.nodes.length, 0);
  const completedCount = completedNodes.filter(id =>
    TOEIC_ROADMAP_TIERS.some(t => t.nodes.some(n => n.id === id))
  ).length;

  return (
    <div className="space-y-6">
      {/* Progress Header Strip */}
      <div className="bg-white rounded-3xl p-4 sm:p-5 border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-black text-base sm:text-lg text-slate-900 flex items-center gap-2">
            <Target size={20} className="text-indigo-600" />
            <span>Lộ Trình Chuẩn Đầu Ra TOEIC L&R Chi Tiết (40 Chặng)</span>
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Đã hoàn thành <strong>{completedCount}/{totalRoadmapNodes}</strong> chặng • Sở hữu <strong>{toeicLearnedCount}/{toeicVocabulary.length}</strong> từ TOEIC trong Thư viện cá nhân
          </p>
        </div>
        <div className="w-full sm:w-48 space-y-1">
          <div className="flex justify-between text-[11px] font-black text-indigo-700">
            <span>Tiến độ Lộ trình</span>
            <span>{Math.round((completedCount / Math.max(1, totalRoadmapNodes)) * 100)}%</span>
          </div>
          <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-indigo-600 to-emerald-500 rounded-full transition-all"
              style={{ width: `${Math.round((completedCount / Math.max(1, totalRoadmapNodes)) * 100)}%` }}
            />
          </div>
        </div>
      </div>

      {/* Quick Reference Toolbox Banner */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <button
          onClick={() => { soundFx.playTap(); setGuidePart(1); setActiveGuideNodeId(null); setGuideOpen(true); }}
          className="p-3.5 rounded-2xl bg-gradient-to-br from-indigo-600 to-blue-600 text-white text-left flex items-center gap-3 shadow-md hover:opacity-95 transition-all active:scale-[0.98]"
        >
          <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
            <Compass size={20} />
          </div>
          <div>
            <h4 className="font-black text-xs">Hướng Dẫn Part 1 → 7</h4>
            <p className="text-[11px] text-white/85">Quy trình & Giải nghĩa từng dạng</p>
          </div>
        </button>

        <button
          onClick={() => openGrammarModal(currentTier, 'formulas')}
          className="p-3.5 rounded-2xl bg-white border border-slate-200 hover:border-indigo-400 text-left flex items-center gap-3 shadow-sm transition-all active:scale-[0.98]"
        >
          <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center flex-shrink-0">
            <BookMarked size={20} />
          </div>
          <div>
            <h4 className="font-black text-xs text-slate-900">20 Công Thức 3s Chi Tiết</h4>
            <p className="text-[11px] text-slate-500">Kèm từng trường hợp & dịch Việt</p>
          </div>
        </button>

        <button
          onClick={() => openGrammarModal(currentTier, 'pairs')}
          className="p-3.5 rounded-2xl bg-white border border-slate-200 hover:border-amber-400 text-left flex items-center gap-3 shadow-sm transition-all active:scale-[0.98]"
        >
          <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center flex-shrink-0">
            <AlertTriangle size={20} />
          </div>
          <div>
            <h4 className="font-black text-xs text-slate-900">Kho Cặp Từ Dễ Nhầm</h4>
            <p className="text-[11px] text-slate-500">Economic/Economical, Affect/Effect...</p>
          </div>
        </button>

        <button
          onClick={() => openGrammarModal(currentTier, 'paraphrase')}
          className="p-3.5 rounded-2xl bg-white border border-slate-200 hover:border-emerald-400 text-left flex items-center gap-3 shadow-sm transition-all active:scale-[0.98]"
        >
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0">
            <Sparkles size={20} />
          </div>
          <div>
            <h4 className="font-black text-xs text-slate-900">Ma Trận Paraphrase ETS</h4>
            <p className="text-[11px] text-slate-500">Từ khóa biến hình Part 3–7</p>
          </div>
        </button>
      </div>

      {/* 5-Tier Winding Skill Path */}
      <div className="space-y-6">
        {TOEIC_ROADMAP_TIERS.map(tierSpec => {
          const isUnlocked = tierSpec.tier <= currentTier;
          const isBossCleared = bossesDefeated.includes(tierSpec.tier);
          const tierDoneNodes = tierSpec.nodes.filter(n => completedNodes.includes(n.id)).length;

          return (
            <div
              key={tierSpec.tier}
              className={`rounded-3xl border-2 overflow-hidden transition-all ${
                isUnlocked
                  ? 'border-slate-200 bg-white shadow-md'
                  : 'border-slate-200/70 bg-slate-50/70 opacity-80'
              }`}
            >
              {/* Tier Banner Header */}
              <div className={`p-4 sm:p-5 bg-gradient-to-r ${tierSpec.gradient} text-white space-y-3`}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="px-2.5 py-0.5 rounded-full bg-white/20 backdrop-blur-sm font-black text-[10px] uppercase tracking-wider">
                        {tierSpec.badge} • {tierSpec.scoreRange}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-black/25 text-white font-bold text-[10px]">
                        {tierDoneNodes}/{tierSpec.nodes.length} chặng
                      </span>
                      {isBossCleared && (
                        <span className="px-2 py-0.5 rounded-full bg-amber-300 text-slate-950 font-black text-[10px] flex items-center gap-1">
                          <Trophy size={11} /> ĐÃ CHINH PHỤC
                        </span>
                      )}
                      {!isUnlocked && (
                        <span className="px-2 py-0.5 rounded-full bg-slate-950/40 text-white font-bold text-[10px] flex items-center gap-1">
                          <Lock size={11} /> Hạ Boss Cấp {tierSpec.tier - 1} để mở
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg sm:text-xl font-black tracking-tight">{tierSpec.title}</h3>
                    <p className="text-xs text-white/90">{tierSpec.targetSubtitle}</p>
                  </div>

                  {isUnlocked && (
                    <button
                      onClick={() => {
                        soundFx.playTap();
                        onStartPartDrill({
                          tier: tierSpec.tier,
                          mode: 'sniper',
                          part: 5,
                          nodeId: `${tierSpec.tier}_quick_sniper`
                        });
                      }}
                      className="self-start sm:self-center px-3.5 py-2 rounded-xl bg-white text-slate-900 font-black text-xs shadow-md hover:bg-amber-50 flex items-center gap-1.5 active:scale-95 transition-all flex-shrink-0"
                    >
                      <Zap size={14} className="text-amber-500 fill-amber-500" />
                      <span>Bắn Tỉa Part 5</span>
                    </button>
                  )}
                </div>

                {/* Exit Outcome Standard Strip */}
                <div className="p-3 rounded-2xl bg-black/20 backdrop-blur-sm border border-white/15 space-y-1.5 text-xs">
                  <div className="flex flex-wrap items-center gap-2 font-black text-[11px]">
                    <span className="text-amber-300">🎓 Chuẩn Đầu Ra Cấp {tierSpec.tier}:</span>
                    <span className="px-2 py-0.5 rounded bg-white/15">Listening ≥ {tierSpec.exitStandard.minListening}</span>
                    <span className="px-2 py-0.5 rounded bg-white/15">Reading ≥ {tierSpec.exitStandard.minReading}</span>
                    <span className="px-2 py-0.5 rounded bg-white/15">Part ≥ {tierSpec.exitStandard.minPartAccuracyPct}%</span>
                    <span className="px-2 py-0.5 rounded bg-white/15">Part 5 ≤ {tierSpec.exitStandard.maxPart5Seconds}s/câu</span>
                    <span className={`px-2 py-0.5 rounded ${toeicLearnedCount >= tierSpec.exitStandard.minToeicWords ? 'bg-emerald-400 text-slate-950' : 'bg-white/15'}`}>
                      Từ vựng: {Math.min(toeicLearnedCount, tierSpec.exitStandard.minToeicWords)}/{tierSpec.exitStandard.minToeicWords}
                    </span>
                  </div>
                  <p className="text-[11px] text-white/90 leading-relaxed">{tierSpec.exitStandard.outcomeSummaryVi}</p>
                </div>
              </div>

              {/* 8 Sequential Skill Nodes */}
              <div className="p-4 sm:p-6 space-y-3">
                {tierSpec.nodes.map((node, idx) => {
                  const isCompleted = completedNodes.includes(node.id);
                  const isBoss = node.kind === 'boss';
                  const offsetClass = idx % 2 === 1 ? 'sm:ml-6' : 'sm:mr-6';

                  const nodeIcon =
                    node.kind === 'guide' ? <Compass size={18} /> :
                    node.kind === 'vocab' ? <Flame size={18} /> :
                    node.kind === 'grammar' ? <BookMarked size={18} /> :
                    node.kind === 'listening' ? <Headphones size={18} /> :
                    node.kind === 'reading' ? <BookOpen size={18} /> :
                    <Shield size={18} />;

                  return (
                    <div
                      key={node.id}
                      onClick={() => handleNodeClick(tierSpec.tier, node, isUnlocked)}
                      role="button"
                      tabIndex={isUnlocked ? 0 : -1}
                      onKeyDown={e => {
                        if ((e.key === 'Enter' || e.key === ' ') && isUnlocked) {
                          e.preventDefault();
                          handleNodeClick(tierSpec.tier, node, isUnlocked);
                        }
                      }}
                      className={`w-full ${offsetClass} p-3.5 sm:p-4 rounded-2xl border-2 text-left flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-all ${
                        !isUnlocked
                          ? 'bg-slate-100 border-slate-200 cursor-not-allowed'
                          : isBoss
                          ? isCompleted
                            ? 'bg-amber-50 border-amber-400 shadow-sm cursor-pointer'
                            : 'bg-gradient-to-r from-rose-50 to-amber-50 border-rose-300 hover:border-rose-500 shadow-sm cursor-pointer'
                          : isCompleted
                          ? 'bg-emerald-50/60 border-emerald-300 hover:border-emerald-500 cursor-pointer'
                          : 'bg-white border-slate-200 hover:border-indigo-500 hover:shadow-md cursor-pointer'
                      }`}
                    >
                      <div className="flex items-start sm:items-center gap-3.5">
                        <div
                          className={`w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0 font-black ${
                            !isUnlocked
                              ? 'bg-slate-200 text-slate-400'
                              : isCompleted
                              ? 'bg-emerald-500 text-white shadow-sm'
                              : isBoss
                              ? 'bg-gradient-to-tr from-rose-600 to-amber-500 text-white shadow-md animate-pulse'
                              : node.kind === 'guide'
                              ? 'bg-sky-100 text-sky-700'
                              : 'bg-indigo-100 text-indigo-700'
                          }`}
                        >
                          {!isUnlocked ? <Lock size={18} /> : isCompleted ? <CheckCircle2 size={20} /> : nodeIcon}
                        </div>

                        <div>
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="text-[10px] font-black text-slate-400">#{idx + 1}</span>
                            <h4 className="font-black text-sm text-slate-900">{node.label}</h4>
                            <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 font-bold text-[10px]">
                              {node.outcomeTagVi}
                            </span>
                            {isBoss && (
                              <span className="px-2 py-0.5 rounded-full bg-rose-600 text-white font-black text-[10px]">
                                BOSS 3 MẠNG
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">{node.desc}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 self-end sm:self-center flex-shrink-0">
                        {isUnlocked && node.kind === 'vocab' && node.vocabIds && onEnrollVocabBatch && (
                          <button
                            type="button"
                            onClick={(e) => handleQuickEnrollNodeVocab(e, node)}
                            className={`px-2.5 py-1.5 rounded-xl font-black text-[11px] flex items-center gap-1 border transition-all ${
                              enrolledFeedbackNode === node.id
                                ? 'bg-emerald-600 text-white border-emerald-600'
                                : 'bg-indigo-50 text-indigo-700 border-indigo-200 hover:bg-indigo-100'
                            }`}
                            title="Thêm toàn bộ từ chặng này vào Thư viện để ôn mỗi ngày"
                          >
                            <PlusCircle size={13} />
                            <span>{enrolledFeedbackNode === node.id ? 'Đã lưu Thư viện ✓' : `Lưu ${node.vocabIds.length} từ`}</span>
                          </button>
                        )}
                        {isUnlocked && (
                          <span className={`text-xs font-black px-2.5 py-1.5 rounded-xl ${
                            isCompleted
                              ? 'bg-emerald-100 text-emerald-800'
                              : isBoss
                              ? 'bg-rose-600 text-white'
                              : 'bg-indigo-600 text-white'
                          }`}>
                            {isCompleted ? 'Ôn lại' : isBoss ? 'Đấu Trùm' : node.kind === 'guide' ? 'Xem hướng dẫn' : 'Học ngay'}
                          </span>
                        )}
                        <ChevronRight size={16} className="text-slate-400" />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Grammar Formula / Mini-Quiz / Confusing Pairs / Paraphrase Modal Drawer */}
      <AnimatePresence>
        {grammarDrawerTier && (
          <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-2xl bg-white text-slate-900 rounded-3xl shadow-2xl border border-slate-200 max-h-[88vh] flex flex-col overflow-hidden"
            >
              {/* Modal Header */}
              <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between gap-2 bg-slate-50">
                <div>
                  <h3 className="font-black text-base sm:text-lg text-slate-900">
                    Cẩm Nang Ngữ Pháp Từng Trường Hợp (Cấp {grammarDrawerTier})
                  </h3>
                  <p className="text-xs text-slate-500">
                    Mỗi quy tắc kèm đủ trường hợp biến thể & dịch nghĩa tiếng Việt chi tiết
                  </p>
                </div>
                <button
                  onClick={() => setGrammarDrawerTier(null)}
                  className="w-9 h-9 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-100"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Tab Switcher */}
              <div className="px-4 pt-3 flex gap-1.5 border-b border-slate-100 pb-3 overflow-x-auto">
                {[
                  { id: 'formulas', label: `⚡ Công Thức Chi Tiết (${tierFormulas.length})` },
                  { id: 'quiz', label: `✅ Mini-Quiz Xác Nhận (${tierMiniChecks.length})` },
                  { id: 'pairs', label: `⚠️ Cặp Từ Dễ Nhầm (${CONFUSING_PAIRS.length})` },
                  { id: 'paraphrase', label: `🔄 Paraphrase (${PARAPHRASE_MATRIX.length})` }
                ].map(t => (
                  <button
                    key={t.id}
                    onClick={() => { soundFx.playTap(); setActiveCheatsheetTab(t.id as any); }}
                    className={`px-3 py-1.5 rounded-xl font-black text-xs whitespace-nowrap transition-all ${
                      activeCheatsheetTab === t.id
                        ? 'bg-indigo-600 text-white shadow-sm'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              {/* Scrollable Body */}
              <div className="p-4 sm:p-5 overflow-y-auto space-y-3.5 flex-1">
                {activeCheatsheetTab === 'formulas' && tierFormulas.map(f => (
                  <div key={f.id} className="p-4 rounded-2xl border border-slate-200 bg-slate-50/60 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2 py-0.5 rounded-md bg-indigo-100 text-indigo-800 font-black text-[10px]">
                        Cấp {f.tier}
                      </span>
                      <button
                        onClick={() => speakPhrase(f.exampleSentence.replace(/\[|\]/g, ''))}
                        className="p-1.5 rounded-lg bg-white border border-slate-200 text-indigo-600 hover:bg-indigo-50"
                        title="Nghe câu ví dụ"
                      >
                        <Volume2 size={15} />
                      </button>
                    </div>
                    <h4 className="font-black text-sm text-slate-900">{f.title}</h4>
                    <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-xs font-black text-amber-950">
                      ⚡ Mẹo 3s: {f.rule3Seconds}
                    </div>
                    <p className="text-xs font-mono bg-white p-2 rounded-lg border border-slate-200 text-indigo-700">
                      {f.formulaPattern}
                    </p>
                    <p className="text-xs text-slate-700 leading-relaxed">{f.explanationVi}</p>
                    <div className="p-2.5 rounded-xl bg-white border border-slate-200 text-xs space-y-1">
                      <p className="italic text-slate-900 font-semibold">Ví dụ: {f.exampleSentence}</p>
                      {f.exampleVi && <p className="text-emerald-800 font-semibold">🇻🇳 Dịch: {f.exampleVi}</p>}
                    </div>

                    {/* Case-by-case breakdown */}
                    {f.cases && f.cases.length > 0 && (
                      <div className="space-y-1.5 pt-1">
                        <p className="text-[11px] font-black text-indigo-800 uppercase tracking-wider">
                          Phân tích từng trường hợp:
                        </p>
                        {f.cases.map((c, cIdx) => (
                          <div key={cIdx} className="p-2.5 rounded-xl bg-indigo-50/70 border border-indigo-200/80 text-xs space-y-0.5">
                            <p className="font-bold text-indigo-950">{c.conditionVi}</p>
                            <p className="italic text-slate-800">• {c.exampleEn}</p>
                            <p className="text-emerald-800">🇻🇳 {c.exampleVi}</p>
                          </div>
                        ))}
                      </div>
                    )}

                    <p className="text-[11px] text-rose-600 font-bold">⚠️ Bẫy thường gặp: {f.commonTrap}</p>
                  </div>
                ))}

                {activeCheatsheetTab === 'quiz' && (
                  <div className="space-y-4">
                    <div className="p-3 rounded-2xl bg-indigo-50 border border-indigo-200 flex items-center justify-between text-xs">
                      <span className="font-bold text-indigo-900">
                        Trả lời đúng ≥ 2/3 câu để xác nhận hoàn thành chặng Ngữ pháp Cấp {grammarDrawerTier}!
                      </span>
                      <span className="font-black text-indigo-700">
                        Đúng: {miniCheckScore}/{tierMiniChecks.length}
                      </span>
                    </div>

                    {tierMiniChecks.map((q, qIdx) => {
                      const chosen = quizAnswers[q.id];
                      const answered = chosen !== undefined;
                      const isRight = chosen === q.correctAnswer;
                      return (
                        <div key={q.id} className="p-4 rounded-2xl border border-slate-200 bg-white space-y-2.5">
                          <p className="text-xs sm:text-sm font-black text-slate-900">
                            Câu {qIdx + 1}: {q.question}
                          </p>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {q.options.map((opt, oIdx) => {
                              let cls = 'bg-slate-50 border-slate-200 text-slate-700 hover:border-indigo-400';
                              if (answered) {
                                if (oIdx === q.correctAnswer) cls = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-black';
                                else if (oIdx === chosen) cls = 'bg-rose-50 border-rose-500 text-rose-900';
                              }
                              return (
                                <button
                                  key={oIdx}
                                  disabled={answered}
                                  onClick={() => {
                                    if (oIdx === q.correctAnswer) soundFx.playCorrect(2);
                                    else soundFx.playWrong();
                                    const next = { ...quizAnswers, [q.id]: oIdx };
                                    setQuizAnswers(next);
                                    const rightTotal = tierMiniChecks.filter(chk => next[chk.id] === chk.correctAnswer).length;
                                    if (Object.keys(next).length === tierMiniChecks.length && rightTotal >= 2 && activeGrammarNodeId && onCompleteNode) {
                                      onCompleteNode(activeGrammarNodeId);
                                    }
                                  }}
                                  className={`p-2.5 rounded-xl border text-left text-xs font-bold transition-all ${cls}`}
                                >
                                  {opt}
                                </button>
                              );
                            })}
                          </div>
                          {answered && (
                            <div className={`p-2.5 rounded-xl text-xs ${isRight ? 'bg-emerald-50 text-emerald-900' : 'bg-amber-50 text-amber-950'}`}>
                              <strong>{isRight ? '✅ Chính xác:' : '💡 Giải thích:'}</strong> {q.explanationVi}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}

                {activeCheatsheetTab === 'pairs' && CONFUSING_PAIRS.map(p => (
                  <div key={p.id} className="p-4 rounded-2xl border border-slate-200 bg-white space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-black text-sm text-indigo-700">
                        {p.pair[0]} <span className="text-slate-400">vs.</span> {p.pair[1]}
                      </span>
                      <button
                        onClick={() => speakPhrase(p.example)}
                        className="p-1.5 rounded-lg bg-slate-100 text-indigo-600"
                      >
                        <Volume2 size={15} />
                      </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      <div className="p-2 rounded-xl bg-slate-50">
                        <strong className="text-slate-900">{p.pair[0]}:</strong> {p.meanings[0]}
                      </div>
                      <div className="p-2 rounded-xl bg-slate-50">
                        <strong className="text-slate-900">{p.pair[1]}:</strong> {p.meanings[1]}
                      </div>
                    </div>
                    <p className="text-xs font-bold text-amber-800 bg-amber-50 p-2 rounded-xl">💡 {p.tipVi}</p>
                    <p className="text-xs italic text-slate-600">"{p.example}"</p>
                  </div>
                ))}

                {activeCheatsheetTab === 'paraphrase' && (
                  <div className="space-y-2">
                    <p className="text-xs text-slate-500">
                      Trong TOEIC Part 3, 4 và 7, đáp án đúng hiếm khi dùng nguyên xi từ khóa trong bài mà sẽ đổi sang cụm đồng nghĩa (Paraphrase):
                    </p>
                    {PARAPHRASE_MATRIX.map(pp => (
                      <div key={pp.id} className="p-3 rounded-2xl border border-slate-200 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-2 text-xs font-black">
                            <span className="text-indigo-700">{pp.audioOrPassagePhrase}</span>
                            <span className="text-slate-400">↔</span>
                            <span className="text-emerald-700">{pp.questionOptionPhrase}</span>
                          </div>
                          <p className="text-[11px] text-slate-500">{pp.meaningVi}</p>
                        </div>
                        <span className="self-start sm:self-center px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 font-black text-[10px]">
                          {pp.frequency}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="p-4 border-t border-slate-100 bg-slate-50 flex items-center justify-between gap-3">
                <button
                  onClick={() => setGrammarDrawerTier(null)}
                  className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 font-bold text-xs"
                >
                  Đóng
                </button>
                <div className="flex items-center gap-2">
                  {activeCheatsheetTab !== 'quiz' && (
                    <button
                      onClick={() => setActiveCheatsheetTab('quiz')}
                      className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs"
                    >
                      Làm Mini-Quiz →
                    </button>
                  )}
                  <button
                    onClick={() => {
                      const t = grammarDrawerTier;
                      setGrammarDrawerTier(null);
                      onStartPartDrill({ tier: t, part: 5, mode: 'sniper', nodeId: activeGrammarNodeId || `t${t}_gram` });
                    }}
                    className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xs shadow-md active:scale-95 transition-all"
                  >
                    Bắn Tỉa Part 5 →
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Part 1–7 Tactical Guide Modal */}
      <ToeicPartGuideModal
        isOpen={guideOpen}
        initialPart={guidePart}
        onClose={() => {
          if (activeGuideNodeId && onCompleteNode) {
            onCompleteNode(activeGuideNodeId);
          }
          setGuideOpen(false);
          setActiveGuideNodeId(null);
        }}
        onPracticePart={(part) => {
          if (activeGuideNodeId && onCompleteNode) {
            onCompleteNode(activeGuideNodeId);
          }
          setGuideOpen(false);
          onStartPartDrill({
            tier: currentTier,
            part,
            mode: part === 5 ? 'sniper' : 'drill',
            nodeId: activeGuideNodeId || `guide_p${part}`
          });
        }}
      />

      {/* Footer Telemetry Note */}
      <div className="text-center text-[11px] text-slate-400">
        Lộ trình TOEIC L&R Chuẩn Đầu Ra: {totalRoadmapNodes} chặng chi tiết • {toeicVocabulary.length} từ chuyên ngành • Cẩm nang Part 1–7.
      </div>
    </div>
  );
};
