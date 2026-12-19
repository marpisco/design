import { mkdirSync } from "node:fs";
import { bannerSvg } from "../src/banner";
import { renderDemo } from "./demo";

const root = new URL("..", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");
const read = (p: string) => Bun.file(`${root}${p}`).text();
const write = (p: string, s: string) => Bun.write(`${root}${p}`, s);

async function css(): Promise<void> {
  const parts: string[] = [];
  for (const name of ["fonts", "tokens", "base", "components"]) {
    parts.push(`/* ${name} */\n${(await read(`css/${name}.css`)).replaceAll("../dist/fonts/", "fonts/").trimEnd()}\n`);
  }
  await write("dist/design.css", parts.join("\n"));
}

async function js(): Promise<void> {
  const res = await Bun.build({ entrypoints: [`${root}src/index.ts`], outdir: `${root}dist`, target: "browser", format: "esm" });
  if (!res.success) throw new Error(res.logs.join("\n"));
}

function dts(): void {
  const p = Bun.spawnSync(["bunx", "tsc", "-p", "tsconfig.build.json"], { cwd: root, stdout: "inherit", stderr: "inherit" });
  if (p.exitCode !== 0) throw new Error("tsc declaration build failed");
}

mkdirSync(`${root}demo`, { recursive: true });
mkdirSync(`${root}.github`, { recursive: true });
await css();
await js();
dts();
await write(".github/banner.svg", bannerSvg({ title: "design", description: "Shared terminal-style look for marpisco sites: tokens, components, HTML helpers." }));
await write("demo/index.html", renderDemo());
console.log("build ok");
