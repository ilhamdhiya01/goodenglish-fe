/** b = bahasa (tata bahasa dan kosakata), r = membaca, d = mendengar. */
export type Bagian = "b" | "r" | "d";

/** Yang dilihat atau didengar sebelum pertanyaannya. `_` = bagian kosong. */
export type Benda =
  | { jenis: "kalimat"; teks: string }
  | { jenis: "obrolan"; nama: string; teks: string; balas?: string }
  | { jenis: "surat"; dari: string; judul: string; teks: string }
  | { jenis: "artikel"; judul: string; teks: string }
  | { jenis: "papan"; judul: string; teks: string }
  | { jenis: "suara"; ket: string; naskah: string[] };

export interface Soal {
  id: string;
  /** 0–4 = A1–C1. */
  level: number;
  bagian: Bagian;
  benda: Benda;
  tanya: string;
  /** Yang pertama SELALU jawaban benar; urutannya diacak saat tampil. */
  pilihan: [string, string, string, string];
  /** Pilihannya berbahasa Inggris. */
  en?: true;
  kenapa: string;
}

/** Bank soal tes level, ditulis sendiri. Tingkatnya dirancang mengacu pada CEFR
 * dan belum pernah diuji ke orang, jadi hasilnya selalu rentang (mesin.ts).
 * Naskah `suara` direkam oleh docs/tes-level/buat-suara.mjs. */
