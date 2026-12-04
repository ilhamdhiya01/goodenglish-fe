import classNames from "classnames";
import React from "react";

import SpeakButton from "@/components/ui/speak-button";

interface CorrectionProps {
  /** The wrong version, shown struck through. Omit for a ✓-only line. */
  wrong?: React.ReactNode;
  right: React.ReactNode;
  /** Text the speaker reads for the right version (plain string). */
  speak?: string;
  /** Short reason under the pair. */
  why?: React.ReactNode;
  className?: string;
}

// ✕ wrong (struck through) → ✓ right (bold, speakable) → why. The marks are
// visual only; screen readers hear "Salah:" / "Benar:" instead, so the state
// never depends on color or the strike line. Phones (mock HP): no marks, the
// wrong line in red, the speaker at the right end.
const Correction = ({
  wrong,
  right,
  speak,
  why,
  className,
}: CorrectionProps) => (
  <div className={classNames("flex flex-col gap-1 max-md:gap-0.5", className)}>
    {wrong != null && (
      <div className="flex items-baseline gap-2 text-[15px] leading-[22px]">
        <span
          aria-hidden
          className="w-4 shrink-0 font-bold text-bad max-md:hidden"
        >
          ✕
        </span>
        <s className="font-medium text-ink-2 decoration-bad decoration-2 max-md:text-sm max-md:text-bad">
          <span className="sr-only">Salah: </span>
          {wrong}
        </s>
      </div>
    )}
    <div className="flex items-center gap-2 text-[15px] leading-[22px]">
      <span
        aria-hidden
        className="w-4 shrink-0 font-bold text-ok max-md:hidden"
      >
        ✓
      </span>
      <span className="font-semibold text-ink max-md:flex-1 max-md:font-extrabold">
        <span className="sr-only">Benar: </span>
        {right}
      </span>
      {speak && (
        <SpeakButton
          text={speak}
          size={30}
          icon={14}
          className="max-md:size-11!"
        />
      )}
    </div>
    {why != null && (
      <span className="pl-6 text-[14px] leading-[19px] font-medium text-ink-2 max-md:pl-0 max-md:text-[13px] max-md:leading-[18px] max-md:font-normal">
        {why}
      </span>
    )}
  </div>
);

export default Correction;
