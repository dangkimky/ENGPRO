import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  Crown, 
  ArrowLeft, 
  Volume2, 
  Check, 
  Gift, 
  Shield, 
  Flame, 
  Zap, 
  Gem,
  ExternalLink,
  Layers,
  ChevronRight,
  Info
} from 'lucide-react';
import { CollectibleCard, CardRarity, UserProgress } from '../types';
import { COLLECTIBLE_CARDS, GACHA_CHEST_COST } from '../data/cardsData';
import { soundFx } from '../utils/soundFx';

interface GachaChestCollectionProps {
  onBack: () => void;
  progress: UserProgress;
  onUpdateProgress: (newProgress: Partial<UserProgress>) => void;
}

export const GachaChestCollection: React.FC<GachaChestCollectionProps> = ({
  onBack,
  progress,
  onUpdateProgress
}) => {
  const [activeTab, setActiveTab] = useState<'chest' | 'collection'>('chest');
  const [selectedRarityFilter, setSelectedRarityFilter] = useState<'ALL' | CardRarity>('ALL');
  
  // Gacha opening state: 'idle' | 'shaking' | 'revealed'
  const [gachaState, setGachaState] = useState<'idle' | 'shaking' | 'revealed'>('idle');
  const [pulledCard, setPulledCard] = useState<CollectibleCard | null>(null);
  const [isDuplicate, setIsDuplicate] = useState(false);

  // Card detail modal
  const [inspectingCard, setInspectingCard] = useState<CollectibleCard | null>(null);

  const gems = progress.gems ?? 60;
  const unlockedCardIds = progress.unlockedCards ?? ['card_r_piece_of_cake'];
  const equippedCardId = progress.equippedCardId ?? 'card_r_piece_of_cake';

  // Speak pronunciation
  const speak = (text: string) => {
    soundFx.playTap(0.3);
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  // Roll Gacha
  const handleOpenChest = () => {
    if (gems < GACHA_CHEST_COST || gachaState !== 'idle') return;

    soundFx.playChestOpen();
    setGachaState('shaking');

    // Deduct gems
    const remainingGems = gems - GACHA_CHEST_COST;

    // Rarity Probability roll: SSR: 8%, SR: 22%, R: 35%, N: 35%
    const roll = Math.random() * 100;
    let targetRarity: CardRarity = 'N';
    if (roll < 8) targetRarity = 'SSR';
    else if (roll < 30) targetRarity = 'SR';
    else if (roll < 65) targetRarity = 'R';
    else targetRarity = 'N';

    const pool = COLLECTIBLE_CARDS.filter(c => c.rarity === targetRarity);
    const chosenCard = pool[Math.floor(Math.random() * pool.length)] || COLLECTIBLE_CARDS[0];

    setTimeout(() => {
      setPulledCard(chosenCard);
      const isDup = unlockedCardIds.includes(chosenCard.id);
      setIsDuplicate(isDup);
      setGachaState('revealed');

      if (chosenCard.rarity === 'SSR') {
        soundFx.playSsrReveal();
      } else if (chosenCard.rarity === 'SR') {
        soundFx.playCombo(4);
      } else {
        soundFx.playCorrect(3);
      }

      // If new card, add to unlockedCards
      let updatedUnlocked = unlockedCardIds;
      let refundXp = 0;
      if (!isDup) {
        updatedUnlocked = [...unlockedCardIds, chosenCard.id];
      } else {
        // Duplicate compensation: bonus XP + refund gems
        refundXp = chosenCard.rarity === 'SSR' ? 100 : chosenCard.rarity === 'SR' ? 50 : 25;
        soundFx.playCoinShower(4);
      }

      onUpdateProgress({
        gems: isDup ? remainingGems + 10 : remainingGems,
        unlockedCards: updatedUnlocked,
        xp: (progress.xp || 0) + refundXp
      });
    }, 1800);
  };

  const handleEquipCard = (cardId: string) => {
    soundFx.playTap();
    onUpdateProgress({ equippedCardId: cardId });
    setInspectingCard(null);
  };

  // Filtered cards for binder
  const filteredCards = COLLECTIBLE_CARDS.filter(c => {
    if (selectedRarityFilter === 'ALL') return true;
    return c.rarity === selectedRarityFilter;
  });

  const unlockedCount = COLLECTIBLE_CARDS.filter(c => unlockedCardIds.includes(c.id)).length;

  return (
    <div className="max-w-xl mx-auto px-4 py-3 min-h-[85vh] flex flex-col justify-between">
      {/* Top Header */}
      <div>
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <button
            onClick={() => { soundFx.playTap(); onBack(); }}
            className="p-2.5 rounded-2xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 transition-all flex items-center gap-1.5 active:scale-95"
          >
            <ArrowLeft size={18} />
            <span className="text-xs font-bold hidden xs:inline">Quay lại</span>
          </button>

          {/* Gems counter */}
          <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-2xl bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-indigo-500/10 border border-cyan-300 text-cyan-800 font-black text-xs shadow-sm">
            <Gem size={15} className="text-cyan-600 fill-cyan-500 animate-pulse" />
            <span>{gems} Ngọc Tinh Thể</span>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100/90 rounded-2xl my-3">
          <button
            onClick={() => { soundFx.playTap(); setActiveTab('chest'); }}
            className={`py-2.5 rounded-xl font-black text-xs flex items-center justify-center gap-1.5 transition-all ${
              activeTab === 'chest'
                ? 'bg-white text-indigo-700 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Gift size={15} className={activeTab === 'chest' ? 'text-indigo-600' : ''} />
            <span>Mở Rương Bí Ẩn</span>
          </button>

          <button
            onClick={() => { soundFx.playTap(); setActiveTab('collection'); }}
            className={`py-2.5 rounded-xl font-black text-xs flex items-center justify-center gap-1.5 transition-all ${
              activeTab === 'collection'
                ? 'bg-white text-indigo-700 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Layers size={15} className={activeTab === 'collection' ? 'text-indigo-600' : ''} />
            <span>Album Thẻ ({unlockedCount}/{COLLECTIBLE_CARDS.length})</span>
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 my-2">
        {activeTab === 'chest' ? (
          /* ================= GACHA CHEST OPENING VIEW ================= */
          <div className="flex flex-col items-center justify-center py-4 space-y-6 text-center">
            <div className="space-y-1">
              <span className="text-xs font-black uppercase tracking-wider text-amber-600 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                ⭐ Cơ Chế Vận May Dopamine
              </span>
              <h2 className="text-2xl font-black text-slate-900">Rương Báu Tri Thức</h2>
              <p className="text-xs text-slate-500 max-w-sm">
                Mở khóa thẻ thành ngữ & cụm từ độc bản. Nhận đặc quyền gia tăng XP vĩnh viễn và bảo vệ chuỗi Streak!
              </p>
            </div>

            {/* Chest Animation Visualizer */}
            <div className="relative w-64 h-64 flex items-center justify-center">
              {/* Background Glow */}
              <div className={`absolute inset-0 rounded-full blur-3xl transition-all duration-700 ${
                gachaState === 'shaking'
                  ? 'bg-amber-400/50 scale-125'
                  : gachaState === 'revealed'
                  ? 'bg-yellow-400/60 scale-150 animate-pulse'
                  : 'bg-indigo-300/30'
              }`} />

              <AnimatePresence mode="wait">
                {gachaState === 'idle' && (
                  <motion.div
                    key="idle"
                    animate={{ y: [0, -8, 0], scale: [1, 1.02, 1] }}
                    transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
                    className="relative cursor-pointer select-none"
                    onClick={handleOpenChest}
                  >
                    <div className="w-40 h-40 rounded-3xl bg-gradient-to-br from-amber-400 via-amber-500 to-amber-700 shadow-2xl shadow-amber-400/40 border-4 border-yellow-200 flex flex-col items-center justify-center text-white p-4">
                      <Gift size={64} className="drop-shadow-lg" />
                      <div className="mt-2 text-xs font-black tracking-wider uppercase bg-amber-900/40 px-3 py-0.5 rounded-full">
                        Chạm để mở
                      </div>
                    </div>
                  </motion.div>
                )}

                {gachaState === 'shaking' && (
                  <motion.div
                    key="shaking"
                    animate={{ 
                      rotate: [-8, 8, -8, 8, -5, 5, 0],
                      scale: [1, 1.1, 1.05, 1.15, 1.2]
                    }}
                    transition={{ duration: 1.6, repeat: Infinity }}
                    className="relative"
                  >
                    <div className="w-44 h-44 rounded-3xl bg-gradient-to-br from-yellow-300 via-amber-500 to-orange-600 shadow-2xl shadow-yellow-300/70 border-4 border-white flex flex-col items-center justify-center text-white">
                      <Sparkles size={72} className="animate-spin text-yellow-100" />
                      <span className="text-xs font-black mt-2 uppercase tracking-widest animate-pulse">
                        Đang mở khóa...
                      </span>
                    </div>
                  </motion.div>
                )}

                {gachaState === 'revealed' && pulledCard && (
                  <motion.div
                    key="revealed"
                    initial={{ scale: 0, rotateY: 180, opacity: 0 }}
                    animate={{ scale: 1, rotateY: 0, opacity: 1 }}
                    transition={{ type: 'spring', damping: 15 }}
                    className="relative w-64 rounded-3xl shadow-2xl p-5 border-4 border-white text-slate-900 overflow-hidden cursor-pointer"
                    style={{
                      background: pulledCard.rarity === 'SSR' 
                        ? 'linear-gradient(135deg, #fef08a 0%, #f59e0b 50%, #d97706 100%)'
                        : pulledCard.rarity === 'SR'
                        ? 'linear-gradient(135deg, #e9d5ff 0%, #a855f7 50%, #6366f1 100%)'
                        : pulledCard.rarity === 'R'
                        ? 'linear-gradient(135deg, #cffafe 0%, #06b6d4 50%, #2563eb 100%)'
                        : 'linear-gradient(135deg, #f1f5f9 0%, #cbd5e1 50%, #64748b 100%)'
                    }}
                    onClick={() => speak(pulledCard.title)}
                  >
                    {/* Rarity Star Badge */}
                    <div className="flex items-center justify-between mb-3">
                      <span className="px-2.5 py-0.5 rounded-full bg-slate-950 text-white font-black text-xs shadow-md">
                        {pulledCard.rarity} {pulledCard.rarity === 'SSR' ? '👑 HUYỀN THOẠI' : pulledCard.rarity === 'SR' ? '💎 SIÊU HIẾM' : '✨ HIẾM'}
                      </span>
                      <span className="text-2xl">{pulledCard.badgeEmoji}</span>
                    </div>

                    <h3 className="text-xl font-black text-slate-950 leading-tight">
                      {pulledCard.title}
                    </h3>
                    <p className="text-xs font-mono font-bold text-slate-800 mt-0.5">
                      {pulledCard.ipa}
                    </p>
                    <p className="text-xs font-bold text-slate-900 mt-2 bg-white/70 backdrop-blur-sm p-2 rounded-xl">
                      {pulledCard.vietnamese}
                    </p>

                    {/* Perk description */}
                    <div className="mt-3 p-2 bg-slate-950/90 text-amber-300 rounded-xl text-[11px] font-bold text-left flex items-start gap-1.5">
                      <Sparkles size={14} className="flex-shrink-0 mt-0.5" />
                      <span>{pulledCard.perkDesc}</span>
                    </div>

                    {isDuplicate && (
                      <div className="mt-2 text-[10px] font-bold text-slate-800 bg-white/80 rounded-lg py-0.5">
                        Thẻ đã có: Tặng bù 10 Ngọc & +XP!
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Bottom Action for Chest */}
            <div className="w-full max-w-xs space-y-2 pt-2">
              {gachaState === 'revealed' ? (
                <div className="flex gap-2">
                  <button
                    onClick={() => setGachaState('idle')}
                    className="flex-1 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-black text-xs active:scale-95 transition-all"
                  >
                    Tiếp tục
                  </button>
                  {pulledCard && (
                    <button
                      onClick={() => handleEquipCard(pulledCard.id)}
                      className="flex-1 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xs shadow-lg shadow-indigo-200 active:scale-95 transition-all"
                    >
                      Trang bị ngay
                    </button>
                  )}
                </div>
              ) : (
                <button
                  onClick={handleOpenChest}
                  disabled={gems < GACHA_CHEST_COST || gachaState === 'shaking'}
                  className={`w-full py-4 rounded-2xl font-black text-sm flex items-center justify-center gap-2 shadow-xl transition-all active:scale-95 ${
                    gems >= GACHA_CHEST_COST
                      ? 'bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-600 text-slate-950 shadow-amber-300/50 hover:opacity-95'
                      : 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none'
                  }`}
                >
                  <Gem size={18} className="fill-slate-950" />
                  <span>Mở Rương ({GACHA_CHEST_COST} Ngọc)</span>
                </button>
              )}

              {/* Rarity Odds disclosure */}
              <p className="text-[10px] text-slate-400">
                Tỉ lệ trúng: SSR (8%) • SR (22%) • R (35%) • N (35%)
              </p>
            </div>
          </div>
        ) : (
          /* ================= CARD BINDER / COLLECTION VIEW ================= */
          <div className="space-y-3">
            {/* Rarity filter pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
              {(['ALL', 'SSR', 'SR', 'R', 'N'] as const).map(rarity => {
                const isSelected = selectedRarityFilter === rarity;
                return (
                  <button
                    key={rarity}
                    onClick={() => { soundFx.playTap(); setSelectedRarityFilter(rarity); }}
                    className={`px-3 py-1.5 rounded-xl font-black text-xs whitespace-nowrap transition-all ${
                      isSelected
                        ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {rarity === 'ALL' ? 'Tất cả' : rarity}
                  </button>
                );
              })}
            </div>

            {/* Cards Grid */}
            <div className="grid grid-cols-2 gap-3 max-h-[58vh] overflow-y-auto pr-1">
              {filteredCards.map(card => {
                const isUnlocked = unlockedCardIds.includes(card.id);
                const isEquipped = equippedCardId === card.id;

                return (
                  <div
                    key={card.id}
                    onClick={() => {
                      if (isUnlocked) {
                        soundFx.playTap();
                        setInspectingCard(card);
                      }
                    }}
                    className={`p-3.5 rounded-2xl border-2 transition-all relative flex flex-col justify-between cursor-pointer active:scale-[0.98] ${
                      isUnlocked
                        ? isEquipped
                          ? 'border-indigo-600 bg-indigo-50/50 shadow-md ring-2 ring-indigo-400'
                          : 'border-slate-200 bg-white hover:border-indigo-300 shadow-sm'
                        : 'border-slate-200 bg-slate-100 opacity-60 cursor-not-allowed'
                    }`}
                  >
                    <div>
                      {/* Top Badges */}
                      <div className="flex items-center justify-between mb-2">
                        <span className={`px-2 py-0.5 rounded-md font-black text-[10px] ${
                          card.rarity === 'SSR' 
                            ? 'bg-amber-400 text-slate-950'
                            : card.rarity === 'SR'
                            ? 'bg-purple-600 text-white'
                            : card.rarity === 'R'
                            ? 'bg-cyan-500 text-white'
                            : 'bg-slate-400 text-white'
                        }`}>
                          {card.rarity}
                        </span>

                        {isEquipped ? (
                          <span className="px-1.5 py-0.5 rounded-md bg-indigo-600 text-white text-[9px] font-black flex items-center gap-0.5">
                            <Check size={10} /> ĐANG DÙNG
                          </span>
                        ) : (
                          <span className="text-base">{card.badgeEmoji}</span>
                        )}
                      </div>

                      {/* Title */}
                      <h4 className="font-black text-slate-900 text-xs line-clamp-1">
                        {isUnlocked ? card.title : '??? Chưa mở khóa'}
                      </h4>
                      <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                        {isUnlocked ? card.vietnamese : 'Mở rương để khám phá'}
                      </p>
                    </div>

                    {/* Bottom Perk line */}
                    {isUnlocked && (
                      <div className="mt-2 pt-1.5 border-t border-slate-100 flex items-center justify-between text-[10px] font-bold text-indigo-600">
                        <span className="line-clamp-1">{card.perkDesc}</span>
                        <ChevronRight size={12} className="flex-shrink-0" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Card Detail Inspection Modal */}
      <AnimatePresence>
        {inspectingCard && (
          <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-sm bg-white rounded-3xl p-6 shadow-2xl border border-slate-100 space-y-4"
            >
              {/* Header */}
              <div className="flex items-center justify-between">
                <span className={`px-3 py-1 rounded-full font-black text-xs ${
                  inspectingCard.rarity === 'SSR'
                    ? 'bg-amber-400 text-slate-950'
                    : inspectingCard.rarity === 'SR'
                    ? 'bg-purple-600 text-white'
                    : 'bg-cyan-500 text-white'
                }`}>
                  {inspectingCard.rarity} • {inspectingCard.category}
                </span>

                <button
                  onClick={() => speak(inspectingCard.title)}
                  className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center active:scale-95"
                >
                  <Volume2 size={18} />
                </button>
              </div>

              {/* Title & Meaning */}
              <div>
                <h3 className="text-xl font-black text-slate-900">{inspectingCard.title}</h3>
                <p className="text-xs font-mono text-indigo-600 mt-0.5">{inspectingCard.ipa}</p>
                <div className="mt-2 p-3 rounded-2xl bg-slate-50 border border-slate-100 text-sm font-bold text-slate-800">
                  {inspectingCard.vietnamese}
                </div>
              </div>

              {/* Example */}
              <div className="space-y-1 text-xs">
                <span className="font-black text-slate-400 uppercase tracking-wider text-[10px]">Câu ví dụ</span>
                <p className="text-slate-700 italic">"{inspectingCard.example}"</p>
                <p className="text-slate-500">{inspectingCard.exampleVi}</p>
              </div>

              {/* Active Buff Perk */}
              <div className="p-3 bg-amber-50 rounded-2xl border border-amber-200 text-xs font-bold text-amber-900 flex items-start gap-2">
                <Sparkles size={16} className="text-amber-600 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="block font-black text-[11px] text-amber-800 uppercase">Đặc quyền thẻ bài</span>
                  <span>{inspectingCard.perkDesc}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-2 pt-2">
                <button
                  onClick={() => setInspectingCard(null)}
                  className="py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs active:scale-95 transition-all"
                >
                  Đóng
                </button>

                <button
                  onClick={() => handleEquipCard(inspectingCard.id)}
                  disabled={equippedCardId === inspectingCard.id}
                  className={`py-3 rounded-xl font-black text-xs transition-all active:scale-95 ${
                    equippedCardId === inspectingCard.id
                      ? 'bg-emerald-500 text-white cursor-default'
                      : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-200'
                  }`}
                >
                  {equippedCardId === inspectingCard.id ? '✓ Đang trang bị' : 'Trang bị thẻ'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
