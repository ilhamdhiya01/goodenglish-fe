"use client";

import classNames from "classnames";
import React, { useState } from "react";
import { LuArrowLeft, LuArrowRight } from "react-icons/lu";

import Gegi, { type GegiMood } from "@/components/brand/Gegi";
import Logo from "@/components/brand/Logo";
import { hasilTersimpan } from "@/components/features/tes-level/hasilTersimpan";
import { namaRentang } from "@/components/features/tes-level/mesin";
import PlacementFlow from "@/components/features/tests/PlacementFlow";
import Button from "@/components/ui/button";
import Lead from "@/components/ui/lead";
import PageHeading from "@/components/ui/page-heading";
import TextButton from "@/components/ui/text-button";
import { LEVELS, levelShort } from "@/const/levels.constant";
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

/** `subHp`: the phone's own line (shorter), or null for none there. */
const Judul = ({
  h,
  sub,
  subHp = sub,
}: {
  h: string;
  sub: string;
  subHp?: string | null;
}) => (
  <div className="flex flex-col gap-2">
    <PageHeading className="font-extrabold! tracking-[-0.015em]! max-md:text-[26px]! max-md:leading-8! md:text-[30px]! md:leading-[38px]!">
      {h}
    </PageHeading>
    <Lead
      className={classNames(
        "max-md:text-sm max-md:leading-5 md:text-[15px] md:leading-[23px]",
        !subHp && "max-md:hidden",
      )}
    >
      {subHp && subHp !== sub ? (
        <>
          <span className="max-md:hidden">{sub}</span>
          <span className="md:hidden">{subHp}</span>
        </>
      ) : (
        sub
      )}
    </Lead>
  </div>
);

// Gegi above each step, reacting to the pick (mock "Gegi · pembuka").
const TOPIK: Record<Tujuan, string> = {
  harian: "ngobrol, jalan-jalan, dan belanja",
  kerja: "meeting, email, dan presentasi",
  "luar-negeri": "kantor, tempat tinggal, dan urusan harian",
};
const Sapa = ({
  mood,
  children,
}: {
  mood: GegiMood;
  children: React.ReactNode;
}) => (
  <div className="flex items-end gap-2.5">
    <Gegi mood={mood} size={96} className="md:size-[116px]" />
    <p
      aria-live="polite"
      className="m-0 mb-4 max-w-[460px] rounded-[14px_14px_14px_4px] border border-line bg-surface px-4 py-3 text-[15px] leading-[22px] text-ink"
    >
      {children}
    </p>
  </div>
);

// Header, body and footer share the mock's 720px column; the header and
// footer lines run the full width.
const KOLOM = "mx-auto w-full max-w-[784px] px-5 md:px-8";

