"use client";

import classNames from "classnames";
import React from "react";

import Pill from "@/components/ui/pill";
import PlayPulse from "@/components/ui/play-pulse";
import { speak } from "@/lib/helpers/speech.helper";
import { useSpeaking } from "@/lib/hooks/useSpeaking";
import { loadKokoro } from "@/lib/tts/kokoro";
import { KOKORO_SPEEDS } from "@/lib/tts/kokoro.types";
import { useTtsStore } from "@/stores/useTtsStore";

const SAMPLE = "Hello! I usually take the bus to the office.";

// A weak phone doesn't download the model by itself (TtsBootstrap): playing
// the sample here starts it, while the browser voice reads the sample.
const playSample = () => {
  void loadKokoro().catch(() => {});
  speak(SAMPLE);
};

// Phone Suara screen: the sample, playing visibly.
const VoicePhone = () => {
  const speed = useTtsStore((s) => s.speed);
  const playing = useSpeaking(SAMPLE);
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
          Kecepatan {pace?.toLowerCase()}
        </span>
      </div>
    </div>
  );
};

// Body of the "Kecepatan suara" dialog: the speed of the voice.
export const VoiceFields = () => {
  const speed = useTtsStore((s) => s.speed);
  const setSpeed = useTtsStore((s) => s.setSpeed);

  return (
    <>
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

      <span className="text-[14px] leading-[19px] text-ink-2 max-md:hidden">
        Memilih kecepatan akan memutar contoh.
      </span>
    </>
  );
};
