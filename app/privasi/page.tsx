import type { Metadata, Viewport } from "next";

import { SIMULASI_DI_LANDING } from "@/components/features/landing/data";
import HalamanPrivasi from "@/components/features/landing/HalamanPrivasi";
import { DATA_PEMILIK } from "@/const/kontak.constant";
import { SITUS } from "@/const/situs.constant";
import { ROUTES } from "@/routes";

export const metadata: Metadata = {
  metadataBase: new URL(SITUS),
  title: "Kebijakan Privasi | GoodEnglish",
  description:
    "Data apa yang disimpan GoodEnglish, dipakai untuk apa, siapa yang bisa melihat, dan cara menghapusnya.",
  alternates: { canonical: ROUTES.PRIVASI },
};

export const viewport: Viewport = { themeColor: "#fdfcf9" };

/** Terbuka untuk siapa saja, juga yang sudah masuk: alamat ini yang dipasang
 * di layar izin login Google. */
const PrivasiPage = () => (
  <HalamanPrivasi
    simulasi={SIMULASI_DI_LANDING}
    penanggung={DATA_PEMILIK.privasi}
  />
);

export default PrivasiPage;
