---
title: Phase 7 - Offline and Collaborative Editing
phase: 7
weeks: 6-7
tags: [waypoint, phase, hard]
---

# Phase 7: Offline-first and Collaborative Editing (6-7 weeks)
Back to [[00 Index]] · Prev: [[Phase 6 - Realtime]] · Next: [[Phase 8 - Polish and Production]]

**Headline concept:** distributed-systems thinking: eventual consistency, conflicts, and convergence.

> [!warning] Scope guard
> Two sub-milestones: **7a Offline-first** and **7b CRDT collaboration**. If 7b stalls, ship 7a with simple conflict rules, record why in ADR-009, and revisit later. Do not let this phase absorb the whole project.

---
# 7a: Offline-first (3 weeks)

## 7a.L Learning checklist
### Local-first concepts
- [ ] Offline-first vs offline-tolerant vs local-first definitions
- [ ] Read paper/talk overview: "Local-first software" (Ink & Switch), skim
- [ ] CAP theorem and eventual consistency in plain language
- [ ] Source of truth: server-authoritative vs local-authoritative

### Sync design
- [ ] Mutation queue pattern: persist, order, retry, dedupe
- [ ] Idempotency keys and why replays must be safe
- [ ] Optimistic UI vs confirmed state, rollback strategy
- [ ] Conflict types: concurrent field edit, edit-vs-delete, reorder collisions
- [ ] Strategies: last-write-wins, field-level merge, server-wins with notice, manual resolution
- [ ] Logical clocks: Lamport timestamps, hybrid logical clocks (HLC), version vectors (concepts)
- [ ] Delta sync with cursors vs full resync; tombstones for deletes
- [ ] ADR-008 drafted

### Storage
- [ ] SQLite on mobile (expo-sqlite): schema, migrations on device
- [ ] IndexedDB on web (Dexie): transactions, versioning
- [ ] Storage quotas and eviction on web
- [ ] Existing sync engines reviewed (PowerSync, ElectricSQL, WatermelonDB, TinyBase) and why you build or buy

### Web offline
- [ ] Service workers: lifecycle, caching strategies (cache-first, network-first, stale-while-revalidate)
- [ ] Workbox concepts; PWA manifest and installability
- [ ] Background Sync API (and its limited support)

### Offline maps
- [ ] Tile packs: region download, size estimates, storage limits
- [ ] Licensing for offline tiles

### Spikes
- [ ] Spike: queue three mutations offline, replay in order, observe idempotency
- [ ] Spike: deliberately conflicting edits from two clients, observe LWW losing data
- [ ] Spike: service worker caching the app shell

## 7a.I Implementation checklist
### Local persistence
- [ ] Local DB schema mirroring trips/days/items (+ sync metadata columns)
- [ ] Reads served from local store first
- [ ] Web: IndexedDB cache; Mobile: SQLite cache
- [ ] Cache versioning and migration strategy

### Sync engine
- [ ] Persistent mutation queue (survives app restart)
- [ ] Client-generated IDs (UUID/ULID) so offline creates work
- [ ] Idempotency keys on mutations; server dedupes
- [ ] Server change feed since cursor (pull) + push of queued changes
- [ ] Deletes via tombstones
- [ ] Conflict policy implemented and documented per field type
- [ ] Retry with backoff; poison-message handling (permanent failures surfaced)
- [ ] Sync triggers: app foreground, connectivity regained, manual pull

### UX
- [ ] Sync status indicator (offline, syncing, up to date, error)
- [ ] Pending-change badges
- [ ] Conflict notifications where needed
- [ ] Offline banner and graceful disabled actions (e.g. search needing network)
- [ ] PWA installable; app shell works offline

### Offline maps
- [ ] Download a trip's region for offline use (mobile)
- [ ] Storage management UI (see size, delete)

