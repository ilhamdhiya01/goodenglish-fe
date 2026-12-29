import { create } from "zustand";

import { mergeProgressDoc } from "@/lib/helpers/progress-merge.helper";
import {
  load,
  remove,
  save,
  STORAGE_KEYS,
  today,
} from "@/lib/helpers/storage.helper";
import type { SetTes } from "@/lib/simulasi/daftar-set";
import type { Versi } from "@/lib/simulasi/data";
import type { SumberJadwal } from "@/lib/simulasi/jadwal";
import type { BagianTes } from "@/lib/simulasi/simulasi.types";
import type { KunciTeks, Sorotan } from "@/lib/simulasi/sorotan";
import type { TahapTulis } from "@/lib/simulasi/tulis-bicara-ibt";
import {
  bacaUjian,
  buatUjian,
  detak,
  type IsiJawaban,
  jawab,
  lanjutSoal,
  lanjutSusun,
  type Mode,
  mulaiBagian,
  selesaikanBagian,
  tandai,
  tutupYangHabis,
  ubahCoretan,
  ubahSorotan,
  type Ujian,
} from "@/lib/simulasi/ujian";

// Ujian simulasi yang sedang berjalan, satu per token. Setiap perubahan
// disimpan di perangkat ini (jawaban terakhir tidak hilang saat reload atau
// tanpa internet) dan di token (progress doc `simulasi_ujian`), supaya bisa
// dilanjutkan di perangkat lain. `terlihat` saja tidak dikirim: berganti tiap
// detik.

/** Isi `simulasi_ujian`: ujiannya, atau tanda bahwa ujian itu sudah tidak
 * ada. */
type DiToken = Partial<Ujian> & { dihapus?: true };

interface SimulasiState {
  owner: string;
  /** Ikut token; tidak di set contoh. */
  sinkron: boolean;
  ujian: Ujian | null;
  /** Baca ujian milik token ini; bagian yang waktunya lewat langsung ditutup. */
  hydrate: (owner: string, sinkron?: boolean) => void;
  /** Mengambil yang tersimpan di token, misalnya dari perangkat lain. Dipanggil
   * tiap kali progresnya berubah. */
  samakan: () => void;
  /** Ujian baru, menggantikan yang lama. Waktunya belum berjalan. `versi`
   * wajib di IELTS. */
  buat: (set: string, mode: Mode, versi?: Versi) => void;
  /** Bagian berikutnya, atau modul 2 iBT. `jadwal` wajib di Listening TOEIC,
   * IELTS, dan iBT. */
  mulai: (set: SetTes, jadwal?: SumberJadwal) => void;
  /** `isi` null menghapus jawabannya. */
  jawab: (
    bagian: BagianTes,
    no: number,
    isi: IsiJawaban | null,
    jadwal?: SumberJadwal,
  ) => void;
  /** iBT Listening: Next di soal ini. */
  lanjut: (no: number, jadwal: SumberJadwal) => void;
  /** iBT Build a Sentence: Next di soal ini. */
  lanjutSusun: (no: number) => void;
  tandai: (bagian: BagianTes, no: number, ya: boolean) => void;
  /** IELTS Reading: sorotan di satu teks (lib/simulasi/sorotan.ts). */
  sorot: (teks: KunciTeks, ubah: (daftar: Sorotan[]) => Sorotan[]) => void;
  /** IELTS Speaking: catatan persiapan Part 2. */
  coret: (isi: string) => void;
  /** `jadwal` wajib di Listening IELTS; `tahap` = modul atau tugas Writing
   * iBT. */
  selesaikan: (
    bagian: BagianTes,
    jadwal?: SumberJadwal,
    tahap?: TahapTulis,
  ) => void;
  detak: () => void;
  hapus: () => void;
}

