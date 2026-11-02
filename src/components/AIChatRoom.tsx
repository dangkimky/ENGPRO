import React, { useState, useRef, useEffect } from 'react';
import { 
  Send, 
  Mic, 
  MicOff, 
  Volume2, 
  Sparkles, 
  Bot, 
  User as UserIcon, 
  Languages, 
  CheckCircle, 
  ArrowRight, 
  RefreshCw,
  MessageSquare
} from 'lucide-react';
import { AIChatMessage } from '../types';
import { sendAIChat } from '../services/aiService';

interface AIChatRoomProps {
  onBack: () => void;
}

const SCENARIOS = [
  { id: 'vstep_speaking', title: 'Giám Khảo VSTEP Speaking', icon: '🎓', desc: 'Luyện thi nói VSTEP B1-B2-C1 có chấm & sửa lỗi từng câu' },
  { id: 'job_interview', title: 'Phỏng Vấn Xin Việc (HR)', icon: '💼', desc: 'Rèn luyện phản xạ phỏng vấn tại công ty đa quốc gia' },
  { id: 'travel', title: 'Du Lịch & Khách Sạn', icon: '✈️', desc: 'Hỏi đường, nhận phòng khách sạn, giao lưu bản xứ' },
  { id: 'restaurant', title: 'Gọi Món Nhà Hàng', icon: '🍽️', desc: 'Thực hành hội thoại ẩm thực, đặt bàn và gọi món' },
  { id: 'free_talk', title: 'Trò Chuyện Tự Do (Bạn Bè)', icon: '☕', desc: 'Tán gẫu tự nhiên về đời sống, sở thích, âm nhạc' }
];

