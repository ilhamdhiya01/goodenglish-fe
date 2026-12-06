"use client";

import classNames from "classnames";
import React, { useEffect, useState } from "react";
import { LuChevronDown } from "react-icons/lu";

import Correction from "@/components/shared/patterns/correction";
import ListItem from "@/components/shared/patterns/list-item";
import MenuRow from "@/components/shared/patterns/menu-row";
import Card from "@/components/ui/card";
import PageHeading from "@/components/ui/page-heading";
import SectionLabel from "@/components/ui/section-label";
import Select from "@/components/ui/select";
import Sheet from "@/components/ui/sheet";
import SpeakButton from "@/components/ui/speak-button";
import { CHEAT_SECTIONS, type CheatBlock } from "@/const/cheatsheet.constant";
import { useMediaQuery } from "@/lib/hooks/useMediaQuery";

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

// Phone (mock HP): a table as rows, no sideways scrolling. The first column
// on the left (struck through when it is the wrong one), the second on the
// right in blue, the rest under it (named when there are more than three).
const TableRows = ({ b }: { b: TableBlock }) => (
  <div className="flex flex-col">
    {b.rows.map((row) => (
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
          {b.rows.map((row) => (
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
        <div className="flex flex-col gap-2.5 border-t-2 border-dashed border-line pt-4 first:border-t-0 first:pt-0 max-md:gap-1.5 max-md:border-t-0 max-md:pt-0">
          <span className="text-base leading-[22px] font-bold text-ink max-md:text-[15px] max-md:font-extrabold">
            Aturan {ruleNo}. {b.title}
          </span>
          <span className="text-sm leading-5 text-pretty text-ink-2 max-md:text-[13px] max-md:leading-[18px]">
            <span className="font-semibold">Kenapa: </span>
            <Rich text={b.why} />
          </span>
          <div className="flex flex-col gap-1.5">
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
            {b.bad.map((ex) => (
              <Wrong key={ex}>{ex}</Wrong>
            ))}
          </div>
          {b.check && (
            <p className="m-0 rounded-lg bg-sunken px-3.5 py-2.5 text-[14px] leading-5 text-pretty text-ink-2">
              <SectionLabel tone="green">Cek cepat · </SectionLabel>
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

const scrollTo = (id: string) =>
  document
    .getElementById(id)
    ?.scrollIntoView({ behavior: "smooth", block: "start" });

// Halaman "Cheat sheet": ringkasan aturan inti (aturan → kenapa → contoh) dalam
// satu halaman, dengan daftar isi untuk lompat ke bagian.
const CheatsheetPage = React.memo(() => {
  // The part being read, for the contents list / select. Follows scrolling:
  // the first part crossing a band near the top of the viewport.
  const [active, setActive] = useState(CHEAT_SECTIONS[0].id);
  useEffect(() => {
    const seen = new Map<string, boolean>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => seen.set(e.target.id, e.isIntersecting));
        const first = CHEAT_SECTIONS.find((s) => seen.get(s.id));
        if (first) setActive(first.id);
      },
      { rootMargin: "-25% 0px -65% 0px" },
    );
    CHEAT_SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  // /cheatsheet#tense (e.g. "Pelajari aturannya" in Buku kesalahanku): the
  // page renders after the shell loads, so the browser's own jump misses it.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id || !document.getElementById(id)) return;
    const t = setTimeout(
      () => document.getElementById(id)?.scrollIntoView({ block: "start" }),
      50,
    );
    return () => clearTimeout(t);
  }, []);

  const phone = useMediaQuery("(width < 43.75rem)");
  const [picking, setPicking] = useState(false);
  const activeTitle = CHEAT_SECTIONS.find((s) => s.id === active)?.title;

  let ruleNo = 0;
  return (
    // Flex on phones so the sticky select is bounded by the whole page, not a grid row.
    <section className="flex flex-col gap-5 lg:grid lg:grid-cols-[230px_minmax(0,1fr)] lg:items-start">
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
                {activeTitle}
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
                      scrollTo(s.id);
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
        <Select value={active} onChange={(e) => scrollTo(e.target.value)}>
          {CHEAT_SECTIONS.map((s, i) => (
            <option key={s.id} value={s.id}>
              {i + 1}. {s.title}
            </option>
          ))}
        </Select>
      </label>
      <nav
        aria-label="Isi cheat sheet"
        className="hidden max-h-[calc(100dvh-var(--shell-top)-48px)] flex-col gap-1 overflow-y-auto rounded-xl border-2 border-line bg-surface p-2 lg:sticky lg:top-[calc(var(--shell-top)+24px)] lg:flex"
      >
        {CHEAT_SECTIONS.map((s, i) => (
          <ListItem
            key={s.id}
            active={s.id === active}
            onClick={() => scrollTo(s.id)}
          >
            {i + 1}. {s.title}
          </ListItem>
        ))}
      </nav>

      <div className="flex max-w-[720px] min-w-0 flex-col gap-5">
        {CHEAT_SECTIONS.map((s, i) => (
          <Card
            key={s.id}
            id={s.id}
            pad="lg"
            section
            className="scroll-mt-[calc(var(--shell-top,0px)+76px)] gap-4 max-md:gap-3 lg:scroll-mt-[calc(var(--shell-top)+24px)]"
          >
            <h3 className="m-0 text-xl leading-[26px] font-bold tracking-[-0.01em] text-ink max-md:text-lg max-md:leading-6 max-md:font-extrabold max-md:tracking-normal">
              <span className="max-md:hidden">{i + 1}. </span>
              {s.title}
            </h3>
            {s.blocks.map((b, k) => (
              <Block
                key={k}
                b={b}
                ruleNo={b.kind === "rule" ? ++ruleNo : ruleNo}
              />
            ))}
          </Card>
        ))}
      </div>
    </section>
  );
});

CheatsheetPage.displayName = "CheatsheetPage";

export default CheatsheetPage;
