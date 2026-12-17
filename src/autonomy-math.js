// ---------------------------------------------------------------------------
// Household autonomy & consumables math
// ---------------------------------------------------------------------------
import { clamp, domainOf, num, t, toNum, valid } from "./helpers.js";

export const DAY_MS = 86400000;
export const HISTORY_DAYS = 30;
export const DEFAULT_HORIZON_DAYS = 30;
export const DEFAULT_WARNING_DAYS = 21;
export const DEFAULT_CRITICAL_DAYS = 7;

export const isEntityId = (v) => typeof v === "string" && /^[a-z0-9_]+\.[a-z0-9_]+$/.test(v.trim());

const rowMs = (r) => {
  if (typeof r?.lu === "number") return r.lu * 1000;
  if (typeof r?.last_updated === "string") return Date.parse(r.last_updated);
  if (typeof r?.last_changed === "string") return Date.parse(r.last_changed);
  return NaN;
};

const daysFromState = (s, nowMs) => {
  if (!valid(s)) return null;
  const n = toNum(s.state);
  if (n !== null) {
    const unit = String(s.attributes?.unit_of_measurement || "").toLowerCase();
    if (unit === "h" || unit === "hr" || unit === "hours") return Math.max(0, Math.round((n / 24) * 10) / 10);
    if (unit === "w" || unit === "wk" || unit === "weeks") return Math.max(0, Math.round(n * 7 * 10) / 10);
    return Math.max(0, Math.round(n * 10) / 10);
  }
  const ms = Date.parse(s.state);
  if (Number.isFinite(ms)) return Math.max(0, Math.round(((ms - nowMs) / DAY_MS) * 10) / 10);
  return null;
};

export const estimateDaysFromHistory = (rows, currentVal, nowMs = Date.now()) => {
  if (!Array.isArray(rows) || rows.length < 2 || currentVal === null || currentVal <= 0) return null;
  const pts = [];
  for (const r of rows) {
    const ms = rowMs(r);
    const v = toNum(r?.s ?? r?.state);
    if (Number.isFinite(ms) && v !== null) pts.push({ ms, v });
  }
  if (pts.length < 2) return null;
  pts.sort((a, b) => a.ms - b.ms);

  // Sum downward deltas only so restock jumps do not corrupt consumption rate.
  let consumed = 0;
  for (let i = 1; i < pts.length; i++) {
    const dv = pts[i - 1].v - pts[i].v;
    if (dv > 0) consumed += dv;
  }
  const spanDays = Math.max(1, (Math.min(nowMs, pts[pts.length - 1].ms) - pts[0].ms) / DAY_MS);
  const dailyRate = consumed / spanDays;
  if (dailyRate <= 0.0001) return null;
  return Math.max(0, Math.round((currentVal / dailyRate) * 10) / 10);
};

export const discoverAutonomyEntities = (hass) => {
  const states = hass?.states || {};
  const found = [];
  const seen = new Set();
  for (const [id, s] of Object.entries(states)) {
    const dom = domainOf(id);
    if (dom !== "sensor" && dom !== "input_number") continue;
    const low = id.toLowerCase();
    const isAuto = /(autonomy|days_left|remaining_days|depletion)/.test(low);
    const isStock = /(pellet.*stock|salt.*(level|weight)|filter.*life|ink.*level|rainwater.*level|propane.*level|fuel.*level)/.test(low);
    if (!isAuto && !isStock) continue;
    if (!valid(s) || seen.has(id)) continue;
    seen.add(id);
    const name = s.attributes?.friendly_name || id.split(".")[1].replace(/_/g, " ");
    found.push({
      id,
      name,
      ...(isAuto ? { autonomy_entity: id } : { entity: id }),
    });
  }
  return found.slice(0, 12);
};

