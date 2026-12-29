# Simulasi

Latihan tes utuh: TOEFL ITP, lalu TOEIC, IELTS, dan TOEFL iBT, 3 set per tes.
Keempat tes sudah tampil.
Rencana dan keputusan lengkapnya di
`docs/simulasi-tes/RENCANA.md`, tampilannya di `docs/simulasi-tes/mock/`.

## Lingkup

- `lib/simulasi/`
- `stores/useSimulasiStore.ts`: ujian yang sedang berjalan
- `stores/useHasilSimulasiStore.ts`: hasil dan tujuan (progress key `simulasi`);
  bentuk dan penggabungannya di `lib/simulasi/data.ts`
- `stores/usePenilaianStore.ts` dan `services/simulasi.service.ts`: penilaian
  AI Writing dan Speaking (IELTS dan TOEFL iBT)
- `const/simulasi-tujuan.constant.ts`, `const/kontak.constant.ts` (nomor
  WhatsApp admin; selama kosong tombolnya tidak tampil)
- `components/features/simulasi/`: akarnya `Simulasi.tsx` (halaman depan,
  tujuan, set, hasil, pembahasan); layar saat ujian di `UjianItp.tsx`,
  `UjianToeic.tsx`, `UjianIelts.tsx`, dan `UjianIbt.tsx`, keadaannya di
  `useUjian.ts`
- `app/(main)/simulasi/`: menunya di aplikasi (`SimulasiPage.tsx`), dipasang di
  `layout.tsx`; `[tes]/page.tsx` hanya menolak alamat yang tidak ada
- `app/dev/simulasi/` dan `components/dev/SimulasiContoh.tsx`: set contoh,
  hanya di development; hasilnya hanya di perangkat. `?tes=toeic` menampilkan
  TOEIC di samping ITP, `?tes=ielts` ketiganya, `?tes=ibt` keempatnya. Di iBT
  `&jalur=mudah` atau `&jalur=sulit` memaksa jalur modul 2 dengan mengganti
  jawaban modul 1 saat ditutup (`paksa-jalur.ts`). Penilai AI-nya tiruan
  (`penilai-tiruan.ts`): `&ai=habis`, `&ai=gagal`, atau `&ai=lama`. `&band=1`
  menampilkan band Writing dan Speaking
- `public/simulasi/<id set>/`: audio

## Aturan dan keputusan

- Skor ITP memakai tabel resmi ETS (`skor-itp.ts`) dan selalu ditampilkan
  sebagai perkiraan berbentuk rentang. Structure 39–40 benar tidak ada di
  tabel resmi, jadi dipakai 68.
- Setiap set harus lulus `periksaSetItp`, dan semua set sekaligus harus lulus
  `soalKembarItp`, sebelum rilis.
- Soal bacaan yang menyebut nomor baris wajib punya `tanyaHp`, karena baris di
  HP berubah.
- Mesin `components/features/tests/` tidak dipakai di sini.

- Dipakai semua tes: `ujian.ts`, `jadwal.ts`, `nilai.ts`, `periksa.ts`,
  `salah.ts`, `data.ts`, dan `hasil.ts`. Yang khusus satu tes berakhiran `-itp`,
  `-toeic`, `-ielts`, atau `-ibt`.
- Mesin ujian (`ujian.ts`, `jadwal*.ts`, `nilai*.ts`) hanya fungsi murni;
  waktu sekarang selalu diberikan sebagai argumen (milidetik).
- Ujian yang berjalan ikut token (progress key `simulasi_ujian`), satu per
  token, jadi bisa dilanjutkan di perangkat lain; waktunya tetap berjalan.
  Salinannya di perangkat menjaga jawaban saat internet putus. Yang disimpan
  waktu selesainya, bukan sisa detik. `terlihat` tidak dikirim tiap detik.
