import type { SoalFoto } from "@/lib/simulasi/toeic.types";

export const PART1: SoalFoto[] = [
  {
    no: 1,
    kunci: 1,
    jenis: "Orang",
    bahas:
      "Pria itu memegang buku yang terbuka, jadi yang cocok “holding a book open”.",
    foto: {
      berkas: "foto-1.jpg",
      alt: "A man at a table with a laptop",
      sumber: "https://stocksnap.io/photo/macbook-laptop-CG548Y4RPC",
      lisensi: "CC0",
    },
    audio: "f1.mp3",
    pilihan: [
      "He's typing on a laptop.",
      "He's holding a book open.",
      "He's moving a chair.",
      "He's putting on a shirt.",
    ],
    kenapaSalah: [
      "Laptopnya ada di meja, tetapi tangannya tidak mengetik.",
      "",
      "Kursinya ada, tetapi tidak sedang dipindahkan.",
      "Kemejanya sudah terpasang di badannya; “putting on” berarti sedang mengenakannya.",
    ],
  },
  {
    no: 2,
    kunci: 3,
    jenis: "Benda dan tempat",
    bahas:
      "Papan putihnya terpasang di dinding bata: “mounted on a brick wall”.",
    foto: {
      berkas: "foto-2.jpg",
      alt: "A meeting room",
      sumber:
        "https://www.rawpixel.com/image/3303642/free-photo-image-bedroom-cc0-chair",
      lisensi: "CC0",
    },
    audio: "f2.mp3",
    pilihan: [
      "Some people are seated around a table.",
      "A lamp has been placed on the floor.",
      "Some chairs are stacked in a corner.",
      "A board has been mounted on a brick wall.",
    ],
    kenapaSalah: [
      "Kursinya kosong, tidak ada orang di ruangan itu.",
      "Lampunya tergantung di langit-langit, bukan di lantai.",
      "Kursinya berjajar di sekitar meja, tidak ditumpuk.",
      "",
    ],
  },
  {
    no: 3,
    kunci: 0,
    jenis: "Orang",
    bahas: "Pekerja itu berlutut sambil memakai palu: “working on his knees”.",
    foto: {
      berkas: "foto-3.jpg",
      alt: "A worker at a building site",
      sumber:
        "https://www.rawpixel.com/image/5928022/photo-image-public-domain-person-construction",
      lisensi: "CC0",
    },
    audio: "f3.mp3",
    pilihan: [
      "He's working on his knees.",
      "He's climbing a ladder.",
      "He's taking off his helmet.",
      "He's painting a sign.",
    ],
    kenapaSalah: [
      "",
      "Dia berlutut di permukaan datar, tidak memanjat.",
      "Helmnya tetap terpasang di kepalanya.",
      "Papannya ada, tetapi tidak sedang dicat.",
    ],
  },
  {
    no: 4,
    kunci: 2,
    jenis: "Orang",
    bahas:
      "Kedua wanita itu duduk berhadapan di meja bundar: “across from each other”.",
    foto: {
      berkas: "foto-4.jpg",
      alt: "Two women near a large window",
      sumber: "https://stocksnap.io/photo/business-meeting-SKBXLJOILI",
      lisensi: "CC0",
    },
    audio: "f4.mp3",
    pilihan: [
      "They're closing the blinds.",
      "They're setting the table.",
      "They're sitting across from each other.",
      "They're shaking hands.",
    ],
    kenapaSalah: [
      "Tangan mereka di dekat meja, tidak menyentuh tirai jendela.",
      "Mejanya kosong; tidak ada yang sedang ditata.",
      "",
      "Tangan mereka tidak saling bersentuhan.",
    ],
  },
  {
    no: 5,
    kunci: 3,
    jenis: "Benda dan tempat",
    bahas: "Buah di dalam keranjang dipajang di depan toko: “on display”.",
    foto: {
      berkas: "foto-5.jpg",
      alt: "The front of a fruit shop",
      sumber: "https://stocksnap.io/photo/fruits-vegetables-AA39511B59",
      lisensi: "CC0",
    },
    audio: "f5.mp3",
    pilihan: [
      "Fruit is being packed into bags.",
      "A sidewalk is being repaired.",
      "Customers are waiting in line.",
      "Baskets of fruit are on display.",
    ],
    kenapaSalah: [
      "Buahnya diam di keranjang; tidak ada yang membungkusnya.",
      "Trotoarnya terlihat, tetapi tidak sedang diperbaiki.",
      "Tidak ada pembeli yang antre di foto.",
      "",
    ],
  },
  {
    no: 6,
    kunci: 1,
    jenis: "Orang",
    bahas:
      "Pelayan itu membawa beberapa piring makanan sekaligus: “carrying several plates”.",
    foto: {
      berkas: "foto-6.jpg",
      alt: "A server in a dining room",
      sumber:
        "https://www.rawpixel.com/image/8761358/photo-image-public-domain-food",
      lisensi: "CC0",
    },
    audio: "f6.mp3",
    pilihan: [
      "The server is pouring wine for some guests.",
      "The server is carrying several plates of food.",
      "The server is clearing glasses from a table.",
      "The server is writing down an order.",
    ],
    kenapaSalah: [
      "Gelasnya ada di meja; dia tidak menuang apa pun.",
      "",
      "Yang dibawanya piring makanan, bukan gelas.",
      "Tangannya penuh piring, jadi dia tidak menulis.",
    ],
  },
];
