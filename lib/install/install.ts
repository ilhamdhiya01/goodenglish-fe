// "Pasang aplikasi" (PWA): how this device can install GoodEnglish, and when
// Rencana's card asks. Pure, so it can be tested without a browser.

/** prompt: the browser's own install (Chrome, Edge, Android); ios: Safari's
 * "Tambahkan ke Layar Utama", explained step by step. */
export type InstallWay = "prompt" | "ios";

export const installWay = ({
  canInstall,
  ios,
  installed,
}: {
  canInstall: boolean;
  ios: boolean;
  installed: boolean;
}): InstallWay | null =>
  installed ? null : canInstall ? "prompt" : ios ? "ios" : null;

// Inline in <head> (app/layout.tsx): Chrome offers its install once per page
// load, often before React runs or on a page without the menu (/, /access),
// so it is kept on window for useInstallPrompt.
export const INSTALL_SCRIPT = `addEventListener("beforeinstallprompt",function(e){e.preventDefault();window.geInstall=e;dispatchEvent(new Event("ge-install"))});addEventListener("appinstalled",function(){window.geInstall=null;dispatchEvent(new Event("ge-install"))})`;

/** iPadOS calls itself a Mac; its touch screen gives it away. */
export const isIpad = (ua: string, platform: string, touchPoints: number) =>
  /iPad/.test(ua) || (platform === "MacIntel" && touchPoints > 1);

export const isIos = (ua: string, platform: string, touchPoints: number) =>
  /iPhone|iPod/.test(ua) || isIpad(ua, platform, touchPoints);

/** "Nanti saja" hides Rencana's card for this many days. */
export const NUDGE_SNOOZE_DAYS = 7;

/** Days (dayOf) this device first opened Rencana and last said "Nanti saja". */
export interface NudgeState {
  first?: number;
  later?: number;
}

/** From the second day of use, unless put off in the last week. */
export const nudgeDue = (s: NudgeState, today: number) =>
  s.first !== undefined &&
  today > s.first &&
  (s.later === undefined || today - s.later >= NUDGE_SNOOZE_DAYS);

// Kept on this device only: installing is per device, not per token.
const KEY = "ge-install-v1";

export const readNudge = (): NudgeState => {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "{}") as NudgeState;
  } catch {
    return {};
  }
};

export const writeNudge = (s: NudgeState) => {
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
  } catch {
    // Private mode: the card simply asks again.
  }
};
