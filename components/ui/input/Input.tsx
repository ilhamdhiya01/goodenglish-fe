import classNames from "classnames";
import React, { forwardRef, useId } from "react";

// 44px field, 16px text (iOS doesn't zoom in on focus). Sunken until focused.
// Also used on textareas, so the phone height lives in Input / Select.
export const FIELD_CLASS =
  "focus-ring min-h-11 w-full min-w-0 rounded-lg border-2 border-control bg-field px-3 py-2 text-base font-semibold text-ink outline-none transition-colors focus:border-accent focus:bg-surface disabled:cursor-not-allowed disabled:border-line disabled:text-ink-3 aria-invalid:border-bad max-md:rounded-md max-md:px-3.5 flat:border flat:border-line flat:bg-surface";

// Single-line field on phones: 52px, bold (Input, Select).
export const FIELD_PHONE = "max-md:min-h-13 max-md:font-bold";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  /** Shown under the field with a ✕; also marks the field invalid. */
  error?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, error, ...rest }, ref) => {
    const errorId = useId();
    const input = (
      <input
        ref={ref}
        {...rest}
        aria-invalid={error ? true : rest["aria-invalid"]}
        aria-describedby={error ? errorId : rest["aria-describedby"]}
        className={classNames(FIELD_CLASS, FIELD_PHONE, className)}
      />
    );
    if (!error) return input;
    return (
      <span className="flex w-full min-w-0 flex-col gap-1.5">
        {input}
        <span id={errorId} className="text-[13px] font-semibold text-bad">
          ✕ {error}
        </span>
      </span>
    );
  },
);

Input.displayName = "Input";

export default Input;
