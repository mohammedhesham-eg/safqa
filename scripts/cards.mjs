import { chromium } from "@playwright/test";
import fs from "node:fs";
const base = "file:///home/sandbox/apps/safqa/docs/";
const brand = (w,h,inner,extra="") => `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8">
<style>
@page{margin:0}
*{box-sizing:border-box}
body{margin:0;width:${w}px;height:${h}px;font-family:"IBM Plex Sans Arabic","Noto Sans Arabic",sans-serif;background:#0B1F3A;color:#fff;display:flex;align-items:center;justify-content:center;overflow:hidden}
.wrap{padding:${Math.round(w*0.07)}px;width:100%;text-align:center}
h1{font-size:${Math.round(w*0.075)}px;line-height:1.3;margin:0 0 ${Math.round(h*0.03)}px}
h2{font-size:${Math.round(w*0.055)}px;line-height:1.35;margin:0 0 ${Math.round(h*0.025)}px}
p{font-size:${Math.round(w*0.032)}px;line-height:1.6;color:#CBD5E1;margin:0}
.mark{width:${Math.round(w*0.13)}px;height:${Math.round(w*0.13)}px;border-radius:${Math.round(w*0.028)}px;background:#0F766E;display:flex;align-items:center;justify-content:center;font-size:${Math.round(w*0.075)}px;font-weight:600;margin:0 auto ${Math.round(h*0.035)}px}
.teal{color:#5EEAD4}
.shot{width:100%;max-height:${Math.round(h*0.6)}px;object-fit:cover;object-position:top center;border-radius:${Math.round(w*0.02)}px;border:2px solid #1e3a5f}
.pill{display:inline-block;background:#0F766E;color:#fff;border-radius:999px;padding:${Math.round(h*0.014)}px ${Math.round(w*0.035)}px;font-size:${Math.round(w*0.033)}px;margin-top:${Math.round(h*0.03)}px}
${extra}
</style></head><body><div class="wrap">${inner}</div></body></html>`;

const cards = [];
const add = (name, w, h, inner, extra) => cards.push({ name, w, h, html: brand(w,h,inner,extra) });

// ---- 16:9 ad (1280x720)
const w1=1280,h1=720;
add("a169-1",w1,h1,`<div class="mark">ص</div><h1>بتفكر تبيع بيزنسك؟</h1><p>صفقة بتخلي المشتري يشوف الأرقام والمستندات قبل أي كلام.</p>`);
add("a169-2",w1,h1,`<h2>بياناتك، مستنداتك، ومراجعة فريقنا<br><span class="teal">في مكان واحد</span></h2><p>مفيش واتساب ومفيش ملفات مبعثرة.</p>`);
add("a169-3",w1,h1,`<img class="shot" src="${base}shots/guest-business.png"><p style="margin-top:18px">سعر واضح، وتقييم من فريقنا: غالي / سعر عادل / لقطة.</p>`);
add("a169-4",w1,h1,`<h2>safqa-woad.vercel.app</h2><p>مفيش دفع على الموقع — فريقنا بيكمّل مع الطرفين.</p><span class="pill">جرّبها دلوقتي</span>`);

// ---- 9:16 ad (720x1280)
const w2=720,h2=1280;
add("a916-1",w2,h2,`<div class="mark">ص</div><h1>بتفكر تبيع بيزنسك؟</h1><p>صفقة بتخلي المشتري يشوف الأرقام والمستندات قبل أي كلام.</p>`);
add("a916-2",w2,h2,`<h2>بياناتك ومستنداتك<br><span class="teal">في مكان واحد</span></h2><p>وفريقنا بيراجع قبل النشر.</p>`);
add("a916-3",w2,h2,`<img class="shot" src="${base}shots/guest-business.png"><p style="margin-top:16px">سعر واضح وتقييم من فريقنا.</p>`);
add("a916-4",w2,h2,`<h2>safqa-woad.vercel.app</h2><p>مفيش دفع على الموقع.</p><span class="pill">جرّبها دلوقتي</span>`);

// ---- 90s video (1920x1080)
const w3=1920,h3=1080;
add("v-1",w3,h3,`<div class="mark">ص</div><h1>بيع بيزنس في مصر</h1><p>ليه لسه بيحصل بالكلام؟</p>`);
add("v-2",w3,h3,`<h2>الأرقام في واتساب<br>والمستندات مبعترة<br><span class="teal">وكل مشتري بيسأل من الأول</span></h2>`);
add("v-3",w3,h3,`<div class="mark">ص</div><h1>صفقة</h1><p>سوق لبيع البيزنس نفسه — صاحب بيزنس مصري، ومشتري من أي مكان.</p>`);
add("v-4",w3,h3,`<h2>١ · البايع</h2><p>ينزّل البيانات والأرقام والمستندات، ويبعت البيزنس للمراجعة.</p>`);
add("v-5",w3,h3,`<h2>٢ · فريق صفقة</h2><p>يراجع كل مستند، ويوافق أو يرفض بسبب مكتوب، ويحدد التقييم.</p>`);
add("v-6",w3,h3,`<h2>٣ · المشتري</h2><p>يفلتر، يقرأ الملف، يحفظ، ويبعت طلب شراء برسالة وميزانية.</p>`);
add("v-7",w3,h3,`<h2>الثقة هي المنتج</h2><p>المشتري بيشوف إن المستند مراجَع — مش المستند نفسه.</p>`);
add("v-8",w3,h3,`<h1>safqa-woad.vercel.app</h1><p>مفيش دفع على الموقع. فريقنا بيكمّل مع الطرفين.</p><span class="pill">صفقة</span>`);

const b = await chromium.launch();
for (const c of cards) {
  const p = await b.newPage({ viewport: { width: c.w, height: c.h }, deviceScaleFactor: 1 });
  const f = `/home/sandbox/apps/safqa/docs/ads/frames/${c.name}.html`;
  fs.writeFileSync(f, c.html);
  await p.goto("file://" + f, { waitUntil: "load" });
  await p.waitForTimeout(700);
  await p.screenshot({ path: `/home/sandbox/apps/safqa/docs/ads/frames/${c.name}.png` });
  await p.close();
}
await b.close();
console.log("cards:", cards.length);
