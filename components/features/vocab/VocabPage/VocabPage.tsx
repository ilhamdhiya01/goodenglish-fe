"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { LuChevronDown } from "react-icons/lu";

import Jalak from "@/components/brand/Jalak";
import TenseIntro from "@/components/features/vocab/TenseIntro/TenseIntro";
import VocabFilterSheet from "@/components/features/vocab/VocabFilterSheet";
import VocabToolbar from "@/components/features/vocab/VocabToolbar/VocabToolbar";
import WeekCover from "@/components/features/vocab/WeekCover/WeekCover";
import WeekSidebar from "@/components/features/vocab/WeekSidebar/WeekSidebar";
import WordCard from "@/components/features/vocab/WordCard/WordCard";
import Card from "@/components/ui/card";
import { sharedItemsOf, VOCAB_GOAL } from "@/lib/content";
import { type Flat, flatten } from "@/lib/helpers/level-data.helper";
import { itemKey } from "@/lib/helpers/storage.helper";
import { useShellData } from "@/lib/hooks/useShellData";
import { useTujuan } from "@/stores/usePlanStore";
import { useProgressStore } from "@/stores/useProgressStore";
import { useSharedWordsStore } from "@/stores/useSharedWordsStore";
import {
  GOAL_TYPE,
  MINE_TYPE,
  SHARED_TYPE,
  useVocabUiStore,
} from "@/stores/useVocabUiStore";

const FIRST_CARDS = 40;
const MORE_CARDS = 60;

