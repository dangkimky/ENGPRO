import { LeaderboardEntry, RankTier } from '../types';

export const INITIAL_LEADERBOARD_ENTRIES: LeaderboardEntry[] = [
  {
    id: 'user_1',
    username: 'Trần Minh Hoàng',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=HoangB1',
    xp: 820,
    tier: 'Gold',
    streak: 18,
    equippedCardTitle: 'A blessing in disguise',
    rankDelta: 0
  },
  {
    id: 'user_2',
    username: 'Lê Thùy Dung (IELTS 7.5)',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=DungLe',
    xp: 760,
    tier: 'Gold',
    streak: 14,
    equippedCardTitle: 'A quantum leap',
    rankDelta: 1
  },
  {
    id: 'user_3',
    username: 'Nguyễn Văn Phúc',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=PhucNguyen',
    xp: 690,
    tier: 'Gold',
    streak: 21,
    equippedCardTitle: 'Break the ice',
    rankDelta: -1
  },
  {
    id: 'user_4',
    username: 'Phạm Quỳnh Anh',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=QuynhAnh',
    xp: 580,
    tier: 'Gold',
    streak: 9,
    equippedCardTitle: 'Hit the nail on the head',
    rankDelta: 2
  },
  {
    id: 'user_5',
    username: 'Đỗ Mạnh Cường',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=CuongDo',
    xp: 510,
    tier: 'Gold',
    streak: 11,
    equippedCardTitle: 'Bite the bullet',
    rankDelta: 0
  },
  {
    id: 'user_6',
    username: 'Vũ Thị Thanh Hà',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=HaVu',
    xp: 440,
    tier: 'Gold',
    streak: 7,
    equippedCardTitle: 'Call it a day',
    rankDelta: -1
  },
  {
    id: 'user_7',
    username: 'Bùi Gia Huy',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=HuyBui',
    xp: 380,
    tier: 'Gold',
    streak: 12,
    equippedCardTitle: 'Profound impact',
    rankDelta: 1
  },
  {
    id: 'user_8',
    username: 'Hoàng Kim Ngân',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=NganHoang',
    xp: 310,
    tier: 'Gold',
    streak: 5,
    equippedCardTitle: 'Burn the midnight oil',
    rankDelta: 0
  },
  {
    id: 'user_9',
    username: 'Đặng Tuấn Kiệt',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=KietDang',
    xp: 260,
    tier: 'Gold',
    streak: 4,
    equippedCardTitle: 'See eye to eye',
    rankDelta: -2
  },
  {
    id: 'user_10',
    username: 'Ngô Mai Phương',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=PhuongNgo',
    xp: 220,
    tier: 'Gold',
    streak: 6,
    equippedCardTitle: 'Play a vital role',
    rankDelta: 0
  },
  {
    id: 'user_11',
    username: 'Chu Đức Thắng',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=ThangChu',
    xp: 180,
    tier: 'Gold',
    streak: 3,
    equippedCardTitle: 'In the long run',
    rankDelta: 1
  },
  {
    id: 'user_12',
    username: 'Lương Bảo Trâm',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=TramLuong',
    xp: 130,
    tier: 'Gold',
    streak: 2,
    equippedCardTitle: 'Step by step',
    rankDelta: -1
  }
];

export const RANK_TIERS_CONFIG: Record<RankTier, {
  name: string;
  badge: string;
  minWeeklyXp: number;
  color: string;
  gradient: string;
  borderClass: string;
  promotionBonus: number;
}> = {
  Bronze: {
    name: 'Đồng Đoàn',
    badge: '🥉',
    minWeeklyXp: 0,
    color: 'text-amber-700',
    gradient: 'from-amber-700 to-amber-900',
    borderClass: 'border-amber-700/40',
    promotionBonus: 20
  },
  Silver: {
    name: 'Bạc Tinh Anh',
    badge: '🥈',
    minWeeklyXp: 150,
    color: 'text-slate-400',
    gradient: 'from-slate-400 to-slate-600',
    borderClass: 'border-slate-300',
    promotionBonus: 35
  },
  Gold: {
    name: 'Vàng Hoàng Gia',
    badge: '🥇',
    minWeeklyXp: 300,
    color: 'text-yellow-500',
    gradient: 'from-amber-400 to-yellow-500',
    borderClass: 'border-amber-400',
    promotionBonus: 50
  },
  Platinum: {
    name: 'Bạch Kim Chiến Tướng',
    badge: '💎',
    minWeeklyXp: 600,
    color: 'text-cyan-400',
    gradient: 'from-teal-400 to-cyan-500',
    borderClass: 'border-cyan-400',
    promotionBonus: 80
  },
  Diamond: {
    name: 'Kim Cương Huyền Thoại',
    badge: '👑',
    minWeeklyXp: 1000,
    color: 'text-purple-400',
    gradient: 'from-purple-500 to-indigo-600',
    borderClass: 'border-purple-400',
    promotionBonus: 120
  }
};
