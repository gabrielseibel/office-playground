/**
 * Roda depois do `next build`: embute o CSS no HTML da Início, a porta de
 * entrada do site, para o texto aparecer sem esperar outro download.
 * As outras páginas usam o arquivo, que nessa altura já está guardado.
 */
import { readFileSync, writeFileSync } from "node:fs";

const OUT = new URL("../out/", import.meta.url);
const PAGE = new URL("index.html", OUT);
const LINK = /<link rel="stylesheet" href="([^"]*?)(_next\/static\/css\/[^"]+)"([^>]*)\/>/g;

let count = 0;
const html = readFileSync(PAGE, "utf8").replace(LINK, (_, base, file, rest) => {
  const css = readFileSync(new URL(file, OUT), "utf8");
  if (/<\/style/i.test(css)) throw new Error(`inline-css: ${file} não pode ser embutido.`);
  count++;
  // O <link> continua, sem bloquear a pintura (media="print"): o Next procura
  // por ele e, se não achasse, aplicaria o mesmo CSS uma segunda vez.
  return `<style>${css}</style><link rel="stylesheet" href="${base}${file}" media="print"${rest}/>`;
});
if (!count) throw new Error("inline-css: nenhum CSS encontrado na Início.");
writeFileSync(PAGE, html);
console.log(`inline-css: ${count} arquivos embutidos na Início.`);
