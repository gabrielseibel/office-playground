"use client";

import * as React from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { m, AnimatePresence } from "framer-motion";
import { ChevronLeft, Gamepad2, Dices } from "lucide-react";
import { cn } from "@/lib/utils";
import { AppParam } from "@/components/common/AppParam";
import { PanelSkeleton } from "@/components/common/PanelSkeleton";
import { useIdlePreload } from "@/lib/preload";
import { XPPill } from "@/components/game/XPBar";
import type { AppId, Difficulty } from "@/types/game";

// Os jogos e o banco de perguntas são o grosso do peso desta página: ficam em
// um arquivo à parte, baixado depois que a lista já está na tela.
const loadGames = () => import("./ArcadeGames");
// Usado pelos jogos de ordenar, que o carregam por conta própria (ActivityCard).
const loadOrderList = () => import("@/components/game/OrderList");
const ArcadeGame = dynamic(() => loadGames().then((m) => m.ArcadeGame), { loading: PanelSkeleton });

type AppFilter = AppId | "all";
type DifficultyFilter = Difficulty | "todas";

interface GameDef {
  id: string;
  app: AppFilter;
  difficulty: Difficulty;
  title: string;
  description: string;
  emoji: string;
  color: string;
}

function infoQuiz(
  id: string,
  difficulty: Difficulty,
  title: string,
  description: string,
  emoji: string
): GameDef {
  return {
    id: `info-${id}`,
    app: "info",
    difficulty,
    title,
    description,
    emoji,
    color: "from-teal-500 to-cyan-700",
  };
}

const INFO_GAMES: GameDef[] = [
  infoQuiz("arquivos", "facil", "Sistema e Arquivos", "Pastas, extensões, área de transferência e Painel de Controle.", "📁"),
  infoQuiz("utilitarios", "facil", "Utilitários", "Antivírus, leitor de PDF, compactador, reprodutor e navegador: para que serve cada um.", "🧰"),
  infoQuiz("internet", "facil", "Internet e Navegadores", "Domínio, https, download, upload, roteador e como pesquisar direito.", "🌐"),
  infoQuiz("seguranca", "medio", "Segurança Digital", "Senhas, phishing, malware, backup e boas práticas na internet.", "🛡️"),
  infoQuiz("hardware", "medio", "Hardware e Periféricos", "Entrada e saída, RAM, processador, drivers, licenças e BIOS.", "🖥️"),
  infoQuiz("email", "medio", "E-mail e Agenda", "Arquivar x excluir, grupos, marcadores, filtros, assinatura e eventos.", "📧"),
  infoQuiz("nuvem", "medio", "Nuvem e Google", "Drive, compartilhamento, Docs, Forms e trabalho colaborativo.", "☁️"),
  infoQuiz("formulas", "medio", "Revisão de Fórmulas", "SOMA, MÉDIA, MAIOR, SE, CONT.SE, SOMASE e alça de preenchimento.", "🧮"),
  infoQuiz("abnt", "medio", "Word no Padrão ABNT", "Fonte, margens, espaçamento, recuo, alinhamento e numeração.", "📐"),
  infoQuiz("ia", "facil", "IA no Escritório", "Prompt, ética, plágio e como usar a IA sem cair em armadilhas.", "🤖"),
  infoQuiz("marketing", "medio", "Marketing e Mídias Sociais", "Funil, persona, KPI, CPC, CPM, lead, landing page e inbound.", "📣"),
  {
    id: "info-memoria",
    app: "info",
    difficulty: "facil",
    title: "Memória do Escritório",
    description: "Combine cada ferramenta com a sua função: antivírus, roteador, backup e mais.",
    emoji: "🧠",
    color: "from-teal-500 to-cyan-700",
  },
  {
    id: "info-desafio",
    app: "info",
    difficulty: "dificil",
    title: "Desafio da Informática",
    description: "15 perguntas sorteadas de todo o conteúdo de Informática Básica e Essencial.",
    emoji: "🏁",
    color: "from-teal-500 to-cyan-700",
  },
];

