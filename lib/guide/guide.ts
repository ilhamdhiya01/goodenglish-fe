import {
  GUIDE_TOURS,
  type GuideId,
  type GuideStep,
  type GuideTour,
} from "@/const/guide.constant";
import { isActivePath } from "@/const/nav.constant";
import { load, save, STORAGE_KEYS } from "@/lib/helpers/storage.helper";

// Panduan: which tour to show, and which tours this token has seen. The
// "seen" map is the `guide` progress doc ({ [tour id]: version }), so it
// follows the token to every device.

// `sapaan`: the day (today()) Gegi's greeting on Rencana was last closed.
type Seen = Partial<Record<GuideId | "sapaan", number>>;

export const seenTours = (): Seen => load<Seen>(STORAGE_KEYS.guide, {});

/** Finished or skipped: either way it doesn't come back (until a new version). */
export const markSeen = (tour: GuideTour) =>
  save(STORAGE_KEYS.guide, { ...seenTours(), [tour.id]: tour.version });

/** Gegi's greeting closed: nothing more until tomorrow. */
export const markSapaan = (day: number) =>
  save(STORAGE_KEYS.guide, { ...seenTours(), sapaan: day });

const unseen = (tour: GuideTour, seen: Seen) =>
  (seen[tour.id] ?? 0) < tour.version;

export const tourById = (id: GuideId) => GUIDE_TOURS.find((t) => t.id === id)!;

/** The page's own tour, if it has one; the most specific path wins. */
export const pageTour = (path: string) =>
  GUIDE_TOURS.filter((t) => t.path && isActivePath(path, t.path)).sort(
    (a, b) => b.path!.length - a.path!.length,
  )[0];

/** The tour to show now, if any: with the Tanya AI panel open only its tour;
 * otherwise the first-visit tour first, then the page's own. */
export const pickTour = ({
  path,
  aiOpen,
  seen,
}: {
  path: string;
  aiOpen: boolean;
  seen: Seen;
}): GuideTour | null => {
  if (aiOpen) {
    const ai = tourById("ai");
    return unseen(ai, seen) ? ai : null;
  }
  const awal = tourById("awal");
  if (unseen(awal, seen)) return awal;
  const page = pageTour(path);
  return page && unseen(page, seen) ? page : null;
};

const shown = (el: Element) => el.getClientRects().length > 0;

/** The tour's steps that can show on this screen, each with its element:
 * the first visible `[data-guide]` of that name. Null until the first
 * step's element is on screen. */
export const visibleSteps = (
  tour: GuideTour,
  root: ParentNode = document,
  isShown: (el: Element) => boolean = shown,
): { step: GuideStep; element?: Element }[] | null => {
  const find = (name: string) =>
    [...root.querySelectorAll(`[data-guide="${name}"]`)].find(isShown);
  const first = tour.steps[0];
  if (first.el && !find(first.el)) return null;
  return tour.steps.flatMap((step) => {
    if (!step.el) return [{ step }];
    const element = find(step.el);
    return element ? [{ step, element }] : [];
  });
};
