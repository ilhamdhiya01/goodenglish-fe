"use client";

import classNames from "classnames";
import React, { useState } from "react";
import { LuArrowLeft, LuArrowRight, LuClock } from "react-icons/lu";

import Logo from "@/components/brand/Logo";
import PlacementFlow from "@/components/features/tests/PlacementFlow";
import Button from "@/components/ui/button";
import Lead from "@/components/ui/lead";
import PageHeading from "@/components/ui/page-heading";
import TextButton from "@/components/ui/text-button";
import { LEVELS } from "@/const/levels.constant";
import { type Tujuan, TUJUAN_BAWAAN } from "@/const/tujuan.constant";
import type { LevelId } from "@/lib/types/session.types";
import { useAccessStore } from "@/stores/useAccessStore";
import { useExamStore } from "@/stores/useExamStore";
import { useLevelStore } from "@/stores/useLevelStore";
import { usePlanStore } from "@/stores/usePlanStore";

import Pilihan from "../Pilihan";
import TujuanPilihan from "../TujuanPilihan";

const LABEL = ["Tujuan", "Level", "Target harian"] as const;
const DURASI = [
  [
    15,
    "15 menit",
    "Ulang, kata baru, menyimak atau membaca, dan memakai kata.",
  ],
  [
    25,
    "25 menit · disarankan",
    "Ditambah latihan grammar (Bentuk) dan Lancar.",
  ],
  [40, "40 menit", "Semua langkah, termasuk Main peran dan latihan tambahan."],
] as const;
type Durasi = (typeof DURASI)[number][0];

const Judul = ({ h, sub }: { h: string; sub?: string }) => (
  <div className="flex flex-col gap-2">
    <PageHeading className="max-md:text-[26px] max-md:leading-8 max-md:font-extrabold">
      {h}
    </PageHeading>
    {sub && <Lead className="max-md:text-sm max-md:leading-5">{sub}</Lead>}
  </div>
);