### Testing
- [ ] Unit tests for queue ordering, dedupe, and conflict resolution
- [ ] Integration: replay same mutation twice, effect applied once
- [ ] Playwright: go offline → edit → go online → server has the change
- [ ] Maestro (or manual script): airplane mode flow on device
- [ ] Fuzz/property-style test for merge function (fast-check)

## 7a Exit criteria
- [ ] Create/edit/delete a trip item fully offline on both platforms, then sync correctly
- [ ] No duplicate or lost data in the replay and conflict tests
- [ ] ADR-008 finalized

---
# 7b: Collaborative editing with CRDTs (3-4 weeks)

## 7b.L Learning checklist
### CRDT theory
- [ ] State-based vs operation-based CRDTs
- [ ] Core types: G-Counter, LWW-Register, OR-Set, sequence CRDTs
- [ ] Why text and list ordering is hard (interleaving anomalies)
- [ ] Convergence guarantees: commutative, associative, idempotent merges
- [ ] CRDT vs Operational Transform: tradeoffs and history
- [ ] Tombstone growth and garbage collection

### Yjs
- [ ] `Y.Doc`, `Y.Map`, `Y.Array`, `Y.Text`, transactions
- [ ] Updates, state vectors, encoding/diffing
- [ ] Providers: websocket, persistence (IndexedDB), awareness protocol
- [ ] Undo/redo (`UndoManager`) semantics
- [ ] Server-side: Hocuspocus / y-websocket and persistence to Postgres
- [ ] Document granularity: one doc per trip vs per day (memory, sync cost)
- [ ] How CRDT docs coexist with your relational data (source of truth boundary)
- [ ] Authorization for CRDT updates (can viewers send updates? no)
- [ ] ADR-009 drafted

### Spikes
- [ ] Spike: two tabs editing a shared `Y.Array` offline, then merging
- [ ] Spike: persist a Y.Doc to Postgres and reload
- [ ] Spike: awareness cursors across two clients

## 7b.I Implementation checklist
### Model and storage
- [ ] Decide which data is CRDT-backed (e.g. itinerary order, notes) vs plain relational
- [ ] Define Y.Doc structure for a trip/day
- [ ] Persist updates/snapshots in Postgres; compaction strategy
- [ ] Migration path from existing relational data to Y.Doc
- [ ] Projection: CRDT state → relational columns for queries (or documented denormalization)

### Server
- [ ] Collaboration server (Hocuspocus or custom) with auth and per-doc authorization
- [ ] Viewers: read-only connections; editors: read/write
- [ ] Rate limiting and max update size
- [ ] Snapshot + incremental updates; load-on-demand and unload idle docs
- [ ] Horizontal scaling story documented (Redis extension or single-doc-owner routing)

### Client
- [ ] Yjs binding on web (and mobile if included in scope)
- [ ] Reorder and edit operations through Yjs
- [ ] Presence: collaborator avatars, cursors/selection on notes
- [ ] Offline edits stored locally (y-indexeddb) and merged on reconnect
- [ ] Undo/redo scoped to the local user's actions

### Testing
- [ ] Two clients editing the same day concurrently converge identically
- [ ] Offline edits on both sides merge without loss
- [ ] Property-style test: random operation sequences always converge
- [ ] Playwright: two contexts, offline edits, reconnect, same final state
- [ ] Viewer cannot write (negative test)
- [ ] Memory/size measurement for a large trip doc

### Docs
- [ ] ADR-009 finalized (why Yjs, doc granularity, persistence, limits)
- [ ] Diagram: client ↔ collab server ↔ Postgres
- [ ] Known limitations list (honest!)

## 7b Exit criteria
- [ ] Two users edit the same day offline, reconnect, and converge without data loss (automated test)
- [ ] Can explain CRDT convergence and tombstones in 3 minutes without notes

## 7.R Reflection (learning log)
- What surprised me:
- What I would change:
- Open questions for Claude:

## Review
- [ ] 7a ready for Claude review
- [ ] 7a Claude reviewed (notes: )
- [ ] 7b ready for Claude review
- [ ] 7b Claude reviewed (notes: )
