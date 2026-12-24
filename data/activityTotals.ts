import type { AppId } from "@/types/game";
import { ACTIVITIES } from "@/data/activities";

export type ActivityTotals = Record<AppId, number>;

/**
 * Quantas atividades há por programa. Use só em page.tsx (servidor) e
 * passe por prop: importar isto em um componente "use client" leva o banco
 * inteiro de perguntas para o navegador.
 */
export function activityTotals(): ActivityTotals {
  const totals: ActivityTotals = { word: 0, excel: 0, ppt: 0, geral: 0, info: 0 };
  for (const a of ACTIVITIES) totals[a.app] += 1;
  return totals;
}
