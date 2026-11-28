import React, { useRef, useMemo } from 'react';
import {
  ArrowLeft,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Trophy,
  Flame,
  Target,
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { ToeicPartNumber, ToeicTargetScore, UserProgress } from '../types';
import { evaluateToeicReadiness } from '../utils/readinessGate';
import { toeicVocabulary } from '../data/toeicVocabulary';
import { buildUnifiedVocabulary } from '../data/vocabRegistry';
import { computeWordMemoryHealth } from '../utils/srsEngine';
import { triggerConfetti } from '../utils/confetti';
import { soundFx } from '../utils/soundFx';

interface ReadinessGateDashboardProps {
  onBack: () => void;
  progress: UserProgress;
  onChangeTarget: (score: ToeicTargetScore) => void;
  onRemediate: (targetView: string, focusPart?: ToeicPartNumber) => void;
}

export const ReadinessGateDashboard: React.FC<ReadinessGateDashboardProps> = ({
  onBack,
  progress,
  onChangeTarget,
  onRemediate
}) => {
  const confettiRef = useRef<HTMLCanvasElement | null>(null);
  const toeicIds = useMemo(() => toeicVocabulary.map(v => v.id), []);
  const allVocab = useMemo(() => buildUnifiedVocabulary([]), []);
  const evaluation = useMemo(() => evaluateToeicReadiness(progress, toeicIds), [progress, toeicIds]);
  const vocabHealth = useMemo(
    () =>
      computeWordMemoryHealth(
        allVocab,
        progress.learnedWords || [],
        progress.lastActivity || {},
        progress.srsData || {},
        progress.vocabLearnedDates || {}
      ),
    [allVocab, progress.learnedWords, progress.lastActivity, progress.srsData, progress.vocabLearnedDates]
  );

  // 90-Day Habit Streak Heatmap
  const last42Days = useMemo(() => {
    const activeSet = new Set(progress.activityDates || []);
    const days: { iso: string; active: boolean }[] = [];
    const today = new Date();
    for (let i = 41; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      const iso = d.toISOString().slice(0, 10);
      days.push({ iso, active: activeSet.has(iso) || (i === 0 && (progress.streak || 0) > 0) });
    }
    return days;
  }, [progress.activityDates, progress.streak]);

  const handleCelebrateReady = () => {
    soundFx.playLevelUp();
    triggerConfetti(confettiRef.current, 90);
  };

  return (
    <div className="max-w-4xl mx-auto px-3 sm:px-4 py-4 space-y-6">
      <canvas ref={confettiRef} className="fixed inset-0 pointer-events-none z-50" />

      {/* Top Nav */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
        <button
          onClick={() => { soundFx.playTap(); onBack(); }}
          className="p-2.5 rounded-2xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-bold flex items-center gap-1.5"
        >
          <ArrowLeft size={16} /> Quay lại
        </button>

        {/* Quick Target Switcher */}
        <div className="flex items-center gap-1.5 overflow-x-auto">
          <span className="text-xs font-bold text-slate-500">Mục tiêu cam kết:</span>
          {([450, 600, 750, 850, 990] as ToeicTargetScore[]).map(s => (
            <button
              key={s}
              onClick={() => { soundFx.playTap(); onChangeTarget(s); }}
              className={`px-2.5 py-1 rounded-xl text-xs font-black transition-all ${
                evaluation.targetScore === s
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {s}+
            </button>
          ))}
        </div>
      </div>

      {/* Main Readiness Gauge Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center sm:text-left">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-amber-300 font-black text-xs">
            <ShieldCheck size={14} /> HỆ THỐNG KIỂM ĐỊNH ĐẢM BẢO CHUẨN ĐẦU RA
          </span>
          <h2 className="text-2xl sm:text-3xl font-black">
            {evaluation.isCertifiedReady
              ? `🎉 BẠN ĐÃ ĐẠT CHUẨN ĐẦU RA ${evaluation.targetScore}+!`
              : `Đang tiến tới chuẩn ${evaluation.targetScore}+ TOEIC`}
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
            Để đảm bảo bạn đi thi thật đạt chắc chắn mốc <strong>{evaluation.targetScore}+</strong> mà không phụ thuộc may rủi, hệ thống khóa 4 cổng kiểm định bắt buộc dưới đây.
          </p>
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 pt-1 text-xs font-bold">
            <span className="px-3 py-1.5 rounded-xl bg-white/10">
              Điểm dự báo: <strong className="text-amber-300">{evaluation.predictedScore} / 990</strong>
            </span>
            {evaluation.isCertifiedReady && (
              <button
                onClick={handleCelebrateReady}
                className="px-4 py-1.5 rounded-xl bg-amber-400 text-slate-950 font-black flex items-center gap-1.5 shadow-md"
              >
                <Trophy size={14} /> Xác Nhận Chứng Nhận Sẵn Sàng
              </button>
            )}
          </div>
        </div>

        {/* Circular Progress Indicator */}
        <div className="relative w-36 h-36 flex items-center justify-center flex-shrink-0">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="52" stroke="rgba(255,255,255,0.12)" strokeWidth="10" fill="none" />
            <circle
              cx="60"
              cy="60"
              r="52"
              stroke={evaluation.isCertifiedReady ? '#10b981' : '#f59e0b'}
              strokeWidth="10"
              fill="none"
              strokeLinecap="round"
              strokeDasharray={`${(evaluation.readinessPct / 100) * 327} 327`}
            />
          </svg>
          <div className="absolute text-center">
            <p className="text-3xl font-black text-white">{evaluation.readinessPct}%</p>
            <p className="text-[10px] font-bold uppercase text-slate-300">Sẵn sàng</p>
          </div>
        </div>
      </div>

      {/* 4 Non-Negotiable Mastery Gates */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {evaluation.gates.map(gate => (
          <div
            key={gate.id}
            className={`p-5 rounded-3xl border-2 flex flex-col justify-between gap-4 transition-all ${
              gate.passed
                ? 'bg-emerald-50/70 border-emerald-400'
                : 'bg-white border-slate-200 shadow-sm'
            }`}
          >
            <div className="space-y-2">
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-black text-sm sm:text-base text-slate-900">{gate.title}</h3>
                {gate.passed ? (
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500 text-white font-black text-[10px] flex items-center gap-1 flex-shrink-0">
                    <CheckCircle2 size={12} /> ĐẠT
                  </span>
                ) : (
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 font-black text-[10px] flex items-center gap-1 flex-shrink-0">
                    <AlertCircle size={12} /> {gate.scorePct}%
                  </span>
                )}
              </div>

              <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all ${gate.passed ? 'bg-emerald-500' : 'bg-indigo-600'}`}
                  style={{ width: `${gate.scorePct}%` }}
                />
              </div>

              <p className="text-xs text-slate-600 leading-relaxed">{gate.detail}</p>
            </div>

            {gate.remediationAction && (
              <button
                onClick={() => {
                  soundFx.playTap();
                  onRemediate(gate.remediationAction!.targetView, gate.remediationAction!.focusPart);
                }}
                className="w-full py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xs flex items-center justify-center gap-1.5 shadow-sm active:scale-95 transition-all"
              >
                <Sparkles size={14} />
                <span>Đơn Thuốc Vá Lỗ Hổng: {gate.remediationAction.label}</span>
                <ArrowRight size={14} />
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Memory Health & Daily Review Prescription */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <h3 className="font-black text-sm text-slate-900">🧠 Sức Khỏe Thư Viện Từ Vựng (SM-2 Ebbinghaus)</h3>
          <p className="text-xs text-slate-600">
            Thư viện có <strong>{vocabHealth.totalInLibrary}</strong> từ • <strong>{vocabHealth.recentCount}</strong> từ mới học gần đây (≤72h) •{' '}
            <strong className="text-rose-600">{vocabHealth.forgettingRiskCount}</strong> từ nguy cơ quên cao • Độ nhớ TB <strong>{vocabHealth.averageRetentionPct}%</strong>
          </p>
        </div>
        <button
          onClick={() => { soundFx.playTap(); onRemediate('daily_review'); }}
          className="px-4 py-2.5 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 hover:opacity-95 text-white font-black text-xs whitespace-nowrap shadow-md flex items-center gap-1.5 active:scale-95 transition-all"
        >
          <Flame size={15} className="fill-white" />
          <span>Ôn Hằng Ngày ({vocabHealth.recentCount + vocabHealth.forgettingRiskCount})</span>
        </button>
      </div>

      {/* 42-Day Habit Consistency Heatmap */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-black text-sm text-slate-900 flex items-center gap-2">
            <Flame size={18} className="text-orange-500 fill-orange-500" />
            Biểu Đồ Kỷ Luật Học Tập 6 Tuần Gần Nhất
          </h3>
          <span className="text-xs font-bold text-orange-600 bg-orange-50 px-2.5 py-1 rounded-full">
            Chuỗi hiện tại: {progress.streak || 0} ngày
          </span>
        </div>

        <div className="grid grid-cols-14 sm:grid-cols-21 gap-1.5">
          {last42Days.map(day => (
            <div
              key={day.iso}
              title={day.iso}
              className={`h-5 rounded-md transition-all ${
                day.active
                  ? 'bg-gradient-to-tr from-emerald-500 to-teal-400 shadow-sm'
                  : 'bg-slate-100 border border-slate-200/70'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