export const AIChatRoom: React.FC<AIChatRoomProps> = ({ onBack }) => {
  const [scenario, setScenario] = useState<string>('vstep_speaking');
  const [messages, setMessages] = useState<AIChatMessage[]>([
    {
      id: 'welcome-1',
      role: 'assistant',
      content: "Hello! I am your AI English Speaking Examiner and Partner. Let's practice speaking today. Which topic would you like to discuss first?",
      contentVi: "Xin chào! Tôi là Giám khảo & Bạn luyện nói tiếng Anh AI của bạn. Hôm nay chúng ta hãy cùng luyện nói nhé. Bạn muốn thảo luận chủ đề nào trước?",
      suggestedReplies: [
        "Let's practice VSTEP Speaking Part 1 about hometown.",
        "Could you ask me a job interview question?",
        "I want to practice ordering food at a restaurant."
      ],
      timestamp: Date.now()
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [showViMap, setShowViMap] = useState<Record<string, boolean>>({});
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const speak = (text: string) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 0.95;
    window.speechSynthesis.speak(utterance);
  };

  const startVoiceInput = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Trình duyệt của bạn chưa hỗ trợ nhận diện giọng nói Web Speech. Vui lòng sử dụng Google Chrome hoặc Edge!");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.continuous = false;

    recognition.onstart = () => setIsRecording(true);
    recognition.onend = () => setIsRecording(false);
    recognition.onerror = () => setIsRecording(false);
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setInput(transcript);
    };

    recognition.start();
  };

  const sendMessage = async (textToSend?: string) => {
    const text = textToSend || input;
    if (!text.trim() || loading) return;

    const userMsg: AIChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: text.trim(),
      timestamp: Date.now()
    };

    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput('');
    setLoading(true);

    try {
      const historyPayload = newMessages.map(m => ({
        role: m.role,
        content: m.content
      }));

      const data = await sendAIChat(historyPayload, scenario, 'B2');

      const botMsg: AIChatMessage = {
        id: `b-${Date.now()}`,
        role: 'assistant',
        content: data.reply || "I didn't quite catch that, could you please say it again?",
        contentVi: data.replyVi || "",
        feedback: data.feedback || "",
        betterAlternative: data.betterAlternative || "",
        suggestedReplies: data.suggestedReplies || [],
        timestamp: Date.now()
      };

      setMessages(prev => [...prev, botMsg]);
      speak(botMsg.content);
    } catch (err: any) {
      console.error(err);
      const errMsg: AIChatMessage = {
        id: `err-${Date.now()}`,
        role: 'assistant',
        content: `Connection issue: ${err.message || "Failed to reach AI service"}.`,
        contentVi: `Chi tiết kết nối: ${err.message || "Không thể kết nối đến máy chủ AI"}. Vui lòng thử lại!`,
        timestamp: Date.now()
      };
      setMessages(prev => [...prev, errMsg]);
    } finally {
      setLoading(false);
    }
  };

  const toggleTranslation = (id: string) => {
    setShowViMap(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="max-w-5xl mx-auto flex flex-col h-[calc(100vh-140px)] bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden">
      {/* Top Header */}
      <div className="bg-slate-900 text-white p-4 px-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-indigo-600 flex items-center justify-center font-bold text-lg shadow-md">
            <Bot size={22} className="text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-black text-lg">AI Conversation & Roleplay Hub</h2>
              <span className="text-xs bg-emerald-500/20 text-emerald-400 font-bold px-2 py-0.5 rounded-full border border-emerald-500/30">
                Groq LLaMA 3.3 70B Active
              </span>
            </div>
            <p className="text-xs text-slate-400">Tương tác thời gian thực • Sửa lỗi ngữ pháp & phát âm tức thì</p>
          </div>
        </div>

        <button 
          onClick={onBack}
          className="text-xs font-bold text-slate-300 hover:text-white px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 transition-colors"
        >
          Trở về Dashboard
        </button>
      </div>

      {/* Scenarios bar */}
      <div className="bg-slate-100 p-2.5 px-4 border-b border-slate-200 flex items-center gap-2 overflow-x-auto scrollbar-none">
        <span className="text-xs font-bold text-slate-500 uppercase tracking-wider shrink-0 mr-1">Chủ đề:</span>
        {SCENARIOS.map(s => (
          <button
            key={s.id}
            onClick={() => {
              setScenario(s.id);
              setMessages([{
                id: `init-${Date.now()}`,
                role: 'assistant',
                content: `Let's switch to our new scenario: "${s.title}". Are you ready to begin?`,
                contentVi: `Chúng ta chuyển sang tình huống: "${s.title}". Bạn đã sẵn sàng chưa?`,
                suggestedReplies: ["Yes, I am ready!", "Let's start now."],
                timestamp: Date.now()
              }]);
            }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
              scenario === s.id 
                ? 'bg-indigo-600 text-white shadow-sm' 
                : 'bg-white text-slate-700 border border-slate-200 hover:border-indigo-400'
            }`}
          >
            <span>{s.icon}</span>
            <span>{s.title}</span>
          </button>
        ))}
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5 bg-slate-50/50">
        {messages.map((m) => {
          const isUser = m.role === 'user';
          return (
            <div key={m.id} className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} space-y-2`}>
              <div className={`flex items-start gap-2.5 max-w-[85%] ${isUser ? 'flex-row-reverse' : ''}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-white text-xs font-bold ${
                  isUser ? 'bg-slate-800' : 'bg-indigo-600'
                }`}>
                  {isUser ? <UserIcon size={16} /> : <Bot size={16} />}
                </div>

                <div className={`p-4 rounded-3xl space-y-2 shadow-sm ${
                  isUser 
                    ? 'bg-indigo-600 text-white rounded-tr-none' 
                    : 'bg-white border border-slate-200 text-slate-800 rounded-tl-none'
                }`}>
                  <p className="text-base font-medium leading-relaxed whitespace-pre-wrap">{m.content}</p>

                  {/* Vietnamese translation toggle */}
                  {m.contentVi && (
                    <div className="pt-1">
                      {showViMap[m.id] ? (
                        <p className={`text-xs italic ${isUser ? 'text-indigo-200' : 'text-slate-500'} border-t pt-1 border-slate-100`}>
                          🇻🇳 {m.contentVi}
                        </p>
                      ) : null}
                    </div>
                  )}

                  {/* Actions for Assistant */}
                  {!isUser && (
                    <div className="flex items-center gap-3 pt-1 text-slate-400 text-xs">
                      <button 
                        onClick={() => speak(m.content)}
                        className="hover:text-indigo-600 flex items-center gap-1 font-semibold"
                        title="Nghe phát âm"
                      >
                        <Volume2 size={15} />
                        Nghe
                      </button>
                      {m.contentVi && (
                        <button 
                          onClick={() => toggleTranslation(m.id)}
                          className="hover:text-indigo-600 flex items-center gap-1 font-semibold"
                        >
                          <Languages size={15} />
                          {showViMap[m.id] ? 'Ẩn dịch' : 'Dịch nghĩa'}
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Real-time Feedback Card (Attached below assistant reply) */}
              {!isUser && (m.feedback || m.betterAlternative) && (
                <div className="ml-11 max-w-[85%] bg-amber-50/80 border border-amber-200/80 p-3.5 rounded-2xl text-xs space-y-1.5 text-amber-900 shadow-sm animate-fade-in">
                  {m.feedback && (
                    <div className="flex items-start gap-1.5">
                      <CheckCircle size={15} className="text-amber-600 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold">Nhận xét ngữ pháp: </span>
                        <span>{m.feedback}</span>
                      </div>
                    </div>
                  )}
                  {m.betterAlternative && (
                    <div className="flex items-start gap-1.5 pt-1 border-t border-amber-200/60">
                      <Sparkles size={15} className="text-indigo-600 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold text-indigo-900">Cách diễn đạt nâng cấp: </span>
                        <span className="font-medium text-slate-800">{m.betterAlternative}</span>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Suggested reply chips */}
              {!isUser && m.suggestedReplies && m.suggestedReplies.length > 0 && (
                <div className="ml-11 flex flex-wrap gap-1.5 pt-1">
                  {m.suggestedReplies.map((reply, idx) => (
                    <button
                      key={idx}
                      onClick={() => sendMessage(reply)}
                      className="px-3 py-1 bg-white hover:bg-indigo-50 border border-slate-200 hover:border-indigo-400 text-slate-700 hover:text-indigo-600 rounded-full text-xs font-semibold flex items-center gap-1 transition-all"
                    >
                      <ArrowRight size={12} className="text-indigo-500" />
                      {reply}
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })}

        {loading && (
          <div className="flex items-center gap-2 text-slate-400 text-xs font-semibold p-2">
            <RefreshCw size={15} className="animate-spin text-indigo-600" />
            AI đang phân tích và soạn phản hồi...
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input bottom area */}
      <div className="p-4 bg-white border-t border-slate-200 space-y-3">
        <form 
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage();
          }}
          className="flex items-center gap-2"
        >
          <button
            type="button"
            onClick={startVoiceInput}
            className={`p-3 rounded-2xl border transition-all ${
              isRecording 
                ? 'bg-red-500 text-white border-red-500 animate-pulse' 
                : 'bg-slate-100 text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 border-slate-200'
            }`}
            title="Nói trực tiếp bằng Micro"
          >
            {isRecording ? <MicOff size={20} /> : <Mic size={20} />}
          </button>

          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={isRecording ? "Đang lắng nghe bạn nói..." : "Gõ tin nhắn tiếng Anh hoặc bấm Mic để nói..."}
            className="flex-1 p-3.5 px-5 bg-slate-50 border border-slate-200 rounded-2xl font-medium text-slate-800 focus:outline-none focus:border-indigo-600 transition-colors"
          />

          <button
            type="submit"
            disabled={!input.trim() || loading}
            className="p-3.5 px-6 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-200 disabled:text-slate-400 text-white rounded-2xl font-bold flex items-center gap-1.5 transition-all shadow-md shadow-indigo-100"
          >
            <Send size={18} />
            <span>Gửi</span>
          </button>
        </form>
      </div>
    </div>
  );
};
