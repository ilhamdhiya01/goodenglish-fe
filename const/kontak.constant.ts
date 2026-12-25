/** Nomor WhatsApp admin dalam format internasional tanpa "+", misalnya
 * "62812…". Selama kosong, tombol "Hubungi admin" di Simulasi tidak tampil, dan
 * "Minta akses" di landing page membuka pesan yang disalin sendiri. */
export const WA_ADMIN = "";

export interface DataPemilik {
  wa: string;
  /** Misalnya "Rp… per bulan". */
  biaya: string;
  /** Masa berlaku token, misalnya "6 bulan". */
  masaBerlaku: string;
  /** Misalnya "biasanya di hari yang sama". */
  lamaBalasan: string;
  /** `foto`: alamat di public/, misalnya "/landing/pembuat.webp". */
  pembuat: { nama: string; cerita: string; foto: string };
  /** Penanggung jawab data pribadi dan cara menghubunginya. */
  privasi: string;
}

/** Isi landing page yang hanya diketahui pemilik. Yang kosong tidak
 * ditampilkan. */
export const DATA_PEMILIK: DataPemilik = {
  wa: WA_ADMIN,
  biaya: "",
  masaBerlaku: "",
  lamaBalasan: "",
  pembuat: { nama: "", cerita: "", foto: "" },
  privasi: "",
};
