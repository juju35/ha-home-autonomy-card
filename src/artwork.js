// ---------------------------------------------------------------------------
// SVG illustrations: 3D oak pantry shelving unit with detailed household stock
// ---------------------------------------------------------------------------
import { clamp } from "./helpers.js";

const fillHue = (status) =>
  status === "crit" ? "var(--au-crit)" : status === "warn" ? "var(--au-warn)" : status === "ok" ? "var(--au-ok)" : "var(--au-track)";

const ITEM_LAYOUT = [
  { x: 16, y: 16.5, w: 23, h: 19, kind: "jar" },
  { x: 46, y: 11.5, w: 27, h: 24, kind: "jug" },
  { x: 79, y: 15.5, w: 27, h: 20, kind: "box" },
  { x: 16, y: 44.5, w: 25, h: 21, kind: "bag" },
  { x: 47, y: 45, w: 27, h: 20.5, kind: "bin" },
  { x: 80, y: 43, w: 24, h: 22.5, kind: "cartridge" },
];

const JAR_BEANS = [
  [0.28, 0.28, 22],
  [0.52, 0.22, -18],
  [0.72, 0.34, 35],
  [0.36, 0.54, -28],
  [0.64, 0.58, 12],
  [0.26, 0.78, 16],
  [0.54, 0.79, -14],
  [0.76, 0.76, 30],
];

const renderJar = (x, y, w, h, pct, col, op, clipId) => {
  const innerH = h - 5;
  const fillH = Math.round((innerH * pct) / 100);
  const fillY = y + h - 1.8 - fillH;
  const beans = JAR_BEANS.filter(([, ry]) => ry > 1 - pct / 100 - 0.12)
    .map(([rx, ry, rot]) => {
      const bx = (x + 2 + (w - 4) * rx).toFixed(1);
      const by = clamp(y + 4 + innerH * ry, fillY + 1.8, y + h - 2.6).toFixed(1);
      return `<g transform="translate(${bx} ${by}) rotate(${rot})">
        <ellipse rx="2.1" ry="1.35" fill="#451a03" opacity="0.7"/>
        <line x1="-1.3" y1="0" x2="1.3" y2="0" stroke="#92400e" stroke-width="0.55" opacity="0.8"/>
      </g>`;
    })
    .join("");

  return `
    <defs><clipPath id="${clipId}"><path d="M${x + 3.5} ${y + 2.5} H${x + w - 3.5} Q${x + w - 1} ${y + 3} ${x + w - 1} ${y + 6} V${y + h - 2} Q${x + w - 1} ${y + h - 0.8} ${x + w - 3} ${y + h - 0.8} H${x + 3} Q${x + 1} ${y + h - 0.8} ${x + 1} ${y + h - 2} V${y + 6} Q${x + 1} ${y + 3} ${x + 3.5} ${y + 2.5} Z"/></clipPath></defs>
    <path d="M${x + 3.5} ${y + 2} H${x + w - 3.5} Q${x + w} ${y + 2.5} ${x + w} ${y + 6} V${y + h - 2} Q${x + w} ${y + h} ${x + w - 2.5} ${y + h} H${x + 2.5} Q${x} ${y + h} ${x} ${y + h - 2} V${y + 6} Q${x} ${y + 2.5} ${x + 3.5} ${y + 2} Z" fill="url(#au-glass)" stroke="var(--au-stroke)" stroke-width="0.85"/>
    <g clip-path="url(#${clipId})">
      <rect x="${x}" y="${fillY}" width="${w}" height="${fillH + 3}" fill="${col}" opacity="${Number(op) * 0.65}"/>
      <ellipse cx="${x + w / 2}" cy="${fillY}" rx="${w * 0.48}" ry="1.4" fill="#ffffff" opacity="0.45"/>
      ${beans}
    </g>
    <!-- Glossy curved jar sheen -->
    <polygon points="${x + 2.5},${y + 4.5} ${x + 6},${y + 4.5} ${x + 4.8},${y + h - 2} ${x + 2.5},${y + h - 2}" fill="#ffffff" opacity="0.45"/>
    <!-- Kraft apothecary label -->
    <rect x="${x + 3.5}" y="${y + 7.5}" width="${w - 7}" height="7.5" rx="1.1" fill="#fef3c7" stroke="#b45309" stroke-width="0.5" opacity="0.94"/>
    <line x1="${x + 6}" y1="${y + 10}" x2="${x + w - 6}" y2="${y + 10}" stroke="#78350f" stroke-width="0.9" opacity="0.72"/>
    <line x1="${x + 7.5}" y1="${y + 12.6}" x2="${x + w - 7.5}" y2="${y + 12.6}" stroke="#92400e" stroke-width="0.7" opacity="0.52"/>
    <!-- Brass bail-clasp lid & wire bale -->
    <rect x="${x + 3}" y="${y - 1.5}" width="${w - 6}" height="3.2" rx="1.2" fill="url(#au-brass)" stroke="#78350f" stroke-width="0.65"/>
    <rect x="${x + 3.5}" y="${y + 1.5}" width="${w - 7}" height="1.3" fill="#ea580c" opacity="0.75"/>
    <path d="M${x + 4.5} ${y + 0.5} v3 h${w - 9} v-3" fill="none" stroke="#92400e" stroke-width="0.7"/>
  `;
};

