Tugas: Tahap 4a bagian pertama dari docs/simulasi-tes/RENCANA.md, yaitu LOGIKA untuk TOEFL iBT Reading dan Listening (dua modul). Belum ada layar baru; itu tugas berikutnya. ITP, TOEIC, dan IELTS sudah selesai (lib/simulasi/, stores/use*Simulasi*.ts, components/features/simulasi/). Writing dan Speaking iBT menyusul di Tahap 4b: jangan dibangun sekarang, tetapi jangan menutup jalannya (Build a Sentence, email, diskusi, listen and repeat, interview; dinilai 0-5).

Baca RENCANA bagian 2.4, 3, 4, 5, 6, areas/simulasi.md, lalu mock Ibt* di docs/simulasi-tes/mock/project/ (fotonya di mock/shots/). Pola terdekat: IELTS (ielts.types.ts, periksa-ielts.ts, jadwal-ielts.ts, ketik.ts, skor-ielts.ts, saran-ielts.ts, bahas-ielts.ts).

Yang dibuat:

1. Tipe set iBT (ibt.types.ts). Tiap bagian berisi `modul1`, `mudah`, dan `sulit`. Tiap soal atau kelompok menandai kalau tidak berskor (`tanpaSkor`). Jenis tugas:
   - Complete the Words: paragraf 70-100 kata, kalimat pertama utuh, lalu paruh akhir setiap kata kedua dihapus, 10 kata per paragraf. Tulis paragrafnya sebagai data dengan penanda kata yang dilubangi; potongan yang tampil DIHITUNG dari kata aslinya, supaya aturan dan tampilan tidak bisa berbeda. Kata ganjil: ikuti aturan resmi kalau RENCANA atau mock menyebutnya, kalau tidak pilih satu dan tulis di komentar. Jawaban = huruf yang hilang; huruf besar kecil diabaikan, salah eja salah.
   - Read in Daily Life: teks pendek (pesan, pengumuman, jadwal, tagihan) memakai Blok yang ada, 2-3 soal per teks, 4 pilihan.
   - Read an Academic Passage: sekitar 200 kata, 5 soal, 4 pilihan.
   - Listen and Choose a Response: satu kalimat hanya terdengar, 4 pilihan tertulis.
   - Conversation, Announcement (2 soal per rekaman), Academic Talk (4 soal per rekaman), 4 pilihan.
     Tiap soal: kunci, pembahasan Indonesia, alasan salah per pengecoh, bukti dari naskah atau teks, dan jenis untuk rincian hasil (lihat IbtHasil dan IbtSatuBagian).
