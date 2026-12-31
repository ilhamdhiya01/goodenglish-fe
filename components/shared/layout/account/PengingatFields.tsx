"use client";

import React from "react";
import { LuX } from "react-icons/lu";

import Button from "@/components/ui/button";
import Card from "@/components/ui/card";
import IconButton from "@/components/ui/icon-button";
import Modal from "@/components/ui/modal";
import Pill from "@/components/ui/pill";
import { useInstallOffer } from "@/lib/hooks/useInstallOffer";
import { usePengingat } from "@/lib/hooks/usePengingat";
import { JAM_PENGINGAT, jamLabel } from "@/lib/pengingat/pengingat";

const TEXT = "m-0 text-[15px] leading-[22px] text-ink-2";

// Body of the "Pengingat belajar" dialog (and its phone screen): off or an
// hour, applied at once.
export const PengingatFields = () => {
  const { status, jam, busy, pilih } = usePengingat();
  const { offer } = useInstallOffer();

  if (status === "install")
    return (
      <>
        <p className={TEXT}>
          Di iPhone dan iPad, pengingat baru bisa jalan setelah GoodEnglish
          dipasang ke layar utama. Pasang dulu, lalu nyalakan dari sana.
        </p>
        <Button variant="green" onClick={offer}>
          Cara memasang
        </Button>
      </>
    );
  if (status === "blocked")
    return (
      <p className={TEXT}>
        Notifikasi GoodEnglish diblokir di perangkat ini. Izinkan dulu di
        pengaturan notifikasi browser atau HP-mu, lalu buka lagi halaman ini.
      </p>
    );
  return (
    <>
      <p className={TEXT}>
        Gegi mengingatkan paling banyak sekali sehari, hanya kalau streak hari
        itu belum aman. Sesekali ada juga kabar dari GoodEnglish.
      </p>
      <div
        role="group"
        aria-label="Jam pengingat"
        className="flex flex-wrap gap-2 max-md:grid max-md:grid-cols-3"
      >
        {[null, ...JAM_PENGINGAT].map((j) => (
          <Pill
            key={j ?? "mati"}
            size="sm"
            on={jam === j}
            disabled={busy}
            className="max-md:min-h-12 max-md:justify-center max-md:rounded-md max-md:text-[15px]"
            onClick={() => jam !== j && void pilih(j)}
          >
            {j === null ? "Mati" : jamLabel(j)}
          </Pill>
        ))}
      </div>
      <span className="text-[13px] leading-[18px] text-ink-2">
        Berlaku untuk perangkat ini saja.
      </span>
    </>
  );
};

export const PengingatDialog = ({ onClose }: { onClose: () => void }) => (
  <Modal label="Pengingat belajar" onClose={onClose}>
    <Card pad="lg">
      <div className="flex items-center justify-between gap-3">
        <span className="text-xl leading-[26px] font-bold">
          Pengingat belajar
        </span>
        <IconButton aria-label="Tutup" title="Tutup" onClick={onClose}>
          <LuX aria-hidden size={18} />
        </IconButton>
      </div>
      <PengingatFields />
    </Card>
  </Modal>
);
