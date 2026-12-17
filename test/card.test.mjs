import assert from "node:assert/strict";
import { test } from "node:test";
import { load } from "./load.mjs";

const {
  STRINGS,
  LANGUAGES,
  computeAutonomyModel,
  discoverAutonomyEntities,
  estimateDaysFromHistory,
  shelfArtSvg,
  ringGaugeSvg,
  HomeAutonomyCard,
  HomeAutonomyMiniCard,
  HomeAutonomyCardEditor,
  HomeAutonomyMiniCardEditor,
} = load();

const DAY = 86400000;
const NOW = Date.UTC(2026, 2, 10, 12, 0, 0);
const st = (state, attrs = {}) => ({ state: String(state), attributes: attrs, last_updated: new Date(NOW).toISOString() });
const hassOf = (states = {}, extra = {}) => ({
  states,
  language: "en",
  locale: { language: "en" },
  config: { currency: "€" },
  themes: { darkMode: false },
  ...extra,
});
const plain = (v) => JSON.parse(JSON.stringify(v));
const placeholders = (s) => [...String(s).matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();

test("all 22 languages are present with identical keys and placeholders", () => {
  const langs = LANGUAGES.map(([code]) => code);
  assert.equal(langs.length, 22);
  const enKeys = Object.keys(STRINGS.en).sort();
  for (const code of langs) {
    assert.ok(STRINGS[code], `missing language ${code}`);
    assert.deepEqual(Object.keys(STRINGS[code]).sort(), enKeys, `key mismatch in ${code}`);
    for (const k of enKeys) {
      assert.deepEqual(placeholders(STRINGS[code][k]), placeholders(STRINGS.en[k]), `placeholder mismatch in ${code}.${k}`);
    }
  }
});

test("sorts resources by depletion date and sums forecast budget for due items", () => {
  const hass = hassOf({
    "sensor.pellets_autonomy": st(42, { unit_of_measurement: "d" }),
    "sensor.coffee_autonomy": st(5, { unit_of_measurement: "d" }),
    "sensor.filter_autonomy": st(18, { unit_of_measurement: "d" }),
    "todo.shopping_list": st(0),
  });
  const model = computeAutonomyModel(
    hass,
    {
      horizon_days: 30,
      resources: [
        { name: "Pellets", autonomy_entity: "sensor.pellets_autonomy", unit_price: 400 },
        { name: "Coffee", autonomy_entity: "sensor.coffee_autonomy", unit_price: 19.9 },
        { name: "HRV Filter", autonomy_entity: "sensor.filter_autonomy", unit_price: 24.5 },
      ],
    },
    null,
    NOW,
  );
  assert.deepEqual(
    model.items.map((i) => i.name),
    ["Coffee", "HRV Filter", "Pellets"],
  );
  assert.equal(model.soonest.name, "Coffee");
  assert.equal(model.soonest.daysLeft, 5);
  assert.equal(model.dueItems.length, 2);
  assert.ok(Math.abs(model.forecastBudget - 44.4) < 0.01);
  assert.equal(model.status, "crit");
  assert.equal(model.todoEntity, "todo.shopping_list");
});

test("estimates days left from 30-day history while ignoring restock spikes", () => {
  const rows = [
    { s: "100", lu: Math.floor((NOW - 20 * DAY) / 1000) },
    { s: "60", lu: Math.floor((NOW - 12 * DAY) / 1000) },
    { s: "90", lu: Math.floor((NOW - 10 * DAY) / 1000) },
    { s: "40", lu: Math.floor(NOW / 1000) },
  ];
  // Downward consumption = (100 - 60) + (90 - 40) = 90 over 20 days = 4.5 / day -> 40 / 4.5 = 8.9 days
  const days = estimateDaysFromHistory(rows, 40, NOW);
  assert.equal(days, 8.9);
});

test("discovers stock and autonomy sensors automatically when resources list is empty", () => {
  const hass = hassOf({
    "sensor.softener_salt_level": st(32, { unit_of_measurement: "%", friendly_name: "Softener salt" }),
    "sensor.pellet_autonomy": st(24, { unit_of_measurement: "d", friendly_name: "Pellet autonomy" }),
    "sensor.unrelated_temp": st(21, { unit_of_measurement: "°C" }),
  });
  const discovered = discoverAutonomyEntities(hass);
  assert.equal(discovered.length, 2);
  const model = computeAutonomyModel(hass, {}, null, NOW);
  assert.equal(model.autoDiscovered, true);
  assert.equal(model.items.length, 2);
});

test("artwork and mini ring render valid SVG markup", () => {
  const model = computeAutonomyModel(
    hassOf({ "sensor.a": st(4, { unit_of_measurement: "d" }) }),
    { resources: [{ name: "Coffee", autonomy_entity: "sensor.a" }] },
    null,
    NOW,
  );
  const svg = shelfArtSvg(model);
  assert.match(svg, /^<svg class="art-svg"/);
  assert.match(svg, /au-pulse/);
  assert.match(ringGaugeSvg(70), /stroke-dasharray="66\.0 94\.2"/);
});

test("card adds selected due items to todo shopping list and renders zoom overlay", () => {
  const calls = [];
  const hass = hassOf(
    {
      "sensor.coffee_autonomy": st(5, { unit_of_measurement: "d" }),
      "todo.shopping_list": st(0),
    },
    { callService: (d, s, data) => calls.push({ d, s, data }) },
  );
  const card = new HomeAutonomyCard();
  card.setConfig({ resources: [{ name: "Coffee", shopping_item: "Coffee beans 1 kg", autonomy_entity: "sensor.coffee_autonomy", unit_price: 19.9 }] });
  card.hass = hass;
  assert.match(card.shadowRoot.innerHTML, /Coffee beans 1 kg/);
  card._handleAct({ getAttribute: (k) => (k === "data-act" ? "add-shopping" : null) });
  assert.equal(calls.length, 1);
  assert.deepEqual(plain(calls[0]), { d: "todo", s: "add_item", data: { entity_id: "todo.shopping_list", item: "Coffee beans 1 kg" } });

  const mini = new HomeAutonomyMiniCard();
  mini.setConfig({ resources: [{ name: "Coffee", autonomy_entity: "sensor.coffee_autonomy" }] });
  mini.hass = hass;
  mini._handleAct({ getAttribute: (k) => (k === "data-act" ? "zoom" : null) });
  assert.match(mini.shadowRoot.innerHTML, /class="popup"/);
});

test("visual editors flatten and unflatten defaults cleanly", () => {
  const ed = new HomeAutonomyCardEditor();
  ed.setConfig({ name: "My stocks", horizon_days: 30, warning_days: 14 });
  const flat = ed._flatten(ed._config);
  assert.equal(flat.auto_discover, true);
  assert.deepEqual(plain(ed._unflatten(flat)), { name: "My stocks", warning_days: 14 });
  assert.equal(HomeAutonomyMiniCardEditor.defaults().zoom, true);
});
