/**
 * Web Audio API helper for vocal pitch reference and ear training.
 * Generates smooth, warm harmonic tones mimicking vocal warm-up pitches.
 */

class VocalAudioEngine {
  private ctx: AudioContext | null = null;
  private activeOscillators: { osc: OscillatorNode; gain: GainNode }[] = [];

  private getContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return this.ctx;
  }

  public stopAll() {
    this.activeOscillators.forEach(({ osc, gain }) => {
      try {
        if (this.ctx) {
          gain.gain.setValueAtTime(gain.gain.value, this.ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.1);
        }
        setTimeout(() => {
          try {
            osc.stop();
            osc.disconnect();
          } catch {
            // ignore
          }
        }, 120);
      } catch {
        // ignore
      }
    });
    this.activeOscillators = [];
  }

  public playTone(freq: number, durationSeconds = 1.8) {
    const ctx = this.getContext();
    if (!ctx) return;

    this.stopAll();

    try {
      const now = ctx.currentTime;

      // Primary warm vocal oscillator (fundamental)
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      // Subtle second harmonic for warmth (vocal resonance)
      const oscHarmonic = ctx.createOscillator();
      oscHarmonic.type = 'triangle';
      oscHarmonic.frequency.setValueAtTime(freq * 2, now);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.25, now + 0.12);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSeconds);

      const harmonicGain = ctx.createGain();
      harmonicGain.gain.setValueAtTime(0.0001, now);
      harmonicGain.gain.exponentialRampToValueAtTime(0.06, now + 0.12);
      harmonicGain.gain.exponentialRampToValueAtTime(0.0001, now + durationSeconds);

      osc.connect(gain);
      oscHarmonic.connect(harmonicGain);
      gain.connect(ctx.destination);
      harmonicGain.connect(ctx.destination);

      osc.start(now);
      oscHarmonic.start(now);

      osc.stop(now + durationSeconds);
      oscHarmonic.stop(now + durationSeconds);

      this.activeOscillators.push({ osc, gain });
    } catch {
      // Audio autoplay policy fallback
    }
  }

  public playArpeggio(notes: number[]) {
    notes.forEach((freq, index) => {
      setTimeout(() => {
        this.playTone(freq, 0.9);
      }, index * 320);
    });
  }
}

export const vocalAudio = new VocalAudioEngine();

export const VOCAL_PITCHES = [
  { note: 'Dó 3', name: 'C3 (Grave)', freq: 130.81 },
  { note: 'Dó 4', name: 'C4 (Central)', freq: 261.63 },
  { note: 'Mi 4', name: 'E4', freq: 329.63 },
  { note: 'Sol 4', name: 'G4', freq: 392.0 },
  { note: 'Lá 4', name: 'A4 (Afinação 440Hz)', freq: 440.0 },
  { note: 'Dó 5', name: 'C5 (Agudo)', freq: 523.25 },
];
