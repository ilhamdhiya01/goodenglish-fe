import type { MetadataRoute } from "next";

import { SITUS } from "@/const/situs.constant";
import { ROUTES } from "@/routes";

/** Hanya halaman publik yang boleh muncul di Google; /access noindex. */
const sitemap = (): MetadataRoute.Sitemap => [
  { url: SITUS },
  { url: SITUS + ROUTES.TES_LEVEL },
  { url: SITUS + ROUTES.PRIVASI },
];

export default sitemap;
