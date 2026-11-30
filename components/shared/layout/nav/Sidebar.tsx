"use client";

import classNames from "classnames";
import Link from "next/link";
import React from "react";

import Logo from "@/components/brand/Logo";
import SectionLabel from "@/components/ui/section-label";

import LevelPicker from "../level-picker";
import { NavBadge } from "./NavParts";
import { byGroup, useNavItems } from "./useNavItems";

// ≥1100px: logo, the menus with icon + caps label in their groups (a label
// heads Latihan / Rujukan, a line sets off Progres), the due badge on
// "Ulang", and the level picker at the bottom.
const Sidebar = React.memo(({ className }: { className?: string }) => {
  const { items } = useNavItems();
  return (
    <aside
      aria-label="Navigasi"
      className={classNames(
        "sticky top-0 z-30 h-dvh flex-col gap-5 border-r-2 border-line bg-surface px-3 pt-7 pb-5",
        className,
      )}
    >
      <Link
        href="/plan"
        className="self-start rounded-sm px-2 no-underline focus-ring"
      >
        <Logo size="md" />
      </Link>
      {/* Only the menu list scrolls on short screens, so the level menu
          (which opens above the picker, wider than the sidebar) isn't clipped. */}
      <nav
        data-guide="menu-utama"
        aria-label="Menu utama"
        className="-mx-1 flex min-h-0 flex-col gap-3 overflow-y-auto px-1 py-0.5"
      >
        {byGroup(items).map(({ group, label: heading, items: list }, gi) => (
          <div
            key={group}
            className={classNames(
              "flex flex-col gap-1",
              gi > 0 && !heading && "border-t-2 border-line pt-2",
            )}
          >
            {heading && <SectionLabel className="px-3">{heading}</SectionLabel>}
            {list.map(({ id, path, label, icon: Icon, active, badge }) => (
              <Link
                key={id}
                href={path}
                aria-current={active ? "page" : undefined}
                className={classNames(
                  "flex min-h-11 items-center gap-3 rounded-lg border-2 px-3 text-[15px] font-semibold no-underline focus-ring transition-colors",
                  active
                    ? "border-nav-active-line bg-nav-active text-ink"
                    : "border-transparent text-ink-2 hover:bg-sunken hover:text-ink",
                )}
              >
                <Icon
                  aria-hidden
                  size={22}
                  className={active ? "text-nav-icon" : "text-ink-2"}
                />
                <span className="min-w-0 flex-1">{label}</span>
                {badge > 0 && <NavBadge n={badge} />}
              </Link>
            ))}
          </div>
        ))}
      </nav>
      <div className="mt-auto">
        <LevelPicker variant="sidebar" />
      </div>
    </aside>
  );
});

Sidebar.displayName = "Sidebar";

export default Sidebar;
