"use client";

import classNames from "classnames";
import { useRouter, useSearchParams } from "next/navigation";
import React, { useState } from "react";
import { LuChevronDown, LuPause, LuPlay } from "react-icons/lu";

import { Roleplay } from "@/components/features/roleplay";
import ListItem from "@/components/shared/patterns/list-item";
import WordTile from "@/components/shared/patterns/word-tile";
import ActionBar from "@/components/ui/action-bar";
import Button from "@/components/ui/button";
import Card from "@/components/ui/card";
import FieldLabel from "@/components/ui/field-label";
import Lead from "@/components/ui/lead";
import PageHeading, {
  PAGE_TITLE,
} from "@/components/ui/page-heading/PageHeading";
import Pill from "@/components/ui/pill";
import SectionLabel from "@/components/ui/section-label";
import Select from "@/components/ui/select";
import Sheet from "@/components/ui/sheet";
import SpeakButton from "@/components/ui/speak-button";
import TextButton from "@/components/ui/text-button";
import { LEVELS } from "@/const/levels.constant";
import { VOCAB_SCEN, VOCAB_SCEN_KEY } from "@/lib/content";
import { cocokTujuan, skenarioUntuk } from "@/lib/helpers/scenario.helper";
import {
  preparingText,
  speak,
  speakAll,
  speakingText,
  stopSpeaking,
} from "@/lib/helpers/speech.helper";
import { useMediaQuery } from "@/lib/hooks/useMediaQuery";
import { laporAktivitas } from "@/lib/rencana/lapor";
import type { Scenario } from "@/lib/types/scenario.types";
import { ROUTES } from "@/routes";
import { useAccessStore } from "@/stores/useAccessStore";
import { useLevelStore } from "@/stores/useLevelStore";
import { useTujuan } from "@/stores/usePlanStore";

const SC = VOCAB_SCEN as Scenario[];
// The learner's role: "You" in most dialogues, "A" in the ones written as an
// A/B pair (Kenalan pertama kali). Where both appear, "A" is the other
// person (Small talk sebelum meeting: A, You).
const learnerRole = (lines: Scenario["lines"]) =>
  lines.some((l) => l[0] === "You") ? "You" : "A";
// Phone (mock HP): key phrases as round chips; the practice toggles as big.
const CHIP = "min-h-10 rounded-full text-sm";
const PILL = "max-md:min-h-10 max-md:px-3.5 max-md:text-sm max-md:font-bold";

