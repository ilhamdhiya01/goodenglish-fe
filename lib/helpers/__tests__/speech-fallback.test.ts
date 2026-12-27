import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const playText = vi.fn(
  async (..._a: unknown[]): Promise<boolean | null> => true,
);
vi.mock("@/lib/tts/audio", () => ({
  generate: vi.fn(async () => undefined),
  playText,
  releaseAudio: vi.fn(),
  stopAudio: vi.fn(),
}));

const { replyParts, speak, speakingText, speakReply } =
  await import("../speech.helper");
const { useTtsStore } = await import("@/stores/useTtsStore");
const { VOICE_M } = await import("@/lib/tts/voices");

const spoken: { text: string; rate: number; pitch: number; by?: string }[] = [];
let voices: { lang: string; name: string }[] = [];
class Utterance {
  lang = "";
  rate = 1;
  pitch = 1;
  voice: { name: string } | null = null;
  onstart: (() => void) | null = null;
  onend: (() => void) | null = null;
  onerror: (() => void) | null = null;
  constructor(public text: string) {}
}

beforeEach(() => {
  spoken.length = 0;
  voices = [
    { lang: "id-ID", name: "Damayanti" },
    { lang: "en-US", name: "Samantha" },
    { lang: "en-GB", name: "Daniel" },
  ];
  playText.mockClear();
  vi.stubGlobal("SpeechSynthesisUtterance", Utterance);
  vi.stubGlobal("speechSynthesis", {
    cancel: vi.fn(),
    getVoices: () => voices,
    speak: (u: Utterance) => {
      spoken.push({
        text: u.text,
        rate: u.rate,
        pitch: u.pitch,
        by: u.voice?.name,
      });
      u.onend?.();
    },
  });
  Object.defineProperty(navigator, "webdriver", {
    value: false,
    configurable: true,
  });
});
afterEach(() => vi.unstubAllGlobals());

describe("voice fallback", () => {
  const fallback = async (...a: Parameters<typeof speak>) => {
    playText.mockResolvedValueOnce(null);
    speak(...a);
    await vi.waitFor(() => expect(spoken).toHaveLength(1));
    return spoken.pop();
  };

  it("plays the server's audio, not the browser's voice", async () => {
    speak("I work here.");
    await vi.waitFor(() => expect(playText).toHaveBeenCalledTimes(1));
    expect(spoken).toHaveLength(0);
  });

  it("reads with the browser's voice when the server has no audio", async () => {
    expect(await fallback("I work here.", { speed: 0.7 })).toEqual({
      text: "I work here.",
      rate: 0.7,
      pitch: 1,
      by: "Samantha",
    });
    useTtsStore.setState({ speed: 0.6 });
    expect((await fallback("I work here."))?.rate).toBe(0.6);
  });

  it("tells the two speakers of a dialogue apart", async () => {
    expect(await fallback("Hi.", { voice: VOICE_M })).toMatchObject({
      by: "Daniel",
      pitch: 1,
    });
    voices = [{ lang: "en-US", name: "Google US English" }];
    expect(await fallback("Hi.")).toMatchObject({ pitch: 1 });
    expect(await fallback("Hi.", { voice: VOICE_M })).toMatchObject({
      by: "Google US English",
      pitch: 0.7,
    });
  });

  it("never in automated test browsers", async () => {
    Object.defineProperty(navigator, "webdriver", {
      value: true,
      configurable: true,
    });
    playText.mockResolvedValueOnce(null);
    speak("I work here.");
    await vi.waitFor(() => expect(playText).toHaveBeenCalledTimes(1));
    expect(spoken).toHaveLength(0);
  });
});

describe("an AI reply", () => {
  it("is cut into sentences, not at prices, names or a short start", () => {
    expect(
      replyParts(
        "Sure! That's $3.50 for the large one. Mr. Clarke will bring it to your table. Anything else?",
      ),
    ).toEqual([
      "Sure! That's $3.50 for the large one.",
      "Mr. Clarke will bring it to your table.",
      "Anything else?",
    ]);
    expect(replyParts("Hi.")).toEqual(["Hi."]);
    expect(replyParts("so what do you think")).toEqual([
      "so what do you think",
    ]);
  });

  it("plays its sentences in order, shown as one text, until stopped", async () => {
    const text =
      "I understand how you feel about it. What would you like to do?";
    const shown: (string | null)[] = [];
    playText.mockImplementation(async (_t, onStart) => {
      (onStart as () => void)();
      shown.push(speakingText());
      return true;
    });
    await speakReply(text, { speed: 0.6 });
    expect(playText.mock.calls.map((c) => [c[0], c[2]])).toEqual([
      ["I understand how you feel about it.", 0.6],
      ["What would you like to do?", 0.6],
    ]);
    expect(shown).toEqual([text, text]);
    expect(speakingText()).toBeNull();

    playText.mockClear();
    playText.mockResolvedValueOnce(false);
    await speakReply(text);
    expect(playText).toHaveBeenCalledTimes(1);
  });
});
