# Ucapkan

Bagian baru di Pelafalan: ucapkan satu kata, lalu gambar yang muncul mengikuti
kata yang terdengar. Diputuskan 30 Desember 2026. **Untuk sementara hanya
tampil untuk admin**, alasannya di "Yang belum terbukti".

Mock: https://claude.ai/artifact/6ReMPob3PbK7isewKVRSmG

Sumber ditandai **F** (penelitian yang dibaca langsung), **A** (hanya
abstraknya), dan **P** (halaman produk yang dibuka). Yang tanpa tanda adalah
hasil uji sendiri atau pertimbangan sendiri.

## Keputusan

| Hal               | Keputusan                                                               |
| ----------------- | ----------------------------------------------------------------------- |
| Bunyi             | Tiga: i pendek dan panjang, s dan sh, a lebar dan a pendek              |
| Pasangan          | 4 per bunyi, 23 kata, semuanya punya gambar                             |
| Satu latihan      | Satu bunyi, 3 pasang acak, kedua katanya diucapkan: 6 kata              |
| Yang diucapkan    | Satu kata, tidak di dalam kalimat                                       |
| Sebelum mulai     | Dengar kedua kata pertama dan lihat bentuk mulutnya                     |
| Jawaban server    | Kata yang diminta, pasangannya, atau "tidak jelas"                      |
| Ketukar           | Gambar kata yang terdengar, artinya, dan cara mulut untuk kedua kata    |
| Tidak jelas       | Tidak dihitung salah, bisa diulang atau dilewati                        |
| Tidak setuju      | "Menurutku sudah benar", lalu lanjut                                    |
| Tiga kali meleset | "Lanjut" jadi tombol utama, "Coba lagi" tetap ada                       |
| Akhir             | Daftar kata dengan keterangannya, tanpa skor. Yang ketukar bisa diulang |
| Data              | Rekaman dihapus setelah dicek, hasilnya tidak disimpan di mana pun      |

Yang berubah dari mock pertama: v dan f dibuang karena belum cukup andal, i
pendek dan panjang ditambah pasangan lain, dan "sheet" tidak dipakai. Dengan
i pendek, "sheet" terdengar seperti kata kasar.

## Bunyi mana dulu

| Bunyi             | Seberapa sering jadi beda arti | Seberapa sering tertukar oleh orang Indonesia |
| ----------------- | ------------------------------ | --------------------------------------------- |
| i pendek, panjang | 95                             | sekitar 50%                                   |
| a lebar, pendek   | 68                             | 34 sampai 43% (`cut` dibaca panjang)          |
| s, sh (di awal)   | 53                             | 27% (`machine`)                               |

