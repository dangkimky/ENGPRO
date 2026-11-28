import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  Trophy, 
  User as UserIcon, 
  Settings, 
  ChevronRight, 
  Volume2, 
  CheckCircle2, 
  XCircle, 
  RotateCcw,
  Home,
  Library,
  SkipForward,
  Play,
  LogIn,
  LogOut,
  Plus,
  Trash2,
  Palette,
  Music,
  VolumeX,
  Image as ImageIcon,
  Layout,
  Bot,
  Headphones,
  PenTool,
  Mic,
  Award,
  Sparkles,
  MessageSquare,
  Flame,
  Zap,
  Target,
  AlertCircle,
  PhoneCall,
  Crown,
  Gift,
  Compass,
  Layers,
  Lock,
  Unlock,
  Gem,
  Calendar,
  ShieldCheck,
  BarChart3
} from 'lucide-react';
import { AIChatRoom } from './components/AIChatRoom';
import { WritingStudio } from './components/WritingStudio';
import { VstepExamRoom } from './components/VstepExamRoom';
import { DictationLab } from './components/DictationLab';
import { SpeakingLab } from './components/SpeakingLab';
import { ActiveVocabTrainer } from './components/ActiveVocabTrainer';
import { DailySessionCoach } from './components/DailySessionCoach';
import { WeaknessEngine } from './components/WeaknessEngine';
import { PlacementTest } from './components/PlacementTest';
import { InteractiveReader } from './components/InteractiveReader';
import { NeuroLearningHub } from './components/NeuroLearningHub';
import { AILiveSpeaking1on1 } from './components/AILiveSpeaking1on1';
import { LuckySpinWheel, SpinPrize } from './components/LuckySpinWheel';
import { CommercialStore, PricingPlan } from './components/CommercialStore';
import { VipPaywallModal } from './components/VipPaywallModal';
import { SwipeVocabLab } from './components/SwipeVocabLab';
import { GachaChestCollection } from './components/GachaChestCollection';
import { DiamondRankLeague } from './components/DiamondRankLeague';
import { MobileBottomNav, AppView } from './components/MobileBottomNav';
import { InstallAppBanner } from './components/InstallAppBanner';
import { OnboardingGoalModal } from './components/OnboardingGoalModal';
import { ToeicRoadmapView } from './components/ToeicRoadmapView';
import { ToeicPartTrainer } from './components/ToeicPartTrainer';
import { ToeicDiagnosticTest } from './components/ToeicDiagnosticTest';
import { ToeicExamRoom } from './components/ToeicExamRoom';
import { ReadinessGateDashboard } from './components/ReadinessGateDashboard';
import { ToeicStudyPlanner } from './components/ToeicStudyPlanner';
import { VocabLibraryAndReview } from './components/VocabLibraryAndReview';
import { evaluateToeicReadiness } from './utils/readinessGate';
import { recommendTierFromScore } from './data/toeicScoreTable';
import { toeicVocabulary } from './data/toeicVocabulary';
import { buildUnifiedVocabulary } from './data/vocabRegistry';
import { ToeicVocabTakeaway } from './data/toeicTypes';
import { soundFx } from './utils/soundFx';
import { COLLECTIBLE_CARDS } from './data/cardsData';
import { vocabulary as staticVocabulary, topics, Word } from './data/vocabulary';
import {
  UserProgress,
  INITIAL_PROGRESS,
  evaluateLevel,
  User,
  UserSettings,
  DEFAULT_SETTINGS,
  WeaknessItem,
  PlacementResult,
  SrsWordItem,
  LearningTrack,
  ToeicDiagnosticResult,
  ToeicExamHistoryItem,
  ToeicPartNumber,
  ToeicStudyPlanConfig,
  ToeicTargetScore,
  ToeicTierLevel
} from './types';
import { calculateNextSrsState, computeWordMemoryHealth } from './utils/srsEngine';
import { auth, db } from './firebase';
import { 
  onAuthStateChanged, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut, 
  signInWithPopup, 
  GoogleAuthProvider 
} from 'firebase/auth';
import { 
  doc, 
  getDoc, 
  setDoc, 
  updateDoc, 
  onSnapshot 
} from 'firebase/firestore';

const SOUNDS = {
  click: 'https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3',
  correct: 'https://assets.mixkit.co/active_storage/sfx/1435/1435-preview.mp3',
  wrong: 'https://assets.mixkit.co/active_storage/sfx/951/951-preview.mp3',
  levelUp: 'https://assets.mixkit.co/active_storage/sfx/2019/2019-preview.mp3',
  start: 'https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3',
  finish: 'https://assets.mixkit.co/active_storage/sfx/1435/1435-preview.mp3',
};

const MUSIC = {
  home: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
  profile: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
};