// Halaman Skenario: daftar skenario per level, dialog 8–12 baris sebagai
// gelembung (lawan bicara kiri, "You" kanan), frasa kunci, variasi jawaban.
const ScenarioPage = React.memo(() => {
  const level = useLevelStore((s) => s.level);
  const router = useRouter();
  // "Main peran" needs its own permission on the token (and an AI behind it).
  const canRoleplay = !!useAccessStore((s) =>
    s.session?.menus.includes("roleplay"),
  );

  // Rencana links here with ?s=<scenario> (the week's scenario) and
  // &jawab=1 for "jawab sendiri".
  // Read once on arrival (the state below keeps the learner's own choice).
  const asked = useSearchParams();
  const tujuan = useTujuan();
  const first =
    SC.find((x) => x.id === asked.get("s")) ||
    skenarioUntuk(SC, level, tujuan)[0] ||
    SC[0];
  const [id, setId] = useState(first ? first.id : "standup");
  const [solo, setSolo] = useState(asked.get("jawab") === "1");
  const [showId, setShowId] = useState(true);
  const [showEn, setShowEn] = useState(true);
  const [revealed, setRevealed] = useState<Record<number, 1>>({});
  // Another level picked (top bar): open that level's first scenario, as a
  // fresh visit would. Reset during render, so no frame shows the old one.
  const [shownLevel, setShownLevel] = useState(level);
  if (shownLevel !== level) {
    setShownLevel(level);
    setId((skenarioUntuk(SC, level, tujuan)[0] || SC[0])?.id ?? id);
    setRevealed({});
  }

  const cur = SC.find((x) => x.id === id) ||
    SC[0] || { id: "", level: "", title: "", where: "", lines: [] };
  const key = VOCAB_SCEN_KEY[id];
  const me = learnerRole(cur.lines);
  const isYou = (r: string) => r === me;
  const byLevel = [level]
    .concat(LEVELS.map((l) => l[0]).filter((l) => l !== level))
    .map((lv) => ({
      lv,
      name: (LEVELS.find((l) => l[0] === lv) || [])[1] || lv,
      // The goal's scenarios first.
      items: SC.filter((x) => x.level === lv).sort(
        (a, b) => +cocokTujuan(b, tujuan) - +cocokTujuan(a, tujuan),
      ),
    }))
    .filter((g) => g.items.length);

  const pick = (sid: string) => {
    setId(sid);
    setRevealed({});
  };
  const phone = useMediaQuery("(width < 43.75rem)");
  const [picking, setPicking] = useState(false);

  // "Putar semua" becomes "Jeda" while the dialogue plays. Jeda remembers
  // the line being read and the next play goes on from there ("Lanjutkan"),
  // as in Bacaan; played to the end, or another scenario, starts over.
  const [playing, setPlaying] = useState(false);
  const [resume, setResume] = useState({ id: "", at: 0 });
  const resumeAt = resume.id === cur.id ? resume.at : 0;
  const playAll = () => {
    const texts = cur.lines.map((l) => l[1]);
    if (playing) {
      const now = speakingText() ?? preparingText();
      const i = now === null ? -1 : texts.indexOf(now, resumeAt);
      if (i >= 0) setResume({ id: cur.id, at: i });
      stopSpeaking();
      setPlaying(false);
      return;
    }
    setPlaying(true);
    void speakAll(texts.slice(resumeAt)).then((sampaiHabis) => {
      setPlaying(false);
      if (!sampaiHabis) return;
      setResume({ id: cur.id, at: 0 });
      laporAktivitas("dialog_diputar", { data: { scenarioId: cur.id } });
    });
  };
  const playLabel = playing
    ? "Jeda"
    : resumeAt > 0
      ? "Lanjutkan"
      : "Putar semua";
  const reveal = (i: number) => {
    setRevealed((r) => ({ ...r, [i]: 1 }));
    // Rencana: a line answered in "jawab sendiri".
    if (solo && !revealed[i])
      laporAktivitas("dialog_dijawab", {
        data: { scenarioId: cur.id, baris: i },
      });
  };

  const toggles = (
    <div data-guide="cara-berlatih" className="flex flex-wrap gap-2">
      <Pill
        size="sm"
        check
        on={showId}
        className={PILL}
        onClick={() => setShowId(!showId)}
      >
        Terjemahan
      </Pill>
      <Pill
        size="sm"
        check
        on={!showEn && !solo}
        className={PILL}
        onClick={() => {
          setShowEn(!showEn);
          setRevealed({});
          setSolo(false);
        }}
      >
        Sembunyikan baris &quot;You&quot;
      </Pill>
      <Pill
        size="sm"
        check
        on={solo}
        className={PILL}
        title="Baris lawan bicara diputar, kamu jawab sendiri, lalu buka"
        onClick={() => {
          setSolo(!solo);
          setShowEn(solo);
          setRevealed({});
        }}
      >
        Jawab sendiri
      </Pill>
    </div>
  );

  // A hidden line of the learner's: hear the other person, then open it.
  const hiddenLine = (i: number) => {
    const prev = i > 0 ? cur.lines[i - 1] : null;
    return (
      <div className="flex flex-wrap items-center gap-3">
        {solo && prev && !isYou(prev[0]) && (
          <button
            type="button"
            onClick={() => speak(prev[1])}
            className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-md bg-transparent px-1 text-[14px] font-semibold text-ink focus-ring"
          >
            <SpeakButton nested size="sm" text={prev[1]} />
            dengar lawan bicara
          </button>
        )}
        <TextButton onClick={() => reveal(i)}>
          {solo
            ? "Jawab dengan suaramu, lalu buka"
            : "Coba ucapkan dulu, lalu klik"}
        </TextButton>
      </div>
    );
  };

  if (phone) {
    const mine = byLevel[0];
    const levelName =
      (LEVELS.find((l) => l[0] === cur.level) || [])[1] || cur.level;
    return (
      <section className="flex flex-col gap-3">
        {/* The scenario's title opens the list (mock HP). */}
        <button
          type="button"
          aria-haspopup="dialog"
          onClick={() => setPicking(true)}
          className="flex min-h-11 cursor-pointer flex-col self-start text-left focus-ring"
        >
          <span className="text-[13px] leading-[22px] font-semibold text-ink-2">
            Skenario · {String(levelName)}
            {mine && cur.level === mine.lv ? " · levelmu" : ""}
          </span>
          {/* The ▾ rides on the title's line (also when it wraps). */}
          <span className={PAGE_TITLE}>
            {cur.title}
            <LuChevronDown
              aria-hidden
              size={20}
              className="ml-1.5 inline align-[-2px] text-ink-2"
            />
          </span>
        </button>
        <span className="text-sm leading-5 text-ink-2">{cur.where}</span>
        {toggles}

        <ol
          aria-label="Dialog"
          className="m-0 flex list-none flex-col gap-3 p-0"
        >
          {cur.lines.map((l, i) => {
            const you = isYou(l[0]);
            const hidden = (!showEn || solo) && you && !revealed[i];
            return (
              <li
                key={i}
                className={classNames(
                  "flex max-w-[300px] flex-col gap-0.5",
                  you ? "items-end self-end" : "items-start self-start",
                )}
              >
                <span className="text-xs font-bold text-ink-2">
                  {l[0]}
                  {you ? " · giliranmu" : ""}
                </span>
                <div
                  className={classNames(
                    "flex items-center gap-1 rounded-[16px] py-2 pr-1.5 pl-3.5",
                    you ? "bg-accent-tint" : "bg-sunken",
                  )}
                >
                  <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                    {hidden ? (
                      hiddenLine(i)
                    ) : (
                      <span className="font-bold text-ink">{l[1]}</span>
                    )}
                    {showId && (!hidden || !solo) && (
                      <span className="text-[13px] leading-[18px] text-ink-2">
                        {l[2]}
                      </span>
                    )}
                  </div>
                  <SpeakButton text={l[1]} size="lg" />
                </div>
              </li>
            );
          })}
        </ol>

        {key && (
          <>
            <div className="flex flex-col gap-2">
              <SectionLabel>
                Frasa kunci · pakai ulang di situasi lain
              </SectionLabel>
              <div className="flex flex-wrap gap-2">
                {key.phrases.map(([en]) => (
                  <WordTile
                    key={en}
                    title={`Dengarkan "${en}"`}
                    className={CHIP}
                    onClick={() => speak(en)}
                  >
                    {en}
                  </WordTile>
                ))}
              </div>
            </div>
            <div className="flex flex-col">
              <SectionLabel>Variasi · Dia / Kamu</SectionLabel>
              {key.variants.flatMap(([they, you], i) =>
                [
                  ["Dia", they],
                  ["Kamu", you],
                ].map(([who, text]) => (
                  <button
                    key={`${i}-${who}`}
                    type="button"
                    onClick={() => speak(text)}
                    className="flex w-full cursor-pointer justify-between gap-2 border-b-2 border-line py-2.5 text-left focus-ring flat:border-b"
                  >
                    <span className="font-extrabold text-ink">{who}</span>
                    <span className="text-right font-bold text-accent-edge">
                      {text}
                    </span>
                  </button>
                )),
              )}
            </div>
          </>
        )}

        {canRoleplay && <Roleplay.RoleplayRecent />}

        <ActionBar>
          <div className="flex gap-2">
            <Button
              variant={canRoleplay && cur.roleplay ? "outline" : "green"}
              size="lg"
              // Beside Main peran: as wide as its label, on one line.
              className={
                canRoleplay && cur.roleplay
                  ? "shrink-0 whitespace-nowrap max-md:w-auto!"
                  : "flex-1"
              }
              onClick={playAll}
            >
              {playing ? (
                <LuPause aria-hidden size={18} />
              ) : (
                <LuPlay aria-hidden size={18} />
              )}
              {playLabel}
            </Button>
            {canRoleplay && cur.roleplay && (
              <Button
                variant="green"
                size="lg"
                className="flex-1"
                data-guide="main-peran"
                onClick={() => router.push(ROUTES.roleplay(cur.id))}
              >
                Main peran
              </Button>
            )}
          </div>
        </ActionBar>

        {picking && (
          <Sheet label="Pilih skenario" onClose={() => setPicking(false)}>
            {byLevel.map((g, gi) => (
              <div key={g.lv} className="flex flex-col">
                <SectionLabel className="pt-2">
                  {String(g.name)}
                  {gi === 0 ? " · levelmu" : ""}
                </SectionLabel>
                {g.items.map((x) => (
                  <ListItem
                    key={x.id}
                    active={x.id === cur.id}
                    onClick={() => {
                      pick(x.id);
                      setPicking(false);
                    }}
                  >
                    {x.title}
                  </ListItem>
                ))}
              </div>
            ))}
          </Sheet>
        )}
      </section>
    );
  }

  return (
    <section className="flex flex-col gap-5">
      <div className="flex max-w-[760px] flex-col gap-1.5">
        <PageHeading>Skenario percakapan</PageHeading>
        <Lead>
          Satu situasi utuh, 8–12 kalimat berurutan. Latih dengan menutup
          terjemahan, baca peranmu keras-keras, lalu coba tanpa melihat teks.
          Skenario level lain tetap bisa dibuka.
        </Lead>
      </div>

      <div className="grid items-start gap-5 lg:grid-cols-[190px_minmax(0,1fr)] lg:gap-7">
        {/* Phone: one select; wider screens: the list grouped by level,
            the learner's own level first. */}
        <FieldLabel label="Skenario" className="lg:hidden">
          <Select value={cur.id} onChange={(e) => pick(e.target.value)}>
            {byLevel.map((g, gi) => (
              <optgroup
                key={g.lv}
                label={g.name + (gi === 0 ? " · levelmu" : "")}
              >
                {g.items.map((x) => (
                  <option key={x.id} value={x.id}>
                    {x.title}
                  </option>
                ))}
              </optgroup>
            ))}
          </Select>
        </FieldLabel>
        <nav
          aria-label="Daftar skenario"
          className="hidden flex-col gap-3 lg:sticky lg:top-[calc(var(--shell-top)+24px)] lg:flex"
        >
          {byLevel.map((g, gi) => (
            <div key={g.lv} className="flex flex-col gap-1">
              <SectionLabel
                tone={gi === 0 ? "green" : "muted"}
                className="px-3 pt-1.5"
              >
                {String(g.name)}
                {gi === 0 ? " · levelmu" : ""}
              </SectionLabel>
              {g.items.map((x) => (
                <ListItem
                  key={x.id}
                  active={x.id === cur.id}
                  onClick={() => pick(x.id)}
                >
                  {x.title}
                </ListItem>
              ))}
            </div>
          ))}
        </nav>

        <div className="flex min-w-0 flex-col gap-4">
          <Card pad="lg" className="gap-3">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex flex-col gap-0.5">
                <span className="text-xl leading-[26px] font-bold text-ink">
                  {cur.title}
                </span>
                <span className="text-[14px] text-ink-2">{cur.where}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button
                  variant={canRoleplay ? "outline" : "green"}
                  size="sm"
                  onClick={playAll}
                >
                  {playing ? (
                    <LuPause aria-hidden size={14} />
                  ) : (
                    <LuPlay aria-hidden size={14} />
                  )}
                  {playLabel}
                </Button>
                {canRoleplay && cur.roleplay && (
                  <Button
                    variant="green"
                    size="sm"
                    data-guide="main-peran"
                    onClick={() => router.push(ROUTES.roleplay(cur.id))}
                  >
                    Main peran
                  </Button>
                )}
              </div>
            </div>
            {toggles}
          </Card>

          <ol
            aria-label="Dialog"
            className="m-0 flex list-none flex-col gap-3 p-0"
          >
            {cur.lines.map((l, i) => {
              const you = isYou(l[0]);
              const hidden = (!showEn || solo) && you && !revealed[i];
              return (
                <li
                  key={i}
                  className={classNames(
                    "flex flex-col gap-1",
                    you ? "items-end" : "items-start",
                  )}
                >
                  <SectionLabel tone={you ? "green" : "muted"}>
                    {l[0]}
                    {you ? " · giliranmu" : ""}
                  </SectionLabel>
                  <div
                    className={classNames(
                      "flex max-w-[88%] min-w-0 items-start gap-3 rounded-xl border-2 px-4 py-3 md:max-w-[80%]",
                      hidden
                        ? "border-dashed border-control bg-transparent"
                        : you
                          ? "border-accent-line bg-accent-tint"
                          : "border-line bg-surface",
                    )}
                  >
                    <div className="flex min-w-0 flex-col gap-1">
                      {!hidden && (
                        <span className="text-base leading-[22px] font-semibold text-ink">
                          {l[1]}
                        </span>
                      )}
                      {hidden && hiddenLine(i)}
                      {showId && (!hidden || !solo) && (
                        <span className="text-[14px] leading-[19px] text-ink-2">
                          {l[2]}
                        </span>
                      )}
                    </div>
                    <SpeakButton text={l[1]} />
                  </div>
                </li>
              );
            })}
          </ol>

          {canRoleplay && <Roleplay.RoleplayRecent />}

          {key && (
            <div className="grid gap-4 lg:grid-cols-2">
              <Card className="gap-3">
                <div className="flex flex-col gap-1">
                  <SectionLabel tone="green">
                    Frasa kunci · pakai ulang di situasi lain
                  </SectionLabel>
                  <span className="text-[14px] leading-[19px] text-ink-2">
                    Hafalkan ini, bukan naskahnya. Polanya yang dibawa ke
                    percakapan nyata.
                  </span>
                </div>
                {key.phrases.map(([en, id2, note], i) => (
                  <div
                    key={i}
                    className="flex flex-col gap-1 border-t-2 border-dashed border-line pt-3"
                  >
                    <div className="flex flex-wrap items-center gap-2.5">
                      <WordTile
                        title={`Dengarkan "${en}"`}
                        onClick={() => speak(en)}
                      >
                        {en}
                      </WordTile>
                      <span className="text-[14px] text-ink-2">{id2}</span>
                    </div>
                    <span className="text-[13px] leading-[18px] text-ink-2">
                      {note}
                    </span>
                  </div>
                ))}
              </Card>
              <Card className="gap-3">
                <div className="flex flex-col gap-1">
                  <SectionLabel>Kalau dia bilang … kamu jawab …</SectionLabel>
                  <span className="text-[14px] leading-[19px] text-ink-2">
                    Percakapan nyata tidak selalu sesuai naskah. Latih
                    variasinya.
                  </span>
                </div>
                <table className="w-full border-collapse text-left">
                  <thead>
                    <tr className="border-b-2 border-line text-[13px] font-semibold text-ink-3">
                      <th scope="col" className="w-1/2 py-2 pr-3">
                        Dia
                      </th>
                      <th scope="col" className="w-1/2 py-2">
                        Kamu
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {key.variants.map(([they, you], i) => (
                      <tr key={i} className="border-b-2 border-line align-top">
                        <td className="py-2.5 pr-3">
                          <span className="flex items-start gap-2 text-[15px] leading-5 text-ink-2">
                            <span className="min-w-0 flex-1">{they}</span>
                            <SpeakButton size="sm" text={they} />
                          </span>
                        </td>
                        <td className="py-2.5">
                          <span className="flex items-start gap-2 text-[15px] leading-5 font-semibold text-ink">
                            <span className="min-w-0 flex-1">{you}</span>
                            <SpeakButton size="sm" text={you} />
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Card>
            </div>
          )}
        </div>
      </div>
    </section>
  );
});

ScenarioPage.displayName = "ScenarioPage";

export default ScenarioPage;
