import type { Versi } from "@/lib/simulasi/data";
import type {
  BagianIelts,
  Denah,
  Grafik,
  KelompokIelts,
  KelompokIsian,
  PartBaca,
  PartDengar,
  SetIelts,
  TeksBaca,
} from "@/lib/simulasi/ielts.types";
import { dalamBatas, hitungKata, PANJANG_KETIKAN } from "@/lib/simulasi/ketik";
import { kembar, periksaSoal, polos } from "@/lib/simulasi/periksa";
import {
  daftarPilihan,
  jumlahKosong,
  nomorKelompok,
  nomorPart,
  partReading,
  potonganTeks,
  tandaPilihan,
} from "@/lib/simulasi/soal-ielts";
import { soalSpeaking } from "@/lib/simulasi/soal-speaking";
import { isiBlok } from "@/lib/simulasi/soal-toeic";
import { teksGrafik, teksTugas } from "@/lib/simulasi/soal-writing";
import { SISI_HURUF } from "@/lib/simulasi/tampilan-ielts";
import type { Blok } from "@/lib/simulasi/toeic.types";

// Pemeriksaan struktur satu set IELTS (RENCANA.md bagian 6 nomor 1). Hasilnya
// daftar masalah; set hanya boleh rilis kalau daftarnya kosong. Lama audio
// diperiksa periksaAudioIelts.

const JUMLAH_SOAL = 40;
/** Bentuk soal berbeda paling sedikit di satu bagian. */
const MIN_BENTUK: Record<BagianIelts, number> = { listening: 4, reading: 6 };
const KATA_READING: Record<Versi, [number, number]> = {
  academic: [2150, 2750],
  umum: [2150, 2375],
};
/** Jumlah teks di Part 1–3. */
const TEKS_READING: Record<Versi, [number, number][]> = {
  academic: [
    [1, 1],
    [1, 1],
    [1, 1],
  ],
  umum: [
    [2, 3],
    [2, 2],
    [1, 1],
  ],
};
const NAMA_READING: Record<Versi, string> = {
  academic: "Academic Reading",
  umum: "GT Reading",
};
const SEMUA_VERSI: Versi[] = ["academic", "umum"];

/** Kata di badan teksnya; judulnya tidak dihitung. */
const jumlahKata = (teks: TeksBaca) =>
  hitungKata(potonganTeks(teks).slice(1).join(" "));

const bentukSoal = (k: KelompokIelts) =>
  "jenis" in k ? `${k.bentuk} ${k.jenis}` : k.bentuk;

/** Tulisan tempat satu kutipan bisa berada: tiap potongan, dan tiap baris
 * tabel atau isian yang disambung spasi. */
const sumberBlok = (blok: Blok[]): string[] => [
  ...isiBlok(blok),
  ...blok.flatMap((b) => {
    if (b.tipe === "isian") return b.isi.map((x) => x.join(" "));
    return b.tipe === "tabel" ? b.baris.map((x) => x.join(" ")) : [];
  }),
];
export const sumberParagraf = (x: string | Blok[]) =>
  typeof x === "string" ? [x] : sumberBlok(x);

/** Tertulis utuh, tidak menempel pada huruf, angka, atau tanda hubung lain.
 * Huruf besar kecil diabaikan, karena katanya bisa di awal kalimat. */
const tertulis = (sumber: string, kata: string) =>
  new RegExp(
    `(?<![\\p{L}\\d-]|\\d[.,])${kata.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![\\p{L}\\d-]|[.,]\\d)`,
    "iu",
  ).test(sumber);

/** Teks tepat sebelum dan sesudah tiap tempat kosong, urut. */
const sekitarKosong = (isi: Blok[]) =>
  isiBlok(isi).flatMap((t) => {
    const p = t.split("___");
    return p
      .slice(1)
      .map((sesudah, i) => ({ sebelum: p[i].trim(), sesudah: sesudah.trim() }));
  });

export type Cek = (benar: boolean, pesan: string) => void;

export const cekTabel = (cek: Cek, nama: string, isi: Blok[]) =>
  isi.forEach((b) => {
    if (b.tipe === "tabel")
      cek(
        b.baris.every((x) => x.length === b.kolom.length),
        `${nama}: baris tabel harus sepanjang kolomnya`,
      );
  });

