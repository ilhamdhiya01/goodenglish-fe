"use client";

import { useRouter } from "next/navigation";
import React, { useId, useState } from "react";
import type { IconType } from "react-icons";
import {
  LuBell,
  LuDownload,
  LuGraduationCap,
  LuKeyRound,
  LuLink,
  LuLogOut,
  LuPalette,
  LuSmartphone,
  LuTarget,
  LuUpload,
  LuVolume2,
  LuX,
} from "react-icons/lu";

import TujuanFields from "@/components/features/onboarding/TujuanFields";
import Card from "@/components/ui/card";
import IconButton from "@/components/ui/icon-button";
import Modal from "@/components/ui/modal";
import {
  exportProgress,
  importProgressFile,
} from "@/lib/helpers/progress-export.helper";
import { useLogout } from "@/lib/hooks/auth/useLogout";
import { useProviders } from "@/lib/hooks/auth/useProviders";
import { useInstallOffer } from "@/lib/hooks/useInstallOffer";
import { usePengingat } from "@/lib/hooks/usePengingat";
import { toast } from "@/lib/toast";
import { ROUTES } from "@/routes";
import { useAccessStore } from "@/stores/useAccessStore";
import { confirmDialog } from "@/stores/useConfirmStore";
import { useTestRunStore } from "@/stores/useTestRunStore";

import { GoogleDialog } from "./GoogleFields";
import { PengingatDialog } from "./PengingatFields";
import { ThemeDialog } from "./ThemeFields";
import { VoiceFields } from "./TtsFields";

export interface AccountAction {
  id: string;
  label: string;
  icon: IconType;
  onSelect: () => void;
  tone?: "default" | "bad";
  disabled?: boolean;
}

// The device/account actions that used to be icons in the header: install,
// export, import, learning goal, reminder, voice, theme, admin dashboard, sign out. Shown in the ⋯ menu on
// a computer and in the "Lainnya" sheet on a phone. `extras` (the hidden
// file input and the goal, reminder, voice and theme dialogs) must be rendered once by the caller.
export const useAccountActions = () => {
  const router = useRouter();
  const isAdmin = useAccessStore((s) => s.session?.role === "admin");
  const { handleLogout, isLoggingOut } = useLogout();
  // The browser's install, or the iPhone / iPad steps.
  const { way: installWay, offer: install } = useInstallOffer();
  const fileId = useId();
  const [voiceOpen, setVoiceOpen] = useState(false);
  const [themeOpen, setThemeOpen] = useState(false);
  const [tujuanOpen, setTujuanOpen] = useState(false);
  const [googleOpen, setGoogleOpen] = useState(false);
  const [pengingatOpen, setPengingatOpen] = useState(false);
  const { status: pengingat } = usePengingat();
  const google = useProviders()?.google;

  const actions = (
    [
      !!installWay && {
        id: "install",
        label: "Pasang aplikasi",
        icon: LuSmartphone,
        onSelect: install,
      },
      {
        id: "export",
        label: "Ekspor progres",
        icon: LuDownload,
        onSelect: exportProgress,
      },
      {
        id: "import",
        label: "Impor progres",
        icon: LuUpload,
        onSelect: () => document.getElementById(fileId)?.click(),
      },
      {
        id: "tujuan",
        label: "Tujuan belajar",
        icon: LuTarget,
        onSelect: () => setTujuanOpen(true),
      },
      pengingat !== "none" && {
        id: "pengingat",
        label: "Pengingat belajar",
        icon: LuBell,
        onSelect: () => setPengingatOpen(true),
      },
      {
        id: "placement",
        label: "Tes penempatan",
        icon: LuGraduationCap,
        onSelect: () => useTestRunStore.getState().open({ kind: "placement" }),
      },
      {
        id: "voice",
        label: "Kecepatan suara",
        icon: LuVolume2,
        onSelect: () => setVoiceOpen(true),
      },
      {
        id: "theme",
        label: "Tema",
        icon: LuPalette,
        onSelect: () => setThemeOpen(true),
      },
      !!google && {
        id: "google",
        label: "Akun Google",
        icon: LuLink,
        onSelect: () => setGoogleOpen(true),
      },
      isAdmin && {
        id: "admin",
        label: "Dashboard admin",
        icon: LuKeyRound,
        onSelect: () => router.push(ROUTES.ADMIN_TOKENS),
      },
      {
        id: "logout",
        label: "Keluar",
        icon: LuLogOut,
        tone: "bad" as const,
        disabled: isLoggingOut,
        onSelect: () => handleLogout(),
      },
    ] as (AccountAction | false)[]
  ).filter((a): a is AccountAction => !!a);

  const extras = (
    <>
      <input
        id={fileId}
        type="file"
        accept=".json,application/json"
        aria-label="Impor progres dari file"
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f)
            importProgressFile(
              f,
              (msg) =>
                msg.startsWith("Progres diimpor")
                  ? toast.success(msg)
                  : toast.error(msg),
              {
                requireExam: !!useAccessStore.getState().session?.requireExam,
                confirm: (message) =>
                  confirmDialog({
                    title: "Impor progres?",
                    message,
                    confirmLabel: "Impor",
                  }),
              },
            );
          e.target.value = "";
        }}
      />
      {voiceOpen && (
        <Modal label="Kecepatan suara" onClose={() => setVoiceOpen(false)}>
          <Card pad="lg">
            {/* Applies at once, like Tema: a close button, no "Selesai". */}
            <div className="flex items-center justify-between gap-3">
              <span className="text-xl leading-[26px] font-bold">
                Kecepatan suara
              </span>
              <IconButton
                aria-label="Tutup"
                title="Tutup"
                onClick={() => setVoiceOpen(false)}
              >
                <LuX aria-hidden size={18} />
              </IconButton>
            </div>
            <VoiceFields />
          </Card>
        </Modal>
      )}
      {pengingatOpen && (
        <PengingatDialog onClose={() => setPengingatOpen(false)} />
      )}
      {themeOpen && <ThemeDialog onClose={() => setThemeOpen(false)} />}
      {googleOpen && <GoogleDialog onClose={() => setGoogleOpen(false)} />}
      {tujuanOpen && (
        <Modal
          label="Ganti tujuan belajar"
          size="wide"
          onClose={() => setTujuanOpen(false)}
        >
          <Card pad="lg">
            <div className="flex items-center justify-between gap-3">
              <span className="text-xl leading-[26px] font-bold">
                Ganti tujuan belajar
              </span>
              <IconButton
                aria-label="Tutup"
                title="Tutup"
                onClick={() => setTujuanOpen(false)}
              >
                <LuX aria-hidden size={18} />
              </IconButton>
            </div>
            <TujuanFields onDone={() => setTujuanOpen(false)} />
          </Card>
        </Modal>
      )}
    </>
  );

  return { actions, extras };
};
