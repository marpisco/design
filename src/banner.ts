import { escapeHtml } from "./escape";

export interface BannerOptions {
  title: string;
  description: string;
  /** Pixel width, default 1200. */
  width?: number;
}

// Same values as css/tokens.css (a test keeps them in sync).
const COLOR = {
  bg: "#0b0d0c",
  subtle: "#9aa39a",
  heading: "#f0f3f0",
  accent: "#7ee787",
  stack: "#8fb8ff",
} as const;

const FONT = "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
const HEIGHT = 220;

/**
 * Banner as a self-contained SVG. GitHub serves README SVGs as images,
 * so web fonts cannot load: the font stack falls back to system monospace.
 */
export function bannerSvg(opts: BannerOptions): string {
  const w = opts.width ?? 1200;
  const title = escapeHtml(opts.title);
  const description = escapeHtml(opts.description);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${HEIGHT}" viewBox="0 0 ${w} ${HEIGHT}" role="img" aria-label="${title}: ${description}">
<rect width="${w}" height="${HEIGHT}" fill="${COLOR.bg}"/>
<text x="40" y="112" font-family="${FONT}" font-size="46" font-weight="700" fill="${COLOR.heading}"><tspan fill="${COLOR.accent}">$ </tspan>${title}</text>
<text x="40" y="160" font-family="${FONT}" font-size="20" fill="${COLOR.subtle}"><tspan fill="${COLOR.stack}"># </tspan>${description}</text>
</svg>
`;
}
