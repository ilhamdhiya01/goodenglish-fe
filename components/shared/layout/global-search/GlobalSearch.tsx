"use client";

import classNames from "classnames";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { LuChevronRight, LuSearch } from "react-icons/lu";

import Gegi from "@/components/brand/Gegi";
import TargetMark from "@/components/shared/patterns/target-mark";
import Pill from "@/components/ui/pill";
import TypeBadge from "@/components/ui/type-badge";
import { LEVELS } from "@/const/levels.constant";
import { typeDef } from "@/const/vocab-types.constant";
import { sharedItemsOf } from "@/lib/content";
import type { Flat } from "@/lib/helpers/level-data.helper";
import { flatten } from "@/lib/helpers/level-data.helper";
import {
  itemKey,
  loadStr,
  saveStr,
  STORAGE_KEYS,
} from "@/lib/helpers/storage.helper";
import type { VerbForms } from "@/lib/helpers/verb-forms.helper";
import {
  buildSearchIndex,
  groupHits,
  searchVocab,
} from "@/lib/helpers/verb-forms.helper";
import { useJumpToWord } from "@/lib/hooks/useJumpToWord";
import { useShellData } from "@/lib/hooks/useShellData";
import { useUnlockedLevels } from "@/lib/hooks/useUnlockedLevels";
import { useSharedWordsStore } from "@/stores/useSharedWordsStore";

interface GlobalSearchProps {
  /** bar: field in the top row with a dropdown · screen: the phone's
   * full-screen search (results listed under the field). */
  variant?: "bar" | "screen";
  /** Called after a result is picked (the phone screen closes itself). */
  onPicked?: () => void;
  autoFocus?: boolean;
  /** Screen variant: shown left of the field (the back button). */
  before?: React.ReactNode;
}

