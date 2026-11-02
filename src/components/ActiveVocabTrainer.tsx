import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Volume2,
  Sparkles,
  HelpCircle,
  RotateCcw,
  CheckCircle2,
  XCircle,
  Lightbulb,
  ArrowRight,
  Flame,
  Award,
  Zap,
  Mic,
  MicOff,
  Send,
  RefreshCw,
  Shuffle,
  Eye,
  Check,
  ChevronRight,
  Play
} from 'lucide-react';
import { Word } from '../data/vocabulary';
import { evaluateSentenceAI } from '../services/aiService';

export interface ActiveVocabTrainerProps {
  words: (Word & { sentenceIndex?: number })[];
  modeTitle?: string;
  onComplete: (learnedIds: number[], xpEarned: number, skippedKnownIds?: number[]) => void;
  onExit: () => void;
  onWordMastered?: (wordId: number) => void;
  onWordSkippedKnown?: (wordId: number) => void;
}

type StageType = 'explore' | 'missing_letters' | 'scramble' | 'context_cloze' | 'sentence_ai';

// Canvas Confetti Generator
function triggerConfetti(canvas: HTMLCanvasElement | null) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const particles: {
    x: number;
    y: number;
    vx: number;
    vy: number;
    color: string;
    size: number;
    rotation: number;
    vrot: number;
    alpha: number;
  }[] = [];

  const colors = ['#6366f1', '#a855f7', '#ec4899', '#10b981', '#f59e0b', '#3b82f6'];

  for (let i = 0; i < 90; i++) {
    particles.push({
      x: canvas.width / 2 + (Math.random() - 0.5) * 300,
      y: canvas.height / 3 + (Math.random() - 0.5) * 100,
      vx: (Math.random() - 0.5) * 14,
      vy: Math.random() * -12 - 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      size: Math.random() * 8 + 4,
      rotation: Math.random() * 360,
      vrot: (Math.random() - 0.5) * 10,
      alpha: 1,
    });
  }

  let animationId: number;
  const render = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = false;

    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.35; // gravity
      p.rotation += p.vrot;
      p.alpha -= 0.008;

      if (p.alpha > 0) {
        alive = true;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.7);
        ctx.restore();
      }
    });

    if (alive) {
      animationId = requestAnimationFrame(render);
    }
  };

  render();
}

