import React from "react";
import { LuBriefcase, LuMessageCircle, LuPlane } from "react-icons/lu";

import { TUJUAN, type Tujuan } from "@/const/tujuan.constant";

import Pilihan from "../Pilihan";

const ICON: Record<Tujuan, React.ReactNode> = {
  harian: <LuMessageCircle size={20} />,
  kerja: <LuBriefcase size={20} />,
  "luar-negeri": <LuPlane size={20} />,
};

// The goals as option cards: three in a row from 700px, stacked on phones.
const TujuanPilihan = ({
  value,
  onChange,
}: {
  value: Tujuan | null;
  onChange: (t: Tujuan) => void;
}) => (
  <div
    role="group"
    aria-label="Tujuan belajar"
    className="grid gap-2.5 md:grid-cols-3 md:gap-3"
  >
    {TUJUAN.map((t) => (
      <Pilihan
        key={t.id}
        stack
        on={value === t.id}
        onClick={() => onChange(t.id)}
        title={t.label}
        desc={t.desc}
        icon={ICON[t.id]}
      />
    ))}
  </div>
);

export default TujuanPilihan;
