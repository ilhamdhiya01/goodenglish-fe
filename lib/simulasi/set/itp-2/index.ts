import type { SetItp } from "@/lib/simulasi/simulasi.types";

import { LISTENING } from "./listening";
import { READING } from "./reading";
import { STRUCTURE } from "./structure";

export { LAMA as lama } from "./lama";

export const set: SetItp = {
  id: "itp-2",
  listening: LISTENING,
  structure: STRUCTURE,
  reading: READING,
};
