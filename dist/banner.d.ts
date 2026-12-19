export interface BannerOptions {
    title: string;
    description: string;
    /** Pixel width, default 1200. */
    width?: number;
}
/**
 * Terminal-window banner as a self-contained SVG. GitHub serves README SVGs as images,
 * so web fonts cannot load: the font stack falls back to system monospace.
 */
export declare function bannerSvg(opts: BannerOptions): string;
