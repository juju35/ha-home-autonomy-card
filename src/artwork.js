// ---------------------------------------------------------------------------
// SVG illustrations: detailed pantry/utility cabinet with varied containers + ring gauge
// ---------------------------------------------------------------------------
import { clamp } from "./helpers.js";

const barColor = (status) =>
  status === "crit" ? "var(--au-crit)" : status === "warn" ? "var(--au-warn)" : status === "ok" ? "var(--au-ok)" : "var(--au-track)";

const drawContainer = (slot, item, pulse) => {
  const { x, y, w, h, kind } = slot;
  const pct = item?.pct !== null && item?.pct !== undefined ? clamp(item.pct, 8, 100) : item ? 56 : 22;
  const col = item ? barColor(item.status) : "var(--au-track)";
  const op = item ? "0.86" : "0.28";
  const clipId = `au-c-${kind}-${x}`;
  const innerH = h - 5;
  const fillH = Math.round((innerH * pct) / 100);
  const fillY = y + h - 2 - fillH;

  let body = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="var(--au-jar)" stroke="var(--au-stroke)" stroke-width="1.2"/>`;
  let cap = `<rect x="${x + 4}" y="${y - 3.5}" width="${w - 8}" height="4" rx="1.5" fill="var(--au-lid)" stroke="var(--au-stroke)" stroke-width="0.7"/>`;
  let overlay = `<rect x="${x + 3}" y="${y + 3}" width="3" height="${h - 6}" rx="1.5" fill="#ffffff" opacity="0.28"/>`;

  if (kind === "jar") {
    // Coffee bean glass jar with brass clasp & bean speckles
    cap = `<rect x="${x + 3}" y="${y - 3}" width="${w - 6}" height="3.5" rx="1.4" fill="#92400e" stroke="var(--au-stroke)" stroke-width="0.8"/>
           <line x1="${x + 6}" y1="${y - 1.2}" x2="${x + w - 6}" y2="${y - 1.2}" stroke="#fbbf24" stroke-width="0.9" opacity="0.75"/>`;
    overlay += `<ellipse cx="${x + w * 0.4}" cy="${Math.min(y + h - 4, fillY + 5)}" rx="2" ry="1.2" fill="#451a03" opacity="0.35"/>
                <ellipse cx="${x + w * 0.68}" cy="${Math.min(y + h - 4, fillY + 7)}" rx="1.8" ry="1.1" fill="#451a03" opacity="0.35"/>`;
  } else if (kind === "jug") {
    // Handle jug with side cutout and neck spout
    body = `<path d="M${x + 2} ${y + 3} Q${x + 2} ${y} ${x + 6} ${y} H${x + w - 5} Q${x + w} ${y} ${x + w} ${y + 4} V${y + h - 2} Q${x + w} ${y + h} ${x + w - 2} ${y + h} H${x + 2} Q${x} ${y + h} ${x} ${y + h - 2} V${y + 5} Z" fill="var(--au-jar)" stroke="var(--au-stroke)" stroke-width="1.2"/>`;
    cap = `<rect x="${x + w - 10}" y="${y - 3.5}" width="6.5" height="4" rx="1.2" fill="var(--au-lid)"/>`;
    overlay += `<rect x="${x + 3}" y="${y + 4}" width="4.5" height="8" rx="2" fill="var(--au-frame)" stroke="var(--au-stroke)" stroke-width="0.9"/>`;
  } else if (kind === "box") {
    // Pleated HVAC/HRV filter box
    cap = `<line x1="${x + 2}" y1="${y + 3.5}" x2="${x + w - 2}" y2="${y + 3.5}" stroke="var(--au-stroke)" stroke-width="0.9" opacity="0.55"/>`;
    overlay = `<path d="M${x + 4} ${y + 6} l3 11 l3 -11 l3 11 l3 -11 l3 11" fill="none" stroke="var(--au-stroke)" stroke-width="0.85" opacity="0.45"/>`;
  } else if (kind === "bag") {
    // Kraft salt/pellet sack with stitched top
    body = `<path d="M${x + 2} ${y + 1} H${x + w - 2} L${x + w} ${y + h} H${x} Z" fill="var(--au-jar)" stroke="var(--au-stroke)" stroke-width="1.2" stroke-linejoin="round"/>`;
    cap = `<path d="M${x + 1.5} ${y - 2} L${x + 4} ${y + 1} H${x + w - 4} L${x + w - 1.5} ${y - 2} Z" fill="var(--au-lid)" opacity="0.75"/>
           <line x1="${x + 3}" y1="${y + 2.5}" x2="${x + w - 3}" y2="${y + 2.5}" stroke="var(--au-stroke)" stroke-width="0.9" stroke-dasharray="2 1.5"/>`;
  } else if (kind === "cartridge") {
    // Ink/filter cartridge with stepped nozzle
    cap = `<rect x="${x + w / 2 - 4}" y="${y - 2.5}" width="8" height="2.8" rx="1" fill="var(--au-lid)"/>
           <rect x="${x + w / 2 - 2}" y="${y - 5}" width="4" height="2.8" rx="0.8" fill="var(--au-stroke)"/>`;
  }

  const critDot =
    item?.status === "crit"
      ? `<circle cx="${x + w - 3}" cy="${y + 3}" r="3" fill="var(--au-crit)" stroke="var(--au-jar)" stroke-width="1" class="${pulse ? "au-pulse" : ""}"/>`
      : "";

  return `
    <defs><clipPath id="${clipId}"><rect x="${x + 1.5}" y="${y + 1.5}" width="${w - 3}" height="${h - 3}" rx="2.5"/></clipPath></defs>
    ${body}
    <g clip-path="url(#${clipId})">
      <rect x="${x + 1.5}" y="${fillY}" width="${w - 3}" height="${fillH + 2}" fill="${col}" opacity="${op}"/>
      <rect x="${x + 1.5}" y="${fillY}" width="${w - 3}" height="2" fill="#ffffff" opacity="0.4"/>
    </g>
    ${overlay}
    <rect x="${x + 4.5}" y="${y + Math.round(h * 0.44)}" width="${Math.max(7, w - 9)}" height="3" rx="1.2" fill="var(--au-jar)" opacity="0.85" stroke="var(--au-stroke)" stroke-width="0.5"/>
    ${cap}
    ${critDot}
  `;
};

export const shelfArtSvg = (model, { width = 128, height = 74, animate = true } = {}) => {
  const slots = model.items.slice(0, 6);
  const pulse = animate && (model.status === "crit" || model.status === "warn");

  const layout = [
    { x: 18, y: 15, w: 24, h: 21, kind: "jar" },
    { x: 48, y: 12, w: 26, h: 24, kind: "jug" },
    { x: 80, y: 15, w: 26, h: 21, kind: "box" },
    { x: 18, y: 44, w: 26, h: 22, kind: "bag" },
    { x: 50, y: 44, w: 25, h: 22, kind: "bin" },
    { x: 81, y: 43, w: 23, h: 23, kind: "cartridge" },
  ];

  const itemsSvg = layout.map((s, i) => drawContainer(s, slots[i], pulse)).join("");

  return `<svg class="art-svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" aria-hidden="true">
    <defs>
      <linearGradient id="au-cab-bg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="var(--au-frame)"/>
        <stop offset="100%" stop-color="var(--au-wall-b)"/>
      </linearGradient>
    </defs>
    <!-- Cabinet cornice, frame & feet resting on floor -->
    <rect x="9" y="4" width="106" height="4" rx="1.8" fill="var(--au-lid)" stroke="var(--au-stroke)" stroke-width="1"/>
    <rect x="12" y="8" width="100" height="61" rx="3" fill="url(#au-cab-bg)" stroke="var(--au-stroke)" stroke-width="1.4"/>
    <rect x="16" y="69" width="7" height="5" rx="1" fill="var(--au-stroke)"/>
    <rect x="101" y="69" width="7" height="5" rx="1" fill="var(--au-stroke)"/>
    <!-- Shelves with bevelled edge -->
    <rect x="13" y="36" width="98" height="3.2" fill="var(--au-lid)" opacity="0.8"/>
    <rect x="13" y="66" width="98" height="3.2" fill="var(--au-lid)" opacity="0.8"/>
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
