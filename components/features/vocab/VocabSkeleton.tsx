import React from "react";

import { Bone } from "@/components/ui/skeleton";

// Kosakata while it is loading (VocabPage): the week's cover with Tes cepat,
// the tense line or column, the word types, and the first cards.
const VocabSkeleton = () => (
  <div className="grid items-start gap-6 @min-[56rem]:grid-cols-[minmax(0,1fr)_320px]">
    <div className="flex min-w-0 flex-col gap-4">
      <div className="flex flex-col gap-2 md:grid md:grid-cols-[minmax(0,1fr)_auto] md:items-end md:gap-x-4 md:gap-y-3">
        <div className="flex flex-col max-md:gap-0.5">
          <Bone className="my-[7px] h-2 w-28 md:hidden" />
          <Bone className="my-1.5 h-4 w-[70%] max-w-[280px]" />
          <Bone className="mt-3 mb-[5px] h-2.5 w-[92%] max-w-[300px] max-md:hidden" />
          <Bone className="my-[5px] h-2.5 w-36 max-md:hidden @min-[56rem]:hidden" />
        </div>
        <Bone className="h-1 w-full rounded-full max-md:mt-2 max-md:h-2 md:col-span-2 md:row-start-2" />
        <Bone className="my-1 h-2.5 w-28 md:hidden" />
        <span className="flex gap-2 max-md:pt-3 md:col-start-2 md:row-start-1">
          <Bone className="h-[34px] w-[142px] self-center rounded-lg max-md:hidden" />
          <Bone className="h-12 flex-1 rounded-md bg-accent-tint md:h-11 md:w-[166px] md:rounded-lg" />
          <Bone className="size-12 rounded-md md:hidden" />
        </span>
      </div>

      <div className="flex min-h-13 items-center rounded-xl border-2 border-line px-4 [--at:1] max-md:hidden @min-[56rem]:hidden">
        <Bone className="h-2.5 w-44" />
      </div>
      <div className="flex h-10 items-center gap-5 border-b border-line [--at:1] max-md:hidden md:mt-3 md:mb-3">
        <Bone className="h-2.5 w-14" />
        <Bone className="h-2.5 w-20" />
        <Bone className="h-2.5 w-20" />
        <Bone className="h-2.5 w-16" />
        <Bone className="ml-auto h-8 w-52 rounded-lg" />
      </div>

      <div className="flex flex-col gap-3 md:gap-0">
        {["w-24", "w-16", "w-28", "w-20"].map((w, i) => (
          <div
            key={i}
            className="grid gap-3 rounded-xl border border-line p-4 [--at:2] md:relative md:flex md:flex-col md:gap-1 md:rounded-none md:border-x-0 md:border-t-0 md:px-1"
          >
            <span className="flex h-11 items-center justify-between gap-2.5 md:h-8 md:justify-start">
              <Bone className={`h-4 ${w}`} />
              <Bone className="size-11 rounded-full md:size-7" />
            </span>
            <Bone className="my-0.5 h-3 w-36 md:my-1.5" />
            <Bone className="h-[66px] w-full rounded-lg md:my-1.5 md:h-2.5 md:w-[46%] md:rounded-[6px]" />
            <Bone className="my-[3px] h-2.5 w-52 max-md:hidden" />
            <Bone className="h-2.5 w-24 md:mt-2 md:mb-0.5" />
            <Bone className="h-11 w-28 justify-self-end rounded-md md:absolute md:top-4 md:right-1 md:h-9 md:w-24" />
          </div>
        ))}
      </div>
    </div>

    <div className="hidden flex-col gap-4 [--at:1] @min-[56rem]:flex">
      <div className="flex flex-col gap-3 rounded-xl border border-line p-4">
        <Bone className="h-2.5 w-40" />
        <Bone className="h-2 w-full" />
        <Bone className="h-2 w-[70%]" />
        <Bone className="h-14 w-full" />
      </div>
      <div className="flex flex-col gap-5 rounded-xl border border-line p-4 [--at:2]">
        {["w-40", "w-32", "w-44", "w-36", "w-40", "w-28"].map((w, i) => (
          <Bone key={i} className={`h-2.5 ${w}`} />
        ))}
      </div>
    </div>
  </div>
);

export default VocabSkeleton;
