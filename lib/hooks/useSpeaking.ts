import { useSyncExternalStore } from "react";

import {
  preparingText,
  speakingText,
  subscribeSpeaking,
} from "@/lib/helpers/speech.helper";

/** True while exactly this text is being read aloud. */
export const useSpeaking = (text?: string) =>
  useSyncExternalStore(
    subscribeSpeaking,
    () => !!text && speakingText() === text,
    () => false,
  );

/** True while this text's audio is being made (or the voice is loading). */
export const usePreparing = (text?: string) =>
  useSyncExternalStore(
    subscribeSpeaking,
    () => !!text && preparingText() === text,
    () => false,
  );

/** The voice right now, whatever the text: "playing", "preparing" or null.
 * For play buttons that start a whole dialogue (several texts). */
export const useVoicePhase = (): "playing" | "preparing" | null =>
  useSyncExternalStore(
    subscribeSpeaking,
    () =>
      speakingText() !== null
        ? "playing"
        : preparingText() !== null
          ? "preparing"
          : null,
    () => null,
  );
