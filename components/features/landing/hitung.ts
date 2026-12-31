import { isInAppBrowser } from "@/lib/helpers/in-app-browser.helper";
import type { LandingEvent } from "@/lib/types/admin.types";
import { API_LANDING_EVENTS } from "@/routes";

export type Peristiwa = LandingEvent;

const terkirim = new Set<Peristiwa>();

/** Menambah satu ke jumlah hari ini di BE, paling banyak sekali per halaman
 * dibuka. Yang dikirim hanya nama peristiwanya dan jenis browsernya. Google
 * Analytics, kalau terpasang, menghitung kunjungannya sendiri. */
export const hitung = (peristiwa: Peristiwa) => {
  if (terkirim.has(peristiwa)) return;
  terkirim.add(peristiwa);
  if (peristiwa !== "visit") window.gtag?.("event", peristiwa);
  navigator.sendBeacon?.(
    API_LANDING_EVENTS,
    new Blob(
      [
        JSON.stringify({
          event: peristiwa,
          inApp: isInAppBrowser(navigator.userAgent),
        }),
      ],
      { type: "application/json" },
    ),
  );
};