export default function App() {
  const [view, setView] = useState<AppView>('auth');
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [username, setUsername] = useState(''); // Used for email in Firebase
  const [password, setPassword] = useState('');
  const [user, setUser] = useState<User | null>(null);
  const [authError, setAuthError] = useState('');
  const [loading, setLoading] = useState(true);

  // Commercial & Gamification States
  const [isLuckySpinOpen, setIsLuckySpinOpen] = useState(false);
  const [isPaywallOpen, setIsPaywallOpen] = useState(false);
  const [paywallFeature, setPaywallFeature] = useState<{ title: string; desc: string }>({
    title: 'Mở Khóa Giám Khảo AI Live 1:1',
    desc: 'Nâng cấp gói VIP để đàm thoại không giới hạn cùng 4 Giám khảo AI bản xứ và nhận phân tích chấm điểm chi tiết.'
  });
  const [homeCategory, setHomeCategory] = useState<'all' | 'toeic' | 'dopamine' | 'core' | 'exam' | 'neuro' | 'vip'>('all');
  const [isOnboardingOpen, setIsOnboardingOpen] = useState(false);
  const [trainerLaunchConfig, setTrainerLaunchConfig] = useState<{
    part?: ToeicPartNumber | 'all';
    tier?: ToeicTierLevel;
    mode?: 'drill' | 'sniper' | 'boss';
    nodeId?: string;
  }>({});
  const [swipeLaunchConfig, setSwipeLaunchConfig] = useState<{
    tier?: ToeicTierLevel;
    nodeId?: string;
  }>({});

  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const [selectedLevel, setSelectedLevel] = useState<number>(1);
  const [progress, setProgress] = useState<UserProgress>(INITIAL_PROGRESS);
  const [settings, setSettings] = useState<UserSettings>(DEFAULT_SETTINGS);

  const isDarkTheme = useMemo(() => {
    const hex = (settings.theme.backgroundColor || '#ffffff').replace('#', '');
    if (hex.length !== 6) return false;
    const r = parseInt(hex.slice(0, 2), 16);
    const g = parseInt(hex.slice(2, 4), 16);
    const b = parseInt(hex.slice(4, 6), 16);
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return luminance < 0.5;
  }, [settings.theme.backgroundColor]);

  const toeicVocabIds = useMemo(() => toeicVocabulary.map(v => v.id), []);
  const toeicReadiness = useMemo(
    () => evaluateToeicReadiness(progress, toeicVocabIds),
    [progress, toeicVocabIds]
  );

  // Equipped Collectible Card & Perks
  const equippedCard = useMemo(() => {
    return COLLECTIBLE_CARDS.find(c => c.id === progress.equippedCardId);
  }, [progress.equippedCardId]);

  const equippedCardBoost = useMemo(() => {
    if (!equippedCard) return 0;
    if (equippedCard.perkType === 'xp_boost') return equippedCard.perkValue;
    return 0;
  }, [equippedCard]);

  const audioRefs = React.useRef<{ [key: string]: HTMLAudioElement }>({});
  const bgMusicRef = React.useRef<HTMLAudioElement | null>(null);

  const handleUpgradeSuccess = (plan: PricingPlan) => {
    playSound('finish');
    setProgress(prev => ({
      ...prev,
      isVip: true,
      vipPlan: plan.id,
      vipExpiresAt: plan.id === 'lifetime' ? undefined : Date.now() + (plan.id === 'yearly' ? 365 : 30) * 86400000,
      xp: (prev.xp || 0) + 500,
      streakFreezeCount: (prev.streakFreezeCount || 0) + (plan.id === 'lifetime' ? 5 : 2)
    }));
    setView('home');
  };

  const handleClaimSpinPrize = (prize: SpinPrize) => {
    playSound('finish');
    setProgress(prev => {
      const updated = { ...prev, lastDailySpin: Date.now(), freeSpinsAvailable: 0 };
      if (prize.type === 'xp' && prize.amount) {
        updated.xp = (updated.xp || 0) + prize.amount;
      } else if (prize.type === 'vip_trial') {
        updated.isVip = true;
        updated.vipExpiresAt = Date.now() + 24 * 60 * 60 * 1000;
      } else if (prize.type === 'streak_freeze') {
        updated.streakFreezeCount = (updated.streakFreezeCount || 0) + 1;
      } else if (prize.type === 'discount' && prize.amount) {
        updated.vipDiscountVoucher = prize.amount;
      }
      return updated;
    });
  };

  const playSound = (soundName: keyof typeof SOUNDS) => {
    if (!settings.audio.soundEffectsEnabled) return;
    try {
      if (soundName === 'correct') soundFx.playCorrect(1);
      else if (soundName === 'wrong') soundFx.playWrong();
      else if (soundName === 'levelUp') soundFx.playLevelUp();
      else if (soundName === 'finish') soundFx.playCoinShower(5);
      else soundFx.playTap(0.3);
    } catch (e) {
      const audio = new Audio(SOUNDS[soundName]);
      audio.volume = settings.audio.volume;
      audio.play().catch(e => console.log('Audio play failed:', e));
    }
  };

  useEffect(() => {
    if (settings.audio.backgroundMusicEnabled && (view === 'home' || view === 'profile')) {
      const musicUrl = view === 'home' ? MUSIC.home : MUSIC.profile;
      if (bgMusicRef.current) {
        if (bgMusicRef.current.src !== musicUrl) {
          bgMusicRef.current.pause();
          bgMusicRef.current = new Audio(musicUrl);
          bgMusicRef.current.loop = true;
          bgMusicRef.current.volume = settings.audio.volume * 0.5;
          bgMusicRef.current.play().catch(e => console.log('Music play failed:', e));
        }
      } else {
        bgMusicRef.current = new Audio(musicUrl);
        bgMusicRef.current.loop = true;
        bgMusicRef.current.volume = settings.audio.volume * 0.5;
        bgMusicRef.current.play().catch(e => console.error('Music play failed:', e));
      }
    } else {
      bgMusicRef.current?.pause();
    }
  }, [view, settings.audio.backgroundMusicEnabled, settings.audio.volume]);

  const [currentGameWords, setCurrentGameWords] = useState<(Word & { sentenceIndex: number })[]>([]);
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [gameState, setGameState] = useState<'learning' | 'quiz' | 'input' | 'listening' | 'finished'>('learning');
  const [answer, setAnswer] = useState('');
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [showSkipModal, setShowSkipModal] = useState(false);

  const [newWord, setNewWord] = useState({ word: '', meaning: '', type: 'noun', topic: 'Custom', ipa: '' });

  const withTodayActivity = (prev: UserProgress): UserProgress => {
    const todayIso = new Date().toISOString().slice(0, 10);
    const existingDates = prev.activityDates || [];
    const updatedDates = existingDates.includes(todayIso) ? existingDates : [...existingDates, todayIso];
    const shouldIncrementStreak = prev.lastActiveDate !== todayIso;
    return {
      ...prev,
      lastActiveDate: todayIso,
      activityDates: updatedDates,
      streak: shouldIncrementStreak ? (prev.streak || 0) + 1 : prev.streak
    };
  };

  const addXP = (amount: number) => {
    setProgress(prev => {
      const withAct = withTodayActivity(prev);
      return {
        ...withAct,
        xp: (withAct.xp || 0) + amount,
        weeklyLeagueXp: (withAct.weeklyLeagueXp || 0) + amount
      };
    });
  };

  const handleAddWeakness = (weakness: WeaknessItem) => {
    setProgress(prev => {
      const existing = prev.weaknesses || [];
      const idx = existing.findIndex(w => w.title.toLowerCase() === weakness.title.toLowerCase());
      if (idx >= 0) {
        const updated = [...existing];
        updated[idx] = {
          ...updated[idx],
          occurredCount: updated[idx].occurredCount + 1,
          lastOccurred: Date.now()
        };
        return { ...prev, weaknesses: updated };
      }
      return { ...prev, weaknesses: [weakness, ...existing] };
    });
  };

  const handleUpdateWeaknesses = (updated: WeaknessItem[]) => {
    setProgress(prev => ({ ...prev, weaknesses: updated }));
  };

  const handlePlacementComplete = (result: PlacementResult) => {
    setProgress(prev => ({
      ...prev,
      placementResult: result,
      dailyGoalMins: result.suggestedDailyGoal || 15,
      xp: (prev.xp || 0) + 100
    }));
    playSound('finish');
    setView('home');
  };

  const handleDailySessionComplete = (sessionData: { 
    xp: number; 
    wordsLearned: number[]; 
    wordsReviewed?: number[];
    wordsKnown?: number[];
    srsUpdates?: { [wordId: number]: SrsWordItem };
    weaknessesFound?: any[];
  }) => {
    setProgress(prev => {
      const newStreak = (prev.streak || 0) + 1;
      const knownSet = new Set([...(prev.knownWords || []), ...(sessionData.wordsKnown || [])]);
      // Remove any known words from learnedWords so they never get scheduled in SRS
      const uniqueWords = Array.from(new Set([...(prev.learnedWords || []), ...(sessionData.wordsLearned || [])]))
        .filter(id => !knownSet.has(id));
      const now = Date.now();
      const updatedActivity = { ...(prev.lastActivity || {}) };

      (sessionData.wordsReviewed || []).forEach(id => {
        updatedActivity[id] = now;
      });
      (sessionData.wordsLearned || []).forEach(id => {
        updatedActivity[id] = now;
      });

      const mergedSrs = {
        ...(prev.srsData || {}),
        ...(sessionData.srsUpdates || {})
      };

      // Strip words marked as already known from SRS data completely
      (sessionData.wordsKnown || []).forEach(id => {
        delete mergedSrs[id];
      });

      return {
        ...prev,
        xp: (prev.xp || 0) + sessionData.xp,
        streak: newStreak,
        learnedWords: uniqueWords,
        knownWords: Array.from(knownSet),
        lastActivity: updatedActivity,
        srsData: mergedSrs,
        todayMinutesSpent: (prev.todayMinutesSpent || 0) + 15
      };
    });
    playSound('finish');
    setView('home');
  };

  const handleAddWordFromReader = async (wordData: { word: string; meaning: string; ipa: string; type: string; topic: string }) => {
    const newId = Date.now();
    const newWordObj: Word = {
      id: newId,
      word: wordData.word,
      meaning: wordData.meaning,
      ipa: wordData.ipa,
      type: wordData.type,
      topic: wordData.topic,
      level: 1,
      sentences: [`The word "${wordData.word}" was discovered in literature.`],
      translations: [`Từ "${wordData.word}" được khám phá trong văn học.`]
    };

    if (user) {
      const updated = [...(user.customWords || []), newWordObj];
      setUser({ ...user, customWords: updated });
      if (auth.currentUser) {
        try {
          const userDocRef = doc(db, 'users', auth.currentUser.uid);
          await updateDoc(userDocRef, { customWords: updated });
        } catch (err) {
          console.error("Failed to sync custom words:", err);
        }
      }
    }

    const initialSrs = calculateNextSrsState(newId, 4);

    setProgress(prev => ({
      ...prev,
      learnedWords: Array.from(new Set([...prev.learnedWords, newId])),
      lastActivity: { ...prev.lastActivity, [newId]: Date.now() },
      srsData: { ...(prev.srsData || {}), [newId]: initialSrs }
    }));

    playSound('correct');
  };


  const vocabulary = useMemo(() => {
    return buildUnifiedVocabulary(user?.customWords || []);
  }, [user?.customWords]);

  const vocabHealth = useMemo(
    () =>
      computeWordMemoryHealth(
        vocabulary,
        progress.learnedWords || [],
        progress.lastActivity || {},
        progress.srsData || {},
        progress.vocabLearnedDates || {}
      ),
    [vocabulary, progress.learnedWords, progress.lastActivity, progress.srsData, progress.vocabLearnedDates]
  );

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        // User is signed in
        const userDocRef = doc(db, 'users', firebaseUser.uid);
        const userDoc = await getDoc(userDocRef);
        
        if (userDoc.exists()) {
          const userData = userDoc.data() as User;
          const mergedProgress: UserProgress = {
            ...INITIAL_PROGRESS,
            ...userData.progress,
            toeicPartStats: { ...(userData.progress?.toeicPartStats || {}) },
            toeicHistory: userData.progress?.toeicHistory || [],
            completedRoadmapNodes: userData.progress?.completedRoadmapNodes || [],
            activityDates: userData.progress?.activityDates || []
          };
          setUser(userData);
          setProgress(mergedProgress);
          if (userData.settings) {
            setSettings(userData.settings);
          }
          if (!mergedProgress.onboardingCompleted) {
            setIsOnboardingOpen(true);
          }
        } else {
          // Create new user profile
          const newUser: User = {
            username: firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'User',
            progress: INITIAL_PROGRESS,
            customWords: [],
            settings: DEFAULT_SETTINGS
          };
          await setDoc(userDocRef, newUser);
          setUser(newUser);
          setProgress(INITIAL_PROGRESS);
          setSettings(DEFAULT_SETTINGS);
          setIsOnboardingOpen(true);
        }
        setView('home');
      } else {
        // User is signed out
        setUser(null);
        setProgress(INITIAL_PROGRESS);
        setView('auth');
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const progressSaveTimerRef = React.useRef<NodeJS.Timeout | null>(null);

  const syncToFirestore = async (latestProgress: UserProgress) => {
    if (!auth.currentUser) return;
    try {
      const userDocRef = doc(db, 'users', auth.currentUser.uid);
      await updateDoc(userDocRef, { progress: latestProgress });
    } catch (err) {
      console.error('Lỗi đồng bộ Firebase:', err);
    }
  };

  const syncProgress = (newProgressOrPartial: Partial<UserProgress>) => {
    setProgress(prev => {
      const merged = { ...prev, ...newProgressOrPartial };
      return withTodayActivity(merged);
    });
  };

  const handleOnboardingComplete = (choice: {
    track: LearningTrack;
    toeicTargetScore?: ToeicTargetScore;
    dailyGoalMins: number;
    launchDiagnostic: boolean;
  }) => {
    setIsOnboardingOpen(false);
    playSound('finish');
    syncProgress({
      activeTrack: choice.track,
      toeicTargetScore: choice.toeicTargetScore || progress.toeicTargetScore || 600,
      dailyGoalMins: choice.dailyGoalMins,
      onboardingCompleted: true
    });
    if (choice.launchDiagnostic && choice.track === 'toeic') {
      setView('toeic_diagnostic');
    } else if (choice.launchDiagnostic && choice.track === 'vstep') {
      setView('placement_test');
    } else {
      setView('home');
    }
  };

  const handleToeicDiagnosticComplete = (result: ToeicDiagnosticResult) => {
    const recommended = recommendTierFromScore(result.estimatedScore);
    playSound('finish');
    syncProgress({
      toeicDiagnostic: result,
      toeicTier: recommended,
      onboardingCompleted: true,
      xp: (progress.xp || 0) + 150,
      weeklyLeagueXp: (progress.weeklyLeagueXp || 0) + 150
    });
    setView('toeic_readiness');
  };

  const handleToeicExamSave = (
    result: ToeicExamHistoryItem,
    partStatsUpdate: UserProgress['toeicPartStats']
  ) => {
    const earnedXp = 100 + Math.round(result.totalScore / 15);
    const prevTier = progress.toeicTier || 1;
    const promotedTier = Math.max(prevTier, recommendTierFromScore(result.totalScore)) as ToeicTierLevel;
    playSound('finish');
    syncProgress({
      toeicHistory: [result, ...(progress.toeicHistory || [])].slice(0, 30),
      toeicPartStats: partStatsUpdate,
      toeicTier: promotedTier,
      xp: (progress.xp || 0) + earnedXp,
      weeklyLeagueXp: (progress.weeklyLeagueXp || 0) + earnedXp,
      todayMinutesSpent: (progress.todayMinutesSpent || 0) + Math.max(5, Math.round(result.readingTimeSpentSec / 60))
    });
  };

  const handleVstepExamSave = (vstepRes: any) => {
    syncProgress({
      vstepHistory: [vstepRes, ...(progress.vstepHistory || [])].slice(0, 20),
      xp: (progress.xp || 0) + 120,
      weeklyLeagueXp: (progress.weeklyLeagueXp || 0) + 120
    });
  };

  const handleSaveStudyPlan = (plan: ToeicStudyPlanConfig) => {
    playSound('correct');
    syncProgress({
      toeicStudyPlan: plan,
      toeicTargetScore: plan.targetScore,
      dailyGoalMins: plan.dailyMinutes
    });
  };

  const handleToeicRoute = (targetView: string, focusPart?: ToeicPartNumber) => {
    playSound('click');
    if (targetView === 'toeic_part_trainer') {
      setTrainerLaunchConfig({
        part: focusPart || 'all',
        tier: progress.toeicTier || 1,
        mode: focusPart === 5 ? 'sniper' : 'drill'
      });
    } else if (targetView === 'swipe_vocab') {
      setSwipeLaunchConfig({ tier: progress.toeicTier || 1 });
    }
    setView(targetView as AppView);
  };

  const enrollWordsBatch = (wordIds: number[], grade = 3, sourceTag = 'toeic_library', completedNodeId?: string) => {
    if (!wordIds.length) return;
    const now = Date.now();
    setProgress(prev => {
      const nextLearned = Array.from(new Set([...(prev.learnedWords || []), ...wordIds]));
      const nextDates = { ...(prev.vocabLearnedDates || {}) };
      const nextActivity = { ...(prev.lastActivity || {}) };
      const nextSrs = { ...(prev.srsData || {}) };

      for (const id of wordIds) {
        if (!nextDates[id]) nextDates[id] = now;
        nextActivity[id] = now;
        nextSrs[id] = nextSrs[id] || calculateNextSrsState(id, grade, undefined, sourceTag);
      }

      const nextNodes = completedNodeId
        ? Array.from(new Set([...(prev.completedRoadmapNodes || []), completedNodeId]))
        : prev.completedRoadmapNodes;

      return withTodayActivity({
        ...prev,
        learnedWords: nextLearned,
        vocabLearnedDates: nextDates,
        lastActivity: nextActivity,
        srsData: nextSrs,
        ...(nextNodes ? { completedRoadmapNodes: nextNodes } : {}),
        xp: (prev.xp || 0) + wordIds.length * 5,
        weeklyLeagueXp: (prev.weeklyLeagueXp || 0) + wordIds.length * 5
      });
    });
  };

  const handleSaveVocabTakeaway = async (item: ToeicVocabTakeaway) => {
    const existing = vocabulary.find(
      w => w.id === item.vocabId || w.word.toLowerCase() === item.word.toLowerCase()
    );
    if (existing) {
      enrollWordsBatch([existing.id], 3, 'part_drill');
      return;
    }

    const newId = Date.now();
    const newWordObj: Word = {
      id: newId,
      word: item.word,
      meaning: item.meaningVi,
      ipa: item.ipa || '',
      type: item.pos || 'n',
      topic: 'TOEIC Practice Notes',
      level: 2,
      sentences: [],
      translations: []
    };

    if (user) {
      const updated = [...(user.customWords || []), newWordObj];
      setUser({ ...user, customWords: updated });
      if (auth.currentUser) {
        try {
          const userDocRef = doc(db, 'users', auth.currentUser.uid);
          await updateDoc(userDocRef, { customWords: updated });
        } catch (err) {
          console.error('Failed to sync custom word from drill:', err);
        }
      }
    }
    enrollWordsBatch([newId], 3, 'part_drill');
  };

  const handleGradeLibraryWord = (wordId: number, grade: number) => {
    const now = Date.now();
    const nextSrs = calculateNextSrsState(wordId, grade, progress.srsData?.[wordId]);
    const xpGain = grade >= 3 ? 10 : 4;
    syncProgress({
      lastActivity: { ...(progress.lastActivity || {}), [wordId]: now },
      vocabLearnedDates: {
        ...(progress.vocabLearnedDates || {}),
        [wordId]: progress.vocabLearnedDates?.[wordId] || now
      },
      srsData: { ...(progress.srsData || {}), [wordId]: nextSrs },
      xp: (progress.xp || 0) + xpGain,
      weeklyLeagueXp: (progress.weeklyLeagueXp || 0) + xpGain
    });
  };

  const handleCompleteRoadmapNode = (nodeId: string) => {
    const existing = progress.completedRoadmapNodes || [];
    if (existing.includes(nodeId)) return;
    playSound('correct');
    syncProgress({
      completedRoadmapNodes: [...existing, nodeId],
      xp: (progress.xp || 0) + 25,
      weeklyLeagueXp: (progress.weeklyLeagueXp || 0) + 25
    });
  };

  const handleAddLibraryCustomWord = async (wordData: {
    word: string;
    meaning: string;
    type: string;
    topic: string;
    ipa: string;
  }) => {
    const newId = Date.now();
    const wordToAdd: Word = {
      id: newId,
      word: wordData.word.trim(),
      meaning: wordData.meaning.trim(),
      type: wordData.type,
      topic: wordData.topic || 'TOEIC Personal',
      ipa: wordData.ipa.trim(),
      level: 1,
      sentences: [],
      translations: []
    };

    if (user && auth.currentUser) {
      const updated = [...(user.customWords || []), wordToAdd];
      try {
        const userDocRef = doc(db, 'users', auth.currentUser.uid);
        await updateDoc(userDocRef, { customWords: updated });
        setUser({ ...user, customWords: updated });
      } catch (err) {
        console.error('Failed adding custom word:', err);
      }
    }
    enrollWordsBatch([newId], 3, 'custom');
    playSound('correct');
  };

  const handleDeleteLibraryWord = (wordId: number, isCustom: boolean) => {
    if (isCustom) {
      deleteCustomWord(wordId);
      return;
    }
    const nextSrs = { ...(progress.srsData || {}) };
    delete nextSrs[wordId];
    syncProgress({
      learnedWords: (progress.learnedWords || []).filter(id => id !== wordId),
      srsData: nextSrs
    });
  };

  // Debounced auto-save to Firestore (1.2s delay after user activity ceases)
  // Completely prevents any circular re-render loops or memory leaks!
  useEffect(() => {
    if (!user || view === 'auth' || !auth.currentUser) return;

    if (progressSaveTimerRef.current) {
      clearTimeout(progressSaveTimerRef.current);
    }

    progressSaveTimerRef.current = setTimeout(() => {
      syncToFirestore(progress);
    }, 1200);

    return () => {
      if (progressSaveTimerRef.current) {
        clearTimeout(progressSaveTimerRef.current);
      }
    };
  }, [progress, user, view]);

  const formatAuthError = (err: any): string => {
    const code = err?.code || '';
    const message = err?.message || '';
    if (code === 'auth/unauthorized-domain' || message.includes('auth/unauthorized-domain')) {
      const currentHost = typeof window !== 'undefined' ? window.location.hostname : 'domain Render';
      return `Tên miền hiện tại (${currentHost}) chưa được thêm vào Authorized Domains trong Firebase Console. Vui lòng vào Firebase Console > Authentication > Settings > Authorized domains và thêm "${currentHost}".`;
    }
    if (code === 'auth/user-not-found' || code === 'auth/wrong-password' || code === 'auth/invalid-credential') {
      return 'Email hoặc mật khẩu không chính xác.';
    }
    if (code === 'auth/email-already-in-use') {
      return 'Email này đã được sử dụng cho một tài khoản khác.';
    }
    if (code === 'auth/weak-password') {
      return 'Mật khẩu phải có ít nhất 6 ký tự.';
    }
    if (code === 'auth/invalid-email') {
      return 'Định dạng email không hợp lệ.';
    }
    if (code === 'auth/popup-closed-by-user') {
      return 'Cửa sổ đăng nhập Google đã bị đóng trước khi hoàn tất.';
    }
    return message || 'Đã có lỗi xảy ra trong quá trình xác thực.';
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    try {
      await signInWithEmailAndPassword(auth, username, password);
      playSound('start');
    } catch (err: any) {
      setAuthError(formatAuthError(err));
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    try {
      await createUserWithEmailAndPassword(auth, username, password);
      playSound('start');
    } catch (err: any) {
      setAuthError(formatAuthError(err));
    }
  };

  const handleGoogleLogin = async () => {
    setAuthError('');
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      playSound('start');
    } catch (err: any) {
      setAuthError(formatAuthError(err));
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
    } catch (err) {
      console.error(err);
    }
  };

  const syncSettings = async (newSettings: UserSettings) => {
    if (!auth.currentUser) return;
    try {
      const userDocRef = doc(db, 'users', auth.currentUser.uid);
      await updateDoc(userDocRef, { settings: newSettings });
    } catch (err) {
      console.error(err);
    }
  };

  const addCustomWord = async () => {
    if (!newWord.word || !newWord.meaning || !user || !auth.currentUser) return;
    
    const wordToAdd: Word = {
      id: Date.now(),
      ...newWord,
      level: 1,
      sentences: [],
      translations: []
    };

    const updatedCustomWords = [...user.customWords, wordToAdd];
    
    try {
      const userDocRef = doc(db, 'users', auth.currentUser.uid);
      await updateDoc(userDocRef, { customWords: updatedCustomWords });
      setUser({ ...user, customWords: updatedCustomWords });
      playSound('click');
      setNewWord({ word: '', meaning: '', type: 'noun', topic: 'Custom', ipa: '' });
    } catch (err) {
      console.error(err);
    }
  };

  const deleteCustomWord = async (id: number) => {
    if (!user || !auth.currentUser) return;
    
    const updatedCustomWords = user.customWords.filter(w => w.id !== id);
    
    try {
      const userDocRef = doc(db, 'users', auth.currentUser.uid);
      await updateDoc(userDocRef, { customWords: updatedCustomWords });
      setUser({ ...user, customWords: updatedCustomWords });
      playSound('click');
      
      if (progress.learnedWords.includes(id)) {
        syncProgress({
          learnedWords: progress.learnedWords.filter(wid => wid !== id)
        });
      }
    } catch (err) {
      console.error(err);
    }
  };

  const speak = (text: string) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    window.speechSynthesis.speak(utterance);
  };

  const startTopic = (topic: string) => {
    playSound('click');
    setSelectedTopic(topic);
    const currentLevel = progress.topicProgress[topic] || 1;
    setSelectedLevel(currentLevel);
    setView('topic');
  };

  const startLevel = (level: number) => {
    playSound('click');
    if (!selectedTopic) return;
    setSelectedLevel(level);
    const words = vocabulary.filter(w => w.topic === selectedTopic && w.level === level);
    const gameItems = words.map(w => ({
      ...w,
      sentenceIndex: Math.floor(Math.random() * (w.sentences?.length || 1))
    }));
    setCurrentGameWords(gameItems);
    setView('active_vocab');
  };

  const startReview = () => {
    playSound('click');
    setView('daily_review');
  };

  const handleNext = () => {
    playSound('click');
    if (currentWordIndex < currentGameWords.length - 1) {
      setCurrentWordIndex(prev => prev + 1);
      
      if (selectedTopic) {
        // Normal topic mode: start with learning
        setGameState('learning');
      } else {
        // Review mode: pick a random exercise type for each item
        const types: ('quiz' | 'input' | 'listening')[] = ['quiz', 'input', 'listening'];
        setGameState(types[Math.floor(Math.random() * types.length)]);
      }
      
      setAnswer('');
      setFeedback(null);
    } else {
      // Finished level or review
      if (selectedTopic && view !== 'review') {
        const nextLevel = selectedLevel + 1;
        if (nextLevel <= 3) {
          playSound('levelUp');
          setProgress(prev => ({
            ...prev,
            topicProgress: { ...prev.topicProgress, [selectedTopic]: nextLevel }
          }));
        }
      }
      playSound('finish');
      setGameState('finished');
    }
  };

  const handleAnswer = (selected: string) => {
    const currentWord = currentGameWords[currentWordIndex];
    if (selected.toLowerCase() === currentWord.word.toLowerCase()) {
      playSound('correct');
      setFeedback('correct');
      speak(currentWord.word);
      
      // Update progress + enroll in SRS library
      const now = Date.now();
      setProgress(prev => ({
        ...prev,
        learnedWords: prev.learnedWords.includes(currentWord.id)
          ? prev.learnedWords
          : [...prev.learnedWords, currentWord.id],
        lastActivity: { ...prev.lastActivity, [currentWord.id]: now },
        vocabLearnedDates: {
          ...(prev.vocabLearnedDates || {}),
          [currentWord.id]: prev.vocabLearnedDates?.[currentWord.id] || now
        },
        srsData: {
          ...(prev.srsData || {}),
          [currentWord.id]: calculateNextSrsState(currentWord.id, 4, prev.srsData?.[currentWord.id], 'topic_quiz')
        }
      }));

      // We stay on the current word for a moment to show the translation and sentence
      // The next step will be triggered by a "Next" button or timeout if we want
    } else {
      playSound('wrong');
      setFeedback('wrong');
    }
  };

  const handleNextAfterWrong = () => {
    // Move current word to the end of the list
    const updatedWords = [...currentGameWords];
    const [failedWord] = updatedWords.splice(currentWordIndex, 1);
    updatedWords.push(failedWord);
    
    setCurrentGameWords(updatedWords);
    setFeedback(null);
    setAnswer('');
  };

  const handleNextAfterCorrect = () => {
    setFeedback(null);
    setAnswer('');
    
    // If in review mode (no selected topic), skip exercise cycling and go to next item
    if (!selectedTopic) {
      handleNext();
      return;
    }
    
    // Cycle through game modes for each word (Topic Mode)
    if (gameState === 'learning') setGameState('quiz');
    else if (gameState === 'quiz') setGameState('input');
    else if (gameState === 'input') setGameState('listening');
    else handleNext();
  };

  const handleSkip = (saveToLibrary: boolean) => {
    const currentWord = currentGameWords[currentWordIndex];
    if (saveToLibrary) {
      if (!progress.learnedWords.includes(currentWord.id)) {
        setProgress(prev => ({
          ...prev,
          learnedWords: [...prev.learnedWords, currentWord.id]
        }));
      }
    } else {
      if (!progress.knownWords.includes(currentWord.id)) {
        setProgress(prev => ({
          ...prev,
          knownWords: [...prev.knownWords, currentWord.id]
        }));
      }
    }
    setShowSkipModal(false);
    handleNext();
  };

  const stats = useMemo(() => {
    const learnedCount = progress.learnedWords.length;
    const knownCount = progress.knownWords.length;
    const total = learnedCount + knownCount;
    const evaluation = evaluateLevel(total);
    return { learnedCount, knownCount, total, ...evaluation };
  }, [progress]);

  return (
    <div 
      className="min-h-screen transition-all duration-500"
      style={{ 
        backgroundColor: settings.theme.backgroundColor,
        backgroundImage: settings.theme.backgroundGradient,
        color: settings.theme.textColor
      }}
    >
      {/* Header */}
      <header 
        className="border-b sticky top-0 z-20 backdrop-blur-md"
        style={{ 
          backgroundColor: `${settings.theme.backgroundColor}cc`,
          borderColor: `${settings.theme.textColor}22`
        }}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-4 h-16 flex items-center justify-between gap-2">
          {/* Brand Logo & VIP status */}
          <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => { playSound('click'); setView('home'); }}>
            <div className="w-9 h-9 sm:w-10 sm:h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-200">
              <Award size={22} />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h1 className="font-black text-base sm:text-lg tracking-tight leading-tight">ENGPRO</h1>
                {progress.isVip ? (
                  <span className="px-2 py-0.5 rounded-full bg-gradient-to-r from-amber-400 to-yellow-300 text-slate-950 font-black text-[10px] shadow-sm flex items-center gap-1">
                    <Crown size={11} className="fill-slate-950" /> VIP
                  </span>
                ) : (
                  <span className="px-2 py-0.5 rounded-full bg-slate-200 text-slate-700 font-bold text-[10px]">
                    Free
                  </span>
                )}
              </div>
              <p className="text-[10px] text-indigo-600 font-bold hidden sm:block">
                {(progress.activeTrack || 'toeic') === 'toeic'
                  ? 'TOEIC L&R 0→990 • Multi-Accent Coach'
                  : 'AI English Coach & VSTEP B1-B2-C1'}
              </p>
            </div>
          </div>
          
          <nav className="flex items-center gap-1.5 sm:gap-2">
            {user && (
              <>
                {/* Goal / Track Quick Button */}
                <button
                  onClick={() => { playSound('click'); setIsOnboardingOpen(true); }}
                  className="hidden sm:flex items-center gap-1 px-2.5 py-1 rounded-xl bg-indigo-50 text-indigo-700 hover:bg-indigo-100 font-black text-[11px] border border-indigo-200 transition-all active:scale-95"
                  title="Đổi mục tiêu điểm số & lộ trình học"
                >
                  <Target size={13} className="text-indigo-600" />
                  <span>
                    {(progress.activeTrack || 'toeic') === 'toeic'
                      ? `${progress.toeicTargetScore || 600}+`
                      : progress.activeTrack === 'vstep'
                      ? 'VSTEP'
                      : 'Core'}
                  </span>
                </button>
                {/* Gems Counter Badge */}
                <div 
                  onClick={() => { playSound('click'); setView('cards_gacha'); }}
                  className="flex items-center gap-1 px-2.5 py-1 rounded-xl bg-cyan-50 text-cyan-800 font-black text-xs border border-cyan-200 cursor-pointer hover:bg-cyan-100 transition-all active:scale-95" 
                  title={`Ngọc Tinh Thể: ${progress.gems ?? 60} (Nhấn để mở rương báu)`}
                >
                  <Gem size={13} className="text-cyan-600 fill-cyan-500 animate-pulse" />
                  <span>{progress.gems ?? 60}</span>
                </div>

                {/* Streak Badge */}
                <div className="flex items-center gap-1 px-2.5 py-1 rounded-xl bg-orange-50 text-orange-700 font-bold text-xs border border-orange-200/60" title={`Chuỗi học: ${progress.streak || 0} ngày`}>
                  <Flame size={14} className="text-orange-500 fill-orange-500" />
                  <span>{progress.streak || 0}</span>
                </div>

                {/* XP Badge */}
                <div className="flex items-center gap-1 px-2.5 py-1 rounded-xl bg-amber-50 text-amber-700 font-bold text-xs border border-amber-200/60" title={`Kinh nghiệm: ${progress.xp || 0} XP`}>
                  <Zap size={14} className="text-amber-500 fill-amber-500" />
                  <span>{progress.xp || 0}</span>
                </div>

                {/* Lucky Spin Wheel Button */}
                <button 
                  onClick={() => { playSound('click'); setIsLuckySpinOpen(true); }} 
                  className="flex items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-xl font-black text-xs bg-gradient-to-r from-purple-500 to-indigo-600 text-white shadow-sm hover:opacity-95 transition-all relative active:scale-95"
                  title="Vòng quay may mắn mỗi ngày"
                >
                  <Sparkles size={14} className="text-yellow-300" />
                  <span className="hidden md:inline">Vòng Quay</span>
                  {(progress.freeSpinsAvailable || 0) > 0 && (
                    <span className="w-2 h-2 rounded-full bg-rose-400 absolute -top-0.5 -right-0.5 animate-ping" />
                  )}
                </button>

                {/* Desktop Quick Nav Buttons */}
                <div className="w-px h-6 bg-slate-200 mx-0.5 hidden lg:block" />

                {/* 15' AI Coach Quick Button (Desktop) */}
                <button 
                  onClick={() => { playSound('click'); setView('daily_session'); }} 
                  className={`hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-bold text-xs transition-all shadow-sm ${
                    view === 'daily_session' 
                      ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-indigo-200' 
                      : 'bg-amber-50 hover:bg-amber-100 text-amber-700 border border-amber-200/60'
                  }`}
                  title="Phiên học 15 phút AI Coach"
                >
                  <Flame size={15} className="text-amber-500 fill-amber-500 animate-bounce" />
                  <span className="font-black">15' AI Coach</span>
                </button>

                {/* VIP Upgrade Store Button (Desktop) */}
                <button 
                  onClick={() => { playSound('click'); setView('commercial_store'); }} 
                  className={`hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-black text-xs transition-all shadow-md ${
                    progress.isVip
                      ? 'bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 shadow-amber-200'
                      : 'bg-gradient-to-r from-rose-500 to-amber-500 text-white shadow-rose-200 hover:scale-105 animate-pulse'
                  }`}
                  title="Cửa hàng VIP & Nâng cấp bản quyền"
                >
                  <Crown size={14} className={progress.isVip ? 'fill-slate-950' : 'text-white'} />
                  <span>{progress.isVip ? 'Gói VIP' : 'VIP (-50%)'}</span>
                </button>

                <div className="w-px h-6 bg-slate-200 mx-0.5 hidden sm:block" />

                <button
                  onClick={() => { playSound('click'); setView('profile'); }}
                  className={`p-2 rounded-xl transition-colors ${
                    view === 'profile'
                      ? 'bg-indigo-600 text-white'
                      : isDarkTheme
                      ? 'hover:bg-white/10 text-slate-200'
                      : 'hover:bg-slate-100 text-slate-600'
                  }`}
                  title="Hồ sơ cá nhân"
                >
                  <UserIcon size={18} />
                </button>
                <button
                  onClick={() => { playSound('click'); setView('settings'); }}
                  className={`p-2 rounded-xl transition-colors hidden sm:block ${
                    view === 'settings'
                      ? 'bg-indigo-600 text-white'
                      : isDarkTheme
                      ? 'hover:bg-white/10 text-slate-200'
                      : 'hover:bg-slate-100 text-slate-600'
                  }`}
                  title="Cài đặt"
                >
                  <Settings size={18} />
                </button>
                <button
                  onClick={() => { playSound('click'); logout(); }}
                  className={`p-2 rounded-xl transition-colors hidden sm:block ${
                    isDarkTheme ? 'hover:bg-red-500/20 text-red-400' : 'hover:bg-red-50 text-red-600'
                  }`}
                  title="Đăng xuất"
                >
                  <LogOut size={18} />
                </button>
              </>
            )}
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-3 sm:px-4 py-4 sm:py-6 pb-28 sm:pb-8">
        <AnimatePresence mode="wait">
          {view === 'auth' && (
            <motion.div
              key="auth"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-md mx-auto bg-white p-8 rounded-3xl shadow-xl border border-slate-100"
            >
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-lg mx-auto mb-4">
                  <BookOpen size={32} />
                </div>
                <h2 className="text-2xl font-bold">{authMode === 'login' ? 'Đăng nhập' : 'Đăng ký'}</h2>
                <p className="text-slate-500">Chinh phục 1000 từ vựng tiếng Anh</p>
              </div>

              <form onSubmit={authMode === 'login' ? handleLogin : handleRegister} className="space-y-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">Email</label>
                  <input
                    type="email"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full p-3 rounded-xl border border-slate-200 focus:border-indigo-600 outline-none transition-colors"
                    placeholder="Nhập email..."
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">Mật khẩu</label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full p-3 rounded-xl border border-slate-200 focus:border-indigo-600 outline-none transition-colors"
                    placeholder="Nhập mật khẩu..."
                    required
                  />
                </div>

                {authError && (
                  <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs sm:text-sm text-red-600 leading-relaxed text-center break-words">
                    {authError}
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold hover:bg-indigo-700 transition-colors"
                >
                  {authMode === 'login' ? 'Đăng nhập' : 'Đăng ký'}
                </button>
              </form>

              <div className="mt-4">
                <div className="relative flex items-center py-4">
                  <div className="flex-grow border-t border-slate-200"></div>
                  <span className="flex-shrink mx-4 text-slate-400 text-sm">Hoặc</span>
                  <div className="flex-grow border-t border-slate-200"></div>
                </div>

                <button
                  onClick={handleGoogleLogin}
                  className="w-full flex items-center justify-center gap-3 bg-white border border-slate-200 text-slate-700 py-3 rounded-xl font-bold hover:bg-slate-50 transition-colors"
                >
                  <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" className="w-5 h-5" />
                  Đăng nhập với Google
                </button>
              </div>

              <div className="mt-6 text-center">
                <button
                  onClick={() => setAuthMode(authMode === 'login' ? 'register' : 'login')}
                  className="text-indigo-600 font-bold hover:underline"
                >
                  {authMode === 'login' ? 'Chưa có tài khoản? Đăng ký ngay' : 'Đã có tài khoản? Đăng nhập'}
                </button>
              </div>
            </motion.div>
          )}

          {view === 'home' && (
            <motion.div 
              key="home"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8"
            >
              {/* Dual-Track Switcher & Goal Banner */}
              <div className="flex flex-wrap items-center justify-between gap-2.5 bg-white/95 backdrop-blur-md p-2 sm:p-2.5 rounded-2xl border border-slate-200 shadow-sm text-slate-900">
                <div className="flex items-center gap-1.5 overflow-x-auto">
                  {(
                    [
                      { id: 'toeic', label: '🎯 TOEIC L&R (0→990)' },
                      { id: 'vstep', label: '🎓 VSTEP B1–C1' },
                      { id: 'general', label: '🗣️ Từ Vựng & Giao Tiếp' }
                    ] as const
                  ).map(t => {
                    const isActive = (progress.activeTrack || 'toeic') === t.id;
                    return (
                      <button
                        key={t.id}
                        onClick={() => {
                          playSound('click');
                          syncProgress({ activeTrack: t.id, onboardingCompleted: true });
                        }}
                        className={`px-3 sm:px-4 py-2 rounded-xl font-black text-xs whitespace-nowrap transition-all ${
                          isActive
                            ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200'
                            : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                        }`}
                      >
                        {t.label}
                      </button>
                    );
                  })}
                </div>

                <button
                  onClick={() => { playSound('click'); setIsOnboardingOpen(true); }}
                  className="px-3 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 font-black text-xs flex items-center gap-1.5 transition-all active:scale-95"
                >
                  <Target size={14} className="text-amber-600" />
                  <span>Đổi Mục Tiêu ({progress.toeicTargetScore || 600}+)</span>
                </button>
              </div>

              {(progress.activeTrack || 'toeic') === 'toeic' ? (
                /* TOEIC L&R COMMAND HERO */
                <div className="bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-2xl relative overflow-hidden border border-indigo-500/30">
                  <div className="relative z-10 max-w-4xl space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-500/20 backdrop-blur-md rounded-full text-xs font-bold text-indigo-200 border border-indigo-400/30">
                        <Headphones size={14} className="text-cyan-300" />
                        <span>TOEIC L&R COMMAND CENTER • MULTI-ACCENT US/UK/AU/CA</span>
                      </div>
                      <button
                        onClick={() => { playSound('click'); setView('toeic_readiness'); }}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 hover:bg-emerald-500/30 text-xs font-black transition-all"
                      >
                        <ShieldCheck size={14} className="text-emerald-300" />
                        <span>Độ Sẵn Sàng Đầu Ra: {toeicReadiness.overallReadinessPct}% ({toeicReadiness.passedGatesCount}/4 cổng)</span>
                      </button>
                    </div>

                    <div>
                      <h2 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
                        Chinh Phục Mục Tiêu {progress.toeicTargetScore || 600}+ TOEIC Listening & Reading
                      </h2>
                      <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mt-2">
                        Lộ trình nâng cấp 5 cấp bậc từ Nền tảng 350+ đến Đỉnh cao 990 • Sniper Part 5 trong 15s • Boss Battle bảo vệ tim • Thi thử CBT Split-Pane chấm chuẩn thang ETS (10–990) và Kiểm Định Cổng Đầu Ra.
                      </p>
                    </div>

                    {/* TOEIC Quick Telemetry Bar */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      <div className="p-3 rounded-2xl bg-white/5 border border-white/10 text-center">
                        <div className="text-amber-400 font-black text-lg">
                          Cấp {progress.toeicTier || 1} / 5
                        </div>
                        <p className="text-[10px] text-slate-400 font-bold uppercase">Bậc Lộ Trình</p>
                      </div>
                      <div className="p-3 rounded-2xl bg-white/5 border border-white/10 text-center">
                        <div className="text-cyan-300 font-black text-lg">
                          {progress.toeicHistory && progress.toeicHistory.length > 0
                            ? `${progress.toeicHistory[0].totalScore}/990`
                            : progress.toeicDiagnostic
                            ? `~${progress.toeicDiagnostic.estimatedScore}`
                            : 'Chưa đo'}
                        </div>
                        <p className="text-[10px] text-slate-400 font-bold uppercase">Điểm Hiện Tại</p>
                      </div>
                      <div className="p-3 rounded-2xl bg-white/5 border border-white/10 text-center">
                        <div className="text-emerald-400 font-black text-lg">
                          {toeicReadiness.overallReadinessPct}%
                        </div>
                        <p className="text-[10px] text-slate-400 font-bold uppercase">Readiness Gate</p>
                      </div>
                      <div className="p-3 rounded-2xl bg-white/5 border border-white/10 text-center">
                        <div className="text-rose-400 font-black text-lg">
                          {progress.sniperBestCombo || 0}x Blitz
                        </div>
                        <p className="text-[10px] text-slate-400 font-bold uppercase">Kỷ Lục Sniper</p>
                      </div>
                    </div>

                    {/* TOEIC Action CTAs */}
                    <div className="flex flex-wrap gap-2.5 pt-1">
                      <button
                        onClick={() => {
                          playSound('click');
                          setTrainerLaunchConfig({ part: 5, tier: progress.toeicTier || 1, mode: 'sniper' });
                          setView('toeic_part_trainer');
                        }}
                        className="bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-300 hover:to-orange-300 text-slate-950 px-5 py-3 rounded-2xl font-black text-xs sm:text-sm flex items-center gap-2 transition-all shadow-xl shadow-amber-500/20 active:scale-95"
                      >
                        <Zap size={17} className="fill-slate-950" />
                        <span>Bắn Tỉa Part 5 (15s Blitz)</span>
                      </button>

                      <button
                        onClick={() => { playSound('click'); setView('toeic_diagnostic'); }}
                        className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-3 rounded-2xl font-black text-xs sm:text-sm flex items-center gap-2 transition-all shadow-lg active:scale-95"
                      >
                        <BarChart3 size={17} />
                        <span>Đo Trình Độ (15')</span>
                      </button>

                      <button
                        onClick={() => { playSound('click'); setView('toeic_exam'); }}
                        className="bg-white/10 hover:bg-white/20 text-white px-4 py-3 rounded-2xl font-bold text-xs sm:text-sm flex items-center gap-2 transition-all border border-white/20"
                      >
                        <Award size={17} className="text-amber-300" />
                        <span>Phòng Thi Thử CBT</span>
                      </button>

                      <button
                        onClick={() => { playSound('click'); setView('toeic_readiness'); }}
                        className="bg-white/10 hover:bg-white/20 text-white px-4 py-3 rounded-2xl font-bold text-xs sm:text-sm flex items-center gap-2 transition-all border border-white/20"
                      >
                        <ShieldCheck size={17} className="text-emerald-400" />
                        <span>Kiểm Định Đầu Ra</span>
                      </button>

                      <button
                        onClick={() => { playSound('click'); setView('toeic_planner'); }}
                        className="bg-white/10 hover:bg-white/20 text-white px-4 py-3 rounded-2xl font-bold text-xs sm:text-sm flex items-center gap-2 transition-all border border-white/20"
                      >
                        <Calendar size={17} className="text-cyan-300" />
                        <span>Kế Hoạch 30–90 Ngày</span>
                      </button>

                      <button
                        onClick={() => { playSound('click'); setView('daily_review'); }}
                        className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 px-4 py-3 rounded-2xl font-black text-xs sm:text-sm flex items-center gap-2 transition-all shadow-lg active:scale-95"
                      >
                        <RotateCcw size={16} />
                        <span>
                          Ôn Từ Hằng Ngày ({vocabHealth.recentCount} Mới • {vocabHealth.forgettingRiskCount} Sắp quên)
                        </span>
                      </button>

                      <button
                        onClick={() => { playSound('click'); setView('library'); }}
                        className="bg-white/10 hover:bg-white/20 text-white px-4 py-3 rounded-2xl font-bold text-xs sm:text-sm flex items-center gap-2 transition-all border border-white/20"
                      >
                        <Library size={16} className="text-indigo-300" />
                        <span>Thư Viện ({vocabHealth.totalInLibrary})</span>
                      </button>
                    </div>
                  </div>
                  <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/15 rounded-full -mr-20 -mt-20 blur-3xl pointer-events-none" />
                  <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-indigo-500/20 rounded-full -mb-20 blur-3xl pointer-events-none" />
                </div>
              ) : (
                /* VSTEP / GENERAL Hero Banner */
                <div className="bg-gradient-to-r from-indigo-950 via-slate-900 to-purple-950 rounded-3xl p-6 sm:p-8 text-white shadow-2xl relative overflow-hidden border border-indigo-500/20">
                  <div className="relative z-10 max-w-3xl space-y-4">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-500/20 backdrop-blur-md rounded-full text-xs font-bold text-indigo-300 border border-indigo-500/30">
                      <Sparkles size={14} className="text-yellow-400 animate-pulse" />
                      <span>AI ENGLISH COACH • HỌC ĐÚNG ĐIỂM YẾU, NHỚ LÂU, NÓI ĐƯỢC</span>
                    </div>

                    <h2 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
                      Chinh Phục 4 Kỹ Năng & Chứng Chỉ VSTEP B1-B2-C1
                    </h2>
                    <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                      Vòng lặp Micro-learning 15 phút khép kín kết hợp Truy hồi chủ động (Retrieval Practice), Sổ tay điểm yếu (Weakness Engine) và mô phỏng thi máy tính CBT chuẩn Bộ GD&ĐT với AI Groq siêu tốc.
                    </p>

                    {/* Learner Quick Metrics Bar */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 py-1">
                      <div className="p-2.5 rounded-2xl bg-white/5 border border-white/10 text-center">
                        <div className="flex items-center justify-center gap-1 text-amber-400 font-black text-lg">
                          <Flame size={18} className="fill-amber-400" />
                          <span>{progress.streak || 0} ngày</span>
                        </div>
                        <p className="text-[10px] text-slate-400 font-bold uppercase">Chuỗi Streak</p>
                      </div>

                      <div className="p-2.5 rounded-2xl bg-white/5 border border-white/10 text-center">
                        <div className="flex items-center justify-center gap-1 text-yellow-400 font-black text-lg">
                          <Zap size={18} className="fill-yellow-400" />
                          <span>{progress.xp || 0} XP</span>
                        </div>
                        <p className="text-[10px] text-slate-400 font-bold uppercase">Kinh nghiệm</p>
                      </div>

                      <div className="p-2.5 rounded-2xl bg-white/5 border border-white/10 text-center">
                        <div className="text-indigo-400 font-black text-lg">
                          {progress.placementResult?.cefrLevel || stats.level.split(' ')[0]}
                        </div>
                        <p className="text-[10px] text-slate-400 font-bold uppercase">Trình độ CEFR</p>
                      </div>

                      <div className="p-2.5 rounded-2xl bg-white/5 border border-white/10 text-center">
                        <div className="text-rose-400 font-black text-lg">
                          {(progress.weaknesses || []).filter(w => !w.mastered).length} điểm
                        </div>
                        <p className="text-[10px] text-slate-400 font-bold uppercase">Sổ điểm yếu</p>
                      </div>
                    </div>
                    
                    {/* Action CTAs */}
                    <div className="flex flex-wrap gap-3 pt-2">
                      <button 
                        onClick={() => setView('daily_session')}
                        className="bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-300 hover:to-orange-300 text-slate-950 px-6 py-3 rounded-2xl font-black text-xs sm:text-sm flex items-center gap-2 transition-all shadow-xl shadow-amber-500/20 hover:scale-[1.02]"
                      >
                        <Flame size={18} className="fill-slate-950" />
                        <span>Bắt đầu phiên 15' AI Coach (+50 XP)</span>
                      </button>
                      <button 
                        onClick={() => setView('placement_test')}
                        className="bg-white/10 hover:bg-white/20 text-white px-5 py-3 rounded-2xl font-bold text-xs sm:text-sm flex items-center gap-2 transition-all border border-white/20"
                      >
                        <Target size={18} className="text-emerald-400" />
                        Test đầu vào & Radar Chart
                      </button>
                      <button 
                        onClick={() => setView('weakness_notebook')}
                        className="bg-white/10 hover:bg-white/20 text-white px-4 py-3 rounded-2xl font-bold text-xs sm:text-sm flex items-center gap-1.5 transition-all border border-white/20"
                      >
                        <AlertCircle size={16} className="text-rose-400" />
                        Sổ điểm yếu
                      </button>
                      <button 
                        onClick={() => setView('stories_reader')}
                        className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white px-5 py-3 rounded-2xl font-bold text-xs sm:text-sm flex items-center gap-2 transition-all shadow-xl shadow-purple-500/20"
                      >
                        <BookOpen size={18} className="text-yellow-300" />
                        <span>Truyện Song Ngữ</span>
                      </button>
                      <button 
                        onClick={() => setView('neuro_hub')}
                        className="bg-gradient-to-r from-amber-500 to-rose-500 hover:from-amber-400 hover:to-rose-400 text-white px-5 py-3 rounded-2xl font-bold text-xs sm:text-sm flex items-center gap-2 transition-all shadow-xl shadow-amber-500/20"
                      >
                        <Zap size={18} className="text-yellow-200 fill-yellow-200" />
                        <span>Neuro Hub 60s</span>
                      </button>
                      <button 
                        onClick={startReview}
                        className="bg-white/10 hover:bg-white/20 text-white px-4 py-3 rounded-2xl font-bold text-xs sm:text-sm flex items-center gap-1.5 transition-all border border-white/20"
                      >
                        <RotateCcw size={16} />
                        Ôn từ vựng
                      </button>
                    </div>
                  </div>
                  <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/20 rounded-full -mr-20 -mt-20 blur-3xl pointer-events-none" />
                  <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-indigo-500/20 rounded-full -mb-20 blur-3xl pointer-events-none" />
                </div>
              )}

              {/* DOPAMINE QUICK LAUNCH BAR */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                <div 
                  onClick={() => { playSound('click'); setView('swipe_vocab'); }}
                  className="p-3.5 rounded-2xl bg-gradient-to-r from-amber-500/15 to-orange-500/15 border-2 border-amber-400 hover:border-amber-500 cursor-pointer transition-all active:scale-95 shadow-sm flex items-center justify-between group"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center font-bold shadow-md shadow-amber-200">
                      <Zap size={20} className="fill-white" />
                    </div>
                    <div>
                      <span className="text-[9px] font-black uppercase text-amber-700 bg-amber-100 px-1.5 py-0.2 rounded-md">HOT</span>
                      <h4 className="text-xs font-black text-slate-900 group-hover:text-amber-600 transition-colors">Lướt Thẻ 5s</h4>
                    </div>
                  </div>
                  <ChevronRight size={16} className="text-slate-400 group-hover:translate-x-0.5 transition-transform" />
                </div>

                <div 
                  onClick={() => { playSound('click'); setView('cards_gacha'); }}
                  className="p-3.5 rounded-2xl bg-gradient-to-r from-purple-500/15 to-indigo-500/15 border-2 border-purple-400 hover:border-purple-500 cursor-pointer transition-all active:scale-95 shadow-sm flex items-center justify-between group"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-xl bg-purple-600 text-white flex items-center justify-center font-bold shadow-md shadow-purple-200">
                      <Gift size={20} />
                    </div>
                    <div>
                      <span className="text-[9px] font-black uppercase text-purple-700 bg-purple-100 px-1.5 py-0.2 rounded-md">{progress.gems ?? 60} Ngọc</span>
                      <h4 className="text-xs font-black text-slate-900 group-hover:text-purple-600 transition-colors">Rương Báu SSR</h4>
                    </div>
                  </div>
                  <ChevronRight size={16} className="text-slate-400 group-hover:translate-x-0.5 transition-transform" />
                </div>

                <div 
                  onClick={() => { playSound('click'); setView('leaderboard'); }}
                  className="p-3.5 rounded-2xl bg-gradient-to-r from-yellow-500/15 to-amber-500/15 border-2 border-yellow-400 hover:border-yellow-500 cursor-pointer transition-all active:scale-95 shadow-sm flex items-center justify-between group"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-xl bg-yellow-500 text-white flex items-center justify-center font-bold shadow-md shadow-yellow-200">
                      <Trophy size={20} />
                    </div>
                    <div>
                      <span className="text-[9px] font-black uppercase text-yellow-800 bg-yellow-100 px-1.5 py-0.2 rounded-md">Bảng Vàng</span>
                      <h4 className="text-xs font-black text-slate-900 group-hover:text-yellow-600 transition-colors">Đấu Hạng Tuần</h4>
                    </div>
                  </div>
                  <ChevronRight size={16} className="text-slate-400 group-hover:translate-x-0.5 transition-transform" />
                </div>

                <div 
                  onClick={() => { playSound('click'); setView('cards_gacha'); }}
                  className="p-3.5 rounded-2xl bg-gradient-to-r from-emerald-500/15 to-teal-500/15 border-2 border-emerald-400 hover:border-emerald-500 cursor-pointer transition-all active:scale-95 shadow-sm flex items-center justify-between group"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold shadow-md shadow-emerald-200 text-base">
                      {equippedCard ? equippedCard.badgeEmoji : '🎴'}
                    </div>
                    <div>
                      <span className="text-[9px] font-black uppercase text-emerald-800 bg-emerald-100 px-1.5 py-0.2 rounded-md">
                        {equippedCard ? `Buff +${equippedCard.perkValue}% XP` : 'Chưa có'}
                      </span>
                      <h4 className="text-xs font-black text-slate-900 truncate max-w-[90px] group-hover:text-emerald-600 transition-colors">
                        {equippedCard ? equippedCard.title : 'Trang bị thẻ'}
                      </h4>
                    </div>
                  </div>
                  <ChevronRight size={16} className="text-slate-400 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </div>

              {/* DAILY DOPAMINE QUESTS TRACKER */}
              <div className="p-4 sm:p-5 rounded-3xl bg-white border border-slate-200 shadow-md space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-amber-400 to-orange-500 text-white flex items-center justify-center shadow-md shadow-orange-200">
                      <Target size={16} />
                    </div>
                    <div>
                      <h4 className="text-sm font-black text-slate-900">Săn Thưởng Nhiệm Vụ Hôm Nay</h4>
                      <p className="text-[11px] text-slate-500">Hoàn thành để nhận Ngọc Tinh Thể mở rương SSR</p>
                    </div>
                  </div>

                  <span className="text-xs font-black text-amber-600 bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200">
                    Cập nhật 00:00 mỗi ngày
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                  {[
                    {
                      id: 'quest_swipe',
                      title: 'Lướt 10 từ thẻ Swipe Vocab',
                      current: progress.totalSwipedWords || 0,
                      target: 10,
                      rewardXp: 30,
                      rewardGems: 2,
                      actionView: 'swipe_vocab'
                    },
                    {
                      id: 'quest_combo',
                      title: 'Đạt Combo x5 liên tiếp',
                      current: progress.maxCombo || 0,
                      target: 5,
                      rewardXp: 40,
                      rewardGems: 3,
                      actionView: 'swipe_vocab'
                    },
                    {
                      id: 'quest_coach',
                      title: 'Hoàn thành phiên 15\' Daily Coach',
                      current: (progress.todayMinutesSpent || 0) >= 15 ? 1 : 0,
                      target: 1,
                      rewardXp: 50,
                      rewardGems: 5,
                      actionView: 'daily_session'
                    },
                    {
                      id: 'quest_streak',
                      title: 'Duy trì chuỗi Streak hôm nay',
                      current: (progress.streak || 0) > 0 ? 1 : 0,
                      target: 1,
                      rewardXp: 25,
                      rewardGems: 1,
                      actionView: 'home'
                    }
                  ].map(quest => {
                    const isCompleted = quest.current >= quest.target;
                    const isClaimed = (progress.completedQuests || []).includes(quest.id);

                    const handleClaim = (e: React.MouseEvent) => {
                      e.stopPropagation();
                      if (!isCompleted || isClaimed) return;
                      soundFx.playCoinShower(6);
                      syncProgress({
                        xp: (progress.xp || 0) + quest.rewardXp,
                        gems: (progress.gems || 60) + quest.rewardGems,
                        completedQuests: [...(progress.completedQuests || []), quest.id]
                      });
                    };

                    return (
                      <div 
                        key={quest.id}
                        className={`p-3 rounded-2xl border transition-all flex items-center justify-between gap-3 ${
                          isClaimed
                            ? 'bg-slate-50 border-slate-200/60 opacity-60'
                            : isCompleted
                            ? 'bg-amber-50/60 border-amber-300 ring-1 ring-amber-300 shadow-sm'
                            : 'bg-white border-slate-200'
                        }`}
                      >
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-1">
                            <h5 className="text-xs font-bold text-slate-800 truncate">{quest.title}</h5>
                            <span className="text-[10px] font-black text-slate-500 font-mono">
                              {Math.min(quest.current, quest.target)}/{quest.target}
                            </span>
                          </div>

                          {/* Progress bar */}
                          <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                            <div 
                              className={`h-full rounded-full transition-all ${
                                isCompleted ? 'bg-emerald-500' : 'bg-indigo-600'
                              }`}
                              style={{ width: `${Math.min((quest.current / quest.target) * 100, 100)}%` }}
                            />
                          </div>

                          <div className="flex items-center gap-2 mt-1 text-[10px] font-bold text-slate-500">
                            <span className="text-amber-600">+{quest.rewardXp} XP</span>
                            <span className="text-cyan-600">+{quest.rewardGems} Ngọc</span>
                          </div>
                        </div>

                        {/* Claim or Go button */}
                        {isClaimed ? (
                          <span className="px-2.5 py-1 rounded-xl bg-slate-200 text-slate-500 font-black text-[10px]">
                            Đã nhận
                          </span>
                        ) : isCompleted ? (
                          <button
                            onClick={handleClaim}
                            className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-amber-600 hover:to-yellow-500 text-slate-950 font-black text-xs shadow-md shadow-amber-300/50 active:scale-95 transition-all"
                          >
                            Nhận
                          </button>
                        ) : (
                          <button
                            onClick={() => { playSound('click'); setView(quest.actionView as any); }}
                            className="px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-indigo-600 font-bold text-xs active:scale-95 transition-all"
                          >
                            Làm
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* TOEIC 5-TIER WINDING SKILL ROADMAP (Active in TOEIC Track) */}
              {(progress.activeTrack || 'toeic') === 'toeic' && (
                <ToeicRoadmapView
                  progress={progress}
                  onStartPartDrill={(cfg) => {
                    playSound('click');
                    setTrainerLaunchConfig(cfg);
                    setView('toeic_part_trainer');
                  }}
                  onStartVocabSwipe={(tier, nodeId) => {
                    playSound('click');
                    setSwipeLaunchConfig({ tier, nodeId });
                    setView('swipe_vocab');
                  }}
                  onCompleteNode={handleCompleteRoadmapNode}
                  onEnrollVocabBatch={(vocabIds, nodeId) => enrollWordsBatch(vocabIds, 3, 'toeic_roadmap', nodeId)}
                />
              )}

              {/* LIST HOLDER: CATEGORY SEGMENTED FILTER */}
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h3 className={`text-xl font-black flex items-center gap-2 ${isDarkTheme ? 'text-white' : 'text-slate-800'}`}>
                      <Layers size={22} className="text-indigo-500" />
                      Phân Hệ Tính Năng & Kho Luyện Tập ENGPRO
                    </h3>
                    <p className={`text-xs mt-0.5 ${isDarkTheme ? 'text-slate-300' : 'text-slate-500'}`}>
                      Chọn nhóm tính năng bằng thanh danh mục để học tập tập trung và khoa học nhất
                    </p>
                  </div>

                  <span className="text-xs font-bold text-slate-600 self-start sm:self-auto bg-slate-100 px-3 py-1 rounded-full">
                    {homeCategory === 'all' ? '22 Chế Độ Toàn Diện' : 'Đang Lọc Theo Nhóm'}
                  </span>
                </div>

                {/* List Holder Tabs */}
                <div className="bg-white/95 backdrop-blur-xl p-1.5 sm:p-2 rounded-2xl sm:rounded-3xl border border-slate-200/80 shadow-md flex items-center gap-1.5 sm:gap-2 overflow-x-auto">
                  {[
                    { id: 'all', label: '🌟 Tất Cả' },
                    { id: 'toeic', label: '🎯 Hệ Sinh Thái TOEIC L&R' },
                    { id: 'dopamine', label: '⚡ Đấu Trường & Dopamine' },
                    { id: 'core', label: '🧭 Lộ Trình Cốt Lõi' },
                    { id: 'exam', label: '🏆 Luyện Thi & Giám Khảo AI' },
                    { id: 'neuro', label: '🧠 Não Bộ & Đọc Hiểu' },
                    { id: 'vip', label: '🎁 Cửa Hàng & Sự Kiện VIP' }
                  ].map(cat => {
                    const isActive = homeCategory === cat.id;
                    return (
                      <button
                        key={cat.id}
                        onClick={() => { playSound('click'); setHomeCategory(cat.id as any); }}
                        className={`px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl sm:rounded-2xl font-black text-xs whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer ${
                          isActive
                            ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200 scale-[1.02]'
                            : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                        }`}
                      >
                        <span>{cat.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Cards Grid Filtered By Category */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {/* Category: TOEIC L&R ECOSYSTEM */}
                  {(homeCategory === 'all' || homeCategory === 'toeic') && (
                    <>
                      {/* Card: TOEIC Part 1-7 Multi-Mode Trainer */}
                      <div
                        onClick={() => {
                          playSound('click');
                          setTrainerLaunchConfig({ part: 'all', tier: progress.toeicTier || 1, mode: 'drill' });
                          setView('toeic_part_trainer');
                        }}
                        className="p-5 bg-gradient-to-br from-indigo-50/90 via-blue-50/80 to-cyan-50/90 rounded-3xl border-2 border-indigo-400 hover:border-indigo-600 hover:shadow-2xl hover:-translate-y-1 transition-all cursor-pointer group space-y-3"
                      >
                        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-600 to-cyan-600 text-white flex items-center justify-center font-bold group-hover:scale-110 transition-transform shadow-lg shadow-indigo-200">
                          <Headphones size={24} />
                        </div>
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-black text-indigo-700 uppercase tracking-wider">Luyện Chuyên Sâu Part 1–7</span>
                            <span className="text-[10px] bg-indigo-600 text-white font-black px-2 py-0.5 rounded-full">4 Giọng Nghe</span>
                          </div>
                          <h4 className="font-black text-slate-900 text-base mt-1 group-hover:text-indigo-600 transition-colors">
                            Part 1–7 Trainer & Bắn Tỉa Sniper 15s
                          </h4>
                          <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                            Luyện nghe đa giọng US/UK/AU/CA, đọc Split-Pane kèm Highlight dẫn chứng, đấu Boss 3 tim và săn tốc độ Part 5 dưới 5 giây/câu.
                          </p>
                        </div>
                      </div>

                      {/* Card: TOEIC Diagnostic Assessment */}
                      <div
                        onClick={() => { playSound('click'); setView('toeic_diagnostic'); }}
                        className="p-5 bg-white rounded-3xl border-2 border-cyan-300 hover:border-cyan-500 hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer group space-y-3"
                      >
                        <div className="w-12 h-12 rounded-2xl bg-cyan-50 text-cyan-600 flex items-center justify-center font-bold group-hover:scale-110 transition-transform">
                          <BarChart3 size={24} />
                        </div>
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-black text-cyan-700 uppercase tracking-wider">Đánh Giá Trình Độ 10–990</span>
                            <span className="text-[10px] bg-cyan-100 text-cyan-800 font-black px-2 py-0.5 rounded-full">15 Phút</span>
                          </div>
                          <h4 className="font-black text-slate-900 text-base mt-1 group-hover:text-cyan-700 transition-colors">
                            Đo Trình Độ TOEIC Diagnostic Test
                          </h4>
                          <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                            18 câu quét toàn diện Part 1–7, ước lượng điểm ETS (±25), quy đổi CEFR, biểu đồ tốc độ và tự động xếp bậc lộ trình.
                          </p>
                        </div>
                      </div>

                      {/* Card: TOEIC CBT Exam Room */}
                      <div
                        onClick={() => { playSound('click'); setView('toeic_exam'); }}
                        className="p-5 bg-white rounded-3xl border-2 border-amber-300 hover:border-amber-500 hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer group space-y-3"
                      >
                        <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold group-hover:scale-110 transition-transform">
                          <Award size={24} />
                        </div>
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-black text-amber-700 uppercase tracking-wider">Thi Thử Chuẩn ETS</span>
                            <span className="text-[10px] bg-amber-400 text-slate-950 font-black px-2 py-0.5 rounded-full">Thang 990</span>
                          </div>
                          <h4 className="font-black text-slate-900 text-base mt-1 group-hover:text-amber-700 transition-colors">
                            Phòng Thi TOEIC CBT (Mini & Marathon)
                          </h4>
                          <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                            Chế độ Strict khóa nghe 1 lượt, phiếu tô OMR, canh nhịp 10-8-55 cho Reading và biểu đồ tiến hóa điểm qua từng lần thi.
                          </p>
                        </div>
                      </div>

                      {/* Card: Outcome Readiness Gate */}
                      <div
                        onClick={() => { playSound('click'); setView('toeic_readiness'); }}
                        className="p-5 bg-gradient-to-br from-emerald-50/90 to-teal-50/80 rounded-3xl border-2 border-emerald-400 hover:border-emerald-600 hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer group space-y-3"
                      >
                        <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center font-bold group-hover:scale-110 transition-transform shadow-md shadow-emerald-200">
                          <ShieldCheck size={24} />
                        </div>
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-black text-emerald-700 uppercase tracking-wider">Đảm Bảo Đầu Ra</span>
                            <span className="text-[10px] bg-emerald-600 text-white font-black px-2 py-0.5 rounded-full">{toeicReadiness.overallReadinessPct}% Ready</span>
                          </div>
                          <h4 className="font-black text-slate-900 text-base mt-1 group-hover:text-emerald-700 transition-colors">
                            Cổng Kiểm Định Chuẩn Đầu Ra (Readiness Gate)
                          </h4>
                          <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                            Kiểm tra 4 cổng bắt buộc (Thi CBT, Độ phủ Part 1–7, Từ vựng cốt lõi, Tốc độ Part 5) & tự động kê đơn vá lỗ hổng 1 chạm.
                          </p>
                        </div>
                      </div>

                      {/* Card: TOEIC Strategic Study Planner */}
                      <div
                        onClick={() => { playSound('click'); setView('toeic_planner'); }}
                        className="p-5 bg-white rounded-3xl border-2 border-violet-300 hover:border-violet-500 hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer group space-y-3"
                      >
                        <div className="w-12 h-12 rounded-2xl bg-violet-50 text-violet-600 flex items-center justify-center font-bold group-hover:scale-110 transition-transform">
                          <Calendar size={24} />
                        </div>
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-black text-violet-700 uppercase tracking-wider">Chiến Lược Học & Thi</span>
                            <span className="text-[10px] bg-violet-100 text-violet-800 font-black px-2 py-0.5 rounded-full">30/45/60/90 Ngày</span>
                          </div>
                          <h4 className="font-black text-slate-900 text-base mt-1 group-hover:text-violet-700 transition-colors">
                            Kế Hoạch Ôn Luyện & Chiến Thuật Phòng Thi
                          </h4>
                          <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                            Lịch trình từng ngày tới ngày thi thật, Playbook chia giờ 10-8-55 phút và chiến lược hồi sức 7 ngày nước rút trước kỳ thi.
                          </p>
                        </div>
                      </div>
                    </>
                  )}
                  {/* Category: DOPAMINE & ARENA */}
                  {(homeCategory === 'all' || homeCategory === 'dopamine') && (
                    <>
                      {/* Card: TikTok Swipe Vocab Lab */}
                      <div 
                        onClick={() => setView('swipe_vocab')}
                        className="p-5 bg-gradient-to-br from-amber-500/15 via-orange-500/10 to-yellow-500/20 rounded-3xl border-2 border-amber-400 hover:border-amber-500 hover:shadow-2xl hover:-translate-y-1 transition-all cursor-pointer group space-y-3 relative overflow-hidden"
                      >
                        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-500 text-white flex items-center justify-center font-bold group-hover:scale-110 transition-transform shadow-lg shadow-amber-300">
                          <Zap size={24} className="fill-white" />
                        </div>
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-black text-amber-700 uppercase tracking-wider">Vuốt Thẻ Thần Tốc</span>
                            <span className="text-[10px] bg-gradient-to-r from-amber-500 to-rose-500 text-white font-black px-2 py-0.5 rounded-full shadow-sm">Fever x2 XP</span>
                          </div>
                          <h4 className="font-black text-slate-900 text-base mt-1 group-hover:text-amber-600 transition-colors">
                            TikTok Lướt Thẻ Não Bộ (Swipe Vocab)
                          </h4>
                          <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                            Cơ chế vuốt siêu tốc 1 tay chuẩn mobile: Nghe phát âm native, xem ngữ cảnh, bung câu đố phản xạ 5s và bùng nổ trạng thái Cuồng Nộ Dopamine!
                          </p>
                        </div>
                      </div>

                      {/* Card: Gacha Mystery Chest */}
                      <div 
                        onClick={() => setView('cards_gacha')}
                        className="p-5 bg-gradient-to-br from-purple-500/15 via-indigo-500/10 to-pink-500/20 rounded-3xl border-2 border-purple-400 hover:border-purple-500 hover:shadow-2xl hover:-translate-y-1 transition-all cursor-pointer group space-y-3 relative overflow-hidden"
                      >
                        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-600 text-white flex items-center justify-center font-bold group-hover:scale-110 transition-transform shadow-lg shadow-purple-300">
                          <Gift size={24} />
                        </div>
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-black text-purple-700 uppercase tracking-wider">Thẻ Bài Độc Bản</span>
                            <span className="text-[10px] bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-black px-2 py-0.5 rounded-full shadow-sm">SSR 👑</span>
                          </div>
                          <h4 className="font-black text-slate-900 text-base mt-1 group-hover:text-purple-600 transition-colors">
                            Rương Báu Tri Thức & Album Thẻ SSR
                          </h4>
                          <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                            Mở rương bí ẩn thu thập 20 thẻ thành ngữ & cụm từ độc bản (SSR, SR, R). Trang bị thẻ để nhận buff tăng 25% XP vĩnh viễn và khiên bảo vệ Streak!
                          </p>
                        </div>
                      </div>

                      {/* Card: Diamond Rank League */}
                      <div 
                        onClick={() => setView('leaderboard')}
                        className="p-5 bg-gradient-to-br from-yellow-500/15 via-amber-500/10 to-orange-500/20 rounded-3xl border-2 border-yellow-400 hover:border-yellow-500 hover:shadow-2xl hover:-translate-y-1 transition-all cursor-pointer group space-y-3 relative overflow-hidden"
                      >
                        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-yellow-400 to-amber-500 text-slate-950 flex items-center justify-center font-bold group-hover:scale-110 transition-transform shadow-lg shadow-yellow-300">
                          <Trophy size={24} />
                        </div>
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-black text-yellow-800 uppercase tracking-wider">Đấu Hạng Tuần</span>
                            <span className="text-[10px] bg-amber-400 text-slate-950 font-black px-2 py-0.5 rounded-full shadow-sm">Top 3 Thăng Hạng</span>
                          </div>
                          <h4 className="font-black text-slate-900 text-base mt-1 group-hover:text-yellow-600 transition-colors">
                            Đấu Hạng Kim Cương & Bảng Vàng
                          </h4>
                          <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                            Tranh tài cùng 15 người học cùng bảng đấu. Vươn lên top 3 để thăng hạng Đồng → Bạc → Vàng → Bạch Kim → Kim Cương và săn thưởng Ngọc Tinh Thể!
                          </p>
                        </div>
                      </div>
                    </>
                  )}

                  {/* Category: CORE */}
                  {(homeCategory === 'all' || homeCategory === 'core') && (
                    <>
                      {/* Card: 15-Minute Daily Session */}
                      <div 
                        onClick={() => setView('daily_session')}
                        className="p-5 bg-gradient-to-br from-indigo-50/80 to-purple-50/80 rounded-3xl border-2 border-indigo-300 hover:border-indigo-600 hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer group space-y-3 relative overflow-hidden"
                      >
                        <div className="w-12 h-12 rounded-2xl bg-indigo-600 text-white flex items-center justify-center font-bold group-hover:scale-110 transition-transform shadow-lg shadow-indigo-200">
                          <Flame size={24} className="fill-white" />
                        </div>
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-black text-indigo-700 uppercase tracking-wider">Lộ Trình Cốt Lõi</span>
                            <span className="text-[10px] bg-amber-400 text-slate-950 font-black px-2 py-0.5 rounded-full shadow-sm">+50 XP</span>
                          </div>
                          <h4 className="font-black text-slate-900 text-base mt-1 group-hover:text-indigo-600 transition-colors">
                            Phiên Học Chuẩn 15 Phút (Daily Coach)
                          </h4>
                          <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                            Ôn SRS 5 từ sắp quên (có gợi ý) → Nạp 5 từ mới trong 1 chủ đề → Nghe người thật → Luyện nói AI → Sửa lỗi & Nói lại nâng điểm.
                          </p>
                        </div>
                      </div>

                      {/* Card: Placement Test */}
                      <div 
                        onClick={() => setView('placement_test')}
                        className="p-5 bg-white rounded-3xl border border-slate-200 hover:border-indigo-500 hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer group space-y-3"
                      >
                        <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold group-hover:scale-110 transition-transform">
                          <Target size={24} />
                        </div>
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-black text-emerald-600 uppercase tracking-wider">Lộ Trình Cốt Lõi</span>
                            <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full">Radar Chart</span>
                          </div>
                          <h4 className="font-black text-slate-800 text-base mt-1 group-hover:text-indigo-600 transition-colors">
                            Placement Test 10 Phút & Hồ Sơ Năng Lực
                          </h4>
                          <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                            Chẩn đoán 5 trụ cột: Từ vựng, Ngữ pháp, Nghe, Đọc, Nói; dựng biểu đồ mạng nhện SVG và định vị bậc CEFR.
                          </p>
                        </div>
                      </div>

                      {/* Card: Active Vocab Lab */}
                      <div 
                        onClick={startReview}
                        className="p-5 bg-white rounded-3xl border border-slate-200 hover:border-indigo-500 hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer group space-y-3"
                      >
                        <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold group-hover:scale-110 transition-transform">
                          <Sparkles size={24} />
                        </div>
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-black text-purple-600 uppercase tracking-wider">Lộ Trình Cốt Lõi</span>
                            <span className="text-[10px] bg-purple-100 text-purple-800 font-bold px-2 py-0.5 rounded-full">Active Recall</span>
                          </div>
                          <h4 className="font-black text-slate-800 text-base mt-1 group-hover:text-indigo-600 transition-colors">
                            Thử Thách Từ Vựng Chủ Động (Active Vocab)
                          </h4>
                          <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                            Điền chữ thiếu, ghép chữ xáo trộn, điền câu ngữ cảnh & AI chấm câu; có nút "Tôi đã biết" để bỏ qua không ôn tập.
                          </p>
                        </div>
                      </div>
                    </>
                  )}

                  {/* Category: EXAM & AI EXAMINER */}
                  {(homeCategory === 'all' || homeCategory === 'exam') && (
                    <>
                      {/* Card: Live Speaking 1:1 Voice Call */}
                      <div 
                        onClick={() => setView('live_speaking_1on1')}
                        className="p-5 bg-gradient-to-br from-rose-50/90 via-pink-50/60 to-purple-50/80 rounded-3xl border-2 border-rose-300 hover:border-rose-500 hover:shadow-2xl hover:-translate-y-1 transition-all cursor-pointer group space-y-3 relative overflow-hidden"
                      >
                        <div className="w-12 h-12 rounded-2xl bg-rose-600 text-white flex items-center justify-center font-bold group-hover:scale-110 transition-transform shadow-lg shadow-rose-200">
                          <PhoneCall size={24} className="animate-pulse" />
                        </div>
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-black text-rose-700 uppercase tracking-wider">Giám Khảo Bản Xứ</span>
                            <span className="text-[10px] bg-rose-200 text-rose-900 font-black px-2 py-0.5 rounded-full">Live Call 1:1</span>
                          </div>
                          <h4 className="font-black text-slate-900 text-base mt-1 group-hover:text-rose-600 transition-colors">
                            Hội Thoại Trực Tiếp 1:1 Giám Khảo AI
                          </h4>
                          <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                            Gọi thoại thời gian thực cùng Dr. Sarah Jenkins (VSTEP C1) & Alex Rivera (Mỹ). Nhận diện giọng nói liên tục không ngắt quãng.
                          </p>
                        </div>
                      </div>

                      {/* Card: VSTEP CBT Exam */}
                      <div 
                        onClick={() => setView('vstep_exam')}
                        className="p-5 bg-white rounded-3xl border border-slate-200 hover:border-indigo-500 hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer group space-y-3"
                      >
                        <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold group-hover:scale-110 transition-transform">
                          <Award size={24} />
                        </div>
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-black text-amber-600 uppercase tracking-wider">Luyện Thi VSTEP</span>
                            <span className="text-[10px] bg-amber-100 text-amber-800 font-bold px-2 py-0.5 rounded-full">CBT Chuẩn Format</span>
                          </div>
                          <h4 className="font-black text-slate-800 text-base mt-1 group-hover:text-indigo-600 transition-colors">
                            Đề Thi Thử VSTEP Chuẩn Format
                          </h4>
                          <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                            Đầy đủ 4 kỹ năng Nghe, Nói, Đọc, Viết có đồng hồ đếm ngược, tự động chấm điểm và công cụ AI giải thích câu sai.
                          </p>
                        </div>
                      </div>

                      {/* Card: Speaking Lab */}
                      <div 
                        onClick={() => setView('speaking_lab')}
                        className="p-5 bg-white rounded-3xl border border-slate-200 hover:border-indigo-500 hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer group space-y-3"
                      >
                        <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center font-bold group-hover:scale-110 transition-transform">
                          <Mic size={24} />
                        </div>
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-black text-rose-600 uppercase tracking-wider">Luyện Thi VSTEP</span>
                            <span className="text-[10px] bg-rose-100 text-rose-800 font-bold px-2 py-0.5 rounded-full">Part 1-3</span>
                          </div>
                          <h4 className="font-black text-slate-800 text-base mt-1 group-hover:text-indigo-600 transition-colors">
                            Phòng Luyện Nói VSTEP AI
                          </h4>
                          <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                            Ghi âm micro liên tục có đo mức âm lượng âm thanh, không tự ngắt khi ngập ngừng, chấm độ trôi chảy & từ vựng.
                          </p>
                        </div>
                      </div>

                      {/* Card: AI Writing Studio */}
                      <div 
                        onClick={() => setView('writing_lab')}
                        className="p-5 bg-white rounded-3xl border border-slate-200 hover:border-indigo-500 hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer group space-y-3"
                      >
                        <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold group-hover:scale-110 transition-transform">
                          <PenTool size={24} />
                        </div>
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-black text-blue-600 uppercase tracking-wider">Luyện Thi VSTEP</span>
                            <span className="text-[10px] bg-blue-100 text-blue-800 font-bold px-2 py-0.5 rounded-full">Task 1 & 2</span>
                          </div>
                          <h4 className="font-black text-slate-800 text-base mt-1 group-hover:text-indigo-600 transition-colors">
                            Xưởng Luyện Viết VSTEP AI
                          </h4>
                          <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                            Chấm điểm bài luận và thư tín theo 4 tiêu chí rubric, sửa từng câu sai và cung cấp bài văn mẫu nâng band B2/C1.
                          </p>
                        </div>
                      </div>

                      {/* Card: Dictation Lab */}
                      <div 
                        onClick={() => setView('dictation')}
                        className="p-5 bg-white rounded-3xl border border-slate-200 hover:border-indigo-500 hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer group space-y-3"
                      >
                        <div className="w-12 h-12 rounded-2xl bg-cyan-50 text-cyan-600 flex items-center justify-center font-bold group-hover:scale-110 transition-transform">
                          <Headphones size={24} />
                        </div>
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-black text-cyan-600 uppercase tracking-wider">Luyện Thi VSTEP</span>
                            <span className="text-[10px] bg-cyan-100 text-cyan-800 font-bold px-2 py-0.5 rounded-full">Diff Check</span>
                          </div>
                          <h4 className="font-black text-slate-800 text-base mt-1 group-hover:text-indigo-600 transition-colors">
                            Chép Chính Tả (Dictation Lab)
                          </h4>
                          <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                            Nghe câu văn ngữ cảnh học thuật và gõ lại từng từ, hệ thống đối soát tự động từ đúng/sai giúp bắt âm chuẩn xác.
                          </p>
                        </div>
                      </div>

                      {/* Card: AI Roleplay Chat */}
                      <div 
                        onClick={() => setView('ai_chat')}
                        className="p-5 bg-white rounded-3xl border border-slate-200 hover:border-indigo-500 hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer group space-y-3"
                      >
                        <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold group-hover:scale-110 transition-transform">
                          <Bot size={24} />
                        </div>
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-black text-indigo-600 uppercase tracking-wider">Trợ Lý AI</span>
                            <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full">Groq 70B</span>
                          </div>
                          <h4 className="font-black text-slate-800 text-base mt-1 group-hover:text-indigo-600 transition-colors">
                            Giao Tiếp Nhập Vai Thời Gian Thực
                          </h4>
                          <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                            Thực hành phỏng vấn, du lịch, nhà hàng hoặc giao tiếp tự do. AI phản hồi giọng đọc, sửa ngữ pháp tức thì.
                          </p>
                        </div>
                      </div>
                    </>
                  )}

                  {/* Category: NEURO & READING */}
                  {(homeCategory === 'all' || homeCategory === 'neuro') && (
                    <>
                      {/* Card: Interactive Bilingual Stories */}
                      <div 
                        onClick={() => setView('stories_reader')}
                        className="p-5 bg-gradient-to-br from-purple-50/90 to-indigo-50/90 rounded-3xl border-2 border-purple-300 hover:border-purple-600 hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer group space-y-3 relative overflow-hidden"
                      >
                        <div className="w-12 h-12 rounded-2xl bg-purple-600 text-white flex items-center justify-center font-bold group-hover:scale-110 transition-transform shadow-lg shadow-purple-200">
                          <BookOpen size={24} />
                        </div>
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-black text-purple-700 uppercase tracking-wider">Đọc Hiểu Não Bộ</span>
                            <span className="text-[10px] bg-purple-100 text-purple-900 font-bold px-2 py-0.5 rounded-full">Song Ngữ</span>
                          </div>
                          <h4 className="font-black text-slate-900 text-base mt-1 group-hover:text-purple-600 transition-colors">
                            Thư Viện Truyện Song Ngữ & Audio Karaoke
                          </h4>
                          <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                            Sherlock Holmes, Hoàng Tử Bé, Gatsby, Alice; nghe giọng đọc tự nhiên, chạm tra từ IPA & 1-click lưu vào chu kỳ Spaced Repetition.
                          </p>
                        </div>
                      </div>

                      {/* Card: Neuro-Learning Hub */}
                      <div 
                        onClick={() => setView('neuro_hub')}
                        className="p-5 bg-gradient-to-br from-amber-50/90 to-rose-50/90 rounded-3xl border-2 border-amber-300 hover:border-amber-600 hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer group space-y-3 relative overflow-hidden"
                      >
                        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-rose-500 text-white flex items-center justify-center font-bold group-hover:scale-110 transition-transform shadow-lg shadow-amber-200">
                          <Zap size={24} className="fill-white" />
                        </div>
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-black text-amber-700 uppercase tracking-wider">Tập Trung & Phản Xạ</span>
                            <span className="text-[10px] bg-amber-400 text-slate-950 font-black px-2 py-0.5 rounded-full">Neuro Hub</span>
                          </div>
                          <h4 className="font-black text-slate-900 text-base mt-1 group-hover:text-amber-600 transition-colors">
                            Đấu Trường Phản Xạ 60s & Pomodoro Lo-Fi
                          </h4>
                          <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                            Speed Blitz 60s x3 Combo, Grammar Duel 90s, Pomodoro âm thanh sóng não Alpha 10Hz và mở Rương bí ẩn hàng ngày.
                          </p>
                        </div>
                      </div>

                      {/* Card: Weakness Engine */}
                      <div 
                        onClick={() => setView('weakness_notebook')}
                        className="p-5 bg-white rounded-3xl border border-slate-200 hover:border-indigo-500 hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer group space-y-3"
                      >
                        <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center font-bold group-hover:scale-110 transition-transform">
                          <AlertCircle size={24} />
                        </div>
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-black text-rose-600 uppercase tracking-wider">Sửa Lỗi Cá Nhân Hóa</span>
                            <span className="text-[10px] bg-rose-100 text-rose-800 font-bold px-2 py-0.5 rounded-full">Adaptive Drill</span>
                          </div>
                          <h4 className="font-black text-slate-800 text-base mt-1 group-hover:text-indigo-600 transition-colors">
                            Sổ Tay Điểm Yếu Thông Minh
                          </h4>
                          <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                            Tự động gom lỗi phát âm /s/, /ed/, lỗi ngữ pháp thì/giới từ và từ vựng hay quên; luyện tập phục hồi bằng AI.
                          </p>
                        </div>
                      </div>
                    </>
                  )}

                  {/* Category: VIP STORE & EVENTS */}
                  {(homeCategory === 'all' || homeCategory === 'vip') && (
                    <>
                      {/* Card: Commercial VIP Store */}
                      <div 
                        onClick={() => setView('commercial_store')}
                        className="p-5 bg-gradient-to-br from-amber-500/10 via-rose-500/10 to-indigo-500/10 rounded-3xl border-2 border-amber-400 hover:border-amber-500 hover:shadow-2xl hover:-translate-y-1 transition-all cursor-pointer group space-y-3 relative overflow-hidden"
                      >
                        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-yellow-400 text-slate-950 flex items-center justify-center font-bold group-hover:scale-110 transition-transform shadow-lg shadow-amber-300">
                          <Crown size={24} className="fill-slate-950" />
                        </div>
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-black text-amber-700 uppercase tracking-wider">Bản Quyền Độc Quyền</span>
                            <span className="text-[10px] bg-amber-400 text-slate-950 font-black px-2 py-0.5 rounded-full">Giảm 50%</span>
                          </div>
                          <h4 className="font-black text-slate-900 text-base mt-1 group-hover:text-amber-600 transition-colors">
                            Cửa Hàng Nâng Cấp VIP VietQR
                          </h4>
                          <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                            Mở khóa không giới hạn AI Live Speaking 1:1, Chấm Writing VSTEP chi tiết, quét mã VietQR tự động kích hoạt trong 3s.
                          </p>
                        </div>
                      </div>

                      {/* Card: Lucky Spin Wheel */}
                      <div 
                        onClick={() => setIsLuckySpinOpen(true)}
                        className="p-5 bg-gradient-to-br from-purple-500/10 via-pink-500/10 to-amber-500/10 rounded-3xl border-2 border-purple-400 hover:border-purple-500 hover:shadow-2xl hover:-translate-y-1 transition-all cursor-pointer group space-y-3 relative overflow-hidden"
                      >
                        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-600 text-white flex items-center justify-center font-bold group-hover:scale-110 transition-transform shadow-lg shadow-purple-200">
                          <Gift size={24} />
                        </div>
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-black text-purple-700 uppercase tracking-wider">Sự Kiện Hằng Ngày</span>
                            <span className="text-[10px] bg-purple-500 text-white font-black px-2 py-0.5 rounded-full">Quay Miễn Phí</span>
                          </div>
                          <h4 className="font-black text-slate-900 text-base mt-1 group-hover:text-purple-600 transition-colors">
                            Vòng Quay May Mắn Thần Kỳ
                          </h4>
                          <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                            Quay mỗi ngày nhận 1 ngày VIP, khiên Streak Freeze, +500 XP hoặc Voucher giảm giá 70% khóa học.
                          </p>
                        </div>
                      </div>

                      {/* Card: Welcome Gift Box */}
                      <div 
                        onClick={() => setView('commercial_store')}
                        className="p-5 bg-gradient-to-br from-emerald-500/10 via-teal-500/10 to-cyan-500/10 rounded-3xl border-2 border-emerald-400 hover:border-emerald-500 hover:shadow-2xl hover:-translate-y-1 transition-all cursor-pointer group space-y-3 relative overflow-hidden"
                      >
                        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-500 text-white flex items-center justify-center font-bold group-hover:scale-110 transition-transform shadow-lg shadow-emerald-200">
                          <Sparkles size={24} />
                        </div>
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-black text-emerald-700 uppercase tracking-wider">Quà Tặng Tân Thủ</span>
                            <span className="text-[10px] bg-emerald-500 text-white font-black px-2 py-0.5 rounded-full">Miễn Phí</span>
                          </div>
                          <h4 className="font-black text-slate-900 text-base mt-1 group-hover:text-emerald-600 transition-colors">
                            Hộp Quà Tân Thủ & Flash Sale 24h
                          </h4>
                          <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                            Mở rương nhận 3 ngày trải nghiệm VIP, nhận tài liệu 500 Collocations độc quyền và ưu đãi giờ vàng.
                          </p>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <Play size={20} className="text-indigo-600" />
                  Chọn chủ đề học
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {topics.map((topic) => {
                    const level = progress.topicProgress[topic] || 1;
                    return (
                      <button
                        key={topic}
                        onClick={() => startTopic(topic)}
                        className="bg-white p-5 rounded-2xl border border-slate-200 hover:border-indigo-300 hover:shadow-md transition-all flex items-center justify-between group"
                      >
                        <div className="text-left">
                          <p className="font-bold text-lg group-hover:text-indigo-600 transition-colors">{topic}</p>
                          <p className="text-sm text-slate-500">Cấp độ hiện tại: {level}/3</p>
                        </div>
                        <ChevronRight className="text-slate-300 group-hover:text-indigo-600 group-hover:translate-x-1 transition-all" />
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}

          {view === 'topic' && selectedTopic && (
            <motion.div 
              key="topic"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <button onClick={() => setView('home')} className="text-indigo-600 font-medium flex items-center gap-1">
                ← Quay lại
              </button>
              <h2 className="text-3xl font-bold">{selectedTopic}</h2>
              <div className="grid grid-cols-1 gap-4">
                {[1, 2, 3].map((lvl) => {
                  const currentReached = progress.topicProgress[selectedTopic] || 1;
                  const isLocked = lvl > currentReached;
                  return (
                    <button
                      key={lvl}
                      disabled={isLocked}
                      onClick={() => startLevel(lvl)}
                      className={`p-6 rounded-2xl border flex items-center justify-between transition-all ${
                        isLocked 
                          ? 'bg-slate-100 border-slate-200 opacity-60 cursor-not-allowed' 
                          : 'bg-white border-slate-200 hover:border-indigo-600 hover:shadow-lg'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl ${
                          isLocked ? 'bg-slate-200 text-slate-400' : 'bg-indigo-100 text-indigo-600'
                        }`}>
                          {lvl}
                        </div>
                        <div className="text-left">
                          <p className="font-bold text-lg">Level {lvl}</p>
                          <p className="text-sm text-slate-500">
                            {lvl === 1 ? 'Cơ bản' : lvl === 2 ? 'Trung bình' : 'Nâng cao'}
                          </p>
                        </div>
                      </div>
                      {isLocked ? (
                        <Settings size={20} className="text-slate-400" />
                      ) : (
                        <Trophy size={20} className={lvl < currentReached ? 'text-yellow-500' : 'text-slate-300'} />
                      )}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}

          {view === 'game' && currentGameWords.length > 0 && (
            <motion.div 
              key="game"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-2xl mx-auto space-y-8"
            >
              {gameState !== 'finished' ? (
                <>
                  <div className="flex items-center justify-between">
                    <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden mr-4">
                      <div 
                        className="h-full bg-indigo-600 transition-all duration-500" 
                        style={{ width: `${((currentWordIndex + 1) / currentGameWords.length) * 100}%` }}
                      />
                    </div>
                    <span className="text-sm font-bold text-slate-500">
                      {currentWordIndex + 1} / {currentGameWords.length}
                    </span>
                  </div>

                  <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 text-center space-y-6 relative">
                    <button 
                      onClick={() => setShowSkipModal(true)}
                      className="absolute top-4 right-4 p-2 text-slate-400 hover:text-indigo-600 transition-colors"
                      title="Bỏ qua từ này"
                    >
                      <SkipForward size={24} />
                    </button>

                    <AnimatePresence mode="wait">
                      <motion.div
                        key={gameState + currentWordIndex + (feedback === 'correct' ? 'correct' : '')}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="space-y-6"
                      >
                        {feedback === 'correct' ? (
                          <div className="space-y-6 py-4">
                            <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                              <CheckCircle2 size={48} />
                            </div>
                            <h3 className="text-3xl font-bold text-green-600">Chính xác!</h3>
                            
                            {currentGameWords[currentWordIndex].sentences && currentGameWords[currentWordIndex].sentences![currentGameWords[currentWordIndex].sentenceIndex] && (
                              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 space-y-3">
                                <p className="text-2xl font-bold text-slate-800">
                                  {currentGameWords[currentWordIndex].sentences![currentGameWords[currentWordIndex].sentenceIndex]}
                                </p>
                                <p className="text-lg text-slate-500 italic">
                                  {currentGameWords[currentWordIndex].translations?.[currentGameWords[currentWordIndex].sentenceIndex]}
                                </p>
                                <button 
                                  onClick={() => speak(currentGameWords[currentWordIndex].sentences![currentGameWords[currentWordIndex].sentenceIndex])}
                                  className="flex items-center gap-2 text-indigo-600 font-bold mx-auto hover:underline"
                                >
                                  <Volume2 size={20} />
                                  Nghe cả câu
                                </button>
                              </div>
                            )}

                            <button 
                              onClick={handleNextAfterCorrect}
                              className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-bold text-lg hover:bg-indigo-700 transition-colors"
                            >
                              Tiếp theo
                            </button>
                          </div>
                        ) : (
                          <>
                            {gameState === 'learning' && (
                              <div className="space-y-4">
                                <h3 className="text-5xl font-black text-indigo-600">{currentGameWords[currentWordIndex].word}</h3>
                                {currentGameWords[currentWordIndex].ipa && (
                                  <p className="text-2xl font-medium text-slate-400 font-mono">{currentGameWords[currentWordIndex].ipa}</p>
                                )}
                                <p className="text-xl text-slate-500 italic">({currentGameWords[currentWordIndex].type})</p>
                                <p className="text-2xl font-medium">{currentGameWords[currentWordIndex].meaning}</p>
                                
                                {currentGameWords[currentWordIndex].sentences && currentGameWords[currentWordIndex].sentences![currentGameWords[currentWordIndex].sentenceIndex] && (
                                  <div className="bg-indigo-50 p-4 rounded-xl text-indigo-800 font-medium">
                                    "{currentGameWords[currentWordIndex].sentences![currentGameWords[currentWordIndex].sentenceIndex]}"
                                  </div>
                                )}

                                <button 
                                  onClick={() => speak(currentGameWords[currentWordIndex].word)}
                                  className="p-4 bg-indigo-50 text-indigo-600 rounded-full hover:bg-indigo-100 transition-colors"
                                >
                                  <Volume2 size={32} />
                                </button>
                                <div className="pt-6">
                                  <button 
                                    onClick={() => setGameState('quiz')}
                                    className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-bold text-lg hover:bg-indigo-700 transition-colors"
                                  >
                                    Bắt đầu bài tập
                                  </button>
                                </div>
                              </div>
                            )}

                            {gameState === 'quiz' && (
                              <div className="space-y-6">
                                <p className="text-xl text-slate-500">Chọn nghĩa đúng của từ:</p>
                                <h3 className="text-4xl font-black text-indigo-600">{currentGameWords[currentWordIndex].word}</h3>
                                {currentGameWords[currentWordIndex].ipa && (
                                  <p className="text-xl font-medium text-slate-400 font-mono">{currentGameWords[currentWordIndex].ipa}</p>
                                )}
                                
                                {currentGameWords[currentWordIndex].sentences && currentGameWords[currentWordIndex].sentences![currentGameWords[currentWordIndex].sentenceIndex] && (
                                  <div className="text-lg text-slate-600 italic">
                                    "{currentGameWords[currentWordIndex].sentences![currentGameWords[currentWordIndex].sentenceIndex].replace(new RegExp(currentGameWords[currentWordIndex].word, 'gi'), '_____')}"
                                  </div>
                                )}

                                <div className="grid grid-cols-1 gap-3">
                                  {[
                                    currentGameWords[currentWordIndex].meaning,
                                    ...vocabulary
                                      .filter(v => v.id !== currentGameWords[currentWordIndex].id)
                                      .sort(() => Math.random() - 0.5)
                                      .slice(0, 3)
                                      .map(v => v.meaning)
                                  ].sort(() => Math.random() - 0.5).map((opt, i) => (
                                    <button
                                      key={i}
                                      onClick={() => handleAnswer(opt === currentGameWords[currentWordIndex].meaning ? currentGameWords[currentWordIndex].word : 'wrong')}
                                      className="bg-white border-2 border-slate-200 p-4 rounded-xl font-bold text-lg hover:border-indigo-600 transition-all"
                                    >
                                      {opt}
                                    </button>
                                  ))}
                                </div>
                              </div>
                            )}

                            {gameState === 'input' && (
                              <div className="space-y-6">
                                <p className="text-xl text-slate-500">Nhập từ tiếng Anh cho nghĩa này:</p>
                                <h3 className="text-4xl font-black text-indigo-600">{currentGameWords[currentWordIndex].meaning}</h3>
                                
                                {currentGameWords[currentWordIndex].sentences && currentGameWords[currentWordIndex].sentences![currentGameWords[currentWordIndex].sentenceIndex] && (
                                  <div className="text-lg text-slate-600 italic">
                                    "{currentGameWords[currentWordIndex].sentences![currentGameWords[currentWordIndex].sentenceIndex].replace(new RegExp(currentGameWords[currentWordIndex].word, 'gi'), '_____')}"
                                  </div>
                                )}

                                <input 
                                  autoFocus
                                  type="text"
                                  value={answer}
                                  onChange={(e) => setAnswer(e.target.value)}
                                  onKeyDown={(e) => e.key === 'Enter' && handleAnswer(answer)}
                                  placeholder="Nhập từ..."
                                  className="w-full p-4 text-center text-2xl font-bold border-b-4 border-indigo-200 focus:border-indigo-600 outline-none transition-colors"
                                />
                                <button 
                                  onClick={() => handleAnswer(answer)}
                                  className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-bold text-lg"
                                >
                                  Kiểm tra
                                </button>
                              </div>
                            )}

                            {gameState === 'listening' && (
                              <div className="space-y-6">
                                <p className="text-xl text-slate-500">Nghe và chọn từ đúng:</p>
                                <button 
                                  onClick={() => speak(currentGameWords[currentWordIndex].word)}
                                  className="p-8 bg-indigo-50 text-indigo-600 rounded-full hover:bg-indigo-100 transition-colors mx-auto block"
                                >
                                  <Volume2 size={48} />
                                </button>
                                <div className="grid grid-cols-2 gap-3">
                                  {[
                                    currentGameWords[currentWordIndex].word,
                                    ...vocabulary
                                      .filter(v => v.id !== currentGameWords[currentWordIndex].id)
                                      .sort(() => Math.random() - 0.5)
                                      .slice(0, 3)
                                      .map(v => v.word)
                                  ].sort(() => Math.random() - 0.5).map((opt, i) => (
                                    <button
                                      key={i}
                                      onClick={() => handleAnswer(opt)}
                                      className="p-4 rounded-xl border-2 border-slate-200 font-bold text-lg hover:border-indigo-600 transition-all"
                                    >
                                      {opt}
                                    </button>
                                  ))}
                                </div>
                              </div>
                            )}
                          </>
                        )}
                      </motion.div>
                    </AnimatePresence>

                    {feedback === 'wrong' && (
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.9 }} 
                        animate={{ opacity: 1, scale: 1 }} 
                        className="absolute inset-0 flex flex-col items-center justify-center bg-white/95 rounded-3xl p-8 text-center space-y-4 z-20"
                      >
                        <XCircle size={80} className="text-red-500" />
                        <h3 className="text-2xl font-bold text-red-600">Chưa chính xác!</h3>
                        <div className="space-y-2">
                          <p className="text-slate-500">Đáp án đúng là:</p>
                          <p className="text-3xl font-black text-indigo-600">
                            {gameState === 'quiz' ? currentGameWords[currentWordIndex].meaning : currentGameWords[currentWordIndex].word}
                          </p>
                          <p className="text-lg text-slate-600 italic">
                            {gameState === 'quiz' ? currentGameWords[currentWordIndex].word : currentGameWords[currentWordIndex].meaning}
                          </p>
                        </div>
                        <button 
                          onClick={handleNextAfterWrong}
                          className="w-full bg-slate-800 text-white py-4 rounded-2xl font-bold text-lg mt-4 hover:bg-slate-900 transition-colors"
                        >
                          Tiếp tục
                        </button>
                      </motion.div>
                    )}
                  </div>
                </>
              ) : (
                <div className="bg-white rounded-3xl p-12 shadow-xl text-center space-y-6">
                  <div className="w-24 h-24 bg-yellow-100 text-yellow-600 rounded-full flex items-center justify-center mx-auto">
                    <Trophy size={48} />
                  </div>
                  <h2 className="text-3xl font-bold">Tuyệt vời!</h2>
                  <p className="text-xl text-slate-500">Bạn đã hoàn thành bài học này.</p>
                  <div className="pt-6 space-y-3">
                    <button 
                      onClick={() => setView('home')}
                      className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-bold text-lg"
                    >
                      Về trang chủ
                    </button>
                    <button 
                      onClick={() => setView('profile')}
                      className="w-full bg-slate-100 text-slate-600 py-4 rounded-2xl font-bold text-lg"
                    >
                      Xem hồ sơ
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {(view === 'library' || view === 'daily_review') && (
            <motion.div
              key={view}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <VocabLibraryAndReview
                onBack={() => setView('home')}
                initialTab={view === 'daily_review' ? 'review' : 'library'}
                allVocabulary={vocabulary}
                customWords={user?.customWords || []}
                progress={progress}
                onGradeWord={handleGradeLibraryWord}
                onAddCustomWord={handleAddLibraryCustomWord}
                onDeleteWord={handleDeleteLibraryWord}
                onGoLearnSwipe={() => {
                  setSwipeLaunchConfig({ tier: progress.toeicTier || 1 });
                  setView('swipe_vocab');
                }}
              />
            </motion.div>
          )}

          {view === 'settings' && (
            <motion.div 
              key="settings"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              {/* Quick Theme Presets */}
              <div className={`rounded-3xl p-6 sm:p-8 border shadow-sm ${
                isDarkTheme
                  ? 'bg-slate-900/90 border-slate-700 text-slate-100'
                  : 'bg-white border-slate-200 text-slate-900'
              }`}>
                <h2 className="text-xl sm:text-2xl font-black mb-4 flex items-center gap-2">
                  <Sparkles size={22} className="text-indigo-500" /> Giao Diện Tối Ưu Độ Tương Phản (1 Chạm)
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                  {[
                    {
                      name: '☀️ Daylight Crisp',
                      desc: 'Sáng rõ ban ngày, tương phản cao',
                      backgroundColor: '#f8fafc',
                      backgroundGradient: 'linear-gradient(135deg, #f8fafc 0%, #eef2ff 100%)',
                      textColor: '#0f172a',
                      profileStyle: 'modern' as const
                    },
                    {
                      name: '🌙 Deep Slate Dark',
                      desc: 'Bảo vệ mắt ban đêm, chống lóa',
                      backgroundColor: '#0f172a',
                      backgroundGradient: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%)',
                      textColor: '#f8fafc',
                      profileStyle: 'glass' as const
                    },
                    {
                      name: '📜 Focus Sepia',
                      desc: 'Nền giấy dịu mắt khi đọc Part 7',
                      backgroundColor: '#fbf7ee',
                      backgroundGradient: 'linear-gradient(135deg, #fbf7ee 0%, #f3ead6 100%)',
                      textColor: '#292524',
                      profileStyle: 'classic' as const
                    }
                  ].map(preset => {
                    const isSelected = settings.theme.backgroundColor.toLowerCase() === preset.backgroundColor;
                    return (
                      <button
                        key={preset.name}
                        onClick={() => {
                          playSound('click');
                          const newSettings: UserSettings = {
                            ...settings,
                            theme: {
                              ...settings.theme,
                              backgroundColor: preset.backgroundColor,
                              backgroundGradient: preset.backgroundGradient,
                              textColor: preset.textColor,
                              profileStyle: preset.profileStyle
                            }
                          };
                          setSettings(newSettings);
                          syncSettings(newSettings);
                        }}
                        className={`p-4 rounded-2xl border-2 text-left transition-all ${
                          isSelected
                            ? 'border-indigo-500 ring-2 ring-indigo-300'
                            : isDarkTheme
                            ? 'border-slate-700 hover:border-slate-500 bg-slate-800/70'
                            : 'border-slate-200 hover:border-indigo-300 bg-slate-50'
                        }`}
                      >
                        <div className="font-black text-sm">{preset.name}</div>
                        <div className={`text-xs mt-1 ${isDarkTheme ? 'text-slate-300' : 'text-slate-500'}`}>
                          {preset.desc}
                        </div>
                      </button>
                    );
                  })}
                </div>

                <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                  <Palette size={20} className="text-indigo-500" /> Tùy chỉnh thủ công
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="block font-bold text-sm">Màu chữ</label>
                    <input 
                      type="color" 
                      value={settings.theme.textColor} 
                      onChange={(e) => {
                        const newSettings = { ...settings, theme: { ...settings.theme, textColor: e.target.value } };
                        setSettings(newSettings);
                        syncSettings(newSettings);
                      }}
                      className="w-full h-12 rounded-xl border border-slate-300 cursor-pointer"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block font-bold text-sm">Màu nền</label>
                    <input 
                      type="color" 
                      value={settings.theme.backgroundColor} 
                      onChange={(e) => {
                        const newSettings = { ...settings, theme: { ...settings.theme, backgroundColor: e.target.value, backgroundGradient: '' } };
                        setSettings(newSettings);
                        syncSettings(newSettings);
                      }}
                      className="w-full h-12 rounded-xl border border-slate-300 cursor-pointer"
                    />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <label className="block font-bold text-sm">Phong cách hồ sơ</label>
                    <div className="grid grid-cols-3 gap-3">
                      {(['modern', 'glass', 'classic'] as const).map(style => (
                        <button
                          key={style}
                          onClick={() => {
                            const newSettings = { ...settings, theme: { ...settings.theme, profileStyle: style } };
                            setSettings(newSettings);
                            syncSettings(newSettings);
                          }}
                          className={`py-3 rounded-xl border-2 transition-all capitalize font-bold ${
                            settings.theme.profileStyle === style
                              ? 'border-indigo-500 bg-indigo-500/20 text-indigo-600'
                              : isDarkTheme
                              ? 'border-slate-700 hover:border-slate-500 text-slate-200'
                              : 'border-slate-200 hover:border-indigo-300 text-slate-700'
                          }`}
                        >
                          {style}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className={`rounded-3xl p-6 sm:p-8 border shadow-sm ${
                isDarkTheme
                  ? 'bg-slate-900/90 border-slate-700 text-slate-100'
                  : 'bg-white border-slate-200 text-slate-900'
              }`}>
                <h2 className="text-xl sm:text-2xl font-black mb-6 flex items-center gap-2">
                  <Music size={22} className="text-indigo-500" /> Cài đặt âm thanh
                </h2>
                
                <div className="space-y-4">
                  <div className={`flex items-center justify-between p-4 rounded-2xl border ${
                    isDarkTheme ? 'bg-slate-800/80 border-slate-700' : 'bg-slate-50 border-slate-200'
                  }`}>
                    <div className="flex items-center gap-3">
                      <Volume2 size={20} className="text-indigo-500" />
                      <span className="font-bold">Hiệu ứng âm thanh</span>
                    </div>
                    <button 
                      onClick={() => {
                        const newSettings = { ...settings, audio: { ...settings.audio, soundEffectsEnabled: !settings.audio.soundEffectsEnabled } };
                        setSettings(newSettings);
                        syncSettings(newSettings);
                      }}
                      className={`w-14 h-8 rounded-full transition-colors relative ${settings.audio.soundEffectsEnabled ? 'bg-indigo-600' : 'bg-slate-400'}`}
                    >
                      <div className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-all shadow ${settings.audio.soundEffectsEnabled ? 'left-7' : 'left-1'}`} />
                    </button>
                  </div>

                  <div className={`flex items-center justify-between p-4 rounded-2xl border ${
                    isDarkTheme ? 'bg-slate-800/80 border-slate-700' : 'bg-slate-50 border-slate-200'
                  }`}>
                    <div className="flex items-center gap-3">
                      <Music size={20} className="text-indigo-500" />
                      <span className="font-bold">Nhạc nền</span>
                    </div>
                    <button 
                      onClick={() => {
                        const newSettings = { ...settings, audio: { ...settings.audio, backgroundMusicEnabled: !settings.audio.backgroundMusicEnabled } };
                        setSettings(newSettings);
                        syncSettings(newSettings);
                      }}
                      className={`w-14 h-8 rounded-full transition-colors relative ${settings.audio.backgroundMusicEnabled ? 'bg-indigo-600' : 'bg-slate-400'}`}
                    >
                      <div className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-all shadow ${settings.audio.backgroundMusicEnabled ? 'left-7' : 'left-1'}`} />
                    </button>
                  </div>

                  <div className={`space-y-3 p-4 rounded-2xl border ${
                    isDarkTheme ? 'bg-slate-800/80 border-slate-700' : 'bg-slate-50 border-slate-200'
                  }`}>
                    <div className="flex items-center justify-between">
                      <span className="font-bold">Âm lượng</span>
                      <span className="text-sm font-bold opacity-75">{Math.round(settings.audio.volume * 100)}%</span>
                    </div>
                    <input 
                      type="range" 
                      min="0" 
                      max="1" 
                      step="0.1" 
                      value={settings.audio.volume}
                      onChange={(e) => {
                        const newSettings = { ...settings, audio: { ...settings.audio, volume: parseFloat(e.target.value) } };
                        setSettings(newSettings);
                        syncSettings(newSettings);
                      }}
                      className="w-full h-2 bg-slate-300 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                    />
                  </div>
                </div>
              </div>

              <div className={`rounded-3xl p-6 sm:p-8 border shadow-sm ${
                isDarkTheme
                  ? 'bg-slate-900/90 border-slate-700 text-slate-100'
                  : 'bg-white border-slate-200 text-slate-900'
              }`}>
                <h2 className="text-xl sm:text-2xl font-black mb-6 flex items-center gap-2">
                  <ImageIcon size={22} className="text-indigo-500" /> Tùy biến hồ sơ
                </h2>
                
                <div className="space-y-5">
                  <div className="space-y-2">
                    <label className="block text-sm font-bold opacity-75">URL Ảnh đại diện</label>
                    <input 
                      type="text" 
                      value={settings.profile.avatarUrl}
                      onChange={(e) => {
                        const newSettings = { ...settings, profile: { ...settings.profile, avatarUrl: e.target.value } };
                        setSettings(newSettings);
                        syncSettings(newSettings);
                      }}
                      className={`w-full rounded-xl p-3.5 border outline-none focus:border-indigo-500 transition-colors ${
                        isDarkTheme ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'
                      }`}
                      placeholder="https://..."
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-sm font-bold opacity-75">URL Ảnh nền hồ sơ</label>
                    <input 
                      type="text" 
                      value={settings.profile.profileBackgroundUrl}
                      onChange={(e) => {
                        const newSettings = { ...settings, profile: { ...settings.profile, profileBackgroundUrl: e.target.value } };
                        setSettings(newSettings);
                        syncSettings(newSettings);
                      }}
                      className={`w-full rounded-xl p-3.5 border outline-none focus:border-indigo-500 transition-colors ${
                        isDarkTheme ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'
                      }`}
                      placeholder="https://..."
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {view === 'profile' && (
            <motion.div 
              key="profile"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-8"
            >
              <div 
                className={`rounded-3xl overflow-hidden shadow-xl border border-white/10 ${settings.theme.profileStyle === 'glass' ? 'bg-white/10 backdrop-blur-xl' : 'bg-white'}`}
                style={settings.theme.profileStyle === 'classic' ? { color: '#1e293b' } : {}}
              >
                <div 
                  className="h-32 w-full bg-cover bg-center"
                  style={{ backgroundImage: `url(${settings.profile.profileBackgroundUrl})` }}
                />
                <div className="px-8 pb-8 -mt-12 text-center">
                  <div className="relative inline-block">
                    <img 
                      src={settings.profile.avatarUrl} 
                      alt="Avatar" 
                      className="w-24 h-24 rounded-full border-4 border-white bg-white shadow-lg object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute bottom-0 right-0 w-6 h-6 bg-green-500 border-2 border-white rounded-full" />
                  </div>
                  <h2 className={`text-2xl font-bold mt-4 ${settings.theme.profileStyle === 'glass' ? 'text-white' : 'text-slate-900'}`}>
                    {user?.username}
                  </h2>
                  <p className="text-slate-500 font-medium">{stats.level}</p>
                  
                  <div className="grid grid-cols-3 gap-4 mt-8">
                    <div className={`p-4 rounded-2xl ${settings.theme.profileStyle === 'glass' ? 'bg-white/5' : 'bg-slate-50'}`}>
                      <p className="text-2xl font-black text-indigo-600">{stats.learnedCount}</p>
                      <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Đã học</p>
                    </div>
                    <div className={`p-4 rounded-2xl ${settings.theme.profileStyle === 'glass' ? 'bg-white/5' : 'bg-slate-50'}`}>
                      <p className="text-2xl font-black text-indigo-600">{stats.knownCount}</p>
                      <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Đã biết</p>
                    </div>
                    <div className={`p-4 rounded-2xl ${settings.theme.profileStyle === 'glass' ? 'bg-white/5' : 'bg-slate-50'}`}>
                      <p className="text-2xl font-black text-indigo-600">{stats.total}</p>
                      <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Tổng cộng</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className={`rounded-3xl p-8 border ${settings.theme.profileStyle === 'glass' ? 'bg-indigo-500/10 border-indigo-500/20' : 'bg-indigo-50 border-indigo-100'}`}>
                <h3 className={`text-xl font-bold mb-2 ${settings.theme.profileStyle === 'glass' ? 'text-indigo-300' : 'text-indigo-900'}`}>Đánh giá trình độ</h3>
                <p className={`${settings.theme.profileStyle === 'glass' ? 'text-indigo-100/80' : 'text-indigo-800'} leading-relaxed`}>{stats.desc}</p>
              </div>
            </motion.div>
          )}

          {view === 'vstep_exam' && (
            <motion.div key="vstep_exam" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <VstepExamRoom onBack={() => setView('home')} onSaveResult={handleVstepExamSave} />
            </motion.div>
          )}

          {view === 'ai_chat' && (
            <motion.div key="ai_chat" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <AIChatRoom onBack={() => setView('home')} />
            </motion.div>
          )}

          {view === 'writing_lab' && (
            <motion.div key="writing_lab" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <WritingStudio onBack={() => setView('home')} />
            </motion.div>
          )}

          {view === 'dictation' && (
            <motion.div key="dictation" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <DictationLab onBack={() => setView('home')} onAddXp={addXP} />
            </motion.div>
          )}

          {view === 'speaking_lab' && (
            <motion.div key="speaking_lab" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <SpeakingLab onBack={() => setView('home')} />
            </motion.div>
          )}

          {view === 'live_speaking_1on1' && (
            <motion.div key="live_speaking_1on1" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <AILiveSpeaking1on1 
                onBack={() => setView('home')} 
                onAddXp={addXP} 
                onAddWeakness={handleAddWeakness}
                userLevel={progress.placementResult?.cefrLevel || 'B1'}
              />
            </motion.div>
          )}

          {view === 'commercial_store' && (
            <motion.div key="commercial_store" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <CommercialStore
                onBack={() => setView('home')}
                onUpgradeSuccess={handleUpgradeSuccess}
                isVip={progress.isVip}
                userId={user?.email || 'STUDENT_99'}
              />
            </motion.div>
          )}

          {view === 'daily_session' && (
            <motion.div key="daily_session" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <DailySessionCoach 
                progress={progress}
                customWords={user?.customWords}
                onBack={() => setView('home')} 
                onComplete={handleDailySessionComplete} 
                onAddWeakness={handleAddWeakness} 
              />
            </motion.div>
          )}

          {view === 'weakness_notebook' && (
            <motion.div key="weakness_notebook" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <WeaknessEngine 
                weaknesses={progress.weaknesses} 
                onUpdateWeaknesses={handleUpdateWeaknesses} 
                onBack={() => setView('home')} 
                onAddXp={addXP} 
              />
            </motion.div>
          )}

          {view === 'placement_test' && (
            <motion.div key="placement_test" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <PlacementTest 
                onComplete={handlePlacementComplete} 
                onBack={() => setView('home')} 
              />
            </motion.div>
          )}

          {view === 'active_vocab' && (
            <motion.div key="active_vocab" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <ActiveVocabTrainer 
                words={currentGameWords} 
                modeTitle={selectedTopic ? `Chủ đề: ${selectedTopic} (Level ${selectedLevel})` : "Ôn Tập Từ Vựng Chủ Động"}
                onComplete={(ids, xp, skippedKnownIds = []) => {
                  addXP(xp);
                  setProgress(p => {
                    const knownSet = new Set([...(p.knownWords || []), ...skippedKnownIds]);
                    const nextLearned = Array.from(new Set([...p.learnedWords, ...ids])).filter(id => !knownSet.has(id));
                    const nextSrs = { ...(p.srsData || {}) };
                    skippedKnownIds.forEach(id => {
                      delete nextSrs[id];
                    });

                    return {
                      ...p,
                      learnedWords: nextLearned,
                      knownWords: Array.from(knownSet),
                      srsData: nextSrs,
                      ...(selectedTopic ? {
                        topicProgress: {
                          ...p.topicProgress,
                          [selectedTopic]: Math.min(3, (p.topicProgress[selectedTopic] || 1) + 1)
                        }
                      } : {})
                    };
                  });
                  playSound('finish');
                  setView('home');
                }}
                onExit={() => setView('home')}
                onWordMastered={(id) => {
                  setProgress(p => ({
                    ...p,
                    learnedWords: Array.from(new Set([...p.learnedWords, id]))
                  }));
                }}
                onWordSkippedKnown={(id) => {
                  setProgress(p => {
                    const knownSet = new Set([...(p.knownWords || []), id]);
                    const nextSrs = { ...(p.srsData || {}) };
                    delete nextSrs[id];
                    return {
                      ...p,
                      knownWords: Array.from(knownSet),
                      learnedWords: (p.learnedWords || []).filter(wId => wId !== id),
                      srsData: nextSrs
                    };
                  });
                }}
              />
            </motion.div>
          )}

          {view === 'stories_reader' && (
            <motion.div key="stories_reader" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <InteractiveReader
                onBack={() => setView('home')}
                onAddWordToLibrary={handleAddWordFromReader}
                onAddXp={addXP}
              />
            </motion.div>
          )}

          {view === 'neuro_hub' && (
            <motion.div key="neuro_hub" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <NeuroLearningHub
                progress={progress}
                customWords={user?.customWords}
                onBack={() => setView('home')}
                onAddXp={addXP}
                onNavigateToView={(targetView) => setView(targetView as any)}
              />
            </motion.div>
          )}

          {/* TOEIC L&R ECOSYSTEM VIEWS */}
          {view === 'toeic_part_trainer' && (
            <motion.div key="toeic_part_trainer" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <ToeicPartTrainer
                onBack={() => setView('home')}
                progress={progress}
                initialPart={trainerLaunchConfig.part}
                initialTier={trainerLaunchConfig.tier || progress.toeicTier || 1}
                initialMode={trainerLaunchConfig.mode || 'drill'}
                roadmapNodeId={trainerLaunchConfig.nodeId}
                onUpdateProgress={syncProgress}
                onAddWeakness={handleAddWeakness}
                onSaveVocabToLibrary={handleSaveVocabTakeaway}
              />
            </motion.div>
          )}

          {view === 'toeic_diagnostic' && (
            <motion.div key="toeic_diagnostic" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <ToeicDiagnosticTest
                onBack={() => setView('home')}
                onComplete={handleToeicDiagnosticComplete}
              />
            </motion.div>
          )}

          {view === 'toeic_exam' && (
            <motion.div key="toeic_exam" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <ToeicExamRoom
                onBack={() => setView('home')}
                progress={progress}
                onSaveExamResult={handleToeicExamSave}
                onAddWeakness={handleAddWeakness}
                onSaveVocabToLibrary={handleSaveVocabTakeaway}
              />
            </motion.div>
          )}

          {view === 'toeic_readiness' && (
            <motion.div key="toeic_readiness" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <ReadinessGateDashboard
                onBack={() => setView('home')}
                progress={progress}
                onChangeTarget={(score) => syncProgress({ toeicTargetScore: score })}
                onRemediate={handleToeicRoute}
              />
            </motion.div>
          )}

          {view === 'toeic_planner' && (
            <motion.div key="toeic_planner" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <ToeicStudyPlanner
                onBack={() => setView('home')}
                progress={progress}
                onSavePlan={handleSaveStudyPlan}
                onLaunchTask={handleToeicRoute}
              />
            </motion.div>
          )}

          {/* DOPAMINE MECHANIC 1: TIKTOK SWIPE VOCAB LAB */}
          {view === 'swipe_vocab' && (
            <motion.div key="swipe_vocab" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <SwipeVocabLab
                onBack={() => setView('home')}
                progress={progress}
                onUpdateProgress={syncProgress}
                onEquipCardBoost={equippedCardBoost}
                focusTier={swipeLaunchConfig.tier}
                roadmapNodeId={swipeLaunchConfig.nodeId}
              />
            </motion.div>
          )}

          {/* DOPAMINE MECHANIC 2: MYSTERY GACHA CHEST & SSR CARDS */}
          {view === 'cards_gacha' && (
            <motion.div key="cards_gacha" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <GachaChestCollection
                onBack={() => setView('home')}
                progress={progress}
                onUpdateProgress={syncProgress}
              />
            </motion.div>
          )}

          {/* DOPAMINE MECHANIC 3: DIAMOND RANK LEAGUE & RIVALS */}
          {view === 'leaderboard' && (
            <motion.div key="leaderboard" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <DiamondRankLeague
                onBack={() => setView('home')}
                progress={progress}
                username={user?.username || 'Bạn'}
                onNavigateToStudy={() => setView('swipe_vocab')}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* MOBILE BOTTOM APP BAR & FEATURE DRAWER */}
      {user && view !== 'auth' && (
        <MobileBottomNav
          currentView={view}
          onSelectView={(v) => { playSound('click'); setView(v); }}
          gemsCount={progress.gems ?? 60}
          streakCount={progress.streak ?? 0}
          hasFreeSpin={(progress.freeSpinsAvailable || 0) > 0}
          isVip={progress.isVip}
          activeTrack={progress.activeTrack || 'toeic'}
        />
      )}

      {/* Skip Modal */}
      <AnimatePresence>
        {showSkipModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white rounded-3xl p-8 max-w-sm w-full shadow-2xl text-center space-y-6"
            >
              <h3 className="text-2xl font-bold">Bỏ qua từ này?</h3>
              <p className="text-slate-500">Bạn có muốn thêm từ này vào thư viện để học sau không?</p>
              <div className="grid grid-cols-1 gap-3">
                <button 
                  onClick={() => handleSkip(true)}
                  className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-bold"
                >
                  Có, thêm vào thư viện
                </button>
                <button 
                  onClick={() => handleSkip(false)}
                  className="w-full bg-slate-100 text-slate-600 py-4 rounded-2xl font-bold"
                >
                  Không, tôi đã biết từ này
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      {/* LUCKY SPIN WHEEL MODAL */}
      <LuckySpinWheel
        isOpen={isLuckySpinOpen}
        onClose={() => setIsLuckySpinOpen(false)}
        onClaimPrize={handleClaimSpinPrize}
        lastSpinTimestamp={progress.lastDailySpin}
        freeSpinsAvailable={progress.freeSpinsAvailable}
      />

      {/* VIP PAYWALL MODAL */}
      <VipPaywallModal
        isOpen={isPaywallOpen}
        onClose={() => setIsPaywallOpen(false)}
        onOpenStore={() => setView('commercial_store')}
        featureTitle={paywallFeature.title}
        featureDesc={paywallFeature.desc}
      />

      {/* GOAL ONBOARDING MODAL */}
      <OnboardingGoalModal
        isOpen={Boolean(user && view !== 'auth' && isOnboardingOpen)}
        initialTrack={progress.activeTrack || 'toeic'}
        initialTarget={progress.toeicTargetScore || 600}
        initialDailyMins={progress.dailyGoalMins || 30}
        canClose={Boolean(progress.onboardingCompleted)}
        onClose={() => setIsOnboardingOpen(false)}
        onComplete={handleOnboardingComplete}
      />

      {/* PWA 1-CLICK MOBILE INSTALLATION BANNER */}
      <InstallAppBanner />
    </div>
  );
}
