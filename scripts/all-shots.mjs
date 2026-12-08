import { chromium } from "@playwright/test";
import { readFileSync } from "node:fs";
const base = "https://safqa-woad.vercel.app";
const BIZ = "2bb10b3c-9c4f-4cb1-9aa1-24a09f54568a";
const creds = (p) => Object.fromEntries(readFileSync(p, "utf8").trim().split("\n").map(l => l.split("=")));
const buyer = creds("/tmp/safqa-test-buyer.txt");
const seller = creds("/tmp/safqa-seller.txt");
const admin = creds("/tmp/safqa-admin.txt");

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 1 });
const page = await ctx.newPage();

async function shot(name, path, wait = 1400) {
  await page.goto(base + path, { waitUntil: "load" });
  await page.waitForTimeout(wait);
  await page.screenshot({ path: `docs/shots/${name}.png` });
  console.log(name, page.url());
}
async function login(c) {
  await page.goto(base + "/login", { waitUntil: "load" });
  await page.fill("#email", c.email);
  await page.fill("#password", c.password);
  await page.getByRole("button", { name: /دخول/ }).last().click();
  await page.waitForTimeout(4000);
}

// guest
await shot("guest-home", "/");
await shot("guest-businesses", "/businesses");
await shot("guest-business", `/businesses/${BIZ}`);
await shot("guest-login", "/login");
await shot("guest-register", "/register");
await shot("guest-404", "/businesses/00000000-0000-0000-0000-000000000000");

// seller
await login(seller);
await shot("seller-dashboard", "/seller");
await shot("seller-new-business", "/seller/businesses/new");
await shot("seller-documents", `/seller/businesses/${BIZ}/documents`);
await shot("seller-requests", "/requests");

// admin
await ctx.clearCookies();
await login(admin);
await shot("admin-overview", "/admin");
await shot("admin-review", "/admin/review");
await shot("admin-review-detail", `/admin/review/${BIZ}`);
await shot("admin-businesses", "/admin/businesses");
await shot("admin-users", "/admin/users");
await shot("admin-requests", "/admin/requests");

// buyer
await ctx.clearCookies();
await login(buyer);
await shot("buyer-business", `/businesses/${BIZ}`);
await shot("buyer-favorites", "/favorites");
await shot("buyer-requests", "/requests");

await browser.close();
