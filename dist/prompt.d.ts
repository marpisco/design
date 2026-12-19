export interface PromptOptions {
    user?: string;
    host: string;
    path?: string;
    command: string;
}
export declare function prompt(opts: PromptOptions): string;
