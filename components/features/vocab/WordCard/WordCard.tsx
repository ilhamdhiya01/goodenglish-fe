"use client";

import classNames from "classnames";
import React, {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { LuCheck, LuPencil, LuPlus } from "react-icons/lu";

import KnownProof from "@/components/features/vocab/KnownProof";
import Correction from "@/components/shared/patterns/correction";
import TargetMark from "@/components/shared/patterns/target-mark";
import Button from "@/components/ui/button";
import { FIELD_CLASS } from "@/components/ui/input/Input";
import Pill from "@/components/ui/pill";
import SectionLabel from "@/components/ui/section-label";
import SpeakButton from "@/components/ui/speak-button";
import TextButton from "@/components/ui/text-button";
import TypeBadge from "@/components/ui/type-badge";
import { hasNote, idOf, noteOf } from "@/lib/content";
import { isCompare } from "@/lib/helpers/level-data.helper";
import { itemKey, today } from "@/lib/helpers/storage.helper";
import { findTarget } from "@/lib/helpers/target.helper";
import { formsLine, formsOf, strip } from "@/lib/helpers/verb-forms.helper";
import { useExId } from "@/lib/hooks/useExId";
import { useJumpToWord } from "@/lib/hooks/useJumpToWord";
import { useNotes } from "@/lib/hooks/useNotes";
import type { Item } from "@/lib/types/vocab.types";
import { useAccessStore } from "@/stores/useAccessStore";
import { useAiChatStore } from "@/stores/useAiChatStore";
import { confirmDialog } from "@/stores/useConfirmStore";
import { useLevelStore } from "@/stores/useLevelStore";
import { useProgressStore } from "@/stores/useProgressStore";
import { useVocabUiStore } from "@/stores/useVocabUiStore";

interface Props {
  k: string;
  it: Item;
  focused: boolean;
}

// Satu kartu kosakata: kata, lafal, jenis, arti, contoh, bentuk kata (V1 → V2 → V3),
// "lebih natural", penjelasan detail, kalimatku, plus mode tes.
const WordCard = React.memo(({ k, it, focused }: Props) => {
  useExId();
  const [t, en, pron, id, ex, syn] = it;
  const { jumpToWord } = useJumpToWord();
  const level = useLevelStore((s) => s.level);

  const kn = useProgressStore((s) => !!s.known[k]);
  const srs = useProgressStore((s) => s.srs[k]);
  const own = useProgressStore((s) => s.own[k] || "");
  const toggleKnown = useProgressStore((s) => s.toggleKnown);
  const markKnown = useProgressStore((s) => s.markKnown);
  const setOwnSentence = useProgressStore((s) => s.setOwnSentence);
  const custom = useProgressStore((s) => s.custom);
  const removeCustomWord = useProgressStore((s) => s.removeCustomWord);
  const hasAi = useAccessStore((s) => !!s.session?.menus.includes("ai"));
  const aiWord = { word: en, meaning: id };

  const quiz = useVocabUiStore((s) => s.quiz);
  const flip = useVocabUiStore((s) => s.flip);
  const typeTab = useVocabUiStore((s) => s.type);
  const revealed = useVocabUiStore((s) => !!s.revealed[k]);
  const ui = useVocabUiStore.getState;

  const [draft, setDraft] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [noteOpen, setNoteOpen] = useState(false);
  // Phones: forms, "Lebih natural", the actions and the note wait behind
  // "Bentuk & catatan" (wider screens always show them).
  const [more, setMore] = useState(false);
  const phoneMore = !more && "max-md:hidden";
  // "Tandai hafal" asks for the word first (KnownProof).
  const [proving, setProving] = useState(false);
  const ref = useRef<HTMLElement>(null);

  // Tombol muncul kalau kata punya penjelasan; isinya dimuat saat panel dibuka pertama kali.
  const hasNoteFor = hasNote(en);
  const notesReady = useNotes(noteOpen);
  const note = notesReady ? noteOf(en) : null;
  const hidden = quiz && !revealed;
  // Bentuk V1 → V2 → V3 (lihat lib/verb-forms: data per kartu, Kataku jatuh ke tabel tak beraturan).
  // it[6] terisi untuk kata tambahan: Kataku milik sendiri.
  const isMine = !!it[6];
  // Saved from Bacaan: private to this learner, with where it came from.
  const personal = isMine
    ? custom.find((c) => c.key === it[6] && c.personal)
    : undefined;
  const vf = formsOf(it);
  const v: [string, string, boolean] | null = vf
    ? [vf.v2, vf.v3, vf.irregular]
    : null;
  const ing = vf?.ing || "";
  const same = !!vf?.same;
  const forms = vf ? formsLine(en, vf) : "";
  // Hidden in "sembunyikan kata Inggris" so the answer doesn't show.
  const hasForms = !!forms && !(flip && hidden);
  const hasSyn = !!syn && syn !== "—";
  // What "Dengarkan bentuknya" reads: the word, then its V2 and V3.
  const formsSpoken =
    !v || same ? en : [en, strip(v[0]), strip(v[1])].join(", ");

  const showOwn = open || !!own;
  const hasOwn = !!own;
  const val = draft ?? own;
  const ownRef = useRef<HTMLTextAreaElement>(null);
  // Height follows the text (also when the card gets narrower).
  useLayoutEffect(() => {
    const el = ownRef.current;
    if (!el) return;
    const fit = () => {
      el.style.height = "auto";
      el.style.height = `${el.scrollHeight + 4}px`;
    };
    fit();
    if (typeof ResizeObserver === "undefined") return;
    // Only a width change re-measures (setting the height must not loop).
    let w = el.clientWidth;
    const ro = new ResizeObserver(() => {
      if (el.clientWidth === w) return;
      w = el.clientWidth;
      fit();
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [val, open]);
  // Editing starts with the cursor at the end of the sentence.
  useEffect(() => {
    const el = ownRef.current;
    if (!open || !el) return;
    el.focus();
    el.setSelectionRange(el.value.length, el.value.length);
  }, [open]);
  const commit = () => {
    if (draft !== null) {
      setOwnSentence(k, draft);
      setDraft(null);
    }
  };

  const edit = () => {
    const c = custom.find((x) => x.key === it[6]);
    if (c)
      ui().openForm({
        editKey: c.key,
        en: c.en,
        id: c.id,
        pron: c.pron,
        ex: c.ex,
        type: c.type,
        week: c.week,
      });
  };
  const remove = () => {
    const c = custom.find((x) => x.key === it[6]);
    if (!c) return;
    void confirmDialog({
      title: `Hapus "${c.en}" dari Kataku?`,
      confirmLabel: "Hapus",
      tone: "danger",
    }).then(
      (ok) =>
        ok &&
        removeCustomWord(c.key, (x) => itemKey(level, x.week, x.type, x.en)),
    );
  };

  const T0 = today();
  useEffect(() => {
    if (!focused) return;
    if (hasNoteFor) setNoteOpen(true);
    setMore(true);
    // Where the card's top should land: under the sticky toolbar (which
    // itself sits under the phone's top bar, top = --shell-top).
    const wantTop = () => {
      const bar = document.querySelector<HTMLElement>("[data-vocab-toolbar]");
      const css = bar && getComputedStyle(bar);
      if (bar && css?.position === "sticky")
        return bar.offsetHeight + (parseFloat(css.top) || 0) + 16;
      // Phones have no toolbar bar: just under the top bar.
      const top = document.querySelector("header[data-app-bar]");
      return top?.getClientRects().length
        ? top.getBoundingClientRect().bottom + 16
        : 110;
    };
    // Smooth scroll there; once it stops, check and correct once more in
    // case something above changed height meanwhile. Reduced motion jumps.
    const behavior: ScrollBehavior = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)",
    ).matches
      ? "auto"
      : "smooth";
    const delta = () =>
      ref.current ? ref.current.getBoundingClientRect().top - wantTop() : 0;
    let settle = 0;
    let fixes = 0;
    const check = () => {
      const d = delta();
      if (Math.abs(d) > 4 && fixes++ < 2) {
        window.scrollBy({ top: d, behavior });
        settle = window.setTimeout(check, 700);
      }
    };
    const onEnd = () => {
      clearTimeout(settle);
      settle = window.setTimeout(check, 50);
    };
    // The learner scrolling on their own takes over.
    const stop = () => {
      clearTimeout(settle);
      window.removeEventListener("scrollend", onEnd);
      fixes = 99;
    };
    window.addEventListener("scrollend", onEnd);
    window.addEventListener("wheel", stop, { passive: true, once: true });
    window.addEventListener("touchstart", stop, { passive: true, once: true });
    const t = setTimeout(() => {
      window.scrollBy({ top: delta(), behavior });
      // Browsers without scrollend still get the check.
      settle = window.setTimeout(check, 900);
    }, 60);
    const end = setTimeout(() => useVocabUiStore.getState().endFocus(k), 2000);
    return () => {
      clearTimeout(t);
      clearTimeout(end);
      stop();
      window.removeEventListener("wheel", stop);
      window.removeEventListener("touchstart", stop);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focused]);

  const badges = (
    <>
      {/* Phones: plain text after the pronunciation ("· kata dasar"). */}
      {/* Wider: dropped while its type's tab is open (the tab says it). */}
      <TypeBadge
        type={t}
        className={classNames(
          "max-md:border-0 max-md:bg-transparent max-md:p-0 max-md:text-[13px] max-md:font-normal max-md:text-ink-2 max-md:lowercase max-md:before:content-['·_']",
          typeTab === t && "md:hidden",
        )}
      />
      {isMine && (
        <span className="rounded-sm border-2 border-dashed border-accent-line px-2 text-xs leading-4 font-semibold text-accent-edge">
          {personal ? "Pribadi" : "Kataku"}
        </span>
      )}
      {personal?.source && (
        <span className="text-[12px] font-semibold text-ink-2">
          {personal.source}
        </span>
      )}
    </>
  );

  // Dashed "look first" button that reveals the hidden half of the card.
  // Wider: as wide as its words, clear of Hafal at the row's top right.
  const revealLink = (label: string) => (
    <button
      type="button"
      onClick={() => ui().reveal(k)}
      className="min-h-11 w-full cursor-pointer rounded-lg border-2 border-dashed border-control bg-transparent px-3.5 py-2 text-left text-sm font-semibold text-accent-edge focus-ring hover:bg-sunken md:mt-1 md:w-fit"
    >
      {label}
    </button>
  );

  const exId = ex ? idOf(ex) : "";
  // The example with the card's word marked ("We *ran out of* coffee").
  const target = useMemo(
    () => (ex ? findTarget(ex, en, vf) : null),
    // vf is derived from it on every render; it changes only with it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [ex, en, it],
  );
  const example = target ? (
    <>
      {ex.slice(0, target[0])}
      <TargetMark>{ex.slice(target[0], target[1])}</TargetMark>
      {ex.slice(target[1])}
    </>
  ) : (
    ex
  );

  return (
    <article
      ref={ref}
      className={classNames(
        "paper-card grid gap-3 rounded-xl [border-width:var(--card-border)] p-4 edge-card transition-colors duration-300",
        // Wider (three-column layout): a row of the list, not a box; Hafal
        // sits at the top right (mock "Kosakata ringkas").
        "md:relative md:block md:rounded-md md:border-x-0 md:border-t-0 md:px-1 md:py-4 md:shadow-none",
        focused || proving
          ? "border-accent bg-surface [--edge:var(--color-accent)]"
          : kn
            ? "border-line bg-sunken md:bg-transparent"
            : "border-line bg-surface md:bg-transparent",
      )}
    >
      {proving ? (
        <KnownProof
          en={en}
          id={id}
          type={t}
          ex={ex}
          target={target}
          exId={ex ? idOf(ex) : undefined}
          onDone={() => {
            markKnown(k);
            setProving(false);
          }}
          onCancel={() => setProving(false)}
        />
      ) : (
        <>
          <div className="flex min-w-0 flex-col gap-1.5 md:gap-1">
            {flip && (
              <>
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 md:pr-44">
                  <span
                    className={classNames(
                      "font-display text-xl leading-[26px] [font-weight:var(--display-weight)] wrap-anywhere",
                      kn ? "text-ink-3" : "text-ink",
                    )}
                  >
                    {id}
                  </span>
                  {badges}
                </div>
                {hidden &&
                  revealLink(
                    "Ucapkan kata Inggrisnya dulu, lalu klik untuk lihat",
                  )}
              </>
            )}
            {(!flip || !hidden) && (
              <div
                className={classNames(
                  "flex flex-wrap items-center gap-x-2.5 gap-y-1 max-md:gap-x-1.5",
                  !flip && "md:pr-44",
                )}
              >
                <span
                  className={classNames(
                    "wrap-anywhere",
                    flip
                      ? "text-[17px] leading-6 font-semibold text-accent-edge"
                      : classNames(
                          "font-display text-xl leading-[26px] [font-weight:var(--display-weight)] max-md:text-2xl max-md:leading-[30px] flat:font-extrabold",
                          kn ? "text-ink-3" : "text-ink",
                        ),
                  )}
                >
                  {en}
                </span>
                {/* Phones: a round speaker at the right end of the row. */}
                <SpeakButton
                  phoneLg
                  text={en}
                  className="max-md:order-last max-md:ml-auto md:size-[30px]!"
                />
                {!!pron && (
                  <span className="text-sm font-medium text-ink-2 max-md:text-[13px] max-md:font-normal md:text-[13px] md:text-ink-3">
                    /{pron}/
                  </span>
                )}
                {!flip && badges}
              </div>
            )}
            {/* Wider: in one muted line with "Lebih natural", further down. */}
            {hasForms && (
              <div
                className={classNames(
                  "flex items-center gap-2 text-[13px] font-semibold text-ink-2 md:hidden",
                  phoneMore,
                )}
              >
                <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="rounded-sm bg-chip px-2 py-0.5 text-xs leading-4 font-semibold text-ink-2">
                    {v?.[2] ? "Irregular" : "Regular"}
                  </span>
                  <span className="text-ink">{forms}</span>
                  {same && <span>V1 = V2 = V3</span>}
                  {!!ing && <span>· -ing: {ing}</span>}
                </div>
                <SpeakButton
                  size="sm"
                  text={formsSpoken}
                  title="Dengarkan bentuknya"
                />
              </div>
            )}
            {!flip &&
              hidden &&
              revealLink("Tebak artinya dulu, lalu klik untuk lihat")}
            {/* Phones: the meaning on its own line, then the example and
                its translation in one grey box (the same elements, laid
                out again, so no text is there twice). */}
            {(!flip || !hidden) && (
              <p className="m-0 contents text-[15px] leading-[22px] text-pretty text-ink">
                {!flip && !hidden && (
                  <>
                    <b
                      className={classNames(
                        "block bg-hi px-(--hi-pad) font-semibold max-md:text-base max-md:font-bold md:w-fit md:font-bold",
                        kn && "md:text-ink-2",
                      )}
                    >
                      {id}
                    </b>
                    {ex && <span className="hidden"> · </span>}
                  </>
                )}
                {ex && (
                  <span
                    className={classNames(
                      "max-md:block max-md:rounded-t-md max-md:bg-sunken max-md:px-3 max-md:pt-3 md:text-sm md:leading-[1.55]",
                      exId && !hidden
                        ? "max-md:pb-0.5"
                        : "max-md:rounded-b-md max-md:pb-3",
                    )}
                  >
                    {example}
                  </span>
                )}
              </p>
            )}
            {!hidden && !!ex && !!exId && (
              <span className="-mt-1 text-sm leading-5 text-pretty text-ink-2 max-md:-mt-1.5 max-md:rounded-b-md max-md:bg-sunken max-md:px-3 max-md:pb-3 max-md:text-[13px] max-md:leading-[18px] md:text-[13.5px]">
                {exId}
              </span>
            )}
            {hasSyn && (
              <span
                className={classNames(
                  "text-sm text-ink-2 md:hidden",
                  phoneMore,
                )}
              >
                <span className="font-semibold text-ink">Lebih natural: </span>
                {syn}
              </span>
            )}
            {/* Wider: forms and "Lebih natural" as one muted line. */}
            {(hasForms || hasSyn) && (
              <div className="hidden flex-wrap items-center gap-x-1.5 gap-y-1 text-[13px] leading-5 font-medium text-ink-3 md:flex">
                {hasForms && (
                  <>
                    <b className="font-bold text-ink-2">
                      {v?.[2] ? "Irregular" : "Regular"}
                    </b>
                    <span>{forms}</span>
                    {same && <span>V1 = V2 = V3</span>}
                    {!!ing && <span>· -ing: {ing}</span>}
                    <SpeakButton
                      size="sm"
                      text={formsSpoken}
                      title="Dengarkan bentuknya"
                    />
                  </>
                )}
                {hasForms && hasSyn && <span aria-hidden>·</span>}
                {hasSyn && (
                  <span>
                    <b className="font-bold text-ink-2">Lebih natural:</b> {syn}
                  </span>
                )}
              </div>
            )}

            <div
              className={classNames(
                "flex flex-wrap items-center gap-x-4 gap-y-1.5 md:mt-1.5",
                phoneMore,
              )}
            >
              {hasNoteFor && !hidden && (
                <TextButton
                  aria-expanded={noteOpen}
                  title="Penjelasan detail"
                  onClick={() => setNoteOpen(!noteOpen)}
                >
                  {noteOpen ? "Tutup penjelasan" : "Penjelasan"}
                </TextButton>
              )}
              <TextButton
                data-guide="kalimatku"
                // Keeps the field focused, so its blur doesn't undo this click.
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => {
                  if (open) commit();
                  setOpen(!open);
                }}
                className="inline-flex items-center gap-1"
              >
                {!open &&
                  (own ? (
                    <LuPencil aria-hidden size={14} />
                  ) : (
                    <LuPlus aria-hidden size={14} />
                  ))}
                {open
                  ? own || draft
                    ? "Simpan"
                    : "Tutup"
                  : own
                    ? "Ubah kalimatku"
                    : "Kalimatku"}
              </TextButton>
              {hasAi && (
                <TextButton
                  title="Tanya AI soal kata ini"
                  onClick={() => useAiChatStore.getState().openWith(aiWord, {})}
                >
                  Tanya AI
                </TextButton>
              )}
              {isMine && (
                <>
                  <TextButton onClick={edit}>Ubah</TextButton>
                  <TextButton tone="red" onClick={remove}>
                    Hapus
                  </TextButton>
                </>
              )}
              {kn && srs && (
                <span className="text-xs font-semibold text-ink-2 md:hidden">
                  {srs.due <= T0
                    ? "ulang hari ini"
                    : "ulang dalam " + (srs.due - T0) + " hari"}
                </span>
              )}
            </div>

            {hasNoteFor && noteOpen && !hidden && !note && (
              <span className="text-[13px] font-semibold text-ink-2">
                Memuat penjelasan…
              </span>
            )}
            {!!note && noteOpen && !hidden && (
              <div
                className={classNames(
                  "flex flex-col gap-4 rounded-lg border-2 border-line bg-sunken p-4 max-md:rounded-none max-md:border-x-0 max-md:border-b-0 max-md:bg-transparent max-md:px-0 max-md:pb-0 flat:border-t",
                  // Wider: a grid, the labels on the left, the text right.
                  "md:mt-2.5 md:grid md:grid-cols-[110px_minmax(0,1fr)] md:gap-x-3.5 md:gap-y-2.5 md:border-0! md:px-4 md:py-3.5",
                  phoneMore,
                )}
              >
                <div className="flex flex-col gap-1 md:contents">
                  <SectionLabel
                    tone="green"
                    className="md:pt-0.5 md:text-[11px] md:leading-5 md:tracking-[.05em] md:text-ink-3 md:uppercase"
                  >
                    Inti
                  </SectionLabel>
                  <span className="text-[15px] leading-[22px] text-pretty text-ink md:text-[13.5px] md:leading-[1.6]">
                    {note.core}
                  </span>
                </div>
                {!!note.forms?.length && (
                  <div className="flex flex-col gap-1 md:contents">
                    <SectionLabel
                      tone="green"
                      className="md:pt-0.5 md:text-[11px] md:leading-5 md:tracking-[.05em] md:text-ink-3 md:uppercase"
                    >
                      Bentuk
                    </SectionLabel>
                    <div className="grid grid-cols-[auto_1fr] items-baseline gap-x-4 gap-y-1">
                      {note.forms.map(([a, b], i) => (
                        <div key={i} className="contents">
                          <span className="text-[13px] font-medium whitespace-nowrap text-ink-2">
                            {a}
                          </span>
                          <span className="text-sm font-semibold text-ink">
                            {b}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                {!!note.use?.length && (
                  <div className="flex flex-col gap-1 md:contents">
                    <SectionLabel
                      tone="green"
                      className="md:pt-0.5 md:text-[11px] md:leading-5 md:tracking-[.05em] md:text-ink-3 md:uppercase"
                    >
                      Kapan dipakai
                    </SectionLabel>
                    <div className="flex flex-col gap-2">
                      {note.use.map(([e, i2], i) => (
                        <div key={i} className="flex flex-col gap-0.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-[15px] leading-[22px] font-semibold text-ink md:text-[13.5px]">
                              {e}
                            </span>
                            <SpeakButton size="sm" text={e} />
                            {!!i2 && i2 !== idOf(e) && (
                              <span className="text-xs font-semibold text-ink-2">
                                {i2}
                              </span>
                            )}
                          </div>
                          {!!(idOf(e) || i2) && (
                            <span className="text-[13px] text-ink-2">
                              {idOf(e) || i2}
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                {!!note.traps?.length && (
                  <div className="flex flex-col gap-1.5 md:contents">
                    <SectionLabel
                      tone="red"
                      className="md:pt-0.5 md:text-[11px] md:leading-5 md:tracking-[.05em] md:text-ink-3 md:uppercase"
                    >
                      Jebakan umum
                    </SectionLabel>
                    <div className="flex flex-col gap-3">
                      {note.traps.map(([bad, good, why], i) =>
                        good ? (
                          <Correction
                            key={i}
                            wrong={bad || undefined}
                            right={good}
                            why={why || undefined}
                          />
                        ) : (
                          <div key={i} className="flex flex-col gap-0.5">
                            <span className="text-[15px] font-semibold text-bad">
                              {bad}
                            </span>
                            {!!why && (
                              <span className="text-sm text-ink-2">{why}</span>
                            )}
                          </div>
                        ),
                      )}
                    </div>
                  </div>
                )}
                {!!note.see?.length && (
                  <div className="flex flex-wrap items-center gap-2 md:contents">
                    <SectionLabel className="md:pt-0.5 md:text-[11px] md:leading-5 md:tracking-[.05em] md:text-ink-3 md:uppercase">
                      Lihat juga
                    </SectionLabel>
                    <span className="flex flex-wrap items-center gap-2 max-md:contents">
                      {note.see.map((s) => (
                        <Pill key={s} size="sm" onClick={() => jumpToWord(s)}>
                          {s}
                        </Pill>
                      ))}
                    </span>
                  </div>
                )}
              </div>
            )}

            {showOwn && (
              <div className="flex flex-col gap-1.5">
                {open ? (
                  // Editing: a field that grows with the sentence. One sentence:
                  // Enter saves instead of starting a new line; leaving saves.
                  <textarea
                    ref={ownRef}
                    rows={1}
                    value={val}
                    onChange={(e) =>
                      setDraft(e.target.value.replace(/\s*\n+\s*/g, " "))
                    }
                    onBlur={() => {
                      commit();
                      setOpen(false);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.nativeEvent.isComposing) {
                        e.preventDefault();
                        e.currentTarget.blur();
                      }
                    }}
                    aria-label="Kalimatku"
                    placeholder="Tulis satu kalimatmu dengan kata ini, lalu Enter"
                    className={classNames(
                      FIELD_CLASS,
                      "resize-none overflow-hidden leading-6",
                    )}
                  />
                ) : (
                  // Saved: plain text, read in full; a tap edits it.
                  <div className="flex items-start gap-2">
                    <button
                      type="button"
                      title="Klik untuk mengubah kalimatku"
                      onClick={() => setOpen(true)}
                      className="min-w-0 flex-1 cursor-text rounded-md px-1 py-1 text-left text-base leading-6 font-semibold wrap-anywhere text-ink focus-ring transition-colors hover:bg-sunken"
                    >
                      <span className="sr-only">Kalimatku: </span>
                      {own}
                    </button>
                    <SpeakButton text={own} title="Dengarkan kalimatku" />
                    {hasAi && (
                      <TextButton
                        title="Cek kalimatku dengan AI"
                        className="mt-2 whitespace-nowrap"
                        onClick={() =>
                          useAiChatStore.getState().openWith(aiWord, {
                            text: `Cek kalimatku dengan kata "${en}": ${own}`,
                            mistake: { source: "Kalimatku", wrong: own },
                          })
                        }
                      >
                        Cek AI
                      </TextButton>
                    )}
                    <TextButton
                      tone="red"
                      title="Hapus kalimatku"
                      className="mt-2 whitespace-nowrap"
                      onClick={() => {
                        setOwnSentence(k, "");
                        setDraft(null);
                      }}
                    >
                      Hapus
                    </TextButton>
                  </div>
                )}
                {hasOwn && !open && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-ok">
                    <LuCheck aria-hidden size={14} />
                    Tersimpan · dipakai saat ulangan
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Phones: "Bentuk & catatan" on the left, Hafal on the right.
              Wider screens: Hafal alone at the top right; once known it is
              green text with when the word comes back. */}
          <div className="flex items-center justify-between gap-3 md:absolute md:top-[13px] md:right-1 md:gap-1.5">
            {!hidden && (
              <button
                type="button"
                data-guide="kalimatku"
                aria-expanded={more}
                onClick={() => {
                  setMore(!more);
                  if (hasNoteFor) setNoteOpen(!more);
                }}
                className="flex min-h-11 cursor-pointer items-center text-sm font-bold text-link underline decoration-link-line decoration-2 underline-offset-[3px] focus-ring md:hidden"
              >
                {more ? "Tutup" : "Bentuk & catatan"}
              </button>
            )}
            {/* "X vs Y" is reading: nothing to memorise. */}
            {!isCompare(it) && (
              <Button
                size="sm"
                variant={kn ? "green" : "outline"}
                aria-pressed={kn}
                title="Tandai hafal"
                data-guide="tandai-hafal"
                onClick={async () => {
                  // Taking a word out of Ulang asks first (one tap is easy to miss).
                  if (
                    kn &&
                    !(await confirmDialog({
                      title: "Batalkan hafal?",
                      message: `"${it[1]}" keluar dari Ulang. Riwayat ulangnya tetap disimpan dan dipakai lagi bila kamu menandainya hafal lagi.`,
                      confirmLabel: "Batalkan hafal",
                    }))
                  )
                    return;
                  // Marking known asks for the word first (KnownProof).
                  if (!kn) {
                    setProving(true);
                    return;
                  }
                  toggleKnown(k);
                }}
                className={classNames(
                  "whitespace-nowrap max-md:ml-auto max-md:min-h-11 max-md:px-4 md:text-[13px] md:font-bold",
                  kn &&
                    "stamp md:gap-1 md:border-transparent! md:bg-transparent! md:px-0 md:text-ok! md:shadow-none!",
                )}
              >
                {kn && <LuCheck aria-hidden size={16} />}
                {kn ? "Hafal" : "Tandai hafal"}
              </Button>
            )}
            {kn && srs && (
              <span className="hidden text-[12.5px] font-semibold whitespace-nowrap text-ink-3 md:inline">
                ·{" "}
                {srs.due <= T0
                  ? "ulang hari ini"
                  : `ulang ${srs.due - T0} hari`}
              </span>
            )}
          </div>
        </>
      )}
    </article>
  );
});

WordCard.displayName = "WordCard";

export default WordCard;
