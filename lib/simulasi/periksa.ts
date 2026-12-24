import { HURUF } from "@/lib/simulasi/tampilan-itp";

// Pemeriksaan soal yang sama di semua tes. Hasilnya daftar masalah.

export const polos = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9_]+/g, " ")
    .trim();

export const kembar = (xs: string[]) =>
  xs.filter((x, i) => xs.indexOf(x) !== i);

interface SoalDiperiksa {
  no: number;
  kunci: number;
  jenis?: string;
  bahas: string;
  /** Tidak ada di Written Expression ITP. */
  pilihan?: string[];
  kenapaSalah?: string[];
}

const SEBUTAN = { 3: "tiga", 4: "empat" };

/** Nomor, kunci, pilihan, pembahasan, dan sebaran kunci (persen). */
export const periksaSoal = (
  nama: string,
  soal: SoalDiperiksa[],
  {
    awal = 1,
    pilihan = 4,
    sebaran: [min, maks] = [15, 35],
  }: { awal?: number; pilihan?: 3 | 4; sebaran?: [number, number] } = {},
): string[] => {
  const masalah: string[] = [];
  const cek = (benar: boolean, pesan: string) => {
    if (!benar) masalah.push(pesan);
  };
  const huruf = HURUF.slice(0, pilihan);

  cek(
    soal.every((s, i) => s.no === awal + i),
    `${nama}: nomor soal tidak urut`,
  );
  soal.forEach((s) => {
    cek(huruf[s.kunci] !== undefined, `${nama} ${s.no}: kunci salah`);
    cek(
      s.jenis !== "" && !!s.bahas,
      `${nama} ${s.no}: jenis/pembahasan kosong`,
    );
    if (!s.pilihan) return;
    const p = s.pilihan.map((x) => x.trim().toLowerCase());
    cek(
      p.length === pilihan && p.every(Boolean) && !kembar(p).length,
      `${nama} ${s.no}: harus ${SEBUTAN[pilihan]} pilihan yang berbeda`,
    );
    cek(
      s.kenapaSalah?.length === pilihan &&
        s.kenapaSalah.every((x, k) => (k === s.kunci) === !x.trim()),
      `${nama} ${s.no}: alasan salah harus ada di tiap pengecoh, kosong di kunci`,
    );
  });
  huruf.forEach((h, k) => {
    const pct = (soal.filter((s) => s.kunci === k).length / soal.length) * 100;
    cek(
      pct >= min && pct <= maks,
      `${nama}: kunci ${h} ${Math.round(pct)}%, harus ${min}–${maks}%`,
    );
  });
  return masalah;
};
