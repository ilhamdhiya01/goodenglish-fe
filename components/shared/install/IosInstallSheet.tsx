"use client";

import React from "react";
import type { IconType } from "react-icons";
import { LuShare, LuSquarePlus } from "react-icons/lu";

import Button from "@/components/ui/button";
import Sheet from "@/components/ui/sheet";
import { useInstallOffer } from "@/lib/hooks/useInstallOffer";
import { useInstallStore } from "@/stores/useInstallStore";

// "Pasang di iPhone / iPad": Safari has no install button of its own to
// call, so the steps of "Tambahkan ke Layar Utama", with the icons to look
// for. One sheet for the whole app (AppShell), opened through the store.
const IosInstallSheet = () => {
  const open = useInstallStore((s) => s.iosOpen);
  const { ipad } = useInstallOffer();
  if (!open) return null;
  const close = () => useInstallStore.getState().setIosOpen(false);
  const steps: [string, IconType?][] = [
    ["Buka GoodEnglish di Safari"],
    [`Ketuk tombol Bagikan di ${ipad ? "atas" : "bawah"} layar`, LuShare],
    ["Pilih “Tambahkan ke Layar Utama”", LuSquarePlus],
    ["Ketuk Tambah di kanan atas"],
  ];
  return (
    <Sheet label={`Pasang di ${ipad ? "iPad" : "iPhone"}`} onClose={close}>
      <div className="flex flex-col gap-[18px] pb-2">
        <ol className="m-0 flex list-none flex-col p-0">
          {steps.map(([text, Icon], i) => (
            <li
              key={text}
              className="flex min-h-14 items-center gap-3 border-b-2 border-line py-1.5 flat:border-b"
            >
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-accent-tint text-[13px] font-extrabold text-accent-edge">
                {i + 1}
              </span>
              <span className="flex-1 font-bold text-ink">{text}</span>
              {Icon && (
                <span
                  aria-hidden
                  className="flex size-10 shrink-0 items-center justify-center rounded-[10px] bg-sunken text-accent"
                >
                  <Icon size={20} />
                </span>
              )}
            </li>
          ))}
        </ol>
        <span className="text-[13px] leading-[18px] text-ink-2">
          Setelah dipasang, buka GoodEnglish dari ikon di layar utama. Kamu
          mungkin diminta memasukkan token sekali lagi.
        </span>
        <Button variant="green" size="lg" onClick={close}>
          Mengerti
        </Button>
      </div>
    </Sheet>
  );
};

export default IosInstallSheet;