// First run, after the token: goal → level (brand new = Pemula, own pick, or
// the placement test) → daily time. Each step can be skipped; what was already picked is kept,
// a skipped goal means Sehari-hari.
const Pembuka = ({ onClose }: { onClose: () => void }) => {
  const levels = useAccessStore((s) => s.session?.levels) ?? [];
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [tujuan, setTujuan] = useState<Tujuan | null>(null);
  // Level bawah dari tes level publik di browser ini, kalau dibuka tokennya.
  const [saran] = useState(() => {
    const hasil = hasilTersimpan();
    if (!hasil?.jelas) return null;
    const id = LEVELS[hasil.bawah]?.[0] as LevelId;
    return levels.includes(id) ? { id, rentang: namaRentang(hasil) } : null;
  });
  const [mode, setMode] = useState<"baru" | "tahu" | "tes" | null>(
    saran && "tahu",
  );
  const [level, setLevel] = useState<LevelId | null>(saran?.id ?? null);
  const [durasi, setDurasi] = useState<Durasi>(25);
  const [testing, setTesting] = useState(false);

  const selesai = (denganDurasi: boolean) => {
    usePlanStore.getState().setTujuan(tujuan ?? TUJUAN_BAWAAN);
    const exam = useExamStore.getState();
    const now = new Date().toISOString();
    const pilih = mode === "baru" ? "beginner" : mode === "tahu" ? level : null;
    if (pilih) {
      const lv = useLevelStore.getState();
      lv.setLevel(pilih);
      lv.setWeek(1);
      exam.setBase(pilih);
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
      // Same frame as the test from the account menu (TestHost).
      <div className="mx-auto flex w-full max-w-[720px] flex-col gap-5 px-5 pt-[18px] pb-[calc(32px+env(safe-area-inset-bottom))] max-md:min-h-full max-md:gap-4 md:px-8 md:pt-12">
        <PlacementFlow
          onClose={() => setTesting(false)}
          onDone={() => {
            setTesting(false);
            setMode(null);
            setStep(3);
          }}
        />
      </div>
    );

  const lanjut =
    step === 1
      ? { label: "Lanjut", ok: !!tujuan, go: () => setStep(2) }
      : step === 2
        ? mode === "tes"
          ? { label: "Mulai tes", ok: true, go: () => setTesting(true) }
          : {
              label: "Lanjut",
              ok: mode === "baru" || (mode === "tahu" && !!level),
              go: () => setStep(3),
            }
        : { label: "Mulai belajar", ok: true, go: () => selesai(true) };

  return (
    <div className="flex min-h-full flex-col">
      <div className="md:border-b md:border-line">
        <div
          className={classNames(
            KOLOM,
            "flex gap-3.5 pt-[18px] max-md:flex-col md:items-center md:justify-between md:py-[22px]",
          )}
        >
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
      </div>

      <div
        className={classNames(
          KOLOM,
          "flex flex-col gap-[18px] pt-[22px] pb-4 md:gap-[22px] md:pt-11 md:pb-6",
        )}
      >
        {step === 1 && (
          <>
            {tujuan ? (
              <Sapa mood="senang">
                Siap! Materinya kubuat seputar <b>{TOPIK[tujuan]}</b>.
              </Sapa>
            ) : (
              <Sapa mood="bicara">
                Hai, aku <b>Gegi</b>! Aku yang nemenin kamu belajar. Kenalan
                dulu, ya.
              </Sapa>
            )}
            <Judul
              h="Bahasa Inggris ini mau kamu pakai untuk apa?"
              sub="Pilih satu tujuan utama. Materi tiap minggu akan mengikuti pilihanmu."
              subHp="Materi tiap minggu mengikuti tujuanmu. Bisa diganti di Pengaturan."
            />
            <TujuanPilihan value={tujuan} onChange={setTujuan} />
            <p className="text-[13px] leading-[19px] text-ink-3 max-md:hidden">
              Kosakata, bacaan, menyimak, dan skenario disusun mengikuti
              tujuanmu. Tujuan bisa diganti kapan saja di Pengaturan.
            </p>
          </>
        )}

        {step === 2 && (
          <>
            {mode === "baru" ? (
              <Sapa mood="senang">
                Oke, kita mulai dari dasar. Pelan-pelan, pasti bisa.
              </Sapa>
            ) : mode === "tahu" && saran && saran.id === level ? (
              <Sapa mood="senang">
                Hasil tes levelmu <b>{saran.rentang}</b>, jadi{" "}
                {levelShort(level)} sudah kupilihkan. Kalau kurang pas, ganti
                saja.
              </Sapa>
            ) : mode === "tahu" ? (
              <Sapa mood="senang">Sip, pilih levelmu di bawah.</Sapa>
            ) : mode === "tes" ? (
              <Sapa mood="belajar">
                Nggak apa-apa! Tes singkat <b>±3 menit per level</b>, nanti aku
                yang carikan level yang pas.
              </Sapa>
            ) : (
              <Sapa mood="bicara">Sekarang, kamu mulai dari level mana?</Sapa>
            )}
            <Judul
              h="Mulai dari level mana?"
              sub="Supaya kamu mulai di level dan minggu yang pas."
              subHp={null}
            />
            <div className="flex flex-col gap-2.5">
              {/* A beginner can't name a level, and the test would only fail
                them: one tap to Pemula week 1 instead. */}
              {levels.includes("beginner") && (
                <Pilihan
                  on={mode === "baru"}
                  onClick={() => setMode("baru")}
                  title="Baru banget mulai"
                  desc="Mulai dari A1 · Beginner minggu 1: kata dasar dan kalimat paling sederhana. Tanpa tes."
                  descHp="Mulai dari A1 minggu 1. Tanpa tes."
                  gambar="baru"
                />
              )}
              <Pilihan
                on={mode === "tahu"}
                onClick={() => setMode("tahu")}
                title="Aku sudah tahu levelku"
                desc="Pilih sendiri levelmu dari yang tersedia."
                gambar="tahu"
              >
                {mode === "tahu" && (
                  <div className="flex flex-col gap-2">
                    <div
                      role="group"
                      aria-label="Level"
                      className="grid gap-2 md:grid-cols-2"
                    >
                      {LEVELS.filter(([id]) =>
                        levels.includes(id as LevelId),
                      ).map(([id, name, desc]) => (
                        <button
                          key={id}
                          type="button"
                          aria-pressed={level === id}
                          onClick={() => setLevel(id as LevelId)}
                          className={classNames(
                            "flex cursor-pointer items-center gap-2.5 rounded-[8px] border-2 bg-surface px-[11px] py-2.5 text-left text-ink focus-ring",
                            level === id
                              ? "border-accent"
                              : "border-line hover:bg-sunken flat:border flat:px-3 flat:py-[11px]",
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
                            <span className="text-sm leading-[18px] font-bold text-ink">
                              {name}
                            </span>
                            <span className="text-[13px] leading-4 text-ink-2 max-md:hidden">
                              {desc.split(". ")[0]}.
                            </span>
                          </span>
                        </button>
                      ))}
                    </div>
                    <p className="text-xs text-ink-3">
                      Level yang tidak dibuka untuk tokenmu tidak muncul di
                      sini.
                    </p>
                  </div>
                )}
              </Pilihan>
              <Pilihan
                on={mode === "tes"}
                onClick={() => setMode("tes")}
                title="Aku nggak yakin"
                desc="Ikut tes penempatan singkat: 10 soal per level (kosakata, grammar, menyimak), ±3 menit per level. Siapkan suara."
                descHp="Tes penempatan singkat, ±3 menit per level. Siapkan suara."
                gambar="tes"
              />
            </div>
          </>
        )}

        {step === 3 && (
          <>
            <Sapa mood={durasi === 15 ? "senang" : "bangga"}>
              <b>{durasi} menit</b> pas buat mulai. Nanti bisa kamu ubah di
              Rencana.
            </Sapa>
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
                  gambar={`d${d}`}
                />
              ))}
            </div>
            <p className="text-[13px] leading-[19px] text-ink-3">
              Ini durasi Rencana harianmu. Bisa diubah kapan saja di halaman
              Rencana.
            </p>
          </>
        )}
      </div>

      {/* Phone: stays at the foot of the screen while the step scrolls. */}
      <div className="mt-auto border-t-2 border-line bg-paper max-md:sticky max-md:bottom-0 flat:border-t">
        <div
          className={classNames(
            KOLOM,
            "flex items-center gap-7 pt-[18px] pb-7 max-md:flex-col-reverse max-md:items-stretch max-md:gap-3.5 max-md:pt-3.5 max-md:pb-[max(16px,env(safe-area-inset-bottom))]",
          )}
        >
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
              <span className="md:hidden" />
            )}
            <span className="flex flex-col gap-0.5 max-md:items-end md:items-start">
              <TextButton onClick={() => selesai(false)}>
                Lewati sisanya
              </TextButton>
              <span className="text-xs text-ink-3 max-md:hidden">
                Pilihan yang sudah kamu buat tetap disimpan.
              </span>
            </span>
          </div>
          {/* The mock's accent, also on wide Terang (where "green" is ink). */}
          <Button
            variant="cta"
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
    </div>
  );
};

export default Pembuka;
