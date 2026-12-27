import React from "react";

import { Bone } from "@/components/ui/skeleton";

// "Hari ini" while the app is loading (TodayPane): the checkpoint with its
// four rows, the exam, and the line of today's steps at the foot.
const TodayBones = () => (
  <div className="skeleton-wait flex min-h-full flex-col">
    <div className="flex flex-col gap-3 px-4 pt-4">
      <Bone className="my-[3px] h-2 w-32" />
      <Bone className="h-[5px] w-full rounded-full" />
      <div className="flex flex-col">
        {["w-40", "w-44", "w-48", "w-40"].map((w, i) => (
          <span key={i} className="flex items-center gap-3 py-2.5 [--at:1]">
            <Bone className="size-9 rounded-full" />
            <span className="flex flex-col gap-2">
              <Bone className="h-2.5 w-16" />
              <Bone className={`h-2 ${w}`} />
            </span>
          </span>
        ))}
      </div>
    </div>
    <div className="flex flex-col gap-3 px-4 pt-5 pb-4 [--at:3]">
      <Bone className="my-[3px] h-2 w-52" />
      <Bone className="my-1.5 h-2.5 w-44" />
    </div>
    <div className="mt-auto flex items-center justify-between border-t border-line px-4 py-3.5 [--at:4]">
      <Bone className="my-1.5 h-2 w-12" />
      <Bone className="my-1.5 h-2.5 w-20" />
    </div>
  </div>
);

export default TodayBones;
