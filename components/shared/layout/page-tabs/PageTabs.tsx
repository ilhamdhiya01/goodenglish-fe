"use client";

import classNames from "classnames";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import React, { useEffect } from "react";
import { LuX } from "react-icons/lu";

import { isActivePath, NAV } from "@/const/nav.constant";
import type { MenuId } from "@/lib/types/session.types";
import { usePageTabsStore } from "@/stores/usePageTabsStore";

// ≥700px, above the page: a tab for each menu opened in this browser
// session, flat like a browser's. A tab returns to the last page seen in
// that menu; × drops it (the last tab stays).
const PageTabs = React.memo(({ className }: { className?: string }) => {
  const pathname = usePathname();
  const router = useRouter();
  const tabs = usePageTabsStore((s) => s.tabs);
  const current = NAV.find((n) => isActivePath(pathname, n.path));

  useEffect(() => {
    if (current)
      usePageTabsStore
        .getState()
        .visit(current.id, pathname + window.location.search);
  }, [current, pathname]);

  const close = (id: MenuId) => {
    const instead = usePageTabsStore.getState().close(id);
    if (instead && id === current?.id) router.push(instead);
  };

  return (
    <nav
      aria-label="Tab halaman"
      className={classNames(
        // Sticks under the bar; scrolls only sideways. The bottom line is an
        // inset shadow, so the open tab's paper can cover it without
        // reaching past the row.
        "sticky top-(--frame-top) z-20 flex h-(--tabs-h) min-w-0 overflow-x-auto overflow-y-hidden bg-chrome shadow-[inset_0_-1px_0_var(--color-line)]",
        className,
      )}
    >
      {tabs.map((t) => {
        const item = NAV.find((n) => n.id === t.id);
        if (!item) return null;
        const Icon = item.icon;
        const on = t.id === current?.id;
        return (
          <span
            key={t.id}
            className={classNames(
              "flex shrink-0 items-center",
              on
                ? "bg-paper shadow-[inset_0_2px_0_var(--color-accent)]"
                : "text-ink-2 hover:text-ink",
            )}
          >
            <Link
              href={t.path}
              aria-current={on ? "page" : undefined}
              className={classNames(
                "flex items-center gap-2 py-2.5 pl-3.5 text-[12.5px] font-semibold no-underline focus-ring",
                on ? "text-ink" : "text-ink-2 hover:text-ink",
                tabs.length < 2 && "pr-3.5",
              )}
            >
              <Icon aria-hidden size={14} />
              {item.label}
            </Link>
            {tabs.length > 1 && (
              <button
                type="button"
                aria-label={`Buang tab ${item.label}`}
                title="Buang tab"
                onClick={() => close(t.id)}
                className="mr-1.5 ml-2.5 flex size-5 cursor-pointer items-center justify-center rounded-sm text-ink-3 focus-ring hover:bg-sunken hover:text-ink"
              >
                <LuX aria-hidden size={12} />
              </button>
            )}
          </span>
        );
      })}
    </nav>
  );
});

PageTabs.displayName = "PageTabs";

export default PageTabs;
