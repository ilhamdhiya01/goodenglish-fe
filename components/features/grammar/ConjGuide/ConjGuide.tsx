"use client";

import classNames from "classnames";
import React, { useState } from "react";

import BankPractice from "@/components/features/grammar/BankPractice/BankPractice";
import DrillGrid from "@/components/features/grammar/DrillGrid/DrillGrid";
import {
  Fold,
  JUMP,
  Traps,
} from "@/components/features/grammar/GrammarDetail/GrammarDetail";
import Card from "@/components/ui/card";
import Lead from "@/components/ui/lead";
import PageHeading from "@/components/ui/page-heading";
import SectionLabel from "@/components/ui/section-label";
import SpeakButton from "@/components/ui/speak-button";
import TextButton from "@/components/ui/text-button";
import {
  CONJ,
  CONJ_DRILL,
  CONJ_L,
  CONJ_PATTERN,
  CONJ_TRAPS,
  CORE,
  CORE_L,
} from "@/const/conjunctions.constant";
import { CONJ_JOIN } from "@/lib/content";
import { useShellData } from "@/lib/hooks/useShellData";
import type { Item } from "@/lib/types/vocab.types";

// Typed as "cj" in the vocabulary, but they don't join two ideas (tags,
// adverbs of time or opinion, fixed openers), so they stay out of this tab.
// A group shows the ones to master first plus the next few; the rest open
// on demand.
const SHOWN = 3;
const shownOf = <T extends { core: boolean }>(
  items: T[],
  all: boolean,
): T[] => {
  const sorted = [
    ...items.filter((x) => x.core),
    ...items.filter((x) => !x.core),
  ];
  return all
    ? sorted
    : sorted.slice(0, Math.max(SHOWN, items.filter((x) => x.core).length));
};

const NOT_LINKING = new Set([
  "isn't it",
  "right?",
  "already",
  "yet",
  "maybe",
  "seldom",
  "lately",
  "recently",
  "so far",
  "apparently",
  "admittedly",
  "arguably",
  "what matters is",
  "the thing is",
]);

