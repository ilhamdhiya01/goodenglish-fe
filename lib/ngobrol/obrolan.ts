import { DETIK_TERHITUNG } from "@/const/ngobrol.constant";
import type { LevelId } from "@/lib/types/session.types";
import {
  akhiriNgobrol,
  bantuNgobrol,
  jedaNgobrol,
  lanjutNgobrol,
  mulaiNgobrol,
  tulisNgobrol,
} from "@/services/ngobrol.service";

import { buatGema } from "./gema";
import { type PesanGoogle, sambungGoogle } from "./google";
import { buatLangsung } from "./langsung";
import { masihMikir } from "./mikir";
import type {
  Bantuan,
  BarisNgobrol,
  IzinNgobrol,
  Keadaan,
  TopikId,
  Tunggu,
  Ucapan,
} from "./ngobrol.types";
import {
  bukaSuara,
  GagalMik,
  type JenisMik,
  keBase64,
  pcmKirim,
  type Suara,
} from "./suara";
import { berhenti } from "./tampilan";
import { buatTelinga } from "./telinga";
import { buatTulisan } from "./tulisan";

// Satu obrolan: buka mikrofon, minta izin ke server, lalu sambung langsung ke
// Gemini Live. Tanpa React, supaya bisa dites dengan sambungan palsu.

const SAPA =
  "[The learner is ready. Greet them in one short sentence and ask your first question.]";
const isiObrolan = (ucapan: Ucapan[]) =>
  ucapan
    .filter((u) => u.teks)
    .map((u) => `${u.dari === "ai" ? "You" : "Learner"}: ${u.teks.trim()}`)
    .join("\n");
/** Google membuang suara yang lama supaya hemat (`contextWindowCompression` di
 * BE), sekitar tiap satu menit. Teksnya jauh lebih kecil, jadi dikirim ulang
 * supaya AI tetap ingat dari awal. */
const INGAT = (ucapan: Ucapan[]) =>
  `[Note from the app, do not answer it. The talk so far:
${isiObrolan(ucapan)}
Keep this in mind and go on as before.]`;
const INGAT_MS = 45_000;
/** Dikirim di awal sambungan berikutnya. Sesinya baru, jadi yang sudah
 * diucapkan ikut dikirim. Ingatan bawaan Google tidak dipakai: ia menolak
 * selama sambungan lama belum dianggap mati, misalnya saat Wi-Fi hilang. */
const KEMBALI = (sebab: string, ucapan: Ucapan[], terpotong: boolean) =>
  `[${sebab} The talk so far:
${isiObrolan(ucapan)}
Go on from exactly there, about the same thing: no greeting, no new topic. ${
    sebab === DIBANTU
      ? "Say in a few words that you go on, then ask your last question again."
      : ucapan.findLast((u) => u.teks)?.dari === "aku"
        ? "The learner spoke last and you have not answered yet: answer that now."
        : terpotong
          ? "Your last line was cut off in the middle: say it again in full, and finish it."
          : "Say in a few words what you were talking about, then ask your last question again."
  }]`;
const DIJEDA = "The learner paused the talk and is back.";
const DIBANTU =
  "The learner stopped to get help with your last question and is back.";
const TERPUTUS = "The connection dropped for a moment and is back.";
/** AI menutup obrolannya sendiri, mulai dari balasan berikutnya. */
const TERAKHIR =
  "[About 45 seconds are left. In your next reply, ask one last short question and say it is the last one. After the learner answers it, react in one short sentence and say goodbye, with no question.]";
const TERAKHIR_DETIK = 45;
const PAMIT =
  "[Time is up. In your next reply, react in one short sentence and say goodbye, with no question.]";
/** Sisa waktunya tidak cukup lagi untuk satu pertanyaan. */
const PAMIT_DETIK = 15;
/** Dari izin sampai AI menyapa. Bersama batas waktu izin di server masih di
 * bawah 30 detik, jadi yang gagal tersambung tidak mengurangi jatah. */
