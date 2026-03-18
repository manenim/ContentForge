import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean;
  variant?: "default" | "secondary" | "outline" | "ghost" | "link" | "accent";
  size?: "default" | "sm" | "lg" | "icon";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";

    return (
      <Comp
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border text-sm font-semibold tracking-tight transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
          {
            "border-primary bg-primary text-primary-foreground shadow-[0_18px_45px_-24px_rgba(19,34,56,0.65)] hover:-translate-y-0.5 hover:bg-primary/95":
              variant === "default",
            "border-accent bg-accent text-accent-foreground shadow-[0_18px_40px_-24px_rgba(15,118,110,0.7)] hover:-translate-y-0.5 hover:bg-accent/92":
              variant === "accent",
            "border-secondary bg-secondary text-secondary-foreground shadow-[0_18px_45px_-28px_rgba(19,34,56,0.45)] hover:-translate-y-0.5 hover:bg-secondary/92":
              variant === "secondary",
            "border-border/80 bg-white/75 text-foreground shadow-[0_18px_45px_-30px_rgba(19,34,56,0.25)] backdrop-blur hover:-translate-y-0.5 hover:border-primary/20 hover:bg-white":
              variant === "outline",
            "border-transparent bg-transparent text-muted-foreground shadow-none hover:bg-white/60 hover:text-foreground":
              variant === "ghost",
            "h-auto border-none rounded-none p-0 text-accent shadow-none underline-offset-4 hover:underline":
              variant === "link",

            "h-11 px-5": size === "default",
            "h-9 px-4 text-xs": size === "sm",
            "h-13 px-7 text-base": size === "lg",
            "h-10 w-10": size === "icon",
          },
          className,
        )}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";