export const computeResourceItem = (raw, idx, hass, rowsByEntity, horizonDays, warnDays, critDays, nowMs) => {
  const states = hass?.states || {};
  const autoId = isEntityId(raw.autonomy_entity) ? raw.autonomy_entity.trim() : null;
  const levelId = isEntityId(raw.level_entity) ? raw.level_entity.trim() : null;
  const entityId = isEntityId(raw.entity) ? raw.entity.trim() : null;

  const autoState = autoId ? states[autoId] : null;
  const levelState = levelId ? states[levelId] : null;
  const mainState = entityId ? states[entityId] : null;

  let daysLeft = daysFromState(autoState, nowMs);
  if (daysLeft === null && mainState) {
    const attrDays = toNum(mainState.attributes?.days_left ?? mainState.attributes?.autonomy_days ?? mainState.attributes?.autonomy);
    if (attrDays !== null) daysLeft = Math.max(0, Math.round(attrDays * 10) / 10);
    else if (/(autonomy|days_left|day)/.test(String(mainState.attributes?.unit_of_measurement || "").toLowerCase()) || /_(days|autonomy)$/.test(entityId || "")) {
      daysLeft = daysFromState(mainState, nowMs);
    }
  }

  const mainNum = num(mainState);
  const levelNum = num(levelState);
  if (daysLeft === null && mainNum !== null && entityId) {
    daysLeft = estimateDaysFromHistory(rowsByEntity?.[entityId], mainNum, nowMs);
  }
  if (daysLeft === null && levelNum !== null && levelId) {
    daysLeft = estimateDaysFromHistory(rowsByEntity?.[levelId], levelNum, nowMs);
  }
  if (daysLeft === null && raw.days_left !== undefined) {
    const fallback = toNum(raw.days_left);
    if (fallback !== null) daysLeft = Math.max(0, fallback);
  }

  let pct = null;
  if (levelNum !== null && String(levelState?.attributes?.unit_of_measurement || "") === "%") {
    pct = clamp(Math.round(levelNum), 0, 100);
  } else if (mainNum !== null && String(mainState?.attributes?.unit_of_measurement || "") === "%") {
    pct = clamp(Math.round(mainNum), 0, 100);
  } else if (mainNum !== null && toNum(raw.capacity) > 0) {
    pct = clamp(Math.round((mainNum / toNum(raw.capacity)) * 100), 0, 100);
  } else if (daysLeft !== null) {
    const scale = Math.max(horizonDays * 3, 90);
    pct = clamp(Math.round((daysLeft / scale) * 100), 0, 100);
  }

  const thresholdDays = toNum(raw.threshold_days) ?? warnDays;
  const price = toNum(raw.unit_price);
  const name = raw.name || mainState?.attributes?.friendly_name || autoState?.attributes?.friendly_name || `Item ${idx + 1}`;
  const shoppingItem = raw.shopping_item || name;
  const key = raw.id || entityId || autoId || levelId || `item-${idx}`;

  let status = "no_data";
  if (daysLeft !== null) {
    status = daysLeft <= critDays ? "crit" : daysLeft <= thresholdDays ? "warn" : "ok";
  } else if (pct !== null) {
    status = pct <= 15 ? "crit" : pct <= 35 ? "warn" : "ok";
  }

  const needsRestock = daysLeft !== null ? daysLeft <= horizonDays || daysLeft <= thresholdDays : pct !== null && pct <= 30;
  const stockoutMs = daysLeft !== null ? nowMs + daysLeft * DAY_MS : null;
  const moreInfoEntity = entityId || autoId || levelId || null;

  return {
    key,
    name,
    shoppingItem,
    daysLeft: daysLeft !== null ? Math.round(daysLeft) : null,
    pct,
    price,
    stockoutMs,
    needsRestock,
    status,
    moreInfoEntity,
    thresholdDays,
  };
};

export const findTodoEntity = (hass, config) => {
  if (isEntityId(config?.todo_entity)) return config.todo_entity.trim();
  const states = hass?.states || {};
  const todos = Object.keys(states).filter((id) => domainOf(id) === "todo");
  return todos.find((id) => /(shop|course|achat|grocer)/.test(id)) || todos[0] || null;
};

export const computeAutonomyModel = (hass, config = {}, rowsByEntity = null, nowMs = Date.now()) => {
  const c = config || {};
  const horizonDays = Math.max(7, toNum(c.horizon_days) ?? DEFAULT_HORIZON_DAYS);
  const warnDays = Math.max(1, toNum(c.warning_days) ?? DEFAULT_WARNING_DAYS);
  const critDays = Math.max(0, Math.min(warnDays, toNum(c.critical_days) ?? DEFAULT_CRITICAL_DAYS));

  const configured = Array.isArray(c.resources) ? c.resources : [];
  const rawList = configured.length ? configured : c.auto_discover !== false ? discoverAutonomyEntities(hass) : [];
  const items = rawList.map((r, i) => computeResourceItem(r, i, hass, rowsByEntity, horizonDays, warnDays, critDays, nowMs));

  items.sort((a, b) => {
    if (a.daysLeft === null && b.daysLeft === null) return (a.pct ?? 999) - (b.pct ?? 999);
    if (a.daysLeft === null) return 1;
    if (b.daysLeft === null) return -1;
    return a.daysLeft - b.daysLeft;
  });

  const soonest = items.find((i) => i.daysLeft !== null) || items[0] || null;
  const dueItems = items.filter((i) => i.needsRestock);
  const pricedDue = dueItems.filter((i) => i.price !== null);
  const forecastBudget = pricedDue.length ? pricedDue.reduce((sum, i) => sum + i.price, 0) : null;

  let status = "no_data";
  if (items.some((i) => i.status === "crit")) status = "crit";
  else if (items.some((i) => i.status === "warn")) status = "warn";
  else if (items.some((i) => i.status === "ok")) status = "ok";

  const statusText =
    status === "crit"
      ? t(hass, c, "st_urgent")
      : status === "warn"
        ? t(hass, c, "st_plan")
        : status === "ok"
          ? t(hass, c, "st_stocked")
          : t(hass, c, "st_no_data");

  const readinessPct =
    soonest?.daysLeft !== null && soonest?.daysLeft !== undefined
      ? clamp(Math.round((soonest.daysLeft / Math.max(horizonDays, 30)) * 100), 0, 100)
      : soonest?.pct ?? null;

  return {
    title: c.name || t(hass, c, "default_title"),
    customIcon: c.icon || "",
    currency: c.currency || hass?.config?.currency || "€",
    horizonDays,
    warnDays,
    critDays,
    items,
    soonest,
    dueItems,
    forecastBudget,
    readinessPct,
    status,
    statusText,
    todoEntity: findTodoEntity(hass, c),
    moreInfoEntity: soonest?.moreInfoEntity || null,
    autoDiscovered: !configured.length && rawList.length > 0,
  };
};
