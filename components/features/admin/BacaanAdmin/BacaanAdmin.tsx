"use client";

import React, { useState } from "react";

import LineTabs from "@/components/ui/line-tabs";
import type { LevelId } from "@/lib/types/session.types";

import LevelPicker from "../LevelPicker";
import ReadingManager from "../ReadingManager";
import SharedWordManager from "../SharedWordManager";
import WordMeaningManager from "../WordMeaningManager";
import WordNoteManager from "../WordNoteManager";

const BAGIAN = [
  { id: "teks", label: "Teks", Isi: ReadingManager },
  { id: "bersama", label: "Kata bersama", Isi: SharedWordManager },
  { id: "arti", label: "Arti kata", Isi: WordMeaningManager },
  { id: "penjelasan", label: "Penjelasan", Isi: WordNoteManager },
] as const;

// Admin › Kelola › Bacaan: one part at a time, all for the same level. A week
// of texts is long, so the word lists would be far below it.
const BacaanAdmin = () => {
  const [level, setLevel] = useState<LevelId>("pre");
  const [bagian, setBagian] = useState<(typeof BAGIAN)[number]["id"]>("teks");
  const { Isi } = BAGIAN.find((b) => b.id === bagian)!;
  return (
    <div className="flex flex-col gap-5">
      <LineTabs
        label="Bagian Bacaan"
        value={bagian}
        onChange={setBagian}
        items={BAGIAN}
      />
      <LevelPicker value={level} onChange={setLevel} />
      <Isi level={level} />
    </div>
  );
};

export default BacaanAdmin;
