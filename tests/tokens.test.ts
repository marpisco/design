import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";

const css = readFileSync("css/tokens.css", "utf8");
const root = css.match(/:root\s*{([^}]*)}/)?.[1] ?? "";
const vars = new Map<string, string>();
for (const m of root.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) vars.set(m[1]!, m[2]!.trim());

const expected: Record<string, string> = {
  "--bg": "#0b0d0c",
  "--text": "#c9d1c9",
  "--heading": "#f0f3f0",
  "--muted": "#6b736b",
  "--subtle": "#9aa39a",
  "--accent": "#7ee787",
  "--accent-hover": "#b6f5bd",
  "--date": "#e3b341",
  "--stack": "#8fb8ff",
  "--danger": "#ff7b72",
  "--surface": "#161a17",
  "--border": "#2f3630",
  "--font-mono": "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace",
  "--ease-out": "cubic-bezier(0.23, 1, 0.32, 1)",
  "--focus-ring": "1px dashed var(--accent)",
  "--focus-offset": "3px",
};

function lum(hex: string): number {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0]! + 0.7152 * c[1]! + 0.0722 * c[2]!;
}
export function contrast(fg: string, bg: string): number {
  const [a, b] = [lum(fg), lum(bg)];
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

describe("tokens", () => {
  for (const [name, value] of Object.entries(expected)) {
    test(`${name} is ${value}`, () => expect(vars.get(name)).toBe(value));
  }
  test("color-scheme is dark", () => expect(root).toMatch(/color-scheme:\s*dark;/));
  test("has no unexpected tokens", () => expect([...vars.keys()].sort()).toEqual(Object.keys(expected).sort()));

  for (const name of ["text", "heading", "subtle", "accent", "accent-hover", "date", "stack", "danger"]) {
    for (const bg of ["bg", "surface"]) {
      test(`--${name} on --${bg} is at least 4.5:1`, () => {
        expect(contrast(vars.get(`--${name}`)!, vars.get(`--${bg}`)!)).toBeGreaterThanOrEqual(4.5);
      });
    }
  }
  test("--muted on --bg is at least 3:1 (documented AA exception)", () => {
    expect(contrast(vars.get("--muted")!, vars.get("--bg")!)).toBeGreaterThanOrEqual(3.0);
  });
});