const SAMBUNG_MS = 15_000;
/** Suara yang ternyata bukan ucapan tidak dijawab AI: kembali ke giliranmu. */
const PIKIR_MS = 8_000;
/** Ada ucapannya, teksnya sudah tidak berubah selama ini, dan AI belum
 * menjawab (biasanya di bawah 2 detik): sambungannya mati, jadi disambung lagi.
 * Dihitung dari teksnya, karena bunyi di sekitar bisa mengulang "berpikir". */
const MACET_MS = 6_000;
/** Waktu habis: yang sedang bicara boleh selesai selama ini. Izin dari server
 * berlaku 30 detik lebih lama dari waktunya. */
const TAMBAHAN_MS = 20_000;
/** Waktu habis saat pelajar memikirkan jawabannya. */
const JAWAB_MS = 8_000;
/** Pelajar diam selama ini di gilirannya: dijeda. */
const DIAM_MS = 30_000;
/** Diam selama ini: tawarkan bantuan. */
const LAMA_MS = 10_000;
/** Mikrofonnya benar-benar kosong selama ini: mati atau lepas. Ruangan yang
 * sepi masih ada bunyinya. */
const BISU_MS = 8_000;
/** Bicara tanpa jeda selama ini: mungkin suara di sekitarnya. */
const RAMAI_MS = 15_000;
/** Terputus: dicoba terus selama ini, sama dengan waktu yang dikembalikan
 * server. */
const PUTUS_MS = 60_000;
/** Suara yang belum terkirim sebanyak ini (sekitar 5 detik): sambungannya mati. */
const MACET_BYTE = 215_000;
/** Berhenti di tengah kalimat: AI menunggu selama ini lebih lama. */
const MIKIR_MS = 3_000;
/** Awal ucapan yang ikut dikirim dan ditulis: sebelum terdeteksi di sini. */
const AWAL_MS = 500;
/** Lanjut setelah mikir: yang dikirim ke Google hanya sependek ini. Isinya
 * hampir semua sunyi, dan bersama diam yang sudah terkirim bisa genap 1 detik,
 * jadi AI menyahut tepat saat pelajar lanjut (diuji Des 2026). */
const AWAL_LANJUT_MS = 120;
/** Dilanjutkan: teks ucapan terakhir ditunggu paling lama selama ini, supaya AI
 * tahu apa yang tadi diucapkan. */
const TERAKHIR_MS = 3_000;
/** Selesai: teks ucapan yang masih ditulis ditunggu paling lama selama ini,
 * supaya catatannya tidak mengoreksi teks sementara. */
const TUNTAS_MS = 8_000;
/** Batas yang diterima server. */
const MAKS_BARIS = 200;
const MAKS_HURUF = 1000;

export interface HasilObrolan {
  id: string;
  detik: number;
  /** Berapa kali pelajar bicara, dari yang ada teksnya. */
  giliran: number;
  /** Teksnya, untuk dikirim lagi kalau tadi tidak sampai ke server. */
  isi: BarisNgobrol[];
  /** `jeda` = dijeda lebih lama dari yang boleh. */
  sebab: "akhiri" | "waktu" | "putus" | "jeda";
}

/** Gagal mulai: jenis layarnya, atau kode dari server. */
export type GagalMulai = { jenis: JenisMik } | { kode: string };

interface Kabar {
  keadaan: (k: Keadaan) => void;
  ucapan: (u: Ucapan[]) => void;
  sisa: (detik: number) => void;
  /** Sudah diakhiri, tinggal menunggu teks terakhir dan server. Lamanya masih
   * perkiraan. */
  menutup: (h: Pick<HasilObrolan, "detik" | "giliran">) => void;
  selesai: (h: HasilObrolan) => void;
  gagal: (g: GagalMulai) => void;
  /** Mau dilanjutkan, tapi mikrofonnya tidak bisa dibuka. Tetap dijeda. */
  gagalMik: () => void;
  /** Dijeda: berapa kali lagi obrolannya bisa dilanjutkan. */
  sisaLanjut: (kali: number) => void;
}

