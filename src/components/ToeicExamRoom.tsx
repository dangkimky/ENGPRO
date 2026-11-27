import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  ArrowLeft,
  Clock,
  Flag,
  Volume2,
  Square,
  CheckCircle2,
  XCircle,
  Sparkles,
  Grid,
  ChevronLeft,
  ChevronRight,
  Bot,
  SplitSquareHorizontal,
  Trophy,
  AlertTriangle,
  BarChart3,
  Lock
} from 'lucide-react';
import {
  ToeicExamHistoryItem,
  ToeicPartNumber,
  ToeicTrapType,
  UserProgress,
  WeaknessItem
} from '../types';
import { TOEIC_MOCK_EXAMS } from '../data/toeicExams';
import { calculateToeicScore } from '../data/toeicScoreTable';
import { evaluatePartPacing } from '../utils/readinessGate';
import { ToeicPart1Scene } from './ToeicPart1Scene';
import { ToeicGraphicCard } from './ToeicGraphicCard';
import { multiAccentAudio } from '../utils/multiAccentAudio';
import { explainToeicQuestionAI } from '../services/aiService';
import { soundFx } from '../utils/soundFx';
import { triggerConfetti } from '../utils/confetti';

interface ToeicExamRoomProps {
  onBack: () => void;
  progress: UserProgress;
  onSaveExamResult: (result: ToeicExamHistoryItem, partStatsUpdate: UserProgress['toeicPartStats']) => void;
  onAddWeakness?: (w: WeaknessItem) => void;
}

