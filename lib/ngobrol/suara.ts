// Mikrofon dan pengeras suara untuk Ngobrol Live. Google menerima PCM 16 bit
// 16 kHz dan mengirim PCM 16 bit 24 kHz, keduanya base64.

export const LAJU_KIRIM = 16_000;
const LAJU_TERIMA = 24_000;
/** Jarak ke potongan pertama, supaya sambungannya tidak putus-putus. */
const ANCANG = 0.05;

/** Kenapa mikrofonnya tidak bisa dibuka. */
export type JenisMik = "ditolak" | "tanpa-mik" | "browser";
export class GagalMik extends Error {
  constructor(readonly jenis: JenisMik) {
    super(jenis);
  }
}

export const keBase64 = (x: Int16Array) => {
  const u = new Uint8Array(x.buffer);
  let s = "";
  for (let i = 0; i < u.length; i += 32_768)
    s += String.fromCharCode(...u.subarray(i, i + 32_768));
  return btoa(s);
};

/** Suara mikrofon → PCM 16 bit 16 kHz. */
export const pcmKirim = (x: Float32Array, laju: number) => {
  const r = laju / LAJU_KIRIM;
  const n = Math.floor(x.length / r);
  const pcm = new Int16Array(n);
  for (let i = 0; i < n; i++) {
    const a = Math.floor(i * r);
    const b = Math.max(a + 1, Math.floor((i + 1) * r));
    let s = 0;
    for (let j = a; j < b; j++) s += x[j];
    pcm[i] = Math.max(-1, Math.min(1, s / (b - a))) * 32_767;
  }
  return pcm;
};

/** Potongan PCM 16 kHz → satu file WAV. */
export const wav = (potongan: Int16Array[]) => {
  const n = potongan.reduce((a, p) => a + p.length, 0) * 2;
  const v = new DataView(new ArrayBuffer(44));
  const tulis = (i: number, s: string) =>
    [...s].forEach((c, j) => v.setUint8(i + j, c.charCodeAt(0)));
  tulis(0, "RIFF");
  v.setUint32(4, 36 + n, true);
  tulis(8, "WAVEfmt ");
  v.setUint32(16, 16, true);
  v.setUint16(20, 1, true); // PCM
  v.setUint16(22, 1, true); // mono
  v.setUint32(24, LAJU_KIRIM, true);
  v.setUint32(28, LAJU_KIRIM * 2, true);
  v.setUint16(32, 2, true);
  v.setUint16(34, 16, true);
  tulis(36, "data");
  v.setUint32(40, n, true);
  return new Blob([v, ...(potongan as Int16Array<ArrayBuffer>[])], {
    type: "audio/wav",
  });
};

/** PCM base64 dari Google → contoh suara -1..1. */
export const pcmTerima = (data: string) => {
  const u = Uint8Array.from(atob(data), (c) => c.charCodeAt(0));
  const v = new DataView(u.buffer);
  return Float32Array.from(
    { length: u.length >> 1 },
    (_, i) => v.getInt16(i * 2, true) / 32_768,
  );
};

// Mengirim suara mikrofon tiap 20 milidetik, dan sekeras apa yang sedang diputar
// (masukan kedua).
const PEREKAM = `registerProcessor("mik", class extends AudioWorkletProcessor {
  constructor() { super(); this.b = []; this.n = 0; this.p = 0; }
  process([masuk, putar]) {
    const c = masuk[0];
    if (!c) return true;
    this.b.push(c.slice());
    this.n += c.length;
    for (const s of putar[0] ?? []) this.p += s * s;
    if (this.n >= sampleRate / 50) {
      const x = new Float32Array(this.n);
      let o = 0;
      for (const p of this.b) { x.set(p, o); o += p.length; }
      this.port.postMessage({ x, putar: Math.sqrt(this.p / this.n) }, [x.buffer]);
      this.b = [];
      this.n = this.p = 0;
    }
    return true;
  }
});`;

const BLUETOOTH = /bluetooth|airpods|hands-?free/i;
const LAPTOP = /macbook|built-in|internal|microphone array/i;

const minta = (deviceId?: string) =>
  navigator.mediaDevices.getUserMedia({
    audio: {
      deviceId: deviceId ? { exact: deviceId } : undefined,
      echoCancellation: true,
      noiseSuppression: true,
      autoGainControl: true,
    },
  });

