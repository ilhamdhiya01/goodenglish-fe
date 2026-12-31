import type { Page } from "@playwright/test";

import { clickAccountAction, openApp } from "./support/app";
import { expect, test } from "./support/fixtures";
import { fullSession, lapor } from "./support/mock-api";

// "Pengingat belajar": the choice in Pengaturan, Rencana's offer from
// the first visit, and the service worker's notification. Headless Chromium has
// no push service, so a fake subscription stands in for it.

const ENDPOINT = "https://fcm.googleapis.com/fcm/send/e2e";
const keys = { p256dh: "BNc", auth: "tBH" };
const body = (hour: number) => ({ endpoint: ENDPOINT, keys, hour });
const session = { ...fullSession, tokenId: "t-e2e", pushKey: "BKey" };

/** `answer` = what the learner says to the browser's question. */
const fakePush = (page: Page, answer: NotificationPermission = "granted") =>
  page.addInitScript(
    ([endpoint, k, said]) => {
      const N = { permission: sessionStorage.getItem("izin") ?? "default" };
      Object.assign(N, {
        requestPermission: async () => {
          sessionStorage.setItem("izin", said);
          return (N.permission = said);
        },
      });
      Object.defineProperty(window, "Notification", { value: N });
      const sub = {
        toJSON: () => ({ endpoint, keys: k }),
        unsubscribe: async () => true,
      };
      const reg = {
        pushManager: {
          subscribe: async () => sub,
          getSubscription: async () => sub,
        },
      };
      Object.defineProperty(navigator, "serviceWorker", {
        value: {
          register: async () => reg,
          getRegistration: async () => reg,
          ready: Promise.resolve(reg),
        },
      });
    },
    [ENDPOINT, keys, answer] as const,
  );

test("server tanpa kunci push: tidak ditawarkan", async ({ page }) => {
  await fakePush(page);
  await openApp(page, "/plan");
  if (page.viewportSize()!.width < 700)
    await page.getByRole("button", { name: "Lainnya" }).click();
  else await page.getByRole("button", { name: "Menu akun" }).click();
  await expect(page.getByText("Kecepatan suara")).toBeVisible();
  await expect(page.getByText("Pengingat belajar")).toHaveCount(0);
});

test.describe("Pengaturan", () => {
  test.use({ mock: { session } });

  test("nyalakan, ganti jam, tersambung lagi saat dibuka, matikan", async ({
    page,
    api,
  }) => {
    await fakePush(page);
    await openApp(page, "/plan");
    await clickAccountAction(page, "Pengingat belajar");
    const dialog = page.getByRole("dialog", { name: "Pengingat belajar" });
    const pill = (name: string) => dialog.getByRole("button", { name });
    await expect(pill("Mati")).toHaveAttribute("aria-pressed", "true");
    await pill("19.00").click();
    await expect(pill("19.00")).toHaveAttribute("aria-pressed", "true");
    await pill("07.00").click();
    await expect(pill("07.00")).toHaveAttribute("aria-pressed", "true");
    expect(api.pengingat).toEqual([body(19), body(7)]);

    // The next start tells the server again (a new sign-in, a new day).
    await page.reload();
    await expect.poll(() => api.pengingat.length).toBe(3);
    expect(api.pengingat[2]).toEqual(body(7));

    await clickAccountAction(page, "Pengingat belajar");
    await pill("Mati").click();
    await expect(pill("Mati")).toHaveAttribute("aria-pressed", "true");
    expect(api.pengingat[3]).toBe("DELETE");
  });

  test("izin ditolak: dijelaskan, tidak ada yang disimpan", async ({
    page,
    api,
  }) => {
    await fakePush(page, "denied");
    await openApp(page, "/plan");
    await clickAccountAction(page, "Pengingat belajar");
    const dialog = page.getByRole("dialog", { name: "Pengingat belajar" });
    await dialog.getByRole("button", { name: "19.00" }).click();
    await expect(dialog).toContainText("diblokir di perangkat ini");
    expect(api.pengingat).toEqual([]);
  });
});

test.describe("iPhone, belum dipasang", () => {
  test.use({
    mock: { session },
    userAgent:
      "Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1",
  });

  test("pengingat menunjukkan cara memasang", async ({ page }) => {
    test.skip(page.viewportSize()!.width >= 700, "an iPhone is a phone");
    await page.addInitScript(() =>
      Reflect.deleteProperty(window, "PushManager"),
    );
    await openApp(page, "/plan");
    await clickAccountAction(page, "Pengingat belajar");
    await page
      .getByRole("dialog", { name: "Pengingat belajar" })
      .getByRole("button", { name: "Cara memasang" })
      .click();
    await expect(
      page.getByRole("dialog", { name: "Pasang di iPhone" }),
    ).toBeVisible();
  });
});

test.describe("pertama kali masuk", () => {
  test.use({ mock: { session, progress: {} } });

  test("setelah alur pembuka Gegi langsung menawarkan; satu ketukan menyala", async ({
    page,
    api,
  }) => {
    await fakePush(page);
    await openApp(page, "/plan");
    await page.getByRole("button", { name: "Lewati sisanya" }).click();
    const offer = page.getByRole("region", { name: "Nyalakan pengingat" });
    await expect(offer).toContainText("jam 19.00");
    // Nothing is asked or saved before the tap.
    expect(await page.evaluate(() => Notification.permission)).toBe("default");
    expect(api.pengingat).toEqual([]);
    await offer.getByRole("button", { name: "Ingatkan aku" }).click();
    await expect(offer).toHaveCount(0);
    expect(api.pengingat).toEqual([body(19)]);
  });

  test("izin browser ditolak: tawaran hilang, tidak ada yang disimpan", async ({
    page,
    api,
  }) => {
    await fakePush(page, "denied");
    await openApp(page, "/plan");
    await page.getByRole("button", { name: "Lewati sisanya" }).click();
    const offer = page.getByRole("region", { name: "Nyalakan pengingat" });
    await offer.getByRole("button", { name: "Ingatkan aku" }).click();
    await expect(offer).toHaveCount(0);
    expect(api.pengingat).toEqual([]);
  });
});

