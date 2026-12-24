/** Espaço reservado enquanto um jogo ou simulador é baixado. */
export function PanelSkeleton() {
  return (
    <div role="status" className="h-72 animate-pulse rounded-2xl bg-foreground/5">
      <span className="sr-only">Carregando…</span>
    </div>
  );
}
