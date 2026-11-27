import React, { useState, useMemo } from 'react';
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  Flame,
  Target,
  ArrowRight,
  Sparkles,
  BookOpen,
  ShieldAlert
} from 'lucide-react';
import { ToeicPartNumber, ToeicStudyPlanConfig, ToeicTargetScore, UserProgress } from '../types';
import { TOEIC_STUDY_PRESETS, generateToeicSchedule } from '../utils/readinessGate';
import { soundFx } from '../utils/soundFx';

interface ToeicStudyPlannerProps {
  onBack: () => void;
  progress: UserProgress;
  onSavePlan: (plan: ToeicStudyPlanConfig) => void;
  onLaunchTask: (view: string, focusPart?: ToeicPartNumber) => void;
}

export const ToeicStudyPlanner: React.FC<ToeicStudyPlannerProps> = ({
  onBack,
  progress,
  onSavePlan,
  onLaunchTask
}) => {
  const defaultExamDate = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() + 60);
    return d.toISOString().slice(0, 10);
  }, []);

  const currentPlan = progress.toeicStudyPlan;
  const [selectedPresetId, setSelectedPresetId] = useState<ToeicStudyPlanConfig['planId']>(
    currentPlan?.planId || 'steady_60'
  );
  const [targetScore, setTargetScore] = useState<ToeicTargetScore>(
    currentPlan?.targetScore || progress.toeicTargetScore || 600
  );
  const [examDateIso, setExamDateIso] = useState<string>(
    currentPlan?.examDateIso || defaultExamDate
  );
  const [activeTab, setActiveTab] = useState<'schedule' | 'playbook'>('schedule');

  const activePreset = TOEIC_STUDY_PRESETS.find(p => p.id === selectedPresetId) || TOEIC_STUDY_PRESETS[2];

  const scheduleDays = useMemo(
    () => generateToeicSchedule(selectedPresetId, activePreset.durationDays, targetScore),
    [selectedPresetId, activePreset.durationDays, targetScore]
  );

  const completedDays = currentPlan?.completedDayIndices || [];

  const handleSelectPreset = (presetId: ToeicStudyPlanConfig['planId']) => {
    soundFx.playTap();
    const p = TOEIC_STUDY_PRESETS.find(item => item.id === presetId)!;
    setSelectedPresetId(presetId);
    setTargetScore(p.defaultTarget);
    const d = new Date();
    d.setDate(d.getDate() + p.durationDays);
    const iso = d.toISOString().slice(0, 10);
    setExamDateIso(iso);

    onSavePlan({
      planId: presetId,
      planTitle: p.title,
      targetScore: p.defaultTarget,
      examDateIso: iso,
      dailyMinutes: p.recommendedDailyMins,
      startedAt: Date.now(),
      completedDayIndices: []
    });
  };

  const toggleDayDone = (dayIdx: number) => {
    soundFx.playCorrect(2);
    const exists = completedDays.includes(dayIdx);
    const nextDone = exists ? completedDays.filter(i => i !== dayIdx) : [...completedDays, dayIdx];
    onSavePlan({
      planId: selectedPresetId,
      planTitle: activePreset.title,
      targetScore,
      examDateIso,
      dailyMinutes: activePreset.recommendedDailyMins,
      startedAt: currentPlan?.startedAt || Date.now(),
      completedDayIndices: nextDone
    });
  };

  const daysUntilExam = useMemo(() => {
    const diff = new Date(examDateIso).getTime() - Date.now();
    return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
  }, [examDateIso]);

  return (
    <div className="max-w-5xl mx-auto px-3 sm:px-4 py-4 space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
        <button
          onClick={() => { soundFx.playTap(); onBack(); }}
          className="p-2.5 rounded-2xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-bold flex items-center gap-1.5"
        >
          <ArrowLeft size={16} /> Quay lại
        </button>

        <div className="flex items-center gap-2 text-xs font-black text-indigo-700 bg-indigo-50 px-3 py-1.5 rounded-xl border border-indigo-200">
          <Calendar size={15} />
          <span>Còn {daysUntilExam} ngày tới kỳ thi ({examDateIso})</span>
        </div>
      </div>

      {/* 4 Strategic Plans Presets */}
      <div className="space-y-3">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900">
            📅 Kế Hoạch Học & Luyện Thi TOEIC Chiến Lược
          </h2>
          <p className="text-xs text-slate-500">
            Chọn 1 trong 4 lộ trình chuẩn hóa theo quỹ thời gian của bạn — hệ thống tự động tạo lịch học từng ngày và chiến thuật 7 ngày cuối.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {TOEIC_STUDY_PRESETS.map(p => {
            const active = selectedPresetId === p.id;
            return (
              <button
                key={p.id}
                onClick={() => handleSelectPreset(p.id)}
                className={`p-4 rounded-2xl border-2 text-left transition-all flex flex-col justify-between gap-3 ${
                  active
                    ? 'border-indigo-600 bg-indigo-50/70 shadow-md'
                    : 'border-slate-200 bg-white hover:border-indigo-300'
                }`}
              >
                <div className="space-y-1.5">
                  <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 font-black text-[10px]">
                    {p.badge}
                  </span>
                  <h3 className="font-black text-sm text-slate-900 leading-snug">{p.title}</h3>
                  <p className="text-[11px] text-slate-600 leading-relaxed">{p.subtitle}</p>
                </div>

                <div className="pt-2 border-t border-slate-200/70 flex items-center justify-between text-[11px] font-bold text-indigo-700">
                  <span>{p.recommendedDailyMins} phút/ngày</span>
                  <span>Mục tiêu {p.defaultTarget}+</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Custom Exam Date & Tab Switch */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            onClick={() => { soundFx.playTap(); setActiveTab('schedule'); }}
            className={`px-3.5 py-2 rounded-xl font-black text-xs transition-all ${
              activeTab === 'schedule' ? 'bg-indigo-600 text-white shadow-sm' : 'bg-slate-100 text-slate-600'
            }`}
          >
            📆 Lịch Trình Từng Ngày ({completedDays.length}/{scheduleDays.length} ngày)
          </button>
          <button
            onClick={() => { soundFx.playTap(); setActiveTab('playbook'); }}
            className={`px-3.5 py-2 rounded-xl font-black text-xs transition-all ${
              activeTab === 'playbook' ? 'bg-slate-900 text-amber-300 shadow-sm' : 'bg-slate-100 text-slate-600'
            }`}
          >
            🏆 Chiến Thuật Phòng Thi 10-8-55 & 7 Ngày Cuối
          </button>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <label className="font-bold text-slate-600">Ngày thi dự kiến:</label>
          <input
            type="date"
            value={examDateIso}
            onChange={e => setExamDateIso(e.target.value)}
            className="px-2.5 py-1.5 rounded-xl border border-slate-300 font-bold text-slate-800 text-xs"
          />
        </div>
      </div>

      {/* Schedule Day-by-Day Checklist */}
      {activeTab === 'schedule' ? (
        <div className="space-y-2.5 max-h-[60vh] overflow-y-auto pr-1">
          {scheduleDays.map(day => {
            const done = completedDays.includes(day.dayIndex);
            return (
              <div
                key={day.dayIndex}
                className={`p-4 rounded-2xl border-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-all ${
                  done
                    ? 'bg-emerald-50/60 border-emerald-300 opacity-85'
                    : day.isBossOrMockDay
                    ? 'bg-amber-50/70 border-amber-300'
                    : 'bg-white border-slate-200'
                }`}
              >
                <div className="flex items-start gap-3">
                  <button
                    onClick={() => toggleDayDone(day.dayIndex)}
                    className={`w-7 h-7 rounded-xl border-2 flex items-center justify-center flex-shrink-0 mt-0.5 transition-all ${
                      done ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-300 hover:border-indigo-500'
                    }`}
                    title="Đánh dấu hoàn thành"
                  >
                    {done && <CheckCircle2 size={16} />}
                  </button>

                  <div className="space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-md bg-slate-100 text-slate-700">
                        {day.phaseLabel}
                      </span>
                      {day.isBossOrMockDay && (
                        <span className="text-[10px] font-black px-2 py-0.5 rounded-md bg-rose-600 text-white">
                          TEST KIỂM ĐỊNH
                        </span>
                      )}
                    </div>
                    <h4 className="font-black text-sm text-slate-900">{day.title}</h4>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600">
                      <span>🎧 <strong>Nghe:</strong> {day.listeningTask}</span>
                      <span>📖 <strong>Đọc:</strong> {day.readingTask}</span>
                      {day.vocabTarget > 0 && <span>⚡ <strong>Từ vựng:</strong> {day.vocabTarget} từ</span>}
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => {
                    soundFx.playTap();
                    onLaunchTask(day.recommendedView, day.focusPart);
                  }}
                  className="self-start sm:self-center px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xs flex items-center gap-1 flex-shrink-0 active:scale-95"
                >
                  <span>Học ngay</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            );
          })}
        </div>
      ) : (
        /* Pre-Exam 7-Day Taper & Test-Day Playbook */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 space-y-3">
            <h3 className="font-black text-base text-slate-900 flex items-center gap-2">
              <Clock size={18} className="text-indigo-600" /> Quy Tắc Phân Bổ Giờ Reading (10 – 8 – 55)
            </h3>
            <ul className="space-y-2.5 text-xs text-slate-700 leading-relaxed">
              <li className="p-3 rounded-2xl bg-indigo-50 border border-indigo-100">
                <strong>⏱️ Phút 0–10 (Part 5 — 30 câu):</strong> Tối đa <strong>20 giây/câu</strong>. Câu nào suy nghĩ quá 35 giây không ra → Khoanh tạm đáp án khả nghi nhất, gắn cờ bỏ qua ngay!
              </li>
              <li className="p-3 rounded-2xl bg-emerald-50 border border-emerald-100">
                <strong>⏱️ Phút 10–18 (Part 6 — 16 câu):</strong> Tối đa <strong>2 phút/đoạn</strong>. Đọc câu liền trước & liền sau chỗ trống khi làm câu chèn đoạn.
              </li>
              <li className="p-3 rounded-2xl bg-amber-50 border border-amber-100">
                <strong>⏱️ Phút 18–73 (Part 7 — 54 câu):</strong> Dành 20' đầu giải quyết gọn Đoạn Đơn (câu 147–175), 35' còn lại giải Đoạn Kép & Đoạn Ba bằng kỹ năng đối chiếu chéo.
              </li>
              <li className="p-3 rounded-2xl bg-slate-100">
                <strong>⏱️ Phút 73–75 (Dự phòng):</strong> Rà soát OMR đảm bảo không câu nào bỏ trống (TOEIC không trừ điểm câu sai!).
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 space-y-3">
            <h3 className="font-black text-base text-slate-900 flex items-center gap-2">
              <ShieldAlert size={18} className="text-rose-600" /> Chiến Thuật 7 Ngày Nước Rút & Ngày Thi Thật
            </h3>
            <ul className="space-y-2.5 text-xs text-slate-700 leading-relaxed">
              <li className="p-3 rounded-2xl bg-slate-50 border border-slate-200">
                <strong>📌 Ngày 7 → 4 trước thi:</strong> Làm 1 Full Test vào đúng khung giờ thi thật (ví dụ 8:30 sáng) để ép nhịp sinh học tỉnh táo cao độ.
              </li>
              <li className="p-3 rounded-2xl bg-slate-50 border border-slate-200">
                <strong>📌 Ngày 3 → 2 trước thi:</strong> Ngừng nhồi từ lạ; chỉ mở <em>Sổ Tay Bẫy Cá Nhân</em> sửa dứt điểm 20 lỗi từng sai nhiều nhất.
              </li>
              <li className="p-3 rounded-2xl bg-slate-50 border border-slate-200">
                <strong>📌 Kỹ thuật Listening phòng thi (Part 3 & 4):</strong> Đặt sẵn đầu bút chì lên đáp án dự đoán ngay khi nghe, tô dứt khoát và lập tức đọc trước 3 câu hỏi của đoạn kế tiếp khi băng đang đọc câu hỏi cũ!
              </li>
              <li className="p-3 rounded-2xl bg-rose-50 border border-rose-200 font-bold text-rose-900">
                <strong>🪪 Checklist Giấy Tờ:</strong> CCCD/Hộ chiếu bản gốc còn hạn (không rách mờ), phiếu dự thi, không mang đồng hồ thông minh/điện thoại vào phòng thi IIG.
              </li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};
