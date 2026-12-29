import type { MetadataRoute } from "next";

import { SITUS } from "@/const/situs.constant";

/** Hanya halaman publik yang boleh muncul di Google; /access noindex. */
const sitemap = (): MetadataRoute.Sitemap => [{ url: SITUS }];

export default sitemap;
