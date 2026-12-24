import type { SetIbt } from "@/lib/simulasi/ibt.types";

import { D1 } from "./d1";
import { DM } from "./dm";
import { DS } from "./ds";
import { R1 } from "./r1";
import { RM } from "./rm";
import { RS } from "./rs";
import { S } from "./s";
import { W } from "./w";

export { LAMA as lama } from "./lama";

export const set: SetIbt = {
  id: "ibt-3",
  reading: { modul1: R1, mudah: RM, sulit: RS },
  listening: { modul1: D1, mudah: DM, sulit: DS },
  writing: W,
  speaking: S,
};
