"use client";

import type { Driver } from "driver.js";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

import {
  markSeen,
  pageTour,
  pickTour,
  seenTours,
  tourById,
  visibleSteps,
} from "@/lib/guide/guide";
import { useInstallOffer } from "@/lib/hooks/useInstallOffer";
import type { InstallWay } from "@/lib/install/install";
import { useAiChatStore } from "@/stores/useAiChatStore";
import { useGuideStore } from "@/stores/useGuideStore";
import { useTestRunStore } from "@/stores/useTestRunStore";

// The Panduan (?) button gives up after this long if the page has nothing to show.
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

const PHONE_ICON =
  '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/></svg>';

/** "GoodEnglish bisa dipasang" for a step with `install`, its link doing the
 * install (or showing the iPhone steps) after the tour closes. */
const installBox = (way: InstallWay, phone: boolean, act: () => void) => {
  const box = document.createElement("div");
  box.className =
    "mt-3 flex items-start gap-3 rounded-[14px] bg-sunken px-3.5 py-3 text-sm leading-5 text-ink";
  const icon = document.createElement("span");
  icon.className = "shrink-0 pt-0.5 text-accent";
  icon.innerHTML = PHONE_ICON;
  const body = document.createElement("span");
  body.className = "flex flex-col";
  const text = document.createElement("span");
  const bold = document.createElement("b");
  bold.textContent = phone
    ? "GoodEnglish bisa dipasang di HP-mu."
    : "GoodEnglish bisa dipasang sebagai aplikasi.";
  text.append(
    bold,
    phone
      ? " Bisa dibuka langsung dari layar utama, seperti aplikasi biasa."
      : " Bisa dibuka langsung dari desktop, di jendelanya sendiri.",
  );
  const row = document.createElement("span");
  row.className = "flex flex-wrap items-center gap-x-3";
  const link = document.createElement("button");
  link.type = "button";
  link.className =
    "min-h-11 cursor-pointer bg-transparent p-0 font-extrabold text-accent-edge underline focus-ring";
  link.textContent = way === "ios" ? "Cara memasang" : "Pasang sekarang";
  link.addEventListener("click", act);
  const hint = document.createElement("span");
  hint.className = "text-[13px] text-ink-2";
  hint.textContent =
    way === "ios"
      ? "lewat Safari, 4 langkah"
      : phone
        ? "atau nanti dari Pengaturan"
        : "atau nanti dari menu akun";
  row.append(link, hint);
  body.append(text, row);
  box.append(icon, body);
  return box;
};

// Panduan: shows the tour that fits (first visit, this page, the Tanya AI
// panel) once, and remembers it in the token's `guide` progress doc. Mounted
// by AppShell once progress is loaded. The library loads only when a tour
// actually starts.
const GuideHost = () => {
  const pathname = usePathname();
  const aiOpen = useAiChatStore((s) => s.open);
  const testOpen = useTestRunStore((s) => s.run !== null);
  const replay = useGuideStore((s) => s.replay);
  // Read when a step renders, so the effect needn't restart the tour.
  const install = useInstallOffer();
  const installRef = useRef(install);
  useEffect(() => {
    installRef.current = install;
  });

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
    let shownSteps: ReturnType<typeof visibleSteps> = null;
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
      shownSteps = steps;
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
            // "Mulai" ends the tour (seen), then presses the element.
            ...(step.go && {
              doneBtnText: "Mulai",
              onNextClick: (el, _step, { driver }) => {
                driver.destroy();
                (el as HTMLElement | undefined)?.click();
              },
            }),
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
          if (steps[state.activeIndex ?? -1]?.step.gegi) {
            const gegi = document.createElement("img");
            gegi.src = "/brand/gegi-bicara.webp";
            gegi.alt = "";
            gegi.width = gegi.height = 80;
            gegi.setAttribute("aria-hidden", "true");
            gegi.dataset.gegi = "bicara";
            popover.title.classList.add("ge-guide-gegi");
            popover.title.prepend(gegi);
          }
          const { way, offer } = installRef.current;
          if (way && steps[state.activeIndex ?? -1]?.step.install)
            popover.description.append(
              installBox(way, phone, () => {
                tourDriver?.destroy();
                offer();
              }),
            );
        },
        onPopoverPositioned: (popover, { state }) => {
          const box = popover.wrapper;
          if (phone) {
            // The sheet moves to the top when the element starts where the
            // sheet sits (the bottom nav).
            const el = state.activeElement as HTMLElement | undefined;
            const r = el?.getBoundingClientRect();
            const free = window.innerHeight - box.offsetHeight;
            const top = !!r && r.top > free;
            box.classList.toggle("ge-guide-top", top);
            // driver.js only scrolls elements off screen; one on screen but
            // under the sheet is scrolled up to just above it.
            if (el && r && !top && r.bottom > free) {
              el.style.scrollMarginBottom = `${box.offsetHeight + 12}px`;
              el.scrollIntoView({
                block: "nearest",
                behavior: still ? "smooth" : "auto",
              });
              el.style.scrollMarginBottom = "";
            }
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
      // Left while on the closing step (its highlighted button pressed, so
      // the page changed): that's finishing the tour, not cutting it off.
      // Otherwise it would show again over the next page's own tour.
      if (
        tourDriver?.isActive() &&
        shownSteps?.[tourDriver.getActiveIndex() ?? -1]?.step.go
      )
        markSeen(tour);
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
