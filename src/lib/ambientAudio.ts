// Lightweight Web Audio API generator for relaxing ambient lofi coding sound
class AmbientPlayer {
  private ctx: AudioContext | null = null;
  private isPlaying = false;
  private intervalId: any = null;
  private gainNode: GainNode | null = null;

  start() {
    if (this.isPlaying) return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();
      this.gainNode = this.ctx.createGain();
      this.gainNode.gain.setValueAtTime(0.08, this.ctx.currentTime);
      this.gainNode.connect(this.ctx.destination);
      this.isPlaying = true;

      // Play soothing pentatonic chords in cycles
      const chords = [
        [261.63, 329.63, 392.0, 493.88], // Cmaj7
        [220.0, 261.63, 329.63, 392.0],  // Am7
        [174.61, 220.0, 261.63, 329.63], // Fmaj7
        [196.0, 246.94, 293.66, 349.23], // G7
      ];

      let chordIndex = 0;
      const playNextChord = () => {
        if (!this.ctx || !this.isPlaying) return;
        const currentChord = chords[chordIndex % chords.length];
        chordIndex++;

        currentChord.forEach((freq, idx) => {
          if (!this.ctx) return;
          const osc = this.ctx.createOscillator();
          const noteGain = this.ctx.createGain();

          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

          // Gentle envelope
          const now = this.ctx.currentTime + idx * 0.15;
          noteGain.gain.setValueAtTime(0.001, now);
          noteGain.gain.exponentialRampToValueAtTime(0.04, now + 0.8);
          noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 3.2);

          osc.connect(noteGain);
          if (this.gainNode) {
            noteGain.connect(this.gainNode);
          }

          osc.start(now);
          osc.stop(now + 3.4);
        });
      };

      playNextChord();
      this.intervalId = setInterval(playNextChord, 3600);
    } catch (e) {
      console.warn("Audio playback not allowed or not supported yet", e);
    }
  }

  stop() {
    this.isPlaying = false;
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    if (this.ctx) {
      try {
        this.ctx.close();
      } catch {}
      this.ctx = null;
    }
  }

  getPlaying() {
    return this.isPlaying;
  }
}

export const ambientPlayer = typeof window !== "undefined" ? new AmbientPlayer() : null;
