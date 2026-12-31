"use client";

import classNames from "classnames";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { LuChevronDown, LuChevronRight, LuEllipsis } from "react-icons/lu";

import WeekSidebar from "@/components/features/vocab/WeekSidebar/WeekSidebar";
import { TodayChecks } from "@/components/shared/layout/right-panel/TodayPane";
import Button from "@/components/ui/button";
import IconButton from "@/components/ui/icon-button";
import LineTabs from "@/components/ui/line-tabs";
import Menu from "@/components/ui/menu";
import PageHead from "@/components/ui/page-head";
import { type LangkahId, RENCANA } from "@/const/rencana.config";
import { dayPart } from "@/lib/helpers/date.helper";
import { dayToDate } from "@/lib/helpers/streak.helper";
import { useKabar } from "@/lib/hooks/useKabar";
import { useMediaQuery } from "@/lib/hooks/useMediaQuery";
import { useShellData } from "@/lib/hooks/useShellData";
import type { StatusLangkah } from "@/lib/rencana/evaluasi";
import { laporAktivitas } from "@/lib/rencana/lapor";
import { useRencana } from "@/lib/rencana/useRencana";
import type { LevelId } from "@/lib/types/session.types";
import { useAccessStore } from "@/stores/useAccessStore";
import { confirmDialog } from "@/stores/useConfirmStore";
import { usePlanStore } from "@/stores/usePlanStore";

import InstallNudge, { useInstallNudge } from "../InstallNudge";
import KabarBalon from "../KabarBalon";
import PakaiKalimat from "../PakaiKalimat";
import PengingatNudge, { usePengingatNudge } from "../PengingatNudge";
import PlanOrbit from "../PlanOrbit";
import Sapaan, { HariBeres, useSapaan } from "../Sapaan";
import SkyIcon from "../SkyIcon";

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
// page), the duration, streak, the weekly checkpoint and
// the end-of-level exam as a recommendation (the last two in the right
// panel on wider screens). One layout on every screen; phones put the main
// button under the head, and the duration in a chip by today's progress.
const PlanPage = React.memo(() => {
  const router = useRouter();
  const { data, level } = useShellData();
  const { hari, streak, durasi, minggu, kunci, T, dimuat } = useRencana();
  const setDurasi = usePlanStore((s) => s.setDurasi);
  const setMinggu = usePlanStore((s) => s.setMinggu);
  // The AI is checking today's sentences: the orbit's Gegi thinks.
  const [pikir, setPikir] = useState(false);
  const {
    sapa,
    close: tutupSapa,
    ditutup,
  } = useSapaan({
    T,
    dimuat,
    selesai: hari.selesai,
    jumlah: hari.jumlah,
    berikutnya: hari.berikutnya?.judul ?? null,
  });
  // One bubble above the orbit: Gegi's greeting wins over the install offer,
  // and the reminder offer (which keeps the greeting's line) over both.
  const nudge = useInstallNudge();
  const plan = data.plan;
  const row = plan[minggu.minggu - 1];
  const next = hari.berikutnya;
  // Day done with no greeting (none today, or not closed): a quiet bubble.
  const beres = !next && !sapa && !ditutup;
  // The reminder is offered from the very first visit, in the same bubble as
  // the greeting; only the sheet after a long time goes first.
  const pengingat = usePengingatNudge(T);
  const tawar = dimuat && sapa?.jenis !== "balik" && pengingat;
  const judulTawar =
    sapa && sapa.jenis !== "balik"
      ? sapa.judul
      : beres
        ? "Selesai untuk hari ini."
        : "Biar belajarnya nggak kelewat.";
  const pasang = !sapa && !beres && !tawar && nudge;
  // A message from the admin goes before all of them, until it is closed;
  // they wait for the answer, so none flashes by first.
  const { kabar, memuat, dilihat, tutup } = useKabar();
  const pesan = dimuat && sapa?.jenis !== "balik" ? kabar : null;
  const pakai = hari.langkah.find((l) => l.aksi === "pakai_kalimat");
  const pakaiSudah =
    pakai?.progres?.n ?? (pakai?.selesai ? RENCANA.kalimatHarian : 0);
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

  const start = next && (
    <Button
      variant="cta"
      size={phone ? "lg" : undefined}
      className={phone ? "w-full" : undefined}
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
  );

  return (
    <section className="flex flex-col gap-5">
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
          // Phones: in the line over the orbit.
          !phone && `${hari.jumlah} langkah, ${durasi} menit hari ini.`,
        ]
          .filter(Boolean)
          .join(" · ")}
        actions={
          <>
            {!phone && start}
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
              <Menu.Item onSelect={restart}>Mulai ulang minggu ini</Menu.Item>
            </Menu>
          </>
        }
      />
      {phone && start}

      {/* Hari ini / Minggu ini / Progres (its own page); wider screens: the
          duration at the row's end (not on weekends). */}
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
          !phone &&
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
          {/* Phones: today's progress and streak (wider: the right panel),
              and the duration as a chip that opens the choices. */}
          {phone && (
            <div className="flex min-h-9 items-center justify-between gap-3">
              <span className="text-[13px] font-semibold text-ink-2">
                <b className="font-extrabold text-ink">
                  {hari.selesai}/{hari.jumlah} langkah
                </b>{" "}
                · Streak {streak} hari
              </span>
              {!hari.akhirPekan && (
                <Menu
                  label="Berapa lama hari ini?"
                  align="end"
                  button={(p) => (
                    <button
                      type="button"
                      data-guide="durasi"
                      {...p}
                      className="hit-44 flex h-9 shrink-0 cursor-pointer items-center gap-1 rounded-full border-2 border-line bg-surface px-3 text-[13px] font-extrabold whitespace-nowrap text-ink focus-ring flat:border"
                    >
                      {durasi} mnt
                      <LuChevronDown
                        aria-hidden
                        size={15}
                        strokeWidth={2.5}
                        className="text-ink-2"
                      />
                    </button>
                  )}
                >
                  {RENCANA.durasi.map((d) => (
                    <Menu.Item
                      key={d}
                      selected={durasi === d}
                      onSelect={() => setDurasi(d)}
                    >
                      {d} menit
                    </Menu.Item>
                  ))}
                </Menu>
              )}
            </div>
          )}

          {pesan ? (
            <KabarBalon kabar={pesan} dilihat={dilihat} tutup={tutup} />
          ) : memuat ? null : (
            <>
              {tawar && <PengingatNudge judul={judulTawar} nudge={tawar} />}
              {sapa && !tawar && <Sapaan s={sapa} onClose={tutupSapa} />}
              {beres && !tawar && <HariBeres />}
              {pasang && <InstallNudge nudge={pasang} />}
            </>
          )}

          <PlanOrbit
            hari={hari}
            current={stepId}
            onPick={setStepId}
            mood={
              pikir
                ? "berpikir"
                : pesan
                  ? "bicara"
                  : (sapa?.mood ??
                    (beres ? "bangga" : pasang || tawar ? "bicara" : "biasa"))
            }
            pakai={
              pakai && (
                <PakaiKalimat
                  inline
                  level={level as LevelId}
                  sudah={pakaiSudah}
                  T={T}
                  onBusy={setPikir}
                />
              )
            }
            onOpen={(l) => goTo(l, router.push)}
            onSkip={skip}
          />

          {/* Wider screens: the same, in the right panel (Hari ini). */}
          {phone && (
            <div className="flex flex-col">
              <TodayChecks />
            </div>
          )}
        </>
      )}
    </section>
  );
});

PlanPage.displayName = "PlanPage";

export default PlanPage;
