import { useCallback, useSyncExternalStore } from "react";

import { installWay, isIos, isIpad } from "@/lib/install/install";
import { useInstallStore } from "@/stores/useInstallStore";

import { useInstallPrompt } from "./useInstallPrompt";

// The device, read once (it doesn't change while the page is open):
// "<ios><ipad><installed>" as 0/1, a primitive so React can compare it.
const readDevice = () => {
  const n = navigator as Navigator & { standalone?: boolean };
  const ios = isIos(n.userAgent, n.platform, n.maxTouchPoints);
  const ipad = isIpad(n.userAgent, n.platform, n.maxTouchPoints);
  const installed =
    window.matchMedia?.("(display-mode: standalone)").matches ||
    n.standalone === true;
  return `${+ios}${+ipad}${+installed}`;
};
const noChange = () => () => {};

/** Whether and how this device can install GoodEnglish, and the action that
 * does it: the browser's prompt, or the iPhone / iPad steps. */
export const useInstallOffer = () => {
  const { canInstall, install } = useInstallPrompt();
  const device = useSyncExternalStore(noChange, readDevice, () => "000");
  const way = installWay({
    canInstall,
    ios: device[0] === "1",
    installed: device[2] === "1",
  });
  const offer = useCallback(() => {
    if (way === "prompt") void install();
    else if (way === "ios") useInstallStore.getState().setIosOpen(true);
  }, [way, install]);
  return { way, ipad: device[1] === "1", offer };
};
