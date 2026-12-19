export interface TerminalWindowOptions {
    title: string;
    /** Trusted HTML, inserted raw. */
    html: string;
}
/** @deprecated Use `section({ command, html })`. Renders exactly like it: the package has no window chrome. */
export declare function terminalWindow(opts: TerminalWindowOptions): string;
