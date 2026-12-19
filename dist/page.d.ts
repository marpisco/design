export declare const DEFAULT_CSS_HREF: string;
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
export declare function page(opts: PageOptions): string;
