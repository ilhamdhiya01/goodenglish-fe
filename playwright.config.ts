import { defineConfig, devices } from "@playwright/test";

const PORT = 3100;
const DIST = ".next-e2e";

// E2E runs against a production build with every backend call mocked in the
// browser (e2e/support/mock-api.ts), so no backend is needed — locally or in
// CI. The API base is a same-origin path the mocks intercept.
export default defineConfig({
  testDir: "./e2e",
  globalSetup: "./e2e/global-setup.ts",
  fullyParallel: true,
  // axe on a week of word cards is CPU-heavy; more workers only time out.
  workers: 3,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["list"], ["html", { open: "never" }]] : "list",
  use: {
    baseURL: `http://localhost:${PORT}`,
    // The app's service worker would cache assets between tests.
    serviceWorkers: "block",
    trace: "retain-on-failure",
  },
  projects: [
    {
      name: "mobile",
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 390, height: 844 },
      },
    },
    {
      name: "desktop",
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 1280, height: 800 },
      },
    },
    {
      // Only the visual guard (e2e/visual.spec.ts): the 700–1099px layout.
      name: "tablet",
      testMatch: /visual\.spec\.ts/,
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 820, height: 1180 },
      },
    },
  ],
  // Local guard images for e2e/visual.spec.ts (machine-specific, not committed).
  snapshotPathTemplate: "e2e/__visual__/{projectName}/{arg}{ext}",
  webServer: {
    // Same runtime as the Docker image: the standalone server, with public/
    // and the static folder copied next to it (they aren't part of the bundle).
    command: `pnpm build && cp -r public ${DIST}/standalone/ && cp -r ${DIST}/static ${DIST}/standalone/${DIST}/ && node ${DIST}/standalone/server.js`,
    url: `http://localhost:${PORT}/access`,
    env: {
      NEXT_PUBLIC_API_URL: "/api/v1",
      // Builds the /dev/ui primitive gallery so it can be checked too.
      NEXT_PUBLIC_DEV_UI: "1",
      PORT: String(PORT),
      NEXT_DIST_DIR: DIST,
    },
    reuseExistingServer: !process.env.CI,
    timeout: 300_000,
  },
});