// Pencarian global: ketik → hasil dari semua level (atau level ini) → klik →
// pindah ke level & minggu kata itu. Berbeda dari kotak cari di Kosakata yang
// hanya menyaring minggu yang dibuka.
const GlobalSearch = React.memo(
  ({ variant = "bar", onPicked, autoFocus, before }: GlobalSearchProps) => {
    const { allLevels, level } = useShellData();
    const { jumpTo } = useJumpToWord();
    const [q, setQ] = useState("");
    const [open, setOpen] = useState(variant === "screen");
    const [hi, setHi] = useState(0);
    const [scope, setScope] = useState(
      () => loadStr(STORAGE_KEYS.searchScope) || "all",
    );
    const box = useRef<HTMLDivElement>(null);
    // "Semua level" means every level this learner may open now: the
    // token's levels, and with "Wajib lulus ujian" only the opened ones.
    const allowed = useUnlockedLevels();

    // Shared words ("Dari bacaan", week 0) live outside the level's cards.
    const shared = useSharedWordsStore((s) => s.byLevel);
    const pool = useMemo<Flat[]>(
      () =>
        (scope === "level"
          ? [level]
          : LEVELS.map(([id]) => id).filter((id) =>
              allowed.includes(id as never),
            )
        ).flatMap((id) => [
          ...flatten(allLevels[id]?.V || {}).map((x) => ({ ...x, lv: id })),
          ...(shared[id] ? sharedItemsOf(id) : []).map((it) => ({
            w: 0,
            it,
            lv: id,
          })),
        ]),
      [allLevels, scope, level, allowed, shared],
    );
    // Indeks (termasuk bentuk V2/V3 per kartu) dihitung sekali per kumpulan kata, bukan per ketikan.
    const index = useMemo(() => buildSearchIndex(pool), [pool]);
    const ql = q.trim().toLowerCase();
    // Kata yang sama di beberapa level jadi satu baris (lihat groupHits).
    const results = useMemo(
      () => groupHits(searchVocab(index, ql, 120), level).slice(0, 40),
      [index, ql, level],
    );

    // Highlight goes back to the first result whenever the query changes
    // (reset during render rather than in an effect).
    const [hiFor, setHiFor] = useState(ql);
    if (hiFor !== ql) {
      setHiFor(ql);
      setHi(0);
    }
    useEffect(() => {
      if (variant === "screen") return;
      const onDoc = (e: MouseEvent) => {
        if (box.current && !box.current.contains(e.target as Node))
          setOpen(false);
      };
      document.addEventListener("mousedown", onDoc);
      return () => document.removeEventListener("mousedown", onDoc);
    }, [variant]);

    const lvName = (id?: string) => {
      const L = LEVELS.find((l) => l[0] === id);
      return L ? String(L[1]) : "";
    };
    const pick = (x: Flat) => {
      jumpTo(x.lv as string, x.w, x.it);
      setOpen(variant === "screen");
      setQ("");
      onPicked?.();
    };
    // One place of a word ("Pre-intermediate · M3"); with several, each
    // opens its own (underlined).
    const place = (p: Flat, many: boolean, className?: string) => (
      <span
        key={(p.lv || "pre") + p.w}
        onClick={(e) => {
          e.stopPropagation();
          pick(p);
        }}
        className={classNames(
          className,
          many &&
            "underline decoration-line decoration-2 underline-offset-[3px] hover:text-accent-edge hover:decoration-accent-line",
        )}
      >
        {lvName(p.lv)} · {p.w === 0 ? "Dari bacaan" : `M${p.w}`}
      </span>
    );
    const listId = "global-search-results-" + variant;
    const show = open && (variant === "screen" || ql.length > 0);

    const panel = (
      <div className="flex flex-col">
        <div className="flex flex-wrap items-center gap-2 px-3 py-2.5 max-md:px-5 max-md:pt-[18px] max-md:pb-2">
          {(["level", "all"] as const).map((s) => (
            <Pill
              key={s}
              size="sm"
              on={scope === s}
              className="max-md:min-h-10 max-md:px-3.5 max-md:text-sm max-md:font-bold"
              title={
                s === "level"
                  ? "Cari hanya di level aktif"
                  : "Cari di semua level"
              }
              onClick={() => {
                setScope(s);
                saveStr(STORAGE_KEYS.searchScope, s);
              }}
            >
              {s === "level" ? "Level ini" : "Semua level"}
            </Pill>
          ))}
          <span className="ml-auto text-[13px] font-semibold text-ink-2 tabular-nums max-md:font-bold">
            {ql
              ? `${results.length} hasil`
              : `${pool.length} kata${scope === "all" ? ` · ${allowed.length} level` : ""}`}
          </span>
        </div>
        {ql && results.length === 0 && (
          <div className="flex items-center gap-3 px-4 pt-1 pb-4 text-sm text-ink-2">
            <Gegi mood="berpikir" />
            <span>Tidak ada kata yang cocok dengan &quot;{q}&quot;.</span>
          </div>
        )}
        <div
          id={listId}
          role="listbox"
          aria-label="Hasil pencarian"
          className="max-md:px-5"
        >
          {results.map(({ x, f, viaForm, places }, i) => {
            const on = i === hi;
            return (
              // One option per word. Clicking the row opens the first place
              // (the active level first); with more places, each level label
              // opens its own. Labels are plain text inside the option, not
              // buttons: an option must not contain other controls.
              <button
                type="button"
                role="option"
                aria-selected={on}
                key={itemKey(x.lv || "pre", x.w, x.it[0], x.it[1])}
                data-testid="search-result"
                onMouseEnter={() => setHi(i)}
                onClick={() => pick(x)}
                className={classNames(
                  "flex w-full cursor-pointer items-center gap-3 border-t-2 border-line px-3.5 py-2.5 text-left max-md:box-content! max-md:min-h-14 max-md:border-t-0 max-md:border-b-2 max-md:px-0 max-md:py-2 flat:border-b",
                  // No keyboard highlight on a phone.
                  on
                    ? "bg-accent-tint max-md:bg-transparent"
                    : "bg-transparent",
                )}
              >
                <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <span className="flex flex-wrap items-center gap-2">
                    <span className="text-base leading-[22px] font-semibold wrap-anywhere text-ink max-md:text-[15px] max-md:font-bold">
                      <Marked text={x.it[1]} q={viaForm ? "" : ql} />
                      <span className="md:hidden">
                        {" · "}
                        {typeDef(x.it[0]).label.toLowerCase()}
                      </span>
                    </span>
                    <TypeBadge type={x.it[0]} className="max-md:hidden" />
                  </span>
                  <span className="text-[14px] leading-[19px] font-medium wrap-anywhere text-ink-2 max-md:text-[13px] max-md:leading-[18px]">
                    {x.it[3]}
                    {/* Phone: where the word is, on this line. */}
                    {places.map((p) => (
                      <span key={(p.lv || "pre") + p.w} className="md:hidden">
                        {" · "}
                        {place(p, places.length > 1)}
                      </span>
                    ))}
                  </span>
                  {f && (
                    <FormsLine en={x.it[1]} f={f} hit={viaForm ? ql : ""} />
                  )}
                </span>
                <span className="flex shrink-0 flex-col items-end gap-1 max-md:hidden">
                  {places.map((p) =>
                    place(
                      p,
                      places.length > 1,
                      "rounded-md px-1.5 py-0.5 text-right text-[13px] leading-[18px] font-semibold whitespace-nowrap text-ink-2",
                    ),
                  )}
                </span>
                <LuChevronRight
                  aria-hidden
                  size={18}
                  className="shrink-0 text-ink-2 md:hidden"
                />
              </button>
            );
          })}
        </div>
      </div>
    );

    const clear = (
      <button
        type="button"
        onClick={() => {
          setQ("");
          if (variant === "bar") setOpen(false);
        }}
        className="cursor-pointer rounded-sm text-[13px] font-semibold text-accent-edge underline decoration-2 underline-offset-[3px] focus-ring max-md:min-h-11 max-md:px-1 max-md:text-sm max-md:font-bold max-md:text-ink-2"
      >
        hapus
      </button>
    );

    const field = (
      <div
        className={classNames(
          "flex min-h-11 items-center gap-2.5 rounded-lg border-2 bg-field px-3.5 transition-colors focus-within:bg-surface max-md:rounded-md max-md:focus-within:bg-field flat:border",
          open ? "border-accent flat:border-line" : "border-control",
        )}
      >
        <LuSearch
          aria-hidden
          size={18}
          className="shrink-0 text-ink-2 max-md:hidden"
        />
        <input
          role="combobox"
          aria-expanded={show}
          aria-controls={listId}
          aria-label="Cari kata di semua level"
          autoFocus={autoFocus}
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setHi((h) => Math.min(h + 1, results.length - 1));
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setHi((h) => Math.max(h - 1, 0));
            } else if (e.key === "Enter" && results[hi]) pick(results[hi].x);
            else if (e.key === "Escape" && variant === "bar") setOpen(false);
          }}
          placeholder="Cari kata di semua level…"
          className="min-w-0 flex-1 border-none bg-transparent text-base font-semibold text-ink outline-none max-md:font-bold"
        />
        {q && variant === "bar" && clear}
        {variant === "bar" && !q && (
          <kbd className="hidden rounded-md border-2 border-line px-1.5 text-[11px] font-semibold text-ink-2 lg:inline">
            Esc
          </kbd>
        )}
      </div>
    );

    if (variant === "screen") {
      return (
        <div className="flex min-h-0 flex-1 flex-col">
          <div className="flex h-14 shrink-0 items-center gap-1 border-b-2 border-line pr-3 pl-1 flat:border-b">
            {before}
            <div className="min-w-0 flex-1">{field}</div>
            {q && clear}
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto">
            {panel}
            <p className="m-0 px-5 pt-4 text-[13px] leading-[18px] text-ink-2">
              Ketuk hasil untuk melompat ke katanya.
            </p>
          </div>
        </div>
      );
    }

    return (
      <div ref={box} className="relative z-30 w-full">
        {field}
        {show && (
          <div className="absolute top-[calc(100%+6px)] right-0 left-0 max-h-[min(70vh,460px)] animate-[fade-in_120ms_var(--ease-lompat)] overflow-y-auto rounded-xl border-2 border-line bg-surface shadow-overlay">
            {panel}
          </div>
        )}
      </div>
    );
  },
);

