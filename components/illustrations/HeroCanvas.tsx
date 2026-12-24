import * as React from "react";
import {
  FileText,
  Sheet,
  Presentation,
  Circle,
  Triangle,
  Square,
  MousePointer2,
  Hash,
  Star,
  Calculator,
} from "lucide-react";

interface FloatingItem {
  Icon: React.ComponentType<{ className?: string }>;
  className: string;
  /**
   * Posição fixa nas laterais do hero (em %), fora da área do texto. Os ícones
   * só aparecem em telas largas (xl).
   */
  x: number;
  y: number;
  delay: number;
  duration: number;
}

const ITEMS: FloatingItem[] = [
  {
    Icon: FileText,
    className: "h-10 w-10 text-blue-600 bg-blue-100/80 dark:bg-blue-400/10 border border-blue-300/60 dark:border-blue-400/30 shadow-lg",
    x: 5,
    y: 16,
    delay: 0,
    duration: 6,
  },
  {
    Icon: Sheet,
    className: "h-10 w-10 text-emerald-600 bg-emerald-100/80 dark:bg-emerald-400/10 border border-emerald-300/60 dark:border-emerald-400/30 shadow-lg",
    x: 90,
    y: 22,
    delay: 0.5,
    duration: 7,
  },
  {
    Icon: Presentation,
    className: "h-10 w-10 text-orange-600 bg-orange-100/80 dark:bg-orange-400/10 border border-orange-300/60 dark:border-orange-400/30 shadow-lg",
    x: 8,
    y: 58,
    delay: 1,
    duration: 8,
  },
  {
    Icon: Calculator,
    className: "h-7 w-7 text-emerald-700",
    x: 92,
    y: 62,
    delay: 0.2,
    duration: 9,
  },
  {
    Icon: Hash,
    className: "h-6 w-6 text-blue-600",
    x: 11,
    y: 38,
    delay: 1.4,
    duration: 7,
  },
  {
    Icon: Star,
    className: "h-6 w-6 text-orange-500",
    x: 88,
    y: 8,
    delay: 0.7,
    duration: 8,
  },
  {
    Icon: Circle,
    className: "h-7 w-7 text-blue-500/70",
    x: 3,
    y: 82,
    delay: 0.3,
    duration: 9,
  },
  {
    Icon: Triangle,
    className: "h-6 w-6 text-emerald-500/70",
    x: 94,
    y: 84,
    delay: 1.1,
    duration: 10,
  },
  {
    Icon: Square,
    className: "h-5 w-5 text-orange-500/70",
    x: 10,
    y: 90,
    delay: 1.6,
    duration: 7,
  },
  {
    Icon: MousePointer2,
    className: "h-6 w-6 text-foreground/50",
    x: 89,
    y: 44,
    delay: 0.8,
    duration: 9,
  },
];

/**
 * Partículas de fundo. Posições calculadas (não sorteadas) para o HTML do
 * build e o navegador desenharem a mesma coisa.
 */
const PARTICLES = Array.from({ length: 14 }, (_, i) => ({
  left: `${(7 + i * 62) % 100}%`,
  top: `${(13 + i * 38) % 100}%`,
  size: 2 + (i % 4),
  duration: 6 + ((i * 5) % 7),
  color: ["#2563eb", "#16a34a", "#ea580c"][i % 3],
}));

/**
 * Tudo aqui é animado só com CSS (transform e opacity), que o navegador roda
 * fora da thread principal. Com JavaScript, estas animações infinitas ocupavam
 * o processador o tempo todo, o que pesa nos computadores de laboratório.
 */
export function HeroCanvas() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      {ITEMS.map((item, i) => (
        <div
          key={i}
          style={{
            left: `${item.x}%`,
            top: `${item.y}%`,
            animationDelay: `-${item.delay}s`,
            animationDuration: `${item.duration}s`,
          }}
          className={`absolute hidden animate-drift place-items-center rounded-2xl p-2 xl:grid ${item.className}`}
        >
          <item.Icon className="h-5 w-5" />
        </div>
      ))}

      {/* Grid lines decoration */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.12]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="heroGrid"
            width="60"
            height="60"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 60 0 L 0 0 0 60"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.5"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#heroGrid)" />
      </svg>

      {PARTICLES.map((p, i) => (
        <span
          key={i}
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            background: p.color,
            animationDelay: `-${i}s`,
            animationDuration: `${p.duration}s`,
          }}
          className="absolute animate-twinkle rounded-full motion-reduce:hidden"
        />
      ))}
    </div>
  );
}
