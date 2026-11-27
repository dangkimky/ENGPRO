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
  AlertTriangle
} from 'lucide-react';
import { ToeicPartNumber, ToeicTierLevel, UserProgress } from '../types';
import { TOEIC_GRAMMAR_FORMULAS, CONFUSING_PAIRS, PARAPHRASE_MATRIX } from '../data/toeicGrammar';
import { toeicVocabulary } from '../data/toeicVocabulary';
import { soundFx } from '../utils/soundFx';
import { multiAccentAudio } from '../utils/multiAccentAudio';

interface RoadmapTierSpec {
  tier: ToeicTierLevel;
  badge: string;
  title: string;
  scoreRange: string;
  targetSubtitle: string;
  gradient: string;
  accentColor: string;
  nodes: {
    id: string;
    label: string;
    desc: string;
    kind: 'vocab' | 'grammar' | 'listening' | 'reading' | 'boss';
    focusPart?: ToeicPartNumber;
  }[];
}

export const TOEIC_ROADMAP_TIERS: RoadmapTierSpec[] = [
  {
    tier: 1,
    badge: 'CẤP 1',
    title: 'Foundation — Xây Móng Vững Chắc',
    scoreRange: '0 → 350+',
    targetSubtitle: '400 từ công sở cốt lõi • 8 từ loại • Nghe bắt khóa Part 1 & Part 2',
    gradient: 'from-emerald-500 to-teal-600',
    accentColor: 'emerald',
    nodes: [
      { id: 't1_vocab', label: 'Từ vựng Nền Tảng', desc: '15 từ công sở thiết yếu (Cấp 1)', kind: 'vocab' },
      { id: 't1_gram', label: 'Công thức Part 5 Nền', desc: 'Vị trí Danh/Động/Tính/Trạng trong 3s', kind: 'grammar' },
      { id: 't1_listen', label: 'Nghe Part 1 & 2 Cơ bản', desc: 'Mô tả tranh tĩnh & câu hỏi Wh-', kind: 'listening', focusPart: 1 },
      { id: 't1_boss', label: 'Boss Cấp 1 (350+ Gate)', desc: 'Thử thách 3 mạng hạ trùm để lên Cấp 2', kind: 'boss' }
    ]
  },
  {
    tier: 2,
    badge: 'CẤP 2',
    title: 'Target 450+ — Chuẩn Đầu Ra Cơ Bản',
    scoreRange: '350 → 450+',
    targetSubtitle: 'Word Form • Bị động • Bẫy đồng âm Part 2 • Đọc Email/Thông báo đơn',
    gradient: 'from-sky-500 to-blue-600',
    accentColor: 'sky',
    nodes: [
      { id: 't2_vocab', label: 'Từ vựng Văn phòng & Du lịch', desc: 'Cụm từ lịch trình, đặt chỗ, nhân sự', kind: 'vocab' },
      { id: 't2_gram', label: 'Công thức Bị Động & Giới Từ', desc: 'Nhận diện bị động thiếu tân ngữ & cặp Due to/Because', kind: 'grammar' },
      { id: 't2_listen', label: 'Săn Bẫy Đồng Âm Part 2', desc: 'Luyện tai 4 giọng tránh lặp âm sai nghĩa', kind: 'listening', focusPart: 2 },
      { id: 't2_read', label: 'Sniper Part 5 & Đọc Đơn', desc: 'Tăng tốc độ đọc Notice/Email cơ bản', kind: 'reading', focusPart: 5 },
      { id: 't2_boss', label: 'Boss Cấp 2 (450+ Gate)', desc: 'Vượt Boss nhận Rương Báu +15 Ngọc', kind: 'boss' }
    ]
  },
  {
    tier: 3,
    badge: 'CẤP 3',
    title: 'Target 600+ — Chuẩn Tốt Nghiệp Đại Học',
    scoreRange: '450 → 600+',
    targetSubtitle: 'Mệnh đề quan hệ • Rút gọn V-ing/V3 • Part 3 Biểu đồ • Part 7 Đoạn kép',
    gradient: 'from-indigo-600 to-purple-600',
    accentColor: 'indigo',
    nodes: [
      { id: 't3_vocab', label: 'Từ vựng Hợp đồng & Marketing', desc: 'Thuật ngữ giao dịch, tuân thủ, khuyến mãi', kind: 'vocab' },
      { id: 't3_gram', label: 'Rút gọn MĐQH & Bẫy "to + V-ing"', desc: 'Phân biệt chủ/bị động & committed to V-ing', kind: 'grammar' },
      { id: 't3_listen', label: 'Part 3/4 Đối Chiếu Bảng Biểu', desc: 'Nghe hội thoại nhiều người & đọc lịch trình', kind: 'listening', focusPart: 3 },
      { id: 't3_read', label: 'Part 6 Chèn Câu & Part 7 Kép', desc: 'Kỹ năng nối ý giữa 2 văn bản đối chiếu', kind: 'reading', focusPart: 6 },
      { id: 't3_boss', label: 'Boss Cấp 3 (600+ Gate)', desc: 'Đạt chuẩn tốt nghiệp ĐH & mở Cấp 4', kind: 'boss' }
    ]
  },
  {
    tier: 4,
    badge: 'CẤP 4',
    title: 'Target 750+ — Chuyên Viên Doanh Nghiệp',
    scoreRange: '600 → 750+',
    targetSubtitle: 'Đảo ngữ ĐK • Thức Giả Định • Ma trận Paraphrase • Đọc Triple Passages',
    gradient: 'from-amber-500 to-orange-600',
    accentColor: 'amber',
    nodes: [
      { id: 't4_vocab', label: 'Từ vựng Tài chính & Pháp lý', desc: 'Kiểm toán, dao động, rủi ro, điều khoản', kind: 'vocab' },
      { id: 't4_gram', label: 'Giả Định & Đảo ngữ Should/Were', desc: 'Bắt bẫy "recommend that S + V(inf)"', kind: 'grammar' },
      { id: 't4_listen', label: 'Part 3/4 Hàm Ý Tốc Độ 1.1x', desc: 'Suy luận ý ẩn dụ người nói (Implied Meaning)', kind: 'listening', focusPart: 4 },
      { id: 't4_read', label: 'Part 7 Đoạn Kép & Ma Trận Paraphrase', desc: 'Làm chủ 100% từ đồng nghĩa chuyển tiếp ETS', kind: 'reading', focusPart: 7 },
      { id: 't4_boss', label: 'Boss Cấp 4 (750+ Gate)', desc: 'Khẳng định trình độ doanh nghiệp quốc tế', kind: 'boss' }
    ]
  },
  {
    tier: 5,
    badge: 'CẤP 5',
    title: 'Mastery 850–990 — Chinh Phục Thủ Khoa',
    scoreRange: '750 → 990',
    targetSubtitle: 'Cặp từ dễ nhầm C1 • Đảo ngữ phủ định • Nghe 1.2x • Suy luận 3 văn bản',
    gradient: 'from-rose-600 via-purple-600 to-indigo-700',
    accentColor: 'rose',
    nodes: [
      { id: 't5_vocab', label: 'Từ vựng C1 & Cặp Từ Dễ Nhầm', desc: 'Complement/Compliment, Mitigate, Stringent', kind: 'vocab' },
      { id: 't5_gram', label: 'Đảo ngữ Phủ định & Cleft', desc: 'Not until / Rarely / Provided that nâng cao', kind: 'grammar' },
      { id: 't5_read', label: 'Triple Passages & Suy Luận Chéo', desc: 'Giải mã Email + Thông báo + Tin nhắn nội bộ', kind: 'reading', focusPart: 7 },
      { id: 't5_boss', label: 'Trùm Cuối 990 (Final Boss)', desc: 'Chinh phục huy hiệu Thủ Khoa TOEIC ENGPRO', kind: 'boss' }
    ]
  }
];

