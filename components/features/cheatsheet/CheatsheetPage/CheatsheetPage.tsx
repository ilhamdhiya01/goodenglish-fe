"use client";

import classNames from "classnames";
import Link from "next/link";
import React, { useEffect, useMemo, useState } from "react";
import { LuChevronDown } from "react-icons/lu";

import Gegi from "@/components/brand/Gegi";
import Correction from "@/components/shared/patterns/correction";
import ListItem from "@/components/shared/patterns/list-item";
import MenuRow from "@/components/shared/patterns/menu-row";
import Card from "@/components/ui/card";
import Input from "@/components/ui/input";
import PageHeading from "@/components/ui/page-heading";
import SectionLabel from "@/components/ui/section-label";
import Select from "@/components/ui/select";
import Sheet from "@/components/ui/sheet";
import SpeakButton from "@/components/ui/speak-button";
import { CHEAT_SECTIONS, type CheatBlock } from "@/const/cheatsheet.constant";
import { MISTAKE_CATEGORIES } from "@/const/mistake-categories.constant";
import { type CheatRule, ruleOf } from "@/lib/helpers/cheat-rules.helper";
import { useMediaQuery } from "@/lib/hooks/useMediaQuery";
import { GRAMMAR_SUBS } from "@/lib/types/grammar.types";

// **tebal** dan *miring* → elemen. Isi tebal boleh berisi *miring*, dan isi
// miring boleh berisi **tebal** (kalimat contoh dengan kata kerja ditebalkan:
// *The shirts **are made** in Bandung.*). Bintang penutup miring tidak boleh
// diikuti bintang lain, supaya `**` di dalamnya tidak dianggap penutup.
const RICH_PARTS = /(\*\*.+?\*\*|\*(?:[^*]|\*\*[^*]+?\*\*)+?\*(?!\*))/g;

const Rich = ({ text }: { text: string }) => (
  <>
    {text.split(RICH_PARTS).map((p, k) =>
      p.startsWith("**") ? (
        <b key={k} className="font-semibold text-ink">
          <Rich text={p.slice(2, -2)} />
        </b>
      ) : p.startsWith("*") && p.length > 1 ? (
        <i key={k}>
          <Rich text={p.slice(1, -1)} />
        </i>
      ) : (
        <React.Fragment key={k}>{p}</React.Fragment>
      ),
    )}
  </>
);

// ✕ line for a wrong example without a paired right one (same look as the
// wrong line of Correction).
const Wrong = ({ children }: { children: React.ReactNode }) => (
  <div className="flex items-baseline gap-2 text-[15px] leading-[22px]">
    <span aria-hidden className="w-4 shrink-0 font-bold text-bad max-md:hidden">
      ✕
    </span>
    <s className="font-medium text-ink-2 decoration-bad decoration-2 max-md:text-sm max-md:text-bad">
      <span className="sr-only">Salah: </span>
      {children}
    </s>
  </div>
);

type TableBlock = Extract<CheatBlock, { kind: "table" }>;

// A row of the mistakes index → the rule it breaks (same page, so the hash
// change opens that rule's section).
const RowLink = ({ id }: { id?: string }) => {
  const ref = ruleOf(id);
  if (!ref) return null;
  return (
    <a
      href={`#${ref.rule.id}`}
      className="text-[13px] font-semibold whitespace-nowrap text-accent-edge underline decoration-dotted underline-offset-[3px] focus-ring"
    >
      {ref.section.title} →
    </a>
  );
};

