// Deterministic mock states for README screenshots.
export const NOW = Date.UTC(2026, 2, 10, 11, 0, 0);
const st = (state, attrs = {}) => ({ state: String(state), attributes: attrs, last_updated: new Date(NOW).toISOString() });

export const states = {
  "sensor.coffee_beans_autonomy": st(5, { unit_of_measurement: "d", friendly_name: "Coffee beans" }),
  "sensor.rainwater_autonomy": st(12, { unit_of_measurement: "d", friendly_name: "Rainwater tank" }),
  "sensor.vmc_filter_autonomy": st(18, { unit_of_measurement: "d", friendly_name: "HRV filter" }),
  "sensor.softener_salt_autonomy": st(28, { unit_of_measurement: "d", friendly_name: "Softener salt" }),
  "sensor.pellet_stock_autonomy": st(42, { unit_of_measurement: "d", friendly_name: "Wood pellets" }),
  "sensor.printer_ink_autonomy": st(86, { unit_of_measurement: "d", friendly_name: "Printer ink" }),
  "sensor.coffee_ok": st(38, { unit_of_measurement: "d", friendly_name: "Coffee beans" }),
  "sensor.filter_ok": st(54, { unit_of_measurement: "d", friendly_name: "HRV filter" }),
  "todo.shopping_list": st(2, { friendly_name: "Shopping list" }),
};

export const baseConfig = {
  name: "Home autonomy",
  todo_entity: "todo.shopping_list",
  horizon_days: 30,
  resources: [
    { name: "Coffee beans", autonomy_entity: "sensor.coffee_ok", unit_price: 19.9 },
    { name: "Softener salt", autonomy_entity: "sensor.softener_salt_autonomy", unit_price: 14.5 },
    { name: "Wood pellets", autonomy_entity: "sensor.pellet_stock_autonomy", unit_price: 420.0 },
    { name: "HRV filter", autonomy_entity: "sensor.filter_ok", unit_price: 24.5 },
    { name: "Printer ink", autonomy_entity: "sensor.printer_ink_autonomy", unit_price: 39.0 },
  ],
};

const sharedRestockTail = [
  { name: "HRV filter", autonomy_entity: "sensor.vmc_filter_autonomy", unit_price: 24.5, shopping_item: "HRV filter F7" },
  { name: "Softener salt", autonomy_entity: "sensor.softener_salt_autonomy", unit_price: 14.5, shopping_item: "Salt bag 25 kg" },
  { name: "Wood pellets", autonomy_entity: "sensor.pellet_stock_autonomy", unit_price: 420.0 },
  { name: "Printer ink", autonomy_entity: "sensor.printer_ink_autonomy", unit_price: 39.0 },
];

export const warnConfig = {
  ...baseConfig,
  resources: [{ name: "Rainwater tank", autonomy_entity: "sensor.rainwater_autonomy" }, ...sharedRestockTail],
};

export const critConfig = {
  ...baseConfig,
  resources: [
    { name: "Coffee beans", autonomy_entity: "sensor.coffee_beans_autonomy", unit_price: 19.9, shopping_item: "Coffee beans 1 kg" },
    { name: "Rainwater tank", autonomy_entity: "sensor.rainwater_autonomy" },
    ...sharedRestockTail,
  ],
};

export const history = () => ({});
