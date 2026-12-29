import { afterEach, beforeEach, expect, it, vi } from "vitest";

vi.mock("@/lib/helpers/progress-sync.helper", () => ({
  queueProgress: vi.fn(),
}));

import { STORAGE_KEYS } from "@/const/storage-keys.constant";
import { mergeProgressDoc } from "@/lib/helpers/progress-merge.helper";
import {
  getProgressSnapshot,
  setProgressSnapshot,
} from "@/lib/helpers/storage.helper";
import { SET_CONTOH } from "@/lib/simulasi/contoh/set-contoh";
import {
  LAMA_CONTOH_IBT,
  SET_KECIL_IBT,
} from "@/lib/simulasi/contoh/set-contoh-ibt";
import { buatJadwalIbt } from "@/lib/simulasi/jadwal-ibt";
import { ID_CONTOH, keadaan } from "@/lib/simulasi/ujian";

import { useSimulasiStore } from "../useSimulasiStore";

// Ujian yang sama di dua perangkat, lewat dokumen `simulasi_ujian` di token.
const T = 1_800_000_000_000;
const KUNCI = STORAGE_KEYS.simulasiUjian("ani");
const S = () => useSimulasiStore.getState();
const pada = (detik: number) => vi.setSystemTime(T + detik * 1000);
const token = () => getProgressSnapshot().simulasi_ujian;
const jawaban = () => S().ujian!.bagian.structure!.jawaban;
const gabung = (dasar: unknown, sini: unknown, server: unknown) =>
  mergeProgressDoc("simulasi_ujian", dasar, sini, server, 0);
/** Membuka aplikasi di sini, dengan isi token dan salinan perangkatnya. */
const buka = (dok: unknown, salinan: string | null = null) => {
  localStorage.clear();
  if (salinan) localStorage.setItem(KUNCI, salinan);
  setProgressSnapshot(dok ? { simulasi_ujian: dok } : {});
  S().hydrate("ani", true);
};
const salinan = () => localStorage.getItem(KUNCI);
const mulai = () => {
  S().buat(ID_CONTOH, "structure");
  S().mulai(SET_CONTOH);
};

beforeEach(() => {
  vi.useFakeTimers();
  pada(0);
  buka(null);
});
afterEach(() => vi.useRealTimers());

it("continues on another device, with the same clock and answers", () => {
  mulai();
  S().jawab("structure", 1, 2);
  const selesai = S().ujian!.bagian.structure!.selesai;
  pada(10);
  buka(token());
  expect(jawaban()).toEqual({ 1: 2 });
  expect(S().ujian!.bagian.structure!.selesai).toBe(selesai);
  expect(keadaan(S().ujian!, Date.now())).toMatchObject({
    status: "berjalan",
    sisa: selesai - Date.now(),
  });
});

it("takes what the other device changed over this device's old copy", () => {
  mulai();
  S().jawab("structure", 1, 2);
  const [desktop, dok] = [salinan(), token()];
  buka(dok);
  S().jawab("structure", 1, 3);
  S().jawab("structure", 2, 0);
  buka(token(), desktop);
  expect(jawaban()).toEqual({ 1: 3, 2: 0 });
});

it("shows it while open, once the progress is refreshed", () => {
  mulai();
  const dok = token();
  buka(null);
  expect(S().ujian).toBeNull();
  setProgressSnapshot({ simulasi_ujian: dok });
  S().samakan();
  expect(S().ujian!.mode).toBe("structure");
});

it("keeps answers that never reached the token", () => {
  mulai();
  const dok = token();
  S().jawab("structure", 1, 2);
  buka(dok, salinan());
  expect(jawaban()).toEqual({ 1: 2 });
  expect(token()).toEqual(S().ujian);
});

it("sends an exam from before exams followed the token", () => {
  mulai();
  const lama = JSON.parse(salinan()!) as Record<string, unknown>;
  delete lama.dibuat;
  delete lama.diubah;
  buka(null, JSON.stringify(lama));
  expect(S().ujian!.bagian.structure).toBeDefined();
  expect(token()).toMatchObject({ mode: "structure", dibuat: 1 });
});

it("finished or thrown away on one device is gone on the other", () => {
  mulai();
  const desktop = salinan();
  S().hapus();
  buka(token(), desktop);
  expect(S().ujian).toBeNull();
  expect(salinan()).toBeNull();
  // Dan tidak menghalangi ujian berikutnya, walaupun jamnya lebih lambat.
  pada(-60);
  mulai();
  buka(token());
  expect(S().ujian).not.toBeNull();
});

it("doesn't send the every-second mark", () => {
  mulai();
  const dok = token();
  pada(5);
  S().detak();
  expect(token()).toBe(dok);
  expect(S().ujian!.bagian.structure!.terlihat).toBe(T + 5000);
});

it("stays on this device without a token", () => {
  setProgressSnapshot({});
  S().hydrate("dev");
  mulai();
  expect(token()).toBeUndefined();
});

it("merges answers given on two devices at once, per question", () => {
  mulai();
  S().jawab("structure", 1, 0);
  S().jawab("structure", 2, 0);
  const dasar = token();
  S().jawab("structure", 1, 3);
  const hp = token();
  buka(dasar);
  S().jawab("structure", 2, null);
  S().jawab("structure", 3, 1);
  const hasil = gabung(dasar, token(), hp) as typeof hp;
  buka(hasil);
  expect(jawaban()).toEqual({ 1: 3, 3: 1 });
});

it("a closed section stays closed, and keeps the other's answers", () => {
  mulai();
  const dasar = token();
  S().jawab("structure", 1, 0);
  const hp = token();
  buka(dasar);
  S().selesaikan("structure");
  for (const [a, b] of [
    [token(), hp],
    [hp, token()],
  ]) {
    buka(gabung(dasar, a, b));
    expect(keadaan(S().ujian!, Date.now()).status).toBe("selesai");
    expect(jawaban()).toEqual({ 1: 0 });
  }
});

it("the exam started last wins, a deletion only removes its own", () => {
  mulai();
  const lama = token() as { dibuat: number };
  pada(5);
  mulai();
  const baru = token();
  const dihapus = { dibuat: lama.dibuat, dihapus: true };
  expect(gabung(lama, lama, baru)).toEqual(baru);
  expect(gabung(lama, baru, dihapus)).toEqual(baru);
  expect(gabung(lama, lama, dihapus)).toEqual(dihapus);
});

it("iBT: the device in module 2 decides the module and its clock", () => {
  const jadwal = buatJadwalIbt(SET_KECIL_IBT, LAMA_CONTOH_IBT);
  S().buat(SET_KECIL_IBT.id, "reading");
  S().mulai(SET_KECIL_IBT, jadwal);
  const dasar = token();
  S().tandai("reading", 1, true);
  const hp = token();
  buka(dasar);
  S().selesaikan("reading", undefined, 1);
  S().mulai(SET_KECIL_IBT, jadwal);
  const { modul, selesai } = S().ujian!.bagian.reading!;
  expect(modul!.dua).toBeDefined();
  buka(gabung(dasar, hp, token()));
  expect(S().ujian!.bagian.reading).toMatchObject({
    modul,
    selesai,
    ditandai: [1],
  });
});
