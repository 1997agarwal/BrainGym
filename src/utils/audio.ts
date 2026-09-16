// Procedural Web Audio API sound synthesizer
// Zero external audio assets; 100% generated in real-time via AudioContext oscillators & filters

let audioCtx: AudioContext | null = null;
let isMuted: boolean = false;

// Initialize or resume AudioContext safely upon first user interaction
function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

export function setAudioMuted(muted: boolean): void {
  isMuted = muted;
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem('braingym_sound_muted', muted ? 'true' : 'false');
    } catch {
      // ignore
    }
  }
}

export function getAudioMuted(): boolean {
  if (typeof window !== 'undefined') {
    try {
      const stored = localStorage.getItem('braingym_sound_muted');
      if (stored !== null) {
        isMuted = stored === 'true';
      }
    } catch {
      // ignore
    }
  }
  return isMuted;
}

/**
 * Play a crisp wooden gavel strike (Arbiter decision verdict)
 */
export function playGavel(): void {
  if (isMuted) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  // Body thump oscillator (pitch bends downward fast for percussive impact)
  const osc = ctx.createOscillator();
  const oscGain = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(260, now);
  osc.frequency.exponentialRampToValueAtTime(45, now + 0.12);

  oscGain.gain.setValueAtTime(0.7, now);
  oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);

  osc.connect(oscGain);
  oscGain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.15);

  // High snap click (wooden block crack)
  const snapOsc = ctx.createOscillator();
  const snapGain = ctx.createGain();
  snapOsc.type = 'square';
  snapOsc.frequency.setValueAtTime(900, now);
  snapOsc.frequency.exponentialRampToValueAtTime(150, now + 0.04);

  snapGain.gain.setValueAtTime(0.4, now);
  snapGain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

  snapOsc.connect(snapGain);
  snapGain.connect(ctx.destination);
  snapOsc.start(now);
  snapOsc.stop(now + 0.06);

  // Secondary echo strike (wood reverberation)
  const echoOsc = ctx.createOscillator();
  const echoGain = ctx.createGain();
  echoOsc.type = 'sine';
  echoOsc.frequency.setValueAtTime(140, now + 0.08);
  echoOsc.frequency.exponentialRampToValueAtTime(30, now + 0.25);

  echoGain.gain.setValueAtTime(0, now);
  echoGain.gain.setValueAtTime(0.3, now + 0.08);
  echoGain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);

  echoOsc.connect(echoGain);
  echoGain.connect(ctx.destination);
  echoOsc.start(now + 0.08);
  echoOsc.stop(now + 0.28);
}

/**
 * Play a bright celestial chime (Affirmative deduction / good estimation)
 */
export function playChime(): void {
  if (isMuted) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const frequencies = [587.33, 739.99, 880.00, 1174.66]; // D5, F#5, A5, D6

  frequencies.forEach((freq, index) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now + index * 0.06);

    gain.gain.setValueAtTime(0, now + index * 0.06);
    gain.gain.linearRampToValueAtTime(0.2, now + index * 0.06 + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + index * 0.06 + 0.6);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now + index * 0.06);
    osc.stop(now + index * 0.06 + 0.65);
  });
}

/**
 * Play a triumphant multi-tone fanfare (Challenge master completion)
 */
export function playFanfare(): void {
  if (isMuted) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const chords = [
    { freq: 440, time: 0.0, dur: 0.15 },
    { freq: 554.37, time: 0.15, dur: 0.15 },
    { freq: 659.25, time: 0.30, dur: 0.15 },
    { freq: 880.00, time: 0.45, dur: 0.55 },
  ];

  chords.forEach(({ freq, time, dur }) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now + time);

    gain.gain.setValueAtTime(0, now + time);
    gain.gain.linearRampToValueAtTime(0.25, now + time + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.001, now + time + dur);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now + time);
    osc.stop(now + time + dur + 0.05);
  });
}

/**
 * Play a subtle mechanical click / tick (Step advance or timer pulse)
 */
export function playTick(): void {
  if (isMuted) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'square';
  osc.frequency.setValueAtTime(1400, now);
  gain.gain.setValueAtTime(0.08, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.015);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + 0.02);
}

/**
 * Play a soft low chime (Negative or irrelevant hint)
 */
export function playBuzzer(): void {
  if (isMuted) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(130, now);
  osc.frequency.linearRampToValueAtTime(95, now + 0.18);

  gain.gain.setValueAtTime(0.12, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + 0.22);
}
