// ---------------------------------------------------------------------------
// SVG illustrations: pantry/utility shelf with resource levels + ring gauge
// ---------------------------------------------------------------------------
import { clamp } from "./helpers.js";

const barColor = (status) =>
  status === "crit" ? "var(--au-crit)" : status === "warn" ? "var(--au-warn)" : status === "ok" ? "var(--au-ok)" : "var(--au-track)";

export const shelfArtSvg = (model, { width = 114, height = 68, animate = true } = {}) => {
  const slots = model.items.slice(0, 6);
  const pulse = animate && (model.status === "crit" || model.status === "warn");

  // Two shelves (top y=32, bottom y=62), 3 containers per shelf.
  const boxes = [
    { x: 16, y: 12, w: 22, h: 20 },
    { x: 44, y: 9, w: 24, h: 23 },
    { x: 74, y: 13, w: 22, h: 19 },
    { x: 16, y: 40, w: 24, h: 20 },
    { x: 46, y: 38, w: 22, h: 22 },
    { x: 74, y: 41, w: 22, h: 19 },
  ];

  const itemsSvg = boxes
    .map((b, i) => {
      const item = slots[i];
      const pct = item?.pct !== null && item?.pct !== undefined ? clamp(item.pct, 8, 100) : item ? 50 : 25;
      const fillH = Math.round(((b.h - 4) * pct) / 100);
      const fillY = b.y + b.h - 2 - fillH;
      const col = item ? barColor(item.status) : "var(--au-track)";
      const isCrit = item?.status === "crit";
      return `
        <rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="3" fill="var(--au-jar)" stroke="var(--au-stroke)" stroke-width="1.2"/>
        <rect x="${b.x + 2}" y="${fillY}" width="${b.w - 4}" height="${fillH}" rx="1.5" fill="${col}" opacity="${item ? "0.78" : "0.35"}"/>
        <rect x="${b.x + 3}" y="${b.y - 2}" width="${b.w - 6}" height="3" rx="1" fill="var(--au-lid)"/>
        ${isCrit ? `<circle cx="${b.x + b.w - 4}" cy="${b.y + 4}" r="2.3" fill="var(--au-crit)" class="${pulse ? "au-pulse" : ""}"/>` : ""}
      `;
    })
    .join("");

  return `<svg class="art-svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" aria-hidden="true">
    <rect x="8" y="4" width="98" height="62" rx="5" fill="var(--au-frame)" stroke="var(--au-stroke)" stroke-width="1.4"/>
    <line x1="10" y1="33" x2="104" y2="33" stroke="var(--au-stroke)" stroke-width="2.2"/>
    <line x1="10" y1="61" x2="104" y2="61" stroke="var(--au-stroke)" stroke-width="2.2"/>
    ${itemsSvg}
  </svg>`;
};

export const ringGaugeSvg = (pct) => {
  const r = 15;
  const circ = 2 * Math.PI * r;
  const val = pct === null ? 0 : clamp(pct, 0, 100);
  const dash = (val / 100) * circ;
  return `<svg width="40" height="40" viewBox="0 0 40 40" class="ring-svg" aria-hidden="true">
    <circle cx="20" cy="20" r="${r}" class="ring-track"/>
    <circle cx="20" cy="20" r="${r}" class="ring-val" stroke-dasharray="${dash.toFixed(1)} ${circ.toFixed(1)}"/>
  </svg>`;
};
