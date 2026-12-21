// Panduan (guide tours). Every tour lives here as data, so changing a text,
// adding a step or reordering one touches only this file.
//
// - `el` is the `data-guide` name of the element to point at; the first
//   visible one is used (sidebar, icon rail and bottom nav share a name).
//   A step whose element isn't on screen is left out; a step without `el`
//   shows in the middle of the screen.
// - A tour starts only once its first step's element is on screen.
// - Raise `version` after a real change: the tour then shows once more to
//   learners who saw the old one.

export type GuideId =
  | "awal"
  | "vocab"
  | "review"
  | "scenario"
  | "roleplay"
  | "grammar"
  | "errors"
  | "ai";

export interface GuideStep {
  el?: string;
  title: string;
  /** Plain text; <b> is allowed. */
  text: string;
  /** Title and text on a phone, where what they name sits elsewhere. */
  phoneTitle?: string;
  phoneText?: string;
  side?: "top" | "right" | "bottom" | "left";
  /** Adds the "bisa dipasang" box (with its action) when this device can
   * install GoodEnglish. */
  install?: true;
  /** The tour's last button ("Mulai") presses the element: the tour ends
   * and the learner lands where it leads, whose own tour then shows. */
  go?: true;
  /** Gegi greets beside the title (the welcome card). */
  gegi?: true;
}

export interface GuideTour {
  id: GuideId;
  version: number;
  /** The page it belongs to (path prefix; the longest match wins, so
   * /scenario/roleplay beats /scenario); none = any page. */
  path?: string;
  steps: GuideStep[];
}

