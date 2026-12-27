import React from "react";

import { Bone } from "@/components/ui/skeleton";

// Rencana while it is loading (PlanPage): the greeting, the main button, the
// tabs, the oval with Gegi and the step in front, and that step's text.
const PlanSkeleton = () => (
  <div className="flex flex-col gap-5">
    <div className="flex items-end justify-between gap-x-4">
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="-my-1.5 flex h-10 items-center gap-3">
          <Bone className="m-[3px] size-[34px] rounded-full" />
          <Bone className="h-4 w-[150px]" />
        </span>
        <span className="mt-0.5 flex min-h-10 flex-col">
          <Bone className="my-[5px] h-2.5 w-[92%] max-w-[440px]" />
          <Bone className="my-[5px] h-2.5 w-14" />
        </span>
      </div>
      <span className="flex items-center gap-2">
        <Bone className="h-11 w-[142px] rounded-lg bg-accent-tint max-md:hidden" />
        <Bone className="m-2.5 h-[18px] w-[18px] rounded-full max-md:m-3" />
      </span>
    </div>
    <Bone className="h-[52px] w-full rounded-lg bg-accent-tint md:hidden" />

    <div className="flex h-10 items-center gap-5 border-b border-line [--at:1]">
      <Bone className="h-2.5 w-11" />
      <Bone className="h-2.5 w-[66px]" />
      <Bone className="h-2.5 w-12" />
    </div>
    <div className="flex h-9 items-center justify-between [--at:1] md:hidden">
      <Bone className="h-2.5 w-36" />
      <Bone className="h-9 w-[86px] rounded-full" />
    </div>

    <div className="flex flex-col [--at:2]">
      <div className="relative mx-auto mt-[26px] mb-[66px] h-[150px] w-[min(92%,460px)]">
        <span className="absolute inset-0 rounded-[50%] border-[1.5px] border-line" />
        <Bone className="absolute top-[46%] left-1/2 size-[92px] -translate-1/2 rounded-full" />
        <span className="absolute top-[94%] left-[74%] -translate-1/2 rounded-full bg-paper">
          <Bone className="size-[52px] rounded-full" />
        </span>
      </div>
      <div className="mx-auto flex w-full max-w-[600px] items-center gap-3.5 [--at:3]">
        <Bone className="size-11 rounded-full" />
        <span className="flex min-w-0 flex-1 flex-col items-center gap-1">
          <Bone className="my-1.5 h-3 w-24" />
          <Bone className="my-1 h-2.5 w-[88%]" />
          <Bone className="my-1 h-2.5 w-[76%] md:hidden" />
        </span>
        <Bone className="size-11 rounded-full" />
      </div>
      <Bone className="mx-auto mt-4 h-11 w-[180px] rounded-lg [--at:4] max-md:h-12" />
    </div>
    <Bone className="h-2 w-36 [--at:4] md:hidden" />
  </div>
);

export default PlanSkeleton;
