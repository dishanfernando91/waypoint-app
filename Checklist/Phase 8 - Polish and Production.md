---
title: Phase 8 - Polish and Production
phase: 8
weeks: 4
tags: [waypoint, phase]
---

# Phase 8: Product Polish and Production Readiness (4 weeks)
Back to [[00 Index]] · Prev: [[Phase 7 - Offline and Collaborative Editing]] · Next: [[Phase 9 - Stretch Goals]]

**Headline concept:** operating software, not just building it.

Items are tiered. **Must** items are required to call the project finished. **Should** and **Could** items are chosen by interest and time.

## 8.L Learning checklist
### Observability
- [ ] Three pillars: logs, metrics, traces; what each answers
- [ ] Structured logs, correlation/request IDs, log levels and sampling
- [ ] OpenTelemetry concepts: spans, context propagation, exporters
- [ ] Error tracking (Sentry): release tracking, source maps, breadcrumbs, PII scrubbing
- [ ] RED/USE metrics; SLI/SLO/error budget (concepts)
- [ ] Alerting: symptom-based, avoiding noisy alerts

### Reliability and operations
- [ ] Backups vs replication; RPO and RTO
- [ ] Restore drills (a backup you never restored is a hope, not a backup)
- [ ] Zero-downtime deploys, migrations that are backward compatible (expand/contract)
- [ ] Feature flags (concept)
- [ ] Incident write-ups (postmortem format, blameless)

### Security hardening
- [ ] Security headers (CSP, HSTS, X-Content-Type-Options, Referrer-Policy)
- [ ] Dependency auditing, Dependabot/Renovate, supply-chain hygiene (lockfile, provenance)
- [ ] Secret scanning, rotating secrets
- [ ] Rate limiting and abuse protection review
- [ ] Privacy: data inventory, deletion/export (GDPR-style basics), cookie consent concept

### Performance and quality
- [ ] Profiling Node (flame graph), DB slow query log
- [ ] Web: bundle analysis, image optimization, caching headers, CDN
- [ ] Mobile: startup time, memory, list performance, Hermes profiling
- [ ] Accessibility audit with WCAG 2.2 AA checklist
- [ ] Internationalization concepts (ICU message format, pluralization, RTL, date/number formatting)

### Notifications and jobs
- [ ] Push notification architecture (APNs/FCM via Expo push service)
- [ ] Notification permissions UX and opt-out
- [ ] Job queue (BullMQ): retries, backoff, scheduling, dead-letter handling
- [ ] Email delivery basics (SPF, DKIM, DMARC awareness)

### Release engineering
- [ ] App Store / Play Store requirements (privacy policy, data safety form, screenshots)
- [ ] TestFlight and Play internal testing tracks
- [ ] Semantic versioning, changelog, release notes
- [ ] OTA update policy: what may ship via OTA vs needs a store build

### Spikes
- [ ] Spike: kill DB, restore from backup into a fresh instance, verify
- [ ] Spike: trace one request across web → API → DB

## 8.I Implementation checklist
### Must
- [ ] Error tracking on web, mobile, and API (with releases + source maps)
- [ ] Structured logging with request IDs end to end
- [ ] Basic metrics dashboard (latency, error rate, connections) and 1-2 alerts
- [ ] Automated DB backups + **a documented, rehearsed restore**
- [ ] Rate limiting across public endpoints
- [ ] Security headers set; dependency audit passing; secret scanning on
- [ ] Production env separate from staging (or documented single-env decision)
- [ ] README: architecture overview, local setup, deploy, troubleshooting
- [ ] Architecture diagrams (system, data model, realtime flow)
- [ ] Seed/demo data script for live demos
- [ ] Account deletion + data export (basic)
- [ ] Accessibility pass on core flows

### Should
- [ ] Push notifications (invites, trip changes, reminders)
- [ ] Background job queue (reminders, digests, cleanups)
- [ ] Trip export: ICS calendar and/or PDF
- [ ] Email for invites/password reset (with a provider)
- [ ] Performance budget enforced in CI (bundle size / Lighthouse)
- [ ] TestFlight and Play internal track builds
- [ ] OpenTelemetry tracing

### Could
- [ ] Budget tracking and expense splitting with "who owes whom" settlement (debt simplification algorithm)
- [ ] Multi-currency with exchange-rate caching
- [ ] Trip templates and duplication
- [ ] i18n with at least 2 languages
- [ ] Feature flags
- [ ] Storybook for shared UI

## 8.T Testing and quality
- [ ] Full E2E suite green in CI (web) + mobile smoke flow
- [ ] k6 load test re-run on production-like environment, results recorded
- [ ] Mutation of core flows by chaos check (restart API during active session; recover)
- [ ] Test coverage reviewed for gaps in critical paths (auth, permissions, sync)
- [ ] Flaky tests fixed or quarantined with an issue

## 8.D Documentation and portfolio
- [ ] Final ADR review (all ADRs up to date)
- [ ] Case study write-up: problem, architecture, hardest challenges, what you would do differently
- [ ] Demo script (5-min and 15-min versions)
- [ ] Demo video updated
- [ ] Resume bullets and LinkedIn/portfolio entry drafted
- [ ] Interview Q&A sheet: 15 questions about your own system with answers
- [ ] Public repo hygiene: no secrets in history, license, contribution notes

## 8.X Exit criteria
- [ ] A stranger can set up the project from the README alone
- [ ] A production error appears in the error dashboard and alerts you
- [ ] A restore from backup has been performed successfully
- [ ] Can demo the full product live in 5 minutes without notes

## 8.R Reflection (learning log)
- What surprised me:
- What I would change:
- Open questions for Claude:

## Review
- [ ] Ready for Claude review
- [ ] Claude reviewed (notes: )
