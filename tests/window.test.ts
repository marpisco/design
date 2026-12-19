import { expect, test } from "bun:test";
import { terminalWindow } from "../src/window";

test("terminalWindow has no window chrome", () => {
  const out = terminalWindow({ title: "<t>", html: "<p>x</p>" });
  expect(out).not.toMatch(/window|dots|<header|<i>/);
  expect(out).toContain("$</span> &lt;t&gt;");
});
