import { API_VITALS } from "@/routes";

// Page speed from learners' browsers, sent once per page load to the BE
// (web_vitals table), so speed work is chosen from real phones. Only the
// path and the device class go along, never who the learner is.

const NAMES = new Set(["LCP", "INP", "CLS", "FCP", "TTFB"]);
const NETS = new Set(["slow-2g", "2g", "3g", "4g"]);

type Nav = Navigator & {
  deviceMemory?: number;
  connection?: { effectiveType?: string };
};

let path: string | null = null;
const latest = new Map<string, number>();
const sent = new Set<string>();

/** Keep a metric's latest value (CLS and INP grow until the page is hidden). */
export const recordVital = (m: { name: string; value: number }) => {
  if (!NAMES.has(m.name) || sent.has(m.name)) return;
  // The page the load started on; later client-side moves don't change it.
  path ??= location.pathname.toLowerCase().slice(0, 60);
  // The BE rejects a page view with a value over a minute (a broken clock).
  latest.set(m.name, Math.min(m.value, 60_000));
};

/** The body for POST /vitals, or null when there is nothing new to send. */
export const vitalsPayload = (nav: Nav = navigator) => {
  if (!path || !latest.size) return null;
  const net = nav.connection?.effectiveType;
  return {
    path,
    memory: nav.deviceMemory,
    cores: nav.hardwareConcurrency || undefined,
    net: net && NETS.has(net) ? net : undefined,
    metrics: [...latest].map(([name, value]) => ({ name, value })),
  };
};

/** Send what was measured; each metric is sent at most once per load. */
export const flushVitals = () => {
  const body = vitalsPayload();
  if (!body) return;
  latest.forEach((_, name) => sent.add(name));
  latest.clear();
  navigator.sendBeacon?.(
    API_VITALS,
    new Blob([JSON.stringify(body)], { type: "application/json" }),
  );
};
