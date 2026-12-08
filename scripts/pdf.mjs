import { chromium } from "@playwright/test";
const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto("file:///home/sandbox/apps/safqa/docs/brand-manual.html", { waitUntil: "load" });
await page.waitForTimeout(1200);
await page.pdf({ path: "/home/sandbox/apps/safqa/docs/brand-manual.pdf", format: "A4", printBackground: true });
await browser.close();
console.log("pdf ok");
