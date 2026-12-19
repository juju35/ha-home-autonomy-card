// ---------------------------------------------------------------------------
// Styles (ha-* family charter: 90px illustrated header, outline buttons, tinted tiles)
// ---------------------------------------------------------------------------

export const STYLE = `
  :host {
    --au-accent: #0284c7;
    --au-ok: var(--success-color, #2e9e5b);
    --au-warn: var(--warning-color, #d97706);
    --au-crit: var(--error-color, #dc2626);
    --au-idle: var(--secondary-text-color, #9e9e9e);
    --au-tile: var(--secondary-background-color, rgba(127,127,127,.08));
    --au-track: color-mix(in srgb, var(--primary-text-color) 12%, transparent);
    --au-wall: #eef5f9;
    --au-paper: #fffdf6;
    --au-ink: #64748b;
    --au-basket: #c99a63;
    --au-basket-b: #93693e;
    --au-wall-b: #ddeaf2;
    --au-floor: #9fb8c9;
    --au-frame: #f7fafc;
    --au-jar: #ffffff;
    --au-lid: #475569;
    --au-stroke: #64748b;
    display: block;
    min-width: 0;
  }
  ha-card { overflow: hidden; container-type: inline-size; container-name: au-card; position: relative; }
  .icon { width: 18px; height: 18px; fill: currentColor; flex: none; }
  button:focus-visible, [role="button"]:focus-visible { outline: 2px solid var(--primary-color, var(--au-accent)); outline-offset: 2px; }
  @media (prefers-reduced-motion: reduce) { *, *::before, *::after { transition: none !important; animation: none !important; } }

  .ok { --c: var(--au-ok); }
  .warn { --c: var(--au-warn); }
  .crit { --c: var(--au-crit); }
  .no_data { --c: var(--au-idle); }
  .ink { color: color-mix(in srgb, var(--c) 68%, var(--primary-text-color)); }

  .hdr { position: relative; height: 90px; overflow: hidden; background: linear-gradient(180deg, var(--au-wall) 0%, var(--au-wall-b) 100%); }
  .hdr::before {
    content: ""; position: absolute; inset: 0 0 8px 38%; pointer-events: none;
    background: repeating-linear-gradient(90deg, transparent 0 18px, color-mix(in srgb, var(--au-stroke) 8%, transparent) 18px 19px),
                repeating-linear-gradient(180deg, transparent 0 18px, color-mix(in srgb, var(--au-stroke) 8%, transparent) 18px 19px);
    -webkit-mask-image: linear-gradient(90deg, transparent 0, #000 30%);
    mask-image: linear-gradient(90deg, transparent 0, #000 30%);
  }
  .hdr.night {
    --au-wall: #1a232d;
    --au-wall-b: #131a22;
    --au-floor: #2c3c4c;
    --au-frame: #202b36;
    --au-jar: #273442;
    --au-lid: #475569;
    --au-stroke: #64748b;
    --au-halo: rgba(0,0,0,.65);
    --au-paper: #2d3946;
    --au-ink: #94a3b8;
    --au-basket: #6b4f33;
    --au-basket-b: #4a3622;
  }
  .hdr .bg { position: absolute; left: 0; top: 0; width: 100%; height: 82px; }
  .au-note { transform-box: fill-box; transform-origin: 50% 0; animation: au-flutter 2s ease-in-out infinite; }
  .au-hand { animation: au-tick 4s steps(8) infinite; }
  @keyframes au-flutter { 0%, 100% { transform: rotate(-3deg); } 50% { transform: rotate(3deg); } }
  @keyframes au-tick { to { transform: rotate(360deg); } }
  .hdr .ground {
    position: absolute; left: 0; right: 0; bottom: 0; height: 8px;
    background: repeating-linear-gradient(90deg, var(--au-floor) 0 22px, color-mix(in srgb, var(--au-stroke) 22%, var(--au-floor)) 22px 23px);
    box-shadow: inset 0 1.5px 0 rgba(255,255,255,.32);
  }
  .hdr .scene { position: absolute; right: 10px; bottom: 8px; filter: drop-shadow(0 2px 3px rgba(0,0,0,.18)); }
  .hdr .scene.clickable { cursor: pointer; }
  .hdr .scene.clickable:hover { filter: drop-shadow(0 2px 4px rgba(0,0,0,.25)) brightness(1.04); }
  .hdr .art-svg { display: block; }
  .hdr .head { position: absolute; left: 14px; top: 10px; right: 144px; display: flex; align-items: flex-start; gap: 12px; min-width: 0; pointer-events: none; }
  .hdr.has-btn .scene { right: 50px; }
  .hdr.has-btn .head { right: 184px; }
  .hdr .head > .badge-icon { margin-top: 4px; pointer-events: auto; }
  .hdr .titles { flex: 1 1 auto; padding-top: 4px; }
  @container au-card (max-width: 280px) {
    .hdr .scene { opacity: .35; right: -16px; }
    .hdr .head { right: 14px; }
  }

  .badge-icon {
    width: 40px; height: 40px; border-radius: 50%; flex: none; display: grid; place-items: center;
    background: color-mix(in srgb, var(--c) 18%, var(--card-background-color, #fff));
  }
  .badge-icon.clickable { cursor: pointer; }
  .badge-icon .icon { width: 22px; height: 22px; fill: color-mix(in srgb, var(--c) 75%, var(--primary-text-color)); }
  .badge-icon ha-icon { --mdc-icon-size: 22px; color: color-mix(in srgb, var(--c) 75%, var(--primary-text-color)); }
  .titles { min-width: 0; display: flex; flex-direction: column; }
  .name {
    font-size: 16px; font-weight: 700; line-height: 20px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    text-shadow: 0 0 6px var(--au-halo, rgba(255,255,255,.75));
  }
  .sub {
    font-size: 12px; color: var(--secondary-text-color); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    text-shadow: 0 0 6px var(--au-halo, rgba(255,255,255,.75));
  }

  .pill {
    flex: none; margin-left: auto; display: inline-flex; align-items: center; gap: 6px;
    padding: 3px 9px; border-radius: 999px; font-size: 12px; font-weight: 600; line-height: 16px;
    background: color-mix(in srgb, var(--c) 15%, var(--card-background-color, #fff));
    border: 1px solid color-mix(in srgb, var(--c) 28%, transparent); white-space: nowrap;
  }
  .pill .dot { width: 7px; height: 7px; border-radius: 50%; background: var(--c); flex: none; }
  .crit .pill .dot, .au-pulse { animation: au-blink 2s ease-in-out infinite; }
  .au-ping { transform-box: fill-box; transform-origin: center; animation: au-ping 2s ease-out infinite; }
  .au-ping.d2 { animation-delay: -1s; }
  .au-nudge { transform-box: fill-box; transform-origin: bottom center; animation: au-nudge 2s ease-in-out infinite; }
  .au-wave { animation: au-wave 2s ease-in-out infinite; }
  .au-airflow { animation: au-flow 2s linear infinite; }
  .au-spark { transform-box: fill-box; transform-origin: center; animation: au-spark 2s ease-in-out infinite; }
  @keyframes au-blink { 0%, 100% { opacity: 1; } 50% { opacity: .35; } }
  @keyframes au-ping { 0% { opacity: .85; transform: scale(.8); } 80%, 100% { opacity: 0; transform: scale(2.8); } }
  @keyframes au-nudge { 0%, 60%, 100% { transform: rotate(0deg); } 70% { transform: rotate(-2.5deg); } 80% { transform: rotate(2.5deg); } 90% { transform: rotate(-1.2deg); } }
  @keyframes au-wave { 0%, 100% { transform: translate(-3px, 0px); } 50% { transform: translate(3px, -1.2px); } }
  @keyframes au-flow { 0% { opacity: 0; transform: translateX(-5px); } 30%, 70% { opacity: .85; } 100% { opacity: 0; transform: translateX(6px); } }
  @keyframes au-spark { 0%, 100% { opacity: .2; transform: scale(.45) rotate(0deg); } 50% { opacity: 1; transform: scale(1.1) rotate(45deg); } }
  .trow { display: flex; align-items: flex-start; gap: 10px; min-width: 0; }
  .trow > .name { flex: 0 1 auto; min-width: 0; }
  .trow > .pill { margin-top: -2px; }
  .pill .ink { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
  [data-wrap] .trow { display: contents; }
  [data-wrap] .trow > .pill { order: 9; align-self: flex-start; max-width: 100%; box-sizing: border-box; margin: 3px 0 0; }
  [data-dot] .pill .ink { display: none; }
  [data-dot] .pill { padding: 4px 6px; }
  @container au-card (max-width: 200px) {
    .pill .ink { display: none; }
    .pill { padding: 4px 6px; }
  }

  .rbtn {
    position: absolute; top: 8px; right: 10px; width: 34px; height: 34px; border-radius: 50%;
    border: 1px solid var(--divider-color, rgba(127,127,127,.3));
    background: color-mix(in srgb, var(--card-background-color, #fff) 72%, transparent);
    color: var(--secondary-text-color); display: grid; place-items: center; cursor: pointer; padding: 0;
  }
  .rbtn .icon { width: 17px; height: 17px; }
  .rbtn:hover { color: var(--primary-text-color); }

  .body { padding: 12px 14px 14px; display: flex; flex-direction: column; gap: 10px; }
  .grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
  @container au-card (max-width: 300px) { .grid { grid-template-columns: 1fr; } }

  .tile { padding: 10px 12px; border-radius: 10px; background: var(--au-tile); min-width: 0; display: flex; flex-direction: column; gap: 2px; }
  .tile.clickable { cursor: pointer; }
  .tile.clickable:hover { background: color-mix(in srgb, var(--au-accent) 7%, var(--au-tile)); }
  .tile.hl { box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--c) 45%, transparent); }
  .tile .lbl { font-size: 11px; font-weight: 600; color: var(--secondary-text-color); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .tile.hl .lbl { color: var(--ink, color-mix(in srgb, var(--c) 72%, var(--primary-text-color))); }
  .tile .val { font-size: 18px; font-weight: 700; line-height: 22px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .tile .note { font-size: 11px; color: var(--secondary-text-color); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

  .list-box { padding: 10px 12px; border-radius: 10px; background: var(--au-tile); display: flex; flex-direction: column; gap: 8px; }
  .sec-head { display: flex; justify-content: space-between; align-items: center; gap: 8px; font-size: 11px; font-weight: 600; color: var(--secondary-text-color); }
  .sec-head strong { color: var(--primary-text-color); }
  .res-row { display: grid; grid-template-columns: minmax(80px, 1.2fr) minmax(60px, 1.4fr) auto; align-items: center; gap: 8px; font-size: 12px; }
  .res-row.clickable { cursor: pointer; }
  .res-name { font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .res-bar { height: 7px; border-radius: 999px; background: var(--au-track); overflow: hidden; }
  .res-fill { height: 100%; border-radius: 999px; transition: width .25s ease; }
  .res-fill.ok { background: var(--au-ok); }
  .res-fill.warn { background: var(--au-warn); }
  .res-fill.crit { background: var(--au-crit); }
  .res-fill.no_data { background: var(--au-idle); }
  .res-days { font-weight: 700; font-size: 12px; text-align: right; white-space: nowrap; }

  .shop-row { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 12px; }
  .shop-item { display: inline-flex; align-items: center; gap: 8px; min-width: 0; cursor: pointer; }
  .shop-item input { accent-color: var(--au-accent); margin: 0; cursor: pointer; }
  .shop-lbl { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .shop-price { font-weight: 600; color: var(--secondary-text-color); white-space: nowrap; }

  .actions { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
  .btn {
    font: inherit; font-size: 13px; font-weight: 600; line-height: 16px; padding: 7px 14px; border-radius: 18px; cursor: pointer;
    box-sizing: border-box; display: inline-flex; align-items: center; justify-content: center; gap: 6px;
    border: 1px solid color-mix(in srgb, var(--primary-text-color, #212121) 18%, transparent);
    background: transparent; color: var(--primary-text-color); transition: background .15s ease, border-color .15s ease;
  }
  .btn .icon { width: 16px; height: 16px; }
  .btn:hover { background: color-mix(in srgb, var(--au-accent) 10%, transparent); border-color: color-mix(in srgb, var(--au-accent) 48%, transparent); }
  .btn.primary {
    flex: 1 1 140px;
    border-color: color-mix(in srgb, var(--au-accent) 62%, transparent);
    background: color-mix(in srgb, var(--au-accent) 8%, transparent);
    color: color-mix(in srgb, var(--au-accent) 65%, var(--primary-text-color));
  }
  .btn.primary:hover { background: color-mix(in srgb, var(--au-accent) 16%, transparent); border-color: var(--au-accent); }
  .btn.sm { padding: 4px 10px; font-size: 12px; }
  .btn[disabled] { opacity: .5; cursor: default; pointer-events: none; }

  .bar-msg {
    display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 10px 12px; border-radius: 10px; font-size: 12px;
    background: color-mix(in srgb, var(--au-accent) 8%, var(--au-tile));
    border: 1px solid color-mix(in srgb, var(--au-accent) 32%, transparent);
  }

  .mini-row { display: flex; align-items: center; gap: 10px; padding: 10px 12px; min-width: 0; }
  .ring-wrap { position: relative; width: 40px; height: 40px; flex: none; display: grid; place-items: center; }
  .ring-wrap.clickable { cursor: pointer; }
  .ring-svg { transform: rotate(-90deg); display: block; }
  .ring-track { fill: none; stroke: var(--au-track); stroke-width: 4; }
  .ring-val { fill: none; stroke: var(--c); stroke-width: 4; stroke-linecap: round; transition: stroke-dasharray .3s ease; }
  .ring-pct { position: absolute; font-size: 10px; font-weight: 700; }
  .mini-info { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
  .mini-top { display: flex; align-items: center; gap: 6px; min-width: 0; }
  .mini-name { font-size: 14px; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .mini-sub { font-size: 12px; color: var(--secondary-text-color); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .mini-acts { display: flex; align-items: center; gap: 6px; flex: none; }
  .mini-acts .btn.primary { flex: none; }
  .mini-acts .rbtn { position: static; width: 32px; height: 32px; flex: none; }
  .mini-extra { padding: 0 12px 10px; }

  .stack { display: grid; grid-template-rows: minmax(0, 1fr); }
  .stack > * { grid-area: 1 / 1; min-width: 0; }
  .veil { position: relative; background: color-mix(in srgb, var(--card-background-color, #fff) 55%, transparent); z-index: 2; }
  .popup { position: relative; align-self: start; z-index: 3; background: var(--card-background-color, #fff); border-radius: 12px; box-shadow: 0 8px 28px rgba(0,0,0,.18); overflow: hidden; }
`;
