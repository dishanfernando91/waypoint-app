---
title: Phase 9 - Stretch Goals
phase: 9
weeks: open
tags: [waypoint, phase, optional]
---

# Phase 9: Stretch Goals (optional)
Back to [[00 Index]] · Prev: [[Phase 8 - Polish and Production]]

> [!tip] Pick one at a time
> Only start after Phase 8's exit criteria. Each track is independent. Treat each like a mini-phase: study, spike, build, test, reflect.

## 9A AI itinerary assistant
### Learning
- [ ] LLM API basics: messages, system prompts, structured output, tool calling
- [ ] Prompt design for constrained outputs; validating model output with Zod
- [ ] Cost, latency, rate limits, caching, streaming responses
- [ ] Evaluation: building a small test set, regression checks
- [ ] Safety: prompt injection from user-supplied content, data minimization
### Implementation
- [ ] Suggest stops/day plans from trip constraints (dates, budget, interests)
- [ ] Output validated against the same Zod schemas as manual entry
- [ ] Human-in-the-loop: suggestions are previewed, never auto-applied
- [ ] Usage limits per user; cost monitoring
- [ ] Eval set + automated checks in CI
- [ ] ADR and honest limitations in README

## 9B Server-side rendering for share pages (Next.js or similar)
### Learning
- [ ] SSR vs SSG vs ISR vs CSR; hydration; streaming
- [ ] Open Graph / Twitter cards; why link previews need server HTML
- [ ] Caching and revalidation
### Implementation
- [ ] Public share page SSR with rich preview (title, image, summary)
- [ ] Dynamic OG image generation
- [ ] SEO basics: metadata, sitemap, canonical URLs
- [ ] Core Web Vitals comparison vs the SPA version recorded

## 9C Infrastructure as code and orchestration
### Learning
- [ ] Terraform: providers, state, modules, plan/apply workflow
- [ ] Container orchestration concepts; Kubernetes (k3s) basics: pods, deployments, services, ingress, config/secrets
- [ ] Zero-downtime rollout, health probes, autoscaling concepts
### Implementation
- [ ] Reproducible environment definition in code
- [ ] Deployment manifests/Helm chart
- [ ] Pipeline deploys to the cluster
- [ ] Documented cost and tradeoff vs the simple PaaS

## 9D Visual and design-system quality
- [ ] Storybook for shared UI with accessibility addon
- [ ] Visual regression tests (Playwright snapshots or Chromatic)
- [ ] Documented design tokens and component guidelines

## 9E Advanced mobile
- [ ] Background location with correct platform policy handling
- [ ] Widgets / live activities (platform-specific)
- [ ] Native module written for one feature (learning the bridge)
- [ ] Share-sheet extension: "save place to Waypoint"

## 9F Data and analytics
- [ ] Event tracking with privacy-respecting analytics
- [ ] Simple product dashboard (trips created, active collaborators)
- [ ] Materialized views / read models for stats

## Review
- [ ] Ready for Claude review
- [ ] Claude reviewed (notes: )
