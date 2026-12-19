import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { button, field, inlineForm, linkButton, notice, page, prompt, section, table, terminalWindow } from "../src/index";

const css = readFileSync("css/components.css", "utf8");
const variants = [undefined, "primary", "danger", "ghost"] as const;

const html = [
  page({ title: "t", html: "" }),
  prompt({ user: "u", host: "h", command: "c" }),
  prompt({ host: "h", command: "c" }),
  terminalWindow({ title: "t", html: "" }),
  section({ command: "c", html: "" }),
  ...variants.map((variant) => button({ label: "x", variant })),
  ...variants.map((variant) => linkButton({ label: "x", href: "/", variant })),
  field({ label: "l", name: "n", type: "email", value: "v", required: true, autocomplete: "a", hint: "h" }),
  field({ label: "l", name: "n" }),
  inlineForm({ action: "/", html: "" }),
  '<div class="d-row"></div>',
  ...(["info", "error", "success"] as const).map((kind) => notice({ kind, html: "x" })),
  table({ columns: ["a"], rows: [["b"]] }),
  table({ columns: ["a"], rows: [] }),
].join("\n");

const used = new Set<string>();
for (const m of html.matchAll(/class="([^"]+)"/g)) for (const c of m[1]!.split(/\s+/)) if (c.startsWith("d-")) used.add(c);

describe("components.css", () => {
  test("covers every class the helpers emit", () => {
    expect(used.size).toBeGreaterThan(20);
    for (const c of used) expect(css, `.${c}`).toContain(`.${c}`);
  });
  test("has .d-card", () => expect(css).toContain(".d-card"));
  test("card is plain: no border or background", () => {
    const rule = css.match(/\.d-card\s*\{([^}]*)\}/)![1]!;
    expect(rule).not.toMatch(/border|background/);
  });
  test("notice leaves one line of space below its own box", () => {
    const rule = css.match(/\.d-notice\s*\{([^}]*)\}/)![1]!;
    expect(rule).toMatch(/margin(-block|-bottom)?:[^;]*1\.5em|margin(-block|-bottom)?:[^;]*1lh/);
    expect(css).toMatch(/\.d-notice:last-child\s*\{[^}]*margin-bottom:\s*0/);
  });
  test("link button looks like a text link", () => {
    const rule = css.match(/\.d-btn--link\s*\{([^}]*)\}/)![1]!;
    expect(rule).toMatch(/padding:\s*0/);
    expect(rule).toMatch(/border:\s*0|border:\s*none/);
    expect(rule).toMatch(/background:\s*none|background:\s*transparent/);
    expect(rule).toContain("var(--subtle)");
    expect(rule).toContain("underline");
    expect(rule).toMatch(/font:\s*inherit/);
    expect(css).toMatch(/\.d-btn--link:hover[^{]*\{[^}]*var\(--accent\)/);
  });
  test("inline form has no margin and is inline", () => {
    const rule = css.match(/\.d-inline-form\s*\{([^}]*)\}/)![1]!;
    expect(rule).toMatch(/display:\s*inline\b/);
    expect(rule).toMatch(/margin:\s*0/);
  });
  test("row puts field and button on one line, same height", () => {
    const rule = css.match(/\.d-row\s*\{([^}]*)\}/)![1]!;
    expect(rule).toContain("display: flex");
    expect(rule).toMatch(/align-items:\s*end/);
    expect(rule).toContain("gap: 8px");
  });
  test("a button after a field, checkbox or textarea gets one line above it, but not inside a row or as a link", () => {
    const rule = css.match(/:is\(([^)]*)\)\s*\+\s*\.d-btn:not\(\.d-btn--link\)\s*\{([^}]*)\}/)!;
    expect(rule).not.toBeNull();
    for (const s of [".d-field", ".d-input", ".d-check", "textarea"]) expect(rule[1]).toContain(s);
    expect(rule[2]).toMatch(/margin-top:\s*1em/);
    const row = css.match(/\.d-row\s*>\s*\.d-btn:not\(\.d-btn--link\)\s*\{([^}]*)\}/)!;
    expect(row[1]).toMatch(/margin-top:\s*0/);
    expect(css.indexOf(".d-row > .d-btn:not")).toBeGreaterThan(css.indexOf("+ .d-btn:not"));
  });
  test("checkbox field is one line with its label and spaced like other fields", () => {
    const rule = css.match(/\.d-check\s*\{([^}]*)\}/)![1]!;
    expect(rule).toContain("display: flex");
    expect(rule).toContain("gap: 8px");
    expect(css).toMatch(/\.d-field \+ \.d-check[^{]*\{[^}]*margin-top:\s*16px/);
  });
  test("details: subtle summary with a marker, wrapping text in --text, focus ring", () => {
    const base = css.match(/\.d-details\s*\{([^}]*)\}/)![1]!;
    expect(base).toContain("var(--text)");
    expect(base).toContain("overflow-wrap: anywhere");
    const summary = css.match(/\.d-details > summary\s*\{([^}]*)\}/)![1]!;
    expect(summary).toContain("var(--subtle)");
    expect(summary).toContain("cursor: pointer");
    expect(css).toContain('content: "▸ "');
    expect(css).toMatch(/\.d-details\[open\] > summary::before\s*\{[^}]*"▾ "/);
    expect(css).toMatch(/\.d-details > summary:focus-visible\s*\{[^}]*var\(--focus-ring\)/);
  });
  test("tables stack into labelled rows at 600px and below", () => {
    const m = css.match(/@media \(max-width: 600px\)\s*\{([\s\S]*?)\n\}/)!;
    expect(m).not.toBeNull();
    expect(m[1]).toContain("attr(data-label)");
    expect(m[1]).toMatch(/\.d-table td[^{]*\{[^}]*display:\s*block/);
    expect(m[1]).toContain("var(--subtle)");
  });
  test("respects reduced motion", () => expect(css).toContain("prefers-reduced-motion"));
  test("no transition: all, no ease-in, no hex", () => {
    expect(css).not.toMatch(/transition:\s*all/);
    expect(css).not.toMatch(/ease-in(?!-out)/);
    expect(css).not.toMatch(/#[0-9a-f]{3,8}\b/i);
  });
  test("animates only allowed properties", () => {
    const allowed = new Set(["color", "background-color", "border-color", "opacity", "transform", "none"]);
    for (const m of css.matchAll(/transition:\s*([^;]+);/g)) {
      for (const part of m[1]!.split(",")) {
        expect(allowed.has(part.trim().split(/\s+/)[0]!), part).toBe(true);
      }
    }
    expect(css).not.toContain("animation");
  });
});
