// ---------------------------------------------------------------------------
// Cards: HomeAutonomyCard and HomeAutonomyMiniCard
// ---------------------------------------------------------------------------
import { larderWallSvg, ringGaugeSvg, shelfArtSvg } from "./artwork.js";
import {
  computeAutonomyModel,
  DAY_MS,
  discoverAutonomyEntities,
  HISTORY_DAYS,
  isEntityId,
} from "./autonomy-math.js";
import { auPlacePill, ICONS } from "./core.js";
import { domainOf, esc, fmtDateShort, fmtMoney, fmtNum, intlLocale, lang, svgIcon, t } from "./helpers.js";
import { rcMorph } from "./in-place-redraw.js";
import { STYLE } from "./styles.js";

const DIALOG_TAGS = new Set(["HA-MORE-INFO-DIALOG", "HA-DIALOG", "DIALOG"]);
const HISTORY_TTL = 5 * 60 * 1000;

const watchOutside = (card, handler) => {
  let downOutside = false;
  const outside = (ev) => {
    const path = ev.composedPath();
    return !path.includes(card) && !path.some((n) => DIALOG_TAGS.has(n.tagName));
  };
  const onDown = (ev) => {
    downOutside = outside(ev);
  };
  const onUp = (ev) => {
    if (downOutside && outside(ev)) handler(ev);
    downOutside = false;
  };
  const onClick = (ev) => {
    if (ev.detail === 0 && outside(ev)) handler(ev);
  };
  const onKey = (ev) => {
    if (ev.key === "Escape") handler(ev);
  };
  return {
    on() {
      document.addEventListener("pointerdown", onDown, true);
      document.addEventListener("pointerup", onUp, true);
      document.addEventListener("click", onClick, true);
      document.addEventListener("keydown", onKey, true);
    },
    off() {
      document.removeEventListener("pointerdown", onDown, true);
      document.removeEventListener("pointerup", onUp, true);
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("keydown", onKey, true);
    },
  };
};

