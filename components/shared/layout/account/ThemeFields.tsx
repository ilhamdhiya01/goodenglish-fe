"use client";

import classNames from "classnames";
import React, { useId } from "react";
import { LuX } from "react-icons/lu";

import Button from "@/components/ui/button";
import Card from "@/components/ui/card";
import IconButton from "@/components/ui/icon-button";
import Modal from "@/components/ui/modal";
import SectionLabel from "@/components/ui/section-label";
import SpeakButton from "@/components/ui/speak-button";
import { THEME_OPTIONS, THEME_PREFS } from "@/lib/theme/theme";
import { useThemeStore } from "@/stores/useThemeStore";

// Body of the "Tema" dialog (and the phone Tema screen): one radio per
// theme, applied at once.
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
              "flex min-h-14 cursor-pointer items-center gap-3 rounded-lg border-2 px-3 py-2 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-accent max-md:min-h-13 max-md:px-3.5 max-md:py-0 flat:border",
              pref === p
                ? "border-accent bg-accent-tint flat:border-accent-line"
                : "border-control bg-surface hover:bg-sunken flat:border-line",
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
              className="size-4 shrink-0 accent-[var(--color-accent)] max-md:size-5"
            />
            <span className="flex min-w-0 flex-1 flex-col">
              <span
                id={`${id}-${p}`}
                className="text-[15px] font-bold text-ink max-md:font-extrabold"
              >
                {o.label}
              </span>
              <span
                id={`${id}-${p}-hint`}
                className="text-[13px] text-ink-2 max-md:hidden"
              >
                {o.hint}
              </span>
            </span>
            <span aria-hidden className="flex shrink-0 -space-x-1.5">
              {o.swatch.map((c) => (
                <span
                  key={c}
                  className="size-5 rounded-full border-2 border-control max-md:size-[18px] flat:border flat:border-line"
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

// Phone Tema screen: a word card in the theme just picked (it applies at
// once, so this is the real look). Only a picture: nothing in it reacts.
export const ThemePreview = () => {
  const pref = useThemeStore((s) => s.pref);
  const o = THEME_OPTIONS[pref];
  return (
    <div className="flex flex-col gap-2.5">
      <SectionLabel>Pratinjau · {o.label}</SectionLabel>
      <div inert aria-hidden>
        <Card>
          <SectionLabel tone="green">
            A2 · Pre-intermediate · Minggu 1
          </SectionLabel>
          <span className="flex items-center gap-3">
            <span className="font-display text-[30px] leading-9 [font-weight:var(--display-weight)] text-ink">
              have
            </span>
            <SpeakButton text="have" />
            <span className="text-[15px] text-ink-2">/hæv/</span>
          </span>
          <span className="flex flex-col">
            <span className="text-[16px] font-semibold text-ink">
              punya / memiliki
            </span>
            <span className="text-sm text-ink-2">I have two brothers.</span>
          </span>
          <span className="flex gap-2">
            <Button variant="green" size="sm" className="stamp">
              Hafal
            </Button>
            <Button size="sm">Tes cepat</Button>
          </span>
        </Card>
      </div>
      <span className="text-[13px] leading-[18px] text-ink-2">
        {o.hint} Tema langsung dipakai saat dipilih.
      </span>
    </div>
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
