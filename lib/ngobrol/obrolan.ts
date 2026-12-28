import type { LevelId } from "@/lib/types/session.types";
import {
  akhiriNgobrol,
  mulaiNgobrol,
  tulisNgobrol,
} from "@/services/ngobrol.service";

import type { Keadaan, TopikId, Tunggu, Ucapan } from "./ngobrol.types";
import {
  bukaSuara,
  GagalMik,
  type JenisMik,
  keBase64,
  pcmKirim,
  type Suara,
} from "./suara";
import { buatTelinga } from "./telinga";
import { buatTulisan } from "./tulisan";

// Satu obrolan: buka mikrofon, minta izin ke server, lalu sambung langsung ke
// Gemini Live. Tanpa React, supaya bisa dites dengan sambungan palsu.

const ALAMAT =
  "wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1alpha.GenerativeService.BidiGenerateContentConstrained?access_token=";
const SAPA =
  "[The learner is ready. Greet them in one short sentence and ask your first question.]";
/** Dari izin sampai AI menyapa. Bersama batas waktu izin di server masih di
 * bawah 30 detik, jadi yang gagal tersambung tidak mengurangi jatah. */
const SAMBUNG_MS = 15_000;
/** Suara yang ternyata bukan ucapan tidak dijawab AI: kembali ke giliranmu. */
const PIKIR_MS = 8_000;
/** Waktu habis: AI boleh menyelesaikan kalimatnya selama ini. Izin dari server
 * berlaku 15 detik lebih lama dari waktunya. */
const TAMBAHAN_MS = 10_000;
/** Awal ucapan yang ikut ditulis: sebelum terdeteksi di sini, dan sebelum Google
 * memberi tahu bahwa AI disela. */
const AWAL_MS = 500;
const AWAL_SELA_MS = 1500;

/** Yang dipakai dari pesan Google. */
interface PesanGoogle {
  setupComplete?: object;
  serverContent?: {
    interrupted?: boolean;
    turnComplete?: boolean;
    outputTranscription?: { text?: string };
    modelTurn?: { parts?: { inlineData?: { data?: string } }[] };
  };
}

export interface HasilObrolan {
  detik: number;
  /** Berapa kali pelajar bicara. */
  giliran: number;
  sebab: "akhiri" | "waktu" | "putus";
}

/** Gagal mulai: jenis layarnya, atau kode dari server. */
export type GagalMulai = { jenis: JenisMik } | { kode: string };

interface Kabar {
  keadaan: (k: Keadaan) => void;
  ucapan: (u: Ucapan[]) => void;
  sisa: (detik: number) => void;
  selesai: (h: HasilObrolan) => void;
  gagal: (g: GagalMulai) => void;
}

