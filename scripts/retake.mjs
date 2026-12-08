import { chromium } from "@playwright/test";
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 1 });
await p.goto("https://safqa-woad.vercel.app/businesses/2bb10b3c-9c4f-4cb1-9aa1-24a09f54568a", { waitUntil: "networkidle" });
await p.waitForTimeout(2500);
await p.screenshot({ path: "/home/sandbox/apps/safqa/docs/shots/guest-business.png", fullPage: false });
// check the hero photo actually loaded
const info = await p.evaluate(() => {
  const imgs = [...document.querySelectorAll("img")].map(i => ({ src: i.currentSrc.slice(0, 90), w: i.naturalWidth, h: i.naturalHeight }));
  return imgs;
});
console.log(JSON.stringify(info));
await b.close();
