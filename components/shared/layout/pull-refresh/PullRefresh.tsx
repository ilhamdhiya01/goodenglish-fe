"use client";

import classNames from "classnames";
import { usePathname } from "next/navigation";
import React, { useEffect, useEffectEvent, useRef, useState } from "react";

import { toast } from "@/lib/toast";
import { ROUTES } from "@/routes";

import { useRefreshApp } from "./useRefreshApp";

/** Pages that show something from the server. Not while working on something
 * (Ulang, exercises, a text, an audio): a pull by accident would disturb. */
const PAGES: string[] = [
  ROUTES.PLAN,
  ROUTES.VOCAB,
  ROUTES.READING,
  ROUTES.LISTENING,
  ROUTES.PROGRESS,
];

/** Finger travel before a touch counts as a pull. */
const SLOP = 8;
/** Room the ring needs; let go past it and the app refreshes. */
const READY_AT = 52;
/** The ring turns at least this long, else it only flickers. */
const MIN_MS = 500;

// Phones: pull the page down from its very top to refresh, as in phone apps.
// Just a ring: it fills while pulled, takes the accent once it may be let go,
// then turns until everything has arrived. Sits between the top bar and the
// page, which moves down with it.
const PullRefresh = () => {
  const pathname = usePathname();
  const on = PAGES.includes(pathname);
  const refresh = useRefreshApp();
  const boxRef = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"idle" | "ready" | "busy">("idle");
  const [said, setSaid] = useState("");

  const run = useEffectEvent(async (close: () => void) => {
    setState("busy");
    setSaid("Memuat ulang");
    const least = new Promise((r) => setTimeout(r, MIN_MS));
    try {
      await Promise.all([refresh(), least]);
      setSaid("Selesai dimuat ulang");
    } catch {
      await least;
      setSaid("");
      toast.error("Belum bisa memuat ulang. Periksa koneksi internetmu.");
    }
    close();
    setState("idle");
  });

  useEffect(() => {
    const box = boxRef.current;
    const page = box?.parentElement;
    if (!on || !box || !page) return;
    let pull: { x: number; y: number; on: boolean; h: number } | null = null;
    let busy = false;

    const height = (h: number, smooth: boolean) => {
      box.style.transition = smooth
        ? "height 280ms cubic-bezier(0.32,0.72,0,1)"
        : "none";
      box.style.height = `${h}px`;
      box.style.setProperty("--pull", String(Math.min(1, h / READY_AT)));
    };
    const end = (cancelled: boolean) => {
      const p = pull;
      pull = null;
      if (!p?.on) return;
      if (cancelled || p.h < READY_AT) {
        setState("idle");
        height(0, true);
        return;
      }
      busy = true;
      height(READY_AT, true);
      void run(() => {
        busy = false;
        height(0, true);
      });
    };
    const onStart = (e: TouchEvent) => {
      if (e.touches.length !== 1) return end(true);
      // A dialog or full screen over the page locks its scrolling.
      const covered = document.body.style.overflow === "hidden";
      if (busy || covered || window.scrollY > 0) return;
      const t = e.touches[0];
      pull = { x: t.clientX, y: t.clientY, on: false, h: 0 };
    };
    const onMove = (e: TouchEvent) => {
      if (!pull) return;
      const { clientX, clientY } = e.touches[0];
      if (!pull.on) {
        const dx = Math.abs(clientX - pull.x);
        const dy = clientY - pull.y;
        if (dx < SLOP && Math.abs(dy) < SLOP) return;
        // Sideways or up: the page's own.
        if (dy <= dx) {
          pull = null;
          return;
        }
        pull.on = true;
        pull.y += SLOP;
      }
      // Heavier the further it goes.
      const d = Math.max(0, clientY - pull.y);
      pull.h = 150 * (1 - Math.exp(-d / 230));
      height(pull.h, false);
      setState(pull.h >= READY_AT ? "ready" : "idle");
      if (e.cancelable) e.preventDefault();
    };
    const onEnd = () => end(false);
    const onCancel = () => end(true);
    page.addEventListener("touchstart", onStart, { passive: true });
    page.addEventListener("touchmove", onMove, { passive: false });
    page.addEventListener("touchend", onEnd);
    page.addEventListener("touchcancel", onCancel);
    return () => {
      page.removeEventListener("touchstart", onStart);
      page.removeEventListener("touchmove", onMove);
      page.removeEventListener("touchend", onEnd);
      page.removeEventListener("touchcancel", onCancel);
      height(0, false);
    };
  }, [on]);

  return (
    <div
      ref={boxRef}
      data-pull-refresh={state}
      className="flex h-0 flex-none items-end justify-center overflow-hidden"
    >
      <svg
        aria-hidden
        viewBox="0 0 24 24"
        className={classNames(
          "my-3.5 size-6 flex-none",
          state === "busy" && "animate-spin",
        )}
        style={{
          opacity: "var(--pull, 0)",
          rotate: "calc(-90deg + 200deg * var(--pull, 0))",
        }}
      >
        <circle
          cx="12"
          cy="12"
          r="10"
          pathLength="100"
          fill="none"
          strokeWidth="2.5"
          strokeLinecap="round"
          style={{ strokeDasharray: "calc(75px * var(--pull, 0)) 100px" }}
          className={classNames(
            "transition-[stroke] duration-150",
            state === "idle" ? "stroke-ink-3" : "stroke-accent",
          )}
        />
      </svg>
      <span role="status" className="sr-only">
        {said}
      </span>
    </div>
  );
};

export default PullRefresh;
