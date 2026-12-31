import type { Metadata, Viewport } from "next";

import TesLevel from "@/components/features/tes-level/TesLevel";
import Analitik from "@/components/shared/analitik";
import { SITUS } from "@/const/situs.constant";
import { ROUTES } from "@/routes";

const title = "Tes Level Bahasa Inggris Gratis, Tanpa Daftar | GoodEnglish";

export const metadata: Metadata = {
  metadataBase: new URL(SITUS),
  title,
  description:
    "Cek level bahasa Inggrismu dengan 20 soal, sekitar 10 menit. Gratis dan tanpa daftar. Hasilnya perkiraan, misalnya A2–B1, lengkap dengan pembahasannya.",
  alternates: { canonical: ROUTES.TES_LEVEL },
  // Yang terlihat waktu hasilnya dikirim ke teman.
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "GoodEnglish",
    url: ROUTES.TES_LEVEL,
    title,
    description: "20 soal, sekitar 10 menit. Gratis, tanpa daftar.",
    images: [
      {
        url: "/landing/pratinjau-tes-level.jpg",
        width: 1200,
        height: 630,
        alt: "Gegi di anak tangga pertama dari lima level, A1 sampai C1.",
      },
    ],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#fdfcf9" };

/** Terbuka untuk siapa saja, juga yang sudah masuk. */
const TesLevelPage = () => (
  <>
    <TesLevel />
    <Analitik />
  </>
);

export default TesLevelPage;
