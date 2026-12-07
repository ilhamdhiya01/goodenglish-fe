"use client";

import classNames from "classnames";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { LuChevronRight, LuEllipsis } from "react-icons/lu";

import Jalak from "@/components/brand/Jalak";
import { Tests } from "@/components/features/tests";
import WeekSidebar from "@/components/features/vocab/WeekSidebar/WeekSidebar";
import Button from "@/components/ui/button";
import Card from "@/components/ui/card";
import IconButton from "@/components/ui/icon-button";
import LineTabs from "@/components/ui/line-tabs";
import Menu from "@/components/ui/menu";
import PageHead from "@/components/ui/page-head";
import { type LangkahId, NAMA_HARI, RENCANA } from "@/const/rencana.config";
import { dayToDate } from "@/lib/helpers/streak.helper";
import { useMediaQuery } from "@/lib/hooks/useMediaQuery";
import { useShellData } from "@/lib/hooks/useShellData";
import type { StatusLangkah } from "@/lib/rencana/evaluasi";
import { laporAktivitas } from "@/lib/rencana/lapor";
import { useRencana } from "@/lib/rencana/useRencana";
import type { LevelId } from "@/lib/types/session.types";
import { useAccessStore } from "@/stores/useAccessStore";
import { confirmDialog } from "@/stores/useConfirmStore";
import { useLevelStore } from "@/stores/useLevelStore";
import { usePlanStore } from "@/stores/usePlanStore";

import AturSheet from "../AturSheet";
import CheckpointCard from "../CheckpointCard";
import InstallNudge from "../InstallNudge";
import PakaiKalimat from "../PakaiKalimat";
import PlanOrbit from "../PlanOrbit";
import PlanToday from "../PlanToday";
import SkyIcon, { type DayPart } from "../SkyIcon";

/** pagi … malam for the hour of the day. */
const dayPart = (h: number): DayPart =>
  h < 11 ? "pagi" : h < 15 ? "siang" : h < 18 ? "sore" : "malam";

/** "Selamat pagi" … "Selamat malam" for the hour of the day. */
export const greeting = (h: number) => `Selamat ${dayPart(h)}`;

// "Senin, 7 Des" for a day number (days are UTC midnights, see dayToDate).
const DAY_FMT = new Intl.DateTimeFormat("id-ID", {
  weekday: "long",
  day: "numeric",
  month: "short",
  timeZone: "UTC",
});

const goTo = (l: StatusLangkah, push: (href: string) => void) => {
  if (l.tautan.startsWith("#")) {
    document
      .getElementById(l.tautan.slice(1))
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }
  push(l.tautan);
};

