import { describe, expect, test } from "bun:test";
import { existsSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { renderDemo } from "../scripts/demo";

const css = readFileSync("dist/design.css", "utf8");
const tokens = readFileSync("css/tokens.css", "utf8");
const names = ["escapeHtml", "page", "prompt", "section", "terminalWindow", "button", "linkButton", "inlineForm", "field", "notice", "table", "bannerSvg", "DESIGN_VERSION"];

describe("dist/design.css", () => {
  test("contains every token", () => {
    for (const m of tokens.matchAll(/(--[\w-]+)\s*:/g)) expect(css).toContain(m[1]!);
  });
  test("contains fonts and components", () => {
    expect(css).toContain("@font-face");
    expect(css).toContain(".d-btn");
  });
  test("no ../dist/ and no @import", () => {
    expect(css).not.toContain("../dist/");
    expect(css).not.toContain("@import");
  });
  test("every url() resolves under dist/", () => {
    const urls = [...css.matchAll(/url\(['"]?([^'")]+)['"]?\)/g)].map((m) => m[1]!);
    expect(urls.length).toBe(12);
    for (const u of urls) expect(u).not.toMatch(/googleapis|gstatic|^https?:/);
    for (const u of urls) expect(existsSync(resolve("dist", u)), u).toBe(true);
  });
});

describe("dist/index.js", () => {
  test("exports exactly the public API", async () => {
    const mod = await import("../dist/index.js");
    expect(Object.keys(mod).sort()).toEqual([...names].sort());
  });
  test("index.d.ts declares every name", () => {
    const d = readFileSync("dist/index.d.ts", "utf8");
    for (const n of names) expect(d).toContain(n);
  });
});

describe("demo", () => {
  const demo = renderDemo();
  test("is committed and in sync", () => expect(readFileSync("demo/index.html", "utf8")).toBe(demo));
  test("never contains a raw script tag", () => {
    expect(demo).not.toContain("<script");
    expect(demo).toContain("&lt;script&gt;");
  });
  test("shows every variant", () => {
    for (const c of ["d-notice--info", "d-notice--error", "d-notice--success", "d-btn--primary", "d-btn--danger", "d-btn--ghost", "d-btn--link", "d-inline-form", "d-row", "d-empty", "d-card", "d-section", "d-prompt", "d-field"]) {
      expect(demo, c).toContain(c);
    }
    expect(demo).toContain("<td data-label=");
    expect(demo).toContain("banner.svg");
  });
  test("banner file exists", () => expect(existsSync(resolve(dirname("demo"), ".github/banner.svg"))).toBe(true));
});
