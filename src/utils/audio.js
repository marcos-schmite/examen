// Sonidos cortos generados con Web Audio (sin archivos externos).
let ctx = null;

function getContext() {
  const Ctor = window.AudioContext || window.webkitAudioContext;
  if (!Ctor) return null;
  if (!ctx) ctx = new Ctor();
  if (ctx.state === 'suspended') ctx.resume().catch(() => {});
  return ctx;
}

function tone(ac, { type = 'sine', freq, to, ramp = 'exp', gain = 0.15, start = 0, duration = 0.2 }) {
  const osc = ac.createOscillator();
  const g = ac.createGain();
  osc.connect(g);
  g.connect(ac.destination);

  const t0 = ac.currentTime + start;
  osc.type = type;
  if (Array.isArray(freq)) {
    freq.forEach(([f, at]) => osc.frequency.setValueAtTime(f, t0 + at));
  } else {
    osc.frequency.setValueAtTime(freq, t0);
    if (to) {
      if (ramp === 'linear') osc.frequency.linearRampToValueAtTime(to, t0 + duration);
      else osc.frequency.exponentialRampToValueAtTime(to, t0 + duration);
    }
  }
  g.gain.setValueAtTime(gain, t0);
  g.gain.exponentialRampToValueAtTime(0.001, t0 + duration);
  osc.start(t0);
  osc.stop(t0 + duration + 0.02);
}

const SOUNDS = {
  flip: (ac) => tone(ac, { freq: 200, to: 600, gain: 0.18, duration: 0.18 }),
  reveal: (ac) => tone(ac, { type: 'triangle', freq: 420, to: 840, gain: 0.12, duration: 0.16 }),
  easy: (ac) => tone(ac, { type: 'triangle', freq: [[523.25, 0], [659.25, 0.08]], gain: 0.15, duration: 0.25 }),
  hard: (ac) => tone(ac, { type: 'sawtooth', freq: 120, to: 60, ramp: 'linear', gain: 0.22, duration: 0.3 }),
  theory: (ac) => tone(ac, { freq: [[440, 0], [880, 0.1]], gain: 0.15, duration: 0.25 }),
  success: (ac) => {
    tone(ac, { type: 'triangle', freq: 660, gain: 0.12, duration: 0.12 });
    tone(ac, { type: 'triangle', freq: 990, gain: 0.12, start: 0.1, duration: 0.22 });
  },
  alarm: (ac) => {
    [0, 0.25, 0.5].forEach((s) => tone(ac, { type: 'square', freq: 880, gain: 0.08, start: s, duration: 0.18 }));
  },
};

export const playSound = (type, soundEnabled = true) => {
  if (!soundEnabled) return;
  try {
    const ac = getContext();
    const fn = SOUNDS[type];
    if (ac && fn) fn(ac);
  } catch (e) {
    console.error('Error al reproducir audio:', e);
  }
};
