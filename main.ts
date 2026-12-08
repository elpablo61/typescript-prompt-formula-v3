import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `MISSION: Build [APP] on [STACK] with [FEATURES] — in ONE pass, zero follow-up fixes.
SCOPE: [APP] is one deployable app; [STACK] pins TS version, runtime, and package manager. Fill every bracket before pasting — no blanks.
CONTRACT: strict TS, no any, no unknown-casts, no ts-expect-error. Validate every boundary with arktype. Model failures as typed Result, never throw across layers. Pure functions; no globals, no magic strings.
PROOF: run \`pnpm typecheck && pnpm lint && pnpm test && pnpm build\` — all green, zero warnings, or it is NOT done. Then show the full gate log, test count, and a manual smoke run. List every file changed and why.
TESTS: vitest unit per branch + fast-check property tests for invariants + one Playwright happy-path e2e.
MODES: [MODE=lean] drops e2e + property tests for tiny CLIs; [MODE=full] adds a11y + perf-budget checks.
REFUSE: no TODOs, stubs, placeholders, or commented-out code. If any gate is red, say so, fix it, re-run — never ship red.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote entry.txt (${entry.length} chars) to ${outDir}`);
