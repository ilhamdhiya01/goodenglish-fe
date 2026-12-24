import type { SetIelts } from "@/lib/simulasi/ielts.types";

import { A1 } from "./a1";
import { A2 } from "./a2";
import { A3 } from "./a3";
import { L1 } from "./l1";
import { L2 } from "./l2";
import { L3 } from "./l3";
import { L4 } from "./l4";
import { S } from "./s";
import { U1 } from "./u1";
import { U2 } from "./u2";
import { U3 } from "./u3";
import { WA } from "./wa";
import { WU } from "./wu";

export { LAMA as lama } from "./lama";

export const set: SetIelts = {
  id: "ielts-3",
  listening: [L1, L2, L3, L4],
  readingAcademic: [A1, A2, A3],
  readingUmum: [U1, U2, U3],
  writingAcademic: WA,
  writingUmum: WU,
  speaking: S,
};
