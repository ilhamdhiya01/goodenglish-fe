// The app's two voices (US English): everything is read by the woman's;
// a dialogue's man speaks with the man's. One voice per gender, so every
// learner hears, and the server shares, the same audio. The names are the
// ones GET /tts knows; which engine speaks them is the server's choice.
export const VOICE_F = "af_heart";
export const VOICE_M = "am_michael";

// Slowest pace asked of the server: below it a voice adds sounds of its own.
// Slower lines are made at this pace and stretched (lib/tts/stretch).
export const CLEAN_SPEED = 0.8;

// Speaking speeds offered to learners; a voice's natural pace is 1.
export const SPEEDS = [
  [0.95, "Normal"],
  [0.6, "Pelan"],
] as const;
