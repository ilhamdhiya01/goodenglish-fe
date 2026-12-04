"use client";

import React, { useState } from "react";

import { Patterns } from "@/components/shared/patterns";
import ActionBar from "@/components/ui/action-bar";
import Button from "@/components/ui/button";
import Card from "@/components/ui/card";
import FieldLabel from "@/components/ui/field-label";
import FocusHeader from "@/components/ui/focus-header";
import IconButton from "@/components/ui/icon-button";
import Input from "@/components/ui/input";
import Lead from "@/components/ui/lead";
import Menu from "@/components/ui/menu";
import Modal from "@/components/ui/modal";
import PageHeading from "@/components/ui/page-heading";
import Pill from "@/components/ui/pill";
import ProgressBar from "@/components/ui/progress-bar";
import SectionLabel from "@/components/ui/section-label";
import Select from "@/components/ui/select";
import Sheet from "@/components/ui/sheet";
import SpeakButton from "@/components/ui/speak-button";
import Tabs from "@/components/ui/tabs";
import TextButton from "@/components/ui/text-button";
import TypeBadge from "@/components/ui/type-badge";
import { TYPES } from "@/const/vocab-types.constant";

// Every primitive in every variant and state, for checking the theme by eye
// and with the keyboard. Development only (app/dev/ui/page.tsx).

const Section = ({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) => (
  <section className="flex flex-col gap-3">
    <h2 className="m-0 text-base leading-[22px] font-semibold">{title}</h2>
    <div className="flex flex-wrap items-center gap-3">{children}</div>
  </section>
);

const MoreIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden
  >
    <circle cx="5" cy="12" r="2" />
    <circle cx="12" cy="12" r="2" />
    <circle cx="19" cy="12" r="2" />
  </svg>
);

