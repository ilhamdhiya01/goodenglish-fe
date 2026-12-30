import React from "react";

import Logo from "@/components/brand/Logo";
import { ROUTES } from "@/routes";

const Kepala = () => (
  <header className="papan">
    <div className="wrap">
      <a
        className="logo"
        href={ROUTES.ROOT}
        aria-label="GoodEnglish, ke halaman depan"
      >
        <Logo />
      </a>
      <a className="masuk" href={ROUTES.ACCESS}>
        Masuk
      </a>
    </div>
  </header>
);

export default Kepala;
