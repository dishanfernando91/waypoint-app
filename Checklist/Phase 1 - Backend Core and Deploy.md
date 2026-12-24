---
title: Phase 1 - Backend Core and Deploy
phase: 1
weeks: 4
tags: [waypoint, phase]
---

# Phase 1: Backend Core and First Deploy (4 weeks)
Back to [[00 Index]] · Prev: [[Phase 0 - Foundations]] · Next: [[Phase 2 - Web App MVP]]

**Headline concept:** a deployed, authenticated, tested API on a real database.

## 1.L Learning checklist
### 1.L1 Relational modeling
- [ ] Entities, relationships (1:1, 1:N, N:M with join tables)
- [ ] Normalization (1NF-3NF) and when to denormalize
- [ ] Primary keys: serial vs UUID vs ULID/UUIDv7 tradeoffs
- [ ] Foreign keys, `ON DELETE` behaviors (cascade, restrict, set null)
- [ ] Constraints: `NOT NULL`, `UNIQUE`, `CHECK`
- [ ] Timestamps, `timestamptz` and why never plain `timestamp`
- [ ] Soft delete vs hard delete
- [ ] Ordering items: integer position vs fractional indexing vs linked list (note for Phase 7)

### 1.L2 SQL beyond the ORM
- [ ] Joins (inner, left), aggregates, `GROUP BY`
- [ ] Transactions, isolation levels at a high level
- [ ] Indexes: B-tree, composite order, when an index is *not* used
- [ ] `EXPLAIN ANALYZE` reading basics
- [ ] N+1 queries: what, why, how to spot
- [ ] Migrations: forward-only mindset, safe vs unsafe changes

### 1.L3 ORM (Drizzle)
- [ ] Schema definition, relations, inferred types
- [ ] Query builder vs raw SQL escape hatch
- [ ] Migration generation and running in CI/production
- [ ] Seed scripts

### 1.L4 Auth fundamentals
- [ ] Hashing vs encryption; why argon2id/bcrypt, salt, work factor
- [ ] Sessions (cookie) vs JWT: tradeoffs, revocation problem
- [ ] Access + refresh token pattern; refresh rotation and reuse detection
- [ ] Cookie flags: `HttpOnly`, `Secure`, `SameSite`
- [ ] CSRF vs XSS: which attack each design choice invites
- [ ] OWASP Top 10 skim; OWASP ASVS auth section skim
- [ ] Password reset flow design (do not build email yet)
- [ ] Self-test: can draw the refresh-rotation sequence and explain token theft detection

### 1.L5 API design
- [ ] tRPC concepts: routers, procedures, context, middleware, input validation
- [ ] tRPC vs REST vs GraphQL: pros/cons (ADR-003)
- [ ] Error modeling: typed errors, status mapping
- [ ] Pagination: offset vs cursor
- [ ] Idempotency and why it matters later (offline sync)
- [ ] Input validation at the boundary (Zod), never trust the client

### 1.L6 Node backend practice
- [ ] Fastify request lifecycle, plugins, hooks
- [ ] Config via validated env vars (fail fast at boot)
- [ ] Structured logging (pino), log levels, request IDs
- [ ] Graceful shutdown

### 1.L7 Deployment
- [ ] Containerizing Node apps (multi-stage, prune dev deps)
- [ ] 12-factor app principles (config, logs, disposability)
- [ ] Hosting options compared (ADR-010): PaaS vs VPS
- [ ] Managed Postgres, connection limits, SSL
- [ ] Health checks and readiness vs liveness
- [ ] Secrets management in CI and host

### Spikes (write result in the Index spike log)
- [ ] Spike: bare register/login with hashed passwords, tested via REST client
- [ ] Spike: refresh-token rotation in a toy script
- [ ] Spike: deploy a hello-world container to the chosen host

## 1.I Implementation checklist
### 1.I1 Database
- [ ] Tables: users, trips, trip_days, itinerary_items (with position)
- [ ] Constraints and indexes justified in a short comment/ADR
- [ ] Migrations committed; run from a clean database
- [ ] Seed script with realistic demo trip data

### 1.I2 API foundation
- [ ] Fastify app bootstrap with validated config
- [ ] tRPC wired into Fastify
- [ ] Request ID + structured logs
- [ ] Central error handling (no stack traces leaked)
- [ ] `/health` and `/ready` endpoints
- [ ] CORS configured deliberately (not `*`)
- [ ] Rate limiting on auth endpoints

### 1.I3 Auth
- [ ] Register with email + password (validation, duplicate handling)
- [ ] Login, logout
- [ ] Access token + rotating refresh token, stored hashed server-side
- [ ] Refresh reuse detection revokes the token family
- [ ] Auth middleware/context providing the current user
- [ ] Password strength rule and constant-time comparison
- [ ] Generic error messages (no user enumeration)

### 1.I4 Trip domain
- [ ] Create / read / update / delete trip (ownership enforced)
- [ ] Days and itinerary items CRUD
- [ ] Reorder items within a day
- [ ] Pagination on trip list
- [ ] Validation schemas live in `packages/core` and are reused

### 1.I5 Testing
- [ ] Unit tests for pure domain logic
- [ ] Integration tests with Testcontainers (real Postgres)
- [ ] Auth tests: happy path, wrong password, expired token, reused refresh token
- [ ] Authorization tests: user A cannot read/modify user B's trip
- [ ] Coverage report generated (a signal, not a target)

### 1.I6 Docker and deploy
- [ ] Production Dockerfile (multi-stage, non-root, small image)
- [ ] Image builds in CI
- [ ] Live deployment with managed Postgres and secrets configured
- [ ] Migrations run safely on deploy
- [ ] CD: merge to `main` → deploy automatically
- [ ] Rollback procedure written down and tried once
- [ ] Custom domain + HTTPS (optional but valuable)

### 1.I7 Docs
- [ ] API documented (route list or generated docs)
- [ ] ADR-002 (auth), ADR-003 (API style), ADR-010 (hosting)
- [ ] README updated: run, test, deploy

## 1.X Exit criteria
- [ ] Live API: register, login, create trip, refresh token, all verified by hand
- [ ] CI runs integration tests with a real Postgres and is green
- [ ] Push to `main` auto-deploys
- [ ] Authorization negative tests exist and pass
- [ ] Can explain refresh rotation and why JWT-only has a revocation problem

## 1.R Reflection (learning log)
- What surprised me:
- What I would change:
- Open questions for Claude:

## Review
- [ ] Ready for Claude review
- [ ] Claude reviewed (notes: )
