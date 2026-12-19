import { expect, test } from "bun:test";
import { terminalWindow } from "../src/window";

test("terminalWindow markup", () => {
  expect(terminalWindow({ title: "<t>", html: "<p>x</p>" })).toBe(
    '<section class="d-window"><header class="d-window-bar"><span class="d-window-dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="d-window-title">&lt;t&gt;</span></header><div class="d-window-body"><p>x</p></div></section>',
  );
});