const cekDenah = (cek: Cek, nama: string, d: Denah) => {
  cek(!!d.alt.trim(), `${nama}: teks alternatif denah kosong`);
  const s = SISI_HURUF / 2;
  cek(
    d.huruf.every(
      ([x, y]) => x >= s && y >= s && x <= d.lebar - s && y <= d.tinggi - s,
    ),
    `${nama}: huruf denah keluar dari gambarnya`,
  );
  cek(
    d.huruf.every(([x, y], i) =>
      d.huruf
        .slice(i + 1)
        .every(
          ([a, b]) =>
            Math.abs(a - x) >= SISI_HURUF || Math.abs(b - y) >= SISI_HURUF,
        ),
    ),
    `${nama}: huruf denah bertumpuk`,
  );
  cek(
    d.bentuk.every((b) => {
      if (b.jenis === "jalan") return /^M[\d\s.,a-z-]+$/i.test(b.d);
      const [l, t] = b.jenis === "kotak" ? [b.lebar, b.tinggi] : [b.rx, b.ry];
      return l > 0 && t > 0;
    }),
    `${nama}: ada bentuk denah tanpa ukuran atau jalan yang rusak`,
  );
};

const cekIsian = (
  cek: Cek,
  nama: string,
  k: KelompokIsian,
  sumber: (no: number) => string[],
) => {
  cek(
    !/no more than|\b(?:WORDS?|NUMBER)\b/.test(k.perintah),
    `${nama}: batas kata tidak ditulis di perintah, karena dibuat dari datanya`,
  );
  const sekitar = sekitarKosong(k.isi);
  k.soal.forEach((s, i) => {
    const n = `${nama} no. ${s.no}`;
    cek(
      s.jawaban.length > 0 && !kembar(s.jawaban).length,
      `${n}: jawaban kosong atau kembar`,
    );
    s.jawaban.forEach((j) =>
      cek(
        j.length <= PANJANG_KETIKAN && dalamBatas(j, k.batas),
        `${n}: "${j}" melewati batas katanya`,
      ),
    );
    const kunci = s.jawaban[0] ?? "";
    const ada = sumber(s.no).some((t) => tertulis(t, kunci));
    cek(ada, `${n}: "${kunci}" tidak tertulis di sumbernya`);
    cek(
      !ada || tertulis(s.bukti, kunci),
      `${n}: "${kunci}" tidak ada di kutipan buktinya`,
    );
    const { sebelum, sesudah } = s.tercetak ?? {};
    cek(
      (!sebelum || !!sekitar[i]?.sebelum.endsWith(sebelum)) &&
        (!sesudah || !!sekitar[i]?.sesudah.startsWith(sesudah)),
      `${n}: simbol atau satuannya tidak tercetak di dekat tempat kosongnya`,
    );
  });
};

/** Alasan per pilihan: kosong tepat di pilihan yang menjadi kunci. */
const alasanLengkap = (
  alasan: string[],
  jumlah: number,
  kunci: readonly number[],
) =>
  alasan.length === jumlah &&
  alasan.every((x, i) => kunci.includes(i) === !x.trim());

