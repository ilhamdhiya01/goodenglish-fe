import React from "react";

import { Bone } from "@/components/ui/skeleton";

// Pages without a skeleton of their own: a title, a line, and some rows.
const PageSkeleton = () => (
  <div className="flex flex-col gap-6">
    <div className="flex flex-col gap-0.5">
      <Bone className="my-1.5 h-4 w-40" />
      <Bone className="my-1.5 h-2.5 w-[70%] max-w-[420px]" />
    </div>
    <div className="flex flex-col">
      {["w-40", "w-52", "w-36", "w-48", "w-44"].map((w, i) => (
        <div
          key={i}
          className="flex items-center gap-3 border-b border-line py-3.5 [--at:2]"
        >
          <Bone className="size-9 rounded-full" />
          <span className="flex flex-col gap-2.5">
            <Bone className={`h-3 ${w}`} />
            <Bone className="h-2 w-28" />
          </span>
        </div>
      ))}
    </div>
  </div>
);

export default PageSkeleton;
