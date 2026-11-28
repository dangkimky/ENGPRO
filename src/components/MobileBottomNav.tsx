import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home, 
  Flame, 
  Trophy, 
  Gift, 
  Zap, 
  Menu, 
  X, 
  PhoneCall, 
  BookOpen, 
  PenTool, 
  Headphones, 
  Target, 
  Crown, 
  Library, 
  Settings, 
  User as UserIcon, 
  Bot, 
  Sparkles,
  AlertCircle,
  Mic,
  GraduationCap,
  ShieldCheck,
  Calendar,
  FileCheck2
} from 'lucide-react';
import { LearningTrack } from '../types';
import { soundFx } from '../utils/soundFx';

export type AppView = 
  | 'home' 
  | 'topic' 
  | 'game' 
  | 'library' 
  | 'daily_review'
  | 'profile' 
  | 'review' 
  | 'auth' 
  | 'settings' 
  | 'vstep_exam' 
  | 'ai_chat' 
  | 'writing_lab' 
  | 'dictation' 
  | 'speaking_lab' 
  | 'daily_session' 
  | 'weakness_notebook' 
  | 'placement_test' 
  | 'active_vocab' 
  | 'stories_reader' 
  | 'neuro_hub' 
  | 'live_speaking_1on1' 
  | 'commercial_store'
  | 'swipe_vocab'
  | 'cards_gacha'
  | 'leaderboard'
  | 'toeic_part_trainer'
  | 'toeic_exam'
  | 'toeic_diagnostic'
  | 'toeic_readiness'
  | 'toeic_planner';

