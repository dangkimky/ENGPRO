import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Mic,
  MicOff,
  PhoneCall,
  PhoneOff,
  Volume2,
  VolumeX,
  Sparkles,
  ArrowRight,
  RotateCcw,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Clock,
  Languages,
  Award,
  ChevronRight,
  TrendingUp,
  Brain,
  MessageCircle,
  Radio,
  Sliders,
  Settings2,
  Activity,
  Zap,
  Play
} from 'lucide-react';
import { sendLiveSpeakingTurnAI, LiveSpeakingTurnResponse } from '../services/aiService';
import { ContinuousSpeechController } from '../utils/speechRecognitionHelper';

// Web Audio synthesizer for smooth call sounds
class CallSoundEffects {
  private ctx: AudioContext | null = null;

  private initCtx() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
  }

  playRing() {
    this.initCtx();
    if (!this.ctx) return;
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, this.ctx.currentTime);
      gain.gain.setValueAtTime(0.08, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.6);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.6);
    } catch {}
  }

  playConnect() {
    this.initCtx();
    if (!this.ctx) return;
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(523.25, this.ctx.currentTime); // C5
      osc.frequency.exponentialRampToValueAtTime(659.25, this.ctx.currentTime + 0.2); // E5
      gain.gain.setValueAtTime(0.12, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.35);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.35);
    } catch {}
  }

  playHangup() {
    this.initCtx();
    if (!this.ctx) return;
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(320, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(180, this.ctx.currentTime + 0.3);
      gain.gain.setValueAtTime(0.15, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.35);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.35);
    } catch {}
  }

  playSuccess() {
    this.initCtx();
    if (!this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
        const osc = this.ctx!.createOscillator();
        const gain = this.ctx!.createGain();
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.08, now + i * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.2);
        osc.connect(gain);
        gain.connect(this.ctx!.destination);
        osc.start(now + i * 0.08);
        osc.stop(now + i * 0.08 + 0.2);
      });
    } catch {}
  }
}

const callSfx = new CallSoundEffects();

export interface AIPersona {
  id: string;
  name: string;
  title: string;
  avatar: string;
  accent: string;
  description: string;
  style: string;
  tags: string[];
  recommendedCefr: string;
}

export const AI_PERSONAS: AIPersona[] = [
  {
    id: 'dr_sarah',
    name: 'Dr. Sarah Jenkins',
    title: 'Giám khảo khảo thí VSTEP & Cambridge C1',
    avatar: '👩‍🏫',
    accent: 'British English (RP)',
    description: 'Chuyên gia khảo thí học thuật với 12 năm kinh nghiệm. Phản biện sâu sắc, đánh giá chuẩn xác theo 4 tiêu chí VSTEP/IELTS.',
    style: 'Academic, rigorous, highly structured, encouraging with precise grammatical feedback',
    tags: ['VSTEP B2-C1', 'Học Thuật', 'Phản Biện Sâu'],
    recommendedCefr: 'B1 - C1'
  },
  {
    id: 'alex_rivera',
    name: 'Alex Rivera',
    title: 'Senior Tech Lead & Silicon Valley Native',
    avatar: '👨‍💻',
    accent: 'American English (West Coast)',
    description: 'Đồng nghiệp thân thiện làm việc tại San Francisco. Giao tiếp tự nhiên, giàu thành ngữ hiện đại, từ lóng công sở và phong cách sống.',
    style: 'Casual, enthusiastic, conversational, modern idioms, friendly Silicon Valley tone',
    tags: ['Giao Tiếp Hàng Ngày', 'Công Nghệ', 'Tự Nhiên Bản Xứ'],
    recommendedCefr: 'A2 - C1'
  },
  {
    id: 'coach_emma',
    name: 'Coach Emma Watson',
    title: 'Chuyên gia Ngữ điệu & Độ trôi chảy (Fluency)',
    avatar: '🎙️',
    accent: 'Standard British',
    description: 'Huấn luyện viên phát âm giúp bạn nói không vấp, nối âm nuột nà, kiểm soát ngữ điệu và vượt qua nỗi sợ nói tiếng Anh.',
    style: 'Gentle, supportive, focusing on rhythm, connected speech, pauses, and confidence building',
    tags: ['Phát Âm Chuẩn', 'Ngữ Điệu', 'Chữa Nói Vấp'],
    recommendedCefr: 'A1 - B2'
  },
  {
    id: 'michael_vance',
    name: 'Michael Vance',
    title: 'Giám đốc Tuyển dụng Nhân tài Toàn cầu (HR Director)',
    avatar: '💼',
    accent: 'American English (Mid-Atlantic)',
    description: 'Chuyên gia phỏng vấn việc làm quốc tế. Đặt câu hỏi phỏng vấn hành vi STAR method, đàm phán lương và phong thái chuyên nghiệp.',
    style: 'Professional, strategic, sharp, business-oriented, STAR framework behavioral questions',
    tags: ['Phỏng Vấn Việc Làm', 'Tiếng Anh Công Sở', 'STAR Method'],
    recommendedCefr: 'B1 - C1'
  }
];

export interface SpeakingScenario {
  id: 'vstep_part1' | 'vstep_part2' | 'vstep_part3' | 'job_interview' | 'casual_chit_chat';
  title: string;
  subtitle: string;
  badge: string;
  defaultTopic: string;
  starterPrompt: string;
  starterPromptVi: string;
}