const renderJug = (x, y, w, h, pct, col, op, clipId) => {
  // Asymmetric HDPE jerrycan with true pierced handle cutout and sight-glass level
  const outer = `M${x + 2.5} ${y + 4} Q${x + 2.5} ${y + 1} ${x + 6} ${y + 1} H${x + w - 9} L${x + w - 5} ${y + 2.5} Q${x + w} ${y + 3.5} ${x + w} ${y + 7} V${y + h - 2} Q${x + w} ${y + h} ${x + w - 2.2} ${y + h} H${x + 2.2} Q${x} ${y + h} ${x} ${y + h - 2} V${y + 6.5} Z`;
  const cutout = `M${x + 4.2} ${y + 4.5} H${x + 8.6} V${y + 13} H${x + 4.2} Z`;
  const fillH = Math.round(((h - 6) * pct) / 100);
  const fillY = y + h - 1.8 - fillH;

  return `
    <defs><clipPath id="${clipId}"><rect x="${x + 1.5}" y="${y + 2}" width="${w - 3}" height="${h - 3.2}" rx="2"/></clipPath></defs>
    <path d="${outer} ${cutout}" fill-rule="evenodd" fill="url(#au-plastic)" stroke="var(--au-stroke)" stroke-width="0.85" stroke-linejoin="round"/>
    <!-- Ribbed body molding lines -->
    <line x1="${x + 10.5}" y1="${y + 9.5}" x2="${x + w - 2.5}" y2="${y + 9.5}" stroke="var(--au-stroke)" stroke-width="0.55" opacity="0.28"/>
    <line x1="${x + 10.5}" y1="${y + 15.5}" x2="${x + w - 2.5}" y2="${y + 15.5}" stroke="var(--au-stroke)" stroke-width="0.55" opacity="0.28"/>
    <!-- Translucent sight-level window with meniscus -->
    <rect x="${x + w - 7.5}" y="${y + 6}" width="3.8" height="${h - 9}" rx="1.6" fill="#0f172a" opacity="0.16"/>
    <g clip-path="url(#${clipId})">
      <rect x="${x + w - 7.3}" y="${fillY}" width="3.4" height="${fillH + 2}" fill="${col}" opacity="${op}"/>
      <rect x="${x + w - 7.3}" y="${fillY}" width="3.4" height="1.3" fill="#ffffff" opacity="0.65" class="au-wave"/>
      <path d="M${x} ${fillY + 2} q4 -1.6 8 0 t8 0 t8 0 V${y + h + 2} H${x} Z" fill="${col}" opacity="0.22" class="au-wave"/>
    </g>
    <!-- 3D side bevel & front badge -->
    <rect x="${x + w - 2.8}" y="${y + 6}" width="2" height="${h - 8}" rx="0.8" fill="#000000" opacity="0.1"/>
    <rect x="${x + 11.5}" y="${y + 11.5}" width="7" height="5" rx="0.9" fill="#ffffff" opacity="0.55" stroke="var(--au-stroke)" stroke-width="0.4"/>
    <!-- Ribbed screw cap & tamper neck -->
    <rect x="${x + w - 10}" y="${y - 2.5}" width="6.2" height="3.6" rx="1" fill="var(--au-lid)" stroke="var(--au-stroke)" stroke-width="0.65"/>
    <line x1="${x + w - 9.2}" y1="${y - 0.8}" x2="${x + w - 4.6}" y2="${y - 0.8}" stroke="#ffffff" stroke-width="0.5" opacity="0.4"/>
  `;
};

