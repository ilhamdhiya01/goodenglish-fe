import "./globals.css";

import type { Metadata, Viewport } from "next";
import {
  Caveat,
  DM_Sans,
  IBM_Plex_Mono,
  Nunito,
  Patrick_Hand,
  Plus_Jakarta_Sans,
  Shrikhand,
  Space_Mono,
} from "next/font/google";
import { Toaster } from "react-hot-toast";

import QueryProvider from "@/components/providers/QueryProvider";
import ServiceWorkerRegister from "@/components/providers/ServiceWorkerRegister";
import ConfirmDialog from "@/components/ui/confirm-dialog";
import { INSTALL_SCRIPT } from "@/lib/install/install";
import { THEME_SCRIPT } from "@/lib/theme/theme";

export const metadata: Metadata = {
  title: "GoodEnglish",
  other: { google: "notranslate" },
  // iPhone "Add to Home Screen" (Safari ignores most of the web manifest);
  // the icon is app/apple-icon.png. The tab icons are app/icon1.png (32px)
  // and app/icon2.png (16px).
  appleWebApp: {
    capable: true,
    title: "GoodEnglish",
    statusBarStyle: "default",
  },
};

// Colors the installed app's title bar / Android status bar (Terang's frame
// cream, --color-chrome; lib/theme/theme.ts updates it per theme).
// viewportFit "cover" lets env(safe-area-inset-*) report the iPhone notch and
// home bar, which the fixed bottom controls pad around.
export const viewport: Viewport = {
  themeColor: "#f3f1ea",
  viewportFit: "cover",
};

// Self-hosted by next/font. Nunito is a variable font, so one file per style
// covers every weight the UI uses (500–700); --font-sans in globals.css reads
// these variables.
// Only latin is preloaded; latin-ext (IPA symbols in Pelafalan) stays in the
// CSS and loads when such a character shows.
const nunito = Nunito({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-nunito",
  display: "swap",
});

// Terang on desktop/tablet (--font-sans in globals.css at ≥700px); phones
// keep Nunito.
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-jakarta",
  display: "swap",
});

// Only for access tokens (ge_…).
const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
  preload: false,
});

// Retro theme only (--font-sans / --font-display / --font-label in
// globals.css). Not preloaded: the browser fetches them only when the Retro
// theme uses them.
const dmSans = DM_Sans({
  subsets: ["latin", "latin-ext"],
  variable: "--font-dm-sans",
  display: "swap",
  preload: false,
});
const shrikhand = Shrikhand({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-shrikhand",
  display: "swap",
  preload: false,
});
const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
  display: "swap",
  preload: false,
});

// Buku tulis theme only: handwriting for headings (Caveat) and text (Patrick
// Hand). Not preloaded, like the Retro fonts.
const caveat = Caveat({
  subsets: ["latin", "latin-ext"],
  weight: "700",
  variable: "--font-caveat",
  display: "swap",
  preload: false,
});
const patrickHand = Patrick_Hand({
  subsets: ["latin", "latin-ext"],
  weight: "400",
  variable: "--font-patrick-hand",
  display: "swap",
  preload: false,
});

const RootLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => (
  <html
    lang="id"
    translate="no"
    className={`notranslate ${nunito.variable} ${jakarta.variable} ${plexMono.variable} ${shrikhand.variable} ${spaceMono.variable} ${dmSans.variable} ${caveat.variable} ${patrickHand.variable}`}
    // THEME_SCRIPT sets data-theme before React hydrates.
    suppressHydrationWarning
  >
    <head>
      <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      <script dangerouslySetInnerHTML={{ __html: INSTALL_SCRIPT }} />
    </head>
    <body>
      <QueryProvider>{children}</QueryProvider>
      <Toaster position="top-right" />
      <ConfirmDialog />
      <ServiceWorkerRegister />
    </body>
  </html>
);

export default RootLayout;
