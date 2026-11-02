import React, { useState } from 'react';
import { 
  Headphones, 
  Volume2, 
  Play, 
  Pause, 
  RotateCcw, 
  CheckCircle2, 
  AlertCircle, 
  Sparkles, 
  Award,
  ArrowRight
} from 'lucide-react';

interface DictationLabProps {
  onBack: () => void;
  onAddXp?: (xp: number) => void;
}

interface DictationSentence {
  id: number;
  level: 'A2' | 'B1' | 'B2' | 'C1';
  sentence: string;
  translation: string;
  vocabularyFocus: string;
}

const DICTATION_DATA: DictationSentence[] = [
  {
    id: 1,
    level: 'B1',
    sentence: "Distance learning provides students with flexible schedules and diverse online resources.",
    translation: "Học từ xa cung cấp cho sinh viên thời gian biểu linh hoạt và các nguồn tài nguyên trực tuyến đa dạng.",
    vocabularyFocus: "flexible schedules, online resources"
  },
  {
    id: 2,
    level: 'B2',
    sentence: "Urban rewilding revitalizes native ecosystems and significantly reduces the urban heat island effect.",
    translation: "Tái hoang dã đô thị hồi sinh các hệ sinh thái bản địa và giảm đáng kể hiệu ứng đảo nhiệt đô thị.",
    vocabularyFocus: "revitalizes, ecosystems, urban heat island"
  },
  {
    id: 3,
    level: 'B2',
    sentence: "The professor recommended incorporating bilateral development case studies published after 2021.",
    translation: "Giáo sư đã khuyến nghị kết hợp các nghiên cứu trường hợp phát triển song phương được xuất bản sau năm 2021.",
    vocabularyFocus: "incorporating, bilateral development, case studies"
  },
  {
    id: 4,
    level: 'C1',
    sentence: "Groundbreaking innovations arise when foundational theoretical curiosity intersects with creative synthesis.",
    translation: "Những đổi mới mang tính đột phá xuất hiện khi sự tò mò lý thuyết nền tảng giao thoa với sự tổng hợp sáng tạo.",
    vocabularyFocus: "groundbreaking, foundational curiosity, creative synthesis"
  }
];