export const useSimulasiStore = create<SimulasiState>((set, get) => {
  const kunci = () => STORAGE_KEYS.simulasiUjian(get().owner);
  /** Isi token yang terakhir dibaca atau dikirim: samakan tidak mengulanginya. */
  let terbaca: unknown;
  const baca = () => bacaUjian(load<unknown>(kunci(), null));
  // Dibaca ulang dari perangkat dulu, supaya tab kedua yang ketinggalan tidak
  // menimpa jawaban dari tab ini.
  const ubah = (f: (u: Ujian, now: number) => Ujian) => {
    const lama = baca() ?? get().ujian;
    if (!lama) return;
    const now = Date.now();
    const ujian = f(lama, now);
    if (ujian === lama) return set({ ujian });
    // detak yang tidak menutup apa pun hanya mencatat `terlihat`.
    if (f === detak && tutupYangHabis(lama, now) === lama) {
      save(kunci(), ujian);
      return set({ ujian });
    }
    simpan({ ...ujian, diubah: Math.max(now, (lama.diubah ?? 0) + 1) });
  };
  const kirim = (dok: unknown) => {
    if (!get().sinkron) return;
    terbaca = dok;
    save(STORAGE_KEYS.simulasiBerjalan, dok);
  };
  const simpan = (ujian: Ujian) => {
    save(kunci(), ujian);
    kirim(ujian);
    set({ ujian });
  };
  const diToken = () =>
    load<DiToken | null>(STORAGE_KEYS.simulasiBerjalan, null);

  return {
    owner: "",
    sinkron: false,
    ujian: null,
    hydrate: (owner, sinkron = false) => {
      terbaca = undefined;
      set({ owner, sinkron, ujian: null });
      get().samakan();
      ubah(tutupYangHabis);
    },
    samakan: () => {
      const { owner, sinkron } = get();
      if (!owner || !sinkron) return;
      const token = diToken();
      if (token && token === terbaca) return;
      terbaca = token;
      const sini = baca();
      // Ujian dari sebelum ikut token.
      if (!token) return sini ? simpan({ dibuat: 1, ...sini }) : undefined;
      const beda = (sini?.dibuat ?? 0) - (token.dibuat ?? 0);
      // Yang di sini lebih baru hanya kalau aplikasinya mati sebelum terkirim.
      if (
        sini &&
        (beda > 0 ||
          (!beda && !token.dihapus && (sini.diubah ?? 0) > (token.diubah ?? 0)))
      ) {
        const u = bacaUjian(
          mergeProgressDoc("simulasi_ujian", undefined, sini, token, today()),
        );
        return simpan(u ?? sini);
      }
      const ujian = bacaUjian(token);
      if (!ujian) {
        remove(kunci());
        return set({ ujian: null });
      }
      if (sini && !beda)
        for (const [b, c] of Object.entries(ujian.bagian))
          c.terlihat = Math.max(
            c.terlihat,
            sini.bagian[b as BagianTes]?.terlihat ?? 0,
          );
      save(kunci(), ujian);
      set({ ujian });
    },
    buat: (id, mode, versi) => {
      // Selalu lebih baru dari yang digantikannya, juga kalau jam perangkat lain
      // lebih cepat.
      const lama = Math.max(diToken()?.dibuat ?? 0, baca()?.dibuat ?? 0);
      const dibuat = Math.max(Date.now(), lama + 1);
      simpan({ ...buatUjian(id, mode, versi), dibuat, diubah: dibuat });
    },
    mulai: (isi, jadwal) => ubah((u, now) => mulaiBagian(u, isi, now, jadwal)),
    jawab: (bagian, no, isi, jadwal) =>
      ubah((u, now) => jawab(u, bagian, no, isi, now, jadwal)),
    lanjut: (no, jadwal) => ubah((u, now) => lanjutSoal(u, no, now, jadwal)),
    lanjutSusun: (no) => ubah((u, now) => lanjutSusun(u, no, now)),
    tandai: (bagian, no, ya) =>
      ubah((u, now) => tandai(u, bagian, no, ya, now)),
    sorot: (teks, f) => ubah((u, now) => ubahSorotan(u, teks, f, now)),
    coret: (isi) => ubah((u) => ubahCoretan(u, isi)),
    selesaikan: (bagian, jadwal, tahap) =>
      ubah((u, now) => selesaikanBagian(u, bagian, now, jadwal, tahap)),
    detak: () => ubah(detak),
    hapus: () => {
      const { ujian } = get();
      if (ujian) kirim({ dibuat: ujian.dibuat, dihapus: true });
      remove(kunci());
      set({ ujian: null });
    },
  };
});
