"use client";

import { useEffect } from "react";

/**
 * Baixa um pedaço de código depois que a página terminou de carregar e o
 * navegador está ocioso. Quem abre já encontra pronto, mesmo se a rede cair.
 * `load` precisa ser uma referência estável (definida fora do componente).
 */
export function useIdlePreload(load: () => Promise<unknown>) {
  useEffect(() => {
    let timer: number | undefined;
    // Se falhar, o clique tenta de novo.
    const run = () => {
      timer = window.setTimeout(() => load().catch(() => undefined), 1000);
    };
    if (document.readyState === "complete") run();
    else window.addEventListener("load", run, { once: true });
    return () => {
      window.removeEventListener("load", run);
      window.clearTimeout(timer);
    };
  }, [load]);
}
