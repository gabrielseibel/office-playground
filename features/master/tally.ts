import type { AppId } from "@/types/game";

export type Tally = Record<AppId, { correct: number; total: number }>;

export function emptyTally(): Tally {
  return {
    word: { correct: 0, total: 0 },
    excel: { correct: 0, total: 0 },
    ppt: { correct: 0, total: 0 },
    geral: { correct: 0, total: 0 },
    info: { correct: 0, total: 0 },
  };
}

export function appLabel(app: AppId) {
  return app === "word"
    ? "Word"
    : app === "excel"
    ? "Excel"
    : app === "ppt"
    ? "PowerPoint"
    : app === "info"
    ? "Informática"
    : "Geral";
}
