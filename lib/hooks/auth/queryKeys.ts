export const authKeys = {
  all: ["auth"] as const,
  session: () => [...authKeys.all, "session"] as const,
  trial: () => [...authKeys.all, "trial"] as const,
  providers: () => [...authKeys.all, "providers"] as const,
};