const UiGallery = () => {
  const [pills, setPills] = useState({ a: true, b: false });
  const [modal, setModal] = useState(false);
  const [sheet, setSheet] = useState(false);
  const [picked, setPicked] = useState("");
  const [answer, setAnswer] = useState<string | null>(null);
  const [built, setBuilt] = useState<number[]>([]);
  const [week, setWeek] = useState(3);
  const [tab, setTab] = useState<"arti" | "kalimat" | "bentuk">("arti");

  return (
    <main className="mx-auto flex max-w-[960px] flex-col gap-8 px-4 py-8 md:px-8">
      <div className="flex flex-col gap-2">
        <SectionLabel tone="green">Dev · primitive</SectionLabel>
        <h1 className="m-0 text-2xl leading-[30px] font-bold tracking-[-0.02em] md:text-[30px] md:leading-9">
          Lompat · biru laut
        </h1>
        <PageHeading>PageHeading (h2)</PageHeading>
        <Lead>
          Semua komponen di components/ui dengan setiap varian dan state. Coba
          navigasi pakai Tab, Enter, panah, dan Esc.
        </Lead>
      </div>

      <Section title="Button · varian (md)">
        <Button variant="green">Utama</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="danger">Hapus</Button>
        <Button variant="green" disabled>
          Nonaktif
        </Button>
      </Section>
      <Section title="Button · ukuran">
        <Button variant="green" size="sm">
          Kecil
        </Button>
        <Button variant="outline" size="sm">
          Tandai hafal
        </Button>
        <Button variant="green" size="md">
          Buka kosakata →
        </Button>
        <Button variant="green" size="lg">
          Masuk
        </Button>
      </Section>

      <Section title="Card · tone">
        {(["line", "ink", "done", "greenBg", "redBg", "dashed"] as const).map(
          (tone) => (
            <Card key={tone} tone={tone} className="w-[260px]">
              <span className="text-[13px] font-semibold text-ink-2">
                {tone}
              </span>
              <span className="text-[15px] leading-[22px]">
                Pelajari 25 kata baru dari Minggu 3.
              </span>
            </Card>
          ),
        )}
      </Section>

      <Section title="Pill">
        <Pill
          on={pills.a}
          check
          onClick={() => setPills((p) => ({ ...p, a: !p.a }))}
        >
          Terjemahan
        </Pill>
        <Pill
          on={pills.b}
          check
          onClick={() => setPills((p) => ({ ...p, b: !p.b }))}
        >
          Sembunyikan baris You
        </Pill>
        <Pill size="sm" on>
          Rumus 2
        </Pill>
        <Pill size="sm">Rumus 3</Pill>
        <Pill size="sm" disabled>
          Nonaktif
        </Pill>
      </Section>

      <Section title="TextButton">
        <TextButton>+ kalimatku</TextButton>
        <TextButton tone="green">tanya AI</TextButton>
        <TextButton tone="red">hapus</TextButton>
      </Section>

      <Section title="IconButton · SpeakButton">
        <IconButton aria-label="Lainnya">
          <MoreIcon />
        </IconButton>
        <IconButton aria-label="Lainnya (aktif)" active>
          <MoreIcon />
        </IconButton>
        <IconButton aria-label="Nonaktif" disabled>
          <MoreIcon />
        </IconButton>
        <SpeakButton text="look forward to" />
        <SpeakButton text="run out of" size={28} icon={14} />
      </Section>

      <Section title="TypeBadge · SectionLabel">
        {Object.keys(TYPES).map((t) => (
          <TypeBadge key={t} type={t} />
        ))}
        <SectionLabel>Rumus aktif</SectionLabel>
        <SectionLabel tone="green">You · giliranmu</SectionLabel>
        <SectionLabel tone="red">✕ Jebakan</SectionLabel>
      </Section>

      <Section title="Input · Select · FieldLabel">
        <FieldLabel label="Kalimatku" className="w-[280px]">
          <Input placeholder="Tulis satu kalimat…" />
        </FieldLabel>
        <FieldLabel label="Token akses" className="w-[280px]">
          <Input
            defaultValue="ge_salah"
            className="font-mono"
            error="Token tidak dikenal. Periksa lagi."
          />
        </FieldLabel>
        <FieldLabel label="Nonaktif" className="w-[280px]">
          <Input disabled placeholder="Memeriksa…" />
        </FieldLabel>
        <FieldLabel label="Level" className="w-[280px]">
          <Select defaultValue="pre">
            <option value="beginner">Pemula</option>
            <option value="pre">Pre-intermediate</option>
          </Select>
        </FieldLabel>
      </Section>

      <Section title="ProgressBar">
        <ProgressBar pct={40} label="86 dari 214 hafal" className="w-[360px]" />
        <ProgressBar
          pct={100}
          tone="mint"
          label="selesai"
          className="w-[360px]"
        />
      </Section>

      <Section title="Pola · Koreksi">
        <Card className="w-full max-w-[520px]">
          <Patterns.Correction
            wrong="I am agree with you."
            right="I agree with you."
            speak="I agree with you."
            why={
              <>
                <i>Agree</i> sudah kata kerja, jadi tidak perlu <i>am</i>.
              </>
            }
          />
          <Patterns.Correction
            wrong="She don't like coffee."
            right="She doesn't like coffee."
            speak="She doesn't like coffee."
            why="He/she/it memakai doesn't."
          />
        </Card>
      </Section>

      <Section title="Pola · Opsi jawaban (klik salah satu)">
        <div className="flex w-full max-w-[520px] flex-col gap-2">
          {(
            [
              ["A", "I didn't went there."],
              ["B", "I didn't go there."],
              ["C", "I not go there."],
            ] as const
          ).map(([letter, text]) => (
            <Patterns.AnswerOption
              key={letter}
              letter={letter}
              disabled={answer !== null}
              onClick={() => setAnswer(letter)}
              note={letter === "B" ? "Setelah did selalu V1." : undefined}
              state={
                answer === null
                  ? "idle"
                  : letter === "B"
                    ? "correct"
                    : letter === answer
                      ? "wrong"
                      : "dimmed"
              }
            >
              {text}
            </Patterns.AnswerOption>
          ))}
          {answer && (
            <TextButton className="self-start" onClick={() => setAnswer(null)}>
              ulangi
            </TextButton>
          )}
        </div>
      </Section>

      <Section title="Pola · Ubin kata">
        <div className="flex w-full flex-col gap-3">
          <div className="flex min-h-[52px] flex-wrap items-center gap-2 border-b-[3px] border-ink pb-2">
            {built.map((i) => (
              <span key={i} className="text-lg font-semibold">
                {["Does", "she", "live", "in", "Bandung?"][i]}
              </span>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            {["Does", "she", "live", "in", "Bandung?"].map((w, i) => (
              <Patterns.WordTile
                key={w}
                used={built.includes(i)}
                onClick={() =>
                  setBuilt((b) =>
                    b.includes(i) ? b.filter((x) => x !== i) : [...b, i],
                  )
                }
              >
                {w}
              </Patterns.WordTile>
            ))}
            <Patterns.WordTile selected>dipilih</Patterns.WordTile>
            <Patterns.WordTile cross>sink</Patterns.WordTile>
          </div>
        </div>
      </Section>

      <Section title="Pola · Item daftar · Kata target">
        <nav aria-label="Minggu" className="flex w-[300px] flex-col gap-1">
          {[
            [1, "Perkenalan", "✓"],
            [2, "Keluarga", "✓"],
            [3, "Rutinitas pagi", "86/214"],
            [4, "Di kantor", "0/180"],
            [5, "Akhir pekan", "segera"],
          ].map(([n, title, meta]) => (
            <Patterns.ListItem
              key={n}
              active={week === n}
              muted={meta === "segera"}
              trailing={meta}
              onClick={() => setWeek(n as number)}
            >
              {n} · {title}
            </Patterns.ListItem>
          ))}
        </nav>
        <p className="m-0 max-w-[360px] text-[15px] leading-[22px]">
          <b>kehabisan</b> · We{" "}
          <Patterns.TargetMark>ran out of</Patterns.TargetMark> coffee this
          morning. I{" "}
          <Patterns.TargetMark sweep key={week}>
            look forward to
          </Patterns.TargetMark>{" "}
          seeing you.
        </p>
      </Section>

      <Section title="Modal · Sheet · Menu">
        <Button variant="outline" onClick={() => setModal(true)}>
          Buka modal
        </Button>
        <Button variant="outline" onClick={() => setSheet(true)}>
          Buka lembar
        </Button>
        <Menu
          label="Menu akun"
          button={(p) => (
            <IconButton aria-label="Menu akun" {...p}>
              <MoreIcon />
            </IconButton>
          )}
        >
          <Menu.Item onSelect={() => setPicked("Ekspor")}>
            Ekspor progres
          </Menu.Item>
          <Menu.Item onSelect={() => setPicked("Impor")}>
            Impor progres
          </Menu.Item>
          <Menu.Item
            onSelect={() => setPicked("Suara")}
            hint="Google US English"
          >
            Pilih suara
          </Menu.Item>
          <Menu.Separator />
          <Menu.Item tone="bad" onSelect={() => setPicked("Keluar")}>
            Keluar
          </Menu.Item>
        </Menu>
        {picked && (
          <span className="text-sm text-ink-2">Dipilih: {picked}</span>
        )}
      </Section>

      {/* Phones only, so the tablet and desktop gallery stays the same. */}
      <section aria-label="Khusus HP" className="flex flex-col gap-3 md:hidden">
        <FocusHeader
          title="FocusHeader · Set 1"
          onBack={() => setPicked("Kembali")}
          right={
            <span className="text-[13px] font-bold text-ink-2">4 / 20</span>
          }
        />
        <h2 className="m-0 text-base leading-[22px] font-semibold">
          Tabs · ActionBar (HP)
        </h2>
        <Tabs
          label="Contoh tab"
          items={[
            { id: "arti", label: "Arti" },
            { id: "kalimat", label: "Kalimat" },
            { id: "bentuk", label: "Bentuk" },
          ]}
          value={tab}
          onChange={setTab}
        />
        <ActionBar>
          <Button variant="green" size="lg">
            Mulai
          </Button>
        </ActionBar>
      </section>

      {modal && (
        <Modal label="Contoh modal" onClose={() => setModal(false)}>
          <Card pad="lg">
            <SectionLabel>Modal</SectionLabel>
            <span className="text-xl font-bold">Soal 7 / 20</span>
            <Input placeholder="Ketik jawaban…" />
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setModal(false)}>
                Tutup
              </Button>
              <Button variant="green" onClick={() => setModal(false)}>
                Soal berikutnya
              </Button>
            </div>
          </Card>
        </Modal>
      )}
      {sheet && (
        <Sheet label="Lainnya" onClose={() => setSheet(false)}>
          {[
            "Kesalahan umum",
            "Panduan grammar",
            "Pelafalan",
            "Cheat sheet",
          ].map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setSheet(false)}
              className="flex min-h-11 items-center rounded-md px-3 text-left font-semibold focus-ring hover:bg-sunken"
            >
              {m}
            </button>
          ))}
        </Sheet>
      )}
    </main>
  );
};

export default UiGallery;
