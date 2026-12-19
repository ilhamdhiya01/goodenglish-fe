"use client";

import { useRouter } from "next/navigation";
import React, { useEffect, useRef, useState } from "react";

import { Ask } from "@/components/features/ask";
import AuxGuide from "@/components/features/grammar/AuxGuide/AuxGuide";
import BeenGuide from "@/components/features/grammar/BeenGuide/BeenGuide";
import ConjGuide from "@/components/features/grammar/ConjGuide/ConjGuide";
import Glossary from "@/components/features/grammar/Glossary/Glossary";
import {
  GrammarHead,
  GrammarNavContext,
} from "@/components/features/grammar/GrammarNav/GrammarNav";
import IrrGuide from "@/components/features/grammar/IrrGuide/IrrGuide";
import NumGuide from "@/components/features/grammar/NumGuide/NumGuide";
import PrepGuide from "@/components/features/grammar/PrepGuide/PrepGuide";
import TenseGuide from "@/components/features/grammar/TenseGuide/TenseGuide";
import ThisItGuide from "@/components/features/grammar/ThisItGuide/ThisItGuide";
import TopicGuide from "@/components/features/grammar/TopicGuide/TopicGuide";
import ListItem from "@/components/shared/patterns/list-item";
import FieldLabel from "@/components/ui/field-label";
import PageHeading from "@/components/ui/page-heading";
import SectionLabel from "@/components/ui/section-label";
import Select from "@/components/ui/select";
import Sheet from "@/components/ui/sheet";
import { ART_DETAIL, ART_TABLE } from "@/const/articles.constant";
import { COMP_DETAIL, COMP_TABLE } from "@/const/comparison.constant";
import { COND_DETAIL, COND_TABLE } from "@/const/conditionals.constant";
import { EMPH_DETAIL, EMPH_TABLE } from "@/const/emphasis.constant";
import { MODAL_DETAIL, MODAL_TABLE } from "@/const/modals.constant";
import { PASIF_DETAIL, PASIF_TABLE } from "@/const/passive.constant";
import { PRON_DETAIL, PRON_TABLE } from "@/const/pronouns.constant";
import { REL_DETAIL, REL_TABLE } from "@/const/relative.constant";
import { REP_DETAIL, REP_TABLE } from "@/const/reported.constant";
import { TAG_DETAIL, TAG_TABLE } from "@/const/tags.constant";
import { VING_DETAIL, VING_TABLE } from "@/const/to-ing.constant";
import {
  GRAMMAR_GROUPS,
  GRAMMAR_SUBS,
  type GrammarSub,
} from "@/lib/types/grammar.types";

const SUB: Record<GrammarSub, React.ComponentType> = {
  istilah: Glossary,
  tense: TenseGuide,
  bedo: AuxGuide,
  thit: ThisItGuide,
  been: BeenGuide,
  ask: Ask.AskGuide,
  prep: PrepGuide,
  conj: ConjGuide,
  irr: IrrGuide,
  num: NumGuide,
  pron: () => <TopicGuide d={PRON_DETAIL} table={PRON_TABLE} topic="pron" />,
  art: () => <TopicGuide d={ART_DETAIL} table={ART_TABLE} topic="art" />,
  modal: () => (
    <TopicGuide d={MODAL_DETAIL} table={MODAL_TABLE} topic="modal" />
  ),
  comp: () => <TopicGuide d={COMP_DETAIL} table={COMP_TABLE} topic="comp" />,
  pasif: () => (
    <TopicGuide d={PASIF_DETAIL} table={PASIF_TABLE} topic="pasif" />
  ),
  ving: () => <TopicGuide d={VING_DETAIL} table={VING_TABLE} topic="ving" />,
  cond: () => <TopicGuide d={COND_DETAIL} table={COND_TABLE} topic="cond" />,
  rel: () => <TopicGuide d={REL_DETAIL} table={REL_TABLE} topic="rel" />,
  rep: () => <TopicGuide d={REP_DETAIL} table={REP_TABLE} topic="rep" />,
  emph: () => <TopicGuide d={EMPH_DETAIL} table={EMPH_TABLE} topic="emph" />,
  tag: () => <TopicGuide d={TAG_DETAIL} table={TAG_TABLE} topic="tag" />,
};

