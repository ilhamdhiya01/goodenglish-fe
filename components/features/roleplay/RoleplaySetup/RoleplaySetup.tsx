import classNames from "classnames";
import React, { useState } from "react";

import Jalak from "@/components/brand/Jalak";
import MenuRow from "@/components/shared/patterns/menu-row";
import SwitchRow from "@/components/shared/patterns/switch-row";
import WordTile from "@/components/shared/patterns/word-tile";
import ActionBar from "@/components/ui/action-bar";
import Button from "@/components/ui/button";
import Card from "@/components/ui/card";
import Pill from "@/components/ui/pill";
import SectionLabel from "@/components/ui/section-label";
import Sheet from "@/components/ui/sheet";
import { speak } from "@/lib/helpers/speech.helper";
import { useMediaQuery } from "@/lib/hooks/useMediaQuery";
import { useInsecurePage } from "@/lib/hooks/useVoiceRecorder";
import { KOKORO_SPEEDS } from "@/lib/tts/kokoro.types";
import type { RoleplayMode, RoleplayUsage } from "@/lib/types/roleplay.types";
import type { Scenario } from "@/lib/types/scenario.types";
import { useTtsStore } from "@/stores/useTtsStore";

import MissionSteps from "../MissionSteps";

interface RoleplaySetupProps {
  scenario: Scenario;
  /** Key phrases to show: [en, id]. */
  phrases: [string, string][];
  usage?: RoleplayUsage;
  showText: boolean;
  onShowText: (on: boolean) => void;
  /** The page can record the mic (MediaRecorder, https); else typing only. */
  canRecord: boolean;
  online: boolean;
  starting: boolean;
  onStart: () => void;
  /** Full session or short practice. */
  mode: RoleplayMode;
  onMode: (m: RoleplayMode) => void;
}

const quotaText = (u?: RoleplayUsage) =>
  !u
    ? "Memeriksa jatah sesi…"
    : u.limit === null
      ? "Jatah sesi hari ini: tanpa batas."
      : `Sisa ${Math.max(0, u.limit - u.used)} dari ${u.limit} sesi hari ini. Sesi baru terhitung setelah kamu bicara 3 kali.`;

