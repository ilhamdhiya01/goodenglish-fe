Tugas: Tahap 3 bagian FE terakhir: LAYAR LUAR IELTS. Semua logika dan layar ujiannya (Listening, Reading, Writing, Speaking) sudah di-commit. Baca areas/simulasi.md, RENCANA 2.3, 3, 4, 9 dulu.

Layar (mock di docs/simulasi-tes/mock/project/; foto yang belum ada buat sendiri seperti yang lain; H = 390 px, D = 1280 px): IeltsTujuan, IeltsPaket (pilih set), IeltsHasil, IeltsHasilBagian (target di tiap bagian), IeltsSatuBagian, IeltsNilai (catatan AI), pembahasan (pola layar pembahasan ITP/TOEIC yang ada), dan IELTS di halaman depan (mock Main dan BerandaH) sebagai tes ketiga. Pemilik meminta SESUAI MOCK: ukuran, jarak, teks, urutan.

Ketentuan:

- Pakai ulang Beranda, Tujuan, PilihSet, Hasil, Pembahasan yang ada; layar ITP dan TOEIC tidak berubah.
- Tujuan: versi tes ikut dipilihkan dari tujuan dan bisa diganti kalau tujuannya membolehkan, persis mock. Angka dan sumber dari const/simulasi-tujuan.constant.ts.
- Pilih set: isi bagian mengikuti versi. Status set, "Lihat hasil", dan "ulangan" dihitung per versi. Catatan "Simulasi untuk latihan. Tidak dibuat atau disetujui oleh British Council, IDP, atau Cambridge." wajib ada.
- Hasil: Listening dan Reading tampil langsung. Writing dan Speaking: sedang dinilai, berhasil, gagal (tombol coba lagi), jatah habis, tidak dijawab, dan rekaman tidak ada di perangkat ini, masing-masing dengan teks yang jelas. Selama BAND_AI_TERUJI = false: tidak ada angka band Writing, Speaking, atau total di mana pun; tempat skor total berisi penjelasan singkat bahwa skor total belum tersedia, kartu Writing dan Speaking hanya punya "Lihat catatan AI", kalimat target dan saran hanya memakai Listening dan Reading, dan halaman catatan AI menampilkan komentar per kriteria tanpa angka. Kedua keadaan (false dan true) harus dirender sesuai mock dan dites, supaya nanti cukup mengganti konstantanya.
- Catatan AI: tab Part 1, Part 2, Speaking; kriteria; contoh perbaikan dengan bagian yang berubah ditandai; jawaban Writing pelajar bisa dibaca lagi di sana.
- Pembahasan Listening dan Reading untuk semua bentuk soal: jawaban pelajar, jawaban benar (varian yang diterima untuk isian), pembahasan, alasan salah, kutipan bukti; Listening dengan naskah dan dengarkan lagi; Reading dengan teksnya dan bukti disorot; denah dengan jawabannya.
- Saran "Paling banyak salah di ..." per jenis soal seperti mock.
- Perbaikan yang ikut dikerjakan: (1) layar waktu habis IELTS Reading tidak boleh bertuliskan "Section 3 · Reading"; (2) di HP, pindah ke Part 1 atau Part 2 Writing yang jawabannya masih kosong harus membuka tab Task dulu, bukan Your answer; (3) periksa kontras dialog "Selesaikan Writing?" setelah animasinya selesai.
- Pasang SET_IELTS sepenuhnya di SimulasiPage dan SetTes, sehingga nanti cukup mengisi daftarnya. SET_IELTS TETAP KOSONG sekarang, dan selama kosong IELTS tidak tampil di aplikasi. Isi set yang akan didaftarkan memakai file l1-l4, a1-a3, u1-u3, wa, wu, s, lama di lib/simulasi/set/ielts-<n>/; index.ts-nya dibuat koordinator.
- /dev/simulasi?tes=ielts memakai halaman lengkap seperti ?tes=toeic dengan endpoint AI tiruan; pintu lama components/dev/UjianIeltsContoh.tsx dihapus kalau tidak dipakai lagi.
- Keyboard, inert, sudut kecil di HP, tema lain terbaca, axe bersih, sama seperti layar lain. Teks bahasa Indonesia sederhana.
- Folder lib/simulasi/set/ielts-* dan public/simulasi/ielts-* sedang diisi pihak lain: jangan disentuh, abaikan error typecheck dari sana. Jangan membangun apa pun untuk iBT.

Cek: unit test baru, typecheck, eslint, prettier, vitest untuk file terkait. Server pengembangan di port 3002 milik pengguna: boleh dibuka untuk memotret (cookie `session=e2e`, /api/v1 diblokir atau ditiru), jangan dimatikan, jangan menghapus .next. Jangan menjalankan dev server kedua atau E2E. Bandingkan tiap layar dengan mocknya di 390 dan 1280 px dan perbaiki bedanya.
Jangan mengubah RENCANA.md atau STATUS.md, jangan commit. Perbarui areas/simulasi.md. Laporkan perbedaan dengan mock yang tersisa dan keputusan yang kamu ambil sendiri.
