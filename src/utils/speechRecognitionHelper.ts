/**
 * Professional Continuous Speech Recognition & Audio Level Meter Controller
 * Resolves browser silence dropouts, premature termination, and provides real-time voice waveform levels.
 */

export interface SpeechRecognitionCallbacks {
  onTranscript: (finalTranscript: string, interimTranscript: string) => void;
  onAudioLevel?: (level: number) => void; // 0 to 100
  onStateChange?: (state: 'idle' | 'listening' | 'paused' | 'restarting') => void;
  onError?: (error: string) => void;
}

export class ContinuousSpeechController {
  private recognition: any = null;
  private isExplicitlyRunning = false;
  private audioContext: AudioContext | null = null;
  private mediaStream: MediaStream | null = null;
  private analyser: AnalyserNode | null = null;
  private animFrameId: number | null = null;

  private accumulatedFinalTranscript = '';
  private currentInterimTranscript = '';
  private callbacks: SpeechRecognitionCallbacks;
  private silenceTimer: any = null;
  private maxSilenceDurationMs = 7000; // 7 seconds of complete silence before auto-pause
  private autoRestartCount = 0;
  private maxRestarts = 20;

  constructor(callbacks: SpeechRecognitionCallbacks) {
    this.callbacks = callbacks;
  }

  public static isSupported(): boolean {
    if (typeof window === 'undefined') return false;
    return !!((window as any).SpeechRecognition || (window as any).webkitSpeechRecognition);
  }

  public isSupported(): boolean {
    return ContinuousSpeechController.isSupported();
  }

  public async start(initialText = ''): Promise<boolean> {
    if (!this.isSupported()) {
      this.callbacks.onError?.("Trình duyệt chưa hỗ trợ Web Speech API. Vui lòng sử dụng Google Chrome, Edge hoặc Brave!");
      return false;
    }

    this.stop(); // Stop any existing session
    this.accumulatedFinalTranscript = initialText;
    this.currentInterimTranscript = '';
    this.isExplicitlyRunning = true;
    this.autoRestartCount = 0;

    // Start Audio Level Meter via Web Audio API
    await this.startAudioMeter();

    // Initialize SpeechRecognition
    return this.initRecognition();
  }

  private initRecognition(): boolean {
    try {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      this.recognition = new SpeechRecognition();
      this.recognition.lang = 'en-US';
      this.recognition.continuous = true; // DO NOT AUTO-TERMINATE
      this.recognition.interimResults = true;
      this.recognition.maxAlternatives = 1;

      this.recognition.onstart = () => {
        this.callbacks.onStateChange?.('listening');
        this.resetSilenceTimer();
      };

      this.recognition.onresult = (event: any) => {
        this.resetSilenceTimer();
        let interim = '';

        for (let i = event.resultIndex; i < event.results.length; ++i) {
          const transcriptFragment = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            this.accumulatedFinalTranscript += (this.accumulatedFinalTranscript ? ' ' : '') + transcriptFragment.trim();
          } else {
            interim += transcriptFragment;
          }
        }

        this.currentInterimTranscript = interim;
        this.callbacks.onTranscript(this.accumulatedFinalTranscript, this.currentInterimTranscript);
      };

      this.recognition.onerror = (event: any) => {
        // Ignore aborted error which happens on manual stop
        if (event.error === 'aborted') return;

        if (event.error === 'no-speech') {
          // If no speech detected yet, do not kill session if user is still active
          if (this.isExplicitlyRunning && this.autoRestartCount < this.maxRestarts) {
            this.callbacks.onStateChange?.('listening');
            return;
          }
        }

        if (event.error === 'network') {
          this.callbacks.onError?.("Lỗi kết nối giọng nói. Đang tự động kết nối lại...");
        }
      };

      this.recognition.onend = () => {
        // CRITICAL FIX: If user did NOT press stop, browser naturally ended after a short pause.
        // Seamlessly restart recognition without losing any text!
        if (this.isExplicitlyRunning) {
          if (this.autoRestartCount < this.maxRestarts) {
            this.autoRestartCount++;
            this.callbacks.onStateChange?.('restarting');
            try {
              if (this.recognition) {
                this.recognition.start();
              }
            } catch {
              // Retry with slight delay
              setTimeout(() => {
                if (this.isExplicitlyRunning) {
                  this.initRecognition();
                }
              }, 200);
            }
          } else {
            this.stop();
          }
        } else {
          this.callbacks.onStateChange?.('idle');
        }
      };

      this.recognition.start();
      return true;
    } catch (err: any) {
      console.warn("SpeechRecognition start error:", err);
      this.callbacks.onError?.(err.message || "Không thể khởi động micro.");
      this.stop();
      return false;
    }
  }

  private resetSilenceTimer() {
    if (this.silenceTimer) {
      clearTimeout(this.silenceTimer);
    }
    // Only auto-pause after extended silence (e.g. 7s) if desired
    this.silenceTimer = setTimeout(() => {
      // Optional: keep running or notify
    }, this.maxSilenceDurationMs);
  }

  private async startAudioMeter() {
    try {
      if (!navigator.mediaDevices?.getUserMedia) return;
      this.mediaStream = await navigator.mediaDevices.getUserMedia({ 
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true
        } 
      });

      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;

      this.audioContext = new AudioCtx();
      if (this.audioContext.state === 'suspended') {
        await this.audioContext.resume();
      }

      const source = this.audioContext.createMediaStreamSource(this.mediaStream);
      this.analyser = this.audioContext.createAnalyser();
      this.analyser.fftSize = 256;
      this.analyser.smoothingTimeConstant = 0.8;
      source.connect(this.analyser);

      const bufferLength = this.analyser.frequencyBinCount;
      const dataArray = new Uint8Array(bufferLength);

      const updateMeter = () => {
        if (!this.analyser || !this.isExplicitlyRunning) return;

        this.analyser.getByteFrequencyData(dataArray);
        let sum = 0;
        for (let i = 0; i < bufferLength; i++) {
          sum += dataArray[i];
        }
        const average = sum / bufferLength;
        // Normalize 0 to 100
        const volumeLevel = Math.min(100, Math.round((average / 128) * 100));
        this.callbacks.onAudioLevel?.(volumeLevel);

        this.animFrameId = requestAnimationFrame(updateMeter);
      };

      updateMeter();
    } catch {
      // Audio level meter fallback silent
    }
  }

  public getFullTranscript(): string {
    const combined = (this.accumulatedFinalTranscript + ' ' + this.currentInterimTranscript).trim();
    return combined;
  }

  public stop(): string {
    this.isExplicitlyRunning = false;

    if (this.silenceTimer) {
      clearTimeout(this.silenceTimer);
      this.silenceTimer = null;
    }

    if (this.recognition) {
      try {
        this.recognition.stop();
      } catch {}
      this.recognition = null;
    }

    if (this.animFrameId) {
      cancelAnimationFrame(this.animFrameId);
      this.animFrameId = null;
    }

    if (this.mediaStream) {
      this.mediaStream.getTracks().forEach(track => track.stop());
      this.mediaStream = null;
    }

    if (this.audioContext) {
      try {
        this.audioContext.close();
      } catch {}
      this.audioContext = null;
    }

    this.analyser = null;
    this.callbacks.onStateChange?.('idle');
    this.callbacks.onAudioLevel?.(0);

    const finalResult = this.getFullTranscript();
    this.accumulatedFinalTranscript = '';
    this.currentInterimTranscript = '';
    return finalResult;
  }
}
