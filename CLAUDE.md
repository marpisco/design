# CLAUDE.md

`AGENTS.md` is a symlink to this file. Edit `CLAUDE.md` only.

## Project

`@marpisco/design`: the shared terminal-style design for marpisco sites (tokens, base rules, components, self-hosted
JetBrains Mono, small HTML helpers). Dark only, no window chrome. Rules live in `DESIGN.md`; tokens in `css/tokens.css`.
Consumers: marcopisco.com (git dependency) and the Workers (GitHub Packages or git dependency).

## Commands

```bash
bun install --frozen-lockfile
bun run typecheck      # tsc --noEmit
bun test               # tests/*.test.ts
bun run build          # writes dist/, demo/ and .github/banner.svg
bun run build:check    # build, then fail if dist/ or demo/ differ from git
bun run demo           # serve demo/index.html
```

## Architecture

- `src/`: HTML helpers (all return strings; text args are escaped, `html`/`head` args are raw and trusted) and `version.ts`.
- `css/`: `fonts`, `tokens`, `base`, `components`, concatenated into `dist/design.css` by `scripts/build.ts`.
- `dist/`, `demo/` and `.github/banner.svg` are build output and are committed on purpose, so the git dependency works
  without a build step. Always run `bun run build` before committing source changes.

## Releasing

Bump `version` in `package.json`, `bun run build` and `bun run build:check`, commit, tag `vX.Y.Z`, push commit and tag.
The tag runs `.github/workflows/publish.yml` (tests, `build:check`, version-matches-tag check, `npm publish` to GitHub
Packages). Then `gh release create vX.Y.Z --generate-notes`. Consumers pin a tag; bump it there afterwards.

## Rules

- Commits: Conventional Commits, `type(scope): message`, body says what and why.
- Never commit secrets. Packages publish with the built-in `GITHUB_TOKEN` only.
- Keep the look in sync with `DESIGN.md`; a visual change needs Marco's review before it is committed.
- Bun only (`bun.lock`); no npm lockfiles.
