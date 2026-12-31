import { default as AdminShell } from "./AdminShell";
import { default as AiSettingsCard } from "./AiSettingsCard";
import { default as LandingSummary } from "./LandingSummary";
import { default as LearnerOverview } from "./LearnerOverview";
import { default as ListeningManager } from "./ListeningManager";
import { default as PesanManager } from "./PesanManager";
import { default as PetaMingguManager } from "./PetaMingguManager";
import { default as ReadingManager } from "./ReadingManager";
import { default as SharedWordManager } from "./SharedWordManager";
import { default as TokenManager } from "./TokenManager";
import { default as WordMeaningManager } from "./WordMeaningManager";
import { default as WordNoteManager } from "./WordNoteManager";

export const Admin = {
  AdminShell,
  AiSettingsCard,
  LandingSummary,
  LearnerOverview,
  ListeningManager,
  PesanManager,
  PetaMingguManager,
  ReadingManager,
  TokenManager,
  SharedWordManager,
  WordMeaningManager,
  WordNoteManager,
} as const;
