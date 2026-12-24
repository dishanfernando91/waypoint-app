---
title: Phase 4 - Maps and Geospatial
phase: 4
weeks: 4
tags: [waypoint, phase]
---

# Phase 4: Maps and Geospatial (4 weeks)
Back to [[00 Index]] · Prev: [[Phase 3 - Mobile and Shared Code]] · Next: [[Phase 5 - Sharing and Permissions]]

**Headline concept:** geospatial data end to end, from database to map layer.

## 4.L Learning checklist
### 4.L1 Geospatial fundamentals
- [ ] Latitude/longitude, WGS84, and the lng/lat vs lat/lng ordering trap
- [ ] Map projections (Web Mercator) and why distances distort
- [ ] GeoJSON: Point, LineString, Polygon, Feature, FeatureCollection
- [ ] Bounding boxes, great-circle distance (Haversine) vs planar
- [ ] Geohash / H3 / quadkey concepts (awareness)

### 4.L2 Map rendering (MapLibre)
- [ ] Vector tiles vs raster tiles
- [ ] Style spec: sources, layers, paint/layout properties
- [ ] Markers/annotations vs data-driven layers (and when each scales)
- [ ] Clustering (supercluster / built-in source clustering)
- [ ] Camera: zoom, bearing, pitch, `fitBounds`
- [ ] Map events: click, move, idle; avoiding re-render storms
- [ ] Provider options and licensing/billing (ADR-005)
- [ ] Tile hosting options and attribution requirements

### 4.L3 PostGIS
- [ ] `geometry` vs `geography`, SRID 4326
- [ ] Spatial indexes (GiST) and why a spatial query without one is slow
- [ ] Key functions: `ST_DWithin`, `ST_Distance`, `ST_MakePoint`, `ST_AsGeoJSON`, `ST_Within`
- [ ] Storing points and lines; storing precision/accuracy
- [ ] ORM support: using raw SQL fragments safely with Drizzle

### 4.L4 External geo APIs
- [ ] Geocoding (forward vs reverse) and its limits
- [ ] Routing / directions and travel-time APIs; free options and quotas
- [ ] Rate limits, caching strategies, terms of use (Nominatim usage policy)
- [ ] Debouncing search-as-you-type; cancellation

### 4.L5 Mobile maps
- [ ] MapLibre RN specifics; native module needing a dev build
- [ ] Location permissions (foreground only for now)
- [ ] Performance of map + list together

### 4.L6 Algorithms (optional but great for interviews)
- [ ] Route ordering as TSP: nearest neighbor heuristic, 2-opt idea
- [ ] Complexity discussion: why exact TSP does not scale

### Spikes
- [ ] Spike: render GeoJSON markers + line on web with MapLibre
- [ ] Spike: PostGIS `ST_DWithin` on 10,000 seeded points, with and without index; compare `EXPLAIN`
- [ ] Spike: geocode a query with caching and debouncing

## 4.I Implementation checklist
### 4.I1 Data model
- [ ] Add PostGIS extension to docker-compose and production DB
- [ ] Add location fields to itinerary items (point, name, address, place metadata)
- [ ] GiST index on location column
- [ ] Migration safe for existing rows (nullable at first)
- [ ] Seed data with real coordinates for a demo trip

### 4.I2 API
- [ ] Place search endpoint (proxy geocoder, never expose keys to clients)
- [ ] Response caching + rate limiting for geocoder calls
- [ ] "Stops near this point" query using `ST_DWithin`
- [ ] Trip bounding-box endpoint (for `fitBounds`)
- [ ] Distance/travel-time between consecutive stops (with fallback if API fails)
- [ ] Input validation on coordinates (range checks)

### 4.I3 Web map
- [ ] Map component in the trip view with stop markers
- [ ] Day-colored routes/lines between stops
- [ ] Marker click → item detail; list hover ↔ marker highlight
- [ ] Clustering on dense trips
- [ ] Place search with autocomplete UI
- [ ] Pick a location by clicking the map
- [ ] Map attribution displayed
- [ ] Map code lazy-loaded (bundle impact measured)

### 4.I4 Mobile map
- [ ] Same trip map on mobile
- [ ] Place search and pick-on-map
- [ ] Smooth interaction with list/bottom sheet
- [ ] Permissions requested with a clear rationale

### 4.I5 Smart planning
- [ ] Travel time between stops shown in the itinerary
- [ ] Warn when a day's schedule is infeasible (travel time vs gap)
- [ ] Optional: "optimize order" for a day using a heuristic
- [ ] Unit tests for scheduling/distance logic in `packages/core`

### 4.I6 Testing
- [ ] Integration test: spatial query returns expected rows (Testcontainers with PostGIS image)
- [ ] Unit tests: GeoJSON conversion, coordinate validation, ordering heuristic
- [ ] Playwright: add a place via search, see marker, reload, still there (geocoder stubbed)
- [ ] Geocoder mocked in CI (no live external calls)

### 4.I7 Docs
- [ ] ADR-005 (map and geocoding provider)
- [ ] Architecture diagram updated with geo data flow
- [ ] Quotas/costs and fallback behavior documented

## 4.X Exit criteria
- [ ] Trip shows on a map on web and mobile with ordered route
- [ ] Spatial query is indexed (verified via `EXPLAIN`)
- [ ] No API keys or secrets in client bundles
- [ ] Can explain geometry vs geography and why GiST matters

## 4.R Reflection (learning log)
- What surprised me:
- What I would change:
- Open questions for Claude:

## Review
- [ ] Ready for Claude review
- [ ] Claude reviewed (notes: )
