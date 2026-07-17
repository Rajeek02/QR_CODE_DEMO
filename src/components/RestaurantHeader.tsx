"use client";

import { useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Phone } from "lucide-react";

import { restaurant } from "@/src/data/restaurant";
import { cn } from "@/src/lib/utils";

export function RestaurantHeader() {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    setVisible(y > 320);
  });

  return (
    <motion.header
      initial={false}
      animate={{ y: visible ? 0 : -72, opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 h-16 border-b border-border bg-background/80 backdrop-blur-md",
        !visible && "pointer-events-none"
      )}
    >
      <div className="mx-auto flex h-full max-w-3xl items-center justify-between px-5">
        <a href="#top" className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-accent/30 bg-accent/10 font-display text-sm font-semibold text-accent">
            AM
          </span>
          <span className="font-display text-base font-semibold tracking-tight text-foreground">
            {restaurant.name}
          </span>
        </a>

        <a
          href={restaurant.phoneHref}
          aria-label="Call restaurant"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-foreground transition-colors duration-300 hover:border-accent/50 hover:text-accent"
        >
          <Phone className="h-4 w-4" />
        </a>
      </div>
    </motion.header>
  );
}
