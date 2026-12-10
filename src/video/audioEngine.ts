import { FoleyCue, SceneDefinition } from './timeline';

/**
 * Forensic Lab Audio Engine
 * - 110 BPM minimalist ambient-electronic pulse (Web Audio API)
 * - Procedural mechanical click/lock Foley (deadbolt slide & metallic thud)
 * - Grounded Australian-accented studio voiceover via SpeechSynthesis (en-AU)
 */
export class ForensicAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private pulseInterval: number | null = null;
  private stepIndex = 0;
  private musicEnabled = true;
  private voiceEnabled = true;
  private muted = true;
  private lastSpokenSceneId: string | null = null;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.muted ? 0 : 0.32;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
    if (!muted) {
      this.ensureContext();
    }
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(muted ? 0 : 0.32, this.ctx.currentTime, 0.04);
    }
    if (muted) {
      this.stopVoiceover();
    }
  }

  public setVoiceEnabled(enabled: boolean): void {
    this.voiceEnabled = enabled;
    if (!enabled) {
      this.stopVoiceover();
    }
  }

  public setMusicEnabled(enabled: boolean): void {
    this.musicEnabled = enabled;
    if (!enabled) {
      this.stopPulse();
    }
  }

  public startPulse(): void {
    if (this.pulseInterval !== null || typeof window === 'undefined') return;
    // 110 BPM sixteenth-note grid = (60 / 110) / 4 = 136.36ms
    const stepMs = (60 / 110 / 2) * 1000; // Eighth-note pulse (272.7ms)
    this.pulseInterval = window.setInterval(() => {
      if (this.muted || !this.musicEnabled) return;
      this.playPulseStep(this.stepIndex);
      this.stepIndex = (this.stepIndex + 1) % 16;
    }, stepMs);
  }

  public stopPulse(): void {
    if (this.pulseInterval !== null) {
      window.clearInterval(this.pulseInterval);
      this.pulseInterval = null;
    }
  }

  private playPulseStep(step: number): void {
    const ctx = this.ctx;
    const master = this.masterGain;
    if (!ctx || !master || ctx.state !== 'running') return;

    const now = ctx.currentTime;

    // Tight minimal sub-bass pulse on beats 0, 4, 8, 12 (D1 / A1 forensic floor)
    if (step % 4 === 0) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      const freq = step === 8 || step === 12 ? 55 : 73.42; // D2 -> A1
      osc.frequency.setValueAtTime(freq * 1.15, now);
      osc.frequency.exponentialRampToValueAtTime(freq, now + 0.06);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.28, now + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.24);
      osc.connect(gain);
      gain.connect(master);
      osc.start(now);
      osc.stop(now + 0.26);
    }

    // Subtle precision analog pluck arpeggio (D minor 9th architectural texture)
    const arpNotes = [293.66, 0, 349.23, 0, 440.0, 0, 329.63, 293.66, 220.0, 0, 329.63, 0, 392.0, 0, 349.23, 0];
    const note = arpNotes[step];
    if (note > 0) {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(note, now);
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1150, now);
      filter.frequency.exponentialRampToValueAtTime(340, now + 0.18);

      gain.gain.setValueAtTime(0.0008, now);
      gain.gain.linearRampToValueAtTime(0.085, now + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.21);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(master);
      osc.start(now);
      osc.stop(now + 0.22);
    }

    // Muted precision mechanical tick on off-beats
    if (step % 2 === 1) {
      this.playMicroTick(now, 0.025);
    }
  }

  private playMicroTick(startTime: number, level: number): void {
    const ctx = this.ctx;
    const master = this.masterGain;
    if (!ctx || !master) return;

    const bufferSize = Math.floor(ctx.sampleRate * 0.015);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.22));
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.setValueAtTime(4200, startTime);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(level, startTime);
    gain.gain.exponentialRampToValueAtTime(0.0005, startTime + 0.015);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(master);
    noise.start(startTime);
  }

  public triggerFoley(kind: FoleyCue['kind']): void {
    if (this.muted) return;
    const ctx = this.ensureContext();
    const master = this.masterGain;
    if (!ctx || !master || ctx.state !== 'running') return;

    const now = ctx.currentTime;

    if (kind === 'deadbolt-lock' || kind === 'final-lock') {
      // 1. Machined low metallic thud
      const bodyOsc = ctx.createOscillator();
      const bodyGain = ctx.createGain();
      bodyOsc.type = 'sine';
      bodyOsc.frequency.setValueAtTime(165, now);
      bodyOsc.frequency.exponentialRampToValueAtTime(48, now + 0.11);
      bodyGain.gain.setValueAtTime(0.001, now);
      bodyGain.gain.linearRampToValueAtTime(0.55, now + 0.006);
      bodyGain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      bodyOsc.connect(bodyGain);
      bodyGain.connect(master);
      bodyOsc.start(now);
      bodyOsc.stop(now + 0.18);

      // 2. Titanium detent latch click (bandpass transient)
      const clickOsc = ctx.createOscillator();
      const clickGain = ctx.createGain();
      clickOsc.type = 'square';
      clickOsc.frequency.setValueAtTime(1840, now + 0.015);
      clickOsc.frequency.exponentialRampToValueAtTime(620, now + 0.045);
      clickGain.gain.setValueAtTime(0.16, now + 0.015);
      clickGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.055);
      clickOsc.connect(clickGain);
      clickGain.connect(master);
      clickOsc.start(now + 0.015);
      clickOsc.stop(now + 0.06);
    } else if (kind === 'tab-switch' || kind === 'detent-click') {
      // Precision rotary/tactile switch click
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(kind === 'tab-switch' ? 1420 : 980, now);
      osc.frequency.exponentialRampToValueAtTime(320, now + 0.03);
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.035);
      osc.connect(gain);
      gain.connect(master);
      osc.start(now);
      osc.stop(now + 0.04);
    }
  }

  public speakScene(scene: SceneDefinition, force = false): void {
    if (this.muted || !this.voiceEnabled || typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return;
    }
    if (!force && this.lastSpokenSceneId === scene.id) {
      return;
    }
    this.lastSpokenSceneId = scene.id;

    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(scene.voiceover);
      utterance.lang = 'en-AU';
      utterance.rate = 0.96;
      utterance.pitch = 0.94;
      utterance.volume = 0.9;

      const voices = window.speechSynthesis.getVoices();
      const auVoice =
        voices.find((v) => v.lang.toLowerCase().includes('en-au')) ||
        voices.find((v) => v.lang.toLowerCase().includes('en-gb')) ||
        voices.find((v) => v.lang.toLowerCase().startsWith('en'));
      if (auVoice) {
        utterance.voice = auVoice;
      }
      window.speechSynthesis.speak(utterance);
    } catch {
      // Gracefully ignore speech synthesis errors in restricted environments
    }
  }

  public stopVoiceover(): void {
    this.lastSpokenSceneId = null;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore
      }
    }
  }

  public resetSpokenScene(): void {
    this.lastSpokenSceneId = null;
  }

  public dispose(): void {
    this.stopPulse();
    this.stopVoiceover();
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
      this.masterGain = null;
    }
  }
}
