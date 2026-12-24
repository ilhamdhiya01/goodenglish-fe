import type { SoalFoto } from "@/lib/simulasi/toeic.types";

export const PART1: SoalFoto[] = [
  {
    no: 1,
    kunci: 3,
    jenis: "Orang",
    bahas:
      "Tangan kirinya bertumpu di atas meja: “resting one hand on a table”.",
    foto: {
      berkas: "foto-1.jpg",
      alt: "A worker at a table",
      sumber:
        "https://www.rawpixel.com/image/5928035/photo-image-public-domain-hands-person",
      lisensi: "CC0",
    },
    audio: "f1.mp3",
    pilihan: [
      "He's folding a large sheet of paper.",
      "He's measuring a piece of wood.",
      "He's removing papers from a clipboard.",
      "He's resting one hand on a table.",
    ],
    kenapaSalah: [
      "Kertas besarnya terbentang rata di meja.",
      "Dia memegang pena, bukan alat ukur.",
      "Kertasnya masih terjepit di papan.",
      "",
    ],
  },
  {
    no: 2,
    kunci: 1,
    jenis: "Benda dan tempat",
    bahas: "Kursinya berjajar rapi di kiri dan kanan: “set out in rows”.",
    foto: {
      berkas: "foto-2.jpg",
      alt: "A room with a large screen",
      sumber:
        "https://www.rawpixel.com/image/5920283/photo-image-public-domain-business-table",
      lisensi: "CC0",
    },
    audio: "f2.mp3",
    pilihan: [
      "The room is filled with people.",
      "Chairs have been set out in rows.",
      "A screen is being cleaned.",
      "Tables have been pushed together.",
    ],
    kenapaSalah: [
      "Semua kursinya kosong.",
      "",
      "Layarnya ada, tetapi tidak ada yang membersihkannya.",
      "Yang terlihat kursi, bukan meja.",
    ],
  },
  {
    no: 3,
    kunci: 2,
    jenis: "Orang",
    bahas:
      "Petugas itu duduk, dan helmnya ada di sebelahnya: “beside a helmet”.",
    foto: {
      berkas: "foto-3.jpg",
      alt: "A firefighter outdoors",
      sumber:
        "https://www.rawpixel.com/image/5923099/photo-image-light-public-domain-construction",
      lisensi: "CC0",
    },
    audio: "f3.mp3",
    pilihan: [
      "A firefighter is climbing some stairs.",
      "A firefighter is zipping up a jacket.",
      "A firefighter is sitting beside a helmet.",
      "A firefighter is carrying a hose.",
    ],
    kenapaSalah: [
      "Petugasnya duduk, tidak menaiki tangga.",
      "Jaketnya tergeletak di sampingnya, tidak dipakai.",
      "",
      "Tidak ada selang di foto.",
    ],
  },
  {
    no: 4,
    kunci: 0,
    jenis: "Orang",
    bahas: "Beberapa orang duduk di meja di luar kafe: “sitting outside”.",
    foto: {
      berkas: "foto-4.jpg",
      alt: "A café on a city street",
      sumber: "https://stocksnap.io/photo/architecture-building-ODTWJA91CN",
      lisensi: "CC0",
    },
    audio: "f4.mp3",
    pilihan: [
      "Some people are sitting outside a café.",
      "Some chairs are being carried indoors.",
      "People are crossing the street.",
      "A worker is sweeping the sidewalk.",
    ],
    kenapaSalah: [
      "",
      "Kursinya diduduki atau kosong; tidak ada yang mengangkatnya.",
      "Jalannya kosong, tidak ada yang menyeberang.",
      "Pelayannya melayani meja, bukan menyapu.",
    ],
  },
  {
    no: 5,
    kunci: 1,
    jenis: "Benda dan tempat",
    bahas:
      "Sekrupnya tergeletak di kiri, dan alatnya di kanan: “lying near some tools”.",
    foto: {
      berkas: "foto-5.jpg",
      alt: "Tools on a wooden surface",
      sumber: "https://stocksnap.io/photo/workshop-wrench-O8DVPXYOIY",
      lisensi: "CC0",
    },
    audio: "f5.mp3",
    pilihan: [
      "Some tools are hanging on a wall.",
      "Some screws are lying near some tools.",
      "A board is being cut in half.",
      "A drawer has been left open.",
    ],
    kenapaSalah: [
      "Alatnya tergeletak di atas kayu, tidak digantung.",
      "",
      "Tidak ada yang sedang memotong kayunya.",
      "Tidak ada laci di foto.",
    ],
  },
  {
    no: 6,
    kunci: 3,
    jenis: "Orang",
    bahas: "Tangan mereka menata makanan di piring: “putting food on plates”.",
    foto: {
      berkas: "foto-6.jpg",
      alt: "Two cooks in a kitchen",
      sumber: "https://stocksnap.io/photo/chef-cook-J2W0D3CO2L",
      lisensi: "CC0",
    },
    audio: "f6.mp3",
    pilihan: [
      "They're washing some dishes.",
      "They're stacking plates on a shelf.",
      "They're cutting some bread.",
      "They're putting food on plates.",
    ],
    kenapaSalah: [
      "Piringnya berisi makanan, bukan sedang dicuci.",
      "Tangan mereka menata makanan, bukan menaruh piring di rak.",
      "Tidak ada roti yang sedang dipotong.",
      "",
    ],
  },
];