const renderFilterBox = (x, y, w, h, pct, col, op, clipId) => {
  // 3D pleated HVAC/VMC filter cassette with beveled top frame and crisp diagonal pleats
  const pleats = Array.from({ length: 6 }, (_, i) => {
    const px = x + 3.8 + i * 3.1;
    return `M${px} ${y + 4.8} l1.55 ${h - 8.2} l1.55 ${-(h - 8.2)}`;
  }).join(" ");

  return `
    <defs><clipPath id="${clipId}"><rect x="${x + 2.2}" y="${y + 4}" width="${w - 4.4}" height="${h - 6.5}" rx="1"/></clipPath></defs>
    <!-- 3D top & right cassette frame -->
    <polygon points="${x},${y + 1.8} ${x + 3.5},${y - 1.5} ${x + w},${y - 1.5} ${x + w - 3},${y + 1.8}" fill="#e2e8f0" stroke="var(--au-stroke)" stroke-width="0.65" stroke-linejoin="round"/>
    <polygon points="${x + w - 3},${y + 1.8} ${x + w},${y - 1.5} ${x + w},${y + h - 3} ${x + w - 3},${y + h}" fill="#94a3b8" stroke="var(--au-stroke)" stroke-width="0.65" stroke-linejoin="round"/>
    <rect x="${x}" y="${y + 1.8}" width="${w - 3}" height="${h - 1.8}" rx="1.6" fill="url(#au-kraft)" stroke="var(--au-stroke)" stroke-width="0.85"/>
    <!-- Recessed filter cavity & pleated HEPA media -->
    <rect x="${x + 2.2}" y="${y + 4}" width="${w - 7.4}" height="${h - 6.2}" rx="0.9" fill="#f8fafc" stroke="var(--au-stroke)" stroke-width="0.55"/>
    <g clip-path="url(#${clipId})">
      <rect x="${x + 2.2}" y="${y + h - 2.2 - ((h - 6.2) * pct) / 100}" width="${w - 7.4}" height="${((h - 6.2) * pct) / 100 + 1}" fill="${col}" opacity="${Number(op) * 0.35}"/>
      <path d="${pleats}" fill="none" stroke="var(--au-stroke)" stroke-width="0.85" opacity="0.62" stroke-linejoin="round"/>
    </g>
    <!-- Glass sheen sweep & HVAC airflow ribbon across filter face -->
    <g class="au-airflow" fill="none" stroke="#0284c7" stroke-width="1" stroke-linecap="round">
      <path d="M${x + 4} ${y + 9} h8 M${x + 10} ${y + 7.5} l2 1.5 -2 1.5"/>
      <path d="M${x + 6} ${y + 14} h9 M${x + 13} ${y + 12.5} l2 1.5 -2 1.5"/>
    </g>
  `;
};

