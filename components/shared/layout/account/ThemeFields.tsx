"use client";

import classNames from "classnames";
import React, { useId } from "react";
import { LuX } from "react-icons/lu";

import Card from "@/components/ui/card";
import IconButton from "@/components/ui/icon-button";
import Modal from "@/components/ui/modal";
import { THEME_OPTIONS, THEME_PREFS } from "@/lib/theme/theme";
import { useThemeStore } from "@/stores/useThemeStore";

// Body of the "Tema" dialog: one radio per theme, applied at once.
export const ThemeFields = () => {
  const pref = useThemeStore((s) => s.pref);
  const setPref = useThemeStore((s) => s.setPref);
  const id = useId();
  return (
    <fieldset className="m-0 flex flex-col gap-2 border-0 p-0">
      <legend className="sr-only">Tema tampilan</legend>
      {THEME_PREFS.map((p) => {
        const o = THEME_OPTIONS[p];
        return (
          <label
            key={p}
            className={classNames(
              "flex min-h-14 cursor-pointer items-center gap-3 rounded-lg border-2 px-3 py-2 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-accent",
              pref === p
                ? "border-accent bg-accent-tint"
                : "border-control bg-surface hover:bg-sunken",
            )}
          >
            <input
              type="radio"
              name="theme"
              value={p}
              checked={pref === p}
              onChange={() => setPref(p)}
              aria-labelledby={`${id}-${p}`}
              aria-describedby={`${id}-${p}-hint`}
              className="size-4 shrink-0 accent-[var(--color-accent)]"
            />
            <span className="flex min-w-0 flex-1 flex-col">
              <span
                id={`${id}-${p}`}
                className="text-[15px] font-bold text-ink"
              >
                {o.label}
              </span>
              <span id={`${id}-${p}-hint`} className="text-[13px] text-ink-2">
                {o.hint}
              </span>
            </span>
            <span aria-hidden className="flex shrink-0 -space-x-1.5">
              {o.swatch.map((c) => (
                <span
                  key={c}
                  className="size-5 rounded-full border-2 border-control"
                  style={{ background: c }}
                />
              ))}
            </span>
          </label>
        );
      })}
    </fieldset>
  );
};

// The dialog, from Menu akun (learners) and the admin sidebar.
// A choice applies at once, so there is nothing to confirm: only a close
// button (Escape and a press outside close it too).
export const ThemeDialog = ({ onClose }: { onClose: () => void }) => (
  <Modal label="Tema" onClose={onClose}>
    <Card pad="lg">
      <div className="flex items-center justify-between gap-3">
        <span className="text-xl leading-[26px] font-bold">Tema</span>
        <IconButton aria-label="Tutup" title="Tutup" onClick={onClose}>
          <LuX aria-hidden size={18} />
        </IconButton>
      </div>
      <ThemeFields />
    </Card>
  </Modal>
);
