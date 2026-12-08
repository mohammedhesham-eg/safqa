import { chromium } from "@playwright/test";
import { readFileSync } from "node:fs";
const c = Object.fromEntries(readFileSync("/tmp/safqa-judge.txt","utf8").trim().split("\n").map(l=>l.split("=")));
const base = "https://safqa-woad.vercel.app";
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
await page.goto(base + "/login", { waitUntil: "load" });
await page.fill("#email", c.email);
await page.fill("#password", c.password);
await page.getByRole("button", { name: /دخول/ }).last().click();
await page.waitForTimeout(4500);
const afterLogin = page.url();
await page.goto(base + "/admin", { waitUntil: "load" });
await page.waitForTimeout(1500);
const adminText = await page.innerText("body");
await page.screenshot({ path: "docs/shots/judge-admin.png" });
await page.goto(base + "/admin/requests", { waitUntil: "load" });
await page.waitForTimeout(1500);
const reqText = await page.innerText("body");
console.log(JSON.stringify({
  afterLogin,
  adminOk: adminText.includes("لوحة الأدمن"),
  numbers: adminText.replace(/\s+/g," ").slice(0, 160),
  requestsOk: reqText.includes("طلبات الشراء"),
  hasRealRequest: reqText.includes("Cafe in Maadi"),
}, null, 1));
await browser.close();
