#!/usr/bin/env node
// ui-craft slop guard (Stop hook). Zero dependencies.
//
// Runs only in projects whose CLAUDE.md or AGENTS.md carries the ui-craft block (written by /ui-craft:init).
// Checks UI lines added since HEAD with measure.mjs --changed (firm checks, DESIGN.md allow list honoured).
// New findings block the stop once with a reason Claude can act on; findings already reported this
// session, or a second stop in a row, pass through as a visible warning instead.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { tmpdir } from "node:os";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const pass = (msg) => {
  if (msg) process.stdout.write(JSON.stringify({ systemMessage: msg }));
  process.exit(0);
};

let input = {};
try { input = JSON.parse(readFileSync(0, "utf8") || "{}"); } catch {}
const cwd = input.cwd || process.cwd();

let root;
try { root = execFileSync("git", ["rev-parse", "--show-toplevel"], { cwd, stdio: ["ignore", "pipe", "ignore"] }).toString().trim(); } catch { pass(); }

const enabled = ["CLAUDE.md", "AGENTS.md", ".claude/CLAUDE.md"].some((f) => {
  try { return readFileSync(join(root, f), "utf8").includes("ui-craft:start"); } catch { return false; }
});
if (!enabled) pass();

const measure = join(dirname(fileURLToPath(import.meta.url)), "..", "skills", "refine-design", "scripts", "measure.mjs");
let findings = [];
try {
  const out = execFileSync(process.execPath, [measure, "--changed", "--json"], { cwd: root, stdio: ["ignore", "pipe", "ignore"], timeout: 25000, maxBuffer: 16 << 20 });
  findings = JSON.parse(out.toString()).findings || [];
} catch { pass(); }
if (!findings.length) pass();

// Report each finding to Claude once per session; line numbers shift, so key on file, check and matched text.
const key = (f) => `${f.loc.replace(/:\d+$/, "")}|${f.check}|${f.match}`;
const seenFile = join(tmpdir(), `ui-craft-guard-${(input.session_id || "nosession").replace(/[^\w-]/g, "")}.json`);
let seen = [];
try { if (existsSync(seenFile)) seen = JSON.parse(readFileSync(seenFile, "utf8")); } catch {}
const fresh = findings.filter((f) => !seen.includes(key(f)));

const list = (arr) => arr.slice(0, 12).map((f) => `- ${f.loc} [${f.check}] ${f.title}: ${f.match}`).join("\n") + (arr.length > 12 ? `\n- … and ${arr.length - 12} more` : "");

if (!fresh.length || input.stop_hook_active) {
  pass(`ui-craft slop guard: ${findings.length} unresolved finding${findings.length === 1 ? "" : "s"} in changed UI lines (run \`node ${measure} --changed\` to list them).`);
}

try { writeFileSync(seenFile, JSON.stringify([...new Set([...seen, ...findings.map(key)])])); } catch {}
process.stdout.write(JSON.stringify({
  decision: "block",
  reason: `ui-craft slop guard: the UI lines changed since the last commit introduce ${fresh.length} firm issue${fresh.length === 1 ? "" : "s"}:\n${list(fresh)}\n\nFix them before finishing. If one is a deliberate brand choice, add \`- <check> in <path fragment>: <why>\` under \`## ui-craft allow\` in DESIGN.md instead, and say so.`,
}));
process.exit(0);
