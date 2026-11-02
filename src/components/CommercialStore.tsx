import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Crown,
  Sparkles,
  CheckCircle2,
  X,
  Zap,
  ShieldCheck,
  CreditCard,
  QrCode,
  Flame,
  ArrowRight,
  Gift,
  Clock,
  Award,
  Star,
  Check,
  Copy,
  ExternalLink,
  ChevronRight
} from 'lucide-react';

export interface PricingPlan {
  id: 'monthly' | 'yearly' | 'lifetime';
  name: string;
  badge: string;
  originalPrice: string;
  price: string;
  priceNumber: number;
  period: string;
  dailyCost: string;
  popular?: boolean;
  features: string[];
  bonuses: string[];
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'monthly',
    name: 'Gói Pro Khởi Động (1 Tháng)',
    badge: 'Tăng Tốc Đột Phá',
    originalPrice: '299.000đ',
    price: '149.000đ',
    priceNumber: 149000,
    period: '/ tháng',
    dailyCost: '~5.000đ / ngày',
    features: [
      'Không giới hạn Phiên học 15 phút Spaced Repetition',
      '150 Phút đàm thoại giọng nói AI Live 1:1 thời gian thực',
      'Mở khóa Giám khảo AI Cambridge & Chuyên gia phỏng vấn',
      'Chấm bài luận VSTEP Writing Task 1 & 2 chi tiết từng câu',
      'Đồng bộ tiến độ học trên mọi thiết bị máy tính & điện thoại'
    ],
    bonuses: [
      'Tặng Ebook 500 Collocations VSTEP B2'
    ]
  },
  {
    id: 'yearly',
    name: 'Gói Pro Năm (12 Tháng) - Best Seller',
    badge: '🔥 BÁN CHẠY NHẤT (TIẾT KIỆM 45%)',
    popular: true,
    originalPrice: '1.788.000đ',
    price: '999.000đ',
    priceNumber: 999000,
    period: '/ năm',
    dailyCost: '~2.700đ / ngày (chỉ bằng nửa ly trà đá!)',
    features: [
      'Toàn bộ quyền lợi của gói Pro Tháng trong 365 ngày',
      'Không giới hạn thời lượng AI Live Speaking 1:1 Voice Call',
      'Toàn quyền truy cập 4 Giám khảo AI bản xứ VIP (Anh - Anh, Anh - Mỹ)',
      'Phòng thi thử VSTEP chuẩn format 4 kỹ năng có đồng hồ bấm giờ',
      'Báo cáo chẩn đoán điểm yếu cá nhân hóa bằng Radar Chart',
      'Ưu tiên kết nối máy chủ AI siêu tốc độ trễ <350ms'
    ],
    bonuses: [
      'Tặng Tuyển tập 20 Đề Thi Thử VSTEP C1 có lời giải chi tiết',
      'Tặng Khóa học 1000 Mẫu câu Phỏng vấn việc làm quốc tế',
      'Cam kết tăng ít nhất 1 bậc CEFR sau 60 ngày'
    ]
  },
  {
    id: 'lifetime',
    name: 'Gói Trọn Đời (Lifetime Master)',
    badge: 'ĐẦU TƯ 1 LẦN - DÙNG VĨNH VIỄN',
    originalPrice: '4.990.000đ',
    price: '1.490.000đ',
    priceNumber: 1490000,
    period: '/ vĩnh viễn',
    dailyCost: 'Sở hữu trọn đời không phát sinh thêm chi phí',
    features: [
      'Sở hữu vĩnh viễn toàn bộ tính năng và bài học hiện tại',
      'Tự động mở khóa MỌI tính năng và mô hình AI mới nâng cấp trong tương lai',
      'Hỗ trợ 1:1 giải đáp thắc mắc phương pháp học trực tiếp từ đội ngũ chuyên môn',
      'Huy hiệu VIP Vinh Danh Hoàng Kim trên bảng vàng thành tích',
      'Cung cấp chứng nhận hoàn thành lộ trình tiếng Anh bản ngữ'
    ],
    bonuses: [
      'Tặng Trọn Bộ Kho Sách Nói & Truyện Song Ngữ Độc Quyền VIP',
      'Tặng 5 Khiên đóng băng Streak vĩnh viễn bảo vệ chuỗi học'
    ]
  }
];

export interface CommercialStoreProps {
  onBack: () => void;
  onUpgradeSuccess: (plan: PricingPlan) => void;
  isVip?: boolean;
  userId?: string;
}

