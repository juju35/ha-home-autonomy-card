// ---------------------------------------------------------------------------
// SVG illustrations: varied household pantry/utility shelf + ring gauge
// ---------------------------------------------------------------------------
import { clamp } from "./helpers.js";

const barColor = (status) =>
  status === "crit" ? "var(--au-crit)" : status === "warn" ? "var(--au-warn)" : status === "ok" ? "var(--au-ok)" : "var(--au-track)";

const drawContainer = (slot, item, pulse) => {
  const { x, y, w, h, kind } = slot;
  const pct = item?.pct !== null && item?.pct !== undefined ? clamp(item.pct, 8, 100) : item ? 52 : 22;
  const col = item ? barColor(item.status) : "var(--au-track)";
  const op = item ? "0.84" : "0.3";
  const clipId = `au-c-${kind}-${x}`;
  const innerH = h - 5;
  const fillH = Math.round((innerH * pct) / 100);
  const fillY = y + h - 2 - fillH;

  let topCap = `<rect x="${x + 4}" y="${y - 3}" width="${w - 8}" height="3.5" rx="1.2" fill="var(--au-lid)"/>`;
  let bodyShape = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3.5" fill="var(--au-jar)" stroke="var(--au-stroke)" stroke-width="1.2"/>`;
  let detail = "";

  if (kind === "jug") {
    topCap = `<rect x="${x + w - 10}" y="${y - 3}" width="6" height="3.5" rx="1" fill="var(--au-lid)"/>
              <path d="M${x + 3} ${y + 4}h4v6h-4z" fill="none" stroke="var(--au-stroke)" stroke-width="1"/>`;
  } else if (kind === "box") {
    topCap = `<line x1="${x + 2}" y1="${y + 3}" x2="${x + w - 2}" y2="${y + 3}" stroke="var(--au-stroke)" stroke-width="0.9" opacity="0.5"/>`;
    detail = `<line x1="${x + 6}" y1="${y + 6}" x2="${x + 6}" y2="${y + h - 3}" stroke="var(--au-stroke)" stroke-width="0.7" opacity="0.35"/>
              <line x1="${x + w - 6}" y1="${y + 6}" x2="${x + w - 6}" y2="${y + h - 3}" stroke="var(--au-stroke)" stroke-width="0.7" opacity="0.35"/>`;
  } else if (kind === "bag") {
    bodyShape = `<path d="M${x + 2} ${y}h${w - 4}l2 ${h}h-${w}z" fill="var(--au-jar)" stroke="var(--au-stroke)" stroke-width="1.2" stroke-linejoin="round"/>`;
    topCap = `<line x1="${x + 3}" y1="${y + 2.5}" x2="${x + w - 3}" y2="${y + 2.5}" stroke="var(--au-lid)" stroke-width="1.6" stroke-dasharray="2 1.5"/>`;
  } else if (kind === "cartridge") {
    topCap = `<rect x="${x + w / 2 - 2.5}" y="${y - 4}" width="5" height="4.5" rx="1" fill="var(--au-lid)"/>`;
  }

  const critDot =
    item?.status === "crit"
      ? `<circle cx="${x + w - 3.5}" cy="${y + 3.5}" r="2.6" fill="var(--au-crit)" stroke="var(--au-jar)" stroke-width="0.8" class="${pulse ? "au-pulse" : ""}"/>`
      : "";

  return `
    <defs><clipPath id="${clipId}"><rect x="${x + 2}" y="${y + 2}" width="${w - 4}" height="${h - 4}" rx="2"/></clipPath></defs>
    ${bodyShape}
    <g clip-path="url(#${clipId})">
      <rect x="${x + 2}" y="${fillY}" width="${w - 4}" height="${fillH + 2}" fill="${col}" opacity="${op}"/>
      <rect x="${x + 2}" y="${fillY}" width="${w - 4}" height="1.8" fill="#ffffff" opacity="0.35"/>
    </g>
    ${detail}
    <rect x="${x + 4}" y="${y + Math.round(h * 0.42)}" width="${Math.max(6, w - 8)}" height="2.2" rx="1" fill="var(--au-stroke)" opacity="0.22"/>
    ${topCap}
    ${critDot}
  `;
};

export const shelfArtSvg = (model, { width = 114, height = 68, animate = true } = {}) => {
  const slots = model.items.slice(0, 6);
  const pulse = animate && (model.status === "crit" || model.status === "warn");

  const layout = [
    { x: 14, y: 12, w: 23, h: 20, kind: "jar" },
    { x: 43, y: 9, w: 24, h: 23, kind: "jug" },
    { x: 74, y: 12, w: 24, h: 20, kind: "box" },
    { x: 14, y: 40, w: 25, h: 21, kind: "bag" },
    { x: 45, y: 40, w: 24, h: 21, kind: "bin" },
    { x: 76, y: 39, w: 21, h: 22, kind: "cartridge" },
  ];

  const itemsSvg = layout.map((s, i) => drawContainer(s, slots[i], pulse)).join("");

  return `<svg class="art-svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" aria-hidden="true">
    <!-- Shelving frame resting flush on ground -->
    <rect x="8" y="4" width="98" height="60" rx="4" fill="var(--au-frame)" stroke="var(--au-stroke)" stroke-width="1.4"/>
    <rect x="13" y="64" width="6" height="4" rx="1" fill="var(--au-stroke)"/>
    <rect x="95" y="64" width="6" height="4" rx="1" fill="var(--au-stroke)"/>
    <line x1="9" y1="33" x2="105" y2="33" stroke="var(--au-stroke)" stroke-width="2.2"/>
    <line x1="9" y1="62" x2="105" y2="62" stroke="var(--au-stroke)" stroke-width="2"/>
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