export interface KendaliObrolan {
  /** Bola ditekan: sela AI, selesai bicara, atau lanjut setelah dijeda. */
  bola: () => void;
  /** `bantu`: untuk membuka Bantu aku, jadi AI mengulang pertanyaannya. */
  jeda: (bantu?: boolean) => void;
  /** Putar lagi ucapan AI terakhir. */
  ulangi: () => void;
  bantuan: (teks: string) => Promise<Bantuan>;
  /** Dijeda: lanjut. Terputus: coba sekarang. */
  lanjut: () => void;
  akhiri: () => void;
  /** Tutup sekarang juga, tanpa menunggu teks terakhir; beres setelah server
   * tahu. */
  batal: () => Promise<void>;
}

/** Jawaban server yang berarti obrolannya sudah tidak bisa dilanjutkan. */
const TIDAK_BISA_LANJUT: Record<string, HasilObrolan["sebab"] | undefined> = {
  ngobrol_time_up: "waktu",
  ngobrol_pause_expired: "jeda",
  ngobrol_resume_limit: "putus",
  ngobrol_ended: "putus",
  ngobrol_session_not_found: "putus",
};

const rms = (x: Float32Array) =>
  Math.sqrt(x.reduce((a, s) => a + s * s, 0) / x.length);

export const mulaiObrolan = (
  { topik, level, tunggu }: { topik: TopikId; level: LevelId; tunggu: Tunggu },
  kabar: Kabar,
): KendaliObrolan => {
  let k: Keadaan = "sambung";
  let tutup = false;
  let id: string | null = null;
  let suara: Suara | null = null;
  let ws: WebSocket | null = null;
  let jam: ReturnType<typeof setInterval> | undefined;
  let batas: ReturnType<typeof setTimeout> | undefined;
  /** Kapan waktunya habis; `null` = waktunya berhenti, AI belum bicara. */
  let tenggat: number | null = null;
  let menyapa = false;
  let ingatSejak = 0;
  let total = 0;
  let sisa = 0;
  let ucapan: Ucapan[] = [];
  let gelembungBaru = true;
  let ucapanAi = "";
  /** Suara giliran AI yang terakhir, untuk Ulangi. */
  let rekaman: string[] = [];
  /** AI selesai mengirim gilirannya; suaranya mungkin masih diputar. */
  let terkirim = false;
  /** Disela lewat bola: sisa giliran AI ini dibuang. */
  let buang = false;
  let akuBicara = false;
  /** Kapan keadaan ini mulai. */
  let sejak = 0;
  /** Sejak kapan pelajar ditunggu. */
  let diamSejak = 0;
  /** Terakhir kali mikrofonnya tidak kosong, dan pelajar berhenti sebentar. */
  let bunyi = 0;
  let napas = 0;
  /** Terakhir kali teks ucapannya berubah, atau pelajar masih mikir. */
  let teksSejak = 0;
  /** Bola ditekan saat bicara: suara setelah itu bukan ucapannya. */
  let selesaiBicara = false;
  /** Menutup obrolan: 1 = AI diminta, 2 = tinggal jawaban terakhir, 3 = AI
   * pamit. */
  let penutup: 0 | 1 | 2 | 3 = 0;
  /** Kapan sambungannya berhenti, dan kapan mulai dicoba lagi. */
  let berhentiSejak = 0;
  let cobaSejak: number | null = null;
  let percobaan = 0;
  let mencoba = false;
  let ulang: ReturnType<typeof setTimeout> | undefined;
  let sebabBerhenti = TERPUTUS;
  let dijeda: Promise<unknown> | undefined;
  let ditutup: ReturnType<typeof akhiriNgobrol> | undefined;
  /** Ucapan AI yang terakhir belum selesai diucapkan. */
  let terpotong = false;
  const telinga = buatTelinga(tunggu * 1000);
  const gema = buatGema();
  /** Selagi AI bicara: sejak kapan pelajar ikut bicara. Kabar dari
   * Google bahwa AI disela bisa terlambat di jaringan HP. */
  let selaSejak: number | null = null;
  /** Google mendengar suara yang asli hanya selagi pelajar bicara, selain itu
   * sunyi: gema dan suara di sekitar membuatnya salah mengira. */
  let terbuka = false;
  /** Yang belum dikirim, paling lama `AWAL_MS`. */
  let awalan: Int16Array[] = [];
  const kabarUcapan = () => kabar.ucapan(ucapan.filter((u) => u.teks));
  const teksAku = (idUcapan: string, teks: string) => {
    if (ucapan.find((u) => u.id === idUcapan)?.teks !== teks)
      teksSejak = performance.now();
    ucapan = ucapan.map((u) => (u.id === idUcapan ? { ...u, teks } : u));
    if (!tutup) kabarUcapan();
  };
  const tulisan = buatTulisan(
    async (audio, draf) => (await tulisNgobrol(id!, audio, draf)).data,
    teksAku,
  );

  const ke = (baru: Keadaan) => {
    if (baru === k) return;
    k = baru;
    sejak = performance.now();
    selesaiBicara = false;
    if (k === "siap") diamSejak = sejak;
    if (k === "siap" || aiBicara()) {
      telinga.ulang();
      terbuka = false;
      selaSejak = null;
    }
    kabar.keadaan(k);
  };
  const aiBicara = () => k === "ai" || k === "akhir";
  /** Giliran pelajar, dan ia belum bicara. */
  const ditunggu = () => k === "siap" || k === "lama" || k === "bisu";
  const kirim = (isi: object) => ws?.send(JSON.stringify(isi));
  const isyarat = (text: string) => kirim({ realtimeInput: { text } });

  const lepasSambungan = () => {
    clearTimeout(batas);
    clearInterval(jam);
    tenggat = null;
    if (ws) {
      ws.onclose = ws.onmessage = null;
      ws.close();
    }
    ws = null;
  };
  const bereskan = () => {
    tutup = true;
    lepasSambungan();
    clearTimeout(ulang);
    window.removeEventListener("offline", putus);
    window.removeEventListener("online", cobaSekarang);
    suara?.hentikan();
    suara?.tutup();
  };
  const giliran = () =>
    ucapan.filter((u) => u.dari === "aku" && u.teks.trim()).length;
  const baris = (): BarisNgobrol[] =>
    ucapan
      .filter((u) => u.teks.trim())
      .slice(-MAKS_BARIS)
      .map((u) => ({
        role: u.dari === "ai" ? "ai" : "user",
        text: u.teks.trim().slice(0, MAKS_HURUF),
      }));
  /** Satu kali saja, siapa pun yang lebih dulu. */
  const tutupDiServer = (id: string) =>
    (ditutup ??= akhiriNgobrol(id, baris()));
  const akhiri = async (sebab: HasilObrolan["sebab"]) => {
    if (tutup) return;
    bereskan();
    akuSelesai();
    tulisan.pakai(null);
    if (!id) return kabar.gagal({ kode: "" });
    const kira = total - sisa;
    if (kira >= DETIK_TERHITUNG) {
      kabar.menutup({ detik: kira, giliran: giliran() });
      await Promise.race([
        tulisan.tuntas(),
        new Promise((r) => setTimeout(r, TUNTAS_MS)),
      ]);
    }
    // Jatah dihitung dengan jam server; jam di sini hanya kalau tidak terjawab.
    const detik = await tutupDiServer(id).then(
      (r) => r.data.usedSec,
      () => kira,
    );
    kabar.selesai({ id, detik, giliran: giliran(), isi: baris(), sebab });
  };
  const batal = async () => {
    if (!tutup) bereskan();
    tulisan.pakai(null);
    if (id) await tutupDiServer(id).catch(() => {});
  };
  const gagal = async (g: GagalMulai) => {
    if (tutup) return;
    await batal();
    kabar.gagal(g);
  };

  const aiLengkap = () => {
    ucapan = ucapan.map((u) =>
      u.id === ucapanAi ? { ...u, lengkap: true } : u,
    );
    kabarUcapan();
  };
  const giliranSelesai = () => {
    if (suara?.berbunyi()) return;
    if (k === "ulang") return ke("siap");
    if (!aiBicara() || !terkirim) return;
    if (penutup === 3) return void akhiri("waktu");
    gelembungBaru = true;
    ke("siap");
  };

  // Tempat teksnya disiapkan sekarang, supaya tetap di atas jawaban AI
  // walaupun teksnya baru datang setelah itu.
  const akuMulai = (ms: number, sela = false) => {
    napas = performance.now();
    if (akuBicara) return;
    akuBicara = true;
    const idUcapan = String(ucapan.length);
    ucapan = [...ucapan, { id: idUcapan, dari: "aku", teks: "" }];
    tulisan.mulai(idUcapan, ms, sela);
  };
  const akuSelesai = () => {
    if (!akuBicara) return;
    akuBicara = false;
    tulisan.selesai();
  };

  /** Pelajar berhenti di tengah kalimat. */
  const mikir = () =>
    k === "aku" &&
    performance.now() - napas < MIKIR_MS &&
    masihMikir(ucapan.findLast((u) => u.dari === "aku")?.teks ?? "");

  /** Yang ditulis sama dengan yang didengar AI, kecuali sunyi selagi pelajar
   * mikir: Google menghitung lamanya diam dari suara yang diterimanya, jadi
   * selama itu tidak dikirimi apa-apa. */
  const kirimSuara = (pcm: Int16Array, tahan = false) => {
    tulisan.suara(pcm);
    if (tahan) return;
    kirim({
      realtimeInput: {
        audio: { data: keBase64(pcm), mimeType: "audio/pcm;rate=16000" },
      },
    });
  };
  const padaMik = (x: Float32Array, laju: number, putar: number) => {
    const keras = rms(x);
    const ms = (x.length / laju) * 1000;
    const batasGema = gema.ambang(keras, putar, ms, {
      aiBicara: aiBicara(),
      belajar: !terbuka,
    });
    if (keras) bunyi = performance.now();
    // Sebelum AI bicara tidak dikirim: suara di sekitar bisa membatalkan
    // sapaannya.
    // Saat ucapan AI diputar ulang juga tidak: suaranya bisa ikut terekam.
    if (tutup || tenggat === null || selesaiBicara || k === "ulang") return;
    const pcm = pcmKirim(x, laju);
    const tahan = !terbuka && mikir();
    if (tahan) teksSejak = performance.now();
    const t = telinga.dengar(keras, ms, batasGema, tahan);
    if (t === "mulai" || t === "lanjut") terbuka = true;
    else if (t) terbuka = false;
    awalan.push(pcm);
    if (terbuka) {
      const lewati = tahan ? awalan.length - AWAL_LANJUT_MS / ms : 0;
      awalan.forEach((p, i) => kirimSuara(p, i < lewati));
      awalan = [];
    } else {
      kirimSuara(new Int16Array(pcm.length), tahan);
      if (awalan.length * ms > AWAL_MS) awalan.shift();
    }
    if (aiBicara()) {
      if (t === "mulai") selaSejak = performance.now();
      return;
    }
    if (k === "bisu" && keras) ke("siap");
    if (t === "mulai") {
      akuMulai(AWAL_MS);
      ke("aku");
    } else if (t === "jeda") {
      napas = performance.now();
      tulisan.jeda();
    } else if (t === "lanjut") tulisan.lanjut();
    else if (t === "selesai") ke("pikir");
  };

  const detak = () => {
    if (tenggat === null) return;
    const kini = performance.now();
    if ((ws?.bufferedAmount ?? 0) > MACET_BYTE) return putus();
    const lewat = kini - tenggat;
    const baru = Math.max(0, Math.ceil(-lewat / 1000));
    if (baru !== sisa) kabar.sisa((sisa = baru));
    // Isyarat hanya dikirim saat pelajar bicara: saat AI bicara ucapannya
    // terpotong, dan saat sunyi AI kadang langsung menjawabnya.
    if (k === "aku" || k === "ramai") {
      if (penutup < 2 && sisa <= PAMIT_DETIK) {
        isyarat(PAMIT);
        penutup = 2;
      } else if (!penutup && sisa <= TERAKHIR_DETIK) {
        isyarat(TERAKHIR);
        penutup = 1;
      } else if (kini - ingatSejak > INGAT_MS) {
        isyarat(INGAT(ucapan));
        ingatSejak = kini;
      }
    }
    if (lewat > (ditunggu() ? JAWAB_MS : TAMBAHAN_MS))
      return void akhiri("waktu");
    if (ditunggu() && kini - diamSejak > DIAM_MS) return jeda("jeda-otomatis");
    if (ditunggu() && kini - Math.max(bunyi, diamSejak) > BISU_MS) ke("bisu");
    if (k === "siap" && kini - sejak > LAMA_MS) ke("lama");
    if (k === "aku" && kini - napas > RAMAI_MS) ke("ramai");
    if (k === "pikir") {
      const akhir = ucapan.at(-1);
      if (akhir?.dari !== "aku" || !akhir.teks) {
        if (kini - sejak > PIKIR_MS) ke("siap");
      } else if (kini - teksSejak > MACET_MS) putus();
    }
  };

  const terima = (m: PesanGoogle, awal: string) => {
    if (m.setupComplete) return isyarat(awal);
    const c = m.serverContent;
    if (!c) return;
    if (c.interrupted) {
      suara?.hentikan();
      aiLengkap();
      gelembungBaru = true;
      buang = false;
      if (aiBicara()) {
        const kini = performance.now();
        akuMulai(AWAL_MS + kini - (selaSejak ?? kini), true);
        telinga.mulai();
        terbuka = true;
        ke("aku");
      }
    }
    const teks = c.outputTranscription?.text;
    if (teks && !buang) {
      if (gelembungBaru) {
        ucapanAi = String(ucapan.length);
        ucapan = [...ucapan, { id: ucapanAi, dari: "ai", teks }];
      } else
        ucapan = ucapan.map((u) =>
          u.id === ucapanAi ? { ...u, teks: u.teks + teks } : u,
        );
      gelembungBaru = false;
      kabarUcapan();
    }
    for (const p of c.modelTurn?.parts ?? []) {
      if (!p.inlineData?.data) continue;
      if (!aiBicara() && !buang) rekaman = [];
      rekaman.push(p.inlineData.data);
      if (buang) continue;
      if (tenggat === null) {
        menyapa = true;
        cobaSejak = null;
        percobaan = 0;
        ingatSejak = performance.now();
        tenggat = ingatSejak + sisa * 1000;
        clearTimeout(batas);
        jam = setInterval(detak, 250);
      }
      if (penutup === 1 && !aiBicara()) penutup = 2;
      else if (penutup === 2 && akuBicara) penutup = 3;
      akuSelesai();
      terkirim = false;
      suara?.putar(p.inlineData.data);
      ke(penutup === 2 ? "akhir" : "ai");
    }
    if (c.generationComplete || c.turnComplete) aiLengkap();
    if (c.turnComplete) {
      terkirim = true;
      buang = false;
      giliranSelesai();
    }
  };

  const buka = (izin: IzinNgobrol, awal: string) => {
    kabar.sisa((sisa = izin.remainingSec));
    batas = setTimeout(putus, SAMBUNG_MS);
    gelembungBaru = true;
    terkirim = buang = false;
    penutup = 0;
    tulisan.pakai(izin.words && buatLangsung(izin.words, tulisan.langsung));
    ws = sambungGoogle(
      izin,
      (m) => terima(m, awal),
      (e) => {
        console.warn("[ngobrol]", e.code, e.reason);
        putus();
      },
    );
  };

  /** Hentikan sambungan dan suaranya; obrolannya masih bisa dilanjutkan. */
  const hentikan = () => {
    terpotong = aiBicara() && (!terkirim || !!suara?.berbunyi());
    lepasSambungan();
    suara?.hentikan();
    akuSelesai();
    tulisan.pakai(null);
    aiLengkap();
    berhentiSejak = performance.now();
  };

  // Satu izin hanya untuk satu sambungan, jadi selalu minta izin baru.
  const sambungLagi = async () => {
    if (tutup || mencoba || ws) return;
    mencoba = true;
    clearTimeout(ulang);
    try {
      await dijeda;
      const teksTerakhir = Promise.race([
        tulisan.tuntas(),
        new Promise((r) => setTimeout(r, TERAKHIR_MS)),
      ]);
      const { data } = await lanjutNgobrol(id!, {
        wait: tunggu,
        lostSec: Math.round((performance.now() - berhentiSejak) / 1000),
      });
      await teksTerakhir;
      mencoba = false;
      if (tutup) return;
      buka(data, KEMBALI(sebabBerhenti, ucapan, terpotong));
    } catch (e) {
      mencoba = false;
      if (tutup) return;
      const sebab = TIDAK_BISA_LANJUT[e instanceof Error ? e.message : ""];
      if (sebab) void akhiri(sebab);
      else cobaLagi();
    }
  };
  const cobaLagi = () => {
    ke("putus");
    cobaSejak ??= performance.now();
    if (performance.now() - cobaSejak > PUTUS_MS) return void akhiri("putus");
    clearTimeout(ulang);
    ulang = setTimeout(
      () => (navigator.onLine ? sambungLagi() : cobaLagi()),
      Math.min(percobaan++ * 2_000, 8_000),
    );
  };
  const cobaSekarang = () => {
    if (k === "putus") void sambungLagi();
  };
  const putus = () => {
    if (tutup || k === "jeda" || k === "jeda-otomatis") return;
    if (!menyapa) return void (ws && gagal({ kode: "" }));
    // Waktunya memang sudah habis; izinnya ikut habis.
    if (tenggat !== null && performance.now() > tenggat)
      return void akhiri("waktu");
    if (ws && tenggat !== null) {
      hentikan();
      sebabBerhenti = TERPUTUS;
    } else lepasSambungan();
    if (!mencoba) cobaLagi();
  };

  const jeda = (jenis: "jeda" | "jeda-otomatis", sebab = DIJEDA) => {
    if (tutup || !menyapa || berhenti(k)) return;
    hentikan();
    suara?.tutup();
    suara = null;
    sebabBerhenti = sebab;
    // Gagal terkirim: waktunya dikembalikan server saat dilanjutkan.
    dijeda = jedaNgobrol(id!, baris()).then(
      (r) => kabar.sisaLanjut(r.data.resumesLeft),
      () => {},
    );
    ke(jenis);
  };
  const lanjut = async () => {
    if (k !== "jeda" && k !== "jeda-otomatis") return cobaSekarang();
    ke("lanjut");
    try {
      const s = await bukaSuara(padaMik, giliranSelesai);
      if (tutup) return s.tutup();
      suara = s;
    } catch {
      if (tutup) return;
      ke("jeda");
      return kabar.gagalMik();
    }
    await sambungLagi();
  };

  const sambung = async () => {
    try {
      const s = await bukaSuara(padaMik, giliranSelesai);
      if (tutup) return s.tutup();
      suara = s;
    } catch (e) {
      return gagal({ jenis: e instanceof GagalMik ? e.jenis : "browser" });
    }
    try {
      const { data } = await mulaiNgobrol({
        topic: topik,
        level,
        wait: tunggu,
      });
      if (tutup) return void akhiriNgobrol(data.id, []).catch(() => {});
      id = data.id;
      total = data.remainingSec;
      buka(data, SAPA);
    } catch (e) {
      return gagal({ kode: e instanceof Error ? e.message : "" });
    }
  };
  window.addEventListener("offline", putus);
  window.addEventListener("online", cobaSekarang);
  void sambung();

  return {
    bola: () => {
      if (aiBicara()) {
        buang = !terkirim;
        suara?.hentikan();
        gelembungBaru = true;
        ke("siap");
      } else if (k === "ulang") {
        suara?.hentikan();
        ke("siap");
      } else if (k === "aku" || k === "ramai") {
        kirim({ realtimeInput: { audioStreamEnd: true } });
        tulisan.jeda();
        telinga.ulang();
        ke("pikir");
        selesaiBicara = true;
      } else if (k === "jeda" || k === "jeda-otomatis") void lanjut();
    },
    jeda: (bantu) => jeda("jeda", bantu ? DIBANTU : DIJEDA),
    ulangi: () => {
      if (!rekaman.length || !(aiBicara() || ditunggu() || k === "ulang"))
        return;
      suara?.hentikan();
      if (!aiBicara()) ke("ulang");
      for (const x of rekaman) suara?.putar(x);
    },
    bantuan: async (teks) => {
      const { data } = await bantuNgobrol(id!, teks);
      return { arti: data.meaning, tanya: data.question, mulai: data.starts };
    },
    lanjut: () => void lanjut(),
    akhiri: () => void akhiri("akhiri"),
    batal,
  };
};
