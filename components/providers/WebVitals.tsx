"use client";

import { useReportWebVitals } from "next/web-vitals";
import { useEffect } from "react";

import { flushVitals, recordVital } from "@/lib/helpers/web-vitals.helper";

// Measures page speed (Core Web Vitals) and sends it when the page is hidden:
// the moment CLS and INP are final, and the last one a phone reliably runs.
const WebVitals = () => {
  useReportWebVitals(recordVital);
  // Registered after the hook's own listeners, so this runs after they have
  // reported their final values.
  useEffect(() => {
    const onHide = () => {
      if (document.visibilityState === "hidden") flushVitals();
    };
    document.addEventListener("visibilitychange", onHide);
    return () => document.removeEventListener("visibilitychange", onHide);
  }, []);
  return null;
};

export default WebVitals;
