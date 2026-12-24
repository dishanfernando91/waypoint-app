---
title: Phase 2 - Web App MVP
phase: 2
weeks: 4
tags: [waypoint, phase]
---

# Phase 2: Web App MVP (4 weeks)
Back to [[00 Index]] · Prev: [[Phase 1 - Backend Core and Deploy]] · Next: [[Phase 3 - Mobile and Shared Code]]

**Headline concept:** server state vs client state, and a first end-to-end test.

## 2.L Learning checklist
### 2.L1 Modern React depth
- [ ] Rendering model: render vs commit, reconciliation, keys
- [ ] Effects: when *not* to use them ("You Might Not Need an Effect")
- [ ] State colocation, lifting state, derived state vs stored state
- [ ] Context: use cases and re-render pitfalls
- [ ] Suspense and error boundaries
- [ ] `useTransition`, `useDeferredValue` (when and why)
- [ ] Memoization: `memo`, `useMemo`, `useCallback`, and when they actually help
- [ ] Concurrent features overview; React Compiler concept
- [ ] Self-test: can explain why a component re-rendered, using React DevTools Profiler

### 2.L2 Server state with TanStack Query
- [ ] Query keys design, stale time vs cache time
- [ ] Mutations, invalidation, optimistic updates and rollback
- [ ] Prefetching, dependent queries, pagination/infinite queries
- [ ] Integrating with tRPC's React client
- [ ] Query cancellation and race conditions

### 2.L3 Routing, forms, and UX
- [ ] Router choice (TanStack Router / React Router) and route-level data loading
- [ ] Protected routes and redirect-after-login
- [ ] React Hook Form + Zod resolver, shared schemas
- [ ] Controlled vs uncontrolled inputs
- [ ] Loading, empty, error, and offline states as first-class design
- [ ] Drag and drop approach (dnd-kit): concepts, accessibility, keyboard support

### 2.L4 Styling and design system basics
- [ ] Choose approach (CSS Modules, Tailwind, vanilla-extract, etc.), note in ADR
- [ ] Design tokens: color, spacing, type scale, radius
- [ ] Responsive design, container queries
- [ ] Dark mode via CSS variables / `prefers-color-scheme`

### 2.L5 Accessibility
- [ ] Semantic HTML first, ARIA only when needed
- [ ] Keyboard navigation, focus management, focus traps
- [ ] Color contrast, reduced motion
- [ ] Screen reader smoke test (NVDA on Windows)
- [ ] axe DevTools usage

### 2.L6 Testing
- [ ] Testing Library philosophy: query by role, test behavior
- [ ] Mocking network (MSW) vs hitting a real test API
- [ ] Playwright: locators, auto-waiting, fixtures, traces
- [ ] Test data strategy: seeded users, isolated state per test
- [ ] Flaky test causes and cures

### 2.L7 Web performance basics
- [ ] Core Web Vitals (LCP, INP, CLS)
- [ ] Code splitting, lazy routes, bundle analysis
- [ ] Lighthouse and the Performance panel

### Spikes
- [ ] Spike: drag-and-drop reorder of a list with keyboard support
- [ ] Spike: optimistic update with forced server failure to see rollback
- [ ] Spike: a Playwright test against the deployed API

## 2.I Implementation checklist
### 2.I1 App shell
- [ ] Vite + React + TS app wired into monorepo
- [ ] Routing with public and protected areas
- [ ] API client from `packages/core`, typed end-to-end
- [ ] Auth state: login, signup, logout, silent refresh
- [ ] Global error boundary and 404 route
- [ ] Layout with responsive navigation

### 2.I2 Trip features
- [ ] Trip list (empty/loading/error states, pagination)
- [ ] Create/edit/delete trip with form validation
- [ ] Trip detail with day-by-day view
- [ ] Add/edit/delete itinerary item
- [ ] Reorder items (drag-and-drop + keyboard alternative)
- [ ] Optimistic updates for reorder and edit
- [ ] Confirm dialogs on destructive actions
- [ ] Time handling: store UTC, display in trip/local timezone (decide + document)

### 2.I3 Shared code extraction
- [ ] Types, Zod schemas, API client in `packages/core`
- [ ] Formatting helpers (dates, durations, currency) in `packages/core`
- [ ] Hooks that are platform-agnostic moved out of the web app
- [ ] Documented rule: what goes in `core` vs `apps/web`

### 2.I4 UX and accessibility
- [ ] Toasts/inline feedback for success and failure
- [ ] Focus management on dialogs and route changes
- [ ] axe check passes on main screens
- [ ] Keyboard-only walkthrough of the main journey
- [ ] Dark mode (optional but good practice for tokens)

### 2.I5 Testing
- [ ] Component tests for forms and list behavior
- [ ] Tests for custom hooks with meaningful logic
- [ ] **Playwright E2E 1:** sign up → create trip → add item → reload → data persists
- [ ] **Playwright E2E 2:** login fails with wrong password shows error
- [ ] E2E run in CI against docker-compose (web + API + DB)
- [ ] Playwright traces uploaded as CI artifacts on failure

### 2.I6 Deploy
- [ ] Web build deployed (static host or container)
- [ ] Environment-specific API URL via build config
- [ ] CD for web on merge to `main`
- [ ] Lighthouse run recorded; budget noted

## 2.X Exit criteria
- [ ] Live web app on a public URL, full journey works
- [ ] E2E passes in CI on every PR
- [ ] No console errors on main flows
- [ ] `packages/core` is imported by both api and web
- [ ] Can explain server vs client state and why TanStack Query exists

## 2.R Reflection (learning log)
- What surprised me:
- What I would change:
- Open questions for Claude:

## Review
- [ ] Ready for Claude review
- [ ] Claude reviewed (notes: )
