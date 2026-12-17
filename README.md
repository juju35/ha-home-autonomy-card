# ha-home-autonomy-card

<!-- ha-marketplace:exclude-start -->
[![Marketplace](https://img.shields.io/badge/Marketplace-Custom-41BDF5.svg)](https://www.home-assistant.io/integrations/marketplace/)
[![HACS Validation](https://github.com/juju35/ha-home-autonomy-card/actions/workflows/hacs.yml/badge.svg)](https://github.com/juju35/ha-home-autonomy-card/actions/workflows/hacs.yml)
[![Validate](https://github.com/juju35/ha-home-autonomy-card/actions/workflows/validate.yml/badge.svg)](https://github.com/juju35/ha-home-autonomy-card/actions/workflows/validate.yml)
[![Lint](https://github.com/juju35/ha-home-autonomy-card/actions/workflows/lint.yml/badge.svg)](https://github.com/juju35/ha-home-autonomy-card/actions/workflows/lint.yml)
[![Release](https://img.shields.io/github/v/release/juju35/ha-home-autonomy-card)](https://github.com/juju35/ha-home-autonomy-card/releases/latest)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://github.com/juju35/ha-home-autonomy-card/blob/main/LICENSE)
<!-- ha-marketplace:exclude-end -->

<p align="center"><img src="https://raw.githubusercontent.com/juju35/ha-home-autonomy-card/main/images/icon.svg" alt="Home Autonomy Card" width="120"></p>

Illustrated Lovelace cards for Home Assistant **household autonomy**: aggregate your existing stock and autonomy sensors (pellets, softener salt, water tank, filters, ink, coffee beans, batteries…), rank them by estimated stockout date, see your upcoming purchases with forecast budget, and add items straight to your Home Assistant shopping list.

[![Open your Home Assistant instance and open a repository inside the Marketplace.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=juju35&repository=ha-home-autonomy-card&category=plugin)

| Card | Type | What it shows |
|---|---|---|
| [Home Autonomy](#home-autonomy) | `custom:home-autonomy-card` | Illustrated supply shelf header, soonest stockout, restock count, forecast budget, sorted depletion bars and one-tap shopping list checklist. |
| [Home Autonomy mini](#home-autonomy-mini) | `custom:home-autonomy-mini-card` | Compact autonomy ring, soonest item, due count & budget, quick shopping button and zoom to the full card. |

| Home Autonomy Card | Home Autonomy Mini Card |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-home-autonomy-card/main/screenshots/card.png" alt="home autonomy card" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-home-autonomy-card/main/screenshots/mini-card.png" alt="home autonomy mini card" width="380"><br><img src="https://raw.githubusercontent.com/juju35/ha-home-autonomy-card/main/screenshots/mini-card-zoom.png" alt="home autonomy mini card expanded" width="400"> |

## Features

- Two cards: **Home Autonomy** (`custom:home-autonomy-card`) and **Home Autonomy mini** (`custom:home-autonomy-mini-card`) with in-place expansion
- **Sorted stock overview**: combines explicit `resources` or auto-discovered stock/autonomy sensors and ranks them from soonest stockout to longest reserve
- **Next purchases & forecast budget**: lists consumables due within `horizon_days`, lets you toggle items, sums their `unit_price`, and sends selected items to `todo.add_item` (or `shopping_list.add_item`)
- **Autonomous history estimates**: when a resource only has a level/stock sensor (`entity` or `level_entity`), 30-day Home Assistant recorder history derives its daily consumption rate automatically
- **Illustrated 90 px header**: household shelf with proportional fill bars and urgency indicators (`ok`, `warn`, `crit`), adapting to day and night themes
- **Visual editor**, compact mode, 22 languages, single bundle with zero external dependencies

## Configuration

```yaml
type: custom:home-autonomy-card
name: Home autonomy
todo_entity: todo.shopping_list
horizon_days: 30
resources:
  - name: Coffee beans
    autonomy_entity: sensor.coffee_beans_autonomy
    unit_price: 19.90
    shopping_item: Coffee beans 1 kg
  - name: HRV filter
    autonomy_entity: sensor.vmc_filter_autonomy
    unit_price: 24.50
  - name: Softener salt
    autonomy_entity: sensor.softener_salt_autonomy
    unit_price: 14.50
```

## Screenshots

| Ready (light / dark) | Warning (light / dark) | Narrow |
|---|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-home-autonomy-card/main/screenshots/card-ok.png" alt="card ok" width="300"><br><img src="https://raw.githubusercontent.com/juju35/ha-home-autonomy-card/main/screenshots/card-ok-dark.png" alt="card ok dark" width="300"> | <img src="https://raw.githubusercontent.com/juju35/ha-home-autonomy-card/main/screenshots/card-warn.png" alt="card warn" width="300"><br><img src="https://raw.githubusercontent.com/juju35/ha-home-autonomy-card/main/screenshots/card-warn-dark.png" alt="card warn dark" width="300"> | <img src="https://raw.githubusercontent.com/juju35/ha-home-autonomy-card/main/screenshots/card-narrow.png" alt="card narrow" width="220"><br><img src="https://raw.githubusercontent.com/juju35/ha-home-autonomy-card/main/screenshots/card-narrow-dark.png" alt="card narrow dark" width="220"> |

| Dark card & mini | Critical alert animation |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-home-autonomy-card/main/screenshots/card-dark.png" alt="card dark" width="340"><br><img src="https://raw.githubusercontent.com/juju35/ha-home-autonomy-card/main/screenshots/mini-card-dark.png" alt="mini card dark" width="340"><br><img src="https://raw.githubusercontent.com/juju35/ha-home-autonomy-card/main/screenshots/mini-card-zoom-dark.png" alt="mini card zoom dark" width="340"> | <img src="https://raw.githubusercontent.com/juju35/ha-home-autonomy-card/main/screenshots/alert.gif" alt="alert animation" width="340"><br><img src="https://raw.githubusercontent.com/juju35/ha-home-autonomy-card/main/screenshots/alert-dark.gif" alt="alert animation dark" width="340"> |

<!-- ha-marketplace:exclude-start -->
## Installation

1. Open **Settings → Marketplace → Add from link**
2. Add `https://github.com/juju35/ha-home-autonomy-card` — Type: **Dashboard**
3. Open **Home Autonomy Card** and click **Install**
<!-- ha-marketplace:exclude-end -->

## License

MIT — see [LICENSE](LICENSE).
