export interface NoticeOptions {
  kind: "info" | "error" | "success";
  /** Trusted HTML, inserted raw. */
  html: string;
}

export function notice(opts: NoticeOptions): string {
  const role = opts.kind === "error" ? "alert" : "status";
  return `<div class="d-notice d-notice--${opts.kind}" role="${role}">${opts.html}</div>`;
}
