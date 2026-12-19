import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { bannerSvg } from "../src/banner";

const tokens = readFileSync("css/tokens.css", "utf8");
const tokenHex = new Set([...tokens.matchAll(/#[0-9a-f]{6}\b/gi)].map((m) => m[0].toLowerCase()));

/** Tiny well-formedness check: balanced tags, no stray `<` or `&` in text/attributes. */
function assertWellFormed(xml: string): void {
  const stack: string[] = [];
  const re = /<(\/?)([A-Za-z][\w:-]*)((?:\s+[\w:-]+="[^"<]*")*)\s*(\/?)>/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(xml))) {
    const between = xml.slice(last, m.index);
    expect(between).not.toMatch(/[<]/);
    expect(between.replace(/&(amp|lt|gt|quot|#39);/g, "")).not.toContain("&");
    if (m[1]) expect(stack.pop()).toBe(m[2]);
    else if (!m[4]) stack.push(m[2]!);
    last = re.lastIndex;
  }
  expect(stack).toEqual([]);
  expect(xml.slice(last).trim()).toBe("");
}

describe("bannerSvg", () => {
  test("default width is 1200", () => {
    const svg = bannerSvg({ title: "design", description: "d" });
    expect(svg).toContain('width="1200"');
    expect(svg).toContain('viewBox="0 0 1200 ');
  });
  test("custom width", () => expect(bannerSvg({ title: "t", description: "d", width: 800 })).toContain('width="800"'));
  test("title and description are XML-escaped", () => {
    const svg = bannerSvg({ title: `<a & "b">`, description: "x'<y>" });
    expect(svg).toContain("&lt;a &amp; &quot;b&quot;&gt;");
    expect(svg).toContain("x&#39;&lt;y&gt;");
    expect(svg).not.toContain("<y>");
  });
  test("is well-formed XML", () => {
    assertWellFormed(bannerSvg({ title: "<&>", description: `"'` }));
  });
  test("only uses token colours", () => {
    const svg = bannerSvg({ title: "t", description: "d" });
    const used = [...svg.matchAll(/#[0-9a-f]{6}\b/gi)].map((m) => m[0].toLowerCase());
    expect(used.length).toBeGreaterThan(0);
    for (const c of used) expect(tokenHex.has(c)).toBe(true);
  });
  test("has no window chrome: no dots, bar or border", () => {
    const svg = bannerSvg({ title: "t", description: "d" });
    expect(svg).not.toContain("<circle");
    expect(svg).not.toContain("stroke");
    expect(svg).not.toContain("<path");
    expect(svg).not.toContain("rx=");
    expect(svg).toContain("$ </tspan>t");
    expect(svg).toContain("# </tspan>d");
  });
  test("text starts at x=0 with nothing drawn left of it", () => {
    const svg = bannerSvg({ title: "t", description: "d" });
    const xs = [...svg.matchAll(/<text[^>]*\sx="([\d.]+)"/g)].map((m) => Number(m[1]));
    expect(xs.length).toBe(2);
    for (const x of xs) expect(x).toBe(0);
    expect(svg).not.toMatch(/<(circle|path|line)/);
  });
  test("is self-contained and small", () => {
    const svg = bannerSvg({ title: "t", description: "d" });
    expect(svg.replace("http://www.w3.org/2000/svg", "")).not.toContain("http");
    expect(svg.length).toBeLessThan(60 * 1024);
    expect(svg).toContain("ui-monospace");
  });
});
