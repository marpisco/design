import { resolve, sep } from "node:path";

const root = resolve(import.meta.dir, "..");
const PORT = 4173;

const server = Bun.serve({
  hostname: "127.0.0.1",
  port: PORT,
  async fetch(req) {
    let path = decodeURIComponent(new URL(req.url).pathname);
    if (path.endsWith("/")) path += "index.html";
    const file = resolve(root, `.${path}`);
    if (file !== root && !file.startsWith(root + sep)) return new Response("not found", { status: 404 });
    const f = Bun.file(file);
    if (!(await f.exists())) return new Response("not found", { status: 404 });
    return new Response(f, { headers: { "Content-Type": f.type } });
  },
});

console.log(`design demo: http://127.0.0.1:${server.port}/demo/`);
