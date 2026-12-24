---
title: Phase 3 - Mobile and Shared Code
phase: 3
weeks: 5
tags: [waypoint, phase]
---

# Phase 3: Mobile App and Shared Code (5 weeks)
Back to [[00 Index]] · Prev: [[Phase 2 - Web App MVP]] · Next: [[Phase 4 - Maps and Geospatial]]

**Headline concept:** React Native in a monorepo, sharing logic (not forcing shared UI).

## 3.L Learning checklist
### 3.L1 React Native fundamentals
- [ ] How RN works: JS thread, native modules, the New Architecture (Fabric/TurboModules), Hermes
- [ ] Core components: `View`, `Text`, `Pressable`, `ScrollView`, `FlatList`/`FlashList`
- [ ] Styling with `StyleSheet` and Flexbox differences from web
- [ ] No DOM: what web habits do not transfer (CSS cascade, hover, `div`)
- [ ] Platform differences (`Platform`, safe areas, keyboard avoidance, status bar)
- [ ] List performance: keys, `getItemLayout`, windowing, memoized rows
- [ ] Gestures and animation: Reanimated + Gesture Handler concepts

### 3.L2 Expo ecosystem
- [ ] Expo managed workflow, config plugins, prebuild/continuous native generation
- [ ] Expo Router (file-based routing), layouts, params, modals, tabs
- [ ] Dev builds vs Expo Go (and why you will need dev builds)
- [ ] EAS Build, EAS Update (OTA), app versioning and runtime versions
- [ ] Environment variables in Expo, per-build profiles

### 3.L3 Mobile-specific concerns
- [ ] Secure storage (Keychain/Keystore via `expo-secure-store`) vs AsyncStorage
- [ ] App lifecycle: foreground/background, focus events, refetch on focus
- [ ] Network status handling (`NetInfo`)
- [ ] Permissions model (iOS vs Android)
- [ ] Deep links, universal links, app links (concepts; build in Phase 5)
- [ ] Accessibility on mobile: `accessibilityLabel`, roles, TalkBack/VoiceOver

### 3.L4 Monorepo + Metro
- [ ] How Metro resolves workspace packages with pnpm
- [ ] Symlink issues, `watchFolders`, `nodeModulesPaths`, dependency hoisting settings
- [ ] Single React/RN version across packages (no duplicates)
- [ ] Package `exports`, `main`, platform extensions (`.native.ts`, `.web.ts`)

### 3.L5 Code-sharing strategy (write ADR-004)
- [ ] Compare: shared logic only / shared primitives / universal UI (RN Web, Tamagui, NativeWind)
- [ ] Decide your depth and record tradeoffs (maintenance cost, native feel, web semantics)
- [ ] Define the boundary rule: what lives in `core`, `ui`, `apps/*`

### 3.L6 Mobile testing
- [ ] React Native Testing Library vs web differences
- [ ] Maestro flows (YAML), selectors, running on emulator
- [ ] Simulator/emulator setup on Windows (Android Studio emulator; iOS needs a Mac or cloud build)
- [ ] Testing on a real device

### Spikes
- [ ] Spike: Expo app that imports a function from `packages/core`
- [ ] Spike: login + secure token storage round trip
- [ ] Spike: one FlatList with 1,000 items, measure scroll smoothness

## 3.I Implementation checklist
### 3.I1 App foundation
- [ ] Expo app wired to the monorepo; Metro resolves shared packages
- [ ] Expo Router structure: auth stack and main tabs
- [ ] Typed API client reused from `packages/core`
- [ ] Environment configuration for dev/staging/prod
- [ ] Safe-area, keyboard handling, status bar done correctly

### 3.I2 Auth on mobile
- [ ] Login and signup screens (shared Zod schemas reused)
- [ ] Tokens in secure storage; silent refresh
- [ ] Session restored on cold start
- [ ] Logout clears everything, including the query cache

### 3.I3 Feature parity
- [ ] Trip list with pull-to-refresh
- [ ] Trip create/edit/delete
- [ ] Trip detail and itinerary view
- [ ] Add/edit/delete items
- [ ] Reorder items (long-press drag)
- [ ] Empty/loading/error states consistent with web

### 3.I4 Shared packages
- [ ] Hooks (queries/mutations) shared with web via `packages/core` (platform-agnostic)
- [ ] `packages/ui` created: design tokens (colors, spacing, type) shared as plain data
- [ ] Small set of cross-platform primitives (Button, Text, Card) implemented per platform behind one API
- [ ] ADR-004 written and linked from the README

### 3.I5 Quality
- [ ] Component tests on key mobile screens
- [ ] Maestro smoke flow: login → create trip → add item
- [ ] Maestro flow runs in CI or documented local run (choose; note tradeoff)
- [ ] Accessibility labels on interactive elements
- [ ] App icon and splash screen set

### 3.I6 Builds and distribution
- [ ] EAS project configured with dev/preview/production profiles
- [ ] Android preview build installed on a real device
- [ ] iOS build path decided (needs Apple Developer account for TestFlight; note cost/timing)
- [ ] OTA update channel configured (EAS Update) and tested once
- [ ] Build/versioning policy written in README

## 3.X Exit criteria
- [ ] Same account works on web and mobile and sees the same trips
- [ ] `packages/core` consumed by api, web, and mobile with no duplicated validators
- [ ] A build runs on a physical device
- [ ] Can explain how Metro finds workspace packages and why you chose your sharing depth

## 3.R Reflection (learning log)
- What surprised me:
- What I would change:
- Open questions for Claude:

## Review
- [ ] Ready for Claude review
- [ ] Claude reviewed (notes: )
