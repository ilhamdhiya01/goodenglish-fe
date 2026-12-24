Tugas: E2E untuk IELTS (Tahap 3a dan 3b). Semua layarnya sudah di-commit (terakhir 115d5de). Baca areas/simulasi.md, docs/simulasi-tes/RENCANA.md bagian 2.3, e2e/simulasi.spec.ts, e2e/simulasi-toeic.spec.ts, dan e2e/support/simulasi.ts; pakai pola dan fungsi bantu yang ada. Untuk mikrofon tiruan lihat e2e/mistakes-mic.spec.ts dan e2e/roleplay-mic.spec.ts.

Tulis e2e/simulasi-ielts.spec.ts lewat /dev/simulasi?tes=ielts dengan set contoh, di mobile (lebar 360) dan desktop. Penilai AI di halaman itu tiruan: &ai=habis, &ai=gagal, &ai=lama; &band=1 menampilkan band.

1. Ujian penuh dari halaman depan sampai hasil: tujuan dengan versi, pilih set, cek suara, Listening berjalan sendiri menurut jadwal, Reading, Writing, cek mikrofon, Speaking Part 1-3 dengan rekaman, hasil, catatan AI Writing dan Speaking.
2. Listening: isian ketik, pilihan ganda, pilih dua, mencocokkan, denah; reload saat Listening lalu satu ketukan kembali ke posisi jadwal; waktu periksa di akhir.
3. Reading, versi Academic dan General Training: bebas maju mundur, tandai, sorotan teks, Review, buka soal dari Review, reload tidak menghilangkan jawaban, konfirmasi Finish menyebut jumlah yang kosong.
4. Isian: beda huruf besar kecil tetap benar, salah eja salah, kelebihan kata salah. Hasil dan pembahasannya cocok.
5. Writing: hitungan kata, pindah tugas tidak menghilangkan tulisan, reload tidak menghilangkan tulisan, di HP Part kosong membuka tab Task dulu.
6. Waktu habis di Reading dan Writing: bagian terkunci, hasil tercatat satu kali.
7. Selama band belum teruji (tanpa &band=1) tidak ada angka band Writing, Speaking, atau total di layar mana pun. Dengan &band=1 ada.
8. Penilaian gagal, jatah habis, dan masih berjalan: pesannya jelas dan tulisan pelajar tetap bisa dibuka. Speaking tidak dijawab.
9. Rekaman: setelah dinilai berhasil, rekamannya terhapus dari IndexedDB (lib/simulasi/rekaman.ts).
10. axe tiap layar dan tidak ada geser ke samping di 360 px.
11. Tidak perlu menguji menu /simulasi yang asli; daftar setnya diubah koordinator setelah ini.

Aturan: hapus folder .next-e2e sebelum build e2e, jangan menghapus .next, jangan mematikan server di port 3002 dan 3001. Satu E2E dalam satu waktu. Mesin sedang sibuk membuat audio: ulangi dulu tes yang gagal karena batas waktu sebelum menyimpulkan ada bug. Jangan mengubah kode aplikasi: kalau menemukan bug, laporkan langkah mengulanginya, file, dan barisnya, dan biarkan testnya gagal. lib/simulasi/set/ dan public/simulasi/ielts-* jangan disentuh.
Jalankan spec baru sampai stabil, lalu e2e/simulasi.spec.ts dan e2e/simulasi-toeic.spec.ts (layar bersamanya berubah). Laporkan angka lulus/gagal/dilewati apa adanya. Jangan commit.
