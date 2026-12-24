import type { SetToeic } from "@/lib/simulasi/toeic.types";

import { PART1 } from "./part1";
import { PART2 } from "./part2";
import { PART3 } from "./part3";
import { PART4 } from "./part4";
import { PART5 } from "./part5";
import { PART6 } from "./part6";
import { PART7 } from "./part7";

export { LAMA as lama } from "./lama";

export const set: SetToeic = {
  id: "toeic-3",
  part1: PART1,
  part2: PART2,
  part3: PART3,
  part4: PART4,
  part5: PART5,
  part6: PART6,
  part7: PART7,
};