interface MobileBottomNavProps {
  currentView: AppView;
  onSelectView: (view: AppView) => void;
  activeTrack?: LearningTrack;
  gemsCount?: number;
  streakCount?: number;
  hasFreeSpin?: boolean;
  isVip?: boolean;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  currentView,
  onSelectView,
  activeTrack = 'toeic',
  gemsCount = 0,
  streakCount = 0,
  hasFreeSpin = false,
  isVip = false
}) => {
  const [isMoreMenuOpen, setIsMoreMenuOpen] = useState(false);

  const handleNavClick = (view: AppView) => {
    soundFx.playTap(0.3);
    onSelectView(view);
    setIsMoreMenuOpen(false);
  };

  const navItems: { id: AppView; label: string; icon: React.ReactNode; badge?: string }[] =
    activeTrack === 'toeic'
      ? [
          { id: 'home', label: 'Lộ Trình', icon: <Home size={20} /> },
          { id: 'toeic_part_trainer', label: 'Luyện Part', icon: <Zap size={20} className="fill-amber-400 text-amber-500" />, badge: 'L&R' },
          { id: 'toeic_exam', label: 'Thi Thử', icon: <FileCheck2 size={20} className="text-indigo-500" /> },
          { id: 'toeic_readiness', label: 'Đầu Ra', icon: <ShieldCheck size={20} className="text-emerald-500" /> },
          { id: 'leaderboard', label: 'Đấu Hạng', icon: <Trophy size={20} className="text-yellow-500" /> }
        ]
      : [
          { id: 'home', label: 'Trang Chủ', icon: <Home size={20} /> },
          { id: 'swipe_vocab', label: 'Lướt Thẻ', icon: <Zap size={20} className="fill-amber-400" />, badge: 'HOT' },
          { id: 'daily_session', label: '15\' Coach', icon: <Flame size={20} className="fill-orange-500 text-orange-500" /> },
          { id: 'leaderboard', label: 'Đấu Hạng', icon: <Trophy size={20} className="text-yellow-500" /> },
          { id: 'cards_gacha', label: 'Rương Báu', icon: <Gift size={20} className="text-purple-500" />, badge: gemsCount >= 30 ? '!' : undefined }
        ];

  const allFeatures: { category: string; items: { id: AppView; label: string; icon: React.ReactNode; tag?: string }[] }[] = [
    {
      category: 'Hệ TOEIC Listening & Reading (0 → 990)',
      items: [
        { id: 'toeic_part_trainer', label: 'Luyện Part 1–7 & Part 5 Sniper 15s', icon: <Zap size={18} className="text-amber-500" />, tag: 'L&R' },
        { id: 'toeic_exam', label: 'Phòng Thi Thử TOEIC CBT (10–990)', icon: <FileCheck2 size={18} className="text-indigo-600" />, tag: 'ETS' },
        { id: 'toeic_diagnostic', label: 'Đo Trình Độ TOEIC Thích Ứng 15\'', icon: <Target size={18} className="text-emerald-500" /> },
        { id: 'toeic_readiness', label: 'Cổng Kiểm Định Chuẩn Đầu Ra (4 Gates)', icon: <ShieldCheck size={18} className="text-emerald-600" />, tag: 'Cam kết' },
        { id: 'toeic_planner', label: 'Kế Hoạch Học & Lịch Trình 30/60/90 Ngày', icon: <Calendar size={18} className="text-purple-600" /> }
      ]
    },
    {
      category: 'Lộ Trình Nền Tảng & Từ Vựng',
      items: [
        { id: 'swipe_vocab', label: 'TikTok Lướt Thẻ Não Bộ 5s (TOEIC + Cốt lõi)', icon: <Zap size={18} className="text-amber-500" />, tag: 'Dopamine' },
        { id: 'daily_session', label: 'Phiên học 15 phút Daily Coach', icon: <Flame size={18} className="text-orange-500" /> },
        { id: 'placement_test', label: 'Placement Test CEFR & Radar Chart', icon: <Target size={18} className="text-emerald-500" /> },
        { id: 'active_vocab', label: 'Thử Thách Từ Vựng Chủ Động', icon: <Sparkles size={18} className="text-purple-500" /> }
      ]
    },
    {
      category: 'Hệ VSTEP & Giao Tiếp AI',
      items: [
        { id: 'vstep_exam', label: 'Thi Thử VSTEP CBT Chuẩn Bộ GD&ĐT', icon: <GraduationCap size={18} className="text-amber-500" /> },
        { id: 'live_speaking_1on1', label: 'Gọi Thoại 1:1 Giám Khảo AI', icon: <PhoneCall size={18} className="text-rose-500" />, tag: 'Live Call' },
        { id: 'speaking_lab', label: 'Phòng Luyện Nói VSTEP AI', icon: <Mic size={18} className="text-rose-400" /> },
        { id: 'writing_lab', label: 'Xưởng Luyện Viết VSTEP AI', icon: <PenTool size={18} className="text-blue-500" /> },
        { id: 'dictation', label: 'Chép Chính Tả (Dictation Lab)', icon: <Headphones size={18} className="text-cyan-500" /> },
        { id: 'ai_chat', label: 'Giao Tiếp Nhập Vai AI Chat', icon: <Bot size={18} className="text-indigo-500" /> }
      ]
    },
    {
      category: 'Não Bộ, Thẻ Bài & Trò Chơi',
      items: [
        { id: 'leaderboard', label: 'Bảng Đấu Hạng Kim Cương', icon: <Trophy size={18} className="text-yellow-500" />, tag: 'Tuần' },
        { id: 'cards_gacha', label: 'Rương Báu & Bộ Thẻ Bài SSR', icon: <Gift size={18} className="text-purple-500" /> },
        { id: 'neuro_hub', label: 'Đấu Trường Phản Xạ 60s & Pomodoro', icon: <Zap size={18} className="text-amber-400" /> },
        { id: 'stories_reader', label: 'Thư Viện Truyện Song Ngữ', icon: <BookOpen size={18} className="text-indigo-500" /> },
        { id: 'weakness_notebook', label: 'Sổ Tay Bẫy TOEIC & Điểm Yếu', icon: <AlertCircle size={18} className="text-rose-500" /> }
      ]
    },
    {
      category: 'Cá Nhân & Cửa Hàng',
      items: [
        { id: 'daily_review', label: 'Ôn Từ Hằng Ngày (Gần đây + Dễ quên)', icon: <Flame size={18} className="text-orange-500" />, tag: 'SRS' },
        { id: 'library', label: 'Thư Viện Từ Vựng Hợp Nhất', icon: <Library size={18} className="text-indigo-600" /> },
        { id: 'commercial_store', label: 'Cửa Hàng Nâng Cấp VIP VietQR', icon: <Crown size={18} className="text-amber-500" />, tag: isVip ? 'VIP Active' : '-50%' },
        { id: 'profile', label: 'Hồ Sơ Năng Lực & Danh Hiệu', icon: <UserIcon size={18} className="text-slate-600" /> },
        { id: 'settings', label: 'Cài Đặt Hệ Thống', icon: <Settings size={18} className="text-slate-600" /> }
      ]
    }
  ];

  return (
    <>
      {/* ================= FIXED MOBILE BOTTOM NAVIGATION BAR ================= */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-xl border-t border-slate-200/90 shadow-2xl safe-area-pb">
        <div className="max-w-lg mx-auto px-2 flex items-center justify-around h-16">
          {navItems.map(item => {
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`relative flex flex-col items-center justify-center py-1 px-2.5 rounded-2xl transition-all cursor-pointer select-none active:scale-95 ${
                  isActive ? 'text-indigo-600 font-black' : 'text-slate-400 hover:text-slate-600 font-bold'
                }`}
              >
                {/* Active Indicator Background */}
                {isActive && (
                  <motion.div
                    layoutId="activeBottomTabIndicator"
                    className="absolute -top-1.5 w-8 h-1 bg-indigo-600 rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}

                <div className="relative">
                  {item.icon}
                  {item.badge && (
                    <span className="absolute -top-1.5 -right-2.5 px-1 py-0.2 bg-rose-500 text-white text-[9px] font-black rounded-full shadow-sm animate-pulse">
                      {item.badge}
                    </span>
                  )}
                </div>

                <span className="text-[10px] mt-0.5 tracking-tight">{item.label}</span>
              </button>
            );
          })}

          {/* More Menu Drawer Button */}
          <button
            onClick={() => { soundFx.playTap(0.3); setIsMoreMenuOpen(prev => !prev); }}
            className={`relative flex flex-col items-center justify-center py-1 px-2.5 rounded-2xl transition-all cursor-pointer select-none active:scale-95 ${
              isMoreMenuOpen ? 'text-indigo-600 font-black' : 'text-slate-400 hover:text-slate-600 font-bold'
            }`}
          >
            <Menu size={20} />
            <span className="text-[10px] mt-0.5 tracking-tight">Tất Cả</span>
          </button>
        </div>
      </nav>

      {/* ================= MOBILE BOTTOM SHEET (ALL FEATURES DRAWER) ================= */}
      <AnimatePresence>
        {isMoreMenuOpen && (
          <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex flex-col justify-end">
            {/* Backdrop click to close */}
            <div 
              className="flex-1 cursor-pointer" 
              onClick={() => setIsMoreMenuOpen(false)} 
            />

            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              className="bg-white rounded-t-3xl max-h-[82vh] overflow-y-auto p-5 shadow-2xl space-y-4 border-t border-slate-200"
            >
              {/* Handle Bar & Close */}
              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold">
                    <Sparkles size={16} />
                  </div>
                  <div>
                    <h3 className="font-black text-slate-900 text-sm">Kho Tính Năng Toàn Diện</h3>
                    <p className="text-[11px] text-slate-500">TOEIC L&R (0–990) • VSTEP B1–C1 • Dopamine Arena</p>
                  </div>
                </div>

                <button
                  onClick={() => setIsMoreMenuOpen(false)}
                  className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 active:scale-95"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Categorized List */}
              <div className="space-y-4">
                {allFeatures.map(group => (
                  <div key={group.category} className="space-y-1.5">
                    <h4 className="text-[11px] font-black uppercase tracking-wider text-slate-400 px-1">
                      {group.category}
                    </h4>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                      {group.items.map(item => {
                        const isCurrent = currentView === item.id;
                        return (
                          <button
                            key={item.id}
                            onClick={() => handleNavClick(item.id)}
                            className={`w-full p-3 rounded-2xl border text-left flex items-center justify-between transition-all active:scale-[0.98] ${
                              isCurrent
                                ? 'bg-indigo-50 border-indigo-500/60 shadow-sm'
                                : 'bg-slate-50/70 border-slate-200/70 hover:bg-slate-100'
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-xl bg-white shadow-sm flex items-center justify-center flex-shrink-0">
                                {item.icon}
                              </div>
                              <span className={`text-xs font-bold ${isCurrent ? 'text-indigo-900' : 'text-slate-800'}`}>
                                {item.label}
                              </span>
                            </div>

                            {item.tag && (
                              <span className="px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-800 text-[10px] font-black">
                                {item.tag}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
