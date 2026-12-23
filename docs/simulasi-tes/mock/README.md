# Mock simulasi tes

Acuan tampilan HP (390 px) dan desktop (1280 px), tema Terang, untuk TOEFL ITP, TOEIC, IELTS, dan TOEFL iBT: 134 layar. Rencana kerjanya di `../RENCANA.md`; keputusan yang masih ditunggu ada di `STATUS.md`.

- Kanvas: "GoodEnglish — Mock simulasi tes", https://claude.ai/artifact/BVEsCn5hvHH9YLDUtfRMeQ (privat, buka dengan akun Claude pemiliknya). Isinya sama dengan `project/` per 2026-12-23.
- `project/*.dc.html`: satu berkas per layar. Akhiran `H` = HP, `D` = desktop; `Main` = halaman depan desktop.
- `project/canvas.json`: susunan papan di kanvas.
- Kotak gambar Gegi masih kosong, karena gambarnya belum diunggah ke kanvas.

## Aturan dari pemilik

- Semua tes di satu kanvas, jangan dipecah per halaman.
- Pakai tampilan komponen yang sudah ada di aplikasi, jangan menggambar yang baru.
- Sudut di HP sama dengan desktop: 6 px, kartu 10 px.
- Sebut "set", bukan "paket".

## Mengubah mock

- `base.py`: warna, ukuran, dan komponen dasar.
- `gen.py`: data tiap tes (tujuan, bagian, aturan), layar utama, dan susunan kanvas.
- `baru.py`: layar tambahan, dijalankan oleh `gen.py`.

```sh
cd docs/simulasi-tes/mock
python3 -B gen.py          # menulis ulang project/
node shot.mjs              # memotret semua layar ke shots/ (tidak masuk Git)
node shot.mjs '^Ibt'       # hanya layar iBT
```

Setelah itu unggah ulang berkas `project/` yang berubah ke kanvas di atas, supaya keduanya tetap sama. Jangan membuat kanvas baru.

`shot.mjs` juga melaporkan isi yang terpotong. Yang wajar muncul: bacaan panjang dan deretan nomor yang memang bisa digulir, serta selisih beberapa piksel dari cincin animasi dan titik tanda soal.

Untuk melihat satu layar, buka berkasnya langsung di browser. Huruf diambil dari Google Fonts, jadi perlu internet.
