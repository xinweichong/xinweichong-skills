#!/usr/bin/env node
// ui-craft measure: evidence for a refine-design audit. Zero dependencies (Node 18+).
//
//   node measure.mjs [paths...] [--json]          static scan of source files (default: .)
//   node measure.mjs [paths...] --allow-report [--json]  review DESIGN.md's ui-craft allow list against the scan
//   node measure.mjs --changed [--base <ref>] [--json]  firm checks on lines added since <ref> (default HEAD), honouring DESIGN.md's allow list
//   node measure.mjs contrast <fg> <bg>            contrast ratio of two colours (hex, rgb(), hsl())
//   node measure.mjs --url <url> [--viewport 375x812] [--dark] [--storage-state auth.json] [--playwright-from <dir>] [--wait ms] [--json]
//                                                  --storage-state: a Playwright storage-state file for signed-in pages
//                                                  rendered audit; needs `playwright` resolvable from the
//                                                  current project (npm i -D playwright). Skipped if missing.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, extname, relative } from "node:path";
import { createRequire } from "node:module";
import { execSync } from "node:child_process";

const argv = process.argv.slice(2);
const asJson = argv.includes("--json");

// ---------- colour maths ----------
function parseColor(s) {
  s = String(s).trim().toLowerCase();
  let m;
  if ((m = s.match(/^#([0-9a-f]{3,8})$/))) {
    let h = m[1];
    if (h.length <= 4) h = [...h].map((c) => c + c).join("");
    const n = (i) => parseInt(h.slice(i, i + 2), 16);
    return { r: n(0), g: n(2), b: n(4), a: h.length === 8 ? n(6) / 255 : 1 };
  }
  if ((m = s.match(/^rgba?\(([^)]+)\)$/))) {
    const p = m[1].split(/[\s,/]+/).filter(Boolean);
    const ch = (v) => (v.endsWith("%") ? (parseFloat(v) * 255) / 100 : parseFloat(v));
    return { r: ch(p[0]), g: ch(p[1]), b: ch(p[2]), a: p[3] !== undefined ? (p[3].endsWith("%") ? parseFloat(p[3]) / 100 : parseFloat(p[3])) : 1 };
  }
  if ((m = s.match(/^hsla?\(([^)]+)\)$/))) {
    const p = m[1].split(/[\s,/]+/).filter(Boolean);
    const h = parseFloat(p[0]) / 360, sat = parseFloat(p[1]) / 100, l = parseFloat(p[2]) / 100;
    const f = (n) => {
      const k = (n + h * 12) % 12;
      return 255 * (l - sat * Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1)));
    };
    return { r: f(0), g: f(8), b: f(4), a: p[3] !== undefined ? parseFloat(p[3]) : 1 };
  }
  return null;
}
const lum = ({ r, g, b }) => {
  const c = (v) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  return 0.2126 * c(r) + 0.7152 * c(g) + 0.0722 * c(b);
};
const blend = (fg, bg) => ({ r: fg.r * fg.a + bg.r * (1 - fg.a), g: fg.g * fg.a + bg.g * (1 - fg.a), b: fg.b * fg.a + bg.b * (1 - fg.a), a: 1 });
function contrast(fg, bg) {
  const f = fg.a < 1 ? blend(fg, bg) : fg;
  const [hi, lo] = [lum(f), lum(bg)].sort((a, b) => b - a);
  return (hi + 0.05) / (lo + 0.05);
}

if (argv[0] === "contrast") {
  const fg = parseColor(argv[1]), bg = parseColor(argv[2]);
  if (!fg || !bg) {
    console.error("usage: measure.mjs contrast <fg> <bg>   (hex, rgb(), hsl())");
    process.exit(2);
  }
  const r = contrast(fg, bg);
  const out = { fg: argv[1], bg: argv[2], ratio: +r.toFixed(2), AA_text: r >= 4.5, AA_large_text: r >= 3, AA_non_text: r >= 3, AAA_text: r >= 7 };
  console.log(asJson ? JSON.stringify(out) : `${out.ratio}:1  text AA ${out.AA_text ? "pass" : "FAIL"} · large/UI AA ${out.AA_large_text ? "pass" : "FAIL"} · AAA ${out.AAA_text ? "pass" : "fail"}`);
  process.exit(0);
}