- Dua perangkat sekaligus (`mergeUjian` di `progress-merge.helper.ts`): ujian
  yang dibuat terakhir (`dibuat`) menang; ujian yang sama digabung per soal;
  yang selesai atau dibuang meninggalkan `{ dibuat, dihapus }`, supaya tidak
  muncul lagi dari perangkat lain. Sebelum hasil dicatat, jawaban terbaru
  diambil dulu (paling lama 3 detik). Rekaman Speaking tidak ikut pindah.
- Lama audio ada di peta terpisah (`LamaAudio`), bukan di file soal. Tiap set
  harus lulus `periksaAudioItp` setelah audionya dibuat.
- Set baru didaftarkan di `SET_ITP` (`daftar-set.ts`); ujian dari set yang tidak
  terdaftar dibuang.
- `contoh/` hanya untuk tes, bukan soal rilis. ITP: dua set kecil berwaktu pendek dan
  satu berukuran asli. Audionya sama (`public/simulasi/contoh-itp-2` dan `-3`
  adalah symlink).

### TOEIC

- Bentuk setnya di `toeic.types.ts`, disusun per part (`part1` sampai `part7`)
  dengan nomor soal 1–200. Tiap set harus lulus `periksaSetToeic` dan
  `periksaAudioToeic`, dan semua set sekaligus `soalKembarToeic`.
- Didaftarkan di `SET_TOEIC`. Selama kosong, TOEIC tidak tampil. Tes sebuah
  ujian diketahui dari id setnya (`tesSet`), tidak disimpan.
- Teks bacaan dan grafik ditulis sebagai `Blok[]` (judul, paragraf, isian,
  daftar, tabel, pesan), bukan gambar.
- Jeda Listening tetap: 5 detik di Part 1–2, 8 di Part 3–4, 12 setelah soal
  berjenis "Grafik". Lama bagiannya mengikuti audio, jadi `mulaiBagian` butuh
  jadwalnya. Set rilis harus 43–47 menit; di luar itu jadwalnya tidak dibuat.
- Jenis soal di hasil: Part 1–5 dari `jenis`, Part 6–7 dari bentuk soalnya
  (`soal-toeic.ts`).
- Tabel skor buatan sendiri (`skor-toeic.ts`), sama untuk kedua bagian. Karena
  itu "Paling cepat naik lewat" memakai salah terbanyak (`saranToeic`), bukan
  tabel skor seperti di ITP.
- Tanda "Mark for review" hanya ada selama ujian (`tandai`), tidak ikut
  disimpan di hasil.
- Jawaban Part 5 yang salah masuk Buku kesalahanku (`salah-toeic.ts`).
- Set contoh memakai `waktu`, jadi lama Listening-nya tidak diperiksa. Audionya
  meminjam milik `contoh-itp` lewat symlink; hanya `foto-1.png` yang baru.

### TOEIC di luar ujian

- Halaman yang sama dengan ITP. Yang berbeda antar tes (nama, isi bagian, aturan,
  daftar tujuan, batas skor) ada di `INFO_TES` (`tes.ts`); tes baru ditambahkan
  di sana dan di `SEMUA_TES`. Tes tanpa set tidak punya kartu.
- Target harus kelipatan 5. Di mode per bagian patokannya setengah target,
  dibulatkan ke kelipatan 5 (605 → 305).
- Hasil: target di dalam rentang disebut "ada di dalam rentang ini", bukan
  "tinggal sedikit lagi" seperti ITP, karena rentangnya lebar. Saran selalu
  tampil, juga tanpa target, kecuali semua jawaban benar.
- Bahan pembahasan: `soalBahasToeic` (`bahas-toeic.ts`) dan `BahanToeic.tsx`.
  Potongan yang juga dipakai ITP: `BahanBahas.tsx` dan `DengarkanLagi.tsx`.

### IELTS (logika)

- Bentuk setnya di `ielts.types.ts`: `listening` dipakai kedua versi,
  `readingAcademic` dan `readingUmum` dibuat dua. Susunannya part → kelompok →
  soal, nomor 1–40 di tiap bagian. Tiap set harus lulus `periksaSetIelts` dan
  `periksaAudioIelts`, dan semua set sekaligus `soalKembarIelts`.
