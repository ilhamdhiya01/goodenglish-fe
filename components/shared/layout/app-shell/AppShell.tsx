"use client";

import classNames from "classnames";
import { usePathname, useRouter } from "next/navigation";
import React, { useCallback, useEffect, useMemo, useState } from "react";

import AiChat from "@/components/features/ai/AiChat";
import BilahCoba from "@/components/features/coba/BilahCoba";
import { Tests } from "@/components/features/tests";
import ActivityTracker from "@/components/providers/ActivityTracker";
import GuideHost from "@/components/providers/GuideHost";
import RencanaWriter from "@/components/providers/RencanaWriter";
import TtsBootstrap from "@/components/providers/TtsBootstrap";
import WebVitals from "@/components/providers/WebVitals";
import ConnectionError from "@/components/shared/connection-error";
import IosInstallSheet from "@/components/shared/install";
import { isActivePath, NAV } from "@/const/nav.constant";
import { TUJUAN_BAWAAN } from "@/const/tujuan.constant";
import { loadExId, loadGoalPacks, loadLevelNotes } from "@/lib/content";
import { unlockedLevels } from "@/lib/helpers/exam.helper";
import { startProgress } from "@/lib/helpers/progress-hydrate.helper";
import {
  flushProgress,
  flushProgressOnExit,
  flushProgressOnHide,
  hasPendingProgress,
  queueProgress,
  refreshProgress,
} from "@/lib/helpers/progress-sync.helper";
import {
  hasLearnerProgress,
  hasLegacyProgress,
  hasStarted,
  readLegacyProgress,
  setTimeZone,
  today,
} from "@/lib/helpers/storage.helper";
import { saveMenus } from "@/lib/hooks/auth/useSavedMenus";
import { useSession } from "@/lib/hooks/auth/useSession";
import { useProgress } from "@/lib/hooks/progress/useProgress";
import { useMediaQuery } from "@/lib/hooks/useMediaQuery";
import { sinkronPengingat } from "@/lib/pengingat/pengingat";
import {
  kirimLaporan,
  muatLaporan,
  simpanAntreLaporan,
  startLaporan,
} from "@/lib/rencana/laporan-sync";
import { toast } from "@/lib/toast";
import type { ProgressKey, ProgressMap } from "@/lib/types/progress-sync.types";
import type { LevelId, MenuId } from "@/lib/types/session.types";
import { ROUTES } from "@/routes";
import { useAccessStore } from "@/stores/useAccessStore";
import { useAiChatStore } from "@/stores/useAiChatStore";
import { useExamStore } from "@/stores/useExamStore";
import { useLevelStore } from "@/stores/useLevelStore";
import { usePlanStore } from "@/stores/usePlanStore";
import { useSharedWordsStore } from "@/stores/useSharedWordsStore";
import { useShellStore } from "@/stores/useShellStore";
import { useTestRunStore } from "@/stores/useTestRunStore";

import { useAccountActions } from "../account/useAccountActions";
import AppSkeleton from "../app-skeleton";
import ImportPrompt from "../import-prompt";
import BottomNav from "../nav/BottomNav";
import IconRail from "../nav/IconRail";
import Sidebar from "../nav/Sidebar";
import PageTabs from "../page-tabs/PageTabs";
import PullRefresh from "../pull-refresh";
import RightPanel from "../right-panel/RightPanel";
import ScrollTopButton from "../scroll-top-button";
import TopBar from "../top-bar";
import DesktopBar from "../top-bar/DesktopBar";

// This browser already answered the "import old progress?" question.
const IMPORT_DECIDED_KEY = "vocab-import-decided-v1";

export const menuOfPath = (pathname: string) =>
  pathname.split("/")[1] as MenuId;

interface AppShellProps {
  children: React.ReactNode;
}