// ---------- rendered audit ----------
if (argv.includes("--url")) {
  const url = argv[argv.indexOf("--url") + 1];
  const vp = (argv.includes("--viewport") ? argv[argv.indexOf("--viewport") + 1] : "1280x800").split("x").map(Number);
  // Playwright from: --playwright-from <dir>, $UI_CRAFT_PLAYWRIGHT, the current project, then global installs.
  const dirs = [argv.includes("--playwright-from") ? argv[argv.indexOf("--playwright-from") + 1] : null, process.env.UI_CRAFT_PLAYWRIGHT, process.cwd()];
  try { dirs.push(execSync("npm root -g", { stdio: ["ignore", "pipe", "ignore"] }).toString().trim()); } catch {}
  let chromium;
  for (const dir of dirs.filter(Boolean)) {
    for (const pkg of ["playwright", "@playwright/test"]) {
      try { ({ chromium } = createRequire(join(dir, "noop.js"))(pkg)); break; } catch {}
    }
    if (chromium) break;
  }
  if (!chromium) {
    console.log(asJson ? JSON.stringify({ skipped: "playwright not installed" }) : "rendered audit skipped: playwright not found (project, --playwright-from <dir>, $UI_CRAFT_PLAYWRIGHT or a global install). Install with: npm i -D playwright && npx playwright install chromium. Static scan and `npx playwright screenshot` still work.");
    process.exit(0);
  }
  let browser;
  try {
    browser = await chromium.launch();
  } catch {
    try {
      browser = await chromium.launch({ channel: "chrome" });
    } catch {
      console.log(asJson ? JSON.stringify({ skipped: "no browser for playwright" }) : "rendered audit skipped: playwright has no browser installed (npx playwright install chromium) and no local Chrome was found.");
      process.exit(0);
    }
  }
  const storageState = argv.includes("--storage-state") ? argv[argv.indexOf("--storage-state") + 1] : undefined;
  const context = await browser.newContext({ viewport: { width: vp[0], height: vp[1] }, colorScheme: argv.includes("--dark") ? "dark" : "light", storageState });
  const page = await context.newPage();
  await page.goto(url, { waitUntil: "networkidle" });
  // Let entrance animations and theme fades settle before reading colours.
  await page.waitForTimeout(argv.includes("--wait") ? +argv[argv.indexOf("--wait") + 1] : 1500);
  const report = await page.evaluate(() => {
    const sel = (el) => {
      const parts = [];
      for (let e = el; e && e.nodeType === 1 && parts.length < 4; e = e.parentElement) {
        let s = e.tagName.toLowerCase();
        if (e.id) { parts.unshift(`${s}#${e.id}`); break; }
        const cls = [...e.classList].slice(0, 2).join(".");
        if (cls) s += "." + cls;
        parts.unshift(s);
      }
      return parts.join(" > ");
    };
    const parse = (c) => {
      const m = c.match(/rgba?\(([^)]+)\)/);
      if (!m) return null;
      const p = m[1].split(/[\s,/]+/).filter(Boolean).map(parseFloat);
      return { r: p[0], g: p[1], b: p[2], a: p[3] ?? 1 };
    };
    const L = ({ r, g, b }) => [r, g, b].map((v) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0);
    const bgOf = (el) => {
      let acc = null;
      for (let e = el; e; e = e.parentElement) {
        const cs = getComputedStyle(e);
        if (cs.backgroundImage !== "none") return { image: true };
        const c = parse(cs.backgroundColor);
        if (c && c.a > 0) {
          if (!acc) acc = c;
          else acc = { r: acc.r * acc.a + c.r * (1 - acc.a), g: acc.g * acc.a + c.g * (1 - acc.a), b: acc.b * acc.a + c.b * (1 - acc.a), a: acc.a + c.a * (1 - acc.a) };
          if (acc.a >= 0.99) return acc;
        }
      }
      return acc && acc.a > 0 ? { r: acc.r * acc.a + 255 * (1 - acc.a), g: acc.g * acc.a + 255 * (1 - acc.a), b: acc.b * acc.a + 255 * (1 - acc.a), a: 1 } : { r: 255, g: 255, b: 255, a: 1 };
    };
    // What is actually painted under the text: the element stack at its centre, not its ancestors.
    // Catches backgrounds drawn by absolutely positioned siblings (active pills), canvases and images,
    // and skips text that is clipped or covered (split flaps, offscreen tiles). Offscreen text falls back to ancestors.
    const paintedBg = (el) => {
      const r = el.getBoundingClientRect();
      const x = r.left + r.width / 2, y = r.top + r.height / 2;
      if (x < 0 || y < 0 || x >= innerWidth || y >= innerHeight) return bgOf(el);
      const stack = document.elementsFromPoint(x, y);
      const i = stack.findIndex((e) => e === el || el.contains(e));
      if (i === -1) return { hidden: true };
      for (const e of stack.slice(0, i)) {
        const c = parse(getComputedStyle(e).backgroundColor);
        if (!el.contains(e) && c && c.a >= 0.99) return { hidden: true };
      }
      // Canvases and media with pointer-events: none are missing from the stack; find them by position.
      const media = [...document.querySelectorAll("canvas, video, img, iframe")].find((m) => {
        if (el.contains(m)) return false;
        const q = m.getBoundingClientRect();
        return q.width > 0 && x >= q.left && x <= q.right && y >= q.top && y <= q.bottom && getComputedStyle(m).visibility !== "hidden";
      });
      if (media) return { image: true, kind: media.tagName.toLowerCase() };
      let acc = null;
      for (const e of stack.slice(i)) {
        if (["CANVAS", "VIDEO", "IMG", "IFRAME"].includes(e.tagName)) return { image: true, kind: e.tagName.toLowerCase() };
        const cs = getComputedStyle(e);
        if (cs.backgroundImage !== "none") return { image: true, kind: "background-image" };
        const c = parse(cs.backgroundColor);
        if (c && c.a > 0) {
          acc = !acc ? c : { r: acc.r * acc.a + c.r * (1 - acc.a), g: acc.g * acc.a + c.g * (1 - acc.a), b: acc.b * acc.a + c.b * (1 - acc.a), a: acc.a + c.a * (1 - acc.a) };
          if (acc.a >= 0.99) return acc;
        }
      }
      return acc && acc.a > 0 ? { r: acc.r * acc.a + 255 * (1 - acc.a), g: acc.g * acc.a + 255 * (1 - acc.a), b: acc.b * acc.a + 255 * (1 - acc.a), a: 1 } : { r: 255, g: 255, b: 255, a: 1 };
    };
    const visible = (el) => {
      const r = el.getBoundingClientRect(), cs = getComputedStyle(el);
      return r.width > 0 && r.height > 0 && cs.visibility !== "hidden" && cs.display !== "none" && +cs.opacity > 0;
    };
    const out = { lowContrast: [], overImage: [], smallTargets: [], imgNoAlt: [], unnamedControls: [], unlabelledInputs: [], headingSkips: [], fontSizes: {}, fontFamilies: {}, textColors: {} };
    out.htmlLang = document.documentElement.getAttribute("lang");
    out.colorScheme = getComputedStyle(document.documentElement).colorScheme;
    out.horizontalOverflow = document.documentElement.scrollWidth > window.innerWidth + 1;
    for (const el of document.querySelectorAll("body *")) {
      if (!visible(el)) continue;
      const text = [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent.trim()).join("");
      if (!text) continue;
      const cs = getComputedStyle(el);
      out.fontSizes[cs.fontSize] = (out.fontSizes[cs.fontSize] || 0) + 1;
      const fam = cs.fontFamily.split(",")[0].replace(/["']/g, "").trim();
      out.fontFamilies[fam] = (out.fontFamilies[fam] || 0) + 1;
      out.textColors[cs.color] = (out.textColors[cs.color] || 0) + 1;
      if (/^[\p{Extended_Pictographic}\uFE0F\u200D\s]+$/u.test(text)) continue;
      const fg = parse(cs.color), bg = paintedBg(el);
      if (!fg || bg.hidden) continue;
      if (bg.image) { if (out.overImage.length < 30) out.overImage.push({ el: sel(el), text: text.slice(0, 40), kind: bg.kind || "background-image" }); continue; }
      const f = fg.a < 1 ? { r: fg.r * fg.a + bg.r * (1 - fg.a), g: fg.g * fg.a + bg.g * (1 - fg.a), b: fg.b * fg.a + bg.b * (1 - fg.a) } : fg;
      const [hi, lo] = [L(f), L(bg)].sort((a, b) => b - a);
      const ratio = (hi + 0.05) / (lo + 0.05);
      const size = parseFloat(cs.fontSize), bold = +cs.fontWeight >= 700;
      const need = size >= 24 || (bold && size >= 18.66) ? 3 : 4.5;
      if (ratio < need) out.lowContrast.push({ el: sel(el), text: text.slice(0, 40), ratio: +ratio.toFixed(2), need, color: cs.color, size: cs.fontSize });
    }
    for (const el of document.querySelectorAll("a[href], button, [role=button], input:not([type=hidden]), select, textarea, [tabindex]:not([tabindex='-1'])")) {
      if (!visible(el)) continue;
      let r = el.getBoundingClientRect();
      const inlineLink = el.tagName === "A" && el.closest("p, li") && getComputedStyle(el).display === "inline";
      // A control inside a <label> is hit through the label; measure the label instead (covers sr-only inputs).
      const label = ["INPUT", "SELECT", "TEXTAREA"].includes(el.tagName) && (el.closest("label") || (el.id && document.querySelector(`label[for="${CSS.escape(el.id)}"]`)));
      if (label) r = label.getBoundingClientRect();
      if (!inlineLink && (r.width < 24 || r.height < 24)) out.smallTargets.push({ el: sel(el), w: Math.round(r.width), h: Math.round(r.height) });
      const name = (el.getAttribute("aria-label") || el.getAttribute("aria-labelledby") || el.getAttribute("title") || el.textContent.trim() || [...(el.labels || [])].map((l) => l.textContent).join("").trim() || [...el.querySelectorAll("img[alt]")].map((i) => i.alt).join("")).trim();
      if (["A", "BUTTON"].includes(el.tagName) && !name) out.unnamedControls.push({ el: sel(el) });
      if (["INPUT", "SELECT", "TEXTAREA"].includes(el.tagName) && !["submit", "button", "reset", "image"].includes(el.type)) {
        const labelled = el.getAttribute("aria-label") || el.getAttribute("aria-labelledby") || el.closest("label") || (el.id && document.querySelector(`label[for="${CSS.escape(el.id)}"]`));
        if (!labelled) out.unlabelledInputs.push({ el: sel(el), placeholder: el.getAttribute("placeholder") });
      }
    }
    for (const img of document.querySelectorAll("img")) if (!img.hasAttribute("alt")) out.imgNoAlt.push({ el: sel(img), src: (img.getAttribute("src") || "").slice(0, 60) });
    let last = 0;
    for (const h of document.querySelectorAll("h1,h2,h3,h4,h5,h6")) {
      const lvl = +h.tagName[1];
      if (last && lvl > last + 1) out.headingSkips.push({ from: `h${last}`, to: `h${lvl}`, text: h.textContent.trim().slice(0, 40) });
      last = lvl;
    }
    out.h1Count = document.querySelectorAll("h1").length;
    return out;
  });
  await browser.close();
  report.url = url;
  report.viewport = vp.join("x");
  if (asJson) console.log(JSON.stringify(report, null, 2));
  else {
    const n = (o) => Object.keys(o).length;
    console.log(`# Rendered audit: ${url} @ ${report.viewport}${argv.includes("--dark") ? " dark" : ""}\n`);
    console.log(`lang: ${report.htmlLang || "MISSING"} · color-scheme: ${report.colorScheme} · horizontal overflow: ${report.horizontalOverflow ? "YES" : "no"} · h1 count: ${report.h1Count}`);
    console.log(`distinct font sizes: ${n(report.fontSizes)} · font families: ${Object.keys(report.fontFamilies).join(", ")} · text colours: ${n(report.textColors)}\n`);
    const list = (title, arr, fmt) => { if (arr.length) { console.log(`## ${title} (${arr.length})`); arr.slice(0, 25).forEach((x) => console.log("- " + fmt(x))); if (arr.length > 25) console.log(`- … ${arr.length - 25} more`); console.log(); } };
    list("Low contrast text", report.lowContrast, (x) => `${x.ratio}:1 (need ${x.need}) ${x.size} ${x.color} · "${x.text}" · ${x.el}`);
    list("Text over an image, gradient or canvas (check contrast on the screenshot)", report.overImage, (x) => `[${x.kind}] "${x.text}" · ${x.el}`);
    list("Targets under 24px", report.smallTargets, (x) => `${x.w}×${x.h} · ${x.el}`);
    list("Buttons/links without accessible name", report.unnamedControls, (x) => x.el);
    list("Inputs without label", report.unlabelledInputs, (x) => `${x.el}${x.placeholder ? ` (placeholder "${x.placeholder}")` : ""}`);
    list("Images without alt", report.imgNoAlt, (x) => `${x.src} · ${x.el}`);
    list("Heading level skips", report.headingSkips, (x) => `${x.from} → ${x.to} "${x.text}"`);
  }
  process.exit(0);
}

// ---------- static scan ----------
const EXT = new Set([".tsx", ".jsx", ".ts", ".js", ".mjs", ".vue", ".svelte", ".astro", ".html", ".css", ".scss", ".sass", ".less", ".mdx"]);
const SKIP = new Set(["node_modules", ".git", "dist", "build", ".next", ".nuxt", ".svelte-kit", ".output", "out", "coverage", ".turbo", ".vercel", "vendor", "docs", "generated", "__generated__"]);
const roots = argv.filter((a) => !a.startsWith("--"));
if (!roots.length) roots.push(".");
const files = [];
const walk = (p) => {
  let st;
  try { st = statSync(p); } catch { return; }
  if (st.isDirectory()) { for (const f of readdirSync(p)) if (!SKIP.has(f) && !f.startsWith(".")) walk(join(p, f)); }
  else if (EXT.has(extname(p)) && !/\.(min|test|spec|stories|gen|generated)\./.test(p) && st.size < 1_000_000) files.push(p);
};
if (!argv.includes("--changed")) roots.forEach(walk);

const PALETTE = "slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose";
const OVERUSED_FONTS = ["Inter", "Geist", "Space Grotesk", "DM Sans", "Poppins", "Manrope", "Plus Jakarta Sans", "Outfit", "Fraunces", "Playfair Display", "Instrument Serif"];
const CHECKS = [
  ["hue-gradient", "Gradient on a surface or element", /\bbg-gradient-to-\w+|\bbg-linear-to-\w+|\bbg-radial\b|linear-gradient\(|radial-gradient\(|conic-gradient\(/g],
  ["gradient-text", "Gradient text", /\bbg-clip-text\b|background-clip:\s*text/g],
  ["glow", "Coloured glow or drop-shadow", /shadow-\[[^\]]*rgba?\([^\]]*\]|box-shadow:[^;]*\b0(px)? 0(px)? \d{2,}px[^;]*rgba?\(|\bdrop-shadow-\[|\bshadow-(\w+)-500\/\d+/g],
  ["blur-blob", "Large blur (likely a background blob)", /\bblur-(2xl|3xl)\b|filter:\s*blur\((4\d|[5-9]\d|\d{3})px\)/g],
  ["glass", "Backdrop blur (glassmorphism)", /\bbackdrop-blur(-\w+)?\b|backdrop-filter:\s*blur/g],
  ["transition-all", "transition-all", /\btransition-all\b|transition:\s*all\b/g],
  ["loop-animation", "Looping animation (pulse/ping/bounce)", /\banimate-(pulse|ping|bounce)\b|animation:[^;]*infinite/g],
  ["hover-scale", "Scale on hover", /\bhover:scale-\d+/g],
  ["outline-none", "Focus outline removed (check a visible replacement exists)", /\b(focus:|focus-visible:)?outline-none\b|outline:\s*(none|0)\s*[;}]/g],
  ["uppercase-tracked", "Uppercase with wide tracking", /\buppercase\b[^"'`\n]{0,80}\btracking-(wide|wider|widest|\[0\.\d+em\])|\btracking-(wide|wider|widest)\b[^"'`\n]{0,80}\buppercase\b/g],
  ["heavy-weight", "Font weight 800–900", /\bfont-(extrabold|black)\b|font-weight:\s*(800|900)\b/g],
  ["small-tight-tracking", "Negative tracking on small text", /\btext-(xs|sm)\b[^"'`\n]{0,60}\btracking-(tight|tighter)\b|\btracking-(tight|tighter)\b[^"'`\n]{0,60}\btext-(xs|sm)\b/g],
  ["side-tab", "Side-tab accent border", /\bborder-l-[2-8]\b/g],
  ["div-onclick", "Click handler on div/span", /<(div|span)\b[^>]*\son(Click|click)=/g],
  ["img-no-alt", "img without alt", /<img\b(?![^>]*\balt=)[^>]*>/g],
  ["emoji", "Emoji in UI source", /\p{Extended_Pictographic}/gu],
  ["exclamation", "Exclamation mark in UI text", /(?<=[>"'`])[^<>"'`{}\n]*[A-Za-z]!+(?=[\s\p{Extended_Pictographic}\uFE0F]*[<"'`])/gu],
  ["hype", "Hype word", /\b(supercharge[sd]?|seamless(ly)?|unlock(s|ed)?|effortless(ly)?|magical?|revolutioni[sz]e[sd]?|game[- ]chang(ing|er)|next[- ]level|cutting[- ]edge|AI[- ]powered|blazing(ly)?[- ]fast|unleash(es|ed)?|elevate[sd]?|empower(s|ed)?)\b/gi],
  ["fake-data", "Placeholder data", /\$?123,456|\b[Ll]orem ipsum\b|(?<=["'`][^"'`<>\n]*)\[(Name|X|Company|User|Your [A-Za-z ]+)\]|\bJohn Doe\b/g],
  ["em-dash", "Em dash", /—/g],
  ["separator-tic", "Middle-dot separator", / · /g],
  ["arrow-tic", "Arrow glyph in text", /→/g],
  ["sparkle", "Sparkle icon", /\bSparkles?\b|✨/g],
];

// Copy checks only make sense on text people see, so comment lines are skipped for these.
const COPY_CHECKS = new Set(["emoji", "exclamation", "hype", "fake-data", "em-dash", "separator-tic", "arrow-tic"]);
// Allow list from DESIGN.md: "- <check> [in <path fragment>]: why"
function readAllow(dir) {
  for (const f of ["DESIGN.md", "design.md", "docs/DESIGN.md"]) {
    let text; try { text = readFileSync(join(dir, f), "utf8"); } catch { continue; }
    const entries = [];
    const sec = text.split(/^##\s+ui-craft allow\s*$/im)[1];
    if (sec) for (const l of sec.split(/^##\s/m)[0].split("\n")) {
      const m = l.match(/^\s*-\s*([a-z-]+)(?:\s+in\s+([^:]+?))?\s*:\s*(.*)$/);
      if (m) entries.push({ id: m[1], where: m[2]?.trim(), why: m[3].trim(), line: l.trim().replace(/^-\s*/, "") });
    }
    return { file: f, entries };
  }
  return { file: null, entries: [] };
}

// ---------- changed-lines mode (the slop guard) ----------
// node measure.mjs --changed [--base <ref>] [--json]
// Checks only lines added since <ref> (default HEAD) plus untracked UI files, with the firm checks only,
// and skips anything DESIGN.md's "## ui-craft allow" section permits.
if (argv.includes("--changed")) {
  const FIRM = new Set(["hue-gradient", "gradient-text", "glow", "blur-blob", "glass", "transition-all", "loop-animation", "hover-scale", "outline-none", "uppercase-tracked", "small-tight-tracking", "div-onclick", "img-no-alt", "emoji", "hype", "fake-data", "sparkle", "off-grid"]);
  const base = argv.includes("--base") ? argv[argv.indexOf("--base") + 1] : "HEAD";
  const git = (args) => { try { return execSync(`git ${args}`, { stdio: ["ignore", "pipe", "ignore"], maxBuffer: 64 << 20 }).toString(); } catch { return ""; } };
  const root = git("rev-parse --show-toplevel").trim();
  if (!root) { console.log(asJson ? JSON.stringify({ findings: [], note: "not a git repository" }) : "not a git repository"); process.exit(0); }
  process.chdir(root);
  const uiFile = (f) => EXT.has(extname(f)) && !f.split("/").some((s) => SKIP.has(s)) && !/\.(min|test|spec|stories|gen|generated)\./.test(f);
  const added = new Map(); // file -> Set of added line numbers, or "all"
  for (const f of git("ls-files --others --exclude-standard").split("\n").filter(Boolean).filter(uiFile)) added.set(f, "all");
  let file = null;
  for (const line of git(`diff -U0 --no-color ${base} --`).split("\n")) {
    if (line.startsWith("+++ ")) { file = line.startsWith("+++ b/") ? line.slice(6) : null; continue; }
    const h = line.match(/^@@ -\S+ \+(\d+)(?:,(\d+))? @@/);
    if (h && file && uiFile(file)) {
      const start = +h[1], n = h[2] === undefined ? 1 : +h[2];
      if (!added.has(file)) added.set(file, new Set());
      const set = added.get(file);
      if (set !== "all") for (let k = start; k < start + n; k++) set.add(k);
    }
  }
  // Entries without a reason are not honoured, so a bare line can't switch a check off.
  const allow = readAllow(root).entries.filter((a) => a.why);
  const allowed = (id, loc) => allow.some((a) => a.id === id && (!a.where || loc.includes(a.where)));
  const out = [];
  for (const [f, set] of added) {
    let text; try { text = readFileSync(f, "utf8"); } catch { continue; }
    text.split("\n").forEach((line, i) => {
      if ((set !== "all" && !set.has(i + 1)) || line.length > 2000) return;
      const isComment = /^\s*(\/\/|\/\*|\*|\{\/\*|<!--|#)/.test(line);
      const loc = `${f}:${i + 1}`;
      const hit = (id, title, match) => { if (FIRM.has(id) && !allowed(id, loc)) out.push({ check: id, title, loc, match: match.slice(0, 80) }); };
      for (const [id, title, re] of CHECKS) {
        if (isComment && COPY_CHECKS.has(id)) continue;
        if (id === "outline-none" && /focus(-visible)?:(ring|outline-\d|shadow)|focus-within|:focus-visible\s*\{[^}]*outline:\s*\d/.test(line)) continue;
        re.lastIndex = 0;
        const m = line.match(re);
        if (m) hit(id, title, m.slice(0, 3).join(" "));
      }
      for (const m of line.matchAll(/\b[a-z][a-z-]*-\[(-?\d+(?:\.\d+)?)px\]/g)) {
        const v = Math.abs(parseFloat(m[1]));
        if (v % 4 !== 0 && v !== 1 && v !== 2) hit("off-grid", "Off-grid arbitrary px value", m[0]);
      }
    });
  }
  if (asJson) console.log(JSON.stringify({ base, files: added.size, findings: out }, null, 2));
  else {
    console.log(`# Changed lines since ${base}: ${added.size} UI files, ${out.length} findings`);
    for (const x of out) console.log(`- ${x.loc}  [${x.check}] ${x.match}`);
  }
  process.exit(0);
}

const findings = Object.fromEntries(CHECKS.map(([id]) => [id, []]));
const offGrid = [];
const counts = { colors: new Map(), twColors: new Map(), fontSizes: new Map(), weights: new Map(), radii: new Map(), shadows: new Map(), fonts: new Map(), iconSets: new Set() };
let hasReducedMotion = 0, hasColorScheme = 0, hasTabular = 0, animations = 0, roundedFull = 0;
const bump = (m, k) => m.set(k, (m.get(k) || 0) + 1);

for (const file of files) {
  const rel = relative(process.cwd(), file);
  const text = readFileSync(file, "utf8");
  const lines = text.split("\n");
  lines.forEach((line, i) => {
    if (line.length > 2000) return;
    const isComment = /^\s*(\/\/|\/\*|\*|\{\/\*|<!--|#)/.test(line);
    const loc = `${rel}:${i + 1}`;
    for (const [id, , re] of CHECKS) {
      if (isComment && COPY_CHECKS.has(id)) continue;
      re.lastIndex = 0;
      const m = line.match(re);
      if (m) findings[id].push({ loc, match: m.slice(0, 3).join(" ").slice(0, 80) });
    }
    for (const m of line.matchAll(/\b[a-z][a-z-]*-\[(-?\d+(?:\.\d+)?)px\]/g)) {
      const v = Math.abs(parseFloat(m[1]));
      if (v % 4 !== 0 && v !== 1 && v !== 2) offGrid.push({ loc, match: m[0] });
    }
    for (const m of line.matchAll(/#[0-9a-fA-F]{3,8}\b(?![-\w])/g)) if (!/^#[0-9a-fA-F]+$/.test(m[0]) || [4, 5, 7, 9].includes(m[0].length)) bump(counts.colors, m[0].toLowerCase());
    for (const m of line.matchAll(/\b(?:rgba?|hsla?|oklch|oklab|lab|lch)\([^)]*\)/g)) bump(counts.colors, m[0].replace(/\s+/g, ""));
    for (const m of line.matchAll(new RegExp(`\\b(?:bg|text|border|ring|from|via|to|fill|stroke|outline|divide|decoration|accent|caret|shadow)-(${PALETTE})-(\\d{2,3})\\b`, "g"))) bump(counts.twColors, `${m[1]}-${m[2]}`);
    for (const m of line.matchAll(/\btext-(xs|sm|base|lg|xl|[2-9]xl)\b|\btext-\[(\d+(?:\.\d+)?(?:px|rem))\]|font-size:\s*([\d.]+(?:px|rem|em))/g)) bump(counts.fontSizes, m[1] || m[2] || m[3]);
    for (const m of line.matchAll(/\bfont-(thin|extralight|light|normal|medium|semibold|bold|extrabold|black)\b|font-weight:\s*(\d{3})/g)) bump(counts.weights, m[1] || m[2]);
    for (const m of line.matchAll(/\brounded(?:-(?:none|sm|md|lg|xl|2xl|3xl|full|\[[^\]]+\]))?\b(?![-\w])|border-radius:\s*([^;]+)/g)) { bump(counts.radii, m[1] ? m[1].trim() : m[0]); if (m[0] === "rounded-full") roundedFull++; }
    for (const m of line.matchAll(/\bshadow(?:-(?:sm|md|lg|xl|2xl|inner|none|\[[^\]]+\]))?\b(?![-\w])|box-shadow:\s*([^;]+)/g)) bump(counts.shadows, m[1] ? m[1].trim() : m[0]);
    if (/prefers-reduced-motion|motion-safe:|motion-reduce:|useReducedMotion/.test(line)) hasReducedMotion++;
    if (/color-scheme|colorScheme/.test(line)) hasColorScheme++;
    if (/tabular-nums|font-variant-numeric/.test(line)) hasTabular++;
    if (/\banimate-|@keyframes|animation:|framer-motion|motion\.|transition-/.test(line)) animations++;
    for (const m of line.matchAll(/from\s+["'](lucide-react|lucide-vue-next|lucide-svelte|react-icons[^"']*|@heroicons\/[^"']+|@phosphor-icons\/[^"']+|@tabler\/icons[^"']*|@radix-ui\/react-icons|@fortawesome\/[^"']+|react-feather|iconoir-react)["']/g)) counts.iconSets.add(m[1].split("/").slice(0, m[1].startsWith("@") ? 2 : 1).join("/"));
    for (const m of line.matchAll(/import\s*\{([^}]+)\}\s*from\s*["']next\/font\/google["']/g)) m[1].split(",").forEach((f) => bump(counts.fonts, f.trim().replace(/_/g, " ")));
    for (const m of line.matchAll(/@fontsource(?:-variable)?\/([\w-]+)/g)) bump(counts.fonts, m[1].replace(/-/g, " "));
    for (const m of line.matchAll(/fonts\.googleapis\.com\/css2?\?family=([^&"':]+)/g)) bump(counts.fonts, decodeURIComponent(m[1]).replace(/\+/g, " "));
    for (const m of line.matchAll(/font-family:\s*["']?([^,"';]+)/g)) bump(counts.fonts, m[1].trim());
  });
}

const fontsUsed = [...counts.fonts.keys()];
const overused = fontsUsed.filter((f) => OVERUSED_FONTS.some((o) => f.toLowerCase().startsWith(o.toLowerCase())));
const aiHues = [...counts.twColors.keys()].filter((k) => /^(violet|purple|indigo|fuchsia)-/.test(k));
const summary = {
  scanned: files.length,
  distinct: {
    hardcodedColors: counts.colors.size,
    tailwindPaletteColors: counts.twColors.size,
    fontSizes: counts.fontSizes.size,
    fontWeights: counts.weights.size,
    radii: counts.radii.size,
    shadows: counts.shadows.size,
    iconSets: counts.iconSets.size,
  },
  fonts: fontsUsed,
  overusedFonts: overused,
  iconSets: [...counts.iconSets],
  violetFamilyClasses: aiHues,
  roundedFull,
  reducedMotionGuards: hasReducedMotion,
  animationSites: animations,
  colorSchemeDeclared: hasColorScheme > 0,
  tabularNums: hasTabular,
};
const flags = [];
if (summary.distinct.fontSizes > 8) flags.push(`${summary.distinct.fontSizes} distinct font sizes (aim for 3–6 per screen, a scale overall)`);
if (summary.distinct.fontWeights > 3) flags.push(`${summary.distinct.fontWeights} distinct font weights`);
if (summary.distinct.radii > 5) flags.push(`${summary.distinct.radii} distinct radii`);
if (summary.distinct.shadows > 4) flags.push(`${summary.distinct.shadows} distinct shadows`);
if (summary.distinct.iconSets > 1) flags.push(`${summary.distinct.iconSets} icon sets: ${summary.iconSets.join(", ")}`);
if (summary.distinct.hardcodedColors > 24) flags.push(`${summary.distinct.hardcodedColors} hard-coded colour values (tokens missing or bypassed)`);
if (aiHues.length) flags.push(`violet/purple/indigo/fuchsia classes in use: ${aiHues.join(", ")}`);
if (overused.length) flags.push(`overused fonts (fine only if chosen): ${overused.join(", ")}`);
if (animations && !hasReducedMotion) flags.push(`${animations} animation sites and no reduced-motion guard`);
if (!hasTabular) flags.push("no tabular-nums anywhere (check figures in tables and stats)");
const result = { summary, flags, offGridArbitraryPx: offGrid, findings: Object.fromEntries(Object.entries(findings).filter(([, v]) => v.length)) };

if (argv.includes("--allow-report")) {
  // Review DESIGN.md's allow list against the scan: reasons, scope, and whether each entry still matches code.
  const { file, entries } = readAllow(process.cwd());
  const ids = new Set([...CHECKS.map(([id]) => id), "off-grid"]);
  const hits = (id) => (id === "off-grid" ? offGrid : findings[id] || []);
  const report = entries.map((e) => {
    const matched = hits(e.id).filter((h) => !e.where || h.loc.includes(e.where));
    const problems = [];
    if (!ids.has(e.id)) problems.push("unknown check id");
    if (!e.why) problems.push("no reason given (the slop guard ignores this entry)");
    if (!e.where) problems.push("unscoped (allowed everywhere): keep only for a true brand voice");
    if (ids.has(e.id) && !matched.length) problems.push("stale: no matching code in the scanned paths");
    return { entry: e.line, check: e.id, where: e.where || null, matches: matched.length, examples: matched.slice(0, 3).map((h) => h.loc), problems };
  });
  if (asJson) console.log(JSON.stringify({ file, entries: report }, null, 2));
  else {
    console.log(file ? `# Allow list in ${file}: ${entries.length} entries` : "# No DESIGN.md allow list found");
    for (const r of report) console.log(`- ${r.entry}\n    matches: ${r.matches}${r.examples.length ? ` (${r.examples.join(", ")})` : ""}${r.problems.length ? `\n    problems: ${r.problems.join("; ")}` : ""}`);
  }
  process.exit(0);
}

if (asJson) console.log(JSON.stringify(result, null, 2));
else {
  console.log(`# Static scan: ${files.length} files\n`);
  console.log("## Distinct values");
  for (const [k, v] of Object.entries(summary.distinct)) console.log(`- ${k}: ${v}`);
  console.log(`- fonts: ${fontsUsed.join(", ") || "none detected"}`);
  console.log(`- rounded-full uses: ${roundedFull} · tabular-nums uses: ${hasTabular} · reduced-motion guards: ${hasReducedMotion} · color-scheme declared: ${summary.colorSchemeDeclared}\n`);
  if (flags.length) { console.log("## Flags"); flags.forEach((f) => console.log(`- ${f}`)); console.log(); }
  const list = (title, arr) => { if (!arr.length) return; console.log(`## ${title} (${arr.length})`); arr.slice(0, 15).forEach((x) => console.log(`- ${x.loc}  ${x.match}`)); if (arr.length > 15) console.log(`- … ${arr.length - 15} more (use --json for all)`); console.log(); };
  list("Off-grid arbitrary px values", offGrid);
  for (const [id, title] of CHECKS) list(title, findings[id]);
}
