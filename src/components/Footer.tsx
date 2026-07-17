import { Clock, MapPin, MessageCircle, Navigation, Phone } from "lucide-react";

import { restaurant } from "@/src/data/restaurant";
import { buttonVariants } from "@/src/components/ui/button";
import { cn } from "@/src/lib/utils";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="bg-foreground text-background/90">
      <div className="mx-auto max-w-3xl px-6 py-16">
        <div className="text-center">
          <span className="font-display text-2xl font-semibold tracking-tight text-background">
            {restaurant.name}
          </span>
          <p className="mt-2 text-sm text-background/60">{restaurant.tagline}</p>
        </div>

        <div className="mx-auto mt-10 h-px w-16 bg-background/15" />

        <div className="mx-auto mt-10 grid max-w-md gap-5 text-sm">
          <div className="flex items-start justify-center gap-2.5 text-center">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
            <span className="text-background/75">{restaurant.address}</span>
          </div>

          <div className="flex items-center justify-center gap-2.5">
            <Clock className="h-4 w-4 shrink-0 text-accent" />
            <span className="text-background/75">
              {restaurant.hoursDisplay}
              <span className="text-background/40"> · {restaurant.hoursNote}</span>
            </span>
          </div>

          <a
            href={restaurant.phoneHref}
            className="flex items-center justify-center gap-2.5 text-background/75 transition-colors hover:text-accent"
          >
            <Phone className="h-4 w-4 shrink-0 text-accent" />
            {restaurant.phoneDisplay}
          </a>
        </div>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <a
            href={restaurant.mapsHref}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants({ variant: "gold", size: "sm" }))}
          >
            <Navigation className="h-3.5 w-3.5" />
            Get Directions
          </a>
          <a
            href={restaurant.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonVariants({ variant: "outline", size: "sm" }),
              "border-background/20 bg-transparent text-background hover:border-accent/50 hover:bg-background/5"
            )}
          >
            <MessageCircle className="h-3.5 w-3.5" />
            WhatsApp
          </a>
          <a
            href={restaurant.instagramHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-background/20 text-background transition-colors hover:border-accent/50 hover:text-accent"
          >
            <InstagramIcon className="h-4 w-4" />
          </a>
        </div>

        <p className="mt-14 text-center text-xs text-background/35">
          &copy; {new Date().getFullYear()} {restaurant.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
