import React, { useState, useRef, useEffect } from 'react';
import { 
  Mic, 
  MicOff, 
  Sparkles, 
  Volume2, 
  Award, 
  RotateCcw, 
  Play, 
  Pause, 
  CheckCircle2, 
  AlertCircle, 
  RefreshCw,
  MessageSquare
} from 'lucide-react';
import { vstepMockExams } from '../data/vstepExams';
import { SpeakingEvaluationResult } from '../types';
import { analyzeSpeakingAI } from '../services/aiService';
import { ContinuousSpeechController } from '../utils/speechRecognitionHelper';

interface SpeakingLabProps {
  onBack: () => void;
}

export const SpeakingLab: React.FC<SpeakingLabProps> = ({ onBack }) => {
  const prompts = vstepMockExams[0].speakingPrompts;
  const [selectedPrompt, setSelectedPrompt] = useState(prompts[0]);
  const [isRecording, setIsRecording] = useState(false);
  const [audioLevel, setAudioLevel] = useState<number>(0);
  const [transcript, setTranscript] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SpeakingEvaluationResult | null>(null);

  const speechControllerRef = useRef<ContinuousSpeechController | null>(null);

  useEffect(() => {
    return () => {
      speechControllerRef.current?.stop();
    };
  }, []);

  const toggleRecording = () => {
    if (isRecording) {
      speechControllerRef.current?.stop();
      setIsRecording(false);
      setAudioLevel(0);
      return;
    }

    if (!ContinuousSpeechController.isSupported()) {
      alert("Trình duyệt chưa hỗ trợ Web Speech API. Vui lòng mở trang web trên Google Chrome hoặc Edge!");
      return;
    }

    if (!speechControllerRef.current) {
      speechControllerRef.current = new ContinuousSpeechController({
        onTranscript: (finalText, interim) => {
          const combined = interim ? `${finalText} ${interim}` : finalText;
          setTranscript(combined.trim());
        },
        onAudioLevel: (level) => setAudioLevel(level),
        onStateChange: (state) => {
          if (state === 'idle') {
            setIsRecording(false);
            setAudioLevel(0);
          } else {
            setIsRecording(true);
          }
        },
        onError: (err) => {
          console.warn('Speech controller warning:', err);
        }
      });
    }

    const started = speechControllerRef.current.start(transcript);
    if (started) {
      setIsRecording(true);
    }
  };

  const handleEvaluate = async () => {
    if (!transcript.trim()) {
      alert("Vui lòng ghi âm câu trả lời của bạn trước khi chấm điểm.");
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const data = await analyzeSpeakingAI(selectedPrompt.part, selectedPrompt.title, transcript);
      setResult(data);
    } catch (err: any) {
      console.error(err);
      alert("Không thể đánh giá nói lúc này: " + (err.message || "Lỗi AI"));
    } finally {
      setLoading(false);
    }
  };

  const speakText = (text: string) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 0.95;
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-12">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 to-indigo-950 text-white p-6 rounded-3xl shadow-xl flex items-center justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-2 bg-indigo-600 rounded-2xl">
              <Mic size={22} className="text-white" />
            </span>
            <h1 className="text-xl font-black">Phòng Luyện Nói VSTEP & Đánh Giá Phát Âm AI</h1>
          </div>
          <p className="text-xs text-slate-300">
            Luyện tập 3 phần thi Speaking VSTEP • Ghi âm và nhận diện giọng nói • AI chấm điểm & sửa lỗi phát âm
          </p>
        </div>

        <button 
          onClick={onBack}
          className="px-3 py-1.5 bg-white/10 hover:bg-white/20 text-white rounded-xl text-xs font-bold"
        >
          Trở về Dashboard
        </button>
      </div>

      {/* Part Switcher */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {prompts.map((p) => (
          <button
            key={p.id}
            onClick={() => {
              setSelectedPrompt(p);
              setResult(null);
              setTranscript('');
            }}
            className={`p-4 rounded-2xl border text-left transition-all ${
              selectedPrompt.id === p.id 
                ? 'bg-white border-indigo-600 shadow-md ring-2 ring-indigo-600/20' 
                : 'bg-white/80 border-slate-200 hover:border-slate-300 text-slate-600'
            }`}
          >
            <span className={`text-xs font-bold uppercase tracking-wider block ${
              selectedPrompt.id === p.id ? 'text-indigo-600' : 'text-slate-400'
            }`}>
              Part {p.part}
            </span>
            <h3 className="font-bold text-slate-800 text-sm mt-0.5">{p.title}</h3>
          </button>
        ))}
      </div>

      {/* Topic Card & Recording Console */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <h3 className="font-bold text-slate-800 text-base">{selectedPrompt.description}</h3>

            {selectedPrompt.questions && (
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-2">
                <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider block">Các câu hỏi thi:</span>
                <ul className="text-sm font-semibold text-slate-800 list-disc pl-5 space-y-1">
                  {selectedPrompt.questions.map((q, idx) => <li key={idx}>{q}</li>)}
                </ul>
              </div>
            )}

            {selectedPrompt.situation && (
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-2">
                <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider block">Tình huống thảo luận:</span>
                <p className="text-sm font-semibold text-slate-800 italic">"{selectedPrompt.situation}"</p>
              </div>
            )}

            {/* Voice Recording Box */}
            <div className="p-6 bg-slate-50 rounded-3xl border border-slate-200 text-center space-y-4">
              <div className="flex flex-col items-center justify-center gap-2">
                <button
                  onClick={toggleRecording}
                  className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto shadow-xl transition-all cursor-pointer ${
                    isRecording 
                      ? 'bg-red-500 text-white animate-pulse shadow-red-200 scale-105' 
                      : 'bg-indigo-600 hover:bg-indigo-700 text-white hover:scale-105 active:scale-95 shadow-indigo-200'
                  }`}
                >
                  {isRecording ? <MicOff size={32} /> : <Mic size={32} />}
                </button>
                {isRecording && (
                  <div className="w-48 bg-slate-200 h-2 rounded-full overflow-hidden mt-1">
                    <div
                      className="bg-red-500 h-full transition-all duration-75"
                      style={{ width: `${Math.min(100, audioLevel * 1.5)}%` }}
                    />
                  </div>
                )}
              </div>

              <div>
                <p className="text-sm font-bold text-slate-800">
                  {isRecording ? "Đang lắng nghe liên tục (Tự do suy nghĩ, mic không bị ngắt) - Bấm lại để dừng" : "Bấm Micro để bắt đầu nói"}
                </p>
                <p className="text-xs text-slate-400 mt-0.5">
                  Microphone giữ kết nối liên tục kể cả khi bạn tạm dừng câu nói
                </p>
              </div>
            </div>

            {/* Transcript Preview */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 block">
                Văn bản đã nhận diện (Speech Transcript):
              </label>
              <textarea
                rows={4}
                value={transcript}
                onChange={(e) => setTranscript(e.target.value)}
                placeholder="Lời nói của bạn sẽ hiển thị ở đây, hoặc bạn có thể tự nhập..."
                className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl font-mono text-xs leading-relaxed text-slate-800 focus:outline-none focus:border-indigo-600"
              />
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between pt-2">
              <button
                onClick={() => setTranscript('')}
                className="text-xs text-slate-400 hover:text-slate-600 font-bold"
              >
                Xóa văn bản
              </button>

              <button
                onClick={handleEvaluate}
                disabled={loading || !transcript.trim()}
                className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-200 text-white rounded-2xl font-bold text-xs flex items-center gap-2 transition-all shadow-md shadow-indigo-100"
              >
                {loading ? (
                  <>
                    <RefreshCw size={16} className="animate-spin" />
                    <span>AI đang phân tích giọng nói...</span>
                  </>
                ) : (
                  <>
                    <Sparkles size={16} />
                    <span>Chấm điểm với AI Groq</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Evaluation Output Pane */}
        <div className="lg:col-span-5 space-y-4">
          {result && (
            <div className="space-y-4 animate-fade-in">
              <div className="bg-gradient-to-br from-indigo-600 to-indigo-800 text-white p-6 rounded-3xl shadow-xl flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-indigo-200 uppercase tracking-wider">Điểm Speaking Dự Kiến</span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-5xl font-black">{result.score}</span>
                    <span className="text-xl text-indigo-200 font-bold">/ 10.0</span>
                  </div>
                  <span className="inline-block mt-1 px-3 py-0.5 bg-white/20 rounded-full text-xs font-bold">
                    Trình độ: {result.cefrLevel}
                  </span>
                </div>
                <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center border border-white/20">
                  <Award size={32} className="text-yellow-300" />
                </div>
              </div>

              {/* Feedback text */}
              <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm space-y-2 text-xs leading-relaxed">
                <span className="font-bold text-slate-800 block">Nhận xét chi tiết từ giám khảo:</span>
                <p className="text-slate-600 whitespace-pre-wrap">{result.feedback}</p>
              </div>

              {/* High Band Model Response */}
              <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm space-y-2 text-xs leading-relaxed">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-indigo-900 block">Câu trả lời mẫu Band B2 / C1:</span>
                  <button 
                    onClick={() => speakText(result.highBandSample || selectedPrompt.sampleResponseB2)}
                    className="flex items-center gap-1 text-xs font-bold text-indigo-600 hover:underline"
                  >
                    <Volume2 size={14} />
                    Nghe phát âm mẫu
                  </button>
                </div>
                <p className="p-3 bg-indigo-50/60 rounded-2xl border border-indigo-100 text-slate-800 italic">
                  "{result.highBandSample || selectedPrompt.sampleResponseB2}"
                </p>
              </div>
            </div>
          )}

          {!result && !loading && (
            <div className="bg-white p-8 rounded-3xl border border-dashed border-slate-300 text-center space-y-3 text-slate-500">
              <Award size={32} className="text-indigo-600 mx-auto" />
              <h4 className="font-bold text-slate-800 text-sm">Chưa có kết quả phân tích Speaking</h4>
              <p className="text-xs">
                Ghi âm câu trả lời của bạn và nhấn <strong>"Chấm điểm với AI Groq"</strong> để nhận đánh giá chi tiết về phát âm, độ lưu loát và từ vựng.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
