import { notFound } from "next/navigation";

import SimulasiPage from "@/components/features/simulasi/SimulasiPage";
import { SIMULASI_TAMPIL } from "@/lib/simulasi/daftar-set";

const Page = () => {
  if (!SIMULASI_TAMPIL) notFound();
  return <SimulasiPage />;
};

export default Page;
