import Link from "next/link";
import React from "react";

import { Bone } from "@/components/ui/skeleton";
import { ROUTES } from "@/routes";

/** Today's audio (ListeningHome). */
export const TodayAudioBones = () => (
  <div className="grid grid-cols-[56px_1fr] gap-x-3.5 gap-y-3 rounded-[14px] border border-line p-4 lg:grid-cols-[72px_1fr_auto] lg:gap-x-6 lg:gap-y-1.5 lg:px-6 lg:py-5">
    <Bone className="size-14 self-center rounded-full lg:row-span-2 lg:size-[72px]" />
    <span className="flex min-w-0 flex-col gap-[5px] self-center lg:gap-1.5 lg:self-end">
      <Bone className="h-[22px] w-[72px]" />
      <Bone className="my-1 h-3.5 w-[90%] max-w-[260px] lg:my-1.5 lg:h-4" />
    </span>
    <Bone className="col-span-2 my-1 h-2.5 w-56 lg:col-span-1 lg:col-start-2 lg:row-start-2" />
    <Bone className="col-span-2 h-12 self-center rounded-[10px] bg-accent-tint lg:col-span-1 lg:col-start-3 lg:row-span-2 lg:row-start-1 lg:w-[158px]" />
  </div>
);

/** "Minggu ini": the seven days and the checkpoint (ListeningHome). */
export const WeekAudioBones = () => (
  <div className="flex flex-col gap-2 [--at:2]">
    <Bone className="my-1.5 h-3 w-[78px]" />
    <div className="flex flex-col gap-3 rounded-[12px] border border-line p-3.5 lg:gap-3.5 lg:p-4">
      <Bone className="my-1.5 h-2.5 w-40" />
      <Bone className="h-2 w-[80%] max-lg:hidden" />
      <div className="grid grid-cols-7 gap-1 pt-[21px] lg:gap-1.5">
        {[0, 1, 2, 3, 4, 5, 6].map((d) => (
          <Bone key={d} className="h-[34px] rounded-[7px] lg:h-10" />
        ))}
      </div>
      <div className="flex flex-col gap-2.5 border-t border-line pt-4 pb-1 [--at:3]">
        <Bone className="h-2.5 w-44" />
        <Bone className="h-2.5 w-[86%]" />
        <Bone className="h-2.5 w-32 lg:hidden" />
      </div>
    </div>
  </div>
);

// Menyimak while the app is loading: the title with Gegi's place, and the
// two cards in ListeningHome's columns.
export const ListeningSkeleton = () => (
  <div className="flex flex-col gap-[22px]">
    <div className="flex items-end justify-between gap-4">
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <Bone className="my-1.5 h-4 w-32" />
        <span className="flex flex-col max-md:hidden md:min-h-10">
          <Bone className="my-[5px] h-2.5 w-full max-w-[480px]" />
          <Bone className="my-[5px] h-2.5 w-20" />
        </span>
      </span>
      <Bone className="m-2 size-20 rounded-full" />
    </div>
    <div className="flex flex-col gap-[22px] @min-[60rem]:flex-row @min-[60rem]:items-start @min-[60rem]:gap-10">
      <div className="flex min-w-0 flex-1 flex-col gap-2.5">
        <Bone className="my-1.5 h-3 w-40" />
        <TodayAudioBones />
      </div>
      <div className="@min-[60rem]:w-[380px] @min-[60rem]:shrink-0">
        <WeekAudioBones />
      </div>
    </div>
  </div>
);

/** One audio (AudioFlow): the step, its bar, and the messages. */
export const AudioSkeleton = () => (
  <div className="flex flex-col gap-2.5 md:gap-[22px]">
    {/* Phones: a full screen without the app's bars, so there is a way out
        while it loads. */}
    <div
      data-focus-screen
      className="flex flex-col gap-2.5 max-md:-mx-5 max-md:-mt-[18px] max-md:px-[18px] max-md:py-2.5 md:gap-3 md:border-b md:border-line md:pb-4"
    >
      <span className="flex items-center gap-2.5 md:gap-4">
        <span className="flex min-w-0 flex-1 flex-col">
          <Bone className="my-1 h-3 w-32 md:my-1.5 md:h-4 md:w-40" />
          <Bone className="my-1 h-2 w-52 md:h-2.5 md:w-64" />
        </span>
        <Link
          href={ROUTES.LISTENING}
          className="flex min-h-11 items-center px-1 text-sm font-bold text-link no-underline focus-ring"
        >
          Keluar
        </Link>
      </span>
      <span className="grid grid-cols-5 gap-[5px] md:gap-1.5">
        {[0, 1, 2, 3, 4].map((s) => (
          <Bone key={s} className="h-1 rounded-[2px]" />
        ))}
      </span>
    </div>
    <div className="flex flex-col gap-2.5 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(340px,440px)] lg:items-start lg:gap-10">
      <div className="flex flex-col gap-1.5 lg:gap-2.5">
        {["w-[52%]", "w-[60%]", "w-[46%]", "w-[56%]", "w-[50%]", "w-[58%]"].map(
          (w, i) => (
            <Bone
              key={i}
              className={`h-12 rounded-[22px] lg:h-16 ${i % 2 ? "self-end [--at:2]" : "[--at:1]"} ${w}`}
            />
          ),
        )}
      </div>
      <Bone className="h-12 rounded-[10px] bg-accent-tint [--at:3] max-md:mt-4" />
    </div>
  </div>
);