export class HomeAutonomyBase extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._outside = watchOutside(this, () => this._onOutside());
    this.shadowRoot.addEventListener("click", (ev) => this._onClick(ev));
    this.shadowRoot.addEventListener("change", (ev) => this._onChange(ev));
    this.shadowRoot.addEventListener("keydown", (ev) => this._onKeydown(ev));
    this._history = { rowsByEntity: null, fetchedAt: 0, key: null, stateSig: null, pending: false };
    this._deselected = new Set();
    this._notice = null;
    this._noticeTimer = null;
    this._expanded = false;
  }

  setConfig(config) {
    this._config = { ...(config || {}) };
    this._sig = undefined;
    this._history.key = null;
    this._render();
  }

  set hass(hass) {
    this._hass = hass;
    const sig = this._signature();
    if (sig === this._sig) return;
    this._sig = sig;
    this._render();
  }

  get hass() {
    return this._hass;
  }

  connectedCallback() {
    if (this._hass) this._render();
    if (typeof ResizeObserver !== "function") return;
    this._resize ??= new ResizeObserver((entries) => {
      const w = entries[entries.length - 1].contentRect.width;
      if (w === this._fitWidth) return;
      this._fitWidth = w;
      cancelAnimationFrame(this._fitFrame);
      this._fitFrame = requestAnimationFrame(() => this._fitPill());
    });
    this._resize.observe(this);
    document.fonts?.ready?.then(() => this.isConnected && this._fitPill());
  }

  disconnectedCallback() {
    this._outside.off();
    this._clearNotice();
    this._expanded = false;
    this._resize?.disconnect();
    this._fitWidth = undefined;
    if (this._fitFrame) cancelAnimationFrame(this._fitFrame);
  }

  _tr(k, vars) {
    return t(this._hass, this._config, k, vars);
  }

  _resourceEntities() {
    const res = Array.isArray(this._config?.resources) ? this._config.resources : [];
    const ids = [];
    for (const r of res) {
      for (const k of ["entity", "autonomy_entity", "level_entity"]) {
        if (isEntityId(r?.[k])) ids.push(r[k].trim());
      }
    }
    if (!res.length && this._config?.auto_discover !== false && this._hass) {
      for (const d of discoverAutonomyEntities(this._hass)) ids.push(d.id);
    }
    if (isEntityId(this._config?.todo_entity)) ids.push(this._config.todo_entity.trim());
    return [...new Set(ids)];
  }

  _historyEntities() {
    const res = Array.isArray(this._config?.resources) ? this._config.resources : [];
    const ids = [];
    for (const r of res) {
      if (!isEntityId(r?.autonomy_entity)) {
        if (isEntityId(r?.entity)) ids.push(r.entity.trim());
        if (isEntityId(r?.level_entity)) ids.push(r.level_entity.trim());
      }
    }
    return [...new Set(ids)];
  }

  _signature() {
    const h = this._hass;
    const c = this._config || {};
    const states = this._resourceEntities()
      .map((id) => {
        const s = h?.states?.[id];
        return s ? `${id}=${s.state}:${s.last_updated}` : `${id}=`;
      })
      .join("|");
    return `${lang(h, c)}|${h?.themes?.darkMode ? 1 : 0}|${states}`;
  }

  _maybeFetchHistory() {
    const entities = this._historyEntities();
    if (!entities.length || typeof this._hass?.callWS !== "function") return;
    const key = entities.join(",");
    const stateSig = entities.map((id) => this._hass?.states?.[id]?.last_updated || "").join("|");
    const stale = Date.now() - this._history.fetchedAt > HISTORY_TTL;
    const changed = this._history.key !== key || this._history.stateSig !== stateSig;
    if (this._history.pending || (!stale && !changed && this._history.rowsByEntity !== null)) return;

    this._history.pending = true;
    const now = Date.now();
    const start = new Date(now - HISTORY_DAYS * DAY_MS).toISOString();
    const end = new Date(now).toISOString();
    this._hass
      .callWS({
        type: "history/history_during_period",
        start_time: start,
        end_time: end,
        entity_ids: entities,
        minimal_response: true,
        no_attributes: true,
        significant_changes_only: false,
      })
      .then((res) => {
        this._history = { rowsByEntity: res || {}, fetchedAt: Date.now(), key, stateSig, pending: false };
        this._render();
      })
      .catch(() => {
        this._history = { rowsByEntity: this._history.rowsByEntity || {}, fetchedAt: Date.now(), key, stateSig, pending: false };
      });
  }

  _isDark() {
    const mode = this._config?.illustration_theme || "auto";
    if (mode === "night") return true;
    if (mode === "day") return false;
    return !!this._hass?.themes?.darkMode;
  }

  _fitPill() {
    const heads = this.shadowRoot?.querySelectorAll(".hdr");
    if (!heads) return;
    for (const hdr of heads) {
      const head = hdr.querySelector(".head");
      const row = hdr.querySelector(".trow");
      const ground = hdr.querySelector(".ground");
      if (head && row) auPlacePill(head, row, ground);
    }
  }

  _onOutside() {
    if (this._expanded) {
      this._expanded = false;
      this._outside.off();
      this._render();
    }
  }

  _openMoreInfo(entityId) {
    if (!isEntityId(entityId)) return;
    this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId }, bubbles: true, composed: true }));
  }

  _clearNotice() {
    if (this._noticeTimer) {
      clearTimeout(this._noticeTimer);
      this._noticeTimer = null;
    }
    this._notice = null;
  }

  _showNotice(msg) {
    this._clearNotice();
    this._notice = msg;
    this._noticeTimer = setTimeout(() => {
      this._notice = null;
      this._noticeTimer = null;
      this._render();
    }, 5000);
  }

  _addToShoppingList(model) {
    const selected = model.dueItems.filter((i) => !this._deselected.has(i.key));
    if (!selected.length || !this._hass?.callService) return;
    const todo = model.todoEntity;
    for (const item of selected) {
      if (todo && domainOf(todo) === "todo") {
        this._hass.callService("todo", "add_item", { entity_id: todo, item: item.shoppingItem });
      } else {
        this._hass.callService("shopping_list", "add_item", { name: item.shoppingItem });
      }
    }
    this._showNotice(this._tr("added_notice", { n: selected.length }));
    this._render();
  }

  _onChange(ev) {
    const box = ev.target?.closest?.("input[data-item-key]");
    if (!box) return;
    const key = box.getAttribute("data-item-key");
    if (box.checked) this._deselected.delete(key);
    else this._deselected.add(key);
    this._render();
  }

  _onKeydown(ev) {
    if (ev.key !== "Enter" && ev.key !== " ") return;
    const btn = ev.target?.closest?.("[data-act]");
    if (!btn || btn.tagName === "BUTTON") return;
    ev.preventDefault();
    this._handleAct(btn);
  }

  _onClick(ev) {
    const btn = ev.target?.closest?.("[data-act]");
    if (!btn) return;
    this._handleAct(btn);
  }

  _handleAct(btn) {
    const act = btn.getAttribute("data-act");
    if (act === "more-info") {
      this._openMoreInfo(btn.getAttribute("data-entity"));
    } else if (act === "add-shopping") {
      const model = computeAutonomyModel(this._hass, this._config, this._history.rowsByEntity);
      this._addToShoppingList(model);
    } else if (act === "dismiss-notice") {
      this._clearNotice();
      this._render();
    } else if (act === "zoom") {
      this._expanded = true;
      this._outside.on();
      this._render();
    } else if (act === "close") {
      this._expanded = false;
      this._outside.off();
      this._render();
    }
  }

  _badgeIconHtml(model) {
    if (model.customIcon) return `<ha-icon icon="${esc(model.customIcon)}"></ha-icon>`;
    return svgIcon(ICONS.autonomy);
  }

  _renderHeader(model, locale, closeBtn = false) {
    const night = this._isDark() ? " night" : "";
    const parts = [];
    if (model.soonest?.daysLeft !== null && model.soonest?.daysLeft !== undefined) {
      parts.push(`${model.soonest.name}: ${fmtNum(model.soonest.daysLeft, 0, locale)} ${this._tr("days_unit")}`);
    }
    if (model.dueItems.length) {
      parts.push(this._tr("due_count", { n: model.dueItems.length }));
    }
    const sub = parts.length ? parts.join(" · ") : this._tr("st_no_data");
    const entityAttr = model.moreInfoEntity
      ? ` data-act="more-info" data-entity="${esc(model.moreInfoEntity)}" role="button" tabindex="0"`
      : "";
    const animate = this._config?.animations !== false;

    return `
      <div class="hdr${night}${closeBtn ? " has-btn" : ""}">
        ${larderWallSvg(model, { animate })}
        <div class="scene${model.moreInfoEntity ? " clickable" : ""}"${entityAttr}>${shelfArtSvg(model, { animate })}</div>
        <div class="ground"></div>
        <div class="head">
          <div class="badge-icon${model.moreInfoEntity ? " clickable" : ""}"${entityAttr}>${this._badgeIconHtml(model)}</div>
          <div class="titles">
            <div class="trow">
              <div class="name">${esc(model.title)}</div>
              <div class="pill" data-rc-keep="data-wrap data-dot">
                <span class="dot"></span>
                <span class="ink">${esc(model.statusText)}</span>
              </div>
            </div>
            <div class="sub">${esc(sub)}</div>
          </div>
        </div>
        ${closeBtn ? `<button class="rbtn" data-act="close" aria-label="${esc(this._tr("close"))}">${svgIcon(ICONS.close)}</button>` : ""}
      </div>
    `;
  }

  _renderTiles(model, locale) {
    const s = model.soonest;
    const soonVal = s?.daysLeft !== null && s?.daysLeft !== undefined ? `${fmtNum(s.daysLeft, 0, locale)} ${this._tr("days_unit")}` : "—";
    const soonNote = s ? `${s.name}${s.stockoutMs ? ` · ${fmtDateShort(s.stockoutMs, locale)}` : ""}` : "—";

    const dueVal = fmtNum(model.dueItems.length, 0, locale);
    const dueNote = this._tr("horizon_note", { d: model.horizonDays });

    const selectedDue = model.dueItems.filter((i) => !this._deselected.has(i.key));
    const selPriced = selectedDue.filter((i) => i.price !== null);
    const selBudget = selPriced.length ? selPriced.reduce((sum, i) => sum + i.price, 0) : null;
    const budgetVal = selBudget !== null ? fmtMoney(selBudget, model.currency, locale) : "—";
    const budgetNote = selBudget !== null ? this._tr("items_priced", { n: selPriced.length }) : this._tr("no_prices");

    const trackedVal = fmtNum(model.items.length, 0, locale);
    const trackedNote = model.autoDiscovered ? this._tr("auto_discovered") : this._tr("configured_items");

    const hlSoon = model.status === "warn" || model.status === "crit" ? " hl" : "";
    const soonClick = s?.moreInfoEntity ? ` data-act="more-info" data-entity="${esc(s.moreInfoEntity)}" role="button" tabindex="0"` : "";

    return `
      <div class="grid">
        <div class="tile${hlSoon}${s?.moreInfoEntity ? " clickable" : ""}"${soonClick}>
          <div class="lbl">${esc(this._tr("soonest"))}</div>
          <div class="val">${esc(soonVal)}</div>
          <div class="note">${esc(soonNote)}</div>
        </div>
        <div class="tile">
          <div class="lbl">${esc(this._tr("to_restock"))}</div>
          <div class="val">${esc(dueVal)}</div>
          <div class="note">${esc(dueNote)}</div>
        </div>
        <div class="tile">
          <div class="lbl">${esc(this._tr("forecast_budget"))}</div>
          <div class="val">${esc(budgetVal)}</div>
          <div class="note">${esc(budgetNote)}</div>
        </div>
        <div class="tile">
          <div class="lbl">${esc(this._tr("tracked"))}</div>
          <div class="val">${esc(trackedVal)}</div>
          <div class="note">${esc(trackedNote)}</div>
        </div>
      </div>
    `;
  }

  _renderResourceBars(model, locale) {
    if (!model.items.length) return "";
    const maxItems = this._config?.compact ? 4 : 8;
    const rows = model.items.slice(0, maxItems).map((item) => {
      const pct = item.pct !== null ? item.pct : 0;
      const daysLbl = item.daysLeft !== null ? `${fmtNum(item.daysLeft, 0, locale)} ${this._tr("days_unit")}` : "—";
      const click = item.moreInfoEntity ? ` data-act="more-info" data-entity="${esc(item.moreInfoEntity)}" role="button" tabindex="0"` : "";
      return `
        <div class="res-row${item.moreInfoEntity ? " clickable" : ""}"${click}>
          <span class="res-name">${esc(item.name)}</span>
          <div class="res-bar"><div class="res-fill ${item.status}" style="width:${pct}%"></div></div>
          <span class="res-days">${esc(daysLbl)}</span>
        </div>
      `;
    });

    return `
      <div class="list-box">
        <div class="sec-head"><span>${esc(this._tr("stock_overview"))}</span><strong>${esc(this._tr("sorted_by_stockout"))}</strong></div>
        ${rows.join("")}
      </div>
    `;
  }

  _renderPurchases(model, locale) {
    if (this._config?.compact || this._config?.show_shopping === false || !model.dueItems.length) return "";
    const rows = model.dueItems.map((item) => {
      const checked = !this._deselected.has(item.key) ? " checked" : "";
      const priceTxt = item.price !== null ? fmtMoney(item.price, model.currency, locale) : "—";
      return `
        <div class="shop-row">
          <label class="shop-item">
            <input type="checkbox" data-item-key="${esc(item.key)}"${checked}>
            <span class="shop-lbl">${esc(item.shoppingItem)}</span>
          </label>
          <span class="shop-price">${esc(priceTxt)}</span>
        </div>
      `;
    });

    const selected = model.dueItems.filter((i) => !this._deselected.has(i.key));
    const selBudget = selected.filter((i) => i.price !== null).reduce((s, i) => s + i.price, 0);
    const hasPrices = selected.some((i) => i.price !== null);
    const budgetHead = hasPrices ? fmtMoney(selBudget, model.currency, locale) : this._tr("due_count", { n: selected.length });

    return `
      <div class="list-box">
        <div class="sec-head"><span>${esc(this._tr("next_purchases"))}</span><strong>${esc(budgetHead)}</strong></div>
        ${rows.join("")}
      </div>
      <div class="actions">
        <button class="btn primary" data-act="add-shopping"${selected.length ? "" : " disabled"}>${svgIcon(ICONS.cart)}${esc(this._tr("add_shopping_btn"))}</button>
      </div>
    `;
  }

  _renderNotice() {
    if (!this._notice) return "";
    return `
      <div class="bar-msg">
        <span>${esc(this._notice)}</span>
        <button class="btn sm" data-act="dismiss-notice">${esc(this._tr("ok"))}</button>
      </div>
    `;
  }

  _renderFullCard(model, locale, { closeBtn = false } = {}) {
    return `
      <ha-card class="full ${model.status}">
        ${this._renderHeader(model, locale, closeBtn)}
        <div class="body">
          ${this._renderTiles(model, locale)}
          ${this._renderResourceBars(model, locale)}
          ${this._renderPurchases(model, locale)}
          ${this._renderNotice()}
        </div>
      </ha-card>
    `;
  }

  _applyHtml(html) {
    rcMorph(this.shadowRoot, `<style>${STYLE}</style>${html}`);
    this._fitPill();
  }

  _render() {
    if (!this._config) return;
    this._maybeFetchHistory();
    const locale = intlLocale(this._hass, this._config);
    const model = computeAutonomyModel(this._hass, this._config, this._history.rowsByEntity);
    this._applyHtml(this._view(model, locale));
  }
}