- Didaftarkan di `SET_IELTS`.
- Versi (`academic` atau `umum`) wajib di `buatUjian`, dan tersimpan di ujian,
  hasil, dan tujuan. `hasilTerakhir` butuh versinya. `ulangan` menganggap
  Listening sama di kedua versi (`PER_VERSI` di `hasil.ts`: bagian yang berbeda).
- Jawaban IELTS berupa indeks pilihan atau ketikan (`IsiJawaban`); ITP dan TOEIC
  tetap 0–3 (`JawabanPilihan`). Ketikan dibatasi 100 huruf dan dibersihkan saat
  disimpan maupun dibaca. Mengosongkan jawaban menghapusnya.
- Penilai ketik di `ketik.ts`. Kalau ragu, salah: yang diterima hanya daftar
  `jawaban` soalnya. Perintah batas kata dibuat dari `batas`
  (`perintahKelompok`), jangan ditulis di `perintah`.
- Kunci isian = jawaban pertama; harus tertulis di sumbernya dan di `bukti`.
- Jenis soal di hasil dibaca dari bentuknya (`soalDinilai`), tidak ditulis di
  set.
- Listening: semua soal terbuka selama bagian berjalan, jadi `jendela` di
  jadwalnya selalu penuh. Selesai lebih cepat hanya setelah `bolehSelesai`
  (audio terakhir). Layar memakai `tahapIelts`: memutar, membaca, atau memeriksa.
- Sorotan (`sorotan.ts`) disimpan di `CatatanBagian.sorotan` per teks, sebagai
  rentang di `teksPolos`; `letakPotongan` untuk menggambarnya. Tidak ikut ke
  hasil.
- Denah ditulis sebagai data (`Denah`) dengan tiga bentuk: kotak, bulat, dan
  jalan. Digambar `DenahIelts.tsx`.
- Band dari patokan resmi (`skor-ielts.ts`). Di luar patokan memakai garis lurus
  ke 1 dan 9, pilihan sendiri. Skor total null
  selama band Writing atau Speaking belum ada.
- Set contoh: `contoh-ielts` dan `contoh-ielts-3` (kecil, semua bentuk soal di
  kedua versi) dan `contoh-ielts-2` (40 soal, waktu asli). Audionya tautan ke `contoh-itp`, jadi
  tidak sama dengan naskahnya.

### IELTS Writing dan Speaking