// Phone (mock HP): a table as rows, no sideways scrolling. The first column
// on the left (struck through when it is the wrong one), the second on the
// right in blue, the rest under it (named when there are more than three).
const TableRows = ({ b }: { b: TableBlock }) => (
  <div className="flex flex-col">
    {b.rows.map((row, r) => (
      <div
        key={row.join("|")}
        className="flex flex-col gap-0.5 border-b-2 border-line py-2.5 flat:border-b"
      >
        <span className="flex justify-between gap-2">
          {b.wrong === 0 ? (
            <s className="text-sm text-bad">
              <span className="sr-only">Salah: </span>
              <Rich text={row[0]} />
            </s>
          ) : (
            <span className="font-extrabold text-ink">
              <Rich text={row[0]} />
            </span>
          )}
          <span className="text-right font-bold text-accent-edge">
            <Rich text={row[1]} />
          </span>
        </span>
        {row.slice(2).map((cell, k) => (
          <span key={k} className="text-sm text-ink-2">
            {b.head.length > 3 && (
              <span className="font-semibold">{b.head[k + 2]}: </span>
            )}
            <Rich text={cell} />
          </span>
        ))}
        {b.refs && (
          <span>
            <RowLink id={b.refs[r]} />
          </span>
        )}
      </div>
    ))}
  </div>
);

