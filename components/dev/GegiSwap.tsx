"use client";

import React, { useState } from "react";

import Gegi, { type GegiMood } from "@/components/brand/Gegi";
import Button from "@/components/ui/button";

const MOODS: GegiMood[] = [
  "biasa",
  "senang",
  "bangga",
  "sedih",
  "berpikir",
  "bicara",
  "menyimak",
  "belajar",
  "berhasil",
];

// Try Gegi's mood swap by hand: the same float and size as the orbit core.
// Development only (app/dev/gegi).
const GegiSwap = () => {
  const [mood, setMood] = useState<GegiMood>("biasa");
  return (
    <main className="mx-auto flex max-w-[560px] flex-col items-center gap-8 px-4 py-10">
      <h1 className="m-0 text-lg font-bold text-ink">Gegi ganti ekspresi</h1>
      <span className="relative block">
        <span className="block animate-[logo-float_3.4s_ease-in-out_infinite]">
          <Gegi mood={mood} size={100} />
        </span>
        <span
          aria-hidden
          className="absolute top-[calc(100%-2px)] right-[26%] left-[26%] h-2 animate-[logo-shadow_3.4s_ease-in-out_infinite] rounded-[50%] bg-[radial-gradient(closest-side,rgb(20_30_50/.26),transparent)]"
        />
      </span>
      <div className="flex flex-wrap justify-center gap-2">
        {MOODS.map((m) => (
          <Button
            key={m}
            variant={m === mood ? "accent" : "outline"}
            aria-pressed={m === mood}
            onClick={() => setMood(m)}
          >
            {m}
          </Button>
        ))}
      </div>
    </main>
  );
};

export default GegiSwap;
