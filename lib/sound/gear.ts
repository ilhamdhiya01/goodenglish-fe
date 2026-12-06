// "Gear" sound of the Menyimak stage orbit (mock Efek suara orbit): each
// tooth is a short, high metal click (filtered noise) with a small thunk
// under it; `land` is the heavier clack when the ball stops. Made in the
// browser with Web Audio: no file to download. Quiet on purpose.

const VOLUME = 0.4;

let ctx: AudioContext | null = null;
let noiseBuf: AudioBuffer | null = null;

const make = (): AudioContext | null => {
  if (typeof window === "undefined") return null;
  const Ctx =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!Ctx) return null;
  ctx ??= new Ctx();
  return ctx;
};

const audio = (): AudioContext | null => {
  const c = make();
  if (c?.state === "suspended") void c.resume();
  return c;
};

const noise = (c: AudioContext) => {
  if (!noiseBuf) {
    const len = Math.ceil(c.sampleRate * 0.03);
    noiseBuf = c.createBuffer(1, len, c.sampleRate);
    const x = noiseBuf.getChannelData(0);
    for (let i = 0; i < len; i++) x[i] = Math.random() * 2 - 1;
  }
  return noiseBuf;
};

/** Makes the audio context and the noise ahead, silently: making them on
 * the first click costs ~85ms on a slow phone, a stutter right as the orbit
 * starts to turn. Call it in idle time; the click then only resumes it. */
export const warmGear = () => {
  const c = make();
  if (c) noise(c);
};

/** One tooth of the gear; `land` = the clack when it stops. */
export const gearClick = (land = false) => {
  const c = audio();
  if (!c) return;
  const t = c.currentTime;

  const src = c.createBufferSource();
  const band = c.createBiquadFilter();
  const g = c.createGain();
  src.buffer = noise(c);
  src.playbackRate.value = 0.9 + Math.random() * 0.2;
  band.type = "bandpass";
  band.frequency.value =
    4800 * (land ? 0.75 : 1) * (0.95 + Math.random() * 0.1);
  band.Q.value = 7;
  const dur = land ? 0.06 : 0.018;
  g.gain.setValueAtTime((land ? 0.55 : 0.3) * VOLUME, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(band).connect(g).connect(c.destination);
  src.start(t);
  src.stop(t + dur + 0.01);

  const osc = c.createOscillator();
  const g2 = c.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(340 * (land ? 0.8 : 1), t);
  g2.gain.setValueAtTime((land ? 0.35 * 1.3 : 0.12) * VOLUME, t);
  g2.gain.exponentialRampToValueAtTime(0.0001, t + (land ? 0.07 : 0.025));
  osc.connect(g2).connect(c.destination);
  osc.start(t);
  osc.stop(t + 0.09);
};
