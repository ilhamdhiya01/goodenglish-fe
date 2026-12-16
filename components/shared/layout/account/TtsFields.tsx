"use client";

import classNames from "classnames";
import React from "react";
import { LuCheck, LuDownload } from "react-icons/lu";

import FieldLabel from "@/components/ui/field-label";
import Pill from "@/components/ui/pill";
import PlayPulse from "@/components/ui/play-pulse";
import Select from "@/components/ui/select";
import { speak } from "@/lib/helpers/speech.helper";
import { useSpeaking } from "@/lib/hooks/useSpeaking";
import { loadKokoro } from "@/lib/tts/kokoro";
import { KOKORO_SPEEDS, KOKORO_VOICES } from "@/lib/tts/kokoro.types";
import { useTtsStore } from "@/stores/useTtsStore";

const SAMPLE = "Hello! I usually take the bus to the office.";

const NOTE = "text-[13px] leading-[18px] text-ink-2";

// A weak phone doesn't download the model by itself (TtsBootstrap): playing
// the sample here starts it, while the browser voice reads the sample.
const playSample = () => {
  void loadKokoro().catch(() => {});
  speak(SAMPLE);
};

// Phone Suara screen: the sample, playing visibly, and one line of status.
const VoicePhone = () => {
  const voice = useTtsStore((s) => s.voice);
  const speed = useTtsStore((s) => s.speed);
  const status = useTtsStore((s) => s.status);
  const progress = useTtsStore((s) => s.progress);
  const playing = useSpeaking(SAMPLE);
  const name = KOKORO_VOICES.find(([id]) => id === voice)?.[1];
  const pace = KOKORO_SPEEDS.find(([v]) => v === speed)?.[1];

  return (
    <div className="flex flex-col gap-4 md:hidden">
      <div
        className={classNames(
          "flex flex-col items-center gap-1.5 rounded-xl px-4 text-center",
          playing ? "bg-accent-tint pt-2 pb-[18px]" : "bg-sunken py-5",
        )}
      >
        <PlayPulse
          playing={playing}
          label={playing ? "Putar contoh lagi" : "Putar contoh"}
          onClick={() => playSample()}
          idleSize={64}
        />
        {playing && (
          <span className="text-[13px] font-extrabold text-accent-edge">
            Sedang memutar contoh
          </span>
        )}
        <span
          className={classNames(
            "text-lg leading-[26px] font-extrabold",
            playing ? "text-ink" : "text-ink-2",
          )}
        >
          {SAMPLE}
        </span>
        <span className="text-[13px] font-semibold text-ink-2">
          {name} · kecepatan {pace?.toLowerCase()}
        </span>
      </div>
      {status === "ready" && (
        <p className={classNames("m-0 flex gap-2", NOTE)}>
          <LuCheck aria-hidden size={18} className="shrink-0 text-ok" />
          <span>
            <b className="text-ok">Siap dipakai.</b> Suara dibuat langsung di
            HP-mu. Diunduh sekali (± 90 MB), lalu tersimpan.
          </span>
        </p>
      )}
      {status === "loading" && (
        <p className={classNames("m-0 flex gap-2", NOTE)}>
          <LuDownload aria-hidden size={18} className="shrink-0" />
          <span>
            <b className="text-ink">Suara masih diunduh · {progress}%.</b>{" "}
            Contoh bisa diputar setelah selesai.
          </span>
        </p>
      )}
      {status === "error" && (
        <p className="m-0 flex items-center justify-between gap-3">
          <span className={NOTE}>
            <b className="text-bad">Suara gagal dimuat.</b> Periksa koneksi
            internetmu.
          </span>
          <button
            type="button"
            onClick={() => void loadKokoro().catch(() => {})}
            className="min-h-11 shrink-0 cursor-pointer text-sm font-extrabold text-link underline focus-ring"
          >
            Coba lagi
          </button>
        </p>
      )}
    </div>
  );
};

// Body of the "Suara pengucap" dialog: the Kokoro voice, its speed and status.
export const VoiceFields = () => {
  const voice = useTtsStore((s) => s.voice);
  const setVoice = useTtsStore((s) => s.setVoice);
  const speed = useTtsStore((s) => s.speed);
  const setSpeed = useTtsStore((s) => s.setSpeed);
  const status = useTtsStore((s) => s.status);
  const device = useTtsStore((s) => s.device);

  return (
    <>
      <FieldLabel label="Suara">
        <Select
          value={voice}
          onChange={(e) => {
            setVoice(e.target.value);
            playSample();
          }}
        >
          {KOKORO_VOICES.map(([id, label]) => (
            <option key={id} value={id}>
              {label}
            </option>
          ))}
        </Select>
      </FieldLabel>

      <div className="flex flex-col gap-1.5">
        <span id="tts-speed" className="text-[13px] font-semibold text-ink-2">
          Kecepatan bicara
        </span>
        <div
          role="group"
          aria-labelledby="tts-speed"
          className="flex flex-wrap gap-2 max-md:grid max-md:grid-cols-2"
        >
          {KOKORO_SPEEDS.map(([v, label]) => (
            <Pill
              key={v}
              size="sm"
              on={speed === v}
              className="max-md:min-h-12 max-md:justify-center max-md:rounded-md max-md:text-[15px]"
              onClick={() => {
                setSpeed(v);
                playSample();
              }}
            >
              {label}
            </Pill>
          ))}
        </div>
      </div>

      <VoicePhone />

      {status === "loading" && (
        <span className="text-[14px] font-semibold text-ink-2 max-md:hidden">
          Suara AI sedang disiapkan…
        </span>
      )}
      {status === "ready" && (
        <span className="text-[14px] font-semibold text-ok max-md:hidden">
          ✓ Siap · dibuat di perangkat ini (
          {device === "webgpu" ? "GPU" : "CPU"})
        </span>
      )}
      {status === "error" && (
        <span className="text-[14px] font-semibold text-bad max-md:hidden">
          Suara gagal dimuat. Periksa koneksi, lalu putar contoh lagi.
        </span>
      )}

      <span className="text-[14px] leading-[19px] text-ink-2 max-md:hidden">
        Suara AI yang mirip manusia, dibuat langsung di perangkatmu. Diunduh
        sekali (±90 MB) lalu tersimpan di browser. Memilih suara atau kecepatan
        akan memutar contoh.
      </span>
    </>
  );
};
