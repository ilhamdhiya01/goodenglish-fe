# Menyimak

Menu Menyimak: satu audio (percakapan/pengumuman/pesan suara) dikerjakan
berlapis dalam 5 langkah; konten harian dan mingguan dari server. Bunyi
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

- Konten harian dibuat server per hari WIB dan tampil `DAILY_KEEP_DAYS` hari.
- Satu audio = 5 langkah: Dengar isi (soal 1, inti) → Dengar detail (soal
  2–3) → Tangkap kata (frasa yang dilebur, bisa dilewati bila tidak ada) →
  Dikte (satu baris, dipilih otomatis: baris terdekat 9 kata) → Hasil.
  Urutan dan nama langkah di `audio-flow.helper.ts` (`stepsOf`, `STEP_NAME`).
- Daftar frasa lebur (`REDUCED`) di `audio-flow.helper.ts` harus sama dengan
  `REDUCED` di BE `listening.prompts.ts`. Ubah keduanya bersamaan.
- Pembicara: kolom `speakers` (nama + gender) dan `note` per baris dari BE.
  Suara ikut gender, wajah ikut suara. Item lama tanpa `speakers` →
  "Pembicara A/B".
- Soal baru berbahasa Indonesia, tetap 4 pilihan (dipakai ulang di ujian).
- Beranda: dialog hari ini jadi kartu utama, kalau tidak ada monolog hari
  ini (`homeAudio`); sisanya di "Audio minggu ini"/"Audio sebelumnya".
- Selesai satu audio (`finishAudio`) melapor `dengar_selesai` dan
  `dikte_selesai`; dikte < 100% menambah kesalahan (sumber "Dikte").
- Checkpoint Menyimak: dikte satu audio minimal 80% kata benar
  (`DIKTE_PASS`). Tipis: hanya satu kalimat.
- URL lama `/listening/dikte` dan `/listening/dengar` dialihkan ke
  `/listening`; `/listening/bunyi` ke `/pronunciation?bagian=bunyi`.
- Warna gelembung chat dari token tema (`bubble-a/b`, `wave-a/b`).
- Tujuan belajar: kolom `goal` (NULL = semua tujuan). Konten harian dibuat
  per level × tujuan. Pelajar melihat konten NULL dan konten tujuannya; konten
  khusus tujuan menggantikan konten NULL di tempat yang sama (`preferGoal` di
  BE `src/common/tujuan.ts`): harian per hari + tipe, mingguan per minggu +
  tipe (dialog/monolog).

## Tes

- Unit: `lib/helpers/__tests__/` (listening, audio-flow, dictation,
  minimal-pairs), `stores/__tests__/useListeningStore.test.ts`,
  `components/features/listening/**/__tests__/`, BE
  `src/modules/listening/*.spec.ts`.
- E2E: `listening.spec.ts` (alur 5 langkah, Keluar, URL lama, Bunyi mirip
  di Pelafalan, axe), `themes.spec.ts` (layar `/listening/li1`).

## Fokus audit

- Penilaian dikte (tanda baca, huruf besar, kontraksi), soal dari teks yang
  dibuat AI (parse, `speakers`), konten harian yang hilang atau dobel,
  pemutaran suara (autoplay diblokir, suara sesuai gender), frasa lebur yang
  salah terdeteksi (`findGaps`).
