"use client";

import * as React from "react";
import { RotateCcw } from "lucide-react";
import { recordAnswer } from "@/lib/progress";
import { ActivityCard, type ActivityResult } from "@/components/game/ActivityCard";
import { QuizRunner } from "@/components/game/QuizRunner";
import { FormattingDetective } from "@/components/game/FormattingDetective";
import { CellHunt } from "@/components/game/CellHunt";
import { KeyboardBattle } from "@/components/game/KeyboardBattle";
import { SixtySeconds } from "@/components/game/SixtySeconds";
import { ExcelFillGame } from "@/components/game/ExcelFillGame";
import { LightningPresentation } from "@/components/game/LightningPresentation";
import { MemoryMatch } from "@/components/game/MemoryMatch";
import { activitiesFor, ACTIVITIES } from "@/data/activities";
import { INFO_CATEGORIES } from "@/data/activitiesInfo";
import {
  WORD_MEMORY_PAIRS,
  EXCEL_MEMORY_PAIRS,
  PPT_MEMORY_PAIRS,
  MIXED_MEMORY_PAIRS,
  INFO_MEMORY_PAIRS,
} from "@/data/memoryPairs";
import {
  DragGame,
  MemoryGame,
  QuizGame,
  ShortcutGame,
  PlanGame,
  SlideOrderGame,
} from "./GamesHub";

function SingleActivityGame({ activityId }: { activityId: string }) {
  const [round, setRound] = React.useState(0);
  const activity = ACTIVITIES.find((a) => a.id === activityId)!;
  const [done, setDone] = React.useState(false);

  function handleComplete(result: ActivityResult) {
    recordAnswer({
      app: activity.app,
      category: activity.category,
      correct: result.correct,
      timeMs: result.timeMs,
      points: activity.points,
    });
    setDone(true);
  }

  return (
    <div>
      <ActivityCard key={round} activity={activity} onComplete={handleComplete} />
      {done && (
        <button
          onClick={() => {
            setRound((r) => r + 1);
            setDone(false);
          }}
          className="mt-4 inline-flex items-center gap-1 rounded-xl border border-white/20 bg-white/60 px-3 py-2 text-xs hover:bg-white dark:border-white/10 dark:bg-white/5"
        >
          <RotateCcw className="h-3 w-3" /> tentar de novo
        </button>
      )}
    </div>
  );
}

function InfoQuiz({ category }: { category: string }) {
  return (
    <QuizRunner
      length={10}
      activities={activitiesFor("info", "todas").filter((a) => a.category === category)}
    />
  );
}

/** Conteúdo de cada jogo. As chaves são os ids definidos em Arcade.tsx. */
const GAMES: Record<string, () => React.ReactNode> = {
  "info-arquivos": () => <InfoQuiz category={INFO_CATEGORIES.arquivos} />,
  "info-utilitarios": () => <InfoQuiz category={INFO_CATEGORIES.utilitarios} />,
  "info-internet": () => <InfoQuiz category={INFO_CATEGORIES.internet} />,
  "info-seguranca": () => <InfoQuiz category={INFO_CATEGORIES.seguranca} />,
  "info-hardware": () => <InfoQuiz category={INFO_CATEGORIES.hardware} />,
  "info-email": () => <InfoQuiz category={INFO_CATEGORIES.email} />,
  "info-nuvem": () => <InfoQuiz category={INFO_CATEGORIES.nuvem} />,
  "info-formulas": () => <InfoQuiz category={INFO_CATEGORIES.planilhas} />,
  "info-abnt": () => <InfoQuiz category={INFO_CATEGORIES.abnt} />,
  "info-ia": () => <InfoQuiz category={INFO_CATEGORIES.ia} />,
  "info-marketing": () => <InfoQuiz category={INFO_CATEGORIES.marketing} />,
  "info-memoria": () => <MemoryMatch pairs={INFO_MEMORY_PAIRS} app="info" />,
  "info-desafio": () => (
    <QuizRunner
      length={15}
      activities={activitiesFor("info", "todas").filter((a) => a.type === "mcq" || a.type === "true-false")}
    />
  ),
  "detetive-formatacao": () => <FormattingDetective />,
  "organize-documento": () => <SingleActivityGame activityId="w-org-6" />,
  "palavras-em-acao": () => <QuizRunner activities={activitiesFor("word", "todas").filter((a) => a.category === "formatacao")} />,
  "situacoes-word": () => <QuizRunner activities={activitiesFor("word", "todas").filter((a) => a.category === "situacoes-reais")} />,
  "word-memory": () => <MemoryMatch pairs={WORD_MEMORY_PAIRS} app="word" />,
  "atalhos-word": () => <QuizRunner length={10} activities={activitiesFor("word", "todas").filter((a) => a.category === "atalhos")} />,
  "caca-celula": () => <CellHunt />,
  "formulas-em-acao": () => <QuizRunner activities={activitiesFor("excel", "todas").filter((a) => a.category === "formulas")} />,
  "situacoes-excel": () => <QuizRunner activities={activitiesFor("excel", "todas").filter((a) => a.category === "situacoes-reais")} />,
  "grafico-certo": () => <QuizRunner activities={activitiesFor("excel", "todas").filter((a) => a.category === "graficos")} />,
  "mercado-excel": () => <ExcelFillGame />,
  "excel-memory": () => <MemoryMatch pairs={EXCEL_MEMORY_PAIRS} app="excel" />,
  "monte-planilha": () => <PlanGame />,
  "atalhos-excel": () => <QuizRunner length={10} activities={activitiesFor("excel", "todas").filter((a) => a.category === "atalhos")} />,
  "slide-perfeito": () => <QuizRunner activities={activitiesFor("ppt", "todas").filter((a) => a.category === "design")} />,
  "monte-slide": () => <SingleActivityGame activityId="p-org-1" />,
  "monte-apresentacao": () => <SlideOrderGame />,
  "situacoes-ppt": () => <QuizRunner activities={activitiesFor("ppt", "todas").filter((a) => a.category === "apresentacoes")} />,
  "apresentacao-relampago": () => <LightningPresentation />,
  "ppt-memory": () => <MemoryMatch pairs={PPT_MEMORY_PAIRS} app="ppt" />,
  "atalhos-ppt": () => <QuizRunner length={10} activities={activitiesFor("ppt", "todas").filter((a) => a.category === "atalhos")} />,
  "qual-programa": () => <QuizRunner activities={activitiesFor("geral", "todas").filter((a) => a.category === "qual-programa")} />,
  "verdadeiro-falso": () => <QuizRunner activities={activitiesFor("geral", "todas").filter((a) => a.category === "verdadeiro-falso")} />,
  "batalha-atalhos": () => <KeyboardBattle />,
  "60-segundos": () => <SixtySeconds />,
  "memoria-informatica": () => <MemoryMatch pairs={MIXED_MEMORY_PAIRS} app="geral" />,
  "arrastar-soltar": () => <DragGame />,
  "memoria-icones": () => <MemoryGame />,
  "quiz-relampago": () => <QuizGame />,
  "caca-atalho-multipla": () => <ShortcutGame />,
};

export function ArcadeGame({ id }: { id: string }) {
  return <>{GAMES[id]?.()}</>;
}
