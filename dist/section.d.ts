export interface SectionOptions {
    /** Shown after the `$` prompt, like `whoami`. Escaped. */
    command: string;
    /** Trusted HTML, inserted raw. */
    html: string;
    /** Optional anchor id. Escaped. */
    id?: string;
}
/** A shell-session block like marcopisco.com: a `$ command` line followed by its output. No box, no frame. */
export declare function section(opts: SectionOptions): string;
