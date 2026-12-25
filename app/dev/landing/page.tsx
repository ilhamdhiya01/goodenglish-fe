import { notFound } from "next/navigation";

import Landing from "@/components/features/landing/Landing";
import { DATA_PEMILIK, type DataPemilik } from "@/const/kontak.constant";

// Landing page dalam keadaan yang tidak tampil di `/`: ?simulasi=mati atau
// ?data=contoh. Hanya di `next dev`, atau build dengan NEXT_PUBLIC_DEV_UI=1 (e2e).

const CONTOH: DataPemilik = {
  wa: "620000000000",
  biaya: "contoh biaya",
  masaBerlaku: "contoh masa berlaku",
  lamaBalasan: "contoh lama balasan",
  pembuat: { nama: "Contoh Nama", cerita: "Contoh cerita singkat.", foto: "" },
  privasi: "Contoh penanggung jawab dan kontaknya.",
};

const DevLandingPage = async ({
  searchParams,
}: {
  searchParams: Promise<{ simulasi?: string; data?: string }>;
}) => {
  if (
    process.env.NODE_ENV !== "development" &&
    process.env.NEXT_PUBLIC_DEV_UI !== "1"
  ) {
    notFound();
  }
  const { simulasi, data } = await searchParams;
  return (
    <Landing
      data={data === "contoh" ? CONTOH : DATA_PEMILIK}
      simulasi={simulasi !== "mati"}
    />
  );
};

export default DevLandingPage;
