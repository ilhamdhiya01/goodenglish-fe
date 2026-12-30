import type { IconType } from "react-icons";
import {
  LuAlignLeft,
  LuAudioLines,
  LuBookOpen,
  LuBookOpenText,
  LuChartLine,
  LuClipboardCheck,
  LuClipboardList,
  LuFileText,
  LuHeadphones,
  LuMessageSquare,
  LuRotateCcw,
  LuTriangleAlert,
  LuVolume2,
} from "react-icons/lu";

import { SIMULASI_TAMPIL } from "@/lib/simulasi/daftar-set";
import type { MenuId } from "@/lib/types/session.types";

export type NavGroup = "harian" | "latihan" | "rujukan" | "laporan";

export interface NavItem {
  id: Exclude<MenuId, "ai">;
  path: string;
  label: string;
  /** Shorter label for the phone's bottom nav, where a slot is ~70px wide. */
  shortLabel?: string;
  icon: IconType;
  group: NavGroup;
}

/** Group headings; an unlabelled group after the first is set off by a line. */
export const NAV_GROUP_LABEL: Record<NavGroup, string | null> = {
  harian: null,
  latihan: "Latihan",
  rujukan: "Rujukan",
  laporan: null,
};

// The menus, in order and grouped. One source for the sidebar, the icon
// rail, the phone bottom nav and its "Lainnya" sheet. The path equals the
// MenuId. Latihan follows a Rencana day (Kata → Masuk → Bentuk → Pakai); the
// phone's bottom nav takes the first BOTTOM_NAV_SLOTS of them, with
// BOTTOM_NAV_PINNED in the last slot.
const SEMUA: NavItem[] = [
  {
    id: "plan",
    path: "/plan",
    label: "Rencana",
    icon: LuClipboardList,
    group: "harian",
  },
  {
    id: "review",
    path: "/review",
    label: "Ulang",
    icon: LuRotateCcw,
    group: "harian",
  },
  {
    id: "vocab",
    path: "/vocab",
    label: "Kosakata",
    icon: LuBookOpen,
    group: "latihan",
  },
  {
    id: "reading",
    path: "/reading",
    label: "Bacaan",
    icon: LuBookOpenText,
    group: "latihan",
  },
  {
    id: "listening",
    path: "/listening",
    label: "Menyimak",
    icon: LuHeadphones,
    group: "latihan",
  },
  {
    id: "grammar",
    path: "/grammar",
    label: "Grammar",
    icon: LuAlignLeft,
    group: "latihan",
  },
  {
    id: "ngobrol",
    path: "/ngobrol",
    label: "Ngobrol Live",
    shortLabel: "Ngobrol",
    icon: LuAudioLines,
    group: "latihan",
  },
  {
    id: "scenario",
    path: "/scenario",
    label: "Skenario",
    icon: LuMessageSquare,
    group: "latihan",
  },
  {
    id: "simulasi",
    path: "/simulasi",
    label: "Simulasi tes",
    icon: LuClipboardCheck,
    group: "latihan",
  },
  {
    id: "pronunciation",
    path: "/pronunciation",
    label: "Pelafalan",
    icon: LuVolume2,
    group: "rujukan",
  },
  {
    id: "errors",
    path: "/errors",
    label: "Kesalahan umum",
    icon: LuTriangleAlert,
    group: "rujukan",
  },
  {
    id: "cheatsheet",
    path: "/cheatsheet",
    label: "Cheat sheet",
    icon: LuFileText,
    group: "rujukan",
  },
  {
    id: "progress",
    path: "/progress",
    label: "Progres",
    icon: LuChartLine,
    group: "laporan",
  },
];

export const NAV = SEMUA.filter((n) => n.id !== "simulasi" || SIMULASI_TAMPIL);

/** Bottom-nav slots on a phone before the rest goes into "Lainnya". */
export const BOTTOM_NAV_SLOTS = 4;
/** Always in the bottom nav for a token that has it, in place of the last slot. */
export const BOTTOM_NAV_PINNED: NavItem["id"] = "ngobrol";

export const isActivePath = (pathname: string, path: string) =>
  pathname === path || pathname.startsWith(path + "/");
