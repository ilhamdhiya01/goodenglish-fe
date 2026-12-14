"use client";

import React, { useEffect, useRef } from "react";

import Pembuka from "@/components/features/onboarding/Pembuka";
import { lockScroll } from "@/lib/helpers/scroll-lock.helper";
import { useTestRunStore } from "@/stores/useTestRunStore";

import ExamFlow from "./ExamFlow";
import PlacementFlow from "./PlacementFlow";

// The first-run flow, Tes penempatan and Ujian akhir level take the whole
// screen, over the app.
const TestHost = () => {
  const run = useTestRunStore((s) => s.run);
  const close = useTestRunStore((s) => s.close);
  const box = useRef<HTMLDivElement>(null);

  // Lock the page behind (shared lock: the "Keluar?" dialog on top may
  // close after this) and move focus in.
  const isOpen = !!run;
  useEffect(() => {
    if (!isOpen) return;
    const unlock = lockScroll();
    box.current?.focus();
    return unlock;
  }, [isOpen]);

  if (!run) return null;
  return (
    <div
      ref={box}
      role="dialog"
      aria-modal="true"
      aria-label={
        run.kind === "exam"
          ? "Ujian akhir level"
          : run.kind === "placement"
            ? "Tes penempatan"
            : "Selamat datang"
      }
      tabIndex={-1}
      className="fixed inset-0 z-40 overflow-y-auto bg-paper outline-none"
    >
      {/* The first-run flow lays out its own full-width header and footer. */}
      {run.kind === "pembuka" ? (
        <Pembuka onClose={close} />
      ) : (
        <div className="mx-auto flex w-full max-w-[720px] flex-col gap-5 px-5 pt-[18px] pb-[calc(32px+env(safe-area-inset-bottom))] max-md:min-h-full max-md:gap-4 md:px-8 md:pt-12">
          {run.kind === "placement" ? (
            <PlacementFlow onClose={close} />
          ) : (
            <ExamFlow key={run.level} level={run.level} onClose={close} />
          )}
        </div>
      )}
    </div>
  );
};

export default TestHost;
