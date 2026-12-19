import classNames from "classnames";
import React from "react";

import { levelShort } from "@/const/levels.constant";
import { SET_LEVEL } from "@/const/practice-sets.constant";
import { useLevelStore } from "@/stores/useLevelStore";

// A set's CEFR level (SET_LEVEL), marked "Untuk levelmu" when it is the
// learner's level: a hint, never a lock.
const SetLevel = ({ id }: { id: string }) => {
  const level = useLevelStore((s) => s.level);
  const lv = SET_LEVEL[id];
  if (!lv) return null;
  const mine = lv === level;
  return (
    <span className="flex shrink-0 items-center gap-1.5 self-start">
      <span
        className={classNames(
          "rounded-sm px-2 py-0.5 text-xs leading-4 font-semibold whitespace-nowrap",
          mine
            ? "bg-accent-tint text-accent-edge [border:var(--badge-border)_solid_var(--color-accent-edge)]"
            : "bg-badge text-ink-2 [border:var(--badge-border)_solid_var(--color-ink-2)]",
        )}
      >
        {levelShort(lv)}
      </span>
      {mine && (
        <span className="text-xs font-bold whitespace-nowrap text-accent-edge">
          Untuk levelmu
        </span>
      )}
    </span>
  );
};

export default SetLevel;