// Halaman Panduan grammar — sub-tab di-URL-kan (/grammar/tense dsb), menggantikan
// localStorage 'grammarSub' versi lama.
// `sub` is validated by app/(main)/grammar/[sub]/page.tsx before it gets here.
const GrammarPage = React.memo(({ sub }: { sub: GrammarSub }) => {
  const router = useRouter();
  const Body = SUB[sub];
  const current = GRAMMAR_SUBS.find((g) => g.id === sub);
  // Phones: ▾ beside the title opens the sections as a sheet.
  const [picking, setPicking] = useState(false);
  // The list scrolls on its own: keep the open section in sight.
  const navRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const nav = navRef.current;
    const cur = nav?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!nav || !cur) return;
    // Where the row sits inside the list's own scroll.
    const top =
      cur.getBoundingClientRect().top -
      nav.getBoundingClientRect().top +
      nav.scrollTop;
    if (
      top < nav.scrollTop ||
      top + cur.offsetHeight > nav.scrollTop + nav.clientHeight
    )
      nav.scrollTop = top - nav.clientHeight / 2 + cur.offsetHeight / 2;
  }, [sub]);

  return (
    <GrammarNavContext.Provider
      value={{
        label: current?.label ?? "",
        group: current?.group ?? "",
        open: () => setPicking(true),
      }}
    >
      <section className="group/grammar flex flex-col gap-5">
        {/* Sections whose page has no GrammarDetail head get this one. */}
        <div className="group-has-[[data-grammar-head]]/grammar:hidden md:hidden">
          <GrammarHead
            fallback
            title={<PageHeading>{current?.label}</PageHeading>}
          />
        </div>
        <div className="grid items-start gap-5 lg:grid-cols-[190px_minmax(0,1fr)] lg:gap-7">
          {/* Tablet: one select; wider screens: the list of sections. */}
          <FieldLabel label="Bagian" className="max-md:hidden lg:hidden">
            <Select
              value={sub}
              aria-label={`Bagian: ${current?.label ?? ""}`}
              onChange={(e) => router.push("/grammar/" + e.target.value)}
            >
              {GRAMMAR_GROUPS.map((g) => (
                <optgroup key={g} label={g}>
                  {GRAMMAR_SUBS.filter((x) => x.group === g).map(
                    ({ id, label }) => (
                      <option key={id} value={id}>
                        {label}
                      </option>
                    ),
                  )}
                </optgroup>
              ))}
            </Select>
          </FieldLabel>
          {/* Sticky under the top bar. The whole list is taller than a
              laptop screen, so it is capped to the screen and scrolls on
              its own. */}
          <nav
            ref={navRef}
            aria-label="Bagian panduan grammar"
            className="sticky top-[calc(var(--shell-top)+24px)] hidden max-h-[calc(100dvh-var(--shell-top)-48px)] flex-col gap-0.5 overflow-y-auto overscroll-contain lg:flex"
          >
            {GRAMMAR_GROUPS.map((g) => (
              <React.Fragment key={g}>
                <span className="px-3 pt-3 pb-1 text-[11px] font-bold text-ink-3 first:pt-0">
                  {g}
                </span>
                {GRAMMAR_SUBS.filter((x) => x.group === g).map(
                  ({ id, label }) => (
                    <ListItem
                      key={id}
                      href={"/grammar/" + id}
                      active={id === sub}
                      // 36px rows keep the list of tabs short.
                      className="lg:min-h-9 lg:py-1.5"
                    >
                      {label}
                    </ListItem>
                  ),
                )}
              </React.Fragment>
            ))}
          </nav>
          <div className="flex min-w-0 flex-col gap-5">
            <Body />
          </div>
        </div>
        {picking && (
          <Sheet label="Pilih bagian" onClose={() => setPicking(false)}>
            <div className="flex flex-col gap-1 pb-1">
              {GRAMMAR_GROUPS.map((g) => (
                <React.Fragment key={g}>
                  <SectionLabel className="pt-2 pb-1 first:pt-0">
                    {g}
                  </SectionLabel>
                  {GRAMMAR_SUBS.filter((x) => x.group === g).map(
                    ({ id, label }) => (
                      <ListItem
                        key={id}
                        active={id === sub}
                        onClick={() => {
                          setPicking(false);
                          router.push("/grammar/" + id);
                        }}
                      >
                        {label}
                      </ListItem>
                    ),
                  )}
                </React.Fragment>
              ))}
            </div>
          </Sheet>
        )}
      </section>
    </GrammarNavContext.Provider>
  );
});

GrammarPage.displayName = "GrammarPage";

export default GrammarPage;
