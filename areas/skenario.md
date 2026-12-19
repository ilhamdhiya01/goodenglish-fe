# Skenario & Main peran

Skenario minggu ini (dialog dan frasa kunci) dan Main peran dengan AI: misi,
giliran, ringkasan, rekam suara.

## Lingkup

- `app/(main)/scenario/`
- `components/features/scenario/`
- `components/features/roleplay/`
- `lib/content/roleplay.ts`
- `lib/helpers/roleplay.helper.ts`
- `lib/helpers/scenario.helper.ts`
- `lib/hooks/roleplay/`
- `lib/hooks/useSttLanguage.ts`
- `lib/hooks/useVoiceRecorder.ts`
- `stores/useRoleplayStore.ts`
- `lib/types/roleplay.types.ts`
- `lib/types/scenario.types.ts`
- `../goodenglish-be/src/modules/roleplay/`
- `../goodenglish-be/src/modules/stt/`
- `e2e/roleplay.spec.ts`
- `e2e/roleplay-mic.spec.ts`

Bersama: skenario per minggu dari Peta minggu ([rencana](rencana.md),
[admin](admin.md)).

## Aturan dan keputusan

- Main peran penuh = 12 giliran. Main peran penuh dengan misi tercapai pada
  skenario minggu ini meluluskan checkpoint Tugas nyata.
- Skenario minggu kosong di peta jatuh ke rotasi otomatis
  (`skenarioBergilir`), hanya di antara skenario level itu yang cocok dengan
  tujuan belajar (`tujuan` di `raw/extras.js`; tanpa tag = semua tujuan;
  tidak ada yang cocok = semua skenario level). Pilihan admin di peta hanya
  dipakai kalau cocok dengan tujuan pelajar.
- Level C1 (`adv`) punya 7 skenario (contract, badnews, mediate,
  interview-media, policy, complaint-formal, culture-talk); setiap tujuan
  tercakup minimal 3 kali, dijaga `roleplay.test.ts`.

## Tes

- Unit: `lib/content/__tests__/roleplay.test.ts`,
  `lib/hooks/__tests__/` (useSttLanguage, useVoiceRecorder), BE
  `src/modules/roleplay/*.spec.ts`, `src/modules/stt/*.spec.ts`.
- E2E: `roleplay.spec.ts`, `roleplay-mic.spec.ts`.

## Fokus audit

- Penilaian misi, parse jawaban AI, kuota, rekaman yang gagal atau terlalu
  besar, bahasa STT, giliran yang dobel saat jaringan putus.
