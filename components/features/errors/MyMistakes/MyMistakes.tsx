"use client";

import Link from "next/link";
import React, { useMemo, useState } from "react";
import {
  LuArchive,
  LuArchiveRestore,
  LuBookOpen,
  LuListFilter,
  LuTrash2,
} from "react-icons/lu";

import Gegi from "@/components/brand/Gegi";
import RuleSheet, {
  sectionOfMistake,
} from "@/components/features/review/RuleSheet";
import ChoiceButton from "@/components/shared/patterns/choice-button";
import Button from "@/components/ui/button";
import Card from "@/components/ui/card";
import FieldLabel from "@/components/ui/field-label";
import IconButton from "@/components/ui/icon-button";
import SectionLabel from "@/components/ui/section-label";
import Select from "@/components/ui/select";
import Sheet from "@/components/ui/sheet";
import SpeakButton from "@/components/ui/speak-button";
import {
  categoryOf,
  learnHref,
  MISTAKE_CATEGORIES,
} from "@/const/mistake-categories.constant";
import { formatDate } from "@/lib/helpers/date.helper";
import { practiceOf } from "@/lib/helpers/practice-ref.helper";
import { useMediaQuery } from "@/lib/hooks/useMediaQuery";
import {
  MISTAKE_SOURCES,
  type MistakeRecord,
  type MistakeStatus,
} from "@/lib/types/mistake.types";
import { confirmDialog } from "@/stores/useConfirmStore";
import { useMistakeStore } from "@/stores/useMistakeStore";

const STATUS_LABEL: Record<MistakeStatus, string> = {
  active: "Aktif",
  mastered: "Sudah dikuasai",
  archived: "Diarsipkan",
};
// The phone's status buttons are narrow.
const STATUS_SHORT: Record<MistakeStatus, string> = {
  ...STATUS_LABEL,
  mastered: "Dikuasai",
};

/** Active mistakes per category, most first. */
export const topCategories = (items: MistakeRecord[], n: number) => {
  const m = new Map<string, number>();
  items
    .filter((x) => x.status === "active")
    .forEach((x) => m.set(x.category, (m.get(x.category) ?? 0) + 1));
  return [...m.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, n);
};

const LEARN_CLASS =
  "inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-accent-edge focus-ring hover:underline";

const MistakeCard = ({ m, phone }: { m: MistakeRecord; phone: boolean }) => {
  const setStatus = useMistakeStore((s) => s.setStatus);
  const remove = useMistakeStore((s) => s.remove);
  const cat = categoryOf(m.category);
  const [ruleOpen, setRuleOpen] = useState(false);
  // Same sheet as Ulang's "Lihat aturannya" when there is something to show
  // (the rule, its Cheat sheet section, or the grammar practice set).
  const hasSheet = !!practiceOf(m) || !!sectionOfMistake(m);
  const learn = (cls: string) =>
    hasSheet ? (
      <button
        type="button"
        onClick={() => setRuleOpen(true)}
        className={`${cls} cursor-pointer`}
      >
        <LuBookOpen aria-hidden size={15} className="max-md:hidden" />
        Pelajari aturannya
      </button>
    ) : (
      <Link href={learnHref(m.category)} className={cls}>
        <LuBookOpen aria-hidden size={15} className="max-md:hidden" />
        Pelajari aturannya
      </Link>
    );
  const toggleArchive = () =>
    setStatus(m.id, m.status === "active" ? "archived" : "active");
  const askRemove = () =>
    void confirmDialog({
      title: "Hapus dari Buku kesalahanku?",
      message:
        "Kartunya hilang dari sini dan dari Ulang. Kalau salah yang sama terulang, akan dicatat lagi.",
      confirmLabel: "Hapus",
      tone: "danger",
    }).then((ok) => ok && remove(m.id));

  // Phone (mock HP): a row; archive and delete as icons.
  if (phone)
    return (
      <div className="flex flex-col gap-1.5 border-b-2 border-line py-3 flat:border-b">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-[6px] bg-sunken px-2 py-0.5 text-xs font-bold text-ink-2">
            {cat.label}
          </span>
          <span className="text-xs font-semibold text-ink-2">
            {m.source} · {formatDate(m.lastAt)}
            {m.count > 1 && ` · terjadi ${m.count} kali`}
          </span>
        </div>
        <s className="text-sm text-bad">
          <span className="sr-only">Jawabanku: </span>
          {m.wrong}
        </s>
        <span className="flex items-center justify-between gap-2">
          <span className="font-extrabold text-ink">
            <span className="sr-only">Yang benar: </span>
            {m.correct}
          </span>
          <SpeakButton text={m.correct} size="lg" />
        </span>
        {!!m.explanation_id && (
          <span className="text-[13px] leading-[18px] text-ink-2">
            {m.explanation_id}
          </span>
        )}
        <div className="flex items-center gap-4">
          {learn(
            "inline-flex min-h-11 items-center text-sm font-bold text-accent-edge underline focus-ring",
          )}
          <span className="flex-1" />
          <IconButton
            aria-label={m.status === "active" ? "Arsipkan" : "Aktifkan lagi"}
            onClick={toggleArchive}
          >
            {m.status === "active" ? (
              <LuArchive aria-hidden size={20} />
            ) : (
              <LuArchiveRestore aria-hidden size={20} />
            )}
          </IconButton>
          <IconButton aria-label="Hapus" onClick={askRemove}>
            <LuTrash2 aria-hidden size={20} />
          </IconButton>
        </div>
        {ruleOpen && <RuleSheet m={m} onClose={() => setRuleOpen(false)} />}
      </div>
    );
  return (
    <Card className="gap-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="rounded-full bg-chip px-2.5 py-0.5 text-[12px] font-semibold text-ink-2">
          {cat.label}
        </span>
        <span className="text-[13px] font-semibold text-ink-2">
          {m.source} · {formatDate(m.lastAt)}
          {m.count > 1 && ` · terjadi ${m.count} kali`}
        </span>
      </div>
      <div className="flex flex-col gap-1.5">
        <span className="text-[15px] leading-[21px] font-medium text-ink-2">
          <span aria-hidden className="mr-1.5 font-bold text-bad">
            ✕
          </span>
          <span className="sr-only">Jawabanku: </span>
          <s className="decoration-bad decoration-2">{m.wrong}</s>
        </span>
        <span className="flex items-start gap-2 text-base leading-[22px] font-semibold text-ink">
          <span aria-hidden className="font-bold text-ok">
            ✓
          </span>
          <span className="sr-only">Yang benar: </span>
          <span className="min-w-0 flex-1">{m.correct}</span>
          <SpeakButton size="sm" text={m.correct} />
        </span>
      </div>
      {!!m.explanation_id && (
        <span className="text-[14px] leading-[19px] text-ink-2">
          {m.explanation_id}
        </span>
      )}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
        {learn(LEARN_CLASS)}
        {m.status === "active" ? (
          <Button size="sm" variant="outline" onClick={toggleArchive}>
            <LuArchive aria-hidden size={14} />
            Arsipkan
          </Button>
        ) : (
          <Button size="sm" variant="outline" onClick={toggleArchive}>
            <LuArchiveRestore aria-hidden size={14} />
            Aktifkan lagi
          </Button>
        )}
        <Button size="sm" variant="outline" onClick={askRemove}>
          <LuTrash2 aria-hidden size={14} />
          Hapus
        </Button>
      </div>
      {ruleOpen && <RuleSheet m={m} onClose={() => setRuleOpen(false)} />}
    </Card>
  );
};

