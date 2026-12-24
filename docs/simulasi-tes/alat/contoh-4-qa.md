Tugas: E2E untuk TOEFL iBT (Tahap 4a dan 4b). Semua layarnya sudah di-commit. Baca CLAUDE.md, areas/simulasi.md, docs/simulasi-tes/RENCANA.md bagian 2.4, e2e/simulasi-ielts.spec.ts, e2e/simulasi-toeic.spec.ts, e2e/simulasi.spec.ts, dan e2e/support/simulasi.ts; pakai pola dan fungsi bantu yang ada, termasuk mikrofon tiruannya.

Tulis e2e/simulasi-ibt.spec.ts lewat /dev/simulasi?tes=ibt dengan set contoh, di mobile (lebar 360) dan desktop. Penilai AI di halaman itu tiruan: &ai=habis, &ai=gagal, &ai=lama; &band=1 menampilkan band.

1. Ujian penuh dari halaman depan sampai hasil: tujuan, pilih set, Reading dua modul, cek suara, Listening dua modul, Writing (susun kalimat, email, diskusi), cek mikrofon, Speaking 11 rekaman, hasil, catatan AI.
2. Dua jalur: modul 1 dijawab benar masuk jalur sulit, dijawab salah masuk jalur mudah, di Reading dan Listening; jalurnya tidak berubah setelah reload; modul 1 tidak bisa dibuka lagi; selama ujian jalurnya tidak disebut di layar.
3. Complete the Words: ketik, pindah kolom sendiri, Backspace kembali, huruf besar kecil tetap benar, salah eja salah; reload tidak menghilangkan ketikan; hasil dan pembahasannya cocok.
4. Reading: maju mundur di dalam modul, konfirmasi menyebut jumlah yang kosong, waktu habis di modul 1 tetap memberi modul 2, waktu habis di modul 2 menutup bagian dan hasil tercatat satu kali.
5. Listening: Next mati selama audio, tidak ada Back, jam per soal habis berarti pindah sendiri; reload saat audio dan saat jam soal berjalan tidak menambah waktu dan tidak mengulang audio.
6. Writing: susun kalimat dengan ketuk dan dengan keyboard, tidak bisa kembali ke soal sebelumnya, tiga jam terpisah, hitungan kata, reload tidak menghilangkan tulisan, waktu habis menyimpan tulisan terakhir.
7. Speaking: rekaman mulai dan berhenti sendiri, reload kembali ke soal yang belum selesai, rekaman terhapus dari IndexedDB setelah dinilai, mikrofon ditolak punya jalan keluar, Speaking tidak dijawab.
8. Tanpa &band=1 tidak ada band Writing, Speaking, total, padanan 0-120, atau nilai 0-5 dari AI di layar mana pun; dengan &band=1 ada.
9. Penilaian gagal, jatah habis, dan masih berjalan: pesannya jelas dan tulisan pelajar tetap bisa dibuka.
10. axe tiap layar dan tidak ada geser ke samping di 360 px.
11. Tidak perlu menguji menu /simulasi yang asli; daftar setnya diubah koordinator setelah ini.

Aturan: hapus folder .next-e2e sebelum build e2e, jangan menghapus .next, jangan mematikan server yang bukan kamu jalankan. Satu E2E dalam satu waktu. Komputer sedang sibuk: ulangi dulu tes yang gagal karena batas waktu sebelum menyimpulkan ada bug. Jangan memakai --update-snapshots. Jangan mengubah kode aplikasi: kalau menemukan bug, laporkan langkah mengulanginya, file, dan barisnya, dan biarkan testnya gagal. lib/simulasi/set/ dan public/simulasi/ibt-* jangan disentuh.
Jalankan spec baru sampai stabil, lalu e2e/simulasi.spec.ts, e2e/simulasi-toeic.spec.ts, dan e2e/simulasi-ielts.spec.ts (layar bersamanya berubah). Laporkan angka lulus/gagal/dilewati apa adanya. Jangan commit.
