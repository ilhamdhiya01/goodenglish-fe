import { createRequire } from "module";
const require = createRequire("__FE__/package.json");
const { chromium } = require("@playwright/test");
const out = process.argv[2];
const b = await chromium.launch();
for (const [w, h, x] of [
  [390, 844, "H"],
  [1280, 800, "D"],
])
  for (const [versi] of [["academic"], ["umum"]]) {
    const ctx = await b.newContext({
      viewport: { width: w, height: h },
      reducedMotion: "reduce",
      serviceWorkers: "block",
      hasTouch: x === "H",
    });
    await ctx.addCookies([
      { name: "session", value: "e2e", url: "http://localhost:3002" },
    ]);
    const p = await ctx.newPage();
    const g = [];
    p.on("pageerror", (e) => g.push(e.message));
    p.on(
      "console",
      (m) =>
        m.type() === "error" &&
        !/Failed to load|ERR_FAILED/.test(m.text()) &&
        g.push(m.text().slice(0, 200)),
    );
    await p.route("**/api/v1/**", (r) => r.abort());
    await p.goto(`http://localhost:3002/dev/simulasi?tes=ielts&versi=${versi}`);
    await p.waitForTimeout(5000);
    let n = 0;
    const s = async (t) => {
      await p.addStyleTag({ content: "nextjs-portal{display:none!important}" });
      await p.screenshot({ path: `${out}/${versi}-${n++}-${t}-${x}.png` });
    };
    const klik = async (r) => {
      await p
        .getByRole("button", { name: r })
        .first()
        .click({ timeout: 9000 })
        .catch((e) => g.push("KLIK " + r + " " + e.message.split("\n")[0]));
    };
    if (versi === "academic") {
      await p
        .getByRole("button", { name: "Listening", exact: true })
        .first()
        .click();
      await p.waitForTimeout(2500);
      await s("suara");
      await klik(/Mulai Listening/);
      await p.waitForTimeout(1500);
      await s("dengar1");
      await klik(/^Part 2/);
      await p.waitForTimeout(700);
      await s("dengar2");
      await klik(/^Part 3/);
      await p.waitForTimeout(500);
      await s("dengar3");
      await klik(/Review/);
      await p.waitForTimeout(500);
      await s("tinjauL");
      await p.goto(
        `http://localhost:3002/dev/simulasi?tes=ielts&versi=${versi}`,
      );
      await p.waitForTimeout(2500);
    }
    await p
      .getByRole("button", { name: "Reading", exact: true })
      .first()
      .click();
    await p.waitForTimeout(2000);
    await s("sebelum");
    await klik(/Mulai Reading/);
    await p.waitForTimeout(1200);
    for (const k of [1, 2, 3]) {
      if (k > 1) await klik(new RegExp(`^Part ${k}`));
      await p.waitForTimeout(700);
      await s("baca" + k);
    }
    await klik(/Review/);
    await p.waitForTimeout(500);
    await s("tinjau");
    await klik(/^Finish/);
    await p.waitForTimeout(600);
    await s("selesai");
    console.log(versi, x, g);
    await ctx.close();
  }
await b.close();
