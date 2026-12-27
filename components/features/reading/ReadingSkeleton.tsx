import Link from "next/link";
import React from "react";
import { LuChevronLeft } from "react-icons/lu";

import { Bone } from "@/components/ui/skeleton";
import { ROUTES } from "@/routes";

/** The list under the page's title: on phones today's text up top. */
export const ReadingListBones = () => (
  <>
    <div className="flex flex-col gap-2.5 rounded-[18px] border border-line p-4 md:hidden">
      <Bone className="my-1.5 h-2.5 w-44" />
      <Bone className="my-[5px] h-4 w-40" />
      <span className="flex h-10 flex-col gap-2.5 py-[5px]">
        <Bone className="h-2.5 w-[90%]" />
        <Bone className="h-2.5 w-10" />
      </span>
      <Bone className="h-[52px] w-full rounded-lg bg-accent-tint" />
    </div>
    <div className="flex flex-col [--at:2]">
      <Bone className="my-[7px] h-2 w-52 max-md:w-36" />
      {["w-28", "w-36", "w-32", "w-40"].map((w, i) => (
        <div
          key={i}
          className="flex items-center gap-3 border-b border-line max-md:min-h-20 md:px-2 md:py-3"
        >
          <Bone className="size-8 rounded-full max-md:hidden" />
          <span className="flex min-w-0 flex-1 flex-col gap-2 md:py-[3px]">
            <Bone className={`h-2.5 md:h-3 ${w}`} />
            <Bone className="h-3 w-36 md:h-2.5 md:w-44" />
          </span>
          <Bone className="h-2.5 w-20" />
        </div>
      ))}
    </div>
  </>
);

// Bacaan while the app is loading: ReadingList's title with Gegi's place.
export const ReadingSkeleton = () => (
  <div className="flex flex-col gap-3.5 md:gap-6">
    <div className="flex items-center justify-between gap-4 md:items-end">
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <Bone className="my-1.5 h-2.5 w-32 md:hidden" />
        <Bone className="my-1.5 h-4 w-24" />
        <Bone className="my-[5px] h-2.5 w-full max-w-[480px] max-md:hidden" />
        <Bone className="my-[5px] h-2.5 w-[60%] max-w-[320px] max-md:hidden" />
      </span>
      <Bone className="m-2 size-20 rounded-full" />
    </div>
    <ReadingListBones />
  </div>
);

/** One text (ReadingBody): its title and the first paragraphs. */
export const TextSkeleton = () => (
  <div className="flex max-w-[760px] flex-col gap-5 max-md:gap-3.5">
    {/* Phones: the text is a full screen without the app's bars, so there is
        a way back while it loads (FocusHeader). */}
    <div
      data-focus-screen
      className="-mx-5 -mt-[18px] mb-1 flex h-14 items-center gap-1 border-b-2 border-line bg-surface pr-3 pl-1 md:hidden flat:border-b"
    >
      <Link
        href={ROUTES.READING}
        aria-label="Kembali"
        className="flex size-11 items-center justify-center rounded-md text-ink focus-ring"
      >
        <LuChevronLeft size={22} aria-hidden />
      </Link>
      <Bone className="h-3 w-44" />
    </div>
    <Bone className="my-4 h-2.5 w-32 max-md:hidden" />
    <div className="flex flex-col gap-1.5 max-md:gap-0.5">
      <Bone className="my-[5px] h-2.5 w-56 max-md:hidden" />
      <Bone className="my-1.5 h-2.5 w-44 md:order-last md:my-[5px]" />
      <Bone className="my-1.5 h-4 w-52" />
    </div>
    <Bone className="h-9 w-32 rounded-md bg-accent-tint md:hidden" />
    <div className="flex flex-col gap-2 rounded-xl border border-line p-5 max-md:hidden">
      <Bone className="my-1 h-2.5 w-[92%]" />
      <Bone className="my-0.5 h-2.5 w-36" />
      <Bone className="h-11 w-36 rounded-lg bg-accent-tint" />
    </div>
    {[0, 1, 2].map((n) => (
      <div key={n} className="flex flex-col gap-4 py-2 [--at:2]">
        <Bone className="h-3 w-full" />
        <Bone className="h-3 w-[94%]" />
        <Bone className="h-3 w-[97%]" />
        <Bone className="h-3 w-[58%]" />
      </div>
    ))}
  </div>
);
