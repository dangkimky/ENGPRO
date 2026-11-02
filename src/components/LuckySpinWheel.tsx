import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  RotateCcw,
  Sparkles,
  Award,
  Zap,
  Shield,
  Tag,
  Gift,
  CheckCircle2,
  X,
  Volume2,
  Clock,
  Crown
} from 'lucide-react';

export interface SpinPrize {
  id: string;
  name: string;
  shortLabel: string;
  description: string;
  icon: string;
  color: string;
  textColor: string;
  type: 'xp' | 'vip_trial' | 'streak_freeze' | 'discount' | 'live_speaking_ticket' | 'vstep_ticket';
  amount?: number;
}

export const SPIN_PRIZES: SpinPrize[] = [
  {
    id: 'vip_1d',
    name: '1 Ngày Trải Nghiệm VIP Vô Hạn',
    shortLabel: '1 Ngày VIP',
    description: 'Mở khóa toàn bộ 4 Giám Khảo AI Live 1:1 và bài thi thử VSTEP trong 24 giờ!',
    icon: '👑',
    color: '#8b5cf6', // Violet
    textColor: '#ffffff',
    type: 'vip_trial',
    amount: 1
  },
  {
    id: 'xp_200',
    name: '+200 Điểm Năng Lượng (XP)',
    shortLabel: '+200 XP',
    description: 'Cộng ngay 200 XP vào hồ sơ học viên, tăng tốc thăng hạng bảng vàng!',
    icon: '⚡',
    color: '#f59e0b', // Amber
    textColor: '#ffffff',
    type: 'xp',
    amount: 200
  },
  {
    id: 'freeze_1',
    name: 'Khiên Đóng Băng Chuỗi Streak',
    shortLabel: 'Khiên Streak',
    description: 'Bảo vệ chuỗi ngày học của bạn không bị đứt đoạn kể cả khi bận rộn quên vào học!',
    icon: '🛡️',
    color: '#06b6d4', // Cyan
    textColor: '#ffffff',
    type: 'streak_freeze',
    amount: 1
  },
  {
    id: 'discount_70',
    name: 'Voucher Giảm 70% Gói VIP Trọn Đời',
    shortLabel: 'Giảm 70%',
    description: 'Voucher độc quyền giảm ngay 70% khi nâng cấp gói Bản Quyền ENGPRO!',
    icon: '💎',
    color: '#ec4899', // Pink
    textColor: '#ffffff',
    type: 'discount',
    amount: 70
  },
  {
    id: 'live_call',
    name: '1 Vé Đàm Thoại 1:1 Với Dr. Sarah',
    shortLabel: 'Vé Live 1:1',
    description: 'Trò chuyện giọng nói thời gian thực với Giám khảo Cambridge Examiner!',
    icon: '🎙️',
    color: '#10b981', // Emerald
    textColor: '#ffffff',
    type: 'live_speaking_ticket',
    amount: 1
  },
  {
    id: 'xp_500',
    name: '+500 XP Siêu Cấp Hào Quang',
    shortLabel: '+500 XP',
    description: 'Phần thưởng XP khổng lồ giúp bạn dẫn đầu bảng xếp hạng tuần!',
    icon: '🌟',
    color: '#6366f1', // Indigo
    textColor: '#ffffff',
    type: 'xp',
    amount: 500
  },
  {
    id: 'vstep_ticket',
    name: 'Vé Thi Thử VSTEP Mock C1',
    shortLabel: 'Vé Thi VSTEP',
    description: 'Mở khóa 1 lượt chấm điểm chi tiết 4 kỹ năng VSTEP kèm báo cáo giải thích!',
    icon: '🎟️',
    color: '#3b82f6', // Blue
    textColor: '#ffffff',
    type: 'vstep_ticket',
    amount: 1
  },
  {
    id: 'xp_100',
    name: '+100 Điểm Năng Lượng (XP)',
    shortLabel: '+100 XP',
    description: 'Cộng thêm 100 XP khích lệ nỗ lực học tập kiên trì mỗi ngày!',
    icon: '🔥',
    color: '#f97316', // Orange
    textColor: '#ffffff',
    type: 'xp',
    amount: 100
  }
];

export interface LuckySpinWheelProps {
  isOpen: boolean;
  onClose: () => void;
  onClaimPrize: (prize: SpinPrize) => void;
  lastSpinTimestamp?: number;
  freeSpinsAvailable?: number;
}

