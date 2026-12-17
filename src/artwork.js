// ---------------------------------------------------------------------------
// SVG illustrations: realistic wooden pantry shelf with detailed household items
// ---------------------------------------------------------------------------
import { clamp } from "./helpers.js";

const barColor = (status) =>
  status === "crit" ? "var(--au-crit)" : status === "warn" ? "var(--au-warn)" : status === "ok" ? "var(--au-ok)" : "var(--au-track)";

const drawItem = (slot, item, pulse) => {
  const { x, y, w, h, kind } = slot;
  const pct = item?.pct !== null && item?.pct !== undefined ? clamp(item.pct, 8, 100) : item ? 58 : 20;
  const col = item ? barColor(item.status) : "var(--au-track)";
  const op = item ? "0.9" : "0.28";
  const clipId = `au-c-${kind}-${x}`;
  const innerH = h - 4;
  const fillH = Math.round((innerH * pct) / 100);
  const fillY = y + h - 1.5 - fillH;

  // Contact shadow on shelf beneath each container
  const shadow = `<ellipse cx="${x + w / 2}" cy="${y + h + 0.8}" rx="${w * 0.45}" ry="1.4" fill="#000000" opacity="0.2"/>`;
  let body = "";
  let front = "";
  let cap = "";

  if (kind === "jar") {
    // Apothecary glass jar with roasted coffee beans & brass clamp lid
    body = `<path d="M${x + 3} ${y} H${x + w - 3} Q${x + w} ${y} ${x + w} ${y + 4} V${y + h - 2} Q${x + w} ${y + h} ${x + w - 2} ${y + h} H${x + 2} Q${x} ${y + h} ${x} ${y + h - 2} V${y + 4} Q${x} ${y} ${x + 3} ${y} Z" fill="url(#au-glass)" stroke="var(--au-stroke)" stroke-width="0.9"/>`;
    cap = `<rect x="${x + 3}" y="${y - 3.5}" width="${w - 6}" height="3.8" rx="1.4" fill="url(#au-brass)" stroke="#78350f" stroke-width="0.7"/>
           <path d="M${x + 5} ${y - 0.5} v2.5 h${w - 10} v-2.5" fill="none" stroke="#92400e" stroke-width="0.7"/>`;
    const beans = [
      [0.32, 0.25],
      [0.62, 0.3],
      [0.45, 0.52],
      [0.72, 0.65],
      [0.3, 0.72],
    ]
      .map(([rx, ry]) => {
        const bx = (x + w * rx).toFixed(1);
        const by = Math.min(y + h - 3, fillY + fillH * ry + 2).toFixed(1);
        return `<ellipse cx="${bx}" cy="${by}" rx="2.1" ry="1.3" fill="#451a03" opacity="0.55"/><line x1="${Number(bx) - 1.2}" y1="${by}" x2="${Number(bx) + 1.2}" y2="${by}" stroke="#92400e" stroke-width="0.5" opacity="0.7"/>`;
      })
      .join("");
    front = `${beans}
      <rect x="${x + 4}" y="${y + 7}" width="${w - 8}" height="7" rx="1.2" fill="#fef3c7" stroke="#d97706" stroke-width="0.5" opacity="0.92"/>
      <line x1="${x + 6.5}" y1="${y + 9.5}" x2="${x + w - 6.5}" y2="${y + 9.5}" stroke="#78350f" stroke-width="0.9" opacity="0.65"/>
      <line x1="${x + 7.5}" y1="${y + 11.8}" x2="${x + w - 7.5}" y2="${y + 11.8}" stroke="#92400e" stroke-width="0.7" opacity="0.5"/>`;
  } else if (kind === "jug") {
    // Contoured HDPE jug with molded handle cutout & sight-level gauge
    body = `<path d="M${x + 2} ${y + 3} Q${x + 2} ${y} ${x + 6} ${y} H${x + w - 5} Q${x + w} ${y} ${x + w} ${y + 4} V${y + h - 2} Q${x + w} ${y + h} ${x + w - 2} ${y + h} H${x + 2} Q${x} ${y + h} ${x} ${y + h - 2} V${y + 5} Z" fill="url(#au-plastic)" stroke="var(--au-stroke)" stroke-width="0.9"/>`;
    cap = `<rect x="${x + w - 10}" y="${y - 4}" width="6.5" height="4.2" rx="1.2" fill="var(--au-lid)" stroke="var(--au-stroke)" stroke-width="0.6"/>
           <line x1="${x + w - 9}" y1="${y - 2}" x2="${x + w - 4.5}" y2="${y - 2}" stroke="#ffffff" stroke-width="0.6" opacity="0.4"/>`;
    front = `<rect x="${x + 3}" y="${y + 4}" width="4.5" height="9" rx="2" fill="var(--au-frame)" stroke="var(--au-stroke)" stroke-width="0.8"/>
             <rect x="${x + w - 6.5}" y="${y + 5}" width="2.5" height="${h - 9}" rx="1" fill="#000000" opacity="0.14"/>`;
  } else if (kind === "box") {
    // Pleated HRV/VMC filter cartridge with zig-zag accordion pleats
    body = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2.2" fill="url(#au-kraft)" stroke="var(--au-stroke)" stroke-width="0.9"/>`;
    cap = `<line x1="${x + 1.5}" y1="${y + 2.5}" x2="${x + w - 1.5}" y2="${y + 2.5}" stroke="#ffffff" stroke-width="0.8" opacity="0.45"/>`;
    front = `<rect x="${x + 2.5}" y="${y + 4}" width="${w - 5}" height="${h - 6.5}" rx="1" fill="#f8fafc" opacity="0.72" stroke="var(--au-stroke)" stroke-width="0.6"/>
             <path d="M${x + 4} ${y + 5.5} l2.5 11 l2.5 -11 l2.5 11 l2.5 -11 l2.5 11 l2.5 -11 l2.5 11" fill="none" stroke="var(--au-stroke)" stroke-width="0.9" opacity="0.6"/>`;
  } else if (kind === "bag") {
    // Pinched woven kraft sack with crimped top & scoop badge
    body = `<path d="M${x + 2.5} ${y + 1.5} Q${x + w / 2} ${y + 3} ${x + w - 2.5} ${y + 1.5} L${x + w} ${y + h - 1} Q${x + w / 2} ${y + h + 0.5} ${x} ${y + h - 1} Z" fill="url(#au-kraft)" stroke="var(--au-stroke)" stroke-width="0.9" stroke-linejoin="round"/>`;
    cap = `<path d="M${x + 1.5} ${y - 2} L${x + 3.5} ${y + 1.5} H${x + w - 3.5} L${x + w - 1.5} ${y - 2} Z" fill="#92400e" opacity="0.78"/>
           <line x1="${x + 3.5}" y1="${y + 2.2}" x2="${x + w - 3.5}" y2="${y + 2.2}" stroke="#fef3c7" stroke-width="0.8" stroke-dasharray="1.8 1.4"/>`;
    front = `<ellipse cx="${x + w / 2}" cy="${y + h * 0.54}" rx="6.5" ry="4.5" fill="#ffffff" opacity="0.55" stroke="var(--au-stroke)" stroke-width="0.5"/>`;
  } else if (kind === "bin") {
    // Clasp-lid translucent storage canister with volume ticks
    body = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3.2" fill="url(#au-glass)" stroke="var(--au-stroke)" stroke-width="0.9"/>`;
    cap = `<rect x="${x - 1}" y="${y - 2.5}" width="${w + 2}" height="3.2" rx="1.2" fill="var(--au-lid)" stroke="var(--au-stroke)" stroke-width="0.7"/>`;
    front = `<line x1="${x + w - 5}" y1="${y + 6}" x2="${x + w - 2}" y2="${y + 6}" stroke="var(--au-stroke)" stroke-width="0.7" opacity="0.5"/>
             <line x1="${x + w - 6}" y1="${y + 11}" x2="${x + w - 2}" y2="${y + 11}" stroke="var(--au-stroke)" stroke-width="0.7" opacity="0.5"/>
             <line x1="${x + w - 5}" y1="${y + 16}" x2="${x + w - 2}" y2="${y + 16}" stroke="var(--au-stroke)" stroke-width="0.7" opacity="0.5"/>`;
  } else {
    // Sleek ink cartridge / battery pack with metallic contact strip
    body = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2.5" fill="url(#au-plastic)" stroke="var(--au-stroke)" stroke-width="0.9"/>`;
    cap = `<rect x="${x + w / 2 - 4.5}" y="${y - 2.5}" width="9" height="2.8" rx="0.8" fill="var(--au-lid)"/>
           <rect x="${x + w / 2 - 2}" y="${y - 5}" width="4" height="2.8" rx="0.6" fill="#d97706"/>`;
    front = `<rect x="${x + 4}" y="${y + 6}" width="${w - 8}" height="5" rx="1" fill="#0f172a" opacity="0.75"/>
             <rect x="${x + 6}" y="${y + 7.5}" width="3" height="2" fill="#38bdf8"/><rect x="${x + 11}" y="${y + 7.5}" width="3" height="2" fill="#f472b6"/>`;
  }

  const critDot =
    item?.status === "crit"
      ? `<circle cx="${x + w - 2}" cy="${y + 2}" r="3.4" fill="var(--au-crit)" stroke="var(--au-jar)" stroke-width="1" class="${pulse ? "au-pulse" : ""}"/>`
      : "";

  return `
    <defs><clipPath id="${clipId}"><rect x="${x + 1.2}" y="${y + 1.5}" width="${w - 2.4}" height="${h - 3}" rx="2.2"/></clipPath></defs>
    ${shadow}
    ${body}
    <g clip-path="url(#${clipId})">
      <rect x="${x + 1.2}" y="${fillY}" width="${w - 2.4}" height="${fillH + 2}" fill="${col}" opacity="${op}"/>
      <rect x="${x + 1.2}" y="${fillY}" width="${w - 2.4}" height="1.8" fill="#ffffff" opacity="0.45"/>
    </g>
    <rect x="${x + 2.5}" y="${y + 2.5}" width="2.4" height="${h - 5}" rx="1.2" fill="#ffffff" opacity="0.28"/>
    ${front}
    ${cap}
    ${critDot}
  `;
};

export const shelfArtSvg = (model, { width = 128, height = 74, animate = true } = {}) => {
  const slots = model.items.slice(0, 6);
  const pulse = animate && (model.status === "crit" || model.status === "warn");

  const layout = [
    { x: 17, y: 15, w: 24, h: 20, kind: "jar" },
    { x: 47, y: 11, w: 26, h: 24, kind: "jug" },
    { x: 79, y: 15, w: 26, h: 20, kind: "box" },
    { x: 17, y: 44, w: 26, h: 21, kind: "bag" },
    { x: 49, y: 44, w: 25, h: 21, kind: "bin" },
    { x: 80, y: 43, w: 23, h: 22, kind: "cartridge" },
  ];

  const itemsSvg = layout.map((s, i) => drawItem(s, slots[i], pulse)).join("");

  return `<svg class="art-svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" aria-hidden="true">
    <defs>
      <linearGradient id="au-cab-back" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="var(--au-frame)"/>
        <stop offset="100%" stop-color="var(--au-wall-b)"/>
      </linearGradient>
      <linearGradient id="au-wood-shelf" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#c28e5c"/>
        <stop offset="100%" stop-color="#8b5a2b"/>
      </linearGradient>
      <linearGradient id="au-glass" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#ffffff" stop-opacity="0.92"/>
        <stop offset="100%" stop-color="#cbd5e1" stop-opacity="0.82"/>
      </linearGradient>
      <linearGradient id="au-plastic" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="var(--au-jar)"/>
        <stop offset="100%" stop-color="var(--au-wall-b)"/>
      </linearGradient>
      <linearGradient id="au-kraft" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#f3e5d0"/>
        <stop offset="100%" stop-color="#d6b892"/>
      </linearGradient>
      <linearGradient id="au-brass" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#b45309"/>
        <stop offset="50%" stop-color="#f59e0b"/>
        <stop offset="100%" stop-color="#92400e"/>
      </linearGradient>
      <linearGradient id="au-shelf-sh" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#000000" stop-opacity="0.18"/>
        <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
      </linearGradient>
    </defs>
    <!-- Cabinet cornice & wooden frame -->
    <rect x="8" y="4" width="106" height="4.5" rx="1.8" fill="url(#au-wood-shelf)" stroke="#78350f" stroke-width="0.8"/>
    <rect x="11" y="8.5" width="100" height="60.5" rx="2.5" fill="url(#au-cab-back)" stroke="var(--au-stroke)" stroke-width="1.1"/>
    <!-- Recessed inner ambient shadows below top & middle shelf -->
    <rect x="12" y="8.5" width="98" height="4" fill="url(#au-shelf-sh)"/>
    <rect x="12" y="38.5" width="98" height="4" fill="url(#au-shelf-sh)"/>
    <!-- Feet flush on floor -->
    <rect x="15" y="69" width="7" height="5" rx="1" fill="#78350f"/>
    <rect x="100" y="69" width="7" height="5" rx="1" fill="#78350f"/>
    <!-- Oak shelves -->
    <rect x="12" y="35.5" width="98" height="3.5" fill="url(#au-wood-shelf)"/>
    <rect x="12" y="65.5" width="98" height="3.5" fill="url(#au-wood-shelf)"/>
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
