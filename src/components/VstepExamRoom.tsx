import React, { useState, useEffect } from 'react';
import { 
  Clock, 
  Flag, 
  HelpCircle, 
  ChevronLeft, 
  ChevronRight, 
  Award, 
  BookOpen, 
  Headphones, 
  PenTool, 
  Mic, 
  CheckCircle2, 
  XCircle, 
  AlertCircle, 
  Sparkles, 
  Volume2, 
  Play, 
  Pause, 
  RotateCcw,
  Check,
  Send,
  Eye,
  RefreshCw,
  BarChart3
} from 'lucide-react';
import { VstepExam, VstepQuestion, calculateVstepOverall } from '../types';
import { vstepMockExams } from '../data/vstepExams';
import { explainQuestionAI } from '../services/aiService';

interface VstepExamRoomProps {
  onBack: () => void;
  onSaveResult?: (result: any) => void;
}

export const VstepExamRoom: React.FC<VstepExamRoomProps> = ({ onBack, onSaveResult }) => {
  const exam: VstepExam = vstepMockExams[0];

  const [activeSkill, setActiveSkill] = useState<'reading' | 'listening' | 'writing' | 'speaking'>('reading');
  const [activePassageIdx, setActivePassageIdx] = useState(0);
  const [activeListeningPartIdx, setActiveListeningPartIdx] = useState(0);
  
  // User answers map: { [questionId: number]: number (selected option index) }
  const [answers, setAnswers] = useState<Record<number, number>>({});
  // Flagged questions set
  const [flagged, setFlagged] = useState<Record<number, boolean>>({});

  // Writing inputs
  const [writingInputs, setWritingInputs] = useState<Record<string, string>>({
    task1: '',
    task2: ''
  });

  // Timer: 60 minutes for reading/writing simulation
  const [timeLeft, setTimeLeft] = useState(60 * 60);
  const [isTimerRunning, setIsTimerRunning] = useState(true);

  // Exam state
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showEvidence, setShowEvidence] = useState(false);

  // AI Question Explanation modal
  const [explainingQuestion, setExplainingQuestion] = useState<VstepQuestion | null>(null);
  const [aiExplanation, setAiExplanation] = useState<any>(null);
  const [loadingAiExplain, setLoadingAiExplain] = useState(false);

  // Audio simulation
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [audioSpeed, setAudioSpeed] = useState(1.0);

  // Countdown timer effect
  useEffect(() => {
    if (!isTimerRunning || isSubmitted) return;
    const interval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          handleSubmitExam();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [isTimerRunning, isSubmitted]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSelectOption = (questionId: number, optionIdx: number) => {
    if (isSubmitted) return;
    setAnswers(prev => ({ ...prev, [questionId]: optionIdx }));
  };

  const toggleFlag = (questionId: number) => {
    setFlagged(prev => ({ ...prev, [questionId]: !prev[questionId] }));
  };

  const handleExplainQuestion = async (q: VstepQuestion, contextText: string) => {
    setExplainingQuestion(q);
    setAiExplanation(null);
    setLoadingAiExplain(true);

    try {
      const data = await explainQuestionAI(
        q.question,
        q.options,
        q.options[q.correctAnswer],
        answers[q.id] !== undefined ? q.options[answers[q.id]] : null,
        contextText
      );
      setAiExplanation(data);
    } catch (err: any) {
      console.error(err);
      setAiExplanation({
        whyCorrect: q.explanation || "Đáp án chính xác dựa trên thông tin trong bài.",
        distractorAnalysis: "Các lựa chọn khác không được đề cập hoặc mâu thuẫn với ngữ cảnh.",
        keyVocabulary: [],
        grammarNote: q.grammarFocus || ""
      });
    } finally {
      setLoadingAiExplain(false);
    }
  };

  const speakAudio = (text: string) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    if (isPlayingAudio) {
      setIsPlayingAudio(false);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = audioSpeed;
    utterance.onend = () => setIsPlayingAudio(false);
    utterance.onerror = () => setIsPlayingAudio(false);
    setIsPlayingAudio(true);
    window.speechSynthesis.speak(utterance);
  };

  const handleSubmitExam = () => {
    setIsSubmitted(true);
    setIsTimerRunning(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    onSaveResult?.({
      examId: exam.id,
      examTitle: exam.title,
      date: Date.now(),
      readingScore,
      listeningScore,
      overallScore: overall.score,
      cefrLevel: overall.cefr
    });
  };

  // Score Calculation
  const currentPassage = exam.readingPassages[activePassageIdx];
  const allReadingQuestions = exam.readingPassages.flatMap(p => p.questions);
  const correctReadingCount = allReadingQuestions.filter(q => answers[q.id] === q.correctAnswer).length;
  const readingScore = Math.round((correctReadingCount / allReadingQuestions.length) * 10 * 10) / 10;

  const allListeningQuestions = exam.listeningParts.flatMap(p => p.questions);
  const correctListeningCount = allListeningQuestions.filter(q => answers[q.id] === q.correctAnswer).length;
  const listeningScore = Math.round((correctListeningCount / (allListeningQuestions.length || 1)) * 10 * 10) / 10;

  const overall = calculateVstepOverall(readingScore, listeningScore);

  return (
    <div className="max-w-7xl mx-auto space-y-5 pb-16">
      {/* Top CBT Navigation Bar */}
      <div className="bg-slate-900 text-white p-4 px-6 rounded-3xl shadow-xl flex flex-wrap items-center justify-between gap-4 sticky top-2 z-30">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-indigo-600 rounded-2xl font-bold">
            <Award size={22} className="text-white" />
          </div>
          <div>
            <h1 className="font-black text-base sm:text-lg">{exam.title}</h1>
            <div className="flex items-center gap-2 text-xs text-slate-300">
              <span>Định dạng CBT (Computer-Based Testing)</span>
              <span>•</span>
              <span className="text-amber-400 font-bold">Hệ thống tính điểm B1 - B2 - C1</span>
            </div>
          </div>
        </div>

        {/* Skill Tabs */}
        <div className="flex items-center gap-1 bg-slate-800 p-1.5 rounded-2xl border border-slate-700">
          <button
            onClick={() => setActiveSkill('reading')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activeSkill === 'reading' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-300 hover:text-white'
            }`}
          >
            <BookOpen size={14} />
            <span>Reading</span>
          </button>

          <button
            onClick={() => setActiveSkill('listening')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activeSkill === 'listening' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-300 hover:text-white'
            }`}
          >
            <Headphones size={14} />
            <span>Listening</span>
          </button>

          <button
            onClick={() => setActiveSkill('writing')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activeSkill === 'writing' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-300 hover:text-white'
            }`}
          >
            <PenTool size={14} />
            <span>Writing</span>
          </button>

          <button
            onClick={() => setActiveSkill('speaking')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activeSkill === 'speaking' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-300 hover:text-white'
            }`}
          >
            <Mic size={14} />
            <span>Speaking</span>
          </button>
        </div>

        {/* Timer & Controls */}
        <div className="flex items-center gap-3">
          <div className={`flex items-center gap-2 px-3 py-1.5 rounded-xl font-mono text-sm font-bold border ${
            timeLeft < 300 
              ? 'bg-red-500/20 text-red-400 border-red-500 animate-pulse' 
              : 'bg-slate-800 text-amber-300 border-slate-700'
          }`}>
            <Clock size={16} />
            <span>{formatTime(timeLeft)}</span>
          </div>

          {!isSubmitted ? (
            <button
              onClick={handleSubmitExam}
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all shadow-md"
            >
              Nộp bài thi
            </button>
          ) : (
            <button
              onClick={() => {
                setIsSubmitted(false);
                setTimeLeft(60 * 60);
                setIsTimerRunning(true);
              }}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition-all"
            >
              Làm lại bài thi
            </button>
          )}

          <button
            onClick={onBack}
            className="p-2 text-slate-400 hover:text-white"
            title="Thoát phòng thi"
          >
            <RotateCcw size={18} />
          </button>
        </div>
      </div>

      {/* Submitted Result Summary Banner */}
      {isSubmitted && (
        <div className="bg-gradient-to-r from-emerald-600 to-indigo-700 text-white p-6 sm:p-8 rounded-3xl shadow-xl space-y-4 animate-fade-in">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/20 pb-4">
            <div>
              <span className="text-xs uppercase font-bold tracking-wider text-emerald-200">Kết Quả Đánh Giá Năng Lực VSTEP</span>
              <h2 className="text-3xl font-black mt-1">Trình độ đạt được: {overall.cefr}</h2>
              <p className="text-xs text-white/80 mt-1">Điểm quy đổi thang 10.0 chính thức theo quy chế Bộ GD&ĐT</p>
            </div>

            <div className="flex items-center gap-4 bg-white/10 p-3 rounded-2xl border border-white/20">
              <div className="text-center px-3">
                <span className="text-xs text-white/70 block">Reading</span>
                <span className="text-2xl font-black">{readingScore}/10</span>
              </div>
              <div className="w-px h-8 bg-white/20" />
              <div className="text-center px-3">
                <span className="text-xs text-white/70 block">Listening</span>
                <span className="text-2xl font-black">{listeningScore}/10</span>
              </div>
              <div className="w-px h-8 bg-white/20" />
              <div className="text-center px-3">
                <span className="text-xs text-yellow-300 font-bold block">Tổng Kết</span>
                <span className="text-3xl font-black text-yellow-300">{overall.score}/10</span>
              </div>
            </div>
          </div>

          {/* Pass Prediction Insights */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs pt-1">
            <div className="p-3 bg-white/10 rounded-2xl">
              <span className="text-white/70">Xác suất vượt qua B1:</span>
              <div className="text-xl font-bold mt-1 text-emerald-300">
                {overall.score >= 4.0 ? '98% (Đủ điều kiện)' : '55% (Cần ôn thêm)'}
              </div>
            </div>
            <div className="p-3 bg-white/10 rounded-2xl">
              <span className="text-white/70">Xác suất vượt qua B2:</span>
              <div className="text-xl font-bold mt-1 text-yellow-300">
                {overall.score >= 6.0 ? '88% (Đạt mục tiêu)' : overall.score >= 4.5 ? '60% (Cận B2)' : '25%'}
              </div>
            </div>
            <div className="p-3 bg-white/10 rounded-2xl">
              <span className="text-white/70">Xác suất vượt qua C1:</span>
              <div className="text-xl font-bold mt-1 text-indigo-200">
                {overall.score >= 8.5 ? '85% (Xuất sắc)' : '20%'}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SKILL: READING */}
      {activeSkill === 'reading' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Pane: Passage Reading */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4 max-h-[75vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 bg-indigo-50 text-indigo-600 rounded-lg font-bold text-xs">
                  {currentPassage.topic}
                </span>
                <h3 className="font-black text-slate-800 text-lg">{currentPassage.title}</h3>
              </div>

              {/* Passage switcher */}
              <div className="flex gap-1">
                {exam.readingPassages.map((p, idx) => (
                  <button
                    key={p.id}
                    onClick={() => setActivePassageIdx(idx)}
                    className={`w-8 h-8 rounded-xl font-bold text-xs transition-all ${
                      activePassageIdx === idx 
                        ? 'bg-indigo-600 text-white shadow-sm' 
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    P{idx + 1}
                  </button>
                ))}
              </div>
            </div>

            <div className="text-slate-700 leading-loose text-base font-serif whitespace-pre-wrap selection:bg-indigo-100 selection:text-indigo-900">
              {currentPassage.content}
            </div>
          </div>

          {/* Right Pane: Questions & Palette */}
          <div className="lg:col-span-5 space-y-4">
            {/* Question Palette Widget */}
            <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm space-y-3">
              <div className="flex items-center justify-between text-xs font-bold text-slate-500">
                <span>BẢNG ĐIỀU HƯỚNG CÂU HỎI</span>
                <span className="text-indigo-600">
                  {Object.keys(answers).length} / {allReadingQuestions.length} đã làm
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {currentPassage.questions.map((q, idx) => {
                  const isAnswered = answers[q.id] !== undefined;
                  const isFlagged = flagged[q.id];
                  const isCorrect = answers[q.id] === q.correctAnswer;

                  let btnStyle = 'bg-slate-100 text-slate-700 border-slate-200';
                  if (isSubmitted) {
                    btnStyle = isCorrect ? 'bg-emerald-600 text-white' : 'bg-red-500 text-white';
                  } else if (isFlagged) {
                    btnStyle = 'bg-amber-400 text-slate-900 border-amber-500 font-black';
                  } else if (isAnswered) {
                    btnStyle = 'bg-indigo-600 text-white border-indigo-600';
                  }

                  return (
                    <button
                      key={q.id}
                      onClick={() => {
                        const el = document.getElementById(`q-${q.id}`);
                        el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                      }}
                      className={`w-9 h-9 rounded-xl font-bold text-xs flex items-center justify-center border transition-all ${btnStyle}`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Questions List */}
            <div className="space-y-4 max-h-[62vh] overflow-y-auto pr-1">
              {currentPassage.questions.map((q, qIndex) => {
                const isSelected = answers[q.id] !== undefined;
                const isCorrect = answers[q.id] === q.correctAnswer;

                return (
                  <div 
                    key={q.id} 
                    id={`q-${q.id}`}
                    className={`bg-white p-5 rounded-3xl border transition-all ${
                      flagged[q.id] ? 'border-amber-400 ring-1 ring-amber-400' : 'border-slate-200'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2 pb-3">
                      <h4 className="font-bold text-slate-800 text-sm leading-relaxed">
                        <span className="text-indigo-600 mr-1.5">Câu {qIndex + 1}:</span>
                        {q.question}
                      </h4>

                      <button
                        onClick={() => toggleFlag(q.id)}
                        className={`p-1.5 rounded-lg transition-colors ${
                          flagged[q.id] ? 'text-amber-500 bg-amber-50' : 'text-slate-300 hover:text-slate-500'
                        }`}
                        title="Đánh dấu xem lại"
                      >
                        <Flag size={16} />
                      </button>
                    </div>

                    {/* Options A, B, C, D */}
                    <div className="space-y-2">
                      {q.options.map((opt, optIdx) => {
                        const optLetter = String.fromCharCode(65 + optIdx);
                        const isChosen = answers[q.id] === optIdx;
                        const isTheCorrectOne = q.correctAnswer === optIdx;

                        let optClass = 'bg-slate-50 border-slate-200 text-slate-700 hover:border-indigo-400 hover:bg-indigo-50/20';
                        if (isSubmitted) {
                          if (isTheCorrectOne) {
                            optClass = 'bg-emerald-50 border-emerald-500 text-emerald-800 font-bold';
                          } else if (isChosen && !isTheCorrectOne) {
                            optClass = 'bg-red-50 border-red-500 text-red-800';
                          }
                        } else if (isChosen) {
                          optClass = 'bg-indigo-50 border-indigo-600 text-indigo-900 font-bold';
                        }

                        return (
                          <button
                            key={optIdx}
                            disabled={isSubmitted}
                            onClick={() => handleSelectOption(q.id, optIdx)}
                            className={`w-full p-3 rounded-2xl border text-left text-xs sm:text-sm flex items-start gap-2.5 transition-all ${optClass}`}
                          >
                            <span className="w-5 h-5 rounded-full flex items-center justify-center font-bold text-xs bg-white/80 border border-current shrink-0 mt-0.5">
                              {optLetter}
                            </span>
                            <span className="leading-snug">{opt}</span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Review mode: Explanations & Evidence */}
                    {isSubmitted && (
                      <div className="mt-4 pt-3 border-t border-slate-100 space-y-2 text-xs">
                        <div className="flex items-center justify-between">
                          <span className={`font-bold flex items-center gap-1 ${
                            isCorrect ? 'text-emerald-600' : 'text-red-500'
                          }`}>
                            {isCorrect ? <CheckCircle2 size={14} /> : <XCircle size={14} />}
                            {isCorrect ? 'Đúng' : `Sai (Đáp án đúng: ${String.fromCharCode(65 + q.correctAnswer)})`}
                          </span>

                          <button
                            onClick={() => handleExplainQuestion(q, currentPassage.content)}
                            className="text-xs font-bold text-indigo-600 hover:underline flex items-center gap-1"
                          >
                            <Sparkles size={13} />
                            Hỏi AI giải thích sâu
                          </button>
                        </div>

                        <p className="text-slate-600 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                          <strong>Giải thích:</strong> {q.explanation}
                        </p>

                        {q.evidenceText && (
                          <p className="text-indigo-900 bg-indigo-50/60 p-2.5 rounded-xl border border-indigo-100 italic">
                            🔍 <strong>Dẫn chứng bài đọc:</strong> "{q.evidenceText}"
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* SKILL: LISTENING */}
      {activeSkill === 'listening' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Audio Player Simulation */}
          <div className="lg:col-span-6 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
            <div className="flex items-center justify-between border-b pb-3 border-slate-100">
              <h3 className="font-black text-slate-800 text-lg">
                {exam.listeningParts[activeListeningPartIdx].title}
              </h3>
              <div className="flex gap-1">
                {exam.listeningParts.map((p, idx) => (
                  <button
                    key={p.id}
                    onClick={() => setActiveListeningPartIdx(idx)}
                    className={`px-3 py-1.5 rounded-xl font-bold text-xs transition-all ${
                      activeListeningPartIdx === idx 
                        ? 'bg-indigo-600 text-white' 
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    Part {p.partNumber}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-xs font-medium text-slate-600 leading-relaxed">
              <strong>Hướng dẫn:</strong> {exam.listeningParts[activeListeningPartIdx].instruction}
            </div>

            {/* Audio Control Console */}
            <div className="bg-gradient-to-br from-indigo-900 to-slate-900 text-white p-6 rounded-3xl space-y-4 shadow-lg">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-indigo-300">TRÌNH PHÁT BÀI NGHE VSTEP</span>
                <div className="flex items-center gap-1.5">
                  {[0.75, 1.0, 1.25].map(speed => (
                    <button
                      key={speed}
                      onClick={() => setAudioSpeed(speed)}
                      className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                        audioSpeed === speed ? 'bg-indigo-500 text-white' : 'bg-white/10 text-slate-300'
                      }`}
                    >
                      {speed}x
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-center gap-4 py-3">
                <button
                  onClick={() => speakAudio(exam.listeningParts[activeListeningPartIdx].audioText)}
                  className="w-16 h-16 rounded-full bg-indigo-500 hover:bg-indigo-400 text-white flex items-center justify-center transition-all shadow-xl hover:scale-105 active:scale-95"
                >
                  {isPlayingAudio ? <Pause size={28} /> : <Play size={28} className="ml-1" />}
                </button>
              </div>

              <p className="text-center text-xs text-slate-400">
                {isPlayingAudio ? 'Đang phát âm thanh mô phỏng giọng bản xứ...' : 'Bấm nút Play để bắt đầu nghe'}
              </p>
            </div>

            {/* Synced Transcript (Revealed in review mode) */}
            {isSubmitted && (
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-xs space-y-2">
                <span className="font-bold text-slate-700">Audio Transcript (Lời thoại):</span>
                <p className="text-slate-600 whitespace-pre-wrap leading-relaxed">
                  {exam.listeningParts[activeListeningPartIdx].audioText}
                </p>
              </div>
            )}
          </div>

          {/* Right: Listening Questions */}
          <div className="lg:col-span-6 space-y-4">
            {exam.listeningParts[activeListeningPartIdx].questions.map((q, idx) => (
              <div key={q.id} className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm space-y-3">
                <h4 className="font-bold text-slate-800 text-sm">
                  <span className="text-indigo-600 mr-1.5">Câu {idx + 1}:</span>
                  {q.question}
                </h4>

                <div className="space-y-2">
                  {q.options.map((opt, optIdx) => {
                    const optLetter = String.fromCharCode(65 + optIdx);
                    const isChosen = answers[q.id] === optIdx;
                    return (
                      <button
                        key={optIdx}
                        disabled={isSubmitted}
                        onClick={() => handleSelectOption(q.id, optIdx)}
                        className={`w-full p-3 rounded-2xl border text-left text-xs sm:text-sm flex items-start gap-2.5 transition-all ${
                          isChosen ? 'bg-indigo-50 border-indigo-600 text-indigo-900 font-bold' : 'bg-slate-50 border-slate-200 text-slate-700'
                        }`}
                      >
                        <span className="w-5 h-5 rounded-full flex items-center justify-center font-bold text-xs bg-white/80 border border-current shrink-0">
                          {optLetter}
                        </span>
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SKILL: WRITING */}
      {activeSkill === 'writing' && (
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <h3 className="font-black text-slate-800 text-lg">Phần Thi Viết VSTEP (Task 1 & Task 2)</h3>
              <p className="text-xs text-slate-500">Thời gian quy định: 60 phút • Đầy đủ viết thư và viết bài luận</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Task 1 */}
            <div className="space-y-3 bg-slate-50 p-5 rounded-3xl border border-slate-200">
              <span className="px-2.5 py-1 bg-indigo-600 text-white rounded-lg text-xs font-bold">
                Task 1: Viết Thư / Email (~120 từ)
              </span>
              <p className="text-xs text-slate-700 whitespace-pre-wrap leading-relaxed font-medium">
                {exam.writingPrompts[0].prompt}
              </p>
              <textarea
                rows={10}
                value={writingInputs.task1}
                onChange={(e) => setWritingInputs(prev => ({ ...prev, task1: e.target.value }))}
                placeholder="Nhập thư của bạn vào đây..."
                className="w-full p-4 bg-white border border-slate-200 rounded-2xl font-mono text-xs leading-relaxed focus:outline-none focus:border-indigo-600"
              />
            </div>

            {/* Task 2 */}
            <div className="space-y-3 bg-slate-50 p-5 rounded-3xl border border-slate-200">
              <span className="px-2.5 py-1 bg-indigo-600 text-white rounded-lg text-xs font-bold">
                Task 2: Bài Luận (~250 từ)
              </span>
              <p className="text-xs text-slate-700 whitespace-pre-wrap leading-relaxed font-medium">
                {exam.writingPrompts[1].prompt}
              </p>
              <textarea
                rows={10}
                value={writingInputs.task2}
                onChange={(e) => setWritingInputs(prev => ({ ...prev, task2: e.target.value }))}
                placeholder="Nhập bài luận của bạn vào đây..."
                className="w-full p-4 bg-white border border-slate-200 rounded-2xl font-mono text-xs leading-relaxed focus:outline-none focus:border-indigo-600"
              />
            </div>
          </div>
        </div>
      )}

      {/* SKILL: SPEAKING */}
      {activeSkill === 'speaking' && (
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
          <div className="pb-3 border-b border-slate-100">
            <h3 className="font-black text-slate-800 text-lg">Phần Thi Nói VSTEP (Speaking Parts 1, 2, 3)</h3>
            <p className="text-xs text-slate-500">Mô phỏng 3 phần thi tương tác, giải pháp tình huống và phát triển chủ đề</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {exam.speakingPrompts.map((p) => (
              <div key={p.id} className="p-5 bg-slate-50 rounded-3xl border border-slate-200 space-y-3">
                <span className="px-2.5 py-1 bg-indigo-600 text-white rounded-lg text-xs font-bold block w-fit">
                  {p.title}
                </span>
                <p className="text-xs text-slate-600 font-medium">{p.description}</p>

                {p.questions && (
                  <ul className="text-xs space-y-1.5 list-disc pl-4 text-slate-700 font-semibold">
                    {p.questions.map((q, i) => <li key={i}>{q}</li>)}
                  </ul>
                )}

                {p.situation && (
                  <p className="text-xs text-slate-800 font-medium italic bg-white p-2.5 rounded-xl border border-slate-200">
                    "{p.situation}"
                  </p>
                )}

                <div className="pt-2">
                  <span className="text-[11px] font-bold text-slate-400 block mb-1">CÂU TRẢ LỜI MẪU (BAND B2):</span>
                  <p className="text-xs text-slate-700 bg-white p-3 rounded-2xl border border-slate-200 leading-relaxed">
                    {p.sampleResponseB2}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* AI Explanation Modal */}
      {explainingQuestion && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-4 shadow-2xl max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b">
              <div className="flex items-center gap-2">
                <Sparkles size={20} className="text-indigo-600" />
                <h3 className="font-black text-slate-800 text-base">Trợ Lý AI Giải Thích Chi Tiết</h3>
              </div>
              <button
                onClick={() => setExplainingQuestion(null)}
                className="text-slate-400 hover:text-slate-700 text-sm font-bold"
              >
                ✕ Đóng
              </button>
            </div>

            <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100 text-xs font-semibold text-slate-800">
              Câu hỏi: {explainingQuestion.question}
            </div>

            {loadingAiExplain && (
              <div className="py-8 text-center space-y-3">
                <RefreshCw size={28} className="animate-spin text-indigo-600 mx-auto" />
                <p className="text-xs text-slate-500 font-bold">AI đang phân tích dẫn chứng và bẫy trắc nghiệm...</p>
              </div>
            )}

            {aiExplanation && !loadingAiExplain && (
              <div className="space-y-3 text-xs leading-relaxed">
                <div className="p-3 bg-emerald-50 rounded-2xl border border-emerald-200 text-emerald-900">
                  <strong className="block mb-1">✅ Tại sao đáp án này đúng:</strong>
                  <p>{aiExplanation.whyCorrect}</p>
                </div>

                {aiExplanation.distractorAnalysis && (
                  <div className="p-3 bg-amber-50 rounded-2xl border border-amber-200 text-amber-900">
                    <strong className="block mb-1">⚠️ Phân tích bẫy các đáp án sai:</strong>
                    <p>{aiExplanation.distractorAnalysis}</p>
                  </div>
                )}

                {aiExplanation.grammarNote && (
                  <div className="p-3 bg-indigo-50 rounded-2xl border border-indigo-200 text-indigo-900">
                    <strong className="block mb-1">💡 Điểm ngữ pháp trọng tâm:</strong>
                    <p>{aiExplanation.grammarNote}</p>
                  </div>
                )}

                {aiExplanation.testTip && (
                  <div className="p-3 bg-slate-100 rounded-2xl border border-slate-200 text-slate-800">
                    <strong className="block mb-1">🎯 Mẹo làm bài thi thật:</strong>
                    <p>{aiExplanation.testTip}</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
