import React from "react";

import { API_AUTH_GOOGLE_TRIAL } from "@/routes";

interface KeCobaProps {
  className?: string;
  children?: React.ReactNode;
}

/** Tombol coba gratis. Di browser dalam aplikasi (kelas `dalam-app`) Google
 * tidak bisa dibuka, jadi tombolnya menuju kotak yang memberi jalan lain. */
const KeCoba = ({
  className = "btn cta",
  children = "Coba gratis",
}: KeCobaProps) => (
  <>
    <a
      className={`${className} biasa`}
      href={API_AUTH_GOOGLE_TRIAL}
      rel="nofollow"
      data-hitung="trial_google"
    >
      {children}
    </a>
    <a className={`${className} dalam`} href="#coba">
      {children}
    </a>
  </>
);

export default KeCoba;
