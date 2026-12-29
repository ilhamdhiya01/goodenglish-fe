# Rencana

Rencana harian (orbit langkah per durasi 15/25/40 menit), streak, checkpoint
mingguan, ujian di panel kanan, dan laporan aktivitas yang menjadi dasar
penilaiannya.

## Lingkup

- `app/(main)/plan/`
- `components/features/plan/`
- `components/shared/layout/right-panel/TodayPane.tsx`
- `components/shared/layout/today-bar/`
- `lib/rencana/`
- `const/rencana.config.ts`
- `const/plan.constant.ts`
- `lib/helpers/streak.helper.ts`
- `lib/helpers/sapaan.helper.ts`
- `lib/helpers/activity.helper.ts`
- `lib/helpers/active-time.helper.ts`
- `lib/hooks/useToday.ts`
- `stores/usePlanStore.ts`
- `stores/useLaporanStore.ts`
- `stores/useActivityStore.ts`
- `lib/types/plan.types.ts`
- `lib/types/activity.types.ts`
- `../goodenglish-be/src/modules/rencana/`
- `../goodenglish-be/src/modules/laporan/`
- `../goodenglish-be/src/common/rencana.config.ts`
- `e2e/rencana.spec.ts`
- `e2e/plan-review.spec.ts`

Bersama: admin Peta minggu (`components/features/admin/PetaMingguManager/`,
[admin](admin.md)); `ExamPart` di TodayPane ([ujian](ujian.md)).

## Aturan dan keputusan

- Langkah didefinisikan sebagai data (`LANGKAH` di `const/rencana.config.ts`).
  Evaluator `lib/rencana/evaluasi.ts` hanya membaca laporan aktivitas.
- Jenis laporan baru wajib didaftarkan di `lib/rencana/rencana.contract.ts`
  dan benar-benar dikirim dari file `berkas`-nya; tes kontrak memeriksanya.
  BE menyimpan `jenis` sebagai teks bebas, jadi tidak perlu perubahan BE.
- Latihan grammar harian (`latihan-harian.ts`): satu set × satu tahap per
  hari, rotasi tetap per level dan tanggal hari kerja, sama untuk semua
  pelajar. Lulus ≥ 80%, harus satu set habis. Hari berganti = hangus.
- Checkpoint (Kosakata, Grammar, Menyimak, Tugas nyata): bisa dikerjakan
  kapan saja selama minggu aktif dan tampil setiap hari. Grammar = latihan
  harian lulus di 3 hari. Tugas nyata = Main peran penuh dengan misi
  tercapai (ringkasan sudah dihapus).
- `TodayChecks` dipakai di panel kanan desktop dan di halaman Rencana di HP;
  jangan buat versi terpisah.
- Peta minggu admin hanya mengatur skenario; topik grammar tidak lagi dipakai.
- Langkah Ulang selesai di 20 kartu (`ulangSelesai`) atau saat antreannya
  habis, walaupun batas hariannya 30 (`ulangKartu`).
- Langkah Kata boleh dilewati (`lewati` di `LANGKAH`, teks tombolnya di sana)
  bila kata minggu ini habis atau kartu Ulang hari itu lebih dari 30
  (`antreanPenuh` di `useRencana`, termasuk kartu yang sudah dijawab). Tanpa
  ini antrean pelajar yang rajin tidak pernah habis. Yang sudah dilewati
  tetap selesai sampai hari berganti dan dihitung untuk streak.
- Token coba gratis tidak memakai hari kalender: `HARI_COBA` di
  `const/rencana.config.ts` mengisi hari 1–3 dengan langkah Senin, Kamis, lalu
  Rabu, supaya yang mulai di akhir pekan tidak melihat Rencana yang hampir kosong.
- Kuis kesalahan 5 soal: di hari tanpa kartu jatuh tempo menggantikan Ulang
  (`pengganti: true`, mencentang Ulang). Dari langkah "Kata" hari Jumat
  (`/review?kuis=1`) kuis tampil duluan dan kartu jatuh tempo menyusul;
  kalau masih ada kartu, laporannya `pengganti: false` dan hanya mencentang
  Kata. Laporan lama tanpa tanda dihitung pengganti.
- Gegi menyapa (`sapaan.helper.ts`, `Sapaan`): dihitung hanya dari
  `plan.days`, setelah laporan dimuat. Prioritas: balik (≥7 hari tanpa
  langkah, lembar ke Ulang biasa) > streak ≥2 putus dalam 7 hari > tonggak
  7/30/100 > hari selesai > sore ≥17.00 (zona token) tanpa langkah. Paling
  banyak satu per hari; × menutup sampai besok di semua perangkat
  (`sapaan` di dokumen `guide` milik token).
  Tiap balon punya satu ikon sewarna (`Ikon`).
  Gegi di inti orbit memakai mood sapaan; saat Pakai kalimat dicek: berpikir.
- Orbit (`OrbitRing`) bisa digeser ke samping dengan jari atau mouse: 40px
  sudah pindah satu langkah, geser ke atas/bawah tetap menggulir halaman.
  Scroll wheel sengaja tidak memutar orbit.

## Tes

- Unit: `lib/rencana/__tests__/` (evaluasi, kontrak, latihan-harian,
  laporan-sync), `components/features/plan/**/__tests__/`,
  `lib/helpers/__tests__/` (streak, activity, active-time, learning-day,
  dev-day).
- E2E: `rencana.spec.ts`, `plan-review.spec.ts`, `shell.spec.ts` (panel kanan).

## Fokus audit

- Hari dan zona waktu (WIB, akhir pekan, pergantian minggu), langkah yang
  tercentang tanpa laporan yang sah, laporan yang dikirim tapi tidak dinilai,
  kontrak FE/BE, angka streak.
