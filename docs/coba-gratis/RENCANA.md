# Rencana: coba gratis lewat Google

Ditulis 2026-12-26 setelah membaca kode kedua repo. Branch `feat/coba-gratis` di BE (dari `main`) dan di FE (dari `feat/landing-baru`, karena harga dan bagian coba gratis baru ada di sana). Belum di-push atau di-merge. Semua tugas di bawah sudah selesai.

Mock yang diikuti: [simulasi coba gratis](https://claude.ai/artifact/FtxmC2xJ4XwwrifyAzg3zM), [tombol di landing page](https://claude.ai/artifact/ARyLLjZW8mq9tyQX43ebUY), dan [layar masa coba habis](https://claude.ai/artifact/EXKJ1M41HUbHKJH7ZFDFo8).

## Aturan mainnya

Angkanya ada di BE `src/common/coba.config.ts` dan FE `const/kontak.constant.ts` (`COBA`). Keduanya harus sama.

| Hal                     | Nilai                                                         |
| ----------------------- | ------------------------------------------------------------- |
| Lama                    | 3 hari menurut tanggal WIB, hari pertama ikut dihitung        |
| Isi                     | Semua menu dan level seperti Premium                          |
| Jatah AI                | 5 pertanyaan dan 1 sesi Main peran sehari                     |
| Peserta baru            | Paling banyak 30 sehari                                       |
| Satu akun Google        | Satu kali coba, juga setelah tautannya dilepas admin          |
| Pindah akun Google      | Dibiarkan. Yang dibatasi jatah AI dan jumlah peserta per hari |
| Progres setelah selesai | Disimpan paling sedikit 90 hari                               |
| Setelah bayar           | Admin mengubah token yang sama, jadi progresnya ikut          |

## Yang ditemukan di kode

- Google hanya bisa membuka token yang sudah ada. Akun baru ditolak dengan `google_not_linked`.
- Token yang habis ditolak total (401), jadi layar "masa coba selesai" tidak bisa tampil tanpa mengubah pemeriksaan sesi.
- Kalau tautan Google dilepas, catatan akunnya ikut hilang. Orang yang sama bisa coba berkali-kali.
- Pemilik token coba tidak pernah menerima tulisan tokennya. Kalau dia melepas tautan Google sendiri, dia terkunci di luar.
- Rencana hari Sabtu dan Minggu hanya berisi Ulang. Yang mulai coba di akhir pekan melihat halaman yang hampir kosong.
- Penilaian AI di Simulasi hanya memeriksa menu Simulasi. Basic bisa memakainya, padahal Basic dijual tanpa AI.
- Admin belum punya kotak cari, dan paket harus diisi satu per satu di formulir.

## Tugas

Tiap tugas selesai kalau tesnya lulus, lalu di-commit.

### BE

1. **Token coba dan masuk lewat Google.** Kolom `trialGoogleSub`, `google/start?coba=1`, batas 30 sehari, dan satu akun satu kali. Cek: unit test untuk akun baru, akun lama, akun yang sudah coba, dan hari yang penuh.
2. **Sesi setelah masa coba selesai.** Hanya `GET /auth/me`, `GET /auth/trial`, dan `POST /auth/logout` yang masih menjawab. Endpoint lain tetap 401. Cek: unit test pemeriksa sesi, dan dicoba ke database sungguhan.
3. **AI tertutup untuk Basic.** Penilaian Simulasi juga membutuhkan menu AI. Cek: unit test.
4. **Admin.** Daftar token menandai token coba. Cek: unit test.

### FE

5. **Masuk dan sambutan.** Pop-up untuk hasil baru dari Google, pilihan mulai coba saat akun belum ditautkan, dan halaman `/coba/mulai`. Cek: e2e.
6. **Selama coba.** Bilah sisa hari di Rencana, isi Rencana per hari coba, dan ajakan ke Premium saat jatah AI habis. Cek: unit test dan e2e.
7. **Layar masa coba selesai** di `/coba`, sesuai mock. Yang masih coba bisa membukanya untuk memilih paket. Cek: e2e di HP, tablet, dan komputer, plus a11y.
8. **Admin.** Kotak cari, tanda coba gratis, dan aktifkan Basic atau Premium di token yang sama. Cek: e2e.
9. **Basic tanpa AI di Simulasi.** Writing dan Speaking tidak dikirim, dan keterangannya menyebut Premium. Cek: unit test.
10. **Landing page.** Tombol "Coba gratis" berlogo Google, jalan lain lewat WhatsApp, petunjuk untuk browser di dalam Instagram atau TikTok, dan isi privasi. Cek: e2e landing dan batas tinggi halaman.
11. **Cek akhir** semua tes di kedua repo, lalu dokumentasi.

## Pilihan yang diambil, dan biayanya

- **Rencana selama coba memakai urutan sendiri** (isi Senin, Kamis, lalu Rabu), tidak mengikuti hari kalender. Hari kedua jadi berisi Main peran. Biayanya: yang beli lalu melihat Rencana akhir pekan akan merasa isinya lebih sedikit.
- **Progres tidak dihapus otomatis setelah 90 hari.** Penghapusan data adalah pekerjaan yang berisiko dan belum dibutuhkan sebelum akhir Maret 2027. Admin bisa menghapusnya dari halaman token. Kalimat di aplikasi menyebut tanggal paling cepatnya.
- **Paket tidak disimpan sebagai kolom.** Basic dan Premium hanya isi menu dan jatah, jadi tombol di admin cukup memakai endpoint ubah token yang sudah ada.
- **Coba gratis lewat WhatsApp tetap token biasa** yang dibuat admin dengan tanggal habis. Setelah habis, orangnya melihat pesan token habis yang lama, bukan layar pilih paket.

## Sebelum rilis

- BE dirilis lebih dulu, baru FE. FE lama tetap jalan dengan BE baru.
- Di Google Cloud Console, status aplikasi harus "In production". Kalau masih "Testing", hanya akun penguji yang bisa masuk.
- `DATA_PEMILIK` di `const/kontak.constant.ts` (lama balasan admin dan penanggung jawab privasi) masih kosong.