export const LuckySpinWheel: React.FC<LuckySpinWheelProps> = ({
  isOpen,
  onClose,
  onClaimPrize,
  lastSpinTimestamp = 0,
  freeSpinsAvailable = 1
}) => {
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [wonPrize, setWonPrize] = useState<SpinPrize | null>(null);
  const [countdownText, setCountdownText] = useState<string>('');
  const [canSpin, setCanSpin] = useState<boolean>(true);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Check 24h daily cooldown
  useEffect(() => {
    const checkCooldown = () => {
      const now = Date.now();
      const oneDayMs = 24 * 60 * 60 * 1000;
      const elapsed = now - (lastSpinTimestamp || 0);

      if (freeSpinsAvailable > 0 || elapsed >= oneDayMs) {
        setCanSpin(true);
        setCountdownText('Bạn có 1 lượt quay miễn phí hôm nay!');
      } else {
        setCanSpin(false);
        const remaining = oneDayMs - elapsed;
        const hours = Math.floor(remaining / (1000 * 60 * 60));
        const minutes = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((remaining % (1000 * 60)) / 1000);
        setCountdownText(`Lượt quay miễn phí tiếp theo sau: ${hours}h ${minutes}m ${seconds}s`);
      }
    };

    checkCooldown();
    const interval = setInterval(checkCooldown, 1000);
    return () => clearInterval(interval);
  }, [lastSpinTimestamp, freeSpinsAvailable]);

  // Audio synthesizer for spinning ticks
  const playTickSound = () => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(600, ctx.currentTime);
      gain.gain.setValueAtTime(0.06, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.05);
    } catch {}
  };

  const playWinSound = () => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const now = ctx.currentTime;
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.1, now + idx * 0.09);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.09 + 0.25);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.09);
        osc.stop(now + idx * 0.09 + 0.25);
      });
    } catch {}
  };

  // Trigger Confetti Canvas
  const triggerConfetti = () => {
    const canvas = canvasRef.current;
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
      size: number;
      color: string;
      rotation: number;
      vrot: number;
      alpha: number;
    }[] = [];

    const colors = ['#f59e0b', '#ec4899', '#8b5cf6', '#10b981', '#3b82f6', '#f43f5e'];
    for (let i = 0; i < 90; i++) {
      particles.push({
        x: canvas.width / 2,
        y: canvas.height / 2,
        vx: (Math.random() - 0.5) * 14,
        vy: (Math.random() - 0.7) * 14,
        size: Math.random() * 8 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 360,
        vrot: (Math.random() - 0.5) * 12,
        alpha: 1
      });
    }

    let animId: number;
    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.35;
        p.rotation += p.vrot;
        p.alpha -= 0.01;
        if (p.alpha > 0) {
          alive = true;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate((p.rotation * Math.PI) / 180);
          ctx.fillStyle = p.color;
          ctx.globalAlpha = Math.max(0, p.alpha);
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.8);
          ctx.restore();
        }
      });
      if (alive) animId = requestAnimationFrame(render);
    };
    render();
  };

  // Perform Spin
  const handleSpin = () => {
    if (isSpinning || !canSpin) return;
    setIsSpinning(true);
    setWonPrize(null);

    // Pick random prize index (0 to 7)
    const prizeIndex = Math.floor(Math.random() * SPIN_PRIZES.length);
    const sliceAngle = 360 / SPIN_PRIZES.length; // 45 degrees

    // Target angle points to top arrow (which is at 270 degrees or top 0)
    // Extra rotations: 5 full turns (1800 deg) + offset to slice center
    const extraTurns = 360 * 6; // 2160 deg
    // Wheel rotates clockwise, so prize position is calculated:
    const targetAngle = extraTurns + (360 - (prizeIndex * sliceAngle + sliceAngle / 2));

    const startTime = Date.now();
    const duration = 4500; // 4.5 seconds

    // Play tick sounds as it spins
    let lastTickAngle = 0;
    const tickInterval = setInterval(() => {
      playTickSound();
    }, 140);

    setRotation(prev => prev + targetAngle);

    setTimeout(() => {
      clearInterval(tickInterval);
      setIsSpinning(false);
      const selected = SPIN_PRIZES[prizeIndex];
      setWonPrize(selected);
      playWinSound();
      triggerConfetti();
      onClaimPrize(selected);
    }, duration);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-50" />

      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="bg-gradient-to-b from-slate-900 via-indigo-950 to-slate-900 border-2 border-indigo-500/40 rounded-3xl p-6 sm:p-8 max-w-lg w-full text-center shadow-2xl relative overflow-hidden"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white transition-all cursor-pointer z-20"
        >
          <X size={20} />
        </button>

        {/* Ambient glow */}
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />

        {/* Title */}
        <div className="space-y-1 relative z-10 mb-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 font-black text-xs border border-amber-500/30 uppercase tracking-wider">
            <Sparkles size={14} className="text-amber-400" />
            <span>Sự Kiện Vòng Quay May Mắn Mỗi Ngày</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            Vòng Quay Thần Kỳ ENGPRO
          </h2>
          <p className="text-xs text-slate-400">
            {countdownText}
          </p>
        </div>

        {/* Wheel Stage */}
        <div className="relative w-72 h-72 sm:w-80 sm:h-80 mx-auto my-4 flex items-center justify-center">
          {/* Top Marker Arrow */}
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-30 filter drop-shadow-md">
            <div className="w-0 h-0 border-l-[12px] border-l-transparent border-r-[12px] border-r-transparent border-t-[22px] border-t-amber-400 animate-bounce" />
          </div>

          {/* Rotating SVG Wheel */}
          <div
            className="w-full h-full rounded-full border-4 border-amber-400 shadow-2xl overflow-hidden relative"
            style={{
              transform: `rotate(${rotation}deg)`,
              transition: isSpinning ? 'transform 4.5s cubic-bezier(0.15, 0.9, 0.2, 1)' : 'none'
            }}
          >
            <svg viewBox="0 0 100 100" className="w-full h-full">
              {SPIN_PRIZES.map((prize, idx) => {
                const total = SPIN_PRIZES.length;
                const angle = 360 / total;
                const startAngle = idx * angle;
                const endAngle = startAngle + angle;

                // Arc coordinates
                const x1 = 50 + 50 * Math.cos((Math.PI * (startAngle - 90)) / 180);
                const y1 = 50 + 50 * Math.sin((Math.PI * (startAngle - 90)) / 180);
                const x2 = 50 + 50 * Math.cos((Math.PI * (endAngle - 90)) / 180);
                const y2 = 50 + 50 * Math.sin((Math.PI * (endAngle - 90)) / 180);

                const d = `M 50 50 L ${x1} ${y1} A 50 50 0 0 1 ${x2} ${y2} Z`;
                const textAngle = startAngle + angle / 2;

                return (
                  <g key={prize.id}>
                    <path d={d} fill={prize.color} stroke="#1e1b4b" strokeWidth="0.8" />
                    <g transform={`rotate(${textAngle} 50 50)`}>
                      <text
                        x="50"
                        y="18"
                        fill={prize.textColor}
                        fontSize="4"
                        fontWeight="900"
                        textAnchor="middle"
                        dominantBaseline="middle"
                        transform="rotate(-90 50 18)"
                      >
                        {prize.icon} {prize.shortLabel}
                      </text>
                    </g>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Center Spin Button Hub */}
          <button
            onClick={handleSpin}
            disabled={isSpinning || !canSpin}
            className={`absolute z-20 w-18 h-18 sm:w-20 sm:h-20 rounded-full border-4 border-white font-black text-xs sm:text-sm uppercase flex flex-col items-center justify-center shadow-2xl transition-all cursor-pointer ${
              canSpin && !isSpinning
                ? 'bg-gradient-to-tr from-amber-500 to-yellow-400 text-slate-950 hover:scale-105 active:scale-95 shadow-amber-500/50'
                : 'bg-slate-700 text-slate-400 cursor-not-allowed opacity-80'
            }`}
          >
            <Sparkles size={16} className={isSpinning ? 'animate-spin' : ''} />
            <span>{isSpinning ? 'Quay...' : 'QUAY'}</span>
          </button>
        </div>

        {/* Won Prize Notification Dialog */}
        <AnimatePresence>
          {wonPrize && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="mt-3 p-4 rounded-2xl bg-gradient-to-r from-emerald-950/80 to-indigo-950/80 border-2 border-emerald-400 text-left space-y-2 shadow-xl"
            >
              <div className="flex items-center gap-2">
                <span className="text-3xl">{wonPrize.icon}</span>
                <div>
                  <span className="text-[10px] font-black uppercase text-emerald-400">
                    🎉 Chúc Mừng Bạn Đã Trúng Thưởng!
                  </span>
                  <h4 className="text-base font-black text-white">{wonPrize.name}</h4>
                </div>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {wonPrize.description}
              </p>
              <button
                onClick={onClose}
                className="w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-black text-xs shadow-lg transition-all cursor-pointer"
              >
                Nhận Phần Thưởng & Tiếp Tục Học
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom Rules / Re-spin info */}
        {!wonPrize && (
          <div className="pt-2 text-[11px] text-slate-400 flex items-center justify-center gap-2">
            <Gift size={14} className="text-amber-400" />
            <span>Hoàn thành 1 Phiên học 15' mỗi ngày để nhận thêm 1 lượt quay miễn phí!</span>
          </div>
        )}
      </motion.div>
    </div>
  );
};
