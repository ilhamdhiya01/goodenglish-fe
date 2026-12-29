import { useCallback, useState } from "react";

import { aturPengaturan, pengaturan } from "@/lib/helpers/pengaturan.helper";

// The language the learner speaks into the Main peran mic: EN by default,
// ID when they answer in Indonesian. Whisper is told which one (never
// auto-detected: short answers are often detected wrong). Kept with the token.

export type SttLanguage = "en" | "id";

const read = (): SttLanguage => (pengaturan().mikrofon === "id" ? "id" : "en");

export const useSttLanguage = () => {
  const [language, setLanguage] = useState<SttLanguage>(read);
  const set = useCallback((l: SttLanguage) => {
    setLanguage(l);
    aturPengaturan({ mikrofon: l });
  }, []);
  return [language, set] as const;
};
