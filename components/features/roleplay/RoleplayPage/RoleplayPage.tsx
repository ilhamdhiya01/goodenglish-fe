"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import React, { useEffect, useMemo, useState } from "react";

import Jalak from "@/components/brand/Jalak";
import ActionBar from "@/components/ui/action-bar";
import Button from "@/components/ui/button";
import Card from "@/components/ui/card";
import FocusHeader from "@/components/ui/focus-header";
import Lead from "@/components/ui/lead";
import PageHeading from "@/components/ui/page-heading";
import SectionLabel from "@/components/ui/section-label";
import TextButton from "@/components/ui/text-button";
import { VOCAB_SCEN, VOCAB_SCEN_KEY } from "@/lib/content";
import { useRoleplaySession } from "@/lib/hooks/roleplay/useRoleplaySession";
import { useRoleplayUsage } from "@/lib/hooks/roleplay/useRoleplayUsage";
import { useMediaQuery } from "@/lib/hooks/useMediaQuery";
import { useOnline } from "@/lib/hooks/useOnline";
import { useRecorderSupported } from "@/lib/hooks/useVoiceRecorder";
import type { RoleplayMode } from "@/lib/types/roleplay.types";
import type { Scenario } from "@/lib/types/scenario.types";
import type { LevelId } from "@/lib/types/session.types";
import { ROUTES } from "@/routes";
import { useAccessStore } from "@/stores/useAccessStore";
import { confirmDialog } from "@/stores/useConfirmStore";
import { useLevelStore } from "@/stores/useLevelStore";
import { useTtsStore } from "@/stores/useTtsStore";

import RoleplayChat from "../RoleplayChat";
import RoleplaySetup from "../RoleplaySetup";
import RoleplaySummaryView from "../RoleplaySummaryView";

const SC = VOCAB_SCEN as Scenario[];
// 3–5 key phrases on the setup screen and in the AI's brief.
const PHRASES = 5;

const BackLink = () => (
  <Link
    href={ROUTES.SCENARIO}
    className="inline-flex min-h-11 items-center self-start rounded-md text-[14px] font-semibold text-ink-2 focus-ring hover:text-ink"
  >
    ← Kembali ke Skenario
  </Link>
);

