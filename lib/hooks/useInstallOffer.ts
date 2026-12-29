import { useCallback, useSyncExternalStore } from "react";

import { installWay, isIos, isIpad } from "@/lib/install/install";
import { useInstallStore } from "@/stores/useInstallStore";

import { useInstallPrompt } from "./useInstallPrompt";

// The device, read once (it doesn't change while the page is open):
// "<ios><ipad><installed><android>" as 0/1, a primitive so React can compare it.
const readDevice = () => {
  const n = navigator as Navigator & { standalone?: boolean };
  const ios = isIos(n.userAgent, n.platform, n.maxTouchPoints);
  const ipad = isIpad(n.userAgent, n.platform, n.maxTouchPoints);
  const installed =
    window.matchMedia?.("(display-mode: standalone)").matches ||
    n.standalone === true;
  const android = /Android/.test(n.userAgent);
  return `${+ios}${+ipad}${+installed}${+android}`;
};
const noChange = () => () => {};

/** Whether and how this device can install GoodEnglish, and the action that
 * does it: the browser's prompt, or the steps to follow. `way` is null when
 * the browser offers nothing; it may be installed already, so only the menu
 * shows the steps then. */
export const useInstallOffer = () => {
  const { canInstall, install } = useInstallPrompt();
  const device = useSyncExternalStore(noChange, readDevice, () => "0000");
  const way = installWay({
    canInstall,
    ios: device[0] === "1",
    installed: device[2] === "1",
  });
  const offer = useCallback(() => {
    if (way === "prompt") void install();
    else useInstallStore.getState().setOpen(true);
  }, [way, install]);
  const kind =
    device[0] === "1"
      ? device[1] === "1"
        ? "iPad"
        : "iPhone"
      : device[3] === "1"
        ? "Android"
        : "komputer";
  return { way, kind, installed: device[2] === "1", offer } as const;
};