const renderBag = (x, y, w, h, pct, col, op, clipId) => {
  // Grounded 25 kg kraft sack with pleated collar, stitched seal, cloth creases & fill window
  const fillH = Math.round(((h - 7) * pct) / 100);
  const fillY = y + h - 2.2 - fillH;
  return `
    <defs><clipPath id="${clipId}"><rect x="${x + 5.5}" y="${y + 6}" width="${w - 11}" height="${h - 8}" rx="1.6"/></clipPath></defs>
    <!-- Gusseted heavy bottom + pinched sack silhouette -->
    <path d="M${x + 3} ${y + 2} Q${x + w / 2} ${y + 3.8} ${x + w - 3} ${y + 2} L${x + w} ${y + h - 2} Q${x + w} ${y + h} ${x + w - 2.5} ${y + h} H${x + 2.5} Q${x} ${y + h} ${x} ${y + h - 2} Z" fill="url(#au-kraft)" stroke="var(--au-stroke)" stroke-width="0.85" stroke-linejoin="round"/>
    <!-- Folded & stitched kraft collar -->
    <path d="M${x + 1.5} ${y - 1.5} L${x + 3.5} ${y + 2.2} H${x + w - 3.5} L${x + w - 1.5} ${y - 1.5} Z" fill="#b45309" opacity="0.72" stroke="var(--au-stroke)" stroke-width="0.6" stroke-linejoin="round"/>
    <line x1="${x + 4}" y1="${y + 3}" x2="${x + w - 4}" y2="${y + 3}" stroke="#fef3c7" stroke-width="0.75" stroke-dasharray="1.6 1.2"/>
    <!-- Vertical cloth tension creases -->
    <path d="M${x + 3.5} ${y + 5} Q${x + 5} ${y + h * 0.6} ${x + 3} ${y + h - 2.5} M${x + w - 3.5} ${y + 5} Q${x + w - 5} ${y + h * 0.6} ${x + w - 3} ${y + h - 2.5}" fill="none" stroke="#78350f" stroke-width="0.6" opacity="0.35"/>
    <!-- Printed label + vertical fill gauge window -->
    <rect x="${x + 5.5}" y="${y + 6}" width="${w - 11}" height="${h - 8}" rx="1.6" fill="#ffffff" opacity="0.78" stroke="var(--au-stroke)" stroke-width="0.55"/>
    <g clip-path="url(#${clipId})">
      <rect x="${x + 5.5}" y="${fillY}" width="${w - 11}" height="${fillH + 2}" fill="${col}" opacity="${op}"/>
      <rect x="${x + 5.5}" y="${fillY}" width="${w - 11}" height="1.3" fill="#ffffff" opacity="0.5"/>
    </g>
  `;
};

const renderBin = (x, y, w, h, pct, col, op, clipId) => {
  // Injection-molded tapered storage tote with latching handles & dry-bulk fill level
  const body = `M${x + 0.5} ${y + 1.5} H${x + w - 0.5} L${x + w - 2.2} ${y + h - 1.5} Q${x + w - 2.4} ${y + h} ${x + w - 4} ${y + h} H${x + 4} Q${x + 2.4} ${y + h} ${x + 2.2} ${y + h - 1.5} Z`;
  const fillH = Math.round(((h - 5) * pct) / 100);
  const fillY = y + h - 1.5 - fillH;
  return `
    <defs><clipPath id="${clipId}"><path d="${body}"/></clipPath></defs>
    <path d="${body}" fill="url(#au-glass)" stroke="var(--au-stroke)" stroke-width="0.85" stroke-linejoin="round"/>
    <g clip-path="url(#${clipId})">
      <rect x="${x}" y="${fillY}" width="${w}" height="${fillH + 2}" fill="${col}" opacity="${Number(op) * 0.72}"/>
      <ellipse cx="${x + w / 2}" cy="${fillY}" rx="${w * 0.48}" ry="1.3" fill="#ffffff" opacity="0.48"/>
      <polygon points="${x + 4},${fillY + 1.5} ${x + 8},${fillY - 0.6} ${x + 12},${fillY + 1.5}" fill="#ffffff" opacity="0.55"/>
      <polygon points="${x + 13},${fillY + 1.5} ${x + 17.5},${fillY - 0.8} ${x + 21.5},${fillY + 1.5}" fill="#ffffff" opacity="0.5"/>
    </g>
    <!-- Snap lid & side clip latches -->
    <rect x="${x - 1}" y="${y - 2}" width="${w + 2}" height="3.6" rx="1.2" fill="var(--au-lid)" stroke="var(--au-stroke)" stroke-width="0.65"/>
    <rect x="${x - 1.2}" y="${y + 0.6}" width="2.5" height="4.2" rx="0.8" fill="var(--au-lid)" stroke="var(--au-stroke)" stroke-width="0.5"/>
    <rect x="${x + w - 1.3}" y="${y + 0.6}" width="2.5" height="4.2" rx="0.8" fill="var(--au-lid)" stroke="var(--au-stroke)" stroke-width="0.5"/>
    <!-- Volume scale ticks & plastic gloss -->
    <polygon points="${x + 3},${y + 3} ${x + 6.5},${y + 3} ${x + 5.5},${y + h - 2} ${x + 3.8},${y + h - 2}" fill="#ffffff" opacity="0.38"/>
    <line x1="${x + w - 7}" y1="${y + 6.5}" x2="${x + w - 3.5}" y2="${y + 6.5}" stroke="var(--au-stroke)" stroke-width="0.65" opacity="0.5"/>
    <line x1="${x + w - 8}" y1="${y + 10.5}" x2="${x + w - 3.8}" y2="${y + 10.5}" stroke="var(--au-stroke)" stroke-width="0.65" opacity="0.5"/>
    <line x1="${x + w - 7}" y1="${y + 14.5}" x2="${x + w - 4}" y2="${y + 14.5}" stroke="var(--au-stroke)" stroke-width="0.65" opacity="0.5"/>
  `;
};