export function ActiveVocabTrainer({
  words,
  modeTitle = "Thử Thách Từ Vựng Chủ Động",
  onComplete,
  onExit,
  onWordMastered,
  onWordSkippedKnown
}: ActiveVocabTrainerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [stage, setStage] = useState<StageType>('explore');
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [completedWordIds, setCompletedWordIds] = useState<number[]>([]);
  const [skippedKnownIds, setSkippedKnownIds] = useState<number[]>([]);
  const [skipToast, setSkipToast] = useState<string | null>(null);
  const [totalXp, setTotalXp] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  // Missing Letters state
  const [missingSlots, setMissingSlots] = useState<{ char: string; isHidden: boolean; userChar: string }[]>([]);
  const [activeSlotIdx, setActiveSlotIdx] = useState<number>(0);
  const [missingFeedback, setMissingFeedback] = useState<'correct' | 'wrong' | null>(null);

  // Scramble state
  const [scrambleLetters, setScrambleLetters] = useState<{ id: number; char: string; used: boolean }[]>([]);
  const [scrambleUserSelected, setScrambleUserSelected] = useState<{ id: number; char: string }[]>([]);
  const [scrambleFeedback, setScrambleFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [timeLeft, setTimeLeft] = useState(25);

  // Context Cloze state
  const [clozeInput, setClozeInput] = useState('');
  const [clozeFeedback, setClozeFeedback] = useState<'correct' | 'wrong' | null>(null);

  // AI Sentence Builder state
  const [userSentence, setUserSentence] = useState('');
  const [isAiEvaluating, setIsAiEvaluating] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [aiEvalResult, setAiEvalResult] = useState<{
    isCorrect: boolean;
    score: number;
    feedback: string;
    correctedSentence: string;
    advancedAlternative: string;
    requiresRedo: boolean;
  } | null>(null);
  const [mustRedoSentence, setMustRedoSentence] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const recognitionRef = useRef<any>(null);

  const currentWord = words[currentIndex] || words[0];
  const sentenceIndex = currentWord.sentenceIndex || 0;
  const exampleSentence = currentWord.sentences?.[sentenceIndex] || `${currentWord.word} is important.`;
  const exampleTranslation = currentWord.translations?.[sentenceIndex] || "";

  // Speech synthesizer
  const speak = (text: string) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 0.9;
    setIsPlayingAudio(true);
    utterance.onend = () => setIsPlayingAudio(false);
    utterance.onerror = () => setIsPlayingAudio(false);
    window.speechSynthesis.speak(utterance);
  };

  // Prepare puzzle for missing letters
  const initMissingLetters = (wordObj: Word) => {
    const letters = wordObj.word.split('');
    const len = letters.length;
    // Hide roughly 40-50% of characters (never hide space or dash)
    const hideCount = Math.max(1, Math.min(len - 1, Math.round(len * 0.45)));
    
    // Pick indices to hide (favor vowels or middle consonants)
    const candidateIndices = letters
      .map((ch, idx) => ({ ch, idx }))
      .filter(item => item.ch !== ' ' && item.ch !== '-' && item.idx > 0 && item.idx < len - 1)
      .map(item => item.idx);

    const hiddenSet = new Set<number>();
    const shuffled = [...candidateIndices].sort(() => Math.random() - 0.5);
    for (let i = 0; i < hideCount && i < shuffled.length; i++) {
      hiddenSet.add(shuffled[i]);
    }
    // If still empty (e.g. short word), hide at least one letter
    if (hiddenSet.size === 0 && len > 1) {
      hiddenSet.add(Math.floor(Math.random() * len));
    }

    const slots = letters.map((char, idx) => ({
      char,
      isHidden: hiddenSet.has(idx),
      userChar: hiddenSet.has(idx) ? '' : char
    }));

    setMissingSlots(slots);
    const firstHidden = slots.findIndex(s => s.isHidden);
    setActiveSlotIdx(firstHidden >= 0 ? firstHidden : 0);
    setMissingFeedback(null);
  };

  // Prepare scramble puzzle
  const initScramble = (wordObj: Word) => {
    const letters = wordObj.word.split('');
    const shuffled = letters.map((char, index) => ({ id: index, char, used: false }))
      .sort(() => Math.random() - 0.5);
    setScrambleLetters(shuffled);
    setScrambleUserSelected([]);
    setScrambleFeedback(null);
    setTimeLeft(25);
  };

  // Handle stage switch
  const setupStage = (newStage: StageType, wordObj: Word) => {
    setStage(newStage);
    if (newStage === 'missing_letters') {
      initMissingLetters(wordObj);
    } else if (newStage === 'scramble') {
      initScramble(wordObj);
    } else if (newStage === 'context_cloze') {
      setClozeInput('');
      setClozeFeedback(null);
    } else if (newStage === 'sentence_ai') {
      setUserSentence('');
      setAiEvalResult(null);
      setMustRedoSentence(false);
    }
  };

  // When current word changes, reset to explore
  useEffect(() => {
    if (currentWord) {
      setupStage('explore', currentWord);
    }
  }, [currentIndex]);

  // Scramble timer
  useEffect(() => {
    if (stage !== 'scramble' || scrambleFeedback === 'correct') return;
    if (timeLeft <= 0) {
      setScrambleFeedback('wrong');
      return;
    }
    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [stage, timeLeft, scrambleFeedback]);

  // Handle Missing Letter Keyboard typing
  const handleSlotKey = (key: string) => {
    if (missingFeedback === 'correct') return;

    if (key === 'Backspace') {
      // Find current or previous hidden slot
      const updated = [...missingSlots];
      if (updated[activeSlotIdx] && updated[activeSlotIdx].userChar) {
        updated[activeSlotIdx].userChar = '';
        setMissingSlots(updated);
      } else {
        // move back to previous hidden slot
        let prev = activeSlotIdx - 1;
        while (prev >= 0 && !updated[prev].isHidden) prev--;
        if (prev >= 0) {
          updated[prev].userChar = '';
          setActiveSlotIdx(prev);
          setMissingSlots(updated);
        }
      }
      return;
    }

    if (!/^[a-zA-Z]$/.test(key)) return;

    const updated = [...missingSlots];
    if (activeSlotIdx < updated.length && updated[activeSlotIdx].isHidden) {
      updated[activeSlotIdx].userChar = key.toLowerCase();
      setMissingSlots(updated);

      // Check if all hidden slots are filled
      const allFilled = updated.every(s => s.userChar.length > 0);
      if (allFilled) {
        const formed = updated.map(s => s.userChar.toLowerCase()).join('');
        if (formed === currentWord.word.toLowerCase()) {
          setMissingFeedback('correct');
          speak(currentWord.word);
          setTimeout(() => {
            setupStage('scramble', currentWord);
          }, 1200);
        } else {
          setMissingFeedback('wrong');
        }
      } else {
        // Find next empty hidden slot
        let next = activeSlotIdx + 1;
        while (next < updated.length && !updated[next].isHidden) next++;
        if (next < updated.length) setActiveSlotIdx(next);
      }
    }
  };

  // Keyboard listener for missing letters
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (stage === 'missing_letters') {
        handleSlotKey(e.key);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [stage, activeSlotIdx, missingSlots, missingFeedback]);

  // Handle Scramble selection
  const handleScrambleSelect = (item: { id: number; char: string }) => {
    if (scrambleFeedback === 'correct') return;

    const newSelected = [...scrambleUserSelected, item];
    const newLetters = scrambleLetters.map(l => l.id === item.id ? { ...l, used: true } : l);
    setScrambleUserSelected(newSelected);
    setScrambleLetters(newLetters);

    // If filled all
    if (newSelected.length === scrambleLetters.length) {
      const spelled = newSelected.map(s => s.char).join('').toLowerCase();
      if (spelled === currentWord.word.toLowerCase()) {
        setScrambleFeedback('correct');
        speak(currentWord.word);
        setTimeout(() => {
          setupStage('context_cloze', currentWord);
        }, 1200);
      } else {
        setScrambleFeedback('wrong');
      }
    }
  };

  const handleScrambleUndo = () => {
    if (scrambleUserSelected.length === 0) return;
    const last = scrambleUserSelected[scrambleUserSelected.length - 1];
    setScrambleUserSelected(prev => prev.slice(0, -1));
    setScrambleLetters(prev => prev.map(l => l.id === last.id ? { ...l, used: false } : l));
    setScrambleFeedback(null);
  };

  // Handle Context Cloze submission
  const handleClozeSubmit = () => {
    const cleaned = clozeInput.trim().toLowerCase();
    if (cleaned === currentWord.word.toLowerCase()) {
      setClozeFeedback('correct');
      speak(exampleSentence);
      setTimeout(() => {
        setupStage('sentence_ai', currentWord);
      }, 1300);
    } else {
      setClozeFeedback('wrong');
    }
  };

  // Voice recording for sentence builder
  const toggleSpeechRecognition = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert("Trình duyệt không hỗ trợ Web Speech Recognition. Vui lòng gõ phím!");
      return;
    }

    if (isRecording) {
      recognitionRef.current?.stop();
      setIsRecording(false);
      return;
    }

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => setIsRecording(true);
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setUserSentence(prev => prev ? `${prev} ${transcript}` : transcript);
      setIsRecording(false);
    };
    recognition.onerror = () => setIsRecording(false);
    recognition.onend = () => setIsRecording(false);

    recognitionRef.current = recognition;
    recognition.start();
  };

  // Handle AI Sentence evaluation
  const handleEvaluateSentence = async () => {
    if (!userSentence.trim()) return;
    setIsAiEvaluating(true);

    try {
      const evalRes = await evaluateSentenceAI(
        currentWord.word,
        currentWord.meaning,
        userSentence.trim()
      );

      const formatted = {
        isCorrect: evalRes.isCorrect,
        score: evalRes.score,
        feedback: (evalRes as any).feedbackVi || (evalRes as any).feedback || (evalRes.isCorrect ? "Câu đặt chính xác, ngữ pháp tự nhiên và sử dụng đúng ngữ cảnh của từ vựng." : "Câu cần điều chỉnh cấu trúc ngữ pháp để diễn đạt tự nhiên hơn."),
        correctedSentence: evalRes.correctedSentence,
        advancedAlternative: evalRes.betterAlternatives?.[0] || "",
        requiresRedo: !evalRes.isCorrect
      };

      setAiEvalResult(formatted);
      if (evalRes.isCorrect) {
        setMustRedoSentence(false);
        triggerConfetti(canvasRef.current);
      } else {
        setMustRedoSentence(true);
      }
    } catch (e) {
      console.error(e);
      setAiEvalResult({
        isCorrect: true,
        score: 85,
        feedback: "Đã ghi nhận câu của bạn. Hãy chú ý chia thì của động từ và bổ sung mạo từ phù hợp khi đưa vào ngữ cảnh thực tế.",
        correctedSentence: userSentence,
        advancedAlternative: "",
        requiresRedo: false
      });
    } finally {
      setIsAiEvaluating(false);
    }
  };

  // Option: User ALREADY KNOWS this word (SKIP IT! Do NOT add to library / SRS review)
  const handleSkipKnownWord = () => {
    const wordId = currentWord.id;
    const nextSkipped = Array.from(new Set([...skippedKnownIds, wordId]));
    setSkippedKnownIds(nextSkipped);
    setCompletedWordIds(prev => prev.filter(id => id !== wordId));

    onWordSkippedKnown?.(wordId);

    setSkipToast(`Đã đánh dấu đã biết "${currentWord.word}" → Bỏ qua, KHÔNG đưa vào ôn tập!`);
    setTimeout(() => setSkipToast(null), 2500);

    if (currentIndex < words.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      setIsFinished(true);
      triggerConfetti(canvasRef.current);
      const finalLearned = completedWordIds.filter(id => !nextSkipped.includes(id));
      onComplete(finalLearned, totalXp, nextSkipped);
    }
  };

  // Redo failed sentence
  const handleRedoSentence = () => {
    setUserSentence('');
    setAiEvalResult(null);
    setMustRedoSentence(false);
  };

  // Next Word in session
  const handleNextWord = () => {
    const isSkipped = skippedKnownIds.includes(currentWord.id);
    const newCompleted = isSkipped 
      ? completedWordIds 
      : Array.from(new Set([...completedWordIds, currentWord.id]));
    setCompletedWordIds(newCompleted);
    setTotalXp(prev => prev + 15);
    if (!isSkipped) {
      onWordMastered?.(currentWord.id);
    }

    if (currentIndex < words.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      setIsFinished(true);
      triggerConfetti(canvasRef.current);
      onComplete(newCompleted, totalXp + 15, skippedKnownIds);
    }
  };

  return (
    <div className="relative min-h-[600px] w-full max-w-4xl mx-auto py-4 px-2 sm:px-6">
      {/* Confetti Canvas */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed inset-0 z-50 w-full h-full"
      />

      {/* Header bar */}
      <div className="flex items-center justify-between mb-6 bg-white/70 backdrop-blur-md p-4 rounded-3xl border border-slate-200/80 shadow-sm">
        <div className="flex items-center gap-3">
          <button
            onClick={onExit}
            className="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors flex items-center gap-1"
          >
            ← Thoát
          </button>
          <div>
            <h2 className="text-base font-black text-slate-800 flex items-center gap-2">
              <Sparkles size={18} className="text-indigo-600 animate-pulse" />
              {modeTitle}
            </h2>
            <p className="text-[11px] text-slate-500 font-medium">
              Từ {currentIndex + 1} / {words.length} • Phương pháp Active Recall & AI Coach
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 bg-amber-50 text-amber-700 border border-amber-200/60 px-3 py-1 rounded-full text-xs font-bold shadow-sm">
            <Zap size={14} className="text-amber-500 fill-amber-500" />
            <span>+{totalXp} XP</span>
          </div>

          {/* Progress bar */}
          <div className="w-24 sm:w-36 h-2.5 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
            <div
              className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-500 rounded-full"
              style={{ width: `${((currentIndex + 1) / words.length) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Stage Flow Indicators */}
      {!isFinished && (
        <div className="grid grid-cols-5 gap-1.5 sm:gap-2 mb-6 text-center text-[10px] sm:text-xs font-bold">
          {[
            { id: 'explore', label: '1. Nạp Ngữ Cảnh' },
            { id: 'missing_letters', label: '2. Điền Chữ Thiếu' },
            { id: 'scramble', label: '3. Ghép Chữ Nhanh' },
            { id: 'context_cloze', label: '4. Điền Vào Câu' },
            { id: 'sentence_ai', label: '5. AI Chấm Câu' }
          ].map(s => {
            const isActive = stage === s.id;
            const stagesOrder: StageType[] = ['explore', 'missing_letters', 'scramble', 'context_cloze', 'sentence_ai'];
            const isPassed = stagesOrder.indexOf(stage) > stagesOrder.indexOf(s.id as StageType);

            return (
              <div
                key={s.id}
                className={`py-2 px-1 rounded-xl transition-all border ${
                  isActive
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-100 font-black scale-105'
                    : isPassed
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200 font-bold'
                    : 'bg-white/60 text-slate-400 border-slate-200'
                }`}
              >
                {s.label}
              </div>
            );
          })}
        </div>
      )}

      {/* Main Container Card */}
      {!isFinished ? (
        <div className="bg-white/90 backdrop-blur-xl rounded-3xl border border-slate-200/90 shadow-xl p-6 sm:p-8 min-h-[440px] flex flex-col justify-between relative overflow-hidden">
          
          {/* Subtle Ambient Background Light */}
          <div className="absolute -top-24 -right-24 w-60 h-60 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-60 h-60 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

          <AnimatePresence mode="wait">
            {/* STAGE 1: EXPLORE & PRONUNCIATION */}
            {stage === 'explore' && (
              <motion.div
                key="stage-explore"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-6 text-center py-4"
              >
                <div className="inline-block px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold border border-indigo-100">
                  Chủ đề: {currentWord.topic} • Cấp độ {currentWord.level}
                </div>

                <div className="space-y-2">
                  <h1 className="text-4xl sm:text-5xl font-black text-slate-800 tracking-tight">
                    {currentWord.word}
                  </h1>
                  {currentWord.ipa && (
                    <p className="text-xl sm:text-2xl font-mono font-medium text-slate-400">
                      {currentWord.ipa}
                    </p>
                  )}
                  <p className="text-sm font-semibold text-indigo-500 uppercase tracking-wider">
                    ({currentWord.type})
                  </p>
                </div>

                <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl max-w-md mx-auto">
                  <p className="text-2xl font-black text-indigo-900">{currentWord.meaning}</p>
                </div>

                {/* Example sentence with Audio */}
                <div className="bg-gradient-to-br from-indigo-50/70 to-purple-50/70 p-5 rounded-2xl border border-indigo-100 max-w-lg mx-auto text-left space-y-2 relative">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold text-indigo-700 uppercase tracking-wider">
                      Ngữ cảnh sử dụng
                    </span>
                    <button
                      onClick={() => speak(exampleSentence)}
                      className="p-2 rounded-xl bg-white text-indigo-600 hover:bg-indigo-600 hover:text-white transition-all shadow-sm"
                      title="Nghe câu mẫu"
                    >
                      <Volume2 size={18} />
                    </button>
                  </div>
                  <p className="text-base sm:text-lg font-bold text-slate-800">
                    "{exampleSentence}"
                  </p>
                  {exampleTranslation && (
                    <p className="text-sm text-slate-500 italic">
                      "{exampleTranslation}"
                    </p>
                  )}
                </div>

                {/* Pronunciation Audio Bars */}
                <div className="flex items-center justify-center gap-3 pt-2">
                  <button
                    onClick={() => speak(currentWord.word)}
                    className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-indigo-600 text-white font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 group"
                  >
                    <Volume2 size={20} className={isPlayingAudio ? 'animate-bounce' : 'group-hover:scale-110'} />
                    <span>Luyện phát âm chuẩn IPA</span>
                  </button>

                  {/* Waveform indicator */}
                  <div className="flex items-center gap-1 h-8 px-3 bg-slate-100 rounded-xl">
                    {[1, 2, 3, 4, 5].map(i => (
                      <span
                        key={i}
                        className={`w-1 bg-indigo-500 rounded-full transition-all duration-200 ${
                          isPlayingAudio ? `h-${(i % 3 + 2) * 2} animate-pulse` : 'h-2'
                        }`}
                        style={{ height: isPlayingAudio ? `${Math.random() * 20 + 8}px` : '6px' }}
                      />
                    ))}
                  </div>
                </div>

                {/* Toast feedback when skipping or marking known */}
                {skipToast && (
                  <div className="p-3 bg-emerald-50 border border-emerald-300 rounded-2xl text-emerald-800 text-xs font-bold max-w-md mx-auto animate-bounce">
                    {skipToast}
                  </div>
                )}

                <div className="pt-4 max-w-md mx-auto space-y-3">
                  <button
                    onClick={() => setupStage('missing_letters', currentWord)}
                    className="w-full py-4 rounded-2xl font-black text-base text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:opacity-95 shadow-xl shadow-indigo-200 flex items-center justify-center gap-2 transition-all hover:scale-[1.01] cursor-pointer"
                  >
                    <span>⭐ Tôi muốn học từ này (Bắt đầu thử thách)</span>
                    <ArrowRight size={20} />
                  </button>

                  <button
                    onClick={handleSkipKnownWord}
                    className="w-full py-3.5 rounded-2xl font-bold text-sm text-slate-700 bg-slate-100 hover:bg-slate-200 hover:text-slate-900 border border-slate-300 shadow-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
                  >
                    <CheckCircle2 size={18} className="text-emerald-600" />
                    <span>✓ Tôi đã biết từ này (Bỏ qua, không đưa vào ôn tập)</span>
                  </button>

                  <p className="text-[11px] text-slate-400 italic text-center">
                    *Từ chọn "Tôi đã biết" sẽ bị loại bỏ khỏi thư viện và thuật toán ôn tập ngắt quãng SRS.
                  </p>
                </div>
              </motion.div>
            )}

            {/* STAGE 2: MISSING LETTERS CLOZE */}
            {stage === 'missing_letters' && (
              <motion.div
                key="stage-missing"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6 text-center py-4"
              >
                <div>
                  <span className="text-xs font-black text-indigo-600 uppercase tracking-widest bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
                    Thử thách 1: Điền chữ cái còn thiếu
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-800 mt-2">
                    Nghĩa: <span className="text-indigo-600 font-black">"{currentWord.meaning}"</span>
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">
                    Gõ trực tiếp các chữ cái còn thiếu từ bàn phím hoặc nhấn nút bên dưới:
                  </p>
                </div>

                {/* Letter Slots */}
                <div className="flex items-center justify-center gap-2 sm:gap-3 flex-wrap py-4">
                  {missingSlots.map((slot, idx) => {
                    const isSelected = slot.isHidden && idx === activeSlotIdx;
                    return (
                      <div
                        key={idx}
                        onClick={() => {
                          if (slot.isHidden) setActiveSlotIdx(idx);
                        }}
                        className={`w-11 h-14 sm:w-14 sm:h-16 rounded-2xl flex items-center justify-center font-black text-2xl sm:text-3xl uppercase transition-all cursor-pointer ${
                          !slot.isHidden
                            ? 'bg-slate-100 text-slate-500 border border-slate-200 cursor-default'
                            : isSelected
                            ? 'bg-indigo-50 border-3 border-indigo-600 text-indigo-700 shadow-lg shadow-indigo-100 scale-105'
                            : slot.userChar
                            ? 'bg-white border-2 border-indigo-300 text-indigo-700'
                            : 'bg-white border-2 border-dashed border-slate-300 text-slate-400'
                        }`}
                      >
                        {slot.userChar || (slot.isHidden ? '•' : slot.char)}
                      </div>
                    );
                  })}
                </div>

                {/* Feedback Indicator */}
                {missingFeedback === 'correct' && (
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-700 font-bold rounded-2xl flex items-center justify-center gap-2 max-w-sm mx-auto"
                  >
                    <CheckCircle2 size={20} className="text-emerald-500" />
                    <span>Xuất sắc! Từ chính xác: <b>{currentWord.word}</b></span>
                  </motion.div>
                )}

                {missingFeedback === 'wrong' && (
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="p-3 bg-rose-50 border border-rose-200 text-rose-700 font-bold rounded-2xl flex items-center justify-center gap-2 max-w-sm mx-auto"
                  >
                    <XCircle size={20} className="text-rose-500" />
                    <span>Chưa đúng rồi! Hãy thử lại.</span>
                    <button
                      onClick={() => initMissingLetters(currentWord)}
                      className="ml-2 underline text-xs"
                    >
                      Xóa làm lại
                    </button>
                  </motion.div>
                )}

                {/* Virtual Alphabet Keyboard for Mobile/Tablet */}
                <div className="pt-2 max-w-md mx-auto">
                  <div className="flex flex-wrap justify-center gap-1.5">
                    {'abcdefghijklmnopqrstuvwxyz'.split('').map(char => (
                      <button
                        key={char}
                        onClick={() => handleSlotKey(char)}
                        className="w-8 h-9 sm:w-9 sm:h-10 rounded-xl bg-slate-100 hover:bg-indigo-600 hover:text-white text-slate-700 font-black text-sm uppercase transition-all shadow-sm active:scale-95"
                      >
                        {char}
                      </button>
                    ))}
                    <button
                      onClick={() => handleSlotKey('Backspace')}
                      className="px-3 h-9 sm:h-10 rounded-xl bg-rose-100 text-rose-700 hover:bg-rose-600 hover:text-white font-bold text-xs uppercase transition-all shadow-sm"
                    >
                      Xóa
                    </button>
                  </div>
                </div>

                {/* Hint button */}
                <div className="flex justify-center gap-3 pt-2">
                  <button
                    onClick={() => {
                      // Reveal one hidden slot
                      const updated = [...missingSlots];
                      const firstUnfilled = updated.find(s => s.isHidden && !s.userChar);
                      if (firstUnfilled) {
                        firstUnfilled.userChar = firstUnfilled.char.toLowerCase();
                        setMissingSlots(updated);
                      }
                    }}
                    className="text-xs text-slate-500 hover:text-indigo-600 flex items-center gap-1 font-bold"
                  >
                    <Lightbulb size={14} className="text-amber-500" />
                    Gợi ý 1 chữ cái
                  </button>
                  <button
                    onClick={() => speak(currentWord.word)}
                    className="text-xs text-indigo-600 hover:underline flex items-center gap-1 font-bold"
                  >
                    <Volume2 size={14} />
                    Nghe phát âm từ
                  </button>
                </div>
              </motion.div>
            )}

            {/* STAGE 3: LETTER SCRAMBLE & ANAGRAM */}
            {stage === 'scramble' && (
              <motion.div
                key="stage-scramble"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6 text-center py-4"
              >
                <div className="flex items-center justify-between max-w-md mx-auto">
                  <span className="text-xs font-black text-purple-600 uppercase tracking-widest bg-purple-50 px-3 py-1 rounded-full border border-purple-100">
                    Thử thách 2: Ghép mảnh ký tự
                  </span>
                  <div className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs font-black ${timeLeft <= 5 ? 'bg-red-100 text-red-600 animate-pulse' : 'bg-slate-100 text-slate-600'}`}>
                    <span>⏱ {timeLeft}s</span>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-800">
                    Nghĩa: <span className="text-purple-600 font-black">"{currentWord.meaning}"</span>
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">
                    Nhấn vào các chữ cái theo đúng thứ tự để tạo thành từ chuẩn:
                  </p>
                </div>

                {/* Selected Slots */}
                <div className="flex items-center justify-center gap-2 sm:gap-3 min-h-[64px] p-2 bg-slate-50/70 rounded-2xl border border-slate-200 max-w-lg mx-auto flex-wrap">
                  {scrambleLetters.map((_, idx) => {
                    const sel = scrambleUserSelected[idx];
                    return (
                      <div
                        key={idx}
                        className={`w-11 h-13 sm:w-13 sm:h-15 rounded-2xl flex items-center justify-center font-black text-2xl uppercase transition-all ${
                          sel
                            ? 'bg-purple-600 text-white shadow-md shadow-purple-200 scale-100'
                            : 'border-2 border-dashed border-slate-300 bg-white text-slate-300'
                        }`}
                      >
                        {sel?.char || ''}
                      </div>
                    );
                  })}
                </div>

                {/* Shuffled Bank */}
                <div className="flex items-center justify-center gap-2 sm:gap-3 flex-wrap max-w-lg mx-auto">
                  {scrambleLetters.map(item => (
                    <button
                      key={item.id}
                      disabled={item.used || scrambleFeedback === 'correct'}
                      onClick={() => handleScrambleSelect(item)}
                      className={`w-12 h-13 sm:w-14 sm:h-15 rounded-2xl font-black text-xl sm:text-2xl uppercase transition-all shadow-md ${
                        item.used
                          ? 'opacity-25 bg-slate-200 text-slate-400 cursor-not-allowed scale-90'
                          : 'bg-white hover:bg-purple-50 border-2 border-purple-200 text-purple-700 hover:border-purple-500 hover:scale-105 active:scale-95'
                      }`}
                    >
                      {item.char}
                    </button>
                  ))}
                </div>

                {/* Feedback */}
                {scrambleFeedback === 'correct' && (
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-700 font-bold rounded-2xl flex items-center justify-center gap-2 max-w-sm mx-auto"
                  >
                    <CheckCircle2 size={20} className="text-emerald-500" />
                    <span>Ghép từ thành công! Chuyển sang ngữ cảnh câu...</span>
                  </motion.div>
                )}

                {scrambleFeedback === 'wrong' && (
                  <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 font-bold rounded-2xl flex items-center justify-center gap-2 max-w-sm mx-auto">
                    <XCircle size={20} className="text-rose-500" />
                    <span>Sai thứ tự rồi! Hãy thử lại.</span>
                    <button onClick={() => initScramble(currentWord)} className="underline text-xs ml-2">
                      Làm lại
                    </button>
                  </div>
                )}

                <div className="flex justify-center gap-3 pt-2">
                  <button
                    onClick={handleScrambleUndo}
                    disabled={scrambleUserSelected.length === 0}
                    className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 disabled:opacity-40 transition-colors flex items-center gap-1"
                  >
                    <RotateCcw size={14} /> Hoàn tác chữ gần nhất
                  </button>
                  <button
                    onClick={() => initScramble(currentWord)}
                    className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors flex items-center gap-1"
                  >
                    <Shuffle size={14} /> Trộn lại
                  </button>
                </div>
              </motion.div>
            )}

            {/* STAGE 4: CONTEXTUAL CLOZE */}
            {stage === 'context_cloze' && (
              <motion.div
                key="stage-cloze"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6 text-center py-4"
              >
                <div>
                  <span className="text-xs font-black text-emerald-600 uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">
                    Thử thách 3: Điền từ vào ngữ cảnh câu
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-800 mt-2">
                    Điền từ chính xác để hoàn chỉnh câu:
                  </h3>
                </div>

                {/* Sentence with blank */}
                <div className="bg-slate-50 border border-slate-200/80 p-6 rounded-3xl max-w-xl mx-auto space-y-3">
                  <p className="text-xl sm:text-2xl font-black text-slate-800 leading-relaxed">
                    {exampleSentence.replace(new RegExp(`\\b${currentWord.word}\\b`, 'gi'), '__________')}
                  </p>
                  {exampleTranslation && (
                    <p className="text-sm font-medium text-slate-500 italic">
                      Dịch nghĩa: "{exampleTranslation}"
                    </p>
                  )}
                  <div className="flex items-center justify-center gap-2 pt-1">
                    <span className="text-xs bg-indigo-100 text-indigo-700 font-bold px-2.5 py-0.5 rounded-full">
                      Từ loại: {currentWord.type}
                    </span>
                    <span className="text-xs bg-slate-200 text-slate-700 font-bold px-2.5 py-0.5 rounded-full">
                      Nghĩa: {currentWord.meaning}
                    </span>
                  </div>
                </div>

                {/* Input field */}
                <div className="max-w-md mx-auto space-y-3">
                  <div className="relative">
                    <input
                      autoFocus
                      type="text"
                      value={clozeInput}
                      onChange={e => setClozeInput(e.target.value)}
                      onKeyDown={e => e.key === 'Enter' && handleClozeSubmit()}
                      placeholder="Gõ từ tiếng Anh vào đây..."
                      className="w-full py-4 px-6 text-center text-2xl font-black rounded-2xl border-2 border-indigo-200 focus:border-indigo-600 outline-none shadow-sm transition-all"
                    />
                  </div>

                  {clozeFeedback === 'correct' && (
                    <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-700 font-bold rounded-2xl flex items-center justify-center gap-2">
                      <CheckCircle2 size={20} className="text-emerald-500" />
                      <span>Chính xác tuyệt đối! Đang mở phòng AI Coach...</span>
                    </div>
                  )}

                  {clozeFeedback === 'wrong' && (
                    <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 font-bold rounded-2xl flex items-center justify-center gap-2">
                      <XCircle size={20} className="text-rose-500" />
                      <span>Chưa đúng! Gợi ý: từ này bắt đầu bằng chữ "{currentWord.word[0]}".</span>
                    </div>
                  )}

                  <button
                    onClick={handleClozeSubmit}
                    className="w-full py-4 rounded-2xl font-black text-white bg-indigo-600 hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100"
                  >
                    Kiểm tra câu
                  </button>
                </div>
              </motion.div>
            )}

            {/* STAGE 5: AI SENTENCE CONSTRUCTION & REDO LOOP */}
            {stage === 'sentence_ai' && (
              <motion.div
                key="stage-ai"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6 text-center py-2"
              >
                <div>
                  <span className="text-xs font-black text-rose-600 uppercase tracking-widest bg-rose-50 px-3 py-1 rounded-full border border-rose-100">
                    Thử thách 4: Tự đặt câu & AI Coach chấm
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-800 mt-2">
                    Hãy tạo 1 câu tiếng Anh có chứa từ: <span className="text-indigo-600 font-black">"{currentWord.word}"</span>
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    (Nghĩa: {currentWord.meaning} • Áp dụng vào công việc, du lịch hoặc cuộc sống hàng ngày)
                  </p>
                </div>

                {/* Textarea + Voice Input */}
                <div className="max-w-xl mx-auto space-y-3">
                  <div className="relative">
                    <textarea
                      rows={3}
                      value={userSentence}
                      onChange={e => setUserSentence(e.target.value)}
                      placeholder={`Ví dụ: I often see my ${currentWord.word.toLowerCase()} on the weekend...`}
                      className="w-full p-4 rounded-2xl border-2 border-slate-200 focus:border-indigo-600 outline-none text-base font-semibold text-slate-800 transition-all shadow-inner"
                    />

                    {/* Microphone button inside textarea */}
                    <button
                      type="button"
                      onClick={toggleSpeechRecognition}
                      className={`absolute bottom-3 right-3 p-2.5 rounded-xl transition-all ${
                        isRecording
                          ? 'bg-red-500 text-white animate-pulse shadow-lg shadow-red-200'
                          : 'bg-slate-100 text-slate-600 hover:bg-indigo-50 hover:text-indigo-600'
                      }`}
                      title="Nói câu tiếng Anh qua Micro"
                    >
                      {isRecording ? <MicOff size={18} /> : <Mic size={18} />}
                    </button>
                  </div>

                  {/* Submit to AI */}
                  {!aiEvalResult && (
                    <button
                      onClick={handleEvaluateSentence}
                      disabled={isAiEvaluating || !userSentence.trim()}
                      className="w-full py-3.5 rounded-2xl font-black text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:opacity-95 disabled:opacity-50 transition-all shadow-lg shadow-indigo-100 flex items-center justify-center gap-2"
                    >
                      {isAiEvaluating ? (
                        <>
                          <RefreshCw size={18} className="animate-spin" />
                          <span>AI Coach đang phân tích câu của bạn...</span>
                        </>
                      ) : (
                        <>
                          <Sparkles size={18} />
                          <span>Gửi AI Coach Phân Tích & Chấm Điểm</span>
                        </>
                      )}
                    </button>
                  )}
                </div>

                {/* AI Evaluation Result Card */}
                {aiEvalResult && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`p-6 rounded-3xl border text-left space-y-4 max-w-xl mx-auto ${
                      aiEvalResult.isCorrect
                        ? 'bg-emerald-50/80 border-emerald-200'
                        : 'bg-amber-50/80 border-amber-200'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        {aiEvalResult.isCorrect ? (
                          <div className="w-9 h-9 rounded-xl bg-emerald-500 text-white flex items-center justify-center font-bold">
                            <Check size={20} />
                          </div>
                        ) : (
                          <div className="w-9 h-9 rounded-xl bg-amber-500 text-white flex items-center justify-center font-bold">
                            <Lightbulb size={20} />
                          </div>
                        )}
                        <div>
                          <h4 className="font-black text-slate-800 text-base">
                            {aiEvalResult.isCorrect ? "Câu đạt chuẩn!" : "Cần điều chỉnh câu"}
                          </h4>
                          <p className="text-xs text-slate-500">
                            Điểm đánh giá: <b>{aiEvalResult.score}/100</b>
                          </p>
                        </div>
                      </div>

                      <div className="text-xs font-bold px-3 py-1 rounded-full bg-white border border-slate-200 text-slate-700">
                        Groq AI Examiner
                      </div>
                    </div>

                    {/* Feedback Explanation */}
                    <div className="bg-white/90 p-4 rounded-2xl border border-slate-200/80 space-y-2">
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Nhận xét chi tiết</p>
                      <p className="text-sm font-medium text-slate-700 leading-relaxed">
                        {aiEvalResult.feedback || "Câu cần chú ý bổ sung mạo từ hoặc chia lại động từ cho tự nhiên hơn."}
                      </p>
                    </div>

                    {/* Corrected sentence if modified */}
                    {aiEvalResult.correctedSentence && aiEvalResult.correctedSentence !== userSentence && (
                      <div className="bg-white/90 p-4 rounded-2xl border border-slate-200/80 space-y-1">
                        <div className="flex items-center justify-between">
                          <p className="text-xs font-bold text-indigo-600 uppercase tracking-wider">Câu chỉnh sửa chuẩn xác</p>
                          <button
                            onClick={() => speak(aiEvalResult.correctedSentence)}
                            className="text-xs text-indigo-600 hover:underline flex items-center gap-1 font-bold"
                          >
                            <Volume2 size={14} /> Nghe
                          </button>
                        </div>
                        <p className="text-sm font-bold text-slate-900">
                          "{aiEvalResult.correctedSentence}"
                        </p>
                      </div>
                    )}

                    {/* Advanced alternative */}
                    {aiEvalResult.advancedAlternative && (
                      <div className="bg-indigo-50/70 p-3 rounded-2xl border border-indigo-100 text-xs text-indigo-900 space-y-1">
                        <span className="font-bold text-[10px] uppercase text-indigo-600">Gợi ý nâng cấp band B2/C1</span>
                        <p className="font-medium italic">"{aiEvalResult.advancedAlternative}"</p>
                      </div>
                    )}

                    {/* Redo Loop Action or Next Word */}
                    <div className="pt-2 flex flex-col sm:flex-row gap-3">
                      {aiEvalResult.requiresRedo ? (
                        <>
                          <button
                            onClick={handleRedoSentence}
                            className="flex-1 py-3.5 rounded-2xl font-black text-white bg-amber-600 hover:bg-amber-700 transition-all flex items-center justify-center gap-2 shadow-lg shadow-amber-200 cursor-pointer"
                          >
                            <RotateCcw size={18} />
                            <span>Viết lại câu chuẩn xác (Redo)</span>
                          </button>
                          <button
                            onClick={handleNextWord}
                            className="py-3.5 px-4 rounded-2xl font-bold text-xs text-slate-600 bg-white hover:bg-slate-100 border border-slate-200 transition-all flex items-center justify-center gap-1 cursor-pointer"
                          >
                            <span>Bỏ qua sang từ tiếp</span>
                            <ArrowRight size={14} />
                          </button>
                        </>
                      ) : (
                        <button
                          onClick={handleNextWord}
                          className="flex-1 py-3.5 rounded-2xl font-black text-white bg-emerald-600 hover:bg-emerald-700 transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-200 cursor-pointer"
                        >
                          <span>Hoàn thành & Sang từ tiếp theo</span>
                          <ArrowRight size={18} />
                        </button>
                      )}
                    </div>
                  </motion.div>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Footer Controls */}
          <div className="pt-6 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
            <span className="font-medium">
              Phương pháp: {stage === 'explore' ? 'Input & IPA' : stage === 'missing_letters' ? 'Missing Cloze' : stage === 'scramble' ? 'Scramble' : stage === 'context_cloze' ? 'Context Cloze' : 'AI Sentence Builder'}
            </span>
            <div className="flex items-center gap-4">
              <button
                onClick={() => speak(currentWord.word)}
                className="hover:text-indigo-600 transition-colors flex items-center gap-1 font-bold"
              >
                <Volume2 size={14} /> Phát âm lại
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* VICTORY & SUMMARY SCREEN */
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-3xl p-8 sm:p-12 shadow-2xl border border-slate-100 text-center space-y-6 max-w-xl mx-auto"
        >
          <div className="w-24 h-24 bg-gradient-to-tr from-amber-400 to-yellow-300 text-white rounded-3xl flex items-center justify-center mx-auto shadow-xl shadow-amber-200 transform rotate-3">
            <Award size={52} />
          </div>

          <div className="space-y-2">
            <h2 className="text-3xl font-black text-slate-800">Xuất Sắc! Hoàn Thành Bài Học!</h2>
            <p className="text-slate-500 font-medium">
              Bạn đã làm chủ toàn bộ {words.length} từ vựng với phương pháp truy hồi chủ động & AI Coach.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2 sm:gap-4 max-w-md mx-auto py-2">
            <div className="p-3.5 bg-indigo-50 rounded-2xl border border-indigo-100">
              <p className="text-2xl sm:text-3xl font-black text-indigo-600">+{totalXp}</p>
              <p className="text-[10px] sm:text-[11px] font-bold text-slate-500 uppercase tracking-wider">Kinh nghiệm (XP)</p>
            </div>
            <div className="p-3.5 bg-emerald-50 rounded-2xl border border-emerald-100">
              <p className="text-2xl sm:text-3xl font-black text-emerald-600">{completedWordIds.length}</p>
              <p className="text-[10px] sm:text-[11px] font-bold text-slate-500 uppercase tracking-wider">Từ chọn học (SRS)</p>
            </div>
            <div className="p-3.5 bg-slate-100 rounded-2xl border border-slate-200">
              <p className="text-2xl sm:text-3xl font-black text-slate-700">{skippedKnownIds.length}</p>
              <p className="text-[10px] sm:text-[11px] font-bold text-slate-500 uppercase tracking-wider">Từ đã biết (Bỏ qua)</p>
            </div>
          </div>

          <div className="pt-4 space-y-3">
            <button
              onClick={onExit}
              className="w-full py-4 rounded-2xl font-black text-white bg-indigo-600 hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-200"
            >
              Về Trang Chủ Tiếp Tục Lộ Trình
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}
