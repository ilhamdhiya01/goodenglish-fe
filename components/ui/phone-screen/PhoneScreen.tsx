"use client";

import React, { useEffect, useRef } from "react";
import { createPortal } from "react-dom";

import FocusHeader from "@/components/ui/focus-header";
import { useDialog } from "@/components/ui/modal/useDialog";

// A full phone screen over the app (Pengaturan, Tema, Suara, Latihan soal): back button
// and title on top. Behaves as a dialog: Escape goes back, focus stays in.
const PhoneScreen = ({
  title,
  onBack,
  right,
  scrollKey,
  children,
}: {
  title: string;
  onBack: () => void;
  /** Right side of the header ("Soal 4 / 20"). */
  right?: React.ReactNode;
  /** Back to the top when it changes (the next question). */
  scrollKey?: string | number;
  children: React.ReactNode;
}) => {
  const boxRef = useRef<HTMLDivElement>(null);
  useDialog(boxRef, onBack);
  useEffect(() => {
    if (boxRef.current) boxRef.current.scrollTop = 0;
  }, [scrollKey]);

  return createPortal(
    <div
      ref={boxRef}
      role="dialog"
      aria-modal="true"
      aria-label={title}
      tabIndex={-1}
      className="fixed inset-0 z-50 animate-[fade-in_150ms_var(--ease-lompat)] overflow-y-auto overscroll-contain bg-paper outline-none"
    >
      {/* The padding sits inside the scroller: a sticky header measures
          from the scroller's padding edge, so padding there pushes it down. */}
      <div className="flex min-h-full flex-col px-5 pt-[18px] pb-[max(16px,env(safe-area-inset-bottom))]">
        <FocusHeader title={title} onBack={onBack} right={right} />
        <div className="flex flex-1 flex-col gap-4 pt-[18px]">{children}</div>
      </div>
    </div>,
    document.body,
  );
};

export default PhoneScreen;
