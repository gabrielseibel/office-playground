import type { Metadata } from "next";
import { TrilhaPage } from "@/features/trilha/TrilhaPage";
import { lessonsForApp } from "@/data/lessons";
import { LESSON_TOTALS } from "@/data/lessonTotals";

for (const app of ["word", "excel", "ppt"] as const) {
  if (lessonsForApp(app).length !== LESSON_TOTALS[app]) {
    throw new Error(`data/lessonTotals.ts está desatualizado: ${app} tem ${lessonsForApp(app).length} lições.`);
  }
}

export const metadata: Metadata = {
  title: "Trilha de Aprendizagem",
  description:
    "Um caminho passo a passo para aprender Word, Excel e PowerPoint do zero, com mini aulas e desafios em cada etapa.",
};

export default function Page() {
  return <TrilhaPage />;
}
