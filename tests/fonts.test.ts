import { describe, expect, test } from "bun:test";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";

const css = readFileSync("css/fonts.css", "utf8");
const bundle = readFileSync("dist/design.css", "utf8");
const sources = readFileSync("dist/fonts/SOURCES.txt", "utf8");
const files = readdirSync("dist/fonts").filter((f) => f.endsWith(".woff2"));

describe("fonts", () => {
  test("six Google subset files, named after the Google build", () => {
    expect(files.length).toBe(6);
    for (const f of files) expect(f).toMatch(/^JetBrainsMono-google-normal-400-700-[a-z-]+\.woff2$/);
  });
  for (const f of files) {
    test(`${f} is a small woff2`, () => {
      const p = `dist/fonts/${f}`;
      expect(readFileSync(p).subarray(0, 4).toString("latin1")).toBe("wOF2");
      expect(statSync(p).size).toBeLessThan(200 * 1024);
    });
    test(`fonts.css mentions ${f}`, () => expect(css).toContain(f));
    test(`SOURCES.txt has a SHA-256 and gstatic URL for ${f}`, () =>
      expect(sources).toMatch(new RegExp(`${f}\\s+[0-9a-f]{64}\\s+https://fonts\\.gstatic\\.com/`)));
  }
  test("OFL.txt present", () => {
    expect(readFileSync("dist/fonts/OFL.txt", "utf8")).toContain("SIL OPEN FONT LICENSE");
  });
  test("font-display: swap on every rule, with a unicode-range", () => {
    const rules = css.match(/@font-face/g)?.length ?? 0;
    expect(rules).toBe(12);
    expect(css.match(/font-display: swap/g)?.length).toBe(rules);
    expect(css.match(/unicode-range:/g)?.length).toBe(rules);
  });
  test("SOURCES.txt names the CSS URL", () => expect(sources).toContain("fonts.googleapis.com/css2?family=JetBrains+Mono"));
  test("every url() in dist/design.css is a local file in dist/fonts, none remote", () => {
    const urls = [...bundle.matchAll(/url\(\s*['"]?([^'")]+)['"]?\s*\)/g)].map((m) => m[1]!);
    expect(urls.length).toBeGreaterThan(0);
    for (const u of urls) {
      expect(u).not.toMatch(/googleapis|gstatic|^https?:/);
      expect(u).toMatch(/^fonts\//);
      expect(existsSync(`dist/${u}`)).toBe(true);
    }
  });
});
