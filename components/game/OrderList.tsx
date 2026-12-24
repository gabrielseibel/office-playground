"use client";

import * as React from "react";
import { Reorder } from "framer-motion";
import { GripVertical } from "lucide-react";
import { cn } from "@/lib/utils";

interface OrderListProps {
  order: string[];
  onReorder: (order: string[]) => void;
  big?: boolean;
}

export function OrderList({ order, onReorder, big }: OrderListProps) {
  return (
    <Reorder.Group
      axis="y"
      values={order}
      onReorder={onReorder}
      className="space-y-2"
    >
      {order.map((item) => (
        <Reorder.Item
          key={item}
          value={item}
          className={cn(
            "flex cursor-grab items-center gap-3 rounded-xl border border-white/20 bg-white/70 p-3 shadow-sm active:cursor-grabbing dark:border-white/10 dark:bg-white/5",
            big && "p-4 text-lg"
          )}
        >
          <GripVertical className="h-4 w-4 shrink-0 text-muted-foreground" />
          <span className="font-medium">{item}</span>
        </Reorder.Item>
      ))}
    </Reorder.Group>
  );
}
