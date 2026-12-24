---
title: Phase 0 - Foundations
phase: 0
weeks: 2
tags: [waypoint, phase]
---

# Phase 0: Foundations and Setup (2 weeks)
Back to [[00 Index]] · Next: [[Phase 1 - Backend Core and Deploy]]

**Headline concept:** a professional monorepo with CI before any feature exists.

## 0.L Learning checklist
### 0.L1 TypeScript at strict level
- [x] Understand `strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes` and what each prevents
- [x] Generics with constraints and defaults
- [x] Discriminated unions and exhaustive `switch` with `never`
- [x] Utility types: `Pick`, `Omit`, `Partial`, `Record`, `ReturnType`, `Awaited`
- [x] `satisfies`, `as const`, template literal types
- [x] Type narrowing, type guards, assertion functions
- [x] Declaration files, module resolution (`bundler` vs `node16`), project references
- [x] Zod: schema → inferred type, `parse` vs `safeParse`, transforms, refinements
- [x] Self-test: can explain why `any` vs `unknown` matters, without notes

### 0.L2 Monorepos
- [ ] What a workspace is and how pnpm symlinks packages (`workspace:*`)
- [ ] Why pnpm's strict `node_modules` catches phantom dependencies
- [ ] Turborepo: tasks, `dependsOn`, `outputs`, local cache, remote cache concept
- [ ] Internal package patterns: "just-in-time" source packages vs built packages
- [ ] Versioning/changelog tools exist (Changesets) and when they matter (read, no need to adopt)
- [ ] Self-test: can explain why a change in `packages/core` re-runs only affected tasks

### 0.L3 Docker
- [ ] Image vs container vs volume vs network
- [ ] Layer caching and why instruction order matters
- [ ] Multi-stage builds, slim/alpine/distroless tradeoffs
- [ ] `docker compose`: services, depends_on + healthchecks, env files, named volumes
- [ ] `.dockerignore` and why it matters
- [ ] Running as non-root

### 0.L4 Git and workflow
- [ ] Trunk-based development, short-lived branches
- [ ] Conventional Commits and why (changelogs, readability)
- [ ] Rebase vs merge, interactive rebase on your own branch
- [ ] Branch protection concept (require CI to pass)

### 0.L5 CI basics
- [ ] GitHub Actions: workflow, job, step, runner, matrix, `needs`
- [ ] Caching dependencies, secrets, environment variables
- [ ] Reading a failed run's logs efficiently

### 0.L6 Tooling
- [ ] ESLint flat config, typescript-eslint, import ordering rules
- [ ] Prettier and the "formatter vs linter" split
- [ ] Husky + lint-staged (pre-commit)
- [ ] `.editorconfig`, Node version pinning (`.nvmrc` or `engines`)

## 0.I Implementation checklist
### 0.I1 Repository
- [ ] Git repo initialized, `.gitignore` reviewed, remote on GitHub
- [ ] README with project vision, stack, and "how to run" placeholder
- [ ] `LICENSE` decision made
- [ ] Node + pnpm versions pinned and documented

### 0.I2 Monorepo skeleton
- [ ] `pnpm-workspace.yaml` created
- [ ] `apps/web`, `apps/mobile`, `apps/api` placeholders
- [ ] `packages/core`, `packages/config`, `packages/ui` placeholders
- [ ] Turborepo pipeline for `build`, `lint`, `typecheck`, `test`
- [ ] Shared `tsconfig` base consumed by every package
- [ ] Shared ESLint + Prettier config package
- [ ] One internal package imported by another (proves the wiring)

### 0.I3 Quality gates
- [ ] Pre-commit hook runs lint-staged
- [ ] Commit message lint (commitlint) configured
- [ ] Vitest installed with one trivial passing test in `packages/core`

### 0.I4 Docker
- [ ] `docker-compose.yml` with Postgres (with healthcheck and a named volume)
- [ ] `.env.example` committed, real `.env` ignored
- [ ] `docker compose up` works from a clean clone
- [ ] Documented in README

### 0.I5 CI
- [ ] Workflow: install → lint → typecheck → test
- [ ] Dependency caching working (second run is faster)
- [ ] Branch protection: PRs need green CI
- [ ] Status badge in README

### 0.I6 Decisions
- [ ] ADR-001 written (stack and why, alternatives considered)
- [ ] Learning-log template created in this note

## 0.X Exit criteria
- [ ] A fresh clone → `pnpm install` → `docker compose up` → `pnpm test` works using only the README
- [ ] A PR triggers green CI; a deliberately broken PR turns CI red
- [ ] Every package typechecks under strict mode
- [ ] Can explain monorepo, Turborepo caching, and Docker layer caching aloud

## 0.R Reflection (learning log)
- What surprised me:
- What I would change:
- Open questions for Claude:

## Review
- [ ] Ready for Claude review
- [ ] Claude reviewed (notes: )