- Tugasnya di set: `writingAcademic`, `writingUmum`, `speaking`
  (`ielts.types.ts`). Kalimat tetap ("Write at least 150 words.", "You should
  say:") ada di `soal-writing.ts` dan layarnya, jangan ditulis di set.
- Grafik Task 1 ditulis sebagai data dan digambar `GrafikIelts.tsx`: garis,
  batang, lingkaran, tabel. `teksGrafik` mengubahnya jadi teks untuk penilai.
  Batas jumlah seri dan kategori ada di `MUAT` (`periksa-ielts.ts`).
- Jawaban Writing: nomor tugas → tulisan. Jawaban Speaking: nomor pertanyaan
  (1–15) → lama rekaman dalam detik; ada isinya = pertanyaan itu sudah selesai.
- Speaking tidak punya waktu keseluruhan (`TANPA_BATAS`). Setelah reload mulai
  lagi dari pertanyaan pertama tanpa jawaban, selalu lewat `CekMikrofon`, karena
  suara butuh satu ketukan.
- Rekaman hanya di IndexedDB perangkat (`rekaman.ts`), per token dan id hasil,
  disimpan sebelum jawabannya dicatat, dan dihapus setelah dinilai. Kalau
  IndexedDB ditolak, rekaman ada di memori dan layarnya memperingatkan.
- Durasi rekaman dari jam, bukan dari berkasnya: metadata mp4 Safari tidak bisa
  diandalkan.
- Penilaian: `usePenilaian` di layar hasil mengirim tugas yang belum dinilai,
  satu jatah AI per tugas. Tugas yang berjalan atau sudah dinilai tidak dikirim
  lagi. Speaking tanpa jawaban atau tanpa rekaman di perangkat ini tidak
  dikirim.
- Tanpa menu AI (paket Basic) tidak ada yang dikirim, dan BE juga menolaknya.
  Keadaannya `tanpa-ai`: `SimulasiPage` mengisi `ai` di `Simulasi` dari menu token,
  lalu `usePenilaian`. Nilai yang sudah ada tetap tampil.
- Nilainya di `nilaiAi` (dokumen `simulasi`), per id hasil dan per tugas,
  terpisah dari `hasil`. Kalau dua perangkat sama-sama menilai, yang lebih dulu
  dipakai.
- `BAND_AI_TERUJI` (`skor-ielts.ts`) false: angka band Writing, Speaking, dan
  total tidak tampil, hanya komentarnya. Layar harus mengambil band lewat
  `bandAi`, `nilaiJawabanIelts`, atau `skorPenuh`, jangan dari `nilaiAi.band`.

### IELTS di luar ujian

- Halaman depan, tujuan, set, dan pembahasan sama dengan tes lain. Isi bagian
  mengikuti versinya (`bagianTes`). Memilih tujuan memilihkan versi pertamanya;
  versi yang tidak diterima tujuan itu tidak bisa ditekan.
- Riwayat di halaman depan dan halaman set hanya dari versi tujuan yang sedang
  dipakai. Target di hasil juga hanya dipakai kalau versinya sama.
- Hasil: `HasilIelts.tsx`, susunannya (`KerangkaHasil.tsx`) dipakai bersama
  `Hasil.tsx` (ITP dan TOEIC). Kalimat target dan saran di `saran-ielts.ts`,
  hanya dari band yang boleh tampil.
- `teruji` di props kosong = konstanta tiap tesnya (`BAND_AI_TERUJI` untuk
  IELTS, `BAND_AI_IBT_TERUJI` untuk iBT); hanya diisi di pintu coba dan test.
  Setelah penilainya teruji cukup mengubah konstanta tes itu.
- Keadaan penilaian (dinilai, gagal, jatah habis, tanpa AI, tidak dijawab, rekaman tidak
  ada) hanya ditulis di `KabarNilai.tsx`, dipakai hasil dan `CatatanAi.tsx`.
- Pembahasan: `soalBahasIelts` (`bahas-ielts.ts`), `BahanIelts.tsx` (naskah atau
  teks dengan buktinya disorot), `JawabanIelts.tsx` (jawaban per bentuk soal).
  "Pilih dua" satu halaman dengan dua nomor.
- Pilihan yang menjadi jawaban soal lain tidak punya alasan salah di setnya;
  yang tampil "Ini jawaban soal …" (`alasanPilihan`).
- Jawaban IELTS yang salah tidak masuk Buku kesalahanku.

### TOEFL iBT (logika)

- Bentuk setnya di `ibt.types.ts`: tiap bagian berisi `modul1`, `mudah`, dan
  `sulit`, masing-masing daftar kelompok menurut `tugas`. Nomor soal lanjut di
  modul 2, dan kedua jalur memakai nomor yang sama. Tiap set harus lulus
  `periksaSetIbt` dan `periksaAudioIbt`, dan semua set sekaligus
  `soalKembarIbt`.
- Didaftarkan di `SET_IBT`. Jangan didaftarkan sebelum setnya lulus.
- Complete the Words: kata yang dilubangi ditulis utuh dalam `[kurung siku]`.
  Potongan yang tampil dan jawabannya dihitung `pecahKata`; kata ganjil
  kehilangan bagian yang lebih besar ("sm" + "all").
- Dua modul ada di `CatatanBagian.modul`. Modul 1 ditutup (`tutup1`) saat
  waktunya habis atau diselesaikan, dan sejak itu jawabannya terkunci. Lalu
  `keadaan` = "siap" dengan `modul: 2`: waktunya baru berjalan setelah
  `mulai` dipanggil lagi. Berlaku di Reading dan Listening.
- Jalur dihitung `jalurDari` dari soal berskor modul 1 dan disimpan saat modul 2
  dimulai, bukan saat modul 1 ditutup, karena waktu bisa habis tanpa isi soalnya
  dimuat. Hasilnya sama, karena jawabannya sudah terkunci.
- `selesaikan` di iBT wajib menyebut modul atau tugas Writing-nya, supaya
  konfirmasi yang terlambat di tab lain tidak menutup yang sesudahnya.
- Listening: jam per soal, jadi jadwalnya bergeser tiap Next. Yang disimpan
  kapan Next ditekan (`modul.next`); `buatJadwalIbt` membuat fungsi yang
  menghitung jadwal dari catatan itu. Ke store berikan fungsinya, bukan
  jadwalnya, supaya tab yang ketinggalan tetap memakai catatan terbaru.
  Waktunya tetap sejak bagian dimulai, juga di modul 2.
- Perkiraan lama modul Listening = semua audio + 20 detik per soal
  (`lamaModulIbt`). Itu juga lama terpanjangnya.
- Soal tanpa skor (`tanpaSkor` di kelompoknya, hanya di modul 1) ikut dibahas,
  tetapi tidak dihitung di jalur, `benar`, dan rincian hasil.
- Hasil menyimpan `jalur` per bagian; tanpa itu hasil iBT tidak dibaca. Band dari
  `bandIbt`.
- Writing (`CatatanBagian.tulis`): tiga tugas dengan jam sendiri, 6, 7, dan 10
  menit. Hanya bisa maju: yang disimpan soal yang terbuka (`no`, 1–12), dan
  jawaban untuk soal lain ditolak. Begitu satu tugas ditutup atau habis, jam
  berikutnya langsung berjalan, juga selama aplikasi ditutup. `selesai` = habisnya
  tugas yang terbuka.
- Jawaban Build a Sentence = deret indeks potongannya ("201"), dibandingkan
  sebagai kalimat (`nilaiSusun`): potongan yang sama boleh bertukar tempat.
- Speaking tanpa batas waktu, seperti IELTS. Lama rekaman ulangan 8, 10, atau 12
  detik dari jumlah katanya (`detikUlang`), wawancara 45. Pertanyaan yang sudah
  punya jawaban ditolak, jadi tidak bisa direkam dua kali.
- Penilaian memakai mesin yang sama dengan IELTS (`usePenilaianStore`), dengan
  tugas `email`, `discussion`, dan `speaking-ibt`. Bentuk nilainya lain: satu
  nilai 0–5 per tugas atau per soal, dan kriterianya tanpa angka (`NilaiTugas`).
- Band Writing dan Speaking dari persentase (`bandAiIbt`), tabel buatan sendiri.
  Selama `BAND_AI_IBT_TERUJI` false, band Writing, Speaking, dan total serta
  nilai 0–5 tidak boleh tampil: ambil lewat `nilaiJawabanIbt`, `nilaiTugasIbt`,
  atau `skorPenuh`, jangan dari `nilaiAi`. Jumlah benar Build a Sentence boleh.
- Hasil dari sebelum Writing dan Speaking ada tidak punya `jawaban.writing`:
  tidak dikirim ke penilai, dan totalnya null.
- Set contoh: `contoh-ibt` dan `contoh-ibt-3` (kecil, semua jenis tugas) dan
  `contoh-ibt-2` (jumlah soal dan waktu asli). Audionya tautan ke `contoh-itp`,
  jadi tidak sama dengan naskahnya.

### TOEFL iBT di luar ujian

- Halaman depan, tujuan, set, dan pembahasan sama dengan tes lain. Hasilnya
  `HasilIbt.tsx`; bagian yang sama dengan IELTS (skor belum ada, baris Writing
  dan Speaking, saran) ada di `HasilAi.tsx`, catatan AI-nya `CatatanAi.tsx`.
- Kalimat di bawah skor (`saran-ibt.ts`): padanan skala lama kalau skor total
  ada. Kalau belum ada, letak target di Reading dan Listening saja.
- Kriteria penilai AI hanya nama dan komentar. Namanya di `namaKriteriaIbt`,
  sama dengan rubriknya di server.
- Pembahasan: `soalBahasIbt` (`bahas-ibt.ts`) dan `BahanIbt.tsx`. Isinya Reading,
  Listening, dan Build a Sentence, hanya jalur modul 2 yang dikerjakan. Complete
  the Words satu halaman per kata, dengan paragraf utuh di setiap halaman. Email,
  diskusi, dan Speaking hanya punya catatan AI.
- Soal tanpa skor ikut dibahas dengan satu keterangan kecil.
- Bukti Daily Life disorot lewat `tandaiBukti` (`tampilan-toeic.ts`): kutipannya
  diapit ⟦ dan ⟧ di dalam `Blok`, dan digambar `TeksToeic.tsx`.
- Ujian yang belum selesai di halaman depan menyebut modulnya, karena waktu dan
  jedanya per modul.

### Layar ujian TOEFL iBT

- Dipakai bersama tes lain: `BagianListening`, `AntarBagian`, `CekSuara`,
  `KembaliAudio`, `LayarUjian`, `BelahSoal`, `Opsi`, dan `KotakTeks`
  (`TeksToeic.tsx`). Yang khusus: `BagianReadingIbt`, `KataIbt`,
  `LayarListeningIbt`, `AntarModul`, dan kerangkanya `LayarIbt` (Back dan Next di
  kepala layar di desktop, di bawah di HP).
- Jalur (mudah atau sulit) dan soal tanpa skor tidak boleh terlihat selama
  ujian. Karena itu jumlah soal dan lama modul 2 ditulis sama untuk kedua jalur
  (`LAMA_DENGAR_2`), dan audio kedua jalur diunduh di awal.
- Complete the Words: tiap lubang satu `<input>` transparan di atas kotak
  hurufnya. Hurufnya monospace dan selebar kotak, supaya kursornya pas. Tanda baca
  yang menempel ikut lubangnya (`kataUtuh`), jadi tidak terpisah saat baris
  berganti.
- Listening: `BagianListening` tetap terpasang di antara kedua modul, supaya
  elemen audionya sama. Audio dan `lewat` selalu dihitung dari catatan terbaru,
  karena Next menggeser jadwalnya. Klik kedua dari klik ganda di Next diabaikan:
  tidak ada Back.
- Cek suara memutar `contoh.mp3` di folder audio set (`CONTOH_SUARA_IBT`). Tiap
  set rilis wajib punya, juga di `lama.ts`; tanpa itu unduhannya gagal. Dijaga
  `set-rilis.test.ts`.
- Bagian pertama ujian penuh adalah Reading, jadi `useUjian` langsung
  memulainya.
- Writing: `BagianWritingIbt` (email dan diskusi) dan `SusunKalimat`. Tidak ada
  Back. Next di soal 10, 11, dan 12 menanyakan dulu (`tanyaSelesaiTugas`).
- Speaking: alurnya `BagianSpeaking` yang sama dengan IELTS, isinya
  `LayarSpeakingIbt.tsx`. Tidak ada tombol sama sekali, dan kalimat atau
  pertanyaannya tidak ditulis. Waktunya menghitung mundur.

### Layar ujian IELTS

- Dipakai bersama tes lain: `BagianListening`, `AntarBagian`, `CekSuara`,
  `KembaliAudio`, `LayarUjian`, `BelahSoal`, dan `BarisNomor`. Yang khusus:
  `LayarListeningIelts`, `BagianReadingIelts`, `SoalIelts` (semua bentuk soal),
  `IsianIelts`, `TeksIelts`, `NavIelts`, `TinjauIelts`.
- Semua soal satu part ada di layar. Soal ditemukan lewat `data-soal` ("17 18"
  untuk pilih dua) dan digeser oleh `gulir.ts`; jangan memakai `scrollIntoView`,
  karena halaman di belakangnya ikut bergeser. Di Reading HP hanya kelompok atau
  soal yang terbuka yang tampil (`satuPerSatu`).
- Listening mengikuti jadwal: part baru membuka soal pertama potongannya,
  potongan kedua hanya menggeser, dan hanya kalau part itu sedang terbuka.
  Ditunda selama pelajar mengetik (3 detik tanpa ketikan).
- Finish Listening hanya ada setelah audio terakhir.
- Saat papan ketik HP terbuka, `usePapanKetik` mengecilkan layar ke bagian yang
  terlihat dan navigasi bawahnya hilang.
- Sorotan: tiap tulisan di teks bacaan dibungkus `data-mulai` (letaknya di
  `teksPolos`), dan `rentangTeks.ts` mengubah pilihan browser ke rentang itu.
  Tulisan di dalamnya tidak boleh ditambah atau diubah. Di layar sentuh menunya
  di tepi panel, supaya tidak menutupi menu bawaan HP.
- `BagianWriting`: kedua kotak jawaban selalu ada dan satu disembunyikan, supaya
  kursor dan urungkan (undo) tidak hilang. Navigasi bawahnya tetap ada saat papan
  ketik terbuka, sesuai mock.
- `BagianSpeaking` mengatur alurnya, `LayarSpeaking.tsx` isinya.
- Warna denah: token `--color-denah-*` di `globals.css`, Gelap punya sendiri.
  Warna seri grafik: `--color-grafik-*`.

### Layar ujian TOEIC

- Dipakai bersama ITP: `BagianListening` (unduh, pemutar, lanjut setelah
  reload), `AntarBagian`, `CekSuara`, `KembaliAudio`, `LayarUjian`, dan
  `BelahSoal` (teks dan soal, panel bawah di HP). Isi yang khusus TOEIC:
  `LayarListeningToeic`, `BagianReadingToeic`, `TinjauToeic`, `TeksToeic`.
- Foto Part 1 diunduh bersama audionya, jadi waktu belum berjalan sebelum
  fotonya ada.
- Audio petunjuk harus membacakan persis `TEKS_PETUNJUK_TOEIC`
  (`tampilan-toeic.ts`).
- Part 3–4 di HP memakai tab. Pilihan pelajar berlaku sampai pertanyaan
  berikutnya dibacakan, lalu tabnya pindah sendiri.
- Kalimat di atas grafik memakai kata setelah "and" pertama di `rujukan`
  ("conversation and price list" → "price list").
- `<mark>` di dalam `BelahSoal` digeser ke tengah kalau belum terlihat: kata yang
  ditanyakan di ITP, rumpang aktif di Part 6.
- Next di soal terakhir membuka Review beserta konfirmasinya.

### Layar ujian

- `useSekarang(kunci)` hanya menggambar ulang kalau hasil `kunci` berganti.
  Tanpa `kunci` layarnya digambar 4 kali per detik. Bacaan ujian di komponen
  lewat `useUjianTersimpan`, yang mengabaikan catatan `terlihat` tiap detik;
  yang butuh `terlihat` membacanya langsung dari store. Dijaga
  `renderJam.test.tsx`.
- Audio Listening diunduh penuh sebelum waktu berjalan (`unduh-audio.ts`).
- Satu elemen audio, dibuka di dalam ketukan, dipakai sampai Listening
  selesai (`pemutar-listening.ts`). Posisinya selalu mengikuti jadwal, bukan
  sebaliknya; beda sampai 1 detik dibiarkan. Setelah reload pengguna harus
  mengetuk sekali lagi (`KembaliAudio`).
- Audio petunjuk harus membacakan teks yang sama dengan `TEKS_PETUNJUK`
  (`tampilan-itp.ts`).
- Baris bacaan paling panjang 60 karakter, termasuk spasi. Mulai 1100 px baris
  tidak dilipat, jadi yang lebih panjang harus digulir. Di bawah itu teks
  mengalir tanpa nomor baris dan soal memakai `tanyaHp`.
- Sudut kecil HP datang dari `:root:has([data-simulasi])` di `globals.css`,
  supaya layar lain tidak ikut berubah.

### Hasil, tujuan, dan layar di luar ujian

- Halaman depan berupa kartu kalau baru satu tes yang terdaftar (`BerandaItp`
  di mock), dan daftar baris kalau lebih (`Main`).
- Isi soal hanya dimuat saat ujian, hasil, atau pembahasan dibuka. Halaman
  depan dan halaman set memakai `INFO_TES` (`tes.ts`), jadi angkanya
  untuk set berukuran asli, juga saat memakai set contoh kecil.
- Hasil (`hasil.ts`) tidak pernah diubah. Id-nya dari set, mode, dan waktu
  mulai, jadi satu ujian hanya tercatat sekali. Menggabungkan dua perangkat:
  hasil menurut id, tujuan menurut `diubah` terbaru.
- "Ulangan" dihitung dari semua hasil (`ulangan`), bukan disimpan, supaya tetap
  benar setelah data digabung.
- Jumlah benar di hasil dihitung saat ujian selesai, sedangkan halaman hasil
  menghitung ulang dari isi soal. Kalau kunci soal rilis dikoreksi, angka di
  kartu dan di halaman hasil bisa berbeda untuk hasil lama.
- Saran "Paling cepat naik" dan "Target … kira-kira sama dengan …" dihitung
  dari tabel skor di `saran-itp.ts`; caranya ditulis di sana.
- Jawaban Structure dan TOEIC Part 5 yang salah masuk Buku kesalahanku saat
  hasilnya dicatat (`salah-itp.ts`, `salah-toeic.ts`), sekali per ujian. Set contoh tidak.
- Skor yang tampil harus berlabel "Perkiraan".
- Yang disimpan selalu dokumen utuhnya (`bacaDokumen`), bukan yang tampil
  (`bacaData`), supaya isi dari versi aplikasi yang lebih baru tidak hilang.
- `data.ts` dimuat di semua halaman lewat sinkron progres: jangan mengimpor
  tabel skor atau soal di sana.

### Menu dan perpindahan layar

- Menu tampil hanya kalau `SET_ITP`, `SET_TOEIC`, `SET_IELTS`, atau `SET_IBT` berisi. Satu penjaga: `SIMULASI_TAMPIL`
  (`daftar-set.ts`), dipakai `NAV`, `MENU_OPTIONS`, dan halamannya (404).
- Tiap layar satu entri riwayat browser di `history.state` (`useLayar.ts`).
  Tiap tes punya alamat `/simulasi/<alamat>` (`INFO_TES`) untuk tujuan, set,
  hasil, pembahasan, dan catatan AI. Halaman depan dan ujian memakai
  `/simulasi`, supaya ujian tidak bisa dibuka lewat tautan.
- Reload di alamat satu tes membuka layar yang sama, dan tautannya membuka
  setnya (atau tujuannya, kalau belum dipilih). Reload di `/simulasi` membuka
  halaman depan. Kembali dari menu lain membuka layar terakhir.
- Pindah layar memakai `history.pushState`, bukan `router.push`, dan menunya di
  layout: kalau `Simulasi` dibongkar, penilaian AI yang berjalan terputus.
- `/dev/simulasi` tidak berganti alamat, jadi reload di sana selalu ke halaman
  depan.
- Selama waktu ujian berjalan, tombol kembali browser menanyakan dulu, sama
  seperti ✕.
- Kembali di desktop lewat tautan di atas judul (`Layar`) atau jejak halaman di
  bar atas (`useJejakStore`). Jejaknya baru tampil mulai 1100 px.
- Selama ujian, halaman di belakangnya `inert` (`useLatarMati`). Dialog dan
  lembar harus dipasang langsung di `<body>`.

## Tes

- `npx vitest run lib/simulasi components/features/simulasi stores/__tests__/useSimulasiStore.test.ts stores/__tests__/useSimulasiStoreToeic.test.ts stores/__tests__/useSimulasiStoreIelts.test.ts stores/__tests__/useSimulasiStoreIbt.test.ts stores/__tests__/useHasilSimulasiStore.test.ts stores/__tests__/usePenilaianStore.test.ts lib/hooks/__tests__/useVoiceRecorder.test.ts`
