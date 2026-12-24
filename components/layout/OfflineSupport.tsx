"use client";

import * as React from "react";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/**
 * Registra o service worker (scripts/sw.template.js), que guarda o site para
 * uso sem internet. Espera a página carregar para não disputar a rede com ela,
 * e respeita quem ativou a economia de dados do navegador.
 */
export function OfflineSupport() {
  React.useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
    const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } };
    if (connection?.saveData) return;

    let timer: number | undefined;
    const register = () => {
      timer = window.setTimeout(() => {
        // Sem ele o site funciona igual, só não abre offline.
        navigator.serviceWorker
          .register(`${BASE}/sw.js`, { scope: `${BASE}/`, updateViaCache: "none" })
          .catch(() => undefined);
      }, 3000);
    };
    if (document.readyState === "complete") register();
    else window.addEventListener("load", register, { once: true });
    return () => {
      window.removeEventListener("load", register);
      window.clearTimeout(timer);
    };
  }, []);

  return null;
}
