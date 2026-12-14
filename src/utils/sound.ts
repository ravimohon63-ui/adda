class SoundEngine {
  private ctx: AudioContext | null = null;
  private unlocked = false;
  private muted = false;

  setMuted(muted: boolean) {
    this.muted = muted;
  }

  isMuted(): boolean {
    return this.muted;
  }

  unlock() {
    this.unlocked = true;
    if (!this.ctx && typeof window !== 'undefined') {
      try {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext })
            .webkitAudioContext;
        if (AudioCtx) {
          this.ctx = new AudioCtx();
        }
      } catch {
        this.ctx = null;
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  private playTone(
    freq: number,
    durationSec: number,
    type: OscillatorType = 'square',
    gainPeak = 0.08,
    endFreq?: number
  ) {
    if (this.muted || !this.unlocked || !this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (endFreq !== undefined) {
        osc.frequency.exponentialRampToValueAtTime(
          Math.max(40, endFreq),
          now + durationSec
        );
      }
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(gainPeak, now + 0.006);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + durationSec + 0.01);
    } catch {
      // Ignore Web Audio errors in headless environments
    }
  }

  playClack() {
    this.playTone(460, 0.06, 'square', 0.06, 220);
  }

  playNudgeAccept() {
    this.playTone(540, 0.07, 'square', 0.07, 780);
  }

  playNudgeIgnore() {
    this.playTone(220, 0.12, 'sawtooth', 0.07, 140);
  }

  playDrift() {
    this.playTone(340, 0.05, 'triangle', 0.04, 420);
  }

  playWin() {
    if (this.muted || !this.unlocked || !this.ctx) return;
    this.playTone(523.25, 0.09, 'square', 0.07);
    setTimeout(() => this.playTone(659.25, 0.09, 'square', 0.07), 90);
    setTimeout(() => this.playTone(783.99, 0.16, 'square', 0.08), 180);
  }

  playLose() {
    if (this.muted || !this.unlocked || !this.ctx) return;
    this.playTone(311, 0.12, 'square', 0.07, 260);
    setTimeout(() => this.playTone(233, 0.22, 'sawtooth', 0.07, 160), 130);
  }
}

export const soundEngine = new SoundEngine();
