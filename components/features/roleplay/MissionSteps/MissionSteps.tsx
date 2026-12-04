import classNames from "classnames";
import React from "react";

import type { ScenarioRoleplay } from "@/lib/types/roleplay.types";

interface MissionStepsProps {
  steps: ScenarioRoleplay["steps"];
  done: number[];
  className?: string;
}

// The mission's steps as a checklist. Ticked by the AI as the conversation
// goes; the ✓ / number and the sr-only "selesai" carry the state, not color.
const MissionSteps = ({ steps, done, className }: MissionStepsProps) => (
  <ol
    aria-label="Langkah misi"
    className={classNames("m-0 flex list-none flex-col gap-2 p-0", className)}
  >
    {steps.map((s, i) => {
      const ok = done.includes(i);
      return (
        <li key={i} className="flex items-start gap-2.5 max-md:items-center">
          <span
            aria-hidden
            className={classNames(
              "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 text-xs font-bold max-md:font-extrabold flat:border",
              ok
                ? "border-ok-line bg-ok-bg text-ok"
                : "border-control bg-surface text-ink-3 max-md:text-ink flat:border-line",
            )}
          >
            {ok ? "✓" : i + 1}
          </span>
          <span
            className={classNames(
              "pt-0.5 text-[14px] leading-5 max-md:pt-0",
              ok
                ? "font-semibold text-ink"
                : "font-medium text-ink-2 max-md:font-normal max-md:text-ink",
            )}
          >
            {s.id}
            <span className="sr-only">{ok ? " (selesai)" : " (belum)"}</span>
          </span>
        </li>
      );
    })}
  </ol>
);

export default MissionSteps;
