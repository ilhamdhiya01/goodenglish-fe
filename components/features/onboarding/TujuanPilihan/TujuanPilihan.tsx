import { TUJUAN, type Tujuan } from "@/const/tujuan.constant";

import type { NamaIlustrasi } from "../Ilustrasi";
import Pilihan from "../Pilihan";

const GAMBAR: Record<Tujuan, NamaIlustrasi> = {
  harian: "harian",
  kerja: "kerja",
  "luar-negeri": "luar-negeri",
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
        gambar={GAMBAR[t.id]}
      />
    ))}
  </div>
);

export default TujuanPilihan;
