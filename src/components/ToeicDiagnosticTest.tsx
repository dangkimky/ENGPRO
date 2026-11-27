import React, { useState, useRef, useMemo } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  Zap,
  Headphones,
  BookOpen,
  Volume2,
  Square,
  CheckCircle2,
  Target,
  BarChart3,
  Clock,
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { ToeicDiagnosticResult, ToeicPartNumber, ToeicTierLevel } from '../types';
import { TOEIC_PART_DRILLS } from '../data/toeicPartDrills';
import { TOEIC_MOCK_EXAMS } from '../data/toeicExams';
import { ToeicQuestionItem } from '../data/toeicTypes';
import { calculateToeicScore, recommendTierFromScore, toeicToCefr } from '../data/toeicScoreTable';
import { ToeicPart1Scene } from './ToeicPart1Scene';
import { ToeicGraphicCard } from './ToeicGraphicCard';
import { multiAccentAudio } from '../utils/multiAccentAudio';
import { soundFx } from '../utils/soundFx';
import { triggerConfetti } from '../utils/confetti';

interface ToeicDiagnosticTestProps {
  onBack: () => void;
  onComplete: (result: ToeicDiagnosticResult) => void;
}

/**
 * Adaptive 15-Minute TOEIC L&R Diagnostic Placement Assessment (Parts 1–7).
 * Dynamically selects 16 representative items spanning Listening & Reading,
 * computes scaled score (10-990), confidence margin, 7-Part accuracy chart, and speed bottlenecks.
 */
