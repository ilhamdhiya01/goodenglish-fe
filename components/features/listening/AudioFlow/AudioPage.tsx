"use client";

import Link from "next/link";
import React from "react";

import Gegi from "@/components/brand/Gegi";
import Button from "@/components/ui/button";
import Card from "@/components/ui/card";
import Skeleton from "@/components/ui/skeleton";
import { useListeningItems } from "@/lib/hooks/listening/useListening";
import { useShellData } from "@/lib/hooks/useShellData";
import type { LevelId } from "@/lib/types/session.types";
import { ROUTES } from "@/routes";

import { AudioSkeleton } from "../ListeningSkeleton";
import AudioFlow from "./AudioFlow";

// /listening/[id]: one audio of the active level, worked in steps.
const AudioPage = ({ id }: { id: string }) => {
  const { level } = useShellData();
  const { items, isLoading, isError, refetch } = useListeningItems(
    level as LevelId,
  );
  const item = items?.find((i) => i.id === id);

  if (isLoading) {
    return (
      <Skeleton label="Menyiapkan audio…">
        <AudioSkeleton />
      </Skeleton>
    );
  }
  if (isError) {
    return (
      <Card tone="redBg" className="items-start">
        <Gegi mood="sedih" />
        <span className="text-[15px] font-semibold text-ink">
          Audio belum bisa dimuat. Periksa koneksi internetmu.
        </span>
        <Button size="sm" onClick={() => void refetch()}>
          Coba lagi
        </Button>
      </Card>
    );
  }
  if (!item) {
    return (
      <Card tone="dashed" className="items-center py-8 text-center">
        <Gegi mood="berpikir" />
        <span className="text-[15px] font-semibold text-ink-2">
          Audio ini tidak ada di level aktif. Mungkin sudah lewat 7 hari,
          ditarik admin, atau kamu baru ganti level.
        </span>
        <Link
          href={ROUTES.LISTENING}
          className="text-sm font-semibold text-accent-edge focus-ring hover:underline"
        >
          Lihat semua audio
        </Link>
      </Card>
    );
  }
  return <AudioFlow key={item.id} item={item} />;
};

export default AudioPage;
