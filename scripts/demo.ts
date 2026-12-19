import { button, escapeHtml, field, linkButton, notice, page, prompt, table, terminalWindow } from "../src/index";

const SWATCHES: [token: string, hex: string, role: string][] = [
  ["--bg", "#0b0d0c", "page"],
  ["--surface", "#161a17", "cards, inputs, windows"],
  ["--border", "#2f3630", "borders"],
  ["--text", "#c9d1c9", "body text"],
  ["--heading", "#f0f3f0", "headings, names"],
  ["--subtle", "#9aa39a", "secondary copy"],
  ["--muted", "#6b736b", "decoration, tertiary"],
  ["--accent", "#7ee787", "links, prompt, primary"],
  ["--accent-hover", "#b6f5bd", "link hover"],
  ["--date", "#e3b341", "dates, stars"],
  ["--stack", "#8fb8ff", "technology, info"],
  ["--danger", "#ff7b72", "errors, destructive"],
];

const DEMO_STYLE = `<style>
.demo-row{display:flex;flex-wrap:wrap;gap:16px;align-items:center}
.demo-swatches{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:16px}
.demo-swatch{display:flex;flex-direction:column;gap:4px;font-size:13px}
.demo-chip{height:40px;border:1px solid var(--border)}
.demo-type p{margin:0}
.d-table + .d-table{margin-top:24px}
.demo-banner{max-width:100%;height:auto;display:block}
</style>`;

const section = (name: string, inner: string): string =>
  `${prompt({ user: "demo", host: "design", path: "~", command: name })}${inner}`;

function swatches(): string {
  const items = SWATCHES.map(
    ([token, hex, role]) =>
      `<div class="demo-swatch"><div class="demo-chip" style="background:var(${token})"></div><code>${escapeHtml(token)}</code><span>${escapeHtml(hex)}</span><span class="muted">${escapeHtml(role)}</span></div>`,
  ).join("");
  return `<div class="demo-swatches">${items}</div>`;
}

export function renderDemo(): string {
  const body = [
    `<h1>@marpisco/design</h1><p class="muted">Press Tab to see the keyboard focus ring on every control.</p>`,
    section("cat banner.svg", `<img class="demo-banner" src="../.github/banner.svg" width="1200" height="220" alt="Banner: design, shared look for marpisco sites">`),
    section("colors", swatches()),
    section(
      "type",
      `<div class="demo-type"><h1>Heading 1 (40px name)</h1><h2>Heading 2</h2><h3>Heading 3</h3><p>Body text 15px JetBrains Mono. <a href="#">A link</a>, <code>inline code</code>, <span class="muted">muted</span>, <span class="date">2026-12-19</span>.</p><p><em>Italic text</em> and <strong>bold text</strong>.</p></div>`,
    ),
    section(
      "prompt",
      `${prompt({ user: "marco", host: "auth", path: "/login", command: "sign-in" })}${prompt({ host: "ss", command: "ls" })}`,
    ),
    section(
      "terminal-window",
      terminalWindow({ title: "marco@auth: ~", html: `${prompt({ host: "auth", command: "whoami" })}<p>marco</p>` }),
    ),
    section(
      "button",
      `<div class="demo-row">${button({ label: "default" })}${button({ label: "primary", variant: "primary" })}${button({ label: "danger", variant: "danger" })}${button({ label: "ghost", variant: "ghost" })}${button({ label: "submit", type: "submit", variant: "primary" })}</div>`,
    ),
    section(
      "link-button",
      `<div class="demo-row">${linkButton({ label: "default", href: "#" })}${linkButton({ label: "primary", href: "#", variant: "primary" })}${linkButton({ label: "danger", href: "#", variant: "danger" })}${linkButton({ label: "ghost", href: "#", variant: "ghost" })}${linkButton({ label: "javascript: href becomes #", href: "javascript:alert(1)" })}</div>`,
    ),
    section(
      "field",
      `<form onsubmit="return false">${field({ label: "Plain", name: "plain" })}${field({ label: "Required", name: "required", required: true })}${field({ label: "With hint", name: "hint", hint: "We never share this." })}${field({ label: "With value", name: "value", value: "marco@example.com", type: "email" })}${field({ label: "Hostile value", name: 'host"ile', value: '"><script>alert(1)</script>' })}</form>`,
    ),
    section(
      "notice",
      `${notice({ kind: "info", html: "Info: a short neutral message." })}${notice({ kind: "success", html: "Success: it worked." })}${notice({ kind: "error", html: "Error: it failed. Try again, or check the logs." })}`,
    ),
    section(
      "table",
      `${table({ columns: ["name", "size", "created"], rows: [["<b>notes.txt</b>", "2 KB", '<span class="date">2026-12-18</span>'], ["image.png", "340 KB", '<span class="date">2026-12-19</span>']] })}${table({ columns: ["name", "size"], rows: [] })}${table({ columns: ["a", "b", "c"], rows: [["short"], ["1", "2", "3", "extra"]] })}`,
    ),
    section("card", `<div class="d-card">A card: surface background, border, 16px padding.</div>`),
  ].join("");
  return page({ title: "@marpisco/design demo", html: body, cssHref: "../dist/design.css", head: DEMO_STYLE });
}
