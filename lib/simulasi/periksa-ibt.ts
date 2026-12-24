import type {
  BagianIbt,
  BagianModul,
  KelompokIbt,
  KelompokKata,
  SetIbt,
  SoalIbt,
  SoalSusun,
  TugasIbt,
} from "@/lib/simulasi/ibt.types";
import { hitungKata } from "@/lib/simulasi/ketik";
import { kembar, periksaSoal, polos } from "@/lib/simulasi/periksa";
import {
  type Cek,
  cekTabel,
  sumberParagraf,
} from "@/lib/simulasi/periksa-ielts";
import { kataBerlubang } from "@/lib/simulasi/soal-ibt";
import { isiBlok } from "@/lib/simulasi/soal-toeic";
import { HURUF } from "@/lib/simulasi/tampilan-itp";
import {
  JUMLAH_ULANG,
  kalimatBenar,
  kalimatSusun,
  NO_EMAIL,
  soalBicaraIbt,
  teksDiskusi,
  teksEmail,
} from "@/lib/simulasi/tulis-bicara-ibt";

// Pemeriksaan struktur satu set TOEFL iBT (RENCANA.md bagian 6 nomor 1).
// Hasilnya daftar masalah; set hanya boleh rilis kalau daftarnya kosong. Lama
// audio diperiksa periksaAudioIbt.

type NamaModul = keyof BagianModul<unknown>;

const URUTAN_TUGAS: Record<BagianIbt, TugasIbt[]> = {
  reading: ["kata", "harian", "akademik"],
  listening: ["respons", "percakapan", "pengumuman", "kuliah"],
};
const NAMA_BAGIAN = { reading: "Reading", listening: "Listening" };
const NAMA_MODUL: Record<NamaModul, string> = {
  modul1: "modul 1",
  mudah: "modul 2 mudah",
  sulit: "modul 2 sulit",
};
const NAMA_TUGAS: Record<TugasIbt, string> = {
  kata: "Complete the Words",
  harian: "Daily Life",
  akademik: "Academic Passage",
  respons: "Choose a Response",
  percakapan: "Conversation",
  pengumuman: "Announcement",
  kuliah: "Academic Talk",
};

/** Soal berskor per modul (manual teknis ETS, Tabel 1). */
const BERSKOR: Record<NamaModul, Partial<Record<TugasIbt, number>>> = {
  modul1: {
    kata: 10,
    harian: 5,
    akademik: 5,
    respons: 8,
    percakapan: 4,
    pengumuman: 4,
    kuliah: 4,
  },
  mudah: { kata: 10, harian: 5, respons: 7, percakapan: 4, pengumuman: 4 },
  sulit: { kata: 10, akademik: 5, respons: 3, percakapan: 4, kuliah: 8 },
};
/** Soal tanpa skor di modul 1. Di Reading ditambah satu kelompok 5 soal, Daily
 * Life atau Academic Passage. */
const TANPA_SKOR: Partial<Record<TugasIbt, number>> = {
  kata: 10,
  respons: 4,
  percakapan: 2,
  pengumuman: 2,
  kuliah: 4,
};
const KELOMPOK_TAMBAHAN = 5;
const JUMLAH_MODUL1 = { reading: 35, listening: 32 };

/** Soal per kelompok. */
const PER_KELOMPOK: Record<TugasIbt, [number, number]> = {
  kata: [10, 10],
  harian: [2, 3],
  akademik: [5, 5],
  respons: [1, 1],
  percakapan: [2, 2],
  pengumuman: [2, 2],
  kuliah: [4, 4],
};

/** Kata di teks atau naskahnya. Selain "kata" dan "akademik" pilihan kita. */
const PANJANG: Record<TugasIbt, [number, number]> = {
  kata: [70, 100],
  harian: [30, 200],
  akademik: [175, 225],
  respons: [3, 25],
  percakapan: [50, 160],
  pengumuman: [40, 140],
  kuliah: [140, 320],
};

/** Dalam persen: sebaran kunci di ketiga modul satu bagian, paling banyak satu
 * huruf menjadi kunci di satu modul (soalnya bisa hanya 5), dan paling sering
 * kuncinya pilihan terpanjang di satu bagian. */
const SEBARAN: [number, number] = [15, 35];
const MAKS_HURUF = 40;
const MAKS_TERPANJANG = 40;

// ── Complete the Words ───────────────────────────────────────────────────────

/** Titiknya bukan akhir kalimat. shortcut: hanya singkatan yang umum, dan
 * kalimat yang berakhir dengan satu huruf besar ("vitamin C.") dikira belum
 * selesai; tambah daftarnya kalau penulis soal membutuhkannya. */
