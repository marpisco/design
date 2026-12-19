import { describe, expect, test } from "bun:test";
import { existsSync, readFileSync, statSync } from "node:fs";

const files = ["JetBrainsMono-Regular.woff2", "JetBrainsMono-Bold.woff2", "JetBrainsMono-Italic.woff2"];
const css = existsSync("css/fonts.css") ? readFileSync("css/fonts.css", "utf8") : "";
const sources = existsSync("dist/fonts/SOURCES.txt") ? readFileSync("dist/fonts/SOURCES.txt", "utf8") : "";

describe("fonts", () => {
  for (const f of files) {
    test(`${f} is a small woff2`, () => {
      const p = `dist/fonts/${f}`;
      expect(existsSync(p)).toBe(true);
      expect(readFileSync(p).subarray(0, 4).toString("latin1")).toBe("wOF2");
      expect(statSync(p).size).toBeLessThan(200 * 1024);
    });
    test(`fonts.css mentions ${f}`, () => expect(css).toContain(f));
    test(`SOURCES.txt has a SHA-256 for ${f}`, () => expect(sources).toMatch(new RegExp(`${f}\\s+[0-9a-f]{64}`)));
  }
  test("OFL.txt present", () => {
    expect(readFileSync("dist/fonts/OFL.txt", "utf8")).toContain("SIL OPEN FONT LICENSE");
  });
  test("font-display: swap", () => expect(css).toContain("font-display: swap"));
  test("SOURCES.txt names the release tag", () => expect(sources).toMatch(/v\d+\.\d+/));
});