export const CommercialStore: React.FC<CommercialStoreProps> = ({
  onBack,
  onUpgradeSuccess,
  isVip = false,
  userId = 'STUDENT_99'
}) => {
  const [selectedPlan, setSelectedPlan] = useState<PricingPlan>(PRICING_PLANS[1]);
  const [isQrModalOpen, setIsQrModalOpen] = useState(false);
  const [copiedText, setCopiedText] = useState<string | null>(null);
  const [isActivating, setIsActivating] = useState(false);

  // Welcome Gift Box State
  const [giftBoxOpened, setGiftBoxOpened] = useState(false);

  // Flash Sale Timer (Counting down 12 hours)
  const [timeLeft, setTimeLeft] = useState<{ hours: number; minutes: number; seconds: number }>({
    hours: 11,
    minutes: 42,
    seconds: 19
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 12, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedText(label);
    setTimeout(() => setCopiedText(null), 2000);
  };

  // Simulate Instant VietQR Payment Activation
  const handleSimulatePaymentSuccess = () => {
    setIsActivating(true);
    setTimeout(() => {
      setIsActivating(false);
      setIsQrModalOpen(false);
      onUpgradeSuccess(selectedPlan);
    }, 1500);
  };

  // Format order code
  const orderCode = `ENGPRO_${userId.slice(-6).toUpperCase()}_${selectedPlan.id.toUpperCase()}`;

  // Standard VietQR Image Generator URL
  // Bank: MBBank (MB), Account: 0338899888, AccountName: CONG TY EDUTECH ENGPRO
  const vietQrImageUrl = `https://img.vietqr.io/image/MB-0338899888-compact2.png?amount=${selectedPlan.priceNumber}&addInfo=${encodeURIComponent(orderCode)}&accountName=CONG%20TY%20ENGPRO`;

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans p-4 sm:p-6 lg:p-8 space-y-8 max-w-6xl mx-auto">
      {/* Top Bar */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <button
          onClick={onBack}
          className="px-4 py-2 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs flex items-center gap-2 transition-all cursor-pointer"
        >
          <ChevronRight size={16} className="rotate-180" />
          <span>Về Trang Chủ</span>
        </button>

        <div className="flex items-center gap-3">
          {isVip ? (
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 font-black text-xs border border-amber-500/40">
              <Crown size={14} className="text-amber-400" />
              <span>Tài Khoản Đang Kích Hoạt VIP</span>
            </div>
          ) : (
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 font-black text-xs border border-rose-500/40 animate-pulse">
              <Flame size={14} className="text-rose-400" />
              <span>Ưu Đãi Giảm 50% Chỉ Trong Hôm Nay</span>
            </div>
          )}
        </div>
      </div>

      {/* FLASH SALE HERO BANNER */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-amber-500 via-rose-600 to-indigo-700 border-2 border-amber-400/50 shadow-2xl relative overflow-hidden text-white space-y-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-950/40 text-amber-300 font-black text-xs uppercase tracking-wider backdrop-blur-md">
              <Flame size={14} className="text-amber-400 animate-bounce" />
              <span>Flash Sale Độc Quyền Tân Thủ - Giảm 50% Toàn Bộ Gói</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
              Bứt Phá Giao Tiếp & Chinh Phục VSTEP B2/C1
            </h1>
            <p className="text-sm text-slate-100/90 max-w-xl leading-relaxed">
              Luyện nói 1:1 không giới hạn cùng Giám khảo AI bản xứ. Tiết kiệm 85% chi phí so với học trung tâm truyền thống.
            </p>
          </div>

          {/* Countdown Clock Box */}
          <div className="bg-slate-950/60 backdrop-blur-md p-4 rounded-2xl border border-white/20 text-center min-w-[220px] shadow-xl">
            <span className="text-[11px] font-black uppercase text-amber-300 flex items-center justify-center gap-1">
              <Clock size={13} /> Ưu Đãi Kết Thúc Sau:
            </span>
            <div className="flex items-center justify-center gap-2 mt-2 font-mono font-black text-2xl text-white">
              <div className="p-2 bg-slate-900 rounded-xl min-w-[44px]">
                {timeLeft.hours.toString().padStart(2, '0')}
              </div>
              <span>:</span>
              <div className="p-2 bg-slate-900 rounded-xl min-w-[44px]">
                {timeLeft.minutes.toString().padStart(2, '0')}
              </div>
              <span>:</span>
              <div className="p-2 bg-slate-900 rounded-xl min-w-[44px]">
                {timeLeft.seconds.toString().padStart(2, '0')}
              </div>
            </div>
            <p className="text-[10px] text-slate-300 mt-2 font-medium">
              🔥 Đã có <b>44 / 50 học viên</b> kích hoạt hôm nay
            </p>
          </div>
        </div>

        {/* Progress quota bar */}
        <div className="w-full bg-slate-950/50 h-2 rounded-full overflow-hidden mt-2">
          <div className="bg-amber-300 h-full rounded-full transition-all duration-1000" style={{ width: '88%' }} />
        </div>
      </div>

      {/* WELCOME GIFT BOX (FREE CLAIM FOR NEW USERS) */}
      {!giftBoxOpened && !isVip && (
        <div className="p-5 rounded-3xl bg-slate-800/80 border border-slate-700 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="w-14 h-14 rounded-2xl bg-amber-500/20 text-amber-400 border border-amber-500/40 flex items-center justify-center text-3xl shadow-lg">
              🎁
            </div>
            <div>
              <h3 className="text-base font-black text-white">Rương Quà Chào Mừng Thành Viên Mới</h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Nhận ngay <b>3 Ngày VIP Dùng Thử Miễn Phí</b> + 200 XP khi bắt đầu lộ trình hôm nay!
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              setGiftBoxOpened(true);
              onUpgradeSuccess(PRICING_PLANS[0]);
            }}
            className="px-6 py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 font-black text-xs shadow-lg shadow-amber-500/30 hover:scale-105 active:scale-95 transition-all cursor-pointer whitespace-nowrap"
          >
            Mở Rương Nhận Quà Ngay
          </button>
        </div>
      )}

      {/* PRICING CARDS GRID */}
      <div className="space-y-4">
        <div className="text-center space-y-1">
          <h2 className="text-2xl font-black text-white">Lựa Chọn Gói Học Bản Quyền Phù Hợp</h2>
          <p className="text-xs text-slate-400">
            Giá cả phải chăng • Thanh toán 1 chạm tự động qua VietQR • Kích hoạt tài khoản ngay tức thì
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-2">
          {PRICING_PLANS.map(plan => {
            const isSelected = selectedPlan.id === plan.id;
            return (
              <div
                key={plan.id}
                onClick={() => setSelectedPlan(plan)}
                className={`p-6 sm:p-8 rounded-3xl border-2 transition-all cursor-pointer relative flex flex-col justify-between ${
                  plan.popular
                    ? 'bg-gradient-to-b from-indigo-950/90 via-slate-900 to-slate-900 border-indigo-500 shadow-2xl shadow-indigo-950/80 ring-2 ring-indigo-500/40'
                    : 'bg-slate-800/60 border-slate-700/80 hover:border-slate-600 hover:bg-slate-800/90'
                }`}
              >
                {/* Popular Pill */}
                {plan.badge && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-rose-500 to-amber-500 text-white font-black text-[10px] tracking-wider shadow-lg">
                    {plan.badge}
                  </div>
                )}

                <div className="space-y-4">
                  <div className="space-y-1">
                    <h3 className="text-lg font-black text-white">{plan.name}</h3>
                    <div className="flex items-baseline gap-2 pt-2">
                      <span className="text-slate-500 line-through text-sm font-semibold">{plan.originalPrice}</span>
                      <span className="text-3xl sm:text-4xl font-black text-white tracking-tight">{plan.price}</span>
                      <span className="text-xs text-slate-400 font-medium">{plan.period}</span>
                    </div>
                    <p className="text-xs font-bold text-emerald-400 pt-0.5">{plan.dailyCost}</p>
                  </div>

                  {/* Feature Checklist */}
                  <div className="space-y-2.5 pt-2 border-t border-slate-700/60">
                    <span className="text-[11px] font-black uppercase text-indigo-400 tracking-wider">
                      Quyền lợi cao cấp:
                    </span>
                    {plan.features.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-300">
                        <CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{feat}</span>
                      </div>
                    ))}
                  </div>

                  {/* Bonus Gifts */}
                  {plan.bonuses.length > 0 && (
                    <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/30 space-y-1.5 text-xs text-amber-200">
                      <span className="text-[10px] font-black uppercase text-amber-300 flex items-center gap-1">
                        🎁 Quà tặng đi kèm miễn phí:
                      </span>
                      {plan.bonuses.map((b, idx) => (
                        <p key={idx} className="text-[11px] leading-snug font-medium">
                          • {b}
                        </p>
                      ))}
                    </div>
                  )}
                </div>

                <div className="pt-6">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedPlan(plan);
                      setIsQrModalOpen(true);
                    }}
                    className={`w-full py-4 rounded-2xl font-black text-sm flex items-center justify-center gap-2 shadow-xl transition-all cursor-pointer ${
                      plan.popular
                        ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 hover:opacity-95 shadow-emerald-950'
                        : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-950'
                    }`}
                  >
                    <Crown size={18} />
                    <span>Nâng Cấp Gói {plan.name.split('(')[0].trim()}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 100% SATISFACTION GUARANTEE BANNER */}
      <div className="p-6 rounded-3xl bg-slate-800/40 border border-slate-700 text-center space-y-2 max-w-3xl mx-auto">
        <ShieldCheck size={36} className="text-emerald-400 mx-auto" />
        <h4 className="text-base font-black text-white">Cam Kết Chất Lượng & Hoàn Tiền Trong 7 Ngày</h4>
        <p className="text-xs text-slate-400 leading-relaxed max-w-xl mx-auto">
          Nếu trong 7 ngày đầu tiên trải nghiệm bạn không hài lòng về bất kỳ tính năng nào, chúng tôi sẽ hoàn trả 100% học phí không cần lý do. Bạn không chịu bất kỳ rủi ro nào khi đăng ký!
        </p>
      </div>

      {/* ========================================================================= */}
      {/* VIETQR AUTOMATIC PAYMENT MODAL */}
      {/* ========================================================================= */}
      <AnimatePresence>
        {isQrModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-slate-900 border-2 border-indigo-500/50 rounded-3xl p-6 sm:p-8 max-w-md w-full text-center shadow-2xl relative space-y-4"
            >
              <button
                onClick={() => setIsQrModalOpen(false)}
                className="absolute top-4 right-4 p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white transition-all cursor-pointer"
              >
                <X size={20} />
              </button>

              <div className="space-y-1">
                <span className="text-[10px] font-black uppercase text-emerald-400 px-3 py-1 rounded-full bg-emerald-950 border border-emerald-500/40">
                  Thanh Toán Tự Động VietQR 24/7
                </span>
                <h3 className="text-xl font-black text-white pt-1">
                  Quét Mã QR Để Mở Khóa Gói VIP
                </h3>
                <p className="text-xs text-slate-400">
                  {selectedPlan.name} • Số tiền: <b className="text-emerald-400 text-sm">{selectedPlan.price}</b>
                </p>
              </div>

              {/* VietQR Dynamic Code Image */}
              <div className="bg-white p-3 rounded-2xl max-w-[240px] mx-auto shadow-2xl border-4 border-indigo-500/40">
                <img
                  src={vietQrImageUrl}
                  alt="VietQR Code"
                  className="w-full h-auto rounded-xl"
                />
              </div>

              {/* Banking Transfer Details */}
              <div className="p-3.5 bg-slate-800 rounded-2xl border border-slate-700 text-left space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Ngân hàng:</span>
                  <span className="font-bold text-white">MBBank (Quân Đội)</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Số tài khoản:</span>
                  <div className="flex items-center gap-1.5">
                    <span className="font-mono font-bold text-emerald-400">0338899888</span>
                    <button
                      onClick={() => handleCopy('0338899888', 'stk')}
                      className="p-1 rounded-lg bg-slate-700 hover:bg-slate-600 text-slate-300"
                    >
                      <Copy size={13} />
                    </button>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Nội dung CK:</span>
                  <div className="flex items-center gap-1.5">
                    <span className="font-mono font-bold text-amber-300">{orderCode}</span>
                    <button
                      onClick={() => handleCopy(orderCode, 'nd')}
                      className="p-1 rounded-lg bg-slate-700 hover:bg-slate-600 text-slate-300"
                    >
                      <Copy size={13} />
                    </button>
                  </div>
                </div>
              </div>

              {copiedText && (
                <p className="text-[11px] font-bold text-emerald-400 animate-bounce">
                  ✓ Đã sao chép vào bộ nhớ đệm!
                </p>
              )}

              {/* Instant Test Activation Button */}
              <div className="space-y-2 pt-1">
                <button
                  onClick={handleSimulatePaymentSuccess}
                  disabled={isActivating}
                  className="w-full py-3.5 rounded-2xl font-black text-xs text-slate-950 bg-gradient-to-r from-emerald-400 to-teal-400 hover:opacity-95 transition-all shadow-xl shadow-emerald-950 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Zap size={16} />
                  <span>{isActivating ? 'Đang xác thực giao dịch qua Webhook...' : '⚡ Xác Thực & Kích Hoạt Tức Thì (Test Mode)'}</span>
                </button>
                <p className="text-[10px] text-slate-500 italic">
                  *Hệ thống tự động kích hoạt tài khoản trong vòng &lt;3 giây sau khi nhận được thông báo biến động số dư.
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