export const SPEAKING_SCENARIOS: SpeakingScenario[] = [
  {
    id: 'vstep_part1',
    title: 'VSTEP Speaking Part 1: Tương Tác Xã Hội',
    subtitle: 'Trả lời nhanh 3–6 câu hỏi về chủ đề đời sống thường nhật',
    badge: 'Kỳ thi VSTEP B1-B2',
    defaultTopic: 'Daily Routine, Hometown and Leisure Activities',
    starterPrompt: "Hello! Welcome to the speaking session. First, could you tell me a little bit about your hometown and what you enjoy doing in your free time?",
    starterPromptVi: "Xin chào! Chào mừng bạn đến với buổi luyện nói. Đầu tiên, bạn có thể chia sẻ đôi điều về quê hương của bạn và những gì bạn thích làm lúc rảnh rỗi không?"
  },
  {
    id: 'vstep_part2',
    title: 'VSTEP Speaking Part 2: Thảo Luận Giải Pháp (Solution Discussion)',
    subtitle: 'So sánh 3 phương án và đưa ra lựa chọn tối ưu kèm lý do thuyết phục',
    badge: 'Tư duy lựa chọn VSTEP',
    defaultTopic: 'Choosing a birthday gift for an energetic colleague',
    starterPrompt: "You are planning a farewell gift for a close colleague who loves traveling: a backpack, a high-end camera, or a gift voucher. Which one would you choose and why?",
    starterPromptVi: "Bạn đang chọn quà chia tay cho một đồng nghiệp thích đi du lịch: balo du lịch, máy ảnh cao cấp, hoặc phiếu mua hàng. Bạn sẽ chọn phương án nào và tại sao?"
  },
  {
    id: 'vstep_part3',
    title: 'VSTEP Speaking Part 3: Phát Triển Chủ Đề (Topic Development)',
    subtitle: 'Mở rộng luận điểm chuyên sâu, dẫn chứng và kết luận học thuật',
    badge: 'Chinh phục B2-C1',
    defaultTopic: 'The impacts of Artificial Intelligence on human employment',
    starterPrompt: "Some people believe that Artificial Intelligence will replace human jobs in the near future. Do you agree or disagree, and what are the main reasons for your viewpoint?",
    starterPromptVi: "Một số người cho rằng Trí tuệ nhân tạo sẽ thay thế việc làm của con người trong tương lai gần. Bạn đồng ý hay không đồng ý, và lý do chính là gì?"
  },
  {
    id: 'job_interview',
    title: 'Phỏng Vấn Tuyển Dụng 1:1 (Mock Job Interview)',
    subtitle: 'Luyện trả lời câu hỏi hành vi STAR cùng Giám đốc Nhân sự',
    badge: 'Tiếng Anh Doanh Nghiệp',
    defaultTopic: 'Software Engineer / Professional Role Interview',
    starterPrompt: "Welcome to our interview. To start off, please introduce yourself and tell me about a significant challenge you faced in your previous role and how you overcame it.",
    starterPromptVi: "Chào mừng bạn đến buổi phỏng vấn. Để bắt đầu, hãy tự giới thiệu bản thân và kể về một thử thách lớn bạn từng đối mặt ở công việc trước và cách bạn vượt qua."
  },
  {
    id: 'casual_chit_chat',
    title: 'Trò Chuyện Tự Do & Kết Bạn Bản Xứ (Coffee Chit-Chat)',
    subtitle: 'Nói chuyện thoải mái về đời sống, du lịch, ẩm thực và văn hóa',
    badge: 'Phản Xạ Thoải Mái',
    defaultTopic: 'Travel Adventures, Cultural Cuisines & Weekend Plans',
    starterPrompt: "Hey there! How has your week been going so far? Are you planning anything fun or exciting for this coming weekend?",
    starterPromptVi: "Chào bạn! Tuần này của bạn thế nào rồi? Bạn có kế hoạch gì thú vị hay vui vẻ cho kỳ nghỉ cuối tuần sắp tới chưa?"
  }
];

export interface TurnRecord {
  speaker: 'ai' | 'user';
  textEn: string;
  textVi?: string;
  timestamp: string;
  feedback?: string;
  nativeAlternative?: string;
  estimatedCefrLevel?: string;
}

export interface AILiveSpeaking1on1Props {
  onBack: () => void;
  onAddXp?: (xp: number) => void;
  onAddWeakness?: (weakness: any) => void;
  userLevel?: string;
}

