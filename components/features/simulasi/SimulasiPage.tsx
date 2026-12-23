"use client";

import React from "react";

import { SET_ITP } from "@/lib/simulasi/daftar-set";
import { useAccessStore } from "@/stores/useAccessStore";

import Simulasi from "./Simulasi";

const SimulasiPage = () => {
  const session = useAccessStore((s) => s.session);
  if (!session) return null;
  return (
    <Simulasi
      daftar={SET_ITP}
      owner={session.tokenId ?? `label:${session.label}`}
    />
  );
};

export default SimulasiPage;