const cekKelompok = (
  cek: Cek,
  bagian: BagianIelts,
  nama: string,
  k: KelompokIelts,
  sumber: (no: number) => string[],
  teks?: TeksBaca,
): string[] => {
  cek(!!k.perintah.trim(), `${nama}: perintah kosong`);
  const adaBukti = (no: number, bukti: string) =>
    cek(
      !!bukti.trim() && sumber(no).some((t) => t.includes(bukti)),
      `${nama} no. ${no}: kutipan buktinya tidak ada di sumbernya`,
    );

  if (k.bentuk === "dua") {
    cek(k.no[1] === k.no[0] + 1, `${nama}: kedua nomornya harus berurutan`);
    cek(
      !!k.tanya.trim() && !!k.bahas.trim(),
      `${nama}: pertanyaan atau pembahasan kosong`,
    );
    cek(
      k.pilihan.length === 5 &&
        k.pilihan.every((p) => p.trim()) &&
        !kembar(k.pilihan.map(polos)).length,
      `${nama}: harus lima pilihan yang berbeda`,
    );
    cek(
      k.kunci.length === 2 &&
        k.kunci[0] !== k.kunci[1] &&
        k.kunci.every((x) => k.pilihan[x] !== undefined),
      `${nama}: harus dua kunci yang berbeda`,
    );
    cek(
      alasanLengkap(k.kenapaSalah, k.pilihan.length, k.kunci),
      `${nama}: alasan salah harus ada di tiap pengecoh, kosong di kunci`,
    );
    k.bukti.forEach((b, i) => adaBukti(k.no[i], b));
    return [];
  }

  k.soal.forEach((s) => {
    cek(!!s.bahas.trim(), `${nama} no. ${s.no}: pembahasan kosong`);
    const tidakDisebut = k.bentuk === "benar" && "kunci" in s && s.kunci === 2;
    if (!(tidakDisebut && s.bukti === "")) adaBukti(s.no, s.bukti);
    cek(
      !("tanya" in s) ||
        !!s.tanya.trim() !== (k.bentuk === "cocok" && k.jenis === "Kotak kata"),
      `${nama} no. ${s.no}: pertanyaan kosong, atau terisi di soal kotak kata`,
    );
  });
  if (k.bentuk !== "isian")
    kembar(k.soal.map((s) => polos(s.tanya)).filter(Boolean)).forEach((t) =>
      cek(false, `${nama}: pertanyaan kembar "${t}"`),
    );

  if (k.bentuk === "isian" || k.bentuk === "cocok") {
    const isi = k.isi ?? [];
    const kosong = jumlahKosong(isi);
    const harus =
      k.bentuk === "isian" || k.jenis === "Kotak kata" ? k.soal.length : 0;
    cek(kosong === harus, `${nama}: ${kosong} ___, harus ${harus}`);
    cekTabel(cek, nama, isi);
  }
  if (k.bentuk === "isian") {
    cekIsian(cek, nama, k, sumber);
    return [];
  }
  if (k.bentuk === "pilihan")
    return periksaSoal(nama, k.soal, {
      awal: k.soal[0]?.no,
      pilihan: bagian === "listening" ? 3 : 4,
      // Terlalu sedikit untuk dihitung sebarannya.
      sebaran: [0, 100],
    });
  if (k.bentuk === "benar") {
    cek(
      ([0, 1, 2] as const).every((x) => k.soal.some((s) => s.kunci === x)),
      `${nama}: ${k.jenis} dan Not given harus muncul semuanya`,
    );
    return [];
  }

  // Mencocokkan dan denah
  const pilihan = daftarPilihan(k, teks);
  const kunci = k.soal.map((s) => s.kunci);
  const akhir = tandaPilihan(k, pilihan.length - 1);
  const disebut =
    /\b(?:A\s?[–-]\s?([A-Z])|i\s?[–-]\s?([ivx]+))\b/.exec(k.perintah) ?? [];
  const sampai = disebut[1] ?? disebut[2];
  cek(
    !sampai || sampai === akhir,
    `${nama}: perintahnya menyebut sampai ${sampai}, daftarnya sampai ${akhir}`,
  );
  cek(
    kunci.every((x) => pilihan[x] !== undefined),
    `${nama}: ada kunci di luar daftar pilihannya`,
  );
  cek(
    (k.bentuk === "cocok" && k.bolehUlang) || !kembar(kunci.map(String)).length,
    `${nama}: satu pilihan menjadi kunci dua kali`,
  );
  cek(
    alasanLengkap(k.kenapaSalah, pilihan.length, kunci),
    `${nama}: alasan salah harus ada di tiap pilihan yang bukan kunci, kosong di kunci`,
  );
  if (k.bentuk === "denah") {
    cek(
      pilihan.length > k.soal.length && pilihan.length <= 8,
      `${nama}: ${pilihan.length} huruf di denah, harus lebih banyak dari soalnya dan paling banyak 8`,
    );
    cekDenah(cek, nama, k.denah);
    return [];
  }
  if (k.pilihan !== "paragraf")
    cek(
      pilihan.every((p) => p.trim()) && !kembar(pilihan.map(polos)).length,
      `${nama}: ada pilihan kosong atau kembar`,
    );
  if (k.pilihan !== "paragraf" && k.jenis !== "Judul") return [];

  // Soal yang menunjuk paragraf
  cek(!!teks?.berhuruf, `${nama}: teksnya harus berhuruf`);
  const paragraf = teks?.isi ?? [];
  if (k.jenis === "Judul")
    cek(
      pilihan.length > paragraf.length,
      `${nama}: ${pilihan.length} judul, harus lebih banyak dari ${paragraf.length} paragrafnya`,
    );
  k.soal.forEach((s) => {
    const letak =
      k.jenis === "Judul"
        ? (/^(?:Paragraph|Section) ([A-Z])$/.exec(s.tanya)?.[1].charCodeAt(0) ??
            NaN) - 65
        : s.kunci;
    const p = paragraf[letak];
    cek(
      p !== undefined && sumberParagraf(p).some((t) => t.includes(s.bukti)),
      `${nama} no. ${s.no}: kutipan buktinya tidak ada di paragraf yang dimaksud`,
    );
  });
  return [];
};

