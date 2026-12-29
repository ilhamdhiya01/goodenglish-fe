import classNames from "classnames";
import React from "react";
import { LuCheck } from "react-icons/lu";

import Button from "@/components/ui/button";
import type { ModeTeks, Pengaturan, Tunggu } from "@/lib/ngobrol/ngobrol.types";

import { Lembar, TEBAL, TOMBOL, useSentuh } from "./Potongan";

const TUNGGU: Tunggu[] = [1, 2, 3];

const pilihan = (on: boolean) =>
  on
    ? "border-accent bg-accent-wash"
    : "border-line bg-surface hover:bg-sunken";

interface LembarAturProps {
  pengaturan: Pengaturan;
  onUbah: (p: Pengaturan) => void;
  onTutup: () => void;
}

const LembarAtur = ({ pengaturan, onUbah, onTutup }: LembarAturProps) => {
  const sentuh = useSentuh();
  const TEKS: { id: ModeTeks; judul: string; teks: string }[] = [
    {
      id: "inggris",
      judul: "Inggris",
      teks: `Artinya muncul kalau ${sentuh ? "diketuk" : "diklik"}`,
    },
    {
      id: "arti",
      judul: "Inggris dan artinya",
      teks: "Arti selalu tampil di bawah ucapan AI",
    },
    { id: "sembunyi", judul: "Disembunyikan", teks: "Untuk melatih telinga" },
  ];
  return (
    <Lembar
      judul="Pengaturan"
      onTutup={onTutup}
      aksi={
        <Button variant="dark" onClick={onTutup} className={TOMBOL}>
          Selesai
        </Button>
      }
    >
      <div className="flex flex-col gap-2">
        <p id="ngobrol-tunggu" className={classNames("m-0 text-sm", TEBAL)}>
          Setelah kamu selesai bicara, AI menunggu
        </p>
        <div
          role="group"
          aria-labelledby="ngobrol-tunggu"
          className="grid grid-cols-3 gap-2"
        >
          {TUNGGU.map((n) => (
            <button
              key={n}
              type="button"
              aria-pressed={n === pengaturan.tunggu}
              onClick={() => onUbah({ ...pengaturan, tunggu: n })}
              className={classNames(
                "min-h-[46px] cursor-pointer rounded-md border focus-ring",
                TEBAL,
                pilihan(n === pengaturan.tunggu),
                n === pengaturan.tunggu ? "text-accent-edge" : "text-ink",
              )}
            >
              {n} detik
            </button>
          ))}
        </div>
        <p className="m-0 text-[13.5px] leading-[19px] text-ink-2 md:text-[13px]">
          Sering terpotong saat masih mikir? Pilih 3 detik.
        </p>
      </div>
      <div className="flex flex-col gap-2">
        <p id="ngobrol-teks" className={classNames("m-0 text-sm", TEBAL)}>
          Teks ucapan
        </p>
        <div
          role="group"
          aria-labelledby="ngobrol-teks"
          className="flex flex-col gap-2"
        >
          {TEKS.map((t) => {
            const on = t.id === pengaturan.teks;
            return (
              <button
                key={t.id}
                type="button"
                aria-pressed={on}
                onClick={() => onUbah({ ...pengaturan, teks: t.id })}
                className={classNames(
                  "flex min-h-[54px] w-full cursor-pointer items-center gap-3 rounded-md border px-3.5 py-[7px] text-left text-ink focus-ring",
                  pilihan(on),
                )}
              >
                <span className="flex flex-1 flex-col">
                  <span className={TEBAL}>{t.judul}</span>
                  <span className="text-[13.5px] leading-[19px] text-ink-2 md:text-[13px]">
                    {t.teks}
                  </span>
                </span>
                {on && (
                  <LuCheck
                    aria-hidden
                    size={18}
                    strokeWidth={2.6}
                    className="text-accent"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </Lembar>
  );
};

export default LembarAtur;
