import type { MetadataRoute } from "next";

import { SITUS } from "@/const/situs.constant";

// /access sengaja tidak diblokir: Google harus bisa membukanya untuk membaca
// noindex-nya. /api/ ditutup supaya crawler tidak mengikuti tombol "Coba
// gratis" ke halaman masuk Google.
const robots = (): MetadataRoute.Robots => ({
  rules: { userAgent: "*", allow: "/", disallow: "/api/" },
  sitemap: `${SITUS}/sitemap.xml`,
});

export default robots;
