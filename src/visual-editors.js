// ---------------------------------------------------------------------------
// Visual editors (ha-form)
// ---------------------------------------------------------------------------
import {
  DEFAULT_CRITICAL_DAYS,
  DEFAULT_HORIZON_DAYS,
  DEFAULT_WARNING_DAYS,
} from "./autonomy-math.js";
import { LANGUAGES } from "./core.js";
import { lang, t } from "./helpers.js";

export class HomeAutonomyEditorBase extends HTMLElement {
  static defaults() {
    return {
      horizon_days: DEFAULT_HORIZON_DAYS,
      warning_days: DEFAULT_WARNING_DAYS,
      critical_days: DEFAULT_CRITICAL_DAYS,
      auto_discover: true,
      show_shopping: true,
      animations: true,
      compact: false,
      illustration_theme: "auto",
      language: "",
    };
  }

  setConfig(config) {
    this._config = { ...config };
    this._render();
  }

  set hass(hass) {
    this._hass = hass;
    this._render();
  }

  _tr(k) {
    return t(this._hass, this._config, k);
  }

  _flatten(config) {
    return { ...this.constructor.defaults(), ...config };
  }

  _unflatten(raw) {
    const defaults = this.constructor.defaults();
    const out = { ...raw };
    for (const [k, v] of Object.entries(out)) {
      if (v === "" || v === undefined || v === null || (k in defaults && v === defaults[k])) delete out[k];
    }
    return out;
  }

  _schema() {
    const tr = (k) => this._tr(k);
    return [
      { name: "name", selector: { text: {} } },
      { name: "todo_entity", selector: { entity: { domain: "todo" } } },
      { name: "currency", selector: { text: {} } },
      {
        type: "grid",
        name: "",
        schema: [
          { name: "horizon_days", selector: { number: { min: 7, max: 180, mode: "box" } } },
          { name: "warning_days", selector: { number: { min: 1, max: 90, mode: "box" } } },
          { name: "critical_days", selector: { number: { min: 0, max: 60, mode: "box" } } },
        ],
      },
      {
        type: "expandable",
        name: "",
        flatten: true,
        title: tr("ed_appearance"),
        icon: "mdi:palette",
        schema: [
          { name: "icon", selector: { icon: {} } },
          ...this._extraAppearance(),
          { name: "illustration_theme", selector: { select: { mode: "dropdown", options: ["auto", "day", "night"].map((v) => ({ value: v, label: tr(`theme_${v}`) })) } } },
          {
            name: "language",
            selector: { select: { mode: "dropdown", options: [{ value: "", label: tr("lang_auto") }, ...LANGUAGES.map(([value, label]) => ({ value, label }))] } },
          },
        ],
      },
    ];
  }

  _extraAppearance() {
    return [
      {
        type: "grid",
        name: "",
        schema: ["auto_discover", "show_shopping", "animations", "compact"].map((name) => ({ name, selector: { boolean: {} } })),
      },
    ];
  }

  _render() {
    if (!this._hass || !this._config) return;
    if (!this._form) {
      this._form = document.createElement("ha-form");
      this._form.addEventListener("value-changed", (ev) => {
        ev.stopPropagation();
        const config = this._unflatten(ev.detail.value || {});
        this._config = config;
        this._dataFor = config;
        this._form.data = this._flatten(config);
        this.dispatchEvent(new CustomEvent("config-changed", { detail: { config }, bubbles: true, composed: true }));
      });
      this.appendChild(this._form);
    }
    this._form.hass = this._hass;
    if (this._dataFor !== this._config) {
      this._dataFor = this._config;
      this._form.data = this._flatten(this._config);
    }
    const schema = this._schema();
    const key = JSON.stringify([lang(this._hass, this._config), schema]);
    if (this._schemaKey !== key) {
      this._schemaKey = key;
      this._form.computeLabel = (s) => (this._tr(`ed_${s.name}`) !== `ed_${s.name}` ? this._tr(`ed_${s.name}`) : this._tr(s.name));
      this._form.computeHelper = (s) => {
        const hk = `ed_${s.name}_helper`;
        const v = this._tr(hk);
        return v !== hk ? v : undefined;
      };
      this._form.schema = schema;
    }
  }
}

export class HomeAutonomyCardEditor extends HomeAutonomyEditorBase {}

export class HomeAutonomyMiniCardEditor extends HomeAutonomyEditorBase {
  static defaults() {
    return { ...HomeAutonomyEditorBase.defaults(), zoom: true };
  }

  _extraAppearance() {
    return [
      {
        type: "grid",
        name: "",
        schema: ["zoom", "auto_discover", "animations"].map((name) => ({ name, selector: { boolean: {} } })),
      },
    ];
  }
}
