"use client";

import classNames from "classnames";
import React, { useMemo, useState } from "react";
import { LuChevronDown } from "react-icons/lu";

import AnswerOption from "@/components/shared/patterns/answer-option";
import Correction from "@/components/shared/patterns/correction";
import ListItem from "@/components/shared/patterns/list-item";
import ActionBar from "@/components/ui/action-bar";
import Button from "@/components/ui/button";
import Card from "@/components/ui/card";
import FieldLabel from "@/components/ui/field-label";
import Lead from "@/components/ui/lead";
import PageHeading from "@/components/ui/page-heading";
import Pill from "@/components/ui/pill";
import SectionLabel from "@/components/ui/section-label";
import Select from "@/components/ui/select";
import Sheet from "@/components/ui/sheet";
import SpeakButton from "@/components/ui/speak-button";
import Tabs from "@/components/ui/tabs";
import { LEVELS, LV_SHORT } from "@/const/levels.constant";
import {
  ERROR_GROUP_CATEGORY,
  ERROR_GROUP_RULE,
  FALLBACK_CATEGORY,
} from "@/const/mistake-categories.constant";
import { VOCAB_ERRORS } from "@/lib/content";
import { speak } from "@/lib/helpers/speech.helper";
import { useMediaQuery } from "@/lib/hooks/useMediaQuery";
import type { ErrorGroup } from "@/lib/types/scenario.types";
import type { LevelId } from "@/lib/types/session.types";
import { useLevelStore } from "@/stores/useLevelStore";
import { addMistake, useMistakeStore } from "@/stores/useMistakeStore";

import MyMistakes from "../MyMistakes";

interface ErrQ {
  cat: string;
  wrong: string;
  right: string;
  why: string;
  opts: [string, string];
}

const LEVEL_OPTIONS: [string, string][] = [
  ["all", "Semua level"],
  ...LEVELS.map((l) => [l[0], l[1]] as [string, string]),
];

const shuffle = <T,>(a: T[]) => {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
};

// Halaman "Kesalahan umum": mode baca (kartu per kategori) + kuis "mana yang benar".
type Mode = "read" | "quiz" | "mine";