export interface KendaliObrolan {
  /** Bola ditekan: sela AI, atau selesai bicara. */
  bola: () => void;
  akhiri: () => void;
  /** Tutup tanpa hasil; beres setelah server tahu. */
  batal: () => Promise<void>;
}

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
  /** AI menyapa: waktunya mulai jalan. */
  let mulai: number | null = null;
  let sisaAwal = 0;
  let sisa = 0;
  let ucapan: Ucapan[] = [];
  let gelembungBaru = true;
  let ucapanAi = "";
  /** AI selesai mengirim gilirannya; suaranya mungkin masih diputar. */
  let terkirim = false;
  /** Disela lewat bola: sisa giliran AI ini dibuang. */
  let buang = false;
  let akuBicara = false;
  let giliran = 0;
  let pikirSejak = 0;
  const telinga = buatTelinga(tunggu * 1000);
  const kabarUcapan = () => kabar.ucapan(ucapan.filter((u) => u.teks));
  const tulisan = buatTulisan(
    async (audio, draf) => (await tulisNgobrol(id!, audio, draf)).data,
    (idUcapan, teks) => {
      if (tutup) return;
      ucapan = ucapan.map((u) => (u.id === idUcapan ? { ...u, teks } : u));
      kabarUcapan();
    },
  );

  const ke = (baru: Keadaan) => {
    if (baru === k) return;
    k = baru;
    if (k === "pikir") pikirSejak = performance.now();
    if (k === "siap") telinga.ulang();
    kabar.keadaan(k);
  };
  const kirim = (isi: object) => ws?.send(JSON.stringify(isi));

  const bereskan = () => {
    tutup = true;
    clearInterval(jam);
    clearTimeout(batas);
    ws?.close();
    suara?.hentikan();
    suara?.tutup();
  };
  const akhiri = async (sebab: HasilObrolan["sebab"]) => {
    if (tutup) return;
    bereskan();
    const lama = Math.round(
      (performance.now() - (mulai ?? performance.now())) / 1000,
    );
    // Jatah dihitung dengan jam server; jam di sini hanya kalau tidak terjawab.
    const detik = id
      ? await akhiriNgobrol(id).then(
          (r) => r.data.usedSec,
          () => lama,
        )
      : lama;
    kabar.selesai({ detik, giliran, sebab });
  };
  const batal = async () => {
    if (tutup) return;
    bereskan();
    if (id) await akhiriNgobrol(id).catch(() => {});
  };
  const gagal = async (g: GagalMulai) => {
    if (tutup) return;
    await batal();
    kabar.gagal(g);
  };

  const giliranSelesai = () => {
    if (k !== "ai" || !terkirim || suara?.berbunyi()) return;
    gelembungBaru = true;
    ke("siap");
  };

  // Tempat teksnya disiapkan sekarang, supaya tetap di atas jawaban AI
  // walaupun teksnya baru datang setelah itu.
  const akuMulai = (ms: number) => {
    if (akuBicara) return;
    akuBicara = true;
    const idUcapan = String(ucapan.length);
    ucapan = [...ucapan, { id: idUcapan, dari: "aku", teks: "" }];
    tulisan.mulai(idUcapan, ms);
  };

  const padaMik = (x: Float32Array, laju: number) => {
    // Sebelum AI menyapa tidak dikirim: suara di sekitar bisa membatalkan
    // sapaannya.
    if (tutup || mulai === null) return;
    const pcm = pcmKirim(x, laju);
    tulisan.suara(pcm);
    kirim({
      realtimeInput: {
        audio: { data: keBase64(pcm), mimeType: "audio/pcm;rate=16000" },
      },
    });
    if (k === "ai") return;
    const t = telinga.dengar(rms(x), (x.length / laju) * 1000);
    if (t === "mulai") {
      akuMulai(AWAL_MS);
      ke("aku");
    } else if (t === "jeda") tulisan.jeda();
    else if (t === "selesai") ke("pikir");
    else if (k === "pikir" && performance.now() - pikirSejak > PIKIR_MS)
      ke("siap");
  };

  const detak = () => {
    if (mulai === null) return;
    const lewat = performance.now() - mulai - sisaAwal * 1000;
    const kini = Math.max(0, Math.ceil(-lewat / 1000));
    if (kini !== sisa) kabar.sisa((sisa = kini));
    // shortcut: ucapan pelajar terpotong kalau waktunya habis saat bicara;
    // diganti AI yang menutup obrolannya sendiri di F3.
    if (lewat >= 0 && (k !== "ai" || lewat > TAMBAHAN_MS)) void akhiri("waktu");
  };

  const terima = (m: PesanGoogle) => {
    if (tutup) return;
    if (m.setupComplete) return kirim({ realtimeInput: { text: SAPA } });
    const c = m.serverContent;
    if (!c) return;
    if (c.interrupted) {
      suara?.hentikan();
      gelembungBaru = true;
      buang = false;
      if (k === "ai") {
        akuMulai(AWAL_SELA_MS);
        telinga.mulai();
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
      if (!p.inlineData?.data || buang) continue;
      if (mulai === null) {
        mulai = performance.now();
        clearTimeout(batas);
        jam = setInterval(detak, 250);
      }
      if (akuBicara) {
        giliran++;
        akuBicara = false;
        tulisan.selesai();
      }
      terkirim = false;
      suara?.putar(p.inlineData.data);
      ke("ai");
    }
    if (c.turnComplete) {
      terkirim = true;
      buang = false;
      giliranSelesai();
    }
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
      if (tutup) return void akhiriNgobrol(data.id).catch(() => {});
      id = data.id;
      sisa = sisaAwal = data.remainingSec;
      kabar.sisa(sisa);
      batas = setTimeout(() => gagal({ kode: "" }), SAMBUNG_MS);
      ws = new WebSocket(ALAMAT + encodeURIComponent(data.token));
      ws.binaryType = "arraybuffer";
      ws.onopen = () => kirim({ setup: { model: `models/${data.model}` } });
      ws.onmessage = (e: MessageEvent<string | ArrayBuffer>) =>
        terima(
          JSON.parse(
            typeof e.data === "string"
              ? e.data
              : new TextDecoder().decode(e.data),
          ),
        );
      // shortcut: sambungan yang putus mengakhiri obrolannya; menyambung lagi
      // di F3.
      ws.onclose = (e) => {
        if (tutup) return;
        console.warn("[ngobrol]", e.code, e.reason);
        void (mulai === null ? gagal({ kode: "" }) : akhiri("putus"));
      };
    } catch (e) {
      return gagal({ kode: e instanceof Error ? e.message : "" });
    }
  };
  void sambung();

  return {
    bola: () => {
      if (k === "ai") {
        buang = !terkirim;
        suara?.hentikan();
        gelembungBaru = true;
        ke("siap");
      } else if (k === "aku") {
        kirim({ realtimeInput: { audioStreamEnd: true } });
        tulisan.jeda();
        telinga.ulang();
        ke("pikir");
      }
    },
    akhiri: () => void akhiri("akhiri"),
    batal,
  };
};
