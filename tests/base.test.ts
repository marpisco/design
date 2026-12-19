import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";

const css = readFileSync("css/base.css", "utf8");

describe("base.css", () => {
  test("has no hex colour literal", () => expect(css).not.toMatch(/#[0-9a-f]{3,8}\b/i));
  for (const sel of ["body", "a:focus-visible", "button:focus-visible", ".prompt", ".muted", ".date"]) {
    test(`contains ${sel}`, () => expect(css).toContain(sel));
  }
  test("code, kbd, pre and samp use the design font", () => {
    const m = css.match(/code,\s*kbd,\s*pre,\s*samp\s*{([^}]*)}/);
    expect(m?.[1]).toMatch(/font-family:\s*inherit/);
  });
  test("a:hover sits inside the hover media query", () => {
    const m = css.match(/@media \(hover: hover\) and \(pointer: fine\)\s*{([\s\S]*)}\s*$/);
    expect(m?.[1]).toContain("a:hover");
  });
  test("no transition: all, no ease-in", () => {
    expect(css).not.toMatch(/transition:\s*all/);
    expect(css).not.toMatch(/ease-in(?!-out)/);
  });
});