2. Jumlah soal persis seperti tabel RENCANA 2.4, termasuk soal tanpa skor di modul 1 (Reading 35, Listening 32) dan 15 soal di tiap modul 2. Nomor soal berjalan dari 1 dan lanjut di modul 2 (yang dikerjakan total 50 dan 47); kalau mock menomori lain, ikuti mock.
3. Dua modul: jalur dipilih saat modul 1 ditutup, dari benar soal BERSKOR modul 1: minimal 12 dari 20 = sulit. Jalurnya tersimpan di ujian dan hasil, tidak bisa berubah lagi (juga setelah reload atau dari tab kedua), dan ujian tidak bisa kembali ke modul 1. Unit test tepat di 11 dan 12.
4. Waktu Reading: satu jam per modul, 21 lalu 9 menit; bebas maju mundur di dalam modul; modul 1 habis waktunya langsung ke modul 2 atau ke layar jeda antar modul seperti mock IbtModul. Tentukan dari mock apakah jam modul 2 baru mulai setelah tombol ditekan. Kalau aplikasi ditutup saat modul 1 habis, saat kembali modul 2 masih bisa dikerjakan.
5. Waktu Listening: per soal, 20 detik, jamnya mulai setelah audionya selesai; jawab lalu Next, tidak ada Back; waktu habis = pindah sendiri. Untuk rekaman dengan beberapa soal, tiap soal punya jamnya sendiri setelah rekaman. Jadwalnya jadi bergantung pada kapan pelajar menekan Next, tidak bisa dihitung hanya dari waktu mulai seperti tes lain: simpan titik waktunya supaya reload tetap benar dan tidak bisa dipakai untuk menambah waktu atau memutar ulang audio. Yang sudah lewat dihitung tidak dijawab, sama seperti tes lain. Lama modul diperiksa pemeriksa: modul 1 sekitar 18 menit, mudah sekitar 7, sulit sekitar 11 kalau tiap soal dijawab dalam waktu wajar; tulis rumus perkiraannya.
6. Skor: tabel RENCANA 2.4 dari 35 soal berskor (20 + 15) per jalur, hasilnya rentang band. Soal tanpa skor tetap dibahas, tetapi tidak dihitung dan ditandai di hasil sesuai mock. Kalau tidak ada satu pun yang dijawab di satu bagian, ikuti mock; kalau mock diam, band terendah. Total baru ada di 4b (rata-rata, dibulatkan ke 0,5 ke atas mulai 0,25), tetapi fungsi dan padanan 0-120 boleh disiapkan karena sederhana. Contoh di mock IbtHasil dan IbtSatuBagian harus cocok; kalau mock tidak cocok dengan tabel RENCANA, laporkan, jangan mengubah tabelnya.
7. Tujuan iBT dari RENCANA bagian 3 dan mock IbtTujuan, termasuk kalimat tentang visa Australia.
8. Penyimpanan: ujian, hasil, dan sinkron. `data.ts` dimuat di semua halaman, jadi jangan mengimpor skor atau soal di sana. Data ITP, TOEIC, dan IELTS lama harus tetap terbaca.
9. Pemeriksa set (periksaSetIbt), daftar masalah seperti tes lain: jumlah per jenis dan per modul, 70-100 kata dan aturan lubang Complete the Words, setiap kata berlubang punya minimal 2 huruf dan hanya satu jawaban yang tertulis, nomor urut, kunci sah dan tersebar (tidak condong ke satu huruf), pilihan yang benar tidak selalu terpanjang, pengecoh ada alasannya, bukti benar-benar ada di naskah atau teks, panjang bacaan dan naskah, soal kembar di dalam set dan antar set.
10. SET_IBT kosong, dan iBT tidak tampil di aplikasi selama kosong. Set contoh di lib/simulasi/contoh/: satu kecil berwaktu pendek yang memuat semua jenis tugas di kedua jalur, isinya memakai contoh di mock, dan satu berukuran asli untuk Review dan hasil. Audio contoh: ikuti cara IELTS; kalau perlu MP3 baru, sebutkan nama dan isinya, koordinator yang membuatnya.
11. Unit test untuk semuanya, termasuk reload di tengah audio, di tengah jam soal, dan di jeda antar modul, waktu habis, dua tab, dan data lama.

Batas:

- Perluas mesin yang ada dengan perubahan sekecil mungkin. Yang sama dipakai bersama; yang khusus di file iBT.
- Layar ITP, TOEIC, dan IELTS tidak boleh berubah. Kalau tipenya bergeser, cukup sesuaikan supaya typecheck lulus.
- Jangan menulis di lib/simulasi/set/, jangan mengubah RENCANA.md atau STATUS.md. Perbarui areas/simulasi.md.
- Jangan menjalankan dev server, build, E2E, atau seluruh unit test; cukup vitest untuk lib/simulasi, components/features/simulasi, const, dan store yang tersentuh, lalu typecheck, eslint, prettier. Jangan commit.

Laporkan keputusan yang kamu ambil karena RENCANA dan mock tidak mengaturnya, beda antara mock dan RENCANA, dan bentuk akhir tipe setnya karena penulis soal akan memakainya.
