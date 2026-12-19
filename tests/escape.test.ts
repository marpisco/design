import { expect, test } from "bun:test";
import { escapeHtml } from "../src/escape";

test("escapes the five characters", () => {
  expect(escapeHtml('<a href="x">&\'</a>')).toBe("&lt;a href=&quot;x&quot;&gt;&amp;&#39;&lt;/a&gt;");
});
test("empty stays empty", () => expect(escapeHtml("")).toBe(""));
test("escapes already-escaped input again", () => expect(escapeHtml("&amp;")).toBe("&amp;amp;"));
