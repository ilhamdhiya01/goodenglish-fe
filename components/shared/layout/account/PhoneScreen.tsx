"use client";

import React, { useRef } from "react";
import { createPortal } from "react-dom";

import FocusHeader from "@/components/ui/focus-header";
import { useDialog } from "@/components/ui/modal/useDialog";

// A full phone screen over the app (Pengaturan, Tema, Suara): back button
// and title on top. Behaves as a dialog: Escape goes back, focus stays in.
const PhoneScreen = ({
  title,
  onBack,
  children,
}: {
  title: string;
  onBack: () => void;
  children: React.ReactNode;
}) => {
  const boxRef = useRef<HTMLDivElement>(null);
  useDialog(boxRef, onBack);

  return createPortal(
    <div
      ref={boxRef}
      role="dialog"
      aria-modal="true"
      aria-label={title}
      tabIndex={-1}
      // px-5 pt-[18px]: the room FocusHeader expects around it (as in main).
      className="fixed inset-0 z-50 flex animate-[fade-in_150ms_var(--ease-lompat)] flex-col overflow-y-auto overscroll-contain bg-paper px-5 pt-[18px] pb-[max(16px,env(safe-area-inset-bottom))] outline-none"
    >
      <FocusHeader title={title} onBack={onBack} />
      <div className="flex flex-col gap-4 pt-[18px]">{children}</div>
    </div>,
    document.body,
  );
};

export default PhoneScreen;
