import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/src/lib/utils";

const buttonVariants = cva(
  "relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium tracking-wide transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 overflow-hidden active:scale-[0.97]",
  {
    variants: {
      variant: {
        primary:
          "bg-foreground text-background shadow-[0_1px_2px_rgba(0,0,0,0.06),0_8px_24px_-8px_rgba(31,31,31,0.35)] hover:shadow-[0_1px_2px_rgba(0,0,0,0.08),0_12px_32px_-8px_rgba(31,31,31,0.45)] hover:-translate-y-0.5",
        gold: "bg-accent text-foreground shadow-[0_1px_2px_rgba(0,0,0,0.06),0_10px_28px_-10px_rgba(200,155,60,0.6)] hover:shadow-[0_1px_2px_rgba(0,0,0,0.08),0_14px_36px_-10px_rgba(200,155,60,0.7)] hover:-translate-y-0.5",
        outline:
          "border border-border bg-card/60 text-foreground hover:border-accent/50 hover:bg-card",
        ghost: "text-foreground hover:bg-foreground/5",
      },
      size: {
        default: "h-12 px-6",
        sm: "h-9 px-4 text-xs",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
