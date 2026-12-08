import { chromium } from "@playwright/test";
const base = "https://safqa-woad.vercel.app";
const pages = [
  ["home", "/"],
  ["browse", "/businesses"],
  ["listing", "/businesses/2bb10b3c-9c4f-4cb1-9aa1-24a09f54568a"],
  ["login", "/login"],
  ["register", "/register"],
  ["notfound", "/businesses/11111111-1111-1111-1111-111111111111"],
];
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
for (const [name, path] of pages) {
  await page.goto(base + path, { waitUntil: "load" });
  await page.waitForTimeout(1200);
  await page.screenshot({ path: `docs/shots/${name}.png`, fullPage: false });
  console.log(name, "ok");
}
await browser.close();
