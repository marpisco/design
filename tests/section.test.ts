import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { section } from "../src/section";
import { terminalWindow } from "../src/window";

describe("section", () => {
  test("markup", () => {
    expect(section({ command: "whoami", html: "<p>marco</p>" })).toBe(
      '<section class="d-section"><div class="d-section-cmd"><span class="d-section-sign">$</span> whoami</div><p>marco</p></section>',
    );
  });
  test("id is optional and escaped; command is escaped", () => {
    const out = section({ command: "<b>", html: "", id: 'a"b' });
    expect(out).toContain('<section id="a&quot;b" class="d-section">');
    expect(out).toContain("&lt;b&gt;");
  });
});

describe("terminalWindow (deprecated)", () => {
  test("renders exactly like section, without chrome", () => {
    expect(terminalWindow({ title: "<t>", html: "<p>x</p>" })).toBe(section({ command: "<t>", html: "<p>x</p>" }));
  });
});

describe("no window chrome", () => {
  test("css has no window, dots or title bar", () => {
    const css = readFileSync("css/components.css", "utf8");
    expect(css).not.toMatch(/d-window|dots|border-radius:\s*(8|50%)/);
  });
  test("ghost button is visible at rest", () => {
    const css = readFileSync("css/components.css", "utf8");
    const rule = css.match(/\.d-btn--ghost\s*\{([^}]*)\}/)![1]!;
    expect(rule).toContain("var(--subtle)");
    expect(rule).not.toContain("transparent");
  });
});
