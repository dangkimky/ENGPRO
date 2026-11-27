import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Target,
  Award,
  MessageSquare,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Clock,
  Headphones,
  BookOpen,
  Zap,
  X
} from 'lucide-react';
import { LearningTrack, ToeicTargetScore } from '../types';
import { soundFx } from '../utils/soundFx';

interface OnboardingGoalModalProps {
  isOpen: boolean;
  initialTrack?: LearningTrack;
  initialTarget?: ToeicTargetScore;
  initialDailyMins?: number;
  canClose?: boolean;
  onClose?: () => void;
  onComplete: (config: {
    track: LearningTrack;
    toeicTargetScore: ToeicTargetScore;
    dailyGoalMins: number;
    launchDiagnostic: boolean;
  }) => void;
}

const TARGET_OPTIONS: { score: ToeicTargetScore; label: string; desc: string; badge: string }[] = [
  { score: 450, label: '450+ TOEIC', desc: 'Chuẩn đầu ra cơ bản Cao đẳng / ĐH không chuyên', badge: 'Nền tảng' },
  { score: 600, label: '600+ TOEIC', desc: 'Chuẩn tốt nghiệp Đại học & Tuyển dụng phổ biến', badge: 'Phổ biến nhất' },
  { score: 750, label: '750+ TOEIC', desc: 'Chuyên viên doanh nghiệp / Tập đoàn đa quốc gia', badge: 'Cạnh tranh cao' },
  { score: 850, label: '850+ TOEIC', desc: 'Quản lý cấp cao & Hàng không / Tài chính', badge: 'Tinh anh' },
  { score: 990, label: '900–990 TOEIC', desc: 'Chinh phục điểm tối đa Reading & Listening', badge: 'Thủ khoa' }
];

