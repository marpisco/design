export type Variant = "primary" | "danger" | "ghost";
export interface ButtonOptions {
    label: string;
    type?: "button" | "submit";
    variant?: Variant;
    name?: string;
    value?: string;
}
export declare function button(opts: ButtonOptions): string;
export interface LinkButtonOptions {
    label: string;
    href: string;
    variant?: Variant;
}
export declare function linkButton(opts: LinkButtonOptions): string;
export interface FieldOptions {
    label: string;
    name: string;
    type?: string;
    value?: string;
    required?: boolean;
    autocomplete?: string;
    hint?: string;
}
export declare function field(opts: FieldOptions): string;
