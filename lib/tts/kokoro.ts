import { API_TTS } from "@/routes";
import { useTtsStore } from "@/stores/useTtsStore";

import {
  CLEAN_SPEED,
  type KokoroDevice,
  type KokoroIn,
  type KokoroOut,
} from "./kokoro.types";
import { stretch } from "./stretch";

// Page side of Kokoro TTS, the only voice of the app. Audio comes from the
// server first (GET /tts: made once, shared by every learner, so a weak
// phone needn't run the model); when that fails, from the worker here (and
// the ±90 MB model it downloads once into Cache Storage), which starts on
// first use or on the background preload (TtsBootstrap).

let worker: Worker | null = null;
let nextId = 1;
const waiting = new Map<
  number,
  { resolve: (a: AudioBuffer) => void; reject: (e: Error) => void }
>();

// Resolves when the model is loaded; replaced after a failed load so the
// next attempt starts over.
let ready: Promise<void> | null = null;
let markReady: (() => void) | null = null;
let markFailed: ((e: Error) => void) | null = null;

// Generated audio per voice+text: a replay is instant.
const cache = new Map<string, AudioBuffer>();
const CACHE_MAX = 200;

// Where transformers.js keeps the model, and its file per device: WebGPU
// runs the full-precision model (±325 MB), WASM the 8-bit one (±90 MB).
const MODEL_CACHE = "transformers-cache";
const MODEL_FILE = {
  webgpu: "/onnx/model.onnx",
  wasm: "/onnx/model_quantized.onnx",
} as const;

/** A low-end phone: little memory or few cores. Safari has no deviceMemory,
 * so an iPhone is judged by its cores only. */
export const weakDevice = (): boolean => {
  if (typeof navigator === "undefined") return false;
  const mem = (navigator as { deviceMemory?: number }).deviceMemory;
  return (mem !== undefined && mem <= 4) || navigator.hardwareConcurrency <= 4;
};

let picked: Promise<KokoroDevice> | null = null;
/** The device the model loads on. Having navigator.gpu isn't enough: it can
 * have no adapter (then nothing would speak), and a weak phone gets the
 * smaller model either way. */
export const pickDevice = (): Promise<KokoroDevice> =>
  (picked ??= (async () => {
    if (weakDevice()) return "wasm";
    try {
      const gpu = (
        navigator as { gpu?: { requestAdapter(): Promise<unknown> } }
      ).gpu;
      return gpu && (await gpu.requestAdapter()) ? "webgpu" : "wasm";
    } catch {
      return "wasm";
    }
  })());

/** Whether the model file is already in the browser's cache, so loading it
 * is no download (no "Mengunduh suara AI" card). */
export const modelCached = async (): Promise<boolean> => {
  try {
    if (typeof caches === "undefined" || !(await caches.has(MODEL_CACHE)))
      return false;
    const file = MODEL_FILE[await pickDevice()];
    const keys = await (await caches.open(MODEL_CACHE)).keys();
    return keys.some((r) => r.url.endsWith(file));
  } catch {
    return false;
  }
};

let ctx: AudioContext | null = null;
const audioCtx = () => (ctx ??= new AudioContext());

const fail = (message: string) => {
  useTtsStore.setState({ status: "error", error: message });
  markFailed?.(new Error(message));
  ready = null;
  waiting.forEach((w) => w.reject(new Error(message)));
  waiting.clear();
};

const ensureWorker = (): Worker => {
  if (worker) return worker;
  const store = useTtsStore.setState;
  worker = new Worker(new URL("./kokoro.worker.ts", import.meta.url), {
    type: "module",
  });
  worker.onmessage = (e: MessageEvent<KokoroOut>) => {
    const m = e.data;
    if (m.type === "progress") store({ progress: m.pct });
    else if (m.type === "ready") {
      store({ status: "ready", progress: 100, device: m.device, error: "" });
      markReady?.();
    } else if (m.type === "audio") {
      const buf = audioCtx().createBuffer(1, m.data.length, m.rate);
      buf.copyToChannel(new Float32Array(m.data), 0);
      waiting.get(m.id)?.resolve(buf);
      waiting.delete(m.id);
    } else if (m.type === "error") {
      if (m.id === undefined) return fail(m.message);
      waiting.get(m.id)?.reject(new Error(m.message));
      waiting.delete(m.id);
    }
  };
  worker.onerror = (e) => {
    fail(e.message || "Worker gagal dimuat.");
    worker?.terminate();
    worker = null;
  };
  return worker;
};

/** Load the model (once). Resolves when it can speak. */
export const loadKokoro = (): Promise<void> => {
  if (ready) return ready;
  ready = new Promise<void>((resolve, reject) => {
    markReady = resolve;
    markFailed = reject;
  });
  // Callers that don't await it must not trip "unhandled rejection".
  ready.catch(() => {});
  useTtsStore.setState({ status: "loading", progress: 0, error: "" });
  void pickDevice().then((device) =>
    ensureWorker().postMessage({ type: "load", device } satisfies KokoroIn),
  );
  return ready;
};

