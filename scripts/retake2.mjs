import { chromium } from "@playwright/test";
import { readFileSync } from "node:fs";
const base = "https://safqa-woad.vercel.app";
const creds = (p) => Object.fromEntries(readFileSync(p, "utf8").trim().split("\n").map(l => l.split("=")));
const buyer = creds("/tmp/safqa-test-buyer.txt");
const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: 1280, height: 900 } });
const p = await ctx.newPage();
// guest shots
await p.goto(base + "/businesses", { waitUntil: "networkidle" });
await p.waitForTimeout(2000);
await p.screenshot({ path: "docs/shots/browse.png" });
await p.goto(base + "/businesses/2bb10b3c-9c4f-4cb1-9aa1-24a09f54568a", { waitUntil: "networkidle" });
await p.waitForTimeout(2000);
await p.screenshot({ path: "docs/shots/listing.png" });
// buyer
await p.goto(base + "/login", { waitUntil: "load" });
await p.fill("#email", buyer.email);
await p.fill("#password", buyer.password);
await p.getByRole("button", { name: /دخول/ }).last().click();
await p.waitForTimeout(4000);
await p.goto(base + "/favorites", { waitUntil: "networkidle" });
await p.waitForTimeout(2000);
await p.screenshot({ path: "docs/shots/buyer-favorites.png" });
await p.goto(base + "/businesses/2bb10b3c-9c4f-4cb1-9aa1-24a09f54568a", { waitUntil: "networkidle" });
await p.waitForTimeout(2000);
await p.screenshot({ path: "docs/shots/buyer-listing-saved.png" });
console.log("retaken");
await b.close();
