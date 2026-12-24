import { createRequire } from "module";
const require = createRequire("__FE__/package.json");
const { chromium } = require("@playwright/test");
const out = "ws";
const b = await chromium.launch({
  args: [
    "--use-fake-ui-for-media-stream",
    "--use-fake-device-for-media-stream",
    "--autoplay-policy=no-user-gesture-required",
  ],
});
for (const [w, h, x] of [
  [390, 844, "H"],
  [1280, 800, "D"],
]) {
  const buka = async (versi) => {
    const ctx = await b.newContext({
      viewport: { width: w, height: h },
      reducedMotion: "reduce",
      serviceWorkers: "block",
      permissions: ["microphone"],
      hasTouch: x === "H",
    });
    await ctx.addCookies([
      { name: "session", value: "e2e", url: "http://localhost:3002" },
    ]);
    const p = await ctx.newPage();
    p.on("pageerror", (e) => console.log("GALAT", e.message));
    await p.route("**/api/v1/**", (r) => r.abort());
    await p.goto(`http://localhost:3002/dev/simulasi?tes=ielts&versi=${versi}`);
    await p.waitForTimeout(4500);
    return p;
  };
  const s = async (p, t) => {
    await p.addStyleTag({ content: "nextjs-portal{display:none!important}" });
    await p.screenshot({ path: `${out}/${t}-${x}.png` });
  };
  const k = async (p, r, ke = 0) => {
    await p
      .getByRole("button", { name: r })
      .nth(ke)
      .click({ timeout: 9000 })
      .catch((e) => console.log("KLIK", r, e.message.split("\n")[0]));
  };
  for (const v of ["academic", "umum"]) {
    const p = await buka(v);
    await k(p, "Writing");
    await p.waitForTimeout(1800);
    await s(p, v + "-tulis1");
    if (x === "H") {
      await p.getByText("Your answer", { exact: true }).first().click();
      await p.waitForTimeout(300);
    }
    await p
      .locator("textarea")
      .first()
      .fill(
        "The line chart compares how people in one city travelled to work by train and by bus from 1995 to 2025.\n\nOverall, the two forms of transport moved in opposite directions.",
      );
    await p.waitForTimeout(400);
    await s(p, v + "-tulis1isi");
    await k(p, /^Part 2/);
    await p.waitForTimeout(500);
    await s(p, v + "-tulis2");
    await k(p, /^Finish/);
    await p.waitForTimeout(900);
    await s(p, v + "-selesai");
    await p.context().close();
  }
  const p = await buka("academic");
  await k(p, "Speaking");
  await p.waitForTimeout(1800);
  await s(p, "mik");
  console.log(
    (await p.getByRole("button").allInnerTexts()).slice(-8).join("|"),
  );
  await k(p, /Izinkan|Rekam|Coba/);
  await p.waitForTimeout(3500);
  await s(p, "mik2");
  await k(p, /Berhenti|Selesai/).catch(() => 0);
  await k(p, /Mulai Speaking/);
  await p.waitForTimeout(1500);
  await s(p, "tanya");
  for (let i = 0; i < 40; i++) {
    if (await p.getByText("Time to prepare").count()) break;
    const n = p.getByRole("button", { name: /Next question/ });
    if (await n.count()) {
      if (i < 6) await s(p, "jawab");
      await n.click().catch(() => 0);
    }
    await p.waitForTimeout(900);
  }
  await s(p, "siap");
  await k(p, /Start speaking/);
  await p.waitForTimeout(2500);
  await s(p, "bicara");
  await p.context().close();
}
await b.close();
