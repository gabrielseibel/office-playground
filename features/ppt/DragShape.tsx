"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { Slide } from "./PowerPointLab";

export function DragShape({
  shape,
  onDragEnd,
  onRemove,
}: {
  shape: Slide["shapes"][0];
  onDragEnd: (id: string, x: number, y: number) => void;
  onRemove: (id: string) => void;
}) {
  return (
    <motion.div
      drag
      dragMomentum={false}
      dragConstraints={{ left: -300, right: 300, top: -150, bottom: 150 }}
      onDragEnd={(_, info) => {
        onDragEnd(
          shape.id,
          Math.max(0, Math.min(95, ((info.point.x + 400) / 800) * 100)),
          Math.max(0, Math.min(95, ((info.point.y + 200) / 400) * 100))
        );
      }}
      whileDrag={{ scale: 1.1, zIndex: 50 }}
      onDoubleClick={() => onRemove(shape.id)}
      title="Arraste para mover · duplo-clique para remover"
      style={{ background: shape.color, opacity: 0.95 }}
      className={cn(
        "absolute grid h-12 w-12 cursor-grab place-items-center text-xs shadow-xl active:cursor-grabbing",
        shape.type === "circle" ? "rounded-full" : "rounded-md"
      )}
    >
      {shape.type === "tri" && (
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor">
          <path d="M12 2 L22 20 L2 20 Z" />
        </svg>
      )}
      {shape.type === "star" && (
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor">
          <path d="M12 2 L14.5 9 L22 9 L16 13.5 L18.5 21 L12 16.5 L5.5 21 L8 13.5 L2 9 L9.5 9 Z" />
        </svg>
      )}
      {shape.type === "hex" && (
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor">
          <path d="M12 2 L21 7 L21 17 L12 22 L3 17 L3 7 Z" />
        </svg>
      )}
    </motion.div>
  );
}
