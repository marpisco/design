import { section } from "./section";

export interface TerminalWindowOptions {
  title: string;
  /** Trusted HTML, inserted raw. */
  html: string;
}

/** @deprecated Use `section({ command, html })`. Renders exactly like it: the package has no window chrome. */
export function terminalWindow(opts: TerminalWindowOptions): string {
  return section({ command: opts.title, html: opts.html });
}
