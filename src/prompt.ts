import { escapeHtml } from "./escape";

export interface PromptOptions {
  user?: string;
  host: string;
  path?: string;
  command: string;
}

export function prompt(opts: PromptOptions): string {
  const id = opts.user === undefined ? escapeHtml(opts.host) : `${escapeHtml(opts.user)}@${escapeHtml(opts.host)}`;
  const path = escapeHtml(opts.path ?? "~");
  return `<p class="d-prompt"><span class="d-prompt-id">${id}</span><span class="d-prompt-sep">:</span><span class="d-prompt-path">${path}</span><span class="d-prompt-sign">$</span> <span class="d-prompt-cmd">${escapeHtml(opts.command)}</span></p>`;
}