export const SOAL: Soal[] = [
  // A1 bahasa
  {
    id: "a1-b1",
    level: 0,
    bagian: "b",
    benda: {
      jenis: "obrolan",
      nama: "Barista",
      teks: "Hi, what can I get for you?",
      balas: "_",
    },
    tanya: "Kamu mau pesan kopi. Jawabnya gimana?",
    pilihan: [
      "Two lattes, please.",
      "I am two lattes, please.",
      "You’re welcome.",
      "Yes, I can get it.",
    ],
    en: true,
    kenapa:
      "Sebut barangnya, lalu “please”. Itu sudah cukup sopan buat pesan sesuatu.",
  },
  {
    id: "a1-b2",
    level: 0,
    bagian: "b",
    benda: { jenis: "kalimat", teks: "My sister _ in Bandung." },
    tanya: "Isi yang kosong",
    pilihan: ["lives", "live", "living", "to live"],
    en: true,
    kenapa:
      "My sister itu satu orang (she), jadi kata kerjanya dapat akhiran -s.",
  },
  {
    id: "a1-b3",
    level: 0,
    bagian: "b",
    benda: { jenis: "kalimat", teks: "There _ two bathrooms upstairs." },
    tanya: "Isi yang kosong",
    pilihan: ["are", "is", "be", "have"],
    en: true,
    kenapa: "Kamar mandinya dua, jadi there are. Kalau cuma satu, there is.",
  },
  {
    id: "a1-b4",
    level: 0,
    bagian: "b",
    benda: { jenis: "kalimat", teks: "Where _ your parents live?" },
    tanya: "Isi yang kosong",
    pilihan: ["do", "does", "are", "is"],
    en: true,
    kenapa:
      "Parents itu dua orang (they), dan pertanyaan dengan kata kerja live pakai do.",
  },
  {
    id: "a1-b5",
    level: 0,
    bagian: "b",
    benda: {
      jenis: "kalimat",
      teks: "I don’t have a car, so I go to work _ bus.",
    },
    tanya: "Isi yang kosong",
    pilihan: ["by", "with", "at", "from"],
    en: true,
    kenapa:
      "Untuk kendaraan yang dipakai, pasangannya by: by bus, by train, by car.",
  },
  {
    id: "a1-b6",
    level: 0,
    bagian: "b",
    benda: { jenis: "kalimat", teks: "Can you _ English?" },
    tanya: "Isi yang kosong",
    pilihan: ["speak", "speaks", "speaking", "to speak"],
    en: true,
    kenapa:
      "Setelah can, kata kerjanya selalu bentuk dasar tanpa tambahan apa-apa.",
  },
  {
    id: "a1-b7",
    level: 0,
    bagian: "b",
    benda: {
      jenis: "obrolan",
      nama: "Sam, teman baru",
      teks: "Nice to meet you!",
      balas: "_",
    },
    tanya: "Balasan yang pas yang mana?",
    pilihan: [
      "Nice to meet you too.",
      "I’m meeting you now.",
      "Yes, I am very nice.",
      "See you yesterday.",
    ],
    en: true,
    kenapa:
      "Kalau orang bilang “Nice to meet you”, tinggal ulangi dan tambahkan too (juga).",
  },
  // A1 membaca
  {
    id: "a1-r1",
    level: 0,
    bagian: "r",
    benda: {
      jenis: "papan",
      judul: "OPEN",
      teks: "Thursday to Tuesday\n9 a.m. to 5 p.m.",
    },
    tanya: "Hari apa tokonya tutup?",
    pilihan: ["Rabu", "Kamis", "Selasa", "Minggu"],
    kenapa:
      "Bukanya Kamis sampai Selasa. Yang nggak kebagian cuma Rabu (Wednesday).",
  },
  {
    id: "a1-r2",
    level: 0,
    bagian: "r",
    benda: {
      jenis: "obrolan",
      nama: "Nina",
      teks: "Hi! I’m on the bus now. See you at the station at five!",
    },
    tanya: "Nina lagi di mana?",
    pilihan: ["Di bus", "Di stasiun", "Di kereta", "Di kantor"],
    kenapa:
      "“I’m on the bus now” artinya dia lagi di bus. Stasiun itu tempat ketemunya nanti.",
  },
  {
    id: "a1-r3",
    level: 0,
    bagian: "r",
    benda: {
      jenis: "papan",
      judul: "Please don’t sit here!",
      teks: "This chair is broken.",
    },
    tanya: "Kenapa kursinya nggak boleh diduduki?",
    pilihan: [
      "Kursinya rusak",
      "Kursinya basah",
      "Kursinya sudah dipesan",
      "Kursinya baru dicat",
    ],
    kenapa: "Broken artinya rusak. Kalau basah, tulisannya wet.",
  },
  {
    id: "a1-r4",
    level: 0,
    bagian: "r",
    benda: {
      jenis: "surat",
      dari: "Rina",
      judul: "Saturday!",
      teks: "Hi Dewi! My birthday party is on Saturday at seven. We have food and drinks, but we don’t have many chairs. Please bring one. See you!",
    },
    tanya: "Dewi diminta membawa apa?",
    pilihan: ["Kursi", "Makanan", "Minuman", "Kado"],
    kenapa:
      "“Please bring one” menunjuk ke chairs (kursi). Makanan dan minumannya sudah ada.",
  },
  {
    id: "a1-r5",
    level: 0,
    bagian: "r",
    benda: {
      jenis: "papan",
      judul: "Breakfast",
      teks: "Eggs and toast $5\nPancakes $7\nCoffee $3\nFree coffee with pancakes!",
    },
    tanya: "Kamu pesan pancake dan kopi. Bayarnya berapa?",
    pilihan: ["$7", "$10", "$3", "$12"],
    kenapa:
      "“Free coffee with pancakes” artinya kopinya gratis kalau pesan pancake, jadi cukup $7.",
  },
  {
    id: "a1-r6",
    level: 0,
    bagian: "r",
    benda: {
      jenis: "obrolan",
      nama: "Mark",
      teks: "I work at night, and I sleep in the morning. I drive a bus.",
    },
    tanya: "Mark kerja apa?",
    pilihan: ["Sopir bus", "Satpam", "Perawat", "Koki"],
    kenapa:
      "“I drive a bus” artinya dia menyetir bus. Kerja malamnya cuma soal jam.",
  },
  // A1 mendengar
  {
    id: "a1-d1",
    level: 0,
    bagian: "d",
    benda: {
      jenis: "suara",
      ket: "Teman baru di kelas memperkenalkan diri",
      naskah: [
        "Hi, I’m Emma. I’m from Canada, and I’m a teacher. My husband is a nurse. He works at the hospital near the park.",
      ],
    },
    tanya: "Emma kerja sebagai apa?",
    pilihan: ["Guru", "Perawat", "Dokter", "Kasir"],
    kenapa: "Emma bilang “I’m a teacher”. Yang perawat (nurse) itu suaminya.",
  },
  {
    id: "a1-d2",
    level: 0,
    bagian: "d",
    benda: {
      jenis: "suara",
      ket: "Kamu lagi di kasir",
      naskah: [
        "OK, one sandwich and two juices. That’s twelve dollars and fifty cents, please.",
      ],
    },
    tanya: "Berapa yang harus kamu bayar?",
    pilihan: ["$12.50", "$20.50", "$12.15", "$20.15"],
    kenapa:
      "Twelve itu 12, bukan twenty (20). Fifty itu 50, sedangkan fifteen (15) ujungnya -teen.",
  },
  {
    id: "a1-d3",
    level: 0,
    bagian: "d",
    benda: {
      jenis: "suara",
      ket: "Pesan suara dari Tom",
      naskah: [
        "Hello, this is Tom. I’m sorry, I can’t meet you at three o’clock. Can we meet at five? Thank you.",
      ],
    },
    tanya: "Tom maunya ketemu jam berapa?",
    pilihan: ["Jam lima", "Jam tiga", "Jam empat", "Jam enam"],
    kenapa:
      "Jam tiga dia nggak bisa (I can’t), lalu dia tanya “Can we meet at five?”",
  },
  {
    id: "a1-d4",
    level: 0,
    bagian: "d",
    benda: {
      jenis: "suara",
      ket: "Kamu bertanya letak bank ke orang di jalan",
      naskah: [
        "The bank? Yes. Go straight, and turn left at the supermarket. The bank is behind the school.",
      ],
    },
    tanya: "Banknya di mana?",
    pilihan: [
      "Di belakang sekolah",
      "Di sebelah sekolah",
      "Di belakang supermarket",
      "Di sebelah supermarket",
    ],
    kenapa:
      "Behind artinya di belakang. Supermarket cuma jadi tanda untuk belok kiri.",
  },
  // A2 bahasa
  {
    id: "a2-b1",
    level: 1,
    bagian: "b",
    benda: {
      jenis: "obrolan",
      nama: "Tara",
      teks: "Where were you yesterday? I called you twice.",
      balas: "Sorry, I _ at the dentist.",
    },
    tanya: "Lengkapi balasanmu",
    pilihan: ["was", "am", "were", "be"],
    en: true,
    kenapa: "Kejadiannya kemarin, dan pasangan I di masa lalu adalah was.",
  },
  {
    id: "a2-b2",
    level: 1,
    bagian: "b",
    benda: { jenis: "kalimat", teks: "I’ve lived here _ 2019." },
    tanya: "Isi yang kosong",
    pilihan: ["since", "for", "during", "until"],
    en: true,
    kenapa:
      "Since dipakai untuk titik mulainya (2019). For untuk lamanya, misalnya for seven years.",
  },
  {
    id: "a2-b3",
    level: 1,
    bagian: "b",
    benda: { jenis: "kalimat", teks: "This bag is _ than my old one." },
    tanya: "Isi yang kosong",
    pilihan: ["heavier", "heavy", "more heavy", "heaviest"],
    en: true,
    kenapa:
      "Ada than, berarti membandingkan dua barang. Heavy berubah jadi heavier.",
  },
  {
    id: "a2-b4",
    level: 1,
    bagian: "b",
    benda: { jenis: "kalimat", teks: "We _ dinner when the lights went out." },
    tanya: "Isi yang kosong",
    pilihan: ["were having", "are having", "have", "have had"],
    en: true,
    kenapa:
      "Makannya sedang berlangsung saat lampunya mati, dan itu sudah lewat, jadi were + -ing.",
  },
  {
    id: "a2-b5",
    level: 1,
    bagian: "b",
    benda: {
      jenis: "kalimat",
      teks: "You _ wear a uniform here. You can wear what you like.",
    },
    tanya: "Isi yang kosong",
    pilihan: ["don’t have to", "mustn’t", "have to", "aren’t"],
    en: true,
    kenapa:
      "Don’t have to artinya nggak wajib. Mustn’t artinya dilarang, padahal di sini bebas.",
  },
  {
    id: "a2-b6",
    level: 1,
    bagian: "b",
    benda: { jenis: "kalimat", teks: "If it rains tomorrow, we _ at home." },
    tanya: "Isi yang kosong",
    pilihan: ["will stay", "stayed", "staying", "have stayed"],
    en: true,
    kenapa:
      "Kemungkinan yang nyata di masa depan: if + rains, lalu will di bagian satunya.",
  },
  {
    id: "a2-b7",
    level: 1,
    bagian: "b",
    benda: {
      jenis: "kalimat",
      teks: "There isn’t _ milk in the fridge. Can you buy some?",
    },
    tanya: "Isi yang kosong",
    pilihan: ["much", "many", "a few", "a little"],
    en: true,
    kenapa:
      "Milk nggak bisa dihitung satu-satu, jadi pakai much. Many untuk yang bisa dihitung.",
  },
  {
    id: "a2-b8",
    level: 1,
    bagian: "b",
    benda: {
      jenis: "kalimat",
      teks: "I’m looking _ my keys. Have you seen them?",
    },
    tanya: "Isi yang kosong",
    pilihan: ["for", "at", "after", "up"],
    en: true,
    kenapa:
      "Look for artinya mencari. Look at cuma melihat, dan look after artinya menjaga.",
  },
  {
    id: "a2-b9",
    level: 1,
    bagian: "b",
    benda: { jenis: "kalimat", teks: "The man _ lives next door is a doctor." },
    tanya: "Isi yang kosong",
    pilihan: ["who", "which", "whose", "he"],
    en: true,
    kenapa:
      "Untuk menjelaskan orang, sambungannya who. Which dipakai untuk benda.",
  },
  // A2 membaca
  {
    id: "a2-r1",
    level: 1,
    bagian: "r",
    benda: {
      jenis: "papan",
      judul: "Paracetamol",
      teks: "Take one tablet twice a day, after meals.\nDo not take it for more than five days.",
    },
    tanya: "Sehari minum berapa tablet?",
    pilihan: ["Dua", "Satu", "Tiga", "Lima"],
    kenapa:
      "Twice a day artinya dua kali sehari. Sekali minum satu, jadi totalnya dua.",
  },
  {
    id: "a2-r2",
    level: 1,
    bagian: "r",
    benda: {
      jenis: "surat",
      dari: "Sarah",
      judul: "Quick favour",
      teks: "Hi! We’ve run out of printer paper, and I’m in a meeting all morning. Could you order some more by Friday? Thanks!",
    },
    tanya: "Sarah minta apa?",
    pilihan: [
      "Pesan kertas, paling lambat Jumat",
      "Pesan kertas, mulai hari Jumat",
      "Betulkan printer, paling lambat Jumat",
      "Betulkan printer, mulai hari Jumat",
    ],
    kenapa:
      "Run out of artinya kehabisan, dan yang habis kertasnya. By Friday artinya paling lambat Jumat.",
  },
  {
    id: "a2-r3",
    level: 1,
    bagian: "r",
    benda: {
      jenis: "artikel",
      judul: "Two nights in Malang",
      teks: "Our room was small but clean, and the staff were friendly. It was close to everything, and we slept well. But breakfast was cold both days, and there wasn’t much to choose from.",
    },
    tanya: "Apa yang bikin tamu ini kecewa?",
    pilihan: ["Sarapannya", "Kamarnya", "Stafnya", "Lokasinya"],
    kenapa:
      "Setelah But baru muncul keluhannya: sarapannya dingin dan pilihannya sedikit.",
  },
  {
    id: "a2-r4",
    level: 1,
    bagian: "r",
    benda: {
      jenis: "papan",
      judul: "Gym closed this week",
      teks: "We are putting in new machines. The pool is open as usual. Members can use the gym at our Dago branch for half price.",
    },
    tanya: "Kamu anggota dan mau nge-gym minggu ini. Bisanya gimana?",
    pilihan: [
      "Di cabang Dago, bayar separuh",
      "Di cabang Dago, gratis",
      "Di sini, seperti biasa",
      "Di sini, bayar separuh",
    ],
    kenapa:
      "Half price artinya separuh harga. Yang buka seperti biasa cuma kolam renangnya.",
  },
  {
    id: "a2-r5",
    level: 1,
    bagian: "r",
    benda: {
      jenis: "obrolan",
      nama: "Rio",
      teks: "I’m at the cinema, but there’s a long line for tickets! I’ll wait here. Can you buy some popcorn first? Then let’s meet by the entrance.",
    },
    tanya: "Kamu diminta ngapain dulu?",
    pilihan: [
      "Beli popcorn",
      "Antre tiket",
      "Tunggu di pintu masuk",
      "Cari tempat duduk",
    ],
    kenapa:
      "First artinya dulu. Yang antre tiket Rio, dan di pintu masuk (entrance) ketemunya nanti.",
  },
  {
    id: "a2-r6",
    level: 1,
    bagian: "r",
    benda: {
      jenis: "papan",
      judul: "Waiter wanted",
      teks: "Mornings only, Monday to Friday. We’re looking for someone who has worked in a café before.",
    },
    tanya: "Siapa yang cocok melamar?",
    pilihan: [
      "Pernah kerja di kafe, bisanya pagi",
      "Pernah kerja di kafe, bisanya malam",
      "Belum pernah kerja, bisanya pagi",
      "Belum pernah kerja, bisanya malam",
    ],
    kenapa:
      "Mornings only artinya cuma pagi, dan has worked before artinya sudah pernah kerja.",
  },
  {
    id: "a2-r7",
    level: 1,
    bagian: "r",
    benda: {
      jenis: "obrolan",
      nama: "Lia, lagi liburan",
      teks: "We got here on Monday. It was too hot to walk around for the first two days, so we stayed by the hotel pool. Today it’s cooler, and we’re finally visiting the old town!",
    },
    tanya: "Dua hari pertama Lia ngapain?",
    pilihan: [
      "Di kolam renang hotel",
      "Main di pantai",
      "Keliling kota tua",
      "Masih di perjalanan",
    ],
    kenapa:
      "Dua hari itu terlalu panas, “so we stayed by the hotel pool”. Ke kota tuanya baru hari ini.",
  },
  {
    id: "a2-r8",
    level: 1,
    bagian: "r",
    benda: {
      jenis: "papan",
      judul: "Sorry we missed you!",
      teks: "You weren’t at home, so we left your parcel in the garden, behind the big plant. If you can’t find it, call us before 6 p.m.",
    },
    tanya: "Paketmu sekarang di mana?",
    pilihan: ["Di halaman", "Di tetangga", "Di kantor kurir", "Di depan pintu"],
    kenapa:
      "Left your parcel in the garden artinya paketnya ditaruh di halaman, di belakang tanaman besar.",
  },
  // A2 mendengar
  {
    id: "a2-d1",
    level: 1,
    bagian: "d",
    benda: {
      jenis: "suara",
      ket: "Kamu jaga resepsionis hotel, ada telepon masuk",
      naskah: [
        "Hi, I’m in room four twelve. There’s a problem with the shower. The water is really cold, and I have a meeting in an hour. Could you send someone up?",
      ],
    },
    tanya: "Tamunya kenapa?",
    pilihan: [
      "Air mandinya dingin",
      "AC kamarnya mati",
      "Kamar sebelahnya berisik",
      "Kunci kamarnya hilang",
    ],
    kenapa:
      "Shower itu pancuran untuk mandi. Airnya “really cold”, padahal sebentar lagi dia rapat.",
  },
  {
    id: "a2-d2",
    level: 1,
    bagian: "d",
    benda: {
      jenis: "suara",
      ket: "Pengumuman di stasiun",
      naskah: [
        "Attention, please. The ten fifteen train to Surabaya will leave from platform two today, not platform four. Please go to platform two now. Thank you.",
      ],
    },
    tanya: "Kamu mau ke Surabaya. Harus ke peron berapa?",
    pilihan: ["Peron 2", "Peron 4", "Peron 10", "Peron 15"],
    kenapa:
      "Keretanya pindah: “from platform two today, not platform four”. Ten fifteen itu jam berangkatnya.",
  },
  {
    id: "a2-d3",
    level: 1,
    bagian: "d",
    benda: {
      jenis: "suara",
      ket: "Dua teman kerja ngobrol sore-sore",
      naskah: [
        "Do you want to go to the gym after work?",
        "I’d love to, but my sister’s coming for dinner, and I have to clean the house first. How about tomorrow?",
      ],
    },
    tanya: "Kenapa dia nggak bisa hari ini?",
    pilihan: [
      "Harus bersih-bersih rumah",
      "Harus lembur di kantor",
      "Harus jemput saudaranya",
      "Lagi nggak enak badan",
    ],
    kenapa:
      "Saudaranya mau datang makan malam, jadi “I have to clean the house first”.",
  },
  {
    id: "a2-d4",
    level: 1,
    bagian: "d",
    benda: {
      jenis: "suara",
      ket: "Prakiraan cuaca di radio",
      naskah: [
        "Good morning. It’s going to be sunny and warm all day today, so enjoy it! Tomorrow morning we’ll have heavy rain, but the afternoon will be dry.",
      ],
    },
    tanya: "Kapan hujannya?",
    pilihan: ["Besok pagi", "Besok sore", "Hari ini, pagi", "Hari ini, sore"],
    kenapa:
      "“Tomorrow morning we’ll have heavy rain.” Sorenya sudah kering lagi (dry).",
  },
  {
    id: "a2-d5",
    level: 1,
    bagian: "d",
    benda: {
      jenis: "suara",
      ket: "Pesan suara dari restoran",
      naskah: [
        "Hello, this is Bella Restaurant. You booked a table for four on Friday at seven. I’m sorry, but we’re closed this Friday. Can you come on Saturday at the same time? Please call us back.",
      ],
    },
    tanya: "Kenapa restorannya menelepon?",
    pilihan: [
      "Harinya perlu diganti",
      "Jamnya perlu diganti",
      "Jumlah orangnya perlu diganti",
      "Mejanya perlu dibayar dulu",
    ],
    kenapa:
      "Jumat ini mereka tutup (closed), jadi ditawari Sabtu. Jamnya tetap: at the same time.",
  },
  {
    id: "a2-d6",
    level: 1,
    bagian: "d",
    benda: {
      jenis: "suara",
      ket: "Di toko baju",
      naskah: [
        "Can I help you?",
        "Yes, please. I bought this shirt here yesterday. The size is fine, but I’d like a different colour. Do you have it in blue?",
        "Let me check.",
      ],
    },
    tanya: "Pembelinya mau apa?",
    pilihan: [
      "Warna yang lain",
      "Ukuran yang lebih besar",
      "Ukuran yang lebih kecil",
      "Uangnya kembali",
    ],
    kenapa:
      "Ukurannya sudah pas (the size is fine). Dia minta “a different colour”, yang biru.",
  },
  // B1 bahasa
  {
    id: "b1-b1",
    level: 2,
    bagian: "b",
    benda: { jenis: "kalimat", teks: "I’m not used to _ up this early." },
    tanya: "Isi yang kosong",
    pilihan: ["getting", "get", "got", "have got"],
    en: true,
    kenapa:
      "Be used to artinya terbiasa, dan kata kerja sesudahnya pakai -ing.",
  },
  {
    id: "b1-b2",
    level: 2,
    bagian: "b",
    benda: {
      jenis: "obrolan",
      nama: "Rekan kerja",
      teks: "Is the report ready?",
      balas: "Almost. It _ checked at the moment.",
    },
    tanya: "Lengkapi balasanmu",
    pilihan: ["is being", "has been", "was being", "will be"],
    en: true,
    kenapa:
      "At the moment artinya sekarang ini. Laporannya sedang diperiksa, jadi is being checked.",
  },
  {
    id: "b1-b3",
    level: 2,
    bagian: "b",
    benda: { jenis: "kalimat", teks: "If I _ you, I’d talk to her first." },
    tanya: "Isi yang kosong",
    pilihan: ["were", "am", "will be", "have been"],
    en: true,
    kenapa:
      "Ini cuma pengandaian, karena aku memang bukan kamu. Bentuknya if I were you.",
  },
  {
    id: "b1-b4",
    level: 2,
    bagian: "b",
    benda: { jenis: "kalimat", teks: "The taxi driver asked me where _ ." },
    tanya: "Isi yang kosong",
    pilihan: ["I lived", "did I live", "do I live", "I living"],
    en: true,
    kenapa:
      "Pertanyaan yang diceritakan ulang susunannya jadi kalimat biasa, tanpa do atau did.",
  },
  {
    id: "b1-b5",
    level: 2,
    bagian: "b",
    benda: {
      jenis: "kalimat",
      teks: "I’m tired. I’d rather _ at home tonight.",
    },
    tanya: "Isi yang kosong",
    pilihan: ["stay", "to stay", "staying", "stayed"],
    en: true,
    kenapa:
      "Would rather artinya lebih suka, dan kata kerja sesudahnya bentuk dasar tanpa to.",
  },
  {
    id: "b1-b6",
    level: 2,
    bagian: "b",
    benda: {
      jenis: "obrolan",
      nama: "Tamu di pesta",
      teks: "Maya is my best friend. We met at school.",
      balas: "Oh! So how long _ each other?",
    },
    tanya: "Lengkapi balasanmu",
    pilihan: [
      "have you known",
      "do you know",
      "are you knowing",
      "did you know",
    ],
    en: true,
    kenapa:
      "Kenalnya mulai dulu dan masih sampai sekarang, jadi pakai have + bentuk ketiga.",
  },
  {
    id: "b1-b7",
    level: 2,
    bagian: "b",
    benda: {
      jenis: "kalimat",
      teks: "She’s really good at _ people feel welcome.",
    },
    tanya: "Isi yang kosong",
    pilihan: ["making", "make", "to make", "made"],
    en: true,
    kenapa: "Setelah kata depan seperti at, kata kerjanya pakai -ing.",
  },
  {
    id: "b1-b8",
    level: 2,
    bagian: "b",
    benda: {
      jenis: "kalimat",
      teks: "The client is sick, so we have to _ the meeting until next week.",
    },
    tanya: "Isi yang kosong",
    pilihan: ["put off", "put on", "put up", "put out"],
    en: true,
    kenapa:
      "Put off artinya menunda. Put on artinya memakai, dan put out artinya memadamkan.",
  },
  {
    id: "b1-b9",
    level: 2,
    bagian: "b",
    benda: {
      jenis: "kalimat",
      teks: "The traffic was terrible. _ , we got there on time.",
    },
    tanya: "Isi yang kosong",
    pilihan: ["However", "Although", "Because", "Therefore"],
    en: true,
    kenapa:
      "Isinya berlawanan: macet, tapi tetap tepat waktu. Although nggak bisa berdiri sendiri begini.",
  },
  // B1 membaca
  {
    id: "b1-r1",
    level: 2,
    bagian: "r",
    benda: {
      jenis: "surat",
      dari: "Daniel, bagian HR",
      judul: "Your interview",
      teks: "Thank you for coming in on Tuesday. We were impressed by your experience, and everyone enjoyed talking to you. In the end, though, we’ve decided to go with someone who can start sooner. We’d like to keep your CV for future openings.",
    },
    tanya: "Kenapa kamu nggak diterima?",
    pilihan: [
      "Ada yang bisa mulai lebih cepat",
      "Ada yang lebih berpengalaman",
      "Ada yang minta gaji lebih kecil",
      "Ada yang rumahnya lebih dekat",
    ],
    kenapa:
      "Go with someone artinya memilih orang itu. Alasannya: “who can start sooner”.",
  },
  {
    id: "b1-r2",
    level: 2,
    bagian: "r",
    benda: {
      jenis: "papan",
      judul: "Open Mic Night, Saturday 7 p.m.",
      teks: "We can’t give refunds, and your ticket can’t be passed on to anyone else. If you can’t make it, let us know by Thursday and we’ll move you to next month’s show.",
    },
    tanya: "Kamu mendadak nggak bisa datang. Apa yang masih boleh?",
    pilihan: [
      "Ikut acara bulan depan",
      "Kasih tiketnya ke teman",
      "Minta uangnya kembali",
      "Jual tiketnya di pintu masuk",
    ],
    kenapa:
      "Can’t make it artinya nggak bisa datang. Tiketnya nggak boleh dioper (passed on), cuma bisa dipindah.",
  },
  {
    id: "b1-r3",
    level: 2,
    bagian: "r",
    benda: {
      jenis: "obrolan",
      nama: "Leo, teman serumah",
      teks: "I was going to fly back tonight, but the tickets were far too expensive. I’m taking the night train instead, so I’ll be home around three. I’ve lost my key, so could you leave yours under the plant?",
    },
    tanya: "Leo minta kamu apa?",
    pilihan: [
      "Taruh kunci di bawah tanaman",
      "Jemput dia di stasiun",
      "Tunggu sampai dia pulang",
      "Pesankan tiket kereta",
    ],
    kenapa:
      "Yours di sini artinya kuncimu. Kunci dia hilang, jadi dia mau pakai punyamu.",
  },
  {
    id: "b1-r4",
    level: 2,
    bagian: "r",
    benda: {
      jenis: "artikel",
      judul: "Evening English class",
      teks: "The teacher was patient, and with only six of us, I got to speak a lot every week. However, we hardly looked at grammar, and I still mix up my tenses. If you want to feel less shy, it’s great value. If you have an exam soon, look for something else.",
    },
    tanya: "Menurut penulis, kelas ini kurang cocok buat siapa?",
    pilihan: [
      "Yang sebentar lagi ujian",
      "Yang masih malu bicara",
      "Yang mau kelas kecil",
      "Yang butuh guru sabar",
    ],
    kenapa:
      "“If you have an exam soon, look for something else” artinya cari kelas lain saja.",
  },
  {
    id: "b1-r5",
    level: 2,
    bagian: "r",
    benda: {
      jenis: "surat",
      dari: "Bagian HR",
      judul: "Working from home",
      teks: "From 1 June, you can work from home two days a week. Please add the days you’d like to the shared calendar first. Your manager will then check them and let you know by email. Everyone still needs to be in the office on Mondays.",
    },
    tanya: "Apa yang harus dilakukan paling dulu?",
    pilihan: [
      "Tulis harinya di kalender",
      "Sepakati harinya dengan atasan",
      "Kirim email ke HR",
      "Datang ke kantor hari Senin",
    ],
    kenapa:
      "Kalendernya diisi dulu (first). Atasanmu baru memeriksanya sesudah itu (then).",
  },
  {
    id: "b1-r6",
    level: 2,
    bagian: "r",
    benda: {
      jenis: "artikel",
      judul: "My first year in Japan",
      teks: "I thought the language would be the hardest part. In fact, people were so patient that I learned quickly, and I soon made friends at work. What I wasn’t ready for was the rubbish. There were five different bins, each with its own day, and I got it wrong for months.",
    },
    tanya: "Apa yang paling lama bikin penulisnya kerepotan?",
    pilihan: [
      "Aturan buang sampahnya",
      "Bahasa sehari-harinya",
      "Cari teman di kantor",
      "Bangun pagi tiap hari",
    ],
    kenapa:
      "Rubbish artinya sampah. Soal itu dia salah terus: “I got it wrong for months.”",
  },
  {
    id: "b1-r7",
    level: 2,
    bagian: "r",
    benda: {
      jenis: "artikel",
      judul: "Free bread at six",
      teks: "A small bakery in Leeds gives away its unsold bread every evening. People call the owner generous, but she says she just hated throwing food away. Then something else happened. People who came for the free bread started coming back in the morning to buy cakes.",
    },
    tanya: "Kenapa awalnya roti itu dibagikan gratis?",
    pilihan: [
      "Pemiliknya nggak suka buang makanan",
      "Pemiliknya mau menarik pembeli baru",
      "Pemiliknya mau bantu orang susah",
      "Pemiliknya mau jualan kue saja",
    ],
    kenapa:
      "“She just hated throwing food away.” Pembeli baru datang belakangan, tanpa direncanakan.",
  },
  {
    id: "b1-r8",
    level: 2,
    bagian: "r",
    benda: {
      jenis: "papan",
      judul: "Returns",
      teks: "You can get your money back within 30 days if you have the receipt. Items bought in the sale can’t be exchanged or refunded, but we’ll give you a voucher for the same amount.",
    },
    tanya:
      "Kamu beli jaket diskon minggu lalu dan struknya masih ada. Apa yang bisa kamu dapat?",
    pilihan: [
      "Voucher belanja",
      "Uang kembali",
      "Jaket yang lain",
      "Potongan harga",
    ],
    kenapa:
      "Bought in the sale artinya dibeli saat diskon. Yang begitu cuma bisa jadi voucher senilai harganya.",
  },
  // B1 mendengar
  {
    id: "b1-d1",
    level: 2,
    bagian: "d",
    benda: {
      jenis: "suara",
      ket: "Teman cerita soal interview kerjanya",
      naskah: [
        "So I had the interview this morning. I was so nervous, because the advert said everything would be in English. But they only asked me to introduce myself in English, and that took about two minutes. The rest was all in Indonesian. They’re going to call me next week.",
      ],
    },
    tanya: "Interview-nya pakai bahasa apa?",
    pilihan: [
      "Hampir semuanya Indonesia",
      "Hampir semuanya Inggris",
      "Semuanya Indonesia",
      "Semuanya Inggris",
    ],
    kenapa:
      "Yang bahasa Inggris cuma perkenalan dua menit. Lalu dia bilang “The rest was all in Indonesian.”",
  },
  {
    id: "b1-d2",
    level: 2,
    bagian: "d",
    benda: {
      jenis: "suara",
      ket: "Kamu menelepon klinik gigi",
      naskah: [
        "Thank you for calling Smile Dental Clinic. If you’re in pain and need to see someone today, press one. If you’d like to change an appointment, please text us on this number. For prices and opening hours, visit our website. To speak to someone at the front desk, call back after two.",
      ],
    },
    tanya: "Kamu mau ganti jadwal. Harus apa?",
    pilihan: [
      "Kirim SMS ke nomor ini",
      "Tekan angka satu",
      "Buka website-nya",
      "Telepon lagi setelah jam dua",
    ],
    kenapa:
      "Text us artinya kirim SMS. Angka satu cuma untuk yang sakit gigi hari itu.",
  },
  {
    id: "b1-d3",
    level: 2,
    bagian: "d",
    benda: {
      jenis: "suara",
      ket: "Dua teman ngobrol soal liburan",
      naskah: [
        "Are you still going to Bali next week?",
        "I was going to, but my boss needs me for a project, so I’ve moved it to next month. Luckily, the hotel let me change the dates for free.",
        "What about the flight?",
        "That one I had to pay for again.",
      ],
    },
    tanya: "Apa yang harus dia bayar lagi?",
    pilihan: [
      "Tiket pesawatnya",
      "Kamar hotelnya",
      "Pesawat dan hotelnya",
      "Nggak ada yang dibayar lagi",
    ],
    kenapa:
      "Hotelnya bisa pindah tanggal gratis. Untuk pesawat, “That one I had to pay for again.”",
  },
  {
    id: "b1-d4",
    level: 2,
    bagian: "d",
    benda: {
      jenis: "suara",
      ket: "Pemandu wisata bicara di dalam bus",
      naskah: [
        "Welcome aboard, everyone. We’ll stop at the old market first, and you’ll have about an hour there. It’s a great place for gifts, but please don’t buy any fruit. We’re going straight to the museum afterwards, and they don’t allow food inside. Lunch is by the river at one.",
      ],
    },
    tanya: "Kenapa jangan beli buah di pasar?",
    pilihan: [
      "Nggak boleh dibawa ke museum",
      "Sudah termasuk di makan siang",
      "Gampang busuk di dalam bus",
      "Lebih murah di pinggir sungai",
    ],
    kenapa:
      "They don’t allow food inside: museumnya melarang makanan, dan dari pasar busnya langsung ke sana.",
  },
  {
    id: "b1-d5",
    level: 2,
    bagian: "d",
    benda: {
      jenis: "suara",
      ket: "Pesan suara dari rekan kerja",
      naskah: [
        "Hi, it’s Nina. I’ve just read your report, and it’s really clear. Well done. There’s just one thing. The photo on page three is from last year, and we don’t need it anyway. Could you take it out before we send it to the client on Thursday? The numbers are all fine.",
      ],
    },
    tanya: "Nina minta apa?",
    pilihan: [
      "Hapus foto di halaman tiga",
      "Ganti foto di halaman tiga",
      "Hapus angka di halaman tiga",
      "Ganti angka di halaman tiga",
    ],
    kenapa:
      "Take it out artinya hapus saja. Angkanya sudah benar (the numbers are all fine).",
  },
  {
    id: "b1-d6",
    level: 2,
    bagian: "d",
    benda: {
      jenis: "suara",
      ket: "Di ruang dokter",
      naskah: [
        "So, how long have you had this sore throat?",
        "About two weeks. It’s worse at night. I hardly sleep.",
        "Do you smoke?",
        "I stopped last year.",
        "Good. I don’t think you need antibiotics. I’ll give you something to help you sleep. Come back if it isn’t better by Monday.",
      ],
    },
    tanya: "Dokternya kasih apa?",
    pilihan: [
      "Obat biar bisa tidur",
      "Antibiotik",
      "Surat izin sakit",
      "Surat untuk rumah sakit",
    ],
    kenapa:
      "“Something to help you sleep” artinya obat supaya bisa tidur. Antibiotiknya malah nggak perlu.",
  },
  // B2 bahasa
  {
    id: "b2-b1",
    level: 3,
    bagian: "b",
    benda: {
      jenis: "obrolan",
      nama: "Dimas",
      teks: "You missed the meeting!",
      balas: "If I _ about it, I would have come.",
    },
    tanya: "Lengkapi balasanmu",
    pilihan: ["had known", "know", "knew", "would know"],
    en: true,
    kenapa:
      "Ini mengandaikan hal yang sudah lewat, jadi pakai had + bentuk ketiga.",
  },
  {
    id: "b2-b2",
    level: 3,
    bagian: "b",
    benda: { jenis: "kalimat", teks: "By next June, I _ here for ten years." },
    tanya: "Isi yang kosong",
    pilihan: [
      "will have worked",
      "will be work",
      "am working",
      "have been worked",
    ],
    en: true,
    kenapa:
      "By next June menghitung sampai satu titik di masa depan, jadi will have + bentuk ketiga.",
  },
  {
    id: "b2-b3",
    level: 3,
    bagian: "b",
    benda: {
      jenis: "obrolan",
      nama: "Klien",
      teks: "Can I have my money back?",
      balas: "_",
    },
    tanya: "Kamu harus menolak, tapi tetap halus. Yang paling pas?",
    pilihan: [
      "I’m afraid we can’t offer a refund.",
      "Refund is impossible for you, sir.",
      "You shouldn’t ask us for a refund.",
      "No, we don’t want to refund you.",
    ],
    en: true,
    kenapa:
      "“I’m afraid…” di sini bukan takut, tapi cara halus untuk membuka kabar yang kurang enak.",
  },
  {
    id: "b2-b4",
    level: 3,
    bagian: "b",
    benda: {
      jenis: "kalimat",
      teks: "I wish I _ more attention when I was at school.",
    },
    tanya: "Isi yang kosong",
    pilihan: ["had paid", "have paid", "would pay", "pay"],
    en: true,
    kenapa: "Menyesali yang sudah lewat: wish + had + bentuk ketiga.",
  },
  {
    id: "b2-b5",
    level: 3,
    bagian: "b",
    benda: {
      jenis: "kalimat",
      teks: "The invoice _ by now. I’ll check with Dina.",
    },
    tanya: "Isi yang kosong",
    pilihan: [
      "should have been paid",
      "should have paid",
      "should be paying",
      "should been paid",
    ],
    en: true,
    kenapa:
      "Invoice-nya dibayar orang, bukan membayar, jadi perlu been: should have been paid.",
  },
  {
    id: "b2-b6",
    level: 3,
    bagian: "b",
    benda: {
      jenis: "kalimat",
      teks: "He denied _ the file, but we all knew it was him.",
    },
    tanya: "Isi yang kosong",
    pilihan: ["deleting", "to delete", "delete", "that deleted"],
    en: true,
    kenapa: "Deny (menyangkal) selalu diikuti -ing, bukan to.",
  },
  {
    id: "b2-b7",
    level: 3,
    bagian: "b",
    benda: {
      jenis: "kalimat",
      teks: "The new rules will _ into effect in May.",
    },
    tanya: "Isi yang kosong",
    pilihan: ["come", "get", "make", "do"],
    en: true,
    kenapa:
      "Come into effect artinya mulai berlaku. Pasangan katanya memang sudah begitu.",
  },
  {
    id: "b2-b8",
    level: 3,
    bagian: "b",
    benda: {
      jenis: "kalimat",
      teks: "_ the heavy rain, the match went ahead.",
    },
    tanya: "Isi yang kosong",
    pilihan: ["Despite", "Although", "However", "Even"],
    en: true,
    kenapa:
      "Sesudahnya cuma kata benda (the heavy rain), jadi despite. Although butuh kalimat lengkap.",
  },
  {
    id: "b2-b9",
    level: 3,
    bagian: "b",
    benda: {
      jenis: "kalimat",
      teks: "She’s the last person I’d expect _ late.",
    },
    tanya: "Isi yang kosong",
    pilihan: ["to be", "being", "is", "that be"],
    en: true,
    kenapa:
      "Polanya expect someone to be. Artinya: dia orang yang paling nggak mungkin telat.",
  },
  // B2 membaca
  {
    id: "b2-r1",
    level: 3,
    bagian: "r",
    benda: {
      jenis: "obrolan",
      nama: "Maya, rekan kerja",
      teks: "I’m completely swamped today, and I’ve still got the audit to finish. Can we touch base tomorrow instead?",
    },
    tanya: "Maksud Maya apa?",
    pilihan: [
      "Lagi sibuk, minta ngobrolnya besok",
      "Lagi sibuk, minta dibantu sekarang",
      "Sudah beres, bisa ngobrol sekarang",
      "Sudah beres, minta libur besok",
    ],
    kenapa:
      "Swamped artinya kebanjiran kerjaan. Touch base artinya ngobrol sebentar, saling kasih kabar.",
  },
  {
    id: "b2-r2",
    level: 3,
    bagian: "r",
    benda: {
      jenis: "surat",
      dari: "Ben",
      judul: "Re: New office chairs",
      teks: "Thanks for putting this together. I see where you’re coming from, and I agree the old chairs have seen better days. That said, I’m not convinced the budget will stretch that far this quarter. Shall we revisit this in March?",
    },
    tanya: "Menurut Ben, gimana soal kursi itu?",
    pilihan: [
      "Perlu diganti, tapi dananya diragukan",
      "Perlu diganti, dan dananya sudah siap",
      "Masih bagus, jadi nggak usah diganti",
      "Masih bagus, tapi boleh kalau murah",
    ],
    kenapa:
      "Have seen better days artinya sudah usang. Not convinced the budget will stretch: dananya mungkin nggak cukup.",
  },
  {
    id: "b2-r3",
    level: 3,
    bagian: "r",
    benda: {
      jenis: "artikel",
      judul: "One bridge, more queues",
      teks: "The new bridge was meant to ease traffic in the city centre. Six months on, drivers say their journeys take longer than ever. Planners insist the bridge itself is not to blame and point to roadworks nearby, but few drivers seem willing to wait for the works to finish. Bus use in the area has risen by a fifth.",
    },
    tanya: "Kata perencananya, macet itu gara-gara apa?",
    pilihan: [
      "Perbaikan jalan di sekitarnya",
      "Jembatan yang terlalu sempit",
      "Bus yang makin banyak",
      "Pengemudi yang nggak sabaran",
    ],
    kenapa:
      "Roadworks artinya pekerjaan jalan. Menurut mereka, jembatannya sendiri “is not to blame”.",
  },
  {
    id: "b2-r4",
    level: 3,
    bagian: "r",
    benda: {
      jenis: "artikel",
      judul: "What we lost with the long meeting",
      teks: "Nobody misses the old two-hour meetings. Yet something was lost when we replaced them with a stream of short messages. Decisions are faster now, but ask people why a decision was made and you’ll often get a shrug. Speed has come at the cost of understanding.",
    },
    tanya: "Apa yang dikeluhkan penulisnya?",
    pilihan: [
      "Orang nggak tahu alasan keputusannya",
      "Orang jadi jarang ketemu langsung",
      "Pesannya kebanyakan dan ada yang terlewat",
      "Keputusannya terus berubah",
    ],
    kenapa:
      "Get a shrug: orangnya cuma mengangkat bahu, tanda nggak tahu. At the cost of artinya dengan mengorbankan.",
  },
  {
    id: "b2-r5",
    level: 3,
    bagian: "r",
    benda: {
      jenis: "artikel",
      judul: "Coffee machine, three stars",
      teks: "The manual claims you can set it up in five minutes. Perhaps you can, if you’ve done it a dozen times before. Once it’s running, though, I have to admit it’s hard to fault: quiet, quick and surprisingly cheap to use.",
    },
    tanya: "Apa pendapat penulisnya soal mesin ini?",
    pilihan: [
      "Ribet dipasang, enak dipakai",
      "Gampang dipasang, enak dipakai",
      "Ribet dipasang, berisik dipakai",
      "Gampang dipasang, berisik dipakai",
    ],
    kenapa:
      "Kalimat soal lima menit itu sindiran. Hard to fault artinya susah dicari kekurangannya.",
  },
  {
    id: "b2-r6",
    level: 3,
    bagian: "r",
    benda: {
      jenis: "artikel",
      judul: "Eight glasses a day?",
      teks: "For years, we were told to drink eight glasses of water a day. The advice is not so much wrong as incomplete. Much of the water we need comes from food, and the amount varies with the weather and how active we are. For most healthy adults, thirst is a reliable guide.",
    },
    tanya: "Apa kata penulis soal saran delapan gelas?",
    pilihan: [
      "Nggak salah-salah amat, tapi kurang lengkap",
      "Nggak salah-salah amat, tapi kebanyakan",
      "Salah, karena belum pernah diteliti",
      "Salah, karena bisa bikin sakit",
    ],
    kenapa:
      "Not so much wrong as incomplete artinya lebih tepat disebut kurang lengkap daripada salah.",
  },
  {
    id: "b2-r7",
    level: 3,
    bagian: "r",
    benda: {
      jenis: "surat",
      dari: "Bagian pembelian",
      judul: "Re: Revised quote",
      teks: "Thank you for your revised quote. While we appreciate the discount, the delivery date is still a sticking point for us. If you could bring it forward by two weeks, we’d be happy to go ahead at the price you’ve suggested.",
    },
    tanya: "Apa yang masih mengganjal buat mereka?",
    pilihan: [
      "Tanggal kirimnya",
      "Harganya",
      "Cara bayarnya",
      "Jumlah barangnya",
    ],
    kenapa:
      "Sticking point artinya hal yang masih mengganjal. Bring forward artinya memajukan tanggalnya.",
  },
  // B2 mendengar
  {
    id: "b2-d1",
    level: 3,
    bagian: "d",
    benda: {
      jenis: "suara",
      ket: "Pesan suara dari temanmu",
      naskah: [
        "Hey, sorry about last night. I know I said I’d ring you after dinner. I actually had the phone in my hand when something came up at work, and by the time I’d sorted it out it was gone midnight, so I figured you’d be asleep. Anyway, are you free tonight? I’ll make it up to you.",
      ],
    },
    tanya: "Kenapa dia nggak jadi menelepon?",
    pilihan: [
      "Mendadak ada urusan kerja",
      "Dia ketiduran",
      "HP-nya rusak",
      "Dia lupa janjinya",
    ],
    kenapa:
      "Something came up artinya mendadak ada urusan. Yang dia kira sudah tidur itu kamu.",
  },
  {
    id: "b2-d2",
    level: 3,
    bagian: "d",
    benda: {
      jenis: "suara",
      ket: "Atasanmu mengomentari presentasi",
      naskah: [
        "Thanks, that was a solid presentation. The story’s clear, and I like the ending. My only worry is that there’s an awful lot to take in. I could see people losing the thread around slide ten, so let’s cut half the charts and just keep the main numbers. We can always send the rest out afterwards.",
      ],
    },
    tanya: "Dia mau apa?",
    pilihan: [
      "Grafiknya dikurangi",
      "Ceritanya dipendekkan",
      "Penutupnya diubah",
      "Angka utamanya ditambah",
    ],
    kenapa:
      "A lot to take in artinya terlalu banyak yang harus dicerna, “so let’s cut half the charts”.",
  },
  {
    id: "b2-d3",
    level: 3,
    bagian: "d",
    benda: {
      jenis: "suara",
      ket: "Calon penyewa bicara dengan pemilik apartemen",
      naskah: [
        "It’s a lovely flat. Is the rent negotiable at all? I’d happily sign for two years.",
        "To be honest, the length doesn’t make much difference to me. What I don’t like is having it sit empty. If you could move in by the first, I’d be prepared to come down a little.",
        "And does that include the parking space?",
        "That’s extra, I’m afraid.",
      ],
    },
    tanya: "Gimana caranya supaya sewanya turun?",
    pilihan: [
      "Pindah paling lambat tanggal satu",
      "Ambil kontrak dua tahun",
      "Bayar setahun di depan",
      "Nggak pakai tempat parkir",
    ],
    kenapa:
      "Come down di sini artinya menurunkan harga, asal kamu masuk “by the first”. Lamanya kontrak nggak berpengaruh.",
  },
  {
    id: "b2-d4",
    level: 3,
    bagian: "d",
    benda: {
      jenis: "suara",
      ket: "Seorang pengusaha bicara di podcast",
      naskah: [
        "People often ask me whether they should quit their job to start a business. My honest answer is usually no, at least not yet. I kept mine for the first eighteen months. It was exhausting, but it meant I could turn down clients I didn’t feel right about. People who quit on day one rarely have that luxury.",
      ],
    },
    tanya: "Apa untungnya tetap bekerja, menurut dia?",
    pilihan: [
      "Bisa menolak klien yang kurang cocok",
      "Bisa kenal calon klien dari kantor",
      "Bisa menabung buat modal usaha",
      "Bisa belajar mengatur orang",
    ],
    kenapa:
      "Turn down artinya menolak. Karena gajinya masih ada, dia nggak terpaksa menerima semua klien.",
  },
  {
    id: "b2-d5",
    level: 3,
    bagian: "d",
    benda: {
      jenis: "suara",
      ket: "Pengumuman di bandara",
      naskah: [
        "This is an update for passengers on flight two one eight to Singapore. The aircraft has now landed, but it needs a routine check before we can start boarding. We expect that to take around forty minutes. If you have a connecting flight, please speak to a member of staff at gate nine rather than waiting here.",
      ],
    },
    tanya: "Kamu punya penerbangan lanjutan dari Singapura. Harus apa?",
    pilihan: [
      "Temui petugas di gerbang 9",
      "Naik pesawat dari gerbang 9",
      "Temui petugas di sini",
      "Tunggu pengumuman di sini",
    ],
    kenapa:
      "Connecting flight itu penerbangan lanjutan, dan rather than waiting here artinya jangan menunggu di sini.",
  },
  // C1 bahasa
  {
    id: "c1-b1",
    level: 4,
    bagian: "b",
    benda: {
      jenis: "kalimat",
      teks: "Hardly _ I left the office when it started to rain.",
    },
    tanya: "Isi yang kosong",
    pilihan: ["had", "did", "was", "have"],
    en: true,
    kenapa: "Kalau hardly ada di depan, susunannya dibalik: Hardly had I left.",
  },
  {
    id: "c1-b2",
    level: 4,
    bagian: "b",
    benda: {
      jenis: "kalimat",
      teks: "The plan looks good on paper, but it won’t _ up to scrutiny.",
    },
    tanya: "Isi yang kosong",
    pilihan: ["stand", "keep", "make", "bring"],
    en: true,
    kenapa: "Stand up to scrutiny artinya tetap kuat walau diperiksa teliti.",
  },
  {
    id: "c1-b3",
    level: 4,
    bagian: "b",
    benda: {
      jenis: "kalimat",
      teks: "Not only _ late, but he also forgot the contract.",
    },
    tanya: "Isi yang kosong",
    pilihan: ["was he", "he was", "he did", "did he"],
    en: true,
    kenapa:
      "Not only di awal kalimat membalik susunannya: was he, bukan he was.",
  },
  {
    id: "c1-b4",
    level: 4,
    bagian: "b",
    benda: {
      jenis: "kalimat",
      teks: "_ it not been for your help, we would have missed the deadline.",
    },
    tanya: "Isi yang kosong",
    pilihan: ["Had", "If", "Were", "Should"],
    en: true,
    kenapa:
      "Ini bentuk lain dari if it had not been for. If-nya hilang, lalu had pindah ke depan.",
  },
  {
    id: "c1-b5",
    level: 4,
    bagian: "b",
    benda: {
      jenis: "kalimat",
      teks: "The talks broke down because neither side was willing to _ ground.",
    },
    tanya: "Isi yang kosong",
    pilihan: ["give", "pass", "hand", "leave"],
    en: true,
    kenapa:
      "Give ground artinya mengalah sedikit. Karena nggak ada yang mau, pembicaraannya buntu.",
  },
  {
    id: "c1-b6",
    level: 4,
    bagian: "b",
    benda: {
      jenis: "kalimat",
      teks: "She was, _ , the best manager I’ve ever had.",
    },
    tanya: "Isi yang kosong",
    pilihan: ["by far", "so far as", "as far", "far from"],
    en: true,
    kenapa:
      "By far menguatkan yang paling: jauh di atas yang lain. Far from artinya malah sama sekali bukan.",
  },
  // C1 membaca
  {
    id: "c1-r1",
    level: 4,
    bagian: "r",
    benda: {
      jenis: "artikel",
      judul: "Questions over summer travel",
      teks: "Asked whether passengers should expect more cancellations, the minister conceded that the summer would be “challenging”. She acknowledged that there were too few staff, but stopped short of calling the situation a crisis, preferring to speak of “growing pains”.",
    },
    tanya: "Apa sikap menterinya?",
    pilihan: [
      "Mengakui stafnya kurang, tapi menolak kata krisis",
      "Mengakui ini krisis, tapi menolak bilang sebabnya",
      "Mengakui ada pembatalan, tapi menyalahkan cuaca",
      "Mengakui ada keluhan, tapi menganggapnya sepele",
    ],
    kenapa:
      "Conceded artinya mengakui. Stop short of artinya hampir melakukan sesuatu, lalu berhenti sebelum itu.",
  },
  {
    id: "c1-r2",
    level: 4,
    bagian: "r",
    benda: {
      jenis: "surat",
      dari: "Seorang investor",
      judul: "Third quarter",
      teks: "I’ve now been through the figures twice, and they speak for themselves. I appreciate the effort that has gone into the new store, and I don’t doubt the team’s commitment. Even so, I’d be hard pressed to call this quarter a success.",
    },
    tanya: "Menurut dia, kuartal ini bagaimana?",
    pilihan: [
      "Mengecewakan",
      "Sulit dinilai",
      "Lumayan, walau berat",
      "Melebihi perkiraan",
    ],
    kenapa:
      "Hard pressed to artinya susah untuk. Jadi dia susah menyebut kuartal ini berhasil.",
  },
  {
    id: "c1-r3",
    level: 4,
    bagian: "r",
    benda: {
      jenis: "artikel",
      judul: "Book review",
      teks: "For all its clever twists, the novel never quite earns its ending. The first two hundred pages are a delight, full of characters one would happily follow anywhere. Then, as though a deadline were looming, every loose end is tied up in a single breathless chapter.",
    },
    tanya: "Apa kritik penulisnya?",
    pilihan: [
      "Penutupnya terburu-buru",
      "Awalnya bertele-tele",
      "Tokohnya susah disukai",
      "Kejutannya gampang ditebak",
    ],
    kenapa:
      "As though a deadline were looming: seperti dikejar tenggat, semuanya dibereskan dalam satu bab.",
  },
  {
    id: "c1-r4",
    level: 4,
    bagian: "r",
    benda: {
      jenis: "artikel",
      judul: "Don’t blame the phone",
      teks: "It has become fashionable to blame technology for our short attention spans. The charge is not without merit, but it lets us off the hook rather too easily. We were reaching for distractions long before there were screens to supply them. The phone merely made it effortless.",
    },
    tanya: "Apa pendapat penulisnya?",
    pilihan: [
      "Kita sudah susah fokus sebelum ada HP",
      "HP merusak fokus yang dulu kita punya",
      "Kita bisa fokus lagi kalau HP disimpan",
      "Pembuat HP harus ikut tanggung jawab",
    ],
    kenapa:
      "“Long before there were screens”: dari dulu kita memang cari pengalih perhatian. HP cuma membuatnya gampang.",
  },
  {
    id: "c1-r5",
    level: 4,
    bagian: "r",
    benda: {
      jenis: "surat",
      dari: "Mantan atasan",
      judul: "Reference for Mr Hale",
      teks: "Mr Hale was punctual throughout his time with us and always polite to visitors. You also asked about the quality of his work. On that point, I can only say that he was never once late in handing it in. I understand he is looking for more responsibility, and I wish him luck.",
    },
    tanya: "Apa yang sebenarnya mau disampaikan penulis surat ini?",
    pilihan: [
      "Hasil kerja Mr Hale biasa saja",
      "Mr Hale susah diajak kerja sama",
      "Mr Hale sudah siap memimpin",
      "Kantornya rugi kehilangan Mr Hale",
    ],
    kenapa:
      "Ditanya soal mutu kerjanya, penulis cuma menjawab “never once late”. Menghindar begitu sudah jadi jawabannya.",
  },
  {
    id: "c1-r6",
    level: 4,
    bagian: "r",
    benda: {
      jenis: "artikel",
      judul: "A success on paper",
      teks: "The scheme has been hailed as a success, and on paper it is: applications have doubled. What the figures omit is that two thirds of those who apply never hear back. A programme that raises hopes it has no means of meeting is, arguably, worse than none at all.",
    },
    tanya: "Apa kritik penulisnya?",
    pilihan: [
      "Banyak pelamar yang nggak dijawab",
      "Angka pelamarnya dilebih-lebihkan",
      "Biayanya nggak sebanding hasilnya",
      "Syaratnya terlalu rumit",
    ],
    kenapa:
      "Omit artinya nggak menyebutkan. Yang disembunyikan angka itu: dua pertiga pelamar nggak pernah dibalas.",
  },
  // C1 mendengar
  {
    id: "c1-d1",
    level: 4,
    bagian: "d",
    benda: {
      jenis: "suara",
      ket: "Rekan kerja bicara di rapat",
      naskah: [
        "Look, I’m all for tightening our belts. We can’t keep spending the way we did last year, and nobody in this room is pretending otherwise. What doesn’t sit well with me is the timing. Letting people go a fortnight before the holidays might save us a month’s wages, but it’ll cost us the goodwill of everyone who stays. If it has to be done, at least let it wait until January.",
      ],
    },
    tanya: "Apa yang bikin dia keberatan?",
    pilihan: [
      "Waktu PHK-nya",
      "Cara PHK-nya diumumkan",
      "Jumlah orang yang di-PHK",
      "Pesangon yang disiapkan",
    ],
    kenapa:
      "I’m all for artinya dia setuju berhemat. Yang nggak “sit well” buat dia: PHK dua minggu sebelum liburan.",
  },
  {
    id: "c1-d2",
    level: 4,
    bagian: "d",
    benda: {
      jenis: "suara",
      ket: "Temanmu cerita soal usulannya ke bos",
      naskah: [
        "So I finally asked her about the budget. She was lovely about it, as always. She said it was a fascinating idea, and that she’d give it some proper thought once things calm down. Now, I’ve worked for her for six years, and things have never once calmed down. So I’ve already started on plan B.",
      ],
    },
    tanya: "Menurut dia, bosnya bakal gimana?",
    pilihan: [
      "Nggak akan pernah memikirkan usulannya",
      "Memikirkan usulannya kalau sudah senggang",
      "Menyetujui usulannya dengan syarat",
      "Meneruskan usulannya ke atasannya",
    ],
    kenapa:
      "Bosnya menunggu keadaan tenang, padahal enam tahun nggak pernah tenang. Itu cara halus bilang nggak.",
  },
  {
    id: "c1-d3",
    level: 4,
    bagian: "d",
    benda: {
      jenis: "suara",
      ket: "Potongan kuliah umum",
      naskah: [
        "We tend to think of memory as a kind of recording, something we simply play back. The evidence points the other way. Each time we recall an event, we rebuild it, and in doing so we quietly alter it. Which means that the stories we tell most often, the ones we’d swear by, may well be the least accurate of all.",
      ],
    },
    tanya: "Menurut pembicara, ingatan mana yang paling mungkin meleset?",
    pilihan: [
      "Yang paling sering diceritakan",
      "Yang terjadi waktu masih kecil",
      "Yang bikin kita ketakutan",
      "Yang cuma dialami sendirian",
    ],
    kenapa:
      "Tiap kali diingat, ceritanya berubah sedikit. Jadi yang paling sering diceritakan paling banyak berubah.",
  },
  {
    id: "c1-d4",
    level: 4,
    bagian: "d",
    benda: {
      jenis: "suara",
      ket: "Dua teman membahas keputusan kantor",
      naskah: [
        "So you’re not going to appeal?",
        "What would be the point? I’d end up back in the same team, with the very people who wanted me out.",
        "So it’s not that you think you’d lose.",
        "Oh, I’d probably win. That’s rather the problem.",
      ],
    },
    tanya: "Kenapa dia nggak mau mengajukan banding?",
    pilihan: [
      "Nggak mau balik ke tim itu",
      "Nggak punya cukup bukti",
      "Nggak mau keluar uang lagi",
      "Nggak enak sama atasannya",
    ],
    kenapa:
      "Kalau menang, dia malah harus kerja lagi dengan orang yang ingin dia pergi. Itu masalahnya.",
  },
];