export const ToeicExamRoom: React.FC<ToeicExamRoomProps> = ({
  onBack,
  progress,
  onSaveExamResult,
  onAddWeakness
}) => {
  const [selectedExamId, setSelectedExamId] = useState<string>(TOEIC_MOCK_EXAMS[0].id);
  const [strictMode, setStrictMode] = useState<boolean>(false);
  const [examStarted, setExamStarted] = useState<boolean>(false);

  const exam = useMemo(
    () => TOEIC_MOCK_EXAMS.find(e => e.id === selectedExamId) || TOEIC_MOCK_EXAMS[0],
    [selectedExamId]
  );

  const [qIndex, setQIndex] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [timeSpentPerQ, setTimeSpentPerQ] = useState<Record<number, number>>({});
  const [flagged, setFlagged] = useState<Record<number, boolean>>({});
  const [playedAudioIds, setPlayedAudioIds] = useState<Record<number, boolean>>({});
  const [showOmrDrawer, setShowOmrDrawer] = useState<boolean>(false);

  const totalAllowedSec = (exam.listeningMinutes + exam.readingMinutes) * 60;
  const [timeLeftSec, setTimeLeftSec] = useState<number>(totalAllowedSec);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState<boolean>(false);
  const [activeTurnIdx, setActiveTurnIdx] = useState<number>(-1);

  // Post-exam analytics & AI
  const [examResult, setExamResult] = useState<ToeicExamHistoryItem | null>(null);
  const [aiExplainMap, setAiExplainMap] = useState<Record<number, any>>({});
  const [loadingAiId, setLoadingAiId] = useState<number | null>(null);

  const qEnterTimestampRef = useRef<number>(Date.now());
  const confettiRef = useRef<HTMLCanvasElement | null>(null);
  const currentQ = exam.questions[qIndex];

  // Record time spent when leaving a question
  const commitQuestionTime = (leavingQId?: number) => {
    const id = leavingQId ?? currentQ?.id;
    if (!id) return;
    const delta = Math.max(1, Math.round((Date.now() - qEnterTimestampRef.current) / 1000));
    setTimeSpentPerQ(prev => ({ ...prev, [id]: (prev[id] || 0) + delta }));
    qEnterTimestampRef.current = Date.now();
  };

  useEffect(() => {
    qEnterTimestampRef.current = Date.now();
    multiAccentAudio.stop();
    setIsPlayingAudio(false);
    setActiveTurnIdx(-1);
  }, [qIndex, examStarted]);

  useEffect(() => {
    return () => {
      multiAccentAudio.stop();
    };
  }, []);

  // Countdown clock
  useEffect(() => {
    if (!examStarted || isSubmitted) return;
    const interval = setInterval(() => {
      setTimeLeftSec(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          handleSubmitExam();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [examStarted, isSubmitted]);

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const handleStartExam = () => {
    soundFx.playTap();
    setTimeLeftSec((exam.listeningMinutes + exam.readingMinutes) * 60);
    setAnswers({});
    setTimeSpentPerQ({});
    setFlagged({});
    setPlayedAudioIds({});
    setIsSubmitted(false);
    setExamResult(null);
    setQIndex(0);
    setExamStarted(true);
    qEnterTimestampRef.current = Date.now();
  };

  const handlePlayAudio = () => {
    if (!currentQ) return;
    if (isPlayingAudio) {
      if (strictMode && !isSubmitted) return; // Strict mode forbids manual stopping mid-track
      multiAccentAudio.stop();
      setIsPlayingAudio(false);
      setActiveTurnIdx(-1);
      return;
    }

    if (strictMode && !isSubmitted && playedAudioIds[currentQ.id]) {
      return; // Strict mode: 1 playback only for Listening
    }

    setPlayedAudioIds(prev => ({ ...prev, [currentQ.id]: true }));
    setIsPlayingAudio(true);

    if (currentQ.dialogueTurns && currentQ.dialogueTurns.length > 0) {
      multiAccentAudio.playDialogueTurns(currentQ.dialogueTurns, {
        rate: 1.0,
        onTurnStart: i => setActiveTurnIdx(i),
        onComplete: () => {
          setIsPlayingAudio(false);
          setActiveTurnIdx(-1);
        }
      });
    } else if (currentQ.audioScript) {
      multiAccentAudio.speakSingle(currentQ.audioScript, {
        accent: currentQ.accent || 'US',
        rate: 1.0,
        onEnd: () => setIsPlayingAudio(false)
      });
    }
  };

  const handleSubmitExam = () => {
    if (isSubmitted) return;
    commitQuestionTime();
    multiAccentAudio.stop();
    setIsPlayingAudio(false);
    setIsSubmitted(true);

    let lRaw = 0;
    let lTotal = 0;
    let rRaw = 0;
    let rTotal = 0;
    let readingTimeSec = 0;

    const partBreakdown: Record<ToeicPartNumber, { correct: number; total: number; avgTimeSec: number; sumSec: number }> = {
      1: { correct: 0, total: 0, avgTimeSec: 0, sumSec: 0 },
      2: { correct: 0, total: 0, avgTimeSec: 0, sumSec: 0 },
      3: { correct: 0, total: 0, avgTimeSec: 0, sumSec: 0 },
      4: { correct: 0, total: 0, avgTimeSec: 0, sumSec: 0 },
      5: { correct: 0, total: 0, avgTimeSec: 0, sumSec: 0 },
      6: { correct: 0, total: 0, avgTimeSec: 0, sumSec: 0 },
      7: { correct: 0, total: 0, avgTimeSec: 0, sumSec: 0 }
    };
    const trapCounts: Partial<Record<ToeicTrapType, number>> = {};

    exam.questions.forEach(q => {
      const sel = answers[q.id];
      const isOk = sel === q.correctAnswer;
      const spent = timeSpentPerQ[q.id] || 15;

      partBreakdown[q.part].total += 1;
      partBreakdown[q.part].sumSec += spent;
      if (isOk) partBreakdown[q.part].correct += 1;

      if (q.part <= 4) {
        lTotal += 1;
        if (isOk) lRaw += 1;
      } else {
        rTotal += 1;
        readingTimeSec += spent;
        if (isOk) rRaw += 1;
      }

      if (!isOk) {
        trapCounts[q.trapType] = (trapCounts[q.trapType] || 0) + 1;
        if (onAddWeakness) {
          onAddWeakness({
            id: `exam_trap_${exam.id}_${q.id}`,
            type: q.trapType === 'vocab_meaning' || q.trapType === 'paraphrase_miss'
              ? 'vocabulary'
              : q.part <= 4 ? 'pronunciation' : 'grammar',
            title: `[Đề Thi Part ${q.part}] Sai dạng ${q.trapType.replace('_', ' ')}`,
            description: `${q.quickRule3s} — ${q.explanationVi}`,
            exampleError: sel !== undefined ? `Chọn: ${q.options[sel]}` : 'Chưa tô đáp án',
            correction: `Đáp án đúng: ${q.options[q.correctAnswer]}`,
            occurredCount: 1,
            lastOccurred: Date.now(),
            mastered: false
          });
        }
      }
    });

    const cleanBreakdown = {} as ToeicExamHistoryItem['partBreakdown'];
    const mergedPartStats: UserProgress['toeicPartStats'] = { ...(progress.toeicPartStats || {}) };

    ([1, 2, 3, 4, 5, 6, 7] as ToeicPartNumber[]).forEach(p => {
      const b = partBreakdown[p];
      const avg = b.total > 0 ? Math.round(b.sumSec / b.total) : 0;
      cleanBreakdown[p] = { correct: b.correct, total: b.total, avgTimeSec: avg };

      if (b.total > 0) {
        const prev = mergedPartStats[p] || { attempted: 0, correct: 0, avgTimeSec: avg };
        const totAtt = prev.attempted + b.total;
        mergedPartStats[p] = {
          attempted: totAtt,
          correct: prev.correct + b.correct,
          avgTimeSec: Math.round((prev.avgTimeSec * prev.attempted + b.sumSec) / totAtt)
        };
      }
    });

    const scaled = calculateToeicScore(lRaw, lTotal, rRaw, rTotal);
    const resultItem: ToeicExamHistoryItem = {
      examId: exam.id,
      examTitle: exam.title,
      mode: exam.mode,
      strictMode,
      date: Date.now(),
      listeningRaw: lRaw,
      listeningTotal: lTotal,
      readingRaw: rRaw,
      readingTotal: rTotal,
      listeningScore: scaled.listeningScore,
      readingScore: scaled.readingScore,
      totalScore: scaled.totalScore,
      readingTimeSpentSec: readingTimeSec,
      partBreakdown: cleanBreakdown,
      trapCounts
    };

    setExamResult(resultItem);
    onSaveExamResult(resultItem, mergedPartStats);

    soundFx.playLevelUp();
    if (scaled.totalScore >= (progress.toeicTargetScore || 600)) {
      triggerConfetti(confettiRef.current, 90);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleExplainAi = async (qId: number) => {
    const q = exam.questions.find(item => item.id === qId);
    if (!q || loadingAiId === qId) return;
    setLoadingAiId(qId);
    try {
      const ctx = q.passages?.map(p => p.body).join('\n\n') || q.audioScript || '';
      const res = await explainToeicQuestionAI(
        q.part,
        q.question,
        q.options,
        q.options[q.correctAnswer],
        answers[q.id] !== undefined ? q.options[answers[q.id]] : null,
        ctx
      );
      setAiExplainMap(prev => ({ ...prev, [qId]: res }));
    } catch {
      setAiExplainMap(prev => ({
        ...prev,
        [qId]: { whyCorrect: q.explanationVi, rule3Seconds: q.quickRule3s }
      }));
    } finally {
      setLoadingAiId(null);
    }
  };

  // Live Pacing Monitor for Reading Parts 5-7
  const currentPartElapsed = currentQ ? timeSpentPerQ[currentQ.id] || Math.round((Date.now() - qEnterTimestampRef.current) / 1000) : 0;
  const pacingCheck = currentQ && currentQ.part >= 5
    ? evaluatePartPacing(currentQ.part, currentPartElapsed, 1)
    : null;

  const answeredCount = Object.keys(answers).length;
  const recentTrajectory = useMemo(() => {
    const list = [...(progress.toeicHistory || [])].slice(0, 6).reverse();
    return list;
  }, [progress.toeicHistory]);

  return (
    <div className="max-w-6xl mx-auto px-3 sm:px-4 py-4 space-y-5">
      <canvas ref={confettiRef} className="fixed inset-0 pointer-events-none z-50" />

      {/* Top Exam Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200">
        <button
          onClick={() => {
            multiAccentAudio.stop();
            onBack();
          }}
          className="p-2.5 rounded-2xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-bold flex items-center gap-1.5"
        >
          <ArrowLeft size={16} /> Thoát phòng thi
        </button>

        {examStarted && !isSubmitted && (
          <div className="flex items-center gap-2">
            {pacingCheck && (
              <span className={`hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-[11px] font-black ${
                pacingCheck.status === 'slow'
                  ? 'bg-rose-100 text-rose-800 animate-pulse'
                  : 'bg-emerald-50 text-emerald-700'
              }`}>
                {pacingCheck.status === 'slow'
                  ? `⚠️ Đang chậm ở Part ${currentQ.part} (> ${pacingCheck.budgetSecPerQ}s)`
                  : `⏱️ Nhịp 10-8-55 ổn định`}
              </span>
            )}

            <button
              onClick={() => setShowOmrDrawer(true)}
              className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-black text-xs flex items-center gap-1.5"
            >
              <Grid size={14} /> OMR ({answeredCount}/{exam.questions.length})
            </button>

            <div className={`px-3 py-1.5 rounded-xl font-black text-xs font-mono flex items-center gap-1.5 ${
              timeLeftSec < 300 ? 'bg-rose-600 text-white animate-pulse' : 'bg-slate-900 text-amber-300'
            }`}>
              <Clock size={14} />
              <span>{formatTime(timeLeftSec)}</span>
            </div>

            <button
              onClick={handleSubmitExam}
              className="px-4 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs shadow-sm"
            >
              Nộp Bài
            </button>
          </div>
        )}
      </div>

      {/* LOBBY SCREEN */}
      {!examStarted && (
        <div className="max-w-3xl mx-auto space-y-5">
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-lg space-y-6">
            <div className="space-y-1">
              <span className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 font-black text-xs border border-indigo-200">
                🖥️ PHÒNG THI CBT CHUẨN IIG / ETS
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 pt-1">
                Chọn Đề Thi Thử TOEIC Listening & Reading
              </h2>
              <p className="text-xs sm:text-sm text-slate-500">
                Quy đổi điểm chính xác theo bảng điểm chuẩn ETS (Listening 5–495 + Reading 5–495 = 10–990) & đồng bộ Cổng Kiểm Định Đầu Ra.
              </p>
            </div>

            <div className="space-y-3">
              {TOEIC_MOCK_EXAMS.map(item => {
                const isSel = selectedExamId === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => { soundFx.playTap(); setSelectedExamId(item.id); }}
                    className={`w-full p-4 rounded-2xl border-2 text-left transition-all space-y-1 ${
                      isSel ? 'border-indigo-600 bg-indigo-50/60 shadow-sm' : 'border-slate-200 hover:border-indigo-300 bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-black text-sm sm:text-base text-slate-900">{item.title}</h3>
                      <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 font-black text-[10px]">
                        {item.questions.length} Câu • {item.listeningMinutes + item.readingMinutes}'
                      </span>
                    </div>
                    <p className="text-xs text-slate-600">{item.description}</p>
                    <p className="text-[11px] font-bold text-indigo-700">🎯 {item.targetAudience}</p>
                  </button>
                );
              })}
            </div>

            {/* Strict vs Practice Toggle */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3">
              <div>
                <h4 className="font-black text-xs sm:text-sm text-slate-900 flex items-center gap-1.5">
                  <Lock size={15} className="text-rose-600" /> Chế độ Thi Thật Nghiêm Ngặt (Strict Mode)
                </h4>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Khóa tua lại Audio Listening (chỉ nghe 1 lần duy nhất như phòng thi IIG) và ẩn lời thoại đến khi nộp bài.
                </p>
              </div>
              <button
                onClick={() => setStrictMode(prev => !prev)}
                className={`w-14 h-8 rounded-full transition-colors relative flex-shrink-0 ${
                  strictMode ? 'bg-rose-600' : 'bg-slate-300'
                }`}
              >
                <div className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-all ${strictMode ? 'left-7' : 'left-1'}`} />
              </button>
            </div>

            <button
              onClick={handleStartExam}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:opacity-95 text-white font-black text-sm shadow-xl active:scale-95 transition-all"
            >
              Bắt Đầu Làm Bài Thi Ngay →
            </button>
          </div>
        </div>
      )}

      {/* ACTIVE EXAM WORKSPACE */}
      {examStarted && !isSubmitted && currentQ && (
        <div className={currentQ.passages ? 'grid grid-cols-1 lg:grid-cols-2 gap-4 items-start' : 'max-w-3xl mx-auto'}>
          {/* Split-Pane Left Document Viewer */}
          {currentQ.passages && (
            <div className="bg-white rounded-3xl border border-slate-200 shadow-md p-4 sm:p-5 space-y-4 lg:sticky lg:top-20 max-h-[50vh] lg:max-h-[75vh] overflow-y-auto">
              <span className="text-xs font-black text-indigo-700 flex items-center gap-1.5 border-b border-slate-100 pb-2">
                <SplitSquareHorizontal size={15} /> Văn bản Part {currentQ.part}
              </span>
              {currentQ.passages.map((doc, dIdx) => (
                <div key={dIdx} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 text-xs sm:text-sm text-slate-700">
                  <p className="font-black text-slate-900">{doc.label}</p>
                  {doc.headerMeta && <p className="font-mono text-[11px] text-slate-500 border-b border-slate-200 pb-1">{doc.headerMeta}</p>}
                  <p className="whitespace-pre-line leading-relaxed">{doc.body}</p>
                </div>
              ))}
            </div>
          )}

          {/* Question & Options Pane */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-md p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 rounded-xl bg-indigo-50 text-indigo-800 font-black text-xs">
                Câu {qIndex + 1}/{exam.questions.length} • Part {currentQ.part} ({currentQ.part <= 4 ? 'Listening' : 'Reading'})
              </span>
              <button
                onClick={() => setFlagged(prev => ({ ...prev, [currentQ.id]: !prev[currentQ.id] }))}
                className={`px-2.5 py-1 rounded-xl text-xs font-bold flex items-center gap-1 ${
                  flagged[currentQ.id] ? 'bg-amber-100 text-amber-900' : 'bg-slate-100 text-slate-600'
                }`}
              >
                <Flag size={13} /> {flagged[currentQ.id] ? 'Đã gắn cờ' : 'Đánh dấu'}
              </button>
            </div>

            {currentQ.sceneId && <ToeicPart1Scene sceneId={currentQ.sceneId} className="w-full h-56" />}
            {currentQ.graphic && <ToeicGraphicCard graphic={currentQ.graphic} />}

            {currentQ.part <= 4 && (
              <div className="p-3.5 rounded-2xl bg-slate-900 text-white flex items-center justify-between gap-3">
                <span className="text-xs text-slate-300 font-bold">
                  {strictMode && playedAudioIds[currentQ.id] && !isPlayingAudio
                    ? '🔒 Đã phát 1 lần (Strict Mode)'
                    : `Audio Part ${currentQ.part} • Giọng ${currentQ.accent || 'US'}`}
                </span>
                <button
                  disabled={strictMode && playedAudioIds[currentQ.id] && !isPlayingAudio}
                  onClick={handlePlayAudio}
                  className={`px-4 py-2 rounded-xl font-black text-xs flex items-center gap-1.5 ${
                    strictMode && playedAudioIds[currentQ.id] && !isPlayingAudio
                      ? 'bg-slate-700 text-slate-400 cursor-not-allowed'
                      : 'bg-amber-400 text-slate-950 active:scale-95'
                  }`}
                >
                  {isPlayingAudio ? <Square size={14} className="fill-slate-950" /> : <Volume2 size={15} />}
                  <span>{isPlayingAudio ? (strictMode ? 'Đang phát...' : 'Dừng') : 'Phát Audio'}</span>
                </button>
              </div>
            )}

            <h3 className="font-black text-sm sm:text-base text-slate-900">
              {currentQ.part <= 2 ? `Chọn đáp án bạn nghe được (Câu ${qIndex + 1}):` : currentQ.question}
            </h3>

            <div className="space-y-2.5">
              {currentQ.options.map((opt, oIdx) => {
                const isSel = answers[currentQ.id] === oIdx;
                const label = currentQ.part <= 2 ? `(${String.fromCharCode(65 + oIdx)})` : opt;
                return (
                  <button
                    key={oIdx}
                    onClick={() => {
                      soundFx.playTap(0.2);
                      setAnswers(prev => ({ ...prev, [currentQ.id]: oIdx }));
                    }}
                    className={`w-full p-3.5 rounded-2xl border-2 text-left font-bold text-xs sm:text-sm transition-all min-h-[48px] ${
                      isSel
                        ? 'border-indigo-600 bg-indigo-50 text-indigo-950 shadow-sm'
                        : 'border-slate-200 hover:border-indigo-300 text-slate-800'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-slate-100">
              <button
                disabled={qIndex === 0}
                onClick={() => {
                  commitQuestionTime();
                  setQIndex(i => Math.max(0, i - 1));
                }}
                className="px-4 py-2.5 rounded-xl bg-slate-100 disabled:opacity-40 text-slate-700 font-bold text-xs flex items-center gap-1"
              >
                <ChevronLeft size={15} /> Trước
              </button>

              {qIndex < exam.questions.length - 1 ? (
                <button
                  onClick={() => {
                    commitQuestionTime();
                    setQIndex(i => i + 1);
                  }}
                  className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xs flex items-center gap-1 shadow-sm"
                >
                  Tiếp theo <ChevronRight size={15} />
                </button>
              ) : (
                <button
                  onClick={handleSubmitExam}
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs shadow-md"
                >
                  Hoàn Thành & Chấm Điểm ✓
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* POST-EXAM ANALYTICS & SCORE REPORT */}
      {isSubmitted && examResult && (
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="bg-gradient-to-br from-indigo-950 via-slate-900 to-indigo-900 text-white rounded-3xl p-6 sm:p-8 shadow-2xl text-center space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-amber-400 text-slate-950 flex items-center justify-center mx-auto shadow-lg">
              <Trophy size={32} />
            </div>
            <p className="text-xs font-black uppercase tracking-widest text-amber-300">
              BÁO CÁO KẾT QUẢ THI THỬ TOEIC L&R
            </p>
            <h2 className="text-5xl font-black text-white">
              {examResult.totalScore} <span className="text-xl text-slate-400">/ 990</span>
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-w-xl mx-auto pt-2">
              <div className="p-3 rounded-2xl bg-white/10">
                <p className="text-[11px] text-slate-300">Listening (5–495)</p>
                <p className="text-2xl font-black text-amber-300">{examResult.listeningScore}</p>
                <p className="text-[10px] text-slate-400">{examResult.listeningRaw}/{examResult.listeningTotal} câu</p>
              </div>
              <div className="p-3 rounded-2xl bg-white/10">
                <p className="text-[11px] text-slate-300">Reading (5–495)</p>
                <p className="text-2xl font-black text-emerald-300">{examResult.readingScore}</p>
                <p className="text-[10px] text-slate-400">{examResult.readingRaw}/{examResult.readingTotal} câu</p>
              </div>
              <div className="p-3 rounded-2xl bg-white/10 col-span-2 sm:col-span-1">
                <p className="text-[11px] text-slate-300">Tổng Thời Gian Reading</p>
                <p className="text-2xl font-black text-indigo-300">{formatTime(examResult.readingTimeSpentSec)}</p>
                <p className="text-[10px] text-slate-400">Chuẩn 10-8-55</p>
              </div>
            </div>
          </div>

          {/* 7-Part Heatmap & Time Breakdown */}
          <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-sm space-y-4">
            <h3 className="font-black text-sm sm:text-base text-slate-900 flex items-center gap-2">
              <BarChart3 size={18} className="text-indigo-600" /> Phân Tích Chi Tiết 7 Parts & Tốc Độ
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {([1, 2, 3, 4, 5, 6, 7] as ToeicPartNumber[]).map(p => {
                const st = examResult.partBreakdown[p];
                if (!st || st.total === 0) return null;
                const pct = Math.round((st.correct / st.total) * 100);
                return (
                  <div key={p} className="p-3 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                    <div>
                      <p className="font-black text-xs text-slate-900">Part {p} ({st.correct}/{st.total})</p>
                      <p className="text-[11px] text-slate-500">Tốc độ TB: {st.avgTimeSec}s/câu</p>
                    </div>
                    <span className={`px-2.5 py-1 rounded-xl font-black text-xs ${
                      pct >= 75 ? 'bg-emerald-100 text-emerald-800' : pct >= 50 ? 'bg-amber-100 text-amber-900' : 'bg-rose-100 text-rose-800'
                    }`}>
                      {pct}%
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Trajectory SVG Chart (if >= 2 exams) */}
          {recentTrajectory.length >= 2 && (
            <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-sm space-y-2">
              <h4 className="font-black text-sm text-slate-900">📈 Quỹ Đạo Tiến Bộ Điểm TOEIC</h4>
              <svg viewBox="0 0 400 110" className="w-full h-28 bg-slate-50 rounded-2xl p-2">
                <polyline
                  fill="none"
                  stroke="#4f46e5"
                  strokeWidth="3"
                  points={recentTrajectory
                    .map((item, i) => {
                      const x = 25 + (i * 350) / Math.max(1, recentTrajectory.length - 1);
                      const y = 95 - ((item.totalScore - 10) / 980) * 80;
                      return `${x},${y}`;
                    })
                    .join(' ')}
                />
                {recentTrajectory.map((item, i) => {
                  const x = 25 + (i * 350) / Math.max(1, recentTrajectory.length - 1);
                  const y = 95 - ((item.totalScore - 10) / 980) * 80;
                  return (
                    <g key={i}>
                      <circle cx={x} cy={y} r="4.5" fill="#4f46e5" />
                      <text x={x} y={y - 8} fontSize="10" fontWeight="bold" textAnchor="middle" fill="#1e293b">
                        {item.totalScore}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          )}

          {/* Detailed Question-by-Question Review with AI Explain */}
          <div className="space-y-3">
            <h3 className="font-black text-base text-slate-900">🔍 Đáp Án & Giải Thích Chi Tiết</h3>
            {exam.questions.map((q, idx) => {
              const userAns = answers[q.id];
              const isOk = userAns === q.correctAnswer;
              const ai = aiExplainMap[q.id];
              return (
                <div key={q.id} className={`p-4 rounded-2xl border-2 space-y-2 ${isOk ? 'bg-white border-emerald-200' : 'bg-rose-50/40 border-rose-200'}`}>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-black text-slate-900">
                      Câu {idx + 1} (Part {q.part}) {isOk ? '✅' : '❌'}
                    </span>
                    <button
                      onClick={() => handleExplainAi(q.id)}
                      disabled={loadingAiId === q.id}
                      className="px-2.5 py-1 rounded-xl bg-indigo-50 text-indigo-700 font-bold text-xs flex items-center gap-1"
                    >
                      <Bot size={13} /> {loadingAiId === q.id ? 'Đang hỏi AI...' : 'AI Giải Thích'}
                    </button>
                  </div>
                  <p className="text-xs font-bold text-slate-800">{q.question}</p>
                  <p className="text-xs text-emerald-700 font-bold">
                    ✓ Đáp án đúng: {q.options[q.correctAnswer]}
                    {!isOk && userAns !== undefined && (
                      <span className="text-rose-600 ml-3">✗ Bạn chọn: {q.options[userAns]}</span>
                    )}
                  </p>
                  <p className="text-xs text-amber-900 bg-amber-50 p-2 rounded-xl font-bold">
                    ⚡ {q.quickRule3s}
                  </p>
                  <p className="text-xs text-slate-600">{q.explanationVi}</p>
                  {ai && (
                    <div className="p-3 rounded-xl bg-white border border-indigo-200 text-xs text-slate-700 space-y-1">
                      <p className="font-black text-indigo-700">🤖 Gia Sư AI:</p>
                      <p>{ai.whyCorrect}</p>
                      {ai.distractorAnalysis && <p>{ai.distractorAnalysis}</p>}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* OMR Answer Sheet Drawer */}
      {showOmrDrawer && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-5 max-w-md w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <h3 className="font-black text-sm text-slate-900">Phiếu Tô Đáp Án OMR ({answeredCount}/{exam.questions.length})</h3>
              <button onClick={() => setShowOmrDrawer(false)} className="text-xs font-bold text-slate-500">Đóng</button>
            </div>
            <div className="grid grid-cols-6 gap-2 max-h-72 overflow-y-auto">
              {exam.questions.map((q, idx) => {
                const isDone = answers[q.id] !== undefined;
                const isFlag = flagged[q.id];
                return (
                  <button
                    key={q.id}
                    onClick={() => {
                      commitQuestionTime();
                      setQIndex(idx);
                      setShowOmrDrawer(false);
                    }}
                    className={`p-2 rounded-xl text-xs font-black border transition-all ${
                      idx === qIndex
                        ? 'ring-2 ring-indigo-600 border-indigo-600'
                        : isFlag
                        ? 'bg-amber-100 border-amber-400 text-amber-900'
                        : isDone
                        ? 'bg-indigo-600 border-indigo-600 text-white'
                        : 'bg-slate-50 border-slate-200 text-slate-600'
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
