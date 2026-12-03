"use client";

import React, { useState } from "react";
import { LuSearch } from "react-icons/lu";

import IconButton from "@/components/ui/icon-button";

import AccountMenu from "../account/AccountMenu";
import type { AccountAction } from "../account/useAccountActions";
import GlobalSearch from "../global-search";
import LevelPicker from "../level-picker";
import { useNavItems } from "../nav/useNavItems";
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
// <700px: a 58px bar that stays on top — level, magnifier, "Tanya AI", and
// the ⋯ menu when every menu already fits in the bottom nav.
const TopBar = React.memo(({ actions, hasAi }: TopBarProps) => {
  const { fitsBottom } = useNavItems();
  const [search, setSearch] = useState(false);

  return (
    <>
      <header
        data-app-bar
        className="sticky top-(--stripe-h) z-30 flex h-(--bar-h) items-center gap-2 border-b-2 border-line bg-surface px-4 pt-[env(safe-area-inset-top)] notebook-lines md:hidden"
      >
        <LevelPicker variant="phone" className="min-w-0 shrink" />
        <span className="flex-1" />
        <IconButton aria-label="Cari kata" onClick={() => setSearch(true)}>
          <LuSearch aria-hidden size={18} />
        </IconButton>
        {hasAi && <AskAiButton />}
        {fitsBottom && <AccountMenu actions={actions} />}
      </header>
      {search && <SearchScreen onClose={() => setSearch(false)} />}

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
