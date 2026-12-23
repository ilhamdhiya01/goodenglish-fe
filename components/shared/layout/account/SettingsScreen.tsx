"use client";

import React, { useState } from "react";

import TujuanFields from "@/components/features/onboarding/TujuanFields";
import MenuRow from "@/components/shared/patterns/menu-row";
import PhoneScreen from "@/components/ui/phone-screen";
import SectionLabel from "@/components/ui/section-label";
import { tujuanLabel } from "@/const/tujuan.constant";
import { usePengingat } from "@/lib/hooks/usePengingat";
import { jamLabel } from "@/lib/pengingat/pengingat";
import { THEME_OPTIONS } from "@/lib/theme/theme";
import { KOKORO_SPEEDS } from "@/lib/tts/kokoro.types";
import { useAccessStore } from "@/stores/useAccessStore";
import { useTujuan } from "@/stores/usePlanStore";
import { useThemeStore } from "@/stores/useThemeStore";
import { useTtsStore } from "@/stores/useTtsStore";

import { PengingatFields } from "./PengingatFields";
import { ThemeFields, ThemePreview } from "./ThemeFields";
import { VoiceFields } from "./TtsFields";
import type { AccountAction } from "./useAccountActions";

// Pengaturan on a phone when there is no "Lainnya" (four menus or fewer):
// the account actions as rows, in groups. Tujuan, Pengingat, Tema and Suara
// open as their own screen in its place (one dialog, not two stacked).
const GROUPS = [
  { label: "Belajar", ids: ["tujuan", "pengingat", "placement"] },
  { label: "Tampilan & suara", ids: ["theme", "voice"] },
  { label: "Aplikasi & data", ids: ["install", "export", "import"] },
  { label: "Bantuan & akun", ids: ["google", "admin", "logout"] },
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

type SubView = "tujuan" | "pengingat" | "theme" | "voice";
const isSub = (id: string): id is SubView =>
  id === "tujuan" || id === "pengingat" || id === "theme" || id === "voice";

/** Tujuan, Pengingat, Tema and Suara as their own screen (one at a time). */
export const useSettingsSub = () => {
  const [view, setView] = useState<SubView | null>(null);
  const back = () => setView(null);
  const sub =
    view === "tujuan" ? (
      <PhoneScreen title="Tujuan belajar" onBack={back}>
        <TujuanFields onDone={back} />
      </PhoneScreen>
    ) : view === "pengingat" ? (
      <PhoneScreen title="Pengingat belajar" onBack={back}>
        <PengingatFields />
      </PhoneScreen>
    ) : view === "theme" ? (
      <PhoneScreen title="Tema" onBack={back}>
        <ThemeFields />
        <ThemePreview />
      </PhoneScreen>
    ) : view === "voice" ? (
      <PhoneScreen title="Kecepatan suara" onBack={back}>
        <VoiceFields />
      </PhoneScreen>
    ) : null;
  return { sub, open: setView };
};

/** The account actions as rows, in groups (a group without a label has no
 * heading). Also inline in the phone "Lainnya" screen. */
export const SettingsGroups = ({
  actions,
  groups,
  withPlacement,
  onOpen,
  onDone,
}: {
  actions: AccountAction[];
  groups: { label: string; ids: string[] }[];
  withPlacement: boolean;
  onOpen: (view: SubView) => void;
  onDone: () => void;
}) => {
  const pref = useThemeStore((s) => s.pref);
  const tujuan = useTujuan();
  const voice = useVoiceSummary();
  const { status, jam } = usePengingat();
  const googleEmail = useAccessStore((s) => s.session?.googleEmail);
  const sub: Record<string, string> = {
    ...SUB,
    tujuan: tujuanLabel(tujuan),
    pengingat:
      status === "install"
        ? "Pasang aplikasinya dulu"
        : status === "blocked"
          ? "Diblokir di perangkat ini"
          : jam === null
            ? "Mati"
            : `Setiap hari, ${jamLabel(jam)}`,
    theme: THEME_OPTIONS[pref].label,
    voice,
    google: googleEmail ?? "Belum tertaut",
  };
  return groups.map(({ label, ids }) => {
    const rows = ids
      .map((id) => actions.find((a) => a.id === id))
      .filter(
        (a): a is AccountAction =>
          !!a && (a.id !== "placement" || withPlacement),
      );
    if (!rows.length) return null;
    return (
      <div key={label || ids[0]} className="flex flex-col">
        {label && <SectionLabel>{label}</SectionLabel>}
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
              if (isSub(a.id)) return onOpen(a.id);
              onDone();
              a.onSelect();
            }}
          />
        ))}
      </div>
    );
  });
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
  /** An action was picked (Pasang aplikasi, Ekspor progres, …): back to the
   * page itself, so what it starts isn't hidden. */
  onDone?: () => void;
}) => {
  const { sub, open } = useSettingsSub();
  if (sub) return sub;
  return (
    <PhoneScreen title="Pengaturan" onBack={onClose}>
      <SettingsGroups
        actions={actions}
        groups={GROUPS}
        withPlacement={withPlacement}
        onOpen={open}
        onDone={onDone}
      />
    </PhoneScreen>
  );
};

export default SettingsScreen;
