// Pelajar sering berhenti di tengah kalimat untuk mencari kata. AI yang hanya
// menghitung lamanya diam lalu menyahut di situ (8 dari 20 jawabannya di satu
// obrolan pemilik, Des 2026), jadi teksnya ikut dilihat.

/** Belum selesai walaupun ditulis dengan titik. */
const MASIH =
  /\b(let me think|wait|hold on|um+|uh+|hmm+|and|but|or|because|the|an?|my|and yeah|you know|i mean|i think|sebentar|tunggu|apa ya|dan|tapi|karena)$/i;

/** Kalimatnya belum selesai. Model tulisnya memberi titik atau tanda tanya
 * hanya di akhir kalimat yang utuh. */
export const masihMikir = (teks: string): boolean => {
  const t = teks.trim();
  if (!t || /[?!]$/.test(t)) return false;
  return !/[^.]\.$/.test(t) || MASIH.test(t.slice(0, -1));
};
