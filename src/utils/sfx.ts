// Lightweight Web Audio synth for instant, zero-asset game SFX.
// Automatically unlocks on first user gesture (required by iOS Safari).

let ctx: AudioContext | null = null;
let muted = false;
let unlockInstalled = false;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  if (!ctx) {
    ctx = new AudioCtx();
  }
  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }
  return ctx;
}

export function installAudioUnlock(): void {
  if (unlockInstalled || typeof window === 'undefined') return;
  unlockInstalled = true;
  const unlock = () => {
    getAudioContext();
  };
  window.addEventListener('pointerdown', unlock, { passive: true });
  window.addEventListener('keydown', unlock, { passive: true });
}

export function setMuted(value: boolean): void {
  muted = value;
}

export function isMuted(): boolean {
  return muted;
}

function tone(
  freq: number,
  duration: number,
  type: OscillatorType = 'triangle',
  volume = 0.16,
  endFreq?: number,
  delay = 0,
): void {
  if (muted) return;
  const audio = getAudioContext();
  if (!audio) return;

  const now = audio.currentTime + delay;
  const osc = audio.createOscillator();
  const gain = audio.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  if (endFreq !== undefined) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
  }

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(volume, now + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

  osc.connect(gain);
  gain.connect(audio.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export const sfx = {
  tap: () => tone(520, 0.07, 'triangle', 0.12, 680),
  confirm: () => {
    tone(440, 0.08, 'triangle', 0.14, 587);
    tone(660, 0.12, 'triangle', 0.14, 880, 0.06);
  },
  hit: () => tone(180, 0.12, 'sawtooth', 0.18, 65),
  score: () => {
    tone(587, 0.08, 'sine', 0.14);
    tone(880, 0.14, 'sine', 0.14, 1046, 0.07);
  },
  win: () => {
    tone(523, 0.12, 'triangle', 0.16, undefined, 0);
    tone(659, 0.12, 'triangle', 0.16, undefined, 0.1);
    tone(784, 0.14, 'triangle', 0.16, undefined, 0.2);
    tone(1046, 0.28, 'triangle', 0.18, undefined, 0.32);
  },
  lose: () => {
    tone(320, 0.16, 'sawtooth', 0.14, 240, 0);
    tone(220, 0.28, 'sawtooth', 0.14, 110, 0.15);
  },
};
