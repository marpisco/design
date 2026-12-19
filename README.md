# @marpisco/design

Shared terminal-style design for marpisco sites: tokens, base rules, components, a self-hosted font and small HTML helpers. Rules are in [DESIGN.md](DESIGN.md); `demo/index.html` shows every helper and state.

## Install

```
bun add @marpisco/design@github:marpisco/design#v0.2.0
```

## Helpers

All return strings. Text arguments are escaped; arguments named `html` and `head` are raw (trusted).

```ts
escapeHtml(text: string): string
DESIGN_VERSION: string
page(opts: { title: string; html: string; description?: string; head?: string; cssHref?: string; lang?: string }): string
bannerSvg(opts: { title: string; description: string; width?: number }): string
prompt(opts: { user?: string; host: string; path?: string; command: string }): string
section(opts: { command: string; html: string; id?: string }): string  // `$ command` line, then output
terminalWindow(opts: { title: string; html: string }): string  // deprecated: same as section({ command: title, html })
button(opts: { label: string; type?: "button" | "submit"; variant?: "primary" | "danger" | "ghost"; name?: string; value?: string }): string
linkButton(opts: { label: string; href: string; variant?: "primary" | "danger" | "ghost" }): string
field(opts: { label: string; name: string; type?: string; value?: string; required?: boolean; autocomplete?: string; hint?: string }): string
notice(opts: { kind: "info" | "error" | "success"; html: string }): string
table(opts: { columns: string[]; rows: string[][]; empty?: string }): string
```

Look: terminal like marcopisco.com. Prompt lines and output; no window chrome (dots, title bars, frames). Classes: `d-section`, `d-section-cmd`, `d-section-sign`.

`page()` links `/_design/${DESIGN_VERSION}/design.css` by default.

## Workers

Serve the CSS and fonts as static assets. Add `"design:copy": "bun scripts/copy-design.ts"` that copies `node_modules/@marpisco/design/dist/{design.css,fonts}` to `public/_design/<DESIGN_VERSION>/` (git-ignored, so the whole `public/_design/` folder stays out of git), and run it from `build`. Ship `public/_headers` with `/_design/*` set to `Cache-Control: public, max-age=31536000, immutable`.

## Website (Vite)

```css
@import '@marpisco/design/css/fonts.css';
@import '@marpisco/design/css/tokens.css';
@import '@marpisco/design/css/base.css';
```

## Release

1. `bun test && bun run typecheck`
2. `bun run build` and `bun run build:check` (dist and demo must be committed and in sync)
3. bump `version` in `package.json`, rebuild, commit, tag `vX.Y.Z`

## Licence

GPL-3.0. JetBrains Mono is SIL OFL 1.1 (`dist/fonts/OFL.txt`).
