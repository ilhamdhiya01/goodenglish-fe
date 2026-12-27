import classNames from "classnames";
import React, { useCallback, useEffect, useRef, useState } from "react";

import Button from "@/components/ui/button";
import { FIELD_CLASS } from "@/components/ui/input/Input";
import Sheet from "@/components/ui/sheet";
import { PANJANG_CATATAN } from "@/lib/simulasi/sorotan";

import { usePapanKetik } from "./hooks";
import { TOMBOL } from "./LayarUjian";
import { gayaTanya } from "./tanya";

interface CatatanIeltsProps {
  /** Teks yang diberi catatan. */
  kutipan: string;
  awal: string;
  onSimpan: (catatan: string) => void;
  onTutup: () => void;
}

/** Menulis catatan untuk satu sorotan. */
const CatatanIelts = ({
  kutipan,
  awal,
  onSimpan,
  onTutup,
}: CatatanIeltsProps) => {
  const [isi, setIsi] = useState(awal);
  const kolom = useRef<HTMLTextAreaElement>(null);
  // Lembarnya menempel di bawah layar, jadi harus naik di atas papan ketik.
  const papan = usePapanKetik(true);
  // Sheet memasang lagi penutupnya kalau fungsinya berganti, dan fokusnya ikut
  // pindah.
  const tutupKini = useRef(onTutup);
  useEffect(() => {
    tutupKini.current = onTutup;
  });
  const tutup = useCallback(() => tutupKini.current(), []);
  useEffect(() => kolom.current?.focus(), []);

  return (
    <Sheet
      label="Note"
      closeLabel="Close"
      onClose={tutup}
      unsaved={
        isi === awal
          ? null
          : gayaTanya({
              title: "Buang catatan?",
              message: "Yang baru kamu ketik belum disimpan.",
              confirmLabel: "Buang",
              cancelLabel: "Lanjut menulis",
              tone: "danger",
            })
      }
    >
      <form
        lang="en"
        onSubmit={(e) => {
          e.preventDefault();
          onSimpan(isi);
        }}
        style={{
          paddingBottom: papan
            ? window.innerHeight - papan.tinggi - papan.atas
            : undefined,
        }}
        className="flex flex-col gap-3"
      >
        <p className="m-0 line-clamp-2 text-sm leading-5 text-ink-2">
          “{kutipan}”
        </p>
        <textarea
          ref={kolom}
          aria-label="Your note"
          value={isi}
          rows={3}
          maxLength={PANJANG_CATATAN}
          onChange={(e) => setIsi(e.target.value)}
          className={classNames(FIELD_CLASS, "shrink-0 resize-none")}
        />
        <Button
          type="submit"
          variant="accent"
          className={classNames(TOMBOL, "shrink-0")}
        >
          Save note
        </Button>
      </form>
    </Sheet>
  );
};

export default CatatanIelts;
