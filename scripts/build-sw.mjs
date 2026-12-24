/** Roda depois do `next build`: gera out/sw.js com a lista de arquivos do site. */
import { createHash } from "node:crypto";
import { readFileSync, readdirSync, writeFileSync } from "node:fs";

const OUT = new URL("../out/", import.meta.url);
const sha256 = (data, encoding) => createHash("sha256").update(data).digest(encoding);

/** Nunca usados pelas páginas (código de navegador antigo e do roteador antigo do Next). */
const UNUSED = /chunks\/(polyfills-|framework-|pages\/|main-[0-9a-f]+\.js)|_(build|ssg)Manifest\.js$/;
/** Da fonte, só o arquivo do alfabeto latino (.p.woff2), o único que as páginas usam. */
const OTHER_ALPHABETS = /(?<!\.p)\.woff2$/;
const IGNORED = /^(sw\.js|404\.html|\.nojekyll|robots\.txt|sitemap\.xml)$/;

const files = {};
for (const entry of readdirSync(OUT, { recursive: true, withFileTypes: true })) {
  if (!entry.isFile()) continue;
  const file = `${entry.parentPath ?? entry.path}/${entry.name}`.replace(/\/+/g, "/").slice(OUT.pathname.length);
  if (UNUSED.test(file) || OTHER_ALPHABETS.test(file) || IGNORED.test(file)) continue;
  // As páginas são servidas sem extensão: word.html -> word, index.html -> "".
  const isPage = !file.includes("/") && file.endsWith(".html");
  const path = isPage ? file.replace(/(^index)?\.html$/, "") : file;
  files[path] = sha256(readFileSync(new URL(file, OUT)), "base64");
}

// Um arquivo usado por uma página e ausente da lista quebraria o uso offline.
for (const path of Object.keys(files).filter((p) => !p.includes("."))) {
  const html = readFileSync(new URL(path ? `${path}.html` : "index.html", OUT), "utf8");
  for (const [asset] of html.matchAll(/_next\/static\/[\w./%-]+\.(?:js|css|woff2)/g)) {
    if (asset.includes("polyfills-") || OTHER_ALPHABETS.test(asset)) continue;
    if (!files[decodeURI(asset)]) {
      throw new Error(`build-sw: ${asset}, usado em /${path}, ficou fora do cache offline.`);
    }
  }
}

const list = JSON.stringify(files, Object.keys(files).sort());
const version = sha256(list, "hex").slice(0, 12);
const template = readFileSync(new URL("sw.template.js", import.meta.url), "utf8");
writeFileSync(
  new URL("sw.js", OUT),
  template.replace("__VERSION__", () => version).replace("__FILES__", () => list)
);
console.log(`sw.js: versão ${version}, ${Object.keys(files).length} arquivos.`);
