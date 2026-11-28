import { ToeicAccent } from '../types';

export interface DialogueTurn {
  speaker: string;
  gender: 'male' | 'female';
  accent: ToeicAccent;
  text: string;
  textVi?: string;
}

const ACCENT_BCP47: Record<ToeicAccent, string> = {
  US: 'en-US',
  UK: 'en-GB',
  AU: 'en-AU',
  CA: 'en-CA'
};

const MALE_VOICE_HINTS = ['david', 'mark', 'daniel', 'george', 'james', 'ryan', 'guy', 'male', 'arthur', 'richard', 'liam'];
const FEMALE_VOICE_HINTS = ['zira', 'samantha', 'hazel', 'susan', 'karen', 'catherine', 'aria', 'jenny', 'female', 'libby', 'sonia', 'natasha', 'clara'];

/**
 * Resolves the best OS speech synthesis voice matching a TOEIC accent & speaker gender.
 * Falls back cleanly to lang tag + pitch modulation when distinct OS voices aren't installed.
 */
export function selectVoiceForProfile(
  voices: SpeechSynthesisVoice[],
  accent: ToeicAccent,
  gender: 'male' | 'female'
): { voice: SpeechSynthesisVoice | null; lang: string; pitch: number } {
  const targetLang = ACCENT_BCP47[accent];
  const langLower = targetLang.toLowerCase();

  // Filter voices matching exact accent first, then any English voice
  const accentMatches = voices.filter(v => v.lang.toLowerCase().replace('_', '-').startsWith(langLower));
  const pool = accentMatches.length > 0
    ? accentMatches
    : voices.filter(v => v.lang.toLowerCase().startsWith('en'));

  const hints = gender === 'male' ? MALE_VOICE_HINTS : FEMALE_VOICE_HINTS;
  const matchedByGender = pool.find(v => hints.some(h => v.name.toLowerCase().includes(h)));

  if (matchedByGender) {
    return {
      voice: matchedByGender,
      lang: targetLang,
      pitch: gender === 'male' ? 0.95 : 1.05
    };
  }

  // Fallback: pick distinct index from English pool + stronger pitch separation
  const fallbackVoice = pool.length > 1
    ? pool[gender === 'male' ? 0 : Math.min(1, pool.length - 1)]
    : (pool[0] || null);

  return {
    voice: fallbackVoice,
    lang: targetLang,
    pitch: gender === 'male' ? 0.86 : 1.14
  };
}

class MultiAccentAudioController {
  private isStopped = false;
  private cachedVoices: SpeechSynthesisVoice[] = [];
  private activeTimer: ReturnType<typeof setTimeout> | null = null;

  private loadVoices(): Promise<SpeechSynthesisVoice[]> {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return Promise.resolve([]);
    }
    const current = window.speechSynthesis.getVoices();
    if (current.length > 0) {
      this.cachedVoices = current;
      return Promise.resolve(current);
    }
    return new Promise(resolve => {
      const handleVoices = () => {
        this.cachedVoices = window.speechSynthesis.getVoices();
        window.speechSynthesis.removeEventListener('voiceschanged', handleVoices);
        resolve(this.cachedVoices);
      };
      window.speechSynthesis.addEventListener('voiceschanged', handleVoices);
      // Safety timeout so browsers without voiceschanged never hang
      setTimeout(() => {
        window.speechSynthesis.removeEventListener('voiceschanged', handleVoices);
        this.cachedVoices = window.speechSynthesis.getVoices();
        resolve(this.cachedVoices);
      }, 300);
    });
  }

  stop() {
    this.isStopped = true;
    if (this.activeTimer) {
      clearTimeout(this.activeTimer);
      this.activeTimer = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }

  async speakSingle(
    text: string,
    options?: {
      accent?: ToeicAccent;
      gender?: 'male' | 'female';
      rate?: number;
      onEnd?: () => void;
    }
  ) {
    this.stop();
    this.isStopped = false;
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      options?.onEnd?.();
      return;
    }

    const voices = await this.loadVoices();
    if (this.isStopped) return;

    const accent = options?.accent || 'US';
    const gender = options?.gender || 'female';
    const rate = options?.rate ?? 1.0;

    const profile = selectVoiceForProfile(voices, accent, gender);
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = profile.lang;
    utterance.pitch = profile.pitch;
    utterance.rate = Math.max(0.7, Math.min(1.35, rate));
    if (profile.voice) {
      utterance.voice = profile.voice;
    }

    utterance.onend = () => {
      if (!this.isStopped) options?.onEnd?.();
    };
    utterance.onerror = () => {
      if (!this.isStopped) options?.onEnd?.();
    };

    window.speechSynthesis.speak(utterance);
  }

  /**
   * Sequentially speaks multiple dialogue turns (Part 3 conversations or Part 1/2 option sequences)
   * with natural speaker pauses and turn callbacks.
   */
  async playDialogueTurns(
    turns: DialogueTurn[],
    options?: {
      rate?: number;
      pauseBetweenMs?: number;
      onTurnStart?: (index: number, turn: DialogueTurn) => void;
      onComplete?: () => void;
    }
  ) {
    this.stop();
    this.isStopped = false;

    if (typeof window === 'undefined' || !('speechSynthesis' in window) || turns.length === 0) {
      options?.onComplete?.();
      return;
    }

    const voices = await this.loadVoices();
    const rate = options?.rate ?? 1.0;
    const pauseMs = options?.pauseBetweenMs ?? 380;

    const playIndex = (idx: number) => {
      if (this.isStopped || idx >= turns.length) {
        if (!this.isStopped) options?.onComplete?.();
        return;
      }

      const turn = turns[idx];
      options?.onTurnStart?.(idx, turn);

      const profile = selectVoiceForProfile(voices, turn.accent, turn.gender);
      const utterance = new SpeechSynthesisUtterance(turn.text);
      utterance.lang = profile.lang;
      utterance.pitch = profile.pitch;
      utterance.rate = Math.max(0.7, Math.min(1.35, rate));
      if (profile.voice) {
        utterance.voice = profile.voice;
      }

      const advance = () => {
        if (this.isStopped) return;
        this.activeTimer = setTimeout(() => playIndex(idx + 1), pauseMs);
      };

      utterance.onend = advance;
      utterance.onerror = advance;
      window.speechSynthesis.speak(utterance);
    };

    playIndex(0);
  }
}

export const multiAccentAudio = new MultiAccentAudioController();
