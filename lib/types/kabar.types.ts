import type { MenuId } from "./session.types";

/** The page a message opens (BE KABAR_TARGETS); also its path. */
export type KabarTarget = Extract<
  MenuId,
  "plan" | "ngobrol" | "review" | "vocab"
>;

/** A message from the admin, as the learner gets it. */
export interface Kabar {
  id: string;
  title: string;
  body: string;
  target: KabarTarget;
}

export interface KabarOrang {
  id: string;
  label: string;
  admin: boolean;
  /** Devices that allow notifications. */
  devices: number;
}

export interface KabarTerkirim extends Kabar {
  /** null = all learners. */
  toLabel: string | null;
  createdAt: string;
  pushSent: number;
  pushFailed: number;
  recipients: number;
  seen: number;
  removed: boolean;
}

export interface KabarAdmin {
  people: KabarOrang[];
  sent: KabarTerkirim[];
}

export interface KabarKirim extends Omit<Kabar, "id"> {
  /** One token's id; null = all learners. */
  to: string | null;
}
