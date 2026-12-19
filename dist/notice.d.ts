export interface NoticeOptions {
    kind: "info" | "error" | "success";
    /** Trusted HTML, inserted raw. */
    html: string;
}
export declare function notice(opts: NoticeOptions): string;
