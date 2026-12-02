"use client";

import { useRouter } from "next/navigation";
import React from "react";

import { Ask } from "@/components/features/ask";
import AuxGuide from "@/components/features/grammar/AuxGuide/AuxGuide";
import BeenGuide from "@/components/features/grammar/BeenGuide/BeenGuide";
import ConjGuide from "@/components/features/grammar/ConjGuide/ConjGuide";
import Glossary from "@/components/features/grammar/Glossary/Glossary";
import IrrGuide from "@/components/features/grammar/IrrGuide/IrrGuide";
import NumGuide from "@/components/features/grammar/NumGuide/NumGuide";
import PrepGuide from "@/components/features/grammar/PrepGuide/PrepGuide";
import TenseGuide from "@/components/features/grammar/TenseGuide/TenseGuide";
import ThisItGuide from "@/components/features/grammar/ThisItGuide/ThisItGuide";
import TopicGuide from "@/components/features/grammar/TopicGuide/TopicGuide";
import ListItem from "@/components/shared/patterns/list-item";
import FieldLabel from "@/components/ui/field-label";
import Select from "@/components/ui/select";
import { ART_DETAIL, ART_TABLE } from "@/const/articles.constant";
import { COMP_DETAIL, COMP_TABLE } from "@/const/comparison.constant";
import { COND_DETAIL, COND_TABLE } from "@/const/conditionals.constant";
import { MODAL_DETAIL, MODAL_TABLE } from "@/const/modals.constant";
import { PASIF_DETAIL, PASIF_TABLE } from "@/const/passive.constant";
import { PRON_DETAIL, PRON_TABLE } from "@/const/pronouns.constant";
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
};

// Halaman Panduan grammar — sub-tab di-URL-kan (/grammar/tense dsb), menggantikan
// localStorage 'grammarSub' versi lama.
// `sub` is validated by app/(main)/grammar/[sub]/page.tsx before it gets here.
const GrammarPage = React.memo(({ sub }: { sub: GrammarSub }) => {
  const router = useRouter();
  const Body = SUB[sub];
  const current = GRAMMAR_SUBS.find((g) => g.id === sub);

  return (
    <section className="flex flex-col gap-5">
      <div className="grid items-start gap-5 lg:grid-cols-[230px_minmax(0,1fr)]">
        {/* Phone: one select; wider screens: the list of sections. */}
        <FieldLabel label="Bagian" className="lg:hidden">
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
        {/* Not sticky: the whole list is taller than a laptop screen. */}
        <nav
          aria-label="Bagian panduan grammar"
          className="hidden flex-col gap-1 rounded-xl border-2 border-line bg-surface p-2 lg:flex"
        >
          {GRAMMAR_GROUPS.map((g) => (
            <React.Fragment key={g}>
              <span className="px-3 pt-3 pb-1 text-[13px] font-semibold text-ink-3 first:pt-1">
                {g}
              </span>
              {GRAMMAR_SUBS.filter((x) => x.group === g).map(
                ({ id, label }) => (
                  <ListItem
                    key={id}
                    href={"/grammar/" + id}
                    active={id === sub}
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
    </section>
  );
});

GrammarPage.displayName = "GrammarPage";

export default GrammarPage;