// /scenario/roleplay/[id]: "Main peran" for one scenario — setup, the
// conversation, then the summary (which is also saved to the history).
const RoleplayPage = ({ scenarioId }: { scenarioId: string }) => {
  const router = useRouter();
  const session = useAccessStore((s) => s.session);
  const allowed = !!session?.menus.includes("roleplay");
  const level = useLevelStore((s) => s.level) as LevelId;
  const week = useLevelStore((s) => s.week);
  const speed = useTtsStore((s) => s.speed);
  const online = useOnline();
  const canRecord = useRecorderSupported();
  const { usage } = useRoleplayUsage(allowed);
  const [showText, setShowText] = useState(level === "beginner");
  // Rencana links here with ?mode=pendek (short practice) or ?mode=penuh.
  const modeAsked = useSearchParams().get("mode");
  const [mode, setMode] = useState<RoleplayMode>(
    modeAsked === "pendek" ? "pendek" : "penuh",
  );

  const scenario = SC.find((x) => x.id === scenarioId);
  const keyPhrases = useMemo(
    () =>
      (VOCAB_SCEN_KEY[scenarioId]?.phrases ?? [])
        .slice(0, PHRASES)
        .map(([en, id]) => [en, id] as [string, string]),
    [scenarioId],
  );
  const phraseList = useMemo(() => keyPhrases.map(([en]) => en), [keyPhrases]);

  const rp = useRoleplaySession({
    scenario: scenario ?? SC[0],
    level,
    week,
    phrases: phraseList,
    speed,
    mode,
  });

  // Leaving mid-conversation loses it: ask first.
  const unsaved = rp.phase === "talking" && rp.userTurns > 0;
  const phone = useMediaQuery("(width < 43.75rem)");
  const toScenario = () => router.push(ROUTES.SCENARIO);
  // Phone back during the talk: same question as leaving the page.
  const leaveTalk = async () => {
    if (
      unsaved &&
      !(await confirmDialog({
        title: "Keluar dari main peran?",
        message: "Percakapan ini belum dirangkum dan tidak disimpan.",
        confirmLabel: "Keluar",
        tone: "danger",
      }))
    )
      return;
    toScenario();
  };
  useEffect(() => {
    if (!unsaved) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [unsaved]);

  if (!scenario?.roleplay) {
    return (
      <section className="flex flex-col gap-4">
        <BackLink />
        <PageHeading>Skenario tidak ditemukan</PageHeading>
        <Lead>Pilih skenario lain dari daftar Skenario.</Lead>
      </section>
    );
  }

  if (!allowed) {
    return (
      <section className="flex flex-col gap-4">
        <BackLink />
        <Card tone="dashed" className="flex-row items-center gap-3">
          <Jalak mood="sedih" />
          <span className="text-sm leading-5 font-semibold text-ink-2">
            Token ini belum bisa memakai Main peran. Hubungi admin untuk
            membukanya.
          </span>
        </Card>
      </section>
    );
  }

  return (
    <section className="flex flex-col gap-5 max-md:gap-3.5">
      {/* Phone (mock HP): each phase is a screen with its own header. */}
      {rp.phase === "talking" ? (
        <FocusHeader
          title={scenario.title}
          onBack={() => void leaveTalk()}
          right={
            <>
              <span className="shrink-0 text-[13px] font-bold text-ink-2 tabular-nums">
                Giliran {rp.userTurns} / {rp.maxTurns}
              </span>
              <TextButton
                disabled={rp.pending !== null}
                onClick={() => void rp.end()}
                className="ml-1.5 min-h-11 shrink-0"
              >
                {rp.pending === "finish" ? "Merangkum…" : "Selesai"}
              </TextButton>
            </>
          }
          className="max-md:mb-1"
        />
      ) : (
        <FocusHeader
          title={`${rp.phase === "summary" ? "Rangkuman" : "Main peran"} · ${scenario.title}`}
          onBack={toScenario}
          className="max-md:mb-1"
        />
      )}
      <div className="flex max-w-[760px] flex-col gap-1.5 max-md:hidden">
        {rp.phase === "setup" && <BackLink />}
        <SectionLabel tone="green">Main peran · {scenario.where}</SectionLabel>
        <PageHeading>{scenario.title}</PageHeading>
        {rp.phase === "setup" && (
          <Lead>
            Bicara langsung dengan AI yang memerankan lawan bicaramu. Jawab
            pakai suara (tombol mikrofon) atau ketik. Maksimal 12 giliran.
          </Lead>
        )}
      </div>

      {rp.phase === "setup" && (
        <>
          {rp.error && (
            <Card tone="redBg" pad="sm" className="gap-2" role="alert">
              <span className="text-sm font-semibold text-ink">
                {rp.error.message}
              </span>
              {rp.error.retry && (
                <Button
                  size="sm"
                  variant="green"
                  className="self-start"
                  disabled={rp.pending !== null}
                  onClick={rp.retry}
                >
                  Coba lagi
                </Button>
              )}
            </Card>
          )}
          <RoleplaySetup
            scenario={scenario}
            phrases={keyPhrases}
            usage={usage}
            showText={showText}
            onShowText={setShowText}
            canRecord={canRecord}
            online={online}
            starting={rp.pending === "start"}
            onStart={() => void rp.start()}
            mode={mode}
            onMode={setMode}
          />
        </>
      )}

      {rp.phase === "talking" && (
        <RoleplayChat
          scenario={scenario}
          session={rp}
          showText={showText}
          onShowText={setShowText}
          online={online}
        />
      )}

      {rp.phase === "summary" && rp.summary && (
        <RoleplaySummaryView
          summary={rp.summary}
          steps={scenario.roleplay.steps}
          transcript={rp.transcript}
          actions={
            phone ? (
              <ActionBar>
                <div className="flex gap-2">
                  <Button
                    size="lg"
                    className="flex-1 px-2 text-[15px]"
                    onClick={toScenario}
                  >
                    Coba skenario lain
                  </Button>
                  <Button
                    variant="green"
                    size="lg"
                    className="flex-1 px-2 text-[15px]"
                    onClick={rp.reset}
                  >
                    Ulangi skenario ini
                  </Button>
                </div>
                <Link
                  href={ROUTES.ROLEPLAY_HISTORY}
                  className="flex min-h-9 items-center self-center text-sm font-bold text-ink underline focus-ring"
                >
                  Riwayat main peran
                </Link>
              </ActionBar>
            ) : (
              <>
                <Button variant="green" onClick={rp.reset}>
                  Ulangi skenario ini
                </Button>
                <Button onClick={toScenario}>Coba skenario lain</Button>
                <Button onClick={() => router.push(ROUTES.ROLEPLAY_HISTORY)}>
                  Riwayat main peran
                </Button>
              </>
            )
          }
        />
      )}
    </section>
  );
};

export default RoleplayPage;
