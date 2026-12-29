import { useCallback, useSyncExternalStore } from "react";

// Chrome/Edge/Android only; not in lib.dom yet.
interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}
declare global {
  interface Window {
    /** The browser's offer, kept by INSTALL_SCRIPT. */
    geInstall?: BeforeInstallPromptEvent | null;
  }
}

const subscribe = (onChange: () => void) => {
  window.addEventListener("ge-install", onChange);
  return () => window.removeEventListener("ge-install", onChange);
};
const read = () => !!window.geInstall;

// "Install GoodEnglish" (PWA). The browser fires `beforeinstallprompt` only
// when the app is installable and not installed yet, so `canInstall` stays
// false on Safari/Firefox and inside the installed app.
export const useInstallPrompt = () => {
  const canInstall = useSyncExternalStore(subscribe, read, () => false);

  const install = useCallback(async () => {
    const event = window.geInstall;
    if (!event) return;
    // A prompt can be shown once; the browser offers a new one if dismissed.
    window.geInstall = null;
    await event.prompt();
    await event.userChoice;
    window.dispatchEvent(new Event("ge-install"));
  }, []);

  return { canInstall, install };
};
