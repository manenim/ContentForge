import * as React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "secondary" | "outline" | "accent";
}

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors",
        {
          "border-primary/15 bg-primary/8 text-primary": variant === "default",
          "border-secondary/10 bg-secondary/8 text-secondary": variant === "secondary",
          "border-border/70 bg-white/70 text-foreground": variant === "outline",
          "border-accent/15 bg-accent/10 text-accent": variant === "accent",
        },
        className,
      )}
      {...props}
    />
  );
}
