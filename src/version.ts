import pkg from "../package.json";

/** Package version; used in the asset path so the CSS can be cached forever. */
export const DESIGN_VERSION: string = pkg.version;
