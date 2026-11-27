import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Trophy, 
  Crown, 
  Flame, 
  ArrowLeft, 
  ChevronUp, 
  ChevronDown, 
  Sparkles, 
  ShieldAlert, 
  Zap, 
  Timer,
  Award,
  ArrowRight
} from 'lucide-react';
import { collection, doc, getDocs, limit, orderBy, query, setDoc } from 'firebase/firestore';
import { auth, db } from '../firebase';
import { LeaderboardEntry, RankTier, UserProgress } from '../types';
import { INITIAL_LEADERBOARD_ENTRIES, RANK_TIERS_CONFIG } from '../data/leaderboardData';
import { COLLECTIBLE_CARDS } from '../data/cardsData';
import { soundFx } from '../utils/soundFx';

interface DiamondRankLeagueProps {
  onBack: () => void;
  progress: UserProgress;
  username: string;
  onNavigateToStudy: () => void;
}

export const DiamondRankLeague: React.FC<DiamondRankLeagueProps> = ({
  onBack,
  progress,
  username,
  onNavigateToStudy
}) => {
  const currentTier: RankTier = progress.rankTier || 'Gold';
  const tierConfig = RANK_TIERS_CONFIG[currentTier];

  const userWeeklyXp = progress.weeklyLeagueXp || 420;
  const equippedCard = COLLECTIBLE_CARDS.find(c => c.id === progress.equippedCardId);
  const [liveRemoteEntries, setLiveRemoteEntries] = useState<LeaderboardEntry[]>([]);

  useEffect(() => {
    let active = true;
    const syncAndFetchCohort = async () => {
      try {
        if (auth.currentUser) {
          const myDoc = doc(db, 'leaderboard_weekly', auth.currentUser.uid);
          await setDoc(
            myDoc,
            {
              username: username || 'Học viên',
              xp: userWeeklyXp,
              tier: currentTier,
              streak: progress.streak || 1,
              equippedCardTitle: equippedCard?.title || '',
              updatedAt: Date.now()
            },
            { merge: true }
          );
        }

        const q = query(collection(db, 'leaderboard_weekly'), orderBy('xp', 'desc'), limit(20));
        const snap = await getDocs(q);
        if (!active) return;

        const fetched: LeaderboardEntry[] = [];
        snap.forEach(d => {
          if (auth.currentUser && d.id === auth.currentUser.uid) return;
          const data = d.data() as any;
          fetched.push({
            id: d.id,
            username: data.username || 'Học viên ẩn danh',
            avatarUrl: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(d.id)}`,
            xp: Number(data.xp || 0),
            tier: (data.tier as RankTier) || 'Gold',
            streak: Number(data.streak || 0),
            equippedCardTitle: data.equippedCardTitle || undefined,
            rankDelta: 0
          });
        });
        setLiveRemoteEntries(fetched);
      } catch {
        // Offline / Firestore rule fallback uses INITIAL_LEADERBOARD_ENTRIES cleanly
      }
    };

    syncAndFetchCohort();
    return () => {
      active = false;
    };
  }, [userWeeklyXp, currentTier, username]);

  // Construct current leaderboard with the current user inserted and dynamically sorted
  const currentUserEntry: LeaderboardEntry = {
    id: 'current_user',
    username: username || 'Bạn (Tôi)',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=CurrentUserHero',
    xp: userWeeklyXp,
    tier: currentTier,
    streak: progress.streak || 1,
    isCurrentUser: true,
    equippedCardTitle: equippedCard ? equippedCard.title : 'Chưa trang bị',
    rankDelta: 2
  };

  // Merge live Firestore users with baseline cohort peers so league always feels active
  const peerPool = [...liveRemoteEntries, ...INITIAL_LEADERBOARD_ENTRIES].slice(0, 14);
  const combinedEntries = [...peerPool, currentUserEntry].sort((a, b) => b.xp - a.xp);

  const currentUserRank = combinedEntries.findIndex(e => e.isCurrentUser) + 1;

  return (
    <div className="max-w-xl mx-auto px-4 py-3 min-h-[85vh] flex flex-col justify-between">
      <div>
        {/* Top Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <button
            onClick={() => { soundFx.playTap(); onBack(); }}
            className="p-2.5 rounded-2xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 transition-all flex items-center gap-1.5 active:scale-95"
          >
            <ArrowLeft size={18} />
            <span className="text-xs font-bold hidden xs:inline">Quay lại</span>
          </button>

          {/* League Tier Badge */}
          <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-2xl bg-gradient-to-r from-amber-400/20 to-yellow-300/30 border border-amber-300 text-amber-900 font-black text-xs shadow-sm">
            <span className="text-base">{tierConfig.badge}</span>
            <span>{tierConfig.name}</span>
          </div>
        </div>

        {/* League Banner Card */}
        <div className="my-3 p-4 rounded-3xl bg-gradient-to-br from-indigo-900 via-indigo-950 to-slate-900 text-white shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="flex items-start justify-between relative z-10">
            <div>
              <span className="text-[10px] font-black uppercase tracking-widest text-amber-300 bg-amber-400/20 px-2.5 py-0.5 rounded-full">
                Giải Đấu Tuần Này
              </span>
              <h2 className="text-xl font-black mt-1 flex items-center gap-2">
                <span>{tierConfig.badge} Bảng Đấu {tierConfig.name}</span>
              </h2>
              <p className="text-xs text-slate-300 mt-1">
                Top 3 thăng hạng lên giải đấu cao hơn và nhận +{tierConfig.promotionBonus} Ngọc Tinh Thể!
              </p>
            </div>

            <div className="text-right">
              <div className="flex items-center gap-1 text-[11px] text-amber-300 font-bold bg-white/10 px-2.5 py-1 rounded-xl">
                <Timer size={13} />
                <span>2 ngày 14h</span>
              </div>
            </div>
          </div>

          {/* Current User Standings Mini Banner */}
          <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <span className="text-slate-400 font-bold">Thứ hạng hiện tại:</span>
              <span className={`px-2.5 py-0.5 rounded-lg font-black text-sm ${
                currentUserRank <= 3 
                  ? 'bg-amber-400 text-slate-950 shadow-md shadow-amber-400/40' 
                  : 'bg-white/20 text-white'
              }`}>
                #{currentUserRank}
              </span>
              {currentUserRank <= 3 && (
                <span className="text-emerald-400 font-black text-[11px] flex items-center gap-0.5">
                  <Sparkles size={12} /> Vùng Thăng Hạng
                </span>
              )}
            </div>

            <div className="flex items-center gap-1 font-black text-amber-300">
              <Zap size={14} className="fill-amber-300" />
              <span>{userWeeklyXp} XP</span>
            </div>
          </div>
        </div>

        {/* Leaderboard Entries List */}
        <div className="space-y-2 max-h-[50vh] overflow-y-auto pr-1">
          {combinedEntries.map((entry, idx) => {
            const rank = idx + 1;
            const isPromotion = rank <= 3;
            const isDemotion = rank > 10;
            const isUser = entry.isCurrentUser;

            return (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.03 }}
                className={`p-3 rounded-2xl border transition-all flex items-center justify-between ${
                  isUser
                    ? 'bg-gradient-to-r from-indigo-50 to-purple-50 border-indigo-500 shadow-md ring-2 ring-indigo-400/50'
                    : isPromotion
                    ? 'bg-amber-50/40 border-amber-200'
                    : isDemotion
                    ? 'bg-rose-50/20 border-slate-200 opacity-80'
                    : 'bg-white border-slate-200'
                }`}
              >
                {/* Left side: Rank number & Avatar */}
                <div className="flex items-center gap-3">
                  <div className="w-7 text-center">
                    {rank === 1 ? (
                      <span className="text-xl">🥇</span>
                    ) : rank === 2 ? (
                      <span className="text-xl">🥈</span>
                    ) : rank === 3 ? (
                      <span className="text-xl">🥉</span>
                    ) : (
                      <span className={`font-black text-xs ${isDemotion ? 'text-rose-500' : 'text-slate-500'}`}>
                        #{rank}
                      </span>
                    )}
                  </div>

                  <img
                    src={entry.avatarUrl}
                    alt={entry.username}
                    className="w-10 h-10 rounded-2xl bg-slate-100 border border-slate-200 object-cover"
                  />

                  <div>
                    <div className="flex items-center gap-1.5">
                      <h4 className={`font-black text-xs leading-tight ${isUser ? 'text-indigo-900' : 'text-slate-800'}`}>
                        {entry.username}
                      </h4>
                      {isUser && (
                        <span className="px-1.5 py-0.2 rounded bg-indigo-600 text-white font-black text-[9px]">
                          BẠN
                        </span>
                      )}
                    </div>

                    {/* Sub info: Equipped Card or Streak */}
                    <div className="flex items-center gap-2 mt-0.5 text-[11px] text-slate-500">
                      <span className="flex items-center gap-0.5 text-orange-600 font-bold">
                        <Flame size={12} className="fill-orange-500" /> {entry.streak}d
                      </span>
                      {entry.equippedCardTitle && (
                        <span className="text-indigo-600 font-medium truncate max-w-[120px] xs:max-w-[160px]">
                          🎴 {entry.equippedCardTitle}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Right side: XP & Rank Delta */}
                <div className="text-right">
                  <div className="font-black text-xs text-slate-900 flex items-center justify-end gap-1">
                    <span>{entry.xp}</span>
                    <span className="text-[10px] text-slate-400 font-bold">XP</span>
                  </div>

                  {entry.rankDelta !== undefined && (
                    <div className="flex items-center justify-end text-[10px] font-bold mt-0.5">
                      {entry.rankDelta > 0 ? (
                        <span className="text-emerald-600 flex items-center">
                          <ChevronUp size={12} /> +{entry.rankDelta}
                        </span>
                      ) : entry.rankDelta < 0 ? (
                        <span className="text-rose-500 flex items-center">
                          <ChevronDown size={12} /> {entry.rankDelta}
                        </span>
                      ) : (
                        <span className="text-slate-400">-</span>
                      )}
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Bottom Floating CTA Button */}
      <div className="pt-3 border-t border-slate-100">
        <button
          onClick={() => { soundFx.playTap(); onNavigateToStudy(); }}
          className="w-full py-4 rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-700 hover:opacity-95 text-white font-black text-sm flex items-center justify-center gap-2 shadow-xl shadow-indigo-200 active:scale-95 transition-all"
        >
          <Zap size={18} className="fill-amber-400 text-amber-400" />
          <span>Cày Thêm XP Thăng Hạng Ngay</span>
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
};
