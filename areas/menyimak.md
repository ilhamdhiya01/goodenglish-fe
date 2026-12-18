# Menyimak

Menu Menyimak: satu audio (percakapan/pengumuman/pesan suara) dikerjakan
berlapis dalam 5 langkah; konten harian otomatis dari server. Bunyi
mirip (`MinimalPairsTab`) kodenya di sini tapi tampil di Pelafalan.

## Lingkup

- `app/(main)/listening/`
- `components/features/listening/`
- `lib/helpers/listening.helper.ts`
- `lib/helpers/audio-flow.helper.ts`
- `lib/helpers/dictation.helper.ts`
- `lib/helpers/minimal-pairs.helper.ts`
- `lib/hooks/listening/`
- `stores/useListeningStore.ts`
- `lib/types/listening.types.ts`
- `../goodenglish-be/src/modules/listening/`
- `../goodenglish-be/src/common/daily-content.ts`
- `e2e/listening.spec.ts`

Bersama: admin `components/features/admin/ListeningManager/`,
`app/admin/listening/` ([admin](admin.md)); suara (TTS) di
[kerangka](kerangka.md).

## Aturan dan keputusan

- Hanya konten harian (tidak ada konten mingguan, admin tidak bisa membuat
  soal): server membuat per hari WIB, pelajar melihat minggu kalender ini
  (Senin–Minggu WIB, `thisWeek`), job menghapus hari sebelum Senin. Senin pagi
  bisa kosong sampai job jalan. Topik bergilir per hari dari `topicOf` di BE
  `src/common/tujuan.ts` (dialog dan monolog digeser).
- Satu audio = 5 langkah: Dengar isi (soal 1, inti) → Dengar detail (soal
  2–3) → Tangkap kata (frasa yang dilebur, bisa dilewati bila tidak ada) →
  Dikte (satu baris, dipilih otomatis: baris terdekat 9 kata) → Hasil.
  Urutan dan nama langkah di `audio-flow.helper.ts` (`stepsOf`, `STEP_NAME`).
- Daftar frasa lebur (`REDUCED`) di `audio-flow.helper.ts` harus sama dengan
  `REDUCED` di BE `listening.prompts.ts`. Ubah keduanya bersamaan.
- Pembicara: kolom `speakers` (nama + gender) dan `note` per baris dari BE.
  Wanita = `VOICE_F` (Heart), pria = `VOICE_M` (Michael), wajah ikut gender.
  Item lama tanpa `speakers` → "Pembicara A/B", A wanita, B pria.
- Soal baru berbahasa Indonesia, tetap 4 pilihan (dipakai ulang di ujian).
- Beranda (mock papan HomeDesktopV5/HomeHPV5): "Hari ini" = kartu utama
  (dialog dulu) + audio hari ini lainnya; kartu "Minggu ini" (Sen–Min WIB,
  selesai per hari, checkpoint di baris bawah); "Sebelumnya minggu ini" per
  hari (`homeAudio`, `weekDays`). Dua kolom ditentukan lebar area isi
  (container `@min-[60rem]`), bukan lebar layar; gaya HP/desktop tetap `lg`.
- Selesai satu audio (`finishAudio`) melapor `dengar_selesai` dan
  `dikte_selesai`; dikte < 100% menambah kesalahan (sumber "Dikte").
- Checkpoint Menyimak: dikte satu audio minimal 80% kata benar
  (`DIKTE_PASS`), hanya percobaan pertama tiap audio (`baru` di laporan
  `dikte_selesai`, dari `seen`; laporan lama tanpa `baru` tetap dihitung).
  Hasil disimpan saat dikte diperiksa, jadi keluar setelah Periksa tidak
  membuat percobaan baru. Ulangan = "Latihan ulang". Tipis: hanya satu
  kalimat.
- URL lama `/listening/dikte` dan `/listening/dengar` dialihkan ke
  `/listening`; `/listening/bunyi` ke `/pronunciation?bagian=bunyi`.
- Warna gelembung chat dari token tema (`bubble-a/b`, `wave-a/b`).
- Tujuan belajar: kolom `goal` (NULL = semua tujuan). Konten harian dibuat
  per level × tujuan. Pelajar melihat konten NULL dan konten tujuannya; konten
  khusus tujuan menggantikan konten NULL di tempat yang sama (`preferGoal` di
  BE `src/common/tujuan.ts`) per hari + tipe (dialog/monolog).

## Tes

- Unit: `lib/helpers/__tests__/` (listening, audio-flow, dictation,
  minimal-pairs), `stores/__tests__/useListeningStore.test.ts`,
  `components/features/listening/**/__tests__/`, BE
  `src/modules/listening/*.spec.ts`, `src/common/daily-content.spec.ts`.
- E2E: `listening.spec.ts` (alur 5 langkah, Keluar, URL lama, Bunyi mirip
  di Pelafalan, axe), `themes.spec.ts` (layar `/listening/li1`).

## Fokus audit

- Penilaian dikte (tanda baca, huruf besar, kontraksi), soal dari teks yang
  dibuat AI (parse, `speakers`), konten harian yang hilang atau dobel,
  pemutaran suara (autoplay diblokir, suara sesuai gender), frasa lebur yang
  salah terdeteksi (`findGaps`).