const ErrorsPage = React.memo(
  ({ initialMode = "read" }: { initialMode?: Mode }) => {
    const level = useLevelStore((s) => s.level);
    const [lv, setLv] = useState<string>(level);
    const [mode, setModeState] = useState<Mode>(initialMode);
    // Another level picked (top bar): follow it, as a fresh visit would. A
    // running quiz goes back to Baca (its questions were the old level's),
    // as picking a level here does; Punyaku is every level, it stays.
    const [shownLevel, setShownLevel] = useState(level);
    if (shownLevel !== level) {
      setShownLevel(level);
      setLv(level);
      if (mode === "quiz") setModeState("read");
    }
    const mineCount = useMistakeStore(
      (s) => s.items.filter((m) => m.status === "active").length,
    );
    // "Punyaku" lives in the URL (?bagian=punyaku), so it can be linked to.
    const setMode = (m: Mode) => {
      setModeState(m);
      window.history.replaceState(
        null,
        "",
        m === "mine" ? "?bagian=punyaku" : window.location.pathname,
      );
    };
    const [order, setOrder] = useState<number[]>([]);
    const [i, setI] = useState(0);
    const [picked, setPicked] = useState<string | null>(null);
    const [score, setScore] = useState({ ok: 0, n: 0 });

    const groups = (VOCAB_ERRORS as ErrorGroup[]).filter(
      (g) => lv === "all" || (g.lv || "pre") === lv,
    );
    const pool = useMemo<ErrQ[]>(
      () =>
        groups.flatMap((g) =>
          g.items.map(([wrong, right, why]) => ({
            cat: g.cat,
            wrong,
            right: right.split(" / ")[0],
            why: why || "",
            opts:
              Math.random() < 0.5
                ? [wrong, right.split(" / ")[0]]
                : [right.split(" / ")[0], wrong],
          })),
        ),
      // eslint-disable-next-line react-hooks/exhaustive-deps
      [lv],
    );

    const start = () => {
      setOrder(shuffle(pool.map((_, k) => k)));
      setI(0);
      setPicked(null);
      setScore({ ok: 0, n: 0 });
      setMode("quiz");
    };
    const q = order.length ? pool[order[i % order.length]] : null;
    const next = () => {
      setI((k) => k + 1);
      setPicked(null);
    };
    const choose = (o: string) => {
      if (picked || !q) return;
      setPicked(o);
      setScore((s) => ({ ok: s.ok + (o === q.right ? 1 : 0), n: s.n + 1 }));
      if (o === q.right) speak(q.right);
      else
        addMistake({
          source: "Kuis Kesalahan umum",
          wrong: o,
          correct: q.right,
          explanation_id: q.why,
          category: ERROR_GROUP_CATEGORY[q.cat] ?? FALLBACK_CATEGORY,
          rule: ERROR_GROUP_RULE[q.cat],
          level: (lv === "all" ? level : lv) as LevelId,
          refId: q.cat,
        });
    };

    const catId = (cat: string) =>
      "kat-" + cat.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    const pickLevel = (v: string) => {
      setLv(v);
      setMode("read");
    };
    const options = q?.opts.map((o, k) => (
      <AnswerOption
        key={o}
        letter={"AB"[k]}
        data-testid="error-option"
        disabled={!!picked}
        onClick={() => choose(o)}
        state={
          !picked
            ? "idle"
            : o === q.right
              ? "correct"
              : o === picked
                ? "wrong"
                : "dimmed"
        }
      >
        {o}
      </AnswerOption>
    ));

    // Phone (mock HP): the level is the page's title (a sheet), the three
    // parts are tabs, Baca is rows and the quiz's button sits in the bar.
    const phone = useMediaQuery("(width < 43.75rem)");
    const [levelSheet, setLevelSheet] = useState(false);
    if (phone)
      return (
        <section className="flex flex-col gap-3">
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={() => setLevelSheet(true)}
            className="flex min-h-11 cursor-pointer flex-col self-start text-left focus-ring"
          >
            <span className="text-[13px] leading-[22px] font-semibold text-ink-2">
              Kesalahan umum
            </span>
            <span className="text-[22px] leading-7 font-extrabold text-ink">
              {LEVEL_OPTIONS.find(([id]) => id === lv)?.[1]}
              <LuChevronDown
                aria-hidden
                size={20}
                className="ml-1.5 inline align-[-2px] text-ink-2"
              />
            </span>
          </button>
          <Tabs
            label="Bagian Kesalahan umum"
            value={mode}
            onChange={(m) => (m === "quiz" ? start() : setMode(m))}
            items={[
              { id: "read", label: "Baca" },
              { id: "quiz", label: `Kuis · ${pool.length}` },
              { id: "mine", label: `Punyaku · ${mineCount}`, guide: "punyaku" },
            ]}
          />

          {mode === "mine" && <MyMistakes />}

          {mode === "quiz" && q && (
            <>
              <div className="flex justify-between gap-2 text-[13px] font-bold text-ink-2">
                <span>Mana yang benar?</span>
                <span className="tabular-nums">
                  benar {score.ok}/{score.n} · soal {(i % order.length) + 1}/
                  {order.length}
                </span>
              </div>
              <div className="flex flex-col gap-2.5">{options}</div>
              {picked && (
                <>
                  <div
                    role="status"
                    className={classNames(
                      "flex flex-col gap-0.5 rounded-lg px-3.5 py-3",
                      picked === q.right ? "bg-ok-bg" : "bg-bad-bg",
                    )}
                  >
                    <span
                      className={classNames(
                        "flex items-center justify-between gap-2 font-extrabold",
                        picked === q.right ? "text-ok" : "text-bad",
                      )}
                    >
                      {picked === q.right
                        ? "✓ Benar."
                        : "✕ Yang benar: " + q.right}
                      {picked !== q.right && (
                        <SpeakButton size={28} icon={13} text={q.right} />
                      )}
                    </span>
                    {!!q.why && (
                      <span className="text-sm leading-5 text-ink">
                        {q.why}
                      </span>
                    )}
                  </div>
                  <ActionBar>
                    <Button variant="green" size="lg" onClick={next}>
                      Soal berikutnya →
                    </Button>
                  </ActionBar>
                </>
              )}
            </>
          )}

          {mode === "read" &&
            groups.map((g) => (
              <div
                key={g.cat}
                id={catId(g.cat)}
                className="flex scroll-mt-[calc(var(--shell-top,0px)+16px)] flex-col"
              >
                <SectionLabel>{g.cat}</SectionLabel>
                {g.items.map(([wrong, right, why], k) => (
                  <Correction
                    key={k}
                    wrong={wrong}
                    right={right}
                    speak={right.split(" / ")[0]}
                    why={why || undefined}
                    className="border-b-2 border-line py-3 flat:border-b"
                  />
                ))}
              </div>
            ))}

          {levelSheet && (
            <Sheet label="Level" onClose={() => setLevelSheet(false)}>
              {LEVEL_OPTIONS.map(([id, name]) => (
                <ListItem
                  key={id}
                  active={id === lv}
                  onClick={() => {
                    pickLevel(id);
                    setLevelSheet(false);
                  }}
                >
                  {name}
                </ListItem>
              ))}
            </Sheet>
          )}
        </section>
      );

    return (
      <section className="flex flex-col gap-5">
        <div className="flex max-w-[760px] flex-col gap-1.5">
          <PageHeading>Kesalahan umum penutur Indonesia</PageHeading>
          <Lead>
            Pola salah yang muncul karena struktur bahasa Indonesia terbawa.
            Baca yang benar keras-keras sampai yang salah terdengar aneh, lalu
            uji diri dengan kuis &quot;mana yang benar&quot;.
          </Lead>
        </div>

        <div className="flex flex-wrap items-end justify-between gap-3">
          <FieldLabel
            label="Level"
            className={classNames(
              "w-full max-w-[260px]",
              mode === "mine" && "invisible",
            )}
          >
            <Select value={lv} onChange={(e) => pickLevel(e.target.value)}>
              {LEVEL_OPTIONS.map(([lvId, name]) => (
                <option key={lvId} value={lvId}>
                  {name}
                </option>
              ))}
            </Select>
          </FieldLabel>
          <div className="flex flex-wrap gap-2">
            <Pill on={mode === "read"} onClick={() => setMode("read")}>
              Baca
            </Pill>
            <Pill on={mode === "quiz"} onClick={start}>
              Kuis · {pool.length} soal
            </Pill>
            <Pill
              on={mode === "mine"}
              data-guide="punyaku"
              onClick={() => setMode("mine")}
            >
              Punyaku · {mineCount}
            </Pill>
          </div>
        </div>

        {mode === "mine" && <MyMistakes />}

        {mode === "quiz" && q && (
          <Card pad="lg" className="max-w-[760px] gap-4">
            <div className="flex flex-wrap justify-between gap-2.5">
              <SectionLabel>{q.cat}</SectionLabel>
              <span className="text-[13px] font-semibold text-ink-2">
                benar {score.ok}/{score.n} · soal {(i % order.length) + 1}/
                {order.length}
              </span>
            </div>
            <span className="text-[15px] font-medium text-ink-2">
              Mana yang benar? Ucapkan dulu dalam hati, lalu pilih.
            </span>
            <div className="grid gap-2.5 md:grid-cols-2">{options}</div>
            {picked && (
              <div className="flex flex-col gap-2.5 border-t-2 border-dashed border-line pt-3.5">
                <span
                  role="status"
                  className={classNames(
                    "flex items-center gap-2 text-[15px] font-semibold",
                    picked === q.right ? "text-ok" : "text-bad",
                  )}
                >
                  {picked === q.right ? "✓ Benar." : "✕ Yang benar: " + q.right}
                  <SpeakButton size={28} icon={13} text={q.right} />
                </span>
                {!!q.why && (
                  <span className="text-sm leading-5 text-ink-2">{q.why}</span>
                )}
                <Button variant="green" className="self-start" onClick={next}>
                  Soal berikutnya →
                </Button>
              </div>
            )}
          </Card>
        )}

        {mode === "read" && (
          <div className="grid items-start gap-5 @min-[56rem]:grid-cols-[minmax(0,1fr)_280px]">
            <div className="flex min-w-0 flex-col gap-4">
              {groups.map((g) => (
                <Card
                  key={g.cat}
                  id={catId(g.cat)}
                  pad="lg"
                  className="scroll-mt-[calc(var(--shell-top,0px)+16px)] gap-3"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-xl leading-[26px] font-bold text-ink">
                      {g.cat}
                    </span>
                    <span className="text-[13px] font-semibold text-ink-2">
                      {g.items.length} butir · {LV_SHORT[g.lv] || "PRE"}
                    </span>
                  </div>
                  {g.items.map(([wrong, right, why], k) => (
                    <Correction
                      key={k}
                      wrong={wrong}
                      right={right}
                      speak={right.split(" / ")[0]}
                      why={why || undefined}
                      className="border-t-2 border-dashed border-line pt-3"
                    />
                  ))}
                </Card>
              ))}
            </div>
            <nav
              aria-label="Kategori"
              className="hidden flex-col gap-1 rounded-xl border-2 border-line bg-surface p-2 @min-[56rem]:sticky @min-[56rem]:top-[calc(var(--shell-top)+24px)] @min-[56rem]:flex"
            >
              <SectionLabel className="px-3 pt-1.5 pb-1">
                {groups.length} kategori
              </SectionLabel>
              {groups.map((g) => (
                <ListItem
                  key={g.cat}
                  href={"#" + catId(g.cat)}
                  trailing={g.items.length}
                >
                  {g.cat}
                </ListItem>
              ))}
            </nav>
          </div>
        )}
      </section>
    );
  },
);

ErrorsPage.displayName = "ErrorsPage";

export default ErrorsPage;
