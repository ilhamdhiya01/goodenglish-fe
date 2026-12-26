"use client";

import classNames from "classnames";
import React, { useState } from "react";

import Flame from "@/components/ui/flame";
import { levelName, levelShort } from "@/const/levels.constant";
import { formatDate } from "@/lib/helpers/date.helper";
import { dayDone, streakOf } from "@/lib/helpers/streak.helper";
import { tanggalPendek } from "@/lib/helpers/trial.helper";
import { useSession } from "@/lib/hooks/auth/useSession";
import { useToday } from "@/lib/hooks/useToday";
import { useLevelStore } from "@/stores/useLevelStore";
import { usePlanStore } from "@/stores/usePlanStore";

// Who is signed in: Google photo (else the initial), streak badge, name (token label), level ·
// week, and the token's end date when it is near. Top of the desktop sidebar
// ("side") and of the phone "Lainnya" screen ("phone"); not a button.
const DAY_MS = 86_400_000;
const EXPIRY_WARN_DAYS = 14;

const ProfileBlock = ({ variant }: { variant: "side" | "phone" }) => {
  const { session } = useSession();
  const level = useLevelStore((s) => s.level);
  const week = useLevelStore((s) => s.week);
  const days = usePlanStore((s) => s.plan.days);
  const T = useToday();
  // A photo URL that failed to load: show the initial instead.
  const [broken, setBroken] = useState<string | null>(null);
  if (!session) return null;

  const side = variant === "side";
  const streak = streakOf(days, T);
  const lit = dayDone(days, T);
  const photo =
    session.googlePicture && session.googlePicture !== broken
      ? session.googlePicture
      : null;
  // Only near the end: then the learner should ask the admin to extend it.
  const expiring =
    session.expiresAt != null &&
    Date.parse(session.expiresAt) / DAY_MS - T <= EXPIRY_WARN_DAYS;

  return (
    <div
      className={classNames(
        "flex items-center",
        side ? "gap-[13px] border-b border-line px-1.5 pt-0.5 pb-3" : "gap-5",
      )}
    >
      <div
        className={classNames(
          "relative flex-none",
          side ? "size-[34px]" : "size-14",
        )}
      >
        <span
          aria-hidden
          className={classNames(
            "absolute inset-0 flex items-center justify-center rounded-full border-2 bg-accent-tint font-extrabold text-accent-edge",
            lit ? "border-accent" : "border-control/50",
            side ? "text-[13.5px]" : "text-[21px]",
          )}
        >
          {photo ? (
            // Google's photo host refuses some requests that carry a referrer.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={photo}
              alt=""
              referrerPolicy="no-referrer"
              onError={() => setBroken(photo)}
              className="size-full rounded-full object-cover"
            />
          ) : (
            session.label.trim().charAt(0).toUpperCase()
          )}
        </span>
        {streak > 0 && (
          <span
            role="img"
            aria-label={`${streak} hari beruntun`}
            className={classNames(
              "absolute flex items-center rounded-full border border-line bg-surface",
              side
                ? "-right-[9px] -bottom-[5px] gap-px pr-1 pl-0.5"
                : "-right-3 -bottom-1.5 gap-0.5 py-0.5 pr-[7px] pl-1",
            )}
          >
            <Flame size={side ? 14 : 20} lit={lit} />
            <span
              className={classNames(
                "font-extrabold",
                lit ? "text-accent-edge" : "text-ink-2",
                side ? "text-[10px] leading-[15px]" : "text-[12.5px]",
              )}
            >
              {streak}
            </span>
          </span>
        )}
      </div>
      <div
        className={classNames(
          "flex min-w-0 flex-1 flex-col",
          side ? "gap-px" : "gap-0.5",
        )}
      >
        <span
          title={session.label}
          className={classNames(
            "truncate font-extrabold text-ink",
            side ? "text-[13.5px]" : "text-[17px]",
          )}
        >
          {session.label}
        </span>
        <span
          className={classNames(
            "truncate font-bold text-accent-edge",
            side ? "text-[12px]" : "text-[13px]",
          )}
        >
          {side
            ? `${levelShort(level)} · M${week}`
            : `${levelName(level)} · Minggu ${week}`}
        </span>
        {expiring && (
          <span className="truncate text-[12px] text-ink-2">
            {session.trial
              ? `Coba sampai ${tanggalPendek(session.expiresAt!)}`
              : `Token habis ${formatDate(session.expiresAt!)}`}
          </span>
        )}
      </div>
    </div>
  );
};

export default React.memo(ProfileBlock);
