"use client";

import React from "react";

import { SET_ITP, SET_TOEIC } from "@/lib/simulasi/daftar-set";
import { useAccessStore } from "@/stores/useAccessStore";

import Simulasi from "./Simulasi";

// Layar IELTS belum ada, jadi setnya belum dipasang di sini.
const DAFTAR = { itp: SET_ITP, toeic: SET_TOEIC, ielts: [] };

const SimulasiPage = () => {
  const session = useAccessStore((s) => s.session);
  if (!session) return null;
  return (
    <Simulasi
      daftar={DAFTAR}
      owner={session.tokenId ?? `label:${session.label}`}
    />
  );
};

export default SimulasiPage;