/** Batas di server (goodenglish-be, modul simulasi). */
const PANJANG_SOAL = 3000;
const PANJANG_DATA = 6000;
const PANJANG_PERTANYAAN = 1000;
/** Paling banyak seri dan kategori yang masih terbaca di 390 px. */
const MUAT: Record<Grafik["jenis"], [seri: number, kategori: number]> = {
  garis: [4, 8],
  batang: [4, 6],
  lingkaran: [3, 6],
  tabel: [5, 8],
};

const cekGrafik = (cek: Cek, nama: string, g: Grafik) => {
  const label = [...g.kategori, ...g.seri.map((s) => s.nama)];
  cek(
    label.every((x) => x.trim()) && !!g.namaKategori.trim(),
    `${nama}: ada nama kosong di grafiknya`,
  );
  cek(
    !kembar(g.kategori.map(polos)).length &&
      !kembar(g.seri.map((s) => polos(s.nama))).length,
    `${nama}: ada nama kembar di grafiknya`,
  );
  cek(
    label.every((x) => x.length <= 30 && !x.includes("|")),
    `${nama}: nama di grafik paling panjang 30 huruf, tanpa "|"`,
  );
  cek(
    g.jenis === "tabel" || !!g.satuan.trim(),
    `${nama}: satuan grafik kosong`,
  );
  const [seri, kategori] = MUAT[g.jenis];
  cek(
    g.seri.length >= 1 && g.seri.length <= seri,
    `${nama}: ${g.seri.length} seri, harus 1–${seri}`,
  );
  cek(
    g.kategori.length >= 2 && g.kategori.length <= kategori,
    `${nama}: ${g.kategori.length} kategori, harus 2–${kategori}`,
  );
  g.seri.forEach((s) => {
    cek(
      s.nilai.length === g.kategori.length,
      `${nama}: ${s.nama} punya ${s.nilai.length} angka, harus ${g.kategori.length}`,
    );
    cek(
      s.nilai.every((n) => Number.isFinite(n) && n >= 0),
      `${nama}: ${s.nama} punya angka yang bukan bilangan positif`,
    );
    cek(
      g.satuan !== "%" || s.nilai.every((n) => n <= 100),
      `${nama}: ${s.nama} melewati 100%`,
    );
    const jumlah = s.nilai.reduce((a, b) => a + b, 0);
    cek(
      g.jenis !== "lingkaran" ||
        (g.satuan === "%" ? Math.abs(jumlah - 100) < 0.05 : jumlah > 0),
      `${nama}: ${s.nama} berjumlah ${jumlah}, harus 100`,
    );
  });
  cek(
    teksGrafik(g).length <= PANJANG_DATA,
    `${nama}: teks datanya lebih dari ${PANJANG_DATA} huruf`,
  );
};

const cekWriting = (cek: Cek, set: SetIelts) => {
  const { writingAcademic: a, writingUmum: u } = set;
  cek(!!a.task1.soal.trim(), "Academic Writing Task 1: soal kosong");
  cekGrafik(cek, "Academic Writing Task 1", a.task1.grafik);
  const surat = u.task1;
  cek(
    [surat.situasi, surat.perintah, ...surat.poin].every((x) => x.trim()),
    "GT Writing Task 1: situasi, perintah, atau poin kosong",
  );
  cek(
    surat.poin.length === 3,
    `GT Writing Task 1: ${surat.poin.length} poin, harus 3`,
  );
  cek(
    /^Dear .+,$/.test(surat.sapaan),
    'GT Writing Task 1: sapaan harus berbentuk "Dear …,"',
  );
  for (const [nama, w] of [
    ["Academic Writing", a],
    ["GT Writing", u],
  ] as const) {
    cek(
      !!w.task2.pernyataan.trim() && !!w.task2.tanya.trim(),
      `${nama} Task 2: pernyataan atau pertanyaan kosong`,
    );
    for (const no of [1, 2] as const)
      cek(
        teksTugas(no === 1 ? w.task1 : w.task2, no).length <= PANJANG_SOAL,
        `${nama} Task ${no}: soalnya lebih dari ${PANJANG_SOAL} huruf`,
      );
  }
};

