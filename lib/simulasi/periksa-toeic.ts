import { kembar, periksaSoal, polos } from "@/lib/simulasi/periksa";
import {
  isiBlok,
  PART_TOEIC,
  type PartToeic,
  semuaSoalToeic,
} from "@/lib/simulasi/soal-toeic";
import type { Blok, RekamanToeic, SetToeic } from "@/lib/simulasi/toeic.types";

// Pemeriksaan struktur satu set TOEIC (RENCANA.md bagian 6 nomor 1). Hasilnya
// daftar masalah; set hanya boleh rilis kalau daftarnya kosong. Lama audio
// diperiksa periksaAudioToeic, dan keberadaan filenya set-rilis.test.ts.

const GRAFIK = /^look at the graphic\b/i;
const teks = (blok: Blok[]) => isiBlok(blok).join(" ");
const jumlahRumpang = (s: string) => s.split("___").length - 1;

export const periksaSetToeic = (set: SetToeic): string[] => {
  const masalah: string[] = [];
  const cek = (benar: boolean, pesan: string) => {
    if (!benar) masalah.push(pesan);
  };
  const tanyaKembar = (nama: string, soal: { tanya: string }[]) =>
    kembar(soal.map((s) => polos(s.tanya))).forEach((t) =>
      masalah.push(`${nama}: pertanyaan kembar "${t}"`),
    );
  const cekTeks = (nama: string, blok: Blok[]) => {
    cek(
      blok.length > 0 && isiBlok(blok).some((x) => x.trim()),
      `${nama}: teksnya kosong`,
    );
    blok.forEach((b) => {
      if (b.tipe === "tabel")
        cek(
          b.baris.every((x) => x.length === b.kolom.length),
          `${nama}: baris tabel harus sepanjang kolomnya`,
        );
    });
  };

  cek(!set.waktu, "Waktu: set rilis harus memakai waktu asli");

  // Tiap part: jumlah, nomor, kunci, pilihan, pembahasan
  const semua = semuaSoalToeic(set);
  ([1, 2, 3, 4, 5, 6, 7] satisfies PartToeic[]).forEach((part) => {
    const { awal, jumlah } = PART_TOEIC[part];
    const soal = semua
      .filter((s) => s.part === part)
      .map((s) => ({ ...s.soal, jenis: s.jenis }));
    cek(
      soal.length === jumlah,
      `Part ${part}: ${soal.length} soal, harus ${jumlah}`,
    );
    masalah.push(
      ...periksaSoal(
        `Part ${part}`,
        soal,
        part === 2 ? { awal, pilihan: 3, sebaran: [25, 42] } : { awal },
      ),
    );
  });

  // Listening
  set.part1.forEach(({ no, foto, audio }) => {
    cek(
      [foto.berkas, foto.alt, foto.sumber, foto.lisensi].every((x) => x.trim()),
      `Part 1 ${no}: foto harus lengkap dengan alt, sumber, dan lisensinya`,
    );
    cek(!!audio, `Part 1 ${no}: audio kosong`);
  });
  set.part2.forEach((s) =>
    cek(!!s.tanya && !!s.audio, `Part 2 ${s.no}: pertanyaan kosong`),
  );
  const cekRekaman = (part: 3 | 4, rekaman: RekamanToeic[]) =>
    rekaman.forEach((r, i) => {
      const nama = `Part ${part} rekaman ${i + 1}`;
      cek(r.soal.length === 3, `${nama}: ${r.soal.length} soal, harus 3`);
      cek(
        !!r.rujukan && !!r.audio && r.naskah.some((b) => b.teks.trim()),
        `${nama}: rujukan, audio, atau naskah kosong`,
      );
      tanyaKembar(nama, r.soal);
      r.soal.forEach((s) => {
        cek(!!s.tanya && !!s.audio, `Part ${part} ${s.no}: pertanyaan kosong`);
        cek(
          (s.jenis === "Grafik") === GRAFIK.test(s.tanya.trim()),
          `Part ${part} ${s.no}: jenis "Grafik" harus sama dengan awalan "Look at the graphic."`,
        );
      });
      const bergrafik = r.soal.filter((s) => s.jenis === "Grafik").length;
      cek(
        bergrafik === (r.grafik ? 1 : 0),
        `${nama}: ${bergrafik} soal bergrafik, harus ${r.grafik ? "1 karena ada" : "0 karena tidak ada"} grafiknya`,
      );
      if (r.grafik) cekTeks(`${nama}, grafik`, r.grafik);
    });
  cekRekaman(3, set.part3);
  cekRekaman(4, set.part4);
  kembar(
    [
      ...set.part1,
      ...set.part2,
      ...[...set.part3, ...set.part4].flatMap((r) => [r, ...r.soal]),
    ].map((x) => x.audio),
  ).forEach((a) => masalah.push(`Audio ${a}: dipakai lebih dari sekali`));

  // Reading
  set.part5.forEach((s) =>
    cek(jumlahRumpang(s.kalimat) === 1, `Part 5 ${s.no}: harus ada satu ___`),
  );
  set.part6.forEach((t, i) => {
    const nama = `Part 6 teks ${i + 1}`;
    cek(!!t.rujukan, `${nama}: rujukan kosong`);
    cekTeks(nama, t.teks);
    cek(t.soal.length === 4, `${nama}: ${t.soal.length} soal, harus 4`);
    const rumpang = jumlahRumpang(teks(t.teks));
    cek(rumpang === 4, `${nama}: ${rumpang} ___, harus 4`);
    const kalimat = t.soal.filter((s) => s.tipe === "kalimat").length;
    cek(kalimat === 1, `${nama}: ${kalimat} soal pilih kalimat, harus tepat 1`);
  });

  const tunggal = set.part7.filter((k) => k.teks.length === 1);
  const jamak = set.part7.filter((k) => k.teks.length !== 1);
  const jumlahSoal = (xs: typeof set.part7) =>
    xs.reduce((n, k) => n + k.soal.length, 0);
  cek(
    tunggal.length === 10 && jumlahSoal(tunggal) === 29,
    `Part 7: ${tunggal.length} teks tunggal dengan ${jumlahSoal(tunggal)} soal, harus 10 dengan 29`,
  );
  cek(
    jamak.length === 5 && jumlahSoal(jamak) === 25,
    `Part 7: ${jamak.length} kelompok teks ganda/tiga dengan ${jumlahSoal(jamak)} soal, harus 5 dengan 25`,
  );
  cek(
    set.part7.slice(0, tunggal.length).every((k) => k.teks.length === 1),
    "Part 7: teks tunggal harus sebelum teks ganda dan tiga",
  );
  set.part7.forEach((k, i) => {
    const nama = `Part 7 kelompok ${i + 1}`;
    cek(!!k.rujukan, `${nama}: rujukan kosong`);
    cek(
      k.teks.length >= 1 && k.teks.length <= 3,
      `${nama}: ${k.teks.length} teks, harus 1–3`,
    );
    k.teks.forEach((t) => cekTeks(nama, t));
    tanyaKembar(nama, k.soal);
    k.soal.forEach((s) => {
      cek(!!s.tanya, `Part 7 ${s.no}: pertanyaan kosong`);
      cek(
        !/\blines?\s+\d/i.test(s.tanya),
        `Part 7 ${s.no}: menyebut nomor baris, padahal teksnya tidak bernomor`,
      );
    });
  });

  return [...masalah, ...soalKembarToeic([set])];
};

/** Foto, pertanyaan, rekaman, kalimat, atau teks yang muncul lebih dari sekali
 * antar set. */
export const soalKembarToeic = (sets: SetToeic[]): string[] =>
  kembar(
    sets.flatMap((s) => [
      ...s.part1.flatMap((q) => [
        polos(q.foto.sumber),
        polos(q.pilihan.join(" ")),
      ]),
      ...s.part2.map((q) => polos(q.tanya)),
      ...[...s.part3, ...s.part4].map((r) =>
        polos(r.naskah.map((n) => n.teks).join(" ")),
      ),
      ...s.part5.map((q) => polos(q.kalimat)),
      ...s.part6.map((t) => polos(teks(t.teks))),
      ...s.part7.flatMap((k) => k.teks.map((t) => polos(teks(t)))),
    ]),
  ).map((t) => `Kembar: "${t.slice(0, 60)}"`);
