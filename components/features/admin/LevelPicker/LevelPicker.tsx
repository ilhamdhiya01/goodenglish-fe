import React from "react";

import Pill from "@/components/ui/pill";
import { LEVEL_OPTIONS } from "@/const/access.constant";
import type { LevelId } from "@/lib/types/session.types";

// The level a bank or list is shown for. Phones: only the code ("A2"), so
// the five fit on one line.
const LevelPicker = ({
  value,
  onChange,
}: {
  value: LevelId;
  onChange: (level: LevelId) => void;
}) => (
  <div className="flex gap-2" role="group" aria-label="Level">
    {LEVEL_OPTIONS.map(({ id, label }) => (
      <Pill
        key={id}
        on={value === id}
        aria-label={label}
        className="max-md:flex-1 max-md:justify-center max-md:px-0"
        onClick={() => onChange(id)}
      >
        <span className="md:hidden">{label.split(" · ")[0]}</span>
        <span className="whitespace-nowrap max-md:hidden">{label}</span>
      </Pill>
    ))}
  </div>
);

export default LevelPicker;
