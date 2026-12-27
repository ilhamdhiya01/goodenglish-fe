import { toast } from "@/lib/toast";
import { generate, playText, releaseAudio, stopAudio } from "@/lib/tts/audio";
import { VOICE_M } from "@/lib/tts/voices";
import { useTtsStore } from "@/stores/useTtsStore";

// Reads English aloud with the server's AI voice (see lib/tts), or with the
// browser's own when the server has no audio. Every speaker button in the
// app goes through speak()/speakAll().

// What is being read right now, so speaker buttons can show it: "preparing"
// while the audio is being made, then "playing".
type Phase = "preparing" | "playing";
let now: { id: object; text: string; phase: Phase } | null = null;
const listeners = new Set<() => void>();
const setNow = (n: typeof now) => {
  now = n;
  listeners.forEach((l) => l());
};

export const subscribeSpeaking = (l: () => void) => {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
};

export const speakingText = () => (now?.phase === "playing" ? now.text : null);
export const preparingText = () =>
  now?.phase === "preparing" ? now.text : null;

// One message per failure burst, not one per tap.
let lastError = 0;
const reportError = () => {
  if (Date.now() - lastError < 8000) return;
  lastError = Date.now();
  toast.error("Suara gagal dimuat", {
    description: "Periksa koneksi internet, lalu tekan tombol suara lagi.",
  });
};

// Without audio from the server (offline, busy) the browser's own voice
// reads, so a speaker button is never silent. Not in automated test
// browsers, which have no audio and check window.__spoken instead.
const browserVoiceOk = () =>
  typeof window !== "undefined" &&
  "speechSynthesis" in window &&
  typeof SpeechSynthesisUtterance !== "undefined" &&
  !(typeof navigator !== "undefined" && navigator.webdriver);

// Men among the voices browsers come with, by name: nothing else tells.
const MAN = /\b(male|aaron|alex|daniel|david|fred|guy|mark)\b/i;

const browserSay = (
  text: string,
  id: object,
  speed = useTtsStore.getState().speed,
  voice?: string,
  shown = text,
): Promise<boolean> =>
  new Promise((resolve) => {
    const synth = window.speechSynthesis;
    synth.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-US";
    u.rate = Math.max(0.5, Math.min(1.5, speed));
    // The two speakers of a dialogue must sound different: a man's voice, or
    // the same voice lower when the browser has none.
    const english = synth.getVoices().filter((v) => v.lang.startsWith("en"));
    const man = english.find((v) => MAN.test(v.name));
    const woman = english.find((v) => !MAN.test(v.name)) ?? man;
    const chosen = voice === VOICE_M ? (man ?? woman) : woman;
    if (chosen) u.voice = chosen;
    if (voice === VOICE_M && (!man || man === woman)) u.pitch = 0.7;
    let settled = false;
    const finish = (ok: boolean) => {
      if (settled) return;
      settled = true;
      clearTimeout(guard);
      if (now?.id === id && now.text === shown) setNow(null);
      resolve(ok);
    };
    // Some browsers never fire "end": don't wait forever.
    const guard = setTimeout(
      () => finish(true),
      2000 + (text.split(/\s+/).length * 700) / u.rate,
    );
    u.onstart = () => {
      if (now?.id === id) setNow({ id, text: shown, phase: "playing" });
    };
    u.onend = () => finish(true);
    u.onerror = () => finish(false);
    setNow({ id, text: shown, phase: "preparing" });
    synth.speak(u);
  });

// e2e tests read what was asked to be spoken (no audio in headless runs).
const record = (text: string) =>
  (window as unknown as { __spoken?: string[] }).__spoken?.push(text);

const say = async (
  text: string,
  id: object,
  speed?: number,
  voice?: string,
  // What the speaker buttons know it by, when `text` is a part of it.
  shown = text,
): Promise<boolean> => {
  setNow({ id, text: shown, phase: "preparing" });
  try {
    const finished = await playText(
      text,
      () => {
        if (now?.id === id) setNow({ id, text: shown, phase: "playing" });
      },
      speed,
      voice,
    );
    if (finished !== null) return finished;
    // Awaited, so `finally` doesn't clear what browserSay shows.
    if (browserVoiceOk())
      return await browserSay(text, id, speed, voice, shown);
    reportError();
    return false;
  } catch {
    reportError();
    return false;
  } finally {
    if (now?.id === id && now.text === shown) setNow(null);
  }
};

export interface SpeakOptions {
  /** Overrides the speed chosen in Kecepatan suara for this line only. */
  speed?: number;
  /** Another voice than the woman's (the man in a dialogue). */
  voice?: string;
}

export const speak = (text: string, opts?: SpeakOptions) => {
  if (!text.trim()) return;
  record(text);
  void say(text, {}, opts?.speed, opts?.voice);
};

export type SpeakLine = string | ({ text: string } & SpeakOptions);

/**
 * Read lines one after another (a whole dialogue); any other speak() stops
 * it. Resolves true when every line was played to the end.
 */
export const speakAll = async (texts: SpeakLine[]): Promise<boolean> => {
  const lines = texts
    .map((t) => (typeof t === "string" ? { text: t } : t))
    .filter((t) => t.text.trim());
  lines.forEach((l) => record(l.text));
  const id = {};
  for (let i = 0; i < lines.length; i++) {
    // Make the next line while this one plays, so there is no gap. Same
    // voice and speed as it will be played with, or the cache misses.
    const next = lines[i + 1];
    if (next) void generate(next.text, next.voice, next.speed);
    const l = lines[i];
    const finished = await say(l.text, id, l.speed, l.voice);
    if (!finished) return false;
  }
  return true;
};

const ABBREVIATION = /\b(Mr|Mrs|Ms|Dr|St|No|[A-Z])\.$/;
/** The sentences of an AI reply; one too short to be worth a request of its
 * own ("Sure!") stays with the next. */
export const replyParts = (text: string): string[] => {
  const parts: string[] = [];
  for (const s of text
    .trim()
    .replace(/([.!?]["”’)]*)\s+(?=["“‘(]?[A-Z])/g, "$1\n")
    .split("\n")) {
    const last = parts.length - 1;
    if (
      last >= 0 &&
      (parts[last].length < 25 || ABBREVIATION.test(parts[last]))
    )
      parts[last] += " " + s;
    else parts.push(s);
  }
  return parts;
};

/** Read an AI reply. New to the server, so it is made sentence by sentence:
 * the first is heard while the next is made, and none takes longer than the
 * server is waited for. Shown as one text. */
export const speakReply = async (text: string, opts?: SpeakOptions) => {
  if (!text.trim()) return;
  record(text);
  const id = {};
  const parts = replyParts(text);
  for (let i = 0; i < parts.length; i++) {
    if (parts[i + 1]) void generate(parts[i + 1], opts?.voice, opts?.speed);
    if (!(await say(parts[i], id, opts?.speed, opts?.voice, text))) return;
  }
};

export const stopSpeaking = () => {
  stopAudio();
  if (browserVoiceOk()) window.speechSynthesis.cancel();
  setNow(null);
};

/** Stop speaking and free the audio output for the microphone (Main peran). */
export const releaseSpeech = () => {
  releaseAudio();
  if (browserVoiceOk()) window.speechSynthesis.cancel();
  setNow(null);
};
