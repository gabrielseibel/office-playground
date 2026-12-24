"use client";

import * as React from "react";
import { LazyMotion, domAnimation } from "framer-motion";

/**
 * Recursos de animação dos componentes `m.*`: entrada, saída, hover e
 * whileInView. Vêm no pacote principal, e não sob demanda, porque sem eles as
 * trocas com AnimatePresence ficam paradas esperando a rede.
 * Arrastar e reordenar exigem o `motion` completo e ficam em arquivos à parte.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <LazyMotion features={domAnimation}>{children}</LazyMotion>;
}
