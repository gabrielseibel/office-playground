"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";

function Reader({ onApp }: { onApp: (app: string) => void }) {
  const app = useSearchParams().get("app");

  // Só na montagem: depois disso, quem manda é a escolha do usuário na página.
  React.useEffect(() => {
    if (app) onApp(app);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return null;
}

/**
 * Lê o `?app=` da URL isolado em um Suspense próprio. No export estático,
 * useSearchParams tira do HTML tudo até o Suspense mais próximo; assim só
 * este componente vazio fica de fora, e não a página inteira.
 */
export function AppParam(props: { onApp: (app: string) => void }) {
  return (
    <React.Suspense fallback={null}>
      <Reader {...props} />
    </React.Suspense>
  );
}
