import type { SoalFoto } from "@/lib/simulasi/toeic.types";

export const PART1: SoalFoto[] = [
  {
    no: 1,
    kunci: 2,
    jenis: "Orang",
    bahas: "Dia menyorotkan senter ke mesin mobil: “using a flashlight”.",
    foto: {
      berkas: "foto-1.jpg",
      alt: "A mechanic beside a car",
      sumber:
        "https://www.rawpixel.com/image/9658791/image-person-fire-public-domain",
      lisensi: "CC0",
    },
    audio: "f1.mp3",
    pilihan: [
      "He's washing a car.",
      "He's changing a tire.",
      "He's using a flashlight.",
      "He's closing the hood of a car.",
    ],
    kenapaSalah: [
      "Mobilnya sedang diperiksa, bukan dicuci.",
      "Yang diperiksanya mesin, bukan ban.",
      "",
      "Kap mobilnya terbuka dan ditopang.",
    ],
  },
  {
    no: 2,
    kunci: 0,
    jenis: "Benda dan tempat",
    bahas: "Keretanya ada tepat di samping peron: “beside a platform”.",
    foto: {
      berkas: "foto-2.jpg",
      alt: "A train station",
      sumber: "https://stocksnap.io/photo/transportation-bullet-F6YPVPXY42",
      lisensi: "CC0",
    },
    audio: "f2.mp3",
    pilihan: [
      "A train has stopped beside a platform.",
      "Some tracks are being repaired.",
      "Passengers are boarding a train.",
      "A train is entering a tunnel.",
    ],
    kenapaSalah: [
      "",
      "Relnya terlihat, tetapi tidak ada yang memperbaikinya.",
      "Tidak ada penumpang yang naik di foto.",
      "Keretanya ada di stasiun, dan tidak ada terowongan di foto.",
    ],
  },
  {
    no: 3,
    kunci: 3,
    jenis: "Orang",
    bahas:
      "Tangannya memegang pensil di atas buku catatan: “writing something down”.",
    foto: {
      berkas: "foto-3.jpg",
      alt: "A woman in a restaurant",
      sumber:
        "https://www.rawpixel.com/image/5963864/free-public-domain-cc0-photo",
      lisensi: "CC0",
    },
    audio: "f3.mp3",
    pilihan: [
      "She's wiping a table.",
      "She's putting on a bracelet.",
      "She's sitting in a booth.",
      "She's writing something down.",
    ],
    kenapaSalah: [
      "Mejanya ada di belakang; dia tidak menyekanya.",
      "Gelangnya sudah terpasang di pergelangan tangannya.",
      "Dia berdiri, dan kursinya kosong.",
      "",
    ],
  },
  {
    no: 4,
    kunci: 1,
    jenis: "Orang",
    bahas: "Keduanya duduk di depan satu laptop yang sama: “sharing a laptop”.",
    foto: {
      berkas: "foto-4.jpg",
      alt: "Two men in an office",
      sumber: "https://stocksnap.io/photo/business-meeting-SSKSJIBMMP",
      lisensi: "CC0",
    },
    audio: "f4.mp3",
    pilihan: [
      "They're drinking from glasses.",
      "They're sharing a laptop.",
      "They're standing by a window.",
      "They're moving some furniture.",
    ],
    kenapaSalah: [
      "Gelasnya ada di meja dan tidak dipegang.",
      "",
      "Mereka duduk, tidak berdiri.",
      "Tidak ada perabot yang sedang dipindahkan.",
    ],
  },
  {
    no: 5,
    kunci: 0,
    jenis: "Benda dan tempat",
    bahas: "Bukunya berjajar rapi di rak: “arranged on shelves”.",
    foto: {
      berkas: "foto-5.jpg",
      alt: "Shelves in a library",
      sumber: "https://stocksnap.io/photo/library-books-C4001BDB1C",
      lisensi: "CC0",
    },
    audio: "f5.mp3",
    pilihan: [
      "Books have been arranged on shelves.",
      "Some shelves are being put together.",
      "A ladder is leaning against a bookcase.",
      "Books have been piled on the floor.",
    ],
    kenapaSalah: [
      "",
      "Raknya sudah jadi dan terisi penuh.",
      "Tidak ada tangga di foto.",
      "Lantainya tidak terlihat; bukunya di rak.",
    ],
  },
  {
    no: 6,
    kunci: 2,
    jenis: "Orang",
    bahas:
      "Koki itu berdiri menghadap meja kerja dapur: “standing at a counter”.",
    foto: {
      berkas: "foto-6.jpg",
      alt: "A restaurant kitchen",
      sumber: "https://stocksnap.io/photo/restaurant-kitchen-0HCMIT272C",
      lisensi: "CC0",
    },
    audio: "f6.mp3",
    pilihan: [
      "He's hanging up a lamp.",
      "He's serving a customer.",
      "He's standing at a counter.",
      "He's removing his apron.",
    ],
    kenapaSalah: [
      "Lampunya sudah tergantung; dia tidak memasangnya.",
      "Yang terlihat hanya pekerja dapur, tidak ada pelanggan.",
      "",
      "Celemeknya masih terikat di pinggangnya.",
    ],
  },
];