const Table = ({ b }: { b: TableBlock }) => {
  const phone = useMediaQuery("(width < 43.75rem)");
  if (phone) return <TableRows b={b} />;
  // In a table with a wrong column, the other English columns are the
  // right versions.
  const isRight = (c: number) =>
    b.wrong != null && c !== b.wrong && !!b.en?.includes(c);
  // May scroll sideways in a narrow column: focusable, so the arrow keys
  // can scroll it too.
  return (
    <div
      tabIndex={0}
      role="region"
      aria-label={`Tabel: ${b.head.join(", ")}`}
      className="overflow-x-auto rounded-lg border-2 border-line focus-ring"
    >
      <table className="w-full min-w-[560px] border-collapse text-left text-[14px] leading-5">
        <thead>
          <tr>
            {b.head.map((h, c) => (
              <th
                key={h}
                className="border-b-2 border-line bg-sunken px-3 py-2 text-[13px] leading-5 font-semibold text-ink-3"
              >
                {b.wrong === c && (
                  <span aria-hidden className="mr-1 font-bold text-bad">
                    ✕
                  </span>
                )}
                {isRight(c) && (
                  <span aria-hidden className="mr-1 font-bold text-ok">
                    ✓
                  </span>
                )}
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {b.rows.map((row, r) => (
            <tr
              key={row.join("|")}
              className="border-b-2 border-line align-top last:border-b-0"
            >
              {row.map((cell, c) => (
                <td
                  key={c}
                  className={classNames(
                    "px-3 py-2.5",
                    b.wrong === c
                      ? "font-medium text-ink-2 line-through decoration-bad decoration-2"
                      : b.en?.includes(c)
                        ? "text-[15px] leading-[22px] font-semibold text-ink"
                        : "text-ink-2",
                  )}
                >
                  <Rich text={cell} />
                  {b.refs && c === row.length - 1 && (
                    <>
                      {" "}
                      <RowLink id={b.refs[r]} />
                    </>
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

// Also used by "Lihat aturannya" in Ulang (review/RuleSheet).
export const Block = ({ b, ruleNo }: { b: CheatBlock; ruleNo: number }) => {
  switch (b.kind) {
    case "rule":
      return (
        <div className="@container flex flex-col gap-2.5 max-md:gap-2">
          <span className="text-base leading-[22px] font-bold text-ink max-md:text-[15px] max-md:font-extrabold">
            <span className="mr-2 inline-grid size-6 place-items-center rounded-full bg-sunken align-[1px] text-[13px] font-extrabold text-ink-2">
              <span className="sr-only">Aturan </span>
              {ruleNo}
            </span>
            {b.title}
          </span>
          <span className="text-sm leading-5 text-pretty text-ink-2 max-md:text-[13px] max-md:leading-[18px]">
            <Rich text={b.why} />
          </span>
          <div
            className={classNames(
              "grid gap-x-5 gap-y-3",
              b.bad.length > 0 && "@lg:grid-cols-2",
            )}
          >
            <div className="flex flex-col gap-1.5">
              <SectionLabel tone="ok">Benar</SectionLabel>
              {b.ok.map((ex) => {
                const [s, note] = ex.split("|");
                return (
                  <Correction
                    key={ex}
                    speak={s}
                    right={
                      <>
                        {s}
                        {note && (
                          <span className="ml-1.5 text-[13px] font-medium text-ink-2">
                            ({note})
                          </span>
                        )}
                      </>
                    }
                  />
                );
              })}
            </div>
            {b.bad.length > 0 && (
              <div className="flex flex-col gap-1.5 @lg:border-l-2 @lg:border-line @lg:pl-5 flat:@lg:border-l">
                <SectionLabel tone="red">Salah</SectionLabel>
                {b.bad.map((ex) => (
                  <Wrong key={ex}>{ex}</Wrong>
                ))}
              </div>
            )}
          </div>
          {b.check && (
            <p className="m-0 rounded-lg bg-sunken px-3.5 py-2.5 text-[14px] leading-5 text-pretty text-ink-2">
              <span className="font-semibold text-ink">Cek dulu: </span>
              <Rich text={b.check} />
            </p>
          )}
        </div>
      );
    case "p":
      return (
        <p className="m-0 text-sm leading-[22px] text-pretty text-ink-2">
          <Rich text={b.text} />
        </p>
      );
    case "list": {
      const Tag = b.ordered ? "ol" : "ul";
      return (
        <div className="flex flex-col gap-1.5">
          {b.title && (
            <span className="text-[15px] leading-[22px] font-semibold text-ink">
              <Rich text={b.title} />
            </span>
          )}
          <Tag
            className={classNames(
              "m-0 flex flex-col gap-1.5 pl-5 text-sm leading-[22px] text-pretty text-ink-2 marker:font-semibold marker:text-ink-3",
              b.ordered ? "list-decimal" : "list-disc",
            )}
          >
            {b.items.map((it) => (
              <li key={it}>
                <Rich text={it} />
              </li>
            ))}
          </Tag>
        </div>
      );
    }
    case "table":
      return <Table b={b} />;
    case "tip":
      return (
        <Card tone="greenBg" className="gap-1">
          <SectionLabel tone="ok">{b.label}</SectionLabel>
          <span className="text-sm leading-[22px] text-pretty text-ink">
            <Rich text={b.text} />
          </span>
        </Card>
      );
    case "phrases":
      return (
        <div className="grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-2">
          {b.items.map((p) => (
            <div
              key={p}
              className="flex items-center justify-between gap-2 rounded-lg border-2 border-line bg-surface py-2 pr-2 pl-3"
            >
              <span className="text-[15px] leading-[22px] font-semibold text-ink">
                {p}
              </span>
              <SpeakButton size="sm" text={p.replace(/…/g, "")} />
            </div>
          ))}
        </div>
      );
  }
};

const isRule = (b: CheatBlock): b is CheatRule => b.kind === "rule";

// The Grammar part that explains a section ("Grammar · Tense →").
const grammarOf = (section: string) => {
  const sub = MISTAKE_CATEGORIES.find(
    (c) => c.cheat === section && c.grammar,
  )?.grammar;
  return GRAMMAR_SUBS.find((g) => g.id === sub);
};

// Search text of a block: its words, without markup, kind or id.
const textOf = (b: CheatBlock) =>
  Object.entries(b)
    .filter(([k]) => k !== "kind" && k !== "id")
    .flatMap(([, v]) => [v].flat(2))
    .join(" ")
    .replace(/[*❌✅|]/g, "")
    .toLowerCase();

const SEARCHABLE = CHEAT_SECTIONS.filter((s) => s.id !== "kesalahan").flatMap(
  (section) => section.blocks.map((b) => ({ section, b })),
);

const Group = ({ children }: { children: React.ReactNode }) => (
  <h3 className="m-0 border-b-2 border-line pb-1.5 text-[13px] leading-5 font-bold text-ink-2 flat:border-b">
    {children}
  </h3>
);

const RULE_CARD =
  "scroll-mt-[calc(var(--shell-top,0px)+76px)] lg:scroll-mt-[calc(var(--shell-top)+24px)]";

// Halaman "Cheat sheet": satu bagian per layar (dipilih lewat #bagian atau
// #bagian/aturan), rujukan cepat dulu lalu aturan bernomor, plus pencarian
// di semua bagian.
const CheatsheetPage = React.memo(() => {
  const [active, setActive] = useState(CHEAT_SECTIONS[0].id);
  const [query, setQuery] = useState("");

  // /cheatsheet#tense or #tense/kata-kerja-keadaan (Buku kesalahanku, Ulang,
  // the rows of Kesalahan umum): open that section, then go to the rule.
  useEffect(() => {
    const read = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      const section = id.split("/")[0];
      if (!CHEAT_SECTIONS.some((s) => s.id === section)) return;
      setActive(section);
      setQuery("");
      // After the section renders.
      setTimeout(() => {
        const rule = id.includes("/") && document.getElementById(id);
        if (rule) rule.scrollIntoView({ block: "start" });
        else window.scrollTo(0, 0);
      }, 50);
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);

  const go = (id: string) => {
    window.history.replaceState(null, "", `#${id}`);
    setActive(id);
    setQuery("");
    window.scrollTo(0, 0);
  };

  const hits = useMemo(() => {
    const k = query.trim().toLowerCase();
    if (!k) return null;
    const found = SEARCHABLE.filter(({ b }) => textOf(b).includes(k));
    return [
      ...found.filter(({ b }) => isRule(b)),
      ...found.filter(({ b }) => !isRule(b)),
    ];
  }, [query]);

  const phone = useMediaQuery("(width < 43.75rem)");
  const [picking, setPicking] = useState(false);
  const index = CHEAT_SECTIONS.findIndex((s) => s.id === active);
  const section = CHEAT_SECTIONS[index];
  const rules = section.blocks.filter(isRule);
  const rest = section.blocks.filter((b) => !isRule(b));
  const grammar = grammarOf(section.id);

  return (
    // Flex on phones so the sticky select is bounded by the whole page, not a grid row.
    <section className="flex flex-col gap-5 lg:grid lg:grid-cols-[190px_minmax(0,1fr)] lg:items-start lg:gap-7">
      {/* Phone (mock HP): the page's head and an "Isi" button that stays
          under the top bar and opens the parts in a sheet. */}
      {phone && (
        <>
          <div className="flex flex-col gap-0.5">
            <span className="text-[13px] leading-[22px] font-semibold text-ink-2">
              Aturan ringkas untuk dibuka saat lupa
            </span>
            <PageHeading>Cheat sheet</PageHeading>
          </div>
          <div className="sticky top-[var(--shell-top,0px)] z-20 -mx-5 -my-2 bg-paper px-5 py-2">
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={() => setPicking(true)}
              className="flex min-h-13 w-full cursor-pointer items-center justify-between gap-2 rounded-[12px] border-2 border-line bg-surface px-3.5 text-left font-bold text-ink focus-ring flat:border"
            >
              <span className="min-w-0 truncate">
                <span className="font-semibold text-ink-2">Isi · </span>
                {section.title}
              </span>
              <LuChevronDown aria-hidden size={20} className="text-ink-2" />
            </button>
          </div>
          {picking && (
            <Sheet label="Isi" onClose={() => setPicking(false)}>
              <div className="flex flex-col pb-2">
                {CHEAT_SECTIONS.map((s) => (
                  <MenuRow
                    key={s.id}
                    title={s.title}
                    aria-current={s.id === active ? "page" : undefined}
                    onClick={() => {
                      setPicking(false);
                      go(s.id);
                    }}
                  />
                ))}
              </div>
            </Sheet>
          )}
        </>
      )}
      {/* Wider screens below lg: a sticky "Isi" select; lg: the list of parts. */}
      <label className="sticky top-[var(--shell-top,0px)] z-20 -mx-5 flex items-center gap-2.5 border-b-2 border-line bg-paper px-5 py-2.5 text-[13px] font-semibold text-ink-2 notebook-lines max-md:hidden md:-mx-8 md:px-8 lg:hidden">
        Isi
        <Select value={active} onChange={(e) => go(e.target.value)}>
          {CHEAT_SECTIONS.map((s, i) => (
            <option key={s.id} value={s.id}>
              {i + 1}. {s.title}
            </option>
          ))}
        </Select>
      </label>
      <nav
        aria-label="Isi cheat sheet"
        className="hidden max-h-[calc(100dvh-var(--shell-top)-48px)] flex-col gap-0.5 overflow-y-auto lg:sticky lg:top-[calc(var(--shell-top)+24px)] lg:flex"
      >
        {CHEAT_SECTIONS.map((s, i) => (
          <ListItem
            key={s.id}
            active={!hits && s.id === active}
            onClick={() => go(s.id)}
          >
            {i + 1}. {s.title}
          </ListItem>
        ))}
      </nav>

      <div className="flex min-w-0 flex-col gap-5">
        <Input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cari aturan: yet, look at, am agree…"
          aria-label="Cari di cheat sheet"
        />
        {hits ? (
          <div className="flex flex-col gap-4">
            <h2 className="m-0 text-xl leading-[26px] font-bold text-ink max-md:text-lg">
              {hits.length} hasil untuk “{query.trim()}”
            </h2>
            {hits.length === 0 && (
              <div className="flex items-center gap-3 text-sm text-ink-2">
                <Gegi mood="berpikir" />
                <p className="m-0">
                  Tidak ada yang cocok. Coba kata lain, misalnya “yet” atau
                  “look”.
                </p>
              </div>
            )}
            {hits.map(({ section: s, b }) => (
              <Card
                key={`${s.id}:${s.blocks.indexOf(b)}`}
                section
                className="gap-2"
              >
                <SectionLabel>{s.title}</SectionLabel>
                <Block
                  b={b}
                  ruleNo={
                    isRule(b) ? s.blocks.filter(isRule).indexOf(b) + 1 : 0
                  }
                />
              </Card>
            ))}
          </div>
        ) : (
          <div
            id={section.id}
            className="flex scroll-mt-[calc(var(--shell-top,0px)+76px)] flex-col gap-6 lg:scroll-mt-[calc(var(--shell-top)+24px)]"
          >
            <div className="flex flex-col gap-1">
              <h2 className="m-0 text-[23px] leading-7 font-extrabold tracking-[-0.01em] text-ink max-md:sr-only">
                {index + 1}. {section.title}
              </h2>
              {grammar && (
                <p className="m-0 text-sm leading-[22px] text-pretty text-ink-2">
                  Aturan singkatnya di sini. Penjelasan dan latihan ada di{" "}
                  <Link
                    href={`/grammar/${grammar.id}`}
                    className="font-semibold text-accent-edge underline decoration-dotted underline-offset-[3px] focus-ring"
                  >
                    Grammar · {grammar.label} →
                  </Link>
                </p>
              )}
            </div>
            {rest.length > 0 && (
              <div className="flex flex-col gap-4">
                <Group>Rujukan cepat</Group>
                {rest.map((b, k) => (
                  <Block key={k} b={b} ruleNo={0} />
                ))}
              </div>
            )}
            {rules.length > 0 && (
              <div className="flex flex-col gap-3">
                <Group>Aturan · {rules.length}</Group>
                {rules.map((b, k) => (
                  <Card key={b.id} id={b.id} section className={RULE_CARD}>
                    <Block b={b} ruleNo={k + 1} />
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
});

CheatsheetPage.displayName = "CheatsheetPage";

export default CheatsheetPage;
