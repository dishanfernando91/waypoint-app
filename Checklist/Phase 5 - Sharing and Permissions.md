---
title: Phase 5 - Sharing and Permissions
phase: 5
weeks: 3
tags: [waypoint, phase, milestone]
---

# Phase 5: Sharing, Groups and Permissions (3 weeks) 🏁
Back to [[00 Index]] · Prev: [[Phase 4 - Maps and Geospatial]] · Next: [[Phase 6 - Realtime]]

**Headline concept:** authorization done right, enforced in one place and tested adversarially.

> [!success] Milestone
> After this phase you have a complete, deployable product. Record a demo video and update your resume and portfolio.

## 5.L Learning checklist
### 5.L1 Authorization models
- [ ] Authentication vs authorization, clearly distinguished
- [ ] RBAC vs ABAC vs ownership-based vs relationship-based (ReBAC)
- [ ] Where to enforce: route, service layer, database (row-level security concept)
- [ ] Centralized policy function vs scattered `if` checks
- [ ] IDOR / broken object-level authorization (OWASP API Top 10 #1)
- [ ] Principle of least privilege; default deny
- [ ] ADR-006 drafted

### 5.L2 Invites and sharing
- [ ] Secure token generation (CSPRNG, length, store hashed)
- [ ] Expiring and single-use tokens, revocation
- [ ] Public read-only links: unguessable IDs vs signed tokens
- [ ] Privacy: what a viewer or anonymous visitor may see (redact private notes?)
- [ ] Email invite vs link invite tradeoffs (spam, abuse)

### 5.L3 Links into the app
- [ ] iOS Universal Links, Android App Links (`assetlinks.json`, AASA file)
- [ ] Expo Router deep link handling and fallbacks when app not installed
- [ ] Link preview basics (Open Graph/Twitter cards) and why SPAs struggle (note for Phase 9 SSR)

### 5.L4 Security hygiene
- [ ] Rate limiting and abuse prevention for invite endpoints
- [ ] Audit logging: what to record (who, what, when) and what not to (secrets, PII)
- [ ] Session/device management concepts

### Spikes
- [ ] Spike: write the policy function on paper (role × action matrix) before coding

## 5.I Implementation checklist
### 5.I1 Data model
- [ ] `trip_members` with roles: owner, editor, viewer
- [ ] Exactly one owner invariant; ownership transfer rule decided
- [ ] `invites` table: token hash, role, expiry, uses, created_by, revoked_at
- [ ] `share_links` (public read-only) with enable/disable
- [ ] Migrations and seed data for multi-user trips

### 5.I2 Authorization layer
- [ ] Role × action matrix documented in the repo
- [ ] Single policy module (`can(user, action, trip)`) used by every procedure
- [ ] Default-deny: new procedures fail until a policy is declared
- [ ] Data queries scoped by membership (no "fetch then check" leaks)
- [ ] Members list / role change / remove member (owner only)
- [ ] Leave trip; prevent last owner leaving

### 5.I3 Invite and share flows
- [ ] Create invite link with role and expiry
- [ ] Accept invite (logged-in and "log in then accept" paths)
- [ ] Revoke invite / expired invite / already-used invite messages
- [ ] Toggle public read-only link on/off
- [ ] Public share page (web), no auth needed, no write capabilities

### 5.I4 Client UX
- [ ] Members panel with roles on web and mobile
- [ ] UI reflects permissions (hide/disable what the user cannot do) while the server still enforces
- [ ] Deep link opens the invite/trip on mobile
- [ ] Graceful "no access" and "link expired" screens

### 5.I5 Adversarial testing
- [ ] Matrix test: every role × every procedure, expected allow/deny
- [ ] IDOR tests: guess another trip's ID/item ID in every endpoint
- [ ] Expired, revoked, reused and malformed invite tokens
- [ ] Viewer cannot mutate via any route
- [ ] Removed member loses access immediately
- [ ] Playwright: two-user flow (owner invites, editor edits, viewer blocked)

### 5.I6 Docs and demo
- [ ] ADR-006 finalized
- [ ] Security notes page in docs (threat model lite)
- [ ] Demo seed: multi-user sample trip
- [ ] **Demo video recorded (3-5 min)** and linked in the README
- [ ] Resume bullet(s) drafted

## 5.X Exit criteria
- [ ] Two real accounts collaborate with different roles on the live app
- [ ] The permission matrix test passes in CI
- [ ] No endpoint returns data without a membership/share check
- [ ] Can explain IDOR and how your design prevents it

## 5.R Reflection (learning log)
- What surprised me:
- What I would change:
- Open questions for Claude:

## Review
- [ ] Ready for Claude review (this one deserves a security-focused review)
- [ ] Claude reviewed (notes: )
