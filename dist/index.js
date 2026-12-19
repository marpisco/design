// src/escape.ts
function escapeHtml(text) {
  return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
}
// package.json
var package_default = {
  name: "@marpisco/design",
  version: "0.2.4",
  description: "Shared terminal-style design for marpisco sites: tokens, base, components, HTML helpers.",
  type: "module",
  license: "GPL-3.0-only",
  repository: {
    type: "git",
    url: "git+https://github.com/marpisco/design.git"
  },
  publishConfig: {
    registry: "https://npm.pkg.github.com"
  },
  packageManager: "bun@1.4.2",
  types: "./dist/index.d.ts",
  files: [
    "dist",
    "css",
    "README.md",
    "DESIGN.md",
    "LICENSE"
  ],
  exports: {
    ".": {
      types: "./dist/index.d.ts",
      import: "./dist/index.js"
    },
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
// src/section.ts
function section(opts) {
  const id = opts.id === undefined ? "" : ` id="${escapeHtml(opts.id)}"`;
  return `<section${id} class="d-section"><div class="d-section-cmd"><span class="d-section-sign">$</span> ${escapeHtml(opts.command)}</div>${opts.html}</section>`;
}
// src/window.ts
function terminalWindow(opts) {
  return section({ command: opts.title, html: opts.html });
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
function inlineForm(opts) {
  const action = SAFE_HREF.test(opts.action) ? opts.action : "#";
  return `<form class="d-inline-form" action="${escapeHtml(action)}" method="${opts.method ?? "post"}">${opts.html}</form>`;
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
    const cell = (c, i) => `<td data-label="${escapeHtml(opts.columns[i] ?? "")}">${c}</td>`;
    return `<tr>${cells.map(cell).join("")}</tr>`;
  }).join("");
  return `<div class="d-table-wrap"><table class="d-table"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>`;
}
// src/banner.ts
var COLOR = {
  bg: "#0b0d0c",
  subtle: "#9aa39a",
  heading: "#f0f3f0",
  accent: "#7ee787",
  stack: "#8fb8ff"
};
var FONT = "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
var HEIGHT = 150;
function bannerSvg(opts) {
  const w = opts.width ?? 1200;
  const title = escapeHtml(opts.title);
  const description = escapeHtml(opts.description);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${HEIGHT}" viewBox="0 0 ${w} ${HEIGHT}" role="img" aria-label="${title}: ${description}">
<rect width="${w}" height="${HEIGHT}" fill="${COLOR.bg}"/>
<text x="0" y="64" font-family="${FONT}" font-size="46" font-weight="700" fill="${COLOR.heading}"><tspan fill="${COLOR.accent}">$ </tspan>${title}</text>
<text x="0" y="112" font-family="${FONT}" font-size="20" fill="${COLOR.subtle}"><tspan fill="${COLOR.stack}"># </tspan>${description}</text>
</svg>
`;
}
export {
  DESIGN_VERSION,
  bannerSvg,
  button,
  escapeHtml,
  field,
  inlineForm,
  linkButton,
  notice,
  page,
  prompt,
  section,
  table,
  terminalWindow
};
