import { button, escapeHtml, field, inlineForm, linkButton, notice, page, prompt, section, table } from "../src/index";

const SWATCHES: [token: string, hex: string, role: string][] = [
  ["--bg", "#0b0d0c", "page"],
  ["--surface", "#161a17", "inputs, notices, tooltips"],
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
.d-table-wrap + .d-table-wrap{margin-top:24px}
.demo-banner{max-width:100%;height:auto;display:block}
</style>`;

const block = (command: string, html: string): string => section({ command, html });

function swatches(): string {
  const items = SWATCHES.map(
    ([token, hex, role]) =>
      `<div class="demo-swatch"><div class="demo-chip" style="background:var(${token})"></div><code>${escapeHtml(token)}</code><span>${escapeHtml(hex)}</span><span class="muted">${escapeHtml(role)}</span></div>`,
  ).join("");
  return `<div class="demo-swatches">${items}</div>`;
}

export function renderDemo(): string {
  const body = [
    `<div class="d-section-cmd"><span class="d-section-sign">$</span> whoami</div><h1>@marpisco/design</h1><p class="muted">Press Tab to see the keyboard focus ring on every control.</p>`,
    block("cat banner.svg", `<img class="demo-banner" src="../.github/banner.svg" width="1200" height="150" alt="Banner: design, shared look for marpisco sites">`),
    block("colors", swatches()),
    block(
      "type",
      `<div class="demo-type"><h1>Heading 1 (40px name)</h1><h2>Heading 2</h2><h3>Heading 3</h3><p>Body text 15px JetBrains Mono. <a href="#">A link</a>, <code>inline code</code>, <span class="muted">muted</span>, <span class="date">2026-12-19</span>.</p><p><em>Italic text</em> and <strong>bold text</strong>.</p></div>`,
    ),
    block(
      "prompt",
      `${prompt({ user: "marco", host: "auth", path: "/login", command: "sign-in" })}${prompt({ host: "ss", command: "ls" })}`,
    ),
    block("cat section.txt", `<p>section() renders a <code>$ command</code> line, then plain output. Every block on this page is one.</p>`),
    block(
      "button",
      `<div class="demo-row">${button({ label: "default" })}${button({ label: "primary", variant: "primary" })}${button({ label: "danger", variant: "danger" })}${button({ label: "ghost", variant: "ghost" })}${button({ label: "submit", type: "submit", variant: "primary" })}</div>`,
    ),
    block(
      "link-button",
      `<div class="demo-row">${linkButton({ label: "default", href: "#" })}${linkButton({ label: "primary", href: "#", variant: "primary" })}${linkButton({ label: "danger", href: "#", variant: "danger" })}${linkButton({ label: "ghost", href: "#", variant: "ghost" })}${linkButton({ label: "javascript: href becomes #", href: "javascript:alert(1)" })}</div>`,
    ),
    block(
      "nav",
      `<nav id="demo-nav"><a href="#">files</a>  <a href="#">links</a>  <a href="#">tokens</a>  ${inlineForm({ action: "/logout", html: button({ label: "sign out", type: "submit", variant: "link" }) })}</nav>`,
    ),
    block(
      "search",
      `<form class="d-row" id="demo-search" onsubmit="return false">${field({ label: "Search", name: "q" })}${button({ label: "search", type: "submit", variant: "primary" })}</form>`,
    ),
    block(
      "notice-then-field",
      `<div id="demo-notice-field">${notice({ kind: "success", html: "Token created." })}${field({ label: "Name", name: "token-name" })}</div>`,
    ),
    block(
      "field",
      `<form onsubmit="return false">${field({ label: "Plain", name: "plain" })}${field({ label: "Required", name: "required", required: true })}${field({ label: "With hint", name: "hint", hint: "We never share this." })}${field({ label: "With value", name: "value", value: "marco@example.com", type: "email" })}${field({ label: "Hostile value", name: 'host"ile', value: '"><script>alert(1)</script>' })}</form>`,
    ),
    block(
      "form-buttons",
      `<form onsubmit="return false" id="demo-form-buttons">${field({ label: "Email", name: "fb-email" })}<label class="d-check"><input type="checkbox" name="fb-admin"> admin</label>${button({ label: "create user", type: "submit", variant: "primary" })}</form>`,
    ),
    block(
      "details",
      `<details class="d-details" id="demo-details"><summary>Chrome 143 · Windows</summary>Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36 Edg/143.0.0.0</details>`,
    ),
    block(
      "notice",
      `${notice({ kind: "info", html: "Info: a short neutral message." })}${notice({ kind: "success", html: "Success: it worked." })}${notice({ kind: "error", html: "Error: it failed. Try again, or check the logs." })}`,
    ),
    block(
      "table",
      `${table({ columns: ["name", "size", "created"], rows: [["<b>notes.txt</b>", "2 KB", '<span class="date">2026-12-18</span>'], ["image.png", "340 KB", '<span class="date">2026-12-19</span>']] })}${table({ columns: ["name", "size"], rows: [] })}${table({ columns: ["a", "b", "c"], rows: [["short"], ["1", "2", "3", "extra"]] })}${table({ columns: ["hostname", "role", "address", "last seen", "notes"], rows: [["mpisco-example-host-01", "reverse proxy and certificate manager", "192.168.1.100", "2026-12-19 10:00", "a deliberately wide row to prove scrolling"]] })}`,
    ),
    block(
      "table-actions",
      `<div id="demo-actions">${table({ columns: ["name", "size", "actions"], rows: [["notes.txt", "2 KB", `${button({ label: "copy link", variant: "ghost" })} ${button({ label: "rename" })} ${button({ label: "delete", variant: "danger" })}`], ["image.png", "340 KB", `${button({ label: "copy link", variant: "ghost" })} ${button({ label: "rename" })} ${button({ label: "delete", variant: "danger" })}`]] })}</div>`,
    ),
    block("cat card.txt", `<div class="d-card">A card is spacing only: no box, no border, no window chrome.</div>`),
  ].join("");
  return page({ title: "@marpisco/design demo", html: body, cssHref: "../dist/design.css", head: DEMO_STYLE });
}