// Sub-tab "Kata sambung", in the frame of the other grammar tabs: Intinya,
// jump links, kelompok fungsi + pasangan arti-sama-pola-beda, jebakan, latihan.
const ConjGuide = React.memo(() => {
  const { level, all } = useShellData();
  // Groups whose full list is open (by name).
  const [more, setMore] = useState<Record<string, boolean>>({});
  const [drillOpen, setDrillOpen] = useState(false);

  const cjMap: Record<string, Item> = {};
  all.forEach(({ it }) => {
    if (it[0] === "cj" && !cjMap[it[1]] && !NOT_LINKING.has(it[1]))
      cjMap[it[1]] = it;
  });
  const groupsDef = level === "pre" ? CONJ : CONJ_L[level] || [];
  const coreMap = level === "pre" ? CORE : CORE_L[level] || {};
  const used = new Set<string>();
  const mk = (x: string) => ({
    en: x,
    id: cjMap[x][3],
    ex: cjMap[x][4],
    core: !!coreMap[x],
  });
  const groups = groupsDef
    .map(([name, desc, ws]) => ({
      name,
      desc,
      items: ws
        .filter((x) => cjMap[x])
        .map((x) => {
          used.add(x);
          return mk(x);
        }),
    }))
    .filter((g) => g.items.length);
  const rest = Object.keys(cjMap).filter((x) => !used.has(x));
  if (rest.length)
    groups.push({
      name: "Lainnya",
      desc: "Kata sambung lain di level ini",
      items: rest.map(mk),
    });

  const drill = level === "beginner" ? CONJ_DRILL.slice(0, 2) : CONJ_DRILL;

  return (
    <>
      <div className="flex flex-col gap-3">
        <div className="flex max-w-[760px] flex-col gap-1.5">
          <PageHeading className="max-md:hidden">
            Kata sambung menurut fungsinya
          </PageHeading>
          <Lead>
            Pilih kata sambung dari <b>apa yang mau kamu sampaikan</b>:
            menambah, membandingkan, memberi alasan, atau mengurutkan. Cukup
            kuasai satu per kelompok dulu (yang ditandai), baru tambah variasi.
          </Lead>
        </div>
        <Card
          tone="greenBg"
          className="gap-1 self-start max-md:self-stretch max-md:border-transparent"
        >
          <SectionLabel tone="ok">Intinya</SectionLabel>
          <span className="text-base leading-[22px] font-semibold text-pretty text-ink">
            Kuasai ini dulu: {Object.keys(coreMap).join(", ")}. Sisanya variasi
            untuk tulisan dan situasi formal.
          </span>
        </Card>
        <nav
          aria-label="Lompat ke"
          className="flex gap-5 overflow-x-auto border-b border-line max-md:hidden"
        >
          <a href="#penjelasan" className={JUMP}>
            Penjelasan
          </a>
          <a href="#jebakan" className={JUMP}>
            Jebakan
          </a>
          <a href="#latihan-soal" data-guide="latihan-soal" className={JUMP}>
            Latihan soal ↓
          </a>
        </nav>
      </div>

      {level !== "beginner" && (
        <Card pad="lg" section className="gap-3">
          <div className="flex flex-col gap-1">
            <SectionLabel tone="green">
              Arti sama, pola beda · diikuti apa?
            </SectionLabel>
            <span className="text-sm leading-[22px] font-medium text-pretty text-ink-2">
              Pasangan ini artinya mirip, tapi yang kiri diikuti{" "}
              <b>kalimat lengkap</b> (ada subjek + kata kerja), yang kanan
              diikuti <b>kata benda / -ing</b>. Ini sumber salah paling sering
              setelah kata sambung dobel.
            </span>
          </div>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-2.5">
            {CONJ_PATTERN.map(([a, pa, ea, b, pb, eb]) => (
              <div
                key={a}
                className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-2.5 rounded-lg border-2 border-line bg-sunken px-3.5 py-3"
              >
                {[
                  [a, pa, ea],
                  [b, pb, eb],
                ].map(([w, p, x]) => (
                  <div key={w} className="flex min-w-0 flex-col gap-1">
                    <span className="text-[15px] font-semibold text-ink">
                      {w}
                    </span>
                    <span className="text-[13px] font-semibold text-accent-edge">
                      {p}
                    </span>
                    <div className="flex items-start gap-1.5">
                      <span className="text-[15px] leading-[22px] font-semibold text-ink">
                        {x}
                      </span>
                      <SpeakButton size="sm" text={x} />
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </Card>
      )}

      <div id="penjelasan" className="flex scroll-mt-28 flex-col gap-3">
        <SectionLabel>Penjelasan · {groups.length} fungsi</SectionLabel>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-3.5">
          {groups.map((g) => (
            <Card key={g.name} section>
              <div className="flex flex-col gap-0.5">
                <span className="text-lg leading-6 font-semibold text-ink">
                  {g.name}
                </span>
                <span className="text-[13px] font-medium text-ink-2">
                  {g.desc}
                </span>
              </div>
              {!!CONJ_JOIN[g.name] && (
                <div className="flex flex-col gap-1.5 rounded-lg border-2 border-line bg-sunken px-3.5 py-3">
                  <SectionLabel tone="green">Dua kalimat → satu</SectionLabel>
                  <span className="text-[14px] font-medium text-ink-2">
                    {CONJ_JOIN[g.name][0]}{" "}
                    <span className="font-semibold text-ink-3">+</span>{" "}
                    {CONJ_JOIN[g.name][1]}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-[15px] leading-[22px] font-semibold text-ink">
                      {CONJ_JOIN[g.name][2]}
                    </span>
                    <SpeakButton
                      size="sm"
                      text={CONJ_JOIN[g.name][2].split(" / ")[0]}
                    />
                  </div>
                  <span className="text-[13px] text-ink-2">
                    {CONJ_JOIN[g.name][3]}
                  </span>
                </div>
              )}
              {shownOf(g.items, !!more[g.name]).map((c) => (
                <div
                  key={c.en}
                  className="flex flex-col gap-1 border-t-2 border-dashed border-line pt-2.5"
                >
                  <div className="flex flex-wrap items-baseline gap-2">
                    <span
                      className={classNames(
                        "text-base font-semibold",
                        c.core ? "text-accent-edge" : "text-ink",
                      )}
                    >
                      {c.en}
                    </span>
                    <span className="text-[13px] text-ink-2">{c.id}</span>
                    {c.core && (
                      <span className="rounded-sm bg-accent-tint px-2 text-xs leading-4 font-semibold text-accent-edge">
                        Kuasai dulu
                      </span>
                    )}
                  </div>
                  <span className="text-[15px] leading-[22px] font-semibold text-ink">
                    {c.ex}
                  </span>
                </div>
              ))}
              {g.items.length > shownOf(g.items, false).length && (
                <TextButton
                  aria-expanded={!!more[g.name]}
                  onClick={() =>
                    setMore((m) => ({ ...m, [g.name]: !m[g.name] }))
                  }
                  className="self-start"
                >
                  {more[g.name]
                    ? "Tampilkan lebih sedikit"
                    : `+${g.items.length - shownOf(g.items, false).length} lainnya`}
                </TextButton>
              )}
            </Card>
          ))}
        </div>
      </div>

      <div id="jebakan" className="scroll-mt-28">
        <Traps traps={CONJ_TRAPS} />
      </div>

      <Fold
        title="Latihan cepat · gabungkan dua kalimat, ucapkan, lalu buka"
        note={`${drill.length} kalimat`}
        open={drillOpen}
        onToggle={() => setDrillOpen(!drillOpen)}
      >
        <DrillGrid rows={drill} />
      </Fold>
      <BankPractice topic="conj" />
    </>
  );
});

ConjGuide.displayName = "ConjGuide";

export default ConjGuide;
