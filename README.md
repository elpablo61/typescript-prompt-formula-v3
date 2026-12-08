# One-Shot TypeScript Prompt Formula (v3)

[![One-Shot TypeScript Prompt Formula](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![Rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/elpablo61/typescript-prompt-formula-v3/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![Reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/elpablo61/typescript-prompt-formula-v3/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

A reusable prompt formula — in MISSION / CONTRACT / PROOF form — that a developer hands to an AI coding agent to ship a clean, zero-bug TypeScript app in a single pass.

## How it works

`main.ts` writes the formula to `entry.txt` (979 chars). Run it with:

```sh
node main.ts
```

## The formula

- **MISSION** — build `[APP]` on `[STACK]` with `[FEATURES]` in one pass, zero follow-up fixes.
- **SCOPE** — every bracket filled before pasting; `[STACK]` pins the TS version, runtime, and package manager.
- **CONTRACT** — strict TS with no escape hatches, arktype boundary validation, typed `Result` failures, pure functions.
- **PROOF** — one non-negotiable gate chain (`pnpm typecheck && pnpm lint && pnpm test && pnpm build`) plus the evidence the agent must show before calling the app shipped.
- **TESTS** — vitest units per branch, fast-check property tests for invariants, one Playwright happy-path e2e.
- **MODES** — `[MODE=lean]` for tiny CLIs, `[MODE=full]` adds a11y and perf-budget checks.
- **REFUSE** — no TODOs, stubs, or placeholders; a red gate is never shipped.