const cekSpeaking = (cek: Cek, set: SetIelts) => {
  const { part1, part2, part3 } = set.speaking;
  cek(
    part1.length === 3 && part1.every((t) => t.soal.length === 3),
    "Speaking Part 1: harus 3 topik, masing-masing 3 pertanyaan",
  );
  cek(
    part1.every((t) => t.topik.trim()),
    "Speaking Part 1: ada topik tanpa nama",
  );
  const { judul, poin, akhir } = part2.kartu;
  cek(
    poin.length === 3 || poin.length === 4,
    `Speaking Part 2: ${poin.length} poin, harus 3–4`,
  );
  cek(
    [judul, ...poin].every((x) => x.trim()) && akhir.startsWith("and "),
    'Speaking Part 2: kartu belum lengkap, atau penutupnya tidak diawali "and"',
  );
  cek(
    part3.length === 4 || part3.length === 5,
    `Speaking Part 3: ${part3.length} pertanyaan, harus 4–5`,
  );
  const ucapan = [...part1.flatMap((t) => t.soal), part2.pengantar, ...part3];
  cek(
    ucapan.every((x) => x.teks.trim() && x.audio),
    "Speaking: ada ucapan penguji tanpa teks atau audio",
  );
  soalSpeaking(set).forEach((s) =>
    cek(
      s.pertanyaan.length <= PANJANG_PERTANYAAN,
      `Speaking no. ${s.no}: lebih dari ${PANJANG_PERTANYAAN} huruf`,
    ),
  );
};

export const periksaSetIelts = (set: SetIelts): string[] => {
  const masalah: string[] = [];
  const cek: Cek = (benar, pesan) => {
    if (!benar) masalah.push(pesan);
  };

  cek(!set.waktu, "Waktu: set rilis harus memakai waktu asli");

  const cekBagian = (
    bagian: BagianIelts,
    nama: string,
    part: (PartDengar | PartBaca)[],
  ) => {
    const nomor = part.flatMap(nomorPart);
    cek(
      nomor.length === JUMLAH_SOAL,
      `${nama}: ${nomor.length} soal, harus ${JUMLAH_SOAL}`,
    );
    cek(
      nomor.every((no, i) => no === i + 1),
      `${nama}: nomor soal tidak urut`,
    );
    const bentuk = new Set(part.flatMap((p) => p.kelompok).map(bentukSoal))
      .size;
    cek(
      bentuk >= MIN_BENTUK[bagian],
      `${nama}: ${bentuk} bentuk soal, paling sedikit ${MIN_BENTUK[bagian]}`,
    );
    part.forEach((p) =>
      p.kelompok.forEach((k) => {
        const nos = nomorKelompok(k);
        const teks = "teks" in p ? p.teks[k.teks ?? 0] : undefined;
        const n = `${nama} ${nos[0]}–${nos.at(-1)}`;
        cek(
          "teks" in p ? !!teks : k.teks === undefined,
          `${n}: teks yang ditanyakan tidak ada`,
        );
        const sumber = (no: number): string[] => {
          if (!("teks" in p))
            return (
              p.rekaman
                .find((r) => no >= r.nomor[0] && no <= r.nomor[1])
                ?.naskah.map((b) => b.teks) ?? []
            );
          return teks ? [teks.judul, ...teks.isi.flatMap(sumberParagraf)] : [];
        };
        masalah.push(...cekKelompok(cek, bagian, n, k, sumber, teks));
      }),
    );
  };

  // Listening
  cek(
    set.listening.length === 4,
    `Listening: ${set.listening.length} part, harus 4`,
  );
  cekBagian("listening", "Listening", set.listening);
  set.listening.forEach((p, i) => {
    const nama = `Listening Part ${i + 1}`;
    const nomor = nomorPart(p);
    cek(nomor.length === 10, `${nama}: ${nomor.length} soal, harus 10`);
    const potong = i < 3 ? 2 : 1;
    cek(
      p.rekaman.length === potong,
      `${nama}: ${p.rekaman.length} potong rekaman, harus ${potong}`,
    );
    cek(
      p.rekaman[0]?.nomor[0] === nomor[0] &&
        p.rekaman.at(-1)?.nomor[1] === nomor.at(-1) &&
        p.rekaman.every(
          (r, j) =>
            r.nomor[0] <= r.nomor[1] &&
            (!j || r.nomor[0] === p.rekaman[j - 1].nomor[1] + 1),
        ),
      `${nama}: nomor di potongan rekamannya harus bersambung dan lengkap`,
    );
    cek(
      p.rekaman.every(
        (r) =>
          !!r.audio &&
          !!r.pengantar.audio &&
          !!r.pengantar.teks.trim() &&
          r.naskah.length > 0 &&
          r.naskah.every((b) => b.teks.trim()),
      ),
      `${nama}: audio, pengantar, atau naskah kosong`,
    );
    const suara = new Set(p.rekaman.flatMap((r) => r.naskah.map((b) => b.oleh)))
      .size;
    cek(
      i % 2 ? suara === 1 : suara >= 2,
      `${nama}: ${suara} pembicara, harus ${i % 2 ? "satu" : "dua atau lebih"}`,
    );
  });
  kembar([
    ...set.listening.flatMap((p) =>
      p.rekaman.flatMap((r) => [r.audio, r.pengantar.audio]),
    ),
    ...soalSpeaking(set).map((s) => s.audio),
  ]).forEach((a) => masalah.push(`Audio ${a}: dipakai lebih dari sekali`));

  // Reading
  SEMUA_VERSI.forEach((versi) => {
    const nama = NAMA_READING[versi];
    const part = partReading(set, versi);
    cek(part.length === 3, `${nama}: ${part.length} part, harus 3`);
    cekBagian("reading", nama, part);
    part.forEach((p, i) => {
      const n = `${nama} Part ${i + 1}`;
      const soal = nomorPart(p).length;
      cek(soal === 13 || soal === 14, `${n}: ${soal} soal, harus 13–14`);
      const [min, maks] = TEKS_READING[versi][i] ?? [1, 1];
      cek(
        p.teks.length >= min && p.teks.length <= maks,
        `${n}: ${p.teks.length} teks, harus ${min === maks ? min : `${min}–${maks}`}`,
      );
      p.teks.forEach((t, j) => {
        cek(
          !!t.judul.trim() &&
            potonganTeks(t)
              .slice(1)
              .some((x) => x.trim()),
          `${n}: judul atau isi teks ${j + 1} kosong`,
        );
        t.isi.forEach((x) => typeof x !== "string" && cekTabel(cek, n, x));
        cek(
          p.kelompok.some((k) => (k.teks ?? 0) === j),
          `${n}: teks ${j + 1} tidak ditanyakan`,
        );
      });
    });
    const kata = part
      .flatMap((p) => p.teks)
      .reduce((t, x) => t + jumlahKata(x), 0);
    const [min, maks] = KATA_READING[versi];
    cek(
      kata >= min && kata <= maks,
      `${nama}: ${kata} kata, harus ${min}–${maks}`,
    );
  });

  cekWriting(cek, set);
  cekSpeaking(cek, set);

  return [...masalah, ...soalKembarIelts([set])];
};

