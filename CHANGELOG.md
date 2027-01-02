# Changelog

## 1.1.2 - 2027-01-02

### Fixes
- The icon of the header is now the one of the project: a house and its clock, instead of a chart.

## 1.1.1 - 2027-01-01

### Fixes
- **`animations: false`** stops everything that moves in the card: its transitions too, and what still moved outside the illustrated header. Its states and its buttons stay.

### Performance
- The JavaScript files of the release are minified: they are about a quarter smaller, so dashboards download and read them faster. Nothing else changes.

## 1.1.0 - 2026-12-19

### Features

- Illustrated header larder wall: a pinned shopping list that grows and turns amber/red with restock urgency (and flutters when urgent), a ticking wall clock and a market basket next to the shelf.
- Header animations loop seamlessly over 4 s (negative delays, periods dividing 4 s); README GIFs now cover the full loop.

## 1.0.1 - 2026-12-17

### Fixes

- Replace the README header icon with the official tinted MDI badge (`mdi:home-clock`) matching the card family.
- Document all animated supply shelf states under **Screenshots -> Animations** in `README.md`.

## 1.0.0 - 2026-12-17

### Features

- First release: the **Home Autonomy Card** (`custom:home-autonomy-card`) and **Home Autonomy Mini Card** (`custom:home-autonomy-mini-card`)
- Illustrated 90 px header showing a household supply shelf with proportional stock bars, urgency indicators and day/night theme adaptation
- Unified consumables & stock tracking: aggregates explicit `resources` and optional auto-discovered Home Assistant autonomy/stock sensors, sorted by estimated stockout date
- Next purchases checklist & forecast budget: flags items below threshold within the configurable horizon, sums their unit prices and supports one-tap **Add to shopping list** (`todo.add_item` / `shopping_list.add_item`) with confirmation feedback
- Autonomous history analytics: derives consumption rate and days left from 30-day Home Assistant history when only a level/stock entity is configured
- Visual editor for both cards, compact mode, 22 languages, zero external runtime dependencies
