import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `MISSION: Build [APP] on [STACK] with [FEATURES] in ONE pass, no follow-ups.
SCOPE: [APP] = one deployable app; [STACK] pins TS version, runtime, manager. Fill all brackets first.
CONTRACT: strict TS — no any, no unknown-casts, no ts-expect-error. arktype at every boundary. Failures are typed Result, exhausted in a switch; never throw across layers, no silent catch. Pure functions; no globals, no magic strings.
PROOF: \`pnpm typecheck && pnpm lint && pnpm test && pnpm build\`: all green, zero warnings, else NOT done. Show gate log verbatim, test count + coverage, smoke run of core flow. List files changed + why.
TESTS: vitest per branch + ≥1 fast-check property test per invariant + Playwright e2e, critical path.
MODES: [MODE=lean] drops e2e + property tests (tiny CLI); [MODE=full] adds a11y + perf budget; [MODE=api] swaps Playwright for contract tests.
REFUSE: no TODOs, stubs, placeholders, dead code. Never weaken a gate to pass. Gate red: say so, fix, re-run — never ship red.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote entry.txt (${entry.length} chars) to ${outDir}`);
