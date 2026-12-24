/**
 * Total de lições por programa. Fica separado de lessons.ts porque as
 * conquistas usam só estes números e são carregadas em todas as páginas.
 * O build falha (app/trilha/page.tsx) se eles não baterem com lessons.ts.
 */
export const LESSON_TOTALS = { word: 10, excel: 12, ppt: 10 };
