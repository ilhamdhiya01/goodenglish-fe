import type { Page, WebSocketRoute } from "@playwright/test";

// Ngobrol Live tanpa Google: sambungan Gemini Live dijawab di sini, dan
// mikrofonnya bunyi yang dinyalakan dari tes. Pengolah suaranya tetap yang asli.

/** 0,3 detik suara AI, PCM 16 bit 24 kHz. */
const SUARA = Buffer.alloc(24_000 * 0.3 * 2).toString("base64");

export interface GooglePalsu {
  /** Teks dari aplikasi untuk AI: sapaan, lanjut setelah dijeda, dan lainnya. */
  isyarat: string[];
  /** Berapa kali aplikasi menyambung. */
  sambungan: () => number;
  /** AI bicara satu giliran. */
  bicara: (teks: string) => void;
  /** Google memutus sambungannya. */
  putus: () => Promise<void>;
}

/** Izin untuk sambungan yang menulis ucapan pelajar. */
export const IZIN_TULIS = { token: "auth-tulis", model: "tulis" };

/** `sapaan`: yang diucapkan AI tiap kali tersambung, berurutan. `ucapan`: yang
 * tertulis selagi pelajar bicara. */
export const pasangGoogle = async (
  page: Page,
  sapaan: string[],
  ucapan: string,
): Promise<GooglePalsu> => {
  const isyarat: string[] = [];
  let ws: WebSocketRoute | undefined;
  let n = 0;
  const kirim = (isi: object) => ws?.send(JSON.stringify(isi));
  const bicara = (text: string) => {
    kirim({
      serverContent: {
        outputTranscription: { text },
        modelTurn: { parts: [{ inlineData: { data: SUARA } }] },
      },
    });
    kirim({ serverContent: { generationComplete: true } });
    kirim({ serverContent: { turnComplete: true } });
  };
  await page.routeWebSocket(/BidiGenerateContent/, (baru) => {
    if (baru.url().includes(IZIN_TULIS.token)) {
      let bicara = false;
      return baru.onMessage((m) => {
        const x = JSON.parse(m.toString());
        if (x.setup) return baru.send(JSON.stringify({ setupComplete: {} }));
        if (x.realtimeInput?.audioStreamEnd) bicara = false;
        else if (!bicara) {
          bicara = true;
          baru.send(
            JSON.stringify({
              serverContent: { inputTranscription: { text: ucapan } },
            }),
          );
        }
      });
    }
    ws = baru;
    const sapa = sapaan[n++];
    baru.onMessage((m) => {
      const x = JSON.parse(m.toString());
      if (x.setup) return kirim({ setupComplete: {} });
      const text = x.realtimeInput?.text;
      if (!text) return;
      isyarat.push(text);
      if (sapa) bicara(sapa);
    });
  });
  return {
    isyarat,
    sambungan: () => n,
    bicara,
    putus: async () => ws?.close({ code: 1011, reason: "putus" }),
  };
};

/** Mikrofon tiruan; bunyinya diatur `bersuara`. */
export const pasangMik = (page: Page) =>
  page.addInitScript(() => {
    navigator.mediaDevices.getUserMedia = async () => {
      const ctx = new AudioContext();
      const nada = ctx.createOscillator();
      const keras = ctx.createGain();
      // Tidak pernah nol: mikrofon yang benar-benar kosong dianggap mati.
      keras.gain.value = 0.001;
      const keluar = ctx.createMediaStreamDestination();
      nada.connect(keras).connect(keluar);
      nada.start();
      (window as unknown as { __mik: AudioParam }).__mik = keras.gain;
      return keluar.stream;
    };
  });

/** Pelajar bicara selama `ms`, lalu diam. */
export const bersuara = async (page: Page, ms: number) => {
  const atur = (v: number) =>
    page.evaluate((v) => {
      (window as unknown as { __mik: AudioParam }).__mik.value = v;
    }, v);
  await atur(0.4);
  await page.waitForTimeout(ms);
  await atur(0.001);
};
