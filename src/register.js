// ---------------------------------------------------------------------------
// Registration
// ---------------------------------------------------------------------------
import { pickerDefine } from "./card-picker.js";
import { HomeAutonomyCard, HomeAutonomyMiniCard } from "./cards.js";
import { VERSION } from "./core.js";
import { HomeAutonomyCardEditor, HomeAutonomyMiniCardEditor } from "./visual-editors.js";

export const define = (name, cls) => {
  if (!customElements.get(name)) pickerDefine(name, cls);
};

define("home-autonomy-card", HomeAutonomyCard);
define("home-autonomy-mini-card", HomeAutonomyMiniCard);
define("home-autonomy-card-editor", HomeAutonomyCardEditor);
define("home-autonomy-mini-card-editor", HomeAutonomyMiniCardEditor);

window.customCards = window.customCards || [];
for (const card of [
  {
    type: "home-autonomy-card",
    name: "Home Autonomy Card",
    description: "Unified household consumables and stock card sorted by stockout date, with forecast budget and one-tap shopping list export.",
  },
  {
    type: "home-autonomy-mini-card",
    name: "Home Autonomy Mini Card",
    description: "Compact stock autonomy ring, soonest item, restock budget and zoom to the full card.",
  },
]) {
  if (!window.customCards.some((c) => c.type === card.type)) {
    window.customCards.push({ ...card, preview: true, documentationURL: "https://github.com/juju35/ha-home-autonomy-card" });
  }
}

console.info(`%c HOME-AUTONOMY-CARD %c v${VERSION} `, "color: white; background: #0284c7; font-weight: 700;", "color: #0284c7; background: white; font-weight: 700;");
