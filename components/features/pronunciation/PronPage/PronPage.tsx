"use client";

import classNames from "classnames";
import React, { useState } from "react";
import { LuChevronDown } from "react-icons/lu";

import ListItem from "@/components/shared/patterns/list-item";
import TargetMark from "@/components/shared/patterns/target-mark";
import WordTile from "@/components/shared/patterns/word-tile";
import Card from "@/components/ui/card";
import Lead from "@/components/ui/lead";
import PageHeading, {
  PAGE_TITLE,
} from "@/components/ui/page-heading/PageHeading";
import Pill from "@/components/ui/pill";
import SectionLabel from "@/components/ui/section-label";
import Sheet from "@/components/ui/sheet";
import SpeakerIcon from "@/components/ui/speaker-icon";
import TextButton from "@/components/ui/text-button";
import { PRON_SECS } from "@/const/pronunciation.constant";
import { idOf, VOCAB_PRON } from "@/lib/content";
import { speak } from "@/lib/helpers/speech.helper";
import { useMediaQuery } from "@/lib/hooks/useMediaQuery";
import { useSpeaking } from "@/lib/hooks/useSpeaking";

const clean = (s: string) =>
  s
    .replace(/\s*[✗↗↘].*$/, "")
    .replace(/\(.*?\)/g, "")
    .trim();

// The speaker inside a tile or row that reads `text` when pressed: its waves
// move while that text plays, like SpeakButton's.
const Speaker = ({ size = 13, text }: { size?: number; text: string }) => {
  const playing = useSpeaking(text);
  return (
    <span aria-hidden className="inline-flex text-accent">
      <SpeakerIcon size={size} playing={playing} />
    </span>
  );
};

// "phoTOgraphy": the capitalised syllable is the stressed one (the hint
// above says so). It keeps its capitals and also gets the target band.
const Stressed = ({ w }: { w: string }) => (
  <>
    {w
      .split(/([A-Z]{2,})/)
      .map((p, i) =>
        i % 2 ? (
          <TargetMark key={i}>{p}</TargetMark>
        ) : (
          <React.Fragment key={i}>{p}</React.Fragment>
        ),
      )}
  </>
);

const Hint = ({ children }: { children: React.ReactNode }) => (
  <span className="max-w-[760px] text-[13px] leading-[18px] text-pretty text-ink-2">
    {children}
  </span>
);

type PronData = NonNullable<typeof VOCAB_PRON>;

// Phone (mock HP): one framed card per item.
const CARD =
  "flex flex-col gap-2.5 rounded-[18px] border-2 border-line bg-surface p-4 flat:border";
// A whole row that speaks, the speaker at its right end.
const ROW =
  "flex min-h-11 w-full cursor-pointer items-center justify-between gap-2 rounded-sm bg-transparent p-0 text-left focus-ring";