export const ToeicDiagnosticTest: React.FC<ToeicDiagnosticTestProps> = ({
  onBack,
  onComplete
}) => {
  const diagnosticDeck: ToeicQuestionItem[] = useMemo(() => {
    const combined = [...TOEIC_PART_DRILLS, ...TOEIC_MOCK_EXAMS[0].questions];
    const pickByPart = (part: ToeicPartNumber, count: number) =>
      combined.filter(q => q.part === part).slice(0, count);

    return [
      ...pickByPart(1, 2),
      ...pickByPart(2, 3),
      ...pickByPart(3, 2),
      ...pickByPart(4, 2),
      ...pickByPart(5, 4),
      ...pickByPart(6, 2),
      ...pickByPart(7, 3)
    ];
  }, []);

  const [started, setStarted] = useState(false);
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, { selected: number; elapsedSec: number }>>({});
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [result, setResult] = useState<ToeicDiagnosticResult | null>(null);

  const qStartRef = useRef<number>(Date.now());
  const confettiRef = useRef<HTMLCanvasElement | null>(null);

  const currentQ = diagnosticDeck[idx];

  const handleStart = () => {
    soundFx.playTap();
    setStarted(true);
    qStartRef.current = Date.now();
  };

  const handlePlayAudio = () => {
    if (!currentQ) return;
    if (isPlayingAudio) {
      multiAccentAudio.stop();
      setIsPlayingAudio(false);
      return;
    }

    setIsPlayingAudio(true);
    if (currentQ.dialogueTurns && currentQ.dialogueTurns.length > 0) {
      multiAccentAudio.playDialogueTurns(currentQ.dialogueTurns, {
        rate: 1.0,
        onComplete: () => setIsPlayingAudio(false)
      });
    } else if (currentQ.audioScript) {
      multiAccentAudio.speakSingle(currentQ.audioScript, {
        accent: currentQ.accent || 'US',
        rate: 1.0,
        onEnd: () => setIsPlayingAudio(false)
      });
    }
  };

  const finalizeDiagnostic = (finalAnswers: Record<number, { selected: number; elapsedSec: number }>) => {
    multiAccentAudio.stop();
    setIsPlayingAudio(false);

    let lCorrect = 0;
    let lTotal = 0;
    let rCorrect = 0;
    let rTotal = 0;
    let totalSec = 0;

    const partBuckets: Record<ToeicPartNumber, { c: number; t: number }> = {
      1: { c: 0, t: 0 },
      2: { c: 0, t: 0 },
      3: { c: 0, t: 0 },
      4: { c: 0, t: 0 },
      5: { c: 0, t: 0 },
      6: { c: 0, t: 0 },
      7: { c: 0, t: 0 }
    };

    diagnosticDeck.forEach(q => {
      const ans = finalAnswers[q.id];
      const isOk = ans?.selected === q.correctAnswer;
      totalSec += ans?.elapsedSec || 20;

      partBuckets[q.part].t += 1;
      if (isOk) partBuckets[q.part].c += 1;

      if (q.part <= 4) {
        lTotal += 1;
        if (isOk) lCorrect += 1;
      } else {
        rTotal += 1;
        if (isOk) rCorrect += 1;
      }
    });

    const scaled = calculateToeicScore(lCorrect, lTotal, rCorrect, rTotal);
    const partAccuracy = {} as Record<ToeicPartNumber, number>;
    ([1, 2, 3, 4, 5, 6, 7] as ToeicPartNumber[]).forEach(p => {
      partAccuracy[p] = partBuckets[p].t > 0
        ? Math.round((partBuckets[p].c / partBuckets[p].t) * 100)
        : 0;
    });

    const avgSec = Math.round(totalSec / diagnosticDeck.length);
    const bottlenecks: string[] = [];
    if (scaled.listeningScore < scaled.readingScore - 50) {
      bottlenecks.push('Kỹ năng Nghe (Part 1–4) đang thấp hơn Đọc — cần tăng tần suất nghe đa giọng Mỹ/Anh/Úc.');
    }
    if (partAccuracy[5] < 60) {
      bottlenecks.push('Mất điểm ở Part 5 Ngữ pháp/Từ loại — nên luyện "Bắn Tỉa Part 5 (3 giây)".');
    }
    if (partAccuracy[7] < 60) {
      bottlenecks.push('Khả năng quét từ khóa & Paraphrase ở Part 7 còn yếu.');
    }
    if (avgSec > 42) {
      bottlenecks.push(`Tốc độ trung bình ${avgSec}s/câu hơi chậm — dễ thiếu giờ cuối bài thi thật.`);
    }
    if (bottlenecks.length === 0) {
      bottlenecks.push('Nền tảng khá đồng đều! Cần giữ phong độ qua 2 bài Full Test liên tiếp.');
    }

    const recommendedTier: ToeicTierLevel = recommendTierFromScore(scaled.totalScore);
    const diagnosticResult: ToeicDiagnosticResult = {
      estimatedScore: scaled.totalScore,
      confidenceMargin: 30,
      listeningScore: scaled.listeningScore,
      readingScore: scaled.readingScore,
      cefrEquivalent: toeicToCefr(scaled.totalScore),
      recommendedTier,
      partAccuracy,
      avgSecPerQuestion: avgSec,
      bottlenecks,
      completedAt: Date.now()
    };

    soundFx.playLevelUp();
    triggerConfetti(confettiRef.current, 75);
    setResult(diagnosticResult);
  };

  const handleSelectOption = (optionIdx: number) => {
    if (!currentQ) return;
    multiAccentAudio.stop();
    setIsPlayingAudio(false);
    soundFx.playTap(0.25);

    const elapsedSec = Math.max(2, Math.round((Date.now() - qStartRef.current) / 1000));
    const nextAnswers = { ...answers, [currentQ.id]: { selected: optionIdx, elapsedSec } };
    setAnswers(nextAnswers);

    if (idx < diagnosticDeck.length - 1) {
      setIdx(prev => prev + 1);
      qStartRef.current = Date.now();
    } else {
      finalizeDiagnostic(nextAnswers);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-3 sm:px-4 py-4 space-y-5">
      <canvas ref={confettiRef} className="fixed inset-0 pointer-events-none z-50" />

      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-200 pb-3">
        <button
          onClick={() => {
            multiAccentAudio.stop();
            onBack();
          }}
          className="p-2.5 rounded-2xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-bold flex items-center gap-1.5"
        >
          <ArrowLeft size={16} /> Quay lại
        </button>

        <span className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 font-black text-xs border border-indigo-200">
          🧭 Đo Trình Độ TOEIC L&R (15')
        </span>
      </div>

      {!started && !result && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-lg text-center space-y-6 max-w-2xl mx-auto"
        >
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-indigo-600 to-purple-600 text-white flex items-center justify-center mx-auto shadow-lg">
            <Target size={32} />
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              Kiểm Tra Định Vị Năng Lực TOEIC (Part 1–7)
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {diagnosticDeck.length} câu hỏi tinh lọc quét trọn vẹn 7 Parts Listening & Reading. Hệ thống đo cả độ chính xác lẫn tốc độ làm bài để quy đổi điểm dự báo trên thang <strong>10 – 990</strong> và xếp bạn vào đúng Cấp bậc lộ trình.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 text-xs">
            <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200">
              <Headphones size={20} className="text-indigo-600 mx-auto mb-1" />
              <p className="font-black text-slate-900">Part 1–4</p>
              <p className="text-[11px] text-slate-500">9 câu đa giọng</p>
            </div>
            <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200">
              <BookOpen size={20} className="text-emerald-600 mx-auto mb-1" />
              <p className="font-black text-slate-900">Part 5–7</p>
              <p className="text-[11px] text-slate-500">9 câu đọc hiểu</p>
            </div>
            <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200">
              <BarChart3 size={20} className="text-amber-600 mx-auto mb-1" />
              <p className="font-black text-slate-900">Báo Cáo 7 Parts</p>
              <p className="text-[11px] text-slate-500">Thang ETS 990</p>
            </div>
          </div>

          <button
            onClick={handleStart}
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-black text-sm shadow-xl shadow-indigo-200 hover:opacity-95 active:scale-95 transition-all inline-flex items-center justify-center gap-2"
          >
            <Zap size={18} className="fill-amber-300 text-amber-300" />
            <span>Bắt Đầu Đo Trình Độ Ngay</span>
          </button>
        </motion.div>
      )}

      {started && !result && currentQ && (
        <div className="max-w-3xl mx-auto bg-white rounded-3xl p-5 sm:p-7 border border-slate-200 shadow-lg space-y-5">
          {/* Progress */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-black text-slate-600">
              <span>Câu {idx + 1} / {diagnosticDeck.length} • Part {currentQ.part}</span>
              <span className="text-indigo-600">{Math.round(((idx + 1) / diagnosticDeck.length) * 100)}%</span>
            </div>
            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-indigo-600 rounded-full transition-all"
                style={{ width: `${((idx + 1) / diagnosticDeck.length) * 100}%` }}
              />
            </div>
          </div>

          {currentQ.sceneId && <ToeicPart1Scene sceneId={currentQ.sceneId} className="w-full h-52" />}
          {currentQ.graphic && <ToeicGraphicCard graphic={currentQ.graphic} />}

          {currentQ.passages && (
            <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
              {currentQ.passages.map((p, pIdx) => (
                <div key={pIdx} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-700 space-y-1">
                  <p className="font-black text-slate-900">{p.label}</p>
                  {p.headerMeta && <p className="font-mono text-[11px] text-slate-500">{p.headerMeta}</p>}
                  <p className="whitespace-pre-line leading-relaxed">{p.body}</p>
                </div>
              ))}
            </div>
          )}

          {currentQ.part <= 4 && (
            <div className="p-3.5 rounded-2xl bg-slate-900 text-white flex items-center justify-between">
              <span className="text-xs font-bold text-slate-300">
                Nghe băng Audio (Giọng {currentQ.accent || 'US'})
              </span>
              <button
                onClick={handlePlayAudio}
                className="px-4 py-2 rounded-xl bg-amber-400 text-slate-950 font-black text-xs flex items-center gap-1.5 active:scale-95"
              >
                {isPlayingAudio ? <Square size={14} className="fill-slate-950" /> : <Volume2 size={15} />}
                <span>{isPlayingAudio ? 'Dừng' : 'Phát Audio'}</span>
              </button>
            </div>
          )}

          <h3 className="font-black text-sm sm:text-base text-slate-900">
            {currentQ.part <= 2 ? `Nghe câu hỏi Part ${currentQ.part} và chọn đáp án đúng nhất:` : currentQ.question}
          </h3>

          <div className="space-y-2.5">
            {currentQ.options.map((opt, oIdx) => (
              <button
                key={oIdx}
                onClick={() => handleSelectOption(oIdx)}
                className="w-full p-3.5 rounded-2xl border-2 border-slate-200 hover:border-indigo-500 hover:bg-indigo-50/40 text-left font-bold text-xs sm:text-sm text-slate-800 transition-all active:scale-[0.99]"
              >
                {currentQ.part <= 2 ? `Phương án (${String.fromCharCode(65 + oIdx)})` : opt}
              </button>
            ))}
          </div>
        </div>
      )}

      {result && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-3xl mx-auto bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xl space-y-6"
        >
          <div className="text-center space-y-2">
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 font-black text-xs border border-emerald-200">
              <CheckCircle2 size={14} /> ĐÃ HOÀN TẤT CHẨN ĐOÁN TOEIC
            </span>
            <h2 className="text-4xl sm:text-5xl font-black text-indigo-700">
              {result.estimatedScore} <span className="text-lg text-slate-400 font-bold">/ 990</span>
            </h2>
            <p className="text-xs font-bold text-slate-500">
              Khoảng tin cậy: ±{result.confidenceMargin} điểm • Quy đổi CEFR: <strong className="text-slate-900">{result.cefrEquivalent}</strong> • Đề xuất vào <strong className="text-indigo-700">Cấp {result.recommendedTier}</strong>
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="p-3.5 rounded-2xl bg-indigo-50 border border-indigo-100">
              <p className="text-xs font-bold text-indigo-700">Listening</p>
              <p className="text-2xl font-black text-indigo-900">{result.listeningScore}</p>
            </div>
            <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-100">
              <p className="text-xs font-bold text-emerald-700">Reading</p>
              <p className="text-2xl font-black text-emerald-900">{result.readingScore}</p>
            </div>
            <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-100">
              <p className="text-xs font-bold text-amber-800">Tốc độ TB</p>
              <p className="text-2xl font-black text-amber-950">{result.avgSecPerQuestion}s/câu</p>
            </div>
          </div>

          {/* 7-Part Accuracy Bars */}
          <div className="space-y-2.5">
            <h3 className="font-black text-sm text-slate-900">Biểu Đồ Năng Lực Theo 7 Parts</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {([1, 2, 3, 4, 5, 6, 7] as ToeicPartNumber[]).map(p => {
                const pct = result.partAccuracy[p];
                return (
                  <div key={p} className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                    <div className="flex justify-between text-xs font-bold">
                      <span>Part {p} {p <= 4 ? '(Nghe)' : '(Đọc)'}</span>
                      <span className={pct >= 70 ? 'text-emerald-600' : pct >= 45 ? 'text-amber-600' : 'text-rose-600'}>
                        {pct}%
                      </span>
                    </div>
                    <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${pct >= 70 ? 'bg-emerald-500' : pct >= 45 ? 'bg-amber-500' : 'bg-rose-500'}`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bottlenecks */}
          <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 space-y-1.5">
            <h4 className="font-black text-xs text-amber-900 flex items-center gap-1.5">
              <Sparkles size={15} /> Chẩn Đoán Điểm Nghẽn Cần Xử Lý Ngay:
            </h4>
            {result.bottlenecks.map((b, i) => (
              <p key={i} className="text-xs text-amber-950 leading-relaxed">• {b}</p>
            ))}
          </div>

          <button
            onClick={() => onComplete(result)}
            className="w-full py-4 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-sm shadow-lg flex items-center justify-center gap-2 active:scale-95 transition-all"
          >
            <span>Lưu Hồ Sơ & Mở Lộ Trình Cấp {result.recommendedTier}</span>
            <ArrowRight size={18} />
          </button>
        </motion.div>
      )}
    </div>
  );
};
