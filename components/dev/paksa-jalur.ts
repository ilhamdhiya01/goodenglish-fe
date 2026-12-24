import { save, STORAGE_KEYS } from "@/lib/helpers/storage.helper";
import { SET_CONTOH_IBT } from "@/lib/simulasi/daftar-set";
import type { Jalur } from "@/lib/simulasi/data";
import type { SetIbt } from "@/lib/simulasi/ibt.types";
import { kataBerlubang, pecahKata } from "@/lib/simulasi/soal-ibt";
import type { Jawaban } from "@/lib/simulasi/ujian";
import { useSimulasiStore } from "@/stores/useSimulasiStore";

/** Jawaban benar semua di modul 1. */
export const kunciModul1 = (
  set: SetIbt,
  bagian: "reading" | "listening",
): Jawaban =>
  Object.fromEntries(
    set[bagian].modul1.flatMap((k) =>
      k.soal.map((s, i) => [
        s.no,
        "kunci" in s
          ? s.kunci
          : k.tugas === "kata"
            ? pecahKata(kataBerlubang(k)[i]).hilang
            : 0,
      ]),
    ),
  );

/**
 * Pintu coba: begitu modul 1 iBT ditutup, jawabannya diganti benar semua atau
 * dikosongkan, supaya jalur modul 2-nya pasti. Mengembalikan pembatalnya.
 */
export const paksaJalur = (jalur: Jalur | undefined) => {
  if (!jalur) return;
  return useSimulasiStore.subscribe(({ ujian, owner }) => {
    if (!ujian) return;
    (["reading", "listening"] as const).forEach((b) => {
      const c = ujian.bagian[b];
      const s = SET_CONTOH_IBT.find((x) => x.id === ujian.set);
      if (!s || !c?.modul || c.modul.tutup1 === null || c.modul.dua) return;
      void s.muat().then(({ set }) => {
        const jawaban = jalur === "sulit" ? kunciModul1(set, b) : {};
        if (JSON.stringify(jawaban) === JSON.stringify(c.jawaban)) return;
        const baru = {
          ...ujian,
          bagian: { ...ujian.bagian, [b]: { ...c, jawaban } },
        };
        save(STORAGE_KEYS.simulasiUjian(owner), baru);
        useSimulasiStore.setState({ ujian: baru });
      });
    });
  });
};
