import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";

const design = readFileSync("DESIGN.md", "utf8");
const readme = readFileSync("README.md", "utf8");
const tokens = readFileSync("css/tokens.css", "utf8");

describe("DESIGN.md", () => {
  for (const h of ["Colors", "Typography", "Spacing", "Motion", "Focus and contrast", "Voice", "Components"]) {
    test(`has a ${h} heading`, () => expect(design).toMatch(new RegExp(`^#{1,3} ${h}\\s*$`, "m")));
  }
  test("Colors section lists every token hex", () => {
    const colors = design.split(/^## Colors/m)[1]!.split(/^## /m)[0]!;
    for (const m of tokens.matchAll(/#[0-9a-f]{6}\b/gi)) expect(colors.toLowerCase()).toContain(m[0].toLowerCase());
  });
});

describe("terminal rule", () => {
  test("DESIGN.md forbids window chrome", () => expect(design).toContain("never window chrome (dots, title bars, frames)"));
  test("README marks terminalWindow deprecated", () => expect(readme).toMatch(/terminalWindow[^\n]*deprecated|deprecated[^\n]*terminalWindow/i));
});

describe("README.md", () => {
  test("mentions install string, design:copy, public/_design/ and GPL-3.0", () => {
    for (const s of ["github:marpisco/design#v0.2.0", "design:copy", "public/_design/", "GPL-3.0"]) expect(readme).toContain(s);
  });
});
