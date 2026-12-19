// src/escape.ts
function escapeHtml(text) {
  return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
}
// package.json
var package_default = {
  name: "@marpisco/design",
  version: "0.1.1",
  description: "Shared terminal-style design for marpisco sites: tokens, base, components, HTML helpers.",
  type: "module",
  license: "GPL-3.0-only",
  packageManager: "bun@1.4.2",
  types: "./dist/index.d.ts",
  exports: {
    ".": { types: "./dist/index.d.ts", import: "./dist/index.js" },
    "./css/*": "./css/*",
    "./dist/*": "./dist/*"
  },
  scripts: {
    test: "bun test",
    typecheck: "tsc --noEmit",
    build: "bun run scripts/build.ts",
    "build:check": "bun run build && git diff --exit-code -- dist demo",
    demo: "bun run scripts/serve.ts"
  },
  devDependencies: {
    "@types/bun": "latest",
    typescript: "^5.9.2"
  }
};

// src/version.ts
var DESIGN_VERSION = package_default.version;

// src/page.ts
var DEFAULT_CSS_HREF = `/_design/${DESIGN_VERSION}/design.css`;
function page(opts) {
  const lang = escapeHtml(opts.lang ?? "en");
  const cssHref = escapeHtml(opts.cssHref ?? DEFAULT_CSS_HREF);
  const description = opts.description === undefined ? "" : `<meta name="description" content="${escapeHtml(opts.description)}">`;
  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="dark"><title>${escapeHtml(opts.title)}</title>${description}<link rel="stylesheet" href="${cssHref}">${opts.head ?? ""}</head><body><main class="d-shell">${opts.html}</main></body></html>`;
}
// src/prompt.ts
function prompt(opts) {
  const id = opts.user === undefined ? escapeHtml(opts.host) : `${escapeHtml(opts.user)}@${escapeHtml(opts.host)}`;
  const path = escapeHtml(opts.path ?? "~");
  return `<p class="d-prompt"><span class="d-prompt-id">${id}</span><span class="d-prompt-sep">:</span><span class="d-prompt-path">${path}</span><span class="d-prompt-sign">$</span> <span class="d-prompt-cmd">${escapeHtml(opts.command)}</span></p>`;
}
// src/window.ts
function terminalWindow(opts) {
  return `<section class="d-window"><header class="d-window-bar"><span class="d-window-dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="d-window-title">${escapeHtml(opts.title)}</span></header><div class="d-window-body">${opts.html}</div></section>`;
}
// src/controls.ts
var SAFE_HREF = /^(\/|#|\?|\.\/|\.\.\/|https?:\/\/|mailto:)/;
function btnClass(variant) {
  return variant ? `d-btn d-btn--${variant}` : "d-btn";
}
function button(opts) {
  const name = opts.name === undefined ? "" : ` name="${escapeHtml(opts.name)}"`;
  const value = opts.value === undefined ? "" : ` value="${escapeHtml(opts.value)}"`;
  return `<button class="${btnClass(opts.variant)}" type="${opts.type ?? "button"}"${name}${value}>${escapeHtml(opts.label)}</button>`;
}
function linkButton(opts) {
  const href = SAFE_HREF.test(opts.href) ? opts.href : "#";
  return `<a class="${btnClass(opts.variant)}" href="${escapeHtml(href)}">${escapeHtml(opts.label)}</a>`;
}
function fieldId(name) {
  return `f-${name.replace(/[^A-Za-z0-9_-]/g, "_")}`;
}
function field(opts) {
  const id = fieldId(opts.name);
  const value = opts.value === undefined ? "" : ` value="${escapeHtml(opts.value)}"`;
  const autocomplete = opts.autocomplete === undefined ? "" : ` autocomplete="${escapeHtml(opts.autocomplete)}"`;
  const required = opts.required ? " required" : "";
  const describedBy = opts.hint === undefined ? "" : ` aria-describedby="${id}-hint"`;
  const hint = opts.hint === undefined ? "" : `<p class="d-hint" id="${id}-hint">${escapeHtml(opts.hint)}</p>`;
  return `<div class="d-field"><label class="d-label" for="${id}">${escapeHtml(opts.label)}</label><input class="d-input" id="${id}" name="${escapeHtml(opts.name)}" type="${escapeHtml(opts.type ?? "text")}"${value}${autocomplete}${required}${describedBy}>${hint}</div>`;
}
// src/notice.ts
function notice(opts) {
  const role = opts.kind === "error" ? "alert" : "status";
  return `<div class="d-notice d-notice--${opts.kind}" role="${role}">${opts.html}</div>`;
}
// src/table.ts
function table(opts) {
  const head = opts.columns.map((c) => `<th scope="col">${escapeHtml(c)}</th>`).join("");
  const body = opts.rows.length === 0 ? `<tr><td class="d-empty" colspan="${opts.columns.length}">${escapeHtml(opts.empty ?? "nothing here")}</td></tr>` : opts.rows.map((row) => {
    const cells = [...row];
    while (cells.length < opts.columns.length)
      cells.push("");
    return `<tr>${cells.map((c) => `<td>${c}</td>`).join("")}</tr>`;
  }).join("");
  return `<table class="d-table"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table>`;
}
// src/banner.ts
var COLOR = {
  bg: "#0b0d0c",
  surface: "#161a17",
  border: "#2f3630",
  muted: "#6b736b",
  subtle: "#9aa39a",
  heading: "#f0f3f0",
  accent: "#7ee787",
  stack: "#8fb8ff"
};
var FONT = "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
var HEIGHT = 220;
function bannerSvg(opts) {
  const w = opts.width ?? 1200;
  const title = escapeHtml(opts.title);
  const description = escapeHtml(opts.description);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${HEIGHT}" viewBox="0 0 ${w} ${HEIGHT}" role="img" aria-label="${title}: ${description}">
<rect width="${w}" height="${HEIGHT}" fill="${COLOR.bg}"/>
<rect x="16.5" y="16.5" width="${w - 33}" height="${HEIGHT - 33}" rx="8" fill="${COLOR.surface}" stroke="${COLOR.border}"/>
<path d="M17 52.5H${w - 17}" stroke="${COLOR.border}"/>
<circle cx="40" cy="34" r="6" fill="${COLOR.muted}"/>
<circle cx="62" cy="34" r="6" fill="${COLOR.muted}"/>
<circle cx="84" cy="34" r="6" fill="${COLOR.muted}"/>
<text x="${w / 2}" y="39" text-anchor="middle" font-family="${FONT}" font-size="14" fill="${COLOR.subtle}">marpisco/${title}</text>
<text x="40" y="112" font-family="${FONT}" font-size="46" font-weight="700" fill="${COLOR.heading}"><tspan fill="${COLOR.accent}">$ </tspan>${title}</text>
<text x="40" y="160" font-family="${FONT}" font-size="20" fill="${COLOR.subtle}"><tspan fill="${COLOR.stack}"># </tspan>${description}</text>
</svg>
`;
}
export {
  DESIGN_VERSION,
  bannerSvg,
  button,
  escapeHtml,
  field,
  linkButton,
  notice,
  page,
  prompt,
  table,
  terminalWindow
};
