// Minimal CDP harness: drive the local dev server with headless Chrome.
// Usage: node scripts/e2e.mjs job.json
// Job: { "url": "...", "steps": [ {"fill":"#id","value":"x"} | {"click":"selector"} | {"waitText":"..."} | {"wait":1000} ], "shot": "/downloads/x.png" }
import { spawn } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";

const job = JSON.parse(readFileSync(process.argv[2], "utf8"));
const PORT = 9333 + Math.floor(Math.random() * 200);

const chrome = spawn("google-chrome", [
  "--headless=new",
  `--remote-debugging-port=${PORT}`,
  "--no-sandbox",
  "--disable-gpu",
  "--hide-scrollbars",
  "--window-size=1200,1000",
  "--user-data-dir=/tmp/e2e-profile-" + PORT,
  "about:blank",
], { stdio: ["ignore", "ignore", "pipe"] });
chrome.stderr.on("data", () => { /* ignore chrome noise */ });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function version() {
  for (let i = 0; i < 60; i++) {
    try {
      const r = await fetch(`http://127.0.0.1:${PORT}/json/version`);
      if (r.ok) return await r.json();
    } catch {}
    await sleep(250);
  }
  throw new Error("chrome did not start");
}

await version();
const t = await (await fetch(`http://127.0.0.1:${PORT}/json/new?about:blank`, { method: "PUT" })).json();
const ws = new WebSocket(t.webSocketDebuggerUrl);
await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });

let id = 0;
const pending = new Map();
ws.onmessage = (ev) => {
  const msg = JSON.parse(ev.data);
  if (msg.id && pending.has(msg.id)) {
    const { res, rej } = pending.get(msg.id);
    pending.delete(msg.id);
    if (msg.error) {
      rej(new Error(JSON.stringify(msg.error)));
    } else {
      res(msg.result);
    }
  }
};
const send = (method, params = {}) =>
  new Promise((res, rej) => {
    const mid = ++id;
    pending.set(mid, { res, rej });
    ws.send(JSON.stringify({ id: mid, method, params }));
  });

const evaluate = async (expression) => {
  const r = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
  if (r.exceptionDetails) throw new Error("page error: " + JSON.stringify(r.exceptionDetails.text ?? r.exceptionDetails));
  return r.result.value;
};

await send("Page.enable");
await send("Runtime.enable");
await send("DOM.enable");
await send("Page.navigate", { url: job.url });
await sleep(1200);

const results = [];
for (const step of job.steps) {
  if (step.fill) {
    const v = JSON.stringify(step.value);
    const sel = JSON.stringify(step.fill);
    await evaluate(`(() => {
      const el = document.querySelector(${sel});
      if (!el) return "missing " + ${sel};
      const proto = el.tagName === "TEXTAREA" ? window.HTMLTextAreaElement.prototype : window.HTMLInputElement.prototype;
      const setter = Object.getOwnPropertyDescriptor(proto, "value").set;
      setter.call(el, ${v});
      el.dispatchEvent(new Event("input", { bubbles: true }));
      el.dispatchEvent(new Event("change", { bubbles: true }));
      return "filled";
    })()`);
    results.push({ fill: step.fill, value: step.value });
  } else if (step.click) {
    const sel = JSON.stringify(step.click);
    const out = await evaluate(`(() => {
      const els = [...document.querySelectorAll(${sel})];
      if (!els.length) return "missing " + ${sel};
      els[0].click();
      return "clicked " + els.length;
    })()`);
    results.push({ click: step.click, out });
  } else if (step.clickText) {
    const out = await evaluate(`(() => {
      const target = ${JSON.stringify(step.clickText)};
      const els = [...document.querySelectorAll("button, a")].filter(e => (e.textContent || "").trim().includes(target));
      if (!els.length) return "missing text " + target;
      els[0].click();
      return "clicked text";
    })()`);
    results.push({ clickText: step.clickText, out });
  } else if (step.select) {
    const sel = JSON.stringify(step.select);
    const val = JSON.stringify(step.value);
    const out = await evaluate(`(() => {
      const el = document.querySelector(${sel});
      if (!el) return "missing " + ${sel};
      const setter = Object.getOwnPropertyDescriptor(window.HTMLSelectElement.prototype, "value").set;
      setter.call(el, ${val});
      el.dispatchEvent(new Event("change", { bubbles: true }));
      return "selected:" + el.value;
    })()`);
    results.push({ select: step.select, out });
  } else if (step.js) {
    const out = await evaluate(`(async () => { ${step.js} })()`);
    results.push({ js: step.js.slice(0, 60), out });
  } else if (step.file) {
    const root = await send("DOM.getDocument", { depth: -1 });
    const found = await send("DOM.querySelector", { nodeId: root.root.nodeId, selector: step.file.selector });
    await send("DOM.setFileInputFiles", { files: [step.file.path], nodeId: found.nodeId });
    results.push({ file: step.file.path });
  } else if (step.goto) {
    await send("Page.navigate", { url: step.goto });
    await sleep(step.wait ?? 1500);
    results.push({ goto: step.goto, url: await evaluate("location.href") });
  } else if (step.waitUrl) {
    const deadline = Date.now() + (step.timeoutMs ?? 15000);
    let href = "";
    while (Date.now() < deadline) {
      href = await evaluate("location.href");
      if (href.includes(step.waitUrl)) break;
      await sleep(400);
    }
    results.push({ waitUrl: step.waitUrl, url: href });
  } else if (step.waitText) {
    const deadline = Date.now() + (step.timeoutMs ?? 15000);
    let found = false;
    while (Date.now() < deadline) {
      const txt = await evaluate("document.body.innerText");
      if (txt.includes(step.waitText)) { found = true; break; }
      await sleep(400);
    }
    results.push({ waitText: step.waitText, found });
  } else if (step.wait) {
    await sleep(step.wait);
  }
}

const text = await evaluate("document.body.innerText");
if (job.shot) {
  const shot = await send("Page.captureScreenshot", { format: "png" });
  writeFileSync(job.shot, Buffer.from(shot.data, "base64"));
  results.push({ shot: job.shot });
}
console.log(JSON.stringify({ url: await evaluate("location.href"), steps: results, text: text.slice(0, 2000) }, null, 2));

ws.close();
chrome.kill("SIGKILL");
process.exit(0);
