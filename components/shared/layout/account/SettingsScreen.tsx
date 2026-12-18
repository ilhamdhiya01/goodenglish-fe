"use client";

import React, { useState } from "react";

import TujuanFields from "@/components/features/onboarding/TujuanFields";
import MenuRow from "@/components/shared/patterns/menu-row";
import PhoneScreen from "@/components/ui/phone-screen";
import SectionLabel from "@/components/ui/section-label";
import { tujuanLabel } from "@/const/tujuan.constant";
import { THEME_OPTIONS } from "@/lib/theme/theme";
import { KOKORO_SPEEDS } from "@/lib/tts/kokoro.types";
import { useAccessStore } from "@/stores/useAccessStore";
import { useTujuan } from "@/stores/usePlanStore";
import { useThemeStore } from "@/stores/useThemeStore";
import { useTtsStore } from "@/stores/useTtsStore";

import { ThemeFields, ThemePreview } from "./ThemeFields";
import { VoiceFields } from "./TtsFields";
import type { AccountAction } from "./useAccountActions";

// Pengaturan on a phone: the account actions as rows, in groups. Tujuan
// belajar, Tema and Suara open as their own screen inside it (one dialog,
// not two stacked).
const GROUPS = [
  { label: "Belajar", ids: ["tujuan", "placement"] },
  { label: "Tampilan & suara", ids: ["theme", "voice"] },
  { label: "Aplikasi & data", ids: ["install", "export", "import"] },
  { label: "Bantuan & akun", ids: ["guide", "google", "admin", "logout"] },
];
const TITLE: Record<string, string> = {
  voice: "Kecepatan suara",
};
const SUB: Record<string, string> = {
  install: "Buka GoodEnglish dari layar utama HP",
  export: "Simpan cadangan ke file",
  import: "Pulihkan dari file cadangan",
  guide: "Tur singkat cara memakai aplikasi",
  admin: "Hanya untuk admin",
};

const useVoiceSummary = () => {
  const speed = useTtsStore((s) => s.speed);
  return KOKORO_SPEEDS.find(([v]) => v === speed)?.[1] ?? "";
};

const SettingsScreen = ({
  actions,
  withPlacement,
  onClose,
  onDone = onClose,
}: {
  actions: AccountAction[];
  /** Tes penempatan lives in Lainnya; here only when there is no Lainnya. */
  withPlacement: boolean;
  /** Back (‹): to where it was opened from. */
  onClose: () => void;
  /** An action was picked (Lihat panduan, Pasang aplikasi, …): back to the
   * page itself, Lainnya included, so what it starts isn't hidden. */
  onDone?: () => void;
}) => {
  const [view, setView] = useState<"menu" | "tujuan" | "theme" | "voice">(
    "menu",
  );
  const pref = useThemeStore((s) => s.pref);
  const tujuan = useTujuan();
  const voice = useVoiceSummary();
  const googleEmail = useAccessStore((s) => s.session?.googleEmail);

  if (view === "tujuan")
    return (
      <PhoneScreen title="Tujuan belajar" onBack={() => setView("menu")}>
        <TujuanFields onDone={() => setView("menu")} />
      </PhoneScreen>
    );
  if (view === "theme")
    return (
      <PhoneScreen title="Tema" onBack={() => setView("menu")}>
        <ThemeFields />
        <ThemePreview />
      </PhoneScreen>
    );
  if (view === "voice")
    return (
      <PhoneScreen title="Kecepatan suara" onBack={() => setView("menu")}>
        <VoiceFields />
      </PhoneScreen>
    );

  const sub: Record<string, string> = {
    ...SUB,
    tujuan: tujuanLabel(tujuan),
    theme: THEME_OPTIONS[pref].label,
    voice,
    google: googleEmail ?? "Belum tertaut",
  };
  return (
    <PhoneScreen title="Pengaturan" onBack={onClose}>
      {GROUPS.map(({ label, ids }) => {
        const rows = ids
          .map((id) => actions.find((a) => a.id === id))
          .filter(
            (a): a is AccountAction =>
              !!a && (a.id !== "placement" || withPlacement),
          );
        if (!rows.length) return null;
        return (
          <div key={label} className="flex flex-col">
            <SectionLabel>{label}</SectionLabel>
            {rows.map((a) => (
              <MenuRow
                key={a.id}
                icon={a.icon}
                title={TITLE[a.id] ?? a.label}
                sub={sub[a.id]}
                tone={a.tone}
                disabled={a.disabled}
                trailing={a.tone === "bad" ? null : undefined}
                onClick={() => {
                  if (a.id === "tujuan" || a.id === "theme" || a.id === "voice")
                    return setView(a.id);
                  onDone();
                  a.onSelect();
                }}
              />
            ))}
          </div>
        );
      })}
    </PhoneScreen>
  );
};

export default SettingsScreen;
