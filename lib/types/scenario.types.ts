// Skenario percakapan & daftar kesalahan umum.

import type { Tujuan } from "@/const/tujuan.constant";
import type { ScenarioRoleplay } from "@/lib/types/roleplay.types";

export interface Scenario {
  id: string;
  level: string;
  /** Goals it fits (Tujuan belajar); none = every goal. */
  tujuan?: Tujuan[];
  title: string;
  where: string;
  lines: [string, string, string][];
  /** Data "Main peran" (lib/content/roleplay.ts). */
  roleplay?: ScenarioRoleplay;
}

export interface ErrorGroup {
  cat: string;
  lv: string;
  items: [string, string, string][];
}
