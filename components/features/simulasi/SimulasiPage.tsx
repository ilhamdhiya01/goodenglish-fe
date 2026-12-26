"use client";

import React from "react";

import {
  SET_IBT,
  SET_IELTS,
  SET_ITP,
  SET_TOEIC,
} from "@/lib/simulasi/daftar-set";
import { useAccessStore } from "@/stores/useAccessStore";

import Simulasi from "./Simulasi";

const DAFTAR = {
  itp: SET_ITP,
  toeic: SET_TOEIC,
  ielts: SET_IELTS,
  ibt: SET_IBT,
};

const SimulasiPage = () => {
  const session = useAccessStore((s) => s.session);
  if (!session) return null;
  return (
    <Simulasi
      daftar={DAFTAR}
      owner={session.tokenId ?? `label:${session.label}`}
      ai={session.menus.includes("ai")}
    />
  );
};

export default SimulasiPage;
