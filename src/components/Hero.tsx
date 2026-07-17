"use client";

import { motion } from "framer-motion";
import { ArrowDown, Clock, MapPin, Star } from "lucide-react";

import { GradientBackdrop } from "@/src/components/GradientBackdrop";
import { buttonVariants } from "@/src/components/ui/button";
import { restaurant } from "@/src/data/restaurant";
import { cn } from "@/src/lib/utils";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.09, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate flex flex-col items-center overflow-hidden px-6 pb-16 pt-20 text-center sm:pt-28"
    >
      <GradientBackdrop />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative flex w-full max-w-xl flex-col items-center"
      >
        <motion.div
          variants={item}
          className="mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-accent/30 bg-card shadow-[0_2px_4px_rgba(0,0,0,0.04),0_12px_28px_-12px_rgba(200,155,60,0.5)]"
        >
          <span className="font-display text-xl font-semibold tracking-tight text-accent">
            AM
          </span>
        </motion.div>

        <motion.p
          variants={item}
          className="mb-3 text-xs font-medium uppercase tracking-[0.28em] text-secondary"
        >
          {restaurant.cuisine}
        </motion.p>

        <motion.h1
          variants={item}
          className="text-balance font-display text-5xl font-semibold tracking-tight text-foreground sm:text-6xl"
        >
          {restaurant.name}
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-4 font-display text-lg italic text-muted"
        >
          {restaurant.tagline}
        </motion.p>

        <motion.div
          variants={item}
          className="mt-7 flex flex-wrap items-center justify-center gap-2.5"
        >
          <InfoPill icon={<Star className="h-3.5 w-3.5 fill-accent text-accent" />}>
            {restaurant.rating}{" "}
            <span className="text-muted">({restaurant.reviewCount}+)</span>
          </InfoPill>
          <InfoPill icon={<MapPin className="h-3.5 w-3.5 text-secondary" />}>
            {restaurant.location}
          </InfoPill>
          <InfoPill icon={<Clock className="h-3.5 w-3.5 text-secondary" />}>
            {restaurant.hoursDisplay}
          </InfoPill>
        </motion.div>

        <motion.p
          variants={item}
          className="mt-7 text-balance text-[15px] leading-relaxed text-muted"
        >
          {restaurant.description}
        </motion.p>

        <motion.a
          variants={item}
          href="#tiffin"
          className={cn(buttonVariants({ variant: "gold" }), "mt-9 group")}
        >
          Explore Menu
          <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
        </motion.a>
      </motion.div>
    </section>
  );
}

function InfoPill({
  icon,
  children,
}: {
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card/80 px-3.5 py-1.5 text-xs font-medium text-foreground backdrop-blur-sm">
      {icon}
      {children}
    </span>
  );
}