export const GUIDE_TOURS: GuideTour[] = [
  {
    id: "awal",
    version: 1,
    steps: [
      {
        gegi: true,
        title: "Selamat datang di GoodEnglish",
        text: "Panduan singkat ini menunjukkan tempat-tempat penting. Bisa dilewati kapan saja, dan bisa dibuka lagi dari menu akun › <b>Lihat panduan</b>.",
        phoneText:
          "Panduan singkat ini menunjukkan tempat-tempat penting. Bisa dilewati kapan saja, dan bisa dibuka lagi dari <b>Pengaturan</b>.",
      },
      {
        el: "langkah-hari-ini",
        title: "Langkah hari ini",
        text: "Mulai dari sini setiap hari. Kerjakan langkahnya berurutan; tombol <b>Buka</b> membawamu ke latihannya.",
      },
      {
        el: "durasi",
        title: "Berapa lama hari ini?",
        text: "Bisa diganti di sini kapan saja: 15, 25, atau 40 menit. Jumlah langkahnya ikut menyesuaikan.",
      },
      {
        title: "Ritme satu minggu",
        text: "Tiap minggu ada <b>checkpoint</b> di Rencana: Tes cepat, Grammar, Menyimak, dan Tugas nyata. Bisa dikerjakan kapan saja selama minggu itu. Lulus atau belum, kamu boleh pindah ke minggu berikutnya; yang belum lulus bisa diulang.",
      },
      {
        el: "menu-utama",
        title: "Menu",
        text: "Rencana dan Ulang dipakai setiap hari; angka di Ulang adalah kartu yang menunggu diulang. Menu <b>Latihan</b> untuk dikerjakan, <b>Rujukan</b> untuk dibaca saat perlu.",
      },
      {
        el: "tanya-ai",
        title: "Tanya AI",
        text: "Tanya apa saja soal bahasa Inggris, atau tulis kalimatmu untuk dicek.",
      },
      {
        el: "menu-akun",
        title: "Menu akun",
        text: "Ganti tema, pilih suara, dan <b>Ekspor progres</b> untuk cadangan. Panduan ini juga bisa dibuka lagi dari sini.",
        phoneTitle: "Pengaturan",
        phoneText:
          "Di <b>Pengaturan</b> kamu bisa ganti tema, pilih suara, dan mengekspor progres untuk cadangan. Panduan ini juga bisa dibuka lagi dari sana.",
        install: true,
      },
      {
        // Today's first step. Left out once the day is done (no button).
        el: "langkah-pertama",
        title: "Mulai dari sini",
        text: "Tekan tombol ini untuk langkah pertamamu hari ini. Tiap menu yang baru kamu buka akan menunjukkan panduan singkatnya sendiri.",
        go: true,
      },
    ],
  },
  {
    id: "vocab",
    version: 2,
    path: "/vocab",
    steps: [
      {
        el: "tandai-hafal",
        title: "Tandai hafal",
        text: "Sebelum ditandai, kamu diminta mengetik (atau mengucapkan) kata Inggrisnya dari artinya. Kata yang hafal masuk ke <b>Ulang</b>.",
      },
      {
        el: "mode-belajar",
        title: "Mode",
        text: "Sembunyikan kata yang sudah hafal, atau pakai mode tes.",
        phoneTitle: "Mode & jenis",
        phoneText:
          "Balik arah jadi Indo → Inggris, sembunyikan kata yang sudah hafal, pakai mode tes, atau saring jenis kata.",
      },
      {
        // Desktop only: on phones this switch lives in "Mode & jenis".
        el: "arah-kartu",
        title: "Arah kartu",
        text: "Pilih arah kartu: Inggris → Indo (lihat kata, tebak artinya) atau Indo → Inggris (lihat arti, tebak katanya).",
      },
      {
        el: "kalimatku",
        title: "Kalimatku",
        text: "Tulis kalimatmu sendiri dengan kata ini. Kalau Tanya AI aktif, kalimatnya bisa dicek, dan yang salah masuk Buku kesalahanku.",
        phoneText:
          "Di <b>Bentuk & catatan</b> ada <b>Kalimatku</b>: tulis kalimatmu sendiri dengan kata ini. Kalau Tanya AI aktif, kalimatnya bisa dicek, dan yang salah masuk Buku kesalahanku.",
      },
      {
        el: "tes-cepat",
        title: "Tes cepat",
        text: "20 soal dari kata minggu ini. Skor 16 ke atas dihitung untuk checkpoint mingguan.",
      },
    ],
  },
  {
    id: "review",
    version: 1,
    path: "/review",
    steps: [
      {
        el: "buka-jawaban",
        title: "Ingat dulu, baru buka",
        text: "Ucapkan arti dan satu kalimat dalam hati, lalu buka jawabannya. Pintasan: <b>Spasi</b>.",
      },
      {
        el: "buka-jawaban",
        title: "Lupa, Ragu, Ingat",
        text: "Setelah dibuka, nilai dirimu dengan jujur. <b>Lupa</b>: muncul lagi besok. <b>Ragu</b>: beberapa hari lagi. <b>Ingat</b>: lebih lama. Pintasan: 1, 2, 3.",
      },
      {
        el: "kartu-kesalahan",
        title: "Kartu kesalahan",
        text: "Nyalakan supaya kesalahan dari Buku kesalahanku ikut diulang di sini.",
        phoneText:
          "Di <b>⋯</b> ada <b>Sertakan kartu kesalahan</b>: nyalakan supaya kesalahan dari Buku kesalahanku ikut diulang di sini.",
      },
    ],
  },
  {
    id: "scenario",
    version: 1,
    path: "/scenario",
    steps: [
      {
        el: "cara-berlatih",
        title: "Cara berlatih",
        text: "Tutup <b>Terjemahan</b>, <b>Sembunyikan baris You</b> lalu ucapkan peranmu, atau <b>Jawab sendiri</b> untuk mencoba tanpa teks.",
      },
      {
        el: "main-peran",
        title: "Main peran",
        text: "Bicara langsung dengan AI yang memerankan lawan bicaramu, lewat mikrofon atau diketik.",
      },
    ],
  },
  {
    id: "roleplay",
    version: 1,
    path: "/scenario/roleplay",
    steps: [
      {
        el: "bantuan",
        title: "Bantuan",
        text: "Buntu? <b>Bantu aku</b> memberi 2 contoh jawaban singkat. Kamu juga bisa memutar ulang ucapan AI, atau memutarnya lebih pelan.",
      },
      {
        el: "bahasa-jawaban",
        title: "Bahasa jawaban",
        text: "Pilih bahasa yang kamu ucapkan ke mikrofon. Biarkan <b>EN</b> saat menjawab dalam bahasa Inggris; ganti ke <b>ID</b> kalau kamu bertanya dalam bahasa Indonesia.",
      },
    ],
  },
  {
    id: "grammar",
    version: 1,
    path: "/grammar",
    steps: [
      {
        el: "latihan-soal",
        title: "Latihan soal",
        text: "Latihannya ada di bawah penjelasan: pilih jawaban, susun kata, lalu ketik sendiri. Langkah <b>Bentuk</b> di Rencana dihitung dari latihan ini.",
      },
    ],
  },
  {
    id: "errors",
    version: 1,
    path: "/errors",
    steps: [
      {
        el: "punyaku",
        title: "Buku kesalahanku",
        text: "Jawaban yang salah dari Grammar, kuis, Dikte, Main peran, dan Kalimatku terkumpul di sini, lalu diulang di <b>Ulang</b> sampai kamu menguasainya.",
      },
    ],
  },
  {
    // Shown when the Tanya AI panel opens, on any page.
    id: "ai",
    version: 1,
    steps: [
      {
        el: "ai-input",
        title: "Tanya atau cek kalimat",
        text: "Ketik pertanyaan dalam bahasa Indonesia, atau tulis kalimat bahasa Inggris untuk dicek benar-salahnya.",
      },
      {
        el: "ai-saran",
        title: "Belum tahu mau tanya apa?",
        text: "Pilih salah satu saran ini. Sarannya mengikuti halaman yang sedang kamu buka.",
      },
      {
        el: "ai-kuota",
        title: "Kuota harian",
        text: "Sisa pertanyaanmu hari ini. Terisi lagi besok.",
      },
      {
        el: "ai-menu",
        title: "Riwayat",
        text: "Percakapan lama dan percakapan baru ada di menu ini.",
      },
    ],
  },
];
