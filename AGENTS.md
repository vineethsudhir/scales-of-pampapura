# AGENTS.md — HampiTrader (`scales-of-pampapura`)

Operating rules for all AI managers, implementers, and reviewers working in this repository.

---

## 1. Operating Mechanism

- **Worktrees & self-verification:** every coding task runs in its own isolated git worktree (`isolation: "worktree"`). Implementers MUST run `npm run check` (`tsc --noEmit && vite build && node --test`) before handing off.
- **Outcome-first briefs & explicit dissent:** briefs state the goal, acceptance criteria, file ownership, and hard constraints (with *why* each constraint exists). Mark unverified symbol guesses as `[unverified]`. Delegates must flag material flaws in a brief or balance model before implementing.
- **Blocking "decide before you ship" gate:** managers must resolve or escalate any delegate warning, balance anomaly, or contract departure before committing or merging.
- **Bounded scope & diagnostic retries:** split large campaign/world milestones into cleanly verifiable slices; if a delegation fails, diagnose infra/quota vs. scope before retrying.
- **Irreversible-action approval gate:** require explicit CEO/CTO approval before deploying to production, merging to `main`, changing external hosting/DNS, or incurring spend.

---

## 2. Project-Specific Guardrails

- **Offline-first & zero external runtime assets:** keep the PWA self-contained; verify bundle size and triangle budgets when adding 3D models.
- **Visual & spatial verification:** for 3D monument/landscape/interior changes, verify triangle budgets, gateway clearances, randomized bounds across seeds, and silhouettes from the game's camera angle.
- **Simulation balance:** when changing economy, seasons, or progression rules, run `npm run balance` and report key metrics (completion rate, softlock count, runtime).
- **Handoff format:** report (1) files changed + exact command results (`npm run check`, `npm run balance`), (2) any `Departures / Decide-before-ship` flags, and (3) any recurring pitfall worth recording here.