const renderCartridge = (x, y, w, h, pct, col, op, clipId) => {
  // 3/4 isometric supply carton / ink cartridge with status gauge window & top cap
  const frontW = w - 4;
  const fillH = Math.round(((h - 8) * pct) / 100);
  const fillY = y + h - 3 - fillH;
  return `
    <defs><clipPath id="${clipId}"><rect x="${x + 4.5}" y="${y + 5}" width="${frontW - 9}" height="${h - 8}" rx="1"/></clipPath></defs>
    <!-- 3D side panel + top face -->
    <polygon points="${x + frontW},${y + 1.5} ${x + w},${y - 1.5} ${x + w},${y + h - 3} ${x + frontW},${y + h}" fill="#94a3b8" stroke="var(--au-stroke)" stroke-width="0.7" stroke-linejoin="round"/>
    <polygon points="${x},${y + 1.5} ${x + 4},${y - 1.5} ${x + w},${y - 1.5} ${x + frontW},${y + 1.5}" fill="#e2e8f0" stroke="var(--au-stroke)" stroke-width="0.7" stroke-linejoin="round"/>
    <rect x="${x}" y="${y + 1.5}" width="${frontW}" height="${h - 1.5}" rx="1.6" fill="url(#au-plastic)" stroke="var(--au-stroke)" stroke-width="0.85"/>
    <!-- Brass nozzle cap on top -->
    <rect x="${x + frontW / 2 - 2.5}" y="${y - 4.2}" width="6" height="3.2" rx="0.8" fill="url(#au-brass)" stroke="#78350f" stroke-width="0.55"/>
    <!-- Printed label + vertical gauge window -->
    <rect x="${x + 4.5}" y="${y + 5}" width="${frontW - 9}" height="${h - 8}" rx="1" fill="#0f172a" opacity="0.82" stroke="var(--au-stroke)" stroke-width="0.45"/>
    <g clip-path="url(#${clipId})">
      <rect x="${x + 4.5}" y="${fillY}" width="${frontW - 9}" height="${fillH + 1}" fill="${col}" opacity="${op}"/>
      <rect x="${x + 4.5}" y="${fillY}" width="${frontW - 9}" height="1.2" fill="#ffffff" opacity="0.55"/>
    </g>
    <rect x="${x + 6}" y="${y + 6.8}" width="2.2" height="1.4" rx="0.4" fill="#38bdf8"/>
    <rect x="${x + 9.2}" y="${y + 6.8}" width="2.2" height="1.4" rx="0.4" fill="#f472b6"/>
    <rect x="${x + 12.4}" y="${y + 6.8}" width="2.2" height="1.4" rx="0.4" fill="#facc15"/>
  `;
};

const RENDERERS = {
  jar: renderJar,
  jug: renderJug,
  box: renderFilterBox,
  bag: renderBag,
  bin: renderBin,
  cartridge: renderCartridge,
};