export const DictationLab: React.FC<DictationLabProps> = ({ onBack, onAddXp }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userInput, setUserInput] = useState('');
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(0.9);
  const [checked, setChecked] = useState(false);

  const current = DICTATION_DATA[currentIndex];

  const playSentence = () => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(current.sentence);
    utterance.lang = 'en-US';
    utterance.rate = speed;
    utterance.onend = () => setIsPlaying(false);
    utterance.onerror = () => setIsPlaying(false);
    setIsPlaying(true);
    window.speechSynthesis.speak(utterance);
  };

  const handleCheck = () => {
    setChecked(true);
    if (userInput.trim().toLowerCase() === current.sentence.toLowerCase()) {
      if (onAddXp) onAddXp(20);
    }
  };

  const handleNext = () => {
    if (currentIndex < DICTATION_DATA.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setUserInput('');
      setChecked(false);
    }
  };

  // Word-by-word diff calculation
  const targetWords = current.sentence.split(/\s+/);
  const userWords = userInput.trim().split(/\s+/);

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 to-indigo-900 text-white p-6 rounded-3xl shadow-xl flex items-center justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-2 bg-indigo-600 rounded-2xl">
              <Headphones size={22} className="text-white" />
            </span>
            <h1 className="text-xl font-black">Phòng Luyện Nghe & Chép Chính Tả (Dictation Lab)</h1>
          </div>
          <p className="text-xs text-slate-300">
            Nghe câu văn ngữ cảnh học thuật và gõ lại từng từ • Rèn luyện đôi tai bắt âm chuẩn xác
          </p>
        </div>

        <button 
          onClick={onBack}
          className="px-3 py-1.5 bg-white/10 hover:bg-white/20 text-white rounded-xl text-xs font-bold"
        >
          Trở về Dashboard
        </button>
      </div>

      {/* Main Dictation Card */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 bg-indigo-50 text-indigo-600 rounded-xl font-bold text-xs">
              Trình độ: {current.level}
            </span>
            <span className="text-xs text-slate-400 font-bold">
              Câu {currentIndex + 1} / {DICTATION_DATA.length}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="text-xs text-slate-400 font-bold mr-1">Tốc độ:</span>
            {[0.75, 0.9, 1.0].map(s => (
              <button
                key={s}
                onClick={() => setSpeed(s)}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                  speed === s ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600'
                }`}
              >
                {s}x
              </button>
            ))}
          </div>
        </div>

        {/* Audio Play Console */}
        <div className="p-8 bg-slate-50 rounded-3xl border border-slate-100 text-center space-y-4">
          <button
            onClick={playSentence}
            className="w-20 h-20 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white flex items-center justify-center mx-auto shadow-xl hover:scale-105 active:scale-95 transition-all"
          >
            {isPlaying ? <Pause size={32} /> : <Play size={32} className="ml-1" />}
          </button>
          <p className="text-xs text-slate-500 font-medium">
            {isPlaying ? "Đang phát âm thanh..." : "Bấm nút Play để nghe câu nói"}
          </p>
        </div>

        {/* Input Area */}
        <div className="space-y-3">
          <label className="text-xs font-bold text-slate-700 block">
            Gõ lại chính xác những gì bạn nghe được:
          </label>
          <textarea
            rows={3}
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            disabled={checked}
            placeholder="Type the English sentence you heard..."
            className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl font-mono text-sm leading-relaxed text-slate-800 focus:outline-none focus:border-indigo-600 focus:bg-white transition-all"
          />
        </div>

        {/* Check & Actions */}
        <div className="flex items-center justify-between pt-2">
          <button
            onClick={playSentence}
            className="flex items-center gap-1.5 text-xs font-bold text-indigo-600 hover:text-indigo-700"
          >
            <RotateCcw size={15} />
            Nghe lại lần nữa
          </button>

          {!checked ? (
            <button
              onClick={handleCheck}
              disabled={!userInput.trim()}
              className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-200 text-white rounded-2xl font-bold text-xs flex items-center gap-2 transition-all shadow-md shadow-indigo-100"
            >
              <CheckCircle2 size={16} />
              <span>Kiểm tra chính tả</span>
            </button>
          ) : (
            <button
              onClick={handleNext}
              disabled={currentIndex >= DICTATION_DATA.length - 1}
              className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-200 text-white rounded-2xl font-bold text-xs flex items-center gap-2 transition-all shadow-md"
            >
              <span>Câu tiếp theo</span>
              <ArrowRight size={16} />
            </button>
          )}
        </div>

        {/* Diff Result Card */}
        {checked && (
          <div className="p-6 bg-slate-50 rounded-3xl border border-slate-200 space-y-4 animate-fade-in text-xs">
            <div>
              <span className="font-bold text-slate-500 uppercase tracking-wider block mb-1">So sánh chi tiết từng từ:</span>
              <div className="flex flex-wrap gap-1.5 text-sm p-3 bg-white rounded-2xl border border-slate-100 font-mono">
                {targetWords.map((word, i) => {
                  const cleanedTarget = word.toLowerCase().replace(/[^a-z0-9]/g, '');
                  const cleanedUser = (userWords[i] || '').toLowerCase().replace(/[^a-z0-9]/g, '');
                  const isMatch = cleanedTarget === cleanedUser;

                  return (
                    <span 
                      key={i}
                      className={`px-2 py-0.5 rounded-lg font-bold ${
                        isMatch 
                          ? 'bg-emerald-100 text-emerald-800' 
                          : 'bg-red-100 text-red-800 underline'
                      }`}
                    >
                      {word}
                    </span>
                  );
                })}
              </div>
            </div>

            <div className="space-y-1 pt-1">
              <span className="font-bold text-indigo-900 block">Dịch nghĩa tiếng Việt:</span>
              <p className="text-slate-700 italic">{current.translation}</p>
            </div>

            <div className="space-y-1 pt-1 border-t border-slate-200">
              <span className="font-bold text-slate-700 block">Từ vựng & Cụm từ trọng tâm:</span>
              <p className="text-indigo-600 font-mono font-bold">{current.vocabularyFocus}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
