---
title: Waypoint Roadmap Index
tags: [waypoint, roadmap]
---

# Waypoint: Roadmap and Progress Tracker

> [!info] How we use this
> - **You** tick boxes as you finish items (`- [x]`). In Obsidian, just click them.
> - **Claude** reads these files on request, checks them against your actual work, and gives feedback on your code. Claude does **not** write application code unless you explicitly ask.
> - When a phase is ready, tick **"Ready for Claude review"** at the bottom of its file. Claude then reviews your repo against the phase's *Exit criteria* and ticks **"Claude reviewed"** (with notes) or lists gaps.
> - Never delete unticked items. If scope changes, strike it through (`~~item~~`) and add a one-line reason. That keeps an honest history.

## Assumptions
- About 8-10 hours a week. About 30% of that is study and research.
- About 36-37 weeks end to end. Scale the weeks to your real availability.
- Weekly rhythm: 2 study sessions, 3 build sessions, 1 short Friday review (update the learning log and tick boxes).

## Default stack (decide once, record in ADR-001)
| Concern | Default |
|---|---|
| Monorepo | pnpm workspaces + Turborepo, strict TypeScript |
| Web | React + Vite |
| Mobile | Expo (React Native) + Expo Router |
| Backend | Node + Fastify + tRPC + Zod |
| Data | PostgreSQL (+ PostGIS from Phase 4), Drizzle ORM |
| Cache and pubsub | Redis |
| Realtime | WebSockets, then Yjs |
| Infra | Docker, GitHub Actions, Fly.io / Railway / VPS |
| Tests | Vitest, Testing Library, Testcontainers, Playwright, Maestro, k6 |

## Phases
| # | Phase | Weeks | Status | Claude reviewed |
|---|---|---|---|---|
| 0 | [[Phase 0 - Foundations]] | 2 | ☐ | ☐ |
| 1 | [[Phase 1 - Backend Core and Deploy]] | 4 | ☐ | ☐ |
| 2 | [[Phase 2 - Web App MVP]] | 4 | ☐ | ☐ |
| 3 | [[Phase 3 - Mobile and Shared Code]] | 5 | ☐ | ☐ |
| 4 | [[Phase 4 - Maps and Geospatial]] | 4 | ☐ | ☐ |
| 5 | [[Phase 5 - Sharing and Permissions]] 🏁 | 3 | ☐ | ☐ |
| 6 | [[Phase 6 - Realtime]] | 4 | ☐ | ☐ |
| 7 | [[Phase 7 - Offline and Collaborative Editing]] | 6-7 | ☐ | ☐ |
| 8 | [[Phase 8 - Polish and Production]] | 4 | ☐ | ☐ |
| 9 | [[Phase 9 - Stretch Goals]] (optional) | open | ☐ | ☐ |

🏁 After Phase 5 you have a complete, resume-worthy product. Everything after is depth.

## Rules that protect your sanity
- [ ] One headline concept per phase. Do not start the next phase's study early.
- [ ] Spike before building: a throwaway proof, then the real thing.
- [ ] Any decision that takes more than 1 day: pick the default, write an ADR, move on.
- [ ] Scope creep goes to the **Later list** below, never into the current phase.
- [ ] CI stays green. If it goes red, fix it before new work.
- [ ] Deployed state always matches `main`.

## Standing artifacts
### ADR log (add a line per ADR)
- [ ] ADR-001: Stack and monorepo choices
- [ ] ADR-002: Auth strategy
- [ ] ADR-003: API style (tRPC vs REST)
- [ ] ADR-004: Cross-platform code sharing strategy
- [ ] ADR-005: Map provider and geocoding
- [ ] ADR-006: Authorization model
- [ ] ADR-007: Realtime transport and scaling
- [ ] ADR-008: Sync / offline strategy
- [ ] ADR-009: CRDT choice and persistence
- [ ] ADR-010: Hosting and deployment

### Spike log (throwaway proofs; one line each: question, result, date)
-

### Later list (ideas parked on purpose)
-

### Learning log
One file per phase, kept inside that phase's note under *Reflection*.
