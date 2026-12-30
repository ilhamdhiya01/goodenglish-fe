/** Bagian halaman yang ditautkan dari kepala dan kaki halaman. */
export const menu = (simulasi: boolean): [id: string, nama: string][] => [
  ["cara-kerja", "Cara kerja"],
  ["situasi", "Contoh obrolan"],
  ["harga", "Harga"],
  ["sehari", "Isi aplikasi"],
  ...(simulasi ? [["simulasi", "Simulasi tes"] as [string, string]] : []),
  ["tanya", "Tanya jawab"],
];