const drawItem = (slot, item, anim) => {
  const { x, y, w, h, kind } = slot;
  const pct = item?.pct !== null && item?.pct !== undefined ? clamp(item.pct, 8, 100) : item ? 58 : 20;
  const col = item ? fillHue(item.status) : "var(--au-track)";
  const op = item ? "0.92" : "0.28";
  const clipId = `au-c-${kind}-${x}`;
  const shadow = `<ellipse cx="${x + w / 2}" cy="${y + h + 0.6}" rx="${w * 0.44}" ry="1.3" fill="#000000" opacity="0.24"/>`;
  const isAlert = item?.status === "crit" || item?.status === "warn";
  const alertPing =
    isAlert && anim
      ? `<circle cx="${x + w - 1.5}" cy="${y + 1.5}" r="3.4" fill="none" stroke="${col}" stroke-width="1.35" class="au-ping"/>
         <circle cx="${x + w - 1.5}" cy="${y + 1.5}" r="3.4" fill="none" stroke="${col}" stroke-width="1.1" class="au-ping d2"/>`
      : "";
  const critDot =
    item?.status === "crit"
      ? `${alertPing}<circle cx="${x + w - 1.5}" cy="${y + 1.5}" r="3.2" fill="var(--au-crit)" stroke="var(--au-jar)" stroke-width="1" class="${anim ? "au-pulse" : ""}"/>`
      : item?.status === "warn"
        ? `${alertPing}<circle cx="${x + w - 1.5}" cy="${y + 1.5}" r="2.6" fill="var(--au-warn)" stroke="var(--au-jar)" stroke-width="0.9"/>`
        : "";
  const spark =
    anim && (kind === "jar" || kind === "bin")
      ? `<path d="M${x + 6} ${y + 3.5} l.6 1.5 1.5.6 -1.5.6 -.6 1.5 -.6-1.5 -1.5-.6 1.5-.6 Z" fill="#ffffff" class="au-spark"/>`
      : "";
  const body = `${RENDERERS[kind](x, y, w, h, pct, col, op, clipId)}${spark}${critDot}`;
  return anim && item?.status === "crit" ? `${shadow}<g class="au-nudge">${body}</g>` : `${shadow}${body}`;
};

