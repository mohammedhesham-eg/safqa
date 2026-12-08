import { chromium } from "@playwright/test";
import { readFileSync } from "node:fs";
const base = "https://safqa-woad.vercel.app";
const creds = (p) => Object.fromEntries(readFileSync(p, "utf8").trim().split("\n").map(l => l.split("=")));
const buyer = creds("/tmp/safqa-test-buyer.txt");
const seller = creds("/tmp/safqa-seller.txt");
const admin = creds("/tmp/safqa-admin.txt");

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
const page = await ctx.newPage();

async function login(c) {
  await page.goto(base + "/login", { waitUntil: "load" });
  await page.fill("#email", c.email);
  await page.fill("#password", c.password);
  await page.getByRole("button", { name: /دخول/ }).last().click();
  await page.waitForTimeout(4000);
}

await login(buyer);
await page.goto(base + "/businesses/2bb10b3c-9c4f-4cb1-9aa1-24a09f54568a", { waitUntil: "load" });
await page.waitForTimeout(1500);
await page.screenshot({ path: "docs/shots/buyer-listing-saved.png" });
await page.goto(base + "/requests", { waitUntil: "load" });
await page.waitForTimeout(1200);
await page.screenshot({ path: "docs/shots/buyer-requests.png" });
await page.goto(base + "/businesses/2bb10b3c-9c4f-4cb1-9aa1-24a09f54568a/request", { waitUntil: "load" });
await page.waitForTimeout(1200);
await page.fill("#message", "عايز أشتري الكافيه وأكمل بنفس الفريق، عندي خبرة في المطاعم.");
await page.fill("#phone", "+201033036487");
await page.fill("#budget_egp", "800000");
await page.screenshot({ path: "docs/shots/buyer-request-form.png" });

await page.context().clearCookies();
await login(seller);
await page.goto(base + "/seller", { waitUntil: "load" });
await page.waitForTimeout(1500);
await page.screenshot({ path: "docs/shots/seller-dashboard.png" });

await page.context().clearCookies();
await login(admin);
await page.goto(base + "/admin", { waitUntil: "load" });
await page.waitForTimeout(1500);
await page.screenshot({ path: "docs/shots/admin-overview.png" });
await page.goto(base + "/admin/requests", { waitUntil: "load" });
await page.waitForTimeout(1500);
await page.screenshot({ path: "docs/shots/admin-requests.png" });
await page.goto(base + "/admin/users", { waitUntil: "load" });
await page.waitForTimeout(1500);
await page.screenshot({ path: "docs/shots/admin-users.png" });
console.log("done", page.url());
await browser.close();
