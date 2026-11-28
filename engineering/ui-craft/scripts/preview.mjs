#!/usr/bin/env node
// ui-craft preview: before/after screenshots for review pages.
//
//   node preview.mjs --url <url> --out <path-prefix> [--css <file>] [--clip <selector>] [--pad 24]
//                    [--viewport 1280x800] [--dark] [--storage-state auth.json] [--init-script stub.js]
//                    [--hide "<selector>,<selector>"] [--wait 1500] [--playwright-from <dir>]
//
// Writes <prefix>-before.png and, with --css, <prefix>-after.png: the same page with the proposed CSS
// injected (the "css-injection" method). Without --css it writes only <prefix>-before.png, which is also
// how to capture a scratch worktree's server for the "worktree" method. --clip screenshots the area
// around the first element matching the selector, so before and after line up.
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { execSync } from "node:child_process";

const argv = process.argv.slice(2);
const flag = (n, d) => (argv.includes(n) ? argv[argv.indexOf(n) + 1] : d);
const url = flag("--url"), out = flag("--out");
if (!url || !out) { console.error("usage: preview.mjs --url <url> --out <path-prefix> [--css file] [--clip selector] …"); process.exit(2); }

const dirs = [flag("--playwright-from"), process.env.UI_CRAFT_PLAYWRIGHT, process.cwd()];
try { dirs.push(execSync("npm root -g", { stdio: ["ignore", "pipe", "ignore"] }).toString().trim()); } catch {}
let chromium;
for (const d of dirs.filter(Boolean)) {
  for (const pkg of ["playwright", "@playwright/test"]) { try { ({ chromium } = createRequire(join(d, "noop.js"))(pkg)); break; } catch {} }
  if (chromium) break;
}
if (!chromium) { console.error("playwright not found (project, --playwright-from <dir>, $UI_CRAFT_PLAYWRIGHT or global)"); process.exit(3); }
let browser;
try { browser = await chromium.launch(); } catch { browser = await chromium.launch({ channel: "chrome" }); }

const [w, h] = flag("--viewport", "1280x800").split("x").map(Number);
const context = await browser.newContext({ viewport: { width: w, height: h }, colorScheme: argv.includes("--dark") ? "dark" : "light", storageState: flag("--storage-state"), deviceScaleFactor: 2 });
if (flag("--init-script")) await context.addInitScript({ path: flag("--init-script") });
const page = await context.newPage();
await page.goto(url, { waitUntil: "networkidle" });
const hide = ["nextjs-portal", "[data-nextjs-toast]", "#__vite-error-overlay", "vite-error-overlay", "astro-dev-toolbar", ...(flag("--hide") ? flag("--hide").split(",") : [])];
await page.addStyleTag({ content: `${hide.join(",")} { display: none !important; }` });
await page.waitForTimeout(+flag("--wait", 1500));

const pad = +flag("--pad", 24);
async function shot(path) {
  const sel = flag("--clip");
  if (!sel) return page.screenshot({ path });
  const el = page.locator(sel).first();
  await el.scrollIntoViewIfNeeded();
  const b = await el.boundingBox();
  if (!b) throw new Error(`--clip selector not visible: ${sel}`);
  return page.screenshot({ path, clip: { x: Math.max(0, b.x - pad), y: Math.max(0, b.y - pad), width: Math.min(w, b.width + pad * 2), height: b.height + pad * 2 } });
}

await shot(`${out}-before.png`);
console.log(`${out}-before.png`);
if (flag("--css")) {
  await page.addStyleTag({ content: readFileSync(flag("--css"), "utf8") });
  await page.waitForTimeout(400);
  await shot(`${out}-after.png`);
  console.log(`${out}-after.png`);
}
await browser.close();
