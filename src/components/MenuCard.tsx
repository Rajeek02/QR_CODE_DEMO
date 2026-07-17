"use client";

import { type MouseEvent } from "react";
import { motion } from "framer-motion";
import { Flame, Sparkles } from "lucide-react";

import { Badge } from "@/src/components/ui/badge";
import type { MenuItem } from "@/src/types/menu";

export function MenuCard({ item }: { item: MenuItem }) {
  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - rect.top}px`);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMouseMove}
      className="group relative overflow-hidden rounded-2xl border border-border bg-card p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent/30 hover:shadow-[0_20px_44px_-24px_rgba(31,31,31,0.2)]"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(160px circle at var(--x, 50%) var(--y, 50%), rgba(200,155,60,0.10), transparent 70%)",
        }}
      />

      <div className="relative flex items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <DietaryMark dietary={item.dietary} />
            <h3 className="truncate font-display text-lg font-medium tracking-tight text-foreground">
              {item.name}
            </h3>
          </div>

          {(item.popular || item.chefSpecial) && (
            <div className="mt-2 flex flex-wrap gap-1.5">
              {item.popular && (
                <Badge variant="gold">
                  <Flame className="h-3 w-3" strokeWidth={2.5} />
                  Popular
                </Badge>
              )}
              {item.chefSpecial && (
                <Badge variant="olive">
                  <Sparkles className="h-3 w-3" strokeWidth={2.5} />
                  Chef&rsquo;s Special
                </Badge>
              )}
            </div>
          )}

          <p className="mt-2.5 text-[13.5px] leading-relaxed text-muted">
            {item.description}
          </p>
        </div>

        <div className="shrink-0 pt-1 font-display text-lg font-semibold tabular-nums text-foreground">
          ₹{item.price}
        </div>
      </div>
    </motion.div>
  );
}

function DietaryMark({ dietary }: { dietary: MenuItem["dietary"] }) {
  const veg = dietary === "veg";
  return (
    <span
      aria-label={veg ? "Vegetarian" : "Non-vegetarian"}
      title={veg ? "Vegetarian" : "Non-vegetarian"}
      className="flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-[3px] border"
      style={{ borderColor: veg ? "var(--secondary)" : "var(--non-veg)" }}
    >
      <span
        className="h-1.5 w-1.5 rounded-full"
        style={{ backgroundColor: veg ? "var(--secondary)" : "var(--non-veg)" }}
      />
    </span>
  );
}