/** Rekaman, teks, pertanyaan, isian, atau tugas yang muncul lebih dari sekali di dalam
 * dan antar set. Nama tempat di denah dan soal mencocokkan tidak dihitung,
 * karena memang bisa sama. */
export const soalKembarIelts = (sets: SetIelts[]): string[] =>
  kembar(
    sets.flatMap((s) => {
      const baca = [...s.readingAcademic, ...s.readingUmum];
      return [
        ...s.listening.flatMap((p) =>
          p.rekaman.map((r) => r.naskah.map((b) => b.teks).join(" ")),
        ),
        ...baca.flatMap((p) =>
          p.teks.map((t) => potonganTeks(t).slice(1).join(" ")),
        ),
        ...[...s.listening, ...baca]
          .flatMap((p) => p.kelompok)
          .flatMap((k) => {
            if (k.bentuk === "dua") return [[k.tanya, ...k.pilihan].join(" ")];
            if (k.bentuk === "pilihan")
              return k.soal.map((x) => [x.tanya, ...x.pilihan].join(" "));
            if (k.bentuk === "benar") return k.soal.map((x) => x.tanya);
            return "isi" in k && k.isi ? [isiBlok(k.isi).join(" ")] : [];
          }),
        s.writingAcademic.task1.soal,
        s.writingUmum.task1.situasi,
        s.writingAcademic.task2.pernyataan,
        s.writingUmum.task2.pernyataan,
        ...s.speaking.part1.flatMap((t) => t.soal.map((x) => x.teks)),
        s.speaking.part2.kartu.judul,
        ...s.speaking.part3.map((x) => x.teks),
      ].map(polos);
    }),
  ).map((t) => `Kembar: "${t.slice(0, 60)}"`);
