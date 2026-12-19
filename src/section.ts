import { escapeHtml } from "./escape";

export interface SectionOptions {
  /** Shown after the `$` prompt, like `whoami`. Escaped. */
  command: string;
  /** Trusted HTML, inserted raw. */
  html: string;
  /** Optional anchor id. Escaped. */
  id?: string;
}

/** A shell-session block like marcopisco.com: a `$ command` line followed by its output. No box, no frame. */
export function section(opts: SectionOptions): string {
  const id = opts.id === undefined ? "" : ` id="${escapeHtml(opts.id)}"`;
  return `<section${id} class="d-section"><div class="d-section-cmd"><span class="d-section-sign">$</span> ${escapeHtml(opts.command)}</div>${opts.html}</section>`;
}
