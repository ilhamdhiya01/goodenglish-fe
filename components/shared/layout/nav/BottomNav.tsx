"use client";

import classNames from "classnames";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useId, useState } from "react";
import { LuLayoutGrid } from "react-icons/lu";

import { Bone } from "@/components/ui/skeleton";

import type { AccountAction } from "../account/useAccountActions";
import MoreScreen from "./MoreScreen";
import { NavBadge } from "./NavParts";
import { type navItemsOf, useNavItems } from "./useNavItems";

const SLOT =
  "focus-ring relative flex flex-1 cursor-pointer flex-col items-center justify-center gap-[3px] text-[12px] leading-none no-underline transition-colors";
const slotTone = (on: boolean) =>
  on ? "font-extrabold text-nav-icon" : "font-semibold text-ink-2";

// Below 700px: up to five slots at the bottom — four menus (see navItemsOf), then
// "Lainnya" with the other menus, Tes penempatan and Pengaturan. With four
// menus or fewer they all fit and Pengaturan opens from the top bar's ⋯.
export const BottomNavView = ({
  nav,
  actions,
  className,
}: {
  /** null: not known yet (the app is loading). */
  nav: ReturnType<typeof navItemsOf> | null;
  /** null while the app is loading: "Lainnya" waits for it. */
  actions: AccountAction[] | null;
  className?: string;
}) => {
  const pathname = usePathname();
  // Open on the page it was opened on: going to another page closes it.
  const [openAt, setOpenAt] = useState<string | null>(null);
  const open = openAt === pathname;
  const setOpen = (on: boolean) => setOpenAt(on ? pathname : null);
  const moreId = useId();
  const moreActive = open || !!nav?.more.some((m) => m.active);

  return (
    <>
      <nav
        data-guide="menu-utama"
        data-app-bar
        aria-label="Menu utama"
        className={classNames(
          "fixed inset-x-0 bottom-0 z-30 flex h-(--nav-h) border-t-2 border-line bg-surface pb-[env(safe-area-inset-bottom)] flat:border-t",
          className,
        )}
      >
        {!nav &&
          Array.from({ length: 5 }, (_, i) => (
            <span key={i} className={classNames(SLOT, "skeleton-wait")}>
              <Bone className="size-[22px]" />
              <Bone className="h-2 w-10" />
            </span>
          ))}
        {nav?.bottom.map(
          ({ id, path, label, shortLabel, icon: Icon, active, badge }) => (
            <Link
              key={id}
              href={path}
              aria-current={active && !open ? "page" : undefined}
              onClick={() => setOpen(false)}
              className={classNames(SLOT, slotTone(active && !open))}
            >
              <span className="relative">
                <Icon aria-hidden size={22} />
                {badge > 0 && (
                  <NavBadge n={badge} className="absolute -top-2 left-3.5" />
                )}
              </span>
              {shortLabel ?? label}
            </Link>
          ),
        )}
        {nav && !nav.fitsBottom && (
          <button
            type="button"
            disabled={!actions}
            data-guide="menu-akun"
            aria-expanded={open}
            aria-controls={open ? moreId : undefined}
            onClick={() => setOpen(!open)}
            className={classNames(SLOT, slotTone(moreActive))}
          >
            <LuLayoutGrid aria-hidden size={22} />
            Lainnya
          </button>
        )}
      </nav>

      {open && nav && actions && (
        <MoreScreen
          id={moreId}
          more={nav.more}
          actions={actions}
          onClose={() => setOpen(false)}
        />
      )}
    </>
  );
};

const BottomNav = React.memo(
  (props: { actions: AccountAction[]; className?: string }) => {
    const nav = useNavItems();
    return <BottomNavView nav={nav} {...props} />;
  },
);

BottomNav.displayName = "BottomNav";

export default BottomNav;
