import { chromium } from "@playwright/test";
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
await p.goto("file:///home/sandbox/apps/safqa/docs/presentation.html", { waitUntil: "load" });
await p.waitForTimeout(2500);
await p.pdf({ path: "/home/sandbox/apps/safqa/docs/presentation.pdf", width: "1280px", height: "720px", printBackground: true });
await b.close();
console.log("deck ok");
