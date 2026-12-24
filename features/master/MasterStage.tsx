"use client";

import * as React from "react";
import { m, AnimatePresence } from "framer-motion";
import { recordAnswer } from "@/lib/progress";
import { ActivityCard, type ActivityResult } from "@/components/game/ActivityCard";
import { ACTIVITIES } from "@/data/activities";
import { appLabel, emptyTally, type Tally } from "./tally";

const STEP_IDS = [
  "w-sit-1",
  "w-fmt-6",
  "w-org-6",
  "e-form-6",
  "e-graf-1",
  "e-sit-2",
  "p-fund-5",
  "p-org-1",
  "p-sit-1",
];

const STEPS = STEP_IDS.map((id) => ACTIVITIES.find((a) => a.id === id)!);

interface MasterStageProps {
  onFinish: (tally: Tally, xpEarned: number) => void;
}

/** As etapas do desafio. Traz o banco de atividades, então só é baixado para quem já desbloqueou. */
export function MasterStage({ onFinish }: MasterStageProps) {
  const [index, setIndex] = React.useState(0);
  const [waiting, setWaiting] = React.useState(false);
  const [tally, setTally] = React.useState<Tally>(emptyTally);
  const [xpEarned, setXpEarned] = React.useState(0);

  function handleComplete(result: ActivityResult) {
    const activity = STEPS[index];
    setWaiting(true);
    recordAnswer({ app: activity.app, category: activity.category, correct: result.correct, timeMs: result.timeMs, points: activity.points });
    const nextTally = {
      ...tally,
      [activity.app]: {
        correct: tally[activity.app].correct + (result.correct ? 1 : 0),
        total: tally[activity.app].total + 1,
      },
    };
    const nextXp = xpEarned + (result.correct ? activity.points : 0);
    setTally(nextTally);
    setXpEarned(nextXp);

    window.setTimeout(() => {
      setWaiting(false);
      if (index + 1 >= STEPS.length) {
        onFinish(nextTally, nextXp);
      } else {
        setIndex((i) => i + 1);
      }
    }, 1600);
  }

  const current = STEPS[index];
  return (
    <div className="relative isolate min-h-screen overflow-hidden pt-24">
      <div className="mx-auto max-w-3xl px-4 md:px-6">
        <div className="mb-4 flex items-center justify-between text-xs text-muted-foreground">
          <span>
            Etapa {index + 1} de {STEPS.length} · {appLabel(current.app)}
          </span>
          <span>{xpEarned} XP conquistados</span>
        </div>
        <div className="mb-6 h-2 overflow-hidden rounded-full bg-foreground/10">
          <div
            className="h-full rounded-full bg-gradient-to-r from-amber-400 to-rose-500 transition-all"
            style={{ width: `${((index + (waiting ? 1 : 0)) / STEPS.length) * 100}%` }}
          />
        </div>
        <div className="rounded-3xl border border-white/20 bg-white/70 p-6 shadow-soft-lg backdrop-blur-md dark:border-white/10 dark:bg-white/5 md:p-8">
          <AnimatePresence mode="wait">
            <m.div key={current.id} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }}>
              <ActivityCard activity={current} onComplete={handleComplete} />
            </m.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
