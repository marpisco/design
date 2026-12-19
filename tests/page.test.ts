import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { DESIGN_VERSION, page } from "../src/index";

describe("DESIGN_VERSION", () => {
  test("equals package.json version", () => {
    expect(DESIGN_VERSION).toBe(JSON.parse(readFileSync("package.json", "utf8")).version);
  });
});

describe("page", () => {
  test("default document", () => {
    const out = page({ title: "t", html: "<p>x</p>" });
    expect(out.startsWith("<!doctype html>")).toBe(true);
    expect(out).toContain('<html lang="en">');
    expect(out).toContain(`href="/_design/${DESIGN_VERSION}/design.css"`);
    expect(out).toContain('<main class="d-shell"><p>x</p></main>');
  });
  test("cssHref and lang are used", () => {
    const out = page({ title: "t", html: "", cssHref: "/x.css", lang: "pt-PT" });
    expect(out).toContain('href="/x.css"');
    expect(out).toContain('lang="pt-PT"');
  });
  test("title is escaped", () => {
    const out = page({ title: "</title><script>alert(1)</script>", html: "" });
    expect(out).toContain("&lt;/title&gt;&lt;script&gt;");
    expect(out).not.toContain("<script>");
  });
  test("description is escaped and optional", () => {
    expect(page({ title: "t", html: "", description: 'a"b' })).toContain('<meta name="description" content="a&quot;b">');
    expect(page({ title: "t", html: "" })).not.toContain('name="description"');
  });
  test("html and head are raw", () => {
    const out = page({ title: "t", html: "<b>x</b>", head: "<meta name=a>" });
    expect(out).toContain("<b>x</b>");
    expect(out).toContain("<meta name=a>");
  });
  test("attributes cannot be broken out of", () => {
    const out = page({ title: "t", html: "", cssHref: '"><script>', lang: '"><x' });
    expect(out).not.toContain("<script>");
    expect(out).not.toContain("<x");
  });
});
