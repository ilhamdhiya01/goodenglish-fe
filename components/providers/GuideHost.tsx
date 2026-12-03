"use client";

import type { Driver } from "driver.js";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

import {
  markSeen,
  pageTour,
  pickTour,
  seenTours,
  tourById,
  visibleSteps,
} from "@/lib/guide/guide";
import { useAiChatStore } from "@/stores/useAiChatStore";
import { useGuideStore } from "@/stores/useGuideStore";
import { useTestRunStore } from "@/stores/useTestRunStore";

// "Lihat panduan" gives up after this long if the page has nothing to show.
const REPLAY_WAIT_MS = 3000;
// Least gap between the popover and the screen edge.
const EDGE = 12;

// Automated browsers (e2e) never get a tour unless a test asks for one, so
// it can't cover what the other tests click.
const enabled = () => {
  if (!navigator.webdriver) return true;
  try {
    return !!localStorage.getItem("ge-guide-e2e");
  } catch {
    return false;
  }
};

// A modal of the app (dialog, sheet, confirm, test) is open: wait.
const modalOpen = () => !!document.querySelector("[aria-modal='true']");

// Panduan: shows the tour that fits (first visit, this page, the Tanya AI
// panel) once, and remembers it in the token's `guide` progress doc. Mounted
// by AppShell once progress is loaded. The library loads only when a tour
// actually starts.
const GuideHost = () => {
  const pathname = usePathname();
  const aiOpen = useAiChatStore((s) => s.open);
  const testOpen = useTestRunStore((s) => s.run !== null);
  const replay = useGuideStore((s) => s.replay);

  useEffect(() => {
    if (testOpen || !enabled()) return;
    const tour = replay
      ? (pageTour(pathname) ?? tourById("awal"))
      : pickTour({ path: pathname, aiOpen, seen: seenTours() });
    if (!tour) return;

    let stopped = false;
    let starting = false;
    let frame = 0;
    let tourDriver: Driver | undefined;
    // The first element may come later (Bantuan once Main peran starts, the
    // first word card in Ulang): watch the page until it's there.
    const watch = new MutationObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => void attempt());
    });
    const giveUp = replay
      ? setTimeout(() => {
          if (starting) return;
          stopped = true;
          watch.disconnect();
          useGuideStore.getState().setReplay(false);
        }, REPLAY_WAIT_MS)
      : undefined;

    const attempt = async () => {
      if (stopped || starting) return;
      const steps = modalOpen() ? null : visibleSteps(tour);
      if (!steps?.length) return;
      starting = true;
      watch.disconnect();
      clearTimeout(giveUp);
      const { driver } = await import("driver.js");
      if (stopped) return;
      const still = !window.matchMedia("(prefers-reduced-motion: reduce)")
        .matches;
      // Phones show the tour as a bottom sheet (globals.css).
      const phone = window.matchMedia("(width < 43.75rem)").matches;
      tourDriver = driver({
        steps: steps.map(({ step, element }) => ({
          element,
          popover: {
            title: (phone && step.phoneTitle) || step.title,
            description: (phone && step.phoneText) || step.text,
            side: step.side,
          },
        })),
        popoverClass: "ge-guide",
        showProgress: steps.length > 1,
        progressText: "{{current}} dari {{total}}",
        nextBtnText: "Lanjut",
        prevBtnText: "Kembali",
        doneBtnText: "Selesai",
        closeBtnLabel: "Lewati panduan",
        animate: still,
        smoothScroll: still,
        overlayOpacity: 0.45,
        stagePadding: 6,
        stageRadius: 12,
        onPopoverRender: (popover, { state }) => {
          // A named dialog for screen readers. Not aria-modal: the app's own
          // "is a modal open?" checks must not mistake the tour for one.
          popover.wrapper.setAttribute("role", "dialog");
          popover.wrapper.setAttribute(
            "aria-label",
            state.activeStep?.popover?.title ?? "Panduan",
          );
          // Phones: progress as dots (the "2 dari 7" text stays for screen
          // readers).
          const dots = document.createElement("span");
          dots.className = "ge-guide-dots";
          dots.setAttribute("aria-hidden", "true");
          steps.forEach((_, i) => {
            const dot = document.createElement("span");
            if (i === state.activeIndex) dot.className = "on";
            dots.append(dot);
          });
          popover.wrapper.append(dots);
        },
        onPopoverPositioned: (popover, { state }) => {
          const box = popover.wrapper;
          if (phone) {
            // The sheet moves to the top when the element starts where the
            // sheet sits (the bottom nav).
            const r = state.activeElement?.getBoundingClientRect();
            box.classList.toggle(
              "ge-guide-top",
              !!r && r.top > window.innerHeight - box.offsetHeight,
            );
            return;
          }
          // driver.js lets the popover touch the screen edge: keep a gap.
          const r = box.getBoundingClientRect();
          const maxLeft = window.innerWidth - EDGE - r.width;
          const maxTop = window.innerHeight - EDGE - r.height;
          const left = Math.max(EDGE, Math.min(r.left, maxLeft));
          const top = Math.max(EDGE, Math.min(r.top, maxTop));
          if (left !== r.left || top !== r.top) {
            box.style.left = `${left}px`;
            box.style.top = `${top}px`;
            box.style.right = "auto";
            box.style.bottom = "auto";
          }
        },
        onDestroyed: () => {
          // Closed or finished by the learner; a tour cut off by leaving the
          // page or opening the AI panel comes back later.
          if (stopped) return;
          markSeen(tour);
          if (replay) useGuideStore.getState().setReplay(false);
        },
      });
      tourDriver.drive();
    };
    watch.observe(document.body, { childList: true, subtree: true });
    void attempt();

    return () => {
      stopped = true;
      watch.disconnect();
      cancelAnimationFrame(frame);
      clearTimeout(giveUp);
      tourDriver?.destroy();
    };
  }, [pathname, aiOpen, testOpen, replay]);

  return null;
};

export default GuideHost;
