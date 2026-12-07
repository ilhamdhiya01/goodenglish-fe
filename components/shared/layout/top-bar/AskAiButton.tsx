"use client";

import classNames from "classnames";
import React from "react";
import { LuSparkles } from "react-icons/lu";

import IconButton from "@/components/ui/icon-button";
import { useAiChatStore } from "@/stores/useAiChatStore";

// The phone top bar's sparkles icon: opens (or closes) the Tanya AI panel.
// Marked data-ai-trigger so the panel's "press outside closes" rule doesn't
// close and reopen it on the same press. Wider screens open Tanya AI from
// the right panel's tab.
const AskAiButton = ({ className }: { className?: string }) => {
  const open = useAiChatStore((s) => s.open);
  const setOpen = useAiChatStore((s) => s.setOpen);
  const props = {
    "data-ai-trigger": true,
    "data-guide": "tanya-ai",
    "aria-expanded": open,
    onClick: () => setOpen(!open),
  };

  return (
    <IconButton
      aria-label="Tanya AI"
      title="Tanya AI"
      className={classNames("max-md:text-accent", className)}
      {...props}
    >
      <LuSparkles aria-hidden size={22} />
    </IconButton>
  );
};

export default AskAiButton;