// Kesalahan umum › Punyaku: "Buku kesalahanku", the learner's own mistakes
// from every feature, with the top categories and filters.
const MyMistakes = () => {
  const items = useMistakeStore((s) => s.items);
  const [cat, setCat] = useState("all");
  const [source, setSource] = useState("all");
  const [status, setStatus] = useState<MistakeStatus>("active");
  const phone = useMediaQuery("(width < 43.75rem)");
  const [filtering, setFiltering] = useState(false);

  const active = items.filter((m) => m.status === "active").length;
  const mastered = items.filter((m) => m.status === "mastered").length;
  const top = useMemo(() => topCategories(items, 5), [items]);
  const max = top[0]?.[1] ?? 1;
  const list = items.filter(
    (m) =>
      m.status === status &&
      (cat === "all" || m.category === cat) &&
      (source === "all" || m.source === source),
  );

  const catSource = (
    <>
      <FieldLabel label="Kategori">
        <Select value={cat} onChange={(e) => setCat(e.target.value)}>
          <option value="all">Semua kategori</option>
          {MISTAKE_CATEGORIES.map((c) => (
            <option key={c.id} value={c.id}>
              {c.label}
            </option>
          ))}
        </Select>
      </FieldLabel>
      <FieldLabel label="Sumber">
        <Select value={source} onChange={(e) => setSource(e.target.value)}>
          <option value="all">Semua sumber</option>
          {MISTAKE_SOURCES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </Select>
      </FieldLabel>
    </>
  );
  const listView = list.length ? (
    <ul className="m-0 flex list-none flex-col gap-3 p-0 max-md:gap-0">
      {list.map((m) => (
        <li key={m.id}>
          <MistakeCard m={m} phone={phone} />
        </li>
      ))}
    </ul>
  ) : (
    <Card tone="dashed" className="items-center py-6 text-center">
      <Gegi mood="berpikir" />
      <span className="text-sm font-semibold text-ink-2">
        Tidak ada kesalahan di filter ini.
      </span>
    </Card>
  );

  if (!items.length) {
    return (
      <Card
        tone="dashed"
        className="max-w-[760px] items-center py-8 text-center"
      >
        <Gegi mood="senang" />
        <span className="text-[15px] font-semibold text-ink">
          Buku kesalahanmu masih kosong.
        </span>
        <span className="max-w-[520px] text-sm leading-5 text-ink-2">
          Jawaban yang salah di latihan Grammar, kuis Kesalahan umum, Dikte,
          Main peran, serta Kalimatku yang kamu cek otomatis tercatat di sini,
          lalu diulang di Ulang hari ini sampai kamu menguasainya.
        </span>
      </Card>
    );
  }

  // Phone (mock HP): two figures, bars, the filters in a sheet.
  if (phone)
    return (
      <div className="flex flex-col gap-3">
        <div className="flex gap-2">
          {(
            [
              [active, "kesalahan aktif"],
              [mastered, "sudah dikuasai"],
            ] as const
          ).map(([n, label]) => (
            <div
              key={label}
              className="flex flex-col rounded-lg bg-sunken px-3.5 py-3"
            >
              <span className="text-[26px] leading-8 font-extrabold text-ink tabular-nums">
                {n}
              </span>
              <span className="text-[13px] leading-[18px] font-semibold text-ink-2">
                {label}
              </span>
            </div>
          ))}
        </div>
        {!!top.length && (
          <div className="flex flex-col gap-0.5">
            <SectionLabel>Kategori terbanyak</SectionLabel>
            <ul className="m-0 flex list-none flex-col p-0">
              {top.map(([id, n]) => (
                <li key={id} className="flex min-h-8 items-center gap-2.5">
                  <span className="w-[84px] shrink-0 font-bold text-ink">
                    {categoryOf(id).label}
                  </span>
                  <span
                    aria-hidden
                    className="h-2 flex-1 overflow-hidden rounded-full bg-sunken"
                  >
                    <span
                      className="block h-full bg-accent"
                      style={{ width: `${Math.max(6, (n / max) * 100)}%` }}
                    />
                  </span>
                  <span className="w-[72px] shrink-0 text-right text-[13px] font-bold text-ink-2 tabular-nums">
                    {n}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
        <div className="flex items-center justify-between gap-2">
          <span className="text-[13px] font-bold text-ink-2" aria-live="polite">
            {list.length} kesalahan · {STATUS_LABEL[status]}
          </span>
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={() => setFiltering(true)}
            className="flex min-h-10 cursor-pointer items-center gap-1.5 rounded-full border-2 border-control bg-surface px-3.5 font-bold text-ink focus-ring flat:border flat:border-line"
          >
            <LuListFilter aria-hidden size={18} />
            Filter
          </button>
        </div>
        {listView}
        {filtering && (
          <Sheet label="Filter" onClose={() => setFiltering(false)}>
            <div className="flex flex-col gap-[18px] pb-2">
              {catSource}
              <div className="flex flex-col gap-2">
                <SectionLabel>Status</SectionLabel>
                <div className="flex gap-2">
                  {(Object.keys(STATUS_LABEL) as MistakeStatus[]).map((st) => (
                    <ChoiceButton
                      key={st}
                      on={status === st}
                      onClick={() => setStatus(st)}
                    >
                      {STATUS_SHORT[st]}
                    </ChoiceButton>
                  ))}
                </div>
              </div>
            </div>
          </Sheet>
        )}
      </div>
    );

  return (
    <div className="flex max-w-[760px] flex-col gap-4">
      <Card className="gap-3">
        <div className="flex flex-wrap items-baseline gap-x-6 gap-y-1">
          <span className="text-2xl font-bold text-ink tabular-nums">
            {active}
            <span className="ml-1.5 text-sm font-semibold text-ink-2">
              kesalahan aktif
            </span>
          </span>
          <span className="text-sm font-semibold text-ink-2 tabular-nums">
            {mastered} sudah dikuasai
          </span>
        </div>
        {!!top.length && (
          <div className="flex flex-col gap-2">
            <SectionLabel>Kategori terbanyak</SectionLabel>
            <ul className="m-0 flex list-none flex-col gap-1.5 p-0">
              {top.map(([id, n]) => (
                <li
                  key={id}
                  className="grid grid-cols-[minmax(0,9rem)_1fr_auto] items-center gap-2.5 text-[14px] font-semibold text-ink"
                >
                  <span className="truncate">{categoryOf(id).label}</span>
                  <span aria-hidden className="h-2.5 rounded-full bg-empty">
                    <span
                      className="block h-full rounded-full bg-accent"
                      style={{ width: `${Math.max(6, (n / max) * 100)}%` }}
                    />
                  </span>
                  <span className="tabular-nums">{n}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </Card>

      <div className="grid gap-3 sm:grid-cols-3">
        {catSource}
        <FieldLabel label="Status">
          <Select
            value={status}
            onChange={(e) => setStatus(e.target.value as MistakeStatus)}
          >
            {(Object.keys(STATUS_LABEL) as MistakeStatus[]).map((s) => (
              <option key={s} value={s}>
                {STATUS_LABEL[s]}
              </option>
            ))}
          </Select>
        </FieldLabel>
      </div>

      <span className="text-[13px] font-semibold text-ink-2" aria-live="polite">
        {list.length} kesalahan
      </span>
      {listView}
    </div>
  );
};

export default MyMistakes;
