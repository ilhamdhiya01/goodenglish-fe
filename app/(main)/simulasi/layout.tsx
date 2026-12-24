import { notFound } from "next/navigation";

import SimulasiPage from "@/components/features/simulasi/SimulasiPage";
import { SIMULASI_TAMPIL } from "@/lib/simulasi/daftar-set";

// Menunya di layout, bukan di halaman, supaya tidak dibongkar saat alamatnya
// berganti: penilaian AI yang berjalan akan terputus. Layar yang tampil diatur
// useLayar.
const Layout = ({ children }: { children: React.ReactNode }) => {
  if (!SIMULASI_TAMPIL) notFound();
  return (
    <>
      <SimulasiPage />
      {children}
    </>
  );
};

export default Layout;
