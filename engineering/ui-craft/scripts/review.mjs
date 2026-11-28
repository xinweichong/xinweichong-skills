#!/usr/bin/env node
// ui-craft review server. Zero dependencies (Node 18+).
//
//   node review.mjs <review-dir> [--port 4791] [--open] [--once]
//       Serves references/review/review.html with <review-dir>/data.json and the files beside it
//       (screenshots, mock-ups). The page POSTs decisions, written to <review-dir>/decision.json.
//       --once exits after the first decision is saved, so an agent can run it in the background
//       and be notified when the person has decided.
//   node review.mjs <review-dir> --bundle <out.html>
//       Writes one self-contained HTML file (data and images inlined) for sharing, e.g. as an Artifact.
//       Bundled copies can't post back; the page shows the decisions for copying instead.
import { createServer } from "node:http";
import { readFileSync, writeFileSync, existsSync, statSync } from "node:fs";
import { join, resolve, extname, dirname, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { execFile } from "node:child_process";

const argv = process.argv.slice(2);
const flag = (name, fallback) => (argv.includes(name) ? argv[argv.indexOf(name) + 1] : fallback);
const dir = resolve(argv.find((a, i) => !a.startsWith("--") && !["--port", "--bundle"].includes(argv[i - 1])) || ".");
const dataPath = join(dir, "data.json");
if (!existsSync(dataPath)) {
  console.error(`No data.json in ${dir}. See references/review/README.md for the format.`);
  process.exit(2);
}
const template = join(dirname(fileURLToPath(import.meta.url)), "..", "references", "review", "review.html");
const TYPES = { ".html": "text/html; charset=utf-8", ".json": "application/json", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".gif": "image/gif", ".svg": "image/svg+xml", ".css": "text/css", ".txt": "text/plain; charset=utf-8" };

if (argv.includes("--bundle")) {
  const out = resolve(flag("--bundle"));
  const data = JSON.parse(readFileSync(dataPath, "utf8"));
  const inline = (v) => {
    if (v?.type === "image" && v.src && !/^(data:|https?:)/.test(v.src)) {
      const p = join(dir, v.src);
      if (existsSync(p)) v.src = `data:${TYPES[extname(p).toLowerCase()] || "application/octet-stream"};base64,${readFileSync(p).toString("base64")}`;
    }
  };
  for (const c of data.changes || []) { inline(c.before); inline(c.after); }
  for (const q of data.questions || []) for (const o of q.options) inline(o.render);
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  writeFileSync(out, readFileSync(template, "utf8").replace("<script>", `<script>window.__REVIEW__ = ${json};</script>\n<script>`));
  console.log(`bundled ${out} (${Math.round(statSync(out).size / 1024)} KB)`);
  process.exit(0);
}

const server = createServer((req, res) => {
  const url = new URL(req.url, "http://localhost");
  const send = (code, type, body) => { res.writeHead(code, { "content-type": type, "cache-control": "no-store" }); res.end(body); };
  if (req.method === "POST" && url.pathname === "/decision") {
    let body = "";
    req.on("data", (c) => { body += c; if (body.length > 1e6) req.destroy(); });
    req.on("end", () => {
      try {
        const parsed = JSON.parse(body);
        writeFileSync(join(dir, "decision.json"), JSON.stringify(parsed, null, 2) + "\n");
        send(200, TYPES[".json"], '{"ok":true}');
        console.log(`decision saved: ${join(dir, "decision.json")}`);
        if (argv.includes("--once")) setTimeout(() => process.exit(0), 200);
      } catch { send(400, TYPES[".json"], '{"ok":false}'); }
    });
    return;
  }
  if (req.method !== "GET") return send(405, "text/plain", "method not allowed");
  if (url.pathname === "/") return send(200, TYPES[".html"], readFileSync(template));
  // Files beside data.json only; no escaping the review directory.
  const p = resolve(dir, "." + decodeURIComponent(url.pathname));
  if (!(p === dir || p.startsWith(dir + sep)) || !existsSync(p) || !statSync(p).isFile()) return send(404, "text/plain", "not found");
  send(200, TYPES[extname(p).toLowerCase()] || "application/octet-stream", readFileSync(p));
});

const port = +flag("--port", 4791);
server.on("error", (e) => {
  if (e.code === "EADDRINUSE") { server.listen(0, "127.0.0.1"); return; }
  throw e;
});
server.listen(port, "127.0.0.1", () => {
  const url = `http://127.0.0.1:${server.address().port}/`;
  console.log(`review ready: ${url}`);
  if (argv.includes("--open")) {
    const [cmd, args] = process.platform === "darwin" ? ["open", [url]] : process.platform === "win32" ? ["cmd", ["/c", "start", "", url]] : ["xdg-open", [url]];
    execFile(cmd, args, () => {});
  }
});
