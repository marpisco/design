# Design rules

Dark only, terminal look, one font. Source of truth for the tokens is `css/tokens.css`.

## Colors

| Token | Hex | Use |
|---|---|---|
| `--bg` | `#0b0d0c` | page background |
| `--text` | `#c9d1c9` | body text |
| `--heading` | `#f0f3f0` | headings and names |
| `--subtle` | `#9aa39a` | secondary copy |
| `--muted` | `#6b736b` | decoration and tertiary info only |
| `--accent` | `#7ee787` | links, prompt, primary actions |
| `--accent-hover` | `#b6f5bd` | hover state of accent |
| `--date` | `#e3b341` | dates and stars |
| `--stack` | `#8fb8ff` | technology names and info |
| `--danger` | `#ff7b72` | errors and destructive actions |
| `--surface` | `#161a17` | cards, tooltips, inputs, windows |
| `--border` | `#2f3630` | borders |

## Typography

JetBrains Mono only, self-hosted Google Fonts build (SIL OFL, files in `dist/fonts/`). Base 15 px / 1.7, small text 13-14 px, name 40 px bold. Weights 400 and 700 (the Google Fonts build; italic is synthesised by the browser).

## Spacing

8 px grid: 4, 8, 16, 24, 40, 56. Page width 820 px.

## Motion

- Animate transform and opacity (plus colour on hover).
- Strong ease-out (`--ease-out`), UI motion at or under 300 ms.
- Hover motion only inside `(hover: hover) and (pointer: fine)`.
- No `transition: all`, no `ease-in`, no `scale(0)`.
- Everything off under `prefers-reduced-motion`.

## Focus and contrast

Focus ring: dashed `--accent` outline with a 3 px offset (`--focus-ring`, `--focus-offset`). Never remove it.

Text meets WCAG AA (4.5:1) on `--bg` and `--surface` for every token except `--muted`. Measured ratios on `--bg`: text 12.5, heading 17.4, subtle 7.5, accent 12.7, accent-hover 15.6, date 10.0, stack 9.7, danger 7.7. On `--surface` all are at least 6.9 except `--muted` (3.6). The tokens test enforces the 4.5 floor.

`--muted` is about 3.98:1 on `--bg` and fails AA for body text. Use it only for text that repeats information shown elsewhere, decoration, and 14 px+ secondary labels that never carry the only copy of something. Changing it would alter the website, so v0.1.0 keeps it; a replacement is a candidate for v0.2.

## Voice

Short, lowercase prompt style (`$ whoami`), English, no exclamation marks. Errors say what happened and what to do next. The website keeps EN/PT (pt-PT).

## Components

- `page`: full HTML document with the shared CSS.
- `prompt`: the `user@host:path$ command` line, for headers and section titles.
- `terminalWindow`: a titled window around related content.
- `button` / `linkButton`: actions (`primary`, `danger`, `ghost`); links for navigation.
- `field`: label, input and optional hint, correctly linked.
- `notice`: info, success or error message (errors use `role="alert"`).
- `table`: tabular data with an empty state.
- `bannerSvg`: repo banner (terminal-window header) as an SVG.
- `escapeHtml`: escape text for HTML.

`href` values passed to `linkButton` are filtered, but arguments named `html` and `head` are inserted raw and must be trusted.