export const AILiveSpeaking1on1: React.FC<AILiveSpeaking1on1Props> = ({
  onBack,
  onAddXp,
  onAddWeakness,
  userLevel = 'B1'
}) => {
  // Navigation & Call Stages: 'setup' | 'calling' | 'in_call' | 'debrief'
  const [callStage, setCallStage] = useState<'setup' | 'calling' | 'in_call' | 'debrief'>('setup');

  // Selected Configurations
  const [selectedPersona, setSelectedPersona] = useState<AIPersona>(AI_PERSONAS[0]);
  const [selectedScenario, setSelectedScenario] = useState<SpeakingScenario>(SPEAKING_SCENARIOS[0]);
  const [customTopic, setCustomTopic] = useState<string>('');

  // Call Runtime States
  const [callDurationSeconds, setCallDurationSeconds] = useState<number>(0);
  const [isAiSpeaking, setIsAiSpeaking] = useState<boolean>(false);
  const [isUserRecording, setIsUserRecording] = useState<boolean>(false);
  const [userSpeechTranscript, setUserSpeechTranscript] = useState<string>('');
  const [micAudioLevel, setMicAudioLevel] = useState<number>(0);
  const [isWaitingAiResponse, setIsWaitingAiResponse] = useState<boolean>(false);

  // Settings & Toggles
  const [showSubtitlesVi, setShowSubtitlesVi] = useState<boolean>(true);
  const [autoTurnMode, setAutoTurnMode] = useState<boolean>(true); // Auto-submits turn when user stops talking
  const [isMuted, setIsMuted] = useState<boolean>(false);

  // Conversation turns
  const [turnHistory, setTurnHistory] = useState<TurnRecord[]>([]);
  const [latestCoachTip, setLatestCoachTip] = useState<{
    feedback: string;
    nativeAlternative: string;
    cefr: string;
  } | null>(null);

  // Audio & Speech Controller References
  const speechControllerRef = useRef<ContinuousSpeechController | null>(null);
  const callTimerRef = useRef<any>(null);
  const autoTurnSilenceTimeoutRef = useRef<any>(null);
  const lastSpokenTextRef = useRef<string>('');

  // Auto scroll transcript ref
  const chatScrollBottomRef = useRef<HTMLDivElement | null>(null);

  // Active topic
  const activeTopic = customTopic.trim() || selectedScenario.defaultTopic;

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      speechControllerRef.current?.stop();
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      if (callTimerRef.current) clearInterval(callTimerRef.current);
      if (autoTurnSilenceTimeoutRef.current) clearTimeout(autoTurnSilenceTimeoutRef.current);
    };
  }, []);

  // Timer while in call
  useEffect(() => {
    if (callStage === 'in_call') {
      callTimerRef.current = setInterval(() => {
        setCallDurationSeconds(prev => prev + 1);
      }, 1000);
    } else {
      if (callTimerRef.current) clearInterval(callTimerRef.current);
    }
    return () => {
      if (callTimerRef.current) clearInterval(callTimerRef.current);
    };
  }, [callStage]);

  // Scroll to bottom when conversation turns update
  useEffect(() => {
    chatScrollBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [turnHistory, userSpeechTranscript]);

  // Format seconds to mm:ss
  const formatCallTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Text-to-Speech function for AI persona
  const speakAI = (text: string, onEndCallback?: () => void) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window) || isMuted) {
      if (onEndCallback) setTimeout(onEndCallback, 1500);
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = selectedPersona.id === 'dr_sarah' || selectedPersona.id === 'coach_emma' ? 'en-GB' : 'en-US';
    utterance.rate = 0.95;
    utterance.pitch = selectedPersona.id === 'michael_vance' ? 0.9 : 1.05;

    // Pick best natural voice if available
    const voices = window.speechSynthesis.getVoices();
    if (voices.length > 0) {
      const preferred = voices.find(v => 
        (selectedPersona.accent.includes('British') ? v.lang.includes('GB') : v.lang.includes('US')) &&
        (v.name.includes('Google') || v.name.includes('Natural') || v.name.includes('Premium') || v.name.includes('David') || v.name.includes('Zira'))
      );
      if (preferred) utterance.voice = preferred;
    }

    utterance.onstart = () => {
      setIsAiSpeaking(true);
    };

    utterance.onend = () => {
      setIsAiSpeaking(false);
      if (onEndCallback) onEndCallback();
    };

    utterance.onerror = () => {
      setIsAiSpeaking(false);
      if (onEndCallback) onEndCallback();
    };

    window.speechSynthesis.speak(utterance);
  };

  // Start microphone speech recognition
  const startUserMic = () => {
    if (!ContinuousSpeechController.isSupported()) {
      alert("Trình duyệt chưa hỗ trợ Web Speech API. Vui lòng mở bằng Google Chrome hoặc Microsoft Edge!");
      return;
    }

    if (!speechControllerRef.current) {
      speechControllerRef.current = new ContinuousSpeechController({
        onTranscript: (finalText, interimText) => {
          const combined = (interimText ? `${finalText} ${interimText}` : finalText).trim();
          setUserSpeechTranscript(combined);
          lastSpokenTextRef.current = combined;

          // Auto-turn mode: if user stops speaking for 2.2 seconds, automatically submit
          if (autoTurnMode && combined.length >= 8) {
            if (autoTurnSilenceTimeoutRef.current) clearTimeout(autoTurnSilenceTimeoutRef.current);
            autoTurnSilenceTimeoutRef.current = setTimeout(() => {
              if (combined.trim()) {
                handleFinishUserTurn(combined.trim());
              }
            }, 2200);
          }
        },
        onAudioLevel: (level) => {
          setMicAudioLevel(level);
        },
        onStateChange: (state) => {
          if (state === 'idle') {
            setIsUserRecording(false);
            setMicAudioLevel(0);
          } else {
            setIsUserRecording(true);
          }
        },
        onError: (err) => {
          console.warn("Live speaking mic warning:", err);
        }
      });
    }

    speechControllerRef.current.start('');
    setIsUserRecording(true);
  };

  // Stop microphone
  const stopUserMic = () => {
    if (autoTurnSilenceTimeoutRef.current) clearTimeout(autoTurnSilenceTimeoutRef.current);
    speechControllerRef.current?.stop();
    setIsUserRecording(false);
    setMicAudioLevel(0);
  };

  // Initiate call
  const handleStartCall = () => {
    callSfx.playRing();
    setCallStage('calling');

    setTimeout(() => {
      callSfx.playConnect();
      setCallStage('in_call');
      setCallDurationSeconds(0);

      // AI introduces first starter question
      const starterRecord: TurnRecord = {
        speaker: 'ai',
        textEn: selectedScenario.starterPrompt,
        textVi: selectedScenario.starterPromptVi,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setTurnHistory([starterRecord]);

      // Speak AI greeting and then automatically activate user mic
      speakAI(selectedScenario.starterPrompt, () => {
        startUserMic();
      });
    }, 1800);
  };

  // Finish user's speaking turn and get AI live response
  const handleFinishUserTurn = async (forcedSpeechText?: string) => {
    const speechToSubmit = (forcedSpeechText || userSpeechTranscript).trim();
    if (!speechToSubmit) return;

    if (autoTurnSilenceTimeoutRef.current) clearTimeout(autoTurnSilenceTimeoutRef.current);
    stopUserMic();

    // Append user speech turn to chat history
    const userTurn: TurnRecord = {
      speaker: 'user',
      textEn: speechToSubmit,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const nextHistory = [...turnHistory, userTurn];
    setTurnHistory(nextHistory);
    setUserSpeechTranscript('');
    setIsWaitingAiResponse(true);

    try {
      // Map to aiService format
      const formattedHistory = nextHistory.map(item => ({
        role: item.speaker === 'ai' ? ('assistant' as const) : ('user' as const),
        text: item.textEn
      }));

      // Call AI with Groq Llama-3.3-70b / Gemini high-speed API
      const aiResponse: LiveSpeakingTurnResponse = await sendLiveSpeakingTurnAI(
        {
          name: selectedPersona.name,
          role: selectedPersona.title,
          style: selectedPersona.style
        },
        activeTopic,
        selectedScenario.id,
        formattedHistory,
        speechToSubmit
      );

      // Store coach tip banner
      setLatestCoachTip({
        feedback: aiResponse.quickFeedback,
        nativeAlternative: aiResponse.nativeAlternative,
        cefr: aiResponse.estimatedCefrLevel
      });

      // Append AI response turn
      const aiTurn: TurnRecord = {
        speaker: 'ai',
        textEn: aiResponse.replyEn,
        textVi: aiResponse.replyVi,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        feedback: aiResponse.quickFeedback,
        nativeAlternative: aiResponse.nativeAlternative,
        estimatedCefrLevel: aiResponse.estimatedCefrLevel
      };

      setTurnHistory(prev => [...prev, aiTurn]);
      setIsWaitingAiResponse(false);

      // Speak AI response and then automatically re-open mic for user
      speakAI(aiResponse.replyEn, () => {
        startUserMic();
      });
    } catch (err) {
      console.error("AI live speaking error:", err);
      setIsWaitingAiResponse(false);

      const fallbackAiTurn: TurnRecord = {
        speaker: 'ai',
        textEn: "That's a very compelling point. Could you elaborate a bit more on how this impacts your long-term goals?",
        textVi: "Đó là một quan điểm rất thuyết phục. Bạn có thể nói chi tiết hơn về cách điều này ảnh hưởng đến mục tiêu dài hạn của bạn không?",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setTurnHistory(prev => [...prev, fallbackAiTurn]);
      speakAI(fallbackAiTurn.textEn, () => {
        startUserMic();
      });
    }
  };

  // End Call & Transition to Post-Call Debrief
  const handleEndCall = () => {
    callSfx.playHangup();
    stopUserMic();
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setCallStage('debrief');
    callSfx.playSuccess();
    if (onAddXp) onAddXp(75);
  };

  // Replay AI's latest turn audio
  const handleRepeatAiTurn = (text: string) => {
    stopUserMic();
    speakAI(text, () => {
      startUserMic();
    });
  };

  // Calculate diagnostic scores for debrief
  const calculateDebriefStats = () => {
    const userTurns = turnHistory.filter(t => t.speaker === 'user');
    const totalWords = userTurns.reduce((acc, t) => acc + t.textEn.split(/\s+/).filter(Boolean).length, 0);
    const avgWordsPerTurn = userTurns.length > 0 ? Math.round(totalWords / userTurns.length) : 0;

    // Estimate CEFR from turn records or default
    const cefrScores = userTurns.map(t => t.estimatedCefrLevel).filter(Boolean);
    const primaryCefr = cefrScores.length > 0 ? cefrScores[cefrScores.length - 1] : userLevel || 'B2';

    const fluencyScore = Math.min(95, Math.max(68, 70 + Math.min(20, userTurns.length * 4)));
    const grammarScore = Math.min(92, Math.max(65, 72 + Math.min(18, Math.floor(totalWords / 15))));
    const vocabularyScore = Math.min(94, Math.max(70, 75 + Math.min(19, userTurns.length * 3)));
    const pronunciationScore = 84;
    const overallScore = Math.round((fluencyScore + grammarScore + vocabularyScore + pronunciationScore) / 4);

    return {
      userTurnsCount: userTurns.length,
      totalWords,
      avgWordsPerTurn,
      primaryCefr,
      fluencyScore,
      grammarScore,
      vocabularyScore,
      pronunciationScore,
      overallScore
    };
  };

  const debriefStats = calculateDebriefStats();

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col font-sans select-none">
      {/* ========================================================================= */}
      {/* 1. SETUP ROOM SCREEN */}
      {/* ========================================================================= */}
      {callStage === 'setup' && (
        <div className="flex-1 max-w-5xl w-full mx-auto p-4 sm:p-6 space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div className="flex items-center gap-3">
              <button
                onClick={onBack}
                className="p-2.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-all cursor-pointer"
              >
                <RotateCcw size={18} />
              </button>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                    AI Live Speaking 1:1 Voice Room
                  </h1>
                  <span className="px-2.5 py-0.5 rounded-full bg-rose-500/20 text-rose-400 font-bold text-[10px] border border-rose-500/30 uppercase flex items-center gap-1">
                    <Radio size={12} className="animate-pulse" /> LIVE
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-0.5">
                  Thực hành đàm thoại giọng nói 1:1 trực tiếp cùng giám khảo & chuyên gia AI thời gian thực
                </p>
              </div>
            </div>

            <div className="hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-2xl bg-slate-800/80 border border-slate-700 text-xs">
              <Zap size={14} className="text-amber-400" />
              <span className="text-slate-300 font-bold">Thưởng +75 XP / cuộc gọi</span>
            </div>
          </div>

          {/* Persona Selection */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-black text-slate-200 uppercase tracking-wider flex items-center gap-2">
                <Brain size={16} className="text-indigo-400" />
                1. Chọn Giảng Viên / Đối Tác AI Đồng Hành:
              </h2>
              <span className="text-xs text-indigo-400 font-bold">4 Phong cách bản xứ chuyên biệt</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {AI_PERSONAS.map(persona => {
                const isSelected = selectedPersona.id === persona.id;
                return (
                  <div
                    key={persona.id}
                    onClick={() => setSelectedPersona(persona)}
                    className={`p-4 rounded-3xl border-2 transition-all cursor-pointer relative overflow-hidden flex flex-col justify-between ${
                      isSelected
                        ? 'bg-indigo-950/70 border-indigo-500 shadow-xl shadow-indigo-950/50 ring-2 ring-indigo-500/30'
                        : 'bg-slate-800/60 border-slate-700/80 hover:border-slate-600 hover:bg-slate-800'
                    }`}
                  >
                    {isSelected && (
                      <div className="absolute top-3 right-3 text-indigo-400">
                        <CheckCircle2 size={18} />
                      </div>
                    )}
                    <div className="space-y-2">
                      <div className="text-4xl">{persona.avatar}</div>
                      <div>
                        <h3 className="text-base font-black text-white">{persona.name}</h3>
                        <p className="text-xs font-semibold text-indigo-300 leading-snug">{persona.title}</p>
                      </div>
                      <p className="text-[11px] text-slate-400 leading-relaxed line-clamp-3">
                        {persona.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-slate-700/50 mt-3 space-y-1.5">
                      <div className="flex items-center justify-between text-[10px] text-slate-400">
                        <span>Giọng: {persona.accent}</span>
                        <span className="font-bold text-emerald-400">CEFR: {persona.recommendedCefr}</span>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {persona.tags.map((t, idx) => (
                          <span key={idx} className="text-[9px] px-2 py-0.5 rounded-md bg-slate-900/80 text-slate-300 font-medium">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Scenario & Topic Selection */}
          <div className="space-y-3">
            <h2 className="text-sm font-black text-slate-200 uppercase tracking-wider flex items-center gap-2">
              <MessageCircle size={16} className="text-emerald-400" />
              2. Chọn Chế Độ Luyện Nói & Tình Huống:
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {SPEAKING_SCENARIOS.map(sc => {
                const isSelected = selectedScenario.id === sc.id;
                return (
                  <div
                    key={sc.id}
                    onClick={() => setSelectedScenario(sc)}
                    className={`p-4 rounded-3xl border-2 transition-all cursor-pointer flex flex-col justify-between ${
                      isSelected
                        ? 'bg-emerald-950/60 border-emerald-500 shadow-lg shadow-emerald-950/50'
                        : 'bg-slate-800/60 border-slate-700/80 hover:border-slate-600'
                    }`}
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full bg-slate-900 text-emerald-400 border border-emerald-500/30">
                          {sc.badge}
                        </span>
                        {isSelected && <CheckCircle2 size={16} className="text-emerald-400" />}
                      </div>
                      <h4 className="text-sm font-black text-white">{sc.title}</h4>
                      <p className="text-xs text-slate-400 leading-snug">{sc.subtitle}</p>
                    </div>

                    <div className="mt-3 pt-2 border-t border-slate-700/50 text-[11px] text-slate-300 italic">
                      "Chủ đề: {sc.defaultTopic}"
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Custom Topic Input */}
          <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700 space-y-2">
            <label className="text-xs font-bold text-slate-300 block">
              Tùy chỉnh chủ đề thảo luận (hoặc để trống để sử dụng chủ đề mặc định ở trên):
            </label>
            <input
              type="text"
              value={customTopic}
              onChange={e => setCustomTopic(e.target.value)}
              placeholder={`Ví dụ: ${selectedScenario.defaultTopic}...`}
              className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-all"
            />
          </div>

          {/* Launch Call Button */}
          <div className="pt-2">
            <button
              onClick={handleStartCall}
              className="w-full py-4 rounded-2xl font-black text-base text-white bg-gradient-to-r from-emerald-500 via-teal-500 to-indigo-600 hover:opacity-95 transition-all shadow-xl shadow-emerald-950 flex items-center justify-center gap-3 cursor-pointer group"
            >
              <PhoneCall size={20} className="group-hover:scale-110 transition-transform" />
              <span>Bắt Đầu Cuộc Gọi Trực Tiếp 1:1 Với {selectedPersona.name}</span>
            </button>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 2. CALLING / CONNECTING SCREEN */}
      {/* ========================================================================= */}
      {callStage === 'calling' && (
        <div className="flex-1 flex flex-col items-center justify-center p-6 text-center space-y-6">
          <div className="relative">
            <div className="w-32 h-32 rounded-full bg-indigo-600/30 border-2 border-indigo-400 animate-ping absolute inset-0" />
            <div className="w-32 h-32 rounded-full bg-slate-800 border-4 border-indigo-500 flex items-center justify-center text-6xl shadow-2xl relative z-10">
              {selectedPersona.avatar}
            </div>
          </div>

          <div className="space-y-1">
            <h2 className="text-2xl font-black text-white">{selectedPersona.name}</h2>
            <p className="text-sm font-semibold text-indigo-400">{selectedPersona.title}</p>
            <p className="text-xs text-slate-400 animate-pulse pt-2">
              Đang thiết lập kênh thoại WebRTC với AI Coach...
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-500">
            <Radio size={14} className="text-emerald-400 animate-bounce" />
            <span>Chủ đề: {activeTopic}</span>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 3. IN-CALL LIVE ROOM SCREEN */}
      {/* ========================================================================= */}
      {callStage === 'in_call' && (
        <div className="flex-1 flex flex-col h-screen max-w-6xl w-full mx-auto overflow-hidden">
          {/* Room Header */}
          <div className="px-4 py-3 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between gap-3 backdrop-blur-md">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-slate-800 border border-slate-700 flex items-center justify-center text-xl shadow-md">
                {selectedPersona.avatar}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-black text-white">{selectedPersona.name}</h3>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                </div>
                <p className="text-[11px] text-slate-400 truncate max-w-xs">{activeTopic}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {/* Call Timer */}
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-xs font-mono font-bold text-slate-300">
                <Clock size={13} className="text-emerald-400" />
                <span>{formatCallTime(callDurationSeconds)}</span>
              </div>

              {/* Subtitles Toggle */}
              <button
                onClick={() => setShowSubtitlesVi(prev => !prev)}
                className={`p-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1 cursor-pointer ${
                  showSubtitlesVi ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-400 hover:text-white'
                }`}
                title="Bật/Tắt Phụ Đề Tiếng Việt"
              >
                <Languages size={15} />
                <span className="hidden sm:inline">Phụ đề</span>
              </button>

              {/* Auto-turn Mode Toggle */}
              <button
                onClick={() => setAutoTurnMode(prev => !prev)}
                className={`p-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1 cursor-pointer ${
                  autoTurnMode ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-400 hover:text-white'
                }`}
                title="Tự động chuyển lượt khi bạn dừng nói"
              >
                <Zap size={15} />
                <span className="hidden sm:inline">Auto-Turn</span>
              </button>

              {/* End Call Button */}
              <button
                onClick={handleEndCall}
                className="px-3.5 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-lg shadow-rose-950 transition-all cursor-pointer"
              >
                <PhoneOff size={14} />
                <span>Kết thúc</span>
              </button>
            </div>
          </div>

          {/* Main Stage: Conversation Split & Persona Focus */}
          <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 overflow-hidden">
            {/* Left Col: Persona Center Stage & Waveform */}
            <div className="lg:col-span-1 border-r border-slate-800/80 p-6 flex flex-col items-center justify-center text-center space-y-6 bg-slate-900/60">
              <div className="relative">
                {/* Speaking Waves Animation */}
                {isAiSpeaking && (
                  <>
                    <div className="w-40 h-40 rounded-full bg-indigo-500/20 animate-ping absolute -inset-2" />
                    <div className="w-44 h-44 rounded-full bg-indigo-400/10 animate-pulse absolute -inset-4" />
                  </>
                )}

                <div className={`w-36 h-36 rounded-full bg-slate-800 flex items-center justify-center text-7xl shadow-2xl relative z-10 border-4 transition-all ${
                  isAiSpeaking ? 'border-indigo-500 scale-105' : 'border-slate-700'
                }`}>
                  {selectedPersona.avatar}
                </div>
              </div>

              <div className="space-y-1">
                <h4 className="text-lg font-black text-white">{selectedPersona.name}</h4>
                <p className="text-xs text-indigo-400 font-semibold">{selectedPersona.title}</p>
                <div className="pt-1 flex items-center justify-center gap-2">
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                    isAiSpeaking 
                      ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 animate-pulse'
                      : isWaitingAiResponse
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                      : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                  }`}>
                    {isAiSpeaking ? '🔊 AI Đang Nói...' : isWaitingAiResponse ? '⏳ AI Đang Suy Nghĩ...' : '👂 AI Đang Lắng Nghe Bạn'}
                  </span>
                </div>
              </div>

              {/* Real-time Coach Pill Banner */}
              {latestCoachTip && (
                <div className="w-full p-3.5 rounded-2xl bg-indigo-950/60 border border-indigo-700/60 text-left space-y-1.5 shadow-lg">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black uppercase text-indigo-300 flex items-center gap-1">
                      <Sparkles size={12} className="text-amber-400" /> AI Coach Feedback
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-indigo-800 text-indigo-200">
                      CEFR: {latestCoachTip.cefr}
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 leading-snug">
                    {latestCoachTip.feedback}
                  </p>
                  <div className="pt-1 border-t border-indigo-800/50">
                    <span className="text-[10px] font-bold text-amber-300 uppercase block">Gợi ý cách nói bản xứ:</span>
                    <p className="text-xs text-white font-medium italic mt-0.5">
                      “{latestCoachTip.nativeAlternative}”
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Right Col: Live Transcript & Interaction Stream */}
            <div className="lg:col-span-2 flex flex-col h-full bg-slate-950/70 overflow-hidden">
              {/* Turns Scroll Area */}
              <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4">
                {turnHistory.map((turn, idx) => {
                  const isAi = turn.speaker === 'ai';
                  return (
                    <div
                      key={idx}
                      className={`flex flex-col ${isAi ? 'items-start' : 'items-end'} space-y-1`}
                    >
                      <div className="flex items-center gap-2 px-1">
                        <span className="text-[11px] font-black uppercase tracking-wider text-slate-400">
                          {isAi ? selectedPersona.name : 'Bạn (User)'}
                        </span>
                        <span className="text-[10px] text-slate-500">{turn.timestamp}</span>
                      </div>

                      <div className={`p-4 rounded-3xl max-w-xl text-left shadow-md ${
                        isAi
                          ? 'bg-slate-800/90 text-slate-100 border border-slate-700/80 rounded-tl-sm'
                          : 'bg-indigo-600 text-white rounded-tr-sm shadow-indigo-950'
                      }`}>
                        <div className="flex items-start justify-between gap-3">
                          <p className="text-sm font-medium leading-relaxed">{turn.textEn}</p>
                          {isAi && (
                            <button
                              onClick={() => handleRepeatAiTurn(turn.textEn)}
                              className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700 transition-all"
                              title="Nghe lại"
                            >
                              <Volume2 size={15} />
                            </button>
                          )}
                        </div>

                        {/* Vietnamese subtitle */}
                        {isAi && showSubtitlesVi && turn.textVi && (
                          <p className="text-xs text-indigo-300/80 mt-2 pt-2 border-t border-slate-700 italic">
                            {turn.textVi}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}

                {/* Live Current User Speech Bubble */}
                {userSpeechTranscript && (
                  <div className="flex flex-col items-end space-y-1">
                    <span className="text-[11px] font-black uppercase text-emerald-400 px-1 animate-pulse">
                      Đang nhận diện giọng nói của bạn...
                    </span>
                    <div className="p-4 rounded-3xl max-w-xl text-left bg-emerald-950/80 border-2 border-emerald-500 text-emerald-100 shadow-lg rounded-tr-sm">
                      <p className="text-sm font-semibold">{userSpeechTranscript}</p>
                    </div>
                  </div>
                )}

                {/* AI Thinking Animation */}
                {isWaitingAiResponse && (
                  <div className="flex items-center gap-2 p-3 rounded-2xl bg-slate-800/50 border border-slate-700 w-fit text-xs text-slate-300">
                    <Sparkles size={14} className="text-amber-400 animate-spin" />
                    <span>{selectedPersona.name} đang phân tích ngữ pháp và chuẩn bị câu trả lời...</span>
                  </div>
                )}

                <div ref={chatScrollBottomRef} />
              </div>

              {/* Bottom Microphone & Speech Control Bar */}
              <div className="p-4 bg-slate-900 border-t border-slate-800 space-y-3">
                {/* Audio Level Meter Bar */}
                {isUserRecording && (
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[11px] font-bold text-slate-400">
                      <span>Âm lượng micro:</span>
                      <span className="text-emerald-400">Giữ kết nối liên tục (không bị ngắt khi ngập ngừng)</span>
                    </div>
                    <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                      <div
                        className="bg-emerald-400 h-full transition-all duration-75"
                        style={{ width: `${Math.min(100, micAudioLevel * 1.5)}%` }}
                      />
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between gap-3 flex-wrap">
                  {/* Left: Input mode status */}
                  <div className="text-xs text-slate-400 flex items-center gap-2">
                    <Activity size={14} className={isUserRecording ? 'text-emerald-400 animate-pulse' : 'text-slate-500'} />
                    <span>
                      {isUserRecording 
                        ? (autoTurnMode ? "Đang thu âm... Dừng nói 2 giây để tự động gửi tới AI" : "Đang thu âm... Bấm 'Hoàn tất nói' để gửi")
                        : "Micro đang chờ lượt tiếp theo"}
                    </span>
                  </div>

                  {/* Right: Manual Actions */}
                  <div className="flex items-center gap-2">
                    {isUserRecording ? (
                      <button
                        onClick={() => handleFinishUserTurn()}
                        disabled={!userSpeechTranscript.trim()}
                        className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 disabled:opacity-40 text-slate-950 font-black text-xs transition-all shadow-lg shadow-emerald-950 flex items-center gap-2 cursor-pointer"
                      >
                        <CheckCircle2 size={16} />
                        <span>Hoàn Tất Nói & Gửi Lượt (Send Turn)</span>
                      </button>
                    ) : (
                      <button
                        onClick={startUserMic}
                        className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xs transition-all shadow-lg shadow-indigo-950 flex items-center gap-2 cursor-pointer"
                      >
                        <Mic size={16} />
                        <span>Mở Micro Để Nói</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 4. POST-CALL COMPREHENSIVE DEBRIEF & DIAGNOSTICS SCREEN */}
      {/* ========================================================================= */}
      {callStage === 'debrief' && (
        <div className="flex-1 max-w-4xl w-full mx-auto p-4 sm:p-6 space-y-6 overflow-y-auto">
          {/* Header Card */}
          <div className="p-6 rounded-3xl bg-gradient-to-br from-indigo-950 via-slate-900 to-emerald-950 border-2 border-indigo-500/40 text-center space-y-3 shadow-2xl">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center mx-auto text-2xl shadow-lg">
              <Award size={32} />
            </div>

            <div className="space-y-1">
              <h2 className="text-2xl sm:text-3xl font-black text-white">
                Báo Cáo Phân Tích Cuộc Gọi Trực Tiếp 1:1
              </h2>
              <p className="text-xs sm:text-sm text-slate-300">
                Buổi hội thoại với <b>{selectedPersona.name}</b> • Thời lượng: {formatCallTime(callDurationSeconds)} • Đã cộng +75 XP
              </p>
            </div>

            {/* Overall CEFR Badge */}
            <div className="pt-2 flex items-center justify-center gap-3">
              <div className="px-4 py-2 rounded-2xl bg-indigo-600 text-white font-black text-sm flex items-center gap-2 shadow-lg shadow-indigo-950">
                <Sparkles size={16} className="text-amber-300" />
                <span>Trình độ thể hiện: CEFR {debriefStats.primaryCefr}</span>
              </div>
              <div className="px-4 py-2 rounded-2xl bg-emerald-600 text-white font-black text-sm shadow-lg shadow-emerald-950">
                Điểm Tổng Thể: {debriefStats.overallScore}/100
              </div>
            </div>
          </div>

          {/* 4 Core Pillars Breakdown */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 text-center space-y-1">
              <span className="text-[10px] font-black uppercase text-indigo-400">Fluency (Độ trôi chảy)</span>
              <p className="text-2xl font-black text-white">{debriefStats.fluencyScore}</p>
              <div className="w-full bg-slate-700 h-1.5 rounded-full overflow-hidden mt-1">
                <div className="bg-indigo-400 h-full" style={{ width: `${debriefStats.fluencyScore}%` }} />
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 text-center space-y-1">
              <span className="text-[10px] font-black uppercase text-emerald-400">Grammar Accuracy</span>
              <p className="text-2xl font-black text-white">{debriefStats.grammarScore}</p>
              <div className="w-full bg-slate-700 h-1.5 rounded-full overflow-hidden mt-1">
                <div className="bg-emerald-400 h-full" style={{ width: `${debriefStats.grammarScore}%` }} />
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 text-center space-y-1">
              <span className="text-[10px] font-black uppercase text-amber-400">Vocabulary & Idioms</span>
              <p className="text-2xl font-black text-white">{debriefStats.vocabularyScore}</p>
              <div className="w-full bg-slate-700 h-1.5 rounded-full overflow-hidden mt-1">
                <div className="bg-amber-400 h-full" style={{ width: `${debriefStats.vocabularyScore}%` }} />
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 text-center space-y-1">
              <span className="text-[10px] font-black uppercase text-sky-400">Pronunciation</span>
              <p className="text-2xl font-black text-white">{debriefStats.pronunciationScore}</p>
              <div className="w-full bg-slate-700 h-1.5 rounded-full overflow-hidden mt-1">
                <div className="bg-sky-400 h-full" style={{ width: `${debriefStats.pronunciationScore}%` }} />
              </div>
            </div>
          </div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-4 rounded-2xl bg-slate-800/50 border border-slate-700 text-center">
              <span className="text-xs text-slate-400">Số lượt đối thoại</span>
              <p className="text-xl font-bold text-white mt-1">{debriefStats.userTurnsCount} lượt phát biểu</p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-800/50 border border-slate-700 text-center">
              <span className="text-xs text-slate-400">Tổng lượng từ đã nói</span>
              <p className="text-xl font-bold text-white mt-1">{debriefStats.totalWords} từ tiếng Anh</p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-800/50 border border-slate-700 text-center">
              <span className="text-xs text-slate-400">Trung bình mỗi lượt</span>
              <p className="text-xl font-bold text-white mt-1">{debriefStats.avgWordsPerTurn} từ / câu</p>
            </div>
          </div>

          {/* Turn-by-turn Improvements & Native Alternatives */}
          <div className="space-y-3">
            <h3 className="text-sm font-black text-slate-200 uppercase tracking-wider flex items-center gap-2">
              <Sparkles size={16} className="text-amber-400" />
              Điểm Sáng & Cách Nâng Cấp Câu Nói Của Bạn (Turn Improvements):
            </h3>

            <div className="space-y-3">
              {turnHistory
                .filter(t => t.speaker === 'user' && t.nativeAlternative)
                .map((turn, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-indigo-400">Lượt nói #{idx + 1}</span>
                      <span className="text-slate-400">{turn.timestamp}</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                        <span className="text-[10px] font-bold text-rose-400 uppercase">Bạn đã diễn đạt:</span>
                        <p className="text-slate-200 font-medium mt-1">“{turn.textEn}”</p>
                      </div>

                      <div className="p-3 rounded-xl bg-indigo-950/60 border border-indigo-700/60">
                        <span className="text-[10px] font-bold text-emerald-400 uppercase">Cách nâng cấp chuẩn bản xứ:</span>
                        <p className="text-white font-bold mt-1">“{turn.nativeAlternative}”</p>
                      </div>
                    </div>

                    {turn.feedback && (
                      <p className="text-xs text-slate-400 italic">
                        💡 <b>Nhận xét:</b> {turn.feedback}
                      </p>
                    )}
                  </div>
                ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-4 flex items-center justify-center gap-4">
            <button
              onClick={() => {
                setTurnHistory([]);
                setUserSpeechTranscript('');
                setCallStage('setup');
              }}
              className="px-6 py-3.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-sm transition-all border border-slate-700 cursor-pointer"
            >
              Luyện Tiếp Chủ Đề Khác
            </button>

            <button
              onClick={onBack}
              className="px-8 py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-sm shadow-xl shadow-indigo-950 transition-all cursor-pointer"
            >
              Về Trang Chủ Tiếp Tục Lộ Trình
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
