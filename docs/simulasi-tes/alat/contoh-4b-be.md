Tugas: Tahap 4b bagian BE dari docs/simulasi-tes/RENCANA.md: endpoint penilaian AI untuk TOEFL iBT Writing dan Speaking. Ini perluasan endpoint Tahap 3b yang sudah kamu buat untuk IELTS (RENCANA bagian 7, 4b: "dengan rubrik 0-5, memakai endpoint 3b"), jadi termasuk lingkupmu. Kerjanya di ../goodenglish-be, branch feat/simulasi-tes. Agent lain sedang mengubah goodenglish-fe: jangan menulis di sana.

Baca dulu: ../goodenglish-be/src/modules/simulasi/ (semuanya), RENCANA 2.4, 5, dan mock docs/simulasi-tes/mock/shots/IbtNilaiD.png, IbtHasilD.png, IbtEmailD.png, IbtDiskusiD.png, IbtUlangD.png, IbtInterviewD.png.

Yang dibuat:

1. POST /api/v1/simulasi/ibt/writing (JSON): { tugas: "email" | "discussion", soal, jawaban } -> data { nilai, kriteria: { id, catatan }[4], contoh, jumlahKata }.
   - `nilai`: SATU nilai 0-5 bilangan bulat per tugas, seperti rubrik ETS, bukan nilai per kriteria. Tiap kriteria hanya punya catatan.
   - Kriteria email: isi (Isi dan rincian), variasi (Variasi kalimat dan pilihan kata), kesopanan (Kesopanan dan format), grammar (Ketepatan grammar). Kriteria discussion: isi, variasi, sumbangan (sumbangan ke diskusi: menanggapi profesor atau teman, menambah gagasan sendiri), grammar.
   - `contoh` dan `jumlahKata` sama seperti IELTS.
   - Jawaban kosong = 0 tanpa memanggil Gemini dan tanpa memakai kuota. Untuk jawaban yang sangat pendek ikuti rubrik; discussion di bawah 100 kata bukan otomatis nilai rendah, tetapi biasanya kurang berkembang.
2. POST /api/v1/simulasi/ibt/speaking (multipart, bentuknya seperti IELTS): `soal` = teks JSON [{ jenis: "ulang" | "wawancara", teks, detik }] paling banyak 11 (7 ulang, 4 wawancara). `teks` = kalimat yang harus diulang, atau pertanyaan pewawancara. `detik` 0 kalau tidak dijawab. `rekaman1`..`rekaman11` menurut urutan soal, yang kosong tidak dikirim.
   -> data { soal: { nomor, nilai }[] (tiap soal 0-5, bilangan bulat), kriteria: { id, catatan }[4], contoh (punya `nomor`) }.
   - Batas rekaman: ulang 12 detik, wawancara 45 detik, toleransi 2 detik seperti IELTS.
   - Satu panggilan Gemini dan satu jatah untuk seluruh Speaking. Soal yang tidak dijawab atau tidak terdengar = 0, ditentukan kode, bukan model.
   - Listen and Repeat dinilai dari ketepatan mengulang kalimatnya dan kejelasannya: 5 = persis dan mudah dipahami; 4 = isi utuh dengan perubahan kecil; 3 = sebagian besar isi ada tetapi ada bagian penting yang hilang atau berubah; 2 = banyak yang hilang atau tidak tepat; 1 = hanya beberapa kata; 0 = tidak ada ucapan, bukan bahasa Inggris, atau tidak berhubungan. Tulis rubriknya dengan kata-kata sendiri, ringkasan rubrik umum ETS, bukan salinan.
   - Interview dinilai dari isi yang menjawab, kelancaran, kejelasan ucapan, kosakata dan tata bahasa.
   - Kriteria untuk catatan Speaking: pengulangan (ketepatan mengulang), isi (Isi jawaban wawancara), kelancaran (kelancaran dan kejelasan ucapan), bahasa (kosakata dan tata bahasa).
   - `contoh` hanya dari jawaban wawancara, dan hanya kalau soalnya ada rekamannya dan terdengar.
3. Pakai ulang yang ada: kuota (consume dan refund), galat dan kodenya, BatasUnggahGuard, jenisAudio, buatContoh, perlindungan dari perintah di dalam jawaban, geminiOnly, temperature 0, bukti dulu baru nilai. Potongan yang sama dipindah ke tempat bersama, jangan disalin. Hasil endpoint IELTS tidak boleh berubah.
4. Aturan yang dihitung kode, bukan model: nilai di luar 0-5 atau bukan bilangan bulat ditolak (kuota kembali, ai_failed); jumlah soal di jawaban model harus sama dengan yang ditanyakan.
5. Unit test sepola IELTS untuk service, pembacaan nilai, dan controller: berhasil, kosong, kuota habis, Gemini gagal (kuota kembali), nilai di luar skala, soal tidak lengkap, rekaman terlalu besar atau panjang, rekaman bukan audio, soal terlalu banyak per jenis, tidak ada yang terdengar, menu tidak dimiliki, perintah di dalam jawaban tidak menutup tag.
6. Perluas skrip uji konsistensi: jangan ubah file di docs/simulasi-tes/alat (FE). Cukup laporkan nama service dan bentuk masukannya, koordinator yang mengubahnya.

Tidak ada migrasi, tidak ada enum baru, tidak menyentuh .env, tidak memanggil Gemini sungguhan, tidak commit. Jangan mengubah STATUS.md atau CHANGELOG.md; laporkan yang perlu dicatat.

Cek: npx tsc --noEmit, eslint tanpa --fix untuk file yang diubah, npx prettier --check, dan unit test modul simulasi. Laporkan kontrak akhir kedua endpoint persis (nama field, kode galat, batas ukuran) karena FE akan memakainya.
