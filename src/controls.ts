import { escapeHtml } from "./escape";

export type Variant = "primary" | "danger" | "ghost" | "link";

const SAFE_HREF = /^(\/|#|\?|\.\/|\.\.\/|https?:\/\/|mailto:)/;

function btnClass(variant?: Variant): string {
  return variant ? `d-btn d-btn--${variant}` : "d-btn";
}

export interface ButtonOptions {
  label: string;
  type?: "button" | "submit";
  variant?: Variant;
  name?: string;
  value?: string;
}

export function button(opts: ButtonOptions): string {
  const name = opts.name === undefined ? "" : ` name="${escapeHtml(opts.name)}"`;
  const value = opts.value === undefined ? "" : ` value="${escapeHtml(opts.value)}"`;
  return `<button class="${btnClass(opts.variant)}" type="${opts.type ?? "button"}"${name}${value}>${escapeHtml(opts.label)}</button>`;
}

export interface LinkButtonOptions {
  label: string;
  href: string;
  variant?: Variant;
}

export function linkButton(opts: LinkButtonOptions): string {
  const href = SAFE_HREF.test(opts.href) ? opts.href : "#";
  return `<a class="${btnClass(opts.variant)}" href="${escapeHtml(href)}">${escapeHtml(opts.label)}</a>`;
}

export interface FieldOptions {
  label: string;
  name: string;
  type?: string;
  value?: string;
  required?: boolean;
  autocomplete?: string;
  hint?: string;
}

function fieldId(name: string): string {
  return `f-${name.replace(/[^A-Za-z0-9_-]/g, "_")}`;
}

export function field(opts: FieldOptions): string {
  const id = fieldId(opts.name);
  const value = opts.value === undefined ? "" : ` value="${escapeHtml(opts.value)}"`;
  const autocomplete = opts.autocomplete === undefined ? "" : ` autocomplete="${escapeHtml(opts.autocomplete)}"`;
  const required = opts.required ? " required" : "";
  const describedBy = opts.hint === undefined ? "" : ` aria-describedby="${id}-hint"`;
  const hint = opts.hint === undefined ? "" : `<p class="d-hint" id="${id}-hint">${escapeHtml(opts.hint)}</p>`;
  return `<div class="d-field"><label class="d-label" for="${id}">${escapeHtml(opts.label)}</label><input class="d-input" id="${id}" name="${escapeHtml(opts.name)}" type="${escapeHtml(opts.type ?? "text")}"${value}${autocomplete}${required}${describedBy}>${hint}</div>`;
}

export interface InlineFormOptions {
  action: string;
  method?: "post" | "get";
  /** Trusted HTML, normally a single `button({ variant: "link", type: "submit" })`. */
  html: string;
}

/** A form that flows inline with surrounding text, so a POST action (sign out) sits in a nav line like a link. */
export function inlineForm(opts: InlineFormOptions): string {
  const action = SAFE_HREF.test(opts.action) ? opts.action : "#";
  return `<form class="d-inline-form" action="${escapeHtml(action)}" method="${opts.method ?? "post"}">${opts.html}</form>`;
}
