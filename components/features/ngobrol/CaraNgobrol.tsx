import classNames from "classnames";
import React from "react";
import { LuMic } from "react-icons/lu";

import Gegi from "@/components/brand/Gegi";
import ActionBar from "@/components/ui/action-bar";
import Button from "@/components/ui/button";
import Card from "@/components/ui/card";
import Modal from "@/components/ui/modal";

import { Layar, TEBAL, TOMBOL, useHp } from "./Potongan";

const CARA = [
  ["AI menyapa duluan", "Pertanyaannya terdengar dan terbaca."],
  [
    "Kamu jawab dengan suara",
    "Salah tidak apa-apa. Boleh campur bahasa Indonesia.",
  ],
  [
    "Selesai bicara? Diam sebentar",
    "AI menjawab sendiri. Mau mikir dulu juga boleh.",
  ],
];

interface CaraNgobrolProps {
  onIzinkan: () => void;
  onKembali: () => void;
}

// Hanya pertama kali, sebelum browser menanyakan izin mikrofon: satu layar di
// HP, jendela di atas halaman depan di desktop.
const CaraNgobrol = ({ onIzinkan, onKembali }: CaraNgobrolProps) => {
  const hp = useHp();
  const ket =
    "Browser akan bertanya. Setelah diizinkan, obrolan langsung mulai.";
  const isi = (
    <>
      <div className="flex items-center max-md:flex-col max-md:gap-2 md:gap-2">
        <Gegi mood="menyimak" size={hp ? 124 : 84} />
        <h2
          className={classNames(
            "m-0 text-[21px] leading-7 md:text-[19px]",
            TEBAL,
          )}
        >
          Cara ngobrolnya
        </h2>
      </div>
      <ol className="m-0 flex list-none flex-col gap-[18px] p-0 md:gap-3.5">
        {CARA.map(([judul, teks], i) => (
          <li key={judul} className="flex gap-3.5">
            <span
              aria-hidden
              className={classNames(
                "flex size-8 shrink-0 items-center justify-center rounded-full bg-accent-tint text-accent-edge",
                TEBAL,
              )}
            >
              {i + 1}
            </span>
            <span className="flex flex-col pt-1">
              <span className={classNames("md:text-[14.5px]", TEBAL)}>
                {judul}
              </span>
              <span className="text-sm leading-5 text-ink-2 md:text-[13.5px]">
                {teks}
              </span>
            </span>
          </li>
        ))}
      </ol>
      <div className="flex gap-3 rounded-md bg-sunken px-3.5 py-3">
        <LuMic aria-hidden size={20} className="mt-0.5 shrink-0 text-accent" />
        <p className="m-0 text-sm leading-5 text-ink-2 md:text-[13.5px]">
          Suaramu dikirim ke Google supaya AI bisa mendengar. GoodEnglish hanya
          menyimpan teksnya. Lebih enak pakai earphone.
        </p>
      </div>
    </>
  );
  if (hp)
    return (
      <Layar judul="Ngobrol Live" onKembali={onKembali}>
        {isi}
        <ActionBar>
          <Button variant="cta" onClick={onIzinkan} className={TOMBOL}>
            Izinkan mikrofon
          </Button>
          <p className="m-0 text-center text-[13.5px] leading-5 text-ink-2">
            {ket}
          </p>
        </ActionBar>
      </Layar>
    );
  return (
    <Modal label="Cara ngobrolnya" size="sm" onClose={onKembali}>
      <Card
        pad="lg"
        className="gap-[18px]! text-sm leading-[21px] font-medium text-ink"
      >
        {isi}
        <p className="m-0 text-[13.5px] text-ink-2">{ket}</p>
        <div className="flex justify-end gap-2.5">
          <Button onClick={onKembali}>Nanti saja</Button>
          <Button variant="dark" onClick={onIzinkan}>
            Izinkan mikrofon
          </Button>
        </div>
      </Card>
    </Modal>
  );
};

export default CaraNgobrol;
