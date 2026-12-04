"use client";

import classNames from "classnames";
import React from "react";
import { LuSparkles } from "react-icons/lu";

import Button from "@/components/ui/button";
import IconButton from "@/components/ui/icon-button";
import { useAiChatStore } from "@/stores/useAiChatStore";

// Opens (or closes) the Tanya AI panel. Marked data-ai-trigger so the panel's
// "press outside closes" rule doesn't close and reopen it on the same press.
// `compact`: the phone top bar, the sparkles icon alone.
const AskAiButton = ({
  compact,
  className,
}: {
  compact?: boolean;
  className?: string;
}) => {
  const open = useAiChatStore((s) => s.open);
  const setOpen = useAiChatStore((s) => s.setOpen);
  const props = {
    "data-ai-trigger": true,
    "data-guide": "tanya-ai",
    "aria-expanded": open,
    onClick: () => setOpen(!open),
  };

  if (compact)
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

  return (
    <Button
      variant="outline"
      size="sm"
      {...props}
      // Never squeezed onto two lines: the level picker beside it shortens
      // instead.
      className={classNames(
        "shrink-0 whitespace-nowrap text-accent-edge",
        className,
      )}
    >
      <LuSparkles aria-hidden size={15} className="shrink-0" />
      Tanya AI
    </Button>
  );
};

export default AskAiButton;