GlobalSearch.displayName = "GlobalSearch";

export default GlobalSearch;

// The part of the word that matches the query gets the target-word band.
const Marked = ({ text, q }: { text: string; q: string }) => {
  const i = q ? text.toLowerCase().indexOf(q) : -1;
  if (i < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <TargetMark>{text.slice(i, i + q.length)}</TargetMark>
      {text.slice(i + q.length)}
    </>
  );
};

// Baris bentuk kata kerja seperti di kartu ("ride → rode → ridden"). Kalau hasil muncul karena
// kata kunci cocok dengan V2/V3, bentuk itu ditebalkan supaya jelas kenapa kartunya ikut tampil.
const FormsLine = ({
  en,
  f,
  hit,
}: {
  en: string;
  f: VerbForms;
  hit: string;
}) => {
  const parts = f.same ? [en] : [en, f.v2, f.v3];
  return (
    <span className="flex flex-wrap items-center gap-1.5 text-[13px] font-semibold text-ink-2">
      <span
        className={classNames(
          "rounded-sm bg-chip px-2 text-xs leading-4 font-semibold text-ink-2",
        )}
      >
        {f.irregular ? "Irregular" : "Regular"}
      </span>
      <span className="wrap-anywhere text-ink-2">
        {parts.map((p, i) => (
          <span key={i}>
            {i > 0 && " → "}
            <span
              className={classNames(
                i > 0 &&
                  hit &&
                  p.toLowerCase().includes(hit) &&
                  "font-bold text-ink",
              )}
            >
              {p}
            </span>
          </span>
        ))}
      </span>
      {f.same && <span className="text-ink-3">V1 = V2 = V3</span>}
    </span>
  );
};