// Halaman Kosakata: sampul minggu (dengan Tes cepat) + toolbar + daftar kartu
// (≥700px baris tanpa kotak). Fokus tense dan daftar minggu: kolom kanan
// bila isi halaman cukup lebar, kalau tidak baris "Fokus tense" dan tombol
// "Minggu ▾".
const VocabPage = React.memo(() => {
  const { level, week, data, known } = useShellData();
  const type = useVocabUiStore((s) => s.type);
  const hideKnown = useVocabUiStore((s) => s.hideKnown);
  const focusKey = useVocabUiStore((s) => s.focusKey);
  const custom = useProgressStore((s) => s.custom);
  const tujuan = useTujuan();
  const [filter, setFilter] = useState(false);

  const { plan, V } = data;
  const d = V[String(week)];
  // Memoized with counts below: the list grows over several frames, and new
  // objects here would re-render the cover and toolbar on every one.
  const { goal, src } = useMemo(() => {
    const weekCards: Flat[] = d ? d.items.map((it) => ({ w: week, it })) : [];
    // The goal pack's cards come first, so the goal shows without scrolling
    // past the core words (display order only; levelData keeps its order).
    const packed = new Set(
      (VOCAB_GOAL[level]?.[tujuan]?.[week] ?? []).map(
        (it) => `${it[0]}|${it[1]}`,
      ),
    );
    const isGoal = (x: Flat) => packed.has(`${x.it[0]}|${x.it[1]}`);
    const goal = weekCards.filter(isGoal);
    return { goal, src: [...goal, ...weekCards.filter((x) => !isGoal(x))] };
  }, [d, week, level, tujuan]);
  // "Kataku (pribadi)": cards saved from Bacaan, every week of this level.
  const personal = useMemo(() => {
    const keys = new Set(custom.filter((c) => c.personal).map((c) => c.key));
    return flatten(V).filter((x) => !!x.it[6] && keys.has(x.it[6]));
  }, [custom, V]);

  // "Dari bacaan": words admins added from Bacaan for this level (week 0,
  // outside the level's cards and counts).
  const sharedWords = useSharedWordsStore((s) => s.byLevel[level]);
  const shared = useMemo<Flat[]>(
    () => (sharedWords ? sharedItemsOf(level).map((it) => ({ w: 0, it })) : []),
    [sharedWords, level],
  );

  const counts = useMemo(() => {
    const c: Record<string, number> = {
      all: src.length,
      [MINE_TYPE]: personal.length,
      [SHARED_TYPE]: shared.length,
      [GOAL_TYPE]: goal.length,
    };
    src.forEach((x) => {
      c[x.it[0]] = (c[x.it[0]] || 0) + 1;
    });
    return c;
  }, [src, goal, personal, shared]);
  const openFilter = useCallback(() => setFilter(true), []);
  let list =
    type === MINE_TYPE
      ? personal
      : type === SHARED_TYPE
        ? shared
        : type === GOAL_TYPE
          ? goal
          : src.filter((x) => type === "all" || x.it[0] === type);
  if (hideKnown)
    list = list.filter((x) => !known[itemKey(level, x.w, x.it[0], x.it[1])]);
  // "X vs Y" cards: read after the week's cards, not memorised or counted.
  const compare: Flat[] =
    d?.compare && (type === "all" || type === "w")
      ? d.compare.map((it) => ({ w: week, it }))
      : [];

  // A week can hold 350 cards: show the first ones at once and add the rest
  // in chunks over the next frames, so the page is usable sooner. Restarts
  // when the list changes; always reaches a card jumped to from search.
  const listKey = [level, week, type, hideKnown].join("|");
  const [shown, setShown] = useState({ key: listKey, n: FIRST_CARDS });
  if (shown.key !== listKey) setShown({ key: listKey, n: FIRST_CARDS });
  const focusAt = focusKey
    ? list.findIndex((x) => itemKey(level, x.w, x.it[0], x.it[1]) === focusKey)
    : -1;
  const limit = Math.max(shown.n, focusAt + 1);
  useEffect(() => {
    if (limit >= list.length) return;
    const id = requestAnimationFrame(() =>
      setShown((s) => ({ ...s, n: Math.max(s.n, limit) + MORE_CARDS })),
    );
    return () => cancelAnimationFrame(id);
  }, [limit, list.length]);

  return (
    <div className="grid items-start gap-6 @min-[56rem]:grid-cols-[minmax(0,1fr)_320px]">
      <div className="flex min-w-0 flex-col gap-4">
        <WeekCover data={data} onFilter={openFilter} />
        {filter && (
          <VocabFilterSheet
            counts={counts}
            d={d}
            onClose={() => setFilter(false)}
          />
        )}

        {/* Below 1100px the tense focus folds into one row under the cover
            (phones: in "Mode & jenis"). */}
        {d && (
          <details className="group rounded-xl border-2 border-line bg-surface max-md:hidden @min-[56rem]:hidden">
            <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-ink focus-ring">
              <span>
                <span className="text-ink-2">Fokus tense · </span>
                {d.tense?.name}
              </span>
              <LuChevronDown
                aria-hidden
                size={18}
                className="shrink-0 text-ink-2 transition-transform group-open:rotate-180"
              />
            </summary>
            <div className="flex flex-col gap-3 px-3 pb-3">
              <TenseIntro d={d} compact />
            </div>
          </details>
        )}

        {(d || type === MINE_TYPE || type === SHARED_TYPE) && (
          <>
            <VocabToolbar counts={counts} plan={plan} data={data} />
            {type === SHARED_TYPE && (
              <p className="m-0 text-[13px] leading-[18px] font-medium text-ink-2">
                Kata tambahan dari bacaan, dipilih admin untuk semua pelajar
                level ini. Boleh dihafal; tidak dihitung ke target level dan
                tidak keluar di ujian.
              </p>
            )}
            <div className="flex flex-col gap-3 md:gap-0">
              {list.slice(0, limit).map((x) => {
                const ik = itemKey(level, x.w, x.it[0], x.it[1]);
                return (
                  <WordCard
                    key={ik}
                    k={ik}
                    it={x.it}
                    focused={focusKey === ik}
                  />
                );
              })}
              {limit >= list.length && compare.length > 0 && (
                <>
                  <h3 className="m-0 mt-2 text-sm font-semibold text-ink-2">
                    Bandingkan · bacaan, tidak perlu dihafal
                  </h3>
                  {compare.map((x) => {
                    const ik = itemKey(level, x.w, x.it[0], x.it[1]);
                    return (
                      <WordCard
                        key={ik}
                        k={ik}
                        it={x.it}
                        focused={focusKey === ik}
                      />
                    );
                  })}
                </>
              )}
              {list.length === 0 &&
                compare.length === 0 &&
                (hideKnown ? (
                  <Card tone="greenBg" className="flex-row items-center gap-4">
                    <Jalak mood="senang" />
                    <span className="text-[15px] font-semibold text-ink">
                      Semua item di filter ini sudah hafal. Lanjut ke minggu
                      berikutnya.
                    </span>
                  </Card>
                ) : (
                  <Card tone="dashed" className="items-center py-8 text-center">
                    {/* A type filter came up empty. */}
                    {type !== "all" && <Jalak mood="berpikir" />}
                    <span className="text-[15px] font-semibold text-ink-2">
                      {type === MINE_TYPE
                        ? "Belum ada kartu pribadi. Simpan kata dari Bacaan dengan “Simpan ke Ulang”."
                        : "Belum ada item."}
                    </span>
                  </Card>
                ))}
            </div>
          </>
        )}
      </div>

      <aside
        aria-label="Minggu ini"
        className="paper-scroll hidden flex-col gap-4 @min-[56rem]:sticky @min-[56rem]:top-[calc(var(--shell-top)+24px)] @min-[56rem]:flex @min-[56rem]:max-h-[calc(100dvh-var(--shell-top)-48px)] @min-[56rem]:overflow-y-auto @min-[56rem]:pb-2"
      >
        {d && <TenseIntro d={d} compact />}
        <Card pad="sm" className="gap-1">
          <WeekSidebar data={data} compact />
        </Card>
      </aside>
    </div>
  );
});

VocabPage.displayName = "VocabPage";

export default VocabPage;
