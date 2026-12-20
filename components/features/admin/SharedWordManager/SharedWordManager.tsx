"use client";

import React, { useState } from "react";

import Button from "@/components/ui/button";
import Card from "@/components/ui/card";
import FieldLabel from "@/components/ui/field-label";
import Input from "@/components/ui/input";
import Pill from "@/components/ui/pill";
import SectionLabel from "@/components/ui/section-label";
import { LEVEL_OPTIONS } from "@/const/access.constant";
import { useAdminSharedWords } from "@/lib/hooks/reading/useReading";
import type { LevelId } from "@/lib/types/session.types";
import type { SharedWord } from "@/lib/types/vocab.types";
import { confirmDialog } from "@/stores/useConfirmStore";

type Body = Pick<SharedWord, "meaningId" | "pron" | "v2" | "v3">;

const Row = ({
  w,
  onSave,
  onRemove,
  saving,
}: {
  w: SharedWord;
  onSave: (body: Body) => void;
  onRemove: () => void;
  saving: boolean;
}) => {
  const [edit, setEdit] = useState(false);
  const [meaningId, setMeaningId] = useState(w.meaningId);
  const [pron, setPron] = useState(w.pron);
  const [v2, setV2] = useState(w.v2);
  const [v3, setV3] = useState(w.v3);

  return (
    <li className="flex flex-col gap-2 border-b-2 border-line py-3 last:border-b-0">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <span className="text-[15px] font-semibold text-ink">
          {w.en}
          <span className="font-semibold text-ink"> = {w.meaningId}</span>
          {w.pron && (
            <span className="font-medium text-ink-2"> /{w.pron}/</span>
          )}
          {!!w.v2 && (
            <span className="font-medium text-ink-2">
              {" "}
              · {w.en} → {w.v2} → {w.v3}
            </span>
          )}
        </span>
        {!edit && (
          <span className="flex gap-2">
            <Button size="sm" variant="outline" onClick={() => setEdit(true)}>
              Ubah
            </Button>
            <Button size="sm" variant="outline" onClick={onRemove}>
              Hapus
            </Button>
          </span>
        )}
      </div>
      <span className="text-[13px] leading-[18px] text-ink-2">
        {[w.source, w.example && `“${w.example}”`].filter(Boolean).join(" · ")}
        {w.note ? " · ada penjelasan" : ""}
      </span>
      {edit && (
        <div className="grid gap-2 md:grid-cols-2">
          <FieldLabel label="Arti">
            <Input
              value={meaningId}
              onChange={(e) => setMeaningId(e.target.value)}
            />
          </FieldLabel>
          <FieldLabel label="Ucapan">
            <Input value={pron} onChange={(e) => setPron(e.target.value)} />
          </FieldLabel>
          <FieldLabel label="V2 (kosongkan bila bukan kata kerja)">
            <Input value={v2} onChange={(e) => setV2(e.target.value)} />
          </FieldLabel>
          <FieldLabel label="V3">
            <Input value={v3} onChange={(e) => setV3(e.target.value)} />
          </FieldLabel>
          <span className="flex gap-2 md:col-span-2">
            <Button
              size="sm"
              variant="green"
              disabled={saving || !meaningId.trim()}
              onClick={() => {
                const verb = !!v2.trim() && !!v3.trim();
                onSave({
                  meaningId,
                  pron,
                  v2: verb ? v2 : "",
                  v3: verb ? v3 : "",
                });
                setEdit(false);
              }}
            >
              Simpan
            </Button>
            <Button size="sm" variant="outline" onClick={() => setEdit(false)}>
              Batal
            </Button>
          </span>
        </div>
      )}
    </li>
  );
};

// Admin › Kelola › Bacaan › Kata bersama: words added from Bacaan for every
// learner of a level ("Dari bacaan" in Kosakata). Their explanation is
// edited under "Penjelasan kata". A removed word leaves Kosakata and Ulang.
const SharedWordManager = () => {
  const [level, setLevel] = useState<LevelId>("pre");
  const S = useAdminSharedWords(level);
  const list = S.words ?? [];

  const remove = async (w: SharedWord) => {
    const ok = await confirmDialog({
      title: `Hapus "${w.en}" dari Dari bacaan?`,
      message:
        "Kata ini hilang dari Kosakata dan Ulang semua pelajar level ini. Progres mereka untuk kata ini tidak dipakai lagi.",
      confirmLabel: "Hapus",
      tone: "danger",
    });
    if (ok) S.remove(w.id).catch(() => {});
  };

  return (
    <Card pad="lg" className="gap-4">
      <div className="flex flex-col gap-1">
        <SectionLabel tone="green">Kata bersama (Dari bacaan)</SectionLabel>
        <span className="text-sm leading-5 text-ink-2">
          Kata yang admin tambahkan dari Bacaan untuk semua pelajar satu level.
          Tidak dihitung ke target level maupun ujian. Penjelasannya diubah di
          bagian Penjelasan kata.
        </span>
      </div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Level">
        {LEVEL_OPTIONS.map((l) => (
          <Pill key={l.id} on={level === l.id} onClick={() => setLevel(l.id)}>
            {l.label}
          </Pill>
        ))}
      </div>
      {S.isLoading ? (
        <span className="text-[13px] font-semibold text-ink-2">Memuat…</span>
      ) : S.isError ? (
        <span className="text-sm font-semibold text-bad">
          Gagal memuat kata bersama.
        </span>
      ) : list.length === 0 ? (
        <span className="text-sm font-semibold text-ink-2">
          Belum ada kata bersama di level ini. Tambahkan dari popup kata di
          Bacaan.
        </span>
      ) : (
        <ul aria-label="Kata bersama tersimpan" className="flex flex-col">
          {list.map((w) => (
            <Row
              key={`${w.id}:${w.meaningId}:${w.v2}:${w.pron}`}
              w={w}
              saving={S.isSaving}
              onSave={(body) =>
                void S.update({ id: w.id, body }).catch(() => {})
              }
              onRemove={() => void remove(w)}
            />
          ))}
        </ul>
      )}
    </Card>
  );
};

export default SharedWordManager;