export const shelfArtSvg = (model, { width = 128, height = 74, animate = true } = {}) => {
  const slots = model.items.slice(0, 6);
  const itemsSvg = ITEM_LAYOUT.map((s, i) => drawItem(s, slots[i], animate)).join("");
  const grooves = [24, 38, 52, 66, 80, 94]
    .map((gx) => `<line x1="${gx}" y1="9" x2="${gx}" y2="66" stroke="#000000" stroke-width="0.6" opacity="0.06"/>`)
    .join("");

  return `<svg class="art-svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" aria-hidden="true">
    <defs>
      <linearGradient id="au-cab-back" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="var(--au-wall-b)"/>
        <stop offset="100%" stop-color="var(--au-frame)"/>
      </linearGradient>
      <linearGradient id="au-wood-top" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#deb887"/>
        <stop offset="100%" stop-color="#b47b44"/>
      </linearGradient>
      <linearGradient id="au-wood-shelf" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#c69059"/>
        <stop offset="100%" stop-color="#7c4a21"/>
      </linearGradient>
      <linearGradient id="au-glass" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#ffffff" stop-opacity="0.94"/>
        <stop offset="100%" stop-color="#cbd5e1" stop-opacity="0.82"/>
      </linearGradient>
      <linearGradient id="au-plastic" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="var(--au-jar)"/>
        <stop offset="100%" stop-color="var(--au-wall-b)"/>
      </linearGradient>
      <linearGradient id="au-kraft" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#f3e5d0"/>
        <stop offset="100%" stop-color="#cfa97e"/>
      </linearGradient>
      <linearGradient id="au-brass" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#b45309"/>
        <stop offset="50%" stop-color="#fbbf24"/>
        <stop offset="100%" stop-color="#92400e"/>
      </linearGradient>
      <linearGradient id="au-shelf-sh" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#000000" stop-opacity="0.24"/>
        <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
      </linearGradient>
    </defs>
    <!-- Ground contact shadow beneath legs -->
    <ellipse cx="62" cy="73.5" rx="52" ry="1.8" fill="#000000" opacity="0.16"/>
    <!-- Tapered wooden legs with brass ferrules flush on floor -->
    <polygon points="15,69 22,69 20.5,74 16,74" fill="#6b3e19" stroke="#451a03" stroke-width="0.6"/>
    <rect x="16" y="72.4" width="4.5" height="1.6" fill="url(#au-brass)"/>
    <polygon points="101,69 108,69 106.5,74 102,74" fill="#6b3e19" stroke="#451a03" stroke-width="0.6"/>
    <rect x="102" y="72.4" width="4.5" height="1.6" fill="url(#au-brass)"/>
    <!-- 3D Pantry cabinet frame & grooved recessed backboard -->
    <rect x="11" y="7.5" width="102" height="61.5" rx="2" fill="url(#au-cab-back)" stroke="#78350f" stroke-width="1"/>
    ${grooves}
    <!-- 3D beveled oak top cornice -->
    <polygon points="7.5,7.5 11.5,3.5 112.5,3.5 116.5,7.5" fill="url(#au-wood-top)" stroke="#78350f" stroke-width="0.7" stroke-linejoin="round"/>
    <rect x="7.5" y="7.5" width="109" height="2.4" rx="0.8" fill="url(#au-wood-shelf)" stroke="#78350f" stroke-width="0.6"/>
    <!-- Left & right solid oak pilasters -->
    <rect x="11" y="9.9" width="3.5" height="59.1" fill="url(#au-wood-shelf)" stroke="#78350f" stroke-width="0.5"/>
    <rect x="109.5" y="9.9" width="3.5" height="59.1" fill="url(#au-wood-shelf)" stroke="#78350f" stroke-width="0.5"/>
    <!-- Recessed inner ambient shadows below top & middle shelf -->
    <rect x="14.5" y="9.9" width="95" height="5" fill="url(#au-shelf-sh)"/>
    <rect x="14.5" y="38.5" width="95" height="5" fill="url(#au-shelf-sh)"/>
    <!-- 3D middle & bottom oak shelves with subtle highlight rim -->
    <polygon points="14.5,36 16.5,34 107.5,34 109.5,36" fill="url(#au-wood-top)" opacity="0.7"/>
    <rect x="14.5" y="36" width="95" height="3" fill="url(#au-wood-shelf)" stroke="#78350f" stroke-width="0.45"/>
    <polygon points="14.5,66 16.5,64 107.5,64 109.5,66" fill="url(#au-wood-top)" opacity="0.7"/>
    <rect x="14.5" y="66" width="95" height="3.2" fill="url(#au-wood-shelf)" stroke="#78350f" stroke-width="0.45"/>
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

// Full-width larder wall behind the title: a pinned shopping list that grows and turns red with
// the restock urgency, a wall clock and a market basket waiting by the shelf.
export const larderWallSvg = (model, { animate = true } = {}) => {
  const tone = model.status === "crit" ? "var(--au-crit)" : model.status === "warn" ? "var(--au-warn)" : "var(--au-ok)";
  const lines = model.status === "crit" ? 4 : model.status === "warn" ? 3 : 2;
  const rows = Array.from({ length: lines }, (_, i) => `<path d="M403 ${60 + i * 4}h${i % 2 ? 9 : 12}" stroke="var(--au-ink)" stroke-width="1.1" stroke-linecap="round"/>`).join("");
  const tick =
    model.status === "ok"
      ? `<path d="M410 70l2 2 4-4.5" fill="none" stroke="${tone}" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>`
      : `<circle cx="414" cy="${59 + (lines - 1) * 4}" r="2.4" fill="none" stroke="${tone}" stroke-width="1"/>`;
  return `<svg class="bg" viewBox="0 0 600 82" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
    <g class="${animate && model.status === "crit" ? "au-note" : ""}">
      <path d="M399 54h22l-1 24h-20Z" fill="var(--au-paper)" stroke="var(--au-lid)" stroke-width=".5"/>
      <path d="M399 54h22v3h-22Z" fill="${tone}" opacity=".85"/>
      ${rows}${tick}
      <circle cx="410" cy="54" r="1.8" fill="${tone}"/>
    </g>
    <g transform="translate(352 66)" opacity=".85">
      <circle r="9" fill="var(--au-paper)" stroke="var(--au-lid)" stroke-width="1.4"/>
      <path d="M0 -5.5v5.5" stroke="var(--au-ink)" stroke-width="1.2" stroke-linecap="round"/>
      <path class="${animate ? "au-hand" : ""}" d="M0 0l4 2.5" stroke="var(--au-ink)" stroke-width="1" stroke-linecap="round"/>
      <circle r="1" fill="var(--au-ink)"/>
    </g>
    <path d="M436 70q4 -14 12 0" fill="none" stroke="var(--au-basket-b)" stroke-width="1.6"/>
    <path d="M444 69l4 -12" stroke="#e0b060" stroke-width="3.2" stroke-linecap="round"/>
    <circle cx="440" cy="69" r="2.8" fill="#e56b5d"/><circle cx="452" cy="69.4" r="2.6" fill="#8cc06a"/>
    <path d="M432 70h24l-3 12h-18Z" fill="var(--au-basket)" stroke="var(--au-basket-b)" stroke-width=".8"/>
    <path d="M434.5 74h19M436 78h16" stroke="var(--au-basket-b)" stroke-width=".7" opacity=".8"/>
  </svg>`;
};
