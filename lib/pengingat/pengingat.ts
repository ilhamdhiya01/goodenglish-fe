// "Pengingat belajar": one push notification a day at a chosen hour, sent by
// the backend only while the day isn't safe for the streak yet.
import { NUDGE_SNOOZE_DAYS } from "@/lib/install/install";
import type { SessionData } from "@/lib/types/session.types";
import { deletePengingat, putPengingat } from "@/services/pengingat.service";
import {
  type PengingatSaved,
  usePengingatStore,
} from "@/stores/usePengingatStore";

export const JAM_PENGINGAT = [7, 12, 17, 19, 21];
export const JAM_BAWAAN = 19;

export const jamLabel = (jam: number) => `${String(jam).padStart(2, "0")}.00`;

/** This browser can receive push (iPhone: only once installed). */
export const bisaPush = () =>
  "Notification" in window &&
  "PushManager" in window &&
  "serviceWorker" in navigator;

/** Rencana's offer, unless put off in the last week. */
export const tawarDue = ({ nanti }: PengingatSaved, today: number) =>
  nanti === undefined || today - nanti >= NUDGE_SNOOZE_DAYS;

/** Subscribes this browser (or finds its subscription) and saves the hour. */
export const daftarPengingat = async (pushKey: string, hour: number) => {
  // `ready` never settles without a worker (next dev, a failed register).
  if (!(await navigator.serviceWorker.getRegistration()))
    throw new Error("no_service_worker");
  const { pushManager } = await navigator.serviceWorker.ready;
  const options = { userVisibleOnly: true, applicationServerKey: pushKey };
  const sub = await pushManager.subscribe(options).catch(async () => {
    // Subscribed with an older server key: start over.
    await (await pushManager.getSubscription())?.unsubscribe();
    return pushManager.subscribe(options);
  });
  const { endpoint, keys } = sub.toJSON();
  await putPengingat({
    endpoint: endpoint!,
    keys: { p256dh: keys!.p256dh, auth: keys!.auth },
    hour,
  });
};

export const lepasPengingat = async () => {
  await deletePengingat();
  const reg = await navigator.serviceWorker.getRegistration();
  await (await reg?.pushManager.getSubscription())?.unsubscribe();
};

/** At every start: tells the server again, if it is on for this token. */
export const sinkronPengingat = async ({ tokenId, pushKey }: SessionData) => {
  const { saved } = usePengingatStore.getState();
  if (
    !pushKey ||
    saved.jam === undefined ||
    saved.tokenId !== tokenId ||
    !bisaPush() ||
    Notification.permission !== "granted"
  )
    return;
  // Offline or refused: the next start tries again.
  await daftarPengingat(pushKey, saved.jam).catch(() => {});
};
