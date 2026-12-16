// Pré-renderiza os cards (skills, projetos, estudos de caso e capacidades)
// em PT direto no index.html, entre os comentários <!-- prerender:*:start/end -->.
// A fonte é a mesma do navegador (src/data.ts + src/render.ts), então o HTML
// estático e o JS nunca divergem. Rode via `npm run build`.
import { buildSync } from "esbuild";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const cacheDir = join(root, "node_modules", ".cache");
mkdirSync(cacheDir, { recursive: true });
const bundlePath = join(cacheDir, "prerender-bundle.mjs");

buildSync({
  stdin: {
    contents: 'export { skillsHtml, projectsHtml, servicesHtml, casesHtml } from "./src/render.ts";',
    resolveDir: root,
    loader: "ts"
  },
  bundle: true,
  format: "esm",
  platform: "node",
  target: "es2022",
  outfile: bundlePath,
  logLevel: "silent"
});

const render = await import(`${pathToFileURL(bundlePath).href}?v=${Date.now()}`);

const sections = {
  skills: render.skillsHtml(),
  projects: render.projectsHtml("br"),
  cases: render.casesHtml("br"),
  services: render.servicesHtml("br")
};

const indexPath = join(root, "index.html");
let html = readFileSync(indexPath, "utf8");

for (const [name, content] of Object.entries(sections)) {
  const pattern = new RegExp(
    `(<!-- prerender:${name}:start -->)[\\s\\S]*?(<!-- prerender:${name}:end -->)`
  );
  if (!pattern.test(html)) {
    throw new Error(`Marcadores prerender:${name} não encontrados em index.html`);
  }
  html = html.replace(pattern, `$1\n        ${content}\n        $2`);
}

writeFileSync(indexPath, html);
console.log("prerender: cards em PT gravados em index.html");
