import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Crown, Sparkles, X, CheckCircle2, ArrowRight, ShieldCheck, Flame } from 'lucide-react';

export interface VipPaywallModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenStore: () => void;
  featureTitle?: string;
  featureDesc?: string;
}

export const VipPaywallModal: React.FC<VipPaywallModalProps> = ({
  isOpen,
  onClose,
  onOpenStore,
  featureTitle = 'Tính Năng Độc Quyền VIP',
  featureDesc = 'Mở khóa toàn quyền truy cập các tính năng AI luyện thi chuyên sâu và đàm thoại 1:1 không giới hạn.'
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="bg-gradient-to-b from-slate-900 via-indigo-950 to-slate-900 border-2 border-amber-400/50 rounded-3xl p-6 sm:p-8 max-w-md w-full text-center shadow-2xl relative space-y-5 overflow-hidden"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white transition-all cursor-pointer"
        >
          <X size={20} />
        </button>

        {/* Ambient Top Glow */}
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-48 h-48 bg-amber-400/20 rounded-full blur-3xl pointer-events-none" />

        <div className="w-16 h-16 rounded-3xl bg-gradient-to-tr from-amber-400 to-yellow-300 text-slate-950 flex items-center justify-center mx-auto shadow-xl shadow-amber-400/30 transform -rotate-3">
          <Crown size={36} />
        </div>

        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 font-black text-[10px] border border-amber-500/40 uppercase tracking-wider">
            <Sparkles size={12} className="text-amber-400" />
            <span>Mở Khóa Giới Hạn Bản Quyền</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-white">{featureTitle}</h3>
          <p className="text-xs text-slate-300 leading-relaxed pt-1">
            {featureDesc}
          </p>
        </div>

        {/* Highlight Perks */}
        <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700/80 text-left space-y-2 text-xs">
          <div className="flex items-center gap-2 text-slate-200">
            <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
            <span>Đàm thoại Live 1:1 không giới hạn cùng 4 Giám khảo AI</span>
          </div>
          <div className="flex items-center gap-2 text-slate-200">
            <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
            <span>Chấm bài luận VSTEP Writing Task 1 & 2 chi tiết từng câu</span>
          </div>
          <div className="flex items-center gap-2 text-slate-200">
            <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
            <span>Tối ưu độ trễ âm thanh siêu tốc &lt;350ms</span>
          </div>
        </div>

        {/* Action Button */}
        <div className="space-y-2 pt-1">
          <button
            onClick={() => {
              onClose();
              onOpenStore();
            }}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-amber-400 via-yellow-400 to-emerald-400 text-slate-950 font-black text-sm shadow-xl shadow-amber-500/30 hover:scale-[1.02] active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Nâng Cấp Gói VIP Chỉ Từ 149.000đ</span>
            <ArrowRight size={18} />
          </button>
          <p className="text-[10px] text-slate-400">
            Ưu đãi giảm 50% chỉ áp dụng trong hôm nay • Hoàn tiền 100% trong 7 ngày
          </p>
        </div>
      </motion.div>
    </div>
  );
};
