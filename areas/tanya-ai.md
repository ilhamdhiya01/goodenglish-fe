# Tanya AI

Chat Tanya AI (panel kanan di layar lebar, layar penuh di HP), chip kata dari
kartu, riwayat percakapan, kuota, dan cek kalimat pelajar yang mengisi Buku
kesalahanku.

## Lingkup

- `components/features/ai/`
- `stores/useAiChatStore.ts`
- `lib/hooks/ai/`
- `lib/helpers/ai-suggestions.helper.ts`
- `lib/types/ai.types.ts`
- `lib/types/ai-settings.types.ts`
- `../goodenglish-be/src/modules/ai/`
- `e2e/ai.spec.ts`

Bersama: pengaturan AI di admin (`components/features/admin/AiSettingsCard/`,
`app/admin/ai/`, [admin](admin.md)); kategori kesalahan dan aturan Cheat sheet
([kesalahan](kesalahan.md), [grammar](grammar.md)).

## Aturan dan keputusan

- Model: Gemini utama, Ollama cadangan (`ai-router.service.ts`).
- Keamanan: jangan buka port 11434 ke publik; jangan tampilkan, salin, atau
  simpan isi `.env`, API key, atau auth key; jangan hapus/ganti key Gemini
  yang tersimpan. Perubahan di VPS: cadangkan dan tunjukkan diff dulu; minta
  izin sebelum restart container produksi.
- Cek kalimat: model mengakhiri jawaban dengan penanda `<<<CEK` + satu JSON
  (`check-block.ts`). Penanda dikenali longgar (`<<CEK`, `<<<<CEK`) karena
  Gemini kadang salah menulisnya; jawaban tersimpan dibersihkan lagi saat
  riwayat dibaca (`withoutCheckBlock`).
- Pulihkan percakapan terakhir tidak boleh menghapus chip kata yang baru
  dipilih, dan tidak menimpa chat yang sudah dimulai.
- Jatah habis: `JatahHabis` (`components/features/coba/`), dipakai juga Main peran.
  Token coba gratis juga melihat jatah Premium dan tautan ke `/coba`.
- Jawaban AI tampil sebagai teks biasa tanpa Gegi di samping pesan.

## Tes

- Unit FE: `components/features/ai/**/__tests__/`, `lib/hooks/ai/__tests__/`.
- Unit BE: `src/modules/ai/*.spec.ts` (`npx jest src/modules/ai`).
- E2E: `ai.spec.ts`.

## Fokus audit

- Kebocoran blok tersembunyi, prompt injection dari konteks kartu, kuota
  (hari WIB), fallback model saat gagal, stream yang terputus, data
  percakapan milik token lain.
