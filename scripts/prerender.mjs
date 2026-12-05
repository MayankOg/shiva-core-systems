// Pre-renders every route to static HTML so content is visible without JavaScript
// and crawlers (including Meta's) see the full page. Runs after the client + SSR builds.
import { readFile, writeFile, mkdir, rm } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const ssrDir = path.join(root, "dist-ssr");

const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const { render, ROUTES, NOT_FOUND_META, SITE } = await import(pathToFileURL(path.join(ssrDir, "entry-server.js")).href);
const template = await readFile(path.join(dist, "index.html"), "utf8");

function headFor(meta, { index }) {
  const url = SITE.url + (meta.path === "/" ? "/" : meta.path);
  const lines = [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}" />`,
    `<meta name="robots" content="${index ? "index, follow" : "noindex"}" />`,
  ];
  if (index) lines.push(`<link rel="canonical" href="${url}" />`);
  lines.push(
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${esc(SITE.name)}" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${SITE.url}/og-image.png" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:locale" content="en_IN" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(meta.title)}" />`,
    `<meta name="twitter:description" content="${esc(meta.description)}" />`,
    `<meta name="twitter:image" content="${SITE.url}/og-image.png" />`,
  );
  return lines.join("\n    ");
}

function page(meta, urlPath, opts) {
  return template
    .replace("<!--app-head-->", headFor(meta, opts))
    .replace("<!--app-html-->", render(urlPath));
}

for (const r of ROUTES) {
  const html = page(r, r.path, { index: true });
  const file = r.path === "/" ? "index.html" : `${r.path.slice(1)}.html`;
  await writeFile(path.join(dist, file), html);
  console.log("prerendered", r.path, "->", file);
}
await writeFile(path.join(dist, "404.html"), page(NOT_FOUND_META, "/404", { index: false }));
console.log("prerendered 404.html");

// Keep the SSR bundle out of the deployed output (it lives in ./dist-ssr, outside ./dist).
await rm(ssrDir, { recursive: true, force: true });
