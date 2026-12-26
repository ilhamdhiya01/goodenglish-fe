// Tanggal "Coba gratis". Masa coba dihitung per tanggal WIB dan berakhir pukul
// 00.00, jadi hari terakhirnya adalah tanggal sebelum `expiresAt`.
import { PILOT } from "@/const/pilot.constant";

import { dayOf } from "./storage.helper";

const WIB = PILOT.defaultTimeZone;
const format = (pilihan: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("id-ID", { timeZone: WIB, ...pilihan });

const HARI = format({ weekday: "long", day: "numeric", month: "long" });
const LENGKAP = format({ day: "numeric", month: "long", year: "numeric" });
const TANGGAL = format({ day: "numeric", month: "long" });
const PENDEK = format({ day: "numeric", month: "short" });

/** Sedetik sebelum `iso`: masih di hari terakhirnya. */
const sebelum = (iso: string) => Date.parse(iso) - 1000;

/** "Rabu, 30 Desember" */
export const hariTerakhir = (iso: string) => HARI.format(sebelum(iso));

/** "30 Maret 2027" */
export const tanggalTerakhir = (iso: string) => LENGKAP.format(sebelum(iso));

/** "30 Des" */
export const tanggalPendek = (iso: string) => PENDEK.format(sebelum(iso));

/** "28–30 Desember" */
export const rentangCoba = (mulai: string, akhir: string) =>
  TANGGAL.formatRange(Date.parse(mulai), sebelum(akhir));

/** Hari yang tersisa, hari ini ikut dihitung; 1 = hari terakhir. */
export const sisaHari = (akhir: string, kini = Date.now()) =>
  dayOf(sebelum(akhir), WIB) - dayOf(kini, WIB) + 1;

/** Hari coba ke berapa hari `T` (nomor hari belajar); 0 = hari pertama. */
export const hariCobaKe = (mulai: string, T: number) =>
  T - dayOf(Date.parse(mulai), WIB);

/** Nama yang dipakai menyapa. */
export const namaDepan = (label: string) => label.trim().split(/\s+/)[0];
