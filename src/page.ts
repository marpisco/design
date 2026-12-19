import { escapeHtml } from "./escape";
import { DESIGN_VERSION } from "./version";

export const DEFAULT_CSS_HREF = `/_design/${DESIGN_VERSION}/design.css`;

export interface PageOptions {
  title: string;
  /** Trusted HTML, inserted raw. */
  html: string;
  description?: string;
  /** Trusted HTML for the head, inserted raw. */
  head?: string;
  cssHref?: string;
  lang?: string;
}

export function page(opts: PageOptions): string {
  const lang = escapeHtml(opts.lang ?? "en");
  const cssHref = escapeHtml(opts.cssHref ?? DEFAULT_CSS_HREF);
  const description = opts.description === undefined ? "" : `<meta name="description" content="${escapeHtml(opts.description)}">`;
  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="dark"><title>${escapeHtml(opts.title)}</title>${description}<link rel="stylesheet" href="${cssHref}">${opts.head ?? ""}</head><body><main class="d-shell">${opts.html}</main></body></html>`;
}
