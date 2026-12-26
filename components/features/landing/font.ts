import { Gabarito } from "next/font/google";

/** Judul landing page dan layar /coba. Font lainnya dari app/layout.tsx. */
export const gabarito = Gabarito({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-gabarito",
  display: "swap",
});
