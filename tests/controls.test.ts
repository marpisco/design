import { describe, expect, test } from "bun:test";
import { button, field, inlineForm, linkButton } from "../src/controls";

describe("button", () => {
  test("default", () => expect(button({ label: "Go" })).toBe('<button class="d-btn" type="button">Go</button>'));
  for (const v of ["primary", "danger", "ghost", "link"] as const) {
    test(`variant ${v}`, () => expect(button({ label: "x", variant: v })).toContain(`class="d-btn d-btn--${v}"`));
  }
  test("submit", () => expect(button({ label: "x", type: "submit" })).toContain('type="submit"'));
  test("name and value escaped", () => {
    expect(button({ label: "x", name: "n", value: 'a"b' })).toContain('name="n" value="a&quot;b"');
  });
  test("label escaped", () => expect(button({ label: "<b>" })).toContain("&lt;b&gt;"));
});

describe("linkButton", () => {
  test("href escaped", () => expect(linkButton({ label: "x", href: "/x?a=1&b=2" })).toContain('href="/x?a=1&amp;b=2"'));
  test("safe schemes kept", () => {
    expect(linkButton({ label: "x", href: "https://a.b" })).toContain('href="https://a.b"');
    expect(linkButton({ label: "x", href: "mailto:a@b.c" })).toContain('href="mailto:a@b.c"');
  });
  test("unsafe schemes become #", () => {
    expect(linkButton({ label: "x", href: "javascript:alert(1)" })).toContain('href="#"');
    expect(linkButton({ label: "x", href: "data:text/html,x" })).toContain('href="#"');
    expect(linkButton({ label: "x", href: " javascript:alert(1)" })).toContain('href="#"');
  });
  test("variant and label", () => {
    const out = linkButton({ label: "<i>", href: "/", variant: "danger" });
    expect(out).toBe('<a class="d-btn d-btn--danger" href="/">&lt;i&gt;</a>');
  });
});

describe("field", () => {
  test("defaults", () => {
    expect(field({ label: "Email", name: "email" })).toBe(
      '<div class="d-field"><label class="d-label" for="f-email">Email</label><input class="d-input" id="f-email" name="email" type="text"></div>',
    );
  });
  test("required and autocomplete", () => {
    const out = field({ label: "x", name: "e", required: true, autocomplete: "webauthn" });
    expect(out).toContain(' autocomplete="webauthn"');
    expect(out).toContain(" required");
  });
  test("hint wires aria-describedby", () => {
    const out = field({ label: "x", name: "email", hint: "h" });
    expect(out).toContain('aria-describedby="f-email-hint"');
    expect(out).toContain('<p class="d-hint" id="f-email-hint">h</p>');
    expect(field({ label: "x", name: "email" })).not.toContain("aria-describedby");
  });
  test("label and value escaped", () => {
    const out = field({ label: "<b>", name: "e", value: '"><x' });
    expect(out).toContain("&lt;b&gt;");
    expect(out).toContain('value="&quot;&gt;&lt;x"');
  });
  test("hostile name keeps id/for consistent", () => {
    const out = field({ label: "x", name: 'my field"é', hint: "h" });
    expect(out).toContain('for="f-my_field__"');
    expect(out).toContain('id="f-my_field__"');
    expect(out).toContain('aria-describedby="f-my_field__-hint"');
    expect(out).toContain('name="my field&quot;é"');
  });
});

describe("link variant", () => {
  test("is a real submit-capable button", () => {
    expect(button({ label: "sign out", type: "submit", variant: "link" })).toBe('<button class="d-btn d-btn--link" type="submit">sign out</button>');
  });
  test("linkButton supports it", () => {
    expect(linkButton({ label: "x", href: "/", variant: "link" })).toBe('<a class="d-btn d-btn--link" href="/">x</a>');
  });
});

describe("inlineForm", () => {
  test("renders an inline post form", () => {
    expect(inlineForm({ action: "/logout", html: "<b>x</b>" })).toBe('<form class="d-inline-form" action="/logout" method="post"><b>x</b></form>');
  });
  test("get method and escaped action", () => {
    expect(inlineForm({ action: "/s?a=1&b=2", method: "get", html: "" })).toContain('action="/s?a=1&amp;b=2" method="get"');
  });
  test("unsafe action becomes #", () => {
    expect(inlineForm({ action: "javascript:alert(1)", html: "" })).toContain('action="#"');
  });
});