// Generated audio also survives a reload (Cache Storage, 16-bit PCM), so a
// line heard before plays without being made again.
const AUDIO_CACHE = "tts-audio-v1";
// shortcut: capped by count, not bytes (±40 KB a word, ±150 KB a sentence), switch to a byte cap if storage becomes a complaint.
const AUDIO_MAX = 400;
const audioUrl = (key: string) => "/__tts/" + encodeURIComponent(key);

/** Audio stored by an earlier visit, or null (none, or no Cache Storage). */
export const readStored = async (key: string): Promise<AudioBuffer | null> => {
  try {
    const r = await (await caches.open(AUDIO_CACHE)).match(audioUrl(key));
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
    const c = await caches.open(AUDIO_CACHE);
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

// Past this the server is given up on and the device makes the audio.
const SERVER_WAIT_MS = 6000;

/** The audio from the server, or null (offline, server off, busy, slow). */
const fromServer = async (
  text: string,
  voice: string,
  speed: number,
): Promise<AudioBuffer | null> => {
  if (typeof navigator !== "undefined" && navigator.onLine === false)
    return null;
  // Same as the worker: a slower line is made at CLEAN_SPEED and stretched.
  const made = Math.max(speed, CLEAN_SPEED);
  try {
    const q = new URLSearchParams({ text, voice, speed: String(made) });
    const r = await fetch(`${API_TTS}?${q}`, {
      credentials: "include",
      signal: AbortSignal.timeout(SERVER_WAIT_MS),
    });
    if (!r.ok) return null;
    const buf = await audioCtx().decodeAudioData(await r.arrayBuffer());
    if (made === speed) return buf;
    const data = stretch(buf.getChannelData(0), made / speed, buf.sampleRate);
    const slow = audioCtx().createBuffer(1, data.length, buf.sampleRate);
    slow.copyToChannel(new Float32Array(data), 0);
    return slow;
  } catch {
    return null;
  }
};

const remember = (key: string, buf: AudioBuffer) => {
  cache.set(key, buf);
  if (cache.size > CACHE_MAX) cache.delete(cache.keys().next().value!);
};

/** The audio of a text: kept, from the server, or made here by the model.
 * With `model: false` the model is not used (not loaded yet: the caller
 * reads with the browser's voice instead), and null means no audio. */
export async function generate(
  text: string,
  voice?: string,
  speed?: number,
): Promise<AudioBuffer>;
export async function generate(
  text: string,
  voice: string | undefined,
  speed: number | undefined,
  model: false,
): Promise<AudioBuffer | null>;
export async function generate(
  text: string,
  voice = useTtsStore.getState().voice,
  speed = useTtsStore.getState().speed,
  model = true,
): Promise<AudioBuffer | null> {
  const key = voice + "|" + speed + "|" + text;
  const hit = cache.get(key) ?? (await readStored(key));
  if (hit) {
    if (!cache.has(key)) remember(key, hit);
    return hit;
  }
  const served = await fromServer(text, voice, speed);
  if (served) {
    void storeAudio(key, served);
    remember(key, served);
    return served;
  }
  if (!model) return null;
  await loadKokoro();
  const id = nextId++;
  const buf = await new Promise<AudioBuffer>((resolve, reject) => {
    waiting.set(id, { resolve, reject });
    ensureWorker().postMessage({
      type: "speak",
      id,
      text,
      voice,
      speed,
    } satisfies KokoroIn);
  });
  void storeAudio(key, buf);
  remember(key, buf);
  return buf;
}

let current: { src: AudioBufferSourceNode; done: () => void } | null = null;
let request = 0;

/**
 * Stop the voice and suspend its audio output until the next line. On
 * Safari (iOS especially) a running AudioContext keeps the audio session in
 * playback mode, and speech recognition then hears only silence. kokoroSay
 * resumes it on the next line.
 */
export const releaseAudio = () => {
  stopKokoro();
  if (ctx && ctx.state === "running") void ctx.suspend();
};

/** Stop what is playing and drop anything still being prepared. */
export const stopKokoro = () => {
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
 * Speak one text. onStart fires when sound begins. Resolves when playback
 * ends, or right away (false) if a newer call took over first; rejects if
 * the model or the audio can't be made. With `model: false`, resolves null
 * when the server has no audio (see generate).
 */
export const kokoroSay = async (
  text: string,
  onStart?: () => void,
  // Overrides the chosen speed for this line (Main peran's "Lebih pelan").
  speed?: number,
  // Overrides the chosen voice (the second speaker of a dialogue).
  voice?: string,
  model = true,
): Promise<boolean | null> => {
  stopKokoro();
  const mine = request;
  // Unlock audio now, inside the click: after the await below the browser
  // (Safari especially) no longer counts it as a user gesture.
  const ac = audioCtx();
  if (ac.state === "suspended") void ac.resume();
  const buf = model
    ? await generate(text, voice, speed)
    : await generate(text, voice, speed, false);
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
