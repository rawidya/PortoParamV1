// Background Audio Player for "Emberfire" by HOYO-MiX (feat. 希林娜依高)
// Source: https://youtu.be/eA9PCA9AhSw

export interface TrackMetadata {
  title: string;
  artist: string;
  youtubeUrl: string;
}

export const TRACK_INFO: TrackMetadata = {
  title: "Emberfire",
  artist: "HOYO-MiX feat. 希林娜依高",
  youtubeUrl: "https://youtu.be/eA9PCA9AhSw",
};

class AudioTrackPlayer {
  private audio: HTMLAudioElement | null = null;
  private isPlaying = false;
  private listeners: Set<(playing: boolean) => void> = new Set();
  private defaultVolume = 0.35;

  constructor() {
    if (typeof window === "undefined") return;
    this.initAudio();
  }

  private initAudio() {
    if (this.audio) return;
    try {
      this.audio = new Audio();
      this.audio.loop = true;
      this.audio.preload = "auto";
      this.audio.volume = this.defaultVolume;

      // Select supported format: webm (opus) or m4a (aac)
      const canPlayWebm = this.audio.canPlayType("audio/webm; codecs=opus");
      if (canPlayWebm) {
        this.audio.src = "/audio/emberfire.webm";
      } else {
        this.audio.src = "/audio/emberfire.m4a";
      }

      this.audio.addEventListener("play", () => {
        this.isPlaying = true;
        this.notifyListeners();
      });

      this.audio.addEventListener("pause", () => {
        this.isPlaying = false;
        this.notifyListeners();
      });

      this.audio.addEventListener("ended", () => {
        this.isPlaying = false;
        this.notifyListeners();
      });

      this.audio.addEventListener("error", (e) => {
        console.warn("Audio playback error:", e);
        // Fallback to m4a if webm failed
        if (this.audio && !this.audio.src.endsWith(".m4a")) {
          this.audio.src = "/audio/emberfire.m4a";
          if (this.isPlaying) {
            this.audio.play().catch(() => {});
          }
        }
      });
    } catch (err) {
      console.warn("Could not initialize audio player:", err);
    }
  }

  start(): Promise<void> | void {
    if (typeof window === "undefined") return;
    if (!this.audio) {
      this.initAudio();
    }
    if (!this.audio) return;

    return this.audio
      .play()
      .then(() => {
        this.isPlaying = true;
        this.notifyListeners();
      })
      .catch((err) => {
        console.warn("Audio play prevented or interrupted:", err);
        this.isPlaying = false;
        this.notifyListeners();
      });
  }

  stop() {
    if (!this.audio) return;
    this.audio.pause();
    this.isPlaying = false;
    this.notifyListeners();
  }

  toggle() {
    if (this.isPlaying) {
      this.stop();
    } else {
      this.start();
    }
  }

  getPlaying(): boolean {
    return this.isPlaying;
  }

  setVolume(volume: number) {
    if (this.audio) {
      this.audio.volume = Math.max(0, Math.min(1, volume));
    }
  }

  subscribe(callback: (playing: boolean) => void): () => void {
    this.listeners.add(callback);
    callback(this.isPlaying);
    return () => {
      this.listeners.delete(callback);
    };
  }

  private notifyListeners() {
    this.listeners.forEach((listener) => {
      try {
        listener(this.isPlaying);
      } catch (e) {
        console.error(e);
      }
    });
  }
}

export const ambientPlayer = typeof window !== "undefined" ? new AudioTrackPlayer() : null;
