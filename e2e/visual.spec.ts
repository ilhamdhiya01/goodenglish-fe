import { expect, test } from "./support/fixtures";
import { openScreen, SCREENS } from "./support/screens";

// Guard for the phone redesign (docs/redesign/mock): tablet and desktop
// must stay pixel-identical. The images are taken once from `main` on this
// machine (VISUAL=1 pnpm e2e:visual --update-snapshots) and never updated
// while the redesign is in progress. Phones change on purpose, so the
// mobile project is not checked here.
const on = !!process.env.VISUAL;
// One fixed "now" for the browser and the mock data, so dates don't drift.
if (on) process.env.E2E_NOW ??= "2026-12-03T03:00:00.000Z";

test.describe("visual", () => {
  test.skip(!on, "set VISUAL=1 to compare tablet and desktop");

  for (const s of SCREENS) {
    test.describe(s.name, () => {
      if (s.mock) test.use({ mock: s.mock });

      test(`unchanged ${s.name}`, async ({ page }, info) => {
        test.skip(info.project.name === "mobile", "phones change on purpose");
        test.setTimeout(90_000);
        await page.clock.setFixedTime(new Date(process.env.E2E_NOW!));
        await openScreen(page, s);
        // A setup click can scroll the page (Playwright scrolls the button into
        // view), which moves the fixed bars: start at the top.
        await page.evaluate(() => window.scrollTo(0, 0));
        // Same 3000px cut as the comparison screenshots (e2e/screens.spec.ts).
        // Shorter pages get no clip: Playwright then sizes the shot itself and
        // retakes it until two match, which catches a page still growing.
        const tall = await page.evaluate(
          () => document.documentElement.scrollHeight > 3000,
        );
        const width = page.viewportSize()!.width;
        await expect(page).toHaveScreenshot(`${s.name}.png`, {
          ...(s.viewport
            ? {}
            : {
                fullPage: true,
                ...(tall && { clip: { x: 0, y: 0, width, height: 3000 } }),
              }),
          animations: "disabled",
          caret: "hide",
          maxDiffPixels: 0,
        });
      });
    });
  }
});
