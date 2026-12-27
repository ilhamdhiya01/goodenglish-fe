"use client";

import classNames from "classnames";
import Link from "next/link";
import React from "react";

import { Bone } from "@/components/ui/skeleton";

import { NavBadge } from "./NavParts";
import { byGroup, type NavEntry, useNavItems } from "./useNavItems";

// 700–1099px, or the sidebar closed: a 64px rail of icons under the frame's
// bar (the logo is in the bar). Each icon is
// named by aria-label and shows its label as a tooltip on hover / focus.
// No room for group labels: a short line sits between the groups.
export const IconRailView = ({
  items,
  className,
}: {
  /** null: not known yet (the app is loading). */
  items: NavEntry[] | null;
  className?: string;
}) => (
  <aside
    aria-label="Navigasi"
    className={classNames(
      "sticky top-(--frame-top) z-20 h-[calc(100dvh-var(--frame-top))] flex-col items-center border-r border-line bg-chrome pt-3.5 pb-5",
      className,
    )}
  >
    <nav
      data-guide="menu-utama"
      aria-label="Menu utama"
      className="flex flex-col items-center gap-1"
    >
      {!items &&
        Array.from({ length: 8 }, (_, i) => (
          <span
            key={i}
            className="skeleton-wait flex h-10 w-11 items-center justify-center"
          >
            <Bone className="size-[19px]" />
          </span>
        ))}
      {byGroup(items ?? []).map(({ group, items: list }, gi) => (
        <React.Fragment key={group}>
          {gi > 0 && <div aria-hidden className="my-1 h-px w-7 bg-line" />}
          {list.map(({ id, path, label, icon: Icon, active, badge }) => (
            <Link
              key={id}
              href={path}
              aria-label={badge ? `${label}, ${badge} kata jatuh tempo` : label}
              aria-current={active ? "page" : undefined}
              className={classNames(
                "group relative flex h-10 w-11 items-center justify-center rounded-md focus-ring transition-colors",
                active
                  ? "bg-nav-active text-nav-icon"
                  : "text-ink-2 hover:bg-sunken hover:text-ink",
              )}
            >
              <Icon aria-hidden size={19} />
              {badge > 0 && (
                <NavBadge
                  n={badge}
                  className="absolute -top-1 -right-1 [&>.sr-only]:hidden"
                />
              )}
              <span
                aria-hidden
                className="pointer-events-none absolute left-[calc(100%+10px)] z-40 hidden rounded-md bg-ink px-2.5 py-1.5 text-[13px] font-semibold whitespace-nowrap text-on-accent group-hover:block group-focus-visible:block"
              >
                {label}
              </span>
            </Link>
          ))}
        </React.Fragment>
      ))}
    </nav>
  </aside>
);

const IconRail = React.memo(({ className }: { className?: string }) => {
  const { items } = useNavItems();
  return <IconRailView items={items} className={className} />;
});

IconRail.displayName = "IconRail";

export default IconRail;
