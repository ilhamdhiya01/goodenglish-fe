import { clickAccountAction, openApp } from "./support/app";
import { expect, test } from "./support/fixtures";
import { readingSession } from "./support/mock-api";

// Pengaturan › Tujuan belajar (desktop: menu akun dialog; phone: Pengaturan
// screen). The first-run flow itself is in exams.spec.
test("pelajar lama mengganti tujuan lewat Pengaturan", async ({
  page,
  api,
}) => {
  await openApp(page, "/plan");
  await clickAccountAction(page, "Tujuan belajar");
  const save = page.getByRole("button", { name: "Simpan tujuan" });
  await expect(save).toBeDisabled();
  await page.getByRole("button", { name: /Kerja di luar negeri/ }).click();
  await save.click();
  await expect(save).toHaveCount(0);
  await expect
    .poll(() => api.lastPut("plan"))
    .toMatchObject({ tujuan: "luar-negeri" });
});

test.describe("Bacaan ikut tujuan", () => {
  test.use({
    mock: {
      session: readingSession,
      progress: { level: "pre", plan: { tujuan: "kerja" } },
    },
  });

  test("daftar bacaan diminta untuk tujuan pelajar", async ({ page }) => {
    const req = page.waitForRequest((r) => r.url().includes("/reading/texts"));
    await openApp(page, "/reading");
    expect(new URL((await req).url()).searchParams.get("goal")).toBe("kerja");
  });
});