// Phone settings sheet: one choice of a row, as a full-width button.
const Choice = ({
  on,
  onClick,
  children,
}: {
  on: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) => (
  <button
    type="button"
    aria-pressed={on}
    onClick={onClick}
    className={classNames(
      "min-h-12 flex-1 cursor-pointer rounded-[12px] border-2 px-2 font-bold focus-ring flat:border",
      on
        ? "border-accent-line bg-accent-tint text-accent-edge"
        : "border-control bg-surface text-ink flat:border-line",
    )}
  >
    {children}
  </button>
);

// Before the session: the mission, both roles, a few key phrases and the
// options (show the AI's words, voice speed). The speed is the same setting
// as Pilih suara, so changing it here changes it there too.
const RoleplaySetup = ({
  scenario,
  phrases,
  usage,
  showText,
  onShowText,
  canRecord,
  online,
  starting,
  onStart,
  mode,
  onMode,
}: RoleplaySetupProps) => {
  const rp = scenario.roleplay!;
  const speed = useTtsStore((s) => s.speed);
  const setSpeed = useTtsStore((s) => s.setSpeed);
  const insecure = useInsecurePage();
  const quotaOut = !!usage && usage.limit !== null && usage.used >= usage.limit;
  const phone = useMediaQuery("(width < 43.75rem)");
  const [settings, setSettings] = useState(false);

  const micNote = canRecord ? (
    <span className="text-[13px] leading-[18px] font-medium text-ink-2">
      Jawab dengan suara: tekan mikrofon, bicara, lalu tekan lagi. Pilih EN
      kalau menjawab dalam bahasa Inggris, ID kalau bahasa Indonesia. Ucapanmu
      dituliskan apa adanya (kesalahannya tidak dibetulkan) dan bisa kamu
      perbaiki sebelum dikirim.
    </span>
  ) : insecure ? (
    <span className="text-[13px] leading-[18px] font-medium text-ink-2">
      Mic tidak tersedia karena halaman ini dibuka lewat http://. Browser hanya
      mengizinkan mikrofon di alamat https:// (atau localhost). Tetap bisa main
      peran dengan mengetik.
    </span>
  ) : (
    <span className="text-[13px] leading-[18px] font-medium text-ink-2">
      Browser ini belum bisa merekam suara. Tidak apa-apa: kamu tetap bisa main
      peran dengan mengetik jawaban. Untuk bicara langsung, buka lewat Chrome
      atau Safari versi terbaru.
    </span>
  );
  const offline = !online && (
    <Card tone="dashed" pad="sm" className="flex-row items-center gap-3">
      <Jalak mood="sedih" />
      <span className="text-[14px] leading-[19px] font-semibold text-ink-2">
        Kamu sedang offline. Main peran butuh internet untuk bicara dengan AI.
      </span>
    </Card>
  );

  // Phone (mock HP): the mission card, the roles as rows, the phrases as
  // chips; the options in a sheet behind "Pengaturan".
  if (phone)
    return (
      <div className="flex flex-col gap-3.5">
        <div className="flex flex-col gap-2 rounded-[18px] bg-accent-tint p-4">
          <span className="text-[13px] font-extrabold text-ink-2">Misimu</span>
          <p className="m-0 text-lg leading-6 font-extrabold text-ink">
            {rp.missionId}
          </p>
          <MissionSteps steps={rp.steps} done={[]} />
          <span className="text-[13px] leading-[18px] text-ink-2">
            Langkah tercentang sendiri saat kamu melakukannya di percakapan.
            Selama sesi AI tidak mengoreksi; koreksi muncul di rangkuman akhir.
          </span>
        </div>
        <div className="flex flex-col">
          <MenuRow
            title="AI berperan sebagai"
            sub={rp.roleAi}
            trailing={null}
          />
          <MenuRow
            title="Kamu berperan sebagai"
            sub={rp.roleUser}
            trailing={null}
          />
        </div>
        {phrases.length > 0 && (
          <div className="flex flex-col gap-2">
            <SectionLabel>Frasa kunci · coba pakai</SectionLabel>
            <div className="flex flex-wrap gap-2">
              {phrases.map(([en]) => (
                <WordTile
                  key={en}
                  title={`Dengarkan "${en}"`}
                  className="min-h-10 rounded-full text-sm"
                  onClick={() => speak(en)}
                >
                  {en}
                </WordTile>
              ))}
            </div>
          </div>
        )}
        <MenuRow
          title="Pengaturan"
          sub={`${mode === "penuh" ? "Penuh · 12 giliran" : "Pendek · 6 giliran"} · teks AI ${showText ? "tampil" : "disembunyikan"} · ${KOKORO_SPEEDS.find(([v]) => v === speed)?.[1] ?? ""}`}
          onClick={() => setSettings(true)}
        />
        {offline}
        <ActionBar>
          <Button
            variant="green"
            size="lg"
            disabled={starting || quotaOut || !online}
            onClick={onStart}
          >
            {starting ? "Menyiapkan…" : "Mulai main peran"}
          </Button>
          <span
            className="self-center text-[13px] font-semibold text-ink-2"
            aria-live="polite"
          >
            {quotaOut
              ? "Jatah sesi hari ini sudah habis. Coba lagi besok, ya."
              : !usage
                ? "Memeriksa jatah sesi…"
                : usage.limit === null
                  ? "Jatah sesi hari ini: tanpa batas."
                  : `Sisa ${Math.max(0, usage.limit - usage.used)} dari ${usage.limit} sesi hari ini`}
          </span>
        </ActionBar>
        {settings && (
          <Sheet label="Pengaturan" onClose={() => setSettings(false)}>
            <div className="flex flex-col gap-[18px] pb-2">
              <div className="flex flex-col gap-2">
                <SectionLabel>Panjang sesi</SectionLabel>
                <div className="flex gap-2">
                  <Choice on={mode === "penuh"} onClick={() => onMode("penuh")}>
                    Penuh · 12 giliran
                  </Choice>
                  <Choice
                    on={mode === "pendek"}
                    onClick={() => onMode("pendek")}
                  >
                    Pendek · 6 giliran
                  </Choice>
                </div>
              </div>
              <SwitchRow
                title="Tampilkan teks ucapan AI"
                on={showText}
                onChange={onShowText}
              />
              <div className="flex flex-col gap-2">
                <SectionLabel>
                  Kecepatan suara AI (sama dengan Suara pengucap)
                </SectionLabel>
                <div className="grid grid-cols-2 gap-2">
                  {KOKORO_SPEEDS.map(([v, label]) => (
                    <Choice
                      key={v}
                      on={speed === v}
                      onClick={() => setSpeed(v)}
                    >
                      {label}
                    </Choice>
                  ))}
                </div>
              </div>
              {micNote}
            </div>
          </Sheet>
        )}
      </div>
    );

  return (
    <div className="flex flex-col gap-4">
      <Card tone="ink" pad="lg" className="gap-3">
        <SectionLabel tone="green">Misimu</SectionLabel>
        <p className="m-0 text-lg leading-6 font-bold text-ink">
          {rp.missionId}
        </p>
        <MissionSteps steps={rp.steps} done={[]} />
        <span className="text-[13px] leading-[18px] text-ink-2">
          Langkah tercentang sendiri saat kamu melakukannya di percakapan.
          Selama sesi AI tidak mengoreksi; koreksi muncul di rangkuman akhir.
          Jadi bicara saja, salah itu wajar.
        </span>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        <Card className="gap-1.5">
          <SectionLabel>AI berperan sebagai</SectionLabel>
          <span className="text-[15px] leading-[21px] font-semibold text-ink">
            {rp.roleAi}
          </span>
        </Card>
        <Card className="gap-1.5">
          <SectionLabel tone="green">Kamu berperan sebagai</SectionLabel>
          <span className="text-[15px] leading-[21px] font-semibold text-ink">
            {rp.roleUser}
          </span>
        </Card>
      </div>

      {phrases.length > 0 && (
        <Card className="gap-3">
          <SectionLabel tone="green">Frasa kunci · coba pakai</SectionLabel>
          <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
            {phrases.map(([en, id]) => (
              <li key={en} className="flex flex-wrap items-center gap-2.5">
                <WordTile title={`Dengarkan "${en}"`} onClick={() => speak(en)}>
                  {en}
                </WordTile>
                <span className="text-[14px] text-ink-2">{id}</span>
              </li>
            ))}
          </ul>
        </Card>
      )}

      <Card className="gap-3">
        <SectionLabel>Pengaturan</SectionLabel>
        <fieldset className="m-0 min-w-0 border-0 p-0">
          <legend className="mb-2 p-0 text-[13px] font-semibold text-ink-2">
            Panjang sesi
          </legend>
          <div className="flex flex-wrap gap-2">
            <Pill
              size="sm"
              on={mode === "penuh"}
              onClick={() => onMode("penuh")}
            >
              Penuh · 12 giliran
            </Pill>
            <Pill
              size="sm"
              on={mode === "pendek"}
              onClick={() => onMode("pendek")}
            >
              Latihan pendek · 6 giliran
            </Pill>
          </div>
        </fieldset>
        <div className="flex flex-wrap gap-2">
          <Pill
            size="sm"
            check
            on={showText}
            onClick={() => onShowText(!showText)}
          >
            Tampilkan teks ucapan AI
          </Pill>
        </div>
        <fieldset className="m-0 min-w-0 border-0 p-0">
          <legend className="mb-2 p-0 text-[13px] font-semibold text-ink-2">
            Kecepatan suara AI (sama dengan Pilih suara)
          </legend>
          <div className="flex flex-wrap gap-2">
            {KOKORO_SPEEDS.map(([v, label]) => (
              <Pill
                key={v}
                size="sm"
                on={speed === v}
                onClick={() => setSpeed(v)}
              >
                {label}
              </Pill>
            ))}
          </div>
        </fieldset>
        {micNote}
      </Card>

      {offline}

      <div className="flex flex-wrap items-center gap-3">
        <Button
          variant="green"
          size="lg"
          disabled={starting || quotaOut || !online}
          onClick={onStart}
        >
          {starting ? "Menyiapkan…" : "Mulai main peran"}
        </Button>
        <span
          className="text-[14px] font-semibold text-ink-2"
          aria-live="polite"
        >
          {quotaOut
            ? "Jatah sesi hari ini sudah habis. Coba lagi besok, ya."
            : quotaText(usage)}
        </span>
      </div>
    </div>
  );
};

export default RoleplaySetup;