// Rencana: today's steps (from the activity log, never from opening a
// page), the duration, streak, the weekly checkpoint (Saturday–Monday) and
// the end-of-level exam as a recommendation (the last two in the right
// panel on wider screens). Phones get their own top part
// (PlanToday, with the controls in AturSheet); the rest is shared.
const PlanPage = React.memo(() => {
  const router = useRouter();
  const { data, level } = useShellData();
  const { hari, checkpoint, streak, durasi, minggu, kunci, T } = useRencana();
  const setWeek = useLevelStore((s) => s.setWeek);
  const setDurasi = usePlanStore((s) => s.setDurasi);
  const setMinggu = usePlanStore((s) => s.setMinggu);
  const plan = data.plan;
  const row = plan[minggu.minggu - 1];
  const next = hari.berikutnya;
  const pakai = hari.langkah.find((l) => l.aksi === "pakai_kalimat");
  const pakaiSudah =
    pakai?.progres?.n ?? (pakai?.selesai ? RENCANA.kalimatHarian : 0);
  const [atur, setAtur] = useState(false);
  const phone = useMediaQuery("(width < 43.75rem)");
  const hour = new Date().getHours();
  const [view, setView] = useState<"hari" | "minggu" | "progres">("hari");
  // The step in front of the orbit (null = the next one). "/plan#pakai"
  // (the right panel's "Hari ini") turns it to the sentence step.
  const [stepId, setStepId] = useState<LangkahId | null>(() =>
    typeof window !== "undefined" && window.location.hash === "#pakai"
      ? "pakai"
      : null,
  );
  useEffect(() => {
    const onHash = () =>
      window.location.hash === "#pakai" && setStepId("pakai");
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  const hasProgress = useAccessStore(
    (s) => !!s.session?.menus.includes("progress"),
  );

  const restart = () =>
    void confirmDialog({
      title: "Mulai ulang minggu ini?",
      message:
        "Checkpoint minggu ini dihitung lagi dari hari ini. Streak dan riwayat tidak dihapus.",
      confirmLabel: "Mulai ulang",
    }).then((ok) => ok && setMinggu(kunci, { mulai: T, lulus: undefined }));
  const skip = (l: StatusLangkah) =>
    laporAktivitas("langkah_dilewati", { data: { langkah: l.id } });

  return (
    <section className="flex flex-col gap-5">
      <PlanToday
        label={[
          NAMA_HARI[hari.hari],
          `Minggu ${minggu.minggu}`,
          ...(row?.[2] ? [row[2]] : []),
        ].join(" · ")}
        title={row?.[1] ?? `Minggu ${minggu.minggu}`}
        hari={hari}
        durasi={durasi}
        streak={streak}
        onOpen={(l) => goTo(l, router.push)}
        onSkip={skip}
        onAtur={() => setAtur(true)}
        notice={<InstallNudge />}
      />
      {atur && (
        <AturSheet
          durasi={durasi}
          onDurasi={setDurasi}
          akhirPekan={hari.akhirPekan}
          minggu={minggu.minggu}
          plan={plan}
          onMinggu={setWeek}
          onRestart={restart}
          onClose={() => setAtur(false)}
        />
      )}
      {!phone && (
        <>
          <PageHead
            title={
              // The sky is taller than the line; the negative margin keeps
              // the head as high as on the other pages.
              <span className="-my-1.5 flex items-center gap-3">
                <SkyIcon part={dayPart(hour)} />
                {greeting(hour)}
              </span>
            }
            lead={[
              DAY_FMT.format(dayToDate(T)),
              `Minggu ${minggu.minggu}`,
              row?.[1],
              `${hari.jumlah} langkah, ${durasi} menit hari ini.`,
            ]
              .filter(Boolean)
              .join(" · ")}
            actions={
              <>
                {next && (
                  <Button
                    variant="cta"
                    data-guide="langkah-pertama"
                    // A step done on this page: turn the orbit to it.
                    onClick={() =>
                      next.tautan.startsWith("#")
                        ? setStepId(next.id)
                        : goTo(next, router.push)
                    }
                  >
                    {/* "Mulai" until a step is done, then "Lanjut". */}
                    {hari.selesai === 0 ? "Mulai" : "Lanjut"}: {next.judul}
                    <LuChevronRight
                      aria-hidden
                      size={18}
                      strokeWidth={2.5}
                      className="-mr-1"
                    />
                  </Button>
                )}
                <Menu
                  label="Menu rencana"
                  align="end"
                  button={(p) => (
                    <IconButton
                      aria-label="Menu rencana"
                      title="Menu rencana"
                      {...p}
                    >
                      <LuEllipsis aria-hidden size={18} />
                    </IconButton>
                  )}
                >
                  {/* Weeks are changed in the "Minggu ini" tab. */}
                  <Menu.Item onSelect={restart}>
                    Mulai ulang minggu ini
                  </Menu.Item>
                </Menu>
              </>
            }
          />

          {/* Hari ini / Minggu ini / Progres (its own page); the duration at
              the row's end (not on weekends). */}
          <LineTabs
            label="Bagian Rencana"
            value={view}
            onChange={(v) =>
              v === "progres" ? router.push("/progress") : setView(v)
            }
            items={[
              { id: "hari", label: "Hari ini" },
              { id: "minggu", label: "Minggu ini" },
              ...(hasProgress
                ? [{ id: "progres" as const, label: "Progres" }]
                : []),
            ]}
            aside={
              !hari.akhirPekan && (
                <span
                  role="group"
                  aria-label="Berapa lama hari ini?"
                  data-guide="durasi"
                  className="flex rounded-lg bg-sunken p-[3px]"
                >
                  {RENCANA.durasi.map((d) => (
                    <button
                      key={d}
                      type="button"
                      aria-label={`${d} menit`}
                      aria-pressed={durasi === d}
                      onClick={() => setDurasi(d)}
                      className={classNames(
                        "cursor-pointer rounded-md px-3 py-1 text-[12.5px] font-bold focus-ring transition-colors",
                        durasi === d
                          ? "bg-surface text-ink shadow-raised"
                          : "text-ink-2 hover:text-ink",
                      )}
                    >
                      {d} mnt
                    </button>
                  ))}
                </span>
              )
            }
          />

          {view === "minggu" && (
            <div className="flex flex-col gap-5">
              <div className="flex flex-col gap-1">
                <span className="text-[16px] font-bold text-ink">
                  Minggu {minggu.minggu} · {row?.[1]}
                </span>
                {row?.[2] && (
                  <span className="text-[13px] font-medium text-ink-2">
                    Fokus tense: <b className="text-ink">{row[2]}</b>
                    {row[3] && (
                      <>
                        {" "}
                        · Kata sambung: <b className="text-ink">{row[3]}</b>
                      </>
                    )}
                  </span>
                )}
              </div>
              <div className="flex flex-col gap-1.5">
                <span className="text-[10.5px] font-extrabold tracking-[0.06em] text-ink-3 uppercase">
                  Pindah minggu
                </span>
                <WeekSidebar data={data} bare others />
              </div>
            </div>
          )}

          {view === "hari" && (
            <>
              <InstallNudge className="max-w-[560px]" />

              {!next && (
                <Card tone="greenBg" className="flex-row items-center gap-4">
                  <Jalak mood="bangga" />
                  <span className="text-[15px] leading-[22px] font-semibold text-ink">
                    Selesai untuk hari ini. Sampai besok.
                  </span>
                </Card>
              )}

              <PlanOrbit
                hari={hari}
                current={stepId}
                onPick={setStepId}
                pakai={
                  pakai && (
                    <PakaiKalimat
                      inline
                      level={level as LevelId}
                      sudah={pakaiSudah}
                      T={T}
                    />
                  )
                }
                onOpen={(l) => goTo(l, router.push)}
                onSkip={skip}
              />
            </>
          )}
        </>
      )}

      <div className="grid items-start gap-5 @min-[56rem]:grid-cols-[minmax(0,1fr)_340px]">
        <div className="flex flex-col gap-4">
          {/* Stays after the step is done, so the results remain visible
              and more sentences can be checked. */}
          {phone && pakai && (
            <PakaiKalimat level={level as LevelId} sudah={pakaiSudah} T={T} />
          )}
        </div>

        {/* Wider screens: in the right panel (RightPanel › Hari ini). */}
        {phone && (
          <div className="flex flex-col gap-4">
            {checkpoint.tampil && (
              <CheckpointCard
                cp={checkpoint}
                minggu={minggu.minggu}
                adaBerikutnya={minggu.minggu < plan.length}
                onPindah={() => setWeek(minggu.minggu + 1)}
              />
            )}
            <Tests.ExamCard section />
          </div>
        )}
      </div>
    </section>
  );
});

PlanPage.displayName = "PlanPage";

export default PlanPage;
