---
title: Phase 6 - Realtime
phase: 6
weeks: 4
tags: [waypoint, phase]
---

# Phase 6: Real-time Features (4 weeks)
Back to [[00 Index]] · Prev: [[Phase 5 - Sharing and Permissions]] · Next: [[Phase 7 - Offline and Collaborative Editing]]

**Headline concept:** long-lived connections, reliable reconnection, and horizontal scaling.

## 6.L Learning checklist
### 6.L1 WebSocket fundamentals
- [ ] HTTP upgrade handshake, frames, ping/pong
- [ ] WebSocket vs SSE vs long polling: when each wins
- [ ] Connection lifecycle: connect, auth, heartbeat, close codes
- [ ] Reconnection with exponential backoff + jitter
- [ ] Message ordering, delivery guarantees (at-most-once vs at-least-once)
- [ ] Backpressure and message size limits
- [ ] Socket.IO vs raw `ws`: what the library adds (rooms, fallbacks, acks)

### 6.L2 Auth and authorization over sockets
- [ ] Authenticating at handshake (token in first message / subprotocol / cookie) and tradeoffs
- [ ] Re-validating on token expiry; kicking removed members mid-session
- [ ] Per-message authorization (reuse Phase 5 policy module)
- [ ] Origin checks, rate limiting messages

### 6.L3 Pub/sub and scaling
- [ ] Why a single in-memory room list breaks with 2+ servers
- [ ] Redis pub/sub vs streams; the Socket.IO Redis adapter idea
- [ ] Sticky sessions vs stateless design
- [ ] Event design: event naming, payload versioning, idempotent handling
- [ ] Self-test: can draw message flow for 2 servers and 3 clients in one trip room

### 6.L4 Presence and ephemeral state
- [ ] Presence model: join/leave, TTLs in Redis, heartbeat expiry
- [ ] Handling multiple tabs/devices per user
- [ ] Typing/cursor-style signals: throttling and coalescing
- [ ] Ephemeral vs persisted data (what belongs in Postgres vs Redis)

### 6.L5 Live location
- [ ] Platform location APIs: accuracy vs battery, update intervals
- [ ] Foreground vs background location, platform policy requirements
- [ ] Privacy-by-design: opt-in, time-limited, visible indicator, stop on demand
- [ ] Throttling, distance filters, batching
- [ ] Data retention: do not store history unless needed

### 6.L6 Load and resilience testing
- [ ] k6 basics, scenarios, thresholds; WebSocket support
- [ ] What to measure: connections, latency percentiles, memory, CPU
- [ ] Chaos basics: kill a server, drop network

### Spikes
- [ ] Spike: two-tab chat room over WebSocket with reconnect
- [ ] Spike: two server instances + Redis fan-out proof
- [ ] Spike: location update loop on a device, measure battery over 30 minutes

## 6.I Implementation checklist
### 6.I1 Gateway
- [ ] WebSocket server integrated with API (same auth)
- [ ] Authenticated connection; rejects unauthenticated sockets
- [ ] Trip-scoped rooms; join only if member (policy-checked)
- [ ] Heartbeat and dead-connection cleanup
- [ ] Redis adapter/pub-sub so 2+ API instances work
- [ ] Graceful shutdown drains connections

### 6.I2 Live data sync (simple version)
- [ ] Server emits events on item create/update/delete/reorder
- [ ] Clients update TanStack Query cache from events (no full refetch storms)
- [ ] Event envelope with version, trip id, actor, timestamp
- [ ] Ignore own echoes; handle out-of-order events safely
- [ ] Reconnect → resync missed changes (fetch since cursor)

### 6.I3 Presence
- [ ] "Who's viewing" avatars on web and mobile
- [ ] Presence TTL in Redis; stale entries expire
- [ ] Multi-device handling per user

### 6.I4 Live location sharing
- [ ] Opt-in toggle with duration (e.g. 1h) and clear indicator
- [ ] Mobile sends throttled location updates
- [ ] Members see each other on the map (web + mobile)
- [ ] Auto-stop on expiry, logout, or leaving the trip
- [ ] No location history persisted (or documented and justified)
- [ ] Permission denied/revoked handled gracefully

### 6.I5 Group polls
- [ ] Create poll on a stop/choice, vote, change vote, close poll
- [ ] Live tallies via events
- [ ] Roles: viewers cannot vote (or documented decision)
- [ ] Persistence and result history

### 6.I6 Testing
- [ ] Integration tests: socket auth, room join denial, message fan-out
- [ ] **Playwright with two browser contexts:** user A edits, user B sees it live
- [ ] Test reconnect: drop network, change data, restore, verify resync
- [ ] Removed member is disconnected/loses events
- [ ] **k6 load test:** target concurrent connections defined and result recorded
- [ ] Results table in docs (connections, p95 latency, resource use)

### 6.I7 Docs
- [ ] ADR-007: transport choice and scaling approach
- [ ] Event catalog documented (names, payloads, who emits)
- [ ] Sequence diagrams for connect, edit, reconnect flows

## 6.X Exit criteria
- [ ] Two-user live-edit E2E passes in CI
- [ ] 2 API instances behind the host still deliver events across instances
- [ ] Network drop → recovery works with no manual refresh
- [ ] Can explain how Redis makes multi-instance WebSockets work

## 6.R Reflection (learning log)
- What surprised me:
- What I would change:
- Open questions for Claude:

## Review
- [ ] Ready for Claude review
- [ ] Claude reviewed (notes: )