test.describe("hari selesai", () => {
  const SATURDAY = "2026-11-14T09:00:00";
  const SAT = Math.floor(Date.parse(SATURDAY) / 86_400_000);
  test.use({
    mock: {
      session,
      progress: { level: "pre", weeks: { pre: "1" } },
      // A Saturday has one step: Ulang.
      laporan: Array.from({ length: 20 }, () =>
        lapor("kartu_diulang", SAT, { kartu: "kata", benar: true }),
      ),
    },
  });
  const offer = (page: Page) =>
    page.getByRole("region", { name: "Nyalakan pengingat" });
  const done = (page: Page) =>
    page.getByRole("status").filter({ hasText: /beres! Streak/ });

  test("Gegi menawarkan pengingat; Ingatkan aku menyalakannya", async ({
    page,
    api,
  }) => {
    await page.clock.install({ time: new Date(SATURDAY) });
    await fakePush(page);
    await openApp(page, "/plan");
    await expect(offer(page)).toContainText("beres!");
    await expect(done(page)).toHaveCount(0);
    await offer(page).getByRole("button", { name: "Ingatkan aku" }).click();
    await expect(offer(page)).toHaveCount(0);
    await expect(done(page)).toBeVisible();
    expect(api.pengingat).toEqual([body(19)]);
  });

  test("Nanti saja: balon biasa, tidak ditawarkan lagi", async ({
    page,
    api,
  }) => {
    await page.clock.install({ time: new Date(SATURDAY) });
    await fakePush(page);
    await openApp(page, "/plan");
    await offer(page).getByRole("button", { name: "Nanti saja" }).click();
    await expect(done(page)).toBeVisible();
    await page.reload();
    await expect(done(page)).toBeVisible();
    await expect(offer(page)).toHaveCount(0);
    expect(api.pengingat).toEqual([]);
  });
});

test.describe("service worker", () => {
  test.use({ mock: { session: null }, serviceWorkers: "allow" });

  test("push dari server tampil sebagai notifikasi", async ({
    page,
    context,
    baseURL,
  }) => {
    const cdp = await context.newCDPSession(page);
    const id = new Promise<string>((resolve) =>
      cdp.on("ServiceWorker.workerRegistrationUpdated", (e) => {
        const [reg] = e.registrations;
        if (reg) resolve(reg.registrationId);
      }),
    );
    await cdp.send("ServiceWorker.enable");
    await page.goto("/access");
    await page.evaluate(async () => {
      await navigator.serviceWorker.ready;
    });
    // Playwright's headless shell always refuses notifications: record the
    // call instead of showing it.
    const [worker] = context.serviceWorkers();
    await worker.evaluate(() => {
      const w = self as unknown as {
        shown: unknown[];
        registration: ServiceWorkerRegistration;
      };
      w.shown = [];
      w.registration.showNotification = async (title, o) => {
        w.shown.push([title, o?.body, o?.tag]);
      };
    });
    await cdp.send("ServiceWorker.deliverPushMessage", {
      origin: baseURL!,
      registrationId: await id,
      data: JSON.stringify({ title: "Streak 3 harimu", body: "Yuk." }),
    });
    await expect
      .poll(() =>
        worker.evaluate(() => (self as unknown as { shown: unknown[] }).shown),
      )
      .toEqual([["Streak 3 harimu", "Yuk.", "pengingat"]]);

    // The admin's message: its own tag, and the page it opens.
    await cdp.send("ServiceWorker.deliverPushMessage", {
      origin: baseURL!,
      registrationId: await id,
      data: JSON.stringify({
        title: "Halo",
        body: "Kabar.",
        tag: "kabar",
        url: "/ngobrol",
      }),
    });
    await expect
      .poll(() =>
        worker.evaluate(() =>
          (self as unknown as { shown: unknown[] }).shown.at(-1),
        ),
      )
      .toEqual(["Halo", "Kabar.", "kabar"]);
    const klik = (url?: string, terbuka = true) =>
      worker.evaluate(
        async ([url, terbuka]) => {
          const log: unknown[] = [];
          const w = self as unknown as {
            clients: { matchAll: unknown; openWindow: unknown };
          };
          const tab = {
            focus: async () => log.push("fokus"),
            navigate: async (u: string) => log.push(u),
          };
          w.clients.matchAll = async () => (terbuka ? [tab] : []);
          w.clients.openWindow = async (u: string) => log.push(`buka ${u}`);
          const e = new Event("notificationclick");
          let selesai: Promise<unknown> = Promise.resolve();
          Object.assign(e, {
            notification: { close: () => {}, data: { url } },
            waitUntil: (p: Promise<unknown>) => (selesai = p),
          });
          self.dispatchEvent(e);
          await selesai;
          return log;
        },
        [url, terbuka] as const,
      );
    expect(await klik("/ngobrol")).toEqual(["fokus", "/ngobrol"]);
    expect(await klik("/ngobrol", false)).toEqual(["buka /ngobrol"]);
    // The reminder leaves an open app where it was.
    expect(await klik()).toEqual(["fokus"]);
    expect(await klik(undefined, false)).toEqual(["buka /plan"]);
  });
});
