export interface TerminalWindowOptions {
    title: string;
    /** Trusted HTML, inserted raw. */
    html: string;
}
export declare function terminalWindow(opts: TerminalWindowOptions): string;
