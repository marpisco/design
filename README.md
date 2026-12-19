<picture><source media="(max-width: 767px)" srcset=".github/banner-narrow.svg"><img src=".github/banner.svg" alt="design banner" width="100%"></picture>

# @marpisco/design

Shared terminal-style design for marpisco sites: tokens, base rules, components, a self-hosted font and small HTML helpers. Rules are in [DESIGN.md](DESIGN.md); `demo/index.html` shows every helper and state.

[![CI](https://github.com/marpisco/design/actions/workflows/ci.yml/badge.svg)](https://github.com/marpisco/design/actions/workflows/ci.yml)
[![Publish](https://github.com/marpisco/design/actions/workflows/publish.yml/badge.svg)](https://github.com/marpisco/design/actions/workflows/publish.yml)
[![License: GPL-3.0](https://img.shields.io/github/license/marpisco/design)](LICENSE)
[![Release](https://img.shields.io/github/v/release/marpisco/design)](https://github.com/marpisco/design/releases)
[![GitHub Packages](https://img.shields.io/badge/GitHub%20Packages-%40marpisco%2Fdesign-blue?logo=github)](https://github.com/marpisco/design/pkgs/npm/design)

## Install

Two ways. Both give the same files.

**Git dependency (no token):** what the marpisco sites use.

```
bun add github:marpisco/design#v0.2.5
```

**GitHub Packages:** GitHub Packages requires authentication even for public packages. Use a token with `read:packages` (for example in `GITHUB_TOKEN`).

`.npmrc` (npm, pnpm, Yarn):

```
@marpisco:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}
```

`bunfig.toml` (Bun):

```toml
[install.scopes]
"@marpisco" = { url = "https://npm.pkg.github.com", token = "$GITHUB_TOKEN" }
```

Then:

```
bun add @marpisco/design@0.2.5
```

## Restyle / make it yours

Every colour, the font and the motion are CSS custom properties on `:root` in `css/tokens.css`. The base rules and
components only read them, so changing a token restyles every page.

| Token | Default | Used for |
| --- | --- | --- |
| `--bg` | `#0b0d0c` | page background |
| `--text` | `#c9d1c9` | body text |
| `--heading` | `#f0f3f0` | headings and emphasised text |
| `--muted` | `#6b736b` | decoration and repeated secondary text (below AA contrast, never for the only copy of something) |
| `--subtle` | `#9aa39a` | secondary text, labels, hints, hover borders |
| `--accent` | `#7ee787` | links, prompts, primary buttons, focus ring |
| `--accent-hover` | `#b6f5bd` | the accent while hovered |
| `--date` | `#e3b341` | dates and stars |
| `--stack` | `#8fb8ff` | technology names and info notices |
| `--danger` | `#ff7b72` | errors and destructive buttons |
| `--surface` | `#161a17` | raised areas: inputs, notices, table rows |
| `--border` | `#2f3630` | lines and outlines |
| `--font-mono` | JetBrains Mono, then system monospace | the only font |
| `--ease-out` | `cubic-bezier(0.23, 1, 0.32, 1)` | the easing of every transition |
| `--focus-ring` | `1px dashed var(--accent)` | the keyboard focus outline |
| `--focus-offset` | `3px` | the gap between an element and its focus ring |

Keep text tokens at 4.5:1 contrast or better on `--bg` and `--surface` (see `DESIGN.md`), and keep the terminal look:
prompt lines and output, no window chrome.

Two ways to restyle.

**(a) A theme file in your app.** Load an optional `theme.css` after the design CSS and override the tokens you want.
Nothing else changes, and you keep upgrading `@marpisco/design` normally.

```css
/* theme.css, linked after design.css */
:root {
  --bg: #101418;
  --accent: #ffb86c;
  --accent-hover: #ffd9a8;
  --font-mono: 'Iosevka', ui-monospace, monospace;
}
```

With the helpers, add the file through the `head` option of `page()`:
`page({ title, html, head: '<link rel="stylesheet" href="/theme.css">' })`. On the website, import it after the
`@marpisco/design` imports. The `marpisco` Workers (`auth`, `ss`) serve an optional `public/theme.css` for this.

**(b) Fork this repository.** Change the tokens, rules or components in your fork, run `bun run build`, commit
`dist/` and `demo/` (they are committed on purpose), tag a release, and point the app's dependency at the fork. The
import name `@marpisco/design` stays the same, so no code changes.

Git dependency, in the app's `package.json`:

```diff
-"@marpisco/design": "github:marpisco/design#v0.2.5"
+"@marpisco/design": "github:YOUR-USER/design#v0.2.5"
```

GitHub Packages: change `name` in your fork's `package.json` to `@YOUR-USER/design` (GitHub Packages scopes must match
the owner), let `publish.yml` publish a release tag, then alias it in the app so imports stay the same. The `.npmrc` or
`bunfig.toml` scope also becomes `@YOUR-USER`.

```diff
-"@marpisco/design": "0.2.5"
+"@marpisco/design": "npm:@YOUR-USER/design@0.2.5"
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
button(opts: { label: string; type?: "button" | "submit"; variant?: "primary" | "danger" | "ghost" | "link"; name?: string; value?: string }): string
linkButton(opts: { label: string; href: string; variant?: "primary" | "danger" | "ghost" | "link" }): string
inlineForm(opts: { action: string; method?: "post" | "get"; html: string }): string  // inline <form class="d-inline-form">
field(opts: { label: string; name: string; type?: string; value?: string; required?: boolean; autocomplete?: string; hint?: string }): string
notice(opts: { kind: "info" | "error" | "success"; html: string }): string
table(opts: { columns: string[]; rows: string[][]; empty?: string }): string
```

Inline actions: a nav line with a POST action sits on one baseline when the action is a link-variant button inside `inlineForm`:

```ts
`<a href="/files">files</a> ${inlineForm({ action: "/logout", html: button({ label: "sign out", type: "submit", variant: "link" }) })}`
```

Put it in a `<nav>` or `<div>`, not a `<p>` (a form inside a paragraph is invalid HTML and the parser splits it out).

Field and button on one line, same height: wrap them in `<div class="d-row">` (a `field()` or a bare `.d-input`, then the button). Without a hint under the field, the button aligns with the input. `notice` leaves one line of space below its own box, so the next label never touches its accent bar.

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

## Releasing

1. `bun test && bun run typecheck`
2. bump `version` in `package.json`, then `bun run build` and `bun run build:check` (dist and demo must be committed and in sync)
3. commit, tag `vX.Y.Z`, push the commit and the tag

Pushing the tag runs `.github/workflows/publish.yml`: tests, `build:check`, a check that `package.json` matches the tag, then `npm publish` to GitHub Packages with the built-in `GITHUB_TOKEN`. It can also be run by hand (`workflow_dispatch`) with a tag input.

## Development

```
bun install
bun run typecheck
bun test
bun run build:check
bun run demo
```

See [CONTRIBUTING.md](CONTRIBUTING.md). Agents: [CLAUDE.md](CLAUDE.md).

## Security

See [SECURITY.md](SECURITY.md).

## Licence

GPL-3.0. JetBrains Mono is SIL OFL 1.1 (`dist/fonts/OFL.txt`).
