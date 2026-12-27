import { API_TTS } from "@/routes";
import { useAccessStore } from "@/stores/useAccessStore";
import { useTtsStore } from "@/stores/useTtsStore";

import { stretch } from "./stretch";
import { CLEAN_SPEED, VOICE_F } from "./voices";

// The app's voice: audio made by the server (GET /tts: once per line, shared
// by every learner) and kept here. No audio (offline, server busy) = null,
// and speech.helper reads with the browser's own voice.

// Audio per version+voice+speed+text: a replay is instant.
const cache = new Map<string, AudioBuffer>();
const CACHE_MAX = 200;

let ctx: AudioContext | null = null;
const audioCtx = () => (ctx ??= new AudioContext());

// The voice the server speaks with now. Audio is kept under it, so after a
// change of voice nothing plays in the old one. Backends from before
// versions spoke with Kokoro.
const FIRST_VERSION = "kokoro";
const version = () =>
  useAccessStore.getState().session?.ttsVersion ?? FIRST_VERSION;

// Generated audio also survives a reload (Cache Storage, 16-bit PCM), so a
// line heard before plays without being made again.
const AUDIO_CACHE = "tts-audio-v2";
// Audio without a version, and the voice model (90 to 325 MB) that the app
// used to run on the device.
const OLD_CACHES = ["tts-audio-v1", "transformers-cache"];
// shortcut: capped by count, not bytes (±40 KB a word, ±150 KB a sentence), switch to a byte cap if storage becomes a complaint.
const AUDIO_MAX = 400;
const audioUrl = (key: string) => "/__tts/" + encodeURIComponent(key);

let opened: Promise<Cache> | null = null;
const audioCache = () =>
  (opened ??= (async () => {
    await Promise.all(OLD_CACHES.map((name) => caches.delete(name)));
    return caches.open(AUDIO_CACHE);
  })());

/** Audio stored by an earlier visit, or null (none, or no Cache Storage). */
export const readStored = async (key: string): Promise<AudioBuffer | null> => {
  try {
    const r = await (await audioCache()).match(audioUrl(key));
    if (!r) return null;
    const pcm = new Int16Array(await r.arrayBuffer());
    const rate = Number(r.headers.get("x-rate"));
    const buf = audioCtx().createBuffer(1, pcm.length, rate);
    const ch = buf.getChannelData(0);
    for (let i = 0; i < pcm.length; i++) ch[i] = pcm[i] / 32767;
    return buf;
  } catch {
    return null;
  }
};

/** Keep audio for later visits; the oldest go past AUDIO_MAX. */
export const storeAudio = async (key: string, buf: AudioBuffer) => {
  try {
    const ch = buf.getChannelData(0);
    const pcm = new Int16Array(ch.length);
    for (let i = 0; i < ch.length; i++)
      pcm[i] = Math.max(-1, Math.min(1, ch[i])) * 32767;
    const c = await audioCache();
    await c.put(
      audioUrl(key),
      new Response(pcm, { headers: { "x-rate": String(buf.sampleRate) } }),
    );
    const keys = await c.keys();
    await Promise.all(
      keys
        .slice(0, Math.max(0, keys.length - AUDIO_MAX))
        .map((k) => c.delete(k)),
    );
  } catch {
    /* no Cache Storage (private mode, full disk): memory cache only */
  }
};

// Past this the server is given up on and the browser's voice reads.
const SERVER_WAIT_MS = 6000;

/** The audio from the server and the version it speaks with, or null
 * (offline, server off, busy, slow). */
const fromServer = async (
  text: string,
  voice: string,
  speed: number,
  v: string,
): Promise<{ buf: AudioBuffer; served: string } | null> => {
  if (typeof navigator !== "undefined" && navigator.onLine === false)
    return null;
  // A slower line is made at CLEAN_SPEED and stretched.
  const made = Math.max(speed, CLEAN_SPEED);
  try {
    const q = new URLSearchParams({ text, voice, speed: String(made), v });
    const r = await fetch(`${API_TTS}?${q}`, {
      credentials: "include",
      signal: AbortSignal.timeout(SERVER_WAIT_MS),
    });
    if (!r.ok) return null;
    const served = r.headers.get("X-TTS-Version") ?? FIRST_VERSION;
    const buf = await audioCtx().decodeAudioData(await r.arrayBuffer());
    if (made === speed) return { buf, served };
    const data = stretch(buf.getChannelData(0), made / speed, buf.sampleRate);
    const slow = audioCtx().createBuffer(1, data.length, buf.sampleRate);
    slow.copyToChannel(new Float32Array(data), 0);
    return { buf: slow, served };
  } catch {
    return null;
  }
};

const remember = (key: string, buf: AudioBuffer) => {
  cache.set(key, buf);
  if (cache.size > CACHE_MAX) cache.delete(cache.keys().next().value!);
};

/** The audio of a text: kept, or from the server; null = none. */
export const generate = async (
  text: string,
  voice: string = VOICE_F,
  speed = useTtsStore.getState().speed,
): Promise<AudioBuffer | null> => {
  const v = version();
  const key = [v, voice, speed, text].join("|");
  const hit = cache.get(key) ?? (await readStored(key));
  if (hit) {
    if (!cache.has(key)) remember(key, hit);
    return hit;
  }
  const answer = await fromServer(text, voice, speed, v);
  if (!answer) return null;
  if (answer.served === v) {
    void storeAudio(key, answer.buf);
    remember(key, answer.buf);
  } else {
    // The server changed its voice while this tab was open: from the next
    // line on, everything is asked for and kept under the new one.
    const { session, setSession } = useAccessStore.getState();
    if (session) setSession({ ...session, ttsVersion: answer.served });
  }
  return answer.buf;
};

let current: { src: AudioBufferSourceNode; done: () => void } | null = null;
let request = 0;

/**
 * Stop the voice and suspend its audio output until the next line. On
 * Safari (iOS especially) a running AudioContext keeps the audio session in
 * playback mode, and speech recognition then hears only silence. playText
 * resumes it on the next line.
 */
export const releaseAudio = () => {
  stopAudio();
  if (ctx && ctx.state === "running") void ctx.suspend();
};

/** Stop what is playing and drop anything still being prepared. */
export const stopAudio = () => {
  request++;
  const c = current;
  current = null;
  if (!c) return;
  try {
    c.src.stop();
  } catch {
    /* already stopped */
  }
  c.done();
};

/**
 * Speak one text. onStart fires when sound begins. Resolves true when
 * playback ends, false right away if a newer call took over first, and null
 * when there is no audio (see generate).
 */
export const playText = async (
  text: string,
  onStart?: () => void,
  // Overrides the chosen speed for this line (Main peran's "Lebih pelan").
  speed?: number,
  // Overrides the chosen voice (the second speaker of a dialogue).
  voice?: string,
): Promise<boolean | null> => {
  stopAudio();
  const mine = request;
  // Unlock audio now, inside the click: after the await below the browser
  // (Safari especially) no longer counts it as a user gesture.
  const ac = audioCtx();
  if (ac.state === "suspended") void ac.resume();
  const buf = await generate(text, voice, speed);
  if (mine !== request) return false;
  if (!buf) return null;
  if (ac.state === "suspended") await ac.resume();
  return new Promise<boolean>((resolve) => {
    const src = ac.createBufferSource();
    src.buffer = buf;
    src.connect(ac.destination);
    const done = () => resolve(mine === request);
    src.onended = () => {
      if (current?.src === src) current = null;
      done();
    };
    current = { src, done };
    src.start();
    onStart?.();
  });
};
