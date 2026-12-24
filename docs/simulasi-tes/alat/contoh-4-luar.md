Tugas: Tahap 4 bagian FE terakhir: LAYAR LUAR TOEFL iBT. Semua logika dan layar ujiannya (Reading, Listening, Writing, Speaking) sudah di-commit. Baca CLAUDE.md, areas/simulasi.md, RENCANA 2.4, 3, 4, 9 dulu.

Layar (mock di docs/simulasi-tes/mock/project/, fotonya di docs/simulasi-tes/mock/shots/; H = 390 px, D = 1280 px): IbtTujuan, IbtPaket (pilih set), IbtHasil, IbtSatuBagian, IbtNilai (catatan AI), pembahasan (pola layar pembahasan yang ada), dan iBT di halaman depan (mock Main dan BerandaH) sebagai tes keempat. Pemilik meminta SESUAI MOCK: ukuran, jarak, teks, urutan.

Ketentuan:

- Pakai ulang Beranda, Tujuan, PilihSet, Hasil, KerangkaHasil, Pembahasan, CatatanAi yang ada; layar ITP, TOEIC, dan IELTS tidak berubah. Satu komponen untuk semua ukuran layar.
- Tujuan: angka dan sumber dari const/simulasi-tujuan.constant.ts, termasuk catatan skala baru dan kalimat visa Australia.
- Pilih set: catatan "Simulasi untuk latihan. Tidak dibuat atau disetujui oleh ETS." wajib ada; "ulangan" dan "Lihat hasil" seperti tes lain.
- Hasil: Reading dan Listening tampil langsung dengan jalurnya. Rincian per jenis seperti mock; soal tanpa skor tidak dihitung. Writing dan Speaking: sedang dinilai, berhasil, gagal (coba lagi), jatah habis, tidak dijawab, rekaman tidak ada di perangkat ini, sama seperti IELTS. Selama konstanta iBT belum teruji = false: tidak ada band Writing, Speaking, total, padanan 0-120, atau nilai 0-5 dari AI di mana pun; tempat skor total berisi penjelasan singkat bahwa skor total belum tersedia; Build a Sentence tetap menampilkan jumlah benarnya; kalimat target dan saran hanya memakai Reading dan Listening; catatan AI menampilkan komentar tanpa angka. Kedua keadaan dirender sesuai mock dan dites, supaya nanti cukup mengganti konstantanya.
- Catatan AI: tab Email, Discussion, Speaking; kriteria; contoh perbaikan dengan bagian yang berubah ditandai; tulisan pelajar bisa dibaca lagi.
- Pembahasan: Complete the Words (paragraf utuh, ketikan pelajar, kata yang benar), Daily Life, Academic, semua jenis Listening (naskah dan dengarkan lagi), dan Build a Sentence (susunan pelajar, susunan benar). Kutipan bukti disorot. Soal tanpa skor ditandai sesuai mock; kalau mock diam, satu keterangan kecil. Hanya jalur modul 2 yang dikerjakan yang ditampilkan.
- Saran "Paling banyak salah di ..." per jenis seperti mock.
- Pasang SET_IBT sepenuhnya di SimulasiPage dan SetTes, sehingga nanti cukup mengisi daftarnya. SET_IBT TETAP KOSONG sekarang, dan selama kosong iBT tidak tampil di aplikasi. File isinya r1, rm, rs, d1, dm, ds, w, s, lama di lib/simulasi/set/ibt-<n>/; index.ts-nya dibuat koordinator.
- /dev/simulasi?tes=ibt memakai halaman lengkap seperti ?tes=ielts dengan endpoint AI tiruan dan pilihan &ai= dan &band= yang sama; pintu lama yang tidak dipakai lagi dihapus.
- Keyboard, inert, sudut kecil di HP, tema lain terbaca, axe bersih. Teks bahasa Indonesia sederhana.
- Folder lib/simulasi/set/ibt-* dan public/simulasi/ibt-* sedang diisi pihak lain: jangan disentuh.

Cek: unit test baru, typecheck, eslint, prettier, vitest untuk file terkait. Pecah perintah yang lama supaya masing-masing selesai di bawah dua menit, dan jangan menjalankan typecheck bersamaan dengan vitest. Server pengembangan boleh dijalankan di port 3002 kalau belum ada (`pnpm dev -p 3002`; satu saja; matikan yang kamu jalankan sendiri di akhir), dengan cookie `session=e2e` dan /api/v1 diblokir atau ditiru; contoh skrip potret **KERJA**/pot/luar.mjs. Jangan menghapus .next, jangan build, jangan E2E. Bandingkan tiap layar dengan mocknya di 390 dan 1280 px dan perbaiki bedanya; simpan foto akhirnya di **KERJA**/foto/ibt/ dengan nama yang sama dengan mocknya.
Jangan mengubah RENCANA.md atau STATUS.md, jangan commit. Perbarui areas/simulasi.md. Laporkan perbedaan dengan mock yang tersisa dan keputusan yang kamu ambil sendiri.
