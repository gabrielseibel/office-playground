/*
 * Service worker: deixa o site funcionar sem internet.
 * scripts/build-sw.mjs gera out/sw.js a partir deste arquivo, com a versão e a
 * lista de arquivos do build.
 *
 * - Páginas: sempre da rede; a cópia guardada só entra se a rede falhar,
 *   demorar demais ou devolver erro. Assim, publicar continua valendo na hora.
 * - Arquivos com hash no nome (_next/static): da cópia guardada, pois nunca mudam.
 * - Uma versão nova só assume quando todas as abas da antiga fecham, para
 *   ninguém ficar com metade de cada versão.
 *
 * Para desligar de vez: não apague o sw.js. Publique no lugar dele um que chame
 * skipWaiting() no install e, no activate, apague os caches e se desregistre.
 */
const VERSION = "__VERSION__";
/** Caminho relativo ao site -> hash SHA-256 do conteúdo. */
const FILES = __FILES__;

const PREFIX = "office-playground-";
const CACHE = PREFIX + VERSION;
const SCOPE = self.registration.scope;
const MATCH = { ignoreSearch: true, ignoreVary: true };
const NETWORK_TIMEOUT_MS = 4000;
const PARALLEL = 4;

const isHashed = (path) => path.startsWith("_next/static/");

async function store(cache, path) {
  const url = SCOPE + path;
  // Pode já ter vindo de uma instalação interrompida ou da versão anterior.
  if (await cache.match(url, MATCH)) return;
  if (isHashed(path)) {
    const kept = await caches.match(url, MATCH);
    if (kept) return cache.put(url, kept);
  }
  // O hash recusa cópias antigas da CDN logo após uma publicação. Nesse caso a
  // instalação falha inteira e o navegador tenta de novo na próxima visita.
  const response = await fetch(url, {
    integrity: "sha256-" + FILES[path],
    cache: isHashed(path) ? "default" : "reload",
  });
  if (!response.ok) throw new Error(`${response.status} em ${url}`);
  await cache.put(url, response);
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      const queue = Object.keys(FILES);
      const worker = async () => {
        while (queue.length) await store(cache, queue.shift());
      };
      await Promise.all(Array.from({ length: PARALLEL }, worker));
    })()
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      for (const name of await caches.keys()) {
        if (name.startsWith(PREFIX) && name !== CACHE) await caches.delete(name);
      }
      await self.clients.claim();
    })()
  );
});

async function cacheFirst(request, path) {
  const cache = await caches.open(CACHE);
  return (await cache.match(SCOPE + path, MATCH)) ?? fetch(request);
}

async function networkFirst(request, path) {
  const cache = await caches.open(CACHE);
  const kept = await cache.match(SCOPE + path, MATCH);
  if (!kept) return fetch(request);

  const network = fetch(request).then(
    // status 0 é um redirecionamento, que o próprio navegador segue.
    (response) => (response.ok || response.status === 0 ? response : kept),
    () => kept
  );
  const timeout = new Promise((resolve) => setTimeout(resolve, NETWORK_TIMEOUT_MS, kept));
  return Promise.race([network, timeout]);
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  const path = decodeURI(url.origin + url.pathname).slice(SCOPE.length);
  if (!url.href.startsWith(SCOPE) || !Object.hasOwn(FILES, path)) return;
  event.respondWith(isHashed(path) ? cacheFirst(request, path) : networkFirst(request, path));
});