const SINGKATAN =
  /(?:^|[\s("“.])(?:Mr|Mrs|Ms|Dr|Prof|St|Mt|No|vs|etc|e\.g|i\.e|a\.m|p\.m|\p{Lu})$/u;

/** Bagian setelah kalimat pertama; "" kalau hanya ada satu kalimat. */
const setelahKalimatPertama = (paragraf: string): string => {
  for (const m of paragraf.matchAll(
    /[.!?]["”’)]*\s+(?=["“‘(]?\[?[\p{Lu}\d])/gu,
  ))
    if (m[0][0] !== "." || !SINGKATAN.test(paragraf.slice(0, m.index)))
      return paragraf.slice(m.index + m[0].length);
  return "";
};

/** Kata yang ikut dihitung dan boleh dilubangi: paling sedikit dua huruf, tanpa
 * angka, tanda hubung, atau apostrof. */
const BISA = /^\p{L}{2,}$/u;

const cekKata = (cek: Cek, nama: string, { paragraf }: KelompokKata) => {
  const lubang = kataBerlubang({ paragraf });
  lubang.forEach((k) =>
    cek(
      BISA.test(k),
      `${nama}: "[${k}]" harus satu kata utuh, paling sedikit 2 huruf`,
    ),
  );
  const sisa = setelahKalimatPertama(paragraf);
  cek(!!sisa, `${nama}: paragrafnya harus lebih dari satu kalimat`);
  cek(
    !paragraf.slice(0, paragraf.length - sisa.length).includes("["),
    `${nama}: kalimat pertama harus utuh`,
  );
  // Tanda baca di ujung kata dibuang, kurung sikunya tidak.
  const kata = sisa
    .split(/[\s—–]+/)
    .map((t) => t.replace(/^[^\p{L}\d[]+|[^\p{L}\d\]]+$/gu, ""));
  cek(
    kata.every((t) => !/[[\]]/.test(t) || /^\[[^[\]]*\]$/.test(t)),
    `${nama}: kurung siku harus melingkupi satu kata utuh`,
  );
  const [jumlah] = PER_KELOMPOK.kata;
  cek(
    lubang.length === jumlah,
    `${nama}: ${lubang.length} lubang, harus ${jumlah}`,
  );
  const harus = kata
    .map((t) => t.replace(/[[\]]/g, ""))
    .filter((t) => BISA.test(t))
    .filter((_, i) => i % 2)
    .slice(0, jumlah);
  const beda = harus.findIndex((k, i) => k !== lubang[i]);
  cek(
    beda < 0,
    `${nama}: lubang ke-${beda + 1} harus "${harus[beda]}", bukan "${lubang[beda] ?? ""}" (tiap kata kedua mulai kalimat kedua)`,
  );
};

// ── Kelompok ─────────────────────────────────────────────────────────────────

/** Tulisan tempat kutipan buktinya berada; kosong di Complete the Words. */
const sumber = (k: KelompokIbt): string[] => {
  if (k.tugas === "kata") return [];
  if (k.tugas === "harian") return sumberParagraf(k.teks);
  if (k.tugas === "akademik") return k.paragraf;
  return k.naskah.map((b) => b.teks);
};

/** Isi teks atau naskahnya, tanpa judul. */
const isi = (k: KelompokIbt): string => {
  if (k.tugas === "kata") return k.paragraf.replace(/[[\]]/g, "");
  return (k.tugas === "harian" ? isiBlok(k.teks) : sumber(k)).join(" ");
};

const soalPilihan = (k: KelompokIbt): SoalIbt[] =>
  k.tugas === "kata" ? [] : k.soal;

const antara = ([min, maks]: [number, number]) =>
  min === maks ? `${min}` : `${min}–${maks}`;

const cekKelompok = (cek: Cek, nama: string, k: KelompokIbt) => {
  const [minSoal, maksSoal] = PER_KELOMPOK[k.tugas];
  cek(
    k.soal.length >= minSoal && k.soal.length <= maksSoal,
    `${nama}: ${k.soal.length} soal, harus ${antara(PER_KELOMPOK[k.tugas])}`,
  );
  const n = hitungKata(isi(k));
  const [min, maks] = PANJANG[k.tugas];
  cek(
    n >= min && n <= maks,
    `${nama}: ${n} kata, harus ${antara(PANJANG[k.tugas])}`,
  );
  if (k.tugas === "kata") {
    k.soal.forEach((s) =>
      cek(!!s.bahas.trim(), `${nama} no. ${s.no}: pembahasan kosong`),
    );
    return cekKata(cek, nama, k);
  }

  const teks = sumber(k);
  k.soal.forEach((s: SoalIbt & { tanya?: string }) => {
    cek(
      !!s.bukti.trim() && teks.some((t) => t.includes(s.bukti)),
      `${nama} no. ${s.no}: kutipan buktinya tidak ada di ${k.tugas === "harian" || k.tugas === "akademik" ? "teks" : "naskah"}nya`,
    );
    cek(
      k.tugas === "respons" || !!s.tanya?.trim(),
      `${nama} no. ${s.no}: pertanyaan kosong`,
    );
    cek(
      !/\blines?\s+\d/i.test(s.tanya ?? ""),
      `${nama} no. ${s.no}: menyebut nomor baris, padahal teksnya tidak bernomor`,
    );
  });
  if (k.tugas === "harian") return cekTabel(cek, nama, k.teks);
  if (k.tugas === "akademik")
    return cek(!!k.judul.trim(), `${nama}: judul kosong`);

  cek(
    !!k.audio && k.naskah.every((b) => b.teks.trim()),
    `${nama}: audio atau naskah kosong`,
  );
  const suara = new Set(k.naskah.map((b) => b.oleh)).size;
  cek(
    k.tugas === "percakapan" ? suara >= 2 : suara === 1,
    `${nama}: ${suara} pembicara, harus ${k.tugas === "percakapan" ? "dua atau lebih" : "satu"}`,
  );
};

// ── Writing dan Speaking ─────────────────────────────────────────────────────

/** Potongan per kalimat. */
const POTONGAN: [number, number] = [4, 7];
const JUMLAH_WAWANCARA = 4;
/** Kata di tiap tulisan dan ucapan; pilihan kita, mencakup contoh di mock. */
const PANJANG_TULIS: Record<string, [number, number]> = {
  situasi: [20, 70],
  dosen: [25, 80],
  siswa: [12, 60],
  ulang: [3, 20],
  wawancara: [8, 50],
};
/** Batas huruf di server penilai. */
const PANJANG_SOAL = 3000;
const PANJANG_UCAPAN = 1000;

const cekPanjang = (cek: Cek, nama: string, jenis: string, teks: string) => {
  const n = hitungKata(teks);
  const [min, maks] = PANJANG_TULIS[jenis];
  cek(
    n >= min && n <= maks,
    `${nama}: ${n} kata, harus ${antara([min, maks])}`,
  );
};

const cekSusun = (cek: Cek, s: SoalSusun) => {
  const nama = `Build a Sentence ${s.no}`;
  const n = s.potongan.length;
  cek(
    n >= POTONGAN[0] && n <= POTONGAN[1],
    `${nama}: ${n} potongan, harus ${antara(POTONGAN)}`,
  );
  cek(
    s.potongan.every((p) => p && p === p.trim() && !/[.?!]$/.test(p)),
    `${nama}: ada potongan kosong, berspasi di ujung, atau bertanda baca akhir`,
  );
  cek(
    !!s.tanya.trim() && !!s.bahas.trim(),
    `${nama}: kalimat orang lain atau pembahasan kosong`,
  );
  cek(s.akhir === "." || s.akhir === "?", `${nama}: tanda akhirnya salah`);
  const sah = (u: number[]) =>
    u.length === n && s.potongan.every((_, i) => u.includes(i));
  cek(
    sah(s.acak),
    `${nama}: acak harus memuat tiap potongan satu kali (0–${n - 1})`,
  );
  cek(
    (s.lain ?? []).every(sah),
    `${nama}: urutan lain harus memuat tiap potongan satu kali`,
  );
  // Dibandingkan sebagai kalimat: potongan yang sama boleh bertukar.
  const benar = kalimatBenar(s);
  cek(
    !kembar(benar).length,
    `${nama}: ada urutan lain yang kalimatnya sama dengan urutan benar`,
  );
  cek(
    !benar.includes(kalimatSusun(s, s.acak)),
    `${nama}: potongannya sudah urut benar saat tampil`,
  );
};

const cekWriting = (cek: Cek, { susun, email, diskusi }: SetIbt["writing"]) => {
  const jumlah = NO_EMAIL - 1;
  cek(
    susun.length === jumlah && susun.every((s, i) => s.no === i + 1),
    `Build a Sentence: ${susun.length} soal, harus ${jumlah} dan bernomor urut mulai 1`,
  );
  susun.forEach((s) => cekSusun(cek, s));

  cek(
    [...email.poin, email.kepada, email.subjek].every((x) => x.trim()) &&
      email.poin.length === 3,
    "Email: harus 3 poin, dengan penerima dan subjek",
  );
  cek(
    /^Write an email to .+ In your email, do the following:$/.test(
      email.perintah,
    ),
    'Email: perintahnya harus "Write an email to …. In your email, do the following:"',
  );
  cekPanjang(cek, "Email, situasi", "situasi", email.situasi);
  cek(!!diskusi.kelas.trim(), "Diskusi: nama kelasnya kosong");
  const orang = [diskusi.dosen, ...diskusi.siswa];
  cek(
    diskusi.siswa.length === 2 &&
      orang.every((x) => x.nama.trim()) &&
      !kembar(orang.map((x) => x.nama)).length,
    "Diskusi: harus satu dosen dan dua siswa dengan nama berbeda",
  );
  orang.forEach((x, i) =>
    cekPanjang(cek, `Diskusi, ${x.nama}`, i ? "siswa" : "dosen", x.teks),
  );
  for (const [nama, teks] of [
    ["Email", teksEmail(email)],
    ["Diskusi", teksDiskusi(diskusi)],
  ])
    cek(
      teks.length <= PANJANG_SOAL,
      `${nama}: soalnya lebih dari ${PANJANG_SOAL} huruf`,
    );
};

const cekSpeaking = (cek: Cek, set: SetIbt) => {
  const { ulang, wawancara } = set.speaking;
  for (const [nama, { konteks, soal }, jumlah, awalan] of [
    ["Listen and Repeat", ulang, JUMLAH_ULANG, "u"],
    ["Take an Interview", wawancara, JUMLAH_WAWANCARA, "w"],
  ] as const) {
    cek(!!konteks.trim(), `${nama}: konteksnya kosong`);
    cek(
      soal.length === jumlah,
      `${nama}: ${soal.length} soal, harus ${jumlah}`,
    );
    cek(
      soal.every((s, i) => s.audio === `${awalan}${i + 1}.mp3`),
      `${nama}: audionya harus ${awalan}1.mp3–${awalan}${jumlah}.mp3, urut`,
    );
  }
  soalBicaraIbt(set).forEach(({ tugas, ke, teks }) => {
    const nama =
      tugas === "ulang" ? `Listen and Repeat ${ke}` : `Interview ${ke}`;
    cekPanjang(cek, nama, tugas, teks);
    cek(
      teks.length <= PANJANG_UCAPAN,
      `${nama}: lebih dari ${PANJANG_UCAPAN} huruf`,
    );
  });
  const kata = ulang.soal.map((s) => hitungKata(s.teks));
  cek(
    kata.every((n, i) => !i || n >= kata[i - 1]) && kata[0] < kata.at(-1)!,
    `Listen and Repeat: kalimatnya harus makin panjang, sekarang ${kata.join(", ")} kata`,
  );
};

// ── Modul dan bagian ─────────────────────────────────────────────────────────

const jumlahSoal = (kelompok: KelompokIbt[]) =>
  kelompok.reduce((n, k) => n + k.soal.length, 0);

const cekModul = (
  cek: Cek,
  bagian: BagianIbt,
  modul: NamaModul,
  kelompok: KelompokIbt[],
): string[] => {
  const nama = `${NAMA_BAGIAN[bagian]} ${NAMA_MODUL[modul]}`;
  const tugas = URUTAN_TUGAS[bagian];
  const urutan = kelompok.map((k) => tugas.indexOf(k.tugas));
  cek(
    urutan.every((x, i) => !i || x >= urutan[i - 1]),
    `${nama}: jenis tugasnya harus urut ${tugas.map((t) => NAMA_TUGAS[t]).join(", ")}`,
  );

  // Kelompok tambahan Reading boleh Daily Life atau Academic Passage.
  const tambahan = kelompok.filter(
    (k) => k.tanpaSkor && (k.tugas === "harian" || k.tugas === "akademik"),
  );
  tugas.forEach((t) => {
    const milik = kelompok.filter((k) => k.tugas === t);
    const berskor = jumlahSoal(milik.filter((k) => !k.tanpaSkor));
    const harus = BERSKOR[modul][t] ?? 0;
    cek(
      berskor === harus,
      `${nama}: ${berskor} soal berskor ${NAMA_TUGAS[t]}, harus ${harus}`,
    );
    if (t === "harian" || t === "akademik") return;
    const tanpa = jumlahSoal(milik.filter((k) => k.tanpaSkor));
    const harusTanpa = modul === "modul1" ? (TANPA_SKOR[t] ?? 0) : 0;
    cek(
      tanpa === harusTanpa,
      `${nama}: ${tanpa} soal tanpa skor ${NAMA_TUGAS[t]}, harus ${harusTanpa}`,
    );
  });
  if (bagian === "reading") {
    const harus = modul === "modul1" ? KELOMPOK_TAMBAHAN : 0;
    cek(
      jumlahSoal(tambahan) === harus &&
        new Set(tambahan.map((k) => k.tugas)).size <= 1,
      `${nama}: soal tanpa skor di luar Complete the Words harus ${harus}, semuanya Daily Life atau semuanya Academic Passage`,
    );
  }

  const awal = modul === "modul1" ? 1 : JUMLAH_MODUL1[bagian] + 1;
  cek(
    kelompok.flatMap((k) => k.soal).every((s, i) => s.no === awal + i),
    `${nama}: nomor soal harus urut mulai ${awal}`,
  );
  kelompok.forEach((k) =>
    cekKelompok(
      cek,
      `${nama} ${NAMA_TUGAS[k.tugas]} ${k.soal[0]?.no}–${k.soal.at(-1)?.no}`,
      k,
    ),
  );
  const soal = kelompok.flatMap(soalPilihan);
  return periksaSoal(nama, soal, {
    awal: soal[0]?.no,
    sebaran: [0, MAKS_HURUF],
  });
};

/** Pilihan benarnya lebih panjang daripada semua pilihan lain. */
const kunciTerpanjang = ({ pilihan, kunci }: SoalIbt) =>
  pilihan.every(
    (p, i) => i === kunci || p.length < (pilihan[kunci]?.length ?? 0),
  );

const semuaKelompok = (b: BagianModul<KelompokIbt>): KelompokIbt[] => [
  ...b.modul1,
  ...b.mudah,
  ...b.sulit,
];

export const periksaSetIbt = (set: SetIbt): string[] => {
  const masalah: string[] = [];
  const cek: Cek = (benar, pesan) => {
    if (!benar) masalah.push(pesan);
  };
  cek(!set.waktu, "Waktu: set rilis harus memakai waktu asli");

  (["reading", "listening"] as const).forEach((bagian) => {
    const nama = NAMA_BAGIAN[bagian];
    (["modul1", "mudah", "sulit"] as const).forEach((m) =>
      masalah.push(...cekModul(cek, bagian, m, set[bagian][m])),
    );
    const soal = semuaKelompok(set[bagian]).flatMap(soalPilihan);
    const persen = (f: (s: SoalIbt) => boolean) =>
      (soal.filter(f).length / soal.length) * 100;
    HURUF.forEach((h, i) => {
      const pct = persen((s) => s.kunci === i);
      cek(
        pct >= SEBARAN[0] && pct <= SEBARAN[1],
        `${nama}, semua modul: kunci ${h} ${Math.round(pct)}%, harus ${antara(SEBARAN)}%`,
      );
    });
    const pct = persen(kunciTerpanjang);
    cek(
      !(pct > MAKS_TERPANJANG),
      `${nama}: jawaban benar adalah pilihan terpanjang di ${Math.round(pct)}% soal, paling banyak ${MAKS_TERPANJANG}%`,
    );
  });

  cekWriting(cek, set.writing);
  cekSpeaking(cek, set);

  kembar([
    ...semuaKelompok(set.listening).flatMap((k) =>
      "audio" in k ? k.audio : [],
    ),
    ...soalBicaraIbt(set).map((s) => s.audio),
  ]).forEach((a) => masalah.push(`Audio ${a}: dipakai lebih dari sekali`));

  return [...masalah, ...soalKembarIbt([set])];
};

/** Tulisan dan ucapan di Writing dan Speaking. */
const isiTulisBicara = (set: SetIbt): string[] => {
  const { susun, email, diskusi } = set.writing;
  return [
    ...susun.map((s) => s.potongan.join(" ")),
    email.situasi,
    ...[diskusi.dosen, ...diskusi.siswa].map((x) => x.teks),
    ...soalBicaraIbt(set).map((s) => s.teks),
  ];
};

/** Paragraf, teks, rekaman, kalimat, atau pertanyaan yang muncul lebih dari sekali di
 * dalam dan antar set. */
export const soalKembarIbt = (sets: SetIbt[]): string[] =>
  kembar(
    [
      ...sets
        .flatMap((s) => [
          ...semuaKelompok(s.reading),
          ...semuaKelompok(s.listening),
        ])
        .flatMap((k) => [
          isi(k),
          ...soalPilihan(k).map((s) =>
            ["tanya" in s ? s.tanya : "", ...s.pilihan].join(" "),
          ),
        ]),
      ...sets.flatMap(isiTulisBicara),
    ].map(polos),
  ).map((t) => `Kembar: "${t.slice(0, 60)}"`);
