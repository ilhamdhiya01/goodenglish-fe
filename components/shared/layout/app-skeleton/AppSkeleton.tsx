"use client";

import classNames from "classnames";
import { usePathname } from "next/navigation";
import React from "react";

import {
  AudioSkeleton,
  ListeningSkeleton,
} from "@/components/features/listening/ListeningSkeleton";
import PlanSkeleton from "@/components/features/plan/PlanSkeleton";
import {
  ReadingSkeleton,
  TextSkeleton,
} from "@/components/features/reading/ReadingSkeleton";
import VocabSkeleton from "@/components/features/vocab/VocabSkeleton";
import Skeleton, { Bone } from "@/components/ui/skeleton";
import { isActivePath, NAV } from "@/const/nav.constant";
import { useSavedMenus } from "@/lib/hooks/auth/useSavedMenus";
import type { MenuId } from "@/lib/types/session.types";
import { ROUTES } from "@/routes";
import { useShellStore } from "@/stores/useShellStore";

import { BottomNavView } from "../nav/BottomNav";
import { IconRailView } from "../nav/IconRail";
import { SidebarView } from "../nav/Sidebar";
import { navItemsOf } from "../nav/useNavItems";
import PageTabs from "../page-tabs/PageTabs";
import RightPanel from "../right-panel/RightPanel";
import { DesktopBarBones, TopBarBones } from "./BarBones";
import PageSkeleton from "./PageSkeleton";

const PAGES: Record<string, React.ReactElement> = {
  [ROUTES.PLAN]: <PlanSkeleton />,
  [ROUTES.VOCAB]: <VocabSkeleton />,
  [ROUTES.READING]: <ReadingSkeleton />,
  [ROUTES.LISTENING]: <ListeningSkeleton />,
};

const pageOf = (pathname: string) => {
  if (pathname.startsWith(ROUTES.READING + "/")) return <TextSkeleton />;
  if (pathname.startsWith(ROUTES.LISTENING + "/")) return <AudioSkeleton />;
  return PAGES[pathname] ?? <PageSkeleton />;
};

const ProfileBones = () => (
  <div className="skeleton-wait flex items-center gap-[13px] border-b border-line px-1.5 pt-0.5 pb-3">
    <Bone className="size-[34px] rounded-full" />
    <span className="flex h-[39px] flex-col justify-center gap-2.5">
      <Bone className="h-2.5 w-20" />
      <Bone className="h-2 w-12" />
    </span>
  </div>
);

// The app while the session and progress are loading: its frame at once
// (AppShell's, same places and sizes) with the menus, and a skeleton of the
// page that is opening. The menus are the session's, else the last visit's
// on this device, else blocks too. The server renders it as well, so it is
// there before the scripts: nothing here reads a store until it has mounted.
const AppSkeleton = ({ menus: own }: { menus?: MenuId[] }) => {
  const pathname = usePathname();
  const saved = useSavedMenus();
  const mounted = saved !== undefined;
  const menus = own ?? saved;
  const sideStored = useShellStore((s) => s.sideOpen);
  const rightStored = useShellStore((s) => s.rightOpen);
  const sideOpen = !mounted || sideStored;

  const nav = menus ? navItemsOf(menus, pathname) : null;
  const hasPlan = !menus || menus.includes("plan");
  const hasAi = !menus || menus.includes("ai");
  const column = (hasPlan || hasAi) && (!mounted || rightStored);
  const page = NAV.find((n) => isActivePath(pathname, n.path));

  return (
    <div data-app-shell className="min-h-dvh">
      <div aria-hidden className="retro-stripe" />
      <DesktopBarBones
        page={page?.label}
        sideOpen={sideOpen}
        panelOpen={column}
      />
      <div
        className={classNames(
          "md:grid md:grid-cols-[64px_minmax(0,1fr)]",
          column
            ? sideOpen
              ? "lg:grid-cols-[224px_minmax(0,1fr)_var(--panel-w)]"
              : "lg:grid-cols-[64px_minmax(0,1fr)_var(--panel-w)]"
            : sideOpen && "lg:grid-cols-[224px_minmax(0,1fr)]",
        )}
      >
        <SidebarView
          items={nav && nav.items}
          profile={<ProfileBones />}
          className={sideOpen ? "hidden lg:flex" : "hidden"}
        />
        <IconRailView
          items={nav && nav.items}
          className={sideOpen ? "hidden md:flex lg:hidden" : "hidden md:flex"}
        />
        <div className="flex min-w-0 flex-col notebook-page max-md:min-h-dvh">
          <TopBarBones
            today={hasPlan && pathname !== ROUTES.PLAN}
            hasAi={hasAi}
            fitsBottom={!!nav?.fitsBottom}
          />
          {mounted && page && menus?.includes(page.id) ? (
            <PageTabs className="max-md:hidden" />
          ) : (
            <div className="sticky top-(--frame-top) z-20 h-(--tabs-h) bg-chrome shadow-[inset_0_-1px_0_var(--color-line)] max-md:hidden" />
          )}
          <main className="@container mx-auto flex w-full max-w-[1160px] flex-col gap-6 px-5 pt-[18px] pb-[calc(96px+env(safe-area-inset-bottom))] md:px-8 md:pt-6 md:pb-20">
            <Skeleton label="Memuat…">{pageOf(pathname)}</Skeleton>
          </main>
        </div>
        {column && (
          <div className="sticky top-(--frame-top) z-20 self-start max-lg:hidden">
            <RightPanel hasPlan={hasPlan} hasAi={hasAi} loading />
          </div>
        )}
      </div>
      <BottomNavView nav={nav} actions={null} className="md:hidden" />
    </div>
  );
};

export default AppSkeleton;
