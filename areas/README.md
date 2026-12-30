# Peta per bagian

Satu file per bagian aplikasi: file mana saja yang termasuk, aturan yang sudah
disepakati, dan tes yang harus dijalankan. Dipakai supaya pekerjaan dan audit
hanya menyentuh satu bagian.

## Cara pakai

- Tugas apa pun: sebut file petanya di pesan, misalnya `@areas/kosakata.md cek
kenapa kartu ini ...`. Claude membaca peta itu dulu dan bekerja di dalam
  lingkupnya.
- Audit: `/audit kosakata` (skill di `~/.claude/skills/audit`). Hanya file di
  bagian "Lingkup" yang diaudit.
- Peta tidak boleh basi: `bash areas/belum-terpeta.sh` menampilkan file kode yang
  belum masuk peta mana pun. Jalankan setelah menambah file atau folder baru.

## Daftar bagian

| Tag                       | Isi                                                           |
| ------------------------- | ------------------------------------------------------------- |
| [kosakata](kosakata.md)   | Kartu kata, minggu, Ulang (SRS), Tes cepat, isi kosakata      |
| [grammar](grammar.md)     | Menu Grammar, Bertanya, bank latihan, Cheat sheet             |
| [rencana](rencana.md)     | Rencana harian, langkah, checkpoint, laporan aktivitas        |
| [tanya-ai](tanya-ai.md)   | Chat Tanya AI, cek kalimat, model Gemini/Ollama               |
| [menyimak](menyimak.md)   | Dikte, jawab dari dengar, pasangan bunyi                      |
| [bacaan](bacaan.md)       | Teks bacaan, kuis bacaan, arti kata dari bacaan               |
| [skenario](skenario.md)   | Skenario minggu ini, Main peran, rekam suara (STT)            |
| [pelafalan](pelafalan.md) | Halaman Pelafalan                                             |
| [kesalahan](kesalahan.md) | Kesalahan umum, Buku kesalahanku, kartu kesalahan di Ulang    |
| [ujian](ujian.md)         | Tes penempatan, ujian akhir level, sertifikat                 |
| [tes-level](tes-level.md) | Tes level publik di `/tes-level`, tanpa login                 |
| [simulasi](simulasi.md)   | Simulasi TOEFL ITP, TOEIC, IELTS, TOEFL iBT                   |
| [ngobrol](ngobrol.md)     | Ngobrol Live: obrolan suara langsung dengan AI                |
| [progres](progres.md)     | Halaman Progres dan laporannya                                |
| [admin](admin.md)         | Panel admin: token, pelajar, konten, AI, peta minggu          |
| [landing](landing.md)     | Halaman `/` untuk yang belum masuk, dan data kontak admin     |
| [kerangka](kerangka.md)   | Akses, layout, tema, suara, sinkron progres, komponen bersama |

## Format peta

- Bagian `## Lingkup`: hanya baris berbentuk ``- `path` `` (folder diakhiri
  `/`). Path BE ditulis `../goodenglish-be/...`. Skrip cek dan `/audit` hanya
  membaca baris ini.
- File yang dipakai banyak bagian ada di peta [kerangka](kerangka.md). Di peta
  lain cukup disebut sebagai "Bersama: ..." (bukan baris path).