// Mikrofon earphone Bluetooth merekam seburuk telepon, jadi AI salah dengar.
// Kalau laptopnya punya mikrofon sendiri, pakai itu; suara AI tetap di earphone.
// Chrome menulis jenisnya di nama mikrofon ("… (Bluetooth)"). Safari hanya
// menulis merek earphone-nya, jadi di sana selalu mikrofon laptop yang dipakai.
// shortcut: hanya laptop, nama mikrofon HP belum dicek; tambah setelah uji di
// HP asli.
export const bukaMik = async () => {
  const mik = await minta();
  const nama = mik.getAudioTracks()[0].label;
  if (LAPTOP.test(nama) || (nama.includes("(") && !BLUETOOTH.test(nama)))
    return mik;
  const laptop = (await navigator.mediaDevices.enumerateDevices()).find(
    (d) => d.kind === "audioinput" && LAPTOP.test(d.label),
  );
  if (!laptop) return mik;
  mik.getTracks().forEach((t) => t.stop());
  return minta(laptop.deviceId);
};

export interface Suara {
  /** Putar satu potongan setelah yang sebelumnya. */
  putar: (data: string) => void;
  /** Diamkan sekarang juga. */
  hentikan: () => void;
  berbunyi: () => boolean;
  /** Lepas mikrofon dan pengeras suaranya. */
  tutup: () => void;
}

/** Buka mikrofon (browser menanyakan izinnya). Gagal → `GagalMik`. */
export const bukaSuara = async (
  /** `putar`: kerasnya (RMS) yang sedang diputar. */
  onMik: (x: Float32Array, laju: number, putar: number) => void,
  /** Semua yang diputar sudah habis. */
  onHabis: () => void,
): Promise<Suara> => {
  if (
    !navigator.mediaDevices?.getUserMedia ||
    typeof AudioWorkletNode === "undefined"
  )
    throw new GagalMik("browser");
  let mik: MediaStream;
  try {
    mik = await bukaMik();
  } catch (e) {
    const nama = e instanceof Error ? e.name : "";
    console.warn("[mic]", nama);
    throw new GagalMik(
      nama === "NotAllowedError" || nama === "SecurityError"
        ? "ditolak"
        : "tanpa-mik",
    );
  }
  // Dibuat setelah mikrofonnya terbuka: earphone Bluetooth bisa mengganti laju
  // suaranya saat itu.
  const ctx = new AudioContext();
  const tutup = () => {
    mik.getTracks().forEach((t) => t.stop());
    void ctx.close();
  };
  try {
    await ctx.resume();
    const url = URL.createObjectURL(
      new Blob([PEREKAM], { type: "text/javascript" }),
    );
    await ctx.audioWorklet.addModule(url);
    URL.revokeObjectURL(url);
  } catch {
    tutup();
    throw new GagalMik("browser");
  }
  const rekam = new AudioWorkletNode(ctx, "mik", { numberOfInputs: 2 });
  rekam.port.onmessage = (
    e: MessageEvent<{ x: Float32Array; putar: number }>,
  ) => onMik(e.data.x, ctx.sampleRate, e.data.putar);
  const keluar = ctx.createGain();
  keluar.connect(ctx.destination);
  keluar.connect(rekam, 0, 1);
  ctx.createMediaStreamSource(mik).connect(rekam);

  const main = new Set<AudioBufferSourceNode>();
  let jadwal = 0;
  return {
    putar: (data) => {
      const x = pcmTerima(data);
      if (!x.length) return;
      const buf = ctx.createBuffer(1, x.length, LAJU_TERIMA);
      buf.copyToChannel(x, 0);
      const n = ctx.createBufferSource();
      n.buffer = buf;
      n.connect(keluar);
      const kapan = Math.max(ctx.currentTime + ANCANG, jadwal);
      n.start(kapan);
      jadwal = kapan + buf.duration;
      main.add(n);
      n.onended = () => {
        main.delete(n);
        if (!main.size) onHabis();
      };
    },
    hentikan: () => {
      for (const n of main) {
        n.onended = null;
        n.stop();
      }
      main.clear();
      jadwal = 0;
    },
    berbunyi: () => main.size > 0,
    tutup,
  };
};
