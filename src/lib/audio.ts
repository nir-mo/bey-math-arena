// All sounds are synthesized with WebAudio — no asset files, works offline.

let audioContext: AudioContext | null = null;

const getAudioContext = (): AudioContext | null => {
  if (!audioContext && typeof AudioContext !== 'undefined') {
    audioContext = new AudioContext();
  }
  return audioContext;
};

const withContext = (fn: (ctx: AudioContext, t0: number) => void) => {
  const ctx = getAudioContext();
  if (!ctx) return;
  if (ctx.state === 'suspended') ctx.resume();
  fn(ctx, ctx.currentTime);
};

const tone = (
  ctx: AudioContext,
  t0: number,
  type: OscillatorType,
  freqFrom: number,
  freqTo: number,
  duration: number,
  volume: number,
) => {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freqFrom, t0);
  if (freqTo !== freqFrom) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(1, freqTo), t0 + duration);
  }
  gain.gain.setValueAtTime(volume, t0);
  gain.gain.exponentialRampToValueAtTime(0.001, t0 + duration);
  osc.connect(gain).connect(ctx.destination);
  osc.start(t0);
  osc.stop(t0 + duration + 0.05);
};

// Cheerful two-note ding for a correct answer
export const playSuccessSfx = (volume: number) =>
  withContext((ctx, t0) => {
    tone(ctx, t0, 'triangle', 660, 660, 0.15, volume * 0.5);
    tone(ctx, t0 + 0.12, 'triangle', 880, 880, 0.2, volume * 0.5);
  });

// Soft low buzz for a wrong answer
export const playMistakeSfx = (volume: number) =>
  withContext((ctx, t0) => tone(ctx, t0, 'square', 160, 110, 0.3, volume * 0.25));

// Rising rip-cord whoosh for the launch
export const playLaunchSfx = (volume: number) =>
  withContext((ctx, t0) => tone(ctx, t0, 'sawtooth', 160, 950, 0.55, volume * 0.4));

// Metallic impact: noise burst + low thump
export const playClashSfx = (volume: number) =>
  withContext((ctx, t0) => {
    const length = Math.floor(ctx.sampleRate * 0.15);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / length);
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 2600;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(volume * 0.7, t0);
    gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.15);
    noise.connect(filter).connect(gain).connect(ctx.destination);
    noise.start(t0);
    tone(ctx, t0, 'sine', 110, 55, 0.18, volume * 0.6);
  });

// Ascending fanfare on victory
export const playVictorySfx = (volume: number) =>
  withContext((ctx, t0) => {
    [523, 659, 784, 1047].forEach((freq, i) =>
      tone(ctx, t0 + i * 0.13, 'triangle', freq, freq, 0.22, volume * 0.5),
    );
  });

// Sad descending womp on defeat
export const playDefeatSfx = (volume: number) =>
  withContext((ctx, t0) => {
    tone(ctx, t0, 'sine', 300, 120, 0.6, volume * 0.5);
    tone(ctx, t0 + 0.25, 'sine', 180, 80, 0.5, volume * 0.4);
  });
