# ha-home-autonomy-card

<!-- ha-marketplace:exclude-start -->
[![Marketplace](https://img.shields.io/badge/Marketplace-Custom-41BDF5.svg)](https://www.home-assistant.io/integrations/marketplace/)
[![HACS Validation](https://github.com/juju35/ha-home-autonomy-card/actions/workflows/hacs.yml/badge.svg)](https://github.com/juju35/ha-home-autonomy-card/actions/workflows/hacs.yml)
[![Validate](https://github.com/juju35/ha-home-autonomy-card/actions/workflows/validate.yml/badge.svg)](https://github.com/juju35/ha-home-autonomy-card/actions/workflows/validate.yml)
[![Lint](https://github.com/juju35/ha-home-autonomy-card/actions/workflows/lint.yml/badge.svg)](https://github.com/juju35/ha-home-autonomy-card/actions/workflows/lint.yml)
[![Release](https://img.shields.io/github/v/release/juju35/ha-home-autonomy-card)](https://github.com/juju35/ha-home-autonomy-card/releases/latest)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://github.com/juju35/ha-home-autonomy-card/blob/main/LICENSE)
[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-FFDD00?logo=buymeacoffee&logoColor=black)](https://buymeacoffee.com/julienstep9)
<!-- ha-marketplace:exclude-end -->

<p align="center"><img src="https://raw.githubusercontent.com/juju35/ha-home-autonomy-card/main/images/icon.svg" alt="Home Autonomy Card" width="120"></p>

<p align="center">💛 <b>Free and open source.</b> Support my work with a coffee or a <a href="https://github.com/juju35/ha-home-autonomy-card">star on GitHub ⭐</a><br>
<a href="https://buymeacoffee.com/julienstep9"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="36"></a></p>

Illustrated Lovelace cards for Home Assistant **household autonomy**: aggregate your existing stock and autonomy sensors (pellets, softener salt, rainwater, filters, ink, coffee beans, batteries…), sort resources by estimated stockout date, see your upcoming purchases with forecast budget, and add due items to your Home Assistant shopping list in one tap.

The cards work both with explicit autonomy sensors **and autonomously** from Home Assistant history — point them at a level or stock `input_number` / `sensor` (or leave `resources` empty to auto-discover matching entities), and they estimate daily consumption and days remaining automatically.

[![Open your Home Assistant instance and open a repository inside the Marketplace.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=juju35&repository=ha-home-autonomy-card&category=plugin)

| Card | Type | What it shows |
|---|---|---|
| [Home Autonomy](#home-autonomy) | `custom:home-autonomy-card` | Illustrated supply shelf header, soonest stockout, restock count, forecast budget, sorted depletion bars and one-tap shopping list checklist. |
| [Home Autonomy mini](#home-autonomy-mini) | `custom:home-autonomy-mini-card` | Two lines with a circular autonomy ring, soonest item, due count & budget, quick add-to-list button and zoom to the full card. |

| Home Autonomy Card | Home Autonomy Mini Card |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-home-autonomy-card/main/screenshots/card.png" alt="home autonomy card" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-home-autonomy-card/main/screenshots/mini-card.png" alt="home autonomy mini card" width="380"><br><img src="https://raw.githubusercontent.com/juju35/ha-home-autonomy-card/main/screenshots/mini-card-zoom.png" alt="home autonomy mini card expanded" width="400"> |

## Features

- Two cards: **Home Autonomy** (`custom:home-autonomy-card`) and **Home Autonomy mini** (`custom:home-autonomy-mini-card`), the mini card opening the full card in place
- **Illustrated 90 px header**: a household supply shelf with up to six containers whose fill bars and status color reflect your soonest-to-deplete items; the scene follows Home Assistant's light and dark themes (`illustration_theme` forces day or night), and tapping the scene or soonest tile opens Home Assistant's `more-info` dialog
- **Sorted depletion overview**: aggregates explicit `resources` (or auto-discovered stock/autonomy sensors) and sorts them ascending by remaining days, highlighting `warning_days` (21 d by default) and `critical_days` (7 d by default)
- **Next purchases & forecast budget**: lists items due within `horizon_days` (30 d by default) with checkboxes, sums `unit_price` in your Home Assistant currency, and pushes selected items to your to-do / shopping list in one tap
- **Autonomous history mode**: when a resource only exposes a stock or level sensor (`entity` or `level_entity`) without an `autonomy_entity`, the card derives daily consumption from downward changes over 30 days of Home Assistant history (ignoring restock spikes)
- Visual editor for both cards, compact mode (`compact: true` or `home-autonomy-mini-card`), light and dark themes, 22 languages (see [Translations](#translations)), single bundle with no external dependency

## Supported integrations

The cards work with any standard Home Assistant stock, autonomy and shopping list entities:

| Integration | What the cards use |
|---|---|
| [Sensor](https://www.home-assistant.io/integrations/sensor/) / [Input number](https://www.home-assistant.io/integrations/input_number/) (built in) | Autonomy sensors (`days`, `hours` or target dates), percentage levels and stock quantities (`autonomy_entity`, `entity`, `level_entity`) |
| [To-do](https://www.home-assistant.io/integrations/todo/) / [Shopping list](https://www.home-assistant.io/integrations/shopping_list/) (built in) | Target list (`todo.add_item` on `todo_entity`, or `shopping_list.add_item` fallback) for one-tap restock additions |
| [History](https://www.home-assistant.io/integrations/history/) / [Recorder](https://www.home-assistant.io/integrations/recorder/) (built in) | 30-day state changes of stock/level entities to estimate remaining autonomy automatically when no autonomy sensor is provided |

## Prerequisites

Home Assistant 2024.8 or later, at least one stock or autonomy entity (configured in `resources` or auto-discovered), and the built-in [Recorder](https://www.home-assistant.io/integrations/recorder/) / [History](https://www.home-assistant.io/integrations/history/) integration when deriving autonomy from stock levels.

<!-- ha-marketplace:exclude-start -->
## Installation

### Via the Marketplace (recommended)

Click the button below to add the repository directly:

[![Add to the Marketplace](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=juju35&repository=ha-home-autonomy-card&category=plugin)

Then click **Install**, and reload your browser when the Marketplace asks you to.

Or manually:

1. Open **Settings → Marketplace → Add from link** (top right; this needs a GitHub account connected)
2. Add `https://github.com/juju35/ha-home-autonomy-card` — Type: **Dashboard**
3. Open **Home Autonomy Card** and click **Install**
4. Clear your browser cache and refresh

The Marketplace registers `/local/community/ha-home-autonomy-card/home-autonomy-card.js` for you.

### Manual

1. Download `home-autonomy-card.js` and the `home-autonomy-card.i18n.*.js` translation files from the [latest release](https://github.com/juju35/ha-home-autonomy-card/releases/latest)
2. Copy them all to `/config/www/` (without the translation files, the cards show in English)
3. Go to **Settings → Dashboards → Resources** → Add resource:
   - URL: `/local/home-autonomy-card.js`
   - Type: **JavaScript Module**
4. Clear your browser cache and refresh
<!-- ha-marketplace:exclude-end -->

## Configuration

General options and thresholds are available in the visual editor; the `resources` list is configured in YAML. The mini card exposes the same options because its zoom view opens the full card.

```yaml
# Minimal (auto-discovers matching stock and autonomy sensors)
type: custom:home-autonomy-card
name: Home autonomy
```

```yaml
# Full example (explicit resources, unit prices and shopping list)
type: custom:home-autonomy-card
name: Home autonomy
todo_entity: todo.shopping_list
currency: €
horizon_days: 30
warning_days: 21
critical_days: 7
resources:
  - name: Coffee beans
    autonomy_entity: sensor.coffee_beans_autonomy
    unit_price: 19.90
    shopping_item: Coffee beans 1 kg
  - name: HRV filter
    autonomy_entity: sensor.vmc_filter_autonomy
    unit_price: 24.50
    shopping_item: HRV filter F7
  - name: Softener salt
    entity: input_number.softener_salt_kg
    capacity: 50
    unit_price: 14.50
    shopping_item: Salt bag 25 kg
  - name: Wood pellets
    autonomy_entity: sensor.pellet_stock_autonomy
    unit_price: 420.00
```

### Home Autonomy

| Option | Default | Description |
|---|---|---|
| `name` | `"Home autonomy"` | Both: card title |
| `resources` | Auto-discovered | Both, YAML only: list of resources (`name`, `entity`, `autonomy_entity`, `level_entity`, `capacity`, `unit_price`, `threshold_days`, `shopping_item`, `days_left`) |
| `auto_discover` | `true` | Both: discover matching stock/autonomy sensors when `resources` is empty |
| `todo_entity` | Auto-detected `todo.*` | Both: target `todo` entity for **Add to shopping list** (falls back to `shopping_list.add_item`) |
| `currency` | Home Assistant's | Both: currency symbol appended to prices and forecast budget |
| `horizon_days` | `30` | Both: days ahead included in **Next purchases** and forecast budget |
| `warning_days` | `21` | Both: warning threshold in days |
| `critical_days` | `7` | Both: critical threshold in days |
| `show_shopping` | `true` | Full card: show the **Next purchases** checklist and **Add to shopping list** button |
| `icon` | Home clock | Both: custom MDI icon (e.g. `mdi:package-variant`) |
| `animations` | `true` | Both: pulse critical shelf indicators and status dot. `false` stops everything that moves in this card, its transitions too |
| `compact` | `false` | Full card: cap displayed resources to 4 and hide the shopping checklist |
| `illustration_theme` | `auto` | Both: `auto` (follow Home Assistant's theme), `day` or `night` |
| `language` | Home Assistant's | Both: override the card language (22 languages) |

### Home Autonomy mini

`custom:home-autonomy-mini-card` accepts all options above plus:

| Option | Default | Description |
|---|---|---|
| `zoom` | `true` | Show the expand button in the top right to open the full card in place |

## Screenshots

### Animations

| State | Light | Dark |
|---|---|---|
| Critical stock — expanding radar rings, shelf nudge, jerrycan wave, HRV airflow, jar sparkles, fluttering shopping list and ticking clock | <img src="https://raw.githubusercontent.com/juju35/ha-home-autonomy-card/main/screenshots/alert.gif" alt="alert animation" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-home-autonomy-card/main/screenshots/alert-dark.gif" alt="alert animation, dark" width="400"> |

### Home Autonomy

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-home-autonomy-card/main/screenshots/card.png" alt="home autonomy card" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-home-autonomy-card/main/screenshots/card-dark.png" alt="home autonomy card, dark" width="400"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-home-autonomy-card/main/screenshots/card-ok.png" alt="home autonomy card stocked" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-home-autonomy-card/main/screenshots/card-ok-dark.png" alt="home autonomy card stocked, dark" width="400"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-home-autonomy-card/main/screenshots/card-warn.png" alt="home autonomy card warning" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-home-autonomy-card/main/screenshots/card-warn-dark.png" alt="home autonomy card warning, dark" width="400"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-home-autonomy-card/main/screenshots/card-narrow.png" alt="narrow card" width="240"> | <img src="https://raw.githubusercontent.com/juju35/ha-home-autonomy-card/main/screenshots/card-narrow-dark.png" alt="narrow card, dark" width="240"> |

### Home Autonomy mini

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-home-autonomy-card/main/screenshots/mini-card.png" alt="mini card" width="380"> | <img src="https://raw.githubusercontent.com/juju35/ha-home-autonomy-card/main/screenshots/mini-card-dark.png" alt="mini card, dark" width="380"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-home-autonomy-card/main/screenshots/mini-card-zoom.png" alt="mini card expanded" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-home-autonomy-card/main/screenshots/mini-card-zoom-dark.png" alt="mini card expanded, dark" width="400"> |

## How it works

- **Autonomy resolution**: for each resource, the card reads `autonomy_entity` (numeric days, hours converted to days, or an ISO target date), then `days_left` / `autonomy_days` attributes on `entity`. If omitted, it fetches 30 days of `history/history_during_period` (cached 5 minutes) and sums downward deltas (ignoring restock jumps) to divide current stock by daily consumption.
- **Sorting & forecast budget**: all resources are sorted ascending by estimated days remaining. Items within `horizon_days` (or their per-item `threshold_days`) appear in **Next purchases**, where unchecked items are excluded live from the forecast budget total.
- **Shopping list integration**: tapping **Add to shopping list** calls `todo.add_item` on the configured or auto-detected `todo.*` list (falling back to `shopping_list.add_item`) for every checked item.

## Development

```bash
npm install
npm run build        # bundles src/ into dist/home-autonomy-card.js (+ one translation file per language)
npm run check        # builds and checks the card (run in CI)
npm test             # unit tests (node --test)
npm run screenshots  # renders the cards (and GIF animations, needs ffmpeg) with mock data into screenshots/
```

The source is split into ES modules under `src/` (entry `src/index.js`); `npm run build` assembles them (`scripts/bundle.mjs`) into the single file the Marketplace serves.

`dist/` is not committed: `npm run build` creates it locally, CI builds it on every push, and the release workflow attaches the built files to the release, which is where the Marketplace installs it from. The screenshots are rendered by the **Screenshots** workflow on pull requests and committed to the pull request's branch as `juju35-screenshots[bot]`: do not edit or commit them by hand.

### Releasing

1. Bump `version` in `package.json` (and `package-lock.json`, with `npm install`)
2. Add a `## <version>` section at the top of [CHANGELOG.md](https://github.com/juju35/ha-home-autonomy-card/blob/main/CHANGELOG.md)
3. Merge to `main`, then run the **Release** workflow by hand (`gh workflow run release.yml`): it builds the card, creates the tag and the GitHub release with the changelog sections as notes, and attaches `home-autonomy-card.js` and its translation files

## Translations

The cards auto-detect the language from your Home Assistant settings: the full locale when translated (`sr-Latn`), otherwise its base language (`fr-FR` → `fr`, `pt-BR` → `pt`, European Portuguese), otherwise English. Currently supported:

| Language | Code |
|---|---|
| English | `en` |
| Français | `fr` |
| Deutsch | `de` |
| Español | `es` |
| Српски | `sr` |
| Srpski (latinica) | `sr-Latn` |
| Italiano | `it` |
| Nederlands | `nl` |
| Português (European; also used for `pt-BR`) | `pt` |
| Polski | `pl` |
| Română | `ro` |
| Dansk | `da` |
| Svenska | `sv` |
| Български | `bg` |
| Русский | `ru` |
| Українська | `uk` |
| Magyar | `hu` |
| Slovenčina | `sk` |
| Čeština | `cs` |
| Slovenščina | `sl` |
| Latviešu | `lv` |
| Ελληνικά | `el` |

To force a specific language:

```yaml
type: custom:home-autonomy-card
language: fr
```

Contributions for additional languages are welcome!

## Credits

Icons from [Material Design Icons](https://pictogrammers.com/library/mdi/).

## License

[MIT](https://github.com/juju35/ha-home-autonomy-card/blob/main/LICENSE)

## Support

If you find this project useful, you can support its development:

<a href="https://buymeacoffee.com/julienstep9"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="50"></a>
