import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  X,
  Headphones,
  BookOpen,
  CheckCircle2,
  AlertTriangle,
  Volume2,
  Zap,
  Target,
  ChevronRight
} from 'lucide-react';
import { ToeicPartNumber } from '../types';
import { TOEIC_PART_GUIDES } from '../data/toeicPartGuides';
import { multiAccentAudio } from '../utils/multiAccentAudio';
import { soundFx } from '../utils/soundFx';

interface ToeicPartGuideModalProps {
  isOpen: boolean;
  initialPart?: ToeicPartNumber;
  onClose: () => void;
  onPracticePart: (part: ToeicPartNumber) => void;
}

export const ToeicPartGuideModal: React.FC<ToeicPartGuideModalProps> = ({
  isOpen,
  initialPart = 1,
  onClose,
  onPracticePart
}) => {
  const [selectedPart, setSelectedPart] = useState<ToeicPartNumber>(initialPart);

  React.useEffect(() => {
    if (isOpen && initialPart) setSelectedPart(initialPart);
  }, [isOpen, initialPart]);

  if (!isOpen) return null;

  const guide = TOEIC_PART_GUIDES.find(g => g.part === selectedPart) || TOEIC_PART_GUIDES[0];

  const speakSample = (text: string) => {
    soundFx.playTap(0.25);
    multiAccentAudio.speakSingle(text, { accent: 'US', rate: 0.94 });
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-2.5 sm:p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="w-full max-w-3xl bg-white text-slate-900 rounded-3xl shadow-2xl border border-slate-200 max-h-[90vh] flex flex-col overflow-hidden"
      >
        {/* Header */}
        <div className="p-4 sm:p-5 bg-slate-900 text-white flex items-center justify-between gap-3">
          <div>
            <span className="text-[10px] font-black uppercase tracking-wider text-amber-400">
              Cẩm Nang Chiến Thuật & Giải Nghĩa Từng Trường Hợp
            </span>
            <h3 className="font-black text-base sm:text-lg mt-0.5">{guide.titleVi}</h3>
          </div>
          <button
            onClick={() => { multiAccentAudio.stop(); onClose(); }}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white"
          >
            <X size={18} />
          </button>
        </div>

        {/* Part Selector Tabs */}
        <div className="px-4 py-2.5 bg-slate-100 border-b border-slate-200 flex items-center gap-1.5 overflow-x-auto">
          {TOEIC_PART_GUIDES.map(g => {
            const isActive = g.part === selectedPart;
            return (
              <button
                key={g.part}
                onClick={() => { soundFx.playTap(); setSelectedPart(g.part); }}
                className={`px-3 py-1.5 rounded-xl font-black text-xs whitespace-nowrap flex items-center gap-1 transition-all ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'bg-white text-slate-600 hover:bg-slate-200 border border-slate-200'
                }`}
              >
                {g.section === 'Listening' ? <Headphones size={12} /> : <BookOpen size={12} />}
                <span>Part {g.part}</span>
              </button>
            );
          })}
        </div>

        {/* Scrollable Content */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-5 flex-1">
          {/* Meta Overview */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3.5 rounded-2xl bg-indigo-50 border border-indigo-200">
              <span className="text-[10px] font-black uppercase text-indigo-700">Cấu trúc đề thi</span>
              <p className="text-sm font-black text-indigo-950 mt-0.5">{guide.questionCountText}</p>
            </div>
            <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200">
              <span className="text-[10px] font-black uppercase text-amber-800">Thời gian vàng khuyến nghị</span>
              <p className="text-sm font-black text-amber-950 mt-0.5">{guide.recommendedTimeText}</p>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
            {guide.overviewVi}
          </p>

          {/* Step-by-Step Solving Workflow */}
          <div className="space-y-2.5">
            <h4 className="font-black text-sm text-slate-900 flex items-center gap-1.5">
              <Target size={16} className="text-indigo-600" />
              <span>Quy trình xử lý chuẩn trong phòng thi CBT</span>
            </h4>
            <div className="space-y-2">
              {guide.stepByStepProcessVi.map((step, i) => (
                <div key={i} className="p-3 rounded-2xl bg-white border border-slate-200 text-xs sm:text-sm text-slate-700 flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-indigo-600 text-white font-black text-[11px] flex items-center justify-center flex-shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <span className="leading-relaxed">{step}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Case-by-Case Breakdown with Vietnamese Translations */}
          <div className="space-y-3">
            <h4 className="font-black text-sm text-slate-900 flex items-center gap-1.5">
              <Zap size={16} className="text-amber-500 fill-amber-500" />
              <span>Phân tích chi tiết TỪNG TRƯỜNG HỢP & Ví dụ Song Ngữ</span>
            </h4>
            {guide.cases.map((c, idx) => (
              <div key={idx} className="p-4 rounded-2xl border-2 border-slate-200 bg-white space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <h5 className="font-black text-xs sm:text-sm text-indigo-800">{c.caseTitle}</h5>
                  <button
                    onClick={() => speakSample(c.exampleEn.replace(/\[|\]/g, ''))}
                    className="p-1.5 rounded-lg bg-indigo-50 text-indigo-600 hover:bg-indigo-100 flex-shrink-0"
                    title="Nghe ví dụ"
                  >
                    <Volume2 size={14} />
                  </button>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">{c.descriptionVi}</p>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1 text-xs">
                  <p className="font-bold text-slate-900 italic">"{c.exampleEn}"</p>
                  <p className="text-emerald-800 font-semibold">🇻🇳 Dịch nghĩa: {c.exampleVi}</p>
                </div>
                <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-900 flex items-start gap-1.5">
                  <AlertTriangle size={14} className="text-rose-600 flex-shrink-0 mt-0.5" />
                  <span><strong>Bẫy cần tránh:</strong> {c.trapToAvoidVi}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Golden Tips */}
          <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-2">
            <h4 className="font-black text-xs text-emerald-900 uppercase tracking-wider">Mẹo ăn trọn điểm Part {guide.part}</h4>
            {guide.goldenTipsVi.map((tip, i) => (
              <p key={i} className="text-xs text-emerald-900 flex items-start gap-2">
                <CheckCircle2 size={14} className="text-emerald-600 flex-shrink-0 mt-0.5" />
                <span>{tip}</span>
              </p>
            ))}
          </div>
        </div>

        {/* Footer CTA */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-3">
          <button
            onClick={() => { multiAccentAudio.stop(); onClose(); }}
            className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 font-bold text-xs"
          >
            Đóng
          </button>
          <button
            onClick={() => {
              multiAccentAudio.stop();
              onClose();
              onPracticePart(guide.part);
            }}
            className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xs flex items-center gap-1.5 shadow-md active:scale-95 transition-all"
          >
            <span>Thực hành Part {guide.part} ngay</span>
            <ChevronRight size={15} />
          </button>
        </div>
      </motion.div>
    </div>
  );
};