// The phone's Pelafalan (mock HP): the part is the page's title (a sheet
// lists all six), each part as cards. Same words, same sounds as wider.
const PhonePron = ({
  D,
  sec,
  setSec,
}: {
  D: PronData;
  sec: string;
  setSec: (id: string) => void;
}) => {
  const [picking, setPicking] = useState(false);
  const at = PRON_SECS.findIndex(([id]) => id === sec);
  return (
    <section className="flex flex-col gap-3">
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => setPicking(true)}
        className="flex min-h-11 cursor-pointer flex-col self-start text-left focus-ring"
      >
        <span className="text-[13px] leading-[22px] font-semibold text-ink-2">
          Pelafalan · {at + 1} dari {PRON_SECS.length}
        </span>
        <span className={PAGE_TITLE}>
          {PRON_SECS[at][1]}
          <LuChevronDown
            aria-hidden
            size={20}
            className="ml-1.5 inline align-[-2px] text-ink-2"
          />
        </span>
      </button>

      {sec === "sounds" &&
        D.sounds.map(
          (s: {
            sym: string;
            name: string;
            tip: string;
            pairs: [string, string][];
            wordPairs?: [string, string][];
          }) => (
            <div key={s.sym} className={CARD}>
              <div className="flex flex-wrap items-baseline gap-x-2.5">
                <span className="text-[28px] leading-[34px] font-extrabold text-accent">
                  {s.sym}
                </span>
                <span className="font-extrabold text-ink">{s.name}</span>
              </div>
              <span className="text-sm leading-5 text-ink-2">{s.tip}</span>
              <div className="flex gap-2 text-[13px] font-extrabold text-ink-2">
                <span className="flex-1">Target</span>
                <span className="flex-1">Kontras</span>
              </div>
              {s.pairs.map(([a, b], i) => (
                <div key={i} className="flex gap-2">
                  <WordTile
                    onClick={() => speak(a)}
                    title="Dengarkan"
                    className="min-h-12 flex-1 justify-between text-left"
                  >
                    <span className="min-w-0">{a}</span>
                    <Speaker size={16} text={a} />
                  </WordTile>
                  <WordTile
                    used
                    onClick={() => speak(clean(b))}
                    title="Dengarkan"
                    className="min-h-12 flex-1 justify-between text-left"
                  >
                    <span className="min-w-0">{b}</span>
                    <Speaker size={16} text={clean(b)} />
                  </WordTile>
                </div>
              ))}
              {s.wordPairs && (
                <div className="flex flex-col gap-2 pt-1">
                  <SectionLabel>Pasangan kata (beda arti)</SectionLabel>
                  <div className="flex flex-wrap gap-2">
                    {s.wordPairs.map(([a, b]) => (
                      <span key={a + b} className="inline-flex gap-1.5">
                        <WordTile onClick={() => speak(a)} title="Dengarkan">
                          {a}
                        </WordTile>
                        <WordTile
                          used
                          onClick={() => speak(b)}
                          title="Dengarkan"
                        >
                          {b}
                        </WordTile>
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ),
        )}

      {sec === "ed" && (
        <>
          {D.ed.map((e: { rule: string; when: string; ex: string[] }) => (
            <div key={e.rule} className={classNames(CARD, "gap-2")}>
              <span className="text-[26px] leading-8 font-extrabold text-accent">
                -ed = {e.rule}
              </span>
              <span className="text-[13px] leading-[18px] text-ink-2">
                {e.when}
              </span>
              <TextButton
                onClick={() => speak(e.ex.join(", "))}
                className="min-h-11 self-start"
              >
                Dengar semua
              </TextButton>
              <div className="flex flex-wrap gap-2">
                {e.ex.map((w) => (
                  <WordTile key={w} onClick={() => speak(w)}>
                    {w}
                    <Speaker size={16} text={w} />
                  </WordTile>
                ))}
              </div>
            </div>
          ))}
          <span className="text-[13px] leading-[18px] text-ink-2">
            <b className="font-bold text-ink">Kesalahan paling umum:</b> membaca
            semua -ed sebagai &quot;-ed&quot; dua suku kata (<i>work-ed</i>,{" "}
            <i>stop-ed</i>). Hanya setelah{" "}
            <b className="font-bold text-ink">t</b> dan{" "}
            <b className="font-bold text-ink">d</b> yang jadi /ɪd/. Sisanya satu
            suku kata: <i>worked</i> = &quot;workt&quot;, <i>played</i> =
            &quot;pleid&quot;.
          </span>
        </>
      )}

      {sec === "stress" && (
        <>
          <span className="text-[13px] leading-[18px] text-ink-2">
            Huruf KAPITAL = suku kata yang ditekan (lebih keras, lebih panjang,
            nada lebih tinggi). Suku kata lain dilemahkan.
          </span>
          {D.stress.map((s: { rule: string; ex: string[] }) => (
            <div key={s.rule} className={classNames(CARD, "gap-2")}>
              <span className="font-extrabold text-ink">{s.rule}</span>
              <div className="flex flex-wrap gap-2">
                {s.ex.map((w) => (
                  <WordTile
                    key={w}
                    onClick={() => speak(clean(w).toLowerCase())}
                  >
                    <Stressed w={w} />
                    <Speaker size={16} text={clean(w).toLowerCase()} />
                  </WordTile>
                ))}
              </div>
            </div>
          ))}
        </>
      )}

      {sec === "into" &&
        D.intonation.map(
          (s: { name: string; tip: string; ex: [string, string][] }) => (
            <div key={s.name} className={classNames(CARD, "gap-1.5")}>
              <span className="font-extrabold text-ink">{s.name}</span>
              <span className="text-[13px] leading-[18px] text-ink-2">
                {s.tip}
              </span>
              {s.ex.map(([t, note], i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() =>
                    speak(
                      clean(t)
                        .toLowerCase()
                        .replace(/^\w/, (c) => c.toUpperCase()),
                    )
                  }
                  className={ROW}
                >
                  <span className="flex min-w-0 flex-col">
                    <span className="font-bold text-ink">{t}</span>
                    {(!!note || !!idOf(t)) && (
                      <span className="text-[13px] leading-[18px] text-ink-2">
                        {[note && `→ ${note}`, idOf(t)]
                          .filter(Boolean)
                          .join(" · ")}
                      </span>
                    )}
                  </span>
                  <Speaker
                    size={18}
                    text={clean(t)
                      .toLowerCase()
                      .replace(/^\w/, (c) => c.toUpperCase())}
                  />
                </button>
              ))}
            </div>
          ),
        )}

      {sec === "conn" &&
        D.connected.map(
          (g: { name: string; tip: string; items: string[][] }) => (
            <div key={g.name} className="flex flex-col gap-2.5">
              <div className="flex flex-col">
                <SectionLabel>{g.name}</SectionLabel>
                <span className="text-[13px] leading-[18px] text-ink-2">
                  {g.tip}
                </span>
              </div>
              {g.items.map(([fast, full, pron, ex], i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => speak(ex)}
                  className={classNames(CARD, "cursor-pointer gap-1 text-left")}
                >
                  <span className="flex w-full items-center justify-between gap-2">
                    <span className="font-extrabold text-ink">{full}</span>
                    <Speaker size={18} text={ex} />
                  </span>
                  <span className="text-sm text-ink-2">
                    terdengar: {fast} · {pron}
                  </span>
                  <span className="text-sm text-ink">{ex}</span>
                </button>
              ))}
            </div>
          ),
        )}

      {sec === "stuck" && (
        <>
          <span className="text-[13px] leading-[18px] text-ink-2">
            Fluent bukan berarti tidak pernah mentok, tapi{" "}
            <b className="font-bold text-ink">tetap mengalir saat mentok</b>.
            Hafalkan satu frasa per kelompok, pakai otomatis.
          </span>
          {D.stuck.map(
            (g: { name: string; tip: string; items: string[][] }) => (
              <div key={g.name} className={classNames(CARD, "gap-1")}>
                <span className="font-extrabold text-ink">{g.name}</span>
                <span className="text-[13px] leading-[18px] text-ink-2">
                  {g.tip}
                </span>
                {g.items.map(([en, id, ex, note], i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => speak(ex)}
                    className={classNames(ROW, "py-1.5")}
                  >
                    <span className="flex min-w-0 flex-col">
                      <span className="font-bold text-ink">{en}</span>
                      <span className="text-[13px] leading-[18px] text-ink-2">
                        {id}
                        {note && ` · ${note}`}
                      </span>
                      <span className="text-sm text-ink">{ex}</span>
                    </span>
                    <Speaker size={18} text={ex} />
                  </button>
                ))}
              </div>
            ),
          )}
        </>
      )}

      {picking && (
        <Sheet label="Bagian Pelafalan" onClose={() => setPicking(false)}>
          {PRON_SECS.map(([id, label]) => (
            <ListItem
              key={id}
              active={id === sec}
              onClick={() => {
                setSec(id);
                setPicking(false);
              }}
            >
              {label}
            </ListItem>
          ))}
        </Sheet>
      )}
    </section>
  );
};

// Halaman Pelafalan: bunyi sulit, -ed, tekanan kata, intonasi, ucapan cepat, frasa saat mentok.
const PronPage = React.memo(
  ({ initialSection }: { initialSection?: string }) => {
    const [sec, setSec] = useState(
      PRON_SECS.some(([id]) => id === initialSection)
        ? (initialSection as string)
        : "sounds",
    );
    const D = VOCAB_PRON;
    const phone = useMediaQuery("(width < 43.75rem)");
    if (!D) return null;
    if (phone) return <PhonePron D={D} sec={sec} setSec={setSec} />;

    return (
      <section className="flex flex-col gap-[22px]">
        <div className="flex max-w-[760px] flex-col gap-1.5">
          <PageHeading>Pelafalan &amp; ucapan cepat</PageHeading>
          <Lead>
            Kosakata benar tapi terdengar kaku biasanya karena tiga hal: bunyi
            yang tertukar, tekanan di suku kata yang salah, dan tidak menyambung
            kata. Latih dengan menekan <b>dengar</b>, lalu ulangi keras-keras
            (shadowing).
          </Lead>
        </div>

        <div className="flex flex-col gap-2.5">
          <div className="flex flex-wrap gap-2">
            {PRON_SECS.map(([id, label]) => (
              <Pill key={id} on={sec === id} onClick={() => setSec(id)}>
                {label}
              </Pill>
            ))}
          </div>
          {sec === "sounds" && (
            <Hint>
              Kolom kiri = bunyi target, kolom kanan = pasangan pembandingnya (✗
              = ucapan salah yang umum). Klik untuk dengar keduanya berurutan
              sampai bedanya terasa.
            </Hint>
          )}
          {sec === "stress" && (
            <Hint>
              Huruf KAPITAL = suku kata yang ditekan (lebih keras, lebih
              panjang, nada lebih tinggi). Suku kata lain dilemahkan.
            </Hint>
          )}
        </div>

        {sec === "sounds" && (
          <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-3.5">
            {D.sounds.map(
              (s: {
                sym: string;
                name: string;
                tip: string;
                pairs: [string, string][];
                wordPairs?: [string, string][];
              }) => (
                <Card key={s.sym} className="gap-4">
                  <div className="flex flex-wrap items-start gap-x-4 gap-y-1">
                    <span className="text-[38px] leading-[44px] font-bold text-accent">
                      {s.sym}
                    </span>
                    <div className="flex min-w-[180px] flex-1 flex-col gap-1 pt-1">
                      <span className="text-lg leading-6 font-bold text-ink">
                        {s.name}
                      </span>
                      <span className="text-sm leading-5 text-pretty text-ink-2">
                        {s.tip}
                      </span>
                    </div>
                  </div>
                  {/* Each row is a pair: target on the left, its contrast on the right. */}
                  <div className="grid grid-cols-2 gap-x-2.5 gap-y-2">
                    <SectionLabel tone="green">Target</SectionLabel>
                    <SectionLabel>Kontras</SectionLabel>
                    {s.pairs.map(([a, b], i) => (
                      <div key={i} className="contents">
                        <WordTile
                          onClick={() => speak(a)}
                          title="Dengarkan"
                          className="col-start-1 text-left"
                        >
                          <span className="min-w-0 flex-1">{a}</span>
                          <Speaker text={a} />
                        </WordTile>
                        {/* Contrast words are real words, not mistakes: dashed,
                          without a ✕ (the data marks real slips with ✗). */}
                        <WordTile
                          used
                          onClick={() => speak(clean(b))}
                          title="Dengarkan"
                          className="col-start-2 text-left"
                        >
                          <span className="min-w-0 flex-1">{b}</span>
                          <Speaker text={clean(b)} />
                        </WordTile>
                      </div>
                    ))}
                  </div>
                  {/* Two real words that differ only in this sound (also
                    quizzed in Menyimak › Bunyi mirip). */}
                  {s.wordPairs && (
                    <div className="flex flex-col gap-2 border-t-2 border-dashed border-line pt-3">
                      <SectionLabel>Pasangan kata (beda arti)</SectionLabel>
                      <div className="flex flex-wrap gap-2">
                        {s.wordPairs.map(([a, b]) => (
                          <span key={a + b} className="inline-flex gap-1.5">
                            <WordTile
                              onClick={() => speak(a)}
                              title="Dengarkan"
                            >
                              {a}
                            </WordTile>
                            <WordTile
                              used
                              onClick={() => speak(b)}
                              title="Dengarkan"
                            >
                              {b}
                            </WordTile>
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </Card>
              ),
            )}
          </div>
        )}

        {sec === "ed" && (
          <>
            <Card pad="lg" className="max-w-[920px] gap-0">
              {D.ed.map((e: { rule: string; when: string; ex: string[] }) => (
                <div
                  key={e.rule}
                  className="grid gap-3 border-t-2 border-dashed border-line py-4 first:border-t-0 first:pt-0 last:pb-0 md:grid-cols-[220px_minmax(0,1fr)] md:gap-5"
                >
                  <div className="flex flex-col gap-1">
                    <span className="text-[28px] leading-9 font-bold text-accent">
                      -ed = {e.rule}
                    </span>
                    <span className="text-sm leading-5 text-pretty text-ink-2">
                      {e.when}
                    </span>
                    <TextButton
                      tone="green"
                      onClick={() => speak(e.ex.join(", "))}
                      className="hit-44 mt-1 self-start"
                    >
                      dengar semua
                    </TextButton>
                  </div>
                  <div className="flex flex-wrap content-start gap-2">
                    {e.ex.map((w) => (
                      <WordTile key={w} onClick={() => speak(w)}>
                        {w}
                        <Speaker text={w} />
                      </WordTile>
                    ))}
                  </div>
                </div>
              ))}
            </Card>
            <Card className="max-w-[760px] text-sm leading-[22px] text-ink-2">
              <p className="m-0">
                <b className="font-semibold text-ink">Kesalahan paling umum:</b>{" "}
                membaca semua -ed sebagai &quot;-ed&quot; dua suku kata (
                <i>work-ed</i>, <i>stop-ed</i>). Hanya setelah{" "}
                <b className="font-semibold text-ink">t</b> dan{" "}
                <b className="font-semibold text-ink">d</b> yang jadi /ɪd/.
                Sisanya satu suku kata: <i>worked</i> = &quot;workt&quot;,{" "}
                <i>played</i> = &quot;pleid&quot;.
              </p>
            </Card>
          </>
        )}

        {sec === "stress" && (
          <div className="flex max-w-[820px] flex-col gap-3">
            {D.stress.map((s: { rule: string; ex: string[] }) => (
              <Card key={s.rule} className="gap-3">
                <span className="text-[15px] leading-[22px] font-semibold text-ink">
                  {s.rule}
                </span>
                <div className="flex flex-wrap gap-2">
                  {s.ex.map((w) => (
                    <WordTile
                      key={w}
                      onClick={() => speak(clean(w).toLowerCase())}
                    >
                      <Stressed w={w} />
                      <Speaker text={clean(w).toLowerCase()} />
                    </WordTile>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        )}

        {sec === "into" && (
          <div className="flex max-w-[820px] flex-col gap-3">
            {D.intonation.map(
              (s: { name: string; tip: string; ex: [string, string][] }) => (
                <Card key={s.name} className="gap-2.5">
                  <div className="flex flex-col gap-1">
                    <span className="text-base leading-[22px] font-bold text-ink">
                      {s.name}
                    </span>
                    <span className="text-sm leading-5 text-pretty text-ink-2">
                      {s.tip}
                    </span>
                  </div>
                  {s.ex.map(([t, note], i) => (
                    <div
                      key={i}
                      className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 border-t-2 border-dashed border-line pt-2"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          speak(
                            clean(t)
                              .toLowerCase()
                              .replace(/^\w/, (c) => c.toUpperCase()),
                          )
                        }
                        className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-sm bg-transparent p-0 text-left text-[15px] leading-[22px] font-semibold text-ink focus-ring hover:text-accent-edge"
                      >
                        {t}
                        <Speaker
                          text={clean(t)
                            .toLowerCase()
                            .replace(/^\w/, (c) => c.toUpperCase())}
                        />
                      </button>
                      {!!note && (
                        <span className="text-[13px] text-ink-2">→ {note}</span>
                      )}
                      {!!idOf(t) && (
                        <span className="basis-full text-[13px] text-ink-2">
                          {idOf(t)}
                        </span>
                      )}
                    </div>
                  ))}
                </Card>
              ),
            )}
          </div>
        )}

        {sec === "conn" && (
          <div className="flex flex-col gap-3.5">
            {D.connected.map(
              (g: { name: string; tip: string; items: string[][] }) => (
                <Card key={g.name}>
                  <div className="flex flex-col gap-1">
                    <span className="text-lg leading-6 font-bold text-ink">
                      {g.name}
                    </span>
                    <span className="text-sm leading-5 text-pretty text-ink-2">
                      {g.tip}
                    </span>
                  </div>
                  <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-2">
                    {g.items.map(([fast, full, pron, ex], i) => (
                      <button
                        type="button"
                        key={i}
                        onClick={() => speak(ex)}
                        className="flex cursor-pointer flex-col gap-1 rounded-lg border-2 border-line bg-surface px-3 py-2.5 text-left focus-ring transition-colors hover:bg-sunken"
                      >
                        <div className="flex w-full flex-wrap items-center gap-2">
                          <span className="text-[17px] leading-6 font-bold text-accent-edge">
                            {fast}
                          </span>
                          <span className="text-[13px] text-ink-2">{pron}</span>
                          <span className="ml-auto">
                            <Speaker text={ex} />
                          </span>
                        </div>
                        {fast !== full && (
                          <span className="text-[13px] text-ink-2">
                            = {full}
                          </span>
                        )}
                        <span className="text-[15px] leading-[22px] font-semibold text-ink">
                          {ex}
                        </span>
                      </button>
                    ))}
                  </div>
                </Card>
              ),
            )}
          </div>
        )}

        {sec === "stuck" && (
          <>
            <span className="max-w-[760px] text-[15px] leading-[22px] text-ink-2">
              Fluent bukan berarti tidak pernah mentok, tapi{" "}
              <b className="font-semibold text-ink">
                tetap mengalir saat mentok
              </b>
              . Hafalkan satu frasa per kelompok, pakai otomatis.
            </span>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(320px,1fr))] gap-3.5">
              {D.stuck.map(
                (g: { name: string; tip: string; items: string[][] }) => (
                  <Card key={g.name} className="gap-2.5">
                    <div className="flex flex-col gap-1">
                      <span className="text-lg leading-6 font-bold text-ink">
                        {g.name}
                      </span>
                      <span className="text-sm leading-5 text-pretty text-ink-2">
                        {g.tip}
                      </span>
                    </div>
                    {g.items.map(([en, id, ex, note], i) => (
                      <button
                        type="button"
                        key={i}
                        onClick={() => speak(ex)}
                        className="flex cursor-pointer flex-col gap-1 rounded-sm border-t-2 border-dashed border-line bg-transparent pt-2.5 text-left focus-ring"
                      >
                        <div className="flex w-full flex-wrap items-center gap-2">
                          <span className="text-base leading-[22px] font-semibold text-accent-edge">
                            {en}
                          </span>
                          <span className="text-[13px] text-ink-2">{id}</span>
                          <span className="ml-auto">
                            <Speaker text={ex} />
                          </span>
                        </div>
                        <span className="text-[15px] leading-[22px] font-semibold text-ink">
                          {ex}
                        </span>
                        {!!note && (
                          <span className="text-[13px] font-semibold text-ink-2">
                            {note}
                          </span>
                        )}
                      </button>
                    ))}
                  </Card>
                ),
              )}
            </div>
          </>
        )}
      </section>
    );
  },
);

PronPage.displayName = "PronPage";

export default PronPage;