const GAMES: GameDef[] = [
  // WORD
  {
    id: "detetive-formatacao",
    app: "word",
    difficulty: "dificil",
    title: "Detetive da Formatação",
    description: "Um documento bagunçado esconde 5 erros de formatação. Clique em todos!",
    emoji: "🔎",
    color: "from-blue-500 to-indigo-700",
  },
  {
    id: "organize-documento",
    app: "word",
    difficulty: "medio",
    title: "Organize o Documento",
    description: "Arraste as partes de um trabalho escolar até a ordem correta.",
    emoji: "📄",
    color: "from-blue-500 to-indigo-700",
  },
  {
    id: "palavras-em-acao",
    app: "word",
    difficulty: "facil",
    title: "Palavras em Ação",
    description: "Formatação de textos: negrito, itálico, alinhamento e muito mais.",
    emoji: "⚡",
    color: "from-blue-500 to-indigo-700",
  },
  {
    id: "situacoes-word",
    app: "word",
    difficulty: "medio",
    title: "Situações do Word",
    description: "Currículo, convite, carta formal — quando usar cada formatação.",
    emoji: "🗂️",
    color: "from-blue-500 to-indigo-700",
  },
  {
    id: "word-memory",
    app: "word",
    difficulty: "facil",
    title: "Word Memory",
    description: "Encontre os pares: NEGRITO ↔ Ctrl+N, SALVAR ↔ Ctrl+B e mais.",
    emoji: "🧠",
    color: "from-blue-500 to-indigo-700",
  },
  {
    id: "atalhos-word",
    app: "word",
    difficulty: "medio",
    title: "Atalhos do Word",
    description: "Salvar, abrir, negrito, centralizar… os atalhos do Word no Microsoft 365.",
    emoji: "⌨️",
    color: "from-blue-500 to-indigo-700",
  },

  // EXCEL
  {
    id: "caca-celula",
    app: "excel",
    difficulty: "facil",
    title: "Caça à Célula",
    description: "Encontre a célula certa numa grade que cresce a cada rodada.",
    emoji: "🎯",
    color: "from-emerald-500 to-green-700",
  },
  {
    id: "formulas-em-acao",
    app: "excel",
    difficulty: "medio",
    title: "Fórmulas em Ação",
    description: "SOMA, MÉDIA, MÁXIMO, MÍNIMO e CONT.NÚM na prática.",
    emoji: "🧮",
    color: "from-emerald-500 to-green-700",
  },
  {
    id: "situacoes-excel",
    app: "excel",
    difficulty: "medio",
    title: "Situações do Excel",
    description: "Mesada, lojinha, estoque — matemática do dia a dia com o Excel.",
    emoji: "🏪",
    color: "from-emerald-500 to-green-700",
  },
  {
    id: "grafico-certo",
    app: "excel",
    difficulty: "facil",
    title: "Gráfico Certo",
    description: "Pizza, barras ou linhas? Escolha o gráfico ideal para cada situação.",
    emoji: "📈",
    color: "from-emerald-500 to-green-700",
  },
  {
    id: "mercado-excel",
    app: "excel",
    difficulty: "medio",
    title: "Mercado do Excel",
    description: "Calcule o total, o troco e a quantidade de uma compra de verdade.",
    emoji: "🛒",
    color: "from-emerald-500 to-green-700",
  },
  {
    id: "excel-memory",
    app: "excel",
    difficulty: "facil",
    title: "Excel Memory",
    description: "Combine células, fórmulas e conceitos do Excel em pares.",
    emoji: "🧠",
    color: "from-emerald-500 to-green-700",
  },
  {
    id: "monte-planilha",
    app: "excel",
    difficulty: "medio",
    title: "Monte a Planilha",
    description: "Faça as vendas crescerem mês a mês e descubra o total geral.",
    emoji: "📊",
    color: "from-emerald-500 to-green-700",
  },
  {
    id: "atalhos-excel",
    app: "excel",
    difficulty: "medio",
    title: "Atalhos do Excel",
    description: "Guias com Alt, ocultar linhas e colunas, salvar e mais — no Microsoft 365.",
    emoji: "⌨️",
    color: "from-emerald-500 to-green-700",
  },

  // POWERPOINT
  {
    id: "slide-perfeito",
    app: "ppt",
    difficulty: "facil",
    title: "Slide Perfeito",
    description: "Design, contraste, hierarquia — o que faz um slide funcionar.",
    emoji: "✨",
    color: "from-orange-500 to-red-600",
  },
  {
    id: "monte-slide",
    app: "ppt",
    difficulty: "medio",
    title: "Monte o Slide",
    description: "Organize título, texto, imagem, ícone e rodapé na ordem certa.",
    emoji: "🧩",
    color: "from-orange-500 to-red-600",
  },
  {
    id: "monte-apresentacao",
    app: "ppt",
    difficulty: "medio",
    title: "Monte a Apresentação",
    description: "Coloque os blocos de uma apresentação na ordem narrativa ideal.",
    emoji: "🪄",
    color: "from-orange-500 to-red-600",
  },
  {
    id: "situacoes-ppt",
    app: "ppt",
    difficulty: "medio",
    title: "Situações do PowerPoint",
    description: "Seminário, projeto, portfólio — qual apresentação combina com cada um.",
    emoji: "🎤",
    color: "from-orange-500 to-red-600",
  },
  {
    id: "apresentacao-relampago",
    app: "ppt",
    difficulty: "dificil",
    title: "Apresentação Relâmpago",
    description: "60 segundos para montar uma mini apresentação e receber sua avaliação.",
    emoji: "⚡",
    color: "from-orange-500 to-red-600",
  },
  {
    id: "ppt-memory",
    app: "ppt",
    difficulty: "facil",
    title: "PowerPoint Memory",
    description: "Slide, transição, animação, layout, tema — encontre os pares.",
    emoji: "🧠",
    color: "from-orange-500 to-red-600",
  },
  {
    id: "atalhos-ppt",
    app: "ppt",
    difficulty: "medio",
    title: "Atalhos do PowerPoint",
    description: "Novo slide, F5, Page Down, hiperlink… os atalhos do PowerPoint no Microsoft 365.",
    emoji: "⌨️",
    color: "from-orange-500 to-red-600",
  },

  // INFORMÁTICA BÁSICA E ESSENCIAL
  ...INFO_GAMES,

  // GERAL
  {
    id: "qual-programa",
    app: "geral",
    difficulty: "facil",
    title: "Qual Programa?",
    description: "Uma tarefa aparece — escolha Word, Excel ou PowerPoint.",
    emoji: "🤔",
    color: "from-purple-500 to-pink-600",
  },
  {
    id: "verdadeiro-falso",
    app: "geral",
    difficulty: "facil",
    title: "Verdadeiro ou Falso",
    description: "Afirmações rápidas sobre Word, Excel e PowerPoint.",
    emoji: "✅",
    color: "from-purple-500 to-pink-600",
  },
  {
    id: "batalha-atalhos",
    app: "geral",
    difficulty: "medio",
    title: "Batalha dos Atalhos",
    description: "Pressione a combinação correta no teclado antes que o tempo acabe.",
    emoji: "⌨️",
    color: "from-purple-500 to-pink-600",
  },
  {
    id: "60-segundos",
    app: "geral",
    difficulty: "dificil",
    title: "Desafio dos 60 Segundos",
    description: "Responda o máximo possível em 1 minuto. Combos dão pontos extras.",
    emoji: "⏱️",
    color: "from-purple-500 to-pink-600",
  },
  {
    id: "memoria-informatica",
    app: "geral",
    difficulty: "medio",
    title: "Memória da Informática",
    description: "Ícones, atalhos e conceitos de Word, Excel e PowerPoint misturados.",
    emoji: "🧠",
    color: "from-purple-500 to-pink-600",
  },
  {
    id: "arrastar-soltar",
    app: "geral",
    difficulty: "facil",
    title: "Arrastar e Soltar",
    description: "Leve cada ferramenta até o aplicativo certo.",
    emoji: "🎯",
    color: "from-purple-500 to-pink-600",
  },
  {
    id: "memoria-icones",
    app: "geral",
    difficulty: "facil",
    title: "Memória de Ícones",
    description: "O clássico jogo da memória com os ícones do Office.",
    emoji: "🃏",
    color: "from-purple-500 to-pink-600",
  },
  {
    id: "quiz-relampago",
    app: "geral",
    difficulty: "medio",
    title: "Quiz Relâmpago",
    description: "10 perguntas rápidas para testar tudo que você aprendeu.",
    emoji: "⚡",
    color: "from-purple-500 to-pink-600",
  },
  {
    id: "caca-atalho-multipla",
    app: "geral",
    difficulty: "facil",
    title: "Caça ao Atalho",
    description: "Combine cada atalho de teclado com sua função.",
    emoji: "🔗",
    color: "from-purple-500 to-pink-600",
  },
];