export const OnboardingGoalModal: React.FC<OnboardingGoalModalProps> = ({
  isOpen,
  initialTrack = 'toeic',
  initialTarget = 600,
  initialDailyMins = 30,
  canClose = false,
  onClose,
  onComplete
}) => {
  const [step, setStep] = useState<1 | 2>(1);
  const [track, setTrack] = useState<LearningTrack>(initialTrack);
  const [targetScore, setTargetScore] = useState<ToeicTargetScore>(initialTarget);
  const [dailyMins, setDailyMins] = useState<number>(initialDailyMins);

  if (!isOpen) return null;

  const handleTrackSelect = (selected: LearningTrack) => {
    soundFx.playTap();
    setTrack(selected);
    if (selected === 'toeic') {
      setStep(2);
    } else {
      onComplete({
        track: selected,
        toeicTargetScore: targetScore,
        dailyGoalMins: dailyMins,
        launchDiagnostic: false
      });
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <motion.div
        initial={{ scale: 0.94, opacity: 0, y: 16 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.94, opacity: 0 }}
        className="w-full max-w-xl bg-white text-slate-900 rounded-3xl p-5 sm:p-7 shadow-2xl border border-slate-200 relative my-auto"
      >
        {canClose && onClose && (
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 transition-colors"
            title="Đóng"
          >
            <X size={18} />
          </button>
        )}

        <AnimatePresence mode="wait">
          {step === 1 ? (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 12 }}
              className="space-y-5"
            >
              <div className="text-center space-y-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 font-black text-xs border border-indigo-200">
                  <Sparkles size={14} /> Bước 1 / 2 • Cá nhân hóa mục tiêu
                </span>
                <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900">
                  Hôm nay bạn muốn chinh phục mục tiêu nào?
                </h2>
                <p className="text-xs sm:text-sm text-slate-500">
                  Hệ thống tự động điều chỉnh bản đồ lộ trình, bài thi thử và nhiệm vụ hàng ngày theo lựa chọn của bạn.
                </p>
              </div>

              <div className="space-y-3">
                {/* Track 1: TOEIC L&R */}
                <button
                  onClick={() => handleTrackSelect('toeic')}
                  className={`w-full p-4 sm:p-5 rounded-2xl border-2 text-left transition-all flex items-start gap-4 group active:scale-[0.99] ${
                    track === 'toeic'
                      ? 'border-indigo-600 bg-indigo-50/70 shadow-lg shadow-indigo-100'
                      : 'border-slate-200 hover:border-indigo-400 bg-white'
                  }`}
                >
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-600 to-blue-600 text-white flex items-center justify-center flex-shrink-0 shadow-md">
                    <Target size={24} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-black text-base text-slate-900 group-hover:text-indigo-700">
                        TOEIC Listening & Reading (0 → 990)
                      </h3>
                      <span className="px-2 py-0.5 rounded-full bg-amber-400 text-slate-950 font-black text-[10px]">
                        Đề xuất
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      Chuyên sâu 100% Part 1–7, luyện nghe 4 giọng Mỹ–Anh–Úc–Canada, Sniper Part 5, cam kết chuẩn đầu ra 450–850+.
                    </p>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-white border border-indigo-200 text-indigo-700 flex items-center gap-1">
                        <Headphones size={11} /> Part 1–4 Đa Giọng
                      </span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-white border border-indigo-200 text-indigo-700 flex items-center gap-1">
                        <BookOpen size={11} /> Part 5–7 Split-Pane
                      </span>
                    </div>
                  </div>
                  <ArrowRight size={20} className="text-indigo-500 self-center flex-shrink-0" />
                </button>

                {/* Track 2: VSTEP */}
                <button
                  onClick={() => handleTrackSelect('vstep')}
                  className={`w-full p-4 sm:p-5 rounded-2xl border-2 text-left transition-all flex items-start gap-4 group active:scale-[0.99] ${
                    track === 'vstep'
                      ? 'border-amber-500 bg-amber-50/60 shadow-md'
                      : 'border-slate-200 hover:border-amber-400 bg-white'
                  }`}
                >
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-500 text-white flex items-center justify-center flex-shrink-0 shadow-md">
                    <Award size={24} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-black text-base text-slate-900 group-hover:text-amber-700">
                      Chứng chỉ VSTEP B1 – B2 – C1
                    </h3>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      Đủ 4 kỹ năng Nghe – Nói – Đọc – Viết chuẩn Bộ GD&ĐT, chấm bài luận Task 1/2 và gọi thoại 1:1 cùng Giám khảo AI.
                    </p>
                  </div>
                  <ArrowRight size={20} className="text-slate-400 self-center flex-shrink-0" />
                </button>

                {/* Track 3: General Communication */}
                <button
                  onClick={() => handleTrackSelect('general')}
                  className={`w-full p-4 sm:p-5 rounded-2xl border-2 text-left transition-all flex items-start gap-4 group active:scale-[0.99] ${
                    track === 'general'
                      ? 'border-emerald-500 bg-emerald-50/60 shadow-md'
                      : 'border-slate-200 hover:border-emerald-400 bg-white'
                  }`}
                >
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-600 text-white flex items-center justify-center flex-shrink-0 shadow-md">
                    <MessageSquare size={24} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-black text-base text-slate-900 group-hover:text-emerald-700">
                      Giao tiếp Thực chiến & Từ vựng Cốt lõi
                    </h3>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      1.010 từ vựng đời sống, phiên học 15 phút mỗi ngày, đọc truyện song ngữ và luyện phản xạ nói tự nhiên.
                    </p>
                  </div>
                  <ArrowRight size={20} className="text-slate-400 self-center flex-shrink-0" />
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              className="space-y-5"
            >
              <div className="flex items-center justify-between">
                <button
                  onClick={() => setStep(1)}
                  className="text-xs font-bold text-slate-500 hover:text-slate-800"
                >
                  ← Đổi chứng chỉ
                </button>
                <span className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 font-black text-xs border border-indigo-200">
                  Bước 2 / 2 • Mục tiêu TOEIC L&R
                </span>
              </div>

              <div className="space-y-1">
                <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                  Chọn mức điểm đầu ra bạn cam kết đạt được
                </h2>
                <p className="text-xs text-slate-500">
                  Hệ thống sẽ khóa 4 Cổng Kiểm Định Đầu Ra (Từ vựng, 7 Parts, Tốc độ đọc, 2 đề liên tiếp) đúng theo mốc này.
                </p>
              </div>

              {/* Target Score Selector */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {TARGET_OPTIONS.map(opt => {
                  const selected = targetScore === opt.score;
                  return (
                    <button
                      key={opt.score}
                      onClick={() => { soundFx.playTap(); setTargetScore(opt.score); }}
                      className={`p-3.5 rounded-2xl border-2 text-left transition-all flex items-start justify-between gap-2 ${
                        selected
                          ? 'border-indigo-600 bg-indigo-50 shadow-sm'
                          : 'border-slate-200 hover:border-indigo-300 bg-white'
                      }`}
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-black text-sm text-slate-900">{opt.label}</span>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                            {opt.badge}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 mt-1">{opt.desc}</p>
                      </div>
                      {selected && <CheckCircle2 size={18} className="text-indigo-600 flex-shrink-0" />}
                    </button>
                  );
                })}
              </div>

              {/* Daily Time Commitment */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5">
                <div className="flex items-center justify-between text-xs font-black text-slate-700">
                  <span className="flex items-center gap-1.5">
                    <Clock size={15} className="text-indigo-600" /> Thời gian luyện mỗi ngày:
                  </span>
                  <span className="text-indigo-700">{dailyMins} phút / ngày</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {[15, 30, 45].map(m => (
                    <button
                      key={m}
                      onClick={() => { soundFx.playTap(); setDailyMins(m); }}
                      className={`py-2 rounded-xl font-black text-xs transition-all ${
                        dailyMins === m
                          ? 'bg-indigo-600 text-white shadow-md'
                          : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      {m} phút ({m === 15 ? 'Nhẹ' : m === 30 ? 'Chuẩn' : 'Tăng tốc'})
                    </button>
                  ))}
                </div>
              </div>

              {/* Two Final CTA Options */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <button
                  onClick={() => {
                    soundFx.playCorrect(3);
                    onComplete({
                      track: 'toeic',
                      toeicTargetScore: targetScore,
                      dailyGoalMins: dailyMins,
                      launchDiagnostic: true
                    });
                  }}
                  className="py-3.5 px-4 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:opacity-95 text-white font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-indigo-200 active:scale-95 transition-all"
                >
                  <Zap size={16} className="fill-amber-300 text-amber-300" />
                  <span>Đo Trình Độ Ngay (15')</span>
                </button>

                <button
                  onClick={() => {
                    soundFx.playTap();
                    onComplete({
                      track: 'toeic',
                      toeicTargetScore: targetScore,
                      dailyGoalMins: dailyMins,
                      launchDiagnostic: false
                    });
                  }}
                  className="py-3.5 px-4 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-black text-xs sm:text-sm flex items-center justify-center gap-2 active:scale-95 transition-all"
                >
                  <span>Vào Lộ Trình Ngay</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};
