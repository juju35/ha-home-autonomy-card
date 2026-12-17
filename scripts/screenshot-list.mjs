// README screenshots (PNG) and animations (GIF) rendered by scripts/screenshots.mjs into screenshots/.
import { baseConfig, critConfig, warnConfig } from "./mock-states.mjs";

const pair = (base, other = "dark") => [
  { ...base, theme: other === "dark" ? "light" : "dark" },
  { ...base, file: `${base.file}-${other}`, theme: other === "dark" ? "dark" : "light" },
];

export const shots = [
  ...pair({ file: "card", type: "home-autonomy-card", width: 460, config: critConfig }),
  ...pair({ file: "card-ok", type: "home-autonomy-card", width: 460, config: baseConfig }),
  ...pair({ file: "card-warn", type: "home-autonomy-card", width: 460, config: warnConfig }),
  ...pair({ file: "card-narrow", type: "home-autonomy-card", width: 238, config: critConfig }),
  ...pair({ file: "mini-card", type: "home-autonomy-mini-card", width: 380, config: critConfig }),
  ...pair({ file: "mini-card-zoom", type: "home-autonomy-mini-card", width: 460, config: critConfig, clicks: ["[data-zoom]"] }),
];

export const gifs = [
  ...pair({ file: "alert", type: "home-autonomy-card", width: 460, config: critConfig, scene: true }),
];
