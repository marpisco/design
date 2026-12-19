import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { button, field, linkButton, notice, page, prompt, section, table, terminalWindow } from "../src/index";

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
