export interface TableOptions {
    columns: string[];
    /** Cells are trusted HTML, inserted raw. */
    rows: string[][];
    empty?: string;
}
export declare function table(opts: TableOptions): string;
