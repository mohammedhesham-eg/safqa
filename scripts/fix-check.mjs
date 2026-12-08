import { chromium } from "@playwright/test";
const base = "https://safqa-woad.vercel.app";
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
await page.goto(base + "/", { waitUntil: "load" });
await page.waitForTimeout(2000);
await page.screenshot({ path: "docs/shots/guest-home.png", fullPage: true });
const home = await page.innerText("body");
await page.goto(base + "/businesses", { waitUntil: "load" });
await page.waitForTimeout(2000);
await page.screenshot({ path: "docs/shots/guest-businesses.png" });
const img = await page.locator("a[href^='/businesses/'] img").first().getAttribute("src");
console.log(JSON.stringify({
  hasLatest: home.includes("آخر البيزنسات المعروضة"),
  hasSteps: home.includes("بتشتغل إزاي"),
  hasCta: home.includes("اتفرج على"),
  header: home.split("\n").slice(0, 6),
  cardImg: (img || "").slice(-40),
}, null, 1));
await browser.close();
