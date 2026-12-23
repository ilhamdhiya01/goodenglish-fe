"use client";

import classNames from "classnames";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";
import { LuCircleHelp, LuPanelLeft, LuPanelRight } from "react-icons/lu";

import Logo from "@/components/brand/Logo";
import IconButton from "@/components/ui/icon-button";
import { levelName } from "@/const/levels.constant";
import { isActivePath, NAV } from "@/const/nav.constant";
import { useMediaQuery } from "@/lib/hooks/useMediaQuery";
import { useAiChatStore } from "@/stores/useAiChatStore";
import { useGuideStore } from "@/stores/useGuideStore";
import { useJejakStore } from "@/stores/useJejakStore";
import { useLevelStore } from "@/stores/useLevelStore";
import { useShellStore } from "@/stores/useShellStore";

import AccountMenu from "../account/AccountMenu";
import type { AccountAction } from "../account/useAccountActions";
import GlobalSearch from "../global-search";
import LevelPicker from "../level-picker";
import JejakHalaman from "./JejakHalaman";

interface DesktopBarProps {
  actions: AccountAction[];
  /** The token has something for the right panel. */
  hasPanel: boolean;
}

// ≥700px: one bar across the whole frame (three-column layout). Left: the
// sidebar toggle (≥1100px), the logo and where you are ("/ Level /
// Halaman");
// middle: search; right: level, the right panel toggle, guide, account
// menu.
const DesktopBar = React.memo(({ actions, hasPanel }: DesktopBarProps) => {
  const pathname = usePathname();
  const sideOpen = useShellStore((s) => s.sideOpen);
  const setSideOpen = useShellStore((s) => s.setSideOpen);
  const rightOpen = useShellStore((s) => s.rightOpen);
  const overlayOpen = useShellStore((s) => s.overlayOpen);
  const wide = useMediaQuery("(min-width: 68.75rem)");
  // ≥1100px the panel is a column (remembered); narrower it floats.
  const panelOpen = wide ? rightOpen : overlayOpen;
  const togglePanel = () => {
    // Hiding the panel closes Tanya AI with it.
    if (panelOpen) useAiChatStore.getState().setOpen(false);
    if (wide) useShellStore.getState().setRightOpen(!rightOpen);
    else useShellStore.getState().setOverlayOpen(!overlayOpen);
  };
  const level = useLevelStore((s) => s.level);
  const panjang = useJejakStore((s) => s.jejak.length > 0);
  const page = NAV.find((n) => isActivePath(pathname, n.path))?.label;

  return (
    <header
      className={classNames(
        "sticky top-(--stripe-h) z-30 hidden h-(--bar-h) grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 border-b border-line bg-chrome px-4 notebook-lines md:grid",
        // A longer trail (Simulasi tes / TOEFL ITP / Hasil) needs the room:
        // 220px of search at 1100px, 300px from 1280px.
        panjang
          ? "lg:grid-cols-[minmax(0,1fr)_clamp(220px,44vw-264px,300px)_auto]"
          : "lg:grid-cols-[1fr_minmax(220px,min(560px,36vw))_1fr]",
      )}
    >
      <div className="flex min-w-0 items-center gap-2">
        <IconButton
          aria-label={
            sideOpen ? "Ciutkan menu samping" : "Lebarkan menu samping"
          }
          title={sideOpen ? "Ciutkan menu samping" : "Lebarkan menu samping"}
          aria-expanded={sideOpen}
          onClick={() => setSideOpen(!sideOpen)}
          className="aria-expanded:bg-nav-active max-lg:hidden"
        >
          <LuPanelLeft aria-hidden size={18} />
        </IconButton>
        <Link
          href="/plan"
          className="shrink-0 rounded-sm px-1 no-underline focus-ring"
        >
          <Logo size="sm" className="max-lg:hidden" />
          <Logo variant="mark" size="sm" className="lg:hidden" />
        </Link>
        {/* Where you are: the level, then the page. The level gives way
            first when the bar is short. */}
        <JejakHalaman halaman={page ?? null}>
          {/* No room for the level beside a longer trail below 1280px. */}
          <span
            className={classNames(
              "flex min-w-0 gap-2",
              panjang && "max-[80rem]:hidden",
            )}
          >
            <span aria-hidden className="text-ink-3">
              /
            </span>
            <span className="min-w-0 truncate text-ink-2">
              {levelName(level)}
            </span>
          </span>
        </JejakHalaman>
      </div>
      <GlobalSearch />
      <div className="flex min-w-0 items-center justify-end gap-2">
        <LevelPicker className="min-w-0" />
        {hasPanel && (
          <IconButton
            aria-label={
              panelOpen ? "Sembunyikan panel kanan" : "Tampilkan panel kanan"
            }
            title={
              panelOpen ? "Sembunyikan panel kanan" : "Tampilkan panel kanan"
            }
            aria-expanded={panelOpen}
            onClick={togglePanel}
            className="aria-expanded:bg-nav-active"
          >
            <LuPanelRight aria-hidden size={18} />
          </IconButton>
        )}
        <IconButton
          aria-label="Panduan"
          title="Panduan"
          onClick={() => useGuideStore.getState().setReplay(true)}
        >
          <LuCircleHelp aria-hidden size={18} />
        </IconButton>
        <AccountMenu actions={actions} className="shrink-0" />
      </div>
    </header>
  );
});

DesktopBar.displayName = "DesktopBar";

export default DesktopBar;