export class HomeAutonomyCard extends HomeAutonomyBase {
  static getConfigElement() {
    return document.createElement("home-autonomy-card-editor");
  }

  static getStubConfig(hass) {
    const discovered = discoverAutonomyEntities(hass);
    return {
      name: "Home autonomy",
      ...(discovered.length ? { resources: discovered.slice(0, 4) } : { auto_discover: true }),
      horizon_days: 30,
    };
  }

  _view(model, locale) {
    return this._renderFullCard(model, locale);
  }
}

export class HomeAutonomyMiniCard extends HomeAutonomyBase {
  static getConfigElement() {
    return document.createElement("home-autonomy-mini-card-editor");
  }

  static getStubConfig(hass) {
    return HomeAutonomyCard.getStubConfig(hass);
  }

  _view(model, locale) {
    const pctText = model.readinessPct !== null ? `${model.readinessPct}%` : "—";
    const badgeText =
      model.soonest?.daysLeft !== null && model.soonest?.daysLeft !== undefined
        ? `${fmtNum(model.soonest.daysLeft, 0, locale)} ${this._tr("day_short")}`
        : model.statusText;
    const subParts = [];
    if (model.soonest) subParts.push(model.soonest.name);
    if (model.dueItems.length) subParts.push(this._tr("due_count", { n: model.dueItems.length }));
    if (model.forecastBudget !== null) subParts.push(fmtMoney(model.forecastBudget, model.currency, locale));

    const showZoom = this._config?.zoom !== false;
    const ringAttr = model.moreInfoEntity ? ` data-act="more-info" data-entity="${esc(model.moreInfoEntity)}" role="button" tabindex="0"` : "";

    const miniCard = `
      <ha-card class="mini ${model.status}">
        <div class="mini-row">
          <div class="ring-wrap${model.moreInfoEntity ? " clickable" : ""}"${ringAttr}>
            ${ringGaugeSvg(model.readinessPct)}
            <span class="ring-pct">${esc(pctText)}</span>
          </div>
          <div class="mini-info">
            <div class="mini-top">
              <span class="mini-name">${esc(model.title)}</span>
              <span class="pill"><span class="dot"></span><span class="ink">${esc(badgeText)}</span></span>
            </div>
            <div class="mini-sub">${esc(subParts.join(" · ") || model.statusText)}</div>
          </div>
          <div class="mini-acts">
            ${model.dueItems.length ? `<button class="btn sm primary" data-act="add-shopping" aria-label="${esc(this._tr("add_shopping_btn"))}">${svgIcon(ICONS.cart)}</button>` : ""}
            ${showZoom ? `<button class="rbtn" data-act="zoom" data-zoom aria-label="${esc(this._tr("expand"))}">${svgIcon(ICONS.expand)}</button>` : ""}
          </div>
        </div>
        ${this._notice ? `<div class="mini-extra">${this._renderNotice()}</div>` : ""}
      </ha-card>
    `;

    if (!this._expanded) return miniCard;
    return `
      <div class="stack">
        ${miniCard}
        <div class="veil" data-act="close"></div>
        <div class="popup">${this._renderFullCard(model, locale, { closeBtn: true })}</div>
      </div>
    `;
  }
}
