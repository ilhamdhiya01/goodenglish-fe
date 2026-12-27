"use client";

import classNames from "classnames";
import Link from "next/link";
import React from "react";

import SectionLabel from "@/components/ui/section-label";
import { Bone } from "@/components/ui/skeleton";

import ProfileBlock from "../account/ProfileBlock";
import { NavBadge } from "./NavParts";
import { byGroup, type NavEntry, useNavItems } from "./useNavItems";

// ≥1100px, sidebar open: under the frame's bar, the menus with icon + label
// in their groups (a label heads Latihan / Rujukan, a line sets off
// Progres) and the due badge on "Ulang". The logo and level picker live in
// the bar (DesktopBar). The profile block heads the column.
export const SidebarView = ({
  items,
  profile,
  className,
}: {
  /** null: not known yet (the app is loading). */
  items: NavEntry[] | null;
  profile: React.ReactNode;
  className?: string;
}) => (
  <aside
    aria-label="Navigasi"
    className={classNames(
      "sticky top-(--frame-top) z-20 h-[calc(100dvh-var(--frame-top))] flex-col border-r border-line bg-chrome px-2.5 py-3.5",
      className,
    )}
  >
    <div className="mb-2.5">{profile}</div>
    <nav
      data-guide="menu-utama"
      aria-label="Menu utama"
      className="-mx-1 flex min-h-0 flex-col gap-3 overflow-y-auto px-1 py-0.5"
    >
      {!items &&
        Array.from({ length: 8 }, (_, i) => (
          <span
            key={i}
            className="skeleton-wait flex min-h-6 items-center gap-2.5 px-2.5"
          >
            <Bone className="size-[17px]" />
            <Bone className="h-2.5 w-24" />
          </span>
        ))}
      {byGroup(items ?? []).map(
        ({ group, label: heading, items: list }, gi) => (
          <div
            key={group}
            className={classNames(
              "flex flex-col gap-0.5",
              // The line is inset like the labels; the links stay in line
              // with the other groups.
              gi > 0 &&
                !heading &&
                "relative pt-2 before:absolute before:inset-x-2.5 before:top-0 before:border-t before:border-line",
            )}
          >
            {heading && (
              <SectionLabel className="px-2.5 text-[11px]!">
                {heading}
              </SectionLabel>
            )}
            {list.map(({ id, path, label, icon: Icon, active, badge }) => (
              <Link
                key={id}
                href={path}
                aria-current={active ? "page" : undefined}
                className={classNames(
                  "flex min-h-9 items-center gap-2.5 rounded-md px-2.5 text-[13.5px] font-semibold no-underline focus-ring transition-colors",
                  active
                    ? "bg-nav-active text-ink"
                    : "text-ink-2 hover:bg-sunken hover:text-ink",
                )}
              >
                <Icon
                  aria-hidden
                  size={17}
                  className={active ? "text-nav-icon" : "text-ink-2"}
                />
                <span className="min-w-0 flex-1">{label}</span>
                {badge > 0 && <NavBadge n={badge} />}
              </Link>
            ))}
          </div>
        ),
      )}
    </nav>
  </aside>
);

const Sidebar = React.memo(({ className }: { className?: string }) => {
  const { items } = useNavItems();
  return (
    <SidebarView
      items={items}
      profile={<ProfileBlock variant="side" />}
      className={className}
    />
  );
});

Sidebar.displayName = "Sidebar";

export default Sidebar;