const APP_TABS: { id: AppFilter; label: string; emoji: string }[] = [
  { id: "all", label: "Todos", emoji: "🎮" },
  { id: "word", label: "Word", emoji: "📝" },
  { id: "excel", label: "Excel", emoji: "📊" },
  { id: "ppt", label: "PowerPoint", emoji: "🎨" },
  { id: "info", label: "Informática", emoji: "💻" },
  { id: "geral", label: "Geral", emoji: "🌐" },
];

const DIFFICULTY_TABS: { id: DifficultyFilter; label: string }[] = [
  { id: "todas", label: "Todas" },
  { id: "facil", label: "🟢 Fácil" },
  { id: "medio", label: "🟡 Médio" },
  { id: "dificil", label: "🔴 Difícil" },
];

function isAppFilter(value: string): value is AppFilter {
  return value === "word" || value === "excel" || value === "ppt" || value === "geral" || value === "info";
}

export function Arcade() {
  useIdlePreload(loadGames);
  useIdlePreload(loadOrderList);
  const [appFilter, setAppFilter] = React.useState<AppFilter>("all");
  const [difficultyFilter, setDifficultyFilter] = React.useState<DifficultyFilter>("todas");
  const [active, setActive] = React.useState<string | null>(null);

  const filtered = GAMES.filter(
    (g) =>
      (appFilter === "all" || g.app === appFilter) &&
      (difficultyFilter === "todas" || g.difficulty === difficultyFilter)
  );

  const activeGame = GAMES.find((g) => g.id === active);

  function playRandom() {
    const source = filtered.length > 0 ? filtered : GAMES;
    const pick = source[Math.floor(Math.random() * source.length)];
    setActive(pick.id);
  }

  return (
    <div className="relative isolate min-h-screen overflow-hidden pt-24">
      <AppParam onApp={(app) => isAppFilter(app) && setAppFilter(app)} />
      <div className="absolute inset-0 -z-20 bg-gradient-to-br from-indigo-50/60 via-background to-pink-50/40 dark:from-indigo-950/30 dark:via-background dark:to-pink-950/10" />
      <div className="absolute inset-0 -z-10 bg-grid opacity-40" />
      <div className="pointer-events-none absolute -top-32 left-1/3 h-[400px] w-[400px] rounded-full bg-pink-400/20 blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="animate-rise text-center">
          <div className="flex items-center justify-center gap-3">
            <Link
              href="/#aplicativos"
              className="-mx-1.5 inline-flex min-h-8 items-center gap-1 rounded-md px-1.5 text-sm text-muted-foreground transition hover:text-foreground"
            >
              <ChevronLeft className="h-4 w-4" /> voltar
            </Link>
            <XPPill />
          </div>
          <span className="mt-2 inline-flex items-center gap-2 rounded-full bg-purple-600/10 px-3 py-1 text-xs font-medium text-purple-700 dark:bg-purple-400/15 dark:text-purple-300">
            <Gamepad2 className="h-3 w-3" />
            🎮 Arcade
          </span>
          <h1 className="mt-4 text-3xl font-bold tracking-tight md:text-5xl">
            Escolha um desafio e{" "}
            <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 bg-clip-text text-transparent">
              mostre o que você sabe
            </span>
            !
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-muted-foreground md:text-lg">
            {GAMES.length} minigames de Word, Excel, PowerPoint, Informática e Geral. Rápidos, divertidos e prontos para a sala de aula.
          </p>
        </div>

        {!active && (
          <>
            <div className="mt-8 flex justify-center">
              <button
                onClick={playRandom}
                className="group inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 px-8 py-4 text-lg font-bold text-white shadow-xl shadow-purple-500/30 transition hover:scale-105"
              >
                <Dices className="h-6 w-6 transition group-hover:rotate-12" /> 🎲 JOGAR AGORA
              </button>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
              {APP_TABS.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setAppFilter(tab.id)}
                  className={cn(
                    "rounded-full border px-4 py-2 text-sm font-semibold transition",
                    appFilter === tab.id
                      ? "border-purple-500 bg-purple-500/15 text-purple-700 dark:text-purple-300"
                      : "border-white/20 bg-white/50 text-foreground/70 hover:bg-white/80 dark:border-white/10 dark:bg-white/5"
                  )}
                >
                  {tab.emoji} {tab.label}
                </button>
              ))}
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
              {DIFFICULTY_TABS.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setDifficultyFilter(tab.id)}
                  className={cn(
                    "rounded-full border px-3 py-1.5 text-xs font-semibold transition",
                    difficultyFilter === tab.id
                      ? "border-foreground/40 bg-foreground/10"
                      : "border-white/20 bg-white/40 text-foreground/60 hover:bg-white/70 dark:border-white/10 dark:bg-white/5"
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </>
        )}

        <div className="mt-10">
          <AnimatePresence mode="wait" initial={false}>
            {!active ? (
              <m.div
                key="grid"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="grid gap-4 md:grid-cols-2 lg:grid-cols-3"
              >
                {filtered.map((g, i) => (
                  <m.button
                    key={g.id}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: Math.min(i, 10) * 0.04, duration: 0.4 }}
                    whileHover={{ y: -6, scale: 1.01 }}
                    onClick={() => setActive(g.id)}
                    className="group relative overflow-hidden rounded-3xl border border-white/20 bg-white/90 p-6 text-left shadow-soft transition dark:border-white/10 dark:bg-white/10"
                  >
                    <div className="flex items-center justify-between">
                      <div
                        className={cn(
                          "inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br text-2xl text-white shadow-lg",
                          g.color
                        )}
                      >
                        {g.emoji}
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-full bg-black/5 px-2 py-0.5 text-[11px] font-medium text-foreground/70 dark:bg-white/10">
                        <span aria-hidden="true">
                          {g.difficulty === "facil" ? "🟢" : g.difficulty === "medio" ? "🟡" : "🔴"}
                        </span>
                        {g.difficulty === "facil" ? "Fácil" : g.difficulty === "medio" ? "Médio" : "Difícil"}
                      </span>
                    </div>
                    <h3 className="mt-4 text-lg font-semibold">{g.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{g.description}</p>
                  </m.button>
                ))}
                {filtered.length === 0 && (
                  <p className="col-span-full text-center text-sm text-muted-foreground">
                    Nenhum jogo nesse filtro ainda — tente outra combinação.
                  </p>
                )}
              </m.div>
            ) : (
              activeGame && (
                <m.div
                  key={activeGame.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="rounded-3xl border border-white/20 bg-white/70 p-6 shadow-soft-lg backdrop-blur-md dark:border-white/10 dark:bg-white/5 md:p-8"
                >
                  <div className="mb-6 flex items-center justify-between">
                    <h2 className="text-2xl font-bold">
                      {activeGame.emoji} {activeGame.title}
                    </h2>
                    <button
                      onClick={() => setActive(null)}
                      className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/60 px-4 py-2 text-sm font-medium hover:bg-white dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
                    >
                      <ChevronLeft className="h-4 w-4" /> Voltar ao Arcade
                    </button>
                  </div>
                  <ArcadeGame id={activeGame.id} />
                </m.div>
              )
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
