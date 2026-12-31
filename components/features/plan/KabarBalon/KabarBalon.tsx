"use client";

import { useRouter } from "next/navigation";
import React, { useEffect } from "react";
import { LuMegaphone, LuX } from "react-icons/lu";

import Button from "@/components/ui/button";
import type { useKabar } from "@/lib/hooks/useKabar";
import type { Kabar, KabarTarget } from "@/lib/types/kabar.types";
import { useAccessStore } from "@/stores/useAccessStore";

import { Balon, Ikon, Isi } from "../Sapaan";

/** The pages a message can open, by name. */
export const KABAR_BUKA: Record<KabarTarget, string> = {
  plan: "Rencana",
  ngobrol: "Ngobrol",
  review: "Ulang",
  vocab: "Kosakata",
};

/** The message in Gegi's bubble (also the admin's preview). */
export const KabarIsi = ({
  kabar: { title, body, target },
  onBuka,
  onClose,
}: {
  kabar: Omit<Kabar, "id">;
  /** The button to its page; left out = no button. */
  onBuka?: () => void;
  onClose?: () => void;
}) => (
  <Balon role="status" className="flex-col gap-3 pr-2">
    <div className="flex items-start gap-3 wrap-anywhere">
      <Ikon>
        <LuMegaphone size={20} />
      </Ikon>
      <Isi judul={title} teks={body} />
      <button
        type="button"
        aria-label="Tutup pesan"
        title="Tutup pesan"
        onClick={onClose}
        className="hit-44 flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-full text-ink-2 focus-ring hover:bg-sunken"
      >
        <LuX aria-hidden size={16} />
      </button>
    </div>
    {onBuka && (
      <Button variant="accent" className="mr-2 min-h-11" onClick={onBuka}>
        Buka {KABAR_BUKA[target]}
      </Button>
    )}
  </Balon>
);

// A message from the admin on Rencana. Stays until it is closed, or its page
// is opened from here.
const KabarBalon = ({
  kabar,
  dilihat,
  tutup,
}: Pick<ReturnType<typeof useKabar>, "dilihat" | "tutup"> & {
  kabar: Kabar;
}) => {
  const router = useRouter();
  useEffect(dilihat, [dilihat]);
  // No button to a menu this token can't open.
  const boleh = useAccessStore(
    (s) => !!s.session?.menus.includes(kabar.target),
  );
  return (
    <KabarIsi
      kabar={kabar}
      onClose={tutup}
      onBuka={
        kabar.target !== "plan" && boleh
          ? () => {
              tutup();
              router.push(`/${kabar.target}`);
            }
          : undefined
      }
    />
  );
};

export default KabarBalon;