interface ToeicRoadmapViewProps {
  progress: UserProgress;
  onStartPartDrill: (options: {
    part?: ToeicPartNumber;
    tier: ToeicTierLevel;
    mode: 'drill' | 'sniper' | 'boss';
    nodeId: string;
  }) => void;
  onStartVocabSwipe: (tier: ToeicTierLevel, nodeId: string) => void;
}

export const ToeicRoadmapView: React.FC<ToeicRoadmapViewProps> = ({
  progress,
  onStartPartDrill,
  onStartVocabSwipe
}) => {
  const currentTier: ToeicTierLevel = progress.toeicTier || 1;
  const completedNodes = progress.completedRoadmapNodes || [];
  const bossesDefeated = progress.bossesDefeated || [];

  const [grammarDrawerTier, setGrammarDrawerTier] = useState<ToeicTierLevel | null>(null);
  const [activeCheatsheetTab, setActiveCheatsheetTab] = useState<'formulas' | 'pairs' | 'paraphrase'>('formulas');

  const tierFormulas = useMemo(() => {
    if (!grammarDrawerTier) return [];
    return TOEIC_GRAMMAR_FORMULAS.filter(f => f.tier <= grammarDrawerTier).reverse();
  }, [grammarDrawerTier]);

  const speakPhrase = (text: string) => {
    soundFx.playTap(0.25);
    multiAccentAudio.speakSingle(text, { accent: 'US', rate: 0.95 });
  };

  return (
    <div className="space-y-6">
      {/* Quick Reference Toolbox Banner */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <button
          onClick={() => {
            soundFx.playTap();
            setActiveCheatsheetTab('formulas');
            setGrammarDrawerTier(currentTier);
          }}
          className="p-3.5 rounded-2xl bg-white border border-slate-200 hover:border-indigo-400 text-left flex items-center gap-3 shadow-sm transition-all active:scale-[0.98]"
        >
          <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center flex-shrink-0">
            <BookMarked size={20} />
          </div>
          <div>
            <h4 className="font-black text-xs text-slate-900">20 Công Thức Giải Nhanh 3s</h4>
            <p className="text-[11px] text-slate-500">Mẹo bắt đáp án Part 5–6 tức thì</p>
          </div>
        </button>

        <button
          onClick={() => {
            soundFx.playTap();
            setActiveCheatsheetTab('pairs');
            setGrammarDrawerTier(currentTier);
          }}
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
          onClick={() => {
            soundFx.playTap();
            setActiveCheatsheetTab('paraphrase');
            setGrammarDrawerTier(currentTier);
          }}
          className="p-3.5 rounded-2xl bg-white border border-slate-200 hover:border-emerald-400 text-left flex items-center gap-3 shadow-sm transition-all active:scale-[0.98]"
        >
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0">
            <Sparkles size={20} />
          </div>
          <div>
            <h4 className="font-black text-xs text-slate-900">Ma Trận Paraphrase ETS</h4>
            <p className="text-[11px] text-slate-500">Từ khóa hay biến hình ở Part 3–7</p>
          </div>
        </button>
      </div>

      {/* 5-Tier Winding Skill Path */}
      <div className="space-y-6">
        {TOEIC_ROADMAP_TIERS.map(tierSpec => {
          const isUnlocked = tierSpec.tier <= currentTier;
          const isBossCleared = bossesDefeated.includes(tierSpec.tier);

          return (
            <div
              key={tierSpec.tier}
              className={`rounded-3xl border-2 overflow-hidden transition-all ${
                isUnlocked
                  ? 'border-slate-200 bg-white shadow-md'
                  : 'border-slate-200/70 bg-slate-50/70 opacity-75'
              }`}
            >
              {/* Tier Banner Header */}
              <div className={`p-4 sm:p-5 bg-gradient-to-r ${tierSpec.gradient} text-white flex flex-col sm:flex-row sm:items-center justify-between gap-2`}>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-white/20 backdrop-blur-sm font-black text-[10px] uppercase tracking-wider">
                      {tierSpec.badge} • {tierSpec.scoreRange}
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

              {/* Winding Skill Nodes */}
              <div className="p-4 sm:p-6 space-y-3">
                {tierSpec.nodes.map((node, idx) => {
                  const isCompleted = completedNodes.includes(node.id);
                  const isBoss = node.kind === 'boss';
                  const offsetClass = idx % 2 === 1 ? 'sm:ml-8' : 'sm:mr-8';

                  const nodeIcon =
                    node.kind === 'vocab' ? <Flame size={18} /> :
                    node.kind === 'grammar' ? <BookMarked size={18} /> :
                    node.kind === 'listening' ? <Headphones size={18} /> :
                    node.kind === 'reading' ? <BookOpen size={18} /> :
                    <Shield size={18} />;

                  const handleNodeClick = () => {
                    if (!isUnlocked) {
                      soundFx.playWrong();
                      return;
                    }
                    soundFx.playTap();
                    if (node.kind === 'vocab') {
                      onStartVocabSwipe(tierSpec.tier, node.id);
                    } else if (node.kind === 'grammar') {
                      setActiveCheatsheetTab('formulas');
                      setGrammarDrawerTier(tierSpec.tier);
                    } else if (node.kind === 'boss') {
                      onStartPartDrill({ tier: tierSpec.tier, mode: 'boss', nodeId: node.id });
                    } else {
                      onStartPartDrill({
                        tier: tierSpec.tier,
                        part: node.focusPart,
                        mode: node.focusPart === 5 ? 'sniper' : 'drill',
                        nodeId: node.id
                      });
                    }
                  };

                  return (
                    <button
                      key={node.id}
                      disabled={!isUnlocked}
                      onClick={handleNodeClick}
                      className={`w-full ${offsetClass} p-3.5 sm:p-4 rounded-2xl border-2 text-left flex items-center justify-between gap-3 transition-all ${
                        !isUnlocked
                          ? 'bg-slate-100 border-slate-200 cursor-not-allowed'
                          : isBoss
                          ? isCompleted
                            ? 'bg-amber-50 border-amber-400 shadow-sm'
                            : 'bg-gradient-to-r from-rose-50 to-amber-50 border-rose-300 hover:border-rose-500 shadow-sm active:scale-[0.99]'
                          : isCompleted
                          ? 'bg-emerald-50/60 border-emerald-300 hover:border-emerald-500 active:scale-[0.99]'
                          : 'bg-white border-slate-200 hover:border-indigo-500 hover:shadow-md active:scale-[0.99]'
                      }`}
                    >
                      <div className="flex items-center gap-3.5">
                        <div
                          className={`w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0 font-black ${
                            !isUnlocked
                              ? 'bg-slate-200 text-slate-400'
                              : isCompleted
                              ? 'bg-emerald-500 text-white shadow-sm'
                              : isBoss
                              ? 'bg-gradient-to-tr from-rose-600 to-amber-500 text-white shadow-md animate-pulse'
                              : 'bg-indigo-100 text-indigo-700'
                          }`}
                        >
                          {!isUnlocked ? <Lock size={18} /> : isCompleted ? <CheckCircle2 size={20} /> : nodeIcon}
                        </div>

                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <h4 className="font-black text-sm text-slate-900">{node.label}</h4>
                            {isBoss && (
                              <span className="px-2 py-0.5 rounded-full bg-rose-600 text-white font-black text-[10px]">
                                BOSS 3 MẠNG
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-slate-500 mt-0.5">{node.desc}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 flex-shrink-0">
                        {isUnlocked && (
                          <span className={`text-xs font-black px-2.5 py-1 rounded-xl ${
                            isCompleted
                              ? 'bg-emerald-100 text-emerald-800'
                              : isBoss
                              ? 'bg-rose-600 text-white'
                              : 'bg-indigo-600 text-white'
                          }`}>
                            {isCompleted ? 'Ôn lại' : isBoss ? 'Đấu Trùm' : 'Học ngay'}
                          </span>
                        )}
                        <ChevronRight size={16} className="text-slate-400" />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Grammar Formula / Confusing Pairs / Paraphrase Modal Drawer */}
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
                    Cẩm Nang Giải Nhanh TOEIC (Tới Cấp {grammarDrawerTier})
                  </h3>
                  <p className="text-xs text-slate-500">
                    Bấm biểu tượng loa để nghe câu mẫu & ghi nhớ quy tắc trong 3 giây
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
                  { id: 'formulas', label: `⚡ Công Thức 3s (${tierFormulas.length})` },
                  { id: 'pairs', label: `⚠️ Cặp Từ Dễ Nhầm (${CONFUSING_PAIRS.length})` },
                  { id: 'paraphrase', label: `🔄 Ma Trận Paraphrase (${PARAPHRASE_MATRIX.length})` }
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
              <div className="p-4 sm:p-5 overflow-y-auto space-y-3 flex-1">
                {activeCheatsheetTab === 'formulas' && tierFormulas.map(f => (
                  <div key={f.id} className="p-4 rounded-2xl border border-slate-200 bg-slate-50/60 space-y-2">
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
                    <p className="text-xs text-slate-600 leading-relaxed">{f.explanationVi}</p>
                    <p className="text-xs text-slate-800 italic">Ví dụ: {f.exampleSentence}</p>
                    <p className="text-[11px] text-rose-600 font-bold">⚠️ Bẫy thường gặp: {f.commonTrap}</p>
                  </div>
                ))}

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
                <button
                  onClick={() => {
                    const t = grammarDrawerTier;
                    setGrammarDrawerTier(null);
                    onStartPartDrill({ tier: t, part: 5, mode: 'sniper', nodeId: `t${t}_gram` });
                  }}
                  className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xs shadow-md active:scale-95 transition-all"
                >
                  Thực hành Bắn Tỉa Part 5 ngay →
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Quick TOEIC Vocab Preview Count */}
      <div className="text-center text-[11px] text-slate-400">
        Kho dữ liệu TOEIC ETS tích hợp {toeicVocabulary.length} từ chuyên ngành & 20 công thức giải nhanh 3 giây.
      </div>
    </div>
  );
};
