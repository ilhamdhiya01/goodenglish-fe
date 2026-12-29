import type { Metadata, Viewport } from "next";

import { SIMULASI_DI_LANDING } from "@/components/features/landing/data";
import { DATA_TERSTRUKTUR } from "@/components/features/landing/dataTerstruktur";
import Landing from "@/components/features/landing/Landing";
import { DATA_PEMILIK } from "@/const/kontak.constant";
import { SITUS } from "@/const/situs.constant";

const title = "GoodEnglish: latihan ngomong Inggris dengan AI";
const description =
  "Ngobrol dengan AI, lihat koreksinya, ulangi yang salah sampai kamu kuasai.";

export const metadata: Metadata = {
  metadataBase: new URL(SITUS),
  title,
  description,
  alternates: { canonical: "/" },
  // Pratinjau saat link dibagikan. WhatsApp mengabaikan gambar di atas 300 KB,
  // dan menyimpan yang lama: gambar baru perlu nama baru.
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "GoodEnglish",
    url: "/",
    title,
    description,
    images: [
      {
        url: "/landing/pratinjau.jpg",
        width: 1200,
        height: 630,
        alt: "Gegi membetulkan “I want two latte” menjadi “I want two lattes”.",
      },
    ],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#fdfcf9" };

/** Untuk yang belum masuk; yang punya sesi dialihkan proxy.ts ke /plan. */
const RootPage = () => (
  <>
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(DATA_TERSTRUKTUR).replace(/</g, "\\u003c"),
      }}
    />
    <Landing data={DATA_PEMILIK} simulasi={SIMULASI_DI_LANDING} />
  </>
);

export default RootPage;
