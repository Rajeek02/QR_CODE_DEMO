"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

import type { MenuCategory } from "@/src/types/menu";
import { CATEGORY_ICONS } from "@/src/lib/category-icons";
import { cn } from "@/src/lib/utils";

export function CategoryTabs({ categories }: { categories: MenuCategory[] }) {
  const [activeId, setActiveId] = useState(categories[0]?.id);
  const chipRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-150px 0px -55% 0px", threshold: 0 }
    );

    categories.forEach((cat) => {
      const el = document.getElementById(cat.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [categories]);

  useEffect(() => {
    if (activeId) {
      chipRefs.current[activeId]?.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
    }
  }, [activeId]);

  return (
    <div className="sticky top-16 z-40 border-b border-border bg-background/90 backdrop-blur-md">
      <div
        className="scrollbar-hide mx-auto flex max-w-3xl gap-2 overflow-x-auto px-5 py-3"
        role="tablist"
        aria-label="Menu categories"
      >
        {categories.map((cat) => {
          const Icon = CATEGORY_ICONS[cat.icon];
          const active = cat.id === activeId;

          return (
            <a
              key={cat.id}
              ref={(el) => {
                chipRefs.current[cat.id] = el;
              }}
              href={`#${cat.id}`}
              role="tab"
              aria-selected={active}
              className={cn(
                "relative flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-medium transition-colors duration-300",
                active ? "text-background" : "text-foreground hover:text-accent"
              )}
            >
              {active && (
                <motion.span
                  layoutId="active-category-pill"
                  className="absolute inset-0 rounded-full bg-foreground"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative z-10 flex items-center gap-1.5">
                <Icon className="h-4 w-4" strokeWidth={2} />
                {cat.label}
              </span>
            </a>
          );
        })}
      </div>
    </div>
  );
}