- Kolom kedua adalah "functional load" dari Catford: makin tinggi, makin banyak
  kata yang hanya dibedakan bunyi itu (**F**,
  [Grant 2014](https://press.umich.edu/pdf/9780472035168-myth1.pdf)). t dan th
  hanya 18, v dan f 23.
- Kolom ketiga dari penutur Jawa dan Sunda (**F**,
  [Perwitasari 2019](https://hdl.handle.net/1887/68575)) dan mahasiswa Indonesia
  (**F**, [Angkarini 2023](https://files.eric.ed.gov/fulltext/EJ1396279.pdf)).
- Urutannya di aplikasi: i, sh, a. s dan sh di depan a karena paling andal
  dicek pada penutur Indonesia.

## Seberapa andal pengeceknya

Layanan `stt` milik sendiri (Whisper `small`) diberi rekaman dan dua kata tanpa
tahu mana yang diminta, lalu menjawab kata mana yang lebih cocok. Kalau bedanya
tipis, atau keduanya tidak cocok, jawabannya "tidak jelas".

Rekaman satu kata dari penutur asli (164 rekaman, Wiktionary dan Google Speech
Commands):

| Bunyi             | Benar     | Tidak jelas | Salah |
| ----------------- | --------- | ----------- | ----- |
| i pendek, panjang | 46 / 47   | 1           | 0     |
| s, sh             | 38 / 38   | 0           | 0     |
| a lebar, pendek   | 37 / 39   | 1           | 1     |
| **Semua**         | 121 / 124 | 2           | 1     |

- Kata yang dipakai aplikasi sendiri: 42 dari 42. Hanya `shock` yang tidak
  punya rekaman orang.
- Kata lain yang tidak ada hubungannya: 281 dari 290 dijawab "tidak jelas".
- Hening, bising, dan gumaman: dijawab "tidak ada suara".
- Waktu di server lokal dengan 2 CPU: sekitar 1,3 detik, paling lama 1,4.
- Dari browser sampai pengeceknya, dengan rekaman orang sebagai mikrofon (30
  putaran): kata yang diminta dijawab pas, pasangannya dijawab ketukar, dan kata
  lain hampir selalu "tidak jelas". Jawabannya datang 1 sampai 2 detik setelah
  Selesai ditekan. Yang meleset: `cat` diterima sebagai `hat`, jadi huruf lain di
  kata itu tidak selalu ikut dicek.
- Yang tidak dipakai: v dan f (20 dari 21), e dan a lebar (24 dari 27).

Rekaman penutur Indonesia hanya ada dalam bentuk kalimat, di Speech Accent
Archive (102 pembaca, 14 dari Indonesia dan sekitarnya, 8 di antaranya
Indonesia). Katanya dipotong dari kalimat, jadi lebih susah daripada satu kata
yang diucapkan sendiri. Angka 1,00 berarti selalu bisa dibedakan, 0,50 menebak:

| Pasangan    | Angka | Dipakai                                       |
| ----------- | ----- | --------------------------------------------- |
| she, see    | 0,98  | ya, cocok dengan penilai di 7 sampai 8 dari 8 |
| bags, bugs  | 0,87  | ya                                            |
| six, seeks  | 0,76  | ya                                            |
| will, wheel | 0,65  | ya, tetapi datanya hanya 4 orang              |
| thick, tick | 0,83  | tidak                                         |
| three, tree | 0,78  | tidak                                         |
| peas, peace | 0,76  | tidak                                         |
| five, fife  | 0,70  | tidak                                         |
| bags, begs  | 0,66  | tidak                                         |

Pengecek condong ke kata yang lebih umum. Karena itu kedua kata di satu pasangan
selalu diminta: kalau bunyinya sama saja, salah satunya pasti ketahuan.

## Umpan balik

- Latihan dengan pengenal suara membantu (g = 0,69), dan lebih membantu kalau
  umpan baliknya menunjukkan apa yang salah (0,86) daripada hanya benar atau
  salah (0,50) (**F**,
  [Ngo, Chen, dan Lai 2024](https://doi.org/10.1017/S0958344023000113)). Karena
  itu yang ditampilkan kata yang terdengar dan cara mulutnya.
- Umpan balik yang tepat 66% sama bermanfaatnya dengan yang tepat 100%, tetapi
  yang tepat 33% merugikan (**F**,
  [Silpachai dkk. 2024](https://hdl.handle.net/10125/73582)).
- Contoh diputar lagi setelah beberapa kali gagal, dan percobaannya dibatasi
  (**F**,
  [Tejedor-García dkk. 2020](https://www.infor.uva.es/~cesargf/papers/tejedor20.pdf)).
  Di sini tidak dibatasi, hanya "Lanjut" yang jadi tombol utama.
- ELSA, BoldVoice, dan latihan pengucapan Google memberi skor atau warna per
  bunyi (**P**). Pengecek ini tidak bisa menilai sehalus itu, jadi tidak ada skor.
- Whisper kadang mengarang teks dari hening (**A**, Barański dkk. 2025). Karena
  itu suara dicek dulu sebelum dibandingkan.

## Yang belum terbukti

Satu kata yang diucapkan **orang Indonesia** belum pernah diuji: tidak ada
rekamannya yang boleh dipakai. Karena itu bagian ini hanya tampil untuk admin.

Yang perlu dicoba pemilik, dengan 5 sampai 10 orang dan HP sendiri:

1. Tiap orang menyelesaikan ketiga bunyi (18 kata) di tempat yang sepi.
2. Untuk tiap kata, catat yang didengar telinga manusia dan yang dijawab
   aplikasi.
3. Buka untuk pelajar kalau keduanya sama di 9 dari 10 kata, dan ucapan yang
   sudah benar jarang disebut ketukar (paling banyak 1 dari 20).

Cara membukanya: hapus saringan `ucapkan` di `PronPage.tsx` dan
`@AdminOnly(true)` di `POST /stt/compare` (BE), lalu ubah tes "belum tampil
untuk pelajar".

## Tugas

1. BE: `POST /stt/compare` dan `/api/compare` di layanan `stt`. Selesai.
2. FE: kata, gambar, dan layanan. Selesai.
3. FE: pembuka, "Dengar dulu bedanya", latihan, dan hasil. Selesai.
4. FE: unit test dan E2E (hanya admin, mikrofon ditolak, tidak jelas, tidak ada
   suara, keyboard). Selesai.
5. Pemilik: percobaan di atas. Belum.

Urutan rilis: BE dan image `stt` dulu, lalu FE.