// First run, after the token: goal → level (own pick or the placement test)
// → daily time. Each step can be skipped; what was already picked is kept,
// a skipped goal means Sehari-hari.
const Pembuka = ({ onClose }: { onClose: () => void }) => {
  const levels = useAccessStore((s) => s.session?.levels) ?? [];
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [tujuan, setTujuan] = useState<Tujuan | null>(null);
  const [mode, setMode] = useState<"tahu" | "tes" | null>(null);
  const [level, setLevel] = useState<LevelId | null>(null);
  const [durasi, setDurasi] = useState<Durasi>(25);
  const [testing, setTesting] = useState(false);

  const selesai = (denganDurasi: boolean) => {
    usePlanStore.getState().setTujuan(tujuan ?? TUJUAN_BAWAAN);
    const exam = useExamStore.getState();
    const now = new Date().toISOString();
    if (mode === "tahu" && level) {
      const lv = useLevelStore.getState();
      lv.setLevel(level);
      lv.setWeek(1);
      exam.setBase(level);
      if (!exam.placement) exam.setPlacement({ status: "skipped", date: now });
    } else if (!exam.placement) {
      exam.setPlacement({ status: "skipped", date: now });
      exam.setBase(useLevelStore.getState().level as LevelId);
    }
    if (denganDurasi) usePlanStore.getState().setDurasi(durasi);
    onClose();
  };

  if (testing)
    return (
      <PlacementFlow
        onClose={() => setTesting(false)}
        onDone={() => {
          setTesting(false);
          setMode(null);
          setStep(3);
        }}
      />
    );

  const lanjut =
    step === 1
      ? { label: "Lanjut", ok: !!tujuan, go: () => setStep(2) }
      : step === 2
        ? mode === "tes"
          ? { label: "Mulai tes", ok: true, go: () => setTesting(true) }
          : {
              label: "Lanjut",
              ok: mode === "tahu" && !!level,
              go: () => setStep(3),
            }
        : { label: "Mulai belajar", ok: true, go: () => selesai(true) };

  return (
    <div className="flex flex-col gap-6 max-md:-mb-[calc(32px+env(safe-area-inset-bottom))] max-md:flex-1 max-md:gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3.5">
        <Logo size="sm" />
        <div className="flex items-center gap-2.5">
          <span aria-hidden className="flex gap-1">
            {[1, 2, 3].map((i) => (
              <span
                key={i}
                className={classNames(
                  "h-1 w-7 rounded-full",
                  i <= step ? "bg-ink" : "bg-line",
                )}
              />
            ))}
          </span>
          <span className="text-[13px] font-semibold text-ink-2 max-md:text-xs">
            {step} / 3 · {LABEL[step - 1]}
          </span>
        </div>
      </div>

      {step === 1 && (
        <>
          <Judul
            h="Bahasa Inggris ini mau kamu pakai untuk apa?"
            sub="Pilih satu tujuan utama. Materi tiap minggu mengikuti pilihanmu. Bisa diganti di Pengaturan."
          />
          <TujuanPilihan value={tujuan} onChange={setTujuan} />
        </>
      )}

      {step === 2 && (
        <>
          <Judul
            h="Mulai dari level mana?"
            sub="Supaya kamu mulai di level dan minggu yang pas."
          />
          <div className="flex flex-col gap-2.5">
            <Pilihan
              on={mode === "tahu"}
              onClick={() => setMode("tahu")}
              title="Aku sudah tahu levelku"
              desc="Pilih sendiri levelmu dari yang tersedia."
            />
            {mode === "tahu" && (
              <div className="flex flex-col gap-2 pl-1">
                <div
                  role="group"
                  aria-label="Level"
                  className="grid gap-2 md:grid-cols-2"
                >
                  {LEVELS.filter(([id]) => levels.includes(id as LevelId)).map(
                    ([id, name, desc]) => (
                      <button
                        key={id}
                        type="button"
                        aria-pressed={level === id}
                        onClick={() => setLevel(id as LevelId)}
                        className={classNames(
                          "flex cursor-pointer items-center gap-2.5 rounded-md border-2 bg-surface px-3 py-2.5 text-left focus-ring flat:border",
                          level === id
                            ? "border-accent"
                            : "border-line hover:bg-sunken",
                        )}
                      >
                        <span
                          aria-hidden
                          className={classNames(
                            "size-4 shrink-0 rounded-full",
                            level === id
                              ? "border-[5px] border-accent"
                              : "border-2 border-control",
                          )}
                        />
                        <span className="flex flex-col gap-px">
                          <span className="text-sm font-bold text-ink">
                            {name}
                          </span>
                          <span className="text-[13px] text-ink-2 max-md:hidden">
                            {desc.split(". ")[0]}.
                          </span>
                        </span>
                      </button>
                    ),
                  )}
                </div>
                <p className="text-xs text-ink-3">
                  Level yang tidak dibuka untuk tokenmu tidak muncul di sini.
                </p>
              </div>
            )}
            <Pilihan
              on={mode === "tes"}
              onClick={() => setMode("tes")}
              title="Aku nggak yakin"
              desc="Ikut tes penempatan singkat: 10 soal per level (kosakata, grammar, menyimak), ±3 menit per level. Siapkan suara."
            />
          </div>
        </>
      )}

      {step === 3 && (
        <>
          <Judul
            h="Berapa lama mau belajar tiap hari?"
            sub="Rencana harian menyusun langkah sesuai waktumu."
          />
          <div
            role="group"
            aria-label="Durasi"
            className="flex flex-col gap-2.5"
          >
            {DURASI.map(([d, title, desc]) => (
              <Pilihan
                key={d}
                on={durasi === d}
                onClick={() => setDurasi(d)}
                title={title}
                desc={desc}
                icon={<LuClock size={20} />}
              />
            ))}
          </div>
          <p className="text-[13px] leading-[19px] text-ink-3">
            Ini durasi Rencana harianmu. Bisa diubah kapan saja di halaman
            Rencana.
          </p>
        </>
      )}

      {/* Phone: stays at the foot of the screen while the step scrolls. */}
      <div className="mt-auto flex items-center gap-7 border-t-2 border-line pt-5 max-md:sticky max-md:bottom-0 max-md:-mx-5 max-md:flex-col-reverse max-md:items-stretch max-md:gap-3.5 max-md:bg-paper max-md:px-5 max-md:pt-3.5 max-md:pb-[max(16px,env(safe-area-inset-bottom))] flat:border-t">
        <div className="flex items-center justify-between gap-7 max-md:w-full">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => setStep((s) => (s - 1) as 1 | 2)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-sm text-sm font-bold text-ink focus-ring"
            >
              <LuArrowLeft size={16} strokeWidth={2.5} aria-hidden />
              Sebelumnya
            </button>
          ) : (
            <span className="max-md:hidden" />
          )}
          <span className="flex flex-col gap-0.5 max-md:items-end">
            <TextButton onClick={() => selesai(false)}>
              Lewati sisanya
            </TextButton>
            <span className="text-xs text-ink-3 max-md:hidden">
              Pilihan yang sudah kamu buat tetap disimpan.
            </span>
          </span>
        </div>
        <Button
          variant="green"
          size="lg"
          className="md:ml-auto"
          disabled={!lanjut.ok}
          onClick={lanjut.go}
        >
          {lanjut.label}{" "}
          <LuArrowRight size={16} strokeWidth={2.5} aria-hidden />
        </Button>
      </div>
    </div>
  );
};

export default Pembuka;
