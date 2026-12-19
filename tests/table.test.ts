import { describe, expect, test } from "bun:test";
import { table } from "../src/table";

const count = (s: string, re: RegExp) => (s.match(re) ?? []).length;

describe("table", () => {
  test("header escaped, cells raw", () => {
    const out = table({ columns: ["<x>", "b"], rows: [["<b>a</b>", "b"]] });
    expect(out).toContain('<th scope="col">&lt;x&gt;</th>');
    expect(out).toContain('<td data-label="&lt;x&gt;"><b>a</b></td>');
  });
  test("wrapped in a scroll container, table classes kept", () => {
    const out = table({ columns: ["a"], rows: [["1"]] });
    expect(out.startsWith('<div class="d-table-wrap"><table class="d-table">')).toBe(true);
    expect(out.endsWith("</table></div>")).toBe(true);
  });
  test("short row padded", () => {
    expect(count(table({ columns: ["a", "b", "c"], rows: [["a"]] }), /<td data-label/g)).toBe(3);
  });
  test("long row keeps extra cells", () => {
    expect(count(table({ columns: ["a", "b", "c"], rows: [["1", "2", "3", "4"]] }), /<td data-label/g)).toBe(4);
  });
  test("zero rows shows the empty cell", () => {
    const out = table({ columns: ["a", "b"], rows: [] });
    expect(count(out, /<td/g)).toBe(1);
    expect(out).toContain('<td class="d-empty" colspan="2">nothing here</td>');
  });
  test("custom empty is escaped", () => {
    expect(table({ columns: ["a"], rows: [], empty: "<none>" })).toContain("&lt;none&gt;");
  });
  test("every cell carries its escaped column label", () => {
    const out = table({ columns: ["a", 'b"c'], rows: [["1", "2"]] });
    expect(out).toContain('<td data-label="a">1</td><td data-label="b&quot;c">2</td>');
  });
  test("extra cells get an empty label", () => {
    expect(table({ columns: ["a"], rows: [["1", "2"]] })).toContain('<td data-label="">2</td>');
  });
});