// Page frame. ≥1100px: sidebar + top row (search, ⋯, Tanya AI); 700–1099px:
// icon rail + the same top row; <700px: a sticky top bar and a bottom nav.
// Then the "Hari ini" line and the route content. Until the device session
// and the token's progress are loaded only a skeleton shows (AppSkeleton), so
// every store starts from server data and the server render never disagrees
// with the client.
const AppShell = React.memo(({ children }: AppShellProps) => {
  const router = useRouter();
  const pathname = usePathname();
  const {
    session,
    isError: sessionError,
    isUnauthorized,
    refetch: refetchSession,
    isFetching: sessionFetching,
  } = useSession();
  const trialEnded = !!session?.trial?.ended;
  const {
    progress,
    versions,
    isError: progressError,
    refetch: refetchProgress,
  } = useProgress(!!session && !trialEnded);
  const [retryingProgress, setRetryingProgress] = useState(false);
  const setSession = useAccessStore((s) => s.setSession);
  const { actions, extras } = useAccountActions();
  const aiOpen = useAiChatStore((s) => s.open);
  const sideOpen = useShellStore((s) => s.sideOpen);
  const rightOpen = useShellStore((s) => s.rightOpen);
  const overlayOpen = useShellStore((s) => s.overlayOpen);
  const wide = useMediaQuery("(min-width: 68.75rem)");
  const phone = useMediaQuery("(width < 43.75rem)");

  const [ready, setReady] = useState(false);
  // The goal's word packs (a separate download) arrive before the app shows,
  // so word counts and Ulang don't jump; offline, the core words only.
  const [packs, setPacks] = useState(false);
  const [isImporting, setIsImporting] = useState(false);
  const legacy = useMemo<ProgressMap | null>(() => {
    if (!progress || hasLearnerProgress(progress)) return null;
    try {
      if (localStorage.getItem(IMPORT_DECIDED_KEY)) return null;
    } catch {
      return null;
    }
    const old = readLegacyProgress();
    return hasLegacyProgress(old) ? old : null;
  }, [progress]);

  const start = useCallback(
    (docs: ProgressMap) => {
      if (!session) return;
      setSession(session);
      // Before any store reads "today" from the progress just loaded.
      setTimeZone(session.timeZone);
      // Server documents plus this token's saves a closed tab left behind.
      const map = startProgress(
        docs,
        versions,
        session.tokenId ?? `label:${session.label}`,
      );
      // Land on a level this token may open.
      const lvl = useLevelStore.getState();
      if (!session.levels.includes(lvl.level as never)) {
        lvl.setLevel(session.levels[0]);
      }
      const exam = useExamStore.getState();
      // Nothing picked or studied yet: the first-run flow opens (again after
      // a reload, until it is finished or skipped).
      const isNew =
        !usePlanStore.getState().plan.tujuan &&
        !exam.placement &&
        !hasStarted(map);
      if (session.requireExam) {
        // "Wajib lulus ujian": remember where this learner started, and
        // never sit on a level the exams haven't opened yet.
        if (!exam.base && !isNew)
          exam.setBase(useLevelStore.getState().level as LevelId);
        const open = unlockedLevels({
          allowed: session.levels,
          requireExam: true,
          exam: useExamStore.getState(),
          current: useLevelStore.getState().level as LevelId,
        });
        if (
          open.length &&
          !open.includes(useLevelStore.getState().level as LevelId)
        )
          useLevelStore.getState().setLevel(open[open.length - 1]);
      }
      if (isNew) useTestRunStore.getState().open({ kind: "pembuka" });
      // Rencana's activity log: this token's reports a closed tab left
      // behind, then the last days from the server (not blocking).
      void startLaporan(session.tokenId ?? `label:${session.label}`, today());
      setReady(true);
    },
    [session, setSession, versions],
  );

  // No (valid) session → token screen. Other errors (offline, server down)
  // show "Tidak bisa terhubung" below instead of signing the learner out.
  useEffect(() => {
    if (isUnauthorized) router.replace(ROUTES.ACCESS);
  }, [isUnauthorized, router]);

  // Free trial over: only the package screen is left. An app that stays open
  // at that moment asks for the session again.
  useEffect(() => {
    if (trialEnded) router.replace(ROUTES.COBA);
  }, [trialEnded, router]);
  const trialEnd =
    session?.trial && !trialEnded ? session.expiresAt : undefined;
  useEffect(() => {
    if (!trialEnd) return;
    const ms = Date.parse(trialEnd) - Date.now() + 1000;
    // setTimeout can't wait longer than 2^31 ms.
    const t = setTimeout(
      () => void refetchSession(),
      Math.min(Math.max(ms, 1000), 2 ** 31 - 1),
    );
    return () => clearTimeout(t);
  }, [trialEnd, refetchSession]);

  useEffect(() => {
    if (!session || !progress || ready || legacy) return;
    start(progress);
  }, [session, progress, ready, legacy, start]);

  // Words admins added from Bacaan, for every level this token may open.
  useEffect(() => {
    if (!ready || !session) return;
    void useSharedWordsStore.getState().refresh(session.levels);
  }, [ready, session]);

  // Next time the menus show while the app is still loading (AppSkeleton).
  useEffect(() => {
    if (session) saveMenus(session.menus);
  }, [session]);

  // "Pengingat belajar" on this device: the server learns of a new session
  // (a sign-in lasts 30 days) or a changed subscription.
  useEffect(() => {
    if (ready && session) void sinkronPengingat(session);
  }, [ready, session]);

  useEffect(() => {
    if (!ready) return;
    void loadGoalPacks(usePlanStore.getState().plan.tujuan ?? TUJUAN_BAWAAN)
      .catch(() => {})
      .finally(() => setPacks(true));
  }, [ready]);

  // ≥700px Tanya AI lives in the right panel: whatever opens it (a word
  // card's "Tanya AI") shows its tab.
  useEffect(() => {
    if (aiOpen && !phone) useShellStore.getState().showTab("ai");
  }, [aiOpen, phone]);

  // Routes this token may not open bounce to its first allowed menu; the
  // admin dashboard lives outside this shell.
  useEffect(() => {
    if (!ready || !session) return;
    const menu = menuOfPath(pathname);
    // Only a menu with a page to land on: not "ai" (the floating chat),
    // "roleplay" (inside Skenario), or a menu this version doesn't show yet.
    const home = session.menus.find((m) => NAV.some((n) => n.id === m));
    if (!session.menus.includes(menu) && home) router.replace("/" + home);
  }, [ready, session, pathname, router]);

  // Old hash links (goodenglish.my.id/#/vocab) from the SPA keep working.
  useEffect(() => {
    if (!ready) return;
    const hash = window.location.hash;
    if (hash.startsWith("#/")) router.replace(hash.slice(1));
  }, [ready, router]);

  // Example translations (own chunk) right away: cards show them at once.
  useEffect(() => {
    if (ready) loadExId().catch(() => {});
  }, [ready]);

  // Word explanations of the active level load in the background after the
  // page is up, so the first bundle stays light; other levels' notes only
  // when one is opened (useNote).
  const level = useLevelStore((s) => s.level);
  useEffect(() => {
    if (!ready) return;
    const t = setTimeout(() => loadLevelNotes(level).catch(() => {}), 2000);
    return () => clearTimeout(t);
  }, [ready, level]);

  // Don't lose the last few taps when the tab is hidden or closed; when it
  // comes back, pick up what another device saved meanwhile.
  useEffect(() => {
    if (!ready) return;
    const onVisibility = () => {
      if (document.visibilityState === "hidden") {
        flushProgressOnHide();
        simpanAntreLaporan();
        void kirimLaporan();
      } else {
        if (!hasPendingProgress()) void refreshProgress();
        // Reports from another device since.
        void muatLaporan(today());
      }
    };
    const onExit = () => {
      flushProgressOnExit();
      simpanAntreLaporan();
    };
    window.addEventListener("pagehide", onExit);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      window.removeEventListener("pagehide", onExit);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [ready]);

  // Back from linking a Google account: /plan?google=<result>; from the
  // package screen once the admin turned the package on: /plan?paket=aktif.
  useEffect(() => {
    if (!ready) return;
    const url = new URL(window.location.href);
    if (url.searchParams.has("paket")) {
      toast.success("Paketmu sudah aktif. Selamat belajar lagi!");
      url.searchParams.delete("paket");
      window.history.replaceState(null, "", url);
    }
    const result = url.searchParams.get("google");
    if (!result) return;
    if (result === "linked") toast.success("Akun Google tertaut");
    else if (result === "google_taken")
      toast.error("Akun Google ini sudah tertaut ke token lain");
    else if (result !== "google_cancelled")
      toast.error("Gagal menautkan akun Google. Coba lagi.");
    url.searchParams.delete("google");
    window.history.replaceState(null, "", url);
  }, [ready]);

  const decideImport = useCallback(
    async (doImport: boolean) => {
      try {
        localStorage.setItem(IMPORT_DECIDED_KEY, "1");
      } catch {
        /* ignore */
      }
      if (!doImport || !legacy) {
        start({});
        return;
      }
      setIsImporting(true);
      // Start first, so these first saves already carry "no document yet"
      // as their base.
      start(legacy);
      for (const [key, value] of Object.entries(legacy)) {
        queueProgress(key as ProgressKey, value);
      }
      await flushProgress();
      setIsImporting(false);
    },
    [legacy, start],
  );

  if (sessionError && !isUnauthorized) {
    return (
      <ConnectionError
        onRetry={() => void refetchSession()}
        isRetrying={sessionFetching}
      />
    );
  }

  // On the way to /coba or /access: nothing of the app on screen.
  if (trialEnded || isUnauthorized) return null;

  if (progressError) {
    return (
      <ConnectionError
        isRetrying={retryingProgress}
        onRetry={() => {
          setRetryingProgress(true);
          void refetchProgress().finally(() => setRetryingProgress(false));
        }}
      />
    );
  }

  if (!ready && legacy) {
    return (
      <ImportPrompt
        knownCount={Object.keys((legacy.known as object) || {}).length}
        customCount={Array.isArray(legacy.custom) ? legacy.custom.length : 0}
        isImporting={isImporting}
        onImport={() => void decideImport(true)}
        onSkip={() => void decideImport(false)}
      />
    );
  }

  // Never render a menu this token may not open, not even for the one frame
  // before the redirect effect above runs.
  const menuAllowed = !!session?.menus.includes(menuOfPath(pathname));
  const hasAi = !!session?.menus.includes("ai");
  // The right panel: "Hari ini" reads Rencana, plus Tanya AI. A token with
  // neither has no panel (and no toggle for it).
  const hasPlan = !!session?.menus.includes("plan");
  const hasPanel = hasPlan || hasAi;
  const column = hasPanel && wide && rightOpen;

  if (!ready || !packs || !menuAllowed) {
    return <AppSkeleton menus={session?.menus} />;
  }

  return (
    // --bar-h / --shell-top (the sticky top bar, plus Retro's stripe) live in
    // globals.css. ≥700px: the frame's bar across the top, then sidebar (or
    // icon rail) | page. The page scrolls the document; the side columns
    // stick under the bar.
    <div data-app-shell className="min-h-dvh">
      <TtsBootstrap />
      <WebVitals />
      <RencanaWriter />
      <ActivityTracker />
      <GuideHost />
      {/* Retro only: the print stripe above the bar (also atop Tanya AI). */}
      <div aria-hidden className="retro-stripe" />
      <DesktopBar actions={actions} hasPanel={hasPanel} />
      <div
        className={classNames(
          "md:grid",
          column
            ? sideOpen
              ? "lg:grid-cols-[224px_minmax(0,1fr)_var(--panel-w)]"
              : "md:grid-cols-[64px_minmax(0,1fr)_var(--panel-w)]"
            : sideOpen
              ? "md:grid-cols-[64px_minmax(0,1fr)] lg:grid-cols-[224px_minmax(0,1fr)]"
              : "md:grid-cols-[64px_minmax(0,1fr)]",
        )}
      >
        <Sidebar className={sideOpen ? "hidden lg:flex" : "hidden"} />
        <IconRail
          className={sideOpen ? "hidden md:flex lg:hidden" : "hidden md:flex"}
        />
        {/* notebook-page: ruled paper, spiral and margin in Buku tulis only.
            Phone: at least the screen's height, so a short page's paper
            doesn't stop halfway (wider, the grid row stretches it). */}
        <div className="flex min-w-0 flex-col notebook-page max-md:min-h-dvh">
          <TopBar actions={actions} hasAi={hasAi} />
          {phone && <PullRefresh />}
          <PageTabs className="max-md:hidden" />
          {pathname === ROUTES.PLAN && <BilahCoba />}
          <main className="@container mx-auto flex w-full max-w-[1160px] flex-col gap-6 px-5 pt-[18px] pb-[calc(96px+env(safe-area-inset-bottom))] md:px-8 md:pt-6 md:pb-20">
            {/* One h1 per page for screen readers; the visible titles are h2.
                main is a size container: pages pick one or two columns from
                the room they get (less while Tanya AI sits beside them). */}
            <h1 className="sr-only">
              {NAV.find((n) => isActivePath(pathname, n.path))?.label ??
                "GoodEnglish"}
            </h1>
            {children}
          </main>
        </div>
        {column && (
          <RightPanel
            hasPlan={hasPlan}
            hasAi={hasAi}
            className="sticky top-(--frame-top) z-20"
          />
        )}
      </div>
      {/* 700–1099px: the panel floats over the page until closed. */}
      {hasPanel && !wide && !phone && overlayOpen && (
        <RightPanel
          hasPlan={hasPlan}
          hasAi={hasAi}
          className="fixed top-(--frame-top) right-0 bottom-0 z-40 h-auto! w-(--panel-w) shadow-overlay"
        />
      )}
      <BottomNav actions={actions} className="md:hidden" />
      <ScrollTopButton panel={column} />
      {extras}
      <Tests.TestHost />
      <IosInstallSheet />
      {/* Phones: Tanya AI as a full-screen dialog (wider: the panel's tab). */}
      {hasAi && phone && <AiChat />}
    </div>
  );
});

AppShell.displayName = "AppShell";

export default AppShell;
