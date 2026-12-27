import React from "react";
import {
  LuChevronDown,
  LuCircleHelp,
  LuEllipsis,
  LuPanelLeft,
  LuPanelRight,
  LuSearch,
  LuSparkles,
} from "react-icons/lu";

import Logo from "@/components/brand/Logo";
import IconButton from "@/components/ui/icon-button";
import { Bone } from "@/components/ui/skeleton";

// The two top bars while the app is loading: the same places and icons as
// DesktopBar and TopBar, with blocks for the level and "Hari ini". `inert`:
// their buttons need what is still loading.

export const DesktopBarBones = ({
  page,
  sideOpen,
  panelOpen,
}: {
  /** Name of the open menu. */
  page?: string;
  sideOpen: boolean;
  panelOpen: boolean;
}) => (
  <header
    inert
    className="sticky top-(--stripe-h) z-30 hidden h-(--bar-h) grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 border-b border-line bg-chrome px-4 notebook-lines md:grid lg:grid-cols-[1fr_minmax(220px,min(560px,36vw))_1fr]"
  >
    <div className="flex min-w-0 items-center gap-2">
      <IconButton
        aria-expanded={sideOpen}
        className="aria-expanded:bg-nav-active max-lg:hidden"
      >
        <LuPanelLeft aria-hidden size={18} />
      </IconButton>
      <span className="shrink-0 px-1">
        <Logo size="sm" className="max-lg:hidden" />
        <Logo variant="mark" size="sm" className="lg:hidden" />
      </span>
      <span className="flex min-w-0 items-center gap-2 text-[13px] font-semibold max-lg:hidden">
        <span className="text-ink-3">/</span>
        <span className="skeleton-wait flex min-w-0">
          <Bone className="h-2.5 w-24" />
        </span>
        {page && (
          <>
            <span className="text-ink-3">/</span>
            <span className="shrink-0 text-ink">{page}</span>
          </>
        )}
      </span>
    </div>
    <span className="flex min-h-11 w-full items-center gap-2.5 rounded-lg border-2 border-control bg-field px-3.5 flat:border">
      <LuSearch aria-hidden size={18} className="shrink-0 text-ink-2" />
      <span className="min-w-0 flex-1 truncate text-base font-semibold text-ink-2">
        Cari kata di semua level…
      </span>
      <kbd className="hidden rounded-md border-2 border-line px-1.5 text-[11px] font-semibold text-ink-2 lg:inline">
        Esc
      </kbd>
    </span>
    <div className="flex min-w-0 items-center justify-end gap-2">
      <span className="skeleton-wait flex items-center gap-1.5 px-2.5">
        <Bone className="h-2.5 w-28" />
        <LuChevronDown aria-hidden size={16} className="shrink-0 text-ink-2" />
      </span>
      <IconButton
        aria-expanded={panelOpen}
        className="aria-expanded:bg-nav-active"
      >
        <LuPanelRight aria-hidden size={18} />
      </IconButton>
      <IconButton>
        <LuCircleHelp aria-hidden size={18} />
      </IconButton>
      <IconButton>
        <LuEllipsis aria-hidden size={18} />
      </IconButton>
    </div>
  </header>
);

export const TopBarBones = ({
  today,
  hasAi,
  fitsBottom,
}: {
  /** The "Hari ini" chip (not on Rencana itself). */
  today: boolean;
  hasAi: boolean;
  /** Four menus or fewer: Pengaturan opens from here. */
  fitsBottom: boolean;
}) => (
  <header
    data-app-bar
    inert
    className="sticky top-(--stripe-h) z-30 flex h-(--bar-h) items-center justify-between gap-1 border-b-2 border-line bg-surface pt-[env(safe-area-inset-top)] pr-3 pl-4 notebook-lines md:hidden flat:border-b"
  >
    <span className="skeleton-wait flex">
      <Bone className="h-2.5 w-14" />
    </span>
    <span className="flex shrink-0 items-center gap-1">
      {today && (
        <span className="skeleton-wait flex">
          <Bone className="h-8 w-[88px] rounded-full" />
        </span>
      )}
      <IconButton>
        <LuSearch aria-hidden size={22} />
      </IconButton>
      <IconButton>
        <LuCircleHelp aria-hidden size={22} />
      </IconButton>
      {hasAi && (
        <IconButton className="max-md:text-accent">
          <LuSparkles aria-hidden size={22} />
        </IconButton>
      )}
      {fitsBottom && (
        <IconButton>
          <LuEllipsis aria-hidden size={22} />
        </IconButton>
      )}
    </span>
  </header>
);
