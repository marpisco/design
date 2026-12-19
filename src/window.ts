import { escapeHtml } from "./escape";

export interface TerminalWindowOptions {
  title: string;
  /** Trusted HTML, inserted raw. */
  html: string;
}

export function terminalWindow(opts: TerminalWindowOptions): string {
  return `<section class="d-window"><header class="d-window-bar"><span class="d-window-dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="d-window-title">${escapeHtml(opts.title)}</span></header><div class="d-window-body">${opts.html}</div></section>`;
}
