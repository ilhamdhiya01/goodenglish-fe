"use client";

import React, { useState } from "react";
import { LuEllipsis, LuSearch } from "react-icons/lu";

import IconButton from "@/components/ui/icon-button";

import AccountMenu from "../account/AccountMenu";
import SettingsScreen from "../account/SettingsScreen";
import type { AccountAction } from "../account/useAccountActions";
import GlobalSearch from "../global-search";
import LevelPicker from "../level-picker";
import { useNavItems } from "../nav/useNavItems";
import TodayChip from "../today-bar/TodayChip";
import AskAiButton from "./AskAiButton";
import SearchScreen from "./SearchScreen";

interface TopBarProps {
  actions: AccountAction[];
  hasAi: boolean;
}

// The row above the page content.
// ≥700px: a 76px bar that stays on top — global search (max 560px), the
// level picker on tablets (the sidebar holds it on wide screens), the ⋯
// account menu and "Tanya AI".
// <700px: a 56px bar that stays on top — level, the "Hari ini" chip,
// magnifier, "Tanya AI", and the ⋯ menu when every menu already fits in the
// bottom nav (it opens Pengaturan).
const TopBar = React.memo(({ actions, hasAi }: TopBarProps) => {
  const { fitsBottom } = useNavItems();
  const [search, setSearch] = useState(false);
  const [settings, setSettings] = useState(false);

  return (
    <>
      <header
        data-app-bar
        className="sticky top-(--stripe-h) z-30 flex h-(--bar-h) items-center justify-between gap-1 border-b-2 border-line bg-surface pt-[env(safe-area-inset-top)] pr-3 pl-4 notebook-lines md:hidden flat:border-b"
      >
        <LevelPicker variant="phone" className="min-w-0 shrink" />
        <span className="flex shrink-0 items-center gap-1">
          <TodayChip />
          <IconButton aria-label="Cari kata" onClick={() => setSearch(true)}>
            <LuSearch aria-hidden size={22} />
          </IconButton>
          {hasAi && <AskAiButton compact />}
          {fitsBottom && (
            <IconButton
              data-guide="menu-akun"
              aria-label="Pengaturan"
              aria-haspopup="dialog"
              onClick={() => setSettings(true)}
            >
              <LuEllipsis aria-hidden size={22} />
            </IconButton>
          )}
        </span>
      </header>
      {search && <SearchScreen onClose={() => setSearch(false)} />}
      {settings && (
        <SettingsScreen
          actions={actions}
          withPlacement
          onClose={() => setSettings(false)}
        />
      )}

      <div className="sticky top-(--stripe-h) z-30 hidden h-(--bar-h) items-center gap-3 border-b-2 border-line bg-paper px-8 notebook-lines md:flex">
        <div className="max-w-[560px] min-w-[200px] flex-1">
          <GlobalSearch />
        </div>
        <div className="ml-auto flex min-w-0 items-center gap-3">
          {/* At 700px only the level name gives way (it truncates). */}
          <LevelPicker variant="bar" className="min-w-0 lg:hidden" />
          <AccountMenu actions={actions} className="shrink-0" />
          {hasAi && <AskAiButton className="shrink-0" />}
        </div>
      </div>
    </>
  );
});

TopBar.displayName = "TopBar";

export default TopBar;
