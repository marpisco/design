import { expect, test } from "bun:test";
import { notice } from "../src/notice";

test("error uses role alert", () => {
  expect(notice({ kind: "error", html: "<b>x</b>" })).toBe('<div class="d-notice d-notice--error" role="alert"><b>x</b></div>');
});
test("info and success use role status", () => {
  expect(notice({ kind: "info", html: "x" })).toBe('<div class="d-notice d-notice--info" role="status">x</div>');
  expect(notice({ kind: "success", html: "x" })).toContain('d-notice--success" role="status"');
});
