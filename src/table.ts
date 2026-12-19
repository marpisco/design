import { escapeHtml } from "./escape";

export interface TableOptions {
  columns: string[];
  /** Cells are trusted HTML, inserted raw. */
  rows: string[][];
  empty?: string;
}

export function table(opts: TableOptions): string {
  const head = opts.columns.map((c) => `<th scope="col">${escapeHtml(c)}</th>`).join("");
  const body =
    opts.rows.length === 0
      ? `<tr><td class="d-empty" colspan="${opts.columns.length}">${escapeHtml(opts.empty ?? "nothing here")}</td></tr>`
      : opts.rows
          .map((row) => {
            const cells = [...row];
            while (cells.length < opts.columns.length) cells.push("");
            return `<tr>${cells.map((c) => `<td>${c}</td>`).join("")}</tr>`;
          })
          .join("");
  return `<div class="d-table-wrap"><table class="d-table"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>`;
}
