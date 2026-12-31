import { default as AdminShell } from "./AdminShell";
import { default as AiSettingsCard } from "./AiSettingsCard";
import { default as BacaanAdmin } from "./BacaanAdmin";
import { default as LandingSummary } from "./LandingSummary";
import { default as LearnerOverview } from "./LearnerOverview";
import { default as ListeningManager } from "./ListeningManager";
import { default as PesanManager } from "./PesanManager";
import { default as PetaMingguManager } from "./PetaMingguManager";
import { default as TokenManager } from "./TokenManager";

export const Admin = {
  AdminShell,
  AiSettingsCard,
  BacaanAdmin,
  LandingSummary,
  LearnerOverview,
  ListeningManager,
  PesanManager,
  PetaMingguManager,
  TokenManager,
} as const;
