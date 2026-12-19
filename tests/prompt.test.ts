import { describe, expect, test } from "bun:test";
import { prompt } from "../src/prompt";

describe("prompt", () => {
  test("full form", () => {
    expect(prompt({ user: "marco", host: "auth", path: "/login", command: "sign-in" })).toBe(
      '<p class="d-prompt"><span class="d-prompt-id">marco@auth</span><span class="d-prompt-sep">:</span><span class="d-prompt-path">/login</span><span class="d-prompt-sign">$</span> <span class="d-prompt-cmd">sign-in</span></p>',
    );
  });
  test("no user means no @", () => {
    expect(prompt({ host: "auth", command: "x" })).toContain('<span class="d-prompt-id">auth</span>');
  });
  test("path defaults to ~", () => {
    expect(prompt({ host: "h", command: "x" })).toContain('<span class="d-prompt-path">~</span>');
  });
  test("everything is escaped", () => {
    const out = prompt({ user: 'u"<', host: 'h"<', path: "<p>", command: "<img onerror=x>" });
    expect(out).not.toContain("<img");
    expect(out).not.toContain('u"<');
    expect(out).not.toContain("<p>");
  });
});
